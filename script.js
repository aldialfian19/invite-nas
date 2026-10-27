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
  galeri: [],  // path foto hasil optimasi, mis. "assets/img/galeri/01.webp"
  hadiah: [],  // { bank, nomor, atasNama }
  alamatKado: "",
  whatsappUcapan: "", // 62xxx — kosong = tombol disembunyikan

  /* ---- Semua path aset di satu tempat ---- */
  assets: {
    coverBg:     "assets/img/cover-bg-navy.webp",  // duotone navy; versi berwarna: cover-bg.webp
    coverBgSoft: "assets/img/cover-bg-soft.webp",
    // Latar zona Section 2–9 (A pesisir · B dermaga · C senja; zona D polos CSS)
    bgPesisir:   "assets/img/bg-pesisir.webp",
    bgDermaga:   "assets/img/bg-dermaga.webp",
    bgSunset:    "assets/img/bg-sunset.webp",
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
    sabbeDrape:  "assets/svg/gen/sabbe-drape.svg", // tirai lipa' sabbe Section 1 (tools/make-sabbe.mjs)
    sailboatMini:"assets/svg/gen/sailboat-mini.svg", // aksen perahu kecil, untuk Section 5
    islandBase:  "assets/svg/gen/island-base.svg",   // penanda babak Kisah (Section 3)
    compass:     "assets/svg/gen/compass.svg",       // Section 6
    lighthouse:  "assets/svg/gen/lighthouse.svg",    // Section 6
    chestOpen:   "assets/svg/gen/chest-open.svg",    // Section 8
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
    showNav();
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

/* ---------------------- Section 2–9: halaman biasa ----------------------- */
// Statis: satu-satunya gerak adalah kemunculan sekali ([data-reveal]). Data diambil
// dari CONFIG; section opsional (Kisah, Hadiah) dan item menunya disembunyikan
// selama datanya kosong. Semua teks masuk lewat textContent.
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
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("is-on"), 2200);
}

function initSections() {
  const A = CONFIG.assets;

  // <… data-text="bride.nama"> → CONFIG.bride.nama
  document.querySelectorAll("[data-text]").forEach((n) => {
    const v = n.dataset.text.split(".").reduce((o, k) => (o ? o[k] : undefined), CONFIG);
    if (v) n.textContent = v; else n.hidden = true;
  });

  initCouple();
  initStory(A);
  initEvent();
  initCountdown();
  initLocation();
  initGallery();
  initGifts();
  initWhatsApp();
  initReveal();
  initNav();
}

/* Section 2 — Instagram & foto (opsional) */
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

/* Section 3 — Kisah: satu pulau per babak */
function initStory(A) {
  const list = CONFIG.kisah.filter((k) => k && (k.judulPulau || k.cerita));
  if (!list.length) return;
  const ol = $("#storyList");
  for (const k of list) {
    const li = el("li");
    li.dataset.reveal = "";
    li.append(lazyImg(A.islandBase, "island"));
    const card = el("div", "card");
    if (k.foto) card.append(lazyImg(k.foto, "story-photo", k.judulPulau || ""));
    if (k.judulPulau) card.append(el("h3", null, k.judulPulau));
    if (k.tanggal) card.append(el("time", null, k.tanggal));
    if (k.cerita) card.append(el("p", null, k.cerita));
    li.append(card);
    ol.append(li);
  }
  $("#s3").hidden = false;
}

/* Waktu acara: "09.00 – 11.00 WITA" → [[9,0],[11,0]] */
const clockTimes = (s) => [...(s || "").matchAll(/(\d{1,2})[.:](\d{2})/g)].map((m) => [+m[1], +m[2]]);
const eventList = () => CONFIG.acara.filter((a) => a && a.nama && a.waktu);

/* Section 5 — tanggal & daftar acara */
function initEvent() {
  const m = CONFIG.tanggalPanjang.match(/(\d{1,2})\s+(\S+)\s+(\d{4})/);
  if (m) {
    $("#dateNum").textContent = m[1];
    const month = $("#dateMonth");
    month.append(el("span", null, m[2]), el("small", null, m[3]));
  }
  const box = $("#eventList");
  for (const a of eventList()) {
    const row = el("div", "event");
    row.append(el("p", "event-name", a.nama), el("p", "event-time", a.waktu));
    box.append(row);
  }
  $("#btnIcs").addEventListener("click", downloadIcs);
}

/* Hitung mundur: berdetak hanya selama Section 5 terlihat */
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
  }).observe($("#s5"));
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

/* Section 6 — tautan peta & jam mulai */
function initLocation() {
  const t = CONFIG.tempat;
  const query = [t.namaPanjang || t.nama, t.alamat].filter(Boolean).join(", ");
  $("#btnMaps").href = t.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  const first = eventList()[0];
  const start = first && clockTimes(first.waktu)[0];
  const hhmm = start ? `${String(start[0]).padStart(2, "0")}.${String(start[1]).padStart(2, "0")} WITA` : "";
  $("#locTime").textContent = [CONFIG.tanggalPanjang, hhmm && "mulai " + hhmm].filter(Boolean).join(" · ");
}

/* Section 7 — galeri polaroid + lightbox (geser, panah, Esc) */
function initGallery() {
  const photos = CONFIG.galeri.filter(Boolean);
  if (!photos.length) return;
  const grid = $("#gallery");
  photos.forEach((src, i) => {
    const b = el("button");
    b.type = "button";
    b.setAttribute("aria-label", `Buka foto ${i + 1}`);
    b.dataset.reveal = "";
    b.append(lazyImg(src, null));
    b.addEventListener("click", () => openLightbox(i));
    grid.append(b);
  });
  grid.hidden = false;
  $("#galleryEmpty").hidden = true;

  const lb = $("#lightbox"), img = $("#lbImg");
  let idx = 0, opener = null, x0 = null;
  const show = (i) => { idx = (i + photos.length) % photos.length; img.src = photos[idx]; img.alt = `Foto ${idx + 1} dari ${photos.length}`; };
  function openLightbox(i) {
    opener = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.classList.add("is-locked");
    $("#lbClose").focus();
  }
  const close = () => {
    lb.hidden = true;
    document.body.classList.remove("is-locked");
    if (opener) opener.focus();
  };
  $("#lbClose").addEventListener("click", close);
  $("#lbPrev").addEventListener("click", () => show(idx - 1));
  $("#lbNext").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });
  lb.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  lb.addEventListener("pointerup", (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
  });
}

/* Section 8 — peti hadiah: rekening + alamat kado, tombol salin */
function initGifts() {
  const gifts = CONFIG.hadiah.filter((g) => g && g.nomor);
  if (!gifts.length && !CONFIG.alamatKado) return;
  const box = $("#giftList");
  const copyBtn = (text, label) => {
    const b = el("button", "btn-copy");
    b.type = "button";
    b.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-copy"/></svg>'; // ikon statis, bukan data
    b.append(el("span", null, label));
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
  $("#s8").hidden = false;
}

/* Section 9 — kirim doa lewat WhatsApp, menyertakan nama tamu */
function initWhatsApp() {
  const num = (CONFIG.whatsappUcapan || "").replace(/\D/g, "");
  if (!num) return;
  const from = guestName === "Tamu Undangan" ? "" : `, saya ${guestName}`;
  const msg = `Assalamu'alaikum${from}. Selamat menempuh hidup baru, ${CONFIG.bride.panggilan} & ${CONFIG.groom.panggilan}! Semoga pelayaran kalian selalu diberkahi Allah SWT.`;
  const a = $("#btnWa");
  a.href = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  a.hidden = false;
}

/* Muncul sekali saat masuk layar */
function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || reduceMotion()) {
    items.forEach((n) => n.classList.add("is-shown"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-shown");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach((n) => io.observe(n));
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
  if (document.readyState === "complete") loadDeferred();
  else window.addEventListener("load", loadDeferred, { once: true });
  $("#btnBoard").addEventListener("click", openInvitation);
});
