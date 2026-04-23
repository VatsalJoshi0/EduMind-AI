import { Activity, Users, Award, TrendingUp, Clock, Wifi, WifiOff } from "lucide-react";
import { useFetch } from "../hooks/useFetch";
import FadeIn from "./ui/FadeIn";
import Counter from "./ui/Counter";

/* ── Fallback data shown when the FastAPI backend is offline ─────────── */
const FALLBACK_DATA = {
  overall_score: 74,
  total_students: 12500,
  avg_improvement: 38,
  hours_saved: 4700,
  subjects: [
    { name: "Mathematics",    score: 78, trend: "+8% this month",  color: "#2A3FF0" },
    { name: "Science",        score: 65, trend: "+5% this month",  color: "#059669" },
    { name: "English",        score: 82, trend: "+11% this month", color: "#D97706" },
    { name: "Social Studies", score: 70, trend: "+4% this month",  color: "#7C3AED" },
    { name: "Hindi",          score: 55, trend: "+2% this month",  color: "#DC2626" },
  ],
  weekly_trend: [
    { week: "W1", score: 45 }, { week: "W2", score: 52 },
    { week: "W3", score: 58 }, { week: "W4", score: 61 },
    { week: "W5", score: 67 }, { week: "W6", score: 70 },
    { week: "W7", score: 72 }, { week: "W8", score: 74 },
  ],
};

/**
 * AnalyticsDashboard — fetches live data from GET /api/analytics.
 * Falls back to FALLBACK_DATA when the backend is offline so the
 * dashboard always renders fully in any environment.
 *
 * Status indicators:
 *   ● Green pill  → live backend connected
 *   ○ Grey pill   → showing demo data (backend not running)
 */
export default function AnalyticsDashboard() {
  const { data, loading, error } = useFetch("/api/analytics");

  /* Use live data if available; otherwise use fallback once loading finishes */
  const d = data ?? (!loading ? FALLBACK_DATA : null);
  const isLive = !!data && !error;

  return (
    <section
      id="impact"
      className="py-[100px] px-6 relative overflow-hidden"
      style={{ background: "#07112B" }}
    >
      {/* Decorative orb */}
      <div className="orb1 absolute -top-[20%] -right-[10%] w-[50vw] h-[50vw] rounded-full pointer-events-none opacity-50" />

      <div className="max-w-[1100px] mx-auto relative z-10">

        {/* ── Section header ────────────────────── */}
        <FadeIn className="text-center mb-[60px]">

          {/* SDG block */}
          <div
            className="inline-flex items-center gap-4 px-8 py-5 rounded-2xl mb-8"
            style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}
          >
            <div
              className="w-14 h-14 rounded-[14px] flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}
            >
              <Award size={26} color="#fff" />
            </div>
            <div className="text-left">
              <div className="text-[11px] font-bold tracking-[0.1em] uppercase mb-1" style={{ color: "#F59E0B" }}>
                UN Sustainable Development Goal
              </div>
              <div className="text-white text-xl font-bold">SDG 4 — Quality Education</div>
            </div>
          </div>

          <h2
            className="font-lora font-semibold leading-[1.15] tracking-[-0.02em] text-white mb-4"
            style={{ fontSize: "clamp(28px,4vw,44px)" }}
          >
            Student Progress &amp; Platform Impact
          </h2>
          <p className="text-[17px] max-w-[520px] mx-auto leading-[1.7] mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
            Live analytics from the EduMind AI backend — tracking improvement,
            engagement, and learning outcomes in real time.
          </p>

          {/* ── Connection status pill ────────────── */}
          {!loading && (
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-medium"
              style={{
                background: isLive ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.05)",
                border:     isLive ? "1px solid rgba(52,211,153,0.3)" : "1px solid rgba(255,255,255,0.1)",
                color:      isLive ? "#34D399" : "rgba(255,255,255,0.35)",
              }}
            >
              {isLive
                ? <><Wifi size={12} />&nbsp;Connected to live backend</>
                : <><WifiOff size={12} />&nbsp;Demo data &nbsp;·&nbsp; Run FastAPI on port 8000 to connect live</>
              }
            </div>
          )}
        </FadeIn>

        {/* ── Loading spinner ─────────────────────── */}
        {!d && (
          <div className="flex flex-col items-center gap-3 py-20">
            <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-[13px]" style={{ color: "rgba(255,255,255,0.35)" }}>Connecting to API…</p>
          </div>
        )}

        {/* ── Dashboard content ───────────────────── */}
        {d && (
          <>
            {/* Stat counters */}
            <div className="grid gap-5 mb-12" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
              {[
                { icon: <Users size={28} color="#F59E0B" />,    end: d.total_students,  suffix: "+",  label: "Active Students",        sub: "Enrolled on the platform" },
                { icon: <TrendingUp size={28} color="#60A5FA" />, end: d.overall_score,  suffix: "%",  label: "Avg Overall Score",       sub: "Across all subjects" },
                { icon: <Activity size={28} color="#34D399" />,  end: d.avg_improvement, suffix: "%",  label: "Avg Improvement",         sub: "After 4-week adaptive learning" },
                { icon: <Clock size={28} color="#F87171" />,     end: d.hours_saved,     suffix: "K",  label: "Teacher Hours Saved",     sub: "Via AI-assisted grading" },
              ].map((m) => (
                <FadeIn key={m.label}>
                  <div
                    className="rounded-[20px] p-9 text-center transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(245,158,11,0.4)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                  >
                    <div className="mb-4">{m.icon}</div>
                    <div className="font-bold leading-none mb-2" style={{ fontSize: "clamp(36px,5vw,52px)", color: "#fff", fontFamily: "'Sora', sans-serif" }}>
                      <Counter end={m.end} suffix={m.suffix} duration={1800} />
                    </div>
                    <div className="text-[13px] font-semibold mb-2" style={{ color: "#F59E0B" }}>{m.label}</div>
                    <div className="text-[12.5px] leading-[1.5]" style={{ color: "rgba(255,255,255,0.45)" }}>{m.sub}</div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Subject progress bars */}
            <FadeIn delay={200}>
              <div className="rounded-[20px] p-9" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <h3 className="text-white text-[18px] font-semibold mb-6 flex items-center gap-2">
                  <Activity size={18} color="#F59E0B" /> Subject-wise Performance
                </h3>
                <div className="flex flex-col gap-4">
                  {d.subjects.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-[14px] font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>{s.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.35)" }}>{s.trend}</span>
                          <span className="text-sm font-semibold" style={{ color: s.color }}>{s.score}%</span>
                        </div>
                      </div>
                      <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                        <div
                          className="h-full rounded-full transition-all duration-[1200ms] ease-out"
                          style={{ width: `${s.score}%`, background: `linear-gradient(90deg, ${s.color}99, ${s.color})` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Weekly trend bar chart */}
            <FadeIn delay={350}>
              <div className="rounded-[20px] p-9 mt-5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <h3 className="text-white text-[18px] font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp size={18} color="#34D399" /> 8-Week Learning Trend
                </h3>
                <div className="flex items-end gap-2 h-28">
                  {d.weekly_trend.map((w) => (
                    <div key={w.week} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md transition-all duration-700"
                        style={{ height: `${(w.score / 100) * 96}px`, background: "linear-gradient(to top, #2A3FF0, #60A5FA)", minHeight: 4 }}
                      />
                      <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>{w.week}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </>
        )}
      </div>
    </section>
  );
}
