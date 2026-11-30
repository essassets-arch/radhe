import Image from "@/components/ui/image";
import { SectionOverline } from "@/components/ui/section-overline";
import { useEffect, useRef, useState, useCallback } from "react";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [alpineTranslateX, setAlpineTranslateX] = useState(-100);
  const [forestTranslateX, setForestTranslateX] = useState(100);
  const [titleOpacity, setTitleOpacity] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef<number | null>(null);

  // Detect mobile viewport (< 768px)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(typeof window !== "undefined" && window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const updateTransforms = useCallback(() => {
    if (!sectionRef.current) return;

    // On mobile screens, disable scroll-driven translations completely
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setAlpineTranslateX(0);
      setForestTranslateX(0);
      setTitleOpacity(1);
      return;
    }

    // Respect prefers-reduced-motion
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAlpineTranslateX(0);
      setForestTranslateX(0);
      setTitleOpacity(1);
      return;
    }

    const rect = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionHeight = sectionRef.current.offsetHeight;

    // Calculate progress based on scroll position
    const scrollableRange = sectionHeight - windowHeight;
    if (scrollableRange <= 0) return;
    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / scrollableRange));

    // Alpine comes from left (-100% to 0%)
    setAlpineTranslateX((1 - progress) * -100);

    // Forest comes from right (100% to 0%)
    setForestTranslateX((1 - progress) * 100);

    // Title fades out as blocks come together
    setTitleOpacity(1 - progress);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(updateTransforms);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTransforms();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateTransforms]);

  return (
    <section id="philosophy" className="bg-background overflow-x-clip">
      {/* Container: Normal compact height on mobile (no 200vh trap), animated 200vh on desktop */}
      <div
        ref={sectionRef}
        className="relative overflow-x-clip py-12 sm:py-16 md:py-0 md:h-[200vh]"
      >
        <div className="relative md:sticky md:top-0 h-auto md:h-screen flex flex-col md:flex-row items-center justify-center overflow-x-clip">
          <div className="relative w-full">
            {/* Mobile Header: Visible only on mobile/tablet (< md) */}
            <div className="md:hidden text-center max-w-xl mx-auto px-4 mb-6 sm:mb-8 space-y-2.5">
              <SectionOverline align="center">
                Strategic Foundation
              </SectionOverline>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Vertical{" "}
                <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] bg-clip-text text-transparent">
                  Integration.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md mx-auto">
                Starting with Bio-coal in the nineties, Radhe pursued continuous backward and forward vertical integration to meet industrial energy and environmental challenges.
              </p>
            </div>

            {/* Desktop Title: Centered behind sliding blocks, fades on scroll */}
            <div
              className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none z-0"
              style={{ opacity: titleOpacity }}
            >
              <h2 className="text-[10vw] font-medium leading-[0.95] tracking-tighter text-foreground lg:text-[8vw] text-center px-4">
                Vertical Integration.
              </h2>
            </div>

            {/* Product Grid: Responsive 1-col on mobile phones, 2-col on tablets/desktop */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
              {/* Alpine Image - Bio-Coal & Biomass */}
              <div
                className="relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-secondary shadow-md border border-neutral-200/60 dark:border-neutral-800/60"
                style={
                  isMobile
                    ? undefined
                    : {
                      transform: `translate3d(${alpineTranslateX}%, 0, 0)`,
                      WebkitTransform: `translate3d(${alpineTranslateX}%, 0, 0)`,
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }
                }
              >
                <Image
                  src="./images/biomass-roots.jpg"
                  alt="Biomass briquetting and bio-coal roots"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 max-w-[calc(100%-1.5rem)]">
                  <span className="backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-md bg-neutral-950/85 border-l-2 border-[#008744] text-white shadow-md inline-block max-w-full">
                    Bio-Coal & Biomass (1990s)
                  </span>
                </div>
              </div>

              {/* Forest Image - Gasification & Clean Tech */}
              <div
                className="relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-secondary shadow-md border border-neutral-200/60 dark:border-neutral-800/60"
                style={
                  isMobile
                    ? undefined
                    : {
                      transform: `translate3d(${forestTranslateX}%, 0, 0)`,
                      WebkitTransform: `translate3d(${forestTranslateX}%, 0, 0)`,
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }
                }
              >
                <Image
                  src="./images/gasification-clean-tech.jpg"
                  alt="Industrial gasification and clean tech"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 max-w-[calc(100%-1.5rem)]">
                  <span className="backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-md bg-neutral-950/85 border-l-2 border-[#008744] text-white shadow-md inline-block max-w-full">
                    Gasification & Clean Tech
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
