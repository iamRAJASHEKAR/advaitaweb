import { useEffect } from "react";
import type { EntryHygieneLandingPage } from "../comms/entryHygieneLandingPages";
import { strings } from "../comms/strings";
import type { Product } from "../comms/types";
import { paths, productUrl } from "../routes/paths";
import { siteUrl } from "./siteMeta";

const SCRIPT_ID = "entry-hygiene-landing-jsonld";

export function useEntryHygieneLandingJsonLd(
  page: EntryHygieneLandingPage,
  products: readonly Product[],
) {
  useEffect(() => {
    const pageUrl = `${siteUrl}${page.path}`;

    // Google rejects Product offers without price/image; list only priced items shown on the page.
    const productItems = products
      .filter((product) => product.price !== undefined && product.images.length > 0)
      .map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          "@id": `${siteUrl}${productUrl(product.id)}#product`,
          name: product.name,
          description: product.description,
          sku: product.id,
          image: product.images.map((src) => new URL(src, siteUrl).href),
          brand: { "@type": "Brand", name: strings.brand.name },
          category: "PVC Curtains, Air Curtains and Entry Hygiene",
          url: `${siteUrl}${productUrl(product.id)}`,
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}${productUrl(product.id)}`,
            seller: { "@id": `${siteUrl}/#organization` },
          },
        },
      }));

    const payload = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: page.title,
          description: page.description,
          isPartOf: { "@id": `${siteUrl}/#website` },
          about: { "@id": `${siteUrl}/#organization` },
          inLanguage: "en-IN",
        },
        {
          "@type": "ItemList",
          "@id": `${pageUrl}#products`,
          name: page.productsTitle,
          numberOfItems: productItems.length,
          itemListElement: productItems,
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}${paths.products}` },
            { "@type": "ListItem", position: 3, name: page.h1, item: pageUrl },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    };

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.type = "application/ld+json";
    script.text = JSON.stringify(payload);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [page, products]);
}
