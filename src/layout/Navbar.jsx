import Dock from "@/components/Dock";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Award,
  BriefcaseBusiness,
  HeartHandshake,
  Home,
  Mail,
  ShieldCheck,
  UserRound,
  HelpCircle,
  Calculator,
  Sparkles
} from "lucide-react";
import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { profile } from "../data/profile";

// Nav items arranged in the EXACT sequence of the pages on the site:
// Home -> Plan Finder -> About -> Plans (Solutions) -> Calculator -> Reviews -> FAQ -> Contact
const desktopNavItems = [
  { href: "#hero", label: "Home" },
  { href: "#policy-finder", label: "Plan Finder" },
  { href: "#about", label: "About" },
  { href: "#solutions", label: "Plans" },
  { href: "#calculator", label: "Calculator" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

/**
 * Single Blue Pill Navigation Component:
 * Features a single blue pill indicator that smoothly slides from item to item
 * as the user clicks or scrolls through the page sections.
 */
const SingleBluePillNav = ({ items, activeIndex, onItemClick }) => {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const updatePill = () => {
    const activeEl = itemsRef.current[activeIndex];
    const containerEl = containerRef.current;
    if (activeEl && containerEl) {
      const containerRect = containerEl.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      setPillStyle({
        left: itemRect.left - containerRect.left,
        width: itemRect.width,
        opacity: 1,
      });
    }
  };

  useLayoutEffect(() => {
    updatePill();
  }, [activeIndex]);

  useEffect(() => {
    window.addEventListener("resize", updatePill);
    // Double check after fonts/DOM paint
    const t = setTimeout(updatePill, 100);
    return () => {
      window.removeEventListener("resize", updatePill);
      clearTimeout(t);
    };
  }, [activeIndex]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center p-1 rounded-full glass border border-border/80 shadow-sm"
    >
      {/* The Single Sliding Blue Pill Indicator */}
      <span
        className="absolute top-1 bottom-1 bg-blue-600 rounded-full shadow-md shadow-blue-500/30 transition-all duration-300 ease-out pointer-events-none"
        style={{
          left: `${pillStyle.left}px`,
          width: `${pillStyle.width}px`,
          opacity: pillStyle.opacity,
        }}
      />

      {items.map((item, index) => {
        const isActive = activeIndex === index;
        return (
          <a
            key={item.href}
            ref={(el) => (itemsRef.current[index] = el)}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onItemClick(item, index);
            }}
            className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 select-none cursor-pointer ${
              isActive
                ? "text-white font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
};

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNavIndex, setActiveNavIndex] = useState(0);
  const holdActiveUntilRef = useRef(0);

  const handleActiveNavChange = (index) => {
    holdActiveUntilRef.current = window.performance.now() + 1200;
    setActiveNavIndex(index);
  };

  const navigateToSection = (item, index) => {
    handleActiveNavChange(index);
    if (window.lenis) {
      window.lenis.scrollTo(item.href, { offset: -70, duration: 1.1 });
    } else {
      const section = document.querySelector(item.href);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    window.history.replaceState(null, "", item.href);
  };

  // Mobile dock items in exact sequence of pages
  const mobileDockItems = [
    { href: "#hero", label: "Home", icon: <Home /> },
    { href: "#policy-finder", label: "Finder", icon: <Sparkles /> },
    { href: "#about", label: "About", icon: <UserRound /> },
    { href: "#solutions", label: "Plans", icon: <BriefcaseBusiness /> },
    { href: "#calculator", label: "Calc", icon: <Calculator /> },
    { href: "#reviews", label: "Reviews", icon: <Award /> },
    { href: "#faq", label: "FAQ", icon: <HelpCircle /> },
    { href: "#contact", label: "Contact", icon: <Mail /> },
  ].map((item, index) => ({
    label: item.label,
    icon: item.icon,
    onClick: () => navigateToSection(item, index),
    className: activeNavIndex === index ? "active" : "",
  }));

  // Robust Scroll Spy that tracks pages in exact sequence
  useEffect(() => {
    let frameId = null;

    const measureAndDetectActive = () => {
      setIsScrolled(window.scrollY > 40);

      if (window.performance.now() < holdActiveUntilRef.current) {
        return;
      }

      // Detection trigger line at 38% of viewport height
      const scrollPosition = window.scrollY + window.innerHeight * 0.38;
      let currentIndex = 0;

      for (let i = 0; i < desktopNavItems.length; i++) {
        const section = document.querySelector(desktopNavItems[i].href);
        if (section) {
          const sectionTop = section.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= sectionTop - 40) {
            currentIndex = i;
          }
        }
      }

      setActiveNavIndex(currentIndex);
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        measureAndDetectActive();
      });
    };

    if (window.lenis) {
      window.lenis.on("scroll", handleScroll);
    } else {
      window.addEventListener("scroll", handleScroll, { passive: true });
    }
    measureAndDetectActive();

    return () => {
      if (window.lenis) {
        window.lenis.off("scroll", handleScroll);
      } else {
        window.removeEventListener("scroll", handleScroll);
      }
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isScrolled ? "glass-strong py-2.5 sm:py-3 shadow-md" : "bg-transparent py-4 sm:py-5"
      } z-50`}
    >
      <nav className="container mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand identity */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection(desktopNavItems[0], 0);
          }}
          className="flex items-center gap-2 text-base sm:text-lg font-bold tracking-tight hover:text-primary transition-colors shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
            {profile.initials}
          </span>
          <div className="hidden lg:block leading-none">
            <span className="font-bold text-sm tracking-tight text-foreground block">
              {profile.name}
            </span>
            <span className="text-[0.65rem] font-medium text-primary tracking-wider uppercase">
              {profile.title}
            </span>
          </div>
        </a>

        {/* Desktop Single Blue Pill Navigation */}
        <div className="hidden md:block">
          <SingleBluePillNav
            items={desktopNavItems}
            activeIndex={activeNavIndex}
            onItemClick={navigateToSection}
          />
        </div>

        {/* Mobile Dock Menu */}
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

        {/* Right CTAs and ThemeToggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection(desktopNavItems[desktopNavItems.length - 1], desktopNavItems.length - 1);
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Free Consultation</span>
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
