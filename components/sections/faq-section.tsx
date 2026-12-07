"use client";

import { useState, useMemo } from "react";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { 
  HelpCircle, 
  Search, 
  MessageSquare, 
  PhoneCall, 
  Mail, 
  CheckCircle2, 
  ArrowRight
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Applications" | "Economics" | "Technical";
}

export const biomassFaqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is a biomass gasifier?",
    answer: "A biomass gasifier converts suitable biomass into a combustible gas through a thermochemical process using controlled gasification conditions.",
    category: "General",
  },
  {
    id: "faq-2",
    question: "What is a biomass gasification plant used for?",
    answer: "Depending on its design, a plant can supply producer gas for compatible industrial heating, drying, furnace or kiln applications, and some systems can be engineered for power generation.",
    category: "Applications",
  },
  {
    id: "faq-3",
    question: "What is the difference between hot gasification and cool-and-clean gasification?",
    answer: "Hot-gas systems may deliver gas at elevated temperature for compatible processes, while cool-and-clean systems add gas-cooling and cleaning stages when required by the downstream application.",
    category: "Technical",
  },
  {
    id: "faq-4",
    question: "What affects biomass gasifier plant cost?",
    answer: "Capacity, feedstock quality, gas-cleaning requirements, automation, installation scope and integration with existing equipment are major cost factors.",
    category: "Economics",
  },
  {
    id: "faq-5",
    question: "Can a biomass gasifier replace LPG, natural gas or furnace oil?",
    answer: "Potential fuel substitution depends on the process, required heat duty, fuel and gas quality, burner compatibility, safety and emissions requirements. A site-specific engineering assessment is needed.",
    category: "Applications",
  },
  {
    id: "faq-6",
    question: "Can producer gas be used for power generation?",
    answer: "It can be used in appropriately designed power-generation systems, provided the gas quality and conditioning meet the equipment supplier’s requirements.",
    category: "Technical",
  },
  {
    id: "faq-7",
    question: "How do I choose a biomass gasifier manufacturer in India?",
    answer: "Review the supplier’s application experience, fuel-suitability assessment, engineering scope, documented performance data, safety provisions, service support and references for comparable installations.",
    category: "General",
  },
];

interface FaqSectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  showContactCard?: boolean;
}

export function FaqSection({
  id = "faq",
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about Radhe Group biomass gasifiers, producer gas quality, industrial applications, and plant economics.",
  badge = "KNOWLEDGE BASE & FAQ",
  showContactCard = true,
}: FaqSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "General", "Applications", "Technical", "Economics"];

  const filteredFaqs = useMemo(() => {
    return biomassFaqs.filter((item) => {
      const matchesSearch =
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const openContact = () => {
    if (typeof window !== "undefined") {
      window.location.hash = "#contact";
      window.dispatchEvent(new CustomEvent("open-contact-modal"));
    }
  };

  return (
    <section
      id={id}
      className="relative w-full py-16 sm:py-24 md:py-28 bg-[#FBFBFA] dark:bg-[#070908] border-t border-neutral-200 dark:border-neutral-800 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 space-y-10 sm:space-y-14">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div className="max-w-3xl space-y-3">
            <SectionOverline>
              {badge}
            </SectionOverline>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-neutral-900 dark:text-white tracking-tight leading-tight">
              {title.split(" ")[0]}{" "}
              <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] bg-clip-text text-transparent">
                {title.split(" ").slice(1).join(" ")}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          {/* Quick Search */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search questions or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-14 py-2.5 min-h-[44px] text-base sm:text-sm rounded-xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#008744] focus:border-transparent text-neutral-900 dark:text-white shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 px-1 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 mr-1 hidden sm:inline">
            Filter:
          </span>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#008744] text-white shadow-sm shadow-[#008744]/30"
                    : "bg-white dark:bg-[#0F1310] text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Accordion FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {filteredFaqs.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800">
                <HelpCircle className="h-10 w-10 text-neutral-300 dark:text-neutral-600 mx-auto mb-3" />
                <h3 className="text-base font-bold text-neutral-800 dark:text-neutral-200">
                  No matching questions found
                </h3>
                <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
                  Try searching with different terms or reset your filter to view all available questions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="mt-4 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <Accordion type="single" collapsible defaultValue="faq-1" className="space-y-3.5">
                {filteredFaqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#0B0E0C] shadow-xs px-4 sm:px-6 transition-all hover:border-neutral-300 dark:hover:border-neutral-700 overflow-hidden"
                  >
                    <AccordionTrigger className="py-4 sm:py-5 hover:no-underline group">
                      <div className="flex items-start gap-3 sm:gap-4 text-left pr-2">
                        <span className="shrink-0 text-xs font-mono font-bold text-[#008744] bg-[#008744]/10 rounded-lg px-2.5 py-1 mt-0.5 border border-[#008744]/20">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="space-y-1">
                          <span className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors leading-snug">
                            {faq.question}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                              {faq.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed pl-0 sm:pl-12 pr-1 sm:pr-2 pb-5 border-t border-neutral-100 dark:border-neutral-800/80 pt-3">
                      <p>{faq.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>

          {/* Right Sidebar: Quick Contact & Engineering Assistance */}
          {showContactCard && (
            <div className="lg:col-span-4 space-y-5">
              <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-emerald-900 via-[#004D25] to-[#01351A] text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />

                <SectionOverline tone="light" theme="inverse" className="mb-4">
                  Technical Support
                </SectionOverline>

                <h3 className="text-lg sm:text-xl font-black tracking-tight leading-tight mb-2">
                  Have a specific gasifier project query?
                </h3>
                <p className="text-xs text-emerald-100/90 leading-relaxed mb-6">
                  Radhe Group engineers provide custom techno-commercial evaluations, fuel testing, and feasibility reports for your industrial plant.
                </p>

                <div className="space-y-3 pt-2 border-t border-white/15">
                  <button
                    type="button"
                    onClick={openContact}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-white text-emerald-950 hover:bg-emerald-50 active:scale-95 transition-all shadow-md group cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-emerald-800" />
                    <span>Ask An Engineer</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-auto transition-transform group-hover:translate-x-1" />
                  </button>

                  <a
                    href="tel:+912812924294"
                    className="w-full inline-flex items-center gap-3 py-2.5 px-3.5 rounded-xl text-xs font-medium text-emerald-100 hover:text-white bg-white/10 hover:bg-white/15 transition-all"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                    <span className="truncate">+91 281 2924294 / 99099 24294</span>
                  </a>

                  <a
                    href="mailto:info@radhegroup.com"
                    className="w-full inline-flex items-center gap-3 py-2.5 px-3.5 rounded-xl text-xs font-medium text-emerald-100 hover:text-white bg-white/10 hover:bg-white/15 transition-all"
                  >
                    <Mail className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                    <span className="truncate">info@radhegroup.com</span>
                  </a>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>30+ Years Pioneering Renewable Energy</span>
                </div>
              </div>

              {/* Quick Summary Card */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 text-xs space-y-3">
                <span className="font-bold text-neutral-900 dark:text-white uppercase tracking-wider text-[11px] block">
                  Key Technical Highlights
                </span>
                <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>High sensible heat recovery via hot producer gas systems (UDHG)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>Multi-stage gas conditioning for engines & power generation (UDCCG)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>Particulate filtration retaining thermal efficiency (UDHF)</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
