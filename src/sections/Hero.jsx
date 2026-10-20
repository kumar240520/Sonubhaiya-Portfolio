import {
  ArrowRight,
  ChevronDown,
  Phone,
  MessageCircle,
  Mail,
  ShieldCheck,
  ShieldAlert,
  GraduationCap,
  Coins,
  Umbrella,
  HeartHandshake,
  Landmark,
  Clock,
  RefreshCw,
  FileText,
  Receipt,
  Grid,
  Sparkles,
  Calculator,
  MapPin
} from "lucide-react";
import LogoLoop from "../components/LogoLoop";
import { advisorProfile } from "../data/insuranceData";
import { useState } from "react";
import Modal from "../components/Modal";

// Insurance & Protection Pillars for LogoLoop Marquee
const protectionPillars = [
  { node: <ShieldAlert className="w-7 h-7" />, title: "Term Assurance", category: "Pure Life Cover" },
  { node: <GraduationCap className="w-7 h-7" />, title: "Child Education", category: "Milestone Funds" },
  { node: <Clock className="w-7 h-7" />, title: "Guaranteed Pension", category: "Retirement" },
  { node: <Landmark className="w-7 h-7" />, title: "Sovereign Guarantee", category: "Sec 37 Govt Backed" },
  { node: <Coins className="w-7 h-7" />, title: "Guaranteed Savings", category: "Wealth Creation" },
  { node: <HeartHandshake className="w-7 h-7" />, title: "Claim Settlement", category: "100% Support" },
  { node: <Receipt className="w-7 h-7" />, title: "Tax Exemption", category: "Sec 80C & 10(10D)" },
  { node: <RefreshCw className="w-7 h-7" />, title: "Policy Revival", category: "Lapsed Plans" },
  { node: <Umbrella className="w-7 h-7" />, title: "Family Income Benefit", category: "Life Protection" },
  { node: <FileText className="w-7 h-7" />, title: "Doorstep KYC", category: "Hassle-Free Service" },
];

const floatingParticles = Array.from({ length: 12 }, (_, i) => {
  const seed = i + 1;
  const left = (seed * 37) % 100;
  const top = (seed * 53) % 100;
  const duration = 15 + ((seed * 17) % 20);
  const delay = ((seed * 11) % 50) / 10;

  return { left, top, duration, delay };
});

export const Hero = () => {
  const [showAllSolutions, setShowAllSolutions] = useState(false);
  const [showSovereignModal, setShowSovereignModal] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-x-hidden overflow-y-visible">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero background graphics"
          className="w-full h-full object-cover opacity-20 dark:opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/45 via-background/86 to-background" />
      </div>

      {/* Floating Design Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingParticles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "var(--color-primary)",
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `slow-drift ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content Layout Layer */}
      <div className="container mx-auto px-4 sm:px-6 pt-20 sm:pt-28 lg:pt-32 pb-12 sm:pb-20 relative z-10 w-full min-w-0 max-w-full">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-start w-full min-w-0 max-w-full">

          {/* Left Column - Text Details */}
          <div className="space-y-6 sm:space-y-8 w-full min-w-0 max-w-full">
            <div className="animate-fade-in flex flex-wrap items-center gap-2 max-w-full">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full glass text-[0.68rem] sm:text-xs text-primary font-semibold tracking-wide">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse shrink-0" />
                <span>LIC SENIOR CONSULTANT <span className="hidden xs:inline">| AGENCY: {advisorProfile.agencyCode}</span></span>
              </span>

              <button
                type="button"
                onClick={() => setShowSovereignModal(true)}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[0.68rem] sm:text-xs font-bold bg-amber-500/15 border border-amber-500/30 text-amber-500 hover:bg-amber-500/25 transition-all cursor-pointer shadow-sm active:scale-95"
                title="Click to view Government of India Sovereign Guarantee details"
              >
                <Landmark className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>Sec 37 Sovereign Guarantee ℹ️</span>
              </button>
            </div>

            {/* Headline */}
            <div className="space-y-3 sm:space-y-4 max-w-full">
              <h1 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.18] sm:leading-tight tracking-tight animate-fade-in animation-delay-100 break-words">
                Protect what <span className="text-primary glow-text">matters.</span>{" "}
                <span className="block sm:inline">Plan what comes </span>
                <span className="font-serif italic font-normal bg-gradient-to-r from-blue-500 via-emerald-400 to-indigo-500 bg-clip-text text-transparent block sm:inline">
                  next with confidence.
                </span>
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200 leading-relaxed break-words">
                Hi, I'm <strong className="text-foreground">{advisorProfile.name}</strong>, {advisorProfile.title}. Helping families and individuals across {advisorProfile.location} and India build unbreakable life protection, secure children's higher education, and plan dignified retirements with sovereign security.
              </p>
            </div>

            {/* Actions CTA Selection - Perfectly Unified and Responsive on Mobile */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3.5 animate-fade-in animation-delay-300 w-full min-w-0 max-w-full">
              <a
                href="#policy-finder"
                className="w-full sm:w-auto px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-xl shadow-primary/25 bg-gradient-to-r from-primary via-blue-600 to-indigo-600 hover:from-primary/90 hover:to-indigo-500 text-white flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin shrink-0" style={{ animationDuration: '6s' }} />
                <span>Find My Ideal Plan</span>
                <ArrowRight className="w-4 h-4 ml-0.5 shrink-0" />
              </a>

              <a
                href="#calculator"
                className="w-full sm:w-auto px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl font-semibold text-xs sm:text-sm glass border border-primary/30 hover:border-primary text-foreground hover:text-primary flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm"
              >
                <Calculator className="w-4 h-4 text-primary shrink-0" />
                <span>Live Calculator</span>
              </a>

              <a
                href={advisorProfile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl glass border border-emerald-500/30 hover:border-emerald-500 text-xs sm:text-sm font-bold text-emerald-500 hover:bg-emerald-500/10 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Quick WhatsApp Quote</span>
              </a>
            </div>

            {/* Interactive Quick Goal Selector Pills */}
            <div className="space-y-1.5 animate-fade-in animation-delay-350 pt-1 w-full min-w-0 max-w-full overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[0.68rem] sm:text-xs font-bold text-muted-foreground uppercase tracking-wider block">
                  Interactive Quick Nav:
                </span>
                <span className="text-[0.65rem] sm:text-[0.7rem] text-primary font-medium shrink-0">Swipe &rarr;</span>
              </div>
              <div className="w-full min-w-0 max-w-full flex items-center gap-1.5 sm:gap-2 flex-nowrap overflow-x-auto no-scrollbar py-1">
                <a
                  href="#policy-finder"
                  title="Pure Term Cover - Jeevan Amar (Plan 955)"
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[0.68rem] sm:text-xs font-bold whitespace-nowrap shrink-0 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 border border-blue-500/25 transition-all duration-300 flex items-center gap-1.5 hover:scale-105 shadow-sm active:scale-95"
                >
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>Term (955)</span>
                </a>
                <a
                  href="#policy-finder"
                  title="Child Education & Marriage - Jeevan Tarun (Plan 834)"
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[0.68rem] sm:text-xs font-bold whitespace-nowrap shrink-0 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/25 transition-all duration-300 flex items-center gap-1.5 hover:scale-105 shadow-sm active:scale-95"
                >
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>Child (Tarun)</span>
                </a>
                <a
                  href="#policy-finder"
                  title="Lifetime Guaranteed Income - Jeevan Utsav (Plan 871)"
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[0.68rem] sm:text-xs font-bold whitespace-nowrap shrink-0 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/25 transition-all duration-300 flex items-center gap-1.5 hover:scale-105 shadow-sm active:scale-95"
                >
                  <Coins className="w-3.5 h-3.5 shrink-0" />
                  <span>Lifetime (871)</span>
                </a>
                <a
                  href="#policy-finder"
                  title="Guaranteed Annuity Pension - Jeevan Shanti (Plan 858)"
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[0.68rem] sm:text-xs font-bold whitespace-nowrap shrink-0 bg-purple-500/10 hover:bg-purple-500/20 text-purple-500 border border-purple-500/25 transition-all duration-300 flex items-center gap-1.5 hover:scale-105 shadow-sm active:scale-95"
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Pension (Shanti)</span>
                </a>
                <a
                  href="#policy-finder"
                  title="Joint Life / Couple Security Cover"
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[0.68rem] sm:text-xs font-bold whitespace-nowrap shrink-0 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/25 transition-all duration-300 flex items-center gap-1.5 hover:scale-105 shadow-sm active:scale-95"
                >
                  <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
                  <span>Couple Plan</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Channels - 2x2 Grid on Mobile, Flex on Tablet/Desktop */}
            <div className="space-y-1.5 animate-fade-in animation-delay-400 pt-2 border-t border-border/50 w-full min-w-0 max-w-full">
              <span className="text-[0.68rem] sm:text-xs text-muted-foreground font-semibold uppercase tracking-wider block">
                Direct Contact Channels:
              </span>
              <div className="grid grid-cols-2 xs:grid-cols-4 sm:flex sm:flex-wrap items-center gap-2 w-full min-w-0 max-w-full">
                <a
                  href={advisorProfile.phoneHref}
                  aria-label={`Call ${advisorProfile.name}`}
                  className="w-full min-w-0 truncate inline-flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl glass text-xs font-semibold hover:bg-primary/10 hover:text-primary transition-all active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">Call Now</span>
                </a>
                <a
                  href={advisorProfile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${advisorProfile.name}`}
                  className="w-full min-w-0 truncate inline-flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl glass text-xs font-semibold hover:bg-emerald-500/10 hover:text-emerald-500 transition-all active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="truncate">WhatsApp</span>
                </a>
                <a
                  href={advisorProfile.emailHref}
                  aria-label={`Email ${advisorProfile.name}`}
                  className="w-full min-w-0 truncate inline-flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl glass text-xs font-semibold hover:bg-primary/10 hover:text-primary transition-all active:scale-95"
                >
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">Email</span>
                </a>
                <a
                  href={advisorProfile.locationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Office Location on Google Maps"
                  className="w-full min-w-0 truncate inline-flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl glass text-xs font-semibold hover:bg-amber-500/10 hover:text-amber-500 text-foreground transition-all active:scale-95"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">Office Map</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Official Advisor Profile Showcase */}
          <div className="relative overflow-visible mt-2 sm:mt-5 lg:mt-7 xl:mt-8 w-full min-w-0 max-w-full flex justify-center">
            <div className="relative w-full max-w-[17.5rem] xs:max-w-[19rem] sm:max-w-sm md:max-w-[26rem] mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/35 via-primary/10 
              to-emerald-500/20 blur-2xl animate-pulse pointer-events-none"
              />
              <div className="relative glass-strong rounded-3xl p-3 sm:p-3.5 glow-border animate-fade-in animation-delay-100 shadow-2xl border border-primary/30">
                {/* Official Advisor Photograph Container */}
                <div className="w-full aspect-[4/5] rounded-2xl bg-gradient-to-b from-primary/10 via-surface to-background border border-primary/20 relative overflow-hidden group shadow-inner">
                  <img
                    src="/images/plans/advisor-narendra-parida.jpg"
                    alt={advisorProfile.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient bottom overlay for crisp text readability */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent pt-14 pb-3.5 px-3.5 sm:pt-16 sm:pb-4 sm:px-5 text-white">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[0.62rem] sm:text-[0.68rem] uppercase font-bold tracking-wider text-emerald-300">
                        LIC Verified Senior Advisor
                      </span>
                    </div>
                    <h3 className="font-extrabold text-base sm:text-xl text-white tracking-tight leading-snug">
                      {advisorProfile.name}
                    </h3>
                    <p className="text-[0.72rem] sm:text-xs text-white/90 font-medium">
                      {advisorProfile.branch}
                    </p>
                    <p className="text-[0.62rem] sm:text-[0.68rem] text-white/70 font-mono mt-0.5">
                      Agency Code: {advisorProfile.agencyCode}
                    </p>
                  </div>
                </div>

                {/* Floating Availability Tag: Inside corner on mobile to guarantee zero overflow, outside on desktop */}
                <div className="absolute bottom-2 right-2 sm:-bottom-4 sm:-right-4 glass-strong rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-xl border border-emerald-500/30 sm:animate-float z-20">
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-emerald-500 rounded-full animate-ping" />
                    <div>
                      <div className="text-[0.68rem] sm:text-xs font-bold text-foreground">Available Now</div>
                      <div className="text-[0.58rem] sm:text-[0.65rem] text-muted-foreground">Free Consultation</div>
                    </div>
                  </div>
                </div>

                {/* Floating Advisor Status Badge: Inside corner on mobile to guarantee zero overflow, outside on desktop */}
                <div className="absolute top-2 left-2 sm:-top-4 sm:-left-4 glass-strong rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-xl border border-primary/30 sm:animate-float sm:animation-delay-500 z-20">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div className="text-sm sm:text-xl font-black text-primary font-mono tracking-wider">LIC</div>
                    <div className="text-[0.62rem] sm:text-[0.7rem] text-muted-foreground font-semibold border-l border-border/80 pl-1.5 sm:pl-2">
                      Branch {advisorProfile.branchCode}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Insurance Solutions & Pillars Marquee */}
        <div className="mt-12 sm:mt-20 lg:mt-28 animate-fade-in animation-delay-600">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <p className="text-xs sm:text-sm text-muted-foreground uppercase tracking-widest font-semibold text-center">
              Comprehensive Financial & Life Protection Pillars
            </p>
            <button
              onClick={() => setShowAllSolutions(true)}
              className="px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold hover:bg-primary hover:text-white transition-all flex items-center gap-2"
            >
              <Grid className="w-3.5 h-3.5" /> All Solutions
            </button>
          </div>

          <div className="relative max-w-5xl mx-auto py-4">
            <LogoLoop
              logos={protectionPillars}
              speed={45}
              direction="left"
              logoHeight={44}
              gap={64}
              pauseOnHover={true}
              scaleOnHover={true}
              fadeOut={true}
              fadeOutColor="transparent"
              ariaLabel="Insurance Pillars Marquee Loop"
              renderItem={(item) => (
                <div className="flex flex-col items-center justify-center gap-2.5 text-center group cursor-pointer">
                  <div className="text-slate-700 dark:text-muted-foreground/70 group-hover:text-primary transition-colors duration-300">
                    {item.node}
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-semibold tracking-wide text-foreground group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </span>
                    <span className="text-[0.65rem] text-muted-foreground uppercase tracking-tight">
                      {item.category}
                    </span>
                  </div>
                </div>
              )}
            />
          </div>
        </div>

      </div>

      {/* Directory of Solutions Modal */}
      <Modal
        isOpen={showAllSolutions}
        onClose={() => setShowAllSolutions(false)}
        title="Insurance & Financial Protection Directory"
      >
        <div className="space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {protectionPillars.map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2 p-5 rounded-2xl glass-strong border border-border/50 hover:border-primary/50 transition-all text-center">
                <div className="text-primary mb-1">
                  {item.node}
                </div>
                <p className="font-bold text-foreground text-sm">{item.title}</p>
                <span className="text-[0.65rem] text-muted-foreground uppercase tracking-tight">{item.category}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
              <ShieldAlert className="w-8 h-8 text-primary" />
              <h4 className="font-bold">Life & Income Protection</h4>
              <p className="text-sm text-muted-foreground">High-cover Pure Term plans, accidental riders, critical illness covers, and full income replacement strategies.</p>
            </div>
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h4 className="font-bold">Education & Wealth Corpus</h4>
              <p className="text-sm text-muted-foreground">Guaranteed milestone plans timed for higher studies, wedding corpus, and sovereign-backed endowment plans.</p>
            </div>
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
              <HeartHandshake className="w-8 h-8 text-primary" />
              <h4 className="font-bold">Servicing & Claim Settlement</h4>
              <p className="text-sm text-muted-foreground">Lapsed policy revival, nomination and address change, loan on policy, and 100% doorstep death/maturity claim assistance.</p>
            </div>
          </div>
        </div>
      </Modal>

      {/* Sovereign Guarantee Explainer Modal */}
      <Modal
        isOpen={showSovereignModal}
        onClose={() => setShowSovereignModal(false)}
        title="Section 37 of LIC Act, 1956 — Sovereign Guarantee"
        size="md"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3">
            <Landmark className="w-8 h-8 text-amber-500 shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-foreground text-sm">
                100% Capital & Bonus Protection by Central Government
              </h4>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Unlike private insurance entities subject to corporate bankruptcy laws, the Life Insurance Corporation of India operates under a statutory sovereign guarantee enacted by the Parliament of India.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-border/80 text-xs space-y-2 text-foreground/90 font-mono">
            <div className="text-primary font-bold text-[0.7rem] uppercase tracking-wider">
              Official Statutory Text:
            </div>
            <p className="italic text-muted-foreground leading-relaxed">
              "The sums assured by all policies issued by the Corporation including any bonuses declared in respect thereof and, subject to the provisions contained in section 14 the amounts of all bonuses declared by the Corporation in respect of policies issued by the Corporation shall be guaranteed as to payment in cash by the Central Government."
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-card border border-border/70 space-y-1">
              <span className="font-bold text-emerald-500 block">✓ Zero Credit Risk</span>
              <span className="text-muted-foreground text-[0.7rem]">Your deposited capital and promised payouts can never be forfeited.</span>
            </div>
            <div className="p-3 rounded-xl bg-card border border-border/70 space-y-1">
              <span className="font-bold text-blue-500 block">✓ 68+ Years Track Record</span>
              <span className="text-muted-foreground text-[0.7rem]">Unbroken legacy of settling claims with dignity since 1956.</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={advisorProfile.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss Sovereign Protected Plans with Narendra</span>
            </a>
          </div>
        </div>
      </Modal>

      {/* Down Navigation Arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Explore</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
