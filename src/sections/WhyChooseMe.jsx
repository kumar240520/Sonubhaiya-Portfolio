import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import {
  Compass,
  BookOpenCheck,
  Landmark,
  ClockAlert,
  HeartHandshake,
  Headphones,
  CheckCircle2,
} from "lucide-react";
import { whyChooseMePoints } from "../data/insuranceData";

const whyChooseIcons = {
  Compass: <Compass className="w-6 h-6 text-primary" />,
  BookOpenCheck: <BookOpenCheck className="w-6 h-6 text-primary" />,
  Landmark: <Landmark className="w-6 h-6 text-primary" />,
  ClockAlert: <ClockAlert className="w-6 h-6 text-primary" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-primary" />,
  Headphones: <Headphones className="w-6 h-6 text-primary" />,
};

export const WhyChooseMe = () => {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header: Why Work With Me? */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Client-First Commitment
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4 text-secondary-foreground">
            Why work <span className="font-serif italic font-normal text-foreground">with me?</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            I believe an insurance advisor's job begins before the policy is bought and continues long after. Here is what you can always expect from my advisory.
          </p>
        </Reveal>

        {/* Value Proposition Cards */}
        <Reveal direction="up" className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseMePoints.map((item, idx) => (
              <SpotlightCard
                key={idx}
                className="animated-card-border p-6 sm:p-8 rounded-2xl glass flex flex-col justify-between"
                spotlightColor="color-mix(in srgb, var(--color-primary) 18%, transparent)"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                    {whyChooseIcons[item.icon] || <CheckCircle2 className="w-6 h-6 text-primary" />}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default WhyChooseMe;

