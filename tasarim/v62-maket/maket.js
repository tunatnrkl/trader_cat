/* =====================================================================
   v62-maket ortak kütüphane: sahne (oda), monitör, sol/sağ sütun bileşenleri.
   Her ekran sayfası bu dosyayı yükler ve kendi durumunu çağırır.
   ?tel → iPhone 13 yatay (sahne 1948×900, ölçek 844/1948). Koordinatlar EK C.2.
   ===================================================================== */
const TEL = /[?&]tel\b/.test(location.search);
const $ = (s, r) => (r || document).querySelector(s);
const st = (o) => Object.entries(o).map(([k, v]) => k + ':' + (typeof v === 'number' ? v + 'px' : v)).join(';');

/* ---------- yerleşim (EK C.2) ---------- */
const LD = {
  W: 1600, H: 900, px: 4,
  left: { x: 10, w: 238 }, right: { x: 1352, w: 238 },
  mon: { x: 276, y: 18, w: 1048, h: 778, f: 18 },
  cash: { y: 10, h: 124 }, cat: { y: 142, h: 504 }, tabs: 44, chead: 32, row: 72, gap: 8,
  bob: { y: 656 }, shop: { y: 10, h: 636 },
  desk: { x: 254, back: 770, front: 864, bot: 888 },
  scr: { top: 72, bot: 112, axis: 92 },
};
const LP = {
  W: 1948, H: 900, px: 3.4615,
  left: { x: 10, w: 336 }, right: { x: 1602, w: 336 },
  mon: { x: 374, y: 18, w: 1200, h: 778, f: 18 },
  cash: { y: 10, h: 180 }, cat: { y: 198, h: 462 }, tabs: 104, chead: 44, row: 112, gap: 12,
  bob: { y: 668 }, shop: { y: 10, h: 650 },
  desk: { x: 352, back: 770, front: 864, bot: 888 },
  scr: { top: 108, bot: 176, axis: 190 },
};
const L = TEL ? LP : LD;
const PX = L.px;

/* ---------- sahne kurulumu ---------- */
function mkStage() {
  const s = document.createElement('div'); s.id = 'stage'; if (TEL) s.className = 'tel';
  document.body.appendChild(s);
  const fit = () => { const k = Math.min(innerWidth / L.W, innerHeight / L.H); s.style.transform = `scale(${k})`; };
  fit(); addEventListener('resize', fit);
  return s;
}
function add(parent, html) { parent.insertAdjacentHTML('beforeend', html); return parent.lastElementChild; }
/* sprite'ı tek piksel ölçeğiyle yerleştir: x sol kenar, b alt kenar (sahne px) */
function putSpr(parent, cv, x, b, extra) {
  const w = cv.width * PX, h = cv.height * PX;
  cv.className = 'px abs'; cv.style.cssText = st({ left: x, top: b - h, width: w, height: h }) + ';' + (extra || '');
  parent.appendChild(cv); return cv;
}
/* keskin kenarlı zemin gölgesi elipsi rgba(0,0,0,.35) */
function shadow(parent, cx, y, w, h) { add(parent, `<div class="abs" style="${st({ left: cx - w / 2, top: y - h / 2, width: w, height: h, 'border-radius': '50%', background: 'rgba(0,0,0,.35)' })}"></div>`); }

/* ---------- ODA ---------- */
function room(S, o) {
  o = o || {};
  const D = L.desk, W = L.W;
  const lay = add(S, `<div class="abs" id="room" style="inset:0"></div>`);
  /* duvar: --room-1 → --room-2, ince lambri çizgileri */
  add(lay, `<div class="abs" style="inset:0;background:
     repeating-linear-gradient(90deg,rgba(255,255,255,.022) 0 2px,transparent 2px 132px),
     linear-gradient(180deg,var(--room-1) 0%,var(--room-2) 86%)"></div>`);
  /* lamba ışığı (sol üstten sıcak, --lamp) + pencerenin soğuk ışığı (sağ) */
  add(lay, `<div class="abs" style="inset:0;background:
     radial-gradient(ellipse ${TEL ? 900 : 760}px 620px at ${TEL ? 430 : 330}px ${D.back + 30}px,rgba(255,184,107,.18),rgba(255,184,107,0) 70%),
     radial-gradient(ellipse 900px 700px at 0 0,var(--lamp),rgba(255,184,107,0) 70%),
     radial-gradient(ellipse 520px 620px at ${W - 120}px 560px,rgba(127,209,255,.07),rgba(127,209,255,0) 70%)"></div>`);
  /* raf (sol üst duvar; ana ekranda sütunun arkasında kalır, menüde görünür) */
  shelf(lay, TEL ? 40 : 24, 470);
  /* çerçeveli küçük grafik baskısı (duvar süsü) */
  add(lay, `<div class="abs" style="${st({ left: TEL ? 110 : 50, top: 150, width: 170, height: 126, 'border-radius': 6, background: '#0B1238', border: '8px solid #2A3A8F', 'box-shadow': '0 10px 24px rgba(2,5,24,.45),inset 0 0 0 1px rgba(255,255,255,.05)' })}">
     <svg viewBox="0 0 154 110" width="154" height="110"><path d="M8 88 L30 70 L48 78 L70 46 L90 58 L112 30 L146 22" fill="none" stroke="#1FCB8F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 98H146" stroke="#2C3D99" stroke-width="2"/></svg></div>`);
  /* pencere (sağ, kedinin arkasında) */
  windowEl(lay, TEL ? { x: 1612, y: 236, w: 318, h: 548 } : { x: 1360, y: 236, w: 234, h: 548 });
  /* zemin (masanın solu) */
  add(lay, `<div class="abs" style="${st({ left: 0, top: D.front - 18, width: D.x + 6, height: L.H - D.front + 18, background: 'linear-gradient(180deg,#0E1540,var(--floor))' })}"></div>`);
  add(lay, `<div class="abs" style="${st({ left: 0, top: D.front - 24, width: D.x + 6, height: 6, background: '#0B1236' })}"></div>`);
  /* masa: üst yüzey, ön kenar ışığı, ön yüz */
  add(lay, `<div class="abs" style="${st({ left: D.x, top: D.back, width: W - D.x, height: D.front - D.back, background: 'linear-gradient(180deg,#18225F 0%,var(--desk-top) 38%,#223079 100%)', 'border-radius': '10px 0 0 0' })}"></div>`);
  add(lay, `<div class="abs" style="${st({ left: D.x, top: D.back, width: W - D.x, height: 3, background: 'rgba(5,8,28,.55)' })}"></div>`);
  /* masada lamba ışık havuzu */
  add(lay, `<div class="abs" style="${st({ left: D.x, top: D.back, width: TEL ? 760 : 620, height: D.front - D.back, background: 'radial-gradient(ellipse 55% 130% at 14% 20%,rgba(255,200,130,.26),rgba(255,200,130,0) 70%)' })}"></div>`);
  add(lay, `<div class="abs" style="${st({ left: D.x, top: D.front, width: W - D.x, height: 1, background: 'var(--desk-hl)' })}"></div>`);
  add(lay, `<div class="abs" style="${st({ left: D.x, top: D.front + 1, width: W - D.x, height: D.bot - D.front - 1, background: 'var(--desk-front)' })}"></div>`);
  add(lay, `<div class="abs" style="${st({ left: D.x, top: D.bot, width: W - D.x, height: L.H - D.bot, background: '#080D2C' })}"></div>`);
  add(lay, `<div class="abs" style="${st({ left: D.x, top: D.back, width: 6, height: D.bot - D.back, background: '#0F1748', 'border-radius': '6px 0 0 0' })}"></div>`);
  /* vinyet (--room-0): kenarlar koyulaşır, derinlik verir */
  add(lay, `<div class="abs" style="inset:0;background:radial-gradient(ellipse 75% 70% at 50% 42%,rgba(7,11,36,0) 55%,rgba(7,11,36,.6) 100%)"></div>`);
  return lay;
}
function shelf(p, x, y) {
  const w = TEL ? 290 : 210;
  const g = add(p, `<div class="abs" style="${st({ left: x, top: y - 120, width: w, height: 140 })}"></div>`);
  const books = [['#2E4AA8', 20, 96], ['#7B6CFF', 16, 104], ['#FFB627', 18, 88], ['#1FCB8F', 14, 80]];
  let bx = 14;
  books.forEach(([c, bw, bh], i) => { add(g, `<div class="abs" style="${st({ left: bx, top: 120 - bh, width: bw, height: bh, background: `linear-gradient(90deg,rgba(255,255,255,.14),rgba(255,255,255,0) 40%,rgba(0,0,0,.22)),${c}`, 'border-radius': '3px 3px 0 0' })}"><i style="position:absolute;left:3px;right:3px;top:12px;height:3px;background:rgba(10,15,46,.35)"></i></div>`); bx += bw + 3; });
  add(g, `<div class="abs" style="${st({ left: bx + 4, top: 120 - 70, width: 70, height: 70, transform: 'rotate(-12deg)', 'transform-origin': '0 100%', background: 'linear-gradient(90deg,rgba(255,255,255,.12),rgba(0,0,0,.2)),#C08BFF', 'border-radius': 3 })}"></div>`);
  putSpr(g, sprPlant(), w - 76, 120);
  add(g, `<div class="abs" style="${st({ left: 0, top: 120, width: w, height: 12, background: 'linear-gradient(180deg,#3A4BA8,#24318A)', 'border-radius': 3, 'box-shadow': '0 10px 18px rgba(2,5,24,.45)' })}"></div>`);
}
function windowEl(p, r) {
  const f = 12;
  const w = add(p, `<div class="abs" style="${st({ left: r.x, top: r.y, width: r.w, height: r.h, background: 'var(--win-frame)', 'border-radius': 8, 'box-shadow': 'inset 0 1px 0 rgba(255,255,255,.12),0 14px 30px rgba(2,5,24,.45)' })}"></div>`);
  const gw = r.w - 2 * f, gh = r.h - 2 * f - 14;
  const gl = add(w, `<div class="abs" style="${st({ left: f, top: f, width: gw, height: gh, overflow: 'hidden', 'border-radius': 3, background: 'linear-gradient(180deg,var(--sky-1),var(--sky-2))' })}"></div>`);
  /* yıldızlar (deterministik) */
  let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  let stars = ''; for (let i = 0; i < 34; i++) { const z = rnd() < .2 ? 3 : 2; stars += `<i style="position:absolute;left:${(rnd() * gw) | 0}px;top:${(rnd() * gh * .8) | 0}px;width:${z}px;height:${z}px;background:#DDE6FF;opacity:${.35 + rnd() * .5}"></i>`; }
  gl.insertAdjacentHTML('beforeend', stars);
  /* ay (alçak, ana ekranda da görünsün) */
  add(gl, `<div class="abs" style="${st({ left: gw - 92, top: gh - 150, width: 40, height: 40, 'border-radius': '50%', background: 'var(--moon)', 'box-shadow': 'inset -8px -4px 0 rgba(200,196,170,.55)' })}"></div>`);
  /* şehir silüeti + yanan pencereler */
  let city = '', x = -6; s = 11;
  while (x < gw) {
    const bw = 22 + ((rnd() * 34) | 0), bh = 46 + ((rnd() * 110) | 0);
    city += `<div style="position:absolute;left:${x}px;bottom:0;width:${bw}px;height:${bh}px;background:var(--city)">`;
    for (let yy = 8; yy < bh - 10; yy += 12) for (let xx = 5; xx < bw - 6; xx += 9) { const q = rnd(); if (q < .26) city += `<i style="position:absolute;left:${xx}px;top:${yy}px;width:4px;height:6px;background:${q < .16 ? 'var(--city-lit-1)' : 'var(--city-lit-2)'};opacity:${q < .16 ? .6 : .4}"></i>`; }
    city += '</div>'; x += bw + 2;
  }
  add(gl, `<div class="abs" style="left:0;right:0;bottom:0;height:170px">${city}</div>`);
  /* kayıtlar (orta dikme + yatay kayıt) */
  add(w, `<div class="abs" style="${st({ left: r.w / 2 - 5, top: f, width: 10, height: gh, background: 'var(--win-frame)', 'box-shadow': 'inset 1px 0 0 rgba(255,255,255,.1)' })}"></div>`);
  add(w, `<div class="abs" style="${st({ left: f, top: f + gh * .42, width: gw, height: 10, background: 'var(--win-frame)', 'box-shadow': 'inset 0 1px 0 rgba(255,255,255,.1)' })}"></div>`);
  /* cam yansıması (düz, parlama değil) */
  add(gl, `<div class="abs" style="inset:0;background:linear-gradient(120deg,rgba(255,255,255,.05) 0 18%,transparent 18% 100%)"></div>`);
  /* pencere pervazı */
  add(w, `<div class="abs" style="${st({ left: -10, top: r.h - 16, width: r.w + 20, height: 16, background: 'linear-gradient(180deg,#3A4DAA,#24318A)', 'border-radius': 4 })}"></div>`);
}

/* ---------- MONİTÖR ---------- */
function monitor(S, o) {
  const M = L.mon, cx = M.x + M.w / 2;
  /* boyun + taban (masada) */
  add(S, `<div class="abs" style="${st({ left: cx - 60, top: M.y + M.h - 6, width: 120, height: 40, background: 'linear-gradient(90deg,#0F143A,var(--mon-neck) 40%,#1A2150)' })}"></div>`);
  add(S, `<div class="abs" style="${st({ left: cx - 180, top: M.y + M.h + 26, width: 360, height: 16, 'border-radius': 8, background: 'linear-gradient(180deg,#232C6E,#141A40)', 'box-shadow': '0 8px 14px rgba(2,5,24,.55),inset 0 1px 0 rgba(255,255,255,.1)' })}"></div>`);
  const m = add(S, `<div class="abs v-mon" id="mon" style="${st({ left: M.x, top: M.y, width: M.w, height: M.h })}"></div>`);
  add(m, `<div class="abs" style="inset:0;border-radius:26px;background:radial-gradient(ellipse 50% 40% at 0% 100%,rgba(255,184,107,.10),rgba(255,184,107,0) 100%);pointer-events:none"></div>`);
  const sw = M.w - 2 * M.f, sh = M.h - 2 * M.f - 50;
  const scr = add(m, `<div class="v-screen" id="screen" style="${st({ left: M.f, top: M.f, width: sw, height: sh })}"></div>`);
  /* çene: TRADE-OS + güç ışığı */
  add(m, `<div class="abs t-label" style="${st({ left: 0, right: 0, top: M.f + sh + (TEL ? 6 : 16), 'text-align': 'center', 'letter-spacing': '.2em', 'font-size': TEL ? 30 : 12, color: 'var(--tx-3)' })}">TRADE-OS</div>`);
  add(m, `<div class="abs" style="${st({ left: M.w - 60, top: M.f + sh + (TEL ? 20 : 22), width: 6, height: 6, 'border-radius': '50%', background: 'var(--up-500)' })}"></div>`);
  return { m, scr, sw, sh };
}

/* ---------- masa nesneleri + karakterler ---------- */
function deskProps(S, o) {
  o = o || {};
  const D = L.desk, M = L.mon;
  const lampX = TEL ? 384 : 286;
  /* lamba ışık konisi: abajurun altından masaya düşen sıcak ışık (parlama değil, düz yarı saydam katman) */
  add(S, `<div class="abs" style="${st({ left: lampX - 30, top: D.front - 12 - 15 * PX, width: 26 * PX + 60, height: 15 * PX + 6, background: 'linear-gradient(180deg,rgba(255,214,150,.20),rgba(255,214,150,.04))', 'clip-path': `polygon(${30 + 2 * PX}px 0,${30 + 24 * PX}px 0,100% 100%,0 100%)` })}"></div>`);
  putSpr(S, sprLamp(), lampX, D.front - 12);
  if (!o.noPacket) putSpr(S, sprPacket(), lampX + 26 * PX + 14, D.front - 14);
  /* not kâğıdı monitör çenesinde */
  add(S, `<div class="abs" style="${st({ left: M.x + M.w - (TEL ? 150 : 120), top: M.y + M.h - (TEL ? 50 : 52), width: TEL ? 40 : 34, height: TEL ? 40 : 34, background: 'linear-gradient(180deg,#FFE08A,#FFD25C)', transform: 'rotate(-4deg)', 'border-radius': 2, 'box-shadow': '0 3px 6px rgba(2,5,24,.35)' })}"><i style="position:absolute;left:7px;right:9px;top:11px;height:2px;background:#B87300;opacity:.6"></i><i style="position:absolute;left:7px;right:14px;top:18px;height:2px;background:#B87300;opacity:.6"></i></div>`);
  const mugX = M.x + M.w - (TEL ? 300 : 250);
  const mug = putSpr(S, sprMug(), mugX, D.front - 12);
  steam(S, mugX + 2 * PX, D.front - 12 - 12 * PX - 2);
  putSpr(S, sprPens(), mugX + 15 * PX, D.front - 16);
  if (o.plaque) putSpr(S, sprPlaque(), mugX + 29 * PX, D.front - 14);
}
function steam(p, x, b) { add(p, `<svg class="abs" style="${st({ left: x, top: b - 40, width: 30, height: 40 })}" viewBox="0 0 30 40"><path d="M8 38c-5-6 5-10 0-17s4-10 0-17M20 36c-4-5 4-8 0-14s3-8 0-13" fill="none" stroke="rgba(232,236,255,.22)" stroke-width="2.5" stroke-linecap="round"/></svg>`); }

function bobby(S, o) {
  o = o || {};
  const D = L.desk, x0 = TEL ? 10 : 4;
  const cush = sprCushion();
  shadow(S, x0 + 25 * PX, L.H - 10, 48 * PX, 14);
  putSpr(S, cush, x0, L.H - 8);
  const dogX = x0 + 5 * PX;
  putSpr(S, sprDog(o.dog || { tail: 1 }), dogX, L.H - 8 - 7 * PX);
  const bw = sprDogBowl();
  const bwx = TEL ? 290 : 236;
  shadow(S, bwx, L.H - 6, 18 * PX, 10);
  putSpr(S, bw, bwx - 9 * PX, L.H - 4);
}
function cat(S, o) {
  o = o || {};
  const D = L.desk;
  const cx = TEL ? 1770 : 1388; /* canvas sol */
  const bottom = D.front - 6;
  shadow(S, cx + 27 * PX, bottom - 2, 30 * PX, 12);
  const c = putSpr(S, sprCat(o.pose || { tail: 1 }), cx, bottom + 1 * PX);
  const bx = (TEL ? 1640 : 1294);
  if (!o.noBowl) { shadow(S, bx + 12 * PX, bottom - 2, 22 * PX, 10); putSpr(S, sprBowl(o.bowl || '', o.skin), bx, bottom); }
  return { cx, bottom, bx };
}

/* ---------- ikonlar (24 ızgara, 2 px çizgi, currentColor) ---------- */
const IC = {
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  vol: '<path d="M2 12c2.5 0 2.5-6 5-6s2.5 12 5 12 2.5-8 5-8 2.5 2 5 2"/>',
  lev: '<path d="M3 19h18M7 19l10-13M15 6h3v3"/><circle cx="9" cy="16" r="1.6"/>',
  auto: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>',
  time: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9"/>',
  bone: '<path d="M7 9.5 14.5 17M6.2 10.8a2.2 2.2 0 1 1-1.6-3.6 2.2 2.2 0 1 1 3.6-1.6M17.8 13.2a2.2 2.2 0 1 1 1.6 3.6 2.2 2.2 0 1 1-3.6 1.6"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.5M14.5 13h.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  paw: '<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 2.5-4 2.5S8 19 8 17z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>',
  sound: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  shirt: '<path d="M8 4 4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c0 2-2 3-4 3S8 6 8 4z"/>',
  bowl: '<path d="M3 11h18c0 5-4 8-9 8s-9-3-9-8z"/><path d="M8 8c0-1 1-2 2-2M12 7c0-1 1-2 2-2"/>',
  sticker: '<path d="M5 5h14v8l-6 6H5z"/><path d="M19 13h-6v6"/>',
  room: '<path d="M3 20h18M5 20V9l7-5 7 5v11"/><rect x="9" y="12" width="6" height="8"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 2 0 3 0c2 0 4-1 4-4 0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
  dogb: '<path d="M6 8c-2 0-3 2-3 5s1 4 2 4M18 8c2 0 3 2 3 5s-1 4-2 4"/><path d="M6 8c1-2 3-3 6-3s5 1 6 3v6c0 3-3 5-6 5s-6-2-6-5z"/><path d="M10 12h.5M13.5 12h.5M11 15.5h2"/>',
};
const ico = (k, sz, sw) => `<svg viewBox="0 0 24 24" width="${sz || 24}" height="${sz || 24}" fill="none" stroke="currentColor" stroke-width="${sw || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const STAR5 = 'M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.27 6.37L12 17.07l-5.69 3.15 1.27-6.37L2.8 9.45l6.45-.75z';
function starSvg(kind, filled) {
  const c = kind === 's' ? 'var(--star-s)' : 'var(--star-j)';
  const inner = kind === 's' && filled ? '<circle cx="12" cy="12.2" r="2.6" fill="#03192B" opacity=".55"/>' : '';
  return `<svg viewBox="0 0 24 24"><path d="${STAR5}" fill="${filled ? c : 'none'}" stroke="${filled ? c : 'var(--ln-2)'}" stroke-width="${filled ? 1 : 1.6}" stroke-linejoin="round"/>${inner}</svg>`;
}

/* ---------- coin glifleri (EK H.2) ---------- */
const GL = {
  pebble: '<ellipse cx="12" cy="15" rx="7.5" ry="4.5"/><path d="M6.5 11.5c.5-3 3-4.5 5.5-4.5s5 1.5 5.5 4.5"/>',
  ember: '<path d="M12 3c1 3.5 6 5.5 6 11a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 .5 2 1.5 3 3 3.2C12 9 11 6 12 3z"/>',
  nova: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
  titan: '<path d="M12 3l7 3v5.5c0 4.5-3 7.5-7 9.5-4-2-7-5-7-9.5V6z"/><path d="M12 7v10"/>',
  meteor: '<circle cx="15.5" cy="8.5" r="4"/><path d="M12.5 11.5 4 20M9 9.5 3.5 15M14 14l-5 5.5"/>',
  quasar: '<circle cx="12" cy="12" r="3"/><path d="M3 12h4.5M16.5 12H21M12 3v4M12 17v4"/>',
  zenith: '<path d="M4 19l8-14 8 14"/><path d="M8.5 13h7"/>',
  omega: '<path d="M5 19h4.5v-2.2a6.5 6.5 0 1 1 5 0V19H19"/>',
  helios: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  magnetar: '<path d="M12 8.5l1.2 2.3 2.3 1.2-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2z"/><path d="M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13"/>',
  aurora: '<path d="M4 8c3-2 5 2 8 0s5-2 8 0M4 12c3-2 5 2 8 0s5-2 8 0M4 16c3-2 5 2 8 0s5-2 8 0"/>',
  vortex: '<path d="M12 12a2 2 0 1 1 2-2c0 3-2 5-5 5a5 5 0 0 1 0-10c5 0 8 3 8 7a8 8 0 0 1-8 8"/>',
  eclipse: '<circle cx="10" cy="12" r="7"/><circle cx="14" cy="12" r="6"/>',
  blackhole: '<ellipse cx="12" cy="12" rx="9.5" ry="4"/><circle cx="12" cy="12" r="3.6" fill="currentColor"/>',
  bigbang: '<path d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5M5 5l3.5 3.5M15.5 15.5 19 19M5 19l3.5-3.5M15.5 8.5 19 5"/>',
};
/* coin ikonu: radyal geçiş (sol üst açık → ana → kenarda koyu) */
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const t = f < 0 ? 0 : 255, p = Math.abs(f); r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
function coinIcon(col, glyph, big) {
  const sw = glyph === 'magnetar' || glyph === 'meteor' || glyph === 'blackhole' || glyph === 'bigbang' ? 2.5 : 2;
  return `<span class="v-coin" style="background:radial-gradient(circle at 32% 28%,${shade(col, .2)} 0%,${col} 48%,${shade(col, -.25)} 100%)">${`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${GL[glyph]}</svg>`}</span>`;
}
const COINS = {
  pebble: ['Pebble', '#E8B86B'], ember: ['Ember', '#FF7A3D'], nova: ['Nova', '#FFD23F'], titan: ['Titan', '#C98A4B'], meteor: ['Meteor', '#FF4D5E'],
  quasar: ['Quasar', '#2EC5E8'], zenith: ['Zenith', '#4C8DFF'], omega: ['Omega', '#1FCB8F'], helios: ['Helios', '#FFB627'], magnetar: ['Magnetar', '#FF4D5E'],
};

/* ---------- SOL SÜTUN ---------- */
function cashCard(S, o) {
  const x = L.left.x, w = L.left.w, h = L.cash.h;
  const bar = o.barCls || '';
  return add(S, `<section class="abs v-panel" id="cashp" style="${st({ left: x, top: L.cash.y, width: w, height: h, padding: TEL ? '6px 20px' : '10px 14px' })}">
    <div class="t-dxl num" id="cashv" data-fit="${TEL ? 44 : 28}" style="white-space:nowrap;overflow:hidden;${TEL ? 'line-height:60px' : ''}"><span style="color:var(--gold-400)">$</span>${o.cash}</div>
    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:${TEL ? 2 : 6}px"><span class="t-label" style="white-space:nowrap">Sonraki hedef</span>
      ${TEL ? '' : `<b class="num" style="flex:none;color:${o.pctCol || 'var(--up-400)'};font-weight:800;font-size:${TEL ? 30 : 13}px;line-height:16px">%${o.pct}</b>`}</div>
    <div class="t-body c2" data-fit="${TEL ? 30 : 12}" style="font-weight:600;white-space:nowrap;overflow:hidden;${TEL ? 'font-size:32px;line-height:38px' : 'font-size:15px;line-height:20px;margin-top:1px'}">${o.target}</div>
    ${TEL ? `<div style="display:flex;align-items:center;gap:12px;margin-top:2px"><div class="v-bar ${bar}" style="flex:1"><i style="width:${o.pct}%"></i></div><b class="num" style="color:${o.pctCol || 'var(--up-400)'};font-weight:800;font-size:30px;line-height:34px">%${o.pct}</b></div>` : `<div class="v-bar ${bar}" style="margin-top:5px"><i style="width:${o.pct}%"></i></div>`}
  </section>`);
}
/* katalog paneli: sekmeler + başlık + liste */
function catalogPanel(S, o) {
  const x = L.left.x, w = L.left.w, y = L.cat.y, h = L.cat.h, pad = TEL ? 10 : 8;
  const p = add(S, `<section class="abs v-panel" id="left" style="${st({ left: x, top: y, width: w, height: h, padding: pad, overflow: 'hidden' })}"></section>`);
  /* sekmeler */
  const cols = ['var(--cat1)', 'var(--cat2)', 'var(--cat3)', 'var(--cat4)'], on = ['var(--on-cat1)', 'var(--on-cat2)', 'var(--on-cat3)', 'var(--on-cat4)'];
  let tabs = '';
  o.tabs.forEach((t, i) => {
    const act = t === 'on', done = t === 'done', lk = t === 'lock';
    const bg = act ? cols[i] : 'var(--sf-in)';
    tabs += `<div style="flex:1;height:${L.tabs}px;border-radius:${TEL ? 18 : 10}px;background:${bg};display:flex;align-items:center;justify-content:center;gap:${TEL ? 8 : 4}px;position:relative;overflow:hidden;
      color:${act ? on[i] : lk ? 'var(--tx-3)' : 'var(--tx-2)'};font-weight:800;font-size:${TEL ? 40 : 18}px;${act ? 'box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -3px 0 rgba(0,0,0,.18)' : ''}">
      ${lk ? ico('lock', TEL ? 34 : 16) : `<span class="num">${i + 1}</span>`}${done ? `<span style="color:var(--up-500);display:flex">${ico('check', TEL ? 30 : 14, 3)}</span>` : ''}
      ${!act ? `<i style="position:absolute;left:${TEL ? 14 : 8}px;right:${TEL ? 14 : 8}px;bottom:0;height:${TEL ? 5 : 3}px;border-radius:3px 3px 0 0;background:${cols[i]};opacity:${lk ? .45 : 1}"></i>` : ''}
    </div>`;
  });
  add(p, `<div id="tabs" style="display:flex;gap:${TEL ? 8 : 5}px">${tabs}</div>`);
  /* katalog başlığı */
  add(p, `<div id="chead" style="display:flex;align-items:center;justify-content:space-between;height:${L.chead}px;margin:${TEL ? '8px 6px 4px' : '6px 4px 4px'}">
     <span class="t-h2" style="${TEL ? '' : 'font-size:18px'}">${o.title}</span>${o.headR || ''}</div>`);
  /* liste */
  const list = add(p, `<div id="list" style="position:relative;display:flex;flex-direction:column;gap:${L.gap}px;height:${h - pad * 2 - L.tabs - L.chead - (TEL ? 12 : 10)}px;overflow:hidden"></div>`);
  if (o.scrollTop) list.insertAdjacentHTML('beforeend', '');
  (o.rows || []).forEach(r => list.insertAdjacentHTML('beforeend', r.html || coinRow(r)));
  if (o.scroll) list.firstElementChild.style.marginTop = -o.scroll + 'px';
  if (o.fadeTop) add(p, `<div class="abs" style="${st({ left: pad, right: pad, top: pad + L.tabs + L.chead + (TEL ? 12 : 10), height: TEL ? 36 : 22, background: 'linear-gradient(180deg,var(--sf-0),rgba(20,30,92,0))', 'pointer-events': 'none' })}"></div>`);
  if (o.fadeBot) add(p, `<div class="abs" style="${st({ left: pad, right: pad, bottom: pad, height: TEL ? 40 : 26, background: 'linear-gradient(0deg,var(--sf-0),rgba(20,30,92,0))' })}"></div>`);
  if (o.scrollbar) add(p, `<div class="abs" style="${st({ right: 3, top: o.scrollbar[0], width: TEL ? 6 : 3, height: o.scrollbar[1], 'border-radius': 3, background: 'var(--ln-2)' })}"></div>`);
  return p;
}
function pips(n, max, sz) {
  let s = ''; for (let i = 0; i < max; i++) s += `<i style="width:${sz}px;height:${sz}px;border-radius:50%;background:${i < n ? 'var(--up-500)' : 'var(--sf-in)'};${i < n ? '' : 'box-shadow:inset 0 0 0 1px var(--ln)'}"></i>`;
  return `<span style="display:inline-flex;gap:${Math.max(3, sz / 3)}px;align-items:center">${s}</span>`;
}
function coinRow(r) {
  const [name, col] = r.treat ? [r.name, r.col] : COINS[r.id];
  const st0 = r.state || 'open';
  const sel = st0 === 'sel', lock = r.lock, boss = r.boss;
  let bg = 'var(--sf-1)', bd = 'rgba(63,85,190,.45)';
  if (sel) { bg = 'var(--sf-2)'; bd = 'var(--ln-2)'; }
  if (lock) { bg = 'var(--sf-in)'; bd = 'var(--ln)'; }
  if (boss) { bg = 'var(--boss-bg)'; bd = 'var(--boss-ln)'; }
  const H = r.h || L.row;
  const icon = r.treat ? r.icon : coinIcon(col, r.id === 'meteor' ? 'meteor' : r.id, 0);
  const stripe = sel ? `<i style="position:absolute;left:0;top:${TEL ? 14 : 10}px;bottom:${TEL ? 14 : 10}px;width:${TEL ? 6 : 3}px;border-radius:0 3px 3px 0;background:${col}"></i>` : '';
  const stars = r.stars ? `<span class="v-stars">${starSvg('j', r.stars[0])}${starSvg('s', r.stars[1])}</span>` : '';
  const price = `<span class="num" style="color:${lock ? 'var(--tx-2)' : 'var(--gold-400)'};font-weight:700;font-size:${TEL ? 34 : 16}px;line-height:${TEL ? 38 : 20}px;white-space:nowrap">$${r.price}</span>`;
  const bossChip = boss ? `<span class="v-chip" style="background:var(--boss-500);color:var(--on-boss);${TEL ? 'height:40px;font-size:30px' : 'height:20px;font-size:11px;padding:0 6px'}">BOSS</span>` : '';
  const lockI = lock ? `<span style="color:var(--tx-3);display:flex">${ico('lock', TEL ? 32 : 15)}</span>` : '';
  const right2 = r.vol != null ? pips(r.vol, 5, TEL ? 12 : 7) : '';
  const progTel = TEL && r.prog != null;
  const prog = r.prog != null && TEL ? `<div class="v-bar gold" style="height:10px;margin-top:6px"><i style="width:${r.prog}%"></i></div>` : r.prog != null ? `<div style="display:flex;align-items:center;gap:${TEL ? 10 : 6}px;margin-top:${TEL ? 6 : 4}px"><div class="v-bar gold" style="flex:1;height:${TEL ? 12 : 5}px"><i style="width:${r.prog}%"></i></div><b class="num" style="font-size:${TEL ? 30 : 12}px;color:var(--gold-400);font-weight:800">%${r.prog}</b></div>` : '';
  return `<div class="v-row" style="position:relative;flex:none;height:${H}px;border-radius:${TEL ? 18 : 12}px;background:${bg};border:1px solid ${bd};display:flex;align-items:center;gap:${TEL ? 12 : 10}px;padding:0 ${TEL ? 12 : 9}px;${sel ? 'box-shadow:var(--e1)' : ''}">
    ${stripe}${icon}
    <div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
        <span class="t-h2" data-fit="${TEL ? 30 : 15}" style="white-space:nowrap;overflow:hidden;${TEL ? '' : 'font-size:18px;line-height:22px'};color:${lock ? 'var(--tx-2)' : 'var(--tx-1)'}">${name}</span>${TEL && boss ? '' : (bossChip || stars)}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:${TEL ? 2 : 2}px">${price}${TEL && boss ? `<span style="display:flex;align-items:center;gap:8px">${bossChip}${lockI}</span>` : progTel ? `<b class="num" style="font-size:30px;color:var(--gold-400);font-weight:800">%${r.prog}</b>` : (lockI || right2)}${boss && r.stars ? `<span class="v-stars">${starSvg('j', r.stars[0])}${starSvg('s', r.stars[1])}</span>` : ''}</div>
      ${prog}${r.extra || ''}
    </div></div>`;
}

/* ---------- SAĞ SÜTUN: mağaza ---------- */
function shopPanel(S, o) {
  const x = L.right.x, w = L.right.w, pad = TEL ? 12 : 10;
  const p = add(S, `<section class="abs v-panel" id="right" style="${st({ left: x, top: L.shop.y, width: w, height: L.shop.h, padding: pad, overflow: 'hidden' })}">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:${TEL ? '6px 8px 10px' : '4px 6px 8px'}">
      <span class="t-h1" style="${TEL ? '' : 'font-size:22px;line-height:28px'}">Mağaza</span>
      <span class="c3" style="display:flex">${ico('info', TEL ? 40 : 20)}</span></div>
    <div id="shop" style="display:flex;flex-direction:column;gap:${TEL ? 10 : 8}px"></div></section>`);
  const sh = $('#shop', p);
  o.items.forEach(it => {
    if (it.label) { sh.insertAdjacentHTML('beforeend', `<div class="t-label" style="padding:${TEL ? '6px 8px 0' : '4px 6px 0'}">${it.label}</div>`); return; }
    sh.insertAdjacentHTML('beforeend', shopCard(it));
  });
  add(p, `<div class="abs" style="${st({ left: pad, right: pad, bottom: pad, height: TEL ? 60 : 40, background: 'linear-gradient(0deg,var(--sf-0) 20%,rgba(20,30,92,0))', 'border-radius': '0 0 12px 12px' })}"></div>`);
  add(p, `<div class="abs" style="${st({ right: 3, top: TEL ? 110 : 70, width: TEL ? 6 : 3, height: TEL ? 220 : 160, 'border-radius': 3, background: 'var(--ln-2)' })}"></div>`);
  return p;
}
function priceChip(c) {
  if (c.ok) return `<span class="num" style="display:inline-flex;align-items:center;gap:${TEL ? 8 : 4}px;height:${TEL ? 64 : 30}px;padding:0 ${TEL ? 20 : 10}px;border-radius:${TEL ? 16 : 9}px;background:linear-gradient(180deg,var(--gold-400),var(--gold-500));color:var(--on-gold);font-weight:800;font-size:${TEL ? 32 : 15}px;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -2px 0 var(--gold-700)">${ico('up', TEL ? 26 : 13, 3)}$${c.t}</span>`;
  return `<span class="num" style="position:relative;display:inline-flex;align-items:center;height:${TEL ? 64 : 30}px;padding:0 ${TEL ? 20 : 10}px;border-radius:${TEL ? 16 : 9}px;background:var(--sf-in);border:1px dashed var(--ln);color:var(--tx-2);font-weight:800;font-size:${TEL ? 32 : 15}px;overflow:hidden">$${c.t}<i style="position:absolute;left:0;bottom:0;height:3px;width:${c.pct}%;background:var(--gold-500)"></i></span>`;
}
function shopCard(it) {
  const icon = it.iconHtml || `<span style="width:${TEL ? 64 : 34}px;height:${TEL ? 64 : 34}px;border-radius:${TEL ? 16 : 9}px;background:${it.ibg || 'var(--sf-in)'};color:${it.ic || 'var(--info-400)'};display:grid;place-items:center;flex:none">${ico(it.icon, TEL ? 38 : 20)}</span>`;
  const toggle = it.toggle ? `<span style="display:inline-flex;align-items:center;gap:${TEL ? 8 : 4}px;height:${TEL ? 48 : 22}px;padding:0 ${TEL ? 6 : 3}px 0 ${TEL ? 14 : 7}px;border-radius:999px;background:var(--up-500);color:var(--on-up);font-size:${TEL ? 30 : 11}px;font-weight:800;letter-spacing:.06em">AÇIK<i style="width:${TEL ? 36 : 16}px;height:${TEL ? 36 : 16}px;border-radius:50%;background:#F5F7FF"></i></span>` : '';
  return `<div class="v-card" style="padding:${TEL ? '14px 16px' : '9px 10px'};flex:none">
    <div style="display:flex;align-items:center;gap:${TEL ? 14 : 9}px">${icon}
      <div style="flex:1;min-width:0"><div style="display:flex;align-items:center;justify-content:space-between;gap:6px"><span class="t-h2" ${TEL ? '' : 'data-fit="14"'} style="${TEL ? 'font-size:34px;line-height:38px' : 'white-space:nowrap;overflow:hidden;font-size:17px;line-height:22px'}">${it.title}</span>${TEL ? '' : toggle}</div>
      <div class="c2" data-fit="${TEL ? 30 : 12}" style="white-space:nowrap;overflow:hidden;font-weight:500;font-size:${TEL ? 30 : 13}px;line-height:${TEL ? 36 : 18}px">${TEL && it.subT ? it.subT : it.sub}</div></div></div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-top:${TEL ? 12 : 7}px">${TEL && it.toggle ? toggle : it.pips ? pips(it.pips[0], Math.min(it.pips[1], TEL ? 5 : 10), TEL ? 14 : 8) : (it.left || '<span></span>')}${it.chip ? priceChip(it.chip) : ''}</div>
  </div>`;
}

/* ---------- Bobby ve kedi alanı göstergeleri ---------- */
function bobbyHud(S, o) {
  const x = L.left.x, w = L.left.w, y = TEL ? 676 : 664;
  return add(S, `<div class="abs" style="${st({ left: x + (TEL ? 0 : 0), top: y, width: w, height: TEL ? 64 : 34, display: 'flex', 'align-items': 'center', gap: TEL ? 12 : 8, padding: TEL ? '0 16px' : '0 10px', 'border-radius': 999, background: 'rgba(13,21,70,.88)', border: '1px solid var(--ln)', 'box-shadow': 'var(--e1)' })}">
    <b style="font-size:${TEL ? 30 : 13}px;font-weight:700">Bobby</b>${TEL ? '' : `<span class="c3 num" style="font-size:12px;font-weight:700">Sv ${o.lv}</span>`}
    <div class="v-bar" style="flex:1;height:${TEL ? 14 : 6}px"><i style="width:${o.en}%"></i></div>
    <span class="c2 num" style="font-size:${TEL ? 30 : 12}px;font-weight:700">${o.t}</span></div>`);
}

/* ---------- metin sığdırma (sığmazsa küçült, en az data-fit px) ---------- */
function fitText(root) {
  (root || document).querySelectorAll('[data-fit]').forEach(el => {
    const min = +el.dataset.fit; let fs = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth + .5 && fs > min) { fs -= 1; el.style.fontSize = fs + 'px'; el.style.lineHeight = Math.round(fs * 1.15) + 'px'; }
  });
}

/* ---------- grafik (Bölüm 7.3) ---------- */
function chart(host, w, h, o) {
  const ax = L.scr.axis, pl = TEL ? 28 : 18, pt = TEL ? 22 : 14, pb = TEL ? 58 : 30;
  const cw = w - ax - pl, ch = h - pt - pb;
  const Y = p => pt + (o.pmax - p) / (o.pmax - o.pmin) * ch, X = t => pl + t / 15 * cw;
  /* fiyat yolu: deterministik dönüm noktaları + hafif gürültü */
  let s = 3; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const wp = o.path; const pts = [];
  for (let t = 0; t <= o.now + 1e-9; t += .05) {
    let i = 0; while (i < wp.length - 2 && wp[i + 1][0] < t) i++;
    const [t0, p0] = wp[i], [t1, p1] = wp[i + 1]; const u = Math.min(1, Math.max(0, (t - t0) / (t1 - t0))); const e = u * u * (3 - 2 * u);
    const n = t > 0.05 && t < o.now - .1 ? (rnd() - .5) * o.noise : 0;
    pts.push([X(t), Y(p0 + (p1 - p0) * e + n)]);
  }
  const last = pts[pts.length - 1];
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  const lc = o.flat ? 'var(--ch-line)' : o.up ? 'var(--up-400)' : 'var(--dn-400)';
  const fs = TEL ? 30 : 13, chipH = TEL ? 44 : 22, chipF = TEL ? 30 : 12;
  let g = '';
  for (let i = 0; i < 5; i++) { const yy = pt + i * ch / 4; g += `<path d="M${pl} ${yy}H${pl + cw}" stroke="rgba(126,174,255,.08)" stroke-width="1"/>`; }
  for (let i = 0; i <= 5; i++) { const xx = pl + i * cw / 5; g += `<path d="M${xx} ${pt}V${pt + ch}" stroke="rgba(126,174,255,.08)" stroke-width="1"/>`; }
  let lab = '';
  const curY = Y(o.cur);
  for (let i = 0; i < 5; i++) { const yy = pt + i * ch / 4, p = o.pmax - i * (o.pmax - o.pmin) / 4; if (Math.abs(yy - curY) < (TEL ? 46 : 22)) continue; lab += `<div class="abs num" style="right:${TEL ? 14 : 10}px;top:${yy - fs * .6}px;font-size:${fs}px;font-weight:600;color:var(--tx-3)">$${o.fmt(p)}</div>`; }
  for (let i = 0; i <= 5; i++) { const xx = pl + i * cw / 5; lab += `<div class="abs num" style="left:${xx - (i ? (i === 5 ? (TEL ? 56 : 28) : 20) : 0)}px;top:${pt + ch + (TEL ? 10 : 6)}px;font-size:${fs}px;font-weight:600;color:var(--tx-3)">${i * 3}s</div>`; }
  /* yatay seviye çizgileri */
  const line = (p, col, dash, wd, chip, chipBg, chipFg, side) => {
    const yy = Y(p);
    g += `<path d="M${pl} ${yy}H${pl + cw}" stroke="${col}" stroke-width="${wd}" stroke-dasharray="${dash}" ${side === 'buy' ? 'opacity=".8"' : ''}/>`;
    lab += `<div class="abs v-chip num" style="left:${pl + cw - (TEL ? 12 : 8)}px;transform:translateX(-100%);top:${yy - chipH / 2}px;height:${chipH}px;font-size:${chipF}px;background:${chipBg};color:${chipFg}">${chip}</div>`;
  };
  const k = TEL ? 2 : 1;
  if (o.liq) line(o.liq, 'var(--dn-500)', `${4 * k} ${4 * k}`, 1.5 * k, 'LİK. ' + '$' + o.fmt(o.liq), 'var(--dn-500)', 'var(--on-dn)');
  if (o.buy) line(o.buy, 'var(--info-500)', `${6 * k} ${6 * k}`, 1.5 * k, 'ALIŞ $' + o.fmt(o.buy), 'var(--info-500)', 'var(--on-info)', 'buy');
  const starI = (c) => `<svg viewBox="0 0 24 24" width="${TEL ? 26 : 13}" height="${TEL ? 26 : 13}"><path d="${STAR5}" fill="currentColor"/></svg>`;
  if (o.jp) line(o.jp, 'var(--star-j)', `${8 * k} ${6 * k}`, 2 * k, starI() + '+%' + o.jpPct, 'var(--star-j)', 'var(--on-star-j)');
  if (o.sjp) line(o.sjp, 'var(--star-s)', `${8 * k} ${6 * k}`, 2 * k, starI() + '+%' + o.sjpPct, 'var(--star-s)', 'var(--on-star-s)');
  /* alan dolgusu + fiyat çizgisi */
  const area = d + `L${last[0]} ${pt + ch}L${pl} ${pt + ch}Z`;
  const svg = `<svg class="abs" style="left:0;top:0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.flat ? '#E8ECFF' : o.up ? '#4FE3AE' : '#FF8791'}" stop-opacity=".20"/><stop offset="1" stop-color="${o.flat ? '#E8ECFF' : o.up ? '#4FE3AE' : '#FF8791'}" stop-opacity="0"/></linearGradient></defs>
    ${g}${o.flat ? '' : `<path d="${area}" fill="url(#ar)"/>`}
    <path d="${d}" fill="none" stroke="${lc}" stroke-width="${2.5 * k}" stroke-linecap="round" stroke-linejoin="round"/>
    ${o.buy ? `<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="${5 * k}" fill="var(--info-500)" stroke="#0A1240" stroke-width="${2 * k}"/>` : ''}
    <path d="M${last[0]} ${last[1]}H${pl + cw}" stroke="${lc}" stroke-width="1" stroke-dasharray="2 4" opacity=".6"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="${5 * k}" fill="${lc}" stroke="#0A1240" stroke-width="${2 * k}"/>
  </svg>`;
  const nowChip = `<div class="abs v-chip num" style="right:${TEL ? 8 : 6}px;top:${last[1] - (TEL ? 26 : 13)}px;height:${TEL ? 52 : 26}px;font-size:${TEL ? 32 : 15}px;background:${o.flat ? 'var(--ch-line)' : o.up ? 'var(--up-500)' : 'var(--dn-500)'};color:${o.flat ? '#0A1240' : o.up ? 'var(--on-up)' : 'var(--on-dn)'}">$${o.fmt(o.cur)}</div>`;
  host.insertAdjacentHTML('beforeend', svg + lab + nowChip);
  return { X, Y, last };
}

/* ---------- monitör şeritleri (tekrar kullanılır) ---------- */
function monTop(scr, o) {
  scr.insertAdjacentHTML('beforeend', `<div class="abs" style="left:0;right:0;top:0;height:${L.scr.top}px;display:flex;align-items:center;justify-content:space-between;padding:0 ${TEL ? 28 : 20}px;border-bottom:1px solid rgba(126,174,255,.10)">
   <div style="display:flex;align-items:center;gap:${TEL ? 16 : 12}px;min-width:${TEL ? 360 : 260}px"><span class="t-d num">${o.t}</span><span class="v-chip" style="background:var(--sf-in);color:var(--tx-2);border:1px solid var(--ln)">ZAMAN ×1</span></div>
   <div style="text-align:center"><div class="t-h2" style="${TEL ? '' : 'font-size:22px'}">${o.name}</div><div class="t-label" style="color:${o.stCol || 'var(--tx-3)'}">${o.state}</div></div>
   <div style="min-width:${TEL ? 360 : 260}px;text-align:right" class="t-d num"><span style="color:${o.pCol || 'var(--tx-2)'}">${o.p}</span></div></div>`);
}
function monBottom(scr, o) {
  scr.insertAdjacentHTML('beforeend', `<div class="abs" style="left:0;right:0;bottom:0;height:${L.scr.bot}px;display:flex;align-items:center;gap:${TEL ? 28 : 20}px;padding:0 ${TEL ? 24 : 18}px;border-top:1px solid rgba(126,174,255,.10);background:linear-gradient(180deg,rgba(13,21,70,.6),rgba(13,21,70,.9))">
   <div><div class="t-label" style="margin-bottom:6px">Kaldıraç</div><div class="v-seg num">${o.seg}</div></div>
   <div style="flex:1;min-width:0" class="t-body c2">${o.desc}</div>
   <div class="v-btn ${o.btnCls} t-cta num" style="width:${TEL ? 400 : 280}px;flex:none">${o.btn}</div></div>`);
}
/* bildirim bandı: monitör üst şeridinin ALTINDA (H6), ortalı */
function band(scr, sw, o) {
  const w = Math.min(TEL ? 900 : 560, sw - 40);
  scr.insertAdjacentHTML('beforeend', `<div class="abs" style="${st({ left: (sw - w) / 2, top: L.scr.top + (TEL ? 24 : 12), width: w, padding: TEL ? '18px 24px 18px 30px' : '10px 16px 10px 20px', display: 'flex', 'align-items': 'center', gap: TEL ? 20 : 14, background: 'var(--sf-1)', 'border-radius': TEL ? 24 : 14, 'box-shadow': 'var(--e2)', border: '1px solid var(--ln-2)', overflow: 'hidden' })}">
    <i style="position:absolute;left:0;top:0;bottom:0;width:${TEL ? 8 : 4}px;background:${o.col}"></i>${o.icon || ''}
    <div style="min-width:0"><div class="t-h2" style="${TEL ? '' : 'font-size:18px;line-height:24px'}">${o.t}</div><div class="t-body c2" style="${TEL ? '' : 'font-size:15px;line-height:20px'}">${o.s}</div></div></div>`);
}
/* ikram listesi ikonu (EK H.1: yuvarlak zemin, ikram renginin tonu) */
function treatIcon(id, col) {
  const c = sprTreat(id); const k = TEL ? 2.6 : 1.5;
  return `<span class="v-coin" style="background:color-mix(in srgb,${col} 26%,var(--sf-in));box-shadow:inset 0 0 0 ${TEL ? 3 : 1.5}px ${col}"><img src="${c.toDataURL()}" style="width:${c.width * k}px;height:${c.height * k}px;image-rendering:pixelated"></span>`;
}
