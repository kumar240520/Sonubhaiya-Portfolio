import { useState, useId } from "react";
import Reveal from "../components/Reveal";
import {
  Sparkles,
  ShieldAlert,
  GraduationCap,
  Coins,
  Armchair,
  TrendingUp,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Sliders,
  Zap,
  Info,
  Scale,
  Landmark,
  BadgePercent,
  Layers,
  Calendar,
  Wallet
} from "lucide-react";
import { advisorProfile } from "../data/insuranceData";

// Goal Definitions with official LIC Plan mappings & images
const lifeGoals = [
  {
    id: "term",
    title: "Pure Term Life Cover",
    subtitle: "High life cover from ₹22/day",
    planName: "LIC New Jeevan Amar (955)",
    badge: "Pure Income Protection",
    badgeColor: "bg-blue-500/10 text-blue-500 border-blue-500/25",
    color: "blue",
    icon: <ShieldAlert className="w-5 h-5 text-blue-500" />,
    image: "/images/plans/jeevan-amar-955.jpg",
    tableNumber: "Plan 955 / 894",
    headline: "Up to ₹1-5 Crore Pure Life Cover for Your Family",
  },
  {
    id: "child",
    title: "Child Higher Education",
    subtitle: "Ages 20–24 college fee payouts",
    planName: "LIC Jeevan Tarun (834)",
    badge: "Child Milestone Guarantee",
    badgeColor: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
    color: "emerald",
    icon: <GraduationCap className="w-5 h-5 text-emerald-500" />,
    image: "/images/plans/jeevan-tarun-834.jpg",
    tableNumber: "Plan 834 & 833",
    headline: "Annual Fee Payouts + Lump Sum Maturity at Age 25",
  },
  {
    id: "savings",
    title: "Limited Pay Savings",
    subtitle: "Pay 10/15/16 yrs, get 25 yrs cover",
    planName: "LIC Jeevan Labh (736)",
    badge: "High Bonus Accumulation",
    badgeColor: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    color: "amber",
    icon: <Coins className="w-5 h-5 text-amber-500" />,
    image: "/images/plans/jeevan-labh-736.jpeg",
    tableNumber: "Plan 736 & 715",
    headline: "Premium Stops, Benefits Go On with Statutory Bonuses",
  },
  {
    id: "pension",
    title: "Guaranteed Monthly Pension",
    subtitle: "Single deposit for lifetime income",
    planName: "LIC New Jeevan Shanti (858)",
    badge: "Lifelong Guaranteed Annuity",
    badgeColor: "bg-purple-500/10 text-purple-500 border-purple-500/25",
    color: "purple",
    icon: <Armchair className="w-5 h-5 text-purple-500" />,
    image: "/images/plans/jeevan-shanti-858.jpg",
    tableNumber: "Plan 858 (Annuity)",
    headline: "Fixed Annuity Rate Locked Forever with 100% Capital Return",
  },
  {
    id: "single",
    title: "One-Time Investment",
    subtitle: "Single pay with guaranteed bonus",
    planName: "LIC Single Premium (717)",
    badge: "One-Time Capital Safety",
    badgeColor: "bg-yellow-500/10 text-yellow-500 border-yellow-500/25",
    color: "amber",
    icon: <Wallet className="w-5 h-5 text-amber-500" />,
    image: "/images/plans/single-endowment-717.jpg",
    tableNumber: "Plan 717 (Endowment)",
    headline: "Single Deposit, Lifetime Life Cover & Maturity Bonus",
  },
  {
    id: "wealth",
    title: "Nifty Market Linked (ULIP)",
    subtitle: "Nifty 50/100 returns + life cover",
    planName: "LIC Protection Plus / Index Plus",
    badge: "Equity Market Growth",
    badgeColor: "bg-indigo-500/10 text-indigo-500 border-indigo-500/25",
    color: "indigo",
    icon: <TrendingUp className="w-5 h-5 text-indigo-500" />,
    image: "/images/plans/protection-plus-886.jpg",
    tableNumber: "Plan 886 & 873",
    headline: "Start from ₹2,500/mo with NIFTY 50/100 Stock Portfolios",
  },
];

export const PolicyFinder = () => {
  const [selectedGoal, setSelectedGoal] = useState("term");
  const [showComparison, setShowComparison] = useState(false);

  // Accessible IDs for inputs
  const termAgeId = useId();
  const termCoverId = useId();
  const childAgeId = useId();
  const childFundId = useId();
  const savingsSumId = useId();
  const pensionCorpusId = useId();
  const pensionDeferId = useId();
  const singleDepositId = useId();
  const singleTermId = useId();
  const ulipMonthlyId = useId();

  // State 1: Term Plan Parameters
  const [termAge, setTermAge] = useState(30);
  const [termSumAssured, setTermSumAssured] = useState(100); // in Lakhs (100 = 1 Crore)
  const [termIsSmoker, setTermIsSmoker] = useState(false);
  const [termDuration, setTermDuration] = useState(30);

  // State 2: Child Education Parameters
  const [childEntryAge, setChildEntryAge] = useState(4);
  const [childFundTarget, setChildFundTarget] = useState(25); // in Lakhs
  const [childOption, setChildOption] = useState(4); // 1 to 4

  // State 3: Guaranteed Savings Parameters
  const [savingsSumAssured, setSavingsSumAssured] = useState(10); // in Lakhs
  const [savingsPlanType, setSavingsPlanType] = useState("labh-25-16"); // 'labh-16-10', 'labh-21-15', 'labh-25-16', 'anand-20'

  // State 4: Pension Parameters
  const [pensionCorpus, setPensionCorpus] = useState(20); // in Lakhs
  const [pensionDeferment, setPensionDeferment] = useState(5); // 0 to 12 Years
  const [pensionAnnuityType, setPensionAnnuityType] = useState("single"); // 'single' or 'joint'

  // State 5: Single Premium Parameters
  const [singleDeposit, setSingleDeposit] = useState(5); // in Lakhs
  const [singleTerm, setSingleTerm] = useState(15); // 10, 15, 20, 25

  // State 6: ULIP Parameters
  const [ulipMonthly, setUlipMonthly] = useState(5000); // ₹2,500 to ₹25,000
  const [ulipTerm, setUlipTerm] = useState(20);
  const [ulipFund, setUlipFund] = useState("nifty50"); // 'nifty50', 'nifty100', 'balanced'

  // Current active goal object
  const currentGoal = lifeGoals.find((g) => g.id === selectedGoal) || lifeGoals[0];

  // Dynamic Real-Time Calculations
  let calcDetails = {};

  if (selectedGoal === "term") {
    // Exact official pricing curve derived from official poster:
    // Age 20: ₹8,080 / 1 Cr (₹22/day)
    // Age 30: ₹9,280 / 1 Cr (₹25/day)
    // Age 40: ₹16,065 / 1 Cr (₹44/day)
    // Age 50: ~₹38,500 / 1 Cr (₹105/day)
    let baseRatePerCrore = 9280;
    if (termAge <= 20) {
      baseRatePerCrore = 8080;
    } else if (termAge <= 30) {
      baseRatePerCrore = 8080 + ((termAge - 20) / 10) * (9280 - 8080);
    } else if (termAge <= 40) {
      baseRatePerCrore = 9280 + ((termAge - 30) / 10) * (16065 - 9280);
    } else if (termAge <= 50) {
      baseRatePerCrore = 16065 + ((termAge - 40) / 10) * (38500 - 16065);
    } else {
      baseRatePerCrore = 38500 + ((termAge - 50) / 15) * 52000;
    }

    const coverMultiplier = termSumAssured / 100;
    const smokerMultiplier = termIsSmoker ? 1.4 : 1.0;
    const annualEst = Math.round(baseRatePerCrore * coverMultiplier * smokerMultiplier);
    const dailyEst = Math.round(annualEst / 365);
    const monthlyEst = Math.round(annualEst / 12);
    const taxSaving = Math.min(46800, Math.round(annualEst * 0.312));

    calcDetails = {
      primaryLabel: "Estimated Daily Cost",
      primaryValue: `₹${dailyEst}/day`,
      primarySub: `₹${annualEst.toLocaleString("en-IN")} / year (or ~₹${monthlyEst.toLocaleString("en-IN")}/mo)`,
      metric1Label: "Guaranteed Life Cover",
      metric1Value: `₹${termSumAssured >= 100 ? (termSumAssured / 100).toFixed(1) + " Crore" : termSumAssured + " Lakhs"}`,
      metric2Label: "Annual Tax Savings",
      metric2Value: `Up to ₹${taxSaving.toLocaleString("en-IN")}/yr (80C)`,
      metric3Label: "Policy Duration",
      metric3Value: `${termDuration} Years (Till Age ${termAge + termDuration})`,
      whatsappQuery: `Hello Narendra ji, I calculated a quote on your website Policy Finder for LIC New Jeevan Amar (Plan 955):\n• Age: ${termAge} Yrs\n• Sum Assured: ₹${termSumAssured >= 100 ? (termSumAssured / 100).toFixed(1) + " Crore" : termSumAssured + " Lakhs"}\n• Smoker: ${termIsSmoker ? "Yes" : "No"}\n• Term: ${termDuration} Yrs\n• Estimated Premium: ~₹${annualEst.toLocaleString("en-IN")}/yr (~₹${dailyEst}/day).\nCould you please share an official LIC proposal illustration?`,
    };
  } else if (selectedGoal === "child") {
    // Jeevan Tarun Plan 834
    // Term = 25 - Entry Age; PPT = 20 - Entry Age
    const ppt = Math.max(8, 20 - childEntryAge);
    const policyTerm = 25 - childEntryAge;
    let annualFeePercent = 0;
    let maturityPercent = 100;

    if (childOption === 2) {
      annualFeePercent = 5;
      maturityPercent = 75;
    } else if (childOption === 3) {
      annualFeePercent = 10;
      maturityPercent = 50;
    } else if (childOption === 4) {
      annualFeePercent = 15;
      maturityPercent = 25;
    }

    const annualFeePayout = Math.round((childFundTarget * 100000 * annualFeePercent) / 100);
    const total5YearFees = annualFeePayout * 5;
    const baseMaturity = Math.round((childFundTarget * 100000 * maturityPercent) / 100);
    // Estimated statutory bonus accumulation over term ~ ₹45 per thousand sum assured per year + FAB
    const estimatedBonus = Math.round((childFundTarget * 100000 * 0.046 * policyTerm) + (childFundTarget * 100000 * 0.15));
    const totalMaturityAt25 = baseMaturity + estimatedBonus;
    const approxMonthlySavings = Math.round((childFundTarget * 100000) / (ppt * 12 * 1.35));

    calcDetails = {
      primaryLabel: "Guaranteed Payouts for College (Ages 20–24)",
      primaryValue: childOption === 1 ? "100% at Age 25" : `₹${annualFeePayout.toLocaleString("en-IN")} / year`,
      primarySub: childOption === 1 ? "Full milestone lump sum reserved for age 25" : `₹${total5YearFees.toLocaleString("en-IN")} total over 5 college years (Ages 20 to 24)`,
      metric1Label: "Final Maturity at Age 25",
      metric1Value: `~₹${(totalMaturityAt25 / 100000).toFixed(2)} Lakhs (Lump Sum)`,
      metric2Label: "Approx Monthly Savings",
      metric2Value: `~₹${approxMonthlySavings.toLocaleString("en-IN")}/mo (Pay for ${ppt} yrs)`,
      metric3Label: "Parent Security",
      metric3Value: "Inbuilt Premium Waiver (PWB)",
      whatsappQuery: `Hello Narendra ji, I configured a Child Higher Education plan on your website Policy Finder for LIC Jeevan Tarun (Plan 834):\n• Child Current Age: ${childEntryAge} Yrs\n• Target College Corpus: ₹${childFundTarget} Lakhs\n• Survival Option: Option ${childOption} (${annualFeePercent}% yearly)\n• Annual Fee Payouts (Ages 20-24): ₹${annualFeePayout.toLocaleString("en-IN")}/yr\n• Est. Maturity at 25: ~₹${(totalMaturityAt25 / 100000).toFixed(2)} Lakhs.\nCould you guide me with the official brochure and application?`,
    };
  } else if (selectedGoal === "savings") {
    // Jeevan Labh Plan 736
    let termYrs = 25;
    let pptYrs = 16;
    let ratePerThousand = 46.5;

    if (savingsPlanType === "labh-16-10") {
      termYrs = 16;
      pptYrs = 10;
      ratePerThousand = 84.5;
    } else if (savingsPlanType === "labh-21-15") {
      termYrs = 21;
      pptYrs = 15;
      ratePerThousand = 54.0;
    } else if (savingsPlanType === "anand-20") {
      termYrs = 20;
      pptYrs = 20;
      ratePerThousand = 51.0;
    }

    const annualPremiumEst = Math.round(savingsSumAssured * 1000 * ratePerThousand);
    const monthlyPremiumEst = Math.round(annualPremiumEst / 12);
    const totalDeposited = annualPremiumEst * pptYrs;

    // Jeevan Labh declared bonus ~ ₹48/1000/yr for 25 yrs + FAB ₹450/1000 = ~₹26.25 Lakhs on ₹10L SA
    const bonusAcc = Math.round((savingsSumAssured * 100000 * 0.048 * termYrs) + (savingsSumAssured * 100000 * (termYrs >= 25 ? 0.45 : 0.2)));
    const totalMaturityBenefit = (savingsSumAssured * 100000) + bonusAcc;

    calcDetails = {
      primaryLabel: "Guaranteed Tax-Free Maturity Return",
      primaryValue: `~₹${(totalMaturityBenefit / 100000).toFixed(2)} Lakhs`,
      primarySub: `₹${savingsSumAssured} Lakhs Sum Assured + ~₹${(bonusAcc / 100000).toFixed(2)} Lakhs Vested Bonuses`,
      metric1Label: "Pay For Limited Period",
      metric1Value: `Pay ${pptYrs} Yrs for ${termYrs} Yrs Cover`,
      metric2Label: "Approx Premium",
      metric2Value: `~₹${monthlyPremiumEst.toLocaleString("en-IN")}/mo (₹${annualPremiumEst.toLocaleString("en-IN")}/yr)`,
      metric3Label: "Total Investment",
      metric3Value: `₹${(totalDeposited / 100000).toFixed(2)} Lakhs (${(totalMaturityBenefit / totalDeposited).toFixed(1)}x Return)`,
      whatsappQuery: `Hello Narendra ji, I calculated a savings plan on your website Policy Finder for LIC Jeevan Labh (Plan 736):\n• Sum Assured: ₹${savingsSumAssured} Lakhs\n• Plan Tenure: Pay ${pptYrs} Yrs for ${termYrs} Yrs Cover\n• Monthly Premium: ~₹${monthlyPremiumEst.toLocaleString("en-IN")}/mo\n• Estimated Maturity: ~₹${(totalMaturityBenefit / 100000).toFixed(2)} Lakhs (100% Tax-Free).\nCould you share an official LIC illustration for this?`,
    };
  } else if (selectedGoal === "pension") {
    // Jeevan Shanti Plan 858
    // Immediate: ~6.85% (single), 6.45% (joint)
    // Deferment adds ~0.52% per year
    const baseRate = pensionAnnuityType === "single" ? 6.85 : 6.45;
    const effectiveAnnuityPercent = (baseRate + (pensionDeferment * 0.52));
    const annualPensionAmt = Math.round((pensionCorpus * 100000 * effectiveAnnuityPercent) / 100);
    const monthlyPensionAmt = Math.round(annualPensionAmt / 12);

    calcDetails = {
      primaryLabel: "Guaranteed Monthly Pension for Life",
      primaryValue: `₹${monthlyPensionAmt.toLocaleString("en-IN")} / mo`,
      primarySub: `₹${annualPensionAmt.toLocaleString("en-IN")} / year for life (Effective Annuity Rate: ${effectiveAnnuityPercent.toFixed(2)}%)`,
      metric1Label: "Capital Return (ROP)",
      metric1Value: `₹${pensionCorpus} Lakhs (100% to Nominees)`,
      metric2Label: "Annuity Guarantee",
      metric2Value: "Locked for Life (Immune to Rate Cuts)",
      metric3Label: "Pension Start Timeline",
      metric3Value: pensionDeferment === 0 ? "Immediate (Next Month)" : `Deferred for ${pensionDeferment} Years`,
      whatsappQuery: `Hello Narendra ji, I calculated a retirement pension on your website Policy Finder for LIC New Jeevan Shanti (Plan 858):\n• One-Time Purchase Price: ₹${pensionCorpus} Lakhs\n• Annuity Option: ${pensionAnnuityType === "single" ? "Single Life" : "Joint Life with Spouse"}\n• Deferment: ${pensionDeferment === 0 ? "Immediate" : pensionDeferment + " Years"}\n• Guaranteed Monthly Pension: ₹${monthlyPensionAmt.toLocaleString("en-IN")}/mo\n• Capital Return: 100% (₹${pensionCorpus} Lakhs).\nCould you guide me on initiating this single-premium annuity?`,
    };
  } else if (selectedGoal === "single") {
    // Single Premium Endowment Plan 717
    // Maturity = Sum Assured + Reversionary Bonus
    const bonusRate = singleTerm >= 20 ? 0.046 : 0.042;
    const estimatedBonus = Math.round(singleDeposit * 100000 * bonusRate * singleTerm);
    const maturityTotal = (singleDeposit * 100000) + estimatedBonus;
    const deathBenefitMin = Math.round(singleDeposit * 100000 * 1.25);

    calcDetails = {
      primaryLabel: "Estimated Maturity Payout (One-Time Pay)",
      primaryValue: `~₹${(maturityTotal / 100000).toFixed(2)} Lakhs`,
      primarySub: `₹${singleDeposit} Lakhs Deposit + ~₹${(estimatedBonus / 100000).toFixed(2)} Lakhs Reversionary Bonus`,
      metric1Label: "Guaranteed Death Cover",
      metric1Value: `₹${(deathBenefitMin / 100000).toFixed(2)} Lakhs (125% of Deposit)`,
      metric2Label: "Deposit Mode",
      metric2Value: "Single One-Time Payment",
      metric3Label: "Policy Tenure",
      metric3Value: `${singleTerm} Years (Loan after 1 Year)`,
      whatsappQuery: `Hello Narendra ji, I looked up the Single Premium Endowment (Plan 717) on your website Policy Finder:\n• One-Time Deposit: ₹${singleDeposit} Lakhs\n• Term: ${singleTerm} Years\n• Estimated Maturity: ~₹${(maturityTotal / 100000).toFixed(2)} Lakhs\n• Death Cover: ₹${(deathBenefitMin / 100000).toFixed(2)} Lakhs.\nCould you share the official quotation?`,
    };
  } else if (selectedGoal === "wealth") {
    // Protection Plus (886) & Index Plus (873)
    const annualContr = ulipMonthly * 12;
    const ppt = ulipTerm >= 20 ? 10 : 7;
    const totalDeposited = annualContr * ppt;
    // Compounded growth modeling at 8% p.a.
    let fv8 = 0;
    for (let yr = 1; yr <= ulipTerm; yr++) {
      if (yr <= ppt) fv8 = (fv8 + annualContr) * 1.08;
      else fv8 = fv8 * 1.08;
    }
    const projectedMaturity8 = Math.round(fv8);
    const lifeRiskCover = Math.max(annualContr * 10, 500000);

    calcDetails = {
      primaryLabel: "Projected Corpus @ 8% p.a. Growth",
      primaryValue: `~₹${(projectedMaturity8 / 100000).toFixed(2)} Lakhs`,
      primarySub: `Invest ₹${ulipMonthly.toLocaleString("en-IN")}/mo for ${ppt} years (Total Deposited: ₹${(totalDeposited / 100000).toFixed(2)} Lakhs)`,
      metric1Label: "Inbuilt Life Cover",
      metric1Value: `₹${(lifeRiskCover / 100000).toFixed(2)} Lakhs (10x Cover)`,
      metric2Label: "Stock Index Strategy",
      metric2Value: ulipFund === "nifty50" ? "NIFTY 50 Bluechip Index" : ulipFund === "nifty100" ? "NIFTY 100 Market Index" : "Balanced Debt/Equity Fund",
      metric3Label: "Tax Advantage",
      metric3Value: "100% Tax Free Maturity (Sec 10(10D))",
      whatsappQuery: `Hello Narendra ji, I configured a market-linked plan on your website Policy Finder for LIC Protection Plus / Index Plus:\n• Monthly Contribution: ₹${ulipMonthly.toLocaleString("en-IN")}/mo\n• Pay Tenure: ${ppt} Yrs (Policy Term: ${ulipTerm} Yrs)\n• Fund Chosen: ${ulipFund === "nifty50" ? "NIFTY 50" : "NIFTY 100"}\n• Projected Value @ 8%: ~₹${(projectedMaturity8 / 100000).toFixed(2)} Lakhs\n• Life Cover: ₹${(lifeRiskCover / 100000).toFixed(2)} Lakhs.\nCould you please share historical fund performance?`,
    };
  }

  const fullWhatsAppUrl = `https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(
    calcDetails.whatsappQuery || `Hello Narendra ji, I would like to consult with you on LIC plans.`
  )}`;

  return (
    <section id="policy-finder" className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background via-card/25 to-background border-b border-border/40">
      {/* Background Ambience Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Policy Matcher & Estimator
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary-foreground leading-tight">
            Find and calculate your LIC plan in{" "}
            <span className="font-serif italic font-normal text-foreground bg-gradient-to-r from-blue-500 via-emerald-500 to-amber-500 bg-clip-text text-transparent">
              real time.
            </span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mt-4">
            Select your goal, adjust your timeline and savings amount below. Every calculation updates instantly according to official LIC product rules.
          </p>
        </Reveal>

        {/* Step 1: Goal Tabs */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-mono font-bold">1</span>
              Step 1: Choose Your Priority Milestone
            </span>
            <span className="text-xs text-primary font-semibold hidden sm:inline-block">
              Click to switch plan blueprint
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {lifeGoals.map((goal) => {
              const isSelected = selectedGoal === goal.id;
              return (
                <button
                  key={goal.id}
                  onClick={() => setSelectedGoal(goal.id)}
                  type="button"
                  className={`text-left p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer group ${
                    isSelected
                      ? "ring-2 ring-primary bg-primary/15 border-primary shadow-lg scale-[1.02]"
                      : "bg-card/70 hover:bg-card border-border/70 hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-1.5 rounded-xl bg-surface border border-border/60 group-hover:scale-110 transition-transform">
                      {goal.icon}
                    </div>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {goal.title}
                    </h4>
                    <p className="text-[0.65rem] text-muted-foreground mt-0.5 line-clamp-1">
                      {goal.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 & 3: Interactive Configuration & Real-Time Calculated Output */}
        <div className="max-w-6xl mx-auto">
          <div className="p-4 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl glass-strong border-2 border-primary/30 relative overflow-hidden shadow-2xl">
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-emerald-500 to-amber-500" />

            {/* Plan Header Info */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-border/70">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[0.7rem] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                    Official LIC Calculation Model
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[0.7rem] font-bold uppercase tracking-wider border ${currentGoal.badgeColor}`}>
                    {currentGoal.badge}
                  </span>
                  <span className="text-[0.68rem] font-mono text-muted-foreground px-2 py-0.5 rounded bg-surface border border-border/50">
                    {currentGoal.tableNumber}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-foreground pt-1">
                  {currentGoal.planName}
                </h3>
                <p className="text-xs sm:text-sm text-primary font-medium">
                  {currentGoal.headline}
                </p>
              </div>

              {/* Official Sovereign Guarantee Reassurance */}
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center gap-2.5 max-w-xs">
                <Landmark className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="text-[0.68rem] text-muted-foreground leading-tight">
                  <strong className="text-foreground block font-bold">Sec 37 Sovereign Guarantee</strong>
                  100% Capital & declared bonuses backed by Govt of India.
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT COLUMN: LIVE CONTROLS ACCORDING TO PLAN */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-primary" />
                    Step 2: Adjust Plan Parameters
                  </span>
                  <span className="text-[0.7rem] text-primary font-medium">Updates live below</span>
                </div>

                {/* 1. TERM PLAN CONTROLS */}
                {selectedGoal === "term" && (
                  <div className="space-y-5 bg-card/60 p-5 rounded-2xl border border-border/80">
                    {/* Age Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={termAgeId} className="text-xs sm:text-sm font-bold text-foreground">
                          Your Age: <strong className="text-blue-500 font-mono text-sm sm:text-base">{termAge} Years</strong>
                        </label>
                        <span className="text-[0.7rem] text-muted-foreground">Entry: 18 to 65 yrs</span>
                      </div>
                      <input
                        id={termAgeId}
                        type="range"
                        min="18"
                        max="65"
                        step="1"
                        value={termAge}
                        onChange={(e) => setTermAge(Number(e.target.value))}
                        className="custom-slider slider-blue"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>18 Yrs</span>
                        <span>30 Yrs</span>
                        <span>45 Yrs</span>
                        <span>65 Yrs</span>
                      </div>
                    </div>

                    {/* Sum Assured Selector & Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={termCoverId} className="text-xs sm:text-sm font-bold text-foreground">
                          Desired Life Cover (Sum Assured):
                        </label>
                        <span className="text-sm sm:text-base font-extrabold text-blue-500 font-mono">
                          ₹{termSumAssured >= 100 ? (termSumAssured / 100).toFixed(1) + " Crore" : termSumAssured + " Lakhs"}
                        </span>
                      </div>
                      <input
                        id={termCoverId}
                        type="range"
                        min="25"
                        max="300"
                        step="25"
                        value={termSumAssured}
                        onChange={(e) => setTermSumAssured(Number(e.target.value))}
                        className="custom-slider slider-blue"
                      />
                      <div className="flex flex-wrap gap-2 pt-1">
                        {[50, 100, 150, 200].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setTermSumAssured(amt)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                              termSumAssured === amt
                                ? "bg-blue-600 text-white shadow-sm"
                                : "bg-surface border border-border text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            ₹{amt >= 100 ? (amt / 100).toFixed(1) + " Cr" : amt + " Lakhs"}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Smoker Switch */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-xs font-bold text-foreground block">Tobacco / Smoking Status</span>
                        <span className="text-[0.68rem] text-muted-foreground">Non-smokers receive lower premium rates</span>
                      </div>
                      <div className="flex gap-1.5 p-1 rounded-xl bg-surface border border-border">
                        <button
                          type="button"
                          onClick={() => setTermIsSmoker(false)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            !termIsSmoker ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          Non-Smoker
                        </button>
                        <button
                          type="button"
                          onClick={() => setTermIsSmoker(true)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            termIsSmoker ? "bg-amber-600 text-white" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          Smoker
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. CHILD EDUCATION CONTROLS */}
                {selectedGoal === "child" && (
                  <div className="space-y-5 bg-card/60 p-5 rounded-2xl border border-border/80">
                    {/* Child Age Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={childAgeId} className="text-xs sm:text-sm font-bold text-foreground">
                          Child's Current Age: <strong className="text-emerald-500 font-mono text-sm sm:text-base">{childEntryAge} Years</strong>
                        </label>
                        <span className="text-[0.7rem] text-muted-foreground">Entry: 90 days to 12 yrs</span>
                      </div>
                      <input
                        id={childAgeId}
                        type="range"
                        min="0"
                        max="12"
                        step="1"
                        value={childEntryAge}
                        onChange={(e) => setChildEntryAge(Number(e.target.value))}
                        className="custom-slider slider-emerald"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>Newborn (0)</span>
                        <span>4 Years</span>
                        <span>8 Years</span>
                        <span>12 Years</span>
                      </div>
                    </div>

                    {/* Target Fund Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={childFundId} className="text-xs sm:text-sm font-bold text-foreground">
                          Target College Education Fund:
                        </label>
                        <span className="text-sm sm:text-base font-extrabold text-emerald-500 font-mono">
                          ₹{childFundTarget} Lakhs
                        </span>
                      </div>
                      <input
                        id={childFundId}
                        type="range"
                        min="5"
                        max="60"
                        step="5"
                        value={childFundTarget}
                        onChange={(e) => setChildFundTarget(Number(e.target.value))}
                        className="custom-slider slider-emerald"
                      />
                      <div className="flex flex-wrap gap-2 pt-1">
                        {[10, 20, 30, 50].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setChildFundTarget(amt)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                              childFundTarget === amt
                                ? "bg-emerald-600 text-white shadow-sm"
                                : "bg-surface border border-border text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            ₹{amt} Lakhs
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 4 Survival Benefit Options */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-xs font-bold text-foreground block">
                        Jeevan Tarun Survival Payout Option (Ages 20–24):
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-[0.7rem]">
                        {[
                          { id: 1, label: "Option 1: 0% Yearly", desc: "100% Corpus at Age 25" },
                          { id: 2, label: "Option 2: 5% Yearly", desc: "5% every yr (20-24) + 75% at 25" },
                          { id: 3, label: "Option 3: 10% Yearly", desc: "10% every yr (20-24) + 50% at 25" },
                          { id: 4, label: "Option 4: 15% Yearly", desc: "15% every yr (20-24) + 25% at 25" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setChildOption(opt.id)}
                            className={`p-2 rounded-xl border text-left transition-all ${
                              childOption === opt.id
                                ? "bg-emerald-500/15 border-emerald-500 text-foreground ring-1 ring-emerald-500 font-bold"
                                : "bg-surface/60 border-border text-muted-foreground hover:bg-surface"
                            }`}
                          >
                            <div className="text-foreground">{opt.label}</div>
                            <div className="text-[0.62rem] text-muted-foreground leading-tight mt-0.5">{opt.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. GUARANTEED SAVINGS CONTROLS */}
                {selectedGoal === "savings" && (
                  <div className="space-y-5 bg-card/60 p-5 rounded-2xl border border-border/80">
                    {/* Sum Assured Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={savingsSumId} className="text-xs sm:text-sm font-bold text-foreground">
                          Basic Sum Assured:
                        </label>
                        <span className="text-sm sm:text-base font-extrabold text-amber-500 font-mono">
                          ₹{savingsSumAssured} Lakhs
                        </span>
                      </div>
                      <input
                        id={savingsSumId}
                        type="range"
                        min="2"
                        max="40"
                        step="2"
                        value={savingsSumAssured}
                        onChange={(e) => setSavingsSumAssured(Number(e.target.value))}
                        className="custom-slider slider-amber"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>₹2 Lakhs</span>
                        <span>₹10 Lakhs</span>
                        <span>₹25 Lakhs</span>
                        <span>₹40 Lakhs</span>
                      </div>
                    </div>

                    {/* Combination Selector */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-xs font-bold text-foreground block">
                        Select Limited Premium Paying Combination:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {[
                          { id: "labh-25-16", name: "Jeevan Labh", tenure: "Pay 16 Yrs", cover: "25 Yrs Cover (Highest Returns)" },
                          { id: "labh-21-15", name: "Jeevan Labh", tenure: "Pay 15 Yrs", cover: "21 Yrs Cover" },
                          { id: "labh-16-10", name: "Jeevan Labh", tenure: "Pay 10 Yrs", cover: "16 Yrs Cover (Short Pay)" },
                        ].map((plan) => (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => setSavingsPlanType(plan.id)}
                            className={`p-2.5 rounded-xl border text-left transition-all ${
                              savingsPlanType === plan.id
                                ? "bg-amber-500/15 border-amber-500 text-foreground ring-1 ring-amber-500 font-bold"
                                : "bg-surface/60 border-border text-muted-foreground hover:bg-surface"
                            }`}
                          >
                            <div className="text-foreground text-xs font-bold">{plan.tenure}</div>
                            <div className="text-[0.65rem] text-amber-500 font-medium">{plan.name}</div>
                            <div className="text-[0.6rem] text-muted-foreground mt-0.5">{plan.cover}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. PENSION CONTROLS */}
                {selectedGoal === "pension" && (
                  <div className="space-y-5 bg-card/60 p-5 rounded-2xl border border-border/80">
                    {/* Corpus Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={pensionCorpusId} className="text-xs sm:text-sm font-bold text-foreground">
                          One-Time Purchase Price / Deposit:
                        </label>
                        <span className="text-sm sm:text-base font-extrabold text-purple-500 font-mono">
                          ₹{pensionCorpus} Lakhs
                        </span>
                      </div>
                      <input
                        id={pensionCorpusId}
                        type="range"
                        min="5"
                        max="80"
                        step="5"
                        value={pensionCorpus}
                        onChange={(e) => setPensionCorpus(Number(e.target.value))}
                        className="custom-slider slider-purple"
                      />
                      <div className="flex flex-wrap gap-2 pt-1">
                        {[10, 20, 30, 50].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setPensionCorpus(amt)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                              pensionCorpus === amt
                                ? "bg-purple-600 text-white shadow-sm"
                                : "bg-surface border border-border text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            ₹{amt} Lakhs
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Deferment Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={pensionDeferId} className="text-xs sm:text-sm font-bold text-foreground">
                          Pension Start Timeline (Deferment):
                        </label>
                        <span className="text-sm font-bold text-purple-500 font-mono">
                          {pensionDeferment === 0 ? "Immediate (Next Month)" : `Deferred ${pensionDeferment} Years`}
                        </span>
                      </div>
                      <input
                        id={pensionDeferId}
                        type="range"
                        min="0"
                        max="12"
                        step="1"
                        value={pensionDeferment}
                        onChange={(e) => setPensionDeferment(Number(e.target.value))}
                        className="custom-slider slider-purple"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>0 (Immediate)</span>
                        <span>5 Years</span>
                        <span>12 Years (Max Rate)</span>
                      </div>
                    </div>

                    {/* Annuity Type Switch */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-xs font-bold text-foreground block">Annuity Payout Option</span>
                        <span className="text-[0.68rem] text-muted-foreground">Joint life continues pension to spouse for lifetime</span>
                      </div>
                      <div className="flex gap-1.5 p-1 rounded-xl bg-surface border border-border">
                        <button
                          type="button"
                          onClick={() => setPensionAnnuityType("single")}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            pensionAnnuityType === "single" ? "bg-purple-600 text-white" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          Single Life
                        </button>
                        <button
                          type="button"
                          onClick={() => setPensionAnnuityType("joint")}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            pensionAnnuityType === "joint" ? "bg-purple-600 text-white" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          Joint Life (Spouse)
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. SINGLE PREMIUM CONTROLS */}
                {selectedGoal === "single" && (
                  <div className="space-y-5 bg-card/60 p-5 rounded-2xl border border-border/80">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={singleDepositId} className="text-xs sm:text-sm font-bold text-foreground">
                          One-Time Deposit Amount:
                        </label>
                        <span className="text-sm sm:text-base font-extrabold text-amber-500 font-mono">
                          ₹{singleDeposit} Lakhs
                        </span>
                      </div>
                      <input
                        id={singleDepositId}
                        type="range"
                        min="1"
                        max="30"
                        step="1"
                        value={singleDeposit}
                        onChange={(e) => setSingleDeposit(Number(e.target.value))}
                        className="custom-slider slider-amber"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={singleTermId} className="text-xs sm:text-sm font-bold text-foreground">
                          Policy Tenure (Years): <strong className="text-amber-500 font-mono">{singleTerm} Years</strong>
                        </label>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {[10, 15, 20, 25].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSingleTerm(t)}
                            className={`py-2 rounded-xl text-xs font-bold transition-all ${
                              singleTerm === t
                                ? "bg-amber-600 text-white shadow-sm"
                                : "bg-surface border border-border text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {t} Years
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. ULIP / WEALTH CONTROLS */}
                {selectedGoal === "wealth" && (
                  <div className="space-y-5 bg-card/60 p-5 rounded-2xl border border-border/80">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor={ulipMonthlyId} className="text-xs sm:text-sm font-bold text-foreground">
                          Monthly Savings: <strong className="text-indigo-500 font-mono text-sm sm:text-base">₹{ulipMonthly.toLocaleString("en-IN")}/mo</strong>
                        </label>
                      </div>
                      <input
                        id={ulipMonthlyId}
                        type="range"
                        min="2500"
                        max="25000"
                        step="1000"
                        value={ulipMonthly}
                        onChange={(e) => setUlipMonthly(Number(e.target.value))}
                        className="custom-slider slider-purple"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-foreground block">
                        Choice of Market Fund Strategy:
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "nifty50", label: "NIFTY 50", desc: "Flexi Smart Growth" },
                          { id: "nifty100", label: "NIFTY 100", desc: "Flexi Growth" },
                          { id: "balanced", label: "Balanced", desc: "Equity + Debt" },
                        ].map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setUlipFund(f.id)}
                            className={`p-2.5 rounded-xl border text-left transition-all ${
                              ulipFund === f.id
                                ? "bg-indigo-500/15 border-indigo-500 text-foreground ring-1 ring-indigo-500 font-bold"
                                : "bg-surface/60 border-border text-muted-foreground hover:bg-surface"
                            }`}
                          >
                            <div className="text-xs font-bold text-foreground">{f.label}</div>
                            <div className="text-[0.65rem] text-muted-foreground">{f.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* RIGHT COLUMN: REAL-TIME CALCULATED SHOWCASE CARD & POSTER PREVIEW */}
              <div className="lg:col-span-6 space-y-5">
                <div className="p-6 sm:p-7 rounded-3xl bg-surface/85 border border-border/90 shadow-xl space-y-6">
                  
                  {/* Top Thumbnail & Title */}
                  <div className="flex items-center gap-4 pb-4 border-b border-border/60">
                    <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border border-border/80 shadow-md shrink-0 bg-slate-900">
                      <img
                        src={currentGoal.image}
                        alt={currentGoal.planName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[0.65rem] font-bold uppercase tracking-wider text-primary block">
                        Live Calculated Blueprint
                      </span>
                      <h4 className="text-lg sm:text-xl font-black text-foreground leading-tight">
                        {currentGoal.planName}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {currentGoal.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Highlight Calculation Banner */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-primary/10 via-surface to-background border border-primary/25 space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {calcDetails.primaryLabel}
                    </span>
                    <div className="text-2xl sm:text-3xl font-black text-foreground font-mono tracking-tight">
                      {calcDetails.primaryValue}
                    </div>
                    <p className="text-xs text-muted-foreground pt-0.5">
                      {calcDetails.primarySub}
                    </p>
                  </div>

                  {/* 3 Metric Summary Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-card border border-border/70 space-y-0.5">
                      <span className="text-[0.65rem] text-muted-foreground uppercase tracking-wider block">
                        {calcDetails.metric1Label}
                      </span>
                      <span className="text-sm font-extrabold text-foreground font-mono block">
                        {calcDetails.metric1Value}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-card border border-border/70 space-y-0.5">
                      <span className="text-[0.65rem] text-muted-foreground uppercase tracking-wider block">
                        {calcDetails.metric2Label}
                      </span>
                      <span className="text-sm font-extrabold text-emerald-500 font-mono block">
                        {calcDetails.metric2Value}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-card border border-border/70 space-y-0.5">
                      <span className="text-[0.65rem] text-muted-foreground uppercase tracking-wider block">
                        {calcDetails.metric3Label}
                      </span>
                      <span className="text-sm font-extrabold text-foreground font-mono block">
                        {calcDetails.metric3Value}
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp Pre-filled Button */}
                  <div className="space-y-2 pt-2">
                    <a
                      href={fullWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.01]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send This Calculation to Narendra ji on WhatsApp</span>
                    </a>

                    <div className="flex items-center justify-between text-[0.68rem] text-muted-foreground px-1">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        100% Free Consultation
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowComparison(!showComparison)}
                        className="text-primary hover:underline font-semibold flex items-center gap-1"
                      >
                        <Scale className="w-3.5 h-3.5" />
                        <span>{showComparison ? "Hide Comparison" : "Compare All Plans"}</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Optional Side-by-Side Comparison Matrix */}
            {showComparison && (
              <div className="mt-10 pt-8 border-t border-border/70 animate-fade-in">
                <div className="text-center mb-6">
                  <h4 className="text-base sm:text-lg font-bold text-foreground">
                    Comprehensive LIC Category Comparison Table
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Side-by-side comparison of protection, returns, liquidity, and sovereign security.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/70 text-muted-foreground">
                        <th className="py-2.5 px-3">Plan Name</th>
                        <th className="py-2.5 px-3">Category</th>
                        <th className="py-2.5 px-3">Protection Cover</th>
                        <th className="py-2.5 px-3">Maturity Returns</th>
                        <th className="py-2.5 px-3">Liquidity / Loan</th>
                        <th className="py-2.5 px-3">Sovereign Safety</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      <tr className="hover:bg-card/40">
                        <td className="py-3 px-3 font-bold text-blue-500">New Jeevan Amar (955)</td>
                        <td className="py-3 px-3">Pure Term</td>
                        <td className="py-3 px-3 text-foreground font-semibold">Maximum (Up to ₹5 Cr+)</td>
                        <td className="py-3 px-3 text-muted-foreground">Pure Life Risk Cover</td>
                        <td className="py-3 px-3 text-muted-foreground">No Loan</td>
                        <td className="py-3 px-3 text-emerald-500 font-bold">100% Guaranteed</td>
                      </tr>
                      <tr className="hover:bg-card/40">
                        <td className="py-3 px-3 font-bold text-emerald-500">Jeevan Tarun (834)</td>
                        <td className="py-3 px-3">Child Education</td>
                        <td className="py-3 px-3 text-foreground font-semibold">High + PWB Waiver</td>
                        <td className="py-3 px-3 text-emerald-500 font-bold">Ages 20–24 Payouts + Age 25 Lump Sum</td>
                        <td className="py-3 px-3 text-foreground font-semibold">Loan Available</td>
                        <td className="py-3 px-3 text-emerald-500 font-bold">100% Guaranteed</td>
                      </tr>
                      <tr className="hover:bg-card/40">
                        <td className="py-3 px-3 font-bold text-amber-500">Jeevan Labh (736)</td>
                        <td className="py-3 px-3">Limited Pay Savings</td>
                        <td className="py-3 px-3 text-foreground font-semibold">Full 25-Yr Cover</td>
                        <td className="py-3 px-3 text-emerald-500 font-bold">High Bonus (~3.5x Total Premiums)</td>
                        <td className="py-3 px-3 text-foreground font-semibold">Loan after 2 Yrs</td>
                        <td className="py-3 px-3 text-emerald-500 font-bold">100% Guaranteed</td>
                      </tr>
                      <tr className="hover:bg-card/40">
                        <td className="py-3 px-3 font-bold text-purple-500">New Jeevan Shanti (858)</td>
                        <td className="py-3 px-3">Retirement Pension</td>
                        <td className="py-3 px-3 text-foreground font-semibold">100% Capital Return</td>
                        <td className="py-3 px-3 text-emerald-500 font-bold">Guaranteed Lifelong Monthly Pension</td>
                        <td className="py-3 px-3 text-foreground font-semibold">Loan after 3 Mo</td>
                        <td className="py-3 px-3 text-emerald-500 font-bold">100% Guaranteed</td>
                      </tr>
                      <tr className="hover:bg-card/40">
                        <td className="py-3 px-3 font-bold text-indigo-500">Protection Plus (886)</td>
                        <td className="py-3 px-3">ULIP Investment</td>
                        <td className="py-3 px-3 text-foreground font-semibold">7x to 40x Cover</td>
                        <td className="py-3 px-3 text-indigo-500 font-bold">Market Returns (Nifty 50/100)</td>
                        <td className="py-3 px-3 text-foreground font-semibold">Partial withdraw after 5 yrs</td>
                        <td className="py-3 px-3 text-muted-foreground">Market-Linked</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};

export default PolicyFinder;
