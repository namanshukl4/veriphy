from pydantic import BaseModel, ConfigDict


class StudentBase(BaseModel):
    registration_number: str
    name: str
    email: str
    department: str
    year: int


class StudentCreate(StudentBase):
    pass


class StudentResponse(StudentBase):
    id: int

    model_config = ConfigDict(from_attributes=True)