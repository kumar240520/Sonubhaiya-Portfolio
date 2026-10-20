import Reveal from "../components/Reveal";
import {
  ShieldAlert,
  GraduationCap,
  Coins,
  Armchair,
  FileSearch,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  TrendingUp,
  Calculator
} from "lucide-react";
import { planningGoals, insuranceCategories, advisorProfile } from "../data/insuranceData";

const goalIcons = {
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-blue-500" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-emerald-500" />,
  Coins: <Coins className="w-6 h-6 text-amber-500" />,
  Armchair: <Armchair className="w-6 h-6 text-purple-500" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-rose-500" />,
  FileSearch: <FileSearch className="w-6 h-6 text-cyan-500" />,
  HelpCircle: <HelpCircle className="w-6 h-6 text-primary" />,
};

const goalColorThemes = {
  "protect-family": {
    badge: "bg-blue-500/10 text-blue-500 border-blue-500/25",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    borderHover: "hover:border-blue-500/50 hover:shadow-blue-500/10",
    textColor: "text-blue-500",
  },
  "child-future": {
    badge: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    borderHover: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    textColor: "text-emerald-500",
  },
  "build-savings": {
    badge: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    borderHover: "hover:border-amber-500/50 hover:shadow-amber-500/10",
    textColor: "text-amber-500",
  },
  "secure-retirement": {
    badge: "bg-purple-500/10 text-purple-500 border-purple-500/25",
    iconBg: "bg-purple-500/10 border-purple-500/20",
    borderHover: "hover:border-purple-500/50 hover:shadow-purple-500/10",
    textColor: "text-purple-500",
  },
  "couple-planning": {
    badge: "bg-rose-500/10 text-rose-500 border-rose-500/25",
    iconBg: "bg-rose-500/10 border-rose-500/20",
    borderHover: "hover:border-rose-500/50 hover:shadow-rose-500/10",
    textColor: "text-rose-500",
  },
  "policy-servicing": {
    badge: "bg-cyan-500/10 text-cyan-500 border-cyan-500/25",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    borderHover: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    textColor: "text-cyan-500",
  },
};

const categoryThemes = {
  "term-protection": {
    badge: "bg-blue-500/10 text-blue-500 border-blue-500/25",
    borderHover: "hover:border-blue-500/40 hover:shadow-blue-500/10",
    textColor: "text-blue-500",
    accentBg: "from-blue-500/5 via-surface to-background",
  },
  "child-education": {
    badge: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
    borderHover: "hover:border-emerald-500/40 hover:shadow-emerald-500/10",
    textColor: "text-emerald-500",
    accentBg: "from-emerald-500/5 via-surface to-background",
  },
  "guaranteed-savings": {
    badge: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    borderHover: "hover:border-amber-500/40 hover:shadow-amber-500/10",
    textColor: "text-amber-500",
    accentBg: "from-amber-500/5 via-surface to-background",
  },
  "couple-family": {
    badge: "bg-rose-500/10 text-rose-500 border-rose-500/25",
    borderHover: "hover:border-rose-500/40 hover:shadow-rose-500/10",
    textColor: "text-rose-500",
    accentBg: "from-rose-500/5 via-surface to-background",
  },
  "pension-retirement": {
    badge: "bg-purple-500/10 text-purple-500 border-purple-500/25",
    borderHover: "hover:border-purple-500/40 hover:shadow-purple-500/10",
    textColor: "text-purple-500",
    accentBg: "from-purple-500/5 via-surface to-background",
  },
  "investment-protection": {
    badge: "bg-indigo-500/10 text-indigo-500 border-indigo-500/25",
    borderHover: "hover:border-indigo-500/40 hover:shadow-indigo-500/10",
    textColor: "text-indigo-500",
    accentBg: "from-indigo-500/5 via-surface to-background",
  },
};

export const PlanCategories = () => {
  const handleSelectGoal = (goal) => {
    if (window.lenis) {
      window.lenis.scrollTo("#contact", { offset: -60, duration: 1.1 });
    } else {
      const contactSection = document.querySelector("#contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
    const selectElement = document.querySelector("#interest-select");
    if (selectElement) {
      selectElement.value = goal.targetValue;
    }
  };

  return (
    <section id="plans" className="py-24 sm:py-32 relative overflow-hidden bg-secondary/20 dark:bg-card/20">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Sub-section 1: What Are You Planning For? */}
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-secondary-foreground text-sm font-bold tracking-wider uppercase px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20">
            Goal-Oriented Discovery
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4 text-secondary-foreground">
            What are you <span className="font-serif italic font-normal text-foreground bg-gradient-to-r from-blue-500 via-emerald-400 to-indigo-500 bg-clip-text text-transparent">planning for?</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Select your family's primary milestone below. Click any goal to pre-select it for personalized advisory.
          </p>
        </Reveal>

        <Reveal direction="up" className="max-w-6xl mx-auto mb-24">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {planningGoals.map((goal) => {
              const theme = goalColorThemes[goal.id] || goalColorThemes["protect-family"];
              return (
                <div
                  key={goal.id}
                  onClick={() => handleSelectGoal(goal)}
                  className={`group p-6 sm:p-7 rounded-2xl glass border border-border/70 transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between ${theme.borderHover}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-2xl border transition-colors ${theme.iconBg}`}>
                        {goalIcons[goal.icon] || <ShieldCheck className="w-6 h-6 text-primary" />}
                      </div>
                      <span className={`text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${theme.badge}`}>
                        {goal.subtitle}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {goal.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                      {goal.description}
                    </p>
                  </div>

                  <div className={`pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold ${theme.textColor}`}>
                    <span>{goal.recommended}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Sub-section 2: LIC Plan Categories */}
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-secondary-foreground text-sm font-bold tracking-wider uppercase px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
            Official Product Categories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4 text-secondary-foreground">
            Insurance Plan <span className="font-serif italic font-normal text-foreground bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 bg-clip-text text-transparent">Categories.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            All plans are officially underwritten by Life Insurance Corporation of India with Government Sovereign Guarantee under Section 37 of the LIC Act.
          </p>
        </Reveal>

        <Reveal direction="up" className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {insuranceCategories.map((cat) => {
              const theme = categoryThemes[cat.id] || categoryThemes["term-protection"];
              return (
                <div
                  key={cat.id}
                  className={`p-6 sm:p-7 rounded-2xl glass-strong border border-border/80 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 ${theme.borderHover}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${theme.badge}`}>
                        {cat.tag}
                      </span>
                      <ShieldCheck className={`w-4 h-4 ${theme.textColor}`} />
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                      {cat.description}
                    </p>

                    <div className="mb-5">
                      <span className="text-[0.68rem] uppercase tracking-wider font-bold text-foreground/80 block mb-2">
                        Official Representative Plans:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.keyPlans.map((plan, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg bg-surface border border-border/60 text-[0.7rem] font-semibold text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {plan}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <p className="text-[0.7rem] text-muted-foreground mb-3">
                      <strong className="text-foreground">Suitability:</strong> {cat.suitability}
                    </p>
                    <div className="flex items-center justify-between">
                      <a
                        href="#calculator"
                        className={`inline-flex items-center gap-1.5 text-xs font-bold ${theme.textColor} hover:underline`}
                      >
                        <Calculator className="w-3.5 h-3.5" />
                        <span>Estimate in Calculator</span>
                      </a>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors"
                      >
                        <span>Discuss &rarr;</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default PlanCategories;
