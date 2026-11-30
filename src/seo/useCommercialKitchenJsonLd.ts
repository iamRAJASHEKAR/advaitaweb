import { useEffect } from "react";
import { paths } from "../routes/paths";
import { siteUrl, siteMeta } from "./siteMeta";

const SCRIPT_ID = "cks-page-jsonld";

const pageUrl = `${siteUrl}${paths.commercialKitchenSolutions}`;

const faqs = [
  {
    question: "What commercial kitchen equipment does Advaita Hygiene Solutions supply?",
    answer:
      "Advaita Hygiene Solutions supplies stainless steel commercial kitchen equipment, kitchen utility products and accessories, and cutlery & tableware for hotels, hospitals, restaurants, corporate cafeterias and institutional kitchens. Product options are confirmed against your facility requirements at quotation stage.",
  },
  {
    question: "Do you supply SS304 commercial kitchen equipment?",
    answer:
      "Yes. We can source and supply SS304 stainless steel kitchen equipment such as work tables, preparation tables, sinks, storage racks and related fabrication products suitable for commercial kitchen environments, subject to availability and project specifications.",
  },
  {
    question: "Can you provide bulk kitchen equipment for hotels and hospitals?",
    answer:
      "Yes. We support bulk and institutional procurement for hotels, hospitals, corporate cafeterias, schools, industrial canteens and catering companies. Share your product list and quantities for a written quotation.",
  },
  {
    question: "Do you supply stainless steel cutlery and tableware?",
    answer:
      "Yes. Advaita Hygiene Solutions is a cutlery supplier in Bangalore and Bengaluru. Our range includes stainless steel plates, bowls, spoons, forks, tumblers, serving trays and buffet serving equipment for hotel and institutional dining use.",
  },
  {
    question: "Do you supply kitchen utility products in Bengaluru?",
    answer:
      "Yes. As a kitchen utility products supplier in Bengaluru, we supply food storage containers, GN pans, kitchen dustbins, serving trays, dish drying racks and related accessories for commercial kitchens.",
  },
  {
    question: "Can customers request quotations for customised kitchen equipment?",
    answer:
      "Yes. Customers can request quotations for standard and project-specific kitchen equipment requirements. Share dimensions, material preferences, quantities and delivery location so we can coordinate suitable product options.",
  },
] as const;

const categoryItems = [
  {
    name: "Kitchen Equipment Supplier",
    description:
      "Commercial kitchen equipment for Bangalore / Bengaluru and pan-India wholesale — SS304 work tables, preparation tables, sinks, storage racks, wall shelves, cabinets, dishwashing tables and kitchen trolleys.",
    url: `${pageUrl}#ss-equipment`,
  },
  {
    name: "Kitchen Utility Products Supplier",
    description:
      "Kitchen utility products for Bangalore / Bengaluru commercial kitchens — food storage containers, stainless steel GN pans, kitchen dustbins, serving trays, dish drying racks and utility trolleys.",
    url: `${pageUrl}#utility`,
  },
  {
    name: "Cutlery Supplier",
    description:
      "Cutlery and tableware for Bangalore / Bengaluru hotels and canteens — stainless steel plates, bowls, spoons, forks, tumblers, buffet serving equipment and hotel tableware.",
    url: `${pageUrl}#cutlery`,
  },
] as const;

export const commercialKitchenFaqs = faqs;

export function useCommercialKitchenJsonLd() {
  useEffect(() => {
    const payload = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "Commercial Kitchen Equipment & Cutlery Supplier | Advaita Hygiene Solutions",
          description:
            "Kitchen equipment & cutlery for Bangalore / Bengaluru hotels and canteens, plus pan-India wholesale. SS tables, sinks, utilities and tableware. Get a quote.",
          isPartOf: { "@id": `${siteUrl}/#website` },
          about: { "@id": `${siteUrl}/#organization` },
          inLanguage: "en-IN",
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${siteUrl}/images/commercial-kitchen/ss-kitchen-equipment.jpg`,
          },
        },
        {
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          name: "Commercial Kitchen Equipment, Utility & Cutlery Supply",
          serviceType:
            "Kitchen equipment supplier, kitchen utility products supplier, cutlery supplier in Bangalore and Bengaluru",
          provider: { "@id": `${siteUrl}/#organization` },
          areaServed: ["Bangalore", "Bengaluru", "Karnataka", "India"],
          description:
            "B2B kitchen equipment supplier in Bangalore and cutlery supplier in Bengaluru — stainless steel equipment, kitchen utility products and tableware for hotels, hospitals, restaurants and institutional kitchens.",
          url: pageUrl,
        },
        {
          "@type": "ItemList",
          "@id": `${pageUrl}#categories`,
          name: "Commercial kitchen product categories",
          numberOfItems: categoryItems.length,
          itemListElement: categoryItems.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: item.url,
            description: item.description,
          })),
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
              name: "Products",
              item: `${siteUrl}${paths.products}`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Commercial Kitchen Solutions",
              item: pageUrl,
            },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
        {
          "@type": "Organization",
          "@id": `${siteUrl}/#organization`,
          name: siteMeta.legalName,
          url: siteUrl,
        },
      ],
    };

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(payload);

    // Remove legacy FAQ-only script if present from older builds
    document.getElementById("cks-faq-jsonld")?.remove();

    return () => {
      document.getElementById(SCRIPT_ID)?.remove();
    };
  }, []);
}
