import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "../types";

const FAQS_DATA: FaqItem[] = [
  {
    id: "nd_def",
    category: "General",
    question: "What actually is a Naturopathic Doctor (ND)?",
    answer: "A Naturopathic Doctor is a regulated healthcare professional who has completed a pre-medical bachelor's degree followed by a rigorous 4-year post-graduate degree at an accredited naturopathic college (such as the Canadian College of Naturopathic Medicine). NDs are trained in clinical diagnostics, pharmacology, botanical medicine, and physical therapeutics. We aim to locate physical or biochemical imbalances and address their root causes using natural medicine combined with standard modern testing."
  },
  {
    id: "nd_difference",
    category: "General",
    question: "How is an ND different from a classic Medical Doctor (MD)?",
    answer: "While MDs and NDs study identical anatomical and laboratory sciences, our diagnostic lens differs. MDs focus primarily on symptomatic disease management and pharmaceutical interventions. NDs focus on identifying root system blockages, supporting physiological recovery, and preventing disease. Dr. Winton spends 75 minutes at initial visits mapping your history, nutrition, sleep, and lifestyle to develop custom protocols, whereas an MD visit in Ontario is typically shorter and symptom-specific."
  },
  {
    id: "insurance",
    category: "Insurance & Pricing",
    question: "Are Dr. Morgan Winton's consultations covered by OHIP or insurance?",
    answer: "Naturopathic visits are not covered by OHIP (Ontario Health Insurance Plan). However, virtually all extended health insurance provider policies (e.g. Sun Life, Canada Life, Manulife, Green Shield) include robust annual coverage allocations for registered Naturopathic Doctors. We provide complete itemized receipts containing Dr. Winton's ND registration code for rapid reimbursement."
  },
  {
    id: "first_visit",
    category: "Treatment Options",
    question: "What should I expect during my first initial consultation?",
    answer: "Your initial visit spans 75 comprehensive minutes. Dr. Winton conducts a deep dive into your medical history, dietary patterns, sleep hygiene, and active symptoms. If you have any recent blood work or clinical tests from your GP, she will review those as well. Together, you will form an initial treatment blueprint and decide if specialized functional lab panels (such as the DUTCH hormone test or SIBO breath test) are necessary to refine your progress."
  },
  {
    id: "side_by_side",
    category: "Treatment Options",
    question: "Can Dr. Winton coordinate with my MD or fertility IVF specialist?",
    answer: "Absolutely. Dr. Morgan Winton regularly coordinates and collaborates alongside standard family practitioners, reproductive endocrinologists, and IVF clinics. Integrations are fully customized so that natural supplements, acupuncture sessions, and dietary pivots safely align with active pharmaceutical regimens or physical procedures."
  },
  {
    id: "prescribe",
    category: "Treatment Options",
    question: "Can Dr. Winton prescribe pharmaceutical drugs or Bioidentical Hormones?",
    answer: "Yes. In Ontario, Naturopathic Doctors who have completed the prescribing examinations are licensed to prescribe bio-identical hormones (including natural topical progesterone, estrogens, and desiccated thyroid hormone) as well as specific high-dose vitamin injection therapies."
  }
];

export default function Faqs() {
  const [activeFAQ, setActiveFAQ] = useState<string | null>("nd_def");
  const [activeCategory, setActiveCategory] = useState<"All" | "General" | "Insurance & Pricing" | "Treatment Options">("All");

  const filteredFaqs = FAQS_DATA.filter(
    (faq) => activeCategory === "All" || faq.category === activeCategory
  );

  return (
    <section id="faq" className="py-24 bg-brand-bg relative border-t border-brand-border">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center mb-16 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-[#B07D62] font-bold mb-3">
            Common Inquiries
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-brand-text tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-brand-muted mt-3 text-sm max-w-lg mx-auto">
            Get transparent information on clinical credentials, insurance mapping, and what to expect during your natural healthcare journey.
          </p>
        </div>

        {/* Category Filter buttons - Geometric style */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {(["All", "General", "Insurance & Pricing", "Treatment Options"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveFAQ(null);
              }}
              className={`px-4 py-2 rounded-none text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-brand-sage border-brand-sage text-white"
                  : "bg-white border-brand-border text-brand-muted hover:bg-brand-light-green/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions layout - Geometric rectangles */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = activeFAQ === faq.id;
            return (
              <div 
                key={faq.id}
                className={`border rounded-none overflow-hidden transition-all duration-300 text-left ${
                  isOpen 
                    ? "bg-brand-light-green/10 border-brand-sage shadow-xs" 
                    : "bg-white border-brand-border hover:border-brand-sage/65"
                }`}
              >
                {/* Accordion header trigger */}
                <button
                  onClick={() => setActiveFAQ(isOpen ? null : faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif text-sm md:text-base font-bold text-brand-text leading-snug">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full bg-brand-light-green text-brand-sage border border-brand-border/40 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion body content */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-brand-border bg-white">
                    <p className="text-brand-muted text-xs md:text-sm leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
