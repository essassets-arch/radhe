"use client";

import { useEffect, useState, useCallback } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { SectionOverline } from "@/components/ui/section-overline";
import { assetUrl, navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Award,
  BadgeCheck,
  ZoomIn,
  X,
  Phone,
  Mail,
  ArrowRight,
  UserCheck,
} from "lucide-react";

interface AwardsAchievementsPageProps {
  onBackToHome?: () => void;
}

type AwardCategory = "all" | "trophies" | "certificates";

interface AwardItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  category: Exclude<AwardCategory, "all">;
  presenter: string;
  recipient: string;
  description: string;
}

const AWARDS_GALLERY: AwardItem[] = [
  {
    id: "global-clean-energy-2018",
    image: "/images/awards/global-clean-energy-award-2018.jpeg",
    title: "Gasification Global Clean Energy Award 2018",
    subtitle: "Winner — Innovative Engineering for Clean Solution",
    category: "trophies",
    presenter: "Mission Energy Foundation · Gasification India 2018 (Waste to Energy)",
    recipient: "Radhe Renewable Energy Development Pvt. Ltd.",
    description:
      "Honoured as Winner for Innovative Engineering for Clean Solution at Gasification India 2018, recognising Radhe Group's pioneering gasification and waste-to-energy systems.",
  },
  {
    id: "national-business-leadership",
    image: "/images/awards/national-business-leadership-award.jpg",
    title: "National Business Leadership Award",
    subtitle: "Industrial Entrepreneurship & Clean Energy Leadership",
    category: "trophies",
    presenter: "Indian International Council for Industries & Trade",
    recipient: "Dr. Shailesh Vallabhdas Makadia · Radhe Renewable Energy Development Pvt. Ltd.",
    description:
      "Conferred upon Dr. Shailesh V. Makadia in recognition of exemplary business leadership and sustained contribution to indigenous industrial and renewable energy manufacturing.",
  },
  {
    id: "rashtriya-samaan-puraskar",
    image: "/images/awards/rashtriya-samaan-puraskar-egsi.jpg",
    title: "Rashtriya Samaan Puraskar with Medal",
    subtitle: "Contribution to Industrial & Economic Progress",
    category: "trophies",
    presenter: "Economic Growth Society of India (E.G.S.I.)",
    recipient: "Dr. Shailesh V. Makadia",
    description:
      "National honour and commemorative medal presented by the Economic Growth Society of India for notable achievements in technology-led industrial growth and energy self-reliance.",
  },
  {
    id: "pcra-conservation-recognition",
    image: "/images/awards/pcra-ministry-of-petroleum.jpg",
    title: "PCRA Energy Conservation Recognition",
    subtitle: "Fuel Conservation & Alternative Industrial Energy",
    category: "trophies",
    presenter: "Petroleum Conservation Research Association (Ministry of Petroleum & Natural Gas)",
    recipient: "Radhe Group of Energy",
    description:
      "Recognised by the Petroleum Conservation Research Association (PCRA) for advancing industrial fuel conservation and helping industries transition away from imported fossil fuels.",
  },
  {
    id: "jubilant-organosys-partner-2010",
    image: "/images/awards/jubilant-organosys-partner-2010.jpg",
    title: "Partners in Progress Meet 2010",
    subtitle: "Strategic Industrial Partner Recognition",
    category: "certificates",
    presenter: "Jubilant Organosys Limited (Signed by Shyam S. Bhartia, CMD)",
    recipient: "M/s. Radhe Renewable Energy Development Pvt. Ltd.",
    description:
      "Official certificate of appreciation presented at the Partners in Progress Meet 2010, acknowledging Radhe Renewable Energy Development as a valued industrial partner.",
  },
  {
    id: "indo-african-chamber-2008",
    image: "/images/awards/indo-african-chamber-certificate-2008.jpg",
    title: "Indo-African Chamber of Commerce & Industries",
    subtitle: "International Trade & Renewable Energy Expansion",
    category: "certificates",
    presenter: "Indo-African Chamber of Commerce & Industries (IACCI)",
    recipient: "M/s. Radhe Renewable Energy Dev. P. Ltd. (Dr. S. V. Makadia, M.D.)",
    description:
      "Official membership certification recognizing Radhe's leadership in biomass briquetting plants and coal/biomass gasifiers and supporting global clean energy expansion across African nations.",
  },
];

export function AwardsAchievementsPage({ onBackToHome }: AwardsAchievementsPageProps) {
  const [activeFilter, setActiveFilter] = useState<AwardCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Awards & Achievements | Radhe Group of Energy";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Explore national awards, honours, and certificates of Radhe Group of Energy and Founder Dr. Shailesh V. Makadia."
    );
  }, []);

  const filteredAwards =
    activeFilter === "all"
      ? AWARDS_GALLERY
      : AWARDS_GALLERY.filter((item) => item.category === activeFilter);

  const selectedAward = selectedIndex !== null ? filteredAwards[selectedIndex] ?? null : null;

  const handleCloseLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredAwards.length - 1 : prev - 1;
    });
  }, [filteredAwards.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredAwards.length - 1 ? 0 : prev + 1;
    });
  }, [filteredAwards.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseLightbox();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, handleCloseLightbox, handlePrev, handleNext]);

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
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-6 sm:py-10 space-y-12 sm:space-y-16">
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
            <span
              className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              onClick={handleHomeClick}
            >
              Home
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-semibold">
              Awards &amp; Achievements
            </span>
          </div>
        </nav>

        {/* AWARDS, TROPHIES & CERTIFICATES GALLERY */}
        <section id="awards-gallery" className="space-y-8 sm:space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2 max-w-2xl">
              <SectionOverline>Honours, Trophies &amp; Citations</SectionOverline>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
                National Awards &amp; Industry Recognitions
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                Click any trophy or certificate below to inspect the full-resolution photograph and
                citation details.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(
                [
                  { id: "all", label: `All (${AWARDS_GALLERY.length})` },
                  {
                    id: "trophies",
                    label: `Trophies & Honours (${AWARDS_GALLERY.filter((a) => a.category === "trophies").length})`,
                  },
                  {
                    id: "certificates",
                    label: `Certificates (${AWARDS_GALLERY.filter((a) => a.category === "certificates").length})`,
                  },
                ] as const
              ).map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveFilter(tab.id);
                      setSelectedIndex(null);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer border ${
                      isActive
                        ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-sm"
                        : "bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:border-[#008744] hover:text-[#008744]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Mobile / 3-Column Desktop Portrait-Safe Gallery Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7">
            {filteredAwards.map((award, idx) => (
              <article
                key={award.id}
                onClick={() => setSelectedIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex(idx);
                  }
                }}
                aria-label={`Inspect ${award.title}`}
                className="group flex flex-col rounded-xl sm:rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-xs hover:shadow-xl hover:border-[#008744]/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#008744]"
              >
                {/* Portrait-Safe Display Frame — preserves full trophy height & engraved base plaques */}
                <div className="relative w-full aspect-[3/4] bg-gradient-to-b from-neutral-100 via-neutral-50 to-neutral-100/90 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 p-2 sm:p-4 overflow-hidden flex items-center justify-center border-b border-neutral-200/80 dark:border-neutral-800/80">
                  <img
                    src={assetUrl(award.image)}
                    alt={`${award.title} — ${award.presenter}`}
                    loading="lazy"
                    className="w-full h-full object-contain rounded-md sm:rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-sm"
                  />

                  {/* Subtle Hover Zoom Indicator */}
                  <span className="absolute top-2 right-2 sm:top-3 sm:right-3 inline-flex items-center gap-1 rounded-full bg-neutral-900/80 text-white px-2 sm:px-2.5 py-1 text-[10px] font-semibold opacity-0 group-hover:opacity-100 group-hover:bg-[#008744] transition-all shadow-xs">
                    <ZoomIn className="h-3 w-3" />
                    <span className="hidden sm:inline">View</span>
                  </span>
                </div>

                {/* Card Metadata */}
                <div className="flex flex-1 flex-col p-3 sm:p-5 md:p-6 space-y-2 sm:space-y-3">
                  <div className="space-y-0.5 sm:space-y-1">
                    <h2 className="text-[13px] sm:text-base md:text-lg font-bold tracking-tight text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors leading-snug">
                      {award.title}
                    </h2>
                    <p className="text-[10.5px] sm:text-xs font-semibold text-neutral-600 dark:text-neutral-300 leading-snug">
                      {award.subtitle}
                    </p>
                  </div>

                  <p className="text-[11px] sm:text-xs md:text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed flex-1 line-clamp-3 sm:line-clamp-none">
                    {award.description}
                  </p>

                  <div className="pt-2 sm:pt-3 border-t border-neutral-100 dark:border-neutral-800/80 space-y-1 sm:space-y-1.5 text-[10px] sm:text-[11.5px]">
                    <div className="flex items-start gap-1.5 sm:gap-2 text-neutral-700 dark:text-neutral-300">
                      <BadgeCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#008744] shrink-0 mt-0.5" />
                      <span className="leading-snug">
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Conferred by:
                        </strong>{" "}
                        {award.presenter}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 sm:gap-2 text-neutral-600 dark:text-neutral-400">
                      <UserCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-neutral-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{award.recipient}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXECUTIVE CTA */}
        <section className="rounded-3xl bg-neutral-950 text-white p-7 sm:p-10 md:p-12 lg:p-14 border border-neutral-800 overflow-hidden relative">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #008744 0%, transparent 70%)" }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-emerald-400">
                <Award className="h-3.5 w-3.5" />
                <span>Partner with an Award-Winning Engineering Team</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
                Ready to Discuss Your Industrial Energy Project?
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Connect directly with our engineering leadership for turnkey plant specifications,
                feedstock evaluation, and commercial feasibility proposals.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openContact}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/40 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="tel:+919227874005"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:border-emerald-500 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>+91 92278 74005</span>
                </a>
                <a
                  href="mailto:info@radhegroup.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:border-emerald-500 hover:text-emerald-400 transition-colors"
                >
                  <Mail className="h-4 w-4 text-emerald-400" />
                  <span>info@radhegroup.com</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for High-Resolution Inspection */}
      {selectedAward && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAward.title}
          onClick={handleCloseLightbox}
          className="fixed inset-0 z-[100] bg-neutral-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92dvh] rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseLightbox}
              aria-label="Close full image view"
              className="absolute top-3 right-3 z-20 h-10 w-10 rounded-full bg-neutral-900/85 text-white hover:bg-[#008744] flex items-center justify-center transition-colors cursor-pointer shadow-md"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left: Full Portrait Image */}
            <div className="md:col-span-7 relative bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center p-4 sm:p-6 max-h-[58dvh] md:max-h-[92dvh]">
              <img
                src={assetUrl(selectedAward.image)}
                alt={selectedAward.title}
                className="max-h-[52dvh] md:max-h-[84dvh] w-auto max-w-full object-contain rounded-lg shadow-lg"
              />

              {/* Prev / Next Controls */}
              {filteredAwards.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous award"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 dark:bg-neutral-800/90 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-700 hover:bg-[#008744] hover:text-white hover:border-[#008744] flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next award"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 dark:bg-neutral-800/90 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-700 hover:bg-[#008744] hover:text-white hover:border-[#008744] flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Right: Plaque Citation & Details */}
            <div className="md:col-span-5 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-6 overflow-y-auto max-h-[34dvh] md:max-h-[92dvh]">
              <div className="space-y-4 pr-6">
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight">
                    {selectedAward.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#008744]">
                    {selectedAward.subtitle}
                  </p>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {selectedAward.description}
                </p>

                <div className="rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 p-4 space-y-3 text-xs sm:text-[13px]">
                  <div>
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                      Conferred By
                    </div>
                    <div className="font-semibold text-neutral-900 dark:text-white mt-0.5">
                      {selectedAward.presenter}
                    </div>
                  </div>
                  <div className="border-t border-neutral-200/80 dark:border-neutral-800 pt-2.5">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                      Awarded To
                    </div>
                    <div className="font-semibold text-neutral-900 dark:text-white mt-0.5">
                      {selectedAward.recipient}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500">
                <span>
                  Photo {selectedIndex + 1} of {filteredAwards.length}
                </span>
                <span className="hidden sm:inline">Use ← / → keys or Esc to close</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <FooterSection />
    </div>
  );
}
