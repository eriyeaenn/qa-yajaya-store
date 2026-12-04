# OWASP ZAP — baseline DAST (Tahap 6, DRAFT lokal, BELUM di-push)

Sasaran: https://www.yajaya.store (situs milik Yajaya Store, objek laporan QA).
Jenis: baseline scan = spider pasif + cek header/konfigurasi umum.
TIDAK ada active attack, TIDAK ada login, TIDAK ada submit form.

## Cara jalan (butuh Docker)

```bash
docker run --rm -v $(pwd):/zap/wrk:rw \
  ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://www.yajaya.store \
  -r zap-baseline-report.html -J zap-baseline-report.json
```

Kalau tidak ada Docker: install ZAP desktop, jalankan "Automated Scan"
dengan URL yang sama, lalu export HTML report.

## Yang dicatat ke laporan (09-Final-Report / 07-Bug-Reports)

- Alert level High/Medium saja yang jadi kandidat bug baru; Low/Informational
  dicatat sebagai catatan, bukan bug.
- Temuan yang sudah ada di bug report (BUG-01 s.d. BUG-10) jangan didobel —
  cek dulu nomornya sebelum menambah BUG-11 dst.
- Sertakan tanggal scan + versi ZAP di laporan; hasil scan tanpa tanggal
  tidak bisa dipakai dosen untuk menilai.

## Status

- [ ] ZAP belum dijalankan (butuh Docker / install ZAP di mesin user)
- [ ] Laporan baseline belum ada
