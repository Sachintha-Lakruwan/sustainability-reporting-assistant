from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Section as SectionORM
from app.schemas.models import SampleRequest, SampleResponse

router = APIRouter(tags=["samples"])


@router.post("/samples", response_model=SampleResponse)
def generate_sample(
    request: SampleRequest, db: Session = Depends(get_db)
) -> SampleResponse:
    section = db.get(SectionORM, request.section_id)
    if section is None:
        raise HTTPException(
            status_code=404,
            detail=f"No guidance available for section '{request.section_id}'",
        )

    base = section.sample_text or ""
    if request.tone == "concise" and base:
        content = base.split(". ")[0] + "."
    elif request.tone == "narrative" and base:
        content = "Reflecting on the reporting period, " + base[0].lower() + base[1:]
    else:
        content = base

    return SampleResponse(
        section=section.id,
        title=f"Sample {section.title} disclosure",
        content=content,
        citations=list(section.sample_citations),
    )
