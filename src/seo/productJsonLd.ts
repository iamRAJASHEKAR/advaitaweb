import type { Product } from "../comms/types";
import { strings } from "../comms/strings";
import { productUrl } from "../routes/paths";
import { siteUrl } from "./siteMeta";

/** UN/CEFACT unit codes for per-unit pricing (FTK = square foot). */
const unitCodes: Record<string, string> = {
  sft: "FTK",
  "sq ft": "FTK",
  "sq. ft": "FTK",
  "sqft": "FTK",
};

function unitCodeFor(priceUnit: string | undefined): string | undefined {
  if (!priceUnit) return undefined;
  const key = priceUnit.replace(/^\s*\/\s*/, "").trim().toLowerCase();
  return unitCodes[key];
}

/** True when the product has its own catalogue photo rather than the homepage fallback. */
export function hasCatalogueImage(product: Pick<Product, "imagename" | "images">): boolean {
  return Boolean(product.imagename && product.images.length > 0);
}

export function productImageUrls(product: Pick<Product, "images">): string[] {
  return product.images.map((src) => new URL(src, siteUrl).href);
}

export function buildOfferJsonLd(product: Product) {
  const url = `${siteUrl}${productUrl(product.id)}`;
  const unitCode = unitCodeFor(product.priceUnit);

  return {
    "@type": "Offer",
    price: product.price,
    priceCurrency: "INR",
    ...(unitCode
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: product.price,
            priceCurrency: "INR",
            referenceQuantity: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode,
            },
          },
        }
      : {}),
    availability: "https://schema.org/InStock",
    url,
    seller: { "@id": `${siteUrl}/#organization` },
  };
}

/** Product node with image and offer. Only call for products with a price and a catalogue photo. */
export function buildProductJsonLd(product: Product, categoryName?: string) {
  const url = `${siteUrl}${productUrl(product.id)}`;
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    description: product.description,
    sku: product.id,
    image: productImageUrls(product),
    brand: { "@type": "Brand", name: strings.brand.name },
    ...(categoryName ? { category: categoryName } : {}),
    url,
    offers: buildOfferJsonLd(product),
  };
}

export function injectJsonLd(id: string, payload: unknown): () => void {
  document.getElementById(id)?.remove();
  const script = document.createElement("script");
  script.id = id;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(payload);
  document.head.appendChild(script);
  return () => {
    document.getElementById(id)?.remove();
  };
}
