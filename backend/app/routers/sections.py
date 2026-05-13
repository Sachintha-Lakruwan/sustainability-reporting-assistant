from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import ActivityItem, GuidanceRule, Section as SectionORM
from app.schemas.models import (
    ActivityItem as ActivitySchema,
    DashboardResponse,
    DashboardStats,
    Section,
)

router = APIRouter(tags=["sections"])


def _to_section_schema(row: SectionORM) -> Section:
    return Section(
        id=row.id,
        title=row.title,
        description=row.description,
        standard=row.standard,
        progress=row.progress,
        icon=row.icon,
    )


@router.get("/sections", response_model=list[Section])
def list_sections(db: Session = Depends(get_db)) -> list[Section]:
    rows = db.scalars(
        select(SectionORM).order_by(SectionORM.order_index, SectionORM.id)
    ).all()
    return [_to_section_schema(r) for r in rows]


@router.get("/sections/{section_id}", response_model=Section)
def get_section(section_id: str, db: Session = Depends(get_db)) -> Section:
    row = db.get(SectionORM, section_id)
    if row is None:
        raise HTTPException(
            status_code=404, detail=f"Section '{section_id}' not found"
        )
    return _to_section_schema(row)


@router.get("/dashboard", response_model=DashboardResponse)
def get_dashboard(db: Session = Depends(get_db)) -> DashboardResponse:
    sections = db.scalars(
        select(SectionORM).order_by(SectionORM.order_index, SectionORM.id)
    ).all()
    activity_rows = db.scalars(
        select(ActivityItem).order_by(ActivityItem.order_index, ActivityItem.id)
    ).all()

    total_sections = len(sections)
    sections_in_progress = sum(1 for s in sections if 0 < s.progress < 100)
    sections_completed = sum(1 for s in sections if s.progress >= 100)
    open_issues = db.scalar(select(func.count(GuidanceRule.id))) or 0
    average_score = (
        round(sum(s.progress for s in sections) / total_sections)
        if total_sections
        else 0
    )

    return DashboardResponse(
        stats=DashboardStats(
            total_sections=total_sections,
            sections_in_progress=sections_in_progress,
            sections_completed=sections_completed,
            open_issues=int(open_issues),
            average_score=int(average_score),
        ),
        section_progress=[_to_section_schema(r) for r in sections],
        recent_activity=[
            ActivitySchema(
                id=a.id,
                section_id=a.section_id,
                action=a.action,
                timestamp=a.timestamp_label,
                actor=a.actor,
            )
            for a in activity_rows
        ],
    )
