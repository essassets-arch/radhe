import Link from "@/components/ui/link";

const footerLinks = {
  technologies: [
    { label: "Biomass Gasification", href: "#biomass-gasification" },
    { label: "Tyre & Plastic Pyrolysis", href: "#pyrolysis" },
    { label: "CO Generation Technology", href: "#co-generation" },
    { label: "Drying Technology", href: "#drying" },
    { label: "Biomass Briquetting", href: "#briquetting" },
    { label: "Power Generation (Gas to Engine)", href: "#power-generation" },
    { label: "Waste Heat Recovery", href: "#waste-heat-recovery" },
    { label: "Fluidized Bed Hot Air", href: "#fluidized-bed" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Radhe Group of Energy", href: "#about" },
    { label: "Global Presence", href: "#global" },
    { label: "Engineering Blog", href: "#blog" },
    { label: "Awards & Achievements", href: "#awards" },
    { label: "Career Opportunities", href: "mailto:info@radhegroup.com" },
  ],
  contact: [
    { label: "Survey No. 294, Rajkot Highway, Gujarat", href: "https://maps.google.com/?q=Survey+No+294+Gardi+College+Rajkot+Kalawad+Highway+Aanandpar" },
    { label: "+91 281 2924294", href: "tel:+912812924294" },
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
    e.preventDefault();
    const route = href.replace(/^#\/?/, "").toLowerCase();
    const dedicatedRoutes = [
      "about",
      "about-us",
      "about-radhe",
      "biomass-gasification",
      "pyrolysis",
      "drying",
      "briquetting",
      "co-generation",
      "power-generation",
      "waste-heat-recovery",
      "fluidized-bed",
      "blog",
    ];

    if (dedicatedRoutes.includes(route)) {
      window.location.hash = href;
      window.dispatchEvent(new CustomEvent("navigate-route", { detail: route }));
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
    <footer id="footer" className="bg-background">
      {/* Main Footer Content */}
      <div className="border-t border-border px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-10 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-4">
            <Link 
              href="#" 
              onClick={(e) => navigateToFooterLink("#", e)}
              className="inline-flex items-center gap-3 group"
            >
              <img 
                src="./logo.png" 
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
          <div className="lg:col-span-3">
            <h4 className="mb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">Technologies</h4>
            <ul className="space-y-2.5">
              {footerLinks.technologies.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(e) => navigateToFooterLink(link.href, e)}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#008744]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="mb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(e) => navigateToFooterLink(link.href, e)}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#008744]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h4 className="mb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">Contact & Office</h4>
            <ul className="space-y-2.5">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#008744] break-words"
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
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row text-center md:text-left">
          <p className="text-xs text-muted-foreground">
            © 2026 Radhe Group of Energy. All rights reserved.
          </p>

          {/* Global Reach Highlight */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 sm:gap-3 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-[#008744] animate-pulse shrink-0" />
            <span className="font-medium text-foreground/80">Global Deployments:</span>
            <span>India</span>
            <span className="text-[#008744]">•</span>
            <span>Senegal</span>
            <span className="text-[#F37021]">•</span>
            <span>Kenya</span>
            <span className="text-[#0284C7]">•</span>
            <span>Nepal</span>
            <span className="text-[#E31E24]">•</span>
            <span>Bangladesh</span>
            <span className="text-[#008744]">•</span>
            <span>UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
