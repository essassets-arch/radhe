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
  Wind, 
  RotateCw, 
  Layers, 
  Waves,
  Zap, 
  SlidersHorizontal 
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface DryingPageProps {
  onBackToHome?: () => void;
}

const dryingFaqs = [
  {
    question: "What is an industrial dryer used for?",
    answer:
      "An industrial dryer removes moisture from materials to prepare them for storage, handling or further processing. The suitable design depends on the material, moisture target, throughput and process conditions.",
  },
  {
    question: "Which dryer is suitable for biomass?",
    answer:
      "Rotary, paddle, flash and fluidized bed dryers may suit different biomass materials. The right option depends on particle size, moisture content, heat sensitivity, throughput and the required final moisture.",
  },
  {
    question: "What is the difference between co-current and counter-current rotary drying?",
    answer:
      "In co-current drying, the gas and material move in the same direction. In counter-current drying, they move in opposite directions. The best arrangement depends on heat transfer, product-temperature limits and material properties.",
  },
  {
    question: "Can a rotary drum dryer dry sawdust and wood chips?",
    answer:
      "A rotary drum dryer may be suitable for sawdust, wood chips and other compatible materials, provided its design matches the feedstock, moisture range, throughput and product requirements.",
  },
  {
    question: "What information is needed to select a biomass drying system?",
    answer:
      "Key details include the feedstock type, inlet and target moisture, particle size, required throughput, available heat source, site conditions and dust or emissions-control requirements.",
  },
  {
    question: "Does every industrial dryer need exhaust-gas treatment?",
    answer:
      "Not every system has the same exhaust requirements. Treatment depends on the heat source, material, emissions, dust characteristics and local regulations. These factors should be evaluated for each installation.",
  },
];

export function DryingPage({ onBackToHome }: DryingPageProps) {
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
            <span className="text-neutral-900 dark:text-white font-medium">Industrial Drying Technology</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline>
            Thermal Engineering &middot; Radhe Group of Energy
          </SectionOverline>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Industrial Drying Technology and Systems
              </h1>
              <div className="space-y-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                <p>
                  Choosing the right industrial drying system starts with understanding the material to be dried. Moisture content, particle size, bulk density, heat sensitivity and material flow all affect how a dryer should be designed and operated. A system that works well for one material may not be the right choice for another.
                </p>
                <p>
                  At Radhe Group, drying technology is selected with consideration for the customer's material, production requirements, energy use, safety and operating costs. Drawing on experience in thermal systems, renewable energy and research and development, the team evaluates suitable drying methods according to the needs of each application.
                </p>
                <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400">
                  Industrial dryers are used to reduce moisture in materials before storage, handling, combustion, briquetting, pelletizing or further processing. Depending on the feedstock and process, suitable applications may include biomass, wood chips, sawdust, agricultural residues and other industrial materials. Final selection should be based on material testing and process requirements rather than the name of the material alone.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Custom Drying Assessment
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe Group engineers to evaluate material characteristics, throughput targets, and thermodynamic heating methods for your project.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer text-center"
                >
                  Discuss Your Drying Project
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

        {/* SECTION 2: WHAT SHOULD BE CONSIDERED */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              What Should Be Considered When Selecting an Industrial Dryer?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              Dryer design involves more than choosing a heat source. The moisture level of the incoming material, the required final moisture, throughput, particle size, bulk density, flowability and temperature sensitivity all influence the design. The required heat-transfer method and the way air or process gas moves through the equipment are also important.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#008744]" />
                Airflow Arrangement & Thermodynamics
              </h3>
              <p>
                Airflow can be arranged in different ways. In a co-current rotary dryer, the gas and material move in the same direction. This brings the wettest material into contact with the hottest incoming gas and can help control the temperature of the dried product. In a counter-current rotary dryer, gas and material move in opposite directions. This arrangement can offer thermal advantages in suitable applications where the material and product-temperature requirements allow it.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Wind className="h-4 w-4 text-[#008744]" />
                Operational & Environmental Factors
              </h3>
              <p>
                A practical assessment should consider energy efficiency, emissions and exhaust treatment, fire and dust risks, maintenance access, available floor space, utilities and the consistency of the final product. These factors help determine which drying technology is appropriate for the plant.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: ROTARY DRYER AND ROTARY DRUM DRYER */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Rotary Dryer and Rotary Drum Dryer
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
              <p>
                A rotary dryer is a rotating cylindrical drum, usually installed at a slight incline. Wet material enters at one end and moves through the drum as it rotates. Internal flights lift and shower the material through the drying gas, improving contact between the material and the heat source. The material gradually moves toward the discharge end as moisture is removed.
              </p>
              <p>
                Rotary drum dryers are used in a range of industrial applications where the material can be handled in a rotating drum. Depending on the design and feedstock, they may be considered for biomass, wood chips, sawdust and selected agricultural residues. The correct drum size, airflow, temperature and residence time depend on the material's initial moisture and required final condition.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">CONFIGURATION A</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                Co-current Rotary Drying
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                In co-current operation, the hot drying gas and wet material travel in the same direction. The wettest feed encounters the hottest gas near the inlet, where rapid initial moisture removal can take place. As the gas cools along the drum, the product is exposed to lower temperatures toward the discharge. This configuration can be useful when product-temperature control is important.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">CONFIGURATION B</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                Counter-current Rotary Drying
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                In counter-current operation, the gas moves opposite to the material. The wet feed meets cooler gas, while the drier material encounters hotter gas closer to the discharge. This arrangement can provide effective heat utilization for suitable materials, but the product's temperature limits and process safety must be evaluated during design.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: DRYER TECHNOLOGIES GRID (Paddle, Flash, Fluidized Bed, Flat & Wave Bed) */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Industrial Dryer Systems & Technologies
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl">
              Engineered drying solutions tailored to material rheology, particle suspension, temperature sensitivity, and footprint requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Paddle Dryer */}
            <div className="p-6 sm:p-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">INDIRECT THERMAL SYSTEM</span>
                <Layers className="h-5 w-5 text-neutral-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-white">
                Paddle Dryer
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A paddle dryer transfers heat indirectly through heated surfaces rather than relying entirely on direct contact with hot drying gas. Heated paddles mix and move the material while providing a large heat-transfer area in a compact unit. The heating medium may be a suitable thermal fluid or another designed heat source, depending on the system.
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Paddle dryers can be considered where space is limited, indirect heating is preferred, or exhaust-gas volume needs to be controlled. They may also suit selected materials that require careful temperature management. However, suitability depends on the material's stickiness, abrasiveness, particle size, moisture content and handling behaviour.
              </p>
              <div className="space-y-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-200 tracking-wider">Key Attributes</span>
                <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>A compact layout with a relatively large heat-transfer surface.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>Mixing and movement of material through the drying zone.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>Indirect heating for suitable temperature-sensitive materials.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>Potentially lower exhaust-gas volume than some direct-heating systems.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#008744] font-bold">•</span>
                    <span>Integration with a process designed around the feed material and target moisture.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Flash Dryer */}
            <div className="p-6 sm:p-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">RAPID PNEUMATIC DRYING</span>
                <Zap className="h-5 w-5 text-neutral-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-white">
                Flash Dryer
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A flash dryer disperses wet material into a fast-moving stream of heated air or gas. Moisture is removed during the short time the particles travel through the drying duct. The dried material is then separated from the gas stream using suitable collection equipment, which may include cyclones or filters selected for the process.
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Flash drying is generally considered for materials that can be conveyed and dried over a short residence time. The feed's particle size, moisture, heat sensitivity and dust characteristics are important in determining whether this technology is suitable. Because flash systems may use relatively high gas temperatures, material behaviour, fire risk and dust collection need careful engineering review.
              </p>
            </div>

            {/* Fluidized Bed Dryer */}
            <div className="p-6 sm:p-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">GAS-SUSPENSION HEAT TRANSFER</span>
                <Wind className="h-5 w-5 text-neutral-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-white">
                Fluidized Bed Dryer
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A fluidized bed dryer uses an upward flow of gas to suspend and agitate suitable particles. When the gas velocity is appropriate, the bed of solids behaves in a fluid-like manner, increasing contact between the drying gas and the particles. Moisture transfers from the material into the gas and is carried away from the bed.
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                This type of dryer is typically suited to materials with particle characteristics that allow stable fluidization. Particle size distribution, density, moisture, attrition, dust formation and required product uniformity should all be assessed before selecting a fluidized bed system.
              </p>
            </div>

            {/* Flat and Wave Bed Paddle Dryer */}
            <div className="p-6 sm:p-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#008744]">PROPRIETARY HIGH-MOISTURE CONCEPT</span>
                <Waves className="h-5 w-5 text-neutral-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-white">
                Flat and Wave Bed Paddle Dryer
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Radhe Group describes its Flat and Wave Bed Paddle Dryer as a drying concept developed for high-moisture materials. In this arrangement, material is spread across a bed and moved in a wave-like pattern during drying. The intended process uses low-velocity hot air, with the goal of improving contact and moisture removal for suitable feed materials.
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                The suitability of this design depends on the material's moisture content, flow behaviour, required throughput and final moisture target. The company should confirm application-specific performance, utility requirements and any exhaust-treatment needs for the particular project. Avoid assuming that flue-gas cleaning or scrubbing is unnecessary in every installation; this depends on the heat source, feedstock and applicable environmental requirements.
              </p>
            </div>

          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: BIOMASS DRYING SYSTEM */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Biomass Drying System for Wood Chips, Sawdust and Agricultural Waste
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
              <p>
                Biomass drying reduces moisture before materials are used in processes such as combustion, gasification, briquette production or pellet manufacturing. A suitable biomass drying system can help provide more consistent feedstock, but the required dryer depends on the biomass type, initial moisture, particle size, throughput and target moisture content.
              </p>
              <p>
                A biomass dryer or agricultural waste dryer may be evaluated for wood chips, sawdust and selected agro-residues. Briquette and pellet production lines often require moisture conditioning before densification, so dryer selection should be coordinated with the requirements of the downstream equipment. No single dryer type is suitable for every biomass material.
              </p>
              <p>
                For a reliable system selection, the project team should review seasonal feedstock variation, available thermal energy, dust and fire protection, exhaust handling, space constraints and operating schedules. Material testing and a clear specification for inlet and outlet moisture help establish the correct design.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 6: WHY WORK WITH A DRYING SYSTEM MANUFACTURER */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Why Work with a Drying System Manufacturer?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              An industrial dryer should be selected as part of the complete process, not as a standalone machine. A manufacturer or engineering team needs to understand the feedstock, upstream handling, heat source, product requirements and downstream process before recommending a configuration.
            </p>
            <p className="text-xs sm:text-sm font-medium text-neutral-900 dark:text-white pt-1">
              When discussing a project with Radhe Group, prepare the following information where available:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {[
              "Material name, composition and typical particle size.",
              "Inlet moisture content and target outlet moisture.",
              "Required capacity per hour or per day.",
              "Available heat source, fuel and utilities.",
              "Material temperature limits and product-quality requirements.",
              "Site location, space limitations and operating schedule.",
              "Dust collection, exhaust treatment and regulatory requirements.",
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

        {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
        <section id="faq" className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Frequently Asked Questions About Industrial Drying
          </h2>
          <div className="w-full">
            <Accordion type="single" collapsible defaultValue="item-0" className="divide-y divide-neutral-200 dark:border-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
              {dryingFaqs.map((faq, index) => (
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

        {/* SECTION 8: DISCUSS YOUR DRYING REQUIREMENTS */}
        <section className="space-y-6 pb-6">
          <div className="p-8 sm:p-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-6">
            <div className="space-y-2.5 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                Discuss Your Industrial Drying Requirements
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Looking for an industrial dryer, rotary drum dryer or biomass drying system? Contact Radhe Group to discuss the material you need to dry, your required capacity and your target moisture content. With these details, the team can evaluate suitable drying technologies and the process requirements for your application.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={openContact}
                className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer shadow-xs inline-flex items-center gap-2"
              >
                <span>Discuss Your Drying Project / Request Technical Information</span>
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
