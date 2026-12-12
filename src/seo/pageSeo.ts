import { catalogData } from "../comms/comms";
import { strings } from "../comms/strings";
import { bioMedicalSeoRoutes } from "../comms/seoRoutesData";
import { categoryUrl, paths, productUrl } from "../routes/paths";
import { siteMeta } from "./siteMeta";

export type RouteSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
};

const legalName = strings.company.legalName;

export function getProductSeo(productId: string): RouteSeo | null {
  const product = catalogData.products.find((p) => p.id === productId);
  if (!product) {
    return null;
  }

  const canonicalPath = productUrl(productId);
  const description =
    product.description.length > 155
      ? `${product.description.slice(0, 152)}…`
      : product.description;

  return {
    title: `${product.name} | ${legalName}`,
    description: `${description} Wholesale pricing from Bengaluru. Call ${strings.header.phoneDisplay}.`,
    path: canonicalPath,
  };
}

export function getCategorySeo(categoryId: string): RouteSeo | null {
  const category = catalogData.categories.find((c) => c.id === categoryId);
  if (!category) {
    return null;
  }

  return {
    title: `${category.name} | ${legalName}`,
    description: `${category.tagline} ${category.lead}. Wholesale supply across Bengaluru and India.`,
    path: categoryUrl(categoryId),
  };
}

export const routeSeo: Record<string, RouteSeo> = {
  [paths.home]: {
    title: siteMeta.title,
    description: siteMeta.description,
    path: paths.home,
  },
  [paths.privacyPolicy]: {
    title: `Privacy Policy | ${legalName}`,
    description:
      "How Advaita Hygiene Solutions collects, uses, stores, and protects business data: cookies, consent, retention, your rights, and privacy contact details.",
    path: paths.privacyPolicy,
  },
  [paths.termsAndConditions]: {
    title: `Terms and Conditions | ${legalName}`,
    description:
      "B2B terms for wholesale orders: quotations, payment, delivery, cancellation, warranty, liability, returns, and jurisdiction for Advaita Hygiene Solutions.",
    path: paths.termsAndConditions,
  },
  [paths.about]: {
    title: `About Us | ${legalName}`,
    description:
      "IndiaMART-style company profile: incorporation 7 Feb 2026, CEO P Rajashekar Reddy, directors, GSTIN, B2B wholesale model, warehouse dispatch, products, payment and shipment modes.",
    path: paths.about,
  },
  [paths.contact]: {
    title: `Reach us | ${legalName}`,
    description:
      "Contact Advaita Hygiene Solutions for wholesale enquiries, bulk pricing, product availability, and business support in Bengaluru and across India.",
    path: paths.contact,
  },
  [paths.products]: {
    title: `Wholesale Hygiene Products Catalogue | ${legalName}`,
    description: strings.productsPage.metaDescription,
    path: paths.products,
  },
  [paths.bioMedicalWasteBin]: {
    title: `Bio Medical Waste Bin | ${legalName}`,
    description:
      "Wholesale bio medical waste bins for hospitals, clinics, and labs. Foot-pedal, color-coded, BMW Rules compliant. Yellow, red, and blue lids. Bengaluru dispatch.",
    path: paths.bioMedicalWasteBin,
  },
  [paths.bioMedicalWasteSolutions]: {
    title: `Bio Medical Waste Solutions | ${legalName}`,
    description:
      "Bio medical waste solutions — color-coded waste bins, foot-pedal biohazard containers, and hospital-grade disposal units. Wholesale pricing from Bengaluru.",
    path: paths.bioMedicalWasteSolutions,
  },
  ...Object.fromEntries(
    bioMedicalSeoRoutes.map((route) => [
      route.path,
      {
        title: route.title,
        description: route.description,
        path: route.path,
        keywords: route.keywords,
      } satisfies RouteSeo,
    ]),
  ),
  [paths.commercialKitchenSolutions]: {
    title: "Commercial Kitchen Equipment & Cutlery Supplier | Advaita Hygiene Solutions",
    description:
      "Kitchen equipment & cutlery for Bangalore / Bengaluru hotels and canteens, plus pan-India wholesale. SS tables, sinks, utilities and tableware. Get a quote.",
    path: paths.commercialKitchenSolutions,
  },
  [paths.commercialKitchenEquipmentBengaluru]: {
    title:
      "Commercial Kitchen Equipment Supplier Bengaluru | SS Work Tables, Sinks & Racks | Advaita Hygiene Solutions",
    description:
      "Commercial kitchen equipment supplier in Bangalore / Bengaluru — stainless steel work tables, sinks, racks, trolleys and cabinets for hotels, restaurants and institutions. Wholesale B2B quotes; pan-India dispatch on confirmed orders.",
    path: paths.commercialKitchenEquipmentBengaluru,
  },
  [paths.stainlessSteelKitchenEquipmentBengaluru]: {
    title:
      "Stainless Steel Kitchen Equipment Supplier Bengaluru | SS304 Tables, Sinks & Racks | Advaita Hygiene Solutions",
    description:
      "Stainless steel kitchen equipment supplier in Bangalore / Bengaluru — SS304-focused work tables, sinks, racks, trolleys and custom pieces for commercial kitchens. Wholesale B2B quotes for hotels, restaurants and institutions; pan-India dispatch.",
    path: paths.stainlessSteelKitchenEquipmentBengaluru,
  },
  [paths.customCommercialKitchenEquipment]: {
    title:
      "Custom Commercial Kitchen Equipment Bengaluru | Custom SS Tables, Sinks & Workstations | Advaita Hygiene Solutions",
    description:
      "Custom commercial kitchen equipment in Bangalore / Bengaluru and pan-India — custom stainless work tables, sinks, workstations and cabinets coordinated against your drawings. B2B quotes for hotels, restaurants and institutions.",
    path: paths.customCommercialKitchenEquipment,
  },
  [paths.hotelKitchenEquipmentBengaluru]: {
    title:
      "Hotel Kitchen Equipment Supplier Bengaluru | Stainless Equipment, Utensils & Accessories | Advaita Hygiene Solutions",
    description:
      "Hotel kitchen equipment supplier in Bangalore / Bengaluru — stainless equipment, kitchen utensils, GN pans and accessories for hotels, resorts and banquet kitchens. Wholesale B2B quotes; pan-India dispatch on confirmed orders.",
    path: paths.hotelKitchenEquipmentBengaluru,
  },
  [paths.stainlessSteelCutlerySupplierBengaluru]: {
    title:
      "Stainless Steel Cutlery Supplier Bengaluru | Hotel Spoons, Forks & Knives | Advaita Hygiene Solutions",
    description:
      "Stainless steel cutlery supplier in Bangalore / Bengaluru — bulk spoons, forks, knives and hotel tableware for hotels, restaurants and institutions. Wholesale B2B quotes; pan-India dispatch on confirmed orders.",
    path: paths.stainlessSteelCutlerySupplierBengaluru,
  },
  [paths.hotelGlasswareSupplierBengaluru]: {
    title:
      "Hotel Glassware Supplier Bengaluru | Restaurant Tumblers & Drinking Glasses | Advaita Hygiene Solutions",
    description:
      "Hotel glassware supplier in Bangalore / Bengaluru for wholesale tumblers, drinking glasses, juice glasses, serving glassware and stainless tumblers. Bulk quotes for hotels, restaurants and institutions; pan-India dispatch on confirmed orders.",
    path: paths.hotelGlasswareSupplierBengaluru,
  },
  [paths.commercialKitchenUtilityEquipment]: {
    title:
      "Commercial Kitchen Utility Equipment Supplier Bengaluru | GN Pans, Containers, Trays & Bins | Advaita Hygiene Solutions",
    description:
      "Commercial kitchen utility equipment supplier in Bangalore / Bengaluru — food containers, GN pans, trays, bins and trolleys for hotels, restaurants and institutions. Wholesale B2B quotes; pan-India dispatch on confirmed orders.",
    path: paths.commercialKitchenUtilityEquipment,
  },
  [paths.commercialDishwasherSupplierBengaluru]: {
    title:
      "Commercial Dishwasher Supplier Bengaluru | Hotel & Restaurant Dishwashing Equipment | Advaita Hygiene Solutions",
    description:
      "Commercial dishwasher supplier in Bangalore / Bengaluru — dishwashing machine and glass washer enquiries for hotels, restaurants and institutions, plus dishwashing tables and wash-area support. Specs confirmed at quotation; pan-India options.",
    path: paths.commercialDishwasherSupplierBengaluru,
  },
  [paths.spoonSterilizerSupplierBengaluru]: {
    title:
      "Spoon Sterilizer Supplier Bengaluru | Commercial Cutlery Sterilizer for Hotels & Restaurants | Advaita Hygiene Solutions",
    description:
      "Spoon sterilizer supplier in Bangalore / Bengaluru — commercial spoon and cutlery sterilizer enquiries for hotels, restaurants, hospitals and canteens, with stainless cutlery supply. Units confirmed at quotation; pan-India options.",
    path: paths.spoonSterilizerSupplierBengaluru,
  },
  [paths.commercialKitchenUtensilsSupplier]: {
    title:
      "Commercial Kitchen Utensils Supplier Bengaluru | Ladles, GN Pans & Serving Tools | Advaita Hygiene Solutions",
    description:
      "Commercial kitchen utensils supplier in Bangalore / Bengaluru — stainless ladles, GN pans, containers, serving utensils and kitchen accessories for hotels, restaurants and caterers. Wholesale B2B quotes; pan-India dispatch on confirmed orders.",
    path: paths.commercialKitchenUtensilsSupplier,
  },
};

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = pathname.replace(/\/$/, "") || paths.home;

  if (routeSeo[normalized]) {
    return routeSeo[normalized];
  }

  const productMatch = normalized.match(/^\/product\/([^/]+)$/);
  if (productMatch) {
    return (
      getProductSeo(productMatch[1]) ?? {
        title: siteMeta.title,
        description: siteMeta.description,
        path: normalized,
      }
    );
  }

  const categoryMatch = normalized.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) {
    return (
      getCategorySeo(categoryMatch[1]) ?? {
        title: siteMeta.title,
        description: siteMeta.description,
        path: normalized,
      }
    );
  }

  return {
    title: siteMeta.title,
    description: siteMeta.description,
    path: normalized,
  };
}
