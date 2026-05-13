from __future__ import annotations

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.data.seed import seed_database
from app.db import Base, SessionLocal, engine
from app.routers import chat, guidance, samples, sections, upload, validate

# Importing app.models ensures all ORM classes are registered with Base before
# create_all is called.
from app import models  # noqa: F401


logger = logging.getLogger("slfrs.startup")
logging.basicConfig(level=logging.INFO)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as session:
        seeded = seed_database(session)
        if seeded:
            logger.info("Database seeded with %d sections", seeded)
    yield


app = FastAPI(
    title="SLFRS Sustainability Reporting Assistant API",
    description=(
        "Backend for the SLFRS S1 / S2 reporting assistant. Sections, guidance "
        "rules and recent activity are stored in PostgreSQL; the schema and "
        "initial seed data live in `app/data/seed.json`."
    ),
    version="0.2.0",
    lifespan=lifespan,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["meta"])
def health() -> dict[str, str]:
    return {"status": "ok"}


app.include_router(sections.router)
app.include_router(guidance.router)
app.include_router(upload.router)
app.include_router(validate.router)
app.include_router(samples.router)
app.include_router(chat.router)
