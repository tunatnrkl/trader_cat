# v67b şartnamesi: volatilite seviyesi düzeltmesi

Tarih: 2026-12-04. Kaynak: kullanıcı düzeltmesi. 5cb80f5'teki volatilite değişikliği yanlış; bu şartname onu düzeltir.

## Kural (kullanıcı)
- Yalnız **her kataloğun 1. coinine** (Pebble, Quasar, Aurora, Eclipse) **bir seviye eklenir**.
- Yeni seviye en başa gelir. Dönüm sayısı, eski seviyelerin **en fazla dönümlü olanının 2 katıdır**: 32 → **64**.
- Oyun bu coinlerde yeni 1. seviyeden (64 dönüm) başlar.
- Yeni seviyeyi geçmenin fiyatı (1 → 2) **coin fiyatının 2/5'i**.
- **Diğer seviyelerin fiyatları ve etkileri değişmez:** d6b0adc'deki değerler aynen korunur, yalnız bir sıra kayar.

## 5cb80f5'te yanlış olan
| Coin | Yanlış olan |
|---|---|
| Pebble | Seviye eklenmedi, `[32,16,8]` kaldı. Eski 32→16 fiyatı ($3,70) silinip yerine $4 kondu. |
| Quasar, Aurora, Eclipse | Yeni seviye 64 ve fiyatlar doğru, ama Pebble ile tutarsız. |

## Doğru tablo
| Coin (fiyat) | Dönüm | 1→2 (yeni) | 2→3 (eski 1. fiyat) | 3→4 (eski 2. fiyat) |
|---|---|---|---|---|
| Pebble ($10) | 64 → 32 → 16 → 8 | $4 | $3,70 | $9,26 |
| Quasar ($2,5M) | 64 → 32 → 16 → 8 | $1M | $2,5M | $6,25M |
| Aurora ($800B) | 64 → 32 → 16 → 8 | $320B | $800B | $2T |
| Eclipse ($250Qa) | 64 → 32 → 16 → 8 | $100Qa | $250Qa | $625Qa |

Diğer 16 coin (Ember, …, boss'lar) hiç değişmez.

Not: Pebble'da yeni seviye ($4), sonraki seviyeden ($3,70) pahalı. Kullanıcının kuralı "coin fiyatının 2/5'i" olduğu için böyle bırakılır.

## Kod
- **Fiyatlar** (saf bölüm, `COINS` kurulumu), 1. coin:
  - `costs=[PP*2n/5n].concat(VCM.slice(0,2).map(m=>PP*m/(k===0?27n:10n)))`, `max=4`.
  - Diğer coinler d6b0adc'deki gibi kalır.
- **Dönüm sırası:** `VSEQ=i=>i%5===4?[64]:i%5===0?[64,32,16,8]:[64,32,16,8]`. Yani 1. coin ve normal coin aynı dizi, boss `[64]`.
- **Etki:** `genK` içinde kaydırma bütün 1. coinlere uygulanır (`ci%5===0`, Pebble dahil): `cl=Math.max(1,cl-1)`.
  - Böylece eski seviyelerin grafik etkisi (dönüm + `mq/cq`) bire bir aynı kalır.
- **Başlangıç:**
  - `defS` `cl:COINS.map(()=>1)` olarak kalır (Pebble artık 64'ten başlar; eskiden 16'dan başlıyordu).
  - Ağaçtaki başlangıç seviyesi bonusu (`E.cl0`) eskisiyle aynı dönümden başlatsın: 1. coinlerde `Math.min(max, 2+E.cl0)`, diğerlerinde `1+E.cl0`. Pebble'da eskiden `2+cl0` idi; bu, aynı dönüm sayısına denk gelir.
- **Kayıt göçü** (`loadSave`, ham `j` üzerinden, bir kez, idempotent):
  - Kayıtta `vm67` yoksa (v67 öncesi): `S.cl[0,5,10,15]` +1. Eski Pebble 2. seviye (16) yeni 3. seviyedir; Kat.2–4 de aynı.
  - Kayıtta `vm67` var, `vm68` yoksa (5cb80f5 kaydı): yalnız `S.cl[0]` +1. Kat.2–4 zaten doğru dizide.
  - Sonra `S.vm68=1`. `defS`'e `vm68:1` eklenir. `newRun`/`resetAll` sarmalayıcıları bozulmaz.
  - Tavan: `Math.min(COINS[i].max, …)`.
- **Eğitim:** `VTN=[64,32,16,8]` doğru, değişmez. 2. adımdaki fiyat `c.costs[cl-1]` tablodan otomatik gelir.
- **Sim:** `araclar/denge/sim.js` başlangıç seviyesi aynı kurala uyar (1. coinlerde `2+cl0`, diğerlerinde `1+cl0`, `cl0=0` iken 1).

## Ölçüm ve kabul
- `node araclar/denge/sim.js index.html 8 v67b 0,1,2,3 ortalama`
- **Risk:** Pebble 16 yerine 64 dönümden başlıyor, ilk dakikalar zorlaşır. Sonuç kullanıcıya rakamla bildirilir; başka denge değişikliği yapılmaz.
- **Smoke** (v67 kontrolleri güncellenir):
  - 4 adet 1. coinde `max=4` ve `VSEQ` `[64,32,16,8]`.
  - Fiyatlar tablodaki gibi; Pebble `costs[1]` = $3,70 ve `costs[2]` = $9,26.
  - Diğer 16 coinin `costs` dizisi d6b0adc ile bire bir aynı.
  - Göç iki durum için: v67 öncesi kayıt ve 5cb80f5 kaydı.
- Eski kayıt açılır, konsol temiz, TR/EN taşma yok.

## Ek: açılış kartları (kullanıcı 2026-12-04: "en başta kataloğa tıklayınca coin kataloğu açılmıyor, mağaza kendi kendine açılıyor")
Gözlem:
- 5cb80f5 ile katalog kartı bu 4 akışta çalıştı: masaüstü ve telefon boyutu, temiz kayıt, "Yeniden oyna" sonrası.
  - Gerçek tıklamayla mama sürüklendi → kart çıktı → karta dokunuldu → sol katalog açıldı.
- d6b0adc'de bu hata vardı: bilgisayar bozukken katalog gizli kalıyordu. Oyuncu eski sürümü görüyor olabilir.
- Canlı site (`main`) v64'tür (`BUILD 'v64 · 2527b0a+'`); orada katalog kartı hiç yok.
- Mağaza kartı henüz yok. Mağaza tamirden sonra kendiliğinden açılıyor.

Yapılacak:
1. **Sürüm etiketi:**
   - `BUILD`, kayıt sırasında `surum.sh` tarafından gerçek commit kısaltmasıyla güncellensin (bugün "v64 · d6b0adc+" diye eskimiş).
   - Etiket ana menüde küçük yazıyla görünsün. Oyuncu hangi sürümü oynadığını görsün.
2. **Katalog kartı sağlamlaştırma:**
   - Kart `#sil` odak katmanının üstünde kalsın ya da odak katmanı açıkken kart beklesin.
   - Karta dokunmak her durumda kataloğu açsın: dokunma, tıklama, ve pointerup ile click gelmezse yedek olarak pointerup.
   - Kart 10 saniye içinde açılmazsa üstünde nabız olsun.
   - Kart çıktıktan sonra sol panele dokunmak da kataloğu açsın.
3. **Mağaza kartı (v67-prompt §3):**
   - Tamirden sonra mağaza kendiliğinden açılmaz. Sağ panelin yerinde "Yeni: Mağaza" kartı çıkar; dokununca açılır.
   - Volatilite eğitimi ondan sonra gelir.
   - Kayıt: `S.shop67`; eski kayıtta `shopOn=1` ise 1 sayılır.
4. **Smoke:** gerçek fare ve dokunma ile iki akış:
   - mama → katalog kartı → katalog görünür;
   - tamir → mağaza kartı → mağaza görünür.
