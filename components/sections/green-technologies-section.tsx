import Link from "@/components/ui/link";
import { SectionOverline } from "@/components/ui/section-overline";
import { ROUTE_PATHS, RouteType, navigateToRoute } from "@/lib/routes";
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
  id: Exclude<RouteType, "home" | "about-us" | "awards-achievements" | "blog" | "blog-post">;
  number: string;
  title: string;
  subtitle: string;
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
    href: ROUTE_PATHS["biomass-gasification"],
    accentColor: "#008744",
    icon: Flame,
    tag: "Thermal Fuel",
  },
  {
    id: "pyrolysis",
    number: "02",
    title: "Waste Tyre / Waste Plastic Recycling Pyrolysis Process",
    subtitle: "Circular Fuel & Carbon Recovery",
    href: ROUTE_PATHS["pyrolysis"],
    accentColor: "#F37021",
    icon: Recycle,
    tag: "Circular Economy",
  },
  {
    id: "co-generation",
    number: "03",
    title: "CO (Carbon Monoxide) Generation Technology",
    subtitle: "High-Purity Chemical Gas Synthesis",
    href: ROUTE_PATHS["co-generation"],
    accentColor: "#E31E24",
    icon: FlaskConical,
    tag: "Pure Syngas",
  },
  {
    id: "fluidized-bed",
    number: "04",
    title: "Fluidized Bed Hot Air Generators",
    subtitle: "Solid Fuel High-Efficiency Thermal Air",
    href: ROUTE_PATHS["fluidized-bed"],
    accentColor: "#E31E24",
    icon: Gauge,
    tag: "Hot Air Systems",
  },
  {
    id: "drying",
    number: "05",
    title: "Drying Technology",
    subtitle: "Fluidized Bed & Rotary Thermal Systems",
    href: ROUTE_PATHS["drying"],
    accentColor: "#0284C7",
    icon: Wind,
    tag: "Industrial Drying",
  },
  {
    id: "power-generation",
    number: "06",
    title: "Power Generation (Gasification to Engine)",
    subtitle: "100% Syngas Captive Electrical Power",
    href: ROUTE_PATHS["power-generation"],
    accentColor: "#0284C7",
    icon: Zap,
    tag: "Clean Electricity",
  },
  {
    id: "waste-heat-recovery",
    number: "07",
    title: "Waste Heat Recovery (Heat Pipe Base)",
    subtitle: "Superconducting Thermal Reclamation",
    href: ROUTE_PATHS["waste-heat-recovery"],
    accentColor: "#F37021",
    icon: Thermometer,
    tag: "Thermal Efficiency",
  },
  {
    id: "briquetting",
    number: "08",
    title: "Biomass Briquetting Technology",
    subtitle: "High-Density Binderless Bio-Coal",
    href: ROUTE_PATHS["briquetting"],
    accentColor: "#008744",
    icon: Layers,
    tag: "Bio-Coal Briquettes",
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
                href="https://radhegroup.com/green-technologies/"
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
              href="https://radhegroup.com/green-technologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-lg shadow-emerald-700/20 hover:shadow-xl hover:shadow-emerald-700/35 hover:brightness-110 active:scale-95 transition-all group"
            >
              <span>For more detail Click Here</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 8 Green Technologies Grid (2 cols on mobile–laptop, 4 cols at 1280px+) */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-4 xl:gap-5 items-stretch">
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
                  if (isInternal && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    navigateToRoute(tech.id);
                  }
                }}
                className="scroll-mt-28 group relative flex flex-col justify-between p-3 sm:px-5 sm:py-4 rounded-xl bg-white dark:bg-[#0B0E0C] border border-neutral-200/90 dark:border-neutral-800/90 shadow-sm transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] hover:shadow-lg hover:border-neutral-300 dark:hover:border-neutral-700 overflow-hidden target:ring-2 target:ring-[#008744] target:border-[#008744] target:shadow-xl"
              >
                {/* Top Accent Strip */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: tech.accentColor }}
                  aria-hidden="true"
                />

                {/* Compact Content */}
                <div className="space-y-1.5 sm:space-y-2">
                  {/* Top Row: Index + Tag & Icon */}
                  <div className="flex items-start sm:items-center justify-between gap-1.5 sm:gap-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 min-w-0">
                      <span className="text-[10px] sm:text-[11px] font-mono font-bold text-neutral-400 tracking-wider shrink-0">
                        {tech.number}
                      </span>
                      <span className="hidden sm:block h-3 w-px bg-neutral-200 dark:bg-neutral-800 shrink-0" aria-hidden="true" />
                      <span
                        className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider leading-tight sm:truncate"
                        style={{ color: tech.accentColor }}
                      >
                        {tech.tag}
                      </span>
                    </div>

                    <div
                      className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-xs"
                      style={{
                        backgroundColor: `${tech.accentColor}15`,
                        color: tech.accentColor,
                      }}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2]" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-0.5">
                    <h3 className="text-[13px] sm:text-[15px] font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-[#008744] transition-colors">
                      {tech.title}
                    </h3>
                    <p className="text-[10.5px] sm:text-xs font-medium text-neutral-500 dark:text-neutral-400 leading-snug">
                      {tech.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Link */}
                <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors">
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <span>
                      Explore<span className="hidden sm:inline"> Technology</span>
                    </span>
                    {!isInternal && <ExternalLink className="h-3 w-3 text-neutral-400" />}
                  </div>
                  <div
                    className="h-5 w-5 sm:h-6 sm:w-6 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
                    style={{
                      backgroundColor: `${tech.accentColor}15`,
                      color: tech.accentColor,
                    }}
                  >
                    <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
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
