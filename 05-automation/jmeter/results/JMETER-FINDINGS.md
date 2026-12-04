# JMeter — catatan hasil run (Tahap 6)

## Hasil run di laptop (4 Des 2026) — angka sungguhan

JMeter 5.6.3 dijalankan di laptop user (tanpa proxy sandbox) dengan `jmeter -n -t yajaya-load.jmx -l hasil.jtl`, 4 Des 2026 09:22 WIB. Skenario di file `.jmx`: 10 pengguna, ramp-up 10 detik, masing-masing membuka 3 halaman (Home, Katalog, Sablon), sekali jalan.

| Halaman | Sampel | Rata-rata | Tercepat | Terlambat | Median |
| --- | --- | --- | --- | --- | --- |
| GET / (Home) | 10 | 207 ms | 101 ms | 830 ms | 140 ms |
| GET /katalog | 10 | 95 ms | 31 ms | 339 ms | 38 ms |
| GET /sablon | 10 | 177 ms | 29 ms | 592 ms | 52 ms |
| **Total** | **30** | **159 ms** | **29 ms** | **830 ms** | — |

- Semua 30 sampel mengembalikan **HTTP 200, 0 error (0%)**.
- Semua respon di bawah 5.000 ms (batas TC-PF04) — paling lambat 830 ms.
- Throughput: 3,2 request/detik. Durasi run: 9,1 detik.
- Sampel paling lambat adalah hit pertama tiap halaman (jabat tangan TLS + cache dingin) — mediannya jauh lebih rendah (Home 140 ms, Katalog 38 ms, Sablon 52 ms).

Catatan jujur: run ini baru baseline 10 pengguna. Skenario load (50–100 user), stress (200–500 user), dan spike (10 ke 200 user) di test plan §5.2 **belum dijalankan** — jadi angka di atas membuktikan situs kuat di 10 pengguna bersamaan, bukan di beban besar.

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

File `hasil.jtl` run laptop (30 sampel, 4 Des 2026) diarsipkan lokal dan tidak ikut di-push ke repo; yang di-push hanya ringkasan ini. File `.jtl` dan log lengkap run VM (run2–run4, 3 × 30 sampel, semua error) juga diarsipkan lokal. Ada juga file dari percobaan sebelumnya yang dibatalkan (05:40 UTC, 60 sampel, 20 sukses / 40 error) — **BUKAN hasil run ini, jangan dikutip sebagai hasil Tahap 6** tanpa verifikasi ulang, karena run itu tidak bisa direproduksi lagi di mesin ini.

## Kesimpulan untuk test report

- JMeter: **sudah jalan di laptop 4 Des 2026** — 30 sampel, 0 error, rata-rata 159 ms, paling lambat 830 ms (di bawah batas 5.000 ms). Di VM ini tetap tidak bisa jalan (blokir proxy sandbox) — itu keterbatasan mesin, bukan hasil.
- Angka performa yang bisa dikutip: hasil JMeter laptop ini + HTTP smoke test 30 Nov (homepage 200, 835 ms) + hasil manual TC-PF04.
