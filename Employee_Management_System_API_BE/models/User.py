from sqlalchemy import INTEGER,String,Column,BigInteger
from sqlalchemy.orm import Mapped,mapped_column
from middleware.config import Base



class User(Base):
    __tablename__ = "users"
    
    
    id : Mapped[int] = mapped_column(INTEGER,primary_key=True,index=True)
    name : Mapped[str] =mapped_column(String(100),nullable=False)
    age : Mapped[int] = mapped_column(INTEGER,nullable=False)
    email : Mapped[str] = mapped_column(String(255),unique=True,index=True,nullable=False)
    password : Mapped[str] = mapped_column(String(200),nullable=False)
       
    
class login(Base):
    __tablename__ = "user_login"
    id: Mapped[int] = mapped_column(INTEGER, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    password: Mapped[str] = mapped_column(String(200), nullable=False)
    
    
    
