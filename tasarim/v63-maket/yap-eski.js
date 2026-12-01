// index.html'den (yalnız okuyarak) v62 sprite kodunu çıkarır → eski-sprite.js (önce/sonra karşılaştırması için)
const fs = require('fs'); const src = fs.readFileSync(__dirname + '/../../index.html', 'utf8').split('\n');
const find = (re, from = 0) => { for (let i = from; i < src.length; i++) if (re.test(src[i])) return i; throw Error('yok ' + re) };
const block = (re, n, from) => { const i = find(re, from); return src.slice(i, i + n).join('\n') };
const upto = (reA, reB, from) => { const a = find(reA, from), b = find(reB, a + 1); return src.slice(a, b).join('\n') };
let out = ['/* OTOMATİK: yap-eski.js ile index.html (v62) içinden çıkarıldı. Düzenleme. */', 'var S={cos:{eq:{}}};'];
out.push(upto(/^const OL='#1A1420'/, /^const putc=/));
out.push(upto(/^MAT\.q=/, /^function catCanvas2/));
out.push(src[find(/^MAT\.y=\['#b07a4a'/)]);
const d2 = find(/^MAT\.y=\['#fffaf0','#f4efe4'/); out.push(upto(/^MAT\.y=\['#fffaf0','#f4efe4'/, /^function dogCanvas2/, d2 - 1));
out.push(upto(/^const pat=\(g,rows/, /^\{const cg=catGrid2/));
out.push("const V62OL='#0A0F2E';function catCanvas2(o,sc){return render(catGrid2(o),sc||4,{ol:V62OL,sh:[{x:24,y:47,rx:17,ry:1,c:'rgba(0,0,0,.35)'}]})}");
out.push("function dogCanvas2(o,sc){return render(dogGrid2(o),sc||4,{ol:V62OL,sh:DSH2})}");
out.push("const CATG0=(o,id)=>{const g=catGrid2(Object.assign({},o));catOutfit(g,o,id);return g},DOGG0=(o,id)=>{const g=dogGrid2(Object.assign({},o));dogOutfit(g,o,id);return g};");
fs.writeFileSync(__dirname + '/eski-sprite.js', out.join('\n')); console.log('eski-sprite.js', out.join('\n').length, 'bayt');
