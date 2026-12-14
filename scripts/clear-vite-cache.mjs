import { rmSync } from "node:fs";
import { resolve } from "node:path";

const targets = ["node_modules/.vite", "node_modules/.tmp", "dist"];

for (const target of targets) {
  try {
    rmSync(resolve(process.cwd(), target), { recursive: true, force: true });
    console.log(`cleared ${target}`);
  } catch {
    // ignore missing folders
  }
}
