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
    s1Bg:        "assets/img/s1-bg.webp",          // latar1 dengan grade fajar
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

/* ----------------------- buka undangan (tombol Buka Undangan) ----------- */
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

// Durasi transisi (samakan dengan CSS #cover.is-opening & #app.is-arriving):
// Cover keluar + kamera mendorong, layar meredup ke gelap (0,6 dtk), lalu dermaga
// Section 1 terang dari gelap sambil mundur dari zoom sampai END_MS, saat panggung
// dilepas di atas Section 1 asli.
const ARRIVE_MS = 2200;   // #app.is-arriving: layar mulai meredup
const SWAP_MS   = 2800;   // gelap penuh → Cover disembunyikan di baliknya
const END_MS    = 4800;   // terang & zoom selesai, bar letterbox sudah ditarik → panggung dilepas
const FADE_MS   = 600;    // tirai navy (reduced-motion / latar1 belum termuat)

let s1Ready = null;       // Promise<boolean>: latar Section 1 siap ditampilkan

// Gambar di bawah Cover dimuat setelah halaman selesai, di luar muatan awal.
function loadDeferred() {
  const A = CONFIG.assets;
  document.querySelectorAll("[data-defer]").forEach((img) => { img.src = A[img.dataset.defer]; });
  const probe = new Image();
  probe.src = A.s1Bg;
  s1Ready = probe.decode().then(() => true, () => false);
}

function openInvitation() {
  const btn = $("#btnBoard");
  if (btn.disabled) return;
  btn.disabled = true;

  // Dipanggil langsung di dalam ketukan, sebelum ada await/jeda: iOS menolak
  // izin gyro & pemutaran musik yang tidak berasal dari gesture pengguna.
  requestGyro();
  tryPlayMusic();
  if (!s1Ready) loadDeferred();

  const app = $("#app");
  const cover = $("#cover");
  const curtain = $("#cinFade");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  cover.classList.add("is-opening");
  app.classList.add("is-opening");

  const finish = () => {
    cover.hidden = true;                          // undangan "sudah terbuka"
    app.classList.remove("is-opening", "is-arriving");
    document.body.classList.remove("is-locked");
    window.scrollTo(0, 0);
    $("#s1").focus({ preventScroll: true });      // pembaca layar ikut pindah
  };

  (async () => {
    if (!reduce) await wait(ARRIVE_MS);
    // Latar1 harus sudah ter-decode saat muncul; beri tambahan waktu maks. 2,5 dtk.
    const ready = !reduce && await Promise.race([s1Ready, wait(2500).then(() => false)]);

    if (!ready) {                                 // tanpa gerak, atau latar belum siap
      curtain.classList.add("is-on");
      await wait(reduce ? 320 : FADE_MS);
      finish();
      curtain.classList.remove("is-on");
      return;
    }

    app.classList.add("is-arriving");             // latar1 muncul & mundur dari zoom
    await wait(SWAP_MS - ARRIVE_MS);
    cover.hidden = true;                          // tersembunyi di balik latar1
    window.scrollTo(0, 0);                        // Section 1 asli kini tepat di bawahnya
    await wait(END_MS - SWAP_MS);
    finish();                                     // panggung dilepas: tampilan identik
  })();
}

function initMusicToggle() {
  const audio = $("#bgAudio");
  $("#musicToggle").addEventListener("click", () => {
    if (audio.paused) { audio.play(); setMusicIcon(true); $("#musicToggle").setAttribute("aria-label","Jeda musik"); }
    else { audio.pause(); setMusicIcon(false); $("#musicToggle").setAttribute("aria-label","Putar musik"); }
  });
}

/* ------------------------------ boot ------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initMusicToggle();
  if (document.readyState === "complete") loadDeferred();
  else window.addEventListener("load", loadDeferred, { once: true });
  $("#btnBoard").addEventListener("click", openInvitation);
});
