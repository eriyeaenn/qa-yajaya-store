# Test Report — Pengujian Website yajaya.store

## 1. Ringkasan

Pengujian website yajaya.store dilakukan sebagai tester eksternal
(sudut pandang pelanggan) berdasarkan test plan di `02-test-plan/`.
Total yang direncanakan: **40 test case manual** (`03-test-cases/`)
dan **10 bug** yang sudah didokumentasikan (`06-bug-reports/`).

**Verdict: BELUM DITENTUKAN** — verdict akhir ditulis setelah
eksekusi formal selesai dan hasilnya masuk log di
`04-manual-testing/`.

## 2. Ruang Lingkup

- Yang diuji: website yajaya.store multi-halaman, 19 produk,
  login Google-only, order lewat WhatsApp (tanpa cart/checkout).
- Pengujian API: terbatas — yajaya.store tidak punya API publik
  (lihat test plan §5.5). Tidak ada pengujian API terhadap
  yajaya.store di laporan ini.
- Invoice dan timeline tracking produksi belum bisa diuji karena
  keduanya baru muncul setelah ada pesanan sungguhan.
- Wawancara narasumber (Tahap 7) dan otomatisasi (Tahap 6) hasilnya
  diisi di sini setelah dijalankan; kalau belum dapat narasumber,
  ditulis `Blocked`, bukan dikarang.

## 3. Ringkasan Hasil Eksekusi

> ISI SETELAH EKSEKUSI 2–4 DES 2026. Angka di bawah ini contoh
> format, bukan hasil.

| | Jumlah |
|---|---|
| Test case direncanakan | 40 |
| Test case dieksekusi | _(diisi)_ |
| Lolos (Pass) | _(diisi)_ |
| Gagal (Fail) | _(diisi)_ |
| Blocked | _(diisi)_ |
| Persentase lolos | _(diisi)_ |

Per kategori (diisi setelah eksekusi):

| Kategori | Direncanakan | Lolos | Gagal | Blocked |
|---|---|---|---|---|
| Login & dashboard | _(diisi)_ | | | |
| Katalog & produk | _(diisi)_ | | | |
| Order via WhatsApp | _(diisi)_ | | | |
| Lainnya | _(diisi)_ | | | |

Catatan: TC-L09 "Beda admin dan customer" masih berstatus Blocked
di test case. Keputusan hapus atau dipertahankan belum dibuat —
kalau dihapus, total test case jadi 39 dan angka di tabel ini
ikut berubah.

## 4. Ringkasan Bug

10 bug sudah didokumentasikan sebelum eksekusi formal, lengkap
dengan langkah reproduksi dan severity:

| Bug | Temuan | Severity |
|---|---|---|
| BUG-01 | Filter galeri tidak memfilter, malah membuka lightbox | Major |
| BUG-02 | Lightbox galeri rusak: overlay tembus + caption salah | Major |
| BUG-03 | Kategori Polo Shirt di Home mengarah ke halaman login, produk polo tidak ada | Major |
| BUG-04 | Harga kategori Home tidak cocok dengan produk mana pun | Minor |
| BUG-05 | Pencarian memakai substring mentah | Minor |
| BUG-06 | Gambar produk ilustrasi SVG generik, ada yang salah bentuk | Minor |
| BUG-07 | Artikel blog sudah lama, dari 2024 | Cosmetic |
| BUG-08 | Judul halaman katalog dobel | Cosmetic |
| BUG-09 | Footer "©2026YAJAYA STORE" tanpa spasi | Cosmetic |
| BUG-10 | Iframe peta di /kontak tampil kosong | Minor (kandidat) |

> ISI SETELAH RETEST 2–4 DES: kolom status retest per bug
> (masih ada / sudah tidak muncul), ditambah bug baru kalau ada
> yang ketemu saat eksekusi formal.

## 5. Hasil Pengujian Otomatis

> ISI SETELAH TAHAP 6 (30 Nov–2 Des).

- Cypress E2E: _(belum dijalankan)_
- JMeter: _(belum dijalankan)_
- OWASP ZAP (DAST): _(belum dijalankan)_
- HTTP smoke test: 5 dari 5 lolos (sudah jalan sebelum Tahap 6).

## 6. Wawancara

> ISI SETELAH TAHAP 7 (30 Nov–2 Des). Narasumber masih dicari.
> Kalau belum dapat, tulis `Blocked` di sini.

## 7. Kesimpulan dan Rekomendasi

> DITULIS TERAKHIR, setelah semua hasil masuk.

- Kesimpulan: _(diisi)_
- Rekomendasi buat pemilik website: _(diisi, berdasarkan bug
  Major dulu — BUG-01, BUG-02, BUG-03)_
- Keterbatasan pengujian: _(diisi — API §5.5, invoice, tracking,
  wawancara kalau Blocked)_
