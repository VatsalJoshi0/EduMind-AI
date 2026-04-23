import "../index.css";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Problem from "../components/Problem";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import AnalyticsDashboard from "../components/AnalyticsDashboard";
import Audience from "../components/Audience";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

/** LandingPage — the public marketing site at "/" */
export default function LandingPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <AnalyticsDashboard />
        <Audience />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
