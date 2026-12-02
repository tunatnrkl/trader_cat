// Maket sayfalarının ekran görüntüleri. Kullanım: node tasarim/v63-maket/cek.js <sayfa.html> <çıktı.png> [genişlik] [yükseklik] [tam:1]
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [f, o, w, h, full] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: +(w || 1600), height: +(h || 900) }, deviceScaleFactor: 2 })).newPage();
 const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) });
 await p.goto('file://' + path.resolve(f)); await p.waitForTimeout(600); await p.screenshot({ path: o, fullPage: full === '1' }); console.log(o, errs.length ? 'HATA ' + errs.join(' | ') : 'temiz'); await b.close() })();
