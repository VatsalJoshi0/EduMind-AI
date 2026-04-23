import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, ArrowRight, BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AppNav from "../components/AppNav";

export default function DiagnosticPage() {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [subject,     setSubject]     = useState(user?.subjects?.[0] || "Mathematics");
  const [questions,   setQuestions]   = useState([]);
  const [current,     setCurrent]     = useState(0);
  const [selected,    setSelected]    = useState(null);   // chosen option index
  const [feedback,    setFeedback]    = useState(null);   // "correct" | "wrong"
  const [answers,     setAnswers]     = useState([]);
  const [finished,    setFinished]    = useState(false);
  const [result,      setResult]      = useState(null);
  const [loading,     setLoading]     = useState(true);

  useEffect(() => { fetchQuestions(); }, [subject]);

  async function fetchQuestions() {
    setLoading(true); setQuestions([]); setCurrent(0);
    setSelected(null); setFeedback(null); setAnswers([]); setFinished(false); setResult(null);
    try {
      const res  = await fetch(`/api/quiz/questions?subject=${encodeURIComponent(subject)}&difficulty=${user?.difficulty || "intermediate"}`);
      const data = await res.json();
      setQuestions(data.questions || []);
    } finally { setLoading(false); }
  }

  function pickAnswer(idx) {
    if (selected !== null) return;
    const correct = questions[current].answer_index === idx;
    setSelected(idx);
    setFeedback(correct ? "correct" : "wrong");
    const newAnswers = [...answers, idx];
    setTimeout(async () => {
      if (current + 1 >= questions.length) {
        // Submit
        const res  = await fetch("/api/assessment", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ user_id: user.id, subject, answers: newAnswers }),
        });
        const data = await res.json();
        setResult(data); setFinished(true);
      } else {
        setCurrent(c => c + 1); setSelected(null); setFeedback(null); setAnswers(newAnswers);
      }
    }, 1200);
  }

  const q = questions[current];
  const pct = questions.length ? Math.round(((current) / questions.length) * 100) : 0;

  const optColor = (idx) => {
    if (selected === null) return { bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" };
    if (idx === questions[current]?.answer_index) return { bg: "rgba(52,211,153,0.15)", border: "#34D399", color: "#34D399" };
    if (idx === selected && feedback === "wrong") return { bg: "rgba(248,113,113,0.15)", border: "#F87171", color: "#F87171" };
    return { bg: "rgba(255,255,255,0.02)", border: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.35)" };
  };

  return (
    <div className="min-h-screen" style={{ background: "#07112B" }}>
      <AppNav />
      <div className="max-w-2xl mx-auto px-6 pt-28 pb-20">

        {/* Subject selector */}
        <div className="flex gap-2 flex-wrap mb-8">
          {(user?.subjects?.length ? user.subjects : ["Mathematics","Science","English"]).map(s => (
            <button key={s} onClick={() => setSubject(s)}
              className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background: subject === s ? "rgba(42,63,240,0.3)" : "rgba(255,255,255,0.06)",
                border: `1px solid ${subject === s ? "#2A3FF0" : "rgba(255,255,255,0.1)"}`,
                color: subject === s ? "#fff" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
              }}>
              {s}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex flex-col items-center gap-4 py-24">
            <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Loading questions…</p>
          </div>
        )}

        {!loading && !finished && q && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                <BookOpen size={14} /> {subject} · Question {current + 1} of {questions.length}
              </div>
              <span className="text-xs font-bold" style={{ color: "#2A3FF0" }}>{pct}%</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full mb-8" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${pct}%`, background: "linear-gradient(90deg,#2A3FF0,#7C3AED)" }} />
            </div>

            {/* Question card */}
            <div className="rounded-2xl p-8 mb-6"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-white text-lg font-medium leading-relaxed">{q.question}</p>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-3">
              {q.options.map((opt, idx) => {
                const c = optColor(idx);
                return (
                  <button key={idx} onClick={() => pickAnswer(idx)}
                    className="w-full text-left px-5 py-4 rounded-xl flex items-center gap-3 transition-all"
                    style={{ background: c.bg, border: `1.5px solid ${c.border}`, color: c.color, cursor: selected !== null ? "default" : "pointer", fontFamily: "'Sora',sans-serif" }}>
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: "rgba(255,255,255,0.08)" }}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {opt}
                    {selected !== null && idx === q.answer_index && <CheckCircle size={16} color="#34D399" className="ml-auto" />}
                    {selected === idx && feedback === "wrong" && <XCircle size={16} color="#F87171" className="ml-auto" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {feedback && (
              <div className="mt-4 px-5 py-3 rounded-xl text-sm"
                style={{
                  background: feedback === "correct" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                  border: `1px solid ${feedback === "correct" ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`,
                  color: feedback === "correct" ? "#34D399" : "#F87171",
                }}>
                <span className="font-semibold">{feedback === "correct" ? "✓ Correct! " : "✗ Not quite. "}</span>
                {q.explanation}
              </div>
            )}
          </>
        )}

        {/* Results screen */}
        {finished && result && (
          <div className="text-center">
            <div className="text-6xl mb-4">{result.percentage >= 80 ? "🎉" : result.percentage >= 50 ? "💪" : "📚"}</div>
            <h2 className="text-white text-2xl font-bold mb-2">Quiz Complete!</h2>
            <p className="mb-8" style={{ color: "rgba(255,255,255,0.5)" }}>
              You scored <span className="text-white font-bold">{result.score}/{result.total}</span> ({result.percentage.toFixed(0)}%)
            </p>
            <div className="rounded-2xl p-6 mb-8 inline-block"
              style={{ background: "rgba(42,63,240,0.1)", border: "1px solid rgba(42,63,240,0.3)" }}>
              <div className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Next difficulty level</div>
              <div className="text-white text-xl font-bold capitalize mt-1">{result.difficulty}</div>
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={fetchQuestions} className="px-6 py-3 rounded-xl text-sm font-semibold"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>
                Try Again
              </button>
              <button onClick={() => navigate("/chat")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold"
                style={{ background: "linear-gradient(135deg,#2A3FF0,#1B2DD4)", border: "none", cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>
                Start Learning <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
