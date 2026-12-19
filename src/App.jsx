import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/globals.css";

gsap.registerPlugin(ScrollTrigger);

// Components
import Navbar from "./components/navigation/Navbar";
import HeroSection from "./components/hero/HeroSection";
import CompanyIntro from "./components/company/CompanyIntro";
import PortalZoomSection from "./components/showcase/PortalZoomSection";
import ServicesSection from "./components/services/ServicesSection";
import TrustSection from "./components/trust/TrustSection";
import ResearchSection from "./components/research/ResearchSection";
import DigitalSection from "./components/digital/DigitalSection";
import LeadershipSection from "./components/leadership/LeadershipSection";
import FinalCTA from "./components/cta/FinalCTA";
import Footer from "./components/footer/Footer";

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      prevent: (el) => Boolean(el?.closest?.("[data-lenis-prevent]")),
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tickerCb = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 0.9 });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -64, duration: 0.9 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tickerCb);
      lenis.off("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection />
        <CompanyIntro />
        <PortalZoomSection />
        <ServicesSection />
        <TrustSection />
        <ResearchSection />
        <DigitalSection />
        <LeadershipSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
