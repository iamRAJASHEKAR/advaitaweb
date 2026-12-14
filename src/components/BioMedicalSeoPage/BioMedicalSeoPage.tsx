import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../comms/types";
import {
  getBioMedicalSeoRouteById,
  type BioMedicalSeoRoute,
  type SeoRouteFaq,
} from "../../comms/seoRoutesData";
import {
  bioMedicalLandingShared,
  getBioMedicalLandingProducts,
} from "../../comms/bioMedicalLandingContent";
import { strings } from "../../comms/strings";
import { catalogData } from "../../comms/comms";
import { categoryUrl, paths } from "../../routes/paths";
import { BioMedicalExploreStrip } from "../BioMedicalExploreStrip/BioMedicalExploreStrip";
import "../BioMedicalExploreStrip/BioMedicalExploreStrip.css";
import "../KitchenSeoLandingPage/KitchenSeoLandingPage.css";
import "../WhyChooseSection/WhyChooseSection.css";
import "../IndustriesSection/IndustriesSection.css";
import { usePageSeo } from "../../seo/usePageSeo";
import { useBioMedicalSeoJsonLd } from "../../seo/useBioMedicalSeoJsonLd";
import { getRouteSeo } from "../../seo/pageSeo";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { submitProjectInterest } from "../../lib/supabaseClient";
import "./BioMedicalSeoPage.css";

type BioMedicalSeoPageProps = {
  routeId?: string;
  /** Use the ranking Bio Medical Waste Solutions page SEO + shared landing layout */
  ranking?: boolean;
  onGetQuote: () => void;
};

const normalizePhone = (value: string) => value.replace(/[()\s-]/g, "");
const phoneRegex = /^(?:\+91|91)?[6-9]\d{9}$/;
const SLIDE_MS = 5000;

const rankingRouteFallback: BioMedicalSeoRoute = {
  id: "bio-medical-waste-solutions-ranking",
  path: paths.bioMedicalWasteSolutions,
  navLabel: "Bio Medical Waste Solutions",
  primaryKeyword: "Bio Medical Waste Solutions",
  title: getRouteSeo(paths.bioMedicalWasteSolutions).title,
  description: getRouteSeo(paths.bioMedicalWasteSolutions).description,
  h1: "Bio Medical Waste Solutions",
  intro:
    "We are a leading Wholesale Trader, Dealer, and Supplier of HDPE Bio Medical Waste Bins, Bio Medical Waste Bin Trolleys, Bio Medical Waste Bins, and Biomedical Sharps Containers from Bengaluru, India, offering premium-quality products at competitive wholesale prices.",
  keywords:
    "bio medical waste solutions, bio medical waste bins, bio medical waste trolley, biomedical sharps container, BMW Rules bins Bengaluru",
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

  usePageSeo(
    route
      ? {
          title: route.title,
          description: route.description,
          path: route.path,
          keywords: route.keywords,
          imageUrl: products[0]?.images[0]
            ? products[0].images[0].startsWith("http")
              ? products[0].images[0]
              : undefined
            : undefined,
        }
      : {},
  );
  useBioMedicalSeoJsonLd(route);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    setSubmitted(false);
    setError("");
  }, [route?.id]);

  if (!route) {
    return (
      <article className="shell section">
        <h1>Page not found</h1>
        <p>
          <Link to={paths.bioMedicalWasteSolutions}>Back to Bio Medical Waste Solutions</Link>
        </p>
      </article>
    );
  }

  const whatsappUrl = buildWhatsAppUrl(shared.whatsappTopic);
  const faqs: SeoRouteFaq[] = [...route.faqs];

  const handleEnquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const normalizedPhone = normalizePhone(phone);

    if (!phoneRegex.test(normalizedPhone)) {
      setError("Enter a valid 10-digit mobile number.");
      setIsSubmitting(false);
      return;
    }

    const composedMessage = [
      `Landing page: ${route.h1}`,
      city ? `City: ${city}` : null,
      message ? `Requirement: ${message}` : null,
      "Consent: Submitted enquiry — agreed to be contacted by phone, WhatsApp or email; Privacy Policy and Terms of Service acknowledged.",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const result = await submitProjectInterest({
        name,
        phone: normalizedPhone,
        email: email || undefined,
        city: city || undefined,
        project_name: route.primaryKeyword,
        message: composedMessage || undefined,
        source_page: window.location.href,
      });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setSubmitted(true);
      e.currentTarget.reset();
    } catch {
      setError("Unable to submit enquiry. Please call or WhatsApp us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <article className="ksl-page bmw-landing">
      <div className="shell">
        <header className="ksl-hero">
          <div className="ksl-hero__content">
            <p className="eyebrow">{route.primaryKeyword}</p>
            <h1 className="ksl-hero__title">{route.h1}</h1>
            <p className="ksl-hero__intro">{route.intro}</p>
            <div className="ksl-hero__cta">
              <button type="button" className="btn btn--primary btn--lg" onClick={onGetQuote}>
                Request a Quotation
              </button>
              <a
                className="btn btn--whatsapp btn--lg"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Enquiry
              </a>
              <a className="btn btn--outline btn--lg" href={`tel:${strings.header.phone}`}>
                Call {strings.header.phoneDisplay}
              </a>
            </div>
          </div>
          <HeroCarousel products={products} />
        </header>
      </div>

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

      <section className="shell section section--alt ksl-products-nav" aria-labelledby="bmw-nav-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Our products</p>
            <h2 id="bmw-nav-title" className="section__title">
              Explore product categories
            </h2>
          </div>
        </div>
        <nav className="ksl-category-chips" aria-label="Product main categories">
          {catalogData.categories
            .filter((category) => category.id !== "chemicals")
            .map((category) => (
              <Link key={category.id} to={categoryUrl(category.id)} className="ksl-category-chip">
                {category.name}
              </Link>
            ))}
        </nav>
      </section>

      <section className="shell section industries-section" aria-labelledby="bmw-industries-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Industries served</p>
            <h2 id="bmw-industries-title" className="section__title">
              {shared.industriesTitle}
            </h2>
            <p className="section__body">{shared.industriesBody}</p>
          </div>
        </div>
        <div className="grid grid--industry">
          {shared.industries.map((name) => (
            <div key={name} className="industry-badge">
              <p className="industry-name">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section section--alt" aria-labelledby="bmw-why-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Why Advaita Hygiene Solutions</p>
            <h2 id="bmw-why-title" className="section__title">
              {shared.whyTitle}
            </h2>
          </div>
        </div>
        <div className="grid grid--2">
          {shared.whyItems.map((item) => (
            <article key={item.title} className="card card--differentiator">
              <h3 className="diff-title">{item.title}</h3>
              <p className="diff-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section ksl-faq-section" aria-labelledby="bmw-faq-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="bmw-faq-title" className="section__title">
              {route.primaryKeyword} — FAQs
            </h2>
          </div>
        </div>
        <div className="ksl-faq__list">
          {faqs.map((faq) => (
            <details key={faq.question} className="ksl-faq__item">
              <summary className="ksl-faq__question">{faq.question}</summary>
              <p className="ksl-faq__answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ksl-enquiry-wrap" aria-labelledby="bmw-enquiry-title">
        <div className="shell section ksl-enquiry">
          <div className="ksl-enquiry__layout">
            <div className="ksl-enquiry__copy">
              <h2 id="bmw-enquiry-title">{shared.enquiryTitle}</h2>
              <p>{shared.enquiryBody}</p>
              <p className="ksl-enquiry__contact">
                Prefer to talk now?{" "}
                <a href={`tel:${strings.header.phone}`}>{strings.header.phoneDisplay}</a>
                {" · "}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </p>
            </div>

            <form className="ksl-enquiry-form" onSubmit={handleEnquirySubmit}>
              <div className="form-group form-group--float">
                <input id={`bmw-name-${route.id}`} name="name" placeholder=" " required disabled={isSubmitting} />
                <label htmlFor={`bmw-name-${route.id}`}>Your Name *</label>
              </div>
              <div className="form-group form-group--float">
                <input
                  id={`bmw-phone-${route.id}`}
                  name="phone"
                  type="tel"
                  placeholder=" "
                  required
                  disabled={isSubmitting}
                />
                <label htmlFor={`bmw-phone-${route.id}`}>Mobile *</label>
              </div>
              <div className="form-group form-group--float">
                <input
                  id={`bmw-email-${route.id}`}
                  name="email"
                  type="email"
                  placeholder=" "
                  disabled={isSubmitting}
                />
                <label htmlFor={`bmw-email-${route.id}`}>Email ID</label>
              </div>
              <div className="form-group form-group--float">
                <input id={`bmw-city-${route.id}`} name="city" placeholder=" " disabled={isSubmitting} />
                <label htmlFor={`bmw-city-${route.id}`}>Your City</label>
              </div>
              <div className="form-group form-group--float form-group--full form-group--textarea">
                <textarea
                  id={`bmw-message-${route.id}`}
                  name="message"
                  rows={2}
                  placeholder=" "
                  disabled={isSubmitting}
                />
                <label htmlFor={`bmw-message-${route.id}`}>Tell us your requirement</label>
              </div>
              <p className="ksl-enquiry-form__notice">
                By submitting this enquiry, I agree that{" "}
                <strong>{strings.company.legalName}</strong> may contact me by phone, WhatsApp, or
                email about my business enquiry, and I have read the{" "}
                <Link to={paths.privacyPolicy} target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link to={paths.termsAndConditions} target="_blank" rel="noopener noreferrer">
                  Terms of Service
                </Link>
                .
              </p>
              {error ? <p className="form-error">{error}</p> : null}
              {submitted ? (
                <p className="form-success-inline">{strings.forms.quoteSuccess}</p>
              ) : null}
              <div className="form-actions">
                <button type="submit" className="ksl-enquiry-form__submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="shell section">
        <BioMedicalExploreStrip currentPath={route.path} />
      </div>
    </article>
  );
}
