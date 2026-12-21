import { strings } from "./strings";
import type { Product } from "./types";

export function formatProductPrice(
  product: Pick<Product, "price" | "priceUnit" | "approximatePrice">,
): string {
  if (product.price === undefined) {
    return strings.productCard.priceOnRequest;
  }

  const prefix = product.approximatePrice
    ? `${strings.productCard.approximatePrice} `
    : "";
  return `${prefix}₹ ${product.price.toLocaleString()} ${
    product.priceUnit ?? strings.productCard.priceSuffix
  }`;
}
