import { useEffect, useState } from "react";
import type { Product } from "../../comms/types";
import { formatProductPrice } from "../../comms/productPricing";
import {
  getBioMedicalSeoRouteById,
  type BioMedicalSeoRoute,
} from "../../comms/seoRoutesData";
import {
  bioMedicalLandingShared,
  getBioMedicalLandingProducts,
} from "../../comms/bioMedicalLandingContent";
import { paths } from "../../routes/paths";
import { BioMedicalExploreStrip } from "../BioMedicalExploreStrip/BioMedicalExploreStrip";
import "../BioMedicalExploreStrip/BioMedicalExploreStrip.css";
import "../KitchenSeoLandingPage/KitchenSeoLandingPage.css";
import "../WhyChooseSection/WhyChooseSection.css";
import "../IndustriesSection/IndustriesSection.css";
import { useBioMedicalSeoJsonLd } from "../../seo/useBioMedicalSeoJsonLd";
import { getRouteSeo } from "../../seo/pageSeo";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { NotFoundPage } from "../NotFoundPage/NotFoundPage";
import {
  LanderCategoryChips,
  LanderEnquirySection,
  LanderFaqSection,
  LanderHero,
  LanderIndustriesSection,
  LanderWhySection,
} from "../SeoLander";
import "./BioMedicalSeoPage.css";

type BioMedicalSeoPageProps = {
  routeId?: string;
  /** Use the ranking Bio Medical Waste Solutions page SEO + shared landing layout */
  ranking?: boolean;
  onGetQuote: () => void;
};

const SLIDE_MS = 5000;

const rankingRouteFallback: BioMedicalSeoRoute = {
  id: "bio-medical-waste-solutions-ranking",
  path: paths.bioMedicalWasteSolutions,
  navLabel: "Bio Medical Waste Solutions",
  primaryKeyword: "Bio Medical Waste Bins Bangalore",
  title: getRouteSeo(paths.bioMedicalWasteSolutions).title,
  description: getRouteSeo(paths.bioMedicalWasteSolutions).description,
  h1: "Bio Medical Waste Bins and Trolleys in Bangalore",
  intro:
    "We are a wholesale trader, dealer, and supplier of HDPE bio medical waste bins, bio medical waste bin trolleys, and biomedical sharps containers for hospitals in Bangalore / Bengaluru, with pan-India dispatch on confirmed orders.",
  keywords:
    "bio medical waste bins Bangalore, bio medical waste bins manufacturer Bengaluru, biomedical waste trolley Bangalore, bio medical waste trolley trader Bengaluru, hospital waste trolley Bangalore, colour coded BMW bins, bio medical waste bins supplier Bangalore",
  areaServed: ["Bengaluru", "Bangalore", "Karnataka", "India"],
  faqs: [
    {
      question: "What bio medical products do you supply?",
      answer:
        "Colour-coded bio medical waste bins, four-bin and three-bin bio medical waste trolleys, and sharps containers for hospitals, clinics and labs.",
    },
    {
      question: "Do you supply in Bengaluru and Bangalore?",
      answer:
        "Yes. Bengaluru / Bangalore is our primary market, with wholesale dispatch across India on confirmed orders.",
    },
    {
      question: "How do I get a wholesale quote?",
      answer:
        "Share bin sizes, trolley type, colours and delivery city — we respond with a B2B quotation from Advaita Hygiene Solutions.",
    },
  ],
};

function ProductRows({
  products,
  onEnquire,
  whatsappUrl,
}: {
  products: Product[];
  onEnquire: () => void;
  whatsappUrl: string;
}) {
  return (
    <div className="ksl-products">
      {products.map((product) => (
        <article key={product.id} className="ksl-product-row">
          <div className="ksl-product-row__thumb">
            <img
              src={product.images[0]}
              alt={product.name}
              width={640}
              height={480}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="ksl-product-row__body">
            <h3 className="ksl-product-row__title">{product.name}</h3>
            <p className="bmw-landing__price">{formatProductPrice(product)}</p>
            <p className="ksl-product-row__desc">{product.description}</p>
            <ul className="bmw-landing__feature-list">
              {product.features.slice(0, 4).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="ksl-product-row__actions">
              <button type="button" className="btn btn--ghost btn--sm" onClick={onEnquire}>
                Request quotation
              </button>
              <a
                className="btn btn--whatsapp btn--sm"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function HeroCarousel({ products }: { products: Product[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || products.length <= 1) return;
    const id = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused, products.length]);

  if (products.length === 0) return null;

  return (
    <figure
      className="ksl-hero__media bmw-landing__carousel"
      aria-roledescription="carousel"
      aria-label="Bio medical waste product highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {products.map((product, index) => (
        <img
          key={product.id}
          src={product.images[0]}
          alt={index === current ? product.name : ""}
          className={`bmw-landing__carousel-img${index === current ? " bmw-landing__carousel-img--active" : ""}`}
          width={960}
          height={720}
          fetchPriority={index === 0 ? "high" : "low"}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          aria-hidden={index !== current}
        />
      ))}
      <div className="bmw-landing__carousel-dots" role="tablist" aria-label="Carousel slides">
        {products.map((product, index) => (
          <button
            key={product.id}
            type="button"
            className={`bmw-landing__carousel-dot${index === current ? " bmw-landing__carousel-dot--active" : ""}`}
            aria-label={`Show ${product.name}`}
            aria-selected={index === current}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </figure>
  );
}

export function BioMedicalSeoPage({
  routeId,
  ranking = false,
  onGetQuote,
}: BioMedicalSeoPageProps) {
  const route = ranking
    ? rankingRouteFallback
    : getBioMedicalSeoRouteById(routeId ?? "") ?? null;

  const products = getBioMedicalLandingProducts();
  const shared = bioMedicalLandingShared;

  // Title/description/keywords come from App via getRouteSeo → seoRoutesData.
  useBioMedicalSeoJsonLd(route);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route?.id]);

  if (!route) {
    return <NotFoundPage resourceLabel="page" />;
  }

  const whatsappUrl = buildWhatsAppUrl(shared.whatsappTopic);

  return (
    <article className="ksl-page bmw-landing">
      <LanderHero
        eyebrow={route.primaryKeyword}
        title={route.h1}
        intro={route.intro}
        whatsappUrl={whatsappUrl}
        onEnquire={onGetQuote}
        media={<HeroCarousel products={products} />}
      />

      <section className="shell section ksl-products-section" aria-labelledby="bmw-products-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Product range</p>
            <h2 id="bmw-products-title" className="section__title">
              {shared.productsTitle}
            </h2>
            <p className="section__body">{shared.productsBody}</p>
          </div>
        </div>
        <ProductRows products={products} onEnquire={onGetQuote} whatsappUrl={whatsappUrl} />
      </section>

      <LanderCategoryChips titleId="bmw-nav-title" />

      <LanderIndustriesSection
        titleId="bmw-industries-title"
        title={shared.industriesTitle}
        body={shared.industriesBody}
        industries={shared.industries}
      />

      <LanderWhySection titleId="bmw-why-title" title={shared.whyTitle} items={shared.whyItems} />

      <LanderFaqSection
        titleId="bmw-faq-title"
        title={`${route.primaryKeyword} — FAQs`}
        faqs={route.faqs}
      />

      <LanderEnquirySection
        formId={`bmw-${route.id}`}
        titleId="bmw-enquiry-title"
        title={shared.enquiryTitle}
        body={shared.enquiryBody}
        whatsappUrl={whatsappUrl}
        landingH1={route.h1}
        projectName={route.primaryKeyword}
      />

      <div className="shell section">
        <BioMedicalExploreStrip currentPath={route.path} />
      </div>
    </article>
  );
}
