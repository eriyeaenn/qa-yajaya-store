// Cypress E2E — yajaya.store (Tahap 6, DRAFT lokal, BELUM di-push)
// Dasar: test case manual 03-test-cases (40 TC) + inventaris 20 Nov 2026.
// Hanya TC yang manualnya PASS yang di-assert; TC yang sudah FAIL manual
// ditulis it.skip + nomor BUG-nya, supaya run tetap hijau dan bug lama
// tidak ketutup. Selector ditulis dari teks yang terlihat (cy.contains),
// BUKAN dari class/id — wajib dipastikan saat run pertama di mesin yang
// sudah install Cypress (npm i -D cypress). Jalankan: npx cypress run
// Catatan: jangan klik tombol kirim WA / jangan login Google di run ini.
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.yajaya.store',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents() {
      // tidak ada plugin dulu
    },
  },
});
