import { Code2, Lightbulb, Rocket, Users, Sparkles } from "lucide-react";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import Reveal from "../components/Reveal";
import { useState } from "react";
import Modal from "../components/Modal";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
    details: "I focus on writing clean, maintainable, and efficient code. My expertise includes JavaScript, Python, React.js, Node.js, and backend scalability patterns. I have solved 150+ DSA problems across 10+ algorithmic patterns on LeetCode.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
    details: "I am driven by impact. My projects, like EDUSURE, aren't just technical exercises but real products used by people. I focus on end-to-end delivery, from initial concept and UI/UX design to deployment and post-launch maintenance.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
    details: "As demonstrated in SIH and various team projects, I excel at coordinating tasks, mentoring team members, and maintaining clear communication. I believe a strong team is built on mutual respect and shared goals.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
    details: "Innovation is at the heart of my development process. Whether it's optimizing a database query or designing a more intuitive user interface, I strive to find solutions that are not just functional but elegant. I enjoy brainstorming sessions and collaborative design-thinking processes.",
  },
];

export const About = () => {
  const [activeHighlight, setActiveHighlight] = useState(null);

  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <Reveal direction="left">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground">
                Transforming complex code into clean,
                <span className="font-serif italic font-normal text-foreground">
                  {" "}
                  high-impact user experiences..
                </span>
              </h2>
            </Reveal>

            <Reveal delay={180} className="space-y-4 text-muted-foreground">
              <p>
                I am a driven Software Engineer and Full Stack Developer studying Computer Science & IT at IPS Academy Indore (CGPA: 9.26/10). 
                My passion lies in bridging robust backend engineering with highly responsive user interfaces, 
                turning complex system architectures into practical tools that solve tangible problems.
              </p>
              <p>
                With expertise across JavaScript, Python, Node.js, Express.js, React.js, and modern database ecosystems like 
                MongoDB, SQL, PostgreSQL, and Supabase, I build production-ready software. Whether engineering AI-powered decarbonization engines, 
                building CRM modules, or optimizing REST API performance, I deliver scalable, maintainable code.
              </p>
              <p>
                Beyond full-stack development, I explore AI/API integrations, solve algorithmic challenges (150+ DSA problems on LeetCode), 
                and lead tech teams in hackathons and exhibitions.
              </p>
            </Reveal>

            <Reveal delay={260} className="glass rounded-2xl p-6 glow-border">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to construct robust web infrastructures that scale efficiently, ensuring technical precision behind the scenes and seamless experiences on the screen."
              </p>
            </Reveal>
          </div>

          {/* Right Column - Highlights */}
          <Reveal direction="right" className="w-full">
            <BentoGrid
              className="grid grid-cols-2 gap-3 sm:gap-6"
              enableSpotlight={true}
              spotlightRadius={320}
              glowColor="32, 178, 166"
            >
              {highlights.map((item, idx) => (
                <div key={idx} className="h-full">
                  <BentoCard
                    className="about-bento-card animated-card-border p-4 sm:p-6 rounded-2xl h-full"
                    enableStars={false}
                    enableBorderGlow={true}
                    enableTilt={false}
                    enableMagnetism={false}
                    clickEffect={true}
                    particleCount={0}
                    onClick={() => setActiveHighlight(item)}
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 hover:bg-primary/20">
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <h3 className="text-sm sm:text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </BentoCard>
                </div>
              ))}
            </BentoGrid>
          </Reveal>
        </div>
      </div>

      <Modal
        isOpen={!!activeHighlight}
        onClose={() => setActiveHighlight(null)}
        title={activeHighlight?.title}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              {activeHighlight && <activeHighlight.icon className="w-8 h-8" />}
            </div>
            <div>
              <p className="text-lg font-semibold">{activeHighlight?.title}</p>
              <p className="text-muted-foreground">{activeHighlight?.description}</p>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Focus Insight
            </h4>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {activeHighlight?.details}
            </p>
          </div>
        </div>
      </Modal>
    </section>
  );
};
