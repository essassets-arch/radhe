"use client";

import { useState, useEffect, useMemo } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { articlesData, BlogPost } from "@/data/blog-posts";
import { SectionOverline } from "@/components/ui/section-overline";
import { assetUrl, navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ChevronRight,
  Search,
  ArrowRight,
  X,
  Phone,
  Mail,
  Calendar,
  Clock,
  BookOpen,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const categoryList = [
  "All Articles",
  "Biomass Gasification",
  "Tyre & Plastic Pyrolysis",
  "Industrial Drying",
  "Energy Transition",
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
    document.title = "Engineering Blog & Technical Articles | Radhe Group of Energy";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Technical engineering guides and research publications by Radhe Group of Energy covering biomass gasification, continuous tyre pyrolysis, industrial drying, captive power, and waste heat recovery."
    );
  }, []);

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

  const handleArticleClick = (e: React.MouseEvent, slug: string) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      if (onSelectArticle) {
        onSelectArticle(slug);
      } else {
        navigateToRoute("blog-post", { slug });
      }
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Articles": articlesData.length };
    for (const article of articlesData) {
      counts[article.category] = (counts[article.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articlesData.filter((article) => {
      const matchCat =
        selectedCategory === "All Articles" || article.category === selectedCategory;
      const matchQuery =
        q === "" ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q) ||
        article.sections.some((s) => s.body.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showFeatured =
    selectedCategory === "All Articles" &&
    searchQuery.trim() === "" &&
    filteredArticles.length > 0;
  const featuredArticle: BlogPost | null = showFeatured ? filteredArticles[0] : null;
  const gridArticles: BlogPost[] = showFeatured
    ? filteredArticles.slice(1)
    : filteredArticles;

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
              Engineering Blog
            </span>
          </div>
        </nav>

        {/* EDITORIAL MASTHEAD */}
        <header className="space-y-6">
          <SectionOverline>
            Radhe Engineering Journal &middot; Technical Insights &amp; Research
          </SectionOverline>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
            <div className="max-w-3xl space-y-3.5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                Engineering{" "}
                <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#F37021] bg-clip-text text-transparent">
                  Insights &amp; Articles
                </span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
                Practical engineering analyses, thermodynamic evaluations, and process guides
                authored by Radhe Group&apos;s R&amp;D and industrial project teams.
              </p>
            </div>

            {/* Compact Editorial Stats + Search */}
            <div className="w-full lg:w-[340px] shrink-0 space-y-3">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search gasification, pyrolysis, rCB..."
                  aria-label="Search engineering articles"
                  className="w-full pl-10 pr-9 py-2.5 min-h-[44px] rounded-full text-base sm:text-sm bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:border-[#008744] focus:ring-2 focus:ring-[#008744]/15 text-neutral-900 dark:text-white placeholder:text-neutral-400 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-300 flex items-center justify-center cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between px-1 text-[11px] font-medium text-neutral-500">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-[#008744]" />
                  <span>{articlesData.length} Technical Publications</span>
                </span>
                <span>4 Engineering Domains</span>
              </div>
            </div>
          </div>

          {/* CATEGORY FILTER BAR */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 dark:border-neutral-800">
            <div className="flex flex-wrap items-center gap-2 pt-4">
              {categoryList.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold tracking-wide transition-all cursor-pointer border ${
                      isActive
                        ? "bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-neutral-950 dark:border-white shadow-sm"
                        : "bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:border-[#008744] hover:text-[#008744]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/20 dark:bg-neutral-900/15 text-white dark:text-neutral-900"
                          : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {(selectedCategory !== "All Articles" || searchQuery.trim() !== "") && (
              <div className="pt-4 flex items-center gap-3 text-xs text-neutral-500">
                <span>
                  Showing <strong className="text-neutral-900 dark:text-white">{filteredArticles.length}</strong>{" "}
                  {filteredArticles.length === 1 ? "article" : "articles"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Articles");
                    setSearchQuery("");
                  }}
                  className="text-[#008744] font-semibold hover:underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>
        </header>

        {/* FEATURED LEAD ARTICLE (Shown on default All Articles view) */}
        {featuredArticle && (
          <section aria-label="Featured Article">
            <a
              href={`/blog/${featuredArticle.slug}/`}
              onClick={(e) => handleArticleClick(e, featuredArticle.slug)}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 hover:border-[#008744]/50 hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              {/* Left Cover Visual */}
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[430px] overflow-hidden bg-neutral-200 dark:bg-neutral-900">
                <img
                  src={assetUrl(featuredArticle.coverImage)}
                  alt={featuredArticle.coverAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-neutral-950/10 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 inline-flex items-center gap-1.5 rounded-full bg-neutral-950/85 backdrop-blur-md text-white px-3.5 py-1.5 text-[11px] font-mono font-bold uppercase tracking-wider border border-white/15">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Featured Publication</span>
                </div>
              </div>

              {/* Right Editorial Copy */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                    <span
                      className="inline-flex items-center gap-2 font-mono font-bold uppercase tracking-[0.14em]"
                      style={{ color: featuredArticle.accentColor }}
                    >
                      <span
                        className="h-[2px] w-5 rounded-full"
                        style={{ backgroundColor: featuredArticle.accentColor }}
                        aria-hidden="true"
                      />
                      {featuredArticle.category}
                    </span>
                    <span className="text-neutral-300 dark:text-neutral-700">&bull;</span>
                    <span className="inline-flex items-center gap-1 text-neutral-500">
                      <Clock className="h-3.5 w-3.5" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors leading-[1.18]">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {featuredArticle.summary}
                  </p>

                  {/* Top 2 Engineering Highlights */}
                  <ul className="space-y-2 pt-1">
                    {featuredArticle.keyPoints.slice(0, 2).map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#008744] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Row */}
                <div className="pt-5 border-t border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-neutral-900 dark:text-white truncate">
                      {featuredArticle.author}
                    </div>
                    <div className="text-[11px] text-neutral-500 flex items-center gap-1.5 mt-0.5">
                      <Calendar className="h-3 w-3" />
                      <span>{featuredArticle.date}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 group-hover:bg-[#008744] group-hover:text-white px-4 py-2 text-xs font-bold transition-colors shrink-0">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </a>
          </section>
        )}

        {/* ARTICLES GRID */}
        {filteredArticles.length === 0 ? (
          <div className="py-20 px-6 text-center rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-4">
            <div className="mx-auto h-12 w-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-400">
              <Search className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                No matching engineering articles
              </h3>
              <p className="text-sm text-neutral-500 max-w-md mx-auto">
                Try searching with broader terms such as gasification, pyrolysis, drying, or waste heat.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All Articles");
                setSearchQuery("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#008744] hover:bg-[#007038] text-white px-5 py-2 text-xs font-bold transition-colors cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <section aria-label="Engineering Articles List" className="space-y-6">
            {showFeatured && (
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                  Latest Engineering Publications
                </h2>
                <span className="text-xs font-mono text-neutral-500">
                  {gridArticles.length} more guides
                </span>
              </div>
            )}

            <div
              className={
                showFeatured && gridArticles.length === 5
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-7"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
              }
            >
              {gridArticles.map((article, idx) => {
                const isWideRow = showFeatured && gridArticles.length === 5 && idx >= 3;
                const colSpanClass =
                  showFeatured && gridArticles.length === 5
                    ? isWideRow
                      ? "lg:col-span-3"
                      : "lg:col-span-2"
                    : "";

                return (
                  <a
                    key={article.id}
                    href={`/blog/${article.slug}/`}
                    onClick={(e) => handleArticleClick(e, article.slug)}
                    className={`group flex flex-col rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-xs hover:shadow-xl hover:border-[#008744]/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer text-left ${colSpanClass}`}
                  >
                    {/* Cover Photo */}
                    <div
                      className={`relative w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200/80 dark:border-neutral-800/80 ${
                        isWideRow ? "aspect-[16/9]" : "aspect-[16/10]"
                      }`}
                    >
                      <img
                        src={assetUrl(article.coverImage)}
                        alt={article.coverAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-neutral-950/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
                        aria-hidden="true"
                      />
                      {/* Top Colored Hover Bar */}
                      <span
                        className="absolute top-0 inset-x-0 h-1 transition-all duration-300 opacity-90 group-hover:h-1.5"
                        style={{ backgroundColor: article.accentColor }}
                        aria-hidden="true"
                      />
                      {/* Read Time Pill */}
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-neutral-950/80 backdrop-blur-xs text-white px-2.5 py-1 text-[10.5px] font-medium">
                        <Clock className="h-3 w-3 text-emerald-400" />
                        {article.readTime}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6 space-y-3.5">
                      {/* Category & Date */}
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className="inline-flex items-center gap-1.5 font-mono font-bold uppercase tracking-[0.12em] truncate"
                          style={{ color: article.accentColor }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: article.accentColor }}
                            aria-hidden="true"
                          />
                          {article.category}
                        </span>
                        <span className="text-neutral-400 shrink-0 font-mono">
                          {article.number}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-[1.2rem] font-bold tracking-tight text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors leading-snug">
                        {article.title}
                      </h3>

                      {/* Summary Excerpt */}
                      <p className="text-xs sm:text-[13.5px] text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3 flex-1">
                        {article.summary}
                      </p>

                      {/* Footer Row */}
                      <div className="pt-4 mt-1 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-3">
                        <div className="text-[11px] text-neutral-500 min-w-0 truncate">
                          <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                            {article.date}
                          </span>
                          <span className="mx-1.5 text-neutral-300 dark:text-neutral-700">&middot;</span>
                          <span className="truncate">{article.author}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors shrink-0">
                          <span>Read</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* EXECUTIVE CTA BANNER */}
        <section className="rounded-3xl bg-neutral-950 text-white p-7 sm:p-10 md:p-12 lg:p-14 border border-neutral-800 overflow-hidden relative">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #008744 0%, transparent 70%)" }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-emerald-400">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Direct Engineering Consultation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
                Discuss Your Clean Energy or Recycling Project
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Have specific feedstock data, throughput targets, or thermal heating requirements?
                Speak with Radhe Group engineers for equipment sizing and feasibility evaluation.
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

      {/* Global Footer */}
      <FooterSection />
    </div>
  );
}
