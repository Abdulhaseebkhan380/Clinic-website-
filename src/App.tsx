/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Hero from "./components/Hero.tsx";
import ClinicalFocus from "./components/ClinicalFocus.tsx";
import Modalities from "./components/Modalities.tsx";
import BioAndClinic from "./components/BioAndClinic.tsx";
import WellnessQuiz from "./components/WellnessQuiz.tsx";
import Faqs from "./components/Faqs.tsx";
import BookingFormComp from "./components/BookingFormComp.tsx";
import { 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Menu, 
  X,
  Clock
} from "lucide-react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Shared state connecting the Symptom Quiz with the Consultation Intake Form
  const [quizGoal, setQuizGoal] = useState<string>("");
  const [quizContext, setQuizContext] = useState<string>("");

  const handlePrePopulate = (goal: string, context: string) => {
    setQuizGoal(goal);
    setQuizContext(context);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col font-sans select-none tracking-normal scroll-smooth selection:bg-brand-sage/20 selection:text-brand-text">
      
      {/* 1. TOP HEADER / CLINIC BRIEF INFOBAR */}
      <div className="bg-stone-900 text-stone-300 text-[11px] font-mono py-2.5 px-6 border-b border-brand-border/40 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-1 text-left">
          <span className="flex items-center gap-1.5 font-semibold text-stone-200">
            <MapPin className="w-3.5 h-3.5 text-[#B07D62] shrink-0" /> Toronto, ON Clinic &amp; Telehealth
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-stone-200">
            <Clock className="w-3.5 h-3.5 text-[#B07D62] shrink-0" /> Mon – Fri
          </span>
        </div>
        <div className="flex items-center gap-4 text-brand-sage font-bold uppercase tracking-widest text-[9px]">
          <span className="w-2 h-2 rounded-none bg-[#B07D62] animate-pulse shrink-0" /> Now Accepting Patients
        </div>
      </div>
 
      {/* 2. CHIC NAVIGATION HEADER BAR - Geometric Border alignment */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-brand-border">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Clinic Brand Signature */}
          <button 
            onClick={() => scrollToSection("root")}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-none bg-brand-sage text-white flex items-center justify-center font-serif text-lg font-bold group-hover:bg-[#4b5943] transition-colors shadow-xs">
              MW
            </div>
            <div>
              <span className="font-serif text-sm md:text-base font-bold tracking-tight text-brand-text block">
                Dr. Morgan Winton, ND
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#B07D62] font-semibold block leading-none mt-1">
                Naturopathic Doctor
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-serif text-xs font-bold uppercase tracking-wider text-brand-text">
            <button onClick={() => scrollToSection("about")} className="hover:text-brand-sage cursor-pointer transition-colors px-1 py-1">Bio</button>
            <button onClick={() => scrollToSection("clinical-focus")} className="hover:text-brand-sage cursor-pointer transition-colors px-1 py-1">Focus Areas</button>
            <button onClick={() => scrollToSection("modalities")} className="hover:text-brand-sage cursor-pointer transition-colors px-1 py-1">Therapies</button>
            <button onClick={() => scrollToSection("wellness-quiz")} className="hover:text-brand-sage cursor-pointer transition-colors px-1 py-1 text-brand-sage">Pre-Screener</button>
            <button onClick={() => scrollToSection("faq")} className="hover:text-brand-sage cursor-pointer transition-colors px-1 py-1">FAQ</button>
          </nav>

          {/* Consultation CTA button - sharp layout */}
          <div className="hidden lg:block">
            <button 
              onClick={() => scrollToSection("consultation")}
              className="bg-[#B07D62] border border-[#B07D62] hover:bg-[#a06f54] text-white font-bold text-xs tracking-widest uppercase px-5 py-3 rounded-none shadow-xs transition-colors cursor-pointer"
            >
              Book Intake Call
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-text hover:text-brand-sage transition-colors cursor-pointer"
              aria-label="Toggle Navigation Control Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-brand-border py-6 px-6 space-y-4 shadow-sm">
            <nav className="flex flex-col gap-3 font-serif text-xs font-bold uppercase tracking-wider text-brand-text text-left">
              <button onClick={() => scrollToSection("about")} className="hover:text-brand-sage py-1.5 transition-colors border-b border-brand-light-green/40 text-left">Bio</button>
              <button onClick={() => scrollToSection("clinical-focus")} className="hover:text-brand-sage py-1.5 transition-colors border-b border-brand-light-green/40 text-left">Focus Areas</button>
              <button onClick={() => scrollToSection("modalities")} className="hover:text-brand-sage py-1.5 transition-colors border-b border-brand-light-green/40 text-left">Therapies</button>
              <button onClick={() => scrollToSection("wellness-quiz")} className="hover:text-brand-sage py-1.5 transition-colors border-b border-brand-light-green/40 text-left text-brand-sage">AI Pre-Screener</button>
              <button onClick={() => scrollToSection("faq")} className="hover:text-brand-sage py-1.5 transition-colors border-b border-brand-light-green/40 text-left">FAQ</button>
            </nav>
            <button
              onClick={() => scrollToSection("consultation")}
              className="w-full text-center bg-[#B07D62] text-white py-3.5 rounded-none font-bold text-xs tracking-widest uppercase cursor-pointer"
            >
              Book Intake Call
            </button>
          </div>
        )}

      </header>

      {/* 3. CORE SECTIONS ROUTING */}
      <main className="flex-grow">
        <Hero />
        <BioAndClinic />
        <ClinicalFocus />
        <Modalities />
        <WellnessQuiz onPrePopulateBooking={handlePrePopulate} />
        <Faqs />
        <BookingFormComp initialGoal={quizGoal} initialContext={quizContext} />
      </main>

      {/* 4. FOOTER & DISCLAIMER BAR - Dark sand slate accent */}
      <footer className="bg-stone-900 border-t border-brand-border/45 text-[#FAF7F2] py-16 px-6 text-left font-sans select-none">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid md:grid-cols-12 gap-12 border-b border-stone-850 pb-12">
            
            {/* About brief panel */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-none bg-brand-sage text-white flex items-center justify-center font-serif text-sm font-bold">
                  MW
                </div>
                <h4 className="font-serif text-sm font-bold text-white tracking-wider uppercase">
                  Dr. Morgan Winton, ND
                </h4>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed max-w-sm">
                Dedicated to empowering patients throughout Toronto with clinically-validated natural therapies, comprehensive botanical compounding, and non-invasive restorative treatments.
              </p>
              
              <div className="flex items-center gap-2 text-[10px] font-mono text-stone-300 tracking-wider">
                <ShieldCheck className="w-4 h-4 text-brand-sage" />
                <span>College of Naturopaths of Ontario Licensed</span>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-4">
              <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#B07D62] font-bold">
                Navigation Shortcuts
              </h5>
              <ul className="space-y-2.5 text-xs text-stone-300 font-bold uppercase tracking-wider">
                <li><button onClick={() => scrollToSection("about")} className="hover:text-brand-sage transition-colors cursor-pointer text-left">Biography &amp; Affiliations</button></li>
                <li><button onClick={() => scrollToSection("clinical-focus")} className="hover:text-white transition-colors cursor-pointer text-left">Clinical Domains</button></li>
                <li><button onClick={() => scrollToSection("modalities")} className="hover:text-white transition-colors cursor-pointer text-left">Available Modalities</button></li>
                <li><button onClick={() => scrollToSection("wellness-quiz")} className="hover:text-brand-sage transition-colors cursor-pointer text-left text-brand-sage">Wellness Assessor</button></li>
                <li><button onClick={() => scrollToSection("consultation")} className="hover:text-white transition-colors cursor-pointer text-left">Book Consultation</button></li>
              </ul>
            </div>

            {/* Direct Contact column */}
            <div className="md:col-span-4 space-y-4">
              <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#B07D62] font-bold">
                Coordinate Direct
              </h5>
              <ul className="space-y-3.5 text-xs text-stone-300 font-medium">
                <li className="flex gap-2.5 items-start">
                  <MapPin className="w-4 h-4 text-brand-sage shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-bold text-[11px]">Rebalance Toronto Clinic</p>
                    <p className="text-[11px] mt-0.5">Downtown Core Location, Toronto, ON</p>
                  </div>
                </li>
                <li className="flex gap-2.5 items-center font-mono">
                  <Phone className="w-4 h-4 text-brand-sage shrink-0" />
                  <span className="text-[11px]">(416) 555-0199</span>
                </li>
                <li className="flex gap-2.5 items-center font-mono">
                  <Mail className="w-4 h-4 text-brand-sage shrink-0" />
                  <span className="text-[11px]">info@morganwinton.com</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Legal license declarations and copyright */}
          <div className="pt-10 space-y-6 text-[10px] text-stone-400 leading-relaxed font-sans select-none">
            
            <p>
              Dr. Morgan Winton, ND, is a licensed Naturopathic Doctor registered with the <strong>College of Naturopaths of Ontario (CONO)</strong>. Under the Naturopathy Act of 2007, regulated practitioners in Ontario are subject to ongoing clinical safety protocols, diagnostic continuing education, and prescribing practice standards.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-850 pt-6">
              <p>&copy; {new Date().getFullYear()} Dr. Morgan Winton, ND, Naturopathic Clinic. All rights reserved.</p>
              <p className="text-[9px] font-mono uppercase text-brand-sage font-bold tracking-widest flex items-center gap-1.5">
                <span>Designed &amp; Developed in Toronto</span>
              </p>
            </div>

          </div>

        </div>
      </footer>

    </div>
  );
}export {};
