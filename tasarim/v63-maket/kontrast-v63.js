// v63 monitör kasası – duvar kontrastı (WCAG göreli parlaklık). Kullanım: node tasarim/v63-maket/kontrast-v63.js
// Duvar = #room .wall: linear-gradient(room-1 → room-2). En kötü durum için iki uçla da ölçülür.
// Kasa: üst/orta/alt ton ve ağırlıklı ortalama (gradyan %0/%55/%100 → yaklaşık alan ortalaması).
const L = h => { const n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] };
const CR = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('').toUpperCase() };
const ROOMS = { varsayilan: ['#0F1745', '#16205A'], rbordo: ['#2A0F1E', '#3E1630'], rorman: ['#0E2A1E', '#16382A'], rkomur: ['#17171C', '#212128'], rokyanus: ['#0A2A3E', '#0F3A55'], rgunbatimi: ['#3A1C2A', '#55263A'] };
const V = {
  'v62 (bugün)': ['#1B2463', '#1B2463', '#10174A'],
  'A açık mavi kasa': ['#4A70E0', '#3A5CCB', '#2F4DB4'],
  'B lacivert gövde (yüz)': ['#24328A', '#24328A', '#24328A'],
  'B dış kenar #7CC8FF': ['#7CC8FF', '#7CC8FF', '#7CC8FF'],
};
const rows = [];
for (const [v, f] of Object.entries(V)) {
  const avg = mix(mix(f[0], f[1], .5), f[2], .3); // kabaca alan ortalaması
  for (const [r, w] of Object.entries(ROOMS)) {
    const worst = Math.min(...[f[0], f[1], f[2]].flatMap(c => w.map(x => CR(c, x))));
    const avgC = Math.min(...w.map(x => CR(avg, x)));
    rows.push({ varyant: v, oda: r, 'en kötü': worst.toFixed(2), 'ortalama ton': avgC.toFixed(2), sonuc: avgC >= 2 ? 'GEÇER' : 'KALIR' });
  }
}
if (require.main === module) { console.table(rows); }
module.exports = { CR, L, rows };
