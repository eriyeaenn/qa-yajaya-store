# OWASP ZAP — catatan hasil scan (Tahap 6)

## Ringkasan

OWASP ZAP 2.17.1 dijalankan di laptop user lewat ZAP desktop (Automated Scan: spider + active scan), 4 Des 2026, sasaran https://www.yajaya.store. Laporan lengkap: [zap-baseline-report-2026-12-04.html](zap-baseline-report-2026-12-04.html).

| Tingkat risiko | Jumlah |
| --- | --- |
| High | 0 |
| Medium | 3 |
| Low | 1 |
| Informational | 2 |
| **Total** | **6** |

## Temuan Medium — jadi bug baru

| Alert | Ditemukan di | Jadi |
| --- | --- | --- |
| Content Security Policy (CSP) Header Not Set | 5 halaman (/blog, /dashboard/pesanan/baru, /galeri, /kontak, /sablon) | BUG-12 |
| Cross-Domain Misconfiguration (CORS `Access-Control-Allow-Origin: *`) | 6 URL (4 file font + favicon) | BUG-13 |
| Missing Anti-clickjacking Header | 5 halaman (/, /dashboard/pesanan/baru, /galeri, /sablon) | BUG-14 |

Ketiganya masalah header keamanan yang tidak dipasang di respon server. Tidak ada yang merusak fitur — pemakaian normal tetap jalan — tapi ketiganya membuka celah: XSS (tanpa CSP), baca lintas domain (CORS `*`), dan clickjacking (tanpa X-Frame-Options).

## Catatan (bukan bug)

- **Low — X-Content-Type-Options Header Missing** (6 URL, file font + favicon): server tidak mengirim header `X-Content-Type-Options: nosniff`, jadi browser boleh menebak tipe konten sendiri. Risikonya kecil di sini karena yang terkena file statis.
- **Informational — Re-examine Cache-control Directives** (5 URL): beberapa respon memakai aturan cache yang sebaiknya diperiksa ulang.
- **Informational — Retrieved from Cache** (6 URL): beberapa respon diambil dari cache — hanya info, bukan masalah.

## Yang tidak ditemukan

Tidak ada alert High. Tidak ada SQL injection, XSS aktif, atau kebocoran data sensitif yang terdeteksi oleh scan ini.

## Catatan soal cara scan

Scan ini dijalankan lewat ZAP desktop (Automated Scan), bukan lewat Docker seperti rencana awal di `zap-baseline.md` — Docker tidak jadi dipakai karena instalasinya bisa memicu layar pemulihan BitLocker di laptop user. Hasilnya sama: spider + active scan terhadap halaman publik, tanpa login dan tanpa submit form.
