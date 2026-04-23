"""
models.py
Pydantic v2 schemas for EduMind AI backend.

Defines the data shapes for:
  - User          : student profile
  - QuizResult    : result from a single adaptive assessment
  - ProgressData  : analytics payload returned by GET /analytics
"""

from __future__ import annotations

from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field


# ── User ──────────────────────────────────────────────────────────────── #

class User(BaseModel):
    """Represents a registered student."""

    id: str = Field(..., description="Unique user identifier (UUID or similar)")
    name: str = Field(..., min_length=1, max_length=120)
    email: str = Field(..., description="Student's email address")
    grade: Optional[str] = Field(
        None,
        description="School grade or college year, e.g. 'Grade 10' or 'B.E. 2nd Year'",
    )
    language: str = Field(
        default="en",
        description="Preferred language code (e.g. en, hi, ta, te, bn)",
    )
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = {"json_schema_extra": {"example": {
        "id": "u_001",
        "name": "Priya Sharma",
        "email": "priya@example.com",
        "grade": "Grade 10",
        "language": "hi",
    }}}


# ── Quiz / Assessment ─────────────────────────────────────────────────── #

class QuizSubmission(BaseModel):
    """Payload sent by the frontend when a student submits a quiz."""

    user_id: str
    subject: str = Field(..., description="Subject name, e.g. 'Mathematics'")
    answers: List[int] = Field(
        ...,
        description="List of answer indices selected by the student",
    )
    time_taken_seconds: Optional[int] = Field(
        None, description="Time taken to complete the quiz in seconds"
    )


class QuizResult(BaseModel):
    """Stored result after evaluating a quiz submission."""

    user_id: str
    subject: str
    score: int = Field(..., ge=0, description="Raw score (correct answers)")
    total: int = Field(..., gt=0, description="Total number of questions")
    percentage: float = Field(..., ge=0.0, le=100.0)
    difficulty: str = Field(
        ...,
        description="Difficulty level assigned AFTER the quiz: 'beginner' | 'intermediate' | 'advanced'",
    )
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    model_config = {"json_schema_extra": {"example": {
        "user_id": "u_001",
        "subject": "Mathematics",
        "score": 7,
        "total": 10,
        "percentage": 70.0,
        "difficulty": "intermediate",
    }}}


# ── Analytics ─────────────────────────────────────────────────────────── #

class SubjectProgress(BaseModel):
    """Per-subject analytics row for the progress dashboard."""

    name: str
    score: int = Field(..., ge=0, le=100, description="Average score (0–100)")
    trend: str = Field(..., description="Human-readable trend, e.g. '+12% this week'")
    color: str = Field(..., description="Hex colour for the progress bar, e.g. '#2A3FF0'")


class WeeklyTrendPoint(BaseModel):
    """One data point in the 8-week learning trend chart."""

    week: str = Field(..., description="Short label, e.g. 'W1'")
    score: int = Field(..., ge=0, le=100)


class ProgressData(BaseModel):
    """Full analytics payload returned by GET /analytics."""

    overall_score: int = Field(..., ge=0, le=100)
    total_students: int = Field(..., ge=0)
    avg_improvement: int = Field(..., ge=0)
    hours_saved: int = Field(..., ge=0)
    subjects: List[SubjectProgress]
    weekly_trend: List[WeeklyTrendPoint]

    model_config = {"json_schema_extra": {"example": {
        "overall_score": 74,
        "total_students": 12500,
        "avg_improvement": 38,
        "hours_saved": 4700,
        "subjects": [
            {"name": "Mathematics", "score": 78, "trend": "+8% this month", "color": "#2A3FF0"},
        ],
        "weekly_trend": [
            {"week": "W1", "score": 45},
        ],
    }}}


# ── Health check ─────────────────────────────────────────────────────── #

class HealthStatus(BaseModel):
    status: str
    version: str
    service: str
