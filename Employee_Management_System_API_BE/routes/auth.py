from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from middleware.config import get_db
from schemas.user import UserRegister, UserResponse,UserLogin
from services.auth import register_user,login_user


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/register", response_model=UserResponse)
def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):
    return register_user(
        db=db,
        name=user.name,
        age=user.age,
        email=user.email,
        password=user.password
    )



@router.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):
    return login_user(
        db=db,
        email=user.email,
        password=user.password
    )
    
# @router.post('/logout')
# def logout(response: Response):
#     resp = JSONResponse(content={"message": "Logged out successfully"})
    
#     resp.delete_cookie(
#         key="access_token",
#         httponly=True,
#         secure=True,       # only over HTTPS in production
#         samesite="strict"
#     )
    
#     return resp