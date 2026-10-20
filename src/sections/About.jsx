import { Compass, FileCheck, HeartHandshake, RefreshCw, Sparkles, ShieldCheck, ArrowRight, MapPin } from "lucide-react";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import Reveal from "../components/Reveal";
import { useState } from "react";
import Modal from "../components/Modal";
import { advisorProfile } from "../data/insuranceData";

const highlights = [
  {
    icon: Compass,
    title: "Need-Based Guidance",
    description: "Personalized coverage calculated strictly on your family's dependents, liabilities, and goals.",
    details: "I believe life insurance should never be a one-size-fits-all product. By calculating your exact Human Life Value (HLV), we assess existing loans, annual expenditures, and future inflation. This ensures your loved ones receive a realistic, adequate financial shield without straining your monthly household budget.",
  },
  {
    icon: FileCheck,
    title: "Transparent Advice",
    description: "Clear explanations of bonuses, lock-in terms, and tax benefits under Sec 80C and 10(10D).",
    details: "Insurance fine print can often feel intimidating. I present transparent, official LIC benefit illustrations side-by-side. You will always know your exact Sum Assured, guaranteed additions, vested reversionary bonuses, loan eligibility, and tax-saving advantages before making any financial commitment.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Claim Support",
    description: "Standing personally beside your family during maturity payouts and unfortunate claim settlements.",
    details: "The true measure of an insurance advisor is tested at the time of a claim. Whether processing a seamless maturity claim or standing beside a grieving family during an untimely death claim, I take full ownership of paperwork, branch verification, and rapid bank NEFT credit so your family faces zero friction.",
  },
  {
    icon: RefreshCw,
    title: "Lifelong Policy Servicing",
    description: "Assistance with policy revival, nomination updates, address changes, and annual portfolio audits.",
    details: "A policy purchased years ago often needs updates as your family grows. I provide comprehensive servicing for any LIC policy—whether purchased through me or another branch. From reviving lapsed policies to updating bank details, registering online portal access, and processing policy loans, support is always a phone call away.",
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
                About Your Advisor
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground">
                Guiding families toward lasting financial security and
                <span className="font-serif italic font-normal text-foreground">
                  {" "}peace of mind.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={180} className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am <strong className="text-foreground">{advisorProfile.name}</strong>, a <strong className="text-foreground">{advisorProfile.title}</strong> associated with {advisorProfile.branch} (Agency Code: {advisorProfile.agencyCode}). With over {advisorProfile.experienceYears} of dedicated insurance advisory experience, I have guided more than {advisorProfile.familiesProtected} and served {advisorProfile.clientsServed} across Odisha and India.
              </p>
              <p>
                {advisorProfile.bio}
              </p>
              <p>
                Backed by the Sovereign Guarantee of the Government of India under Section 37 of the LIC Act, every solution I recommend is structured to preserve your capital and guarantee your family's future standard of living.
              </p>
              <div className="pt-2">
                <a
                  href={advisorProfile.locationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass border border-primary/30 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Locate Jajpur Branch Office on Google Maps ↗</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={260} className="glass rounded-2xl p-6 glow-border">
              <p className="text-xs uppercase tracking-wider text-primary font-bold mb-1">Advisory Philosophy</p>
              <p className="text-lg font-medium italic text-foreground">
                "{advisorProfile.advisoryPhilosophy}"
              </p>
              <div className="mt-4 pt-3 border-t border-border/50 flex flex-wrap gap-2">
                {advisorProfile.coreFocus.slice(0, 4).map((focus, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {focus}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column - Highlights */}
          <Reveal direction="right" className="w-full">
            <BentoGrid
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-6"
              enableSpotlight={true}
              spotlightRadius={320}
              glowColor="32, 178, 166"
            >
              {highlights.map((item, idx) => (
                <div key={idx} className="h-full">
                  <BentoCard
                    className="about-bento-card animated-card-border p-4 sm:p-6 rounded-2xl h-full cursor-pointer"
                    enableStars={false}
                    enableBorderGlow={true}
                    enableTilt={false}
                    enableMagnetism={false}
                    clickEffect={true}
                    particleCount={0}
                    onClick={() => setActiveHighlight(item)}
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </BentoCard>
                </div>
              ))}
            </BentoGrid>
          </Reveal>
      </div>

        {/* Quick Link Banner to Official LIC Product Suite */}
        <Reveal direction="up" className="mt-14 max-w-5xl mx-auto">
          <div className="p-4 sm:p-6 rounded-3xl glass-strong border border-primary/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4">
              <div className="flex -space-x-3 overflow-hidden shrink-0">
                <img src="/images/plans/jeevan-amar-955.jpg" alt="Plan 955" className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-xl object-cover ring-2 ring-background shadow-md" />
                <img src="/images/plans/jeevan-labh-736.jpeg" alt="Plan 736" className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-xl object-cover ring-2 ring-background shadow-md" />
                <img src="/images/plans/jeevan-tarun-834.jpg" alt="Plan 834" className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-xl object-cover ring-2 ring-background shadow-md" />
                <img src="/images/plans/jeevan-shanti-858.jpg" alt="Plan 858" className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-xl object-cover ring-2 ring-background shadow-md" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm sm:text-base">
                  Official LIC Product Suite (12 Certified Plans)
                </h4>
                <p className="text-xs text-muted-foreground">
                  Explore full official brochure posters, guaranteed payout tables, and sovereign backing.
                </p>
              </div>
            </div>
            <a
              href="#solutions"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:opacity-90 shadow-md shadow-primary/25 transition-all shrink-0"
            >
              <span>Explore Official Product Suite</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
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
              <ShieldCheck className="w-5 h-5 text-primary" />
              Advisory Principle
            </h4>
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              {activeHighlight?.details}
            </p>
          </div>
        </div>
      </Modal>
    </section>
  );
};

export default About;
