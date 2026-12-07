"use client";

import { useEffect } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { SectionOverline } from "@/components/ui/section-overline";
import {
  ArrowLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Target,
  Compass,
  Factory,
  Cog,
  Globe,
  Phone,
  Mail,
  Flame,
  Zap,
  RotateCcw,
  Layers,
  ShieldCheck,
  Award,
  Clock,
  TrendingUp,
  Cpu,
  BarChart3
} from "lucide-react";

interface AboutPageProps {
  onBackToHome?: () => void;
}

const portfolioTechnologies = [
  {
    title: "Biomass & Coal Gasification",
    route: "#biomass-gasification",
    color: "#008744",
    icon: Flame,
    role: "Fuel Transformation",
    desc: "Converts suitable carbon-based feedstocks into clean combustible syngas to replace expensive furnace oil, diesel, and natural gas in heavy industrial heating.",
  },
  {
    title: "Tyre & Plastic Pyrolysis",
    route: "#pyrolysis",
    color: "#E31E24",
    icon: RotateCcw,
    role: "Circular Resource Recovery",
    desc: "Continuous batch and automated plants processing end-of-life tyres and discarded plastics into recovered pyrolysis oil, high-grade carbon black, and tensile steel.",
  },
  {
    title: "Industrial Drying Systems",
    route: "#drying",
    color: "#F37021",
    icon: Zap,
    role: "Material Preparation",
    desc: "Rotary and flash drying systems engineered to reduce feedstock moisture content accurately, preparing materials for downstream gasification, briquetting, or combustion.",
  },
  {
    title: "Biomass Briquetting",
    route: "#briquetting",
    color: "#008744",
    icon: Factory,
    role: "Solid Bio-Fuel Production",
    desc: "Binds loose agricultural and forestry residues into dense, high-calorific solid bio-coal briquettes without artificial binders for standard industrial boilers.",
  },
  {
    title: "CO (Carbon Monoxide) Generation",
    route: "#co-generation",
    color: "#0284C7",
    icon: Cog,
    role: "Chemical Process Synthesis",
    desc: "High-purity carbon monoxide gas generating plants custom-engineered for metallurgy, specialty chemical synthesis, and downstream industrial processing.",
  },
  {
    title: "Power Generation (Gas to Engine)",
    route: "#power-generation",
    color: "#F37021",
    icon: Zap,
    role: "Decentralized Clean Power",
    desc: "Integrated gasification systems coupled with heavy-duty gas engines for continuous off-grid or grid-synchronized thermal and electrical power generation.",
  },
  {
    title: "Waste Heat Recovery (Heat Pipe)",
    route: "#waste-heat-recovery",
    color: "#008744",
    icon: Layers,
    role: "Thermal Energy Conservation",
    desc: "Superconducting heat-pipe heat exchangers extracting unutilized thermal energy from flue gases to preheat boiler feed water, combustion air, or process ovens.",
  },
  {
    title: "Fluidized Bed Hot Air Generators",
    route: "#fluidized-bed",
    color: "#E31E24",
    icon: Flame,
    role: "Clean Process Air",
    desc: "High-efficiency thermal systems generating clean, constant-temperature hot air using low-cost solid biomass, agro-waste, and domestic fuels.",
  },
];

const diversifiedBusinesses = [
  {
    name: "Hi-Green Carbon Ltd.",
    badge: "Publicly Listed",
    desc: "Pioneering continuous waste tyre recycling, recovered carbon black (rCB), and recovered fuel oil production with global export certifications.",
  },
  {
    name: "Hi-Mac Casting Pvt. Ltd.",
    badge: "Precision Metallurgy",
    desc: "Manufacturing heavy-duty graded casting components and engineered machine parts for gasifiers, rotary kilns, and industrial machinery.",
  },
  {
    name: "Hi-Can Industries Pvt. Ltd.",
    badge: "Advanced Packaging",
    desc: "Specialized metal and industrial container packaging solutions meeting rigorous commercial and export packaging safety standards.",
  },
  {
    name: "Radhe Renewable Energy Development",
    badge: "Technology Core",
    desc: "Core engineering, design, thermodynamics, EPC execution, and continuous plant servicing enterprise.",
  },
  {
    name: "Vitagreen Food & Spices",
    badge: "Agro-Processing",
    desc: "Diversified agricultural value-addition focusing on sustainable cultivation, hygienic spice processing, and food preservation.",
  },
];

const realRequirementFactors = [
  {
    title: "Feedstock Characteristics",
    desc: "Bulk density, ash fusion temperature, volatile matter, and particle sizing determine gasifier reactor geometry and grate automation.",
    icon: Cpu,
  },
  {
    title: "Moisture Content Realities",
    desc: "Raw biomass and wastes vary widely in moisture. Systems must incorporate dedicated thermal drying stages to maintain calorific efficiency.",
    icon: Layers,
  },
  {
    title: "Operating Temperatures",
    desc: "Different industrial kilns and furnaces require precise flame profiles and controlled delivery temperatures for uninterrupted quality.",
    icon: Flame,
  },
  {
    title: "Energy Consumption & Balance",
    desc: "Parasitic electrical load and fan power are minimized to ensure high net energy yield and tangible monthly operational cost savings.",
    icon: BarChart3,
  },
  {
    title: "Safety & Plant Integrity",
    desc: "Dual flame arrestors, automated nitrogen purging, fail-safe water seals, and positive pressure regulation safeguard continuous 24/7 duty.",
    icon: ShieldCheck,
  },
  {
    title: "Maintenance & Wear Longevity",
    desc: "Engineered with replaceable high-chrome refractory linings, heavy-duty wear plates, and accessible cleanouts for minimum downtime.",
    icon: Cog,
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
      window.location.hash = "";
      window.location.pathname = "/";
    }
  };

  const navigateToTech = (hash: string) => {
    const route = hash.replace(/^#\/?/, "").toLowerCase();
    if (typeof window !== "undefined") {
      window.location.hash = hash;
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: route }));
      window.scrollTo({ top: 0, behavior: "instant" });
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

              <p className="text-base sm:text-lg md:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
                India's industrial growth depends on more than energy. It requires better ways to use available resources, improve production processes, manage waste, and develop technologies suited to real operating conditions. Radhe Group of Energy works across these areas through its experience in renewable energy, industrial equipment, resource recovery, and diversified manufacturing businesses.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openContact}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#008744]/20 active:scale-95 cursor-pointer"
                >
                  <span>Connect with Our Leadership</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-300 dark:border-neutral-700"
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
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#008744]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F37021]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionOverline tone="light" theme="inverse">
                Executive Leadership & Technical Heritage
              </SectionOverline>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
                Engineering Grounded in Practical Application
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Under the leadership of <strong className="text-white">Dr. Shailesh Makadia</strong>, the group has developed its capabilities around industrial problem-solving and technology-led business development. Its roots in biomass energy and bio-coal have grown into a broader portfolio that includes gasification systems, industrial heating, biomass processing, waste heat recovery, and waste conversion technologies.
              </p>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Rather than treating every industrial requirement as the same, we focus on understanding the material, process, and operating conditions involved. This approach helps us develop solutions around practical requirements instead of relying on a one-size-fits-all approach.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-neutral-400">
                <span className="flex items-center gap-1.5 text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#008744]" /> Material-First Assessment
                </span>
                <span className="flex items-center gap-1.5 text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021]" /> Process Thermodynamics
                </span>
                <span className="flex items-center gap-1.5 text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" /> Real Operating Conditions
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="text-[11px] font-bold tracking-widest text-[#F37021] uppercase">
                Chairman's Philosophy
              </div>
              <blockquote className="text-base sm:text-lg font-medium text-white italic leading-relaxed">
                “Industrial equipment must perform under actual production conditions, not just on paper. Turning raw biomass residues and complex waste streams into predictable thermal energy and recovered materials demands rigorous, application-focused engineering.”
              </blockquote>
              <div className="pt-2 border-t border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white">Dr. Shailesh Makadia</div>
                  <div className="text-xs text-neutral-400">Founder & Chairman, Radhe Group of Energy</div>
                </div>
                <div className="h-10 w-10 rounded-full bg-[#008744]/20 border border-[#008744]/40 flex items-center justify-center text-[#008744] font-bold">
                  SM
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
                8 Clean Technologies • 5 Industrial Verticals
              </span>
            </div>
          </div>

          {/* Technology Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {portfolioTechnologies.map((tech) => {
              const IconComponent = tech.icon;
              return (
                <div
                  key={tech.title}
                  onClick={() => navigateToTech(tech.route)}
                  className="group relative p-6 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div
                        className="h-10 w-10 rounded-lg flex items-center justify-center text-white"
                        style={{ backgroundColor: tech.color }}
                      >
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 dark:text-neutral-500">
                        {tech.role}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors leading-snug">
                      {tech.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {tech.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-bold">
                    <span className="text-neutral-800 dark:text-neutral-200 group-hover:text-[#008744] transition-colors">
                      Learn Technology
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-neutral-400 group-hover:translate-x-1 group-hover:text-[#008744] transition-all" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Diversified Businesses Subsection */}
          <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-5">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white uppercase tracking-wider">
                Diversified Business Interests
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-4xl">
                Alongside energy and clean-tech activities, the group's broader business interests include casting, packaging, food and spices, and other diversified operations. Each business contributes to the group's development through its own area of expertise.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 pt-2">
              {diversifiedBusinesses.map((biz) => (
                <div
                  key={biz.name}
                  className="p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2 shadow-xs"
                >
                  <span className="block text-xs font-mono font-bold uppercase tracking-[0.16em] pb-1.5 border-b border-neutral-200 dark:border-neutral-800 text-[#008744]">
                    {biz.badge}
                  </span>
                  <div className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                    {biz.name}
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-snug">
                    {biz.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: BUILT AROUND REAL INDUSTRIAL REQUIREMENTS */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>
              Operational Reality
            </SectionOverline>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Built Around Real Industrial Requirements
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Industrial equipment must perform under actual production conditions, not just on paper. Feedstock characteristics, moisture content, operating temperatures, energy consumption, safety requirements, and maintenance needs can all influence how a system performs.
            </p>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              At Radhe Group, our engineering approach takes these practical factors into consideration when developing and selecting suitable technologies. Research, process knowledge, equipment design, and manufacturing expertise help inform decisions around specific applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {realRequirementFactors.map((factor, idx) => {
              const IconComp = factor.icon;
              return (
                <div
                  key={factor.title}
                  className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3 hover:border-[#008744]/50 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[#008744]">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-400">0{idx + 1}</span>
                  </div>

                  <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                    {factor.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {factor.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-5 sm:p-6 rounded-xl bg-[#008744]/5 border border-[#008744]/20 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <strong className="text-neutral-950 dark:text-white">Our Objective:</strong> To provide solutions that address the customer's operational needs while considering efficiency, reliability, cost, and responsible resource use. We recognize that the right approach for one industry or material may not be appropriate for another.
          </div>
        </section>

        {/* SECTION 5: FROM AVAILABLE RESOURCES TO INDUSTRIAL APPLICATIONS */}
        <section className="p-8 sm:p-12 rounded-3xl bg-neutral-900 text-white border border-neutral-800 space-y-8">
          <div className="max-w-3xl space-y-3">
            <SectionOverline tone="orange" theme="inverse">
              Resource Recovery Paradigm
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              From Available Resources to Industrial Applications
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Many industrial and agricultural processes generate materials that can be used more effectively. Biomass residues, for example, may be suitable for fuel production or thermal applications when properly processed. Selected waste streams may also offer opportunities for material recovery and energy conversion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#008744]">Biomass Processing & Bio-Coal</div>
              <h3 className="text-lg font-bold text-white">Residues into High-Density Fuel</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Agricultural stalks, groundnut shells, bagasse, and forestry residues processed through drying and briquetting into dense solid fuels, reducing virgin coal consumption.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#F37021]">Gasification & Process Heating</div>
              <h3 className="text-lg font-bold text-white">Solid Biomass into Clean Producer Gas</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Controlled thermochemical conversion supplying combustible gas to ceramic kilns, chemical dryers, re-rolling mills, and furnaces with precise temperature management.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">Pyrolysis & Resource Conversion</div>
              <h3 className="text-lg font-bold text-white">End-of-Life Waste into Recoverable Products</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Processing discarded tyres and plastic waste without combustion, producing recovered oil, high-grade carbon black, and scrap steel for downstream circular industries.
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-4xl pt-2">
            Our work in biomass processing, industrial drying, gasification, briquetting, and pyrolysis reflects this practical focus on resource utilization. Each application requires appropriate technology, suitable feedstock, and careful consideration of its technical and economic feasibility. By developing solutions for different stages of industrial processing, Radhe Group aims to help businesses make informed choices about energy use, material preparation, and resource recovery.
          </p>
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
        <section className="relative p-8 sm:p-12 lg:p-16 rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 text-center space-y-6">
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

            <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={openContact}
                className="px-7 py-3.5 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>Initiate Technical Dialogue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleHomeClick}
                className="px-7 py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-700 cursor-pointer"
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
