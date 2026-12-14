import fs from "fs";
import { createRequire } from "module";

// Prefer compiled-less path list via dynamic import of ts through tsx runner.
const { bioMedicalSeoPathList } = await import("../src/comms/seoRoutesData.ts");

const site = "https://advaitahygiene.com";
const bmwBlock = bioMedicalSeoPathList
  .map(
    (p) => `  <url>
    <loc>${site}${p}</loc>
    <lastmod>2026-11-30</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`,
  )
  .join("\n");

let xml = fs.readFileSync("public/sitemap.xml", "utf8");
const startMarker =
  "  <url>\n    <loc>https://advaitahygiene.com/biomedical-waste-bin-trolley-manufacturer-bengaluru</loc>";
const endMarker =
  "  <url>\n    <loc>https://advaitahygiene.com/commercial-kitchen-solutions.html</loc>";
const start = xml.indexOf(startMarker);
const end = xml.indexOf(endMarker);
if (start < 0 || end < 0) {
  console.error("markers not found", { start, end });
  process.exit(1);
}
xml = xml.slice(0, start) + bmwBlock + "\n" + xml.slice(end);
fs.writeFileSync("public/sitemap.xml", xml);
console.log("sitemap updated with", bioMedicalSeoPathList.length, "bmw seo urls");
