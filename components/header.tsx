import { useState, useRef, useEffect } from "react";
import Link from "@/components/ui/link";
import { ChevronDown, Menu, X, Phone, ArrowRight } from "lucide-react";
import { ROUTE_PATHS, navigateToRoute, openContactModal } from "@/lib/routes";

interface DropdownItem {
  label: string;
  href: string;
  badge?: string;
  desc?: string;
  accentColor?: string;
}

const greenTechnologiesDropdown: DropdownItem[] = [
  { label: "Biomass / Coal Gasification", href: ROUTE_PATHS["biomass-gasification"] },
  { label: "Waste Tyre / Waste Plastic Recycling Pyrolysis Process", href: ROUTE_PATHS["pyrolysis"] },
  { label: "CO (Carbon Monoxide) Generation Technology", href: ROUTE_PATHS["co-generation"] },
  { label: "Fluidized Bed Hot Air Generators", href: ROUTE_PATHS["fluidized-bed"] },
  { label: "Drying Technology", href: ROUTE_PATHS["drying"] },
  { label: "Power Generation (Gasification to Engine)", href: ROUTE_PATHS["power-generation"] },
  { label: "Waste Heat Recovery (Heat Pipe Base)", href: ROUTE_PATHS["waste-heat-recovery"] },
  { label: "Biomass Briquetting Technology", href: ROUTE_PATHS["briquetting"] },
];

const groupOfCompaniesDropdown: DropdownItem[] = [
  {
    label: "Radhe Renewable Energy Development",
    badge: "Technology Core",
    desc: "Core engineering, design, thermodynamics, EPC execution, and continuous plant servicing enterprise.",
    href: `${ROUTE_PATHS["about-us"]}#portfolio`,
    accentColor: "#008744",
  },
  {
    label: "Hi-Green Carbon Ltd.",
    badge: "Publicly Listed",
    desc: "Pioneering continuous waste tyre recycling, recovered carbon black (rCB), and recovered fuel oil production with global export certifications.",
    href: `${ROUTE_PATHS["about-us"]}#portfolio`,
    accentColor: "#F37021",
  },
  {
    label: "Hi-Mac Casting Pvt. Ltd.",
    badge: "Precision Metallurgy",
    desc: "Manufacturing heavy-duty graded casting components and engineered machine parts for gasifiers, rotary kilns, and industrial machinery.",
    href: `${ROUTE_PATHS["about-us"]}#portfolio`,
    accentColor: "#0284C7",
  },
];

interface NavLinkItem {
  label: string;
  href: string;
  dropdownKey?: "green-tech" | "companies";
}

const navLinks: NavLinkItem[] = [
  { label: "Home", href: ROUTE_PATHS["home"] },
  { label: "About Us", href: ROUTE_PATHS["about-us"] },
  { label: "Green Technologies", href: "/#green-technologies", dropdownKey: "green-tech" },
  { label: "Group of Companies", href: `${ROUTE_PATHS["about-us"]}#portfolio`, dropdownKey: "companies" },
  { label: "Awards & Achievements", href: ROUTE_PATHS["awards-achievements"] },
  { label: "Blog", href: ROUTE_PATHS["blog"] },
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
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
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
    if (key === "companies") return "420px";
    return "300px";
  };

  const handleSpaNavigation = (e: React.MouseEvent, href: string) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToRoute(href);
  };

  return (
    <>
      {/* Mobile/Tablet Backdrop Overlay — tap outside to close menu */}
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-40 bg-neutral-950/30 backdrop-blur-[2px] xl:hidden animate-in fade-in duration-200"
        />
      )}

      <header className="fixed top-2 sm:top-3.5 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[96%] max-w-[1380px]">
        <div className="flex items-center justify-between px-3.5 sm:px-5 md:px-6 xl:px-7 py-2 md:py-2.5 gap-2 sm:gap-4 xl:gap-5 bg-white rounded-full shadow-lg shadow-neutral-900/10 border border-neutral-200/90">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 group focus:outline-none"
          aria-label="Radhe Group of Energy"
          onClick={(e) => {
            setIsMenuOpen(false);
            handleSpaNavigation(e, "/");
          }}
        >
          <img
            src="/logo.png"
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
                      setActiveDropdown(null);
                      handleSpaNavigation(e, link.href);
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
                    <div className={`bg-white rounded-xl shadow-2xl border border-neutral-200/90 backdrop-blur-xl ${link.dropdownKey === "companies" ? "p-2.5 space-y-1.5" : "py-2 px-1.5"}`}>
                      {items.map((item) =>
                        link.dropdownKey === "companies" ? (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={(e) => {
                              setActiveDropdown(null);
                              handleSpaNavigation(e, item.href);
                            }}
                            className="group/comp relative block overflow-hidden rounded-xl border border-neutral-100 bg-neutral-50/60 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#008744]/40 hover:bg-emerald-50/40 hover:shadow-md"
                          >
                            <span
                              className="absolute inset-y-0 left-0 w-1 rounded-l-xl transition-all duration-200 group-hover/comp:w-1.5"
                              style={{ backgroundColor: item.accentColor || "#008744" }}
                              aria-hidden="true"
                            />
                            <div className="pl-2 space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className="text-[10px] font-mono font-bold uppercase tracking-[0.14em]"
                                  style={{ color: item.accentColor || "#008744" }}
                                >
                                  {item.badge}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 text-neutral-400 opacity-0 -translate-x-1 transition-all duration-200 group-hover/comp:opacity-100 group-hover/comp:translate-x-0 group-hover/comp:text-[#008744] shrink-0" />
                              </div>
                              <div className="text-[13.5px] font-bold text-neutral-900 transition-colors duration-200 group-hover/comp:text-[#008744] leading-snug">
                                {item.label}
                              </div>
                              {item.desc && (
                                <p className="text-[11.5px] text-neutral-500 leading-relaxed group-hover/comp:text-neutral-700 transition-colors">
                                  {item.desc}
                                </p>
                              )}
                            </div>
                          </Link>
                        ) : (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={(e) => {
                              setActiveDropdown(null);
                              handleSpaNavigation(e, item.href);
                            }}
                            className="block px-3.5 py-2 text-[13px] font-medium text-neutral-800 hover:text-[#008744] hover:bg-neutral-50 rounded-lg transition-colors leading-[1.35]"
                          >
                            {item.label}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleSpaNavigation(e, link.href)}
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
              openContactModal();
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
              openContactModal();
            }}
            className="hidden sm:inline-flex items-center whitespace-nowrap px-4 py-2 text-xs font-semibold transition-all rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white shadow-sm hover:brightness-110 active:scale-95 cursor-pointer"
          >
            Contact Us
          </a>
          <a
            href="tel:+919904999644"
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

      {/* Mobile & Tablet Menu Panel — detached floating card so top pill bar never morphs/clips */}
      {isMenuOpen && (
        <div className="mt-2 border border-neutral-200/90 bg-white px-4 sm:px-6 py-4 sm:py-5 xl:hidden rounded-2xl shadow-2xl shadow-neutral-900/15 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain animate-in fade-in slide-in-from-top-2 duration-200">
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
                              setIsMenuOpen(false);
                              handleSpaNavigation(e, tech.href);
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
                      <div className="mt-1 pl-3 ml-1.5 border-l-2 border-[#008744] flex flex-col gap-2 py-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                        {groupOfCompaniesDropdown.map((comp) => (
                          <Link
                            key={comp.label}
                            href={comp.href}
                            className="group/mcomp rounded-lg border border-neutral-100 bg-neutral-50/70 p-2.5 transition-all hover:border-[#008744]/40 hover:bg-emerald-50/40 active:scale-[0.99] space-y-1"
                            onClick={(e) => {
                              setIsMenuOpen(false);
                              handleSpaNavigation(e, comp.href);
                            }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="text-[10px] font-mono font-bold uppercase tracking-wider"
                                style={{ color: comp.accentColor || "#008744" }}
                              >
                                {comp.badge}
                              </span>
                              <ArrowRight className="h-3 w-3 text-neutral-400 group-hover/mcomp:text-[#008744] group-hover/mcomp:translate-x-0.5 transition-all shrink-0" />
                            </div>
                            <div className="text-xs font-bold text-neutral-900 group-hover/mcomp:text-[#008744] transition-colors leading-snug">
                              {comp.label}
                            </div>
                            {comp.desc && (
                              <p className="text-[11px] text-neutral-500 leading-snug">
                                {comp.desc}
                              </p>
                            )}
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
                    setIsMenuOpen(false);
                    handleSpaNavigation(e, link.href);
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
                  openContactModal();
                }}
              >
                <span>Request a Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="tel:+919904999644"
                className="w-full border border-neutral-200 text-neutral-800 bg-neutral-50 px-4 py-2.5 text-center text-xs font-bold rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Phone className="h-3.5 w-3.5 text-emerald-600" />
                <span>+91 99049 99644</span>
              </a>
            </div>
          </nav>
        </div>
      )}
      </header>
    </>
  );
}
