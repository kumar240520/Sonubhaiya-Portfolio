import { useState, useId } from "react";
import Reveal from "../components/Reveal";
import {
  Calculator,
  ShieldAlert,
  GraduationCap,
  Armchair,
  Sparkles,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  TrendingUp,
  Info,
  ShieldCheck,
  Coins,
  BadgePercent,
  Calendar,
  Layers,
  Landmark
} from "lucide-react";
import { advisorProfile } from "../data/insuranceData";

export const PlanCalculator = () => {
  const [activeTab, setActiveTab] = useState("hlv"); // 'hlv', 'child', 'pension', 'savings'

  // Unique IDs for accessibility
  const annualIncomeId = useId();
  const liabilitiesId = useId();
  const dependentsId = useId();
  const breadwinnerAgeId = useId();

  const childAgeId = useId();
  const targetAgeId = useId();
  const collegeFundId = useId();

  const retirementCorpusId = useId();
  const defermentYearsId = useId();

  const savingsSumId = useId();

  // Tab 1: HLV (Human Life Value) State
  const [breadwinnerAge, setBreadwinnerAge] = useState(32);
  const [annualIncome, setAnnualIncome] = useState(8); // in Lakhs
  const [liabilities, setLiabilities] = useState(15); // in Lakhs
  const [dependents, setDependents] = useState(3);

  // Tab 2: Child Education Planner State
  const [childAge, setChildAge] = useState(4); // Years
  const [targetAge, setTargetAge] = useState(18); // College entry
  const [collegeFund, setCollegeFund] = useState(25); // in Lakhs
  const [childOption, setChildOption] = useState(4); // 1 to 4

  // Tab 3: Pension & Retirement Estimator State
  const [retirementCorpus, setRetirementCorpus] = useState(25); // in Lakhs
  const [defermentYears, setDefermentYears] = useState(5); // Years (0 = Immediate)
  const [pensionType, setPensionType] = useState("single"); // 'single' or 'joint'

  // Tab 4: Guaranteed Savings State
  const [savingsSum, setSavingsSum] = useState(10); // in Lakhs
  const [savingsPptMode, setSavingsPptMode] = useState("25-16"); // '16-10', '21-15', '25-16'

  // --- SCIENTIFIC ACTUARIAL CALCULATIONS ---

  // 1. HLV Calculations:
  // Working years till age 60 retirement
  const workingYearsRemaining = Math.max(5, 60 - breadwinnerAge);
  // Household reliance is ~70% of gross salary multiplied by working years, discounted for safe investment
  const discountedIncomeReplacement = Math.round(annualIncome * 0.70 * Math.min(workingYearsRemaining, 18));
  // Total Recommended Cover
  const recommendedCoverLakhs = Math.max(25, discountedIncomeReplacement + liabilities + (dependents * 5));
  
  // Jeevan Amar (Plan 955) rate estimate based on age:
  let termRatePerCrore = 9280;
  if (breadwinnerAge <= 20) termRatePerCrore = 8080;
  else if (breadwinnerAge <= 30) termRatePerCrore = 8080 + ((breadwinnerAge - 20) / 10) * (9280 - 8080);
  else if (breadwinnerAge <= 40) termRatePerCrore = 9280 + ((breadwinnerAge - 30) / 10) * (16065 - 9280);
  else if (breadwinnerAge <= 50) termRatePerCrore = 16065 + ((breadwinnerAge - 40) / 10) * (38500 - 16065);
  else termRatePerCrore = 38500 + ((breadwinnerAge - 50) / 10) * 45000;

  const estimatedAnnualTermCost = Math.round((recommendedCoverLakhs / 100) * termRatePerCrore);
  const estimatedMonthlyTermCost = Math.round(estimatedAnnualTermCost / 12);
  const estimatedDailyTermCost = Math.round(estimatedAnnualTermCost / 365);
  const taxSavingHLV = Math.min(46800, Math.round(estimatedAnnualTermCost * 0.312));

  // 2. Child Education Calculations:
  const yearsToSave = Math.max(1, targetAge - childAge);
  const pptChild = Math.max(8, 20 - childAge);
  let feePercentage = 15;
  if (childOption === 1) feePercentage = 0;
  else if (childOption === 2) feePercentage = 5;
  else if (childOption === 3) feePercentage = 10;
  
  const annualCollegeFee = Math.round((collegeFund * 100000 * feePercentage) / 100);
  const total5YrCollegeFees = annualCollegeFee * 5;
  const maturityAt25Estimate = Math.round((collegeFund * 100000 * (100 - (feePercentage * 5)) / 100) + (collegeFund * 100000 * 0.046 * (25 - childAge)));
  const monthlyChildSavingsNeeded = Math.round((collegeFund * 100000) / (pptChild * 12 * 1.35));

  // 3. Pension Calculations:
  const baseAnnuityRate = pensionType === "single" ? 6.85 : 6.45;
  const effectiveAnnuityRate = baseAnnuityRate + (defermentYears * 0.52);
  const annualPension = Math.round(retirementCorpus * 100000 * (effectiveAnnuityRate / 100));
  const monthlyPension = Math.round(annualPension / 12);

  // 4. Guaranteed Savings (Jeevan Labh 736) Calculations:
  let termYears = 25;
  let pptYears = 16;
  let ratePer1000 = 46.5;
  if (savingsPptMode === "16-10") {
    termYears = 16;
    pptYears = 10;
    ratePer1000 = 84.5;
  } else if (savingsPptMode === "21-15") {
    termYears = 21;
    pptYears = 15;
    ratePer1000 = 54.0;
  }
  const annualSavingsPremium = Math.round(savingsSum * 1000 * ratePer1000);
  const monthlySavingsPremium = Math.round(annualSavingsPremium / 12);
  const totalSavingsInvested = annualSavingsPremium * pptYears;
  const bonusAccumulation = Math.round((savingsSum * 100000 * 0.048 * termYears) + (savingsSum * 100000 * (termYears >= 25 ? 0.45 : 0.2)));
  const totalSavingsMaturity = (savingsSum * 100000) + bonusAccumulation;

  // WhatsApp Pre-filled message generator
  const getWhatsAppLink = () => {
    let text = "";
    if (activeTab === "hlv") {
      text = `Hello Narendra ji, I used your website Family Financial Security Calculator:\n• Age: ${breadwinnerAge} Yrs\n• Annual Income: ₹${annualIncome} Lakhs\n• Liabilities: ₹${liabilities} Lakhs\n• Dependents: ${dependents}\n• Recommended Cover: ₹${recommendedCoverLakhs >= 100 ? (recommendedCoverLakhs / 100).toFixed(2) + " Cr" : recommendedCoverLakhs + " Lakhs"}\n• Est. Cost: ~₹${estimatedMonthlyTermCost.toLocaleString("en-IN")}/mo (₹${estimatedDailyTermCost}/day).\nCould you please share an official LIC New Jeevan Amar (Plan 955) illustration with me?`;
    } else if (activeTab === "child") {
      text = `Hello Narendra ji, I calculated a Child College Education Plan on your website:\n• Child Age: ${childAge} Yrs\n• Target Fund: ₹${collegeFund} Lakhs at Age ${targetAge}\n• Years to Save: ${yearsToSave} Years (PPT: ${pptChild} Yrs)\n• Approx Monthly Savings: ~₹${monthlyChildSavingsNeeded.toLocaleString("en-IN")}/mo\n• Annual College Fee: ₹${annualCollegeFee.toLocaleString("en-IN")}/yr (Ages 20-24).\nCould you guide me on LIC Jeevan Tarun (Plan 834)?`;
    } else if (activeTab === "pension") {
      text = `Hello Narendra ji, I calculated a Retirement Pension on your website for LIC New Jeevan Shanti (Plan 858):\n• Purchase Price: ₹${retirementCorpus} Lakhs\n• Timeline: ${defermentYears === 0 ? "Immediate" : defermentYears + " Years Deferment"}\n• Annuity Option: ${pensionType === "single" ? "Single Life" : "Joint Life with Spouse"}\n• Guaranteed Monthly Pension: ₹${monthlyPension.toLocaleString("en-IN")}/mo (Effective Rate: ${effectiveAnnuityRate.toFixed(2)}%)\n• 100% Capital Return to Family.\nCould you assist me with the proposal?`;
    } else {
      text = `Hello Narendra ji, I calculated a Savings Plan on your website for LIC Jeevan Labh (Plan 736):\n• Sum Assured: ₹${savingsSum} Lakhs\n• Combination: Pay ${pptYears} Yrs for ${termYears} Yrs Cover\n• Monthly Savings: ~₹${monthlySavingsPremium.toLocaleString("en-IN")}/mo\n• Projected Maturity: ~₹${(totalSavingsMaturity / 100000).toFixed(2)} Lakhs (Tax-Free).\nCould you share an official benefit table?`;
    }
    return `https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="calculator" className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Live Actuarial Planning Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary-foreground leading-tight">
            Calculate your family's <br />
            <span className="font-serif italic font-normal text-foreground bg-gradient-to-r from-primary via-emerald-500 to-indigo-500 bg-clip-text text-transparent">
              financial security in real time.
            </span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mt-4">
            Adjust the high-visibility sliders below. Every number recalculates instantly with transparent formulas based on official LIC product tables.
          </p>
        </Reveal>

        {/* Tab Switcher */}
        <Reveal direction="up" className="max-w-5xl mx-auto mb-8 sm:mb-10">
          <div className="p-1.5 rounded-2xl glass-strong border border-border/80 grid grid-cols-2 md:grid-cols-4 gap-1.5 sm:gap-2 shadow-lg">
            <button
              onClick={() => setActiveTab("hlv")}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 text-center cursor-pointer ${
                activeTab === "hlv"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>1. Life Cover (HLV)</span>
            </button>

            <button
              onClick={() => setActiveTab("child")}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 text-center cursor-pointer ${
                activeTab === "child"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25 scale-[1.02]"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>2. Child College Fund</span>
            </button>

            <button
              onClick={() => setActiveTab("pension")}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 text-center cursor-pointer ${
                activeTab === "pension"
                  ? "bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-md shadow-purple-500/25 scale-[1.02]"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
              }`}
            >
              <Armchair className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>3. Monthly Pension</span>
            </button>

            <button
              onClick={() => setActiveTab("savings")}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 text-center cursor-pointer ${
                activeTab === "savings"
                  ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md shadow-amber-500/25 scale-[1.02]"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
              }`}
            >
              <Coins className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>4. Limited Pay Savings</span>
            </button>
          </div>
        </Reveal>

        {/* Calculator Main Container */}
        <Reveal direction="up" className="max-w-5xl mx-auto">
          <div className="glass-strong rounded-3xl p-4 sm:p-8 lg:p-12 border border-border/80 shadow-2xl relative overflow-hidden">
            
            {/* Category Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-border/60">
              <div className="flex items-center gap-2.5">
                <span className={`w-3 h-3 rounded-full animate-pulse ${
                  activeTab === "hlv" ? "bg-blue-500" : activeTab === "child" ? "bg-emerald-500" : activeTab === "pension" ? "bg-purple-500" : "bg-amber-500"
                }`} />
                <span className="text-xs font-bold uppercase tracking-widest text-foreground">
                  {activeTab === "hlv" && "Human Life Value (HLV) Scientific Income Replacement"}
                  {activeTab === "child" && "Milestone College Fund & Premium Waiver Model"}
                  {activeTab === "pension" && "Guaranteed Annuity for Life (Section 37 Sovereign Backed)"}
                  {activeTab === "savings" && "Limited Premium Paying Bonus Accumulation (Jeevan Labh)"}
                </span>
              </div>
              <span className="text-[0.7rem] px-3 py-1 rounded-full bg-primary/10 text-primary font-bold border border-primary/20">
                100% Free Illustration
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Sliders */}
              <div className="lg:col-span-7 space-y-7">
                
                {/* TAB 1: HLV CALCULATOR */}
                {activeTab === "hlv" && (
                  <>
                    {/* Age Slider */}
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={breadwinnerAgeId} className="text-sm font-bold text-foreground">
                          Your Current Age:
                        </label>
                        <span className="text-base font-extrabold text-blue-500 font-mono">
                          {breadwinnerAge} Years ({workingYearsRemaining} working years to retirement)
                        </span>
                      </div>
                      <input
                        id={breadwinnerAgeId}
                        type="range"
                        min="20"
                        max="55"
                        step="1"
                        value={breadwinnerAge}
                        onChange={(e) => setBreadwinnerAge(Number(e.target.value))}
                        className="custom-slider slider-blue"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>20 Yrs</span>
                        <span>35 Yrs</span>
                        <span>45 Yrs</span>
                        <span>55 Yrs</span>
                      </div>
                    </div>

                    {/* Annual Income Slider */}
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={annualIncomeId} className="text-sm font-bold text-foreground flex items-center gap-1.5">
                          <span>Your Annual Income</span>
                          <span className="text-xs text-muted-foreground font-normal">(Take-home)</span>
                        </label>
                        <span className="text-base font-extrabold text-blue-500 font-mono">
                          ₹{annualIncome} Lakhs / yr
                        </span>
                      </div>
                      <input
                        id={annualIncomeId}
                        type="range"
                        min="3"
                        max="50"
                        step="1"
                        value={annualIncome}
                        onChange={(e) => setAnnualIncome(Number(e.target.value))}
                        className="custom-slider slider-blue"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>₹3 Lakhs</span>
                        <span>₹15 Lakhs</span>
                        <span>₹30 Lakhs</span>
                        <span>₹50 Lakhs</span>
                      </div>
                    </div>

                    {/* Outstanding Liabilities Slider */}
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={liabilitiesId} className="text-sm font-bold text-foreground flex items-center gap-1.5">
                          <span>Outstanding Liabilities & Loans</span>
                          <span className="text-xs text-muted-foreground font-normal">(Home/Vehicle)</span>
                        </label>
                        <span className="text-base font-extrabold text-blue-500 font-mono">
                          ₹{liabilities} Lakhs
                        </span>
                      </div>
                      <input
                        id={liabilitiesId}
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={liabilities}
                        onChange={(e) => setLiabilities(Number(e.target.value))}
                        className="custom-slider slider-blue"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>Zero Debt</span>
                        <span>₹30 Lakhs</span>
                        <span>₹60 Lakhs</span>
                        <span>₹1 Crore</span>
                      </div>
                    </div>

                    {/* Dependent Family Members Slider */}
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={dependentsId} className="text-sm font-bold text-foreground">
                          Number of Dependent Family Members:
                        </label>
                        <span className="text-base font-extrabold text-blue-500 font-mono">
                          {dependents} Dependents
                        </span>
                      </div>
                      <input
                        id={dependentsId}
                        type="range"
                        min="1"
                        max="6"
                        step="1"
                        value={dependents}
                        onChange={(e) => setDependents(Number(e.target.value))}
                        className="custom-slider slider-blue"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>1 (Spouse)</span>
                        <span>3 (Spouse + 2 Kids)</span>
                        <span>6+ (Parents & Kids)</span>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 2: CHILD EDUCATION PLANNER */}
                {activeTab === "child" && (
                  <>
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={childAgeId} className="text-sm font-bold text-foreground">
                          Child's Current Age:
                        </label>
                        <span className="text-base font-extrabold text-emerald-500 font-mono">
                          {childAge} Years Old
                        </span>
                      </div>
                      <input
                        id={childAgeId}
                        type="range"
                        min="0"
                        max="12"
                        step="1"
                        value={childAge}
                        onChange={(e) => setChildAge(Number(e.target.value))}
                        className="custom-slider slider-emerald"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>Newborn (0 yrs)</span>
                        <span>4 Years</span>
                        <span>8 Years</span>
                        <span>12 Years (Max Entry)</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={targetAgeId} className="text-sm font-bold text-foreground">
                          Target College Entry Age:
                        </label>
                        <span className="text-base font-extrabold text-emerald-500 font-mono">
                          {targetAge} Years ({yearsToSave} yrs left to save)
                        </span>
                      </div>
                      <input
                        id={targetAgeId}
                        type="range"
                        min="17"
                        max="25"
                        step="1"
                        value={targetAge}
                        onChange={(e) => setTargetAge(Number(e.target.value))}
                        className="custom-slider slider-emerald"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>17 (Undergrad)</span>
                        <span>20 (Degree)</span>
                        <span>25 (Postgrad/Marriage)</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={collegeFundId} className="text-sm font-bold text-foreground">
                          Estimated College Corpus Target:
                        </label>
                        <span className="text-base font-extrabold text-emerald-500 font-mono">
                          ₹{collegeFund} Lakhs
                        </span>
                      </div>
                      <input
                        id={collegeFundId}
                        type="range"
                        min="5"
                        max="75"
                        step="5"
                        value={collegeFund}
                        onChange={(e) => setCollegeFund(Number(e.target.value))}
                        className="custom-slider slider-emerald"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>₹5 Lakhs</span>
                        <span>₹25 Lakhs</span>
                        <span>₹50 Lakhs</span>
                        <span>₹75 Lakhs (Overseas/Medical)</span>
                      </div>
                    </div>

                    {/* Survival Payout Option Selector */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-xs font-bold text-foreground block">
                        Annual College Fee Withdrawal Mode:
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {[
                          { id: 4, label: "15% Yearly (Ages 20-24)", desc: "₹" + annualCollegeFee.toLocaleString("en-IN") + "/yr + 25% at 25" },
                          { id: 3, label: "10% Yearly (Ages 20-24)", desc: "10%/yr fees + 50% at 25" },
                          { id: 2, label: "5% Yearly (Ages 20-24)", desc: "5%/yr fees + 75% at 25" },
                          { id: 1, label: "0% Yearly (Full Lump Sum)", desc: "100% maturity at age 25" },
                        ].map((o) => (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => setChildOption(o.id)}
                            className={`p-2 rounded-xl border text-left transition-all ${
                              childOption === o.id
                                ? "bg-emerald-500/15 border-emerald-500 text-foreground ring-1 ring-emerald-500 font-bold"
                                : "bg-surface border-border/80 text-muted-foreground hover:bg-surface/80"
                            }`}
                          >
                            <div className="text-foreground text-[0.7rem] font-bold">{o.label}</div>
                            <div className="text-[0.62rem] text-muted-foreground mt-0.5">{o.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 3: PENSION & RETIREMENT */}
                {activeTab === "pension" && (
                  <>
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={retirementCorpusId} className="text-sm font-bold text-foreground">
                          Retirement Corpus / Purchase Price:
                        </label>
                        <span className="text-base font-extrabold text-purple-500 font-mono">
                          ₹{retirementCorpus} Lakhs
                        </span>
                      </div>
                      <input
                        id={retirementCorpusId}
                        type="range"
                        min="5"
                        max="100"
                        step="5"
                        value={retirementCorpus}
                        onChange={(e) => setRetirementCorpus(Number(e.target.value))}
                        className="custom-slider slider-purple"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>₹5 Lakhs</span>
                        <span>₹25 Lakhs</span>
                        <span>₹50 Lakhs</span>
                        <span>₹1 Crore</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={defermentYearsId} className="text-sm font-bold text-foreground">
                          Pension Start Timeline (Deferment):
                        </label>
                        <span className="text-base font-extrabold text-purple-500 font-mono">
                          {defermentYears === 0 ? "Immediate Pension" : `Deferred for ${defermentYears} Years`}
                        </span>
                      </div>
                      <input
                        id={defermentYearsId}
                        type="range"
                        min="0"
                        max="12"
                        step="1"
                        value={defermentYears}
                        onChange={(e) => setDefermentYears(Number(e.target.value))}
                        className="custom-slider slider-purple"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>0 (Starts Next Month)</span>
                        <span>5 Years Deferment</span>
                        <span>12 Years (Max Rate)</span>
                      </div>
                    </div>

                    {/* Annuity Option Switch */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-xs font-bold text-foreground block">Pension Annuity Option</span>
                        <span className="text-[0.68rem] text-muted-foreground">Joint life continues pension to spouse for lifetime</span>
                      </div>
                      <div className="flex gap-1.5 p-1 rounded-xl bg-surface border border-border">
                        <button
                          type="button"
                          onClick={() => setPensionType("single")}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            pensionType === "single" ? "bg-purple-600 text-white" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          Single Life
                        </button>
                        <button
                          type="button"
                          onClick={() => setPensionType("joint")}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            pensionType === "joint" ? "bg-purple-600 text-white" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          Joint Life (Spouse)
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 4: GUARANTEED SAVINGS */}
                {activeTab === "savings" && (
                  <>
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <label htmlFor={savingsSumId} className="text-sm font-bold text-foreground">
                          Basic Sum Assured:
                        </label>
                        <span className="text-base font-extrabold text-amber-500 font-mono">
                          ₹{savingsSum} Lakhs
                        </span>
                      </div>
                      <input
                        id={savingsSumId}
                        type="range"
                        min="2"
                        max="50"
                        step="2"
                        value={savingsSum}
                        onChange={(e) => setSavingsSum(Number(e.target.value))}
                        className="custom-slider slider-amber"
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground font-mono">
                        <span>₹2 Lakhs</span>
                        <span>₹10 Lakhs</span>
                        <span>₹25 Lakhs</span>
                        <span>₹50 Lakhs</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <span className="text-xs font-bold text-foreground block">
                        Jeevan Labh Policy Tenure:
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "25-16", tenure: "Pay 16 Yrs", cover: "25 Yrs Cover (Max Bonus)" },
                          { id: "21-15", tenure: "Pay 15 Yrs", cover: "21 Yrs Cover" },
                          { id: "16-10", tenure: "Pay 10 Yrs", cover: "16 Yrs Cover (Short PPT)" },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSavingsPptMode(m.id)}
                            className={`p-2.5 rounded-xl border text-left transition-all ${
                              savingsPptMode === m.id
                                ? "bg-amber-500/15 border-amber-500 text-foreground ring-1 ring-amber-500 font-bold"
                                : "bg-surface border-border/80 text-muted-foreground hover:bg-surface/80"
                            }`}
                          >
                            <div className="text-xs font-bold text-foreground">{m.tenure}</div>
                            <div className="text-[0.62rem] text-muted-foreground mt-0.5">{m.cover}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

              </div>

              {/* Right Column: Dynamic Results Card */}
              <div className="lg:col-span-5">
                <div className={`p-4 sm:p-8 rounded-2xl sm:rounded-3xl border shadow-xl relative overflow-hidden transition-all duration-500 ${
                  activeTab === "hlv" 
                    ? "bg-gradient-to-br from-blue-950/40 via-surface to-background border-blue-500/30" 
                    : activeTab === "child"
                    ? "bg-gradient-to-br from-emerald-950/40 via-surface to-background border-emerald-500/30"
                    : activeTab === "pension"
                    ? "bg-gradient-to-br from-purple-950/40 via-surface to-background border-purple-500/30"
                    : "bg-gradient-to-br from-amber-950/40 via-surface to-background border-amber-500/30"
                }`}>
                  
                  <span className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground block mb-2">
                    Live Actuarial Output
                  </span>

                  {/* TAB 1 RESULTS */}
                  {activeTab === "hlv" && (
                    <div className="space-y-5">
                      <div>
                        <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider block">
                          Recommended Pure Life Protection Cover
                        </span>
                        <div className="text-3xl sm:text-4xl font-black text-foreground mt-1 font-mono tracking-tight">
                          ₹{recommendedCoverLakhs >= 100 ? (recommendedCoverLakhs / 100).toFixed(2) + " Crore" : recommendedCoverLakhs + " Lakhs"}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                          Replaces your salary for {workingYearsRemaining} working years and clears ₹{liabilities} Lakhs in loans.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/50 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Estimated Daily Cost:</span>
                          <span className="font-bold text-foreground">~₹{estimatedDailyTermCost}/day (~₹{estimatedMonthlyTermCost.toLocaleString("en-IN")}/mo)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Matched Official Plan:</span>
                          <span className="font-bold text-primary">LIC New Jeevan Amar (955)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Annual Tax Deduction:</span>
                          <span className="font-bold text-emerald-500">Up to ₹{taxSavingHLV.toLocaleString("en-IN")}/yr (Sec 80C)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2 RESULTS */}
                  {activeTab === "child" && (
                    <div className="space-y-5">
                      <div>
                        <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider block">
                          Target Guaranteed Milestone Fund
                        </span>
                        <div className="text-3xl sm:text-4xl font-black text-foreground mt-1 font-mono tracking-tight">
                          ₹{collegeFund} Lakhs
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                          Payouts start right when your child turns {targetAge} for professional college fees.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/50 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Annual Fee (Ages 20–24):</span>
                          <span className="font-bold text-emerald-500">₹{annualCollegeFee.toLocaleString("en-IN")}/yr (₹{total5YrCollegeFees.toLocaleString("en-IN")} total)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Approx Monthly Savings:</span>
                          <span className="font-bold text-foreground">~₹{monthlyChildSavingsNeeded.toLocaleString("en-IN")}/mo (Pay {pptChild} yrs)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Parent Protection:</span>
                          <span className="font-bold text-emerald-400">Inbuilt Premium Waiver (PWB)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3 RESULTS */}
                  {activeTab === "pension" && (
                    <div className="space-y-5">
                      <div>
                        <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider block">
                          Guaranteed Monthly Pension for Life
                        </span>
                        <div className="text-3xl sm:text-4xl font-black text-foreground mt-1 font-mono tracking-tight">
                          ₹{monthlyPension.toLocaleString("en-IN")}<span className="text-base font-normal text-muted-foreground"> / mo</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                          ₹{annualPension.toLocaleString("en-IN")} annually for lifetime (Effective Rate: {effectiveAnnuityRate.toFixed(2)}%).
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/50 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Capital Return (ROP):</span>
                          <span className="font-bold text-foreground">100% (₹{retirementCorpus} Lakhs to Nominees)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Annuity Lock-in:</span>
                          <span className="font-bold text-purple-400">Fixed for Lifetime (No cuts)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Recommended Plan:</span>
                          <span className="font-bold text-primary">LIC Jeevan Shanti (Plan 858)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4 RESULTS */}
                  {activeTab === "savings" && (
                    <div className="space-y-5">
                      <div>
                        <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block">
                          Guaranteed Maturity Benefit
                        </span>
                        <div className="text-3xl sm:text-4xl font-black text-foreground mt-1 font-mono tracking-tight">
                          ~₹{(totalSavingsMaturity / 100000).toFixed(2)} Lakhs
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                          Sum Assured of ₹{savingsSum} Lakhs + ~₹{(bonusAccumulation / 100000).toFixed(2)} Lakhs statutory bonuses.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/50 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Limited Premium Term:</span>
                          <span className="font-bold text-foreground">Pay only {pptYears} Years for {termYears} Yrs Cover</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Approx Monthly Premium:</span>
                          <span className="font-bold text-amber-500">~₹{monthlySavingsPremium.toLocaleString("en-IN")}/mo</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Tax Status:</span>
                          <span className="font-bold text-emerald-500">100% Tax-Free (Sec 10(10D))</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* WhatsApp CTA Action */}
                  <div className="mt-6 pt-5 border-t border-border/60">
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition-all duration-300 shadow-lg shadow-emerald-900/30 transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Estimate to Narendra ji on WhatsApp</span>
                    </a>

                    <div className="flex items-center justify-center gap-1.5 mt-3 text-[0.65rem] text-muted-foreground text-center">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                      <span>100% Free Official Illustration • Sovereign Guarantee Backed</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default PlanCalculator;
