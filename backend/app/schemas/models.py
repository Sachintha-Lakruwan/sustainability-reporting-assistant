from __future__ import annotations

from typing import Literal, Optional

from pydantic import BaseModel, Field


# Section IDs are now dynamic (driven by the `sections` table), so this is a
# plain string at the API boundary. Validation that a section exists happens at
# the router level when looking it up.
SectionId = str


class Section(BaseModel):
    id: SectionId
    title: str
    description: str
    standard: str
    progress: int = Field(ge=0, le=100, default=0)
    icon: str


class GuidanceRule(BaseModel):
    id: str
    title: str
    summary: str
    standard: str
    severity: Literal["required", "recommended", "informational"] = "required"


class GuidanceResponse(BaseModel):
    section: SectionId
    title: str
    overview: str
    rules: list[GuidanceRule]
    checklist: list[str]


class UploadedFile(BaseModel):
    file_id: str
    filename: str
    size_bytes: int
    extracted_fields: list[str]


class ValidateRequest(BaseModel):
    section_id: SectionId
    file_ids: list[str] = Field(default_factory=list)


class ValidationIssue(BaseModel):
    rule_id: str
    message: str


class ValidationResult(BaseModel):
    section: SectionId
    passed: bool
    score: int = Field(ge=0, le=100)
    missing: list[ValidationIssue]
    warnings: list[ValidationIssue]
    satisfied: list[ValidationIssue]


class SampleRequest(BaseModel):
    section_id: SectionId
    file_ids: list[str] = Field(default_factory=list)
    tone: Optional[Literal["formal", "concise", "narrative"]] = "formal"


class SampleResponse(BaseModel):
    section: SectionId
    title: str
    content: str
    citations: list[str]


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    section_id: Optional[SectionId] = None
    message: str
    history: list[ChatMessage] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: ChatMessage
    suggestions: list[str]


class DashboardStats(BaseModel):
    total_sections: int
    sections_in_progress: int
    sections_completed: int
    open_issues: int
    average_score: int


class ActivityItem(BaseModel):
    id: str
    section_id: SectionId
    action: str
    timestamp: str
    actor: str


class DashboardResponse(BaseModel):
    stats: DashboardStats
    section_progress: list[Section]
    recent_activity: list[ActivityItem]
