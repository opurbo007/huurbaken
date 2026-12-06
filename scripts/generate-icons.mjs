import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const publicDir = join(import.meta.dirname, "..", "public");
const svg = await readFile(join(publicDir, "favicon.svg"));
const icons = [
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
];

await mkdir(publicDir, { recursive: true });
for (const [name, size] of icons) {
  await sharp(svg).resize(size, size).png().toFile(join(publicDir, name));
}

const png32 = await sharp(svg).resize(32, 32).png().toBuffer();
const png16 = await sharp(svg).resize(16, 16).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(2, 4);
const entries = Buffer.alloc(32);
let offset = 38;
for (const [index, image] of [png32, png16].entries()) {
  const start = index * 16;
  entries[start] = index === 0 ? 32 : 16;
  entries[start + 1] = index === 0 ? 32 : 16;
  entries.writeUInt16LE(1, start + 4);
  entries.writeUInt16LE(32, start + 6);
  entries.writeUInt32LE(image.length, start + 8);
  entries.writeUInt32LE(offset, start + 12);
  offset += image.length;
}
await writeFile(join(publicDir, "favicon.ico"), Buffer.concat([header, entries, png32, png16]));

