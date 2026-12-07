import Link from "@/components/ui/link";
import { SectionOverline } from "@/components/ui/section-overline";
import {
  Flame,
  Recycle,
  Wind,
  Layers,
  FlaskConical,
  Zap,
  Thermometer,
  Gauge,
  ArrowRight,
  ExternalLink
} from "lucide-react";

interface GreenTechItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  accentColor: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
}

const greenTechnologies: GreenTechItem[] = [
  {
    id: "biomass-gasification",
    number: "01",
    title: "Biomass / Coal Gasification",
    subtitle: "Clean Syngas & Thermal Systems",
    description: "Proprietary gasification technology converting biomass and domestic coal into clean producer gas to replace expensive imported fossil fuels.",
    href: "#biomass-gasification",
    accentColor: "#008744",
    icon: Flame,
    tag: "Thermal Fuel",
  },
  {
    id: "pyrolysis",
    number: "02",
    title: "Waste Tyre / Waste Plastic Recycling Pyrolysis Process",
    subtitle: "Circular Fuel & Carbon Recovery",
    description: "Continuous thermodynamic pyrolysis converting scrap tyres and polymer waste into industrial fuel oil, recovered carbon black, and syngas.",
    href: "#pyrolysis",
    accentColor: "#F37021",
    icon: Recycle,
    tag: "Circular Economy",
  },
  {
    id: "drying",
    number: "03",
    title: "Drying Technology",
    subtitle: "Fluidized Bed & Rotary Thermal Systems",
    description: "Heavy industrial drying systems engineered for biomass materials, minerals, agricultural produce, and moisture-sensitive industrial goods.",
    href: "#drying",
    accentColor: "#0284C7",
    icon: Wind,
    tag: "Industrial Drying",
  },
  {
    id: "briquetting",
    number: "04",
    title: "Biomass Briquetting Technology",
    subtitle: "High-Density Binderless Bio-Coal",
    description: "High-pressure mechanical briquetting presses producing uniform, high-calorific biofuel briquettes from agricultural crop residues.",
    href: "#briquetting",
    accentColor: "#008744",
    icon: Layers,
    tag: "Bio-Coal Briquettes",
  },
  {
    id: "co-generation",
    number: "05",
    title: "CO (Carbon Monoxide) Generation Technology",
    subtitle: "High-Purity Chemical Gas Synthesis",
    description: "Dedicated thermodynamic generation plants supplying continuous high-purity Carbon Monoxide for metallurgical and chemical industries.",
    href: "#co-generation",
    accentColor: "#E31E24",
    icon: FlaskConical,
    tag: "Pure Syngas",
  },
  {
    id: "power-generation",
    number: "06",
    title: "Power Generation (Gasification to Engine)",
    subtitle: "100% Syngas Captive Electrical Power",
    description: "Turnkey captive power generation coupling producer gas plants with specialized gas engines for reliable 24/7 industrial electricity.",
    href: "#power-generation",
    accentColor: "#0284C7",
    icon: Zap,
    tag: "Clean Electricity",
  },
  {
    id: "waste-heat-recovery",
    number: "07",
    title: "Waste Heat Recovery (Heat Pipe Base)",
    subtitle: "Superconducting Thermal Reclamation",
    description: "Patented heat-pipe heat exchangers recovering high-temperature flue gas heat to preheat combustion air and generate industrial steam.",
    href: "#waste-heat-recovery",
    accentColor: "#F37021",
    icon: Thermometer,
    tag: "Thermal Efficiency",
  },
  {
    id: "fluidized-bed",
    number: "08",
    title: "Fluidized Bed Hot Air Generators",
    subtitle: "Solid Fuel High-Efficiency Thermal Air",
    description: "Direct and indirect fluidized bed hot air generators delivering uniform high-temperature thermal energy with 90%+ combustion efficiency.",
    href: "#fluidized-bed",
    accentColor: "#E31E24",
    icon: Gauge,
    tag: "Hot Air Systems",
  },
];

export function GreenTechnologiesSection() {
  return (
    <section
      id="green-technologies"
      className="relative w-full bg-[#FBFBFA] dark:bg-[#070908] py-12 sm:py-20 md:py-28 lg:py-32 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 space-y-8 sm:space-y-12 md:space-y-16">

        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="max-w-3xl space-y-2.5 sm:space-y-3.5">
            <SectionOverline>
              Innovative Industrial Solutions
            </SectionOverline>

            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black text-neutral-900 dark:text-white tracking-tight leading-tight">
              <Link
                href="http://radhegroup.com/green-technologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#008744] transition-colors"
              >
                Green{" "}
                <span className="bg-gradient-to-r from-[#008744] via-[#F37021] to-[#0284C7] bg-clip-text text-transparent">
                  Technologies
                </span>
              </Link>
            </h2>

            <p className="pt-1 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              Turnkey engineering solutions converting agricultural biomass, scrap tyres, industrial polymers, and domestic coal into clean thermal fuel, syngas, and electric power.
            </p>
          </div>

          {/* Primary CTA Button */}
          <div className="shrink-0 w-full sm:w-auto">
            <Link
              href="http://radhegroup.com/green-technologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-lg shadow-emerald-700/20 hover:shadow-xl hover:shadow-emerald-700/35 hover:brightness-110 active:scale-95 transition-all group"
            >
              <span>For more detail Click Here</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 8 Green Technologies Grid (2 cols on 640px–1279px tablets/laptops, 4 cols at 1280px+) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 xl:gap-6 items-stretch">
          {greenTechnologies.map((tech) => {
            const Icon = tech.icon;
            const isInternal = tech.id === "biomass-gasification" || tech.id === "pyrolysis" || tech.id === "drying" || tech.id === "briquetting" || tech.id === "co-generation" || tech.id === "power-generation" || tech.id === "waste-heat-recovery" || tech.id === "fluidized-bed";

            return (
              <Link
                key={tech.id}
                id={`tech-card-${tech.id}`}
                href={tech.href}
                target={isInternal ? "_self" : "_blank"}
                rel={isInternal ? undefined : "noopener noreferrer"}
                onClick={(e) => {
                  if (isInternal) {
                    e.preventDefault();
                    if (typeof window !== "undefined") {
                      window.location.hash = `#${tech.id}`;
                      window.dispatchEvent(new CustomEvent("navigate-route", { detail: tech.id }));
                      window.scrollTo({ top: 0, behavior: "instant" });
                      const lenis = (window as unknown as { lenis?: { scrollTo: (target: number, opts?: unknown) => void } }).lenis;
                      if (lenis) {
                        lenis.scrollTo(0, { immediate: true });
                      }
                    }
                  }
                }}
                className="scroll-mt-28 group relative flex flex-col justify-between p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200/90 dark:border-neutral-800/90 shadow-sm transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.98] hover:shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700 overflow-hidden target:ring-2 target:ring-[#008744] target:border-[#008744] target:shadow-xl"
              >
                {/* Top Accent Strip */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: tech.accentColor }}
                  aria-hidden="true"
                />

                {/* Top Row: Index & Tag & Icon */}
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-neutral-400 tracking-wider">
                      {tech.number}
                    </span>

                    <div
                      className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-xs"
                      style={{
                        backgroundColor: `${tech.accentColor}15`,
                        color: tech.accentColor,
                      }}
                    >
                      <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2]" />
                    </div>
                  </div>

                  <div className="space-y-1.5 sm:space-y-2">
                    <span
                      className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: tech.accentColor }}
                    >
                      {tech.tag}
                    </span>

                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-[#008744] transition-colors">
                      {tech.title}
                    </h3>

                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 leading-snug">
                      {tech.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed pt-0.5 sm:pt-1">
                    {tech.description}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors">
                  <div className="flex items-center gap-1.5">
                    <span>Explore Technology</span>
                    {!isInternal && <ExternalLink className="h-3 w-3 text-neutral-400" />}
                  </div>
                  <div
                    className="h-7 w-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
                    style={{
                      backgroundColor: `${tech.accentColor}15`,
                      color: tech.accentColor,
                    }}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
