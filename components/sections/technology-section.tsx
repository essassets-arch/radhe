import Image from "@/components/ui/image";
import { useEffect, useRef, useState } from "react";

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
      className="text-lg sm:text-2xl md:text-4xl lg:text-5xl font-semibold leading-snug"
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

export function TechnologySection() {
  const descriptionText =
    "Radhe Group of Energy is an engineering and renewable energy pioneer dedicated to transforming biomass, coal, waste tyres, and industrial materials into productive energy and valuable resources. With over three decades of engineering expertise, our cutting-edge gasification, pyrolysis, and heat recovery installations empower industries across the globe to achieve energy independence and environmental sustainability.";

  return (
    <section id="technologies" className="relative bg-foreground overflow-x-clip">
      {/* Single Static Full-Width Banner Image */}
      <div className="relative h-[46svh] min-h-[270px] max-h-[380px] sm:h-[65svh] sm:max-h-[560px] md:h-[82vh] md:max-h-[760px] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=2000"
          alt="Radhe Group clean renewable energy technology"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/40 to-black/75 pointer-events-none" />

        {/* Centered Headline */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 text-center pointer-events-none">
          <h2 className="max-w-3xl font-medium leading-tight tracking-tight text-white text-3xl sm:text-4xl md:text-5xl lg:text-7xl drop-shadow-md">
            <span className="inline-block text-white">Clean Energy.</span>
            <br />
            <span className="inline-block bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-300 bg-clip-text text-transparent font-bold">
              Zero Waste.
            </span>
          </h2>
        </div>
      </div>

      {/* Description Section with Scroll Reveal */}
      <div className="relative overflow-hidden bg-background px-4 sm:px-8 md:px-12 lg:px-20 py-12 sm:py-20 md:py-28 lg:py-36">
        <div className="relative z-10 mx-auto max-w-4xl">
          <ScrollRevealText text={descriptionText} />
        </div>
      </div>
    </section>
  );
}
