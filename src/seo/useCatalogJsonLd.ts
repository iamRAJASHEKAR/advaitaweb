import { useEffect } from "react";
import type { CategoryFaqBlock } from "../comms/categoryFaqs";
import type { Product, ProductCategory } from "../comms/types";
import { categoryUrl, paths, productUrl } from "../routes/paths";
import { buildProductJsonLd, hasCatalogueImage, injectJsonLd } from "./productJsonLd";
import { siteUrl } from "./siteMeta";

const PRODUCT_SCRIPT_ID = "product-page-jsonld";
const CATEGORY_SCRIPT_ID = "category-page-jsonld";

function breadcrumb(id: string, items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function useProductPageJsonLd(product: Product, category: ProductCategory | undefined) {
  useEffect(() => {
    const pageUrl = `${siteUrl}${productUrl(product.id)}`;
    const graph: Record<string, unknown>[] = [];

    // Google rejects Product offers without price/image, so only describe products that have both.
    if (product.price !== undefined && hasCatalogueImage(product)) {
      graph.push(buildProductJsonLd(product, category?.name));
    }

    graph.push(
      breadcrumb(`${pageUrl}#breadcrumb`, [
        { name: "Home", path: "/" },
        { name: "Products", path: paths.products },
        ...(category ? [{ name: category.name, path: categoryUrl(category.id) }] : []),
        { name: product.name, path: productUrl(product.id) },
      ]),
    );

    return injectJsonLd(PRODUCT_SCRIPT_ID, { "@context": "https://schema.org", "@graph": graph });
  }, [product, category]);
}

export function useCategoryPageJsonLd(
  category: ProductCategory | null,
  products: readonly Product[],
  faqBlock: CategoryFaqBlock | undefined,
) {
  useEffect(() => {
    if (!category) return;
    const pageUrl = `${siteUrl}${categoryUrl(category.id)}`;

    const items = products.map((product, index) => {
      const url = `${siteUrl}${productUrl(product.id)}`;
      if (product.price !== undefined && hasCatalogueImage(product)) {
        return {
          "@type": "ListItem",
          position: index + 1,
          item: buildProductJsonLd(product, category.name),
        };
      }
      return { "@type": "ListItem", position: index + 1, name: product.name, url };
    });

    const graph: Record<string, unknown>[] = [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: category.seoTitle ?? category.name,
        description: category.seoDescription ?? category.tagline,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          name: category.name,
          numberOfItems: items.length,
          itemListElement: items,
        },
      },
      breadcrumb(`${pageUrl}#breadcrumb`, [
        { name: "Home", path: "/" },
        { name: "Products", path: paths.products },
        { name: category.name, path: categoryUrl(category.id) },
      ]),
    ];

    if (faqBlock?.faqs.length) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqBlock.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      });
    }

    return injectJsonLd(CATEGORY_SCRIPT_ID, { "@context": "https://schema.org", "@graph": graph });
  }, [category, products, faqBlock]);
}
