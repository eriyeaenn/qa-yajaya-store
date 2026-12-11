# Grey-box Testing — 6 test case

Enam test case dirancang dengan bantuan pengetahuan sebagian struktur internal website yang kami ketahui dari inventaris (peta rute, struktur dashboard, dan peran pengguna):

- TC-L05, TC-L06: menguji penjaga rute /dashboard dan /dashboard/pesanan/baru — kami tahu rute itu ada dan harusnya terkunci kalau belum login.
- TC-NV06: membuka langsung /cart, /checkout, dan /admin untuk memastikan ketiganya 404.
- TC-L07, TC-L08: login lalu memeriksa dashboard — kami tahu ada form order 6 langkah, tracking pesanan, dan invoice di dalamnya.
- TC-NV07: memeriksa /sitemap.xml — kami tahu isinya 7 halaman utama, 19 produk, dan 4 artikel blog.

Keenamnya tumpang tindih dengan label BB-ST/BB di file test case, karena grey-box memang gabungan: perilakunya diuji dari luar, tapi skenarionya disusun dari pengetahuan struktur di dalam. Bukti eksekusinya ada di log eksekusi formal (`../execution-log-02-04-des-2026.md`).

Grey-box di sini berarti penguji tahu cara kerja umum fitur, tapi tidak melihat kode sumbernya.
