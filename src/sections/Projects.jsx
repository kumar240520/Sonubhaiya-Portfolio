import { ArrowUpRight, Github, ExternalLink, Sparkles, Layers, Code } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import TextType from "../components/TextType.jsx";
import { profile, projectLinks } from "../data/profile";
import Reveal from "../components/Reveal";
import { useState } from "react";
import Modal from "../components/Modal";

const projects = [
  {
    title: "ECOSENSE",
    description:
      "AI-Powered Institutional Decarbonization Platform. Built a full-stack carbon tracking platform covering 3 GHG scopes and 6 emission categories. Engineered a deterministic GHG engine using 6 weighted metrics to generate explainable 0–100 scores.",
    details: "ECOSENSE is an institutional decarbonization platform designed to quantify and reduce carbon footprints across complex organizations. It covers Scope 1, 2, and 3 GHG emissions across 6 major categories. The deterministic calculation engine evaluates organizational data through 6 weighted metrics to deliver explainable 0–100 sustainability scores.",
    features: [
      "3 GHG Scopes Carbon Tracking",
      "6 Emission Categories Mapping",
      "Deterministic GHG Calculation Engine",
      "6 Weighted Sustainability Metrics",
      "Explainable 0–100 Scoring Dashboard"
    ],
    image: "/projects/project4.png",
    tags: ["React", "Node.js", "Express", "Supabase"],
    link: projectLinks.ecosense.live,
    github: projectLinks.ecosense.github,
  },
  {
    title: "EDUSURE",
    description:
      "Student Resource & Collaboration Platform. Implemented resource approval workflows supporting 100+ users across the platform. Built a coin-based reward system for a platform reaching 200+ downloads.",
    details: "EDUSURE is a centralized academic resource hub designed to eliminate fragmentation in study materials. Secured 1st Position in Udaan '26 Minor Project Exhibition. Features real-time resource approval workflows, Supabase authentication, and a coin-based reward system to incentivize high-quality note contributions.",
    features: [
      "Resource Approval Workflows for 100+ Users",
      "Coin-based Reward System (200+ Downloads)",
      "Secure Supabase Authentication & Storage",
      "Categorized Resource Search & Sharing",
      "Faculty & Admin Moderation Panel"
    ],
    image: "/projects/project1.png",
    tags: ["React", "Supabase", "Node.js", "Tailwind CSS", "REST APIs"],
    link: projectLinks.edusure.live,
    github: projectLinks.edusure.github,
  },
  {
    title: "UDAN Smart",
    description:
      "Automated Attendance System. Built QR and geofencing attendance for 300+ students/session across 10+ classes. Integrated facial recognition APIs achieving 95% accuracy for real-time attendance verification.",
    details: "UDAN Smart eliminates manual attendance overhead in educational institutions. Combines geofence-bound QR scanning with secondary facial recognition APIs (achieving 95% verification accuracy) to manage attendance for 300+ students per session across 10+ active classes.",
    features: [
      "QR & Geofencing Attendance System",
      "Facial Recognition API Integration (95% Accuracy)",
      "300+ Students/Session Across 10+ Classes",
      "Real-time Faculty Dashboard",
      "Automated Attendance Report Generation"
    ],
    image: "/projects/project2.png",
    tags: ["MongoDB", "Express", "React", "Node.js", "API Integration"],
    link: projectLinks.udanSmart.live,
    github: projectLinks.udanSmart.github,
  },
  {
    title: "Resumate",
    description:
      "Engineered an intelligent technical resume builder and optimization tool designed to help developers seamlessly bridge their professional profiles, skill sets, and production-ready project metrics directly into structured portfolio configurations.",
    details: "Resumate is a specialized tool for developers who want to showcase their technical prowess beyond just a standard PDF. It allows users to input their GitHub project data and automatically generates optimized metrics for their resumes.",
    features: [
      "Dynamic Resume Builder",
      "GitHub Integration for Metrics",
      "Technical Skill Categorization",
      "Portfolio Template Generation",
      "PDF & Web Export Options"
    ],
    image: "/projects/project3.png",
    tags: ["React.js", "TypeScript", "Node.js", "Tailwind CSS", "JWT Auth"],
    link: projectLinks.resumate.live,
    github: projectLinks.resumate.github,
  },
];

export const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Projects that{" "}
            <TextType
              as="span"
              text={["make an impact.", "solve problems.", "scale with purpose.", "made with passion."]}
              className="font-serif italic font-normal text-foreground"
              typingSpeed={60}
              deletingSpeed={35}
              pauseDuration={1800}
              cursorCharacter="_"
              cursorClassName="text-primary"
              startOnVisible={true}
            />
          </h2>
          <p className="text-muted-foreground">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </Reveal>

        <Reveal direction="up" className="w-full">
          <BentoGrid 
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch"
            enableSpotlight={false}
            spotlightRadius={420}
            glowColor="32, 178, 166"
          >
            {projects.map((project, idx) => (
              <div key={idx} className="h-full">
                <BentoCard
                  className="group project-bento-card animated-card-border rounded-2xl h-full"
                  enableStars={false}
                  enableBorderGlow={false}
                  enableTilt={false}
                  enableMagnetism={false}
                  clickEffect={false}
                  onClick={() => setActiveProject(project)}
                >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="relative overflow-hidden h-36 sm:h-auto sm:aspect-video rounded-t-2xl bg-surface">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/35 via-card/10 to-transparent opacity-25 dark:opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center gap-3 sm:gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2.5 sm:p-3 rounded-full bg-background/90 border border-border/50 text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2.5 sm:p-3 rounded-full bg-background/90 border border-border/50 text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg sm:text-xl font-semibold group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground group-hover:text-primary
                          group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0"
                        />
                      </div>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-5 lg:line-clamp-none">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-4 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2">
                      {project.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-surface text-[0.65rem] sm:text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </BentoCard>
            </div>
          ))}
        </BentoGrid>
      </Reveal>
      </div>

      <Modal
        isOpen={!!activeProject}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title}
      >
        <div className="space-y-8">
          <div className="relative rounded-2xl overflow-hidden border border-border aspect-video">
            <img 
              src={activeProject?.image} 
              alt={activeProject?.title} 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="space-y-4">
                <h4 className="text-xl font-bold flex items-center gap-2 text-foreground">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Project Overview
                </h4>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {activeProject?.details}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold flex items-center gap-2 text-foreground">
                  <Layers className="w-5 h-5 text-primary" />
                  Key Technical Features
                </h4>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {activeProject?.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-muted-foreground bg-primary/5 p-3 rounded-xl border border-primary/10">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-xl font-bold flex items-center gap-2 text-foreground">
                  <Code className="w-5 h-5 text-primary" />
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject?.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-surface rounded-lg border border-border text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-border">
                <AnimatedBorderButton 
                  as="a" 
                  href={activeProject?.link} 
                  target="_blank"
                  className="w-full justify-center gap-2"
                >
                  Live Preview <ExternalLink className="w-4 h-4" />
                </AnimatedBorderButton>
                <a 
                  href={activeProject?.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl glass hover:bg-primary/10 hover:text-primary transition-all font-semibold"
                >
                  <Github className="w-5 h-5" /> View Source
                </a>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  );
};
