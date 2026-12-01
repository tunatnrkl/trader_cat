/* v63 Prestij Merkezi maketleri — ortak kod (K1 Tırmalama Ağacı, K2 Pati Defteri, K3 Mantar Pano, fiş, raf).
   Bağımlılık: agac-veri.js (AGAC), ikonlar-v63.js (ikonCanvas, ikonSil, IKONALL). Sprite'lar için eski-sprite.js + sprites-v63.js.
   Piksel kuralı: 1 sanat pikseli = 3 css px masaüstünde, 2 css px telefonda (deviceScaleFactor 2 ile tam sayı cihaz pikseli). */
const DAL = [
  { ad: 'Tüccar', ana: '#FFB627', koyu: '#B8861F', acik: '#FFD98A' },
  { ad: 'Otomasyon', ana: '#2DD4A7', koyu: '#1F9A72', acik: '#8BE8CF' },
  { ad: 'Kasa', ana: '#4C8DFF', koyu: '#2F63C8', acik: '#A9C6FF' },
  { ad: 'Tecrübe', ana: '#FF8A4C', koyu: '#C45F2A', acik: '#FFC2A0' }];
const PATI_R = '#C08BFF';
/* kilitli siluet: kumaş zemine karşı ≥ 3:1 (kör test tur 1: soluk görünüyordu) */
const LKC = '#7A8AD8', LKI = '#6F7FD0';
/* örnek durum: Prestij 2 ekranı (3. katalog bitti), birikim 180 Pati */
const DURUM = { pati: 180, sel: 'ot7', tree: { ot1: 1, ks1: 3, tc1: 2, ks3: 4, ot2: 5, tc2: 4, tc3: 2, ot3: 2, ks2: 2, tc6: 4, tc4: 3, ks5: 2, ot4: 2, tc5: 2, ot6: 2, tc7: 1, ks6: 2, ks4: 1, tx1: 1, tx2: 1, tx3: 1 } };
const NOD = Object.fromEntries(AGAC.map(n => [n.id, n]));
const derin = n => n.q ? derin(NOD[n.q]) + 1 : 0;
AGAC.forEach(n => { n.dz = n.tx ? 0 : derin(n); n.max = n.c.length });
const lv = id => DURUM.tree[id] | 0;
function durum(n) {
  const l = lv(n.id); if (n.tx) return l ? 'al' : 'lk';
  if (l >= n.max) return 'max'; if (l) return 'al';
  if (!n.q || lv(n.q)) return 'av';
  const p = NOD[n.q]; if (n.dz >= 3 && p.q && !lv(p.q)) return 'q'; return 'lk';
}
/* biçim: kök = düğme, yaprak (derinlik 4) = madalya, diğerleri = yama */
const bicim = n => n.dz === 0 ? 'dugme' : n.dz === 4 ? 'madalya' : 'yama';
/* el yerleşimi: dal merkezine göre (dx, derinlik) — kusursuz simetri yok */
const YER = {
  tc1: [0, 0], tc2: [-62, 1], tc3: [72, 1], tc4: [-122, 2], tc5: [-8, 2], tc6: [112, 2], tc9: [-128, 3], tc7: [-18, 3], tc8: [102, 3], tc12: [-126, 4], tc11: [-24, 4], tc10: [92, 4],
  ot1: [4, 0], ot2: [-68, 1], ot3: [66, 1], ot4: [-118, 2], ot5: [22, 2], ot6: [124, 2], ot9: [-124, 3], ot11: [14, 3], ot7: [118, 3], ot10: [-112, 4], ot8: [62, 4], ot12: [160, 4],
  ks1: [-4, 0], ks2: [-70, 1], ks3: [74, 1], ks4: [-126, 2], ks6: [24, 2], ks5: [128, 2], ks12: [-122, 3], ks7: [22, 3], ks8: [130, 3], ks11: [-118, 4], ks10: [20, 4], ks9: [128, 4]
};
const jit = (id, a) => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0; return ((Math.abs(h) % 1000) / 1000 * 2 - 1) * a };

/* ---------- piksel tuval yardımcıları ---------- */
function tuval(w, h, s) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.width = w * s + 'px'; c.style.height = h * s + 'px'; c.style.imageRendering = 'pixelated'; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x] }
const P = (x, c, i, j, w, h) => { x.fillStyle = c; x.fillRect(i, j, w || 1, h || 1) };
function disk(x, cx, cy, r, fn) { for (let j = Math.floor(cy - r); j <= cy + r; j++)for (let i = Math.floor(cx - r); i <= cx + r; i++) { const d = Math.hypot(i + .5 - cx, j + .5 - cy); if (d <= r) fn(i, j, d) } }
/* desen karosu → css arka planı (pikselli büyütme) */
function doku(w, h, fn, s) { const [c, x] = tuval(w, h, 1); fn(x, w, h); return `url(${c.toDataURL()}) 0 0/${w * s}px ${h * s}px` }
const rnd = (i, j, k) => { let h = (i * 374761393 + j * 668265263 + (k || 0) * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295 };
const KUMAS = s => doku(16, 16, (x, w, h) => { for (let j = 0; j < h; j++)for (let i = 0; i < w; i++) { const t = ((i + j) % 4 < 2) ? '#18225E' : '#1C276A'; P(x, rnd(i, j) < .06 ? '#22307A' : t, i, j) } }, s);
const KAGIT = s => doku(32, 32, (x, w, h) => { for (let j = 0; j < h; j++)for (let i = 0; i < w; i++) { const r = rnd(i, j, 2); P(x, r < .05 ? '#E2CFA6' : r < .09 ? '#FBF1DA' : '#F3E6C8', i, j) } for (let k = 0; k < 6; k++) { const i0 = Math.floor(rnd(k, 1, 3) * 28), j0 = Math.floor(rnd(k, 2, 3) * 32); P(x, '#DCC79C', i0, j0, 3 + (k % 3), 1) } }, s);
const MANTAR = s => doku(24, 24, (x, w, h) => { for (let j = 0; j < h; j++)for (let i = 0; i < w; i++) { const r = rnd(i, j, 5); P(x, r < .10 ? '#8E6435' : r < .18 ? '#D4A56C' : r < .22 ? '#6E4A26' : '#B98A55', i, j) } }, s);
const AHSAP = (s, a, b, c, t) => { t = t || 0; return doku(32, 8, (x, w, h) => { for (let j = 0; j < h; j++)for (let i = 0; i < w; i++) P(x, j === 0 ? (c || '#C98A52') : (rnd(i >> 2, j, 7 + t) < .2 || (i + j * (5 + t % 3)) % (13 + t % 5) === 0) ? (b || '#7A4A26') : (a || '#9A6236'), i, j); P(x, b || '#7A4A26', 6 + (t * 7) % 20, 2 + t % 4, 6, 1); if (t % 2) { P(x, b || '#7A4A26', 3 + t % 9, 5, 2, 2) } }, s) };

/* ---------- düğüm çizimi (K1: kumaş) ---------- */
function dugumK1(n, s) {
  const st = durum(n), D = DAL[n.br], b = bicim(n), lk = st === 'lk' || st === 'q';
  let W, H; if (b === 'dugme') { W = H = 22 } else if (b === 'yama') { W = 24; H = 24 } else { W = 28; H = 36 }
  const [c, x] = tuval(W, H + 4, s);
  const stitch = (pts, col) => pts.forEach(([i, j], k) => { if (k % 3 !== 2) P(x, col, i, j) });
  if (b === 'dugme') {
    const cx = 11, cy = 11, r = 10.6;
    disk(x, cx, cy, r, (i, j, d) => P(x, lk ? (d > r - 1.2 ? LKC : '#26357F') : d > r - 1.2 ? '#1A1420' : d > r - 2.4 ? (i + j < 20 ? D.acik : D.koyu) : st === 'av' ? '#1A2670' : D.ana, i, j));
    if (lk) disk(x, cx, cy, r, (i, j, d) => { if (d > r - 1.2) P(x, LKC, i, j) });
    if (!lk) [[cx - 8, cy - 1], [cx + 7, cy - 1], [cx - 1, cy - 8], [cx - 1, cy + 7]].forEach(([i, j]) => { P(x, '#0A0F2E', i, j, 2, 2) });
    if (st === 'av') disk(x, cx, cy, r - 1.2, (i, j, d) => { if (d > r - 2.4) P(x, '#FFB627', i, j) });
  } else if (b === 'yama') {
    /* hafif yamuk yama: köşeler farklı kesik */
    const cut = [2 + (jit(n.id, 1) > 0 ? 1 : 0), 1, 3, 2];
    const inP = (i, j) => i >= 0 && j >= 0 && i < W && j < H && !(i + j < cut[0]) && !((W - 1 - i) + j < cut[1]) && !(i + (H - 1 - j) < cut[2]) && !((W - 1 - i) + (H - 1 - j) < cut[3]);
    const edge = (i, j) => inP(i, j) && (!inP(i - 1, j) || !inP(i + 1, j) || !inP(i, j - 1) || !inP(i, j + 1));
    for (let j = 0; j < H; j++)for (let i = 0; i < W; i++) {
      if (!inP(i, j)) continue;
      if (lk) { P(x, edge(i, j) ? LKC : '#26357F', i, j); continue }
      if (edge(i, j)) { P(x, st === 'av' ? '#FFB627' : '#1A1420', i, j); continue }
      const fab = st === 'av' ? ((i + j) % 4 < 2 ? '#1A2670' : '#1E2B78') : ((i * 2 + j) % 5 === 0 ? D.koyu : D.ana);
      P(x, fab, i, j);
    }
    if (!lk && st !== 'av') { for (let i = 4; i < W - 4; i++) if (i % 3 !== 2) { P(x, '#F5F7FF', i, 2); P(x, '#F5F7FF', i, H - 3) } }
  } else {
    /* madalya: kurdele + tırtıklı disk */
    const cx = 14, cy = 22, r = 12.6;
    if (!lk) { for (let j = 0; j < 11; j++) for (let i = 0; i < 6; i++) { const e = i === 0 || i === 5; P(x, e ? '#1A1420' : D.koyu, 6 + i - (j >> 2), j); P(x, e ? '#1A1420' : D.ana, 16 + i + (j >> 2), j) } }
    disk(x, cx, cy, r, (i, j, d) => {
      const a = Math.atan2(j + .5 - cy, i + .5 - cx), sc = r - .9 + Math.cos(a * 12) * .7;
      if (d > sc) return; if (lk) { P(x, d > sc - 1 ? LKC : '#26357F', i, j); return }
      P(x, d > sc - 1 ? '#1A1420' : d > sc - 2.2 ? (i + j < cx + cy ? D.acik : D.koyu) : st === 'av' ? '#1A2670' : D.ana, i, j)
    });
    if (st === 'av') disk(x, cx, cy, 10.4, (i, j, d) => { if (d > 9.4) P(x, '#FFB627', i, j) });
  }
  /* ikon */
  const cy0 = b === 'madalya' ? 14 : (H - 16) / 2 | 0, cx0 = (W - 16) / 2 | 0;
  if (st === 'q') { P(x, LKC, cx0 + 5, cy0 + 3, 5, 2); P(x, LKC, cx0 + 9, cy0 + 4, 2, 4); P(x, LKC, cx0 + 7, cy0 + 7, 3, 2); P(x, LKC, cx0 + 7, cy0 + 9, 2, 2); P(x, LKC, cx0 + 7, cy0 + 12, 2, 2) }
  else if (lk) x.drawImage(ikonSilDolu(n.id, LKC), cx0, cy0);
  else x.drawImage(ikonCanvas(n.id, 1), cx0, cy0);
  /* seviye boncukları */
  if (!lk && n.max > 1) { const l = lv(n.id), w = n.max * 3 - 1, x0 = (W - w) / 2 | 0; for (let k = 0; k < n.max; k++) { P(x, '#1A1420', x0 + k * 3 - 0, H + 1, 2, 2); P(x, k < l ? (st === 'max' ? '#FFB627' : '#F5F7FF') : '#5C6CC0', x0 + k * 3, H + 1, 2, 2) } }
  /* maks: köşede düğüm */
  if (st === 'max') { P(x, '#1A1420', W - 6, 0, 5, 5); P(x, '#FFB627', W - 5, 1, 3, 3); P(x, '#B8861F', W - 4, 2, 1, 1) }
  c.dataset.st = st; return c
}

function ikonSilDolu(id, col) { const ic = IKONALL[id], [c, x] = tuval(16, 16, 1); ic.g.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === 'o') P(x, col, i, j) })); return c }
/* ---------- iplik bağlantıları (K1) ---------- */
function iplik(x, a, b, st, D, s) {
  /* a,b: {x,y} css; hafif sarkma; piksel adım = s */
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + Math.min(22, Math.abs(a.x - b.x) * .12 + 6), N = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (s * .8));
  for (let k = 0; k <= N; k++) {
    const t = k / N, X = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x, Y = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y;
    const gx = Math.round(X / s) * s, gy = Math.round(Y / s) * s;
    if (st === 'al') { x.fillStyle = D.koyu; x.fillRect(gx, gy + s, s, s); x.fillStyle = D.ana; x.fillRect(gx, gy, s, s) }
    else if (st === 'av') { x.fillStyle = '#FFB627'; x.fillRect(gx, gy, s, s) }
    else { x.fillStyle = LKI; x.fillRect(gx, gy, s, Math.max(2, s - 1)) }
  }
}

/* ---------- Tecrübe: 6 farklı yara bandı rozeti ---------- */
const TXNOT = { tx4: '4. sarsıntıda açılır', tx5: '5. sarsıntıda açılır', tx6: '6. sarsıntıda açılır' };
function bantCanvas(n, s, i) {
  const al = durum(n) === 'al', [c, x] = tuval(34, 20, s);
  /* her bant farklı biçim: düz, eğik uçlu, dalgalı, yuvarlak, çapraz, yıldız pedli */
  const sh = i % 6, inB = (u, v) => { const ex = sh === 1 ? Math.abs(v - 10) / 3 : sh === 2 ? Math.sin(u / 3) : sh === 3 ? (u < 5 || u > 28 ? Math.abs(v - 10) - 4 : 0) : 0; return u > 1 + ex && u < 32 - ex && v > 3 && v < 17 && !(sh === 4 && ((u < 6 && v < 7) || (u > 27 && v > 13))) };
  for (let v = 0; v < 20; v++)for (let u = 0; u < 34; u++) {
    if (!inB(u, v)) continue; const e = !inB(u - 1, v) || !inB(u + 1, v) || !inB(u, v - 1) || !inB(u, v + 1);
    if (!al) { if (e && (u + v) % 3 !== 2) P(x, '#2B3A8C', u, v); continue }
    P(x, e ? '#1A1420' : (u > 10 && u < 23) ? '#F3DFBA' : ((u + v) % 3 === 0 ? '#C45F2A' : '#FF8A4C'), u, v)
  }
  if (al) { for (let v = 5; v < 16; v += 2) for (let u = 3; u < 10; u += 3) P(x, '#C45F2A', u + (v % 4 ? 1 : 0), v); x.drawImage(ikonCanvas(n.id, 1), 9, 2) }
  else x.drawImage(ikonSil(n.id, 1, '#33449A'), 9, 2);
  return c
}

function txYama(n, s, i) {
  const al = durum(n) === 'al', W = 22, H = 22, [c, x] = tuval(W, H, s), D = DAL[3];
  const cuts = [[3, 1, 1, 3], [1, 3, 3, 1], [4, 4, 1, 1], [2, 2, 2, 2], [1, 1, 4, 4], [3, 3, 3, 3]][i % 6];
  const inP = (u, v) => u >= 0 && v >= 0 && u < W && v < H && !(u + v < cuts[0]) && !((W - 1 - u) + v < cuts[1]) && !(u + (H - 1 - v) < cuts[2]) && !((W - 1 - u) + (H - 1 - v) < cuts[3]);
  for (let v = 0; v < H; v++)for (let u = 0; u < W; u++) { if (!inP(u, v)) continue; const e = !inP(u - 1, v) || !inP(u + 1, v) || !inP(u, v - 1) || !inP(u, v + 1);
    if (!al) { if (e) P(x, LKC, u, v); continue } P(x, e ? '#1A1420' : ((u * 2 + v) % 5 === 0 ? D.koyu : D.ana), u, v) }
  if (al) for (let u = 4; u < W - 4; u++) if (u % 3 !== 2) P(x, '#F5F7FF', u, 2);
  x.drawImage(al ? ikonCanvas(n.id, 1) : ikonSilDolu(n.id, LKC), 3, 4); return c
}
/* ---------- ortak metinler ---------- */
function etiketMetni(n) {
  const l = lv(n.id), nx = Math.min(n.max, l + 1);
  const ozel = { ot7: `Robot doğruluğu: seviye ${l} → ${nx}`, tc8: 'Kaldıraç sınırı 8x → 16x', tc1: `Hazır kaldıraç: ${Math.pow(2, l)}x → ${Math.pow(2, nx)}x` };
  return { ad: n.n, acik: n.d.split('. ')[0].replace(/\.$/, '') + '.', cumle: ozel[n.id] || `Seviye ${l} → ${nx}`, fiyat: n.c[Math.min(l, n.max - 1)] };
}
function el(tag, css, html) { const e = document.createElement(tag); if (css) e.style.cssText = css; if (html !== undefined) e.innerHTML = html; return e }
const ICANVAS = (id, s) => { const c = ikonCanvas(id, 1); c.style.width = c.style.height = 16 * s + 'px'; c.style.imageRendering = 'pixelated'; return c };
