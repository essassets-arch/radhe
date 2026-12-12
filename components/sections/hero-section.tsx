import Image from "@/components/ui/image";
import { SectionOverline } from "@/components/ui/section-overline";

const heroLines = ["Welcome to", "Radhe Group", "Of Energy"];

export function HeroSection() {
  return (
    <>
      {/* Hero Banner - single static image (compact stacked on mobile, sleek widescreen on desktop) */}
      <section className="relative overflow-hidden flex flex-col md:block md:h-[80vh] md:min-h-[520px] md:max-h-[740px] bg-gradient-to-b from-[#0C2A39] via-[#123847] to-[#0A2330]">
        {/* Desktop Full-Bleed Hero Banner Image */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/images/hero-banner.jpg"
            alt="Luminous green Earth with renewable wind turbines and clean energy trails floating above cupped human hands"
            fill
            className="object-cover object-[64%_center] lg:object-center"
            priority
          />
          {/* Subtle directional scrim for crisp desktop text legibility without dimming the globe */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#081f30]/60 from-0% via-[#081f30]/18 via-45% to-transparent to-100%"
            aria-hidden="true"
          />
        </div>

        {/* Text Block (compact top zone on mobile, left-centered on desktop) */}
        <div className="relative z-10 flex md:h-full items-start md:items-center px-6 sm:px-10 md:px-[7%] lg:px-[10%] pt-20 sm:pt-24 pb-0 md:pt-10 md:pb-0">
          <div className="max-w-xl">
            <h1 className="text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[1.1] md:leading-[1.16] drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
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
              className="mt-3 sm:mt-4 md:mt-6 text-sm sm:text-base md:text-lg font-normal tracking-wide text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] animate-[slideUp_0.8s_ease-out_forwards] opacity-0"
              style={{ animationDelay: "0.45s" }}
            >
              An ISO 9001:2015 certified company
            </p>
          </div>
        </div>

        {/* Mobile Visual Stage — compact height right beneath text with zero dead space */}
        <div className="relative md:hidden -mt-3 w-full h-[330px] sm:h-[380px] overflow-hidden">
          <Image
            src="/images/hero-banner.jpg"
            alt="Luminous green Earth with renewable wind turbines and clean energy trails floating above cupped human hands"
            fill
            className="object-cover object-[94%_55%] sm:object-[88%_55%]"
            priority
          />
          {/* Seamless top feather blending the image into the dark teal header backdrop */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#123847] via-[#123847]/40 to-transparent"
            aria-hidden="true"
          />
          {/* Soft bottom gradient so floating mobile Get Quote button reads cleanly */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0A2330]/80 via-[#0A2330]/25 to-transparent"
            aria-hidden="true"
          />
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
