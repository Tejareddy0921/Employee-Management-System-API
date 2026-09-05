import os

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from dotenv import load_dotenv


load_dotenv()


class Base(DeclarativeBase):
    pass


DB_URL = os.getenv("DB_URL")
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM", "HS256")

if not DB_URL:
    raise RuntimeError("DB_URL must be set in the environment or .env file.")

if not SECRET_KEY:
    raise RuntimeError("SECRET_KEY must be set in the environment or .env file.")

if not DB_URL.startswith(("postgresql://", "postgresql+psycopg2://")):
    raise RuntimeError("DB_URL must use a PostgreSQL URL.")

engine = create_engine(DB_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(autoflush=False, autocommit=False, bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
