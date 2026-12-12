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
