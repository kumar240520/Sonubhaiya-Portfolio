import { Trophy, ShieldCheck, Award, Megaphone } from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";
import Reveal from "../components/Reveal";

const dynamicItems = [
  {
    icon: <Trophy className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Exhibition Winner",
    title: "Udaan '26 Minor Project",
    description: "Secured First Position leading an engineering squad to design scalable web architectures under the Computer Society of India (CSI) national banner.",
    metric: "1st Place CSI"
  },
  {
    icon: <ShieldCheck className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "National Academic Credential",
    title: "NPTEL Database Management Systems",
    description: "Successfully certified in advanced Database Management Systems (DBMS), clearing the rigorous verification process with a final score of 64%.",
    metric: "Score: 64%"
  },
  {
    icon: <Award className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "National Innovation Challenge",
    title: "Smart India Hackathon",
    description: "Participated in SIH and led a six-member team in November 2025, building an industry-ready smart project focused on practical real-world deployment.",
    metric: "Team Lead | Nov 2025"
  },
  {
    icon: <Megaphone className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Business Strategy",
    title: "Digital & Affiliate Marketing Specialist",
    description: "Leveraging over 6 years of deep field experience analyzing micro-demographics, optimizing consumer acquisition metrics, and mapping strategic content funnels.",
    metric: "6+ Years Experience"
  },

];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 sm:py-32 relative overflow-hidden bg-secondary/30 dark:bg-black">
      {/* Background Ambience Layout */}
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Typography Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Credentials & Focus Areas
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Achievements &{" "}
            <span className="font-serif italic font-normal text-foreground">
              Certifications.
            </span>
          </h2>
          <p className="text-muted-foreground">
            A verified record of my industry credentials, strategic focus areas, and optimization skill sets.
          </p>
        </Reveal>

        <Reveal className="max-w-6xl mx-auto" delay={120} direction="scale">
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {dynamicItems.map((item) => (
              <SpotlightCard
                key={item.title}
                className="achievement-spotlight-card animated-card-border h-full min-h-0 p-3 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl dark:glow-border flex flex-col justify-between"
                spotlightColor="color-mix(in srgb, var(--color-primary) 22%, transparent)"
              >
                
                <div>
                  <div className="flex items-start justify-between gap-1.5 sm:gap-4 mb-3 sm:mb-6">
                    <span className="px-2 sm:px-4 py-0.5 sm:py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[0.56rem] sm:text-xs font-semibold uppercase tracking-normal sm:tracking-wider leading-tight line-clamp-2">
                      {item.tag}
                    </span>
                    <div className="p-1.5 sm:p-3 rounded-lg sm:rounded-2xl bg-primary/10 border border-primary/20 shrink-0">
                      {item.icon}
                    </div>
                  </div>

                  <h3 className="text-[0.82rem] sm:text-2xl md:text-3xl font-bold text-foreground mb-1.5 sm:mb-3 tracking-tight leading-snug line-clamp-2 sm:line-clamp-none">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-[0.68rem] sm:text-base leading-relaxed font-light line-clamp-2 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>

                {/* Footnote Metric Element Card Bar */}
                <div className="mt-3 sm:mt-8 pt-2.5 sm:pt-4 border-t border-border/70 flex flex-col gap-1 sm:gap-2 sm:flex-row sm:justify-between sm:items-center text-[0.54rem] sm:text-xs font-mono text-muted-foreground leading-tight">
                  <span className="hidden sm:inline tracking-widest uppercase">VERIFIED VERDICT</span>
                  <span className="sm:hidden tracking-widest uppercase">VERIFIED</span>
                  <span className="text-primary font-bold tracking-wide">{item.metric}</span>
                </div>

              </SpotlightCard>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
};
