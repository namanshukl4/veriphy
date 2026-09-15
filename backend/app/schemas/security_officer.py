from pydantic import BaseModel, ConfigDict


class SecurityOfficerCreate(BaseModel):
    name: str
    email: str
    password: str
    role: str = "security_officer"


class SecurityOfficerResponse(BaseModel):
    id: int
    name: str
    email: str
    role: str
    is_active: bool

    model_config = ConfigDict(from_attributes=True)