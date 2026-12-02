# Log Eksekusi Manual Testing — yajaya.store

**Tanggal pengujian:** 2 Desember 2026 
**Objek:** https://www.yajaya.store  
**Browser:** Chrome Versi 158.0.8127.37
**OS:** Windows 11 pro 10.0.26300 Build 26300  
**Viewport:** 1593 x 1189  
**Jenis pengujian:** Black-box manual testing  
**Acuan dokumen:** `02-test-plan/test-plan.md` dan `03-test-cases/test-cases-manual.md`

## Ringkasan Eksekusi

| Metrik | Jumlah |
|---|---:|
| Test case yang dicoba | 6 |
| Pass | 6  |
| Fail | 0 |
| Blocked | 0 |
| Belum dijalankan | 0 |

## Detail Hasil Eksekusi

Gunakan status: `PASS`, `FAIL`, atau `BLOCKED`. Bila belum dijalankan, biarkan `NOT RUN`.

| ID | Skenario | Hasil yang diharapkan | Hasil aktual | Status | Bug ID | Bukti |
|---|---|---|---|---|---|---|
| TC-K01 | Buka `/katalog` dan hitung kartu produk | Menampilkan 19 produk | PASS | PASS | - | `evidence/` |
| TC-K03 | Cari kata `denim` di katalog | Hanya produk Celana Denim yang relevan tampil | PASS| PASSS | - | `evidence/` |
| TC-K05 | Pilih filter kategori Hoodie | Hanya produk kategori Hoodie tampil (1 produk sesuai hasil awal) | PASS | PASS | - | `evidence/` |
| TC-K06 | Urutkan harga rendah ke tinggi | Produk diurutkan dari harga termurah; hasil awal menunjukkan harga pertama Rp10.000 | PASS | PASS | - | `evidence/` |
| TC-SB01 | Kalkulator DTF: ukuran Logo, jumlah 3 | Total harga Rp30.000 | PASS | PASS | - | `evidence/` |
| TC-NV07 | Buka `/sitemap.xml` | Sitemap dapat dibuka dan memuat halaman yang terdaftar | PASS | PASS | - | `evidence/` |

## Catatan Temuan / Anomali

Berdasarkan hasil pengujian terhadap enam test case yang telah dijalankan pada tanggal 2 Desember 2026, tidak ditemukan temuan atau anomali selama proses pengujian. Seluruh fitur yang diuji memberikan hasil sesuai dengan hasil yang diharapkan (expected result).

Dengan demikian, tidak ada Bug ID baru yang perlu ditambahkan ke dalam 06-bug-reports/bug-reports.md.

Status temuan: Tidak ditemukan anomali.

## Bukti Pengujian

Seluruh bukti pengujian berupa screenshot asli disimpan di dalam folder 04-manual-testing/evidence/.

Screenshot yang dilampirkan meliputi:
TC-K01-katalog.png
TC-K03-search-denim.png
TC-K05-filter-hoodie.png
TC-K06-sort-harga.png
TC-SB01-kalkulator-dtf.png
TC-NV07-sitemap.png

Setiap screenshot digunakan sebagai bukti bahwa test case telah dijalankan dan menghasilkan output sesuai dengan yang diharapkan.

## Kesimpulan Sementara

Seluruh test case yang diuji memperoleh status PASS karena hasil aktual telah sesuai dengan hasil yang diharapkan. Selama pengujian berlangsung, tidak ditemukan kesalahan yang mengganggu fungsi dari fitur-fitur yang diuji.
Meskipun demikian, hasil ini masih merupakan kesimpulan sementara karena pengujian baru mencakup enam test case. Pengujian terhadap seluruh fitur website, pengujian otomatis, pengujian keamanan, dan pengujian performa tetap perlu dilakukan untuk mendapatkan hasil evaluasi kualitas website yang lebih menyeluruh.