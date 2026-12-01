/* Prestij Merkezi ortak çerçevesi (maket 4 ve 5): sahne üstünde tam ekran panel, başlık, sekmeler, Pati bakiyesi. */
const PAWF = (sz, c) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="${c || 'currentColor'}" aria-hidden="true"><circle cx="6.5" cy="9" r="2.2"/><circle cx="12" cy="6" r="2.2"/><circle cx="17.5" cy="9" r="2.2"/><path d="M7 17.2c0-3.3 2.4-5.7 5-5.7s5 2.4 5 5.7c0 2.2-2.3 2.8-5 2.8s-5-.6-5-2.8z"/></svg>`;
function pcFrame(S, o) {
  /* arka plan: oda sahnesi + koyu örtü */
  room(S); monitor(S); deskProps(S, { plaque: true }); bobby(S, {}); cat(S, { pose: { tail: 1 }, bowl: o.bowl || 'sut' });
  add(S, `<div class="v-scrim"></div>`);
  const m = TEL ? 16 : 16;
  const P = add(S, `<section class="abs" id="pc" style="${st({ left: m, top: m, width: L.W - 2 * m, height: L.H - 2 * m, 'border-radius': TEL ? 36 : 24, background: 'linear-gradient(180deg,#1A2670 0%,var(--sf-0) 140px)', border: '1px solid var(--ln-2)', 'box-shadow': 'var(--e3)', overflow: 'hidden' })}"></section>`);
  const HH = TEL ? 104 : 84;
  const tabs = ['Pati Ağacı', 'Pati Dükkanı'].map((t, i) => {
    const on = (o.tab === i);
    return `<div style="height:${TEL ? 80 : 44}px;padding:0 ${TEL ? 32 : 22}px;display:flex;align-items:center;gap:${TEL ? 12 : 8}px;border-radius:${TEL ? 18 : 10}px;font-weight:700;font-size:${TEL ? 34 : 16}px;position:relative;${on ? 'background:var(--sf-2);color:var(--tx-1);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)' : 'color:var(--tx-2)'}">
      ${ico(i ? 'shirt' : 'paw', TEL ? 34 : 18)}${t}${on ? `<i style="position:absolute;left:${TEL ? 24 : 16}px;right:${TEL ? 24 : 16}px;bottom:0;height:${TEL ? 4 : 2}px;border-radius:2px;background:var(--gold-500)"></i>` : ''}</div>`;
  }).join('');
  add(P, `<header class="abs" style="${st({ left: 0, right: 0, top: 0, height: HH, display: 'flex', 'align-items': 'center', gap: TEL ? 32 : 24, padding: TEL ? '0 36px' : '0 24px', 'border-bottom': '1px solid var(--ln)' })}">
    <div style="min-width:${TEL ? 0 : 340}px">${TEL ? '' : `<div class="t-label" style="color:var(--pati-400)">${o.kicker}</div>`}<div class="t-h1">Prestij Merkezi</div></div>
    <div style="display:flex;gap:${TEL ? 8 : 4}px;padding:${TEL ? 8 : 4}px;background:var(--sf-in);border-radius:${TEL ? 24 : 14}px;${TEL ? '' : 'margin:0 auto'}">${tabs}</div>
    <div style="${TEL ? 'margin-left:auto;' : ''}display:flex;align-items:center;gap:${TEL ? 14 : 10}px;text-align:right">
      <span style="color:var(--pati-500);display:flex">${PAWF(TEL ? 52 : 28)}</span>
      <div><div style="display:flex;align-items:baseline;gap:${TEL ? 10 : 6}px;justify-content:flex-end"><span class="num" style="font-size:${TEL ? 56 : 30}px;line-height:1;font-weight:800;color:var(--pati-500)">${o.pati}</span><span style="font-size:${TEL ? 30 : 12}px;font-weight:700;letter-spacing:.08em;color:var(--pati-400)">PATİ</span></div>
      ${TEL ? '' : `<div class="num" style="font-size:13px;font-weight:600;color:var(--up-400);margin-top:3px">${o.sub}</div>`}</div>
      <span class="c2" style="display:grid;place-items:center;width:${TEL ? 88 : 40}px;height:${TEL ? 88 : 40}px;border-radius:${TEL ? 20 : 10}px;margin-left:${TEL ? 8 : 6}px">${ico('close', TEL ? 44 : 22)}</span></div>
  </header>`);
  return { P, HH };
}
