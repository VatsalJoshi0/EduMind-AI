import { Users, Globe2, AlertTriangle } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import { PROBLEM_CARDS } from "../constants";

const ICON_MAP = { Users, Globe2, AlertTriangle };

/**
 * Problem — highlights the three systemic gaps in India's education system.
 * Cards data is sourced from constants.js.
 */
export default function Problem() {
  return (
    <section
      id="problem"
      className="py-[100px] px-6"
      style={{ background: "#07112B" }}
    >
      <div className="max-w-[1100px] mx-auto">

        {/* Section label */}
        <FadeIn className="text-center mb-[60px]">
          <div className="mb-3.5">
            <span
              className="rounded-full px-3.5 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase"
              style={{
                background: "rgba(245,158,11,0.15)",
                color: "#F59E0B",
                border: "1px solid rgba(245,158,11,0.3)",
              }}
            >
              The Problem
            </span>
          </div>
          <h2
            className="font-lora font-semibold leading-[1.15] tracking-[-0.02em] text-white mb-4"
            style={{ fontSize: "clamp(30px,4.5vw,46px)" }}
          >
            A Broken System Leaving
            <br />
            Millions Behind
          </h2>
          <p
            className="text-[17px] max-w-[520px] mx-auto leading-[1.7]"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            India's 250M+ students face a systemic education crisis that no
            traditional classroom can solve alone.
          </p>
        </FadeIn>

        {/* Cards grid */}
        <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {PROBLEM_CARDS.map((c, i) => {
            const Icon = ICON_MAP[c.iconName];
            return (
              <FadeIn key={c.title} delay={i * 120}>
                <div
                  className="h-full rounded-2xl p-[32px_28px] transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(135deg, #07112B 0%, #0D1F48 100%)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(42,63,240,0.4)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")
                  }
                >
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {Icon && <Icon size={24} color={c.iconColor} />}
                    </div>
                    <span
                      className="text-[11px] font-bold tracking-[0.06em] rounded-full px-2.5 py-0.5"
                      style={{
                        color: c.tagColor,
                        background: `${c.tagColor}18`,
                        border: `1px solid ${c.tagColor}30`,
                      }}
                    >
                      {c.tag}
                    </span>
                  </div>
                  <h3 className="text-white text-[19px] font-semibold mb-3 leading-[1.3]">
                    {c.title}
                  </h3>
                  <p
                    className="text-[15px] leading-[1.7]"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {c.body}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
