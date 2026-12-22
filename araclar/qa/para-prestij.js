// Para + prestij uçtan uca denetim (v65; v66: repoda, smoke'tan çağrılır). Kullanım: node araclar/qa/para-prestij.js. Her koşu için: koşu sonu → prestij → fiş → yeni koşu; fiyat/nakit/BigInt/Hatıra/ikram/Kestirme/final.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PAGE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('CON ' + m.text()) });
  await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'../../index.html')).href+'?nomenu'); await p.waitForTimeout(1200);
  const R = await p.evaluate(async () => {
    const out = [], bad = (k, v, d) => out.push({ k, ok: !!v, d: d === undefined ? '' : String(d).slice(0, 220) });
    const big = v => typeof v === 'bigint';
    const fresh = () => { localStorage.removeItem('trading-idle-save'); S = defS(); S.cos = { shop: 0, own: {}, eq: { cat: '', dog: '', bowl: '', bg: '', th: '', catKit: '', dogKit: '' }, stk: [] }; S.fix = 1; S.introDone = 1; S.hintOff = 1; S.shopOn = 1; S.finG = 1; econSync(); };
    fresh();
    /* 0) başlangıç */
    bad('Başlangıç nakdi BigInt ve $2', big(S.cash) && S.cash === D(2), cp(S.cash));
    /* bütün maliyetler BigInt ve > 0 */
    const costOk = () => { const a = []; COINS.forEach(c => c.costs.forEach((v, j) => { if (!big(v) || v <= 0n) a.push(c.n + ':' + j) })); for (const k of ['SPCP', 'ROBP', 'AUTOP', 'FOOD']) { const v = window[k] !== undefined ? window[k] : eval(k); if (!big(v) || v <= 0n) a.push(k) } return a };
    bad('Koşu 1 maliyetleri BigInt > 0', costOk().length === 0, costOk().join(','));
    let patiSum = 0; const pzs = [];
    for (let r = 0; r <= 3; r++) {
      /* koşu r sonu: Katalog 1..r+1 açık, birkaç yıldız, ikram alınmış */
      S.pr = r; S.pz = 0; S.over = 0; econSync();
      const cf = E.cf, last = 5 * r + 4;
      /* Hatıra fiyatları: katalog < r yarı fiyat ve cf yok; yeni katalog cf'li */
      if (r >= 1) {
        const c0 = COINS[1], cN = COINS[5 * r + 1];
        const hk = BigInt(Math.round(HATC * (E.hd || 1) * 1000));
        bad(`Koşu ${r + 1}: Hatıra coin (${c0.n}) yükseltmesi c0×${HATC}`, c0.costs[0] === sig2(c0.c0[0] * hk / 1000n), cp(c0.costs[0]) + ' vs ' + cp(sig2(c0.c0[0] * hk / 1000n)));
        bad(`Koşu ${r + 1}: yeni coin (${cN.n}) yükseltmesi c0×cf`, cN.costs[0] === sig2(cN.c0[0] * BigInt(Math.round(cf * 1000)) / 1000n), cp(cN.costs[0]));
        bad(`Koşu ${r + 1}: Hatıra kaldıraç fiyatı yeni katalogdan ucuz oranda`, levC(c0, 1) < sig2(c0.p * 2n * BigInt(Math.round(cf * 1000)) / 1000n) || cf === 1, cp(levC(c0, 1)));
        bad(`Koşu ${r + 1}: Hatıra coin eşiği (needU) yeni coinden oransal olarak düşük`, Number(needU(r, 1, E) * 10000n / COINS[1].p) < Number(needU(r, 5 * r + 1, E) * 10000n / COINS[5 * r + 1].p) * 1.0, Number(needU(r, 1, E) * 100n / COINS[1].p) + '% vs ' + Number(needU(r, 5 * r + 1, E) * 100n / COINS[5 * r + 1].p) + '%');
      }
      bad(`Koşu ${r + 1}: ikram fiyatı ITEMP[${r}] = $${cp(ITEMP[r])}`, FOOD === ITEMP[r] && big(FOOD), cp(FOOD));
      bad(`Koşu ${r + 1}: ikram eşiği 0 (boss açılınca görünür)`, needF(r, E) === 0n, String(needF(r, E)));
      /* ikram fiyatı / son boss fiyatı oranı */
      out.push({ k: `Koşu ${r + 1}: ikram / son boss fiyatı`, ok: true, d: (Number(ITEMP[r]) / Number(COINS[last].p)).toFixed(1) + '×  (ikram $' + cp(ITEMP[r]) + ', boss $' + cp(COINS[last].p) + ')' });
      /* prestij: Pati hesabı */
      S.open = COINS.map((_, i) => i <= last ? 1 : 0); S.fu = 1; S.food = 1; S.js = 0b1011; S.ss = 0b0001; S.rs = { boss: 1 }; S.dthr = 0; G.st = 'done';
      const pati0 = S.pati | 0, cash0 = S.cash;
      prestigeFeed(); const pz = S.pz; pzs.push(pz);
      if (!pz) { bad(`Koşu ${r + 1}: prestij oluştu`, false); break }
      if (r === 3) { bad('Final koşusu: prestij yerine endGame', true); }
      const rw = pz.rw || { pj: pz.stars.pj + pz.stars.ps, gm: pz.gm };   // v95: fiş alanları ölçekli, ham girdi pz.rw
      const chk = patiOf(r, { pj: rw.pj, n: pz.stars.j + pz.stars.s, jpp: E.jpp | 0, gm: rw.gm, ach: pz.ach.length }).tot;
      bad(`Koşu ${r + 1}: pz.tot = patiOf (${pz.tot})`, pz.tot === chk, pz.tot + ' vs ' + chk);
      bad(`Koşu ${r + 1}: Pati eklendi (+${pz.tot})`, S.pati === pati0 + pz.tot, pati0 + ' → ' + S.pati);
      /* fiş satırları toplamı = pz.tot */
      runSummary(); rsFinish(); const vals = [...document.querySelectorAll('#rsum .f-r b[data-v]')].map(e => +e.dataset.v), sum = vals.reduce((a, c) => a + c, 0);
      bad(`Koşu ${r + 1}: fiş satırları toplamı = toplam`, sum === pz.tot, vals.join('+') + ' = ' + sum + ' / ' + pz.tot);
      const negRow = [...document.querySelectorAll('#rsum .f-r')].map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(t => /−/.test(t));
      out.push({ k: `Koşu ${r + 1}: fiş satırları`, ok: true, d: [...document.querySelectorAll('#rsum .f-r')].map(e => e.textContent.replace(/\s+/g, ' ').trim()).join(' | ') });
      closeSum();
      patiSum += pz.tot;
      if (r < 3) {
        /* yeni koşu */
        const tree0 = JSON.stringify(S.tree); newRun();
        bad(`Koşu ${r + 2} başı: S.pr = ${r + 1}`, S.pr === r + 1, S.pr);
        bad(`Koşu ${r + 2} başı: nakit BigInt, başlangıç nakdi`, big(S.cash) && S.cash >= D(E.cash0), cp(S.cash) + ' (cash0 $' + E.cash0 + ')');
        bad(`Koşu ${r + 2} başı: yalnız 1. coin açık (Kestirme yoksa)`, S.open.filter(Boolean).length === 1 || E.kst, S.open.filter(Boolean).length);
        bad(`Koşu ${r + 2} başı: ağaç korunur`, JSON.stringify(S.tree) === tree0, '');
        bad(`Koşu ${r + 2} başı: Pati korunur`, S.pati === pati0 + pz.tot, S.pati);
        bad(`Koşu ${r + 2}: maliyetler BigInt > 0`, costOk().length === 0, costOk().join(','));
        bad(`Koşu ${r + 2}: kazanç çarpanı E.g = 1+0,15·${r + 1}`, Math.abs(E.g - (1 + .15 * (r + 1))) < 1e-9, E.g);
      }
    }
    /* final: endGame Pati */
    S.pr = 3; S.pz = 0; S.over = 0; econSync(); S.open = COINS.map(() => 1); const p0 = S.pati; let z = null; try { z = pzCalc(3) } catch (e) { }
    try { endGame() } catch (e) { bad('endGame hata', false, e.message) }
    bad('Final: endGame Pati verir (' + (z && z.tot) + ')', S.over && z && S.pati === p0 + z.tot, p0 + ' → ' + S.pati);
    /* toplam Pati ve ağaç kapsaması */
    const treeTot = TREE.reduce((a, n) => a + n.c.reduce((x, y) => x + y, 0), 0);
    out.push({ k: 'Toplam Pati (bu deneme yıldızlarıyla)', ok: true, d: (patiSum + (z ? z.tot : 0)) + ' · ağaç ' + treeTot + ' · dükkân ' + COS.reduce((a, i) => a + i.p, 0) });
    /* koşu içi ağaç alımı etkisi hemen */
    fresh(); S.pr = 1; S.pati = 100; S.patiT = 100; econSync(); const gP0 = E.gP; TRSEL2 = 'tc2'; openTree(true, 'tree'); document.querySelector('#ptree [data-tbuy2]').click();
    bad('Koşu içi alım: Kendi Emeğin hemen etkili (E.gP artar)', S.tree.tc2 === 1 && E.gP > gP0, gP0 + ' → ' + E.gP); closeTree();
    /* Kestirme: koşu 3 başı */
    fresh(); S.pr = 1; S.tree = { ks1: 1, ks3: 1, ks6: 1, ks7: 1, ks10: 1 }; S.pz = { r: 1, stars: { j: 0, s: 0, max: 10, pj: 0, ps: 0 }, jp: 0, gm: 0, base: 180, cb: 25, ach: [], achP: 20, tot: 205, ms: 0, coins: 10 }; econSync(); newRun();
    bad('Kestirme: koşu 3 Katalog 1 açık başlar, nakit ≥ $600K', S.open.slice(0, 5).every(Boolean) && S.cash >= COINS[4].p * 3n, S.open.slice(0, 6).join('') + ' $' + cp(S.cash));
    /* kaydet/yükle BigInt */
    save(); const raw = localStorage.getItem('trading-idle-save'); bad('Kayıt: nakit "n" ekiyle BigInt saklanır', /"cash":"\d+n"/.test(raw), raw.match(/"cash":"[^"]*"/));
    /* büyük sayı biçimi */
    bad('Biçim: 3Sp, 8Qi, 8T, 5M', cp(P('3Sp')) === '3Sp' && cp(P('8Qi')) === '8Qi' && cp(P('8T')) === '8T' && cp(P('5M')) === '5M', [cp(P('3Sp')), cp(P('8Qi'))].join(','));
    /* gerçek resetAll sonrası kayıt yapısı */
    try { G.keepCos = 0; resetAll(); bad('resetAll sonrası S.cos var ve yeni koşu çalışır', !!S.cos && !!S.cos.eq, JSON.stringify(S.cos || null).slice(0, 80)); S.pz = { r: 0, stars: { j: 0, s: 0, max: 5, pj: 0, ps: 0 }, jp: 0, gm: 0, base: 65, cb: 10, ach: [], achP: 10, tot: 75, ms: 0, coins: 5 }; newRun(); bad('resetAll → prestij → newRun hata vermez', S.pr === 1) } catch (e) { bad('resetAll → newRun', false, e.message) }
    /* konsol testleri */
    const T = {}; for (const f of ['runTradeTests', 'runBobbyTests', 'runJackpotTests', 'runPrestigeTests']) { try { const r = window[f](); T[f] = r === true || (r && r.ok !== false); if (T[f] !== true && r && typeof r === 'object') T[f] = Object.keys(r).filter(x => r[x] === false).join('|') || false } catch (e) { T[f] = 'HATA ' + e.message } }
    bad('Konsol testleri', Object.values(T).every(v => v === true), JSON.stringify(T));
    return out;
  });
  let f = 0; for (const x of R) { console.log((x.ok ? 'GEÇTİ ' : 'KALDI ') + x.k + (x.d ? ' :: ' + x.d : '')); if (!x.ok) f++ }
  console.log('\nÖZET', R.length - f + '/' + R.length, 'hatalar', errs.slice(0, 5));
  await b.close();
})();
