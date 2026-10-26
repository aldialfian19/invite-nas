/* =========================================================================
   Undangan "Satu Pelayaran" — Nunu & Aldi
   script.js
   CONFIG di paling atas memegang SEMUA data + SEMUA path aset (CONFIG.assets).
   Kode lain hanya membaca dari CONFIG.assets agar penggantian aset cukup
   mengubah satu baris di sini.
   ========================================================================= */

const CONFIG = {
  /* ---- Mempelai ---- */
  bride: {
    panggilan: "Nunu",
    nama: "Nurul Rasyidah Ripuji Mattengnga, S.Si",
    keterangan: "Putri Pertama dari",
    orangTua: "Bapak Ir. H. Akib Simung Dg Mattengnga & Ibu Hj. Herlina Tahir Dg Talebbi' (Almh)",
    instagram: "", // opsional
  },
  groom: {
    panggilan: "Aldi",
    nama: "Rinaldi Alfian, S.Si",
    keterangan: "Putra Kedua dari",
    orangTua: "Bapak drg. H. Alinurdin & Ibu Hj. Nuriyana, S.E",
    instagram: "", // opsional
  },
  monogram: "NA",

  /* ---- Tanggal ---- */
  hari: "Sabtu",
  tanggalCover: "19 · 12 · 2026",
  tanggalPanjang: "Sabtu, 19 Desember 2026",
  countdown: "2026-12-19T09:00:00+08:00",

  /* ---- Acara (item tanpa data tidak ditampilkan) ---- */
  acara: [
    // { nama:"Mappacci", waktu:"" }, // hapus/isi bila dicantumkan
    { nama: "Akad Nikah", waktu: "09.00 – 11.00 WITA" },
    { nama: "Resepsi",    waktu: "11.00 WITA – Selesai" },
  ],

  /* ---- Tempat ---- */
  tempat: {
    nama: "Gedung SCC",
    namaPanjang: "Saodanrae Convention Center",
    alamat: "Jl. Jenderal Ahmad Yani, Palopo",
    mapsUrl: "", // [link Google Maps]
  },

  /* ---- Konten opsional (belum diisi) ---- */
  kisah: [],   // { judulPulau, tanggal, cerita, foto? }
  galeri: [],  // nama file foto hasil optimasi
  hadiah: [],  // { bank, nomor, atasNama }
  alamatKado: "",
  whatsappUcapan: "", // 62xxx — kosong = tombol disembunyikan

  /* ---- Semua path aset di satu tempat ---- */
  assets: {
    coverBg:     "assets/img/cover-bg-navy.webp",  // duotone navy; versi berwarna: cover-bg.webp
    coverBgSoft: "assets/img/cover-bg-soft.webp",
    archFrame:   "assets/img/arch-frame.webp",
    archFill:    "assets/img/arch-fill.webp",
    monogram:    "assets/img/monogram-na-gold.webp",
    monogramNavy:"assets/img/monogram-na.webp",
    motifBorder: "assets/img/motif-border.webp",
    pinisiSide:  "assets/img/pinisi-side.webp",
    pinisiAngle: "assets/img/pinisi-angle.webp",
    pinisiFront: "assets/img/pinisi-front.webp",
    house1:      "assets/img/house-1.webp",
    house2:      "assets/img/house-2.webp",
    brideIllust: "assets/img/bride-illust.webp",
    groomIllust: "assets/img/groom-illust.webp",
    // Bingkai Cover (dipotong dari lembar aset oleh tools/slice.mjs)
    palmLean:     "assets/img/palm-lean.webp",
    palmCurve:    "assets/img/palm-curve.webp",
    bloomCascade: "assets/img/bloom-cascade.webp",
    bloomTall:    "assets/img/bloom-tall.webp",
    bloomWide:    "assets/img/bloom-wide.webp",
    sprigBerry:   "assets/img/sprig-berry.webp",
    sprigStem:    "assets/img/sprig-stem.webp",
    sprigBranch:  "assets/img/sprig-branch.webp",
    leafBush:     "assets/img/leaf-bush.webp",
    icons:       "assets/svg/gen/icons.svg",
    music:       "assets/audio/backsound.mp3",
  },
};

/* ------------------------------ helpers -------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);

function guestNameFromURL() {
  const raw = new URLSearchParams(location.search).get("to");
  if (!raw) return "Tamu Undangan";
  const name = decodeURIComponent(raw.replace(/\+/g, " ")).trim();
  return name || "Tamu Undangan";
}

/* Kecilkan font nama tamu bila melebihi 2 baris (maks 24px → min 15px) */
function fitGuestName(el) {
  const maxLines = 2, minSize = 15;
  let size = 24;
  el.style.webkitLineClamp = "unset";
  el.style.fontSize = size + "px";
  for (; size > minSize; size--) {
    const lh = parseFloat(getComputedStyle(el).lineHeight) || size * 1.15;
    const lines = Math.round(el.scrollHeight / lh);
    if (el.scrollWidth <= el.clientWidth + 1 && lines <= maxLines) break;
    el.style.fontSize = (size - 1) + "px";
  }
  el.style.webkitLineClamp = "2";
}

/* ------------------------------ cover init ------------------------------ */
const guestName = guestNameFromURL();

function initCover() {
  const A = CONFIG.assets;

  // Path aset dari CONFIG.assets: <img data-asset="kunci">
  document.querySelectorAll("#cover [data-asset]").forEach((img) => {
    img.src = A[img.dataset.asset];
  });

  // Gambar latar CSS (pita motif di tiket & pita sabbe)
  const root = document.documentElement.style;
  root.setProperty("--motif-img", `url("${A.motifBorder}")`);

  // Hentikan animasi Cover saat tidak terlihat
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      $("#cover").classList.toggle("is-paused", !entry.isIntersecting);
    }).observe($("#cover"));
  }

  // Teks — selalu via textContent (anti-XSS untuk nama tamu)
  $("#nameBride").textContent = CONFIG.bride.panggilan;
  $("#nameGroom").textContent = CONFIG.groom.panggilan;
  $("#coverDate").textContent = CONFIG.tanggalCover;

  const g = $("#guestName");
  g.textContent = guestName;
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => fitGuestName(g));
  } else {
    fitGuestName(g);
  }
}

/* ----------------------- buka undangan (Naik ke Kapal) ------------------ */
let gyroGranted = false; // dipakai Section 1 nanti

async function requestGyro() {
  try {
    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === "function") {
      const res = await DOE.requestPermission(); // iOS: harus dari gesture
      gyroGranted = res === "granted";
    } else {
      gyroGranted = true; // non-iOS: izin tak diperlukan
    }
  } catch { gyroGranted = false; }
}

async function tryPlayMusic() {
  const audio = $("#bgAudio");
  const toggle = $("#musicToggle");
  if (!CONFIG.assets.music) return;
  if (!audio.src) audio.src = CONFIG.assets.music;
  try {
    await audio.play();                 // jika file tak ada → reject → tombol tetap tersembunyi
    toggle.hidden = false;
    setMusicIcon(true);
    toggle.setAttribute("aria-label", "Jeda musik");
  } catch {
    toggle.hidden = true;               // tak ada musik / diblokir
  }
}

function setMusicIcon(playing) {
  $("#musicIconUse").setAttribute("href", playing ? "#i-music-on" : "#i-music-off");
}

async function openInvitation() {
  const btn = $("#btnBoard");
  btn.disabled = true;

  await requestGyro();                  // (b) minta izin gyro dari ketukan
  document.body.classList.remove("is-locked"); // (a) buka kunci scroll
  tryPlayMusic();                        // (c) putar musik bila ada
  $("#s1").scrollIntoView({ behavior: "smooth", block: "start" }); // (d) scroll halus
}

function initMusicToggle() {
  const audio = $("#bgAudio");
  $("#musicToggle").addEventListener("click", () => {
    if (audio.paused) { audio.play(); setMusicIcon(true); $("#musicToggle").setAttribute("aria-label","Jeda musik"); }
    else { audio.pause(); setMusicIcon(false); $("#musicToggle").setAttribute("aria-label","Putar musik"); }
  });
}

/* ------------------- Simpan untuk Story (Canvas 1080×1920) -------------- */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Gambar sumber dengan object-fit: cover ke kotak tujuan
function drawCover(ctx, img, dx, dy, dw, dh, posY = 0.42) {
  const scale = Math.max(dw / img.width, dh / img.height);
  const sw = dw / scale, sh = dh / scale;
  const sx = (img.width - sw) / 2;
  const sy = (img.height - sh) * posY;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

// Ukur Cover sesaat dalam rasio 9:16 (animasi dibekukan), lalu gambar ulang tiap
// lapisan di posisi yang sama. Semua posisi berasal dari CSS, jadi gambar story
// selalu mengikuti tata letak Cover tanpa angka yang ditulis ulang di sini.
function measureCover() {
  const cover = $("#cover");
  cover.classList.add("is-measuring");
  cover.style.height = `${(cover.getBoundingClientRect().width * 16) / 9}px`;
  const box = cover.getBoundingClientRect();

  const rel = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
  };
  const text = (el) => {
    const cs = getComputedStyle(el);
    const t = el.textContent.trim();
    return {
      ...rel(el),
      text: cs.textTransform === "uppercase" ? t.toUpperCase() : t,
      weight: cs.fontWeight, size: parseFloat(cs.fontSize), family: cs.fontFamily,
      color: cs.color, spacing: parseFloat(cs.letterSpacing) || 0,
      lineHeight: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.15,
    };
  };

  const L = {
    w: box.width, h: box.height,
    sabbe: [...cover.querySelectorAll(".sabbe")].map(rel),
    deco: [...cover.querySelectorAll(".deco")].map((d) => {
      const img = d.querySelector("img");
      return { ...rel(img), src: img.src, mirror: d.classList.contains("is-r"),
               z: parseInt(getComputedStyle(d).zIndex, 10) || 0 };
    }),
    mid: rel($(".cover-mid")), pinisi: rel($(".pinisi")),
    top: rel($(".cover-top")), mono: rel($(".monogram")),
    words: [...cover.querySelectorAll(".g-pre, .g-names span, .g-date")].map(text),
    ticket: {
      box: rel($(".ticket")),
      kicker: text($(".ticket-kicker")), to: text($(".ticket-to")), name: text($("#guestName")),
    },
  };

  cover.style.height = "";
  cover.classList.remove("is-measuring");
  return L;
}

async function saveStory() {
  const btn = $("#btnStory");
  const label = btn.querySelector("span");
  const original = label.textContent;
  btn.disabled = true; label.textContent = "Menyiapkan…";

  try {
    const A = CONFIG.assets;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const L = measureCover();
    const S = 1080 / L.w;
    const W = 1080, H = Math.round(L.h * S);
    const canvas = $("#storyCanvas");
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");

    const img = {};
    const srcs = [A.coverBg, A.pinisiSide, A.monogram, A.motifBorder, ...L.deco.map((d) => d.src)];
    await Promise.all([...new Set(srcs)].map(async (s) => { img[s] = await loadImage(s); }));
    const sc = (r) => ({ x: r.x * S, y: r.y * S, w: r.w * S, h: r.h * S });

    // Latar duotone + overlay (samakan dengan CSS .cover-overlay)
    drawCover(ctx, img[A.coverBg], 0, 0, W, H, 0.45);
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    [[0, .72], [.26, .42], [.46, .10], [.58, 0], [.78, .30], [1, .66]]
      .forEach(([stop, a]) => grad.addColorStop(stop, `rgba(20,33,61,${a})`));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Pita sabbe
    for (const r of L.sabbe) drawSabbe(ctx, sc(r), img[A.motifBorder]);

    // Dekorasi per z-index; kapal (z 4) disisipkan di urutannya
    const drawDeco = (d) => {
      const r = sc(d);
      if (!d.mirror) { ctx.drawImage(img[d.src], r.x, r.y, r.w, r.h); return; }
      ctx.save();
      ctx.translate(r.x + r.w / 2, 0); ctx.scale(-1, 1);
      ctx.drawImage(img[d.src], -r.w / 2, r.y, r.w, r.h);
      ctx.restore();
    };
    const deco = [...L.deco].sort((a, b) => a.z - b.z);
    deco.filter((d) => d.z < 4).forEach(drawDeco);

    // Cahaya cakrawala (.cover-mid::before) + pinisi
    const m = sc(L.mid);
    ellipseGlow(ctx, m.x + m.w * 0.5, m.y + m.h * 0.66, m.w * 0.58, m.h * 0.34,
      [[0, "rgba(242,207,107,.32)"], [0.72, "rgba(242,207,107,0)"]]);
    const p = sc(L.pinisi);
    ctx.save();
    ctx.shadowColor = "rgba(10,18,38,.35)"; ctx.shadowBlur = 10 * S; ctx.shadowOffsetY = 8 * S;
    ctx.drawImage(img[A.pinisiSide], p.x, p.y, p.w, p.h);
    ctx.restore();

    deco.filter((d) => d.z >= 4).forEach(drawDeco);

    // Halo gelap di belakang tulisan (.cover-top::before: 8% kiri-kanan, 28% atas, -14% bawah)
    const t = sc(L.top);
    const hx0 = t.x + t.w * 0.08, hx1 = t.x + t.w * 0.92, hy0 = t.y + t.h * 0.28, hy1 = t.y + t.h * 1.14;
    ellipseGlow(ctx, (hx0 + hx1) / 2, (hy0 + hy1) / 2, (hx1 - hx0) / 2, (hy1 - hy0) / 2,
      [[0, "rgba(20,33,61,.55)"], [1, "rgba(20,33,61,0)"]]);

    // Logo NA emas + pendarnya (.monogram-wrap::before: inset -55% -110%)
    const mo = sc(L.mono);
    ellipseGlow(ctx, mo.x + mo.w / 2, mo.y + mo.h / 2, mo.w * 1.6, mo.h * 1.05,
      [[0, "rgba(242,207,107,.42)"], [0.55, "rgba(242,207,107,.14)"], [0.78, "rgba(242,207,107,0)"]]);
    ctx.save();
    ctx.shadowColor = "rgba(242,207,107,.55)"; ctx.shadowBlur = 6 * S;
    ctx.drawImage(img[A.monogram], mo.x, mo.y, mo.w, mo.h);
    ctx.restore();

    // Tulisan
    ctx.save();
    ctx.shadowColor = "rgba(10,18,38,.75)"; ctx.shadowBlur = 14 * S; ctx.shadowOffsetY = 2 * S;
    for (const wd of L.words) drawWord(ctx, wd, S);
    ctx.restore();

    // Tiket penumpang
    drawTicket(ctx, L.ticket, S, img[A.motifBorder]);

    // Unduh
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url; a.download = "undangan-nunu-aldi.png";
    document.body.appendChild(a); a.click(); a.remove();
  } catch (e) {
    console.error(e);
    alert("Maaf, gambar gagal dibuat. Coba lagi ya.");
  } finally {
    btn.disabled = false; label.textContent = original;
  }
}

// Gradasi radial elips (padanan radial-gradient CSS) di sekitar (cx, cy)
function ellipseGlow(ctx, cx, cy, rx, ry, stops) {
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
  ctx.restore();
}

// Pita motif tegak, memudar di kedua ujung (padanan mask CSS .sabbe)
function drawSabbe(ctx, r, motif) {
  const off = document.createElement("canvas");
  off.width = Math.ceil(r.w); off.height = Math.ceil(r.h);
  const c = off.getContext("2d");
  c.translate(r.w, 0); c.rotate(Math.PI / 2);          // sumbu x lokal = ke bawah pita
  const tileW = motif.width * (r.w / motif.height);
  for (let x = 0; x < r.h; x += tileW) c.drawImage(motif, x, 0, tileW, r.w);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = "destination-in";
  const fade = c.createLinearGradient(0, 0, 0, r.h);
  [[0, 0], [0.12, 1], [0.8, 1], [1, 0]].forEach(([o, a]) => fade.addColorStop(o, `rgba(0,0,0,${a})`));
  c.fillStyle = fade; c.fillRect(0, 0, r.w, r.h);
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.drawImage(off, r.x, r.y);
  ctx.restore();
}

// Satu baris teks dari DOM, digambar di tengah kotaknya
function drawWord(ctx, wd, S, dx = 0, dy = 0) {
  ctx.font = `${wd.weight} ${wd.size * S}px ${wd.family}`;
  ctx.fillStyle = wd.color;
  ctx.textBaseline = "middle";
  ctx.save();
  ctx.translate((wd.x + wd.w / 2) * S + dx, (wd.y + wd.h / 2) * S + dy);
  if (wd.spacing) drawSpaced(ctx, wd.text, wd.spacing * S);
  else { ctx.textAlign = "center"; ctx.fillText(wd.text, 0, 0); }
  ctx.restore();
}

// Teks dengan letter-spacing manual (Canvas tak punya properti ini luas dukungannya)
function drawSpaced(ctx, text, spacing) {
  const widths = [...text].map((ch) => ctx.measureText(ch).width + spacing);
  let total = widths.reduce((a, b) => a + b, 0) - spacing;
  let x = -total / 2;
  ctx.textAlign = "left";
  for (let i = 0; i < text.length; i++) {
    ctx.fillText(text[i], x, 0);
    x += widths[i];
  }
  ctx.textAlign = "center";
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Tiket digambar di kanvas terpisah dulu, supaya lubang sobekan tidak ikut
// melubangi gambar latar di kanvas utama. Ukuran & teks diambil dari DOM.
function drawTicket(ctx, T, S, motif) {
  const pad = 40;
  const b = { x: T.box.x * S, y: T.box.y * S, w: T.box.w * S, h: T.box.h * S };
  const off = document.createElement("canvas");
  off.width = Math.ceil(b.w + pad * 2); off.height = Math.ceil(b.h + pad * 2);
  const c = off.getContext("2d");

  c.fillStyle = "rgba(251,247,236,.94)";
  roundRect(c, pad, pad, b.w, b.h, 12 * S); c.fill();

  // pita motif di tepi atas & bawah (padanan .ticket::before/::after)
  const stripH = 7 * S, inset = 14 * S, stripW = motif.width * (stripH / motif.height);
  for (const y of [pad + 5 * S, pad + b.h - 5 * S - stripH]) {
    c.save();
    c.beginPath(); c.rect(pad + inset, y, b.w - inset * 2, stripH); c.clip();
    c.globalAlpha = 0.85;
    for (let x = pad + inset; x < pad + b.w - inset; x += stripW) c.drawImage(motif, x, y, stripW, stripH);
    c.restore();
  }

  // sobekan setengah lingkaran kiri & kanan
  c.globalCompositeOperation = "destination-out";
  for (const x of [pad, pad + b.w]) { c.beginPath(); c.arc(x, pad + b.h / 2, 9 * S, 0, Math.PI * 2); c.fill(); }
  c.globalCompositeOperation = "source-over";

  // teks (posisi relatif terhadap tiket)
  const dx = pad - b.x, dy = pad - b.y;
  drawWord(c, T.kicker, S, dx, dy);
  drawWord(c, T.to, S, dx, dy);

  // nama tamu: ukuran font hasil fitGuestName(), dibungkus maks. 2 baris
  const n = T.name;
  c.font = `${n.weight} ${n.size * S}px ${n.family}`;
  c.fillStyle = n.color; c.textAlign = "center"; c.textBaseline = "middle";
  const cx = (n.x + n.w / 2) * S + dx, cy = (n.y + n.h / 2) * S + dy;
  const maxW = n.w * S;
  if (c.measureText(n.text).width <= maxW) {
    c.fillText(n.text, cx, cy);
  } else {
    const words = n.text.split(" ");
    let best = 1, bestDiff = Infinity;
    for (let i = 1; i < words.length; i++) {
      const d = Math.abs(c.measureText(words.slice(0, i).join(" ")).width - c.measureText(words.slice(i).join(" ")).width);
      if (d < bestDiff) { bestDiff = d; best = i; }
    }
    const lh = n.lineHeight * S;
    c.fillText(words.slice(0, best).join(" "), cx, cy - lh / 2);
    c.fillText(words.slice(best).join(" "), cx, cy + lh / 2);
  }

  ctx.save();
  ctx.shadowColor = "rgba(10,18,38,.32)"; ctx.shadowBlur = 26 * S; ctx.shadowOffsetY = 10 * S;
  ctx.drawImage(off, b.x - pad, b.y - pad);
  ctx.restore();
}

/* ------------------------------ boot ------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initMusicToggle();
  $("#btnBoard").addEventListener("click", openInvitation);
  $("#btnStory").addEventListener("click", saveStory);
});
