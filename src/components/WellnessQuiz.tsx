import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Activity, 
  ChevronRight, 
  ChevronLeft, 
  Loader2, 
  CheckCircle2, 
  ArrowRight, 
  RefreshCw, 
  FileText,
  BadgeAlert,
  Flame,
  Stethoscope,
  Heart
} from "lucide-react";
import { WellnessAssessment } from "../types";

// Static mapping of categories to common symptoms
const FOCUS_CATEGORIES = [
  {
    name: "Fertility & Reproductive Health",
    description: "Preparing for natural conception, IVF/IUI cycles, or addressing issues like PCOS and endometriosis.",
    icon: Heart,
    symptoms: [
      "Irregular menstrual cycles",
      "PMS / mood shifts",
      "PCOS or Endometriosis",
      "Unexplained fertility concerns",
      "Upcoming IVF / IUI cycle support",
      "Low libido / vitality cycles"
    ]
  },
  {
    name: "Hormone Balancing & Midlife Health",
    description: "Tackling perimenopausal fatigue, hot flashes, brain fog, adult acne, or thyroid sluggishness.",
    icon: Flame,
    symptoms: [
      "Hot flashes / night sweats",
      "Adult acne / hair premium changes",
      "Unexplained energy drops (wired yet tired)",
      "Insomnia or disrupted sleep patterns",
      "Weight fluctuation struggles",
      "Sensitivity to cold or heat (sluggish thyroid)"
    ]
  },
  {
    name: "Digestive Reinvention",
    description: "Unraveling bloating, food sensitivities, stomach pain, gas, SIBO, or chronic systemic indigestion.",
    icon: Activity,
    symptoms: [
      "Severe post-meal gas & bloating",
      "Reflux / heartburn",
      "Alternating constipation / loose stools",
      "Suspected gluten, dairy or food sensitivities",
      "Sugar or carbohydrate cravings",
      "Chronic abdominal tension or cramps"
    ]
  },
  {
    name: "General Energy & Performance",
    description: "Restoring physical reserve capacity, combating burnouts, lifting brain fog, and building immunity.",
    icon: Sparkles,
    symptoms: [
      "Severe mid-afternoon fatigue crash (3-5 PM)",
      "Persistent brain fog and memory blockages",
      "Sore muscles and sluggish training recovery",
      "Low resilience to stressful triggers",
      "Frequent colds or slow immune defenses",
      "Reliance on caffeine to feel functional"
    ]
  }
];

interface WellnessQuizProps {
  onPrePopulateBooking: (goal: string, clientContext: string) => void;
}

export default function WellnessQuiz({ onPrePopulateBooking }: WellnessQuizProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customContext, setCustomContext] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [assessment, setAssessment] = useState<WellnessAssessment | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Loading animation state messages
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const loadingPhrases = [
    "Evaluating key systemic endocrine balances...",
    "Correlating pathways of micro-nutrient synthesis...",
    "Formulating botanical support recommendations...",
    "Aligning Toronto clinical diagnostics and advanced labs...",
    "Finalizing Dr. Winton's restorative guide..."
  ];

  const handleGoalSelect = (goalName: string) => {
    setSelectedGoal(goalName);
    setSelectedSymptoms([]);
    setStep(2);
  };

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const currentCategory = FOCUS_CATEGORIES.find(c => c.name === selectedGoal);

  const startSymptomAnalysis = async () => {
    setLoading(true);
    setErrorMsg(null);
    setLoadingStep(0);

    // Dynamic rotation of loading messages
    const textTimer = setInterval(() => {
      setLoadingStep(prev => (prev + 1) % loadingPhrases.length);
    }, 1800);

    try {
      const response = await fetch("/api/wellness-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          healthGoal: selectedGoal,
          symptoms: selectedSymptoms,
          otherContext: customContext
        })
      });

      if (!response.ok) {
        throw new Error("Assessment failed to process on server.");
      }

      const result: WellnessAssessment = await response.json();
      setAssessment(result);
      setStep(4);
    } catch (error: any) {
      console.error(error);
      setErrorMsg("Our system failed to compile a custom live assessment. We have loaded your localized therapeutic strategy outline below.");
    } finally {
      clearInterval(textTimer);
      setLoading(false);
    }
  };

  const restartQuiz = () => {
    setStep(1);
    setSelectedGoal("");
    setSelectedSymptoms([]);
    setCustomContext("");
    setAssessment(null);
    setErrorMsg(null);
  };

  const handlePrepopulate = () => {
    if (!selectedGoal) return;
    const itemsText = `I completed the AI wellness questionnaire. Main goal: ${selectedGoal}. Selected symptoms: ${selectedSymptoms.join(", ")}. Notes: ${customContext}`;
    onPrePopulateBooking(selectedGoal, itemsText);
    
    // Smooth scroll down to consultation section
    const element = document.getElementById("consultation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="wellness-quiz" className="relative py-24 bg-brand-bg border-t border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-light-green text-brand-sage border border-brand-border/40 font-mono text-[9px] uppercase tracking-widest font-bold mb-4">
            <Sparkles className="w-3 h-3 text-brand-sage" /> Free Virtual Pre-Screener
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-brand-text tracking-tight mb-3">
            Interactive Wellness Assessor
          </h2>
          <p className="text-brand-muted max-w-xl mx-auto text-sm leading-relaxed">
            Identify key physiological indices, map active complaints, and receive automated, evidence-guided suggestions to sync with Dr. Winton prior to your consultation.
          </p>
        </div>

        {/* Outer step container - Geometric Sharp Border styling */}
        <div className="bg-white rounded-none border border-brand-border shadow-xs overflow-hidden min-h-[460px] flex flex-col justify-between">
          
          {/* Step indicator bar */}
          {step < 4 && (
            <div className="bg-brand-bg px-8 py-4 border-b border-brand-border flex items-center justify-between text-left">
              <span className="text-[10px] font-mono tracking-widest text-[#B07D62] font-bold">
                QUESTIONNAIRE ASSESSOR — STEP {step} OF 3
              </span>
              <div className="flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div 
                    key={s} 
                    className={`h-2 transition-all duration-300 ${
                      step === s ? "w-8 bg-brand-sage" : s < step ? "w-4 bg-brand-light-green" : "w-2 bg-brand-border"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Core Content Box with Animation */}
          <div className="p-8 md:p-10 flex-grow flex flex-col justify-center">
            
            {/* Loading Cover */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center space-y-5"
                >
                  <Loader2 className="w-10 h-10 text-brand-sage animate-spin" />
                  <div className="space-y-2">
                    <p className="font-serif font-medium text-brand-text text-lg">Dr. Winton&apos;s Assistant is Processing...</p>
                    <p className="text-brand-muted text-xs font-mono tracking-wide max-w-md animate-pulse">{loadingPhrases[loadingStep]}</p>
                  </div>
                </motion.div>
              ) : step === 1 ? (
                /* STEP 1: Focus Goal Selection */
                <motion.div
                  key="step1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-left"
                >
                  <h3 className="text-base font-bold font-mono uppercase tracking-widest text-brand-text mb-2">
                    What is your absolute primary therapeutic focus?
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {FOCUS_CATEGORIES.map((category) => {
                      const IconComp = category.icon;
                      return (
                        <button
                          key={category.name}
                          onClick={() => handleGoalSelect(category.name)}
                          className="text-left p-5 rounded-none bg-white border border-brand-border hover:border-[#B07D62] hover:bg-brand-light-green/20 transition-all group flex gap-4 cursor-pointer"
                        >
                          <div className="p-2.5 rounded-full bg-brand-light-green text-brand-sage group-hover:bg-brand-sage group-hover:text-white transition-colors h-fit mt-0.5">
                            <IconComp className="w-5 h-5 flex-shrink-0" />
                          </div>
                          <div>
                            <h4 className="font-serif text-brand-text font-bold text-sm tracking-tight group-hover:text-brand-sage transition-colors">
                              {category.name}
                            </h4>
                            <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                              {category.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : step === 2 ? (
                /* STEP 2: Symptom selection checkboxes */
                <motion.div
                  key="step2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-left"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase text-[#B07D62] font-bold tracking-widest block">
                      DIVISION: {selectedGoal}
                    </span>
                    <h3 className="text-lg md:text-xl font-serif text-brand-text font-medium">
                      Select all symptoms you have currently active:
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {currentCategory?.symptoms.map((symptom) => {
                      const isChecked = selectedSymptoms.includes(symptom);
                      return (
                        <button
                          key={symptom}
                          onClick={() => handleSymptomToggle(symptom)}
                          className={`flex items-center text-left p-4 rounded-none border transition-all cursor-pointer ${
                            isChecked 
                              ? "border-[#B07D62] bg-[#FAF7F2] text-brand-text relative" 
                              : "border-brand-border hover:border-brand-sage text-brand-muted"
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center mr-3 ${
                            isChecked ? "bg-brand-sage border-brand-sage text-white" : "border-brand-border bg-white"
                          }`}>
                            {isChecked && <CheckCircle2 className="w-3 h-3 text-white stroke-[3]" />}
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider">{symptom}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedSymptoms.length === 0 && (
                    <p className="text-xs text-brand-muted italic mt-2">
                      💡 Select at least one symptom to proceed, or click next to analyze general wellness state.
                    </p>
                  )}
                </motion.div>
              ) : step === 3 ? (
                /* STEP 3: Freeform note description */
                <motion.div
                  key="step3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-left"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase text-brand-sage font-bold tracking-widest block">
                      Almost Finished
                    </span>
                    <h3 className="text-lg md:text-xl font-serif text-brand-text font-medium">
                      Define any clinical notes or specific systemic concerns:
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs text-brand-muted font-medium block">
                      Explain any prior lab work, dietary habits, localized stress indicators, or clinical objectives (optional):
                    </label>
                    <textarea
                      value={customContext}
                      onChange={(e) => setCustomContext(e.target.value)}
                      placeholder="e.g. Diagnosed with mild iron depletion last season; very high stress corporate workload; interested in herbal support instead of synthetic prescriptions..."
                      rows={4}
                      className="w-full rounded-none border border-brand-border p-4 text-brand-text text-sm focus:border-brand-sage focus:outline-none transition-colors bg-brand-bg resize-none font-sans"
                    />
                  </div>
                </motion.div>
              ) : (
                /* STEP 4: Comprehensive Premium Report Display */
                assessment && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-8 py-2 text-left"
                  >
                    {/* Header bar of returned report */}
                    <div className="border-b border-brand-border pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-mono text-brand-sage uppercase tracking-widest font-bold">
                          Dr. Morgan Winton, ND — Interactive Assessor Report
                        </p>
                        <h3 className="text-xl md:text-2xl font-serif text-brand-text font-medium mt-1">
                          Tailored Educational Synthesis
                        </h3>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none border border-brand-border text-[10px] font-bold uppercase tracking-wider text-brand-text hover:bg-brand-light-green/30 transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" /> Print / Save PDF
                        </button>
                        <button
                          onClick={restartQuiz}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none border border-brand-border text-[10px] font-bold uppercase tracking-wider text-brand-text hover:bg-brand-light-green/30 transition-colors cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" /> Reset
                        </button>
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="p-3 bg-amber-50 text-amber-900 border border-amber-200 text-xs rounded-none">
                        {errorMsg}
                      </div>
                    )}

                    {assessment.isDemoFallback && (
                      <div className="p-3.5 bg-brand-light-green text-brand-sage text-xs border border-brand-border/60 rounded-none font-bold font-sans flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-sage animate-ping" />
                        We generated Dr. Winton&apos;s custom localized template analysis for you.
                      </div>
                    )}

                    {/* 1. Compassionate Overview */}
                    <div className="bg-[#E5EADF]/30 border-l-4 border-brand-rust border-y border-r border-brand-border p-6 rounded-none space-y-2">
                      <h4 className="text-[10px] font-mono tracking-widest text-[#B07D62] font-bold uppercase">
                        Clinical Overview
                      </h4>
                      <p className="text-brand-text text-sm leading-relaxed font-sans">
                        {assessment.overview}
                      </p>
                    </div>

                    {/* Grid of details */}
                    <div className="grid md:grid-cols-2 gap-6">
                      
                      {/* Potential systemic imbalances */}
                      <div className="space-y-3 bg-white p-5 rounded-none border border-brand-border">
                        <div className="flex items-center gap-2">
                          <BadgeAlert className="w-4 h-4 text-[#B07D62]" />
                          <h4 className="font-serif text-xs font-bold text-brand-text uppercase tracking-wide">
                            Potential Imbalances to Explore
                          </h4>
                        </div>
                        <ul className="space-y-2.5">
                          {assessment.potentialImbalances.map((item, idx) => (
                            <li key={idx} className="text-xs text-brand-muted leading-relaxed pl-3 border-l-2 border-brand-sage">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Nutritional/Dietary Factors */}
                      <div className="space-y-3 bg-white p-5 rounded-none border border-brand-border">
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4 text-brand-sage" />
                          <h4 className="font-serif text-xs font-bold text-brand-text uppercase tracking-wide">
                            Dietary &amp; Botanical Modulation
                          </h4>
                        </div>
                        <ul className="space-y-2.5">
                          {assessment.nutritionalDietaryFocus.map((item, idx) => (
                            <li key={idx} className="text-xs text-brand-muted leading-relaxed flex gap-2">
                              <span className="text-[#B07D62] select-none font-bold">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Supportive Lifestyle Remedies */}
                      <div className="space-y-3 bg-white p-5 rounded-none border border-brand-border">
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-brand-sage" />
                          <h4 className="font-serif text-xs font-bold text-brand-text uppercase tracking-wide">
                            Supporting Lifestyle Practices
                          </h4>
                        </div>
                        <ul className="space-y-2.5">
                          {assessment.supportiveLifestyleRemedies.map((item, idx) => (
                            <li key={idx} className="text-xs text-brand-muted leading-relaxed flex gap-2 items-start pt-0.5">
                              <span className="w-1.5 h-1.5 bg-[#B07D62] rounded-full mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Recommended Lab testing */}
                      <div className="space-y-3 bg-white p-5 rounded-none border border-brand-border">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-brand-sage" />
                          <h4 className="font-serif text-xs font-bold text-brand-text uppercase tracking-wide">
                            Recommended Advanced Diagnostics
                          </h4>
                        </div>
                        <ul className="space-y-2.5">
                          {assessment.recommendedLabTests.map((item, idx) => (
                            <li key={idx} className="text-xs text-brand-muted leading-relaxed pl-3 border-l-2 border-brand-border">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    {/* Warm signoff & CTA */}
                    <div className="border-t border-brand-border pt-6 space-y-4 text-center">
                      <p className="text-sm italic text-brand-muted font-serif leading-relaxed px-4">
                        &ldquo;{assessment.naturopathicAconite}&rdquo;
                      </p>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
                        <button
                          onClick={handlePrepopulate}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B07D62] hover:bg-[#a06f54] text-white font-bold text-xs uppercase tracking-widest px-6 py-4 rounded-none shadow-sm transition-colors cursor-pointer group"
                        >
                          Import Assessment &amp; Book Virtual Meet 
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                          onClick={restartQuiz}
                          className="text-[10px] font-mono font-bold text-brand-muted hover:text-brand-text transition-colors uppercase py-2 underline underline-offset-4 tracking-wider"
                        >
                          Redo Questionnaire
                        </button>
                      </div>
                    </div>

                    {/* Protected Medical Disclaimer */}
                    <div className="p-4 bg-brand-bg text-[10px] text-brand-muted rounded-none leading-relaxed border border-brand-border">
                      <strong className="text-brand-text uppercase font-mono block mb-1">Clinical Disclaimer:</strong>
                      {assessment.medicalDisclaimer}
                    </div>

                  </motion.div>
                )
              )}
            </AnimatePresence>

          </div>

          {/* Action button footer (only for steps 2 and 3) */}
          {step < 4 && !loading && (
            <div className="bg-brand-bg px-8 py-5 border-t border-brand-border flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((step - 1) as any)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#B07D62] hover:text-brand-text cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step === 2 && (
                <button
                  type="button"
                  disabled={selectedSymptoms.length === 0}
                  onClick={() => setStep(3)}
                  className={`inline-flex items-center gap-1.5 px-5 py-3 rounded-none text-xs font-bold uppercase tracking-widest transition-all ${
                    selectedSymptoms.length > 0 
                      ? "bg-brand-text text-white hover:bg-brand-sage cursor-pointer" 
                      : "bg-brand-border text-brand-muted cursor-not-allowed"
                  }`}
                >
                  Next Step <ChevronRight className="w-4 h-4" />
                </button>
              )}

              {step === 3 && (
                <button
                  type="button"
                  onClick={startSymptomAnalysis}
                  className="inline-flex items-center gap-1.5 bg-brand-sage hover:bg-brand-sage-dark text-white px-5 py-3 rounded-none text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Process Clinical Mapping <Sparkles className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}export {};
