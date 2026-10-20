import { Phone, Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { profile } from "../data/profile";
import { advisorProfile } from "../data/insuranceData";

const footerLinks = [
  { href: "#hero", label: "Home" },
  { href: "#policy-finder", label: "Plan Finder" },
  { href: "#solutions", label: "Solutions" },
  { href: "#calculator", label: "Interactive Calculator" },
  { href: "#plans", label: "Plan Categories" },
  { href: "#about", label: "About Advisor" },
  { href: "#reviews", label: "Trust & Reviews" },
  { href: "#faq", label: "Frequently Asked Questions" },
  { href: "#contact", label: "Consultation" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-16 pb-12 border-t border-border bg-card/40 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-border/70">
          {/* Column 1: Advisor Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                {profile.initials}
              </span>
              <div>
                <h3 className="text-lg font-bold text-foreground leading-tight">
                  {profile.name}
                </h3>
                <span className="text-xs text-primary font-semibold tracking-wide uppercase">
                  {profile.title}
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dedicated to protecting families, securing children's higher education, and planning dignified retirements through tailored Life Insurance Corporation of India (LIC) solutions.
            </p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p><span className="font-semibold text-foreground">Agency Code:</span> {advisorProfile.agencyCode}</p>
              <p><span className="font-semibold text-foreground">Branch:</span> {advisorProfile.branch}</p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">
              Quick Navigation
            </h4>
            <nav className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-primary transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact Channels */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">
              Direct Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={advisorProfile.phoneHref}
                  className="flex items-center gap-2.5 hover:text-primary transition-colors group"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span>{advisorProfile.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={advisorProfile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-emerald-500 transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
              <li>
                <a
                  href={advisorProfile.emailHref}
                  className="flex items-center gap-2.5 hover:text-primary transition-colors group"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="truncate">{advisorProfile.email}</span>
                </a>
              </li>
              <li>
                <div className="space-y-1.5">
                  <a
                    href={advisorProfile.locationHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 hover:text-primary transition-colors group"
                  >
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{advisorProfile.officeAddress}</span>
                  </a>
                  <a
                    href={advisorProfile.locationHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline ml-6"
                  >
                    <span>View on Google Maps &rarr;</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Consultation Promise */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">
              Advisory Assurance
            </h4>
            <div className="p-4 rounded-xl glass border border-primary/20 space-y-2">
              <div className="flex items-center gap-2 text-primary font-semibold text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Consultation Fee</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All consultations, policy health checkups, and claim settlement assistance are provided free of cost.
              </p>
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-block text-xs font-bold text-primary hover:underline"
                >
                  Book Free Session &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Area */}
        <div className="py-6 border-b border-border/50 text-xs text-muted-foreground leading-relaxed space-y-2">
          <p className="font-semibold text-foreground/80">
            Statutory Regulatory Notice:
          </p>
          <p>
            {advisorProfile.disclaimer}
          </p>
          <p>
            Tax benefits mentioned are subject to applicable provisions of the Income Tax Act, 1961, and are subject to amendments from time to time. Please consult your tax advisor for specific tax implications.
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} {profile.name} — LIC Insurance Advisor. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            <span>Built with integrity for client financial protection.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
