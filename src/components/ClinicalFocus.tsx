import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Flame, 
  Activity, 
  Sparkles, 
  AlertCircle,
  ArrowRight
} from "lucide-react";

export interface FocusItem {
  id: string;
  title: string;
  shortDesc: string;
  icon: React.ElementType;
  highlights: string[];
  cases: string[];
}

const CLINICAL_FOCUS_DATA: FocusItem[] = [
  {
    id: "fertility",
    title: "Fertility & Reproductive Support",
    shortDesc: "Comprehensive preparation for natural conception, recurrent pregnancy loss, or synchronized support during active IVF and IUI cycles.",
    icon: Heart,
    highlights: [
      "Optimizing ovarian response, egg & sperm cellular quality.",
      "Supportive therapy for cycles during IVF/IUI transfers.",
      "Resolving irregular menstruation cycle phases and hormonal anomalies."
    ],
    cases: ["PCOS & Endometriosis", "Luteal Phase Defect", "Unexplained Infertility", "Recurrent Loss Support"]
  },
  {
    id: "hormones",
    title: "Endocrine & Hormone Optimization",
    shortDesc: "Modulating perimenopausal transitions, thyroid sluggishness, and severe stress-induced cortisol fatigue.",
    icon: Flame,
    highlights: [
      "Easing night sweats, hot flashes, mood disturbances, & brain fog.",
      "In-depth analysis of complete thyroid hormones beyond standard TSH.",
      "Re-establishing daily cortisol rhythms to conquer adrenal fatigue."
    ],
    cases: ["Menopause & Perimenopause", "Hypothyroidism & Hashimoto's", "Adrenal Fatigue (HPA-Axis)", "Insulin Resistance"]
  },
  {
    id: "digestion",
    title: "Digestive Restoration & Microbiome",
    shortDesc: "Treating SIBO, chronic gas and bloating, leaky gut, and resolving complex dietary intolerances.",
    icon: Activity,
    highlights: [
      "Evaluating small intestinal bacterial overgrowth (SIBO) via breath testing.",
      "Promoting mucous barrier repair and sealing tight junctions.",
      "Designing individualized, sustainable gut-microbial rotation diets."
    ],
    cases: ["Severe Gas & Bloating", "IBS & Leaky Gut", "SIBO (Hydrogen/Methane)", "Food Sensitivity Clusters"]
  },
  {
    id: "acupuncture",
    title: "Cosmetic & Holistic Acupuncture",
    shortDesc: "Pioneering non-toxic facial rejuvenation acupuncture and constitutional treatments to nurture skin structure and glow.",
    icon: Sparkles,
    highlights: [
      "Triggering natural collagen and elastin production via micro-acupuncture points.",
      "Boosting facial lymph drainage to resolve dark circles and fluid puffiness.",
      "Constitutional meridian treatment to balance body systems concurrently."
    ],
    cases: ["Facial Fine Lines", "Dull Skin & Vitality Loss", "Chronic Jaw Tension (TMJ)", "Hormonal Skin Outbreaks"]
  }
];

export default function ClinicalFocus() {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const scrollQuiz = () => {
    const quizSection = document.getElementById("wellness-quiz");
    if (quizSection) {
      quizSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="clinical-focus" className="py-24 bg-brand-bg relative border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-left">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#B07D62] font-bold mb-3">
              Advanced Clinical Focus
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-brand-text tracking-tight leading-tight">
              Evidence-Based Specialties of Dr. Morgan Winton, ND
            </h2>
          </div>
          <p className="text-brand-muted max-w-sm text-sm leading-relaxed">
            With over two decades of clinical service in Toronto, Dr. Winton approaches complex health conditions with thorough diagnostics and structured natural blueprints.
          </p>
        </div>

        {/* Focus Grid - Geometric Grid Box */}
        <div className="grid md:grid-cols-2 gap-px bg-brand-border border border-brand-border">
          {CLINICAL_FOCUS_DATA.map((item, idx) => {
            const Icon = item.icon;
            const isExpanded = activeItem === item.id;

            return (
              <div 
                key={item.id}
                className={`bg-white p-6 md:p-8 transition-all duration-300 text-left hover:bg-brand-sage hover:text-white group relative ${
                  isExpanded ? "bg-brand-light-green/20" : ""
                }`}
              >
                {/* Visual sequential indexing */}
                <div className="absolute top-4 right-6 text-[10px] font-mono opacity-30 font-bold group-hover:opacity-60">
                  0{idx + 1}
                </div>

                <div className="flex flex-col h-full justify-between gap-6">
                  <div>
                    {/* Header bar of card */}
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="p-2.5 bg-brand-light-green text-brand-sage rounded-full group-hover:bg-brand-sage-dark group-hover:text-brand-light-green transition-colors">
                        <Icon className="w-5 h-5 flex-shrink-0" />
                      </div>
                      <h3 className="font-serif text-lg md:text-xl font-medium text-brand-text group-hover:text-white transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-brand-muted text-sm leading-relaxed group-hover:text-white/90 transition-colors">
                      {item.shortDesc}
                    </p>

                    {/* Expandable detailed strategies */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden mt-6 pt-6 border-t border-brand-border/60 space-y-5"
                        >
                          {/* Strategic Clinical Focus points */}
                          <div className="space-y-3">
                            <span className="text-[10px] uppercase font-mono font-bold text-brand-text group-hover:text-white tracking-widest block">
                              Clinical Strategy &amp; Testing:
                            </span>
                            <ul className="space-y-2.5">
                              {item.highlights.map((point, pointIdx) => (
                                <li key={pointIdx} className="text-xs text-brand-muted group-hover:text-white/95 font-sans leading-relaxed flex gap-2">
                                  <span className="text-brand-sage group-hover:text-[#B07D62] select-none">✦</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Common complaints */}
                          <div className="space-y-2">
                            <span className="text-[10px] uppercase font-mono font-bold text-brand-text group-hover:text-white tracking-widest block">
                              Common Manifestations:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {item.cases.map((cs) => (
                                <span 
                                  key={cs}
                                  className="text-[9px] font-mono tracking-wide font-semibold bg-brand-light-green px-2.5 py-1 text-brand-sage rounded-none group-hover:bg-brand-sage-dark group-hover:text-white border border-brand-border/40"
                                >
                                  {cs}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Trigger bottom controls */}
                  <div className="flex items-center justify-between border-t border-brand-border/40 pt-4 mt-2">
                    <button
                      onClick={() => setActiveItem(isExpanded ? null : item.id)}
                      className="text-xs font-bold uppercase tracking-wider text-brand-text group-hover:text-white hover:underline underline-offset-4 cursor-pointer"
                    >
                      {isExpanded ? "Collapse Details" : "View Highlights"}
                    </button>
                    
                    <button
                      onClick={scrollQuiz}
                      className="inline-flex items-center gap-1.5 text-xs text-brand-muted group-hover:text-white/80 font-mono transition-colors group"
                    >
                      Pre-Screen <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Support Callout - Terracotta alignment */}
        <div className="mt-16 bg-brand-light-green/40 rounded-none border-l-4 border-[#B07D62] border-y border-r border-brand-border p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left max-w-xl">
            <div className="p-3 bg-white rounded-full border border-brand-border text-[#B07D62] hidden sm:block shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-brand-text text-base">Not sure which focus area fits your symptoms?</h4>
              <p className="text-brand-muted text-xs md:text-sm mt-1 leading-relaxed">
                Take our virtual health pre-screening assessment. Our system highlights your active symptoms against potential naturopathic therapies.
              </p>
            </div>
          </div>
          <button
            onClick={scrollQuiz}
            className="w-full md:w-auto shrink-0 bg-[#B07D62] text-white hover:bg-[#a06f54] text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-none transition-colors cursor-pointer text-center"
          >
            Launch Interactive Assessor
          </button>
        </div>

      </div>
    </section>
  );
}
