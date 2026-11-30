# Prestij + Ekonomi v2 (v60, 2026-11-29)

Kullanıcı isteği (11-29): katalog sonunda prestij (boss'un altındaki kedi mamasını al, kediye yedir, başa dön), 4. katalog sonunda oyun biter;
prestij bonusları fiyatlarla telafi edilsin, oynanış süresi korunsun; Scritchy Scratchy gibi prestij ağacı; coin başına ortalama 8 dk;
3.–4. katalogda otomasyon sonrası "para kasılıyor, hızlanıyor" sorunu çözülsün ama otomasyon yine eğlenceli ve etkili olsun.

## 1. Akış

| Koşu (`S.pr`) | Açık kataloglar | Bitiş | Ödül |
|---|---|---|---|
| 1 (0) | Katalog 1 | Boss 1 → **kedi maması** (listede boss'un altında) → al → kediye yedir | 5 Pati + başarımlar |
| 2 (1) | Katalog 1–2 | Boss 2 → kedi maması | 7 Pati + başarımlar |
| 3 (2) | Katalog 1–3 | Boss 3 → kedi maması | 9 Pati + başarımlar |
| 4 (3) | Katalog 1–4 | Boss 4 → **final maması** → final sahnesi (`endGame`) | — |

- Mama satırı bir coin gibi açılır: aşama barı (`needF`) dolunca açılır, sonra nakitle alınır (`foodP` = boss fiyatı × 2 × fiyat çarpanı).
- Alınca çuval ekrana düşer (eski final çuvalı), kedinin kabına sürüklenir → `foodFed()` → prestij (`prestigeFeed`) ya da final.
- Prestijde pati damgası + Pati Ağacı ekranı açılır; **YENİ KOŞU** ile koşu baştan başlar (`newRun`). Kalıcı olanlar: ayarlar, toplam oyun süresi,
  prestij seviyesi, Pati, ağaç, koşu geçmişi, mağaza tanıtımları. Bilgisayar onarımı/tanıtımlar tekrar gösterilmez.
- Sayfa prestij ekranında kapanırsa (`S.pz`) yeniden açılınca ekran geri gelir.

### Ek Pati (v61)
- Her boss coin açılınca **+2 Pati** (bütün oyunda 10 boss → +20). Pati Dükkanı (kozmetik) için; ayrıntı `docs/tasarim/v61-tasarim.md`.

### Başarımlar (koşu başına, her biri +1 Pati)
- **Temiz koşu:** bu koşuda hiç likidasyon yok.
- **Boss avcısı:** boss coinde 3 kârlı tur.
- **Rekor işlem:** tek işlemde +%100 kâr.

Mama satırı alınacak Pati'yi önceden gösterir (`+N Pati`).

## 2. Pati Ağacı (Scritchy Scratchy'nin kalıcı yükseltme ağacından esinli)

Üç dal; her dalın kökü serbest, diğerleri önceki düğümü ister. Toplam maliyet 51 Pati; bütün oyunda 21–30 Pati kazanılır → ağacın yarısı-üçte ikisi alınabilir (seçim anlamlı).

| Dal | Düğüm | Seviye maliyeti | Etki |
|---|---|---|---|
| Tüccar | Keskin Göz | 1/2/3 | Senin işlemlerinin kârı +%10/sv |
| Tüccar | Stop-Loss (← Keskin Göz) | 2 | Kaldıraçlı pozisyon −%50'de otomatik satılır, likidasyon yok |
| Tüccar | Sakin Eller (← Keskin Göz) | 2/3 | Coinler her koşuda +1 volatilite seviyesiyle başlar /sv |
| Tüccar | Usta Kaldıraç (← Stop-Loss) | 4 | Kaldıraç sınırı 16x (boss hariç) |
| Otomasyon | Sadık Dost | 1 | Her koşuya Bobby ile (enerji dolu) başla |
| Otomasyon | Bobby Akademisi (← Sadık Dost) | 1/2/3 | Bobby kârı +%20/sv |
| Otomasyon | Hazır Tur (← Sadık Dost) | 2 | Her koşuya Oto-Tur açık başla |
| Otomasyon | Robot Atölyesi (← Hazır Tur) | 3/4 | Merkez + robot %30/%50 ucuz, robotlar +1/+2 doğrulukla gelir |
| Piyasa | Sermaye | 1/2/3 | Koşuya $20 / $200 / $2.000 ile başla |
| Piyasa | Şanslı Pati (← Sermaye) | 2/3 | Tepe şansı +%25/sv, çöküş şansı −%25/sv |
| Piyasa | Çöküş Sigortası (← Şanslı Pati) | 3 | Boss çöküşünde zarar en fazla %25 |
| Piyasa | Piyasa Hafızası (← Sermaye) | 4 | Önceki koşularda bitirilen kataloglarda eşikler %30 düşük |

Ağaç her an açılabilir (para plakasındaki pati düğmesi); başlangıç avantajları sonraki koşudan, diğerleri hemen geçerli.
Kod: `TREE`, `econ(pr, tree)` (saf bölüm), `treeHTML/openTree/treeClick/startPerks` (oyun).

## 3. Telafi (oynanış süresi korunur)

- Prestij seviyesi başına **kazanç +%15, zarar −%15** (kullanıcının örneği) — `econ().g/l`, `calculateTradeResult(…, m)` ile tüm aktörlere.
- Telafi 1: **mağaza fiyatları +%15/prestij** (`E.cf`, `applyCost()`: volatilite, kaldıraç, Bobby, Oto-Tur, Zaman Kapsülü, otomasyon, kemik, kapasite, mama).
- Telafi 2: **coin × koşu eşikleri** (`UTH[koşu][coin]`, `UFD[koşu]`) her koşu için ayrı kalibre edildi: ortalama oyuncu, örnek ağaç yolu (`REF` in sim.js) ile coin başına 8 dk.
  Ağacı örnek yoldan iyi kullanan oyuncu biraz hızlı, hiç kullanmayan yavaş ilerler (seçimin anlamı bu).

## 4. Ekonomi v2 — neden ve ne

Eski ekonomide ölçülen sorun (sim, ortalama oyuncu): gelirin **%99'undan fazlası Bobby**'den geliyordu (bedava işlem, zararı en fazla pozisyon kadar,
4. katalogda 1024x kaldıraç); robot+Bobby gelen 3.–4. katalogda coinler 0,4–3 dk'da açılıyordu. Eşik oranını artırmak etkisizdi (gelir üstel).

| Değişiklik | Eski | Yeni | Gerekçe |
|---|---|---|---|
| Fiyat merdiveni | katalog içi ×10–25, katalog geçişi ×200–333 | her adım ~×12,5 (`PRICE`); Kat.1 aynı | Katalog geçişinde nakit duvarı yalnız aşırı Bobby kaldıracıyla aşılıyordu |
| Bobby | 10/10/10/40 sv, 16x/32x/32x/1024x, pozisyon = coin fiyatı | 10 sv, en fazla **4x**, pozisyon **%50** | Tam eğitilmiş Bobby ≈ oyuncunun yarısı |
| Robot | 32x, pozisyon = coin fiyatı | en fazla **4x**, pozisyon **%15**; merkez Omega×2 (Kat.2 ortası) | 4 robot geç oyunda en büyük kaynak ama tek başına her şeyi yutmuyor |
| Tur başı işlem sınırı | yok (bot her dibi yakalıyordu) | Bobby sv1→10: 1→7, robot doğruluk 1→10: 2→8 (`BTM/RTM`) | Çalkantılı grafikte botlar oyuncuyu eziyor, volatilite yükseltmesi cezalandırılıyordu |
| Oyuncu kaldıraç fiyatı | Kat.1'de ×2 | tüm kataloglarda coin × hedef kaldıraç | Oyuncu kendi kaldıracına ulaşsın; süreyi eşikler belirliyor |
| Açılma eşiği | katalog başına %150/375/400/1300 | coin × koşu tablosu (sim kalibrasyonu) | Coin başına eşit ritim |
| Kedi maması/final | final = boss4 × 25.600 | koşu başına boss × 2 (+ aşama eşiği) | |

Bazı eşikler %100'ün altında (ör. Omega, Helios): orada darboğaz aşama kârı değil, yeni coine girecek **nakit** (her coin ~×12,5).

## 5. Ölçüm (araclar/denge/sim.js v2)

`node araclar/denge/sim.js index.html 8 <etiket> [koşular] [tipler]` · kalibrasyon: `--kalibre <koşu> [tur] [hedef_dk]` · `ROBOTYOK=1` robotsuz karşılaştırma.
Varsayımlar sim.js başında (insan tepki/tempo/hata, alım kararı geri ödeme ≤10 dk). Sonuçlar aşağıda (8 seed, medyan dk):

| Oyuncu | Koşu 1 (Kat.1) | Koşu 2 (Kat.1–2) | Koşu 3 (Kat.1–3) | Koşu 4 (Kat.1–4) | Toplam |
|---|---|---|---|---|---|
| Ortalama: koşu süresi | 41,7 dk | 79,0 dk | 125,2 dk | 160,1 dk | **~406 dk (~6,8 sa)** |
| Ortalama: coin başına | **8,1** | **8,0** | **7,7** | **7,9** | hedef 8 |
| İyi: coin başına | 4,0 | 4,1 | 4,1 | 4,5 | ~3,6 sa |
| Ortalama, robotsuz (`ROBOTYOK=1`): coin başına | – | – | 10,5 (+%30) | 11,1 (+%30) | otomasyon etkili |

- En uzun adımlar (ortalama): Koşu 3 Ember 10,2 (sermaye ile açılış), Koşu 4 Cosmos 9,9. En kısa: Koşu 3 Cosmos 3,8.
- Gelir payı (para cinsinden): Koşu 1 oyuncu %39 / Bobby %61; Koşu 4 oyuncu %2 / Bobby %52 / robot %45. Bobby payının çoğu boss turlarından
  (boss'ta kaldıraç yok, grafik çalkantılı); normal coinlerde oyuncu tur başına 8–10, Bobby 0,1–4 pozisyon kazanıyor.
- Eski ekonomide (aynı sim, v1): kat.3–4 coinleri 0,4–3 dk, gelirin %99'u Bobby.

## 6. Kayıt

Sürüm 50. Yeni alanlar: `pr, pati, patiT, tree, fu, rt, runs, rs, pz`. `"pr"` alanı olmayan kayıt eski sayılır: açık en yüksek katalog = koşu,
geçilmiş kataloglar için Pati, para yeni fiyat merdivenine (sınır coinin yeni/eski fiyat oranı) ölçeklenir; Bobby ve robot seviyeleri yeni sınırlara kırpılır.

## 7. Riskler / açık konular

- İnsan modeli varsayım; gerçek oyuncu testi gerekir (özellikle boss turlarında Bobby payı ve Kat.2 ortasındaki nakit duvarı).
- Toplam oyun ~6–7 saat (4 koşu, 50 coin açılışı + 4 mama). İstenirse replay koşularında hız için Piyasa Hafızası güçlendirilebilir.
- Bobby gelirinin büyük kısmı boss turlarından (boss'ta kaldıraç yok, grafik çalkantılı: Bobby'nin işi). Normal coinlerde oyuncu baskın.
