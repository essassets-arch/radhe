import { useEffect, useRef } from "react";
import Image from "@/components/ui/image";
import { SectionOverline } from "@/components/ui/section-overline";

type CountryCode = "india" | "senegal" | "kenya" | "uae" | "nepal" | "bangladesh";

type LabelPosition = "top" | "bottom" | "left" | "right";

interface ClientCountry {
  id: CountryCode;
  name: string;
  x: number; // percentage on 1344x756 map
  y: number; // percentage on 1344x756 map
  labelPos: LabelPosition;
}

const CLIENT_COUNTRIES: ClientCountry[] = [
  { id: "senegal", name: "Senegal", x: 43.2, y: 55.8, labelPos: "bottom" },
  { id: "kenya", name: "Kenya", x: 56.8, y: 63.6, labelPos: "bottom" },
  { id: "uae", name: "UAE", x: 61.3, y: 52.0, labelPos: "top" },
  { id: "india", name: "India", x: 65.5, y: 53.0, labelPos: "bottom" },
  { id: "nepal", name: "Nepal", x: 69.0, y: 49.6, labelPos: "top" },
  { id: "bangladesh", name: "Bangladesh", x: 71.5, y: 53.0, labelPos: "right" },
];

const LABEL_POSITION_CLASSES: Record<LabelPosition, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-1 sm:mb-1.5",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-1 sm:mt-1.5",
  left: "right-full top-1/2 -translate-y-1/2 mr-1.5 sm:mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-1.5 sm:ml-2",
};

function CountryFlag({ code, className = "h-full w-full" }: { code: CountryCode; className?: string }) {
  switch (code) {
    case "india":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="21.33" y="0" fill="#FF9933" />
          <rect width="64" height="21.34" y="21.33" fill="#FFFFFF" />
          <rect width="64" height="21.33" y="42.67" fill="#138808" />
          <circle cx="32" cy="32" r="7.5" fill="none" stroke="#000080" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="1.5" fill="#000080" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line
              key={deg}
              x1="32"
              y1="24.8"
              x2="32"
              y2="39.2"
              stroke="#000080"
              strokeWidth="0.9"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
        </svg>
      );

    case "senegal":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="21.33" height="64" x="0" fill="#00853F" />
          <rect width="21.34" height="64" x="21.33" fill="#FDEF42" />
          <rect width="21.33" height="64" x="42.67" fill="#E31B23" />
          <polygon
            points="32,22 34.4,29.2 42,29.2 35.8,33.7 38.2,41 32,36.5 25.8,41 28.2,33.7 22,29.2 29.6,29.2"
            fill="#00853F"
          />
        </svg>
      );

    case "kenya":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="19" y="0" fill="#111111" />
          <rect width="64" height="3.5" y="19" fill="#FFFFFF" />
          <rect width="64" height="19" y="22.5" fill="#BB0000" />
          <rect width="64" height="3.5" y="41.5" fill="#FFFFFF" />
          <rect width="64" height="19" y="45" fill="#006600" />
          <line x1="23" y1="15" x2="41" y2="49" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="41" y1="15" x2="23" y2="49" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="32" cy="32" rx="7.5" ry="13" fill="#BB0000" stroke="#111111" strokeWidth="1.4" />
          <path d="M27,24 Q32,32 27,40 M37,24 Q32,32 37,40" fill="none" stroke="#111111" strokeWidth="1.8" />
          <ellipse cx="32" cy="32" rx="1.6" ry="3.2" fill="#FFFFFF" />
          <line x1="32" y1="20" x2="32" y2="44" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      );

    case "uae":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="21.33" y="0" fill="#00732F" />
          <rect width="64" height="21.34" y="21.33" fill="#FFFFFF" />
          <rect width="64" height="21.33" y="42.67" fill="#111111" />
          <rect width="19" height="64" x="0" fill="#FF0000" />
        </svg>
      );

    case "nepal":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" fill="#FFFFFF" />
          <path
            d="M18,10 L49,29 L29,29 L50,54 L18,54 Z"
            fill="#DC143C"
            stroke="#003893"
            strokeWidth="3.2"
            strokeLinejoin="miter"
          />
          <circle cx="27" cy="24" r="3.6" fill="#FFFFFF" />
          <circle cx="27" cy="22.4" r="3.1" fill="#DC143C" />
          <circle cx="28" cy="43" r="4.4" fill="#FFFFFF" />
        </svg>
      );

    case "bangladesh":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" fill="#006A4E" />
          <circle cx="29" cy="32" r="14" fill="#F42A41" />
        </svg>
      );
  }
}

export function ClientsMapSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // On narrow mobile screens (< 640px), auto-center the horizontal map canvas on the active client region (Africa–Middle East–South Asia)
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || typeof window === "undefined") return;
    const centerActiveRegion = () => {
      if (window.innerWidth < 640 && el.scrollWidth > el.clientWidth) {
        const targetCenter = el.scrollWidth * 0.58;
        el.scrollLeft = Math.max(0, targetCenter - el.clientWidth / 2);
      } else {
        el.scrollLeft = 0;
      }
    };
    centerActiveRegion();
    window.addEventListener("resize", centerActiveRegion);
    return () => window.removeEventListener("resize", centerActiveRegion);
  }, []);

  return (
    <section
      id="our-clients"
      aria-label="Our Clients"
      className="relative w-full bg-white py-10 sm:py-16 md:py-20 border-t border-neutral-200/80 overflow-x-clip"
    >
      {/* Centered Header */}
      <div className="px-4 sm:px-8 text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3 mb-4 sm:mb-6">
        <SectionOverline align="center">
          Global Footprint
        </SectionOverline>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-neutral-900 tracking-tight">
          Our{" "}
          <span className="bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] bg-clip-text text-transparent">
            Clients
          </span>
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed">
          Delivering turnkey biomass gasification, clean thermal fuel, and industrial energy installations across South Asia, the Middle East, and Africa.
        </p>
      </div>

      {/* Full-Width Static 3D Relief World Map (auto-centered swipeable canvas on < 640px mobile so country pins never collide) */}
      <div
        ref={scrollContainerRef}
        className="w-full overflow-x-auto sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative min-w-[580px] sm:min-w-0 w-full aspect-[16/9] overflow-hidden bg-white">
        <Image
          src="/images/clients-world-map-3d.jpg?v=white"
          alt="3D sculptural relief world map highlighting Radhe Group of Energy client countries"
          fill
          className="object-cover select-none pointer-events-none"
        />

        {/* Soft edge blends so the full-width 3D map merges seamlessly into white */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent"
          aria-hidden="true"
        />

        {/* 3D Circular Flag Pins anchored by stem tip to exact geographic coordinates */}
        {CLIENT_COUNTRIES.map((country) => (
          <button
            key={country.id}
            type="button"
            title={country.name}
            aria-label={country.name}
            className="group/pin absolute -translate-x-1/2 -translate-y-full z-10 hover:z-30 focus:z-30 cursor-pointer focus:outline-none"
            style={{
              left: `${country.x}%`,
              top: `${country.y}%`,
            }}
          >
            {/* Subtle expanding halo ring centered on the exact ground pin point on hover */}
            <span
              className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 h-8 w-8 sm:h-11 sm:w-11 rounded-full border border-[#008744]/50 bg-[#008744]/10 opacity-0 scale-50 transition-all duration-500 ease-out group-hover/pin:opacity-100 group-hover/pin:scale-115"
              aria-hidden="true"
            />

            {/* Ground contact shadow directly at the tip of the pin stem */}
            <span
              className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 h-2 w-4 sm:h-2.5 sm:w-6 rounded-full bg-slate-900/25 blur-[2px] transition-all duration-300 ease-out group-hover/pin:scale-125 group-hover/pin:bg-slate-900/20 group-hover/pin:blur-[3px]"
              aria-hidden="true"
            />

            {/* Elevated 3D Circular Flag Pin with smooth pop-out zoom on hover */}
            <span className="relative flex flex-col items-center origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform group-hover/pin:-translate-y-1.5 sm:group-hover/pin:-translate-y-2 group-hover/pin:scale-125">
              <span className="relative block h-5 w-5 sm:h-7 sm:w-7 md:h-9 md:w-9 lg:h-10 lg:w-10 rounded-full overflow-hidden ring-2 ring-white shadow-[0_10px_20px_rgba(15,23,42,0.28),0_3px_6px_rgba(15,23,42,0.18)] transition-all duration-300 group-hover/pin:ring-[#008744] group-hover/pin:shadow-[0_18px_32px_rgba(0,135,68,0.3),0_8px_16px_rgba(15,23,42,0.25)]">
                <CountryFlag code={country.id} />
                {/* Subtle 3D glossy dome highlight */}
                <span
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/45 via-transparent to-black/25"
                  aria-hidden="true"
                />
              </span>
              {/* 3D Pin Stem touching the exact map coordinate */}
              <span
                className="block w-[2px] h-1.5 sm:h-2.5 rounded-b-full bg-gradient-to-b from-slate-400 to-slate-600 transition-colors duration-300 group-hover/pin:from-[#008744] group-hover/pin:to-emerald-700"
                aria-hidden="true"
              />
              {/* Always-visible Country Name Label */}
              <span
                className={`absolute z-20 whitespace-nowrap rounded-full bg-white/95 backdrop-blur-sm px-1.5 py-0.5 sm:px-2 sm:py-0.5 text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-wide text-neutral-900 leading-none border border-neutral-200/90 shadow-sm transition-all duration-300 group-hover/pin:bg-neutral-900 group-hover/pin:text-white group-hover/pin:border-neutral-800 group-hover/pin:shadow-md ${LABEL_POSITION_CLASSES[country.labelPos]}`}
              >
                {country.name}
              </span>
            </span>
          </button>
        ))}
        </div>
      </div>
    </section>
  );
}
