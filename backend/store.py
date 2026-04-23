"""
store.py
In-memory data store for EduMind AI (demo / internship scope).

All data lives in module-level dicts. Resets on server restart.
Swap these dicts for SQLAlchemy session calls to add a real DB later.
"""

from __future__ import annotations
import uuid
from datetime import datetime
from typing import Dict, List, Any, Optional

# ── User accounts ─────────────────────────────────────────────────────── #
# key: email (lowercase)
# value: { id, name, email, hashed_password, role, grade, language,
#          subjects, difficulty, onboarded, created_at }
USERS: Dict[str, Dict] = {}

# ── Quiz results ──────────────────────────────────────────────────────── #
# key: user_id
QUIZ_RESULTS: Dict[str, List[Dict]] = {}

# ── Chat history ──────────────────────────────────────────────────────── #
# key: user_id
CHAT_HISTORY: Dict[str, List[Dict]] = {}

# ── Seed demo data (so dashboards work on first load) ────────────────── #
def _seed():
    """Populate a few demo users so Teacher/Parent dashboards have data."""
    import bcrypt
    
    def hash_pwd(pwd: str) -> str:
        return bcrypt.hashpw(pwd.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    hashed = hash_pwd("demo123")

    demo_users = [
        {
            "id": "demo_student_1",
            "name": "Priya Sharma",
            "email": "priya@demo.com",
            "hashed_password": hashed,
            "role": "student",
            "grade": "Grade 10",
            "language": "en",
            "subjects": ["Mathematics", "Science", "English"],
            "difficulty": "intermediate",
            "onboarded": True,
            "teacher_id": "demo_teacher_1",
            "parent_id": "demo_parent_1",
            "created_at": datetime.utcnow().isoformat(),
        },
        {
            "id": "demo_student_2",
            "name": "Arjun Patel",
            "email": "arjun@demo.com",
            "hashed_password": hashed,
            "role": "student",
            "grade": "Grade 10",
            "language": "en",
            "subjects": ["Mathematics", "Social Studies"],
            "difficulty": "beginner",
            "onboarded": True,
            "teacher_id": "demo_teacher_1",
            "parent_id": "demo_parent_2",
            "created_at": datetime.utcnow().isoformat(),
        },
        {
            "id": "demo_teacher_1",
            "name": "Ms. Kavitha Rao",
            "email": "teacher@demo.com",
            "hashed_password": hashed,
            "role": "teacher",
            "grade": None,
            "language": "en",
            "subjects": [],
            "difficulty": None,
            "onboarded": True,
            "created_at": datetime.utcnow().isoformat(),
        },
        {
            "id": "demo_parent_1",
            "name": "Ramesh Sharma",
            "email": "parent@demo.com",
            "hashed_password": hashed,
            "role": "parent",
            "grade": None,
            "language": "en",
            "subjects": [],
            "difficulty": None,
            "onboarded": True,
            "child_id": "demo_student_1",
            "created_at": datetime.utcnow().isoformat(),
        },
    ]

    for u in demo_users:
        USERS[u["email"]] = u

    # Seed quiz results for demo students
    QUIZ_RESULTS["demo_student_1"] = [
        {"subject": "Mathematics", "score": 8, "total": 10, "percentage": 80.0,
         "difficulty": "advanced", "timestamp": datetime.utcnow().isoformat()},
        {"subject": "Science", "score": 6, "total": 10, "percentage": 60.0,
         "difficulty": "intermediate", "timestamp": datetime.utcnow().isoformat()},
        {"subject": "English", "score": 9, "total": 10, "percentage": 90.0,
         "difficulty": "advanced", "timestamp": datetime.utcnow().isoformat()},
    ]
    QUIZ_RESULTS["demo_student_2"] = [
        {"subject": "Mathematics", "score": 5, "total": 10, "percentage": 50.0,
         "difficulty": "beginner", "timestamp": datetime.utcnow().isoformat()},
    ]

    # Seed some chat history
    CHAT_HISTORY["demo_student_1"] = [
        {"role": "user", "content": "Can you explain quadratic equations?",
         "timestamp": datetime.utcnow().isoformat()},
        {"role": "assistant", "content": "Great question! A quadratic equation has the form ax² + bx + c = 0. Before I explain the formula, can you tell me what you already know about factoring?",
         "timestamp": datetime.utcnow().isoformat()},
    ]


def new_id() -> str:
    return str(uuid.uuid4())[:8]


def get_user_by_email(email: str) -> Optional[Dict]:
    return USERS.get(email.lower())


def get_user_by_id(user_id: str) -> Optional[Dict]:
    for u in USERS.values():
        if u["id"] == user_id:
            return u
    return None


def get_students_for_teacher(teacher_id: str) -> List[Dict]:
    return [u for u in USERS.values()
            if u.get("role") == "student" and u.get("teacher_id") == teacher_id]


def get_child_for_parent(parent_id: str) -> Optional[Dict]:
    for u in USERS.values():
        if u.get("role") == "student" and u.get("parent_id") == parent_id:
            return u
    return None


def compute_student_stats(user_id: str) -> Dict:
    """Aggregate quiz results into per-subject stats for a student."""
    results = QUIZ_RESULTS.get(user_id, [])
    if not results:
        return {"overall": 0, "subjects": {}}

    by_subject: Dict[str, List[float]] = {}
    for r in results:
        by_subject.setdefault(r["subject"], []).append(r["percentage"])

    subject_avgs = {subj: round(sum(scores) / len(scores), 1)
                    for subj, scores in by_subject.items()}
    overall = round(sum(subject_avgs.values()) / len(subject_avgs), 1) if subject_avgs else 0

    return {"overall": overall, "subjects": subject_avgs}
