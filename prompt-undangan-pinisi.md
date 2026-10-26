# Prompt Undangan Digital: "Satu Pelayaran"
Nunu & Aldi · Sabtu, 19 Desember 2026 · Palopo

Cara pakai:
1. Siapkan folder proyek, lalu salin semua file dari folder **asset undangan digital** ke `/assets/source/` dengan nama file tetap seperti aslinya.
2. Tempel **BAGIAN 1 (Master Prompt)** terlebih dahulu ke AI coding (Claude, Cursor, dan sejenisnya) bersama folder proyek.
3. Lanjutkan dengan **BAGIAN 2**, satu section per pesan.
4. Kalau nanti ada aset baru (foto galeri, foto kisah, atau pengganti aset buatan Claude), taruh di `/assets/source/`, minta Claude menjalankan ulang skrip optimasi, lalu ubah path-nya di `CONFIG.assets`.

Data mempelai dan acara sudah diisi dari undangan fisik. Teks dalam [kurung siku] masih perlu dilengkapi.

---

## BAGIAN 1 — MASTER PROMPT

```
Kamu adalah front-end developer senior yang ahli membuat undangan pernikahan digital
yang indah, ringan, dan mobile-first. Buatkan undangan pernikahan digital satu halaman
dengan konsep cerita "Satu Pelayaran": tamu adalah penumpang yang diundang ikut berlayar
dengan kapal pinisi Bugis, dari gerbang dermaga sampai kapal berlayar ke laut lepas.

=== DATA (simpan di objek CONFIG di bagian atas script.js) ===
Mempelai wanita:
  panggilan: "Nunu"
  nama: "Nurul Rasyidah Ripuji Mattengnga, S.Si"
  keterangan: "Putri Pertama dari"
  orangTua: "Bapak Ir. H. Akib Simung Dg Mattengnga & Ibu Hj. Herlina Tahir Dg Talebbi' (Almh)"
  instagram: "[opsional]"
Mempelai pria:
  panggilan: "Aldi"
  nama: "Rinaldi Alfian, S.Si"
  keterangan: "Putra Kedua dari"
  orangTua: "Bapak drg. H. Alinurdin & Ibu Hj. Nuriyana, S.E"
  instagram: "[opsional]"
Monogram: NA
Acara (array, dirender otomatis; item tanpa data tidak ditampilkan):
  - Mappacci: "[hari, tanggal, jam, tempat — hapus item ini bila tidak dicantumkan]"
  - Akad Nikah: Sabtu, 19 Desember 2026, 09.00 – 11.00 WITA
  - Resepsi: Sabtu, 19 Desember 2026, 11.00 WITA – Selesai
Tempat: Gedung SCC (Saodanrae Convention Center), Jl. Jenderal Ahmad Yani, Palopo
  mapsUrl: "[link Google Maps]"
Hitung mundur ke: 2026-12-19T09:00:00+08:00
Kisah (our story): array of { judulPulau, tanggal, cerita, foto (opsional) } — [isi]
Galeri: array nama file foto — saat ini KOSONG
Hadiah: array of { bank, nomor, atasNama } + alamatKado — [isi]
WhatsApp ucapan: "[nomor WA format 62xxx — opsional; kosongkan untuk menyembunyikan tombol]"
Musik: "assets/audio/backsound.mp3" (opsional; bila file tidak ada, tombol musik disembunyikan)

=== TEKNOLOGI ===
- HTML + CSS + JavaScript vanilla. TANPA framework, TANPA library animasi, TANPA jQuery.
- File: index.html, style.css, script.js, folder /assets, folder /tools (skrip optimasi).
- Mobile-first, lebar desain 360–430px. Di desktop, konten tampil di tengah dengan
  max-width 480px dan latar navy di kiri-kanan.
- Nama tamu dari URL ?to=Nama+Tamu, di-decode, dimasukkan lewat textContent
  (jangan innerHTML) untuk mencegah XSS. Default: "Tamu Undangan".

=== ASET YANG SUDAH SAYA SEDIAKAN (di /assets/source/) ===
File asli berukuran besar (PNG transparan, beberapa MB). JANGAN dipakai langsung di web.
Langkah pertama: buat skrip /tools/optimize.mjs (pakai "sharp" via npm) atau
/tools/optimize.py (pakai Pillow) yang:
  1. memotong area transparan kosong di sekeliling gambar (trim),
  2. mengecilkan ke lebar/tinggi target,
  3. menyimpan sebagai WebP kualitas 78–82 (alpha tetap) ke /assets/img/,
  4. mencetak ukuran hasil tiap file.
Folder /assets/source/ tidak ikut di-deploy.

| File asli                     | Hasil optimasi            | Target            | Dipakai di          |
|-------------------------------|---------------------------|-------------------|---------------------|
| latar0.png                    | img/cover-bg.webp         | 1080×1920, ≤200KB | 0                   |
| (turunan latar0.png)          | img/cover-bg-soft.webp    | lebar 720, blur 3px, ≤70KB | 1, 9       |
| frame0.png                    | img/arch-frame.webp       | lebar 860, ≤70KB  | 0, 9                |
| latar-frame0.png              | img/arch-fill.webp        | lebar 860, ≤20KB  | 0, 9                |
| icon-mempelai-NA.png          | img/monogram-na.webp      | tinggi 282, ≤10KB | 0, 9, favicon       |
| kapal-kiri.png                | img/pinisi-side.webp      | lebar 900, ≤100KB | 1, 9 (kecil)        |
| kapal-serong.png              | img/pinisi-angle.webp     | lebar 900, ≤100KB | 5                   |
| kapal-depan.png               | img/pinisi-front.webp     | lebar 800, ≤90KB  | 4                   |
| rumah-adat1.png               | img/house-1.webp          | lebar 800, ≤80KB  | 2                   |
| rumah-adat2.png               | img/house-2.webp          | lebar 800, ≤80KB  | 2                   |
| mempelai_wanita.png           | img/bride-illust.webp     | tinggi 1100, ≤80KB| 2, 4                |
| mempelai_pria.png             | img/groom-illust.webp     | tinggi 1100, ≤80KB| 2, 4                |
| motif-border.png              | img/motif-border.webp     | tinggi 48, ≤20KB  | pembatas & kartu    |
| referensi-section0.png        | (tidak di-deploy)         | –                 | acuan tata letak Cover |
| referensi-undangan-fisik.png  | (tidak di-deploy)         | –                 | acuan teks & gaya kartu |
Buat juga og-image.jpg 1200×630 dari cover-bg + arch + nama (untuk pratinjau WhatsApp).

=== ASET YANG KAMU BUAT SENDIRI (SVG di /assets/svg/gen/) ===
flora-corner   – rangkaian daun & bunga tropis untuk sudut bawah, gaya seperti
                 referensi-section0.png (daun lebar teal & biru, daun salur pink-coral,
                 kuncup pink, tangkai bunga kuning). Satu file, sisi kanan dicerminkan CSS.
wave-back / wave-mid / wave-front – 3 lapis ombak tileable (lebar tile 1440, ujung kiri
                 & kanan bertemu di ketinggian yang sama)
ornament-corner – ornamen sudut garis emas bermotif belah ketupat seperti border
                 lipa' sabbe di motif-border/undangan fisik
flower-small   – setangkai kecil bunga emas
island-base    – pulau kecil (pasir, rumput, 1–2 batu); variasi dengan palm/bush
palm / bush    – pohon kelapa, semak pantai
cloud / gull   – awan lembut, burung camar
compass        – mawar mata angin garis emas
pinisi-small   – siluet pinisi kecil satu warna (ikon, penanda rute)
sailboat-mini  – perahu layar kecil putih-merah seperti di undangan fisik (aksen)
dock           – titian/dermaga kayu tampak depan-perspektif
lighthouse     – mercusuar putih-navy di tanjung berbatu
chest-open     – peti kayu terbuka berornamen emas
icons          – sprite <symbol>: kalender, jam, lokasi, salin, kado, musik on/off,
                 unduh, jangkar, instagram, tutup, panah kiri/kanan
paper-tile     – tile tekstur kertas 200×200 (boleh feTurbulence di dalam tile kecil)
(Tekstur kayu cukup repeating-linear-gradient CSS, tanpa file.)

=== ATURAN MEMBUAT ASET ===
1. Periksa isi /assets/source/ terlebih dahulu. Kalau sebuah aset di daftar "kamu buat"
   ternyata sudah ada file aslinya, pakai file itu.
2. Semua path aset disimpan di satu objek CONFIG.assets. Kode lain hanya membaca dari
   CONFIG.assets, supaya penggantian aset cukup mengubah satu baris.
3. GAYA: harus menyatu dengan aset yang saya sediakan, yaitu ilustrasi vektor flat
   dengan shading lembut (lihat kapal, rumah adat, mempelai).
   - Bentuk dibangun dari 2–3 nada warna per objek (gelap, tengah, highlight).
   - Tanpa outline hitam tebal. Bila perlu garis: 0.75–1.5px warna navy-600 atau emas.
   - Warna dari design system. Flora boleh memakai palet aksen flora.
   - Ornamen dan ikon: garis emas tipis yang elegan.
4. Akurasi budaya: pinisi = 2 tiang, 7 layar, lambung kayu melengkung dengan buritan
   tinggi (lihat kapal-kiri.png sebagai acuan), bukan galleon Eropa.
5. RINGAN: tiap SVG < 15 KB (flora-corner maks 25 KB). Tidak ada raster di dalam SVG.
   Tidak ada filter blur besar.
6. FOTO yang belum ada (kisah, galeri): JANGAN membuat gambar wajah manusia.
   - Kisah tanpa foto → tampilkan tanpa foto (bukan placeholder).
   - Galeri kosong → tampilkan kartu "Galeri menyusul" dengan monogram NA.
7. Setelah tiap section selesai, sebutkan aset yang kamu buat beserta ukurannya.

=== DESIGN SYSTEM ===
Warna (CSS variables, diambil dari undangan fisik):
  --navy-900: #14213D;  --navy: #1D2F52;  --navy-600: #2E4170;
  --gold: #C9A96E;      --gold-soft: #DCC79B;
  --cream: #F5EEDC;     --ivory: #FBF7EC;  --sea: #6F8FB0;  --sand: #EBDCC3;
Palet aksen flora (hanya untuk flora-corner dan aksen kecil):
  --flora-teal: #3AA6A1; --flora-blue: #2F4EA8; --flora-coral: #E8798F;
  --flora-mustard: #D6B24A; --flora-mint: #A6DCCB;
Font (Google Fonts, display=swap, hanya weight yang dipakai):
  - Nama panggilan: "Pinyon Script"
  - Judul / label kapital: "Cinzel" (letter-spacing lebar)
  - Isi teks & nama lengkap: "Cormorant Garamond" (400, 600, italic)
  - Aksara Lontara: "Noto Sans Buginese" (hanya untuk ornamen teks kecil)
Gaya kartu (meniru undangan fisik): latar navy dengan garis bingkai emas 1px
di dalamnya, ATAU latar ivory semi-transparan untuk kartu di atas area terang.
Radius 14px, ornament-corner di sudut. motif-border.webp dipakai sebagai pita
pembatas antar section (background-repeat: repeat-x) dan di tepi atas/bawah kartu penting.

=== ATURAN PERFORMA (WAJIB) ===
1. ANIMASI BERGERAK HANYA DI SECTION 1. Section lain diam, hanya efek muncul pelan
   (fade + translateY 16px, 600ms) via IntersectionObserver, sekali saja.
2. Animasi hanya memakai transform dan opacity.
3. Section 1 memakai satu loop requestAnimationFrame yang BERHENTI saat section 1 keluar
   layar, dan jalan lagi saat terlihat.
4. Hormati prefers-reduced-motion.
5. Semua gambar di bawah Cover: loading="lazy", decoding="async", width/height eksplisit.
6. Preload hanya aset Cover: cover-bg.webp, arch-frame.webp, arch-fill.webp,
   monogram-na.webp, flora-corner.svg, font Pinyon Script + Cinzel.
7. Langit, gradasi, matahari, bintang, sorot cahaya, tekstur kayu: CSS, bukan gambar.
8. Pakai ulang file yang sama di beberapa section (cache browser), jangan membuat
   versi baru tanpa perlu.
9. Target: muatan awal < 500 KB, total di luar foto < 1,5 MB,
   Lighthouse Mobile Performance ≥ 90.
10. Tidak ada library tambahan di halaman. Simpan gambar story memakai Canvas API bawaan.

=== PERILAKU UMUM ===
- Saat dibuka hanya Cover yang tampil, scroll dikunci.
- Tombol "Naik ke Kapal": (a) membuka kunci scroll, (b) meminta izin DeviceOrientation
  (iOS, dari ketukan), (c) memutar musik bila ada, (d) scroll halus ke Section 1.
- Tombol musik mengambang di kanan bawah, muncul setelah undangan dibuka.
- Semua teks Bahasa Indonesia. Alt text untuk gambar konten, aria-hidden untuk dekorasi,
  kontras memadai, tombol minimal 44×44px.

Kerjakan bertahap. Langkah pertama: skrip optimasi lalu jalankan, kemudian struktur dasar
(HTML, CSS variables, font, CONFIG + CONFIG.assets, kunci scroll, pita motif-border,
gaya kartu, sprite ikon, paper-tile) dan Cover. Aset buatanmu yang lain dibuat saat
section yang membutuhkannya dikerjakan. Saya akan mengirim prompt section berikutnya
satu per satu.
```

---

## BAGIAN 2 — PROMPT PER SECTION

Kalau ingin menegaskan, tambahkan kalimat ini di awal setiap prompt section:

```
Aset yang dibutuhkan section ini dan belum ada, buat dulu sesuai ATURAN MEMBUAT ASET,
daftarkan di CONFIG.assets, lalu kerjakan section-nya.
```

---

### SECTION 0 — Gerbang Dermaga (Cover / Buka Undangan)

**Aset:** `cover-bg.webp` ✅ · `arch-frame.webp` ✅ · `arch-fill.webp` ✅ · `monogram-na.webp` ✅ · `motif-border.webp` ✅ · `flora-corner.svg` 🛠 · `icons.svg` 🛠
*(✅ = dari kamu, 🛠 = dibuat Claude)*

```
Buat SECTION 0: COVER "Gerbang Dermaga". Ikuti tata letak referensi-section0.png.
- Tinggi 100svh. Latar cover-bg.webp (object-fit: cover).
- Overlay gradasi navy di atas latar: navy-900 85% di atas → navy 55% di tengah →
  transparan di area pasir (±70%), supaya langit menjadi malam-fajar biru tua seperti
  referensi, sementara laut dan pasir tetap terang.
- GERBANG: arch-fill.webp (opacity 0.85) di belakang, arch-frame.webp emas di depan,
  ditumpuk tepat di posisi yang sama. Lebar ±72% layar, posisi ±15–65% tinggi layar.
  Di dalam lengkung gerbang:
    "The Wedding Of" (Pinyon Script kecil, krem)
    "Nunu & Aldi" (Pinyon Script besar, emas; "&" lebih kecil)
    "19 · 12 · 2026" (Cinzel, krem, letter-spacing 0.3em)
- FLORA: flora-corner.svg di kiri bawah dan cerminannya (scaleX(-1)) di kanan bawah,
  menutupi kaki gerbang seperti di referensi.
- KARTU PENUMPANG (di area pasir, ±68–80%, lebar 80%, di antara flora):
  kartu kaca kecil berbentuk tiket: background rgba(251,247,236,0.7),
  backdrop-filter: blur(10px), radius 12px, motif-border.webp tipis di tepi atas & bawah,
  lekukan sobekan setengah lingkaran di kiri & kanan (CSS mask radial-gradient).
  Isi: "TIKET PELAYARAN · PINISI NA" (Cinzel sangat kecil, navy),
  "Kepada Yth. Bapak/Ibu/Saudara/i", NAMA TAMU dari URL
  (Cormorant 600, navy, auto-shrink bila panjang, maks 2 baris).
- Tombol "Naik ke Kapal" (±82–87%): pill emas, teks navy Cinzel, ikon jangkar.
  Di bawahnya tautan kecil "Simpan untuk Story".
- SIMPAN UNTUK STORY: gambar 1080×1920 dengan Canvas API berisi latar, overlay, gerbang,
  teks, flora, dan kartu penumpang dengan nama tamu, TANPA tombol. Tunggu
  document.fonts.ready. Unduh sebagai "undangan-nunu-aldi.png".
- Kunci scroll sampai tombol ditekan.
```

---

### SECTION 1 — Laut yang Hidup (Pembuka) 🎞 *satu-satunya yang bergerak*

**Aset:** `cover-bg-soft.webp` ✅ · `pinisi-side.webp` ✅ · `wave-back/mid/front.svg` 🛠 · `flora-corner.svg` 🛠 · `gull.svg` 🛠

```
Buat SECTION 1: "Laut yang Hidup", tinggi 100svh.
Lapisan parallax (belakang → depan) dengan faktor geser maksimum:
  L0 langit CSS fajar: navy-900 → navy-600 → krem keemasan di cakrawala. Faktor 0.
  L1 cover-bg-soft.webp (object-position: center 35%), overlay navy tipis di bagian
     langit. Faktor 4px.
  L2 wave-back.svg. Faktor 8px.
  L3 pinisi-side.webp di tengah, lebar ±70%, bagian bawah lambung tertutup L4.
     Letakkan kapal di depan area cakrawala yang terang supaya layar navy-nya kontras
     dengan latar. Faktor 12px + rotasi.
  L4 wave-mid.svg. Faktor 16px.
  L5 wave-front.svg. Faktor 22px.
  L6 flora-corner.svg kiri & kanan bawah (versi kecil). Faktor 26px.
  Dua gull.svg diam di langit.
Gerakan:
- Ayunan otomatis kapal: translateY ±6px dan rotate ±2°, siklus ±5 detik.
- Ombak: translateX pelan berulang (tile mulus), kecepatan berbeda tiap lapis.
- Gyro: DeviceOrientation (gamma, beta) dinormalisasi ke -1..1, dihaluskan lerp 0.08,
  diterapkan sesuai faktor. Kapal miring tambahan ±4° mengikuti gamma.
- Fallback desktop / izin ditolak: posisi pointer. Ayunan otomatis tetap jalan.
- Clamp semua nilai. Hentikan loop saat tidak terlihat. Matikan bila reduced-motion.
Konten (kartu navy transparan tipis di area langit):
- Basmalah (Arab, emas)
- "Assalamu'alaikum Warahmatullahi Wabarakatuh" (Cinzel kecil, emas)
- QS. Ar-Rum: 21 terjemahan Indonesia (Cormorant italic, krem) + sumber.
```

---

### SECTION 2 — Dua Rumah Bugis (Mempelai)

**Aset:** `house-1.webp` ✅ · `house-2.webp` ✅ · `bride-illust.webp` ✅ · `groom-illust.webp` ✅ · `palm.svg` · `bush.svg` · `ornament-corner.svg` 🛠

```
Buat SECTION 2: "Dari Dua Rumah" (profil mempelai). Ilustrasi diam.
- Latar gradasi CSS senja (navy → navy-600) dengan paper-tile tipis (opacity 0.06).
- Pita motif-border di atas section.
- Judul "Dari Dua Rumah" (Cinzel) + subjudul:
  "Di dua kampung, dua rumah menyalakan pelita, membesarkan dua hati yang kelak bertemu."
- Blok mempelai wanita: house-1.webp sebagai latar ilustrasi, bride-illust.webp berdiri
  di depan tangga rumah (sedikit tumpang tindih, ditambah bayangan elips lembut di kaki).
  Di bawahnya kartu navy berbingkai emas: "Nunu" (Pinyon Script, emas),
  nama lengkap (Cormorant 600, krem), "Putri Pertama dari" (Cinzel kecil, emas),
  nama orang tua (Cormorant, krem), ikon Instagram bila diisi.
- Simbol "&" besar (Pinyon Script, emas) di antara kedua blok.
- Blok mempelai pria: sama, dengan house-2.webp dan groom-illust.webp, posisi dibalik
  (ilustrasi di sisi berlawanan) supaya terasa dua rumah berhadapan.
- palm.svg dan bush.svg kecil di kaki rumah.
- Penutup section: dua jalan setapak (SVG inline sederhana) dari kedua rumah menyatu
  ke tengah bawah menuju laut.
- Efek: fade-in per blok saat masuk layar.
```

---

### SECTION 3 — Pulau demi Pulau (Our Story)

**Aset:** `paper-tile.svg` · `island-base.svg` · `palm.svg` · `bush.svg` · `cloud.svg` · `compass.svg` · `pinisi-small.svg` (semua 🛠) · foto kisah (opsional, belum ada)

```
Buat SECTION 3: "Pulau demi Pulau" (our story). Ilustrasi diam.
- Latar peta laut kuno: warna cream + paper-tile berulang. compass.svg di kanan atas
  (opacity 0.6). Garis-garis lintang tipis emas sangat samar (CSS).
- Judul "Pulau demi Pulau" + subjudul:
  "Sebelum berlayar bersama, ada perjalanan yang mempertemukan kami."
- Timeline vertikal zig-zag. Tiap item = satu pulau (island-base.svg + variasi palm/bush),
  dihubungkan garis rute putus-putus emas (SVG path inline, stroke-dasharray), DIAM.
- Tiap pulau: nama pulau (Cinzel, navy), tanggal kecil, 2–3 kalimat cerita (Cormorant).
  Foto bulat kecil hanya bila diisi di CONFIG.
  Contoh babak: Pulau Pertemuan, Pulau Mengenal, Pulau Badai (cloud.svg gelap,
  opsional), Pulau Ikrar (mappettuada), Dermaga (menuju akad).
- pinisi-small.svg berlabuh di titik Dermaga.
- Tiap pulau fade-in sendiri.
```

---

### SECTION 4 — Menaiki Kapal (Makna Pernikahan)

**Aset:** `pinisi-front.webp` ✅ · `bride-illust.webp` ✅ · `groom-illust.webp` ✅ (dipakai ulang) · `dock.svg` 🛠 · `wave-*.svg` 🛠

```
Buat SECTION 4: "Satu Kapal, Satu Tujuan". Ilustrasi diam.
- Latar gradasi CSS pagi (navy-600 → sea → cream), ombak wave-*.svg statis di bawah.
- pinisi-front.webp besar di tengah belakang, seolah kapal bersandar menghadap tamu.
- dock.svg (titian kayu) dari bawah layar menuju kapal.
- bride-illust.webp dan groom-illust.webp dipakai ulang dalam ukuran kecil (±22% lebar
  layar), berdiri berdampingan di atas titian, menghadap tamu. Tanpa file baru.
- Kartu teks di atas, baris demi baris fade-in bertahap 150ms (sekali):
  Judul "Satu Kapal, Satu Tujuan"
  "Baarakallahu laka wa baaraka 'alaika wa jama'a bainakumaa fii khair" (italic) +
  terjemahan, lalu:
  "Di atas satu kapal, kami belajar menjadi nakhoda dan juru mudi yang saling melengkapi."
```

---

### SECTION 5 — Layar Terkembang (Rangkaian Acara)

**Aset:** `pinisi-angle.webp` ✅ · `motif-border.webp` ✅ · `ornament-corner.svg` 🛠 · `sailboat-mini.svg` 🛠 · `icons.svg` 🛠

```
Buat SECTION 5: "Layar Terkembang" (acara). Ilustrasi diam. Gaya kartu mengikuti
referensi-undangan-fisik.png.
- Latar navy dengan pinisi-angle.webp besar (opacity 0.2) di belakang konten.
- Pita motif-border di atas dan bawah section.
- Pembuka (Cormorant, krem):
  "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i
   untuk menghadiri acara pernikahan putra-putri kami, yang akan diselenggarakan pada:"
- Tanggal besar gaya undangan fisik: "Sabtu" (Pinyon Script) – "19" (Cinzel besar, emas)
  – "Desember 2026" (Pinyon Script).
- Kartu acara dari CONFIG.acara (Mappacci bila diisi, Akad Nikah, Resepsi): label nama
  acara dalam pill emas kecil (teks navy Cinzel), jam di bawahnya (Cormorant, krem).
  Bingkai garis emas 1px + ornament-corner.
- Hitung mundur ke CONFIG.countdown: hari, jam, menit, detik (setInterval 1 detik, hanya
  saat section terlihat). Setelah lewat: "Kapal telah berlayar".
- Tombol "Simpan ke Kalender": file .ics dari Blob untuk semua acara.
- Dua sailboat-mini.svg sebagai aksen di tepi seperti undangan fisik.
- Kartu fade-in bergantian.
```

---

### SECTION 6 — Mercusuar (Lokasi)

**Aset:** `lighthouse.svg` · `wave-*.svg` · `palm.svg` · `compass.svg` · `icons.svg` (semua 🛠)

```
Buat SECTION 6: "Ikuti Cahaya" (lokasi). Ilustrasi diam.
- Latar malam: gradasi CSS navy-900 → navy, bintang dari radial-gradient CSS.
- lighthouse.svg di kiri bawah, ombak statis, palm.svg kecil.
- Sorot cahaya: kerucut CSS (linear/conic-gradient emas transparan) dari lampu mercusuar
  ke kartu lokasi. DIAM.
- Judul "Ikuti Cahaya" + subjudul:
  "Seperti mercusuar menuntun kapal ke dermaga, semoga langkah Anda dimudahkan menuju kami."
- Satu kartu lokasi (akad & resepsi di tempat yang sama):
  "Gedung SCC" (Cinzel, emas), "Saodanrae Convention Center" (Cormorant, krem),
  "Jl. Jenderal Ahmad Yani, Palopo", baris kecil "Akad 09.00 · Resepsi 11.00 WITA",
  tombol "Buka Peta" (CONFIG.mapsUrl, target _blank).
  JANGAN memakai iframe Google Maps.
```

---

### SECTION 7 — Catatan Sang Nakhoda (Galeri)

**Aset:** foto galeri (belum ada) · `monogram-na.webp` ✅ · `flower-small.svg` 🛠

```
Buat SECTION 7: "Catatan Sang Nakhoda" (galeri).
- Latar tekstur kayu dek (repeating-linear-gradient CSS warna wood) + overlay navy 40%.
- Judul + subjudul: "Kenangan yang kami bawa dalam pelayaran ini."
- Bila CONFIG.galeri berisi foto: grid 2 kolom bingkai polaroid (latar ivory, padding,
  bayangan tipis, rotasi tetap acak ±2°). Thumbnail lazy. Klik membuka lightbox buatan
  sendiri: foto besar dimuat saat dibuka, tutup, geser kiri/kanan (swipe), Esc.
- Bila kosong: satu kartu polaroid berisi monogram-na.webp dan teks "Galeri menyusul".
- Skrip optimasi juga harus mendukung foto galeri: gallery-NN.webp (lebar 1200, ≤180KB)
  dan gallery-NN-thumb.webp (lebar 400, ≤35KB).
```

---

### SECTION 8 — Bekal Pelayaran (Hadiah)

**Aset:** `chest-open.svg` 🛠 · `paper-tile.svg` 🛠 · `icons.svg` 🛠

```
Buat SECTION 8: "Bekal Pelayaran" (hadiah). Ilustrasi diam.
- Judul + subjudul: "Doa restu Anda adalah bekal terbaik bagi pelayaran kami. Namun bila
  ingin memberi tanda kasih, dapat melalui:"
- chest-open.svg di atas kartu. Tombol "Buka Peti" menampilkan daftar rekening
  (transisi opacity/transform): bank, nomor, atas nama, tombol "Salin"
  (navigator.clipboard) + toast "Nomor tersalin". Alamat kirim kado + tombol salin.
- Kartu ivory dengan paper-tile.
```

---

### SECTION 9 — Laut Lepas (Penutup)

**Aset (semua dipakai ulang, tanpa file baru):** `cover-bg-soft.webp` · `arch-frame.webp` · `arch-fill.webp` · `pinisi-side.webp` · `flora-corner.svg` · `wave-*.svg` · `gull.svg` · `monogram-na.webp` · `motif-border.webp`

```
Buat SECTION 9: "Laut Lepas" (penutup), tinggi 100svh. Ilustrasi diam.
- Latar cover-bg-soft.webp dengan overlay matahari terbit (navy di atas → peach lembut →
  emas di cakrawala), ombak statis.
- pinisi-side.webp dipakai ulang sangat kecil (±18% lebar) di cakrawala, seolah kapal
  telah berlayar jauh. Dua gull.svg.
- Gerbang arch-fill + arch-frame dipakai ulang sebagai bingkai teks penutup (menggemakan
  Cover). Di dalamnya:
  "Pura babbara' sompekku, pura tangkisi' golikku,
   ulebbirenngi telleng-é natowalié."   (Cormorant italic, emas)
  "Layarku telah terkembang, kemudiku telah terpasang,
   lebih baik tenggelam daripada kembali."   (krem)
  "SEKALI LAYAR TERKEMBANG, SURUT KITA BERPANTANG"   (Cinzel, emas)
- Di bawah gerbang:
  "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i
   berkenan hadir dan memberikan doa restu."
  "Wassalamu'alaikum Warahmatullahi Wabarakatuh" (Cinzel, emas)
  "Nunu & Aldi" (Pinyon Script) + monogram-na.webp
- flora-corner kiri & kanan bawah, pita motif-border paling bawah.
- Tombol kecil "Kirim Doa via WhatsApp" (hanya bila CONFIG.whatsappUcapan diisi):
  membuka https://wa.me/<nomor>?text=<pesan> dengan pesan awal
  "Assalamu'alaikum, saya [nama tamu dari URL] ingin menyampaikan doa untuk
   Nunu & Aldi: " (di-encode dengan encodeURIComponent). Tanpa form, tanpa backend.
- Footer kecil: "Kami yang berbahagia, keluarga besar kedua mempelai".
```

---

### PROMPT PENUTUP — Optimasi & Pengecekan

```
Lakukan pengecekan akhir:
1. Hanya Section 1 yang beranimasi berulang, dan loop berhenti saat tidak terlihat.
2. Semua <img> di bawah Cover: loading="lazy", decoding="async", width/height.
3. Preload hanya aset Cover dan dua font utama.
4. Meta Open Graph: judul "The Wedding of Nunu & Aldi", deskripsi
   "Sabtu, 19 Desember 2026 · Gedung SCC, Palopo", gambar og-image.jpg.
5. Meta theme-color #1D2F52, favicon dari monogram-na.
6. Uji di lebar 360px, 390px, 430px. Tidak boleh ada scroll horizontal.
7. Pastikan /assets/source/ tidak ikut di-deploy.
8. Laporkan total ukuran halaman (muatan awal & total), daftar aset buatanmu, dan
   saran bila melebihi target.
```

---

## BAGIAN 3 — RINGKASAN ASET

### ✅ Sudah kamu sediakan (12 file dipakai, 2 referensi)
| File asli | Jadi | Section |
|---|---|---|
| latar0.png | cover-bg + cover-bg-soft | 0, 1, 9 |
| frame0.png + latar-frame0.png | gerbang emas + isian navy | 0, 9 |
| icon-mempelai-NA.png | monogram | 0, 7, 9, favicon |
| kapal-kiri.png | pinisi tampak samping | 1, 9 |
| kapal-serong.png | pinisi serong | 5 |
| kapal-depan.png | pinisi tampak depan | 4 |
| rumah-adat1.png, rumah-adat2.png | dua rumah | 2 |
| mempelai_wanita.png, mempelai_pria.png | ilustrasi mempelai | 2, 4 |
| motif-border.png | pita pembatas & tepi kartu | semua |
| referensi-section0.png, referensi-undangan-fisik.png | acuan saja | – |

### 🛠 Dibuat Claude (SVG ringan, bisa diganti kapan saja)
flora-corner, wave ×3, ornament-corner, flower-small, island-base, palm, bush, cloud, gull, compass, pinisi-small, sailboat-mini, dock, lighthouse, chest-open, icons, paper-tile, og-image

### ⏳ Masih perlu dari kamu
- Data: jadwal Mappacci (atau dihapus), link Google Maps, rekening/alamat kado, cerita per pulau, nomor WhatsApp untuk ucapan (opsional)
- Foto galeri dan foto kisah (opsional; tanpa foto pun undangan tetap utuh)
- Musik latar (opsional)

### Struktur Folder
```
/undangan
├── index.html
├── style.css
├── script.js
├── tools/optimize.mjs        (skrip optimasi gambar)
└── assets
    ├── source/               (file asli kamu — TIDAK di-deploy)
    ├── img/                  (hasil optimasi WebP)
    ├── svg/gen/              (aset buatan Claude)
    ├── audio/backsound.mp3   (opsional)
    └── og-image.jpg
```

### Catatan
- File asli kamu totalnya ±40 MB. Setelah dioptimasi, semuanya diperkirakan hanya ±0,9–1,1 MB. Ilustrasi mempelai saja turun dari ±8 MB menjadi ±80 KB per file.
- Ejaan peribahasa Bugis sebaiknya dicek oleh orang tua atau sesepuh sebelum undangan disebar.
