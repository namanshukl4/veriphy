import os

import numpy as np
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import get_current_officer
from app.db.session import get_db
from app.models.audit_log import AuditLog
from app.models.face_embedding import FaceEmbedding
from app.models.security_officer import SecurityOfficer
from app.models.student import Student
from app.models.verification import VerificationRecord
from app.services.face.engine import FaceEngine
from app.services.face.face_enrollment import enroll_student_face
from app.services.face.matcher import cosine_similarity
from app.models.case import Case


router = APIRouter(prefix="/face", tags=["Face Verification"])
face_engine = None


def get_face_engine():
    global face_engine
    if face_engine is None:
        face_engine = FaceEngine()
    return face_engine

MAX_IMAGE_BYTES = 8 * 1024 * 1024
FACE_MATCH_THRESHOLD = float(os.getenv("FACE_MATCH_THRESHOLD", "0.65"))
AMBIGUITY_MARGIN = float(os.getenv("FACE_AMBIGUITY_MARGIN", "0.05"))


async def read_image(image: UploadFile) -> bytes:
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload an image.")

    content = await image.read(MAX_IMAGE_BYTES + 1)
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded image is empty.")
    if len(content) > MAX_IMAGE_BYTES:
        raise HTTPException(
            status_code=413,
            detail="Image exceeds the 8 MB upload limit.",
        )
    return content


@router.post("/enroll/{student_id}", status_code=201)
async def enroll_face(
    student_id: int,
    image: UploadFile = File(...),
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    image_bytes = await read_image(image)

    try:
        face_embedding = enroll_student_face(
            db=db,
            student_id=student_id,
            image_bytes=image_bytes,
            engine=get_face_engine(),
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception:
        db.rollback()
        raise HTTPException(status_code=500, detail="Face enrollment failed.")

    db.add(AuditLog(
        officer_id=current_officer.id,
        action="face_enrolled",
        details=(
            f"Reference sample {face_embedding.id} enrolled "
            f"for student ID {student_id}."
        ),
    ))
    db.commit()

    sample_count = db.query(FaceEmbedding).filter(
        FaceEmbedding.student_id == student_id
    ).count()

    return {
        "message": "Reference face sample enrolled.",
        "student_id": student_id,
        "face_embedding_id": face_embedding.id,
        "model_name": face_embedding.model_name,
        "detection_score": face_embedding.detection_score,
        "reference_sample_count": sample_count,
        "maximum_reference_samples": 5,
    }


@router.post("/verify")
async def verify_face(
    image: UploadFile = File(...),
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    """Identify the closest enrolled candidate and record the result.

    The cosine similarity is a raw similarity score, not a probability.
    The configured threshold is provisional and requires evaluation.
    """
    image_bytes = await read_image(image)

    try:
        query_embedding, query_detection_score = get_face_engine().extract_embedding(
            image_bytes
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    rows = db.execute(
        select(FaceEmbedding, Student)
        .join(Student, Student.id == FaceEmbedding.student_id)
    ).all()

    if not rows:
        raise HTTPException(
            status_code=409,
            detail="No reference faces are enrolled yet.",
        )

    # Keep only the best similarity for each student across their samples.
    best_by_student = {}
    for reference, student in rows:
        score = cosine_similarity(
            query_embedding,
            np.asarray(reference.embedding, dtype=np.float32),
        )
        current = best_by_student.get(student.id)
        if current is None or score > current["similarity"]:
            best_by_student[student.id] = {
                "student": student,
                "similarity": score,
                "reference_embedding_id": reference.id,
            }

    ranked = sorted(
        best_by_student.values(),
        key=lambda item: item["similarity"],
        reverse=True,
    )
    best = ranked[0]
    second_score = ranked[1]["similarity"] if len(ranked) > 1 else None
    similarity = float(best["similarity"])

    if similarity < FACE_MATCH_THRESHOLD:
        decision = "no_match"
        matched_student = None
    elif (
        second_score is not None
        and similarity - float(second_score) < AMBIGUITY_MARGIN
    ):
        decision = "manual_review"
        matched_student = best["student"]
    else:
        decision = "verified"
        matched_student = best["student"]

    verification = VerificationRecord(
        student_id=matched_student.id if matched_student else None,
        officer_id=current_officer.id,
        decision=decision,
        confidence_score=similarity,
    )

    try:
        db.add(verification)
        db.flush()

        db.add(AuditLog(
            officer_id=current_officer.id,
            action="face_verification_completed",
            details=(
                f"Verification {verification.id}; decision={decision}; "
                f"similarity={similarity:.5f}; "
                f"candidate_student_id="
                f"{matched_student.id if matched_student else 'none'}."
            ),
        ))

        if decision == "verified":
            db.add(Case(
                verification_id=verification.id,
                officer_id=current_officer.id,
                status="verified",
                notes=(
                    f"Automatically verified. "
                    f"Similarity score: {similarity:.5f}; "
                    f"threshold: {FACE_MATCH_THRESHOLD:.2f}. "
                    "See verification record for the original timestamp."
                ),
            ))

        db.commit()
        db.refresh(verification)

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Could not save the verification result and case.",
        )
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Could not save the verification record.",
        )

    student_data = None
    if matched_student is not None:
        student_data = {
            "id": matched_student.id,
            "registration_number": matched_student.registration_number,
            "name": matched_student.name,
            "email": matched_student.email,
            "department": matched_student.department,
            "year": matched_student.year,
        }

    return {
        "verification_id": verification.id,
        "decision": decision,
        "similarity_score": round(similarity, 5),
        "threshold": FACE_MATCH_THRESHOLD,
        "query_detection_score": round(query_detection_score, 5),
        "second_best_similarity": (
            round(float(second_score), 5)
            if second_score is not None
            else None
        ),
        "score_is_probability": False,
        "student": student_data,
        "message": {
            "verified": "Student verified successfully.",
            "match_candidate": "Candidate match found; confirm identity.",
            "manual_review": "Similarity is ambiguous; manual review required.",
            "no_match": "No enrolled student met the configured threshold.",
        }[decision],
    }





