import { useEffect, useMemo, useState } from "react";
import { catalogData } from "../../comms/comms";
import { strings } from "../../comms/strings";
import type { EnquiryContext, EnquirySelection } from "../../lib/enquiry";
import { emptyEnquirySelection } from "../../lib/enquiry";

type EnquiryCategoryProductFieldsProps = {
  initial?: EnquiryContext;
  disabled?: boolean;
  /** Contact form uses floating labels; quote modal uses plain labels. */
  variant?: "floating" | "plain";
};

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

export function EnquiryCategoryProductFields({
  initial,
  disabled = false,
  variant = "plain",
}: EnquiryCategoryProductFieldsProps) {
  const categories = catalogData.categories;
  const products = catalogData.products;

  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "");
  const [productId, setProductId] = useState(initial?.productId ?? "");

  useEffect(() => {
    setCategoryId(initial?.categoryId ?? "");
    setProductId(initial?.productId ?? "");
  }, [initial?.categoryId, initial?.productId]);

  const filteredProducts = useMemo(() => {
    if (!categoryId) return products;
    return products.filter((product) => product.categoryId === categoryId);
  }, [categoryId, products]);

  useEffect(() => {
    if (productId && !filteredProducts.some((product) => product.id === productId)) {
      setProductId("");
    }
  }, [filteredProducts, productId]);

  const handleCategoryChange = (nextCategoryId: string) => {
    setCategoryId(nextCategoryId);
    if (productId) {
      const stillValid = products.some(
        (product) => product.id === productId && product.categoryId === nextCategoryId,
      );
      if (!stillValid) {
        setProductId("");
      }
    }
  };

  const handleProductChange = (nextProductId: string) => {
    setProductId(nextProductId);
    if (nextProductId) {
      const product = products.find((item) => item.id === nextProductId);
      if (product) {
        setCategoryId(product.categoryId);
      }
    }
  };

  if (variant === "floating") {
    return (
      <>
        <div className={`form-field form-field--select${categoryId ? " form-field--filled" : ""}`}>
          <select
            id="enquiry-category"
            name="categoryId"
            value={categoryId}
            onChange={(event) => handleCategoryChange(event.target.value)}
            disabled={disabled}
            aria-label={strings.forms.enquiry.category}
          >
            {/* Blank option so the floating label acts as the placeholder */}
            <option value="" />
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <label htmlFor="enquiry-category">{strings.forms.enquiry.category}</label>
        </div>

        <div className={`form-field form-field--select${productId ? " form-field--filled" : ""}`}>
          <select
            id="enquiry-product"
            name="productId"
            value={productId}
            onChange={(event) => handleProductChange(event.target.value)}
            disabled={disabled}
            aria-label={strings.forms.enquiry.product}
          >
            <option value="" />
            {filteredProducts.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
          <label htmlFor="enquiry-product">{strings.forms.enquiry.product}</label>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="form-group">
        <label htmlFor="enquiry-category">{strings.forms.enquiry.category}</label>
        <select
          id="enquiry-category"
          name="categoryId"
          value={categoryId}
          onChange={(event) => handleCategoryChange(event.target.value)}
          disabled={disabled}
        >
          <option value="">{strings.forms.enquiry.categoryPlaceholder}</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="enquiry-product">{strings.forms.enquiry.product}</label>
        <select
          id="enquiry-product"
          name="productId"
          value={productId}
          onChange={(event) => handleProductChange(event.target.value)}
          disabled={disabled}
        >
          <option value="">{strings.forms.enquiry.productPlaceholder}</option>
          {filteredProducts.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
