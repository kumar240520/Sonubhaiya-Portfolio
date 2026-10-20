import { ShieldCheck, Award, FileCheck, GraduationCap, HeartHandshake, Eye, ExternalLink, Calendar, MapPin } from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";
import Reveal from "../components/Reveal";
import { useState } from "react";
import Modal from "../components/Modal";
import { advisorProfile, certificatesData, onGroundAchievements } from "../data/insuranceData";

export const Achievements = () => {
  const [activeCert, setActiveCert] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <section id="achievements" className="py-24 sm:py-32 relative overflow-hidden bg-secondary/30 dark:bg-black">
      {/* Background Ambience Layout */}
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Official Credentials & Accreditations
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4 text-secondary-foreground">
            Certifications &{" "}
            <span className="font-serif italic font-normal text-foreground">
              Achievements.
            </span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Verified professional credentials, specialized advanced certifications from top industry institutions, and on-ground field recognitions across Odisha.
          </p>
        </Reveal>

        {/* Regulatory & Institutional Credentials Cards */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <h3 className="text-lg sm:text-xl font-bold text-foreground uppercase tracking-wide">
              Official Certificates & Licensing
            </h3>
          </div>

          <Reveal direction="up" className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificatesData.map((item, idx) => (
                <div key={idx} className="h-full">
                  <SpotlightCard
                    className="achievement-spotlight-card animated-card-border h-full p-5 sm:p-6 rounded-2xl flex flex-col justify-between cursor-pointer group"
                    spotlightColor="color-mix(in srgb, var(--color-primary) 22%, transparent)"
                    onClick={() => setActiveCert(item)}
                  >
                    <div>
                      {/* Certificate Visual Preview Frame */}
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-surface border border-border/50 group-hover:border-primary/40 transition-colors">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-background/90 text-primary border border-primary/20 text-[0.65rem] font-bold">
                          {item.tag}
                        </span>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                          <span className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 shadow-lg">
                            <Eye className="w-3.5 h-3.5" /> View Certificate
                          </span>
                        </div>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-primary font-medium mb-2.5">
                        {item.issuer}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/50 flex justify-between items-center text-xs text-muted-foreground font-mono">
                      <span>{item.date}</span>
                      <span className="text-primary font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Verify &rarr;
                      </span>
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* On-Ground Field Service & Recognitions */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h3 className="text-lg sm:text-xl font-bold text-foreground uppercase tracking-wide">
              Field Service & Branch Recognitions
            </h3>
          </div>

          <Reveal direction="up" className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {onGroundAchievements.map((item, idx) => (
                <div key={idx} className="h-full">
                  <div
                    onClick={() => setActivePhoto(item)}
                    className="glass rounded-2xl p-4 sm:p-5 border border-border/70 hover:border-primary/50 transition-all duration-300 h-full flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-surface border border-border/50">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-2.5 left-2.5">
                          <span className="px-2.5 py-0.5 rounded-full bg-background/90 text-primary border border-primary/20 text-[0.65rem] font-bold">
                            {item.category}
                          </span>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                          <span className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 shadow-lg">
                            <Eye className="w-3.5 h-3.5" /> Full Photo
                          </span>
                        </div>
                      </div>

                      <h4 className="text-base font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/50 text-[0.7rem] text-primary font-semibold flex items-center justify-between">
                      <span>On-Ground Impact</span>
                      <span>Verified Record</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Agency Credentials Footer Card */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl glass-strong border border-primary/25 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">Authorized Advisory Details</span>
            <h4 className="text-lg sm:text-xl font-bold text-foreground">
              {advisorProfile.name} • {advisorProfile.title}
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Agency Code: <strong className="text-foreground">{advisorProfile.agencyCode}</strong> | Branch: <strong className="text-foreground">{advisorProfile.branch}</strong>
            </p>
          </div>
          <a
            href={advisorProfile.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-xs hover:opacity-90 transition-all shrink-0"
          >
            Connect with Advisor
          </a>
        </div>

      </div>

      {/* Modal: Full Certificate View */}
      <Modal
        isOpen={!!activeCert}
        onClose={() => setActiveCert(null)}
        title={activeCert?.title}
      >
        <div className="space-y-6">
          <div className="relative rounded-2xl overflow-hidden border border-border bg-black/60 max-h-[70vh] flex items-center justify-center">
            <img 
              src={activeCert?.image} 
              alt={activeCert?.title} 
              className="max-h-[65vh] w-auto object-contain mx-auto rounded-lg shadow-2xl"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-primary uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                {activeCert?.tag}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                {activeCert?.date}
              </span>
            </div>
            <h3 className="text-xl font-bold text-foreground">{activeCert?.title}</h3>
            <p className="text-sm text-primary font-semibold">{activeCert?.issuer}</p>
            <p className="text-sm text-muted-foreground leading-relaxed pt-2 border-t border-border/50">
              {activeCert?.description}
            </p>
          </div>
        </div>
      </Modal>

      {/* Modal: Full Achievement Photo View */}
      <Modal
        isOpen={!!activePhoto}
        onClose={() => setActivePhoto(null)}
        title={activePhoto?.title}
      >
        <div className="space-y-6">
          <div className="relative rounded-2xl overflow-hidden border border-border bg-black/60 max-h-[70vh] flex items-center justify-center">
            <img 
              src={activePhoto?.image} 
              alt={activePhoto?.title} 
              className="max-h-[65vh] w-auto object-contain mx-auto rounded-lg shadow-2xl"
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              {activePhoto?.category}
            </span>
            <h3 className="text-xl font-bold text-foreground">{activePhoto?.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {activePhoto?.description}
            </p>
          </div>
        </div>
      </Modal>
    </section>
  );
};

export default Achievements;
