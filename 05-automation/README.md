# Automation

Folder ini berisi skrip dan hasil pengujian otomatis website yajaya.store (Tahap 6):

- [cypress/](cypress/) — skrip Cypress E2E (`e2e/smoke.cy.js`) dan hasil run: 4 Des 2026, 9 dari 15 tes lolos, 0 gagal, 6 di-skip.
- [jmeter/](jmeter/) — skrip load test (baseline, load 50, stress 200, spike 200) dan hasil run di laptop 4 Des 2026: 1.380 sampel, 0 error, paling lambat 830 ms (JMeter tidak bisa jalan di VM ini karena proxy).
- [security-dast/](security-dast/) — panduan baseline scan OWASP ZAP dan hasil scan 4 Des 2026 (ZAP desktop 2.17.1): 6 alert, 0 High, 3 Medium jadi BUG-12 s.d. BUG-14.

HTTP smoke test (Node) 5 dari 5 lolos — hasilnya ada di test report §5.
