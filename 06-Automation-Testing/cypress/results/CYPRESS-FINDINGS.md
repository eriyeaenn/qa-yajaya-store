# Cypress — catatan hasil run (Tahap 6)

## Ringkasan

Cypress 14.5.4 (Electron 130 headless, Node v24.22.1) — run pertama
3 Des 2026 14:46 WIB, durasi 23 detik, spec `cypress/e2e/smoke.cy.js`:

| | Jumlah |
|---|---|
| Total tes | 15 |
| Passing | 8 |
| Failing | 1 |
| Pending (di-skip) | 6 |

Log lengkap run pertama: `cypress-run-2026-12-03.log`; log run ulang: `cypress-run-2026-12-04.log`.

## Yang lolos (8)

- TC-PF04 homepage 200 + judul YAJAYA tampil (2218 ms)
- TC-L01/L02 halaman login & register hanya tombol Google (964 ms)
- TC-L05 /dashboard tanpa login dilempar ke /login (798 ms)
- TC-K01 katalog menampilkan 19 produk (1904 ms)
- TC-K03 search "denim" hanya Celana Denim (1518 ms)
- TC-K05 filter kategori Hoodie menghasilkan 1 produk (1169 ms)
- TC-K10 tombol Pesan Sekarang mengarah ke wa.me — hanya cek href (2509 ms)
- TC-NV06 /cart, /checkout, /admin menghasilkan 404 (141 ms)

## Yang gagal (1)

- **TC-K06 sortir harga rendah ke tinggi** — `AssertionError: Timed out
  retrying after 10000ms: Expected to find content: 'Rp10.000' but never did.`
  Screenshot bukti: `cypress/screenshots/smoke.cy.js/yajaya.store — smoke E2E
  -- TC-K06 sortir harga rendah ke tinggi, pertama Rp10.000 (failed).png`.
  Dari screenshot: kontrol sortir di halaman berupa dropdown "Harga"
  (bukan tombol bertuliskan "Harga: Rendah ke Tinggi"). Tes ini memakai
  `cy.contains('Harga: Rendah ke Tinggi').click({ force: true })` — klik
  itu kemungkinan hanya mengenai teks <option> tanpa mengubah nilai
  dropdown, sehingga sortir tidak pernah diterapkan. **Ini kemungkinan
  besar masalah selector di skrip tes, BUKAN bukti fitur sortir rusak.**
  Perlu diperbaiki (mis. `cy.get('select').select(...)`) lalu di-run ulang
  sebelum disimpulkan sebagai bug. Jangan dikutip sebagai bug baru dulu.

## Yang di-skip (6, pending)

- TC-SB01 kalkulator DTF (TODO: selector belum dipastikan)
- TC-G01 (BUG-01), TC-G03 (BUG-02), TC-NV01 (BUG-03), TC-K04 (BUG-05),
  TC-NV05 (BUG-10) — sengaja di-skip karena bug-nya sudah ada.

## Catatan penting soal TC-K10

Tes Cypress TC-K10 hanya memeriksa **ada** link `wa.me/628568703266` di
halaman `/produk/kaos-30s` — dan link itu ada, jadi tes lolos. Tes ini
**tidak** memeriksa tombol "Pesan Sekarang" itu sendiri. Eksekusi manual
3 Des 2026 menemukan tombol "Pesan Sekarang" kini mengarah ke /login
(BUG-11, Major). Kedua temuan ini tidak bertentangan: link wa.me masih
ada di halaman (mis. tombol chat), tapi tombol Pesan Sekarang sudah
berubah tujuannya. Jangan pakai hasil Cypress TC-K10 untuk membantah
BUG-11.

## Cara menjalankan ulang

Cypress terinstal di `~/workspace/tools/cypress-run` (binary cache di
`~/workspace/tools/cypress-cache`, BUKAN di dalam folder repo — jangan
di-push; `node_modules` tidak boleh masuk repo). Perintah run:

```bash
cd ~/workspace/tools/cypress-run
CYPRESS_CACHE_FOLDER=~/workspace/tools/cypress-cache \
NODE_PATH=~/workspace/tools/cypress-run/node_modules \
./node_modules/.bin/cypress run \
  --project ~/workspace/qa-yajaya-store/06-Automation-Testing \
  --spec /home/hatch/workspace/qa-yajaya-store/06-Automation-Testing/cypress/e2e/smoke.cy.js \
  --config supportFile=false
```

Catatan install: unduhan binary Cypress sempat gagal di dalam npm
(checksum tidak cocok, file terpotong ~5 MB — pola yang sama dengan
gagalnya Playwright dulu); berhasil setelah unduh manual via curl
(sha512 terverifikasi cocok) + `CYPRESS_INSTALL_BINARY`. Penyebab lain:
`/tmp` di VM ini hanya 512 MB dan sempat penuh saat ekstrak — install
dipindah ke `~/workspace/tools/` (disk utama 7,4 GB kosong).

## Run ulang 4 Des 2026 — 9 lolos, 0 gagal

Setelah run pertama, selector TC-K06 diperbaiki dua hal: kontrol
sortir dipilih lewat `cy.get('select').select('harga-asc')` (bukan
klik teks option), dan assert harga ditulis pakai spasi sesuai
render halaman (`'Rp 10.000'`, bukan `'Rp10.000'`). Screenshot run
pertama membuktikan sortirnya sendiri sudah benar sejak awal
(produk pertama "Jasa Sablon DTF Satuan", Rp 10.000) — yang salah
hanya skrip tesnya.

Run ulang 4 Des 2026, 16 detik, spec `cypress/e2e/smoke.cy.js`:

| | Jumlah |
|---|---|
| Total tes | 15 |
| Passing | 9 |
| Failing | 0 |
| Pending (di-skip) | 6 |

Semua spec lolos. Screenshot gagal dari run pertama sudah dihapus
karena kegagalannya tidak lagi ter-reproduksi.
