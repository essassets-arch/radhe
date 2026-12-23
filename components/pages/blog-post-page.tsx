"use client";

import { useEffect, useMemo, useState } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { articlesData, getBlogPostBySlug } from "@/data/blog-posts";
import { SectionOverline } from "@/components/ui/section-overline";
import { ROUTE_PATHS, assetUrl, navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ChevronRight,
  Calendar,
  Clock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Mail,
  Share2,
  Check,
  List,
  BookOpen,
} from "lucide-react";

interface BlogPostPageProps {
  slug: string;
  onBackToBlog?: () => void;
  onBackToHome?: () => void;
}

export function BlogPostPage({ slug, onBackToBlog, onBackToHome }: BlogPostPageProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const article = useMemo(() => {
    return getBlogPostBySlug(slug) || articlesData[0];
  }, [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = `${article.title} | Radhe Group of Energy`;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", article.summary);
  }, [article]);

  const relatedArticles = useMemo(() => {
    return articlesData.filter((a) => a.id !== article.id).slice(0, 3);
  }, [article.id]);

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

  const handleBlogClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBackToBlog) {
      onBackToBlog();
    } else {
      navigateToRoute("blog");
    }
  };

  const handleNavigateArticle = (e: React.MouseEvent, articleSlug: string) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      navigateToRoute("blog-post", { slug: articleSlug });
    }
  };

  const handleNavigateTech = (e: React.MouseEvent) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      navigateToRoute(article.relatedTechRoute);
    }
  };

  const handleCopyShareLink = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#070908] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      {/* Main Container */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-6 sm:py-10 space-y-10 sm:space-y-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 border-b border-neutral-200 dark:border-neutral-800"
        >
          <button
            type="button"
            onClick={handleBlogClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#008744]" />
            <span>Back to All Articles</span>
          </button>
          <div className="flex flex-wrap items-center gap-1.5 min-w-0 text-[11px] sm:text-xs">
            <span
              className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              onClick={handleHomeClick}
            >
              Home
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span
              className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              onClick={handleBlogClick}
            >
              Engineering Blog
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-semibold truncate max-w-[180px] sm:max-w-[320px] lg:max-w-[460px]">
              {article.title}
            </span>
          </div>
        </nav>

        {/* ARTICLE HEADER */}
        <header className="max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
            <SectionOverline>{article.category}</SectionOverline>
            <span className="text-neutral-300 dark:text-neutral-700">&bull;</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#008744]" />
              {article.date}
            </span>
            <span className="text-neutral-300 dark:text-neutral-700">&bull;</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#008744]" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-950 dark:text-white leading-[1.1]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {article.summary}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 dark:border-neutral-800/80">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 flex items-center justify-center text-[#008744]">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-white">
                  {article.author}
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-500">
                  {article.authorRole}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 hover:border-[#008744] hover:text-[#008744] px-3.5 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#008744]" />
                  <span className="text-[#008744]">Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* FULL-WIDTH EDITORIAL COVER IMAGE */}
        <figure className="relative w-full aspect-[16/9] max-h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-sm">
          <img
            src={assetUrl(article.coverImage)}
            alt={article.coverAlt}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-neutral-950/35 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </figure>

        {/* 2-COLUMN READING LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* MAIN ARTICLE COLUMN */}
          <div className="lg:col-span-8 space-y-10 sm:space-y-12">
            {/* Core Technical Takeaways */}
            <section className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-6 sm:p-8 space-y-5">
              <div className="text-xs font-mono font-bold text-[#008744] uppercase tracking-[0.14em]">
                Core Technical Takeaways
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {article.keyPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-neutral-950/90 border border-neutral-200/80 dark:border-neutral-800 p-4 flex items-start gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Detailed Body Sections */}
            <article className="space-y-9 sm:space-y-11">
              {article.sections.map((section, idx) => (
                <section
                  key={idx}
                  id={`article-section-${idx}`}
                  className="scroll-mt-28 space-y-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[#008744] bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 rounded-md px-2 py-0.5">
                      0{idx + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white leading-snug">
                      {section.heading.replace(/^\d+\.\s*/, "")}
                    </h2>
                  </div>
                  <p className="text-[15px] sm:text-base text-neutral-700 dark:text-neutral-300 leading-[1.85]">
                    {section.body}
                  </p>
                </section>
              ))}
            </article>

            {/* Engineering Summary Callout */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 border-l-4 border-l-[#008744] bg-neutral-50/80 dark:bg-neutral-900/50 p-6 sm:p-7 space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900 dark:text-white">
                Engineering Summary &amp; Application Note
              </div>
              <p className="text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {article.technicalConclusion}
              </p>
            </div>
          </div>

          {/* STICKY SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Table of Contents */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-900 dark:text-white">
                <List className="h-3.5 w-3.5 text-[#008744]" />
                <span>In This Article</span>
              </div>
              <nav aria-label="Article Sections" className="space-y-2">
                {article.sections.map((sec, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToSection(`article-section-${idx}`)}
                    className="w-full text-left flex items-start gap-2.5 text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400 hover:text-[#008744] transition-colors py-1 cursor-pointer"
                  >
                    <span className="font-mono text-[11px] text-neutral-400 shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="leading-snug">
                      {sec.heading.replace(/^\d+\.\s*/, "")}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Linked Turnkey Technology Card */}
            <a
              href={ROUTE_PATHS[article.relatedTechRoute]}
              onClick={handleNavigateTech}
              className="group block rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-[#008744]/50 hover:shadow-md p-5 sm:p-6 space-y-2.5 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#008744]">
                  Related Technology Page
                </span>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 group-hover:text-[#008744] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div className="text-base font-bold text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors">
                {article.relatedTechLabel}
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed">
                View system configurations, operating specifications, capacities, and FAQs.
              </p>
            </a>

            {/* Direct Engineering Consultation Box */}
            <div className="rounded-2xl bg-neutral-950 text-white p-6 space-y-4 border border-neutral-800">
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                  Technical Project Assessment
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                  Connect directly with Radhe Group engineers to evaluate feedstock suitability,
                  equipment retrofitting, and plant capacity sizing.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white hover:brightness-110 active:scale-95 transition-all cursor-pointer text-center"
                >
                  Discuss This Project
                </button>
                <a
                  href="tel:+919227874005"
                  className="w-full py-2 px-3 rounded-full text-xs font-semibold text-neutral-200 hover:text-emerald-400 border border-neutral-800 hover:border-emerald-500/60 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-400" />
                  <span>+91 92278 74005</span>
                </a>
                <a
                  href="mailto:info@radhegroup.com"
                  className="w-full py-2 px-3 rounded-full text-xs font-semibold text-neutral-200 hover:text-emerald-400 border border-neutral-800 hover:border-emerald-500/60 text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Mail className="h-3.5 w-3.5 text-emerald-400" />
                  <span>info@radhegroup.com</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* RELATED ARTICLES */}
        <section className="space-y-6 pt-8 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
              Related Engineering Publications
            </h2>
            <button
              type="button"
              onClick={handleBlogClick}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#008744] hover:underline cursor-pointer shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {relatedArticles.map((rel) => (
              <a
                key={rel.id}
                href={`/blog/${rel.slug}/`}
                onClick={(e) => handleNavigateArticle(e, rel.slug)}
                className="group flex flex-col rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-xs hover:shadow-xl hover:border-[#008744]/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer text-left"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200/80 dark:border-neutral-800/80">
                  <img
                    src={assetUrl(rel.coverImage)}
                    alt={rel.coverAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    className="absolute top-0 inset-x-0 h-1"
                    style={{ backgroundColor: rel.accentColor }}
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-neutral-950/80 backdrop-blur-xs text-white px-2.5 py-1 text-[10.5px] font-medium">
                    <Clock className="h-3 w-3 text-emerald-400" />
                    {rel.readTime}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6 space-y-3">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.12em]"
                    style={{ color: rel.accentColor }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: rel.accentColor }}
                      aria-hidden="true"
                    />
                    {rel.category}
                  </span>

                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-neutral-950 dark:text-white group-hover:text-[#008744] transition-colors leading-snug">
                    {rel.title}
                  </h3>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2 flex-1">
                    {rel.summary}
                  </p>

                  <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs text-neutral-500">
                    <span>{rel.date}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors">
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* Global Footer */}
      <FooterSection />
    </div>
  );
}
