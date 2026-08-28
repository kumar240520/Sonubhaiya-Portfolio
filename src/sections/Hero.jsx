import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Download,
  Terminal,
  Cpu,
  Globe,
  Database,
  Grid
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import LogoLoop from "../components/LogoLoop"; // Adjust path to wherever your LogoLoop component is saved
import { profile } from "../data/profile";
import { useState } from "react";
import Modal from "../components/Modal";

// React Icons imports for the technical mapping array
import { 
  SiJavascript, 
  SiTypescript, 
  SiPython, 
  SiReact, 
  SiHtml5, 
  SiTailwindcss, 
  SiBootstrap, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiPostgresql, 
  SiSupabase, 
  SiGit, 
  SiGithub, 
  SiPostman, 
  SiVercel, 
  SiNetlify 
} from 'react-icons/si';

// Grouping technical skills as proper objects for the custom LogoLoop structure
const techLogos = [
  { node: <SiJavascript />, title: "JavaScript", category: "Language" },
  { node: <SiTypescript />, title: "TypeScript", category: "Language" },
  { node: <SiPython />, title: "Python", category: "Language" },
  { node: <SiReact />, title: "React.js", category: "Frontend" },
  { node: <SiHtml5 />, title: "HTML5", category: "Frontend" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", category: "Frontend" },
  { node: <SiBootstrap />, title: "Bootstrap", category: "Frontend" },
  { node: <SiNodedotjs />, title: "Node.js", category: "Backend" },
  { node: <SiExpress />, title: "Express.js", category: "Backend" },
  { node: <SiMongodb />, title: "MongoDB", category: "Database" },
  { node: <SiPostgresql />, title: "SQL", category: "Database" },
  { node: <SiSupabase />, title: "Supabase", category: "Backend/DB" },
  { node: <SiGit />, title: "Git", category: "Tools" },
  { node: <SiGithub />, title: "GitHub", category: "Tools" },
  { node: <SiPostman />, title: "Postman", category: "Tools" },
  { node: <SiVercel />, title: "Vercel", category: "Tools" },
  { node: <SiNetlify />, title: "Netlify", category: "Tools" },
];

const floatingParticles = Array.from({ length: 12 }, (_, i) => {
  const seed = i + 1;
  const left = (seed * 37) % 100;
  const top = (seed * 53) % 100;
  const duration = 15 + ((seed * 17) % 20);
  const delay = ((seed * 11) % 50) / 10;

  return { left, top, duration, delay };
});

export const Hero = () => {
  const [showAllTech, setShowAllTech] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center overflow-x-hidden overflow-y-visible">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero layout graphics"
          className="w-full h-full object-cover opacity-20 dark:opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/45 via-background/86 to-background" />
      </div>

      {/* Floating Design Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingParticles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "var(--color-primary)",
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `slow-drift ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content Layout Layer */}
      <div className="container mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text Details */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Developer | MERN Specialist
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Building <span className="text-primary glow-text">impactful</span>
                <br />
                solutions with
                <br />
                <span className="font-serif italic font-normal text-secondary-foreground">
                  modern AI technology.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Hitesh Kumar Parida. A software engineer specializing in JavaScript, Python, and React, building scalable full-stack applications with architectural precision.
              </p>
            </div>

            {/* Actions CTA Selection */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button as="a" href="#contact" size="lg" className="w-full sm:w-auto">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton as="a" href={profile.resume} download="Hitesh-Kumar-Parida-Resume.pdf" className="w-full sm:w-auto">
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Handled Social Channels mapping */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                { icon: Github, href: profile.github, label: "GitHub" },
                { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Presentation Frame */}
          <div className="relative overflow-visible">
            <div className="relative w-full max-w-[18rem] sm:max-w-sm md:max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border animate-fade-in animation-delay-100">
                <img
                  src="/profile-photo.jpg"
                  alt="Hitesh Kumar Parida"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full aspect-[4/5] object-cover object-center rounded-2xl"
                />

                {/* Floating Availability Tag */}
                <div className="absolute -bottom-4 right-2 sm:-right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>

                {/* Performance Stats Badge -> Updated to reflect your CGPA */}
                <div className="absolute -top-4 left-2 sm:-left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">AI</div>
                  <div className="text-xs text-muted-foreground">
                    Specialist
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Integration of the custom React Bits LogoLoop component wrapper */}
        <div className="mt-36 animate-fade-in animation-delay-600">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
              Technologies I work with
            </p>
            <button 
              onClick={() => setShowAllTech(true)}
              className="px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold hover:bg-primary hover:text-white transition-all flex items-center gap-2"
            >
              <Grid className="w-3.5 h-3.5" /> All Tech
            </button>
          </div>
          
          <div className="relative max-w-5xl mx-auto py-4">
            <LogoLoop
              logos={techLogos}
              speed={50}                 
              direction="left"
              logoHeight={44}             // Set icon base height
              gap={64}                    
              pauseOnHover={true}         
              scaleOnHover={true}         
              fadeOut={true}              
              fadeOutColor="transparent"  
              ariaLabel="Technical Stack Marquee Loop"
              
              // 2. Add the custom renderItem prop to structure the icon + text vertically
              renderItem={(item) => (
                <div className="flex flex-col items-center justify-center gap-3 text-center group">
                  {/* Icon wrapper */}
                  <div className="text-slate-700 dark:text-muted-foreground/70 group-hover:text-primary transition-colors duration-300">
                    {item.node}
                  </div>
                  {/* Label typography beneath the icon */}
                  <span className="text-xs font-semibold tracking-wide text-slate-600 dark:text-muted-foreground/50 group-hover:text-foreground transition-colors duration-300">
                    {item.title}
                  </span>
                </div>
              )}
            />
          </div>
        </div>

      </div>

      <Modal
        isOpen={showAllTech}
        onClose={() => setShowAllTech(false)}
        title="Technical Arsenal"
      >
        <div className="space-y-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {techLogos.map((tech, i) => (
              <div key={i} className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-strong border border-border/50 hover:border-primary/50 transition-all group">
                <div className="text-4xl text-muted-foreground group-hover:text-primary transition-colors transform group-hover:scale-110 duration-300">
                  {tech.node}
                </div>
                <div className="text-center">
                  <p className="font-bold text-foreground text-sm">{tech.title}</p>
                  <span className="text-[0.65rem] text-muted-foreground uppercase tracking-tighter">{tech.category}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
              <Terminal className="w-8 h-8 text-primary" />
              <h4 className="font-bold">Languages & Core</h4>
              <p className="text-sm text-muted-foreground">JavaScript, Python, DSA, OOP, DBMS, Operating Systems, Computer Networks</p>
            </div>
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
              <Cpu className="w-8 h-8 text-primary" />
              <h4 className="font-bold">Frontend & Backend</h4>
              <p className="text-sm text-muted-foreground">React.js, Node.js, Express.js, Tailwind CSS, Bootstrap, HTML5, JWT, API Design</p>
            </div>
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
              <Database className="w-8 h-8 text-primary" />
              <h4 className="font-bold">Databases, AI & Tools</h4>
              <p className="text-sm text-muted-foreground">MongoDB, SQL, PostgreSQL, Supabase, Google Gemini API, REST APIs, Axios, Git, GitHub, Postman, Vercel, Netlify</p>
            </div>
          </div>
        </div>
      </Modal>

      {/* Down Navigation Arrow indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
