import React from "react";
import { Sparkles, ArrowRight, HeartPulse, CheckSquare } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative bg-brand-bg text-brand-text overflow-hidden min-h-[90vh] flex items-center border-b border-brand-border">
      
      {/* Abstract structural grid line matching the Geometric Balance design */}
      <div className="absolute top-0 right-1/3 bottom-0 w-[1px] bg-brand-border/60 hidden lg:block" />
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-brand-border/40 hidden lg:block" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy Column with clean right border in desktop */}
          <div className="lg:col-span-7 text-left space-y-6 lg:pr-10">
            
            {/* Elegant active badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-light-green rounded-full">
              <span className="w-2 h-2 bg-brand-sage rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-sage">
                Naturopathic Doctor Practice since 2003
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-brand-text font-medium">
              Rooted in Nature.
              <span className="block text-brand-sage font-serif font-light mt-1 italic">
                Guided by Science.
              </span>
            </h1>

            {/* Descriptive Body */}
            <p className="text-brand-muted text-base md:text-lg max-w-xl font-sans leading-relaxed">
              Dr. Morgan Winton, ND, utilizes advanced lab panels, traditional botanical compounding, and acupuncture to resolve the root causes of digestive disorders, hormonal depletion, and chronic fertility struggles.
            </p>

            {/* Geometric layout stats group */}
            <div className="flex items-center gap-6 py-2">
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-brand-text font-medium">20+</span>
                <span className="text-[10px] uppercase tracking-wider text-brand-muted font-mono">Years Practice</span>
              </div>
              <div className="w-[1px] h-10 bg-brand-border"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-brand-text font-medium">5k+</span>
                <span className="text-[10px] uppercase tracking-wider text-brand-muted font-mono">Patient Consults</span>
              </div>
              <div className="w-[1px] h-10 bg-brand-border"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-[#B07D62] font-medium">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-brand-muted font-mono">Individualized</span>
              </div>
            </div>

            {/* Actions CTA buttons - Geometric flat corners and premium margins */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => scrollToSection("wellness-quiz")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-sage hover:bg-brand-sage-dark text-white font-bold text-xs uppercase tracking-wider px-7 py-4 shadow-sm transition-all cursor-pointer group"
              >
                Virtual Symptoms Pre-Screen 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => scrollToSection("consultation")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent border border-brand-border hover:bg-brand-light-green/40 hover:border-brand-sage text-brand-text font-bold text-xs uppercase tracking-wider px-6 py-4 transition-all cursor-pointer"
              >
                Request Intake Consultation
              </button>
            </div>

          </div>

          {/* Graphical Display Column: Arched structure & testimonial */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* The beautiful arched container representing Geometric Balance */}
            <div className="relative w-72 h-96 bg-brand-sage rounded-t-full shadow-xl flex items-end justify-center overflow-hidden border-4 border-brand-light-green/60">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
              
              <img 
                src="https://images.unsplash.com/photo-1579684389782-64d84b5e9053?auto=format&fit=crop&q=80&w=600" 
                alt="Clinic microscope and botanicals" 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover brightness-90 contrast-95 opacity-80 mix-blend-multiply scale-105"
              />

              <div className="relative z-20 mb-8 text-white/90 font-serif italic text-sm tracking-wider flex items-center gap-1.5 uppercase font-medium">
                <HeartPulse className="w-4 h-4 text-brand-light-green animate-pulse" />
                Evidence-Based Medicine
              </div>
            </div>

            {/* Floating geometric client testimonial styled in terracotta */}
            <div className="absolute bottom-6 -left-4 bg-white p-5 shadow-lg max-w-[220px] border-l-4 border-brand-rust z-30 text-left">
              <p className="text-xs italic font-serif leading-relaxed text-brand-text mb-2">
                "Dr. Winton transformed how I look at my health through clinical acupuncture and food strategies."
              </p>
              <span className="text-[9px] uppercase font-bold tracking-widest text-brand-muted">
                — Sarah M.
              </span>
            </div>

            {/* Structured label box */}
            <div className="absolute -top-4 right-2 bg-white/95 px-4 py-2 border border-brand-border shadow-xs rounded-md z-30 font-mono text-[9px] uppercase text-brand-text">
              📍 Toronto Core clinic
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
