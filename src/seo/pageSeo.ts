/**
 * Route SEO resolver.
 * - Static pages: defined once in `staticRouteSeo`
 * - Kitchen landers: derived from kitchenLandingPages (title/description/keywords/ogImage)
 * - BMW landers: derived from seoRoutesData
 * - Products / categories: derived from catalog via getProductSeo / getCategorySeo
 */
import { catalogData } from "../comms/comms";
import { kitchenLandingPageList } from "../comms/kitchenLandingPages";
import { bioMedicalSeoRoutes } from "../comms/seoRoutesData";
import { outdoorLandingContent } from "../comms/outdoorLandingContent";
import { entryHygieneLandingPageList } from "../comms/entryHygieneLandingPages";
import { assets } from "../assets/assets";
import { strings } from "../comms/strings";
import { categoryUrl, paths, productUrl } from "../routes/paths";
import {
  commercialKitchenKeywords,
  defaultOgImageUrl,
  productKeywords,
  siteMeta,
  siteUrl,
} from "./siteMeta";

export type RouteSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  imageUrl?: string;
  /** e.g. "noindex, nofollow" for 404 pages */
  robots?: string;
};

const legalName = strings.company.legalName;

export function getProductSeo(productId: string): RouteSeo | null {
  const product = catalogData.products.find((p) => p.id === productId);
  if (!product) {
    return null;
  }

  const canonicalPath = productUrl(productId);
  const suffix = ` Wholesale pricing from Bengaluru. Call ${strings.header.phoneDisplay}.`;
  const room = 160 - suffix.length;
  const description =
    product.description.length > room
      ? `${product.description.slice(0, room - 1).trimEnd()}…`
      : product.description;
  const imageUrl =
    product.imagename && product.images[0]
      ? new URL(product.images[0], siteUrl).href
      : undefined;

  return {
    title: `${product.name} | Advaita Hygiene`,
    description: `${description}${suffix}`,
    path: canonicalPath,
    keywords: productKeywords(product.name),
    imageUrl,
  };
}

function categoryShareImage(categoryId: string): string | undefined {
  const product = catalogData.products.find(
    (item) => item.categoryId === categoryId && item.imagename && item.images[0],
  );
  return product ? new URL(product.images[0], siteUrl).href : undefined;
}

export function getCategorySeo(categoryId: string): RouteSeo | null {
  const category = catalogData.categories.find((c) => c.id === categoryId);
  if (!category) {
    return null;
  }

  return {
    title: category.seoTitle ?? `${category.name} | ${legalName}`,
    description:
      category.seoDescription ??
      `${category.tagline} ${category.lead}. Wholesale supply across Bengaluru and India.`,
    path: categoryUrl(categoryId),
    keywords: category.keywords,
    imageUrl: categoryShareImage(categoryId),
  };
}

/** Pages that are not owned by lander/catalog content modules. */
const staticRouteSeo: Record<string, RouteSeo> = {
  [paths.home]: {
    title: siteMeta.title,
    description: siteMeta.description,
    path: paths.home,
    keywords: siteMeta.keywords,
    imageUrl: defaultOgImageUrl,
  },
  [paths.comingSoon]: {
    title: `Coming soon | ${legalName}`,
    description: "This page is not yet available. Browse wholesale hygiene products or contact Advaita Hygiene Solutions.",
    path: paths.comingSoon,
    robots: "noindex, nofollow",
  },
  [paths.privacyPolicy]: {
    title: `Privacy Policy | ${legalName}`,
    description:
      "How Advaita Hygiene Solutions collects, uses, stores, and protects business data: cookies, consent, retention, your rights, and privacy contact details.",
    path: paths.privacyPolicy,
    imageUrl: defaultOgImageUrl,
  },
  [paths.termsAndConditions]: {
    title: `Terms and Conditions | ${legalName}`,
    description:
      "B2B terms for wholesale orders: quotations, payment, delivery, cancellation, warranty, liability, returns, and jurisdiction for Advaita Hygiene Solutions.",
    path: paths.termsAndConditions,
    imageUrl: defaultOgImageUrl,
  },
  [paths.about]: {
    title: `About Us | ${legalName}`,
    description:
      "IndiaMART-style company profile: incorporation 7 Feb 2026, CEO P Rajashekar Reddy, directors, GSTIN, B2B wholesale model, warehouse dispatch, products, payment and shipment modes.",
    path: paths.about,
    imageUrl: defaultOgImageUrl,
  },
  [paths.contact]: {
    title: `Reach us | ${legalName}`,
    description:
      "Contact Advaita Hygiene Solutions for wholesale enquiries, bulk pricing, product availability, and business support in Bengaluru and across India.",
    path: paths.contact,
    imageUrl: defaultOgImageUrl,
  },
  [paths.products]: {
    title: `Wholesale Hygiene Products Catalogue | ${legalName}`,
    description: strings.productsPage.metaDescription,
    path: paths.products,
    keywords: productKeywords("Wholesale Hygiene Products"),
    imageUrl: defaultOgImageUrl,
  },
  [paths.catalogue]: {
    title: `Product Catalogue Flipbook | ${legalName}`,
    description:
      "Turn the pages of the Advaita Hygiene Solutions product catalogue and download the PDF. Wholesale hygiene supply from Bengaluru.",
    path: paths.catalogue,
    keywords: productKeywords("Product Catalogue"),
    imageUrl: defaultOgImageUrl,
  },
  [paths.bioMedicalWasteBin]: {
    title: "Colour Coded Bio Medical Waste Bins Bangalore | Advaita Hygiene",
    description:
      "Wholesale colour-coded bio medical waste bins for hospitals, clinics and labs in Bangalore / Bengaluru. Foot-pedal, BMW Rules compliant. Get a quote.",
    path: paths.bioMedicalWasteBin,
    keywords:
      "bio medical waste bins Bangalore, biomedical waste bins Bengaluru, colour coded bio medical waste bins, bio medical waste bins manufacturer Bangalore, bio medical waste bins trader Bengaluru, foot operated biomedical waste bins, BMW bins supplier Bangalore",
    imageUrl: new URL(assets.bmwbins[0], siteUrl).href,
  },
  [paths.bioMedicalWasteSolutions]: {
    title: "Bio Medical Waste Bins & Trolleys Bangalore | Advaita Hygiene",
    description:
      "Colour-coded bio medical waste bins and trolleys for hospitals in Bangalore / Bengaluru. Wholesale trader, dealer and supplier. Pan-India dispatch.",
    path: paths.bioMedicalWasteSolutions,
    keywords:
      "bio medical waste bins Bangalore, bio medical waste bins manufacturer Bengaluru, biomedical waste trolley Bangalore, bio medical waste trolley trader Bengaluru, hospital waste trolley Bangalore, colour coded BMW bins, bio medical waste bins supplier Bangalore",
  },
  [paths.commercialKitchenSolutions]: {
    title: "Commercial Kitchen Equipment & Cutlery Supplier | Advaita Hygiene Solutions",
    description:
      "Kitchen equipment & cutlery for Bangalore / Bengaluru hotels and canteens, plus pan-India wholesale. SS tables, sinks, utilities and tableware. Get a quote.",
    path: paths.commercialKitchenSolutions,
    keywords: commercialKitchenKeywords,
    imageUrl: `${siteUrl}/images/commercial-kitchen/ss-kitchen-equipment.jpg`,
  },
  [paths.outdoorSegregationBins]: {
    title: outdoorLandingContent.title,
    description: outdoorLandingContent.description,
    path: outdoorLandingContent.path,
    keywords: outdoorLandingContent.keywords,
    imageUrl: new URL(assets.ssthreeinone[0], siteUrl).href,
  },
};

const kitchenLanderSeo: Record<string, RouteSeo> = Object.fromEntries(
  kitchenLandingPageList.map((page) => [
    page.path,
    {
      title: page.title,
      description: page.description,
      path: page.path,
      keywords: page.keywords,
      imageUrl: `${siteUrl}${page.ogImage}`,
    } satisfies RouteSeo,
  ]),
);

const bioMedicalLanderSeo: Record<string, RouteSeo> = Object.fromEntries(
  bioMedicalSeoRoutes.map((route) => [
    route.path,
    {
      title: route.title,
      description: route.description,
      path: route.path,
      keywords: route.keywords,
    } satisfies RouteSeo,
  ]),
);

const entryLanderSeo: Record<string, RouteSeo> = Object.fromEntries(
  entryHygieneLandingPageList.map((page) => [
    page.path,
    {
      title: page.title,
      description: page.description,
      path: page.path,
      keywords: page.keywords,
      imageUrl: new URL(assets[page.heroImage][0], siteUrl).href,
    } satisfies RouteSeo,
  ]),
);

/** Combined lookup for static + lander routes (products/categories resolved dynamically). */
export const routeSeo: Record<string, RouteSeo> = {
  ...staticRouteSeo,
  ...kitchenLanderSeo,
  ...entryLanderSeo,
  ...bioMedicalLanderSeo,
};

export function getNotFoundSeo(pathname: string): RouteSeo {
  const normalized = pathname.replace(/\/$/, "") || paths.home;
  return {
    title: `Page not found | ${legalName}`,
    description:
      "This page could not be found. Browse wholesale hygiene products or contact Advaita Hygiene Solutions in Bengaluru.",
    path: normalized,
    robots: "noindex, nofollow",
  };
}

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = pathname.replace(/\/$/, "") || paths.home;

  if (routeSeo[normalized]) {
    return routeSeo[normalized];
  }

  // Dedicated product HTML pages (e.g. bio-medical-waste-bin.html)
  const dedicatedProduct = catalogData.products.find(
    (product) => productUrl(product.id) === normalized,
  );
  if (dedicatedProduct) {
    return getProductSeo(dedicatedProduct.id) ?? getNotFoundSeo(normalized);
  }

  const productMatch = normalized.match(/^\/product\/([^/]+)$/);
  if (productMatch) {
    return getProductSeo(productMatch[1]) ?? getNotFoundSeo(normalized);
  }

  const categoryMatch = normalized.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) {
    return getCategorySeo(categoryMatch[1]) ?? getNotFoundSeo(normalized);
  }

  return getNotFoundSeo(normalized);
}
