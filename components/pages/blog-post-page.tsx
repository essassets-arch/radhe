"use client";

import { useEffect, useMemo } from "react";
import { FooterSection } from "@/components/sections/footer-section";
import { articlesData, getBlogPostBySlug, BlogPost } from "@/data/blog-posts";
import { 
  ArrowLeft, 
  ChevronRight, 
  Calendar, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Share2 
} from "lucide-react";
import { SectionOverline } from "@/components/ui/section-overline";

interface BlogPostPageProps {
  slug: string;
  onBackToBlog?: () => void;
  onBackToHome?: () => void;
}

export function BlogPostPage({ slug, onBackToBlog, onBackToHome }: BlogPostPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  const article = useMemo(() => {
    return getBlogPostBySlug(slug) || articlesData[0];
  }, [slug]);

  const relatedArticles = useMemo(() => {
    return articlesData.filter((a) => a.id !== article.id).slice(0, 3);
  }, [article.id]);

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

  const handleBlogClick = (e: React.MouseEvent) => {
    if (onBackToBlog) {
      e.preventDefault();
      onBackToBlog();
    } else {
      window.location.hash = "#blog";
    }
  };

  const handleNavigateArticle = (articleSlug: string) => {
    if (typeof window !== "undefined") {
      window.location.hash = `#blog/${articleSlug}`;
      window.dispatchEvent(new CustomEvent("navigate-route", { 
        detail: { route: "blog-post", slug: articleSlug } 
      }));
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0A0D0B] text-neutral-900 dark:text-neutral-100 font-sans antialiased">
      
      {/* Full Width Container */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-8 sm:py-12 space-y-12 sm:space-y-16">

        {/* Minimal Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 sm:pb-5 border-b border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={handleBlogClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Articles</span>
          </button>
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleHomeClick}>Home</span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer" onClick={handleBlogClick}>Engineering Blog</span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-medium truncate max-w-[180px] sm:max-w-[320px] lg:max-w-[480px]">
              {article.title}
            </span>
          </div>
        </nav>

        {/* ARTICLE HEADER */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
            <SectionOverline>
              {article.category}
            </SectionOverline>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-neutral-400" />
              {article.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-neutral-400" />
              {article.readTime}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.14]">
                {article.title}
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                {article.summary}
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400">
                <span className="font-semibold text-neutral-900 dark:text-white">{article.author}</span>
                <span>•</span>
                <span>{article.authorRole}</span>
              </div>
            </div>

            {/* Side Action Box */}
            <div className="lg:col-span-4 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Technical Project Assessment
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Connect directly with Radhe Group engineers to evaluate equipment retrofitting, fuel characteristics, and system sizing.
              </p>
              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[#008744] hover:bg-[#007038] text-white transition-all cursor-pointer text-center"
                >
                  Discuss This Project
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

        {/* CORE TAKEAWAYS */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono font-bold text-[#008744] uppercase tracking-wider">
            CORE TECHNICAL TAKEAWAYS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {article.keyPoints.map((point, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-start gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
              >
                <CheckCircle2 className="h-4 w-4 text-[#008744] shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* DETAILED BODY SECTIONS */}
        <section className="space-y-10 max-w-4xl text-neutral-800 dark:text-neutral-200">
          {article.sections.map((section, idx) => (
            <div key={idx} className="space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </section>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* APPLICATION SUMMARY */}
        <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl space-y-1.5">
          <strong className="text-neutral-900 dark:text-white uppercase font-bold text-xs tracking-wider">
            Engineering Summary & Application Note:
          </strong>
          <p>{article.technicalConclusion}</p>
        </div>

        {/* RELATED ARTICLES (WHITE COLLAGE CARDS) */}
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Related Engineering Publications
            </h2>
            <button
              type="button"
              onClick={handleBlogClick}
              className="text-xs font-semibold text-[#008744] hover:underline cursor-pointer"
            >
              View All Articles →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedArticles.map((rel) => (
              <a
                key={rel.id}
                href={`#blog/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigateArticle(rel.slug);
                }}
                className="group relative flex flex-col justify-between p-6 sm:p-8 md:p-10 bg-white hover:bg-neutral-50/70 border border-neutral-200/90 border-t-2 border-b-2 border-t-neutral-900 border-b-neutral-900 dark:bg-[#121513] dark:border-neutral-800 dark:border-t-white dark:border-b-white hover:border-t-[#008744] hover:border-b-[#008744] dark:hover:border-t-[#008744] dark:hover:border-b-[#008744] transition-all duration-300 cursor-pointer min-h-[240px] sm:min-h-[360px] lg:min-h-[420px] shadow-sm hover:shadow-xl text-left block"
              >
                {/* Top Editorial Category Kicker */}
                <div className="w-fit">
                  <span className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-mono font-bold tracking-[0.16em] uppercase text-neutral-700 dark:text-neutral-300 group-hover:text-[#008744] transition-colors">
                    <span aria-hidden="true" className="h-[2px] w-6 bg-[#008744] shrink-0" />
                    <span>{rel.category}</span>
                  </span>
                </div>

                {/* Middle */}
                <div className="my-auto py-6">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white group-hover:text-[#008744] transition-colors leading-[1.25]">
                    {rel.title}
                  </h3>
                </div>

                {/* Bottom */}
                <div className="flex items-center justify-between pt-6 border-t border-neutral-100 dark:border-neutral-800/80 text-xs text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 transition-colors">
                  <span>{rel.date}</span>
                  <ArrowRight className="h-5 w-5 text-neutral-900 dark:text-white group-hover:text-[#008744] group-hover:translate-x-2 transition-all duration-300 shrink-0" />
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
