import { useState, useEffect, useRef } from "react";
import {
  Brain, BookOpen, Globe2, BarChart3, AlertTriangle, Users, Clock,
  ArrowRight, Menu, X, ChevronRight, LogIn, UserCheck,
  Zap, Target, TrendingUp, Award, CheckCircle, PlayCircle,
  GraduationCap, Lightbulb, MessageSquare, Activity
} from "lucide-react";

/* ─── Animation hook ─────────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ─── Animated Counter ───────────────────────────────────────────────── */
function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ─── Fade-in wrapper ─────────────────────────────────────────────────── */
function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`
    }}>
      {children}
    </div>
  );
}

/* ─── Styles ──────────────────────────────────────────────────────────── */
const NAVY    = "#07112B";
const INDIGO  = "#2A3FF0";
const INDIGO2 = "#1B2DD4";
const AMBER   = "#F59E0B";
const AMBER2  = "#D97706";
const SLATE   = "#F1F5FF";
const BODY    = "#1E293B";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Sora', sans-serif; background: #fff; color: ${BODY}; overflow-x: hidden; }
  html { scroll-behavior: smooth; }
  .font-display { font-family: 'Lora', serif; }
  .hero-grid {
    background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .orb1 { background: radial-gradient(circle, #3B4FCD44 0%, transparent 70%); }
  .orb2 { background: radial-gradient(circle, #F59E0B33 0%, transparent 70%); }
  .orb3 { background: radial-gradient(circle, #2A3FF033 0%, transparent 60%); }
  .card-hover { transition: transform 0.25s ease, box-shadow 0.25s ease; }
  .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(42,63,240,0.12); }
  .step-line::after {
    content: ''; position: absolute; top: 32px; left: 50%; width: 100%;
    height: 2px; background: linear-gradient(90deg, #2A3FF0, #F59E0B);
    transform: translateX(0%); display: none;
  }
  @media(min-width: 768px) { .step-line::after { display: block; } }
  .btn-primary {
    background: linear-gradient(135deg, ${INDIGO} 0%, ${INDIGO2} 100%);
    color: #fff; border: none; cursor: pointer; font-family: 'Sora', sans-serif;
    font-weight: 600; transition: all 0.2s ease;
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(42,63,240,0.35); }
  .btn-outline {
    background: transparent; color: #fff;
    border: 1.5px solid rgba(255,255,255,0.4); cursor: pointer;
    font-family: 'Sora', sans-serif; font-weight: 500; transition: all 0.2s ease;
  }
  .btn-outline:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.7); }
  .btn-dark-outline {
    background: transparent; color: ${INDIGO};
    border: 1.5px solid ${INDIGO}; cursor: pointer;
    font-family: 'Sora', sans-serif; font-weight: 500; transition: all 0.2s ease;
  }
  .btn-dark-outline:hover { background: ${INDIGO}; color: #fff; }
  .gradient-text {
    background: linear-gradient(135deg, #fff 30%, #A5B4FF 70%, ${AMBER} 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .nav-link { position: relative; color: rgba(255,255,255,0.75); text-decoration: none; font-size: 14px; font-weight: 500; transition: color 0.2s; }
  .nav-link:hover { color: #fff; }
  .nav-link::after { content: ''; position: absolute; bottom: -3px; left: 0; width: 0; height: 1.5px; background: ${AMBER}; transition: width 0.25s; }
  .nav-link:hover::after { width: 100%; }
  .sdg-badge {
    background: linear-gradient(135deg, #F59E0B, #D97706);
    color: #fff; font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
    padding: 3px 10px; border-radius: 99px; display: inline-flex; align-items: center; gap: 4px;
  }
  .problem-card {
    background: linear-gradient(135deg, ${NAVY} 0%, #0D1F48 100%);
    border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; padding: 32px 28px;
    transition: all 0.3s ease;
  }
  .problem-card:hover { border-color: rgba(42,63,240,0.4); transform: translateY(-4px); }
  .feature-card {
    background: #fff; border: 1px solid #E8EDF8; border-radius: 16px;
    padding: 28px 24px; transition: all 0.3s ease;
  }
  .feature-card:hover { border-color: #2A3FF0; box-shadow: 0 12px 32px rgba(42,63,240,0.1); transform: translateY(-3px); }
  .step-card {
    background: #fff; border: 1px solid #E8EDF8; border-radius: 16px;
    padding: 28px 20px; text-align: center; transition: all 0.3s ease; position: relative;
  }
  .step-card:hover { border-color: ${INDIGO}; box-shadow: 0 12px 32px rgba(42,63,240,0.1); }
  .metric-card {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 20px; padding: 36px 32px; text-align: center; transition: all 0.3s ease;
  }
  .metric-card:hover { background: rgba(255,255,255,0.08); border-color: rgba(245,158,11,0.4); }
  .icon-ring {
    width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
  }
  .scroll-pill {
    display: inline-flex; align-items: center; gap: 8px; padding: 8px 18px;
    background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15);
    border-radius: 99px; font-size: 13px; color: rgba(255,255,255,0.7);
  }
`;

/* ─── Nav ─────────────────────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["Features", "How It Works", "Impact", "About"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(7,17,43,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      transition: "all 0.3s ease", padding: "0 24px"
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${INDIGO}, ${AMBER})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Brain size={18} color="#fff" />
          </div>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 17, letterSpacing: "-0.02em" }}>EduMind <span style={{ color: AMBER }}>AI</span></span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ gap: 32 }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="nav-link">{l}</a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex" style={{ gap: 12, alignItems: "center" }}>
          <button className="btn-outline" style={{ padding: "9px 20px", borderRadius: 10, fontSize: 14 }}>Sign In</button>
          <button className="btn-primary" style={{ padding: "9px 20px", borderRadius: 10, fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
            Get Started <ArrowRight size={14} />
          </button>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden" style={{ background: "none", border: "none", color: "#fff", cursor: "pointer" }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: NAVY, padding: "16px 24px 24px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setOpen(false)}
              style={{ display: "block", color: "rgba(255,255,255,0.8)", padding: "12px 0", fontSize: 15, textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              {l}
            </a>
          ))}
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button className="btn-outline" style={{ flex: 1, padding: "10px", borderRadius: 10, fontSize: 14 }}>Sign In</button>
            <button className="btn-primary" style={{ flex: 1, padding: "10px", borderRadius: 10, fontSize: 14 }}>Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" style={{ background: NAVY, minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 100, paddingBottom: 80 }} className="hero-grid">

      {/* Orbs */}
      <div className="orb1" style={{ position: "absolute", top: "-10%", left: "-15%", width: "60vw", height: "60vw", borderRadius: "50%", pointerEvents: "none" }} />
      <div className="orb2" style={{ position: "absolute", bottom: "-10%", right: "-10%", width: "45vw", height: "45vw", borderRadius: "50%", pointerEvents: "none" }} />
      <div className="orb3" style={{ position: "absolute", top: "30%", right: "20%", width: "30vw", height: "30vw", borderRadius: "50%", pointerEvents: "none" }} />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", textAlign: "center", position: "relative", zIndex: 2 }}>

        {/* SDG Badge */}
        <div style={{ marginBottom: 24 }}>
          <span className="sdg-badge">
            <Award size={11} /> SDG 4 — Quality Education
          </span>
        </div>

        {/* Headline */}
        <h1 className="gradient-text font-display" style={{
          fontSize: "clamp(48px, 8vw, 88px)", fontWeight: 700,
          lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 28
        }}>
          EduMind AI
        </h1>

        <h2 style={{ color: "rgba(255,255,255,0.88)", fontSize: "clamp(18px, 2.5vw, 26px)", fontWeight: 400, marginBottom: 20, lineHeight: 1.4 }}>
          Adaptive AI Tutor for School &amp; College Students
        </h2>

        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "clamp(15px, 1.8vw, 18px)", lineHeight: 1.7, maxWidth: 640, margin: "0 auto 44px" }}>
          A 24/7 personal AI tutor that learns <em style={{ color: "rgba(255,255,255,0.85)", fontStyle: "italic" }}>how</em> you learn — adapts every lesson to your pace, fills your gaps, and grows with you.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 56 }}>
          <button className="btn-primary" style={{ padding: "15px 36px", borderRadius: 12, fontSize: 16, display: "flex", alignItems: "center", gap: 8 }}>
            Get Started Free <ArrowRight size={16} />
          </button>
          <button className="btn-outline" style={{ padding: "15px 36px", borderRadius: 12, fontSize: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <PlayCircle size={16} /> See How It Works
          </button>
        </div>

        {/* Trust bar */}
        <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { icon: <GraduationCap size={15} />, label: "K-12 & College Ready" },
            { icon: <Globe2 size={15} />, label: "10+ Regional Languages" },
            { icon: <Activity size={15} />, label: "Real-Time Analytics" },
            { icon: <CheckCircle size={15} />, label: "Offline-First" },
          ].map(({ icon, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 7, color: "rgba(255,255,255,0.55)", fontSize: 13 }}>
              <span style={{ color: AMBER }}>{icon}</span> {label}
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div style={{ marginTop: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.3))" }} />
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}

/* ─── Problem Section ─────────────────────────────────────────────────── */
function Problem() {
  const cards = [
    {
      icon: <Users size={24} color={AMBER} />,
      title: "One-Size-Fits-All Teaching",
      body: "A single teacher handles 30–60 students with vastly different learning paces, abilities, and needs. Personalized attention is structurally impossible at this scale.",
      tag: "Systemic Gap",
      tagColor: AMBER,
    },
    {
      icon: <Globe2 size={24} color="#60A5FA" />,
      title: "Educational Inequality",
      body: "300M+ students globally lack basic literacy and numeracy skills. Rural & Tier-2/3 city students have zero access to quality personalized tutoring — private coaching is out of reach.",
      tag: "250M+ in India",
      tagColor: "#60A5FA",
    },
    {
      icon: <AlertTriangle size={24} color="#F87171" />,
      title: "No Early Intervention",
      body: "Without adaptive tracking, students fall behind silently. Learning gaps compound undetected until exam failure — by then it's often too late to recover lost ground.",
      tag: "Critical Risk",
      tagColor: "#F87171",
    },
  ];

  return (
    <section id="problem" style={{ background: NAVY, padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{ background: "rgba(245,158,11,0.15)", color: AMBER, border: `1px solid rgba(245,158,11,0.3)`, borderRadius: 99, padding: "4px 14px", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>The Problem</span>
          </div>
          <h2 className="font-display" style={{ color: "#fff", fontSize: "clamp(30px,4.5vw,46px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 16 }}>
            A Broken System Leaving<br />Millions Behind
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            India's 250M+ students face a systemic education crisis that no traditional classroom can solve alone.
          </p>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {cards.map((c, i) => (
            <FadeIn key={c.title} delay={i * 120}>
              <div className="problem-card" style={{ height: "100%" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {c.icon}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: c.tagColor, background: `${c.tagColor}18`, border: `1px solid ${c.tagColor}30`, borderRadius: 99, padding: "3px 10px" }}>{c.tag}</span>
                </div>
                <h3 style={{ color: "#fff", fontSize: 19, fontWeight: 600, marginBottom: 12, lineHeight: 1.3 }}>{c.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.7 }}>{c.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Features Section ────────────────────────────────────────────────── */
function Features() {
  const features = [
    {
      icon: <Brain size={22} color={INDIGO} />,
      bg: "#EEF1FF",
      title: "Adaptive Learning Engine",
      body: "AI assesses each student's responses in real-time and dynamically adjusts content difficulty, learning style, and lesson pace — automatically, every session.",
    },
    {
      icon: <BookOpen size={22} color="#059669" />,
      bg: "#ECFDF5",
      title: "All Core Subjects",
      body: "Covers Mathematics, Sciences, English, Social Studies, and core college subjects — with structured, AI-guided learning paths tailored per student.",
    },
    {
      icon: <Globe2 size={22} color="#D97706" />,
      bg: "#FFFBEB",
      title: "Regional Language Support",
      body: "Accessible in Hindi, Tamil, Telugu, Bengali, Marathi & more — breaking language barriers so every student learns comfortably in their native tongue.",
    },
    {
      icon: <BarChart3 size={22} color="#7C3AED" />,
      bg: "#F5F3FF",
      title: "Progress Analytics",
      body: "Students, parents & teachers get real-time dashboards showing strengths, learning gaps, improvement velocity, and weekly performance trends.",
    },
    {
      icon: <Zap size={22} color="#DC2626" />,
      bg: "#FEF2F2",
      title: "Offline-First Learning",
      body: "Designed for low-bandwidth environments. Students in rural areas continue learning seamlessly without an internet connection.",
    },
    {
      icon: <MessageSquare size={22} color="#0891B2" />,
      bg: "#ECFEFF",
      title: "Conversational AI Interface",
      body: "A natural language chat interface lets students ask questions, request explanations, and get instant clarifications — like texting a personal tutor.",
    },
  ];

  return (
    <section id="features" style={{ background: SLATE, padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{ background: `${INDIGO}12`, color: INDIGO, border: `1px solid ${INDIGO}25`, borderRadius: 99, padding: "4px 14px", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>The Solution</span>
          </div>
          <h2 className="font-display" style={{ color: NAVY, fontSize: "clamp(30px,4.5vw,46px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 16 }}>
            One Platform. Every Student.<br />Infinite Personalization.
          </h2>
          <p style={{ color: "#64748B", fontSize: 17, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            EduMind AI is built around a single belief — every student learns differently, and education should reflect that.
          </p>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 90}>
              <div className="feature-card" style={{ height: "100%" }}>
                <div className="icon-ring" style={{ background: f.bg, marginBottom: 18 }}>
                  {f.icon}
                </div>
                <h3 style={{ color: NAVY, fontSize: 17, fontWeight: 600, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: "#64748B", fontSize: 14.5, lineHeight: 1.7 }}>{f.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ────────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { num: "01", icon: <LogIn size={20} color={INDIGO} />, title: "Student Logs In", body: "Student opens EduMind AI on web or mobile and sets up a personalised subject & difficulty profile in minutes." },
    { num: "02", icon: <Target size={20} color="#059669" />, title: "Baseline Assessment", body: "AI runs a short adaptive diagnostic quiz to precisely map current knowledge gaps across chosen subjects." },
    { num: "03", icon: <Lightbulb size={20} color="#D97706" />, title: "Adaptive Lesson", body: "A personalised lesson is generated — adjusting content, examples, difficulty, and learning modality to the student's profile." },
    { num: "04", icon: <CheckCircle size={20} color="#7C3AED" />, title: "Practice & Feedback", body: "Student completes AI-curated practice questions. Real-time hints, step-by-step explanations, and encouragement provided." },
    { num: "05", icon: <TrendingUp size={20} color="#DC2626" />, title: "Progress Updates", body: "Performance data instantly updates dashboards for students, parents, and teachers — closing the feedback loop." },
  ];

  return (
    <section id="how-it-works" style={{ background: "#fff", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{ background: `${AMBER}18`, color: AMBER2, border: `1px solid ${AMBER}30`, borderRadius: 99, padding: "4px 14px", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>How It Works</span>
          </div>
          <h2 className="font-display" style={{ color: NAVY, fontSize: "clamp(30px,4.5vw,46px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 16 }}>
            From First Login to<br />Measurable Growth
          </h2>
          <p style={{ color: "#64748B", fontSize: 17, maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Five simple steps that activate a powerful, self-reinforcing AI learning loop.
          </p>
        </FadeIn>

        {/* Desktop: horizontal row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16, marginBottom: 16 }}>
          {steps.map((s, i) => (
            <FadeIn key={s.num} delay={i * 100}>
              <div className="step-card" style={{ height: "100%" }}>
                {/* Number */}
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${INDIGO}18, ${INDIGO}08)`, border: `2px solid ${INDIGO}25`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", position: "relative" }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: INDIGO, letterSpacing: "0.05em" }}>{s.num}</span>
                </div>

                {/* Icon ring */}
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "#F8FAFC", border: "1px solid #E8EDF8", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  {s.icon}
                </div>

                <h3 style={{ color: NAVY, fontSize: 15, fontWeight: 600, marginBottom: 10, lineHeight: 1.3 }}>{s.title}</h3>
                <p style={{ color: "#64748B", fontSize: 13, lineHeight: 1.65 }}>{s.body}</p>

                {/* Connector dot */}
                {i < steps.length - 1 && (
                  <div style={{ position: "absolute", top: 52, right: -10, width: 18, height: 18, borderRadius: "50%", background: `linear-gradient(135deg, ${INDIGO}, ${AMBER})`, zIndex: 5, border: "3px solid #fff", display: "none" }} className="hidden md:block" />
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Loop indicator */}
        <FadeIn delay={600}>
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 24px", background: `${INDIGO}08`, border: `1px solid ${INDIGO}18`, borderRadius: 99 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: INDIGO, animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: 13, color: INDIGO, fontWeight: 500 }}>AI continuously re-evaluates and adapts after every session — the loop never stops improving</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Impact / SDG Section ────────────────────────────────────────────── */
function Impact() {
  const metrics = [
    { value: 250, suffix: "M+", label: "Students in India", sub: "Who need personalized education access", icon: <Users size={28} color={AMBER} /> },
    { value: 40,  suffix: "%",  label: "Rural Students Underserved", sub: "With zero access to quality tutoring", icon: <Globe2 size={28} color="#60A5FA" /> },
    { value: 24,  suffix: "/7", label: "Always-On AI Tutor", sub: "Available any time, any device, any subject", icon: <Clock size={28} color="#34D399" /> },
    { value: 300, suffix: "M+", label: "Students Lack Basic Skills", sub: "Globally — UNESCO 2024 data", icon: <AlertTriangle size={28} color="#F87171" /> },
  ];

  const sdgPoints = [
    "Inclusive & equitable quality education for all",
    "Eliminate learning disparities across income & geography",
    "Universal access to quality learning materials",
    "Support qualified teachers with AI-powered insights",
  ];

  return (
    <section id="impact" style={{ background: NAVY, padding: "100px 24px", position: "relative", overflow: "hidden" }}>
      <div className="orb1" style={{ position: "absolute", top: "-20%", right: "-10%", width: "50vw", height: "50vw", borderRadius: "50%", pointerEvents: "none", opacity: 0.5 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>

        {/* SDG badge block */}
        <FadeIn style={{ textAlign: "center", marginBottom: 70 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "20px 32px", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 16, marginBottom: 32 }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: "linear-gradient(135deg, #F59E0B, #D97706)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Award size={26} color="#fff" />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ color: AMBER, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>UN Sustainable Development Goal</div>
              <div style={{ color: "#fff", fontSize: 20, fontWeight: 700 }}>SDG 4 — Quality Education</div>
            </div>
          </div>

          <h2 className="font-display" style={{ color: "#fff", fontSize: "clamp(28px,4vw,44px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 16 }}>
            The Scale of the Crisis<br />We Are Solving
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            EduMind AI directly advances SDG 4 by making personalized, quality education accessible to every student — regardless of geography, income, or language.
          </p>
        </FadeIn>

        {/* Metrics grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, marginBottom: 64 }}>
          {metrics.map((m, i) => (
            <FadeIn key={m.label} delay={i * 100}>
              <div className="metric-card">
                <div style={{ marginBottom: 16 }}>{m.icon}</div>
                <div style={{ fontSize: "clamp(36px,5vw,52px)", fontWeight: 800, color: "#fff", lineHeight: 1, marginBottom: 8, fontFamily: "'Sora', sans-serif" }}>
                  <Counter end={m.value} suffix={m.suffix} duration={1800} />
                </div>
                <div style={{ color: AMBER, fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{m.label}</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12.5, lineHeight: 1.5 }}>{m.sub}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* SDG alignment points */}
        <FadeIn>
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "36px 40px" }}>
            <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, marginBottom: 24 }}>How EduMind AI Advances SDG 4</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              {sdgPoints.map((pt, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${AMBER}22`, border: `1px solid ${AMBER}40`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    <CheckCircle size={12} color={AMBER} />
                  </div>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.5 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Target Audience ─────────────────────────────────────────────────── */
function Audience() {
  const segments = [
    { icon: <GraduationCap size={20} color={INDIGO} />, title: "School Students (K–12)", desc: "Personalised help for every class, board exam prep, and subject mastery — from Class 1 to 12.", bg: "#EEF1FF", accent: INDIGO },
    { icon: <BookOpen size={20} color="#059669" />, title: "College Students", desc: "Deep-dive AI tutoring for undergraduate & diploma students across Engineering, Science, and Commerce.", bg: "#ECFDF5", accent: "#059669" },
    { icon: <Users size={20} color="#7C3AED" />, title: "Teachers & Parents", desc: "Real-time dashboards and progress reports — empowering educators and families with actionable AI insights.", bg: "#F5F3FF", accent: "#7C3AED" },
  ];

  return (
    <section style={{ background: SLATE, padding: "90px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{ background: `${INDIGO}12`, color: INDIGO, border: `1px solid ${INDIGO}25`, borderRadius: 99, padding: "4px 14px", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Who It's For</span>
          </div>
          <h2 className="font-display" style={{ color: NAVY, fontSize: "clamp(28px,4vw,42px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 14 }}>
            Built for Every Learner
          </h2>
          <p style={{ color: "#64748B", fontSize: 16, maxWidth: 440, margin: "0 auto" }}>
            From primary school to college, EduMind AI adapts to any student at any stage.
          </p>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {segments.map((s, i) => (
            <FadeIn key={s.title} delay={i * 110}>
              <div className="feature-card card-hover" style={{ height: "100%", borderTop: `3px solid ${s.accent}` }}>
                <div style={{ width: 44, height: 44, borderRadius: 11, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  {s.icon}
                </div>
                <h3 style={{ color: NAVY, fontSize: 17, fontWeight: 600, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: "#64748B", fontSize: 14.5, lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ──────────────────────────────────────────────────────── */
function CTABanner() {
  return (
    <section style={{ background: `linear-gradient(135deg, ${INDIGO} 0%, #1225A0 50%, ${NAVY} 100%)`, padding: "80px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div className="hero-grid" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 640, margin: "0 auto" }}>
        <FadeIn>
          <h2 className="font-display" style={{ color: "#fff", fontSize: "clamp(26px,4vw,42px)", fontWeight: 600, marginBottom: 16, lineHeight: 1.2 }}>
            Ready to Transform How You Learn?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>
            Join thousands of students experiencing truly personalised AI-powered education — for free.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ padding: "15px 40px", borderRadius: 12, fontSize: 16, background: `linear-gradient(135deg, ${AMBER}, ${AMBER2})`, display: "flex", alignItems: "center", gap: 8 }}>
              Start Learning Free <ArrowRight size={16} />
            </button>
            <button className="btn-outline" style={{ padding: "15px 36px", borderRadius: 12, fontSize: 16 }}>
              Watch Demo
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────────────────────────────── */
function Footer() {
  const cols = [
    {
      heading: "Product",
      links: ["Features", "How It Works", "Pricing", "Roadmap"],
    },
    {
      heading: "Company",
      links: ["About Us", "Blog", "Careers", "Press Kit"],
    },
    {
      heading: "Support",
      links: ["Help Centre", "Contact Us", "Privacy Policy", "Terms of Service"],
    },
  ];

  return (
    <footer style={{ background: "#040D1E", padding: "64px 24px 32px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40, marginBottom: 56 }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${INDIGO}, ${AMBER})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Brain size={18} color="#fff" />
              </div>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 17 }}>EduMind <span style={{ color: AMBER }}>AI</span></span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13.5, lineHeight: 1.7, maxWidth: 220, marginBottom: 20 }}>
              Adaptive AI tutoring for every student. Aligned with SDG 4 — Quality Education.
            </p>
            <span className="sdg-badge" style={{ fontSize: 10 }}>
              <Award size={10} /> SDG 4 Aligned
            </span>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.heading}>
              <h4 style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 18 }}>{col.heading}</h4>
              <ul style={{ listStyle: "none" }}>
                {col.links.map(l => (
                  <li key={l} style={{ marginBottom: 12 }}>
                    <a href="#" style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.85)"}
                      onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
            © 2025 EduMind AI. All rights reserved. Built for IBM SkillsBuild AICTE Internship.
          </span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy", "Terms", "Contact"].map(l => (
              <a key={l} href="#" style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.7)"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.3)"}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── App ─────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <style>{styles}</style>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Impact />
        <Audience />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
