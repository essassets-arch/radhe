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
  Flame,
  Gauge,
  Thermometer,
  Cpu,
  Recycle,
  Wind,
  Factory,
  Play,
  Building2,
  ShieldCheck,
} from "lucide-react";

interface FluidizedBedPageProps {
  onBackToHome?: () => void;
}

const KEY_TECHNICAL_FEATURES = [
  {
    title: "High Combustion Efficiency",
    desc: "Designed to achieve combustion efficiency of 95% or higher under suitable operating conditions.",
    icon: Flame,
    color: "#E31E24",
  },
  {
    title: "Wide Fuel Compatibility",
    desc: "Suitable for various solid fuels, including biomass, agricultural waste, and pulverized coal.",
    icon: Recycle,
    color: "#008744",
  },
  {
    title: "Precise Temperature Control",
    desc: "Advanced PLC-based control system designed to maintain outlet temperature within approximately ±2°C under specified operating conditions.",
    icon: Gauge,
    color: "#0284C7",
  },
  {
    title: "High Temperature Capability",
    desc: "Designed to achieve hot air temperatures of up to 700°C.",
    icon: Thermometer,
    color: "#F37021",
  },
  {
    title: "Uniform Heat Distribution",
    desc: "Fluidized bed technology promotes effective fuel mixing and heat transfer.",
    icon: Wind,
    color: "#008744",
  },
  {
    title: "Automated Operation",
    desc: "Sophisticated instrumentation and PLC-based control for reliable process operation.",
    icon: Cpu,
    color: "#0284C7",
  },
  {
    title: "Industrial Applications",
    desc: "Suitable for continuous drying and heating processes across multiple industries.",
    icon: Factory,
    color: "#F37021",
    wide: true,
  },
];

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Fuel Feeding",
    desc: "Suitable powdered solid fuel, such as biomass or pulverized coal, is introduced into the combustion chamber.",
  },
  {
    step: "02",
    title: "Air Distribution",
    desc: "Controlled air is supplied from the bottom through an air distribution system.",
  },
  {
    step: "03",
    title: "Bed Fluidization",
    desc: "The airflow creates turbulence, suspending and mixing the fuel particles with inert bed materials such as sand or ash.",
  },
  {
    step: "04",
    title: "Controlled Combustion",
    desc: "The fuel burns within the fluidized bed, releasing thermal energy.",
  },
  {
    step: "05",
    title: "Heat Transfer",
    desc: "The generated heat is transferred to the required hot air stream through the system's designed heat-transfer arrangement.",
  },
  {
    step: "06",
    title: "Temperature Regulation",
    desc: "PLC-based automation monitors and controls operating parameters to maintain the required outlet temperature.",
  },
  {
    step: "07",
    title: "Industrial Utilization",
    desc: "The generated hot air is supplied to industrial dryers and other compatible thermal processing equipment.",
  },
];

const INDUSTRIAL_APPLICATIONS = [
  {
    title: "Ceramic Spray Dryers",
    desc: "Hot air generation for spray drying applications in ceramic manufacturing.",
  },
  {
    title: "Industrial Drying Plants",
    desc: "Suitable for various drying processes requiring controlled hot air temperatures.",
  },
  {
    title: "Paper Industry",
    desc: "Hot air applications in paper processing and drying operations.",
  },
  {
    title: "Mineral Drying",
    desc: "Suitable for drying minerals and other solid materials at low and medium processing temperatures.",
  },
  {
    title: "Biomass Drying",
    desc: "Drying agricultural residues, biomass materials, and other suitable solid fuels.",
  },
  {
    title: "Chemical and Process Industries",
    desc: "Industrial heating and drying applications requiring controlled thermal energy.",
  },
];

const WHY_RADHE_POINTS = [
  "Extensive experience in industrial hot air generator installations.",
  "Ability to utilize multiple types of solid fuels.",
  "Advanced PLC-based temperature control.",
  "Temperature control capability of approximately ±2°C under specified operating conditions.",
  "Hot air generation temperatures of up to 700°C.",
  "Efficient fuel combustion and heat transfer.",
  "Solutions for ceramic, mineral, paper, and biomass drying applications.",
  "Industrially oriented design and automated operation.",
];

const ESTEEMED_CLIENTS = [
  {
    name: "Sisam Granito LLP",
    sector: "Ceramic & Vitrified Tiles Manufacturing",
    note: "Fluidized Bed Hot Air Generator installation for industrial spray drying operations.",
  },
  {
    name: "Simpolo Vitrified Limited",
    sector: "Leading Vitrified Ceramics Manufacturer",
    note: "Fluidized Bed Hot Air Generator thermal solution for high-efficiency ceramic drying.",
  },
];

const FLUIDIZED_BED_FAQS = [
  {
    question: "1. What is a Fluidized Bed Hot Air Generator?",
    answer:
      "A Fluidized Bed Hot Air Generator is an industrial heating system that uses fluidized bed combustion technology to burn solid fuels such as biomass, agricultural waste, and pulverized coal. The generated thermal energy is used to produce hot air for industrial drying and heating applications.",
  },
  {
    question: "2. Which fuels can be used in a Fluidized Bed Hot Air Generator?",
    answer:
      "Depending on the system design and fuel specifications, suitable fuels include biomass, agricultural residues, pulverized coal, and other compatible solid fuels. Fuel selection depends on particle size, moisture content, ash characteristics, and calorific value.",
  },
  {
    question: "3. What is the maximum temperature achievable with Radhe Group's hot air generator?",
    answer:
      "Radhe Group's fluidized bed hot air generator technology is designed to achieve hot air temperatures of up to 700°C. The actual operating temperature depends on the application, fuel characteristics, and system configuration.",
  },
  {
    question: "4. How accurate is the temperature control in a Fluidized Bed Hot Air Generator?",
    answer:
      "The system uses an advanced PLC-based automation and temperature control arrangement designed to maintain the required outlet temperature within approximately ±2°C under specified operating conditions.",
  },
  {
    question: "5. Which industries can use Fluidized Bed Hot Air Generators?",
    answer:
      "These systems are suitable for ceramic spray dryers, paper manufacturing, mineral drying, biomass drying, and various other industrial applications requiring controlled hot air for thermal processing.",
  },
];

export function FluidizedBedPage({ onBackToHome }: FluidizedBedPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Fluidized Bed Hot Air Generator Manufacturer | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Explore advanced fluidized bed hot air generators by Radhe Group. Efficient biomass and coal combustion, PLC-based temperature control and hot air up to 700°C."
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
              Fluidized Bed Hot Air Generators
            </span>
          </div>
        </nav>

        {/* SECTION 1: HERO & FBC OVERVIEW */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline tone="red">
            Advanced Fluidized Bed Combustion Technology &middot; Radhe Group of Energy
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Fluidized Bed{" "}
                <span className="bg-gradient-to-r from-[#E31E24] via-[#F37021] to-[#008744] bg-clip-text text-transparent">
                  Hot Air Generators
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  The development of <strong className="text-neutral-950 dark:text-white font-semibold">Fluidized Bed Combustion (FBC)</strong> technology over the past several decades has significantly expanded the use of biomass, agricultural residues, industrial waste fuels, and different grades of coal for industrial heat and power generation.
                </p>
                <p>
                  Fluidized Bed Combustion is an efficient thermal technology that converts solid fuels into useful heat energy through a controlled combustion process. In a fluidized bed combustion system, solid fuels are mixed with inert materials such as sand or ash inside a specially designed combustion chamber while air is introduced from the bottom at a controlled velocity.
                </p>
                <p>
                  The upward flow of air creates turbulence within the bed, causing the solid particles to behave like a fluid. This continuous mixing ensures effective contact between fuel, air, and bed material, resulting in efficient combustion and uniform heat transfer.
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Fluidized bed combustion systems can achieve combustion efficiencies of <strong className="text-neutral-900 dark:text-white">95% or higher</strong> under suitable fuel and operating conditions. The generated heat can be utilized directly for industrial drying applications or indirectly for producing steam and supporting power generation.
                </p>
              </div>
            </div>

            {/* Right Technical Snapshot Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  FBC Snapshot
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#E31E24]">
                  <Flame className="h-3.5 w-3.5" /> Hot Air Systems
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-base sm:text-xl font-black text-[#E31E24] leading-tight">
                    Up to 700°C
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Hot Air Capability
                  </div>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-base sm:text-xl font-black text-[#008744] leading-tight">
                    95%+ / ±2°C
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Efficiency &amp; PLC Control
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Biomass, Agro-Waste &amp; Pulverized Coal</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" />
                  <span>PLC-Based Outlet Temperature Control</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Ideal for Ceramic Spray &amp; Industrial Dryers</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Request FBC Technical Proposal</span>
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

        {/* SECTION 2: RADHE GROUP'S FLUIDIZED BED TECHNOLOGY + ACTUAL RFHAG PLANT PHOTO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 shadow-md">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={assetUrl("/images/tech/hot-air.jpg")}
                alt="Radhe Group Fluidized Bed Hot Air Generator (RFHAG) industrial plant installation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-neutral-950/85 backdrop-blur-sm text-[11px] font-mono font-bold text-white border border-white/15">
                RFHAG &middot; Industrial Installation
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <SectionOverline>Pioneering Industrial Installations</SectionOverline>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
              Radhe Group's Fluidized Bed Hot Air Generator Technology
            </h2>
            <div className="space-y-3.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                <strong className="text-neutral-950 dark:text-white font-semibold">Radhe Renewable Energy Development Pvt. Ltd.</strong> is a pioneer in the design and development of fluidized bed hot air generator systems for industrial applications, with multiple installations across different industrial sectors—particularly for industrial dryer applications.
              </p>
              <p>
                Our fluidized bed hot air generators are designed to utilize powdered and finely processed solid fuels, including suitable biomass, agricultural residues, and coal, to generate controlled hot air for industrial processes.
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">
                The systems incorporate sophisticated PLC-based automation and temperature control technology to maintain stable operating conditions and consistent hot air output.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: KEY TECHNICAL FEATURES */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Engineering Specifications</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Key Technical Features
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {KEY_TECHNICAL_FEATURES.map((feat) => {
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
        </section>

        {/* SECTION 4: HOW DOES FLUIDIZED BED COMBUSTION WORK? */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>7-Stage Thermal Process</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How Does Fluidized Bed Combustion Work?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Fluidized Bed Combustion operates through the controlled suspension and mixing of solid particles using upward-flowing air.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className={`p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2.5 hover:border-[#E31E24]/40 transition-colors ${
                  idx === PROCESS_STAGES.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <span className="inline-block text-xs font-mono font-bold text-[#E31E24] bg-red-50 dark:bg-red-950/50 px-2.5 py-1 rounded-md">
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

        {/* SECTION 5: INDUSTRIAL APPLICATIONS & WHY CHOOSE RADHE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Industrial Applications (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-6 shadow-xs">
            <div className="space-y-2">
              <SectionOverline>Up to 700°C Thermal Delivery</SectionOverline>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Industrial Applications of Fluidized Bed Hot Air Generators
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Our fluidized bed hot air generator systems are suitable for industries requiring controlled hot air at temperatures of up to 700°C.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INDUSTRIAL_APPLICATIONS.map((app, idx) => (
                <div
                  key={app.title}
                  className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 space-y-1.5 hover:border-[#008744]/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                      {app.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-neutral-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {app.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Radhe (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-neutral-950 text-white border border-neutral-800 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <SectionOverline tone="light" theme="inverse">
                Radhe Thermal Engineering
              </SectionOverline>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Why Choose Radhe Group's Fluidized Bed Hot Air Generators?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Radhe Group focuses on developing industrial thermal systems that help manufacturers optimize fuel utilization, improve combustion performance, and achieve consistent process temperatures.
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
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Combustion efficiency &amp; outlet stability verified per plant feedstock</span>
            </div>
          </div>
        </section>

        {/* SECTION 6: WORKING VIDEO & OUR ESTEEMED CLIENTS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Working Video Card (7 cols) */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-950 text-white shadow-xl flex flex-col justify-end min-h-[320px] sm:min-h-[360px]">
            <img
              src={assetUrl("/images/tech/hot-air.jpg")}
              alt="Fluidized Bed Hot Air Generator working demonstration by Radhe Group"
              className="absolute inset-0 w-full h-full object-cover opacity-45"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />

            <div className="relative z-10 p-6 sm:p-8 space-y-4">
              <SectionOverline tone="light" theme="inverse">
                Hot Air Generator – Working Video
              </SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Fluidized Bed Hot Air Generator in Operation
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
                Watch our Fluidized Bed Hot Air Generator in operation to understand the technology and its industrial application. Industrial hot air generation technology by Radhe Group.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={openContact}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  <span className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Play className="h-3.5 w-3.5 fill-white text-white ml-0.5" />
                  </span>
                  <span>Watch Hot Air Generator Video</span>
                </button>
              </div>
            </div>
          </div>

          {/* Our Esteemed Clients (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 flex flex-col justify-between space-y-6">
            <div className="space-y-2.5">
              <SectionOverline>Proven Ceramic Installations</SectionOverline>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Esteemed Clients
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                We are proud to have supplied fluidized bed hot air generator solutions to industrial clients across different sectors.
              </p>
            </div>

            <div className="space-y-4">
              {ESTEEMED_CLIENTS.map((client) => (
                <div
                  key={client.name}
                  className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs hover:border-[#008744]/50 transition-colors flex items-start gap-4"
                >
                  <div className="h-11 w-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-base font-extrabold text-neutral-950 dark:text-white leading-tight">
                      {client.name}
                    </div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#008744]">
                      {client.sector}
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {client.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
              {FLUIDIZED_BED_FAQS.map((faq, index) => (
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
              <SectionOverline>Precision Industrial Heating</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Upgrade Your Drying Plant with Fluidized Bed Hot Air Generation
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Looking for controlled hot air up to 700°C with PLC-based temperature precision and solid-fuel flexibility? Connect with Radhe Renewable Energy Development Pvt. Ltd. to review your dryer heat duty, fuel availability, and custom system configuration.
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
