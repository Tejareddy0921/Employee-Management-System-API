from sqlalchemy.orm import Session
from fastapi import HTTPException, status


from core.user import get_user_by_email,create_user
from core.security import (
    hash_password,
    verify_password,
    create_access_token
)


def register_user(
    db: Session,
    name: str,
    age: int,
    email: str,
    password: str
):
    # 1. Check whether user already exists
    existing_user = get_user_by_email(db, email)

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # 2. Create user
    new_user = create_user(
        db=db,
        name=name,
        age=age,
        email=email,
        password=hash_password(password)
    )

    # 3. Return created user
    return new_user


def login_user(
    db: Session,
    email: str,
    password: str
):
    # 1. Find user by email
    user = get_user_by_email(db, email)

    # 2. Check user exists
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # 3. Verify password
    password_valid = verify_password(
        password,
        user.password
    )

    if not password_valid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # 4. Create JWT token
    access_token = create_access_token(user.id)

    # 5. Return token
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }
