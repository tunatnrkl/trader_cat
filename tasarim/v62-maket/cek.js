/* v62-maket ekran görüntüsü + denetim aracı.
   Kullanım: node cek.js [sayfa-adı ...]   (ör. node cek.js 1-ana)  → png/<ad>-masa.png, png/<ad>-tel.png
   Denetim: sahne dışına taşan / kendi kutusundan taşan metin, telefonda 30 sahne px altı yazı. */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const dir = __dirname, out = path.join(dir, 'png'); fs.mkdirSync(out, { recursive: true });
const pages = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(dir).filter(f => /^\d.*\.html$/.test(f)).map(f => f.replace('.html', ''));
(async () => {
  const b = await chromium.launch();
  for (const pg of pages) for (const [mode, vp] of [['masa', { width: 1600, height: 900 }], ['tel', { width: 844, height: 390 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: false, hasTouch: mode === 'tel' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('file://' + path.join(dir, pg + '.html') + (mode === 'tel' ? '?tel' : ''));
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const rep = await p.evaluate((tel) => {
      const S = document.getElementById('stage'), k = S.getBoundingClientRect().width / S.offsetWidth, sr = S.getBoundingClientRect();
      const bad = [], small = [];
      for (const el of S.querySelectorAll('*')) {
        if (el.closest('[data-noqa]')) continue;
        const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
        if (hasText) {
          if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible') bad.push('kırpık: ' + el.textContent.trim().slice(0, 40));
          const r = el.getBoundingClientRect();
          let clip = false; for (let a = el.parentElement; a && a !== S; a = a.parentElement) { const ac = getComputedStyle(a); if (ac.overflow !== 'visible') { const ar = a.getBoundingClientRect(); if (r.top >= ar.bottom - 1 || r.bottom <= ar.top + 1 || r.left >= ar.right - 1) { clip = true; break; } } }
          if (clip) continue;
          if (r.right > sr.right + 1 || r.left < sr.left - 1 || r.bottom > sr.bottom + 1) bad.push('sahne dışı: ' + el.textContent.trim().slice(0, 40));
          const fs = parseFloat(cs.fontSize); if (tel && fs < 30 && !el.closest('[data-small-ok]')) small.push(fs + 'px: ' + el.textContent.trim().slice(0, 30));
        }
      }
      return { k: +k.toFixed(4), bad: [...new Set(bad)], small: [...new Set(small)] };
    }, mode === 'tel');
    await p.screenshot({ path: path.join(out, `${pg}-${mode}.png`) });
    console.log(pg, mode, 'ölçek', rep.k, errs.length ? 'HATA ' + errs.join(' | ') : 'konsol temiz', rep.bad.length ? '\n  TAŞMA ' + rep.bad.join('\n  TAŞMA ') : '', rep.small.length ? '\n  KÜÇÜK ' + rep.small.join('\n  KÜÇÜK ') : '');
    await ctx.close();
  }
  await b.close();
})();
