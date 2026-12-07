"use client";

import { useState, useEffect } from "react";
import {
  X,
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Loader2,
  Building2,
  User,
  MessageSquare
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

export function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    technology: "Biomass / Coal Gasification",
    capacity: "",
    message: "",
  });

  // Listen for hash #contact and custom open event
  useEffect(() => {
    const handleHash = () => {
      if (typeof window !== "undefined" && window.location.hash === "#contact") {
        setIsOpen(true);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);

    const handleCustomOpen = () => {
      setIsOpen(true);
    };
    window.addEventListener("open-contact-modal", handleCustomOpen);

    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("open-contact-modal", handleCustomOpen);
    };
  }, []);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    if (typeof window !== "undefined" && window.location.hash === "#contact") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      technology: "Biomass / Coal Gasification",
      capacity: "",
      message: "",
    });
    handleClose();
  };

  return (
    <>
      {/* Global Floating "REQUEST A QUOTE" Side Tab (Visible on tablet & desktop) */}
      <button
        type="button"
        onClick={() => {
          setIsOpen(true);
          if (typeof window !== "undefined") {
            window.location.hash = "#contact";
          }
        }}
        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-[#008744] hover:bg-[#F37021] text-white py-4 px-2.5 font-bold text-xs tracking-widest uppercase rounded-l-lg shadow-2xl transition-all duration-300 items-center gap-1.5 cursor-pointer group"
        style={{
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
        }}
        aria-label="Request a Quote"
      >
        <span className="tracking-widest">REQUEST A QUOTE</span>
      </button>

      {/* Mobile & Tablet Floating "Get Quote" Button */}
      <button
        type="button"
        onClick={() => {
          setIsOpen(true);
          if (typeof window !== "undefined") {
            window.location.hash = "#contact";
          }
        }}
        className="lg:hidden fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 bg-[#008744] hover:bg-[#00733a] text-white px-4 py-2.5 min-h-[44px] rounded-lg shadow-xl flex items-center gap-2 font-bold text-xs tracking-wider uppercase active:scale-95 transition-all border border-white/15"
        aria-label="Request a Quote"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        <span>Get Quote</span>
      </button>

      {/* Modal Backdrop & Dialog */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-8 bg-black/60 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-2xl max-h-[92dvh] sm:max-h-[88vh] overflow-y-auto bg-white dark:bg-[#0c100d] rounded-t-3xl sm:rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:p-8 md:p-10 transition-all transform animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-form-title"
          >
            {/* Mobile Sheet Handle Bar */}
            <div className="w-12 h-1 bg-neutral-300 dark:bg-neutral-700 rounded-full mx-auto mb-3 sm:hidden" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 h-9 w-9 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 active:scale-95 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            {isSubmitted ? (
              /* Success State */
              <div className="py-10 text-center space-y-5 animate-in fade-in duration-300">
                <div className="h-16 w-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    Quote Request Received!
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-neutral-900 dark:text-white">{formData.name}</span>. Our thermodynamic and project engineering team will review your requirements for <span className="font-semibold text-[#008744]">{formData.technology}</span> and contact you within 24 hours.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/80 dark:border-neutral-800 text-xs text-neutral-500 space-y-1.5 max-w-md mx-auto">
                  <p>
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">Direct Helpline: </span>
                    <a href="tel:+912812924294" className="text-[#008744] font-semibold hover:underline">+91 281 2924294</a>
                  </p>
                  <p>
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">Email: </span>
                    <a href="mailto:info@radhegroup.com" className="text-[#008744] font-semibold hover:underline">info@radhegroup.com</a>
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-700/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              /* Form State */
              <div className="space-y-5 sm:space-y-6">
                {/* Header */}
                <div className="space-y-2 text-left pr-8">
                  <SectionOverline>
                    Request a Quote & Technical Inquiry
                  </SectionOverline>

                  <h2 id="contact-form-title" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                    Connect With Our Engineering Team
                  </h2>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Get custom technical proposals, calorific payback estimates, and turnkey CAPEX/OPEX models for Radhe green technologies.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {/* Name */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Dr. Shailesh Makadia"
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                        Business Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Industrial Plant / Corporation"
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Technology Selection */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                      Interested Technology / Service <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.technology}
                      onChange={(e) => setFormData({ ...formData, technology: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                    >
                      <option value="Biomass / Coal Gasification">Biomass / Coal Gasification (Thermal Gas)</option>
                      <option value="Waste Tyre / Waste Plastic Pyrolysis">Waste Tyre / Waste Plastic Recycling Pyrolysis Process</option>
                      <option value="Drying Technology">Industrial Drying Technology (Fluidized / Rotary)</option>
                      <option value="Biomass Briquetting Technology">Biomass Briquetting Technology (Bio-Coal)</option>
                      <option value="CO Generation Technology">CO (Carbon Monoxide) Generation Technology</option>
                      <option value="Power Generation (Gasification to Engine)">Power Generation (Gasification to Engine - 100% Syngas)</option>
                      <option value="Waste Heat Recovery (Heat Pipe Base)">Waste Heat Recovery (Superconducting Heat Pipe)</option>
                      <option value="Fluidized Bed Hot Air Generators">Fluidized Bed Hot Air Generators</option>
                      <option value="Hi-Green Carbon / Pyrolysis Fuel">Hi-Green Carbon / Recovered Carbon Black</option>
                      <option value="Hi-Mac Casting Foundry">Hi-Mac Precision Casting & Metallurgy</option>
                      <option value="Hi-Can Packaging Solutions">Hi-Can Packaging & Cans</option>
                      <option value="Turnkey EPC / General Inquiry">Turnkey EPC Industrial Project / General Inquiry</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                      Project Requirements & Capacity
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400" />
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please provide approximate capacity (e.g., 50 TPD, 2 MW, 10,000 Nm3/hr), existing fuel used, and site location..."
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg shadow-emerald-700/25 hover:shadow-xl hover:brightness-110 active:scale-[0.98] disabled:opacity-70 transition-all cursor-pointer min-h-[46px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Quote Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Quote Request</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* Footer Fast Contact Info */}
                <div className="pt-2.5 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-2.5 text-[11px] text-neutral-500">
                  <a href="tel:+912812924294" className="flex items-center gap-1.5 hover:text-[#008744] active:text-[#008744] transition-colors">
                    <Phone className="h-3 w-3 text-[#008744]" />
                    <span>Office: +91 281 2924294</span>
                  </a>
                  <a href="mailto:info@radhegroup.com" className="flex items-center gap-1.5 hover:text-[#008744] active:text-[#008744] transition-colors">
                    <Mail className="h-3 w-3 text-[#008744]" />
                    <span>info@radhegroup.com</span>
                  </a>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-[#008744]" />
                    <span>Rajkot, Gujarat, India</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
