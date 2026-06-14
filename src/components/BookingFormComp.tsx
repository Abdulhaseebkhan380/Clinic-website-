import React, { useState, useEffect } from "react";
import { 
  User, 
  Mail, 
  Phone, 
  Loader2, 
  CheckCircle2, 
  Info
} from "lucide-react";
import { BookingForm } from "../types";

interface BookingFormCompProps {
  initialGoal: string;
  initialContext: string;
}

export default function BookingFormComp({ initialGoal, initialContext }: BookingFormCompProps) {
  const [formData, setFormData] = useState<BookingForm>({
    name: "",
    email: "",
    phone: "",
    mainGoal: "",
    preferredTime: "Virtual Telehealth (Ontario)",
    referralSource: "",
    notes: ""
  });

  const [loading, setLoading] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Prepopulate if user completed the assessment pre-screener
  useEffect(() => {
    if (initialGoal) {
      setFormData(prev => ({
        ...prev,
        mainGoal: initialGoal,
        notes: initialContext
      }));
    }
  }, [initialGoal, initialContext]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/book-consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Intake registration failed to save on the server.");
      }

      const result = await response.json();
      setSubmissionResult(result);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "An error occurred while compiling your intake registration. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="consultation" className="py-24 bg-brand-bg relative border-t border-brand-border">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="text-center mb-16 text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-[#B07D62] font-bold mb-3 block">
            Begin Your Care
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-brand-text tracking-tight leading-tight">
            Consultation Booking &amp; Intake
          </h2>
          <p className="text-brand-muted max-w-lg mx-auto text-sm mt-3 leading-relaxed">
            Take the first step toward long-term relief and natural system optimization. Use the form below to lodge your clinical registration.
          </p>
        </div>

        {/* Form Container cards - Geometric balance sharp panels */}
        <div className="bg-white rounded-none border border-brand-border overflow-hidden shadow-xs">
          
          <div className="grid md:grid-cols-12">
            
            {/* Sidebar information panel - structured column bar */}
            <div className="md:col-span-5 bg-stone-900 text-white p-8 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-brand-border">
              <div className="space-y-6 text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-sage font-bold block">
                  Clinical Intake Steps
                </span>
                
                <h3 className="font-serif text-xl font-medium text-stone-100">
                  The Consulting Path
                </h3>

                <ul className="space-y-6 font-sans">
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-none bg-brand-sage text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 border border-brand-border/40">
                      1
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-200 uppercase tracking-wider">Lodge Intake Request</p>
                      <p className="text-[11px] text-stone-400 mt-1 leading-normal">Submit your details here. Our registration team logs your file immediately.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-none bg-brand-sage/60 text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 border border-brand-border/40">
                      2
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-200 uppercase tracking-wider">Confirmation Process</p>
                      <p className="text-[11px] text-stone-400 mt-1 leading-normal">Our coordinator reaches out within 24 business hours to send complete medical history forms.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-none bg-brand-sage/30 text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 border border-brand-border/40">
                      3
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-200 uppercase tracking-wider">The Initial Session</p>
                      <p className="text-[11px] text-stone-400 mt-1 leading-normal">A detailed 75-minute analysis outlining botanical therapies, acupuncture parameters, and laboratory tests.</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Secure notification badge */}
              <div className="pt-8 border-t border-stone-800 flex items-center gap-2.5 text-[9px] uppercase font-mono text-stone-400 leading-normal text-left">
                <Info className="w-4 h-4 text-brand-sage" />
                <span>PHIPA Secured Electronic Health Records</span>
              </div>
            </div>

            {/* Core Form Intake */}
            <div className="md:col-span-7 p-8 md:p-10 text-left">
              {submissionResult ? (
                /* Animated Success result */
                <div className="h-full flex flex-col justify-center items-center text-center space-y-6 py-6">
                  <div className="w-12 h-12 bg-brand-light-green text-brand-sage rounded-full flex items-center justify-center animate-pulse">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-serif text-lg md:text-xl font-bold text-brand-text leading-tight">
                      Intake Lodged Successfully
                    </h4>
                    <p className="text-brand-muted text-xs md:text-sm font-sans mx-auto max-w-sm">
                      Your consultation booking query is active. Our clinical intake coordinator will reach out directly to finalize scheduling.
                    </p>
                  </div>

                  {/* Registered File box */}
                  <div className="bg-brand-bg border border-brand-border rounded-none p-4 w-full text-left space-y-2 font-sans font-medium text-xs text-brand-text">
                    <div className="flex justify-between border-b border-brand-border pb-1.5 font-mono text-[10px]">
                      <span>Receipt ID:</span>
                      <span className="font-bold text-brand-sage">{submissionResult.bookingId}</span>
                    </div>
                    <div>
                      <span>Registrant Name:</span>
                      <span className="float-right font-bold text-brand-text">{submissionResult.appointmentBrief.patientName}</span>
                    </div>
                    <div>
                      <span>Service Division:</span>
                      <span className="float-right font-bold text-brand-text">{submissionResult.appointmentBrief.serviceArea}</span>
                    </div>
                    <div>
                      <span>Intake Preference:</span>
                      <span className="float-right font-bold text-brand-text">{formData.preferredTime}</span>
                    </div>
                  </div>

                  {/* Guide checklist */}
                  <div className="text-[11px] text-brand-muted leading-relaxed max-w-xs block select-none">
                    💡 <strong>What&apos;s next?</strong> Please review your inbox for initial clinic intake questionnaires and release forms.
                  </div>

                  <button
                    onClick={() => setSubmissionResult(null)}
                    className="w-full bg-brand-text text-white hover:bg-brand-sage cursor-pointer px-4 py-3 rounded-none text-xs tracking-widest uppercase font-bold"
                  >
                    Lodge another registry
                  </button>
                </div>
              ) : (
                /* Interactive Booking Form */
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {initialGoal && (
                    <div className="p-3 bg-brand-light-green text-[#5A6A50] rounded-none border border-brand-border/60 text-xs font-bold font-sans flex items-start gap-2 select-none">
                      <span className="text-[#B07D62] font-semibold">✓</span>
                      <span>Imported questionnaire results. Focus pre-filled: <strong>{initialGoal}</strong></span>
                    </div>
                  )}

                  {errorMessage && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-none text-xs text-amber-900 font-medium select-none">
                      {errorMessage}
                    </div>
                  )}

                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-xs text-brand-text font-bold uppercase tracking-wider block">Patient Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Clara Thompson"
                        className="w-full rounded-none border border-brand-border pl-10 pr-4 py-2.5 text-brand-text text-sm focus:border-brand-sage focus:outline-none bg-brand-bg transition-colors"
                      />
                    </div>
                  </div>

                  {/* Two columns: Email + Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-brand-text font-bold uppercase tracking-wider block">Email Address *</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. clara@example.com"
                          className="w-full rounded-none border border-brand-border pl-10 pr-4 py-2.5 text-brand-text text-sm focus:border-brand-sage focus:outline-none bg-brand-bg transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-brand-text font-bold uppercase tracking-wider block">Phone Number *</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. (416) 555-0199"
                          className="w-full rounded-none border border-brand-border pl-10 pr-4 py-2.5 text-brand-text text-sm focus:border-brand-sage focus:outline-none bg-brand-bg transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Two columns: Goal dropdown + Preference format */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-brand-text font-bold uppercase tracking-wider block">Therapeutic Division *</label>
                      <select
                        name="mainGoal"
                        required
                        value={formData.mainGoal}
                        onChange={handleInputChange}
                        className="w-full rounded-none border border-brand-border p-2.5 text-brand-text text-sm focus:border-brand-sage focus:outline-none bg-brand-bg transition-colors"
                      >
                        <option value="" disabled>Select health category</option>
                        <option value="Fertility & Reproductive Health">Fertility &amp; Reproductive Health</option>
                        <option value="Hormone Balancing & Midlife Health">Hormone Balancing &amp; Midlife Health</option>
                        <option value="Digestive Reinvention">Digestive Reinvention</option>
                        <option value="General Energy & Performance">General Energy &amp; Performance</option>
                        <option value="Cosmetic & Rejuvenative Acupuncture">Cosmetic &amp; Rejuvenative Acupuncture</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-brand-text font-bold uppercase tracking-wider block">Intake Format *</label>
                      <select
                        name="preferredTime"
                        required
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full rounded-none border border-brand-border p-2.5 text-brand-text text-sm focus:border-brand-sage focus:outline-none bg-brand-bg transition-colors"
                      >
                        <option value="Virtual Telehealth (Ontario)">Virtual Telehealth (Ontario)</option>
                        <option value="In-person Downtown Toronto">In-person Downtown Toronto</option>
                        <option value="No format preferred yet">Undecided / Discuss format first</option>
                      </select>
                    </div>
                  </div>

                  {/* Referral tracking box */}
                  <div className="space-y-1">
                    <label className="text-xs text-brand-text font-bold uppercase tracking-wider block">Referral Source (Optional)</label>
                    <input
                      type="text"
                      name="referralSource"
                      value={formData.referralSource}
                      onChange={handleInputChange}
                      placeholder="e.g. Rebalance Toronto referral, online search, word of mouth..."
                      className="w-full rounded-none border border-brand-border px-4 py-2 text-brand-text text-sm focus:border-brand-sage focus:outline-none bg-brand-bg transition-colors"
                    />
                  </div>

                  {/* Notes / Context prefilled */}
                  <div className="space-y-1">
                    <label className="text-xs text-brand-text font-bold uppercase tracking-wider block flex justify-between items-center">
                      <span>Specific Medical Notes or Objectives</span>
                      {initialGoal && <span className="text-[9px] font-bold text-[#B07D62] font-mono tracking-widest uppercase animate-pulse">Pre-filled</span>}
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="e.g. Seeking diagnostic analysis and dietary planning to manage digestive/SIBO concerns..."
                      className="w-full rounded-none border border-brand-border p-3.5 text-brand-text text-xs md:text-sm focus:border-brand-sage focus:outline-none bg-brand-bg transition-colors resize-none font-sans"
                    />
                  </div>

                  {/* Submit Trigger - Painted Terracotta */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#B07D62] hover:bg-[#a06f54] disabled:bg-brand-border text-white font-bold text-xs uppercase tracking-widest py-4 rounded-none cursor-pointer shadow-xs transition-colors flex items-center justify-center gap-2 select-none"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Lodging registration securely...
                      </>
                    ) : (
                      "Submit Consultation Request"
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}export {};
