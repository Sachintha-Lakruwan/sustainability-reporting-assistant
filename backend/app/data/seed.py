"""Seed the database from `seed.json` if the sections table is empty.

This intentionally only seeds when the table is empty so the seed file does not
overwrite user edits. To force a re-seed, drop the `sections` table (cascading
deletes `guidance_rules` and `activity`) or use `force=True`.
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import ActivityItem, GuidanceRule, Section


logger = logging.getLogger(__name__)

SEED_FILE = Path(__file__).parent / "seed.json"


def load_seed_payload() -> dict[str, Any]:
    """Read and parse the seed JSON file from disk."""

    with SEED_FILE.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def seed_database(db: Session, *, force: bool = False) -> int:
    """Insert seed data if the database has no sections yet.

    Returns the number of sections that were inserted (0 if seeding was
    skipped because the table was already populated).
    """

    existing = db.scalar(select(Section).limit(1))
    if existing is not None and not force:
        logger.info("Seed skipped: sections table already populated")
        return 0

    if force:
        db.query(ActivityItem).delete()
        db.query(GuidanceRule).delete()
        db.query(Section).delete()
        db.flush()

    payload = load_seed_payload()
    sections_payload = payload.get("sections", [])
    activity_payload = payload.get("activity", [])

    for raw in sections_payload:
        section = Section(
            id=raw["id"],
            title=raw["title"],
            description=raw["description"],
            standard=raw["standard"],
            progress=int(raw.get("progress", 0)),
            icon=raw["icon"],
            order_index=int(raw.get("order_index", 0)),
            overview=raw.get("overview", ""),
            sample_text=raw.get("sample_text", ""),
            sample_citations=list(raw.get("sample_citations", [])),
            checklist=list(raw.get("checklist", [])),
            extracted_fields=list(raw.get("extracted_fields", [])),
        )
        for rule in raw.get("rules", []):
            section.rules.append(
                GuidanceRule(
                    id=rule["id"],
                    title=rule["title"],
                    summary=rule["summary"],
                    standard=rule["standard"],
                    severity=rule.get("severity", "required"),
                    order_index=int(rule.get("order_index", 0)),
                )
            )
        db.add(section)

    for raw in activity_payload:
        db.add(
            ActivityItem(
                id=raw["id"],
                section_id=raw["section_id"],
                action=raw["action"],
                timestamp_label=raw["timestamp_label"],
                actor=raw["actor"],
                order_index=int(raw.get("order_index", 0)),
            )
        )

    db.commit()
    logger.info("Seeded %d sections", len(sections_payload))
    return len(sections_payload)
