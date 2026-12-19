# v90 — duvar yumuşatma + Hatıra hızı (k1: g1 2026-12-19 → a1 → a2 → a3)

Kaynak: `docs/g1/2026-12-19.md` maddeleri 1, 2, 4, 12. Ad notu: `docs/v89-prompt.md` g1 skill şartnamesi olduğu için bu sürüm v90.

## a1 — en sade şartname

**Amaç:** Ortalama oyuncunun takıldığı üç duvarı (Nova 52 dk, Zenith 40 dk, Vortex/Nebula 15–17 dk) yumuşatmak ve tekrar (Hatıra) coinlerini hızlandırmak. Toplam süre 582 dk'dan aşağı inmeli; iyi oyuncu belirgin hızlanmamalı.

**Ne değişir (yalnız sayı, saf bölüm):** _(a2 teşhisiyle güncellendi: hedef coinler bir önceki coine kaydı; nihai değerler a2/a3'te)_
1. Wi-Fi fiyatı coin başına çarpanla verilir: `WFK89[20]` (binde). Kat.1 ilk iki coin 500 (bugünkü yarı fiyat aynen), Nova 750, Zenith 800, Vortex 800, Nebula 800, diğerleri 1000.
2. Hatıra çarpanı `HATC` 0,5 → 0,4.

**Ne değişmez:** kayıt formatı ve sürümü, BigInt para, `calculateTradeResult`, eşikler (`UTH`), ikram fiyatları (`ITEMP`), Volatilite/Kaldıraç fiyatları, tasarım, metinler.

**Doğrulama:** sim 6 tohum (önce/sonra), smoke tam geçer, `para-prestij.js` geçer.

**Varsayım:** Değişiklik tek "büyük denge değişikliği" sayılır (oturum kuralı). Kalibrasyon (`--kalibre`) kullanılmaz; v88'de Wi-Fi ×2 ile kararsızdı.

## a1 değerlendirmesi
- g1 madde 3 (ortalama/iyi farkı) ve 9 (otomasyon payı) bu pakete alınmadı: ikisi de ayrı büyük denge değişikliği olur, kural oturumda bire izin veriyor → **Sonra**.
- Madde 5 (likidasyon uyarısı) **Çıkar**: grafikte tasfiye çizgisi ve hakem düdüğü zaten var; sim likidasyonu bot davranışından geliyor, uyarı sim'i değiştirmez.
- Madde 6, 7, 8 (hata günlüğü, klavye, smoke süresi) **Sonra**: emek M, oynanışa dokunmuyor, ayrı sürüm.
- Madde 10, 11, 13–20 **Sonra**: küçük ama bu paketle bağlantısız; denge ölçümünü karıştırmasın.
- Risk: Kat.1 ilk iki coin bugün de yarı fiyatta; ayrı bir koşullu ifade yerine tek tabloya (`WFK89`) taşınır → smoke'taki "aynı oran" testi tablodan okunmalı.

## a2 — koda bağlama, ölçüm, kabul, test, sıra

### Sim teşhisi (a1 varsayımını düzeltti)
Sim'deki coin sütunu = o coinin **açılma süresi**, yani duvar bir önceki coinin evresidir. "Nova 52 dk" Ember evresidir.
Ayıklama (`simdbg.js`, tohum 1000, koşu 1): Ember 10,9. dk açılıyor; oyuncu 31,7. dk'ya kadar Ember'e hiç yatırım yapamıyor (nakit $33, Ember $100), süreyi Pebble'da geçiriyor (Pebble 3200 sn / Ember 420 sn).
Duvar = **koşu 1 erken nakit**. Wi-Fi ve eşik (`UTH[0][2]` 831→550) Nova'yı değiştirmedi; Ember fiyatı 100→60 Nova'yı 80 dk'ya çıkardı. Sim `E.cash0`'ı okumuyor (60 ve 100 $ başlangıç aynı sonuç) → bu kol ölçülemedi.

### Denenen varyantlar (6 tohum, ortalama oyuncu, koşu 1/2/3/4 dk)
| Varyant | Değişiklik | Koşular | Toplam | Not |
|---|---|---|---|---|
| v88 | — | 185 / 129 / 120 / 148 | 582 | Nova 52, Zenith 40 |
| A | Nova 750, Zenith 800, Vortex/Nebula 800, HATC .4 | 176 / 140 / 123 / 142 | 581 | yanlış coin (bir kaydı) |
| B | A + Nova 700, Zenith 700, Omega 900 | 123 / 119 / 123 / 146 | 511 | koşu 1 gürültüsü (Titan 19) |
| C | Ember 350, Nova 800, Quasar 700, Zenith 900, Aurora 800, Vortex 850 | 189 / 124 / 128 / 144 | 585 | |
| **D** | Ember 300, Nova 700, Quasar 600, Zenith 800, Aurora 750, Vortex 800 | 180 / 130 / 118 / 146 | 572 | Zenith 25 |
| E | D + UTH Nova 550, Vortex 3000, Nebula 12000 | 181 / 130 / 113 / 146 | 569 | Nova değişmedi |
| F / I | D (+E) + Ember fiyatı 60 | 184 / 139 / 143 / 141 | 606 | kötü, Nova 80 |
| J / K | E + `cash0` 60 / 100 | E ile aynı | 569 | sim okumuyor |
| **v90 (seçilen)** | D + UTH Vortex 3000, Nebula 12000 | **180 / 130 / 113 / 146** | **567** | iyi 57/50/60/73 = 240 |
B tek başına iyi görünse de koşu 1 düşüşü tek tohumun Titan evresinden; A–C ile tutarsız → güvenilmedi.

### Kod bağları (şu anki → yeni)
| Yer | Önce | Sonra |
|---|---|---|
| `index.html` `WFK89` (yeni, `WFM79`'un altı) | — | `[500,300,700,1000,1000, 600,800,1000,1000,1000, 750,800,1000,1000,1000, 1000×5]` |
| `COINS` kurucusu `ac=` | `k===0&&j<2 ? WFM79/2 : WFM79` | `WFM79 × WFK89[k*5+j] / 1000` |
| `HATC` | `.5` | `.4` |
| `UTH[2][11]`, `UTH[2][12]` | 4280, 16700 | 3000, 12000 |
| `BUILD` | `v88 · …` | `v90 · …` |
| `araclar/qa/smoke.js` fiyat oranı testi | Kat.1 ilk iki coin ×2 özel durum, `COINS[2]` referans | her coin `÷ WFK89[i]`, referans `COINS[3]`; `k2` = `COINS[8]/COINS[3]` |

### Kabul ölçütleri
1. Sim (6 tohum) ortalama toplam ≤ 575 dk, iyi oyuncu ≤ 251 dk, her koşu 6/6 bitirir. **Ölçüldü: 567 / 240 / 6-6.**
2. Zenith açılış süresi ≤ 30 dk. **Ölçüldü: 24,8.**
3. `para-prestij.js` 73/73 (Hatıra fiyatı `HATC` ile hesaplanır). **Ölçüldü: 73/73.**
4. Smoke tam geçer (330 kontrol), konsol temiz.
5. Kayıt sürümü ve alanları değişmez; eski kayıt açılır (smoke v49/v53 göç testleri).

### Test
- `node araclar/denge/sim.js index.html 6 v90`
- `node araclar/qa/para-prestij.js`
- `node araclar/qa/smoke.js` (surum.sh çağırır)

### Sıra
1. Yedek `yedek/index-v88.html`. 2. `WFK89` + `ac=`. 3. `HATC`. 4. `UTH`. 5. `BUILD`. 6. smoke fiyat testi. 7. sim + para-prestij. 8. belgeler. 9. `surum.sh`.

## a3 — tam şartname (a2'ye göre)

**Kapsam:** yalnız saf bölüm sayıları (`WFK89`, `HATC`, `UTH`) ve bir smoke testi. Kapsam dışı: fiyat merdiveni `PRICE`, `ITEMP`, Volatilite/Kaldıraç, Bobby/robot, ağaç, kozmetik, metinler, CSS.

**Ayrıntılar:**
- `WFK89` binde tam sayı; `ladd68` sonrası 2 anlamlı basamağa yuvarlanır (gösterilen = ödenen). 1000'den küçük değer yalnız ilgili coinin Wi-Fi'sini ucuzlatır; Volatilite ve Kaldıraç fiyatı aynı kalır. Boss coinlerde 1000 (Wi-Fi sıralı kilidi bozulmasın).
- Ember 500 → 300: v88'de Kat.1 ilk iki coin "eski fiyat" (×0,5) idi; Ember ×0,3'e iner. Pebble 500 aynen.
- `HATC` hem Hatıra yükseltmelerine (`hm`) hem Hatıra kaldıracına (`levC`) uygulanır; Eski Defter (`E.hd`) çarpanı aynen çalışır.
- `UTH` yüzdedir, `UTHK79` ×1,5 ve yumuşama `softK` aynen uygulanır.
- **Kayıt:** alan eklenmez; fiyatlar kayıttan değil `COINS` kurucusundan gelir, eski kayıt yeni fiyatı görür. Satın alınmış seviyeler korunur.
- **BigInt:** `BigInt(WFK89[i])` ile çarpılıp `1000n`'e bölünür; float yok.
- **TR/EN, RM, telefon:** görsel değişiklik yok.
- **Geri alma:** `yedek/index-v88.html` ya da `git revert`. Tek commit.
- **Açık konu (sonraki k1):** Nova duvarı = koşu 1 erken nakit. Önce sim'e `E.cash0` okumasını ekle, sonra `cash0[0]` ve Pebble gelirini ölç.

## Final değerlendirme
- a1 → a2 tutarlılığı: a1 "Nova 750, Zenith 800" diyordu; a2 sim teşhisiyle bir coin kaydırdı (Ember/Quasar/Aurora). a1'in amacı korundu, hedef coinler düzeltildi.
- Nova duvarı çözülmedi; dürüstçe "Sonra" olarak işaretlendi, nedeni ölçümle yazıldı.
- Kazanç küçük (−15 dk, %2,6) ama ölçülmüş. İyi oyuncu da 11 dk hızlandı (251 → 240); ortalama/iyi oranı 2,32 → 2,36, yani fark kapanmadı (g1 madde 3 hâlâ açık).
- Kural uyumu: oturumda tek denge değişikliği, kayıt/BigInt/tek işlem formülü dokunulmadı, tasarım aynı.
- Uygulanabilir: evet; smoke geçerse yayınlanır.
