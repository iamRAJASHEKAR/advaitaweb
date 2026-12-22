import { useEffect } from "react";
import { outdoorLandingContent } from "../comms/outdoorLandingContent";
import { paths, productUrl } from "../routes/paths";
import { siteUrl } from "./siteMeta";

const SCRIPT_ID = "outdoor-landing-jsonld";

export function useOutdoorLandingJsonLd() {
  useEffect(() => {
    const pageUrl = `${siteUrl}${outdoorLandingContent.path}`;
    const payload = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: outdoorLandingContent.title,
          description: outdoorLandingContent.description,
          isPartOf: { "@id": `${siteUrl}/#website` },
          about: { "@id": `${siteUrl}/#organization` },
          inLanguage: "en-IN",
        },
        {
          "@type": "ItemList",
          "@id": `${pageUrl}#products`,
          itemListElement: outdoorLandingContent.productIds.map((id, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${siteUrl}${productUrl(id)}`,
          })),
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}${paths.products}` },
            { "@type": "ListItem", position: 3, name: outdoorLandingContent.h1, item: pageUrl },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: outdoorLandingContent.faqs.map((faq) => ({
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
  }, []);
}
