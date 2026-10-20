import { Phone, MessageCircle, MapPin } from "lucide-react";
import { advisorProfile } from "../data/insuranceData";
import { useState, useEffect } from "react";

export const FloatingActions = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Hide floating actions while the user is in the Hero section (top 380px)
      // so that Narendra's photo card, badges, and primary hero CTAs remain completely unobstructed.
      if (window.scrollY > 380) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      aria-label="Quick Contact Actions"
      className={`fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end gap-2 transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {/* Quick Google Maps Action */}
      <a
        href={advisorProfile.locationHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Find Office on Google Maps"
        title="Find Narendra Parida's Branch Office on Google Maps"
        className="group flex items-center gap-1.5 sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-full glass border border-amber-500/30 shadow-md hover:border-amber-500 text-foreground hover:text-amber-500 transition-all duration-300 transform hover:scale-105 active:scale-95"
      >
        <span className="hidden sm:inline-block text-[0.7rem] font-bold tracking-wide pr-0.5">
          Office Map
        </span>
        <div className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors">
          <MapPin className="w-3.5 h-3.5" />
        </div>
      </a>

      {/* Quick Phone Call Action */}
      <a
        href={advisorProfile.phoneHref}
        aria-label={`Call Insurance Advisor ${advisorProfile.name}`}
        title={`Call ${advisorProfile.name}`}
        className="group flex items-center gap-2 sm:gap-2.5 p-2 sm:px-3.5 sm:py-2.5 rounded-full glass border border-primary/30 shadow-lg hover:border-primary text-foreground hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95"
      >
        <span className="hidden sm:inline-block text-xs font-semibold tracking-wide pr-1">
          Call Advisor
        </span>
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      </a>

      {/* Primary WhatsApp Action */}
      <a
        href={advisorProfile.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Insurance Advisor on WhatsApp"
        title="Chat on WhatsApp"
        className="group relative flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-900/30 transition-all duration-300 transform hover:scale-105 active:scale-95"
      >
        <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-white" />
        </span>
        <span className="text-xs sm:text-sm font-bold tracking-wide">
          <span className="inline sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">Chat on WhatsApp</span>
        </span>
        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/20 flex items-center justify-center text-white">
          <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      </a>
    </aside>
  );
};

export default FloatingActions;
