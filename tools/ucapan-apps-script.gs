/**
 * Penyimpan "Berikan Ucapan" untuk undangan — Google Apps Script (gratis, tanpa server).
 *
 * Cara pasang (±5 menit):
 *  1. Buat Google Sheet baru, mis. "Ucapan Nunu & Aldi". Baris 1 boleh dikosongkan.
 *  2. Menu Ekstensi → Apps Script. Hapus isi Code.gs, tempel seluruh file ini, Simpan.
 *  3. Terapkan → Deployment baru → jenis "Aplikasi web".
 *       Jalankan sebagai: Saya        Siapa yang memiliki akses: Siapa saja
 *     Klik Terapkan, izinkan aksesnya, lalu salin URL yang berakhiran /exec.
 *  4. Tempel URL itu ke CONFIG.ucapan.endpoint di script.js.
 * Setelah mengubah file ini, terapkan ulang (Kelola deployment → Edit → Versi baru).
 *
 * GET  → daftar ucapan terbaru (JSON, terbaru dulu)
 * POST → body JSON {nama, hadir, ucapan} ditambahkan sebagai baris baru
 * Untuk menyembunyikan ucapan yang tidak pantas, hapus barisnya di Sheet.
 */
const MAX_ROWS = 300;

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const rows = sheet.getDataRange().getValues()
    .filter((r) => r[1] && r[3])                  // [waktu, nama, hadir, ucapan]
    .slice(-MAX_ROWS)
    .reverse()
    .map((r) => ({ waktu: r[0], nama: String(r[1]), hadir: String(r[2]), ucapan: String(r[3]) }));
  return ContentService.createTextOutput(JSON.stringify(rows))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  const clean = (v, n) => String(v || "").replace(/^[=+\-@]/, "'$&").slice(0, n); // cegah formula
  const nama = clean(d.nama, 60), ucapan = clean(d.ucapan, 500);
  if (!nama || !ucapan) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
      .appendRow([new Date(), nama, clean(d.hadir, 20), ucapan]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
