import heroImage from "../assets/hygienehome.webp";
import housekeepingImage from "../assets/housekeeping.webp";
import cataloguePdf from "../assets/catalogue.pdf";
import catalogJson from "./catalog.json";
import type { CatalogJson } from "./catalogSchema";
import type { HeroSlide, Product } from "./types";
import { assets } from "../assets/assets";
import type { AssetName } from "../assets/assets";

const heroImages: Record<string, string> = {
  hero: heroImage,
  housekeeping: housekeepingImage,
};

/**
 * Production trusts `npm run validate-content` (prebuild).
 * Dev parses with Zod so bad catalog.json fails fast.
 * Vite eliminates the DEV branch (and Zod) from production bundles.
 */
const catalog: CatalogJson = import.meta.env.DEV
  ? (await import("./catalogSchema")).parseCatalogJson(catalogJson)
  : (catalogJson as CatalogJson);

export const catalogData = {
  heroSlides: catalog.heroSlides.map(
    (slide): HeroSlide => ({
      id: slide.id,
      image: heroImages[slide.imageKey] ?? heroImage,
      title: slide.title,
      subtitle: slide.subtitle,
    }),
  ),
  trustMetrics: catalog.trustMetrics,
  differentiators: catalog.differentiators,
  industries: catalog.industries,
  processSteps: catalog.processSteps,
  categories: catalog.categories,
  products: catalog.products.map((product): Product => {
    const imagename = product.imagename as AssetName | undefined;
    const thumbname = product.thumbname as AssetName | undefined;
    return {
      ...product,
      imagename,
      thumbname,
      images: imagename ? assets[imagename] : [heroImage],
      thumb: thumbname ? assets[thumbname][0] : undefined,
    };
  }),
};

export const catalogUrl = cataloguePdf;
