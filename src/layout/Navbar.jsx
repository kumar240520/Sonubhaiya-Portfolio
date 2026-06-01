import Dock from "@/components/Dock";
import GooeyNav from "@/components/GooeyNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Award, BriefcaseBusiness, Mail, UserRound, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
];

const desktopNavItems = [...navLinks, { href: "#contact", label: "Contact Me" }];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNavIndex, setActiveNavIndex] = useState(0);
  const holdActiveUntilRef = useRef(0);

  const handleActiveNavChange = (index) => {
    holdActiveUntilRef.current = window.performance.now() + 1600;
    setActiveNavIndex(index);
  };

  const navigateToSection = (item, index) => {
    handleActiveNavChange(index);
    const section = document.querySelector(item.href);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", item.href);
    }
  };

  const mobileDockItems = [
    { ...desktopNavItems[0], icon: <UserRound /> },
    { ...desktopNavItems[1], icon: <BriefcaseBusiness /> },
    { ...desktopNavItems[2], icon: <Workflow /> },
    { ...desktopNavItems[3], icon: <Award /> },
    { ...desktopNavItems[4], icon: <Mail /> },
  ].map((item, index) => ({
    label: item.label,
    icon: item.icon,
    onClick: () => navigateToSection(item, index),
    className: activeNavIndex === index ? "active" : "",
  }));

  useEffect(() => {
    let frameId = null;

    const handleScroll = () => {
      if (frameId) return;

      frameId = requestAnimationFrame(() => {
        frameId = null;
        setIsScrolled(window.scrollY > 50);

        if (window.performance.now() < holdActiveUntilRef.current) {
          return;
        }

        const scrollPosition = window.scrollY + window.innerHeight * 0.35;
        const currentIndex = desktopNavItems.reduce((activeIndex, item, index) => {
          const section = document.querySelector(item.href);
          if (!section) return activeIndex;

          const sectionTop = section.getBoundingClientRect().top + window.scrollY;
          return scrollPosition >= sectionTop ? index : activeIndex;
        }, 0);

        setActiveNavIndex(currentIndex);
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      }  z-50`}
    >
      <nav className="container mx-auto px-3 sm:px-6 flex items-center justify-between gap-3">
        <a
          href="#"
          className="text-lg sm:text-xl font-bold tracking-tight hover:text-primary"
        >
          {profile.initials}<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:block glass rounded-full px-2 py-2">
          <GooeyNav
            items={desktopNavItems}
            activeIndex={activeNavIndex}
            onActiveChange={handleActiveNavChange}
            particleCount={5}
            particleDistances={[26, 6]}
            particleR={45}
            animationTime={520}
            timeVariance={120}
            colors={[1, 1, 2]}
          />
        </div>

        <div className="md:hidden flex-1 flex justify-center overflow-visible">
          <Dock
            items={mobileDockItems}
            className="mobile-nav-dock"
            magnification={42}
            distance={80}
            panelHeight={46}
            dockHeight={58}
            baseItemSize={34}
            expandOnHover={false}
          />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};
