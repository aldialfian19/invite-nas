# Satu Pelayaran — Desain Undangan Digital Nunu & Aldi

Desain undangan pernikahan digital bertema pelayaran pinisi Bugis (19 Desember 2026, Palopo).
Situs statis HTML/CSS/JS tanpa framework, mobile-first.

## Untuk tim yang mengadopsi desain

Baca **[docs/blueprint-rewrite.md](docs/blueprint-rewrite.md)**, mulai dari §0.

| Ambil | Isi |
|---|---|
| **`export/platform/`** | paket utama: 18 WebP siap unggah — bingkai per halaman, pembatas bunga, latar, bingkai potret |
| **`assets/img/`** | 51 WebP yang dipakai situs (foto mempelai, logo, pinisi, mempelai, rumah adat, potongan bunga satuan) |
| **`assets/svg/gen/`** | 10 SVG (kipas, ornamen sudut, motif belah ketupat, tirai sabbe, mercusuar, peti, ombak) |

| Tidak perlu diambil | Isi |
|---|---|
| `assets/source/` | master PNG resolusi penuh (± 93 MB), hanya untuk membuat ulang gambar |
| `tools/`, `package.json` | script pembuat gambar & backend ucapan |
| `prompt-undangan-pinisi.md`, `CLAUDE.md` | arsip spesifikasi & catatan pengembang |
| `docs/changelog-*.md` | catatan perubahan per hari (terbaru: [24 Nov 2026](docs/changelog-2026-11-24.md) — Cover baru, kapal membesar) |

## Melihat desain aslinya

```bash
npx serve .
```

Buka `http://localhost:3000/?to=Nama+Tamu` dalam mode tampilan ponsel, lalu tekan **Buka Undangan**.
Data isi (nama, tanggal, lokasi, dll.) ada di objek `CONFIG` di awal `script.js`.

## Membuat ulang gambar (opsional)

```bash
npm install
npm run assets            # potong lembar bunga + optimasi assets/source → assets/img
npm run export:platform   # susun ulang paket export/platform
```
