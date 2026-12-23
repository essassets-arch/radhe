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
  Thermometer,
  Flame,
  Wind,
  Droplets,
  Cloudy,
  TrendingDown,
  Leaf,
  ShieldCheck,
  Gauge,
  Factory,
  RefreshCw,
} from "lucide-react";

interface WasteHeatRecoveryPageProps {
  onBackToHome?: () => void;
}

const HEAT_PIPE_STEPS = [
  {
    step: "01",
    title: "Heat Absorption",
    desc: "The heat pipe absorbs thermal energy from the hot exhaust stream.",
  },
  {
    step: "02",
    title: "Fluid Evaporation",
    desc: "The internal working fluid absorbs heat and changes into vapour.",
  },
  {
    step: "03",
    title: "Heat Transfer",
    desc: "The vapour moves towards the cooler section of the heat pipe.",
  },
  {
    step: "04",
    title: "Heat Release",
    desc: "The vapour condenses and transfers its thermal energy to the receiving medium.",
  },
  {
    step: "05",
    title: "Continuous Operation",
    desc: "The condensed working fluid returns to the heated section, repeating the cycle.",
    wide: true,
  },
];

const RECOVERY_SOLUTIONS = [
  {
    num: "01",
    badge: "Air Preheating",
    title: "1. Gas-to-Air Heat Recovery",
    desc: "Recovers thermal energy from hot exhaust gases and transfers it to incoming air. The preheated air can be used for combustion, drying, or other industrial heating applications.",
    icon: Wind,
    accent: "#F37021",
  },
  {
    num: "02",
    badge: "Fluid & Water Heating",
    title: "2. Gas-to-Liquid Heat Recovery",
    desc: "Transfers heat from exhaust gases to a liquid medium such as water or a suitable process fluid. The recovered heat can support hot water generation or other process heating requirements.",
    icon: Droplets,
    accent: "#0284C7",
  },
  {
    num: "03",
    badge: "Waste Heat Steam",
    title: "3. Steam Generator",
    desc: "Uses recovered heat from suitable industrial exhaust streams to generate steam. The steam can be reused in industrial processes, helping reduce the requirement for additional fuel-fired steam generation.",
    icon: Cloudy,
    accent: "#008744",
  },
];

const KEY_ADVANTAGES = [
  {
    num: "01",
    title: "Recovery of Difficult-to-Recover Heat",
    desc: "Heat pipe systems can be considered for applications where conventional heat exchangers face limitations due to operating temperatures, exhaust composition, or contamination.",
    icon: Flame,
    color: "#F37021",
  },
  {
    num: "02",
    title: "Wide Operating Temperature Range",
    desc: "Heat pipe technology supports applications across a broad temperature range, with actual operating limits engineered according to heat pipe design, working fluid, materials, and process conditions.",
    icon: Thermometer,
    color: "#E31E24",
  },
  {
    num: "03",
    title: "Suitable for Challenging Exhaust Environments",
    desc: "Specially designed systems can be evaluated for aggressive exhaust conditions, including acidic gases and streams containing significant particulate matter, with tailored material selection and corrosion, fouling, and cleaning provisions.",
    icon: ShieldCheck,
    color: "#0284C7",
  },
  {
    num: "04",
    title: "Improved Energy Utilisation",
    desc: "Recovered heat can be reused for process heating, combustion air preheating, hot water generation, or steam production, depending on the system configuration.",
    icon: Gauge,
    color: "#008744",
  },
  {
    num: "05",
    title: "Reduced Operating Costs",
    desc: "Reusing recovered thermal energy can reduce the demand for additional fuel or external heating.",
    icon: TrendingDown,
    color: "#F37021",
  },
  {
    num: "06",
    title: "Support for Emission Reduction",
    desc: "Lower fuel consumption can help reduce associated greenhouse gas emissions, depending on the energy source and overall plant performance.",
    icon: Leaf,
    color: "#008744",
  },
];

const INDUSTRIAL_APPLICATIONS = [
  "Ceramic and glass manufacturing",
  "Steel and metal processing",
  "Cement and building materials",
  "Chemical and petrochemical industries",
  "Textile and paper manufacturing",
  "Food and agro-processing",
  "Industrial boilers and furnaces",
  "Biomass and thermal processing plants",
];

const WHY_RADHE_POINTS = [
  "Solutions for complex industrial heat recovery applications.",
  "Heat pipe-based energy recovery technology.",
  "Gas-to-air and gas-to-liquid heat recovery configurations.",
  "Steam generation using suitable waste heat sources.",
  "System selection based on process temperature and exhaust characteristics.",
  "Focus on energy savings and improved resource utilisation.",
];

const WHR_FAQS = [
  {
    question: "1. What is waste heat recovery?",
    answer:
      "Waste heat recovery is the process of capturing unused heat from industrial operations and reusing it for applications such as air preheating, water heating, process heating, or steam generation.",
  },
  {
    question: "2. What is a heat pipe heat exchanger?",
    answer:
      "A heat pipe heat exchanger is a thermal energy transfer device containing sealed pipes filled with a working fluid. The fluid repeatedly evaporates and condenses to transfer heat from a hot source to a cooler medium.",
  },
  {
    question: "3. What types of waste heat recovery systems does Radhe Group provide?",
    answer:
      "Radhe Group provides gas-to-air, gas-to-liquid, and steam generator configurations using heat recovery technology.",
  },
  {
    question: "4. Can heat pipe exchangers recover heat from difficult industrial exhaust streams?",
    answer:
      "They can be designed for certain challenging applications, including streams with acidic components or particulate matter. The design must account for corrosion, fouling, temperature limits, and maintenance requirements.",
  },
  {
    question: "5. How does waste heat recovery help reduce industrial operating costs?",
    answer:
      "Recovered thermal energy can reduce the amount of additional fuel or electricity needed for heating. The actual savings depend on available waste heat, operating hours, energy prices, and system efficiency.",
  },
];

export function WasteHeatRecoveryPage({ onBackToHome }: WasteHeatRecoveryPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Waste Heat Recovery Technology & Heat Pipe Exchangers | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Recover industrial waste heat with Radhe Group's advanced heat pipe heat exchanger solutions—gas-to-air, gas-to-liquid, and waste heat steam generators."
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
              Waste Heat Recovery (Heat Pipe Base)
            </span>
          </div>
        </nav>

        {/* SECTION 1: HERO & OVERVIEW */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Recover Waste Heat &middot; Improve Energy Efficiency &middot; Reduce Operating Costs
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Waste Heat{" "}
                <span className="bg-gradient-to-r from-[#F37021] via-[#E31E24] to-[#008744] bg-clip-text text-transparent">
                  Recovery Technology
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  A significant amount of energy is wasted in industrial processes through hot exhaust gases, flue gases, and other high-temperature streams. In many industries, this heat is released into the atmosphere because conventional heat recovery systems may not be suitable for challenging operating conditions.
                </p>
                <p>
                  Radhe Group provides advanced <strong className="text-neutral-950 dark:text-white font-semibold">Waste Heat Recovery Solutions</strong> to help industries capture unused thermal energy and put it back to productive use—reducing fuel consumption, improving overall energy efficiency, lowering operating costs, and supporting carbon-reduction goals.
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Using advanced <strong className="text-neutral-900 dark:text-white">heat pipe heat exchanger technology</strong>, Radhe Group offers solutions for complex industrial applications where conventional heat exchangers may face operational limitations.
                </p>
              </div>
            </div>

            {/* Right Technical Snapshot Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Thermal Reclamation
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#F37021]">
                  <Thermometer className="h-3.5 w-3.5" /> Heat Pipe Base
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-[15px] sm:text-lg font-black text-[#F37021] leading-tight">
                    3 Systems
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Air · Liquid · Steam
                  </div>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-[15px] sm:text-lg font-black text-[#008744] leading-tight">
                    2-Phase
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Sealed Heat Pipe Loop
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" />
                  <span>Gas-to-Air, Gas-to-Liquid &amp; Steam Recovery</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Engineered for Aggressive &amp; Dusty Exhausts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Lower Fuel Usage &amp; Operating Costs</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Request Heat Recovery Audit</span>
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

        {/* SECTION 2: WHAT IS WASTE HEAT RECOVERY & HEAT PIPE TECHNOLOGY + ACTUAL UNIT PHOTO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={assetUrl("/images/tech/waste-heat.jpg")}
                alt="Industrial heat pipe waste heat recovery exchanger unit"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-neutral-950/85 backdrop-blur-sm text-[11px] font-mono font-bold text-white border border-white/15">
                Heat Pipe Exchanger Unit
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <SectionOverline>Core Operating Principle</SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                What Is Waste Heat Recovery &amp; Heat Pipe Heat Exchanger Technology?
              </h2>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                <strong className="text-neutral-950 dark:text-white font-semibold">Waste heat recovery</strong> is the process of capturing thermal energy generated during industrial operations and reusing it for useful applications—transferring energy from hot exhaust gases to air, water, or a process fluid instead of releasing it into the atmosphere.
              </p>
              <p>
                <strong className="text-neutral-950 dark:text-white font-semibold">Heat pipe heat exchangers</strong> consist of individual sealed heat pipes containing a suitable working fluid. When one end of the heat pipe is exposed to a hot exhaust stream, the working fluid absorbs heat and vaporises. The vapour moves towards the cooler section, where it releases heat and condenses, then returns to the heated section to sustain continuous thermal transfer.
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">
                This technology provides an effective way to recover energy from industrial exhaust streams, including applications where operating conditions make conventional heat exchangers difficult to use.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: HOW DOES THE HEAT PIPE SYSTEM WORK? */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>5-Stage Sealed Cycle</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How Does the Heat Pipe System Work?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HEAT_PIPE_STEPS.map((item) => (
              <div
                key={item.step}
                className={`p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2.5 hover:border-[#F37021]/50 transition-colors ${
                  item.wide ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-block text-xs font-mono font-bold text-[#F37021] bg-orange-50 dark:bg-orange-950/50 px-2.5 py-1 rounded-md">
                    STAGE {item.step}
                  </span>
                  {item.wide && <RefreshCw className="h-4 w-4 text-[#008744]" />}
                </div>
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

        {/* SECTION 4: WASTE HEAT RECOVERY SOLUTIONS (3 CONFIGURATIONS) */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white border border-neutral-800 overflow-hidden space-y-8 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#F37021]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#008744]/15 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <SectionOverline tone="orange" theme="inverse">
              Tailored Heat Recovery Configurations
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              Waste Heat Recovery Solutions
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Radhe Group provides different heat recovery configurations to suit industrial process requirements:
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {RECOVERY_SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.num}
                  className="group relative overflow-hidden p-6 sm:p-7 rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-5"
                >
                  <span
                    className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{ backgroundColor: sol.accent }}
                    aria-hidden="true"
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: `${sol.accent}22`, color: sol.accent }}
                      >
                        {sol.badge}
                      </span>
                      <div
                        className="h-9 w-9 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${sol.accent}22`, color: sol.accent }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {sol.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-neutral-500">
                      CONFIG {sol.num}
                    </span>
                    <button
                      type="button"
                      onClick={openContact}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: KEY ADVANTAGES OF HEAT PIPE HEAT EXCHANGERS */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Performance Advantages</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Key Advantages of Heat Pipe Heat Exchangers
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Radhe Group's heat pipe-based solutions are designed to address industrial waste heat recovery challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {KEY_ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.num}
                  className="group p-6 rounded-2xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#008744]/40"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${adv.color}15`, color: adv.color }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-400">
                      {adv.num}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors">
                    {adv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 6: INDUSTRIAL APPLICATIONS & WHY CHOOSE RADHE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Industrial Applications (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-5 shadow-xs">
            <div className="space-y-2">
              <SectionOverline>Target Sectors</SectionOverline>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Industrial Applications
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                Waste heat recovery systems can be evaluated for a wide range of industrial sectors, including:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {INDUSTRIAL_APPLICATIONS.map((app, idx) => (
                <div
                  key={app}
                  className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-3 hover:border-[#008744]/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Factory className="h-4 w-4 text-[#F37021] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white">
                      {app}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-neutral-400 shrink-0">
                    0{idx + 1}
                  </span>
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
                Why Choose Radhe Group for Waste Heat Recovery?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Radhe Group provides waste heat recovery solutions for industrial users looking to improve energy efficiency and reduce operating costs.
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
              <span>Working fluids &amp; pipe metallurgy selected per exhaust conditions</span>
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
              {WHR_FAQS.map((faq, index) => (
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
              <SectionOverline>Capture Unused Thermal Energy</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Turn Your Exhaust Heat into Productive Industrial Energy
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Share your exhaust temperature, flue gas volume, particulate characteristics, and desired heat recovery output (preheated air, hot water, or steam) with Radhe Group's thermal engineering team for a customized heat pipe exchanger recommendation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={openContact}
                className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Request Heat Recovery Consultation</span>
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
