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
  Thermometer, 
  Factory, 
  Flame, 
  ShieldAlert, 
  Info, 
  HelpCircle, 
  Cpu, 
  Wind, 
  Droplets, 
  Activity, 
  Recycle, 
  Layers 
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface WasteHeatRecoveryPageProps {
  onBackToHome?: () => void;
}

const heatRecoveryFaqs = [
  {
    question: "What is waste heat recovery?",
    answer:
      "Waste heat recovery captures heat from an industrial process that would otherwise be lost and reuses it for a suitable heating or energy duty.",
  },
  {
    question: "What is a waste heat recovery system?",
    answer:
      "It is equipment and controls designed to transfer usable heat from a waste-heat source to an application such as air preheating, liquid heating or steam generation.",
  },
  {
    question: "How do heat pipe heat exchangers work?",
    answer:
      "A working fluid inside each heat pipe absorbs heat at the hot end and releases it at the cooler end, transferring energy between process streams when properly designed for the application.",
  },
  {
    question: "What is waste-to-energy technology?",
    answer:
      "Waste-to-energy technology converts suitable waste materials into useful energy, such as heat, gas or electricity, depending on the selected process.",
  },
  {
    question: "What is waste gasification?",
    answer:
      "Waste gasification converts suitable carbon-containing waste into a gas mixture through controlled thermochemical reactions. Feedstock preparation, gas cleaning and emissions management may be required.",
  },
  {
    question: "What is MSW gasification?",
    answer:
      "MSW gasification is the gasification of municipal solid waste. Its feasibility depends on waste composition, preparation, contaminants, emissions controls and residue management.",
  },
  {
    question: "Can every type of industrial waste be converted into energy?",
    answer:
      "No. Suitability depends on the material composition, moisture, contaminants, heating value, applicable regulations and the capabilities of the selected technology.",
  },
  {
    question: "Can waste heat recovery reduce operating costs?",
    answer:
      "It can reduce energy use when recovered heat replaces energy that would otherwise need to be supplied. Savings depend on site conditions, equipment costs, energy prices and operating hours.",
  },
];

const benefits = [
  "Uses a portion of heat that would otherwise be discharged from the process.",
  "Can reduce the demand for purchased fuel or other energy inputs where recovered heat displaces existing energy use.",
  "Can improve overall process energy utilisation when integrated correctly.",
  "Can support operational energy-efficiency and emissions-reduction objectives; actual results depend on the site and energy source.",
  "Can be configured around the temperature, flow and contamination characteristics of a specific exhaust stream.",
];

const assessmentSteps = [
  {
    step: "01",
    title: "Stream Characterisation",
    desc: "Identify the source, temperature, flow rate and operating schedule of the exhaust or waste stream.",
  },
  {
    step: "02",
    title: "Feedstock Analysis",
    desc: "For waste conversion, characterise feedstock composition, moisture, heating value and variability.",
  },
  {
    step: "03",
    title: "Output Definition",
    desc: "Define the required output, such as preheated air, heated liquid, steam, fuel gas or electricity.",
  },
  {
    step: "04",
    title: "Contaminant Assessment",
    desc: "Assess contaminants, corrosion, fouling, emissions treatment and residue disposal requirements.",
  },
  {
    step: "05",
    title: "Plant & Space Integration",
    desc: "Check space, utilities, controls, maintenance access and integration with existing equipment.",
  },
  {
    step: "06",
    title: "Financial & Payback Modeling",
    desc: "Compare capital cost, operating cost, energy displacement and expected payback using site-specific data.",
  },
];

export function WasteHeatRecoveryPage({ onBackToHome }: WasteHeatRecoveryPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (typeof window !== "undefined") {
      const lenis = (window as unknown as { lenis?: { scrollTo: (target: number, opts?: unknown) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
    }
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
    <div id="waste-heat-recovery" className="w-full min-h-screen bg-white dark:bg-[#0A0D0B] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      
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
            <span className="text-neutral-900 dark:text-white font-medium">Waste Heat Recovery</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline tone="orange">
            Thermal Efficiency & Heat Recovery &middot; Radhe Group of Energy
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Industrial Waste Heat Recovery and Waste-to-Energy Solutions
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                Industrial operations often release valuable heat through exhaust gases and process streams. When this energy is not recovered, it can represent a missed opportunity to improve thermal efficiency and reduce fuel consumption. Radhe Group provides solutions for industrial waste heat recovery, helping businesses assess how unused heat can be captured and reused in suitable processes.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
                Alongside waste heat recovery, waste-to-energy and waste conversion technologies can help turn suitable waste materials into useful energy carriers. The right approach depends on the waste or exhaust stream, its composition and temperature, the required output, site conditions, and environmental requirements.
              </p>
            </div>

            {/* Technical Consultation Card */}
            <div className="lg:col-span-4 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4 shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F37021]">
                <Cpu className="h-4 w-4" />
                <span>Thermal Audit & Sizing</span>
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                Waste Heat Recovery Assessment
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe thermodynamic specialists to evaluate exhaust flow rates, flue-gas temperatures, fouling characteristics, and heat exchanger integration.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#F37021] via-[#E31E24] to-[#008744] text-white shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer text-center"
                >
                  Discuss Heat Recovery Project
                </button>
                <a
                  href="tel:+912812924294"
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F37021]" />
                  <span>+91 281 2924294</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 2: WHAT IS INDUSTRIAL WASTE HEAT RECOVERY? */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F37021]">
              Thermodynamic Principles
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              What Is Industrial Waste Heat Recovery?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                Waste heat recovery is the process of capturing heat that would otherwise leave an industrial process unused and transferring it for a useful purpose. Depending on the application, recovered heat may be used to preheat combustion air, warm process fluids, support water heating, or contribute to steam generation. The objective is to make better use of energy already present in the process and reduce avoidable heat losses.
              </p>
              <p>
                Radhe Group supports the evaluation of complex waste heat recovery applications for industrial users seeking to manage operating costs and improve energy efficiency. Actual savings depend on the available heat, operating hours, process integration, equipment selection, maintenance, and site-specific conditions.
              </p>
            </div>

            {/* Heat Uses Summary Box */}
            <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-[#F37021] font-bold text-xs uppercase tracking-wider">
                <Flame className="h-4 w-4 shrink-0" />
                <span>Primary Thermal Re-Use Duties</span>
              </div>
              <ul className="space-y-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 pt-1">
                <li className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700">
                  <Wind className="h-3.5 w-3.5 text-[#F37021]" />
                  <span>Combustion Air Preheating (Kilns & Boilers)</span>
                </li>
                <li className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700">
                  <Droplets className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>Boiler Feedwater & Process Liquid Heating</span>
                </li>
                <li className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700">
                  <Activity className="h-3.5 w-3.5 text-[#008744]" />
                  <span>Low & Medium Pressure Steam Generation</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: HEAT PIPE HEAT EXCHANGERS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F37021]">
              Superconducting Thermal Physics
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Heat Pipe Heat Exchangers for Waste Heat Recovery
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                Heat pipe heat exchangers are one technology used to transfer heat from hot exhaust streams to another medium. Individual heat pipes contain a working fluid that absorbs heat at the hot end, moves it through the pipe, and releases it at the cooler end. This phase-change process can transfer heat efficiently when the equipment is correctly designed for the operating conditions.
              </p>
              <p>
                Heat pipe heat exchangers can be considered for applications where exhaust temperature, dust loading, corrosive compounds, available space, and process requirements make conventional heat exchanger designs challenging. The exchanger must be engineered for the actual gas composition, temperature range, pressure, fouling characteristics and required duty.
              </p>
            </div>

            {/* Performance Advisory Box */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-3">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                <Info className="h-4 w-4 shrink-0" />
                <span>Supplier Specification & Design Verification</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Legacy Radhe website content describes heat recovery across a broad temperature range and use in aggressive or particulate-laden exhaust environments. Specific temperature limits and performance comparisons must be verified against the current supplier specifications and the proposed system design before being stated as guaranteed capabilities.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: WASTE HEAT RECOVERY SYSTEM APPLICATIONS */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              System Configurations
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Waste Heat Recovery System Applications
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl leading-relaxed">
              Thermal exchange circuits can be engineered across three primary transfer mediums based on factory needs:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* H3 Gas-to-Air */}
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30 space-y-3.5 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-[#F37021]/10 text-[#F37021] flex items-center justify-center">
                <Wind className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                Gas-to-Air Heat Recovery
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A gas-to-air heat recovery system transfers heat from a hot gas stream to incoming air. Depending on the process, the warmed air may be used for combustion-air preheating, drying or other compatible heating duties. This can reduce the additional energy needed to reach the target process temperature.
              </p>
            </div>

            {/* H3 Gas-to-Liquid */}
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30 space-y-3.5 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center">
                <Droplets className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                Gas-to-Liquid Heat Recovery
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A gas-to-liquid heat recovery system transfers energy from exhaust gas to a liquid such as water or another suitable process fluid. The recovered heat may support process-water heating, feedwater preheating or other applications where the temperature and fluid requirements are compatible.
              </p>
            </div>

            {/* H3 Steam Generation */}
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30 space-y-3.5 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-[#008744]/10 text-[#008744] flex items-center justify-center">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                Waste Heat Recovery for Steam Generation
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Where exhaust conditions and heat demand are suitable, recovered thermal energy can be used to generate steam through an appropriately designed steam-generation system. Feasibility depends on exhaust temperature and flow, required steam pressure and quantity, operating hours, and integration with the existing plant.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: WASTE-TO-ENERGY AND WASTE CONVERSION TECHNOLOGY */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Resource Recovery
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Waste-to-Energy and Waste Conversion Technology
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            <p>
              Waste-to-energy technology refers to processes that recover usable energy from suitable waste materials. Depending on the feedstock and technology, energy may be recovered as heat, combustible gas, liquid fuel or electricity. Waste conversion technology can be considered where a consistent and suitable waste stream is available and the project can meet technical, environmental and regulatory requirements.
            </p>
            <p>
              Waste-to-energy solutions are not one universal process. The correct system depends on waste composition, moisture, heating value, contamination, required energy output, emissions control, residue management and local regulations. A technical assessment should confirm whether a specific waste stream is appropriate for the intended conversion route.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 6: WASTE GASIFICATION AND WASTE GASIFIER SYSTEMS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F37021]">
              Thermochemical Conversion
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Waste Gasification and Waste Gasifier Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                Waste gasification is a thermochemical process that converts suitable carbon-containing materials into a gas mixture under controlled conditions. Depending on the feedstock and system design, the gas may be used for selected thermal applications or, with suitable gas conditioning and compatible equipment, for other energy uses. A waste gasifier is the core unit in a gasification-based system, but the overall plant may also require feedstock preparation, gas cooling and cleaning, gas handling, emissions controls and residue management.
              </p>
            </div>

            {/* MSW Gasification Advisory Callout */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-3">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>Municipal & Industrial Feedstock Advisory</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Municipal solid waste gasification, often described as MSW gasification or municipal waste gasification, requires careful consideration of waste variability, moisture, inerts, chlorine-containing materials, contaminants, emissions and residue handling. Industrial waste gasification likewise depends on the exact waste stream and its permitted treatment route. These technologies should only be presented as available Radhe offerings where the company has a verified solution for the relevant feedstock and application.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 7: ENERGY RECOVERY FROM WASTE FOR INDUSTRIAL USERS */}
        <section className="space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Resource Strategy
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Energy Recovery from Waste for Industrial Users
            </h2>
          </div>
          <div className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            <p>
              Energy recovery from waste can be part of a wider resource-efficiency strategy when waste materials are suitable for a controlled recovery process. Potential project objectives may include recovering useful heat, producing a usable fuel gas, or generating electricity. Waste fuel technology and waste recycling technology serve different purposes, so project planning should establish whether the priority is material recovery, energy recovery, or a combination of both.
            </p>
            <p>
              A feasibility assessment should consider feedstock availability, energy demand, conversion efficiency, parasitic power consumption, emissions treatment, by-products, plant availability, maintenance and the full project economics. No single technology is suitable for every waste stream.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 8: BENEFITS OF A WELL-DESIGNED WASTE HEAT RECOVERY PLANT */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Operational Advantages
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Benefits of a Well-Designed Waste Heat Recovery Plant
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3.5"
              >
                <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 9: HOW TO ASSESS THE RIGHT SOLUTION */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F37021]">
              Engineering Evaluation
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              How to Assess the Right Waste Heat Recovery or Waste-to-Energy Solution
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl leading-relaxed">
              Step-by-step technical methodology to evaluate feasibility and plant design:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {assessmentSteps.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0B0E0C] space-y-2.5 shadow-xs"
              >
                <div className="font-mono text-xs font-bold text-[#F37021] bg-[#F37021]/10 px-2.5 py-1 rounded-md inline-block">
                  STEP {step.step}
                </div>
                <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 10: DISCUSS YOUR ENERGY RECOVERY PROJECT */}
        <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-amber-950 via-[#4A1D05] to-[#2E1002] text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <SectionOverline tone="orange" theme="inverse">
            Thermal Efficiency Consultation
          </SectionOverline>

          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white">
              Discuss Your Industrial Energy Recovery Project with Radhe Group
            </h2>
            <p className="text-sm sm:text-base text-amber-100/90 leading-relaxed">
              Every industrial site has different energy losses, process conditions and operating priorities. Share details of your exhaust stream or waste feedstock, current process, energy demand, operating hours and desired output. Radhe Group can discuss the information needed to evaluate a suitable waste heat recovery approach or, where applicable, a waste-to-energy or gasification project.
            </p>
            <p className="text-xs sm:text-sm text-amber-200 font-semibold pt-1">
              Contact Radhe Group to discuss industrial waste heat recovery, heat pipe heat exchangers and your process energy requirements.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
            <button
              type="button"
              onClick={openContact}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-white text-amber-950 hover:bg-amber-50 active:scale-95 transition-all shadow-lg cursor-pointer"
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

        {/* SECTION 11: FAQS */}
        <section id="heat-recovery-faqs" className="space-y-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F37021]">
            <HelpCircle className="h-4 w-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Answers to Common Technical Questions
          </h2>

          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3.5">
            {heatRecoveryFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#0B0E0C] shadow-xs px-5 sm:px-6 transition-all hover:border-neutral-300 dark:hover:border-neutral-700 overflow-hidden"
              >
                <AccordionTrigger className="py-4 sm:py-5 hover:no-underline group">
                  <div className="flex items-start gap-3 sm:gap-4 text-left pr-2">
                    <span className="shrink-0 text-xs font-mono font-bold text-[#F37021] bg-[#F37021]/10 rounded-lg px-2.5 py-1 mt-0.5 border border-[#F37021]/20">
                      0{index + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white group-hover:text-[#F37021] transition-colors leading-snug">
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
