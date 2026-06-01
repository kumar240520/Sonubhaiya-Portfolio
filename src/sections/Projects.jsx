import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import TextType from "../components/TextType.jsx";
import { profile, projectLinks } from "../data/profile";
import Reveal from "../components/Reveal";

const projects = [
  {
    title: "EDUSURE",
    description:
      "Secured 1st Position in Udaan '26 Minor Project Exhibition. Built a centralized academic resource-sharing platform improving student collaboration. Onboarded 88+ users with 100+ downloads in early stage. Implemented Supabase authentication and database for secure data management, and developed approval workflows and a coin-based reward system.",
    image: "/projects/project1.png",
    tags: ["React", "Supabase", "Node", "Tailwind CSS", "REST APIs"],
    link: projectLinks.edusure.live,
    github: projectLinks.edusure.github,
  },
  {
    title: "UDAN Smart",
    description:
      "Developed an automated QR + geofencing attendance system supporting 300+ students per session across 10+ classes. Integrated facial recognition APIs with 95% accuracy and built a real-time dashboard managing attendance to eliminate manual tracking overhead.",
    image: "/projects/project2.png",
    tags: ["MongoDB", "Express", "React", "Node", "API Integration"],
    link: projectLinks.udanSmart.live,
    github: projectLinks.udanSmart.github,
  },
  {
    title: "Resumate",
    description:
      "Engineered an intelligent technical resume builder and optimization tool designed to help developers seamlessly bridge their professional profiles, skill sets, and production-ready project metrics directly into structured portfolio configurations.",
    image: "/projects/project3.png",
    tags: ["React.js", "TypeScript", "Node.js", "Tailwind CSS", "JWT Auth"],
    link: profile.github,
    github: profile.github,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      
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
              text={["make an impact.", "solve problems.", "scale with purpose","made with passion"]}
              className="font-serif italic font-normal text-foreground"
              typingSpeed={65}
              deletingSpeed={35}
              pauseDuration={1600}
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

        <BentoGrid 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch"
          enableSpotlight={false}
          spotlightRadius={420}
          glowColor="32, 178, 166"
        >
          {projects.map((project, idx) => (
            <Reveal key={idx} delay={idx * 120} direction="up" className="h-full">
              <BentoCard
                className="group project-bento-card animated-card-border rounded-2xl"
                enableStars={false}
                enableBorderGlow={false}
                enableTilt={false}
                enableMagnetism={false}
                clickEffect={false}
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="relative overflow-hidden h-36 sm:h-auto sm:aspect-video rounded-t-2xl bg-surface">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/35 via-card/10 to-transparent opacity-25 dark:opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center gap-3 sm:gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="p-2.5 sm:p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="p-2.5 sm:p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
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
            </Reveal>
          ))}
        </BentoGrid>
        
      </div>
    </section>
  );
};
