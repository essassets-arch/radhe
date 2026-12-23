"use client";

import { useEffect } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionOverline } from "@/components/ui/section-overline";
import { navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ChevronRight,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
  Zap,
  Flame,
  Cpu,
  Filter,
  Sliders,
  Recycle,
  Layers,
  Factory,
  ShieldAlert,
  Gauge,
} from "lucide-react";

interface PowerGenerationPageProps {
  onBackToHome?: () => void;
}

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Step 1: Fuel Feeding",
    desc: "Suitable carbon-rich fuels, such as biomass, coal, and RDF, are fed into the gasification system. Fuel preparation and operating conditions depend on the selected feedstock and plant design.",
  },
  {
    step: "02",
    title: "Step 2: Gasification",
    desc: "Inside the gasifier, the fuel undergoes controlled thermochemical conversion under limited oxygen conditions, producing combustible producer gas.",
  },
  {
    step: "03",
    title: "Step 3: Gas Cooling and Cleaning",
    desc: "The raw producer gas passes through a series of cooling, filtration, and gas-cleaning equipment. This process reduces unwanted particles, tar, moisture, and other contaminants to meet the engine manufacturer's fuel-quality requirements.",
  },
  {
    step: "04",
    title: "Step 4: Gas Supply to the Engine",
    desc: "After the required gas-quality checks, the cleaned producer gas is supplied to a specially designed gas engine. The engine converts the fuel's energy into mechanical power.",
  },
  {
    step: "05",
    title: "Step 5: Electricity Generation",
    desc: "The engine drives an electrical generator, which converts mechanical power into electricity for industrial or other suitable applications.",
    wide: true,
  },
];

const GENERATOR_CAPACITIES = [
  {
    value: "250",
    unit: "kW",
    label: "Generator set",
    tier: "Compact Industrial",
    accent: "#008744",
    note: "Configured for agro-processing units and decentralized industrial captive loads.",
  },
  {
    value: "500",
    unit: "kW",
    label: "Generator set",
    tier: "Mid-Scale Captive",
    accent: "#0284C7",
    note: "Engineered for continuous manufacturing plants with steady biomass or solid-fuel supply.",
  },
  {
    value: "1",
    unit: "MW",
    label: "Generator set",
    tier: "Utility-Grade Industrial",
    accent: "#F37021",
    note: "High-capacity gasification-to-engine power plant configuration for heavy industrial demand.",
  },
];

const KEY_FEATURES = [
  {
    title: "Gasification-Based Power Generation",
    desc: "Converts suitable solid fuels into producer gas for electricity generation.",
    icon: Flame,
    color: "#008744",
  },
  {
    title: "Specially Designed Gas Engines",
    desc: "Engine-generator sets configured to operate on producer gas.",
    icon: Cpu,
    color: "#0284C7",
  },
  {
    title: "Multi-Stage Gas Cleaning",
    desc: "Filtration and gas-conditioning equipment helps achieve the required engine-inlet gas quality.",
    icon: Filter,
    color: "#F37021",
  },
  {
    title: "Multiple Capacity Options",
    desc: "Solutions available in 250 kW, 500 kW, and 1 MW configurations.",
    icon: Sliders,
    color: "#0284C7",
  },
  {
    title: "Fuel Flexibility",
    desc: "Can be designed for suitable biomass, coal, and RDF feedstocks, subject to fuel specifications.",
    icon: Recycle,
    color: "#008744",
  },
  {
    title: "Integrated System",
    desc: "Gasification, gas cleaning, engine operation, and electricity generation are designed to work together.",
    icon: Layers,
    color: "#E31E24",
  },
];

const APPLICATIONS = [
  "Biomass processing industries",
  "Manufacturing and industrial facilities",
  "Agro-processing units",
  "Facilities with suitable biomass or solid-fuel availability",
  "Industrial captive power generation",
  "Projects seeking to utilise suitable waste-derived fuels",
];

const BENEFITS = [
  {
    num: "01",
    title: "Utilisation of Biomass and Other Solid Fuels",
    desc: "Provides a route to convert suitable carbon-rich feedstocks into electricity.",
  },
  {
    num: "02",
    title: "Captive Electricity Generation",
    desc: "Can support on-site electricity requirements, depending on plant capacity and operating conditions.",
  },
  {
    num: "03",
    title: "Productive Use of Available Fuel Resources",
    desc: "Enables industries to explore the use of locally available biomass and other suitable fuels.",
  },
  {
    num: "04",
    title: "Integrated Energy Solution",
    desc: "Combines fuel conversion, gas cleaning, and engine-based power generation in one coordinated system.",
  },
  {
    num: "05",
    title: "Flexible Capacity Selection",
    desc: "Multiple generator capacities allow project configurations to be evaluated according to electricity demand.",
  },
];

const TECHNICAL_CONSIDERATIONS = [
  "Feedstock moisture, size, ash content, and consistency",
  "Producer gas composition and calorific value",
  "Tar, dust, moisture, and particulate removal",
  "Engine-specific gas-quality requirements",
  "Gas-pressure and temperature control",
  "Electrical synchronisation and protection systems",
  "Safe gas handling, carbon monoxide detection, ventilation, and emergency shutdown",
];

const POWER_FAQS = [
  {
    question: "1. What is gasification-based power generation?",
    answer:
      "It is a process in which carbon-rich fuels such as biomass, coal, or RDF are converted into producer gas, which is then used in a specially designed gas engine connected to an electrical generator.",
  },
  {
    question: "2. Can producer gas be used in a DG set?",
    answer:
      "Yes. Producer gas can be used in specially designed or suitably configured gas engine-generator sets, provided the gas meets the engine manufacturer's quality specifications.",
  },
  {
    question: "3. What generator capacities does Radhe Group offer?",
    answer:
      "Radhe Group offers gasification-based power generation solutions in 250 kW, 500 kW, and 1 MW capacities.",
  },
  {
    question: "4. Why is gas cleaning necessary before supplying gas to the engine?",
    answer:
      "Raw producer gas may contain tar, dust, moisture, and other contaminants. Gas cleaning helps protect the engine, supports reliable operation, and ensures that the gas meets the required engine-inlet specifications.",
  },
  {
    question: "5. Which fuels can be used for gasification-based power generation?",
    answer:
      "Suitable biomass, coal, and Refuse-Derived Fuel (RDF) can be considered. The actual fuel selection depends on its characteristics and the gasifier and engine system design.",
  },
];

export function PowerGenerationPage({ onBackToHome }: PowerGenerationPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Gasification-Based Power Generation Plant | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Explore Radhe Group's gasification-based power generation solutions. Convert suitable biomass, coal, and RDF into electricity using cleaned producer gas and specially designed engine-generator sets."
    );
  }, []);

  const openContact = () => {
    openContactModal();
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBackToHome) {
      onBackToHome();
    } else {
      navigateToRoute("home");
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#070908] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      {/* Main Container */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-6 sm:py-10 space-y-16 sm:space-y-22 md:space-y-24">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 border-b border-neutral-200 dark:border-neutral-800"
        >
          <button
            type="button"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#008744]" />
            <span>Back to Home</span>
          </button>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>
              Home
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>
              Green Technologies
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-semibold">
              Power Generation (Gasification to Engine)
            </span>
          </div>
        </nav>

        {/* SECTION 1: HERO & OVERVIEW */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Clean Electricity &middot; Overview of Power Generation Through Gasification
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Power Generation Technology –{" "}
                <span className="bg-gradient-to-r from-[#0284C7] via-[#059669] to-[#008744] bg-clip-text text-transparent">
                  Gasification to Engine
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  Gasification is an advanced thermochemical process that converts carbon-rich materials such as{" "}
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    coal, biomass, and Refuse-Derived Fuel (RDF)
                  </strong>{" "}
                  into a combustible gas known as producer gas or syngas.
                </p>
                <p>
                  Traditionally, producer gas has been used in industrial thermal applications. With advancements in gas cleaning, filtration, and engine technology, it can also be used as a fuel for electricity generation.
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Radhe Group offers gasification-based power generation solutions that convert biomass and other suitable carbonaceous fuels into electricity through specially designed producer gas engine-generator sets.
                </p>
              </div>
            </div>

            {/* Right Technical Snapshot Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Power Snapshot
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#0284C7]">
                  <Zap className="h-3.5 w-3.5" /> Gas to Engine
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-[15px] sm:text-lg font-black text-[#0284C7] leading-tight">
                    250 kW – 1 MW
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Generator Capacities
                  </div>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-[15px] sm:text-lg font-black text-[#008744] leading-tight">
                    5-Stage
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Integrated Conversion
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Biomass, Coal &amp; RDF Feedstock Capability</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Multi-Stage Cooling, Filtration &amp; Cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" />
                  <span>Producer Gas Engine-Generator Sets</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Request Power Plant Proposal</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href="tel:+919227874005"
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-[#008744] border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#008744]" />
                  <span>+91 92278 74005</span>
                </a>
              </div>
            </aside>
          </div>
        </header>

        {/* SECTION 2: AVAILABLE GENERATOR CAPACITIES (250 kW, 500 kW, 1 MW) */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white border border-neutral-800 overflow-hidden space-y-8 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#0284C7]/20 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#008744]/15 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <SectionOverline tone="light" theme="inverse">
              Available Generator Capacities
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              Radhe Group's Gasification Power Generation Solutions
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Radhe Group offers producer gas-based engine-generator solutions in three core capacity configurations:
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {GENERATOR_CAPACITIES.map((cap) => (
              <div
                key={`${cap.value}-${cap.unit}`}
                className="group relative overflow-hidden p-6 sm:p-7 rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 hover:-translate-y-1 space-y-4"
              >
                <span
                  className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: cap.accent }}
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: `${cap.accent}22`, color: cap.accent }}
                  >
                    {cap.tier}
                  </span>
                  <Zap className="h-4.5 w-4.5" style={{ color: cap.accent }} />
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black tracking-tight text-white tabular-nums">
                    {cap.value}
                  </span>
                  <span className="text-xl sm:text-2xl font-extrabold" style={{ color: cap.accent }}>
                    {cap.unit}
                  </span>
                </div>

                <div className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                  {cap.label}
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed pt-2 border-t border-neutral-800">
                  {cap.note}
                </p>
              </div>
            ))}
          </div>

          <p className="relative z-10 text-xs sm:text-sm text-neutral-400">
            Final capacity and configuration depend on fuel characteristics, gas quality, site conditions, and project requirements.
          </p>
        </section>

        {/* SECTION 3: HOW DOES GASIFICATION-BASED POWER GENERATION WORK? */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>5-Stage Power Architecture</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How Does Gasification-Based Power Generation Work?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The system converts solid fuel into combustible gas, cleans the gas, and supplies it to a specially designed engine connected to an electrical generator.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className={`p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2.5 hover:border-[#0284C7]/50 transition-colors ${
                  item.wide ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <span className="inline-block text-xs font-mono font-bold text-[#0284C7] bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-md">
                  STAGE {item.step}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: KEY FEATURES */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>System Highlights</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Key Features
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {KEY_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group p-6 rounded-2xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#008744]/40"
                >
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${feat.color}15`, color: feat.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: APPLICATIONS & BENEFITS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Applications (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-5">
            <div className="space-y-2">
              <SectionOverline>Target Sectors</SectionOverline>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Applications
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                Gasification-based power generation can be considered for:
              </p>
            </div>

            <ul className="space-y-2.5">
              {APPLICATIONS.map((app) => (
                <li
                  key={app}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white"
                >
                  <Factory className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-5 shadow-xs">
            <div className="space-y-2">
              <SectionOverline>Strategic Value</SectionOverline>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Benefits of Gasification-Based Power Generation
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BENEFITS.map((b, idx) => (
                <div
                  key={b.num}
                  className={`p-4 sm:p-5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 space-y-1.5 ${
                    idx === BENEFITS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-neutral-950 dark:text-white">
                      {b.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-[#008744]">
                      {b.num}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: IMPORTANT TECHNICAL CONSIDERATIONS & SAFETY */}
        <section className="p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/40 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Engineering &amp; Safety Scope</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Important Technical Considerations
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Successful producer gas-based power generation depends on more than the gasifier and engine capacity. The complete system must be designed around:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {TECHNICAL_CONSIDERATIONS.map((item, idx) => (
              <div
                key={item}
                className={`p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 flex items-start gap-3 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 ${
                  idx === TECHNICAL_CONSIDERATIONS.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <Gauge className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span className="font-medium leading-snug">{item}</span>
              </div>
            ))}
          </div>

          {/* CO Safety Callout */}
          <div className="p-4 sm:p-5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/90 dark:border-amber-900/60 flex items-start gap-3 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
            <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-neutral-950 dark:text-white">Safety Requirement:</strong> Producer gas contains carbon monoxide, which is highly toxic. Appropriate gas-tight equipment, leak detection, monitoring, ventilation, and safety procedures are essential.
            </p>
          </div>
        </section>

        {/* SECTION 7: FREQUENTLY ASKED QUESTIONS (5 QUESTIONS) */}
        <section id="faq" className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <SectionOverline>Common Questions</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/40 px-5 sm:px-8">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="divide-y divide-neutral-200 dark:divide-neutral-800"
            >
              {POWER_FAQS.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`} className="border-none py-1">
                  <AccordionTrigger className="text-left py-4 text-sm sm:text-base font-semibold text-neutral-900 dark:text-white hover:text-[#008744] hover:no-underline cursor-pointer">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* SECTION 8: BOTTOM CTA */}
        <section className="pb-4">
          <div className="relative p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 overflow-hidden space-y-6">
            <div className="space-y-3 max-w-3xl">
              <SectionOverline>Captive Clean Electricity</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Plan Your Gasification Power Generation Project with Radhe Group
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Evaluating a 250 kW, 500 kW, or 1 MW producer gas power generation plant? Share your feedstock availability, electricity demand, and site operating schedule with Radhe Group's engineering team for a project-specific configuration and feasibility review.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={openContact}
                className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Contact Our Engineering Team</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="tel:+919227874005"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:text-[#008744] transition-colors py-2.5 px-4 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
              >
                <Phone className="h-3.5 w-3.5 text-[#008744]" />
                <span>+91 92278 74005</span>
              </a>
              <a
                href="mailto:info@radhegroup.com"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:text-[#008744] transition-colors py-2.5 px-4 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
              >
                <Mail className="h-3.5 w-3.5 text-[#F37021]" />
                <span>info@radhegroup.com</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Global Footer */}
      <FooterSection />
    </div>
  );
}
