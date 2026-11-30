import Image from "@/components/ui/image";

export function TestimonialsSection() {
  return (
    <section id="about" className="bg-background">
      {/* Large Text Statement */}
      <div className="px-6 py-24 md:px-12 md:py-32 lg:px-20 lg:py-40">
        <p className="mx-auto max-w-5xl text-2xl leading-relaxed text-foreground md:text-3xl lg:text-[2.5rem] lg:leading-snug">
          Founded by Dr. Shailesh Makadia in 1992, <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] bg-clip-text text-transparent font-semibold">Radhe Group of Energy</span> is dedicated to converting biomass, coal, waste materials, and industrial byproducts into clean, productive energy through vertical integration and engineering excellence.
        </p>
      </div>

      {/* Why Partner Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 pb-24 md:px-12 lg:px-20 border-t border-border pt-16">
        <div className="group">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#008744]">01 • Reliability</span>
          <h4 className="mt-3 text-lg font-semibold text-foreground group-hover:text-[#008744] transition-colors">30+ Years Field-Proven</h4>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Proprietary technologies engineered and continuously operated under heavy 24/7 industrial conditions across continents.
          </p>
        </div>
        <div className="group">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#F37021]">02 • Turnkey EPC</span>
          <h4 className="mt-3 text-lg font-semibold text-foreground group-hover:text-[#F37021] transition-colors">Complete Execution</h4>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            From technical feasibility, in-house fabrication, to civil erection, automation, and personnel training.
          </p>
        </div>
        <div className="group">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#0284C7]">03 • Rapid ROI</span>
          <h4 className="mt-3 text-lg font-semibold text-foreground group-hover:text-[#0284C7] transition-colors">Substantial Savings</h4>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Up to 60% reduction in thermal fuel expenses, delivering operational capital payback typically within 12–24 months.
          </p>
        </div>
        <div className="group">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#E31E24]">04 • ESG Leadership</span>
          <h4 className="mt-3 text-lg font-semibold text-foreground group-hover:text-[#E31E24] transition-colors">Net-Zero Alignment</h4>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Empowering industries to decarbonize heating, eliminate hazardous landfill tyre waste, and hit ESG metrics.
          </p>
        </div>
      </div>

      {/* About Image */}
      <div className="relative aspect-[16/9] w-full">
        <Image
          src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2000"
          alt="Sustainable energy and clean technology horizon"
          fill
          className="object-cover"
        />
        {/* Fade gradient overlay - white at bottom fading to transparent at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>
    </section>
  );
}
