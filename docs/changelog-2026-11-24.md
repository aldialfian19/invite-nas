# Catatan Perubahan — 24 November 2026

Desain ulang **halaman depan (Cover)** dengan foto kedua mempelai, transisi **kapal yang membesar**
saat undangan dibuka, serta penyesuaian ukuran kartu foto. Seluruh perubahan ada di 4 commit
fitur (tabel di bawah) ditambah 1 commit untuk catatan ini; belum di-push saat catatan ditulis.
Commit terakhir yang masih memakai Cover lama: `f4e8bfb` (untuk melihat atau mengembalikan desain lama).

## Ringkasan

| Commit | Jam | Isi |
|---|---|---|
| `f535717` | 13:47 | Cover baru: foto mempelai di kartu kaca, aksen minimal di tepi |
| `dada727` | 14:17 | Kapal kecil di Cover membesar menjadi kapal Section 1 saat undangan dibuka |
| `6025f9e` | 14:22 | Kartu foto diperkecil ± 10%, jarak ke kapal / nama tamu / tombol dilonggarkan |
| `03b1940` | 14:26 | Kartu foto dilebarkan 20% (tinggi tetap) + penyesuaian otomatis nama panjang |

Tujuan: halaman depan yang **estetik, modern, tidak ramai**, layak dibagikan sebagai **story (9:16)**
dan menampilkan kedua mempelai, tanpa menghilangkan animasi kapal saat "Buka Undangan" ditekan.

---

## 1. Halaman depan (Cover) baru — `f535717`

### 1.1 Sebelum dan sesudah

| | Sebelum | Sesudah |
|---|---|---|
| Pusat tampilan | logo NA emas + "The Wedding Of" + nama (huruf script) di atas laut | **foto kedua mempelai** di kartu kaca + "THE WEDDING OF", nama, tanggal |
| Hiasan | 2 kelapa, 3 buket besar, 4 tangkai, 2 semak, 2 pita sabbe tegak yang bergeser | pita sabbe **tipis di atas & bawah**, kolom belah ketupat kecil di kiri-kanan, **buket kecil di 4 sudut** |
| Nama tamu | kartu tiket krem bersobekan, pita motif di tepi | **teks biasa** di bawah kapal |
| Kapal | besar (± 64% lebar), berlayar ke kiri saat dibuka | **kecil** di garis cakrawala (24% lebar), **membesar** jadi kapal Section 1 saat dibuka |
| Kesan | ramai, penuh ornamen | bersih, satu titik fokus |

Alasan: permintaan pemilik — bingkai ornamen dan pohon kelapa kurang disukai, ingin aksen minimalis
di sisi atas-bawah seperti referensi (cover undangan satu.love), modern, dan foto mempelai di depan.
Satu percobaan awal (jendela foto bersudut terpotong berbingkai emas + kelapa + lencana logo)
**ditolak pemilik dan tidak pernah di-commit**.

### 1.2 Aset yang dipakai di Cover

| # | Aset | File | Ukuran | Peran | Status |
|---|---|---|---|---|---|
| a | Latar laut duotone navy | `assets/img/cover-bg-navy.webp` (dari `latar0.png`) | 900×1600, 78,1 KB | latar, di bawah selaput navy tenang | lama |
| b | **Foto kedua mempelai** | `assets/img/foto-mempelai.webp` (dari `assets/source/foto-mempelai.jpg`) | 864×900, 85,3 KB | isi kartu kaca | **baru** |
| c | Pita sabbe | `assets/img/motif-border.webp` | 1642×48, 29,3 KB | pita tipis di tepi atas & bawah (diulang mendatar) | lama, dipakai ulang |
| d | **Motif belah ketupat** | `assets/svg/gen/motif-ketupat.svg` | 16×48 (tile), 0,5 KB | kolom di kiri-kanan (diulang ke bawah) | **baru** (buatan Claude) |
| e | Buket cat air (atas) | `assets/img/bloom-cascade.webp` | 380×461, 19,0 KB | sudut kiri-atas & kanan-atas (cermin) | lama, dipakai ulang |
| f | Buket cat air (bawah) | `assets/img/bloom-wide.webp` | 400×366, 21,1 KB | sudut kiri-bawah & kanan-bawah (cermin) | lama, dipakai ulang |
| g | Pinisi samping | `assets/img/pinisi-side.webp` | 680×480, 69,9 KB | kapal kecil di cakrawala; dasar animasi kapal membesar | lama, ukuran tampil diperkecil |

Kunci `CONFIG.assets` baru di `script.js`: `couplePhoto`, `motifKetupat`. Variabel CSS baru:
`--ketupat-img` (diisi di `initCover()`, di samping `--motif-img` yang sudah ada).

### 1.3 Aset yang tidak lagi dipakai di Cover

`monogram-na-gold`, `palm-lean`, `palm-curve`, `bloom-tall`, `sprig-berry`, `sprig-stem`,
`sprig-branch`, `leaf-bush`. **File-nya tetap ada dan tetap dipakai di section lain**:
`monogram-na-gold` di Section 1, Ayat, Penutup; kelapa di Penutup; sisanya di tabel bingkai bunga
(`FLORA` / `GARLANDS` di `script.js`). Tidak ada file yang dihapus.

> ⚠️ **Logo NA tidak lagi tampil di Cover.** Ini mengikuti desain minimalis, bukan permintaan
> eksplisit. Bila ingin logo kembali (mis. lencana kecil di tengah tepi atas kartu), beri tahu.

### 1.4 Struktur halaman & kelas CSS

Urutan lapisan (belakang → depan):

1. `.cover-bg` + `.cover-overlay` — latar navy, selaput tenang (gradien vertikal navy 72% → 60% → 82%,
   plus cahaya emas tipis di belakang kartu).
2. `.edge-band.is-top / .is-bottom` — pita `motif-border` setinggi 16px selebar layar; yang atas
   menghormati `safe-area-inset-top` (notch).
3. `.edge-motif.is-l / .is-r` — kolom belah ketupat, 16px lebar, tinggi 30% layar mulai 36% dari atas,
   transparansi 55%, memudar di ujung atas-bawah (mask), 3px dari tepi layar.
4. `.deco.cv-corner.c-tl / c-tr / c-bl / c-br` — buket sudut (21% lebar, maks 96px untuk atas; 27%,
   maks 120px untuk bawah). Bergoyang pelan (`sway-hang` 7,4–8,2 dtk atas; `sway-bloom` 6,2–7 dtk bawah).
5. `.cover-card` — kartu kaca navy (`rgba(20,33,61,.5)` + blur 14px, garis emas tipis, sudut 20px)
   berisi `.cc-photo` (foto) dan `.cover-names` ("THE WEDDING OF" huruf kapital Cinzel, nama dalam
   script emas, tanggal berjarak lebar).
6. `.cover-mid` + `.pinisi` — garis cakrawala tipis, cahaya keemasan, kapal 24% lebar (maks 110px)
   yang terayun pelan.
7. `.cover-bottom` — `.guest` (nama tamu sebagai teks) dan tombol "Buka Undangan".

Dihapus dari markup & CSS: kelapa (`.palm`), pita sabbe tegak (`.sabbe` + animasi `sabbe-drift`),
logo + halo (`.monogram*`), semak/tangkai/buket lama (`.leaf`, `.sprig-*`, `.bloom-*`), tiket
(`.ticket*` dengan sobekan mask), `.cover-top`.

> Nama kelas buket sudut sengaja **`.cv-corner`**, bukan `.corner`: `.corner` sudah dipakai ornamen
> sudut bingkai Ayat/Ucapan dan awalnya transparan, sehingga buket Cover ikut tak terlihat.

### 1.5 Foto: di dalam bingkai, bukan dipotong transparan

Pertanyaan pemilik: foto sebaiknya di dalam frame atau background transparan? Keputusan: **di dalam
kartu/bingkai**.

- Foto asli (1946×2000) berlatar studio ramai: payung emas bertingkat, tirai hijau, payung kertas putih.
- Detail halus sulit dipotong rapi: selendang organza tipis di tangan mempelai pria, tusuk sanggul
  berbunga di kepala mempelai wanita, anting-anting. Hasil potongan cenderung bertepi kasar.
- Jendela kartu tetap rapi bila foto diganti, dan memberi ruang nama di bawah foto.

Pengolahan foto (`tools/optimize.mjs`, job `foto-mempelai.webp`):

| Langkah | Nilai |
|---|---|
| Potong (`crop`, opsi **baru**) | awalnya `left 430, top 300, 1290×1612` (4:5); sekarang `left 350, top 300, 1548×1612` (24:25, lihat §3) |
| Ukuran keluaran | 864×900 (awalnya 720×900), batas 90 KB, hasil 85,3 KB, kualitas 82 |
| Warna | `modulate` saturasi 0,97; `tone` navy→krem `#14213D`→`#F3E3C2` jumlah **0,14** |

Tone 0,14 dipilih dari tiga pembanding (0 / 0,14 / 0,22 + saturasi lebih rendah): menghangatkan dinding
putih tanpa membuat kulit kusam. `object-position: 50% 20%` menjaga kepala tidak terpotong.

### 1.6 Berat muatan awal Cover

| | Total aset Cover |
|---|---|
| Sebelum | 335,3 KB (13 file) |
| Sesudah | **303,1 KB** (7 file, termasuk foto 85,3 KB) |

`<link rel="preload">` sekarang: `cover-bg-navy`, `foto-mempelai` (**`fetchpriority="high"`**),
`pinisi-side`, `bloom-cascade`, `bloom-wide`. Preload logo dan kelapa dicabut. Anggaran proyek
(muatan awal < 500 KB) tetap terpenuhi.

---

## 2. Kapal kecil membesar menjadi kapal Section 1 — `dada727`

Permintaan pemilik: kapal kecil di Cover nanti menjadi besar seperti ukuran di slide berikutnya.

### 2.1 Urutan saat "Buka Undangan" ditekan

| Waktu | Kejadian |
|---|---|
| 0 dtk | klik: izin gyro + musik (tetap sinkron di dalam klik, syarat iOS). `heroShip()` menyalin kapal Cover menjadi `.hero-ship` |
| 0 – 1,6 dtk | kartu foto membesar sedikit (scale 1,1) dan memudar; nama tamu & tombol turun; pita & belah ketupat memudar; buket sudut tersibak ke sudutnya; letterbox + vinyet masuk; kamera mendorong |
| 0 – 2,6 dtk | `.hero-ship` **membesar** dari posisi kapal Cover ke posisi & ukuran pinisi Section 1 |
| 2,2 dtk | tirai gelap (`#cinFade`) menutup |
| 2,8 dtk | di balik gelap: Cover disembunyikan, Section 1 dipasang |
| ± 3,9 dtk | 1,1 dtk setelah tirai mulai terangkat: salinan kapal memudar 0,6 dtk, kapal asli Section 1 tampak (tukar tanpa lompatan) |
| 7,6 dtk | scroll dibuka; menu mengambang baru muncul saat tamu menggulir ≥ 24 px |

Angka `DIM_MS 2200`, `SWAP_MS 2800`, `END_MS 7600` **tidak berubah**.

### 2.2 Cara kerja

- `heroShip()` (script.js) mengukur pinisi Cover dan pinisi `#s1 .s1-ship`, lalu membuat `<img class="hero-ship">`
  `position: fixed` (z-index 52, di atas tirai gelap yang z-index 50) dan menganimasikannya dengan
  Web Animations API (`transform`, `cubic-bezier(.45,0,.25,1)`, durasi `SWAP_MS − 200` = 2,6 dtk).
- Kapal asli Section 1 disembunyikan sementara (`.is-handoff`, opacity 0).
- Section 1 datang dengan kelas `#s1.from-cover`. Kelas ini **mematikan dua animasi intro**:
  *camera crane* dan *kapal masuk dari kanan* (`#s1.from-cover.is-intro .s1-scene, .s1-ship { animation:none }`),
  supaya kapal tidak bergerak lagi. Ombak, matahari, tirai sabbe, logo, Bismillah, salam tetap muncul berurutan.
- `prefers-reduced-motion`: `heroShip()` dilewati (tirai cepat seperti sebelumnya).

### 2.3 Hasil ukur

| Tampilan | Lebar kapal Cover → Section 1 | Selisih posisi saat tiba |
|---|---|---|
| HP 390×844 | 94 px → 273 px | 1–4 px |
| Desktop (kolom 480 px) | 111 px → 330 px | **0 px** (posisi & ukuran identik) |

---

## 3. Ukuran & jarak kartu foto — `6025f9e`, `03b1940`

### 3.1 Diperkecil ± 10% (`6025f9e`)

Agar nama tamu cukup berjarak dengan kapal dan tombol.

| Variabel / properti | Sebelum | Sesudah |
|---|---|---|
| Lebar foto (layar normal) | `min(76vw, 316px, 46svh×0,8)` | `min(68vw, 284px, 41svh×0,8)` |
| Lebar foto (layar ≤ 700 px tinggi) | `min(70vw, 280px, 40svh×0,8)` | `min(63vw, 252px, 36svh×0,8)` |
| Jarak nama tamu → tombol | 14 px (10 px di layar pendek) | **22 px** (16 px) |
| Kapal di layar pendek (≤ 700 px tinggi) | tinggi maks. 86% area kapal | **62%** |
| Lebar kartu | 320 px (HP 390) · 237 px (HP 375×667) | **289 px** · **216 px** |

Jarak tombol ke tepi bawah (52 px; 40 px di layar pendek) sudah dilonggarkan lebih dulu pada
`f535717` dan tidak berubah di sini.

### 3.2 Dilebarkan 20% (`03b1940`)

Agar nama mempelai yang panjang muat. **Lebar saja** — tinggi foto tetap, sehingga jarak yang baru
dilonggarkan di atas tidak berubah.

```
--pw0 : lebar "ala 4:5" yang dibatasi tinggi layar  → menentukan TINGGI foto (= --pw0 × 1,25)
--pw  : --pw0 × 1,2                                   → lebar foto; kartu = --pw + 24 px
```

| | HP 390×844 | HP 375×667 |
|---|---|---|
| Lebar kartu | 289 → **342 px** | 216 → **255 px** |
| Tinggi kartu | 461 px (tetap) | 357 px (tetap) |
| Kartu → kapal / kapal → nama tamu / nama tamu → tombol | 38 / 39 / 22 px | 15 / 18 / 16 px |

Karena lebar naik tapi tinggi tetap, foto dipotong ulang lebih lebar dari file asli (24:25, lihat §1.5)
agar kepala dan kaki tidak terpotong. Akibatnya sedikit lebih banyak latar studio terlihat di pinggir
foto; vinyet lembut di tepi foto menyamarkannya. Kolom belah ketupat digeser ke 3 px dari tepi layar
agar tidak tertutup kartu yang lebih lebar.

---

## 4. Nama panjang — `03b1940`

`fitCoupleNames()` (script.js, baru) bekerja dalam dua tahap, dijalankan setelah font siap dan setiap
`resize`:

1. Nama satu baris dikecilkan sampai **34 px** bila melebihi lebar kartu.
2. Bila masih tak muat, nama **dipecah dua baris** — `Nama &` / `Nama` (kelas `.is-stacked`) — dan
   dikecilkan lagi sampai **26 px**. Pengecekan baris pertama memperhitungkan tanda "&".

| Contoh uji | HP 390×844 | HP 375×667 |
|---|---|---|
| Nunu & Aldi | satu baris, 42,9 px | satu baris, 37,5 px |
| Muhammad Rizky & Siti Aisyah | dua baris, 42 px | dua baris, 31 px |
| Muhammad Rinaldi & Nurul Rasyidah | dua baris, 39 px | dua baris, 28 px |
| Muhammad Rinaldi Alfian & Nurul Rasyidah Ripuji | dua baris, 29 px | dua baris, 26 px (batas bawah) |

Semua contoh di atas muat di dalam kartu. Pada lebar kartu 342 px, nama gabungan sekitar 14 huruf
atau lebih sudah dipecah dua baris.

Di HP 375×667 dengan nama dua baris, tombol tetap di posisinya (579–627 px) dan kapal tetap terlihat
(46 px tinggi, tadinya 58 px). `fitGuestName()` (nama tamu) kini mulai dari ukuran font CSS
(24 px; 21 px di layar pendek) alih-alih angka tetap 24 px.

---

## 5. Perubahan pada alat & kode

| File | Perubahan |
|---|---|
| `tools/optimize.mjs` | opsi baru **`crop`** `{left, top, width, height}` (dipotong sebelum resize); job `foto-mempelai.webp` |
| `index.html` | markup Cover ditulis ulang; preload diperbarui |
| `style.css` | blok Cover ditulis ulang; aturan transisi pembukaan diperbarui; `.hero-ship`, `#s1.from-cover` |
| `script.js` | `heroShip()`, `fitCoupleNames()`, `fitGuestName()` (ukuran awal), `initCover()` (`--ketupat-img`), kunci `couplePhoto` & `motifKetupat`, komentar `CONFIG.assets` |
| `assets/svg/gen/motif-ketupat.svg` | baru |
| `assets/img/foto-mempelai.webp`, `assets/source/foto-mempelai.jpg` | baru (foto asli 1946×2000, 428 KB) |

## 6. Dokumen yang diperbarui

- `CLAUDE.md` — paragraf Cover, aturan animasi (pengecualian kapal), serah-terima kapal, lebar kartu & nama panjang.
- `prompt-undangan-pinisi.md` — Section 0 (Cover) ditulis ulang.
- `docs/blueprint-rewrite.md` — §0 (jumlah aset: 51 WebP, 10 SVG), §2.3, §5.1 Cover, §5.2 transisi, §8.2 tabel Cover, §8.5.
- `README.md` — jumlah aset.
- **`docs/changelog-2026-11-24.md`** — dokumen ini.

## 7. Pengujian

Dilakukan di browser bawaan (Chromium):

| Uji | Hasil |
|---|---|
| Cover 390×844 dan 375×667 (nama tamu 1 dan 2 baris) | tata letak benar, tanpa scroll ke samping |
| Nama mempelai panjang di 390 dan 375×667 | muat; tombol & kapal tetap terlihat |
| Transisi kapal di 390×844 | kapal membesar 94 → 273 px, serah-terima ke kapal asli mulus, `.hero-ship` dibersihkan |
| Posisi serah-terima di desktop (kolom 480 px) | identik (selisih 0 px) |
| Konsol browser | tanpa error |

**Belum diuji** (perlu dicek di perangkat nyata sebelum disebar):

- iPhone / Android sungguhan, terutama Safari iOS: efek blur kartu (`backdrop-filter`), gyro, musik.
- Layar yang lebih pendek dari 667 px, mis. iPhone SE generasi lama atau browser dengan bar alamat tinggi.
- Mode `prefers-reduced-motion` (jalur tanpa kapal membesar) — hanya diuji lewat pembacaan kode.
- Cross-fade kapal di desktop (geometri sudah cocok; waktunya diuji di ukuran HP saja).

## 8. Catatan & hal yang perlu dikonfirmasi

1. **Logo NA hilang dari Cover** (lihat §1.3) — konfirmasi apakah ingin dikembalikan.
2. **Foto pribadi masuk repo** (`assets/source/foto-mempelai.jpg` dan hasil WebP-nya). Pastikan repo
   GitHub **Private** dan hanya tim terkait yang diundang.
3. **Paket ekspor platform (`export/platform/`) tidak berubah dan tidak memuat Cover.** Bila tim akan
   mengadopsi Cover ke platform lain, mereka butuh `foto-mempelai.webp`, `motif-border.webp`,
   `motif-ketupat.svg`, `bloom-cascade/wide.webp` dan `cover-bg-navy.webp`; kartu kaca, pita, dan kolom
   belah ketupat dibuat dengan CSS. Pembuatan satu gambar bingkai Cover bisa ditambahkan ke
   `tools/export-platform.mjs` bila diperlukan.
4. Teks "Mohon maaf apabila ada kesalahan penulisan nama / gelar" tetap ada (kini di bawah nama tamu).

## 9. Cara mengubah / mengembalikan

| Ingin | Lakukan |
|---|---|
| Mengganti foto | timpa `assets/source/foto-mempelai.jpg`, atur `crop` di job `foto-mempelai.webp` pada `tools/optimize.mjs`, jalankan `npm run optimize` |
| Mengubah warna foto | ubah `tone.amount` (0 = tanpa warna, 0,22 = lebih navy) pada job yang sama |
| Mengubah ukuran kartu | ubah `--pw0` (menentukan tinggi) dan pengali `1.2` pada `--pw` di `.cover-card` (`style.css`) |
| Mengubah lama kapal membesar | `SWAP_MS − 200` pada `heroShip()` (script.js); jaga angka `DIM_MS/SWAP_MS/END_MS` sesuai CSS |
| Mengembalikan kapal berlayar keluar | lihat commit `f535717` (versi sebelum `dada727`) |
| Mengembalikan Cover lama | `git checkout f4e8bfb -- index.html style.css script.js tools/optimize.mjs` lalu `npm run optimize` |

## 10. Status git

5 commit di atas `origin/main` (`f4e8bfb`): 4 commit fitur di atas + 1 commit catatan ini.
**Belum di-push** saat catatan ini dibuat.

---

## Pembaruan Sesi Lanjutan — 24 November 2026 (Section 1 Redesign)

### Ringkasan

| Commit | Deskripsi |
|--------|-----------|
| `f453553` | feat(s1): redesign Section 1 header — horizontal names, label, date pill |

### Perubahan Section 1

**Sebelum:** Logo NA → Bismillah → (kapal) → Salam + kalimat undangan di bagian bawah.

**Sesudah:** Logo NA → "UNDANGAN PERNIKAHAN" (label kecil) → **Nunu & Aldi** berdampingan dalam Pinyon Script → pill tanggal kecil — semua di area atas layar (`.s1-head`). Tidak ada lagi teks bismillah, salam, dan kalimat undangan di Section 1.

### File yang diubah

| File | Perubahan |
|------|-----------|
| `index.html` | `s1-head`: hapus `s1-basmalah`, tambah `.s1-label`, `.s1-couple` (flex row), `.s1-bride-name`/`.s1-groom-name`/`.s1-amp`, `.s1-date-pill`; hapus seluruh `s1-quote` div |
| `style.css` | Kurangi `padding-top` s1-head (`13vw` → `7vw`), hapus style `.s1-basmalah/.s1-quote/.s1-greet/.s1-salam/.s1-invite`, tambah style untuk `.s1-label`, `.s1-couple`, `.s1-bride-name`, `.s1-groom-name`, `.s1-amp`, `.s1-date-pill`; retiming animasi intro (label 3.7s, nama 4.2s, tanggal 4.9s, cue 5.9s) |
| `script.js` | `initS1()`: ganti populasi `s1Basmalah/s1Salam/s1Undangan` dengan `s1Bride` ← `CONFIG.bride.panggilan`, `s1Groom` ← `CONFIG.groom.panggilan`, `s1DatePill` ← `CONFIG.tanggalPanjang` |
| `CLAUDE.md` | Perbarui deskripsi Section 1 agar mencerminkan layout baru |

### CSS baru utama

```css
.s1-label          { font-size: clamp(8.5px,2.3vw,10.5px); letter-spacing:.26em; color: var(--gold); }
.s1-couple         { display:flex; align-items:baseline; gap:.25em; flex-wrap:wrap; }
.s1-bride-name,
.s1-groom-name     { font-family:"Pinyon Script"; font-size: clamp(44px,11.5vw,58px); color: var(--cream); }
.s1-amp            { font-family:"Pinyon Script"; font-size: clamp(22px,5.5vw,28px); color: var(--gold); }
.s1-date-pill      { font-size: clamp(9px,2.4vw,11px); background: rgba(20,33,61,.5);
                     padding:4px 14px; border-radius:30px; border:1px solid rgba(226,200,143,.28); }
```

### Status git

Commit `f453553` di-push ke `origin/main`. Working tree bersih.
