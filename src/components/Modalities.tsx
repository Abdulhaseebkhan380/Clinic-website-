import React, { useState } from "react";
import { 
  Apple, 
  Sparkles, 
  Leaf, 
  Activity, 
  ClipboardCheck, 
} from "lucide-react";

interface ModalityItem {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  detailedBullets: string[];
  clinicalSignificance: string;
}

const MODALITIES_DATA: ModalityItem[] = [
  {
    id: "nutrition",
    name: "Clinical Nutrition",
    description: "Aligning your cellular biochemistry with dense, therapeutic, bio-individual food protocols to address systemic inflammation or digestive repair.",
    icon: Apple,
    detailedBullets: [
      "Customized therapeutic diets (Low FODMAP, anti-inflammatory, carbohydrate controlled).",
      "Correction of micro-nutrient imbalances (B12, zinc, fat-soluble vitamins, magnesium).",
      "Elimination and re-challenge testing to address food sensitivity patterns.",
      "Evidence-based nutraceutical dosing (e.g. therapeutic amino acids, omega-3 acids)."
    ],
    clinicalSignificance: "Rather than generalized calorie counting, food is analyzed as an instructional signal to modulate gene expression, reduce gut inflammation, and construct healthy hormone cells."
  },
  {
    id: "acupuncture",
    name: "Traditional & Cosmetic Acupuncture",
    description: "Inserting high-quality fine single-use filament needles to activate somatic, pelvic, and anti-inflammatory nervous feedback.",
    icon: Sparkles,
    detailedBullets: [
      "Pelvic-sensory acupuncture to stimulate blood flow and coordinate regular ovulation.",
      "Trigger point releases for myofascial skeletal alignments and chronic TMJ jaw tightness.",
      "Facial Rejuvenation Acupuncture using fine intradermal needles to encourage native collagen synthesis.",
      "Nervous system down-regulation to calm elevated sympathetic (fight-or-flight) spikes."
    ],
    clinicalSignificance: "Acupuncture is shown to stimulate natural endorphin releases, improve circulation to target viscera (including ovaries and gut tissues), and modulate local local facial cellular elasticity."
  },
  {
    id: "botanical",
    name: "Botanical & Herbal Medicine",
    description: "Utilizing highly concentrated, pure standardized herbal extracts to gently support hormone transition, liver clearance pathways, and digestive muscle tone.",
    icon: Leaf,
    detailedBullets: [
      "Herbal adaptogens (Rhodiola, Ashwagandha) to modulate the stress cortisol curves.",
      "Nontoxic antimicrobial tinctures (oregano, berberine, garlic) to eliminate digestive overgrowths like SIBO.",
      "Phyto-hormone tinctures (Vitex, Black Cohosh) to aid natural progesterone and estrogen balancing.",
      "Custom anti-spasmodic herbal infusions to soothe enteric tension and cramps."
    ],
    clinicalSignificance: "Plants have hundreds of active chemistry blocks. Custom compounding combines these synergistic elements to achieve powerful target therapeutic gains with minimal biological stress."
  },
  {
    id: "bhrt",
    name: "Hormone Replacement & Prescriptions",
    description: "Integrating modern laboratory surveillance with personalized, bio-identical hormone support (BHRT) and natural thyroid restoration.",
    icon: Activity,
    detailedBullets: [
      "Custom natural progesterone cream or gel balancing to address luteal deficiencies.",
      "Desiccated thyroid or targeted active thyroid hormone (T3/T4) synchronization.",
      "Bio-identical topical estrogen formulations for severe perimenopausal concerns.",
      "Pre-requisite baseline and ongoing 3-month laboratory surveillance."
    ],
    clinicalSignificance: "Unlike synthetic hormones, bio-identical hormones share an identical molecular blueprint as the ones your body naturally makes, allowing highly precise, bio-mimetic receptor binding."
  },
  {
    id: "testing",
    name: "Advanced Functional Labs",
    description: "Deploying high-precision diagnostic testing beyond basic standard panels to uncover hidden biological bottlenecks.",
    icon: ClipboardCheck,
    detailedBullets: [
      "DUTCH Test (Dried Urine test for Comprehensive Hormones) mapping progesterone, cortisol, DHEA, & metabolites.",
      "Lactulose Hydrogen & Methane SIBO breath tests to assess upper bowel bacterial profiles.",
      "GI-MAP DNA PCR stool screens evaluating digestive capability, dysbiosis, pathogens, and mucosal immunity.",
      "Comprehensive thyroid metrics including Free T3, Free T4, antibodies, and Reverse T3."
    ],
    clinicalSignificance: "Having actual data eliminates diagnostic guessing. Lab parameters allow Dr. Morgan Winton to build laser-focused protocols optimized to your specific metabolic rate."
  }
];

export default function Modalities() {
  const [selectedId, setSelectedId] = useState<string>("nutrition");
  const selectedModality = MODALITIES_DATA.find(m => m.id === selectedId) || MODALITIES_DATA[0];

  return (
    <section id="modalities" className="py-24 bg-brand-bg relative border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-[#B07D62] font-bold mb-3">
            Available Therapeutics
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-brand-text tracking-tight max-w-xl mx-auto leading-tight">
            Naturopathic Modalities &amp; Holistic Therapies
          </h2>
          <p className="text-brand-muted max-w-lg mx-auto text-sm mt-3 leading-relaxed">
            Dr. Morgan Winton, ND, combines classic botanical healing with modern pharmaceutical licensing and functional laboratory testing.
          </p>
        </div>

        {/* Tab Layout Container - Geometric lines */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Tab buttons sidebar column */}
          <div className="lg:col-span-4 space-y-2">
            {MODALITIES_DATA.map((modality) => {
              const IconComp = modality.icon;
              const isSelected = modality.id === selectedId;

              return (
                <button
                  key={modality.id}
                  onClick={() => setSelectedId(modality.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-none border text-left transition-all cursor-pointer ${
                    isSelected 
                      ? "bg-white border-brand-border font-semibold text-brand-text shadow-sm ring-1 ring-brand-sage/10" 
                      : "bg-brand-light-green/10 border-brand-border/40 hover:bg-brand-light-green/40 hover:border-brand-border text-brand-muted hover:text-brand-text"
                  }`}
                >
                  <div className={`p-2 rounded-full transition-colors ${
                    isSelected ? "bg-brand-sage text-white" : "bg-white text-brand-sage shadow-xs border border-brand-border/60"
                  }`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">{modality.name}</span>
                </button>
              );
            })}
          </div>

          {/* Tab content panel column */}
          <div className="lg:col-span-8 bg-white border border-brand-border rounded-none p-6 md:p-8 shadow-xs min-h-[380px] flex flex-col justify-between text-left">
            <div className="space-y-6">
              
              {/* Card Title & General Description */}
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#B07D62] font-semibold block mb-1">
                  Therapy parameters &amp; analysis
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-brand-text">
                  {selectedModality.name}
                </h3>
                <p className="text-brand-muted text-sm mt-3 leading-relaxed">
                  {selectedModality.description}
                </p>
              </div>

              {/* Bullet points mapping */}
              <div className="space-y-3">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-sage font-bold">
                  What to expect / Clinical inclusions:
                </h4>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {selectedModality.detailedBullets.map((bullet, idx) => (
                    <li key={idx} className="text-xs md:text-sm text-brand-muted font-sans leading-relaxed flex items-start gap-2 pt-0.5">
                      <span className="text-brand-sage text-sm select-none shrink-0">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Scientific clinical emphasis footer block */}
            <div className="mt-8 pt-6 border-t border-brand-border bg-brand-light-green/30 -mx-6 md:-mx-8 -mb-6 md:-mb-8 p-6 md:p-8">
              <div className="flex gap-3 text-left">
                <div className="p-2 bg-brand-sage text-white rounded-none shrink-0 h-fit uppercase font-mono text-[9px] font-bold">
                  clinical insight
                </div>
                <div>
                  <p className="text-xs text-brand-muted leading-relaxed font-sans">
                    {selectedModality.clinicalSignificance}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
