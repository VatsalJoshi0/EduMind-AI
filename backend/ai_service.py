"""
ai_service.py
Multi-Model AI integration for EduMind AI tutor.

Supports round-robin ("turn by turn") switching between:
1. OpenAI (gpt-4o-mini)
2. Google Gemini (gemini-2.5-flash)
3. IBM WatsonX (meta-llama/llama-3-70b-instruct)
"""

from __future__ import annotations

import os
import json
import httpx
from typing import List, Dict, Optional

# Track the current turn for round-robin
_turn_index = 0
_available_providers = []

# ── Dynamic Provider Discovery ────────────────────────────────────────── #

def _get_available_providers() -> List[str]:
    """Check .env keys to see which LLMs are ready to be used."""
    global _available_providers
    if not _available_providers:
        if os.getenv("OPENAI_API_KEY") and os.getenv("OPENAI_API_KEY") != "your_openai_key_here":
            _available_providers.append("openai")
        if os.getenv("GEMINI_API_KEY") and os.getenv("GEMINI_API_KEY") != "your_gemini_key_here":
            _available_providers.append("gemini")
        if os.getenv("WATSONX_API_KEY") and os.getenv("WATSONX_API_KEY") != "your_watsonx_key_here":
            _available_providers.append("watsonx")
            
        if not _available_providers:
            _available_providers = ["fallback"]  # Safety net
    return _available_providers

def _get_next_provider() -> str:
    global _turn_index
    providers = _get_available_providers()
    provider = providers[_turn_index % len(providers)]
    _turn_index += 1
    return provider


# ── System prompt ─────────────────────────────────────────────────────── #
TUTOR_SYSTEM = """You are EduMind — a warm, patient, Socratic AI tutor for Indian school and college students.

Your strictly enforced rules:
1. NEVER give direct answers immediately. First ask a guiding question to make the student think.
2. Keep responses SHORT — under 120 words. Use simple English.
3. STRICTLY STAY ON TOPIC. You are a tutor for the subject '{subject}'. If the student asks a question completely unrelated to '{subject}', politely decline and guide them back.
4. Use Indian examples and contexts (cricket, Bollywood, Indian history) where relevant.
5. If the student is stuck after 2 attempts, give a step-by-step hint.
6. end your response with an encouraging line.

Subject Focus: {subject} | Student Level: {difficulty}
"""

# ── Gateway ───────────────────────────────────────────────────────────── #

def chat_with_tutor(message: str, subject: str, difficulty: str, history: List[Dict]) -> str:
    system_prompt = TUTOR_SYSTEM.format(subject=subject, difficulty=difficulty)
    provider = _get_next_provider()
    
    print(f"[AI ROUTER] Routing chat request to: {provider.upper()}")
    
    try:
        if provider == "openai":
            return _chat_openai(system_prompt, message, history)
        elif provider == "gemini":
            return _chat_gemini(system_prompt, message, history)
        elif provider == "watsonx":
            return _chat_watsonx(system_prompt, message, history)
    except Exception as e:
        print(f"[AI ROUTER] {provider.upper()} failed: {e}. Falling back to rules.")
        
    return _rule_based_response(message, subject)

# ── Provider: OpenAI ──────────────────────────────────────────────────── #

def _chat_openai(system: str, msg: str, history: List[Dict]) -> str:
    from openai import OpenAI
    client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    messages = [{"role": "system", "content": system}]
    for turn in history[-8:]:
        role = "assistant" if turn.get("role") in ["assistant", "model"] else "user"
        messages.append({"role": role, "content": turn.get("content", "")})
    messages.append({"role": "user", "content": msg})

    resp = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        temperature=0.7,
        max_tokens=400
    )
    return "[via OpenAI] " + resp.choices[0].message.content.strip()

# ── Provider: Gemini ──────────────────────────────────────────────────── #

def _chat_gemini(system: str, msg: str, history: List[Dict]) -> str:
    import google.generativeai as genai
    genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
    client = genai.GenerativeModel(model_name="gemini-2.5-flash")
    
    history_text = ""
    for turn in history[-6:]:
        role_name = "Tutor" if turn.get("role") in ["assistant", "model"] else "Student"
        history_text += f"{role_name}: {turn.get('content', '')}\n\n"

    prompt = f"{system}\n\n--- CHAT HISTORY ---\n{history_text}Student: {msg}\n\nTutor:"
    
    resp = client.generate_content(prompt)
    return "[via Gemini] " + resp.text.strip()

# ── Provider: IBM WatsonX ─────────────────────────────────────────────── #

def _get_ibm_token(api_key: str) -> str:
    # Get IAM token for WatsonX
    url = "https://iam.cloud.ibm.com/identity/token"
    headers = {"Content-Type": "application/x-www-form-urlencoded"}
    data = {"grant_type": "urn:ibm:params:oauth:grant-type:apikey", "apikey": api_key}
    
    with httpx.Client() as client:
        r = client.post(url, headers=headers, data=data)
        r.raise_for_status()
        return r.json()["access_token"]

def _chat_watsonx(system: str, msg: str, history: List[Dict]) -> str:
    api_key = os.getenv("WATSONX_API_KEY")
    project_id = os.getenv("WATSONX_PROJECT_ID")
    base_url = os.getenv("WATSONX_URL", "https://us-south.ml.cloud.ibm.com")
    
    access_token = _get_ibm_token(api_key)
    
    # We will use Llama 3 on WatsonX
    url = f"{base_url}/ml/v1/text/generation?version=2023-05-29"
    headers = {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": f"Bearer {access_token}"
    }
    
    history_text = ""
    for turn in history[-4:]:
        role_name = "Tutor" if turn.get("role") in ["assistant", "model"] else "Student"
        history_text += f"{role_name}: {turn.get('content', '')}\n"

    combined_prompt = f"<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n{system}<|eot_id|><|start_header_id|>user<|end_header_id|>\n{history_text}Student: {msg}<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n"
    
    payload = {
        "input": combined_prompt,
        "parameters": {
            "decoding_method": "greedy",
            "max_new_tokens": 400,
            "stop_sequences": ["<|eot_id|>"]
        },
        "model_id": "meta-llama/llama-3-70b-instruct",
        "project_id": project_id
    }
    
    with httpx.Client(timeout=30.0) as client:
        r = client.post(url, headers=headers, json=payload)
        r.raise_for_status()
        output = r.json()["results"][0]["generated_text"].strip()
        return "[via WatsonX] " + output


# ── AI Insight generators (Default to OpenAI for pure speed) ──────────── #
# For dashboards we don't necessarily need round-robin.

def generate_student_insight(name: str, subject_scores: Dict[str, float]) -> str:
    try:
        from openai import OpenAI
        client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        scores_text = ", ".join(f"{s}: {v:.0f}%" for s, v in subject_scores.items())
        prompt = f"Student {name} scores: {scores_text}. Write ONE encouraging, actionable insight (max 15 words) on what to focus on."
        resp = client.chat.completions.create(model="gpt-4o-mini", messages=[{"role": "user", "content": prompt}], max_tokens=40)
        return resp.choices[0].message.content.strip()
    except:
        weakest = min(subject_scores, key=subject_scores.get) if subject_scores else "your subjects"
        return f"Keep pushing, {name}! Focus more time on {weakest} to boost your overall performance. 🎯"

def generate_weekly_summary(child_name: str, subject_scores: Dict[str, float]) -> str:
    return _rule_based_summary(child_name, subject_scores)

def generate_teacher_insight(class_scores: Dict[str, float]) -> str:
    try:
        from openai import OpenAI
        client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        weakest = min(class_scores, key=class_scores.get)
        prompt = f"Class averages: {class_scores}. Write ONE actionable teaching strategy (max 20 words) for the weakest area: {weakest}."
        resp = client.chat.completions.create(model="gpt-4o-mini", messages=[{"role": "user", "content": prompt}], max_tokens=40)
        return resp.choices[0].message.content.strip()
    except:
        weakest = min(class_scores, key=class_scores.get) if class_scores else "all subjects"
        return f"Consider dedicating an extra session to {weakest} — it has the lowest class average."


# ── Fallback ──────────────────────────────────────────────────────────── #

def _rule_based_response(message: str, subject: str) -> str:
    return f"[Fallback Alert] I'm having trouble connecting to my AI brains! However, I am your EduMind tutor for {subject}. Could you tell me more about what chapter you are currently studying?"

def _rule_based_summary(name: str, scores: Dict[str, float]) -> str:
    if not scores: return f"{name} is just getting started. Encourage them to take a quiz!"
    best = max(scores, key=scores.get)
    return f"{name} is doing well in {best} this week! Keep encouraging regular study sessions."
