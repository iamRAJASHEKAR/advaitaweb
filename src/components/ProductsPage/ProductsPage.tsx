import { Link } from "react-router-dom";
import "./ProductsPage.css";
import type { Product, ProductCategory } from "../../comms/types";
import { strings } from "../../comms/strings";
import { categoryUrl, productUrl } from "../../routes/paths";
import { useProductsJsonLd } from "../../seo/useProductsJsonLd";

const categoryIcons: Record<string, string> = {
  washroom: "🚰",
  waste: "♻️",
  chemicals: "🧪",
  outdoor: "🛒",
  "feminine-hygiene": "🌸",
  "pvc-curtains": "🚪",
  "bio-medical-waste-solutions": "🏥",
  "commercial-kitchen-solutions": "👨‍🍳",
};

type ProductsPageProps = {
  categories: ProductCategory[];
  products: Product[];
};

export function ProductsPage({ categories, products }: ProductsPageProps) {
  useProductsJsonLd();

  return (
    <section className="shell section products-page" aria-labelledby="products-page-title">
      <header className="products-page__header">
        <p className="eyebrow">{strings.productsPage.eyebrow}</p>
        <h1 id="products-page-title" className="products-page__title">
          {strings.productsPage.title}
        </h1>
        <p className="products-page__body">{strings.productsPage.body}</p>
      </header>

      <div className="products-page__sections">
        {categories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.categoryId === category.id,
          );
          const categoryHref = categoryUrl(category.id);

          if (categoryProducts.length === 0) {
            return (
              <section
                key={category.id}
                className="products-page__category products-page__category--landing"
                aria-labelledby={`products-cat-${category.id}`}
              >
                <div className="products-page__category-head">
                  <h2
                    id={`products-cat-${category.id}`}
                    className="products-page__category-title"
                  >
                    <Link to={categoryHref} className="products-page__category-title-btn">
                      <span className="products-page__category-icon" aria-hidden>
                        {categoryIcons[category.id] ?? "📦"}
                      </span>
                      <span className="products-page__category-name">{category.name}</span>
                    </Link>
                  </h2>
                  <Link
                    to={categoryHref}
                    className="products-page__view-all"
                    aria-label={`View ${category.name}`}
                  >
                    View solutions
                  </Link>
                </div>
                {category.tagline ? (
                  <p className="products-page__category-tagline">{category.tagline}</p>
                ) : null}
                <Link to={categoryHref} className="products-page__landing-cta">
                  Explore {category.name} →
                </Link>
              </section>
            );
          }

          return (
            <section
              key={category.id}
              className="products-page__category"
              aria-labelledby={`products-cat-${category.id}`}
            >
              <div className="products-page__category-head">
                <h2
                  id={`products-cat-${category.id}`}
                  className="products-page__category-title"
                >
                  <Link to={categoryHref} className="products-page__category-title-btn">
                    <span className="products-page__category-icon" aria-hidden>
                      {categoryIcons[category.id] ?? "📦"}
                    </span>
                    <span className="products-page__category-name">{category.name}</span>
                  </Link>
                </h2>
                <Link
                  to={categoryHref}
                  className="products-page__view-all"
                  aria-label={`${strings.productsPage.viewAllLabel} ${category.name}`}
                >
                  {strings.productsPage.viewAll}
                </Link>
              </div>

              {category.tagline ? (
                <p className="products-page__category-tagline">{category.tagline}</p>
              ) : null}

              <div className="products-page__rail" role="list">
                {categoryProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={productUrl(product.id)}
                    className="products-page__card"
                    role="listitem"
                  >
                    <span className="products-page__card-image">
                      <img
                        src={product.thumb ?? product.images[0]}
                        alt={`${product.name} — wholesale hygiene product`}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="products-page__card-body">
                      <h3 className="products-page__card-name">{product.name}</h3>
                      <span className="products-page__card-price">
                        ₹ {product.price.toLocaleString()}{" "}
                        {product.priceUnit ?? strings.productCard.priceSuffix}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
