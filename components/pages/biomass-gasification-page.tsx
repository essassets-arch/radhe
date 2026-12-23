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
  Flame,
  TrendingDown,
  ShieldCheck,
  Leaf,
  Recycle,
  Gauge,
  Award,
  Factory,
  FlaskConical,
  CheckCircle2,
} from "lucide-react";

interface BiomassGasificationPageProps {
  onBackToHome?: () => void;
}

const GASIFICATION_SYSTEMS = [
  {
    code: "01",
    tag: "UDHG",
    title: "UDHG – Basic Hot Gasification",
    image: "/images/UDHG.jpeg",
    fallbackImage: "https://radhegroup.com/wp-content/uploads/2019/09/UDHG.jpeg",
    alt: "UDHG basic hot gasification plant by Radhe Group",
    accent: "#008744",
    paragraphs: [
      "UDHG is a basic updraft hot gasification technology in which the producer gas generated from the gasifier is supplied directly to the application without a dedicated gas-cleaning or scrubbing system.",
      "This technology is suitable for industrial applications where dust in the producer gas does not adversely affect the final product or manufacturing process, such as mineral drying and certain steel rolling mill applications.",
    ],
  },
  {
    code: "02",
    tag: "UDCCG",
    title: "UDCCG – Cool and Clean Gasification",
    image: "/images/UDCCG.jpg",
    fallbackImage: "https://radhegroup.com/wp-content/uploads/2019/09/UDCCG.jpg",
    alt: "UDCCG cool and clean gasification plant with Wet ESP by Radhe Group",
    accent: "#0284C7",
    paragraphs: [
      "In this gasification system, hot producer gas exits from the top of the gasifier and passes through multiple cleaning and cooling stages.",
      "The gas treatment process includes water scrubbing, indirect cooling and cleaning, followed by a wet electrostatic precipitator (Wet ESP). These stages help remove tar, moisture, and carbon particulates, producing cleaner gas suitable for industrial applications that require controlled gas quality.",
    ],
  },
  {
    code: "03",
    tag: "UDHF",
    title: "UDHF – Ultimate Hot Clean Filtration Gasification",
    image: "/images/UDHF.jpg",
    fallbackImage: "https://radhegroup.com/wp-content/uploads/2019/09/UDHF.jpg",
    alt: "UDHF ultimate hot clean filtration gasification system by Radhe Group",
    accent: "#F37021",
    paragraphs: [
      "UDHF is an advanced, modified updraft hot gasification technology developed to overcome several limitations of conventional gasification systems. It combines the advantages of hot and cold gasification technologies through an advanced hot gas-cleaning and filtration process.",
      "This technology is designed to deliver tar-free and phenolic-water-free operation, precise automation, and improved energy efficiency. It provides a reliable solution for industries requiring clean producer gas while retaining the benefits of hot gas utilization.",
    ],
  },
];

const TARGET_INDUSTRIES = [
  "Ceramic Industry",
  "Steel Industry",
  "Mineral Processing Industry",
  "Sponge Iron Industry",
  "Pharmaceutical Industry",
  "Glass Industry",
  "Refractory Industry",
  "Chemical and Process Industries",
  "Industrial Drying Applications",
  "Other Fuel-Intensive Manufacturing Industries",
];

const KEY_BENEFITS = [
  {
    title: "Reduce Production Costs",
    desc: "Replace expensive conventional fuels with more economical biomass or coal-based producer gas, subject to fuel availability and operating economics.",
    icon: TrendingDown,
    color: "#008744",
  },
  {
    title: "Conserve Fossil Fuels",
    desc: "Reduce dependence on rapidly depleting conventional fossil fuel resources.",
    icon: ShieldCheck,
    color: "#0284C7",
  },
  {
    title: "Utilize Alternative Fuels",
    desc: "Make productive use of biomass, agricultural residues, and other suitable carbonaceous materials.",
    icon: Recycle,
    color: "#F37021",
  },
  {
    title: "Environmental Benefits",
    desc: "Support better resource utilization and potentially reduce the environmental impact of industrial energy consumption.",
    icon: Leaf,
    color: "#008744",
  },
  {
    title: "Improve Energy Efficiency",
    desc: "Convert solid fuels into combustible producer gas for industrial heating applications.",
    icon: Gauge,
    color: "#0284C7",
  },
  {
    title: "Competitive Advantage",
    desc: "Optimize energy expenses and improve long-term manufacturing cost efficiency.",
    icon: Award,
    color: "#E31E24",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Fuel Feeding",
    desc: "Suitable biomass, coal, or other carbonaceous materials are fed into the gasifier.",
  },
  {
    step: "02",
    title: "Thermochemical Conversion",
    desc: "The fuel undergoes controlled high-temperature reactions with a limited supply of oxygen and steam.",
  },
  {
    step: "03",
    title: "Producer Gas Generation",
    desc: "The gasification process generates combustible gases, primarily carbon monoxide, hydrogen, and methane.",
  },
  {
    step: "04",
    title: "Gas Treatment",
    desc: "Depending on the selected technology, the producer gas may undergo cleaning, cooling, and filtration.",
  },
  {
    step: "05",
    title: "Industrial Application",
    desc: "The generated producer gas is supplied to the industrial combustion system to provide the required heat energy.",
  },
  {
    step: "06",
    title: "Combustion System Modification",
    desc: "Certain modifications to the existing burner and combustion system may be required to accommodate producer gas.",
  },
];

const GAS_COMPOSITION = [
  { parameter: "Carbon Monoxide (CO)", value: "20 ± 2%", barPct: 40, color: "#008744" },
  { parameter: "Methane (CH₄)", value: "3 ± 1%", barPct: 10, color: "#F37021" },
  { parameter: "Hydrogen (H₂)", value: "18 ± 2%", barPct: 36, color: "#0284C7" },
  { parameter: "Carbon Dioxide (CO₂)", value: "6 ± 2%", barPct: 16, color: "#64748B" },
  { parameter: "Nitrogen (N₂)", value: "50 ± 5% (Balance)", barPct: 86, color: "#94A3B8" },
];

const CHEMICAL_REACTIONS = [
  {
    num: "01",
    name: "Combustion Reaction",
    equation: (
      <>
        C + O<sub>2</sub> → CO<sub>2</sub> + Heat
      </>
    ),
    desc: "Carbon reacts with oxygen to produce carbon dioxide and release heat, providing energy for other gasification reactions.",
    accent: "#E31E24",
  },
  {
    num: "02",
    name: "Water-Gas Reaction",
    equation: (
      <>
        C + H<sub>2</sub>O + Heat → CO + H<sub>2</sub>
      </>
    ),
    desc: "Carbon reacts with steam to produce carbon monoxide and hydrogen.",
    accent: "#0284C7",
  },
  {
    num: "03",
    name: "Water-Gas Shift Reaction",
    equation: (
      <>
        CO + H<sub>2</sub>O → CO<sub>2</sub> + H<sub>2</sub> + Heat
      </>
    ),
    desc: "Carbon monoxide reacts with steam to produce carbon dioxide and additional hydrogen.",
    accent: "#008744",
  },
  {
    num: "04",
    name: "Boudouard Reaction",
    equation: (
      <>
        C + CO<sub>2</sub> + Heat → 2CO
      </>
    ),
    desc: "Carbon dioxide reacts with carbon to produce carbon monoxide at elevated temperatures.",
    accent: "#F37021",
  },
  {
    num: "05",
    name: "Methanation Reaction",
    equation: (
      <>
        C + 2H<sub>2</sub> → CH<sub>4</sub> + Heat
      </>
    ),
    desc: "Carbon reacts with hydrogen to produce methane.",
    accent: "#10B981",
  },
];

// Curated 5 essential FAQs as requested
const FAQS = [
  {
    question: "1. What is biomass and coal gasification?",
    answer:
      "Biomass and coal gasification is a thermochemical process that converts solid fuels, such as biomass, agricultural waste, and coal, into combustible producer gas or syngas. This gas can be used as an alternative energy source for industrial heating applications.",
  },
  {
    question: "2. Which fuels can be used in a gasification plant?",
    answer:
      "Depending on the gasifier design and fuel specifications, suitable fuels include coal, wood chips, biomass, agro-industrial waste, agricultural residues, and other suitable carbonaceous solid fuels that meet specified requirements for moisture, particle size, ash content, and calorific value.",
  },
  {
    question: "3. Can producer gas replace LPG, CNG, and furnace oil?",
    answer:
      "Yes. Producer gas can replace or partially substitute conventional fuels such as LPG, CNG, furnace oil, and HSD in suitable industrial heating applications. However, burner modifications and combustion system adjustments are generally required.",
  },
  {
    question: "4. What is the difference between UDHG, UDCCG, and UDHF?",
    answer:
      "The three technologies differ primarily in their producer gas treatment methods: UDHG provides direct utilization of hot producer gas without a dedicated gas-cleaning system; UDCCG uses gas cooling, water scrubbing, indirect cleaning, and Wet ESP technology; and UDHF uses advanced hot gas filtration technology designed for tar-free and phenolic-water-free operation.",
  },
  {
    question: "5. Does gasification technology require modifications to existing industrial burners?",
    answer:
      "Yes. Existing combustion systems may require modifications to accommodate producer gas because its calorific value (typically 1,200–1,300 kcal/Nm³) and combustion characteristics differ from conventional fuels. Burner design, air-to-fuel ratio, gas pressure, and combustion controls should be evaluated before installation.",
  },
];

export function BiomassGasificationPage({ onBackToHome }: BiomassGasificationPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Biomass & Coal Gasification Plant Manufacturer | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Explore advanced biomass and coal gasification technology for industrial applications. Discover UDHG, UDCCG and UDHF solutions for alternative industrial fuels."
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
            <span className="text-neutral-900 dark:text-white font-semibold">Biomass / Coal Gasification</span>
          </div>
        </nav>

        {/* SECTION 1: HERO & TECHNOLOGY OVERVIEW */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Biomass / Coal Gasification Technology &middot; Radhe Group of Energy
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Biomass / Coal{" "}
                <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] bg-clip-text text-transparent">
                  Gasification
                </span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  Gasification is a thermochemical process that converts organic materials, fossil fuels, agricultural solid waste, and biomass-based carbonaceous materials into a combustible gaseous fuel known as{" "}
                  <strong className="text-neutral-950 dark:text-white font-semibold">Producer Gas or Syngas</strong>. This gas primarily consists of carbon monoxide (CO), hydrogen (H<sub>2</sub>), methane (CH<sub>4</sub>), carbon dioxide (CO<sub>2</sub>), and nitrogen (N<sub>2</sub>).
                </p>
                <p>
                  The process takes place at high temperatures in a controlled environment with a limited supply of oxygen and, in some cases, steam. Unlike conventional combustion, gasification converts solid fuel into a useful gaseous energy source that can be used in various industrial heating applications.
                </p>
                <p>
                  One of the major advantages of gasification technology is its ability to utilize relatively low-cost fuels, such as biomass and coal, as alternatives to conventional industrial fuels like LPG, CNG, furnace oil, and high-speed diesel (HSD).
                </p>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Historically, coal gasification was used to produce coal gas for lighting, heating, and cooking. With increasing fossil fuel prices and the growing demand for alternative energy solutions, gasification technology has gained significant importance across industries worldwide. Today, gasification is an established technology for industrial energy applications, offering opportunities to reduce fuel costs, utilize alternative fuels, and improve resource efficiency.
                </p>
              </div>
            </div>

            {/* Right Technical Summary & CTA Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  System Snapshot
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#008744]">
                  <Flame className="h-3.5 w-3.5" /> Thermal Fuel
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800">
                  <div className="text-lg sm:text-xl font-black text-[#008744] leading-tight">
                    1,200–1,300
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 mt-0.5">
                    kcal/Nm³ Typical CV
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800">
                  <div className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white leading-tight">
                    3 Systems
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 mt-0.5">
                    UDHG · UDCCG · UDHF
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0" />
                  <span>Replaces LPG, CNG, Furnace Oil &amp; HSD</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <span>Biomass, Coal &amp; Agro-Waste Compatible</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0" />
                  <span>Turnkey Industrial Heating Integration</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Request Technical Consultation</span>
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

        {/* SECTION 2: OUR GASIFICATION TECHNOLOGIES (UDHG, UDCCG, UDHF) */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2 max-w-3xl">
              <SectionOverline>Proprietary Configurations</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Gasification Technologies
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                We offer three different gasification technologies designed to meet the specific requirements of various industrial applications.
              </p>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 shrink-0">
              UDHG &middot; UDCCG &middot; UDHF
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {GASIFICATION_SYSTEMS.map((sys) => (
              <article
                key={sys.tag}
                className="group relative flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                {/* Top color strip */}
                <span
                  className="absolute top-0 left-0 right-0 h-1 z-10 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: sys.accent }}
                  aria-hidden="true"
                />

                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
                    <img
                      src={assetUrl(sys.image)}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = sys.fallbackImage;
                      }}
                      alt={sys.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider text-white shadow-md"
                      style={{ backgroundColor: sys.accent }}
                    >
                      {sys.code} &middot; {sys.tag}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white leading-snug group-hover:text-[#008744] transition-colors">
                      {sys.title}
                    </h3>
                    {sys.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={openContact}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#008744] hover:text-[#007038] transition-colors cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 3: WHO CAN BENEFIT FROM GASIFICATION TECHNOLOGY? */}
        <section className="p-6 sm:p-10 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Industrial Sectors</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Who Can Benefit from Gasification Technology?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Gasification technology is suitable for industries that consume large quantities of conventional fuels such as LPG, CNG, furnace oil (FO), high-speed diesel (HSD), and pet coke. It can be an effective alternative fuel solution for the following industries:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {TARGET_INDUSTRIES.map((industry, idx) => (
              <div
                key={industry}
                className="group p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/90 dark:border-neutral-800 shadow-xs hover:border-[#008744]/50 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between">
                  <Factory className="h-4 w-4 text-[#008744]" />
                  <span className="text-[10px] font-mono font-bold text-neutral-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-[#008744] transition-colors">
                  {industry}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: WHY CHOOSE BIOMASS / COAL GASIFICATION? */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Key Benefits</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Why Choose Biomass / Coal Gasification?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Gasification technology offers several benefits to industries looking to optimize their energy consumption and reduce production costs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {KEY_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="group p-6 rounded-2xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#008744]/40"
                >
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: `${benefit.color}15`,
                      color: benefit.color,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: HOW DOES GASIFICATION WORK? */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <SectionOverline>Process Architecture</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              How Does Gasification Work?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Gasification technology converts low-cost solid fuels into combustible producer gas, which can be used as an alternative to expensive conventional industrial fuels.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-2.5 hover:border-[#008744]/50 transition-colors"
              >
                <span className="inline-block text-xs font-mono font-bold text-[#008744] bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md">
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
        </section>

        {/* SECTION 6: TYPICAL PRODUCER GAS CHARACTERISTICS */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <SectionOverline>Gas Specifications</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Typical Producer Gas Characteristics
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Calorific Value Highlight Card */}
            <div className="lg:col-span-4 p-7 sm:p-8 rounded-2xl bg-gradient-to-br from-[#008744] via-[#059669] to-[#0284C7] text-white flex flex-col justify-between space-y-6 shadow-lg">
              <div className="space-y-3">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
                  Typical Producer Gas Calorific Value
                </span>
                <div className="text-4xl sm:text-5xl font-black tracking-tight leading-none tabular-nums">
                  1,200–1,300
                </div>
                <div className="text-sm font-semibold text-white/95">
                  kcal/Nm³ <span className="font-normal text-white/80">(as per typical stated composition)</span>
                </div>
              </div>

              <p className="text-xs text-white/85 leading-relaxed pt-4 border-t border-white/20">
                Note: Actual gas composition and calorific value may vary depending on the fuel type, moisture content, gasifier operating conditions, and process configuration.
              </p>
            </div>

            {/* Composition Table */}
            <div className="lg:col-span-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                      <th className="py-3.5 px-5 sm:px-6 font-bold text-neutral-900 dark:text-white">
                        Parameter
                      </th>
                      <th className="py-3.5 px-5 sm:px-6 font-bold text-neutral-900 dark:text-white">
                        Typical Value
                      </th>
                      <th className="py-3.5 px-5 sm:px-6 font-bold text-neutral-900 dark:text-white hidden sm:table-cell w-40">
                        Relative Share
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-neutral-800 dark:text-neutral-200">
                    {GAS_COMPOSITION.map((row) => (
                      <tr key={row.parameter} className="hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40">
                        <td className="py-3.5 px-5 sm:px-6 font-medium">{row.parameter}</td>
                        <td className="py-3.5 px-5 sm:px-6 font-mono font-semibold">{row.value}</td>
                        <td className="py-3.5 px-5 sm:px-6 hidden sm:table-cell">
                          <div className="h-2 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${row.barPct}%`, backgroundColor: row.color }}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-emerald-50/60 dark:bg-emerald-950/30 font-bold border-t-2 border-neutral-200 dark:border-neutral-800">
                      <td className="py-3.5 px-5 sm:px-6 text-neutral-950 dark:text-white">Calorific Value</td>
                      <td className="py-3.5 px-5 sm:px-6 font-mono text-[#008744]" colSpan={2}>
                        1,200–1,300 kcal/Nm³
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: WHAT IS GASIFICATION & MAIN CHEMICAL REACTIONS */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-neutral-950 text-white border border-neutral-800 overflow-hidden space-y-8 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#008744]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#0284C7]/15 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SectionOverline tone="light" theme="inverse">
                Thermochemical Science
              </SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
                What Is Gasification?
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Gasification is a thermochemical conversion process in which carbonaceous materials, including coal, biomass, agricultural residues, and other suitable organic waste, are converted into a combustible gaseous fuel. This conversion takes place at elevated temperatures under controlled conditions with a limited supply of oxygen and/or steam.
              </p>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                The resulting producer gas or syngas contains combustible components such as carbon monoxide, hydrogen, and methane. Unlike direct combustion, which converts most of the fuel into heat, gasification first converts the solid fuel into a gaseous energy carrier that can subsequently be used in industrial combustion systems.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
                <FlaskConical className="h-4 w-4" />
                <span>Main Chemical Reactions in the Gasification Process</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CHEMICAL_REACTIONS.map((rxn, idx) => (
                  <div
                    key={rxn.num}
                    className={`p-4 sm:p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-2.5 ${
                      idx === CHEMICAL_REACTIONS.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">{rxn.name}</span>
                      <span
                        className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: `${rxn.accent}33`, color: rxn.accent }}
                      >
                        {rxn.num}
                      </span>
                    </div>
                    <div className="px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 font-mono text-xs sm:text-sm font-bold text-emerald-300 tracking-wide">
                      {rxn.equation}
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {rxn.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-neutral-400">
                These reactions collectively contribute to the formation of combustible producer gas.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 8: FREQUENTLY ASKED QUESTIONS (5 QUESTIONS) */}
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
              {FAQS.map((faq, index) => (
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

        {/* SECTION 9: BOTTOM CTA */}
        <section className="pb-4">
          <div className="relative p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 overflow-hidden space-y-6">
            <div className="space-y-3 max-w-3xl">
              <SectionOverline>Start Your Fuel Transition</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                Looking for an Efficient Alternative to Conventional Industrial Fuels?
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Reduce your dependence on expensive conventional fuels with advanced biomass and coal gasification technology. Our gasification solutions are designed to help industries explore alternative fuel options, optimize energy consumption, and improve production cost efficiency. Contact us today to discuss your industrial fuel requirements and find the right gasification solution for your application.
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
