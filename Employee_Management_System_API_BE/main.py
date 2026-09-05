from contextlib import asynccontextmanager

from fastapi import FastAPI

from routes.Employee import route as employee_router
from fastapi.middleware.cors import CORSMiddleware
from middleware.connect import get_allowed_origins
from middleware.config import Base, engine
from routes.auth import router as auth_router


@asynccontextmanager
async def lifespan(_: FastAPI):
    """Create any mapped tables that do not yet exist."""
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_allowed_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(employee_router)
app.include_router(auth_router)




