export type RouteType =
  | "home"
  | "about-us"
  | "awards-achievements"
  | "biomass-gasification"
  | "pyrolysis"
  | "co-generation"
  | "fluidized-bed"
  | "drying"
  | "power-generation"
  | "waste-heat-recovery"
  | "briquetting"
  | "blog"
  | "blog-post";

export const ROUTE_PATHS: Record<Exclude<RouteType, "blog-post">, string> = {
  home: "/",
  "about-us": "/about-us/",
  "awards-achievements": "/awards-achievements/",
  "biomass-gasification": "/green-technologies/biomass-coal-gasification/",
  pyrolysis: "/green-technologies/waste-tyre-waste-plastic-recycling-pyrolysis-process/",
  "co-generation": "/green-technologies/co-carbon-monoxide-generation-technology/",
  "fluidized-bed": "/green-technologies/fluidized-bed-hot-air-generators/",
  drying: "/green-technologies/drying-technology/",
  "power-generation": "/green-technologies/power-generation-gasification-to-engine/",
  "waste-heat-recovery": "/green-technologies/waste-heat-recovery-heat-pipe-base/",
  briquetting: "/green-technologies/biomass-briquetting-technology/",
  blog: "/blog/",
};

export function getRoutePath(route: RouteType, slug?: string): string {
  if (route === "blog-post") {
    const cleanSlug = (slug || "").replace(/^\/+|\/+$/g, "");
    return cleanSlug ? `/blog/${cleanSlug}/` : ROUTE_PATHS.blog;
  }
  return ROUTE_PATHS[route] || "/";
}

export interface ResolvedRoute {
  route: RouteType;
  slug: string;
  anchor?: string;
}

function matchDedicatedSegment(segment: string): { route: RouteType; slug?: string } | null {
  const clean = segment.toLowerCase().replace(/^#?\/+/, "").replace(/^#/, "").split("?")[0].replace(/\/+$/, "");
  if (!clean) return null;

  // Blog post: blog/<slug>
  const blogPostMatch = clean.match(/^blog\/(.+)$/i);
  if (blogPostMatch && blogPostMatch[1]) {
    return { route: "blog-post", slug: blogPostMatch[1].replace(/\/+$/, "").toLowerCase() };
  }

  if (clean === "blog") {
    return { route: "blog" };
  }

  // About Us
  if (
    clean === "about" ||
    clean === "about-us" ||
    clean === "about-page" ||
    clean === "about-radhe" ||
    clean === "about-radhe-group" ||
    clean === "about-company"
  ) {
    return { route: "about-us" };
  }

  // Awards & Achievements
  if (
    clean === "awards-achievements" ||
    clean === "awards-and-achievements" ||
    clean === "awards" ||
    clean === "achievements"
  ) {
    return { route: "awards-achievements" };
  }

  // Strip optional "green-technologies/" prefix for technology matching
  const techSlug = clean.startsWith("green-technologies/")
    ? clean.slice("green-technologies/".length)
    : clean;

  if (!techSlug || clean === "green-technologies") {
    return null;
  }

  if (
    techSlug === "fluidized-bed" ||
    techSlug === "fluidized-bed-hot-air-generators" ||
    techSlug.includes("fluidized") ||
    techSlug.includes("hot-air")
  ) {
    return { route: "fluidized-bed" };
  }

  if (
    techSlug === "waste-heat-recovery" ||
    techSlug === "waste-heat-recovery-heat-pipe-base" ||
    techSlug.includes("waste-heat") ||
    techSlug.includes("heat-pipe") ||
    techSlug.includes("heat-recovery")
  ) {
    return { route: "waste-heat-recovery" };
  }

  if (
    techSlug === "power-generation" ||
    techSlug === "power-generation-gasification-to-engine" ||
    techSlug.includes("power-generation") ||
    techSlug.includes("gas-to-engine") ||
    techSlug.includes("gasification-to-engine")
  ) {
    return { route: "power-generation" };
  }

  if (
    techSlug === "co-generation" ||
    techSlug === "co-carbon-monoxide-generation-technology" ||
    techSlug.includes("co-generation") ||
    techSlug.includes("carbon-monoxide")
  ) {
    return { route: "co-generation" };
  }

  if (
    techSlug === "briquetting" ||
    techSlug === "biomass-briquetting-technology" ||
    techSlug.includes("briquetting")
  ) {
    return { route: "briquetting" };
  }

  if (
    techSlug === "drying" ||
    techSlug === "drying-technology" ||
    techSlug.includes("drying")
  ) {
    return { route: "drying" };
  }

  if (
    techSlug === "pyrolysis" ||
    techSlug === "waste-tyre-waste-plastic-recycling-pyrolysis-process" ||
    techSlug.includes("pyrolysis") ||
    techSlug.includes("waste-tyre")
  ) {
    return { route: "pyrolysis" };
  }

  if (
    techSlug === "biomass-gasification" ||
    techSlug === "biomass-coal-gasification" ||
    techSlug.includes("biomass-gasification") ||
    techSlug.includes("biomass-coal-gasification") ||
    techSlug.includes("gasification")
  ) {
    return { route: "biomass-gasification" };
  }

  return null;
}

export function resolveRouteFromLocation(): ResolvedRoute & {
  canonicalUrl: string;
  shouldNormalizeUrl: boolean;
} {
  if (typeof window === "undefined") {
    return { route: "home", slug: "", canonicalUrl: "/", shouldNormalizeUrl: false };
  }

  const rawPath = window.location.pathname || "/";
  const rawHash = window.location.hash || "";
  const cleanPath = rawPath.toLowerCase().replace(/^\/+|\/+$/g, "");
  const cleanHash = rawHash.toLowerCase().replace(/^#\/?/, "").split("?")[0].replace(/\/+$/, "");

  // 1. Check clean pathname first
  const pathMatch = matchDedicatedSegment(cleanPath);
  if (pathMatch) {
    const canonicalPath = getRoutePath(pathMatch.route, pathMatch.slug);
    const keepAnchor = rawHash && rawHash !== "#" ? rawHash : undefined;
    const canonicalUrl = keepAnchor ? `${canonicalPath}${keepAnchor}` : canonicalPath;
    const currentFull = `${rawPath}${rawHash}`;
    return {
      route: pathMatch.route,
      slug: pathMatch.slug || "",
      anchor: keepAnchor,
      canonicalUrl,
      shouldNormalizeUrl: currentFull !== canonicalUrl,
    };
  }

  // Handle bare "/green-technologies/" -> scroll to green-technologies section on home
  if (cleanPath === "green-technologies") {
    return {
      route: "home",
      slug: "",
      anchor: "#green-technologies",
      canonicalUrl: "/#green-technologies",
      shouldNormalizeUrl: true,
    };
  }

  // 2. Fallback: support legacy hash routes like #pyrolysis, #about, #blog/slug and upgrade URL cleanly
  const hashMatch = matchDedicatedSegment(cleanHash);
  if (hashMatch) {
    const canonicalUrl = getRoutePath(hashMatch.route, hashMatch.slug);
    return {
      route: hashMatch.route,
      slug: hashMatch.slug || "",
      canonicalUrl,
      shouldNormalizeUrl: true,
    };
  }

  // 3. Home page (optionally with an in-page section anchor like #green-technologies, #global, #contact)
  const anchor = rawHash && rawHash !== "#" && rawHash !== "#home" ? rawHash : undefined;
  return {
    route: "home",
    slug: "",
    anchor,
    canonicalUrl: anchor ? `/${anchor}` : "/",
    shouldNormalizeUrl: false,
  };
}

export function resolveRouteFromHref(href: string): ResolvedRoute {
  const trimmed = (href || "").trim();
  if (!trimmed || trimmed === "/" || trimmed === "#" || trimmed === "#home") {
    return { route: "home", slug: "" };
  }

  const [pathPart, hashPart] = trimmed.split("#");
  const cleanPath = (pathPart || "").toLowerCase().replace(/^\/+|\/+$/g, "");
  const cleanHash = (hashPart || "").toLowerCase().replace(/^\/+|\/+$/g, "");

  if (cleanPath === "green-technologies") {
    return { route: "home", slug: "", anchor: "#green-technologies" };
  }

  const pathMatch = matchDedicatedSegment(cleanPath);
  if (pathMatch) {
    return {
      route: pathMatch.route,
      slug: pathMatch.slug || "",
      anchor: cleanHash ? `#${cleanHash}` : undefined,
    };
  }

  if (cleanHash === "group-companies") {
    return { route: "about-us", slug: "", anchor: "#portfolio" };
  }

  const hashMatch = matchDedicatedSegment(cleanHash);
  if (hashMatch) {
    return {
      route: hashMatch.route,
      slug: hashMatch.slug || "",
    };
  }

  return {
    route: "home",
    slug: "",
    anchor: cleanHash ? `#${cleanHash}` : undefined,
  };
}

export function navigateToRoute(
  target: RouteType | string,
  options?: { slug?: string; anchor?: string; replace?: boolean }
) {
  if (typeof window === "undefined") return;

  let resolved: ResolvedRoute;
  if (
    target === "home" ||
    target === "about-us" ||
    target === "awards-achievements" ||
    target === "biomass-gasification" ||
    target === "pyrolysis" ||
    target === "co-generation" ||
    target === "fluidized-bed" ||
    target === "drying" ||
    target === "power-generation" ||
    target === "waste-heat-recovery" ||
    target === "briquetting" ||
    target === "blog" ||
    target === "blog-post"
  ) {
    resolved = {
      route: target,
      slug: options?.slug || "",
      anchor: options?.anchor,
    };
  } else {
    resolved = resolveRouteFromHref(target);
    if (options?.slug) resolved.slug = options.slug;
    if (options?.anchor) resolved.anchor = options.anchor;
  }

  const basePath = getRoutePath(resolved.route, resolved.slug);
  const anchorSuffix =
    resolved.anchor && resolved.anchor !== "#" && resolved.anchor !== "#home"
      ? resolved.anchor.startsWith("#")
        ? resolved.anchor
        : `#${resolved.anchor}`
      : "";
  const nextUrl = `${basePath}${anchorSuffix}`;
  const currentUrl = `${window.location.pathname}${window.location.hash}`;

  if (options?.replace || currentUrl === nextUrl) {
    window.history.replaceState({ route: resolved.route, slug: resolved.slug }, "", nextUrl);
  } else {
    window.history.pushState({ route: resolved.route, slug: resolved.slug }, "", nextUrl);
  }

  window.dispatchEvent(
    new CustomEvent("navigate-route", {
      detail: {
        route: resolved.route,
        slug: resolved.slug,
        anchor: anchorSuffix || undefined,
      },
    })
  );

  if (!anchorSuffix) {
    window.scrollTo({ top: 0, behavior: "instant" });
    const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, o?: unknown) => void } }).lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
  }
}

export function openContactModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  }
}
