import { socialLinks, strings } from "../comms/strings";
import { categoryUrl, paths } from "../routes/paths";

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
    "Advaita Hygiene Solutions Private Limited, wholesale hygiene Bengaluru, hygiene products supplier Bangalore, hygiene products trader Bengaluru, cutlery and kitchen equipment, housekeeping materials, washroom supplies, waste management, cleaning chemicals, PVC strip curtain Bangalore, air curtain supplier Bengaluru, insect killer machine Bangalore, shoe cover dispenser, GST 29ABECA8426C1ZQ",
};

const localBusinessDescription =
  "Wholesale supplier in Bengaluru of PVC strip curtains, polar freezer curtains, air curtains, electric fly killers, UV fly catchers, bio medical waste bins & SS trolleys, commercial kitchen equipment & cutlery, outdoor segregation dustbins, sanitary napkin vending machines & incinerators, washroom dispensers, stainless steel dustbins, and cleaning chemicals.";

const offerCatalogLines: { name: string; path: string; items: { name: string; path: string }[] }[] = [
  {
    name: "PVC Curtains, Air Curtains & Entry Hygiene",
    path: categoryUrl("pvc-curtains"),
    items: [
      { name: "PVC Strip Curtains & Polar Freezer Curtains", path: paths.pvcStripCurtain },
      { name: "Commercial Air Curtains (2 ft, 3 ft, 5 ft, 6 ft)", path: paths.airCurtain },
      { name: "Electric Fly Killers & UV Glue Pad Fly Catchers", path: paths.flyKiller },
    ],
  },
  {
    name: "Bio Medical Waste Solutions",
    path: paths.bioMedicalWasteSolutions,
    items: [
      { name: "Foot-Operated Color-Coded Bio Medical Waste Bins", path: paths.bioMedicalWasteBin },
      { name: "SS 304 Bio Medical Waste Segregation Trolleys & Sharps Containers", path: paths.bioMedicalWasteSolutions },
    ],
  },
  {
    name: "Commercial Kitchen Equipment & Cutlery",
    path: paths.commercialKitchenSolutions,
    items: [
      { name: "Stainless Steel Commercial Kitchen Equipment & Dishwashers", path: paths.commercialKitchenSolutions },
      { name: "Hotel Cutlery, Glassware & Kitchen Utensils", path: paths.commercialKitchenSolutions },
    ],
  },
  {
    name: "Outdoor Waste Segregation Bins",
    path: paths.outdoorSegregationBins,
    items: [
      { name: "Stainless Steel & FRP 2-in-1 and 3-in-1 Outdoor Segregation Dustbins", path: paths.outdoorSegregationBins },
    ],
  },
  {
    name: "Feminine Hygiene Solutions",
    path: categoryUrl("feminine-hygiene"),
    items: [
      { name: "Sanitary Napkin Vending Machines, Disposal Bins, Incinerators & Organic Pads", path: categoryUrl("feminine-hygiene") },
    ],
  },
  {
    name: "Washroom Supply Systems",
    path: categoryUrl("washroom"),
    items: [
      { name: "Automatic Soap & Sanitizer Dispensers, Jet Hand Dryers & Tissue Dispensers", path: categoryUrl("washroom") },
    ],
  },
  {
    name: "Waste Management & Housekeeping",
    path: categoryUrl("waste"),
    items: [
      { name: "Stainless Steel Pedal, Swing & Perforated Dustbins and Wringer Trolleys", path: categoryUrl("waste") },
    ],
  },
  {
    name: "Cleaning & Housekeeping Chemicals",
    path: categoryUrl("chemicals"),
    items: [
      { name: "Hospital-Grade Disinfectants, Floor Cleaner Concentrates & Glass Cleaners", path: categoryUrl("chemicals") },
    ],
  },
];

const localOfferCatalog = {
  "@type": "OfferCatalog" as const,
  name: "Wholesale Hygiene, Entry Hygiene, Bio-Medical & Commercial Kitchen Supply",
  itemListElement: offerCatalogLines.map((line) => ({
    "@type": "OfferCatalog" as const,
    name: line.name,
    url: `${siteUrl}${line.path}`,
    itemListElement: line.items.map((item) => ({
      "@type": "Offer" as const,
      itemOffered: {
        "@type": "Service" as const,
        name: item.name,
        url: `${siteUrl}${item.path}`,
      },
    })),
  })),
};

const knowsAbout = [
  "PVC Strip Curtains",
  "Polar Freezer PVC Curtains",
  "Commercial Air Curtains",
  "Electric Fly Killers & UV Fly Catchers",
  "Bio Medical Waste Bins & SS Trolleys",
  "Commercial Kitchen Equipment & Stainless Steel Cutlery",
  "Outdoor Waste Segregation Dustbins",
  "Sanitary Napkin Vending Machines & Incinerators",
  "Washroom Hygiene Dispensers & Jet Hand Dryers",
  "Stainless Steel Dustbins & Housekeeping Trolleys",
  "Commercial Cleaning Chemicals & Disinfectants",
];

const areaServed = ["Bengaluru", "Bangalore", "Karnataka", "India"];

const CITY_PATTERN = /\b(Bengaluru|Bangalore)\b/gi;
const ROLE_PATTERN = /\b(supplier|trader)\b/gi;

function pushUnique(terms: string[], seen: Set<string>, value: string) {
  const key = value.toLowerCase();
  if (!seen.has(key)) {
    seen.add(key);
    terms.push(value);
  }
}

/**
 * Expands local SEO keywords:
 * - Bangalore ↔ Bengaluru spelling twins
 * - supplier ↔ trader role twins
 * - Banglore misspelling for each city keyword
 */
export function withCitySpellingVariants(keywords: string): string {
  const terms = keywords
    .split(",")
    .map((term) => term.trim())
    .filter(Boolean);
  const seen = new Set(terms.map((term) => term.toLowerCase()));

  for (const term of [...terms]) {
    if (/\bBangalore\b/i.test(term) && !/\bBengaluru\b/i.test(term)) {
      pushUnique(terms, seen, term.replace(/\bBangalore\b/gi, "Bengaluru"));
    }
    if (/\bBengaluru\b/i.test(term) && !/\bBangalore\b/i.test(term)) {
      pushUnique(terms, seen, term.replace(/\bBengaluru\b/gi, "Bangalore"));
    }
  }

  for (const term of [...terms]) {
    if (/\bsupplier\b/i.test(term)) {
      pushUnique(terms, seen, term.replace(ROLE_PATTERN, "trader"));
    }
    if (/\btrader\b/i.test(term)) {
      pushUnique(terms, seen, term.replace(ROLE_PATTERN, "supplier"));
    }
  }

  for (const term of [...terms]) {
    const variant = term.replace(CITY_PATTERN, "Banglore");
    if (variant !== term) {
      pushUnique(terms, seen, variant);
    }
  }

  return terms.join(", ");
}

export function productKeywords(productName: string): string {
  const [first, second] = productName
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/,/g, "")
    .trim()
    .split(" / ");
  // "Polar / Freezer Grade PVC Curtain" shares its tail; "A Curtain / B Curtain" lists two names.
  const name = second && !first.includes(" ") ? second : first;
  return `${name}, ${name} Bangalore, ${name} Bengaluru, ${name} supplier Bangalore, ${name} supplier Bengaluru, ${name} trader Bangalore, ${name} trader Bengaluru`;
}

export const commercialKitchenKeywords =
  "cutlery supplier in Bangalore, cutlery trader in Bengaluru, hotel crockery suppliers in Bangalore, commercial kitchen equipment supplier in Bangalore, commercial kitchen equipment trader Bengaluru, kitchen equipment supplier Bengaluru, kitchen utility products supplier Bangalore, stainless steel cutlery Bangalore, SS304 kitchen work table, commercial kitchen sinks, hotel tableware supplier Bangalore, wholesale kitchen equipment Bengaluru";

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
        url: `${siteUrl}/`,
        logo: defaultOgImageUrl,
        image: defaultOgImageUrl,
        sameAs: organizationSameAs,
        email: strings.header.mail,
        telephone: strings.header.phone,
        address: postalAddress,
        areaServed,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: strings.company.legalName,
        alternateName: strings.brand.name,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#localbusiness`,
        name: strings.company.legalName,
        alternateName: strings.brand.name,
        description: localBusinessDescription,
        url: `${siteUrl}/`,
        logo: defaultOgImageUrl,
        image: defaultOgImageUrl,
        sameAs: organizationSameAs,
        telephone: strings.header.phone,
        email: strings.header.mail,
        priceRange: "₹₹",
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
        areaServed,
        knowsAbout,
        hasOfferCatalog: localOfferCatalog,
        parentOrganization: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
}
