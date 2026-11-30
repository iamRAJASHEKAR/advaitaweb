import { useEffect } from "react";
import { getKitchenLandingPage } from "../comms/kitchenLandingPages";
import { paths } from "../routes/paths";
import { siteUrl } from "./siteMeta";

const SCRIPT_ID = "ksl-page-jsonld";

export function useKitchenLandingJsonLd(pageId: string) {
  useEffect(() => {
    const page = getKitchenLandingPage(pageId);
    const existing = document.getElementById(SCRIPT_ID);
    if (existing) existing.remove();

    if (!page) return;

    const pageUrl = `${siteUrl}${page.path}`;
    const hubUrl = `${siteUrl}${paths.commercialKitchenSolutions}`;

    const payload = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: page.title,
          description: page.description,
          isPartOf: { "@id": `${siteUrl}/#website` },
          about: { "@id": `${siteUrl}/#organization` },
          inLanguage: "en-IN",
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${siteUrl}${page.ogImage}`,
          },
        },
        {
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          name: page.primaryKeyword,
          serviceType: page.primaryKeyword,
          provider: { "@id": `${siteUrl}/#organization` },
          areaServed: ["Bangalore", "Bengaluru", "Karnataka", "India"],
          description: page.description,
          url: pageUrl,
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${siteUrl}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Commercial Kitchen Solutions",
              item: hubUrl,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: page.navLabel,
              item: pageUrl,
            },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = SCRIPT_ID;
    script.text = JSON.stringify(payload);
    document.head.appendChild(script);

    return () => {
      document.getElementById(SCRIPT_ID)?.remove();
    };
  }, [pageId]);
}
