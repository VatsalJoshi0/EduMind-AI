import { Brain, Award } from "lucide-react";
import { FOOTER_COLUMNS } from "../constants";

/**
 * Footer — brand column + three link columns + bottom bar.
 * Column data is driven by the FOOTER_COLUMNS constant.
 */
export default function Footer() {
  return (
    <footer
      className="pt-16 pb-8 px-6"
      style={{
        background: "#040D1E",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-[1100px] mx-auto">

        {/* ── Top columns ──────────────────────── */}
        <div
          className="grid gap-10 mb-14"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}
        >
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-[10px] flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #2A3FF0, #F59E0B)" }}
              >
                <Brain size={18} color="#fff" />
              </div>
              <span className="text-white font-bold text-[17px]">
                EduMind <span className="text-amber-400">AI</span>
              </span>
            </div>
            <p
              className="text-[13.5px] leading-[1.7] max-w-[220px] mb-5"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Adaptive AI tutoring for every student. Aligned with SDG 4 —
              Quality Education.
            </p>
            <span className="sdg-badge text-[10px]">
              <Award size={10} /> SDG 4 Aligned
            </span>
          </div>

          {/* Link columns from constants */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4
                className="text-[13px] font-semibold tracking-[0.06em] uppercase mb-[18px]"
                style={{ color: "rgba(255,255,255,0.85)" }}
              >
                {col.heading}
              </h4>
              <ul className="list-none space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[14px] no-underline transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.4)" }}
                      onMouseEnter={(e) =>
                        (e.target.style.color = "rgba(255,255,255,0.85)")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.color = "rgba(255,255,255,0.4)")
                      }
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ───────────────────────── */}
        <div
          className="flex justify-between items-center flex-wrap gap-3 pt-7"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.3)" }}>
            © 2025 EduMind AI. All rights reserved. Built for IBM SkillsBuild
            AICTE Internship.
          </span>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Contact"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-[13px] no-underline transition-colors duration-200"
                style={{ color: "rgba(255,255,255,0.3)" }}
                onMouseEnter={(e) =>
                  (e.target.style.color = "rgba(255,255,255,0.7)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.color = "rgba(255,255,255,0.3)")
                }
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
