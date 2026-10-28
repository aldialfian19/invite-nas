#!/usr/bin/env node
/**
 * optimize.mjs — Image optimizer for the "Satu Pelayaran" digital invitation.
 *
 * For every source asset it: (1) trims empty transparent margins where relevant,
 * (2) resizes to the target dimension, (3) writes WebP (quality 78–82, alpha kept)
 * into assets/img/, and (4) prints the resulting file size against its budget.
 *
 * Source→output→target follows prompt-undangan-pinisi.md (BAGIAN 1).
 * assets/source/ is never deployed; this script is the only thing that reads it.
 *
 * Run:  npm run optimize   (= node tools/optimize.mjs)
 * Needs: the "sharp" package (npm install).
 */

import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'assets', 'source');
const OUT_DIR = path.join(ROOT, 'assets', 'img');

// WebP quality is kept inside the spec's 78–82 band. The encoder tries the
// smallest quality in that band that meets the size cap; if even 78 is over,
// it keeps 78 and flags the file rather than dropping quality further.
const Q_MAX = 82;
const Q_MIN = 78;
const Q_STEP = 2;

/**
 * Jobs. Each: src (file in assets/source), out (file in assets/img), and a target.
 *   width / height  — target size in px (both ⇒ cover-crop, otherwise keep aspect)
 *   capKB           — budget from the spec
 *   trim            — trim transparent margins first (off for backgrounds & tiles)
 *   blur            — gaussian blur radius applied after resize
 *   duotone         — { lo, hi, contrast } maps luminance onto two hex colours
 *   modulate        — { saturation, brightness } to settle bright art into the navy scene
 *   alphaQuality    — WebP alpha quality (default 100); 80 is plenty for decoration
 *   cleanAlpha      — snap noisy alpha after resizing (see snapAlpha)
 *   recolor         — { box:[x0,y0,x1,y1] (0..1), maxLum, to, amount }: pixels darker than
 *                     maxLum inside the box are blended toward `to` (patches source flaws)
 *   tone            — { lo, hi, amount, contrast }: blend `amount` of a duotone over the
 *                     colour image (a partial grade, unlike `duotone` which replaces it)
 */
const JOBS = [
  // Cover background: full-bleed photo, no trim, cover-crop to portrait.
  { src: 'latar0.png', out: 'cover-bg.webp', width: 1080, height: 1920, capKB: 200, trim: false },
  // Soft/blurred derivative of the same source (Sections 1 & 9 backdrop).
  { src: 'latar0.png', out: 'cover-bg-soft.webp', width: 720, capKB: 70, trim: false, blur: 3 },
  // Cover backdrop toned to a single navy duotone so coloured foreground assets pop.
  // Section 2–selesai backdrops. Pesisir & dermaga are greyed to the same navy duotone as
  // the Cover's latar0, so text can sit on them without boxes; the sunset keeps its colour
  // for the closing section. The other zones are plain CSS textures.
  { src: 'latar-pesisir.png', out: 'bg-pesisir.webp', width: 900, height: 1600, capKB: 110, trim: false,
    duotone: { lo: '#14213D', hi: '#A9B8CF', contrast: 1.1 } },
  { src: 'latardermaga.png', out: 'bg-dermaga.webp', width: 900, height: 1600, capKB: 110, trim: false,
    duotone: { lo: '#14213D', hi: '#A9B8CF', contrast: 1.1 } },
  // landscape 3:2 source: the cover-crop keeps the upright centre (sun + its reflection)
  { src: 'latar-sunset.png', out: 'bg-sunset.webp', width: 900, height: 1600, capKB: 120, trim: false },
  { src: 'latar0.png', out: 'cover-bg-navy.webp', width: 900, height: 1600, capKB: 85, trim: false,
    duotone: { lo: '#14213D', hi: '#A9B8CF', contrast: 1.15 } },

  // Gate (transparent PNGs → trim).
  { src: 'frame0.png', out: 'arch-frame.webp', width: 860, capKB: 70, trim: true },
  { src: 'latar-frame0.png', out: 'arch-fill.webp', width: 860, capKB: 20, trim: true },

  // Monogram (favicon + accents).
  { src: 'icon-mempelai-NA.png', out: 'monogram-na.webp', height: 282, capKB: 10, trim: true },

  // Pinisi illustrations.
  // 680 (spec: 900): shown at most ~336 css px wide, and it is part of the Cover's initial load.
  { src: 'kapal-kiri.png', out: 'pinisi-side.webp', width: 680, capKB: 75, trim: true },
  { src: 'kapal-serong.png', out: 'pinisi-angle.webp', width: 900, capKB: 100, trim: true },
  { src: 'kapal-depan.png', out: 'pinisi-front.webp', width: 800, capKB: 90, trim: true },

  // Bugis houses.
  { src: 'rumah-adat1.png', out: 'house-1.webp', width: 800, capKB: 80, trim: true },
  { src: 'rumah-adat2.png', out: 'house-2.webp', width: 800, capKB: 80, trim: true },

  // Bride & groom illustrations.
  { src: 'mempelai_wanita.png', out: 'bride-illust.webp', height: 1100, capKB: 80, trim: true },
  { src: 'mempelai_pria.png', out: 'groom-illust.webp', height: 1100, capKB: 80, trim: true },

  // Cover frame, cut from the owner's sheets by tools/slice.mjs into assets/source/cut/.
  // Palms & green leaves are toned down a touch so the lime green sits in the night scene.
  { src: 'cut/kumpulan-pohon-kelapa-14.png', out: 'palm-lean.webp',  width: 360, capKB: 30, trim: false, cleanAlpha: true,
    alphaQuality: 80, modulate: { saturation: 0.8, brightness: 0.92 } },
  { src: 'cut/kumpulan-pohon-kelapa-03.png', out: 'palm-curve.webp', width: 360, capKB: 30, trim: false, cleanAlpha: true,
    alphaQuality: 80, modulate: { saturation: 0.8, brightness: 0.92 } },
  { src: 'cut/bunga-biru-emas-01.png', out: 'bloom-cascade.webp', width: 380, capKB: 24, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-emas-02.png', out: 'bloom-tall.webp',    width: 340, capKB: 32, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-emas-03.png', out: 'bloom-wide.webp',    width: 400, capKB: 24, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-04.png', out: 'sprig-berry.webp',  width: 160, capKB: 15, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-07.png', out: 'sprig-stem.webp',   width: 220, capKB: 17, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-11.png', out: 'sprig-branch.webp', width: 300, capKB: 12, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/daun-hijau-07.png', out: 'leaf-bush.webp', width: 280, capKB: 22, trim: false, cleanAlpha: true,
    alphaQuality: 80, modulate: { saturation: 0.7, brightness: 0.85 } },
  // Section frames (Section 2 onward): more of the owner's sheets, so each section's frame
  // uses different pieces. Flat blue flowers (bunga-biru-kecil), more blue sprigs, green leaves.
  { src: 'cut/bunga-biru-kecil-01.png', out: 'fb-wide-a.webp',   width: 420, capKB: 18, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-02.png', out: 'fb-wide-b.webp',   width: 420, capKB: 18, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-03.png', out: 'fb-wide-c.webp',   width: 420, capKB: 18, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-04.png', out: 'fb-wide-d.webp',   width: 420, capKB: 20, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-05.png', out: 'fb-corner-a.webp', width: 340, capKB: 18, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-06.png', out: 'fb-corner-b.webp', width: 300, capKB: 18, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-07.png', out: 'fb-corner-c.webp', width: 300, capKB: 18, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-08.png', out: 'fb-single-a.webp', width: 140, capKB: 8,  trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-16.png', out: 'fb-single-b.webp', width: 140, capKB: 8,  trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-11.png', out: 'fb-sprig-a.webp',  height: 340, capKB: 10, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-12.png', out: 'fb-sprig-b.webp',  height: 340, capKB: 8,  trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-13.png', out: 'fb-sprig-c.webp',  height: 340, capKB: 10, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-09.png', out: 'fb-single-c.webp', width: 120, capKB: 6, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-19.png', out: 'fb-single-d.webp', width: 140, capKB: 6, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-14.png', out: 'fb-berry.webp',    height: 300, capKB: 6, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-10.png', out: 'fb-leaf-a.webp',   height: 260, capKB: 6, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-15.png', out: 'fb-leaf-b.webp',   height: 260, capKB: 6, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/bunga-biru-kecil-18.png', out: 'fb-leaf-c.webp',   height: 260, capKB: 6, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-01.png', out: 'tk-leaf-a.webp', width: 200, capKB: 5, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-12.png', out: 'tk-leaf-b.webp', width: 200, capKB: 5, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-09.png', out: 'tk-bloom.webp',  width: 120, capKB: 5, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/daun-hijau-02.png', out: 'leaf-heart.webp', width: 300, capKB: 18, trim: false, cleanAlpha: true,
    alphaQuality: 80, modulate: { saturation: 0.7, brightness: 0.85 } },
  { src: 'cut/daun-hijau-04.png', out: 'leaf-long.webp', height: 320, capKB: 14, trim: false, cleanAlpha: true,
    alphaQuality: 80, modulate: { saturation: 0.7, brightness: 0.85 } },
  { src: 'cut/tangkai-biru-02.png', out: 'tk-flower.webp', width: 140, capKB: 8,  trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-05.png', out: 'tk-fern.webp',   width: 280, capKB: 18, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-06.png', out: 'tk-tulip.webp',  width: 260, capKB: 14, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-08.png', out: 'tk-branch.webp', width: 260, capKB: 16, trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/tangkai-biru-10.png', out: 'tk-star.webp',   width: 160, capKB: 8,  trim: false, cleanAlpha: true, alphaQuality: 80 },
  { src: 'cut/daun-hijau-01.png', out: 'leaf-vine.webp', width: 280, capKB: 16, trim: false, cleanAlpha: true,
    alphaQuality: 80, modulate: { saturation: 0.7, brightness: 0.85 } },
  { src: 'cut/daun-hijau-06.png', out: 'leaf-twig.webp', width: 280, capKB: 18, trim: false, cleanAlpha: true,
    alphaQuality: 80, modulate: { saturation: 0.7, brightness: 0.85 } },
  // Songkok recca (pemilik) — aksen bingkai potret mempelai pria.
  { src: 'songkok-recca.png', out: 'songkok-recca.webp', width: 300, capKB: 20, trim: true, alphaQuality: 80 },
  { src: 'NA-emas.png', out: 'monogram-na-gold.webp', height: 240, capKB: 12, trim: true },

  // Divider ribbon — tileable, so NO trim (trimming would break repeat-x).
  { src: 'motif-border.png', out: 'motif-border.webp', height: 48, capKB: 20, trim: false },
];

// referensi-section0.png and referensi-undangan-fisik.png are layout references
// only and are intentionally NOT optimized or deployed.

const GALLERY_RE = /^gallery-.+\.(png|jpe?g|webp)$/i;

function buildPipeline(sharp, srcPath, job) {
  let img = sharp(srcPath, { failOn: 'none' });
  if (job.trim) img = img.trim();
  if (job.width && job.height) {
    img = img.resize(job.width, job.height, { fit: 'cover', position: job.position ?? 'centre' });
  } else if (job.width) {
    img = img.resize({ width: job.width, withoutEnlargement: true });
  } else if (job.height) {
    img = img.resize({ height: job.height, withoutEnlargement: true });
  }
  if (job.blur) img = img.blur(job.blur);
  if (job.modulate) img = img.modulate(job.modulate);
  if (job.duotone) img = applyDuotone(img, job.duotone);
  return img;
}

const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// Luminance into all three channels, then a per-channel linear map so that
// black lands on `lo` and white on `hi` (contrast pivots around mid-grey).
function applyDuotone(img, { lo, hi, contrast = 1 }) {
  const L = [0.2126, 0.7152, 0.0722];
  const [l, h] = [hexToRgb(lo), hexToRgb(hi)];
  const a = l.map((lc, i) => ((h[i] - lc) / 255) * contrast);
  const b = l.map((lc, i) => lc + ((h[i] - lc) / 255) * (128 - 128 * contrast));
  return img.removeAlpha().recomb([L, L, L]).linear(a, b);
}

// Snap near-opaque alpha to 255 and near-clear to 0, keeping a (steeper) edge ramp.
// Cut sheets carry noisy alpha that otherwise costs ~30% extra bytes.
function snapAlpha(rgba) {
  for (let i = 3; i < rgba.length; i += 4) {
    const a = rgba[i];
    rgba[i] = a < 24 ? 0 : a > 200 ? 255 : Math.round(((a - 24) * 255) / 176);
  }
}

// Mix `amount` of a lo→hi duotone into each pixel (RGB or RGBA buffer).
function blendTone(px, channels, { lo, hi, amount, contrast = 1 }) {
  const [l, h] = [hexToRgb(lo), hexToRgb(hi)];
  for (let i = 0; i < px.length; i += channels) {
    let y = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
    y = Math.min(1, Math.max(0, (y - 0.5) * contrast + 0.5));
    for (let c = 0; c < 3; c++) {
      px[i + c] = Math.round(px[i + c] * (1 - amount) + (l[c] + (h[c] - l[c]) * y) * amount);
    }
  }
}

// Blend dark pixels inside a box (fractions of the image) toward a colour.
function recolorDark(px, { width, height, channels }, { box, maxLum, to, amount = 1 }) {
  const c = hexToRgb(to);
  const [x0, y0, x1, y1] = [box[0] * width, box[1] * height, box[2] * width, box[3] * height].map(Math.round);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * width + x) * channels;
      const lum = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
      if (lum > maxLum) continue;
      for (let k = 0; k < 3; k++) px[i + k] = Math.round(px[i + k] * (1 - amount) + c[k] * amount);
    }
  }
}

async function encode(sharp, srcPath, job) {
  let source = () => buildPipeline(sharp, srcPath, job);
  if (job.cleanAlpha || job.tone || job.recolor) {
    // Pixel-level passes: alpha is kept only when the art is a cut-out
    const pipe = job.cleanAlpha ? source().ensureAlpha() : source().removeAlpha();
    const { data, info } = await pipe.raw().toBuffer({ resolveWithObject: true });
    if (job.recolor) recolorDark(data, info, job.recolor);
    if (job.tone) blendTone(data, info.channels, job.tone);
    if (job.cleanAlpha) snapAlpha(data);
    const raw = { width: info.width, height: info.height, channels: info.channels };
    source = () => sharp(data, { raw });
  }

  // Walk quality high→low and keep the best one that fits the cap. Higher quality
  // only ever means a larger file, so the first fit (from the top) is the best
  // quality within budget; if nothing fits, the last attempt is Q_MIN (smallest).
  let smallest = null;
  for (let q = Q_MAX; q >= Q_MIN; q -= Q_STEP) {
    const { data, info } = await source()
      .webp({ quality: q, alphaQuality: job.alphaQuality ?? 100, effort: 6 })
      .toBuffer({ resolveWithObject: true });
    const attempt = { data, info, quality: q };
    if (info.size / 1024 <= job.capKB) return attempt; // best quality that fits
    smallest = attempt; // ends as the Q_MIN (smallest) attempt
  }
  return smallest; // nothing fit the cap; smallest available
}

function fmtKB(bytes) {
  return (bytes / 1024).toFixed(1).padStart(7) + ' KB';
}

async function run() {
  let sharp;
  try {
    ({ default: sharp } = await import('sharp'));
  } catch {
    console.error('✗ The "sharp" package is not installed.\n  Run:  npm install\n');
    process.exitCode = 1;
    return;
  }

  await fs.mkdir(OUT_DIR, { recursive: true });

  // Discover any gallery photos dropped into assets/source/.
  let galleryFiles = [];
  try {
    galleryFiles = (await fs.readdir(SRC_DIR)).filter((f) => GALLERY_RE.test(f)).sort();
  } catch { /* source dir missing — handled per-job below */ }

  const galleryJobs = galleryFiles.flatMap((f) => {
    const base = f.replace(/\.[^.]+$/, '');
    return [
      { src: f, out: `${base}.webp`, width: 1200, capKB: 180, trim: false },
      { src: f, out: `${base}-thumb.webp`, width: 400, capKB: 35, trim: false },
    ];
  });

  const jobs = [...JOBS, ...galleryJobs];

  console.log(`\nOptimizing ${jobs.length} asset(s) → assets/img/\n`);
  console.log(
    '  ' +
      'output'.padEnd(24) +
      'size'.padEnd(12) +
      'cap'.padEnd(10) +
      'dims'.padEnd(13) +
      'q',
  );
  console.log('  ' + '-'.repeat(62));

  let total = 0;
  let overBudget = 0;
  let missing = 0;

  for (const job of jobs) {
    const srcPath = path.join(SRC_DIR, job.src);
    try {
      await fs.access(srcPath);
    } catch {
      console.log(`  ${job.out.padEnd(24)}— source not found (${job.src}), skipped`);
      missing++;
      continue;
    }

    const { data, info, quality } = await encode(sharp, srcPath, job);
    await fs.writeFile(path.join(OUT_DIR, job.out), data);
    total += info.size;

    const over = info.size / 1024 > job.capKB;
    if (over) overBudget++;
    const flag = over ? ' ⚠ over' : '';
    console.log(
      '  ' +
        job.out.padEnd(24) +
        fmtKB(info.size).padEnd(12) +
        `≤${job.capKB}KB`.padEnd(10) +
        `${info.width}×${info.height}`.padEnd(13) +
        `${quality}${flag}`,
    );
  }

  console.log('  ' + '-'.repeat(62));
  console.log(`  total written: ${fmtKB(total).trim()} across ${jobs.length - missing} file(s)\n`);
  if (missing) console.log(`  ${missing} source file(s) missing (see above).`);
  if (overBudget) {
    console.log(
      `  ⚠ ${overBudget} file(s) exceed their size cap at quality ${Q_MIN}. ` +
        `Consider a smaller target dimension or a tighter source crop.\n`,
    );
  }

  // NOTE: og-image.jpg (1200×630, cover-bg + arch + names) is NOT produced here —
  // it needs the couple's names rendered with the display fonts, so it is generated
  // alongside the Cover (Section 0) work, not by this image pass.
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
