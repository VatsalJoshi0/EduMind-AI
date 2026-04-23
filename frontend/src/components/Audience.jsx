import { GraduationCap, BookOpen, Users } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import { AUDIENCE_SEGMENTS } from "../constants";

const ICON_MAP = { GraduationCap, BookOpen, Users };

/**
 * Audience — three audience cards showing who EduMind AI is built for.
 * Data is mapped from the AUDIENCE_SEGMENTS constant.
 */
export default function Audience() {
  return (
    <section
      className="py-[90px] px-6"
      style={{ background: "#F1F5FF" }}
    >
      <div className="max-w-[1100px] mx-auto">

        <FadeIn className="text-center mb-14">
          <div className="mb-3.5">
            <span
              className="rounded-full px-3.5 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase"
              style={{
                background: "rgba(42,63,240,0.07)",
                color: "#2A3FF0",
                border: "1px solid rgba(42,63,240,0.15)",
              }}
            >
              Who It's For
            </span>
          </div>
          <h2
            className="font-lora font-semibold leading-[1.2] tracking-[-0.02em] mb-3.5"
            style={{ color: "#07112B", fontSize: "clamp(28px,4vw,42px)" }}
          >
            Built for Every Learner
          </h2>
          <p className="text-[16px] max-w-[440px] mx-auto" style={{ color: "#64748B" }}>
            From primary school to college, EduMind AI adapts to any student at
            any stage.
          </p>
        </FadeIn>

        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
        >
          {AUDIENCE_SEGMENTS.map((s, i) => {
            const Icon = ICON_MAP[s.iconName];
            return (
              <FadeIn key={s.title} delay={i * 110}>
                <div
                  className="h-full rounded-2xl p-[28px_24px] bg-white transition-all duration-300 hover:-translate-y-1"
                  style={{
                    border: "1px solid #E8EDF8",
                    borderTop: `3px solid ${s.accent}`,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow =
                      "0 20px 40px rgba(42,63,240,0.12)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow = "none")
                  }
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: s.bg }}
                  >
                    {Icon && <Icon size={20} color={s.iconColor} />}
                  </div>
                  <h3 className="text-[17px] font-semibold mb-2.5" style={{ color: "#07112B" }}>
                    {s.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65]" style={{ color: "#64748B" }}>
                    {s.desc}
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
