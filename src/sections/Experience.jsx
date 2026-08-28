import { useEffect, useRef, useState } from "react";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import Reveal from "../components/Reveal";
import Modal from "../components/Modal";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    period: "Apr 2026 – May 2026",
    role: "Full Stack Web Developer Intern",
    company: "Aelyx Pvt. Ltd. • Indore, MP",
    description:
      "Developed 5+ CRM modules for lead management and user workflows using the MERN stack. Implemented JWT role-based authentication and optimized queries, improving data load speed by 40%.",
    details: "During my internship at Aelyx Pvt. Ltd., I took ownership of designing and implementing custom CRM features. I focused on building scalable MERN stack components, tightening application security with role-based access control, and optimizing data retrieval speeds for internal workflows.",
    responsibilities: [
      "Developed 5+ CRM modules for lead management and user workflows using the MERN stack.",
      "Implemented JWT role-based authentication for fine-grained user permissions.",
      "Optimized database queries and indexes, improving data load speed by 40%.",
      "Collaborated with backend engineers to establish robust REST API endpoints."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    period: "May 2025 – Aug 2025",
    role: "Web Developer Intern",
    company: "Internshala • Remote",
    description:
      "Developed backend features using Node.js for a hostel-search platform. Designed REST APIs handling 50+ daily requests, reducing response time by 30%.",
    details: "At Internshala, I contributed to the backend ecosystem of a hostel search engine. My key focus areas were building reliable RESTful services, streamlining API data structures, and enhancing system responsiveness under daily request traffic.",
    responsibilities: [
      "Developed backend features using Node.js for a hostel-search platform.",
      "Designed and optimized REST APIs handling 50+ daily requests.",
      "Reduced API response time by 30% through query refactoring and efficient data handling.",
      "Participated in agile sprints, daily standups, and API integration testing."
    ],
    technologies: ["Node.js", "Express.js", "REST APIs", "Postman", "Git"],
  },
  {
    period: "2026",
    role: "Exhibition Champion & Full Stack Developer",
    company: "Udaan '26 Exhibition Winner • EDUSURE",
    description:
      "Secured 1st Position in Udaan '26 Minor Project Exhibition. Engineered EDUSURE, an academic collaboration platform supporting 100+ users and 200+ downloads.",
    details: "As lead developer of EDUSURE, I designed and deployed a full-stack resource management system. The platform features Supabase authentication, resource approval workflows, and a coin-based reward mechanism.",
    responsibilities: [
      "Secured 1st Position in the Udaan '26 Minor Project Exhibition.",
      "Built resource approval workflows supporting 100+ active users.",
      "Implemented coin-based incentive system for a platform reaching 200+ downloads.",
      "Integrated Supabase real-time database and secure file sharing."
    ],
    technologies: ["React.js", "Supabase", "Node.js", "Tailwind CSS", "REST APIs"],
  },
  {
    period: "2023 – Present",
    role: "Bachelor's in Computer Science & IT (CGPA: 9.26 / 10)",
    company: "IPS Academy • Indore, MP",
    description:
      "Formal engineering degree focusing on core Computer Science, Data Structures & Algorithms, and Database Management Systems.",
    details: "Maintaining a stellar 9.26 / 10 CGPA while mastering foundational computer science principles. Solved 150+ DSA problems on LeetCode, earned NPTEL Elite DBMS Certification, and completed IBM and Internshala professional credentials.",
    responsibilities: [
      "Maintained a high cumulative CGPA of 9.26 / 10.",
      "Solved 150+ DSA problems across 10+ algorithmic patterns on LeetCode.",
      "Cleared NPTEL DBMS Elite Certification (IIT Kharagpur) with 64% score.",
      "Earned certifications in Full Stack Web Development (Internshala 2025) & SQL/Relational Databases (IBM 2025)."
    ],
    technologies: ["JavaScript", "Python", "SQL", "PostgreSQL", "MongoDB", "DSA"],
  },
];

// Helper Component for Scroll-Revealed Cards
// Helper Component for Scroll-Revealed Cards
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
      className={`relative grid md:grid-cols-2 gap-5 sm:gap-8 transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
    >
      {/* Timeline Dot Indicator */}
      <div
        className={`absolute left-0 md:left-1/2 top-0 w-3 h-3 sm:w-4 sm:h-4 rounded-full -translate-x-1/2 ring-[3px] sm:ring-4 ring-background z-10 transition-all duration-500 ${isVisible ? "bg-primary scale-125 shadow-[0_0_15px_rgba(32,178,166,1)]" : "bg-muted-foreground/30"
          }`}
      />

      {/* Card Wrapper placement configuration */}
      <div className={`pl-6 sm:pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
        <BentoCard
          className="experience-bento-card animated-card-border p-4 sm:p-6 rounded-2xl transition-all duration-500"
          enableStars={false}
          enableBorderGlow={true}
          enableTilt={false}
          enableMagnetism={false}
          clickEffect={true}
          particleCount={0}
          onClick={() => onOpen(exp)}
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
  const lineRef = useRef(null);
  const [activeExp, setActiveExp] = useState(null);

  useEffect(() => {
    let frameId;
    const handleScroll = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        if (!containerRef.current || !lineRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const elementTop = rect.top;
        const elementHeight = rect.height;

        const startThreshold = windowHeight * 0.6;
        const progress = (startThreshold - elementTop) / (elementHeight - windowHeight * 0.2);

        const clampedProgress = Math.min(Math.max(progress * 100, 0), 100);
        lineRef.current.style.height = `${clampedProgress}%`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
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
            ref={lineRef}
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
              <Briefcase className="w-8 h-8" />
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
                  <MapPin className="w-4 h-4" /> Indore, MP (Remote/Hybrid)
                </span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-foreground">Overview</h4>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {activeExp?.details}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold text-foreground">Key Responsibilities & Achievements</h4>
                <div className="grid gap-4">
                  {activeExp?.responsibilities.map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl glass-strong border border-border/50">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <p className="text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-foreground">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {activeExp?.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1.5 bg-surface rounded-lg border border-border text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-secondary/20 border border-secondary/20 space-y-4">
                <h4 className="font-bold text-foreground uppercase tracking-wider text-sm">Skills Verified</h4>
                <div className="space-y-3">
                  {[
                    { name: 'Team Collaboration', score: '90%' },
                    { name: 'Scalability', score: '88%' },
                    { name: 'Problem Solving', score: '92%' },
                    { name: 'innovative', score: '82%' }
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
