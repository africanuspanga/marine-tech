// Pre-builds every photo into responsive WebP files so the site never relies on
// Vercel (or any server) to optimise images at request time.
//
//   assets/photos/<name>.(jpg|png)  ->  public/img/<name>-<width>.webp
//                                   ->  src/lib/photos.generated.json (size + blur)
//
// Run with: pnpm images   (only re-encodes photos whose source changed)

import { readdir, stat, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets/photos");
const OUT = path.join(ROOT, "public/img");
const MANIFEST = path.join(ROOT, "src/lib/photos.generated.json");

// Must match images.deviceSizes + images.imageSizes in next.config.ts
export const WIDTHS = [320, 480, 640, 960, 1280, 1920, 2560];

const quality = (w) => (w >= 1920 ? 68 : 72);

async function exists(p) {
  try {
    return await stat(p);
  } catch {
    return null;
  }
}

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();

let previous = {};
const prevStat = await exists(MANIFEST);
if (prevStat) previous = JSON.parse(await readFile(MANIFEST, "utf8"));

const manifest = {};
let encoded = 0;

for (const file of files) {
  const name = file.replace(/\.(jpe?g|png)$/i, "");
  const input = path.join(SRC, file);
  const srcStat = await stat(input);

  const meta = await sharp(input).rotate().metadata();
  // .rotate() applies EXIF orientation; swap dims when the photo is rotated 90°.
  const rotated = meta.orientation && meta.orientation >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;

  const last = path.join(OUT, `${name}-${WIDTHS.at(-1)}.webp`);
  const lastStat = await exists(last);
  const upToDate = lastStat && lastStat.mtimeMs > srcStat.mtimeMs && previous[name];

  if (!upToDate) {
    for (const w of WIDTHS) {
      await sharp(input)
        .rotate()
        .resize({ width: Math.min(w, width), withoutEnlargement: true })
        .webp({ quality: quality(w), effort: 5 })
        .toFile(path.join(OUT, `${name}-${w}.webp`));
    }
    encoded++;
  }

  const blurBuf = await sharp(input).rotate().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    width,
    height,
    blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
  };
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");

// Social sharing image (1200x630) from the hero photo, with the white logo.
const og = path.join(ROOT, "public/og.jpg");
if (!(await exists(og))) {
  const logo = await sharp(path.join(ROOT, "public/brand/logo-white.png")).resize({ width: 520 }).toBuffer();
  const shade = Buffer.from(
    `<svg width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#17143d" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#17143d" stop-opacity="0.85"/></linearGradient></defs>
      <rect width="1200" height="630" fill="url(#g)"/></svg>`,
  );
  await sharp(path.join(SRC, "hero-mtwara-shiploader.jpg"))
    .rotate()
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .composite([
      { input: shade, top: 0, left: 0 },
      { input: logo, gravity: "southwest", left: 60, top: 630 - 106 - 60 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(og);
}

console.log(`photos: ${files.length} total, ${encoded} encoded -> public/img`);
