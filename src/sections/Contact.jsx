import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  ShieldCheck,
  Clock,
  Home,
  Video,
  PhoneCall,
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/Button";
import { useState } from "react";
import RotatingText from "@/components/RotatingText";
import { advisorProfile } from "@/data/insuranceData";
import Reveal from "@/components/Reveal";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone / Call Direct",
    value: advisorProfile.phoneDisplay,
    href: advisorProfile.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Quick Chat",
    value: "Chat on WhatsApp (Instant Reply)",
    href: advisorProfile.whatsappHref,
    target: "_blank",
  },
  {
    icon: Mail,
    label: "Email Consultation",
    value: advisorProfile.email,
    href: advisorProfile.emailHref,
  },
  {
    icon: MapPin,
    label: "Office & Service Area",
    value: advisorProfile.officeAddress,
    href: advisorProfile.locationHref,
    target: "_blank",
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Jaipur, Odisha",
    interest: "family-protection",
    meetingPreference: "doorstep", // 'doorstep', 'call', 'whatsapp', 'video'
    urgency: "today", // 'urgent', 'today', 'weekend', 'flexible'
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  const handleWhatsAppSubmit = () => {
    const goalMap = {
      "family-protection": "Pure Term Life Cover (Jeevan Amar Plan 955)",
      "child-planning": "Child Higher Education (Tarun / Lakshya)",
      "savings": "Guaranteed Savings & Wealth Creation (Jeevan Labh / Utsav)",
      "couple-planning": "Couple & Joint Life Security (New Jeevan Saathi)",
      "retirement": "Retirement & Guaranteed Monthly Pension (Jeevan Shanti)",
      "ulip-investment": "Market-Linked Growth & Protection (SIIP / Nivesh Plus)",
      "existing-policy": "Existing Policy Assistance / Revival / Claims",
      "general-consultation": "General Financial Need-Analysis"
    };

    const modeMap = {
      doorstep: "In-Person Doorstep Meeting (Jaipur/Jajpur)",
      call: "Direct Phone Call",
      whatsapp: "WhatsApp Chat Discussion",
      video: "Video Call (Google Meet)"
    };

    const urgencyMap = {
      urgent: "Urgent (Within 2 hours)",
      today: "Today Evening",
      weekend: "This Weekend",
      flexible: "Flexible"
    };

    const text = `Hello Narendra ji, I would like to request a consultation:\n• Name: ${formData.name || "A prospective client"}\n• Phone: ${formData.phone || "Not provided"}\n• Email: ${formData.email || "Not provided"}\n• City/Location: ${formData.city}\n• Planning Goal: ${goalMap[formData.interest] || formData.interest}\n• Preferred Mode: ${modeMap[formData.meetingPreference]}\n• Timing: ${urgencyMap[formData.urgency]}\n${formData.message ? `• Note: ${formData.message}` : ""}`;

    window.open(`https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({
        message: "Server did not return a valid response.",
      }));

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit request.");
      }

      setSubmitStatus({
        type: "success",
        message: result.message || "Consultation request sent successfully! I will reach out to you shortly.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "Jaipur, Odisha",
        interest: "family-protection",
        meetingPreference: "doorstep",
        urgency: "today",
        message: "",
      });
    } catch (error) {
      console.error("Consultation form error:", error);
      setSubmitStatus({
        type: "error",
        message: error.message || "Failed to send request. Please call or WhatsApp directly.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16 px-4">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Let's Talk About Your Goals
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Let's plan{" "}
            <RotatingText
              texts={[
                "family protection.",
                "child education.",
                "guaranteed pension.",
                "peace of mind."
              ]}
              mainClassName="rotating-headline-box font-serif italic font-normal"
              splitLevelClassName="inline-flex"
              elementLevelClassName="inline-block"
              rotationInterval={2400}
              staggerDuration={0.025}
              staggerFrom="first"
            />
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Have questions about taking a new LIC policy, calculating your life cover, or servicing an existing policy? Schedule a free, no-obligation conversation today.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 max-w-6xl mx-auto">
          {/* Consultation Request Form */}
          <Reveal className="glass p-6 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl border border-primary/30" direction="left" delay={120}>
            <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs sm:text-sm font-medium mb-1.5 ml-1 text-foreground"
                  >
                    Your Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="e.g. Ramesh Verma"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3.5 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs sm:text-sm font-medium mb-1.5 ml-1 text-foreground"
                  >
                    Phone / Mobile Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="e.g. 98260 00000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3.5 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs sm:text-sm font-medium mb-1.5 ml-1 text-foreground"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="name@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3.5 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block text-xs sm:text-sm font-medium mb-1.5 ml-1 text-foreground"
                  >
                    City / Location
                  </label>
                  <input
                    id="city"
                    type="text"
                    placeholder="e.g. Jaipur / Jajpur, Odisha"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="w-full px-4 py-3.5 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="interest-select"
                  className="block text-xs sm:text-sm font-medium mb-1.5 ml-1 text-foreground"
                >
                  What are you primarily planning for? *
                </label>
                <select
                  id="interest-select"
                  value={formData.interest}
                  onChange={(e) =>
                    setFormData({ ...formData, interest: e.target.value })
                  }
                  className="w-full px-4 py-3.5 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm text-sm text-foreground"
                >
                  <option value="family-protection">Family Protection (Pure Term Life Cover - Jeevan Amar)</option>
                  <option value="child-planning">Child Higher Education & Milestone Funds (Tarun / Lakshya)</option>
                  <option value="savings">Guaranteed Savings & Wealth Creation (Jeevan Labh / Utsav)</option>
                  <option value="couple-planning">Couple & Joint Life Security (LIC New Jeevan Saathi)</option>
                  <option value="retirement">Retirement & Guaranteed Lifetime Pension (Jeevan Shanti)</option>
                  <option value="ulip-investment">Market-Linked Growth & Protection (Protection Plus / Nivesh Plus)</option>
                  <option value="existing-policy">Existing Policy Assistance / Revival / Claims</option>
                  <option value="general-consultation">General Financial Need-Analysis & Advice</option>
                </select>
              </div>

              {/* Interactive Consultation Mode Selection */}
              <div>
                <label className="block text-xs sm:text-sm font-medium mb-2 ml-1 text-foreground">
                  How would you prefer to connect? *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "doorstep", label: "Doorstep", sub: "Jaipur/Jajpur", icon: <Home className="w-3.5 h-3.5" />, color: "border-amber-500/50 bg-amber-500/10 text-amber-500" },
                    { id: "call", label: "Phone Call", sub: "Direct voice", icon: <PhoneCall className="w-3.5 h-3.5" />, color: "border-blue-500/50 bg-blue-500/10 text-blue-500" },
                    { id: "whatsapp", label: "WhatsApp", sub: "Fast text", icon: <MessageCircle className="w-3.5 h-3.5" />, color: "border-emerald-500/50 bg-emerald-500/10 text-emerald-500" },
                    { id: "video", label: "Video Call", sub: "Google Meet", icon: <Video className="w-3.5 h-3.5" />, color: "border-indigo-500/50 bg-indigo-500/10 text-indigo-500" },
                  ].map((mode) => {
                    const isSelected = formData.meetingPreference === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, meetingPreference: mode.id })}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? `${mode.color} ring-1 ring-primary font-bold shadow-sm`
                            : "bg-surface/50 border-border/70 text-muted-foreground hover:bg-surface hover:text-foreground"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          {mode.icon}
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold leading-tight">{mode.label}</div>
                          <div className="text-[0.65rem] text-muted-foreground">{mode.sub}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Urgency Selector */}
              <div>
                <label className="block text-xs sm:text-sm font-medium mb-1.5 ml-1 text-foreground">
                  Preferred Timeframe
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "urgent", label: "⚡ Urgent (Within 2 hrs)" },
                    { id: "today", label: "🌅 Today Evening (5 - 7 PM)" },
                    { id: "weekend", label: "📅 This Weekend" },
                    { id: "flexible", label: "🕒 Any convenient time" },
                  ].map((urg) => (
                    <button
                      key={urg.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, urgency: urg.id })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        formData.urgency === urg.id
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-surface/60 border-border/70 text-muted-foreground hover:text-foreground hover:bg-surface"
                      }`}
                    >
                      {urg.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-medium mb-1.5 ml-1 text-foreground"
                >
                  Your Message or Special Request
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="e.g. Need policy quotation for age 32, or need to revive an old policy..."
                  className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none shadow-sm text-sm"
                />
              </div>

              {/* Dual Submission CTAs */}
              <div className="space-y-2.5 pt-1">
                <Button
                  className="w-full py-3.5 text-sm sm:text-base font-bold tracking-wide shadow-lg shadow-primary/20"
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>Submitting Request...</>
                  ) : (
                    <>
                      Request Free Consultation
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>

                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all cursor-pointer hover:scale-[1.01]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Directly on WhatsApp (Instant Connection)</span>
                </button>
              </div>

              <p className="text-[0.7rem] text-center text-muted-foreground">
                🔒 Strictly confidential. No aggressive sales calls. Narendra respects your family's time.
              </p>

              {submitStatus.type && (
                <div
                  className={`flex items-center gap-3 p-4 rounded-xl ${
                    submitStatus.type === "success"
                      ? "bg-green-500/10 border border-green-500/20 text-green-500"
                      : "bg-red-500/10 border border-red-500/20 text-red-500"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0" />
                  )}
                  <p className="text-xs sm:text-sm font-medium">{submitStatus.message}</p>
                </div>
              )}
            </form>
          </Reveal>

          {/* Contact Details & Availability */}
          <Reveal className="space-y-6 sm:space-y-8" direction="right" delay={220}>
            <div className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 overflow-hidden">
              <h3 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">
                Direct Contact Channels
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target={item.target}
                    rel={item.target ? "noreferrer noopener" : undefined}
                    className="flex items-center gap-4 p-3.5 sm:p-4 rounded-2xl hover:bg-surface border border-transparent hover:border-border transition-all group overflow-hidden"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shadow-sm shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[0.65rem] sm:text-xs text-muted-foreground uppercase tracking-widest font-bold mb-0.5">
                        {item.label}
                      </div>
                      <div className="font-semibold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors truncate">
                        {item.value}
                      </div>
                    </div>
                    {item.icon === MapPin && (
                      <span className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm flex items-center gap-1">
                        <span>Open Map</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>

            {/* Availability & Area Card */}
            <div className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border border-primary/30 overflow-hidden space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                <span className="font-bold text-base sm:text-lg text-foreground">Active Advisory Hours</span>
              </div>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Available for in-person consultations across Jaipur Town / Jajpur (Swainkhanda, Brahmabarada, Cuttack, and surrounding areas), plus phone & video consultations for families across India.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-primary">
                <Clock className="w-4 h-4" />
                <span>{advisorProfile.availability}</span>
              </div>
              <div className="pt-2">
                <a
                  href={advisorProfile.locationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md group"
                >
                  <MapPin className="w-4 h-4 text-white" />
                  <span>Get Directions on Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
