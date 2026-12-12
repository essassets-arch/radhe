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
import { navigateToRoute as navigateCleanRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ChevronRight,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Layers,
  Magnet,
  Flame,
  Recycle,
  Cog,
  Factory,
  ShieldCheck,
  Award,
} from "lucide-react";

interface PyrolysisPageProps {
  onBackToHome?: () => void;
}

const PYROLYSIS_OUTPUTS = [
  {
    code: "01",
    title: "Pyrolysis Oil",
    desc: "A liquid hydrocarbon product that can be further processed or utilized in suitable industrial applications, subject to quality and regulatory requirements.",
    icon: Droplets,
    accent: "#F37021",
  },
  {
    code: "02",
    title: "Recovered Carbon Black (rCB)",
    desc: "A carbon-rich solid material recovered from waste tyre processing.",
    icon: Layers,
    accent: "#171717",
  },
  {
    code: "03",
    title: "Steel Wires / Metal Wires",
    desc: "Metal components separated from waste tyres during the recycling process.",
    icon: Magnet,
    accent: "#0284C7",
  },
  {
    code: "04",
    title: "Non-Condensable Gas",
    desc: "A combustible gas generated during pyrolysis, which can potentially be reused as a process heating fuel after appropriate treatment and safety controls.",
    icon: Flame,
    accent: "#008744",
  },
];

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Waste Feeding",
    desc: "Waste tyres or suitable waste plastics are prepared and introduced into the pyrolysis reactor through a controlled feeding system.",
  },
  {
    step: "02",
    title: "Controlled Heating",
    desc: "The reactor heats the material under controlled temperature and pressure conditions in the absence of oxygen.",
  },
  {
    step: "03",
    title: "Thermal Decomposition",
    desc: "The waste hydrocarbons break down into smaller hydrocarbon molecules, producing vapours and solid residues.",
  },
  {
    step: "04",
    title: "Vapour Condensation",
    desc: "The generated vapours pass through a condensation system, where condensable hydrocarbons are recovered as pyrolysis oil.",
  },
  {
    step: "05",
    title: "Gas Recovery",
    desc: "Non-condensable gases are separated and can be utilized as a supplementary heating source, subject to appropriate gas treatment and safety requirements.",
  },
  {
    step: "06",
    title: "Carbon and Metal Recovery",
    desc: "Solid carbon-rich residue and steel wires are collected and separated through suitable material-handling and recovery systems.",
  },
];

const DEVELOPMENT_MILESTONES = [
  {
    num: "01",
    capacity: "1 kg Lab Pilot",
    title: "1 kg Laboratory Pilot Reactor",
    desc: "Initial technology development began with a stationary 1 kg pilot-scale reactor. Multiple trials were conducted over approximately six months to evaluate different operating temperatures and product quality.",
  },
  {
    num: "02",
    capacity: "5 kg Batch",
    title: "5 kg Batch Reactor",
    desc: "A 5 kg batch reactor was developed with a continuous condensation arrangement to improve vapour recovery and product collection.",
  },
  {
    num: "03",
    capacity: "5 kg Stirred",
    title: "5 kg Stirred Batch Reactor",
    desc: "The system was further upgraded with a continuous stirring mechanism and condensation arrangements to improve material processing.",
  },
  {
    num: "04",
    capacity: "100 kg/hr",
    title: "100 kg/hr Vertical Stationary Reactor",
    desc: "Development of a vertical stationary reactor with indirect electric heating and continuous feeding capabilities.",
  },
  {
    num: "05",
    capacity: "100 kg/hr Stirred",
    title: "100 kg/hr Vertical Stirred Reactor",
    desc: "The vertical reactor was upgraded with a stirring arrangement and indirect electric heating for improved processing.",
  },
  {
    num: "06",
    capacity: "500 kg/hr",
    title: "500 kg/hr Continuous Rotary Reactor",
    desc: "A continuous rotary reactor was developed with catalyst-assisted processing, catalyst technology sourced from Sweden, and an oil-dipping, zero-air-entry feeding system.",
  },
  {
    num: "07",
    capacity: "750 kg/hr",
    title: "750 kg/hr Continuous Rotary Kiln",
    desc: "Further development introduced an oil-dipping catalyst-feeding arrangement and an improved carbon cooling system.",
  },
  {
    num: "08",
    capacity: "1,000 kg/hr",
    title: "1,000 kg/hr Continuous Kiln",
    desc: "The system was upgraded with carbon cooling and a zero-air-entry labyrinth feeding arrangement.",
  },
  {
    num: "09",
    capacity: "Automation",
    title: "Advanced Continuous Feeding System",
    desc: "The continuous feeding system was further upgraded with fully automated operations to improve process consistency and operational control.",
  },
  {
    num: "10",
    capacity: "Process Control",
    title: "Instrumentation and Level Sensor Upgrades",
    desc: "Instrumentation systems and specialized level sensors were incorporated to improve process monitoring and control.",
  },
  {
    num: "11",
    capacity: "Heat Transfer",
    title: "Improved Oil Condensation System",
    desc: "The condensation system was upgraded to improve heat-transfer performance and evaluate surface-area requirements for more effective oil recovery.",
  },
  {
    num: "12",
    capacity: "4,000 kg/hr · 2011",
    title: "4,000 kg/hr Commercial Plant – Bhilwara, 2011",
    desc: "A major milestone was achieved with the design and installation of a 4,000 kg/hr continuous pyrolysis plant at Bhilwara in 2011.",
    featured: true,
  },
];

const COMMERCIAL_UPGRADES = [
  {
    title: "Dry and Zero-Air Continuous Feeding",
    desc: "Improved feeding arrangements designed to minimize air entry into the reactor.",
  },
  {
    title: "Advanced Condensation Systems",
    desc: "Different condenser configurations were evaluated to improve condensation efficiency and simplify maintenance.",
  },
  {
    title: "Improved Heat Transfer",
    desc: "Enhancements to heating, cooling, and oil condensation systems.",
  },
  {
    title: "Extended Maintenance Intervals",
    desc: "Engineering improvements aimed at increasing equipment service life and reducing maintenance frequency.",
  },
  {
    title: "Advanced Instrumentation",
    desc: "Testing and implementation of different level sensors and pressure transmitters for safer and more stable operation.",
  },
  {
    title: "Magnetic Separation",
    desc: "Introduction of magnetic separation systems for carbon material processing.",
  },
  {
    title: "Improved Sealing Arrangements",
    desc: "Front and rear sealing systems designed to minimize gas leakage.",
  },
  {
    title: "Pneumatic Carbon Conveying",
    desc: "A pneumatic conveying arrangement developed to reduce carbon dust generation during material handling.",
  },
  {
    title: "Specialized Reactor Material",
    desc: "Selection of stainless steel and high-alloy materials containing chromium and nickel for demanding operating conditions.",
  },
];

const KEY_FEATURES = [
  "Continuous industrial processing technology.",
  "Controlled thermal decomposition in an oxygen-free environment.",
  "Advanced continuous feeding arrangements.",
  "Engineered reactor and sealing systems.",
  "Efficient vapour condensation and oil recovery arrangements.",
  "Non-condensable gas recovery.",
  "Carbon cooling and material-handling systems.",
  "Advanced instrumentation and process monitoring.",
  "Automated operation and control arrangements.",
  "Designed for waste tyre and suitable waste plastic recycling applications.",
];

const MAJOR_APPLICATIONS = [
  "Waste tyre recycling plants",
  "Waste plastic recycling facilities",
  "End-of-life tyre management",
  "Industrial waste management",
  "Hydrocarbon resource recovery",
  "Circular economy and waste-to-resource projects",
];

const WHY_RADHE_PILLARS = [
  "In-house R&D and technology development",
  "Continuous engineering improvements",
  "Industrial-scale plant design and installation",
  "Advanced feeding and condensation systems",
  "Process automation and instrumentation",
  "Equipment reliability and maintainability",
  "Resource recovery from waste hydrocarbons",
];

// Curated 5 essential FAQs as requested
const PYROLYSIS_FAQS = [
  {
    question: "1. What is waste tyre pyrolysis?",
    answer:
      "Waste tyre pyrolysis is a thermochemical recycling process in which discarded tyres are heated at controlled temperatures in the absence of oxygen. This breaks down the rubber and other hydrocarbon components into pyrolysis oil, recovered carbon-rich material, steel wires, and non-condensable gases.",
  },
  {
    question: "2. What are the main products obtained from waste tyre pyrolysis?",
    answer:
      "The main products obtained from waste tyre pyrolysis generally include pyrolysis oil, recovered carbon black (rCB), steel wires, and non-condensable combustible gas. The actual product yield and quality depend on the tyre composition and operating conditions.",
  },
  {
    question: "3. What types of waste plastic are suitable for pyrolysis?",
    answer:
      "Commonly processed plastic categories include polyethylene (PE) and polypropylene (PP). Other plastic types require careful evaluation because certain materials, particularly PVC-containing plastics, can release corrosive and hazardous compounds during thermal processing.",
  },
  {
    question: "4. What is the difference between batch and continuous pyrolysis plants?",
    answer:
      "A batch pyrolysis plant processes a defined quantity of material in individual batches, whereas a continuous pyrolysis plant is designed to feed and process material continuously. Continuous systems are generally suitable for larger industrial processing requirements and can reduce repeated manual loading and unloading operations.",
  },
  {
    question: "5. Can the gas generated during pyrolysis be reused?",
    answer:
      "Yes. Non-condensable gas generated during pyrolysis can potentially be recovered and used as a supplementary fuel for heating the reactor. Appropriate gas cleaning, pressure control, monitoring, and safety arrangements are essential.",
  },
];

export function PyrolysisPage({ onBackToHome }: PyrolysisPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Waste Tyre & Plastic Pyrolysis Plant Manufacturer | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Explore advanced waste tyre and plastic pyrolysis technology by Radhe Group. Recover pyrolysis oil, recovered carbon black, steel wires and combustible gas."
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
      navigateCleanRoute("home");
    }
  };

  const navigateToRoute = (target: string) => {
    navigateCleanRoute(target);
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
              Waste Tyre / Waste Plastic Pyrolysis
            </span>
          </div>
        </nav>

        {/* SECTION 1: HERO & OVERVIEW */}
        <header className="space-y-8">
          <SectionOverline>
            Circular Economy &middot; Advanced Pyrolysis Technology
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Waste Tyre / Waste Plastic Recycling –{" "}
                <span className="bg-gradient-to-r from-[#F37021] via-[#E31E24] to-[#008744] bg-clip-text text-transparent">
                  Pyrolysis Process
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Pyrolysis of Waste Hydrocarbons (WHC)
                  </strong>{" "}
                  is a thermochemical recycling process that converts waste materials containing hydrocarbons into valuable hydrocarbon-based products. Unlike conventional combustion, pyrolysis takes place in the absence of oxygen, preventing direct burning of the waste material.
                </p>
                <p>
                  During this process, waste tyres and suitable waste plastics are exposed to controlled high temperatures inside a specially designed reactor. The heat breaks down the complex hydrocarbon compounds into smaller molecules, which are recovered as valuable products through condensation and separation systems.
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  The objective of pyrolysis technology is to recover useful resources from waste tyres and plastics, reduce waste disposal requirements, and support a circular economy through resource recovery.
                </p>
              </div>
            </div>

            {/* Right Technical Snapshot Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Pyrolysis Snapshot
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#F37021]">
                  <Recycle className="h-3.5 w-3.5" /> WHC Recovery
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800">
                  <div className="text-lg sm:text-xl font-black text-[#F37021] leading-tight">
                    15+ Years
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 mt-0.5">
                    In-House R&amp;D
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800">
                  <div className="text-lg sm:text-xl font-black text-[#008744] leading-tight">
                    4,000 kg/hr
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 mt-0.5">
                    Commercial Milestone
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Oxygen-Free Thermochemical Recycling</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" />
                  <span>Continuous Zero-Air-Entry Feeding</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Oil, rCB, Steel &amp; Process Gas Recovery</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Discuss Recycling Project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href="tel:+919904999644"
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-[#008744] border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#008744]" />
                  <span>+91 99049 99644</span>
                </a>
              </div>
            </aside>
          </div>

          {/* 4 Valuable Recovered Outputs */}
          <div className="space-y-4 pt-2">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Depending on the feedstock composition and operating conditions, the pyrolysis process generally produces:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {PYROLYSIS_OUTPUTS.map((out) => {
                const Icon = out.icon;
                return (
                  <div
                    key={out.code}
                    className="group relative overflow-hidden p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#008744]/40 space-y-3"
                  >
                    <span
                      className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                      style={{ backgroundColor: out.accent }}
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between">
                      <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${out.accent}15`, color: out.accent }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-neutral-400">
                        OUTPUT {out.code}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors">
                      {out.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {out.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </header>

        {/* SECTION 2: HOW DOES THE PYROLYSIS PROCESS WORK? */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Process Architecture</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How Does the Waste Tyre / Waste Plastic Pyrolysis Process Work?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The pyrolysis process involves the controlled thermal decomposition of waste hydrocarbons in an oxygen-free environment. The recovered products can then be processed, stored, or supplied for suitable downstream applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2.5 hover:border-[#F37021]/50 transition-colors"
              >
                <span className="inline-block text-xs font-mono font-bold text-[#F37021] bg-orange-50 dark:bg-orange-950/50 px-2.5 py-1 rounded-md">
                  STAGE {stage.step}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Authentic Radhe Pyrolysis Process Flow Diagram */}
          <div className="p-4 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-neutral-100">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                Continuous Pyrolysis Process Schematic
              </span>
              <span className="text-[11px] font-mono font-semibold text-[#008744]">
                Green Process &middot; Resource Recovery Flow
              </span>
            </div>
            <div className="relative w-full overflow-hidden rounded-xl bg-white">
              <img
                src="/images/tech/pyrolysis.jpg"
                alt="Radhe Group continuous waste tyre and plastic pyrolysis process flow schematic"
                className="w-full h-auto max-h-[520px] object-contain mx-auto"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: DEVELOPMENT HISTORY & 12-MILESTONE JOURNEY */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2.5 max-w-3xl">
              <SectionOverline>15+ Years of Technology Development &amp; Continuous Innovation</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Development History of Waste Tyre Pyrolysis Technology
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                The development of Radhe Group's waste tyre pyrolysis technology began more than 15 years ago at its in-house Research and Development (R&amp;D) centre. Starting with a small 1 kg laboratory-scale pilot reactor, the system progressed through continuous experimentation and upgrades into large-capacity continuous pyrolysis plants designed for industrial applications.
              </p>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#008744] shrink-0">
              1 kg Pilot → 4,000 kg/hr Commercial
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {DEVELOPMENT_MILESTONES.map((m) => (
              <div
                key={m.num}
                className={`relative p-5 rounded-2xl border space-y-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  m.featured
                    ? "bg-gradient-to-br from-emerald-50 via-white to-orange-50/40 dark:from-emerald-950/40 dark:via-neutral-900 dark:to-neutral-900 border-[#008744]/50 shadow-sm"
                    : "bg-white dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      m.featured
                        ? "bg-[#008744] text-white"
                        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                    }`}
                  >
                    {m.capacity}
                  </span>
                  <span className="text-xs font-mono font-bold text-neutral-400">{m.num}</span>
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-neutral-950 dark:text-white leading-snug">
                  {m.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: CONTINUOUS TECHNOLOGY UPGRADATION & COMMERCIAL DEVELOPMENT */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white border border-neutral-800 overflow-hidden space-y-8 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#F37021]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#008744]/15 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-4xl space-y-3">
            <SectionOverline tone="orange" theme="inverse">
              7+ Years of Commercial Plant Refinement
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              Continuous Technology Upgradation and Commercial Development
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Following the installation of the 4,000 kg/hr continuous plant at Bhilwara, the system underwent approximately seven years of continuous operation, performance evaluation, and engineering improvements—transforming the technology into a mature commercial-scale solution for waste tyre and suitable waste plastic recycling applications in India and international markets.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {COMMERCIAL_UPGRADES.map((upg, idx) => (
              <div
                key={upg.title}
                className="p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-2 hover:border-[#008744]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <Cog className="h-4 w-4 text-[#F37021]" />
                  <span className="text-[10px] font-mono font-bold text-neutral-500">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {upg.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {upg.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: KEY FEATURES & APPLICATIONS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Key Features (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-5 shadow-xs">
            <div className="space-y-2">
              <SectionOverline>Engineering Strengths</SectionOverline>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Key Features of Radhe Group's Pyrolysis Technology
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {KEY_FEATURES.map((feature) => (
                <div
                  key={feature}
                  className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0 mt-0.5" />
                  <span className="leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Applications (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="space-y-2">
                <SectionOverline>Industrial Scope</SectionOverline>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-neutral-950 dark:text-white">
                  Applications of Waste Tyre and Waste Plastic Pyrolysis
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Pyrolysis technology supports resource recovery from different types of hydrocarbon-based waste materials:
                </p>
              </div>

              <ul className="space-y-2.5">
                {MAJOR_APPLICATIONS.map((app) => (
                  <li
                    key={app}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white"
                  >
                    <Factory className="h-4 w-4 text-[#F37021] shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                The suitability of each feedstock depends on its composition, contamination, moisture content, and compatibility with the reactor design.
              </p>
            </div>

            {/* Related Internal Links */}
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mr-1">
                Related:
              </span>
              <button
                type="button"
                onClick={() => navigateToRoute("#biomass-gasification")}
                className="text-xs font-semibold text-[#008744] hover:underline cursor-pointer"
              >
                Biomass / Coal Gasification
              </button>
              <span className="text-neutral-300">&middot;</span>
              <button
                type="button"
                onClick={() => navigateToRoute("#waste-heat-recovery")}
                className="text-xs font-semibold text-[#008744] hover:underline cursor-pointer"
              >
                Waste Heat Recovery
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 6: WHY CHOOSE RADHE GROUP FOR PYROLYSIS TECHNOLOGY? */}
        <section className="p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Engineering Provenance</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Why Choose Radhe Group for Pyrolysis Technology?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Radhe Group's pyrolysis technology has evolved through years of in-house research, pilot-scale testing, commercial plant operation, and continuous engineering improvements. From an initial 1 kg laboratory reactor to the development of a 4,000 kg/hr continuous commercial plant, our journey reflects a focus on practical industrial performance and process optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {WHY_RADHE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar}
                className="p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 flex items-start gap-3 shadow-xs hover:border-[#008744]/50 transition-colors"
              >
                <div className="h-7 w-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0">
                  {idx % 2 === 0 ? <ShieldCheck className="h-4 w-4" /> : <Award className="h-4 w-4" />}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white leading-snug">
                  {pillar}
                </span>
              </div>
            ))}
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
              {PYROLYSIS_FAQS.map((faq, index) => (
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
              <SectionOverline>Circular Waste Recovery</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Start Your Waste Recycling Project with Radhe Group
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Transform waste tyres and suitable waste plastics into valuable recovered resources with advanced pyrolysis technology. With extensive R&amp;D experience, continuous technology development, and commercial-scale engineering expertise, Radhe Group offers industrial pyrolysis solutions focused on efficient waste processing and resource recovery. Contact Radhe Group today to discuss your waste tyre or waste plastic recycling project.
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
                href="tel:+919904999644"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:text-[#008744] transition-colors py-2.5 px-4 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
              >
                <Phone className="h-3.5 w-3.5 text-[#008744]" />
                <span>+91 99049 99644</span>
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
