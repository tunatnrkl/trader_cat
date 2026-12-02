# v66 PROMPT — para sistemi + prestij denetiminin sonuçları, oyuncu tipine göre denge, tasarımda kalan "yapay" yerler

> Yönetici 2026-12-02. Taban: dal `claude/wizardly-cerf-wfimtx` @ `58a2569`.
> Kullanıcı (aynen): *"para sistemini prestijle birlikte test et ve yeni detaylı promt oluştur tasarımda da eksik gördüğün yerleri ekle promta"*
> Bu belge uygulayıcı için iş tanımıdır. Uygulama için kullanıcının "uygula" demesi beklenir (bu turda yalnız test + prompt istendi).

---

## ÖZET
1. **Para + prestij denetimi 73/73 geçti** (her koşu sonu → prestij → fiş → yeni koşu; BigInt, fiyatlar, Hatıra, ikram, Kestirme, final, kayıt). Bir gerçek hata bulundu ve **düzeltildi**: sıfırlama ("Yeniden Oyna", ayarlardaki "Her şeyi sıfırla") çöküyordu (`58a2569`).
2. **Asıl sorun para doğruluğu değil, oyuncu tipine göre tempo:** ortalama oyuncu 4,3 saatte bitiriyor, **temkinli oyuncu ~13 saatte** (yeni coin 19–28 dk). Gerçekçi oyuncuda 4. koşuda gelirin %95'ini Bobby ve robotlar getiriyor (oyun kendi kendini oynuyor). 1. koşuda Bobby gelirin %62–81'i.
3. Her koşu **$2 nakitle** başlıyor; Hatıra hızlı olsa da ilk dakikalar her prestijde aynı.
4. **Tasarımda kalan yapay yerler:** ana menü, ana ekrandaki büyük harfli üst başlıklar, ayarlar penceresi (oyuncuya açık test parası seçenekleri), final ekranı, dükkândaki düz düğmeler, telefonda ağaç dal sekmeleri, Otomasyon Merkezi kutucukları.
5. Ekran görüntüsü aracı eski fiyatlarla çalışıyor (fiş sahnesi oluşmuyor).

---

## 1. Değişmez kurallar
Tek dosya; kayıt anahtarı `trading-idle-save` ve formatı bozulmaz (yeni alan → varsayılanla göç); para BigInt; tek işlem formülü; saf bölüm değişikliği = sim; oturumda tek büyük denge değişikliği; TR + `I18N.en`; soluk renk, glow, emoji yasak; yeni CSS'te `!important` artmaz; `araclar/surum.sh` ile kayıt; `main`'e kayıt ve PR yalnız izinle; ağaç ≥ 3 dal, ≥ 40 düğüm (şu an tam 40).

---

## 2. Para + prestij denetimi (yapıldı, 2026-12-02)
Betik: koşu sonu durumu kurulur → `prestigeFeed()` → `runSummary()` → `newRun()`, 4 koşu + final. Sonuç **73/73**:
| Alan | Kontrol | Sonuç |
|---|---|---|
| Başlangıç | nakit BigInt, $2; bütün maliyetler BigInt > 0 (her koşu) | ✓ |
| Prestij | `pz.tot = patiOf(...)`, Pati eklenir, fiş satırları toplamı = toplam (100 / 240 / 390 / 510) | ✓ |
| Yeni koşu | `S.pr+1`, nakit ≥ `cash0`, yalnız 1. coin açık, ağaç ve Pati korunur, `E.g = 1+0,15·pr` | ✓ |
| Hatıra | bitmiş katalog yükseltmesi `c0×0,5`, yeni katalog `c0×cf`, Hatıra eşiği yeni coinden düşük (514% vs 2320% …) | ✓ |
| İkram | `ITEMP` 5M / 8T / 8Qi / 3Sp, ikram eşiği 0 | ✓ |
| Final | `endGame` Pati verir; finalde prestij yok (çift Pati yok) | ✓ |
| Ağaç | koşu içi alım hemen etkili (Kendi Emeğin `E.gP` 1 → 1,1) | ✓ |
| Kestirme | koşu 3 Katalog 1 açık, nakit ≥ $600K | ✓ |
| Kayıt | nakit `"…n"` BigInt metni | ✓ |
| Biçim | 3Sp, 8Qi, 8T, 5M | ✓ |
| Sıfırlama | **çöküyordu** (`renderStk` `S.cos` yokken) → düzeltildi, smoke 3j | ✓ |
| Konsol testleri | trade, Bobby, jackpot, prestij | ✓ |

**Gözlem (hata değil):** ikram / son boss fiyatı oranı koşu başına 25× → 133× → 400× → 469×. Süre doğru (~9 dk) ama sayı oyuncuya keyfî görünüyor → §4.4.

---

## 3. Simülasyon: oyuncu tipine göre (8/4 tohum)
| Profil | Koşu 1 | Koşu 2 | Koşu 3 | Koşu 4 | Toplam | Yeni coin | Not |
|---|---|---|---|---|---|---|---|
| iyi | 18 | 27 | 36 | 41 dk | 2,0 sa | 3–4 dk | |
| ortalama | 41 | 53 | 77 | 89 dk | 4,3 sa | 7–9 dk | hedef |
| gerçekçi | 40 | 56 | 73 | 105 dk | 4,6 sa | 8–10 dk | koşu 4 gelir payı oyuncu **%5** |
| **temkinli** | 85 | 188 | 251 | 255 dk | **13 sa** | **19–28 dk** | Bobby %44–81 |

Gelir payı (oyuncu / Bobby / robot): ortalama koşu 1 38/62/0, koşu 2 82/15/3, koşu 3 80/8/12, koşu 4 46/24/30; gerçekçi koşu 4 5/47/48.

---

## 4. EKONOMİ İŞLERİ (bu turun tek büyük denge değişikliği)
### 4.1 Yakalama mekanizması: "Piyasa yumuşar" (temkinli oyuncu)
- Bir aşamada (sonraki coin ya da ikram) **10 dakikadan fazla** kalınırsa eşik dakikada **%4** düşer, en çok **%50**'ye kadar. Saf bölümde `SOFT={t0:600,k:.04,min:.5}`; `needU/needF` geçen süreyi (`S.stT` = aşama başlangıcı, kayıtta yeni alan, varsayılan şimdi) kullanır.
- Ekranda "Sonraki hedef" satırının altında küçük not: "Piyasa yumuşuyor · −%12" (yeşil `#1FCB8F`). Oyuncu bunu ceza değil yardım olarak görür.
- İkram fiyatı da aynı kuralla düşer (`FOOD` gösterimi güncellenir).
- Hedef: temkinli toplam **≤ 7 sa**, yeni coin **≤ 14 dk**; ortalama ve iyi profil **değişmez** (onlar 10 dk'ya ulaşmadan geçer). Sim'e `S.stT` modeli eklenir.

### 4.2 Otomasyon dengesi
- **Koşu 1, Bobby ≤ %35:** Bobby'nin ilk iki seviye fiyatı ×2 ve enerji ilk koşuda 60 sn → 40 sn (`EB[0]`), ya da Bobby Katalog 1'de yalnız oyuncu bir işlem yaptıktan sonra çalışır ("Bobby seni izler" — 30 sn içinde elle işlem yoksa Bobby durur). **Önerilen:** ikincisi (oyuncuyu oyunda tutar, sayıları bozmaz).
- **Koşu 4, oyuncu ≥ %30 (gerçekçi):** robot ve Bobby **Hatıra kataloglarında** tam, **yeni katalogda** %60 verimle işlem yapar (`BTM/RTM` çarpanı `hk` gibi). Yeni içerik oyuncunun eliyle oynanır.
- Ölçüm: sim gelir payı tablosu her profil için.

### 4.3 Koşu başı nakit
- Taban başlangıç nakdi prestije göre: `CASH0=[2, 50, 1200, 30000]` $ (koşu 1–4); `ks1 Sermaye` bunun üstüne ekler (bugünkü 25/250/2500 → koşuya göre ×10'luk). Hatıra'da ilk 2–3 coin hemen açılabilsin, "kurtarma turu" ($2 ile Pebble) yalnız 1. koşuda.
- `UTH` Hatıra satırları yeniden kalibre (tekrar 2,5 dk korunur).

### 4.4 İkram hedefi görünürlüğü
- Boss açılınca ikram satırında fiyatın yanında **tahmini süre** ("~9 dk", gelir hızından; ±%20 yuvarlanır). Çok büyük oran keyfî görünmesin diye satırın alt metni: "Kedinin bu koşudaki büyük ikramı".
- Sayılar (`ITEMP`) değişmez; §4.1 yumuşaması ikrama da uygulanır.

### 4.5 Pati sonrası
Final sonrası Pati ≈ ağaç + dükkân (1750 vs 1740): her şey alınabiliyor, final sonrası Pati'nin işi yok. **Önerilen:** final sonrası Pati ile "Altın seri" (altın forma, altın kap, altın rozet; 3 ürün, 60/80/120) — dükkânda yalnız oyun bitince görünür.

---

## 5. TASARIM: kalan yapay yerler (ekran görüntüsüyle tespit, `docs/tasarim/canli/` ve 2026-12-02 tam set)
| # | Yer | Sorun | Yapılacak |
|---|---|---|---|
| D1 | Ana menü | ortada standart kart, sarı "DEVAM ET", iki düğme; atölye diliyle uyumsuz | masanın üstünde **kedi mektubu** (kraft kâğıt, tebeşir yazısı "Kedin için al-sat"), "Devam et" damgası; Ayarlar ve Prestij Merkezi ahşap tabela; logo pikselli |
| D2 | Ana ekran üst başlıkları | "SONRAKİ HEDEF", "COİN", "BOBBY ▾", "KALDIRAÇ", "TRADE-OS", "HAZIR! BAŞLA'YA BAS", "OTO-TUR AÇIK" büyük harf + geniş aralık | cümle düzeni ("Sonraki hedef", "Coin", "Bobby", "Kaldıraç", "Hazır, başla"), harf aralığı ≤ .02em; monitörde yalnız marka "TRADE-OS" büyük kalabilir |
| D3 | Ayarlar | düz anahtar listesi; **oyuncuya açık "Test parası" ve "Test modu: sınırsız para"** | test seçenekleri yalnız `?test` ile görünür; bölümler: Ses · Görünüm · Dil · Veri (sıfırla, hata kaydı, sürüm); kraft pano üstünde sekmeli kart; "Her şeyi sıfırla" kırmızı damga + onay |
| D4 | Final ekranı | genel istatistik kutuları ("Son işlemler 0", "Son işlemlerde kâr +$0") | kedinin **teşekkür mektubu** + oyunun **son fişi** (koşu süreleri, toplam Pati, en hızlı koşu, açılan coin); "Yeniden oyna" kapı tabelası; anlamsız kutular kalkar |
| D5 | Prestij Merkezi, koşu içi | altbilgi "Toplam kazanılan 300 Pati … Kapat" düz düğme | "Kapat" kapı tabelası; kara tahtada koşu içi satırlar (★ 3 · ★ 1 · sarsıntı 1/2) |
| D6 | Dükkân | "Kullan" / "Kullanılıyor" tam genişlik düz dikdörtgen; dükkânda da kara tahta "Bu koşu" (ilgisiz) | "Kullan" askı etiketi (kraft), "Kullanılıyor" kurdeleyle yeter (düğme yok); dükkânda kara tahta yerine "Rafta 12 / 45 · Senin 7" |
| D7 | Telefon ağaç | dal sekmeleri düz çerçeveli kutular | ahşap dal tabelaları (dal rengi şerit), seçili olan öne |
| D8 | Otomasyon Merkezi | kutucuklarda büyük boş alan, küçük grafik; "+1 ROBOT EKLE" düz yazı | robot sol üstte büyük (64 px), sağda doğruluk ve kaldıraç pipleri; grafik kutunun %70'i; boş kutu "Robot yuvası" çizimi (raf + priz) |
| D9 | İkram açılış kartı | grafiğin ortasını kapatan genel kart | masaya doğru düşen ikram animasyonu + üstte kısa şerit; grafiği kapatmaz |
| D10 | Ekran görüntüsü aracı | `araclar/qa/v62-ekran.js` sahne 11–14 eski fiyat ($3M < $5M) → fiş sahnesi oluşmuyor | senaryolarda nakit `ITEMP`'e göre (`ITEMP[r]*2n`); her sahne sonunda beklenen öğe yoksa "KALDI" |

**Kontrol listesi (bütün ekranlar):** büyük harf + geniş harf aralıklı başlık yok (marka hariç); hap rozet yok; aynı yarıçaplı düz kart dizisi yok; her devre dışı düğmenin nedeni yazılı.

---

## 6. Çalışma sırası
1. D10 (araç) → tam ekran seti "önce".
2. §4.1 yumuşama + sim modeli → temkinli profil hedefi.
3. §4.2 Bobby/robot → gelir payı hedefleri. 4. §4.3 nakit → Hatıra kalibre. (2–4 tek denge değişikliği; önce yedek; sonra `--kalibre` 0–3 ve 4 profil doğrulama.)
5. §4.4 ikram tahmini süre. 6. D2 başlıklar. 7. D3 ayarlar. 8. D1 menü. 9. D4 final. 10. D5–D9. 11. §4.5 Altın seri.
12. Smoke + para denetimi betiği (`araclar/qa/para-prestij.js` olarak repoya alınır, smoke'tan çağrılır) + ekran seti "sonra" + belge `docs/tasarim/v66-tasarim.md`.

## 7. Kabul
| Ölçüt | Hedef |
|---|---|
| Ortalama toplam | 4,0–4,6 sa (değişmez) |
| Temkinli toplam | ≤ 7 sa; yeni coin ≤ 14 dk |
| Koşu 1 Bobby payı (ortalama) | ≤ %35 |
| Koşu 4 oyuncu payı (gerçekçi) | ≥ %30 |
| Para denetimi | 73/73 + yeni kontroller (yumuşama, nakit tabanı) |
| Smoke | tam geçer; ekran setinde 26 × 2 sahne doğru içerikte |
| Tasarım | §5 kontrol listesi tüm ekranlarda |

---

## EK 1 — Oyunun başlangıcı ve masa (kullanıcı, 2026-12-02, bu turda eklendi)
> *"oyuna baştan başlarken bilgisayar ekranı bozukkenki bozulmuş animasyonunu değiştir ve mağaza açılınca volatileyle alakalı eğitim görselleri olsun interaktif. para 0 ın altına düşünce kedi desin ki 'bu seferlik benden' ve mama ücretsiz olsun. ilk mamayı yedirince kediye coin yani soldaki katalog ekranı açılsın ve bununla ilgili ekrana bir şey gelsin katalog gibi ona tıklayınca katalog kısmı açılsın soldaki. bilgisayarı tamir ettirmesi 4 dolar olsun ve ekranın üzerinde tamir et çıksın kalan ekran bozuk olsun yine. ayrıca masanın üzerindeki lamba masanın tam üzerinde değil boşluk olmasın kedi maması da aynı şekilde ve kedi mamasının tasarımını tekrar değiştir. lambaya tıklayınca açılıp kapansın lamba … kedinin gözleri birbirine biraz daha yakın olsun"*

| # | İstek | Yapılacak (kısa) |
|---|---|---|
| B1 | Bozuk ekran animasyonu yenilensin | Yeni oyunda monitör "bozuk": sabit karıncalanma yerine yavaş yatay kayma çizgileri + arada bir kısa sinyal sıçraması (2–3 sn'de bir), renk koyu lacivert/gri, glow yok; hareketi azalt açıkken durağan. |
| B2 | Tamir 4 $ | Bozuk ekranın **ortasında** "Tamir et · $4" düğmesi; ekranın geri kalanı bozuk görünmeye devam eder. $4 olunca düğme altın, öncesinde "$X gerek". |
| B3 | Para 0'ın altına düşerse | Nakit $0'a inince kedi balonu: **"Bu seferlik benden"**; o sırada mama dökme **ücretsiz** (bir kez, sonra normal). |
| B4 | İlk mama → katalog | Kedi ilk mamayı yiyince sol panel (katalog) açılır; ekrana katalog biçiminde bir kart düşer ("Katalog 1 açıldı"), karta dokununca sol katalog bölümü öne gelir/vurgulanır. |
| B5 | Mağaza açılınca volatilite eğitimi (etkileşimli) | Mağaza ilk açıldığında 3 adımlı etkileşimli kart: (1) aynı coinin sert ve sakin grafiği yan yana, kaydırıcıyla volatilite seviyesi değişir; (2) "dipten al, tepeden sat" — oyuncu küçük grafikte dibe dokunur; (3) "Volatilite yükseltmesi grafiği sakinleştirir" + ilk yükseltmeyi göster. Atlanabilir, ayarlardan tekrar açılır. |
| B6 | Lamba masanın tam üstünde | Lamba tabanı masa çizgisinde (852), arada boşluk yok. |
| B7 | Kedi maması masanın tam üstünde + yeni tasarım | Paket içeriği masa çizgisinde; paket yeniden çizilir (ör. kraft kâğıt torba, kıvrık ağız, önünde balık/kedi silüeti, kenarında birkaç mama tanesi); mevcut kırmızı kese kalkar. |
| B8 | Lambaya tıklayınca aç/kapa | Tıklayınca lamba ışığı (oda ışık katmanı + abajur içi) yanar/söner; durum kayıtta (`S.set.lamp`, varsayılan açık). |
| B9 | Kedinin gözleri biraz daha yakın | Göz aralığı 7 → 5 sanat pikseli (`eye(hx-8,…)`, `eye(hx+3,…)`), gözlük kıyafeti de. |

Sıra: B9, B6, B7, B8 (masa) → B1, B2, B3, B4 (açılış akışı) → B5 (eğitim). Her biri smoke ile; açılış akışı için gerçek tıklama testi (yeni oyun → tamir → mama → katalog kartı → katalog).
