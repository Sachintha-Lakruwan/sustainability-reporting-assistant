"""SQLAlchemy ORM models backing the SLFRS reporting assistant."""

from __future__ import annotations

from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base


if TYPE_CHECKING:
    pass


class Section(Base):
    __tablename__ = "sections"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    title: Mapped[str] = mapped_column(String(128), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    standard: Mapped[str] = mapped_column(String(64), nullable=False)
    progress: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    icon: Mapped[str] = mapped_column(String(64), nullable=False)
    order_index: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    overview: Mapped[str] = mapped_column(Text, default="", nullable=False)
    sample_text: Mapped[str] = mapped_column(Text, default="", nullable=False)
    sample_citations: Mapped[list[str]] = mapped_column(
        JSONB, default=list, nullable=False
    )
    checklist: Mapped[list[str]] = mapped_column(
        JSONB, default=list, nullable=False
    )
    extracted_fields: Mapped[list[str]] = mapped_column(
        JSONB, default=list, nullable=False
    )

    rules: Mapped[list["GuidanceRule"]] = relationship(
        back_populates="section",
        cascade="all, delete-orphan",
        order_by="GuidanceRule.order_index",
    )
    activity: Mapped[list["ActivityItem"]] = relationship(
        back_populates="section",
        cascade="all, delete-orphan",
        order_by="ActivityItem.order_index",
    )


class GuidanceRule(Base):
    __tablename__ = "guidance_rules"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    section_id: Mapped[str] = mapped_column(
        String(64),
        ForeignKey("sections.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(256), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    standard: Mapped[str] = mapped_column(String(128), nullable=False)
    severity: Mapped[str] = mapped_column(
        String(32), default="required", nullable=False
    )
    order_index: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    section: Mapped["Section"] = relationship(back_populates="rules")


class ActivityItem(Base):
    __tablename__ = "activity"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    section_id: Mapped[str] = mapped_column(
        String(64),
        ForeignKey("sections.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    action: Mapped[str] = mapped_column(Text, nullable=False)
    timestamp_label: Mapped[str] = mapped_column(String(64), nullable=False)
    actor: Mapped[str] = mapped_column(String(128), nullable=False)
    order_index: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    section: Mapped["Section"] = relationship(back_populates="activity")
