/* Trading Idle denge simülasyonu — v3 (v62: ikramlar, yıldızlar, 24 düğümlü ağaç + Tecrübe, oyuncu profilleri).
   Oyunun KENDİ kodunu çalıştırır: index.html içindeki /*PURE-START*\/ ... `const BONEC` satırı (fiyat merdiveni, genK, ratioAt, botPlan, crashEv,
   Bobby/robot tabloları, TREE, econ, JPT/JPV, UTH/UFD eşik tabloları, needU/needF/itemP) + VSEQ satırı vm içinde yüklenir.
   Oyuncu davranışı (tepki süresi, işlem temposu, hata) ve tur arası beklemeler VARSAYIMDIR (TYPES).
   Kullanım:
     node sim.js <html> <seed sayısı> [etiket] [koşular=0,1,2,3] [tipler=ortalama,iyi]      → süre tablosu (coin başına dk), yıldız/Pati, Tecrübe, gelir payı
     node sim.js <html> <seed sayısı> --kalibre <koşu> [tur=6] [ikram_hedef=8] [yeni=10] [tekrar]  → UTH/UFD önerisi (ortalama oyuncu, örnek ağaç REF)
        hedefler: koşu 1 bütün adımlar ikram_hedef; koşu 2–4: ilk kez oynanan katalog `yeni` dk, önceki koşularda bitirilen kataloglar `tekrar` dk
        (varsayılan tekrar: koşu 2 5,5 · koşu 3 6,5 · koşu 4 6,9 → koşu ortalaması ≈ 8 / 7,75 / 7,75), ikram adımı ikram_hedef.
   Örnek ağaç (REF): prestij-v62 belgesi 4.3 (+ Tecrübe: REF[1] tx1–tx2, REF[2] tx3–tx4).
   ROBOTYOK=1 ortam değişkeni: Otomasyon Merkezi/robot hiç alınmaz (otomasyonun etkisini ölçmek için).
   v63 (docs/tasarim/v63-ekonomi.md): profiller gercekci / gtemkin / giyi (yıldız sayılma olasılığı ps) ve insan (realRound: geç alım, erken satış).
   Dosyada saf `patiOf` varsa Pati onunla hesaplanır ve varsayılan ağaç POL (polTree: her prestijde bütün Pati harcanır, kökler → Tüccar → Otomasyon → Kasa;
   birikim POLBANK=0,85,305,725), yoksa eski formül + REF (index.html v62 ile birebir aynı sonuç). Ortam: AGAC=ref|pol, POLBANK, POLORD (dal sırası),
   KTIP (kalibrasyon profili, varsayılan ortalama), SIMTIP (JSON profil üzerine yazma). */
const fs = require('fs'), vm = require('vm');

function loadGame(file, seed) {
  const L = fs.readFileSync(file, 'utf8').split('\n');
  const a = L.findIndex(l => l.includes('/*PURE-START*/')), b = L.findIndex(l => l.startsWith('const BONEC'));
  const pick = p => { const l = L.find(x => x.startsWith(p)); if (!l) throw new Error('yok: ' + p); return l };
  const code = 'let S={};\n' + L.slice(a, b + 1).join('\n') + '\n' + pick('const VSEQ') + '\n' +
    'this.G={COINS,genK,ratioAt,botPlan,crashEv,errOf,ROBD,ROBF,BMAXL,BMAXR,RC,rlcost,TCC,OTC,OTD,ROBP,AUTOP,EB,CB,BONEC,CAPC,SPCP,RMAX,RSLOT,RACCC,RLEVC,rD,rF,raErr,VSEQ,STK,RVMAX,PRG,PATI,TREE,BTM,RTM,econ,UTH:typeof UTH!=="undefined"?UTH:null,UFD,needU,needF,itemP,softK:typeof softK==="function"?softK:null,ITEMP:typeof ITEMP!=="undefined"?ITEMP:null,HATC:typeof HATC!=="undefined"?HATC:1,JPT,JPV,jpVal,TMCAP,PMOD,BLEV:typeof BLEV==="function"?BLEV:null,patiOf:typeof patiOf==="function"?patiOf:null,LVK:typeof LVK73!=="undefined"?Number(LVK73)/10:1,KM:typeof KM74!=="undefined"?KM74.map(x=>Number(x)/1000):[1,1,1,1],wTier79:typeof wTier79==="function"?wTier79:null,PDL79:typeof PDL79!=="undefined"?PDL79:null,LVK90:typeof LVK90!=="undefined"?LVK90:null,vW108:typeof vW108==="function"?vW108:null,dly108:typeof dly108==="function"?dly108:null};';
  const ctx = vm.createContext({ console });
  vm.runInContext(`(function(){let s=${seed >>> 0};Math.random=function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()`, ctx);
  vm.runInContext(code, ctx);
  const G = ctx.G; G.rng = vm.runInContext('Math.random', ctx);
  const n = x => Number(x) / 1e4;
  G.price = G.COINS.map(c => n(c.p)); G.vcost0 = G.COINS.map(c => c.costs.map(n)); G.acost0 = G.COINS.map(c => (c.ac || []).map(n));   // v68 Analiz
  G.nRC = G.RC.map(r => r.map(n)); G.nRL = [0, 1, 2, 3].map(k => Array.from({ length: G.BMAXR[k] - 1 }, (_, i) => n(G.rlcost(k, i + 1))));
  G.nTCC = {}; for (const k in G.TCC) G.nTCC[k] = n(G.TCC[k]);
  G.nOTC = G.OTC.map(n); G.nSPC = n(G.SPCP); G.nRSLOT = G.RSLOT.map(n); G.nRACC = G.RACCC.map(n); G.nRLEV = G.RLEVC.map(n);
  G.nROBP = n(G.ROBP); G.nAUTOP = n(G.AUTOP);
  G.need = (r, i, e) => n(G.needU(r, i, e)); G.needFood = (r, e) => n(G.needF(r, e)); G.foodPrice = r => n(G.itemP(r));
  G.bossLev = (ci, lv) => G.BLEV ? G.BLEV(ci, lv) : lv;   // Bobby'nin boss kaldıracı (saf bölümdeki BLEV: en çok 2x)
  return G;
}

/* ---------------- oyuncu tipleri (VARSAYIM) ----------------
   tau tepki (bacak süresine oranla), pace işlem temposu, fmax yakalanan düşüş oranı, err hata, ovh tur arası ek bekleme (sn), H alım geri ödeme ufku (sn), wA otomasyon ağırlığı.
   levCap: en yüksek kaldıraç (x), lev10: ilk 10 dk kaldıraç sınırı, buyOvh: alım başına ek gecikme (sn), idle: elle işlem yok (Oto-Tur + Bobby + robot), shopEvery: alışverişe girme aralığı (sn). */
const TYPES = {
  ortalama: { tau: .40, pace: 3, fmax: .6, err: .15, ovh: 2.5, H: 600, wA: 1 },
  iyi: { tau: .25, pace: 2, fmax: .8, err: .05, ovh: 1.5, H: 600, wA: 1, wifiT: 3 },   // v79: Wi-Fi'yi kademe ≥ 3'te öncelikli alır (ortalama ≥ 4)
  bobby: { tau: .40, pace: 3, fmax: .6, err: .15, ovh: 2.5, H: 600, wA: 3 },
  ilk: { tau: .70, pace: 4, fmax: .45, err: .25, ovh: 4, H: 300, wA: 1, levCap: 2, lev10: 1, buyOvh: 30 },
  temkinli: { tau: .50, pace: 3, fmax: .55, err: .12, ovh: 3, H: 600, wA: 1, levCap: 2 },
  riskci: { tau: .45, pace: 2.5, fmax: .5, err: .15, ovh: 2.5, H: 600, wA: 1, risk: 1 },
  hizli: { tau: .22, pace: 1.6, fmax: .85, err: .03, ovh: 1, H: 900, wA: 1 },
  bosta: { tau: .40, pace: 3, fmax: .6, err: .15, ovh: 2.5, H: 600, wA: 2, idle: 1, shopEvery: 300 },
  /* v63 profilleri (docs/tasarim/v63-ekonomi.md §1). ps = [sarı, mavi]: eşiği geçen bir işlemin yıldız olarak SAYILMA olasılığı (oyuncu ve Bobby).
     Gerekçe: yıldız coin başına bir kez; tam yakalayan sim oyuncusu bir coinde ~25 tur oynadığı için eşiği neredeyse her coinde bir kez geçer (%85–100).
     Gerçek oyuncu (kullanıcı: koşu 3'te ~50 Pati = taban 40 + ≤ 1–2 yıldız) coinde daha az tur kalır / izlemez / erken satar; oran ps ile hedef banda
     (sarı %20–35, mavi %5–15) ayarlanır. Süre ve gelir ortalama/iyi/temkinli ile AYNI (gelir modeli değişmez). */
  gercekci: { tau: .40, pace: 3, fmax: .6, err: .15, ovh: 2.5, H: 600, wA: 1, ps: [.012, .015] },
  gtemkin: { tau: .50, pace: 3, fmax: .55, err: .12, ovh: 3, H: 600, wA: 1, levCap: 2, ps: [0, 0], noAch: 1 },
  giyi: { tau: .25, pace: 2, fmax: .8, err: .05, ovh: 1.5, H: 600, wA: 1, ps: [.03, .03] },
  /* insan: realRound (geç alım, erken satış, tepki 0,3–0,9 sn) — kanıt profili: yıldız oranının beceriden değil coindeki tur sayısından geldiğini gösterir */
  insan: { tau: .40, pace: 3, fmax: .6, err: .15, ovh: 2.5, H: 600, wA: 1, real: { rx: [.3, .9], tp: [.2, .6] } },
};
/* SIMTIP ortam değişkeni (JSON): profilleri ayarlamak için geçici üzerine yazma, ör. SIMTIP='{"gercekci":{"att":.5}}' */
if (process.env.SIMTIP) { const o = JSON.parse(process.env.SIMTIP); for (const k in o) TYPES[k] = Object.assign({}, TYPES[k] || TYPES.ortalama, o[k]) }
/* örnek Pati Ağacı yolu (her koşunun başındaki ağaç; prestij-v62 4.3, 36+6 düğümlü ağaca uyarlandı: R1 ≈ 30, R2 ≈ 132, R3 ≈ 374 Pati) */
const R1 = { ot1: 1, ks1: 2, ks3: 1, ot2: 2, tc2: 2, ot3: 1, ks2: 1, tc6: 1, tc4: 1, ks5: 1, tx1: 1, tx2: 1 };
const R2 = Object.assign({}, R1, { ks3: 3, ot2: 4, tc2: 3, ks1: 3, tc6: 3, ot4: 2, tc5: 1, ot6: 1, tc7: 1, ks6: 1, ks2: 2, ks4: 1, ks12: 1, ot9: 1, ks11: 1, tx3: 1, tx4: 1 });
const R3 = Object.assign({}, R2, { ks3: 4, ot2: 5, tc2: 4, tc6: 4, ot6: 2, ot7: 2, ks6: 2, ks7: 1, tc8: 1, ks8: 1, ot3: 2, tc5: 2, ks5: 2, tc4: 3, ot5: 1, tc11: 1, ot11: 1, ot10: 1, ks11: 2, tx5: 1, tx6: 1 });
const REF = [{}, R1, R2, R3];
/* v63 ağaç satın alma politikası: tipik oyuncu her prestijde Pati'nin HEPSİNİ harcar. Öncelik: kökler (tc1, ks1; ot1 ilk prestij hediyesi) →
   Tüccar (kendi işlem kârı) → Otomasyon → Kasa; dal içinde alınabilen en ucuz seviye. Tecrübe REF ile aynı varsayım (her koşu 2).
   polTree(G, banka, r) → {ağaç, harcanan, kalan, dal: [Tüccar, Otomasyon, Kasa] harcanan/toplam} */
function polTree(G, bank, r, base) {
  const tr = Object.assign({}, base || {}); tr.ot1 = 1; let left = bank, spent = 0;
  const lv = id => tr[id] | 0, node = id => G.TREE.find(n => n.id === id), avail = n => !n.tx && lv(n.id) < n.c.length && (!n.q || lv(n.q) > 0);
  const buy = n => { const c = n.c[lv(n.id)]; if (c > left) return false; left -= c; spent += c; tr[n.id] = lv(n.id) + 1; return true };
  for (const id of ['tc2', 'ks1']) { const n = node(id); if (avail(n)) buy(n) }
  for (let guard = 0; guard < 500; guard++) {
    let done = false;
    for (const br of POLORD) {
      const c = G.TREE.filter(n => n.br === br && avail(n)).sort((a, b) => a.c[lv(a.id)] - b.c[lv(b.id)]);
      if (c.length && c[0].c[lv(c[0].id)] <= left) { buy(c[0]); done = true; break }
    }
    if (!done) break;
  }
  for (let k = 1; k <= Math.min(6, 2 * r); k++) tr['tx' + k] = 1;
  const brT = [0, 1, 2].map(b => G.TREE.filter(n => n.br === b && !n.tx).reduce((a, n) => a + n.c.reduce((x, y) => x + y, 0), 0) - (b === 1 ? 1 : 0));
  const brS = [0, 1, 2].map(b => G.TREE.filter(n => n.br === b && !n.tx).reduce((a, n) => { let x = 0; for (let i = 0; i < lv(n.id); i++) x += n.c[i]; return a + x }, 0) - (b === 1 ? 1 : 0));
  return { tree: tr, spent, left, brS, brT, nodes: G.TREE.filter(n => !n.tx && lv(n.id) > 0).length, levels: G.TREE.filter(n => !n.tx).reduce((a, n) => a + lv(n.id), 0) };
}
/* politika ağaçları: koşu r başındaki birikim = önceki koşuların TİPİK Pati'si (v63 hedef tablosu 4.7.2: 85 / 220 / 420; ot1 hediye ayrı).
   POLBANK ortam değişkeniyle değiştirilebilir (ör. POLBANK=0,90,310,730). v63 formülü (patiOf) olan dosyada varsayılan ağaç POL, yoksa REF. */
const KASAYOK = !!process.env.KASAYOK;
const ESKI78 = !process.env.V78,   // v79: v78 kuralı kalktı, eski eşik (needU, saf bölümde ×1,5) geçerli; V78=1 eski v78 kuralını dener
  LEV78 = +(process.env.LEV78 || 1);   // LEV78: coin bitti sayılması için gereken kaldıraç seviyesi (1 = kaldıraç şart değil; v78 kararı)   // v78: 1 = eski eşik (needU) kuralıyla coin açılır
const POLORD = (process.env.POLORD || '0,1,2').split(',').map(Number);   // dal önceliği (varsayılan Tüccar → Otomasyon → Kasa)
const POLBANK = (process.env.POLBANK || '0,10,87,587').split(',').map(Number);
const treeFor = (G, r) => process.env.AGAC === 'ref' || (!G.patiOf && process.env.AGAC !== 'pol') ? REF[r] : polTree(G, POLBANK[r], r).tree;
const SIRA108 = G => process.env.SIRA ? process.env.SIRA === '1' : !!G.vW108;
const BUY_OVH = 2, INTRO = 75, MC = 50;

/* ---------------- tur motorları (sonuç 'stake' biriminde) ----------------
   v3: işlem listesi döner: {chg: ham hareket, dur: tutma süresi (oyun sn), y: kaldıraçlı sonuç, liq, caught: boss çöküşüne açık pozisyonla yakalandı} */
function botRound(G, K, d, f, e, lev, stop, mx, ins) {
  const ev = G.crashEv(K, G.botPlan(K, d, f, e, mx).flatMap(([a, b]) => [{ t: a, k: 'b' }, { t: b, k: 's' }]));
  let pos = null, t0 = 0, tb = 0, gross = 0, loss = 0, liq = 0;
  const tr = [], lim = stop && lev > 1 ? -.5 : -1, tc = K.crash ? K.crash.t : 99;
  const liqT = (a, b) => { if (lev <= 1) return -1; for (let t = a; t <= b + 1e-9; t += .02) if ((G.ratioAt(K, Math.min(t, 15)) / pos - 1) * lev <= lim) return t; return -1 };
  const close = (y, t, lq) => { const cg = tb < tc && t >= tc; if (ins && cg && y < -.25) y = -.25; if (y > 0) gross += y; else loss -= y; tr.push({ chg: G.ratioAt(K, Math.min(t, 15)) / pos - 1, dur: t - tb, y, liq: lq, caught: cg }) };
  for (const x of ev) {
    if (pos !== null) { const lt = liqT(t0, x.t); if (lt >= 0) { close(lim, lt, lim <= -1); if (lim <= -1) liq++; pos = null } }
    t0 = x.t;
    if (x.k === 'b') { if (pos === null) { pos = G.ratioAt(K, x.t); tb = x.t } }
    else if (pos !== null) { close(Math.max(lim, lev * (G.ratioAt(K, x.t) / pos - 1)), x.t, false); pos = null }
  }
  if (pos !== null) { const lt = liqT(t0, 15); if (lt >= 0) { close(lim, lt, lim <= -1); if (lim <= -1) liq++ } else close(Math.max(lim, lev * (G.ratioAt(K, 15) / pos - 1)), 15, false) }
  return { gross, loss, liq, tr };
}
function humanRound(G, ci, cl, lev, T, spd, stop, ins, an, pd) {
  pd = pd || 0;   // v79: Wi-Fi ping gecikmesi (oyun sn), tepki süresine eklenir
  const N = G.VSEQ(ci)[Math.min(G.VSEQ(ci).length, cl) - 1], K = G.genK(ci, N, cl, an);
  const d = Math.min(.85, Math.max(.15, (T.tau * spd + pd) / (15 / (N + 1)))), f = Math.min(T.fmax, 15 / (T.pace * spd) / (N / 2));
  if (T.real) return realRound(G, ci, cl, lev, T, spd, stop, ins, an, pd);
  if (d > .45) {   // takip edilemeyecek kadar hızlı grafik: al-tut (VARSAYIM)
    const lim = stop && lev > 1 ? -.5 : -1, b = G.ratioAt(K, .3); let y = Math.max(lim, lev * (G.ratioAt(K, 15) / b - 1)), liq = 0, te = 15;
    if (lev > 1) for (let t = .3; t < 15; t += .05) if ((G.ratioAt(K, t) / b - 1) * lev <= lim) { y = lim; te = t; if (lim <= -1) liq = 1; break }
    const cg = !!K.crash; if (ins && cg && y < -.25) y = -.25;
    return { gross: Math.max(0, y), loss: Math.max(0, -y), liq, K, tr: [{ chg: G.ratioAt(K, te) / b - 1, dur: te - .3, y, liq: !!liq, caught: cg }] };
  }
  const r = botRound(G, K, d, f, T.err, lev, stop, undefined, ins); r.K = K; return r;
}
/* v63 "gerçekçi" insan modeli (T.real): geç alım, erken satış. VARSAYIM, gerekçe docs/tasarim/v63-ekonomi.md §1.
   - Oyuncu yükselen bacağı dönüşten rx (sn, gerçek zaman; oyun hızı spd ile çarpılır) sonra fark edip alır; bacak tepki süresinden kısaysa kaçırır.
   - Satış: kaldıraçlı kâr kişisel hedefe (tp, tur başına rastgele) varınca, tepki gecikmesiyle; hedefe varmadan dönüş gelirse dönüşten tepki kadar sonra.
     Hedef kaldıraçlı kâr üzerinden (ekranda görülen %), bu yüzden kaldıraç arttıkça ham hareket (yıldız ölçüsü) küçülür.
   - Tur başına en çok 15/(pace·spd) işlem; err olasılıkla rastgele anda alım (hata). Boss çöküşünde tepki kadar sonra satar. */
function realRound(G, ci, cl, lev, T, spd, stop, ins, an, pd) {
  const N = G.VSEQ(ci)[Math.min(G.VSEQ(ci).length, cl) - 1], K = G.genK(ci, N, cl, an), TT = K.T, R = T.real, rnd = G.rng;
  const lim = stop && lev > 1 ? -.5 : -1, tc = K.crash ? K.crash.t : 99, rx = () => (R.rx[0] + rnd() * (R.rx[1] - R.rx[0])) * spd + (pd || 0);
  const maxTr = Math.max(1, Math.round(15 / (T.pace * spd))), tr = []; let gross = 0, loss = 0, liq = 0, tFree = 0;
  const legs = []; for (let i = 0; i < K.length - 1; i++) if (K[i + 1] > K[i]) legs.push(i);
  for (const i of legs) {
    if (tr.length >= maxTr) break;
    let tb = Math.max(tFree, TT[i] + rx());
    if (rnd() < T.err) tb = Math.max(tFree, rnd() * 14.5); else if (tb >= TT[i + 1] - .05) continue;   // bacak kaçtı
    if (tb >= 14.8 || tb >= tc) continue;
    const pos = G.ratioAt(K, tb), tp = (R.tp[0] + rnd() * (R.tp[1] - R.tp[0])) / lev;
    let ts = -1, lq = false, y;
    for (let t = tb; t <= 15 + 1e-9; t += .02) {
      const c = G.ratioAt(K, Math.min(t, 15)) / pos - 1;
      if (lev > 1 && c * lev <= lim) { ts = t; lq = lim <= -1; y = lim; break }
      if (t >= tc) { ts = Math.min(15, t + rx()); break }                       // çöküşü görünce sat
      if (c >= tp) { ts = Math.min(15, t + rx()); break }                       // hedef kâr
      if (t >= TT[i + 1] && t > tb) { ts = Math.min(15, t + rx()); break }      // dönüşü görünce sat
    }
    if (ts < 0) ts = 15;
    const chg = G.ratioAt(K, Math.min(ts, 15)) / pos - 1;
    if (y === undefined) y = Math.max(lim, lev * chg);
    const cg = tb < tc && ts >= tc; if (ins && cg && y < -.25) y = -.25;
    if (lq) liq++; if (y > 0) gross += y; else loss -= y;
    tr.push({ chg, dur: ts - tb, y, liq: lq, caught: cg }); tFree = ts + .1;
  }
  return { gross, loss, liq, tr, K };
}
const bobbyParams =(G, ci, rl, co) => { const ix = Math.min(G.ROBD.length - 1, rl - 1); return [G.ROBD[ix], G.ROBF[ix], G.errOf(ci, rl) * (co || 1)] };
/* MC özeti: kârlı işlemlerin brütü 4 sınıfta (hızlı/jackpot), zarar toplamı */
function summ(G, ci, o) { const s = { g00: 0, g10: 0, g01: 0, g11: 0, l: 0 }; for (const t of o.tr) { if (t.y > 0) { const q = t.dur < 2 ? 1 : 0, j = t.chg >= G.JPT[ci][0] ? 1 : 0; s['g' + q + j] += t.y } else s.l -= t.y } return s }

/* ---------------- tek koşu ---------------- */
function play(G, typeName, r, tree, maxH = 6) {
  const T = TYPES[typeName], e = G.econ(r, tree || {}); G.PMOD.mq = e.mq; G.PMOD.cq = e.cq;
  const cf = e.cf, last = 5 * r + 4, C = new Map();
  const mc = (key, fn, ci) => { let v = C.get(key); if (!v) { v = { g00: 0, g10: 0, g01: 0, g11: 0, l: 0 }; for (let i = 0; i < MC; i++) { const s = summ(G, ci, fn()); for (const k in v) v[k] += s[k] } for (const k in v) v[k] /= MC; C.set(key, v) } return v };
  const PL = (ci, cl, lev, spd, pd) => mc(`p${ci}|${cl}|${lev}|${spd}|${pd}`, () => humanRound(G, ci, cl, lev, T, spd, e.stop, e.ins, 0, pd), ci);
  // v79 Wi-Fi: W = açık coinlerdeki Wi-Fi toplamı; kademe 8'de coin oynanamaz (Infinity); donma ortalama gecikmeye katılır (k6 %10×0,5 sn, k7 1 sn/5 sn)
  const Wof = s => s.an.reduce((a, v, i) => a + (s.open[i] ? v : 0), 0);
  const pdOf = (s, ci) => { if (G.dly108) return process.env.PINGYOK ? 0 : G.dly108(ci, s.an[ci]);   // v108: ping coin başına
    if (!G.wTier79 || process.env.PINGYOK) return 0; const t = G.wTier79(ci, Wof(s)); return t >= 8 ? Infinity : G.PDL79[t - 1] + (t === 6 ? .05 : t === 7 ? .1 : 0) };
  const bLev = (ci, k, s) => G.bossLev(ci, 2 ** (s.rl[k] - 1));
  const BB = (ci, cl, lv, lev, an) => mc(`b${ci}|${cl}|${lv}|${lev}|${an}`, () => { const N = G.VSEQ(ci)[Math.min(G.VSEQ(ci).length, cl) - 1], K = G.genK(ci, N, cl, an), [d, f, er] = bobbyParams(G, ci, lv, e.coach); return botRound(G, K, d, f, er, lev, false, G.BTM(lv), e.ins) }, ci);
  const RR = (ci, cl, a, v, an) => mc(`r${ci}|${cl}|${a}|${v}|${an}`, () => { const N = G.VSEQ(ci)[Math.min(G.VSEQ(ci).length, cl) - 1], K = G.genK(ci, N, cl, an); return botRound(G, K, G.rD(a), G.rF(a), G.raErr(a) / 100, 2 ** (v - 1), false, G.RTM(a)) }, ci);
  const st = { t: r === 0 ? INTRO : 5, cash: r === 0 ? 7 : e.cash0, stp: 0, open: G.COINS.map((_, i) => i === 0 ? 1 : 0), cl: G.COINS.map((c, i) => Math.min(c.max, (e.cl0 && i % 5 === 0 ? 2 : 1) + e.cl0)), ll: G.COINS.map(() => 1), an: G.COINS.map(() => 0),
    rob: e.bob0 ? 1 : 0, rlv: [1, 1, 1, 1].map(v => Math.min(10, v + e.bob1)), rl: [1, 1, 1, 1], auto: e.auto0 ? 1 : 0, al: e.auto0 ? e.al0 : 1, tc: 1, spc: e.spc0 && !process.env.ROBOTYOK ? 1 : 0, rb: e.rb0 && !process.env.ROBOTYOK ? [{ a: e.ra0, v: 1 }] : [], rclock: 0, tot: 0, fu: 0,
    sk: 0, js: 0, ss: 0, nj: 0, bossW: 0, liqP: 0, dth: 0, lastShop: -1e9 };
  const ll1 = i => G.COINS[i].boss ? 1 : Math.min(e.lmax, 1 + e.ll0); st.ll[0] = ll1(0);
  const unl = { 0: st.t / 60 }, buys = [], SRC = { p: 0, b: 0, r: 0 }, STAR = { p: 0, b: 0, r: 0 };
  const spd = () => st.tc, val = o => nextLocked() >= 0 ? .5 * o.g + .5 * o.n : o.n;   // v104: coin açarken brüt kâr eşiği doldurur; ikram aşamasında (eşik yok, UFD 0) yalnız net para önemli
  const nextLocked = () => { for (let i = 0; i <= last; i++) if (!st.open[i]) return i; return -1 };
  const levCap = () => T.lev10 && st.t < 600 ? T.lev10 : T.levCap || 1e9;
  const levs = (ci, s) => { const m = G.COINS[ci].boss ? 1 : Math.min(levCap(), 2 ** (s.ll[ci] - 1)), a = []; for (let l = 1; l <= m; l *= 2) a.push(l); return a };
  const Lr = s => 15 / spd() + Math.min(T.ovh, s.auto ? G.OTD[s.al - 1] * e.otd / spd() : 1e9);
  const hk = i => G.COINS[i].cat < r ? G.HATC * (e.hd || 1) : G.vW108 ? 1 : cf;   /* v108: coin yükseltmesinde koşu çarpanı yok */   // v64 Hatıra: bitmiş katalogda cf yok, ×HATC (×Eski Defter)
  const acost = (i, lv) => G.acost0[i][lv] * hk(i), vcost = (i, lv) => G.vcost0[i][lv] * hk(i), lcost = (i, ll) => G.vW108 ? G.price[i] * 5 * 2 ** (ll - 1) * (G.COINS[i].cat < r ? G.HATC * (e.hd || 1) : 1) : (G.LVK90 ? G.LVK90[i] / 1000 : 1) * G.price[i] * 2 ** ll * hk(i) * G.LVK * G.KM[G.COINS[i].cat];   // oyundaki levC ile aynı
  // ağaç kâr çarpanı (prestij hariç, ×4 tavan); aktör 'p' oyuncu, 'b' Bobby, 'r' robot
  const tm = (who, q, j) => { let m = e.gX; if (who !== 'r') m *= 1 + e.col * st.nj; if (who === 'p') m *= e.gP * (1 + Math.min(e.skc, .05 * st.sk)) * (q ? 1 + e.gQ : 1); if (who !== 'r' && j) m *= 1 + e.gJ; return Math.min(G.TMCAP, m) };
  const stk = who => who === 'p' ? G.STK.player : who === 'b' ? G.STK.bobby : G.STK.robot;
  // v63: değerlemede (real=false) oyuncunun dikkat oranı T.att ve Bobby'nin etkin oranı T.bob beklenen değer olarak çarpılır; gerçek işlemde (adjTr) çarpılmaz, tur atlanır
  const af = (ci, who) => ci === undefined || who === 'p' ? 1 : (who === 'b' ? (e.gB || 1) : 1) * (G.COINS[ci].cat === r ? (e.gN || 1) : 1);   // v66: Bobby koşu 1, otomasyon yeni katalog
  const adj = (o, who, real, ci) => { if (who === 'p' && T.idle && st.auto) return { g: 0, n: 0 }; const g = af(ci, who) * e.g * (o.g00 * tm(who, 0, 0) + o.g10 * tm(who, 1, 0) + o.g01 * tm(who, 0, 1) + o.g11 * tm(who, 1, 1)), sk = stk(who) * (real ? 1 : who === 'p' ? T.att || 1 : who === 'b' ? T.bob || 1 : 1), lf = who === 'p' ? e.lP : who === 'b' ? e.lB : 1; return { g: g * sk, n: (g - o.l * e.l * lf) * sk } };
  const adjTr = (o, ci, who) => adj(summ(G, ci, o), who, true, ci);
  function best(s) {
    let bv = -1e300, pick = null;
    for (let ci = 0; ci <= last; ci++) {
      if (!s.open[ci] || s.cash < G.price[ci]) continue;
      const pd = pdOf(s, ci); if (pd === Infinity) continue;
      for (const lv of levs(ci, s)) {
        const p = adj(PL(ci, s.cl[ci], lv, spd(), pd), 'p'); let g = p.g, n = p.n;
        if (s.rob) { const k = G.COINS[ci].cat, b = adj(BB(ci, s.cl[ci], s.rlv[k], bLev(ci, k, s), s.an[ci]), 'b', false, ci); g += b.g; n += b.n }
        const v = val({ g, n }) * G.price[ci]; if (v > bv) { bv = v; pick = { ci, lv } }
      }
    }
    return pick;
  }
  function robotBest(s) { let bv = 0, bc = -1; for (let ci = 0; ci <= last; ci++) { if (!s.open[ci] || G.COINS[ci].boss) continue; let v = 0; for (const R of s.rb) v += val(adj(RR(ci, s.cl[ci], R.a, R.v, s.an[ci]), 'r', false, ci)) * G.price[ci]; if (bc < 0 || v > bv) { bv = v; bc = ci } } return { ci: bc, v: bv } }
  function rate(s) { const p = best(s); let pr = 0; if (p) { const o = adj(PL(p.ci, s.cl[p.ci], p.lv, spd(), pdOf(s, p.ci)), 'p'); let v = val(o); if (s.rob) { const k = G.COINS[p.ci].cat; v += val(adj(BB(p.ci, s.cl[p.ci], s.rlv[k], bLev(p.ci, k, s)), 'b', false, p.ci)) } pr = v * G.price[p.ci] / Lr(s) } return pr + (s.spc && s.rb.length ? robotBest(s).v * spd() / 16 : 0) }
  const rev = first => st.tot >= 1.5 * first;
  function candidates() {
    const c = [];
    for (let i = 0; i <= last; i++) {
      if (st.open[i] && G.acost0[i].length && !process.env.ANALIZYOK) for (let j = 1; st.an[i] + j <= G.acost0[i].length && (G.vW108 || G.COINS[i].boss || st.cl[i] - 1 >= Math.ceil((st.an[i] + j) / 3)); j++) { let cost = 0; for (let q = 0; q < j; q++) cost += acost(i, st.an[i] + q); c.push({ k: 'analiz', i, cost, step: acost(i, st.an[i]), ap: s => s.an[i] += j, ap1: s => s.an[i]++ }) }   // v68; v78: Analiz Sv n için Volatilite Sv n
      if (!st.open[i] || G.COINS[i].boss) continue;
      if (!process.env.ANALIZYOK) for (let j = 1; st.cl[i] - 1 + j <= G.COINS[i].max - 1; j++) {   // v68: Volatilite için Analiz Sv 2 gerekir; eksik Analiz basamakları alıma eklenir
        const need = G.vW108 ? G.vW108(G.COINS[i], st.cl[i] + j - 1) : 3 * (st.cl[i] - 1 + j - 1), need1 = G.vW108 ? G.vW108(G.COINS[i], st.cl[i]) : 3 * (st.cl[i] - 1);   // v79: Volatilite Sv v+1 için Wi-Fi ≥ 3v (V1 → W1–3 → V2 → W4–6 → V3 → W7–8)   // v78: Volatilite Sv v+1 için Analiz Sv v (sıra V1 → A1 → V2 → A2 …); eksik Analiz basamakları alıma eklenir
        let pre = 0; for (let q = st.an[i]; q < need; q++) pre += acost(i, q);
        let pre1 = 0; for (let q = st.an[i]; q < need1; q++) pre1 += acost(i, q);
        let cost = pre; for (let q = 0; q < j; q++) cost += vcost(i, st.cl[i] - 1 + q);
        c.push({ k: pre ? 'analiz+cup' : 'cup', i, cost, step: pre1 + vcost(i, st.cl[i] - 1), ap: s => { s.an[i] = Math.max(s.an[i], need); s.cl[i] += j }, ap1: s => { s.an[i] = Math.max(s.an[i], need1); s.cl[i]++ } }) }
      for (let j = 1; st.ll[i] + j <= e.lmax; j++) { let cost = 0; for (let q = 0; q < j; q++) cost += lcost(i, st.ll[i] + q); c.push({ k: 'lup', i, cost, step: lcost(i, st.ll[i]), ap: s => s.ll[i] += j, ap1: s => s.ll[i]++ }) }
    }
    if (!st.rob && rev(G.nROBP * cf)) c.push({ k: 'bobby', cost: G.nROBP * cf, w: T.wA, ap: s => s.rob = 1 });
    if (st.rob) for (let k = 0; k <= r; k++) {
      if (!st.open[k * 5]) continue;
      for (let j = 1; j <= 4 && st.rlv[k] + j <= G.BMAXL[k]; j++) { let cost = 0; for (let q = 0; q < j; q++) cost += G.nRC[k][st.rlv[k] - 1 + q] * cf; c.push({ k: 'bobLv' + (k + 1), cost, step: G.nRC[k][st.rlv[k] - 1] * cf, w: T.wA, ap: s => s.rlv[k] += j, ap1: s => s.rlv[k]++ }) }
      for (let j = 1; j <= 4 && st.rl[k] + j <= G.BMAXR[k]; j++) { let cost = 0; for (let q = 0; q < j; q++) cost += G.nRL[k][st.rl[k] - 1 + q] * cf; c.push({ k: 'bobKal' + (k + 1), cost, step: G.nRL[k][st.rl[k] - 1] * cf, w: T.wA, ap: s => s.rl[k] += j, ap1: s => s.rl[k]++ }) }
    }
    if (!st.auto && rev(G.nAUTOP * cf)) c.push({ k: 'otoTur', cost: G.nAUTOP * cf, w: T.wA, ap: s => s.auto = 1 });
    if (st.auto && st.al < 5 && rev(G.nOTC[st.al - 1] * cf)) c.push({ k: 'otoSure', cost: G.nOTC[st.al - 1] * cf, w: T.wA, ap: s => s.al++ });
    if (st.tc < 6 && (st.tc > 1 || rev(G.nTCC[2] * cf))) c.push({ k: 'zaman', cost: G.nTCC[st.tc + 1] * cf, w: T.wA, ap: s => s.tc++ });
    const sp = G.nSPC * cf * e.rdisc;
    if (!st.spc && rev(sp) && !process.env.ROBOTYOK) c.push({ k: 'otoMerkez', cost: sp, w: T.wA, ap: s => s.spc = 1, combo: s => { s.spc = 1; s.rb = [{ a: e.ra0, v: 1 }] }, extra: G.nRSLOT[0] * cf * e.rdisc });
    if (st.spc && st.rb.length < G.RMAX) c.push({ k: 'robot', cost: G.nRSLOT[st.rb.length] * cf * e.rdisc, w: T.wA, ap: s => s.rb.push({ a: e.ra0, v: 1 }) });
    st.rb.forEach((R, ri) => {
      if (R.a < 10) c.push({ k: 'robDog', cost: G.nRACC[R.a - 1] * cf * e.rdisc, w: T.wA, ap: s => s.rb[ri].a++ });
      if (R.v < G.RVMAX) c.push({ k: 'robKal', cost: G.nRLEV[R.v - 1] * cf * e.rlev, w: T.wA, ap: s => s.rb[ri].v++ });
    });
    return c;
  }
  const clone = s => ({ ...s, cl: s.cl.slice(), ll: s.ll.slice(), rlv: s.rlv.slice(), rl: s.rl.slice(), rb: s.rb.map(R => ({ ...R })), open: s.open.slice(), an: s.an.slice() });
  function shop() {
    if (T.shopEvery && st.auto && st.t - st.lastShop < T.shopEvery) return; st.lastShop = st.t;
    for (let guard = 0; guard < 40; guard++) {
      const base = rate(st), cur = best(st), reserve = cur ? G.price[cur.ci] : 0;
      let bestC = null, bestPB = Infinity;
      const nlP = ESKI78 ? -9 : nextLocked() - 1; let priC = null, priN = 0;
      // v79 §12.2: seçilen (en yüksek açık) coinde ping kademesi ≥ wifiT (ortalama 4, iyi 3) → Wi-Fi öncelikli: o coinin Wi-Fi'si, kilitliyse Volatilite'si, yoksa en ucuz Wi-Fi
      if ((G.wTier79 || G.dly108) && !process.env.PINGYOK) { let hi = -1; for (let i = 0; i <= last; i++) if (st.open[i]) hi = i;
        if (hi >= 0 && (G.dly108 ? G.dly108(hi, st.an[hi]) >= (T.wifiT === 3 ? .08 : .15) : G.wTier79(hi, Wof(st)) >= (T.wifiT || 4))) { const cs = candidates().filter(c => /^(analiz|cup|analiz\+cup)$/.test(c.k) && Math.abs(c.cost - c.step) < 1e-9);
          const wp = cs.find(c => c.k === 'analiz' && c.i === hi) || cs.find(c => c.k !== 'analiz' && c.i === hi) || cs.filter(c => c.k === 'analiz').sort((a, b) => a.step - b.step)[0];
          if (wp && !(st.cash - wp.step < reserve && !(st.cash - wp.step >= 0 && reserve === 0))) {   // parası yetince önce Wi-Fi (yetmezse diğer alımlar sürer)
            st.cash -= wp.step; (wp.ap1 || wp.ap)(st); st.t += T.buyOvh || BUY_OVH; buys.push({ t: +(st.t / 60).toFixed(1), k: 'wifi:' + wp.k + ':' + G.COINS[wp.i].n }); continue } } }   // v78: açılacak coinin öncesi — oyuncu onu bitirmeye öncelik verir
      { let hi = -1; for (let i = 0; i <= last; i++) if (st.open[i]) hi = i;   // v103: nakit bolken (basamak ≤ nakdin %10'u) en yeni coinin yükseltmesi geri dönüşe bakılmadan alınır; yoksa model ucuz yükseltmeyi almayıp saatlerce bekliyordu
        const bol = candidates().filter(c => c.i === hi && c.step !== undefined && Math.abs(c.cost - c.step) < 1e-9 && c.step <= .1 * st.cash && st.cash - c.step >= reserve).sort((x, y) => x.step - y.step)[0];
        if (bol) { st.cash -= bol.step; (bol.ap1 || bol.ap)(st); st.t += T.buyOvh || BUY_OVH; buys.push({ t: +(st.t / 60).toFixed(1), k: 'bol:' + bol.k + ':' + G.COINS[bol.i].n }); chk78(); continue } }
      if (SIRA108(G)) {   // v108: insan alımı — en yeni coinin sıradaki Volatilite'si (kilidi açıksa), yoksa Wi-Fi'si parası yetince alınır. Eski model "kazancı artırmıyor" diye almayıp saatlerce bekliyordu.
        let hi = -1; for (let i = 0; i <= last; i++) if (st.open[i]) hi = i;
        for (let i = hi; i >= Math.max(0, hi - 1); i--) { const res = st.cash >= G.price[i] ? G.price[i] : i ? G.price[i - 1] : 0, cs = candidates().filter(c => c.i === i && Math.abs(c.cost - c.step) < 1e-9 && /^(analiz|cup)$/.test(c.k));
          const p = cs.find(c => c.k === 'cup') || cs.find(c => c.k === 'analiz' && (!G.COINS[i].boss || st.an[i] < 6));
          if (p) { if (st.cash - p.step >= res) { st.cash -= p.step; (p.ap1 || p.ap)(st); st.t += T.buyOvh || BUY_OVH; buys.push({ t: +(st.t / 60).toFixed(1), k: 'sira:' + p.k + ':' + G.COINS[i].n }); chk78(); bestC = 1 } break } }
        if (bestC) continue }
      for (const c of candidates()) {
        const cost = c.cost + (c.extra || 0), now = (c.step || c.cost) + (c.extra || 0);
        if (st.cash - now < reserve && !(st.cash - now >= 0 && reserve === 0)) continue;
        if (c.i === nlP && nlP >= 0 && /^(analiz|cup|analiz\+cup|lup)$/.test(c.k) && (c.k !== 'lup' || st.ll[c.i] < lmaxOf(c.i))) { if (!priC || now < priN) { priC = c; priN = now } continue }
        const s2 = clone(st); s2.cash -= cost; (c.combo || c.ap)(s2);
        const gain = rate(s2) - base; if (gain <= 0) continue;
        const pb = cost / gain / (c.w || 1); if (pb < bestPB) { bestPB = pb; bestC = c }
      }
      if (priC) { bestC = priC; bestPB = -1 }
      if (!bestC || bestPB > T.H) return;
      const pay = (bestC.step || bestC.cost) + (bestC.extra || 0); st.cash -= pay; (bestC.combo || bestC.ap1 || bestC.ap)(st); st.t += T.buyOvh || BUY_OVH;
      buys.push({ t: +(st.t / 60).toFixed(1), k: bestC.k + (bestC.i !== undefined ? ':' + G.COINS[bestC.i].n : '') });
      chk78();
    }
  }
  // v78: sonraki coin, önceki coinin bütün yükseltmeleri (Volatilite, Analiz, Kaldıraç) bitince açılır; eşik çubuğu kalktı (ESKI78=1 eski eşik kuralı)
  const lmaxOf = i => G.COINS[i].boss ? 1 : Math.min(e.lmax, LEV78), amax = i => G.acost0[i].length;
  const maxed = i => i >= 0 && st.open[i] && st.an[i] >= amax(i) && (G.COINS[i].boss || (st.cl[i] >= G.COINS[i].max && st.ll[i] >= lmaxOf(i)));
  const openN = nl => { st.open[nl] = 1; st.stp = 0; unl[nl] = st.t / 60; st.stS = st.t; st.ll[nl] = Math.max(st.ll[nl], ll1(nl)) };
  const chk78 = () => { if (ESKI78) return; for (let g = 0; g < 25; g++) { const nl = nextLocked(); if (nl >= 0 && maxed(nl - 1)) openN(nl); else break } };
  // v79 §12.2: ayrı kasalar — ortalama oyuncu Bobby/robot kasasında 5× işlem payı tutar, yarıya inince doldurur, 10×'u aşınca fazlasını çeker
  function wal(k, stake) { const tg = 5 * stake; st[k] = st[k] || 0; if (st[k] < tg / 2) { if (st.t < (st.kz || 0)) return; const a = Math.min(tg - st[k], Math.max(0, st.cash)); st.cash -= a; st[k] += a } else if (st[k] > 10 * stake) { st.cash += st[k] - tg; st[k] = tg } }
  function credit(g, n) { st.cash = Math.max(0, st.cash + n); st.tot = Math.max(0, st.tot + n); st.stp += g; if (G.softK) e.soft = G.softK(st.t - (st.stS || 0));
    const nl = nextLocked(); if (nl >= 0) { if (ESKI78 ? st.stp >= G.need(r, nl, e) : maxed(nl - 1)) openN(nl) }
    else if (!st.fu && st.stp >= G.needFood(r, e)) { st.fu = 1; st.stp = 0; unl.fu = st.t / 60; if (!G.vW108) st.stS = st.t } }
  // yıldız: likidasyonla kapanmayan işlemin ham hareketi eşiği geçerse (koşu başına coin başına bir sarı, bir mavi)
  const star = (ci, trs, who) => { for (const t of trs) { if (t.liq) continue; const b = 1 << ci;
    if (!(st.js & b) && t.chg >= G.JPT[ci][0] * e.jg && (!T.ps || who === 'r' || G.rng() < T.ps[0])) { st.js |= b; st.nj++; STAR[who]++ }
    if (!(st.ss & b) && t.chg >= G.JPT[ci][1] * e.sup && (!T.ps || who === 'r' || G.rng() < T.ps[1])) { st.ss |= b; STAR[who]++ } } };
  const setback = () => { if (st.dth < 2) st.dth++ };
  const fp = G.foodPrice(r), lim = maxH * 3600; let rounds = 0, liqs = 0;
  while (st.t < lim) {
    shop();
    if (st.fu && st.cash >= fp * (G.softK ? G.softK(st.t - (st.stS || 0)) : 1)) { st.t += 20; unl.food = st.t / 60; break }
    let p = best(st); if (!p && (st.bw || 0) + (st.rw || 0) > 0) { st.cash += (st.bw || 0) + (st.rw || 0); st.bw = st.rw = 0; st.kz = st.t + 300; st.t += 20; p = best(st) }   // v103: iflasta kasalar ana kasaya çekilir (oyundaki "Ana kasaya çek"), 5 dk yeniden doldurulmaz
    const L = p ? Lr(st) : 5.5;
    const pv = p ? val(adj(PL(p.ci, st.cl[p.ci], p.lv, spd(), pdOf(st, p.ci)), 'p')) * G.price[p.ci] : 0;
    if (!p || (r === 0 && pv / L < 1 / 5.5 && st.cash < 50 && !T.idle) || (T.idle && !st.auto && !st.rob && st.cash < 50)) { credit(1, 1); st.t += 5.5 }   // kediye mama (+1$ net, aşama +1$)
    else {
      const ci = p.ci, o = humanRound(G, ci, st.cl[ci], p.lv, T, spd(), e.stop, e.ins, st.an[ci], pdOf(st, ci)); rounds++;
      let g = 0, n = 0, pnet = 0;
      const act = !(T.idle && st.auto) && !(T.att && G.rng() > T.att);   // v63: dikkat dışı tur: oyuncu işlem yapmaz (Bobby/robot sürer)
      if (act) { liqs += o.liq; if (o.liq) { st.liqP = 1; setback() } else if (o.tr.some(t => t.caught)) setback();
        st.w79 = (st.w79 || 0) + o.tr.filter(q => q.y > 0).length; const a = adjTr(o, ci, 'p'); g = a.g * G.price[ci]; n = a.n * G.price[ci]; pnet = n; SRC.p += g; star(ci, o.tr, 'p');
        if (G.COINS[ci].boss && a.n > 0) st.bossW++;
        if (e.skc) st.sk = pnet > 0 ? st.sk + 1 : 0 }
      let bn = 0; if (st.rob && !KASAYOK) wal('bw', G.price[ci] * G.STK.bobby);
      if (st.rob && !(T.bob && G.rng() > T.bob) && (KASAYOK || st.bw >= G.price[ci] * G.STK.bobby)) { const k = G.COINS[ci].cat, [d, f, er] = bobbyParams(G, ci, st.rlv[k], e.coach), bo = botRound(G, o.K, d, f, er, bLev(ci, k, st), false, G.BTM(st.rlv[k]), e.ins), b = adjTr(bo, ci, 'b'); g += b.g * G.price[ci]; n += b.n * G.price[ci]; bn = b.n * G.price[ci]; SRC.b += b.g * G.price[ci]; star(ci, bo.tr, 'b') }
      st.t += L; credit(g, n); if (bn && !KASAYOK) { st.cash -= bn; st.bw = Math.max(0, st.bw + bn); wal('bw', G.price[ci] * G.STK.bobby) }
    }
    if (st.spc && st.rb.length) {
      st.rclock += L; const rl = 16 / spd(), rc = robotBest(st).ci;
      while (st.rclock >= rl) { st.rclock -= rl; if (rc < 0) break; for (const R of st.rb) { const stake = G.price[rc] * G.STK.robot; if (!KASAYOK) wal('rw', stake * st.rb.length); if (KASAYOK ? st.cash < stake : st.rw < stake) continue; const K = G.genK(rc, G.VSEQ(rc)[Math.min(G.VSEQ(rc).length, st.cl[rc]) - 1], st.cl[rc], st.an[rc]); const bo = botRound(G, K, G.rD(R.a), G.rF(R.a), G.raErr(R.a) / 100, 2 ** (R.v - 1), false, G.RTM(R.a)), b = adjTr(bo, rc, 'r'); SRC.r += b.g * G.price[rc]; if (e.jr) star(rc, bo.tr, 'r'); credit(b.g * G.price[rc], b.n * G.price[rc]); if (!KASAYOK) { const rn = b.n * G.price[rc]; st.cash -= rn; st.rw = Math.max(0, st.rw + rn) } } }
    }
  }
  // Pati (prestijde): yıldız değerleri + Jackpot Gücü × yıldız + ikram ödülü + başarımlar (her biri 2 × JPV[son katalog])
  let pj = 0, nj = 0, ns = 0, allJ = 1; const pjc = [0, 0, 0, 0];
  for (let ci = 0; ci <= last; ci++) { const b = 1 << ci, bb = G.COINS[ci].boss ? e.bb : 0; const k = G.COINS[ci].cat; if (st.js & b) { pj += G.jpVal(ci, 0) + bb; pjc[k] += G.jpVal(ci, 0) + bb + e.jpp; nj++ } else allJ = 0; if (st.ss & b) { pj += G.jpVal(ci, 1) + bb; pjc[k] += G.jpVal(ci, 1) + bb + e.jpp; ns++ } }
  const ach = T.noAch ? { temiz: false, boss: false, kol: false } : { temiz: !st.liqP, boss: st.bossW >= 3, kol: !!allJ }, nAch = Object.values(ach).filter(Boolean).length;
  let pati, pd;
  if (G.patiOf) { const o = G.patiOf(r, { pj, n: nj + ns, jpp: e.jpp, gm: 0, ach: nAch }); pati = o.tot; pd = { taban: o.base, katalog: o.cb, yildiz: o.ys !== undefined ? o.ys : pj + e.jpp * (nj + ns), yildizHam: pj + e.jpp * (nj + ns), basarim: nAch * o.a1 } }   // v63 saf formül
  else { const achP = nAch * 2 * G.JPV[r]; pati = r < 3 ? pj + e.jpp * (nj + ns) + G.PATI[r] + achP : pj + e.jpp * (nj + ns); pd = { taban: r < 3 ? G.PATI[r] : 0, katalog: 0, yildiz: pj + e.jpp * (nj + ns), yildizHam: pj + e.jpp * (nj + ns), basarim: r < 3 ? achP : 0 } }
  const nOp = st.open.filter(Boolean).length, a79 = ((st.w79 || 0) >= 25 ? 1 : 0) + (nOp >= 5 ? 1 : 0) + (unl.food ? 2 : 0) + (nj >= 5 ? 1 : 0);   // v79 §7.4: 1. kademe sayısı (Tüccar, Koleksiyoncu, Yol Arkadaşı + Mutfak Şefi, Yıldız Avcısı)
  return { unl, total: unl.food, rounds, liqs, buys, SRC, STAR, endT: st.t / 60, stars: { nj, ns, max: last + 1 }, pati, pd, pjc, ach, dth: st.dth, a79, w79: st.w79 || 0 };
}

/* aralıklar: coin i için (önceki açılış → bu açılış) dk; 'food' = boss → ikram alımı ('fuA' boss → ikram açılır, 'fuN' açılış → nakit yeter) */
function gaps(u, r) { const o = {}; let prev = u[0]; for (let i = 1; i <= 5 * r + 4; i++) { if (u[i] === undefined) break; o[i] = u[i] - prev; prev = u[i] } if (u.food !== undefined && u[5 * r + 4] !== undefined) { o.food = u.food - u[5 * r + 4]; if (u.fu !== undefined) { o.fuA = u.fu - u[5 * r + 4]; o.fuN = u.food - u.fu } } return o }
const median = a => { a = a.filter(x => x !== undefined && isFinite(x)).sort((x, y) => x - y); if (!a.length) return undefined; const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 };
const f1 = v => v === undefined ? '—' : v.toFixed(1);
const STEPK = k => k !== 'fuA' && k !== 'fuN';   // ortalamaya giren adımlar (coinler + ikram)

function runMany(file, seeds, type, r, tree, maxH, over) {
  const res = [];
  for (let s = 0; s < seeds; s++) { const G = loadGame(file, 1000 + s * 7919 + r * 131); if (over) over(G); res.push(play(G, type, r, tree, maxH)) }
  return res;
}
function report(res, r, G) {
  const gs = res.map(x => gaps(x.unl, r)), med = {};
  for (const k of new Set(gs.flatMap(o => Object.keys(o)))) med[k] = median(gs.map(o => o[k]));
  const tot = median(res.map(x => x.total)), done = res.filter(x => x.total !== undefined).length;
  const src = res.reduce((a, x) => { a.p += x.SRC.p; a.b += x.SRC.b; a.r += x.SRC.r; return a }, { p: 0, b: 0, r: 0 }), ss = src.p + src.b + src.r || 1;
  const steps = Object.entries(med).filter(([k, v]) => STEPK(k) && isFinite(v)), avg = steps.reduce((a, [, b]) => a + b, 0) / (steps.length || 1);
  const grp = f => { const a = steps.filter(([k]) => f(k)).map(([, v]) => v); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : undefined };
  const rep = grp(k => k !== 'food' && G.COINS[+k].cat < r), yeni = grp(k => k !== 'food' && G.COINS[+k].cat === r);
  const st = res.reduce((a, x) => { a.j += x.stars.nj; a.s += x.stars.ns; a.p += x.STAR.p; a.b += x.STAR.b; a.r += x.STAR.r; return a }, { j: 0, s: 0, p: 0, b: 0, r: 0 });
  const nn = res.length || 1, ach = ['temiz', 'boss', 'kol'].map(k => res.filter(x => x.ach[k]).length);
  return { a79: +(res.reduce((q, x) => q + (x.a79 || 0), 0) / res.length).toFixed(1), w79: median(res.map(x => x.w79 || 0)), done, tot, med, avg, tekrar: rep, yeni, share: { oyuncu: Math.round(100 * src.p / ss), bobby: Math.round(100 * src.b / ss), robot: Math.round(100 * src.r / ss) }, liqs: median(res.map(x => x.liqs)),
    yildiz: { sari: +(st.j / nn).toFixed(1), mavi: +(st.s / nn).toFixed(1), max: 5 * r + 5, sariOran: Math.round(100 * st.j / nn / (5 * r + 5)), maviOran: Math.round(100 * st.s / nn / (5 * r + 5)), kimden: { oyuncu: st.p, bobby: st.b, robot: st.r } }, pati: median(res.map(x => x.pati)), patiOrt: +(res.reduce((a, x) => a + x.pati, 0) / nn).toFixed(1), patiDokum: ['taban', 'katalog', 'yildiz', 'yildizHam', 'basarim'].reduce((o, k) => (o[k] = +(res.reduce((a, x) => a + x.pd[k], 0) / nn).toFixed(1), o), {}), yildizKat: [0, 1, 2, 3].map(k => +(res.reduce((a, x) => a + x.pjc[k], 0) / nn).toFixed(1)), basarim: { temiz: ach[0], boss: ach[1], kol: ach[2], n: nn }, tecrube: median(res.map(x => x.dth)) };
}
/* kalibrasyon hedefi (dk): koşu 1 her adım H; sonraki koşularda ilk kez oynanan katalog Y, önceki koşularda bitirilen T, ikram H */
const TEKRAR = [8, 5.5, 6.5, 6.9];
const target = (G, r, k, H, Y, T) => k === 'food' || r === 0 ? H : G.COINS[+k].cat < r ? T : Y;

if (require.main === module) {
  const a = process.argv.slice(2), file = a[0] || '/home/user/trader_cat/index.html', seeds = +(a[1] || 4);
  if (a[2] === '--kalibre') {
    /* koşu r için UTH[r][1..] ve UFD[r]'yi ortalama oyuncunun adım süresi hedefe (dk) yaklaşacak şekilde çarparak ayarlar */
    const r = +a[3], iters = +(a[4] || 6), H = +(a[5] || 8), Y = +(a[6] || 10), TT = +(a[7] || TEKRAR[r]);
    const G0 = loadGame(file, 1); let U = G0.UTH[r].slice(), UF = G0.UFD[r], IP = G0.ITEMP ? Number(G0.ITEMP[r]) : 0;
    for (let it = 0; it < iters; it++) {
      const res = runMany(file, seeds, process.env.KTIP || 'ortalama', r, treeFor(G0, r), 8, G => { for (let i = 0; i < 20; i++) G.UTH[r][i] = U[i]; G.UFD[r] = UF; if (G.ITEMP && IP) G.ITEMP[r] = BigInt(Math.round(+IP.toPrecision(3))) });
      const rp = report(res, r, G0), damp = it < 2 ? .9 : .6;
      const k = (key) => { const m = rp.med[key], tg = target(G0, r, key, H, Y, TT); return m === undefined ? 1.6 : Math.min(2.5, Math.max(.4, Math.pow(tg / Math.max(.3, m), damp))) };
      for (let i = 1; i <= 5 * r + 4; i++) U[i] = Math.max(.5, +(U[i] * k(i)).toPrecision(3));
      if (G0.ITEMP && !G0.UFD[r]) { IP = IP * k('food') } else UF = Math.max(.5, +(UF * k('food')).toPrecision(3));
      console.log(`[kalibre r${r} tur ${it + 1}] bitiren ${rp.done}/${seeds} · toplam ${f1(rp.tot)} dk · ort ${f1(rp.avg)} (tekrar ${f1(rp.tekrar)} / yeni ${f1(rp.yeni)}) · ${Object.entries(rp.med).map(([k, v]) => k + ':' + f1(v)).join(' ')} · pay ${JSON.stringify(rp.share)}`);
    }
    console.log('UTH[' + r + ']=' + JSON.stringify(U.map(v => +(+v).toPrecision(3))) + '\nUFD[' + r + ']=' + (+UF).toPrecision(3));
    if (IP) console.log('ITEMP[' + r + '] $=' + (IP / 1e4).toPrecision(3));
  } else {
    const tag = a[2] || 'v3', runs = (a[3] || '0,1,2,3').split(',').map(Number), types = (a[4] || 'ortalama,iyi').split(',');
    const out = { file, seeds, tag, sonuc: {} }, G0 = loadGame(file, 1);
    for (const ty of types) for (const r of runs) {
      const res = runMany(file, seeds, ty, r, treeFor(G0, r), 8), rp = report(res, r, G0);
      out.sonuc[ty + '_r' + r] = rp;
      const nm = k => k === 'food' ? 'ikram' : k === 'fuA' ? '(açılış' : k === 'fuN' ? 'nakit)' : G0.COINS[+k].n.slice(0, 6);
      console.log(`[${tag}] ${ty} · koşu ${r + 1} (Kat.1–${r + 1}): bitiren ${rp.done}/${seeds} · toplam ${f1(rp.tot)} dk · coin başına ort ${f1(rp.avg)} dk (tekrar ${f1(rp.tekrar)} / yeni ${f1(rp.yeni)}) · gelir payı ${JSON.stringify(rp.share)} · likidasyon ${rp.liqs} · başarım79 1. kademe ${rp.a79} (kârlı işlem ${rp.w79})`);
      console.log('   ' + Object.entries(rp.med).map(([k, v]) => nm(k) + ' ' + f1(v)).join(' | '));
      console.log(`   yıldız sarı ${rp.yildiz.sari}/${rp.yildiz.max} · mavi ${rp.yildiz.mavi}/${rp.yildiz.max} (kimden ${JSON.stringify(rp.yildiz.kimden)}) (%${rp.yildiz.sariOran}/%${rp.yildiz.maviOran}) · Pati ${rp.pati} (ort ${rp.patiOrt} ${JSON.stringify(rp.patiDokum)}) · yıldız Pati kataloğa göre ${JSON.stringify(rp.yildizKat)} · başarım ${JSON.stringify(rp.basarim)} · Tecrübe ${rp.tecrube}`);
    }
    fs.writeFileSync(__dirname + `/sonuc-${tag}.json`, JSON.stringify(out, null, 1));
  }
}
module.exports = { loadGame, play, TYPES, REF, polTree, treeFor, POLBANK, humanRound, botRound, gaps, report, runMany };
