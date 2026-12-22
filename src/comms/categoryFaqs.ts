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

export const categoryFaqs: Readonly<Record<string, CategoryFaqBlock>> = {
  "pvc-curtains": {
    title: "PVC curtain & air curtain FAQs",
    faqs: [...pvcCurtainFaqs, ...airCurtainFaqs, ...flyControlFaqs],
  },
};
