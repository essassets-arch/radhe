"use client";

import Image from "@/components/ui/image";
import { SectionOverline } from "@/components/ui/section-overline";
import { useEffect, useRef, useState, useCallback } from "react";

const DEPLOYMENT_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200",
    alt: "Radhe Group manufacturing facility in Gujarat, India",
    location: "India — Headquarters & R&D Hub",
  },
  {
    src: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200",
    alt: "Industrial gasification operations in Senegal",
    location: "Senegal — Gasification & Clean Tech",
  },
  {
    src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200",
    alt: "Clean energy project in Kenya",
    location: "Kenya — Renewable Energy Systems",
  },
  {
    src: "https://images.unsplash.com/photo-1574689231358-005fa7d767dc?q=80&w=1200",
    alt: "Biomass briquetting installation in Nepal",
    location: "Nepal — Biomass Briquetting Solutions",
  },
  {
    src: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1200",
    alt: "Thermal engineering and heat recovery in Bangladesh",
    location: "Bangladesh — Heat Recovery & Clean Power",
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200",
    alt: "Industrial waste recycling facility in UAE",
    location: "United Arab Emirates — Industrial Engineering",
  },
  {
    src: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?q=80&w=1200",
    alt: "Proprietary syngas and thermal conversion installations",
    location: "Global Reach — Syngas & Conversion",
  },
  {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
    alt: "Continuous engineering innovation and zero-waste solutions",
    location: "Worldwide — Sustainable Eco-Systems",
  },
] as const;

// Append first 3 slides as trailing clones so multi-card desktop viewports loop seamlessly
const CLONE_COUNT = 3;
const TRACK_SLIDES = [
  ...DEPLOYMENT_SLIDES,
  ...DEPLOYMENT_SLIDES.slice(0, CLONE_COUNT),
];

const AUTOPLAY_INTERVAL_MS = 2600;
const SLIDE_TRANSITION_MS = 850;

export function GallerySection() {
  const totalSlides = DEPLOYMENT_SLIDES.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const rafOneRef = useRef<number | null>(null);
  const rafTwoRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [trackIndex, setTrackIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);
  const [slideStride, setSlideStride] = useState(0);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const cancelPendingRafs = useCallback(() => {
    if (rafOneRef.current !== null) {
      cancelAnimationFrame(rafOneRef.current);
      rafOneRef.current = null;
    }
    if (rafTwoRef.current !== null) {
      cancelAnimationFrame(rafTwoRef.current);
      rafTwoRef.current = null;
    }
  }, []);

  // Measure exact card + gap stride across mobile, tablet, and desktop breakpoints
  const measureStride = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;
    const firstCard = track.children[0] as HTMLElement;
    const secondCard = track.children[1] as HTMLElement;
    const measured = secondCard.offsetLeft - firstCard.offsetLeft;
    if (measured > 0) {
      setSlideStride(measured);
    }
  }, []);

  useEffect(() => {
    measureStride();
    const track = trackRef.current;
    let observer: ResizeObserver | null = null;

    if (typeof ResizeObserver !== "undefined" && track) {
      observer = new ResizeObserver(() => measureStride());
      observer.observe(track);
      if (track.children[0]) {
        observer.observe(track.children[0] as HTMLElement);
      }
    }

    window.addEventListener("resize", measureStride);
    return () => {
      window.removeEventListener("resize", measureStride);
      observer?.disconnect();
      cancelPendingRafs();
    };
  }, [measureStride, cancelPendingRafs]);

  // Pause timer when browser tab is hidden to avoid background drift
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const stepForward = useCallback(() => {
    cancelPendingRafs();
    setTrackIndex((prev) => {
      if (prev >= totalSlides) {
        setEnableTransition(false);
        rafOneRef.current = requestAnimationFrame(() => {
          rafTwoRef.current = requestAnimationFrame(() => {
            setEnableTransition(true);
            setTrackIndex(1);
          });
        });
        return 0;
      }
      setEnableTransition(true);
      return prev + 1;
    });
  }, [totalSlides, cancelPendingRafs]);

  const stepBackward = useCallback(() => {
    cancelPendingRafs();
    setTrackIndex((prev) => {
      if (prev <= 0) {
        setEnableTransition(false);
        rafOneRef.current = requestAnimationFrame(() => {
          rafTwoRef.current = requestAnimationFrame(() => {
            setEnableTransition(true);
            setTrackIndex(totalSlides - 1);
          });
        });
        return totalSlides;
      }
      setEnableTransition(true);
      return prev - 1;
    });
  }, [totalSlides, cancelPendingRafs]);

  // Seamless snap from clone index `totalSlides` -> `0` once forward slide animation completes
  useEffect(() => {
    if (trackIndex !== totalSlides) return;
    const snapTimer = setTimeout(() => {
      setEnableTransition(false);
      setTrackIndex(0);
    }, SLIDE_TRANSITION_MS + 25);

    return () => clearTimeout(snapTimer);
  }, [trackIndex, totalSlides]);

  // Hands-free automatic slideshow interval
  useEffect(() => {
    if (isTabHidden) return;
    const interval = setInterval(() => {
      stepForward();
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isTabHidden, timerResetKey, stepForward]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = touchStartXRef.current - endX;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        stepForward();
      } else {
        stepBackward();
      }
      setTimerResetKey((k) => k + 1);
    }
  };

  const translateX = -(trackIndex * slideStride);

  return (
    <section
      id="global"
      aria-label="Worldwide Clean Energy Deployments"
      className="relative bg-background border-t border-border/40 py-12 sm:py-16 md:py-24 overflow-x-clip"
    >
      <div className="space-y-6 sm:space-y-8 md:space-y-10">
        {/* Clean Header Row (Counter & Manual Buttons Removed) */}
        <div className="px-4 sm:px-8 md:px-14 lg:px-20 max-w-7xl w-full mx-auto">
          <div className="space-y-2">
            <SectionOverline>
              Global Presence &amp; Installations
            </SectionOverline>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight">
              Worldwide Clean Energy Deployments
            </h2>
          </div>
        </div>

        {/* Hands-Free Automatic Horizontal Slideshow */}
        <div
          className="overflow-hidden w-full"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            ref={trackRef}
            className="flex gap-4 sm:gap-6 px-4 sm:px-8 md:px-14 lg:px-20 will-change-transform"
            style={{
              transform: `translate3d(${translateX}px, 0, 0)`,
              WebkitTransform: `translate3d(${translateX}px, 0, 0)`,
              transition: enableTransition
                ? `transform ${SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                : "none",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            {TRACK_SLIDES.map((image, idx) => {
              const isClone = idx >= totalSlides;
              const logicalIndex = idx % totalSlides;

              return (
                <div
                  key={`${logicalIndex}-${isClone ? "clone" : "main"}`}
                  aria-hidden={isClone ? true : undefined}
                  className="relative h-[38vh] min-h-[230px] max-h-[380px] sm:h-[48vh] sm:min-h-[300px] sm:max-h-[460px] md:h-[56vh] md:max-h-[520px] lg:h-[62vh] lg:max-h-[580px] w-[86vw] sm:w-[68vw] md:w-[50vw] lg:w-[43vw] shrink-0 overflow-hidden rounded-2xl shadow-xl border border-neutral-200/60 dark:border-neutral-800"
                >
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    priority={idx < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-6 sm:left-6 sm:right-6 z-10">
                    <span className="backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-md bg-neutral-950/85 border-l-2 border-[#008744] text-white shadow-lg inline-block truncate max-w-full">
                      {image.location}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
