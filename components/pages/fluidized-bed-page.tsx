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
  Flame, 
  Factory, 
  ShieldAlert, 
  Thermometer, 
  Info, 
  HelpCircle, 
  Cpu, 
  Wind, 
  Layers, 
  Sliders, 
  Settings2, 
  Check, 
  Boxes 
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface FluidizedBedPageProps {
  onBackToHome?: () => void;
}

const fluidizedBedFaqs = [
  {
    question: "What is a fluidized bed hot air generator?",
    answer:
      "It is an industrial heating system that uses a fluidized bed to release heat from a suitable fuel and supply heated air for process applications, depending on its configuration.",
  },
  {
    question: "What is fluidized bed gasification?",
    answer:
      "Fluidized bed gasification converts a suitable solid fuel into combustible gas using controlled gasifying-agent input. It differs from combustion, which primarily releases heat by burning the fuel.",
  },
  {
    question: "What is a fluidized bed coal gasifier?",
    answer:
      "It is a gasification reactor designed to convert suitable coal into producer gas or syngas in a fluidized bed. Fuel properties, gasifying medium and reactor conditions affect the gas produced.",
  },
  {
    question: "Is a fluidized bed gasifier the same as a hot air generator?",
    answer:
      "No. A hot air generator is intended to provide heat or heated air. A gasifier is intended to produce combustible gas. Some facilities may use both types of equipment, but their functions and design requirements differ.",
  },
  {
    question: "Can a fluidized bed hot air generator use biomass?",
    answer:
      "It may be possible when the system is designed for the specific biomass fuel. Moisture, particle size, ash and other fuel characteristics should be evaluated first.",
  },
  {
    question: "What maximum temperature can the system achieve?",
    answer:
      "The legacy page mentions temperatures up to 700°C. Confirm the applicable operating conditions and guaranteed performance with Radhe before relying on this value for a project.",
  },
  {
    question: "Which industries can use fluidized bed hot air generators?",
    answer:
      "Potential applications include industrial drying, biomass drying, ceramic-related spray drying, paper processing and mineral drying, subject to process requirements and equipment suitability.",
  },
  {
    question: "What information should I provide for a quotation?",
    answer:
      "Provide the application, required temperature, airflow or heat duty, material and moisture details, fuel specifications, production rate, operating hours and site constraints.",
  },
];

const benefits = [
  "Intensive mixing of bed particles can support effective fuel-air contact and heat transfer.",
  "The system can be engineered around defined industrial heat or drying requirements.",
  "PLC-based monitoring and control may support more consistent operation when properly specified and commissioned.",
  "Selected solid fuels, including suitable biomass residues or coal, may be considered where fuel quality and plant design allow.",
  "Integration with an industrial dryer can help align hot-air supply with process demand.",
  "A project-specific design review can help balance fuel costs, maintenance, operating requirements and environmental compliance.",
];

const selectionCriteria = [
  "Required process-air temperature and acceptable temperature variation.",
  "Required hot-air flow rate, heat duty and operating hours.",
  "Fuel type, moisture, particle size, ash characteristics and expected variation in fuel quality.",
  "Material being dried, initial and final moisture content, and required production capacity.",
  "Available space, plant layout, utilities and integration with existing equipment.",
  "Dust collection, emissions controls, ash handling and local regulatory requirements.",
  "Control system requirements, instrumentation, safety interlocks and service access.",
  "Installation, commissioning, operator training and after-sales support requirements.",
];

const applications = [
  {
    title: "Spray drying and ceramic processing",
    desc: "Hot air may be used in drying operations associated with ceramic materials and other process products, provided the required air quality and temperature profile are met.",
    icon: Thermometer,
  },
  {
    title: "Industrial drying",
    desc: "Drying systems can use controlled hot air to remove moisture from materials. The generator must be sized for the material, evaporation load, airflow and required outlet moisture.",
    icon: Wind,
  },
  {
    title: "Paper industry",
    desc: "Process heating or drying duties may be considered where the required thermal conditions and system integration are suitable.",
    icon: Layers,
  },
  {
    title: "Low-temperature mineral drying",
    desc: "Mineral drying applications require consideration of product characteristics, dust management, moisture load and allowable material temperature.",
    icon: Boxes,
  },
  {
    title: "Biomass drying",
    desc: "Hot air can be used to reduce moisture in biomass feedstocks, which may improve handling or prepare material for a downstream process. The dryer and hot air generator should be designed together.",
    icon: Flame,
  },
];

export function FluidizedBedPage({ onBackToHome }: FluidizedBedPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (typeof window !== "undefined") {
      const lenis = (window as unknown as { lenis?: { scrollTo: (target: number, opts?: unknown) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
    }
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
    <div id="fluidized-bed" className="w-full min-h-screen bg-white dark:bg-[#0A0D0B] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      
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
            <span className="text-neutral-900 dark:text-white font-medium">Fluidized Bed Hot Air Generators</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline tone="red">
            Fluidized Bed Combustion &middot; Radhe Renewable Energy
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Fluidized Bed Hot Air Generators for Industrial Heating and Drying
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                Radhe Renewable Energy Development Pvt. Ltd. provides fluidized bed hot air generator solutions for industrial process heating and drying applications. Designed around the fuel characteristics, required process temperature and operating conditions, a fluidized bed system can help industries use suitable solid fuels to generate controlled hot air for production processes. Potential fuel options may include selected biomass residues, agricultural waste and coal, subject to the system design and fuel specifications.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl">
                Fluidized bed technology uses an upward flow of air through a bed of solid particles. At an appropriate velocity, the particles become suspended and mix vigorously, improving contact between fuel and the bed material. In a combustion-based hot air generator, this mixing supports heat release and transfer. The resulting heat can be used to heat process air directly or through a suitable heat-transfer arrangement, depending on the equipment configuration.
              </p>
            </div>

            {/* Technical Sizing Card */}
            <div className="lg:col-span-4 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4 shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E31E24]">
                <Cpu className="h-4 w-4" />
                <span>Thermal Sizing & Consultation</span>
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                Industrial Dryer & Generator Evaluation
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe engineering specialists to evaluate moisture load, airflow CFM, fuel characteristics, and PLC temperature regulation requirements.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#E31E24] via-[#F37021] to-[#008744] text-white shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer text-center"
                >
                  Request System Evaluation
                </button>
                <a
                  href="tel:+912812924294"
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E31E24]" />
                  <span>+91 281 2924294</span>
                </a>
              </div>
            </div>
          </div>

          {/* Legacy Engineering Advisory Note */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Info className="h-4 w-4 shrink-0" />
              <span>Engineering Specification & Operating Range Advisory</span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Radhe’s legacy product information describes installations for industrial dryer applications and a PLC-based control system intended to regulate operating conditions. The final design, achievable temperature, temperature stability and fuel compatibility should be confirmed for the specific project before purchase. The legacy page mentions temperatures up to 700°C and control within ±2°C; these figures should be published as guaranteed specifications only after engineering verification and confirmation of measurement conditions.
            </p>
          </div>
        </header>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 2: WHAT IS A FLUIDIZED BED HOT AIR GENERATOR? */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Technology Fundamentals
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              What Is a Fluidized Bed Hot Air Generator?
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            <p>
              A fluidized bed hot air generator is an industrial heating system that uses a fluidized bed to release heat from a suitable fuel and transfer that heat to a process air stream. The bed commonly contains inert material such as sand or ash, depending on the design. Air passes upward through the bed, causing the particles to move and mix in a fluid-like manner. When fuel is introduced under the correct operating conditions, the bed supports heat transfer and fuel conversion.
            </p>
            <p>
              Compared with a simple fixed-bed arrangement, fluidized bed systems can provide intensive mixing and relatively uniform bed temperatures. Actual performance depends on fuel preparation, moisture, particle size, ash properties, air distribution, operating controls and the complete plant design.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: HOW DOES FLUIDIZED BED TECHNOLOGY WORK? */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Operating Principle
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              How Does Fluidized Bed Technology Work?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
              The fluidized bed thermal generation process takes place across five coordinated engineering stages:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                step: "01",
                title: "Fuel Preparation",
                desc: "The selected fuel is prepared to meet the system’s particle-size, moisture and handling requirements. Fuel properties affect feeding reliability, combustion behaviour and thermal output.",
              },
              {
                step: "02",
                title: "Air Distribution",
                desc: "Air is supplied through a distribution arrangement beneath the bed. The required airflow and velocity depend on the bed material, equipment geometry and operating point.",
              },
              {
                step: "03",
                title: "Bed Fluidization & Mixing",
                desc: "As air moves through the bed, solid particles become suspended and mix. This improves contact among fuel, air and bed material.",
              },
              {
                step: "04",
                title: "Heat Generation",
                desc: "In a combustion configuration, the fuel burns in the fluidized bed and releases heat. A gasification configuration instead uses controlled oxidant input to produce a combustible gas; it is not the same operating mode as complete combustion.",
              },
              {
                step: "05",
                title: "Hot Air Delivery & Control",
                desc: "Heat is transferred to the process air according to the system design. Sensors and a PLC-based control arrangement may be used to monitor and regulate key operating variables.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-3 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-xs font-bold text-[#E31E24] bg-[#E31E24]/10 px-2.5 py-1 rounded-md">
                    STAGE {item.step}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: FLUIDIZED BED COMBUSTION FOR INDUSTRIAL HEAT GENERATION */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Combustion Thermodynamics
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Fluidized Bed Combustion for Industrial Heat Generation
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                Fluidized bed combustion is a method of burning suitable solid fuels in a vigorously mixed bed of particles. The mixing promotes contact between fuel and air and supports heat transfer. It can be considered for industrial heat applications where the available fuel, process duty, emissions requirements and operating economics suit the technology.
              </p>
            </div>

            {/* Efficiency Verification Advisory Box */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-3">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>Efficiency Claims & Boundary Conditions</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                The legacy website states that fluidized bed reactors can achieve combustion efficiency of 95% or higher. Because efficiency depends on the definition used, fuel quality, operating conditions and system boundaries, this number should not be presented as a universal guarantee. For publication, replace it with a verified project-specific figure or describe the system more generally as being engineered for effective fuel-air mixing and heat transfer.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: COAL GASIFIER & GASIFICATION */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Gasification Differentiation
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Fluidized Bed Coal Gasifier and Fluidized Bed Gasification
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            <p>
              A fluidized bed coal gasifier is designed to convert suitable coal into a combustible gas using a controlled amount of gasifying agent, such as air, oxygen and/or steam, depending on the process. Fluidized bed gasification uses mixing and heat transfer within a bed of particles to support fuel conversion. The resulting gas composition and heating value depend on the coal characteristics, gasifying medium, reactor design and operating conditions.
            </p>
            <p>
              A fluidized bed gasifier is not automatically the same product as a fluidized bed hot air generator. A combustion unit is intended to release heat by burning fuel, whereas a gasifier is designed to produce gas for subsequent use. If Radhe offers both configurations, create a clear explanation of each and provide separate equipment specifications. If the hot air generator page covers only combustion, retain the gasification keywords in a concise educational section and link to the relevant gasification product page where available.
            </p>
          </div>
        </section>

        {/* SECTION 6: COMPARISON TABLE */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Technical Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Fluidized Bed Gasifier vs. Fluidized Bed Hot Air Generator
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
              Key operational and architectural differences between combustion and gasification configurations:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0B0E0C] shadow-sm">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
                  <th className="py-4 px-5 sm:px-6 font-bold text-neutral-900 dark:text-white uppercase tracking-wider text-[11px] sm:text-xs">
                    Aspect
                  </th>
                  <th className="py-4 px-5 sm:px-6 font-bold text-[#E31E24] uppercase tracking-wider text-[11px] sm:text-xs">
                    Fluidized Bed Hot Air Generator
                  </th>
                  <th className="py-4 px-5 sm:px-6 font-bold text-[#008744] uppercase tracking-wider text-[11px] sm:text-xs">
                    Fluidized Bed Gasifier
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors">
                  <td className="py-3.5 px-5 sm:px-6 font-semibold text-neutral-900 dark:text-white">
                    Main purpose
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Generate heat for process-air or heating duties
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Convert fuel into combustible gas
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors">
                  <td className="py-3.5 px-5 sm:px-6 font-semibold text-neutral-900 dark:text-white">
                    Primary process
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Usually combustion in a hot-air generation configuration
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Gasification with controlled oxidant input
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors">
                  <td className="py-3.5 px-5 sm:px-6 font-semibold text-neutral-900 dark:text-white">
                    Typical output
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Heated air or thermal energy, depending on design
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Producer gas/syngas requiring application-specific handling
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors">
                  <td className="py-3.5 px-5 sm:px-6 font-semibold text-neutral-900 dark:text-white">
                    Key design factors
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Heat duty, airflow, fuel, temperature, process controls
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-neutral-700 dark:text-neutral-300">
                    Fuel conversion, gas composition, gas cleaning and end use
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 7: FUEL OPTIONS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Feedstock Versatility
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Fuel Options for Fluidized Bed Hot Air Generators
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            <p>
              Fuel selection should be based on the system design rather than the fuel name alone. Potential fuels mentioned in the legacy content include powdered coal, biomass and agricultural residues. Not every fuel is suitable for every installation. Before specifying a system, evaluate moisture content, particle-size distribution, bulk density, ash content, ash fusion behaviour, calorific value, contaminants and fuel consistency.
            </p>
            <p>
              Biomass and agricultural residues may support heat generation where supply, preparation and combustion characteristics are appropriate. Coal use requires attention to fuel handling, ash management, emissions controls and applicable environmental requirements. Fuel testing and an engineering review help determine whether a proposed fuel can be used reliably and safely.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 8: PLC-BASED TEMPERATURE CONTROL */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Instrumentation & Control
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              PLC-Based Temperature Control and Process Stability
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                Industrial drying processes often require controlled inlet-air temperature to protect product quality and maintain repeatable production. A programmable logic controller (PLC), together with suitable sensors, actuators and control logic, can help operators monitor and adjust system operation.
              </p>
              <p>
                The control strategy should be matched to the application, including the required temperature range, response time, airflow, load variation and safety interlocks.
              </p>
            </div>

            {/* Legacy Control Advisory Card */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-[#008744] font-bold text-xs uppercase tracking-wider">
                <Sliders className="h-4 w-4 shrink-0" />
                <span>Process Stability & Temperature Limits</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                The legacy page refers to temperature control within ±2°C and a final temperature of up to 700°C. Confirm the measurement point, operating range, fuel and load conditions, and whether these values are guaranteed before including them as firm specifications.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 9: INDUSTRIAL APPLICATIONS */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Process Duties
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Industrial Applications of Fluidized Bed Hot Air Generators
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
              Engineered hot air delivery across high-throughput industrial and manufacturing sectors:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {applications.map((app) => {
              const Icon = app.icon;
              return (
                <div
                  key={app.title}
                  className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0B0E0C] space-y-3 shadow-xs"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#E31E24]/10 text-[#E31E24] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                    {app.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {app.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 10: BENEFITS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              System Advantages
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Benefits of a Properly Engineered Fluidized Bed System
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3.5"
              >
                <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 11: HOW TO SELECT */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Engineering Checklist
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              How to Select a Fluidized Bed Hot Air Generator
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
              Key parameters and design inputs required to engineer the appropriate generator unit:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {selectionCriteria.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0B0E0C] space-y-2.5 shadow-xs"
              >
                <div className="font-mono text-xs font-bold text-[#E31E24] bg-[#E31E24]/10 px-2 py-0.5 rounded-md inline-block">
                  PARAM 0{index + 1}
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 12: WHY DISCUSS REQUIREMENT */}
        <section className="p-8 sm:p-10 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <Factory className="h-4 w-4" />
            <span>Engineering Expertise & Project Scoping</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Why Discuss Your Requirement with Radhe Renewable Energy?
          </h2>
          <div className="space-y-3.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            <p>
              Radhe Renewable Energy Development Pvt. Ltd. describes experience in designing and developing fluidized bed hot air generation systems, including installations for industrial dryer applications. For a new project, share the material to be processed, required temperature, target production rate, available fuel and operating schedule so the engineering team can assess the application.
            </p>
            <p>
              The appropriate configuration and performance depend on the application. Request confirmation of fuel compatibility, guaranteed temperature and airflow, efficiency basis, emissions provisions, installation scope and commissioning requirements in the project proposal.
            </p>
          </div>
        </section>

        {/* SECTION 13: FAQS */}
        <section id="fluidized-bed-faqs" className="space-y-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <HelpCircle className="h-4 w-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3.5">
            {fluidizedBedFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#0B0E0C] shadow-xs px-5 sm:px-6 transition-all hover:border-neutral-300 dark:hover:border-neutral-700 overflow-hidden"
              >
                <AccordionTrigger className="py-4 sm:py-5 hover:no-underline group">
                  <div className="flex items-start gap-3 sm:gap-4 text-left pr-2">
                    <span className="shrink-0 text-xs font-mono font-bold text-[#E31E24] bg-[#E31E24]/10 rounded-lg px-2.5 py-1 mt-0.5 border border-[#E31E24]/20">
                      0{index + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white group-hover:text-[#E31E24] transition-colors leading-snug">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed pl-10 sm:pl-12 pr-2 pb-5 border-t border-neutral-100 dark:border-neutral-800/80 pt-3">
                  <p>{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* SECTION 14: CTA BANNER */}
        <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-red-950 via-[#501315] to-[#2E0B0D] text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <SectionOverline tone="red" theme="inverse">
            Industrial Heating & Drying Solutions
          </SectionOverline>

          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white">
              Request a Fluidized Bed Hot Air Generator for Your Application
            </h2>
            <p className="text-sm sm:text-base text-red-100/90 leading-relaxed">
              Looking for a fluidized bed hot air generator for industrial drying or process heating? Contact Radhe Renewable Energy Development Pvt. Ltd. with your application details, fuel information, required operating temperature and production target. The team can review the requirements and advise whether a fluidized bed hot air generation solution is suitable for your process.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
            <button
              type="button"
              onClick={openContact}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-white text-red-950 hover:bg-red-50 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              <span>Submit Project Requirements</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="mailto:info@radhegroup.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-all text-center"
            >
              <Mail className="h-4 w-4" />
              <span>info@radhegroup.com</span>
            </a>
          </div>
        </section>

      </div>

      {/* Footer Section */}
      <FooterSection />
    </div>
  );
}
