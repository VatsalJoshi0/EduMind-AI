import "./index.css";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import Audience from "./components/Audience";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

/**
 * App — root component.
 * Composes all page sections in order.
 *
 * Data flow:
 *   - Static data  → src/constants.js
 *   - Live data    → AnalyticsDashboard fetches GET /api/analytics via useFetch
 */
export default function App() {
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
