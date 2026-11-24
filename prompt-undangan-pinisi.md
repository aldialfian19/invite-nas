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

=== ATURAN PERFORMA (WAJIB) — revisi 28 Okt 2026 ===
1. GERAK TERUS-MENERUS HANYA DI COVER & SECTION 1 (keputusan pemilik). Section 2–9 adalah
   halaman web biasa: diam, hanya efek muncul pelan (fade + translateY 16px, 600ms) via
   IntersectionObserver, sekali saja. Semua gerak berhenti saat bagiannya tak terlihat.
2. Animasi hanya memakai transform dan opacity (termasuk properti translate/scale/rotate).
3. Section 1 memakai satu loop requestAnimationFrame yang BERHENTI saat Section 1 keluar
   layar, dan jalan lagi saat terlihat.
4. Hormati prefers-reduced-motion.
5. Semua gambar di bawah Cover: dimuat setelah halaman selesai (data-defer) atau
   loading="lazy", decoding="async", width/height eksplisit.
6. Preload hanya aset Cover + font Pinyon Script & Cinzel.
7. Langit, gradasi, matahari, bintang, sorot cahaya, latar polos: CSS, bukan gambar.
8. Pakai ulang file yang sama di beberapa section (cache browser).
9. Target: muatan awal < 500 KB, total di luar foto < 1,5 MB, Lighthouse Mobile ≥ 90.
10. Tidak ada library tambahan di halaman.

=== PERILAKU UMUM ===
- Saat dibuka hanya Cover yang tampil, scroll dikunci.
- Tombol "Buka Undangan": meminta izin DeviceOrientation (iOS) dan memutar musik LANGSUNG
  di ketukan, lalu transisi sinematik ke Section 1; scroll dibuka setelah salam tampil.
- Lanjut ke section berikutnya cukup dengan scroll biasa. Menu mengambang (lihat BAGIAN 2)
  untuk lompat cepat antar-section.
- Tombol musik mengambang, muncul setelah undangan dibuka (hanya bila file musik ada).
- Semua teks Bahasa Indonesia. Alt text untuk gambar konten, aria-hidden untuk dekorasi,
  kontras memadai, tombol minimal 44×44px.
- Section yang datanya kosong (Kisah, Hadiah) tidak ditampilkan, begitu juga item menunya.
```

---

## BAGIAN 2 — RENCANA PER SECTION (revisi 29 Okt 2026)

Rencana awal sudah banyak disesuaikan bersama pemilik. Bagian ini adalah acuan yang berlaku.
Acuan gaya Section 2 ke bawah: tema satu.love "Dandelion Quartz – Celeste" (section pendek,
latar lembut yang berganti, bingkai tumbuhan di kiri-kanan yang masuk dari tepi, teks tanpa
kotak yang muncul berurutan) — diterapkan dengan palet navy/emas dan aset pelayaran kita.

### ✅ SECTION 0 — Cover (revisi 24 Nov 2026: modern & minimalis, layak jadi story)
Latar latar0 duotone navy dengan selaput tenang. Pusatnya kartu kaca navy berisi FOTO kedua
mempelai (foto studio pemilik, dipotong & di-tone ringan) + "THE WEDDING OF", "Nunu & Aldi",
tanggal. Aksen hanya di tepi: pita sabbe (motif-border) di atas & bawah, kolom belah ketupat
kecil di kiri-kanan, buket biru-emas kecil di keempat sudut (bergoyang pelan). Pinisi kecil di
garis cakrawala; nama tamu sebagai teks ("Kepada Yth." + nama + "Mohon maaf apabila ada
kesalahan penulisan nama / gelar"); tombol "Buka Undangan". Tanpa bingkai ornamen & tanpa
kelapa (keputusan pemilik). Foto dalam bingkai, bukan dipotong transparan. Tombol membuka
transisi sinematik: kartu foto & teks keluar, kamera mendorong, letterbox, layar meredup
sementara kapal kecil di Cover MEMBESAR (tetap terlihat di atas gelap) tepat ke posisi & ukuran
pinisi Section 1; laut Section 1 lalu muncul di sekeliling kapal itu → Section 1.

### ✅ SECTION 1 — Laut yang Hidup
Lapisan laut fajar: langit CSS, latar0 blur, matahari terbit, awan, camar, 3 ombak, pinisi
(masuk dari kanan), tirai lipa' sabbe dari sudut atas. Di ATAS kapal cukup logo NA +
Bismillah. Di BAWAH (di atas ombak depan, tanpa kotak): "Assalamu'alaikum Warahmatullahi
Wabarakatuh" + "Dengan penuh rasa hormat, kami mengundang …". Petunjuk "Gulir ke bawah".

---

### PRINSIP SECTION 2 – selesai (revisi 29 Okt 2026)
- Meniru acuan: gugus bunga & tangkai yang rapat di kiri-kanan tiap section (sebagian
  terpotong di tepi, seperti Cover), berbeda tiap section, dari semua lembar aset pemilik
  (bunga-biru-emas, bunga-biru-kecil, tangkai-biru, daun-hijau, kelapa).
- PEMBATAS antar-section = rangkaian bunga & tangkai melintang di garis batas yang mekar
  saat discroll lalu bergoyang (Mempelai↔Acara dipisah pinisi besar).
- Pita kotak-kotak lipa' sabbe + ornamen sudut HANYA di section Ayat dan Berikan Ucapan.
- Judul besar saja (Pinyon Script), tanpa kalimat cerita; teks tanpa kotak.
- Gerak: saat discroll, pita & ornamen sudut masuk, bunga "mekar" dari pangkalnya, judul
  muncul huruf demi huruf, teks lain naik satu per satu. Sebagian bunga lalu bergoyang pelan
  (dijeda bila section tak terlihat). Hanya transform/opacity; hormati reduced-motion.
- Latar:

  | Zona | Latar | Section |
  |---|---|---|
  | P1 | navy polos bertekstur | Ayat (QS Ar-Rum 21) |
  | A | latar-pesisir → duotone abu-abu navy | Kedua Mempelai |
  | P2 | laut fajar (gradien CSS) | pinisi besar "siap berangkat" (pemisah) · Acara |
  | B | latardermaga → duotone abu-abu navy | Lokasi |
  | P3 | navy polos bertekstur | Perjalanan Mempelai · Berikan Ucapan · Hadiah |
  | C | latar-sunset (warna asli) | Penutup |

  Pergantian latar bersambung seperti panel komik (panel sticky, tepi atas memudar).

### MENU MENGAMBANG
Pembuka · Mempelai · Acara · Lokasi · Perjalanan · Ucapan · Hadiah (item untuk section yang
disembunyikan tidak tampil). Menu baru muncul saat tamu mulai menggulir Section 1. Item aktif emas; ketuk → scroll halus. Tombol musik di atasnya.

### AYAT — QS Ar-Rum 21 · Zona P1
Section singkat: ornamen kecil, ayat (italic) + "QS. Ar-Rum: 21". Bingkai pita sabbe tegak.

### SECTION 2 — Kedua Mempelai · Zona A
Judul "Kedua Mempelai". Potret dalam bingkai BELAH KETUPAT berlapis (emas, pita kotak-kotak
sabbe, garis emas, kancing emas di keempat ujung); rumah adat (house-1; untuk pria dicerminkan
menghadap kanan) di belakang, mempelai sebatas pinggang. Tanpa bunga di potret (terkesan duka):
wanita = dua kipas yang terbuka & berkibas; pria = songkok recca + pinisi. Foto asli
(CONFIG.*.foto) mengisi belah ketupat bila ada. Kipas juga muncul berpasangan di bawah Ayat
dan Ucapan. Lalu panggilan,
nama lengkap, keterangan, orang tua, Instagram bila ada. "&" besar di antaranya.

### SECTION 3 — Acara · Zona B
Didahului pinisi besar di atas ombak (pemisah, "kapal siap berangkat"). Judul "Acara".
Judul "Acara Resepsi" (akad nikah tidak dicantumkan). Tanggal tegak bertumpuk: Sabtu / 19 /
DESEMBER / 2026; "Pukul 11.00 WITA – Selesai" besar; hitung mundur ke 11.00 WITA; tombol
"Simpan ke Kalender" (.ics). Daun-daun kecil berguguran pelan di latar section ini.
(Section "Satu Kapal" dihapus.)

### SECTION 4 — Lokasi · Zona B
Judul "Lokasi". Mercusuar besar di kiri & kanan (boleh terpotong; tanpa sorot cahaya & kompas), nama gedung,
nama panjang, alamat, tanggal & jam mulai, tombol "Buka Peta" (mapsUrl; bila kosong,
pencarian Google Maps).

### SECTION 5 — Perjalanan Mempelai · Zona P2 (menggantikan "Kisah")
- 3 titik singgah: Pertemuan · Lamaran · Pernikahan (CONFIG.perjalanan). Tiap titik:
  judul, tanggal, deskripsi 1 kalimat, galeri foto kecil (ketuk → lightbox), pratinjau video.
- Video ringan: hanya gambar sampul YouTube (i.ytimg.com) + tombol putar; iframe
  youtube-nocookie baru dipasang saat diketuk (musik latar dijeda). Kosong → kotak
  "Foto menyusul" / "Video menyusul".
- Peta kemajuan mini di sisi kiri (gaya peta petualangan, minimalis): jalur putus-putus
  berkelok, 3 bendera titik singgah, pinisi kecil yang bergerak mengikuti scroll dan
  bendera yang menyala emas saat terlewati. Hanya tampil saat section ini terlihat;
  posisinya dihitung dari scroll (bukan loop animasi).

### SECTION 6 — Berikan Ucapan · Zona P3 (menggantikan Galeri)
Judul "Berikan Ucapan". Form: nama (terisi dari ?to=), kehadiran (Hadir / Tidak Hadir /
Masih Ragu), ucapan & doa. Disimpan ke Google Sheet lewat Google Apps Script
(tools/ucapan-apps-script.gs → CONFIG.ucapan.endpoint) dan ditampilkan di daftar ucapan;
tanpa endpoint dikirim lewat WhatsApp (CONFIG.whatsappUcapan).

### SECTION 7 — Hadiah · Zona P2
Judul "Hadiah". Peti terbuka + "Buka Peti" → rekening & alamat kado (Salin + toast).
Kosong → section & item menu disembunyikan.

### SECTION 8 — Penutup · Zona C (senja)
Logo NA, ucapan terima kasih, "Wassalamu'alaikum …", footer "Kami yang berbahagia, keluarga
besar kedua mempelai".
Pinisi TAMPAK DEPAN (siluet) di tengah pantulan matahari, berlayar ke arah matahari.
Bingkai: siluet kelapa. (Peribahasa Bugis dan nama "Nunu & Aldi" dihapus atas permintaan
pemilik, 10 Nov 2026.)

### PENGECEKAN AKHIR
- Gerak terus-menerus hanya di Cover & Section 1; section lain hanya kemunculan sekali
  (+ peta mini Perjalanan yang mengikuti scroll).
- Gambar di bawah Cover dimuat tertunda / lazy; preload hanya aset Cover.
- Lebar 360, 390, 430 px tanpa scroll horizontal; menu tidak menutupi konten penting.

---

## BAGIAN 3 — RINGKASAN ASET (revisi 28 Okt 2026)

### ✅ Dari pemilik
| File asli | Jadi | Dipakai di |
|---|---|---|
| latar0.png | cover-bg-navy (duotone) + cover-bg-soft (blur) | Cover, Section 1 |
| latar-pesisir.png | bg-pesisir (duotone abu-abu navy) | Kedua Mempelai |
| latardermaga.png | bg-dermaga (duotone abu-abu navy) | Acara · Lokasi |
| latar-sunset.png | bg-sunset (potongan tegak bagian tengah) | Penutup |
| NA-emas.png | monogram-na-gold | Cover, Section 1, 9, favicon |
| kapal-kiri / serong / depan.png | pinisi-side / angle / front | Cover, Section 1, pemisah Acara, Penutup (depan) |
| rumah-adat1.png | house-1 | Mempelai (pria: dicerminkan) |
| mempelai_wanita/pria.png | bride/groom-illust | Section 2 |
| kumpulan-pohon-kelapa, bunga-biru-emas, tangkai-biru, daun-hijau | palm-*, bloom-*, sprig-*, leaf-* (dipotong tools/slice.mjs) | Cover |
| motif-border.png | pita sabbe | Cover, tiket |
| songkok-recca.png | songkok-recca | potret mempelai pria |

Dihapus 10 Nov 2026 karena tidak dipakai: frame0, latar-frame0, icon-mempelai-NA, rumah-adat2,
referensi-* (masih ada di riwayat git). kapal-depan dipulihkan untuk Penutup.

### 🛠 Dibuat Claude (bisa diganti aset pemilik kapan saja)
ombak ×3 (tools/make-waves.mjs), tirai lipa' sabbe (tools/make-sabbe.mjs), sailboat-mini,
mercusuar, kompas, peti terbuka, ombak tegak (bingkai Acara), peta mini Perjalanan, ikon,
latar polos bertekstur (CSS), og-image

### ⏳ Masih perlu dari pemilik
- Data: jadwal Mappacci (atau dihapus), link Google Maps, rekening/alamat kado, deskripsi, foto & video
  tiap titik Perjalanan Mempelai, nomor WhatsApp untuk ucapan (opsional)
- Foto mempelai (opsional), foto galeri & kisah (opsional), musik latar (opsional)

### Struktur Folder
```
/
├── index.html · style.css · script.js
├── tools/   optimize.mjs · slice.mjs · make-waves.mjs · make-sabbe.mjs
└── assets
    ├── source/   (file asli — TIDAK di-deploy; cut/ = potongan, dibuat ulang)
    ├── img/      (hasil optimasi WebP — dibuat ulang)
    ├── svg/gen/  (aset buatan Claude)
    └── audio/backsound.mp3   (opsional)
```

### Catatan
- Terjemahan QS Ar-Rum 21 sebaiknya dicocokkan dengan quran.kemenag.go.id.
