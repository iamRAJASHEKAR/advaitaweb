import { useEffect } from "react";
import "./ProductDetailPage.css";
import type { Product } from "../../comms/types";
import { strings } from "../../comms/strings";
import { catalogData } from "../../comms/comms";
import { useProductPageJsonLd } from "../../seo/useCatalogJsonLd";
import { formatProductPrice } from "../../comms/productPricing";
import type { EnquiryContext } from "../../lib/enquiry";
import { ProductDetailsPanel } from "../ProductDetailsPanel/ProductDetailsPanel";

type ProductDetailPageProps = {
  product: Product;
  onBack: () => void;
  onGetQuote: (context?: EnquiryContext) => void;
  onSelectProduct: (id: string) => void;
  relatedProducts: Product[];
};

export function ProductDetailPage({
  product,
  onBack,
  onGetQuote,
  onSelectProduct,
  relatedProducts,
}: ProductDetailPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product.id]);

  const category = catalogData.categories.find((item) => item.id === product.categoryId);
  useProductPageJsonLd(product, category);

  return (
    <section className="shell product-detail">
      <button type="button" onClick={onBack} className="product-detail__back">
        {strings.productDetail.back}
      </button>

      <div className="product-detail-main" role="region" aria-label="Product details">
        <ProductDetailsPanel product={product} onGetQuote={onGetQuote} />

        {relatedProducts.length > 0 && (
          <div className="related-section">
            <h2>{strings.productDetail.browseMore}</h2>
            <div className="grid grid--3">
              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  className="card product-card-mini"
                  onClick={() => onSelectProduct(item.id)}
                >
                  <img src={item.images[0]} alt={item.name} loading="lazy" decoding="async" />
                  <h4>{item.name}</h4>
                  <p className="price-mini">{formatProductPrice(item)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
