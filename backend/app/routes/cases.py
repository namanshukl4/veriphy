from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import get_current_officer
from app.db.session import get_db
from app.models.case import Case
from app.models.security_officer import SecurityOfficer
from app.models.verification import VerificationRecord
from app.schemas.case import CaseCreate, CaseResponse


router = APIRouter(
    prefix="/cases",
    tags=["Cases"],
)


@router.post(
    "/",
    response_model=CaseResponse,
    status_code=201,
)
def create_case(
    case_data: CaseCreate,
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    verification = db.get(
        VerificationRecord,
        case_data.verification_id,
    )

    if not verification:
        raise HTTPException(
            status_code=404,
            detail="Verification record not found",
        )

    case = Case(
        verification_id=case_data.verification_id,
        officer_id=current_officer.id,
        status=case_data.status,
        notes=case_data.notes,
    )

    db.add(case)
    db.commit()
    db.refresh(case)

    return case


@router.get(
    "/",
    response_model=list[CaseResponse],
)
def get_cases(
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    cases = db.scalars(
        select(Case)
        .where(Case.officer_id == current_officer.id)
        .order_by(Case.id.desc())
    ).all()

    return cases


@router.get(
    "/{case_id}",
    response_model=CaseResponse,
)
def get_case(
    case_id: int,
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    case = db.scalar(
        select(Case).where(
            Case.id == case_id,
            Case.officer_id == current_officer.id,
        )
    )

    if not case:
        raise HTTPException(
            status_code=404,
            detail="Case not found",
        )

    return case