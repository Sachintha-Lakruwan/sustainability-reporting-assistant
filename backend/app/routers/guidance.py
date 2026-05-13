from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Section as SectionORM
from app.schemas.models import GuidanceResponse, GuidanceRule

router = APIRouter(tags=["guidance"])


@router.get("/guidance/{section_id}", response_model=GuidanceResponse)
def get_guidance(
    section_id: str, db: Session = Depends(get_db)
) -> GuidanceResponse:
    section = db.get(SectionORM, section_id)
    if section is None:
        raise HTTPException(
            status_code=404,
            detail=f"No guidance available for section '{section_id}'",
        )

    return GuidanceResponse(
        section=section.id,
        title=section.title,
        overview=section.overview,
        rules=[
            GuidanceRule(
                id=rule.id,
                title=rule.title,
                summary=rule.summary,
                standard=rule.standard,
                severity=rule.severity,  # type: ignore[arg-type]
            )
            for rule in section.rules
        ],
        checklist=list(section.checklist),
    )
