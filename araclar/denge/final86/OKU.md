# v86 final simülasyonu

v86 şartnamesindeki (`docs/v86-prompt.md` §27) sayıların ölçüldüğü betikler. Oyunu değiştirmez.

- `node ex.js`: oyunu headless açar, final hazırlığından İstanbul kara maskesini, meydanları, vapur hatlarını, Avrupa kara maskesini ve evimizin konumunu `masks.json`'a yazar (git dışı, her seferinde yeniden üretilir).
- `node sim.js a|b|c`: üç oyuncu modeliyle (hızlı / rahat / yok) × 5 tohum büyüme simülasyonu. `a` = v84/v85/v86 taslak karşılaştırması, `b` = İstanbul seçenekleri, `c` = Avrupa yakın serpme. Sonuçlar `sonuc-a.txt`, `sonuc-b.txt`, `sonuc-c.txt`.
- `node tl.js`: gerçek oyunda sokak ve dünya aşamalarının süresini (dokunmadan / imleçle) ve kare sürelerini ölçer.
