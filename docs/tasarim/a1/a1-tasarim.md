# a1 — final ekleri + kesintisiz uzaklaşma (2026-12-18)

Şartname: `docs/a1-prompt.md`. Sürüm etiketi öneki `v87`.

## Ekler (E1–E4)
- **E4:** haritalarda imleç altındaki mama poşeti/kepçe kalktı (`drawScoop` boş, `fn81.scoop.vis=false`); dökme aynen sürer.
- **E2:** "Herkes doydu." levhasından sonra (kapanışta 6,5 sn, `SPT87`) kedi balkon konuşması: kedi + Bobby balkonda, 48 hayvanlık kalabalık, daktilo balonu `.sp87`, 7 satır (`SPL87`), tıklayınca ilerler; Atla konuşmayı geçer.
- **E3:** sonra ekran kararır, ortada yalnız el yazısıyla "Teşekkürler." (`#en87 .ty87`, Caveat), ardından "Odaya dön" / "Ana ekrana dön" / "Jeneriği izle" (`data-en87`). Yenilemede aynı ekran anında (`now87`).
- **E1:** jenerik kaydırması: bekleme/sürükleme zamanı `performance.now()` ile; 2,6 sn hareketsiz kalırsa sürükleme durumu sıfırlanır ve kayma sürer (bekçi).

## Kesintisiz uzaklaşma (Z)
- Beyaz kesmenin yerine kamera uzaklaşması (`zmPlan`, `zoomDraw87`; RM'de eski krem kesme kalır, `trn.kind` = `zoom|cut`).
- Hedef sahne kendi ölçeğinde canlı çizilir ve büyütülmüş hâlden doğal hâline iner; kaynak fotoğraf aynı koordinatta üstte küçülür, yumuşak kenarla solar.
- Kamera yolu van Wijk–Nuij (`wijk87`, ρ=1,4), zaman `ss5` (smootherstep).
- 1→3 sokak → İstanbul: ×4, 2,3 sn, ev noktası sabit kalır (`HX3,HY3`).
- 3→4 İstanbul → Avrupa: ×77, 3,4 sn; ara katmanlar `FC.Z34` (Marmara yakın ×4,25 ve uzak ×18, `eu85(W,H,V)` artık görünüm alır, Marmara kıyısı ayrıntılı `b` yolu, yumuşak kutu geçişi `bxF87`), İstanbul kentsel lekesi (`urb87`) Avrupa ve ara katmanlarda; altın mama ayrı katmanda daha uzun kalır (`gold87`).
- 4→5 Avrupa → dünya: düz Avrupa küre üstündeki yerine (`proj87`) küçülür, küre daire kırpması, 2,7 sn.
- Ses: yumuşak uğultu `sfx86('zoom')`.
- Test arayüzü: `fn81.trnKind`, `fn81.zoomN`, `fn81.zoomPlan`. Smoke 3y-i'ye a1 kontrolü eklendi.
- Şeritler: `serit-1-sokak-istanbul.png`, `serit-2-istanbul-avrupa.png`, `serit-3-avrupa-dunya.png`.

## Ertelenen (a1 §'lerinden)
Mahalle ara katmanı (sokak→İstanbul tek adım ×4), cephe→çatı katlanma, küre bükme (warp), altın ön dolum ayrıntısı, ölçümlü `layerDiff` testi.
