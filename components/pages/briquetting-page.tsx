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
import { assetUrl, navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ChevronRight,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
  Layers,
  Leaf,
  Cog,
  Gauge,
  Thermometer,
  Sliders,
  ShieldCheck,
  Factory,
  Wind,
  Recycle,
  Package,
  Award,
  Wrench,
} from "lucide-react";

interface BriquettingPageProps {
  onBackToHome?: () => void;
}

const RAW_MATERIALS = [
  "Sawdust and wood waste",
  "Groundnut shells",
  "Rice husk",
  "Sugarcane bagasse",
  "Cotton stalks",
  "Mustard stalks",
  "Coconut husk and coir waste",
  "Soybean residues",
  "Coffee husk",
  "Other suitable agricultural and forestry waste",
];

const BRIQUETTING_MODELS = [
  {
    name: "Jumbo 90",
    tier: "High Production Model",
    capacity: "1,500",
    unit: "kg/hour",
    diameter: "90 mm",
    desc: "Designed for higher-volume biomass briquette production.",
    accent: "#008744",
    featured: true,
  },
  {
    name: "Supreme 70",
    tier: "Medium-Scale Model",
    capacity: "900",
    unit: "kg/hour",
    diameter: "70 mm",
    desc: "Designed for medium-scale biomass briquette production.",
    accent: "#F37021",
  },
  {
    name: "Super 60",
    tier: "Compact Production Model",
    capacity: "500",
    unit: "kg/hour",
    diameter: "60 mm",
    desc: "Designed for smaller production requirements and biomass waste utilisation.",
    accent: "#0284C7",
  },
];

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Raw Material Collection",
    desc: "Agricultural, forestry, or other suitable biomass waste is collected and prepared for processing.",
  },
  {
    step: "02",
    title: "Size Reduction",
    desc: "A shredder or hammer mill reduces larger materials into the required particle size.",
  },
  {
    step: "03",
    title: "Drying",
    desc: "If the raw material contains excess moisture, a biomass dryer reduces it to a suitable level for briquetting.",
  },
  {
    step: "04",
    title: "Material Feeding",
    desc: "Prepared biomass is transferred through a conveyor and feeding arrangement to the briquetting machine.",
  },
  {
    step: "05",
    title: "High-Pressure Compression",
    desc: "The machine compresses the biomass through a die using a ram-type pressing mechanism.",
  },
  {
    step: "06",
    title: "Briquette Formation",
    desc: "Pressure and frictional heat help the natural lignin in suitable biomass materials bind the particles together, allowing binderless briquette production.",
  },
  {
    step: "07",
    title: "Cooling and Collection",
    desc: "The formed briquettes pass through a cooling line before storage or further handling.",
    wide: true,
  },
];

const KEY_FEATURES = [
  {
    title: "Binderless Technology",
    desc: "Uses the natural binding properties of lignin in suitable biomass materials, reducing the need for external binders.",
    icon: Leaf,
    color: "#008744",
  },
  {
    title: "Ram-Type Pressing Mechanism",
    desc: "Compresses prepared biomass through a die to form solid briquettes.",
    icon: Cog,
    color: "#F37021",
  },
  {
    title: "Controlled Material Feeding",
    desc: "Feeding arrangements help maintain a consistent supply of material to the pressing system.",
    icon: Layers,
    color: "#0284C7",
  },
  {
    title: "Temperature Monitoring",
    desc: "Temperature sensors help monitor critical machine components.",
    icon: Thermometer,
    color: "#E31E24",
  },
  {
    title: "Automatic Feeding Control",
    desc: "Machine feeding can be controlled according to the main motor load, depending on the machine configuration.",
    icon: Gauge,
    color: "#008744",
  },
  {
    title: "Variable Feeding Speed",
    desc: "A variable-frequency drive (VFD) can be used to adjust screw conveyor feeding speed.",
    icon: Sliders,
    color: "#0284C7",
  },
  {
    title: "Industrial Construction",
    desc: "Designed for continuous biomass processing, subject to the operating and maintenance requirements of each model.",
    icon: ShieldCheck,
    color: "#F37021",
    wide: true,
  },
];

const SUPPORTING_EQUIPMENT = [
  {
    num: "01",
    name: "Biomass Shredder",
    desc: "Reduces larger biomass materials into smaller pieces.",
    icon: Wrench,
    accent: "#008744",
  },
  {
    num: "02",
    name: "Biomass Hammer Mill",
    desc: "Reduces particle size for further processing.",
    icon: Cog,
    accent: "#F37021",
  },
  {
    num: "03",
    name: "Biomass Dryer",
    desc: "Reduces excess moisture in prepared biomass.",
    icon: Wind,
    accent: "#0284C7",
  },
  {
    num: "04",
    name: "Belt Conveyor Loader",
    desc: "Transfers biomass between processing stages.",
    icon: Package,
    accent: "#E31E24",
  },
];

const APPLICATIONS = [
  "Industrial boilers",
  "Furnaces and heating systems",
  "Ceramic and manufacturing industries",
  "Textile processing units",
  "Food processing facilities",
  "Agro-processing industries",
  "Other thermal applications designed for solid biomass fuel",
];

const BENEFITS = [
  {
    num: "01",
    title: "Productive Use of Agricultural Waste",
    desc: "Converts suitable agricultural and forestry residues into a useful fuel product.",
  },
  {
    num: "02",
    title: "Easier Storage and Handling",
    desc: "Compressed briquettes are generally easier to store, transport, and handle than loose, low-density biomass.",
  },
  {
    num: "03",
    title: "Renewable Fuel Option",
    desc: "Biomass briquettes can provide a renewable solid-fuel option when produced from sustainably sourced biomass.",
  },
  {
    num: "04",
    title: "Reduced Waste Disposal",
    desc: "Helps industries and agricultural businesses make productive use of suitable biomass residues.",
  },
  {
    num: "05",
    title: "Industrial Fuel Applications",
    desc: "Provides a solid fuel that can be used in compatible boilers, furnaces, and thermal systems.",
  },
  {
    num: "06",
    title: "Support for Resource Efficiency",
    desc: "Encourages better utilisation of locally available biomass resources and supports waste-to-value initiatives.",
  },
];

const WHY_RADHE_POINTS = [
  "Experience in biomass energy and processing machinery.",
  "Multiple briquetting machine models.",
  "Supporting equipment for material preparation and handling.",
  "Solutions for different biomass feedstocks.",
  "Focus on waste utilisation and renewable fuel production.",
];

const BRIQUETTING_FAQS = [
  {
    question: "1. What is a biomass briquetting plant?",
    answer:
      "A biomass briquetting plant is a system that processes suitable agricultural and forestry residues into compact solid fuel briquettes through high-pressure compression.",
  },
  {
    question: "2. Which raw materials can be used for biomass briquetting?",
    answer:
      "Common materials include sawdust, groundnut shells, rice husk, sugarcane bagasse, cotton stalks, coconut waste, and other suitable agricultural and forestry residues. The material must meet the machine's size, moisture, and processing requirements.",
  },
  {
    question: "3. Does biomass briquetting require an external binder?",
    answer:
      "Radhe's ram-type briquetting process uses the natural binding properties of lignin in suitable biomass materials. This allows binderless briquette production when the feedstock and operating conditions are appropriate.",
  },
  {
    question: "4. What are the available Radhe briquetting plant models?",
    answer:
      "The main models are Jumbo 90, Supreme 70, and Super 60, designed for different production requirements.",
  },
  {
    question: "5. What is the production capacity of Radhe biomass briquetting machines?",
    answer:
      "Available product literature indicates approximate capacities of 1,500 kg/hour for Jumbo 90, 900 kg/hour for Supreme 70, and 500 kg/hour for Super 60. Actual production depends on the raw material and operating conditions.",
  },
  {
    question: "6. What supporting equipment is required for a biomass briquetting plant?",
    answer:
      "Depending on the raw material, a plant may require a biomass shredder, hammer mill, dryer, conveyor, and feeding system in addition to the briquetting machine.",
  },
];

export function BriquettingPage({ onBackToHome }: BriquettingPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Biomass Briquetting Machine & Bio-Coal Plant Manufacturer | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Convert agricultural and forestry waste into high-density binderless bio-coal briquettes with Radhe Engineering Co.'s Jumbo 90, Supreme 70, and Super 60 briquetting plants."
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
              Biomass Briquetting Technology
            </span>
          </div>
        </nav>

        {/* SECTION 1: HERO & OVERVIEW */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Convert Biomass Waste into Valuable, High-Density Fuel &middot; Radhe Engineering Co. (Est. 1995)
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Biomass Briquetting{" "}
                <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#F37021] bg-clip-text text-transparent">
                  Technology
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  Biomass briquetting is an effective way to convert agricultural residues, forestry waste, and other suitable biomass materials into compact solid fuel. Through a mechanical compaction process, loose biomass is compressed into uniform briquettes that are easier to handle, store, transport, and use in industrial heating applications.
                </p>
                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">Radhe Engineering Co.</strong>, part of Radhe Group of Energy, has been involved in biomass energy solutions since <strong className="text-neutral-950 dark:text-white font-semibold">1995</strong>. The company develops and manufactures biomass briquetting machinery designed to help industries utilise available waste materials and convert them into a useful energy resource.
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Its biomass briquetting plant range includes <strong className="text-neutral-900 dark:text-white">Jumbo 90</strong>, <strong className="text-neutral-900 dark:text-white">Supreme 70</strong>, and <strong className="text-neutral-900 dark:text-white">Super 60</strong> models.
                </p>
              </div>
            </div>

            {/* Right Technical Snapshot Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Bio-Coal Range
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#008744]">
                  <Layers className="h-3.5 w-3.5" /> Binderless
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-[15px] sm:text-lg font-black text-[#008744] leading-tight">
                    500–1,500
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    kg/hr Indicative Range
                  </div>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-[15px] sm:text-lg font-black text-[#F37021] leading-tight">
                    60 · 70 · 90 mm
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Briquette Diameters
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Natural Lignin Binderless Compaction</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" />
                  <span>Jumbo 90 · Supreme 70 · Super 60 Models</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Complete Preparation &amp; Conveying Line</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Request Briquetting Plant Quote</span>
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
        </header>

        {/* SECTION 2: WHAT IS BIOMASS BRIQUETTING & RAW MATERIALS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={assetUrl("/images/biomass-roots.jpg")}
                alt="High-density cylindrical biomass briquettes and bio-coal solid fuel"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-neutral-950/85 backdrop-blur-sm text-[11px] font-mono font-bold text-white border border-white/15">
                High-Density Bio-Coal Briquettes
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <SectionOverline>Feedstock to Solid Bio-Coal</SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                What Is Biomass Briquetting &amp; Raw Materials Used
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Biomass briquetting is a process in which loose biomass materials are compressed under high pressure to form dense, cylindrical fuel blocks called <strong className="text-neutral-950 dark:text-white">biomass briquettes or bio-coal</strong>. Agricultural and forestry residues that may otherwise be discarded or underutilised can be processed into briquettes as an alternative solid fuel.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Common Raw Materials Processed
              </h3>
              <div className="flex flex-wrap gap-2">
                {RAW_MATERIALS.map((mat) => (
                  <span
                    key={mat}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 border border-neutral-200/90 dark:border-neutral-800 shadow-2xs"
                  >
                    <Recycle className="h-3.5 w-3.5 text-[#008744] shrink-0" />
                    <span>{mat}</span>
                  </span>
                ))}
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed pt-1">
                The suitability of each material depends on moisture content, particle size, bulk density, ash content, and its ability to form stable briquettes.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: RADHE BIOMASS BRIQUETTING PLANT MODELS (JUMBO 90, SUPREME 70, SUPER 60) */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white border border-neutral-800 overflow-hidden space-y-8 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#008744]/20 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#F37021]/15 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <SectionOverline tone="light" theme="inverse">
              Biomass Briquetting Machine Range
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              Radhe Biomass Briquetting Plant Models
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Radhe Engineering Co. offers three main briquetting plant models for different production requirements:
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {BRIQUETTING_MODELS.map((model) => (
              <div
                key={model.name}
                className="group relative overflow-hidden p-6 sm:p-7 rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-5"
              >
                <span
                  className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: model.accent }}
                  aria-hidden="true"
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: `${model.accent}22`, color: model.accent }}
                    >
                      {model.tier}
                    </span>
                    <span className="text-xs font-mono font-bold text-neutral-400">
                      Ø {model.diameter}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      {model.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mt-1.5">
                      {model.desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                      <div className="text-lg sm:text-xl font-black tabular-nums" style={{ color: model.accent }}>
                        {model.capacity}
                      </div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                        {model.unit} (Indicative)
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                      <div className="text-lg sm:text-xl font-black text-white tabular-nums">
                        {model.diameter}
                      </div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                        Briquette Diameter
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-800 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={openContact}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <span>Get Model Specs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Authentic Radhe Machine Architecture Cutaway */}
          <div className="relative z-10 p-4 sm:p-6 rounded-2xl bg-white border border-neutral-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-neutral-100">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                Radhe Ram-Type Biomass Briquetting Press Architecture
              </span>
              <span className="text-[11px] font-mono font-semibold text-[#008744]">
                Screw Conveyor &middot; Ram Press &middot; Die Holder &middot; Control Panel
              </span>
            </div>
            <img
              src={assetUrl("/images/tech/briquetting.jpg")}
              alt="Radhe Engineering Co. ram-type biomass briquetting machine labeled component diagram"
              className="w-full h-auto max-h-[420px] object-contain mx-auto"
              loading="lazy"
            />
          </div>

          <p className="relative z-10 text-xs text-neutral-400 leading-relaxed">
            Note: Capacities are indicative figures from Radhe product literature. Actual output depends on the type, size, moisture, and bulk density of the raw material.
          </p>
        </section>

        {/* SECTION 4: HOW DOES THE BIOMASS BRIQUETTING PROCESS WORK? */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>7-Stage Mechanical Compaction</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How Does the Biomass Briquetting Process Work?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className={`p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2.5 hover:border-[#008744]/50 transition-colors ${
                  stage.wide ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <span className="inline-block text-xs font-mono font-bold text-[#008744] bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md">
                  STAGE {stage.step}
                </span>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: KEY FEATURES & SUPPORTING EQUIPMENT */}
        <section className="space-y-12">
          {/* 7 Key Features */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <SectionOverline>Machine Engineering</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Key Features of Radhe Biomass Briquetting Plants
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {KEY_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className={`group p-6 rounded-2xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#008744]/40 ${
                      feat.wide ? "sm:col-span-2 lg:col-span-3" : ""
                    }`}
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
          </div>

          {/* 4 Supporting Equipment */}
          <div className="p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-6">
            <div className="max-w-3xl space-y-2">
              <SectionOverline>Turnkey Line Integration</SectionOverline>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Supporting Equipment for a Complete Briquetting Plant
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                Radhe Engineering Co. also offers supporting machinery to prepare and transfer biomass before briquetting:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {SUPPORTING_EQUIPMENT.map((eq) => {
                const Icon = eq.icon;
                return (
                  <div
                    key={eq.name}
                    className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 space-y-3 shadow-xs hover:border-[#008744]/50 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${eq.accent}15`, color: eq.accent }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-neutral-400">{eq.num}</span>
                    </div>
                    <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                      {eq.name}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {eq.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: APPLICATIONS, BENEFITS & WHY CHOOSE RADHE ENGINEERING CO. */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Applications (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-5 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="space-y-2">
                  <SectionOverline>Industrial Heating Use</SectionOverline>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                    Applications of Biomass Briquettes
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                    Biomass briquettes can be used as solid fuel in suitable industrial and commercial heating systems, including:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {APPLICATIONS.map((app, idx) => (
                    <div
                      key={app}
                      className={`p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white ${
                        idx === APPLICATIONS.length - 1 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <Factory className="h-4 w-4 text-[#008744] shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed pt-3 border-t border-neutral-100 dark:border-neutral-800">
                The suitability of briquettes depends on their calorific value, ash characteristics, moisture, size, and the fuel-handling and combustion system.
              </p>
            </div>

            {/* Why Choose Radhe Engineering Co. (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-neutral-950 text-white border border-neutral-800 flex flex-col justify-between space-y-6 shadow-xl">
              <div className="space-y-4">
                <SectionOverline tone="light" theme="inverse">
                  Biomass Heritage Since 1995
                </SectionOverline>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                  Why Choose Radhe Engineering Co.?
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Radhe Engineering Co. has been working in biomass energy since 1995, with a focus on research and development, manufacturing, and marketing of renewable energy solutions.
                </p>
                <ul className="space-y-2.5 pt-1">
                  {WHY_RADHE_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center gap-2 text-xs text-neutral-400">
                <Award className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Over three decades of dedicated bio-coal engineering</span>
              </div>
            </div>
          </div>

          {/* 6 Benefits Grid */}
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
              Benefits of Biomass Briquetting
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {BENEFITS.map((b) => (
                <div
                  key={b.num}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-2 shadow-xs hover:border-[#008744]/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-neutral-950 dark:text-white">
                      {b.title}
                    </h3>
                    <span className="text-xs font-mono font-bold text-[#008744]">{b.num}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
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
              {BRIQUETTING_FAQS.map((faq, index) => (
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
              <SectionOverline>Start Your Bio-Coal Plant</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Establish Your Biomass Briquetting Operation with Radhe Engineering Co.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Looking to select between Jumbo 90, Supreme 70, and Super 60 or configure a complete biomass preparation line with shredder, hammer mill, dryer, and conveyor? Contact Radhe Group for model specifications and project consultation.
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
