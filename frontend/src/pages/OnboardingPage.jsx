import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AppNav from "../components/AppNav";

const SUBJECTS = ["Mathematics","Science","English","Social Studies","Hindi","Computer Science"];
const LANGUAGES = [
  { code: "en", label: "English" }, { code: "hi", label: "हिंदी" },
  { code: "ta", label: "தமிழ்" }, { code: "te", label: "తెలుగు" },
  { code: "bn", label: "বাংলা" }, { code: "mr", label: "मराठी" },
];
const DIFFICULTIES = [
  { id: "beginner",     label: "Beginner",     desc: "I need step-by-step help" },
  { id: "intermediate", label: "Intermediate",  desc: "I know the basics" },
  { id: "advanced",     label: "Advanced",      desc: "I want challenges" },
];

export default function OnboardingPage() {
  const { token, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step,       setStep]       = useState(0);
  const [subjects,   setSubjects]   = useState([]);
  const [difficulty, setDifficulty] = useState("intermediate");
  const [language,   setLanguage]   = useState("en");
  const [saving,     setSaving]     = useState(false);

  function toggleSubject(s) {
    setSubjects(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  }

  async function save() {
    setSaving(true);
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ subjects, difficulty, language, onboarded: true }),
      });
      updateUser({ subjects, difficulty, language, onboarded: true });
      navigate("/quiz");
    } catch { setSaving(false); }
  }

  const card = "rounded-2xl p-6 transition-all duration-200 cursor-pointer select-none";

  return (
    <div className="min-h-screen" style={{ background: "#07112B" }}>
      <AppNav />
      <div className="max-w-xl mx-auto px-6 pt-28 pb-20">

        {/* Progress dots */}
        <div className="flex items-center gap-2 mb-10 justify-center">
          {[0,1,2].map(i => (
            <div key={i} className="rounded-full transition-all"
              style={{ width: i === step ? 32 : 8, height: 8,
                background: i <= step ? "#2A3FF0" : "rgba(255,255,255,0.1)" }} />
          ))}
        </div>

        {/* Step 0 — Subjects */}
        {step === 0 && (
          <>
            <h1 className="text-white text-2xl font-bold mb-2 text-center">Pick Your Subjects</h1>
            <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
              Select all that you're currently studying
            </p>
            <div className="grid grid-cols-2 gap-3">
              {SUBJECTS.map(s => {
                const sel = subjects.includes(s);
                return (
                  <div key={s} onClick={() => toggleSubject(s)}
                    className={card}
                    style={{
                      background: sel ? "rgba(42,63,240,0.2)" : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${sel ? "#2A3FF0" : "rgba(255,255,255,0.1)"}`,
                    }}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium" style={{ color: sel ? "#fff" : "rgba(255,255,255,0.6)" }}>{s}</span>
                      {sel && <CheckCircle size={16} color="#2A3FF0" />}
                    </div>
                  </div>
                );
              })}
            </div>
            <button disabled={subjects.length === 0} onClick={() => setStep(1)}
              className="w-full flex items-center justify-center gap-2 mt-8 py-3.5 rounded-xl text-white font-semibold transition-all"
              style={{ background: subjects.length ? "linear-gradient(135deg,#2A3FF0,#1B2DD4)" : "rgba(255,255,255,0.1)",
                border: "none", cursor: subjects.length ? "pointer" : "not-allowed", fontFamily: "'Sora',sans-serif" }}>
              Continue <ArrowRight size={16} />
            </button>
          </>
        )}

        {/* Step 1 — Difficulty */}
        {step === 1 && (
          <>
            <h1 className="text-white text-2xl font-bold mb-2 text-center">Your Skill Level</h1>
            <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
              Be honest — the AI will adapt to you anyway!
            </p>
            <div className="flex flex-col gap-3">
              {DIFFICULTIES.map(d => {
                const sel = difficulty === d.id;
                return (
                  <div key={d.id} onClick={() => setDifficulty(d.id)}
                    className={card}
                    style={{ background: sel ? "rgba(42,63,240,0.2)" : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${sel ? "#2A3FF0" : "rgba(255,255,255,0.1)"}` }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold" style={{ color: sel ? "#fff" : "rgba(255,255,255,0.7)" }}>{d.label}</div>
                        <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{d.desc}</div>
                      </div>
                      {sel && <CheckCircle size={18} color="#2A3FF0" />}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep(0)} className="flex-1 py-3 rounded-xl text-sm font-medium"
                style={{ background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>
                Back
              </button>
              <button onClick={() => setStep(2)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold"
                style={{ background: "linear-gradient(135deg,#2A3FF0,#1B2DD4)", border: "none", cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}

        {/* Step 2 — Language */}
        {step === 2 && (
          <>
            <h1 className="text-white text-2xl font-bold mb-2 text-center">Preferred Language</h1>
            <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
              The AI tutor will respond in your chosen language
            </p>
            <div className="grid grid-cols-2 gap-3">
              {LANGUAGES.map(l => {
                const sel = language === l.code;
                return (
                  <div key={l.code} onClick={() => setLanguage(l.code)}
                    className={card}
                    style={{ background: sel ? "rgba(42,63,240,0.2)" : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${sel ? "#2A3FF0" : "rgba(255,255,255,0.1)"}` }}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium" style={{ color: sel ? "#fff" : "rgba(255,255,255,0.6)" }}>{l.label}</span>
                      {sel && <CheckCircle size={16} color="#2A3FF0" />}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl text-sm font-medium"
                style={{ background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>
                Back
              </button>
              <button onClick={save} disabled={saving} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold"
                style={{ background: "linear-gradient(135deg,#2A3FF0,#1B2DD4)", border: "none", cursor: saving ? "not-allowed" : "pointer", fontFamily: "'Sora',sans-serif", opacity: saving ? 0.7 : 1 }}>
                {saving ? "Saving…" : <><CheckCircle size={16} /> Start Learning</>}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
