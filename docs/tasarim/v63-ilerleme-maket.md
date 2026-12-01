# v63 maket ilerleme notu (Faz 1 + 2a, piksel sanatçısı + arayüz tasarımcısı)

Kural: `index.html`'e dokunulmadı; maketler `tasarim/v63-maket/` içinde; commit yok.
Yeniden üretim: `node tasarim/v63-maket/yap-eski.js && node tasarim/v63-maket/yap-kopya.js && node tasarim/v63-maket/sahne-v63.js`
ve `node tasarim/v63-maket/cek.js <sayfa.html> <çıktı.png> 1600 900` / `844 390`.

## Yapıldı
- [x] Faz 1: `docs/tasarim/v63-teshis.md` (ölçüm `olc-teshis.js` → `teshis-olcum.json`, kontrast `kontrast-v63.js`)
- [x] Sprite: `sprites-v63.js` (catGrid3, dogGrid3, catOutfit3, dogOutfit3, kitDraw, flat3, paletDenetim3), `sprite-sayfasi.html/.png`; palet denetimi GEÇTİ (kedi 15/15 renk, Bobby 12 renk, palet dışı yok)
- [x] Oyun kopyası katmanı: `v63-oyun.css`, `v63-oyun.js` (monitör A/B belirteçleri, çerçeve 30/76, stkZones/stkSnap, rozet SVG, cpS kısa fiyat, Bobby kartı ızgarası, apx3 ortak hayvan ölçeği)
- [x] Sahneler `png/`: mon-once, mon-A/B × 6 oda (+ `mon-A-6-oda.png`, `mon-B-6-oda.png`, gri `mon-gri-once-A-B.png`), cerceve-stickerlar/duzenle/uyari/uyari-birakinca, forma-odada, bobby-once/sonra × ucuz/uzun × TR/EN × masa/tel
- [x] Rozet SVG: `rozet-rsb|rsl|rbm|rkb.svg`
- [x] İkonlar: `ikonlar-v63.js` (42 + kese + makara), `png/ikon-sayfasi.png` (42/42 özgün)
- [x] Prestij: `prestij-ortak.js`, `k1-tirmalama.html`, `k2-defter.html`, `k3-mantar.html`, `fis.html`, `raf.html` → `png/k{1,2,3}-agac-{masa,tel}.png`, `png/fis-*.png`, `png/raf-*.png`

## Açık / sıradaki
- [ ] Kör test: `kor-test.md` hazır, ÇALIŞTIRILMADI (bu ajanda alt ajan aracı yok; görseli dışarı açma izni reddedildi) → Yönetici çalıştırmalı
- [ ] Dal vinyetleri 48×32: yalnız VIN[0] (kedi + monitör) çizildi, sayfalarda vinyet yerine iki ikonlu başlık kullanıldı
- [ ] Sticker çakışma (%40) ve 16 kapasite kuralı maket mantığında yok (yalnız bölge + en yakın nokta)
- [ ] Bobby kartı: diğer kartların (Volatilite, Kemik, robotlar…) uzun fiyat/maks matris ölçümü yapılmadı; maket yalnız `.sc.bob`
- [ ] Faz 3 notu: maket CSS'i `!important` kullanıyor (oyun katmanını ezmek için); uygulamada gölgelenen kurallar silinmeli (`.br` için index.html ~120, 318, 566-568, 743-748, 794-798, 1022; `#mon` için ~60, 585, 1928, 2203; `.stand` ~2212-2213)
