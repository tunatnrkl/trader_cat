// v63 Faz 1: Bölüm 3'ün yeniden ölçümü (index.html'i yalnız OKUR). Kullanım: node tasarim/v63-maket/olc-teshis.js [url]
// Çıktı: tasarim/v63-maket/teshis-olcum.json + konsol özeti.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const URL = process.argv[2] || 'file:///home/user/trader_cat/index.html';
const VPS = { masa: { viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 }, tel: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };
const BASE = () => {
  S.fix = 1; S.introDone = 1; S.hintOff = 1; S.shopOn = 1; S.shopIntro = 1; S.mk1 = 1; S.mk2 = 1;
  S.pr = 1; S.open = COINS.map((_, i) => i < 7 ? 1 : 0); S.co[0] = 1; S.co[1] = 1;
  S.cash = D(21840000); S.rob = 1; S.en = 200; S.auto = 1; S.robOn = 1; S.rlv[1] = 1; S.rl[1] = 1; G.ci = 5; G.cat = 1; G.lev = 4;
  try { econSync() } catch (e) { } SD = ''; SH = ''; ready(); ui(); try { layersOff() } catch (e) { }
};
(async () => {
  const b = await chromium.launch(), out = {};
  for (const m of ['masa', 'tel']) for (const lang of ['tr', 'en']) {
    const ctx = await b.newContext(VPS[m]);
    await ctx.addInitScript(l => { try { if (!sessionStorage.__v) { localStorage.removeItem('trading-idle-save'); sessionStorage.__v = 1 } localStorage.setItem('ti-lang', l) } catch (e) { } }, lang);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL + '?nomenu&lang=' + lang); await p.waitForTimeout(1300);
    await p.evaluate(BASE); await p.waitForTimeout(700);
    const r = await p.evaluate(() => {
      const R = e => { if (!e) return null; const q = e.getBoundingClientRect(); return { l: +q.left.toFixed(1), t: +q.top.toFixed(1), r: +q.right.toFixed(1), b: +q.bottom.toFixed(1), w: +q.width.toFixed(1), h: +q.height.toFixed(1) } };
      const st = document.querySelector('#stage'), k = st.getBoundingClientRect().width / st.offsetWidth;
      const mon = R(document.querySelector('#mon')), scr = R(document.querySelector('#mon .swrap') || document.querySelector('#screen') || document.querySelector('#mon .screen'));
      const bez = { ust: scr.t - mon.t, sol: scr.l - mon.l, sag: mon.r - scr.r, cene: mon.b - scr.b };
      const bezS = Object.fromEntries(Object.entries(bez).map(([a, v]) => [a, +(v / k).toFixed(1)]));
      const cs = getComputedStyle(document.querySelector('#mon'));
      const rootcs = getComputedStyle(document.documentElement);
      const cards = []; document.querySelectorAll('#right .sc, .sc.bob').forEach(c => {
        const cr = c.getBoundingClientRect(); if (!cr.width) return;
        c.querySelectorAll('button,.go,.sw').forEach(x => { const xr = x.getBoundingClientRect(); if (!xr.width) return; const over = Math.max(xr.right - cr.right, cr.left - xr.left, xr.bottom - cr.bottom, cr.top - xr.top); if (over > .5) cards.push({ kart: c.dataset.k || c.className, dugme: (x.dataset.a || x.className || x.tagName), kartSag: +cr.right.toFixed(1), dugmeSag: +xr.right.toFixed(1), tasma: +over.toFixed(1), metin: x.textContent.trim().slice(0, 14) }) })
      });
      const bob = document.querySelector('.sc.bob'); const bobRows = bob ? [...bob.querySelectorAll('.br')].map(br => { const go = br.querySelector('.go,.mx,.pbtn'); return { etiket: br.querySelector('small') && br.querySelector('small').textContent, kartSag: +bob.getBoundingClientRect().right.toFixed(1), dugmeSag: go ? +go.getBoundingClientRect().right.toFixed(1) : null, fiyat: go ? go.textContent.trim() : '' } }) : [];
      const cat = document.querySelector('#catc'), dog = document.querySelector('#dogc');
      const art = { kedi: { izgara: cat.width / 4 + '×' + cat.height / 4, css: R(cat).w, spx_css: +(R(cat).w / (cat.width / 4) / k).toFixed(3) }, kopek: { izgara: dog.width / 4 + '×' + dog.height / 4, css: R(dog).w, spx_css: +(R(dog).w / (dog.width / 4) / k).toFixed(3) }, apx: getComputedStyle(st).getPropertyValue('--apx') };
      return { olcek: +k.toFixed(4), mon, ekran: scr, cerceve_ekranpx: bez, cerceve_sahnepx: bezS, monBg: cs.backgroundImage.slice(0, 120), duvar: [rootcs.getPropertyValue('--room-1').trim(), rootcs.getPropertyValue('--room-2').trim()], tasmalar: cards, bobby: bobRows, sanat: art };
    });
    r.hatalar = errs; out[m + '-' + lang] = r; await ctx.close();
  }
  // saf ölçümler (tek sayfa)
  const ctx = await b.newContext(VPS.masa); const p = await ctx.newPage(); await p.goto(URL + '?nomenu'); await p.waitForTimeout(1000);
  out.saf = await p.evaluate(() => {
    const cols = new Set(), poses = [];
    for (const by of [0, 1]) for (const tail of [0, 1, 2, 3]) for (const eat of [0, 1, 2]) for (const eye of ['', 'c']) for (const ear of [0, 1]) for (const lick of [0, 1]) poses.push({ by, tail, eat, eye, ear, lick, _cos: '' });
    for (const o of poses) { const c = render(catGrid2(o), 1, { ol: V62.OL }); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 255) cols.add('#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase()) }
    const br = {}; TREE.forEach(n => { const tot = (n.c || n.cost || []).reduce ? (n.c || n.cost || []).reduce((a, v) => a + v, 0) : 0; br[n.b] = (br[n.b] || 0) + tot });
    const cosT = {}; COS.forEach(x => cosT[x.c] = (cosT[x.c] || 0) + (x.p * (typeof COSM !== 'undefined' ? COSM : 1)));
    return { kediRenkleri: [...cols].sort(), pozSayisi: poses.length, agacDugum: TREE.length, agacOrnek: JSON.stringify(TREE[0]).slice(0, 200), dalToplam: br, SHOPP, COSham: COS.map(x => x.id + ':' + x.p).join(' '), PATI: typeof PATI !== 'undefined' ? PATI : null, JPV: typeof JPV !== 'undefined' ? JPV : null, stkClamp: String(stkDown).length };
  });
  out.saf.important = (fs.readFileSync('/home/user/trader_cat/index.html', 'utf8').match(/!important/g) || []).length;
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'teshis-olcum.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1).slice(0, 9000));
})();
