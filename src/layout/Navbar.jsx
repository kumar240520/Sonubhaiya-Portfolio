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
  Sparkles,
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
  ChevronRight
} from "lucide-react";
import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { profile } from "../data/profile";
import { advisorProfile } from "../data/insuranceData";

// Nav items arranged in the EXACT sequence of the pages on the site:
// Home -> Plan Finder -> About -> Plans (Solutions) -> Calculator -> Reviews -> FAQ -> Contact
const desktopNavItems = [
  { href: "#hero", label: "Home", icon: <Home className="w-4 h-4" />, desc: "Welcome & Overview" },
  { href: "#policy-finder", label: "Plan Finder", icon: <Sparkles className="w-4 h-4" />, desc: "Match Your Life Goals" },
  { href: "#about", label: "About", icon: <UserRound className="w-4 h-4" />, desc: "Licence & Philosophy" },
  { href: "#solutions", label: "Plans", icon: <BriefcaseBusiness className="w-4 h-4" />, desc: "Official LIC Product Suite" },
  { href: "#calculator", label: "Calculator", icon: <Calculator className="w-4 h-4" />, desc: "Live Actuarial Calculator" },
  { href: "#reviews", label: "Reviews", icon: <Award className="w-4 h-4" />, desc: "Policyholder Stories" },
  { href: "#faq", label: "FAQ", icon: <HelpCircle className="w-4 h-4" />, desc: "Instant Answers" },
  { href: "#contact", label: "Contact", icon: <Mail className="w-4 h-4" />, desc: "Doorstep & Consultation" },
];

/**
 * Single Blue Pill Navigation Component:
 * Features a single blue pill indicator that smoothly slides from item to item
 * as the user clicks or scrolls through the page sections.
 * Optimized with responsive padding for tablet & desktop.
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
            className={`relative z-10 px-2 sm:px-2.5 lg:px-3.5 py-1 sm:py-1.5 rounded-full text-[0.7rem] sm:text-[0.72rem] lg:text-xs font-semibold transition-colors duration-200 select-none cursor-pointer whitespace-nowrap ${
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const holdActiveUntilRef = useRef(0);

  const handleActiveNavChange = (index) => {
    holdActiveUntilRef.current = window.performance.now() + 1200;
    setActiveNavIndex(index);
  };

  const navigateToSection = (item, index) => {
    handleActiveNavChange(index);
    setIsMobileMenuOpen(false);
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Robust Scroll Spy that tracks pages in exact sequence
  useEffect(() => {
    let frameId = null;

    const measureAndDetectActive = () => {
      setIsScrolled(window.scrollY > 30);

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
    <>
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
          isScrolled ? "glass-strong py-2.5 sm:py-3 shadow-md" : "bg-transparent py-3 sm:py-5"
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
            className="flex items-center gap-2 text-base sm:text-lg font-bold tracking-tight hover:text-primary transition-colors min-w-0 max-w-[190px] xs:max-w-[260px] sm:max-w-none"
          >
            <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">
              {profile.initials}
            </span>
            <div className="leading-none min-w-0">
              <span className="font-bold text-xs sm:text-sm tracking-tight text-foreground block truncate">
                {profile.name}
              </span>
              <span className="text-[0.58rem] sm:text-[0.65rem] font-medium text-primary tracking-wider uppercase block truncate">
                {profile.title}
              </span>
            </div>
          </a>

          {/* Tablet & Desktop Single Blue Pill Navigation */}
          <div className="hidden md:block">
            <SingleBluePillNav
              items={desktopNavItems}
              activeIndex={activeNavIndex}
              onItemClick={navigateToSection}
            />
          </div>

          {/* Right CTAs and ThemeToggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Direct Call & WhatsApp Quick Buttons for Mobile */}
            <a
              href={advisorProfile.phoneHref}
              aria-label="Call Narendra Parida"
              className="md:hidden w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>

            <a
              href={advisorProfile.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Quote"
              className="md:hidden w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>

            {/* Desktop Consultation Button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection(desktopNavItems[desktopNavItems.length - 1], desktopNavItems.length - 1);
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Free Consultation</span>
            </a>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-8 h-8 rounded-xl glass border border-border/80 flex items-center justify-center text-foreground hover:text-primary transition-all cursor-pointer"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Modern Mobile Slide-Down / Slide-In Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden animate-fade-in">
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-[86%] max-w-sm bg-card/95 border-l border-border/80 shadow-2xl flex flex-col justify-between p-5 z-50 overflow-y-auto">
            {/* Drawer Header */}
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/70">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {profile.initials}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm text-foreground leading-tight">
                      {profile.name}
                    </h4>
                    <p className="text-[0.65rem] text-muted-foreground">
                      Agency: {advisorProfile.agencyCode} | {advisorProfile.branch}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full glass border border-border flex items-center justify-center text-muted-foreground hover:text-foreground"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Items List in Exact Sequence */}
              <div className="space-y-1.5">
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground px-2 block mb-2">
                  Navigation
                </span>

                {desktopNavItems.map((item, index) => {
                  const isActive = activeNavIndex === index;
                  return (
                    <button
                      key={item.href}
                      onClick={() => navigateToSection(item, index)}
                      type="button"
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                        isActive
                          ? "bg-primary text-white font-bold shadow-md shadow-primary/25"
                          : "text-foreground hover:bg-surface/80"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-1.5 rounded-lg ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-surface border border-border/60 text-primary"
                          }`}
                        >
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-xs font-bold leading-tight">{item.label}</div>
                          <div
                            className={`text-[0.65rem] leading-tight ${
                              isActive ? "text-white/80" : "text-muted-foreground"
                            }`}
                          >
                            {item.desc}
                          </div>
                        </div>
                      </div>

                      <ChevronRight
                        className={`w-3.5 h-3.5 ${
                          isActive ? "text-white" : "text-muted-foreground/60"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Bottom Quick Action Channels */}
            <div className="pt-4 mt-4 border-t border-border/70 space-y-3">
              <span className="text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground block">
                Direct Advisor Channels
              </span>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={advisorProfile.phoneHref}
                  className="p-2.5 rounded-xl glass border border-primary/20 text-primary hover:bg-primary hover:text-white transition-all flex flex-col items-center text-center gap-1"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-[0.65rem] font-bold">Call</span>
                </a>

                <a
                  href={advisorProfile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass border border-emerald-500/20 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all flex flex-col items-center text-center gap-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-[0.65rem] font-bold">WhatsApp</span>
                </a>

                <a
                  href={advisorProfile.locationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass border border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-white transition-all flex flex-col items-center text-center gap-1"
                >
                  <MapPin className="w-4 h-4" />
                  <span className="text-[0.65rem] font-bold">Maps</span>
                </a>
              </div>

              {/* Free Consultation CTA */}
              <button
                type="button"
                onClick={() =>
                  navigateToSection(desktopNavItems[desktopNavItems.length - 1], desktopNavItems.length - 1)
                }
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary via-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/25 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Book Free Consultation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
