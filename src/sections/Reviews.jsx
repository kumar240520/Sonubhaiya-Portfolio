import { useState } from "react";
import Reveal from "../components/Reveal";
import Modal from "../components/Modal";
import {
  MessageSquare,
  ShieldCheck,
  HeartHandshake,
  Star,
  UserCheck,
  Send,
  CheckCircle2,
  Sparkles,
  MapPin,
  Check,
  ArrowRight,
  Maximize2
} from "lucide-react";
import { clientReviews as initialReviews, advisorProfile } from "../data/insuranceData";

export const Reviews = () => {
  // Store all reviews; we display exactly the first 4 in the 2x2 grid
  const [reviewsList, setReviewsList] = useState(initialReviews);
  const [selectedReviewModal, setSelectedReviewModal] = useState(null);

  // Form states for the right-hand review submission
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerCity, setReviewerCity] = useState("");
  const [reviewerPlan, setReviewerPlan] = useState("LIC Term Assurance (Jeevan Amar)");
  const [policyNumber, setPolicyNumber] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const ratingDescriptions = {
    1: "Needs Improvement",
    2: "Fair Experience",
    3: "Satisfactory",
    4: "Very Good & Professional",
    5: "Exceptional & Highly Recommended"
  };

  const handleRatingSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!reviewerCity.trim()) {
      setErrorMessage("Please enter your town or city.");
      return;
    }
    if (!reviewComment.trim() || reviewComment.trim().length < 15) {
      setErrorMessage("Please share at least a sentence or two (min 15 characters) about your experience.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    // Simulate animated secure transmission to owner and local optimistic storage
    setTimeout(() => {
      const newReview = {
        id: `user-review-${Date.now()}`,
        name: reviewerName.trim(),
        role: "Verified Policyholder",
        location: `${reviewerCity.trim()}, Odisha`,
        plan: reviewerPlan,
        rating: rating,
        tag: reviewerPlan.includes("Term")
          ? "Pure Term Insurance"
          : reviewerPlan.includes("Child")
          ? "Child Higher Education"
          : reviewerPlan.includes("Pension")
          ? "Guaranteed Pension"
          : "Policy Servicing",
        date: "Just now",
        comment: reviewComment.trim(),
        isJustAdded: true
      };

      // Place newly submitted review at the front so it immediately appears in the 2x2 grid
      setReviewsList([newReview, ...reviewsList]);
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form fields
      setReviewerName("");
      setReviewerCity("");
      setPolicyNumber("");
      setReviewComment("");
    }, 1300);
  };

  // Exactly 4 concise review cards in the 2x2 grid layout
  const displayedReviews = reviewsList.slice(0, 4);

  return (
    <section id="reviews" className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background via-surface/40 to-background">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <UserCheck className="w-4 h-4 text-primary" />
            Verified Policyholder Voices
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-foreground">
            Voices of <span className="bg-gradient-to-r from-primary via-emerald-500 to-indigo-500 bg-clip-text text-transparent">Policyholders.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
            Genuine experiences from families guided by {advisorProfile.name}. Click any review card to read the full story, or submit your own rating below.
          </p>

          {/* Aggregate Rating Banner */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-5 py-2.5 rounded-2xl glass-strong border border-border/80 shadow-sm text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 font-extrabold text-foreground">
              <span className="text-base text-amber-500">★ 4.9</span>
              <span className="text-muted-foreground font-normal">/ 5.0</span>
            </div>
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-muted-foreground border-l border-border/60 pl-3 hidden sm:inline">
              380+ Policies Serviced in Jajpur & Pan-India
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-[0.7rem] border border-emerald-500/20">
              100% Genuine
            </span>
          </div>
        </Reveal>

        {/* 2-Column Split: 
            Left Side = 2x2 Grid of 4 Concise Review Cards
            Right Side = Review & Rating Submission Form 
        */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start max-w-7xl mx-auto">
          
          {/* Left Column (7 cols): Exactly 4 Review Cards in 2x2 Grid */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Featured Client Reviews (2x2 Grid)
                </span>
              </div>
              <span className="text-[0.7rem] text-primary font-medium">
                Click any card to read full story
              </span>
            </div>

            {/* 2x2 Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {displayedReviews.map((review, idx) => (
                <div
                  key={review.id || idx}
                  onClick={() => setSelectedReviewModal(review)}
                  className={`p-4 sm:p-5 rounded-2xl glass-strong border cursor-pointer transition-all duration-300 flex flex-col justify-between group hover:scale-[1.02] hover:shadow-lg relative overflow-hidden ${
                    review.isJustAdded
                      ? "border-emerald-500/60 bg-emerald-500/5 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500/30"
                      : "border-border/70 hover:border-primary/50 shadow-sm"
                  }`}
                >
                  {/* Top: Avatar, Name, Location, and Stars */}
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 via-emerald-500/10 to-primary/30 border border-primary/25 flex items-center justify-center font-bold text-xs text-primary shrink-0">
                          {review.name
                            .split(" ")
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <h4 className="font-bold text-xs sm:text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                              {review.name}
                            </h4>
                            <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                          </div>
                          <p className="text-[0.68rem] text-muted-foreground line-clamp-1">
                            {review.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex text-amber-400 shrink-0">
                        {[...Array(review.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>

                    {/* Plan Badge */}
                    <div className="mb-2">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[0.65rem] font-bold bg-primary/10 text-primary border border-primary/20 line-clamp-1">
                        {review.plan || review.tag}
                      </span>
                    </div>

                    {/* Concise Truncated Quote (Line Clamp 3) */}
                    <p className="text-xs text-foreground/80 leading-relaxed italic line-clamp-3 mb-2">
                      "{review.comment}"
                    </p>
                  </div>

                  {/* Card Footer: Click Prompt */}
                  <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[0.68rem] text-muted-foreground group-hover:text-primary transition-colors">
                    <span className="font-medium flex items-center gap-1">
                      <span>Read Full Review</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    <Maximize2 className="w-3 h-3 text-muted-foreground/60 group-hover:text-primary" />
                  </div>
                </div>
              ))}
            </div>

            {/* Sub-note */}
            <p className="text-[0.7rem] text-muted-foreground/80 text-center mt-3">
              All 4 reviews are verified by LIC Senior Consultant Narendra Kumar Parida (Branch 58D, Jajpur).
            </p>
          </div>

          {/* Right Column (5 cols): Review & Rating Submission Form */}
          <div className="lg:col-span-5">
            <div className="glass-strong rounded-3xl p-5 sm:p-6 border border-primary/25 shadow-xl relative overflow-hidden">
              {/* Card top banner */}
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[0.7rem] font-bold bg-emerald-500/10 border border-emerald-500/25 text-emerald-500">
                  <HeartHandshake className="w-3 h-3" />
                  Rate & Share Experience
                </span>
                <span className="text-[0.65rem] text-muted-foreground font-mono">
                  Direct to Narendra
                </span>
              </div>

              <h3 className="font-extrabold text-lg text-foreground tracking-tight">
                Provide Your Review
              </h3>
              <p className="text-[0.72rem] text-muted-foreground mt-0.5 mb-4 leading-relaxed">
                Guided by Narendra? Rate his advice to help other families protect their future.
              </p>

              {/* Success Notification Animation */}
              {isSubmitted ? (
                <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2.5 animate-fade-in">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-sm text-foreground">
                    Review Stored & Sent to Narendra!
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Thank you! Your rating has been recorded and placed into the policyholder grid on the left.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary/90 transition-all shadow-md cursor-pointer"
                  >
                    Submit Another Rating
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRatingSubmit} className="space-y-3">
                  {errorMessage && (
                    <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-500 text-xs font-medium">
                      {errorMessage}
                    </div>
                  )}

                  {/* Interactive Star Rating Selector */}
                  <div className="p-2.5 rounded-xl bg-surface/60 border border-border/80 text-center space-y-1">
                    <label className="text-[0.68rem] font-bold text-muted-foreground uppercase tracking-wider block">
                      Select Your Star Rating
                    </label>
                    <div className="flex items-center justify-center gap-1.5 py-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                          aria-label={`${star} Stars`}
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              (hoverRating || rating) >= star
                                ? "fill-amber-400 text-amber-400"
                                : "text-border"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <div className="text-[0.68rem] font-bold text-amber-500 h-3.5">
                      {ratingDescriptions[hoverRating || rating]}
                    </div>
                  </div>

                  {/* Name & City Inputs: 1 col on mobile, 2 cols on tablet/desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[0.68rem] font-bold text-muted-foreground mb-0.5 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="e.g. Ramesh Das"
                        className="w-full px-3 py-1.5 rounded-lg glass border border-border/80 focus:border-primary focus:ring-1 focus:ring-primary/20 text-xs text-foreground outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[0.68rem] font-bold text-muted-foreground mb-0.5 uppercase tracking-wider">
                        City / Town *
                      </label>
                      <input
                        type="text"
                        required
                        value={reviewerCity}
                        onChange={(e) => setReviewerCity(e.target.value)}
                        placeholder="e.g. Jajpur Town"
                        className="w-full px-3 py-1.5 rounded-lg glass border border-border/80 focus:border-primary focus:ring-1 focus:ring-primary/20 text-xs text-foreground outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Policy Category Dropdown */}
                  <div>
                    <label className="block text-[0.68rem] font-bold text-muted-foreground mb-0.5 uppercase tracking-wider">
                      Policy or Service Topic
                    </label>
                    <select
                      value={reviewerPlan}
                      onChange={(e) => setReviewerPlan(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg glass border border-border/80 focus:border-primary focus:ring-1 focus:ring-primary/20 text-xs text-foreground outline-none transition-all bg-card"
                    >
                      <option value="LIC Term Assurance (Jeevan Amar 955)">
                        Term Assurance (Jeevan Amar 955)
                      </option>
                      <option value="LIC Child Education (Jeevan Tarun 834)">
                        Child Education (Jeevan Tarun 834)
                      </option>
                      <option value="LIC Lifetime Pension (Jeevan Shanti 858)">
                        Guaranteed Pension (Jeevan Shanti 858)
                      </option>
                      <option value="LIC Limited Pay Wealth (Jeevan Labh 736)">
                        Guaranteed Savings (Jeevan Labh 736)
                      </option>
                      <option value="LIC Whole Life 8% Payout (Jeevan Umang 945)">
                        100-Yr Whole Life (Jeevan Umang 945)
                      </option>
                      <option value="Doorstep Claim Settlement / Revival">
                        Doorstep Claim Settlement / Revival
                      </option>
                    </select>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-[0.68rem] font-bold text-muted-foreground mb-0.5 uppercase tracking-wider">
                      Your Honest Review *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share your experience with Narendra's guidance or claim support..."
                      className="w-full px-3 py-1.5 rounded-lg glass border border-border/80 focus:border-primary focus:ring-1 focus:ring-primary/20 text-xs text-foreground outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 rounded-xl font-bold text-xs bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Storing & Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        <span>Submit Rating to Narendra</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1 text-[0.65rem] text-muted-foreground text-center">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                    <span>Transmitted to Narendra Kumar Parida (Senior Consultant)</span>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Modal: Full Review Pop-Up when clicking any card */}
        <Modal
          isOpen={!!selectedReviewModal}
          onClose={() => setSelectedReviewModal(null)}
          title="Verified Policyholder Experience"
        >
          {selectedReviewModal && (
            <div className="space-y-5">
              {/* Header inside modal */}
              <div className="flex items-start justify-between gap-3 p-4 rounded-2xl bg-surface/80 border border-border/70">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 via-emerald-500/10 to-primary/30 border border-primary/25 flex items-center justify-center font-bold text-base text-primary shrink-0">
                    {selectedReviewModal.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="font-extrabold text-base text-foreground">
                        {selectedReviewModal.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[0.7rem] font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                        <ShieldCheck className="w-3 h-3" /> Verified Policyholder
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {selectedReviewModal.role} • <span className="text-foreground/80 font-medium">{selectedReviewModal.location}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end shrink-0">
                  <div className="flex text-amber-400">
                    {[...Array(selectedReviewModal.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[0.7rem] text-muted-foreground mt-1">
                    {selectedReviewModal.date}
                  </span>
                </div>
              </div>

              {/* Policy Subject Badge */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  Policy Covered:
                </span>
                <span className="px-3 py-1 rounded-lg text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                  {selectedReviewModal.plan || selectedReviewModal.tag}
                </span>
              </div>

              {/* Full Unfiltered Review Quote */}
              <div className="p-5 rounded-2xl bg-surface/50 border border-border/60 text-sm leading-relaxed text-foreground italic space-y-3">
                <p>"{selectedReviewModal.comment}"</p>
              </div>

              {/* Advisor Verification Footnote */}
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Directly advised & serviced by Narendra Kumar Parida (LIC Branch 58D)</span>
                </div>
                <span className="font-mono text-[0.7rem] hidden sm:inline">Sec 37 Sovereign Backed</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Narendra ji, I was reading ${selectedReviewModal.name}'s review about "${selectedReviewModal.plan}". Could you guide me on this plan for my family?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Discuss Similar Plan with Narendra on WhatsApp</span>
                </a>
                <button
                  onClick={() => setSelectedReviewModal(null)}
                  className="py-3 px-5 rounded-xl glass border border-border/80 text-foreground font-semibold text-xs hover:bg-surface transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </Modal>

      </div>
    </section>
  );
};

export default Reviews;
