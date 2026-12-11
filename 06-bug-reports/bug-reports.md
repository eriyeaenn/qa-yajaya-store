# Bug Reports — yajaya.store
Format mengikuti ISO/IEC/IEEE 29119-3:2021 (Test Incident Report). Setiap bug perlu reproduksi ulang formal + screenshot/bukti sebelum final.

Dokumen ini berisi bug yang ditemukan pada website yajaya.store yang diuji pada 20 November 2026 dan 2–4 Desember 2026.

## BUG-01 — Filter galeri tidak memfilter, malah membuka lightbox | Major
- Sumber: pengecekan 20 Nov 2026, pagi (3x) dan sore (2x). Langkah: buka /galeri, klik filter Komunitas / Sekolah / Perusahaan.
- Aktual: grid tidak berubah, tetap menampilkan 8 item. Klik malah membuka lightbox item lain.
- Harapan: grid hanya menampilkan item sesuai kategori yang dipilih.
- Catatan: baris tombol filter kadang tidak kelihatan saat halaman di-render, ada duplikat tombol Event dan Sablon, dan tidak ada tombol reset Semua.

## BUG-02 — Lightbox galeri rusak: overlay tembus + caption salah | Major
- Sumber: pengecekan 20 Nov 2026. Langkah: buka lightbox dari /galeri.
- Aktual: overlay semi transparan, halaman di belakang tembus, judul tumpang tindih. Lightbox gambar Sablon Plastisol captionnya "Kaos komunitas custom design"; lightbox gambar Merchandise Event captionnya "Seragam sekolah custom"; lightbox dari filter Perusahaan menampilkan gambar DTF Printing dengan caption "Seragam polo shirt perusahaan".
- Harapan: overlay menutupi halaman di belakang, judul terbaca, caption sesuai gambar yang dibuka.

## BUG-03 — Kategori Polo Shirt di Home mengarah ke halaman login, produk polo tidak ada | Major
- Sumber: pengecekan 20 Nov 2026. Langkah: klik kartu "Polo Shirt — Lacoste Pique CVC premium, Mulai Rp85.000" di Home.
- Aktual: diarahkan ke /dashboard/pesanan/baru, lalu ke /login. Tidak ada produk polo di katalog dan tidak ada filter kategori Polo.
- Harapan: kartu mengarah ke /katalog atau ke halaman produk polo; kalau produknya memang belum ada, kartu jangan ditampilkan.
- Catatan: Polo Shirt Rp85.000 memang ada sebagai pilihan pakaian di form order custom, jadi angka "Mulai Rp85.000" cocok dengan form order, bukan dengan katalog.

## BUG-04 — Harga kategori Home tidak cocok dengan produk mana pun | Minor
- Sumber: pengecekan 20 Nov 2026. Kartu "Hoodie & Jacket — Mulai Rp155.000" di Home.
- Aktual: hoodie harganya Rp125.000 (coret Rp145.000), jaket termurah Rp300.000. Tidak ada produk seharga Rp155.000.
- Harapan: harga "mulai dari" sama dengan harga termurah di kategori itu.
- Catatan: Hoodie Rp155.000 memang ada sebagai pilihan pakaian di form order custom, jadi angka "Mulai Rp155.000" cocok dengan form order, bukan dengan katalog.

## BUG-05 — Pencarian memakai substring mentah | Minor
- Sumber: pengecekan 20 Nov 2026. Langkah: cari "polo" di katalog.
- Aktual: hasilnya dua produk Kaos Polos, karena "polo" ada di dalam kata "Polos". Tidak ada kaos polo.
- Harapan: pencarian mencocokkan kata utuh atau memberi tahu pengguna tidak ada hasil yang relevan.

## BUG-06 — Gambar produk ilustrasi SVG generik, ada yang salah bentuk | Minor
- Sumber: pengecekan 20 Nov 2026. Gambar Hoodie adalah kaos lengan pendek berkerudung dengan kantong kanguru, bukan hoodie. Kartu Jasa Sablon DTF memakai ulang ilustrasi Sablon Plastisol dari galeri.
- Harapan: gambar produk memakai foto produk asli, atau minimal ilustrasi yang sesuai bentuk produknya.

## BUG-07 — Artikel blog sudah lama, dari 2024 | Cosmetic
- Sumber: pengecekan 20 Nov 2026. Sitemap artikel blog terakhir diubah 5 Agu sampai 15 Nov 2024, sedangkan pengecekan dilakukan 20 Nov 2026.
- Harapan: tanggal artikel ditampilkan dan kontennya diperbarui, atau artikel lama ditandai sebagai arsip.

## BUG-08 — Judul halaman katalog dobel | Cosmetic
- Sumber: pengecekan 20 Nov 2026. Title tag halaman /katalog: "Katalog Produk & Apparel | YAJAYA STORE | YAJAYA STORE".
- Harapan: nama toko cukup ditulis sekali.

## BUG-09 — Footer "©2026YAJAYA STORE" tanpa spasi | Cosmetic
- Sumber: pengecekan 20 Nov 2026. Setiap footer tertulis "©2026YAJAYA STORE".
- Harapan: "© 2026 YAJAYA STORE".

## BUG-10 — Iframe peta di /kontak tampil kosong | Minor (kandidat)
- Sumber: pengecekan 20 Nov 2026. Iframe peta di halaman kontak tampil kosong saat dibuka.
- Harapan: peta lokasi toko tampil, atau iframe dihapus kalau memang tidak dipakai. Perlu dicek ulang, bisa jadi masalah jaringan saat pengecekan.

## BUG-11 — Tombol "Pesan Sekarang" di halaman produk mengarah ke /login, bukan WhatsApp | Major
- Sumber: eksekusi formal 3 Des 2026 (TC-K10). Tombol di /produk/kaos-30s adalah tombol JS tanpa href; diklik mengarah ke /login?next=/produk/kaos-30s, bukan ke wa.me/628568703266. Di 20 Nov 2026 tombol ini masih Pass (mengarah ke wa.me) — jadi ini regresi. Link WA mengambang "Chat YAJAYA STORE" masih mengarah ke wa.me/628568703266.
- Harapan: tombol "Pesan Sekarang" mengarah langsung ke WhatsApp seperti sebelumnya, tanpa harus login dulu.

## BUG-12 — Header Content-Security-Policy (CSP) tidak dipasang | Major
- Sumber: OWASP ZAP 2.17.1, Automated Scan 4 Des 2026 (plugin 10038, CWE-693). Ditemukan di 5 halaman: /blog, /dashboard/pesanan/baru, /galeri, /kontak, /sablon.
- Aktual: respon server tidak mengirim header Content-Security-Policy sama sekali.
- Harapan: server mengirim header Content-Security-Policy yang membatasi sumber konten yang boleh dimuat (JavaScript, CSS, frame, font, gambar).
- Catatan: tanpa CSP, situs lebih rentan terhadap serangan XSS dan injeksi konten — penyerang yang berhasil menyisipkan skrip bisa menjalankannya di browser pengunjung. Ini masalah konfigurasi server, bukan fitur yang rusak, jadi pemakaian normal tidak terganggu.

## BUG-13 — Konfigurasi CORS mengizinkan semua domain (Access-Control-Allow-Origin: *) | Major
- Sumber: OWASP ZAP 2.17.1, Automated Scan 4 Des 2026. Ditemukan di 6 URL: 4 file font (/_next/static/media/*.woff2) dan favicon.ico.
- Aktual: respon mengirim `Access-Control-Allow-Origin: *`, jadi situs mana pun boleh membaca respon dari URL tersebut.
- Harapan: header CORS hanya mengizinkan domain yang memang perlu, bukan `*`.
- Catatan: yang terkena adalah file statis publik (font dan favicon), jadi risikonya lebih kecil daripada kalau yang terkena API berisi data — tapi konfigurasinya tetap sebaiknya diperketat.

## BUG-14 — Header Anti-clickjacking (X-Frame-Options) tidak dipasang | Major
- Sumber: OWASP ZAP 2.17.1, Automated Scan 4 Des 2026. Ditemukan di 5 halaman: /, /dashboard/pesanan/baru, /galeri, /sablon.
- Aktual: respon server tidak mengirim header X-Frame-Options (atau CSP frame-ancestors), jadi halaman bisa dibuka di dalam frame situs lain.
- Harapan: server mengirim header X-Frame-Options: DENY atau SAMEORIGIN (atau frame-ancestors di CSP).
- Catatan: tanpa header ini, situs bisa dipakai untuk clickjacking — halaman toko dibingkai di situs penyerang dan klik pengguna dibajak. Pemakaian normal tidak terganggu.

## BUG-15 — Form order terisi data dummy (alamat + nomor WA) yang bukan dari profil | Major
- Sumber: eksekusi formal 4 Des 2026 (TC-L08), dikonfirmasi ulang dari temuan 20 Nov 2026. Langkah: login sebagai hansenfarm, buka /dashboard/pesanan/baru, scroll ke langkah 6 (File Desain & Pengiriman).
- Aktual: kolom "No. WhatsApp Konfirmasi" sudah terisi "081234567890" dan kolom "Alamat Pengiriman" sudah terisi "Jl. Pajajaran No. 45, Bogor", padahal di halaman Profil nomor WhatsApp dan alamat lengkap pengiriman masih kosong (hanya Kota "Bogor" dan Kode Pos "16143" yang terisi). Jadi data di form order bukan berasal dari profil pengguna.
- Harapan: kolom nomor WhatsApp dan alamat pengiriman kosong kalau profil belum diisi, atau terisi dari data profil yang sebenarnya.
- Catatan: kalau pengguna tidak sadar dan langsung submit, pesanan bisa terkirim dengan nomor WA dan alamat yang salah.

Semua bug di atas ditemukan selama pengujian 2-4 Desember 2026; BUG-01 sampai BUG-08 sudah di-retest tanggal 3 Desember.
