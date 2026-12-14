import { useEffect } from "react";
import type { BioMedicalSeoRoute } from "../comms/seoRoutesData";
import { paths } from "../routes/paths";
import { siteMeta, siteUrl } from "./siteMeta";
import { strings } from "../comms/strings";

const SCRIPT_ID = "bmw-seo-page-jsonld";

export function useBioMedicalSeoJsonLd(route: BioMedicalSeoRoute | null) {
  useEffect(() => {
    const existing = document.getElementById(SCRIPT_ID);
    if (existing) existing.remove();

    if (!route) return;

    const pageUrl = `${siteUrl}${route.path}`;
    const rankingUrl = `${siteUrl}${paths.bioMedicalWasteSolutions}`;

    const payload = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: route.title,
          description: route.description,
          isPartOf: { "@id": `${siteUrl}/#website` },
          about: { "@id": `${siteUrl}/#organization` },
          inLanguage: "en-IN",
        },
        {
          "@type": "Product",
          "@id": `${pageUrl}#product`,
          name: route.primaryKeyword,
          description: route.description,
          brand: {
            "@type": "Brand",
            name: strings.brand.name,
          },
          category: "Bio Medical Waste Bins & Trolleys",
          url: pageUrl,
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            priceCurrency: "INR",
            url: pageUrl,
            seller: { "@id": `${siteUrl}/#organization` },
          },
        },
        {
          "@type": "LocalBusiness",
          "@id": `${pageUrl}#localbusiness`,
          name: siteMeta.legalName,
          alternateName: strings.brand.name,
          url: siteUrl,
          telephone: strings.header.phone,
          email: strings.header.mail,
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "92-A, ITI HBCS Layout, Chandra Layout Extension II Stage, Chandra Layout, Bengaluru, Karnataka 560039",
            addressLocality: "Bengaluru",
            postalCode: "560039",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          areaServed: route.areaServed,
          parentOrganization: { "@id": `${siteUrl}/#organization` },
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
              name: "Bio Medical Waste Solutions",
              item: rankingUrl,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: route.navLabel,
              item: pageUrl,
            },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: route.faqs.map((faq) => ({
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
    script.id = SCRIPT_ID;
    script.type = "application/ld+json";
    script.text = JSON.stringify(payload);
    document.head.appendChild(script);

    return () => {
      document.getElementById(SCRIPT_ID)?.remove();
    };
  }, [route]);
}
