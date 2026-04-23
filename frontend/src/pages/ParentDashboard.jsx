import { useEffect, useState } from "react";
import { TrendingUp, Sparkles, BookOpen, Clock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AppNav from "../components/AppNav";
import Counter from "../components/ui/Counter";

const SUBJECT_COLORS = {
  Mathematics: "#2A3FF0", Science: "#059669", English: "#D97706",
  "Social Studies": "#7C3AED", Hindi: "#DC2626", "Computer Science": "#0891B2",
};

const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

export default function ParentDashboard() {
  const { token } = useAuth();
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/parent", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setData).finally(() => setLoading(false));
  }, [token]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#07112B" }}>
      <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const child = data?.child;
  const stats = [
    { icon: <TrendingUp size={20} color="#60A5FA" />,  value: data?.overall_score || 0, suffix: "%", label: "This Week Score" },
    { icon: <BookOpen size={20} color="#34D399" />,    value: data?.subjects_active || 0, suffix: "",  label: "Active Subjects" },
    { icon: <Clock size={20} color="#F59E0B" />,       value: data?.streak || 0,         suffix: " days", label: "Study Streak" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#07112B" }}>
      <AppNav />
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-20">

        {/* Child header */}
        <div className="rounded-2xl p-6 mb-8 flex items-center gap-5"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#2A3FF0,#7C3AED)" }}>
            {child?.name?.[0] || "?"}
          </div>
          <div>
            <h1 className="text-white text-2xl font-bold">{child?.name || "Your Child"}</h1>
            <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
              {child?.grade || ""} · {(child?.subjects || []).join(", ")}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="mb-3">{s.icon}</div>
              <div className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Sora',sans-serif" }}>
                <Counter end={s.value} suffix={s.suffix} duration={1200} />
              </div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Subject progress */}
          <div className="rounded-2xl p-6"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
              <TrendingUp size={16} color="#F59E0B" /> Subject Progress
            </h3>
            {Object.entries(data?.subject_scores || {}).map(([subj, score]) => (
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

          {/* Weekly heatmap */}
          <div className="rounded-2xl p-6"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
              <Clock size={16} color="#34D399" /> Weekly Activity
            </h3>
            <div className="grid grid-cols-7 gap-2">
              {DAYS.map((d, i) => {
                const active = (data?.weekly_activity || [])[i] || false;
                return (
                  <div key={d} className="flex flex-col items-center gap-1.5">
                    <div className="w-8 h-8 rounded-lg"
                      style={{ background: active ? "#2A3FF0" : "rgba(255,255,255,0.06)", border: `1px solid ${active ? "rgba(42,63,240,0.5)" : "rgba(255,255,255,0.08)"}` }} />
                    <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>{d}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs mt-4" style={{ color: "rgba(255,255,255,0.3)" }}>
              {(data?.weekly_activity || []).filter(Boolean).length} of 7 days active this week
            </p>
          </div>
        </div>

        {/* AI Weekly Summary */}
        {data?.weekly_summary && (
          <div className="rounded-2xl p-6"
            style={{ background: "linear-gradient(135deg,rgba(42,63,240,0.08),rgba(124,58,237,0.08))", border: "1px solid rgba(42,63,240,0.2)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} color="#F59E0B" />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#F59E0B" }}>AI Weekly Summary</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>{data.weekly_summary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
