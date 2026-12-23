# v105 — Biraz daha uzun oyun, yeni açılış, düzgün geçişler, elde yapılmış görünüm (2026-12-23)

Kullanıcı: "biraz daha uzat oyunu zorlaştır ve ilk açılış kısmını iyileştir final kısmını da iyi ama düzeltmeler yap mahalleden dünyaya geçiş aşamasını, gümüş yapıyı bozmadan oyunun tasarımını iyileştir yapay zeka olduğu belli olmasın".
Yeni özellik ve kayıt alanı yok. Gümüş gövde, panel yeri ve monitör ölçüsü aynı.

## Süre ve fiyat
| | v104 | v105 |
|---|---|---|
| Eşik `UTHK79` | 2,775 | 3,3 |
| Kaldıraç `LVK73` | 24 | 27 |
| Katalog çarpanı `KM74` | 600/720/1700/2700 | 640/900/2200/3450 |
| İkram `ITEMP` | 16M/21T/19Qi/14Sp | 24M/31T/28Qi/20Sp |

Wi-Fi ve Volatilite tabanı aynı kaldı: Katalog 1'de ikisi birden artınca ortalama oyuncu Nova'da 30 yerine 61 dk takılıyordu.
Sim (koşu 1: 8, diğerleri 4 tohum): iyi oyuncu 410 → 456 dk (71/107/137/142), ortalama 599 → 680 dk (115/161/200/204). Boss → Taze Su iyi 13 → 17 dk, ortalama 17,5 → 21 dk.
Ağaç ve Pati değişmedi; Bobby seviyeleri v104'teki gibi.

## Açılış
Boş kaba yakın plan (2,5 sn) → kamera meydana açılır → düşünce baloncukları → pencerede ışık yanar → pencereye yaklaşır, ekran sıcak ışık olur → oda o ışıktan açılır.
Yazılar altta sinema bandında. Pencere ile oda artık üst üste binmez. Kaplar yuvarlak ağızlı, gezen hayvanlar birbirinin üstünden geçmez.
Menü plakası solda; mahalle ve boş kaplar görünür. Ayrıntılı yapı künyesi yalnız Ayarlar'da.

## Final geçişleri (mahalle → İstanbul → Avrupa → dünya)
- Katman kenarları kırpıntılı değil yumuşak (`org101`); ara katmanlarda altın düz doku (`goldFine105`), tane boyu sıçramaz.
- Meydan haritaya yapıştırılmış durmuyor: çevresinde yol, kaldırım, ağaç; çatılar şehrin renginde (`ROOF105`); ikinci ağaç kalktı.
- Avrupa ile küre arasına geniş harita katmanı (`FC.ZW`, `wide105`); küreye sarılırken çizgi çıkmaz (opak çizilir, kenar sonra yumuşar).
- Avrupa'da altın İstanbul boyunda başlar ve yayılır, birden belirmez.
- Hız ortada sabit (`ez105`), süreler 4,3 / 4,4 / 3,8 sn.

## Görünüm
- Yazı tipi Barlow (tabela harfi, OFL, gömülü). Büyük harfli, aralıklı etiketler ve başlık çizgileri kalktı; başlıklar sola dayalı düz yazı.
- Kedi balonları piksel köşeli çerçeve; bildirimde sol renk şeridi yok; ayar anahtarları köşeli metal sürgü; seçili ayar gümüş (yeşil yalnız "açık" ve kâr).
- "Bilgisayar bozuk / Onar $4".

## Düzeltilen eski hatalar
- İngilizcede bazı ayar anahtarları düz "ON" düğmesi olarak kalıyordu.
- Ana menü açıkken bildirim plakanın üstüne biniyordu; artık bekler.
- Dikey tutulan telefonda menü başlığı plakadan taşıyordu.
