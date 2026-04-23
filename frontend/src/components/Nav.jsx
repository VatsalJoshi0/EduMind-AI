import { useState, useEffect } from "react";
import { Brain, ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../constants";
import { useNavigate } from "react-router-dom";

/**
 * Nav — fixed navigation bar that becomes opaque when the user scrolls.
 * Links are driven by the NAV_LINKS constant.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] px-6 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(7,17,43,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      }}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between h-[68px]">
        {/* ── Logo ─────────────────────────────── */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #2A3FF0, #F59E0B)" }}
          >
            <Brain size={18} color="#fff" />
          </div>
          <span className="text-white font-bold text-[17px] tracking-tight">
            EduMind <span className="text-amber-400">AI</span>
          </span>
        </div>

        {/* ── Desktop links ─────────────────────── */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              className="nav-link"
            >
              {l}
            </a>
          ))}
        </div>

        {/* ── Desktop CTAs ──────────────────────── */}
        <div className="hidden md:flex gap-3 items-center">
          <button
            onClick={() => navigate('/auth')}
            className="btn-outline text-sm font-medium px-5 py-2 rounded-[10px]"
            style={{
              background: "transparent",
              color: "#fff",
              border: "1.5px solid rgba(255,255,255,0.4)",
              cursor: "pointer",
              fontFamily: "'Sora', sans-serif",
              transition: "all 0.2s ease",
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
            Sign In
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="flex items-center gap-1.5 text-sm font-semibold px-5 py-2 rounded-[10px] text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #2A3FF0 0%, #1B2DD4 100%)",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Sora', sans-serif",
              boxShadow: "none",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = "0 8px 24px rgba(42,63,240,0.35)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "none")
            }
          >
            Get Started <ArrowRight size={14} />
          </button>
        </div>

        {/* ── Mobile toggle ─────────────────────── */}
        <button
          id="nav-mobile-toggle"
          onClick={() => setOpen(!open)}
          className="md:hidden bg-transparent border-none text-white cursor-pointer"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Mobile menu ───────────────────────── */}
      {open && (
        <div
          className="md:hidden px-6 pb-6 pt-4"
          style={{
            background: "#07112B",
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-[15px] no-underline"
              style={{
                color: "rgba(255,255,255,0.8)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {l}
            </a>
          ))}
          <div className="flex gap-3 mt-5">
            <button
              onClick={() => { setOpen(false); navigate('/auth'); }}
              className="flex-1 py-2.5 rounded-[10px] text-sm"
              style={{
                background: "transparent",
                color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.4)",
                cursor: "pointer",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => { setOpen(false); navigate('/auth'); }}
              className="flex-1 py-2.5 rounded-[10px] text-sm text-white font-semibold"
              style={{
                background: "linear-gradient(135deg, #2A3FF0, #1B2DD4)",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
