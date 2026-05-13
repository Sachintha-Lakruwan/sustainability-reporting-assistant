from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, File, Form, UploadFile
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Section as SectionORM
from app.schemas.models import UploadedFile

router = APIRouter(tags=["upload"])


@router.post("/upload", response_model=UploadedFile)
async def upload_file(
    section_id: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
) -> UploadedFile:
    contents = await file.read()
    size = len(contents)

    section = db.get(SectionORM, section_id)
    extracted = list(section.extracted_fields) if section is not None else []

    return UploadedFile(
        file_id=f"file_{uuid.uuid4().hex[:10]}",
        filename=file.filename or "uploaded",
        size_bytes=size,
        extracted_fields=extracted,
    )
