from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.db.session import get_db
from app.models.security_officer import SecurityOfficer
from app.schemas.security_officer import (
    SecurityOfficerCreate,
    SecurityOfficerResponse,
)


router = APIRouter(
    prefix="/security-officers",
    tags=["Security Officers"],
)


@router.post("/", response_model=SecurityOfficerResponse, status_code=201)
def create_security_officer(
    officer_data: SecurityOfficerCreate,
    db: Session = Depends(get_db),
):
    # Check if email already exists
    existing_officer = db.scalar(
        select(SecurityOfficer).where(
            SecurityOfficer.email == officer_data.email
        )
    )

    if existing_officer:
        raise HTTPException(
            status_code=400,
            detail="Email already exists",
        )

    officer = SecurityOfficer(
        name=officer_data.name,
        email=officer_data.email,
        password_hash=hash_password(officer_data.password),
        role=officer_data.role,
    )

    db.add(officer)
    db.commit()
    db.refresh(officer)

    return officer


@router.get("/", response_model=list[SecurityOfficerResponse])
def get_security_officers(
    db: Session = Depends(get_db),
):
    officers = db.scalars(
        select(SecurityOfficer)
    ).all()

    return officers


@router.get("/{officer_id}", response_model=SecurityOfficerResponse)
def get_security_officer(
    officer_id: int,
    db: Session = Depends(get_db),
):
    officer = db.get(SecurityOfficer, officer_id)

    if not officer:
        raise HTTPException(
            status_code=404,
            detail="Security officer not found",
        )

    return officer