/* v63 MAKET katmanı (oyun-kopya.html sonuna eklenir). URL: ?mon=A|B&bg=<oda>&frame=1&sprite=1&bobfix=1&ol=sel|ol
   Uygulamaya taşınacak gerçek mantık: cpS (kısa fiyat), stkZones/stkSnap (çerçeve kuralı), STKR rozetleri, apx3 (ortak hayvan ölçeği). */
(function () {
  const Q = new URLSearchParams(location.search), H = document.documentElement;
  const on = k => Q.has(k) && Q.get(k) !== '0';
  if (Q.get('mon')) H.classList.add('mon' + Q.get('mon'));
  if (on('frame')) H.classList.add('frame30');
  if (on('bobfix')) H.classList.add('bobfix');
  if (Q.get('ol')) V63.OLM = Q.get('ol');

  /* ---- kısa fiyat (≤ 6 karakter, $ dahil): $940 · $2.4K · $24K · $240K · $9.7B · $1.2Sx — hesap BigInt kalır ---- */
  window.cpS = u => {
    const v = Math.abs(Number(u)) / 1e4; if (v < 1000) return '$' + Math.floor(v);
    const T = [[1e33, 'Dc'], [1e30, 'No'], [1e27, 'Oc'], [1e24, 'Sp'], [1e21, 'Sx'], [1e18, 'Qi'], [1e15, 'Qa'], [1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']];
    for (const [t, l] of T) if (v >= t * .99995) { const m = v / t; return '$' + (m < 9.95 ? (Math.floor(m * 10) / 10) : Math.floor(m)) + l }
  };
  if (on('bobfix')) {
    const fix = () => document.querySelectorAll('#right .go[data-cost]').forEach(b => { const s = b.querySelector('span'); if (!s) return; const t = cpS(BigInt(b.dataset.cost)); if (s.textContent !== t) s.textContent = t });
    const fixE = () => { const e = document.querySelector('#ebar'); if (e && e.parentElement) { const n = e.querySelectorAll('i').length, f = e.querySelectorAll('i.f').length; if (n) e.style.setProperty('--ep', Math.round(f / n * 100) + '%') } };
    new MutationObserver(() => { fix(); fixE() }).observe(document.body, { subtree: true, childList: true }); setInterval(() => { fix(); fixE() }, 300);
  }

  /* ---- yuvarlak, yarı yarıya iki renkli rozetler (4.4) ---- */
  const ROZ = { rsb: ['#17171F', '#F2F2F5', '#DDE2EE'], rsl: ['#FFC72C', '#1B2A6B', '#F2F2F5'], rbm: ['#7B1E3A', '#4FA3E6', '#F2F2F5'], rkb: ['#D7263D', '#F2F2F5', '#DDE2EE'] };
  window.rozSVG = id => { const [a, b, e] = ROZ[id]; return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="19" fill="${e}"/><circle cx="20" cy="20" r="19.5" fill="none" stroke="#0A0F2E" stroke-width="1"/><path d="M20 4A16 16 0 0 0 20 36Z" fill="${a}"/><path d="M20 4A16 16 0 0 1 20 36Z" fill="${b}"/><path d="M10.8 9.3A13 13 0 0 1 29.2 9.3" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-linecap="round"/></svg>` };
  try { Object.keys(ROZ).forEach(k => STKR[k] = rozSVG(k)) } catch (e) { }

  /* ---- çerçeve bölgeleri ve en yakın geçerli nokta (U7) ---- */
  window.stkZones = () => {
    const m = $('#mon'), s = $('#mon .swrap'); if (!m || !s) return null; const mr = m.getBoundingClientRect(), sr = s.getBoundingClientRect(), W = mr.width, Hh = mr.height;
    const L = sr.left - mr.left, T = sr.top - mr.top, R = sr.right - mr.left, B = sr.bottom - mr.top, k = W / m.offsetWidth;
    const chinD = Math.min(FR().cap * k, (Hh - B) - 8 * k);
    /* çene, OTO-TUR hapı ve TRADE-OS yazısının çevresinde parçalara bölünür (sticker yazının/düğmenin üstüne binmez) */
    const ex = []; for (const q of ['#autob', '#mon .chin span', '#mon .chin .pled']) { const e = $(q); if (!e) continue; const r = e.getBoundingClientRect(); if (r.width && r.bottom > mr.top + B) ex.push([r.left - mr.left - 6 * k, r.right - mr.left + 6 * k]) }
    ex.sort((a, b) => a[0] - b[0]); const seg = []; let x = 0; for (const [a, b] of ex) { if (a - x > chinD + 4 * k) seg.push([x, a]); x = Math.max(x, b) } if (W - x > chinD + 4 * k) seg.push([x, W]);
    const z = { t: { x0: 0, y0: 0, x1: W, y1: T, d: T - 4 * k }, l: { x0: 0, y0: 0, x1: L, y1: Hh, d: L - 4 * k }, r: { x0: R, y0: 0, x1: W, y1: Hh, d: (W - R) - 4 * k } };
    seg.forEach(([a, b], i) => z['c' + (i || '')] = { x0: a, y0: B, x1: b, y1: Hh, d: chinD });
    return { W, H: Hh, k, scr: { L, T, R, B }, z };  };
  /* px,py: #mon'a göre piksel; dönüş: {x,y (0..1), z, d (px), ok (ekranla kesişmiyor mu)} */
  window.stkSnap = (px, py) => {
    const Z = stkZones(); if (!Z) return null; let best = null;
    for (const [z, b] of Object.entries(Z.z)) { const r = b.d / 2; const x = Math.min(Math.max(px, b.x0 + r + 2 * Z.k), b.x1 - r - 2 * Z.k), y = Math.min(Math.max(py, b.y0 + r + 2 * Z.k), b.y1 - r - 2 * Z.k); const dd = Math.hypot(x - px, y - py) - (z[0] === 'c' ? .5 : 0); if (!best || dd < best.dd) best = { z, x, y, d: b.d, dd } }
    const s = Z.scr, inScr = px > s.L - 1 && px < s.R + 1 && py > s.T - 1 && py < s.B + 1;
    return { x: best.x / Z.W, y: best.y / Z.H, z: best.z[0], d: best.d, ok: !inScr && best.dd < 1, px: best.x, py: best.y };
  };
  const zoneOf = (s) => { const Z = stkZones(); if (!Z) return 'c'; const p = stkSnap(s.x * Z.W, s.y * Z.H); return p.z };
  /* renderStk: bölgeye göre çap (üst/sol/sağ bant − 4 px, çene ≤ 48 px) */
  if (on('frame')) {
    const old = renderStk; renderStk = function () {
      old.apply(this, arguments); const Z = stkZones(); if (!Z) return;
      document.querySelectorAll('#stkl .stk').forEach(el => { const s = S.cos.stk[+el.dataset.si]; if (!s) return; const z = s.z || zoneOf(s); el.style.setProperty('--d', ((Z.z[z] || Z.z.c || Z.z.t).d / Z.k) + 'px'); el.dataset.z = z });
      let band = $('#stkband'); if (!band) { band = document.createElement('div'); band.id = 'stkband'; $('#mon').appendChild(band) }
      band.innerHTML = Object.entries(Z.z).map(([z, b]) => `<i data-z="${z}" style="left:${b.x0 / Z.k}px;top:${b.y0 / Z.k}px;width:${(b.x1 - b.x0) / Z.k}px;height:${(b.y1 - b.y0) / Z.k}px"></i>`).join('');
    };
    /* sürükleme: oyunun pointermove'undan sonra çalışır; ekrandaysa kırmızı uyarı, bırakınca en yakın çerçeve noktasına kayar */
    let hint = null; const showHint = (el, v) => { if (!hint) { hint = document.createElement('div'); hint.id = 'stkhint'; $('#stage').appendChild(hint) } hint.textContent = L('Yalnız çerçeveye yapıştırılır'); hint.style.display = v ? 'block' : 'none'; if (v) { const st = $('#stage'), sr = st.getBoundingClientRect(), k = sr.width / st.offsetWidth, r = el.getBoundingClientRect(); hint.style.left = (r.left - sr.left) / k + 'px'; hint.style.top = (r.bottom - sr.top) / k + 10 + 'px' } };
    window.stkDragDemo = (i, px, py) => { const Z = stkZones(), s = S.cos.stk[i]; s.x = px / Z.W; s.y = py / Z.H; renderStk(); const el = document.querySelector(`#stkl .stk[data-si="${i}"]`), p = stkSnap(px, py); el.classList.add('drag'); el.classList.toggle('warn', !p.ok); el.style.setProperty('--d', (p.ok ? p.d : Z.z.t.d) / Z.k + 'px'); document.querySelectorAll('#stkband i').forEach(b => b.classList.toggle('on', p.ok && b.dataset.z === p.z)); showHint(el, !p.ok); return p };
    window.stkDropDemo = (i) => { const Z = stkZones(), s = S.cos.stk[i], p = stkSnap(s.x * Z.W, s.y * Z.H); s.x = p.x; s.y = p.y; s.z = p.z; showHint(null, 0); renderStk(); return p };
    const se = stkEdit; stkEdit = function (v) { se.apply(this, arguments); const b = $('#stkbar span'); if (b) b.textContent = L('Stickerları monitörün çerçevesine sürükle') };
    try { if (I18N && I18N.en) { I18N.en['Yalnız çerçeveye yapıştırılır'] = 'Frame only'; I18N.en['Stickerları monitörün çerçevesine sürükle'] = 'Drag stickers onto the monitor frame'; I18N.en['Çerçeve dolu'] = 'Frame is full' } } catch (e) { }
  }

  /* çerçeve ölçüleri (sahne px): masaüstü 30/76; telefonda 30 sahne px = 13 css px, sticker görünmez → 48/104 (sapma, raporda) */
  window.FR = () => ($('#stage') && $('#stage').classList.contains('tel')) ? { s: 48, c: 104, cap: 92 } : { s: 30, c: 76, cap: 48 };
  /* ---- çerçeve 30/76: ekran alanı küçülür (grafik, kontroller yeniden ölçülür) ---- */
  if (on('frame')) {
    window.frameFit = () => { const m = $('#mon'); if (!m) return; const F = FR(), w = m.offsetWidth - 2 * F.s, h = m.offsetHeight - F.s - F.c; for (const s of ['#mon .swrap', '#mon .screen', '#cv']) { const e = $(s); if (!e) continue; if (e.style.width !== w + 'px') { e.style.setProperty('width', w + 'px', 'important'); e.style.setProperty('height', h + 'px', 'important') } } };
    frameFit(); setInterval(frameFit, 500); addEventListener('resize', () => setTimeout(frameFit, 80));
  }
  /* ---- kedi ve Bobby: 64×64, ortak ölçek (tam sayı cihaz pikseli) ---- */
  if (on('sprite')) {
    window.apx3 = () => { const st = $('#stage'); const k = (st.getBoundingClientRect().width / st.offsetWidth) || 1, dpr = window.devicePixelRatio || 1, tel = st.classList.contains('tel'); return Math.max(1, Math.round((tel ? 3.45 : 3) * k * dpr)) / (k * dpr) };
    const dev = () => { const st = $('#stage'); const k = (st.getBoundingClientRect().width / st.offsetWidth) || 1; return Math.round(apx3() * k * (window.devicePixelRatio || 1)) };
    catCanvas2 = function (o) { return catCanvas3(o, dev()) }; dogCanvas2 = function (o) { return dogCanvas3(o, dev()) };
    const af = artFit; artFit = function () { af.apply(this, arguments); const a = apx3(); for (const s of ['#catc', '#dogc']) { const c = $(s); if (!c || !c.width) continue; const w = 64 * a + 'px'; if (c.style.width !== w) { c.style.setProperty('width', w, 'important'); c.style.setProperty('height', w, 'important') } } };
    CH.cat.key = 'x'; try { BOB.key = 'x' } catch (e) { }
  }
})();
