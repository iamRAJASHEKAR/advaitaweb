import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import "./CommercialKitchenPage.css";
import "../ClosingCtaSection/ClosingCtaSection.css";
import { strings } from "../../comms/strings";
import { catalogData, catalogUrl } from "../../comms/comms";
import { clients } from "../../comms/clients";
import { paths, categoryUrl } from "../../routes/paths";
import {
  commercialKitchenFaqs,
  useCommercialKitchenJsonLd,
} from "../../seo/useCommercialKitchenJsonLd";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import equipmentImg from "../../assets/cutlery-commercial.webp";
import cutleryImg from "../../assets/cutlery-proffesiona.webp";
import utilityImg from "../../assets/cutlery_utility.webp";
import worktableImg from "../../assets/images/commercial-kitchen/kitchen-worktable.jpg";
import prepTableImg from "../../assets/images/commercial-kitchen/prep-kitchen.jpg";
import racksImg from "../../assets/images/commercial-kitchen/ss-storage-racks.jpg";
import utensilsImg from "../../assets/images/commercial-kitchen/ss-utensils.jpg";
import dishwashingImg from "../../assets/images/commercial-kitchen/gn-pans-accessories.jpg";
import cookingImg from "../../assets/images/commercial-kitchen/category-card.jpg";

type CommercialKitchenPageProps = {
  onEnquire: (context?: { categoryId?: string; productId?: string }) => void;
};

const kitchenEnquiryContext = { categoryId: "commercial-kitchen-solutions" } as const;

/** Product carousel cards — ids ss-equipment / utility / cutlery are JSON-LD anchors. */
const productCards = [
  {
    id: "ss-equipment",
    title: "Stainless Steel Kitchen Equipment",
    image: equipmentImg,
    imageAlt: "Commercial kitchen with stainless steel work tables, racks and cooking line",
    to: paths.stainlessSteelKitchenEquipmentBengaluru,
  },
  {
    id: "work-tables",
    title: "SS304 Work Tables",
    image: worktableImg,
    imageAlt: "Stainless steel SS304 commercial kitchen work table with undershelf",
    to: paths.customCommercialKitchenEquipment,
  },
  {
    id: "prep-tables",
    title: "Preparation Tables",
    image: prepTableImg,
    imageAlt: "Stainless steel preparation table with backsplash",
    to: paths.commercialKitchenEquipmentBengaluru,
  },
  {
    id: "storage-racks",
    title: "SS Storage Racks & Shelves",
    image: racksImg,
    imageAlt: "Stainless steel storage rack on wheels and wall shelves",
    to: paths.hotelKitchenEquipmentBengaluru,
  },
  {
    id: "utility",
    title: "Kitchen Utility Products",
    image: utilityImg,
    imageAlt: "Kitchen utility products — food containers, GN pans and storage bins",
    to: paths.commercialKitchenUtilityEquipment,
  },
  {
    id: "dishwashers",
    title: "Commercial Dishwashers",
    image: dishwashingImg,
    imageAlt: "Commercial kitchen dishwashing station",
    to: paths.commercialDishwasherSupplierBengaluru,
  },
  {
    id: "utensils",
    title: "Commercial Kitchen Utensils",
    image: cookingImg,
    imageAlt: "Stainless steel pots and utensils on a commercial cooking range",
    to: paths.commercialKitchenUtensilsSupplier,
  },
  {
    id: "cutlery",
    title: "Cutlery & Tableware",
    image: utensilsImg,
    imageAlt: "Stainless steel spoons, forks and knives in GN pans",
    to: paths.stainlessSteelCutlerySupplierBengaluru,
  },
  {
    id: "glassware",
    title: "Hotel Glassware & Dining",
    image: cutleryImg,
    imageAlt: "Hotel dining table set with glassware, plates and cutlery",
    to: paths.hotelGlasswareSupplierBengaluru,
  },
] as const;

const productRanges = [
  {
    id: "range-equipment",
    title: "Stainless Steel Commercial Kitchen Equipment",
    whatsappInterest: "Kitchen equipment",
    description:
      "Kitchen equipment supplier in Bangalore for SS304 work tables, sinks, racks and fabrication products used in professional food preparation areas.",
    products: [
      "SS304 Work Tables",
      "Stainless Steel Preparation Tables",
      "Commercial Kitchen Sinks",
      "SS Storage Racks",
      "SS Wall Shelves",
      "Stainless Steel Cabinets",
      "Dishwashing Tables",
      "Kitchen Trolleys",
      "Vegetable Washing Sinks",
      "SS Drainage Systems",
    ],
  },
  {
    id: "range-utility",
    title: "Kitchen Utility Products & Accessories",
    whatsappInterest: "Kitchen utility products",
    description:
      "Kitchen utility products supplier in Bengaluru for food containers, GN pans, trays, bins and accessories used in prep, storage and serving workflows.",
    products: [
      "Food Storage Containers",
      "Stainless Steel GN Pans",
      "Kitchen Dustbins",
      "Food Serving Trays",
      "Dish Drying Racks",
      "Vegetable Washing Baskets",
      "Stainless Steel Containers",
      "Kitchen Waste Bins",
      "Storage Shelves",
      "Kitchen Utility Trolleys",
    ],
  },
  {
    id: "range-cutlery",
    title: "Cutlery & Tableware",
    whatsappInterest: "Cutlery and tableware",
    description:
      "Cutlery supplier in Bangalore & Bengaluru for stainless steel plates, bowls, spoons, forks, glassware, trays and hotel tableware.",
    products: [
      "Stainless Steel Plates",
      "Stainless Steel Bowls",
      "Spoons and Forks",
      "Serving Spoons",
      "Stainless Steel Tumblers",
      "Buffet Serving Equipment",
      "Food Serving Trays",
      "Hotel Tableware",
    ],
  },
] as const;

function IndustryIcon({ children }: { children: ReactNode }) {
  return (
    <span className="cks-industry__icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

const industries: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: "Hotels & Resorts",
    description:
      "Work tables, sinks, storage and hotel tableware for guest kitchens, banquets and room service.",
    icon: (
      <>
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-6h6v6" />
        <path d="M7 10h.01M17 10h.01" />
      </>
    ),
  },
  {
    title: "Hospitals & Healthcare",
    description:
      "Hygienic stainless steel equipment, GN pans and serving trays for hospital kitchens and patient dining.",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
  },
  {
    title: "Restaurants & Cafeterias",
    description:
      "Preparation tables, dishwashing stations and cutlery that keep busy kitchens and dining halls running.",
    icon: (
      <>
        <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10" />
        <path d="M17 3c-2 2-2 6 0 8v10" />
      </>
    ),
  },
  {
    title: "Corporate Offices",
    description:
      "Cafeteria equipment, food containers and tableware for staff canteens and corporate dining.",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-4h4v4" />
      </>
    ),
  },
  {
    title: "Educational Institutions",
    description:
      "Durable mess and canteen supplies for schools, colleges and hostels, available in bulk quantities.",
    icon: (
      <>
        <path d="M2 9l10-5 10 5-10 5z" />
        <path d="M6 11v5c3 2 9 2 12 0v-5" />
      </>
    ),
  },
  {
    title: "Industrial Canteens & Catering",
    description:
      "High-volume kitchen equipment, trolleys and serving ware for factories and catering operations.",
    icon: (
      <>
        <path d="M3 21V10l6 4V10l6 4V6h6v15z" />
        <path d="M7 17h2M12 17h2" />
      </>
    ),
  },
];

const whyChoose = [
  {
    title: "Quality Materials",
    description:
      "Products sourced with attention to material quality, durability and suitability for commercial applications.",
  },
  {
    title: "B2B Supply Solutions",
    description: "Focused on bulk requirements, institutional procurement and commercial projects.",
  },
  {
    title: "Multiple Product Categories",
    description:
      "Kitchen equipment, utility products, tableware and hygiene supplies under one supplier.",
  },
  {
    title: "Reliable Coordination",
    description: "Support with product selection, quotations, order coordination and delivery.",
  },
] as const;

const relatedSolutions = [
  { label: "Commercial Kitchen Equipment Bengaluru", to: paths.commercialKitchenEquipmentBengaluru },
  { label: "Stainless Steel Kitchen Equipment", to: paths.stainlessSteelKitchenEquipmentBengaluru },
  { label: "Custom Commercial Kitchen Equipment", to: paths.customCommercialKitchenEquipment },
  { label: "Hotel Kitchen Equipment Bengaluru", to: paths.hotelKitchenEquipmentBengaluru },
  { label: "Stainless Steel Cutlery Supplier", to: paths.stainlessSteelCutlerySupplierBengaluru },
  { label: "Hotel Glassware Supplier", to: paths.hotelGlasswareSupplierBengaluru },
  { label: "Kitchen Utility Equipment", to: paths.commercialKitchenUtilityEquipment },
  { label: "Commercial Dishwasher Supplier", to: paths.commercialDishwasherSupplierBengaluru },
  { label: "Spoon Sterilizer Supplier", to: paths.spoonSterilizerSupplierBengaluru },
  { label: "Commercial Kitchen Utensils", to: paths.commercialKitchenUtensilsSupplier },
  { label: "Dustbins & Waste Management", to: categoryUrl("waste") },
  { label: "Washroom Hygiene Solutions", to: categoryUrl("washroom") },
  { label: "Bio-Medical Waste Management", to: paths.bioMedicalWasteSolutions },
] as const;

const faqs = commercialKitchenFaqs;

function DiscoverArrow() {
  return (
    <span className="cks-discover__arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

function splitMetric(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { number: value, suffix: "" };
  return { number: match[1], suffix: match[2].trim() };
}

export function CommercialKitchenPage({ onEnquire }: CommercialKitchenPageProps) {
  // Title/description/keywords/og:image come from App via getRouteSeo.
  useCommercialKitchenJsonLd();

  const whatsappUrl = buildWhatsAppUrl("Kitchen equipment");
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  const scrollCarousel = (direction: 1 | -1) => {
    const track = carouselRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".cks-product-card");
    const step = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    const maxScroll = track.scrollWidth - track.clientWidth;
    let target = track.scrollLeft + direction * step;
    if (target > maxScroll + 4) target = 0;
    if (target < -4) target = maxScroll;
    track.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <article className="cks-page">
      {/* Hero — split intro */}
      <section className="cks-band cks-hero" aria-labelledby="cks-hero-title">
        <div className="cks-container cks-hero__grid">
          <div className="cks-hero__copy">
            <h1 id="cks-hero-title" className="cks-hero__title">
              Kitchen Equipment &amp; Cutlery Supplier
            </h1>
            <p className="cks-hero__subtitle">
              Wholesale SS304 kitchen equipment, utilities and tableware for hotels, hospitals,
              restaurants and institutional kitchens in Bangalore / Bengaluru, with pan-India
              dispatch on confirmed orders.
            </p>
            <div className="cks-hero__actions">
              <button
                type="button"
                className="btn btn--primary cks-btn"
                onClick={() => onEnquire(kitchenEnquiryContext)}
              >
                Enquire Now
              </button>
              <a
                className="btn btn--whatsapp cks-btn"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="cks-hero__media">
            <img
              src={equipmentImg}
              alt="Complete commercial kitchen solutions — stainless steel kitchen equipment, utensils and storage"
              width={1280}
              height={720}
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="cks-band cks-about" aria-labelledby="cks-about-title">
        <div className="cks-container cks-center cks-about__inner">
          <p className="cks-kicker">Who we are</p>
          <h2 id="cks-about-title" className="cks-heading">
            Complete Commercial Kitchen Solutions.
          </h2>
          <p className="cks-lead">
            <strong>A trusted kitchen supply partner for more than 15 years</strong>
            <br />
            Advaita Hygiene Solutions supplies stainless steel kitchen equipment, kitchen utility
            products, cutlery and tableware for hotels, hospitals, restaurants, canteens and
            catering businesses across Bengaluru and India.
          </p>
          <a href="#cks-products" className="cks-discover">
            <DiscoverArrow />
            Explore our kitchen products
          </a>
        </div>
      </section>

      {/* Our products */}
      <section
        id="cks-products"
        className="cks-band cks-band--warm cks-products"
        aria-labelledby="cks-products-title"
      >
        <div className="cks-container">
          <div className="cks-center cks-section-head">
            <p className="cks-kicker">Our product range</p>
            <h2 id="cks-products-title" className="cks-heading">
              Our Products
            </h2>
            <p className="cks-lead">
              Kitchen equipment, utility products and cutlery &amp; tableware from one Bangalore /
              Bengaluru supplier. Share your requirement list for a written quotation.
            </p>
          </div>

          <div className="cks-carousel" aria-roledescription="carousel" aria-label="Kitchen products">
            <div className="cks-carousel__track" ref={carouselRef}>
              {productCards.map((card) => (
                <article key={card.id} id={card.id} className="cks-product-card">
                  <Link to={card.to} className="cks-product-card__media" tabIndex={-1} aria-hidden="true">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      width={640}
                      height={420}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <h3 className="cks-product-card__title">{card.title}</h3>
                  <Link to={card.to} className="cks-discover">
                    <DiscoverArrow />
                    Discover
                    <span className="cks-sr-only"> {card.title}</span>
                  </Link>
                </article>
              ))}
            </div>
            <div className="cks-carousel__controls">
              <button
                type="button"
                className="cks-carousel__btn"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous products"
              >
                ‹
              </button>
              <button
                type="button"
                className="cks-carousel__btn"
                onClick={() => scrollCarousel(1)}
                aria-label="Next products"
              >
                ›
              </button>
            </div>
          </div>

          <div className="cks-ranges">
            {productRanges.map((range) => (
              <section key={range.id} className="cks-range" aria-labelledby={range.id}>
                <h3 id={range.id} className="cks-range__title">
                  {range.title}
                </h3>
                <p className="cks-range__desc">{range.description}</p>
                <ul className="cks-range__list">
                  {range.products.map((product) => (
                    <li key={product}>{product}</li>
                  ))}
                </ul>
                <div className="cks-range__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => onEnquire(kitchenEnquiryContext)}
                  >
                    Request quotation
                  </button>
                  <a
                    className="btn btn--whatsapp btn--sm"
                    href={buildWhatsAppUrl(range.whatsappInterest)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="cks-band cks-industries" aria-labelledby="cks-industries-title">
        <div className="cks-container">
          <div className="cks-center cks-section-head">
            <h2 id="cks-industries-title" className="cks-heading cks-heading--inverse">
              Industries We Serve
            </h2>
          </div>
          <div className="cks-industries__grid">
            {industries.map((industry) => (
              <div key={industry.title} className="cks-industry">
                <div className="cks-industry__head">
                  <IndustryIcon>{industry.icon}</IndustryIcon>
                  <h3 className="cks-industry__title">{industry.title}</h3>
                </div>
                <p className="cks-industry__desc">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="cks-band cks-band--warm cks-why" aria-labelledby="cks-why-title">
        <div className="cks-container">
          <div className="cks-center cks-section-head">
            <p className="cks-kicker">Why Advaita Hygiene Solutions</p>
            <h2 id="cks-why-title" className="cks-heading">
              Why Choose Advaita Hygiene Solutions
            </h2>
            <p className="cks-lead">
              We support commercial and institutional kitchens with dependable supply, competitive
              wholesale pricing and clear written quotations — from a single work table to a full
              kitchen setup.
            </p>
          </div>

          <div className="cks-stats">
            {catalogData.trustMetrics.map((metric) => {
              const { number, suffix } = splitMetric(metric.value);
              return (
                <div key={metric.label} className="cks-stat">
                  <p className="cks-stat__value">
                    {number}
                    {suffix ? <span className="cks-stat__suffix">{suffix}</span> : null}
                  </p>
                  <p className="cks-stat__label">{metric.label}</p>
                </div>
              );
            })}
          </div>

          <div className="cks-why__grid">
            {whyChoose.map((item) => (
              <div key={item.title} className="cks-why__item">
                <h3 className="cks-why__title">{item.title}</h3>
                <p className="cks-why__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      {clients.length > 0 ? (
        <section className="cks-band cks-clients" aria-labelledby="cks-clients-title">
          <div className="cks-container">
            <div className="cks-center cks-section-head">
              <h2 id="cks-clients-title" className="cks-heading">
                Our Clients
              </h2>
            </div>
            <ul className="cks-clients__grid">
              {clients.map((client) => (
                <li key={client.id} className="cks-client">
                  {client.logo ? (
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="cks-client__name">{client.name}</span>
                  )}
                  {client.logo && client.showName ? (
                    <span className="cks-client__name">{client.name}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* CTA bar */}
      <section className="cks-cta-bar" aria-labelledby="cks-cta-title">
        <div className="cks-container cks-cta-bar__inner">
          <div>
            <h2 id="cks-cta-title" className="cks-cta-bar__title">
              Need more information about our commercial kitchen products?
            </h2>
            <p className="cks-cta-bar__sub">
              Setting up a new kitchen or sourcing in bulk — we will help with suitable options
              and a written quotation.
            </p>
          </div>
          <div className="cks-cta-bar__actions">
            <a
              className="btn btn--primary cks-btn"
              href={catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Catalogue
            </a>
            <button
              type="button"
              className="btn cks-btn cks-btn--inverse"
              onClick={() => onEnquire(kitchenEnquiryContext)}
            >
              Request a Quote
            </button>
            <a className="cks-cta-bar__call" href={`tel:${strings.header.phone}`}>
              Call {strings.header.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="cks-band cks-related" aria-labelledby="cks-related-title">
        <div className="cks-container">
          <div className="cks-center cks-section-head">
            <p className="cks-kicker">Related solutions</p>
            <h2 id="cks-related-title" className="cks-heading">
              Explore Kitchen Categories &amp; Facility Solutions
            </h2>
          </div>
          <ul className="cks-related__list">
            {relatedSolutions.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="cks-related__link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="cks-band cks-band--warm cks-faq" aria-labelledby="cks-faq-title">
        <div className="cks-container">
          <div className="cks-center cks-section-head">
            <p className="cks-kicker">FAQ</p>
            <h2 id="cks-faq-title" className="cks-heading">
              Commercial kitchen equipment — FAQs
            </h2>
          </div>
          <div className="cks-faq__list">
            {faqs.map((faq) => (
              <details key={faq.question} className="cks-faq__item">
                <summary className="cks-faq__question">{faq.question}</summary>
                <p className="cks-faq__answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
