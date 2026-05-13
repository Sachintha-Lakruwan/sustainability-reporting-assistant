"""Database engine, session factory and FastAPI dependency.

The connection URL is read from `DATABASE_URL` (PostgreSQL via psycopg 3 driver).
Falls back to a local default suitable for `docker compose up`.
"""

from __future__ import annotations

import os
from typing import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker


DATABASE_URL = os.environ.get(
    "DATABASE_URL",
    "postgresql+psycopg://slfrs:slfrs@localhost:5432/slfrs",
)


engine = create_engine(DATABASE_URL, pool_pre_ping=True, future=True)
SessionLocal = sessionmaker(
    bind=engine, autoflush=False, autocommit=False, expire_on_commit=False
)


class Base(DeclarativeBase):
    """Common SQLAlchemy declarative base."""


def get_db() -> Generator[Session, None, None]:
    """FastAPI dependency that yields a DB session and closes it after use."""

    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
