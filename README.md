# QA Testing — Website yajaya.store

Laporan tugas Testing & QA: pengujian website katalog kaos polos dan sablon DTF satuan milik Yajaya Store, Parung, Bogor. Pengujian dilakukan murni dari sudut pandang pelanggan (external / customer perspective): semua yang diuji adalah antarmuka pengguna, alur bisnis, perilaku HTTP dan performa, serta validasi input dari luar. Pengujian white-box belum dapat dilakukan karena kelompok tidak memperoleh akses ke source code backend. Oleh karena itu, pengujian yang telah dilakukan pada tahap ini berfokus pada black-box testing dari sisi pelanggan. Keterbatasan white-box testing akan dicatat dalam laporan dan dikonsultasikan kepada dosen/pihak terkait.

Standar acuan: ISO/IEC/IEEE 29119 dan ISO/IEC 25010:2023. Semua standar dan jurnal yang dipakai terbit 2022–2026, lengkapnya di [01-references/standards-journals.md](01-references/standards-journals.md).

## Tujuan dan Ruang Lingkup Pengujian

### Tujuan Pengujian

1. Memastikan fungsionalitas utama website yajaya.store berjalan sesuai dengan ekspektasi dan kebutuhan pelanggan.
2. Mengidentifikasi cacat perangkat lunak (*bug*), ketidaksesuaian antarmuka (UI/UX), maupun kendala teknis lainnya yang dapat memengaruhi pengalaman pelanggan.
3. Memberikan laporan hasil pengujian yang terstruktur beserta rekomendasi perbaikan guna meningkatkan kualitas website.

### Ruang Lingkup Pengujian (Test Scope)

Pengujian difokuskan pada modul-modul utama yang dapat diakses oleh pengunjung (*guest*) maupun pelanggan terdaftar (*registered user*), antara lain:

- Modul Autentikasi (Login dan Registrasi lewat Google).
- Modul Katalog, Kategori, Pencarian, Filter, dan Sortir Produk.
- Modul Sablon Custom dan Kalkulator Harga DTF.
- Modul Galeri, Blog, dan Navigasi.
- Modul Dashboard Pelanggan (Ringkasan Akun, Tracking Pesanan, Order Sablon Custom, Profil Pengguna).
- Pengujian Antarmuka (UI/UX) dan Responsivitas pada berbagai ukuran layar (Desktop & Mobile).

Di luar ruang lingkup: admin (di luar sudut pandang pelanggan), keranjang belanja dan checkout (tidak ada di website — rute `/cart` dan `/checkout` menghasilkan 404), invoice (baru muncul setelah pesanan sungguhan), pengujian API fungsional (tidak ada endpoint API publik), dan white-box testing (tidak ada akses ke source code).

## 📋 Identitas Penyusun

### Anggota Kelompok

| No | Nama Mahasiswa | NIM |
|---|---|---|
| 1 | Mohamad Taufik Wibowo | 231011400164 |
| 2 | Riyan Hidayat | 231011400539 |
| 3 | Willy Saputro | 231011401187 |

### Informasi Akademik

| Keterangan | Informasi |
|---|---|
| Kelompok | Kelompok 9 |
| Kelas / Ruang | V.714 |
| Program Studi | Teknik Informatika |
| Fakultas | Ilmu Komputer |
| Perguruan Tinggi | Universitas Pamulang |
| Mata Kuliah | Testing & QA Perangkat Lunak |
| Dosen Pengampu | ASEP ERLAN MAULANA S.KOM., M.KOM |

## Daftar Isi

- [Tujuan dan Ruang Lingkup Pengujian](#tujuan-dan-ruang-lingkup-pengujian)
- [1. Profil Objek Uji](#1-profil-objek-uji)
- [2. Sudut Pandang Pengujian](#2-sudut-pandang-pengujian)
- [3. Alasan Pemilihan Metode](#3-alasan-pemilihan-metode)
- [4. Plan Pengetesan (Sesuai ISO)](#4-plan-pengetesan-sesuai-iso)
- [5. Status Proyek](#5-status-proyek)
- [6. Struktur Repository](#6-struktur-repository)
- [7. Menjalankan Test Otomatis](#7-menjalankan-test-otomatis)
- [8. Jadwal (Timeline)](#8-jadwal-timeline)
- [9. Diagram Alur](#9-diagram-alur)
- [Pernyataan Akademik (Disclaimer)](#pernyataan-akademik-disclaimer)

## 1. Profil Objek Uji

**yajaya.store** (<https://www.yajaya.store/>) adalah website milik Yajaya Store, toko kaos polos dan sablon DTF satuan di Jl. H. Mawi No. 12, Waru, Parung, Kabupaten Bogor. Toko ini nyata dan masih aktif: alamat, nomor WhatsApp (0856-8703-266), dan jam buka (Senin–Minggu, 09.00–23.00 WIB) tercantum di website, dan katalognya berisi produk yang benar-benar dijual, lengkap dengan harga dan jumlah terjual.

Website ini memenuhi kriteria tugas karena skalanya menengah ke bawah:

- **Bisnisnya UMKM, bukan portal besar.** Satu toko, satu lokasi, produknya puluhan bukan ribuan. Katalognya berisi 19 produk: kaos polos, kaos distro (Persija, Iron Maiden, Testament, Denzbagus), work jacket, overshirt, hoodie, celana denim, dan jasa sablon DTF.
- **Fiturnya terbatas dan masih bisa diuji satu per satu dalam waktu tugas.** Tidak ada marketplace, tidak ada sistem kasir yang kompleks. Order masih lewat WhatsApp, pembayaran dikonfirmasi lewat chat, dan tidak ada checkout atau pembayaran di website.
- **Dibuat untuk usaha nyata, bukan tugas kuliah atau demo.** Website ini adalah etalase dan kanal order sungguhan untuk toko yang beroperasi. Itu penting: defect yang ditemukan di sini berdampak langsung ke pembeli dan ke pemilik toko, bukan sekadar nilai di atas kertas.
- **Cukup kompleks untuk diuji dengan serius.** Ada multi-halaman, login, pencarian, filter, sortir, kalkulator harga sablon, galeri, dan blog. Cukup luas untuk black-box testing, UAT, dan otomatisasi, tetapi tidak sebesar e-commerce umum yang tidak mungkin selesai dalam satu semester.

Website yang diuji adalah website multi-halaman: Home, Katalog, Sablon, Galeri, Blog, Tentang, Kontak, Login, Register, dan Dashboard, dengan 19 halaman detail produk dan 4 halaman artikel blog. Login dan register hanya bisa lewat Google — tidak ada kolom email atau password, dan tidak ada akun demo, jadi dashboard, tracking pesanan, dan invoice ada di balik login. Dashboard sudah diuji dengan akun Google — lihat Status Proyek.

## 2. Sudut Pandang Pengujian

Pengujian di proyek ini dilakukan sebagai **tester dari sisi pelanggan**. Artinya:

- Yang diuji adalah apa yang dilihat dan dilakukan pembeli: membuka halaman, mencari produk, memilih warna dan ukuran, menghitung harga sablon, mengklik tombol, dan mencoba login.
- Yang **tidak** diuji adalah kode sumber, database, API internal, dan unit test di level kode. White-box testing dan code-level unit testing dinyatakan **out-of-scope** di [02-test-plan/test-plan.md](02-test-plan/test-plan.md).

Konsekuensinya, defect yang dilaporkan di sini selalu disertai langkah reproduksi dari antarmuka pengguna, bukan dari baris kode. Kalau sebuah masalah hanya bisa dibuktikan dengan membaca kode, masalah itu tidak dilaporkan sebagai bug di laporan ini.

## 3. Alasan Pemilihan Metode

### Metode Pengujian

- **Black-Box Testing:** Pengujian fungsionalitas website berdasarkan input dan output yang diharapkan, tanpa melihat struktur kode internal (memakai teknik *Equivalence Partitioning*, *Boundary Value Analysis*, dan *Decision Table*).
- **UAT / Beta Testing:** Pengujian apakah website bisa dipakai pembeli sungguhan untuk menyelesaikan tujuannya: menemukan produk, memahami harga, dan memesan.
- **Usability & UI Testing:** Evaluasi kemudahan penggunaan, konsistensi tampilan, keterbacaan teks, dan kejelasan umpan balik sistem.
- **Compatibility Testing:** Pengujian kesesuaian tampilan dan fungsi pada berbagai peramban dan ukuran layar.

### Lingkungan & Alat Bantu (Tools)

- **Peramban:** Google Chrome.
- **Dokumentasi Test Case & Bug Report:** Markdown.
- **Alat Otomatis:** Cypress untuk E2E, Apache JMeter untuk performance testing, dan OWASP ZAP untuk security DAST (Tahap 6, sudah dijalankan).

## 4. Plan Pengetesan (Sesuai ISO)

Plan pengetesan mengikuti panduan standar yang dipilih kelompok. Detail lengkap ada di [02-test-plan/test-plan.md](02-test-plan/test-plan.md).

**Acuan standar** (lihat [01-references/standards-journals.md](01-references/standards-journals.md)):

- **ISO/IEC/IEEE 29119-1:2022** — konsep umum dan terminologi software testing.
- **ISO/IEC/IEEE 29119-5:2024** — keyword-driven testing, dipakai sebagai pola otomatisasi Cypress.
- **ISO/IEC 25010:2023** — model kualitas produk (9 karakteristik) sebagai dasar pemilihan jenis pengujian.
- **ISO/IEC 25002:2024** — panduan penyusunan model kualitas SQuaRE.
- **ISO/IEC 25040:2024** — proses evaluasi kualitas, kerangka verdict akhir.
- **IEEE 1012-2024** — Verification & Validation (V&V), pendukung traceability.

> Catatan: ISO/IEC/IEEE 29119-2, 29119-3, dan 29119-4 edisi terkininya tahun 2021, di luar rentang 2022–2026 — jadi ketiganya tidak masuk daftar referensi formal. Format test plan, test case, dan test report di repo ini mengikuti struktur yang dijelaskan standar-standar tersebut sebagai konvensi kerja. Penjelasan lengkapnya ada di [01-references/standards-journals.md](01-references/standards-journals.md).

**Langkah proses yang dilakukan:**

1. Inventaris website yang diuji (multi-halaman, 19 produk, login Google-only, order via WhatsApp).
2. Susun test plan: tujuan, ruang lingkup, kriteria masuk/keluar, jadwal, dan risiko.
3. Rancang 39 test case manual (login, katalog, sablon, galeri, blog, navigasi, performa, aksesibilitas).
4. Jalankan eksekusi formal manual (2–3 Des 2026) dan pengujian otomatis (Cypress E2E, JMeter, ZAP).
5. Catat hasil aktual di log eksekusi, bukti (screenshot), dan defect di bug report.
6. Retest bug yang sudah diperbaiki, lalu susun laporan akhir dengan verdict.

**Metode pengetesan:**

| Metode | Yang diuji | Test case |
| --- | --- | --- |
| **Black-box** (metode utama) | Perilaku website dari sisi pelanggan: login, katalog, pencarian, filter, sortir, detail produk, kalkulator DTF, galeri, blog, navigasi — skenario positif & negatif, *equivalence partitioning*, *boundary value analysis*, *decision table*, *state transition* | 32 test case |
| **Experience-based** | Error guessing & exploratory: menebak di mana kemungkinan salahnya dari pengalaman tester | 7 test case |
| **Grey-box** | Alur yang disusun dari pengetahuan sebagian struktur internal (peta rute, struktur dashboard, sitemap) | 6 test case (tumpang tindih dengan black-box) |
| **White-box** | Struktur kode dan jalur logika — **tidak dilakukan** (di luar sudut pandang pelanggan) | 0 |
| **Automation** | Cypress E2E (smoke test), JMeter (load/stress/spike), OWASP ZAP (security DAST) | 15 tes Cypress |

**Jenis pengujian per karakteristik kualitas (ISO 25010:2023):** functional suitability, interaction capability, reliability (prioritas tinggi), performance efficiency, security (prioritas sedang). Maintainability, flexibility, dan safety tidak dinilai karena butuh akses kode dan infrastruktur.

> **Yang masih tertahan:** wawancara (Blocked — belum ada narasumber), JMeter (tidak jalan di VM karena proxy).

## 5. Status Proyek

- **Inventaris website:** selesai. Website multi-halaman, 19 produk, login Google-only, order lewat WhatsApp.
- **Test plan:** selesai, mengikuti inventaris terbaru.
- **Test case manual:** 39 test case, eksekusi formal selesai 2–4 Des 2026: 28 lolos, 11 gagal, 0 Blocked (71,8%).
- **Bug report:** 15 bug sudah didokumentasikan (BUG-01 sampai BUG-15), lengkap dengan langkah reproduksi, severity, dan priority — 8 Major, 4 Minor, 3 Cosmetic.
- **Test otomatis:** HTTP smoke test 5 dari 5 lolos. Cypress E2E sudah jalan (4 Des 2026): 9 dari 15 tes lolos, 0 gagal, 6 di-skip. JMeter sudah jalan di laptop (4 Des 2026): baseline 10 user, load 50, stress 200, dan spike 200 — 1.380 sampel, 0 error, paling lambat 830 ms. ZAP sudah jalan di laptop (4 Des 2026): 6 alert, 0 High, 3 Medium jadi BUG-12 s.d. BUG-14.
- **Dashboard:** sudah diuji dengan akun Google (akun tes 'hansenfarm') — menu, statistik, form order 6 langkah, dan tracking sudah diperiksa. Yang belum bisa diuji: timeline tracking produksi dan invoice, karena keduanya baru muncul setelah ada pesanan.
- **Wawancara:** belum ada narasumber (Blocked di test report §6; dikerjakan menyusul setelah laporan ini). Panduan wawancara sudah siap; transkrip akan diisi setelah wawancara nyata (Tahap 7).

### Ringkasan Hasil

Eksekusi formal selesai 2–4 Desember 2026, hasilnya seperti ini:

- **Test case manual:** 39 dieksekusi — 28 lolos, 11 gagal, 0 Blocked (71,8% lolos). Tidak ada yang Blocked — TC-L09 dihapus dari daftar (butuh akun admin, di luar sudut pandang pelanggan). TC-L08 lolos sebagian — bagian invoice tidak bisa dites tanpa pesanan beneran.
- **Bug:** 15 bug sudah didokumentasikan — 8 Major, 4 Minor, 3 Cosmetic. Daftar lengkapnya ada di `06-bug-reports/bug-reports.md`. Retest 3 Des 2026: BUG-01 sampai BUG-08 masih ada, BUG-09 dan BUG-10 sudah tidak muncul, plus 1 bug baru BUG-11 (Major, regresi tombol "Pesan Sekarang"), 3 bug baru dari scan ZAP 4 Des 2026 (BUG-12 s.d. BUG-14, header keamanan), dan 1 bug baru dari pemeriksaan dashboard 4 Des 2026 (BUG-15, form order terisi data dummy).
- **Test otomatis:** Cypress E2E 9 dari 15 tes lolos, 0 gagal, 6 di-skip (run ulang 4 Des 2026). HTTP smoke test 5 dari 5 lolos. JMeter dan ZAP sudah jalan di laptop (4 Des 2026) — rinciannya di test report §5.
- **Verdict: belum layak rilis.** Tiga bug Major lama masih ada (BUG-01, BUG-02, BUG-03) ditambah regresi Major baru (BUG-11) dan 3 bug Major baru dari scan ZAP (BUG-12 s.d. BUG-14). Rincian lengkapnya ada di `08-test-report/test-report.md`.

Per kategori:

| Modul yang Diuji | Total Test Case | Lolos | Gagal | Blocked | Persentase Lolos |
|---|---|---|---|---|---|
| Login & register | 8 | 8 | 0 | 0 | 100% |
| Katalog & produk | 12 | 9 | 3 | 0 | 75% |
| Sablon, galeri, blog | 9 | 4 | 5 | 0 | 44,4% |
| Navigasi & konten | 7 | 4 | 3 | 0 | 57,1% |
| Performa & aksesibilitas | 3 | 3 | 0 | 0 | 100% |
| **Total Keseluruhan** | **39** | **28** | **11** | **0** | **71,8%** |

Catatan: per 4 Des 2026, 13 bug masih Open (BUG-01 s.d. BUG-08 masih ada, BUG-11 s.d. BUG-15 baru) dan 2 sudah tidak muncul (BUG-09 footer, BUG-10 peta). Daftar lengkapnya ada di `06-bug-reports/bug-reports.md`.

> Catatan: laporan ini disusun sebagai tugas kuliah Testing & QA; semua temuan berasal dari pengujian langsung di website yajaya.store dari sudut pandang pelanggan, tanpa akses ke source code.

## 6. Struktur Repository

```
qa-yajaya-store/
├── README.md
├── 00-docs/
│   ├── README.md
│   └── site-inventory-2026-11-20.md        # Inventaris website (multi-halaman, 19 produk, login)
├── 01-references/
│   ├── README.md
│   └── standards-journals.md               # Standar ISO/IEEE & jurnal 2022–2026
├── 02-test-plan/
│   ├── README.md
│   └── test-plan.md                        # Test plan
├── 03-test-cases/
│   ├── README.md
│   └── test-cases-manual.md                # Test case manual (39 test case)
├── 04-manual-testing/
│   ├── README.md                           # Pendekatan + ringkasan manual testing
│   ├── black-box-testing/                  # Pendekatan black-box (32 test case)
│   ├── grey-box-testing/                   # Pendekatan grey-box (6 test case)
│   ├── white-box-testing/                  # White-box tidak dilakukan
│   ├── execution-log-02-04-des-2026.md     # Log eksekusi formal 39 test case
│   ├── execution-log-2026-12-02.md         # Log harian 2 Des 2026
│   └── testing-evidence/                   # Screenshot bukti pengujian
├── 05-automation/
│   ├── README.md
│   ├── cypress/                            # Cypress E2E + hasil run
│   ├── jmeter/                             # JMeter + hasil (keterbatasan proxy)
│   └── security-dast/                      # Panduan baseline OWASP ZAP
├── 06-bug-reports/
│   ├── README.md
│   └── bug-reports.md                      # Bug report (11 bug)
├── 07-interview/
│   ├── README.md
│   └── interview-guide.md                  # Panduan wawancara (Blocked)
└── 08-test-report/
    ├── README.md
    └── test-report.md                      # Laporan akhir (verdict: belum layak rilis)
```

### 🧭 Jelajahi Repositori

Klik tautan di bawah untuk langsung membuka folder yang dicari, tanpa menelusuri repositori satu per satu:

- [00-docs](00-docs) — inventaris website (multi-halaman, 19 produk, login Google-only)
- [01-references](01-references) — standar ISO/IEEE 29119 & 25010, jurnal 2022–2026
- [02-test-plan](02-test-plan) — test plan: tujuan, ruang lingkup, jadwal, kriteria, risiko
- [03-test-cases](03-test-cases) — test case manual (39 test case)
- [04-manual-testing](04-manual-testing) — pendekatan black-box/grey-box/white-box, log eksekusi, bukti (screenshot)
- [05-automation](05-automation) — skrip Cypress E2E, JMeter, panduan ZAP, dan hasil run
- [06-bug-reports](06-bug-reports) — laporan bug (BUG-01 s.d. BUG-11) dan retest
- [07-interview](07-interview) — panduan wawancara QA/tester
- [08-test-report](08-test-report) — laporan akhir (verdict: belum layak rilis)

Tautan langsung ke file-file utama:

- [Inventaris Website](00-docs/site-inventory-2026-11-20.md)
- [Test Plan](02-test-plan/test-plan.md)
- [Standar & Jurnal](01-references/standards-journals.md)

## 7. Menjalankan Test Otomatis

Test otomatis di proyek ini dijalankan di Tahap 6, pakai tiga tools utama plus satu smoke test. Semua skrip dan hasilnya ada di folder [05-automation/](05-automation/); rangkuman hasil lengkapnya ada di test report §5.

| Tool | Yang diuji | Hasil | Skrip & hasil |
|---|---|---|---|
| **Cypress** (E2E) | Alur utama dari browser: buka halaman, klik tombol, sortir, cek harga | 9 dari 15 tes lolos, 0 gagal, 6 di-skip (run ulang 4 Des 2026) | [smoke.cy.js](05-automation/cypress/e2e/smoke.cy.js) · [CYPRESS-FINDINGS.md](05-automation/cypress/results/CYPRESS-FINDINGS.md) |
| **Apache JMeter** (Performance) | Beban di Home, Katalog, dan Sablon | 4 skenario, 1.380 sampel, 0 error, paling lambat 830 ms (laptop, 4 Des 2026) | [skenario .jmx](05-automation/jmeter/) · [JMETER-FINDINGS.md](05-automation/jmeter/results/JMETER-FINDINGS.md) |
| **OWASP ZAP** (Security / DAST) | Kerentanan umum: header keamanan, CORS, clickjacking | 6 alert, 0 High, 3 Medium jadi BUG-12 s.d. BUG-14 (4 Des 2026) | [ZAP-FINDINGS.md](05-automation/security-dast/ZAP-FINDINGS.md) · [laporan HTML](05-automation/security-dast/zap-baseline-report-2026-12-04.html) |
| **HTTP smoke test** (Node) | 5 halaman utama merespons HTTP 200 | 5 dari 5 lolos (30 Nov 2026) | Hasilnya di test report §5 |

### Cara menjalankan ulang

- **Cypress:** dari folder `05-automation/`, jalankan `npx cypress run`. Skripnya di `cypress/e2e/smoke.cy.js`.
- **JMeter:** buka file `.jmx` di `05-automation/jmeter/` dengan JMeter 5.6.3 di laptop (tidak bisa jalan di VM ini karena proxy). Skenarionya: baseline 10 user, load 50, stress 200, spike 200.
- **ZAP:** pakai ZAP desktop 2.17.1 (bukan Docker — Docker berisiko memicu layar pemulihan BitLocker), Automated Scan tanpa login. Panduannya di [security-dast/zap-baseline.md](05-automation/security-dast/zap-baseline.md).
- **HTTP smoke test:** dijalankan ulang setelah ada perubahan di website.

## 8. Jadwal (Timeline)

Deadline pengumpulan laporan: **Sabtu, 5 Desember 2026**.

```mermaid
gantt
    title Jadwal Pengujian yajaya.store
    dateFormat  YYYY-MM-DD
    axisFormat  %d %b
    section Persiapan
    Inventaris website         :done, 2026-11-20, 1d
    Tahap 1 README + referensi :done, 2026-11-20, 1d
    Tahap 2 test plan          :done, 2026-11-20, 1d
    section Audit
    Tahap 3 test case manual   :done, 2026-11-20, 2026-11-27
    Tahap 4 bug report         :done, 2026-11-20, 2026-11-27
    section Laporan & eksekusi
    Tahap 5 test report        :done, 2026-11-29, 2026-12-04
    Tahap 6 automation         :done, 2026-11-30, 2026-12-04
    Tahap 7 wawancara          :2026-11-30, 2026-12-02
    Eksekusi formal + retest   :done, 2026-12-02, 2026-12-03
    Finalisasi laporan         :active, 2026-12-04, 2026-12-05
```

| Tahap | Target | Status |
|---|---|---|
| Inventaris website | 20 Nov 2026 | Selesai |
| Tahap 1: README + referensi | 20 Nov 2026 | Selesai |
| Tahap 2: test plan | 20 Nov 2026 | Selesai |
| Tahap 3: test case manual | 20–27 Nov 2026 | Selesai (di-push 27 Nov 2026) |
| Tahap 4: bug report | 20–27 Nov 2026 | Selesai (di-push 27 Nov 2026) |
| Tahap 5: test report | 29 Nov–4 Des 2026 | Selesai |
| Tahap 6: automation (Cypress, JMeter, ZAP) | 30 Nov–4 Des 2026 | Selesai (Cypress, JMeter, dan ZAP sudah jalan 4 Des 2026) |
| Tahap 7: wawancara QA/tester | 30 Nov–2 Des 2026 | Ditunda (Blocked, belum ada narasumber) |
| Eksekusi formal test case + retest | 2–3 Des 2026 | Selesai |
| Finalisasi laporan + push terakhir | 4–5 Des 2026 | Berjalan |

## 9. Diagram Alur

### Alur proses pengujian

```mermaid
flowchart LR
    A[Inventaris website] --> B[Test plan]
    B --> C[Test case manual]
    C --> D[Eksekusi formal]
    D --> E{Bug ketemu?}
    E -->|Ya| F[Bug report]
    F --> G[Retest]
    G --> D
    E -->|Tidak| H[Test report]
```

### Siklus hidup bug

```mermaid
flowchart TD
    A[Open: bug dilaporkan] --> B[Diverifikasi tester]
    B --> C{Keputusan}
    C -->|Bukan defect| D[Rejected]
    C -->|Diakui, ditunda| E[Deferred]
    C -->|Valid| F[Diperbaiki pemilik website]
    F --> G[Retest]
    G -->|Masih muncul| A
    G -->|Sudah tidak muncul| H[Closed]
```

### Alur order pelanggan

```mermaid
flowchart LR
    A[Buka yajaya.store] --> B[Cari produk di Katalog]
    B --> C[Buka detail produk]
    C --> D[Pesan Sekarang]
    D --> E[Chat WhatsApp]
    E --> F[Konfirmasi pesanan dan pembayaran]
    F --> G[Sablon dan produksi]
    G --> H[Tracking pesanan]
    H --> I[Selesai]
```

Tidak ada keranjang atau checkout di website — pemesanan dan pembayaran dikonfirmasi lewat WhatsApp.

## Pernyataan Akademik (Disclaimer)

Seluruh aktivitas pengujian yang terdokumentasi dalam repositori ini dilakukan secara etis dan semata-mata untuk keperluan pembelajaran akademik pada mata kuliah Testing & QA Perangkat Lunak di Universitas Pamulang. Pengujian dilakukan dari sudut pandang pelanggan (*black-box*), tanpa akses ke source code.

Pengujian tidak melibatkan tindakan eksploitatif atau pengujian keamanan invasif yang dapat mengganggu ketersediaan layanan maupun data pada situs web <https://www.yajaya.store/>. Pengujian keamanan (OWASP ZAP) hanya berupa pemindaian standar tanpa login, tanpa submit form, dan tanpa mengubah data. Tidak ada pesanan sungguhan yang dibuat dan tidak ada pesan WhatsApp yang dikirim selama pengujian; pengujian login hanya memakai akun tes "hansenfarm", bukan akun pribadi.
