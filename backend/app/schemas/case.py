from datetime import datetime

from pydantic import BaseModel, ConfigDict


class CaseCreate(BaseModel):
    verification_id: int
    status: str = "open"
    notes: str | None = None


class CaseResponse(CaseCreate):
    id: int
    officer_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)