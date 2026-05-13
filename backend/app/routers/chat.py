from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Section as SectionORM
from app.schemas.models import ChatMessage, ChatRequest, ChatResponse

router = APIRouter(tags=["chat"])


_DEFAULT_SUGGESTIONS = [
    "What are the required disclosures for this section?",
    "Summarize SLFRS S1 reporting expectations.",
    "Give me a sample paragraph I can adapt.",
    "What information am I missing?",
]


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest, db: Session = Depends(get_db)) -> ChatResponse:
    section_title = "the selected section"
    suggestions = list(_DEFAULT_SUGGESTIONS)

    if request.section_id:
        section = db.get(SectionORM, request.section_id)
        if section is not None:
            section_title = section.title
            suggestions = [
                f"List the required rules for {section.title}.",
                f"Help me draft the {section.title} disclosure.",
                "What evidence should I attach?",
                "Run a validation check.",
            ]

    reply_text = (
        f"(Dummy assistant) You asked about \"{request.message.strip()}\" in the "
        f"context of {section_title}. In the live system this will be answered "
        "by the RAG pipeline using SLFRS S1/S2 source documents and the data "
        "you have uploaded."
    )

    return ChatResponse(
        reply=ChatMessage(role="assistant", content=reply_text),
        suggestions=suggestions,
    )
