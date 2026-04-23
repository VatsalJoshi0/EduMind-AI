# EduMind AI 🧠

> **Adaptive AI Tutor for School & College Students**
> Aligned with **UN SDG 4 — Quality Education**

---

## System Architecture

```mermaid
graph TD
    USER["🎓 Student / Teacher / Parent<br/>(Browser)"]

    subgraph FRONTEND ["Frontend — React + Vite (port 5173)"]
        direction TB
        APP["App.jsx<br/>(Root Composer)"]
        NAV["Nav.jsx"]
        HERO["Hero.jsx"]
        FEAT["Features.jsx"]
        DASH["AnalyticsDashboard.jsx<br/>(useEffect → useFetch)"]
        FOOT["Footer.jsx"]
        CONST["constants.js<br/>(Static Data)"]
        HOOKS["hooks/<br/>useInView · useFetch"]
    end

    subgraph BACKEND ["Backend — FastAPI (port 8000)"]
        direction TB
        MAIN["main.py<br/>(FastAPI App + CORS)"]
        HEALTH["GET /health"]
        ASSESS["POST /assessment"]
        ANALYT["GET /analytics"]
        ENGINE["adaptive_engine.py<br/>(adjust_difficulty · generate_lesson_plan)"]
        MODELS["models.py<br/>(User · QuizResult · ProgressData)"]
    end

    USER -->|"HTTP / HTTPS"| FRONTEND
    DASH -->|"fetch /api/analytics<br/>(Vite proxy → port 8000)"| ANALYT
    ASSESS --> ENGINE
    ENGINE --> MODELS
    ANALYT --> MODELS
    HEALTH --> MAIN
    MAIN --> HEALTH
    MAIN --> ASSESS
    MAIN --> ANALYT
```

---

## Project Vision — SDG 4: Quality Education

India has over **250 million students** who face a systemic education crisis:

| Problem | Scale |
|---|---|
| One-size-fits-all classrooms | 30–60 students per teacher |
| No access to quality tutoring | Rural & Tier-2/3 cities |
| Learning gaps go undetected | Until exam failure |
| Language barriers | 100+ regional languages in India |

**EduMind AI** directly advances [SDG 4](https://sdgs.un.org/goals/goal4) by delivering:
- ✅ Inclusive, equitable quality education for all
- ✅ Elimination of learning disparities across income & geography
- ✅ Universal access to quality learning materials (offline-first)
- ✅ AI-powered insights to support teachers

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend Framework** | [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) | Fast, modular UI |
| **Styling** | [Tailwind CSS v3](https://tailwindcss.com/) | Utility-first, design-token-driven |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent SVG icon set |
| **Backend Framework** | [FastAPI](https://fastapi.tiangolo.com/) | High-performance Python API |
| **Data Validation** | [Pydantic v2](https://docs.pydantic.dev/latest/) | Type-safe request/response schemas |
| **ASGI Server** | [Uvicorn](https://www.uvicorn.org/) | Production-grade async server |
| **Env Management** | [python-dotenv](https://pypi.org/project/python-dotenv/) | Secrets out of code |
| **Future AI** | OpenAI / IBM WatsonX | Adaptive lesson & quiz generation |

---

## Repository Structure

```
IBM internship Project/
├── frontend/                   # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── FadeIn.jsx          # Scroll-triggered fade animation
│   │   │   │   └── Counter.jsx         # Animated number counter
│   │   │   ├── Nav.jsx                 # Fixed navigation bar
│   │   │   ├── Hero.jsx                # Full-viewport landing section
│   │   │   ├── Problem.jsx             # Problem statement cards
│   │   │   ├── Features.jsx            # Six AI feature cards
│   │   │   ├── HowItWorks.jsx          # 5-step process flow
│   │   │   ├── AnalyticsDashboard.jsx  # Live API data dashboard ★
│   │   │   ├── Audience.jsx            # Target audience segments
│   │   │   ├── CTABanner.jsx           # Call-to-action banner
│   │   │   └── Footer.jsx              # Footer with link columns
│   │   ├── hooks/
│   │   │   ├── useInView.js            # IntersectionObserver hook
│   │   │   └── useFetch.js             # Generic API fetch hook ★
│   │   ├── constants.js                # All static data arrays ★
│   │   ├── App.jsx                     # Root component
│   │   └── index.css                   # Tailwind + custom CSS
│   ├── tailwind.config.js
│   ├── vite.config.js                  # Dev proxy → FastAPI :8000
│   └── .env.example
│
├── backend/                    # FastAPI + Python
│   ├── main.py                 # App + endpoints + CORS ★
│   ├── models.py               # Pydantic schemas ★
│   ├── adaptive_engine.py      # Adaptive learning service ★
│   ├── requirements.txt
│   └── .env.example
│
├── EduMindAI.jsx               # Original monolithic prototype (kept for reference)
└── README.md
```

`★` = key new file

---

## Setup & Running Locally

### Prerequisites
- **Node.js** ≥ 18 and **npm** ≥ 9
- **Python** ≥ 3.11 and **pip**

---

### 1. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start Vite dev server (http://localhost:5173)
npm run dev
```

The Vite dev server proxies all `/api/*` requests to the FastAPI backend, so no CORS issues in development.

**Environment variables** — copy and edit:
```bash
cp .env.example .env
```

---

### 2. Backend

```bash
cd backend

# (Recommended) Create a virtual environment
python -m venv .venv
.venv\Scripts\activate        # Windows
# OR: source .venv/bin/activate  # macOS / Linux

# Install dependencies
pip install -r requirements.txt

# Copy and configure env file
cp .env.example .env

# Start FastAPI with hot-reload (http://localhost:8000)
uvicorn main:app --reload
```

Interactive API docs are available at **http://localhost:8000/docs**

---

### 3. Verify the Connection

With both servers running:

1. Open **http://localhost:5173** — the React app should load.
2. Scroll to the **"Student Progress & Platform Impact"** section — it fetches from `GET /api/analytics` and renders live progress bars.
3. The backend health check: `curl http://localhost:8000/health`

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/health` | System status check |
| `POST` | `/assessment` | Submit adaptive quiz, get scored result + next difficulty |
| `GET` | `/analytics` | Progress dashboard data (mock, production-ready shape) |
| `GET` | `/docs` | Auto-generated Swagger UI |
| `GET` | `/redoc` | ReDoc API documentation |

### Example: `POST /assessment`

```json
{
  "user_id": "u_001",
  "subject": "Mathematics",
  "answers": [1, 0, 2, 1, 3, 0, 2, 1, 0, 3]
}
```

Response:
```json
{
  "user_id": "u_001",
  "subject": "Mathematics",
  "score": 10,
  "total": 10,
  "percentage": 100.0,
  "difficulty": "advanced",
  "timestamp": "2025-01-01T00:00:00"
}
```

---

## Future Roadmap

- [ ] **WatsonX Integration** — replace `generate_lesson_plan()` stub with real WatsonX Granite API calls
- [ ] **OpenAI Integration** — conversational AI tutor via GPT-4o
- [ ] **Database Layer** — PostgreSQL + SQLAlchemy for real student data
- [ ] **Authentication** — JWT-based auth for students, teachers, and parents
- [ ] **Multilingual Support** — i18n for 10+ regional languages
- [ ] **Offline PWA** — service workers for offline-first learning
- [ ] **Mobile App** — React Native port

---

## License

MIT — Built for the **IBM SkillsBuild AICTE Internship** programme.
