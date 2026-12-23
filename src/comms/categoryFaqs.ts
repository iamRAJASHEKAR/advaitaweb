export type CategoryFaq = {
  question: string;
  answer: string;
};

export type CategoryFaqBlock = {
  title: string;
  faqs: readonly CategoryFaq[];
};

export const pvcCurtainFaqs: readonly CategoryFaq[] = [
  {
    question: "Which PVC curtain is right for a cold room, kitchen or warehouse?",
    answer:
      "Cold rooms and freezers need polar / freezer grade PVC, which stays flexible down to -32°C. Commercial kitchens and food areas do best with yellow anti-insect strips or clear strips. Warehouses and loading docks usually use blue-tint industrial PVC strips in 3 mm thickness. For welding bays, use amber welding grade strips to shield nearby staff from glare.",
  },
  {
    question: "What thickness and strip width do I need for my door?",
    answer:
      "For normal walk-through doors up to about 2.5 m high, 200 mm wide × 2 mm thick strips are enough. Taller doors, dock doors and forklift traffic need 300 mm wide × 3 mm strips. Strips should overlap by 30–60% so there are no gaps. Share your door width and height and we will suggest the right combination.",
  },
  {
    question: "Do yellow PVC strips really keep insects away?",
    answer:
      "Yes, they help. Many night-flying insects are drawn to UV and blue light, and yellow anti-insect PVC filters much of that light, so fewer insects are drawn to the doorway. For the best result in food areas, combine yellow strips with a glue pad fly catcher inside.",
  },
  {
    question: "How is a PVC strip curtain priced and measured?",
    answer:
      "PVC curtains are priced per square foot (SFT) based on grade and thickness — for example, PVC strip curtains from ₹130 / SFT and polar / freezer grade from ₹160 / SFT. We measure the door width and height, add the overlap and the hanger channel, and send you a written quotation.",
  },
  {
    question: "How long does supply and installation take in Bengaluru?",
    answer:
      "Standard PVC curtains are usually ready in 3–5 working days after the order is confirmed. A typical doorway installation takes about one to two hours. Custom grades and large orders are scheduled at the time of quotation.",
  },
  {
    question: "How do I clean PVC strips and when should I replace them?",
    answer:
      "Wipe the strips with mild soap and water — avoid solvents. Replace any strip that becomes cloudy, torn or stiff. With our SS hanger channel, single strips can be swapped in minutes without taking down the whole curtain.",
  },
];

export const airCurtainFaqs: readonly CategoryFaq[] = [
  {
    question: "What is an air curtain and how does it save energy?",
    answer:
      "An air curtain is a unit mounted above the door that blows a strong sheet of air downward across the opening. This barrier keeps AC-cooled or heated air inside and blocks dust, smoke and flying insects. Customers walk through freely, with no door or strips in the way, and your AC works less.",
  },
  {
    question: "Which air curtain size should I choose — 2 ft, 3 ft, 5 ft or 6 ft?",
    answer:
      "Choose an air curtain equal to or slightly wider than the door opening. A 2 ft or 3 ft unit suits single doors and service windows, a 5 ft unit suits double doors, and a 6 ft unit suits wide shopfronts. For wider openings, two units can be installed side by side.",
  },
  {
    question: "At what height is an air curtain mounted? Does it need special wiring?",
    answer:
      "Mount it 8–10 ft above the floor, directly over the door, so the airflow reaches the floor. It runs on a standard single-phase power point near the unit. Our team can advise on fixing and the power point during installation.",
  },
];

export const flyControlFaqs: readonly CategoryFaq[] = [
  {
    question: "Electric fly killer or glue pad fly catcher — which is better for food areas?",
    answer:
      "Near food preparation, packing and serving areas, a glue pad fly catcher is preferred: it is silent and traps insects on a sticky board without zapping or scattering fragments. Electric fly killers work well at entrances, storage areas and back-of-house spaces away from open food.",
  },
];

export const washroomFaqs: readonly CategoryFaq[] = [
  {
    question: "What washroom supplies do you provide in bulk?",
    answer:
      "We supply tissue and jumbo roll dispensers, Z-fold paper towel dispensers, automatic and stainless steel soap dispensers, automatic sanitizer dispensers, jet and automatic hand dryers, air freshener dispensers and shoe cover dispensers. Refills for soap, tissues and fragrance are also available.",
  },
  {
    question: "Should I choose a hand dryer or paper towels for my washroom?",
    answer:
      "Hand dryers suit high-traffic offices, malls and airports where you want to cut paper waste and refill work. Paper towels are useful in food areas and healthcare settings. Many sites install both. Our jet hand dryer with HEPA filtration is about ₹8,200, and the Z-fold paper towel dispenser is about ₹1,280.",
  },
  {
    question: "Do you offer regular refill supply for dispensers?",
    answer:
      "Yes. We offer a monthly washroom refill bundle for tissues, soap, sanitizer and air fresheners, and a quarterly refill supply contract for larger sites. Individual soap refill cartridges, tissue roll bundles and fragrance refills are also available.",
  },
  {
    question: "What is the lead time for washroom products?",
    answer:
      "Standard washroom orders usually take 3–5 days. Share your product list and quantities and we will send a written quotation with wholesale pricing.",
  },
];

export const wasteFaqs: readonly CategoryFaq[] = [
  {
    question: "Which stainless steel dustbin is right for my site?",
    answer:
      "Pedal bins are best where hands-free disposal matters, such as hospitals and offices. Swing bins suit malls, factories and lobbies. Perforated bins work well indoors and outdoors. Our stainless steel dustbins are available in capacities from 5 litres to 70 litres.",
  },
  {
    question: "What is the difference between SS202 and SS304 dustbins?",
    answer:
      "Both are stainless steel. SS304 resists corrosion better and is preferred for wet, outdoor or hygiene-critical areas. SS202 is a more economical option for dry indoor use. Tell us where the bin will be used and we will suggest the right grade.",
  },
  {
    question: "Do you supply housekeeping trolleys?",
    answer:
      "Yes. We supply a heavy-duty double bucket wringer trolley (2 × 20 litres) for hotels and large facilities, and a compact single bucket wringer trolley (20 litres) for small offices, retail stores and schools.",
  },
  {
    question: "What is the minimum order for dustbins?",
    answer:
      "Most stainless steel dustbins have a minimum order of 10 pieces. Bulk orders usually take 5–7 days. Contact us for wholesale pricing and availability.",
  },
];

export const chemicalsFaqs: readonly CategoryFaq[] = [
  {
    question: "Which cleaning chemicals do you supply?",
    answer:
      "We supply hospital-grade disinfectant, floor cleaner concentrate and glass & surface cleaner, each in 5 litre packs. Bulk orders and custom packaging are available.",
  },
  {
    question: "Where is the hospital-grade disinfectant used?",
    answer:
      "It is a broad-spectrum disinfectant concentrate based on BKC and QAC, suited to hospitals, clinics and pharma environments. Follow the dilution guidance on the label for your use.",
  },
  {
    question: "Can the floor cleaner be used on marble?",
    answer:
      "Yes. Our floor cleaner concentrate is low-foam and safe on marble and tiles. It works with auto-scrubbers and manual mopping.",
  },
  {
    question: "How quickly can cleaning chemicals be supplied?",
    answer:
      "Stock is usually available within 2–3 days. Share your monthly requirement and we will quote wholesale rates.",
  },
];

export const outdoorFaqs: readonly CategoryFaq[] = [
  {
    question: "Stainless steel or FRP segregation bins — which should I choose?",
    answer:
      "Stainless steel bins have a premium finish and suit offices, hospitals and commercial entrances. FRP bins are a lighter, more economical option for campuses, malls and public spaces. Both are available in 2-in-1 and 3-in-1 configurations.",
  },
  {
    question: "What is the price of outdoor segregation bins?",
    answer:
      "Stainless steel 2-in-1 bins are about ₹16,541 and 3-in-1 bins about ₹24,812. FRP 2-in-1 bins are about ₹11,250 and FRP 3-in-1 bins about ₹16,500. Final pricing depends on the model, size and quantity.",
  },
  {
    question: "Can the bins be customised?",
    answer:
      "Yes. Custom colour coding, waste labels, dimensions and other specification changes are available on request. Confirm capacity, material and quantity when you ask for a quote.",
  },
];

export const feminineHygieneFaqs: readonly CategoryFaq[] = [
  {
    question: "Which types of sanitary napkin vending machines are available?",
    answer:
      "We supply manual, coin-operated, automatic and UPI-based sanitary napkin vending machines with a powder-coated MS body. Approximate prices range from ₹6,500 to ₹12,500 depending on the type.",
  },
  {
    question: "What is a sanitary napkin incinerator?",
    answer:
      "It is a coil-based unit that disposes of used sanitary napkins inside the ladies washroom. Our models handle 100 to 1,000 pads per day and come with a duct pipe for odour and smoke control. Approximate prices range from ₹6,200 to ₹9,500.",
  },
  {
    question: "Do you supply sanitary pads in bulk?",
    answer:
      "Yes. We supply organic cotton sanitary pads in sizes from S to XXL, suitable for retail, institutional supply and vending machine refills. The minimum order is 100 pads.",
  },
  {
    question: "Where are these feminine hygiene products used?",
    answer:
      "They are used in ladies washrooms of offices, schools, colleges, malls, hotels, factories and other institutions. Standard orders usually take 3–5 days.",
  },
];

export const categoryFaqs: Readonly<Record<string, CategoryFaqBlock>> = {
  washroom: { title: "Washroom supplies FAQs", faqs: washroomFaqs },
  waste: { title: "Dustbin & trolley FAQs", faqs: wasteFaqs },
  chemicals: { title: "Cleaning chemicals FAQs", faqs: chemicalsFaqs },
  outdoor: { title: "Outdoor segregation bin FAQs", faqs: outdoorFaqs },
  "feminine-hygiene": { title: "Feminine hygiene FAQs", faqs: feminineHygieneFaqs },
  "pvc-curtains": {
    title: "PVC curtain & air curtain FAQs",
    faqs: [...pvcCurtainFaqs, ...airCurtainFaqs, ...flyControlFaqs],
  },
};
