import { useEffect } from "react";
import "./KitchenSeoLandingPage.css";
import "../WhyChooseSection/WhyChooseSection.css";
import "../IndustriesSection/IndustriesSection.css";
import "../ClosingCtaSection/ClosingCtaSection.css";
import { getKitchenLandingPage } from "../../comms/kitchenLandingPages";
import { catalogData } from "../../comms/comms";
import { useKitchenLandingJsonLd } from "../../seo/useKitchenLandingJsonLd";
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

type KitchenSeoLandingPageProps = {
  pageId: string;
  onEnquire: (context?: { categoryId?: string; productId?: string }) => void;
};

export function KitchenSeoLandingPage({ pageId, onEnquire }: KitchenSeoLandingPageProps) {
  const page = getKitchenLandingPage(pageId);
  // Title/description/keywords/og:image come from App via getRouteSeo → kitchenLandingPages.
  useKitchenLandingJsonLd(pageId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pageId]);

  if (!page) {
    return <NotFoundPage resourceLabel="page" />;
  }

  const whatsappUrl = buildWhatsAppUrl(page.whatsappTopic);
  const kitchenCategory =
    catalogData.categories.find((category) => category.id === "commercial-kitchen-solutions")
      ?.name || "Commercial Kitchen Solutions";

  return (
    <article className="ksl-page">
      <LanderHero
        eyebrow={page.primaryKeyword}
        title={page.h1}
        intro={page.heroIntro}
        whatsappUrl={whatsappUrl}
        onEnquire={() => onEnquire({ categoryId: "commercial-kitchen-solutions" })}
        media={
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
        }
      />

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
                  <span className="ksl-product-row__placeholder">
                    Photo placeholder — confirm with business
                  </span>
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

      <LanderCategoryChips titleId="ksl-products-nav-title" />

      <LanderIndustriesSection
        titleId="ksl-industries-title"
        title={page.industriesTitle}
        body={page.industriesBody}
        industries={page.industries}
      />

      <LanderWhySection titleId="ksl-why-title" title={page.whyTitle} items={page.whyItems} />

      <LanderFaqSection titleId="ksl-faq-title" title={page.faqTitle} faqs={page.faqs} />

      <LanderEnquirySection
        formId={`ksl-${page.id}`}
        titleId="ksl-enquiry-title"
        title={page.enquiryTitle}
        body={page.enquiryBody}
        whatsappUrl={whatsappUrl}
        landingH1={page.h1}
        projectName={page.primaryKeyword}
        category={kitchenCategory}
      />
    </article>
  );
}
