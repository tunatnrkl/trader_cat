/* =====================================================================
   v63 SPRITE'LAR — kedi ve Bobby 64×64 (aynı ızgara, aynı ekran pikseli)
   index.html'e yapıştırılacak blok. Gerekenler (oyunda zaten var): Grid, render.
   Dışa açılanlar:
     catGrid3(o)  → Grid (renkler hex, kontur pişmiş)   o: by, tail 0..3, eat 0..2, eye 'c', ear 1, lick,
                    _cos (baş/aksesuar id; yoksa S.cos.eq.cat), _kit (forma id; yoksa S.cos.eq.catKit), _ol ('sel'|'ol')
     dogGrid3(o)  → Grid                                 o: by, jump, tail 0..3, head 'eat'|'down', ear 0..2, eye 'c', brow 's', tongue,
                    _cos, _kit, _ol
     catOutfit3(L,o,id,A) / dogOutfit3(L,o,id,A)         kıyafetler katmanlı ızgaraya (A = bağlantı noktaları)
     kitDraw(L,id,A)                                     çubuklu forma (gövde + kısa kol + V yaka)
     catCanvas3(o,sc) / dogCanvas3(o,sc)                 render ile canvas (sc: 1 sprite px = sc canvas px)
   Kontur seçimi: V63.OLM = 'sel' (seçici kontur) | 'ol' (tek renk #0A0F2E). ONAY A'da kullanıcı seçer.
   Renk kuralı (U2): kedi yalnız KEDI_PALET'teki hex'leri kullanır; Bobby yalnız KOPEK_PALET'tekileri.
   ===================================================================== */
const V63 = { OLM: 'sel', OL: '#0A0F2E' };
const KEDI_PALET = ['#B8825A', '#8B5A3C', '#5A3724', '#F3DFBA', '#E8CFA5', '#CDB084', '#8ECBF2', '#4AA3E0', '#1A1420', '#FFFFFF', '#D98F8F', '#FF8A8D', '#EFE3C8', '#3A2214', '#0A0F2E'];
const KOPEK_PALET = ['#FFFAF0', '#F4EFE4', '#CFC7B4', '#4A4A55', '#2A2A32', '#1A1A20', '#2B1D16', '#FFFFFF', '#D9788A', '#C0453F', '#F2C14E', '#0A0F2E'];
/* malzemeler: [açık, orta, koyu]; gölgelendirme ışığı sol üstten (oda lambası) */
const MAT3 = {
  fur: ['#B8825A', '#8B5A3C', '#5A3724'], cream: ['#F3DFBA', '#E8CFA5', '#CDB084'],
  dw: ['#FFFAF0', '#F4EFE4', '#CFC7B4'], dk: ['#4A4A55', '#2A2A32', '#1A1A20']
};
/* sel-out: malzemenin kontur tonu (sahneye bakan alt/sağ kenar her zaman V63.OL) */
const SELC = { fur: '#5A3724', cream: '#CDB084', dw: '#CFC7B4', dk: '#1A1A20' };
/* formalar (4.3): [renk1 açık, renk1 koyu], [renk2 açık, renk2 koyu], şerit, siyah çubuk iç parıltısı */
const KITS = {
  fsb: { a: ['#17171F', '#0B0B10'], b: ['#F2F2F5', '#C9CBD6'], t: '#17171F', hi: '#2A2A36', yk: 'v', n: 'Siyah-Beyaz Çubuklu Forma', en: 'Black & White Striped Kit' },
  fsl: { a: ['#FFC72C', '#D99A12'], b: ['#1B2A6B', '#121C4A'], t: '#1B2A6B', yk: 'bisiklet', n: 'Sarı-Lacivert Çubuklu Forma', en: 'Yellow & Navy Striped Kit' },
  fbm: { a: ['#7B1E3A', '#561228'], b: ['#4FA3E6', '#2F7EC2'], t: '#7B1E3A', yk: 'polo', n: 'Bordo-Mavi Çubuklu Forma', en: 'Claret & Blue Striped Kit' },
  fkb: { a: ['#D7263D', '#A3182B'], b: ['#F2F2F5', '#C9CBD6'], t: '#D7263D', yk: 'patlet', n: 'Kırmızı-Beyaz Çubuklu Forma', en: 'Red & White Striped Kit' }
};

/* ---- katmanlı ızgara: her piksel {p: parça z sırası, m: malzeme ya da '#hex'} ---- */
function LG(w, h) { this.w = w; this.h = h; this.p = Array.from({ length: h }, () => Array(w).fill(-1)); this.m = Array.from({ length: h }, () => Array(w).fill(null)); this.post = []; this.z = 0; this.kit = null; }
LG.prototype = {
  part() { return ++this.z },
  px(x, y, m, z) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this; this.m[y][x] = m; if (z !== undefined) this.p[y][x] = z; return this },
  at(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? null : this.m[y][x] },
  zat(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : this.p[y][x] },
  ell(cx, cy, rx, ry, m, z) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry; if (dx * dx + dy * dy <= 1) this.px(x, y, m, z) } return this },
  rect(x, y, w, h, m, z) { for (let j = 0; j < h; j++)for (let i = 0; i < w; i++)this.px(x + i, y + j, m, z); return this },
  tri(x1, y1, x2, y2, x3, y3, m, z) {
    const mn = Math.floor(Math.min(x1, x2, x3)), mx = Math.ceil(Math.max(x1, x2, x3)), a = Math.floor(Math.min(y1, y2, y3)), b = Math.ceil(Math.max(y1, y2, y3)), d = (y2 - y3) * (x1 - x3) + (x3 - x2) * (y1 - y3);
    for (let y = a; y <= b; y++)for (let x = mn; x <= mx; x++) { const px = x + .5, py = y + .5, l1 = ((y2 - y3) * (px - x3) + (x3 - x2) * (py - y3)) / d, l2 = ((y3 - y1) * (px - x3) + (x1 - x3) * (py - y3)) / d; if (l1 >= 0 && l2 >= 0 && l1 + l2 <= 1) this.px(x, y, m, z) } return this
  },
  /* elle piksellenmiş desen: harf → renk/malzeme eşlemesi */
  pat(rows, x0, y0, map, z) { rows.forEach((r, y) => [...r].forEach((ch, x) => { if (map[ch]) this.px(x0 + x, y0 + y, map[ch], z) })); return this },
  /* yalnız belirli parçanın üstüne boya (desen, benek, çizgi) */
  on(x, y, m, zs) { if (zs.includes(this.zat(x, y))) this.px(x, y, m); return this },
  line(pts, m, z) { pts.forEach(([x, y]) => this.px(x, y, m, z)); return this }
};

/* ---- gölgelendirme + kontur + düzleştirme → oyunun Grid'i ---- */
function flat3(L, mode) {
  mode = mode || V63.OLM; const W = L.w, H = L.h, g = new Grid(W, H), K = L.kit;
  const mat = m => m && m[0] !== '#' ? (MAT3[m] || (K && K[m])) : null;
  for (let y = 0; y < H; y++)for (let x = 0; x < W; x++) {
    const m = L.m[y][x]; if (!m) continue; if (m[0] === '#') { g.a[y][x] = m; continue }
    const t = mat(m); if (!t) continue; const z = L.p[y][x], ins = (i, j) => L.zat(i, j) === z && L.at(i, j);
    /* kenara uzaklık: sol-üst açıklık → açık ton, sağ-alt (2 px) → koyu ton */
    let ul = 0, dr = 0; if (!ins(x - 1, y)) ul++; if (!ins(x, y - 1)) ul++; if (!ins(x - 1, y - 1)) ul++;
    if (!ins(x + 1, y)) dr += 2; if (!ins(x, y + 1)) dr += 2; if (!ins(x + 1, y + 1)) dr++; if (!ins(x + 2, y + 1)) dr++; if (!ins(x + 1, y + 2)) dr++; if (!ins(x, y + 2)) dr++;
    let tone = dr > 1 && dr >= ul ? 2 : ul > 0 ? 0 : 1;
    /* öndeki parçanın alttaki parçaya düşen gölgesi (çene altı, bacak arası) */
    const za = L.zat(x, y - 1), zb = L.zat(x, y - 2); if ((za > z || zb > z) && tone < 2) tone = 2;
    /* yumuşak geçiş: açık tonun hemen altındaki orta tonu dama deseniyle karıştır (yeni renk yok) */
    if (tone === 1 && m === 'fur' && !ins(x, y - 2) && (x + y) % 2 === 0) tone = 0;
    if (tone === 2 && m === 'fur' && dr === 2 && (x + y) % 2 === 1) tone = 1;
    g.a[y][x] = t[tone];
  }
  /* kontur */
  const filled = (i, j) => i >= 0 && j >= 0 && i < W && j < H && L.m[j][i];
  const add = [];
  for (let y = 0; y < H; y++)for (let x = 0; x < W; x++) {
    if (filled(x, y)) continue; const up = filled(x, y - 1), lf = filled(x - 1, y), dn = filled(x, y + 1), rt = filled(x + 1, y);
    if (!(up || lf || dn || rt)) continue;
    let c = V63.OL;
    if (mode === 'sel' && !up && !lf) { /* yalnız üst ve sol kenar komşu malzemenin koyu tonunu alır; alt/sağ (sahneye ve gölgeye bakan) lacivert kalır */
      const n = dn ? L.m[y + 1][x] : L.m[y][x + 1]; const mm = n && n[0] !== '#' ? n : null;
      c = mm && SELC[mm] ? SELC[mm] : mm && K && K[mm] ? K[mm][2] : V63.OL;
    }
    add.push([x, y, c]);
  }
  add.forEach(([x, y, c]) => g.a[y][x] = c);
  L.post.forEach(([x, y, c]) => { if (x >= 0 && y >= 0 && x < W && y < H) g.a[y][x] = c });
  return g
}

/* ---- forma (4.3): A = {zs: gövde parçaları, sl: kol parçaları, top, cx, x0, x1, y1, slv: kol alt sınırı, v: V yaka genişliği} ---- */
function kitDraw(L, id, A) {
  const k = KITS[id]; if (!k) return;
  /* çubuk malzemeleri: [açık kenar, ana, koyu]; siyah çubukta açık kenar = iç parıltı */
  L.kit = { K1: [k.hi || k.a[0], k.a[0], k.a[1]], K2: [k.b[0], k.b[0], k.b[1]] };
  const stripe = x => (((x - A.x0) >> 1) & 1) ? 'K2' : 'K1';
  for (let y = A.top; y <= A.y1; y++)for (let x = A.x0 - 2; x <= A.x1; x++) {
    const z = L.zat(x, y), m = L.at(x, y); if (!m) continue;
    const body = A.zs.includes(z), slv = A.sl.includes(z) && y <= A.slv; /* benek/çizgi gibi gövde desenleri formanın altında kalır */
    if (!body && !slv) continue;
    /* yaka (formaya göre değişir): v = V yaka, bisiklet = yuvarlak bant, polo = iki kanatlı yaka + düğme, patlet = dar V + iki düğme */
    const dv = Math.abs(x + .5 - A.cx), vy = y - A.top, yk = k.yk || 'v';
    if (body && (yk === 'v' || yk === 'patlet')) { const w = yk === 'patlet' ? A.v - 1 : A.v; if (vy < w && dv < w - vy - 1) continue; if (vy < w && dv < w - vy) { L.px(x, y, k.t); continue } if (yk === 'patlet' && dv < 1 && (vy === w + 1 || vy === w + 3)) { L.px(x, y, k.b[0]); continue } }
    if (body && (yk === 'bisiklet' || yk === 'polo')) { if (vy === 0 && dv < A.v + 2 || vy === 1 && dv < A.v) { L.px(x, y, k.t); continue }
      if (yk === 'polo' && vy >= 1 && vy <= 3 && dv >= 1 && dv < 5 && dv > vy - 1) { L.px(x, y, vy === 3 || dv > 3.5 ? k.a[1] : k.t); continue }
      if (yk === 'polo' && dv < 1 && (vy === 2 || vy === 4)) { L.px(x, y, k.b[0]); continue } }
    if (slv && y === A.slv) { L.px(x, y, k.t); continue }          /* kol ağzı şeridi */
    if (body && y === A.y1 && A.hem) { L.px(x, y, k.t); continue } /* etek */
    let s = stripe(x);
    /* gövdenin sağ kenarı (gölge tarafı) 2 px koyu ton; koltuk altından çapraz kıvrım */
    const sagK = body && (A.zs.indexOf(L.zat(x + 2, y)) < 0 || A.zs.indexOf(L.zat(x + 1, y)) < 0) && x > A.cx;
    const capraz = body && y > A.slv && y < A.slv + 6 && (x - A.armx[1] - 1 === y - A.slv);
    /* kıvrım gölgesi: sağ alt yarı ve kol altı (koyu ton, açık renk dokusu bozulmadan) */
    const fold = (body && x > A.cx + 3 && y > (A.top + A.y1) / 2 && ((x * 2 + y) % 7 === 0)) || (body && A.sl.length && y > A.slv && y < A.slv + 3 && Math.abs(x - A.armx[0]) < 2) || (body && A.sl.length && y > A.slv && y < A.slv + 3 && Math.abs(x - A.armx[1]) < 2);
    L.px(x, y, (fold || sagK || capraz) ? (s === 'K1' ? k.a[1] : k.b[1]) : s);
  }
}

/* ===================== KEDİ 64×64 ===================== */
function catGrid3(o) {
  o = o || {}; const L = new LG(64, 64), by = o.by || 0, ex = o.eat ? 4 : 0, ey = (o.eat ? 8 : 0) + (o.eat === 2 ? 1 : 0), tp = [0, 1, 2, 1][o.tail || 0];
  const D = '#5A3724', INK = '#1A1420';
  /* kuyruk (arkada) + halkalar */
  const zT = L.part(), T = [[44, 58.5, 3.6], [49, 59.5, 3.4], [53.5, 58.5, 3.2], [57, 55.5, 3.0], [58.5, 51.5, 2.9], [58.5 + tp * .5, 47.5, 2.8], [57 + tp * .8, 44, 2.7], [54 + tp, 42 - tp * .3, 2.4]];
  T.forEach(([x, y, r]) => L.ell(x, y, r, r * .95, 'fur', zT));
  [[2, 'v'], [4, 'h'], [6, 'h']].forEach(([i, d]) => { const [x, y, r] = T[i]; for (let k = -Math.round(r) + 1; k < Math.round(r); k++)d === 'h' ? L.on(Math.floor(x) + k, Math.floor(y), D, [zT]) : L.on(Math.floor(x), Math.floor(y) + k, D, [zT]) });
  { const [x, y] = T[7]; for (let k = -1; k <= 1; k++) { L.on(Math.floor(x) - 1, Math.floor(y) + k, D, [zT]); L.on(Math.floor(x) - 2, Math.floor(y) + k, D, [zT]) } }
  /* gövde + but */
  const zB = L.part();
  L.ell(29, 46 + by, 17, 14, 'fur', zB).ell(40, 50 + by, 10, 10.5, 'fur', zB).rect(15, 54 + by, 33, 7 - by, 'fur', zB);
  L.ell(45.5, 60, 4.2, 2.2, 'cream', zB);                                   /* arka pati */
  L.ell(28.5, 48 + by, 8, 10, 'cream', zB);                                 /* krem önlük */
  [[22, 39], [26, 38], [31, 38], [35, 39]].forEach(([x, y]) => { L.px(x, y + by, 'cream', zB); L.px(x + 1, y + by - 1, 'cream', zB) }); /* önlük püskülleri */
  /* sırt ve but çizgileri (tabby) */
  [[40, 37, 4], [43, 41, 4], [46, 45, 3], [47, 50, 3]].forEach(([x, y, n]) => { for (let k = 0; k < n; k++)L.on(x + (k >> 1), y + k + by, D, [zB]) });
  /* ön bacaklar */
  const zL = L.part(), zR = L.part(), legY = 48 + by;
  L.rect(19, legY, 6, 59 - legY, 'fur', zL).ell(22, 60, 4.6, 2.6, 'cream', zL).rect(20, 56, 4, 3, 'cream', zL);
  L.rect(32, legY, 6, 59 - legY, 'fur', zR).ell(35, 60, 4.6, 2.6, 'cream', zR).rect(33, 56, 4, 3, 'cream', zR);
  [[20, 22], [33, 35]].forEach(([a, b]) => [a, b].forEach(x => { L.px(x + 1, 60, '#CDB084'); L.px(x + 1, 61, '#CDB084') })); /* pati parmakları: her patide 2 çizgi */
  [[19, 52], [32, 52]].forEach(([x, y]) => { L.on(x, y + by, D, [zL, zR]); L.on(x + 1, y + by, D, [zL, zR]) }); /* bacak çizgisi */
  /* kafa */
  const zH = L.part(), hx = 29 + ex, hy = 24 + by + ey, et = o.ear ? 1 : 0;
  L.tri(hx - 15.5, hy - 2, hx - 12, hy - 19, hx - 3.5, hy - 11, 'fur', zH);
  L.tri(hx + 15.5, hy - 2, hx + 12 + et, hy - 19 + et, hx + 3.5, hy - 11, 'fur', zH);
  L.ell(hx, hy, 15, 12.5, 'fur', zH).ell(hx - 12, hy + 5, 4.6, 4.2, 'fur', zH).ell(hx + 12, hy + 5, 4.6, 4.2, 'fur', zH);
  L.ell(hx, hy + 7, 6.6, 4.4, 'cream', zH).ell(hx - 9, hy + 7, 3.4, 2.4, 'cream', zH).ell(hx + 9, hy + 7, 3.4, 2.4, 'cream', zH);
  /* yanak tutamları (dış alt kenar) */
  L.pat(['#.', '##', '.#'], hx - 18, hy + 5, { '#': 'fur' }, zH).pat(['.#', '##', '#.'], hx + 16, hy + 5, { '#': 'fur' }, zH);
  /* kulak içi + püskül */
  L.tri(hx - 12.5, hy - 6, hx - 11.5, hy - 15.5, hx - 7, hy - 10, '#D98F8F');
  L.tri(hx + 12.5, hy - 6, hx + 11.5 + et, hy - 15.5 + et, hx + 7, hy - 10, '#D98F8F');
  [[-11, -8], [-10, -7], [11, -8], [10, -7]].forEach(([a, b]) => L.px(hx + a, hy + b, '#F3DFBA'));
  /* alında M çizgileri + yanak çizgileri */
  [[-5, -10, 3], [-1, -11, 4], [3, -10, 3]].forEach(([a, b, n]) => { for (let k = 0; k < n; k++)L.px(hx + a + (k === n - 1 ? (a < 0 ? 1 : a > 0 ? -1 : 0) : 0), hy + b + k, D) });
  [[-15, 1], [-14, 2], [-15, 3], [14, 1], [13, 2], [14, 3]].forEach(([a, b]) => L.px(hx + a, hy + b, D));
  /* parıltı (1 px kürk ışığı) */
  L.px(hx - 10, hy - 8, '#E8CFA5');
  /* gözler: iris + bebek + parıltı */
  const eye = (x, y) => {
    if (o.eye === 'c' || o.eat) { L.line([[x, y + 3], [x + 1, y + 4], [x + 2, y + 4], [x + 3, y + 4], [x + 4, y + 4], [x + 5, y + 3]], INK); return }
    L.rect(x + 1, y, 4, 1, INK); L.rect(x, y + 1, 6, 5, '#4AA3E0'); L.px(x, y + 1, INK); L.px(x + 5, y + 1, INK); L.px(x, y + 5, 'fur'); L.px(x + 5, y + 5, 'fur');
    L.rect(x + 1, y + 4, 4, 2, '#8ECBF2'); L.rect(x + 2, y + 2, 2, 3, INK); L.px(x + 2, y + 5, INK); L.px(x + 3, y + 5, '#8ECBF2'); L.px(x + 4, y + 2, '#FFFFFF'); L.px(x + 1, y + 2, '#FFFFFF');
  };
  eye(hx - 11, hy - 4); eye(hx + 6, hy - 4);
  /* burun ve ağız */
  L.rect(hx - 1, hy + 3, 3, 1, '#D98F8F').px(hx, hy + 4, '#D98F8F');
  L.line([[hx, hy + 5], [hx - 1, hy + 6], [hx - 2, hy + 6], [hx - 3, hy + 5], [hx + 1, hy + 6], [hx + 2, hy + 6], [hx + 3, hy + 5]], '#3A2214');
  if (o.lick) L.rect(hx - 1, hy + 7, 3, 2, '#FF8A8D').px(hx, hy + 8, '#FF8A8D');
  /* bıyık: her yanda 3 tel (konturdan sonra çizilir) */
  [[-10, 4, -18, 3], [-10, 6, -19, 6], [-10, 7, -18, 9]].forEach(([a, b, c, d]) => { const n = Math.abs(c - a); for (let k = 0; k <= n; k++) { const xx = hx + a - k, yy = Math.round(hy + b + (d - b) * k / n); L.post.push([xx, yy, '#EFE3C8']); L.post.push([2 * hx - xx, yy, '#EFE3C8']) } });
  const A = { hx, hy, by, zB, zL, zR, zH };
  const kit = o._kit !== undefined ? o._kit : (typeof S !== 'undefined' && S.cos && S.cos.eq && S.cos.eq.catKit) || '';
  if (kit) kitDraw(L, kit, { zs: [zB], sl: [zL, zR], top: hy + 10, cx: 28.5, x0: 12, x1: 50, y1: 55 + by, slv: 52 + by, v: 4, hem: 1, armx: [25, 31] });
  const cos = o._cos !== undefined ? o._cos : (typeof S !== 'undefined' && S.cos && S.cos.eq && S.cos.eq.cat) || '';
  if (cos) catOutfit3(L, o, cos, A);
  return flat3(L, o._ol)
}

/* kedi kıyafetleri (6): eski renkler, yeni ızgara; bağlantı = kafa merkezi (hx, hy) — yemek yerken başla birlikte iner */
function catOutfit3(L, o, id, A) {
  const { hx, hy } = A, z = L.part();
  if (id === 'kfular') {
    for (let x = hx - 12; x <= hx + 12; x++) { const c = Math.round(Math.abs(x - hx) / 6); L.px(x, hy + 11 - (c > 1 ? 1 : 0), '#D24A3C', z); L.px(x, hy + 12 - (c > 1 ? 1 : 0), '#D24A3C', z); L.px(x, hy + 13 - (c > 1 ? 1 : 0), '#A8322C', z) }
    L.pat(['##.', '###', '##.', '.##', '##.', '#..'], hx + 4, hy + 13, { '#': '#D24A3C' }, z).pat(['b', 'b', '.', 'b'], hx + 4, hy + 14, { b: '#A8322C' }, z);
  } else if (id === 'kpapyon') {
    L.pat(['##.....##', '###...###', '####b####', '###bbb###', '####b####', '###...###', '##.....##'], hx - 4, hy + 9, { '#': '#3E7BE0', b: '#24508F' }, z);
  } else if (id === 'kbere') {
    L.pat(['......########.....', '...##############..', '..################.', '.##################', '####################', 'bbbbbbbbbbbbbbbbbbbb'], hx - 10, hy - 18, { '#': '#E0A93B', b: '#B07A22' }, z);
    L.pat(['.##.', '####', '.##.'], hx + 1, hy - 21, { '#': '#F4EEE3' }, z);
  } else if (id === 'kgozluk') {
    const ring = (x0, y0) => L.pat(['.#####.', '#.....#', '#.....#', '#.....#', '#.....#', '.#####.'], x0, y0, { '#': '#1E1A2A' }, z);
    ring(hx - 11, hy - 4); ring(hx + 5, hy - 4); L.rect(hx - 4, hy - 2, 9, 1, '#1E1A2A', z);
  } else if (id === 'kkaptan') {
    L.pat(['....wwwwwwwwwwwwwww....', '..wwwwwwwwwwwwwwwwwww..', '.wwwwwwwwwggwwwwwwwwww.', '.wwwwwwwwggggwwwwwwwww.', '.nnnnnnnnnnnnnnnnnnnnn.', 'nnnnnnnnnnnnnnnnnnnnnnn', '..kkkkkkkkkkkkkkkkkkk..'], hx - 11, hy - 19, { w: '#F4F4F7', g: '#F2C14E', n: '#1F2C5C', k: '#141D40' }, z);
  } else if (id === 'ktac') {
    L.pat(['#.......#.......#', '##.....###.....##', '###...#####...###', '#################', '#b###r#####r###b#', 'ggggggggggggggggg'], hx - 8, hy - 19, { '#': '#F2C14E', r: '#D23C4E', b: '#3E7BE0', g: '#B8861F' }, z);
  }
}

/* ===================== BOBBY 64×64 (Dalmaçyalı, aynı ızgara) ===================== */
function dogGrid3(o) {
  o = o || {}; const L = new LG(64, 64), j = o.jump ? -2 : 0, by = (o.by || 0) + j, t = o.tail || 0;
  const SP = '#2A2A32', SPs = '#4A4A55';
  /* kuyruk */
  const zT = L.part();
  const TT = [[[46, 52, 3], [49.5, 51, 2.7], [52.5, 49.5, 2.4], [55, 48, 2.1]], [[46, 52, 3], [49, 49.5, 2.7], [51, 46.5, 2.4], [52.5, 43.5, 2.1]], [[46, 51.5, 3], [48, 48, 2.7], [49, 44.5, 2.4], [49.5, 41, 2.1]], [[45, 57.5, 2.8], [49, 58.5, 2.5], [53, 59, 2.2], [56.5, 59, 1.9]]][t];
  TT.forEach(([x, y, r]) => L.ell(x, y + j, r, r * .9, 'dw', zT)); { const [x, y] = TT[3]; L.on(Math.floor(x), Math.floor(y + j), SP, [zT]); L.on(Math.floor(x) - 1, Math.floor(y + j), SP, [zT]) }
  /* gövde */
  const zB = L.part();
  L.ell(26, 45 + by, 12.5, 11, 'dw', zB).ell(37, 47 + by, 10, 9.5, 'dw', zB).ell(41, 58.5 + j, 5, 2.2, 'dw', zB);
  /* ön bacaklar */
  const zL = L.part(), zR = L.part();
  L.rect(17, 46 + by, 6, 12 - by + j, 'dw', zL).ell(20, 58.5 + j, 4.4, 2.3, 'dw', zL);
  L.rect(28, 47 + by, 6, 11 - by + j, 'dw', zR).ell(31, 58.5 + j, 4.4, 2.3, 'dw', zR);
  [18, 20, 29, 31].forEach(x => L.px(x + 1, 59 + j, '#CFC7B4'));
  /* benekler: yumuşak kenarlı (çekirdek koyu, kenar dama deseninde ara ton) */
  const spot = (cx, cy, r, zs) => { /* düzensiz benek: üç dairenin birleşimi; ışığa bakan (sol üst) kenar ara tonda, sert kenar yok */
    const C = [[cx, cy, r], [cx + r * .55, cy + r * .35, r * .7], [cx - r * .4, cy + r * .45, r * .6]], inn = (x, y) => C.some(([a, b, q]) => Math.hypot(x + .5 - a, y + .5 - b) <= q);
    for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++)for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) if (inn(x, y)) L.on(x, y, (!inn(x - 1, y) || !inn(x, y - 1)) && r > 1.2 ? SPs : SP, zs) };
  [[33, 39, 2.4], [35, 40.5, 1.6], [41, 43, 2.8], [45, 50, 1.8], [30, 48.5, 1.5], [24, 38, 1.5], [38, 54, 1.6]].forEach(([x, y, r]) => spot(x, y + by, r, [zB]));
  spot(20, 52 + by, 1.3, [zL]); spot(31.5, 54 + by, 1.4, [zR]);
  for (let a = 0; a < 7; a++) { const t = Math.PI * (1.05 + a * .12); L.on(Math.round(38.5 + Math.cos(t) * 6.5), Math.round(50 + by + Math.sin(t) * 6.5), '#CFC7B4', [zB]) } /* but kıvrımı */
  /* tasma: kırmızı bant, toka, künye */
  const zC = L.part(), cy = 33 + by; /* başın arkasında: yemek pozunda kafa tasmanın önüne iner */
  for (let x = 15; x <= 37; x++) { const d = Math.round(Math.abs(x - 26) / 7); L.px(x, cy - d, '#C0453F', zC); L.px(x, cy + 1 - d, '#C0453F', zC); L.px(x, cy + 2 - d, '#C0453F', zC) }
  L.rect(19, cy - 1, 2, 3, '#F2C14E', zC).px(19, cy, '#C0453F');               /* toka */
  L.pat(['.#.', '###', '###', '.#.'], 25, cy + 3, { '#': '#F2C14E' }, zC);          /* künye */
  /* kafa */
  const zH = L.part(), hx = o.head === 'eat' ? 6 : 0, hy = (o.head === 'eat' ? 10 : o.head === 'down' ? 6 : 0) + by;
  L.ell(25 + hx, 21 + hy, 12.5, 11, 'dw', zH).ell(27 + hx, 27.5 + hy, 8, 5, 'dw', zH);
  spot(20 + hx, 12 + hy, 1.6, [zH]); spot(31 + hx, 13 + hy, 1.1, [zH]); spot(20 + hx, 29 + hy, .9, [zH]); spot(17 + hx, 26 + hy, 1, [zH]);
  /* kulaklar (önde, koyu, kıvrımlı) */
  const zE = L.part(), eu = o.ear === 1 ? -4 : o.ear === 2 ? 3 : 0, er = o.ear === 1 ? 6.5 : 8.5;
  L.ell(13.5 + hx, 24 + hy + eu, 4.2, er, 'dk', zE).ell(37.5 + hx, 22.5 + hy + eu, 3.6, er - .5, 'dk', zE);
  L.line([[12 + hx, 17 + hy + eu], [13 + hx, 16 + hy + eu], [14 + hx, 16 + hy + eu]], SPs); L.line([[36 + hx, 15 + hy + eu], [37 + hx, 15 + hy + eu]], SPs); /* kulak kıvrımı */
  /* burun + parıltı, ağız, dil */
  L.rect(25 + hx, 24 + hy, 5, 2, '#1A1A20').rect(26 + hx, 26 + hy, 3, 1, '#1A1A20').px(27 + hx, 27 + hy, '#1A1A20').px(26 + hx, 24 + hy, SPs).px(27 + hx, 24 + hy, '#FFFFFF');
  L.line([[27 + hx, 28 + hy], [26 + hx, 29 + hy], [25 + hx, 29 + hy], [24 + hx, 28 + hy], [28 + hx, 29 + hy], [29 + hx, 29 + hy], [30 + hx, 28 + hy]], SP);
  if (o.tongue) L.rect(26 + hx, 30 + hy, 3, 2, '#D9788A').px(27 + hx, 32 + hy, '#D9788A');
  /* gözler + kaşlar */
  const closed = o.eye === 'c' || o.head === 'eat' || o.head === 'down';
  for (const ex of [20, 30]) { const x = ex + hx, y = 18 + hy; if (closed) L.line([[x, y + 1], [x + 1, y + 2], [x + 2, y + 1]], '#2B1D16'); else { L.rect(x, y, 3, 3, '#2B1D16'); L.px(x, y, '#FFFFFF') } }
  if (o.brow === 's') L.line([[19 + hx, 16 + hy], [20 + hx, 15 + hy], [21 + hx, 15 + hy], [31 + hx, 15 + hy], [32 + hx, 15 + hy], [33 + hx, 16 + hy]], '#CFC7B4');
  else L.line([[20 + hx, 15 + hy], [21 + hx, 15 + hy], [22 + hx, 15 + hy], [30 + hx, 15 + hy], [31 + hx, 15 + hy], [32 + hx, 15 + hy]], '#CFC7B4');
  const A = { hx, hy, by, j, cy, zB, zL, zR, zH, zE };
  const kit = o._kit !== undefined ? o._kit : (typeof S !== 'undefined' && S.cos && S.cos.eq && S.cos.eq.dogKit) || '';
  if (kit) kitDraw(L, kit, { zs: [zB], sl: [zL, zR], top: cy + 2, cx: 26, x0: 12, x1: 47, y1: 54 + by, slv: 50 + by, v: 3, hem: 1, armx: [23, 28] });
  const cos = o._cos !== undefined ? o._cos : (typeof S !== 'undefined' && S.cos && S.cos.eq && S.cos.eq.dog) || '';
  if (cos) dogOutfit3(L, o, cos, A);
  return flat3(L, o._ol)
}

/* Bobby kıyafetleri (6): eski renkler; bağlantı = kafa kayması (hx, hy) ve tasma satırı (cy) */
function dogOutfit3(L, o, id, A) {
  const { hx, hy, cy, by } = A, z = L.part();
  /* boyun eşyaları (fular, madalya, pelerin) kafanın ve kulağın arkasında kalır */
  const neck = ['dfular', 'dmadalya', 'dpelerin'].includes(id), px0 = L.px;
  if (neck) L.px = function (x, y, m, zz) { const q = this.zat(Math.floor(x), Math.floor(y)); if (q === A.zH || q === A.zE) return this; return px0.call(this, x, y, m, zz) };
  try { dogOutfitBody3(L, o, id, A, z) } finally { L.px = px0 }
}
function dogOutfitBody3(L, o, id, A, z) {
  const { hx, hy, cy, by } = A;
  if (id === 'dfular') {
    for (let x = 14; x <= 38; x++) { const d = Math.round(Math.abs(x - 26) / 7); L.px(x, cy - d, '#2FA36B', z); L.px(x, cy + 1 - d, '#2FA36B', z); L.px(x, cy + 2 - d, '#1F7A4E', z) }
    L.pat(['####', '####', '.###', '.##.', '..#.'], 24, cy + 3, { '#': '#2FA36B' }, z).pat(['b..b', '....', '.b..'], 24, cy + 3, { b: '#1F7A4E' }, z);
  } else if (id === 'dgozluk') {
    L.pat(['#######.#######', '#######.#######', '###############', '.#####...#####.', '..###.....###..'], 18 + hx, 16 + hy, { '#': '#15151C' }, z);
    L.px(19 + hx, 17 + hy, '#5A6384').px(20 + hx, 17 + hy, '#5A6384').px(27 + hx, 17 + hy, '#5A6384').px(28 + hx, 17 + hy, '#5A6384');
  } else if (id === 'dparti') {
    for (let k = 0; k < 10; k++) { const y = 10 + hy - k, w = Math.max(0, 9 - k); for (let x = -Math.ceil(w / 2); x <= Math.floor(w / 2); x++)L.px(28 + hx + x, y, (k >> 1) % 2 ? '#F2C14E' : '#E0566A', z) }
    L.pat(['.#.', '###', '.#.'], 27 + hx, -1 + hy, { '#': '#F4F4F7' }, z);
  } else if (id === 'dkovboy') {
    L.pat(['....########....', '...##########...', '...##########...', '...##########...', '...bbbbbbbbbb...', 'kkkkkkkkkkkkkkkk.'], 17 + hx, 4 + hy, { '#': '#8B5A2B', b: '#4A2E14', k: '#6B4320' }, z);
    L.rect(13 + hx, 9 + hy, 4, 1, '#6B4320', z).rect(33 + hx, 9 + hy, 4, 1, '#6B4320', z).px(12 + hx, 8 + hy, '#6B4320', z).px(37 + hx, 8 + hy, '#6B4320', z);
  } else if (id === 'dmadalya') {
    L.pat(['b..b', '.bb.', '####', '#gg#', '#gg#', '####'], 24, cy + 2, { b: '#3E7BE0', '#': '#F2C14E', g: '#B8861F' }, z);
  } else if (id === 'dpelerin') {
    for (let y = 0; y < 17; y++) { const a = Math.round(31 + y * .35), b = Math.round(40 + y * .7); for (let x = a; x <= b; x++)L.px(x, cy + 1 + y, x === b || y === 16 ? '#8E1F2B' : '#C8323F', z) }
  }
}

function catCanvas3(o, sc) { return render(catGrid3(o), sc || 3, { ol: 'rgba(0,0,0,0)', sh: [{ x: 31, y: 63, rx: 22, ry: 1, c: 'rgba(0,0,0,.35)' }] }) }
function dogCanvas3(o, sc) { return render(dogGrid3(o), sc || 3, { ol: 'rgba(0,0,0,0)', sh: [{ x: 30, y: 61, rx: 20, ry: 1, c: 'rgba(0,0,0,.35)' }] }) }

/* ---- palet denetimi (smoke testine taşınacak): kıyafetsiz bütün pozlar ---- */
function paletDenetim3() {
  const hex = g => { const s = new Set(); g.a.forEach(r => r.forEach(c => c && c[0] === '#' && s.add(c.toUpperCase()))); return s };
  const res = { kedi: { poz: 0, renk: new Set(), disari: new Set() }, kopek: { poz: 0, renk: new Set(), disari: new Set() } };
  for (const ol of ['sel', 'ol']) {
    for (const by of [0, 1]) for (const tail of [0, 1, 2, 3]) for (const eat of [0, 1, 2]) for (const eye of ['', 'c']) for (const ear of [0, 1]) for (const lick of [0, 1]) {
      const s = hex(catGrid3({ by, tail, eat, eye, ear, lick, _cos: '', _kit: '', _ol: ol })); res.kedi.poz++; s.forEach(c => { res.kedi.renk.add(c); if (!KEDI_PALET.includes(c)) res.kedi.disari.add(c) })
    }
    for (const by of [0, 1]) for (const jump of [0, 1]) for (const tail of [0, 1, 2, 3]) for (const head of ['', 'eat', 'down']) for (const ear of [0, 1, 2]) for (const eye of ['', 'c']) for (const tongue of [0, 1]) {
      const s = hex(dogGrid3({ by, jump, tail, head, ear, eye, tongue, brow: ear === 2 ? 's' : '', _cos: '', _kit: '', _ol: ol })); res.kopek.poz++; s.forEach(c => { res.kopek.renk.add(c); if (!KOPEK_PALET.includes(c)) res.kopek.disari.add(c) })
    }
  }
  const f = r => ({ poz: r.poz, renkSayisi: r.renk.size, renkler: [...r.renk].sort(), paletDisi: [...r.disari] });
  return { kedi: f(res.kedi), kopek: f(res.kopek), gecti: res.kedi.disari.size === 0 && res.kopek.disari.size === 0 };
}
