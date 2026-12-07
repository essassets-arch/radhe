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
  FlaskConical, 
  Factory, 
  Flame, 
  Layers, 
  ShieldAlert, 
  Info,
  HelpCircle,
  Cpu
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface COGenerationPageProps {
  onBackToHome?: () => void;
}

const coFaqs = [
  {
    question: "What is a CO gas generation plant?",
    answer:
      "A CO gas generation plant is a system intended to produce a gas stream containing carbon monoxide. The production route and final purity depend on process design. Gasification commonly produces syngas containing both CO and hydrogen, rather than pure CO directly.",
  },
  {
    question: "Can carbon monoxide be produced from gasification?",
    answer:
      "Yes. Carbon monoxide can be a component of syngas produced by gasification. The resulting composition depends on the feedstock, gasifying medium and operating conditions.",
  },
  {
    question: "What is syngas cleaning?",
    answer:
      "Syngas cleaning is the treatment of raw synthesis gas to remove or reduce particulates, tar, condensable compounds and other contaminants to meet downstream process requirements.",
  },
  {
    question: "Why is tar removal from syngas important?",
    answer:
      "Tar can condense and form deposits in pipes and equipment. Appropriate tar management helps protect downstream equipment and supports reliable operation.",
  },
  {
    question: "Does syngas generation produce pure CO gas?",
    answer:
      "Not necessarily. Syngas generally contains a mixture of gases, often including CO and H₂. Producing pure CO normally requires a specifically designed separation or purification process and verified product-quality controls.",
  },
  {
    question: "What information is needed to select a gas purification system?",
    answer:
      "Important inputs include raw-gas composition, flow rate, temperature, pressure, contaminant levels, required outlet quality and intended downstream application.",
  },
];

export function COGenerationPage({ onBackToHome }: COGenerationPageProps) {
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
            <span className="text-neutral-900 dark:text-white font-medium">CO Generation Technology</span>
          </div>
        </nav>

        {/* SECTION 1: HEADER & OVERVIEW */}
        <header className="space-y-6">
          <SectionOverline tone="red">
            Synthesis Gas & Clean Fuel &middot; Radhe Renewable Energy Development Pvt. Ltd.
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Industrial CO Gas Generation and Syngas Solutions by Synmaxx
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                Synmaxx is an advanced thermochemical conversion system developed by Radhe Renewable Energy Development Pvt. Ltd. It is designed to convert suitable carbon-based feedstocks into synthesis gas (syngas) through a controlled gasification process. Depending on the feedstock, operating conditions and system configuration, the resulting gas can contain carbon monoxide (CO), hydrogen (H₂) and other constituents. Synmaxx can be considered for industrial applications where a combustible or process gas is required.
              </p>
            </div>

            {/* Consultation Card */}
            <div className="lg:col-span-4 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4 shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008744]">
                <Cpu className="h-4 w-4" />
                <span>Synmaxx System Consultation</span>
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                Project Feasibility & Sizing
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect with Radhe engineering specialists to evaluate feedstock compatibility, target CO:H₂ ratio, and gas purification scope.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer text-center"
                >
                  Discuss Syngas Project
                </button>
                <a
                  href="tel:+912812924294"
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#008744]" />
                  <span>+91 281 2924294</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 2: WHAT IS SYNMAXX SYNGAS GENERATION TECHNOLOGY? */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Thermochemical Conversion
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              What Is Synmaxx Syngas Generation Technology?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                Gasification is a thermochemical process in which a carbon-containing feedstock is converted at elevated temperatures with a controlled amount of oxygen, air, steam or a combination of gasifying agents. Unlike complete combustion, gasification limits the oxidant available so that the feedstock is converted primarily into a gas mixture rather than being fully burned. This mixture is commonly called syngas.
              </p>
              <p>
                Through precise thermodynamic control of gasification zones, Synmaxx dissociates complex carbon structures into elemental gaseous fuels. The resulting synthetic gas delivers flexible combustible and chemical potential across diverse thermal and process industries.
              </p>
            </div>

            {/* Engineering Callout */}
            <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                <Info className="h-4 w-4 shrink-0" />
                <span>Heating Value Verification</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                The original Synmaxx description states a syngas heating value of approximately <span className="font-semibold text-neutral-900 dark:text-white">2,000–2,200 kcal/Nm³</span>. Actual gas composition and heating value depend on feedstock, gasifying medium, operating conditions and measurement basis. Confirm this range with current engineering data before publishing it as a guaranteed specification.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 3: CARBON MONOXIDE PRODUCTION FROM GASIFICATION */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Gasification Chemistry
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Carbon Monoxide Production from Gasification
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                Carbon monoxide is one of the key components that may be present in syngas produced through gasification. In industrial systems, the CO-to-H₂ ratio and overall gas quality depend on feedstock characteristics, process design and operating parameters. Where an application requires a specific carbon monoxide concentration, the process may need additional gas conditioning, separation or purification stages.
              </p>
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white">
                  Key Syngas Components from Gasification:
                </h4>
                <ul className="grid grid-cols-2 gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                  <li className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E31E24]" />
                    <span>Carbon Monoxide (CO)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
                    <span>Hydrogen (H₂)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#008744]" />
                    <span>Methane (CH₄)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
                    <span>Nitrogen / Trace Gas</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Critical Distinction Advisory */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-sky-500/10 border border-sky-500/25 space-y-3">
              <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>Important Engineering Distinction</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                It is important to distinguish syngas generation from pure carbon monoxide production. A gasification unit that produces a CO-and-H₂ mixture does not automatically produce pure CO gas. If the project requires high-purity carbon monoxide, the required purity, allowable impurities, flow rate and downstream process specifications should be established during engineering evaluation.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 4: SYNGAS CLEANING AND GAS PURIFICATION */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Gas Conditioning
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Syngas Cleaning and Gas Purification
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl leading-relaxed">
              Gas cleaning may be required to condition raw syngas for a particular industrial process. Depending on the feedstock and intended use, treatment can include particulate removal, cooling, tar management, condensate handling and removal of other contaminants. The appropriate gas purification system must be selected according to measured raw-gas composition and downstream equipment or reaction requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* H3 Tar Removal */}
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30 space-y-3.5 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-[#F37021]/10 text-[#F37021] flex items-center justify-center">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                Tar Removal from Syngas
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Tar and condensable compounds can create deposits, blockages or operating issues in downstream equipment if they are not managed. Tar removal from syngas may involve cooling and condensation, filtration, scrubbing or other treatment methods selected for the specific gas and application. The suitable method should be confirmed through process design and gas analysis.
              </p>
            </div>

            {/* H3 Producer Gas Cleaning */}
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30 space-y-3.5 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-[#008744]/10 text-[#008744] flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                Producer Gas Cleaning
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Producer gas cleaning and syngas cleaning are important when gas is used in burners, furnaces, kilns, engines or other industrial equipment. The required cleaning level varies by application; therefore, the gas treatment train should be designed around operating temperature, pressure, gas composition, contaminant limits and end-use requirements.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 5: INDUSTRIAL APPLICATIONS OF SYNGAS AND CARBON MONOXIDE */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Deployment Sectors
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Industrial Applications of Syngas and Carbon Monoxide
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-4xl leading-relaxed">
              Depending on gas quality and final system design, syngas can be evaluated for thermal applications such as furnaces, kilns and dryers, or for selected process applications that use reducing gases or synthesis gas. Potential application areas mentioned in the legacy Synmaxx content include iron-ore reduction and chemical processing.
            </p>
          </div>

          {/* 4 Application Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 space-y-2.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#008744]">APPLICATION 01</div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">Thermal & Heating Duties</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Replaces high-cost imported liquid fuels in industrial furnaces, kilns, and thermal dryers with uniform calorific delivery.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 space-y-2.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0284C7]">APPLICATION 02</div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">Iron-Ore Direct Reduction</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Utilizes the strong thermodynamic reducing potential of CO and H₂ mixtures for direct reduction processes in metallurgy.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 space-y-2.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F37021]">APPLICATION 03</div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">Chemical Processing</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Supplies synthesis gas as intermediate chemical feedstocks for specialized manufacturing and organic synthesis routes.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0B0E0C] border border-neutral-200 dark:border-neutral-800 space-y-2.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E31E24]">APPLICATION 04</div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">Conditioned Syngas Trains</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Engineered for downstream synthesis requiring specific gas cleanliness, controlled pressure, and measured moisture limits.
              </p>
            </div>
          </div>

          {/* Phosgene & High Purity Advisory Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-3">
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>Specialised Process Engineering Advisory</span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              The legacy page also identifies the phosgene industry and industries requiring high-purity CO. These applications require stringent gas-quality controls and specialised process engineering. Do not imply that Synmaxx supplies phosgene or guarantees pure CO unless the complete downstream separation, purification, safety and quality systems have been validated for that purpose.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 6: WHY EVALUATE SYNMAXX */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008744]">
              Technical Merits
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Why Evaluate Synmaxx for Your Industrial Gas Requirement?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                Thermochemical Conversion
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Thermochemical conversion approach for suitable carbon-based feedstocks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                CO & H₂ Generation Potential
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Potential to generate syngas containing carbon monoxide and hydrogen.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                Duty-Aligned Configuration
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                System configuration can be evaluated against the required gas composition and industrial duty.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                Custom Gas Conditioning
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Gas conditioning and cleaning requirements can be assessed based on feedstock and end-use specifications.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 space-y-3 md:col-span-2 lg:col-span-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-[#008744] flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                Application-Led Technical Assessment
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Application-led technical discussions to help determine whether gasification, additional purification or another process is appropriate.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* SECTION 7: PLAN A PROJECT */}
        <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-emerald-900 via-[#004D25] to-[#01351A] text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <SectionOverline tone="light" theme="inverse">
            Turnkey Engineering Assessment
          </SectionOverline>

          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white">
              Plan a Syngas Generation or Gas Purification Project
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              Every industrial gas project has different requirements. To evaluate a Synmaxx application, share your feedstock type, required gas flow rate, target gas composition, operating conditions, intended application and any specified purity or contaminant limits. Radhe can then assess the process requirements and clarify whether gasification alone or additional gas cleaning and purification equipment is needed.
            </p>
            <p className="text-xs sm:text-sm text-emerald-200 font-semibold pt-1">
              Contact Radhe Renewable Energy Development Pvt. Ltd. to discuss your industrial syngas generation and gas treatment requirements.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
            <button
              type="button"
              onClick={openContact}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-white text-emerald-950 hover:bg-emerald-50 active:scale-95 transition-all shadow-lg cursor-pointer"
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

        {/* SECTION 8: FAQS */}
        <section id="co-faqs" className="space-y-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#008744]">
            <HelpCircle className="h-4 w-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Answers to Common Technical Questions
          </h2>

          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3.5">
            {coFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#0B0E0C] shadow-xs px-5 sm:px-6 transition-all hover:border-neutral-300 dark:hover:border-neutral-700 overflow-hidden"
              >
                <AccordionTrigger className="py-4 sm:py-5 hover:no-underline group">
                  <div className="flex items-start gap-3 sm:gap-4 text-left pr-2">
                    <span className="shrink-0 text-xs font-mono font-bold text-[#008744] bg-[#008744]/10 rounded-lg px-2.5 py-1 mt-0.5 border border-[#008744]/20">
                      0{index + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors leading-snug">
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

      </div>

      {/* Footer Component */}
      <FooterSection />
    </div>
  );
}
