/**
 * Build-time content validation.
 * Usage: npx tsx scripts/validate-content.ts
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseCatalogJson } from "../src/comms/catalogSchema";
import { validateLanderMetas } from "../src/comms/landerSchema";
import { kitchenLandingPageList } from "../src/comms/kitchenLandingPages";
import { bioMedicalSeoRoutes } from "../src/comms/seoRoutesData";
import { outdoorLandingContent } from "../src/comms/outdoorLandingContent";
import { entryHygieneLandingPageList } from "../src/comms/entryHygieneLandingPages";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalogRaw = JSON.parse(
  readFileSync(join(root, "src/comms/catalog.json"), "utf8"),
);

try {
  const catalog = parseCatalogJson(catalogRaw);
  console.log(
    `catalog.json OK (${catalog.categories.length} categories, ${catalog.products.length} products)`,
  );
} catch (error) {
  console.error("catalog.json validation failed:");
  console.error(error);
  process.exit(1);
}

try {
  validateLanderMetas("kitchenLandingPages", kitchenLandingPageList);
  validateLanderMetas("bioMedicalSeoRoutes", bioMedicalSeoRoutes);
  validateLanderMetas("outdoorLandingContent", [outdoorLandingContent]);
  const productIds = new Set(catalogRaw.products.map((product: { id: string }) => product.id));
  for (const id of outdoorLandingContent.productIds) {
    if (!productIds.has(id)) throw new Error(`Outdoor landing references unknown product "${id}"`);
  }
  validateLanderMetas("entryHygieneLandingPages", [...entryHygieneLandingPageList]);
  for (const page of entryHygieneLandingPageList) {
    if (page.title.length > 70) throw new Error(`${page.id}: title over 70 chars`);
    if (page.description.length > 160) throw new Error(`${page.id}: description over 160 chars`);
    for (const id of page.productIds) {
      if (!productIds.has(id)) throw new Error(`${page.id} references unknown product "${id}"`);
    }
  }
  console.log(
    `landers OK (${kitchenLandingPageList.length} kitchen, ${bioMedicalSeoRoutes.length} BMW, ${entryHygieneLandingPageList.length} entry hygiene)`,
  );
} catch (error) {
  console.error("Lander validation failed:");
  console.error(error);
  process.exit(1);
}

console.log("Content validation passed.");
