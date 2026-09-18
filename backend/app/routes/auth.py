from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import create_access_token, verify_password
from app.db.session import get_db
from app.models.security_officer import SecurityOfficer
from app.schemas.auth import LoginRequest, TokenResponse


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post("/login", response_model=TokenResponse)
def login(
    login_data: LoginRequest,
    db: Session = Depends(get_db),
):
    officer = db.scalar(
        select(SecurityOfficer).where(
            SecurityOfficer.email == login_data.email
        )
    )

    if not officer or not verify_password(
        login_data.password,
        officer.password_hash,
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password",
        )

    if not officer.is_active:
        raise HTTPException(
            status_code=403,
            detail="Security officer account is inactive",
        )

    access_token = create_access_token(
        data={
            "sub": str(officer.id),
            "role": officer.role,
        },
        expires_delta=timedelta(minutes=30),
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }