Panduan Wawancara QA / Tester Berpengalaman (≥3 tahun)
Tujuan: validasi profesional atas temuan testing yajaya.store + praktik QA di industri. Format: online (Google Meet/Zoom/WA call) atau offline. Durasi target 30-45 menit. Rekam hanya dengan izin.

Kriteria narasumber (cek sebelum wawancara)
Pengalaman QA / Software Tester minimal 3 tahun (minta bukti: LinkedIn / CV / portofolio — jangan catat data sensitif di repo publik)
Pernah menguji website / e-commerce (lebih baik) atau aplikasi web
Pernah memakai black-box + white-box/grey-box dan/atau testing otomatis
Bersedia namanya dicantumkan di laporan (atau anonim — sepakati di awal)
Daftar pertanyaan (semi-terstruktur)
A. Profil & pengalaman
Sudah berapa lama bekerja sebagai QA/tester, dan di perusahaan/proyek apa saja?
Jenis aplikasi apa yang paling sering diuji (web/mobile/API)? Pernah e-commerce?
Tool apa yang dipakai sehari-hari (mis. Selenium/Playwright/Cypress, Postman, Jira, TestRail)?
B. Metode & standar
Dalam proyek nyata, kapan memakai black-box vs white-box vs grey-box? Beri contoh.
Apakah tim Anda memakai standar seperti ISO/IEC/IEEE 29119 atau ISO/IEC 25010? Kalau ya, bagian mana yang benar-benar dipakai — dan kalau tidak, kenapa?
Bagaimana Anda menentukan test case cukup (coverage, risk-based, atau berdasarkan waktu)?
C. Manual vs otomatis
Kapan testing manual lebih tepat daripada otomatis, dan sebaliknya?
Berapa persen test case yang biasanya diotomatisasi di proyek Anda? Apa kendalanya?
Tool otomatis apa yang Anda rekomendasikan untuk website katalog seperti yajaya.store, dan kenapa?
D. Validasi temuan kami (tunjukkan bug report)
Dari temuan ini, mana yang menurut Anda Critical/Major/Minor — dan kenapa? (BUG-01 filter galeri membuka lightbox, BUG-02 lightbox rusak, BUG-03 kategori Polo Shirt mengarah ke login, BUG-04 harga kategori Home tidak cocok)
Apakah ada temuan yang menurut Anda bukan bug, melainkan keterbatasan desain? Mana?
Perbaikan apa yang paling prioritas untuk pemilik toko?
E. Penutup
Satu saran terpenting untuk mahasiswa yang baru belajar QA?
Apakah ada dokumen/contoh test plan yang boleh dijadikan referensi (tanpa data rahasia perusahaan)?
Setelah wawancara
Isi interview-transcript.md: tanggal, durasi, media, identitas narasumber (sesuai izin), ringkasan jawaban per nomor, kutipan penting, dan kesimpulan validasi.
Jangan cantumkan: gaji, data internal perusahaan, password, atau informasi rahasia lainnya.
Minta narasumber mengonfirmasi ringkasan sebelum dimasukkan ke laporan akhir.
Status
Kandidat narasumber dicari — BELUM ADA (butuh nama/kontak dari user atau pencarian LinkedIn/komunitas)
Jadwal wawancara — BELUM
Transkrip — BELUM Ketik persis ini di kotak nama file: 08-test-report/test-report.md Pesan commit: Tambah kerangka test report di folder 08-test-report Isi:
Test Report — Pengujian Website yajaya.store
1. Ringkasan
Pengujian website yajaya.store dilakukan sebagai tester eksternal (sudut pandang pelanggan) berdasarkan test plan di 02-test-plan/. Total yang direncanakan: 40 test case manual (03-test-cases/) dan 10 bug yang sudah didokumentasikan (06-bug-reports/).

Verdict: BELUM DITENTUKAN — verdict akhir ditulis setelah eksekusi formal selesai dan hasilnya masuk log di 04-manual-testing/.

2. Ruang Lingkup
Yang diuji: website yajaya.store multi-halaman, 19 produk, login Google-only, order lewat WhatsApp (tanpa cart/checkout).
Pengujian API: terbatas — yajaya.store tidak punya API publik (lihat test plan §5.5). Tidak ada pengujian API terhadap yajaya.store di laporan ini.
Invoice dan timeline tracking produksi belum bisa diuji karena keduanya baru muncul setelah ada pesanan sungguhan.
Wawancara narasumber (Tahap 7) dan otomatisasi (Tahap 6) hasilnya diisi di sini setelah dijalankan; kalau belum dapat narasumber, ditulis Blocked, bukan dikarang.
3. Ringkasan Hasil Eksekusi
ISI SETELAH EKSEKUSI 2–4 DES 2026. Angka di bawah ini contoh format, bukan hasil.

Jumlah
Test case direncanakan	40
Test case dieksekusi	(diisi)
Lolos (Pass)	(diisi)
Gagal (Fail)	(diisi)
Blocked	(diisi)
Persentase lolos	(diisi)
Per kategori (diisi setelah eksekusi):

Kategori	Direncanakan	Lolos	Gagal	Blocked
Login & dashboard	(diisi)			
Katalog & produk	(diisi)			
Order via WhatsApp	(diisi)			
Lainnya	(diisi)			
Catatan: TC-L09 "Beda admin dan customer" masih berstatus Blocked di test case. Keputusan hapus atau dipertahankan belum dibuat — kalau dihapus, total test case jadi 39 dan angka di tabel ini ikut berubah.

4. Ringkasan Bug
10 bug sudah didokumentasikan sebelum eksekusi formal, lengkap dengan langkah reproduksi dan severity:

Bug	Temuan	Severity
BUG-01	Filter galeri tidak memfilter, malah membuka lightbox	Major
BUG-02	Lightbox galeri rusak: overlay tembus + caption salah	Major
BUG-03	Kategori Polo Shirt di Home mengarah ke halaman login, produk polo tidak ada	Major
BUG-04	Harga kategori Home tidak cocok dengan produk mana pun	Minor
BUG-05	Pencarian memakai substring mentah	Minor
BUG-06	Gambar produk ilustrasi SVG generik, ada yang salah bentuk	Minor
BUG-07	Artikel blog sudah lama, dari 2024	Cosmetic
BUG-08	Judul halaman katalog dobel	Cosmetic
BUG-09	Footer "©2026YAJAYA STORE" tanpa spasi	Cosmetic
BUG-10	Iframe peta di /kontak tampil kosong	Minor (kandidat)
ISI SETELAH RETEST 2–4 DES: kolom status retest per bug (masih ada / sudah tidak muncul), ditambah bug baru kalau ada yang ketemu saat eksekusi formal.

5. Hasil Pengujian Otomatis
ISI SETELAH TAHAP 6 (30 Nov–2 Des).

Cypress E2E: (belum dijalankan)
JMeter: (belum dijalankan)
OWASP ZAP (DAST): (belum dijalankan)
HTTP smoke test: 5 dari 5 lolos (sudah jalan sebelum Tahap 6).
6. Wawancara
ISI SETELAH TAHAP 7 (30 Nov–2 Des). Narasumber masih dicari. Kalau belum dapat, tulis Blocked di sini.

7. Kesimpulan dan Rekomendasi
DITULIS TERAKHIR, setelah semua hasil masuk.

Kesimpulan: (diisi)
Rekomendasi buat pemilik website: (diisi, berdasarkan bug Major dulu — BUG-01, BUG-02, BUG-03)
Keterbatasan pengujian: (diisi — API §5.5, invoice, tracking, wawancara kalau Blocked) Cek sesudah commit: di halaman repo harus muncul FOLDER bernama 07-interview dan 08-test-report (bukan file). Kalau yang muncul file, berarti ada kata tambahan yang ikut ketik — kabarin gua, jangan
