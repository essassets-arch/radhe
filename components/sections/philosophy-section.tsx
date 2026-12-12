import Image from "@/components/ui/image";
import { SectionOverline } from "@/components/ui/section-overline";
import { useEffect, useRef, useState, useCallback } from "react";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [alpineTranslateX, setAlpineTranslateX] = useState(-100);
  const [forestTranslateX, setForestTranslateX] = useState(100);
  const [titleOpacity, setTitleOpacity] = useState(1);
  const rafRef = useRef<number | null>(null);

  const updateTransforms = useCallback(() => {
    if (!sectionRef.current) return;

    // Respect prefers-reduced-motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setAlpineTranslateX(0);
      setForestTranslateX(0);
      setTitleOpacity(1);
      return;
    }

    const rect = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    let progress = 0;

    if (window.innerWidth < 768) {
      // Mobile: natural compact height (zero wasted whitespace), animate smoothly as section scrolls through viewport
      const startY = windowHeight * 0.92;
      const endY = windowHeight * 0.34;
      progress = Math.max(0, Math.min(1, (startY - rect.top) / (startY - endY)));
    } else {
      // Desktop: pinned sticky 200vh scroll range
      const sectionHeight = sectionRef.current.offsetHeight;
      const scrollableRange = sectionHeight - windowHeight;
      if (scrollableRange <= 0) return;
      const scrolled = -rect.top;
      progress = Math.max(0, Math.min(1, scrolled / scrollableRange));
    }

    // Left card slides from left (-100% to 0%)
    setAlpineTranslateX((1 - progress) * -100);

    // Right card slides from right (100% to 0%)
    setForestTranslateX((1 - progress) * 100);

    // Centered title fades out as blocks come together
    setTitleOpacity(1 - progress);
  }, []);

  useEffect(() => {
    const handleScrollOrResize = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(updateTransforms);
    };

    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    updateTransforms();

    return () => {
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateTransforms]);

  return (
    <section id="philosophy" className="bg-background overflow-x-clip">
      {/* Compact natural height on mobile (zero blank vertical void), pinned 200vh showcase on desktop */}
      <div
        ref={sectionRef}
        className="relative overflow-x-clip py-12 sm:py-16 md:py-0 md:h-[200vh]"
      >
          <div className="relative md:sticky md:top-0 h-auto md:h-screen flex flex-col justify-center gap-6 sm:gap-8 md:gap-10 overflow-x-clip md:pt-20 md:pb-8">
            {/* Strategic Foundation Header — shown cleanly above cards on mobile, tablet & desktop */}
            <div className="px-4 sm:px-6 text-center space-y-1.5 sm:space-y-2 shrink-0">
              <SectionOverline align="center">
                Strategic Foundation
              </SectionOverline>
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 dark:text-neutral-400 max-w-md md:max-w-2xl mx-auto leading-relaxed">
                Backward &amp; forward vertical integration—from 1990s bio-coal roots to turnkey clean energy systems.
              </p>
            </div>

            {/* Center Animated Stage — identical 4:3 card proportions on mobile & desktop */}
            <div className="relative w-full flex items-center justify-center">
              {/* Centered Title behind sliding blocks, fades out as cards meet */}
              <div
                className="flex absolute inset-0 items-center justify-center pointer-events-none z-0"
                style={{ opacity: titleOpacity }}
              >
                <h2 className="text-[10vw] sm:text-[9.5vw] lg:text-[8vw] font-medium leading-[0.98] md:leading-[0.95] tracking-tighter text-foreground text-center px-4">
                  <span className="block sm:inline">Vertical </span>
                  <span className="block sm:inline">Integration.</span>
                </h2>
              </div>

              {/* Side-by-Side 2-Column Sliding Cards — same 4:3 aspect ratio across all devices */}
              <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-6 px-3 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
                {/* Left Card - Bio-Coal & Biomass */}
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-secondary shadow-lg border border-neutral-200/70 dark:border-neutral-800/70 will-change-transform"
                  style={{
                    transform: `translate3d(${alpineTranslateX}%, 0, 0)`,
                    WebkitTransform: `translate3d(${alpineTranslateX}%, 0, 0)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <Image
                    src="/images/biomass-roots.jpg"
                    alt="Biomass briquetting and bio-coal roots"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2 sm:bottom-5 sm:left-5 sm:right-auto md:bottom-6 md:left-6 sm:max-w-[calc(100%-2.5rem)]">
                    <span className="backdrop-blur-md px-2 sm:px-4 py-1 sm:py-2 text-[9.5px] sm:text-xs md:text-sm font-semibold rounded-md bg-neutral-950/85 border-l-2 border-[#008744] text-white shadow-md inline-block max-w-full leading-tight">
                      Bio-Coal &amp; Biomass (1990s)
                    </span>
                  </div>
                </div>

                {/* Right Card - Gasification & Clean Tech */}
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-secondary shadow-lg border border-neutral-200/70 dark:border-neutral-800/70 will-change-transform"
                  style={{
                    transform: `translate3d(${forestTranslateX}%, 0, 0)`,
                    WebkitTransform: `translate3d(${forestTranslateX}%, 0, 0)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <Image
                    src="/images/gasification-clean-tech.jpg"
                    alt="Industrial gasification and clean tech"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2 sm:bottom-5 sm:left-5 sm:right-auto md:bottom-6 md:left-6 sm:max-w-[calc(100%-2.5rem)]">
                    <span className="backdrop-blur-md px-2 sm:px-4 py-1 sm:py-2 text-[9.5px] sm:text-xs md:text-sm font-semibold rounded-md bg-neutral-950/85 border-l-2 border-[#008744] text-white shadow-md inline-block max-w-full leading-tight">
                      Gasification &amp; Clean Tech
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
