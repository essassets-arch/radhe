"use client";

import { useState, useRef, useEffect } from "react";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Loader2,
  Building2,
  User,
  MessageSquare,
  Clock,
  ChevronDown,
  Check,
  X
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

const TECHNOLOGY_OPTIONS = [
  "Biomass / Coal Gasification (Producer Gas)",
  "Waste Tyre / Waste Plastic Recycling Pyrolysis Process",
  "CO (Carbon Monoxide) Generation Technology",
  "Fluidized Bed Hot Air Generators",
  "Industrial Drying Technology (Fluidized Bed & Rotary)",
  "Power Generation (Gasification to Engine - 100% Syngas)",
  "Waste Heat Recovery (Heat Pipe Base)",
  "Biomass Briquetting Technology (Bio-Coal)",
  "Hi-Green Carbon Ltd. (Carbon Black / Fuel)",
  "Hi-Mac Casting Pvt. Ltd. (Heavy Foundry)",
  "Hi-Can Industries Pvt. Ltd",
  "Vitagreen",
  "General Turnkey Consultation",
];

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isTechOpen, setIsTechOpen] = useState(false);
  const [isFilteringTech, setIsFilteringTech] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const techDropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    technology: "",
    message: "",
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (techDropdownRef.current && !techDropdownRef.current.contains(e.target as Node)) {
        setIsTechOpen(false);
        setIsFilteringTech(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const query = formData.technology.trim().toLowerCase();
  const visibleTechOptions =
    isFilteringTech && query
      ? TECHNOLOGY_OPTIONS.filter((opt) => opt.toLowerCase().includes(query))
      : TECHNOLOGY_OPTIONS;
  const hasExactMatch = TECHNOLOGY_OPTIONS.some((opt) => opt.toLowerCase() === query);

  const selectTechnology = (value: string) => {
    setFormData((prev) => ({ ...prev, technology: value }));
    setIsTechOpen(false);
    setIsFilteringTech(false);
    setHighlightedIndex(-1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setIsTechOpen(false);
    setIsFilteringTech(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      technology: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-white dark:bg-[#070908] py-10 sm:py-16 md:py-24 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 space-y-10 sm:space-y-12">

        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5">
          <SectionOverline>
            Connect With Radhe Group
          </SectionOverline>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-neutral-900 dark:text-white tracking-tight leading-tight">
            Request a Quote &{" "}
            <span className="bg-gradient-to-r from-[#008744] via-[#F37021] to-[#0284C7] bg-clip-text text-transparent">
              Technical Consultation
            </span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Reach out to our engineering leaders for turnkey plant specifications, project feasibility analysis, equipment supply, and commercial investment proposals.
          </p>
        </div>

        {/* Contact Grid: Info Cards + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Office & Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            {/* Info Card 1: Headquarters */}
            <div className="p-5 sm:p-7 rounded-2xl bg-neutral-50 dark:bg-[#0c100d] border border-neutral-200/90 dark:border-neutral-800 space-y-3.5 shadow-sm">
              <div className="h-11 w-11 rounded-xl bg-[#008744]/10 text-[#008744] flex items-center justify-center">
                <MapPin className="h-5 w-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                  Corporate Office & Works
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Survey No. 294, Nr. Gardi College, Rajkot–Kalawad Highway,<br />
                  Vill. Aanandpar – 361162, District Rajkot, Gujarat, India.
                </p>
                <a
                  href="https://maps.google.com/?q=Survey+No+294+Gardi+College+Rajkot+Kalawad+Highway+Aanandpar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008744] hover:underline pt-1"
                >
                  <span>View on Google Maps</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* Info Card 2: Phone & Email with clickable tap actions (2-column grid on mobile too) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="p-3.5 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-[#0c100d] border border-neutral-200/90 dark:border-neutral-800 space-y-2.5 sm:space-y-3 shadow-sm min-w-0">
                <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center">
                  <Phone className="h-4 w-4 stroke-[2.2]" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-400">Phone Support</h5>
                  <div>
                    <a
                      href="tel:+919904999644"
                      className="block text-[11.5px] sm:text-sm font-semibold text-neutral-900 dark:text-white hover:text-[#008744] active:text-[#008744] transition-colors"
                    >
                      +91 99049 99644
                    </a>
                    <a
                      href="tel:+919909924294"
                      className="block text-[11px] sm:text-xs text-neutral-500 hover:text-[#008744] active:text-[#008744] transition-colors mt-0.5"
                    >
                      +91 99099 24294
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-3.5 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-[#0c100d] border border-neutral-200/90 dark:border-neutral-800 space-y-2.5 sm:space-y-3 shadow-sm min-w-0">
                <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#F37021]/10 text-[#F37021] flex items-center justify-center">
                  <Mail className="h-4 w-4 stroke-[2.2]" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h5 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-400">Email Inquiry</h5>
                  <div className="min-w-0">
                    <a
                      href="mailto:info@radhegroup.com"
                      className="block text-[11.5px] sm:text-sm font-semibold text-neutral-900 dark:text-white hover:text-[#008744] active:text-[#008744] transition-colors break-all sm:break-normal sm:truncate"
                    >
                      info@radhegroup.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Card 3: Business Hours */}
            <div className="p-4.5 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-[#0c100d] border border-neutral-200/90 dark:border-neutral-800 flex items-center gap-4 shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-[#008744] flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div className="space-y-0.5 text-xs text-neutral-600 dark:text-neutral-400">
                <p className="font-bold text-neutral-900 dark:text-white">Working Hours</p>
                <p>Monday – Saturday: 9:00 AM – 6:30 PM (IST)</p>
                <p className="font-medium text-neutral-500 dark:text-neutral-400">Wednesday: Closed</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Quote Form (7 cols) */}
          <div className="lg:col-span-7 p-5 sm:p-8 md:p-10 rounded-2xl bg-neutral-50 dark:bg-[#0c100d] border border-neutral-200/90 dark:border-neutral-800 shadow-md">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-5 animate-in fade-in duration-300">
                <div className="h-16 w-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    Quote Request Received!
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-neutral-900 dark:text-white">{formData.name}</span>. Our technical and engineering team will review your requirements for <span className="font-semibold text-[#008744]">{formData.technology}</span> and respond shortly.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1 pb-2">
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                    Send Us an Inquiry
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Fill out the form below and our engineering team will get back to you within 24 hours.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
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
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                      />
                    </div>
                  </div>

                  {/* Business Email */}
                  <div className="space-y-1.5">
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
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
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
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Industrial Corporation"
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                      />
                    </div>
                  </div>
                </div>

                {/* Technology Writable Combobox + Dropdown */}
                <div className="space-y-1.5" ref={techDropdownRef}>
                  <label
                    htmlFor="contact-technology-input"
                    className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide"
                  >
                    Interested Technology / Division <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="contact-technology-input"
                      type="text"
                      required
                      role="combobox"
                      aria-expanded={isTechOpen}
                      aria-autocomplete="list"
                      aria-controls="contact-technology-listbox"
                      autoComplete="off"
                      value={formData.technology}
                      placeholder="Select from list or type your requirement..."
                      onFocus={() => {
                        setIsTechOpen(true);
                        setIsFilteringTech(false);
                        setHighlightedIndex(-1);
                      }}
                      onClick={() => {
                        setIsTechOpen(true);
                        setIsFilteringTech(false);
                      }}
                      onChange={(e) => {
                        setFormData({ ...formData, technology: e.target.value });
                        setIsTechOpen(true);
                        setIsFilteringTech(true);
                        setHighlightedIndex(-1);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          setIsTechOpen(true);
                          setHighlightedIndex((prev) =>
                            visibleTechOptions.length > 0 ? (prev + 1) % visibleTechOptions.length : -1
                          );
                        } else if (e.key === "ArrowUp") {
                          e.preventDefault();
                          setIsTechOpen(true);
                          setHighlightedIndex((prev) =>
                            visibleTechOptions.length > 0
                              ? (prev - 1 + visibleTechOptions.length) % visibleTechOptions.length
                              : -1
                          );
                        } else if (e.key === "Enter" && isTechOpen && highlightedIndex >= 0 && visibleTechOptions[highlightedIndex]) {
                          e.preventDefault();
                          selectTechnology(visibleTechOptions[highlightedIndex]);
                        } else if (e.key === "Escape") {
                          setIsTechOpen(false);
                          setIsFilteringTech(false);
                          setHighlightedIndex(-1);
                        }
                      }}
                      className="w-full pl-3.5 pr-16 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all min-h-[44px]"
                    />

                    {/* Right actions: Clear + Dropdown Chevron */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                      {formData.technology && (
                        <button
                          type="button"
                          aria-label="Clear technology input"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, technology: "" }));
                            setIsTechOpen(true);
                            setIsFilteringTech(false);
                            setHighlightedIndex(-1);
                          }}
                          className="h-7 w-7 inline-flex items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={isTechOpen ? "Close options" : "Show options"}
                        onClick={() => {
                          setIsTechOpen((open) => !open);
                          setIsFilteringTech(false);
                          setHighlightedIndex(-1);
                        }}
                        className="h-7 w-7 inline-flex items-center justify-center rounded-lg text-neutral-500 hover:text-[#008744] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isTechOpen ? "rotate-180 text-[#008744]" : ""}`}
                        />
                      </button>
                    </div>

                    {/* Dropdown Panel */}
                    {isTechOpen && (
                      <ul
                        id="contact-technology-listbox"
                        role="listbox"
                        className="absolute left-0 right-0 top-full mt-1.5 z-40 max-h-60 overflow-y-auto overscroll-contain rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xl py-1.5"
                      >
                        {visibleTechOptions.map((option, idx) => {
                          const isSelected = option.toLowerCase() === query;
                          const isHighlighted = idx === highlightedIndex;
                          return (
                            <li
                              key={option}
                              role="option"
                              aria-selected={isSelected}
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  selectTechnology(option);
                                }}
                                onClick={() => selectTechnology(option)}
                                onMouseEnter={() => setHighlightedIndex(idx)}
                                className={`flex items-center justify-between gap-2 px-3.5 py-3 sm:py-2.5 text-sm cursor-pointer touch-manipulation transition-colors ${
                                isHighlighted
                                  ? "bg-emerald-50 dark:bg-emerald-950/50 text-[#008744]"
                                  : isSelected
                                    ? "bg-neutral-50 dark:bg-neutral-800/70 text-[#008744] font-semibold"
                                    : "text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800/70"
                              }`}
                            >
                              <span className="leading-snug">{option}</span>
                              {isSelected && <Check className="h-4 w-4 text-[#008744] shrink-0" />}
                            </li>
                          );
                        })}

                        {query && !hasExactMatch && (
                          <li
                            role="option"
                            aria-selected={false}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              selectTechnology(formData.technology.trim());
                            }}
                            className={`px-3.5 py-2.5 text-xs sm:text-sm cursor-pointer text-[#008744] font-medium hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors ${
                              visibleTechOptions.length > 0 ? "border-t border-neutral-100 dark:border-neutral-800 mt-1 pt-2.5" : ""
                            }`}
                          >
                            Use custom: &ldquo;{formData.technology.trim()}&rdquo;
                          </li>
                        )}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                    Project Details & Capacity Requirements
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400" />
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify capacity (TPD/MW), existing fuel consumed, plant location, etc..."
                      className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 sm:py-3.5 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg shadow-emerald-700/25 hover:shadow-xl hover:brightness-110 active:scale-[0.98] disabled:opacity-70 transition-all cursor-pointer min-h-[46px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Inquiry & Request Quote</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
