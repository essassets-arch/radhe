"use client";

import { useState } from "react";
import { ArrowRight, X, ShieldCheck, Factory, Compass, Target, Award, ExternalLink } from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface CaseCard {
  id: string;
  title: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  themeColor: string;
}

const caseCards: CaseCard[] = [
  {
    id: "vision",
    title: "our vision",
    badge: "purpose & direction",
    shortDesc:
      "To build a group of businesses known for practical engineering, dependable industrial solutions, and turning emerging challenges into meaningful opportunities.",
    fullDesc:
      "To build a group of businesses known for practical engineering, dependable industrial solutions, and the ability to turn emerging challenges into meaningful opportunities.\n\nWe envision a future where India's industrial sector achieves sustainable energy self-reliance and environmental leadership through domestic resources, application-focused technology, and continuous innovation.",
    themeColor: "#008744", // Radhe Green
  },
  {
    id: "mission",
    title: "our mission",
    badge: "resource optimization",
    shortDesc:
      "To develop and deliver technologies that help industries use resources more effectively, meet process requirements, and explore viable alternatives for energy and material recovery.",
    fullDesc:
      "To develop and deliver technologies that help industries use resources more effectively, meet their process requirements, and explore viable alternatives for energy generation and material recovery.\n\nWe aim to achieve this through application-focused engineering, manufacturing expertise, continued development, and responsible business growth.",
    themeColor: "#F37021", // Radhe Orange
  },
  {
    id: "portfolio",
    title: "diverse portfolio",
    badge: "connected by engineering",
    shortDesc:
      "Bringing together renewable energy, gasification, drying, briquetting, pyrolysis, waste heat recovery, and diversified manufacturing.",
    fullDesc:
      "Radhe Group brings together businesses working across different industries, each with its own products, processes, and market requirements.\n\nOur energy and industrial technology activities address the need for alternative fuels, process heat, biomass utilization, and the conversion of selected waste materials into useful outputs.\n\nAreas of work: Biomass and coal gasification, hot air generation, waste heat recovery, industrial drying systems, biomass briquetting, gasification-based power generation, carbon monoxide generation, and tyre/plastic pyrolysis. Alongside these activities, broader business interests include casting, packaging, food and spices, and other diversified operations.",
    themeColor: "#0284C7", // Sky Blue
  },
  {
    id: "industrial-reality",
    title: "real requirements",
    badge: "built for production",
    shortDesc:
      "Industrial equipment must perform under actual production conditions, not just on paper. Engineered around material, process, and operating conditions.",
    fullDesc:
      "Industrial equipment must perform under actual production conditions, not just on paper. Feedstock characteristics, moisture content, operating temperatures, energy consumption, safety requirements, and maintenance needs can all influence how a system performs.\n\nAt Radhe Group, our engineering approach takes these practical factors into consideration when developing and selecting suitable technologies. Research, process knowledge, equipment design, and manufacturing expertise help inform decisions around specific applications.\n\nOur objective is to provide solutions that address operational needs while considering efficiency, reliability, cost, and responsible resource use.",
    themeColor: "#E31E24", // Radhe Red
  },
  {
    id: "principles",
    title: "core principles",
    badge: "5 guiding pillars",
    shortDesc:
      "Practical engineering, continuous development, responsible resource use, long-term relationships, and diversified thinking.",
    fullDesc:
      "The Principles Behind Our Work:\n\n• Practical engineering: We consider the actual material, process, and operating environment when evaluating industrial solutions.\n• Continuous development: We value research, technical learning, and the improvement of equipment and processes in response to changing requirements.\n• Responsible resource use: We explore ways to make productive use of suitable biomass, recover energy where feasible, and convert selected waste streams into useful outputs.\n• Long-term relationships: We believe that understanding customer requirements, communicating clearly, and providing appropriate technical support are essential to lasting business partnerships.\n• Diversified thinking: Our presence across multiple sectors encourages us to identify opportunities, develop new capabilities, and respond to changing industrial markets.",
    themeColor: "#008744", // Radhe Green
  },
];

export function AboutCaseSection() {
  const [activeModal, setActiveModal] = useState<CaseCard | null>(null);

  const navigateToSeparateAboutPage = () => {
    if (typeof window !== "undefined") {
      window.location.hash = "#about-us";
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: "about-us" }));
      window.scrollTo({ top: 0, behavior: "instant" });
      const lenis = (window as unknown as { lenis?: { scrollTo: (target: number, opts?: unknown) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
    }
  };

  return (
    <section
      id="about-radhe"
      className="relative w-full bg-[#FAFAFA] dark:bg-[#070908] py-16 md:py-24 lg:py-28 overflow-hidden border-t border-neutral-200 dark:border-neutral-800 scroll-mt-20"
    >
      {/* Anchor for About Us & Group of Companies navigation */}
      <span id="about" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
      <span id="group-companies" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
      <span id="about-case" className="absolute -top-24 pointer-events-none" aria-hidden="true" />

      {/* FULL WIDTH CONTAINER matching site layout */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 space-y-10 sm:space-y-12 md:space-y-16">

        {/* Top Header Row (Stacks cleanly below 1280px so stats & headline never squeeze each other) */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 xl:gap-12 2xl:gap-16 pb-2">

          {/* Left: Headline & Description */}
          <div className="max-w-3xl space-y-3.5 sm:space-y-4">
            <SectionOverline>
              About Radhe Group of Energy
            </SectionOverline>

            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight lowercase text-neutral-900 dark:text-white">
              turning industrial challenges into{" "}
              <span className="bg-gradient-to-r from-[#008744] via-[#F37021] to-[#E31E24] bg-clip-text text-transparent">
                practical solutions
              </span>
            </h2>

            <p className="pt-1 text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-3xl">
              India's industrial growth depends on more than energy. It requires better ways to use available resources, improve production processes, manage waste, and develop technologies suited to real operating conditions. Radhe Group of Energy works across these areas through its experience in renewable energy, industrial equipment, resource recovery, and diversified manufacturing businesses.
            </p>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl">
              Under the leadership of <strong className="text-neutral-900 dark:text-white font-semibold">Dr. Shailesh Makadia</strong>, the group has developed its capabilities around industrial problem-solving and technology-led business development. Its roots in biomass energy and bio-coal (Radhe Engineering Co., est. 1995) have grown into a broader portfolio that includes gasification systems, industrial heating, biomass processing, waste heat recovery, and waste conversion technologies. Rather than treating every industrial requirement as the same, we focus on understanding the material, process, and operating conditions involved.
            </p>

            {/* Action Links Row */}
            <div className="pt-3 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={navigateToSeparateAboutPage}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md shadow-[#008744]/20 active:scale-95 cursor-pointer group"
              >
                <span>Read Full About Us Page</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  if (typeof window !== "undefined") {
                    window.location.hash = "#contact";
                    window.dispatchEvent(new CustomEvent("open-contact-modal"));
                  }
                }}
                className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 dark:text-white hover:text-[#008744] dark:hover:text-[#008744] transition-colors group cursor-pointer px-3 py-2"
              >
                <span>Connect with Technical Team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 text-[#008744]" />
              </a>
            </div>
          </div>

          {/* Right: 3 Stats with theme divider lines */}
          <div className="flex items-center justify-between sm:justify-start xl:justify-end gap-3 sm:gap-8 xl:gap-10 2xl:gap-14 shrink-0 w-full xl:w-auto pt-5 xl:pt-0 border-t xl:border-t-0 border-neutral-200 dark:border-neutral-800">

            {/* Stat 1 */}
            <div className="text-left sm:text-center flex-1 sm:flex-initial">
              <div className="text-2xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-black text-neutral-900 dark:text-white tracking-tight leading-none tabular-nums">
                1995
              </div>
              <div className="text-[11px] sm:text-xs md:text-sm font-semibold text-neutral-800 dark:text-neutral-200 mt-1.5 lowercase">
                r&d & manufacturing
              </div>
            </div>

            {/* Theme Divider 1 */}
            <div className="h-9 sm:h-12 xl:h-14 w-[1.5px] bg-[#008744]/70 shrink-0" aria-hidden="true" />

            {/* Stat 2 */}
            <div className="text-center flex-1 sm:flex-initial">
              <div className="text-2xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-black text-neutral-900 dark:text-white tracking-tight leading-none tabular-nums">
                1000+
              </div>
              <div className="text-[11px] sm:text-xs md:text-sm font-semibold text-neutral-800 dark:text-neutral-200 mt-1.5 lowercase">
                plants executed
              </div>
            </div>

            {/* Theme Divider 2 */}
            <div className="h-9 sm:h-12 xl:h-14 w-[1.5px] bg-[#008744]/70 shrink-0" aria-hidden="true" />

            {/* Stat 3 */}
            <div className="text-right sm:text-center flex-1 sm:flex-initial">
              <div className="text-2xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-black text-[#F37021] tracking-tight leading-none tabular-nums">
                50+
              </div>
              <div className="text-[11px] sm:text-xs md:text-sm font-semibold text-neutral-800 dark:text-neutral-200 mt-1.5 lowercase">
                global reach
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Cards Row: 1 col mobile, 2 cols tablet (5th spans 2), 3 cols 1024px, 5 cols 1280px+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 xl:gap-5 2xl:gap-7 items-stretch w-full">
          {caseCards.map((card, idx) => {
            const isLastCard = idx === caseCards.length - 1;
            return (
              <div
                key={card.id}
                className={`relative group/card flex flex-col justify-between min-h-[180px] sm:min-h-[225px] xl:min-h-[280px] w-full transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.98] cursor-pointer select-none ${
                  isLastCard ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
                onClick={() => setActiveModal(card)}
              >
                {/* Theme Color triangle accent peeking behind top-right chamfered cut */}
                <div
                  className="absolute top-0 right-0 w-7 sm:w-9 h-7 sm:h-9 z-0 rounded-tr-sm transition-transform duration-300 group-hover/card:scale-110"
                  style={{ backgroundColor: card.themeColor }}
                  aria-hidden="true"
                />

                {/* Black Card Body with Top-Right Chamfered Cut */}
                <div
                  className="relative z-10 flex flex-col justify-between h-full w-full bg-black text-white p-5 sm:p-6 xl:p-5 2xl:p-6 pr-10 sm:pr-12 xl:pr-10 2xl:pr-11 shadow-xl transition-all duration-300 border border-neutral-900 group-hover/card:border-neutral-800"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)",
                  }}
                >
                  {/* Top Section: Badge & Short Text */}
                  <div className="space-y-2 sm:space-y-2.5">
                    <div
                      className="text-[11px] sm:text-xs uppercase font-bold tracking-wider"
                      style={{ color: card.themeColor }}
                    >
                      {card.badge}
                    </div>
                    <p className="text-xs sm:text-[13.5px] xl:text-[13px] 2xl:text-[13.5px] text-white/90 leading-relaxed font-normal">
                      {card.shortDesc}
                    </p>
                  </div>

                  {/* Bottom-Left: Bold lowercase title */}
                  <div className="mt-5 pt-3">
                    <h3 className="text-lg sm:text-xl xl:text-[1.2rem] 2xl:text-2xl font-black text-white tracking-tight leading-tight lowercase">
                      {card.title}
                    </h3>
                  </div>

                  {/* Vertical Theme Color 'View More' Tab flush with right edge */}
                  <div
                    className="absolute bottom-4 sm:bottom-6 right-0 h-24 sm:h-28 w-6 sm:w-7 text-white flex items-center justify-center font-bold text-[10px] sm:text-[11px] tracking-widest uppercase transition-all duration-300 hover:brightness-110 shadow-md group-hover/card:w-8"
                    style={{
                      backgroundColor: card.themeColor,
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                    title="View More"
                  >
                    <span className="py-1 select-none tracking-widest">View More</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Corporate Motto Bottom Banner */}
        <div className="p-4 sm:p-6 rounded-2xl bg-neutral-100 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="h-3 w-3 rounded-full bg-[#008744] shrink-0 animate-pulse hidden sm:block" />
            <p className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200">
              <strong className="text-[#008744]">Radhe Group of Energy</strong> — Rooted in engineering. Focused on industrial progress.
            </p>
          </div>
          <button
            type="button"
            onClick={navigateToSeparateAboutPage}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008744] hover:underline uppercase tracking-wider shrink-0 cursor-pointer"
          >
            <span>Explore Dedicated Corporate Page</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>

      {/* Detail Modal for Full Card Content */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-t-2xl sm:rounded-2xl bg-neutral-950 border border-neutral-800 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 text-white shadow-2xl space-y-5 max-h-[88dvh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className="inline-block text-xs font-bold uppercase tracking-widest mb-1"
                  style={{ color: activeModal.themeColor }}
                >
                  {activeModal.badge}
                </span>
                <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight lowercase">
                  {activeModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="rounded-full p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 active:scale-95 transition-colors"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="text-xs sm:text-sm md:text-base text-neutral-300 leading-relaxed space-y-3.5 whitespace-pre-line">
              {activeModal.fullDesc}
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    navigateToSeparateAboutPage();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 active:scale-95 transition-all shadow-md cursor-pointer"
                >
                  <span>Open Full Page</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    if (typeof window !== "undefined") {
                      window.location.hash = "#contact";
                      window.dispatchEvent(new CustomEvent("open-contact-modal"));
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer"
                  style={{ backgroundColor: activeModal.themeColor }}
                >
                  <span>Consult Us</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-xs uppercase font-semibold text-neutral-400 hover:text-white px-3 py-2 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export const AboutRadheSection = AboutCaseSection;
