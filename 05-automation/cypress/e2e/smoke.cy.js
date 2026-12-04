// Cypress E2E smoke — yajaya.store (Tahap 6)
// Tiap tes memetakan ke test case manual di 03-test-cases/test-cases-manual.md.
// Yang manualnya PASS -> di-assert. Yang manualnya FAIL -> it.skip + BUG.
// Dijalankan: npx cypress run --spec cypress/e2e/smoke.cy.js
// Verifikasi situs 30 Nov 2026 17:5x WIB: HTTP smoke 5/5 lolos
// (homepage 200, 835 ms, title YAJAYA, chunk _next/static ada).

describe('yajaya.store — smoke E2E', () => {
  it('TC-PF04: homepage 200 + judul YAJAYA tampil', () => {
    cy.visit('/');
    cy.contains('YAJAYA', { timeout: 10000 }).should('be.visible');
  });

  it('TC-L01/TC-L02: halaman login & register hanya tombol Google', () => {
    cy.visit('/login');
    cy.contains('Masuk ke Akun Anda').should('be.visible');
    cy.contains('Lanjutkan dengan Google').should('be.visible');
    cy.visit('/register');
    cy.contains('Daftar Akun Baru').should('be.visible');
    cy.contains('Daftar Cepat dengan Google').should('be.visible');
  });

  it('TC-L05: /dashboard tanpa login dilempar ke /login', () => {
    cy.visit('/dashboard', { failOnStatusCode: false });
    cy.url().should('include', '/login');
  });

  it('TC-K01: katalog menampilkan 19 produk', () => {
    cy.visit('/katalog');
    // jumlah kartu produk dihitung dari link detail /produk/
    cy.get('a[href*="/produk/"]').should('have.length', 19);
  });

  it('TC-K03: search "denim" hanya Celana Denim', () => {
    cy.visit('/katalog');
    cy.get('input[type="search"], input[placeholder*="ari" i]')
      .first()
      .type('denim');
    cy.contains('Celana Denim').should('be.visible');
    cy.get('a[href*="/produk/"]').should('have.length', 1);
  });

  it('TC-K05: filter kategori Hoodie menghasilkan 1 produk', () => {
    cy.visit('/katalog');
    cy.contains('Hoodie').first().click();
    cy.get('a[href*="/produk/"]').should('have.length', 1);
  });

  it('TC-K06: sortir harga rendah ke tinggi, pertama Rp 10.000', () => {
    cy.visit('/katalog');
    // Kontrol sortir adalah satu dropdown <select> (bukan tombol):
    // option "Harga: Rendah ke Tinggi" bernilai harga-asc
    // (dicek live 4 Des 2026 dari HTML /katalog).
    cy.get('select').select('harga-asc');
    cy.contains('Rp 10.000').should('be.visible');
  });

  // TC-SB01 (manual PASS, tapi selector jumlah/ukuran di /sablon belum
  // dipastikan dari DOM — jangan di-assert sebelum run pertama):
  // /sablon, jumlah 3, ukuran Logo -> total Rp30.000.
  // Saat run pertama: catat selector input jumlah + pilihan ukuran Logo,
  // ganti it.skip jadi it dan isi langkahnya, lalu jalankan ulang.
  it.skip('TC-SB01: kalkulator DTF Logo x3 = Rp30.000 (TODO: selector)', () => {});

  it('TC-K10: tombol Pesan Sekarang mengarah ke wa.me (hanya cek href, jangan klik kirim)', () => {
    cy.visit('/produk/kaos-30s');
    cy.get('a[href*="wa.me/628568703266"]').should('exist');
  });

  it('TC-NV06: /cart, /checkout, /admin menghasilkan 404', () => {
    for (const p of ['/cart', '/checkout', '/admin']) {
      cy.request({ url: p, failOnStatusCode: false }).its('status').should('eq', 404);
    }
  });

  // --- TC yang manualnya sudah FAIL: sengaja di-skip, jangan dihapus ---
  // BUG-01 (Major): filter galeri malah buka lightbox — TC-G01/G02/G04
  it.skip('TC-G01: filter galeri Komunitas (BUG-01)', () => {});
  // BUG-02 (Major): lightbox overlay tembus + caption salah — TC-G03
  it.skip('TC-G03: lightbox galeri Sablon Plastisol (BUG-02)', () => {});
  // BUG-03 (Major): kartu Polo Shirt di Home ke /dashboard/pesanan/baru — TC-NV01
  it.skip('TC-NV01: kartu Polo Shirt di Home (BUG-03)', () => {});
  // BUG-05 (Minor): search "polo" menampilkan 2 Kaos Polos — TC-K04
  it.skip('TC-K04: search "polo" (BUG-05)', () => {});
  // BUG-10 (kandidat Minor): iframe peta /kontak kosong — TC-NV05
  it.skip('TC-NV05: peta di /kontak (BUG-10)', () => {});
});
