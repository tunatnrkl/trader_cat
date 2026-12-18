# v84 tasarım notu (2026-12-17)

Şartname: `docs/v84-prompt.md`. Ekran: `docs/tasarim/v84-ekran/`. Smoke: "3y-h) v84".

| Konu | v83 | v84 |
|---|---|---|
| "Herkes doydu." arkası | lacivert oda + uyuyan kedi + zzz | sokağımızın gün batımı aile fotoğrafı (`photo84`, `FC.PH`): 3 sıra oturan doymuş hayvan, ortada kedi + Bobby + altın kap, krem çerçeve, yazı şeridi, yükselen kalpler |
| Dünyada mama | denize de yayılıyordu | yalnız kara (`GLM`); `g5burst`, büyüme, kendiliğinden besleme, `fill(5)`, `dny` → `fillLand5`; ilerleme kara hücresine göre (`landN5`) |
| Dünya uzaklığı | `GRr = min(W·.3, H·.4)` (180) | `min(W·.22, H·.3)` (135) |
| Mahalle | v81 cepheden evler, bej zemin, çapraz yokuşlar | Boğaz (`strait81`) hücre kuralı ×4: yol/park/çatı rengi aynı; her çatı parçası ayrık kuşbakışı ev; Boğaz'a mahalle ¼ ölçekte gömülür (`S3.mah`) |
| Yükseliş başı | Boğaz dikdörtgeni düz yeşilde | MIP 0–1'de düzensiz kenarlı kentsel yayılma |
| Teşekkürler | bırakma olayı kaybolursa kaydırma kalıcı durur | pencere `pointerup`, `lostpointercapture`, fare `buttons===0`, 1,2 sn hareketsiz → bırakma; 0,6 sn hız rampası |

Ölçüm: mahalle ¼ – Boğaz renk farkı 12,3 (≤ 25), ev 765; denizde altın 0; başlangıç ~26 ms.
Test arayüzü: `fn81.landOnly`, `GRr`, `photo`, `mahDiff`; `cr81.drag`.

**v84b (kullanıcı):** mahalle → İstanbul arasındaki uzaklaşma (harita kamerası z 4→1) kalktı; mahalleden doğrudan İstanbul'a 1,2 sn beyaz geçiş (`cutDraw`). Sokak → mahalle uzaklaşması ve İstanbul → Türkiye/Avrupa → dünya yükselişi aynı.
