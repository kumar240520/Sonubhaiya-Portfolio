import Reveal from "../components/Reveal";
import { trustStats } from "../data/insuranceData";
import { Award, Users, ShieldCheck, HeartHandshake, FileText, CheckCircle2 } from "lucide-react";

const statThemes = [
  {
    icon: <Award className="w-5 h-5 text-blue-500" />,
    badgeClass: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    hoverBorder: "hover:border-blue-500/50 hover:shadow-blue-500/10",
    gradient: "from-blue-500/5 via-surface to-background",
  },
  {
    icon: <Users className="w-5 h-5 text-emerald-500" />,
    badgeClass: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    gradient: "from-emerald-500/5 via-surface to-background",
  },
  {
    icon: <CheckCircle2 className="w-5 h-5 text-purple-500" />,
    badgeClass: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    hoverBorder: "hover:border-purple-500/50 hover:shadow-purple-500/10",
    gradient: "from-purple-500/5 via-surface to-background",
  },
  {
    icon: <FileText className="w-5 h-5 text-amber-500" />,
    badgeClass: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    hoverBorder: "hover:border-amber-500/50 hover:shadow-amber-500/10",
    gradient: "from-amber-500/5 via-surface to-background",
  },
  {
    icon: <HeartHandshake className="w-5 h-5 text-rose-500" />,
    badgeClass: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    hoverBorder: "hover:border-rose-500/50 hover:shadow-rose-500/10",
    gradient: "from-rose-500/5 via-surface to-background",
  },
];

export const TrustStats = () => {
  return (
    <section className="py-12 sm:py-16 relative overflow-hidden border-y border-border/50 bg-secondary/15 dark:bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <Reveal direction="up">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {trustStats.map((stat, idx) => {
              const theme = statThemes[idx % statThemes.length];
              return (
                <div
                  key={idx}
                  className={`group p-4 sm:p-5 rounded-2xl glass border border-border/70 transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between ${theme.hoverBorder}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`p-2 rounded-xl border shrink-0 transition-colors ${theme.badgeClass}`}>
                      {theme.icon}
                    </span>
                    <span className={`text-[0.65rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${theme.badgeClass}`}>
                      {stat.suffix}
                    </span>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground tracking-tight font-mono group-hover:scale-105 transition-transform duration-300 origin-left">
                      {stat.value}
                    </div>
                    <div className="font-bold text-xs sm:text-sm text-foreground mt-1 leading-snug">
                      {stat.label}
                    </div>
                    <p className="text-[0.72rem] text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">
                      {stat.description}
                    </p>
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

export default TrustStats;
