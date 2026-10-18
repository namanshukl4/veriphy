from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.face_embedding import FaceEmbedding
from app.models.student import Student
from app.services.face.engine import FaceEngine


MAX_REFERENCE_SAMPLES = 5


def enroll_student_face(
    db: Session,
    student_id: int,
    image_bytes: bytes,
    engine: FaceEngine,
) -> FaceEmbedding:
    """Store a separate reference embedding, up to five per student."""

    student = db.get(Student, student_id)
    if student is None:
        raise ValueError("Student not found.")

    sample_count = db.scalar(
        select(func.count(FaceEmbedding.id)).where(
            FaceEmbedding.student_id == student_id
        )
    ) or 0

    if sample_count >= MAX_REFERENCE_SAMPLES:
        raise ValueError(
            f"This student already has {MAX_REFERENCE_SAMPLES} reference samples."
        )

    embedding, detection_score = engine.extract_embedding(image_bytes)

    face_embedding = FaceEmbedding(
        student_id=student_id,
        embedding=embedding.tolist(),
        model_name="buffalo_l",
        detection_score=detection_score,
    )

    try:
        db.add(face_embedding)
        db.commit()
        db.refresh(face_embedding)
        return face_embedding
    except Exception:
        db.rollback()
        raise
