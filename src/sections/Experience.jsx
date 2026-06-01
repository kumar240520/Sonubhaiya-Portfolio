import { useEffect, useRef, useState } from "react";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import Reveal from "../components/Reveal";

const experiences = [
  {
    period: "2026 - Present",
    role: "Exhibition Champion & Full Stack Developer",
    company: "Udaan '26 Exhibition Winner",
    description:
      "Secured 1st Position in the Udaan '26 Minor Project Exhibition. Engineered EDUSURE, an academic collaboration and resource-sharing platform that onboarded 88+ users and achieved 100+ downloads using Supabase authentication.",
    technologies: ["React", "Supabase", "Node", "Tailwind CSS", "REST APIs"],
  },
  {
    period: "May 2025 - Aug 2025",
    role: "Web Developer Intern",
    company: "Internshala",
    description:
      "Developed backend features using Node.js for a hostel-search platform. Designed and optimized REST APIs handling 50+ daily requests, improving response times by 30%.",
    technologies: ["Node.js", "Express.js", "REST APIs", "Postman", "Git"],
  },
  {
    period: "2024 - 2025",
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    description:
      "Delivered custom full-stack web applications for small businesses. Engineered end-to-end features, managed relational/non-relational schemas, and handled cloud deployment architectures.",
    technologies: ["JavaScript", "TypeScript", "React.js", "MongoDB", "Tailwind CSS"],
  },
  {
    period: "2023 - 2024",
    role: "B.Tech Student (Computer Science & IT)",
    company: "IPS Academy, Indore",
    description:
      "Commenced formal engineering studies focusing on computer science, advanced data structures, and relational database systems while maintaining a 9.35 CGPA.",
    technologies: ["JavaScript", "Python", "SQL", "HTML", "Bootstrap"],
  },
];

// Helper Component for Scroll-Revealed Cards
const TimelineCard = ({ exp, idx, activeDots, setActiveDots }) => {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Turn on the timeline dot light when the card enters view
          setActiveDots((prev) => [...new Set([...prev, idx])]);
        }
      },
      { 
        rootMargin: "-20% 0px -20% 0px", // Triggers when item reaches the middle container window
        threshold: 0.2 
      }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [idx, setActiveDots]);

  return (
    <div
      ref={cardRef}
      className={`relative grid md:grid-cols-2 gap-5 sm:gap-8 transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      }`}
    >
      {/* Timeline Dot Indicator */}
      <div 
        className={`absolute left-0 md:left-1/2 top-0 w-3 h-3 sm:w-4 sm:h-4 rounded-full -translate-x-1/2 ring-[3px] sm:ring-4 ring-background z-10 transition-all duration-500 ${
          activeDots.includes(idx) ? "bg-primary scale-125 shadow-[0_0_15px_rgba(32,178,166,1)]" : "bg-muted-foreground/30"
        }`}
      />

      {/* Card Wrapper placement configuration */}
      <div className={`pl-6 sm:pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
        <BentoCard
          className="experience-bento-card animated-card-border p-4 sm:p-6 rounded-2xl transition-all duration-500"
          enableStars={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={false}
          clickEffect={true}
          particleCount={4}
        >
          <span className="text-xs sm:text-sm text-primary font-medium">{exp.period}</span>
          <h3 className="text-base sm:text-xl font-semibold mt-1.5 sm:mt-2 leading-snug">{exp.role}</h3>
          <p className="text-muted-foreground text-xs sm:text-sm font-medium">{exp.company}</p>
          <p className="text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4 leading-relaxed line-clamp-3 sm:line-clamp-none">{exp.description}</p>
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
  const [lineHeight, setLineHeight] = useState(0);
  const [activeDots, setActiveDots] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate container path progress based on scroll window entry points
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // Start line growth when container hits middle of screen, complete line growth at the bottom
      const startThreshold = windowHeight * 0.6;
      const progress = (startThreshold - elementTop) / (elementHeight - windowHeight * 0.2);
      
      // Clamp values cleanly between 0% and 100%
      const clampedProgress = Math.min(Math.max(progress * 100, 0), 100);
      setLineHeight(clampedProgress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial run configuration check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="experience" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header Block */}
        <Reveal className="max-w-3xl mb-14 sm:mb-24" direction="left">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Experience that <span className="font-serif italic font-normal text-foreground">speaks volumes.</span>
          </h2>
          <p className="text-muted-foreground">
            A timeline of my professional growth, from an ambitious computer science student to an award-winning full stack engineer building optimized, real-world systems.
          </p>
        </Reveal>

        {/* Dynamic Interactive Timeline */}
        <div ref={containerRef} className="relative min-h-[400px]">
          
          {/* Background Tracking Route Line Container */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-muted-foreground/10 md:-translate-x-1/2" />
          
          {/* Active Revealing Laser Line Indicator */}
          <div 
            style={{ height: `${lineHeight}%` }}
            className="absolute left-0 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-primary via-primary/80 to-highlight md:-translate-x-1/2 shadow-[0_0_15px_rgba(32,178,166,0.6)] transition-all duration-300 ease-out"
          />

          {/* Cards Stack Mapping wrapper */}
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
                activeDots={activeDots}
                setActiveDots={setActiveDots}
              />
            ))}
          </BentoGrid>

        </div>
      </div>
    </section>
  );
};
