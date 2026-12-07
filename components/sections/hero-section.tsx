import Image from "@/components/ui/image";
import { SectionOverline } from "@/components/ui/section-overline";
import { useEffect, useRef, useState } from "react";

const heroWords = ["Welcome", "to", "Radhe", "Group", "of", "Energy"];

const sideImages = [
  {
    src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000",
    alt: "Renewable energy and clean power horizon",
    position: "left",
    span: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000",
    alt: "Industrial technology and energy engineering",
    position: "left",
    span: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1000",
    alt: "Clean solar and renewable systems",
    position: "right",
    span: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000",
    alt: "Advanced industrial machinery and gasification",
    position: "right",
    span: 1,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 768;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
    };
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = sectionRef.current.offsetHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setScrollProgress((prev) => {
        if (Math.abs(prev - progress) < 0.0005) return prev;
        return progress;
      });
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Text fades out first (0 to 0.18)
  const textOpacity = Math.max(0, 1 - (scrollProgress / 0.18));

  // Image transforms start after text fades (0.18 to 0.90)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.18) / 0.72));

  // Smooth interpolations: desktop gets 3-column bento, mobile gets cinematic responsive framing
  const centerWidth = isMobile
    ? 100 - (imageProgress * 8)
    : 100 - (imageProgress * 58);

  const centerHeight = isMobile
    ? 100 - (imageProgress * 10)
    : 100 - (imageProgress * 15);

  const sideWidth = isMobile ? 0 : imageProgress * 22;
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + (imageProgress * 100);
  const sideTranslateRight = 100 - (imageProgress * 100);
  const borderRadius = imageProgress * (isMobile ? 20 : 24);
  const gap = isMobile ? 0 : imageProgress * 16;
  const paddingVal = isMobile ? imageProgress * 12 : imageProgress * 16;

  return (
    <>
      {/* Hero Scroll Animation Container */}
      <section
        ref={sectionRef}
        className="relative bg-background overflow-x-clip h-[120svh] md:h-[240vh]"
      >
        {/* Sticky container for scroll animation */}
        <div className="sticky top-0 h-[100svh] md:h-screen overflow-hidden">
          <div className="flex h-full w-full items-center justify-center">
            {/* Bento Grid Container */}
            <div
              className="relative flex h-full w-full items-stretch justify-center"
              style={{
                gap: `${gap}px`,
                paddingTop: `${paddingVal}px`,
                paddingBottom: `${paddingVal}px`,
                paddingLeft: `${paddingVal}px`,
                paddingRight: `${paddingVal}px`,
              }}
            >

              {/* Left Column (Desktop / Tablet only) */}
              <div
                className="hidden md:flex flex-col will-change-transform"
                style={{
                  width: `${sideWidth}%`,
                  gap: `${gap}px`,
                  transform: `translate3d(${sideTranslateLeft}%, 0, 0)`,
                  opacity: sideOpacity,
                }}
              >
                {sideImages.filter(img => img.position === "left").map((img, idx) => (
                  <div
                    key={idx}
                    className="relative overflow-hidden will-change-transform shadow-md"
                    style={{
                      flex: img.span,
                      borderRadius: `${borderRadius}px`,
                    }}
                  >
                    <Image
                      src={img.src || "/placeholder.svg"}
                      alt={img.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Main Hero Image - Center */}
              <div
                className="relative overflow-hidden will-change-transform shadow-2xl transition-shadow duration-300"
                style={{
                  width: `${centerWidth}%`,
                  height: `${centerHeight}%`,
                  flex: "0 0 auto",
                  borderRadius: `${borderRadius}px`,
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2000"
                  alt="Radhe Group renewable energy plant"
                  fill
                  className="object-cover"
                  priority
                />

                {/* Overlay Text - Fades out first */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-5 sm:p-10 md:p-14 lg:p-16 overflow-hidden bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none"
                  style={{ opacity: textOpacity }}
                >
                  <div className="w-full max-w-6xl pb-10 sm:pb-4 md:pb-0">

                    <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.2vw] 2xl:text-7xl font-bold tracking-tight text-white leading-[1.12] sm:leading-[1.05] drop-shadow-md">
                      {heroWords.map((wordItem, index) => {
                        let colorClass = "text-white";
                        if (wordItem === "Radhe") {
                          colorClass = "bg-gradient-to-r from-[#E31E24] via-[#F37021] to-[#F59E0B] bg-clip-text text-transparent drop-shadow-sm";
                        } else if (wordItem === "Energy") {
                          colorClass = "bg-gradient-to-r from-[#00A651] via-[#059669] to-[#0284C7] bg-clip-text text-transparent drop-shadow-sm";
                        }
                        return (
                          <span
                            key={index}
                            className={`inline-block mr-1.5 sm:mr-3.5 md:mr-5 animate-[slideUp_0.8s_ease-out_forwards] opacity-0 ${colorClass}`}
                            style={{
                              animationDelay: `${index * 0.08}s`,
                              transition: 'all 1.5s',
                              transitionTimingFunction: 'cubic-bezier(0.86, 0, 0.07, 1)',
                            }}
                          >
                            {wordItem}
                          </span>
                        );
                      })}
                    </h1>
                  </div>
                </div>

                {/* Mobile scroll-down cue */}
                {scrollProgress < 0.1 && (
                  <div
                    className="absolute bottom-3.5 left-1/2 -translate-x-1/2 pointer-events-none md:hidden flex items-center gap-2 px-3 py-1.5 rounded-md bg-neutral-950/75 backdrop-blur-md text-[11px] font-semibold uppercase tracking-widest text-white/95 border-l-2 border-[#008744] transition-opacity duration-300 whitespace-nowrap"
                    style={{ opacity: Math.max(0, 1 - (scrollProgress * 15)) }}
                  >
                    <span>Scroll to explore</span>
                    <span className="animate-bounce text-emerald-400">↓</span>
                  </div>
                )}
              </div>

              {/* Right Column (Desktop / Tablet only) */}
              <div
                className="hidden md:flex flex-col will-change-transform"
                style={{
                  width: `${sideWidth}%`,
                  gap: `${gap}px`,
                  transform: `translate3d(${sideTranslateRight}%, 0, 0)`,
                  opacity: sideOpacity,
                }}
              >
                {sideImages.filter(img => img.position === "right").map((img, idx) => (
                  <div
                    key={idx}
                    className="relative overflow-hidden will-change-transform shadow-md"
                    style={{
                      flex: img.span,
                      borderRadius: `${borderRadius}px`,
                    }}
                  >
                    <Image
                      src={img.src || "/placeholder.svg"}
                      alt={img.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Overview Narrative Section */}
      <section
        id="welcome-overview"
        className="relative z-10 w-full bg-background px-4 sm:px-8 md:px-14 py-14 sm:py-20 lg:py-24 text-center border-b border-border/40"
      >
          <div className="mx-auto max-w-4xl space-y-5 sm:space-y-6">
            <div className="pb-3 sm:pb-5 md:pb-6">
              <SectionOverline align="center">
                Group Overview
              </SectionOverline>
            </div>
            <p className="text-base sm:text-xl md:text-2xl font-semibold text-foreground leading-relaxed text-center">
              Founded by Dr. Shailesh Makadia, the Radhe Group of Energy is a rapidly growing Indian enterprise focused on renewable energy, environmental sustainability, and technology-driven industrial solutions.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed text-center">
              With expertise spanning biomass and coal-based gasification, fluidized-bed hot air generators, waste heat recovery, municipal solid waste (MSW) and refuse-derived fuel (RDF) solutions, carbon monoxide (CO) generation, gasification-based power generation, and biomass treatment and drying technologies, the Group delivers innovative solutions to meet the evolving energy and environmental needs of industries. Its diversified portfolio also extends to casting, packaging, food and spices, and waste tyre and plastic energy conversion.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed text-center">
              Since its beginnings in the bio-coal sector in the late 1990s, Radhe has pursued backward and forward vertical integration as a cornerstone of its growth strategy, continuously developing technology-driven solutions that transform industrial challenges into sustainable opportunities. This strategic approach enables the Group to strengthen its capabilities, expand into emerging sectors, and deliver efficient, reliable, and environmentally responsible solutions appreciated by customers worldwide.
            </p>
          </div>
      </section>
    </>
  );
}
