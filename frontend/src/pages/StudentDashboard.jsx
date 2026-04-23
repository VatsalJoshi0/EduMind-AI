import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TrendingUp, BookOpen, MessageSquare, Zap, Award } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AppNav from "../components/AppNav";
import Counter from "../components/ui/Counter";

const SUBJECT_COLORS = {
  Mathematics: "#2A3FF0", Science: "#059669", English: "#D97706",
  "Social Studies": "#7C3AED", Hindi: "#DC2626", "Computer Science": "#0891B2",
};

export default function StudentDashboard() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/student", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setData).finally(() => setLoading(false));
  }, [token]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#07112B" }}>
      <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const stats = [
    { icon: <TrendingUp size={22} color="#60A5FA" />, value: data?.overall_score || 0, suffix: "%", label: "Overall Score" },
    { icon: <Zap size={22} color="#F59E0B" />,        value: data?.streak || 0,         suffix: " days", label: "Learning Streak" },
    { icon: <BookOpen size={22} color="#34D399" />,   value: data?.subjects_studied || 0, suffix: "", label: "Subjects Active" },
    { icon: <Award size={22} color="#F87171" />,      value: data?.quizzes_taken || 0,  suffix: "", label: "Quizzes Taken" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#07112B" }}>
      <AppNav />
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">

        {/* Greeting */}
        <div className="mb-10">
          <h1 className="text-white text-3xl font-bold mb-1">
            Welcome back, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)" }} className="text-sm">
            {user?.grade} · {user?.subjects?.join(", ") || "No subjects selected"}
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="mb-3">{s.icon}</div>
              <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "'Sora',sans-serif" }}>
                <Counter end={s.value} suffix={s.suffix} duration={1200} />
              </div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Subject progress */}
          <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
              <TrendingUp size={16} color="#F59E0B" /> Subject Performance
            </h3>
            {(data?.subjects || []).length === 0 && (
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>No quiz results yet. Take your first quiz!</p>
            )}
            {(data?.subjects || []).map(s => (
              <div key={s.name} className="mb-4">
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>{s.name}</span>
                  <span className="text-sm font-bold" style={{ color: SUBJECT_COLORS[s.name] || "#2A3FF0" }}>{s.score}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div className="h-full rounded-full" style={{
                    width: `${s.score}%`,
                    background: `linear-gradient(90deg, ${SUBJECT_COLORS[s.name] || "#2A3FF0"}88, ${SUBJECT_COLORS[s.name] || "#2A3FF0"})`,
                    transition: "width 1s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* AI Insight + Recent Results */}
          <div className="flex flex-col gap-4">
            {/* AI Insight */}
            {data?.ai_insight && (
              <div className="rounded-2xl p-5"
                style={{ background: "rgba(42,63,240,0.1)", border: "1px solid rgba(42,63,240,0.25)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#7C9AFF" }}>AI Insight</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>{data.ai_insight}</p>
              </div>
            )}

            {/* Recent quizzes */}
            <div className="rounded-2xl p-6 flex-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <h3 className="text-white font-semibold mb-4 text-sm">Recent Quizzes</h3>
              {(data?.recent_results || []).length === 0 && (
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>No quizzes yet.</p>
              )}
              {(data?.recent_results || []).slice(0,4).map((r, i) => (
                <div key={i} className="flex items-center justify-between mb-3 pb-3"
                  style={{ borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                  <div>
                    <div className="text-sm text-white">{r.subject}</div>
                    <div className="text-xs mt-0.5 capitalize" style={{ color: "rgba(255,255,255,0.35)" }}>{r.difficulty}</div>
                  </div>
                  <div className="text-sm font-bold" style={{ color: r.percentage >= 70 ? "#34D399" : "#F87171" }}>
                    {r.percentage.toFixed(0)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex gap-4">
          <button onClick={() => navigate("/chat")}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold"
            style={{ background: "linear-gradient(135deg,#2A3FF0,#1B2DD4)", border: "none", cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>
            <MessageSquare size={15} /> Continue Learning
          </button>
          <button onClick={() => navigate("/quiz")}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>
            <BookOpen size={15} /> Take a Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
