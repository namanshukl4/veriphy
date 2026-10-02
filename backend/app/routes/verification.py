from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import get_current_officer
from app.db.session import get_db
from app.models.audit_log import AuditLog
from app.models.security_officer import SecurityOfficer
from app.models.student import Student
from app.models.verification import VerificationRecord
from app.schemas.verification import (
    VerificationCreate,
    VerificationResponse,
    VerificationDashboardResponse,
)


router = APIRouter(
    prefix="/verification",
    tags=["Verification"],
)


@router.post(
    "/",
    response_model=VerificationResponse,
    status_code=201,
)
def create_verification(
    verification_data: VerificationCreate,
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    if verification_data.student_id is not None:
        student = db.get(Student, verification_data.student_id)

        if not student:
            raise HTTPException(
                status_code=404,
                detail="Student not found",
            )

    verification = VerificationRecord(
        student_id=verification_data.student_id,
        officer_id=current_officer.id,
        decision=verification_data.decision,
        confidence_score=verification_data.confidence_score,
    )

    db.add(verification)
    db.flush()

    audit_log = AuditLog(
        officer_id=current_officer.id,
        action="verification_created",
        details=(
            f"Verification {verification.id} created "
            f"with decision '{verification.decision}'"
        ),
    )

    db.add(audit_log)

    db.commit()
    db.refresh(verification)

    return verification


@router.get(
    "/",
    response_model=list[VerificationDashboardResponse],
)
def get_verifications(
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    rows = db.execute(
        select(
            VerificationRecord,
            Student.registration_number,
            Student.name,
        )
        .outerjoin(
            Student,
            VerificationRecord.student_id == Student.id,
        )
        .where(
            VerificationRecord.officer_id == current_officer.id,
        )
        .order_by(
            VerificationRecord.id.desc(),
        )
    ).all()

    return [
        VerificationDashboardResponse(
            id=verification.id,
            student_id=verification.student_id,
            registration_number=registration_number,
            student_name=student_name,
            decision=verification.decision,
            confidence_score=verification.confidence_score,
            created_at=verification.created_at,
        )
        for verification, registration_number, student_name in rows
    ]