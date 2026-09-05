from pydantic import BaseModel, EmailStr


class EmployeeCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    department: str
    designation: str
    salary: float
    
    
    
class EmployeeUpdate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    department: str
    designation: str
    salary: float



class EmployeeResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str | None
    department: str
    designation: str
    salary: float

    class Config:
        from_attributes = True