# OWASP ZAP — baseline DAST (Tahap 6)

Sasaran: https://www.yajaya.store (situs milik Yajaya Store, objek laporan QA).
Jenis: baseline scan = spider + cek header/konfigurasi umum.
Scan yang dijalankan lewat ZAP desktop (Automated Scan) mencakup active
scan juga. TIDAK ada login, TIDAK ada submit form.

## Cara jalan (butuh Docker)

```bash
docker run --rm -v $(pwd):/zap/wrk:rw \
  ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://www.yajaya.store \
  -r zap-baseline-report.html -J zap-baseline-report.json
```

Kalau tidak ada Docker: install ZAP desktop, jalankan "Automated Scan"
dengan URL yang sama, lalu export HTML report.

Yang dipakai di proyek ini: ZAP desktop 2.17.1 (Automated Scan), 4 Des 2026
— Docker tidak dipakai karena instalasinya bisa memicu layar pemulihan
BitLocker di laptop user. Laporan:
[zap-baseline-report-2026-12-04.html](zap-baseline-report-2026-12-04.html),
ringkasan: [ZAP-FINDINGS.md](ZAP-FINDINGS.md).

## Yang dicatat ke laporan (08-test-report / 06-bug-reports)

- Alert level High/Medium saja yang jadi kandidat bug baru; Low/Informational
  dicatat sebagai catatan, bukan bug.
- Temuan yang sudah ada di bug report (BUG-01 s.d. BUG-10) jangan didobel —
  cek dulu nomornya sebelum menambah BUG-11 dst.
- Sertakan tanggal scan + versi ZAP di laporan; hasil scan tanpa tanggal
  tidak bisa dipakai dosen untuk menilai.

## Status

- [x] ZAP sudah dijalankan (ZAP desktop 2.17.1, Automated Scan, 4 Des 2026)
- [x] Laporan baseline sudah ada ([zap-baseline-report-2026-12-04.html](zap-baseline-report-2026-12-04.html))
