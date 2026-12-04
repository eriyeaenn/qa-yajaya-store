# Pendekatan Manual Testing — yajaya.store

Manual testing di laporan ini memakai tiga keluarga teknik menurut
ISO/IEC/IEEE 29119-4: specification-based (black-box),
structure-based (white-box), dan experience-based. Grey-box bukan
keluarga keempat yang berdiri sendiri — grey-box itu gabungan
black-box dan white-box, yaitu pengujian dari luar tapi dibantu
pengetahuan sebagian struktur internal website.

## 1. Black-box (specification-based) — 33 test case

Tester hanya melihat perilaku website dari luar, tanpa tahu isi
kodenya. Yang diuji: apakah hasil yang tampil cocok dengan yang
diharapkan (harga, isi halaman, alur login, dan lain-lain).
Tekniknya: Equivalence Partitioning (EP), Boundary Value Analysis
(BVA), dan State Transition (ST). Contohnya:

- EP: TC-K01 (19 produk di katalog), TC-K03 (search "denim"),
  TC-K05 (filter Hoodie), TC-G01/TC-G02 (filter galeri).
- BVA: TC-SB01 dan TC-SB02 (kalkulator DTF, jumlah dan ukuran).
- ST: TC-L05 dan TC-L06 (rute /dashboard tanpa login dilempar
  ke /login), TC-L07 (login Google lalu kembali ke situs).
- Sisanya: TC-L01–TC-L04, TC-L08, TC-L09, TC-K02, TC-K06–TC-K11,
  TC-SB03, TC-G04, TC-B01, TC-NV01, TC-NV05–TC-NV07, plus tiga
  test case performa dan aksesibilitas (TC-PF03, TC-PF04, TC-AX02)
  yang diamati dari luar juga.

Total 33 dari 40 test case. Kolom Teknik di file test case
(`03-test-cases/test-cases-manual.md`) menandai masing-masing
dengan BB, BB-EP, BB-BVA, atau BB-ST.

## 2. Experience-based — 7 test case

Pengujian berdasarkan pengalaman tester: menebak di mana
kemungkinan salahnya (error guessing) dan menjelajah website
tanpa skrip kaku (exploratory). Test case yang memakai teknik
ini: TC-K04 (search "polo" yang ternyata memakai substring),
TC-K12 (gambar produk yang salah bentuk), TC-G03 (lightbox yang
rusak), TC-B02 (artikel blog dari 2024), TC-NV02 (harga kategori
di Home yang tidak cocok), TC-NV03 (judul katalog dobel), dan
TC-NV04 (footer tanpa spasi). Dua di antaranya (TC-K04 dan
TC-G03) campuran black-box dan experience-based. Justru dari
teknik inilah sebagian besar bug ketemu.

## 3. Grey-box — 6 test case

Enam test case dirancang dengan bantuan pengetahuan sebagian
struktur internal website yang kami ketahui dari inventaris
(peta rute, struktur dashboard, dan peran pengguna):

- TC-L05, TC-L06: menguji penjaga rute /dashboard dan
  /dashboard/pesanan/baru — kami tahu rute itu ada dan harusnya
  terkunci kalau belum login.
- TC-NV06: membuka langsung /cart, /checkout, dan /admin untuk
  memastikan ketiganya 404.
- TC-L07, TC-L08: login lalu memeriksa dashboard — kami tahu
  ada form order 6 langkah, tracking pesanan, dan invoice di
  dalamnya.
- TC-NV07: memeriksa /sitemap.xml — kami tahu isinya 7 halaman
  utama, 19 produk, dan 4 artikel blog.

Keenamnya tumpang tindih dengan label BB-ST/BB di file test
case, karena grey-box memang gabungan: perilakunya diuji dari
luar, tapi skenarionya disusun dari pengetahuan struktur di
dalam. Bukti eksekusinya ada di log eksekusi formal
(`04-manual-testing/execution-log-02-04-des-2026.md`).

## 4. White-box (structure-based) — tidak dilakukan

White-box tidak dilakukan dalam audit ini. Alasannya: laporan
ini ditulis murni dari sudut pandang pelanggan (eksternal), dan
source code website bukan bagian dari yang diuji — yang diuji
hanya perilaku website yang terlihat dari luar. Jadi tidak ada
test case white-box (statement coverage, branch coverage, dan
kawan-kawan) di laporan ini, dan tidak ada klaim coverage kode.

## Ringkasan

| Pendekatan | Jumlah test case | Keterangan |
|---|---|---|
| Black-box (specification-based) | 33 | Termasuk 3 test case performa/aksesibilitas |
| Experience-based | 7 | 2 di antaranya campuran dengan black-box |
| Grey-box | 6 | Tumpang tindih dengan black-box (gabungan) |
| White-box (structure-based) | 0 | Tidak dilakukan, di luar sudut pandang laporan |

Total test case tetap 40 — grey-box bukan tambahan di luar itu,
melainkan cara pandang kedua atas 6 test case yang sudah ada.
