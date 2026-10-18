from fastapi import APIRouter, Depends, HTTPException
from app.core.security import get_current_officer
from app.models.security_officer import SecurityOfficer
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.student import Student
from app.schemas.student import StudentCreate, StudentResponse


router = APIRouter(
    prefix="/students",
    tags=["Students"],
)


@router.post("/", response_model=StudentResponse, status_code=201)
def create_student(
    student_data: StudentCreate,
    current_officer: SecurityOfficer = Depends(get_current_officer),
    db: Session = Depends(get_db),
):
    # Check if registration number already exists
    existing_registration = db.scalar(
        select(Student).where(
            Student.registration_number == student_data.registration_number
        )
    )

    if existing_registration:
        raise HTTPException(
            status_code=400,
            detail="Registration number already exists",
        )

    # Check if email already exists
    existing_email = db.scalar(
        select(Student).where(
            Student.email == student_data.email
        )
    )

    if existing_email:
        raise HTTPException(
            status_code=400,
            detail="Email already exists",
        )

    student = Student(
        registration_number=student_data.registration_number,
        name=student_data.name,
        email=student_data.email,
        department=student_data.department,
        year=student_data.year,
    )

    db.add(student)
    db.commit()
    db.refresh(student)

    return student


@router.get("/", response_model=list[StudentResponse])
def get_students(
    db: Session = Depends(get_db),
):
    students = db.scalars(
        select(Student)
    ).all()

    return students


@router.get("/{student_id}", response_model=StudentResponse)
def get_student(
    student_id: int,
    db: Session = Depends(get_db),
):
    student = db.get(Student, student_id)

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found",
        )

    return student
