"use client";

import { useEffect } from "react";
import Image from "@/components/ui/image";
import { FooterSection } from "@/components/sections/footer-section";
import { SectionOverline } from "@/components/ui/section-overline";
import { ROUTE_PATHS, navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Target,
  Compass,
  FlaskConical,
  Microscope,
  Flame,
  ShieldCheck,
  Cpu,
  Globe
} from "lucide-react";

interface AboutPageProps {
  onBackToHome?: () => void;
}

const diversifiedBusinesses: Array<{
  name: string;
  badge: string;
  desc: string;
  accentColor: string;
  href: string;
  external?: boolean;
}> = [
  {
    name: "Radhe Renewable Energy Development",
    badge: "Technology Core",
    desc: "Core engineering, design, thermodynamics, EPC execution, and continuous plant servicing enterprise.",
    accentColor: "#008744",
    href: ROUTE_PATHS["radhe-renewable-energy"],
  },
  {
    name: "Hi-Green Carbon Ltd.",
    badge: "Publicly Listed",
    desc: "Pioneering continuous waste tyre recycling, recovered carbon black (rCB), and recovered fuel oil production with global export certifications.",
    accentColor: "#F37021",
    href: "https://www.higreencarbon.com/",
    external: true,
  },
  {
    name: "Hi-Mac Casting Pvt. Ltd.",
    badge: "Precision Metallurgy",
    desc: "Manufacturing heavy-duty graded casting components and engineered machine parts for gasifiers, rotary kilns, and industrial machinery.",
    accentColor: "#0284C7",
    href: "https://www.himaccastings.com/",
    external: true,
  },
];

const rdFacilities = [
  {
    title: "Advanced Fuel Testing Laboratory",
    desc: "Comprehensive characterization of biomass, coal, and alternative solid fuels for real industrial duty.",
    icon: Flame,
    accent: "#008744",
  },
  {
    title: "Ultimate and Proximate Analysis Facility",
    desc: "Precise elemental, moisture, volatile matter, fixed carbon, and ash analysis to engineer optimal process parameters.",
    icon: FlaskConical,
    accent: "#F37021",
  },
  {
    title: "Physical, Chemical & Biological Testing Facility",
    desc: "Multi-disciplinary evaluation of feedstock properties, reaction byproducts, and process outputs.",
    icon: Microscope,
    accent: "#0284C7",
  },
  {
    title: "All-Metal Testing Facility",
    desc: "Metallurgical verification and material testing ensuring high-temperature alloy durability and equipment reliability.",
    icon: ShieldCheck,
    accent: "#E31E24",
  },
  {
    title: "State-of-the-Art Analytical Instrumentation",
    desc: "State-of-the-art laboratory equipped with spectrometers, Gas Chromatograph, Bomb Calorimeter & other latest and hi-tech equipment.",
    icon: Cpu,
    accent: "#10B981",
    wide: true,
  },
];

const principlesList = [
  {
    id: "01",
    title: "Practical engineering",
    desc: "We consider the actual material, process, and operating environment when evaluating industrial solutions, rejecting superficial paper promises.",
    color: "#008744",
  },
  {
    id: "02",
    title: "Continuous development",
    desc: "We value research, technical learning, and the relentless improvement of equipment and processes in response to evolving operational demands.",
    color: "#F37021",
  },
  {
    id: "03",
    title: "Responsible resource use",
    desc: "We explore ways to make productive use of suitable biomass, recover energy where feasible, and convert selected waste streams into useful outputs.",
    color: "#0284C7",
  },
  {
    id: "04",
    title: "Long-term relationships",
    desc: "We believe that understanding customer requirements, communicating clearly, and providing appropriate technical support are essential to lasting partnerships.",
    color: "#008744",
  },
  {
    id: "05",
    title: "Diversified thinking",
    desc: "Our presence across multiple sectors encourages us to identify cross-industry synergies, develop new capabilities, and respond to changing markets.",
    color: "#E31E24",
  },
];

export function AboutPage({ onBackToHome }: AboutPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "About Radhe Group of Energy | Turning Industrial Challenges into Practical Solutions";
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
    <div className="w-full min-h-screen bg-white dark:bg-[#070908] text-neutral-900 dark:text-neutral-100 font-sans antialiased selection:bg-[#008744]/20 selection:text-[#008744]">
      {/* Container */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-6 sm:py-10 space-y-14 sm:space-y-20 md:space-y-24">

        {/* Minimal Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#008744]" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>Home</span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-semibold">About Us</span>
          </div>
        </nav>

        {/* HERO HEADER */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            About Radhe Group of Energy &middot; Established 1995
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Turning Industrial Challenges into{" "}
                <span className="bg-gradient-to-r from-[#008744] via-[#F37021] to-[#E31E24] bg-clip-text text-transparent">
                  Practical Solutions
                </span>
              </h1>

              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
                  Under the leadership of <strong className="text-neutral-950 dark:text-white font-semibold">Dr. Shailesh Makadia</strong>, the group has developed its capabilities around industrial problem-solving and technology-led business development. Its roots in biomass energy and bio-coal have grown into a broader portfolio that includes gasification systems, industrial heating, biomass processing, waste heat recovery, and waste conversion technologies.
                </p>

                <p className="text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
                  Rather than treating every industrial requirement as the same, we focus on understanding the material, process, and operating conditions involved. This approach helps us develop solutions around practical requirements instead of relying on a one-size-fits-all approach.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" /> Material-First Assessment
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" /> Process Thermodynamics
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" /> Real Operating Conditions
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#008744]/20 active:scale-95 cursor-pointer"
                >
                  <span>Connect with Our Leadership</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-300 dark:border-neutral-700"
                >
                  <span>View Engineering Portfolio</span>
                </a>
              </div>
            </div>

            {/* Quick Stats Panel */}
            <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 backdrop-blur-sm space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Corporate Benchmark</span>
                <span className="text-[11px] font-mono text-[#008744] font-bold">1995 — 2026+</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">1995</div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">R&D & Manufacturing</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#008744]">1,000+</div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">Completed Plants</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#F37021]">50+</div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">Global Deployments</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#0284C7]">8+</div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">Clean Tech Fields</div>
                </div>
              </div>

              <div className="pt-2 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-neutral-200 dark:border-neutral-800">
                <strong className="text-neutral-900 dark:text-white">Radhe Group of Energy</strong> — Rooted in engineering. Focused on industrial progress.
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 1: LEADERSHIP & STRATEGIC APPROACH */}
        <section className="relative p-5 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#008744]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F37021]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionOverline tone="light" theme="inverse">
                Executive Leadership & Technical Heritage
              </SectionOverline>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
                Engineering Grounded in Practical Application
              </h2>

              {/* Founder Portrait */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
                <Image
                  src="/images/chairmain-message.jpg"
                  alt="Dr. Shailesh Makadia — Founder & Chairman, Radhe Group of Energy"
                  fill
                  className="object-cover object-center"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="text-sm sm:text-base font-bold text-white leading-tight">
                      Dr. Shailesh Makadia
                    </div>
                    <div className="text-[11px] sm:text-xs text-neutral-300">
                      Founder &amp; Chairman, Radhe Group of Energy
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="text-[11px] font-bold tracking-widest text-[#F37021] uppercase">
                Chairman's Philosophy
              </div>
              <blockquote className="text-base sm:text-lg md:text-xl font-medium text-white italic leading-relaxed">
                “Industrial equipment must perform under actual production conditions, not just on paper. Turning raw biomass residues and complex waste streams into predictable thermal energy and recovered materials demands rigorous, application-focused engineering.”
              </blockquote>
              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-white">Dr. Shailesh Makadia</div>
                  <div className="text-xs text-neutral-400">Founder &amp; Chairman, Radhe Group of Energy</div>
                </div>
                <div className="relative h-11 w-11 rounded-full overflow-hidden border border-[#008744]/60 shrink-0">
                  <Image
                    src="/images/chairmain-message.jpg"
                    alt="Dr. Shailesh Makadia"
                    fill
                    className="object-cover object-[52%_48%] scale-[2.6] origin-[52%_48%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: VISION & MISSION (DUAL HERO TILES) */}
        <section className="space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <SectionOverline align="center">
              Strategic Purpose
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-900 dark:text-white">
              Our Vision & Mission
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Clear direction driving application-focused engineering and responsible business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Vision Tile */}
            <div className="relative p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-[#008744]/5 via-transparent to-transparent border-2 border-[#008744]/30 dark:border-[#008744]/40 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2.5 border-l-[3px] border-[#008744] pl-3.5 text-neutral-800 dark:text-neutral-200 text-sm sm:text-[15px] font-bold uppercase tracking-[0.18em]">
                  <Compass className="h-4 w-4 text-[#008744]" />
                  <span>Our Vision</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white leading-snug">
                  Practical Engineering & Dependable Industrial Solutions
                </h3>
                <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  To build a group of businesses known for practical engineering, dependable industrial solutions, and the ability to turn emerging challenges into meaningful opportunities.
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-2 text-xs font-semibold text-[#008744]">
                <span>Pioneering indigenous energy self-reliance across sectors</span>
              </div>
            </div>

            {/* Mission Tile */}
            <div className="relative p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-[#F37021]/5 via-transparent to-transparent border-2 border-[#F37021]/30 dark:border-[#F37021]/40 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2.5 border-l-[3px] border-[#F37021] pl-3.5 text-neutral-800 dark:text-neutral-200 text-sm sm:text-[15px] font-bold uppercase tracking-[0.18em]">
                  <Target className="h-4 w-4 text-[#F37021]" />
                  <span>Our Mission</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white leading-snug">
                  Resource Optimization & Responsible Growth
                </h3>
                <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  To develop and deliver technologies that help industries use resources more effectively, meet their process requirements, and explore viable alternatives for energy generation and material recovery. We aim to achieve this through application-focused engineering, manufacturing expertise, continued development, and responsible business growth.
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-2 text-xs font-semibold text-[#F37021]">
                <span>Delivering viable alternatives for energy & material recovery</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: A DIVERSE PORTFOLIO CONNECTED BY ENGINEERING */}
        <section id="portfolio" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2.5 max-w-3xl">
              <SectionOverline>
                Multi-Disciplinary Synergy
              </SectionOverline>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                A Diverse Portfolio Connected by Engineering
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Radhe Group brings together businesses working across different industries, each with its own products, processes, and market requirements. Our energy and industrial technology activities address the need for alternative fuels, process heat, biomass utilization, and the conversion of selected waste materials into useful outputs.
              </p>
            </div>

            <div className="shrink-0">
              <span className="text-xs font-mono font-bold text-neutral-500 uppercase">
                3 Industrial Verticals
              </span>
            </div>
          </div>

          {/* Diversified Businesses Subsection */}
          <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-5">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white uppercase tracking-wider">
                Diversified Business Interests
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-4xl">
                Alongside core renewable energy engineering, the group's specialized enterprises span continuous waste tyre recycling and precision heavy casting. Each business contributes to the group's development through its own area of expertise.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 pt-2">
              {diversifiedBusinesses.map((biz) => (
                <a
                  key={biz.name}
                  href={biz.href}
                  target={biz.external ? "_blank" : undefined}
                  rel={biz.external ? "noopener noreferrer" : undefined}
                  onClick={(e) => {
                    if (!biz.external && e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      navigateToRoute(biz.href);
                    }
                  }}
                  className="group relative block overflow-hidden p-5 sm:p-6 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-900/10 hover:border-[#008744]/50 dark:hover:border-[#008744]/60 cursor-pointer"
                >
                  {/* Animated Top Accent Bar */}
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{ backgroundColor: biz.accentColor }}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-[0.16em]"
                      style={{ color: biz.accentColor }}
                    >
                      {biz.badge}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-neutral-400 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#008744] shrink-0" />
                  </div>

                  <div className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white transition-colors duration-200 group-hover:text-[#008744]">
                    {biz.name}
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors duration-200 group-hover:text-neutral-700 dark:group-hover:text-neutral-300">
                    {biz.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: RESEARCH & DEVELOPMENT */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white border border-neutral-800 overflow-hidden space-y-8 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#008744]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#0284C7]/15 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-4xl space-y-3.5">
            <SectionOverline tone="light" theme="inverse">
              Central Government Approved In-House R&amp;D Center
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              Research &amp; Development
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-semibold italic text-emerald-400">
              “Nothing is ultimate as the next one will be better…”
            </p>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed pt-1">
              R &amp; D is the heart of our organization. The key to our success till today is mainly based on our passionate approach towards R &amp; D. In our <strong className="text-white font-semibold">Central Government Approved in-house R &amp; D Center</strong>, we develop and carry on innovations in process development, process implementation, process controls, cost reduction, quality improvement, and investigate potential growth areas for Radhe with the help of:
            </p>
          </div>

          {/* 5 R&D Laboratory & Testing Facilities */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {rdFacilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div
                  key={fac.title}
                  className={`p-5 sm:p-6 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-3 hover:border-[#008744]/50 transition-colors ${
                    fac.wide ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${fac.accent}22`, color: fac.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {fac.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Global Scientific Network & Closing Commitment */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch pt-1">
            <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-[#0284C7]/20 text-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                <Globe className="h-5 w-5" />
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Our R &amp; D team of qualified scientists networks with the global scientific community including companies, universities, government organizations, and scientists with similar interest areas. Dedicated and experienced team of scientists engaged in research activities for biomass and related green energy technology.
              </p>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#008744]/25 via-neutral-900 to-neutral-900 border border-[#008744]/40 flex flex-col justify-center">
              <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                Radhe is committed not only to providing next-generation solutions to our clients,{" "}
                <span className="text-emerald-400">
                  but to helping in providing tomorrow’s products today.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: OUR JOURNEY AND EXPERIENCE */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2.5 max-w-3xl">
              <SectionOverline>
                Historic Continuity
              </SectionOverline>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Journey and Experience
              </h2>
            </div>
            <div className="shrink-0 text-xs font-semibold text-neutral-500">
              Continuous innovation since 1995
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                <strong className="text-neutral-950 dark:text-white">Radhe Engineering Co.</strong>, a core company within Radhe Group of Energy, has been engaged in renewable energy research, development, manufacturing, and marketing since 1995. Over time, the group's interests have expanded into additional industrial technologies and diversified business activities.
              </p>
              <p>
                This journey reflects an ongoing process of learning, engineering development, and responding to changing industrial needs. Experience gained through different applications provides a foundation for evaluating new opportunities and improving the solutions offered by the group's businesses.
              </p>
              <p>
                As our portfolio evolves, we continue to build on this experience while exploring technologies and applications relevant to India's industrial and energy landscape.
              </p>
            </div>

            {/* Timeline Milestones Card */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">Milestones of Progress</h3>

              <div className="space-y-4 relative pl-4 border-l-2 border-[#008744]">
                <div>
                  <div className="text-xs font-bold text-[#008744]">1995</div>
                  <div className="text-xs font-bold text-neutral-900 dark:text-white">Radhe Engineering Co. Founded</div>
                  <div className="text-[11px] text-neutral-500">Biomass briquetting & renewable energy research.</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F37021]">Late 1990s - 2000s</div>
                  <div className="text-xs font-bold text-neutral-900 dark:text-white">Gasification Breakthrough</div>
                  <div className="text-[11px] text-neutral-500">Commercial deployment of coal and biomass gasifiers across India.</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0284C7]">2010s</div>
                  <div className="text-xs font-bold text-neutral-900 dark:text-white">Pyrolysis & Waste Heat Recovery</div>
                  <div className="text-[11px] text-neutral-500">Development of heat pipe exchangers & continuous tyre pyrolysis.</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#E31E24]">2020s - Present</div>
                  <div className="text-xs font-bold text-neutral-900 dark:text-white">Diversified Industrial Group</div>
                  <div className="text-[11px] text-neutral-500">Expansion into casting, packaging, international exports, and public listing.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: THE PRINCIPLES BEHIND OUR WORK */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <SectionOverline align="center">
              Ethos & Commitment
            </SectionOverline>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              The Principles Behind Our Work
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Core convictions that guide our engineering investigations, client interactions, and manufacturing execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {principlesList.map((principle) => (
              <div
                key={principle.title}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3.5 hover:border-neutral-400 dark:hover:border-neutral-700 transition-all shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-black tracking-widest px-2.5 py-1 rounded-md text-white"
                      style={{ backgroundColor: principle.color }}
                    >
                      {principle.id}
                    </span>
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: principle.color }} />
                  </div>

                  <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                    {principle.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {principle.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
                  Radhe Group Operational Standard
                </div>
              </div>
            ))}

            {/* Sixth decorative card summarizing ethos */}
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#008744] to-[#005a2e] text-white space-y-4 flex flex-col justify-between shadow-lg">
              <div className="space-y-2.5">
                <SectionOverline tone="light" theme="inverse">
                  Signature Promise
                </SectionOverline>
                <h3 className="text-xl font-black">Application-First Engineering</h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  Every project is backed by deep thermodynamic simulation, material testing in our in-house lab, and turnkey deployment accountability.
                </p>
              </div>

              <button
                type="button"
                onClick={openContact}
                className="w-full py-2.5 rounded-xl bg-white text-[#008744] font-bold text-xs uppercase tracking-wider hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                Discuss Your Requirements
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 8: LOOKING AHEAD */}
        <section className="relative p-5 sm:p-12 lg:p-16 rounded-2xl sm:rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 text-center space-y-6">
          <div className="absolute inset-0 bg-radial from-[#008744]/20 via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-5">
            <SectionOverline align="center" tone="light" theme="inverse">
              Future Perspective
            </SectionOverline>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Looking Ahead
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed">
              The next phase of industrial development will require technologies that are suited to local resources, commercially viable applications, and evolving production needs. Radhe Group intends to continue developing its capabilities across energy, industrial processing, resource recovery, and its other business interests.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed">
              Our focus is on building on our experience, strengthening our technical capabilities, and creating solutions that deliver meaningful value in the industries we serve.
            </p>

            {/* Prominent Tagline Banner */}
            <div className="pt-4">
              <div className="inline-block p-4 sm:p-6 rounded-2xl bg-neutral-900/90 border border-neutral-700/80 shadow-2xl">
                <div className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight bg-gradient-to-r from-[#008744] via-[#F37021] to-[#E31E24] bg-clip-text text-transparent">
                  Radhe Group of Energy
                </div>
                <div className="text-xs sm:text-sm md:text-base font-semibold text-neutral-300 mt-1 uppercase tracking-wider">
                  Rooted in engineering. Focused on industrial progress.
                </div>
              </div>
            </div>

            <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={openContact}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Initiate Technical Dialogue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleHomeClick}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-700 cursor-pointer text-center"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Footer */}
      <FooterSection />
    </div>
  );
}
