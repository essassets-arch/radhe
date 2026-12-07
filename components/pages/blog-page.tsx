"use client";

import { useState, useEffect, useMemo } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { articlesData, BlogPost } from "@/data/blog-posts";
import { 
  ArrowLeft, 
  ChevronRight, 
  Search, 
  ArrowRight, 
  X,
  Phone,
  Mail
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

const categoryList = [
  "All Articles",
  "Biomass Gasification",
  "Tyre & Plastic Pyrolysis",
  "Industrial Drying",
  "Energy Transition"
] as const;

interface BlogPageProps {
  onBackToHome?: () => void;
  onSelectArticle?: (slug: string) => void;
}

export function BlogPage({ onBackToHome, onSelectArticle }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Articles");
  const [searchQuery, setSearchQuery] = useState<string>("");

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

  const handleArticleClick = (e: React.MouseEvent, slug: string) => {
    // If normal left-click without modifiers, use SPA navigation
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      if (onSelectArticle) {
        onSelectArticle(slug);
      } else if (typeof window !== "undefined") {
        window.location.hash = `#blog/${slug}`;
        window.dispatchEvent(
          new CustomEvent("navigate-route", {
            detail: { route: "blog-post", slug },
          })
        );
      }
    }
  };

  // Filtered Articles
  const filteredArticles = useMemo(() => {
    return articlesData.filter((article) => {
      const matchCat =
        selectedCategory === "All Articles" || article.category === selectedCategory;
      const matchQuery =
        searchQuery.trim() === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.sections.some((s) => s.body.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0A0D0B] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      
      {/* Full Width Wrapper */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-8 sm:py-12 space-y-12 sm:space-y-16">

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
            <span className="text-neutral-900 dark:text-white font-medium">
              Engineering Blog
            </span>
          </div>
        </nav>

        {/* Header & Overview */}
        <header className="space-y-6">
          <SectionOverline>
            Technical Knowledge &middot; Radhe Group of Energy
          </SectionOverline>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
                Technical Articles & Engineering Publications
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                In-depth engineering analyses, process evaluations, and technical guides authored by Radhe Group's thermal and renewable engineering team. Exploring biomass gasification, continuous tyre and plastic pyrolysis, industrial rotary drying, and captive clean power.
              </p>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Engineering Consultation
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Planning an industrial biomass or pyrolysis project? Review feedstock suitability and capacity sizing with our engineering team.
              </p>
              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer text-center"
                >
                  Discuss Your Project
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

        {/* Filter and Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categoryList.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                      : "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-transparent hover:border-neutral-200 dark:border-neutral-800"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Minimal Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter articles..."
              className="w-full pl-9 pr-8 py-2 sm:py-1.5 min-h-[42px] sm:min-h-0 rounded-lg text-base sm:text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:border-[#008744] text-neutral-900 dark:text-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* ARTICLES COLLAGE (GRID OF HIGH-CONTRAST WHITE CARDS) */}
        {filteredArticles.length === 0 ? (
          <div className="py-16 text-center text-neutral-500 space-y-2 border-y border-neutral-200 dark:border-neutral-800">
            <p className="text-sm">No articles found matching your search.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All Articles");
                setSearchQuery("");
              }}
              className="text-xs text-[#008744] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredArticles.map((article) => (
              <a
                key={article.id}
                href={`#blog/${article.slug}`}
                onClick={(e) => handleArticleClick(e, article.slug)}
                className="group relative flex flex-col justify-between p-6 sm:p-8 md:p-10 bg-white hover:bg-neutral-50/70 border border-neutral-200/90 border-t-2 border-b-2 border-t-neutral-900 border-b-neutral-900 dark:bg-[#121513] dark:border-neutral-800 dark:border-t-white dark:border-b-white hover:border-t-[#008744] hover:border-b-[#008744] dark:hover:border-t-[#008744] dark:hover:border-b-[#008744] transition-all duration-300 cursor-pointer min-h-[260px] sm:min-h-[380px] lg:min-h-[460px] shadow-sm hover:shadow-xl text-left block"
              >
                {/* Top Editorial Category Kicker */}
                <div className="w-fit">
                  <span className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-mono font-bold tracking-[0.16em] uppercase text-neutral-700 dark:text-neutral-300 group-hover:text-[#008744] transition-colors">
                    <span aria-hidden="true" className="h-[2px] w-6 bg-[#008744] shrink-0" />
                    <span>{article.category}</span>
                  </span>
                </div>

                {/* Middle: Big Bold Typography Title */}
                <div className="my-auto py-6 sm:py-8">
                  <h2 className="text-2xl sm:text-3xl lg:text-[1.85rem] font-bold tracking-tight text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors leading-[1.22]">
                    {article.title}
                  </h2>
                </div>

                {/* Bottom Row: Date & Arrow */}
                <div className="flex items-center justify-between pt-6 border-t border-neutral-100 dark:border-neutral-800/80 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 transition-colors">
                  <span className="font-normal">{article.date}</span>
                  <ArrowRight className="h-5 w-5 text-neutral-900 dark:text-white group-hover:text-[#008744] group-hover:translate-x-2 transition-all duration-300 shrink-0" />
                </div>
              </a>
            ))}
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <section className="space-y-6 pb-6">
          <div className="p-8 sm:p-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-6">
            <div className="space-y-2.5 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                Discuss Your Clean Energy or Recycling Project with Radhe Group
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Have specific feedstock data, throughput targets, or thermal heating requirements? Contact Radhe Group of Energy to discuss equipment sizing, emission control parameters, and process feasibility.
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
