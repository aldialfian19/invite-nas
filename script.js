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
    instagram: "", // opsional, tanpa @
    foto: "",      // opsional: path foto → bingkai lengkung menggantikan ilustrasi
  },
  groom: {
    panggilan: "Aldi",
    nama: "Rinaldi Alfian, S.Si",
    keterangan: "Putra Kedua dari",
    orangTua: "Bapak drg. H. Alinurdin & Ibu Hj. Nuriyana, S.E",
    instagram: "", // opsional, tanpa @
    foto: "",      // opsional
  },
  monogram: "NA",

  /* ---- Section 1: Bismillah di atas kapal, salam + kalimat undangan di bawah ---- */
  s1: {
    basmalah: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ", // bila diubah, perbarui juga text= font Amiri di index.html
    salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    undangan: "Dengan penuh rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada acara pernikahan kami.",
  },

  /* ---- Section Ayat (cocokkan terjemahan dengan sumber resmi Kemenag) ---- */
  ayat: {
    teks: "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    sumber: "QS. Ar-Rum: 21",
  },

  /* ---- Tanggal ---- */
  hari: "Sabtu",
  tanggalCover: "19 · 12 · 2026",
  tanggalPanjang: "Sabtu, 19 Desember 2026",
  countdown: "2026-12-19T11:00:00+08:00", // mulai resepsi

  /* ---- Acara (item tanpa data tidak ditampilkan) ---- */
  acara: [
    // { nama:"Mappacci", waktu:"" }, // hapus/isi bila dicantumkan
    { nama: "Resepsi", waktu: "11.00 WITA – Selesai" },
  ],

  /* ---- Tempat ---- */
  tempat: {
    nama: "Gedung SCC",
    namaPanjang: "Saodanrae Convention Center",
    alamat: "Jl. Jenderal Ahmad Yani, Palopo",
    mapsUrl: "", // [link Google Maps]
  },

  /* ---- Konten opsional (belum diisi) ---- */
  /* Perjalanan Mempelai: 3 titik singgah. deskripsi 1 kalimat (contoh — ganti dengan cerita
     sendiri), foto: daftar path foto, video: link/ID YouTube. Yang kosong tampil "menyusul". */
  perjalanan: [
    { judul: "Pertemuan",  tanggal: "", deskripsi: "Dua haluan bertemu di satu dermaga, awal dari pelayaran kami.", foto: [], video: "" },
    { judul: "Lamaran",    tanggal: "", deskripsi: "Dengan restu keluarga, kami sepakat menuju tujuan yang sama.", foto: [], video: "" },
    { judul: "Pernikahan", tanggal: "19 Desember 2026", deskripsi: "Layar terkembang, kami memulai pelayaran sebagai satu awak.", foto: [], video: "" },
  ],
  hadiah: [],  // { bank, nomor, atasNama }
  alamatKado: "",
  /* Berikan Ucapan: endpoint = URL Web App Google Apps Script (lihat tools/ucapan-apps-script.gs)
     yang menyimpan & menampilkan ucapan. Kosong → ucapan dikirim lewat WhatsApp ke nomor
     whatsappUcapan. Keduanya kosong → tombol kirim dinonaktifkan. */
  ucapan: { endpoint: "" },
  whatsappUcapan: "", // 62xxx

  /* ---- Semua path aset di satu tempat ---- */
  assets: {
    coverBg:     "assets/img/cover-bg-navy.webp",  // latar0 duotone navy
    couplePhoto: "assets/img/foto-mempelai.webp",  // foto mempelai di Cover (dipotong & di-tone oleh optimize.mjs)
    coverBgSoft: "assets/img/cover-bg-soft.webp",
    // Latar zona Section 2 – selesai (pesisir & dermaga abu-abu, senja untuk Penutup; zona lain polos CSS)
    bgPesisir:   "assets/img/bg-pesisir.webp",
    bgDermaga:   "assets/img/bg-dermaga.webp",
    bgSunset:    "assets/img/bg-sunset.webp",
    monogram:    "assets/img/monogram-na-gold.webp",
    motifBorder: "assets/img/motif-border.webp",
    pinisiSide:  "assets/img/pinisi-side.webp",
    pinisiFront: "assets/img/pinisi-front.webp",  // tampak depan — Penutup, di pantulan matahari
    pinisiAngle: "assets/img/pinisi-angle.webp",
    house1:      "assets/img/house-1.webp",
    brideIllust: "assets/img/bride-illust.webp",
    groomIllust: "assets/img/groom-illust.webp",
    // Potongan dari lembar aset pemilik (tools/slice.mjs): kelapa (Penutup), buket (sudut Cover & bingkai section)
    palmLean:     "assets/img/palm-lean.webp",
    palmCurve:    "assets/img/palm-curve.webp",
    bloomCascade: "assets/img/bloom-cascade.webp",
    bloomTall:    "assets/img/bloom-tall.webp",
    bloomWide:    "assets/img/bloom-wide.webp",
    sprigBerry:   "assets/img/sprig-berry.webp",
    sprigStem:    "assets/img/sprig-stem.webp",
    sprigBranch:  "assets/img/sprig-branch.webp",
    leafBush:     "assets/img/leaf-bush.webp",
    // Bingkai Section 2 dst.: potongan lain dari lembar aset pemilik (tools/slice.mjs)
    fbWideB:      "assets/img/fb-wide-b.webp",
    fbWideD:      "assets/img/fb-wide-d.webp",
    fbCornerA:    "assets/img/fb-corner-a.webp",
    fbCornerB:    "assets/img/fb-corner-b.webp",
    fbCornerC:    "assets/img/fb-corner-c.webp",
    fbSingleA:    "assets/img/fb-single-a.webp",
    fbSingleB:    "assets/img/fb-single-b.webp",
    fbSprigA:     "assets/img/fb-sprig-a.webp",
    fbSprigC:     "assets/img/fb-sprig-c.webp",
    tkFlower:     "assets/img/tk-flower.webp",
    tkFern:       "assets/img/tk-fern.webp",
    tkTulip:      "assets/img/tk-tulip.webp",
    tkBranch:     "assets/img/tk-branch.webp",
    tkStar:       "assets/img/tk-star.webp",
    leafVine:     "assets/img/leaf-vine.webp",
    leafTwig:     "assets/img/leaf-twig.webp",
    leafHeart:    "assets/img/leaf-heart.webp",
    leafLong:     "assets/img/leaf-long.webp",
    fbSingleC:    "assets/img/fb-single-c.webp",
    fbSingleD:    "assets/img/fb-single-d.webp",
    fbBerry:      "assets/img/fb-berry.webp",
    fbLeafA:      "assets/img/fb-leaf-a.webp",
    fbLeafB:      "assets/img/fb-leaf-b.webp",
    fbLeafC:      "assets/img/fb-leaf-c.webp",
    tkLeafA:      "assets/img/tk-leaf-a.webp",
    tkLeafB:      "assets/img/tk-leaf-b.webp",
    tkBloom:      "assets/img/tk-bloom.webp",
    kipasMerak:   "assets/svg/gen/kipas-merak.svg",  // kipas lipat (tools/make-kipas.mjs)
    kipasEmas:    "assets/svg/gen/kipas-emas.svg",
    songkokRecca: "assets/img/songkok-recca.webp",   // aksen potret mempelai pria
    cornerOrnament: "assets/svg/gen/corner-ornament.svg", // sudut bingkai tiap section
    motifKetupat: "assets/svg/gen/motif-ketupat.svg",   // kolom belah ketupat di sisi Cover
    sabbeDrape:  "assets/svg/gen/sabbe-drape.svg", // tirai lipa' sabbe Section 1 (tools/make-sabbe.mjs)
    lighthouse:  "assets/svg/gen/lighthouse.svg",    // Section 6
    chestOpen:   "assets/svg/gen/chest-open.svg",    // Section 8
    waveBack:    "assets/svg/gen/wave-back.svg",   // ombak Section 1 (tools/make-waves.mjs)
    waveMid:     "assets/svg/gen/wave-mid.svg",
    waveFront:   "assets/svg/gen/wave-front.svg",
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

/* Kecilkan font nama tamu bila melebihi 2 baris (mulai dari ukuran CSS, min 15px) */
function fitGuestName(el) {
  const maxLines = 2, minSize = 15;
  el.style.fontSize = "";
  let size = Math.round(parseFloat(getComputedStyle(el).fontSize)) || 24;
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

/* Nama mempelai di kartu Cover: satu baris, dikecilkan sampai 34px agar muat lebar kartu;
   bila masih tak muat (nama sangat panjang) dipecah dua baris ("Nama &" / "Nama") dan
   dikecilkan lagi sampai 26px. */
function fitCoupleNames(el) {
  el.classList.remove("is-stacked");
  el.style.fontSize = "";
  const fits = () => {
    if (!el.classList.contains("is-stacked")) return el.scrollWidth <= el.clientWidth + 1;
    const [bride, amp, groom] = el.children;       // baris 1 = nama pertama + "&", baris 2 = nama kedua
    const line1 = amp.getBoundingClientRect().right - bride.getBoundingClientRect().left;
    return line1 <= el.clientWidth + 1 && groom.getBoundingClientRect().width <= el.clientWidth + 1;
  };
  const shrink = (min) => {
    let size = Math.round(parseFloat(getComputedStyle(el).fontSize)) || 48;
    for (; size > min && !fits(); size--) el.style.fontSize = size - 1 + "px";
  };
  shrink(34);
  if (fits()) return;
  el.classList.add("is-stacked");
  el.style.fontSize = "";
  shrink(26);
}

/* ------------------------------ cover init ------------------------------ */
const guestName = guestNameFromURL();

function initCover() {
  const A = CONFIG.assets;

  // Path aset dari CONFIG.assets: <img data-asset="kunci">
  document.querySelectorAll("#cover [data-asset]").forEach((img) => {
    img.src = A[img.dataset.asset];
  });

  // Gambar latar CSS: pita motif sabbe (tepi atas/bawah Cover) & kolom belah ketupat
  const root = document.documentElement.style;
  root.setProperty("--motif-img", `url("${A.motifBorder}")`);
  root.setProperty("--ketupat-img", `url("${A.motifKetupat}")`);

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

  const names = $(".g-names");
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitCoupleNames(names));
  else fitCoupleNames(names);
  addEventListener("resize", () => fitCoupleNames(names));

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
const END_MS  = 7600;   // intro hampir selesai → scroll dibuka (salam & undangan sudah tampil)

let s1Ready = null;     // Promise: latar jauh Section 1 sudah ter-decode

// Aset di bawah Cover dimuat setelah halaman selesai, di luar muatan awal.
function loadDeferred() {
  const A = CONFIG.assets;
  document.querySelectorAll("[data-defer]").forEach((img) => { img.src = A[img.dataset.defer]; });
  const root = document.documentElement.style;
  root.setProperty("--wave-back-img",  `url("${A.waveBack}")`);
  root.setProperty("--wave-mid-img",   `url("${A.waveMid}")`);
  root.setProperty("--wave-front-img", `url("${A.waveFront}")`);
  root.setProperty("--ship-img",       `url("${A.pinisiSide}")`);
  const probe = new Image();
  probe.src = A.coverBgSoft;
  s1Ready = probe.decode().catch(() => {});
}

// Kapal Cover "tumbuh" menjadi kapal Section 1: salinan kapal (di atas tirai gelap) membesar
// dari posisinya di Cover ke posisi & ukuran pinisi Section 1. Section 1 datang tanpa kamera
// crane dan tanpa kapal masuk dari kanan (#s1.from-cover), jadi kapalnya diam di tempat yang
// sama; setelah tirai tersingkap salinan memudar dan kapal asli tampak.
function heroShip() {
  const from = $("#cover .pinisi");
  const ship = $("#s1 .s1-ship");
  const s1r = $("#s1").getBoundingClientRect();
  const r = ship.getBoundingClientRect();
  const start = from.getBoundingClientRect();
  if (!r.width || !start.width) return null;
  // Posisi kapal Section 1 setelah Cover disembunyikan (Section 1 naik ke atas layar)
  const rest = { left: r.left, top: r.top - s1r.top, width: r.width };
  const el = new Image();
  el.src = from.currentSrc || from.src;
  el.alt = "";
  el.className = "hero-ship";
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, { left: rest.left + "px", top: rest.top + "px", width: rest.width + "px" });
  document.body.append(el);
  const place = (R) => `translate(${R.left - rest.left}px, ${R.top - rest.top}px) scale(${R.width / rest.width})`;
  from.style.visibility = "hidden";
  ship.classList.add("is-handoff");
  el.animate([{ transform: place(start) }, { transform: "none" }],
    { duration: SWAP_MS - 200, easing: "cubic-bezier(.45,0,.25,1)", fill: "both" });
  return {
    // dipanggil saat tirai mulai tersingkap: tukar ke kapal asli dengan memudar
    handOff(delay) {
      setTimeout(() => {
        ship.classList.remove("is-handoff");
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: "ease", fill: "forwards" })
          .finished.then(() => el.remove());
      }, delay);
    },
  };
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

  const hero = reduce ? null : heroShip();
  if (hero) s1.classList.add("from-cover");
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
    showNavOnScroll();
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
    if (hero) hero.handOff(1100);                 // kapal salinan → kapal asli saat laut terlihat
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
  const br = document.getElementById("s1Bride");
  const gr = document.getElementById("s1Groom");
  const dp = document.getElementById("s1DatePill");
  if (br) br.textContent = CONFIG.bride.panggilan;
  if (gr) gr.textContent = CONFIG.groom.panggilan;
  if (dp) dp.textContent = CONFIG.tanggalPanjang;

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

/* -------------------- Section 2 – selesai: section pendek -------------------- */
// Statis kecuali kemunculan sekali (bingkai masuk dari tepi + teks berurutan, lewat .is-in)
// dan peta mini Perjalanan yang posisinya mengikuti scroll. Data diambil dari CONFIG;
// section opsional (Hadiah) dan item menunya disembunyikan selama datanya kosong.
// Semua teks masuk lewat textContent.
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const lazyImg = (src, cls, alt = "") => {
  const img = el("img", cls);
  img.loading = "lazy"; img.decoding = "async"; img.alt = alt; img.src = src;
  return img;
};
const iconSvg = (id) => {                         // ikon statis dari sprite, bukan data
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "ico"); svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
};
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("is-on"), 2200);
}

function initSections() {
  // <… data-text="bride.nama"> → CONFIG.bride.nama
  document.querySelectorAll("[data-text]").forEach((n) => {
    const v = n.dataset.text.split(".").reduce((o, k) => (o ? o[k] : undefined), CONFIG);
    if (v) n.textContent = v; else n.hidden = true;
  });
  $("#ayatText").textContent = CONFIG.ayat.teks;
  $("#ayatSrc").textContent = CONFIG.ayat.sumber;

  initFrames();
  initFlora();
  initFallingLeaves();
  initCouple();
  initEvent();
  initCountdown();
  initLocation();
  initTrip();
  initWishes();
  initGifts();
  splitLetters();
  initReveal();
  initNav();
}

/* Kedua Mempelai — Instagram & foto (opsional) */
function initCouple() {
  document.querySelectorAll(".couple").forEach((art) => {
    const p = CONFIG[art.dataset.person];
    const ig = $(".couple-ig", art);
    const handle = (p.instagram || "").replace(/^@/, "").trim();
    if (handle) {
      ig.href = `https://instagram.com/${encodeURIComponent(handle)}`;
      $("span", ig).textContent = "@" + handle;
      ig.hidden = false;
    }
    if (p.foto) {                                 // foto asli menggantikan ilustrasi
      const img = $(".couple-person", art);
      delete img.dataset.defer;
      img.src = p.foto;
      img.alt = p.nama;
      art.classList.add("has-photo");
    }
  });
}

/* Waktu acara: "09.00 – 11.00 WITA" → [[9,0],[11,0]] */
const clockTimes = (s) => [...(s || "").matchAll(/(\d{1,2})[.:](\d{2})/g)].map((m) => [+m[1], +m[2]]);
const eventList = () => CONFIG.acara.filter((a) => a && a.nama && a.waktu);

/* Acara — tanggal & daftar acara */
function initEvent() {
  const m = CONFIG.tanggalPanjang.match(/(\d{1,2})\s+(\S+)\s+(\d{4})/);
  if (m) {
    $("#dateNum").textContent = m[1];
    $("#dateMonth").append(el("span", null, m[2]), el("small", null, m[3]));
  }
  // Satu acara (judul sudah "Acara Resepsi"): cukup jamnya; lebih dari satu: nama + jam
  const box = $("#eventList");
  const list = eventList();
  for (const a of list) {
    const row = el("div", "event");
    row.dataset.anim = "";
    row.append(el("p", "event-name", list.length > 1 ? a.nama : "Pukul"), el("p", "event-time", a.waktu));
    box.append(row);
  }
  $("#btnIcs").addEventListener("click", downloadIcs);
}

/* Hitung mundur: berdetak hanya selama Acara terlihat */
function initCountdown() {
  const target = new Date(CONFIG.countdown).getTime();
  const cells = {};
  document.querySelectorAll("#countdown [data-cd]").forEach((b) => (cells[b.dataset.cd] = b));
  let timer = 0;
  const tick = () => {
    const left = target - Date.now();
    if (!(left > 0)) {
      $("#countdown").hidden = true;
      $("#cdDone").hidden = false;
      clearInterval(timer); timer = 0;
      return false;
    }
    const s = Math.floor(left / 1000);
    cells.d.textContent = Math.floor(s / 86400);
    cells.h.textContent = String(Math.floor(s / 3600) % 24).padStart(2, "0");
    cells.m.textContent = String(Math.floor(s / 60) % 60).padStart(2, "0");
    cells.s.textContent = String(s % 60).padStart(2, "0");
    return true;
  };
  if (!tick()) return;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !timer) { if (tick()) timer = setInterval(tick, 1000); }
    else if (!e.isIntersecting && timer) { clearInterval(timer); timer = 0; }
  }).observe($("#acara"));
}

/* Simpan ke Kalender: satu file .ics berisi semua acara */
function downloadIcs() {
  const [, day, offset] = CONFIG.countdown.match(/^(\d{4}-\d{2}-\d{2})T.*?([+-]\d{2}:\d{2}|Z)$/) || [];
  if (!day) return;
  const stamp = (h, m) => new Date(`${day}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00${offset}`)
    .toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s) => String(s).replace(/([\;,])/g, "\\$1");
  const t = CONFIG.tempat;
  const where = [t.nama, t.namaPanjang, t.alamat].filter(Boolean).join(", ");
  const names = `${CONFIG.bride.panggilan} & ${CONFIG.groom.panggilan}`;
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Satu Pelayaran//ID", "CALSCALE:GREGORIAN"];
  eventList().forEach((a, i) => {
    const [start, end] = clockTimes(a.waktu);
    if (!start) return;
    const stop = end || [start[0] + 3, start[1]];   // "… – Selesai": anggap 3 jam
    lines.push("BEGIN:VEVENT",
      `UID:${day}-${i}@satu-pelayaran`,
      `DTSTAMP:${stamp(start[0], start[1])}`,
      `DTSTART:${stamp(start[0], start[1])}`,
      `DTEND:${stamp(stop[0], stop[1])}`,
      `SUMMARY:${esc(`${a.nama} ${names}`)}`,
      `LOCATION:${esc(where)}`,
      "END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  const a = el("a");
  a.href = url; a.download = "pernikahan-nunu-aldi.ics";
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* Lokasi — tautan peta & jam mulai */
function initLocation() {
  const t = CONFIG.tempat;
  const query = [t.namaPanjang || t.nama, t.alamat].filter(Boolean).join(", ");
  $("#btnMaps").href = t.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  const first = eventList()[0];
  const start = first && clockTimes(first.waktu)[0];
  const hhmm = start ? `${String(start[0]).padStart(2, "0")}.${String(start[1]).padStart(2, "0")} WITA` : "";
  $("#locTime").textContent = [CONFIG.tanggalPanjang, hhmm && "mulai " + hhmm].filter(Boolean).join(" · ");
}

/* Lightbox foto Perjalanan: geser, panah, Esc */
const LB = { photos: [], idx: 0, opener: null };
function openLightbox(photos, i) {
  LB.photos = photos;
  LB.opener = document.activeElement;
  showLightbox(i);
  $("#lightbox").hidden = false;
  document.body.classList.add("is-locked");
  $("#lbClose").focus();
}
function showLightbox(i) {
  const n = LB.photos.length;
  LB.idx = (i + n) % n;
  const img = $("#lbImg");
  img.src = LB.photos[LB.idx];
  img.alt = `Foto ${LB.idx + 1} dari ${n}`;
  $("#lbPrev").hidden = $("#lbNext").hidden = n < 2;
}
function initLightbox() {
  const lb = $("#lightbox");
  let x0 = null;
  const close = () => {
    lb.hidden = true;
    document.body.classList.remove("is-locked");
    if (LB.opener) LB.opener.focus();
  };
  $("#lbClose").addEventListener("click", close);
  $("#lbPrev").addEventListener("click", () => showLightbox(LB.idx - 1));
  $("#lbNext").addEventListener("click", () => showLightbox(LB.idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") showLightbox(LB.idx - 1);
    else if (e.key === "ArrowRight") showLightbox(LB.idx + 1);
  });
  lb.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  lb.addEventListener("pointerup", (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40 && LB.photos.length > 1) showLightbox(LB.idx + (dx < 0 ? 1 : -1));
  });
}
const photoButton = (photos, i, label) => {
  const b = el("button");
  b.type = "button";
  b.setAttribute("aria-label", label);
  b.append(lazyImg(photos[i], null));
  b.addEventListener("click", () => openLightbox(photos, i));
  return b;
};

/* "https://youtu.be/ID", "…watch?v=ID", "…/shorts/ID", "…/embed/ID" atau ID saja → ID */
function youtubeId(v) {
  const s = (v || "").trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/);
  return m ? m[1] : "";
}

/* Perjalanan Mempelai — titik singgah + peta kemajuan mini */
function initTrip() {
  const ol = $("#tripList");
  const stops = CONFIG.perjalanan.filter((p) => p && p.judul).slice(0, 3);
  stops.forEach((p, i) => {
    const li = el("li", "trip-stop");
    li.dataset.stop = i;
    const add = (n) => { n.dataset.anim = ""; li.append(n); return n; };
    add(el("p", "trip-no", `Titik ${i + 1}`));
    add(el("h3", null, p.judul));
    if (p.tanggal) add(el("time", null, p.tanggal));
    if (p.deskripsi) add(el("p", "trip-desc", p.deskripsi));

    const photos = (p.foto || []).filter(Boolean);
    if (photos.length) {
      const row = add(el("div", "trip-photos"));
      photos.slice(0, 3).forEach((_, j) => row.append(photoButton(photos, j, `Foto ${p.judul} ${j + 1}`)));
    } else {
      const empty = add(el("div", "trip-empty"));
      empty.append(iconSvg("i-image"), el("span", null, "Foto menyusul"));
    }

    // Video ringan: hanya sampul YouTube; iframe dipasang saat diketuk
    const id = youtubeId(p.video);
    if (id) {
      const b = add(el("button", "trip-video"));
      b.type = "button";
      b.setAttribute("aria-label", `Putar video ${p.judul}`);
      b.append(lazyImg(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, null));
      const play = el("span", "play");
      play.append(iconSvg("i-play"));
      b.append(play);
      b.addEventListener("click", () => {
        const f = el("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
        f.title = `Video ${p.judul}`;
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        const audio = $("#bgAudio");                  // jeda musik latar saat video diputar
        if (!audio.paused) { audio.pause(); setMusicIcon(false); }
        b.replaceChildren(f);
        b.disabled = true;
      }, { once: true });
    } else {
      const empty = add(el("div", "trip-empty"));
      empty.append(iconSvg("i-play"), el("span", null, "Video menyusul"));
    }
    ol.append(li);
  });
  initTripMap(stops.length);
}

// Peta mini: pinisi kecil berjalan di jalur berkelok mengikuti scroll. Pinisi tepat
// berada di bendera ke-i saat titik singgah ke-i berada di tengah layar (interpolasi
// per ruas). Hanya dihitung saat Perjalanan terlihat, sekali per frame scroll.
function initTripMap(count) {
  const sec = $("#perjalanan"), map = $("#tripMap");
  const path = $("#tmPath"), done = $("#tmDone"), ship = $("#tmShip");
  const flags = [...map.querySelectorAll(".tm-flag")];
  flags.forEach((f, i) => { f.hidden = i >= count; });
  if (!count) { map.hidden = true; return; }
  const total = path.getTotalLength();
  const at = [0.12, 0.5, 0.88].slice(0, count);        // posisi bendera di jalur (0..1)
  if (count === 1) at[0] = 0.5;
  const box = { w: 40, h: 300 };                        // viewBox
  const place = (node, frac) => {
    const pt = path.getPointAtLength(total * frac);
    node.style.left = (pt.x / box.w) * 100 + "%";
    node.style.top = (pt.y / box.h) * 100 + "%";
  };
  flags.slice(0, count).forEach((f, i) => place(f, at[i]));
  done.style.strokeDasharray = `${total} ${total}`;

  let visible = false, queued = false;
  const update = () => {
    queued = false;
    const mid = innerHeight / 2;
    const stopsEl = [...sec.querySelectorAll(".trip-stop")];
    const centers = stopsEl.map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
    const top = sec.getBoundingClientRect().top, bottom = sec.getBoundingClientRect().bottom;
    // titik kontrol: [awal section, pusat tiap titik singgah, akhir section] → [0, at…, 1]
    const xs = [top, ...centers, bottom], ys = [0, ...at, 1];
    let frac = 0;
    if (mid <= xs[0]) frac = 0;
    else if (mid >= xs[xs.length - 1]) frac = 1;
    else for (let k = 0; k < xs.length - 1; k++) {
      if (mid >= xs[k] && mid <= xs[k + 1]) {
        const t = (mid - xs[k]) / Math.max(1, xs[k + 1] - xs[k]);
        frac = ys[k] + (ys[k + 1] - ys[k]) * t;
        break;
      }
    }
    place(ship, frac);
    done.style.strokeDashoffset = total * (1 - frac);
    flags.forEach((f, i) => f.classList.toggle("is-on", i < count && frac >= at[i] - 0.001));
  };
  const onScroll = () => { if (visible && !queued) { queued = true; requestAnimationFrame(update); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); }).observe(sec);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  update();
}

/* Berikan Ucapan — kirim ke Google Apps Script (disimpan di Google Sheet & ditampilkan
   di daftar), atau, bila endpoint kosong, dikirim lewat WhatsApp. Semua teks tamu masuk
   lewat textContent. */
function initWishes() {
  const form = $("#wishForm"), list = $("#wishList"), note = $("#wfNote"), send = $("#wfSend");
  const endpoint = (CONFIG.ucapan.endpoint || "").trim();
  const wa = (CONFIG.whatsappUcapan || "").replace(/\D/g, "");
  if (guestName !== "Tamu Undangan") $("#wfName").value = guestName;
  const say = (msg) => { note.textContent = msg; note.hidden = !msg; };
  if (!endpoint && !wa) {
    send.disabled = true;
    say("Pengiriman ucapan akan segera dibuka.");
  }

  const render = (w, atTop) => {
    const li = el("li");
    const name = el("p", "wish-name", w.nama || "Tamu");
    if (w.hadir) name.append(el("span", "wish-tag", w.hadir));
    li.append(name, el("p", "wish-msg", w.ucapan || ""));
    if (atTop) list.prepend(li); else list.append(li);
    list.hidden = false;
  };

  // Daftar ucapan dimuat saat section hampir terlihat, bukan di muatan awal
  if (endpoint) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      fetch(endpoint)
        .then((r) => r.json())
        .then((rows) => { (Array.isArray(rows) ? rows : []).slice(0, 100).forEach((w) => render(w)); })
        .catch(() => {});
    }, { rootMargin: "400px 0px" });
    io.observe($("#ucapan"));
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      nama: $("#wfName").value.trim().slice(0, 60),
      hadir: (form.querySelector('input[name="hadir"]:checked') || {}).value || "",
      ucapan: $("#wfMsg").value.trim().slice(0, 500),
    };
    if (!data.nama || !data.ucapan) { say("Mohon isi nama dan ucapan dulu ya."); return; }
    say("");
    if (endpoint) {
      send.disabled = true;
      try {
        // text/plain: permintaan "sederhana", tanpa preflight CORS ke Apps Script
        const r = await fetch(endpoint, { method: "POST", body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        render(data, true);
        $("#wfMsg").value = "";
        toast("Terima kasih atas ucapan & doanya");
      } catch {
        say("Ucapan gagal terkirim. Coba lagi sebentar lagi ya.");
      } finally {
        send.disabled = false;
      }
    } else if (wa) {
      const text = `Assalamu'alaikum, saya ${data.nama} (${data.hadir}).\n\n${data.ucapan}`;
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  });
}

/* Hadiah — peti: rekening + alamat kado, tombol salin */
function initGifts() {
  const gifts = CONFIG.hadiah.filter((g) => g && g.nomor);
  if (!gifts.length && !CONFIG.alamatKado) return;
  const box = $("#giftList");
  const copyBtn = (text, label) => {
    const b = el("button", "btn-copy");
    b.type = "button";
    b.append(iconSvg("i-copy"), el("span", null, label));
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(text); toast("Tersalin"); }
      catch { toast("Gagal menyalin, salin manual ya"); }
    });
    return b;
  };
  for (const g of gifts) {
    const row = el("div", "gift");
    row.append(el("p", "gift-bank", g.bank || ""), el("p", "gift-no", g.nomor), el("p", "gift-name", g.atasNama ? "a.n. " + g.atasNama : ""));
    row.append(copyBtn(g.nomor.replace(/\s/g, ""), "Salin Nomor"));
    box.append(row);
  }
  if (CONFIG.alamatKado) {
    const row = el("div", "gift");
    row.append(el("p", "gift-bank", "Kirim Kado"), el("p", "gift-name", CONFIG.alamatKado));
    row.append(copyBtn(CONFIG.alamatKado, "Salin Alamat"));
    box.append(row);
  }
  const btn = $("#btnChest");
  btn.addEventListener("click", () => {
    const open = box.hidden;
    box.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    $("span", btn).textContent = open ? "Tutup Peti" : "Buka Peti";
  });
  $("#hadiah").hidden = false;
}

/* -------- Bunga & tangkai: gugus di kiri-kanan tiap section + rangkaian pembatas -------- */
// Ukuran asli tiap potongan (untuk atribut width/height, mencegah geser tata letak).
const FL_SIZE = {
  bloomCascade: [380, 461], bloomTall: [340, 505], bloomWide: [400, 366], sprigBerry: [160, 413],
  sprigStem: [220, 427], sprigBranch: [300, 257], leafBush: [280, 284], palmLean: [360, 447],
  palmCurve: [360, 466], lighthouse: [120, 260],
  fbWideB: [420, 218], fbWideD: [420, 218],
  fbCornerA: [340, 208], fbCornerB: [300, 295], fbCornerC: [300, 277],
  fbSingleA: [140, 136], fbSingleB: [140, 143], fbSingleC: [120, 130], fbSingleD: [140, 141],
  fbSprigA: [138, 340], fbSprigC: [90, 340], fbBerry: [126, 300],
  fbLeafA: [98, 260], fbLeafB: [98, 260], fbLeafC: [97, 260],
  tkFlower: [140, 132], tkFern: [280, 376], tkTulip: [260, 397], tkBranch: [260, 394],
  tkStar: [160, 155], tkBloom: [120, 106], tkLeafA: [200, 139], tkLeafB: [200, 115],
  leafVine: [280, 243], leafTwig: [280, 273], leafHeart: [300, 297], leafLong: [163, 320],
  kipasMerak: [224, 130], kipasEmas: [224, 130], songkokRecca: [300, 225],
};

// Gugus samping per section: [aset, posisi, lebar px, x, y, kelas]. Posisi: tl tr bl br (sudut,
// x/y dari tepi), lp rp (kiri/kanan, y = jarak dari atas dalam %), tc bc (tengah atas/bawah).
// x negatif = sebagian terpotong di luar tepi, seperti bingkai bunga di Cover.
const FLORA = {
  ayat: [
    ["tkFern", "tl", 116, "-26px", "34px", "sway"], ["fbSingleC", "tl", 40, "70px", "96px"],
    ["fbCornerB", "tr", 118, "-20px", "30px", "sway s2 flip"], ["fbLeafB", "tr", 34, "86px", "92px", "sway s3 flip"],
    ["fbBerry", "lp", 44, "4px", "40%", "sway s2"], ["fbLeafC", "rp", 34, "8px", "46%", "sway flip"],
    ["leafHeart", "bl", 130, "-24px", "20px", "sway s3"], ["fbSingleD", "bl", 42, "92px", "40px"],
    ["tkTulip", "br", 108, "-14px", "24px", "sway s2 flip"], ["tkBloom", "br", 34, "90px", "60px"],
    ["kipasEmas", "bc", 104, "0px", "64px", "fan pair-l"], ["kipasEmas", "bc", 104, "0px", "64px", "fan pair-r s2"],
  ],
  mempelai: [
    ["bloomCascade", "tl", 160, "-46px", "-4px", "sway"], ["sprigStem", "tl", 64, "84px", "-14px", "sway s3"],
    ["fbSingleC", "tl", 38, "104px", "84px"],
    ["fbCornerB", "tr", 132, "-30px", "14px", "sway flip"], ["fbLeafB", "tr", 38, "70px", "-8px", "sway s2 flip"],
    ["fbBerry", "lp", 48, "-8px", "24%", "sway s2"], ["fbLeafC", "lp", 34, "-6px", "29%", "sway"],
    ["tkBranch", "rp", 90, "-46px", "26%", "sway s3 flip"],
    ["leafLong", "lp", 70, "-28px", "47%", "sway"], ["tkBloom", "lp", 30, "14px", "53%"],
    ["fbSprigC", "rp", 40, "-4px", "50%", "sway s2 flip"], ["fbSingleA", "rp", 36, "6px", "57%"],
    ["tkTulip", "lp", 92, "-46px", "70%", "sway s2"],
    ["fbLeafA", "rp", 40, "-8px", "74%", "sway flip"], ["tkStar", "rp", 32, "10px", "80%"],
    ["fbCornerA", "bl", 140, "-30px", "-6px", "sway"], ["fbSingleD", "bl", 44, "90px", "40px"],
    ["bloomTall", "br", 128, "-36px", "-12px", "sway s2"], ["sprigBerry", "br", 48, "92px", "-4px", "sway s3 flip"],
  ],
  acara: [
    ["fbCornerA", "tl", 132, "-24px", "-2px", "sway"], ["tkFern", "tl", 90, "-30px", "70px", "sway s3"],
    ["fbSingleA", "tl", 40, "96px", "62px"],
    ["bloomCascade", "tr", 144, "-42px", "-8px", "sway s2 flip"], ["fbLeafA", "tr", 34, "92px", "20px", "sway flip"],
    ["tkBranch", "lp", 86, "-46px", "42%", "sway s2"], ["fbSprigA", "rp", 48, "-6px", "44%", "sway s3 flip"],
    ["fbLeafB", "lp", 34, "-4px", "62%", "sway"], ["tkBloom", "rp", 32, "8px", "64%"],
    ["fbWideD", "bl", 170, "-56px", "-8px", "sway s2"], ["tkStar", "bl", 40, "100px", "34px"],
    ["fbCornerC", "br", 130, "-30px", "-6px", "sway flip"], ["leafTwig", "br", 84, "86px", "-12px", "sway s3"],
  ],
  lokasi: [
    ["leafTwig", "tl", 116, "-20px", "-6px", "sway"], ["fbCornerB", "tl", 96, "50px", "-10px", "sway s3"],
    ["leafVine", "tr", 120, "-20px", "-4px", "sway s2 flip"], ["fbSingleC", "tr", 38, "70px", "70px"],
    ["fbBerry", "lp", 42, "-6px", "32%", "sway s2"], ["fbLeafC", "rp", 34, "-4px", "34%", "sway flip"],
    ["lighthouse", "bl", 150, "-52px", "0px", "lh"], ["lighthouse", "br", 150, "-52px", "0px", "lh flip"],
    ["leafBush", "bl", 120, "-40px", "-30px", "sway"], ["fbWideB", "br", 150, "-50px", "-18px", "sway s2"],
  ],
  perjalanan: [
    ["tkFern", "tl", 110, "-34px", "-6px", "sway"], ["fbSingleB", "tl", 38, "76px", "70px"],
    ["bloomCascade", "tr", 140, "-40px", "-6px", "sway s2 flip"], ["fbLeafA", "tr", 34, "92px", "14px", "sway flip"],
    ["fbSprigC", "rp", 40, "-6px", "22%", "sway s3 flip"], ["leafLong", "rp", 64, "-26px", "40%", "sway flip"],
    ["tkBloom", "rp", 30, "8px", "52%"], ["tkBranch", "rp", 84, "-46px", "62%", "sway s2 flip"],
    ["fbBerry", "rp", 44, "-8px", "82%", "sway flip"],
    ["leafTwig", "bl", 110, "-30px", "-6px", "sway s3"], ["fbCornerC", "br", 130, "-30px", "-6px", "sway"],
  ],
  ucapan: [
    ["tkFlower", "tl", 40, "40px", "110px"], ["tkStar", "tr", 42, "40px", "110px"],
    ["leafLong", "bl", 60, "18px", "16px", "sway s3"], ["fbSingleC", "br", 40, "40px", "40px"],
    ["kipasMerak", "bc", 104, "0px", "52px", "fan pair-l"], ["kipasMerak", "bc", 104, "0px", "52px", "fan pair-r s2"],
    ["fbBerry", "lp", 40, "0px", "30%", "sway s2"], ["fbBerry", "rp", 40, "0px", "34%", "sway s3 flip"],
    ["fbLeafB", "lp", 32, "2px", "66%", "sway"], ["fbLeafC", "rp", 32, "2px", "70%", "sway s2 flip"],
  ],
  hadiah: [
    ["leafHeart", "tl", 116, "-30px", "-4px", "sway"], ["fbSingleD", "tl", 40, "86px", "64px"],
    ["bloomCascade", "tr", 140, "-36px", "10px", "sway flip"],
    ["fbLeafA", "lp", 36, "-4px", "46%", "sway s3"], ["fbSprigA", "rp", 46, "-6px", "48%", "sway s2 flip"],
    ["sprigBerry", "bl", 56, "26px", "-4px", "sway s2"], ["fbCornerA", "bl", 120, "-34px", "-8px", "sway s3"],
    ["fbCornerC", "br", 120, "-24px", "-6px", "sway s3"],
  ],
  penutup: [
    ["palmCurve", "bl", 160, "-56px", "0px", "dusk sway"], ["palmLean", "br", 160, "-56px", "0px", "dusk sway s2 flip"],
    ["bloomWide", "tl", 136, "-34px", "26px", "sway s3"], ["fbSingleC", "tl", 36, "100px", "100px"],
    ["fbCornerB", "tr", 104, "-20px", "30px", "sway flip"], ["tkBloom", "tr", 30, "90px", "110px"],
    ["leafLong", "lp", 60, "-24px", "44%", "dusk sway"], ["fbLeafC", "rp", 32, "-2px", "46%", "sway s2 flip"],
  ],
};

// Rangkaian bunga pembatas di tepi atas section: [aset, posisi kiri %, lebar px, pusat vertikal
// terhadap garis batas (px), putar°, kelas]. Tiga variasi bergantian.
const GARLANDS = [
  [["tkFern", 9, 110, -10, -62, "sway s2"], ["tkFern", 91, 110, -10, 62, "sway s3 mir"],
   ["fbLeafB", 25, 34, -6, -96, "sway"], ["fbLeafC", 75, 34, -6, 96, "sway s2 mir"],
   ["fbSingleC", 33, 40, 8], ["fbSingleD", 67, 42, 4], ["fbWideB", 50, 200, -4, 0, "sway"]],
  [["leafTwig", 6, 100, -14, -24, "sway"], ["leafTwig", 94, 100, -14, 24, "sway s2 mir"],
   ["sprigBranch", 22, 120, -6, -8, "sway s3"], ["sprigBranch", 78, 120, -6, 8, "sway mir"],
   ["tkBloom", 37, 34, 18], ["tkStar", 63, 36, 16], ["bloomWide", 50, 160, -12, 0, "sway s2"]],
  [["leafVine", 7, 104, -12, -18, "sway s2"], ["leafVine", 93, 104, -12, 18, "sway mir"],
   ["fbSprigA", 22, 52, -4, -72, "sway s3"], ["fbSprigA", 78, 52, -4, 72, "sway s2 mir"],
   ["fbSingleA", 36, 38, 14], ["fbSingleB", 64, 38, 12], ["fbWideD", 50, 190, -6, 0, "sway"]],
];
const GARLAND_AT = ["mempelai", "lokasi", "perjalanan", "ucapan", "hadiah", "penutup"];

// Daun kecil yang berguguran di section Acara: [aset, kiri %, lebar px, durasi s, jeda s, ayun px].
// Jeda negatif = daun sudah di tengah jalan saat section muncul, jadi tak ada layar kosong.
const FALLING = [
  ["fbLeafA", 8, 16, 11, -2, 26], ["tkLeafA", 22, 22, 13, -8, -30], ["fbLeafB", 36, 14, 10, -5, 22],
  ["tkLeafB", 50, 20, 14, -11, -26], ["fbLeafC", 64, 15, 12, -3, 28], ["tkLeafA", 78, 18, 11, -7, -22],
  ["fbLeafB", 92, 16, 13, -10, 24], ["fbLeafA", 15, 12, 15, -13, -20], ["tkLeafB", 58, 16, 16, -1, 30],
  ["fbLeafC", 85, 13, 14, -6, -24],
];

function initFallingLeaves() {
  const sec = $("#acara");
  if (!sec) return;
  const box = el("div", "falling");
  box.setAttribute("aria-hidden", "true");
  for (const [key, left, w, dur, delay, sway] of FALLING) {
    const img = floraImg(key, w, "leaf");
    img.classList.remove("fl");                  // tak ikut kemunculan bunga; gerak sendiri
    img.style.setProperty("--l", left + "%");
    img.style.setProperty("--dur", dur + "s");
    img.style.setProperty("--delay", delay + "s");
    img.style.setProperty("--sw", sway + "px");
    box.append(img);
  }
  sec.prepend(box);
}

function floraImg(key, w, cls) {
  const [W, H] = FL_SIZE[key];
  const img = lazyImg(CONFIG.assets[key], `fl ${cls || ""}`.trim());
  img.width = W; img.height = H;
  img.style.setProperty("--w", w + "px");
  return img;
}

function initFlora() {
  for (const [id, pieces] of Object.entries(FLORA)) {
    const frame = $(`#${id} .frame`);
    if (!frame) continue;
    for (const [key, pos, w, x, y, cls] of pieces) {
      const img = floraImg(key, w, `${pos} ${cls || ""}`);
      img.style.setProperty("--x", x);
      img.style.setProperty("--y", y);
      frame.append(img);
    }
  }
  GARLAND_AT.forEach((id, i) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    const row = el("div", "divider");
    row.setAttribute("aria-hidden", "true");
    for (const [key, left, w, cy, rot = 0, cls = ""] of GARLANDS[i % GARLANDS.length]) {
      const [W, H] = FL_SIZE[key];
      const img = floraImg(key, w, `dv ${cls}`.replace(" mir", ""));
      img.style.setProperty("--l", left + "%");
      img.style.setProperty("--t", Math.round(cy - (w * H) / W / 2) + "px");
      img.style.setProperty("--r", rot + "deg");
      if (/\bmir\b/.test(cls)) img.style.setProperty("--sx", -1);
      img.style.setProperty("--d", (Math.abs(left - 50) * 0.012).toFixed(2) + "s"); // mekar dari tengah
      row.append(img);
    }
    sec.prepend(row);
  });
}

/* Bingkai Ayat & Ucapan (data-boxed): pita lipa' sabbe di empat sisi + ornamen di empat sudut */
function initFrames() {
  const src = CONFIG.assets.cornerOrnament;
  document.querySelectorAll(".sec .frame[data-boxed]").forEach((f) => {
    const parts = ["t", "b", "l", "r"].map((side) => el("span", `band band-${side}`));
    for (const c of ["tl", "tr", "bl", "br"]) {
      const img = lazyImg(src, `corner c-${c}`);
      img.width = img.height = 140;
      parts.push(img);
    }
    f.prepend(...parts);
  });
}

/* Judul & nama dipecah per huruf (per kata dibungkus agar tidak terpotong di tengah kata) */
function splitLetters() {
  document.querySelectorAll('[data-anim="letters"]').forEach((n) => {
    const text = n.textContent.trim();
    if (!text) return;
    n.setAttribute("aria-label", text);
    n.textContent = "";
    let c = 0;
    text.split(/\s+/).forEach((word, wi) => {
      if (wi) n.append(" ");
      const w = el("span", "w");
      w.setAttribute("aria-hidden", "true");
      for (const ch of word) {
        const s = el("span", "ch", ch);
        s.style.setProperty("--c", c++);
        w.append(s);
      }
      n.append(w);
    });
  });
}

/* Kemunculan sekali saat discroll:
   - section masuk layar → .is-in: pita & ornamen sudut masuk;
   - tiap teks [data-anim] & bunga .fl muncul saat elemennya sendiri masuk layar; yang masuk
     bersamaan diberi jeda berurutan (--d), jadi teks muncul satu per satu.
   Selain itu .is-vis menandai section/kapal yang sedang terlihat, untuk menjeda goyangan. */
function initReveal() {
  const secs = [...document.querySelectorAll(".sec:not(#s1), .voyage")];
  const items = [...document.querySelectorAll(".sec:not(#s1) [data-anim], .sec .fl")];
  if (!("IntersectionObserver" in window) || reduceMotion()) {
    secs.forEach((g) => g.classList.add("is-in", "is-vis"));
    items.forEach((n) => n.classList.add("is-shown"));
    return;
  }
  const secIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      e.target.classList.toggle("is-vis", e.isIntersecting);
      if (e.isIntersecting) e.target.classList.add("is-in");
    }
  }, { threshold: 0.02 });
  secs.forEach((g) => secIO.observe(g));

  const io = new IntersectionObserver((entries) => {
    let k = 0;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const n = e.target;
      if (!n.classList.contains("fl")) n.style.setProperty("--d", `${(k++ * 0.16).toFixed(2)}s`);
      n.classList.add("is-shown");
      io.unobserve(n);
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });
  // bunga di tepi bawah bingkai mekar begitu tepinya terlihat
  const flIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-shown");
      flIO.unobserve(e.target);
    }
  }, { threshold: 0 });
  items.forEach((n) => (n.classList.contains("fl") ? flIO : io).observe(n));
}

/* Menu mengambang: lompat ke section, item aktif mengikuti posisi scroll */
function initNav() {
  const nav = $("#fnav");
  const links = [...nav.querySelectorAll("a[data-to]")];
  for (const a of links) {
    const target = document.getElementById(a.dataset.to);
    a.hidden = !target || target.hidden;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    });
  }
  const setActive = (key) => {
    const hit = links.find((a) => a.dataset.to === key);
    if (!hit) return;                             // Penutup tak punya item: biarkan yang terakhir aktif
    links.forEach((a) => {
      const on = a === hit;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    if (!nav.hidden && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: hit.offsetLeft - (nav.clientWidth - hit.offsetWidth) / 2, behavior: "smooth" });
    }
  };
  // Section yang menyentuh garis tengah layar dianggap aktif
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) setActive(e.target.dataset.nav);
  }, { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll("[data-nav]").forEach((s) => io.observe(s));
}

// Menu baru muncul begitu tamu mulai menggulir Section 1 (bukan langsung setelah pembukaan)
function showNavOnScroll() {
  const y0 = scrollY;
  const onScroll = () => {
    if (Math.abs(scrollY - y0) < 24) return;
    removeEventListener("scroll", onScroll);
    showNav();
  };
  addEventListener("scroll", onScroll, { passive: true });
}

function showNav() {
  const nav = $("#fnav");
  if (!nav.hidden) return;
  nav.classList.add("is-entering");
  nav.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove("is-entering")));
}

/* ------------------------------ boot ------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initMusicToggle();
  initS1();
  initSections();
  initLightbox();
  if (document.readyState === "complete") loadDeferred();
  else window.addEventListener("load", loadDeferred, { once: true });
  $("#btnBoard").addEventListener("click", openInvitation);
});
