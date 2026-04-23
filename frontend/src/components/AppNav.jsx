import { Link, useNavigate, useLocation } from "react-router-dom";
import { Brain, LayoutDashboard, BookOpen, MessageSquare, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const ROLE_HOME = { student: "/dashboard", teacher: "/teacher", parent: "/parent" };

export default function AppNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate("/");
  }

  const home = ROLE_HOME[user?.role] || "/dashboard";
  const active = (path) => location.pathname === path
    ? "text-white bg-white/10" : "text-white/60 hover:text-white hover:bg-white/5";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 h-16 flex items-center justify-between"
      style={{ background: "rgba(7,17,43,0.97)", borderBottom: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(16px)" }}>

      {/* Logo */}
      <Link to={home} className="flex items-center gap-2 no-underline">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#2A3FF0,#F59E0B)" }}>
          <Brain size={16} color="#fff" />
        </div>
        <span className="text-white font-bold text-base">EduMind <span className="text-amber-400">AI</span></span>
      </Link>

      {/* Centre nav links — students only */}
      {user?.role === "student" && (
        <div className="hidden md:flex items-center gap-1">
          {[
            { to: "/dashboard", icon: <LayoutDashboard size={15} />, label: "Dashboard" },
            { to: "/quiz",      icon: <BookOpen size={15} />,        label: "Quiz" },
            { to: "/chat",      icon: <MessageSquare size={15} />,   label: "AI Tutor" },
          ].map(({ to, icon, label }) => (
            <Link key={to} to={to}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium no-underline transition-all ${active(to)}`}>
              {icon}{label}
            </Link>
          ))}
        </div>
      )}

      {/* Right — user menu */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all"
          style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg,#2A3FF0,#7C3AED)" }}>
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-white text-[13px] font-medium leading-none">{user?.name}</div>
            <div className="text-white/40 text-[11px] capitalize mt-0.5">{user?.role}</div>
          </div>
          <ChevronDown size={14} className="text-white/40" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-12 w-48 rounded-xl overflow-hidden z-50 shadow-2xl"
            style={{ background: "#0D1B3E", border: "1px solid rgba(255,255,255,0.1)" }}>
            <Link to={home} onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-3 text-[13px] text-white/70 hover:text-white hover:bg-white/5 no-underline">
              <LayoutDashboard size={14} /> Dashboard
            </Link>
            <button onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-3 text-[13px] text-red-400 hover:bg-white/5 border-none bg-transparent cursor-pointer">
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
