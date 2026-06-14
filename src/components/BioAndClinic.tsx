import React, { useState } from "react";
import { 
  Quote, 
  MapPin, 
  Clock, 
  MonitorPlay, 
  Award, 
  GraduationCap 
} from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  details: string;
  focus: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "After trying to conceive for 18 months, my partner and I sought Dr. Morgan’s care during our second IVF retrieval. Her precise nutrition tweaks, targeted supplements, and weekly acupuncture made a world of difference.",
    author: "Sarah M.",
    details: "Toronto, ON",
    focus: "Fertility Support"
  },
  {
    quote: "I fought debilitating bloating, gas, and brain fog for years, being told it was 'just IBS'. Dr. Morgan suggested a 3-hour breath test which confirmed SIBO. Her targeted treatment changed my life.",
    author: "Amir K.",
    details: "North York (Virtual)",
    focus: "SIBO & Digestion"
  },
  {
    quote: "My thyroid and energy levels were completely tanked. Dr. Winton ran a complete 6-marker panel, discovered poor T4-to-T3 peripheral conversion, and prescribed desiccated thyroid along with adrenal adaptogens.",
    author: "Clara G.",
    details: "High Park, Toronto",
    focus: "Hormone Optimization"
  }
];

export default function BioAndClinic() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section id="about" className="py-24 bg-brand-bg relative border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Core Profile & Credentials Column */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Visual bio portrait graphic placeholder - Arched structure */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="w-80 h-96 bg-brand-light-green rounded-t-full relative overflow-hidden shadow-md border-4 border-white">
              
              {/* Botanical watermark */}
              <div className="absolute top-12 right-6 w-16 h-16 rounded-full border border-brand-sage/20 flex items-center justify-center text-brand-sage text-[10px] font-mono z-20">
                Est. 2003
              </div>

              {/* Decorative graphic backdrop */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-text/80 via-brand-text/30 to-transparent p-6 z-20 text-white text-left">
                <span className="text-[9px] font-mono uppercase tracking-widest text-brand-light-green font-bold">
                  Clinical Director
                </span>
                <h3 className="font-serif text-xl font-medium tracking-tight">
                  Dr. Morgan Winton, ND
                </h3>
                <p className="text-brand-light-green/90 text-[11px] leading-normal font-sans">
                  Practicing evidence-based naturopathic medicine in Ontario for over 20 years.
                </p>
              </div>

              {/* Portrait Image */}
              <img 
                src="https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600" 
                alt="Dr. Morgan Winton ND profile" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-95 opacity-85 hover:opacity-100 transition-opacity"
              />
            </div>
            
            {/* Hanging decorative capsule */}
            <div className="absolute -bottom-4 -right-2 bg-white border border-brand-border shadow-md p-4 rounded-lg hidden sm:flex items-center gap-3 z-25 max-w-xs text-left">
              <div className="p-2.5 rounded-full bg-brand-light-green text-brand-sage">
                <Award className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-[9px] font-mono leading-none tracking-wider text-brand-muted uppercase font-bold">LODGED REGISTRY</p>
                <p className="text-xs font-bold text-brand-text mt-1.5 leading-tight">CONO (College of Naturopaths of Ontario) Licensed</p>
              </div>
            </div>
          </div>

          {/* Text and Philosophy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <p className="text-xs font-mono uppercase tracking-widest text-[#B07D62] font-bold">
              Meet Dr. Winton
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-brand-text tracking-tight leading-tight">
              Evidence-Led Healing Centered on Structural Balance
            </h2>
            
            <div className="space-y-4 text-brand-muted text-sm md:text-base leading-relaxed">
              <p>
                Dr. Morgan Winton, ND, graduated from the 
                <strong className="text-brand-text font-semibold"> Canadian College of Naturopathic Medicine (CCNM)</strong> in 2003. For more than two decades, she has operated a busy clinical family practice in Toronto, helping patients trace complex, chronic symptoms that legacy diagnostic models often miss.
              </p>
              <p>
                Her clinical philosophy operates at the junction of traditional botanical therapy and advanced functional laboratory testing. She believes that chronic symptoms are critical biological indications pathwaying to underlying system depletion or endocrine imbalances.
              </p>
              <p>
                Whether you are exploring targeted modalities to optimize reproductive cycles, coordinating complementary care during active IVF retrieval, or seeking to resolve chronic digestive stressors, Dr. Winton’s clinical focus is finding custom, sustainable roadmaps.
              </p>
            </div>

            {/* Micro credentials badge row */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-brand-border">
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-brand-light-green text-brand-sage rounded-md shrink-0 mt-0.5">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-mono uppercase text-brand-text tracking-wide">Education & Degrees</h4>
                  <p className="text-xs text-brand-muted leading-normal mt-1">CCNM (Doctor of Naturopathic Medicine), BSc Honours Degree (Pre-Med Biology).</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-brand-light-green text-brand-sage rounded-md shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-mono uppercase text-brand-text tracking-wide">Professional Affiliations</h4>
                  <p className="text-xs text-brand-muted leading-normal mt-1">CAND (Canadian Association of Naturopathic Doctors), OAND, Prescribing & Intravenous License.</p>
                </div>
              </div>
            </div>
            
          </div>

        </div>

        {/* Practice Locations, Access & Hours Box - Geometric style */}
        <div className="bg-white rounded-none border border-brand-border p-8 grid md:grid-cols-3 gap-8 mb-24 text-left">
          
          {/* Col 1: Downtown Toronto Clinic */}
          <div className="space-y-3 md:border-r border-brand-border md:pr-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-brand-light-green text-brand-sage rounded-full">
                <MapPin className="w-4 h-4" />
              </div>
              <h4 className="font-serif font-bold text-brand-text text-sm uppercase tracking-wide">Toronto Core Facility</h4>
            </div>
            <p className="text-xs text-brand-muted leading-relaxed font-sans">
              Dr. Morgan Winton practices in-person out of Toronto&apos;s premier multi-disciplinary clinic:
            </p>
            <div className="text-xs text-brand-text font-medium space-y-0.5">
              <p className="font-bold text-brand-text">Rebalance Toronto Clinic</p>
              <p>Downtown Core Location</p>
              <p className="text-brand-muted">Toronto, Ontario</p>
            </div>
          </div>

          {/* Col 2: Telehealth options */}
          <div className="space-y-3 md:border-r border-brand-border md:px-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-brand-light-green text-brand-sage rounded-full">
                <MonitorPlay className="w-4 h-4" />
              </div>
              <h4 className="font-serif font-bold text-brand-text text-sm uppercase tracking-wide">Ontario-Wide Telehealth</h4>
            </div>
            <p className="text-xs text-brand-muted leading-relaxed font-sans">
              To accommodate busy schedules, we provide securely encrypted video consults throughout Ontario:
            </p>
            <ul className="text-xs font-sans text-brand-text space-y-1 font-medium">
              <li>• Encrypted HIPAA/PHIPAA Video Consultations</li>
              <li>• Full electronic record integrations & prescriptions</li>
              <li>• Specialized lab kits delivered to your doorstep</li>
            </ul>
          </div>

          {/* Col 3: Hours & Accessibility */}
          <div className="space-y-3 md:pl-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-brand-light-green text-brand-sage rounded-full">
                <Clock className="w-4 h-4" />
              </div>
              <h4 className="font-serif font-bold text-brand-text text-sm uppercase tracking-wide">Clinic Opening Hours</h4>
            </div>
            <p className="text-xs text-brand-muted leading-relaxed font-sans">
              Consultations run weekdays by structured appointment (virtual and in-office):
            </p>
            <div className="space-y-1 font-mono text-[11px] text-brand-text">
              <div className="flex justify-between border-b border-brand-border pb-0.5">
                <span>Mon – Thu:</span>
                <span className="font-bold text-brand-sage-dark">8:00 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-brand-border pb-0.5">
                <span>Friday:</span>
                <span className="font-bold text-brand-sage-dark">8:00 AM – 3:00 PM</span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Sat – Sun:</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

        </div>

        {/* Testimonials Slider Block - Geometric Sage styling */}
        <div className="bg-brand-sage text-white rounded-none p-8 md:p-12 text-center relative overflow-hidden border border-brand-border shadow-xs">
          
          {/* Subtle geometric line patterns */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* Icon overlay */}
          <Quote className="w-10 h-10 text-brand-light-green/20 mx-auto mb-6" />

          {/* Testimonial slider */}
          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <p className="font-serif text-lg md:text-xl leading-relaxed italic text-brand-light-green">
              &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
            </p>
            
            <div className="space-y-1 pt-2">
              <p className="text-sm font-bold tracking-widest text-[#B07D62]">
                {TESTIMONIALS[activeTestimonial].author}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-wider text-white/75">
                {TESTIMONIALS[activeTestimonial].details} — {TESTIMONIALS[activeTestimonial].focus}
              </p>
            </div>

            {/* Slide markers - Geometric square-line markers */}
            <div className="flex justify-center gap-2.5 pt-4">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 transition-all duration-300 cursor-pointer ${
                    activeTestimonial === idx ? "w-8 bg-brand-light-green" : "w-2 bg-brand-sage-dark border border-brand-light-green/30 hover:bg-brand-light-green/20"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
