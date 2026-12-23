"use client";

import { useEffect } from "react";
import Image from "@/components/ui/image";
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
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cog,
  Factory,
  Flame,
  FlaskConical,
  Layers,
  Mail,
  Phone,
  Recycle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface HiGreenCarbonPageProps {
  onBackToHome?: () => void;
}

const PROCESS_HIGHLIGHTS = [
  {
    code: "01",
    title: "High-Quality Crumb Rubber",
    desc: "Uses processed crumb rubber as the primary raw material.",
    icon: Recycle,
    accent: "#008744",
  },
  {
    code: "02",
    title: "Chemical Accelerator Technology",
    desc: "Uses specialised chemical accelerators as part of the processing method.",
    icon: FlaskConical,
    accent: "#0284C7",
  },
  {
    code: "03",
    title: "Thermal Processing",
    desc: "Applies controlled heat to support the breakdown of rubber polymers.",
    icon: Flame,
    accent: "#F37021",
  },
  {
    code: "04",
    title: "Mechanical Processing",
    desc: "Combines mechanical operations with thermal treatment to support material conversion.",
    icon: Cog,
    accent: "#008744",
  },
  {
    code: "05",
    title: "Refined Carbon Product",
    desc: "Produces recovered carbon black intended for industrial applications.",
    icon: Layers,
    accent: "#171717",
  },
];

const KEY_FEATURES = [
  "Indigenous manufacturing and process technology.",
  "Patented process technology.",
  "Integrated thermal and mechanical processing.",
  "Chemical accelerator-based treatment.",
  "Production of recovered carbon black from crumb rubber.",
  "Focus on industrial-scale material recovery.",
  "Contribution to rubber waste utilisation and resource recovery.",
];

const RCB_APPLICATIONS = [
  "Rubber products and components.",
  "Tyre and rubber compound manufacturing.",
  "Conveyor belts and industrial rubber goods.",
  "Plastic and polymer products.",
  "Industrial coatings and related materials.",
  "Other carbon-based material applications.",
];

const SUSTAINABILITY_POINTS = [
  "Productive utilisation of rubber-derived feedstock.",
  "Recovery of useful industrial materials.",
  "Resource efficiency and material circularity.",
  "Reduced dependence on virgin raw materials in suitable applications.",
];

const FAQS = [
  {
    q: "1. What is Hi-Green Carbon Ltd.?",
    a: "Hi-Green Carbon Ltd. is a company focused on producing recovered carbon black from crumb rubber using a combination of thermal and mechanical processing technologies.",
  },
  {
    q: "2. What raw material is used to produce Hi-Green Carbon?",
    a: "High-quality crumb rubber serves as the primary raw material for the recovery process.",
  },
  {
    q: "3. What technology is used in the production process?",
    a: "The process combines thermal and mechanical operations with chemical accelerators to break down rubber polymer structures and recover carbon-rich material.",
  },
  {
    q: "4. What is the production capacity of the plant?",
    a: "The facility is a patented, indigenous process plant with a production capacity of 100 tonnes per day. Exact capacity specifications for specific orders can be confirmed directly with the company.",
  },
  {
    q: "5. What is recovered carbon black used for?",
    a: "Recovered carbon black can be used in selected rubber, tyre, plastic, polymer, and other industrial applications, depending on its tested properties and the required product specifications.",
  },
];

export function HiGreenCarbonPage({ onBackToHome }: HiGreenCarbonPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title =
      "Hi-Green Carbon Ltd. | Advanced Recovered Carbon Black Manufacturing Technology";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Hi-Green Carbon Ltd. produces high-quality recovered carbon black (rCB) from crumb rubber using an indigenous 100-tonne-per-day thermal, mechanical, and chemical accelerator process."
    );
  }, []);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBackToHome) {
      onBackToHome();
    } else {
      navigateToRoute("home");
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#070908] text-neutral-900 dark:text-neutral-100 font-sans antialiased selection:bg-[#008744]/20 selection:text-[#008744]">
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-6 sm:py-10 space-y-14 sm:space-y-20 md:space-y-24">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 border-b border-neutral-200 dark:border-neutral-800"
        >
          <button
            type="button"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#008744]" />
            <span>Back to Home</span>
          </button>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
            <span
              className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              onClick={handleHomeClick}
            >
              Home
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span
              className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              onClick={() => navigateToRoute("/about-us/#portfolio")}
            >
              Group of Companies
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-semibold">
              Hi-Green Carbon Ltd.
            </span>
          </div>
        </nav>

        {/* HERO HEADER */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Group of Companies &middot; Recovered Carbon Black (rCB)
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2.5">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                  Hi-Green{" "}
                  <span className="bg-gradient-to-r from-[#008744] via-[#F37021] to-[#0284C7] bg-clip-text text-transparent">
                    Carbon Ltd.
                  </span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl font-bold text-[#F37021] tracking-tight">
                  Advanced Recovered Carbon Black Manufacturing Technology
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Hi-Green Carbon Ltd.
                  </strong>{" "}
                  focuses on the production of high-quality recovered carbon black from crumb rubber through an advanced, indigenous manufacturing process.
                </p>

                <p>
                  The company uses a combination of thermal and mechanical processing, supported by specialised chemical accelerators, to break down the long polymer chains present in rubber materials into smaller fractions. This process helps recover valuable carbon-based material from crumb rubber and transform it into a refined industrial product.
                </p>

                <p>
                  Hi-Green Carbon&apos;s manufacturing technology is designed to support resource recovery, material reuse, and the development of alternative carbon-based materials for industrial applications.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#008744]/20 active:scale-95 cursor-pointer"
                >
                  <span>Request Technical Specifications</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToRoute("pyrolysis")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-300 dark:border-neutral-700 cursor-pointer"
                >
                  <span>Explore Pyrolysis Technology</span>
                </button>
              </div>
            </div>

            {/* Key Facility Snapshot Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-6 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Plant Snapshot
                </span>
                <span className="text-[11px] font-mono text-[#F37021] font-bold">
                  Patented Process
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#008744]">
                    100
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Tonnes / Day Plant
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#F37021]">
                    rCB
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Recovered Carbon
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white leading-tight">
                    Crumb
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Rubber Feedstock
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-lg sm:text-xl font-black text-[#0284C7] leading-tight">
                    Indigenous
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Patented Tech
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-orange-50/70 dark:bg-orange-950/25 border border-[#F37021]/25 flex items-start gap-2.5">
                <Sparkles className="h-4 w-4 text-[#F37021] shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  Integrated{" "}
                  <strong className="text-neutral-950 dark:text-white">
                    thermal + mechanical processing
                  </strong>{" "}
                  with specialised chemical accelerators for industrial-scale recovery.
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* SECTION 1: ADVANCED MANUFACTURING PROCESS & KEY HIGHLIGHTS */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div className="lg:col-span-7 space-y-3">
              <SectionOverline>Process Architecture</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Advanced Manufacturing Process
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Hi-Green Carbon uses a combination of thermal and mechanical operations, along with chemical accelerators, to process high-quality crumb rubber.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                The process is designed to break down the complex polymer structure of rubber and recover carbon-rich material through controlled processing.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-lg">
                <Image
                  src="/images/blog/recovered-carbon-black-rcb.jpg"
                  alt="Refined recovered carbon black (rCB) processed from crumb rubber by Hi-Green Carbon Ltd."
                  fill
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="font-semibold">
                    Recovered Carbon Black (rCB)
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-sm">
                    Crumb Rubber Recovery
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
              Key Process Highlights
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {PROCESS_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.code}
                    className="group relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span
                      className="pointer-events-none absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between mb-3.5">
                      <div
                        className="h-10 w-10 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: `${item.accent}18`,
                          color: item.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-neutral-400">
                        {item.code}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2: 100 TONNES PER DAY PRODUCTION PLANT & KEY FEATURES */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 shadow-2xl space-y-8">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#008744]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#F37021]/15 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <SectionOverline tone="light" theme="inverse">
                Industrial-Scale Facility
              </SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                100 Tonnes per Day Production Plant
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  Hi-Green Carbon operates a patented, fully indigenous,{" "}
                  <strong className="text-white font-semibold">
                    100-tonne-per-day process plant
                  </strong>
                  .
                </p>
                <p>
                  The plant combines thermal and mechanical processing with chemical accelerator technology to recover carbon-rich material from crumb rubber.
                </p>
                <p>
                  This integrated approach is intended to support industrial-scale production and the recovery of useful materials from rubber waste.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
                <Image
                  src="/images/blog/continuous-tyre-pyrolysis.jpg"
                  alt="Industrial-scale tyre and crumb rubber processing plant"
                  fill
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F37021] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                    100 TPD Capacity
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    Patented Indigenous Material Recovery Plant
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-neutral-800 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
              Key Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {KEY_FEATURES.map((feature, idx) => (
                <div
                  key={feature}
                  className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-start gap-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono text-neutral-500">
                      0{idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-200 leading-snug">
                      {feature}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: APPLICATIONS & SUSTAINABILITY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Applications */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <SectionOverline>Industrial End-Uses</SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Applications of Recovered Carbon Black
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Recovered carbon black (rCB) can be considered for several industrial applications, depending on its quality, purity, particle characteristics, and performance specifications.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Potential Applications Include
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {RCB_APPLICATIONS.map((app) => (
                    <div
                      key={app}
                      className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-start gap-2.5 shadow-xs"
                    >
                      <Factory className="h-4 w-4 text-[#008744] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 leading-snug">
                        {app}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="pt-4 border-t border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              The suitability of recovered carbon black for each application depends on product testing and the customer&apos;s technical requirements.
            </p>
          </div>

          {/* Sustainability & Resource Recovery */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-[#008744]/25 bg-gradient-to-br from-emerald-50/70 via-white to-neutral-50 dark:from-emerald-950/25 dark:via-neutral-950 dark:to-neutral-900 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <SectionOverline>Circular Material Flow</SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Sustainability and Resource Recovery
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Rubber waste can be a valuable secondary resource when processed using appropriate recovery technologies.
              </p>
              <p className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                Hi-Green Carbon&apos;s approach focuses on converting crumb rubber into recovered carbon-based material, helping support:
              </p>

              <div className="space-y-3 pt-1">
                {SUSTAINABILITY_POINTS.map((point) => (
                  <div
                    key={point}
                    className="p-3.5 rounded-xl bg-white/90 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 flex items-start gap-2.5"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#008744] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-snug">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-[#008744]">
              <span>Secondary Resource Valorisation</span>
              <Recycle className="h-4 w-4" />
            </div>
          </div>
        </section>

        {/* SECTION 4: FREQUENTLY ASKED QUESTIONS */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2 max-w-2xl">
              <SectionOverline>Technical Overview</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
              5 Key Questions
            </span>
          </div>

          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {FAQS.map((faq, idx) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${idx}`}
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 px-5 sm:px-6"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-neutral-950 dark:text-white hover:text-[#008744] py-4 sm:py-5 cursor-pointer">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Bottom Inquiry Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-neutral-950 text-white border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                Evaluate Recovered Carbon Black for Your Production Line
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Connect with our engineering and product teams to discuss rCB testing, technical specifications, and commercial supply inquiries.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-neutral-300">
                <a
                  href="tel:+919227874005"
                  className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#008744]" />
                  <span>+91 92278 74005</span>
                </a>
                <a
                  href="mailto:info@radhegroup.com"
                  className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#008744]" />
                  <span>info@radhegroup.com</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateToRoute("about-us")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold uppercase tracking-wider border border-neutral-700 transition-colors cursor-pointer"
              >
                <span>About Radhe Group</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <FooterSection />
    </div>
  );
}
