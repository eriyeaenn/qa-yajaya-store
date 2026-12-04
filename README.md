# QA Testing — Website yajaya.store

Laporan tugas Testing & QA: pengujian website katalog kaos polos dan sablon DTF satuan milik Yajaya Store, Parung, Bogor. Pengujian dilakukan murni dari sudut pandang pelanggan (external / customer perspective): semua yang diuji adalah antarmuka pengguna, alur bisnis, perilaku HTTP dan performa, serta validasi input dari luar. Pengujian white-box belum dapat dilakukan karena kelompok tidak memperoleh akses ke source code backend. Oleh karena itu, pengujian yang telah dilakukan pada tahap ini berfokus pada black-box testing dari sisi pelanggan. Keterbatasan white-box testing akan dicatat dalam laporan dan dikonsultasikan kepada dosen/pihak terkait.

Standar acuan: ISO/IEC/IEEE 29119 dan ISO/IEC 25010:2023. Semua standar dan jurnal yang dipakai terbit 2022–2026, lengkapnya di [02-Standards-References/standards-journals.md](02-Standards-References/standards-journals.md).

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

- [1. Profil Objek Uji](#1-profil-objek-uji)
- [2. Sudut Pandang Pengujian](#2-sudut-pandang-pengujian)
- [3. Alasan Pemilihan Metode](#3-alasan-pemilihan-metode)
- [4. Status Proyek](#4-status-proyek)
- [5. Struktur Repository](#5-struktur-repository)
- [6. Menjalankan Test Otomatis](#6-menjalankan-test-otomatis)
- [7. Jadwal (Timeline)](#7-jadwal-timeline)
- [8. Diagram Alur](#8-diagram-alur)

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
- Yang **tidak** diuji adalah kode sumber, database, API internal, dan unit test di level kode. White-box testing dan code-level unit testing dinyatakan **out-of-scope** di [03-QA-Planning/test-plan.md](03-QA-Planning/test-plan.md).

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
- **Alat Otomatis:** Cypress untuk E2E, Apache JMeter untuk performance testing, dan OWASP ZAP untuk security DAST (direncanakan, Tahap 6).

## 4. Status Proyek

- **Inventaris website:** selesai. Website multi-halaman, 19 produk, login Google-only, order lewat WhatsApp.
- **Test plan:** selesai, mengikuti inventaris terbaru.
- **Test case manual:** 40 test case, eksekusi formal selesai 2–3 Des 2026: 25 lolos, 11 gagal, 4 Blocked (62,5%).
- **Bug report:** 11 bug sudah didokumentasikan (BUG-01 sampai BUG-11), lengkap dengan langkah reproduksi, severity, dan priority — 4 Major, 4 Minor, 3 Cosmetic.
- **Test otomatis:** HTTP smoke test 5 dari 5 lolos. Cypress E2E sudah jalan (4 Des 2026): 9 dari 15 tes lolos, 0 gagal, 6 di-skip. JMeter tidak bisa jalan di VM (proxy) dan ZAP belum jalan (tidak ada Docker) — keduanya dicatat sebagai keterbatasan di test report.
- **Dashboard:** sudah diuji dengan akun Google (akun tes 'hansenfarm') — menu, statistik, form order 6 langkah, dan tracking sudah diperiksa. Yang belum bisa diuji: timeline tracking produksi dan invoice, karena keduanya baru muncul setelah ada pesanan.
- **Wawancara:** belum ada narasumber (Blocked di test report §6; dikerjakan menyusul setelah laporan ini). Panduan wawancara sudah siap; transkrip akan diisi setelah wawancara nyata (Tahap 7).

### Ringkasan Hasil

Eksekusi formal selesai 2–3 Desember 2026, hasilnya seperti ini:

- **Test case manual:** 40 dieksekusi — 25 lolos, 11 gagal, 4 Blocked (62,5% lolos). Yang Blocked: TC-L07 dan TC-L08 (login dan dashboard, butuh sign-in akun tes yang tidak tersedia di browser eksekusi), TC-L09, dan TC-AX02 (viewport mobile).
- **Bug:** 11 bug sudah didokumentasikan — 4 Major, 4 Minor, 3 Cosmetic. Daftar lengkapnya ada di `07-Bug-Reports/bug-reports.md`. Retest 3 Des 2026: BUG-01 sampai BUG-08 masih ada, BUG-09 dan BUG-10 sudah tidak muncul, plus 1 bug baru BUG-11 (Major, regresi tombol "Pesan Sekarang").
- **Test otomatis:** Cypress E2E 9 dari 15 tes lolos, 0 gagal, 6 di-skip (run ulang 4 Des 2026). HTTP smoke test 5 dari 5 lolos. JMeter dan ZAP dicatat sebagai keterbatasan (lihat test report §5).
- **Verdict: belum layak rilis.** Tiga bug Major lama masih ada (BUG-01, BUG-02, BUG-03) ditambah regresi Major baru (BUG-11). Rincian lengkapnya ada di `09-Final-Report/test-report.md`.

> Catatan: laporan ini disusun sebagai tugas kuliah Testing & QA; semua temuan berasal dari pengujian langsung di website yajaya.store dari sudut pandang pelanggan, tanpa akses ke source code.

## 5. Struktur Repository

```
qa-yajaya-store/
├── README.md
├── 01-Project-Overview/
│   ├── README.md
│   └── site-inventory-2026-11-20.md        # Inventaris website (multi-halaman, 19 produk, login)
├── 02-Standards-References/
│   ├── README.md
│   └── standards-journals.md               # Standar ISO/IEEE & jurnal 2022–2026
├── 03-QA-Planning/
│   ├── README.md
│   └── test-plan.md                        # Test plan
├── 04-Test-Cases/
│   ├── README.md
│   └── test-cases-manual.md                # Test case manual (40 test case)
├── 05-Manual-Testing/
│   ├── README.md                           # Pendekatan + ringkasan manual testing
│   ├── black-box-testing/                  # Pendekatan black-box (33 test case)
│   ├── grey-box-testing/                   # Pendekatan grey-box (6 test case)
│   ├── white-box-testing/                  # White-box tidak dilakukan
│   ├── execution-log-02-04-des-2026.md     # Log eksekusi formal 40 test case
│   ├── execution-log-2026-12-02.md         # Log harian 2 Des 2026
│   └── testing-evidence/                   # Screenshot bukti pengujian
├── 06-Automation-Testing/
│   ├── README.md
│   ├── cypress/                            # Cypress E2E + hasil run
│   ├── jmeter/                             # JMeter + hasil (keterbatasan proxy)
│   └── security-dast/                      # Panduan baseline OWASP ZAP
├── 07-Bug-Reports/
│   ├── README.md
│   └── bug-reports.md                      # Bug report (11 bug)
├── 08-Interview/
│   ├── README.md
│   └── interview-guide.md                  # Panduan wawancara (Blocked)
└── 09-Final-Report/
    ├── README.md
    └── test-report.md                      # Laporan akhir (verdict: belum layak rilis)
```

Tautan langsung ke file-file utama:

- [Inventaris Website](01-Project-Overview/site-inventory-2026-11-20.md)
- [Test Plan](03-QA-Planning/test-plan.md)
- [Standar & Jurnal](02-Standards-References/standards-journals.md)

## 6. Menjalankan Test Otomatis

Test otomatis di proyek ini dijalankan di Tahap 6: Cypress untuk E2E (sudah jalan, 9 dari 15 tes lolos), Apache JMeter untuk performance testing, dan OWASP ZAP untuk security DAST. Panduan instalasi dan eksekusi ada di folder masing-masing (06-Automation-Testing/). HTTP smoke test (Node) sudah jalan dengan hasil 5 dari 5 lolos dan akan dijalankan ulang setelah ada perubahan.

## 7. Jadwal (Timeline)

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
    Tahap 3 test case manual   :done, 2026-11-27, 1d
    Tahap 4 bug report         :done, 2026-11-27, 1d
    section Laporan & eksekusi
    Tahap 5 test report        :active, 2026-11-29, 2d
    Tahap 6 automation         :2026-11-30, 3d
    Tahap 7 wawancara          :2026-11-30, 3d
    Eksekusi formal + retest   :2026-12-02, 3d
    Finalisasi laporan         :2026-12-04, 2d
```

| Tahap | Target | Status |
|---|---|---|
| Inventaris website | 20 Nov 2026 | Selesai |
| Tahap 1: README + referensi | 20 Nov 2026 | Selesai |
| Tahap 2: test plan | 20 Nov 2026 | Selesai |
| Tahap 3: test case manual | 28–29 Nov 2026 | Selesai (di-push 27 Nov 2026) |
| Tahap 4: bug report | 28–29 Nov 2026 | Selesai (di-push 27 Nov 2026) |
| Tahap 5: test report | 29–30 Nov 2026 | Selesai |
| Tahap 6: automation (Cypress, JMeter, ZAP) | 30 Nov–2 Des 2026 | Selesai (Cypress jalan; JMeter & ZAP keterbatasan) |
| Tahap 7: wawancara QA/tester | 30 Nov–2 Des 2026 | Ditunda (Blocked, belum ada narasumber) |
| Eksekusi formal test case + retest | 2–4 Des 2026 | Selesai |
| Finalisasi laporan + push terakhir | 4–5 Des 2026 | Berjalan |

## 8. Diagram Alur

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
