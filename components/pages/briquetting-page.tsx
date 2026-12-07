"use client";

import { useEffect } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { 
  ArrowLeft, 
  ChevronRight, 
  Phone, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Factory, 
  Wind, 
  Hammer, 
  Scissors, 
  MoveRight 
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface BriquettingPageProps {
  onBackToHome?: () => void;
}

const briquettingFaqs = [
  {
    question: "What is a biomass briquetting machine?",
    answer:
      "A biomass briquetting machine compresses prepared, suitable biomass material into solid briquettes. Performance depends on feedstock, moisture, particle size, machine configuration and operating conditions.",
  },
  {
    question: "What is included in a biomass briquetting plant?",
    answer:
      "A plant may include a briquetting machine, biomass dryer, shredder, hammer mill, conveyors and other material-handling equipment. The final arrangement depends on feedstock and production requirements.",
  },
  {
    question: "Which raw materials can be used for biomass briquettes?",
    answer:
      "Selected agricultural residues, wood-processing residues and other biomass materials may be suitable. Each feedstock should be assessed for moisture, particle size, composition and fuel-quality requirements before production.",
  },
  {
    question: "Do biomass briquettes require drying before production?",
    answer:
      "Drying may be required when incoming material moisture is outside the operating range for the briquetting process. The need and dryer size depend on the feedstock and target production rate.",
  },
  {
    question: "How do I select a biomass briquetting machine in India?",
    answer:
      "Compare feedstock compatibility, documented capacity, power requirements, preparation equipment, briquette specifications, maintenance needs and technical support. Ask the manufacturer to confirm performance for your actual material.",
  },
  {
    question: "What details should I provide when requesting a quotation?",
    answer:
      "Share the raw material type, approximate moisture, available quantity, required production capacity, project location and intended use of the briquettes. Photos or sample material details can also help with an initial assessment.",
  },
];

export function BriquettingPage({ onBackToHome }: BriquettingPageProps) {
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
      
      {/* Full Width Container */}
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
            <span className="text-neutral-900 dark:text-white font-medium">Biomass Briquetting Technology</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline>
            Renewable Solid Fuel &middot; Radhe Engineering Co.
          </SectionOverline>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Biomass Briquetting Plant and Machine Manufacturer in India
              </h1>
              <div className="space-y-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                <p>
                  Radhe Engineering Co., a core company of Radhe Group, works in renewable energy technology with a focus on biomass energy, research and development, manufacturing and project solutions. Since 1995, the company has built experience in helping businesses explore ways to convert suitable biomass and agricultural residues into useful solid fuel.
                </p>
                <p>
                  A biomass briquetting plant converts prepared biomass materials into compact briquettes that are easier to handle, store and transport. For businesses with access to suitable agro-waste or other biomass residues, briquetting can provide a way to turn loose material into a more uniform solid fuel. The right plant configuration depends on the feedstock, moisture content, particle size, required production capacity and intended fuel application.
                </p>
                <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400">
                  Radhe Engineering Co. offers biomass processing equipment and plant solutions, including biomass briquetting plant models identified as Jumbo 90, Supreme 70 and Super 60, along with supporting equipment such as biomass dryers, hammer mills, shredders and belt conveyor loaders. Buyers should confirm current model specifications, capacities and configuration options with the company.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Briquetting Plant Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe Engineering Co. to evaluate agro-waste availability, machine model selection, and plant project requirements.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer text-center"
                >
                  Request Plant Details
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

        {/* SECTION 2: WHAT IS BIOMASS BRIQUETTING? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            What Is Biomass Briquetting?
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              Biomass briquetting is a process in which suitable biomass material is prepared and compressed into dense, solid briquettes. Depending on the feedstock and process design, raw material may need to be dried, shredded, crushed or screened before it reaches the briquetting machine. Consistent feed preparation helps the plant operate more reliably and supports more consistent briquette quality.
            </p>
            <p>
              Biomass briquettes may be produced from selected agricultural residues, wood-processing residues and other suitable biomass materials. The suitability of any feedstock should be checked before production because moisture, particle size, ash content, composition and material behaviour can affect machine performance and fuel characteristics.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: FROM RAW MATERIAL TO FINISHED BRIQUETTES */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Biomass Briquetting Plant: From Raw Material to Finished Briquettes
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl leading-relaxed">
              A complete biomass briquetting plant is more than a single briquette machine. It typically includes the equipment needed to prepare, move and condition the raw material before compression. The exact arrangement depends on the material available and the production target.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                step: "01",
                title: "Raw Material Handling",
                desc: "Biomass residues are received and checked for suitability, moisture, and contamination.",
              },
              {
                step: "02",
                title: "Size Reduction",
                desc: "A biomass shredder or hammer mill may be used to achieve a suitable particle size.",
              },
              {
                step: "03",
                title: "Moisture Adjustment",
                desc: "A biomass dryer may be required when feedstock moisture is outside the machine's operating range.",
              },
              {
                step: "04",
                title: "Material Conveying",
                desc: "Belt conveyors or other handling equipment move prepared material through the line.",
              },
              {
                step: "05",
                title: "Briquetting",
                desc: "The biomass briquetting machine compresses prepared material into solid bio-coal briquettes.",
              },
              {
                step: "06",
                title: "Product Handling",
                desc: "Finished briquettes are collected, cooled, and stored as required by the process.",
              },
            ].map((st) => (
              <div
                key={st.step}
                className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2.5"
              >
                <span className="text-xs font-mono font-bold text-[#008744]">STEP {st.step}</span>
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
            <strong className="text-neutral-900 dark:text-white">Process Assessment Note:</strong> Not every installation requires the same equipment. A site-specific assessment should establish whether drying, screening, size reduction, storage or additional handling equipment is needed.
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: PLANT MODELS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Biomass Briquetting Machines and Plant Models
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              Selecting a biomass briquette machine begins with the raw material and the production requirement. The machine must be matched to the type of biomass, prepared particle size, moisture level, desired output and planned operating schedule. Plant layout, power availability, maintenance access and downstream fuel handling are also important.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">HEAVY COMMERCIAL MODEL</span>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Jumbo 90</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                High-capacity industrial briquetting model engineered for sustained commercial output and continuous agro-residue processing.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">MID-SCALE INDUSTRIAL MODEL</span>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Supreme 70</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Balanced briquetting unit designed for medium-scale operations, offering flexible throughput and reliable operational economics.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">COMPACT INDUSTRIAL MODEL</span>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Super 60</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Compact footprint briquetting machine ideal for captive factory waste recycling, agricultural clusters, and decentralized installations.
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-4xl">
            Radhe Engineering Co. lists the Jumbo 90, Supreme 70 and Super 60 among its biomass briquetting plant offerings. For an accurate comparison, prospective buyers should request the latest technical datasheets and confirm capacity, power requirements, feedstock compatibility, briquette dimensions and operating conditions for each model.
          </p>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: SUPPORTING EQUIPMENT */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Supporting Biomass Briquetting Equipment
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl">
              Turnkey plant integration relies on coordinated material conditioning, particle sizing, and material transfer systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">EQUIPMENT 01</span>
                <Wind className="h-4 w-4 text-neutral-400" />
              </div>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Biomass Dryer</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A biomass dryer reduces moisture in feedstock before briquetting when drying is required. Moisture control can affect material handling, machine operation and the consistency of finished briquettes. Dryer selection depends on the material, initial and target moisture, throughput and available heat source.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">EQUIPMENT 02</span>
                <Hammer className="h-4 w-4 text-neutral-400" />
              </div>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Biomass Hammer Mill</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A biomass hammer mill reduces material size so it can be handled and processed more consistently. The appropriate setup depends on feedstock hardness, fibre content, required particle size and the condition of incoming material.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">EQUIPMENT 03</span>
                <Scissors className="h-4 w-4 text-neutral-400" />
              </div>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Biomass Shredder</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A biomass shredder breaks larger or bulky biomass residues into smaller pieces for subsequent processing. It should be selected according to feedstock size, structure and throughput requirements.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">EQUIPMENT 04</span>
                <MoveRight className="h-4 w-4 text-neutral-400" />
              </div>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Belt Conveyor Loader</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A belt conveyor loader transfers material between equipment and process stages. Correct conveyor selection supports steady material flow and helps integrate preparation, briquetting and finished-product handling.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 6: BIOMASS BRIQUETTES AS SOLID FUEL */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Biomass Briquettes as a Solid Fuel
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              Biomass briquettes are compact solid fuels made from suitable biomass residues. Compared with loose residues, briquettes can be easier to handle and store when produced and stored under appropriate conditions. Their fuel performance depends on feedstock composition, moisture, density, ash content and other quality parameters.
            </p>
            <div className="space-y-3">
              <p>
                Potential feedstocks include selected agricultural residues and other biomass by-products, subject to local availability and technical suitability. Before planning production, businesses should assess the consistency of raw material supply, seasonal variations, storage needs, briquette quality requirements and the needs of the intended end user.
              </p>
              <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                <strong className="text-neutral-900 dark:text-white">Compatibility Check:</strong> Briquettes are not automatically suitable for every boiler or combustion system. Buyers should confirm fuel specifications and compatibility with the equipment in which briquettes will be used.
              </div>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 7: WHY CONSIDER RADHE ENGINEERING CO. */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Why Consider Radhe Engineering Co. for Biomass Briquetting?
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              Radhe Engineering Co. states that its work in renewable energy and biomass technology dates to 1995, with an emphasis on research and development, manufacturing and helping customers make productive use of suitable waste materials. The company's stated vision is to provide value-added solutions that combine technical knowledge, process understanding and long-term customer relationships.
            </p>
            <p>
              When evaluating a biomass briquetting machine manufacturer, buyers should look beyond the machine name or advertised output. Ask for clear technical specifications, feedstock trials where appropriate, installation requirements, utility consumption, maintenance guidance, spare-parts availability and support arrangements. These details help determine whether a proposed plant is suitable for the customer's real operating conditions.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 8: HOW TO CHOOSE A PLANT */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              How to Choose a Biomass Briquetting Plant
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              Systematic project evaluation ensures reliable production, correct power matching, and consistent briquette density.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {[
              "Identify the feedstock and confirm that it is suitable for briquetting.",
              "Measure or test the raw material's moisture, particle size and composition.",
              "Define the required production capacity and operating hours.",
              "Confirm whether a dryer, shredder, hammer mill or other preparation equipment is needed.",
              "Review power, heat, floor-space, storage and material-handling requirements.",
              "Discuss briquette size, density, quality testing and intended end use.",
              "Request current specifications, installation details, service terms and a project-specific quotation.",
            ].map((crit, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-start gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
              >
                <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0 mt-0.5" />
                <span>{crit}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 9: FAQS */}
        <section id="faq" className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Frequently Asked Questions About Biomass Briquetting
          </h2>
          <div className="w-full">
            <Accordion type="single" collapsible defaultValue="item-0" className="divide-y divide-neutral-200 dark:border-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
              {briquettingFaqs.map((faq, index) => (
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

        {/* SECTION 10: DISCUSS YOUR PROJECT */}
        <section className="space-y-6 pb-6">
          <div className="p-8 sm:p-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-6">
            <div className="space-y-2.5 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                Discuss Your Biomass Briquetting Project
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Planning to manufacture biomass fuel briquettes from agricultural residues or other suitable biomass? Contact Radhe Engineering Co. to discuss your raw material, target capacity and plant requirements. The team can help identify the information needed to evaluate a suitable briquetting setup and supporting equipment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={openContact}
                className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer shadow-xs inline-flex items-center gap-2"
              >
                <span>Request Biomass Briquetting Plant Details / Discuss Your Project</span>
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
