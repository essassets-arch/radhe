"use client";

import { useEffect } from "react";
import Image from "@/components/ui/image";
import { FooterSection } from "@/components/sections/footer-section";
import { SectionOverline } from "@/components/ui/section-overline";
import { navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Compass,
  Factory,
  FlaskConical,
  Globe,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";

interface RadheRenewableEnergyPageProps {
  onBackToHome?: () => void;
}

const CORE_ACTIVITIES = [
  {
    num: "01",
    title: "Research & Development",
    desc: "Research and innovation are central to the company's approach. Through its DSIR-approved R&D Centre and Laboratory, the company works on developing and improving technologies for renewable and non-conventional energy applications.",
    icon: FlaskConical,
    accent: "#008744",
    tag: "DSIR-Approved Centre",
  },
  {
    num: "02",
    title: "Manufacturing",
    desc: "The company manufactures equipment and systems designed for renewable energy projects and industrial applications, with an emphasis on engineering, quality, and practical performance.",
    icon: Factory,
    accent: "#F37021",
    tag: "Industrial Systems",
  },
  {
    num: "03",
    title: "Marketing & Project Solutions",
    desc: "Radhe provides renewable energy equipment and technology solutions to customers across relevant industrial sectors, supporting the adoption and implementation of alternative energy systems.",
    icon: Globe,
    accent: "#0284C7",
    tag: "Sector Deployment",
  },
];

const COMMITMENT_POINTS = [
  {
    num: "01",
    text: "Continuous research and technological innovation.",
    accent: "#008744",
  },
  {
    num: "02",
    text: "Development of renewable and non-conventional energy equipment.",
    accent: "#F37021",
  },
  {
    num: "03",
    text: "Engineering-focused manufacturing.",
    accent: "#0284C7",
  },
  {
    num: "04",
    text: "Quality-driven product development.",
    accent: "#008744",
  },
  {
    num: "05",
    text: "Practical solutions for industrial energy requirements.",
    accent: "#F37021",
  },
  {
    num: "06",
    text: "Supporting sustainable energy utilisation.",
    accent: "#0284C7",
  },
];

export function RadheRenewableEnergyPage({ onBackToHome }: RadheRenewableEnergyPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title =
      "Radhe Renewable Energy Development Pvt. Ltd. | Driving Innovation Since 1995";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Radhe Renewable Energy Development Pvt. Ltd., the core company of Radhe Group founded under Dr. Shailesh Makadia, driving DSIR-approved R&D, manufacturing, and renewable energy solutions since 1995."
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
    <div className="w-full min-h-screen bg-white dark:bg-[#070908] text-neutral-900 dark:text-neutral-100 font-sans antialiased selection:bg-[#008744]/20 selection:text-[#008744]">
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
              Radhe Renewable Energy Development Pvt. Ltd.
            </span>
          </div>
        </nav>

        {/* HERO HEADER */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Core Company of Radhe Group &middot; Est. 1995
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2.5">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                  Radhe Renewable Energy{" "}
                  <span className="bg-gradient-to-r from-[#008744] via-[#F37021] to-[#0284C7] bg-clip-text text-transparent">
                    Development Pvt. Ltd.
                  </span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl font-bold text-[#008744] tracking-tight">
                  Driving Innovation in Renewable Energy Since 1995
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Radhe Renewable Energy Development Pvt. Ltd.
                  </strong>{" "}
                  is the core company of the Radhe Group of Companies, founded under the leadership of{" "}
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Dr. Shailesh Makadia
                  </strong>
                  . The company focuses on the research and development, manufacturing, and marketing of equipment and technologies for non-conventional and renewable energy applications.
                </p>

                <p>
                  With a strong emphasis on engineering innovation and sustainable energy solutions, Radhe Renewable Energy Development Pvt. Ltd. works towards developing technologies that help industries utilise available resources more efficiently and adopt alternative energy solutions.
                </p>

                <p>
                  The company operates an R&amp;D Centre and Laboratory approved by the{" "}
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Department of Scientific and Industrial Research (DSIR), Government of India
                  </strong>
                  , supporting its focus on research, technology development, and continuous improvement.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#008744]/20 active:scale-95 cursor-pointer"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToRoute("/#green-technologies")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-300 dark:border-neutral-700 cursor-pointer"
                >
                  <span>Explore Green Technologies</span>
                </button>
              </div>
            </div>

            {/* Key Credentials Panel */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-6 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Enterprise Overview
                </span>
                <span className="text-[11px] font-mono text-[#008744] font-bold">
                  Since 1995
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
                    1995
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Founded
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#008744]">
                    DSIR
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Govt. Approved Lab
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#F37021]">
                    03
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Core Focus Areas
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#0284C7]">
                    Global
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    India &amp; Exports
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-[#008744]/25 flex items-start gap-2.5">
                <Award className="h-4 w-4 text-[#008744] shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  In-house R&amp;D Centre and Laboratory approved by the{" "}
                  <strong className="text-neutral-950 dark:text-white">
                    Department of Scientific and Industrial Research (DSIR)
                  </strong>
                  , Government of India.
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* SECTION 1: OUR CORE BUSINESS ACTIVITIES */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2.5 max-w-3xl">
              <SectionOverline>Core Capabilities</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Core Business Activities
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Radhe Renewable Energy Development Pvt. Ltd. focuses on three key areas:
              </p>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 shrink-0">
              3 Integrated Pillars
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {CORE_ACTIVITIES.map((activity) => {
              const Icon = activity.icon;
              return (
                <article
                  key={activity.num}
                  className="group relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700 flex flex-col justify-between space-y-5"
                >
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{ backgroundColor: activity.accent }}
                    aria-hidden="true"
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="h-11 w-11 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: `${activity.accent}18`,
                          color: activity.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="text-xs font-mono font-bold px-2.5 py-1 rounded-full border"
                        style={{
                          color: activity.accent,
                          borderColor: `${activity.accent}40`,
                          backgroundColor: `${activity.accent}0f`,
                        }}
                      >
                        {activity.num}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white leading-snug group-hover:text-[#008744] transition-colors">
                        {activity.num.replace(/^0/, "")}. {activity.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        {activity.desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-500">
                    {activity.tag}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: OUR VISION & DSIR RESEARCH EXCELLENCE */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#008744]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#0284C7]/15 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionOverline tone="light" theme="inverse">
                Direction &amp; Purpose
              </SectionOverline>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                Our Vision
              </h2>

              <blockquote className="p-5 sm:p-6 rounded-2xl bg-neutral-900/90 border-l-4 border-[#008744] border border-neutral-800 text-base sm:text-lg md:text-xl font-medium text-neutral-100 leading-relaxed">
                To contribute to the growth of renewable energy by developing innovative, reliable, and value-driven technologies that help industries make better use of available resources and move towards more sustainable operations.
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-[#008744]/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Compass className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-white">
                      Resource Efficiency
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Helping industries utilise available resources more efficiently with alternative energy.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-[#0284C7]/20 text-sky-400 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-white">
                      DSIR-Recognised R&amp;D
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Continuous technology validation and improvement backed by Government of India recognition.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
                <Image
                  src="/images/gasification-clean-tech.jpg"
                  alt="Clean renewable energy engineering equipment developed by Radhe Renewable Energy Development Pvt. Ltd."
                  fill
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#008744] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                    Non-Conventional Energy Systems
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    Engineering, R&amp;D &amp; Manufacturing Since 1995
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: OUR COMMITMENT */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2.5 max-w-3xl">
              <SectionOverline>Quality &amp; Engineering Standards</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Commitment
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Radhe Renewable Energy Development Pvt. Ltd. is committed to:
              </p>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#008744] shrink-0">
              6 Core Commitments
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {COMMITMENT_POINTS.map((item) => (
              <div
                key={item.num}
                className="p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 flex items-start gap-3.5 shadow-xs hover:border-[#008744]/50 transition-colors"
              >
                <div
                  className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    backgroundColor: `${item.accent}18`,
                    color: item.accent,
                  }}
                >
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400">
                    Commitment {item.num}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white leading-snug">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Statement & Call To Action */}
          <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-neutral-50 via-white to-emerald-50/40 dark:from-neutral-900 dark:via-neutral-950 dark:to-emerald-950/20 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
            <div className="max-w-4xl space-y-3">
              <SectionOverline>India &amp; International Markets</SectionOverline>
              <p className="text-base sm:text-lg md:text-xl font-semibold text-neutral-900 dark:text-white leading-relaxed">
                Through research, manufacturing, and technology development, the company aims to contribute to the advancement of renewable energy solutions in India and international markets.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                <a
                  href="tel:+919904999644"
                  className="inline-flex items-center gap-1.5 font-semibold hover:text-[#008744] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#008744]" />
                  <span>+91 99049 99644</span>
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
          </div>
        </section>
      </div>

      <FooterSection />
    </div>
  );
}
