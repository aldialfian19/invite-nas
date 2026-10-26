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
    monogram:    "assets/img/monogram-na.webp",
    motifBorder: "assets/img/motif-border.webp",
    pinisiSide:  "assets/img/pinisi-side.webp",
    pinisiAngle: "assets/img/pinisi-angle.webp",
    pinisiFront: "assets/img/pinisi-front.webp",
    house1:      "assets/img/house-1.webp",
    house2:      "assets/img/house-2.webp",
    brideIllust: "assets/img/bride-illust.webp",
    groomIllust: "assets/img/groom-illust.webp",
    floraCorner: "assets/svg/gen/flora-corner.svg",
    floraTop:    "assets/svg/gen/flora-top.svg",
    floraBottom: "assets/svg/gen/flora-bottom.svg",
    sabbeBand:   "assets/svg/gen/sabbe-band.svg",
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

  // Gambar latar CSS (pita motif tiket & pita sabbe)
  const root = document.documentElement.style;
  root.setProperty("--motif-img", `url("${A.motifBorder}")`);
  root.setProperty("--sabbe-img", `url("${A.sabbeBand}")`);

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

// Rasio viewBox SVG (Image SVG tanpa atribut width/height tak punya ukuran intrinsik yang andal)
const RATIO = { floraCorner: 520 / 380, floraTop: 380 / 300, floraBottom: 280 / 300 };

async function saveStory() {
  const btn = $("#btnStory");
  const label = btn.querySelector("span");
  const original = label.textContent;
  btn.disabled = true; label.textContent = "Menyiapkan…";

  try {
    const A = CONFIG.assets;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const [bg, palm, top, bottom, sabbe, pinisi, mono, motif] = await Promise.all([
      loadImage(A.coverBg), loadImage(A.floraCorner), loadImage(A.floraTop),
      loadImage(A.floraBottom), loadImage(A.sabbeBand), loadImage(A.pinisiSide),
      loadImage(A.monogram), loadImage(A.motifBorder),
    ]);

    const W = 1080, H = 1920;
    const canvas = $("#storyCanvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    // Latar duotone + overlay (samakan dengan CSS)
    drawCover(ctx, bg, 0, 0, W, H, 0.45);
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    [[0, .72], [.26, .42], [.46, .10], [.58, 0], [.78, .30], [1, .66]]
      .forEach(([stop, a]) => grad.addColorStop(stop, `rgba(20,33,61,${a})`));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Pita sabbe kiri & kanan, memudar di kedua ujung
    const tileW = 60, tileH = 120, bandH = H * 0.6;
    for (const x of [W * 0.13, W * 0.87 - tileW]) {
      for (let y = 0; y < bandH; y += tileH) {
        const t = (y + tileH / 2) / bandH;
        ctx.globalAlpha = 0.3 * Math.max(0, Math.min(1, t / 0.14, (1 - t) / 0.38));
        ctx.drawImage(sabbe, x, y, tileW, tileH);
      }
    }
    ctx.globalAlpha = 1;

    // Gambar di kiri lalu cerminannya di kanan
    const pair = (img, ratio, x, y, w) => {
      const h = w * ratio;
      ctx.drawImage(img, x, y(h), w, h);
      ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1);
      ctx.drawImage(img, x, y(h), w, h);
      ctx.restore();
    };

    pair(palm, RATIO.floraCorner, -W * 0.08, (h) => H * 0.96 - h, W * 0.46);

    // Cahaya cakrawala + pinisi
    ctx.save();
    ctx.translate(W / 2, H * 0.53); ctx.scale(1, 0.55);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.6);
    glow.addColorStop(0, "rgba(242,207,107,.32)");
    glow.addColorStop(1, "rgba(242,207,107,0)");
    ctx.fillStyle = glow; ctx.fillRect(-W, -W, W * 2, W * 2);
    ctx.restore();

    const pw = W * 0.64, ph = pw * (pinisi.height / pinisi.width);
    ctx.save();
    ctx.shadowColor = "rgba(10,18,38,.35)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 18;
    ctx.drawImage(pinisi, (W - pw) / 2, H * 0.5 - ph / 2, pw, ph);
    ctx.restore();

    pair(bottom, RATIO.floraBottom, -W * 0.03, (h) => H - h, W * 0.46);
    pair(top, RATIO.floraTop, 0, () => 0, W * 0.5);

    // Halo gelap di belakang tulisan
    ctx.save();
    ctx.translate(W / 2, 420); ctx.scale(1, 0.5);
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, 470);
    halo.addColorStop(0, "rgba(20,33,61,.55)");
    halo.addColorStop(1, "rgba(20,33,61,0)");
    ctx.fillStyle = halo; ctx.fillRect(-W, -W, W * 2, W * 2);
    ctx.restore();

    // Monogram + tulisan
    const mh = 130, mw = mh * (mono.width / mono.height);
    ctx.save();
    ctx.shadowColor = "rgba(10,18,38,.6)"; ctx.shadowBlur = 20;
    ctx.drawImage(mono, (W - mw) / 2, 120, mw, mh);
    ctx.restore();

    ctx.save();
    ctx.shadowColor = "rgba(10,18,38,.75)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 4;
    ctx.textAlign = "center";
    ctx.fillStyle = "#F5EEDC";
    ctx.font = '62px "Pinyon Script", cursive';
    ctx.fillText("The Wedding Of", W / 2, 336);
    ctx.fillStyle = "#C9A96E";
    ctx.font = '138px "Pinyon Script", cursive';
    ctx.fillText(`${CONFIG.bride.panggilan}  &  ${CONFIG.groom.panggilan}`, W / 2, 486);
    ctx.fillStyle = "#F5EEDC";
    ctx.font = '38px "Cinzel", serif';
    ctx.translate(W / 2, 572);
    drawSpaced(ctx, CONFIG.tanggalCover, 12);
    ctx.restore();

    // Tiket penumpang
    drawTicket(ctx, W, 1330, motif);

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

// Tiket digambar di kanvas terpisah dulu, supaya lubang sobekan
// tidak ikut melubangi gambar latar di kanvas utama.
function drawTicket(ctx, W, ty, motif) {
  const tw = Math.round(W * 0.72), th = 270, pad = 40;
  const off = document.createElement("canvas");
  off.width = tw + pad * 2; off.height = th + pad * 2;
  const c = off.getContext("2d");

  c.fillStyle = "rgba(251,247,236,.94)";
  roundRect(c, pad, pad, tw, th, 22); c.fill();

  // pita motif di tepi atas & bawah
  const stripH = 16, stripW = motif.width * (stripH / motif.height);
  for (const y of [pad + 14, pad + th - 14 - stripH]) {
    c.save();
    c.beginPath(); c.rect(pad + 28, y, tw - 56, stripH); c.clip();
    c.globalAlpha = 0.85;
    for (let x = pad + 28; x < pad + tw - 28; x += stripW) c.drawImage(motif, x, y, stripW, stripH);
    c.restore();
  }

  // sobekan setengah lingkaran kiri & kanan
  c.globalCompositeOperation = "destination-out";
  for (const x of [pad, pad + tw]) { c.beginPath(); c.arc(x, pad + th / 2, 22, 0, Math.PI * 2); c.fill(); }
  c.globalCompositeOperation = "source-over";

  // teks
  const cx = pad + tw / 2;
  c.textAlign = "center";
  c.fillStyle = "#2E4170";
  c.font = '600 24px "Cinzel", serif';
  c.save(); c.translate(cx, pad + 72); drawSpaced(c, "TIKET PELAYARAN · PINISI NA", 4); c.restore();
  c.font = '34px "Cormorant Garamond", serif';
  c.fillText("Kepada Yth. Bapak/Ibu/Saudara/i", cx, pad + 124);

  c.fillStyle = "#1D2F52";
  const maxW = tw - 70;
  const setSize = (s) => { c.font = `600 ${s}px "Cormorant Garamond", serif`; };
  let size = 56;
  setSize(size);
  while (size > 40 && c.measureText(guestName).width > maxW) setSize(size -= 2);
  if (c.measureText(guestName).width <= maxW) {
    c.fillText(guestName, cx, pad + 200);
  } else {
    // dua baris, dipotong di spasi yang paling seimbang
    const words = guestName.split(" ");
    let best = 1, bestDiff = Infinity;
    for (let i = 1; i < words.length; i++) {
      const d = Math.abs(c.measureText(words.slice(0, i).join(" ")).width - c.measureText(words.slice(i).join(" ")).width);
      if (d < bestDiff) { bestDiff = d; best = i; }
    }
    const lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
    while (size > 28 && Math.max(...lines.map((l) => c.measureText(l).width)) > maxW) setSize(size -= 2);
    c.fillText(lines[0], cx, pad + 182);
    c.fillText(lines[1], cx, pad + 182 + size * 1.1);
  }

  ctx.save();
  ctx.shadowColor = "rgba(10,18,38,.32)"; ctx.shadowBlur = 36; ctx.shadowOffsetY = 18;
  ctx.drawImage(off, (W - tw) / 2 - pad, ty - pad);
  ctx.restore();
}

/* ------------------------------ boot ------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initMusicToggle();
  $("#btnBoard").addEventListener("click", openInvitation);
  $("#btnStory").addEventListener("click", saveStory);
});
