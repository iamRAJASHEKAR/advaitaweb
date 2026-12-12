import { paths } from "../routes/paths";

export type SeoRouteFaq = {
  question: string;
  answer: string;
};

export type BioMedicalSeoRoute = {
  id: string;
  path: string;
  /** Short label for internal link strip */
  navLabel: string;
  primaryKeyword: string;
  title: string;
  description: string;
  h1: string;
  /** Opening overview — keep distinct per URL to avoid duplicate-content flags */
  intro: string;
  keywords: string;
  faqs: [SeoRouteFaq, SeoRouteFaq, SeoRouteFaq];
  areaServed: string[];
};

/** Existing #4 ranking page — path must never change. */
export const BIO_MEDICAL_RANKING_PATH = paths.bioMedicalWasteSolutions;

const bioMedicalSeoRoutesCore: BioMedicalSeoRoute[] = [
  {
    id: "biomedical-waste-bin-trolley-manufacturer-bengaluru",
    path: paths.biomedicalWasteBinTrolleyManufacturerBengaluru,
    navLabel: "BMW bins & trolleys — Bengaluru",
    primaryKeyword: "Biomedical Waste Bin Trolley Manufacturer Bengaluru",
    title:
      "Biomedical Waste Bin & Trolley Manufacturer Bengaluru | Advaita Hygiene Solutions",
    description:
      "Bengaluru / Bangalore B2B supply of colour-coded biomedical waste bins and segregation trolleys for hospitals near Peenya, Bommasandra, Electronic City & Whitefield. KSPCB & BBMP-ready BMW systems. Get a wholesale quote.",
    h1: "Biomedical Waste Bin & Trolley Manufacturer in Bengaluru",
    intro:
      "Advaita Hygiene Solutions supplies colour-coded biomedical waste bins and multi-bin segregation trolleys to hospitals, clinics and labs across Bengaluru and Bangalore — including Peenya, Bommasandra, Electronic City and Whitefield. Our HDPE bins and SS trolleys support KSPCB / BBMP-aligned BMW segregation for local institutional buyers.",
    keywords:
      "biomedical waste bin trolley manufacturer Bengaluru, biomedical waste bins Bangalore, hospital waste trolley Peenya, BMW bins Electronic City, KSPCB biomedical waste bins, BBMP hospital waste segregation",
    areaServed: ["Bengaluru", "Bangalore", "Karnataka", "India"],
    faqs: [
      {
        question: "Do you supply biomedical waste bins and trolleys in Bengaluru?",
        answer:
          "Yes. We wholesale colour-coded BMW bins and segregation trolleys from Chandra Layout, Bengaluru, for hospitals and clinics across Bangalore including Peenya, Bommasandra, Electronic City and Whitefield.",
      },
      {
        question: "Are your systems suitable for KSPCB and BBMP hospital compliance checks?",
        answer:
          "Our colour-coded bins and trolleys are designed for BMW Rules 2016 segregation practices commonly expected in Karnataka hospital audits. Final site compliance remains with the healthcare facility’s BMW SOP.",
      },
      {
        question: "Can Bengaluru hospitals order bins and trolleys together?",
        answer:
          "Yes. Many Bengaluru buyers combine foot-operated HDPE bins with 3-bin or 4-bin trolleys on one B2B quotation for ward and OT areas.",
      },
    ],
  },
  {
    id: "biomedical-waste-management-bins-karnataka",
    path: paths.biomedicalWasteManagementBinsKarnataka,
    navLabel: "BMW management bins — Karnataka",
    primaryKeyword: "Biomedical Waste Management Bins Karnataka",
    title:
      "Biomedical Waste Management Bins Karnataka | Hospital BMW Segregation | Advaita Hygiene Solutions",
    description:
      "Wholesale biomedical waste management bins for Karnataka hospitals in Mysuru, Mangaluru, Hubballi-Dharwad and Belagavi. Colour-coded BMW Rules 2016 segregation with KSPCB-aligned supply from Bengaluru.",
    h1: "Biomedical Waste Management Bins for Karnataka Hospitals",
    intro:
      "We support state-wide Karnataka hospital procurement with colour-coded biomedical waste management bins aligned to BMW Rules 2016 and KSPCB segregation practice. Facilities in Mysuru, Mangaluru, Hubballi-Dharwad, Belagavi and other districts can source bins and trolleys via our Bengaluru wholesale desk.",
    keywords:
      "biomedical waste management bins Karnataka, hospital BMW bins Mysuru, biomedical waste bins Mangaluru, Hubballi Dharwad hospital bins, Belagavi BMW segregation, KSPCB biomedical waste bins, BMW Rules 2016 bins",
    areaServed: ["Karnataka", "Mysuru", "Mangaluru", "Hubballi-Dharwad", "Belagavi", "Bengaluru", "India"],
    faqs: [
      {
        question: "Do you supply biomedical waste bins across Karnataka?",
        answer:
          "Yes. Alongside Bengaluru delivery, we arrange wholesale dispatch of BMW management bins to Mysuru, Mangaluru, Hubballi-Dharwad, Belagavi and other Karnataka cities on confirmed orders.",
      },
      {
        question: "Are bins suitable for BMW Rules 2016 colour coding?",
        answer:
          "Yes. We supply Yellow, Red, Blue, White and Black colour-coded options commonly used for biomedical waste segregation under BMW Rules 2016.",
      },
      {
        question: "Can hospital purchase committees in Karnataka request a bulk quote?",
        answer:
          "Yes. Share bin sizes, trolley configurations and delivery city — we respond with a B2B quotation and GST invoicing from Advaita Hygiene Solutions Bengaluru.",
      },
    ],
  },
  {
    id: "bio-medical-waste-bins-manufacturer-india",
    path: paths.bioMedicalWasteBinsManufacturerIndia,
    navLabel: "BMW bins — pan-India wholesale",
    primaryKeyword: "Bio Medical Waste Bins Manufacturer India",
    title:
      "Bio-Medical Waste Bins Manufacturer India | Colour-Coded 10L–120L | Advaita Hygiene Solutions",
    description:
      "Pan-India wholesale bio-medical waste bins in Yellow, Red, Blue, White and Black — sizes from 10L to 120L for hospitals, clinics and dealers. Bulk B2B quotes from Bengaluru with dispatch across India.",
    h1: "Bio-Medical Waste Bins Manufacturer & Wholesale Supplier India",
    intro:
      "Advaita Hygiene Solutions supplies colour-coded bio-medical waste bins for pan-India wholesale and bulk buyers — Yellow, Red, Blue, White and Black options typically in 10L to 120L ranges. Hospitals, clinic chains and dealers can consolidate BMW bin orders with GST quotation support from Bengaluru.",
    keywords:
      "bio medical waste bins manufacturer India, colour coded biomedical waste bins, yellow red blue white black BMW bins, 10L 120L hospital waste bins, wholesale biomedical bins India, bulk BMW bins supplier",
    areaServed: ["India", "Bengaluru", "Karnataka"],
    faqs: [
      {
        question: "Which colour codes and sizes do you supply for bio-medical waste bins?",
        answer:
          "We quote colour-coded bins in Yellow, Red, Blue, White and Black, with common hospital sizes from about 10L to 120L confirmed against your BOM at quotation.",
      },
      {
        question: "Do you supply bio-medical waste bins across India?",
        answer:
          "Yes. Bengaluru is our primary wholesale base; pan-India dispatch is arranged on confirmed bulk orders after quantities and logistics are agreed.",
      },
      {
        question: "Can dealers place bulk BMW bin orders?",
        answer:
          "Yes. Dealers and institutional buyers can send open-stock colour/size lists for a wholesale bio-medical waste bin quotation.",
      },
    ],
  },
  {
    id: "bio-medical-waste-segregation-trolley-india",
    path: paths.bioMedicalWasteSegregationTrolleyIndia,
    navLabel: "Segregation trolleys — India",
    primaryKeyword: "Bio Medical Waste Segregation Trolley India",
    title:
      "Bio-Medical Waste Segregation Trolley India | 2/3/4/5-Bin Hospital Trolleys | Advaita Hygiene Solutions",
    description:
      "Pan-India hospital & dealer supply of bio-medical waste segregation trolleys — 2-bin, 3-bin, 4-bin and 5-bin colour-coded configurations for wards and clinical areas. Wholesale quotes from Bengaluru.",
    h1: "Bio-Medical Waste Segregation Trolleys for Hospitals Across India",
    intro:
      "Hospitals and dealers searching for bio-medical waste segregation trolleys can source 2-bin, 3-bin, 4-bin and 5-bin colour-coded configurations for ward and OT workflows. Advaita Hygiene Solutions quotes mobile BMW trolleys for pan-India institutional supply from Bengaluru.",
    keywords:
      "bio medical waste segregation trolley India, 2 bin BMW trolley, 3 bin biomedical waste trolley, 4 bin hospital waste trolley, 5 bin segregation trolley, hospital waste trolley wholesale India",
    areaServed: ["India", "Bengaluru", "Karnataka"],
    faqs: [
      {
        question: "Do you supply 2-bin, 3-bin, 4-bin and 5-bin segregation trolleys?",
        answer:
          "Yes. We quote multi-bin bio-medical waste segregation trolleys based on your ward layout — including common 2-bin, 3-bin, 4-bin and 5-bin hospital configurations.",
      },
      {
        question: "Are these trolleys suitable for hospital dealers across India?",
        answer:
          "Yes. Dealers and hospital purchase teams can request wholesale trolley lots with colour-coded bins for dispatch outside Bengaluru on confirmed orders.",
      },
      {
        question: "Can bins and trolleys be quoted on one RFQ?",
        answer:
          "Yes. Most buyers combine foot-operated BMW bins with segregation trolleys on a single B2B enquiry.",
      },
    ],
  },
  {
    id: "ss-304-biomedical-waste-trolley",
    path: paths.ss304BiomedicalWasteTrolley,
    navLabel: "SS 304 BMW trolleys",
    primaryKeyword: "SS 304 Biomedical Waste Trolley",
    title:
      "SS 304 Biomedical Waste Trolley | Stainless Steel Hospital Waste Trolleys | Advaita Hygiene Solutions",
    description:
      "High-intent SS 304 biomedical waste trolleys with heavy-duty castor wheels and brakes for hospital wards. Stainless steel frames with colour-coded BMW bins — wholesale from Bengaluru, India.",
    h1: "SS 304 Biomedical Waste Trolley with Heavy-Duty Castors",
    intro:
      "For buyers specifying Stainless Steel 304 biomedical waste trolleys, we quote durable SS frames with colour-coded segregation bins, heavy-duty castor wheels and braking options for safe ward movement. Ideal for hospitals that need long-life stainless BMW trolleys rather than light domestic carts.",
    keywords:
      "SS 304 biomedical waste trolley, stainless steel hospital waste trolley, SS304 BMW trolley with castors, biomedical waste trolley brakes, stainless steel medical waste trolley India",
    areaServed: ["India", "Bengaluru", "Karnataka"],
    faqs: [
      {
        question: "Do you supply SS 304 biomedical waste trolleys?",
        answer:
          "Yes. We quote stainless steel 304 biomedical waste trolleys with colour-coded bins for hospital and clinical use. Grade and finish are confirmed at quotation.",
      },
      {
        question: "Are castor wheels and brakes available?",
        answer:
          "Heavy-duty castor wheels with brake options are commonly included in SS BMW trolley specifications — exact wheel and brake type is confirmed against your requirement.",
      },
      {
        question: "Can SS trolleys be ordered with colour-coded pedal bins?",
        answer:
          "Yes. SS frames are typically paired with Yellow/Red/Blue/Green colour-coded bins for BMW Rules segregation on the move.",
      },
    ],
  },
  {
    id: "foot-operated-hdpe-biomedical-waste-bin",
    path: paths.footOperatedHdpeBiomedicalWasteBin,
    navLabel: "Foot-operated HDPE BMW bins",
    primaryKeyword: "Foot Operated HDPE Biomedical Waste Bin",
    title:
      "Foot-Operated HDPE Biomedical Waste Bin | Virgin HDPE / PPCP Pedal Bins | Advaita Hygiene Solutions",
    description:
      "Touchless foot-operated biomedical waste bins in 100% virgin HDPE / PPCP for hospitals and labs. Colour-coded pedal biohazard dustbins — wholesale supply from Bengaluru across India.",
    h1: "Foot-Operated HDPE / PPCP Biomedical Waste Bins",
    intro:
      "Foot-operated biomedical waste bins in virgin HDPE / PPCP help hospitals reduce hand contact during disposal. Advaita Hygiene Solutions supplies colour-coded pedal-operated biohazard dustbins for wards, labs and OPDs — a practical touchless BMW bin option for B2B buyers.",
    keywords:
      "foot operated HDPE biomedical waste bin, virgin HDPE biohazard dustbin, PPCP pedal biomedical bin, touchless hospital waste bin, colour coded pedal BMW bin India",
    areaServed: ["India", "Bengaluru", "Karnataka"],
    faqs: [
      {
        question: "Are your biomedical waste bins foot-operated / pedal type?",
        answer:
          "Yes. We supply foot-operated (pedal) biomedical waste bins designed for touchless lid operation in clinical areas.",
      },
      {
        question: "What material are the pedal bins made of?",
        answer:
          "Bins are quoted in commercial HDPE / PPCP grades suitable for hospital use. We prioritise durable virgin material options and confirm construction details at quotation.",
      },
      {
        question: "Can I order colour-coded foot-operated bins in bulk?",
        answer:
          "Yes. Share required colours (Yellow, Red, Blue, White/Black as needed) and sizes for a wholesale foot-operated BMW bin quotation.",
      },
    ],
  },
  {
    id: "cpcb-kspcb-nabh-biomedical-waste-bins",
    path: paths.cpcbKspcbNabhBiomedicalWasteBins,
    navLabel: "CPCB / KSPCB / NABH BMW systems",
    primaryKeyword: "CPCB KSPCB NABH Biomedical Waste Bins",
    title:
      "CPCB, KSPCB & NABH Biomedical Waste Bins | Hospital Compliance Segregation | Advaita Hygiene Solutions",
    description:
      "Colour-coded biomedical waste bins and segregation trolleys for hospital compliance teams referencing CPCB, KSPCB and NABH BMW segregation practice. Tender-ready B2B supply from Bengaluru.",
    h1: "CPCB, KSPCB & NABH-Ready Biomedical Waste Segregation Bins",
    intro:
      "Hospital compliance and tender officers often search for CPCB-, KSPCB- and NABH-aligned biomedical waste segregation systems. We supply colour-coded BMW bins and multi-bin trolleys that support documented hospital segregation SOPs under BMW Rules 2016 — with wholesale quotation support for tenders and institutional purchase.",
    keywords:
      "CPCB biomedical waste bins, KSPCB BMW bins, NABH biomedical waste segregation, hospital compliance waste bins, tender biomedical waste trolley, BMW Rules 2016 colour coded bins",
    areaServed: ["India", "Karnataka", "Bengaluru"],
    faqs: [
      {
        question: "Are your bins suitable for CPCB / KSPCB colour-coded segregation?",
        answer:
          "Yes. Our colour-coded biomedical waste bins and trolleys are designed to support CPCB/KSPCB-aligned BMW Rules 2016 segregation categories used in hospital BMW SOPs.",
      },
      {
        question: "Can NABH hospitals use these systems for waste segregation?",
        answer:
          "NABH hospitals commonly require documented colour-coded segregation. Our bins and trolleys support that operational need; accreditation compliance remains the facility’s responsibility under its BMW policy.",
      },
      {
        question: "Do you support hospital tender enquiries?",
        answer:
          "Yes. Share the tender BOQ for bins/trolleys, colours and quantities — we prepare a B2B quotation suitable for institutional / tender procurement discussions.",
      },
    ],
  },
];

type BmwRole = "manufacturer" | "trader" | "supplier";
type BmwCity = "Bengaluru" | "Bangalore" | "India";

type BmwProductLine =
  | "biomedical-waste-trolley"
  | "bio-medical-bins"
  | "ss-biomedical-waste-trolley"
  | "waste-segregation-trolley"
  | "bio-medical-segregation-ss-container";

const productCopy: Record<
  BmwProductLine,
  { label: string; range: string; keywordCore: string }
> = {
  "biomedical-waste-trolley": {
    label: "Bio Medical Waste Trolley",
    range: "bio medical waste trolleys and colour-coded multi-bin carts",
    keywordCore: "biomedical waste trolley",
  },
  "bio-medical-bins": {
    label: "Bio Medical Bins",
    range: "colour-coded bio medical bins and foot-operated BMW dustbins",
    keywordCore: "bio medical bins",
  },
  "ss-biomedical-waste-trolley": {
    label: "SS Bio Medical Waste Trolley",
    range: "stainless steel bio medical waste trolleys with castor mobility",
    keywordCore: "SS biomedical waste trolley",
  },
  "waste-segregation-trolley": {
    label: "Waste Segregation Trolley",
    range: "2/3/4/5-bin waste segregation trolleys for hospital wards",
    keywordCore: "waste segregation trolley",
  },
  "bio-medical-segregation-ss-container": {
    label: "Bio Medical Segregation SS Container",
    range: "bio medical segregation SS containers and stainless BMW units",
    keywordCore: "bio medical segregation SS container",
  },
};

function citySlug(city: BmwCity): string {
  if (city === "Bengaluru") return "bengaluru";
  if (city === "Bangalore") return "bangalore";
  return "india";
}

function makeBmwRoleCityRoute(
  product: BmwProductLine,
  role: BmwRole,
  city: BmwCity,
): BioMedicalSeoRoute {
  const productMeta = productCopy[product];
  const slug = `/${product}-${role}-${citySlug(city)}`;
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
  const placePhrase =
    city === "India"
      ? "across India"
      : `in ${city}${city === "Bengaluru" ? " / Bangalore" : " / Bengaluru"}`;

  return {
    id: `${product}-${role}-${citySlug(city)}`,
    path: slug,
    navLabel: `${productMeta.label} ${roleLabel} — ${city}`,
    primaryKeyword: `${productMeta.label} ${roleLabel} ${city}`,
    title: `${productMeta.label} ${roleLabel} ${city} | Advaita Hygiene Solutions`,
    description: `${roleLabel} of ${productMeta.range} ${placePhrase}. Same BMW catalogue — bins, waste trolleys and segregation SS containers — wholesale B2B quotes from Advaita Hygiene Solutions Bengaluru.`,
    h1: `${productMeta.label} ${roleLabel} ${city}`,
    intro: `Looking for a ${productMeta.keywordCore} ${role} ${placePhrase}? Advaita Hygiene Solutions is a B2B ${role} of bio medical bins, bio medical waste trolleys and bio medical segregation SS containers. This page targets ${city} search intent while showing the same hospital BMW product catalogue and RFQ options as our main Bio Medical Waste Solutions page.`,
    keywords: `${productMeta.keywordCore} ${role} ${city}, ${productMeta.keywordCore} ${role} Bengaluru, ${productMeta.keywordCore} ${role} Bangalore, bio medical bins, bio medical waste trolley, bio medical segregation SS container, BMW trolley wholesale`,
    areaServed:
      city === "India"
        ? ["India", "Bengaluru", "Bangalore", "Karnataka"]
        : [city, city === "Bengaluru" ? "Bangalore" : "Bengaluru", "Karnataka", "India"],
    faqs: [
      {
        question: `Are you a ${productMeta.keywordCore} ${role} in ${city}?`,
        answer: `Yes. Advaita Hygiene Solutions acts as a B2B ${role} for ${productMeta.range}, supporting hospital and clinic buyers ${placePhrase} with wholesale quotations from Bengaluru.`,
      },
      {
        question: "What BMW product range can I order on this page?",
        answer:
          "The shared catalogue covers bio medical bins, bio medical waste trolleys and bio medical segregation SS containers / multi-bin trolley systems — the same product set as our ranking Bio Medical Waste Solutions page.",
      },
      {
        question: "Do you cover both Bengaluru and Bangalore spellings?",
        answer:
          "Yes. Bengaluru and Bangalore are the same service market for us. We publish both spellings across SEO pages so buyers searching either way can reach the correct BMW bin and trolley supply pages.",
      },
    ],
  };
}

/** Extra manufacturer / trader / supplier landers — same catalogue UI, unique SEO hooks */
const bmwRoleCityRoutes: BioMedicalSeoRoute[] = [
  // Bio medical waste trolley — manufacturer / trader / supplier
  makeBmwRoleCityRoute("biomedical-waste-trolley", "manufacturer", "Bengaluru"),
  makeBmwRoleCityRoute("biomedical-waste-trolley", "manufacturer", "Bangalore"),
  makeBmwRoleCityRoute("biomedical-waste-trolley", "trader", "Bengaluru"),
  makeBmwRoleCityRoute("biomedical-waste-trolley", "trader", "Bangalore"),
  makeBmwRoleCityRoute("biomedical-waste-trolley", "supplier", "Bengaluru"),
  makeBmwRoleCityRoute("biomedical-waste-trolley", "supplier", "Bangalore"),
  // Bio medical bins
  makeBmwRoleCityRoute("bio-medical-bins", "manufacturer", "Bengaluru"),
  makeBmwRoleCityRoute("bio-medical-bins", "trader", "Bengaluru"),
  makeBmwRoleCityRoute("bio-medical-bins", "supplier", "Bangalore"),
  makeBmwRoleCityRoute("bio-medical-bins", "supplier", "Bengaluru"),
  makeBmwRoleCityRoute("bio-medical-bins", "trader", "Bangalore"),
  // SS biomedical waste trolley
  makeBmwRoleCityRoute("ss-biomedical-waste-trolley", "supplier", "Bengaluru"),
  makeBmwRoleCityRoute("ss-biomedical-waste-trolley", "supplier", "Bangalore"),
  makeBmwRoleCityRoute("ss-biomedical-waste-trolley", "manufacturer", "Bengaluru"),
  makeBmwRoleCityRoute("ss-biomedical-waste-trolley", "trader", "Bangalore"),
  // Waste segregation trolley
  makeBmwRoleCityRoute("waste-segregation-trolley", "supplier", "Bengaluru"),
  makeBmwRoleCityRoute("waste-segregation-trolley", "supplier", "Bangalore"),
  makeBmwRoleCityRoute("waste-segregation-trolley", "manufacturer", "Bengaluru"),
  makeBmwRoleCityRoute("waste-segregation-trolley", "trader", "Bangalore"),
  // Bio medical segregation SS container
  makeBmwRoleCityRoute(
    "bio-medical-segregation-ss-container",
    "supplier",
    "Bengaluru",
  ),
  makeBmwRoleCityRoute(
    "bio-medical-segregation-ss-container",
    "supplier",
    "Bangalore",
  ),
  makeBmwRoleCityRoute(
    "bio-medical-segregation-ss-container",
    "manufacturer",
    "Bengaluru",
  ),
  makeBmwRoleCityRoute(
    "bio-medical-segregation-ss-container",
    "trader",
    "India",
  ),
];

export const bioMedicalSeoRoutes: BioMedicalSeoRoute[] = [
  ...bioMedicalSeoRoutesCore,
  ...bmwRoleCityRoutes,
];

export function getBioMedicalSeoRouteByPath(
  pathname: string,
): BioMedicalSeoRoute | undefined {
  const normalized = pathname.replace(/\/$/, "") || "/";
  return bioMedicalSeoRoutes.find((route) => route.path === normalized);
}

export function getBioMedicalSeoRouteById(
  id: string,
): BioMedicalSeoRoute | undefined {
  return bioMedicalSeoRoutes.find((route) => route.id === id);
}

/** Internal link strip targets: ranking page + all SEO variants */
export type BioMedicalExploreLink = {
  to: string;
  label: string;
};

export function getBioMedicalExploreLinks(
  currentPath?: string,
): BioMedicalExploreLink[] {
  const links: BioMedicalExploreLink[] = [
    {
      to: BIO_MEDICAL_RANKING_PATH,
      label: "Bio Medical Waste Solutions",
    },
    ...bioMedicalSeoRoutes.map((route) => ({
      to: route.path,
      label: route.navLabel,
    })),
  ];

  if (!currentPath) return links;
  const normalized = currentPath.replace(/\/$/, "") || "/";
  return links.filter((link) => link.to !== normalized);
}

export const bioMedicalSeoPathList = bioMedicalSeoRoutes.map((r) => r.path);
