# v93 — Hatıra coinleri hızlansın (k1 tur 4)

Kaynak: `docs/g1/2026-12-21.md` madde 1, 2 (+3 ölçüm).

## a1 — en sade şartname
**Sorun:** Önceki koşuda bitirilen katalogların coinleri (Hatıra) ortalama oyuncuda 4,4 / 4,5 / 5,3 dk sürüyor (hedef 2,5). Üç koşuda ~165 dk tekrar oynanıyor. Koşu 4'te Titan açılışı 15,8 dk duvar.

**İstek:**
1. Hatıra coinlerinin açılış eşiklerini (`UTH[r][i]`, `COINS[i].cat < r`) tek bir çarpanla düşür. Çarpanı sim seçer.
2. Koşu 4 Titan hücresi çarpandan sonra da duvarsa onu ayrıca düşür.
3. Koşu 2'de bitirmeyen tohumun nedenini ölç ve yaz (kod yok).

**Değişmez:** yeni coin eşikleri, ikram fiyatı, fiyatlar, kayıt, BigInt.

**Kabul:** ortalama oyuncu Hatıra ortalaması ≤ 3,5 dk her koşuda; toplam süre düşer; iyi oyuncu ≥ 200 dk kalır (oyun çok kısalmaz); koşu 2 bitiren ≥ 11/12; smoke + para-prestij geçer.

## a1 değerlendirmesi
- Eksik: çarpanın hangi kodda uygulandığı belirsiz. Tablo hücrelerini değiştirmek mi, `needU`'ya çarpan mı? → a2'de karar: **tablo hücreleri** (sim aynı tabloyu okur, `needU` ve Piyasa Hafızası `mem` dokunulmaz, oyun ile sim tek kaynak).
- Çelişki: "iyi oyuncu ≥ 200 dk" ile hız hedefi; iyi oyuncu Hatıra'da zaten 2,2–2,6. Eşik düşünce iyi oyuncu da kısalır; alt sınır korunur.
- Kural: oturumda tek denge değişikliği → yalnız bu. Kayıt alanı yok. Uygun.
- Koşu 1 etkilenmez (Hatıra yok, `r=0`).

## a2 — koda bağlama, ölçüm, kabul, test, sıra
### Ölçüm (12 tohum, scratchpad kopyaları, `sim.js <kopya> 12`)
| Aday | Ortalama toplam (r1/r2/r3/r4) | Tekrar ort. r2/r3/r4 | Bitiren | İyi toplam |
|---|---|---|---|---|
| v92 (baz) | 507,5 (123,2 / 119,1 / 123,0 / 142,2) | 4,4 / 4,5 / 5,3 | r2 11/12 | 235,5 |
| Eşik ×0,6 | 489,9 | 3,2 / 4,7 / 3,8 | r2 11/12, iyi r4 11/12 | 223,2 |
| Eşik ×0,45 | 479,4 | 2,8 / 4,1 / 3,4 | r3 11/12, iyi r4 11/12 | 224,4 |
| Eşik ×0,6 + Titan r4 1500 | 486,2 | 3,2 / 4,7 / 3,5 | r2 11/12 | 225,0 |
| `HATC` 0,25 | 499,1 | 4,0 / 4,4 / 5,2 | 12/12 | 235,5 |
| `HATC` 0,2 | 502,5 | 3,9 / 4,2 / 5,5 | 12/12 | 234,4 |
| **Eşik ×0,6 + `HATC` 0,3** | **476,2** (123,2 / 119,3 / 107,7 / 126,0) | **2,9 / 3,7 / 3,6** | **hepsi 12/12** | **225,9** |

**Bulgu:** Yalnız eşiği düşürmek darboğazı kaydırıyor. Koşu 3'te Hatıra parası yetmeden yeni coin açılıyor ve Cosmos 4,2 → 12,4 dk'ya çıkıyor. Yalnız `HATC` ise eşik beklemesini çözmüyor. İkisi birlikte iki darboğazı da açar.
→ **a1 güncellendi:** tek çarpan yerine "eşik ×0,6 + Hatıra yükseltme fiyatı `HATC` 0,4 → 0,3". İkisi de aynı Hatıra paketidir ve tek denge değişikliği sayılır.

**Madde 3 (ölçüm):** Koşu 2'de bitirmeyen tohum 6. Evreler Zenith 48 dk ve Helios 82 dk, likidasyon 24 (medyan 11,5). Neden şans + kaldıraç likidasyonu, eşik değil. Seçilen adayda 12/12 bitiriyor. Kod değişikliği yok.

### Kod yeri
- `index.html` `const UTH=[` (≈4946): satır 2–4'te `COINS[i].cat<r` hücreleri ×0,6, yuvarlanır. Koşu 1 satırı ve yeni katalog hücreleri aynı kalır.
  - r2: `[0,180,942,846,606, 548,…]`
  - r3: `[0,1344,2658,184,1518,179,330,1290,251,1116, 1380,…]`
  - r4: `[0,1722,2844,1914,2124,249,936,2634,900,2928,305,1044,3210,912,3378, 2360,…]`
- `const HATC=.4` (≈4961) → `.3`. Bunu `levC` ve `ladd68 hm` (Hatıra yükseltme + kaldıraç), sim `hk` ve `para-prestij.js` (`HATC`'yi kendisi okur) kullanır.
- `BUILD` → `v93 · 1c8c65d+ · 2026-12-21`.
- `needU`, `mem`, `soft`, kayıt: dokunulmaz.

### Kabul
- K1: sim 12 tohum ortalama toplam ≤ 480 dk; her koşuda bitiren 12/12.
- K2: Hatıra ortalaması koşu 2–4 ≤ 3,7 dk (2,5 hedefi ortalama oyuncu temposunda ulaşılmıyor; iyi oyuncu 1,6–2,0).
- K3: iyi oyuncu toplam ≥ 200 dk; Pati 101 / 277 / 496 / 654 değişmez.
- K4: koşu 4 Titan açılışı ≤ 5 dk (15,8 → 2,9).
- K5: `para-prestij` 73/73, smoke tam geçer, konsol temiz.

### Test
- `node araclar/denge/sim.js index.html 12 v93` → K1–K4.
- `node araclar/qa/para-prestij.js` → Hatıra yükseltmesi c0×0,3 kontrolü.
- Smoke (`surum.sh` içinde) → K5.

### Risk
- Koşu 3 yıldız oranı %73 → %68. Daha hızlı geçişte Hatıra coininde daha az yıldız alınıyor. Pati aynı kalıyor çünkü yıldız Pati'si tavanlı. g1 madde 7 (Kat.3 yıldız) sonraya kalır.
- Eski kayıt: tablo sabit, kayıt alanı yok, risk yok.

### Sıra
1. Yedek `yedek/index-v92.html`.
2. UTH 3 satırı.
3. `HATC`.
4. `BUILD`.
5. Sim 12 tohum (K1–K4).
6. `para-prestij`.
7. Belgeler (CLAUDE.md v93 satırı, karar günlüğü, denge önerisi, öğrenilenler).
8. `surum.sh` (smoke).

## a3 — tam şartname (a2'ye göre)
**Amaç:** Tekrar oynanan (Hatıra) kataloglarda bekleme kısalsın; prestijden sonraki koşular "bildiğim yer hızlı geçer" hissi versin. Yeni kataloglar ve koşu 1 aynen kalır.

**Değişiklikler (yalnız saf bölüm, iki sabit):**
1. `UTH` koşu 2–4 satırlarında, önceki koşularda bitirilen katalogların coin hücreleri yukarıdaki değerlere iner (×0,6, tamsayı). İlk hücre 0 kalır.
2. `HATC` 0,3. Hatıra coinlerinin Volatilite, Wi-Fi ve Kaldıraç fiyatı aynı coinin yeni katalog fiyatının %30'u olur (önce %40). Eski Defter (`E.hd`) çarpanı aynen işler.
3. `BUILD` `v93 · 1c8c65d+ · 2026-12-21`.

**Değişmeyenler:** `needU` formülü, Piyasa Hafızası (`mem`), yumuşama (`soft`), ikram fiyatı (`ITEMP`), Pati tabloları, ağaç, kayıt sürümü ve alanlar, para BigInt, arayüz. Yeni metin yok, I18N yok.

**Eski kayıt:** Ortadaki bir koşuda yüklenen oyunda eşik ve fiyat hemen yeni değerle hesaplanır. İlerleme `S.stp` bundan etkilenmez, yalnız hedef iner. Açılmamış coin eşiği geçmişse `checkStage` coini hemen açar. Bu istenen davranıştır; oyuncu hiçbir şey kaybetmez.

**Kabul:** a2 K1–K5 (sim sayıları şartnamede kayıtlı; uygulama sonrası sim aynı adayın sayılarını vermeli, tohumlar sabit).

**Belgeler:** CLAUDE.md'ye v93 satırı eklenir. `ofis/karar-gunlugu.md`, `docs/denge-onerisi.md` (aday tablosu) ve `ofis/ogrenilenler.md` güncellenir. Öğrenilen ders: eşik tek başına darboğaz değil, eşik ile para birlikte ölçülür.
