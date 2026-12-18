import Link from "@/components/ui/link";
import { ROUTE_PATHS, RADHE_MAPS_URL, assetUrl, navigateToRoute } from "@/lib/routes";

const footerLinks = {
  technologies: [
    { label: "Biomass Gasification", href: ROUTE_PATHS["biomass-gasification"] },
    { label: "Tyre & Plastic Pyrolysis", href: ROUTE_PATHS["pyrolysis"] },
    { label: "CO Generation Technology", href: ROUTE_PATHS["co-generation"] },
    { label: "Fluidized Bed Hot Air", href: ROUTE_PATHS["fluidized-bed"] },
    { label: "Drying Technology", href: ROUTE_PATHS["drying"] },
    { label: "Power Generation (Gas to Engine)", href: ROUTE_PATHS["power-generation"] },
    { label: "Waste Heat Recovery", href: ROUTE_PATHS["waste-heat-recovery"] },
    { label: "Biomass Briquetting", href: ROUTE_PATHS["briquetting"] },
  ],
  company: [
    { label: "About Us", href: ROUTE_PATHS["about-us"] },
    { label: "Radhe Group of Energy", href: ROUTE_PATHS["about-us"] },
    { label: "Global Presence", href: "/#global" },
    { label: "Engineering Blog", href: ROUTE_PATHS["blog"] },
    { label: "Awards & Achievements", href: ROUTE_PATHS["awards-achievements"] },
    { label: "Career Opportunities", href: "mailto:info@radhegroup.com" },
  ],
  contact: [
    {
      label: "Survey No. 294, Nr. Gardi College, Rajkot – Kalawad Highway, Vill. Aanandpar - 361162, Gujarat, India.",
      href: RADHE_MAPS_URL,
    },
    { label: "+91 99049 99644", href: "tel:+919904999644" },
    { label: "+91 99099 24294", href: "tel:+919909924294" },
    { label: "info@radhegroup.com", href: "mailto:info@radhegroup.com" },
    { label: "www.radhegroup.com", href: "https://radhegroup.com" },
  ],
};

export function FooterSection() {
  const navigateToFooterLink = (href: string, e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return;
    }
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToRoute(href);
  };

  return (
    <footer id="footer" className="bg-background">
      {/* Main Footer Content */}
      <div className="border-t border-border px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-10 sm:py-16 md:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-8 sm:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <Link 
              href="/" 
              onClick={(e) => navigateToFooterLink("/", e)}
              className="inline-flex items-center gap-3 group"
            >
              <img 
                src={assetUrl("/logo.png")} 
                alt="Radhe Group of Energy Logo" 
                className="h-9 sm:h-10 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
              />
              <span className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                RADHE GROUP OF ENERGY
              </span>
            </Link>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Founded by Dr. Shailesh Makadia in 1992. Pioneers in renewable energy, biomass gasification, pyrolysis recycling, and industrial conversion technologies worldwide.
            </p>
          </div>

          {/* Green Technologies */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="mb-3 sm:mb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">Technologies</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {footerLinks.technologies.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(e) => navigateToFooterLink(link.href, e)}
                    className="text-xs sm:text-sm text-muted-foreground transition-colors hover:text-[#008744] leading-snug inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="mb-3 sm:mb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">Company</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(e) => navigateToFooterLink(link.href, e)}
                    className="text-xs sm:text-sm text-muted-foreground transition-colors hover:text-[#008744] leading-snug inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-3">
            <h4 className="mb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">Contact & Office</h4>
            <ul className="space-y-2.5">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#008744] break-words inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar (extra bottom padding below lg so floating Get Quote button never overlaps footer) */}
      <div className="border-t border-border px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 pt-6 pb-20 lg:pb-6 bg-secondary/20">
        <div className="flex items-center justify-center text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 Radhe Group of Energy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
