"use client";

import { useEffect } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { ArrowLeft, ChevronRight, Phone, Mail, ArrowRight, ShieldAlert, CheckCircle2 } from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface PyrolysisPageProps {
  onBackToHome?: () => void;
}

const pyrolysisFaqs = [
  {
    question: "What is a pyrolysis plant used for?",
    answer:
      "A pyrolysis plant thermally processes suitable materials in an oxygen-deficient or oxygen-free environment. Depending on the feedstock and system design, it can recover liquid products, carbon-rich solids, metals and non-condensable gas.",
  },
  {
    question: "What does a waste tyre pyrolysis plant produce?",
    answer:
      "A waste tyre pyrolysis plant may produce pyrolysis oil, carbon-rich solid material, recovered steel wire and non-condensable gas. Actual yields and product quality depend on feedstock and operating conditions.",
  },
  {
    question: "What is a continuous pyrolysis plant?",
    answer:
      "A continuous pyrolysis plant is designed to feed material and discharge product streams during ongoing operation, subject to the equipment design and maintenance requirements.",
  },
  {
    question: "How do I choose a pyrolysis plant manufacturer in India?",
    answer:
      "Compare feedstock compatibility, capacity, process design, safety systems, environmental controls, product quality, reference installations, technical documentation and after-sales support.",
  },
  {
    question: "Can pyrolysis technology process waste plastic?",
    answer:
      "Certain waste plastics can be processed in appropriately designed pyrolysis systems. Suitability depends on polymer composition, contamination, process conditions, emissions controls and the intended product specification.",
  },
  {
    question: "What information should I provide when requesting a plant quotation?",
    answer:
      "Provide the feedstock type and availability, desired processing capacity, project location, operating requirements, intended product uses and any known regulatory or environmental requirements.",
  },
];

export function PyrolysisPage({ onBackToHome }: PyrolysisPageProps) {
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
            <span className="text-neutral-900 dark:text-white font-medium">Pyrolysis Technology</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline>
            Circular Economy &middot; Radhe Renewable Energy
          </SectionOverline>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Pyrolysis Plant Manufacturer in India – Radhe Renewable Energy
              </h1>
              <div className="space-y-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                <p>
                  Radhe Renewable Energy Development Pvt. Ltd. develops and manufactures industrial waste recycling and energy-conversion technologies, including pyrolysis systems for suitable waste tyre and waste plastic feedstocks. With a focus on research, development and process engineering, Radhe works to help industrial customers evaluate ways to recover useful materials from hydrocarbon-based waste.
                </p>
                <p>
                  A pyrolysis plant uses controlled thermal decomposition in the absence of oxygen to break down suitable feedstock into recoverable product streams. Depending on the material processed and the plant configuration, these streams may include pyrolysis oil, carbon-rich solid material, steel recovered from tyres and non-condensable process gas. Product quantity and quality vary with feedstock composition, operating conditions and downstream treatment.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Industrial Pyrolysis Assessment
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe Renewable Energy engineers to assess feedstock suitability, capacity requirements, and process-specific continuous technology.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer text-center"
                >
                  Request Technical Information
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

        {/* SECTION 2: WHAT IS PYROLYSIS TECHNOLOGY? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            What Is Pyrolysis Technology?
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              Pyrolysis is a thermochemical process in which material is heated in an oxygen-free or oxygen-limited environment. Unlike conventional combustion, which burns material in the presence of oxygen, pyrolysis decomposes suitable materials through controlled heating. The process design must match the feedstock, required throughput, product specifications and relevant environmental and safety requirements.
            </p>
            <p>
              For industrial users, selecting the right pyrolysis technology involves assessing feedstock preparation, reactor design, temperature control, vapour handling, condensation, solid cooling, process-gas management, instrumentation, maintenance access and emissions-control systems.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: WASTE TYRE PYROLYSIS PLANT FOR TYRE RECYCLING */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Waste Tyre Pyrolysis Plant for Tyre Recycling
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
              A waste tyre pyrolysis plant processes end-of-life tyres under controlled thermal conditions to recover material streams that may be used or further processed for suitable applications. Depending on the system and feedstock, these streams can include pyrolysis oil, carbon-rich solid material, steel wire and non-condensable gas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
              <span className="text-xs font-mono font-bold text-[#008744]">OUTPUT 01</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Pyrolysis Oil</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Liquid hydrocarbon fraction suitable for industrial boilers, furnaces, and further refining.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
              <span className="text-xs font-mono font-bold text-[#008744]">OUTPUT 02</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Carbon-Rich Solid</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Char residue for solid fuel applications or post-processing qualification toward rCB.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
              <span className="text-xs font-mono font-bold text-[#008744]">OUTPUT 03</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Steel Wire</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                High-tensile recovered scrap steel ready for metallurgical remelting and recycling.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
              <span className="text-xs font-mono font-bold text-[#008744]">OUTPUT 04</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Non-Condensable Gas</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Syngas recycled to sustain reactor heating, reducing external energy requirements.
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-2 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            <p>
              For businesses considering a tyre recycling plant, the project assessment should cover local availability and preparation of waste tyres, required processing capacity, expected product specifications, energy use, emissions management, regulatory approvals, operating costs and markets for recovered products. Actual yields and commercial outcomes should be established using project-specific technical data rather than generic estimates.
            </p>
            <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <strong className="text-neutral-900 dark:text-white">Technical Note:</strong> Carbon-rich residue from tyre pyrolysis should not automatically be described as recovered carbon black (rCB). Further processing, testing and qualification may be needed before the material meets particular recovered-carbon-black specifications.
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: CONTINUOUS PYROLYSIS PLANT FOR INDUSTRIAL PROCESSING */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Continuous Pyrolysis Plant for Industrial Processing
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <h3 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Sustained Throughput Design
              </h3>
              <p>
                A continuous pyrolysis plant is designed to feed material into the process and discharge products during ongoing operation, subject to the equipment design, operating procedures and maintenance requirements. Continuous systems may suit industrial projects that require sustained throughput, but the correct configuration depends on the feedstock and project objectives.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20 space-y-3">
              <h3 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Core Engineering Considerations
              </h3>
              <p>
                Important design considerations include controlled feeding, reactor heat transfer, vapour condensation, oil collection, solid-material cooling and discharge, process-gas handling, sealing, instrumentation, automation and operational safety. Buyers should request plant-specific specifications, capacity information, utility requirements, emissions-control details and documented performance information before making an investment decision.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: RADHE'S PYROLYSIS TECHNOLOGY DEVELOPMENT JOURNEY */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Radhe's Pyrolysis Technology Development Journey
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              Radhe's historical technology-development record describes a progression from small-scale pilot testing to continuous reactor systems and industrial plant development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-neutral-700 dark:text-neutral-300">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">PHASE 01 • R&D PROGRESSION</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                Experimental & Pilot Reactor Stages
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                The documented stages include pilot-scale experiments, batch reactors with condensation, vertical reactors with indirect electric heating, continuous feeding arrangements, rotary reactor and kiln development, and improvements to condensation, heat transfer, cooling, instrumentation and process control.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
              <span className="text-xs font-mono font-bold text-[#008744]">PHASE 02 • INDUSTRIAL DEPLOYMENT</span>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                Continuous Plant & Engineering Evolution
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                The company's historical account reports the design and installation of a continuous plant at Bhilwara in 2011, followed by further engineering improvements. These included work on feed systems, sealing, carbon cooling and conveying, condensation efficiency, instrumentation and maintenance access. Specific dates, capacities and installation details should be confirmed against current company records before publication.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 6: HOW TO EVALUATE A PYROLYSIS PLANT MANUFACTURER IN INDIA */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              How to Evaluate a Pyrolysis Plant Manufacturer in India
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
              Choosing a pyrolysis plant manufacturer involves more than comparing equipment prices. Industrial buyers should assess feedstock suitability, plant capacity, process design, automation, safety systems, environmental compliance, output quality, installation support and maintenance arrangements. Request references and documented performance data relevant to the proposed feedstock and operating conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {[
              "Feedstock type, composition, contamination and preparation requirements.",
              "Required throughput and expected operating schedule.",
              "Product streams, quality targets and any downstream treatment needed.",
              "Reactor design, heating method, condensation and material-handling systems.",
              "Instrumentation, control systems, emergency procedures and safety provisions.",
              "Emissions management, permits and applicable local regulations.",
              "Installation, commissioning, training, spares and after-sales service.",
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

        {/* SECTION 7: APPLICATIONS AND PROJECT SUITABILITY */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Applications and Project Suitability
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              Pyrolysis systems are not identical across all feedstocks. Waste tyre and waste plastic projects can require different preparation, process conditions, product handling and emissions controls. Plastic feedstock suitability depends on polymer type, contamination and the intended product specification. Biomass pyrolysis is a separate application area and should be evaluated against its own feedstock, process and product requirements.

              Before selecting a system, share details of the feedstock, target capacity, project location, intended product applications and applicable regulatory requirements. This information helps establish whether a particular plant configuration is appropriate for the project.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 8: FREQUENTLY ASKED QUESTIONS */}
        <section id="faq" className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Frequently Asked Questions About Pyrolysis Plants
          </h2>
          <div className="w-full">
            <Accordion type="single" collapsible defaultValue="item-0" className="divide-y divide-neutral-200 dark:border-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
              {pyrolysisFaqs.map((faq, index) => (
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

        {/* SECTION 9: DISCUSS YOUR PYROLYSIS PLANT REQUIREMENTS */}
        <section className="space-y-6 pb-6">
          <div className="p-8 sm:p-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-6">
            <div className="space-y-2.5 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                Discuss Your Pyrolysis Plant Requirements with Radhe
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Planning a waste tyre or waste plastic recycling project? Contact Radhe Renewable Energy to discuss feedstock suitability, processing capacity, continuous pyrolysis technology and project-specific engineering requirements. Share your material type, target throughput and project location to help the team understand your requirements and identify the next steps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={openContact}
                className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer shadow-xs inline-flex items-center gap-2"
              >
                <span>Request Technical Information / Discuss Your Project</span>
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
