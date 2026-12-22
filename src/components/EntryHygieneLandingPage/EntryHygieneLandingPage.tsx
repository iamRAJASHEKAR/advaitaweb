import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { catalogData } from "../../comms/comms";
import {
  getEntryHygieneLandingPage,
  type EntryHygieneLandingPage as EntryHygieneLandingPageData,
} from "../../comms/entryHygieneLandingPages";
import { formatProductPrice } from "../../comms/productPricing";
import type { EnquiryContext } from "../../lib/enquiry";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { productUrl } from "../../routes/paths";
import { useEntryHygieneLandingJsonLd } from "../../seo/useEntryHygieneLandingJsonLd";
import { NotFoundPage } from "../NotFoundPage/NotFoundPage";
import {
  LanderEnquirySection,
  LanderFaqSection,
  LanderHero,
  LanderIndustriesSection,
} from "../SeoLander";
import "../KitchenSeoLandingPage/KitchenSeoLandingPage.css";
import "../IndustriesSection/IndustriesSection.css";
import "../ClosingCtaSection/ClosingCtaSection.css";

type Props = {
  pageId: string;
  onEnquire: (context?: EnquiryContext) => void;
};

export function EntryHygieneLandingPage({ pageId, onEnquire }: Props) {
  const page = getEntryHygieneLandingPage(pageId);
  if (!page) {
    return <NotFoundPage resourceLabel="page" />;
  }
  return <EntryHygieneLandingContent key={page.id} page={page} onEnquire={onEnquire} />;
}

type ContentProps = {
  page: EntryHygieneLandingPageData;
  onEnquire: (context?: EnquiryContext) => void;
};

function EntryHygieneLandingContent({ page, onEnquire }: ContentProps) {
  const products = useMemo(
    () =>
      page.productIds.flatMap((id) =>
        catalogData.products.filter((product) => product.id === id),
      ),
    [page],
  );

  useEntryHygieneLandingJsonLd(page, products);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(page.whatsappTopic);
  const productsTitleId = `${page.id}-products-title`;
  const guideTitleId = `${page.id}-guide-title`;

  return (
    <article className="ksl-page">
      <LanderHero
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.intro}
        whatsappUrl={whatsappUrl}
        onEnquire={() => onEnquire({ categoryId: "pvc-curtains", productId: page.productIds[0] })}
        media={
          <figure className="ksl-hero__media">
            <img
              src={assets[page.heroImage][0]}
              alt={page.heroAlt}
              width={960}
              height={720}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        }
      />

      <section className="shell section ksl-products-section" aria-labelledby={productsTitleId}>
        <div className="section__header">
          <div>
            <p className="eyebrow">Product range</p>
            <h2 id={productsTitleId} className="section__title">
              {page.productsTitle}
            </h2>
            <p className="section__body">{page.productsBody}</p>
          </div>
        </div>
        <div className="ksl-products">
          {products.map((product) => (
            <article key={product.id} className="ksl-product-row">
              <Link to={productUrl(product.id)} className="ksl-product-row__thumb">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="ksl-product-row__body">
                <h3 className="ksl-product-row__title">
                  <Link to={productUrl(product.id)}>{product.name}</Link>
                </h3>
                <p>{formatProductPrice(product)}</p>
                <p className="ksl-product-row__desc">{product.description}</p>
                <div className="ksl-product-row__actions">
                  <Link className="btn btn--outline btn--sm" to={productUrl(product.id)}>
                    View details
                  </Link>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onEnquire({ categoryId: product.categoryId, productId: product.id })}
                  >
                    Request quotation
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section section--alt" aria-labelledby={guideTitleId}>
        <div className="section__header">
          <div>
            <p className="eyebrow">Buying guide</p>
            <h2 id={guideTitleId} className="section__title">
              {page.guideTitle}
            </h2>
          </div>
        </div>
        <div className="grid grid--2">
          {page.guide.map((item) => (
            <article key={item.title} className="card card--differentiator">
              <h3 className="diff-title">{item.title}</h3>
              <p className="diff-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <LanderIndustriesSection
        titleId={`${page.id}-industries-title`}
        title={page.industriesTitle}
        body="Supplied across Bengaluru and Karnataka, with wholesale dispatch across India on confirmed orders."
        industries={page.industries}
      />
      <LanderFaqSection titleId={`${page.id}-faq-title`} title={page.faqTitle} faqs={page.faqs} />

      <nav className="shell section" aria-label="Related products">
        <p className="eyebrow">Related</p>
        <p>
          {page.relatedLinks.map((link, index) => (
            <span key={link.to}>
              {index > 0 ? " · " : null}
              <Link to={link.to}>{link.label} →</Link>
            </span>
          ))}
        </p>
      </nav>

      <LanderEnquirySection
        formId={page.id}
        titleId={`${page.id}-enquiry-title`}
        title={page.enquiryTitle}
        body={page.enquiryBody}
        whatsappUrl={whatsappUrl}
        landingH1={page.h1}
        projectName={page.h1}
        category="PVC Curtains, Air Curtains and Entry Hygiene"
      />
    </article>
  );
}
