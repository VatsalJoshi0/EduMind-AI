/**
 * constants.js
 * Single source of truth for all static data arrays used throughout the app.
 * Replace hardcoded JSX arrays with imports from this file.
 */

/* ── Navigation ─────────────────────────────────────────────────── */
export const NAV_LINKS = ["Features", "How It Works", "Impact", "About"];

/* ── Hero trust-bar badges ──────────────────────────────────────── */
export const TRUST_BADGES = [
  { label: "K-12 & College Ready" },
  { label: "10+ Regional Languages" },
  { label: "Real-Time Analytics" },
  { label: "Offline-First" },
];

/* ── Problem cards ──────────────────────────────────────────────── */
export const PROBLEM_CARDS = [
  {
    title: "One-Size-Fits-All Teaching",
    body: "A single teacher handles 30–60 students with vastly different learning paces, abilities, and needs. Personalized attention is structurally impossible at this scale.",
    tag: "Systemic Gap",
    tagColor: "#F59E0B",
    iconColor: "#F59E0B",
    iconName: "Users",
  },
  {
    title: "Educational Inequality",
    body: "300M+ students globally lack basic literacy and numeracy skills. Rural & Tier-2/3 city students have zero access to quality personalized tutoring — private coaching is out of reach.",
    tag: "250M+ in India",
    tagColor: "#60A5FA",
    iconColor: "#60A5FA",
    iconName: "Globe2",
  },
  {
    title: "No Early Intervention",
    body: "Without adaptive tracking, students fall behind silently. Learning gaps compound undetected until exam failure — by then it's often too late to recover lost ground.",
    tag: "Critical Risk",
    tagColor: "#F87171",
    iconColor: "#F87171",
    iconName: "AlertTriangle",
  },
];

/* ── Features ───────────────────────────────────────────────────── */
export const FEATURES = [
  {
    iconName: "Brain",
    iconColor: "#2A3FF0",
    bg: "#EEF1FF",
    title: "Adaptive Learning Engine",
    body: "AI assesses each student's responses in real-time and dynamically adjusts content difficulty, learning style, and lesson pace — automatically, every session.",
  },
  {
    iconName: "BookOpen",
    iconColor: "#059669",
    bg: "#ECFDF5",
    title: "All Core Subjects",
    body: "Covers Mathematics, Sciences, English, Social Studies, and core college subjects — with structured, AI-guided learning paths tailored per student.",
  },
  {
    iconName: "Globe2",
    iconColor: "#D97706",
    bg: "#FFFBEB",
    title: "Regional Language Support",
    body: "Accessible in Hindi, Tamil, Telugu, Bengali, Marathi & more — breaking language barriers so every student learns comfortably in their native tongue.",
  },
  {
    iconName: "BarChart3",
    iconColor: "#7C3AED",
    bg: "#F5F3FF",
    title: "Progress Analytics",
    body: "Students, parents & teachers get real-time dashboards showing strengths, learning gaps, improvement velocity, and weekly performance trends.",
  },
  {
    iconName: "Zap",
    iconColor: "#DC2626",
    bg: "#FEF2F2",
    title: "Offline-First Learning",
    body: "Designed for low-bandwidth environments. Students in rural areas continue learning seamlessly without an internet connection.",
  },
  {
    iconName: "MessageSquare",
    iconColor: "#0891B2",
    bg: "#ECFEFF",
    title: "Conversational AI Interface",
    body: "A natural language chat interface lets students ask questions, request explanations, and get instant clarifications — like texting a personal tutor.",
  },
];

/* ── How It Works steps ─────────────────────────────────────────── */
export const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    iconName: "LogIn",
    iconColor: "#2A3FF0",
    title: "Student Logs In",
    body: "Student opens EduMind AI on web or mobile and sets up a personalised subject & difficulty profile in minutes.",
  },
  {
    num: "02",
    iconName: "Target",
    iconColor: "#059669",
    title: "Baseline Assessment",
    body: "AI runs a short adaptive diagnostic quiz to precisely map current knowledge gaps across chosen subjects.",
  },
  {
    num: "03",
    iconName: "Lightbulb",
    iconColor: "#D97706",
    title: "Adaptive Lesson",
    body: "A personalised lesson is generated — adjusting content, examples, difficulty, and learning modality to the student's profile.",
  },
  {
    num: "04",
    iconName: "CheckCircle",
    iconColor: "#7C3AED",
    title: "Practice & Feedback",
    body: "Student completes AI-curated practice questions. Real-time hints, step-by-step explanations, and encouragement provided.",
  },
  {
    num: "05",
    iconName: "TrendingUp",
    iconColor: "#DC2626",
    title: "Progress Updates",
    body: "Performance data instantly updates dashboards for students, parents, and teachers — closing the feedback loop.",
  },
];

/* ── SDG alignment points ───────────────────────────────────────── */
export const SDG_POINTS = [
  "Inclusive & equitable quality education for all",
  "Eliminate learning disparities across income & geography",
  "Universal access to quality learning materials",
  "Support qualified teachers with AI-powered insights",
];

/* ── Audience segments ──────────────────────────────────────────── */
export const AUDIENCE_SEGMENTS = [
  {
    iconName: "GraduationCap",
    iconColor: "#2A3FF0",
    bg: "#EEF1FF",
    accent: "#2A3FF0",
    title: "School Students (K–12)",
    desc: "Personalised help for every class, board exam prep, and subject mastery — from Class 1 to 12.",
  },
  {
    iconName: "BookOpen",
    iconColor: "#059669",
    bg: "#ECFDF5",
    accent: "#059669",
    title: "College Students",
    desc: "Deep-dive AI tutoring for undergraduate & diploma students across Engineering, Science, and Commerce.",
  },
  {
    iconName: "Users",
    iconColor: "#7C3AED",
    bg: "#F5F3FF",
    accent: "#7C3AED",
    title: "Teachers & Parents",
    desc: "Real-time dashboards and progress reports — empowering educators and families with actionable AI insights.",
  },
];

/* ── Footer columns ─────────────────────────────────────────────── */
export const FOOTER_COLUMNS = [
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
