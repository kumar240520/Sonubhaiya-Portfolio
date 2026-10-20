import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { TrustStats } from "@/sections/TrustStats";
import { About } from "@/sections/About";
import { Experience } from "@/sections/Experience";
import { Projects as Solutions } from "@/sections/Projects";
import { PolicyFinder } from "@/sections/PolicyFinder";
import { PlanCalculator } from "@/sections/PlanCalculator";
import { PlanCategories } from "@/sections/PlanCategories";
import { WhyChooseMe } from "@/sections/WhyChooseMe";
import { Achievements } from "@/sections/Testimonials";
import { Reviews } from "@/sections/Reviews";
import { FAQ } from "@/sections/FAQ";
import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";
import { FloatingActions } from "./components/FloatingActions";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      infinite: false,
    });

    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden w-full max-w-full relative">
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <PolicyFinder />
        <About />
        <Experience />
        <Solutions />
        <PlanCalculator />
        <PlanCategories />
        <WhyChooseMe />
        <Achievements />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
