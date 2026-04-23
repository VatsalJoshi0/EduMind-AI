import { ArrowRight, PlayCircle, GraduationCap, Globe2, Activity, CheckCircle, Award } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Hero — full-viewport landing section with animated orbs, SDG badge,
 * gradient headline, CTA buttons, and a trust-bar.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-grid relative flex flex-col items-center justify-center overflow-hidden pt-[100px] pb-20 min-h-screen"
      style={{ background: "#07112B" }}
    >
      {/* ── Decorative orbs ──────────────────── */}
      <div
        className="orb1 absolute -top-[10%] -left-[15%] w-[60vw] h-[60vw] rounded-full pointer-events-none"
      />
      <div
        className="orb2 absolute -bottom-[10%] -right-[10%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
      />
      <div
        className="orb3 absolute top-[30%] right-[20%] w-[30vw] h-[30vw] rounded-full pointer-events-none"
      />

      {/* ── Content ──────────────────────────── */}
      <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center">

        {/* SDG Badge */}
        <div className="mb-6">
          <span className="sdg-badge">
            <Award size={11} /> SDG 4 — Quality Education
          </span>
        </div>

        {/* Headline */}
        <h1
          className="gradient-text font-lora font-bold leading-[1.08] tracking-[-0.03em] mb-7"
          style={{ fontSize: "clamp(48px, 8vw, 88px)" }}
        >
          EduMind AI
        </h1>

        <h2
          className="font-normal mb-5 leading-[1.4]"
          style={{
            color: "rgba(255,255,255,0.88)",
            fontSize: "clamp(18px, 2.5vw, 26px)",
          }}
        >
          Adaptive AI Tutor for School &amp; College Students
        </h2>

        <p
          className="leading-[1.7] max-w-[640px] mx-auto mb-11"
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "clamp(15px, 1.8vw, 18px)",
          }}
        >
          A 24/7 personal AI tutor that learns{" "}
          <em style={{ color: "rgba(255,255,255,0.85)" }}>how</em> you learn —
          adapts every lesson to your pace, fills your gaps, and grows with you.
        </p>

        {/* ── CTA buttons ──────────────────────── */}
        <div className="flex gap-4 justify-center flex-wrap mb-14">
          <Link to="/auth" style={{ textDecoration: "none" }}>
            <button
              id="hero-cta-primary"
              className="flex items-center gap-2 px-9 py-[15px] rounded-xl text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #2A3FF0 0%, #1B2DD4 100%)",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Sora', sans-serif",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = "0 8px 24px rgba(42,63,240,0.35)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.boxShadow = "none")
              }
            >
              Start Learning Now <ArrowRight size={18} />
            </button>
          </Link>
          <button
            id="hero-cta-secondary"
            className="flex items-center gap-2 px-9 py-[15px] rounded-xl text-base font-medium transition-all duration-200"
            style={{
              background: "transparent",
              color: "#fff",
              border: "1.5px solid rgba(255,255,255,0.4)",
              cursor: "pointer",
              fontFamily: "'Sora', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
            }}
          >
            <PlayCircle size={16} /> See How It Works
          </button>
        </div>

        {/* ── Trust bar ────────────────────────── */}
        <div className="flex gap-8 justify-center flex-wrap">
          {[
            { icon: <GraduationCap size={15} />, label: "K-12 & College Ready" },
            { icon: <Globe2 size={15} />,        label: "10+ Regional Languages" },
            { icon: <Activity size={15} />,      label: "Real-Time Analytics" },
            { icon: <CheckCircle size={15} />,   label: "Offline-First" },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-[7px] text-[13px]"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              <span className="text-amber-400">{icon}</span> {label}
            </div>
          ))}
        </div>

        {/* ── Scroll hint ──────────────────────── */}
        <div className="mt-14 flex flex-col items-center gap-2">
          <div
            className="w-px h-10"
            style={{
              background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.3))",
            }}
          />
          <span
            className="text-[11px] tracking-[0.12em] uppercase"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
