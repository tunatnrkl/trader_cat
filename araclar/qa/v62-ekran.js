// v62 EK R ekran görüntüsü seti (master-prompt EK R). Kullanım:
//   node araclar/qa/v62-ekran.js <çıkış-klasörü> [masa|tel|hepsi] [sahne-süzgeci-regex]
// Masaüstü 1600×900, telefon 844×390 (isMobile, dokunmatik), deviceScaleFactor 2. TR; 24–26 EN.
// Görüntüler 256 renge indirgenir (python3 + PIL varsa) ki teslim boyutu makul kalsın.
// v66 D10: nakit ITEMP'e göre; sahnede exp öğesi yoksa "KALDI".
// TI_URL ile başka kopya test edilebilir (ör. yedek dosya: "önce" görüntüleri).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const URL = process.env.TI_URL || 'file:///home/user/trader_cat/index.html';
const OUT = process.argv[2] || 'docs/tasarim/canli/v62/sonra'; fs.mkdirSync(OUT, { recursive: true });
const MODE = process.argv[3] || 'hepsi', FILT = process.argv[4] ? new RegExp(process.argv[4]) : null;
const VPS = { masa: { viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 }, tel: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };

// Ortak durum: Koşu 2, Katalog 2 açık (Quasar + Zenith), $21.84M, Bobby + Oto-Tur, sahne temiz.
const BASE = () => {
  S.fix = 1; S.introDone = 1; S.hintOff = 1; S.shopOn = 1; S.shopIntro = 1; S.mk1 = 1; S.mk2 = 1;
  S.pr = 1; S.patiT = Math.max(S.patiT || 0, 12); S.pati = Math.max(S.pati || 0, 12);
  S.open = COINS.map((_, i) => i < 7 ? 1 : 0); S.co[0] = 1; S.co[1] = 1;
  S.cash = D(21840000); S.stp = S.cash * 6n / 10n; S.rob = 1; S.en = 200; S.auto = 1; S.robOn = 1;
  S.rlv[1] = 3; S.rl[1] = 2; S.cl[5] = 2; S.ll[5] = 3; G.ci = 5; G.cat = 1; G.lev = 4;
  try { econSync() } catch (e) { }
  SD = ''; SH = ''; try { LH = '' } catch (e) { }
  ready(); ui(); try { layersOff() } catch (e) { }
};
const CLEAN = () => { try { layersOff() } catch (e) { } document.querySelectorAll('.ms,#bn .bn').forEach(e => e.remove()); };
const SC = [];
const sc = (id, fn, o) => SC.push(Object.assign({ id, fn }, o || {}));
const W = (p, ms) => p.waitForTimeout(ms);
const ev = (p, f, a) => p.evaluate(f, a);

sc('01-menu', async (p) => { await ev(p, BASE); await ev(p, () => save()); await p.goto(URL + '?lang=' + p._lang); await W(p, 1500); });
sc('02-ana', async (p) => { await ev(p, BASE); await W(p, 500); });
const trade = async (p, k) => {
  await ev(p, BASE); await ev(p, () => { S.auto = 0; ready(); start() }); await W(p, 2500);
  await ev(p, () => { buy(); }); await W(p, 1800);
  await ev(p, (k) => { if (!G.pt) return; const u = G.curU; G.pt.b = k === 'kar' ? u * 100n / 112n : k === 'zarar' ? u * 104n / 100n : u * 2n; G.pt.bf = Number(G.pt.b) / 1e4; }, k);
  await W(p, k === 'liq' ? 500 : 1300);
};
sc('03-tur-kar', p => trade(p, 'kar'));
sc('04-tur-zarar', p => trade(p, 'zarar'));
sc('05-likidasyon', p => trade(p, 'liq'));
sc('06-boss-cokus', async (p) => {
  await ev(p, BASE); await ev(p, () => { S.open[9] = 1; S.auto = 0; G.ci = 9; G.lev = 1; ready(); start() }); await W(p, 1500);
  await ev(p, () => buy()); await W(p, 700); await ev(p, () => { showNews() }); await W(p, 700);
});
sc('07-yildiz', async (p) => {
  await ev(p, BASE); await ev(p, () => { S.auto = 0; S.js = 0; S.ss = 0; ready(); start() }); await W(p, 1800);
  await ev(p, () => buy()); await W(p, 900); await ev(p, () => { if (!G.pt) buy() }); await W(p, 300);
  await ev(p, () => { if (!G.pt) return; const u = G.pt.b * 160n / 100n; settle(G.pt, 'manual', G.tn, u) }); await W(p, 250);
});
sc('08-coin-acilis', async (p) => { await ev(p, BASE); await ev(p, () => { S.open[6] = 0; SD = ''; ui(); try { layersOff() } catch (e) { } openCoin(6) }); await W(p, 700); });
sc('09-katalog-acilis', async (p) => {
  await ev(p, BASE); await ev(p, () => { S.open = COINS.map((_, i) => i < 4 ? 1 : 0); S.co[1] = 0; S.cash = D(5e6); S.stp = 0n; G.cat = 0; G.ci = 3; SD = ''; ready(); ui(); try { layersOff() } catch (e) { } openCoin(4) });
  await W(p, 700); await ev(p, () => { try { layersOff() } catch (e) { } });
});
const IK = () => { S.pr = 0; try { econSync() } catch (e) { } S.open = COINS.map((_, i) => i < 5 ? 1 : 0); S.co[1] = 0; G.cat = 0; G.ci = 3; S.js = 1 | 2 | 8; S.ss = 2; };
sc('10-ikram-kilitli', async (p) => { await ev(p, BASE); await ev(p, IK); await ev(p, () => { S.cash = D(1e6); S.stp = needF(0, E) * 4n / 10n; SD = ''; ready(); ui(); }); await W(p, 700); await ev(p, CLEAN); });
sc('11-ikram-hazir', async (p) => { await ev(p, BASE); await ev(p, IK); await ev(p, () => { S.cash = ITEMP[0] * 2n; S.stp = needF(0, E); SD = ''; ready(); ui(); }); await W(p, 900); await ev(p, CLEAN); }, { exp: '#list .fbuy' });
const MASA = async (p) => { await ev(p, BASE); await ev(p, IK); await ev(p, () => { S.cash = ITEMP[0] * 2n; S.stp = needF(0, E); SD = ''; ready(); ui(); }); await W(p, 700); await ev(p, CLEAN); await ev(p, () => buyFood(document.querySelector('#list .fbuy'))); await W(p, 1300); };
sc('12-ikram-masada', MASA, { exp: '#list [data-give]' });
sc('13-dokme', async (p) => { await MASA(p); await ev(p, () => giveTreat()); await W(p, 650); });
sc('14-kosu-ozeti', async (p) => { await MASA(p); await ev(p, () => giveTreat()); await W(p, 6000); await ev(p, () => rsFinish()); await W(p, 1200); });
sc('15-agac-prestij', async (p) => { await MASA(p); await ev(p, () => giveTreat()); await W(p, 3600); await ev(p, () => { runSummary(); rsFinish() }); await W(p, 400); await ev(p, () => { closeSum(); PTAB = 'tree'; openTree(true) }); await W(p, 600); });
const TREE = () => {
  S.pr = 2; S.pati = 180; S.patiT = 300; S.dth = 5; S.dthr = 1;
  Object.assign(S.tree, { ot1: 1, g1: 1, ks1: 3, tc1: 2, ks3: 4, ot2: 5, tc2: 4, tc3: 2, ot3: 2, ks2: 2, tc6: 4, tc4: 3, ks5: 2, ot4: 2, tc5: 2, ot6: 2, tc7: 1, ks6: 2, ks4: 1, tx1: 1, tx2: 1, tx3: 1 });
  econSync(); TRSEL2 = 'ot3'; BTAB = 1; PTAB = 'tree'; openTree(true, 'tree');
};
sc('16-agac-kosu-ici', async (p) => { await ev(p, BASE); await ev(p, TREE); await W(p, 600); });
sc('17-agac-telefon-dal-sekmesi', async (p) => { await ev(p, BASE); await ev(p, TREE); await ev(p, () => { BTAB = 0; TRSEL2 = 'tc2'; openTree(true) }); await W(p, 600); }, { only: 'tel' });
const SHOP = () => { S.pati = 12; S.cos.shop = 1; S.cos.own = Object.assign(S.cos.own || {}, { kfular: 1, kpapyon: 1, dfular: 1, bnane: 1, spati: 1, skalp: 1 }); PTAB = 'shop'; CTAB = 'cat'; openTree(true, 'shop'); };
sc('18-dukkan', async (p) => { await ev(p, BASE); await ev(p, SHOP); await W(p, 600); }, { exp: '#ptree .ps' });
sc('19-sticker-duzenle', async (p) => {
  await ev(p, BASE); await ev(p, () => { S.cos.shop = 1; S.cos.own = Object.assign(S.cos.own || {}, { spati: 1, skalp: 1, sroket: 1 }); S.cos.stk = [{ id: 'spati', x: .08, y: .9, r: -8 }, { id: 'skalp', x: .93, y: .93, r: 6 }, { id: 'sroket', x: .5, y: .97, r: 0 }]; save(); applyCos(); stkEdit(true) }); await W(p, 600);
});
sc('20-otomasyon-merkezi', async (p) => {
  await ev(p, BASE); await ev(p, () => { S.spc = 1; S.rb = [{ ci: 5, a: 4, v: 2, h: [1, 1, -1, 1, 1, -1, 1, 1], e: 0 }, { ci: 6, a: 2, v: 1, h: [1, -1, 1, 1], e: 0 }]; try { RBK = '' } catch (e) { } S.rw = P('5M'); v108.sync(); openApp79('oto'); ui(); }); await W(p, 900);
});
sc('21-ayarlar', async (p) => { await ev(p, BASE); await ev(p, () => { G.mod = 's'; renderMod() }); await W(p, 500); });
sc('22-rapor', async (p) => {
  await ev(p, BASE); await ev(p, () => {
    const b = COINS[5].p; S.hist = [];
    [[112, 4, 'Sen'], [95, 4, 'Sen'], [130, 2, 'R'], [108, 4, 'Sen'], [88, 8, 'Sen'], [121, 2, 'R']].forEach(([k, lv, w]) => { const s = b * BigInt(k) / 100n, r = calculateTradeResult(b, s, lv, b); S.hist.push({ k: 't', w, c: 'Quasar', b, s, lv, pl: r.delta }) });
    G.mod = 's'; renderMod(); const m = document.querySelector('#mb'); m.scrollTop = m.scrollHeight;
  }); await W(p, 500);
});
sc('23-final', async (p) => { await ev(p, BASE); await ev(p, () => { S.pr = 3; S.done = 1; endGame() }); await W(p, 1500); });
sc('24-en-ana', async (p) => { await ev(p, BASE); await W(p, 500); }, { lang: 'en' });
sc('25-en-agac', async (p) => { await ev(p, BASE); await ev(p, TREE); await W(p, 600); }, { lang: 'en' });
sc('26-en-dukkan', async (p) => { await ev(p, BASE); await ev(p, SHOP); await W(p, 600); }, { lang: 'en' });

function shrink(f) { try { execFileSync('python3', ['-c', 'import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert("RGB");im.quantize(256,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(sys.argv[1],optimize=True)', f]) } catch (e) { } }

(async () => {
  const b = await chromium.launch(); const log = [];
  for (const m of (MODE === 'hepsi' ? ['masa', 'tel'] : [MODE])) for (const s of SC) {
    if (FILT && !FILT.test(s.id)) continue; if (s.only && s.only !== m) continue;
    const lang = s.lang || 'tr', ctx = await b.newContext(VPS[m]);
    await ctx.addInitScript((l) => { try { if (!sessionStorage.__v) { localStorage.removeItem('trading-idle-save'); sessionStorage.__v = 1 } localStorage.setItem('ti-lang', l) } catch (e) { } }, lang);
    const p = await ctx.newPage(); p._lang = lang; const errs = [];
    p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('console', x => { if (['error', 'warning'].includes(x.type()) && !/AudioContext/.test(x.text())) errs.push(x.text()) });
    await p.goto(URL + '?nomenu&lang=' + lang); await W(p, 1300);
    try { await s.fn(p) } catch (e) { errs.push('SAHNE ' + e.message.split('\n')[0]) }
    if (s.exp) { const ok = await p.evaluate(q => !!document.querySelector(q), s.exp).catch(() => false); if (!ok) errs.push('KALDI: beklenen öğe yok ' + s.exp) }
    const f = path.join(OUT, (m === 'tel' ? 'tel-' : '') + s.id + '.png');
    await p.screenshot({ path: f }); shrink(f);
    log.push(`${m} ${s.id} ${errs.length ? 'HATA: ' + errs.join(' | ') : 'temiz'}`); console.log(log[log.length - 1]);
    await ctx.close();
  }
  await b.close();
})();
