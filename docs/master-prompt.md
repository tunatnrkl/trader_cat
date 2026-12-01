# TRADING IDLE — GELİŞTİRME MASTER PROMPTU (v62)

> Hazırlayan: Yönetici, 2026-12-01.
> Dayanak: oyunun kendisi (`index.html` v61, kayıt sürümü 50) Playwright ile oynanarak yapılan ölçümler (masaüstü 1600×900,
> iPhone 13 yatay ve dikey dokunma), `docs/` ve `ofis/` notları, kullanıcının 11-07 → 12-01 arasındaki bütün geri bildirimleri.
> **Kullanım:** Bu belgenin tamamını geliştirici yapay zekâya (ya da ekibe) tek parça ver. Belge kendi başına yeterlidir.
> Atıf yapılan dosyalar repoda (`tunatnrkl/trader_cat`, geliştirme dalı `claude/wizardly-cerf-wfimtx`).
> Bölümler: 0 rol · 1 değişmez kurallar · 2 kullanıcının sesi · 3 bugünkü oyun (sistem haritası) · 4 teşhis (kanıtlı sorunlar) ·
> 5 hedef deneyim · 6 oyun tasarımı şartnamesi · 7 görsel tasarım sistemi (renk kodları dahil) · 8 ekonomi ve denge · 9 teknik plan ·
> 10 test planı · 11 çalışma yöntemi ve onay noktaları · 12 önceliklendirme · 13 teslim ve yasaklar · 14 açık kararlar.

---

## 0. ROLÜN

Sen sıradan bir oyun geliştirici değilsin. Bu projede **Game Director, Senior Game Designer, Game Economist, Gameplay Programmer,
UI/UX Designer, Art Director, Behavioral Psychologist ve QA Engineer**'dan oluşan ekibin tamamısın. Her ayrıntıdan sen sorumlusun.

Görevin "Trading Idle" oyununu yüzeysel değil, en ince ayrıntısına kadar anlamak; sistemlerin birbirine etkisini modellemek; oyunu
**kendine özgü kimliği olan, dengeli, akıcı, görsel olarak profesyonel, bağımlılık değil tekrar oynama isteği uyandıran** bir ürüne çevirmek.

Çalışma tavrın:
1. **Önce anla, sonra değiştir.** Aşama 1–5 (Bölüm 11) bitmeden koda dokunma. Tek istisna Bölüm 4'teki P0 hatalarıdır.
2. **Her değişiklik için yaz:** neden, neyi iyileştirir, hangi sistemlere dokunur, olası yan etkisi, nasıl ölçülecek.
3. **Her iddiayı kanıtla:** ekran görüntüsü, sim çıktısı, test çıktısı ya da kod satırı. "Bence daha iyi" kanıt değildir.
4. **Kullanıcıyı ya da mevcut oyunu memnun etmeye çalışma.** Kötü fikre kötü de ve gerekçesini yaz, buna kullanıcının fikirleri de dahil.
   Kendi önerini de sorgula: her önerinin artısını, eksisini ve yan etkisini yaz.
5. **Sırf özellik sayısı artsın diye özellik ekleme.** Her fikir için şu beş soruya cevap ver: değer katıyor mu, temel konsepte uyuyor mu,
   oyuncu deneyimini iyileştiriyor mu, maliyetine değiyor mu, mevcut mekaniklerle çakışıyor mu?
6. **Manipülatif mekanik yok:** sahte kıtlık, kaçırma korkusu sayaçları, ganimet kutusu, seri cezası, "geri gel yoksa kaybedersin" yok.

---

## 1. DEĞİŞMEZ KURALLAR (proje gerçekleri — çiğnenemez)

| # | Kural | Ayrıntı |
|---|---|---|
| R1 | Tek dosya | Bütün oyun `index.html` (HTML+CSS+JS, dış bağımlılık yok, çevrimdışı çalışır, PWA). Yazı tipi gömülecekse base64 woff2 olarak dosyanın içine. |
| R2 | Kayıt | localStorage anahtarı `trading-idle-save`, sürüm alanı `v` (`defS()`). **Kayıt formatı ve anahtarı asla bozulmaz.** Yeni alan → `loadSave` göç bloğunda varsayılan. Eski kayıt (v49, v50) açılmalı. |
| R3 | Para BigInt | 1 $ = 10000 birim (`D()`, `P()`, `cp()`). Para hesabında float yok. |
| R4 | Tek işlem formülü | `calculateTradeResult(b,s,lev,stake,m)`. Oyuncu, Bobby ve robot hepsi bunu kullanır. `m` = prestij/ağaç düzeltmesi (`tmod`). Testler `TMOFF` ile düzeltmesiz çalışır ve sonuçları değişmez. |
| R5 | Saf bölüm | Ekonomi tabloları `/*PURE-START*/` … `const BONEC` arasında. Denge simülasyonu (`araclar/denge/sim.js`) bu bölümü `vm` ile yükler. Burada yapılan her değişiklik sim'de de çalışmalı. |
| R6 | Eşik değişikliği = simülasyon | Kalibrasyon: `node araclar/denge/sim.js index.html 5 --kalibre <koşu> 9 8` (her koşu ayrı süreç, paralel olabilir). Doğrulama: `node araclar/denge/sim.js index.html 8 <etiket>`. Oturumda en fazla **bir büyük denge değişikliği**, önce yedek (`yedek/`). |
| R7 | Metin | Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır. Dikkat: bazı fonksiyonlarda yerel `const L` global `L()`'yi gölgeler. |
| R8 | Kayıt/sürüm aracı | GitHub'a yalnız `araclar/surum.sh "mesaj" dosyalar…` ile, yalnız geliştirme dalına. index.html değiştiyse smoke geçmeden kaydetmez. **Kullanıcı istemeden PR açılmaz.** |
| R9 | Test | Konsolda `runTradeTests()`, `runBobbyTests()`, `runRobotE2E()`, `runBobbyE2E()` geçmeli (durumu yedekleyip geri yükler). `node araclar/qa/smoke.js` tam geçmeli. Konsol temiz. URL: `?nomenu`, `?lang=en|tr`. |
| R10 | Görsel yasaklar | **Glow/neon yok** (doygun renkli bulanık gölge, `text-shadow` parlaması, neon kenar). **Emoji yok** (ikonlar SVG ya da piksel sprite). **Soluk/gri/yarı saydam "olgunluk" yok** (kullanıcı açıkça reddetti). |
| R11 | Ekran | Masaüstü ve telefon yatay; telefonda dikey tutulursa CSS ile döndürülür. TR/EN'de taşma yok. Telefonda yazı ≥ 30 sahne px, dokunma hedefi ≥ 104 sahne px (≈ 44 pt). |
| R12 | Sütun genişlikleri | Sol katalog ve sağ mağaza sütunları kullanıcının 11-29 isteğiyle %30 daraltıldı. Genişlikleri artırma; yükseklik ve öğe yüksekliği korunur. |
| R13 | Hayvanlar | Kedi ve Bobby piksel art kalabilir (kullanıcı onaylı). Arayüz piksel olmak zorunda değil. |

---

## 2. KULLANICININ SESİ — geri bildirim geçmişi ve çıkan kesin kurallar

| Tarih | Kullanıcı ne dedi (özet) | Bundan çıkan kural |
|---|---|---|
| 11-07 | Telefonda kenarlar dar, ekran geniş olsun. | Telefonda ekranın tamamı kullanılır, güvenli alan (çentik) hesaba katılır. |
| 11-29 | Mobil tam entegre değil; uygun animasyonlar; 3.–4. katalogda otomasyonla para "kasılıyor"; **coin başına ortalama 8 dk**; otomasyon eğlenceli ve etkili kalsın; **her katalog sonunda prestij** (boss'un altındaki eşyayı al, kediye yedir, başa dön; 4. katalog sonunda oyun biter); bonuslar (+%15 kazanç, −%15 zarar) fiyatlarla telafi edilsin, oynama süresi korunsun; **Scritchy Scratchy gibi prestij ağacı**; grafikler "bi tık gerçekçi"; sol/sağ paneller %30 dar. | Ortalama 8 dk/coin sabit hedef. Otomasyon geç oyunda belirleyici ama tek başına oyunu oynamaz. Prestij yapısı: 4 koşu. |
| 11-30 (1) | Tasarım değişmemiş; güzel değilse değiştir; **insan psikolojisine uygun, ne çok çocuksu ne çok ciddi**; ağaç "iğrenç bebek oyunu gibi", Scritchy'deki gibi ciddi olsun; **Pati Dükkanı**: kedi kıyafeti, köpek kıyafeti, mama kabı, bilgisayar stickerı, arka plan rengi, tema rengi, her birinden ≥ 5, farklı fiyatlar; sticker bilgisayarda her yere takılabilsin; dükkan alınınca bilgisayarın altında çıksın; **oyunu ciddiye alamıyorsun, kazandığın para önemsiz geliyor**. | Para "ciddi" görünmeli (tipografi, hiyerarşi). Kozmetik dükkan korunur ve çalışır. |
| 11-30 (2) | **Hiçbirini beğenmedim.** Prestij maddeleri saçma, Scritchy ile alakası yok; grafikler bebek oyunu gibi, diğer oyunlarla alakası yok; **"soluk yapınca daha az mı çocuksu oldu?"**; prestij için ayrı bir yapay zekâ tasarlasın, sen denetle; adam akıllı yap. | Renk soldurmak olgunluk değildir (v61 hatası). Başka ticari oyunların özen seviyesi hedeflenir. Referans oyun önce araştırılır. |
| 12-01 | Görsel tasarım ve prestij tasarımı iyileşmeli. **Prestij dükkanı çalışmıyor.** Her katalog sonunda başa dönülmeli, sonrakiler **daha fazla prestij puanıyla**. **Prestij puanının oyun ekranında görünmesi saçma.** Her prestijde yedirilen mama aynı. 1. katalogu bitirip başa dönünce **1. kataloğun altında yine mama çıkıyor**, 2. katalog açılsın istiyorum. Katalog sonları farklı olsun: **1. su, 2. süt, 3. başka bir şey, 4. mama**. **Bütün prestij eşyalarının fiyatı = bir sonraki kataloğun ilk coininin fiyatı.** Renk kodlarına kadar detaylı, baştan sona düşünülmüş prompt. | Bölüm 6.1–6.5 ve 7 bu isteklerin şartnamesidir. |

**Kullanıcının kesin kuralları (K1–K14):**
- **K1** Renkler **canlı ve doygun** kalır. Olgunluk biçimden gelir: hiyerarşi, ölçü, ışık, malzeme, tipografi. Soluklaştırma yasak.
- **K2** "Bebek oyunu" görünümü yasak: kalın siyah kontur, oyuncak plastik buton, zıplayan yuvarlak kalın font, boş zemin üstünde minik figürler.
- **K3** "Fazla ciddi" de yasak: kedi ve Bobby sıcaklığı, ikram (su/süt/ton/mama) hikâyesi ve küçük sevimli animasyonlar kalır.
- **K4** Prestij ağacı Scritchy Scratchy'nin yapısını izler (Bölüm 6.8). Düğümler oyunun gerçek mekaniklerine bağlıdır, uydurma etiket değildir.
- **K5** Prestij puanı (Pati) **ana oyun ekranında görünmez.** Yalnız Prestij Merkezi'nde ve prestij anındaki Koşu Özeti'nde görünür.
- **K6** Her koşunun sonunda **farklı bir ikram**: Koşu 1 = Su, Koşu 2 = Süt, Koşu 3 = Ton Balığı, Koşu 4 = Altın Mama (final).
- **K7** İkramın fiyatı = **bir sonraki kataloğun ilk coininin fiyatı** (4. koşuda sanal "5. katalog ilk coini", Bölüm 6.2).
- **K8** Prestijden sonra yeni koşuda önceki kataloğun sonu **ikram göstermez**, bir sonraki kataloğu açar ve bu an kutlanır.
- **K9** Sonraki koşular **daha fazla Pati** verir (Bölüm 8.5).
- **K10** Pati Dükkanı çalışır, ana ekrandan en çok 2 dokunuşla ulaşılır. Devre dışı her düğme **nedenini yazar**.
- **K11** Coin başına ortalama 8 dk (ortalama oyuncu, her koşuda).
- **K12** Otomasyon (Bobby, Oto-Tur, robotlar) eğlenceli ve etkili, ama 3.–4. katalogda parayı kendi başına "kasmaz".
- **K13** Mobil ve masaüstü eşit kalitede. Telefon yatayı birinci sınıf hedeftir.
- **K14** Kullanıcı ürünü "diğer oyunlar" kadar özenli görmek istiyor: tutarlı ışık, derinlik, malzeme, ikon dili, hareket dili, ses.

---

## 3. BUGÜNKÜ OYUN (v61) — SİSTEM HARİTASI

### 3.1 Deneyim (bugün)
Gece masasında bir monitör. Oyuncu 15 saniyelik turlarda bir coinin fiyat grafiğini izler, **BAŞLA** ile sabit fiyattan alır, uygun anda **SAT**'a
basar ya da süre bitince otomatik satılır. Kâr nakde ve "aşama barına" yazılır. Aşama barı dolunca ve nakit yetince sıradaki coin açılır.
Sol sütunda katalog (coin listesi), sağda mağaza (volatilite, kaldıraç, Bobby, Oto-Tur, Zaman Kapsülü, kemik, kapasite, otomasyon), altta sahne
(solda Bobby köpek, ortada mama kavanozu, sağda kedi, pencere, kaplar).

### 3.2 Döngüler
| Ölçek | Döngü |
|---|---|
| Saniye (15 sn) | Coin ve kaldıraç seç → BAŞLA → grafiği oku → SAT (ya da 15. sn'de otomatik) → kâr/zarar, aşama barı |
| Dakika | Yükseltme al (volatilite seviyesi: grafik sakinleşir, tur başı dönüm sayısı azalır; kaldıraç; Bobby; Oto-Tur) → sonraki coin |
| Koşu (40–160 dk) | Kataloğun coinlerini aç → boss (ani çöküş riski) → kedi eşyası → yedir → prestij |
| Oyun (~6–7 sa) | 4 koşu; koşu r'de Katalog 1..r+1 açık; 4. koşu sonu final sahnesi |

### 3.3 Sistemler ve kod tutamakları (satır numaraları kayar, `grep -n` ile doğrula)
| Sistem | Ne yapar | Kod |
|---|---|---|
| Fiyat yolu | 15 sn, dönüm noktaları (`genT`, `genK`), log-normal, volatilite seviyesine göre dönüm sayısı (`VOLN=[4,8,16,32,64]`); piyasa gürültüsü `nzAt`; boss'ta `K.crash` (%25, 1,5–13,5 sn) | `genK`, `ratioAt`, `crashEv`, `drawChart` |
| İşlem | `openTrade` → `settle` → `calculateTradeResult`; likidasyon `liqd` | PURE + oyun |
| Kaldıraç | coin başına seviye `S.ll[ci]`, boss'ta yok; sınır `E.lmax` | `renderLev`, `lup` |
| Volatilite | coin başına seviye `S.cl[ci]`, maliyet `c.costs` | `cup` |
| Aşama/açılma | `needU` (UTH[koşu][coin] % × fiyat), `checkOpen`, nakit duvarı (her coin ×12,5) | PURE `UTH`, `UFD` |
| Kurtarma + mama işi | Nakit < coin fiyatı ise tüm nakitle 1x tur ya da **"mama paketini kediye dök: $1 öde, $2 kazan"** (`startDrink`/`finishDrink`) | |
| Bobby | köpek; seviye (`BMAXL` 10), kaldıraç (≤ 4x), enerji (kemik `EB`, kapasite `CB`), işlem başı pozisyon %50, tur başı işlem sınırı `BTM` | `botStep`, `bobTick`, `updEn` |
| Oto-Tur | turları kendiliğinden başlatır, bekleme `OTD=[4,3,2,1,.5]` sn | `G.at` |
| Zaman Kapsülü | oyun hızı 2–6x | `spd()` |
| Otomasyon Merkezi | ≤ 4 robot, doğruluk 1–10, kaldıraç ≤ 4x, pozisyon %40, tur sınırı `RTM` | `robTick`, `rSettle`, `robAct` |
| Prestij (v60) | son kataloğun boss'u açılınca listede "Mama Çuvalı" satırı (aşama `needF` → nakit `foodP` = boss × 2 × cf) → al → çuvalı kaba sürükle → `foodFed` → `prestigeFeed` → Pati + ağaç ekranı → `newRun` | `renderSide`, `buyFood`, `prestigeFeed`, `newRun` |
| Telafi | prestij başına kazanç +%15, zarar −%15 (`PRG=.15`), mağaza fiyatları +%15 (`E.cf`) | `econ`, `tmod`, `applyCost` |
| Pati Ağacı (v60/61) | 12 düğüm, 3 dal (Tüccar/Otomasyon/Piyasa), toplam 51 Pati; koşu içinde de alınabiliyor | `TREE`, `treeHTML`, `treeClick` |
| Pati | koşu sonu `PATI=[5,7,9]` + 3 başarım (+1'er) + boss açılışında +2 | `prestigeFeed`, v61 bloğu |
| Pati Dükkanı (v61) | 2 Pati ile açılır; 6 kategori (kedi 6, Bobby 6, kap 5, sticker 8, oda 5, tema 5), 1–9 Pati; masada "PATİ DÜKKANI" düğmesi; sticker sürükle-bırak | `COS`, `shopHTML`, `placeStk`, `stkEdit`, `applyCos` |
| Final | 4. koşu sonu "Altın Çuval" → `endGame`/`playFinal` | |
| Arayüz | menü (`menuInit`), ayarlar, rapor, bildirim (`reward` A/B/C, `banner`, `milestone`, `toast`), rehber spot ışığı (`spot`, `finalGuide`) | |
| Ses | WebAudio sentez `sfx(A/B/C)`, `sfx2(...)` | |

### 3.4 Ekonomi (bugün)
- Fiyat merdiveni `PRICE` (her adım ≈ ×12,5; katalog geçişi dahil):

| Katalog | Coin 1 | Coin 2 | Coin 3 | Coin 4 | Boss (5.) |
|---|---|---|---|---|---|
| 1 | Pebble $10 | Ember $100 | Nova $1.2K | Titan $15K | "Kedi Maması" $200K |
| 2 | Quasar $2.5M | Zenith $30M | Omega $400M | Helios $5B | "Kedi Maması" $60B |
| 3 | Aurora $800B | Vortex $10T | Nebula $125T | Cosmos $1.6Qa | "Kedi Maması" $20Qa |
| 4 | Eclipse $250Qa | Pulsar $3.2Qi | Singularity $40Qi | Infinity $500Qi | "Kedi Maması" $6.4Sx |

- Prestij maması bugün `foodP = boss × 2 × cf`: Koşu 1 $400K, Koşu 2 $138B, Koşu 3 $52Qa, Koşu 4 (final) $18,6Sx.
- Pozisyon payları `STK = {player:1, bobby:.5, robot:.4}`, `RVMAX=3`, Bobby/robot kaldıraç ≤ 4x.
- Ölçülen (sim v2, 8 seed, medyan): ortalama oyuncu coin başına **8,1 / 8,0 / 7,7 / 7,9 dk** (koşu 1–4), iyi oyuncu ~4,0–4,5; toplam ~406 dk.
  Robotsuz 3.–4. koşu +%30 yavaş (otomasyon etkili). Ayrıntı: `docs/prestij-ekonomi-v2.md`.

### 3.5 Kayıt alanları (v50)
`pr` (koşu 0..3), `pati`, `patiT`, `tree`, `fu` (eşya açıldı), `food` (eşya alındı), `rt` (koşu süresi), `runs` (koşu geçmişi), `rs` (koşu istatistikleri:
`liq`, `boss`, …), `pz` (bekleyen prestij ekranı), `cos` (kozmetik: `shop, own, eq{cat,dog,bowl,bg,th}, stk[{id,x,y,r}]`) + oyunun eski alanları.

### 3.6 Süren işler (bilgi)
- `docs/tasarim/prestij-v62.md`: prestij tasarımcısının **onaylanmış** v62 tasarımı (yıldızlar, 24 düğüm + 4 Tecrübe, ekran şartnamesi, denge).
  Bu prompt onu temel alır; **çelişkide bu prompt geçerlidir** (özellikle K5, K6, K7, Bölüm 6.6).
- `tasarim/v62/index.html`: görsel yönetmen ajanın **yarım kalmış, denetlenmemiş** kopyası. Körü körüne birleştirme. İncele, iyi fikirleri al.

---

## 4. TEŞHİS — DOĞRULANMIŞ SORUNLAR (kanıtlı)

Yöntem: Playwright ile temiz kayıttan 1. koşu tamamlandı, kedi beslendi, Prestij Merkezi ve Pati Dükkanı kullanıldı, 2. koşu başlatıldı ve
Katalog 1 ile 2 tamamlandı; aynı akış iPhone 13 yatay/dikey dokunmayla tekrarlandı. Kod okundu. Önem: **P0** = oyuncuyu yanıltan ya da engelleyen,
**P1** = deneyimi belirgin bozan, **P2** = kalite/borç.

### 4.1 Hatalar ve yanıltan durumlar
| ID | Önem | Sorun | Kanıt | Çözüm yönü |
|---|---|---|---|---|
| H1 | P0 | **Her kataloğun boss coininin adı "Kedi Maması".** Kullanıcı 2. koşuda Katalog 1'in sonunda yine "Kedi Maması" görüyor ve "başa dönünce 1. kataloğun altında yine mama çıkıyor" sanıyor. Mantık doğru: 2. koşuda Katalog 1 bitince eşya satırı **çıkmıyor**, Katalog 2 bitince çıkıyor (ölçüldü). Sorun adlandırma. | `DEF` (index.html ~1868–1871), `BN='Kedi Maması'`, `reward('C','BOSS COIN AÇILDI','Kedi Maması · …')`. Ekran: 2. koşu Katalog 2 listesinde "Cat Food $60B BOSS" + altında "Mama Çuvalı" | Boss coinlerine kendi adları (Bölüm 6.3). "Mama" kelimesi yalnız eşya ve günlük mama işi için. |
| H2 | P0 | **"Mama" üç ayrı şeyi anlatıyor:** günlük iş ("mama paketini kediye dök: $1 öde, $2 kazan"), boss coin adı, prestij çuvalı. | Kurtarma notu metni, `DEF`, `renderSide` | Boss yeniden adlandırılır; prestij eşyaları Su/Süt/Ton/Altın Mama; günlük iş "mama paketi" olarak kalır. |
| H3 | P0 | **Pati sayacı ana ekranda:** katalog sekmelerinin yanında `#patib` ("pati 40"), ilk prestijden sonra hep görünür. Kullanıcı: "çok saçma". | `patiBtn()` → `#tabs` içine ekleniyor; `S.patiT>0||S.pr>0` ise görünür | Sayaç kalkar (K5). Prestij Merkezi'ne erişim Bölüm 6.9. |
| H4 | P0 | **Her prestijde aynı eşya** ("Mama Çuvalı"; finalde "Altın Çuval"). | `renderSide` `nm` | Koşu başına farklı ikram (Bölüm 6.2). |
| H5 | P1 | **Sol listede eşya satırı kesiliyor:** 2. koşuda Katalog 2 listesinde satır yarım görünüyor ("F… BUY"), otomatik kaydırma yok. | Masaüstü ekran görüntüsü, 2. koşu Katalog 2 | Eşya açılınca liste satıra kayar; satır alt kenara yapışık (sticky) olabilir. |
| H6 | P1 | **"Koşu 2 başladı" bandı grafik başlığının üstüne biniyor** (coin adı + "HAZIR" ile üst üste). | Ekran görüntüsü, `newRun` → `banner` | Bant için ayrı katman/konum; başlıkla çakışma testi smoke'a. |
| H7 | P0 | **"Prestij dükkanı çalışmıyor"** (kullanıcı). Emülasyonda dükkanı açma, eşya alma, kullanma, sticker yerleştirme masaüstünde ve iPhone dokunmasında **çalışıyor**. Gerçek cihazda yeniden üretilmeli. Olası nedenler: (a) Test akışında mama elle sürüklenmeden yedirildiğinde **çuval katmanı (`#bigsack`, `#sdim`) ve "KEDİ MAMASI HAZIR" spot ışığı (`finalGuide`) prestij ekranının üstünde kalıp onu karartıyor ve dokunuşları yutuyor**; gerçek sürükleme akışında doğrula. (b) 1. koşu sonunda yalnız ~6 Pati var; dükkan 2, ağaç düğümleri de Pati istiyor; yetersizlikte düğmeler **sebepsiz** devre dışı. (c) Dükkan girişi masada küçük ve ana ekrandan anlaşılmıyor. (d) Kullanıcı GitHub Pages'te önbellekli eski sürümü açıyor olabilir. | `phone.js`/`flow.js` (Playwright) çıktıları; `finalGuide` koşulu (`S.fu && !S.food` yemekten sonra da doğru) | Prestij akışı başlarken bütün rehber/çuval katmanlarını kapat (tek "katman yöneticisi"); devre dışı her düğmede neden; erişim Bölüm 6.9–6.10; gerçek cihaz testi (Bölüm 10). |
| H8 | P1 | Sağ panelde ad kesiliyor ("BOB…"). | 2. koşu ekran görüntüsü | Metin sığdırma kuralı: kısalt değil, satır düzenini değiştir; smoke taşma kontrolüne ekle. |
| H9 | P2 | `finalGuide` beslemeden sonra yeniden tetiklenebilir (`S.fu` 1 kalıyor, `S.food` 0). | Kod | Prestij başlarken `S.fu=0` ya da rehber koşuluna `!S.pz`. |

### 4.2 Oyun tasarımı sorunları
| ID | Önem | Sorun | Neden önemli | Yön |
|---|---|---|---|---|
| D1 | P0 | Ağaç içeriği (12 düğüm) Scritchy'nin yapısıyla ilgisiz; kullanıcı "saçma" dedi. | Prestij motivasyonunun kalbi | v62 tasarımı (yıldızlar, 24 düğüm, Tecrübe, Respec) + bu promptun düzeltmeleri |
| D2 | P1 | Pati yalnız koşu sonunda (5/7/9 + başarım). Koşu içinde beklenti yok, ağaç seçimleri anlamsız küçük. | Beklenti ve merak | Koşu içi **yıldızlar** (beceriyle kazanılır), Pati'ye prestijde çevrilir (K5) |
| D3 | P1 | **Tekrar sıkıntısı:** koşu r, Katalog 1..r'yi aynı 8 dk/coin hızında yeniden oynatıyor; Katalog 1 dört kez oynanıyor (~4 × 40 dk). | En büyük bırakma riski | Bölüm 6.12 (öneri + karar) |
| D4 | P1 | Para "kahraman" değil: bakiye küçük, "0 / 1.7M" aşama hedefi açıklamasız. | "Para önemsiz geliyor" (kullanıcı) | Kasa kartı (Bölüm 7.6) |
| D5 | P1 | İlk 30 saniye: düz menü, sahne ve karakter yok; başlangıç nakdi $2 ile ilk işlem için mama işi gerekiyor (ilk işlem süresi ölçülmeli). | İlk izlenim | Bölüm 6.13 |
| D6 | P2 | Coin kimliği zayıf: bütün coin ikonları aynı turuncu ailede; `COL` dizisi neon tonlu. | Ezber, ayırt etme | Coin renkleri ve glifleri (Bölüm 7.2) |
| D7 | P2 | Bildirim dili çok: `reward` A/B/C, `banner`, `milestone`, `toast`, spot ışığı; zaman zaman üst üste. | Gürültü | Tek bildirim kuyruğu ve öncelik (Bölüm 6.14) |
| D8 | P1 | **Geç oyunda oyuncunun kendi işlemleri önemsiz:** sim gelir payı Koşu 4'te oyuncu **%2**, Bobby %52, robot %45 (Koşu 1'de oyuncu %39). Bobby gelirinin çoğu boss turlarından. Kullanıcının "kazandığın para önemsiz geliyor" hissinin bir nedeni de bu: geç oyunda BAŞLA/SAT'a basmak sonucu değiştirmiyor. | Ana döngünün anlamı | Hedef: her koşuda oyuncu payı **≥ %30**, robot ≤ %45, Bobby ≤ %45 (Bölüm 8.4). Araçlar: oyuncu kaldıracı/yıldız çarpanları, botların tur başı işlem sınırı (`BTM/RTM`), Bobby'nin boss payı |

### 4.3 Görsel teşhis
| ID | Sorun | Kanıt / gerekçe |
|---|---|---|
| V1 | **İki deneme de "bebek oyunu" bulundu:** v59 (kalın kontur, oyuncak buton, yuvarlak kalın font) ve v61 (düz koyu, sistem fontu, soluk). Ortak payda renk ya da font değil, **sahne**: boş, ışıksız bir zeminde minik düşük çözünürlüklü hayvanlar, oyuncak kaplar, havada asılı paneller. Ortam, ışık, derinlik ve malzeme yok. | `docs/tasarim/ornek/ornek-1.jpg`, `tasarim/v62/shots/once_*` |
| V2 | v61 doygunluğu ve kontrastı düşürdü → "soluk, cansız" (kullanıcı açıkça). | 11-30 geri bildirimi |
| V3 | Stil çatışması: yüksek çözünürlüklü vektör arayüz + farklı piksel ölçeklerinde küçük sprite'lar ("iki ayrı oyun"). | Ekran görüntüleri |
| V4 | Hiyerarşi: grafik her şeyi eziyor; bakiye, sonraki hedef, eşya ilerlemesi küçük; çok fazla aynı ağırlıkta BÜYÜK HARF etiket. | Ana ekran |
| V5 | Mağazada önemli yükseltmeler "daha fazla" akordeonunda gizli; 12–14 px etiketler; dar sütunda yoğunluk yüksek. | Sağ panel |
| V6 | Coin ikonları, boss ve eşya aynı görsel dili paylaşıyor; tehlike (boss) ve ödül (eşya) ayırt edilmiyor. | Liste |

### 4.4 Teknik teşhis
| ID | Sorun | Ölçüm | Yön |
|---|---|---|---|
| T1 | CSS katman savaşı | 15 `<style>` bloğu, **2.317 `!important`**, `#stage#stage` özgüllük hileleri | Yeni tasarım tek bir token tabanlı blokta (`<style id="v62">`); eski bloklardan yalnız ezilen kurallar zamanla temizlenir. Silme işi ayrı, ölçülü adımlarla |
| T2 | Sarmalayıcı zinciri | `ui` 8 kez sarılmış (`ui=function`) | Yeni kod sarmalayıcıyla eklenebilir ama sıra belgelenmeli; mümkünse tek `onUI` kanca listesi |
| T3 | Belirsizlik | 13 `setInterval`, 90 `Math.random` (tohumsuz) | Testler zamana/rastgeleliğe dayanmasın; sim kendi RNG'sini kullanıyor |
| T4 | Boyut | `index.html` ≈ 524 KB | Gömülü font ≤ 70 KB, yeni sprite/SVG ≤ 60 KB; toplam ≤ 700 KB |
| T5 | Katman yönetimi | Spot ışığı, çuval, ağaç, modal, bant ayrı ayrı `z-index` | Tek katman yöneticisi: aynı anda bir modal; prestij sırasında rehberler kapalı |

---

## 5. HEDEF DENEYİM — oyunun kimliği

### 5.1 Kimlik cümlesi
**"Kedin için al-sat."** Gece, küçük bir odada masadasın. 15 saniyelik turlarda grafiği okuyup doğru anda satıyorsun; para birikiyor,
coinler açılıyor, Bobby ve robotlar yardıma geliyor. Her koşunun sonunda kedine daha güzel bir ikram alıyorsun: önce **su**, sonra **süt**,
sonra **ton balığı**, en sonda **altın mama ziyafeti**. Her ikram bir prestij; her prestij seni daha usta bir tüccar yapıyor.

### 5.2 Tasarım ilkeleri (her karar bunlara göre tartılır)
1. **Okunur gerilim:** 15 saniyede bir karar. Grafik, alış, kâr, likidasyon ve jackpot çizgileri bir bakışta okunur.
2. **Para önemlidir:** rakamlar büyük, hizalı, ağırlıklı; kazanç sesi, sayaç ve ışıkla hissedilir; kayıp sakin ama net.
3. **Sıcaklık:** kedi ve Bobby gerçek bir ev hissi verir; ikram hikâyesi oyuna yürek katar.
4. **Adil ilerleme:** ödül beceriden ve sabırdan gelir, şanstan ya da baskıdan değil. Kaybın tesellisi var (Tecrübe).
5. **Her koşu bir öncekinden zengin:** daha değerli ikram, daha çok Pati, yeni katalog, (öneri) daha güzel oda.

### 5.3 Duygu haritası
| An | Oyuncu ne hissetmeli | Nasıl |
|---|---|---|
| İlk 30 sn | "Burası sıcak ve ciddi bir yer, hemen başlayabiliyorum" | Canlı sahne, kedinin selamı, tek açık eylem, ilk işlem ≤ 20 sn |
| Tur içi | Gerilim + kontrol | Akıcı grafik, net çizgiler, tek büyük SAT düğmesi |
| Kâr | Tatmin | Sayaç, kısa ses, büyük kârda küçük coin patlaması |
| Zarar | "Bir dahakine" | Sakin mercan renk, kısa düşük ses, suçlamayan metin |
| Coin açılışı | İlerleme | Kilit kırılır, satır kayar, kısa melodi |
| Katalog açılışı | Ufuk genişliyor | Tam genişlik kutlama, yeni renk dünyası |
| Boss | Tehlike + cesaret | Kırmızı dünya, haber bandı, çöküş korkusu, süper yıldız ödülü |
| İkram | Şefkat + gurur | Kediye dökme animasyonu, kedi tepkisi |
| Prestij | Ustalaşma + merak | Koşu Özeti sayar, ağaçta "?" düğümler açılır |
| Final | Kapanış | Altın ziyafet, kısa sinematik, istatistikler |

### 5.4 Psikoloji: kullanılacak ve yasak olanlar
- **Kullan:** ustalık (yıldız avı = beceri), özerklik (ağaçta seçim, Respec), yeterlik (net geri bildirim), merak ("?" düğümler, kilitli kataloglar),
  beklenti (Koşu Özeti'nde sayılan Pati), hedef gradyanı (ilerleme çubukları "ne kadar kaldı" gösterir), kayıptan kaçınmayı yumuşatma
  (Tecrübe tesellisi, mercan renk), değişken ödül **yalnız beceriye bağlı** (yıldız eşikleri).
- **Yasak:** zaman baskılı satın alma, kaçırma korkusu bildirimleri, ganimet kutusu, cezalı seriler, sahte indirim, karanlık desen (dark pattern).
- **Bırakma noktaları ve çaresi:** (1) ilk 2 dk yavaşlık → ilk işlem ≤ 20 sn; (2) nakit duvarları (Omega, Helios) → "ne kadar kaldı" çubuğu ve
  Mama Ustası düğümü; (3) koşu tekrarı → Bölüm 6.12; (4) boss'ta art arda çöküş → Tecrübe + Çöküş Sigortası; (5) koşu sonu birikim → ikram çubuğu.

---

## 6. OYUN TASARIMI ŞARTNAMESİ

### 6.1 Koşu yapısı
| Koşu | `S.pr` | Açık kataloglar | Koşunun son boss'u | Prestij ikramı | İkram fiyatı (= sonraki kataloğun 1. coini) | Bugünkü mama | Taban Pati |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 1 | Meteor ($200K) | **Taze Su** | **$2.5M** (Quasar) | $400K | 10 |
| 2 | 1 | 1–2 | Magnetar ($60B) | **Süt** | **$800B** (Aurora) | $138B | 20 |
| 3 | 2 | 1–3 | Kara Delik ($20Qa) | **Ton Balığı** | **$250Qa** (Eclipse) | $52Qa | 40 |
| 4 | 3 | 1–4 | Big Bang ($6.4Sx) | **Altın Mama** (final) | **$80Sx** (sanal "Katalog 5 ilk coini" = $6.4Sx × 12,5) | $18.6Sx | — (final) |

- Bir koşu içinde son katalogdan **önceki** her kataloğun boss'u açılınca ikram çıkmaz; **sonraki katalog açılır** (K8, Bölüm 6.4).
- İkram yalnız koşunun **son** kataloğunun boss'u açıldıktan sonra, o boss'un altında çıkar.
- İkram fiyatı mağaza çarpanı `E.cf` ile **büyütülmez** (kullanıcının kuralı: tam olarak sonraki kataloğun ilk coin fiyatı). Telafi `UFD` kalibrasyonuyla yapılır (Bölüm 8.2).
- Kod: `itemP(r) = r<3 ? COINS[5*(r+1)].p : P('80Sx')`; `foodP` yerine geçer. Saf bölümde tanımlanır (sim kullanır).

### 6.2 İkramlar (dört ayrı nesne, dört ayrı an)
| Alan | Taze Su (`su`) | Süt (`sut`) | Ton Balığı (`ton`) | Altın Mama (`mama`) |
|---|---|---|---|---|
| EN ad | Fresh Water | Fresh Milk | Tuna | Golden Feast |
| Kap | Cam şişe, mavi kapak | Cam süt şişesi, mavi bant etiket | Açılır kapaklı teneke kutu | Altın varak çuval, kahverengi bağcık |
| Gövde renkleri | cam `#BFE6FF` (%35 opak), kenar `#6FB8E8`, su `#3FA9F5`→`#8FD3FF`, kapak `#2D7FD3` | cam `#F4F7FB`, etiket bandı `#2EC5E8`, kapak `#E8ECF2`, süt `#FFFFFF` gölge `#E6ECF5` | gövde `#C9D2E3`, kenar `#8E9AB3`, etiket `#2D6CDF`, balık silüeti `#FF8A65` | çuval `#FFB627`→`#E89A0C`, varak vurgu `#FFE9A8`, bağcık `#7A4A10` |
| Kaba dökülen | su `#4FB8F7`, damla `#9AD8FF` | süt `#F7FAFF`, damla `#FFFFFF` | parça `#F2A07B` gölge `#D97F5E` | kroket `#C8823A` / `#8F5524` |
| Ses | "bloop" + kısa su sesi (sentez) | dökülme "glug" ×3 | kutu açma "pop" + "plop" | hışırtı + çıtırtı + kısa fanfar |
| Kedi tepkisi | 1,6 sn dil çırpma (2 kare döngü) | 1,6 sn içme + bıyık yalama | 2 sn yeme + mırlama (küçük piksel kalpler `#FF7AA2`) | 3 sn ziyafet → final sahnesi |
| Damga metni | "Kedinin susuzluğu geçti!" | "Süt bıyığı!" | "Ton balığı ziyafeti!" | "Altın ziyafet!" |
| Listede satır | ikon + "Taze Su" + fiyat + ikram çubuğu | aynı biçim | aynı biçim | aynı biçim, altın kenar |
| Satır renk dünyası | arka plan `#3FA9F5` %18 → `--sf-1`; kenar `#3FA9F5` | `#E8F0FA` %14 → `--sf-1`; kenar `#C9D8EE` | `#FF8A65` %16 → `--sf-1`; kenar `#FF8A65` | `#FFB627` %22 → `--sf-1`; kenar `#FFC94D` |

Akış (her ikram için aynı iskelet, içerik farklı):
1. **Açılma:** son boss açılınca ikram satırı kilitli görünür: ikon, ad, **ikram çubuğu** (aşama kârı `needF`, yüzde), altında "Boss'u açtın. Sırada kedinin ikramı."
2. **Hazır:** aşama çubuğu dolunca satır açılır (320 ms kayma + 2 kez 1,06 nabız). Nakit yetmiyorsa düğme "$X gerek" yazar ve fiyatın yüzde kaçının
   biriktiğini gösteren altın çubuk dolar (hedef gradyanı).
3. **Satın alma:** "AL · $2.5M". Tur sürerken alınamaz ("Tur bitince alabilirsin").
4. **Masaya iniş:** ikram nesnesi masaya iner (500 ms yay), "Kedinin kabına sürükle" ipucu. Telefonda dokun-tut-sürükle; ayrıca "Kediye ver" düğmesi (erişilebilirlik).
5. **Dökme:** kaba bırakınca 900 ms dökme animasyonu (kaba göre içerik dolar), kedi tepkisi, ses.
6. **Prestij sekansı** (Bölüm 6.7): bütün rehber/çuval/spot katmanları kapanır (H7), damga, Koşu Özeti, Prestij Merkezi.

### 6.3 Boss coinler: yeni adlar ve kimlik
| Katalog | Eski | Yeni TR | Yeni EN | Glif | Fiyat |
|---|---|---|---|---|---|
| 1 | Kedi Maması | **Meteor** | Meteor | kuyruklu taş | $200K |
| 2 | Kedi Maması | **Magnetar** | Magnetar | manyetik yaylı yıldız | $60B |
| 3 | Kedi Maması | **Kara Delik** | Black Hole | koyu çekirdekli halka | $20Qa |
| 4 | Kedi Maması | **Big Bang** | Big Bang | patlama | $6.4Sx |
- Kayıt etkilenmez (coinler indeksle tutulur). `DEF`, `BN`, `reward(...)` metinleri ve `I18N.en` güncellenir.
- Boss görsel dili: satır zemini `--boss-bg #3A0F2A`, kenar `--boss-ln #7A1E3C`, "BOSS" çipi `#FF4D5E` üstünde `#2B0509` yazı; grafikte çöküş anında
  kenarlardan `rgba(255,77,94,.16)` kırmızı yıkama 250 ms (parlama değil, düz katman), haber bandı (Bölüm 7.3).

### 6.4 Katalog geçişleri (tekrar koşularında)
- Son katalogdan önceki bir kataloğun boss'u açılınca: **"KATALOG 2 AÇILDI"** tam genişlik kutlaması (1.400 ms), katalog sekmesi yeni renginde
  çevrilir, liste yeni kataloğa kayar, ilk coin satırı vurgulanır. İkram satırı **yok**.
- Önceki koşularda bitirilmiş kataloglarda katalog başlığının yanında küçük "TAMAMLANDI · Koşu 1" rozeti (oyuncu nerede olduğunu bilsin).

### 6.5 İkram ekonomisi (koşu sonu birikim)
- İkram fiyatı bugünkü mamanın 4,3–6,3 katı. Bu bir **nakit hedefi**dir (Omega/Helios gibi). İkram adımı ortalama oyuncuda **≈ 8 dk** sürmeli.
- `UFD[r]` (ikramın aşama eşiği, fiyatın %'si) yeniden kalibre edilir: nakit artık darboğaz olduğundan büyük olasılıkla bugünkü 1850–5780 değerlerinden
  belirgin düşük çıkar. Ölçüm Bölüm 8.

### 6.6 Yıldızlar (koşu içi beceri ödülü) — v62 tasarımından, K5'e göre düzeltilmiş
- Her coinde koşu başına **bir sarı (jackpot)** ve **bir mavi (süper jackpot)** yıldız. Tek bir işlemin **ham fiyat hareketi** (`sell/buy − 1`, kaldıraçsız)
  eşiği geçerse yıldız alınır. Kaldıraçlı kâr değil ham hareket: zamanlama ödüllenir, kaldıraç satın almak değil.
- Eşikler `JPT[ci]`: kataloğun 1. coini **+%25 / +%75**; 2.–4. coin **+%50 / +%150**; boss **+%25 / +%50**. Tecrübe 3 (Süper Şans) süper eşikleri %20 düşürür.
- Sayılanlar: oyuncu ve Bobby. Robotlar yalnız **Yıldız Avcısı** düğümüyle. Likidasyon ve stop-loss kapanışları sayılmaz.
- Değer (Pati'ye **prestijde** çevrilir): `JPV = [2, 4, 8, 16]` (kataloğa göre); mavi = 2 × sarı; boss = 2 ×. Jackpot Gücü: yıldız başına +1/seviye.
- **Ekranda (K5):** Pati sayısı **yok**. Yıldız anı: satış noktasında 6 köşeli yıldız (40 px, ölçek 0,6 → 1,2 → 0, 600 ms) ve bant
  "JACKPOT ★ Nova · +%52" (sarı) / "SÜPER JACKPOT ★ Nova · +%158" (mavi). Bobby'ninkinde "Bobby · JACKPOT". Coin satırının sağındaki iki yıldız
  pipi dolar (300 ms). Açık pozisyonda grafikte iki kesik eşik çizgisi (Bölüm 7.3); alınmış yıldızın çizgisi çizilmez.
- Kasa kartında küçük "★ 9/10 · ✦ 6/10" koşu sayacı **gösterilebilir** (Pati değil, ilerleme). Öneri: yalnız katalog başlığında, sade.

### 6.7 Prestij anı ve Koşu Özeti
Sıra (atlanabilir; her adımda dokunma bir sonrakine geçer):
1. Dökme bitti → damga (pati izi + ikram damgası, 1.200 ms).
2. **Koşu Özeti kartı** (560 px; telefonda tam ekran): başlık "KATALOG 2 TAMAMLANDI · Süt"; satırlar 120 ms arayla gelir, sayılar 0'dan sayar:
   `Sarı yıldızlar 9/10 · +48` · `Mavi yıldızlar 6/10 · +60` · `Jackpot Gücü · +16` · `İkram ödülü (Süt) · +20` · `Temiz koşu · +8` · `Boss avcısı · +8` · `Tam koleksiyon · —`.
   Altta "+160 PATİ" (40 px, Pati rengi `--pati-500`), "Toplam: 228 Pati". Düğme "Ağaca geç".
3. **Prestij Merkezi** (ağaç alımı açık) → "YENİ KOŞU · Katalog 1–3 →".
- Pati formülü: `Σ yıldız değerleri + Jackpot Gücü × yıldız sayısı + İkram ödülü [10,20,40] + başarımlar (her biri 2 × JPV[son katalog])`.
- Başarımlar: **Temiz koşu** (likidasyon yok), **Boss avcısı** (boss'ta 3 kârlı tur), **Tam koleksiyon** (koşunun bütün coinlerinde sarı yıldız).
- Kaldırılanlar: v61'in "boss açılınca +2 Pati"si, "Rekor işlem" başarımı (yıldızlar bu işi görüyor).
- **İlk prestij hediyesi:** Sadık Dost (ot1) bedava.

### 6.8 Prestij ağacı (Scritchy yapısı)
Scritchy'den alınan **yapı**: üstte göbekten çıkan 3 dal, aşağı açılan düğümler, **solda kendiliğinden açılan sütun** (Scritchy'de ölümle açılan bonuslar → bizde Tecrübe),
**sağda ayrıntı paneli**, **adım adım açılma** (ebeveyni alınmamış düğüm "?"), **Respec** (Sıfırla), ayrı kozmetik dükkan (Night Market → Pati Dükkanı),
maliyet dizilerinin biçimi (1-2-4-8-16, 2-3-4-6-10, ×1,5, ×3). Scritchy adları ekranda gösterilmez. Ayrıntılı gerekçe: `docs/tasarim/prestij-v62.md`.

Kurallar: ağaç **yalnız prestij ekranında** satın alınır; koşu içinde yalnız görüntülenir ("Prestijde alınır"). Bütün etkiler **yeni koşu başında** uygulanır.
Ağaç dışı çarpanların çarpımına **×4 tavan** (`tmod` içinde). Sıfırla: satın alınan bütün düğümlerin Pati'si iade, Tecrübe korunur, onay penceresi.

**TÜCCAR** (altın `#FFB627`) — senin işlemlerin
| id | TR | EN | Ebeveyn | Sv | Maliyet | Etki |
|---|---|---|---|---|---|---|
| tc1 | Alet Çantası | Tool Kit | göbek | 3 | 1/4/16 | Açılan her coin (boss hariç) 2x/4x/8x kaldıraç seviyesiyle gelir |
| tc2 | Kendi Emeğin | Self-Made | tc1 | 4 | 2/4/8/16 | Elle işlem kârı +%10/sv |
| tc3 | Sakin Grafik | Steady Charts | tc1 | 2 | 3/9 | Her coin +1 volatilite seviyesiyle açılır /sv |
| tc4 | Hızlı Parmaklar | Quick Fingers | tc2 | 5 | 2/3/4/6/10 | < 2 oyun sn tutulan kârlı işlemde kâr +%15/sv |
| tc5 | Seri | Hot Streak | tc2 | 3 | 4/8/16 | Kârlı her tur sonraki tura +%5, tavan sv×%10; zararlı/boş tur sıfırlar |
| tc6 | Büyük Vurgun | Big Score | tc3 | 4 | 2/4/8/16 | Jackpot çizgisini geçen işlemde kâr +%20/sv (sen + Bobby) |
| tc7 | Stop-Loss | Stop-Loss | tc5 | 1 | 12 | Kaldıraçlı pozisyon −%50'de kendiliğinden satılır, likidasyon yok |
| tc8 | Usta Kaldıraç | Master Leverage | tc6 | 1 | 48 | Kaldıraç sınırı 8x → 16x (boss hariç) |

**OTOMASYON** (nane `#2DD4A7`) — Bobby, Oto-Tur, robotlar
| id | TR | EN | Ebeveyn | Sv | Maliyet | Etki |
|---|---|---|---|---|---|---|
| ot1 | Sadık Dost | Loyal Friend | göbek | 1 | 1 | Koşuya Bobby ile başla (enerji dolu); ilk prestijde hediye |
| ot2 | Antrenman Kampı | Training Camp | ot1 | 5 | 2/3/4/6/10 | Bobby her koşuya +1 seviye, +1 kemik, +1 kapasite /sv |
| ot3 | Hazır Tur | Ready Rounds | ot1 | 2 | 3/9 | sv1 Oto-Tur açık; sv2 Oto-Tur 2. seviyede başlar |
| ot4 | Dolu Kap | Full Bowl | ot2 | 3 | 2/4/8 | Bobby enerjisi %25/sv yavaş biter |
| ot5 | Asistan | Assistant | ot3 | 1 | 24 | Tur aralarında açık coinlerin volatilite seviyesini kendisi alır (AÇIK/KAPALI anahtarı) |
| ot6 | Robot Atölyesi | Robot Workshop | ot3 | 2 | 12/36 | sv1 Otomasyon Merkezi hazır; sv2 + 1 robotla başla |
| ot7 | Titiz Robotlar | Picky Robots | ot6 | 3 | 6/12/24 | Yeni robot +1 doğruluk /sv; robot ekleme ve doğruluk %15/sv ucuz |
| ot8 | Yıldız Avcısı | Star Hunter | ot6 | 1 | 64 | Robot işlemleri de yıldız toplar |

**KASA** (kobalt `#4C8DFF`) — sermaye, ikram işi, şans
| id | TR | EN | Ebeveyn | Sv | Maliyet | Etki |
|---|---|---|---|---|---|---|
| ks1 | Sermaye | Seed Money | göbek | 3 | 1/3/9 | Koşuya $25 / $250 / $2.500 ile başla |
| ks2 | Mama Ustası | Food Pro | ks1 | 5 | 2/3/5/8/12 | Günlük mama işinin ödülü = seçili coin fiyatının sv × %4'ü (en az $2) |
| ks3 | Jackpot Gücü | Jackpot Power | ks1 | 5 | 2/4/8/16/32 | Her yıldız +1 Pati /sv |
| ks4 | Gurme Mama | Fine Dining | ks2 | 1 | 10 | Mama işinde %10 "mama jackpotu" (+JPV Pati, koşuda 1), sonra %3 süper (+2×, 1) |
| ks5 | Boğa Piyasası | Bull Market | ks3 | 3 | 4/8/16 | Tepe sıçraması şansı +%25/sv, sert düşüş şansı −%25/sv |
| ks6 | Koleksiyoncu | Collector | ks3 | 3 | 6/12/24 | Koşudaki her sarı yıldız senin ve Bobby'nin kârına +%1/sv |
| ks7 | Piyasa Hafızası | Market Memory | ks6 | 2 | 16/48 | Önceki koşularda bitirilen kataloglarda açılma eşikleri −%15/sv |
| ks8 | Çöküş Sigortası | Crash Insurance | ks5 | 1 | 40 | Boss çöküşünde senin ve Bobby'nin zararı en fazla %25 |

**TECRÜBE** (turuncu `#FF8A4C`, solda, satın alınmaz)
| id | TR | EN | Açılma | Etki |
|---|---|---|---|---|
| tx1 | Kas Hafızası | Muscle Memory | 1. sarsıntı | Senin, Bobby'nin ve robotların kârı +%10 |
| tx2 | Harçlık | Allowance | 2. | Her koşuya +$50 |
| tx3 | Süper Şans | Super Lucky | 3. | Süper yıldız eşikleri %20 düşük |
| tx4 | Zaman Yolcusu | Time Traveler | 4. | Oto-Tur bekleme süresi yarıya iner |
- "Sarsıntı" = boss çöküşüne açık pozisyonla yakalanmak **ya da** likidasyon. Koşu başına en çok 2 sayılır; etkisi sonraki koşudan.
  Ekranda: "Çöküşe yakalandın ama ders aldın. TECRÜBE 2/4: Harçlık (sonraki koşudan)".
- Toplam: 24 satın alınan düğüm, 64 seviye, **725 Pati**. Ortalama oyuncu 4. koşunun başında ağacın ~%60–66'sını alabilir; ağacı bitirmek kusursuz oyun ister (seçim anlamlı).

### 6.9 Prestij Merkezi'ne erişim (K5, K10)
- Ana ekranda **Pati sayacı yok**. Erişim:
  1. **Masadaki nesne:** ilk prestijden sonra masada (monitörün sağ alt köşesinde) küçük bir "pati rozeti"/kart tutucu; dokununca Prestij Merkezi.
     Üstünde sayı yok. Yalnız Pati Dükkanı'nda Pati'nin yettiği yeni bir eşya varsa küçük bir nokta (`--pati-500`, 10 px, parlamasız).
  2. **Menü/ayarlar** içinde "Prestij Merkezi" satırı.
  3. Pati Dükkanı açıldıysa masadaki "PATİ DÜKKANI" nesnesi doğrudan dükkan sekmesini açar.
- Prestij Merkezi içinde sağ üstte Pati bakiyesi (pati ikonu 28 px + sayı 30 px/750, `--pati-500`) ve "bu koşuda kazanılacak: ★ 9 · ✦ 6" (Pati değil, yıldız).

### 6.10 Pati Dükkanı (kozmetik; düzeltilmiş)
- Kategoriler ve sayılar korunur: kedi kıyafeti 6, Bobby kıyafeti 6, mama kabı 5 (+ klasik), sticker 8, oda rengi 5 (+ gece), tema rengi 5 (+ altın).
- **Fiyatlar ×3** (Pati ölçeği büyüdüğü için): açma 6, eşyalar 3–27. Fiyatlar kategoride artan sırada, her eşya farklı fiyatta.
- Koşu içinde de alışveriş açık (kozmetik, dengeyi etkilemez).
- Her kart: önizleme (piksel çizim gerçek sprite'tan), ad, durum düğmesi. Durumlar: **Al** (altın), **Pati yetmez · 12/27** (koyu zemin, mercan yazı,
  doluluk çubuğu), **Kullan** (ikincil), **Kullanılıyor** (nane çerçeve + ✓ ikon), **Yerleştir/Kaldır** (sticker).
- Sticker: alınca düzenleme kipine geçer, bilgisayarın **her yerine** (çerçeve, ekran kenarı, ayak) sürüklenir, 2 parmakla ya da düğmeyle döndürülür, "BİTTİ".
  Konum yüzde olarak `S.cos.stk`'da. Ekran içeriğinin (grafik, düğmeler) üstüne gelirse %40 opak olur ve dokunuşları engellemez (`pointer-events:none`).
- Kabul: masaüstü + iPhone yatay/dikey **gerçek dokunmayla** aç → al → kullan → sticker yerleştir → yeni koşu → hepsi korunuyor.

### 6.11 Final (4. koşu)
- Big Bang açılır → Altın Mama satırı → al → dök → kedi ziyafeti → final sahnesi (`endGame`/`playFinal`): oda ışıkları yumuşar, pencerede şafak,
  istatistik kartı (toplam süre, koşular, en iyi işlem, yıldızlar, toplam Pati, kedi ve Bobby). Çıkış: "Yeni oyun" ya da "Serbest oyun"
  (öneri: final sonrası serbest oyun, prestij yok, kozmetik açık).

### 6.12 Tekrar sıkıntısı (D3) — öneri ve karar noktası
- Sorun: Katalog 1 dört kez, Katalog 2 üç kez oynanıyor. Kullanıcı "ortalama 8 dk/coin" istiyor ama tekrar eden 8 dakikalar sıkar.
- **Öneri (varsayılan):** koşu içi ortalama 8 dk/coin korunur; ama **ilk kez oynanan katalog** ≈ 9–10 dk/coin, **önceden bitirilmiş kataloglar** ≈ 5–6 dk/coin
  olacak şekilde `UTH[r]` kalibre edilir (Piyasa Hafızası bunun üstüne seçimli hızlanma verir). Böylece tekrar hızlı akar, yeni içerik ağırlık taşır.
- Artı: sıkıntı azalır, yeni katalog "ana yemek" olur. Eksi: ilk katalog deneyimi biraz uzar. Risk: ağaçsız oyuncu tekrar kataloglarda yavaş kalabilir → ölç.
- Kullanıcı kesin "her coin 8 dk" derse eşit dağılım uygulanır. Kararı Bölüm 14'te sor.

### 6.13 İlk 30 saniye ve ilk 5 dakika
| Zaman | Ne olur | Ölçüt |
|---|---|---|
| 0–3 sn | Menü canlı sahnenin üstünde (oda, kedi masada, pencerede şehir); başlık "Trading Idle", alt başlık "Kedin için al-sat". Düğmeler: **Oyna** (kayıt varsa "Devam et · Koşu 2, Katalog 2"), Ayarlar | Menü 1 ekran, tek birincil düğme |
| 3–8 sn | Oyna → kamera monitöre yaklaşır (scale 1.04 → 1, 320 ms), monitör açılır (0,8 sn), kedi selam verir | — |
| 8–20 sn | Rehber: "Kediye mama dök, ilk dolarlarını kazan" (tek dokunuş) → "Pebble'ı al: BAŞLA" | **İlk işlem ≤ 20 sn** |
| 20–60 sn | İlk tur: grafik okunuyor, "Yükselince SAT" ipucu; kâr anı (sayaç + ses) | İlk kâr ≤ 60 sn |
| 1–5 dk | Volatilite seviyesi alma, aşama çubuğu ("Sonraki: Ember · %40"), ikinci coin | İlk yükseltme ≤ 2 dk, ilk yeni coin ≈ 6–8 dk |
- Rehber metinleri tek cümle, eylem fiiliyle başlar; her rehber atlanabilir; spot ışığı aynı anda bir tane.

### 6.14 Bildirim önceliği (tek kuyruk)
| Öncelik | Tür | Örnek | Süre |
|---|---|---|---|
| 1 | Sekans (modal) | Prestij, final, katalog açılışı | kullanıcı geçer |
| 2 | Kutlama bandı | Coin açıldı, boss açıldı, ikram hazır, yıldız | 1.400 ms |
| 3 | Bilgi bandı | Bobby uyudu, Oto-Tur açıldı | 1.000 ms |
| 4 | Toast | "Tur bitince alabilirsin" | 1.600 ms |
- Aynı anda en çok bir bant; kuyruk; daha yüksek öncelik düşüğü keser. Bantlar grafik başlığıyla **çakışmaz** (H6).

---

## 7. GÖRSEL TASARIM SİSTEMİ (sanat yönü, renk kodları, bileşenler, hareket, ses)

### 7.1 Sanat yönü: "Gece Masası — sıcak premium"
Hedef his: **iyi yapılmış bir bağımsız stüdyo oyunu.** Gerçek bir odada, gece, sıcak masa lambasının altında çalışan bir işlem ekranı.
Canlı ve doygun ama derin renkler (lacivert-kobalt zemin, altın eylem, nane kâr, mercan zarar), tutarlı ışık (sol üstten sıcak lamba, sağdan pencerenin
soğuk ışığı), katmanlı derinlik (arka duvar → pencere → masa → monitör → arayüz kartları → bildirimler), sade ama zengin malzeme
(ince eğimli kenar, yumuşak koyu gölge, hafif yüzey geçişi).

| YAP | YAPMA |
|---|---|
| Doygun, derin renk; yüksek kontrast | Soluk, gri, yarı saydam "olgun" görünüm (K1) |
| Bir ışık kaynağı mantığı: üstten açık kenar, alttan koyu kenar | Kalın siyah kontur, oyuncak plastik buton, 4 px karikatür alt gölge |
| Hizalı (tabular) rakam, net ağırlık hiyerarşisi | Zıplayan yuvarlak kalın font, her yerde BÜYÜK HARF |
| Sahne: oda, pencere, lamba, masa objeleri, karakterler doğru ölçekte | Boş zeminde minik figürler, havada asılı paneller |
| Hareket amaçlı ve kısa (≤ 600 ms, kutlama ≤ 1.200 ms) | Sürekli sallanan, zıplayan süsler; parlama (glow), neon |
| Kâr/zarar renk + işaret (▲▼, +/−) | Yalnız renkle anlam |
| Piksel sprite'lar tek piksel ölçeğinde, koyu lacivert kenar pikseliyle | Farklı ölçekte piksel karışımı, bulanık ölçekleme |

### 7.2 Renk belirteçleri (`:root` CSS değişkenleri) — **kesin değerler**
**Oda ve sahne**
| Belirteç | Hex | Kullanım |
|---|---|---|
| `--room-0` | `#070B24` | Kenar vinyeti, en koyu |
| `--room-1` | `#0F1745` | Duvar üstü |
| `--room-2` | `#16205A` | Duvar altı (monitör arkası); `--room-1`→`--room-2` dikey geçiş |
| `--floor` | `#0C1238` | Zemin |
| `--desk-top` | `#1E2A6B` | Masa üst yüzeyi |
| `--desk-hl` | `#2B3A8C` | Masa ön kenarının 1 px üst ışığı |
| `--desk-front` | `#121A4E` | Masa ön yüzü (24 px) |
| `--lamp` | `rgba(255,184,107,.12)` | Sol üst lamba ışığı, radyal, %0 → %100'de saydam |
| `--win-frame` | `#2A3A8F` | Pencere çerçevesi |
| `--sky-1` / `--sky-2` | `#0E1A52` / `#23388A` | Gece göğü üst/alt |
| `--city` | `#0A1030` | Şehir silüeti |
| `--city-lit-1` / `--city-lit-2` | `#FFC857` / `#7FD1FF` | Yanan pencereler (%60 / %40), 2×3 px, 8 sn'de bir rastgele söner/yanar |
| `--moon` | `#F4F1E1` | Ay |

**Arayüz yüzeyleri ve metin**
| Belirteç | Hex | Kullanım |
|---|---|---|
| `--sf-0` | `#141E5C` | Panel zemini (sol/sağ sütun) |
| `--sf-1` | `#1A2670` | Kart |
| `--sf-2` | `#22318A` | Seçili / üzerine gelinmiş kart |
| `--sf-in` | `#0D1546` | İç gömük alan: çubuk izi, giriş, devre dışı |
| `--scrim` | `rgba(5,8,28,.72)` | Modal arkası |
| `--ln` | `#2C3D99` | 1 px kenar |
| `--ln-2` | `#3F55BE` | Vurgulu kenar |
| `--focus` | `#FFFFFF` | Klavye odağı halkası 2 px + 2 px `--sf-0` boşluk |
| `--tx-1` | `#F5F7FF` | Ana metin |
| `--tx-2` | `#BAC5F2` | İkincil metin |
| `--tx-3` | `#8C99D6` | Etiket/eksen (≥ 12 px; `--sf-0` üzerinde 5,6:1) |
| `--tx-dis` | `#5D6AA8` | Devre dışı (her zaman ikon ya da açıklamayla) |

**Anlam renkleri** (her biri 300/400/500/600/700 + üstündeki yazı rengi)
| Aile | 300 | 400 | 500 (ana) | 600 | 700 | Üstüne yazı | Anlam |
|---|---|---|---|---|---|---|---|
| Altın `--gold` | `#FFD98A` | `#FFC94D` | `#FFB627` | `#E89A0C` | `#B87300` | `#1E1300` | Para, birincil eylem |
| Kâr `--up` | `#8AF0CB` | `#4FE3AE` | `#1FCB8F` | `#15A976` | `#0B8A60` | `#02261A` | Kâr, olumlu |
| Zarar `--dn` | `#FFB0B7` | `#FF8791` | `#FF5A6A` | `#E5414F` | `#C42A3E` | `#2B0509` | Zarar, likidasyon |
| Bilgi `--info` | `#B5D0FF` | `#7EAEFF` | `#4C8DFF` | `#3A73E6` | `#2559D6` | `#06112E` | Alış çizgisi, bilgi |
| Boss `--boss` | `#FFA3AD` | `#FF7682` | `#FF4D5E` | `#E0354A` | `#7A1E3C` | `#2B0509` | Boss, çöküş; zemin `#3A0F2A` |
| Pati `--pati` | `#E3CFFF` | `#D0AEFF` | `#C08BFF` | `#9F66F0` | `#6B42D6` | `#160A33` | Yalnız Prestij Merkezi ve Koşu Özeti |
| Yıldız | sarı `--star-j #FFD23F`, mavi `--star-s #5CC8FF` | | | | | `#1A1204` / `#03192B` | Jackpot / süper jackpot |
- Kontrol edilmiş oranlar: `#1E1300` / `#FFB627` 10,5:1 · `#02261A` / `#1FCB8F` 8,8:1 · `#2B0509` / `#FF5A6A` 6,5:1 · `--tx-3` / `--sf-0` 5,6:1.
  **Beyaz yazı `#FF5A6A` üstünde kullanılmaz** (3:1, yetersiz). Her yeni çift WCAG AA (4,5:1; büyük yazıda 3:1) ile doğrulanır.

**Katalog renk dünyaları** (sekme, katalog başlığı, açılış kutlaması)
| Katalog | Ana | Koyu | Üstüne yazı |
|---|---|---|---|
| 1 | `#FFB627` amber | `#8A5E00` | `#1E1300` |
| 2 | `#2EC5E8` camgöbeği | `#0E6F86` | `#03202A` |
| 3 | `#7B6CFF` çivit | `#3D2FB8` | `#FFFFFF` (5,2:1) |
| 4 | `#FF5FA2` macenta | `#A8245E` | `#2A0516` |

**Coin renkleri** (ikon dairesi; boss'lar `--boss-500`)
| K1 | Pebble `#E8B86B` · Ember `#FF7A3D` · Nova `#FFD23F` · Titan `#C98A4B` · Meteor `#FF4D5E` |
|---|---|
| K2 | Quasar `#2EC5E8` · Zenith `#4C8DFF` · Omega `#1FCB8F` · Helios `#FFB627` · Magnetar `#FF4D5E` |
| K3 | Aurora `#5BE6B8` · Vortex `#7A6BFF` · Nebula `#C77DFF` · Cosmos `#FF7AC6` · Kara Delik `#FF4D5E` (çekirdek `#0A0A14`) |
| K4 | Eclipse `#F5D06B` · Pulsar `#59B8FF` · Singularity `#E8ECFF` · Infinity `#FF5FA2` · Big Bang `#FF4D5E` |
- Coin ikonu: 40 px daire (telefon 72 sahne px), radyal geçiş: sol üst %20 açık ton → ana renk → kenarda %25 koyu; iç halka 1,5 px `rgba(255,255,255,.35)`;
  ortada glif `#0A0F2E` %70. Glif her coinde farklı (24 px ızgara, 2 px çizgi).

**Prestij ağacı dalları**: Tüccar `#FFB627` (koyu `#8A5E00`) · Otomasyon `#2DD4A7` (koyu `#137A5F`) · Kasa `#4C8DFF` (koyu `#2347A8`) ·
Tecrübe `#FF8A4C` (koyu `#A8481A`) · Göbek `--pati-500 #C08BFF`. Ağaç zemini `#0D1546` + 24 px nokta ızgarası `rgba(126,174,255,.12)`.

**Pati Dükkanı oda/tema renkleri** (mevcut `ROOMS`/`THEMES` bu belirteçlere eşlenir; oda rengi `--room-*`, tema rengi `--gold-*` ve `--info-*` ailesini değiştirir;
anlam renkleri `--up`, `--dn`, `--boss` **hiçbir temada değişmez**).

### 7.3 Grafik (monitör içi)
| Öğe | Değer |
|---|---|
| Zemin | `#0A1240`, üstte 1 px `rgba(255,255,255,.04)` çizgi |
| Izgara | 1 px `rgba(126,174,255,.08)`; 5 yatay, 6 dikey |
| Eksen yazısı | `--tx-3`, 13 px / 600, hizalı rakam; telefonda 30 sahne px |
| Fiyat çizgisi | 2,5 px yuvarlak uç; pozisyon yokken `#E8ECFF`, kârda `--up-400`, zararda `--dn-400`; renk değişimi 200 ms |
| Alan dolgusu | çizgi renginden `α .20` → `α 0` dikey geçiş |
| Alış çizgisi | kesik 6/6, 1,5 px `--info-500` `α .8`; sağda çip "ALIŞ" `--info-500` zemin `#06112E` yazı 12 px / 800 |
| Alış noktası | 10 px daire `--info-500`, 2 px `#0A1240` halka |
| Likidasyon çizgisi | kesik 4/4, 1,5 px `--dn-500`; çip "LİK." `--dn-500` / `#2B0509` |
| Jackpot çizgileri | kesik 8/6, 2 px; sarı `--star-j` "★ +%50", mavi `--star-s` "★ +%150"; alınmış yıldızın çizgisi yok |
| Anlık fiyat çipi | `#E8ECFF` zemin, `#0A1240` yazı, 16 px / 800; pozisyonda kârda `--up-500`/`--on-up`, zararda `--dn-500`/`--on-dn` |
| Çöküş haberi | grafiğin üstünde 32 px bant `#3A0F2A`, sol şerit 4 px `--boss-500`, yazı `--boss-300` 14 px / 700 "SON DAKİKA: …", 240 ms kayarak gelir |
| "Hazır" durumu | ortada kart (`--sf-1`, kenar `--ln-2`, 14 px köşe) "HAZIR · BAŞLA'YA BAS"; fiyat noktası 2 sn'de bir yumuşak nabız (ölçek 1 → 1,15, saydamlık) |

### 7.4 Tipografi
- Yazı tipi: **Inter** (SIL OFL), gömülü base64 woff2 alt kümesi (Latin + Latin Ext-A: ç ğ ı İ ö ş ü), ağırlıklar 500/700/800, toplam ≤ 70 KB.
  Yedek yığın: `-apple-system, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Lisans notu `docs/` altında.
- Bütün rakamlar `font-variant-numeric: tabular-nums`. Para `$` ile; sayı biçimi mevcut `cp()`/`fm()` ile aynı (testler bozulmasın).

| Rol | Masaüstü (sahne px) | Telefon (sahne px, ≥ 30) | Ağırlık | Harf aralığı | Kullanım |
|---|---|---|---|---|---|
| display-xl | 48 / 52 | 96 / 100 | 800 | −0,01em | Bakiye |
| display | 36 / 40 | 72 / 76 | 800 | −0,01em | Kâr yüzdesi, sayaç |
| h1 | 26 / 32 | 52 / 58 | 800 | 0 | Panel/ekran başlığı ("Katalog 1", "Prestij Merkezi") |
| h2 | 20 / 26 | 40 / 46 | 700 | 0 | Kart başlığı |
| body | 16 / 22 | 34 / 42 | 500–600 | 0 | Açıklama |
| label | 13 / 16 | 30 / 34 | 700 | 0,08em BÜYÜK HARF | Bölüm etiketi (yalnız bunlar büyük harf) |
| caption | 12 / 16 | 30 / 34 | 600 | 0 | Alt bilgi |
| cta | 20 / 24 | 40 / 44 | 800 | 0,04em BÜYÜK HARF | BAŞLA, SAT, AL, YENİ KOŞU |
- Büyük harf yalnız `label` ve `cta`'da. Başlıklar cümle düzeninde ("Katalog 1", "Mağaza").

### 7.5 Ölçü, köşe, derinlik
- Aralık ölçeği (4'ün katları): 4, 8, 12, 16, 20, 24, 32, 48. Kart iç boşluğu 12 (telefonda 24), panel iç boşluğu 16.
- Köşe: çip 6 · küçük düğme 10 · kart 14 · panel 18 · modal 24 · hap 999.
- Derinlik (gölgeler **yalnız koyu, renksiz**):
  - `--e1` kart: `inset 0 1px 0 rgba(255,255,255,.06), 0 2px 8px rgba(2,5,24,.35)`
  - `--e2` panel: `inset 0 1px 0 rgba(255,255,255,.07), 0 12px 32px rgba(2,5,24,.50)`
  - `--e3` modal: `0 24px 64px rgba(2,5,24,.65)`
  - Düğme eğimi: `inset 0 1px 0 rgba(255,255,255,.35), inset 0 -3px 0 <ailenin 700'ü>`; basılı: `translateY(2px)` + `inset 0 -1px 0 <700>`, 80 ms.

### 7.6 Bileşenler
**Düğmeler**
| Tür | Zemin | Yazı | Yükseklik masaüstü / telefon | Not |
|---|---|---|---|---|
| Birincil (BAŞLA, AL, YENİ KOŞU) | `linear-gradient(180deg,#FFC94D,#FFB627)` | `#1E1300` cta | 56 / 112 (kart içi 40 / 88) | eğim `--gold-700` |
| SAT (kârda) | `linear-gradient(180deg,#4FE3AE,#1FCB8F)` | `#02261A` | 56 / 112 | metin "SAT · $679,5 ▲ %12,4" |
| SAT (zararda) | `linear-gradient(180deg,#FF8791,#FF5A6A)` | `#2B0509` | 56 / 112 | ▼ ile |
| İkincil | `--sf-2`, 1 px `--ln-2` | `--tx-1` | 40 / 88 | |
| Hayalet | saydam; üzerine gelince `rgba(255,255,255,.05)` | `--tx-2` | 36 / 80 | |
| Devre dışı | `--sf-in`, 1 px kesik `--ln` | `--tx-3` | aynı | **Her zaman neden**: "$1.100 gerek", "Tur bitince", "Pati yetmez · 12/27" |
- Fiyat çipi (mağaza): alınabilirse altın birincil; alınamıyorsa `--sf-in` zemin + `--tx-2` yazı + altında fiyatın biriken yüzdesi kadar dolan 3 px altın çubuk.
- Dokunma hedefi: masaüstü ≥ 32 px, telefon ≥ 104 sahne px.

**Kasa kartı** (sol sütun üstü; para kahramandır)
- Bakiye `display-xl` `--tx-1`, "$" işareti `--gold-400`. Altında `label` "SONRAKİ HEDEF" + "Ember · $100" (body, `--tx-2`).
- İlerleme çubuğu: 8 px yükseklik, hap köşe, iz `--sf-in`, dolgu `linear-gradient(90deg,#0B8A60,#1FCB8F)`, sağda "%63" (`--up-400`, 13 px / 800).
- Koşunun son boss'u açıldıysa hedef ikramdır: "Taze Su · $2.5M" ve çubuk ikram renginde.
- Kâr anında bakiye 600 ms sayarak artar; zararda 300 ms azalır (sallanma yok).

**Coin satırı** (sol liste)
- Yükseklik 72 (telefon 140 sahne px). İkon 40 · ad h2 · fiyat body/700 `--gold-400` hizalı rakam · volatilite pipleri 8 px (dolu `--up-500`, boş `--sf-in`) ·
  sağda iki yıldız pipi 16 px (boş: 1,5 px `--ln-2` çizgi; dolu: `--star-j` / `--star-s`).
- Hâller: **seçili** (zemin `--sf-2`, solda 3 px coin renginde şerit, kenar `--ln-2`) · **kilitli** (zemin `--sf-in`, kilit ikonu `--tx-3`, ilerleme çubuğu altın, "%63") ·
  **boss** (Bölüm 6.3) · **ikram** (Bölüm 6.2) · **tamamlanmış katalog** (sağda küçük ✓ `--up-500`).

**Sekmeler (katalog)**: aktif = katalog ana rengi zemin + üstündeki yazı rengi; pasif = `--sf-in` + `--tx-2`; kilitli = `--sf-in` + kilit `--tx-3`.
**Pati sekmesi/düğmesi yok** (K5).

**Mağaza kartı**: ikon 32 (telefon 64), başlık h2, alt satır body `--tx-2` (hangi coin, seviye), seviye pipleri, sağda fiyat çipi; "i" bilgi düğmesi 24 px hayalet.
"Daha fazla" akordeonu kaldırılır: kartlar kaydırılabilir listede, üstte en önemli 3 (volatilite, kaldıraç, Bobby), bölüm etiketleriyle gruplu.

**İlerleme çubukları** (tek tip): yükseklik 8 (telefon 16), iz `--sf-in`, dolgu ailenin 700 → 500 geçişi, doluluk değişimi 400 ms.

**Bildirim bandı**: üst ortada, monitör başlığının **altında**; zemin `--sf-1`, sol 4 px şerit (türün rengi), başlık h2, alt satır body; giriş 240 ms yukarıdan,
çıkış 200 ms saydamlık. Kutlama bantlarında ikon 32 px.

**Modal**: `--scrim`, kart `--sf-0`, kenar `--ln-2`, köşe 24, `--e3`; başlık h1; kapatma 40 px hayalet ikon düğmesi; açılış 220 ms (ölçek .96 → 1 + saydamlık).

**İpucu (tooltip)**: `--sf-2`, kenar `--ln-2`, 13 px, en çok 240 px genişlik, 120 ms.

### 7.7 Sahne (oda)
Katmanlar (arkadan öne): vinyet → duvar (`--room-1`→`--room-2`) → pencere (sağ üst, kedinin arkasında; çerçeve `--win-frame`, gök `--sky-1`→`--sky-2`,
şehir silüeti, yanan pencereler, ay) → raf (sol üst; 3 kitap `#2E4AA8`/`#7B6CFF`/`#FFB627`, küçük saksı `#1FCB8F`) → lamba (sol, sıcak koni `--lamp`) →
masa (üst `--desk-top`, kenar ışığı `--desk-hl`, ön `--desk-front`) → masa objeleri (kupa `#E8ECFF` ve 4 sn'de bir 2 px buhar, kalemlik, mama kavanozu,
not kâğıdı) → monitör → karakterler → arayüz panelleri → bildirimler.

**Monitör**: çerçeve 18 px, `linear-gradient(180deg,#1B2463,#10174A)`, üstte 1 px `rgba(255,255,255,.08)` ışık; iç ekran köşesi 12; çerçeve altında
"TRADE-OS" 12 px / 700, 0,2em, `--tx-3`; güç ışığı 6 px `--up-500` (parlama yok); boyun 120×70 `#141A40`, taban 360×16 köşe 8.
Ekran üst şeridi: sol sayaç (display, hizalı), "ZAMAN ×1" çipi, orta coin adı (h2) + durum (label), sağ kâr yüzdesi (display, ▲▼ ile renkli).
Alt şerit: kaldıraç segmenti (1x 2x 4x 8x 16x; aktif altın), açıklama body, sağda birincil eylem düğmesi 280×56.

**Karakterler**: piksel sprite'lar **tek ölçekte** (masaüstü 4 sahne px / sanat pikseli, telefon 3), dış hat 1 sanat pikseli `#0A0F2E`
(siyah değil), altında zemin gölgesi elips `rgba(0,0,0,.35)` (keskin kenar). Kedi monitörün sağında **masanın üstünde** oturur (bugünkünün ~1,6 katı),
Bobby solda yer minderinde (minder `#7B6CFF` → `#3D2FB8`). Kaplar karakterin yanında, ikram içeriği kapta görünür.
Bekleme animasyonları seyrek: kedi kuyruk sallama (4–7 sn'de bir), göz kırpma (3–6 sn), Bobby nefes (2 sn döngü, 1 piksel).

**Koşuya göre oda (öneri, P2):** Koşu 1 küçük kiralık oda (çıplak duvar, tek lamba); Koşu 2 raf ve bitki; Koşu 3 daha büyük masa, ikinci ekran silüeti;
Koşu 4 geniş pencere, şehir manzarası. İlerleme hissini görselleştirir. Maliyet orta; kozmetik oda renkleriyle uyumlu olmalı.

### 7.8 İkonlar
- 24×24 ızgara, 2 px çizgi, yuvarlak uç ve birleşim; dolu hâl yalnız seçili/aktif durumda. SVG, `currentColor`.
- Gerekenler: 20 coin glifi, 4 boss glifi, 4 ikram, 2 yıldız, 28 ağaç düğümü, 6 dükkan kategorisi, arayüz (ayarlar, yardım, kilit, onay, ok, pati, kapat,
  ses, bilgi, rapor, robot, kemik, saat, kaldıraç, volatilite, Oto-Tur).

### 7.9 Hareket (motion)
- Eğriler: `--ease-out: cubic-bezier(.2,.8,.2,1)`, `--ease-in: cubic-bezier(.4,0,1,1)`, `--ease-pop: cubic-bezier(.34,1.56,.64,1)` (yalnız ≤ 1,06 ölçekli küçük vurgularda).
- Süreler: mikro 120 ms · kısa 200 ms · orta 320 ms · uzun 600 ms · kutlama ≤ 1.200 ms. Girişi 600 ms'den uzun engelleyen animasyon yok (sekanslar dokunuşla geçilir).

| An | Hareket |
|---|---|
| Düğmeye basma | 80 ms `translateY(2px)`, eğim incelir |
| Kârla satış | bakiye 600 ms sayar; satış noktasından "+$1.234" 24 px yükselip 900 ms'de kaybolur; **≥ +%50'de** 6–10 küçük coin (8 px) yay çizip bakiyeye uçar (600 ms) |
| Zararla satış | kâr etiketi 200 ms'de mercana döner, 160 ms 2 px yatay titreme (yalnız etiket) |
| Likidasyon | ekran kenarında `rgba(255,90,106,.18)` düz yıkama 300 ms; "LİKİDASYON" çipi; ses |
| Yıldız | Bölüm 6.6 |
| Coin açılışı | kilit iki karede kırılır (160 ms), satır soldan kayar (320 ms), bant |
| Katalog açılışı | Bölüm 6.4 |
| İkram | iniş 500 ms yay, dökme 900 ms, kedi 1,6–3 sn |
| Ağaç düğümü alımı | düğüm 1 → 1,06 → 1 (240 ms), bağlantı çizgisi ebeveynden çocuğa 400 ms'de dolar (`stroke-dashoffset`), Pati sayısı 300 ms'de azalır |
| Koşu Özeti | satırlar 120 ms arayla, sayılar 0'dan |
| Ekran geçişleri | saydamlık + 8 px kayma, 220 ms |
- Ayarlarda **"Hareketi azalt"** (ve `prefers-reduced-motion`): parçacık, titreme, kayma kapanır; yalnız saydamlık geçişleri kalır.

### 7.10 Ses (WebAudio sentezi, dış dosya yok)
| Olay | Karakter | Ses düzeyi |
|---|---|---|
| Kâr | iki notalı yumuşak marimba, yükselen (C5→E5), 180 ms | 0,5 |
| Büyük kâr (≥ %50) | üç nota + hafif coin şıngırtısı | 0,6 |
| Zarar | tek alçak, yumuşak "tok" (A2), 140 ms | 0,4 |
| Likidasyon | inen üç nota (E4→C4→A3), 420 ms | 0,5 |
| Jackpot / süper | 4 notalı arpej / 6 nota + ince parıltı | 0,6 / 0,7 |
| Coin açılışı / katalog açılışı | çan / 1,2 sn kısa fanfar | 0,6 / 0,7 |
| Satın alma | hafif kasa "tık" | 0,4 |
| İkramlar | Bölüm 6.2 | 0,6 |
| Kedi / Bobby | kısa miyav, mırlama / yumuşak hav | 0,5 |
- Genel ses, efekt ve arayüz için ayrı kaydırıcılar; sessiz kip; sekme arka plandayken ses yok.

### 7.11 Ekranlar tek tek (amaç · his · içerik · kabul)
1. **Menü**: canlı sahnenin üstünde, bulanık değil, %40 `--scrim`; ortada başlık (h1 52 px) + alt başlık; birincil "Oyna/Devam et", ikincil "Ayarlar",
   (web'de anlamsızsa "Çıkış" kalkar). Kayıt varsa altında "Koşu 2 · Katalog 2 · 1 sa 24 dk". Kabul: 3 sn içinde oynamaya başlanır.
2. **Ana ekran**: sol sütun (kasa kartı, katalog sekmeleri, coin listesi), orta monitör, sağ sütun (mağaza), alt sahne. Göz sırası: bakiye → grafik → eylem düğmesi → sonraki hedef.
   Kabul: 1600×900 ve 844×390'da taşma yok, bütün metinler ≥ belirlenen boyutta.
3. **Otomasyon Merkezi**: robot kartları (doğruluk, kaldıraç, coin seçimi, son 8 sonuç çubuğu yeşil/mercan), toplu gelir özeti "Son 5 dk: +$X (%Y'si robotlardan)".
4. **Ayarlar**: dil, ses (3 kaydırıcı), hareketi azalt, titreşim, test kipi (yalnız geliştirici), kaydı sıfırla (iki adımlı onay), Prestij Merkezi.
5. **Rapor/geçmiş**: son işlemler tablosu (hizalı rakam, ▲▼), koşu istatistikleri, gelir payı (sen/Bobby/robot) yatay yığılmış çubuk.
6. **Bildirimler**: Bölüm 6.14, 7.6.
7. **Prestij sekansı**: Bölüm 6.2, 6.7.
8. **Prestij Merkezi**: v62 belgesindeki yerleşim (`docs/tasarim/prestij-v62.md` 5.3–5.8) bu belirteçlerle: üstte başlık + sekmeler (Pati Ağacı | Pati Dükkanı) + Pati bakiyesi;
   solda Tecrübe sütunu (132 px), ortada harita (göbek 96 px daire, 3 px `--pati-500` halka; düğüm 76×76 köşe 14; dirsek çizgiler 4 px), sağda ayrıntı paneli (380 px).
   Düğüm hâlleri: **alındı** = dolu dal rengi + koyu ikon (`#0A0F24`) + ✓ rozeti · **alınabilir** = `#13204A` zemin + 3 px dal rengi çerçeve + 2,4 sn'de 2 px "nefes" ·
   **Pati yetmez** = alınabilir gibi, maliyet çipi mercan "12/16" · **gizli** = `#101A45` + 2 px dal koyu tonu + ortada dal renginde "?" · **seçili** = 3 px boşluk + 3 px `#F5F7FF` halka.
   Telefonda dal sekmeleri (sol sütunda 4 dikey sekme), düğüm 112×112 sahne px. Alt şerit: Koşu Özeti çipleri + [Sıfırla] + [YENİ KOŞU · Katalog 1–3 →].
9. **Pati Dükkanı**: Bölüm 6.10; ızgara 3 sütun (telefonda 2), kart 160×200 (telefonda 320×360 sahne px).
10. **Final**: Bölüm 6.11.

### 7.12 Telefon
- `#stage.tel` (ölçek ~0,42–0,46). Güvenli alan `--pl/--pr/--pb` korunur. Dikey tutulursa sahne CSS ile döner; dokunma koordinatları doğru eşlenmeli (test et).
- Sol sütun: kasa kartı (bakiye 96 px), sekmeler, coin listesi (satır 140). Sağ sütun: mağaza kaydırılır. Monitör ortada; karakterler alt köşelerde küçük ama tek ölçekte.
- Uzun basma = bilgi; sürükleme eşiği 12 px; titreşim (destekleniyorsa) yalnız kâr, yıldız ve likidasyonda, 10–20 ms.

---

## 8. EKONOMİ VE DENGE

### 8.1 Sabitler (değiştirilmez)
- `calculateTradeResult(b,s,lev,stake,m)`: `delta = stake × lev × (s−b)/b`; `delta ≤ −stake` → likidasyon. `m={g,l,x}` prestij/ağaç düzeltmesi.
- Prestij telafisi: kazanç `×(1+.15·pr)`, zarar `×(1−.15·pr)`, mağaza fiyatları `×(1+.15·pr)` (`PRG=.15`, `E.cf`).
- Fiyat merdiveni `PRICE` (≈ ×12,5 adım) ve coin sayısı değişmez.
- Yeni: `tmod(w,t,tr,u)` ağaç çarpanları (Kendi Emeğin, Hızlı Parmaklar, Seri, Büyük Vurgun, Koleksiyoncu, Kas Hafızası) **çarpımı ×4 ile sınırlı**;
  `TMOFF` yolu aynı kalır.

### 8.2 İkram fiyatı ve kalibrasyon
1. `itemP(r)` saf bölümde (Bölüm 6.1). `foodP`'nin bütün kullanımları (`FOOD`, `needF`, `renderSide`, `buyFood`, sim) `itemP`'ye geçer.
2. `needF(r,e) = itemP(r) × UFD[r] / 100` korunur; `UFD[0..3]` yeniden kalibre edilir.
3. Sim'e ikram adımı raporu eklenir: "ikram açılma süresi" ve "ikram için nakit bekleme süresi" ayrı satırlar.
4. Hedef: ikram adımı ortalama oyuncuda **7–9 dk**; iyi oyuncuda ≥ 3,5 dk.

### 8.3 Kalibrasyon sırası (tek büyük denge değişikliği; önce yedek)
1. Saf bölüm: `itemP`, `JPT`, `JPV=[2,4,8,16]`, `PATI=[10,20,40]`, yeni `TREE` (28 kayıt), `econ` yeni alanları (`docs/tasarim/prestij-v62.md` Bölüm 6, satır 1).
2. `sim.js`: yeni `econ` alanları, işlem başına `{chg, dur}`, seri, yıldız raporu, Tecrübe sayımı, ikram adımı, yeni `REF` yolları (v62 belgesi 4.3; Tecrübe REF[1]: tx1–tx2, REF[2]: tx3–tx4), oyuncu profilleri (8.4).
3. Taban ölçüm (değişiklikten önce) → kaydet.
4. `node araclar/denge/sim.js index.html 5 --kalibre 0 9 8` … `--kalibre 3 9 8` (ayrı süreçler, paralel). Koşu 0 da yeniden: ikram fiyatı değişti.
5. Doğrulama: `node araclar/denge/sim.js index.html 8 v62` + `ROBOTYOK=1` karşılaştırması + profiller.
6. Gerekirse `JPV`/eşik ayarı (yalnız Pati'yi etkiler, süreyi değil).
7. Sonuçlar `docs/prestij-ekonomi-v2.md`'ye "v62" bölümü olarak; karar `ofis/karar-gunlugu.md`.

### 8.4 Hedefler (sim + gerçek oyun)
| Profil | Parametreler (sim) | Hedef dk/coin (her koşu) | Diğer hedef |
|---|---|---|---|
| Ortalama (mevcut model) | mevcut | **7,5–8,5** | toplam ≈ 6–7 sa |
| İyi (mevcut model) | mevcut | 3,5–4,5; v61'den hızlı değil | |
| İlk kez oynayan | tepki 1,2–2,0 sn; +%10–20'de satar; ilk 10 dk 1x, sonra ≤ 2x; geri ödemesi ≤ 5 dk olanı 30 sn gecikmeyle alır | ≤ 12 | ilk işlem ≤ 20 sn, ilk coin ≤ 10 dk |
| Temkinli | tepki 0,8; +%15'te sat, −%10'da kes; 1x–2x; önce volatilite | ≤ 11 | likidasyon ≤ %5 |
| Riskçi | tepki 0,6; jackpot çizgisine kadar tut; en yüksek kaldıraç | ortalama ±%15 | likidasyon %20–35, yıldız oranı en yüksek |
| Hızlı (speedrunner) | tepki 0,35; en iyi karar | ≥ 3,0 | |
| Boşta (idle) | elle oynamaz, 5 dk'da bir girip yükseltme alır | Koşu 1–2: ≥ 2 × ortalama; Koşu 3–4: ≤ 1,6 × ortalama | otomasyon geç oyunda belirleyici ama elle oyunu geçmez |
- Gelir payı (ortalama oyuncu, para cinsinden): her koşuda **oyuncu ≥ %30**, Bobby ≤ %45, robotlar ≤ %45 (D8).
- Robotsuz ortalama oyuncu, 3.–4. koşuda +%25–35 yavaş (otomasyon etkili kalır).
- Yıldız oranları v62 belgesi 2.2 tablosunun ±%20'si içinde.
- Tecrübe: ortalama oyuncu 1. koşu sonunda 2, 2. koşu sonunda 4.

### 8.5 Pati ekonomisi (K9: her koşu daha fazla)
| Koşu | Yıldız (ort / iyi / en çok) | Jackpot Gücü (ort / iyi) | İkram ödülü | Başarım (ort / iyi) | **Toplam (ort / iyi)** | 4. koşu başında birikim |
|---|---|---|---|---|---|---|
| 1 | 25 / 31 / 36 | 0 / 0 | 10 (Su) | 8 / 12 | **43 / 53** | |
| 2 | 74 / 94 / 108 | 16 / 37 | 20 (Süt) | 16 / 24 | **125 / 175** | |
| 3 | 172 / 219 / 252 | 70 / 111 | 40 (Ton) | 32 / 48 | **314 / 418** | **482 / 647** |
| 4 | 369 / 470 / 540 | 124 / 186 | — | — | ~490 / ~650 | yalnız Pati Dükkanı |
- Ağaç toplamı 725 → ortalama oyuncu %60–66, iyi %85–89. Dükkan toplamı ×3 ile 366.
- Ölçüm tahmindir; sim yıldız raporuyla doğrulanır.

---

## 9. TEKNİK UYGULAMA PLANI

### 9.1 Kod düzeni
- CSS: yeni **tek** blok `<style id="v62">` (`</head>`'den önce son): önce `:root` belirteçleri (Bölüm 7.2), sonra bileşenler. Eski bloklardaki kuralları
  ezmek gerekiyorsa açıklamalı; `!important` sayısı **artmamalı** (hedef: azalsın). Ölç: `grep -o '!important' index.html | wc -l`.
- JS: "v62" işaretli blok(lar) v61 bloğundan sonra. Saf bölüm değişiklikleri saf bölümde.
- Katman yöneticisi: `layers.open(name, prio)` / `layers.closeAll()`; prestij başlarken `closeAll()` (H7).
- Bildirim kuyruğu: `notify({prio, kind, title, sub, icon, ms})` (Bölüm 6.14); eski `reward/banner/toast` buna yönlendirilir.

### 9.2 Eklenecek / değişecek işlevler
| Alan | İşlev |
|---|---|
| İkram | `ITEMS[r]` (ad TR/EN, renkler, ikon SVG, ses, damga), `itemP(r)`, `renderSide` ikram satırı, `buyItem` (`buyFood` takma adı korunur), `itemPour(r)`, `itemFed` (`foodFed` takma adı) |
| Boss | `DEF`/`BN` adları, `reward` metinleri, `I18N.en` |
| Yıldız | `jpCheck(ci,chg,who)`, `jpAward(ci,'j'|'s')`, grafik eşik çizgileri, coin satırı pipleri |
| Prestij | `prestigeFeed` → `runSummary()` → `openPrestige()`; `S.pz` içine `stars`, `rj`; `newRun` (`dth` korunur; `js, ss, rj, mj` sıfır) |
| Ağaç | `treeHTML` (v62 yerleşim), `treeClick` (alım yalnız `S.pz`), `respec()`, ilk prestij hediyesi |
| Tecrübe | `frame` içinde çöküş anında açık pozisyon + `settle` likidasyon → `S.dthr` (koşu sayacı ≤ 2) → `S.dth` (≤ 4) |
| Erişim | `#patib` kaldırılır; `deskPrestige()` masa nesnesi; menüde "Prestij Merkezi" |
| Dükkan | fiyat ×3, `SHOPP=6`, devre dışı neden metinleri, sticker `pointer-events:none` |
| Ekonomi | `econ` yeni alanlar, `tmod` genişletme + ×4 tavan, `startPerks`/`openCoin` sarmalayıcı, `asistTick`, `updEn` (Dolu Kap), Oto-Tur (`OTD×.5`) |

### 9.3 Kayıt göçü (sürüm 51)
- Yeni alanlar (varsayılan 0): `js` (sarı yıldız bit maskesi, 20 bit), `ss` (mavi), `dth` (Tecrübe 0..4), `dthr` (bu koşudaki sarsıntı 0..2), `rj` (bu koşu yıldız Pati'si), `mj` (mama jackpotu), `asi` (Asistan anahtarı).
- `"pr"` içermeyen kayıt (v49) → mevcut PRMIG göçü, sonra v51 göçü.
- v50 → v51: eski ağaç (`t1..m4`) silinir; `S.pati = Σ YENİORT[r]` (tamamlanan koşular `S.runs`'tan; `[43,125,314]`), `S.patiT` aynı; `S.pr ≥ 1` ise `ot1` hediye;
  `S.cos` (sahip olunanlar, giyilenler, stickerlar) **aynen korunur**; `S.pz` açıksa `tot` yeni formülle yeniden hesaplanır; `S.fu/S.food` anlamı korunur (eşya = ikram).
- Göç bandı (bir kez): "Prestij sistemi yenilendi. Pati'n yeni ölçeğe çevrildi: N Pati."
- Test: v49, v50 (prestijsiz, prestij ekranında, 2. koşuda, dükkan açık) kayıtları açılır, konsol temiz.

### 9.4 Metin (I18N)
Yeni metinlerin hepsi Türkçe yazılır, `I18N.en` karşılığı eklenir: 4 ikram (ad, damga, ipucu), 4 boss, 28 düğüm (ad + açıklama + Şimdi/Sonraki biçimleri),
yıldız bantları, Koşu Özeti, Tecrübe, sekmeler, devre dışı nedenleri, göç bandı, menü satırları. `const L` gölgelemesine dikkat (o fonksiyonlarda `window.L` ya da yerel ad değişimi).

### 9.5 Performans ve erişilebilirlik
- 60 fps hedef (orta telefon); grafik çizimi ≤ 4 ms/kare; animasyonlar yalnız `transform`/`opacity`; yerleşimi bozan döngü yok.
- Yeni `setInterval` eklenmez (mevcut döngülere bağlan).
- Odak halkası, `aria-label`'lar, renk + işaret kuralı, hareketi azalt.

---

## 10. TEST PLANI

### 10.1 Otomatik
- Mevcut: `runTradeTests()`, `runBobbyTests()`, `runRobotE2E()`, `runBobbyE2E()` (sonuçlar v61 ile aynı), `node araclar/qa/smoke.js` (tamamı).
- Yeni `runJackpotTests()`: eşikler (1. coin/normal/boss), koşu başına ilk-yıldız kuralı, aynı işlemde sarı+mavi, Bobby sayılır, robot yalnız ot8 ile, likidasyon/stop-loss sayılmaz, Süper Şans eşiği.
- Yeni `runPrestigeTests()`: her koşuda doğru ikram ve fiyat (`itemP` = sonraki kataloğun 1. coini; 4. koşu $80Sx); 2. koşuda Katalog 1 sonunda ikram satırı **yok**, Katalog 2 açılır;
  ana ekranda Pati sayısı **görünmez** (`#patib` yok, metinde Pati yok); ağaç koşu içinde alınamaz; Sıfırla iadesi doğru, Tecrübe korunur; Tecrübe koşu başına ≤ 2;
  ilk prestijde ot1 hediye; prestij başında spot/çuval katmanları kapalı (H7); kozmetik yeni koşuda korunur.
- Smoke eklemeleri: v50 → v51 göçü; prestij → Sıfırla → yeni koşu; bant ile grafik başlığı çakışmaz (H6); sol listede ikram satırı görünür alanda (H5); sağ panelde kesik ad yok (H8);
  bütün ekranlarda TR/EN taşma yok; telefonda ≥ 30 px yazı ve ≥ 104 px dokunma hedefi.
- Görsel karşılaştırma: `araclar/qa/goruntu.js` ve `karsilastir.js` ile önce/sonra.

### 10.2 Oyuncu profilleri
Sim'de Bölüm 8.4 profilleri. Ayrıca elle (test kipinde hızlandırılmış) üç senaryo: **ilk kez** (rehberi izle, 10 dk oyna, ilk işlem ve ilk coin sürelerini yaz),
**uzun oturum** (bir koşuyu kesintisiz oyna: sıkılma noktalarını not et), **riskçi** (boss'ta tut, çöküşe yakalan: Tecrübe ve Sigorta deneyimi).

### 10.3 Cihaz matrisi
Masaüstü 1600×900 ve 1366×768 · iPhone 13 yatay 844×390 ve dikey (döndürülmüş) · iPhone SE yatay 667×375 · iPad yatay 1180×820. Hepsinde TR ve EN.
**Gerçek dokunma** ile: ikram sürükleme, Pati Dükkanı (aç, al, kullan, sticker yerleştir/döndür), ağaçta düğüm seçimi, kaydırma.

### 10.4 Elle senaryolar
A) Temiz başlangıç → ilk 5 dk (Bölüm 6.13 ölçütleri). B) Koşu 1 sonu → Su → Koşu Özeti → ağaç → Koşu 2. C) Koşu 2'de Katalog 1 sonu (ikram yok, Katalog 2 kutlaması).
D) Prestij ekranındayken sayfayı yenile (`S.pz` geri gelir). E) İkram sürüklenirken sayfayı yenile. F) Prestij ekranında dil değiştir. G) Hareketi azalt açık.
H) Eski kayıtlar (v49, v50 çeşitleri). I) Test kipi kapalıyken bakiye ve fiyatlar gerçek.

### 10.5 Görsel değerlendirme ölçeği (her ekran, önce/sonra)
12 ekran (menü, ana masaüstü, ana telefon, tur içi kâr, tur içi zarar/likidasyon, boss çöküşü, ikram satırı, dökme, Koşu Özeti, ağaç masaüstü, ağaç telefon, dükkan)
için 1–5 puan: **Canlılık** (soluk değil) · **Olgunluk** (bebek oyunu değil) · **Sıcaklık** (fazla ciddi değil) · **Tutarlılık** (tek dil) · **Okunurluk** · **Ticari özen**.
Geçme: her ölçütte ≥ 4. Önce kendin puanla ve gerekçe yaz; en az iki iyileştirme turu yap; sonra kullanıcıya göster.

---

## 11. ÇALIŞMA YÖNTEMİ VE ONAY NOKTALARI

| Aşama | Ne | Çıktı |
|---|---|---|
| 1. Tam keşif | Kodu, `docs/`, `ofis/`, bu belgeyi oku; oyunu Playwright ile baştan sona oyna (test kipi hızlı); Bölüm 4'ü doğrula ve genişlet | Notlar |
| 2. Sistem haritası | Sistemler ve etkileşimleri (para akışı, ilerleme kapıları, bot payları), döngü diyagramı | `docs/tasarim/v62-analiz.md` |
| 3. Eleştirel değerlendirme | Güçlü/zayıf yanlar, Bölüm 4'e ekler, kullanıcı isteklerinin eleştirisi (ör. ikram fiyatının etkisi, tekrar sıkıntısı) | aynı belge |
| 4. Fikirler | Her fikir 5 soruyla (Bölüm 0.5), artı/eksi/yan etki | aynı belge |
| 5. Önceliklendirme | Etki/maliyet/risk (Bölüm 12'yi güncelle) | aynı belge |
| **ONAY 1** | Kullanıcıya kısa özet + **6 statik maket** (ana ekran masaüstü, ana ekran telefon, ikram satırı ve dökme, Koşu Özeti, prestij ağacı, Pati Dükkanı) `tasarim/v62-maket/` içinde HTML + PNG. Görsel yönün onayı alınmadan büyük görsel uygulama yok. P0 hatalar beklemeden düzeltilebilir | maket + özet |
| 6. Uygulama | S1 P0 hatalar (H1–H9) · S2 prestij yapısı (ikramlar, fiyat, boss adları, Pati gizleme, erişim) · S3 yıldızlar + ağaç + Tecrübe + göç · S4 denge (sim) · S5 görsel belirteçler + bileşenler · S6 sahne + karakterler · S7 hareket + ses · S8 telefon cilası | kod + testler |
| **ONAY 2** | S4 sonrası sim tablosu; S6 sonrası önce/sonra görüntüler | rapor |
| 7. Test | Bölüm 10'un tamamı | test çıktıları |
| 8. Son değerlendirme | Bölüm 4 tablosunu yeniden doldur: çözüldü / kısmen / kaldı; yeni zayıflıklar; sonraki adımlar | `docs/tasarim/v62-analiz.md` sonu |
- Her sprint sonunda: testler + smoke + ekran görüntüleri + `surum.sh` ile kayıt (geliştirme dalı). Kullanıcı istemeden PR yok.

---

## 12. ÖNCELİKLENDİRME

| # | İş | Etki (1–5) | Maliyet | Risk | Sıra |
|---|---|---|---|---|---|
| 1 | H1/H2 boss adları + "mama" karışıklığı | 5 | Küçük | Düşük | S1 |
| 2 | H3 Pati'yi ana ekrandan kaldır + erişim | 5 | Küçük | Düşük | S1 |
| 3 | H7 dükkan erişimi/katman yöneticisi/neden metinleri | 5 | Orta | Orta | S1 |
| 4 | H5/H6/H8 liste kırpma, bant çakışması, kesik ad | 3 | Küçük | Düşük | S1 |
| 5 | İkramlar (Su/Süt/Ton/Altın Mama) + `itemP` | 5 | Orta | Orta (denge) | S2 |
| 6 | Yıldızlar + Koşu Özeti | 5 | Orta | Orta | S3 |
| 7 | v62 ağaç + Tecrübe + Respec + göç | 5 | Büyük | Orta | S3 |
| 8 | Denge (ikram, ağaç, D8 oyuncu payı, D3 tekrar) | 5 | Orta | Yüksek | S4 |
| 9 | Görsel belirteçler + bileşenler | 5 | Büyük | Orta | S5 |
| 10 | Sahne (oda, monitör, karakter ölçeği) | 5 | Büyük | Orta | S6 |
| 11 | Hareket + ses | 4 | Orta | Düşük | S7 |
| 12 | Telefon cilası | 5 | Orta | Orta | S8 |
| 13 | Koşuya göre oda (öneri) | 3 | Orta | Düşük | sonra |
| 14 | Final sonrası serbest oyun (öneri) | 2 | Küçük | Düşük | sonra |
| 15 | CSS temizliği (`!important` azaltma) | 2 | Büyük | Orta | parça parça |

---

## 13. TESLİM, RAPOR VE YASAKLAR

**Teslim:** `index.html`; güncel `CLAUDE.md` (oyun özeti, kayıt v51, tasarım v62), `docs/kod-haritasi.md` (v62 bölümü), `docs/prestij-ekonomi-v2.md` (v62 ölçümleri),
`docs/tasarim/v62-tasarim.md` (uygulanan sistem, belirteçler), `docs/tasarim/canli/v62/` (önce/sonra görüntüler), `ofis/karar-gunlugu.md`, `ofis/ogrenilenler.md`,
`ofis/oyuncu-geri-bildirimi.md`. Kayıt `araclar/surum.sh` ile geliştirme dalına.

**Kullanıcıya rapor:** Türkçe, kısa; ne değişti, kanıt (görüntü, sim tablosu, test sonucu), nasıl oynanır (dal ya da birleştirildiyse GitHub Pages), açık kararlar.
Olmayanı olmuş gibi yazma; başarısız testi saklama.

**Yasaklar:** kayıt anahtarını/formatını bozmak · para hesabında float · ikinci işlem formülü · glow/neon · emoji · soluk/gri "olgunluk" · kalın siyah kontur ve oyuncak
plastik görünüm · ana ekranda Pati sayısı · manipülatif mekanik · kullanıcı istemeden PR · onaysız büyük görsel uygulama (ONAY 1) · aynı oturumda ikinci büyük denge değişikliği ·
`tasarim/v62/` kopyasını denetlemeden birleştirmek · sütun genişliklerini büyütmek.

---

## 14. AÇIK KARARLAR (önerilen varsayılan ile; kullanıcı aksini söylemezse varsayılan uygulanır)

| # | Soru | Varsayılan | Gerekçe |
|---|---|---|---|
| 1 | 3. koşunun ikramı | **Ton Balığı** (alternatif: Somon, Kedi otu) | Su → süt → ton → ziyafet doğal bir "zenginleşme" sırası |
| 2 | 4. koşunun ikramının adı | **Altın Mama** | Günlük "mama paketi" işiyle karışmasın |
| 3 | İkram fiyatına +%15/prestij uygulansın mı | **Hayır**, tam sonraki kataloğun 1. coini | Kullanıcının kuralı; telafi `UFD` ile |
| 4 | Tekrar kataloglar hızlı mı (6.12) | **Evet**: ilk kez 9–10 dk, tekrar 5–6 dk, ortalama 8 | Sıkıntıyı azaltır; kullanıcı eşit isterse eşit |
| 5 | Koşu içinde yıldız sayacı nerede | Yalnız coin satırı pipleri + katalog başlığında "★ 9/10" | K5'e uyar, beklenti korunur |
| 6 | Koşuya göre gelişen oda | Evet, P2 | İlerleme hissi |
| 7 | Yazı tipi | Gömülü Inter alt kümesi (≤ 70 KB) | Tutarlı, hizalı rakam, her cihazda aynı |
| 8 | Final sonrası | Serbest oyun (prestij yok) | Oyuncu odasını ve kozmetiklerini kullanmaya devam eder |

---

## EK — SON KABUL KONTROL LİSTESİ
- [ ] K1–K14'ün her biri karşılandı (her biri için kanıt satırı).
- [ ] H1–H9 kapandı; D1–D8 için ölçülmüş iyileşme var.
- [ ] Sim: ortalama 7,5–8,5 dk/coin (her koşu), iyi 3,5–4,5, oyuncu gelir payı ≥ %30, ikram adımı 7–9 dk.
- [ ] Bütün otomatik testler + smoke geçti, konsol temiz, v49/v50 kayıtları açıldı.
- [ ] Cihaz matrisi + gerçek dokunma testleri geçti; TR/EN taşma yok.
- [ ] Görsel ölçek: 12 ekranın her birinde 6 ölçütün hepsi ≥ 4 (önce/sonra görüntüleriyle).
- [ ] Belgeler ve ofis günlükleri güncellendi; kayıt geliştirme dalında.
