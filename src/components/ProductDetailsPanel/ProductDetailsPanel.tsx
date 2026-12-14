import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../ProductDetailPage/ProductDetailPage.css";
import type { Product } from "../../comms/types";
import { strings } from "../../comms/strings";
import type { EnquiryContext } from "../../lib/enquiry";
import { buildWhatsAppUrl, whatsappProductTopic } from "../../lib/whatsapp";

type ProductDetailsPanelProps = {
  product: Product;
  onGetQuote: (context?: EnquiryContext) => void;
  /** Use h1 on standalone product pages; h2 when embedded in a category page. */
  titleAs?: "h1" | "h2";
  /** Render title directly above the product image (category page layout). */
  titleAboveImage?: boolean;
  /** Canonical product URL — shown when embedded in category UI. */
  fullPageHref?: string;
  className?: string;
};

type SpecRow = { label: string; value: string };

export function ProductDetailsPanel({
  product,
  onGetQuote,
  titleAs = "h1",
  titleAboveImage = false,
  fullPageHref,
  className = "",
}: ProductDetailsPanelProps) {
  const [mainImage, setMainImage] = useState(product.images[0]);
  const whatsappUrl = buildWhatsAppUrl(whatsappProductTopic(product.name));
  const TitleTag = titleAs;

  useEffect(() => {
    setMainImage(product.images[0]);
  }, [product]);

  const actionButtons = (
    <>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn--whatsapp"
      >
        Chat on WhatsApp
      </a>
      <a href={`tel:${strings.header.phone}`} className="btn btn--outline">
        {strings.productDetail.callCta}
      </a>
    </>
  );

  const detailSpecs: SpecRow[] = [
    { label: strings.productDetail.specLabels.usage, value: product.usage },
    { label: strings.productDetail.specLabels.size, value: product.size },
    {
      label: strings.productDetail.specLabels.capacity,
      value: product.capacity,
    },
    {
      label: strings.productDetail.specLabels.material,
      value: product.material,
    },
    { label: strings.productDetail.specLabels.color, value: product.color },
    {
      label: strings.productDetail.specLabels.structure,
      value: product.structure,
    },
    ...(product.grade
      ? [
          {
            label: strings.productDetail.specLabels.grade,
            value: product.grade,
          },
        ]
      : []),
  ].filter((row) => Boolean(row.value));

  return (
    <div
      className={`product-layout${titleAboveImage ? " product-layout--title-above-image" : ""} ${className}`.trim()}
      key={product.id}
    >
      {titleAboveImage ? (
        <div className="product-toolbar">
          <TitleTag className="product-title">{product.name}</TitleTag>
          <div className="product-actions-top" aria-label="Product enquiry actions">
            {actionButtons}
          </div>
        </div>
      ) : null}

      <div className="product-gallery">
        <div className="main-image">
          <img src={mainImage} alt={product.name} />
        </div>
        {product.images.length > 1 && (
          <div className="thumbnail-strip">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`thumbnail ${mainImage === img ? "active" : ""}`}
                onClick={() => setMainImage(img)}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="product-summary">
        {!titleAboveImage ? (
          <div className="product-header">
            <TitleTag className="product-title">{product.name}</TitleTag>
          </div>
        ) : null}

        {!titleAboveImage ? (
          <div className="product-actions-top" aria-label="Product enquiry actions">
            {actionButtons}
          </div>
        ) : null}

        <div className="price-section">
          <span className="price">
            ₹ {product.price.toLocaleString()}{" "}
            {product.priceUnit ?? strings.productCard.priceSuffix}
          </span>
          <button
            type="button"
            onClick={() =>
              onGetQuote({ productId: product.id, categoryId: product.categoryId })
            }
            className="pill pill--active price-section__cta"
          >
            {strings.productDetail.pricePill}
          </button>
        </div>

        {fullPageHref ? (
          <p className="product-full-page-link">
            <Link to={fullPageHref}>{strings.productDetail.viewFullPage}</Link>
          </p>
        ) : null}

        {detailSpecs.length > 0 ? (
          <div className="specs-grid">
            {detailSpecs.map((row) => (
              <div className="spec-item" key={row.label}>
                <span className="spec-label">{row.label}</span>
                <span className="spec-value">{row.value}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="product-extra">
        <div className="product-description">
          <h3>{strings.productDetail.descriptionTitle}</h3>
          <p>{product.description}</p>
        </div>

        <div className="product-features">
          <h3>{strings.productDetail.featuresTitle}</h3>
          <ul className="features-list">
            {product.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
