import { ArrowUpRight, Sparkles, Layers, ShieldCheck, HeartHandshake, ArrowRight, Calculator, CheckCircle2, Filter, Eye } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { BentoGrid, BentoCard } from "../components/MagicBento.jsx";
import Reveal from "../components/Reveal";
import { useState } from "react";
import Modal from "../components/Modal";
import { advisorProfile } from "../data/insuranceData";

const filterCategories = [
  { id: "all", label: "All Plans", count: 12 },
  { id: "term", label: "Term Assurance", color: "blue", count: 2 },
  { id: "child", label: "Child Education", color: "emerald", count: 2 },
  { id: "savings", label: "Guaranteed Savings", color: "amber", count: 4 },
  { id: "pension", label: "Pension & Annuity", color: "purple", count: 1 },
  { id: "ulip", label: "Market Linked (ULIP)", color: "indigo", count: 2 },
  { id: "servicing", label: "Policy Servicing", color: "cyan", count: 1 },
];

const solutions = [
  {
    id: "jeevan-amar-955",
    category: "term",
    planNumber: "Plan 955",
    themeColor: "blue",
    gradientClass: "from-blue-600/30 via-indigo-900/20 to-background",
    badgeClass: "bg-blue-500/10 text-blue-500 border-blue-500/25",
    borderHover: "hover:border-blue-500/50 hover:shadow-blue-500/10",
    title: "LIC New Jeevan Amar — Plan 955",
    subtitle: "Offline Term Insurance (Get ₹1 Cr Cover from ₹22/day)",
    description:
      "Pure offline term insurance offering high sum assured rebates, non-smoker rates, and level or increasing sum assured options.",
    details:
      "LIC New Jeevan Amar (Plan 955) is an offline pure term assurance plan designed to protect your family's financial future. Rates start at just ₹22/day (at Age 20) for ₹1 Crore life insurance. It offers Level Sum Assured or Increasing Sum Assured (rises 10% per year from 6th to 10th year), regular, limited (5 or 10 yrs) or single premium paying terms, and accidental rider benefits.",
    features: [
      "Get ₹1 Crore Cover from ₹22/day (Age 20), ₹25/day (Age 30), ₹44/day (Age 40)",
      "Entry Age: 18 to 65 Years | Maximum Maturity Age: 80 Years",
      "Minimum Sum Assured: ₹25 Lakhs (No upper limit)",
      "Option 1: Level Sum Assured | Option 2: Increasing Sum Assured",
      "Flexible Premium Paying Terms: Regular, 5/10 Yrs Limited, or Single Pay",
      "Death Benefit payable as Lump Sum or in 5, 10, or 15 year Installments"
    ],
    suitability: "Salaried breadwinners, business owners, professionals with home loans and dependents.",
    image: "/images/plans/jeevan-amar-955.jpg",
    tags: ["Plan 955", "₹1 Cr from ₹22/day", "Level/Increasing Sum Assured", "Sec 80C"],
    consultationSubject: "Jeevan Amar Term Cover (Plan 955)",
  },
  {
    id: "jeevan-raksha-894",
    category: "term",
    planNumber: "Plan 894",
    themeColor: "blue",
    gradientClass: "from-sky-600/30 via-blue-900/20 to-background",
    badgeClass: "bg-sky-500/10 text-sky-500 border-sky-500/25",
    borderHover: "hover:border-sky-500/50 hover:shadow-sky-500/10",
    title: "LIC Jeevan Raksha — Plan 894",
    subtitle: "Pure Risk Life Protection (Because Your Family Matters)",
    description:
      "A pure risk plan designed to provide complete financial security to your loved ones in your absence with affordable premiums.",
    details:
      "LIC Jeevan Raksha (Plan 894, UIN: 512N368V01) is engineered for absolute peace of mind. It focuses on shielding your family's dreams with high financial cover at budget-friendly rates. The policy allows flexible term choices, income tax exemptions under prevailing IT rules, and direct claim settlement support.",
    features: [
      "Pure Risk Life Cover: Guaranteed financial protection for family",
      "Affordable Premiums: High sum assured at reasonable cost",
      "Flexible Policy Terms: Tailored to your active working years",
      "Protection for Family's Dreams: Never let future education or marriage stall",
      "Tax Benefits under prevailing Income Tax laws",
      "Statutory Central Government Sovereign Guarantee under Sec 37"
    ],
    suitability: "Young families, sole earners, and individuals seeking affordable pure life risk protection.",
    image: "/images/plans/jeevan-raksha-894.jpg",
    tags: ["Plan 894", "Pure Risk Plan", "Affordable Premiums", "Family Shield"],
    consultationSubject: "Jeevan Raksha (Plan 894)",
  },
  {
    id: "jeevan-tarun-834",
    category: "child",
    planNumber: "Plan 834",
    themeColor: "emerald",
    gradientClass: "from-emerald-600/30 via-teal-900/20 to-background",
    badgeClass: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
    borderHover: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    title: "LIC Jeevan Tarun — Plan 834 / 934",
    subtitle: "Child Money Back Policy (Future Ready for College)",
    description:
      "Flexible money back plan for children aged 90 days to 12 years with 4 milestone survival benefit options at ages 20 to 24.",
    details:
      "LIC Jeevan Tarun (Plan 834/934) makes your child future-ready for higher education (engineering, medical, MBA, overseas). Parents pay premiums until the child turns 20 (PPT = 20 - entry age). During crucial college years (ages 20 to 24), the child receives guaranteed annual survival payouts, followed by the remaining maturity benefit plus simple reversionary and final bonuses at age 25.",
    features: [
      "Child Entry Age: 90 days to 12 Years | Maturity Age: Fixed at 25 Years",
      "Premium Paying Term (PPT): 20 minus Child's entry age (e.g., pay 16 yrs if child is 4)",
      "Option 1: No Survival Payouts, 100% of Sum Assured at Age 25",
      "Option 2: 5% Sum Assured yearly (ages 20–24) + 75% at Maturity",
      "Option 3: 10% Sum Assured yearly (ages 20–24) + 50% at Maturity",
      "Option 4: 15% Sum Assured yearly (ages 20–24) + 25% at Maturity",
      "Inbuilt Premium Waiver Benefit (PWB) available on proposer's life"
    ],
    suitability: "Parents and grandparents planning guaranteed college fees and higher education funds.",
    image: "/images/plans/jeevan-tarun-834.jpg",
    tags: ["Plan 834", "Child Money Back", "Ages 20–24 Payouts", "PWB Benefit"],
    consultationSubject: "Child Education Planning (Jeevan Tarun)",
  },
  {
    id: "jeevan-lakshya-833",
    category: "child",
    planNumber: "Plan 833",
    themeColor: "emerald",
    gradientClass: "from-teal-600/30 via-emerald-900/20 to-background",
    badgeClass: "bg-teal-500/10 text-teal-500 border-teal-500/25",
    borderHover: "hover:border-teal-500/50 hover:shadow-teal-500/10",
    title: "LIC Jeevan Lakshya — Plan 833 / 933",
    subtitle: "Child Education & Family Income Protection (Kanyadan)",
    description:
      "Guarantees 10% annual income benefit for child's school/college fees plus full maturity sum assured with bonuses, even in parent's absence.",
    details:
      "LIC Jeevan Lakshya (Plan 833, UIN: 512N297V01) provides unprecedented security for a child's aspirations. Premium Paying Term is 3 years less than Policy Term. If an untimely demise of the parent occurs, all future premiums are immediately waived, 10% of the Basic Sum Assured is paid annually to the family for living and education costs until maturity, and the full Sum Assured plus Simple Reversionary Bonuses and Final Additional Bonus is paid on the maturity date.",
    features: [
      "Limited PPT: Pay 3 years less than Policy Term (e.g., pay 18 yrs for 21 yr term)",
      "Annual Income Benefit: 10% of Sum Assured every year from date of death to maturity",
      "Maturity Guarantee: Full Sum Assured + Bonuses paid at maturity regardless of survival",
      "Policy Terms: 13 to 25 Years | Age Eligibility: 18 to 50 Years",
      "Accidental Death & Disability Benefit and New Term Assurance Rider options",
      "Section 80C premium deduction and Section 10(10D) 100% tax-free maturity"
    ],
    suitability: "Parents wanting to guarantee their child's dreams even if they are not around.",
    image: "/images/plans/jeevan-lakshya-833.jpg",
    tags: ["Plan 833", "10% Annual Fee Payout", "Future Premiums Waived", "Full Maturity Paid"],
    consultationSubject: "Child Education (Jeevan Lakshya)",
  },
  {
    id: "jeevan-labh-736",
    category: "savings",
    planNumber: "Plan 736",
    themeColor: "amber",
    gradientClass: "from-amber-600/30 via-yellow-900/20 to-background",
    badgeClass: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    borderHover: "hover:border-amber-500/50 hover:shadow-amber-500/10",
    title: "LIC Jeevan Labh — Plan 736 / 936",
    subtitle: "Premium Stops, Benefits Go On! (Limited Pay Savings)",
    description:
      "Limited premium paying savings plan offering high declared bonuses and sovereign safety with short payment tenures.",
    details:
      "LIC Jeevan Labh (Plan 736, UIN: 512N304V03) is one of India's top-selling savings policies. You pay premiums for a limited number of years while life cover continues for the entire policy term. Three flexible combinations: Pay 10 yrs for 16-yr term, Pay 15 yrs for 21-yr term, or Pay 16 yrs for 25-yr term. High reversionary bonus accumulation provides extraordinary capital growth.",
    features: [
      "Term 16 Yrs -> Pay only 10 Yrs | Term 21 Yrs -> Pay only 15 Yrs | Term 25 Yrs -> Pay only 16 Yrs",
      "Entry Age: 8 to 59 Years | Minimum Basic Sum Assured: ₹2,00,000 (No limit)",
      "High Bonus Participation: Highest statutory bonus declarations in LIC endowment suite",
      "Comprehensive Life Cover: Risk coverage remains active throughout the entire term",
      "Policy Loan facility available after 2 full premium payment years",
      "100% Tax Exemption on maturity proceeds under Section 10(10D)"
    ],
    suitability: "Individuals seeking disciplined savings with shorter payment periods and high guaranteed returns.",
    image: "/images/plans/jeevan-labh-736.jpeg",
    tags: ["Plan 736", "Limited Pay (10/15/16 Yrs)", "High Bonus", "Sec 10(10D)"],
    consultationSubject: "Jeevan Labh Savings Plan (Plan 736)",
  },
  {
    id: "jeevan-anand-715",
    category: "savings",
    planNumber: "Plan 715",
    themeColor: "amber",
    gradientClass: "from-amber-600/30 via-orange-900/20 to-background",
    badgeClass: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    borderHover: "hover:border-amber-500/50 hover:shadow-amber-500/10",
    title: "LIC New Jeevan Anand — Plan 715 / 915",
    subtitle: "One Plan. Dual Benefit. (Endowment + Whole Life Cover)",
    description:
      "Iconic 'Zindagi Ke Saath Bhi, Zindagi Ke Baad Bhi' plan offering full maturity amount plus lifetime risk cover till age 100.",
    details:
      "LIC New Jeevan Anand (Plan 715/915) is India's most celebrated combination plan. It provides financial security today through annual savings and guaranteed maturity benefit. After the policy matures and the full sum assured plus bonuses is credited into your bank account, your 100% life insurance cover continues without paying any additional premium up to age 100 or demise.",
    features: [
      "Dual Benefit: Substantial maturity payout + Permanent lifetime life cover",
      "Life cover continues even after full maturity amount has been paid",
      "Participating in LIC statutory reversionary bonuses and final additional bonus",
      "Flexible Policy Terms: 15 to 35 Years | Entry Age: 18 to 50 Years",
      "Optional Accidental Death and Disability Benefit Rider",
      "Estate Creation: Pass on a 100% tax-free financial legacy to your children"
    ],
    suitability: "Breadwinners seeking safe savings along with permanent lifetime estate creation for heirs.",
    image: "/images/plans/jeevan-anand-715.jpg",
    tags: ["Plan 715", "Lifetime Cover", "Dual Benefit", "Zindagi Ke Saath & Baad"],
    consultationSubject: "New Jeevan Anand (Plan 715)",
  },
  {
    id: "single-endowment-717",
    category: "savings",
    planNumber: "Plan 717",
    themeColor: "amber",
    gradientClass: "from-yellow-600/30 via-amber-900/20 to-background",
    badgeClass: "bg-yellow-500/10 text-yellow-500 border-yellow-500/25",
    borderHover: "hover:border-yellow-500/50 hover:shadow-yellow-500/10",
    title: "LIC Single Premium Endowment — Plan 717",
    subtitle: "One-Time Investment, Lifetime Security",
    description:
      "Single premium non-linked, participating savings cum protection plan with guaranteed maturity and reversionary bonuses.",
    details:
      "LIC Single Premium Endowment Plan 717 allows you to invest a lump sum surplus once and enjoy guaranteed maturity returns along with life insurance protection throughout the chosen tenure (10 to 25 years). It offers reversionary bonuses declared by LIC, death cover of 105% (age <8) or 125% (age >=8) of single premium, and loan facilities.",
    features: [
      "Single Premium Payment: One-time investment with zero recurring premium liability",
      "Guaranteed Maturity Benefit: Sum Assured + Vested Reversionary Bonuses",
      "Death Benefit: 105% of single premium (<8 yrs) or 125% of single premium (>=8 yrs)",
      "Policy Terms: 10 to 25 Years | Entry Age: 90 days to 65 Years",
      "Policy loan available immediately after 1 year of policy completion",
      "Backed by Government of India Sovereign Guarantee under Section 37"
    ],
    suitability: "Individuals with lump sum savings, business profits, agricultural income, or inheritance.",
    image: "/images/plans/single-endowment-717.jpg",
    tags: ["Plan 717", "Single Premium", "One-Time Deposit", "Reversionary Bonus"],
    consultationSubject: "Single Premium Endowment (Plan 717)",
  },
  {
    id: "jeevan-umang-945",
    category: "savings",
    planNumber: "Plan 945",
    themeColor: "amber",
    gradientClass: "from-amber-600/30 via-stone-900/20 to-background",
    badgeClass: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    borderHover: "hover:border-amber-500/50 hover:shadow-amber-500/10",
    title: "LIC Jeevan Umang — Plan 945",
    subtitle: "The 100-Year Whole Life Plan (8% Annual Guaranteed Payout)",
    description:
      "Whole life assurance plan guaranteeing an annual cash payout equal to 8% of Sum Assured every year after PPT until age 99.",
    details:
      "LIC Jeevan Umang (Plan 945, UIN: 512N312V02) is a flagship 100-year whole life plan. Choose a premium paying term of 15, 20, 25, or 30 years. From the end of your premium paying term up to age 99, LIC guarantees an annual survival benefit of 8% of the Basic Sum Assured paid tax-free into your bank account. Upon surviving to age 100 or demise, the full Basic Sum Assured plus bonuses is paid.",
    features: [
      "Guaranteed 8% of Basic Sum Assured paid every single year for life",
      "Annual survival payout starts right after premium paying term completes",
      "100% Tax-Free regular income under Section 10(10D)",
      "Whole life risk cover up to age 100 with participating bonuses",
      "Premium Paying Terms: 15, 20, 25, or 30 Years | Entry Age: 90 days to 55 Years",
      "Loan facility available to meet emergency financial requirements"
    ],
    suitability: "Families seeking an unbroken annual cashflow for retirement and permanent family wealth generation.",
    image: "/images/plans/jeevan-umang-945.jpg",
    tags: ["Plan 945", "100-Year Plan", "8% Annual Income", "Whole Life Cover"],
    consultationSubject: "Jeevan Umang 8% Income (Plan 945)",
  },
  {
    id: "jeevan-shanti-858",
    category: "pension",
    planNumber: "Plan 858",
    themeColor: "purple",
    gradientClass: "from-purple-600/30 via-violet-900/20 to-background",
    badgeClass: "bg-purple-500/10 text-purple-500 border-purple-500/25",
    borderHover: "hover:border-purple-500/50 hover:shadow-purple-500/10",
    title: "LIC New Jeevan Shanti — Plan 858",
    subtitle: "Lifetime Guaranteed Monthly Income (Single Premium Annuity)",
    description:
      "Single-premium deferred annuity locking in guaranteed lifelong regular pension payouts with 100% return of capital to nominees.",
    details:
      "LIC New Jeevan Shanti (Plan 858, UIN: 512N338V04) gives you complete retirement peace. Deposit once and defer your pension from 1 to 12 years. Annuity rates are guaranteed from day one and locked forever—never decreasing even if bank FD interest rates crash. Options for Single Life or Joint Life covering your spouse, with 100% Return of Purchase Price (ROP) to nominees upon demise.",
    features: [
      "Single Premium: One-time investment with lifelong guaranteed monthly or annual pension",
      "Guaranteed Annuity Rates: Fixed at inception, completely immune to future rate cuts",
      "Deferment Period: 1 to 12 Years (longer deferment yields significantly higher pension)",
      "Joint Life Option: Pension continues to spouse for life after primary annuitant",
      "100% Return of Purchase Price: Capital returned tax-free to family nominees",
      "Loan facility available after 3 months from policy issuance"
    ],
    suitability: "Retirees, professionals aged 30–79 planning lifelong monthly pension, and senior citizens.",
    image: "/images/plans/jeevan-shanti-858.jpg",
    tags: ["Plan 858", "Guaranteed Pension", "Deferred Annuity", "100% Capital Return"],
    consultationSubject: "Jeevan Shanti Pension Plan (Plan 858)",
  },
  {
    id: "protection-plus-886",
    category: "ulip",
    planNumber: "Plan 886",
    themeColor: "indigo",
    gradientClass: "from-indigo-600/30 via-blue-900/20 to-background",
    badgeClass: "bg-indigo-500/10 text-indigo-500 border-indigo-500/25",
    borderHover: "hover:border-indigo-500/50 hover:shadow-indigo-500/10",
    title: "LIC Protection Plus — Plan 886",
    subtitle: "Unit-Linked Savings Plan with 6 Fund Options & Life Cover",
    description:
      "Market-linked savings combining top-up flexibility, 6 fund choices including Nifty 50/100, and life cover up to 40x annualized premium.",
    details:
      "LIC Protection Plus (Plan 886, UIN: 512L361V01) combines the dual power of SIIP and Index Plus. Choose policy terms of 10, 15, 20, or 25 years with limited premium payment of 5, 7, 10, or 15 years. Choose between 6 fund options (Bond, Secured, Balanced, Growth, Flexi Growth [Nifty 100], and Flexi Smart Growth [Nifty 50]). Switch funds anytime with zero short-term capital gains tax.",
    features: [
      "6 Fund Options: Debt Bond (100%), Balanced (30–70%), Flexi Smart Growth (Nifty 50)",
      "Limited Pay Flexibility: 25-yr term with just 5, 7, 10, or 15 year premium payment",
      "High Risk Cover: 7x to 40x annualized premium based on entry age (18 to 65 yrs)",
      "Top-Up Facility: Add extra premium anytime with 1.25x top-up risk cover",
      "Switch Funds Anytime: Shift between debt and equity without paying capital gains tax",
      "Tax Free Maturity: Annual premiums up to ₹2,50,000 enjoy 100% tax-free maturity"
    ],
    suitability: "Individuals seeking market-linked equity wealth creation backed by life insurance protection.",
    image: "/images/plans/protection-plus-886.jpg",
    tags: ["Plan 886", "6 Fund Choices", "Nifty 50/100 Index", "7x–40x Life Cover"],
    consultationSubject: "Protection Plus ULIP (Plan 886)",
  },
  {
    id: "index-plus-873",
    category: "ulip",
    planNumber: "Plan 873",
    themeColor: "indigo",
    gradientClass: "from-blue-600/30 via-indigo-900/20 to-background",
    badgeClass: "bg-blue-500/10 text-blue-500 border-blue-500/25",
    borderHover: "hover:border-blue-500/50 hover:shadow-blue-500/10",
    title: "LIC Index Plus — Plan 873",
    subtitle: "Benefit of Life Cover with Nifty Index Market Returns",
    description:
      "Affordable unit-linked savings plan starting at just ₹2,500/month investing up to 100% in NIFTY 50 and NIFTY 100 stocks.",
    details:
      "LIC Index Plus (Plan 873, UIN: 512L354V01) fast forwards your market returns by combining essential life cover with disciplined index investing. Start with premiums as low as ₹2,500/month. Invest up to 100% in leading bluechip companies of NIFTY 50 or NIFTY 100 with guaranteed additions added directly to your unit account at specified policy durations.",
    features: [
      "Start with Monthly premium as low as ₹2,500/- (Quarterly/Half-Yearly/Yearly modes)",
      "Choice of 2 Pure Index Funds: Flexi Smart Growth (NIFTY 50) & Flexi Growth (NIFTY 100)",
      "Guaranteed Additions credited directly to your policy at key duration milestones",
      "Life Cover Protection throughout policy tenure with optional accident riders",
      "Partial withdrawals allowed after completion of 5-year lock-in period",
      "Transparent Net Asset Value (NAV) tracking via official LIC mobile apps"
    ],
    suitability: "Salaried youth and equity investors seeking index returns with life risk cover.",
    image: "/images/plans/index-plus-873.jpeg",
    tags: ["Plan 873", "NIFTY 50 & 100", "₹2,500/mo Start", "Guaranteed Additions"],
    consultationSubject: "Index Plus (Plan 873)",
  },
  {
    id: "policy-servicing",
    category: "servicing",
    planNumber: "Free Camps",
    themeColor: "cyan",
    gradientClass: "from-cyan-600/30 via-sky-900/20 to-background",
    badgeClass: "bg-cyan-500/10 text-cyan-500 border-cyan-500/25",
    borderHover: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    title: "Doorstep Policy Servicing & 100% Claim Support",
    subtitle: "Free Assistance for Any Existing LIC Policy (Doorstep & Branch)",
    description:
      "Free doorstep policy revival, address & nomination updates, bank NEFT linking, and personalized death/maturity claim assistance.",
    details:
      "Narendra Kumar Parida conducts on-ground Free Policy Servicing Camps across Jajpur Town and surrounding regions. Regardless of which agent or branch originally issued your policy, get comprehensive assistance with lapsed policy revival, policy loan processing, branch transfers, and 100% claim settlement assistance.",
    features: [
      "Lapsed Policy Revival with special concession guidance",
      "Free Policy Servicing Camps across Jajpur Town and Odisha",
      "Bank NEFT & KYC registration for direct maturity payout",
      "Change in nomination, address update, and mode change",
      "Personal doorstep guidance during unfortunate death claims",
      "100% Free guidance — zero service fee for policyholders"
    ],
    suitability: "Any policyholder across Odisha and India needing policy revival, servicing, or claim settlement.",
    image: "/achievements/camp-servicing.jpeg",
    tags: ["Free Camps", "Jajpur Town", "Policy Revival", "100% Claim Support"],
    consultationSubject: "Existing Policy Assistance",
  },
];

export const Projects = () => {
  const [activeSolution, setActiveSolution] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredSolutions = selectedFilter === "all"
    ? solutions
    : solutions.filter((item) => item.category === selectedFilter);

  const handleInquire = (solution) => {
    setActiveSolution(null);
    if (window.lenis) {
      window.lenis.scrollTo("#contact", { offset: -60, duration: 1.1 });
    } else {
      const contactSection = document.querySelector("#contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
    const selectElement = document.querySelector("#interest-select");
    if (selectElement && solution?.id) {
      selectElement.value = solution.id;
    }
  };

  const handleScrollToCalculator = () => {
    if (window.lenis) {
      window.lenis.scrollTo("#calculator", { offset: -60, duration: 1.1 });
    } else {
      const calcSection = document.querySelector("#calculator");
      if (calcSection) {
        calcSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="solutions" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <Reveal className="text-center mx-auto max-w-3xl mb-12">
          <span className="text-secondary-foreground text-sm font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Official LIC Product Suite
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4 text-secondary-foreground">
            Solutions that <span className="bg-gradient-to-r from-primary via-blue-500 to-emerald-500 bg-clip-text text-transparent">Fund Higher Education & Protect Families.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Every solution is backed by the Sovereign Guarantee of the Government of India under Section 37 of the LIC Act. Filter by your family's priority below.
          </p>

          {/* Quick link to interactive calculator */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleScrollToCalculator}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-md transform hover:scale-105"
            >
              <Calculator className="w-4 h-4" />
              <span>Try Interactive Life Cover & Pension Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Reveal>

        {/* Interactive Filter Pills */}
        <Reveal direction="up" className="max-w-5xl mx-auto mb-8 sm:mb-12">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-2xl glass border border-border/80 shadow-sm">
            {filterCategories.map((filter) => {
              const isActive = selectedFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-[0.7rem] sm:text-xs font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-105"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface/60"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className={`text-[0.6rem] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                  }`}>
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Solutions Bento Grid */}
        <Reveal direction="up" className="w-full">
          <BentoGrid 
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 items-stretch"
            enableSpotlight={false}
            spotlightRadius={420}
            glowColor="32, 178, 166"
          >
            {filteredSolutions.map((item) => (
              <div key={item.id} className="h-full">
                <BentoCard
                  className={`group project-bento-card animated-card-border rounded-2xl h-full cursor-pointer flex flex-col justify-between transition-all duration-500 ${item.borderHover}`}
                  enableStars={false}
                  enableBorderGlow={false}
                  enableTilt={false}
                  enableMagnetism={false}
                  clickEffect={false}
                  onClick={() => setActiveSolution(item)}
                >
                  <div className="relative z-10 flex h-full flex-col">
                    
                    {/* Visual Card Banner with Vibrant Gradient & Icon Badges */}
                    <div className={`relative overflow-hidden h-40 rounded-t-2xl bg-gradient-to-br ${item.gradientClass} border-b border-border/40 flex items-center justify-center`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const fallback = e.currentTarget.parentElement?.querySelector(".img-fallback");
                          if (fallback) fallback.classList.remove("hidden");
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {/* Styled Fallback / Placeholder Banner */}
                      <div className="img-fallback hidden absolute inset-0 bg-gradient-to-br from-primary/15 via-surface/95 to-background flex flex-col items-center justify-center p-4 text-center">
                        <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-2 shadow-inner group-hover:scale-110 transition-transform">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold text-foreground line-clamp-1">{item.title}</span>
                        <span className="text-[0.65rem] text-primary uppercase font-bold tracking-wider">{item.planNumber}</span>
                        <span className="text-[0.6rem] text-muted-foreground mt-1">Click to view official details</span>
                      </div>

                      {/* Overlay Gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-card/70 via-card/10 to-transparent opacity-40 dark:opacity-70 pointer-events-none" />
                      
                      {/* Plan Tag */}
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[0.62rem] font-bold border backdrop-blur-md ${item.badgeClass}`}>
                          {item.planNumber}
                        </span>
                      </div>

                      {/* Hover CTA Indicator */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/30 backdrop-blur-[2px]">
                        <span className="px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg flex items-center gap-1.5 transform group-hover:scale-105 transition-transform">
                          <Eye className="w-3.5 h-3.5" /> View Details
                        </span>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <ArrowUpRight
                            className="w-4 h-4 text-muted-foreground group-hover:text-primary
                            group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0 mt-0.5"
                          />
                        </div>
                        <p className="text-[0.72rem] font-medium text-primary">
                          {item.subtitle}
                        </p>
                        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-border/40 flex flex-wrap gap-1">
                        {item.tags.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="px-2 py-0.5 rounded-md bg-surface text-[0.65rem] font-medium border border-border/50 text-muted-foreground group-hover:border-primary/40 group-hover:text-primary transition-all duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </BentoCard>
              </div>
            ))}
          </BentoGrid>
        </Reveal>

      </div>

      {/* Solution Detail Modal */}
      <Modal
        isOpen={!!activeSolution}
        onClose={() => setActiveSolution(null)}
        title={activeSolution?.title}
        size="lg"
      >
        <div className="space-y-6">
          {/* Official LIC Poster Frame */}
          <div className={`relative rounded-2xl overflow-hidden border border-border/80 bg-slate-950/70 flex items-center justify-center p-2 sm:p-3 shadow-2xl`}>
            <img 
              src={activeSolution?.image} 
              alt={activeSolution?.title} 
              className="max-h-[250px] sm:max-h-[440px] w-auto max-w-full object-contain rounded-xl shadow-md"
            />
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[0.62rem] sm:text-[0.68rem] text-white font-bold border border-white/20">
              Official LIC Brochure Poster
            </div>
            <a 
              href={activeSolution?.image}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 right-3 bg-black/70 hover:bg-black/90 backdrop-blur-md px-3 py-1 rounded-full text-[0.68rem] text-primary hover:text-white font-bold border border-primary/40 transition-all"
            >
              Open Full Image ↗
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-5">
              <div className="space-y-2">
                <h4 className="text-lg sm:text-xl font-bold flex items-center gap-2 text-foreground">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Plan Overview & Architecture
                </h4>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  {activeSolution?.details}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-lg sm:text-xl font-bold flex items-center gap-2 text-foreground">
                  <Layers className="w-5 h-5 text-primary" />
                  Salient Policyholder Features
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {activeSolution?.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground/90 bg-primary/5 p-3 rounded-xl border border-primary/10 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeSolution?.suitability && (
                <div className="p-3.5 rounded-xl bg-secondary/30 border border-border text-xs sm:text-sm">
                  <span className="font-bold text-foreground">Recommended For: </span>
                  <span className="text-muted-foreground">{activeSolution.suitability}</span>
                </div>
              )}
            </div>

            <div className="space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="text-base font-bold flex items-center gap-2 text-foreground">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  Key Highlights
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeSolution?.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-surface rounded-lg border border-border text-xs font-semibold text-primary">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-600 dark:text-amber-400 font-medium">
                  Sovereign Guarantee: Capital and bonuses backed 100% by Central Government under Section 37.
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-border">
                <a 
                  href={`https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(`Hello Narendra ji, I was reviewing ${activeSolution?.title} on your website. Could you please share a detailed official illustration for my age?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 transition-all"
                >
                  <HeartHandshake className="w-4 h-4" /> Get Illustration on WhatsApp
                </a>
                <AnimatedBorderButton 
                  onClick={() => handleInquire(activeSolution)}
                  className="w-full justify-center gap-2 text-xs"
                >
                  Request Free Callback <ArrowRight className="w-3.5 h-3.5" />
                </AnimatedBorderButton>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  );
};

export default Projects;
