from datetime import datetime

from pydantic import BaseModel, ConfigDict


class VerificationCreate(BaseModel):
    student_id: int | None = None
    officer_id: int
    decision: str
    confidence_score: float | None = None


class VerificationResponse(VerificationCreate):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)