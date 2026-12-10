# Test Report — Pengujian Website yajaya.store

## 1. Ringkasan

Pengujian website yajaya.store dilakukan sebagai tester eksternal
(sudut pandang pelanggan) berdasarkan test plan di `02-test-plan/`.
Eksekusi formal jalan 2–4 Des 2026: 6 test case oleh Willy (2 Des),
34 test case lewat browser (3 Des), dan 3 test case oleh user di
browser sendiri (4 Des: TC-AX02, TC-L07, TC-L08). Total yang
direncanakan: **39 test case manual** dan **10 bug** yang sudah
didokumentasikan sebelum eksekusi, plus **1 bug baru** yang ketemu
saat eksekusi, **3 bug baru** dari scan keamanan ZAP 4 Des 2026,
dan **1 bug baru** dari pemeriksaan dashboard 4 Des 2026 (BUG-15).

**Verdict: BELUM LAYAK RILIS** — tiga bug Major dari
sebelumnya masih ada (BUG-01, BUG-02, BUG-03), ditambah satu regresi
Major baru (BUG-11) dan tiga bug Major baru dari scan ZAP
(BUG-12 s.d. BUG-14: header keamanan CSP, CORS, dan
anti-clickjacking tidak dipasang) plus satu bug Major baru dari
pemeriksaan dashboard (BUG-15: form order terisi data dummy): tombol "Pesan Sekarang" di
halaman produk kini
mengarah ke halaman login, bukan ke WhatsApp, jadi jalur order utama
dari halaman produk tertutup. Perlu diperbaiki dan di-retest dulu
sebelum rilis.

Verdict ini diambil setelah seluruh test case dieksekusi dan semua bug didokumentasikan.

## 2. Ruang Lingkup

- Yang diuji: website yajaya.store multi-halaman, 19 produk,
  login Google-only, order lewat WhatsApp (tanpa cart/checkout).
- Pengujian API: terbatas — yajaya.store tidak punya API publik
  (lihat test plan §5.5). Tidak ada pengujian API terhadap
  yajaya.store di laporan ini.
- Invoice dan timeline tracking produksi belum bisa diuji karena
  keduanya baru muncul setelah ada pesanan sungguhan.
- Hasil otomatisasi (Tahap 6) ada di §5 dan hasil wawancara (Tahap 7)
  ada di §6.

## 3. Ringkasan Hasil Eksekusi

Eksekusi formal 2–4 Des 2026 (39 test case):

| | Jumlah |
|---|---|
| Test case direncanakan | 39 |
| Test case dieksekusi | 39 |
| Lolos (Pass) | 28 |
| Gagal (Fail) | 11 |
| Blocked | 0 |
| Persentase lolos | 71,8% (28 dari 39) |

Per kategori:

| Kategori | Direncanakan | Lolos | Gagal | Blocked |
|---|---|---|---|---|
| Login & register | 8 | 8 | 0 | 0 |
| Katalog & produk | 12 | 9 | 3 | 0 |
| Sablon, galeri, blog | 9 | 4 | 5 | 0 |
| Navigasi & konten | 7 | 4 | 3 | 0 |
| Performa & aksesibilitas | 3 | 3 | 0 | 0 |

Tidak ada test case yang Blocked. TC-L09 dihapus dari daftar test
case (4 Des 2026) karena butuh akun dengan peran berbeda, di luar
sudut pandang pelanggan. TC-L07 dan TC-L08 sudah lolos: dites 4 Des
2026 oleh user di browser sendiri dengan akun tes hansenfarm — login
berhasil, dashboard, tracking, form order 6 langkah, dan profil
tampil. TC-L08 lolos sebagian: bagian invoice tidak bisa dites tanpa
pesanan beneran. TC-AX02 (responsif mobile) juga sudah lolos: dites
4 Des 2026 lewat Chrome DevTools di viewport 360×800 dan 768×1024
— tampil rapi, tanpa scroll horizontal.


## 4. Ringkasan Bug

Hasil retest 3 Des 2026 terhadap 10 bug lama, plus 1 bug baru dari eksekusi, 3 bug baru dari scan ZAP 4 Des 2026, dan 1 bug baru dari pemeriksaan dashboard 4 Des 2026:

| Bug | Temuan | Severity | Hasil retest |
|---|---|---|---|
| BUG-01 | Filter galeri tidak memfilter, malah membuka lightbox | Major | Masih ada (TC-G01/G02/G04) |
| BUG-02 | Lightbox galeri rusak: overlay tembus + caption salah | Major | Masih ada (TC-G03) |
| BUG-03 | Kategori Polo Shirt di Home mengarah ke halaman login, produk polo tidak ada | Major | Masih ada (TC-NV01) |
| BUG-04 | Harga kategori Home tidak cocok dengan produk mana pun | Minor | Masih ada (TC-NV02) |
| BUG-05 | Pencarian memakai substring mentah | Minor | Masih ada (TC-K04) |
| BUG-06 | Gambar produk ilustrasi SVG generik, ada yang salah bentuk | Minor | Masih ada (TC-K12) |
| BUG-07 | Artikel blog sudah lama, dari 2024 | Cosmetic | Masih ada (TC-B02) |
| BUG-08 | Judul halaman katalog dobel | Cosmetic | Masih ada (TC-NV03) |
| BUG-09 | Footer "©2026YAJAYA STORE" tanpa spasi | Cosmetic | Sudah tidak muncul (TC-NV04 — footer kini "© 2026 YAJAYA STORE") |
| BUG-10 | Iframe peta di /kontak tampil kosong | Minor (kandidat) | Sudah tidak muncul (TC-NV05 — peta tampil lengkap) |
| BUG-11 | Tombol "Pesan Sekarang" di halaman produk mengarah ke /login, bukan WhatsApp | Major | Baru, ketemu saat eksekusi (TC-K10) |
| BUG-12 | Header Content-Security-Policy (CSP) tidak dipasang | Major | Baru, ketemu saat scan ZAP (4 Des 2026) |
| BUG-13 | Konfigurasi CORS mengizinkan semua domain (Access-Control-Allow-Origin: *) | Major | Baru, ketemu saat scan ZAP (4 Des 2026) |
| BUG-14 | Header Anti-clickjacking (X-Frame-Options) tidak dipasang | Major | Baru, ketemu saat scan ZAP (4 Des 2026) |
| BUG-15 | Form order terisi data dummy (alamat + nomor WA) yang bukan dari profil | Major | Baru, ketemu saat pemeriksaan dashboard (TC-L08, 4 Des 2026) |

BUG-11 ini regresi: di pengujian 20 Nov tombol yang sama masih
mengarah ke WhatsApp. Link WhatsApp mengambang di halaman produk
masih jalan ke wa.me, jadi pelanggan masih bisa order lewat situ —
tapi tombol utamanya tidak.

## 5. Hasil Pengujian Otomatis

- **Cypress E2E:** run pertama 3 Des 2026 14:46 WIB, 23 detik,
  15 tes — 8 lolos, 1 gagal, 6 pending (di-skip). Yang lolos:
  homepage, halaman login/register, /dashboard dilempar ke /login,
  katalog 19 produk, search "denim", filter Hoodie, link wa.me di
  halaman produk (hanya cek href-nya ada), dan rute /cart,
  /checkout, /admin yang 404. Yang gagal cuma TC-K06 sortir harga,
  dan itu masalah selector di skrip tes, bukan fiturnya: skrip lama
  mengklik teks "Harga: Rendah ke Tinggi", padahal kontrol sortirnya
  satu dropdown `<select>` dengan option bernilai `harga-asc`, dan
  harga di halaman ditulis pakai spasi ("Rp 10.000", bukan
  "Rp10.000"). Perbaikannya diterapkan 4 Des
  (`cy.get('select').select('harga-asc')` + assert "Rp 10.000"),
  lalu di-run ulang 4 Des 2026: **9 lolos, 0 gagal, 6 pending**,
  16 detik — semua spec lolos. Secara manual, sortir harga juga
  sudah Pass (TC-K06). Catatan: hasil Cypress TC-K10 hanya
  memastikan link wa.me ada di halaman, bukan tombol
  "Pesan Sekarang"-nya — jadi hasil itu tidak membantah BUG-11.
- **JMeter:** sudah jalan di laptop 4 Des 2026 — empat skenario,
  semuanya baca-saja (GET) ke Home, Katalog, Sablon; total 1.380
  sampel, semuanya HTTP 200, 0 error, semuanya di bawah batas
  5.000 ms (TC-PF04): baseline 10 user (30 sampel, rata-rata
  159 ms, paling lambat 830 ms), load 50 user (150 sampel,
  rata-rata 66 ms, paling lambat 583 ms), stress 200 user
  (600 sampel, rata-rata 61 ms, paling lambat 423 ms), spike
  200 user dalam 10 detik (600 sampel, rata-rata 61 ms, paling
  lambat 443 ms; throughput 59,8 request/detik). Catatan: load
  dan stress dijalankan di batas bawah rentang test plan §5.2
  (50 dari 50–100, 200 dari 200–500); stress 500 user belum
  dicoba. Di VM ini JMeter tetap tidak bisa jalan (sampler
  HTTP-nya mengabaikan semua konfigurasi proxy — 3 run × 30
  sampel, semuanya error).
- **OWASP ZAP (DAST):** sudah jalan di laptop 4 Des 2026 (ZAP desktop
  2.17.1, Automated Scan: spider + active scan, tanpa login dan tanpa
  submit form): 6 alert — 0 High, 3 Medium, 1 Low, 2 Informational.
  Tiga Medium jadi bug baru: BUG-12 (header CSP tidak dipasang),
  BUG-13 (CORS `Access-Control-Allow-Origin: *` di file font dan
  favicon), BUG-14 (header Anti-clickjacking tidak dipasang). Low
  (X-Content-Type-Options tidak dipasang) dan 2 Informational
  (aturan cache, respon dari cache) dicatat sebagai catatan, bukan
  bug. Tidak ada SQL injection, XSS aktif, atau kebocoran data yang
  terdeteksi.
- **HTTP smoke test:** 5 dari 5 lolos (30 Nov 2026 — homepage 200,
  835 ms). Hasil manual TC-PF04 juga mendukung: semua halaman HTTP
  200 dan render sekitar 1–2 detik di desktop.

## 6. Wawancara

**Blocked.** Sampai jendela Tahap 7 tutup (2 Des 2026) belum ada
narasumber QA/tester berpengalaman minimal 3 tahun yang ditemukan,
jadi bagian ini tidak diisi dari hasil wawancara dan tidak dikarang.

## 7. Kesimpulan dan Rekomendasi

- **Kesimpulan:** website belum layak rilis. Dari 39 test case,
  28 lolos (71,8%), 11 gagal, 0 Blocked. Delapan dari sepuluh bug
  lama masih ada, dan ada satu regresi Major baru (BUG-11) plus tiga
  bug Major baru dari scan ZAP (BUG-12 s.d. BUG-14) plus satu bug
  Major baru dari pemeriksaan dashboard (BUG-15).
  Dua bug lama sudah tidak muncul lagi (BUG-09 footer, BUG-10 peta).
- **Rekomendasi buat pemilik website** (urut dari yang paling
  mengganggu pelanggan dulu): perbaiki tombol "Pesan Sekarang"
  supaya kembali mengarah ke WhatsApp (BUG-11); perbaiki filter
  dan lightbox galeri (BUG-01, BUG-02); perbaiki kartu kategori
  Polo Shirt di Home supaya mengarah ke katalog, bukan ke halaman
  login (BUG-03); hapus data dummy yang terisi sendiri di form order
  (BUG-15); pasang header keamanan CSP, CORS, dan
  anti-clickjacking (BUG-12 s.d. BUG-14). Setelah itu, lanjut ke
  BUG-04, BUG-05, dan BUG-06, lalu perbaiki artikel blog lama dan
  judul katalog dobel (BUG-07, BUG-08).
- **Keterbatasan pengujian:** tidak ada pengujian API (§5.5 test
  plan); invoice dan tracking produksi belum bisa diuji tanpa
  pesanan sungguhan (jadi bagian invoice di TC-L08 tetap belum
  terverifikasi); TC-L09 dihapus dari daftar test case karena butuh
  akun dengan peran berbeda, di luar sudut pandang pelanggan;
  JMeter dan ZAP tidak
  bisa dijalankan di mesin ini (keduanya sudah dijalankan di
  laptop — lihat §5); wawancara Blocked karena belum ada
  narasumber.
