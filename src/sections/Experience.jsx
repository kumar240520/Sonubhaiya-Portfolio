import { useEffect, useRef, useState } from "react";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import Reveal from "../components/Reveal";
import Modal from "../components/Modal";
import { Briefcase, Calendar, MapPin, CheckCircle2, ShieldCheck, Award, HeartHandshake, BookOpen } from "lucide-react";
import { advisorProfile } from "../data/insuranceData";

const experiences = [
  {
    period: "Present",
    role: "Senior Insurance Advisor & Portfolio Consultant",
    company: `${advisorProfile.branch}`,
    description:
      "Managing 500+ family portfolios, guiding over 180+ families and 250+ clients with tailored life protection, retirement pensions, and 100% claim settlement assistance.",
    details: "As Senior Life Insurance Consultant at Jaipur Town Branch (Code: 58D), I actively manage 500+ family portfolios and provide comprehensive financial planning across Odisha and India. My practice conducts free doorstep policy servicing camps for lapsed policy revival, KYC updates, and death/maturity claim facilitation.",
    responsibilities: [
      "Managing 500+ active family insurance portfolios across Odisha & pan-India.",
      "Conducted multiple free community policy servicing camps in Jajpur Town.",
      "Delivered 100% claim settlement assistance for maturity and death claim proceeds.",
      "Personalized Human Life Value (HLV) analysis and estate preservation guidance."
    ],
    technologies: ["Portfolio Management", "Claim Settlement", "Free Servicing Camps", "Jajpur Town", "Sovereign Security"],
  },
  {
    period: "2025 – 2026",
    role: "Excellence in Insurance Profession Certificate",
    company: "Certified under Mentorship of Punjab Singh (Senior Insurance Professional & Trainer)",
    description:
      "Awarded Certificate of Professional Excellence in insurance advisory, client need analysis, and trust-based relationship building.",
    details: "Completed intensive professional certification program demonstrating proven competency in ethical life insurance advisory, scientific human life value calculations, and long-term financial architecture under the mentorship of author & senior trainer Punjab Singh.",
    responsibilities: [
      "Certified in Ethical Insurance Advisory and consultative client need analysis.",
      "Mastery of multi-generational long-term family wealth & estate planning.",
      "Formulation of transparent, client-first policy recommendation models.",
      "Recognition for excellence and ethical growth in insurance practice."
    ],
    technologies: ["Ethical Advisory", "Need Analysis", "Punjab Singh Mentorship", "Professional Excellence"],
  },
  {
    period: "2024",
    role: "NRI Insurance Expertise & Business Excellency",
    company: "Institute of Marketing & Financial Training (imfT) & IIOE",
    description:
      "Specialized certification in structuring cross-border life insurance for Non-Resident Indians (NRIs), plus 3-session Business Excellency certification from IIOE.",
    details: "Completed 5 days intensive online training on NRI Insurance Expertise under Mr. Sanjay Gurnani (CEO, imfT), gaining expertise in foreign currency remittance compliance, NRI policy underwriting, and cross-border risk management.",
    responsibilities: [
      "Specialized in NRI insurance advisory and cross-border wealth solutions.",
      "Completed 3-session Business Excellency program at IIOE (March 2024).",
      "Composite Health Insurance authorization via Star Health (BO - Cuttack).",
      "Seamless paperless onboarding for Indian diaspora and global clients."
    ],
    technologies: ["NRI Insurance", "imfT Certified", "IIOE Business Excellency", "Composite Health"],
  },
  {
    period: "2023",
    role: "26 Weeks Insurance Expert Course & Team Felicitation",
    company: "Bima Gurukul (Sumit Srivastava) & LIC Divisional Team",
    description:
      "Completed prestigious 26-week academic course in Insurance Principles, and honored with 2nd Highest Number of Policies in the divisional team (March 2022 – Feb 2023).",
    details: "Earned Certificate of Recognition from Bima Gurukul under renowned financial mentor Sumit Srivastava for completing the honorary 26-week rigorous curriculum covering insurance law, mathematics, and product design.",
    responsibilities: [
      "Completed 26 weeks in-depth academic study of statutory insurance principles.",
      "Fecilitated for securing 2nd Highest number of policies in team (2022–2023).",
      "Structured milestone higher education portfolios for over 100 parents.",
      "Promoted consumer awareness regarding sovereign guarantees and policy revival."
    ],
    technologies: ["Bima Gurukul", "26-Week Expert", "Team Policy Award", "Academic Excellence"],
  },
  {
    period: "2022",
    role: "Online Advance Course (Excellency in Insurance Concepts)",
    company: "Indian Institute of Excellence & Consultancy Pvt. Ltd. (IIOE)",
    description:
      "Awarded Certificate of Excellence by IIOE leaders Deepak Joshi & Mukesh Joshi for mastering foundational and advanced insurance concepts.",
    details: "Completed advanced conceptual coursework in actuarial calculations, risk underwriting, and tailoring life coverage to family income replacement standards.",
    responsibilities: [
      "Completed IIOE advanced insurance concepts program (January 2022).",
      "Strengthened client-centric policy recommendation methodology.",
      "Initiated community financial literacy outreach across Jajpur region."
    ],
    technologies: ["IIOE Advance Course", "Insurance Concepts", "Risk Analysis", "Need Modeling"],
  },
];

const TimelineCard = ({ exp, idx, onOpen }) => {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        rootMargin: "-20% 0px -20% 0px",
        threshold: 0.2
      }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative grid md:grid-cols-2 gap-5 sm:gap-8 transition-[opacity,transform] duration-500 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Timeline Dot Indicator */}
      <div
        className={`absolute left-3 sm:left-4 md:left-1/2 top-0 w-3 h-3 sm:w-4 sm:h-4 rounded-full -translate-x-1/2 ring-[3px] sm:ring-4 ring-background z-10 transition-all duration-500 ${
          isVisible ? "bg-primary scale-125 shadow-[0_0_15px_rgba(32,178,166,1)]" : "bg-muted-foreground/30"
        }`}
      />

      {/* Card Wrapper */}
      <div className={`pl-8 sm:pl-10 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
        <BentoCard
          className="experience-bento-card animated-card-border p-4 sm:p-6 rounded-2xl transition-all duration-500 cursor-pointer"
          enableStars={false}
          enableBorderGlow={true}
          enableTilt={false}
          enableMagnetism={false}
          clickEffect={true}
          particleCount={0}
          onClick={() => onOpen(exp)}
        >
          <span className="text-xs sm:text-sm text-primary font-bold">{exp.period}</span>
          <h3 className="text-base sm:text-xl font-bold mt-1.5 sm:mt-2 leading-snug text-foreground">{exp.role}</h3>
          <p className="text-muted-foreground text-xs sm:text-sm font-medium">{exp.company}</p>
          <p className="text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4 leading-relaxed line-clamp-3 sm:line-clamp-none">
            {exp.description}
          </p>
          <div className={`flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4 ${idx % 2 === 0 ? "md:justify-end" : ""}`}>
            {exp.technologies.map((tech, techIdx) => (
              <span key={techIdx} className="px-2.5 sm:px-3 py-1 bg-surface text-[0.65rem] sm:text-xs rounded-full text-muted-foreground border border-border/30">
                {tech}
              </span>
            ))}
          </div>
        </BentoCard>
      </div>
    </div>
  );
};

export const Experience = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const [activeExp, setActiveExp] = useState(null);

  useEffect(() => {
    let frameId;
    const updateLine = () => {
      if (!containerRef.current || !lineRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const elementTop = rect.top;
      const elementHeight = rect.height;

      const startThreshold = windowHeight * 0.65;
      const progress = (startThreshold - elementTop) / (elementHeight - windowHeight * 0.2);

      const clampedProgress = Math.min(Math.max(progress, 0), 1);
      lineRef.current.style.transform = `scaleY(${clampedProgress})`;
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        updateLine();
      });
    };

    if (window.lenis) {
      window.lenis.on("scroll", handleScroll);
    } else {
      window.addEventListener("scroll", handleScroll, { passive: true });
    }
    updateLine();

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
    <section id="experience" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header Block */}
        <Reveal className="max-w-3xl mb-14 sm:mb-24" direction="left">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Professional Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Experience that <span className="font-serif italic font-normal text-foreground">protects futures.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            A verified timeline of specialized education, recognitions, and dedicated service with Life Insurance Corporation of India (LIC), safeguarding hundreds of families across Odisha and pan-India.
          </p>
        </Reveal>

        {/* Dynamic Interactive Timeline */}
        <div ref={containerRef} className="relative min-h-[400px]">
          {/* Background Tracking Route Line */}
          <div className="absolute left-3 sm:left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-muted-foreground/10 md:-translate-x-1/2" />

          {/* Active Revealing Laser Line Indicator */}
          <div
            ref={lineRef}
            style={{ transformOrigin: "top", transform: "scaleY(0)", willChange: "transform" }}
            className="absolute left-3 sm:left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/80 to-highlight md:-translate-x-1/2 shadow-[0_0_15px_rgba(32,178,166,0.6)] transition-transform duration-150 ease-out"
          />

          {/* Cards Stack Mapping */}
          <BentoGrid
            className="experience-bento-timeline space-y-12 sm:space-y-20"
            enableSpotlight={true}
            spotlightRadius={360}
            glowColor="32, 178, 166"
          >
            {experiences.map((exp, idx) => (
              <TimelineCard
                key={idx}
                exp={exp}
                idx={idx}
                onOpen={setActiveExp}
              />
            ))}
          </BentoGrid>
        </div>
      </div>

      <Modal
        isOpen={!!activeExp}
        onClose={() => setActiveExp(null)}
        title={activeExp?.role}
      >
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-6 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-foreground">{activeExp?.role}</h3>
              <p className="text-primary font-semibold flex items-center gap-2">
                {activeExp?.company}
              </p>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> {activeExp?.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> Jaipur, Odisha & Pan-India Service
                </span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-foreground">Role & Overview</h4>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                  {activeExp?.details}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold text-foreground">Key Service Highlights</h4>
                <div className="grid gap-3">
                  {activeExp?.responsibilities.map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl glass-strong border border-border/50">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <p className="text-muted-foreground text-sm sm:text-base">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-foreground">Domain Competencies</h4>
                <div className="flex flex-wrap gap-2">
                  {activeExp?.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1.5 bg-surface rounded-lg border border-border text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-secondary/20 border border-secondary/20 space-y-4">
                <h4 className="font-bold text-foreground uppercase tracking-wider text-sm">Advisory Metrics</h4>
                <div className="space-y-3">
                  {[
                    { name: 'Claim Assistance Rate', score: '100%' },
                    { name: 'Policy Persistency', score: '96%' },
                    { name: 'Client Satisfaction', score: '99%' },
                    { name: 'Doorstep Servicing', score: 'Active' }
                  ].map(skill => (
                    <div key={skill.name} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{skill.name}</span>
                      <span className="text-primary font-bold">{skill.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  );
};

export default Experience;
