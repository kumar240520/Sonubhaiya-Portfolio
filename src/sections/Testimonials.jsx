import { Trophy, ShieldCheck, Award, FileCheck, Star, Users, Sparkles, Code2, GraduationCap } from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";
import Reveal from "../components/Reveal";
import { useState } from "react";
import Modal from "../components/Modal";

const dynamicItems = [
  {
    icon: <Trophy className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Exhibition Winner",
    title: "1st Position — Udaan '26 Exhibition",
    description: "Secured First Position in Udaan '26 Minor Project Exhibition for engineering EDUSURE, a scalable academic collaboration platform.",
    metric: "1st Place Winner",
    details: "Udaan '26 was a minor project exhibition where we presented EDUSURE. Evaluated on innovation, technical execution, and real-world utility, our project won 1st place among top engineering entries.",
    points: [
      "Secured 1st Position in Udaan '26 Minor Project Exhibition.",
      "Engineered resource approval workflows supporting 100+ active users.",
      "Built a coin-based reward system reaching 200+ downloads.",
      "Awarded for exceptional system architecture and user experience."
    ]
  },
  {
    icon: <Sparkles className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Global AI Finale",
    title: "Certificate of Excellence — IKIGAI 2026",
    description: "Honored with Certificate of Excellence at IKIGAI 2026 (Intelligent Knowledge Integration for Global AI Innovation Finale).",
    metric: "Global AI Finale",
    details: "Recognized at IKIGAI 2026 for intelligent knowledge integration and innovative AI application design in the global finale event.",
    points: [
      "Certificate of Excellence at IKIGAI 2026 Global AI Innovation Finale.",
      "Demonstrated intelligent knowledge integration systems.",
      "Built AI-powered solution prototypes evaluated by global jury members.",
      "Recognized for AI engineering and architectural design excellence."
    ]
  },
  {
    icon: <ShieldCheck className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "IIT Kharagpur Credential",
    title: "Elite DBMS Certification — NPTEL 2026",
    description: "Earned Elite Certification in Database Management Systems from NPTEL (IIT Kharagpur) with a verified score of 64%.",
    metric: "Score: 64% Elite",
    details: "12-week rigorous course by IIT Kharagpur covering relational algebra, SQL optimization, transaction processing, indexing, and concurrency control.",
    points: [
      "Earned Elite Certification credential from NPTEL (IIT Kharagpur).",
      "Achieved verified final score of 64% in advanced DBMS.",
      "Mastered SQL query optimization, indexing, and relational schemas.",
      "Verified by Ministry of Education, India."
    ]
  },
  {
    icon: <Code2 className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Problem Solving",
    title: "150+ DSA Problems — LeetCode",
    description: "Solved 150+ Data Structures & Algorithms problems across 10+ core algorithmic patterns on LeetCode.",
    metric: "150+ Solved",
    details: "Continuous practice in data structures and algorithmic patterns including Arrays, Two Pointers, Sliding Window, Dynamic Programming, Graphs, and Trees.",
    points: [
      "Solved 150+ algorithmic problems on LeetCode.",
      "Covered 10+ core algorithmic problem-solving patterns.",
      "Strong foundation in time and space complexity optimizations.",
      "Applied algorithmic techniques to real-world software features."
    ]
  },
  {
    icon: <GraduationCap className="w-4 h-4 sm:w-8 sm:h-8 text-primary" />,
    tag: "Industry Certifications",
    title: "Full Stack (Internshala) & SQL (IBM)",
    description: "Certified in Full Stack Web Development by Internshala (2025) and SQL & Relational Databases by IBM (2025).",
    metric: "IBM & Internshala",
    details: "Verified industrial certifications covering end-to-end full-stack web applications, database schema design, and enterprise SQL query optimization.",
    points: [
      "Full Stack Web Development Certification — Internshala (2025).",
      "SQL and Relational Databases Certification — IBM (2025).",
      "Hands-on expertise in MERN stack development and REST APIs.",
      "Validated relational database modeling and management techniques."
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

        <Reveal direction="up" className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {dynamicItems.map((item, idx) => (
              <div key={item.title} className="h-full">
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
              </div>
            ))}
          </div>
        </Reveal>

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
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  );
};
