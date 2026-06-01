import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import Reveal from "../components/Reveal";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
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
                I am a driven Software Developer focusing on scalable web applications. 
                My passion lies in bridging clean backend engineering with highly responsive user interfaces, 
                turning complex system architectures into practical tools that solve tangible problems.
              </p>
              <p>
                With depth in Python,JavaScript, TypeScript, Node.js, and modern database ecosystems like 
                MongoDB and Supabase, I build production-ready software. Whether designing resource platforms 
                handling real-time data flows or optimizing backend API paths, I write scalable, maintainable code.
              </p>
              <p>
                Beyond standard development, I love exploring new technologies and deploying platforms that bring community 
                value. I enjoy strategic thinking, public speaking, and building solutions capable of seamless real-world adoption.
              </p>
            </Reveal>

            <Reveal delay={260} className="glass rounded-2xl p-6 glow-border">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to construct robust web infrastructures that scale efficiently, ensuring technical precision behind the scenes and seamless experiences on the screen."
              </p>
            </Reveal>
          </div>

          {/* Right Column - Highlights */}
          <BentoGrid
            className="grid grid-cols-2 gap-3 sm:gap-6"
            enableSpotlight={true}
            spotlightRadius={320}
            glowColor="32, 178, 166"
          >
            {highlights.map((item, idx) => (
              <Reveal key={idx} delay={idx * 110} direction="right" className="h-full">
                <BentoCard
                  className="about-bento-card animated-card-border p-4 sm:p-6 rounded-2xl"
                  enableStars={true}
                  enableBorderGlow={true}
                  enableTilt={true}
                  enableMagnetism={false}
                  clickEffect={true}
                  particleCount={5}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 hover:bg-primary/20">
                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <h3 className="text-sm sm:text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </BentoCard>
              </Reveal>
            ))}
          </BentoGrid>
        </div>
      </div>
    </section>
  );
};
