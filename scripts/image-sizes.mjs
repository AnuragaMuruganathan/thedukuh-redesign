// Writes content/image-sizes.json ({ "/images/x.jpg": [w, h] }) so galleries can reserve the right space.
// Run after adding or replacing photos: node scripts/image-sizes.mjs
import { readdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const dir = new URL("../public/images/", import.meta.url);
const out = {};
for (const f of readdirSync(dir).sort()) {
  const { width, height } = await sharp(new URL(f, dir).pathname.replace(/^\/(\w:)/, "$1")).metadata();
  out[`/images/${f}`] = [width, height];
}
writeFileSync(new URL("../content/image-sizes.json", import.meta.url), JSON.stringify(out, null, 0) + "\n");
console.log(`${Object.keys(out).length} images`);
