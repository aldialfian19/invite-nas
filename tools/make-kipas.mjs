#!/usr/bin/env node
/**
 * make-kipas.mjs — menggambar dua kipas lipat (flat, gaya aset pemilik) sebagai SVG.
 *   kipas-merak.svg : bilah biru muda berujung lingkaran "mata merak", titik emas & merah muda
 *   kipas-emas.svg  : bilah biru dengan kelopak emas & biru tua, ujung bertetes
 * Poros kipas di tengah bawah (112,122) — CSS memutar kipas di titik itu (transform-origin 50% 94%).
 * Jalankan: node tools/make-kipas.mjs
 */
import fs from 'node:fs/promises';

const W = 224, H = 130, PX = 112, PY = 122, N = 13, SPREAD = 78; // derajat ke kiri/kanan
const angles = Array.from({ length: N }, (_, i) => -SPREAD + (2 * SPREAD * i) / (N - 1));
const ink = '#1F2F52';
const arc = (r) => {
  const a = (d) => [PX + r * Math.sin((d * Math.PI) / 180), PY - r * Math.cos((d * Math.PI) / 180)].map((v) => v.toFixed(1));
  const [x1, y1] = a(-SPREAD - 3), [x2, y2] = a(SPREAD + 3);
  return `<path d="M${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${ink}" stroke-width="1.1"/>`;
};
const blade = (deg, body) => `<g transform="rotate(${deg.toFixed(1)} ${PX} ${PY})">${body}</g>`;

function merak() {
  const blades = angles.map((d) => blade(d, `
    <path d="M${PX - 2} ${PY - 6}L${PX - 9.5} ${PY - 98}A9.5 9.5 0 0 1 ${PX + 9.5} ${PY - 98}L${PX + 2} ${PY - 6}Z" fill="#9EC0E8" stroke="${ink}" stroke-width="1"/>
    <circle cx="${PX}" cy="${PY - 99}" r="6.4" fill="#4F86CF" stroke="${ink}" stroke-width=".8"/>
    <circle cx="${PX}" cy="${PY - 99}" r="2.6" fill="#F3C7CB"/>
    <circle cx="${PX}" cy="${PY - 80}" r="3.6" fill="#E9B949"/>
    <circle cx="${PX}" cy="${PY - 66}" r="2.2" fill="#4F86CF"/>
    <circle cx="${PX}" cy="${PY - 54}" r="1.8" fill="#F3C7CB"/>`)).join('');
  return wrap('Kipas lipat bermotif mata merak', blades + arc(38) + arc(42));
}

function emas() {
  const blades = angles.map((d) => blade(d, `
    <path d="M${PX - 2} ${PY - 6}L${PX - 8.5} ${PY - 92}L${PX + 8.5} ${PY - 92}L${PX + 2} ${PY - 6}Z" fill="#AECDF0"/>
    <path d="M${PX} ${PY - 44}C${PX - 7} ${PY - 54} ${PX - 7} ${PY - 66} ${PX} ${PY - 72}C${PX + 7} ${PY - 66} ${PX + 7} ${PY - 54} ${PX} ${PY - 44}Z" fill="#E9B949" stroke="${ink}" stroke-width=".7"/>
    <path d="M${PX} ${PY - 70}C${PX - 7} ${PY - 78} ${PX - 7} ${PY - 88} ${PX} ${PY - 92}C${PX + 7} ${PY - 88} ${PX + 7} ${PY - 78} ${PX} ${PY - 70}Z" fill="#4F86CF" stroke="${ink}" stroke-width=".7"/>
    <path d="M${PX} ${PY - 92}C${PX - 3} ${PY - 98} ${PX - 3} ${PY - 103} ${PX} ${PY - 106}C${PX + 3} ${PY - 103} ${PX + 3} ${PY - 98} ${PX} ${PY - 92}Z" fill="#2F5BA8"/>
    <circle cx="${PX + 9}" cy="${PY - 96}" r="2.2" fill="#E9B949"/>
    <path d="M${PX} ${PY - 6}V${PY - 92}" stroke="${ink}" stroke-width=".8"/>`)).join('');
  return wrap('Kipas lipat berkelopak emas', blades + arc(34));
}

function wrap(title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <!-- ${title} (tools/make-kipas.mjs — ubah generatornya, bukan file ini) -->
  ${body}
  <circle cx="${PX}" cy="${PY}" r="5" fill="#E9B949" stroke="${ink}" stroke-width="1.4"/>
  <circle cx="${PX}" cy="${PY}" r="1.8" fill="${ink}"/>
</svg>
`;
}

await fs.writeFile('assets/svg/gen/kipas-merak.svg', merak());
await fs.writeFile('assets/svg/gen/kipas-emas.svg', emas());
for (const f of ['kipas-merak', 'kipas-emas']) {
  const { size } = await fs.stat(`assets/svg/gen/${f}.svg`);
  console.log(`${f}.svg  ${(size / 1024).toFixed(1)} KB`);
}
