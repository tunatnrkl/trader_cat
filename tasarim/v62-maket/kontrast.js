/* WCAG 2.1 kontrast denetimi: maketlerde kullanılan yazı/zemin çiftleri. node kontrast.js */
const L = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const R = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const P = [
  ['--tx-1 / --sf-0', '#F5F7FF', '#141E5C', 'n'], ['--tx-1 / --sf-2', '#F5F7FF', '#22318A', 'n'], ['--tx-2 / --sf-0', '#BAC5F2', '#141E5C', 'n'],
  ['--tx-2 / --sf-1', '#BAC5F2', '#1A2670', 'n'], ['--tx-2 / --sf-2', '#BAC5F2', '#22318A', 'n'], ['--tx-2 / --sf-in', '#BAC5F2', '#0D1546', 'n'],
  ['--tx-3 / --sf-0 (etiket)', '#8C99D6', '#141E5C', 'n'], ['--tx-3 / --sf-1', '#8C99D6', '#1A2670', 'n'], ['--tx-3 / --sf-in', '#8C99D6', '#0D1546', 'n'],
  ['--tx-3 / grafik #0A1240 (eksen)', '#8C99D6', '#0A1240', 'n'], ['--tx-2 / --boss-bg', '#BAC5F2', '#3A0F2A', 'n'],
  ['--gold-400 / --sf-1 (fiyat)', '#FFC94D', '#1A2670', 'n'], ['--gold-400 / --sf-2', '#FFC94D', '#22318A', 'n'], ['--gold-400 / --boss-bg', '#FFC94D', '#3A0F2A', 'n'],
  ['--gold-300 / --sf-0 (menü alt başlık)', '#FFD98A', '#141E5C', 'n'],
  ['--up-400 / grafik #0A1240 (kâr %)', '#4FE3AE', '#0A1240', 'b'], ['--up-400 / --sf-0', '#4FE3AE', '#141E5C', 'n'], ['--up-300 / up %14 zemin ≈#163E6A', '#8AF0CB', '#163E6A', 'n'],
  ['--dn-400 / --sf-in (Pati yetmez)', '#FF8791', '#0D1546', 'n'], ['--boss-300 / #0A1240 (HAZIR · BOSS)', '#FFA3AD', '#0A1240', 'n'],
  ['--pati-400 / --sf-0', '#D0AEFF', '#141E5C', 'n'], ['--pati-500 / --sf-0 (+160 PATİ)', '#C08BFF', '#141E5C', 'b'], ['--pati-400 / --sf-in', '#D0AEFF', '#0D1546', 'n'],
  ['--on-gold / --gold-500 (düğme)', '#1E1300', '#FFB627', 'n'], ['--on-gold / --gold-400', '#1E1300', '#FFC94D', 'n'], ['--on-up / --up-500 (SAT)', '#02261A', '#1FCB8F', 'n'],
  ['--on-up / --up-400', '#02261A', '#4FE3AE', 'n'], ['--on-dn / --dn-500 (LİK.)', '#2B0509', '#FF5A6A', 'n'], ['--on-info / --info-500 (ALIŞ)', '#06112E', '#4C8DFF', 'n'],
  ['--on-boss / --boss-500 (BOSS)', '#2B0509', '#FF4D5E', 'n'], ['--on-star-j / --star-j', '#1A1204', '#FFD23F', 'n'], ['--on-star-s / --star-s', '#03192B', '#5CC8FF', 'n'],
  ['--on-cat2 / --cat2 (sekme)', '#03202A', '#2EC5E8', 'n'], ['#0A1240 / --ch-line (fiyat çipi)', '#0A1240', '#E8ECFF', 'n'], ['#03192B / su #3FA9F5 (İKRAM)', '#03192B', '#3FA9F5', 'n'],
  ['#04261C / Otomasyon #2DD4A7 (dal hapı)', '#04261C', '#2DD4A7', 'n'], ['#0A0F24 / Tüccar #FFB627 (ikon)', '#0A0F24', '#FFB627', 'i'], ['#0A0F24 / Kasa #4C8DFF (ikon)', '#0A0F24', '#4C8DFF', 'i'],
  ['#0A0F24 / Tecrübe #FF8A4C (ikon)', '#0A0F24', '#FF8A4C', 'i'], ['#8FD3FF / ikram satırı ≈#1F3D8F', '#8FD3FF', '#1F3D8F', 'n'],
  ['--tx-dis / --sf-in (kilitli 8x; devre dışı)', '#5D6AA8', '#0D1546', 'd'],
];
let fail = 0;
console.log('| Çift | Oran | Eşik | Sonuç |\n|---|---|---|---|');
for (const [n, a, b, k] of P) { const r = R(a, b), th = k === 'b' || k === 'i' ? 3 : k === 'd' ? 0 : 4.5; const ok = r >= th; if (!ok) fail++; console.log(`| ${n} | ${r.toFixed(1)}:1 | ${th ? th + ':1' : 'muaf'} | ${ok ? 'geçti' : 'KALDI'} |`); }
console.log('\nkalan: ' + fail);
