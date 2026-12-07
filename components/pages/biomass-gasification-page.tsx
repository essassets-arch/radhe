"use client";

import { useEffect } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { ArrowLeft, ChevronRight, Phone, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface BiomassGasificationPageProps {
  onBackToHome?: () => void;
}

const faqs = [
  {
    question: "What is a biomass gasifier?",
    answer:
      "A biomass gasifier converts suitable biomass into a combustible gas through a thermochemical process using controlled gasification conditions.",
  },
  {
    question: "What is a biomass gasification plant used for?",
    answer:
      "Depending on its design, a plant can supply producer gas for compatible industrial heating, drying, furnace or kiln applications, and some systems can be engineered for power generation.",
  },
  {
    question: "What is the difference between hot gasification and cool-and-clean gasification?",
    answer:
      "Hot-gas systems may deliver gas at elevated temperature for compatible processes, while cool-and-clean systems add gas-cooling and cleaning stages when required by the downstream application.",
  },
  {
    question: "What affects biomass gasifier plant cost?",
    answer:
      "Capacity, feedstock quality, gas-cleaning requirements, automation, installation scope and integration with existing equipment are major cost factors.",
  },
  {
    question: "Can a biomass gasifier replace LPG, natural gas or furnace oil?",
    answer:
      "Potential fuel substitution depends on the process, required heat duty, fuel and gas quality, burner compatibility, safety and emissions requirements. A site-specific engineering assessment is needed.",
  },
  {
    question: "Can producer gas be used for power generation?",
    answer:
      "It can be used in appropriately designed power-generation systems, provided the gas quality and conditioning meet the equipment supplier’s requirements.",
  },
  {
    question: "How do I choose a biomass gasifier manufacturer in India?",
    answer:
      "Review the supplier’s application experience, fuel-suitability assessment, engineering scope, documented performance data, safety provisions, service support and references for comparable installations.",
  },
];

export function BiomassGasificationPage({ onBackToHome }: BiomassGasificationPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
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
      window.location.hash = "#";
      window.location.pathname = "/";
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0A0D0B] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      
      {/* Full Width Wrapper */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-8 sm:py-12 space-y-16 sm:space-y-24">

        {/* Minimal Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 sm:pb-5 border-b border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>Home</span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>Green Technologies</span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-medium">Biomass Gasification</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline>
            Clean Technology &middot; Radhe Group of Energy
          </SectionOverline>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Biomass Gasification Plant and Biomass Gasifier Solutions
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                Radhe Group offers biomass gasification solutions designed to convert suitable carbon-rich fuels into producer gas for selected industrial thermal applications and, where the system design supports it, power-generation applications. A biomass gasifier uses controlled gasification conditions to convert biomass or other approved feedstocks into a combustible gas that can be used in compatible burners, furnaces, dryers or energy systems. The right system depends on the fuel characteristics, required gas quality, operating temperature, end-use equipment and project objectives.
              </p>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Industrial Feasibility & Sizing
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe Group technical engineers to evaluate fuel properties, flame compatibility, and equipment retrofitting.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer text-center"
                >
                  Discuss Project
                </button>
                <a
                  href="tel:+912812924294"
                  className="w-full py-2 px-3 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-700 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3 w-3" />
                  <span>+91 281 2924294</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 2: WHAT IS BIOMASS GASIFICATION? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            What Is Biomass Gasification?
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              Biomass gasification is a thermochemical process in which biomass or another suitable carbonaceous feedstock is heated with a controlled amount of oxidizing agent—typically air, oxygen and/or steam—so that it is converted into a combustible gas mixture commonly called producer gas or syngas. Depending on the process and feedstock, this gas may contain carbon monoxide, hydrogen, methane, carbon dioxide, nitrogen, water vapour and trace contaminants.
            </p>
            <p>
              Unlike direct combustion, which primarily releases heat by burning fuel, gasification first converts part of the fuel into a gas that can be used in a suitably designed downstream system. Actual efficiency, emissions and operating costs depend on fuel moisture, feedstock preparation, plant configuration, gas cleaning, heat recovery and the final application.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: HOW DOES A BIOMASS GASIFIER WORK? */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              How Does a Biomass Gasifier Work?
            </h2>
            <p className="text-sm text-neutral-500">
              Four engineered stages from raw carbon-rich feedstock to clean combustible producer gas:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">STAGE 01</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                1. Feedstock preparation
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Biomass is selected and prepared to meet the system’s specified size, moisture and quality requirements.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">STAGE 02</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                2. Gasification
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                The prepared fuel is heated under controlled conditions with a limited supply of oxidizing agent, producing a combustible gas mixture.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">STAGE 03</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                3. Gas conditioning
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Depending on the design and application, the gas may be used hot, or cooled and cleaned to reduce particulates, tar and other contaminants.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">STAGE 04</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                4. End-use application
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Conditioned producer gas is supplied to compatible thermal equipment or another application for which the system has been engineered.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: BIOMASS GASIFICATION SYSTEMS FROM RADHE GROUP */}
        <section className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Biomass Gasification Systems from Radhe Group
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed bg-neutral-50 dark:bg-neutral-900/60 p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 max-w-4xl">
              Radhe Group’s legacy product descriptions identify three gasification configurations. Confirm current model availability, design details and performance claims with the technical team before publishing or quoting specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {/* System 1: UDHG */}
            <div className="flex flex-col justify-between rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 overflow-hidden">
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                  <img
                    src="./images/UDHG.jpeg"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "https://radhegroup.com/wp-content/uploads/2019/09/UDHG.jpeg";
                    }}
                    alt="UDHG basic hot biomass gasification system by Radhe Group"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    UDHG — Basic Hot Gasification
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    The UDHG configuration is described as a hot producer-gas system intended for compatible applications where the process can use hot gas without a separate gas-cooling and wet-scrubbing stage. Suitability depends on the fuel, gas contaminants, downstream equipment and the process requirements.
                  </p>
                </div>
              </div>
            </div>

            {/* System 2: UDCCG */}
            <div className="flex flex-col justify-between rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 overflow-hidden">
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                  <img
                    src="./images/UDCCG.jpg"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "https://radhegroup.com/wp-content/uploads/2019/09/UDCCG.jpg";
                    }}
                    alt="UDCCG cool and clean biomass gasification system by Radhe Group"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    UDCCG — Cool and Clean Gasification
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    The UDCCG configuration is described as a gas-cooling and cleaning system. Depending on the supplied design, gas treatment may include cooling and particulate or tar removal stages. The final gas quality and treatment train should be confirmed against the specific plant design and intended use.
                  </p>
                </div>
              </div>
            </div>

            {/* System 3: UDHF */}
            <div className="flex flex-col justify-between rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 overflow-hidden">
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                  <img
                    src="./images/UDHF.jpg"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "https://radhegroup.com/wp-content/uploads/2019/09/UDHF.jpg";
                    }}
                    alt="UDHF hot clean filtration biomass gasifier system by Radhe Group"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    UDHF — Hot Clean Filtration Gasification
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    The UDHF configuration is described as a hot-gas filtration approach intended to retain useful gas heat while reducing particulate carryover. Claims about tar removal, phenolic-water generation, emissions, automation or efficiency should be published only when supported by current technical documentation and test data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: INDUSTRIAL APPLICATIONS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Industrial Applications of Biomass Gasification
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              A biomass gasification plant may be considered for industrial sites that require process heat and can use producer gas safely and reliably. Potential applications—subject to fuel suitability, system design and engineering assessment—include:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              "Dryers and mineral-processing operations",
              "Industrial furnaces and kilns",
              "Ceramic and refractory manufacturing",
              "Selected steel and metal-processing applications",
              "Sponge iron and other high-temperature processes, where technically suitable",
              "Pharmaceutical, glass and other industrial facilities with compatible thermal systems",
              "Boilers and heating systems designed or modified for producer gas",
              "Power-generation systems specifically engineered for the gas quality and operating conditions",
            ].map((app, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-start gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
              >
                <span className="text-[#008744] font-bold text-base leading-none">•</span>
                <span>{app}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 6: THERMAL APPLICATIONS AND POWER GENERATION */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Biomass Gasifier for Thermal Applications and Power Generation
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white uppercase tracking-wider text-xs">
                Thermal Applications
              </h3>
              <p>
                For thermal applications, the gasifier and burner or furnace must be matched to the required heat duty, flame characteristics, gas pressure, gas temperature and process-control requirements.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white uppercase tracking-wider text-xs">
                Power Generation & Feasibility
              </h3>
              <p>
                For power generation, gas cleaning and conditioning requirements are typically more stringent and depend on the engine, turbine or other conversion technology. A feasibility assessment should consider feedstock availability, moisture, ash, contaminants, operating hours, auxiliary energy, emissions controls and maintenance.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 7: BENEFITS AND PROJECT CONSIDERATIONS */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Benefits and Project Considerations
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Potential benefits may include:
              </p>
              <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                <li className="flex items-start gap-3">
                  <span className="text-[#008744] font-bold">•</span>
                  <span>Using locally available biomass or other approved feedstocks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#008744] font-bold">•</span>
                  <span>Diversifying energy supply and reducing reliance on selected conventional fuels</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#008744] font-bold">•</span>
                  <span>Recovering or using process heat where the system layout allows</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#008744] font-bold">•</span>
                  <span>Supporting waste-to-energy or resource-efficiency objectives when feedstock and emissions are properly managed</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 p-6 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
              <h3 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Techno-Commercial Due Diligence
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Results are project-specific. Do not promise a fixed percentage of fuel savings, guaranteed payback, zero emissions or universal suitability. A techno-commercial assessment should compare delivered fuel costs, preparation and handling, plant investment, operating labour, maintenance, emissions controls, downtime and the cost of adapting existing equipment.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 8: PRODUCER GAS COMPOSITION AND HEATING VALUE */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Producer Gas Composition and Heating Value
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              Producer-gas composition varies with feedstock, gasifier design, operating conditions, gasifying agent and measurement basis. Older Radhe Group page content includes the following historical indicative values; these are not universal design guarantees and should not be published as current specifications without technical verification.
            </p>
          </div>

          {/* Full Width Responsive Table */}
          <div className="w-full border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                  <th className="py-3.5 px-4 sm:px-6 font-semibold text-neutral-800 dark:text-neutral-200">
                    Parameter in legacy content
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 font-semibold text-neutral-800 dark:text-neutral-200">
                    Historical indicative value
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200">
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30">
                  <td className="py-3 px-4 sm:px-6">Carbon monoxide (CO)</td>
                  <td className="py-3 px-4 sm:px-6 font-mono font-medium">20 ± 2%</td>
                </tr>
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30">
                  <td className="py-3 px-4 sm:px-6">Methane (CH₄)</td>
                  <td className="py-3 px-4 sm:px-6 font-mono font-medium">3 ± 1%</td>
                </tr>
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30">
                  <td className="py-3 px-4 sm:px-6">Hydrogen (H₂)</td>
                  <td className="py-3 px-4 sm:px-6 font-mono font-medium">18 ± 2%</td>
                </tr>
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30">
                  <td className="py-3 px-4 sm:px-6">Carbon dioxide (CO₂)</td>
                  <td className="py-3 px-4 sm:px-6 font-mono font-medium">6 ± 2%</td>
                </tr>
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30">
                  <td className="py-3 px-4 sm:px-6">Nitrogen (N₂)</td>
                  <td className="py-3 px-4 sm:px-6 font-mono font-medium">50 ± 5% (balance, as stated in legacy content)</td>
                </tr>
                <tr className="bg-neutral-50 dark:bg-neutral-900/70 font-semibold border-t-2 border-neutral-200 dark:border-neutral-800">
                  <td className="py-3.5 px-4 sm:px-6">Calorific value</td>
                  <td className="py-3.5 px-4 sm:px-6 font-mono text-[#008744]">Approximately 1,200–1,300 kcal/Nm³ (legacy reference)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-neutral-500 leading-relaxed italic max-w-4xl">
            Technical verification required: confirm whether gas composition is reported on a dry or wet basis, the reference temperature and pressure for Nm³, whether values are by volume, and the actual test conditions. Replace these figures with current, representative test results—or remove the table if validated data is unavailable.
          </p>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 9: WHAT DETERMINES BIOMASS GASIFIER PRICE AND PLANT COST? */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              What Determines Biomass Gasifier Price and Plant Cost?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              Biomass gasifier price and total plant cost depend on more than rated capacity. A reliable quotation generally requires information about:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Required thermal output or electrical power",
              "Feedstock type, availability, size, moisture, ash and calorific value",
              "Daily operating hours and annual operating schedule",
              "Required gas temperature, pressure, cleanliness and end-use specification",
              "Gas cooling, filtration, scrubbing and wastewater-treatment requirements, if applicable",
              "Feedstock storage, handling, conveying and preparation equipment",
              "Burner, furnace, boiler, dryer or power-generation integration",
              "Instrumentation, automation, safety systems, emissions compliance and installation scope",
            ].map((factor, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-start gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
              >
                <span className="text-[#008744] font-bold text-base leading-none">•</span>
                <span>{factor}</span>
              </div>
            ))}
          </div>

          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pt-2 max-w-4xl">
            For an application-specific estimate, share the fuel details, required output, end-use process, operating schedule and project location with Radhe Group. Any price or savings estimate should be based on a defined technical scope.
          </p>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
        <section id="faq" className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="w-full">
            <Accordion type="single" collapsible defaultValue="item-0" className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-none py-1">
                  <AccordionTrigger className="text-left py-4 text-sm sm:text-base font-medium text-neutral-900 dark:text-white hover:text-[#008744] hover:no-underline">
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

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 11: DISCUSS YOUR BIOMASS GASIFICATION PROJECT */}
        <section className="space-y-6 pb-6">
          <div className="p-8 sm:p-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-6">
            <div className="space-y-2.5 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                Discuss Your Biomass Gasification Project with Radhe Group
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Planning an industrial biomass gasification project? Share your feedstock details, process requirements, required heat or power output and operating schedule to help determine a suitable system configuration. Ask the Radhe Group team for a technical discussion and a project-specific proposal.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={openContact}
                className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer shadow-xs inline-flex items-center gap-2"
              >
                <span>Request Project Proposal</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="tel:+912812924294"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:text-[#008744] transition-colors py-2 px-3.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
              >
                <Phone className="h-3.5 w-3.5 text-neutral-500" />
                <span>+91 281 2924294</span>
              </a>
              <a
                href="mailto:info@radhegroup.com"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:text-[#008744] transition-colors py-2 px-3.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
              >
                <Mail className="h-3.5 w-3.5 text-neutral-500" />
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
