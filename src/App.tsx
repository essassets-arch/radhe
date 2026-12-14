import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { GreenTechnologiesSection } from "@/components/sections/green-technologies-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { FactsSection } from "@/components/sections/facts-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { ClientsMapSection } from "@/components/sections/clients-map-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FooterSection } from "@/components/sections/footer-section";
import { ContactModal } from "@/components/contact-modal";
import { IntroOverlay } from "@/components/intro-overlay";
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
import { AwardsAchievementsPage } from "@/components/pages/awards-achievements-page";
import { RadheRenewableEnergyPage } from "@/components/pages/radhe-renewable-energy-page";
import { HiGreenCarbonPage } from "@/components/pages/hi-green-carbon-page";
import { HiMacCastingPage } from "@/components/pages/hi-mac-casting-page";
import { HiCanIndustriesPage } from "@/components/pages/hi-can-industries-page";
import { VitagreenPage } from "@/components/pages/vitagreen-page";
import {
  RouteType,
  resolveRouteFromLocation,
  resolveRouteFromHref,
  getRoutePath,
  navigateToRoute,
  isFileProtocol,
} from "@/lib/routes";

export default function App() {
  const initial = resolveRouteFromLocation();
  const [currentRoute, setCurrentRoute] = useState<RouteType>(initial.route);
  const [currentBlogSlug, setCurrentBlogSlug] = useState<string>(initial.slug);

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

    const syncFromLocation = () => {
      const resolved = resolveRouteFromLocation();
      if (resolved.shouldNormalizeUrl) {
        window.history.replaceState(
          { route: resolved.route, slug: resolved.slug },
          "",
          resolved.canonicalUrl
        );
      }
      setCurrentRoute(resolved.route);
      setCurrentBlogSlug(resolved.slug);

      if (resolved.anchor && resolved.anchor !== "#contact") {
        scrollToAnchor(resolved.anchor);
      } else if (resolved.route !== "home") {
        scrollToTop();
      }
    };

    syncFromLocation();

    const handleCustomRoute = (e: Event) => {
      const customEvent = e as CustomEvent<string | { route: RouteType | string; slug?: string; anchor?: string }>;
      let nextRoute: RouteType = "home";
      let nextSlug = "";
      let targetAnchor: string | undefined;

      if (typeof customEvent.detail === "string") {
        const resolved = resolveRouteFromHref(customEvent.detail);
        nextRoute = resolved.route;
        nextSlug = resolved.slug;
        targetAnchor = resolved.anchor;
        const canonicalUrl = targetAnchor
          ? `${getRoutePath(nextRoute, nextSlug)}${targetAnchor}`
          : getRoutePath(nextRoute, nextSlug);
        if (!isFileProtocol() && `${window.location.pathname}${window.location.hash}` !== canonicalUrl) {
          window.history.pushState({ route: nextRoute, slug: nextSlug }, "", canonicalUrl);
        }
      } else if (customEvent.detail && typeof customEvent.detail === "object") {
        const detailRoute = customEvent.detail.route;
        const resolved = resolveRouteFromHref(
          typeof detailRoute === "string" ? detailRoute : ""
        );
        nextRoute =
          detailRoute === "home" ||
          detailRoute === "about-us" ||
          detailRoute === "awards-achievements" ||
          detailRoute === "radhe-renewable-energy" ||
          detailRoute === "hi-green-carbon" ||
          detailRoute === "hi-mac-casting" ||
          detailRoute === "hi-can-industries" ||
          detailRoute === "vitagreen" ||
          detailRoute === "biomass-gasification" ||
          detailRoute === "pyrolysis" ||
          detailRoute === "co-generation" ||
          detailRoute === "fluidized-bed" ||
          detailRoute === "drying" ||
          detailRoute === "power-generation" ||
          detailRoute === "waste-heat-recovery" ||
          detailRoute === "briquetting" ||
          detailRoute === "blog" ||
          detailRoute === "blog-post"
            ? detailRoute
            : resolved.route;
        nextSlug = customEvent.detail.slug || resolved.slug;
        targetAnchor = customEvent.detail.anchor || resolved.anchor;

        const canonicalUrl = targetAnchor
          ? `${getRoutePath(nextRoute, nextSlug)}${targetAnchor}`
          : getRoutePath(nextRoute, nextSlug);
        if (!isFileProtocol() && `${window.location.pathname}${window.location.hash}` !== canonicalUrl) {
          window.history.pushState({ route: nextRoute, slug: nextSlug }, "", canonicalUrl);
        }
      } else {
        const resolved = resolveRouteFromLocation();
        nextRoute = resolved.route;
        nextSlug = resolved.slug;
        targetAnchor = resolved.anchor;
      }

      setCurrentRoute(nextRoute);
      setCurrentBlogSlug(nextSlug);

      if (targetAnchor && targetAnchor !== "#contact") {
        scrollToAnchor(targetAnchor);
      } else if (nextRoute !== "home") {
        scrollToTop();
      }
    };

    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("navigate-route", handleCustomRoute as EventListener);

    return () => {
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("navigate-route", handleCustomRoute as EventListener);
    };
  }, []);

  const handleBackToHome = () => {
    navigateToRoute("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToBlog = () => {
    navigateToRoute("blog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectArticle = (slug: string) => {
    navigateToRoute("blog-post", { slug });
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
      ) : currentRoute === "awards-achievements" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <AwardsAchievementsPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "radhe-renewable-energy" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <RadheRenewableEnergyPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "hi-green-carbon" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <HiGreenCarbonPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "hi-mac-casting" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <HiMacCastingPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "hi-can-industries" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <HiCanIndustriesPage onBackToHome={handleBackToHome} />
        </main>
      ) : currentRoute === "vitagreen" ? (
        <main className="pt-20 sm:pt-24 md:pt-28">
          <VitagreenPage onBackToHome={handleBackToHome} />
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
            slug={currentBlogSlug || resolveRouteFromLocation().slug}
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
        <>
          <IntroOverlay />
          <main>
            <HeroSection />
            <FactsSection />
            <GreenTechnologiesSection />
            <PhilosophySection />
            <TechnologySection />
            <GallerySection />
            <ClientsMapSection />
            <ContactSection />
            <FooterSection />
          </main>
        </>
      )}
      <ContactModal />
    </div>
  );
}
