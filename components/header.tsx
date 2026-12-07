import { useState, useRef, useEffect } from "react";
import Link from "@/components/ui/link";
import { ChevronDown, Menu, X, Phone, ArrowRight } from "lucide-react";

interface DropdownItem {
  label: string;
  href: string;
}

const greenTechnologiesDropdown: DropdownItem[] = [
  { label: "Biomass / Coal Gasification", href: "#biomass-gasification" },
  { label: "Waste Tyre / Waste Plastic Recycling Pyrolysis Process", href: "#pyrolysis" },
  { label: "Drying Technology", href: "#drying" },
  { label: "Biomass Briquetting Technology", href: "#briquetting" },
  { label: "CO (Carbon Monoxide) Generation Technology", href: "#co-generation" },
  { label: "Power Generation (Gasification to Engine)", href: "#power-generation" },
  { label: "Waste Heat Recovery (Heat Pipe Base)", href: "#waste-heat-recovery" },
  { label: "Fluidized Bed Hot Air Generators", href: "#fluidized-bed" },
];

const groupOfCompaniesDropdown: DropdownItem[] = [
  { label: "Radhe Renewable Energy Development Pvt. Ltd.", href: "#group-companies" },
  { label: "Hi-Green Carbon Ltd.", href: "#group-companies" },
  { label: "Hi-Mac Casting Pvt. Ltd.", href: "#group-companies" },
  { label: "Hi-Can Industries Pvt. Ltd", href: "#group-companies" },
  { label: "Vitagreen", href: "#group-companies" },
];

interface NavLinkItem {
  label: string;
  href: string;
  dropdownKey?: "green-tech" | "companies";
}

const navLinks: NavLinkItem[] = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Green Technologies", href: "#green-technologies", dropdownKey: "green-tech" },
  { label: "Group of Companies", href: "#group-companies", dropdownKey: "companies" },
  { label: "Awards", href: "#awards" },
  { label: "Achievements", href: "#achievements" },
  { label: "FAQs", href: "#faq" },
  { label: "Blog", href: "#blog" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileTechOpen, setIsMobileTechOpen] = useState(false);
  const [isMobileCompaniesOpen, setIsMobileCompaniesOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Lock body scroll when mobile menu is open & auto-close if resized to desktop (>= 1280px)
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1280px)");
    const handleDesktopResize = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false);
    };
    mq.addEventListener("change", handleDesktopResize);
    return () => mq.removeEventListener("change", handleDesktopResize);
  }, []);

  const handleMouseEnter = (key: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const getDropdownItems = (key?: "green-tech" | "companies"): DropdownItem[] => {
    if (key === "green-tech") return greenTechnologiesDropdown;
    if (key === "companies") return groupOfCompaniesDropdown;
    return [];
  };

  const getDropdownWidth = (key?: "green-tech" | "companies"): string => {
    if (key === "green-tech") return "340px";
    if (key === "companies") return "290px";
    return "300px";
  };

  const navigateToTechnology = (href: string) => {
    const route = href.replace(/^#\/?/, "").toLowerCase();
    if (typeof window !== "undefined") {
      window.location.hash = href;
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: route }));
      window.scrollTo({ top: 0, behavior: "instant" });
      const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, o?: unknown) => void } }).lenis;
      if (lenis) lenis.scrollTo(0, { immediate: true });
    }
  };

  const navigateToNavLink = (href: string) => {
    if (typeof window === "undefined") return;
    if (href === "#about" || href === "#about-us") {
      window.location.hash = "#about";
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: "about-us" }));
      window.scrollTo({ top: 0, behavior: "instant" });
      const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, o?: unknown) => void } }).lenis;
      if (lenis) lenis.scrollTo(0, { immediate: true });
    } else if (href === "#blog") {
      window.location.hash = "#blog";
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: "blog" }));
      window.scrollTo({ top: 0, behavior: "instant" });
      const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, o?: unknown) => void } }).lenis;
      if (lenis) lenis.scrollTo(0, { immediate: true });
    } else if (href === "#" || href === "#home") {
      window.location.hash = "";
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: "home" }));
      window.scrollTo({ top: 0, behavior: "instant" });
      const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, o?: unknown) => void } }).lenis;
      if (lenis) lenis.scrollTo(0, { immediate: true });
    } else {
      window.location.hash = href;
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: { route: "home", anchor: href } }));
      const targetId = href.replace(/^#\/?/, "");
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o?: unknown) => void } }).lenis;
          if (lenis) {
            lenis.scrollTo(el, { offset: -90 });
          } else {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 100);
    }
  };

  return (
    <header className={`fixed top-2 sm:top-3.5 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[96%] max-w-[1380px] bg-white ${isMenuOpen ? "rounded-2xl ring-2 ring-emerald-500/20" : "rounded-full"} shadow-lg shadow-neutral-900/10 border border-neutral-200/90 transition-all duration-300`}>
      <div className="flex items-center justify-between px-3.5 sm:px-5 md:px-6 xl:px-7 py-2 md:py-2.5 gap-2 sm:gap-4 xl:gap-5">
        {/* Logo */}
        <Link
          href="#"
          className="flex items-center shrink-0 group focus:outline-none"
          aria-label="Radhe Group of Energy"
          onClick={(e) => {
            e.preventDefault();
            setIsMenuOpen(false);
            navigateToNavLink("#");
          }}
        >
          <img
            src="./logo.png"
            alt="Radhe Group of Energy"
            className="h-8 sm:h-9 md:h-10 xl:h-11 2xl:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 drop-shadow-xs"
          />
        </Link>

        {/* Desktop Navigation - Active at xl (>= 1280px) so 8 items never collide on 768px–1279px tablets/laptops */}
        <nav className="hidden xl:flex flex-1 items-center justify-center gap-4 2xl:gap-7">
          {navLinks.map((link) => {
            if (link.dropdownKey) {
              const isOpen = activeDropdown === link.dropdownKey;
              const items = getDropdownItems(link.dropdownKey);
              const width = getDropdownWidth(link.dropdownKey);

              return (
                <div
                  key={link.label}
                  className="relative flex items-center h-9 group"
                  onMouseEnter={() => handleMouseEnter(link.dropdownKey!)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToNavLink(link.href);
                    }}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-xs 2xl:text-[13px] font-bold tracking-wide uppercase text-neutral-800 hover:text-[#008744] transition-all duration-200 relative h-full px-1"
                  >
                    <span>{link.label}</span>
                    <ChevronDown className={`h-3.5 w-3.5 text-neutral-600 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180 text-[#008744]" : "group-hover:text-[#008744]"}`} />

                    {/* Active/Hover green indicator line */}
                    <span
                      className={`absolute bottom-0 left-0 h-[2.5px] bg-[#008744] transition-all duration-200 ${isOpen ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                    />
                  </Link>

                  {/* Dropdown Menu */}
                  <div
                    style={{ width }}
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 z-50 ${isOpen
                        ? "opacity-100 visible translate-y-0 pointer-events-auto"
                        : "opacity-0 invisible -translate-y-1 pointer-events-none"
                      }`}
                  >
                    <div className="bg-white rounded-xl shadow-2xl border border-neutral-200/90 py-2 px-1.5 backdrop-blur-xl">
                      {items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveDropdown(null);
                            if (item.href === "#about-us") {
                              navigateToNavLink("#about-us");
                            } else if (item.href === "#about" || item.href.startsWith("#group-companies")) {
                              navigateToNavLink(item.href);
                            } else {
                              navigateToTechnology(item.href);
                            }
                          }}
                          className="block px-3.5 py-2 text-[13px] font-medium text-neutral-800 hover:text-[#008744] hover:bg-neutral-50 rounded-lg transition-colors leading-[1.35]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToNavLink(link.href);
                }}
                className="inline-flex items-center whitespace-nowrap text-xs 2xl:text-[13px] font-bold tracking-wide uppercase text-neutral-800 hover:text-[#008744] transition-colors relative h-9 px-1 group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2.5px] bg-[#008744] transition-all duration-200 group-hover:w-full" />
              </Link>
            );
          })}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden xl:flex items-center justify-end shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              if (typeof window !== "undefined") {
                window.location.hash = "#contact";
                window.dispatchEvent(new CustomEvent("open-contact-modal"));
              }
            }}
            className="whitespace-nowrap px-5 2xl:px-6 py-2 2xl:py-2.5 text-xs 2xl:text-sm font-semibold transition-all rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-md shadow-emerald-700/20 hover:shadow-lg hover:shadow-emerald-700/35 hover:brightness-110 active:scale-95 cursor-pointer"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile & Tablet Header Actions (< 1280px) */}
        <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setIsMenuOpen(false);
              if (typeof window !== "undefined") {
                window.location.hash = "#contact";
                window.dispatchEvent(new CustomEvent("open-contact-modal"));
              }
            }}
            className="hidden sm:inline-flex items-center whitespace-nowrap px-4 py-2 text-xs font-semibold transition-all rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-sm hover:brightness-110 active:scale-95 cursor-pointer"
          >
            Contact Us
          </a>
          <a
            href="tel:+912812924294"
            className="h-10 w-10 inline-flex items-center justify-center rounded-full text-emerald-700 hover:bg-emerald-50 active:scale-95 transition-all"
            aria-label="Call Radhe Group"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="h-10 w-10 inline-flex items-center justify-center rounded-full text-neutral-800 hover:text-[#008744] hover:bg-neutral-100 active:scale-95 transition-transform duration-200 cursor-pointer"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={22} className="rotate-90 animate-in spin-in-90 duration-200" /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Panel with dvh-safe height */}
      {isMenuOpen && (
        <div className="border-t border-neutral-200/90 bg-white px-4 sm:px-6 py-4 sm:py-5 xl:hidden rounded-b-2xl shadow-2xl max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-neutral-100">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Menu Navigation
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#008744] border-l-2 border-[#008744] pl-2">
              Est. 1992
            </span>
          </div>

          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              if (link.dropdownKey === "green-tech") {
                return (
                  <div key={link.label} className="flex flex-col border-b border-neutral-100/90 py-1">
                    <button
                      type="button"
                      onClick={() => setIsMobileTechOpen(!isMobileTechOpen)}
                      className="w-full flex items-center justify-between py-2.5 text-left text-sm font-bold text-neutral-900 hover:text-[#008744] active:text-[#008744] transition-colors uppercase tracking-wide cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        {link.label}
                        <span className="text-[10px] lowercase font-normal px-1.5 py-0.5 rounded bg-emerald-100/70 text-emerald-800">
                          {greenTechnologiesDropdown.length} items
                        </span>
                      </span>
                      <ChevronDown className={`h-4 w-4 text-neutral-500 transition-transform duration-200 ${isMobileTechOpen ? "rotate-180 text-[#008744]" : ""}`} />
                    </button>

                    {isMobileTechOpen && (
                      <div className="mt-1 pl-3 ml-1.5 border-l-2 border-[#008744] flex flex-col gap-1 py-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                        {greenTechnologiesDropdown.map((tech) => (
                          <Link
                            key={tech.label}
                            href={tech.href}
                            className="text-xs font-medium text-neutral-700 active:text-[#008744] hover:text-[#008744] py-1.5 px-1.5 rounded hover:bg-neutral-50 transition-colors leading-snug flex items-center justify-between"
                            onClick={(e) => {
                              e.preventDefault();
                              setIsMenuOpen(false);
                              navigateToTechnology(tech.href);
                            }}
                          >
                            <span>{tech.label}</span>
                            <ArrowRight className="h-3 w-3 text-neutral-400 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              if (link.dropdownKey === "companies") {
                return (
                  <div key={link.label} className="flex flex-col border-b border-neutral-100/90 py-1">
                    <button
                      type="button"
                      onClick={() => setIsMobileCompaniesOpen(!isMobileCompaniesOpen)}
                      className="w-full flex items-center justify-between py-2.5 text-left text-sm font-bold text-neutral-900 hover:text-[#008744] active:text-[#008744] transition-colors uppercase tracking-wide cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        {link.label}
                        <span className="text-[10px] lowercase font-normal px-1.5 py-0.5 rounded bg-orange-100/70 text-orange-800">
                          {groupOfCompaniesDropdown.length} entities
                        </span>
                      </span>
                      <ChevronDown className={`h-4 w-4 text-neutral-500 transition-transform duration-200 ${isMobileCompaniesOpen ? "rotate-180 text-[#008744]" : ""}`} />
                    </button>

                    {isMobileCompaniesOpen && (
                      <div className="mt-1 pl-3 ml-1.5 border-l-2 border-[#F37021] flex flex-col gap-1 py-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                        {groupOfCompaniesDropdown.map((comp) => (
                          <Link
                            key={comp.label}
                            href={comp.href}
                            className="text-xs font-medium text-neutral-700 active:text-[#F37021] hover:text-[#F37021] py-1.5 px-1.5 rounded hover:bg-neutral-50 transition-colors leading-snug flex items-center justify-between"
                            onClick={(e) => {
                              e.preventDefault();
                              setIsMenuOpen(false);
                              navigateToNavLink(comp.href);
                            }}
                          >
                            <span>{comp.label}</span>
                            <ArrowRight className="h-3 w-3 text-neutral-400 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-bold text-neutral-900 hover:text-[#008744] active:text-[#008744] transition-colors uppercase tracking-wide py-2.5 border-b border-neutral-100/90"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    navigateToNavLink(link.href);
                  }}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Mobile CTAs */}
            <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
              <a
                href="#contact"
                className="w-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white px-4 py-3 text-center text-xs font-bold uppercase tracking-wider rounded-xl shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  if (typeof window !== "undefined") {
                    window.location.hash = "#contact";
                    window.dispatchEvent(new CustomEvent("open-contact-modal"));
                  }
                }}
              >
                <span>Request a Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="tel:+912812924294"
                className="w-full border border-neutral-200 text-neutral-800 bg-neutral-50 px-4 py-2.5 text-center text-xs font-bold rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Phone className="h-3.5 w-3.5 text-emerald-600" />
                <span>+91 281 2924294</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
