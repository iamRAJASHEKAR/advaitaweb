import { useEffect } from "react";
import type { BioMedicalSeoRoute } from "../comms/seoRoutesData";
import { getBioMedicalLandingProducts } from "../comms/bioMedicalLandingContent";
import { paths, productUrl } from "../routes/paths";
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

    // Google rejects Product offers without price/image; list only priced catalogue items shown on the page.
    const productItems = getBioMedicalLandingProducts()
      .filter((product) => product.price !== undefined)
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
          brand: {
            "@type": "Brand",
            name: strings.brand.name,
          },
          category: "Bio Medical Waste Bins & Trolleys",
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
          "@type": "ItemList",
          "@id": `${pageUrl}#products`,
          name: route.primaryKeyword,
          numberOfItems: productItems.length,
          itemListElement: productItems,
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
