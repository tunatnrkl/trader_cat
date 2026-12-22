# v91 — koşu 1 erken nakit duvarı: ucuz Pebble kaldıracı (k1: g1 2026-12-20 → a1 → a2 → a3)

Kaynak: `docs/g1/2026-12-20.md` madde 1 (+2, 3).

## a1 — en sade şartname
**Amaç:** İlk koşuda Ember açıldıktan sonraki ~20 dk'lık "para yetmiyor, bekle" evresini kısaltmak. İyi oyuncu hızlanmasın.
**Ne değişir:** Kaldıraç fiyatı coin başına çarpan alır (`LVK90`, binde). Yalnız Pebble 500 (yarı fiyat); diğer 19 coin 1000.
**Ne değişmez:** kayıt, BigInt, `calculateTradeResult`, eşikler, Wi-Fi, Volatilite, ikram, tasarım, metinler.
**Doğrulama:** sim 12 tohum önce/sonra; smoke; `para-prestij`.

## a1 değerlendirmesi
- Neden kaldıraç: ayıklama Pebble gelirinin ~$4/dk olduğunu, Ember'e ($100) yatırımın 21 dk geciktiğini gösterdi. Kaldıraç Pebble getirisini doğrudan katlar; ucuz olunca erken alınır.
- Neden `cash0` değil: ilk koşu `defS()` ile $2'den başlar, `cash0[0]` yalnız yeniden başlatmada kullanılır (v90 "açık konu" böylece kapandı).
- Neden Ember fiyatı değil: v90'da Ember 60 Nova'yı 80 dk'ya çıkardı.
- Risk: Pebble'da 8x erken gelir → likidasyon artabilir. Sim likidasyonu koşu 1'de 13 → izlenir.
- Tek denge değişikliği (oturum kuralı).

## a2 — koda bağlama, ölçüm, kabul, test, sıra
### Varyantlar
| Varyant | Tohum | Koşu 1/2/3/4 (ortalama) | Toplam | İyi | Not |
|---|---|---|---|---|---|
| v90 | 6 | 180 / 130 / 113 / 146 | 567 | 240 | |
| Pebble ¼ (250) | 6 | 164 / 130 / 127 / 146 | 566 | 239 | Nova 30 ama Zenith 39 |
| **Pebble ½ (500)** | 6 | 112 / 115 / 120 / 146 | 493 | 234 | |
| v90 | 12 | 168 / 132 / 119 / 142 | **561** | 237,6 | Nova 54,8, Titan 21,4 |
| **v91 = ½** | 12 | 123 / 119 / 123 / 142 | **508** | 237,5 | Nova 46,9, Titan 21,4; koşu 2 11/12 (v90'da da 11/12) |
Sonuç: −53 dk (−%9,5); iyi oyuncu aynı; oran 2,36 → 2,14. Titan 48,7 dk (g1 madde 3) 6 tohum gürültüsüydü.

### Kod bağları
| Yer | Önce | Sonra |
|---|---|---|
| `index.html` `LVK90` (yeni, `WFK89` üstü) | — | `[500, 1000 × 19]` |
| `levC` | `c.p × 2^ll × …` | `c.p × LVK90[c.i]/1000 × 2^ll × …` |
| `araclar/denge/sim.js` `lcost` + `G` | oyundan bağımsız formül | `G.LVK90[i]/1000` çarpanı (oyunla aynı) |
| `araclar/qa/smoke.js` kaldıraç oranı | referans `COINS[0]` | her coin `÷ LVK90[i]`, referans `COINS[1]` |
| `BUILD` | v90 | v91 |
Pebble 2x kaldıraç: $30 → $15 (4x $30, 8x $60).

### Kabul
1. Sim 12 tohum: ortalama ≤ 530 dk, iyi oyuncu ±%3 → **508 / 237,5 ✓**
2. `para-prestij` 73/73 → **✓**
3. Smoke tam geçer; konsol temiz.
4. Kayıt alanı eklenmez; eski kayıt açılır (fiyatlar kurucudan).

### Test / sıra
1. Yedek `yedek/index-v90.html`. 2. `LVK90` + `levC`. 3. sim `lcost`. 4. smoke testi. 5. sim 12 + para-prestij. 6. belgeler. 7. `surum.sh`.

## a3 — tam şartname (a2'ye göre)
- **Kapsam:** yalnız kaldıraç fiyatı; Pebble. Kapsam dışı: diğer tüm fiyatlar, eşikler, Bobby/robot kaldıracı, metin, CSS.
- **Formül:** `levC(c,ll) = sg2r(c.p·LVK90[i]/1000 · 2^ll · (Hatıra ise HATC·hd, değilse CFK) · LVK73 · KM74[k] / 10^7)`; tamamen BigInt, 2 anlamlı basamağa yuvarlanır (gösterilen = ödenen).
- **Hatıra:** koşu 2–4'te Pebble kaldıracı ayrıca ×`HATC` (0,4) → 2x $6.
- **Kayıt/göç:** yok. Satın alınmış kaldıraç seviyeleri korunur; yeni fiyat yalnız sonraki alımda.
- **Sim:** `lcost` artık `G.LVK90` okur; tablo yoksa 1 (eski dosyalar için geriye uyumlu).
- **TR/EN, RM, telefon:** görsel değişiklik yok (fiyat metni zaten `cp()`).
- **Geri alma:** `LVK90[0]=1000` ya da `git revert`.
- **Açık:** Hatıra coini 4,4–5,3 dk (hedef 2,5) → sonraki turda Hatıra eşikleri (g1 madde 4).

## Final değerlendirme
- a1 ¼ fiyatı varsayıyordu; a2 ölçümü ½'yi seçtirdi (¼ koşu 2–3'ü bozdu). Amaç ve kapsam aynı.
- 6 tohumda 493, 12 tohumda 508: kabul için 12 tohum kullanıldı (gürültü dersi: tek varyant kararı 6 tohumla verilmez).
- İyi oyuncu değişmedi → g1 madde 2'ye (oran) doğrudan katkı.
- Kural uyumu ✓; uygulanabilir ✓.
