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
  Wind,
  Flame,
  Layers,
  Zap,
  Waves,
  Gauge,
  ShieldCheck,
  Sparkles,
  RotateCw,
} from "lucide-react";

interface DryingPageProps {
  onBackToHome?: () => void;
}

const DRYING_OBJECTIVES = [
  "High thermal and energy efficiency.",
  "Consistent and uniform drying performance.",
  "Precise temperature control.",
  "Safe and reliable operation.",
  "Economical operating costs.",
  "Environmentally responsible processing.",
  "Improved product quality and productivity.",
];

const FLAT_WAVE_FEATURES = [
  "Innovative flat and wave bed drying concept.",
  "Designed for high-moisture-content materials.",
  "Low-velocity hot air operation.",
  "Controlled material movement across the drying surface.",
  "Uniform material distribution.",
  "Designed to minimize dust generation.",
  "Can be configured without conventional flue gas scrubbing, depending on the heat source and process emissions.",
];

const CO_CURRENT_ADVANTAGES = [
  "Rapid initial moisture removal.",
  "Lower material discharge temperature compared with many counter-current configurations.",
  "Better temperature control for heat-sensitive materials.",
  "Reduced exposure of dry material to the hottest gases.",
];

const COUNTER_CURRENT_ADVANTAGES = [
  "Effective heat utilization.",
  "Potentially higher thermal efficiency.",
  "Suitable for materials requiring higher final temperatures.",
  "Efficient utilization of the temperature difference between the gas and material.",
];

const COMPACT_DRYERS = [
  {
    num: "02",
    title: "Paddle Dryer",
    badge: "Indirect Conduction Heating",
    accent: "#008744",
    icon: Layers,
    paragraphs: [
      "A paddle dryer is a compact, indirect-heating drying system designed for efficient moisture removal from a wide range of industrial materials.",
      "Heat is transferred through heated paddles and other heated surfaces using a suitable thermal medium, such as thermic fluid or steam. The rotating wedge-shaped paddles continuously mix and move the material, ensuring effective contact with the heated surfaces.",
    ],
    features: [
      "Suitable for a wide range of raw materials.",
      "Compact design with a large heat-transfer area.",
      "Efficient mixing through specially designed wedge-shaped paddles.",
      "Lower exhaust gas volume due to indirect heating.",
      "Suitable for materials requiring controlled heating.",
      "Reduced exposure to direct hot combustion gases.",
    ],
  },
  {
    num: "03",
    title: "Flash Dryer",
    badge: "Rapid Pneumatic Drying",
    accent: "#F37021",
    icon: Zap,
    paragraphs: [
      "A flash dryer is a rapid drying system designed to remove moisture from suitable wet materials within a very short residence time.",
      "The wet material is introduced into a stream of heated air, which conveys it through a drying duct. Moisture evaporates rapidly as the material travels through the hot air stream. The dried particles are then separated from the exhaust air using equipment such as cyclones and bag filters, with additional gas-cleaning systems provided depending on the application.",
    ],
    features: [
      "Short material residence time.",
      "Rapid moisture evaporation.",
      "Compact equipment arrangement.",
      "Suitable for finely divided and dispersible materials.",
      "High drying rates.",
      "Suitable for materials that can withstand the required drying temperature and handling conditions.",
    ],
  },
  {
    num: "04",
    title: "Fluidized Bed Dryer",
    badge: "Uniform Direct-Air Fluidization",
    accent: "#0284C7",
    icon: Wind,
    paragraphs: [
      "A fluidized bed dryer uses controlled upward-flowing hot air to suspend and mix solid particles, transforming the stationary particle bed into a fluid-like state.",
      "Hot air enters through an air distribution system at the bottom of the drying chamber. As the airflow reaches the required velocity, the solid particles become suspended and move continuously within the bed, creating effective contact between the hot air and material particles for uniform heat transfer and moisture evaporation.",
    ],
    features: [
      "Uniform heat and mass transfer.",
      "Effective particle mixing.",
      "Consistent drying performance.",
      "Controlled drying conditions.",
      "Suitable for granular and particulate materials.",
      "Efficient moisture removal through direct air contact.",
    ],
  },
];

const SELECTION_PARAMETERS = [
  { param: "Initial Moisture Content", why: "Determines the amount of water to be removed." },
  { param: "Final Moisture Requirement", why: "Defines the required drying performance." },
  { param: "Bulk Density", why: "Influences material movement and dryer capacity." },
  { param: "Particle Size", why: "Affects heat transfer and drying rate." },
  { param: "Specific Heat", why: "Determines the energy required to heat the material." },
  { param: "Flowability", why: "Influences material feeding and discharge." },
  { param: "Thermal Sensitivity", why: "Helps determine the suitable drying temperature." },
  { param: "Production Capacity", why: "Determines the required dryer size and configuration." },
  { param: "Heat Source", why: "Influences operating cost and energy efficiency." },
  { param: "Environmental Requirements", why: "Determines exhaust gas treatment and emission-control needs." },
];

const WHY_RADHE_ADVANTAGES = [
  "Extensive experience in industrial thermal technologies.",
  "Multiple dryer configurations for different materials.",
  "Customized engineering and process design.",
  "Focus on thermal efficiency and energy optimization.",
  "Solutions for high-moisture and temperature-sensitive materials.",
  "Advanced temperature and process control.",
  "Integration with suitable biomass, coal, and other industrial heating systems.",
  "Focus on operational reliability and maintenance requirements.",
];

const DRYING_FAQS = [
  {
    question: "1. What is industrial drying technology?",
    answer:
      "Industrial drying technology is a process used to remove moisture from raw materials, agricultural products, minerals, chemicals, and other industrial materials using controlled heat and airflow. Different dryer designs are selected according to the material properties, required moisture level, and production capacity.",
  },
  {
    question: "2. Which types of industrial dryers does Radhe Group offer?",
    answer:
      "Radhe Group offers five major drying technologies: Rotary Dryer, Paddle Dryer, Flash Dryer, Fluidized Bed Dryer, and Flat & Wave Bed Paddle Dryer. Each technology is designed for different material characteristics and industrial drying requirements.",
  },
  {
    question: "3. What is the difference between co-current and counter-current rotary dryers?",
    answer:
      "In a co-current rotary dryer, hot gases and materials move in the same direction, providing rapid initial drying and helping limit the final material temperature. In a counter-current rotary dryer, hot gases and materials move in opposite directions, which can provide better thermal efficiency for materials that require higher discharge temperatures.",
  },
  {
    question: "4. Which dryer is suitable for high-moisture-content materials?",
    answer:
      "The appropriate dryer depends on the material's physical properties, initial moisture content, final moisture requirement, and processing capacity. Paddle dryers, rotary dryers, and Radhe Group's Flat & Wave Bed Paddle Dryer can be considered for different high-moisture applications following technical evaluation.",
  },
  {
    question: "5. How do I select the right drying technology for my industry?",
    answer:
      "The selection depends on the type of material, moisture content, bulk density, particle size, thermal sensitivity, required production capacity, and available heat source. Radhe Group evaluates these parameters to recommend a suitable and economical drying solution.",
  },
];

export function DryingPage({ onBackToHome }: DryingPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Industrial Drying Technology & Dryer Manufacturer | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Explore industrial drying technology by Radhe Group. Rotary, paddle, flash, fluidized bed and flat & wave bed dryers for efficient industrial drying solutions."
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
              Industrial Drying Technology
            </span>
          </div>
        </nav>

        {/* SECTION 1: HERO & OVERVIEW */}
        <header className="space-y-8">
          <SectionOverline>
            Advanced Industrial Drying Technology &amp; Solutions &middot; Radhe Group of Energy
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Industrial{" "}
                <span className="bg-gradient-to-r from-[#0284C7] via-[#059669] to-[#008744] bg-clip-text text-transparent">
                  Drying Technology
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Radhe Renewable Energy Development Pvt. Ltd.
                  </strong>{" "}
                  specializes in providing customized industrial drying solutions based on extensive research and development, engineering expertise, and experience in thermal gasification and renewable energy technologies.
                </p>
                <p>
                  We understand that every material has different drying requirements. Based on the client's application, raw material characteristics, production capacity, and operating conditions, we help select the most suitable drying technology.
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Industrial dryer design involves several important factors that directly influence drying performance and final product quality—including bulk density, moisture content, specific heat, particle size, flowability, thermal sensitivity, and airflow configuration. Based on these properties and process requirements, different dryer configurations can be selected to achieve the desired moisture level, product characteristics, and energy efficiency.
                </p>
              </div>

              {/* 7 Drying Objectives Pills */}
              <div className="pt-1 flex flex-wrap gap-2">
                {DRYING_OBJECTIVES.map((obj) => (
                  <span
                    key={obj}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-neutral-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#008744] shrink-0" />
                    <span>{obj.replace(/\.$/, "")}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Technical Snapshot Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Drying Portfolio
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#0284C7]">
                  <Wind className="h-3.5 w-3.5" /> Thermal Systems
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-base sm:text-xl font-black text-[#0284C7] leading-tight">
                    5 Systems
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Dryer Configurations
                  </div>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-base sm:text-xl font-black text-[#008744] leading-tight">
                    10 Factors
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Material Evaluation
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Radhe Flat &amp; Wave Bed Paddle Dryer</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Co-Current &amp; Counter-Current Rotary Dryers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" />
                  <span>Paddle, Flash &amp; Fluidized Bed Dryers</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Request Dryer Sizing</span>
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

        {/* SECTION 2: PROMINENT FLAGSHIP SPOTLIGHT — FLAT & WAVE BED PADDLE DRYER */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white border border-neutral-800 overflow-hidden shadow-2xl space-y-8">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#008744]/20 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#0284C7]/15 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Radhe Group's Developed Technology &middot; 05</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
                Flat &amp; Wave Bed Paddle Dryer
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                The <strong className="text-white">Flat &amp; Wave Bed Paddle Dryer</strong> is an innovative drying concept developed by Radhe Group. This technology is designed for processing high-moisture-content materials using a specially designed flat-bed surface with a controlled wave-like material movement.
              </p>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Wet material is distributed over the drying bed and continuously moves through the system in a wave-like pattern. Low-velocity hot air passes over the material, supporting gradual and effective moisture removal while promoting consistent material distribution and drying.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={openContact}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg cursor-pointer"
                >
                  <span>Inquire About Flat &amp; Wave Bed Dryer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  Key Features
                </span>
                <Waves className="h-4.5 w-4.5 text-emerald-400" />
              </div>
              <ul className="space-y-3">
                {FLAT_WAVE_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 3: OUR INDUSTRIAL DRYING TECHNOLOGIES (01 ROTARY + 02–04) */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2 max-w-3xl">
              <SectionOverline>Complete Dryer Portfolio</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Industrial Drying Technologies
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                Radhe Group offers multiple drying technologies to meet the requirements of different industrial materials and applications.
              </p>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 shrink-0">
              Direct &amp; Indirect Systems
            </span>
          </div>

          {/* 01. Rotary Dryer with Co-Current & Counter-Current Flow Comparison */}
          <div className="p-6 sm:p-8 lg:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2.5 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7]">
                  <RotateCw className="h-4 w-4" />
                  <span>01 &middot; Direct-Contact Drum System</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-950 dark:text-white">
                  1. Rotary Dryer
                </h3>
                <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  A rotary dryer is a cylindrical, slightly inclined rotating drum used to reduce the moisture content of materials through direct contact with hot gases. Internal lifting flights lift and distribute the material as the drum rotates, gradually moving it towards the discharge end under gravity while contacting the drying gases. Two main airflow configurations are available:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Co-Current Flow */}
              <div className="p-6 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-neutral-100 dark:border-neutral-800">
                    <h4 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
                      Rotary Dryer – Co-Current Flow
                    </h4>
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#008744]">
                      Same Direction
                    </span>
                  </div>

                  {/* Clean Directional Flow Indicator */}
                  <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-semibold text-neutral-700 dark:text-neutral-300">
                    <span className="text-[#008744]">Wet Material → → → Dried Output</span>
                    <span className="text-[#F37021]">Hot Gas → → → Cooler Exhaust</span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    In co-current drying, the hot drying gases and the material move in the same direction. The wettest material comes into contact with the hottest incoming gases, allowing rapid initial moisture evaporation. As the gases move through the dryer, they gradually cool while the material becomes progressively drier.
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                    Key Advantages
                  </div>
                  <ul className="space-y-1.5">
                    {CO_CURRENT_ADVANTAGES.map((adv) => (
                      <li key={adv} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#008744] shrink-0 mt-0.5" />
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Counter-Current Flow */}
              <div className="p-6 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-neutral-100 dark:border-neutral-800">
                    <h4 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
                      Rotary Dryer – Counter-Current Flow
                    </h4>
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-950/60 text-[#F37021]">
                      Opposite Direction
                    </span>
                  </div>

                  {/* Clean Directional Flow Indicator */}
                  <div className="px-3.5 py-2.5 rounded-xl bg-orange-50/60 dark:bg-orange-950/30 border border-orange-200/70 dark:border-orange-900/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-semibold text-neutral-700 dark:text-neutral-300">
                    <span className="text-[#0284C7]">Wet Material → → → Dried Output</span>
                    <span className="text-[#E31E24]">Cooler Exhaust ← ← ← Hot Gas</span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    In counter-current drying, the hot drying gases move in the opposite direction to the material flow. The wettest material contacts cooler exhaust gases, while the driest material contacts the hottest incoming gases near discharge—offering higher thermal efficiency for materials that can withstand higher final temperatures.
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                    Key Advantages
                  </div>
                  <ul className="space-y-1.5">
                    {COUNTER_CURRENT_ADVANTAGES.map((adv) => (
                      <li key={adv} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#F37021] shrink-0 mt-0.5" />
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 02 Paddle, 03 Flash, 04 Fluidized Bed Dryer Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {COMPACT_DRYERS.map((dryer) => {
              const Icon = dryer.icon;
              return (
                <article
                  key={dryer.num}
                  className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 overflow-hidden shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700 space-y-5"
                >
                  <span
                    className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{ backgroundColor: dryer.accent }}
                    aria-hidden="true"
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-neutral-400">
                          {dryer.num}
                        </span>
                        <span className="h-3 w-px bg-neutral-200 dark:bg-neutral-800" />
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider"
                          style={{ color: dryer.accent }}
                        >
                          {dryer.badge}
                        </span>
                      </div>
                      <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${dryer.accent}15`, color: dryer.accent }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors">
                      {dryer.title}
                    </h3>

                    <div className="space-y-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {dryer.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      Key Features
                    </div>
                    <ul className="space-y-1.5">
                      {dryer.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 mt-0.5"
                            style={{ color: dryer.accent }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: HOW TO SELECT THE RIGHT INDUSTRIAL DRYING TECHNOLOGY? (10-PARAMETER TABLE) */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Engineering Evaluation</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How to Select the Right Industrial Drying Technology?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Selecting the correct dryer is essential for achieving the required final moisture content, product quality, and operating efficiency. Radhe Group evaluates ten core technical parameters before recommending a drying system:
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                    <th className="py-3.5 px-5 sm:px-6 font-bold text-neutral-900 dark:text-white w-16">
                      #
                    </th>
                    <th className="py-3.5 px-5 sm:px-6 font-bold text-neutral-900 dark:text-white">
                      Selection Parameter
                    </th>
                    <th className="py-3.5 px-5 sm:px-6 font-bold text-neutral-900 dark:text-white">
                      Why It Matters
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {SELECTION_PARAMETERS.map((row, idx) => (
                    <tr
                      key={row.param}
                      className="hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40"
                    >
                      <td className="py-3 px-5 sm:px-6 font-mono text-xs font-bold text-[#008744]">
                        {String(idx + 1).padStart(2, "0")}
                      </td>
                      <td className="py-3 px-5 sm:px-6 font-bold text-neutral-950 dark:text-white">
                        {row.param}
                      </td>
                      <td className="py-3 px-5 sm:px-6 text-neutral-600 dark:text-neutral-300">
                        {row.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            Our technical team evaluates these parameters to recommend the most appropriate drying technology for each industrial application.
          </p>
        </section>

        {/* SECTION 5: WHY CHOOSE RADHE GROUP FOR INDUSTRIAL DRYING TECHNOLOGY? */}
        <section className="p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Customized Thermal Solutions</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Why Choose Radhe Group for Industrial Drying Technology?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Radhe Group combines research and development, thermal engineering expertise, and practical industrial experience to develop customized drying solutions designed around the specific requirements of your material and production process.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {WHY_RADHE_ADVANTAGES.map((adv, idx) => (
              <div
                key={adv}
                className="p-4 sm:p-5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 flex items-start gap-3 shadow-xs hover:border-[#008744]/50 transition-colors"
              >
                <div className="h-7 w-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0">
                  {idx % 3 === 0 ? (
                    <Flame className="h-4 w-4" />
                  ) : idx % 3 === 1 ? (
                    <Gauge className="h-4 w-4" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white leading-snug">
                  {adv}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: FREQUENTLY ASKED QUESTIONS (5 QUESTIONS) */}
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
              {DRYING_FAQS.map((faq, index) => (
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

        {/* SECTION 7: BOTTOM CTA */}
        <section className="pb-4">
          <div className="relative p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 overflow-hidden space-y-6">
            <div className="space-y-3 max-w-3xl">
              <SectionOverline>Material Drying Assessment</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Find the Ideal Dryer for Your Industrial Material
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Share your raw material characteristics, initial and target moisture content, throughput capacity, and preferred heat source with Radhe Renewable Energy Development Pvt. Ltd. to receive a customized drying technology recommendation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={openContact}
                className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Request Drying Consultation</span>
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
