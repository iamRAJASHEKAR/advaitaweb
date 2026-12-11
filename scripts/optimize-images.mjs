// Converts heavy source images to WebP and recompresses public JPGs in place.
// Usage: node scripts/optimize-images.mjs [--delete-originals]
import { readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const assetsDir = path.join(root, "src", "assets");
const publicKitchenDir = path.join(root, "public", "images", "commercial-kitchen");
const deleteOriginals = process.argv.includes("--delete-originals");

// Keep original dimensions so rendered layout (aspect ratios) never changes.
const MAX_WIDTH = 2048;
const WEBP_QUALITY = 80;
const maxWidthOverrides = { advaitnewlogo: 320 };

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
let before = 0;
let after = 0;

async function toWebp(input, outputPath, name) {
  const maxWidth = maxWidthOverrides[name] ?? MAX_WIDTH;
  const buffer = await sharp(input)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 6 })
    .toBuffer();
  await writeFile(outputPath, buffer);
  return buffer.length;
}

async function convertAssets() {
  const files = await readdir(assetsDir);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const name = path.basename(file, ext);
    const sourcePath = path.join(assetsDir, file);
    const outputPath = path.join(assetsDir, `${name}.webp`);
    let input;

    if (ext === ".png" || ext === ".jpg" || ext === ".jpeg") {
      input = sourcePath;
    } else if (ext === ".svg") {
      // Only SVGs that are a single embedded raster image are converted.
      const svg = await readFile(sourcePath, "utf8");
      const match = svg.match(/href="data:image\/(?:png|jpe?g);base64,([^"]+)"/);
      if (!match || svg.length < 100_000) continue;
      input = Buffer.from(match[1], "base64");
    } else {
      continue;
    }

    const originalSize = (await stat(sourcePath)).size;
    const newSize = await toWebp(input, outputPath, name);
    before += originalSize;
    after += newSize;
    console.log(`${file.padEnd(32)} ${kb(originalSize).padStart(9)} -> ${name}.webp ${kb(newSize)}`);
    if (deleteOriginals) await unlink(sourcePath);
  }
}

async function recompressPublicJpgs() {
  const files = await readdir(publicKitchenDir);
  for (const file of files.filter((f) => /\.jpe?g$/i.test(f))) {
    const filePath = path.join(publicKitchenDir, file);
    const original = await readFile(filePath);
    const buffer = await sharp(original)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
      .toBuffer();
    before += original.length;
    if (buffer.length < original.length) {
      await writeFile(filePath, buffer);
      after += buffer.length;
      console.log(`public/${file.padEnd(25)} ${kb(original.length).padStart(9)} -> ${kb(buffer.length)}`);
    } else {
      after += original.length;
    }
  }
}

await convertAssets();
await recompressPublicJpgs();
console.log(`\nTotal: ${kb(before)} -> ${kb(after)}`);
