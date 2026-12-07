"use client";

import { useEffect } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { 
  ArrowLeft, 
  ChevronRight, 
  Phone, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Factory, 
  Flame, 
  ShieldAlert, 
  Info,
  HelpCircle,
  Cpu,
  Gauge,
  Activity,
  Layers,
  FileText
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface PowerGenerationPageProps {
  onBackToHome?: () => void;
}

const powerFaqs = [
  {
    question: "What is a coal gasifier power plant?",
    answer:
      "It is an integrated system that converts coal into a combustible gas through gasification, cleans or conditions that gas as required, and uses compatible power-generation equipment to produce electricity.",
  },
  {
    question: "How does coal gasification generate electricity?",
    answer:
      "Coal is gasified to produce syngas or producer gas. After the gas is treated to meet the engine or power system requirements, it can fuel a compatible engine-generator set.",
  },
  {
    question: "What is a coal gasification generator?",
    answer:
      "The term may refer to a generator set used with a coal gasifier system. More precisely, the gasifier produces fuel gas, while the engine-generator converts the gas energy into electricity.",
  },
  {
    question: "Can a coal gasifier run a standard diesel generator?",
    answer:
      "Not automatically. The engine and fuel system must be suitable for the specific gas, and the gas must meet the equipment supplier’s requirements. System design should be confirmed by qualified engineers.",
  },
  {
    question: "What capacities does Radhe offer?",
    answer:
      "The supplied legacy content lists 250 kW, 500 kW and 1 MW as main capacities. Confirm current model availability and specifications directly with Radhe before making a purchase decision.",
  },
  {
    question: "What affects performance?",
    answer:
      "Important factors include coal characteristics, gasifier design, syngas composition and cleanliness, engine compatibility, ambient conditions, operating profile, maintenance and site-specific auxiliaries.",
  },
  {
    question: "Is coal gasification power generation suitable for every factory?",
    answer:
      "No. Suitability depends on fuel supply, load profile, site space, technical capabilities, environmental permits, emissions controls, economics and available alternatives.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Feedstock Preparation",
    desc: "Coal quality, size, moisture, ash content and other characteristics are evaluated to determine suitability and preparation needs. Feedstock consistency can affect gasifier operation and gas quality.",
    icon: Layers,
    accent: "#008744",
  },
  {
    number: "02",
    title: "Gasification Reaction",
    desc: "Coal enters the gasifier, where controlled reactions produce a combustible gas mixture. The gas composition depends on coal properties, gasifier design, operating conditions and the gasifying medium.",
    icon: Flame,
    accent: "#F37021",
  },
  {
    number: "03",
    title: "Gas Cooling & Cleaning",
    desc: "Raw gas can carry dust, tar or condensable compounds, moisture and other contaminants. The gas-treatment train is selected to protect downstream equipment and meet the fuel specifications required by the engine.",
    icon: Activity,
    accent: "#0284C7",
  },
  {
    number: "04",
    title: "Gas Conditioning & Delivery",
    desc: "The conditioned gas is monitored and delivered at the pressure, temperature and quality required by the selected generator set. Gas analysis and suitable controls help manage changes in gas quality.",
    icon: Gauge,
    accent: "#008744",
  },
  {
    number: "05",
    title: "Electricity Generation",
    desc: "A generator set designed or configured for the specific fuel gas uses the gas in an engine to drive an electrical generator. Electrical output depends on gas heating value, composition, equipment rating, ambient conditions and site configuration.",
    icon: Zap,
    accent: "#0284C7",
  },
  {
    number: "06",
    title: "Monitoring & Maintenance",
    desc: "The system requires operational monitoring, gas-quality checks, routine maintenance, and safety systems designed for combustible and potentially toxic gases.",
    icon: FileText,
    accent: "#E31E24",
  },
];

const keyFactors = [
  "Required electrical output and load profile, including continuous and variable loads.",
  "Coal type, availability, size, moisture, ash content and variability.",
  "Expected syngas composition, heating value and required gas-cleaning performance.",
  "Engine-generator compatibility and guaranteed net output at the project site.",
  "Water, electricity, cooling, feedstock handling and ash-management requirements.",
  "Emissions controls, gas detection, ventilation, emergency shutdown and applicable permits.",
  "Availability of operators, spare parts, maintenance support and lifecycle service.",
];

export function PowerGenerationPage({ onBackToHome }: PowerGenerationPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const openContact = () => {
    if (typeof window !== "undefined") {
      window.location.hash = "#contact";
      window.dispatchEvent(new CustomEvent("open-contact-modal"));
    }
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    if (onBackToHome) {
      e.preventDefault();
      onBackToHome();
    } else {
      window.location.hash = "#";
      window.location.pathname = "/";
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0A0D0B] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      
      {/* Full Width Wrapper */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-8 sm:py-12 space-y-16 sm:space-y-24">

        {/* Minimal Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 sm:pb-5 border-b border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>Home</span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>Green Technologies</span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-medium">Power Generation</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline tone="blue">
            Captive Electricity & Syngas Engines &middot; Radhe Group of Energy
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Coal Gasification Power Plant for Industrial Electricity Generation
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                Radhe offers gasification-based power generation solutions designed to convert suitable carbon-containing feedstocks into synthesis gas (syngas), condition the gas, and use it as fuel in compatible generator sets. For industrial facilities seeking an alternative route to on-site electricity, a coal gasification power plant can combine a gasifier, gas cooling and cleaning equipment, gas handling and safety systems, and an appropriately configured engine-generator set. The final system design depends on coal properties, required power output, gas composition, site conditions, and applicable regulations.
              </p>
            </div>

            {/* Quick Consultation Card */}
            <div className="lg:col-span-4 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4 shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                <Cpu className="h-4 w-4" />
                <span>On-Site Captive Power Sizing</span>
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                Power Plant Engineering Evaluation
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe technical engineers to evaluate coal analysis, load profile, engine-generator compatibility, and gas cleanup scope.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#0284C7] via-[#059669] to-[#008744] text-white shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer text-center"
                >
                  Discuss Power Project
                </button>
                <a
                  href="tel:+912812924294"
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>+91 281 2924294</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 2: WHAT IS A COAL GASIFICATION POWER PLANT? */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              Integrated System Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              What Is a Coal Gasification Power Plant?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                A coal gasification power plant converts coal into a combustible gas mixture through a controlled thermochemical process. Instead of burning all the coal directly in a boiler, the gasifier reacts the feedstock at elevated temperatures with a controlled amount of gasifying medium. The resulting gas—often called producer gas or syngas, depending on its composition and process—can contain carbon monoxide, hydrogen, methane, carbon dioxide, water vapour and other constituents.
              </p>
              <p>
                The gas must be assessed and treated to meet the requirements of the selected power-generation equipment. A coal gasifier power plant is therefore not just a gasifier: it is an integrated system that includes gas production, gas conditioning, gas delivery, power generation, controls and safety provisions.
              </p>
            </div>

            {/* Key Syngas Constituents Box */}
            <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-xs uppercase tracking-wider">
                <Flame className="h-4 w-4 shrink-0" />
                <span>Primary Combustible Constituents</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Thermochemical conversion yields a multi-component combustible gas optimized for thermal engines:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 pt-1">
                <div className="p-2 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700">
                  <span className="text-[#0284C7] font-bold">CO</span> Carbon Monoxide
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700">
                  <span className="text-[#008744] font-bold">H₂</span> Hydrogen
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700">
                  <span className="text-[#F37021] font-bold">CH₄</span> Methane
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700">
                  <span className="text-neutral-500 font-bold">CO₂/H₂O</span> Inert & Moisture
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: HOW COAL GASIFICATION POWER GENERATION WORKS */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Process Flow & Operations
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              How Coal Gasification Power Generation Works
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl leading-relaxed">
              From raw coal handling to synchronized generator output, the gas-to-engine route operates across six coordinated engineering phases:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30 space-y-3 shadow-xs hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-neutral-500 bg-neutral-200/60 dark:bg-neutral-800 px-2.5 py-1 rounded-md">
                      STEP {step.number}
                    </span>
                    <div
                      className="h-8 w-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${step.accent}15`, color: step.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: COAL GASIFIER GENERATOR AND SYNGAS ENGINE SYSTEM */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              Engine Coupling & Configurations
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Coal Gasifier Generator and Syngas Engine System
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                A coal gasifier generator system typically combines the gasifier and gas-cleaning train with a compatible gas engine and electrical generator. The engine must be suitable for the gas composition and heating value supplied by the plant; a standard diesel generator should not be assumed to operate on producer gas without appropriate engineering and configuration. Gas quality, pressure stability, dust and tar control, and the engine manufacturer’s fuel specifications are important design considerations.
              </p>
            </div>

            {/* Capacity Ratings Verification Box */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-3">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                <Info className="h-4 w-4 shrink-0" />
                <span>Capacity Verification & Scope Advisory</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Radhe’s supplied product information identifies <span className="font-semibold text-neutral-900 dark:text-white">250 kW, 500 kW and 1 MW</span> as main offered capacities. Confirm current availability, net electrical output, operating conditions, fuel specifications and scope of supply with Radhe before publishing these as definitive product ratings.
              </p>
            </div>
          </div>

          {/* Module Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7]">MODULE 01</div>
              <h4 className="text-xl font-bold text-neutral-900 dark:text-white">250 kW System</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Compact industrial power block designed for medium manufacturing facilities and continuous baseline duty.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#008744]">MODULE 02</div>
              <h4 className="text-xl font-bold text-neutral-900 dark:text-white">500 kW System</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Mid-scale captive power plant tailored for high-energy processing, kilns, and multi-line industrial plants.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F37021]">MODULE 03</div>
              <h4 className="text-xl font-bold text-neutral-900 dark:text-white">1 MW Utility Block</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Heavy industrial energy installation configured with parallel syngas engine trains for high continuous availability.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: APPLICATIONS OF A COAL GASIFIER POWER PLANT */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Industrial Deployment
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Applications of a Coal Gasifier Power Plant
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3.5">
              <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white">On-Site Industrial Power</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                  Industrial facilities evaluating on-site power generation to insulate operations from external grid outages or tariffs.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3.5">
              <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white">Abundant Coal Infrastructure</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                  Plants with a suitable, consistent coal supply and the infrastructure required for bulk solids storage and handling.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3.5">
              <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white">Compatible Manufacturing Operations</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                  Manufacturing operations where electricity demand, operating profile and site conditions support a gasification-based system.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3.5">
              <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white">Combined Heat & Power (CHP)</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                  Projects evaluating combined use of process heat and electricity, where the system is specifically designed for co-generation.
                </p>
              </div>
            </div>
          </div>

          {/* Feasibility Note Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-sky-500/10 border border-sky-500/25 space-y-3">
            <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>Project Feasibility & Environmental Assessment</span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Suitability should be assessed case by case. Coal gasification involves emissions, ash and residue management, gas-cleaning requirements, fuel handling, and potentially significant capital and operating costs. A feasibility study should compare the proposed system with other power-generation options and account for local environmental and permitting requirements.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 6: KEY FACTORS WHEN SELECTING A GASIFICATION POWER GENERATION SYSTEM */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Engineering Evaluation
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Key Factors When Selecting a Gasification Power Generation System
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl leading-relaxed">
              System feasibility requires rigorous review of operational parameters, feed consistency, and balance of plant:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {keyFactors.map((factor, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 flex items-start gap-3"
              >
                <div className="h-6 w-6 rounded-md bg-[#0284C7]/15 text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-bold">
                  {index + 1}
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {factor}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 7: WHY DISCUSS YOUR PROJECT WITH RADHE? */}
        <section className="space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Technical Expertise
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Why Discuss Your Project with Radhe?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            A practical system proposal starts with the project’s fuel, power and site requirements. Radhe can discuss the intended application and clarify the proposed gasifier configuration, gas-cleaning requirements, generator-set scope and technical information needed for evaluation. Final performance and economics should be based on project-specific engineering and verified data.
          </p>
        </section>

        {/* SECTION 8: REQUEST INFORMATION / PROJECT CTA */}
        <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-sky-950 via-[#01334E] to-[#002235] text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <SectionOverline tone="blue" theme="inverse">
            Feasibility & System Sizing
          </SectionOverline>

          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white">
              Request Information for a Coal Gasification Power Plant
            </h2>
            <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed">
              To begin a technical discussion, share your required electrical capacity, coal analysis if available, daily operating hours, site location, expected load profile and whether you also need process heat. These details help determine the information required for a feasibility assessment and an appropriate gasification power generation system.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
            <button
              type="button"
              onClick={openContact}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-white text-sky-950 hover:bg-sky-50 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              <span>Submit Project Requirements</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="mailto:info@radhegroup.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-all text-center"
            >
              <Mail className="h-4 w-4" />
              <span>info@radhegroup.com</span>
            </a>
          </div>
        </section>

        {/* SECTION 9: FAQS */}
        <section id="power-faqs" className="space-y-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0284C7]">
            <HelpCircle className="h-4 w-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Answers to Common Technical Questions
          </h2>

          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3.5">
            {powerFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#0B0E0C] shadow-xs px-5 sm:px-6 transition-all hover:border-neutral-300 dark:hover:border-neutral-700 overflow-hidden"
              >
                <AccordionTrigger className="py-4 sm:py-5 hover:no-underline group">
                  <div className="flex items-start gap-3 sm:gap-4 text-left pr-2">
                    <span className="shrink-0 text-xs font-mono font-bold text-[#0284C7] bg-[#0284C7]/10 rounded-lg px-2.5 py-1 mt-0.5 border border-[#0284C7]/20">
                      0{index + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white group-hover:text-[#0284C7] transition-colors leading-snug">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed pl-10 sm:pl-12 pr-2 pb-5 border-t border-neutral-100 dark:border-neutral-800/80 pt-3">
                  <p>{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

      </div>

      {/* Footer Component */}
      <FooterSection />
    </div>
  );
}
