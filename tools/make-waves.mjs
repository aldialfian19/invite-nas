#!/usr/bin/env node
/**
 * make-waves.mjs — generates the three tileable wave layers for Section 1
 * (assets/svg/gen/wave-back|mid|front.svg).
 *
 * Crests use a cusp shape (pointed tops, rounded troughs, like real swell) built
 * from |sin| terms with whole-number cycles across the 1440-wide tile, so y and
 * slope match at x=0 and x=1440 and the tile repeats without a seam. Flat style:
 * 2-tone body gradient, a crest foam line + broken foam, and a few non-parallel
 * ripple lines inside the body for texture.
 *
 * Usage: node tools/make-waves.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'svg', 'gen');
const W = 1440;
const STEP = 8;

// Cusp swell: -A·(1-|sin|)² peaks (points up) where sin = 0. Period W/k, k whole.
const swell = (k, A, p) => (x) => -A * (1 - Math.abs(Math.sin((Math.PI * k * x) / W + p))) ** 2;
const ripple = (k, A, p) => (x) => A * Math.sin((2 * Math.PI * k * x) / W + p);

const crestFn = (base, terms) => (x) => base + terms.reduce((y, t) => y + t(x), 0);
const f = (n) => Math.round(n * 10) / 10;

function linePath(fn, dy = 0, shift = 0) {
  let d = `M0 ${f(fn(shift) + dy)}`;
  for (let x = STEP; x <= W; x += STEP) d += `L${x} ${f(fn(x + shift) + dy)}`;
  return d;
}

function wave(o) {
  const fn = crestFn(o.base, o.terms);
  const ripples = o.ripples.map(([dy, shift, op, w, dash]) =>
    `<path d="${linePath(fn, dy, shift)}" stroke-opacity="${op}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`).join('\n    ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${o.H}" preserveAspectRatio="none">
  <!-- ${o.name}: tile 1440 lebar, ujung kiri & kanan bertemu (dibuat oleh tools/make-waves.mjs) -->
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${o.top}"/><stop offset=".35" stop-color="${o.mid}"/><stop offset="1" stop-color="${o.bottom}"/>
  </linearGradient></defs>
  <path d="${linePath(fn)}L${W} ${o.H}L0 ${o.H}Z" fill="url(#g)"/>
  <g fill="none" stroke="${o.rippleColor}" stroke-linecap="round">
    ${ripples}
  </g>
  <g fill="none" stroke="${o.foam}" stroke-linecap="round">
    <path d="${linePath(fn, 1)}" stroke-opacity="${o.foamOpacity}" stroke-width="${o.foamWidth}"/>
    <path d="${linePath(fn, 5)}" stroke-opacity="${o.foamOpacity * 0.55}" stroke-width="${o.foamWidth * 1.6}" stroke-dasharray="26 14 6 18 40 22"/>
  </g>
</svg>
`;
}

const LAYERS = [
  { // jauh: tenang, puncak menangkap cahaya fajar keemasan
    name: 'wave-back', H: 240, base: 30,
    terms: [swell(6, 9, 0.2), swell(11, 4, 1.3), ripple(3, 3, 0.7)],
    top: '#6E89AE', mid: '#4D6A93', bottom: '#2F4670',
    foam: '#ECD9A6', foamOpacity: 0.8, foamWidth: 1.8,
    rippleColor: '#C9D6E6',
    ripples: [[22, 90, 0.22, 1.4, '60 30'], [48, 260, 0.16, 1.2, '90 40 20 40'], [86, 510, 0.12, 1.2, '120 60']],
  },
  { // tengah: menutupi bagian bawah lambung pinisi
    name: 'wave-mid', H: 240, base: 36,
    terms: [swell(4, 16, 1.0), swell(9, 6, 2.4), ripple(2, 4, 0.3)],
    top: '#4C6890', mid: '#36507C', bottom: '#22355C',
    foam: '#F5EEDC', foamOpacity: 0.78, foamWidth: 2.2,
    rippleColor: '#B9C9DE',
    ripples: [[26, 140, 0.24, 1.6, '70 30'], [58, 380, 0.17, 1.4, '100 40 30 40'], [100, 640, 0.12, 1.4, '140 70']],
  },
  { // depan: paling besar & gelap, paling cepat bergeser
    name: 'wave-front', H: 220, base: 44,
    terms: [swell(3, 24, 2.0), swell(7, 8, 0.6), ripple(2, 5, 3.0)],
    top: '#33497A', mid: '#22355C', bottom: '#111B33',
    foam: '#F5EEDC', foamOpacity: 0.9, foamWidth: 2.8,
    rippleColor: '#9FB2CC',
    ripples: [[30, 200, 0.26, 1.8, '80 34'], [66, 470, 0.18, 1.6, '110 46 26 46'], [110, 820, 0.12, 1.6, '160 80']],
  },
];

for (const layer of LAYERS) {
  const svg = wave(layer);
  await fs.writeFile(path.join(OUT, `${layer.name}.svg`), svg);
  const fn = crestFn(layer.base, layer.terms);
  console.log(`${layer.name}.svg  ${(svg.length / 1024).toFixed(1)} KB  seam Δy=${Math.abs(fn(0) - fn(W)).toFixed(6)}`);
}
