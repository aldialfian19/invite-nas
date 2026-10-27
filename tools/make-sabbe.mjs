#!/usr/bin/env node
/**
 * make-sabbe.mjs — generates the lipa' sabbe border tiles for the Section 1 frame
 * (assets/svg/gen/sabbe-h.svg for top/bottom, sabbe-v.svg for left/right).
 *
 * Blue silk ground with a woven check (crossing translucent white stripes), gold +
 * white edge lines, and a chain of white diamonds with gold centres. Every element
 * that touches the tile's ends is split across both ends, so the tile repeats
 * without a seam. The vertical tile is the same drawing rotated 90°.
 *
 * Usage: node tools/make-sabbe.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'svg', 'gen');
const L = 64;   // tile length along the band
const T = 30;   // band thickness

const BLUE = '#23458A', BLUE_DEEP = '#1A3266', NAVY = '#14213D', GOLD = '#C9A96E', GOLD_LIGHT = '#E2C88F', WHITE = '#F5F7FA';

// Drawn for a horizontal band: x along the band (0..L), y across it (0..T).
const art = `
  <rect width="${L}" height="${T}" fill="${BLUE}"/>
  <!-- tenunan kotak-kotak: lajur putih tipis yang bersilangan -->
  <g fill="${WHITE}">
    <rect x="12" width="6" height="${T}" opacity=".13"/><rect x="46" width="6" height="${T}" opacity=".13"/>
    <rect x="15" width="1" height="${T}" opacity=".35"/><rect x="49" width="1" height="${T}" opacity=".35"/>
    <rect y="9" width="${L}" height="12" opacity=".08"/>
  </g>
  <rect y="9" width="${L}" height="12" fill="${BLUE_DEEP}" opacity=".35"/>
  <!-- tepi: garis emas & putih -->
  <rect y="0.5" width="${L}" height="2" fill="${GOLD}"/>
  <rect y="${T - 2.5}" width="${L}" height="2" fill="${GOLD}"/>
  <rect y="4" width="${L}" height="1" fill="${WHITE}" opacity=".85"/>
  <rect y="${T - 5}" width="${L}" height="1" fill="${WHITE}" opacity=".85"/>
  <!-- rangkaian belah ketupat -->
  <path d="M32 6.5L42.5 15 32 23.5 21.5 15Z" fill="${NAVY}" stroke="${WHITE}" stroke-width="1.4"/>
  <path d="M32 10.5L37 15 32 19.5 27 15Z" fill="${GOLD_LIGHT}"/>
  <circle cx="32" cy="15" r="1.3" fill="${NAVY}"/>
  <!-- titik emas di antara ketupat (separuh di tiap ujung tile) -->
  <circle cx="0" cy="15" r="2.2" fill="${GOLD}"/><circle cx="${L}" cy="15" r="2.2" fill="${GOLD}"/>
  <path d="M5 15h8M${L - 13} 15h8" stroke="${GOLD}" stroke-width="1" opacity=".8"/>
`;

const h = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${T}" width="${L}" height="${T}">
  <!-- Pita lipa' sabbe horizontal, tile ${L}×${T} bersambung mulus (dibuat oleh tools/make-sabbe.mjs) -->${art}</svg>
`;
const v = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${T} ${L}" width="${T}" height="${L}">
  <!-- Pita lipa' sabbe vertikal = gambar horizontal diputar 90° (dibuat oleh tools/make-sabbe.mjs) -->
  <g transform="translate(${T} 0) rotate(90)">${art}</g>
</svg>
`;

await fs.writeFile(path.join(OUT, 'sabbe-h.svg'), h);
await fs.writeFile(path.join(OUT, 'sabbe-v.svg'), v);
console.log(`sabbe-h.svg ${(h.length / 1024).toFixed(1)} KB, sabbe-v.svg ${(v.length / 1024).toFixed(1)} KB`);
