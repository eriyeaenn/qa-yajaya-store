# Log Eksekusi Formal — yajaya.store

- Website: yajaya.store (multi-halaman, 19 produk, login Google-only,
  order lewat WhatsApp, tanpa cart/checkout)
- Tester: Kelompok 9 — Willy (2 Des, 6 kasus) + eksekusi browser (3 Des, 34 kasus) + user (4 Des, 3 kasus)
- Tanggal eksekusi: 2–4 Des 2026
- Perangkat / browser: 2 Des — Chrome 158.0.8127.37, Windows 11, viewport 1593x1189 (Willy). 3 Des — Chrome device browser, Windows (eksekusi browser). 4 Des — Chrome DevTools (device toolbar 360×800 dan 768×1024), Windows (user)
- Acuan: test case di `03-test-cases/test-cases-manual.md` (40 test case),
  bug di `06-bug-reports/bug-reports.md` (BUG-01 s.d. BUG-10)
- Status yang dipakai: Pass / Fail / Blocked. Kalau Fail, tulis ID bug
  di kolom Bug (bug lama atau BUG-baru kalau temuannya belum ada).

## Sebelum mulai

- [x] Login dulu sebagai akun tes "hansenfarm" (Google) untuk TC-L07,
  TC-L08, dan form order — jangan pakai akun pribadi.
- [ ] Untuk TC-K10, cek href wa.me saja — JANGAN kirim pesan WhatsApp.
- [ ] Invoice dan tracking produksi baru muncul setelah ada pesanan
  sungguhan, jadi TC-L08 bagian invoice tetap tidak bisa diuji penuh
  tanpa pesanan — tulis apa adanya di catatan.
- [ ] Siapkan screenshot untuk tiap hasil Fail, sebagai bukti retest.
- [ ] TC-L09 tetap Blocked (butuh akun admin, di luar sudut pandang
  pelanggan) — jangan diisi Pass/Fail tanpa akun itu.

## Ringkasan (diisi setelah semua selesai)

| | Jumlah |
|---|---|
| Test case direncanakan | 40 |
| Test case dieksekusi | 40 |
| Lolos (Pass) | 28 |
| Gagal (Fail) | 11 |
| Blocked | 1 |
| Persentase lolos | 70% (28 dari 40) |

## A. Login & register Google-only

| ID | Judul | Hasil yang diharapkan | Hasil awal 20 Nov | Hasil aktual | Status | Bug | Catatan |
|---|---|---|---|---|---|---|---|
| TC-L01 | Halaman login | Judul "Masuk ke Akun Anda", tombol "Lanjutkan dengan Google" | PASS | Judul 'Masuk ke Akun Anda', tombol 'Lanjutkan dengan Google' tampil | Pass |  |  |
| TC-L02 | Halaman register | Judul "Daftar Akun Baru", tombol "Daftar Cepat dengan Google", 3 keuntungan tertulis | PASS | Judul 'Daftar Akun Baru', tombol 'Daftar Cepat dengan Google', 3 keuntungan tertulis | Pass |  |  |
| TC-L03 | Tidak ada kolom email/password | Tidak ada kolom isian, tidak ada lupa password | PASS — memang tidak ada kolomnya | Tidak ada kolom isian, tidak ada lupa password | Pass |  |  |
| TC-L04 | Tidak ada akun demo | Tidak ada akun demo yang ditampilkan | PASS — tidak ada | Tidak ada akun demo yang ditampilkan | Pass |  |  |
| TC-L05 | Rute terkunci /dashboard | Dilempar ke /login setelah spinner "Memuat portal dashboard…" | PASS | Dilempar ke /login, pesan 'Sesi tidak aktif...' tampil (spinner tidak sempat tercapture, redirect langsung) | Pass |  |  |
| TC-L06 | Rute terkunci /dashboard/pesanan/baru | Pesan "Sesi tidak aktif. Silakan masuk untuk mengakses halaman ini." lalu ke /login | PASS | Pesan 'Sesi tidak aktif. Silakan masuk untuk mengakses halaman ini.' lalu tampil form login | Pass |  |  |
| TC-L07 | Login Google (butuh akun asli) | Dialihkan ke Google, setelah berhasil kembali ke situs sebagai pengguna login | PASS — login berhasil, akun tes "hansenfarm" | Login berhasil, kembali ke situs sebagai hansenfarm (Customer Terverifikasi) — header tampil "hansenfarm" | Pass |  | Diuji 4 Des 2026 oleh user di browser sendiri (akun tes hansenfarm, bukan akun pribadi); bukti: testing-evidence/TC-L07-*.png |
| TC-L08 | Dashboard setelah login | Dashboard tampil, ada tracking pesanan dan invoice | PASS (sebagian) — dashboard dan tracking tampil; invoice belum bisa dicek tanpa pesanan | Dashboard tampil (Ringkasan: semua statistik 0, "Belum ada pesanan aktif"); Tracking & Riwayat Pesanan tampil (kosong, "Tidak ada pesanan yang sesuai"); form Order Sablon Custom 6 langkah tampil lengkap; Profil tampil; invoice tidak bisa dicek tanpa pesanan beneran | Pass |  | Diuji 4 Des 2026 oleh user; bukti: testing-evidence/TC-L08-*.png. Bagian invoice tetap tidak terverifikasi. Form order ketahuan terisi data dummy — lihat BUG-15. |
| TC-L09 | Beda admin dan customer | Tampilan dan menu berbeda sesuai peran | BLOCKED — butuh akun admin | | Blocked | | Jangan diubah tanpa akun admin |

## B. Katalog & halaman detail produk

| ID | Judul | Hasil yang diharapkan | Hasil awal 20 Nov | Hasil aktual | Status | Bug | Catatan |
|---|---|---|---|---|---|---|---|
| TC-K01 | Jumlah produk | 19 produk di /katalog | PASS | 19 produk tampil | Pass | | 2 Des 2026, bukti evidence/TC-K01-katalog.png |
| TC-K02 | Harga dan diskon | Harga jual, harga coret, dan persen diskon konsisten (dihitung ulang) | PASS — persen diskon cocok semua | 10 kartu diskon dihitung ulang cocok semua (cth. Rp385.000→Rp300.000 = −22%, Rp135.000→Rp100.000 = −26%) | Pass |  |  |
| TC-K03 | Search "denim" | Hanya Celana Denim | PASS | Hanya Celana Denim tampil | Pass | | 2 Des 2026, bukti evidence/TC-K03-search-denim.png |
| TC-K04 | Search "polo" | Tidak ada kaos polo; kalau menampilkan Kaos Polos, itu karena substring | FAIL — kandidat BUG-05: hasilnya 2 produk Kaos Polos | Menampilkan 2 produk, keduanya Kaos Polos (substring "Polos") | Fail | BUG-05 |  |
| TC-K05 | Filter kategori Hoodie | 1 produk | PASS | 1 produk | Pass | | 2 Des 2026, bukti evidence/TC-K05-filter-hoodie.png |
| TC-K06 | Sortir harga rendah ke tinggi | Urutan Rp10.000, Rp40.000, Rp50.000, Rp100.000… | PASS | Urutan Rp10.000, Rp40.000, Rp50.000, Rp100.000… | Pass | | 2 Des 2026, bukti evidence/TC-K06-sort-harga.png |
| TC-K07 | Sortir Populer/Terbaru/Terlaris | Urutan berubah sesuai kriteria | Belum diuji | Urutan berubah per kriteria; Terlaris urut terjual turun (DTF 4,9rb, Kaos 30s 1,2rb, Kaos 24s 820, Hoodie 610, Denim 290) | Pass |  |  |
| TC-K08 | Detail kaos-30s | 26 warna, ukuran S–XXXL, Rp40.000, rating 4.9, 842 penilaian, 1.2rb terjual | PASS | 26 warna, S–XXXL, Rp40.000, 4.9, 842 penilaian, 1,2rb terjual | Pass |  |  |
| TC-K09 | Detail hoodie | 5 warna, ukuran M–XXXL (tanpa S), Rp125.000, rating 4.9, 238 penilaian, 610 terjual | PASS | 5 warna, M–XXXL (tanpa S), Rp125.000, 4.9, 238 penilaian, 610 terjual (gambar gagal, lihat TC-K12) | Pass |  |  |
| TC-K10 | Tombol Pesan Sekarang | Mengarah ke wa.me/628568703266 (jangan dikirim) | PASS | Tombol JS tanpa href; klik mengarah ke /login?next=/produk/kaos-30s, bukan wa.me | Fail | BUG-11 | Regresi dari 20 Nov (dulu Pass); link WA mengambang masih ke wa.me/628568703266 |
| TC-K11 | Link Beli di Shopee | Mengarah ke shopee.co.id/yajaya.id | PASS | Href https://shopee.co.id/yajaya.id#product_list | Pass |  |  |
| TC-K12 | Gambar produk | Gambar sesuai bentuk produk, bukan ilustrasi generik | FAIL — kandidat BUG-06: gambar Hoodie kaos lengan pendek berkerudung | Gambar Hoodie masih kaos lengan pendek berkerudung (SVG); /produk/sablon-dtf-satuan pakai ilustrasi 'Sablon Plastisol' | Fail | BUG-06 |  |

## C. Sablon, galeri, blog

| ID | Judul | Hasil yang diharapkan | Hasil awal 20 Nov | Hasil aktual | Status | Bug | Catatan |
|---|---|---|---|---|---|---|---|
| TC-SB01 | Kalkulator DTF Logo x3 | Total Rp30.000 | PASS | Total Rp30.000 | Pass | | 2 Des 2026, bukti evidence/TC-SB01-kalkulator-dtf.png |
| TC-SB02 | Kalkulator DTF A4 x3 | Total Rp75.000 | PASS | Total Rp75.000 (Rp25.000 x 3) | Pass |  |  |
| TC-SB03 | Tabel pricelist DTF | Logo 10rb, A6+ 15rb, A5 20rb, A4 25rb, A3 40rb | PASS | Logo Rp10.000, A6+ Rp15.000, A5 Rp20.000, A4 Rp25.000, A3 Rp40.000 | Pass |  |  |
| TC-G01 | Filter galeri Komunitas | Grid hanya menampilkan item Komunitas | FAIL — kandidat BUG-01: malah membuka lightbox | Klik filter membuka lightbox; grid tetap 8 item | Fail | BUG-01 |  |
| TC-G02 | Filter galeri Sekolah | Grid hanya menampilkan item Sekolah | FAIL — kandidat BUG-01: membuka lightbox Merchandise Event | Membuka lightbox 'Merchandise Event' caption 'Seragam sekolah custom' | Fail | BUG-01 |  |
| TC-G03 | Lightbox galeri | Overlay menutupi halaman, caption sesuai gambar | FAIL — kandidat BUG-02: overlay tembus, caption salah | Overlay semi-transparan (halaman tembus, judul tumpang tindih); caption tidak cocok (Sablon Plastisol → 'Kaos komunitas custom design') | Fail | BUG-02 |  |
| TC-G04 | Tombol reset filter galeri | Ada tombol reset ke semua item | FAIL — kandidat BUG-01: tidak ada tombol reset | Tidak ada tombol reset 'Semua'; ada tombol Event dan Sablon ganda | Fail | BUG-01 |  |
| TC-B01 | Daftar blog | 4 artikel, ada estimasi waktu baca | PASS | 4 artikel, estimasi baca 5, 6, 4, 3 menit | Pass |  |  |
| TC-B02 | Tanggal artikel blog | Tanggal terbit ditampilkan dan masih relevan | FAIL — kandidat BUG-07: artikel dari 2024 | Artikel /blog/perbedaan-cotton-combed-20s-24s-30s bertanggal 15 Nov 2024 | Fail | BUG-07 |  |

## D. Navigasi & konten

| ID | Judul | Hasil yang diharapkan | Hasil awal 20 Nov | Hasil aktual | Status | Bug | Catatan |
|---|---|---|---|---|---|---|---|
| TC-NV01 | Kategori Polo Shirt di Home | Mengarah ke katalog atau produk polo | FAIL — kandidat BUG-03: mengarah ke /dashboard/pesanan/baru lalu /login, produk polo tidak ada | Klik kartu ke /dashboard/pesanan/baru lalu /login; tidak ada produk polo | Fail | BUG-03 |  |
| TC-NV02 | Harga kategori Hoodie & Jacket | "Mulai Rp155.000" cocok dengan produk termurah kategori itu | FAIL — kandidat BUG-04: hoodie Rp125.000, jaket termurah Rp300.000 | Kartu 'Mulai Rp155.000'; Hoodie Rp125.000, jaket termurah Rp300.000; tidak ada produk Rp155.000 | Fail | BUG-04 |  |
| TC-NV03 | Judul halaman katalog | Nama toko cukup sekali | FAIL — kandidat BUG-08: "… \ | Title 'Katalog Produk & Apparel / YAJAYA STORE / YAJAYA STORE' | Fail | BUG-08 |  |
| TC-NV04 | Footer | "© 2026 YAJAYA STORE" | FAIL — kandidat BUG-09: tertulis "©2026YAJAYA STORE" | Footer tampil '© 2026 YAJAYA STORE — All rights reserved.' | Pass | BUG-09 |  |
| TC-NV05 | Peta di /kontak | Peta lokasi toko tampil | FAIL (kandidat) — BUG-10: iframe tampil kosong | Google Maps tampil lengkap, pin 'Kaos sablon satuan (yajaya)', rating 5.0, 29 ulasan | Pass | BUG-10 |  |
| TC-NV06 | Rute /cart, /checkout, /admin | 404 yang jelas, atau dialihkan ke halaman yang ada | PASS — ketiganya 404 Next.js | Ketiganya 404 Next.js 'This page could not be found.' | Pass |  |  |
| TC-NV07 | Sitemap | Ada, memuat 7 halaman utama, 19 produk, 4 blog | PASS — lastmod 20 Nov 2026 | Sitemap ada, memuat 7 halaman utama, 19 produk, 4 blog | Pass | | 2 Des 2026, bukti evidence/TC-NV07-sitemap.png |

## E. Performa & aksesibilitas

| ID | Judul | Hasil yang diharapkan | Hasil awal 20 Nov | Hasil aktual | Status | Bug | Catatan |
|---|---|---|---|---|---|---|---|
| TC-PF03 | Load hero Home | Foto hero tampil cepat, tidak kosong gelap lama | _(tidak tercatat 20 Nov)_ | Foto hero tampil langsung saat load, tidak kosong gelap lama | Pass |  |  |
| TC-PF04 | Load homepage | HTTP 200, <5 dtk di desktop | _(tidak tercatat 20 Nov; smoke 30 Nov: homepage 200, 835 ms)_ | Home dan semua halaman HTTP 200, render ~1–2 dtk di desktop | Pass |  |  |
| TC-AX02 | Responsif mobile | Tampil rapi di viewport 360px dan 768px | BELUM DIUJI — wajib diuji terpisah | Tampil rapi di 360×800 dan 768×1024 (Home, Katalog, halaman produk); tidak ada scroll horizontal, teks/tombol tidak kepotong; baris kategori Katalog bisa di-scroll ke samping | Pass |  | Diuji 4 Des 2026 oleh user lewat Chrome DevTools (device toolbar); bukti: testing-evidence/TC-AX02-*.png |

## Retest bug (BUG-01 s.d. BUG-10)

Diisi setelah eksekusi formal — satu baris per bug, bukan per test case.

| Bug | Severity | Masih ada / Sudah tidak muncul | Bukti (screenshot / catatan) |
|---|---|---|---|
| BUG-01 | Major | Masih ada | TC-G01/G02/G04, 3 Des 2026 |
| BUG-02 | Major | Masih ada | TC-G03, 3 Des 2026 |
| BUG-03 | Major | Masih ada | TC-NV01, 3 Des 2026 |
| BUG-04 | Minor | Masih ada | TC-NV02, 3 Des 2026 |
| BUG-05 | Minor | Masih ada | TC-K04, 3 Des 2026 |
| BUG-06 | Minor | Masih ada | TC-K12, 3 Des 2026 |
| BUG-07 | Cosmetic | Masih ada | TC-B02 (15 Nov 2024), 3 Des 2026 |
| BUG-08 | Cosmetic | Masih ada | TC-NV03, 3 Des 2026 |
| BUG-09 | Cosmetic | Sudah tidak muncul | TC-NV04, 3 Des 2026 — footer tampil '© 2026 YAJAYA STORE' |
| BUG-10 | Minor (kandidat) | Sudah tidak muncul | TC-NV05, 3 Des 2026 — peta tampil lengkap |

## Bug baru (kalau ketemu saat eksekusi)

| ID | Temuan | Langkah reproduksi | Severity | Test case terkait |
|---|---|---|---|---|
| BUG-11 | Tombol "Pesan Sekarang" di halaman produk mengarah ke /login, bukan WhatsApp | Klik tombol di /produk/kaos-30s (tombol JS tanpa href) → redirect ke /login?next=/produk/kaos-30s | Major | TC-K10 | |
