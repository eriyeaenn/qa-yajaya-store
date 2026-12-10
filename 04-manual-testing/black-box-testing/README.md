# Black-box Testing (specification-based) — 32 test case

Tester hanya melihat perilaku website dari luar, tanpa tahu isi kodenya. Yang diuji: apakah hasil yang tampil cocok dengan yang diharapkan (harga, isi halaman, alur login, dan lain-lain).

Tekniknya: Equivalence Partitioning (EP), Boundary Value Analysis (BVA), dan State Transition (ST). Contohnya:

- EP: TC-K01 (19 produk di katalog), TC-K03 (search "denim"), TC-K05 (filter Hoodie), TC-G01/TC-G02 (filter galeri).
- BVA: TC-SB01 dan TC-SB02 (kalkulator DTF, jumlah dan ukuran).
- ST: TC-L05 dan TC-L06 (rute /dashboard tanpa login dilempar ke /login), TC-L07 (login Google lalu kembali ke situs).
- Sisanya: TC-L01–TC-L04, TC-L08, TC-K02, TC-K06–TC-K11, TC-SB03, TC-G04, TC-B01, TC-NV01, TC-NV05–TC-NV07, plus tiga test case performa dan aksesibilitas (TC-PF03, TC-PF04, TC-AX02) yang diamati dari luar juga.

Total 32 dari 39 test case. Kolom Teknik di file test case (`../../03-test-cases/test-cases-manual.md`) menandai masing-masing dengan BB, BB-EP, BB-BVA, atau BB-ST.

Teknik yang dipakai di sini: equivalence partitioning, boundary value analysis, decision table, dan state transition.
