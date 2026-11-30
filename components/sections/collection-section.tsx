"use client";

import { FadeImage } from "@/components/fade-image";
import { SectionOverline } from "@/components/ui/section-overline";

const accessories = [
  {
    id: 1,
    name: "Renewable Energy & Biomass",
    description: "Commercial bio-coal, high-density briquettes, and custom biomass fuel formulations for industrial boilers and kilns.",
    price: "Sector 01",
    image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1000",
  },
  {
    id: 2,
    name: "Gasification & Clean Syngas",
    description: "Industrial coal and biomass gasification producing clean thermal producer gas and captive electrical power.",
    price: "Sector 02",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000",
  },
  {
    id: 3,
    name: "Waste Tyre & Plastic Pyrolysis",
    description: "High-throughput continuous pyrolysis recovering fuel oil, recovered carbon black, and clean steel from scrap polymers.",
    price: "Sector 03",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1000",
  },
  {
    id: 4,
    name: "Heavy Engineering & Casting",
    description: "In-house precision grey iron and alloy casting foundries building durable industrial machinery and furnace parts.",
    price: "Sector 04",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=1000",
  },
  {
    id: 5,
    name: "Industrial Packaging Solutions",
    description: "High-durability PP/HDPE woven sacks, bulk bags (FIBC), and corrugated packaging for global industrial supply chains.",
    price: "Sector 05",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000",
  },
  {
    id: 6,
    name: "Agri-Food & Spices Division",
    description: "State-of-the-art agricultural processing, cleaning, and export of premium spices, seeds, and agro-commodities.",
    price: "Sector 06",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=1000",
  },
  {
    id: 7,
    name: "Energy Conversion & Utility Services",
    description: "Comprehensive Energy-as-a-Service (EaaS), BOOT contracts, and utility operations delivering immediate fuel cost savings.",
    price: "Sector 07",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000",
  },
  {
    id: 8,
    name: "Global Turnkey EPC Projects",
    description: "End-to-end engineering design, fabrication, civil erection, automation, and commissioning of green industrial plants.",
    price: "Global EPC",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000",
  },
];

export function CollectionSection() {
  return (
    <section id="group" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 md:px-12 lg:px-20 md:py-10">
          <SectionOverline className="mb-4 sm:mb-5">
            Diversified Industrial Engineering
          </SectionOverline>
          <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            Group of Companies &amp;{" "}
            <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] bg-clip-text text-transparent font-bold">
              Diversified Sectors
            </span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground max-w-2xl">
            Synergistic engineering across 7 key industrial sectors, providing backward and forward vertical integration for sustained environmental and financial value.
          </p>
      </div>

      {/* Accessories Grid/Carousel */}
      <div className="pb-24">
        {/* Mobile: Horizontal Carousel */}
        <div className="flex gap-6 overflow-x-auto px-6 pb-4 md:hidden snap-x snap-mandatory scrollbar-hide">
          {accessories.map((accessory) => (
            <div key={accessory.id} className="group flex-shrink-0 w-[75vw] snap-center">
              {/* Image */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-secondary border border-border/60">
                <FadeImage
                  src={accessory.image || "/placeholder.svg"}
                  alt={accessory.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium leading-snug text-foreground group-hover:text-[#008744] transition-colors">
                      {accessory.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {accessory.description}
                    </p>
                  </div>
                  <span className="text-xs sm:text-[13px] font-mono uppercase font-bold tracking-wider text-[#008744] border-l-2 border-[#008744] pl-2.5 shrink-0">
                    {accessory.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:px-12 lg:px-20">
          {accessories.map((accessory) => (
            <div key={accessory.id} className="group">
              {/* Image */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-secondary border border-border/60">
                <FadeImage
                  src={accessory.image || "/placeholder.svg"}
                  alt={accessory.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium leading-snug text-foreground group-hover:text-[#008744] transition-colors">
                      {accessory.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {accessory.description}
                    </p>
                  </div>
                  <span className="text-xs sm:text-[13px] font-mono uppercase font-bold tracking-wider text-[#008744] border-l-2 border-[#008744] pl-2.5 shrink-0 self-start">
                    {accessory.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
