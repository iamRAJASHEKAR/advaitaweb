import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import catalog from "./catalog.json";
import { outdoorLandingContent } from "./outdoorLandingContent";
import { getSitemapRoutes } from "../routes/registry";

test("outdoor landing products reference the four outdoor bins", () => {
  assert.equal(outdoorLandingContent.productIds.length, 4);
  for (const id of outdoorLandingContent.productIds) {
    const product = catalog.products.find((item) => item.id === id);
    assert.ok(product, `Missing product: ${id}`);
    assert.equal(product.categoryId, "outdoor");
    assert.equal("approximatePrice" in product && product.approximatePrice, true);
  }
});

test("outdoor landing is registered and included in the public sitemap", () => {
  assert.ok(getSitemapRoutes().some((route) => route.path === outdoorLandingContent.path));
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  assert.ok(sitemap.includes(`https://advaitahygiene.com${outdoorLandingContent.path}`));
});
