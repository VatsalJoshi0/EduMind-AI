"""
adaptive_engine.py
Service layer for EduMind AI's adaptive learning logic.

This module is intentionally kept as a placeholder / stub layer so the API
surface and function signatures are defined and usable.  Replace the bodies
with real ML / LLM calls (OpenAI / IBM WatsonX) as the product matures.
"""

from __future__ import annotations

from typing import Dict, List


# ── Difficulty thresholds ─────────────────────────────────────────────── #

DIFFICULTY_LEVELS = ["beginner", "intermediate", "advanced"]

DIFFICULTY_THRESHOLDS: Dict[str, tuple[int, int]] = {
    # difficulty → (min_score%, max_score%)
    "beginner":     (0,   50),
    "intermediate": (51,  79),
    "advanced":     (80, 100),
}


def score_to_difficulty(score_percent: float) -> str:
    """
    Map a raw percentage score to a difficulty label.

    Args:
        score_percent: Student's score as a percentage (0–100).

    Returns:
        One of 'beginner', 'intermediate', or 'advanced'.
    """
    for level, (low, high) in DIFFICULTY_THRESHOLDS.items():
        if low <= score_percent <= high:
            return level
    return "beginner"


def adjust_difficulty(current_difficulty: str, score_percent: float) -> str:
    """
    Decide the next content difficulty based on current level + latest score.

    Logic:
      - Score ≥ 80 %  → promote to the next harder level (cap at 'advanced')
      - Score ≤ 40 %  → demote to the next easier level (cap at 'beginner')
      - Otherwise     → keep the same level

    Args:
        current_difficulty: Student's current difficulty ('beginner' | 'intermediate' | 'advanced')
        score_percent:      Score on the most recent assessment (0–100).

    Returns:
        New difficulty string.

    Example:
        >>> adjust_difficulty("beginner", 85)
        'intermediate'
        >>> adjust_difficulty("intermediate", 35)
        'beginner'
        >>> adjust_difficulty("advanced", 90)
        'advanced'
    """
    idx = DIFFICULTY_LEVELS.index(current_difficulty) if current_difficulty in DIFFICULTY_LEVELS else 0

    if score_percent >= 80:
        idx = min(idx + 1, len(DIFFICULTY_LEVELS) - 1)   # promote
    elif score_percent <= 40:
        idx = max(idx - 1, 0)                             # demote
    # else: stay put

    return DIFFICULTY_LEVELS[idx]


def generate_lesson_plan(
    user_profile: Dict,
    gaps: List[str],
    difficulty: str = "beginner",
) -> Dict:
    """
    Placeholder: generate a personalised lesson plan for a student.

    In production this will call the IBM WatsonX / OpenAI API with the
    student's gap analysis, learning style, and preferred language.

    Args:
        user_profile: Dict with at least { "name", "grade", "language" }.
        gaps:         List of topic strings where the student is weak.
        difficulty:   Target difficulty level for new content.

    Returns:
        A dict representing the lesson plan structure (stub).
    """
    if not gaps:
        gaps = ["General revision"]

    return {
        "student_name": user_profile.get("name", "Student"),
        "grade": user_profile.get("grade", "Unknown"),
        "language": user_profile.get("language", "en"),
        "difficulty": difficulty,
        "topics": gaps,
        "modules": [
            {
                "topic": gap,
                "type": "explanation",   # future: video | text | quiz | interactive
                "estimated_minutes": 15,
                "content_url": None,     # populated once CMS is integrated
            }
            for gap in gaps
        ],
        "note": (
            "⚠️  This is a placeholder lesson plan. "
            "Connect adaptive_engine.generate_lesson_plan() to WatsonX or OpenAI to generate real content."
        ),
    }


def evaluate_quiz(answers: List[int], answer_key: List[int]) -> Dict:
    """
    Score a student's quiz against the answer key.

    Args:
        answers:    List of answer indices from the student.
        answer_key: List of correct answer indices.

    Returns:
        Dict with { score, total, percentage, correct_indices, wrong_indices }.
    """
    if len(answers) != len(answer_key):
        raise ValueError("answers and answer_key must have the same length")

    correct = [i for i, (a, k) in enumerate(zip(answers, answer_key)) if a == k]
    wrong   = [i for i, (a, k) in enumerate(zip(answers, answer_key)) if a != k]

    score_pct = round(len(correct) / len(answer_key) * 100, 1)

    return {
        "score":           len(correct),
        "total":           len(answer_key),
        "percentage":      score_pct,
        "correct_indices": correct,
        "wrong_indices":   wrong,
    }
