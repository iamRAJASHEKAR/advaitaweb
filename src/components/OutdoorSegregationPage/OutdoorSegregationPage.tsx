import { useEffect } from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { catalogData } from "../../comms/comms";
import { outdoorLandingContent as content } from "../../comms/outdoorLandingContent";
import { formatProductPrice } from "../../comms/productPricing";
import type { EnquiryContext } from "../../lib/enquiry";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { categoryUrl, productUrl } from "../../routes/paths";
import { useOutdoorLandingJsonLd } from "../../seo/useOutdoorLandingJsonLd";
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
  onEnquire: (context?: EnquiryContext) => void;
};

export function OutdoorSegregationPage({ onEnquire }: Props) {
  useOutdoorLandingJsonLd();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const products = content.productIds.flatMap((id) =>
    catalogData.products.filter((product) => product.id === id),
  );
  const whatsappUrl = buildWhatsAppUrl("outdoor waste segregation bins");

  return (
    <article className="ksl-page">
      <LanderHero
        eyebrow="Outdoor waste management"
        title={content.h1}
        intro={content.intro}
        whatsappUrl={whatsappUrl}
        onEnquire={() => onEnquire({ categoryId: "outdoor" })}
        media={
          <figure className="ksl-hero__media">
            <img
              src={assets.ssthreeinone[0]}
              alt="Stainless steel three-compartment outdoor segregation bin"
              width={960}
              height={720}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        }
      />

      <section className="shell section ksl-products-section" aria-labelledby="outdoor-products-title">
        <div className="section__header">
          <div>
            <p className="eyebrow">Product range</p>
            <h2 id="outdoor-products-title" className="section__title">
              Stainless Steel and FRP Segregation Bins
            </h2>
            <p className="section__body">
              Compare duo and trio bins for your premises. Prices are approximate;
              final pricing and specifications are confirmed in your quotation.
            </p>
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
        <p><Link to={categoryUrl("outdoor")}>Browse Outdoor Dustbins &amp; Trolleys →</Link></p>
      </section>

      <LanderIndustriesSection
        titleId="outdoor-industries-title"
        title="Segregation Bins for Commercial and Public Spaces"
        body="Choose a layout, material and colour coding suited to your waste collection points."
        industries={content.industries}
      />
      <LanderFaqSection
        titleId="outdoor-faq-title"
        title="Outdoor Segregation Bin FAQs"
        faqs={content.faqs}
      />
      <LanderEnquirySection
        formId="outdoor-segregation"
        titleId="outdoor-enquiry-title"
        title="Request an Outdoor Bin Quote"
        body="Tell us the bin type, quantity, preferred colours, custom sizes and delivery location for your requirement."
        whatsappUrl={whatsappUrl}
        landingH1={content.h1}
        projectName="Outdoor waste segregation bins"
        category="Outdoor Dustbins & Trolleys"
      />
    </article>
  );
}
