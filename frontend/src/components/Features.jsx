import {
  Brain, BookOpen, Globe2, BarChart3, Zap, MessageSquare,
} from "lucide-react";
import FadeIn from "./ui/FadeIn";
import { FEATURES } from "../constants";

const ICON_MAP = { Brain, BookOpen, Globe2, BarChart3, Zap, MessageSquare };

/**
 * Features — showcases the six core AI capabilities.
 * Card data is mapped from the FEATURES constant.
 */
export default function Features() {
  return (
    <section
      id="features"
      className="py-[100px] px-6"
      style={{ background: "#F1F5FF" }}
    >
      <div className="max-w-[1100px] mx-auto">

        {/* Section label */}
        <FadeIn className="text-center mb-[60px]">
          <div className="mb-3.5">
            <span
              className="rounded-full px-3.5 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase"
              style={{
                background: "rgba(42,63,240,0.07)",
                color: "#2A3FF0",
                border: "1px solid rgba(42,63,240,0.15)",
              }}
            >
              The Solution
            </span>
          </div>
          <h2
            className="font-lora font-semibold leading-[1.15] tracking-[-0.02em] mb-4"
            style={{ color: "#07112B", fontSize: "clamp(30px,4.5vw,46px)" }}
          >
            One Platform. Every Student.
            <br />
            Infinite Personalization.
          </h2>
          <p
            className="text-[17px] max-w-[520px] mx-auto leading-[1.7]"
            style={{ color: "#64748B" }}
          >
            EduMind AI is built around a single belief — every student learns
            differently, and education should reflect that.
          </p>
        </FadeIn>

        {/* Cards grid */}
        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          {FEATURES.map((f, i) => {
            const Icon = ICON_MAP[f.iconName];
            return (
              <FadeIn key={f.title} delay={i * 90}>
                <div
                  className="h-full rounded-2xl p-[28px_24px] bg-white transition-all duration-300 hover:-translate-y-[3px]"
                  style={{ border: "1px solid #E8EDF8" }}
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
                  <div
                    className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center mb-[18px]"
                    style={{ background: f.bg }}
                  >
                    {Icon && <Icon size={22} color={f.iconColor} />}
                  </div>
                  <h3
                    className="text-[17px] font-semibold mb-2.5"
                    style={{ color: "#07112B" }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.7]" style={{ color: "#64748B" }}>
                    {f.body}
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
