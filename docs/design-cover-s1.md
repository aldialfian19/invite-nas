# Desain Cover & Section 1 — Referensi Tata Letak & Animasi

Dokumen ini menjelaskan secara rinci struktur visual, aset, teks, dan animasi dari dua halaman pembuka undangan: **Cover** (halaman pertama yang terlihat saat undangan dibuka) dan **Section 1** (laut yang hidup, terlihat setelah tombol "Buka Undangan" ditekan). Ini bisa dijadikan referensi bila desain ingin diadopsi di platform lain.

---

## Bagian 1 — Cover (`#cover`)

### 1.1 Gambaran umum

Cover adalah layar penuh (`100svh`) berformat story 9:16, bercita rasa modern-minimalis. Tujuannya: foto kedua mempelai dalam kartu kaca navy sebagai pusat perhatian, dengan aksen tepi yang tipis. Dapat langsung dibagikan sebagai Instagram / WhatsApp Story.

```
┌──────────────────────────────┐
│ ████ pita sabbe atas ████████│  .edge-band.is-top
│ ◆  kolom ketupat kiri/kanan ◆│  .edge-motif.is-l / .is-r
│                              │
│      🌸 sudut kiri atas 🌸   │  .cv-corner.c-tl
│                              │
│  ┌────────────────────────┐  │
│  │       [FOTO MEMPELAI]  │  │  .cover-card > .cc-photo
│  │                        │  │
│  │  The Wedding Of        │  │  .g-pre
│  │  Nunu & Aldi           │  │  .g-names (#nameBride, .amp, #nameGroom)
│  │  19 · 12 · 2026        │  │  .g-date (#coverDate)
│  └────────────────────────┘  │
│                              │
│      [KAPAL PINISI]          │  .cover-mid > .pinisi
│      ——————— cakrawala ————  │
│                              │
│  Kepada Yth. Bapak/Ibu/...  │  .guest-to
│  Tamu Undangan               │  #guestName (.guest-name)
│  ⚓  Buka Undangan           │  #btnBoard (.btn-board)
│                              │
│ ████ pita sabbe bawah ███████│  .edge-band.is-bottom
└──────────────────────────────┘
```

---

### 1.2 Aset yang digunakan

| Kunci CONFIG | File | Keterangan |
|---|---|---|
| `coverBg` | `assets/img/cover-bg-navy.webp` | Latar laut malam, duotone navy gelap |
| `couplePhoto` | `assets/img/foto-mempelai.webp` | Foto mempelai berbusana adat Bugis (dicrop, sedikit ditone) |
| `pinisiSide` | `assets/img/pinisi-side.webp` | Kapal pinisi tampak samping kiri |
| `bloomCascade` | `assets/img/bloom-cascade.webp` | Bouquet bunga cascade — sudut atas |
| `bloomWide` | `assets/img/bloom-wide.webp` | Bouquet melebar — sudut bawah |
| `motifBorder` | `assets/img/motif-border.webp` | Tile motif lipa' sabbe untuk pita tepi |
| `motifKetupat` | `assets/svg/gen/motif-ketupat.svg` | Tile kolom belah ketupat emas (16×48 px) |

> **Cara memuat aset Cover:** `initCover()` mencari semua `<img data-asset="kunci">` di dalam `#cover` dan mengisi `src` dari `CONFIG.assets[kunci]`. Dua aset CSS (pita dan ketupat) didaftarkan sebagai CSS custom property: `--motif-img` dan `--ketupat-img`.

---

### 1.3 Teks & data dari CONFIG

| Elemen | ID/selector | Sumber data |
|---|---|---|
| Nama pengantin wanita | `#nameBride` | `CONFIG.bride.panggilan` |
| Nama pengantin pria | `#nameGroom` | `CONFIG.groom.panggilan` |
| Tanggal ringkas | `#coverDate` | `CONFIG.tanggalCover` (contoh: `"19 · 12 · 2026"`) |
| Nama tamu | `#guestName` | URL `?to=Nama+Tamu` (default: `"Tamu Undangan"`) |

Semua teks diisi dengan `textContent` (bukan `innerHTML`) untuk mencegah XSS.

---

### 1.4 Tata letak CSS — kunci utama

```css
/* Kartu kaca: lebar +20% dari foto untuk mengakomodasi nama panjang */
.cover-card {
  --pw0: min(68vw, 284px, calc(41svh * .8)); /* menentukan TINGGI foto */
  --pw:  calc(var(--pw0) * 1.2);             /* lebar kartu (+20%) */
  width: calc(var(--pw) + 24px);
  margin: calc(env(safe-area-inset-top) + 4.5svh + 8px) auto 0;
  padding: 12px 12px 14px;
  border-radius: 20px;
  background: rgba(20,33,61,.5);
  backdrop-filter: blur(14px);
  box-shadow: inset 0 0 0 1px rgba(226,200,143,.38), 0 22px 44px rgba(5,10,24,.5);
}

/* Foto: tinggi = pw0 × 1.25 (rasio ~24:25) */
.cc-photo {
  width: var(--pw);
  height: calc(var(--pw0) * 1.25);
  border-radius: 12px; overflow: hidden;
}
.cc-photo img { object-fit: cover; object-position: 50% 20%; }

/* Nama mempelai di kartu: Pinyon Script, flex baris; fallback dua baris bila terlalu panjang */
.g-names {
  font-family: "Pinyon Script", cursive;
  font-size: clamp(36px, 11vw, 52px);
  display: flex; align-items: center; gap: .12em;
  white-space: nowrap;
}
.g-names .amp { font-size: .56em; color: var(--gold-soft); }

/* Fallback dua baris: .is-stacked ditambahkan oleh fitCoupleNames() */
.g-names.is-stacked { display: block; }
.g-names.is-stacked #nameGroom { display: block; }

/* Pita motif (tepi atas & bawah) */
.edge-band {
  position: absolute; left: 0; right: 0; height: 16px;
  background: var(--motif-img) repeat-x center / auto 16px;
}

/* Kolom ketupat (kiri & kanan) */
.edge-motif {
  position: absolute; top: 36%; height: 30%; width: 16px; opacity: .55;
  background: var(--ketupat-img) repeat-y center top / 16px 48px;
  mask: linear-gradient(transparent, #000 15%, #000 85%, transparent);
}
```

---

### 1.5 Animasi Cover

#### a. Bunga sudut — ayunan CSS (loop)

```css
/* Sudut atas: berayun dari pangkal atas */
.c-tl img, .c-tr img {
  transform-origin: 0 0;
  animation: sway-hang 7.4s ease-in-out infinite alternate;
}
.c-tr img { animation-duration: 8.2s; animation-delay: -2s; }

/* Sudut bawah: berayun dari pangkal bawah */
.c-bl img, .c-br img {
  transform-origin: 0 100%;
  animation: sway-bloom 6.2s ease-in-out infinite alternate;
}
.c-br img { animation-duration: 7s; animation-delay: -1.6s; }

@keyframes sway-hang  { from { transform: rotate(1.6deg);  } to { transform: rotate(-1.6deg); } }
@keyframes sway-bloom { from { transform: rotate(-1.6deg); } to { transform: rotate(1.6deg);  } }
```

> Animasi dijeda lewat `#cover.is-paused` (kelas ditambah `IntersectionObserver` saat Cover tidak terlihat).

#### b. Kapal pinisi — bobbing & miring

```css
.pinisi {
  transform-origin: 50% 90%;
  animation: pinisi-bob 5.2s ease-in-out infinite alternate;
}
@keyframes pinisi-bob {
  from { transform: translateY(-3px) rotate(-1.6deg); }
  to   { transform: translateY(3px)  rotate(1.4deg);  }
}
```

#### c. Fit nama otomatis (`fitCoupleNames`)

Script menyesuaikan font-size `.g-names` agar nama selalu muat dalam kartu:

```js
function fitCoupleNames(el) {
  el.classList.remove("is-stacked");
  el.style.fontSize = "";
  // Langkah 1: satu baris, kecilkan sampai 34px
  shrink(34);
  if (fits()) return;
  // Langkah 2: dua baris (.is-stacked), kecilkan sampai 26px
  el.classList.add("is-stacked");
  el.style.fontSize = "";
  shrink(26);
}
```

---

## Bagian 2 — Animasi Pembuka (`openInvitation`)

Ketika tombol **"Buka Undangan"** ditekan, serangkaian animasi sinematik berjalan selama ~7,6 detik.

### 2.1 Konstanta waktu

```js
const DIM_MS  = 2200;  // Cover mulai meredup ke gelap
const SWAP_MS = 2800;  // Layar gelap penuh → Cover disembunyikan, Section 1 aktif
const END_MS  = 7600;  // Intro Section 1 hampir selesai → scroll dibuka
```

### 2.2 Urutan kejadian

```
t = 0 ms     Tombol ditekan
             • requestGyro() & tryPlayMusic() (harus dari gesture — iOS)
             • heroShip() membuat salinan .hero-ship di atas tirai
             • #cover.is-opening + #app.is-opening ditambahkan

t = 0–200ms  Kartu foto, nama tamu & tombol, pita tepi, bunga sudut keluar dengan fade/translate
             Latar Cover bergerak perlahan ke horizon (kamera pan)
             Vignette gelap muncul, bar letterbox atas & bawah masuk

t = 2200ms   Tirai (.cin-fade) mulai meredup menjadi gelap penuh

t = 2600ms   .hero-ship (salinan kapal) membesar dari ukuran Cover ke ukuran Section 1
             menggunakan WAAPI (Web Animations API)

t = 2800ms   Gelap penuh → Cover disembunyikan (cover.hidden = true)
             Section 1 aktif di balik tirai, #s1.is-intro ditambahkan
             Tirai mulai tersingkap (.cin-fade.is-on dihapus)
             #app.is-arriving: vignette mereda, bar letterbox ditarik

t = 3900ms   Bar letterbox selesai ditarik (1,9 dtk setelah is-arriving)

t = 3900ms   Handoff kapal: .hero-ship memudar, kapal asli Section 1 muncul
             (1,1 dtk setelah tirai mulai tersingkap)

t = 7600ms   Intro Section 1 selesai; scroll dibuka untuk pengguna
```

### 2.3 Kelas CSS yang dipasang

| Kelas | Dipasang pada | Efek |
|---|---|---|
| `is-opening` | `#cover` | Kartu, tepi, bunga sudut keluar animasi |
| `is-opening` | `#app` | Vignette muncul, bar letterbox masuk |
| `is-arriving` | `#app` | Vignette mereda, bar letterbox ditarik |
| `is-on` | `#cinFade` | Tirai gelap penuh |
| `is-intro` | `#s1` | Semua animasi intro Section 1 berjalan |
| `from-cover` | `#s1` | Nonaktifkan camera crane & kapal datang dari kanan |

### 2.4 Handoff kapal (`heroShip`)

```js
function heroShip() {
  const from = $("#cover .pinisi");       // kapal kecil Cover
  const ship = $("#s1 .s1-ship");         // kapal besar Section 1

  // Ukur posisi kedua kapal sebelum Cover disembunyikan
  const start = from.getBoundingClientRect();
  const rest  = { left: r.left, top: r.top - s1r.top, width: r.width };

  // Buat salinan di atas tirai (z-index: 52 > tirai z-index: 50)
  const el = new Image();
  el.src = from.currentSrc;
  el.className = "hero-ship";
  Object.assign(el.style, { left: rest.left + "px", top: rest.top + "px", width: rest.width + "px" });
  document.body.append(el);

  // Sembunyikan kapal asli Section 1 (.is-handoff = opacity: 0)
  ship.classList.add("is-handoff");

  // Animasikan salinan: dari posisi Cover ke posisi Section 1
  el.animate(
    [{ transform: place(start) }, { transform: "none" }],
    { duration: SWAP_MS - 200, easing: "cubic-bezier(.45,0,.25,1)", fill: "both" }
  );

  return {
    handOff(delay) {
      setTimeout(() => {
        ship.classList.remove("is-handoff"); // kapal asli muncul (fade-in 0.6s)
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600 })
          .finished.then(() => el.remove());
      }, delay);
    },
  };
}
```

---

## Bagian 3 — Section 1: Laut yang Hidup (`#s1`)

### 3.1 Gambaran umum

Section 1 adalah laut hidup berparalaks, dengan gyro (ponsel) atau pointer (desktop) menggerakkan setiap lapisan secara berbeda. Di atasnya terdapat tirai lipa' sabbe yang tersibak, dan teks nama mempelai + tanggal.

```
┌──────────────────────────────┐
│ ⛵ pennant lipa' sabbe ⛵    │  .drape-pennant (SVG inline)
│ 🧵 tirai kiri        kanan 🧵│  .drape-wrap.is-l / .is-r
│                              │
│           [LOGO NA]          │  .s1-logo
│      UNDANGAN PERNIKAHAN     │  .s1-label
│       Nunu    &    Aldi      │  .s1-couple (.s1-bride-name, .s1-amp, .s1-groom-name)
│    Sabtu, 19 Desember 2026   │  .s1-date-pill
│                              │
│           ☀ matahari        │  .s1-sun (.s1-disc + .s1-rays)
│         ~~~~~ ombak ~~~~     │  .wave-back
│        ⛵ KAPAL PINISI ⛵    │  .s1-ship
│       ~~~~~~ ombak ~~~~~~    │  .wave-mid
│      ~~~~~~~~ ombak ~~~~~~~~ │  .wave-front
│                              │
│       ∨ Gulir ke bawah       │  .s1-cue
└──────────────────────────────┘
```

---

### 3.2 Lapisan parallax (`data-depth`)

Tiap `.s1-layer` berisi `data-depth="N"` (px); loop rAF menggeser setiap lapisan sebesar `N × arah`. Nilai positif = lapisan latar (bergerak lebih lambat), negatif = melayang di depan.

| `data-depth` | Konten | Keterangan |
|---|---|---|
| `4` | `.s1-soft` (latar0 blur) + `.s1-dawn` | Latar jauh, bergerak paling sedikit |
| `3` | `.s1-sun` | Matahari |
| `7` | `.s1-clouds` | Awan |
| `6` | `.s1-gulls` | Camar terbang |
| `8` | `wave-back` | Ombak belakang |
| `12` | `.s1-ship` | Kapal pinisi |
| `16` | `wave-mid` | Ombak tengah |
| `22` | `wave-front` | Ombak depan (paling dekat) |
| `-6` | `.s1-drapes` | Tirai lipa' sabbe (melayang di depan) |
| `-4` | `.s1-head` | Logo + nama + tanggal (melayang di depan) |

---

### 3.3 Aset yang digunakan

| Kunci CONFIG | File | Keterangan |
|---|---|---|
| `coverBgSoft` | `assets/img/cover-bg-soft.webp` | Latar0 diblur untuk latar jauh Section 1 |
| `pinisiSide` | `assets/img/pinisi-side.webp` | Kapal utama Section 1 (sama dengan Cover) |
| `monogram` | `assets/img/monogram-NA.webp` | Logo NA emas |
| `sabbeDrape` | `assets/svg/gen/sabbe-drape.svg` | Tirai lipa' sabbe (kanan dicermin CSS) |
| `wave-back/mid/front` | `assets/svg/gen/wave-*.svg` | 3 ombak bertile, dibuat `make-waves.mjs` |

---

### 3.4 Teks & data dari CONFIG

| Elemen | ID | Sumber data |
|---|---|---|
| Nama mempelai wanita | `#s1Bride` | `CONFIG.bride.panggilan` |
| Nama mempelai pria | `#s1Groom` | `CONFIG.groom.panggilan` |
| Tanggal panjang | `#s1DatePill` | `CONFIG.tanggalPanjang` (contoh: `"Sabtu, 19 Desember 2026"`) |

```js
function initS1() {
  const br = document.getElementById("s1Bride");
  const gr = document.getElementById("s1Groom");
  const dp = document.getElementById("s1DatePill");
  if (br) br.textContent = CONFIG.bride.panggilan;
  if (gr) gr.textContent = CONFIG.groom.panggilan;
  if (dp) dp.textContent = CONFIG.tanggalPanjang;
}
```

---

### 3.5 Tata letak CSS — kunci utama

```css
/* Kepala Section 1: flex kolom, konten tinggi (mendekati atas layar) */
.s1-head {
  z-index: 6;
  display: flex; flex-direction: column; align-items: center;
  padding: calc(env(safe-area-inset-top) + 7vw + 4px) 24px 0;
  text-align: center;
}

/* Bayangan lembut navy agar teks emas terbaca di langit */
.s1-head::before {
  content: ""; position: absolute; z-index: -1;
  left: 4%; right: 4%; top: 0; height: 52%;
  background: radial-gradient(ellipse 70% 60% at 50% 40%, rgba(20,33,61,.6), rgba(20,33,61,0));
}

/* Logo */
.s1-logo { height: clamp(44px, 11vw, 56px); width: auto; }

/* Label "UNDANGAN PERNIKAHAN" */
.s1-label {
  margin: 12px 0 0;
  font-family: var(--f-title);
  font-size: clamp(8.5px, 2.3vw, 10.5px);
  letter-spacing: .26em; text-transform: uppercase;
  color: var(--gold);
}

/* Nama mempelai berdampingan */
.s1-couple {
  display: flex; align-items: baseline; gap: .25em;
  margin: 10px 0 0; flex-wrap: wrap;
}
.s1-bride-name, .s1-groom-name {
  font-family: "Pinyon Script", cursive;
  font-size: clamp(44px, 11.5vw, 58px);
  color: var(--cream);
}
.s1-amp {
  font-family: "Pinyon Script", cursive;
  font-size: clamp(22px, 5.5vw, 28px);
  color: var(--gold); align-self: center;
}

/* Pill tanggal kecil */
.s1-date-pill {
  margin: 10px 0 0;
  font-family: var(--f-title);
  font-size: clamp(9px, 2.4vw, 11px);
  letter-spacing: .12em; color: var(--cream);
  background: rgba(20,33,61,.5); backdrop-filter: blur(6px);
  padding: 4px 14px; border-radius: 30px;
  border: 1px solid rgba(226,200,143,.28);
}
```

---

### 3.6 Animasi intro Section 1 (`#s1.is-intro`, sekali pakai)

Kelas `is-intro` ditambahkan saat Section 1 muncul. Setiap elemen anak beranimasi masuk dengan delay bertingkat; setelah intro selesai kelas **tidak dihapus** (mencegah animasi ulang saat scroll balik).

```
Detik    Elemen yang muncul
─────    ──────────────────────────────────────────
0–3,8    Kamera crane (s1-scene): naik dari permukaan laut, mundur & tilt −1,2°
  0,3    Ombak belakang naik
  0,6    Ombak tengah naik
  0,9    Ombak depan naik + kapal berlayar masuk dari kanan (bila tidak dari Cover)
  0,4    Matahari terbit dari cakrawala
  1,4    Sinar matahari berputar (rays-turn)
  2,0    Awan
  2,3    Camar
  2,6    Tirai lipa' sabbe kiri tersibak
  2,7    Tirai lipa' sabbe kanan tersibak
  2,9    Garis emas di tepi atas tirai
  3,0    Pennant (bendera segitiga tengah) turun
  3,2    Bayangan teks (s1-head::before)
  3,3    Logo NA muncul (logo-in: scale dari .82)
  3,7    Label "UNDANGAN PERNIKAHAN" (text-in: naik 16px + fade)
  4,2    Nama mempelai Nunu & Aldi (text-in)
  4,9    Pill tanggal (fade-in)
  5,9    "Gulir ke bawah" (fade-in)
```

```css
/* Kamera crane (hanya bila TIDAK dari Cover; from-cover menonaktifkannya) */
#s1.is-intro .s1-scene {
  animation: cam-crane 3.8s cubic-bezier(.22,.6,.18,1) both;
}
@keyframes cam-crane { from { scale:1.32; translate:0 9%; rotate:-1.2deg; } }

/* Ombak & kapal */
#s1.is-intro .wave       { animation: wave-drift var(--dur) linear infinite,
                                       rise-in 1.7s cubic-bezier(.2,.7,.2,1) var(--in) both; }
#s1.is-intro .wave-back  { --in: .3s; }
#s1.is-intro .wave-mid   { --in: .6s; }
#s1.is-intro .wave-front { --in: .9s; }
#s1.is-intro .s1-ship    { animation: ship-in 2.6s cubic-bezier(.25,.7,.25,1) .9s both; }
@keyframes rise-in { from { translate: 0 55%; } }
@keyframes ship-in { from { translate: 120% 3%; } }

/* Matahari */
#s1.is-intro .s1-sun  { animation: sun-rise 2.8s cubic-bezier(.25,.6,.3,1) .4s both; }
@keyframes sun-rise   { from { translate: 0 130px; opacity: .15; } }

/* Tirai lipa' sabbe */
#s1.is-intro .drape-wrap.is-l { animation: drape-in 1.2s cubic-bezier(.2,.7,.2,1) 2.6s both; --from:-55% -60%; }
#s1.is-intro .drape-wrap.is-r { animation: drape-in 1.2s cubic-bezier(.2,.7,.2,1) 2.7s both; --from: 55% -60%; }
#s1.is-intro .drape-pennant   { animation: pennant-in .8s cubic-bezier(.3,.8,.3,1.2) 3s both; }
@keyframes drape-in   { from { translate: var(--from); } }
@keyframes pennant-in { from { translate: -50% -110%; } }

/* Teks */
#s1.is-intro .s1-logo      { animation: logo-in .95s cubic-bezier(.2,.7,.2,1) 3.3s both; }
#s1.is-intro .s1-label     { animation: text-in .6s ease 3.7s both; }
#s1.is-intro .s1-couple    { animation: text-in .8s ease 4.2s both; }
#s1.is-intro .s1-date-pill { animation: fade-in .7s ease 4.9s both; }
#s1.is-intro .s1-cue       { animation: fade-in .8s ease 5.9s both; }

@keyframes logo-in { from { opacity:0; scale:.82; } }
@keyframes text-in { from { opacity:0; translate:0 16px; } }
@keyframes fade-in { from { opacity:0; } }
```

---

### 3.7 Loop rAF — parallax & gerak kapal

Satu `requestAnimationFrame` loop menggerakkan semua lapisan dan kapal selama Section 1 terlihat.

```js
function startS1() {
  const tick = (now) => {
    if (!S1.visible) { S1.raf = 0; return; }

    // Haluskan arah gyro/pointer (lerp 0.08)
    S1.cur.x += (S1.target.x - S1.cur.x) * 0.08;
    S1.cur.y += (S1.target.y - S1.cur.y) * 0.08;

    // Tambah ayunan otomatis pelan
    const t = (now - t0) / 1000;
    const x = clamp(S1.cur.x + Math.sin(t * 0.57) * 0.25, -1, 1); // ±11 dtk
    const y = clamp(S1.cur.y + Math.sin(t * 0.9)  * 0.35, -1, 1); // ±7 dtk

    // Geser tiap lapisan sesuai data-depth
    for (const { el, depth } of S1.layers) {
      el.style.translate = `${(x * depth).toFixed(2)}px ${(y * depth * 0.6).toFixed(2)}px`;
    }

    // Ayunan kapal: naik-turun ±6px + miring ±6° sesuai kemiringan ponsel
    const bob  = Math.sin((t * 2 * Math.PI) / 5);
    const roll = clamp(Math.sin((t * 2 * Math.PI) / 5 + 0.8) * 2 + S1.cur.x * 4, -6, 6);
    S1.ship.style.transform = `translateY(${(bob * 6).toFixed(2)}px) rotate(${roll.toFixed(2)}deg)`;

    S1.raf = requestAnimationFrame(tick);
  };
  S1.raf = requestAnimationFrame(tick);
}
```

> Loop berhenti otomatis (`S1.raf = 0`) saat `S1.visible = false` (IntersectionObserver). Tidak berjalan sama sekali bila `prefers-reduced-motion: reduce`.

---

## Bagian 4 — Tipografi & Palet Warna

### Font (Google Fonts)

| Nama | Variabel | Dipakai di |
|---|---|---|
| Pinyon Script | `var(--f-script)` | Nama mempelai (Cover & Section 1) |
| Cinzel | `var(--f-title)` | Label, tanggal, tombol |
| Cormorant Garamond | `var(--f-body)` | Nama tamu, keterangan |

### Palet utama

| Nama | Nilai | Dipakai di |
|---|---|---|
| `--navy-900` | `#070D1C` | Latar tergelap |
| `--navy` | `#14213D` | Overlay, tirai, kartu |
| `--gold` | `#C9A96E` | Aksen emas utama |
| `--gold-soft` | `#E2C88F` | "&" di nama, border |
| `--cream` | `#F5EEDC` | Teks nama mempelai, tanggal |

---

## Bagian 5 — Hal yang Perlu Diperhatikan saat Adopsi

1. **Urutan `is-opening` / `is-arriving` / `is-intro`** harus sesuai dengan `DIM_MS`, `SWAP_MS`, `END_MS`. Mengubah satu nilai CSS delay harus diikuti perubahan konstanta JS.
2. **`heroShip()`** mengukur posisi `.pinisi` Cover dan `.s1-ship` Section 1 sebelum Cover disembunyikan. Bila salah satu gambar belum ter-decode, `r.width` bisa 0 dan fungsi mengembalikan `null` (animasi skip).
3. **`prefers-reduced-motion`**: seluruh animasi intro dilewati; tirai langsung tersingkap dalam 320 ms. Handoff kapal juga dilewati.
4. **iOS**: `requestGyro()` dan `tryPlayMusic()` harus dipanggil **langsung** di dalam handler `click` tanpa `await` di depannya — iOS menolak izin gyro/audio yang dipanggil dari callback async.
5. **Ombak** masing-masing tile SVG di-generate ulang oleh `node tools/make-waves.mjs`. Edit generator-nya, bukan file SVG-nya.
6. **Font Amiri** (Bismillah) tidak dipakai lagi di Section 1 sejak redesign ini. Bila ingin dikembalikan, tambahkan kembali elemen `<p id="s1Basmalah">` dan `CONFIG.s1.basmalah`.
