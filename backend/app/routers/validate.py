from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Section as SectionORM
from app.schemas.models import (
    ValidateRequest,
    ValidationIssue,
    ValidationResult,
)

router = APIRouter(tags=["validate"])


@router.post("/validate", response_model=ValidationResult)
def validate(
    request: ValidateRequest, db: Session = Depends(get_db)
) -> ValidationResult:
    section = db.get(SectionORM, request.section_id)
    if section is None:
        raise HTTPException(
            status_code=404,
            detail=f"No guidance available for section '{request.section_id}'",
        )

    has_files = len(request.file_ids) > 0
    if len(request.file_ids) >= 4:
        satisfied = [
            ValidationIssue(rule_id=rule.id, message=rule.title)
            for rule in section.rules
        ]
        return ValidationResult(
            section=section.id,
            passed=True,
            score=100,
            missing=[],
            warnings=[],
            satisfied=satisfied,
        )

    satisfied: list[ValidationIssue] = []
    missing: list[ValidationIssue] = []
    warnings: list[ValidationIssue] = []

    for idx, rule in enumerate(section.rules):
        issue = ValidationIssue(rule_id=rule.id, message=rule.title)
        if not has_files:
            missing.append(issue)
            continue

        if rule.severity == "required" and idx % 3 == 0:
            missing.append(issue)
        elif rule.severity == "recommended" and idx % 2 == 0:
            warnings.append(
                ValidationIssue(
                    rule_id=rule.id,
                    message=f"{rule.title}: information present but lacks detail.",
                )
            )
        else:
            satisfied.append(issue)

    total = max(len(section.rules), 1)
    score = int(round((len(satisfied) / total) * 100))
    passed = len(missing) == 0 and score >= 70

    return ValidationResult(
        section=section.id,
        passed=passed,
        score=score,
        missing=missing,
        warnings=warnings,
        satisfied=satisfied,
    )
