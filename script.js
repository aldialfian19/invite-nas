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

  /* ---- Section 1: salam & ayat (cocokkan terjemahan dengan sumber resmi Kemenag) ---- */
  s1: {
    basmalah: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ", // bila diubah, perbarui juga text= font Amiri di index.html
    salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    ayat: "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    sumber: "QS. Ar-Rum: 21",
  },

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
    dockBg:      "assets/img/dock-bg.webp",        // latar1 (dermaga), grade fajar — untuk Section 4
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
    sabbeH:      "assets/svg/gen/sabbe-h.svg",     // bingkai lipa' sabbe Section 1 (tools/make-sabbe.mjs)
    sabbeV:      "assets/svg/gen/sabbe-v.svg",
    sailboatMini:"assets/svg/gen/sailboat-mini.svg",
    waveBack:    "assets/svg/gen/wave-back.svg",   // ombak Section 1 (tools/make-waves.mjs)
    waveMid:     "assets/svg/gen/wave-mid.svg",
    waveFront:   "assets/svg/gen/wave-front.svg",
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
let gyroGranted = false; // Section 1 memakai gyro bila diizinkan

async function requestGyro() {
  try {
    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === "function") {
      const res = await DOE.requestPermission(); // iOS: harus dari gesture
      gyroGranted = res === "granted";
    } else {
      gyroGranted = true; // non-iOS: izin tak diperlukan
    }
    if (gyroGranted) enableGyro();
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

// Durasi transisi (samakan dengan CSS #cover.is-opening, .cin-fade, #app.is-arriving
// dan intro #s1.is-intro): Cover keluar + kamera mendorong; layar meredup ke gelap
// (0,6 dtk); di balik gelap Cover diganti Section 1 asli, lalu gelap tersingkap pelan
// (1,4 dtk) sementara intro Section 1 bermain: kamera naik-mundur, ombak, matahari,
// pinisi masuk, bingkai sabbe, logo + Bismillah + salam; QS Ar-Rum menyusul (CSS).
const DIM_MS  = 2200;   // tirai gelap mulai menutup
const SWAP_MS = 2800;   // gelap penuh → Cover disembunyikan, Section 1 di baliknya
const END_MS  = 7600;   // salam sudah tampil → scroll dibuka (QS Ar-Rum muncul ±0,9 dtk kemudian)

let s1Ready = null;     // Promise: latar jauh Section 1 sudah ter-decode

// Aset di bawah Cover dimuat setelah halaman selesai, di luar muatan awal.
function loadDeferred() {
  const A = CONFIG.assets;
  document.querySelectorAll("[data-defer]").forEach((img) => { img.src = A[img.dataset.defer]; });
  const root = document.documentElement.style;
  root.setProperty("--wave-back-img",  `url("${A.waveBack}")`);
  root.setProperty("--wave-mid-img",   `url("${A.waveMid}")`);
  root.setProperty("--wave-front-img", `url("${A.waveFront}")`);
  root.setProperty("--sabbe-h-img",    `url("${A.sabbeH}")`);
  root.setProperty("--sabbe-v-img",    `url("${A.sabbeV}")`);
  const probe = new Image();
  probe.src = A.coverBgSoft;
  s1Ready = probe.decode().catch(() => {});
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
  const s1 = $("#s1");
  const curtain = $("#cinFade");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  cover.classList.add("is-opening");
  app.classList.add("is-opening");

  // Di balik layar gelap: Cover diganti Section 1, adegan laut mulai hidup
  const swap = () => {
    cover.hidden = true;                          // undangan "sudah terbuka"
    window.scrollTo(0, 0);
    S1.live = true;
    startS1();
  };
  const finish = () => {
    app.classList.remove("is-opening", "is-arriving");
    document.body.classList.remove("is-locked");
    s1.focus({ preventScroll: true });            // pembaca layar ikut pindah
  };

  (async () => {
    if (reduce) {                                 // tanpa gerak: tirai cepat, langsung pindah
      curtain.classList.add("is-on");
      await wait(320);
      swap(); finish();
      curtain.classList.remove("is-on");
      return;
    }
    await wait(DIM_MS);
    await Promise.race([s1Ready, wait(2500)]);    // latar jauh Section 1 sempat ter-decode
    curtain.classList.add("is-on");               // meredup ke gelap
    await wait(SWAP_MS - DIM_MS);
    swap();
    s1.classList.add("is-intro");                 // intro Section 1 (tetap terpasang: QS menyusul)
    app.classList.add("is-arriving");             // vignette mereda, letterbox ditarik
    curtain.classList.remove("is-on");            // gelap tersingkap pelan
    await wait(END_MS - SWAP_MS);
    finish();
  })();
}

function initMusicToggle() {
  const audio = $("#bgAudio");
  $("#musicToggle").addEventListener("click", () => {
    if (audio.paused) { audio.play(); setMusicIcon(true); $("#musicToggle").setAttribute("aria-label","Jeda musik"); }
    else { audio.pause(); setMusicIcon(false); $("#musicToggle").setAttribute("aria-label","Putar musik"); }
  });
}

/* ------------------------- Section 1: laut yang hidup -------------------- */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const S1 = {
  layers: [],              // { el, depth } dari [data-depth]
  target: { x: 0, y: 0 },  // arah gyro / pointer, -1..1
  cur: { x: 0, y: 0 },     // arah yang dihaluskan (lerp 0.08)
  gyro: false,             // true begitu event gyro pertama masuk
  beta0: null,             // kemiringan genggam awal = posisi netral
  live: false,             // true begitu Section 1 menggantikan Cover
  visible: false,
  raf: 0,
  ship: null,
};

function initS1() {
  const c = CONFIG.s1;
  $("#s1Basmalah").textContent = c.basmalah;
  $("#s1Salam").textContent = c.salam;
  $("#s1Ayat").textContent = c.ayat;
  $("#s1Sumber").textContent = c.sumber;

  S1.layers = [...document.querySelectorAll("#s1 [data-depth]")]
    .map((el) => ({ el, depth: parseFloat(el.dataset.depth) }));
  S1.ship = $("#s1 .s1-ship");

  const sec = $("#s1");
  new IntersectionObserver(([entry]) => {
    S1.visible = entry.isIntersecting;
    sec.classList.toggle("is-paused", !entry.isIntersecting);
    startS1();
  }).observe(sec);

  // Desktop, atau izin gyro ditolak: arah dari posisi pointer
  sec.addEventListener("pointermove", (e) => {
    if (S1.gyro) return;
    const r = sec.getBoundingClientRect();
    S1.target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    S1.target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  });
  sec.addEventListener("pointerleave", () => {
    if (!S1.gyro) S1.target.x = S1.target.y = 0;
  });
}

function enableGyro() {
  window.addEventListener("deviceorientation", (e) => {
    if (e.gamma == null || e.beta == null) return;
    S1.gyro = true;
    if (S1.beta0 == null) S1.beta0 = e.beta;
    S1.target.x = clamp(e.gamma / 30, -1, 1);
    S1.target.y = clamp((e.beta - S1.beta0) / 30, -1, 1);
  });
}

// Satu loop rAF untuk seluruh Section 1: tiap lapisan bergeser sejauh data-depth
// (px) mengikuti arah gyro/pointer plus ayunan otomatis pelan, dan pinisi terayun
// ombak (±6px, ±2°, ±5 dtk) serta miring ±4° mengikuti kemiringan ponsel. Berhenti
// sendiri saat Section 1 tak terlihat; tak jalan sama sekali bila prefers-reduced-motion.
function startS1() {
  if (!S1.live || !S1.visible || S1.raf) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const t0 = performance.now();
  const tick = (now) => {
    if (!S1.visible) { S1.raf = 0; return; }
    S1.cur.x += (S1.target.x - S1.cur.x) * 0.08;
    S1.cur.y += (S1.target.y - S1.cur.y) * 0.08;
    const t = (now - t0) / 1000;
    const x = clamp(S1.cur.x + Math.sin(t * 0.57) * 0.25, -1, 1);  // ayunan ±11 dtk
    const y = clamp(S1.cur.y + Math.sin(t * 0.9) * 0.35, -1, 1);   // ayunan ±7 dtk
    for (const { el, depth } of S1.layers) {
      el.style.translate = `${(x * depth).toFixed(2)}px ${(y * depth * 0.6).toFixed(2)}px`;
    }
    const bob = Math.sin((t * 2 * Math.PI) / 5);
    const roll = clamp(Math.sin((t * 2 * Math.PI) / 5 + 0.8) * 2 + S1.cur.x * 4, -6, 6);
    S1.ship.style.transform = `translateY(${(bob * 6).toFixed(2)}px) rotate(${roll.toFixed(2)}deg)`;
    S1.raf = requestAnimationFrame(tick);
  };
  S1.raf = requestAnimationFrame(tick);
}

/* ------------------------------ boot ------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initMusicToggle();
  initS1();
  if (document.readyState === "complete") loadDeferred();
  else window.addEventListener("load", loadDeferred, { once: true });
  $("#btnBoard").addEventListener("click", openInvitation);
});
