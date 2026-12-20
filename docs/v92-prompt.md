# v92 — koşu 1 rehberi: kedi ucuz kaldıracı önerir (k1: g1 2026-12-20b → a1 → a2 → a3)

Kaynak: `docs/g1/2026-12-20b.md` madde 1.

## a1 — en sade şartname
**Amaç:** v91'de Pebble kaldıracı yarı fiyata indi; sim'de süre 53 dk kısaldı çünkü bot kaldıracı alıyor. Gerçek oyuncu da alsın diye kedi, takıldığı anda bir kez söylesin.

**Ne değişir:**
1. Koşu 1'de Ember açık, nakit Ember'e yetmiyor, Pebble kaldıracı alınmamış ve 2x'e para yetiyorsa kedi **bir kez** konuşur: "Ember'e para yetmiyor mu? Pebble'da 2x kaldıraç ucuz; Yükseltmeler'den al, kazancın ikiye katlanır."
2. Kedinin ipucu listesine (kediye dokununca) bir not: "Pebble'da kaldıraç ucuz: 2x kazancını ikiye katlar." Yalnız koşu 1'de, kaldıraç alınmamışken.

**Ne değişmez:** fiyatlar, eşikler, kayıt formatı, tasarım, diğer tanıtımlar.

**Doğrulama:** koşullar tek tek doğru/yanlış (Playwright), TR/EN metin, bir kez gösterim, konsol temiz, smoke.

**Varsayım:** "bir kez" kayıtta tutulur (yeni alan, yoksa 0 sayılır); prestijden sonra gerekmez (koşul yalnız koşu 1).

## a1 değerlendirmesi
- **Düzeltme 1 — kart seçili coine bağlı:** Yükseltmeler'deki Kaldıraç kartı seçili coinin kaldıracıdır (`renderUp68`, `G.ci`). Oyuncu Ember'i seçmişse kart Ember kaldıracını gösterir. Metin "Pebble'ı seç" demeli: **"Ember'e para yetmiyor mu? Pebble'ı seç; Yükseltmeler'deki 2x kaldıraç ucuz, kazancın ikiye katlanır."**
- **Düzeltme 2 — mağaza açık olmalı:** Yükseltmeler paneli mağaza kâğıdı açılmadan gizli (`S.shop67`). Koşula `S.shop67` eklenir; mağaza açılmamışsa kedi susar.
- **Çakışma:** kedi tanıtımları (`#fc80`, `#cv79`), ikram kapağı (`#op79`), final (`#sk78`), koşu özeti (`#rsum`) ya da kedi zaten konuşuyorsa (`#catsay66.on`) beklenir; koşul sonra yeniden denenir.
- **Kapsam küçük ve denge dışı** → oturum kuralına uygun.
- Seçimi kendiliğinden Pebble'a çevirmek düşünüldü, **reddedildi**: oyuncunun seçimini izinsiz değiştirmek şaşırtır.
- Risk düşük: tek balon, kayıtta tek alan.

## a2 — koda bağlama, ölçüm, kabul, test, sıra
### Ölçüm
- Sim ayıklaması (v90, tohum 1000, koşu 1): Ember 10,9. dk'da açık, 26,9. dk'da nakit $33 → koşul (Ember $100'a yetmiyor, Pebble 2x $15'e yetiyor) bu evrede **~16 dk boyunca doğru**; balon ilk uygun anda (≤ 4 sn) çıkar.
- Pebble 2x kaldıraç fiyatı v91'de `levC(COINS[0],1)` = **$15**.
- Kedi balonu `catSay66`: 5 sn görünür; telefonda 30 px yazı, en çok 380 px genişlik (mevcut kural).

### Kod bağları
| Yer | Ne |
|---|---|
| `index.html`, `TIP79.push(['Bana dokunursan…'])` satırının hemen altı | yeni "v92 BAŞLA … v92 SON" bloğu |
| `TIP79.splice(1,0,[metin, koşul])` | ipucu notu; koşul `S.pr===0 && S.ll[0]<=1` |
| `lt92ok()` | `!S.lt92 && S.pr===0 && !S.over && S.fix && S.shop67 && S.open[1] && S.ll[0]<=1 && levC(COINS[0],1) <= S.cash < COINS[1].p` ve tanıtım/özet/final/balon açık değil |
| `lt92()` | koşul doğruysa `S.lt92=1; save(); catSay66(L(LT92))` |
| `setInterval(lt92, 4000)` | denetim (hafif: birkaç karşılaştırma) |
| `I18N.en` | iki metnin İngilizcesi |
| `window.lt92={ok,run}` | test arayüzü |
| kayıt | yeni alan `lt92` (yoksa `undefined` → gösterilmemiş sayılır; göç gerekmez, `save()` tüm `S`'yi yazar) |
| `BUILD` | v92 |

### Kabul ölçütleri
1. Koşul doğruyken `lt92.run()` balonu TR'de ve EN'de doğru metinle açar; `S.lt92=1` olur.
2. Bir kez: ikinci `lt92.ok()` yanlış.
3. Nakit ≥ Ember fiyatı, Pebble kaldıracı ≥ 2x, `S.pr ≥ 1`, `S.shop67` yok, nakit < $15: her biri tek başına `ok()`'u yanlış yapar.
4. Kediye dokunma ipuçlarında not koşu 1'de görünür, kaldıraç alınınca kaybolur.
5. Konsol temiz; smoke tam geçer; eski kayıt açılır.

### Test
- Smoke'a yeni kontrol: "v92 kaldıraç ipucu: bir kez, koşullar, TR/EN".
- Playwright: TR + EN ekran görüntüsü (masa 1600×900, telefon 844×390).

### Sıra
1. Yedek `yedek/index-v91.html`. 2. v92 bloğu. 3. `BUILD`. 4. Playwright kabul 1–4. 5. smoke kontrolü ekle. 6. belgeler. 7. `surum.sh`.

## a3 — tam şartname (a2'ye göre)
**Kapsam:** yalnız kedi rehberliği (bir balon + bir ipucu notu). **Kapsam dışı:** fiyat, eşik, kaldıraç fiyatı, Yükseltmeler kartı görünümü, seçimi değiştirme, yeni CSS.

**Davranış:**
1. Her 4 sn'de `lt92ok()` denetlenir. Tüm koşullar doğruysa kedi balonu çıkar, `S.lt92=1` yazılır ve kaydedilir. Koşul yanlışsa sessizce beklenir.
2. Koşullar (hepsi): koşu 1 (`S.pr===0`), oyun bitmemiş (`!S.over`), bilgisayar onarılmış (`S.fix`), mağaza açık (`S.shop67`), Ember açık (`S.open[1]`), Pebble kaldıracı 1x (`S.ll[0]<=1`), `levC(COINS[0],1) ≤ S.cash < COINS[1].p` (BigInt karşılaştırma), ve `#fc80`, `#cv79`, `#op79`, `#sk78`, `#rsum`, `#catsay66.on` yok.
3. Metin TR: "Ember'e para yetmiyor mu? Pebble'ı seç; Yükseltmeler'deki 2x kaldıraç ucuz, kazancın ikiye katlanır."
   EN: "Not enough for Ember? Select Pebble; 2x leverage in Upgrades is cheap and doubles your profit."
4. İpucu notu (kediye dokununca dönen liste, 2. sıra): TR "Pebble'da kaldıraç ucuz: 2x kazancını ikiye katlar." EN "Leverage is cheap on Pebble: 2x doubles your profit." Koşul: `S.pr===0 && S.ll[0]<=1`.

**Kurallar:**
- Kayıt: yeni alan `lt92` (0/1). Eski kayıtta yok → gösterilmemiş sayılır. `newRun` alanı korumaz (gerek yok: koşul koşu 1); `resetAll` sıfırlar (yeni oyunda yeniden gösterilebilir).
- BigInt: yalnız karşılaştırma (`<`, `>=`), aritmetik yok.
- Metinler `L()` ile, İngilizcesi `I18N.en`'de.
- RM / telefon: mevcut `#catsay66` kuralları; yeni CSS yok, `!important` yok.
- Hata: `lt92ok` `try/catch` ile `false` döner; aralık oyunu durdurmaz.

**Geri alma:** v92 bloğunu sil ya da `git revert`.

**Açık bırakılanlar:** Hatıra eşikleri (g1 madde 2) sonraki oturumun ilk k1'i.

## Final değerlendirme
- a1 → a1 değerlendirmesi iki gerçek hatayı yakaladı (seçili coin, mağaza kapalı); a2/a3 bunları taşıdı. Metin "Pebble'ı seç" diye güncellendi.
- Ölçülebilir: dört kabul ölçütü Playwright ile, bir smoke kontrolü.
- Denge dışı → oturum kuralına uygun. Kayıt/BigInt/tasarım kuralları korunuyor.
- Eksik yok; uygulanabilir.
