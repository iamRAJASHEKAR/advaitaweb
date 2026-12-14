import { catalogData } from "./comms";
import type { Product } from "./types";

/** Shared BMW catalogue order: Four-bin trolley first, then remaining items. */
const BMW_PRODUCT_ORDER = [
  "bmw-four-bin-trolley",
  "bmw-three-bin-trolley",
  "bio-medical-waste-bin",
  "bmw-sharps-container",
] as const;

export function getBioMedicalLandingProducts(): Product[] {
  const byId = new Map(
    catalogData.products
      .filter((p) => p.categoryId === "bio-medical-waste-solutions")
      .map((p) => [p.id, p]),
  );

  const ordered: Product[] = [];
  for (const id of BMW_PRODUCT_ORDER) {
    const product = byId.get(id);
    if (product) ordered.push(product);
  }

  // Append any future BMW products not in the explicit order list.
  for (const product of byId.values()) {
    if (!BMW_PRODUCT_ORDER.includes(product.id as (typeof BMW_PRODUCT_ORDER)[number])) {
      ordered.push(product);
    }
  }

  return ordered;
}

export const bioMedicalLandingShared = {
  productsTitle: "Bio medical waste bins, trolleys & segregation systems",
  productsBody:
    "Our bio medical range covers colour-coded bio medical bins, bio medical waste trolleys and bio medical segregation SS container / multi-bin trolley systems for hospitals, clinics and labs. Specs below match our Bio Medical Waste Solutions catalogue — share quantities for a wholesale quotation.",
  industriesTitle: "Who buys bio medical waste solutions from us",
  industriesBody:
    "BMW bins and segregation trolleys are supplied to healthcare and institutional buyers that need colour-coded disposal aligned with BMW Rules practice.",
  industries: [
    "Hospitals & Nursing Homes",
    "Clinics & Diagnostic Centres",
    "Laboratories & Pathology",
    "Healthcare Chains",
    "Institutional Medical Facilities",
    "Hospital Procurement & Dealers",
  ],
  whyTitle: "Why Advaita Hygiene Solutions for bio medical waste systems?",
  whyItems: [
    {
      title: "Colour-coded BMW range",
      description:
        "Foot-operated bins, multi-bin trolleys and sharps containers for hospital segregation workflows.",
    },
    {
      title: "B2B wholesale supply",
      description:
        "Bulk quotations, GST invoicing and institutional procurement support from Bengaluru.",
    },
    {
      title: "Bengaluru & Bangalore coverage",
      description:
        "Local supply for Bengaluru / Bangalore buyers, with pan-India dispatch on confirmed orders.",
    },
    {
      title: "Tender & compliance enquiries",
      description:
        "BOQ-friendly quotes for colour-coded systems used in CPCB / KSPCB / NABH-aligned SOPs.",
    },
  ],
  enquiryTitle: "Request a bio medical waste bins & trolleys quotation",
  enquiryBody:
    "Share bin sizes, trolley configuration (3-bin / 4-bin), colours and delivery city. Our Bengaluru team will respond with B2B supply options.",
  whatsappTopic: "Bio medical waste bins & trolleys",
} as const;
