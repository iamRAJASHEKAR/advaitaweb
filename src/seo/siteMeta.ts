import { socialLinks, strings } from "../comms/strings";

export const siteUrl = "https://advaitahygiene.com";

/** Default share / entity image when a route has no dedicated OG asset. */
export const defaultOgImageUrl = `${siteUrl}/logo.png`;

/** Official profiles for schema.org sameAs (keep in sync with `socialLinks`). */
export const organizationSameAs = Object.values(socialLinks);

const postalAddress = {
  "@type": "PostalAddress" as const,
  streetAddress:
    "92-A, ITI HBCS Layout, Chandra Layout Extension II Stage, Chandra Layout, Bengaluru, Karnataka 560039",
  addressLocality: "Bengaluru",
  postalCode: "560039",
  addressRegion: "Karnataka",
  addressCountry: "IN",
};

const geo = {
  "@type": "GeoCoordinates" as const,
  latitude: strings.header.mapLat,
  longitude: strings.header.mapLng,
};

const openingHoursSpecification = {
  "@type": "OpeningHoursSpecification" as const,
  dayOfWeek: [...strings.contactPage.businessHoursSchema.days],
  opens: strings.contactPage.businessHoursSchema.opens,
  closes: strings.contactPage.businessHoursSchema.closes,
};

export const siteMeta = {
  siteName: strings.brand.name,
  legalName: strings.company.legalName,
  title: `${strings.company.legalName} | Wholesale Hygiene, Kitchen & Housekeeping`,
  description:
    "Leading wholesaler, trader, dealer and supplier of hygiene products, cutlery and kitchen equipment, and housekeeping materials from Bengaluru, India. Call +91 90360 56006.",
  keywords:
    "Advaita Hygiene Solutions Private Limited, wholesale hygiene Bengaluru, hygiene products supplier, cutlery and kitchen equipment, housekeeping materials, washroom supplies, waste management, cleaning chemicals, PVC strip curtain Bangalore, air curtain supplier Bengaluru, electric fly killer, shoe cover dispenser, GST 29ABECA8426C1ZQ",
};

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: strings.company.legalName,
        alternateName: strings.brand.name,
        legalName: strings.company.legalName,
        taxID: strings.company.gstNumber,
        identifier: {
          "@type": "PropertyValue",
          name: "CIN",
          value: strings.company.cinNumber,
        },
        url: siteUrl,
        logo: defaultOgImageUrl,
        image: defaultOgImageUrl,
        sameAs: organizationSameAs,
        email: strings.header.mail,
        telephone: strings.header.phone,
        address: postalAddress,
        areaServed: ["Bengaluru", "Karnataka", "India"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: strings.company.legalName,
        alternateName: strings.brand.name,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#localbusiness`,
        name: strings.company.legalName,
        alternateName: strings.brand.name,
        description: strings.businessOverview.intro,
        url: siteUrl,
        logo: defaultOgImageUrl,
        image: defaultOgImageUrl,
        sameAs: organizationSameAs,
        telephone: strings.header.phone,
        email: strings.header.mail,
        taxID: strings.company.gstNumber,
        identifier: {
          "@type": "PropertyValue",
          name: "CIN",
          value: strings.company.cinNumber,
        },
        address: postalAddress,
        geo,
        hasMap: strings.header.mapsUrl,
        openingHoursSpecification,
        areaServed: ["Bengaluru", "Karnataka", "India"],
        parentOrganization: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
}
