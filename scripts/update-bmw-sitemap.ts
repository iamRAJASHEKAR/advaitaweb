import fs from "fs";
import { bioMedicalSeoPathList } from "../src/comms/seoRoutesData";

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
const normalized = xml.replace(/\r\n/g, "\n");
const startToken =
  "<loc>https://advaitahygiene.com/biomedical-waste-bin-trolley-manufacturer-bengaluru</loc>";
const endToken =
  "<loc>https://advaitahygiene.com/commercial-kitchen-solutions.html</loc>";

const startLoc = normalized.indexOf(startToken);
const endLoc = normalized.indexOf(endToken);
if (startLoc < 0 || endLoc < 0) {
  console.error("markers not found", { startLoc, endLoc });
  process.exit(1);
}

const start = normalized.lastIndexOf("  <url>", startLoc);
const end = normalized.lastIndexOf("  <url>", endLoc);
if (start < 0 || end < 0 || end <= start) {
  console.error("url block bounds not found", { start, end });
  process.exit(1);
}

const next = normalized.slice(0, start) + bmwBlock + "\n" + normalized.slice(end);
fs.writeFileSync("public/sitemap.xml", next.replace(/\n/g, "\r\n"));
console.log("sitemap updated with", bioMedicalSeoPathList.length, "bmw seo urls");
