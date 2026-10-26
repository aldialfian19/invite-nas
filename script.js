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
    coverBg:     "assets/img/cover-bg.webp",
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

  // Path aset dari CONFIG.assets
  $("#coverBg").src  = A.coverBg;
  $("#archFill").src = A.archFill;
  $("#archFrame").src = A.archFrame;
  $("#floraL").src   = A.floraCorner;
  $("#floraR").src   = A.floraCorner;

  // Pita motif untuk tepi tiket (dibaca di ::before/::after)
  document.documentElement.style.setProperty("--motif-img", `url("${A.motifBorder}")`);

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

async function saveStory() {
  const btn = $("#btnStory");
  const original = btn.querySelector("span").textContent;
  btn.disabled = true; btn.querySelector("span").textContent = "Menyiapkan…";

  try {
    const A = CONFIG.assets;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const [bg, fill, frame, flora] = await Promise.all([
      loadImage(A.coverBg), loadImage(A.archFill),
      loadImage(A.archFrame), loadImage(A.floraCorner),
    ]);

    const W = 1080, H = 1920;
    const canvas = $("#storyCanvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    // Latar
    drawCover(ctx, bg, 0, 0, W, H, 0.42);

    // Overlay gradasi (samakan dengan CSS)
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0.00, "rgba(20,33,61,.88)");
    grad.addColorStop(0.22, "rgba(20,33,61,.72)");
    grad.addColorStop(0.42, "rgba(29,47,82,.50)");
    grad.addColorStop(0.60, "rgba(29,47,82,.12)");
    grad.addColorStop(0.72, "rgba(235,220,195,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Gerbang (contain, lebar 76%)
    const gW = W * 0.76, gH = gW * (1010 / 860);
    const gX = (W - gW) / 2, gY = H * 0.11;
    ctx.globalAlpha = 0.85; ctx.drawImage(fill, gX, gY, gW, gH); ctx.globalAlpha = 1;
    ctx.drawImage(frame, gX, gY, gW, gH);

    // Teks di dalam gerbang
    ctx.textAlign = "center";
    const cx = W / 2, tTop = gY + gH * 0.17;
    ctx.fillStyle = "#F5EEDC";
    ctx.font = '54px "Pinyon Script", cursive';
    ctx.fillText("The Wedding Of", cx, tTop + 44);
    ctx.fillStyle = "#C9A96E";
    ctx.font = '126px "Pinyon Script", cursive';
    ctx.fillText(`${CONFIG.bride.panggilan}  &  ${CONFIG.groom.panggilan}`, cx, tTop + 176);
    ctx.fillStyle = "#F5EEDC";
    ctx.font = '30px "Cinzel", serif';
    ctx.save(); ctx.translate(cx, tTop + 248);
    drawSpaced(ctx, CONFIG.tanggalCover.toUpperCase(), 10); ctx.restore();

    // Flora kiri + kanan (cermin)
    const fW = W * 0.52, fH = fW * (flora.height / flora.width);
    const fY = H - fH;
    ctx.drawImage(flora, -W * 0.06, fY, fW, fH);
    ctx.save();
    ctx.translate(W, 0); ctx.scale(-1, 1);
    ctx.drawImage(flora, -W * 0.06, fY, fW, fH);
    ctx.restore();

    // Tiket penumpang
    drawTicket(ctx, W, H);

    // Unduh
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url; a.download = "undangan-nunu-aldi.png";
    document.body.appendChild(a); a.click(); a.remove();
  } catch (e) {
    console.error(e);
    alert("Maaf, gambar gagal dibuat. Coba lagi ya.");
  } finally {
    btn.disabled = false; btn.querySelector("span").textContent = original;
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

function drawTicket(ctx, W, H) {
  const tw = W * 0.62, th = 190;
  const tx = (W - tw) / 2, ty = H * 0.80;

  ctx.save();
  ctx.shadowColor = "rgba(10,18,38,.32)";
  ctx.shadowBlur = 36; ctx.shadowOffsetY = 18;
  ctx.fillStyle = "rgba(251,247,236,.92)";
  roundRect(ctx, tx, ty, tw, th, 18); ctx.fill();
  ctx.restore();

  // sobekan setengah lingkaran kiri & kanan
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath(); ctx.arc(tx, ty + th / 2, 20, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(tx + tw, ty + th / 2, 20, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // garis motif tipis (sederhana) di tepi atas & bawah
  ctx.strokeStyle = "rgba(201,169,110,.8)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(tx + 26, ty + 16); ctx.lineTo(tx + tw - 26, ty + 16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tx + 26, ty + th - 16); ctx.lineTo(tx + tw - 26, ty + th - 16); ctx.stroke();

  const cx = W / 2;
  ctx.textAlign = "center";
  ctx.fillStyle = "#2E4170";
  ctx.font = '600 20px "Cinzel", serif';
  ctx.save(); ctx.translate(cx, ty + 50);
  drawSpaced(ctx, "TIKET PELAYARAN · PINISI NA", 3); ctx.restore();

  ctx.fillStyle = "#2E4170";
  ctx.font = '30px "Cormorant Garamond", serif';
  ctx.fillText("Kepada Yth. Bapak/Ibu/Saudara/i", cx, ty + 96);

  ctx.fillStyle = "#1D2F52";
  ctx.font = '600 48px "Cormorant Garamond", serif';
  // auto-shrink nama panjang
  let size = 48;
  while (size > 26 && ctx.measureText(guestName).width > tw - 56) {
    size -= 2; ctx.font = `600 ${size}px "Cormorant Garamond", serif`;
  }
  ctx.fillText(guestName, cx, ty + 150);
}

/* ------------------------------ boot ------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initMusicToggle();
  $("#btnBoard").addEventListener("click", openInvitation);
  $("#btnStory").addEventListener("click", saveStory);
});
