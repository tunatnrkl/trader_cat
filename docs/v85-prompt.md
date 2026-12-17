# v85 şartnamesi — final: 4 ayrı fotoğraf, bol mama, hayvansız haritalar, jenerik

Kullanıcı isteği (2026-12-17):
- "1. foto mahalle 2. foto uzaktan İstanbul 3. foto Avrupa ve Türkiye 4. foto dünya" — mahalle görüntüsü İstanbul içinde küçülmüş olarak görünmesin.
- Uzaktan İstanbul'da imlecin olduğu yere çok daha fazla mama aksın.
- Dünya ve Avrupa haritalarında kedi/köpek görünmesin.
- Teşekkürler ekranında elle kaydırıp bırakınca yazılar yeniden aksın.

## 1. Dört fotoğraf
- Sokak → mahalle: harita kamerası (v82, z 16 → 4) aynen.
- Mahalle → İstanbul → Avrupa ve Türkiye → dünya: her biri 1,2 sn beyaz kesme (`cutDraw`), uzaklaşma/küçülen görüntü yok. Hareket azaltılmışta 0,6 sn karartma.
- İstanbul görüntüsüne mahalle gömülmez (v84'teki `S3` gömme kaldırıldı; `S3.mah` yalnız ölçüm konumu).

## 2. İstanbul (3. aşama)
- İmleç son 5 sn'de oynadıysa her 0,04 sn imleç altına r 6–10 tam mama + 4 düşen tane (v84: 0,12 sn'de r 3).
- Meydanlar 0,9 sn'de bir açılır (v84: 1,5).

## 3. Avrupa ve Türkiye (4. aşama, yeni)
- Düz harita `eu85(W,H)` (Natural Earth bölge 'c', Türkiye 't' açık yeşil, krem kıyı), İstanbul işareti. Önceden hazırlanır (`FIN83` işi `c.EU`).
- Izgara GS 3, yalnız kara; komşu büyüme 10 Hz; imleç altına 0,04 sn'de r 9–13; kendiliğinden 0,25–0,4 sn'de bir serpme; 35 sn sonra yardım.
- Hayvan noktası yok. `frac4 ≥ 0,75` ya da 38 sn (RM 20) → dünya. Sayaç 1,6e7 → 1,8e8.
- Dünyaya geçerken Avrupa'daki altın küreye aynı yerinde aktarılır.

## 4. Dünya
- 3600 hayvan noktası çizilmez; yalnız beslenme sayacı için kalır (`fn81.g5a`).
- Uzay zemini sahne içinde boyanır (`#070A18`).

## 5. Teşekkürler
- Hareket azaltılmışken de kendiliğinden kayar.
- Bırakma: pointerup/cancel, lostpointercapture, touchend/touchcancel, pencere blur; sürükleme 1,2 sn olaysız kalırsa bırakılmış sayılır; 0,9 sn sonra akış sürer. Kap kaydırılırsa `scrollTop` sıfırlanır.
- Sürüm etiketi `v85` (Ayarlar'da görünür).

## Kabul (smoke)
- v81e aşamalar (Avrupa ve Türkiye ile), 3y-g: İstanbul imleçle 3 sn'de ≥ %8, Avrupa kesmeyle, hayvansız, imleçle 3 sn'de ≥ %15, kare < 60 ms; dünya hayvan çizmez.
- 3y-h: jenerik RM'de kayar, touchend sonrası sürer.
