# JMeter — catatan hasil run (Tahap 6)

## Ringkasan

JMeter 5.6.3 **TIDAK BISA** mencapai https://www.yajaya.store dari VM ini
(3 Des 2026). Semua run yang dilakukan subagent ini: **30/30 sampel error
(100%)**. Penyebab: sandbox hanya mengizinkan egress lewat proxy
`hatch-egress-proxy:3128` (autentikasi + TLS interception), dan sampler HTTP
JMeter mengabaikan semua konfigurasi proxy yang dicoba — request selalu
keluar langsung (direct) lalu ditolak sandbox.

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
- Truststore Java dibangun dari CA bundle egress (121 sertifikat,
  termasuk `CN = Hatch Sandbox Egress CA`); `openssl s_client` lewat
  forwarder: TLSv1.3, verify OK. Jadi TLS/proxy-nya sehat — yang gagal
  hanya JMeter yang tidak memakai proxy.
- Implementasi sampler `Java` sudah tidak tersedia di JMeter 5.6.3
  (`NoSuchElementException`).

## File run

File `.jtl` dan log lengkap (run2–run4, 3 × 30 sampel, semua error)
diarsipkan lokal dan tidak ikut di-push ke repo; yang di-push hanya
ringkasan ini. Ada juga file dari percobaan sebelumnya yang dibatalkan
(05:40 UTC, 60 sampel, 20 sukses / 40 error) — **BUKAN hasil run ini,
jangan dikutip sebagai hasil Tahap 6** tanpa verifikasi ulang, karena
run itu tidak bisa direproduksi lagi di mesin ini.

## Kesimpulan untuk test report

- JMeter: **tidak dapat dijalankan di VM ini** (blokir proxy sandbox).
  Ditulis di test report sebagai keterbatasan, bukan sebagai hasil load.
- Angka performa yang bisa dikutip: HTTP smoke test 30 Nov (homepage 200,
  835 ms) + hasil manual TC-PF04 — bukan dari JMeter.
- Kalau mau angka JMeter sungguhan: jalankan `.jmx` ini di laptop user
  (tanpa proxy sandbox) dengan `jmeter -n -t yajaya-load.jmx -l hasil.jtl`.
