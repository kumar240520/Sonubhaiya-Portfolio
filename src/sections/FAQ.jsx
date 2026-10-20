import { useState, useMemo } from "react";
import Reveal from "../components/Reveal";
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight, Search, X, MessageCircle, Sparkles } from "lucide-react";
import { faqList, advisorProfile } from "../data/insuranceData";

const faqCategories = [
  { id: "all", label: "All Questions" },
  { id: "tax", label: "Tax & Sovereign Safety" },
  { id: "claims", label: "Claims & Servicing" },
  { id: "child", label: "Child Education & Pension" },
  { id: "medical", label: "Medical, Revival & Loans" },
  { id: "nri", label: "NRI & Pan-India Services" },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  // Filter FAQs based on category chips and live search input
  const filteredFaqs = useMemo(() => {
    return faqList.filter((item) => {
      const matchesSearch =
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.categoryLabel && item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;
      if (activeCategory === "all") return true;
      return item.category === activeCategory;
    });
  }, [searchQuery, activeCategory]);

  // Show only 5 questions by default, expand to all when user clicks "See More"
  const displayedFaqs = isExpanded ? filteredFaqs : filteredFaqs.slice(0, 5);

  return (
    <section id="faq" className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background via-secondary/10 to-background">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Section 2: Frequently Asked Questions */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Instant Answers
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-secondary-foreground">
            Frequently Asked <span className="font-serif italic font-normal text-foreground">Questions.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Everything you need to know about taking a policy, tax rules, claims settlement, and servicing old plans.
          </p>
        </Reveal>

        {/* Interactive Search & Filter Controls */}
        <div className="max-w-4xl mx-auto mb-8 space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, e.g. tax benefit, revival, medical exam, claim, NRI..."
              className="w-full pl-11 pr-10 py-3.5 rounded-2xl glass border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground font-semibold mr-1">Filter:</span>
            {faqCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  type="button"
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                      : "glass text-muted-foreground hover:text-foreground hover:bg-surface border border-border/60"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Results Summary Counter */}
          <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
            <span>
              Showing <strong>{displayedFaqs.length}</strong> of {filteredFaqs.length} questions
            </span>
            {(searchQuery || activeCategory !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                  setIsExpanded(false);
                }}
                className="text-primary hover:underline font-semibold"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Accordion List */}
        <div className="max-w-4xl mx-auto">
          {displayedFaqs.length > 0 ? (
            <div className="space-y-3.5">
              {displayedFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl transition-all duration-300 glass border ${
                      isOpen
                        ? "border-primary/50 shadow-md ring-1 ring-primary/10"
                        : "border-border/70 hover:border-primary/30"
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-4 sm:p-6 flex items-start justify-between gap-3 sm:gap-4 font-bold text-sm sm:text-base text-foreground hover:text-primary transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-2.5 flex-1">
                        <span className="text-xs font-mono text-primary font-bold px-2 py-0.5 rounded-md bg-primary/10 shrink-0 mt-0.5">
                          {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        {item.categoryLabel && (
                          <span className="text-[0.65rem] font-bold uppercase tracking-wider text-primary/80 bg-primary/5 px-2 py-0.5 rounded-full border border-primary/15 shrink-0 hidden sm:inline-block mt-0.5">
                            {item.categoryLabel}
                          </span>
                        )}
                        <span className="leading-snug">{item.question}</span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-primary shrink-0 mt-0.5 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 mt-1 animate-fade-in">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* See More / Expand More Option */}
              {filteredFaqs.length > 5 && (
                <div className="pt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-strong border border-primary/30 text-xs sm:text-sm font-bold text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-md group cursor-pointer hover:scale-105"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                        <span>Show Less (Collapse to 5 Questions)</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                        <span>See More Questions (Expand All {filteredFaqs.length})</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 rounded-2xl glass-strong border border-border/80 text-center space-y-3">
              <HelpCircle className="w-10 h-10 text-primary mx-auto opacity-70" />
              <h4 className="font-bold text-foreground text-base">
                No matching questions found for "{searchQuery}"
              </h4>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Don't worry! Narendra Kumar Parida answers questions personally with zero obligation.
              </p>
              <a
                href={`https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Narendra ji, I had a question about: "${searchQuery}". Could you guide me?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/25 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask Narendra on WhatsApp</span>
              </a>
            </div>
          )}

          {/* Direct Assistance CTA Footer Card */}
          <div className="mt-12 text-center p-6 sm:p-8 rounded-3xl glass-strong border border-primary/25 max-w-2xl mx-auto shadow-xl">
            <h4 className="font-bold text-foreground text-base sm:text-lg mb-1.5">
              Have an existing policy or specific claim doubt?
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground mb-5 leading-relaxed max-w-lg mx-auto">
              Whether you need to revive a 5-year-old lapsed plan, change address, update nominee, or understand claim documents — reach out directly.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-bold shadow-md shadow-primary/25 hover:opacity-90 transition-all"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={advisorProfile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass border border-emerald-500/40 text-emerald-500 hover:bg-emerald-500/10 text-xs sm:text-sm font-bold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Reply</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
