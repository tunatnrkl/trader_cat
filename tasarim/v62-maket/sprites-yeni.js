/* =====================================================================
   v62-maket — YENİ piksel sprite'lar (EK H). Oyunun Grid/render çizerini kullanır (sprites-oyun.js).
   Kural: tek piksel ölçeği (masaüstü 4 sahne px / sanat pikseli), dış hat 1 sanat pikseli #0A0F2E, ışık sol üstten.
   8 haneli hex (#RRGGBBAA) saydam cam için kullanılır; render() '#' ile başlayan rengi olduğu gibi boyar.
   ===================================================================== */
const OLN = '#0A0F2E';                     /* v62 dış hat (siyah değil) */
MAT.kl = ['#E8A486', '#C47A5A', '#8E5238']; /* klasik kap: terakota (oyundaki MAT.c) */
MAT.kr = ['#F3DFBA', '#E8CFA5', '#C9AE82']; /* kap kenarı: krem */
MAT.cu = ['#9D90FF', '#7B6CFF', '#3D2FB8']; /* Bobby minderi #7B6CFF → #3D2FB8 */
MAT.bl = ['#3FD3A0', '#1F9A72', '#0E5E46']; /* banker lambası yeşil cam */
MAT.br = ['#FFD98A', '#E8A93A', '#A8701C']; /* pirinç */
MAT.mg = ['#FFFFFF', '#E8ECFF', '#B9C3D6']; /* kupa #E8ECFF */
MAT.pc = ['#6F8CF0', '#4766C2', '#2C4488']; /* kalemlik */
MAT.pk = ['#FFE3B0', '#F2C98A', '#C99A52']; /* mama paketi kâğıdı */
MAT.pt = ['#C9836A', '#A8603F', '#7A4028']; /* saksı */
MAT.lf = ['#4FE3AE', '#1FCB8F', '#0B8A60']; /* yaprak */
MAT.pf = ['#D0AEFF', '#9F66F0', '#6B42D6']; /* prestij kartı (pati) */

const R1 = (g) => render(g, 1, { ol: OLN });

/* ---- kedi ve Bobby: oyunun sprite'ı, dış hat v62 lacivert ---- */
function sprCat(o) { return render(catGrid2(o || {}), 1, { ol: OLN }); }
function sprDog(o) { return render(dogGrid2(o || {}), 1, { ol: OLN }); }

/* ---- kedi kabı 24×10: içerik '' | su | sut | ton | mama ---- */
const BOWLSKIN = {
  kl: ['kl', 'kr'],
  bgece: [['#4F66D1', '#2A3A8F', '#16205A'], ['#7D92F0', '#4F66D1', '#2A3A8F']],
  bnane: [['#4FE3AE', '#1FCB8F', '#0B8A60'], ['#C9FBE6', '#8AF0CB', '#4FE3AE']],
  bmercan: [['#FFB09D', '#FF8A70', '#C2503D'], ['#FFE0D8', '#FFC1B3', '#FF8A70']],
  bmermer: [['#FFFFFF', '#E8ECF2', '#B9C3D6'], ['#FFFFFF', '#FFFFFF', '#E8ECF2']],
  baltin: [['#FFD98A', '#FFB627', '#B87300'], ['#FFF6D6', '#FFE9A8', '#FFC94D']],
};
function bowlGridV(fill, skin) {
  const g = new Grid(24, 11);
  let body = 'kl', rim = 'kr';
  if (skin && skin !== 'kl') { MAT['b_' + skin] = BOWLSKIN[skin][0]; MAT['r_' + skin] = BOWLSKIN[skin][1]; body = 'b_' + skin; rim = 'r_' + skin; }
  g.ell(12, 6.5, 11.5, 4, body); g.rect(1, 3, 22, 5, body); g.ell(12, 8.6, 9, 2, body);
  g.ell(12, 3, 11.5, 2.4, rim);
  const inner = (c) => g.ell(12, 3.1, 9.2, 1.4, c);
  if (!fill) inner('#3A2A28');
  else if (fill === 'su') { inner('#4FB8F7'); g.px(8, 3, '#9AD8FF'); g.px(9, 3, '#9AD8FF'); g.px(15, 2, '#9AD8FF'); }
  else if (fill === 'sut') { inner('#F7FAFF'); g.rect(14, 3, 5, 1, '#E6ECF5'); }
  else if (fill === 'ton') { inner('#F2A07B'); [[6, 3], [9, 2], [12, 3], [15, 3], [17, 2]].forEach(([x, y]) => g.px(x, y, '#D97F5E')); }
  else if (fill === 'mama') { inner('#C8823A'); [[5, 3], [8, 2], [10, 3], [13, 2], [16, 3], [18, 3]].forEach(([x, y]) => g.px(x, y, '#8F5524')); }
  if (skin === 'bmermer') { g.px(5, 6, '#8E9AB3'); g.px(6, 7, '#8E9AB3'); g.px(16, 5, '#8E9AB3'); g.px(17, 6, '#8E9AB3'); }
  /* kenarda iki küçük pati deseni (oyundaki kabın desenini anar) */
  if (!skin || skin === 'kl') { for (const x0 of [5, 16]) { g.px(x0, 6, rim); g.px(x0 + 1, 5, rim); g.px(x0 + 2, 6, rim); g.px(x0 + 1, 7, rim); } }
  return g;
}
function sprBowl(fill, skin) { return R1(bowlGridV(fill, skin)); }

/* ---- Bobby kabı 18×8 (kemikli) ---- */
function sprDogBowl() {
  const g = new Grid(18, 8);
  g.ell(9, 4.5, 8.5, 3, 'cu'); g.rect(1, 2, 16, 4, 'cu'); g.ell(9, 2.2, 8.4, 1.8, '#B5ACFF'); g.ell(9, 2.3, 6.6, 1, '#2A1F7A');
  g.from(['#....#', '######', '#....#'], 4, 0); /* kemik */
  g.a[0][4] = '#EFE3C8'; for (let x = 4; x < 10; x++) g.a[1][x] = '#EFE3C8'; g.a[2][4] = '#CDBF9F'; g.a[0][9] = '#EFE3C8'; g.a[2][9] = '#CDBF9F';
  return R1(g);
}

/* ---- Bobby minderi 56×12 ---- */
function sprCushion() { /* 56×16 kalın yer minderi, üstte iki düğme */
  const g = new Grid(50, 16);
  g.ell(25, 9, 24.5, 6.5, 'cu'); g.rect(2, 6, 46, 7, 'cu'); g.ell(25, 6, 22, 4, 'cu');
  g.rect(1, 11, 48, 3, '#3D2FB8'); g.rect(3, 14, 44, 1, '#2A1F8A');
  g.rect(8, 3, 34, 1, '#B5ACFF');
  for (const x of [16, 33]) { g.px(x, 6, '#3D2FB8'); g.px(x + 1, 6, '#3D2FB8'); g.px(x, 7, '#5A4BE0'); }
  return R1(g);
}
/* 5×7 pati deseni (3 parmak + taban) */
const PAW = ['#.#.#', '#.#.#', '.....', '.###.', '#####', '#####', '.###.'];
function pawAt(g, x0, y0, c) { PAW.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === '#') g.px(x0 + x, y0 + y, c); })); }

/* ---- İKRAMLAR (EK H.1) ---- */
function sprWater() { /* 12×24 cam şişe, mavi kapak, su %70 */
  const g = new Grid(12, 24);
  g.rect(3, 0, 6, 3, '#2D7FD3'); g.rect(3, 2, 6, 1, '#1C5FA8'); g.px(4, 0, '#5FA8F0');
  g.rect(4, 3, 4, 4, '#BFE6FF59'); g.rect(4, 3, 1, 4, '#6FB8E8');
  g.rect(3, 7, 6, 1, '#BFE6FF59'); g.rect(2, 8, 8, 1, '#BFE6FF59');
  g.rect(1, 9, 10, 15, '#BFE6FF59');
  g.rect(1, 9, 1, 15, '#6FB8E8'); g.rect(10, 9, 1, 15, '#6FB8E8'); g.rect(1, 23, 10, 1, '#6FB8E8');
  g.rect(2, 11, 8, 12, '#3FA9F5'); g.rect(2, 11, 8, 2, '#8FD3FF');
  g.rect(8, 13, 2, 10, '#2D8FDB');
  g.rect(2, 9, 1, 13, '#FFFFFF'); /* sol kenarda dikey ışık */
  return R1(g);
}
function sprMilk() { /* 12×22 geniş ağızlı süt şişesi */
  const g = new Grid(12, 22);
  g.rect(2, 0, 8, 3, '#E8ECF2'); g.rect(2, 2, 8, 1, '#B9C3D6'); g.px(3, 0, '#FFFFFF');
  g.rect(3, 3, 6, 3, '#F4F7FB');
  g.rect(2, 6, 8, 1, '#F4F7FB'); g.rect(1, 7, 10, 15, '#FFFFFF');
  g.rect(8, 7, 2, 15, '#E6ECF5'); g.rect(1, 21, 10, 1, '#E6ECF5');
  g.rect(1, 12, 10, 3, '#2EC5E8'); g.px(3, 13, '#FFFFFF'); g.px(6, 13, '#FFFFFF'); g.px(9, 13, '#FFFFFF');
  g.rect(2, 8, 1, 12, '#FFFFFF');
  return R1(g);
}
function sprTuna() { /* 16×12 yassı konserve */
  const g = new Grid(16, 12);
  g.rect(0, 3, 16, 9, '#C9D2E3'); g.rect(0, 11, 16, 1, '#8E9AB3'); g.rect(14, 3, 2, 9, '#8E9AB3');
  g.ell(8, 2.5, 8, 2.2, '#E8ECF2'); g.rect(0, 2, 16, 1, '#E8ECF2'); g.px(12, 1, '#8E9AB3'); g.px(13, 1, '#8E9AB3'); g.px(13, 2, '#8E9AB3');
  g.rect(0, 5, 16, 5, '#2D6CDF');
  g.from(['.##..#', '#####.', '.##..#'], 5, 6); for (let y = 6; y < 9; y++) for (let x = 5; x < 11; x++) if (g.a[y][x] === '#') g.a[y][x] = '#FF8A65';
  g.px(6, 7, '#0A0F2E');
  return R1(g);
}
function sprGold() { /* 20×24 altın çuval */
  const g = new Grid(20, 24);
  g.tri(5, 0, 9, 4, 3, 4, '#FFB627'); g.tri(14, 0, 16, 4, 10, 4, '#FFB627');
  g.rect(6, 4, 8, 2, '#7A4A10'); g.px(13, 6, '#7A4A10'); g.px(14, 7, '#7A4A10');
  g.ell(10, 15, 9.5, 8.5, '#FFB627'); g.rect(1, 12, 18, 10, '#FFB627');
  g.rect(14, 8, 5, 15, '#E89A0C'); g.rect(1, 22, 18, 2, '#B87300'); g.rect(17, 10, 2, 13, '#B87300');
  g.rect(3, 9, 1, 10, '#FFE9A8'); g.px(4, 8, '#FFE9A8');
  g.rect(6, 11, 7, 9, '#1E2A6B'); pawAt(g, 7, 12, '#FFE9A8');
  return R1(g);
}
function sprTreat(id) { return { su: sprWater, sut: sprMilk, ton: sprTuna, mama: sprGold }[id](); }

/* ---- masa nesneleri ---- */
function sprLamp() { /* 26×24 banker lambası: yatay yeşil cam abajur, tek pirinç gövde, dikdörtgen taban, çekme zinciri */
  const g = new Grid(26, 24);
  g.rect(4, 20, 18, 3, 'br'); g.rect(6, 19, 14, 1, 'br');
  g.rect(12, 9, 2, 10, 'br'); g.rect(8, 8, 10, 1, 'br');
  g.ell(13, 5, 12, 4, 'bl'); g.rect(1, 5, 24, 3, 'bl'); g.rect(1, 2, 24, 3, 'bl');
  g.rect(3, 1, 20, 1, 'bl'); g.rect(4, 2, 18, 1, '#6FE8C2');
  g.rect(1, 8, 24, 1, '#FFE3A8');
  g.rect(19, 9, 1, 5, '#E8A93A'); g.px(19, 14, '#FFD98A');
  return R1(g);
}
function sprMug() {
  const g = new Grid(13, 12);
  g.rect(1, 1, 8, 11, 'mg'); g.rect(1, 1, 8, 1, '#5A3724'); g.rect(2, 2, 6, 1, '#7A4A30');
  g.rect(9, 3, 3, 1, 'mg'); g.rect(11, 4, 1, 4, 'mg'); g.rect(9, 8, 3, 1, 'mg');
  g.rect(2, 6, 6, 2, '#4C8DFF');
  return R1(g);
}
function sprSteam() { const g = new Grid(8, 10); [[2, 9], [3, 8], [3, 7], [2, 6], [2, 5], [3, 4], [5, 7], [6, 6], [6, 5], [5, 4], [5, 3], [6, 2]].forEach(([x, y]) => g.px(x, y, '#E8ECFF66')); return render(g, 1, {}); }
function sprPens() {
  const g = new Grid(12, 17);
  g.rect(2, 0, 1, 8, '#FFC94D'); g.px(2, 0, '#3A2A28'); g.rect(3, 1, 1, 7, '#E89A0C');
  g.rect(6, 2, 1, 6, '#FF5A6A'); g.px(6, 1, '#F5F7FF');
  g.rect(8, 0, 2, 7, '#4FE3AE'); g.px(8, 0, '#F5F7FF');
  g.rect(1, 6, 10, 11, 'pc'); g.rect(1, 6, 10, 1, '#8FA6FF');
  return R1(g);
}
function sprPacket() { /* günlük mama paketi 11×15 */
  const g = new Grid(11, 15);
  g.rect(1, 2, 9, 13, 'pk'); g.rect(1, 0, 9, 2, '#E5414F'); for (let x = 1; x < 10; x += 2) g.px(x, 0, null);
  pawAt(g, 3, 5, '#C42A3E');
  return R1(g);
}
function sprPlaque() { /* prestij kart tutucu 14×14: pirinç ayak + mor kart üstünde pati (sayı yok) */
  const g = new Grid(14, 14);
  g.rect(1, 0, 12, 11, 'pf'); g.rect(1, 0, 12, 1, '#E3CFFF');
  pawAt(g, 5, 2, '#F5F0FF');
  g.rect(3, 11, 8, 1, 'br'); g.rect(2, 12, 10, 2, 'br');
  return R1(g);
}
function sprPlant() {
  const g = new Grid(14, 18);
  g.rect(3, 11, 8, 7, 'pt'); g.rect(2, 10, 10, 2, 'pt');
  g.ell(7, 6, 3, 4, 'lf'); g.ell(3, 7, 2.5, 2, 'lf'); g.ell(11, 7, 2.5, 2, 'lf'); g.ell(5, 3, 1.6, 2.5, 'lf'); g.ell(9, 2, 1.6, 2.5, 'lf');
  return R1(g);
}
/* stickerlar için oyunun SVG'leri (STKR) aynen kullanılır */
