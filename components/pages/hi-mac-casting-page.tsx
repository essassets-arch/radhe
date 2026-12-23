"use client";

import { useEffect } from "react";
import Image from "@/components/ui/image";
import { FooterSection } from "@/components/sections/footer-section";
import { SectionOverline } from "@/components/ui/section-overline";
import { navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cog,
  Cpu,
  Factory,
  Gauge,
  Layers,
  Mail,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Tractor,
  Wrench,
} from "lucide-react";

interface HiMacCastingPageProps {
  onBackToHome?: () => void;
}

const CASTING_CATEGORIES = [
  {
    num: "01",
    code: "SG Iron",
    title: "1. Ductile Iron (SG Iron) Castings",
    desc: "Ductile iron, also known as spheroidal graphite (SG) iron, contains graphite in a nodular form. This structure provides a combination of strength, toughness, and ductility, making it suitable for a wide range of industrial components.",
    traits: ["Nodular Graphite Structure", "High Strength & Toughness", "Dependable Ductility"],
    accent: "#008744",
    icon: ShieldCheck,
  },
  {
    num: "02",
    code: "CI",
    title: "2. Grey Iron (CI) Castings",
    desc: "Grey iron, commonly known as cast iron (CI), contains graphite in flake form. It offers good castability, machinability, vibration-damping characteristics, and thermal properties, making it suitable for various engineering and industrial applications.",
    traits: ["Flake Graphite Structure", "Castability & Machinability", "Vibration Damping & Thermal Stability"],
    accent: "#0284C7",
    icon: Layers,
  },
];

const TECHNOLOGY_HIGHLIGHTS = [
  {
    num: "01",
    title: "High-pressure moulding technology.",
    icon: Gauge,
  },
  {
    num: "02",
    title: "Horizontal-parted flaskless moulding configuration.",
    icon: Layers,
  },
  {
    num: "03",
    title: "Mechanised mould preparation.",
    icon: Cog,
  },
  {
    num: "04",
    title: "Engineering-focused casting production.",
    icon: Cpu,
  },
  {
    num: "05",
    title: "Manufacturing capabilities for SG and CI castings.",
    icon: Factory,
  },
];

const INDUSTRIES_SERVED = [
  {
    label: "Automotive and automobile components",
    icon: Cog,
    accent: "#008744",
  },
  {
    label: "Agricultural machinery",
    icon: Tractor,
    accent: "#F37021",
  },
  {
    label: "Industrial equipment manufacturing",
    icon: Factory,
    accent: "#0284C7",
  },
  {
    label: "Pumps and valves",
    icon: Gauge,
    accent: "#008744",
  },
  {
    label: "Engineering and machinery components",
    icon: Wrench,
    accent: "#F37021",
  },
  {
    label: "Infrastructure and general industrial applications",
    icon: Building2,
    accent: "#0284C7",
  },
];

export function HiMacCastingPage({ onBackToHome }: HiMacCastingPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title =
      "HI-MAC Castings Pvt. Ltd. | Advanced Ductile Iron and Grey Iron Casting Solutions";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "HI-MAC Castings Pvt. Ltd., established in 2008 by Radhe Group of Energy, manufactures Ductile Iron (SG Iron) and Grey Iron (CI) castings in Rajkot using a KOYO Japan high-pressure horizontal-parted flaskless moulding line."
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
    <div className="w-full min-h-screen bg-white dark:bg-[#070908] text-neutral-900 dark:text-neutral-100 font-sans antialiased selection:bg-[#0284C7]/20 selection:text-[#0284C7]">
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
              HI-MAC Castings Pvt. Ltd.
            </span>
          </div>
        </nav>

        {/* HERO HEADER */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Group of Companies &middot; Precision Foundry Since 2008
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2.5">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                  HI-MAC Castings{" "}
                  <span className="bg-gradient-to-r from-[#0284C7] via-[#008744] to-[#F37021] bg-clip-text text-transparent">
                    Pvt. Ltd.
                  </span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl font-bold text-[#0284C7] tracking-tight">
                  Advanced Ductile Iron and Grey Iron Casting Solutions
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    HI-MAC Castings Pvt. Ltd.
                  </strong>{" "}
                  was established in 2008 by the renowned Radhe Group of Energy. Supported by experienced promoters and a technically competent design and engineering team, the company specialises in manufacturing a comprehensive range of{" "}
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Ductile Iron (SG Iron)
                  </strong>{" "}
                  and{" "}
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Grey Iron (CI)
                  </strong>{" "}
                  castings for diverse industrial sectors.
                </p>

                <p>
                  With a focus on engineering expertise, manufacturing capabilities, and quality-driven production, HI-MAC Castings serves industries requiring reliable iron casting components for various applications.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#008744]/20 active:scale-95 cursor-pointer"
                >
                  <span>Request Casting Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToRoute("about-us")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-300 dark:border-neutral-700 cursor-pointer"
                >
                  <span>Explore Radhe Group</span>
                </button>
              </div>
            </div>

            {/* Foundry Snapshot Card */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-6 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Foundry Profile
                </span>
                <span className="text-[11px] font-mono text-[#0284C7] font-bold">
                  Est. 2008
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
                    2008
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Established
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#0284C7]">
                    KOYO
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Japan Moulding Line
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-xl sm:text-2xl font-black text-[#008744]">
                    SG &amp; CI
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Casting Grades
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-xl sm:text-2xl font-black text-[#F37021]">
                    Metoda
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Lodhika GIDC, Rajkot
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-[#0284C7]/25 flex items-start gap-2.5">
                <Factory className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  Equipped with Gujarat&apos;s first{" "}
                  <strong className="text-neutral-950 dark:text-white">
                    high-pressure, horizontal-parted, flaskless moulding line
                  </strong>{" "}
                  from KOYO, Japan.
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* SECTION 1: OUR MANUFACTURING FACILITY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40">
          <div className="lg:col-span-7 space-y-4">
            <SectionOverline>Mechanised Moulding Infrastructure</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Our Manufacturing Facility
            </h2>
            <div className="space-y-3.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                HI-MAC Castings is equipped with Gujarat&apos;s first{" "}
                <strong className="text-neutral-950 dark:text-white font-semibold">
                  high-pressure, horizontal-parted, flaskless moulding line from KOYO, Japan
                </strong>
                .
              </p>
              <p>
                This advanced moulding technology supports the manufacturing of iron castings through a controlled and mechanised production process.
              </p>
              <p>
                The facility is located in Lodhika Industrial Estate (Metoda GIDC), Rajkot, Gujarat, providing convenient connectivity to Rajkot city and the nearby airport.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-900 shadow-xl">
              <Image
                src="/images/hi-mac-casting.jpg"
                alt="Automated iron foundry and precision ductile and grey iron castings at HI-MAC Castings Pvt. Ltd."
                fill
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0284C7] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                  KOYO Japan Line
                </span>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  High-Pressure Horizontal-Parted Flaskless Moulding
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: OUR CASTING CAPABILITIES */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2.5 max-w-3xl">
              <SectionOverline>Metallurgical Portfolio</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Casting Capabilities
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                HI-MAC Castings focuses on two major categories of iron castings:
              </p>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 shrink-0">
              SG Iron &amp; CI Grades
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASTING_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <article
                  key={cat.num}
                  className="group relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between space-y-6"
                >
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{ backgroundColor: cat.accent }}
                    aria-hidden="true"
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="h-11 w-11 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: `${cat.accent}18`,
                          color: cat.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="text-xs font-mono font-bold px-3 py-1 rounded-full border"
                        style={{
                          color: cat.accent,
                          borderColor: `${cat.accent}40`,
                          backgroundColor: `${cat.accent}0f`,
                        }}
                      >
                        {cat.num} &middot; {cat.code}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white leading-snug">
                      {cat.title}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap gap-2">
                    {cat.traits.map((trait) => (
                      <span
                        key={trait}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: OUR TECHNOLOGY AND INFRASTRUCTURE */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 shadow-2xl space-y-8">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#0284C7]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#008744]/15 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-4xl space-y-3.5">
            <SectionOverline tone="light" theme="inverse">
              Controlled Production Line
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              Our Technology and Infrastructure
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              The company&apos;s manufacturing infrastructure includes a high-pressure horizontal-parted flaskless moulding line supplied by KOYO, Japan.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400">
              Key Technology Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TECHNOLOGY_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="p-5 rounded-2xl bg-neutral-900/85 border border-neutral-800 flex items-start gap-3.5"
                  >
                    <div className="h-9 w-9 rounded-xl bg-[#0284C7]/20 text-sky-400 flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-neutral-500">
                        {item.num}
                      </span>
                      <p className="text-sm font-semibold text-neutral-100 leading-snug">
                        {item.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: INDUSTRIES WE SERVE & OUR LOCATION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Industries We Serve */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-5">
            <div className="space-y-2.5">
              <SectionOverline>Application Sectors</SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Industries We Serve
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Ductile iron and grey iron castings are used across a wide range of industrial applications, depending on component design, material grade, and customer specifications.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {INDUSTRIES_SERVED.map((sector) => {
                const Icon = sector.icon;
                return (
                  <div
                    key={sector.label}
                    className="p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3 shadow-xs"
                  >
                    <div
                      className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${sector.accent}18`,
                        color: sector.accent,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 leading-snug pt-1">
                      {sector.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Our Location */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-[#0284C7]/25 bg-gradient-to-br from-sky-50/70 via-white to-neutral-50 dark:from-sky-950/25 dark:via-neutral-950 dark:to-neutral-900 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <SectionOverline>Industrial Connectivity</SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Location
              </h2>
              <div className="p-4 rounded-xl bg-white/90 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#0284C7] shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200 leading-relaxed">
                  HI-MAC Castings Pvt. Ltd. is situated at Lodhika Industrial Estate (Metoda GIDC), Rajkot, Gujarat, India.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div className="p-4 rounded-xl bg-white/90 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                    <Plane className="h-3.5 w-3.5 text-[#0284C7]" />
                    <span>Rajkot Airport</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-neutral-950 dark:text-white">
                    ~17 km
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/90 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                    <Building2 className="h-3.5 w-3.5 text-[#008744]" />
                    <span>Rajkot City</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-neutral-950 dark:text-white">
                    ~15 km
                  </div>
                </div>
              </div>
            </div>

            <p className="pt-4 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Approximate distances from Lodhika Industrial Estate (Metoda GIDC); actual travel distance may vary depending on the route and starting point.
            </p>
          </div>
        </section>

        {/* SECTION 5: OUR COMMITMENT */}
        <section className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-neutral-50 via-white to-sky-50/40 dark:from-neutral-900 dark:via-neutral-950 dark:to-sky-950/20 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
          <div className="max-w-4xl space-y-3.5">
            <SectionOverline>Quality &amp; Long-Term Partnerships</SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
              Our Commitment
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
              At HI-MAC Castings, our focus is on combining technical knowledge, modern manufacturing infrastructure, and engineering capabilities to deliver iron casting solutions for diverse industrial requirements.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
              With the support of the Radhe Group of Energy, the company aims to strengthen its manufacturing capabilities and build long-term relationships with customers through consistent production and quality-focused operations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-4 pt-5 border-t border-neutral-200 dark:border-neutral-800">
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
              <a
                href="tel:+919227874005"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#008744] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#008744]" />
                <span>+91 92278 74005</span>
              </a>
              <a
                href="mailto:info@radhegroup.com"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#008744] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#008744]" />
                <span>info@radhegroup.com</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateToRoute("about-us")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider border border-neutral-300 dark:border-neutral-700 transition-colors cursor-pointer"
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
