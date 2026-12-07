import Image from "@/components/ui/image";
import { useEffect, useRef, useState } from "react";
import { ChevronsDown } from "lucide-react";

function ScrollRevealText({ text }: { text: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const startOffset = windowHeight * 0.9;
      const endOffset = windowHeight * 0.1;

      const totalDistance = startOffset - endOffset;
      const currentPosition = startOffset - rect.top;

      const newProgress = Math.max(0, Math.min(1, currentPosition / totalDistance));
      setProgress((prev) => (Math.abs(prev - newProgress) < 0.002 ? prev : newProgress));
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

  const words = text.split(" ");

  return (
    <p
      ref={containerRef}
      className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold leading-snug"
    >
      {words.map((word, index) => {
        const wordProgress = index / words.length;
        const isRevealed = progress > wordProgress;

        return (
          <span
            key={index}
            className="transition-colors duration-150"
            style={{
              color: isRevealed ? "var(--foreground)" : "rgba(71, 102, 87, 0.25)",
            }}
          >
            {word}{index < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}

const sideImages = [
  {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000",
    alt: "Advanced engineering and clean technologies",
    position: "left",
    span: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1000",
    alt: "Clean renewable power systems",
    position: "left",
    span: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000",
    alt: "Sustainable industrial energy",
    position: "right",
    span: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000",
    alt: "Gasification and thermal engineering",
    position: "right",
    span: 1,
  },
];

export function TechnologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textSectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [textProgress, setTextProgress] = useState(0);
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

  const descriptionText = "Radhe Group of Energy is an engineering and renewable energy pioneer dedicated to transforming biomass, coal, waste tyres, and industrial materials into productive energy and valuable resources. With over three decades of engineering expertise, our cutting-edge gasification, pyrolysis, and heat recovery installations empower industries across the globe to achieve energy independence and environmental sustainability.";

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const stickyScrollSpan = textSectionRef.current
        ? sectionRef.current.offsetHeight - textSectionRef.current.offsetHeight - window.innerHeight
        : window.innerHeight * (window.innerWidth < 768 ? 1.2 : 2);
      const scrollableHeight = Math.max(1, stickyScrollSpan);
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setScrollProgress((prev) => (Math.abs(prev - progress) < 0.001 ? prev : progress));

      // Text scroll progress
      if (textSectionRef.current) {
        const textRect = textSectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const startOffset = windowHeight * 0.9;
        const endOffset = windowHeight * 0.1;

        const totalDistance = startOffset - endOffset;
        const currentPosition = startOffset - textRect.top;

        const newTextProgress = Math.max(0, Math.min(1, currentPosition / totalDistance));
        setTextProgress((prev) => (Math.abs(prev - newTextProgress) < 0.002 ? prev : newTextProgress));
      }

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

  // Title fades out first (0 to 0.2)
  const titleOpacity = Math.max(0, 1 - (scrollProgress / 0.2));
  const scrollGuideOpacity = Math.max(0, 1 - (scrollProgress / 0.18));

  const handleScrollDownGuide = () => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    const targetY = sectionTop + window.innerHeight * 1.15;
    const lenis = (window as unknown as { lenis?: { scrollTo: (target: number, opts?: unknown) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  // Image transforms start after title fades (0.2 to 1)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));

  // Smooth interpolations: desktop gets 3-column bento, mobile stays full width
  const centerWidth = isMobile ? 100 : 100 - (imageProgress * 58);
  const centerHeight = isMobile ? 100 : 100 - (imageProgress * 30);
  const sideWidth = isMobile ? 0 : imageProgress * 22;
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + (imageProgress * 100);
  const sideTranslateRight = 100 - (imageProgress * 100);
  const borderRadius = isMobile ? 0 : imageProgress * 24;
  const gap = isMobile ? 0 : imageProgress * 16;
  const paddingVal = isMobile ? 0 : imageProgress * 16;

  // Calculate grayscale for text section based on textProgress
  const grayscaleAmount = Math.round((1 - textProgress) * 100);

  return (
    <section id="technologies" ref={sectionRef} className="relative bg-foreground overflow-x-clip">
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

            {/* Left Column (Desktop & Tablet only) */}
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
                  className="relative overflow-hidden will-change-transform"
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

            {/* Main Center Image */}
            <div
              className="relative overflow-hidden will-change-transform w-full md:w-auto"
              style={{
                width: isMobile ? "100%" : `${centerWidth}%`,
                height: "100%",
                flex: isMobile ? "1 1 auto" : "0 0 auto",
                borderRadius: `${borderRadius}px`,
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=2000"
                alt="Radhe Group clean renewable energy technology"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/40 to-black/75 pointer-events-none" />

              {/* Title Text - Fades out word by word with blur */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 text-center pointer-events-none"
              >
                <h2 className="max-w-3xl font-medium leading-tight tracking-tight text-white text-2xl sm:text-4xl md:text-5xl lg:text-7xl">
                  {["Clean", "Energy.", "Zero Waste."].map((word, index) => {
                    // Each word fades out sequentially based on scrollProgress
                    const wordFadeStart = index * 0.07;
                    const wordFadeEnd = wordFadeStart + 0.07;
                    const wordProgress = Math.max(0, Math.min(1, (scrollProgress - wordFadeStart) / (wordFadeEnd - wordFadeStart)));
                    const wordOpacity = 1 - wordProgress;
                    const wordBlur = wordProgress * 10;

                    const isZeroWaste = index >= 2;
                    return (
                      <span
                        key={index}
                        className={`inline-block ${isZeroWaste ? "bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-300 bg-clip-text text-transparent font-bold" : "text-white"}`}
                        style={{
                          opacity: wordOpacity,
                          filter: `blur(${wordBlur}px)`,
                          transition: "opacity 0.1s linear, filter 0.1s linear",
                          marginRight: index === 0 ? "0.28em" : "0",
                        }}
                      >
                        {word}
                        {index === 0 ? " " : ""}
                        {index === 1 && <br />}
                      </span>
                    );
                  })}
                </h2>
              </div>

              {/* Architectural Scroll-Down Guide */}
              <button
                type="button"
                onClick={handleScrollDownGuide}
                aria-label="Scroll down to explore Radhe clean energy technologies"
                style={{
                  opacity: scrollGuideOpacity,
                  pointerEvents: scrollGuideOpacity < 0.1 ? "none" : "auto",
                }}
                className="group absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md px-3 py-1.5 transition-opacity duration-150"
              >
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.24em] text-white/95 group-hover:text-emerald-300 transition-colors drop-shadow-md">
                  Scroll Down to Explore
                </span>
                <span
                  aria-hidden="true"
                  className="relative h-9 sm:h-11 w-[2px] bg-white/25 overflow-hidden"
                >
                  <span className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-emerald-400 to-white animate-scroll-beam" />
                </span>
                <ChevronsDown
                  aria-hidden="true"
                  className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-300 group-hover:text-white transition-colors animate-scroll-nudge -mt-1.5"
                />
              </button>
            </div>

            {/* Right Column (Desktop & Tablet only) */}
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
                  className="relative overflow-hidden will-change-transform"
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

      {/* Scroll space to enable animation */}
      <div className="h-[120svh] md:h-[200vh]" />

      {/* Description Section with Background Image and Scroll Reveal */}
      <div
        ref={textSectionRef}
        className="relative overflow-hidden bg-background px-4 sm:px-8 md:px-12 lg:px-20 py-16 sm:py-24 md:py-32 lg:py-40"
      >
        {/* Background Image with Grayscale Filter */}


        {/* Text Content */}
        <div className="relative z-10 mx-auto max-w-4xl">
          <ScrollRevealText text={descriptionText} />
        </div>
      </div>
    </section>
  );
}
