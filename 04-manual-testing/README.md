# Manual Testing

Folder ini berisi hasil pengujian manual website yajaya.store: pendekatan pengujian, log eksekusi, dan bukti (screenshot).

Manual testing di laporan ini memakai tiga keluarga teknik menurut ISO/IEC/IEEE 29119-4: specification-based (black-box), structure-based (white-box), dan experience-based. Grey-box bukan keluarga keempat yang berdiri sendiri — grey-box itu gabungan black-box dan white-box, yaitu pengujian dari luar tapi dibantu pengetahuan sebagian struktur internal website.

## Isi folder

- [black-box-testing/](black-box-testing/) — pendekatan black-box, 33 test case
- [grey-box-testing/](grey-box-testing/) — pendekatan grey-box, 6 test case
- [white-box-testing/](white-box-testing/) — white-box tidak dilakukan (di luar sudut pandang laporan)
- [execution-log-02-04-des-2026.md](execution-log-02-04-des-2026.md) — log eksekusi formal 40 test case (28 lolos, 11 gagal, 1 blocked)
- [execution-log-2026-12-02.md](execution-log-2026-12-02.md) — log harian 2 Des 2026 (6 test case oleh Willy Saputro)
- [testing-evidence/](testing-evidence/) — screenshot bukti pengujian

## Experience-based — 7 test case

Pengujian berdasarkan pengalaman tester: menebak di mana kemungkinan salahnya (error guessing) dan menjelajah website tanpa skrip kaku (exploratory). Test case yang memakai teknik ini: TC-K04 (search "polo" yang ternyata memakai substring), TC-K12 (gambar produk yang salah bentuk), TC-G03 (lightbox yang rusak), TC-B02 (artikel blog dari 2024), TC-NV02 (harga kategori di Home yang tidak cocok), TC-NV03 (judul katalog dobel), dan TC-NV04 (footer tanpa spasi). Dua di antaranya (TC-K04 dan TC-G03) campuran black-box dan experience-based. Justru dari teknik inilah sebagian besar bug ketemu.

## Ringkasan

| Pendekatan | Jumlah test case | Keterangan |
| --- | --- | --- |
| Black-box (specification-based) | 33 | Termasuk 3 test case performa/aksesibilitas |
| Experience-based | 7 | 2 di antaranya campuran dengan black-box |
| Grey-box | 6 | Tumpang tindih dengan black-box (gabungan) |
| White-box (structure-based) | 0 | Tidak dilakukan, di luar sudut pandang laporan |

Total test case tetap 40 — grey-box bukan tambahan di luar itu, melainkan cara pandang kedua atas 6 test case yang sudah ada.
