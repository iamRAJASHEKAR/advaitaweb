import { catalogData } from "../comms/comms";

export type EnquiryContext = {
  categoryId?: string;
  productId?: string;
};

export type EnquirySelection = {
  categoryId: string;
  productId: string;
  category: string;
  product: string;
};

export function emptyEnquirySelection(): EnquirySelection {
  return {
    categoryId: "",
    productId: "",
    category: "",
    product: "",
  };
}

export function resolveEnquirySelection(
  categoryId: string,
  productId: string,
): EnquirySelection {
  if (!categoryId && !productId) {
    return emptyEnquirySelection();
  }

  const product = catalogData.products.find((item) => item.id === productId);
  const resolvedCategoryId = product?.categoryId || categoryId;
  const category = catalogData.categories.find((item) => item.id === resolvedCategoryId);

  return {
    categoryId: resolvedCategoryId || "",
    productId: product?.id || "",
    category: category?.name ?? "",
    product: product?.name ?? "",
  };
}
