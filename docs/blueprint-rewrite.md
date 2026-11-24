# Blueprint Rewrite — Undangan "Satu Pelayaran" (Nunu & Aldi)

Dokumen ini merangkum undangan versi sekarang (repo `invite-nas`) untuk dua keperluan:

1. **Mengadopsi desain ini ke platform undangan digital yang sudah ada**: mulai dari **§0**
   (file mana yang diambil), lalu **§8** (daftar file & cara pakai di platform).
2. **Membangun ulang** di proyek kode baru: aset, folder, dan teknis tiap scene (§1–§7).

Semua keputusan desain di sini sudah disetujui pemilik selama pengerjaan.

---

## 0. Untuk tim yang mengadopsi desain — mulai di sini

**Semua gambar yang dipakai sudah WebP (atau SVG) dan sudah dioptimasi.** File PNG di repo ini
hanya master resolusi penuh; tidak perlu diambil.

| Folder / file | Status | Isi & kegunaan |
|---|---|---|
| **`export/platform/`** | ✅ **AMBIL — paket utama** | 18 WebP siap unggah (± 2,5 MB): 8 bingkai halaman 1080×1920 transparan, 3 rangkaian bunga pembatas, 5 latar, 2 bingkai potret belah ketupat. Cara pakai: §8.4 |
| **`assets/img/`** | ✅ **AMBIL bila perlu potongan satuan** | 51 WebP (± 1,2 MB) yang dipakai situs: foto mempelai, logo NA, pinisi (samping/serong/depan), ilustrasi mempelai, rumah adat, songkok, latar Cover, dan ± 35 potongan bunga satu per satu. Daftar per bagian: §8.2 |
| **`assets/svg/gen/`** | ✅ **AMBIL** | 10 SVG: kipas (2), ornamen sudut, motif belah ketupat, tirai sabbe, mercusuar, peti, ombak (3). Bila platform tidak menerima SVG, minta versi WebP |
| `index.html`, `style.css`, `script.js` | 👀 **REFERENSI** | situs aslinya: contoh tata letak, animasi, dan perilaku. Data isi (nama, tanggal, lokasi) ada di objek `CONFIG` di awal `script.js` |
| `docs/blueprint-rewrite.md` | 📖 **BACA** | dokumen ini |
| `assets/source/` | 🗄️ **MASTER — tidak perlu diambil** | 18 PNG asli resolusi penuh (± 93 MB). Hanya untuk membuat ulang atau mengubah gambar di `assets/img/` |
| `tools/`, `package.json` | 🗄️ **MASTER — tidak perlu diambil** | script pembuat gambar (`optimize`, `slice`, `export:platform`, generator SVG) dan backend ucapan Google Apps Script |
| `prompt-undangan-pinisi.md`, `CLAUDE.md` | 🗄️ **ARSIP** | spesifikasi awal & catatan teknis pengembang |
| `docs/changelog-2026-11-24.md` | 📖 **BACA** | catatan perubahan terbaru: Cover baru dengan foto mempelai, kapal membesar, daftar aset yang dipakai |

**Melihat desain aslinya:** jalankan server lokal di folder repo (`npx serve .`), buka
`http://localhost:3000/?to=Nama+Tamu` di mode tampilan ponsel, lalu tekan **Buka Undangan**.
Situs ini statis, tanpa proses build.

**Yang tidak bisa diambil sebagai gambar** (animasi, parallax, hitung mundur, form ucapan,
dsb.) harus ditiru dengan fitur platform; daftarnya di §8.3.

---

## 1. Alur halaman

```
Cover (tiket + tombol "Buka Undangan")
  └─ transisi sinematik ± 4,8 dtk → layar gelap → Section 1
Section 1  — Laut yang Hidup (pinisi, ombak parallax, Bismillah, salam + kalimat undangan)
  ↓ scroll biasa (menu mengambang muncul begitu tamu mulai menggulir)
Ayat       — QS Ar-Rum 21                    [bingkai sabbe + kipas]
Mempelai   — Kedua Mempelai                  [potret belah ketupat]
(pemisah)  — pinisi besar "siap berangkat"
Acara      — Acara Resepsi + hitung mundur   [daun berguguran]
Lokasi     — mercusuar kiri-kanan + Buka Peta
Perjalanan — 3 titik singgah + peta mini
Ucapan     — form ucapan & kehadiran         [bingkai sabbe + kipas]
Hadiah     — peti + rekening (tersembunyi bila data kosong)
Penutup    — senja, ucapan terima kasih, salam penutup
```

Zona latar (berganti seperti panel komik, lihat §5.5):

| Zona | Latar | Section |
|---|---|---|
| P1 | navy polos bertekstur (CSS) | Ayat |
| A | `latar-pesisir` → duotone navy abu-abu | Mempelai |
| P2 | gradien laut fajar (CSS) | pemisah kapal · Acara |
| B | `latardermaga` → duotone navy abu-abu | Lokasi |
| P3 | navy polos bertekstur (CSS) | Perjalanan · Ucapan · Hadiah |
| C | `latar-sunset` (warna asli) | Penutup |

---

## 2. Aset yang perlu diberikan

> **`assets/source/` vs `assets/img/`**
> - `assets/source/` = **master**: file asli yang pemilik unduh & bagikan (PNG besar, 18 file,
>   ± 93 MB; semuanya dipakai sebagai bahan). Tidak di-deploy.
> - `assets/img/` = **hasil** `npm run optimize` dari `assets/source/`: 51 WebP kecil (± 1,2 MB),
>   **semuanya dipakai halaman** (§8.2). Masuk git, jadi bisa langsung dipakai.
> - `assets/source/cut/` (potongan sementara dari lembar bunga) dibuat ulang oleh
>   `npm run slice` dan tidak masuk git.
>
> Untuk proyek baru: salin `assets/img/` + `assets/svg/gen/` supaya langsung jalan. Bawa juga
> `assets/source/` bila ingin bisa mengubah ukuran/warna gambar (`npm install` lalu
> `npm run assets`).

### 2.1 Aturan umum aset

- **Format:** WebP (disarankan) atau PNG. Objek harus transparan; latar penuh boleh tanpa alpha.
  Untuk WebP master pakai **kualitas 90–95 atau lossless**, jangan yang sudah dikompres ~75–80,
  karena script mengompres sekali lagi untuk web (kualitas turun dua kali). Sebagai gambaran,
  18 PNG sumber sekarang = 93 MB, sebagai WebP q92 = 20 MB, lossless = 65 MB. Script (`sharp`)
  membaca WebP; cukup ganti nama file di `tools/optimize.mjs`.
- **Resolusi:** ± 2× ukuran tampil sudah cukup. Objek 1600–2000 px sisi panjang, latar
  1080×1920 tegak.
- **Satu objek per file.** Di versi lama, bunga datang sebagai lembar berisi banyak elemen dan
  harus dipotong dengan `tools/slice.mjs`. Alpha lembar itu juga "berisik" sehingga perlu
  dibersihkan. Kalau tiap bunga/tangkai sudah jadi file sendiri, langkah ini hilang.
- **Tanpa watermark.** `kipas1.png` (depositphotos) dan `kipas2.png` (ikon stok) tidak bisa
  dipakai karena watermark-nya ikut tampil dan biasanya tidak berlisensi.
- **Gaya:** flat/ilustrasi atau cat air biru-emas, cocok dengan palet navy `#14213D`,
  emas `#C9A96E`, krem `#F5EEDC`.
- **Nama file:** huruf kecil, tanpa spasi, pakai tanda hubung (`bunga-mawar-biru.webp`).

### 2.2 Daftar aset dari pemilik → `assets/source/`

**Wajib** (semua sudah ada di repo lama, tinggal disalin):

| File | Ukuran minimal | Dipakai di | Catatan |
|---|---|---|---|
| `latar0.png` | 1080×1920 tegak | Cover (duotone navy), Section 1 (blur) | |
| `latar-pesisir.png` | 900×1600 tegak | zona Mempelai | dijadikan abu-abu navy; ada balok hitam di bawah rumah yang dulu ditambal |
| `latardermaga.png` | 900×1600 tegak | zona Lokasi | dijadikan abu-abu navy; **spanduk Lontara perlu dicek orang yang bisa membaca Lontara** |
| `latar-sunset.png` | sumber 3:2 | Penutup | dipotong tegak di tengah (matahari + pantulannya) |
| `kapal-kiri.png` | ≥ 1400 lebar | Cover, Section 1, peta mini, Penutup, potret pria | pinisi tampak samping |
| `kapal-serong.png` | ≥ 1400 lebar | pemisah sebelum Acara | pinisi serong "siap berangkat" |
| `kapal-depan.png` | ≥ 1000 lebar | Penutup | pinisi tampak depan, jadi siluet di pantulan matahari |
| `rumah-adat1.png` | ≥ 1600 lebar | latar potret kedua mempelai | versi pria dicerminkan menghadap kanan |
| `mempelai_wanita.png`, `mempelai_pria.png` | tinggi ≥ 2000 | potret Mempelai | ilustrasi seluruh badan; ditampilkan sebatas pinggang |
| `NA-emas.png` | ≥ 600 tinggi | logo Cover, Section 1, Ayat, Penutup, favicon | |
| `motif-border.png` | tile mendatar, tinggi ≥ 48 | pita sabbe Cover & tiket | harus bisa diulang tanpa sambungan |
| `songkok-recca.png` | ≥ 600 lebar | aksen potret pria | |

**Flora** — sebaiknya **file per objek** di `assets/source/flora/`. Saat ini dipakai ±40 potongan:

| Kelompok | Asal lembar lama | Jumlah dipakai | Peran |
|---|---|---|---|
| Kelapa | `kumpulan-pohon-kelapa.png` | 2 | siluet Penutup |
| Buket cat air biru-emas | `bunga-biru-emas.png` | 3 | sudut besar (Cover, Mempelai, Hadiah, pembatas) |
| Bunga flat biru kecil | `bunga-biru-kecil.png` | 18 | buket lebar, buket sudut, bunga tunggal, tangkai beri, daun |
| Tangkai biru flat | `tangkai-biru.png` | 11 | pakis, tulip, ranting, bunga bintang, daun |
| Daun hijau | `daun-hijau.png` | 5 | daun merambat, ranting, daun panjang (dibuat redup) |

Kalau ingin aset baru, berikan minimal per kelompok: **2 buket lebar mendatar**, **3 buket sudut**,
**4 bunga tunggal kecil**, **4 tangkai tegak ramping**, **3 daun kecil** (dipakai juga untuk daun
yang berguguran di Acara).

**Opsional** (undangan tetap tampil lengkap tanpa ini):

| File | Folder | Catatan |
|---|---|---|
| `backsound.mp3` | `assets/audio/` | MP3 96–128 kbps, 1–3 menit, ≤ 2 MB; tombol musik baru muncul kalau file ada |
| Foto mempelai (wanita, pria) | `assets/photos/` | JPG tegak ≥ 1200 px; mengisi bingkai belah ketupat menggantikan ilustrasi |
| Foto Perjalanan | `assets/photos/perjalanan/` | maks. 3 per titik (Pertemuan, Lamaran, Pernikahan), JPG ≥ 1200 px sisi panjang |
| Video Perjalanan | — | cukup **link YouTube** per titik |
| Kipas tanpa watermark | `assets/source/` | kalau ada; sekarang memakai kipas SVG buatan Claude |
| `og-image.jpg` | `assets/` | 1200×630 untuk pratinjau WhatsApp (bisa dibuatkan) |

**Tidak perlu lagi** (sudah dihapus dari `assets/source/`, masih ada di riwayat git):
`frame0.png`, `latar-frame0.png` (gerbang), `rumah-adat2.png`, `icon-mempelai-NA.png`, `referensi-*.png`, serta `kipas1.png`/`kipas2.png` (watermark).

### 2.3 Dibuat Claude (tidak perlu disiapkan) → `assets/svg/gen/`

| File | Pembuat | Dipakai di |
|---|---|---|
| `wave-back/mid/front.svg` | `tools/make-waves.mjs` | ombak Section 1, pemisah kapal |
| `sabbe-drape.svg` | `tools/make-sabbe.mjs` | tirai lipa' sabbe Section 1 |
| `kipas-merak.svg`, `kipas-emas.svg` | `tools/make-kipas.mjs` | potret wanita, Ayat, Ucapan |
| `corner-ornament.svg` | tulis tangan | sudut bingkai Ayat & Ucapan |
| `motif-ketupat.svg` | tulis tangan | kolom belah ketupat di sisi Cover |
| `lighthouse.svg`, `chest-open.svg` | tulis tangan | Lokasi, Hadiah |

Ikon menu & tombol berupa sprite SVG di dalam `index.html` (bukan file terpisah).

Edit **generatornya**, jangan file SVG hasilnya.

### 2.4 Data dari pemilik (masuk ke `CONFIG` di `script.js`)

| Data | Status |
|---|---|
| Nama panggilan & lengkap, keterangan anak ke-, orang tua (kedua mempelai) | ✅ ada |
| Instagram mempelai | opsional |
| Hari/tanggal, jam resepsi (11.00 WITA – Selesai) | ✅ ada |
| Gedung SCC / Saodanrae Convention Center, Jl. Jenderal Ahmad Yani, Palopo | ✅ ada |
| Link Google Maps | ⏳ belum (sekarang pakai pencarian nama + alamat) |
| Deskripsi 1 kalimat × 3 titik Perjalanan | ⏳ masih contoh |
| Rekening / alamat kado | ⏳ belum (section Hadiah disembunyikan) |
| URL Google Apps Script untuk ucapan, atau nomor WhatsApp | ⏳ belum (tombol kirim nonaktif) |
| Terjemahan QS Ar-Rum 21 (cocokkan dengan Kemenag) | ⏳ perlu dicek |

---

## 3. Struktur folder proyek baru

```
/
├── index.html · style.css · script.js     ← statis, vanilla, tanpa library
├── package.json                            ← hanya devDependency: sharp
├── tools/
│   ├── optimize.mjs        ← sumber → WebP (lihat §4)
│   ├── slice.mjs           ← hanya bila aset datang sebagai lembar
│   ├── make-waves.mjs · make-sabbe.mjs · make-kipas.mjs
│   ├── export-platform.mjs     ← paket gambar untuk platform lain (§8.4)
│   └── ucapan-apps-script.gs   ← backend ucapan (Google Sheet)
├── export/platform/       ← hasil export:platform (di-commit)
└── assets/
    ├── source/            ← file asli besar (TIDAK di-deploy)
    │   └── flora/         ← satu bunga/tangkai per file
    ├── img/               ← hasil WebP (dibuat ulang oleh optimize; di-commit)
    ├── svg/gen/           ← SVG buatan Claude
    ├── photos/            ← foto asli (opsional)
    ├── audio/backsound.mp3
    └── og-image.jpg
```

Deploy hanya: `index.html`, `style.css`, `script.js`, `assets/img`, `assets/svg/gen`,
`assets/photos`, `assets/audio`, `og-image.jpg`.

---

## 4. Pipeline aset

`npm run optimize` membaca daftar job di `tools/optimize.mjs`. Per job: (opsional) trim tepi
transparan → resize → WebP kualitas 78–82, alpha dipertahankan → cetak ukuran & peringatan bila
melebihi batas KB.

Opsi job yang dipakai:

| Opsi | Untuk |
|---|---|
| `width/height` (+ cover-crop) | latar tegak 900×1600 |
| `duotone {lo, hi, contrast}` | latar0 → navy (Cover); pesisir & dermaga → abu-abu navy |
| `blur` | latar0 lembut untuk Section 1 |
| `tone`, `modulate` | meredam hijau daun, menghangatkan |
| `cleanAlpha` | membersihkan alpha berisik hasil potongan lembar |
| `trim: false` | **wajib untuk potongan flora** (`trim()` sharp salah menebak latar dari piksel kiri-atas) |

Ukuran target saat ini: latar ≤ 110 KB (sunset 35 KB), bunga 2–20 KB, mempelai ≤ 80 KB,
pinisi ≤ 100 KB. **Anggaran:** muatan awal < 500 KB, total tanpa foto < 1,5 MB.

---

## 5. Teknis per scene

### 5.0 Sistem global

- **Satu objek `CONFIG`** di atas `script.js` berisi semua data + semua path aset
  (`CONFIG.assets`). Kode lain hanya membaca path dari sana.
- **Pemuatan:** `<img data-asset>` = aset Cover (langsung; hanya ini yang di-preload).
  `<img data-defer>` = dimuat setelah event `load` oleh `loadDeferred()`. Semua `<img>` di bawah
  Cover punya `loading="lazy" decoding="async"` + width/height eksplisit.
- **Teks dari data:** `data-text="bride.nama"` diisi via `textContent`. Nama tamu dari
  `?to=Nama+Tamu`, **selalu `textContent`, tidak pernah `innerHTML`** (anti-XSS).
- **Animasi:** hanya `transform`/`opacity` (pakai properti terpisah `translate`, `rotate`,
  `scale` supaya tidak saling menimpa). Semua gerak berulang dijeda saat tak terlihat
  (IntersectionObserver) dan dimatikan untuk `prefers-reduced-motion`.
- **Lebar:** mobile-first 360–430 px; desktop: kolom maks 480 px di tengah, sisi navy.
  `#app { overflow: clip }` — **jangan `overflow: hidden`** karena itu mematikan `position: sticky`.

### 5.1 Cover

- **Modern & minimalis, layak dijadikan story (9:16):** `cover-bg-navy` (latar0 duotone) di
  bawah selaput navy tenang → **kartu kaca** (navy transparan + blur, garis emas tipis) berisi
  foto kedua mempelai (24:25, kartu 20% lebih lebar dari jendela 4:5 agar muat nama panjang) + "THE WEDDING OF", nama, tanggal → pinisi kecil di garis cakrawala →
  nama tamu sebagai teks → tombol **Buka Undangan**.
- **Aksen hanya di tepi:** pita sabbe (`motif-border`) di atas & bawah, kolom belah ketupat
  (`motif-ketupat.svg`) di kiri-kanan, buket cat air kecil di empat sudut yang bergoyang pelan.
  Tanpa bingkai ornamen dan tanpa kelapa (keputusan pemilik).
- **Nama panjang:** `fitCoupleNames()` (script.js) mengecilkan font nama sampai 34px agar muat satu
  baris; bila masih tak muat, nama dipecah dua baris ("Nama &" / "Nama", kelas `.is-stacked`) dan
  dikecilkan sampai 26px. Kartu hanya melebar (tinggi foto tetap) sehingga jarak ke kapal dan tombol
  tidak berubah.
- **Foto:** `foto-mempelai.jpg` (foto studio) dipotong ke pasangan dan di-tone tipis navy-emas
  oleh `optimize.mjs` (opsi `crop` + `tone`). Dipilih **di dalam bingkai/kartu, bukan dipotong
  transparan**: latar studio ramai (payung emas, tirai hijau), kain organza tipis, dan hiasan
  rambut akan terlihat kasar bila dipotong; jendela kartu juga tetap rapi bila foto diganti.
- **Nama tamu panjang:** `fitGuestName()` mengecilkan font 24→15 px sampai muat 2 baris.
- **Hemat baterai:** `#cover.is-paused` (IntersectionObserver) menghentikan semua animasi.

### 5.2 Transisi "Buka Undangan" (sinematik)

1. **Di dalam klik, sebelum `await` apa pun:** minta izin gyro (`DeviceOrientationEvent.requestPermission`)
   dan putar musik. iOS menolak keduanya bila dipanggil setelah jeda.
2. `#cover.is-opening`: kartu foto, nama tamu, aksen tepi & bunga sudut keluar, kamera
   mendorong + miring. `#app.is-opening`: bar letterbox + vinyet.
   **Kapal membesar:** `heroShip()` menyalin pinisi Cover ke elemen `.hero-ship` (fixed, di atas
   tirai gelap) dan membesarkannya (Web Animations, ± 2,6 dtk) tepat ke posisi & ukuran pinisi
   Section 1 yang diukur saat itu.
3. `DIM_MS = 2200`: tirai `#cinFade` meredup ke gelap.
4. `SWAP_MS = 2800`: di balik gelap, Cover disembunyikan, Section 1 dipasang, loop rAF mulai.
5. Tirai terangkat sementara `#s1.is-intro` memainkan intro; `#app.is-arriving` menarik bar.
   Karena datang dari Cover (`#s1.from-cover`), kamera tidak crane dan kapal tidak masuk dari
   kanan; kapal asli sudah berada tepat di bawah salinan. 1,1 dtk kemudian salinan memudar dan
   kapal asli tampak (cross-fade 0,6 dtk).
6. `END_MS = 7600`: scroll dibuka. Menu mengambang **baru muncul saat tamu menggulir ≥ 24 px**.

Angka `DIM_MS/SWAP_MS/END_MS` harus sama dengan durasi CSS.

### 5.3 Section 1 — Laut yang Hidup

- **Lapisan** (belakang → depan, masing-masing `.s1-layer[data-depth]`): langit fajar CSS →
  latar0 blur + gradien fajar (`mix-blend-mode: color`) → matahari CSS dengan sinar berputar →
  awan → camar → ombak belakang → pinisi → ombak tengah → ombak depan (33% tinggi layar) →
  tirai sabbe dari sudut atas → logo + Bismillah → salam + kalimat undangan → "Gulir ke bawah".
- **Parallax:** SATU loop `requestAnimationFrame` (`startS1`) menggeser tiap lapisan sejauh
  `data-depth` px mengikuti gyro (pointer di desktop) + ayunan otomatis, dan mengayun pinisi.
  Berhenti saat Section 1 keluar layar.
- **Aturan penting:** animasi intro dipasang di **elemen anak**, bukan di `.s1-layer`, karena
  loop rAF menulis `translate` di pembungkus dan animasi CSS akan menimpanya.
- **Ombak** adalah tile SVG yang diulang mendatar dan menjulur 24 px di bawah tepi supaya
  parallax tak pernah membuka celah.
- **Bismillah** memakai subset font Amiri (`&text=` di URL Google Fonts). Kalau teksnya
  berubah, parameter itu harus dibuat ulang.

### 5.4 Sistem bingkai bunga & pembatas (semua section setelah Section 1)

- **Tabel resep di JS, bukan HTML:**
  - `FLORA[sectionId]` = daftar `[aset, posisi, lebar, x, y, kelas]`. Posisi: `tl tr bl br`
    (sudut), `lp rp` (sisi, y dalam %), `tc bc` (tengah). `x` negatif = terpotong di tepi.
  - `GARLANDS` = 3 variasi rangkaian bunga melintang di garis batas; `GARLAND_AT` = section
    yang mendapat pembatas. Inilah **pembatas antar-section**.
  - `FL_SIZE` = ukuran piksel tiap potongan (untuk width/height).
- **Animasi bunga:** saat masuk layar, bunga "mekar" (`scale` 0,35→1 dari pangkalnya), lalu
  kelas `.sway` bergoyang ±2,5°. Rangkaian pembatas mekar dari tengah ke tepi.
- **Mencerminkan bunga:** pakai `transform: scaleX(-1)` (kelas `.flip`), **bukan** properti
  `scale`, karena `scale` dipakai untuk animasi mekar.
- **Bingkai sabbe** (hanya Ayat & Ucapan, `.frame[data-boxed]`): pita kotak-kotak di 4 sisi
  (gradien CSS biru-putih-emas) + `corner-ornament.svg` di 4 sudut.
- **Teks:** judul dipecah per huruf (`splitLetters()`, dibungkus per kata, `aria-label`
  menjaga keterbacaan) lalu jatuh-berputar satu per satu. Teks lain naik 40 px saat masuk
  layar, berurutan `--d`.

### 5.5 Latar zona (bersambung seperti panel komik)

Tiap `.zone` punya `.zone-bg` **sticky**, tinggi 124svh, 24svh teratas memudar (mask), menempel di
`top: -24svh`. Zona lama tetap menempel 24svh setelah zonanya lewat, jadi tepi pudar zona baru
naik di atasnya. Begitu menempel, bagian pudar sudah di luar layar. Zona **tidak** tumpang
tindih (kalau tumpang tindih, bingkai section ikut bertabrakan).

### 5.6 Ayat — QS Ar-Rum 21

Bingkai sabbe, logo kecil, ayat italic, "QS. Ar-Rum: 21", sepasang kipas berkibas di bawah.

### 5.7 Kedua Mempelai

- **Potret belah ketupat berlapis:** emas → pita sabbe → garis emas → gambar, semuanya
  `clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%)` dengan inset bertingkat, kancing emas
  di 4 ujung.
- **Isi:** `rumah-adat1` di belakang (dicerminkan untuk pria), ilustrasi sebatas pinggang. Foto asli
  (`CONFIG.*.foto`) menggantikan ilustrasi.
- **Aksen:** wanita = 2 kipas yang terbuka (`scale` 0,12→1 pada sumbu X) lalu berkibas; pria =
  songkok recca + pinisi terayun. **Tanpa bunga di potret**, karena pemilik merasa terkesan duka.
- Setelah potret: panggilan (huruf demi huruf), nama lengkap, keterangan, orang tua, Instagram.

### 5.8 Pemisah kapal + Acara Resepsi

- **Pemisah `.voyage`:** gradien laut fajar, matahari, `kapal-serong` besar terayun di atas
  ombak depan.
- **Acara:** judul "Acara Resepsi" (akad tidak dicantumkan). Tanggal tegak: Sabtu / **19** /
  DESEMBER / 2026. "Pukul 11.00 WITA – Selesai" dalam Cinzel.
- **Hitung mundur** ke `2026-12-19T11:00+08:00`; `setInterval` hanya jalan saat section
  terlihat; lewat waktu → "Kapal telah berlayar".
- **Simpan ke Kalender:** file `.ics` dibuat dari Blob, zona waktu dari string countdown.
- **Daun berguguran:** tabel `FALLING` (10 daun), CSS `translate` berayun + `rotate`, jeda
  negatif supaya sejak awal sudah ada daun di tengah layar.

### 5.9 Lokasi

Latar dermaga abu-abu, dua mercusuar besar di kiri-kanan (terpotong di tepi), nama gedung,
alamat, "Sabtu, 19 Desember 2026 · mulai 11.00 WITA", tombol **Buka Peta**
(`mapsUrl`, atau pencarian Google Maps `?api=1&query=` bila kosong). Tanpa iframe peta.

### 5.10 Perjalanan Mempelai

- **Tiap titik** (Pertemuan, Lamaran, Pernikahan): judul, tanggal, 1 kalimat, ≤ 3 foto
  (ketuk → lightbox: geser, panah, Esc), video.
- **Video ringan:** hanya gambar sampul `i.ytimg.com/vi/ID/hqdefault.jpg`; iframe
  `youtube-nocookie.com/embed/ID?autoplay=1` baru dipasang saat diketuk, dan musik latar dijeda.
  ID diambil dari berbagai bentuk link (`youtu.be`, `watch?v=`, `shorts/`).
- **Peta mini** (sisi kiri, sticky): jalur SVG putus-putus berkelok, 3 bendera, pinisi kecil.
  `initTripMap()` menginterpolasi per ruas supaya kapal tepat di bendera ke-*i* saat titik ke-*i*
  berada di tengah layar. Hanya dihitung saat scroll ketika section terlihat (bukan loop).
  Bendera yang sudah terlewati menyala emas.

### 5.11 Berikan Ucapan

- **Form:** nama (terisi dari `?to=`), kehadiran (Hadir / Tidak Hadir / Masih Ragu), ucapan.
- **Backend tanpa server:** Google Apps Script (`tools/ucapan-apps-script.gs`, langkah
  pasang ada di dalamnya) menyimpan ke Google Sheet.
  - POST memakai body JSON dengan content-type text/plain, supaya tidak ada preflight CORS.
  - GET mengambil daftar ucapan, hanya ketika section hampir terlihat.
  - Script menetralkan karakter formula `= + - @` di awal teks.
- **Tanpa endpoint:** ucapan dikirim lewat WhatsApp. **Tanpa keduanya:** tombol nonaktif +
  catatan.

### 5.12 Hadiah

Peti terbuka + "Buka Peti" → daftar rekening & alamat kado, tombol **Salin** (Clipboard API +
toast). Section dan item menunya disembunyikan bila data kosong.

### 5.13 Penutup

Latar senja berwarna dengan selaput navy pekat di tengah supaya teks emas terbaca, siluet
kelapa, logo, ucapan terima kasih, salam penutup, dan footer keluarga. Tidak ada peribahasa
atau nama mempelai (keputusan pemilik). Pinisi **tampak depan** (`kapal-depan`) dibuat siluet
gelap dan diletakkan di tengah pantulan matahari, sehingga terlihat berlayar menuju matahari.
Jangan pakai kapal tampak samping di sini.

### 5.14 Menu mengambang & musik

- **Menu:** pil di bawah tengah: Pembuka · Mempelai · Acara · Lokasi · Perjalanan · Ucapan · Hadiah.
  - Item aktif mengikuti section di garis tengah layar (IntersectionObserver `rootMargin -50%`).
  - Ketuk → scroll halus.
  - Item untuk section tersembunyi ikut hilang.
- **Tombol musik** di atas menu; hanya muncul kalau `backsound.mp3` benar-benar bisa diputar.

---

## 6. Jebakan yang sudah pernah terjadi

| Gejala | Penyebab | Solusi |
|---|---|---|
| Latar sticky ikut ter-scroll | `overflow: hidden` di pembungkus | `overflow: clip` |
| Bunga yang dicerminkan melompat | `scale` dipakai untuk mekar sekaligus cermin | cermin pakai `transform`, poros tengah |
| Potongan bunga kosong / terpotong salah | `sharp.trim()` menebak latar | `trim: false` + `cleanAlpha` |
| Gyro/musik tidak jalan di iPhone | dipanggil setelah `await` | panggil langsung di handler klik |
| Animasi intro Section 1 hilang | animasi CSS di elemen yang juga digeser rAF | animasi di elemen anak |
| Teks tak terbaca di latar ramai | latar berwarna penuh | latar duotone + selaput navy, tanpa kotak |
| Ruang kosong besar antar-section | zona tumpang tindih + padding ganda | zona bersambung tanpa tumpang tindih |
| Watermark ikut tampil | aset pratinjau stok | minta versi berlisensi / buat SVG sendiri |

---

## 7. Saran untuk proyek baru

- **Tetap statis & vanilla** (tanpa framework) kecuali ada kebutuhan baru. Ukuran dan
  kecepatannya sudah sesuai anggaran, dan bisa di-hosting gratis (GitHub Pages / Netlify / Vercel).
- **Kirim flora sebagai file per objek** sejak awal, supaya `slice.mjs` tidak diperlukan.
- **Isi dulu data yang masih kosong** (§2.4), terutama link Maps, endpoint ucapan, dan rekening,
  agar semua section langsung tampil lengkap.
- **Bawa juga** `prompt-undangan-pinisi.md` (spesifikasi lengkap) dan `CLAUDE.md` ke proyek
  baru; dokumen ini merangkum keduanya plus semua revisi pemilik.

---

## 8. Adopsi ke platform undangan digital yang sudah ada

**Ya, cukup berikan WebP.** Platform hanya butuh gambar jadi. File PNG di `assets/source/`
adalah master untuk membuat ulang/mengubah gambar; simpan sebagai arsip, tidak perlu diunggah.

### 8.1 Paket yang diserahkan

| Isi | Dari folder | Jumlah | Ukuran |
|---|---|---|---|
| Gambar WebP siap pakai | `assets/img/` | 51 file (45 transparan + 5 latar + foto mempelai) | ± 1,2 MB |
| Gambar vektor | `assets/svg/gen/` | 10 file | ± 55 KB |
| Musik (bila ada) | `assets/audio/backsound.mp3` | 1 | – |

Kedua folder hanya berisi file yang dipakai desain (file tak terpakai sudah dibersihkan).

**Bila platform tidak menerima SVG**, 10 file SVG perlu dikonversi ke WebP transparan dulu
(kipas, ornamen sudut, motif belah ketupat, tirai sabbe, mercusuar, peti, 3 ombak). Ini bisa dibuatkan.

### 8.2 Daftar file per bagian

Ukuran dalam piksel. Semua yang bertanda **T** transparan (dipakai sebagai lapisan di atas latar).

| Bagian | File | Ukuran | Catatan |
|---|---|---|---|
| **Cover** | `cover-bg-navy.webp` | 900×1600 | latar (latar0 duotone navy) |
| | `foto-mempelai.webp` | 864×900 | foto kedua mempelai (24:25) di kartu kaca |
| | `motif-border.webp` **T** | 1642×48 | pita sabbe di tepi atas & bawah |
| | `motif-ketupat.svg` | 16×48 | kolom belah ketupat di kiri-kanan (diulang ke bawah) |
| | `bloom-cascade`, `bloom-wide` **T** | ±400×450 | buket kecil di empat sudut |
| | `pinisi-side.webp` **T** | 680×480 | pinisi kecil di cakrawala (membesar jadi kapal Section 1 saat dibuka) |
| | `monogram-na-gold.webp` **T** | 144×240 | logo NA (Section 1, Ayat, Penutup); juga favicon |
| **Section 1** | `cover-bg-soft.webp` | 720×1280 | latar0 diburamkan (lapisan jauh) |
| | `wave-back/mid/front.svg` | 1440×240 | ombak, diulang mendatar |
| | `sabbe-drape.svg` | 200×230 | tirai sudut kiri (kanan = dicerminkan) |
| | `pinisi-side.webp`, `monogram-na-gold.webp` **T** | | dipakai ulang |
| **Ayat** | `corner-ornament.svg` | 140×140 | 4 sudut (dicerminkan) |
| | `kipas-emas.svg` | 224×130 | sepasang kipas di bawah |
| **Mempelai** | `bg-pesisir.webp` | 900×1600 | latar duotone navy |
| | `house-1.webp` **T** | 800×635 | rumah adat; pria = dicerminkan |
| | `bride-illust.webp`, `groom-illust.webp` **T** | 329×1100, 344×1100 | ilustrasi seluruh badan, ditampilkan sebatas pinggang |
| | `kipas-merak.svg` | 224×130 | aksen potret wanita (2×) |
| | `songkok-recca.webp` **T** | 300×225 | aksen potret pria |
| **Pemisah kapal** | `pinisi-angle.webp` **T** | 900×821 | pinisi serong "siap berangkat" |
| **Acara** | `fb-leaf-a/b/c`, `tk-leaf-a/b` **T** | ±100–200 | daun kecil yang berguguran |
| **Lokasi** | `bg-dermaga.webp` | 900×1600 | latar duotone navy |
| | `lighthouse.svg` | 120×260 | mercusuar kiri (kanan = dicerminkan) |
| **Hadiah** | `chest-open.svg` | 160×136 | peti terbuka |
| **Penutup** | `bg-sunset.webp` | 900×1600 | latar senja berwarna |
| | `pinisi-front.webp` **T** | 240×376 | siluet di pantulan matahari |
| **Bunga & pembatas** (semua section setelah Section 1) | `fb-*`, `tk-*`, `leaf-*`, `bloom-*`, `sprig-*`, `palm-*` **T** | 80–420 lebar | ± 35 potongan; susunan per section ada di tabel `FLORA` & `GARLANDS` di `script.js` |

### 8.3 Yang dibuat dengan kode, bukan gambar

Bagian ini dibuat dengan kode. Sebagian sudah diekspor menjadi gambar di `export/platform/`
(§8.4); sisanya harus ditiru dengan fitur platform:

| Elemen | Cara dibuat sekarang | Pilihan di platform |
|---|---|---|
| Langit fajar, matahari & sinar Section 1 | gradien CSS + animasi | belum diekspor; bisa dibuatkan satu latar WebP bila perlu |
| Latar polos bertekstur (Ayat, Perjalanan, Ucapan, Hadiah) & gradien laut (Acara) | gradien CSS + noise SVG | ✅ sudah: `latar-polos.webp`, `latar-laut.webp` |
| Pita kotak-kotak lipa' sabbe di bingkai Ayat & Ucapan | gradien CSS | ✅ sudah, di dalam `bingkai-ayat/ucapan.webp` |
| Bingkai belah ketupat potret mempelai | `clip-path` + gradien CSS | ✅ sudah: `bingkai-potret-wanita/pria.webp` (jendela foto transparan) |
| Susunan bunga di tiap section & rangkaian pembatas | dirangkai kode dari ± 35 potongan | ✅ sudah: `bingkai-<section>.webp`, `pembatas-1..3.webp` |
| Garis emas + belah ketupat di bawah judul | CSS | ekspor kecil WebP, atau garis bawaan platform |
| Parallax ombak & kapal mengikuti gyro, transisi sinematik Cover | JavaScript | pakai animasi bawaan platform (fade/slide/zoom) |
| Animasi mekar, bunga bergoyang, kipas berkibas, daun gugur, judul per huruf | CSS | pakai animasi bawaan platform; daun gugur bisa diganti efek partikel/GIF platform |
| Peta mini Perjalanan, hitung mundur, .ics, form ucapan, salin rekening | JavaScript | pakai fitur platform (biasanya sudah ada: countdown, RSVP/ucapan, amplop digital, galeri, story) |
| Font: Pinyon Script, Cinzel, Cormorant Garamond | Google Fonts | pilih font yang sama bila platform mengizinkan font kustom |

### 8.4 Paket ekspor untuk platform (`npm run export:platform`)

Platform biasanya menerima **satu gambar bingkai per halaman**, bukan puluhan potongan bunga.
`tools/export-platform.mjs` menyusun gambar-gambar ini dari resep yang sama dengan situs
(`FLORA`, `GARLANDS`, `FL_SIZE`, `CONFIG.assets` di `script.js`), jadi hasilnya identik dan bisa
dibuat ulang kapan saja setelah desain diubah. Hasil ada di **`export/platform/`** (18 file,
± 2,5 MB; masuk git). Setelah mengubah resep bunga, jalankan ulang `npm run export:platform`
dan commit hasilnya.

| File | Ukuran | Isi & cara pakai di platform |
|---|---|---|
| `bingkai-ayat.webp` | 1080×1920 T | pita sabbe 4 sisi + ornamen sudut + bunga + sepasang kipas → frame halaman Ayat |
| `bingkai-mempelai.webp` | 1080×1920 T | gugus bunga kiri-kanan → frame halaman Mempelai |
| `bingkai-acara.webp` | 1080×1920 T | gugus bunga → frame Acara (daun berguguran = efek animasi platform) |
| `bingkai-lokasi.webp` | 1080×1920 T | daun + dua mercusuar besar di kiri-kanan bawah → frame Lokasi |
| `bingkai-perjalanan.webp` | 1080×1920 T | bunga di kanan & sudut (sisi kiri dikosongkan) → frame Perjalanan/Love Story |
| `bingkai-ucapan.webp` | 1080×1920 T | pita sabbe + ornamen sudut + sepasang kipas → frame Ucapan/RSVP |
| `bingkai-hadiah.webp` | 1080×1920 T | gugus bunga → frame Amplop Digital/Hadiah |
| `bingkai-penutup.webp` | 1080×1920 T | siluet kelapa + bunga → frame Penutup |
| `pembatas-1..3.webp` | 1080×400–500 T | rangkaian bunga pembatas antar-section; **garis batas section tepat di tengah tinggi gambar** (pasang menumpang separuh di atas, separuh di bawah) |
| `latar-polos.webp` | 1080×1920 | navy bertekstur → latar Ayat, Perjalanan, Ucapan, Hadiah |
| `latar-laut.webp` | 1080×1920 | gradien laut fajar → latar Acara |
| `latar-pesisir.webp` | 1080×1920 | foto pesisir duotone + selaput navy seperti di situs → latar Mempelai |
| `latar-dermaga.webp` | 1080×1920 | foto dermaga duotone + selaput → latar Lokasi |
| `latar-senja.webp` | 1080×1920 | foto senja + selaput gelap di tengah (teks terbaca) → latar Penutup |
| `bingkai-potret-wanita.webp` | 1140×1140 T | bingkai belah ketupat dengan **jendela foto transparan** + dua kipas → taruh foto/ilustrasi mempelai wanita di belakangnya |
| `bingkai-potret-pria.webp` | 1140×1140 T | sama, dengan songkok recca + pinisi → mempelai pria |

T = transparan. Halaman 1080×1920 = rasio 9:16; bila platform memakai rasio lain, pilih mode
"cover"/"fill" untuk latar dan "contain" untuk bingkai. Cover, Section 1, isi teks, dan semua
animasi tetap memakai fitur platform (lihat §8.3).

### 8.5 Saran untuk platform

- **Urutan lapisan per halaman:** latar → konten platform (teks, foto, tombol) → bingkai.
- **Jangan biarkan platform mengecilkan lagi** bila ada pilihan "kualitas asli"; file di sini
  sudah dioptimasi (kualitas 78–82).
- **Data isi** (nama, orang tua, tanggal, jam resepsi, lokasi, ayat, salam penutup) ada di objek
  `CONFIG` di `script.js` dan di §2.4.

