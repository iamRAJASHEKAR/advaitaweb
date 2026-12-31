/**
 * Single source of truth for public routes.
 * - App.tsx maps pageType → React components
 * - Future sitemap / head helpers can filter by `sitemap` / `seoKey`
 * - Content landers still live in kitchenLandingPages / seoRoutesData;
 *   this file only registers their path + type metadata
 */
import catalogJson from "../comms/catalog.json";
import { kitchenLandingPageList } from "../comms/kitchenLandingPages";
import { bioMedicalSeoRoutes } from "../comms/seoRoutesData";
import { entryHygieneLandingPageList } from "../comms/entryHygieneLandingPages";
import {
  categoryUrl,
  paths,
  productUrl,
} from "./paths";

export type PageType =
  | "home"
  | "about"
  | "contact"
  | "products"
  | "catalogue"
  | "privacy"
  | "terms"
  | "coming-soon"
  | "product"
  | "product-pattern"
  | "category"
  | "category-pattern"
  | "kitchen-hub"
  | "kitchen-lander"
  | "outdoor-lander"
  | "entry-lander"
  | "bmw-ranking"
  | "bmw-lander"
  | "redirect";

export type SitemapChangefreq = "weekly" | "monthly" | "yearly";

export type RegisteredRoute = {
  id: string;
  path: string;
  pageType: PageType;
  /** Lookup key for pageSeo / future getRouteHead (usually the path). */
  seoKey: string;
  /** Include when generating sitemap.xml (SEO phase). */
  sitemap: boolean;
  priority?: number;
  changefreq?: SitemapChangefreq;
  redirectTo?: string;
  productId?: string;
  landerId?: string;
  categoryId?: string;
};

const staticRoutes: RegisteredRoute[] = [
  {
    id: "home",
    path: paths.home,
    pageType: "home",
    seoKey: paths.home,
    sitemap: true,
    priority: 1,
    changefreq: "weekly",
  },
  {
    id: "about",
    path: paths.about,
    pageType: "about",
    seoKey: paths.about,
    sitemap: true,
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    id: "contact",
    path: paths.contact,
    pageType: "contact",
    seoKey: paths.contact,
    sitemap: true,
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    id: "products",
    path: paths.products,
    pageType: "products",
    seoKey: paths.products,
    sitemap: true,
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    id: "catalogue",
    path: paths.catalogue,
    pageType: "catalogue",
    seoKey: paths.catalogue,
    sitemap: true,
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    id: "privacy-policy",
    path: paths.privacyPolicy,
    pageType: "privacy",
    seoKey: paths.privacyPolicy,
    sitemap: true,
    priority: 0.7,
    changefreq: "yearly",
  },
  {
    id: "terms-and-conditions",
    path: paths.termsAndConditions,
    pageType: "terms",
    seoKey: paths.termsAndConditions,
    sitemap: true,
    priority: 0.7,
    changefreq: "yearly",
  },
  {
    id: "coming-soon",
    path: paths.comingSoon,
    pageType: "coming-soon",
    seoKey: paths.comingSoon,
    sitemap: false,
  },
  {
    id: "product-pattern",
    path: "/product/:id",
    pageType: "product-pattern",
    seoKey: "/product/:id",
    sitemap: false,
  },
  {
    id: "category-pattern",
    path: "/category/:id",
    pageType: "category-pattern",
    seoKey: "/category/:id",
    sitemap: false,
  },
  {
    id: "bio-medical-waste-bin",
    path: paths.bioMedicalWasteBin,
    pageType: "product",
    seoKey: paths.bioMedicalWasteBin,
    sitemap: true,
    priority: 0.9,
    changefreq: "monthly",
    productId: "bio-medical-waste-bin",
  },
  {
    id: "bio-medical-waste-solutions-ranking",
    path: paths.bioMedicalWasteSolutions,
    pageType: "bmw-ranking",
    seoKey: paths.bioMedicalWasteSolutions,
    sitemap: true,
    priority: 0.9,
    changefreq: "monthly",
  },
  {
    id: "commercial-kitchen-solutions",
    path: paths.commercialKitchenSolutions,
    pageType: "kitchen-hub",
    seoKey: paths.commercialKitchenSolutions,
    sitemap: true,
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    id: "outdoor-segregation-bins",
    path: paths.outdoorSegregationBins,
    pageType: "outdoor-lander",
    seoKey: paths.outdoorSegregationBins,
    sitemap: true,
    priority: 0.85,
    changefreq: "monthly",
  },
  {
    id: "redirect-privacypolicy",
    path: "/privacypolicy",
    pageType: "redirect",
    seoKey: "/privacypolicy",
    sitemap: false,
    redirectTo: paths.privacyPolicy,
  },
  {
    id: "redirect-terms",
    path: "/terms",
    pageType: "redirect",
    seoKey: "/terms",
    sitemap: false,
    redirectTo: paths.termsAndConditions,
  },
  {
    id: "redirect-category-commercial-kitchen",
    path: "/category/commercial-kitchen-solutions",
    pageType: "redirect",
    seoKey: "/category/commercial-kitchen-solutions",
    sitemap: false,
    redirectTo: paths.commercialKitchenSolutions,
  },
  {
    id: "redirect-pvc-strip-curtain-short",
    path: "/pvc-strip-curtain",
    pageType: "redirect",
    seoKey: "/pvc-strip-curtain",
    sitemap: false,
    redirectTo: paths.pvcStripCurtain,
  },
  {
    id: "redirect-pvc-curtains",
    path: "/pvc-curtains",
    pageType: "redirect",
    seoKey: "/pvc-curtains",
    sitemap: false,
    redirectTo: paths.pvcStripCurtain,
  },
  {
    id: "redirect-pvc-curtains-html",
    path: "/pvc-curtains.html",
    pageType: "redirect",
    seoKey: "/pvc-curtains.html",
    sitemap: false,
    redirectTo: paths.pvcStripCurtain,
  },
];

const kitchenLanderRoutes: RegisteredRoute[] = kitchenLandingPageList.map(
  (page) => ({
    id: `kitchen-${page.id}`,
    path: page.path,
    pageType: "kitchen-lander" as const,
    seoKey: page.path,
    sitemap: true,
    priority: 0.85,
    changefreq: "weekly" as const,
    landerId: page.id,
  }),
);

const entryLanderRoutes: RegisteredRoute[] = entryHygieneLandingPageList.map((page) => ({
  id: `entry-${page.id}`,
  path: page.path,
  pageType: "entry-lander" as const,
  seoKey: page.path,
  sitemap: true,
  priority: 0.9,
  changefreq: "weekly" as const,
  landerId: page.id,
}));

const bmwLanderRoutes: RegisteredRoute[] = bioMedicalSeoRoutes.map((route) => ({
  id: `bmw-${route.id}`,
  path: route.path,
  pageType: "bmw-lander" as const,
  seoKey: route.path,
  sitemap: true,
  priority: 0.85,
  changefreq: "weekly" as const,
  landerId: route.id,
}));

/** Categories (and their products) already listed in public/sitemap.xml. */
const sitemapCategoryIds = new Set(["pvc-curtains"]);

/** Concrete category URLs (for future sitemap). Pattern route still handles rendering. */
const categoryConcreteRoutes: RegisteredRoute[] = catalogJson.categories.map(
  (category) => {
    const path = categoryUrl(category.id);
    return {
      id: `category-${category.id}`,
      path,
      pageType: "category" as const,
      seoKey: path,
      sitemap: sitemapCategoryIds.has(category.id),
      priority: 0.8,
      changefreq: "weekly" as const,
      categoryId: category.id,
    };
  },
);

/** Concrete product URLs (for future sitemap). */
const productConcreteRoutes: RegisteredRoute[] = catalogJson.products.map(
  (product) => {
    const path = productUrl(product.id);
    return {
      id: `product-${product.id}`,
      path,
      pageType: "product" as const,
      seoKey: path,
      // Dedicated BMW bin is listed in staticRoutes with sitemap: true.
      sitemap: sitemapCategoryIds.has(product.categoryId),
      priority: 0.7,
      changefreq: "monthly" as const,
      productId: product.id,
    };
  },
);

/**
 * Full registry. Order: static → landers → concrete catalog entries.
 * React Router only needs unique `path` patterns from helpers below;
 * concrete product/category rows are metadata for sitemap / SEO later.
 */
export const appRoutes: RegisteredRoute[] = [
  ...staticRoutes,
  ...kitchenLanderRoutes,
  ...entryLanderRoutes,
  ...bmwLanderRoutes,
  ...categoryConcreteRoutes,
  ...productConcreteRoutes,
];

function assertUniqueRouterPaths(routes: RegisteredRoute[]) {
  const seen = new Map<string, string>();
  for (const route of routes) {
    // Concrete catalog rows share paths with dedicated pages / patterns — skip those.
    if (route.pageType === "category" || route.pageType === "product") {
      if (route.id.startsWith("category-") || route.id.startsWith("product-")) {
        continue;
      }
    }
    const prev = seen.get(route.path);
    if (prev) {
      throw new Error(
        `Duplicate router path "${route.path}" in registry (${prev} vs ${route.id})`,
      );
    }
    seen.set(route.path, route.id);
  }
}

assertUniqueRouterPaths([
  ...staticRoutes,
  ...kitchenLanderRoutes,
  ...entryLanderRoutes,
  ...bmwLanderRoutes,
]);

const routerBaseRoutes: RegisteredRoute[] = [
  ...staticRoutes,
  ...kitchenLanderRoutes,
  ...entryLanderRoutes,
  ...bmwLanderRoutes,
];

/** Netlify pretty URLs serve `/page` for `/page.html`; send those aliases to the ranking URL. */
function prettyHtmlRedirects(routes: RegisteredRoute[]): RegisteredRoute[] {
  const existing = new Set(routes.map((route) => route.path));
  const redirects: RegisteredRoute[] = [];

  for (const route of routes) {
    if (!route.path.endsWith(".html") || route.pageType === "redirect") continue;
    const prettyPath = route.path.slice(0, -".html".length);
    if (!prettyPath || prettyPath === "/" || existing.has(prettyPath)) continue;
    redirects.push({
      id: `redirect-pretty-${route.id}`,
      path: prettyPath,
      pageType: "redirect",
      seoKey: prettyPath,
      sitemap: false,
      redirectTo: route.path,
    });
    existing.add(prettyPath);
  }

  return redirects;
}

const prettyHtmlRedirectRoutes = prettyHtmlRedirects(routerBaseRoutes);
assertUniqueRouterPaths([...routerBaseRoutes, ...prettyHtmlRedirectRoutes]);

export function getRoutesByPageType(pageType: PageType): RegisteredRoute[] {
  return appRoutes.filter((route) => route.pageType === pageType);
}

/** Routes that become React Router `<Route>` entries (not concrete catalog duplicates). */
export function getRouterRoutes(): RegisteredRoute[] {
  return [...routerBaseRoutes, ...prettyHtmlRedirectRoutes];
}

export function getRedirectRoutes(): RegisteredRoute[] {
  return getRouterRoutes().filter(
    (route) => route.pageType === "redirect" && Boolean(route.redirectTo),
  );
}

/** Dedicated product pages with fixed paths (e.g. .html), not /product/:id. */
export function getDedicatedProductRoutes(): RegisteredRoute[] {
  return getRouterRoutes().filter(
    (route) => route.pageType === "product" && Boolean(route.productId),
  );
}

export function getSitemapRoutes(): RegisteredRoute[] {
  const byPath = new Map<string, RegisteredRoute>();
  for (const route of appRoutes) {
    if (!route.sitemap) continue;
    if (route.path.includes(":")) continue;
    byPath.set(route.path, route);
  }
  return [...byPath.values()];
}

export function findRouteByPath(pathname: string): RegisteredRoute | undefined {
  const normalized = pathname.replace(/\/$/, "") || paths.home;
  return (
    getRouterRoutes().find((route) => route.path === normalized) ??
    appRoutes.find((route) => route.path === normalized)
  );
}

export function isComingSoonPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/$/, "") || paths.home;
  return normalized === paths.comingSoon;
}

export function isProductDetailPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/$/, "") || paths.home;
  if (normalized.startsWith("/product/")) return true;
  return getRouterRoutes().some(
    (route) =>
      route.path === normalized &&
      route.pageType === "product" &&
      Boolean(route.productId),
  );
}
