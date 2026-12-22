import { strings } from "../comms/strings";
import { paths } from "../routes/paths";

function phoneDigits(): string {
  return strings.header.phone.replace(/\D/g, "");
}

/**
 * Prefill format:
 * Hi Advaita hygiene - I need more information about {topic}
 */
export function buildWhatsAppUrl(topic: string): string {
  const interest = topic.trim() || "your products";
  const text = `Hi Advaita hygiene - I need more information about ${interest}`;
  return `https://wa.me/${phoneDigits()}?text=${encodeURIComponent(text)}`;
}

export function whatsappProductTopic(productName: string): string {
  return productName.trim();
}

export function whatsappSectionTopic(sectionName: string): string {
  return sectionName.trim();
}

/** Short interest label from the current page for the floating WhatsApp button. */
export function whatsappTopicFromPath(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === paths.home || path === "") return "your products";
  if (path === paths.about) return "Advaita hygiene";
  if (path === paths.contact) return "your products";
  if (path === paths.products) return "your products";
  if (path === paths.commercialKitchenSolutions) return "Kitchen equipment";
  if (path === paths.commercialKitchenEquipmentBengaluru)
    return "Commercial kitchen equipment Bengaluru";
  if (path === paths.stainlessSteelKitchenEquipmentBengaluru)
    return "Stainless steel kitchen equipment Bengaluru";
  if (path === paths.customCommercialKitchenEquipment)
    return "Custom commercial kitchen equipment";
  if (path === paths.hotelKitchenEquipmentBengaluru)
    return "Hotel kitchen equipment Bengaluru";
  if (path === paths.stainlessSteelCutlerySupplierBengaluru)
    return "Stainless steel cutlery Bengaluru";
  if (path === paths.hotelGlasswareSupplierBengaluru) return "Hotel glassware Bengaluru";
  if (path === paths.commercialKitchenUtilityEquipment)
    return "Commercial kitchen utility equipment";
  if (path === paths.commercialDishwasherSupplierBengaluru)
    return "Commercial dishwasher Bengaluru";
  if (path === paths.spoonSterilizerSupplierBengaluru) return "Spoon sterilizer Bengaluru";
  if (path === paths.commercialKitchenUtensilsSupplier) return "Commercial kitchen utensils";
  if (path === paths.airCurtain) return "Air curtain";
  if (path === paths.pvcStripCurtain) return "PVC strip curtain";
  if (path === paths.flyKiller) return "Fly killer / fly catcher";
  if (path === paths.bioMedicalWasteSolutions) return "Bio-medical waste solutions";
  if (path === paths.bioMedicalWasteBin) return "Bio-medical waste bin";
  if (path.includes("biomedical") || path.includes("bio-medical") || path.includes("ss-304-biomedical") || path.includes("foot-operated-hdpe") || path.includes("cpcb-kspcb-nabh")) {
    return "Bio-medical waste bins & trolleys";
  }

  if (path.startsWith("/category/")) {
    const id = path.slice("/category/".length);
    const labels: Record<string, string> = {
      waste: "Dustbins",
      washroom: "Washroom hygiene",
      chemicals: "Cleaning chemicals",
      outdoor: "Outdoor dustbins",
      "feminine-hygiene": "Feminine hygiene",
      "pvc-curtains": "PVC / air curtain",
      "bio-medical-waste-solutions": "Bio-medical waste",
      "commercial-kitchen-solutions": "Kitchen equipment",
    };
    return labels[id] ?? id.replace(/-/g, " ");
  }

  if (path.startsWith("/product/")) {
    const id = path.slice("/product/".length);
    return id.replace(/-/g, " ");
  }

  return "your products";
}
