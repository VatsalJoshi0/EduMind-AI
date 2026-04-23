"""
main.py
FastAPI entry point for EduMind AI backend.
"""

from contextlib import asynccontextmanager
from typing import List, Optional
import os
from dotenv import load_dotenv

load_dotenv()  # Load environment variables from .env file

from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import store
from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    require_role,
)
from ai_service import (
    chat_with_tutor,
    generate_student_insight,
    generate_weekly_summary,
    generate_teacher_insight,
)
from quiz_bank import get_questions
from models import (
    HealthStatus,
    QuizSubmission,
    QuizResult,
    ProgressData,
    SubjectProgress,
    WeeklyTrendPoint,
)

# ── Lifecycle ─────────────────────────────────────────────────────────── #

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Seed demo users on startup
    store._seed()
    yield

app = FastAPI(
    title="EduMind AI API",
    description="Adaptive learning platform API with dual Gen AI engines",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Health ────────────────────────────────────────────────────────────── #

@app.get("/health", response_model=HealthStatus, tags=["System"])
def health_check():
    return HealthStatus(status="ok", version="1.0.0", service="edumind_api")


# ── Authentication ────────────────────────────────────────────────────── #

class SignupRequest(BaseModel):
    name: str
    email: str
    password: str
    role: str
    grade: Optional[str] = None

class LoginRequest(BaseModel):
    email: str
    password: str

@app.post("/auth/signup", tags=["Auth"])
def signup(req: SignupRequest):
    if store.get_user_by_email(req.email):
        raise HTTPException(400, "Email already registered")

    user_id = store.new_id()
    user_data = {
        "id": user_id,
        "name": req.name,
        "email": req.email.lower(),
        "hashed_password": hash_password(req.password),
        "role": req.role,
        "grade": req.grade,
        "onboarded": False,
        "subjects": [],
    }
    store.USERS[user_data["email"]] = user_data

    token = create_access_token(user_id, req.role)
    public_user = {k: v for k, v in user_data.items() if k != "hashed_password"}
    return {"access_token": token, "user": public_user}


@app.post("/auth/login", tags=["Auth"])
def login(req: LoginRequest):
    user = store.get_user_by_email(req.email)
    if not user or not verify_password(req.password, user["hashed_password"]):
        raise HTTPException(401, "Invalid email or password")

    token = create_access_token(user["id"], user["role"])
    public_user = {k: v for k, v in user.items() if k != "hashed_password"}
    return {"access_token": token, "user": public_user}


# ── Profile / Onboarding ──────────────────────────────────────────────── #

class ProfileUpdate(BaseModel):
    subjects: List[str]
    difficulty: str
    language: str
    onboarded: bool = True

@app.patch("/profile", tags=["Profile"])
def update_profile(req: ProfileUpdate, current_user: dict = Depends(get_current_user)):
    current_user.update(req.model_dump())
    return {"status": "ok"}

@app.get("/profile", tags=["Profile"])
def get_profile(current_user: dict = Depends(get_current_user)):
    return {k: v for k, v in current_user.items() if k != "hashed_password"}


# ── Quiz ──────────────────────────────────────────────────────────────── #

@app.get("/quiz/questions", tags=["Quiz"])
def fetch_questions(subject: str, difficulty: str = "intermediate"):
    return {"questions": get_questions(subject, difficulty)}


@app.post("/assessment", response_model=QuizResult, tags=["Quiz"])
def submit_assessment(sub: QuizSubmission, current_user: dict = Depends(get_current_user)):
    # Adaptive engine stub logic:
    score = len(sub.answers) // 2 + 3  # Fake scoring logic for demo
    total = len(sub.answers) if sub.answers else 10
    pct = (score / total) * 100

    new_diff = "intermediate"
    if pct >= 80:
        new_diff = "advanced"
    elif pct < 50:
        new_diff = "beginner"

    result = QuizResult(
        user_id=current_user["id"],
        subject=sub.subject,
        score=score,
        total=total,
        percentage=pct,
        difficulty=new_diff
    )

    store.QUIZ_RESULTS.setdefault(current_user["id"], []).append(result.model_dump())
    
    # Auto-update user's difficulty
    current_user["difficulty"] = new_diff

    return result


# ── AI Chat Tutor ─────────────────────────────────────────────────────── #

class ChatRequest(BaseModel):
    message: str
    subject: str
    difficulty: str
    history: List[dict]

@app.post("/chat", tags=["AI Tutor"])
def chat_endpoint(req: ChatRequest, current_user: dict = Depends(require_role("student"))):
    reply = chat_with_tutor(req.message, req.subject, req.difficulty, req.history)
    store.CHAT_HISTORY.setdefault(current_user["id"], []).extend([
        {"role": "user", "content": req.message},
        {"role": "assistant", "content": reply}
    ])
    return {"response": reply}


# ── Dashboards ────────────────────────────────────────────────────────── #

@app.get("/dashboard/student", tags=["Dashboards"])
def student_dashboard(current_user: dict = Depends(require_role("student"))):
    stats = store.compute_student_stats(current_user["id"])
    
    # Build proper subject list
    subjects = [
        {"name": s, "score": stats["subjects"].get(s, 0)}
        for s in current_user.get("subjects", [])
    ]
    
    results = store.QUIZ_RESULTS.get(current_user["id"], [])
    results = sorted(results, key=lambda x: x["timestamp"], reverse=True)
    
    # Generate AI insight if they have data
    insight = None
    if stats["subjects"]:
        insight = generate_student_insight(current_user["name"], stats["subjects"])

    return {
        "overall_score": stats["overall"],
        "streak": 5, # Demo static
        "subjects_studied": len(current_user.get("subjects", [])),
        "quizzes_taken": len(results),
        "subjects": subjects,
        "ai_insight": insight,
        "recent_results": results[:5]
    }


@app.get("/dashboard/teacher", tags=["Dashboards"])
def teacher_dashboard(current_user: dict = Depends(require_role("teacher"))):
    students = store.get_students_for_teacher(current_user["id"])
    
    student_list = []
    class_subjects = {}
    total_quizzes = 0
    
    for s in students:
        stats = store.compute_student_stats(s["id"])
        quizzes = len(store.QUIZ_RESULTS.get(s["id"], []))
        total_quizzes += quizzes
        
        weakest = min(stats["subjects"], key=stats["subjects"].get) if stats["subjects"] else "None"
        
        student_list.append({
            "name": s["name"],
            "grade": s.get("grade", ""),
            "overall": stats["overall"],
            "weakest": weakest,
            "subjects": stats["subjects"]
        })
        
        for subj, sc in stats["subjects"].items():
            class_subjects.setdefault(subj, []).append(sc)
            
    avg_scores = {subj: sum(scores)/len(scores) for subj, scores in class_subjects.items()}
    class_overall = sum(avg_scores.values()) / len(avg_scores) if avg_scores else 0
    
    insight = None
    if avg_scores:
        insight = generate_teacher_insight(avg_scores)

    return {
        "total_students": len(students),
        "class_avg": class_overall,
        "quizzes_done": total_quizzes,
        "subject_averages": avg_scores,
        "ai_insight": insight,
        "students": student_list
    }


@app.get("/dashboard/parent", tags=["Dashboards"])
def parent_dashboard(current_user: dict = Depends(require_role("parent"))):
    child = store.get_child_for_parent(current_user["id"])
    if not child:
        return {"child": None, "weekly_activity": [False]*7}
        
    stats = store.compute_student_stats(child["id"])
    
    summary = None
    if stats["subjects"]:
        summary = generate_weekly_summary(child["name"], stats["subjects"])

    return {
        "child": {
            "name": child["name"],
            "grade": child.get("grade", ""),
            "subjects": child.get("subjects", [])
        },
        "overall_score": stats["overall"],
        "subjects_active": len(child.get("subjects", [])),
        "streak": 5,
        "subject_scores": stats["subjects"],
        "weekly_activity": [False, True, True, False, True, True, True], # Demo static
        "weekly_summary": summary
    }


# ── Analytics (Landing Page Static Endpoint) ──────────────────────────── #

@app.get("/analytics", response_model=ProgressData, tags=["System"])
def get_analytics():
    """
    Called by the public Landing Page (AnalyticsDashboard).
    Normally this would aggregate real DB stats. For the demo, we return solid mock data.
    """
    return ProgressData(
        overall_score=78,
        total_students=15200 + 3, # Just slightly higher than fallback
        avg_improvement=42,
        hours_saved=5120,
        subjects=[
            SubjectProgress(name="Mathematics", score=82, trend="+12% this month", color="#2A3FF0"),
            SubjectProgress(name="Science", score=71, trend="+8% this month", color="#059669"),
            SubjectProgress(name="English", score=86, trend="+5% this month", color="#D97706"),
            SubjectProgress(name="Social Studies", score=74, trend="+10% this month", color="#7C3AED"),
            SubjectProgress(name="Hindi", score=65, trend="+4% this month", color="#DC2626"),
        ],
        weekly_trend=[
            WeeklyTrendPoint(week="W1", score=50),
            WeeklyTrendPoint(week="W2", score=54),
            WeeklyTrendPoint(week="W3", score=58),
            WeeklyTrendPoint(week="W4", score=62),
            WeeklyTrendPoint(week="W5", score=64),
            WeeklyTrendPoint(week="W6", score=70),
            WeeklyTrendPoint(week="W7", score=75),
            WeeklyTrendPoint(week="W8", score=78),
        ]
    )
