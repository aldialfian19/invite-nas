#!/usr/bin/env node
/**
 * slice.mjs — find the separate elements on a transparent asset sheet.
 *
 * Downsamples the alpha channel, merges nearby pixels (so a berry next to its
 * bouquet stays one piece), labels connected regions and prints each region's
 * crop box in ORIGINAL pixels. Copy the boxes you want into a job's `crop`
 * in tools/optimize.mjs. With --preview <dir>, also writes a numbered contact
 * sheet so you can see which box is which.
 *
 * With --export <dir> --pick 1,3, writes the picked elements as separate PNGs
 * (<sheet>-NN.png), masked to their own pixels so neighbours whose boxes
 * overlap are not dragged along, and downscaled to at most --max px.
 *
 * Usage: node tools/slice.mjs <sheet.png> [--merge 12] [--min 0.002] [--preview dir]
 *                             [--export dir --pick 1,3 [--max 1600]]
 *   --merge  gap (in preview px, sheet scaled to 1000px wide) still counted as one element
 *   --min    ignore regions smaller than this fraction of the sheet area
 */

import path from 'node:path';
import fs from 'node:fs/promises';
import sharp from 'sharp';

const args = process.argv.slice(2);
const file = args[0];
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? def : args[i + 1];
};
if (!file) {
  console.error('Usage: node tools/slice.mjs <sheet.png> [--merge 12] [--min 0.002] [--preview dir]');
  process.exit(1);
}
const MERGE = Number(opt('merge', 12));
const MIN_FRAC = Number(opt('min', 0.002));
const PREVIEW = opt('preview', null);
const EXPORT = opt('export', null);
const PICK = (opt('pick', '') || '').split(',').filter(Boolean).map(Number);
const MAX = Number(opt('max', 1600));

const meta = await sharp(file).metadata();
const W = 1000;
const scale = meta.width / W;
const H = Math.round(meta.height / scale);

const alpha = await sharp(file).extractChannel(3).resize(W, H, { fit: 'fill' }).raw().toBuffer();
const solid = new Uint8Array(W * H);
for (let i = 0; i < alpha.length; i++) solid[i] = alpha[i] > 16 ? 1 : 0;

// Dilate with a square of radius MERGE (separable: rows, then columns).
function dilate(src, r) {
  const tmp = new Uint8Array(W * H);
  const out = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    let run = -Infinity;
    for (let x = 0; x < W; x++) { if (src[y * W + x]) run = x; tmp[y * W + x] = x - run <= r ? 1 : 0; }
    run = Infinity;
    for (let x = W - 1; x >= 0; x--) { if (src[y * W + x]) run = x; if (run - x <= r) tmp[y * W + x] = 1; }
  }
  for (let x = 0; x < W; x++) {
    let run = -Infinity;
    for (let y = 0; y < H; y++) { if (tmp[y * W + x]) run = y; out[y * W + x] = y - run <= r ? 1 : 0; }
    run = Infinity;
    for (let y = H - 1; y >= 0; y--) { if (tmp[y * W + x]) run = y; if (run - y <= r) out[y * W + x] = 1; }
  }
  return out;
}
const merged = dilate(solid, MERGE);

// Label connected regions of the dilated mask; bbox from the undilated pixels.
const label = new Int32Array(W * H);
const regions = [];
const stack = [];
let nextId = 0; // every component gets its own id, kept or not, so masks never collide
for (let start = 0; start < W * H; start++) {
  if (!merged[start] || label[start]) continue;
  const id = ++nextId;
  const r = { id, x0: W, y0: H, x1: -1, y1: -1, px: 0 };
  label[start] = id; stack.push(start);
  while (stack.length) {
    const p = stack.pop();
    const x = p % W, y = (p - x) / W;
    if (solid[p]) {
      r.px++;
      if (x < r.x0) r.x0 = x; if (x > r.x1) r.x1 = x;
      if (y < r.y0) r.y0 = y; if (y > r.y1) r.y1 = y;
    }
    for (const q of [p - 1, p + 1, p - W, p + W]) {
      if (q < 0 || q >= W * H) continue;
      if ((q === p - 1 && x === 0) || (q === p + 1 && x === W - 1)) continue;
      if (merged[q] && !label[q]) { label[q] = id; stack.push(q); }
    }
  }
  if (r.px >= MIN_FRAC * W * H) regions.push(r);
}

// Reading order: top-to-bottom rows, then left-to-right.
regions.sort((a, b) => (Math.abs(a.y0 - b.y0) < 40 ? a.x0 - b.x0 : a.y0 - b.y0));

const pad = 2;
const boxes = regions.map((r, i) => {
  const left = Math.max(0, Math.floor((r.x0 - pad) * scale));
  const top = Math.max(0, Math.floor((r.y0 - pad) * scale));
  const right = Math.min(meta.width, Math.ceil((r.x1 + 1 + pad) * scale));
  const bottom = Math.min(meta.height, Math.ceil((r.y1 + 1 + pad) * scale));
  return { n: i + 1, left, top, width: right - left, height: bottom - top, preview: r };
});

console.log(`${path.basename(file)}  ${meta.width}×${meta.height}  → ${boxes.length} element(s)`);
for (const b of boxes) {
  console.log(`  #${String(b.n).padStart(2)}  crop: { left: ${b.left}, top: ${b.top}, width: ${b.width}, height: ${b.height} }`);
}

if (PREVIEW) {
  await fs.mkdir(PREVIEW, { recursive: true });
  const rects = boxes.map(({ n, preview: r }) => `
    <rect x="${r.x0}" y="${r.y0}" width="${r.x1 - r.x0}" height="${r.y1 - r.y0}" fill="none" stroke="#ff2d55" stroke-width="2"/>
    <rect x="${r.x0}" y="${r.y0}" width="34" height="24" fill="#ff2d55"/>
    <text x="${r.x0 + 17}" y="${r.y0 + 18}" font-size="18" font-family="Arial" font-weight="bold" fill="#fff" text-anchor="middle">${n}</text>`).join('');
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${rects}</svg>`);
  const out = path.join(PREVIEW, path.basename(file, '.png') + '-boxes.png');
  await sharp(file).resize(W, H, { fit: 'fill' })
    .flatten({ background: '#1D2F52' })
    .composite([{ input: svg }])
    .png().toFile(out);
  console.log(`  preview → ${out}`);
}

if (EXPORT) {
  await fs.mkdir(EXPORT, { recursive: true });
  const base = path.basename(file, '.png');
  for (const n of PICK) {
    const b = boxes.find((x) => x.n === n);
    if (!b) { console.error(`  #${n} not found`); continue; }

    // Region mask (dilated label = the element plus a small margin, nothing else)
    const mask = Buffer.alloc(W * H);
    for (let i = 0; i < W * H; i++) mask[i] = label[i] === b.preview.id ? 255 : 0;
    const mx = Math.floor(b.left / scale), my = Math.floor(b.top / scale);
    const mw = Math.min(W - mx, Math.ceil(b.width / scale)), mh = Math.min(H - my, Math.ceil(b.height / scale));
    // extractChannel(0): sharp otherwise widens single-band raw input to sRGB on output
    const { data: m, info: mi } = await sharp(mask, { raw: { width: W, height: H, channels: 1 } })
      .extract({ left: mx, top: my, width: mw, height: mh })
      .resize(b.width, b.height, { fit: 'fill', kernel: 'linear' })
      .extractChannel(0)
      .raw().toBuffer({ resolveWithObject: true });
    if (mi.channels !== 1 || m.length !== b.width * b.height) throw new Error(`mask shape ${mi.width}x${mi.height}x${mi.channels}`);

    const { data, info } = await sharp(file)
      .extract({ left: b.left, top: b.top, width: b.width, height: b.height })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    // Apply the mask and track the opaque bounding box (sharp's trim() guesses the
    // background from the top-left pixel, which can wipe out the whole element).
    // Alpha is also snapped: these sheets carry noisy alpha (interiors jitter at
    // 230-254, faint haze below 24) that costs ~35% extra bytes once encoded.
    let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
    for (let i = 0; i < m.length; i++) {
      const raw = (data[i * 4 + 3] * m[i]) / 255;
      const a = raw < 24 ? 0 : raw > 200 ? 255 : Math.round(((raw - 24) * 255) / 176);
      data[i * 4 + 3] = a;
      if (a > 8) {
        const x = i % info.width, y = (i - x) / info.width;
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }

    const out = path.join(EXPORT, `${base}-${String(n).padStart(2, '0')}.png`);
    await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
      .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
      .resize(MAX, MAX, { fit: 'inside', withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(out);
    const st = await fs.stat(out);
    console.log(`  export #${n} → ${out} (${(st.size / 1024).toFixed(0)} KB)`);
  }
}
