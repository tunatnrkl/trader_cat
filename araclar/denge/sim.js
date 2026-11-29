/* Trading Idle denge simülasyonu — v2 (prestij koşuları, Pati Ağacı, ekonomi v2).
   Oyunun KENDİ kodunu çalıştırır: index.html içindeki /*PURE-START*\/ ... `const BONEC` satırı (fiyat merdiveni, genK, ratioAt, botPlan, crashEv,
   Bobby/robot tabloları, TREE, econ, UTH/UFD eşik tabloları, needU/needF/foodP) + VSEQ satırı vm içinde yüklenir.
   Oyuncu davranışı (tepki süresi, işlem temposu, hata) ve tur arası beklemeler VARSAYIMDIR (TYPES).
   Kullanım:
     node sim.js <html> <seed sayısı> [etiket] [koşular=0,1,2,3] [tipler=ortalama,iyi]      → süre tablosu (coin başına dk)
     node sim.js <html> <seed sayısı> --kalibre <koşu> [tur=6] [hedef=8]                    → UTH/UFD önerisi (ortalama oyuncu, örnek ağaç)
   Örnek ağaç (REF): her prestijde taban Pati + 1 başarım ile alınan makul bir yol.
   ROBOTYOK=1 ortam değişkeni: Otomasyon Merkezi/robot hiç alınmaz (otomasyonun etkisini ölçmek için). */
const fs = require('fs'), vm = require('vm');

function loadGame(file, seed) {
  const L = fs.readFileSync(file, 'utf8').split('\n');
  const a = L.findIndex(l => l.includes('/*PURE-START*/')), b = L.findIndex(l => l.startsWith('const BONEC'));
  const pick = p => { const l = L.find(x => x.startsWith(p)); if (!l) throw new Error('yok: ' + p); return l };
  const code = 'let S={};\n' + L.slice(a, b + 1).join('\n') + '\n' + pick('const VSEQ') + '\n' +
    'this.G={COINS,genK,ratioAt,botPlan,crashEv,errOf,ROBD,ROBF,BMAXL,BMAXR,RC,rlcost,TCC,OTC,OTD,ROBP,AUTOP,EB,CB,BONEC,CAPC,SPCP,RMAX,RSLOT,RACCC,RLEVC,rD,rF,raErr,VSEQ,STK,RVMAX,PRG,PATI,TREE,BTM,RTM,econ,UTH,UFD,needU,needF,foodP,PMOD};';
  const ctx = vm.createContext({ console });
  vm.runInContext(`(function(){let s=${seed >>> 0};Math.random=function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()`, ctx);
  vm.runInContext(code, ctx);
  const G = ctx.G; G.rng = vm.runInContext('Math.random', ctx);
  const n = x => Number(x) / 1e4;
  G.price = G.COINS.map(c => n(c.p)); G.vcost0 = G.COINS.map(c => c.costs.map(n));
  G.nRC = G.RC.map(r => r.map(n)); G.nRL = [0, 1, 2, 3].map(k => Array.from({ length: G.BMAXR[k] - 1 }, (_, i) => n(G.rlcost(k, i + 1))));
  G.nTCC = {}; for (const k in G.TCC) G.nTCC[k] = n(G.TCC[k]);
  G.nOTC = G.OTC.map(n); G.nSPC = n(G.SPCP); G.nRSLOT = G.RSLOT.map(n); G.nRACC = G.RACCC.map(n); G.nRLEV = G.RLEVC.map(n);
  G.nROBP = n(G.ROBP); G.nAUTOP = n(G.AUTOP);
  G.need = (r, i, e) => n(G.needU(r, i, e)); G.needFood = (r, e) => n(G.needF(r, e)); G.foodPrice = (r, cf) => n(G.foodP(r, cf));
  return G;
}

/* ---------------- oyuncu tipleri (VARSAYIM) ---------------- */
const TYPES = {
  ortalama: { tau: .40, pace: 3, fmax: .6, err: .15, ovh: 2.5, H: 600, wA: 1 },
  iyi: { tau: .25, pace: 2, fmax: .8, err: .05, ovh: 1.5, H: 600, wA: 1 },
  bobby: { tau: .40, pace: 3, fmax: .6, err: .15, ovh: 2.5, H: 600, wA: 3 },
};
/* örnek Pati Ağacı yolu (her koşunun başındaki ağaç) */
const REF = [{}, { t1: 1, a1: 1, m1: 1, a2: 1, t3: 1 }, { t1: 2, a1: 1, m1: 1, a2: 2, t3: 1, a3: 1, m2: 1 }, { t1: 3, a1: 1, m1: 2, a2: 3, t3: 1, a3: 1, m2: 1, t2: 1 }];
const BUY_OVH = 2, INTRO = 75, MC = 50;

/* ---------------- tur motorları (sonuç 'stake' biriminde) ---------------- */
function botRound(G, K, d, f, e, lev, stop, mx) {
  const ev = G.crashEv(K, G.botPlan(K, d, f, e, mx).flatMap(([a, b]) => [{ t: a, k: 'b' }, { t: b, k: 's' }]));
  let pos = null, t0 = 0, gross = 0, loss = 0, liq = 0;
  const lim = stop && lev > 1 ? -.5 : -1;
  const liqT = (a, b) => { if (lev <= 1) return -1; for (let t = a; t <= b + 1e-9; t += .02) if ((G.ratioAt(K, Math.min(t, 15)) / pos - 1) * lev <= lim) return t; return -1 };
  const close = dd => { if (dd > 0) gross += dd; else loss -= dd };
  for (const x of ev) {
    if (pos !== null) { const lt = liqT(t0, x.t); if (lt >= 0) { close(lim); if (lim <= -1) liq++; pos = null } }
    t0 = x.t;
    if (x.k === 'b') { if (pos === null) pos = G.ratioAt(K, x.t) }
    else if (pos !== null) { close(Math.max(lim, lev * (G.ratioAt(K, x.t) / pos - 1))); pos = null }
  }
  if (pos !== null) { const lt = liqT(t0, 15); if (lt >= 0) { close(lim); if (lim <= -1) liq++ } else close(Math.max(lim, lev * (G.ratioAt(K, 15) / pos - 1))) }
  return { gross, loss, liq };
}
function humanRound(G, ci, cl, lev, T, spd, stop) {
  const N = G.VSEQ(ci)[Math.min(G.VSEQ(ci).length, cl) - 1], K = G.genK(ci, N, cl);
  const d = Math.min(.85, Math.max(.15, T.tau * spd / (15 / (N + 1)))), f = Math.min(T.fmax, 15 / (T.pace * spd) / (N / 2));
  if (d > .45) {   // takip edilemeyecek kadar hızlı grafik: al-tut (VARSAYIM)
    const lim = stop && lev > 1 ? -.5 : -1, b = G.ratioAt(K, .3); let y = Math.max(lim, lev * (G.ratioAt(K, 15) / b - 1)), liq = 0;
    if (lev > 1) for (let t = .3; t < 15; t += .05) if ((G.ratioAt(K, t) / b - 1) * lev <= lim) { y = lim; if (lim <= -1) liq = 1; break }
    return { gross: Math.max(0, y), loss: Math.max(0, -y), liq, K };
  }
  const r = botRound(G, K, d, f, T.err, lev, stop); r.K = K; return r;
}
const bobbyParams = (G, ci, rl) => { const ix = Math.min(G.ROBD.length - 1, rl - 1); return [G.ROBD[ix], G.ROBF[ix], G.errOf(ci, rl)] };

/* ---------------- tek koşu ---------------- */
function play(G, typeName, r, tree, maxH = 6) {
  const T = TYPES[typeName], e = G.econ(r, tree || {}); G.PMOD.mq = e.mq; G.PMOD.cq = e.cq;
  const cf = e.cf, last = 5 * r + 4, C = new Map();
  const mc = (key, fn) => { let v = C.get(key); if (!v) { let g = 0, l = 0; for (let i = 0; i < MC; i++) { const o = fn(); g += o.gross; l += o.loss } v = { g: g / MC, l: l / MC }; C.set(key, v) } return v };
  const PL = (ci, cl, lev, spd) => mc(`p${ci}|${cl}|${lev}|${spd}`, () => humanRound(G, ci, cl, lev, T, spd, e.stop));
  const BB = (ci, cl, lv, rl) => mc(`b${ci}|${cl}|${lv}|${rl}`, () => { const N = G.VSEQ(ci)[Math.min(G.VSEQ(ci).length, cl) - 1], K = G.genK(ci, N, cl), [d, f, er] = bobbyParams(G, ci, lv); return botRound(G, K, d, f, er, 2 ** (rl - 1), false, G.BTM(lv)) });
  const RR = (ci, cl, a, v) => mc(`r${ci}|${cl}|${a}|${v}`, () => { const N = G.VSEQ(ci)[Math.min(G.VSEQ(ci).length, cl) - 1], K = G.genK(ci, N, cl); return botRound(G, K, G.rD(a), G.rF(a), G.raErr(a) / 100, 2 ** (v - 1), false, G.RTM(a)) });
  // aktöre göre kazanç/zarar çarpanı ve pozisyon payı → {g: brüt kâr, n: net} (stake birimi × coin fiyatı ile çarpılacak)
  const adj = (o, who) => { const gm = e.g * (who === 'p' ? e.gP : who === 'b' ? e.gB : 1), sk = who === 'p' ? G.STK.player : who === 'b' ? G.STK.bobby : G.STK.robot; return { g: o.g * gm * sk, n: (o.g * gm - o.l * e.l) * sk } };
  const st = { t: r === 0 ? INTRO : 5, cash: r === 0 ? 7 : e.cash0, stp: 0, open: G.COINS.map((_, i) => i === 0 ? 1 : 0), cl: G.COINS.map((c, i) => Math.min(c.max, (i === 0 ? 2 : 1) + e.cl0)), ll: G.COINS.map(() => 1),
    rob: e.bob0 ? 1 : 0, rlv: [1, 1, 1, 1], rl: [1, 1, 1, 1], auto: e.auto0 ? 1 : 0, al: 1, tc: 1, spc: 0, rb: [], rclock: 0, tot: 0, fu: 0 };
  const unl = { 0: st.t / 60 }, buys = [], SRC = { p: 0, b: 0, r: 0 };
  const spd = () => st.tc, val = o => .5 * o.g + .5 * o.n;
  const nextLocked = () => { for (let i = 0; i <= last; i++) if (!st.open[i]) return i; return -1 };
  const levs = (ci, s) => { const m = G.COINS[ci].boss ? 1 : 2 ** (s.ll[ci] - 1), a = []; for (let l = 1; l <= m; l *= 2) a.push(l); return a };
  const Lr = s => 15 / spd() + Math.min(T.ovh, s.auto ? G.OTD[s.al - 1] / spd() : 1e9);
  const vcost = (i, lv) => G.vcost0[i][lv] * cf, lcost = (i, ll) => G.price[i] * 2 ** ll * cf;   // oyundaki levC ile aynı
  function best(s) {
    let bv = -1e300, pick = null;
    for (let ci = 0; ci <= last; ci++) {
      if (!s.open[ci] || s.cash < G.price[ci]) continue;
      for (const lv of levs(ci, s)) {
        const p = adj(PL(ci, s.cl[ci], lv, spd()), 'p'); let g = p.g, n = p.n;
        if (s.rob) { const k = G.COINS[ci].cat, b = adj(BB(ci, s.cl[ci], s.rlv[k], s.rl[k]), 'b'); g += b.g; n += b.n }
        const v = val({ g, n }) * G.price[ci]; if (v > bv) { bv = v; pick = { ci, lv } }
      }
    }
    return pick;
  }
  function robotBest(s) { let bv = 0, bc = -1; for (let ci = 0; ci <= last; ci++) { if (!s.open[ci] || G.COINS[ci].boss) continue; let v = 0; for (const R of s.rb) v += val(adj(RR(ci, s.cl[ci], R.a, R.v), 'r')) * G.price[ci]; if (bc < 0 || v > bv) { bv = v; bc = ci } } return { ci: bc, v: bv } }
  function rate(s) { const p = best(s); let pr = 0; if (p) { const o = adj(PL(p.ci, s.cl[p.ci], p.lv, spd()), 'p'); let v = val(o); if (s.rob) { const k = G.COINS[p.ci].cat; v += val(adj(BB(p.ci, s.cl[p.ci], s.rlv[k], s.rl[k]), 'b')) } pr = v * G.price[p.ci] / Lr(s) } return pr + (s.spc && s.rb.length ? robotBest(s).v * spd() / 16 : 0) }
  const rev = first => st.tot >= 1.5 * first;
  function candidates() {
    const c = [];
    for (let i = 0; i <= last; i++) {
      if (!st.open[i] || G.COINS[i].boss) continue;
      for (let j = 1; st.cl[i] - 1 + j <= G.COINS[i].max - 1; j++) { let cost = 0; for (let q = 0; q < j; q++) cost += vcost(i, st.cl[i] - 1 + q); c.push({ k: 'cup', i, cost, step: vcost(i, st.cl[i] - 1), ap: s => s.cl[i] += j, ap1: s => s.cl[i]++ }) }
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
      if (R.a < 10) c.push({ k: 'robDog', cost: G.nRACC[R.a - 1] * cf, w: T.wA, ap: s => s.rb[ri].a++ });
      if (R.v < G.RVMAX) c.push({ k: 'robKal', cost: G.nRLEV[R.v - 1] * cf, w: T.wA, ap: s => s.rb[ri].v++ });
    });
    return c;
  }
  const clone = s => ({ ...s, cl: s.cl.slice(), ll: s.ll.slice(), rlv: s.rlv.slice(), rl: s.rl.slice(), rb: s.rb.map(R => ({ ...R })), open: s.open.slice() });
  function shop() {
    for (let guard = 0; guard < 40; guard++) {
      const base = rate(st), cur = best(st), reserve = cur ? G.price[cur.ci] : 0;
      let bestC = null, bestPB = Infinity;
      for (const c of candidates()) {
        const cost = c.cost + (c.extra || 0), now = (c.step || c.cost) + (c.extra || 0);
        if (st.cash - now < reserve && !(st.cash - now >= 0 && reserve === 0)) continue;
        const s2 = clone(st); s2.cash -= cost; (c.combo || c.ap)(s2);
        const gain = rate(s2) - base; if (gain <= 0) continue;
        const pb = cost / gain / (c.w || 1); if (pb < bestPB) { bestPB = pb; bestC = c }
      }
      if (!bestC || bestPB > T.H) return;
      const pay = (bestC.step || bestC.cost) + (bestC.extra || 0); st.cash -= pay; (bestC.combo || bestC.ap1 || bestC.ap)(st); st.t += BUY_OVH;
      buys.push({ t: +(st.t / 60).toFixed(1), k: bestC.k + (bestC.i !== undefined ? ':' + G.COINS[bestC.i].n : '') });
    }
  }
  function credit(g, n) { st.cash = Math.max(0, st.cash + n); st.tot = Math.max(0, st.tot + n); st.stp += g;
    const nl = nextLocked(); if (nl >= 0) { if (st.stp >= G.need(r, nl, e)) { st.open[nl] = 1; st.stp = 0; unl[nl] = st.t / 60 } }
    else if (!st.fu && st.stp >= G.needFood(r, e)) { st.fu = 1; st.stp = 0; unl.fu = st.t / 60 } }
  const fp = G.foodPrice(r, cf), lim = maxH * 3600; let rounds = 0, liqs = 0;
  while (st.t < lim) {
    shop();
    if (st.fu && st.cash >= fp) { st.t += 20; unl.food = st.t / 60; break }
    const p = best(st), L = p ? Lr(st) : 5.5;
    const pv = p ? val(adj(PL(p.ci, st.cl[p.ci], p.lv, spd()), 'p')) * G.price[p.ci] : 0;
    if (!p || (r === 0 && pv / L < 1 / 5.5 && st.cash < 50)) { credit(1, 1); st.t += 5.5 }   // kediye mama (+1$ net, aşama +1$)
    else {
      const ci = p.ci, o = humanRound(G, ci, st.cl[ci], p.lv, T, spd(), e.stop); rounds++; liqs += o.liq; const dbg = G.DBG ? { t: +(st.t / 60).toFixed(1), ci, cl: st.cl[ci], lv: p.lv, rlv: st.rlv[G.COINS[ci].cat], rl: st.rl[G.COINS[ci].cat] } : null;
      const a = adj({ g: o.gross, l: o.loss }, 'p'); let g = a.g * G.price[ci], n = a.n * G.price[ci]; SRC.p += g;
      if (st.rob) { const k = G.COINS[ci].cat, [d, f, er] = bobbyParams(G, ci, st.rlv[k]), bo = botRound(G, o.K, d, f, er, 2 ** (st.rl[k] - 1), false, G.BTM(st.rlv[k])), b = adj({ g: bo.gross, l: bo.loss }, 'b'); g += b.g * G.price[ci]; n += b.n * G.price[ci]; SRC.b += b.g * G.price[ci]; if (dbg) dbg.bg = +b.g.toFixed(2) }
      if (dbg) { dbg.pg = +a.g.toFixed(2); G.DBG.push(dbg) }
      st.t += L; credit(g, n);
    }
    if (st.spc && st.rb.length) {
      st.rclock += L; const rl = 16 / spd(), rc = robotBest(st).ci;
      while (st.rclock >= rl) { st.rclock -= rl; if (rc < 0) break; for (const R of st.rb) { const stake = G.price[rc] * G.STK.robot; if (st.cash < stake) continue; const K = G.genK(rc, G.VSEQ(rc)[Math.min(G.VSEQ(rc).length, st.cl[rc]) - 1], st.cl[rc]); const bo = botRound(G, K, G.rD(R.a), G.rF(R.a), G.raErr(R.a) / 100, 2 ** (R.v - 1), false, G.RTM(R.a)), b = adj({ g: bo.gross, l: bo.loss }, 'r'); SRC.r += b.g * G.price[rc]; credit(b.g * G.price[rc], b.n * G.price[rc]) } }
    }
  }
  return { unl, total: unl.food, rounds, liqs, buys, SRC, endT: st.t / 60 };
}

/* aralıklar: coin i için (önceki açılış → bu açılış) dk; 'food' = boss → mama alımı */
function gaps(u, r) { const o = {}; let prev = u[0]; for (let i = 1; i <= 5 * r + 4; i++) { if (u[i] === undefined) break; o[i] = u[i] - prev; prev = u[i] } if (u.food !== undefined && u[5 * r + 4] !== undefined) o.food = u.food - u[5 * r + 4]; return o }
const median = a => { a = a.filter(x => x !== undefined && isFinite(x)).sort((x, y) => x - y); if (!a.length) return undefined; const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 };
const f1 = v => v === undefined ? '—' : v.toFixed(1);

function runMany(file, seeds, type, r, tree, maxH, over) {
  const res = [];
  for (let s = 0; s < seeds; s++) { const G = loadGame(file, 1000 + s * 7919 + r * 131); if (over) over(G); res.push(play(G, type, r, tree, maxH)) }
  return res;
}
function report(res, r, G) {
  const gs = res.map(x => gaps(x.unl, r)), keys = Object.keys(gs[0] || {}), med = {};
  for (const k of new Set(gs.flatMap(o => Object.keys(o)))) med[k] = median(gs.map(o => o[k]));
  const tot = median(res.map(x => x.total)), done = res.filter(x => x.total !== undefined).length;
  const src = res.reduce((a, x) => { a.p += x.SRC.p; a.b += x.SRC.b; a.r += x.SRC.r; return a }, { p: 0, b: 0, r: 0 }), ss = src.p + src.b + src.r || 1;
  const all = Object.values(med).filter(isFinite), avg = all.reduce((a, b) => a + b, 0) / (all.length || 1);
  return { done, tot, med, avg, share: { oyuncu: Math.round(100 * src.p / ss), bobby: Math.round(100 * src.b / ss), robot: Math.round(100 * src.r / ss) }, liqs: median(res.map(x => x.liqs)) };
}

if (require.main === module) {
  const a = process.argv.slice(2), file = a[0] || '/home/user/trader_cat/index.html', seeds = +(a[1] || 4);
  if (a[2] === '--kalibre') {
    /* koşu r için UTH[r][1..] ve UFD[r]'yi ortalama oyuncunun coin başına süresi hedefe (dk) yaklaşacak şekilde çarparak ayarlar */
    const r = +a[3], iters = +(a[4] || 6), target = +(a[5] || 8);
    const G0 = loadGame(file, 1); let U = G0.UTH[r].slice(), UF = G0.UFD[r];
    for (let it = 0; it < iters; it++) {
      const res = runMany(file, seeds, 'ortalama', r, REF[r], 8, G => { for (let i = 0; i < 20; i++) G.UTH[r][i] = U[i]; G.UFD[r] = UF });
      const rp = report(res, r, G0), damp = it < 2 ? .9 : .6;
      for (let i = 1; i <= 5 * r + 4; i++) { const m = rp.med[i]; const k = m === undefined ? 1.6 : Math.min(2.5, Math.max(.4, Math.pow(target / Math.max(.3, m), damp))); U[i] = Math.max(.5, +(U[i] * k).toPrecision(3)) }
      { const m = rp.med.food; const k = m === undefined ? 1.6 : Math.min(2.5, Math.max(.4, Math.pow(target / Math.max(.3, m), damp))); UF = Math.max(.5, +(UF * k).toPrecision(3)) }
      console.log(`[kalibre r${r} tur ${it + 1}] bitiren ${rp.done}/${seeds} · toplam ${f1(rp.tot)} dk · ort ${f1(rp.avg)} · ${Object.entries(rp.med).map(([k, v]) => k + ':' + f1(v)).join(' ')} · pay ${JSON.stringify(rp.share)}`);
    }
    console.log('UTH[' + r + ']=' + JSON.stringify(U.map(v => +(+v).toPrecision(3))) + '\nUFD[' + r + ']=' + (+UF).toPrecision(3));
  } else {
    const tag = a[2] || 'v2', runs = (a[3] || '0,1,2,3').split(',').map(Number), types = (a[4] || 'ortalama,iyi').split(',');
    const out = { file, seeds, tag, sonuc: {} }, G0 = loadGame(file, 1);
    for (const ty of types) for (const r of runs) {
      const res = runMany(file, seeds, ty, r, REF[r], 8), rp = report(res, r, G0);
      out.sonuc[ty + '_r' + r] = rp;
      const nm = k => k === 'food' ? 'mama' : G0.COINS[+k].n.slice(0, 6);
      console.log(`[${tag}] ${ty} · koşu ${r + 1} (Kat.1–${r + 1}): bitiren ${rp.done}/${seeds} · toplam ${f1(rp.tot)} dk · coin başına ort ${f1(rp.avg)} dk · gelir payı ${JSON.stringify(rp.share)} · likidasyon ${rp.liqs}`);
      console.log('   ' + Object.entries(rp.med).map(([k, v]) => nm(k) + ' ' + f1(v)).join(' | '));
    }
    fs.writeFileSync(__dirname + `/sonuc-${tag}.json`, JSON.stringify(out, null, 1));
  }
}
module.exports = { loadGame, play, TYPES, REF, humanRound, botRound, gaps, report, runMany };
