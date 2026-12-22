import assert from "node:assert/strict";
import { test } from "node:test";
import { formatProductPrice } from "./productPricing";

test("labels approximate prices", () => {
  assert.equal(
    formatProductPrice({ price: 24812, approximatePrice: true }),
    `Approx. ₹ ${Number(24812).toLocaleString()} / piece`,
  );
});

test("preserves fixed prices and custom units", () => {
  assert.equal(formatProductPrice({ price: 130, priceUnit: "/ SFT" }), "₹ 130 / SFT");
});

test("shows a quote prompt when no price is provided", () => {
  assert.equal(formatProductPrice({}), "Price on request");
});
