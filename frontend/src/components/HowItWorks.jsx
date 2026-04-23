import { LogIn, Target, Lightbulb, CheckCircle, TrendingUp } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import { HOW_IT_WORKS_STEPS } from "../constants";

const ICON_MAP = { LogIn, Target, Lightbulb, CheckCircle, TrendingUp };

/**
 * HowItWorks — five-step visual flow showing the student learning loop.
 * Step data is mapped from the HOW_IT_WORKS_STEPS constant.
 */
export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-[100px] px-6 bg-white"
    >
      <div className="max-w-[1100px] mx-auto">

        {/* Section label */}
        <FadeIn className="text-center mb-16">
          <div className="mb-3.5">
            <span
              className="rounded-full px-3.5 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase"
              style={{
                background: "rgba(245,158,11,0.1)",
                color: "#D97706",
                border: "1px solid rgba(245,158,11,0.3)",
              }}
            >
              How It Works
            </span>
          </div>
          <h2
            className="font-lora font-semibold leading-[1.15] tracking-[-0.02em] mb-4"
            style={{ color: "#07112B", fontSize: "clamp(30px,4.5vw,46px)" }}
          >
            From First Login to
            <br />
            Measurable Growth
          </h2>
          <p className="text-[17px] max-w-[500px] mx-auto leading-[1.7]" style={{ color: "#64748B" }}>
            Five simple steps that activate a powerful, self-reinforcing AI learning loop.
          </p>
        </FadeIn>

        {/* Steps grid */}
        <div
          className="grid gap-4 mb-4"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}
        >
          {HOW_IT_WORKS_STEPS.map((s, i) => {
            const Icon = ICON_MAP[s.iconName];
            return (
              <FadeIn key={s.num} delay={i * 100}>
                <div
                  className="h-full rounded-2xl p-[28px_20px] text-center relative transition-all duration-300"
                  style={{ background: "#fff", border: "1px solid #E8EDF8" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#2A3FF0";
                    e.currentTarget.style.boxShadow =
                      "0 12px 32px rgba(42,63,240,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E8EDF8";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Step number */}
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-3.5"
                    style={{
                      background: "rgba(42,63,240,0.06)",
                      border: "2px solid rgba(42,63,240,0.15)",
                    }}
                  >
                    <span className="text-[11px] font-extrabold tracking-[0.05em]" style={{ color: "#2A3FF0" }}>
                      {s.num}
                    </span>
                  </div>

                  {/* Icon ring */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: "#F8FAFC", border: "1px solid #E8EDF8" }}
                  >
                    {Icon && <Icon size={20} color={s.iconColor} />}
                  </div>

                  <h3 className="text-[15px] font-semibold mb-2.5 leading-[1.3]" style={{ color: "#07112B" }}>
                    {s.title}
                  </h3>
                  <p className="text-[13px] leading-[1.65]" style={{ color: "#64748B" }}>
                    {s.body}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Loop indicator */}
        <FadeIn delay={600}>
          <div className="text-center mt-6">
            <div
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full"
              style={{
                background: "rgba(42,63,240,0.05)",
                border: "1px solid rgba(42,63,240,0.1)",
              }}
            >
              <div className="w-2 h-2 rounded-full pulse-dot" style={{ background: "#2A3FF0" }} />
              <span className="text-[13px] font-medium" style={{ color: "#2A3FF0" }}>
                AI continuously re-evaluates and adapts after every session — the loop never stops improving
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
