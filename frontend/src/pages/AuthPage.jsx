import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Eye, EyeOff, ArrowRight, GraduationCap, BookOpen, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const ROLES = [
  { id: "student", label: "Student", icon: <GraduationCap size={20} />, desc: "Access AI tutor & quizzes" },
  { id: "teacher", label: "Teacher", icon: <BookOpen size={20} />,       desc: "Monitor class progress" },
  { id: "parent",  label: "Parent",  icon: <Users size={20} />,          desc: "Track your child's journey" },
];

export default function AuthPage() {
  const { login } = useAuth();
  const navigate   = useNavigate();

  const [tab,      setTab]      = useState("login");   // "login" | "signup"
  const [role,     setRole]     = useState("student");
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [grade,    setGrade]    = useState("Grade 10");
  const [showPwd,  setShowPwd]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const endpoint = tab === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const body = tab === "signup"
        ? { name, email, password, role, grade: role === "student" ? grade : null }
        : { email, password };

      const res  = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) { setError(data.detail || "Something went wrong"); return; }

      login(data.user, data.access_token);

      // Route based on role + onboarding status
      if (!data.user.onboarded) navigate("/onboard");
      else {
        const map = { student: "/dashboard", teacher: "/teacher", parent: "/parent" };
        navigate(map[data.user.role] || "/dashboard");
      }
    } catch {
      setError("Cannot reach the server. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  const inp = "w-full px-4 py-3 rounded-xl text-white text-sm outline-none transition-all";
  const inpStyle = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20"
      style={{ background: "linear-gradient(135deg,#07112B 0%,#0D1F48 100%)" }}>

      {/* Card */}
      <div className="w-full max-w-md rounded-3xl p-8"
        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(24px)" }}>

        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-8 justify-center">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#2A3FF0,#F59E0B)" }}>
            <Brain size={20} color="#fff" />
          </div>
          <span className="text-white font-bold text-xl">EduMind <span className="text-amber-400">AI</span></span>
        </div>

        {/* Tab toggle */}
        <div className="flex rounded-xl p-1 mb-6" style={{ background: "rgba(255,255,255,0.06)" }}>
          {["login","signup"].map(t => (
            <button key={t} onClick={() => { setTab(t); setError(""); }}
              className="flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all"
              style={{
                background: tab === t ? "rgba(42,63,240,0.8)" : "transparent",
                color: tab === t ? "#fff" : "rgba(255,255,255,0.45)",
                border: "none", cursor: "pointer", fontFamily: "'Sora',sans-serif"
              }}>
              {t === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Role selector — signup only */}
          {tab === "signup" && (
            <>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map(r => (
                  <button key={r.id} type="button" onClick={() => setRole(r.id)}
                    className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-center transition-all"
                    style={{
                      background: role === r.id ? "rgba(42,63,240,0.25)" : "rgba(255,255,255,0.05)",
                      border: `1.5px solid ${role === r.id ? "#2A3FF0" : "rgba(255,255,255,0.1)"}`,
                      color: role === r.id ? "#fff" : "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                    }}>
                    {r.icon}
                    <span className="text-xs font-semibold">{r.label}</span>
                  </button>
                ))}
              </div>

              <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name"
                required className={inp} style={inpStyle} />

              {role === "student" && (
                <select value={grade} onChange={e => setGrade(e.target.value)}
                  className={inp} style={{ ...inpStyle, cursor: "pointer" }}>
                  {["Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12",
                    "B.E. 1st Year","B.E. 2nd Year","B.E. 3rd Year","B.E. 4th Year"].map(g => (
                    <option key={g} value={g} style={{ background: "#07112B" }}>{g}</option>
                  ))}
                </select>
              )}
            </>
          )}

          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address"
            type="email" required className={inp} style={inpStyle} />

          <div className="relative">
            <input value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Password" type={showPwd ? "text" : "password"}
              required className={inp} style={{ ...inpStyle, paddingRight: 44 }} />
            <button type="button" onClick={() => setShowPwd(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 bg-transparent border-none cursor-pointer">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <div className="rounded-xl px-4 py-3 text-sm"
              style={{ background: "rgba(248,113,113,0.12)", border: "1px solid rgba(248,113,113,0.3)", color: "#F87171" }}>
              {error}
            </div>
          )}

          <button type="submit" disabled={loading}
            className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold mt-1 transition-all"
            style={{
              background: "linear-gradient(135deg,#2A3FF0,#1B2DD4)",
              border: "none", cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1, fontFamily: "'Sora',sans-serif"
            }}>
            {loading ? "Please wait…" : (tab === "signup" ? "Create Account" : "Sign In")}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        {/* Demo accounts hint */}
        <div className="mt-6 rounded-xl p-3 text-xs" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="text-white/40 mb-1.5 font-semibold uppercase tracking-wider">Demo Accounts</div>
          {[
            { role: "Student", email: "priya@demo.com" },
            { role: "Teacher", email: "teacher@demo.com" },
            { role: "Parent",  email: "parent@demo.com"  },
          ].map(d => (
            <div key={d.role} className="flex justify-between text-white/50 mb-0.5">
              <span>{d.role}:</span><span className="text-white/30">{d.email} / demo123</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
