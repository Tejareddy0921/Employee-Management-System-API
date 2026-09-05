from pydantic import BaseModel, EmailStr


class UserRegister(BaseModel):
    name: str
    age: int
    email: EmailStr
    password: str
    
    
    
class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

    class Config:
        from_attributes = True
