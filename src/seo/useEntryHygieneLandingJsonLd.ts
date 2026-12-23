import { useEffect } from "react";
import type { EntryHygieneLandingPage } from "../comms/entryHygieneLandingPages";
import type { Product } from "../comms/types";
import { paths } from "../routes/paths";
import { buildProductJsonLd, hasCatalogueImage } from "./productJsonLd";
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
      .filter((product) => product.price !== undefined && hasCatalogueImage(product))
      .map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: buildProductJsonLd(product, "PVC Curtains, Air Curtains and Entry Hygiene"),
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
