"use client";

const specs = [
  { label: "Operating Since", value: "1992" },
  { label: "Diversified Sectors", value: "7" },
  { label: "Innovation Investment", value: "USD 50M" },
  { label: "Dedicated People", value: "2,500+" },
];

export function EditorialSection() {
  return (
    <section className="bg-background">
      {/* Newsletter Banner */}
      

      {/* Decorative Icons */}
      <div className="flex items-center justify-center gap-6 pb-20">
        
        
      </div>

      {/* Specs Grid */}
      <div className="grid grid-cols-2 border-t border-border md:grid-cols-4 bg-secondary/30">
        {specs.map((spec, idx) => {
          const colors = ["text-[#008744]", "text-[#F37021]", "text-[#0284C7]", "text-[#E31E24]"];
          const colorClass = colors[idx % colors.length];

          return (
            <div
              key={spec.label}
              className="border-b border-r border-border/80 p-8 text-center last:border-r-0 md:border-b-0 hover:bg-background/80 transition-colors"
            >
              <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground font-medium">
                {spec.label}
              </p>
              <p className={`font-bold text-4xl lg:text-5xl ${colorClass}`}>
                {spec.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Full-width Video */}
      <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bcdafadc-cb7e-4cb7-9cbf-edcbaf2360a5_1-cNBCz5fomcLRmm1cTXSBOKCq10VP91.mp4"
        />
      </div>
    </section>
  );
}
