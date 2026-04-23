import { ArrowRight } from "lucide-react";
import FadeIn from "./ui/FadeIn";

/**
 * CTABanner — full-width gradient call-to-action strip.
 */
export default function CTABanner() {
  return (
    <section
      className="relative py-20 px-6 text-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #2A3FF0 0%, #1225A0 50%, #07112B 100%)",
      }}
    >
      {/* Grid overlay */}
      <div className="hero-grid absolute inset-0 opacity-40" />

      <div className="relative z-10 max-w-[640px] mx-auto">
        <FadeIn>
          <h2
            className="font-lora font-semibold text-white leading-[1.2] mb-4"
            style={{ fontSize: "clamp(26px,4vw,42px)" }}
          >
            Ready to Transform How You Learn?
          </h2>
          <p
            className="text-[17px] mb-9 leading-[1.6]"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Join thousands of students experiencing truly personalised
            AI-powered education — for free.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              id="cta-banner-primary"
              className="flex items-center gap-2 px-10 py-[15px] rounded-xl text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #F59E0B, #D97706)",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              Start Learning Free <ArrowRight size={16} />
            </button>
            <button
              className="px-9 py-[15px] rounded-xl text-base font-medium transition-all duration-200"
              style={{
                background: "transparent",
                color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.4)",
                cursor: "pointer",
                fontFamily: "'Sora', sans-serif",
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
              Watch Demo
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
