import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CommercialKitchenPage.css";
import "../HeroSlider/HeroSlider.css";
import "../WhyChooseSection/WhyChooseSection.css";
import "../IndustriesSection/IndustriesSection.css";
import "../ClosingCtaSection/ClosingCtaSection.css";
import { strings } from "../../comms/strings";
import { paths, categoryUrl } from "../../routes/paths";
import { getRouteSeo } from "../../seo/pageSeo";
import { usePageSeo } from "../../seo/usePageSeo";
import {
  commercialKitchenFaqs,
  useCommercialKitchenJsonLd,
} from "../../seo/useCommercialKitchenJsonLd";
import { siteUrl } from "../../seo/siteMeta";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import slideCommercialImg from "../../assets/cutlery-commercial.webp";
import slideProfessionalImg from "../../assets/cutlery-proffesiona.webp";
import slideUtilityImg from "../../assets/cutlery_utility.webp";

/** List thumbnails matched to each category’s product range */
const equipmentImg = slideCommercialImg;
const utilityImg = slideUtilityImg;
const cutleryImg = slideProfessionalImg;

type CommercialKitchenPageProps = {
  onEnquire: (context?: { categoryId?: string; productId?: string }) => void;
};

const kitchenEnquiryContext = { categoryId: "commercial-kitchen-solutions" } as const;

/** Match home HeroSlider timing ..*/
const HERO_INTERVAL_MS = 8000;

const heroSlides = [
  {
    id: "complete",
    title: "Commercial Kitchen Equipment & Solutions",
    subtitle:
      "Wholesale SS304 kitchen equipment, utilities and tableware for hotels, hospitals, restaurants and institutional kitchens in Bangalore / Bengaluru, with pan-India dispatch on confirmed orders.",
    image: slideCommercialImg,
    imageAlt:
      "Complete kitchen and cutlery solutions — stainless steel kitchen equipment, utensils, cutlery and tableware",
    imageClass: "cks-hero-image--kitchen",
  },
  {
    id: "cutlery",
    title: "Cutlery Items for Professional Dining",
    subtitle:
      "Glassware, fancy plates, spoons, custom trays, juice jars and hotel tableware — supplied for bulk dining and institutional service.",
    image: slideProfessionalImg,
    imageAlt:
      "Cutlery items for professional dining — glassware, fancy plates, spoons, custom trays and juice jars",
    imageClass: "cks-hero-image--cutlery",
  },
  {
    id: "utility",
    title: "Kitchen Utility Products",
    subtitle:
      "Commercial fridges, dishwashers, food containers and utility bins — practical back-of-house products for busy institutional kitchens.",
    image: slideUtilityImg,
    imageAlt:
      "Kitchen utility products — commercial fridge, dishwasher, food containers and utility bins",
    imageClass: "cks-hero-image--utility",
  },
] as const;

const productCategories = [
  {
    id: "ss-equipment",
    title: "Stainless Steel Commercial Kitchen Equipment",
    whatsappInterest: "Kitchen equipment",
    description:
      "Kitchen equipment supplier in Bangalore for SS304 work tables, sinks, racks and fabrication products used in professional food preparation areas.",
    image: equipmentImg,
    imageAlt:
      "Commercial kitchen equipment — stainless steel prep tables, cooking range, refrigerators and storage racks",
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
    id: "utility",
    title: "Kitchen Utility Products & Accessories",
    whatsappInterest: "Kitchen utility products",
    description:
      "Kitchen utility products supplier in Bengaluru for food containers, GN pans, trays, bins and accessories used in prep, storage and serving workflows.",
    image: utilityImg,
    imageAlt:
      "Kitchen utility products — food containers, GN pans, storage bins, prep tables and dishwashing station",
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
    id: "cutlery",
    title: "Cutlery & Tableware",
    whatsappInterest: "Cutlery and tableware",
    description:
      "Cutlery supplier in Bangalore & Bengaluru for stainless steel plates, bowls, spoons, forks, glassware, trays and hotel tableware.",
    image: cutleryImg,
    imageAlt:
      "Cutlery and tableware — plates, bowls, spoons, forks, glassware, trays and juice jars",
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

const whyChoose = [
  {
    title: "Quality Materials",
    description:
      "Products sourced with attention to material quality, durability and suitability for commercial applications.",
  },
  {
    title: "B2B Supply Solutions",
    description:
      "Focused on bulk requirements, institutional procurement and commercial projects.",
  },
  {
    title: "Multiple Product Categories",
    description:
      "Kitchen equipment, utility products, tableware and hygiene supplies under one supplier.",
  },
  {
    title: "Reliable Coordination",
    description:
      "Support with product selection, quotations, order coordination and delivery.",
  },
] as const;

const industries = [
  "Hotels & Resorts",
  "Hospitals & Healthcare",
  "Restaurants & Cafeterias",
  "Corporate Offices",
  "Educational Institutions",
  "Industrial Canteens",
  "Catering Services",
] as const;

const relatedSolutions = [
  {
    label: "Commercial Kitchen Equipment Bengaluru",
    to: paths.commercialKitchenEquipmentBengaluru,
  },
  {
    label: "Stainless Steel Kitchen Equipment",
    to: paths.stainlessSteelKitchenEquipmentBengaluru,
  },
  {
    label: "Custom Commercial Kitchen Equipment",
    to: paths.customCommercialKitchenEquipment,
  },
  {
    label: "Hotel Kitchen Equipment Bengaluru",
    to: paths.hotelKitchenEquipmentBengaluru,
  },
  {
    label: "Stainless Steel Cutlery Supplier",
    to: paths.stainlessSteelCutlerySupplierBengaluru,
  },
  {
    label: "Hotel Glassware Supplier",
    to: paths.hotelGlasswareSupplierBengaluru,
  },
  {
    label: "Kitchen Utility Equipment",
    to: paths.commercialKitchenUtilityEquipment,
  },
  {
    label: "Commercial Dishwasher Supplier",
    to: paths.commercialDishwasherSupplierBengaluru,
  },
  {
    label: "Spoon Sterilizer Supplier",
    to: paths.spoonSterilizerSupplierBengaluru,
  },
  {
    label: "Commercial Kitchen Utensils",
    to: paths.commercialKitchenUtensilsSupplier,
  },
  { label: "Dustbins & Waste Management", to: categoryUrl("waste") },
  { label: "Washroom Hygiene Solutions", to: categoryUrl("washroom") },
  { label: "Bio-Medical Waste Management", to: paths.bioMedicalWasteSolutions },
] as const;

const faqs = commercialKitchenFaqs;

function categoryWhatsAppUrl(interest: string) {
  return buildWhatsAppUrl(interest);
}

export function CommercialKitchenPage({ onEnquire }: CommercialKitchenPageProps) {
  const pageSeo = getRouteSeo(paths.commercialKitchenSolutions);
  usePageSeo({
    ...pageSeo,
    keywords:
      "cutlery supplier in Bangalore, cutlery supplier in Bengaluru, commercial kitchen equipment supplier in Bangalore, kitchen equipment supplier Bengaluru, kitchen utility products supplier Bangalore, stainless steel cutlery Bangalore, SS304 kitchen work table, commercial kitchen sinks, hotel tableware supplier Bangalore, wholesale kitchen equipment Bengaluru",
    imageUrl: `${siteUrl}/images/commercial-kitchen/ss-kitchen-equipment.jpg`,
  });
  useCommercialKitchenJsonLd();

  const whatsappUrl = buildWhatsAppUrl("Kitchen equipment");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, HERO_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [isPaused]);


  const scrollToProducts = () => {
    document.getElementById("cks-products")?.scrollIntoView({ behavior: "smooth" });
  };

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <article className="cks-page">
      {/* Same layout/behavior as home HeroSlider */}
      <section
        className="hero shell cks-hero"
        aria-roledescription="carousel"
        aria-label="Commercial kitchen solutions highlights"
      >
        <div
          className="hero-slider-container"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {heroSlides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.id}
                className={`hero-slide${isActive ? " hero-slide--active" : ""}`}
                aria-hidden={!isActive}
              >
                <div className="hero-wrapper">
                  <div className={`hero-image ${slide.imageClass}`}>
                    <img
                      src={slide.image}
                      alt={isActive ? slide.imageAlt : ""}
                      width={1600}
                      height={900}
                      fetchPriority={index === 0 ? "high" : "low"}
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>
                  <div className="hero-content">
                    {/* One stable H1 for SEO; other slides use h2 */}
                    {index === 0 ? (
                      <h1 id="cks-hero-title" className="hero__title">
                        Kitchen Equipment &amp; Cutlery Supplier
                      </h1>
                    ) : (
                      <h2 className="hero__title">{slide.title}</h2>
                    )}
                    <p className="hero__subtitle">{slide.subtitle}</p>
                    <div className="hero__cta">
                      <button
                        type="button"
                        className="btn btn--primary btn--lg"
                        onClick={() => onEnquire(kitchenEnquiryContext)}
                        tabIndex={isActive ? 0 : -1}
                      >
                        Enquire Now
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline btn--lg"
                        onClick={scrollToProducts}
                        tabIndex={isActive ? 0 : -1}
                      >
                        Explore Products
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="hero-controls">
            <button
              type="button"
              className="hero-arrow hero-arrow--prev"
              onClick={prevSlide}
              aria-label={strings.hero.ariaPrev}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-arrow hero-arrow--next"
              onClick={nextSlide}
              aria-label={strings.hero.ariaNext}
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* Categories — catalogue rows, not shop cards */}
      <section
        id="cks-products"
        className="shell section section--alt cks-categories"
        aria-labelledby="cks-categories-title"
      >
        <div className="section__header">
          <div>
            <p className="eyebrow">Product categories</p>
            <h2 id="cks-categories-title" className="section__title">
              Kitchen Equipment, Utility Products &amp; Cutlery Supply
            </h2>
            <p className="section__body">
              Three wholesale ranges from a Bangalore / Bengaluru supplier — kitchen equipment,
              kitchen utility products and cutlery &amp; tableware. Share your requirement list for a
              written quotation.
            </p>
          </div>
        </div>

        <div className="cks-category-list">
          {productCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="cks-category"
              aria-labelledby={`cks-cat-${category.id}`}
            >
              <div className="cks-category__thumb">
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  width={640}
                  height={480}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="cks-category__body">
                <h3 id={`cks-cat-${category.id}`} className="cks-category__title">
                  {category.title}
                </h3>
                <p className="cks-category__desc">{category.description}</p>
                <ul className="list list--bullets cks-product-list">
                  {category.products.map((product) => (
                    <li key={product}>{product}</li>
                  ))}
                </ul>
                <div className="cks-category__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => onEnquire(kitchenEnquiryContext)}
                  >
                    Request quotation
                  </button>
                  <a
                    className="btn btn--whatsapp btn--sm"
                    href={categoryWhatsAppUrl(category.whatsappInterest)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </section>
          ))}
        </div>
      </section>

      {/* Why — reuse differentiator card language */}
      <section className="shell section cks-why" aria-labelledby="cks-why-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Why Advaita Hygiene Solutions</p>
            <h2 id="cks-why-title" className="section__title">
              Why Choose Advaita Hygiene Solutions for Commercial Kitchen Solutions?
            </h2>
          </div>
        </div>
        <div className="grid grid--2 cks-why__grid">
          {whyChoose.map((item) => (
            <article key={item.title} className="card card--differentiator">
              <h3 className="diff-title">{item.title}</h3>
              <p className="diff-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Industries — same badge system as home */}
      <section
        className="shell section section--alt industries-section cks-industries"
        aria-labelledby="cks-industries-title"
      >
        <div className="section__header">
          <div>
            <p className="eyebrow">Industries we serve</p>
            <h2 id="cks-industries-title" className="section__title">
              Built for Commercial &amp; Institutional Kitchens
            </h2>
          </div>
        </div>
        <div className="grid grid--industry">
          {industries.map((name) => (
            <div key={name} className="industry-badge">
              <p className="industry-name">{name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bulk enquiry — navy closing block (site pattern) */}
      <section className="cks-enquiry-wrap" aria-labelledby="cks-enquiry-title">
        <div className="shell section section--closing cks-enquiry">
          <div className="closing-cta-block">
            <h2 id="cks-enquiry-title">Looking for Reliable Commercial Kitchen Equipment?</h2>
            <p className="closing-subtext">
              Whether you are setting up a new commercial kitchen, upgrading an existing facility or
              sourcing kitchen utility products in bulk, Advaita Hygiene Solutions can help with suitable product
              options and supply requirements.
            </p>
            <div className="closing-cta">
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => onEnquire(kitchenEnquiryContext)}
              >
                Request a Quote
              </button>
              <a
                className="btn btn--whatsapp btn--lg"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Enquiry
              </a>
              <a className="btn btn--outline btn--lg cks-enquiry__call" href={`tel:${strings.header.phone}`}>
                Call {strings.header.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="shell section cks-related" aria-labelledby="cks-related-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Related solutions</p>
            <h2 id="cks-related-title" className="section__title">
              Explore Kitchen Categories &amp; Facility Solutions
            </h2>
          </div>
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
      </section>

      {/* FAQ */}
      <section className="shell section section--alt cks-faq" aria-labelledby="cks-faq-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="cks-faq-title" className="section__title">
              Commercial kitchen equipment — FAQs
            </h2>
          </div>
        </div>
        <div className="cks-faq__list">
          {faqs.map((faq) => (
            <details key={faq.question} className="cks-faq__item">
              <summary className="cks-faq__question">{faq.question}</summary>
              <p className="cks-faq__answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
