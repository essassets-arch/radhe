"use client";

import { useEffect, useRef, useState } from "react";
import { SectionOverline } from "@/components/ui/section-overline";

interface FactItem {
  index: string;
  value: number;
  prefix?: string;
  suffix?: string;
  title: string;
  subtitle: string;
  description: string;
  isPrimary?: boolean;
}

const corporateFacts: FactItem[] = [
  {
    index: "01",
    value: 1,
    title: "Radhe Group Of Energy",
    subtitle: "Unified Clean Energy Pioneer",
    description: "Leading India's industrial transition with indigenous thermodynamic engineering and proprietary technologies.",
  },
  {
    index: "02",
    value: 7,
    suffix: "+",
    title: "Diversified Sectors Available",
    subtitle: "Turnkey Industrial Domains",
    description: "Biomass Gasification, Tyre & Plastic Pyrolysis, Briquetting, Fluidized Drying, and Waste Heat Recovery.",
  },
  {
    index: "03",
    value: 1992,
    isPrimary: true,
    title: "Operating Since",
    subtitle: "Continuous Industrial Operations",
    description: "Over 33 continuous years of heavy industrial operations and sustained engineering excellence.",
  },
  {
    index: "04",
    value: 50,
    prefix: "$",
    suffix: "M+",
    title: "Millions USD to Innovation",
    subtitle: "Thermodynamic R&D & Patents",
    description: "Continuous capital reinvestment in heavy fabrication facilities, thermodynamic patents, and automated controls.",
  },
  {
    index: "05",
    value: 2500,
    suffix: "+",
    title: "People Dedicated to Innovation",
    subtitle: "Specialized Engineering Team",
    description: "Engineers, scientists, and heavy industrial technical specialists deploying clean systems worldwide.",
  },
];

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1800;
          const startTime = performance.now();
          const startVal = value > 1000 ? value - 100 : 0;

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startVal + (value - startVal) * easeOut);
            setDisplayValue(current);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(value);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={containerRef} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export function FactsSection() {
  return (
    <section
      id="facts"
      className="relative w-full bg-white dark:bg-[#080A09] py-12 sm:py-20 md:py-28 lg:py-32 border-t border-neutral-200 dark:border-neutral-800/80 scroll-mt-20"
    >
      <span id="awards" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
      <span id="achievements" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 space-y-8 sm:space-y-12 md:space-y-16">

        {/* Corporate Header */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 sm:gap-8 pb-4 border-b border-neutral-200 dark:border-neutral-800/80">
          <div className="max-w-3xl space-y-2.5 sm:space-y-3">
            <SectionOverline>
              Corporate Record & Industrial Capacity
            </SectionOverline>

            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-neutral-900 dark:text-white tracking-tight leading-tight">
              Scale & Dedication That{" "}
              <span className="text-[#008744]">Drive Global Impact</span>
            </h2>

            <p className="pt-1 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              From our founding roots to multi-sector industrial technology deployment, our track record is backed by verifiable performance and relentless engineering innovation.
            </p>
          </div>

          {/* Executive Dual-Metric Summary */}
          <div className="flex items-center gap-6 sm:gap-8 lg:gap-10 shrink-0 pt-2 lg:pt-0">
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-neutral-900 dark:text-white tabular-nums leading-none">
                33+
              </div>
              <div className="text-xs sm:text-[13px] font-semibold text-neutral-600 dark:text-neutral-400 mt-1.5">
                Years Experience
              </div>
            </div>

            <div className="h-10 sm:h-11 w-px bg-neutral-200 dark:bg-neutral-800 shrink-0" aria-hidden="true" />

            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#008744] tabular-nums leading-none">
                1,000+
              </div>
              <div className="text-xs sm:text-[13px] font-semibold text-neutral-600 dark:text-neutral-400 mt-1.5">
                Global Installations
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Mobile / 5-Column Desktop Precision Architectural Grid (5th card spans 2 cols below xl so zero empty grid hole) */}
        <div className="grid grid-cols-2 xl:grid-cols-5 gap-px bg-neutral-200 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm">
          {corporateFacts.map((fact, idx) => (
            <div
              key={fact.index}
              className={`p-3.5 sm:p-6 xl:p-6 2xl:p-8 flex flex-col justify-between transition-colors duration-200 bg-white dark:bg-[#0A0D0B] hover:bg-neutral-50 dark:hover:bg-[#101411] ${fact.isPrimary ? "bg-emerald-50/40 dark:bg-[#071710]" : ""
                } ${idx === corporateFacts.length - 1 ? "col-span-2 xl:col-span-1" : ""}`}
            >
              <div>
                {/* Metric Header / Index */}
                <div className="flex items-center justify-between gap-1.5 mb-2.5 sm:mb-6">
                  <span className="text-[11px] sm:text-xs font-bold tabular-nums text-neutral-400 tracking-wider">
                    {fact.index}
                  </span>
                  {fact.isPrimary && (
                    <span className="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#008744] border-b-2 border-[#008744] pb-0.5">
                      Established
                    </span>
                  )}
                </div>

                {/* Big Stat Number */}
                <div className="mb-2 sm:mb-4">
                  <span
                    className={`block text-2xl sm:text-4xl xl:text-4xl 2xl:text-[3.1rem] font-black tracking-tight leading-none ${fact.isPrimary
                      ? "text-[#008744]"
                      : "text-neutral-900 dark:text-white"
                      }`}
                  >
                    <AnimatedCounter
                      value={fact.value}
                      prefix={fact.prefix}
                      suffix={fact.suffix}
                    />
                  </span>
                </div>

                {/* Corporate Titles */}
                <h3 className="text-[13.5px] sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                  {fact.title}
                </h3>
                <p className="text-[11px] sm:text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-0.5 sm:mt-1 leading-snug">
                  {fact.subtitle}
                </p>
              </div>

              {/* Sub-Description */}
              <div className="mt-3.5 sm:mt-6 pt-2.5 sm:pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {fact.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
