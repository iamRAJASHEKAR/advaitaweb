import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./KitchenSeoLandingPage.css";
import "../WhyChooseSection/WhyChooseSection.css";
import "../IndustriesSection/IndustriesSection.css";
import "../ClosingCtaSection/ClosingCtaSection.css";
import { getKitchenLandingPage } from "../../comms/kitchenLandingPages";
import { catalogData } from "../../comms/comms";
import { strings } from "../../comms/strings";
import { categoryUrl, paths } from "../../routes/paths";
import { getRouteSeo } from "../../seo/pageSeo";
import { usePageSeo } from "../../seo/usePageSeo";
import { useKitchenLandingJsonLd } from "../../seo/useKitchenLandingJsonLd";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { submitProjectInterest } from "../../lib/supabaseClient";

type KitchenSeoLandingPageProps = {
  pageId: string;
  onEnquire: (context?: { categoryId?: string; productId?: string }) => void;
};

const normalizePhone = (value: string) => value.replace(/[()\s-]/g, "");
const phoneRegex = /^(?:\+91|91)?[6-9]\d{9}$/;

export function KitchenSeoLandingPage({ pageId, onEnquire }: KitchenSeoLandingPageProps) {
  const page = getKitchenLandingPage(pageId);
  const routeSeo = page ? getRouteSeo(page.path) : getRouteSeo(paths.home);
  usePageSeo({
    ...routeSeo,
    keywords: page?.keywords,
    imageUrl: page ? `https://advaitahygiene.com${page.ogImage}` : undefined,
  });
  useKitchenLandingJsonLd(pageId);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    setSubmitted(false);
    setError("");
  }, [pageId]);

  if (!page) {
    return (
      <article className="shell section">
        <h1>Page not found</h1>
        <p>
          <Link to={paths.commercialKitchenSolutions}>Back to commercial kitchen solutions</Link>
        </p>
      </article>
    );
  }

  const whatsappUrl = buildWhatsAppUrl(page.whatsappTopic);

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
      `Landing page: ${page.h1}`,
      city ? `City: ${city}` : null,
      message ? `Requirement: ${message}` : null,
      "Consent: Submitted enquiry — agreed to be contacted by phone, WhatsApp or email; Privacy Policy and Terms of Service acknowledged.",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const kitchenCategory =
        catalogData.categories.find((category) => category.id === "commercial-kitchen-solutions")
          ?.name || "Commercial Kitchen Solutions";

      const result = await submitProjectInterest({
        name,
        phone: normalizedPhone,
        email: email || undefined,
        city: city || undefined,
        project_name: page.primaryKeyword,
        category: kitchenCategory,
        product: "",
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
    <article className="ksl-page">
      <div className="shell">
        <header className="ksl-hero">
          <div className="ksl-hero__content">
            <p className="eyebrow">{page.primaryKeyword}</p>
            <h1 className="ksl-hero__title">{page.h1}</h1>
            <p className="ksl-hero__intro">{page.heroIntro}</p>
            <div className="ksl-hero__cta">
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => onEnquire({ categoryId: "commercial-kitchen-solutions" })}
              >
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
          <figure className="ksl-hero__media">
            <img
              src={page.heroImage}
              alt={page.heroImageAlt}
              width={960}
              height={720}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </header>
      </div>

      <section className="shell section ksl-products-section" aria-labelledby="ksl-products-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Product range</p>
            <h2 id="ksl-products-title" className="section__title">
              {page.productsTitle}
            </h2>
            <p className="section__body">{page.productsBody}</p>
          </div>
        </div>
        <div className="ksl-products">
          {page.products.map((product) => (
            <article key={product.title} className="ksl-product-row">
              <div className="ksl-product-row__thumb">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
                {product.placeholder ? (
                  <span className="ksl-product-row__placeholder">Photo placeholder — confirm with business</span>
                ) : null}
              </div>
              <div className="ksl-product-row__body">
                <h3 className="ksl-product-row__title">{product.title}</h3>
                <p className="ksl-product-row__desc">{product.description}</p>
                <div className="ksl-product-row__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => onEnquire({ categoryId: "commercial-kitchen-solutions" })}
                  >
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
      </section>

      <section className="shell section section--alt ksl-products-nav" aria-labelledby="ksl-products-nav-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Our products</p>
            <h2 id="ksl-products-nav-title" className="section__title">
              Explore product categories
            </h2>
          </div>
        </div>
        <nav className="ksl-category-chips" aria-label="Product main categories">
          {catalogData.categories
            .filter((category) => category.id !== "chemicals")
            .map((category) => (
              <Link
                key={category.id}
                to={categoryUrl(category.id)}
                className="ksl-category-chip"
              >
                {category.name}
              </Link>
            ))}
        </nav>
      </section>

      <section
        className="shell section industries-section"
        aria-labelledby="ksl-industries-title"
      >
        <div className="section__header">
          <div>
            <p className="eyebrow">Industries served</p>
            <h2 id="ksl-industries-title" className="section__title">
              {page.industriesTitle}
            </h2>
            <p className="section__body">{page.industriesBody}</p>
          </div>
        </div>
        <div className="grid grid--industry">
          {page.industries.map((name) => (
            <div key={name} className="industry-badge">
              <p className="industry-name">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section section--alt" aria-labelledby="ksl-why-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Why Advaita Hygiene Solutions</p>
            <h2 id="ksl-why-title" className="section__title">
              {page.whyTitle}
            </h2>
          </div>
        </div>
        <div className="grid grid--2">
          {page.whyItems.map((item) => (
            <article key={item.title} className="card card--differentiator">
              <h3 className="diff-title">{item.title}</h3>
              <p className="diff-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section ksl-faq-section" aria-labelledby="ksl-faq-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="ksl-faq-title" className="section__title">
              {page.faqTitle}
            </h2>
          </div>
        </div>
        <div className="ksl-faq__list">
          {page.faqs.map((faq) => (
            <details key={faq.question} className="ksl-faq__item">
              <summary className="ksl-faq__question">{faq.question}</summary>
              <p className="ksl-faq__answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ksl-enquiry-wrap" aria-labelledby="ksl-enquiry-title">
        <div className="shell section ksl-enquiry">
          <div className="ksl-enquiry__layout">
            <div className="ksl-enquiry__copy">
              <h2 id="ksl-enquiry-title">{page.enquiryTitle}</h2>
              <p>{page.enquiryBody}</p>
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
                <input
                  id={`ksl-name-${page.id}`}
                  name="name"
                  placeholder=" "
                  required
                  disabled={isSubmitting}
                />
                <label htmlFor={`ksl-name-${page.id}`}>Your Name *</label>
              </div>
              <div className="form-group form-group--float">
                <input
                  id={`ksl-phone-${page.id}`}
                  name="phone"
                  type="tel"
                  placeholder=" "
                  required
                  disabled={isSubmitting}
                />
                <label htmlFor={`ksl-phone-${page.id}`}>Mobile *</label>
              </div>
              <div className="form-group form-group--float">
                <input
                  id={`ksl-email-${page.id}`}
                  name="email"
                  type="email"
                  placeholder=" "
                  disabled={isSubmitting}
                />
                <label htmlFor={`ksl-email-${page.id}`}>Email ID</label>
              </div>
              <div className="form-group form-group--float">
                <input
                  id={`ksl-city-${page.id}`}
                  name="city"
                  placeholder=" "
                  disabled={isSubmitting}
                />
                <label htmlFor={`ksl-city-${page.id}`}>Your City</label>
              </div>
              <div className="form-group form-group--float form-group--full form-group--textarea">
                <textarea
                  id={`ksl-message-${page.id}`}
                  name="message"
                  rows={2}
                  placeholder=" "
                  disabled={isSubmitting}
                />
                <label htmlFor={`ksl-message-${page.id}`}>Tell us your requirement</label>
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
    </article>
  );
}
