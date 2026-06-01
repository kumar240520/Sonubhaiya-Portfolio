import { Trophy, ShieldCheck, Award, Megaphone, FileCheck, Star, Users, ExternalLink } from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";
import Reveal from "../components/Reveal";
import { useState } from "react";
import Modal from "../components/Modal";

const dynamicItems = [
  {
    icon: <Trophy className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Exhibition Winner",
    title: "Udaan '26 Minor Project",
    description: "Secured First Position leading an engineering squad to design scalable web architectures under the Computer Society of India (CSI) national banner.",
    metric: "1st Place CSI",
    details: "Udaan '26 was a premier minor project exhibition where we presented EDUSURE. Our project was evaluated on innovation, technical complexity, and real-world applicability. Winning 1st place among dozens of high-quality entries was a defining moment for our team.",
    points: [
      "Led a team of 4 to build a production-ready academic platform.",
      "Presented to a panel of industry experts and academic veterans.",
      "Demonstrated real-time data handling and secure file management.",
      "Awarded for Best UI/UX and System Architecture."
    ]
  },
  {
    icon: <ShieldCheck className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "National Academic Credential",
    title: "NPTEL Database Management Systems",
    description: "Successfully certified in advanced Database Management Systems (DBMS), clearing the rigorous verification process with a final score of 64%.",
    metric: "Score: 64%",
    details: "The NPTEL certification in DBMS is a rigorous 12-week course provided by IIT Madras. It covers relational algebra, SQL optimization, transaction management, and concurrency control. Achieving a 64% score reflects a strong grasp of both theoretical and practical database concepts.",
    points: [
      "Completed 12 weeks of advanced relational database coursework.",
      "Mastered complex SQL queries and normalization techniques.",
      "Learned industrial-standard transaction and recovery protocols.",
      "Verified credential by the Ministry of Education, India."
    ]
  },
  {
    icon: <Award className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "National Innovation Challenge",
    title: "Smart India Hackathon",
    description: "Participated in SIH and led a six-member team in November 2025, building an industry-ready smart project focused on practical real-world deployment.",
    metric: "Team Lead | Nov 2025",
    details: "Smart India Hackathon is a nationwide initiative to provide students with a platform to solve pressing problems. As a team lead, I coordinated a 36-hour non-stop development cycle, transforming a problem statement into a functional prototype with clear business value.",
    points: [
      "Orchestrated a 36-hour development sprint with 6 team members.",
      "Engineered a scalable solution for government-scale problem statements.",
      "Managed version control and integration of diverse tech stacks.",
      "Pitched the solution to national-level jury members."
    ]
  },
  {
    icon: <Megaphone className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Business Strategy",
    title: "Digital & Affiliate Marketing Specialist",
    description: "Leveraging over 6 years of deep field experience analyzing micro-demographics, optimizing consumer acquisition metrics, and mapping strategic content funnels.",
    metric: "6+ Years Experience",
    details: "Beyond technical engineering, I have a long-standing background in digital strategy. I specialize in consumer behavior analysis and conversion rate optimization (CRO). This dual expertise in engineering and marketing allows me to build products that are not just technically sound but also commercially viable.",
    points: [
      "Managed large-scale affiliate campaigns across diverse niches.",
      "Optimized content funnels resulting in a 25% increase in conversion.",
      "Conducted deep data analysis on micro-demographics for targeted growth.",
      "Mapped strategic content architectures for long-term user retention."
    ]
  },

];

export const Achievements = () => {
  const [activeItem, setActiveItem] = useState(null);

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

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {dynamicItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 150} direction="up" className="h-full">
                <SpotlightCard
                  className="achievement-spotlight-card animated-card-border h-full min-h-0 p-3 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl dark:glow-border flex flex-col justify-between"
                  spotlightColor="color-mix(in srgb, var(--color-primary) 22%, transparent)"
                  onClick={() => setActiveItem(item)}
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
              </Reveal>
            ))}
          </div>
        </div>

      </div>

      <Modal
        isOpen={!!activeItem}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title}
      >
        <div className="space-y-8">
          <div className="flex items-center gap-6 p-6 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              {activeItem?.icon}
            </div>
            <div className="space-y-1">
              <span className="text-sm text-primary font-bold uppercase tracking-wider">{activeItem?.tag}</span>
              <h3 className="text-2xl font-bold text-foreground">{activeItem?.title}</h3>
              <p className="text-muted-foreground flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-green-500" /> {activeItem?.metric}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="space-y-4">
                <h4 className="text-xl font-bold flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  Impact & Recognition
                </h4>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {activeItem?.details}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Key Takeaways
                </h4>
                <div className="grid gap-3">
                  {activeItem?.points.map((point, i) => (
                    <div key={i} className="flex gap-3 p-4 rounded-xl glass-strong border border-border/50">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <p className="text-muted-foreground">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-secondary/20 border border-secondary/20 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Credential Status</p>
                  <div className="flex items-center gap-2 text-green-500 font-bold">
                    <ShieldCheck className="w-5 h-5" />
                    Verified & Active
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Issuer Authority</p>
                  <p className="font-semibold text-foreground">National Level (CSI/NPTEL/SIH)</p>
                </div>

                <div className="pt-4 border-t border-border">
                  <button className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-white hover:bg-primary/90 transition-all font-semibold">
                    View Certificate <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  );
};
