# JMeter — catatan hasil run (Tahap 6)

## Hasil run di laptop (4 Des 2026) — angka sungguhan

JMeter 5.6.3 dijalankan di laptop user (tanpa proxy sandbox), 4 Des 2026. Empat skenario, semuanya baca-saja (GET) ke 3 halaman (Home, Katalog, Sablon), sekali jalan per pengguna. Semua sampel mengembalikan **HTTP 200, 0 error**, dan semuanya di bawah 5.000 ms (batas TC-PF04).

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

## Run di VM: gagal (3 Des 2026)

JMeter 5.6.3 **TIDAK BISA** mencapai https://www.yajaya.store dari VM ini (3 Des 2026). Semua run yang dilakukan subagent ini: **30/30 sampel error (100%)**. Penyebab: sandbox hanya mengizinkan egress lewat proxy `hatch-egress-proxy:3128` (autentikasi + TLS interception), dan sampler HTTP JMeter mengabaikan semua konfigurasi proxy yang dicoba — request selalu keluar langsung (direct) lalu ditolak sandbox.

## Yang dicoba (run2–run4, 3 Des 2026, 07:19–07:21 UTC)

| Cara | Hasil |
|---|---|
| `-Dhttp.proxyHost/https.proxyHost` + user/pass (system properties) | 30/30 error, `java.net.SocketException: Connection reset`, rata-rata 5 ms |
| `-H/-P/-u/-a` (flag proxy JMeter) | 30/30 error, `Connection reset`, rata-rata 4 ms |
| `-Jhttp.proxyHost/https.proxyHost` + user/pass (JMeter properties) | 30/30 error, `SSLException: Unsupported or unrecognized SSL message`, rata-rata ~400 ms |
| `-J` proxy + truststore CA egress + `preferIPv4Stack` | tetap 30/30 error |
| Local forwarder (CONNECT + Proxy-Authorization preemptive) di 127.0.0.1:8888 + `-J` proxy ke forwarder | JMeter tidak pernah connect ke forwarder (log forwarder kosong) — JMeter mengabaikan konfigurasi proxy; `http.nonProxyHosts=""` juga dicoba, tetap tidak connect |

Pemeriksaan pendukung (terbukti jalan):
- `curl` lewat proxy egress: `200` dalam ~0,8–1,0 dtk (homepage).
- Direct (tanpa proxy): `000` dalam 0,045 dtk — egress langsung diblokir.
- Truststore Java dibangun dari CA bundle egress (121 sertifikat, termasuk `CN = Hatch Sandbox Egress CA`); `openssl s_client` lewat forwarder: TLSv1.3, verify OK. Jadi TLS/proxy-nya sehat — yang gagal hanya JMeter yang tidak memakai proxy.
- Implementasi sampler `Java` sudah tidak tersedia di JMeter 5.6.3 (`NoSuchElementException`).

## File run

File `.jtl` keempat run laptop (baseline, load 50, stress 200, spike 200 — total 1.380 sampel) diarsipkan lokal dan tidak ikut di-push ke repo; yang di-push hanya ringkasan ini. File `.jtl` dan log lengkap run VM (run2–run4, 3 × 30 sampel, semua error) juga diarsipkan lokal. Ada juga file dari percobaan sebelumnya yang dibatalkan (05:40 UTC, 60 sampel, 20 sukses / 40 error) — **BUKAN hasil run ini, jangan dikutip sebagai hasil Tahap 6** tanpa verifikasi ulang, karena run itu tidak bisa direproduksi lagi di mesin ini.

## Kesimpulan untuk test report

- JMeter: **sudah jalan di laptop 4 Des 2026** — empat skenario (baseline 10, load 50, stress 200, spike 200), total 1.380 sampel, semuanya HTTP 200, 0 error, paling lambat 830 ms (di bawah batas 5.000 ms). Di VM ini tetap tidak bisa jalan (blokir proxy sandbox) — itu keterbatasan mesin, bukan hasil.
- Angka performa yang bisa dikutip: hasil JMeter laptop ini + HTTP smoke test 30 Nov (homepage 200, 835 ms) + hasil manual TC-PF04.
