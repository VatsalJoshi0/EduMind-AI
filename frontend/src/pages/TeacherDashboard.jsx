import { useEffect, useState } from "react";
import { Users, TrendingUp, BookOpen, Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AppNav from "../components/AppNav";
import Counter from "../components/ui/Counter";

const SUBJECT_COLORS = {
  Mathematics: "#2A3FF0", Science: "#059669", English: "#D97706",
  "Social Studies": "#7C3AED", Hindi: "#DC2626", "Computer Science": "#0891B2",
};

export default function TeacherDashboard() {
  const { token } = useAuth();
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetch("/api/dashboard/teacher", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setData).finally(() => setLoading(false));
  }, [token]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#07112B" }}>
      <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const stats = [
    { icon: <Users size={22} color="#60A5FA" />,     value: data?.total_students || 0, suffix: "",  label: "Students" },
    { icon: <TrendingUp size={22} color="#34D399" />, value: data?.class_avg || 0,    suffix: "%", label: "Class Average" },
    { icon: <BookOpen size={22} color="#F59E0B" />,   value: data?.quizzes_done || 0, suffix: "",  label: "Quizzes Completed" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#07112B" }}>
      <AppNav />
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">

        <div className="mb-10">
          <h1 className="text-white text-3xl font-bold mb-1">Teacher Dashboard 📋</h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Overview of your class performance</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="rounded-2xl p-6"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="mb-3">{s.icon}</div>
              <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "'Sora',sans-serif" }}>
                <Counter end={s.value} suffix={s.suffix} duration={1200} />
              </div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Class subject averages */}
          <div className="md:col-span-2 rounded-2xl p-6"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
              <TrendingUp size={16} color="#F59E0B" /> Class Subject Averages
            </h3>
            {Object.entries(data?.subject_averages || {}).map(([subj, score]) => (
              <div key={subj} className="mb-4">
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>{subj}</span>
                  <span className="text-sm font-bold" style={{ color: SUBJECT_COLORS[subj] || "#2A3FF0" }}>{score.toFixed(0)}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div className="h-full rounded-full" style={{
                    width: `${score}%`,
                    background: `linear-gradient(90deg, ${SUBJECT_COLORS[subj] || "#2A3FF0"}88, ${SUBJECT_COLORS[subj] || "#2A3FF0"})`,
                    transition: "width 1s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* AI Insight */}
          <div className="rounded-2xl p-5"
            style={{ background: "rgba(42,63,240,0.08)", border: "1px solid rgba(42,63,240,0.2)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={16} color="#F59E0B" />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#F59E0B" }}>AI Class Insight</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
              {data?.ai_insight || "Run the backend to get AI-powered class insights."}
            </p>
          </div>
        </div>

        {/* Student list */}
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="px-6 py-4 flex items-center gap-2"
            style={{ background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <Users size={16} color="#F59E0B" />
            <h3 className="text-white font-semibold text-sm">Student List</h3>
          </div>
          {(data?.students || []).map((s, i) => (
            <div key={i}>
              <div
                className="px-6 py-4 flex items-center justify-between cursor-pointer transition-all"
                style={{ background: expanded === i ? "rgba(255,255,255,0.04)" : "transparent",
                  borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                onClick={() => setExpanded(expanded === i ? null : i)}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: "linear-gradient(135deg,#2A3FF0,#7C3AED)" }}>{s.name[0]}</div>
                  <div>
                    <div className="text-sm text-white font-medium">{s.name}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{s.grade}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-sm font-bold" style={{ color: s.overall >= 70 ? "#34D399" : "#F87171" }}>{s.overall.toFixed(0)}%</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Overall</div>
                  </div>
                  <div className="text-right hidden md:block">
                    <div className="text-xs font-medium" style={{ color: "#F87171" }}>{s.weakest}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Needs help</div>
                  </div>
                  {expanded === i ? <ChevronUp size={14} color="rgba(255,255,255,0.4)" /> : <ChevronDown size={14} color="rgba(255,255,255,0.4)" />}
                </div>
              </div>
              {expanded === i && (
                <div className="px-6 pb-4 pt-2" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <div className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.35)" }}>Subject Scores</div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(s.subjects || {}).map(([subj, score]) => (
                      <div key={subj} className="px-3 py-1 rounded-lg text-xs font-medium"
                        style={{ background: "rgba(255,255,255,0.06)", color: SUBJECT_COLORS[subj] || "#fff" }}>
                        {subj}: {score.toFixed(0)}%
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
