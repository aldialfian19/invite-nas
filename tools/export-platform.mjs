#!/usr/bin/env node
/**
 * export-platform.mjs — ekspor desain jadi gambar siap unggah ke platform undangan lain.
 *
 * Platform undangan biasanya menerima SATU gambar bingkai per halaman, bukan puluhan potongan
 * bunga yang dirangkai kode. Script ini membaca resep yang sama dengan situs (FL_SIZE, FLORA,
 * GARLANDS, CONFIG.assets di script.js), lalu menyusun gambarnya dengan sharp:
 *
 *   bingkai-<section>.webp     1080×1920 transparan — gugus bunga kiri-kanan; Ayat & Ucapan
 *                              juga berpita lipa' sabbe + ornamen sudut
 *   pembatas-1..3.webp         1080×… transparan — rangkaian bunga pembatas antar-section;
 *                              garis batas section ada tepat di tengah tingginya
 *   latar-polos.webp           1080×1920 — navy bertekstur (Ayat, Perjalanan, Ucapan, Hadiah)
 *   latar-laut.webp            1080×1920 — gradien laut fajar (Acara)
 *   latar-pesisir/dermaga/senja.webp
 *                              1080×1920 — latar foto + selaput navy persis seperti di situs
 *   bingkai-potret-wanita.webp / -pria.webp
 *                              bingkai belah ketupat transparan dengan jendela foto di tengah,
 *                              plus aksen (kipas / songkok recca + pinisi)
 *
 * Jalankan: npm run export:platform  → hasil di export/platform/
 * Ukuran CSS dari situs (lebar desain 375px) dikalikan S = 1080/375.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'export/platform');
const W = 1080, H = 1920, S = W / 375;           // 375 css px → 1080 px
const CW = 375, CH = H / S;                      // kotak halaman dalam css px (375×666,7)
const NAVY = { r: 10, g: 18, b: 38 };

/* ---------- baca resep dari script.js (satu sumber dengan situs) ---------- */
const js = await fs.readFile(path.join(ROOT, 'script.js'), 'utf8');
function literalAfter(marker) {
  const i = js.indexOf(marker);
  if (i < 0) throw new Error(`tidak ketemu: ${marker}`);
  let j = i + marker.length;
  while (!'{['.includes(js[j])) j++;
  const open = js[j], close = open === '{' ? '}' : ']';
  let depth = 0, k = j, str = null;
  for (; k < js.length; k++) {
    const c = js[k];
    if (str) { if (c === '\\') k++; else if (c === str) str = null; continue; }
    if (c === '"' || c === "'" || c === '`') { str = c; continue; }
    if (c === '/' && js[k + 1] === '/') { k = js.indexOf('\n', k); continue; }
    if (c === open) depth++;
    else if (c === close && --depth === 0) break;
  }
  return Function(`return (${js.slice(j, k + 1)});`)();
}
const ASSETS = literalAfter('  assets: ');
const FL_SIZE = literalAfter('const FL_SIZE = ');
const FLORA = literalAfter('const FLORA = ');
const GARLANDS = literalAfter('const GARLANDS = ');

/* ---------- potongan gambar ---------- */
const cache = new Map();
async function loadPiece(key, w, h, { flip = false, dusk = false, rotate = 0 } = {}) {
  const id = [key, w, h, flip, dusk, rotate].join('|');
  if (cache.has(id)) return cache.get(id);
  const file = path.join(ROOT, ASSETS[key]);
  let img = sharp(file, file.endsWith('.svg') ? { density: 600 } : {})
    .resize(Math.round(w), Math.round(h), { fit: 'fill' });
  if (flip) img = img.flop();
  if (dusk) img = img.modulate({ brightness: 0.35, saturation: 0.6 });
  let buf = await img.png().toBuffer();
  if (rotate) buf = await sharp(buf).rotate(rotate, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const meta = await sharp(buf).metadata();
  const out = { buf, w: meta.width, h: meta.height };
  cache.set(id, out);
  return out;
}

// filter: drop-shadow(0 dy blur rgba(10,18,38,a)) — bayangan dari alpha potongan
async function shadowOf(piece, dy, blur, alpha) {
  const pad = Math.ceil(blur * 2);
  const { data, info } = await sharp(piece.buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    px[i * 4] = NAVY.r; px[i * 4 + 1] = NAVY.g; px[i * 4 + 2] = NAVY.b;
    px[i * 4 + 3] = Math.round(data[i * 4 + 3] * alpha);
  }
  const buf = await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .blur(Math.max(0.3, blur / 2)).png().toBuffer();
  return { buf, dx: -pad, dy: dy - pad };
}

/* Susun lapisan ke kanvas; bagian di luar kanvas dipotong (seperti tepi layar) */
async function compose(width, height, layers, background = { r: 0, g: 0, b: 0, alpha: 0 }) {
  const ops = [];
  for (const L of layers) {
    let { buf } = L, left = Math.round(L.left), top = Math.round(L.top);
    let meta = await sharp(buf).metadata();
    // potong bagian di luar kanvas
    const x0 = Math.max(0, -left), y0 = Math.max(0, -top);
    const x1 = Math.min(meta.width, width - left), y1 = Math.min(meta.height, height - top);
    if (x1 <= x0 || y1 <= y0) continue;
    if (x0 || y0 || x1 < meta.width || y1 < meta.height) {
      buf = await sharp(buf).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).png().toBuffer();
      left += x0; top += y0;
    }
    ops.push({ input: buf, left, top });
  }
  return sharp({ create: { width, height, channels: 4, background } }).composite(ops);
}

/* ---------- posisi .fl seperti di style.css ---------- */
const px = (v, total) => (String(v).endsWith('%') ? (parseFloat(v) / 100) * total : parseFloat(v));
async function floraLayers(pieces, boxW = CW, boxH = CH) {
  const layers = [];
  for (const [key, pos, w, x, y, cls = ''] of pieces) {
    const [W0, H0] = FL_SIZE[key];
    const h = (w * H0) / W0;
    const c = cls.split(/\s+/);
    let left, top, rotate = 0;
    const X = px(x, boxW), Y = px(y, boxH);
    switch (pos) {
      case 'tl': left = X; top = Y; break;
      case 'tr': left = boxW - X - w; top = Y; break;
      case 'bl': left = X; top = boxH - Y - h; break;
      case 'br': left = boxW - X - w; top = boxH - Y - h; break;
      case 'lp': left = X; top = Y - 1.2 * w; break;
      case 'rp': left = boxW - X - w; top = Y - 1.2 * w; break;
      case 'tc': left = boxW / 2 - w / 2; top = Y; break;
      case 'bc': left = boxW / 2 - w / 2; top = boxH - Y - h; break;
    }
    if (c.includes('pair-l')) { left = boxW / 2 - 0.86 * w; rotate = -26; }
    if (c.includes('pair-r')) { left = boxW / 2 - 0.14 * w; rotate = 26; }
    const piece = await loadPiece(key, w * S, h * S, { flip: c.includes('flip'), dusk: c.includes('dusk'), rotate });
    // kipas berputar di porosnya (50% 94%): hitung pusat baru setelah diputar
    let L = left * S, T = top * S;
    if (rotate) {
      const t = (rotate * Math.PI) / 180, pw = w * S, ph = h * S;
      const pivX = L + 0.5 * pw, pivY = T + 0.94 * ph;
      const vx = 0, vy = -0.44 * ph;                        // pusat − poros
      const cx = pivX + vx * Math.cos(t) - vy * Math.sin(t);
      const cy = pivY + vx * Math.sin(t) + vy * Math.cos(t);
      L = cx - piece.w / 2; T = cy - piece.h / 2;
    }
    const sh = await shadowOf(piece, 6 * S, 10 * S, 0.35);
    layers.push({ buf: sh.buf, left: L + sh.dx, top: T + sh.dy });
    layers.push({ buf: piece.buf, left: L, top: T });
  }
  return layers;
}

/* ---------- pita kotak-kotak lipa' sabbe (sama dengan .band di CSS) ---------- */
function plaidSvg(w, h, { rotate = 0, border = true } = {}) {
  const p = 34 * S, u = S;
  const tf = rotate ? ` patternTransform="rotate(${rotate})"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs><pattern id="p" width="${p}" height="${p}" patternUnits="userSpaceOnUse"${tf}>
    <rect width="${p}" height="${p}" fill="#3A64AA"/>
    <g fill="rgb(14,23,44)" fill-opacity=".5">
      <rect y="0" width="${p}" height="${6 * u}"/><rect y="${17 * u}" width="${p}" height="${6 * u}"/></g>
    <g fill="rgb(14,23,44)" fill-opacity=".5">
      <rect x="0" width="${6 * u}" height="${p}"/><rect x="${17 * u}" width="${6 * u}" height="${p}"/></g>
    <rect y="${11 * u}" width="${p}" height="${2 * u}" fill="#F5F7FA" fill-opacity=".85"/>
    <rect y="${22 * u}" width="${p}" height="${u}" fill="#E2C88F" fill-opacity=".95"/>
    <rect x="${11 * u}" width="${2 * u}" height="${p}" fill="#F5F7FA" fill-opacity=".85"/>
    <rect x="${22 * u}" width="${u}" height="${p}" fill="#E2C88F" fill-opacity=".95"/>
  </pattern></defs>
  <rect width="${w}" height="${h}" fill="url(#p)"/>
  ${border ? `<rect x="${u / 2}" y="${u / 2}" width="${w - u}" height="${h - u}" fill="none" stroke="#C9A96E" stroke-opacity=".9" stroke-width="${u}"/>` : ''}
</svg>`;
}
async function bandLayers() {
  const t = 22 * S, sw = 14 * S, inset = 8 * S;
  const mk = async (w, h) => sharp(Buffer.from(plaidSvg(Math.round(w), Math.round(h)))).png().toBuffer();
  const layers = [];
  for (const [w, h, l, tp] of [[sw, H, inset, 0], [sw, H, W - inset - sw, 0], [W, t, 0, 0], [W, t, 0, H - t]]) {
    const buf = await mk(w, h);
    const sh = await shadowOf({ buf }, 2 * S, 6 * S, 0.45);
    layers.push({ buf: sh.buf, left: l + sh.dx, top: tp + sh.dy }, { buf, left: l, top: tp });
  }
  return layers;
}
async function cornerLayers() {
  const size = Math.round(90 * S);                   // clamp(78px, 24vw, 96px) di lebar 375 = 90px
  const base = await sharp(path.join(ROOT, ASSETS.cornerOrnament), { density: 600 }).resize(size, size).png().toBuffer();
  const v = [[base, 0, 0], [await sharp(base).flop().toBuffer(), W - size, 0],
    [await sharp(base).flip().toBuffer(), 0, H - size], [await sharp(base).flip().flop().toBuffer(), W - size, H - size]];
  const layers = [];
  for (const [buf, l, t] of v) {
    const sh = await shadowOf({ buf }, 3 * S, 5 * S, 0.45);
    layers.push({ buf: sh.buf, left: l + sh.dx, top: t + sh.dy }, { buf, left: l, top: t });
  }
  return layers;
}

// radial-gradient(ellipse RX RY at 50% CY) dari CSS → atribut radialGradient SVG (satuan kotak)
const ellipse = (rx, ry, cy) =>
  `cx=".5" cy="${cy}" r=".5" gradientTransform="translate(.5 ${cy}) scale(${2 * rx} ${2 * ry}) translate(-.5 -${cy})"`;

/* ---------- ekspor ---------- */
await fs.mkdir(OUT, { recursive: true });
const report = [];
async function save(name, pipeline) {
  const file = path.join(OUT, name);
  await pipeline.webp({ quality: 88, alphaQuality: 90, effort: 5 }).toFile(file);
  const { size } = await fs.stat(file);
  const m = await sharp(file).metadata();
  report.push(`  ${name.padEnd(30)} ${`${m.width}×${m.height}`.padStart(10)}  ${(size / 1024).toFixed(1).padStart(6)} KB`);
}

// 1. Bingkai per section
const BOXED = ['ayat', 'ucapan'];
for (const [id, pieces] of Object.entries(FLORA)) {
  const layers = [];
  if (BOXED.includes(id)) layers.push(...(await bandLayers()));
  layers.push(...(await floraLayers(pieces)));
  if (BOXED.includes(id)) layers.push(...(await cornerLayers()));
  await save(`bingkai-${id}.webp`, await compose(W, H, layers));
}

// 2. Rangkaian pembatas (garis batas section = tengah tinggi gambar)
for (const [i, row] of GARLANDS.entries()) {
  const items = [];
  let half = 0;
  for (const [key, leftPct, w, cy, rot = 0, cls = ''] of row) {
    const [W0, H0] = FL_SIZE[key];
    const h = (w * H0) / W0;
    const piece = await loadPiece(key, w * S, h * S, { flip: /\bmir\b/.test(cls), rotate: rot });
    const cx = (leftPct / 100) * W, cyPx = cy * S;
    half = Math.max(half, Math.abs(cyPx - piece.h / 2), Math.abs(cyPx + piece.h / 2));
    items.push({ piece, cx, cyPx });
  }
  const pad = Math.ceil(20 * S), Hd = Math.ceil(2 * half + 2 * pad), mid = Hd / 2;
  const layers = [];
  for (const { piece, cx, cyPx } of items) {
    const L = cx - piece.w / 2, T = mid + cyPx - piece.h / 2;
    const sh = await shadowOf(piece, 6 * S, 10 * S, 0.35);
    layers.push({ buf: sh.buf, left: L + sh.dx, top: T + sh.dy }, { buf: piece.buf, left: L, top: T });
  }
  // potong ruang kosong atas-bawah, tetap simetris terhadap garis batas
  const full = await (await compose(W, Hd, layers)).png().toBuffer();
  const { data, info } = await sharp(full).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let y0 = info.height, y1 = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    if (data[(y * info.width + x) * 4 + 3] > 8) { if (y < y0) y0 = y; if (y > y1) y1 = y; break; }
  }
  const reach = Math.ceil(Math.max(mid - y0, y1 - mid)) + 4;
  const top = Math.max(0, Math.floor(mid - reach)), height = Math.min(Hd - top, 2 * reach);
  await save(`pembatas-${i + 1}.webp`, sharp(full).extract({ left: 0, top, width: W, height }));
}

// 3. Latar polos (gradien CSS .zone-plain & .zone-sea)
const noise = `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="${0.9 / S}" numOctaves="2" stitchTiles="stitch"/>
  <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .06 0"/></filter>`;
const grid = (g) => `<pattern id="g" width="${56 * S}" height="${56 * S}" patternUnits="userSpaceOnUse">
  <rect width="${56 * S}" height="${S}" fill="rgb(201,169,110)" fill-opacity="${g}"/>
  <rect width="${S}" height="${56 * S}" fill="rgb(201,169,110)" fill-opacity="${g}"/>
  <rect y="${28 * S}" width="${56 * S}" height="${2 * S}" fill="rgb(245,247,250)" fill-opacity=".03"/>
  <rect x="${28 * S}" width="${2 * S}" height="${56 * S}" fill="rgb(245,247,250)" fill-opacity=".03"/>
  <rect y="${0}" width="${56 * S}" height="${S}" transform="translate(0 ${28 * S - S})" fill="none"/></pattern>`;
const polos = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${noise}${grid(0.05)}
  <linearGradient id="b" x2="0" y2="1"><stop offset="0" stop-color="#1A2B4D"/><stop offset=".6" stop-color="#14213D"/><stop offset="1" stop-color="#111B33"/></linearGradient>
  <radialGradient id="r" ${ellipse(.9, .5, .4)}><stop offset="0" stop-color="rgb(169,184,207)" stop-opacity=".16"/><stop offset="1" stop-color="rgb(169,184,207)" stop-opacity="0"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#b)"/><rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#r)"/><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
const laut = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${noise}
  <linearGradient id="b" x2="0" y2="1"><stop offset="0" stop-color="#3B5687"/><stop offset=".35" stop-color="#24396A"/><stop offset=".7" stop-color="#1D2F52"/><stop offset="1" stop-color="#14213D"/></linearGradient>
  <radialGradient id="r" ${ellipse(.7, .3, .22)}><stop offset="0" stop-color="rgb(255,226,160)" stop-opacity=".22"/><stop offset="1" stop-color="rgb(255,226,160)" stop-opacity="0"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#b)"/><rect width="100%" height="100%" fill="url(#r)"/><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
await save('latar-polos.webp', sharp(Buffer.from(polos)));
await save('latar-laut.webp', sharp(Buffer.from(laut)));

// Latar foto dengan selaput navy yang sama seperti di situs (.zone-bg::after), supaya tampil
// identik di platform: pesisir & dermaga (duotone) dan senja (selaput lebih pekat di tengah).
const scrim = (senja) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
  <linearGradient id="l" x2="0" y2="1">${senja
    ? '<stop offset="0" stop-color="rgb(20,33,61)" stop-opacity=".35"/><stop offset=".4" stop-color="rgb(20,33,61)" stop-opacity="0"/><stop offset="1" stop-color="rgb(20,33,61)" stop-opacity=".5"/>'
    : '<stop offset="0" stop-color="rgb(20,33,61)" stop-opacity=".5"/><stop offset=".45" stop-color="rgb(20,33,61)" stop-opacity=".3"/><stop offset="1" stop-color="rgb(20,33,61)" stop-opacity=".6"/>'}</linearGradient>
  <radialGradient id="r" ${senja ? ellipse(.95, .6, .5) : ellipse(.8, .45, .55)}>${senja
    ? '<stop offset="0" stop-color="rgb(16,26,50)" stop-opacity=".8"/><stop offset="1" stop-color="rgb(16,26,50)" stop-opacity=".3"/>'
    : '<stop offset="0" stop-color="rgb(20,33,61)" stop-opacity=".5"/><stop offset="1" stop-color="rgb(20,33,61)" stop-opacity="0"/>'}</radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#r)"/><rect width="100%" height="100%" fill="url(#l)"/></svg>`;
for (const [name, key, senja] of [['latar-pesisir.webp', 'bgPesisir', false], ['latar-dermaga.webp', 'bgDermaga', false], ['latar-senja.webp', 'bgSunset', true]]) {
  const base = await sharp(path.join(ROOT, ASSETS[key])).resize(W, H, { fit: 'cover' }).png().toBuffer();
  await save(name, sharp(base).composite([{ input: Buffer.from(scrim(senja)) }]));
}

// 4. Bingkai potret belah ketupat (jendela foto transparan) + aksen
async function portrait(name, accents) {
  const P = Math.round(300 * S);                    // potret 300 css px
  const M = Math.round(0.16 * P);                   // ruang untuk aksen di luar belah ketupat
  const C = P + 2 * M;
  const dia = (inset) => {
    const a = inset, b = P - inset, m = P / 2;
    return `${m},${a} ${b},${m} ${m},${b} ${a},${m}`;
  };
  const u = S;
  const pad = Math.round(20 * u);                   // ruang untuk kancing di ujung-ujung
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${P + 2 * pad}" height="${P + 2 * pad}"><defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1DDA9"/><stop offset=".45" stop-color="#B08A45"/><stop offset=".7" stop-color="#E9CF94"/><stop offset="1" stop-color="#9C7638"/></linearGradient>
    <pattern id="p" width="${28 * u}" height="${28 * u}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="${28 * u}" height="${28 * u}" fill="#3A64AA"/>
      <rect width="${5 * u}" height="${28 * u}" fill="rgb(14,23,44)" fill-opacity=".5"/>
      <rect x="${9 * u}" width="${2 * u}" height="${28 * u}" fill="#F5F7FA" fill-opacity=".85"/>
      <rect y="${9 * u}" width="${28 * u}" height="${2 * u}" fill="#F5F7FA" fill-opacity=".85"/>
      <rect x="${18 * u}" width="${u}" height="${28 * u}" fill="#E2C88F" fill-opacity=".95"/>
      <rect y="${18 * u}" width="${28 * u}" height="${u}" fill="#E2C88F" fill-opacity=".95"/></pattern>
    <mask id="hole"><rect width="${P}" height="${P}" fill="#fff"/><polygon points="${dia(31 * u)}" fill="#000"/></mask></defs>
    <g transform="translate(${pad} ${pad})"><g mask="url(#hole)">
      <polygon points="${dia(0)}" fill="url(#gold)"/>
      <polygon points="${dia(7 * u)}" fill="url(#p)"/>
      <polygon points="${dia(27 * u)}" fill="url(#gold)"/>
    </g>
    ${[[P / 2, 0], [P, P / 2], [P / 2, P], [0, P / 2]].map(([x, y]) => `
      <g transform="translate(${x} ${y}) rotate(45)">
        <rect x="${-13 * u}" y="${-13 * u}" width="${26 * u}" height="${26 * u}" fill="#C9A96E"/>
        <rect x="${-12 * u}" y="${-12 * u}" width="${24 * u}" height="${24 * u}" fill="#14213D"/>
        <rect x="${-10 * u}" y="${-10 * u}" width="${20 * u}" height="${20 * u}" fill="url(#gold)"/>
        <circle r="${3 * u}" fill="#14213D"/></g>`).join('')}
  </g></svg>`;
  const frame = await sharp(Buffer.from(svg)).png().toBuffer();
  const sh = await shadowOf({ buf: frame }, 16 * S, 26 * S, 0.5);
  const layers = [{ buf: sh.buf, left: M - pad + sh.dx, top: M - pad + sh.dy }, { buf: frame, left: M - pad, top: M - pad }];
  for (const a of accents) {
    const [W0, H0] = FL_SIZE[a.key] || a.size;
    const w = a.w * P, h = (w * H0) / W0;
    const piece = await loadPiece(a.key, w, h, { flip: a.flip, rotate: a.rotate });
    // posisi seperti .acc-l / .acc-r (left/right & bottom dalam % lebar potret)
    const pl = a.side === 'l' ? M + a.x * P : M + P - a.x * P - w;
    const pt = M + P - a.bottom * P - h;
    let L = pl, T = pt;
    if (a.rotate) {                                   // poros 50% 94% (kipas) / 50% 100% (songkok)
      const t = (a.rotate * Math.PI) / 180, oy = a.pivotY ?? 0.94;
      const pivX = pl + w / 2, pivY = pt + oy * h, vy = (0.5 - oy) * h;
      const cx = pivX - vy * Math.sin(t), cy = pivY + vy * Math.cos(t);
      L = cx - piece.w / 2; T = cy - piece.h / 2;
    }
    const s2 = await shadowOf(piece, 6 * S, 10 * S, 0.35);
    layers.push({ buf: s2.buf, left: L + s2.dx, top: T + s2.dy }, { buf: piece.buf, left: L, top: T });
  }
  await save(name, await compose(C, C, layers));
}
await portrait('bingkai-potret-wanita.webp', [
  { key: 'kipasMerak', side: 'l', x: -0.08, bottom: -0.02, w: 0.52, rotate: -30 },
  { key: 'kipasMerak', side: 'r', x: -0.08, bottom: -0.02, w: 0.52, rotate: 30, flip: true },
]);
await portrait('bingkai-potret-pria.webp', [
  { key: 'songkokRecca', side: 'l', x: -0.04, bottom: 0.04, w: 0.40, rotate: -10, pivotY: 1 },
  { key: 'pinisiSide', side: 'r', x: -0.12, bottom: 0.02, w: 0.50, size: [680, 480] },
]);

console.log(`export/platform/  (${report.length} file)\n${report.join('\n')}`);
