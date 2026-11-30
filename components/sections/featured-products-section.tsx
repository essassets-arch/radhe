"use client";

import { FadeImage } from "@/components/fade-image";
import { SectionOverline } from "@/components/ui/section-overline";

const missionPillars = [
  {
    title: "Zero-Waste Circular Economy",
    category: "Resource Recovery",
    detail: "Eliminating hazardous landfill waste by reclaiming high-calorific fuel oil, carbon black, and clean steel from scrap tyres, polymers, and agricultural residue.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1000",
  },
  {
    title: "Industrial Decarbonization",
    category: "Clean Thermal Power",
    detail: "Replacing polluting fossil fuels (Furnace Oil, Diesel, LPG) with carbon-neutral biomass producer gas and soot-free fluidized bed hot air generation.",
    image: "./images/gasification-clean-tech.jpg",
  },
  {
    title: "Indigenous Engineering & R&D",
    category: "USD 50M+ Invested",
    detail: "Advancing proprietary thermodynamic patents, custom machinery fabrication, and heavy-duty systems tested for continuous 24/7 industrial service.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000",
  },
  {
    title: "Global Net-Zero Impact",
    category: "Worldwide Deployment",
    detail: "Delivering decentralized, cost-effective clean energy across India, Senegal, Kenya, Nepal, Bangladesh, and UAE to empower industries to achieve ESG Net-Zero milestones.",
    image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1000",
  },
];

export function FeaturedProductsSection() {
  return (
    <section id="mission" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 text-center md:px-12 md:py-28 lg:px-20 lg:py-32 lg:pb-16">
        <div className="mb-4 flex justify-center">
          <SectionOverline align="center">
            Our Purpose & Core Values
          </SectionOverline>
        </div>
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Transforming Waste into{" "}
          <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] bg-clip-text text-transparent font-bold">
            Clean Energy
          </span>.
          <br />
          Empowering Global Industry.
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-base md:text-lg leading-relaxed text-muted-foreground">
          Our mission is to lead the industrial energy transition by converting biomass, solid waste, and alternative resources into productive, emission-reducing thermal energy, syngas, and clean power through indigenous engineering and complete vertical integration.
        </p>
      </div>

      {/* Mission Pillars Grid */}
      <div className="grid grid-cols-1 gap-6 px-6 pb-20 md:grid-cols-2 lg:grid-cols-4 md:px-12 lg:px-20">
        {missionPillars.map((pillar, idx) => {
          const barColors = [
            "border-amber-600 text-amber-800 dark:text-amber-400",
            "border-[#008744] text-[#008744]",
            "border-[#0284C7] text-[#0284C7]",
            "border-[#E31E24] text-[#E31E24]",
          ];
          const barStyle = barColors[idx % barColors.length];

          return (
            <div key={pillar.title} className="group">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary border border-border/60">
                <FadeImage
                  src={pillar.image || "/placeholder.svg"}
                  alt={pillar.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <span className={`inline-block mb-3 text-xs sm:text-[13px] uppercase tracking-[0.16em] font-bold border-l-2 pl-2.5 ${barStyle}`}>
                  {pillar.category}
                </span>
                <h3 className="text-foreground text-lg md:text-xl font-semibold leading-snug group-hover:text-[#008744] transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mission Commitment Banner */}
      <div className="mx-auto max-w-4xl px-6 pb-28 md:px-12 lg:px-20">
        <div className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 p-8 md:p-12 text-center shadow-sm">
          <div className="mb-4 flex justify-center">
            <SectionOverline align="center">
              Vision 2030
            </SectionOverline>
          </div>
          <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-foreground">
            &ldquo;To build an integrated industrial future where zero combustible waste is discarded, energy independence is realized, and industrial growth thrives in harmony with environmental preservation.&rdquo;
          </blockquote>
          <p className="mt-4 text-xs md:text-sm font-semibold text-emerald-800">
            — Radhe Group of Energy Mission Statement
          </p>
        </div>
      </div>
    </section>
  );
}

export const MissionSection = FeaturedProductsSection;
