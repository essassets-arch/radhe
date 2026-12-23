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
  FlaskConical,
  Factory,
  Flame,
  Gauge,
  Recycle,
  TrendingDown,
  ShieldCheck,
  Building2,
  Zap,
} from "lucide-react";

interface COGenerationPageProps {
  onBackToHome?: () => void;
}

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Fuel Feeding",
    desc: "Suitable solid fuels, such as coal or biomass, are introduced into the gasification system.",
  },
  {
    step: "02",
    title: "Controlled Oxygen Supply",
    desc: "Oxygen-enriched air or pure oxygen is supplied in carefully controlled quantities.",
  },
  {
    step: "03",
    title: "Thermochemical Conversion",
    desc: "Fuel undergoes partial oxidation and gasification reactions at elevated temperatures.",
  },
  {
    step: "04",
    title: "Syngas Generation",
    desc: "The process produces a gaseous mixture primarily containing carbon monoxide (CO) and hydrogen (H₂).",
  },
  {
    step: "05",
    title: "Gas Handling",
    desc: "The generated hot gas is collected and routed through the required gas-handling and conditioning systems.",
  },
  {
    step: "06",
    title: "Industrial Utilization",
    desc: "The syngas is supplied to suitable industrial applications for heating, chemical reactions, or reduction processes.",
  },
];

const KEY_FEATURES = [
  "Advanced thermochemical conversion technology.",
  "Controlled partial oxidation process.",
  "Utilization of oxygen-enriched air or pure oxygen.",
  "Designed for coal and suitable biomass feedstocks.",
  "Medium-heating-value syngas generation.",
  "Typical calorific value of 2,000–2,200 kcal/Nm³.",
  "Carbon monoxide and hydrogen-rich gas production.",
  "Suitable for industrial heating and chemical processing applications.",
  "Potential utilization of hot syngas for direct thermal applications.",
  "Designed for industrial gas generation requirements.",
];

const INDUSTRIAL_APPLICATIONS = [
  {
    title: "Phosgene Manufacturing",
    desc: "Carbon monoxide is used as a chemical feedstock in phosgene production.",
  },
  {
    title: "Chemical Industries",
    desc: "Syngas can serve as a feedstock for selected chemical synthesis and industrial processes.",
  },
  {
    title: "Reduction Processes",
    desc: "Carbon monoxide can act as a reducing agent in suitable metallurgical applications.",
  },
  {
    title: "Alcohol Synthesis",
    desc: "Carbon monoxide and hydrogen mixtures can be used in selected synthesis processes.",
  },
  {
    title: "Pesticide Manufacturing",
    desc: "Applicable to chemical manufacturing processes that require carbon monoxide as a feedstock.",
  },
  {
    title: "Industrial Furnaces and Kilns",
    desc: "Syngas can provide thermal energy for suitable industrial heating applications.",
  },
  {
    title: "Dryers and Rolling Mills",
    desc: "Hot syngas can be utilized in compatible industrial heating systems.",
  },
  {
    title: "Heat Treatment Equipment",
    desc: "Syngas can be used in appropriately designed combustion systems.",
  },
];

const ECONOMIC_ADVANTAGES = [
  {
    title: "Higher Calorific Value",
    desc: "Designed to produce syngas with a typical calorific value of 2,000–2,200 kcal/Nm³.",
    icon: Flame,
    color: "#E31E24",
  },
  {
    title: "Alternative Fuel Utilization",
    desc: "Enables the use of suitable coal and biomass resources.",
    icon: Recycle,
    color: "#008744",
  },
  {
    title: "Industrial Gas Generation",
    desc: "Provides an option for industries requiring carbon monoxide-rich gas.",
    icon: Factory,
    color: "#0284C7",
  },
  {
    title: "Chemical Process Applications",
    desc: "Supports applications requiring syngas as a chemical feedstock or reducing agent.",
    icon: FlaskConical,
    color: "#F37021",
  },
  {
    title: "Thermal Energy Utilization",
    desc: "Hot syngas can be utilized directly in compatible industrial heating applications.",
    icon: Zap,
    color: "#008744",
  },
  {
    title: "Fuel Cost Optimization",
    desc: "Offers the potential to reduce dependence on conventional industrial fuels, depending on feedstock and operating economics.",
    icon: TrendingDown,
    color: "#0284C7",
  },
];

const SYSTEM_SPECS = [
  { label: "Technology", value: "Synmaxx CO Generation System" },
  { label: "Developer", value: "Radhe Renewable Energy Development Pvt. Ltd." },
  { label: "Feedstock", value: "Suitable coal and biomass" },
  { label: "Oxidizing Medium", value: "Oxygen-enriched air or pure oxygen" },
  { label: "Generated Gas", value: "Carbon monoxide (CO) and hydrogen (H₂)-rich syngas" },
  { label: "Typical Calorific Value", value: "2,000–2,200 kcal/Nm³" },
];

const CO_FAQS = [
  {
    question: "1. What is CO (Carbon Monoxide) Generation Technology?",
    answer:
      "CO Generation Technology is a thermochemical process that produces carbon monoxide-rich synthesis gas from suitable solid fuels such as coal and biomass. The process uses controlled partial oxidation with oxygen-enriched air or pure oxygen.",
  },
  {
    question: "2. What is Synmaxx technology?",
    answer:
      "Synmaxx is an advanced CO generation system developed by Radhe Renewable Energy Development Pvt. Ltd. It converts suitable solid fuels into medium-heating-value syngas containing carbon monoxide and hydrogen, with a typical calorific value of 2,000–2,200 kcal/Nm³.",
  },
  {
    question: "3. What are the major industrial applications of Synmaxx?",
    answer:
      "Synmaxx syngas can be used in chemical manufacturing, phosgene production, reduction processes, selected synthesis applications, industrial furnaces, kilns, dryers, rolling mills, and other compatible thermal processing systems.",
  },
  {
    question: "4. What fuels can be used in Synmaxx CO Generation Technology?",
    answer:
      "The system is designed to utilize suitable solid fuels, including coal and biomass. The selection of feedstock depends on its composition, moisture content, ash characteristics, and the required syngas quality.",
  },
  {
    question: "5. What is the calorific value of syngas produced by Synmaxx?",
    answer:
      "Synmaxx is designed to generate medium-heating-value syngas with a typical calorific value of approximately 2,000–2,200 kcal/Nm³. Actual values depend on feedstock characteristics, oxygen enrichment, and operating conditions.",
  },
];

export function COGenerationPage({ onBackToHome }: COGenerationPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "CO Generation Technology & Carbon Monoxide Plant | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Discover Synmaxx CO Generation Technology by Radhe Group. Generate carbon monoxide-rich syngas from coal and biomass for industrial and chemical applications."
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
              CO (Carbon Monoxide) Generation Technology
            </span>
          </div>
        </nav>

        {/* SECTION 1: HERO & SYNMAXX OVERVIEW */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline tone="red">
            Synmaxx – Advanced Carbon Monoxide (CO) Generation Technology
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                CO (Carbon Monoxide){" "}
                <span className="bg-gradient-to-r from-[#E31E24] via-[#F37021] to-[#008744] bg-clip-text text-transparent">
                  Generation Technology
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">Synmaxx</strong> is an advanced gas generation system developed by Radhe Renewable Energy Development Pvt. Ltd. It is designed to produce carbon monoxide (CO) and hydrogen (H<sub>2</sub>) through a controlled thermochemical conversion process using oxygen-enriched air or pure oxygen.
                </p>
                <p>
                  The Synmaxx technology converts solid fuels such as biomass and coal into medium-heating-value (MHV) synthesis gas, commonly known as <strong className="text-neutral-950 dark:text-white font-semibold">Syngas</strong>. The process is designed to deliver a calorific value of approximately <strong className="text-neutral-950 dark:text-white font-semibold">2,000–2,200 kcal/Nm³</strong>, depending on the fuel composition and operating conditions.
                </p>
                <p>
                  Unlike conventional combustion systems, Synmaxx operates through controlled partial oxidation, allowing the feedstock to undergo thermochemical conversion rather than complete combustion. This produces a gaseous fuel rich in carbon monoxide and hydrogen, suitable for various industrial heating and chemical processing applications.
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  The generated syngas can be utilized as a fuel, reducing agent, or chemical feedstock in industries requiring controlled gas composition and thermal energy.
                </p>
              </div>
            </div>

            {/* Right Technical Snapshot Card */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Synmaxx Snapshot
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#E31E24]">
                  <FlaskConical className="h-3.5 w-3.5" /> MHV Syngas
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-[15px] sm:text-lg font-black text-[#E31E24] leading-tight">
                    2,000–2,200
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    kcal/Nm³ Typical CV
                  </div>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 min-w-0">
                  <div className="text-base sm:text-xl font-black text-[#008744] leading-tight">
                    CO + H<sub>2</sub>
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 mt-0.5">
                    Rich Syngas Output
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#E31E24] shrink-0" />
                  <span>Oxygen-Enriched Air or Pure Oxygen</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Controlled Partial Oxidation Process</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Chemical Feedstock &amp; Thermal Fuel</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Request Synmaxx Consultation</span>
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

        {/* SECTION 2: HOW DOES SYNMAXX CO GENERATION TECHNOLOGY WORK? */}
        <section className="space-y-8">
          <div className="max-w-4xl space-y-3">
            <SectionOverline>Controlled Partial Oxidation</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How Does Synmaxx CO Generation Technology Work?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Synmaxx operates on the principle of thermochemical conversion through controlled partial oxidation. In a conventional combustion system, fuel reacts with excess oxygen to produce heat through complete combustion. However, in Synmaxx technology, the oxygen supply is carefully regulated so that only a portion of the feedstock undergoes complete oxidation—releasing the heat required to drive thermal decomposition and gasification of the remaining carbonaceous material.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2.5 hover:border-[#E31E24]/40 transition-colors"
              >
                <span className="inline-block text-xs font-mono font-bold text-[#E31E24] bg-red-50 dark:bg-red-950/50 px-2.5 py-1 rounded-md">
                  STEP {item.step}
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

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800">
            <strong className="text-neutral-900 dark:text-white">Ash Separation:</strong> Non-carbonaceous materials present in the feedstock are separated as ash and removed through the designated ash-handling system.
          </p>
        </section>

        {/* SECTION 3: KEY FEATURES & WHY CHOOSE SYNMAXX */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Key Features (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-5 shadow-xs">
            <div className="space-y-2">
              <SectionOverline>Core Capabilities</SectionOverline>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Key Features of Synmaxx Technology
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

          {/* Why Choose Synmaxx (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-neutral-950 text-white border border-neutral-800 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <SectionOverline tone="light" theme="inverse">
                Radhe Engineering Advantage
              </SectionOverline>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Why Choose Synmaxx by Radhe Group?
              </h2>
              <div className="space-y-3.5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                <p>
                  Synmaxx represents Radhe Renewable Energy Development Pvt. Ltd.'s approach to advanced thermochemical conversion and industrial gas generation.
                </p>
                <p>
                  The technology is designed to meet industrial requirements where conventional producer gas may not provide the desired calorific value or gas composition.
                </p>
                <p>
                  By combining controlled oxygen enrichment, partial oxidation, and thermochemical conversion, Synmaxx provides an industrial solution for generating medium-heating-value syngas for suitable chemical and thermal applications.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-emerald-400">2,000–2,200 kcal/Nm³</span>
              <span className="text-neutral-400">Medium-Heating-Value Syngas</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: INDUSTRIAL APPLICATIONS OF CO GENERATION TECHNOLOGY */}
        <section className="p-6 sm:p-10 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Sector Utilization</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Industrial Applications of CO Generation Technology
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              The syngas generated through Synmaxx technology can be utilized across industries requiring carbon monoxide, hydrogen, or medium-heating-value gaseous fuel.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIAL_APPLICATIONS.map((app, idx) => (
              <div
                key={app.title}
                className="group p-5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 shadow-xs hover:border-[#008744]/50 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <Gauge className="h-4 w-4 text-[#E31E24]" />
                  <span className="text-[10px] font-mono font-bold text-neutral-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors">
                  {app.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: ECONOMIC AND INDUSTRIAL ADVANTAGES */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Operational Value</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Economic and Industrial Advantages
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Synmaxx technology offers an alternative approach to industrial gas generation by converting suitable solid fuels into useful synthesis gas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ECONOMIC_ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="group p-6 rounded-2xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#008744]/40"
                >
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${adv.color}15`, color: adv.color }}
                  >
                    <Icon className="h-5 w-5" />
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

        {/* SECTION 6: OUR CO GENERATION TECHNOLOGY & ESTEEMED CLIENT */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <SectionOverline>System Specifications &amp; Reference</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Our CO Generation Technology
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Plant Visual */}
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-sm flex flex-col">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] overflow-hidden">
                <img
                  src={assetUrl("/images/tech/co-generation.jpg")}
                  alt="Synmaxx CO Generation Plant installation by Radhe Renewable Energy Development Pvt. Ltd."
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-5 py-3.5 bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-neutral-900 dark:text-white">
                  Synmaxx CO Generation Plant
                </span>
                <span className="font-mono text-[#008744] font-semibold">
                  Oxygen-Enriched / Pure O<sub>2</sub>
                </span>
              </div>
            </div>

            {/* Specs + Esteemed Client */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 overflow-hidden shadow-xs">
                <dl className="divide-y divide-neutral-200 dark:divide-neutral-800 text-xs sm:text-sm">
                  {SYSTEM_SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-5 py-3.5 hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40"
                    >
                      <dt className="sm:col-span-5 font-bold text-neutral-600 dark:text-neutral-400">
                        {spec.label}
                      </dt>
                      <dd className="sm:col-span-7 font-semibold text-neutral-950 dark:text-white">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Esteemed Client Card */}
              <div className="p-5 sm:p-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-r from-emerald-50/80 via-white to-sky-50/60 dark:from-emerald-950/40 dark:via-neutral-900 dark:to-neutral-900 flex items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[#008744] text-white flex items-center justify-center shadow-md shrink-0">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#008744]">
                      Our Esteemed Client
                    </div>
                    <div className="text-lg sm:text-xl font-black text-neutral-950 dark:text-white leading-tight">
                      Paushak Limited
                    </div>
                    <div className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
                      Client of Radhe Group's CO Generation Technology
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white dark:bg-neutral-950 text-[#008744] border border-emerald-200 dark:border-emerald-800 shrink-0">
                  Industrial Reference
                </span>
              </div>
            </div>
          </div>

          {/* Industrial Safety & Quality Verification Note */}
          <div className="p-4 sm:p-5 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            <ShieldCheck className="h-4.5 w-4.5 text-[#008744] shrink-0 mt-0.5" />
            <p>
              <strong className="text-neutral-900 dark:text-white">Process Safety &amp; Gas Quality Engineering:</strong> Because carbon monoxide is a toxic industrial gas, all Synmaxx installations are engineered with gas-tight piping, ventilation provisions, continuous CO monitoring, leak detection, and automated emergency shutdown safeguards. Applications requiring high-purity CO incorporate dedicated downstream gas purification and quality verification matched to plant specifications.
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
              {CO_FAQS.map((faq, index) => (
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
              <SectionOverline>Synmaxx Industrial Gas Systems</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Evaluate Synmaxx CO Generation for Your Facility
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Looking for medium-heating-value syngas or carbon monoxide-rich gas for chemical manufacturing, metallurgical reduction, or industrial heating? Connect with Radhe Renewable Energy Development Pvt. Ltd. to review feedstock suitability, gas specifications, and custom plant engineering.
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
