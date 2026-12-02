// v63 maket sahneleri (oyun-kopya.html üzerinde). Kullanım: node tasarim/v63-maket/sahne-v63.js [süzgeç-regex]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const DIR = __dirname, OUT = path.join(DIR, 'png'); fs.mkdirSync(OUT, { recursive: true });
const FILT = process.argv[2] ? new RegExp(process.argv[2]) : null;
const VPS = { masa: { viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 }, tel: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };
const BASE = (o) => {
  S.fix = 1; S.introDone = 1; S.hintOff = 1; S.shopOn = 1; S.shopIntro = 1; S.mk1 = 1; S.mk2 = 1;
  S.pr = 1; S.patiT = 12; S.pati = 12; S.open = COINS.map((_, i) => i < 7 ? 1 : 0); S.co[0] = 1; S.co[1] = 1;
  S.cash = D(21840000); S.stp = S.cash * 6n / 10n; S.rob = 1; S.en = 200; S.auto = 1; S.robOn = 1;
  S.rlv[1] = 3; S.rl[1] = 2; S.cl[5] = 2; S.ll[5] = 3; G.ci = 5; G.cat = 1; G.lev = 4;
  if (o && o.bg) { S.cos.eq.bg = o.bg } if (o && o.stk) { S.cos.shop = 1; S.cos.own = Object.assign(S.cos.own || {}, { spati: 1, skalp: 1, sroket: 1, rsb: 1, rsl: 1, rbm: 1, rkb: 1 }); S.cos.stk = o.stk }
  if (o && o.kit) { S.cos.eq.catKit = o.kit; S.cos.eq.dogKit = o.kit2 || o.kit }
  if (o && o.cos) { S.cos.eq.cat = o.cos[0]; S.cos.eq.dog = o.cos[1] }
  try { econSync() } catch (e) { } SD = ''; SH = ''; try { LH = '' } catch (e) { } try { applyCos() } catch (e) { }
  ready(); ui(); try { layersOff() } catch (e) { } try { renderStk() } catch (e) { } CH.cat.key = 'x';
};
const SC = []; const sc = (id, q, fn, o) => SC.push(Object.assign({ id, q, fn }, o || {}));
const W = (p, ms) => p.waitForTimeout(ms);
const ROOMS = ['', 'rbordo', 'rorman', 'rkomur', 'rokyanus', 'rgunbatimi'];
sc('mon-once', '', p => p.evaluate(BASE, {}), { m: ['masa', 'tel'] });
for (const v of ['A', 'B']) for (const r of ROOMS) sc(`mon-${v}-${r || 'varsayilan'}`, `mon=${v}&sprite=1`, p => p.evaluate(BASE, { bg: r }), { m: r ? ['masa'] : ['masa', 'tel'] });
const STK = [{ id: 'rsl', x: .06, y: .02, r: -6 }, { id: 'rbm', x: .3, y: .02, r: 5 }, { id: 'rsb', x: .015, y: .3, r: 3 }, { id: 'rkb', x: .985, y: .55, r: -4 }, { id: 'spati', x: .12, y: .955, r: -8 }, { id: 'skalp', x: .9, y: .95, r: 6 }, { id: 'sroket', x: .72, y: .955, r: 0 }, { id: 'rsl', x: .8, y: .02, r: 4 }];
const snapAll = () => { S.cos.stk.forEach((s, i) => { const p = stkSnap(s.x * stkZones().W, s.y * stkZones().H); s.x = p.x; s.y = p.y; s.z = p.z }); renderStk() };
sc('cerceve-stickerlar', 'mon=A&frame=1&sprite=1', async p => { await p.evaluate(BASE, { stk: STK }); await W(p, 300); await p.evaluate(snapAll); }, { m: ['masa', 'tel'] });
sc('cerceve-duzenle', 'mon=A&frame=1&sprite=1', async p => { await p.evaluate(BASE, { stk: STK }); await W(p, 300); await p.evaluate(() => { stkEdit(true) }); await W(p, 200); await p.evaluate(snapAll); await p.evaluate(() => { const Z = stkZones(); stkDragDemo(1, Z.W * .32, Z.z.t.y1 / 2) }) }, { m: ['masa', 'tel'] });
sc('cerceve-uyari', 'mon=A&frame=1&sprite=1', async p => { await p.evaluate(BASE, { stk: STK }); await W(p, 300); await p.evaluate(() => { stkEdit(true) }); await W(p, 200); await p.evaluate(snapAll); await p.evaluate(() => { const Z = stkZones(); stkDragDemo(1, Z.W * .45, Z.H * .45) }) }, { m: ['masa', 'tel'] });
sc('cerceve-uyari-birakinca', 'mon=A&frame=1&sprite=1', async p => { await p.evaluate(BASE, { stk: STK }); await W(p, 300); await p.evaluate(() => { stkEdit(true) }); await W(p, 200); await p.evaluate(snapAll); await p.evaluate(() => { const Z = stkZones(); stkDragDemo(1, Z.W * .45, Z.scr.T + 40 * Z.k) }); await W(p, 100); await p.evaluate(() => stkDropDemo(1)); await W(p, 300) }, { m: ['masa'] });
sc('forma-odada', 'mon=A&frame=1&sprite=1', p => p.evaluate(BASE, { kit: 'fsl', kit2: 'fsl', cos: ['kkaptan', ''] }), { m: ['masa', 'tel'] });
// Bobby kartı: önce/sonra, TR/EN, uzun fiyat (Katalog 4, yüksek seviye), ucuz (Katalog 1)
const BOB = (o) => { if (o.k === 3) { S.pr = 3; S.open = COINS.map(() => 1); S.co = [1, 1, 1, 1]; G.cat = 3; G.ci = 17; S.cash = D(5e25); S.rlv[3] = 8; S.rl[3] = 4 } else { G.cat = 0; G.ci = 1; S.rlv[0] = 1; S.rl[0] = 1; S.cash = D(5000) } try { econSync() } catch (e) { } SD = ''; SH = ''; ready(); ui(); try { layersOff() } catch (e) { } const b = document.querySelector('.sc.bob'); if (b) b.scrollIntoView({ block: 'center' }) };
for (const [n, q] of [['once', ''], ['sonra', 'bobfix=1&mon=A&sprite=1']]) for (const k of [0, 3]) for (const lang of ['tr', 'en']) sc(`bobby-${n}-${k ? 'uzun' : 'ucuz'}-${lang}`, q, async p => { await p.evaluate(BASE, {}); await p.evaluate(BOB, { k }) }, { m: ['masa', 'tel'], lang });

function shrink(f) { try { execFileSync('python3', ['-c', 'import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert("RGB");im.quantize(256,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(sys.argv[1],optimize=True)', f]) } catch (e) { } }
(async () => {
  const b = await chromium.launch(); const rep = [];
  for (const s of SC) for (const m of s.m) {
    const id = (m === 'tel' ? 'tel-' : '') + s.id; if (FILT && !FILT.test(id)) continue; const lang = s.lang || 'tr';
    const ctx = await b.newContext(VPS[m]);
    await ctx.addInitScript((l) => { try { if (!sessionStorage.__v) { localStorage.removeItem('trading-idle-save'); sessionStorage.__v = 1 } localStorage.setItem('ti-lang', l) } catch (e) { } }, lang);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', x => { if (x.type() === 'error' && !/AudioContext/.test(x.text())) errs.push(x.text()) });
    const file = s.q === '' && !s.id.startsWith('bobby-sonra') ? '../../index.html' : 'oyun-kopya.html';
    await p.goto('file://' + path.join(DIR, file) + '?nomenu&lang=' + lang + (s.q ? '&' + s.q : '')); await W(p, 1300);
    try { await s.fn(p) } catch (e) { errs.push('SAHNE ' + e.message.split('\n')[0]) } await W(p, 700);
    // kart taşma ölçümü
    const over = await p.evaluate(() => { const o = []; document.querySelectorAll('#right .sc').forEach(c => { const cr = c.getBoundingClientRect(); if (!cr.width) return; c.querySelectorAll('button,.go,.sw,.mx').forEach(x => { const xr = x.getBoundingClientRect(); if (!xr.width) return; const v = Math.max(xr.right - cr.right, cr.left - xr.left); if (v > .5) o.push((c.dataset.k || '') + ':' + (x.dataset.a || x.className) + ' +' + v.toFixed(1) + 'px ' + x.textContent.trim()) }) }); return o });
    const f = path.join(OUT, id + '.png'); await p.screenshot({ path: f }); shrink(f);
    rep.push({ id, lang, hata: errs, tasma: over }); console.log(id, errs.length ? 'HATA ' + errs.join(' | ') : 'temiz', over.length ? 'TAŞMA ' + over.join(', ') : '');
    await ctx.close();
  }
  await b.close(); fs.writeFileSync(path.join(OUT, 'sahne-rapor.json'), JSON.stringify(rep, null, 1));
})();
