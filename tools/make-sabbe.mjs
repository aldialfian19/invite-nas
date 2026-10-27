#!/usr/bin/env node
/**
 * make-sabbe.mjs — generates the lipa' sabbe drape for Section 1
 * (assets/svg/gen/sabbe-drape.svg).
 *
 * One drape = the LEFT half of the top of the screen: a plaid silk swag hanging from
 * the top-left corner like a curtain drawn back and tied at the side (concave edge),
 * the edge trimmed with gold + white and bead tassels, and a gold tie-back knot at the
 * side. The centre pennant and the top gold line are separate, static elements in
 * index.html, because the two drapes sway out of phase. The right drape is the same
 * file mirrored in CSS. Plaid = blue ground with darker warp/weft bands and crossing
 * white and gold threads, rotated to read as draped fabric.
 *
 * Usage: node tools/make-sabbe.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'svg', 'gen');

const W = 200;          // half screen width in drawing units
const H = 230;          // drawing height (swag tip + tie-back tassel)
const TOP = 156;        // where the swag leaves the top edge
const TIP = 186;        // where the swag meets the side edge
const C = { x: 52, y: 54 };   // control point: edge curves toward the corner (drawn-back curtain)

const BLUE = '#23458A', BLUE_DEEP = '#162C5C', NAVY = '#14213D', GOLD = '#C9A96E', GOLD_LIGHT = '#E2C88F', WHITE = '#F5F7FA';

// Point on the swag curve (quadratic from (TOP,0) via C to (0,TIP))
const q = (t) => ({
  x: (1 - t) ** 2 * TOP + 2 * (1 - t) * t * C.x,
  y: 2 * (1 - t) * t * C.y + t ** 2 * TIP,
});
const swag = `M${TOP} 0Q${C.x} ${C.y} 0 ${TIP}`;

// Bead tassels hanging just outside the trim (skip the very ends)
const tassels = Array.from({ length: 8 }, (_, i) => {
  const t = 0.1 + (i * 0.8) / 7;
  const p = q(t);
  return `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><path d="M0 4v4" stroke="${GOLD}" stroke-width=".9"/><circle cy="10" r="2.1" fill="${GOLD_LIGHT}"/><path d="M-1.2 12l-.4 3.2M0 12.2v3.6M1.2 12l.4 3.2" stroke="${GOLD}" stroke-width=".6"/></g>`;
}).join('');

// Fold shadows + highlights radiating from the hung corner, ending on the curved edge
const folds = [0.16, 0.36, 0.58, 0.8].map((t, i) => {
  const a = q(t - 0.05), b = q(t + 0.05);
  const fill = i % 2 ? WHITE : NAVY;
  const op = i % 2 ? 0.07 : 0.3;
  return `<path d="M0 0L${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}Z" fill="${fill}" opacity="${op}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <!-- Tirai lipa' sabbe kiri (kanan = cermin CSS). Dibuat oleh tools/make-sabbe.mjs -->
  <defs>
    <pattern id="plaid" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
      <rect width="20" height="20" fill="${BLUE}"/>
      <rect width="6" height="20" fill="${BLUE_DEEP}"/>
      <rect width="20" height="6" fill="${BLUE_DEEP}" opacity=".7"/>
      <rect x="10" width="1.2" height="20" fill="${WHITE}" opacity=".42"/>
      <rect y="10" width="20" height="1.2" fill="${WHITE}" opacity=".42"/>
      <rect x="15.5" width="1" height="20" fill="${GOLD}" opacity=".85"/>
      <rect y="15.5" width="20" height="1" fill="${GOLD}" opacity=".85"/>
    </pattern>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}" stop-opacity=".45"/><stop offset=".6" stop-color="${NAVY}" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- kain yang menjuntai dari sudut -->
  <path d="M0 0H${TOP}Q${C.x} ${C.y} 0 ${TIP}Z" fill="url(#plaid)"/>
  <path d="M0 0H${TOP}Q${C.x} ${C.y} 0 ${TIP}Z" fill="url(#shade)"/>
  ${folds}

  <!-- pita tepi: emas tebal, garis putih, emas tipis -->
  <path d="${swag}" fill="none" stroke="${GOLD}" stroke-width="7"/>
  <path d="${swag}" fill="none" stroke="${WHITE}" stroke-width="1.6" opacity=".9"/>
  <path d="${swag}" fill="none" stroke="${GOLD_LIGHT}" stroke-width=".8" stroke-dasharray="1 5" transform="translate(-2.5 -1.2)"/>
  ${tassels}

  <!-- ikatan tali emas di sisi, dengan rumbai -->
  <g transform="translate(5 ${TIP - 4})">
    <ellipse rx="9" ry="6" fill="${GOLD}"/>
    <ellipse rx="5.5" ry="3.4" fill="${GOLD_LIGHT}"/>
    <path d="M-2 5c-1 8 1 14 2 18M2 5c1 8-1 14-2 18" stroke="${GOLD}" stroke-width="1.6" fill="none"/>
    <path d="M-4 22h8l-1.5 14h-5Z" fill="${GOLD}"/>
    <path d="M-3 24h6" stroke="${GOLD_LIGHT}" stroke-width="1"/>
  </g>

</svg>
`;

await fs.writeFile(path.join(OUT, 'sabbe-drape.svg'), svg);
console.log(`sabbe-drape.svg ${(svg.length / 1024).toFixed(1)} KB`);
