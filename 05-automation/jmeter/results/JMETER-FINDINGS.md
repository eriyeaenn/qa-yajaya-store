# JMeter — catatan hasil run (Tahap 6)

## Hasil run di laptop (4 Des 2026) — angka sungguhan

JMeter 5.6.3 dijalankan di laptop user, 4 Des 2026. Empat skenario, semuanya baca-saja (GET) ke 3 halaman (Home, Katalog, Sablon), sekali jalan per pengguna. Semua sampel mengembalikan **HTTP 200, 0 error**, dan semuanya di bawah 5.000 ms (batas TC-PF04).

### Baseline — 10 pengguna, ramp-up 10 detik (09:22 WIB)

| Halaman | Sampel | Rata-rata | Tercepat | Terlambat | Median |
| --- | --- | --- | --- | --- | --- |
| GET / (Home) | 10 | 207 ms | 101 ms | 830 ms | 140 ms |
| GET /katalog | 10 | 95 ms | 31 ms | 339 ms | 38 ms |
| GET /sablon | 10 | 177 ms | 29 ms | 592 ms | 52 ms |
| **Total** | **30** | **159 ms** | **29 ms** | **830 ms** | — |

Throughput: 3,2 request/detik. Durasi run: 9,1 detik. Sampel paling lambat adalah hit pertama tiap halaman (jabat tangan TLS + cache dingin) — mediannya jauh lebih rendah (Home 140 ms, Katalog 38 ms, Sablon 52 ms).

### Load — 50 pengguna, ramp-up 50 detik

| Halaman | Sampel | Rata-rata | Tercepat | Terlambat | Median |
| --- | --- | --- | --- | --- | --- |
| GET / (Home) | 50 | 126 ms | 94 ms | 583 ms | 102 ms |
| GET /katalog | 50 | 39 ms | 29 ms | 151 ms | 34 ms |
| GET /sablon | 50 | 32 ms | 25 ms | 90 ms | 30 ms |
| **Total** | **150** | **66 ms** | **25 ms** | **583 ms** | — |

150/150 HTTP 200, 0 error. Durasi run: 49,1 detik. Throughput: 3,1 request/detik.

### Stress — 200 pengguna, ramp-up 100 detik

| Halaman | Sampel | Rata-rata | Tercepat | Terlambat | Median |
| --- | --- | --- | --- | --- | --- |
| GET / (Home) | 200 | 108 ms | 91 ms | 423 ms | 103 ms |
| GET /katalog | 200 | 38 ms | 28 ms | 182 ms | 35 ms |
| GET /sablon | 200 | 36 ms | 23 ms | 323 ms | 31 ms |
| **Total** | **600** | **61 ms** | **23 ms** | **423 ms** | — |

600/600 HTTP 200, 0 error. Durasi run: 99,6 detik. Throughput: 6,0 request/detik.

### Spike — 200 pengguna dalam 10 detik

| Halaman | Sampel | Rata-rata | Tercepat | Terlambat | Median |
| --- | --- | --- | --- | --- | --- |
| GET / (Home) | 200 | 113 ms | 90 ms | 443 ms | 100 ms |
| GET /katalog | 200 | 37 ms | 26 ms | 91 ms | 33 ms |
| GET /sablon | 200 | 32 ms | 22 ms | 115 ms | 29 ms |
| **Total** | **600** | **61 ms** | **22 ms** | **443 ms** | — |

600/600 HTTP 200, 0 error. Durasi run: 10,0 detik. Throughput: 59,8 request/detik.

### Catatan

- Rata-rata di beban besar justru lebih rendah daripada baseline 10 user (159 ms), karena di run kecil hit pertama (jabat tangan TLS + cache dingin) mendominasi rata-rata; di run besar koneksi sudah hangat (keep-alive).
- Skenario yang dijalankan ada di batas bawah rentang test plan §5.2 (load 50 dari 50–100, stress 200 dari 200–500); stress 500 user belum dicoba.

## Percobaan di mesin pengujian: gagal (3 Des 2026)

JMeter 5.6.3 tidak dapat mencapai https://www.yajaya.store dari mesin pengujian yang kami pakai (3 Des 2026): semua run gagal, 30/30 sampel error (100%). Penyebabnya, mesin tersebut hanya mengizinkan akses internet melalui proxy yang memakai autentikasi dan pemeriksaan TLS, sementara sampler HTTP JMeter tidak memakai konfigurasi proxy yang kami berikan — request selalu keluar langsung lalu ditolak.

Beberapa cara sudah dicoba: mengatur proxy lewat system properties Java, lewat flag JMeter, dan lewat truststore — semuanya tetap gagal dengan error koneksi yang sama. Pemeriksaan pendukung membuktikan jaringannya sehat: `curl` lewat proxy mendapat HTTP 200 untuk homepage, dan koneksi langsung tanpa proxy memang diblokir di mesin tersebut. Jadi yang gagal adalah JMeter-nya, bukan situsnya.

## File run

File `.jtl` keempat run laptop (baseline, load 50, stress 200, spike 200 — total 1.380 sampel) diarsipkan lokal dan tidak ikut di-push ke repo; yang di-push hanya ringkasan ini. File `.jtl` dan log lengkap percobaan di mesin pengujian (3 run × 30 sampel, semua error) juga diarsipkan lokal. Ada juga file dari percobaan sebelumnya yang dibatalkan (60 sampel, 20 sukses / 40 error) — **bukan hasil Tahap 6, jangan dikutip**, karena run itu tidak bisa direproduksi lagi di mesin ini.

## Kesimpulan untuk test report

- JMeter: **sudah jalan di laptop 4 Des 2026** — empat skenario (baseline 10, load 50, stress 200, spike 200), total 1.380 sampel, semuanya HTTP 200, 0 error, paling lambat 830 ms (di bawah batas 5.000 ms). Di mesin pengujian JMeter tetap tidak bisa jalan (kendala proxy) — itu keterbatasan mesin, bukan hasil.
- Angka performa yang bisa dikutip: hasil JMeter laptop ini + HTTP smoke test 30 Nov (homepage 200, 835 ms) + hasil manual TC-PF04.

Semua skenario memakai metode GET dan menguji halaman yang sama, supaya hasilnya bisa dibandingkan.
