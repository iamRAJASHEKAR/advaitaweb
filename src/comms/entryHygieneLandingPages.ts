import type { AssetName } from "../assets/assets";
import { categoryUrl, paths } from "../routes/paths";
import {
  airCurtainFaqs,
  flyControlFaqs,
  pvcCurtainFaqs,
  type CategoryFaq,
} from "./categoryFaqs";

export type EntryHygieneGuideItem = {
  title: string;
  description: string;
};

export type EntryHygieneLandingPage = {
  id: string;
  path: string;
  /** Search result title (≤70 chars). */
  title: string;
  /** Meta description (≤160 chars). */
  description: string;
  keywords: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: AssetName;
  heroAlt: string;
  productsTitle: string;
  productsBody: string;
  productIds: readonly string[];
  guideTitle: string;
  guide: readonly EntryHygieneGuideItem[];
  industriesTitle: string;
  industries: readonly string[];
  faqTitle: string;
  faqs: readonly CategoryFaq[];
  relatedLinks: readonly { to: string; label: string }[];
  whatsappTopic: string;
  enquiryTitle: string;
  enquiryBody: string;
};

const pvcCategoryLink = {
  to: categoryUrl("pvc-curtains"),
  label: "All PVC curtains, air curtains & entry hygiene",
};

export const entryHygieneLandingPageList: readonly EntryHygieneLandingPage[] = [
  {
    id: "air-curtain",
    path: paths.airCurtain,
    title: "Air Curtain Supplier in Bangalore – 2 to 6 ft | Advaita Hygiene",
    description:
      "Commercial air curtains in 2, 3, 5 and 6 ft for shops, restaurants, cold rooms and hospitals in Bengaluru. Metal body, centrifugal blower. Get a quote.",
    keywords:
      "air curtain Bangalore, air curtains in Bangalore, air curtain supplier Bengaluru, air curtain trader Bangalore, air curtain price in Bangalore, commercial air curtain, air curtain for shop door, air curtain for showroom, air curtain 3 ft price, air curtain 2 ft, air curtain 5 ft, air curtain 6 ft, air curtain for restaurant, air curtain for commercial kitchen, air curtain for cold room, air curtain for hospital, centrifugal air curtain, metal body air curtain, shoe cover dispenser Bangalore, automatic shoe cover dispenser price",
    eyebrow: "Air curtains & entry hygiene",
    h1: "Air Curtains in Bangalore for Shops, Restaurants and Cold Rooms",
    intro:
      "Advaita Hygiene Solutions supplies commercial air curtains across Bengaluru in 2, 3, 5 and 6 ft sizes. Mounted above the door, an air curtain sends a strong sheet of air down across the opening, keeping AC-cooled air inside and blocking dust, smoke and flying insects, while customers walk in freely with no door or strips in the way. Our centrifugal, all-metal units come with high / low speed control and overheating protection. Pair them with an automatic shoe cover dispenser for clean, hygienic entrances.",
    heroImage: "aircurtain",
    heroAlt: "Metal body centrifugal air curtain mounted above a shop door",
    productsTitle: "Air Curtains and Entry Hygiene Products",
    productsBody:
      "Prices are approximate; exact price and specifications for each size are confirmed in your quotation.",
    productIds: ["air-curtain", "entry-shoe-cover-dispenser"],
    guideTitle: "How to Choose and Install an Air Curtain",
    guide: [
      {
        title: "Pick the right size",
        description:
          "Choose a unit equal to or slightly wider than the door: 2 or 3 ft for single doors and service windows, 5 ft for double doors, 6 ft for wide shopfronts. Very wide openings can take two units side by side.",
      },
      {
        title: "Mount at 8–10 ft",
        description:
          "Fix the air curtain directly over the door, 8–10 ft above the floor, so the air stream reaches the floor and seals the full opening.",
      },
      {
        title: "Airflow and power",
        description:
          "The 3 ft model is rated at 450 W with 1,520 m³/h airflow; the 5 ft model at 750 W with 2,534 m³/h. Air speed reaches up to 21 m/s on high. Units run on a standard single-phase power point.",
      },
      {
        title: "Where it works best",
        description:
          "Shops and showrooms with open doors, restaurant and kitchen entrances, cold rooms, hospitals and clinics, offices and supermarkets — anywhere you want an open door without losing cooled air.",
      },
    ],
    industriesTitle: "Air Curtains for Commercial Entrances",
    industries: [
      "Shops & Showrooms",
      "Restaurants & Commercial Kitchens",
      "Supermarkets & Retail",
      "Cold Rooms & Cold Storage",
      "Hospitals & Clinics",
      "Offices & Corporate Buildings",
    ],
    faqTitle: "Air Curtain FAQs",
    faqs: [
      ...airCurtainFaqs,
      {
        question: "What is the price of an air curtain in Bangalore?",
        answer:
          "Our centrifugal metal-body air curtain is approximately ₹18,567. The exact price depends on the size (2, 3, 5 or 6 ft) and quantity, and is confirmed in your written quotation.",
      },
      {
        question: "Air curtain or PVC strip curtain — which should I use?",
        answer:
          "Use an air curtain where customers walk in and you want an open, unobstructed entrance, such as shops and restaurants. Use a PVC strip curtain for back-of-house doors, warehouses, cold rooms and forklift routes, where a physical barrier works better and costs less to run.",
      },
    ],
    relatedLinks: [
      { to: paths.pvcStripCurtain, label: "PVC strip curtains" },
      { to: paths.flyKiller, label: "Fly killers & UV fly catchers" },
      pvcCategoryLink,
    ],
    whatsappTopic: "Air curtain",
    enquiryTitle: "Request an Air Curtain Quote",
    enquiryBody:
      "Tell us the door width and height, number of doors, site type and delivery location. We will suggest the right air curtain size and send a quotation.",
  },
  {
    id: "pvc-strip-curtain",
    path: paths.pvcStripCurtain,
    title: "PVC Strip Curtain in Bangalore – ₹130/SFT | Advaita Hygiene",
    description:
      "PVC strip & industrial PVC curtains from ₹130/SFT, polar freezer grade from ₹160/SFT, rolls and SS hangers. 2 mm / 3 mm, cut to size in Bengaluru.",
    keywords:
      "PVC strip curtain Bangalore, PVC curtains in Bangalore, PVC strip curtains in Bangalore, PVC strip curtain supplier Bengaluru, PVC strip curtain trader Bangalore, PVC strip curtain manufacturers in Bangalore, PVC curtain price per sq ft, PVC strip curtain price, industrial PVC strip curtain, warehouse PVC curtain, dock door PVC curtain, cold room PVC curtain, freezer PVC strip curtain, polar PVC curtain, anti-insect PVC curtain, yellow PVC strip curtain, welding PVC curtain, welding grade PVC strip curtain manufacturers in Bangalore, PVC curtain rolls, PVC strip roll 2 mm, PVC strip roll 3 mm, PVC curtain hanger, SS channel for PVC curtain",
    eyebrow: "PVC strip curtains",
    h1: "PVC Strip Curtains and Industrial PVC Curtains in Bangalore",
    intro:
      "Advaita Hygiene Solutions supplies PVC strip curtains and industrial PVC curtains in Bengaluru from ₹130 / SFT, and polar / freezer grade PVC from ₹160 / SFT. Overlapping strips cut AC and cold-room losses and block dust, fumes and insects, while people, trolleys and forklifts pass easily. Choose clear, blue-tint, yellow anti-insect or amber welding strips in 2 mm or 3 mm thickness. Every curtain is cut to your doorway size and supplied with an SS hanger channel; PVC curtain rolls and replacement hangers are also available.",
    heroImage: "industrialpvc",
    heroAlt: "Blue-tint industrial PVC strip curtain on a warehouse doorway",
    productsTitle: "PVC Strip Curtains, Polar PVC, Rolls and Hangers",
    productsBody:
      "Per-SFT prices are for the curtain area. Final pricing depends on grade, thickness and door size, and is confirmed in your quotation.",
    productIds: [
      "pvc-strip-curtain",
      "polar-freezer-pvc-curtain",
      "pvc-curtain-rolls",
      "pvc-curtain-hanger-channel",
    ],
    guideTitle: "PVC Strip Curtain Buying Guide",
    guide: [
      {
        title: "Choose the right grade",
        description:
          "Clear for normal doorways, blue-tint industrial strips for warehouses and docks, yellow anti-insect for kitchens and food areas, amber for welding bays, and polar / freezer grade (down to -32°C) for cold rooms.",
      },
      {
        title: "Thickness and strip width",
        description:
          "200 mm × 2 mm strips suit walk-through doors up to about 2.5 m high. Use 300 mm × 3 mm strips for taller dock doors and forklift traffic.",
      },
      {
        title: "Overlap for a tight seal",
        description:
          "Strips overlap by 30–60% so there are no gaps. More overlap gives a better barrier for cold rooms and dusty areas.",
      },
      {
        title: "Price per SFT",
        description:
          "Standard and industrial PVC strip curtains start at ₹130 / SFT; polar / freezer grade at ₹160 / SFT. We measure door width and height, add the overlap and hanger channel, and quote in writing.",
      },
    ],
    industriesTitle: "PVC Curtains for Every Doorway",
    industries: [
      "Warehouses & Loading Docks",
      "Factories & Industrial Partitions",
      "Cold Rooms & Freezers",
      "Restaurants & Commercial Kitchens",
      "Food Processing & Pharma",
      "Shops, Offices & Welding Bays",
    ],
    faqTitle: "PVC Strip Curtain FAQs",
    faqs: pvcCurtainFaqs,
    relatedLinks: [
      { to: paths.airCurtain, label: "Air curtains" },
      { to: paths.flyKiller, label: "Fly killers & UV fly catchers" },
      pvcCategoryLink,
    ],
    whatsappTopic: "PVC strip curtain",
    enquiryTitle: "Request a PVC Curtain Quote",
    enquiryBody:
      "Share the door width and height, number of doors, application (cold room, kitchen, warehouse) and delivery location. We will recommend the grade and send a per-SFT quotation.",
  },
  {
    id: "fly-killer",
    path: paths.flyKiller,
    title: "Insect Killer Machine in Bangalore | Advaita Hygiene",
    description:
      "Insect killer machines and UV fly catchers from ₹4,350 for restaurants, kitchens, food units and hospitals in Bangalore / Bengaluru. Wholesale quotes.",
    keywords:
      "insect killer machine Bangalore, fly catcher machine Bangalore, insect killer machine in Bangalore, fly catcher machine dealers in Bangalore, electric fly killer Bangalore, fly killer machine, electric fly killer for restaurant, fly killer trader Bengaluru, fly killer for kitchen, UV fly catcher, glue pad fly catcher, glue board fly catcher, fly catcher for food industry, stainless steel fly catcher, 2 tube fly catcher, 3 tube fly catcher",
    eyebrow: "Fly control",
    h1: "Insect Killer and Fly Catcher Machines in Bangalore",
    intro:
      "Advaita Hygiene Solutions is an insect killer machine and fly catcher supplier and trader in Bangalore / Bengaluru. We supply electric fly killers and UV glue board fly catchers from about ₹4,350. Both use UV light to attract flies and mosquitoes, with no chemicals, sprays or fumes. Electric fly killers use a high-voltage grid and suit entrances, stores and back-of-house areas. Our brushed stainless steel 2-tube and 3-tube UV fly catchers trap insects silently on a replaceable glue board, so they are the preferred choice near food preparation, packing areas and hospitals.",
    heroImage: "flykiller",
    heroAlt: "Wall-mounted electric fly killer with blue UV tubes",
    productsTitle: "Electric Fly Killers and UV Fly Catchers",
    productsBody:
      "Prices are approximate and depend on model and quantity; final pricing is confirmed in your quotation. Spare UV tubes and glue boards are available.",
    productIds: ["electric-fly-killer", "glue-pad-fly-catcher"],
    guideTitle: "Fly Killer or Fly Catcher — How to Choose",
    guide: [
      {
        title: "Electric fly killer (zapper)",
        description:
          "A high-voltage grid kills insects drawn in by the UV tubes, with a removable tray for collection. Best for entrances, storage and back-of-house spaces away from open food.",
      },
      {
        title: "UV glue board fly catcher",
        description:
          "Insects are trapped on a sticky glue board instead of being zapped — no spark, sound or scattered fragments. Preferred for kitchens, food processing, bakeries, pharma and hospitals.",
      },
      {
        title: "Placement",
        description:
          "Mount units near entry points, away from direct sunlight and not directly above food preparation surfaces, so insects are drawn away from food rather than towards it.",
      },
      {
        title: "Combine with PVC strips",
        description:
          "Yellow anti-insect PVC strip curtains at the door reduce the number of insects entering; a fly catcher inside catches the rest.",
      },
    ],
    industriesTitle: "Fly Control for Food and Healthcare Spaces",
    industries: [
      "Restaurants & Hotels",
      "Commercial Kitchens & Bakeries",
      "Food Processing Units",
      "Hospitals & Clinics",
      "Pharma & Laboratories",
      "Shops, Warehouses & Offices",
    ],
    faqTitle: "Fly Killer and Fly Catcher FAQs",
    faqs: [
      ...flyControlFaqs,
      {
        question: "What is the price of a fly killer machine in Bangalore?",
        answer:
          "Our electric fly killer and the 3-tube stainless steel UV fly catcher are both approximately ₹4,350. The 2-tube model and bulk quantities are priced in your quotation.",
      },
      {
        question: "Where should a fly killer or fly catcher be installed?",
        answer:
          "Install it near doors and entry points, away from direct sunlight and strong lights that compete with the UV tubes, and not directly above open food or preparation tables.",
      },
      {
        question: "Do you supply spare UV tubes and glue boards?",
        answer:
          "Yes. Replacement UV tubes and glue boards are available as spares. Change glue boards when they are full of insects, and replace UV tubes when the light weakens, as advised by the manufacturer.",
      },
    ],
    relatedLinks: [
      { to: paths.pvcStripCurtain, label: "Yellow anti-insect PVC strip curtains" },
      { to: paths.airCurtain, label: "Air curtains" },
      pvcCategoryLink,
    ],
    whatsappTopic: "Fly killer / fly catcher",
    enquiryTitle: "Request a Fly Killer Quote",
    enquiryBody:
      "Tell us the area type (kitchen, food unit, hospital, shop), approximate size, number of units and delivery location, and we will suggest the right model.",
  },
];

export function getEntryHygieneLandingPage(id: string): EntryHygieneLandingPage | undefined {
  return entryHygieneLandingPageList.find((page) => page.id === id);
}
