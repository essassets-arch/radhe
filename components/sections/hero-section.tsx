import Image from "@/components/ui/image";
import { SectionOverline } from "@/components/ui/section-overline";

const heroLines = ["Welcome to", "Radhe Group", "Of Energy"];

export function HeroSection() {
  return (
    <>
      {/* Hero Banner - single static image */}
      <section className="relative overflow-hidden h-[100svh] md:h-screen bg-[#081f30]">
        {/* Full-bleed Hero Banner Image */}
        <Image
          src="/images/hero-banner.jpg"
          alt="Luminous green Earth with renewable wind turbines and clean energy trails floating above cupped human hands"
          fill
          className="object-cover object-[72%_center] md:object-[64%_center] lg:object-center"
          priority
        />

        {/* Subtle directional scrim for crisp text legibility without dimming the globe */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#081f30]/85 from-15% via-[#081f30]/50 via-45% to-transparent to-75% md:bg-gradient-to-r md:from-[#081f30]/55 md:from-0% md:via-[#081f30]/15 md:via-45% md:to-transparent md:to-100%"
          aria-hidden="true"
        />

        {/* Text (left side) */}
        <div className="relative z-10 flex h-full items-start md:items-center px-6 sm:px-12 md:px-[7%] lg:px-[10%] pt-28 sm:pt-32 md:pt-10">
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[1.18] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              {heroLines.map((line, index) => (
                <span
                  key={index}
                  className="block animate-[slideUp_0.8s_ease-out_forwards] opacity-0"
                  style={{ animationDelay: `${index * 0.12}s` }}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p
              className="mt-5 sm:mt-7 text-sm sm:text-base md:text-lg font-normal tracking-wide text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)] animate-[slideUp_0.8s_ease-out_forwards] opacity-0"
              style={{ animationDelay: "0.45s" }}
            >
              An ISO 9001:2015 certified company
            </p>
          </div>
        </div>
      </section>

      {/* Overview Narrative Section */}
      <section
        id="welcome-overview"
        className="relative z-10 w-full bg-background px-4 sm:px-8 md:px-14 py-14 sm:py-20 lg:py-24 text-center border-b border-border/40"
      >
        <span id="group-companies" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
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
