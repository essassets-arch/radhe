import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutCaseSection } from "@/components/sections/about-case-section";
import { GreenTechnologiesSection } from "@/components/sections/green-technologies-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { FactsSection } from "@/components/sections/facts-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FooterSection } from "@/components/sections/footer-section";
import { ContactModal } from "@/components/contact-modal";
import { SmoothScroll } from "@/components/smooth-scroll";
import { BiomassGasificationPage } from "@/components/pages/biomass-gasification-page";
import { PyrolysisPage } from "@/components/pages/pyrolysis-page";
import { DryingPage } from "@/components/pages/drying-page";
import { BlogPage } from "@/components/pages/blog-page";
import { BlogPostPage } from "@/components/pages/blog-post-page";
import { BriquettingPage } from "@/components/pages/briquetting-page";
import { COGenerationPage } from "@/components/pages/co-generation-page";
import { PowerGenerationPage } from "@/components/pages/power-generation-page";
import { WasteHeatRecoveryPage } from "@/components/pages/waste-heat-recovery-page";
import { FluidizedBedPage } from "@/components/pages/fluidized-bed-page";
import { AboutPage } from "@/components/pages/about-page";

type RouteType = "home" | "about-us" | "biomass-gasification" | "pyrolysis" | "drying" | "blog" | "blog-post" | "briquetting" | "co-generation" | "power-generation" | "waste-heat-recovery" | "fluidized-bed";

function getActiveBlogSlug(): string {
  if (typeof window === "undefined") return "";
  const hash = window.location.hash || "";
  const match = hash.match(/^#\/?blog\/(.+)$/i);
  if (match) return match[1].toLowerCase();
  return "";
}

function getActiveRoute(): RouteType {
  if (typeof window === "undefined") return "home";
  const rawHash = (window.location.hash || "").toLowerCase();
  const rawPath = (window.location.pathname || "").toLowerCase();
  const cleanHash = rawHash.replace(/^#\/?/, "").split("?")[0].replace(/\/+$/, "");
  const cleanPath = rawPath.replace(/^\/+/, "").split("?")[0].replace(/\/+$/, "");

  if (
    cleanHash === "about" ||
    cleanHash === "about-us" ||
    cleanHash === "about-page" ||
    cleanHash === "about-radhe" ||
    cleanHash === "about-radhe-group" ||
    cleanHash === "about-company" ||
    cleanPath === "about" ||
    cleanPath === "about-us" ||
    cleanPath === "about-page"
  ) {
    return "about-us";
  }

  if (
    cleanHash.startsWith("blog/") ||
    cleanPath.startsWith("blog/")
  ) {
    return "blog-post";
  }

  if (
    cleanHash === "blog" ||
    cleanPath === "blog"
  ) {
    return "blog";
  }

  if (
    cleanHash === "fluidized-bed" ||
    cleanHash === "fluidized-bed-hot-air-generators" ||
    cleanHash.startsWith("fluidized") ||
    cleanHash.includes("fluidized") ||
    cleanHash.includes("hot-air") ||
    cleanPath.includes("fluidized") ||
    cleanPath.includes("hot-air")
  ) {
    return "fluidized-bed";
  }

  if (
    cleanHash === "waste-heat-recovery" ||
    cleanHash.startsWith("waste-heat") ||
    cleanHash.includes("waste-heat") ||
    cleanHash.includes("heat-pipe") ||
    cleanHash.includes("heat-recovery") ||
    cleanPath.includes("waste-heat") ||
    cleanPath.includes("heat-pipe") ||
    cleanPath.includes("heat-recovery")
  ) {
    return "waste-heat-recovery";
  }

  if (
    cleanHash === "power-generation" ||
    cleanHash.startsWith("power") ||
    cleanHash.includes("power-generation") ||
    cleanHash.includes("gas-to-engine") ||
    cleanPath.includes("power-generation")
  ) {
    return "power-generation";
  }

  if (
    cleanHash === "co-generation" ||
    cleanHash.includes("co-generation") ||
    cleanPath.includes("co-generation")
  ) {
    return "co-generation";
  }

  if (
    cleanHash === "briquetting" ||
    cleanHash.includes("briquetting") ||
    cleanPath.includes("briquetting")
  ) {
    return "briquetting";
  }

  if (
    cleanHash === "drying" ||
    cleanHash.includes("drying") ||
    cleanPath.includes("drying")
  ) {
    return "drying";
  }

  if (
    cleanHash === "pyrolysis" ||
    cleanHash.includes("pyrolysis") ||
    cleanPath.includes("pyrolysis")
  ) {
    return "pyrolysis";
  }

  if (
    cleanHash === "biomass-gasification" ||
    cleanHash.includes("biomass-gasification") ||
    cleanPath.includes("biomass-gasification")
  ) {
    return "biomass-gasification";
  }

  return "home";
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteType>(getActiveRoute);
  const [currentBlogSlug, setCurrentBlogSlug] = useState<string>(getActiveBlogSlug);

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (typeof window !== "undefined") {
        const lenis = (window as unknown as { lenis?: { scrollTo: (target: number, opts?: unknown) => void } }).lenis;
        if (lenis) {
          lenis.scrollTo(0, { immediate: true });
        }
      }
    };

    const scrollToAnchor = (anchor: string) => {
      const targetId = anchor.replace(/^#\/?/, "");
      if (!targetId || targetId === "home") {
        scrollToTop();
        return;
      }
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const lenis = (window as unknown as { lenis?: { scrollTo: (target: HTMLElement, opts?: unknown) => void } }).lenis;
          if (lenis) {
            lenis.scrollTo(el, { offset: -90 });
          } else {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }, 100);
    };

    const handleLocationChange = () => {
      const nextRoute = getActiveRoute();
      setCurrentRoute(nextRoute);
      setCurrentBlogSlug(getActiveBlogSlug());
      if (nextRoute !== "home") {
        scrollToTop();
      } else if (window.location.hash) {
        scrollToAnchor(window.location.hash);
      }
    };

    // Immediately sync route on mount and after tick to guarantee hash detection
    handleLocationChange();
    const timer = setTimeout(handleLocationChange, 50);

    const handleCustomRoute = (e: Event) => {
      const customEvent = e as CustomEvent<string | { route: RouteType; slug?: string; anchor?: string }>;
      let nextRoute: RouteType = "home";
      let targetAnchor: string | undefined;

      if (typeof customEvent.detail === "string") {
        const normalized = customEvent.detail.replace(/^#\/?/, "").toLowerCase();
        if (normalized === "about" || normalized === "about-us" || normalized === "about-page" || normalized === "about-radhe") {
          nextRoute = "about-us";
        } else {
          nextRoute = (normalized as RouteType) || "home";
        }
        setCurrentRoute(nextRoute);
        setCurrentBlogSlug(getActiveBlogSlug());
      } else if (customEvent.detail && typeof customEvent.detail === "object") {
        if (
          customEvent.detail.route === ("about" as unknown) ||
          customEvent.detail.route === "about-us" ||
          customEvent.detail.anchor === "#about" ||
          customEvent.detail.anchor === "#about-us"
        ) {
          nextRoute = "about-us";
        } else {
          nextRoute = customEvent.detail.route;
        }
        targetAnchor = customEvent.detail.anchor;
        setCurrentRoute(nextRoute);
        if (customEvent.detail.slug) {
          setCurrentBlogSlug(customEvent.detail.slug);
        } else {
          setCurrentBlogSlug(getActiveBlogSlug());
        }
      } else {
        nextRoute = getActiveRoute();
        setCurrentRoute(nextRoute);
        setCurrentBlogSlug(getActiveBlogSlug());
      }

      if (nextRoute !== "home") {
        scrollToTop();
      } else if (targetAnchor) {
        scrollToAnchor(targetAnchor);
      }
    };

    window.addEventListener("hashchange", handleLocationChange);
    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("navigate-route", handleCustomRoute as EventListener);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", handleLocationChange);
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("navigate-route", handleCustomRoute as EventListener);
    };
  }, []);

  const handleBackToHome = () => {
    if (typeof window !== "undefined") {
      // Remove hash and keep clean URL
      if (window.location.hash) {
        history.pushState(null, "", window.location.pathname);
      }
    }
    setCurrentRoute("home");
    setCurrentBlogSlug("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToBlog = () => {
    if (typeof window !== "undefined") {
      window.location.hash = "#blog";
    }
    setCurrentRoute("blog");
    setCurrentBlogSlug("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectArticle = (slug: string) => {
    if (typeof window !== "undefined") {
      window.location.hash = `#blog/${slug}`;
    }
    setCurrentBlogSlug(slug);
    setCurrentRoute("blog-post");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased overflow-x-clip">
      <SmoothScroll />
      <Header />

      {currentRoute === "about-us" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <AboutPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "fluidized-bed" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <FluidizedBedPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "waste-heat-recovery" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <WasteHeatRecoveryPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "power-generation" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <PowerGenerationPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "co-generation" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <COGenerationPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "biomass-gasification" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <BiomassGasificationPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "pyrolysis" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <PyrolysisPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "drying" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <DryingPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "briquetting" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <BriquettingPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "blog-post" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <BlogPostPage
            slug={currentBlogSlug || getActiveBlogSlug()}
            onBackToBlog={handleBackToBlog}
            onBackToHome={handleBackToHome}
          />
        </main>
      ) : currentRoute === "blog" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <BlogPage
            onBackToHome={handleBackToHome}
            onSelectArticle={handleSelectArticle}
          />
        </main>
      ) : (
        <main>
          <HeroSection />
          <AboutCaseSection />
          <GreenTechnologiesSection />
          <PhilosophySection />
          <FactsSection />
          <TechnologySection />
          <GallerySection />
          <FaqSection
            id="faq"
            title="Frequently Asked Questions"
            subtitle="Clear, authoritative answers about Radhe Group biomass gasifiers, syngas quality, industrial conversions, and economics."
            badge="FREQUENTLY ASKED QUESTIONS"
          />
          <ContactSection />
          <FooterSection />
        </main>
      )}
      <ContactModal />
    </div>
  );
}
