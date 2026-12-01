// index.html'in KOPYASINI üretir (orijinale dokunmaz): oyun-kopya.html = index.html + v63 maket katmanı.
const fs = require('fs'); let h = fs.readFileSync(__dirname + '/../../index.html', 'utf8');
const inj = '<link rel="stylesheet" href="v63-oyun.css"><script src="sprites-v63.js"></script><script src="v63-oyun.js"></script>';
const i = h.lastIndexOf('</body>'); h = h.slice(0, i) + inj + '\n' + h.slice(i);
fs.writeFileSync(__dirname + '/oyun-kopya.html', h); console.log('oyun-kopya.html', h.length);
