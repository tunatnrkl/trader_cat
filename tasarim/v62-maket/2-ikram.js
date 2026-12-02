/* Maket 2: İkram satırı (2a) ve dökme anı (2b). Koşu 1, Katalog 1 bitti: boss Meteor açık, altında "Taze Su" ($2.5M = Quasar fiyatı, K7). */
const DOK = !!window.DOK;
const S = mkStage();
room(S);
const { scr, sw, sh } = monitor(S);
deskProps(S, { plaque: false });
bobby(S, { dog: DOK ? { tail: 0, eye: 'c' } : { tail: 2, tongue: 1 } });
const C = cat(S, { pose: DOK ? { eat: 1, lick: 1, tail: 2 } : { tail: 1 }, bowl: DOK ? 'su' : '' });

/* --- monitör: Meteor HAZIR --- */
const TP = L.scr.top, BT = L.scr.bot;
monTop(scr, { t: '15.0', name: 'Meteor', state: 'Hazır · boss', stCol: 'var(--boss-300)', p: '%0.0' });
scr.insertAdjacentHTML('beforeend', `<div class="abs" id="ch" style="left:0;right:0;top:${TP}px;height:${sh - TP - BT}px"></div>`);
chart($('#ch'), sw, sh - TP - BT, { pmin: 150, pmax: 250, now: .05, noise: 0, flat: true, path: [[0, 200], [1, 200]], cur: 200, fmt: p => p.toFixed(0) + 'K' });
/* "Hazır" kartı (7.3) */
scr.insertAdjacentHTML('beforeend', `<div class="abs" style="${st({ left: sw / 2 - (TEL ? 300 : 170), top: TP + (sh - TP - BT) / 2 + (TEL ? 10 : 30), width: TEL ? 600 : 340, padding: TEL ? '22px 28px' : '14px 18px', background: 'var(--sf-1)', border: '1px solid var(--ln-2)', 'border-radius': TEL ? 24 : 14, 'text-align': 'center', 'box-shadow': 'var(--e2)' })}">
  <div class="t-label" style="color:var(--tx-2)">Hazır · BAŞLA'ya bas</div>
  <div class="t-body c2" style="${TEL ? '' : 'font-size:15px'};margin-top:4px">Boss'ta ani çöküş olabilir.</div></div>`);
band(scr, sw, DOK
  ? { col: '#3FA9F5', t: 'Kedinin susuzluğu geçti!', s: 'Taze Su kabına döküldü.', icon: treatIcon('su', '#3FA9F5') }
  : { col: '#3FA9F5', t: 'İkram hazır: al ve kediye ver.', s: 'Taze Su için $1.47M daha biriktir.', icon: treatIcon('su', '#3FA9F5') });
monBottom(scr, { seg: '<b class="on">1x</b>', desc: `<span style="${TEL ? 'font-size:30px;line-height:36px' : 'font-size:15px'}">Boss'ta kaldıraç yok.<br>Çöküşte sabit fiyattan çıkarsın.</span>`, btnCls: 'pri', btn: 'BAŞLA' });

/* --- sol sütun --- */
cashCard(S, DOK
  ? { cash: '9.4K', target: 'Koşu Özeti', pct: 100, barCls: 'su', pctCol: '#8FD3FF' }
  : { cash: '1.03M', target: 'Taze Su · $2.5M', pct: 41, barCls: 'su', pctCol: '#8FD3FF' });
const SU = '#3FA9F5';
const treatRow = () => {
  const tel = TEL;
  const btn = DOK
    ? `<div style="height:${tel ? 64 : 32}px;border-radius:${tel ? 16 : 9}px;background:rgba(63,169,245,.18);border:1px solid ${SU};display:flex;align-items:center;justify-content:center;gap:8px;color:#BFE6FF;font-weight:800;font-size:${tel ? 30 : 13}px">${ico('check', tel ? 28 : 14, 3)}Kediye verildi</div>`
    : `<div class="num" style="position:relative;overflow:hidden;height:${tel ? 64 : 32}px;border-radius:${tel ? 16 : 9}px;background:var(--sf-in);border:1px dashed var(--ln);display:flex;align-items:center;justify-content:center;color:var(--tx-2);font-weight:800;font-size:${tel ? 30 : 14}px">$1.47M gerek<i style="position:absolute;left:0;bottom:0;height:${tel ? 6 : 3}px;width:41%;background:var(--gold-500)"></i></div>`;
  return `<div style="position:relative;flex:none;border-radius:${tel ? 18 : 12}px;padding:${tel ? '12px 12px' : '9px 9px'};background:linear-gradient(180deg,rgba(63,169,245,.22),rgba(63,169,245,.10)),var(--sf-1);border:1px solid ${SU};box-shadow:var(--e1)">
    <div style="display:flex;align-items:center;gap:${tel ? 12 : 10}px">${treatIcon('su', SU)}
      <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span class="t-h2" style="${tel ? '' : 'font-size:18px;line-height:22px'}">Taze Su</span>
        ${tel ? '' : `<span class="v-chip" style="background:${SU};color:#03192B;height:20px;font-size:11px;padding:0 6px">İKRAM</span>`}</div>
        <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="num" style="color:var(--gold-400);font-weight:700;font-size:${tel ? 34 : 16}px">$2.5M</span>
        <b class="num" style="color:#8FD3FF;font-size:${tel ? 30 : 12}px;font-weight:800">${DOK ? '' : '%41'}</b></div></div></div>
    ${DOK ? '' : `<div class="v-bar gold" style="margin:${tel ? '10px 0 10px' : '7px 0 7px'};height:${tel ? 12 : 6}px"><i style="width:41%"></i></div>`}
    <div style="${DOK ? 'margin-top:' + (tel ? 10 : 7) + 'px' : ''}">${btn}</div>
    ${tel ? '' : `<div class="c2" style="font-size:12px;line-height:16px;font-weight:600;margin-top:6px">${DOK ? 'Kedin mutlu. Sırada Koşu Özeti.' : 'Boss\'u açtın. Sırada kedinin ikramı.'}</div>`}
  </div>`;
};
catalogPanel(S, {
  tabs: ['on', 'lock', 'lock', 'lock'], title: 'Katalog 1',
  headR: `<span class="num" style="display:flex;align-items:center;gap:${TEL ? 8 : 4}px;color:var(--tx-2);font-weight:700;font-size:${TEL ? 30 : 13}px"><span class="v-stars" style="display:inline-flex">${starSvg('j', true)}</span>6/10</span>`,
  rows: TEL ? [
    { id: 'titan', price: '15K', vol: 4, stars: [true, false] },
    { id: 'meteor', price: '200K', boss: true, state: 'sel', stars: [false, false] },
    { html: treatRow() },
  ] : [
    { id: 'ember', price: '100', vol: 5, stars: [true, false] },
    { id: 'nova', price: '1.2K', vol: 5, stars: [true, true] },
    { id: 'titan', price: '15K', vol: 4, stars: [true, false] },
    { id: 'meteor', price: '200K', boss: true, state: 'sel', stars: [false, false] },
    { html: treatRow() },
  ], scroll: TEL ? 166 : 92, fadeTop: true, scrollbar: TEL ? [260, 180] : [150, 260],
});
bobbyHud(S, { lv: 2, en: DOK ? 20 : 78, t: DOK ? 'uyuyor' : '52 sn' });

/* --- sağ sütun --- */
shopPanel(S, { items: [
  { label: 'Coin · Meteor' },
  { icon: 'vol', title: 'Volatilite', sub: 'Grafik sakinleşir · Sv 1/5', subT: 'Sv 1/5', pips: [1, 5], chip: { ok: true, t: '24K' }, ic: 'var(--up-400)' },
  { icon: 'lev', title: 'Kaldıraç', sub: "Boss'ta kaldıraç yok", subT: 'Boss: yok', left: `<span class="c3" style="font-weight:700;font-size:${TEL ? 30 : 12}px">Kapalı</span>`, ic: 'var(--tx-3)' },
  { label: 'Yardımcılar' },
  { icon: 'auto', title: 'Oto-Tur', sub: 'Bekleme 3 sn · Sv 2/5', subT: 'Bekleme 3 sn', pips: [2, 5], chip: { ok: true, t: '96K' }, ic: 'var(--info-400)' },
  { icon: 'time', title: 'Zaman Kapsülü', sub: 'Hız ×1 → ×2', subT: '×1 → ×2', pips: [0, 5], chip: { ok: false, t: '3M', pct: 34 }, ic: 'var(--pati-400)' },
  { icon: 'bone', title: 'Kemik', sub: 'Bobby enerjisi +20 sn', subT: '+20 sn', pips: [1, 5], chip: { ok: true, t: '7.5K' }, ic: '#EFE3C8' },
] });

/* --- 2b: dökme anı (I.8, D+600 civarı): şişe kabın üstünde 30° eğik, su damlaları, kedi içiyor --- */
if (DOK) {
  const b = C.bottom, bx = C.bx;
  /* odak: sahneyi karartmadan arayüzü hafif geri it (tek katman; dokunuş bir sonraki adıma geçer) */
  add(S, `<div class="abs" style="${st({ left: bx - 36, top: TEL ? 690 : 682, width: L.W, height: 400, 'border-radius': 28, 'box-shadow': '0 0 0 4000px rgba(5,8,28,.45)' })}"></div>`);
  const bt = sprWater(); const bw = 12 * PX, bh = 24 * PX;
  /* şişe 120° eğik: ağız aşağı-sağda, kabın üstünde */
  const mx = bx + 9 * PX, my = b - 24 * PX;              /* şişe ağzı */
  const cx = mx - .866 * bh / 2, cy = my - .5 * bh / 2;   /* şişe merkezi */
  bt.className = 'px abs'; bt.style.cssText = st({ left: cx - bw / 2, top: cy - bh / 2, width: bw, height: bh, transform: 'rotate(120deg)', 'transform-origin': '50% 50%' });
  S.appendChild(bt);
  let drops = '';
  const fall = (b - 10 * PX) - my;
  for (let i = 0; i < 9; i++) { const t = i / 8; drops += `<i style="position:absolute;left:${mx + t * 2.5 * PX - PX}px;top:${my + t * fall}px;width:${PX * 2}px;height:${PX * 2}px;background:${i % 3 ? '#4FB8F7' : '#9AD8FF'}"></i>`; }
  [[-4, -1], [5, -1.5], [-6, -3], [7, -3.5]].forEach(([dx, dy]) => { drops += `<i style="position:absolute;left:${mx + dx * PX}px;top:${b - 10 * PX + dy * PX}px;width:${PX}px;height:${PX}px;background:#9AD8FF"></i>`; });
  add(S, `<div class="abs" style="left:0;top:0">${drops}</div>`);
}
fitText(S);
