/** Canonical public URLs (Google Ads / search audit). */
export const paths = {
  home: "/",
  about: "/about",
  contact: "/contact",
  products: "/products",
  catalogue: "/catalogue",
  privacyPolicy: "/privacy-policy",
  termsAndConditions: "/terms-and-conditions",
  comingSoon: "/coming-soon",
  bioMedicalWasteBin: "/bio-medical-waste-bin.html",
  outdoorSegregationBins: "/outdoor-waste-segregation-bins.html",
  /** Existing Google ranking page — do not rename or change this path. */
  bioMedicalWasteSolutions: "/bio-medical-waste-solutions.html",
  biomedicalWasteBinTrolleyManufacturerBengaluru:
    "/biomedical-waste-bin-trolley-manufacturer-bengaluru",
  biomedicalWasteManagementBinsKarnataka:
    "/biomedical-waste-management-bins-karnataka",
  bioMedicalWasteBinsManufacturerIndia:
    "/bio-medical-waste-bins-manufacturer-india",
  bioMedicalWasteSegregationTrolleyIndia:
    "/bio-medical-waste-segregation-trolley-india",
  ss304BiomedicalWasteTrolley: "/ss-304-biomedical-waste-trolley",
  footOperatedHdpeBiomedicalWasteBin:
    "/foot-operated-hdpe-biomedical-waste-bin",
  cpcbKspcbNabhBiomedicalWasteBins: "/cpcb-kspcb-nabh-biomedical-waste-bins",
  commercialKitchenSolutions: "/commercial-kitchen-solutions.html",
  commercialKitchenEquipmentBengaluru:
    "/commercial-kitchen-equipment-supplier-bengaluru.html",
  stainlessSteelKitchenEquipmentBengaluru:
    "/stainless-steel-kitchen-equipment-bengaluru.html",
  customCommercialKitchenEquipment: "/custom-commercial-kitchen-equipment.html",
  hotelKitchenEquipmentBengaluru: "/hotel-kitchen-equipment-bengaluru.html",
  stainlessSteelCutlerySupplierBengaluru:
    "/stainless-steel-cutlery-supplier-bengaluru.html",
  hotelGlasswareSupplierBengaluru: "/hotel-glassware-supplier-bengaluru.html",
  commercialKitchenUtilityEquipment: "/commercial-kitchen-utility-equipment.html",
  commercialDishwasherSupplierBengaluru:
    "/commercial-dishwasher-supplier-bengaluru.html",
  spoonSterilizerSupplierBengaluru: "/spoon-sterilizer-supplier-bengaluru.html",
  commercialKitchenUtensilsSupplier: "/commercial-kitchen-utensils-supplier.html",
  airCurtain: "/air-curtain.html",
  pvcStripCurtain: "/pvc-strip-curtain.html",
  flyKiller: "/fly-killer.html",
} as const;

/** Nav labels for Commercial Kitchen & Food Service dropdown */
export const kitchenNavLinks = [
  {
    path: paths.commercialKitchenEquipmentBengaluru,
    label: "Commercial Kitchen Equipment",
  },
  {
    path: paths.stainlessSteelKitchenEquipmentBengaluru,
    label: "Stainless Steel Kitchen Equipment",
  },
  {
    path: paths.customCommercialKitchenEquipment,
    label: "Custom Kitchen Equipment",
  },
  {
    path: paths.hotelKitchenEquipmentBengaluru,
    label: "Hotel Kitchen Equipment",
  },
  {
    path: paths.stainlessSteelCutlerySupplierBengaluru,
    label: "Cutlery & Tableware",
  },
  { path: paths.hotelGlasswareSupplierBengaluru, label: "Glassware" },
  {
    path: paths.commercialKitchenUtilityEquipment,
    label: "Kitchen Utility Equipment",
  },
  {
    path: paths.commercialDishwasherSupplierBengaluru,
    label: "Commercial Dishwashers",
  },
  {
    path: paths.spoonSterilizerSupplierBengaluru,
    label: "Spoon Sterilizers",
  },
  {
    path: paths.commercialKitchenUtensilsSupplier,
    label: "Kitchen Utensils",
  },
] as const;

/**
 * Product / category URL policy
 * -----------------------------
 * Canonical product URL: productUrl(id) → `/product/:id`
 *   (or a dedicated path like `/bio-medical-waste-bin.html` when listed below)
 *
 * Use productUrl for: header search, /products cards, related products,
 * share links, sitemap, and any “open this product” navigation.
 *
 * Category UI-only URL: categoryProductUrl(categoryId, productId)
 *   → `/category/:id?product=…` (or dedicated category path + ?product=)
 *
 * Use categoryProductUrl only inside CategoryPage master-detail / mobile sheet
 * to remember which product is selected. That query string is not the
 * canonical product address and should not be treated as an index target.
 */

const dedicatedProductPages: Record<string, string> = {
  "bio-medical-waste-bin": paths.bioMedicalWasteBin,
};

const dedicatedCategoryPages: Record<string, string> = {
  "bio-medical-waste-solutions": paths.bioMedicalWasteSolutions,
  "commercial-kitchen-solutions": paths.commercialKitchenSolutions,
};

export function productPath(productId: string): string {
  return `/product/${productId}`;
}

export function categoryPath(categoryId: string): string {
  return `/category/${categoryId}`;
}

/** Canonical public URL for a product (SEO / share / global navigation). */
export function productUrl(productId: string): string {
  return dedicatedProductPages[productId] ?? productPath(productId);
}

export function categoryUrl(categoryId: string): string {
  return dedicatedCategoryPages[categoryId] ?? categoryPath(categoryId);
}

/**
 * Category master-detail UI state only — not the canonical product URL.
 * Prefer productUrl() when linking to a product from outside CategoryPage.
 */
export function categoryProductUrl(categoryId: string, productId: string): string {
  return `${categoryUrl(categoryId)}?product=${encodeURIComponent(productId)}`;
}
