# Prestij v62: Scritchy tarzı Pati sistemi (tasarım belgesi)

Durum: **TASLAK, Yönetici onayı bekliyor.** Kod yazılmadı, `index.html` değişmedi.
Yazan: prestij sistemi tasarımcısı (ajan), 2026-11-30.
Kullanıcı geri bildirimi (11-30, 2): "Prestij maddeleri saçma, Scritchy Scratchy ile alakası yok. Bebek oyunu gibi. Scritchy Scratchy'deki gibi olsun."

Değişmeyenler (kullanıcı kararı): prestij her katalog sonunda (mama al, kediye yedir, başa dön), 4. katalog bitince oyun biter; prestij bonusları
fiyatlarla telafi edilir (ortalama oyuncu için coin başına ~8 dk); Pati Dükkanı (kozmetik) kalır; kayıt anahtarı/formatı bozulmaz.

---

## 1. Araştırma özeti

### 1.1 Yöntem ve sınırlar
- 17 web araması yapıldı (çoğu "extended" kipte; EN ve JA). Sayfa açma (WebFetch) bu ortamda thegamer.com, steamcommunity.com ve
  scritchy-scratchy.wiki için **DNS düzeyinde engelli**. Bu yüzden bu sitelerden yalnız arama motoru özetleri okunabildi; aracın kuralı gereği
  başka siteler denenmedi. Bu sitelerin açılması gerekirse ortamın ağ ayarlarına eklenmeleri gerekir.
- **Erişilen tek birincil sayılabilecek kaynak:** GitHub'daki açık kaynak kayıt düzenleyici (`raitnigol/scritchy-scratchy-save-editor`).
  Depo klonlandı, README ve `index.html` içindeki `KNOWN` listeleri okundu. Oyunun gerçek kayıt dosyasındaki alan adlarını ve
  **satın alınmış prestij yükseltmelerinin kimliklerini** veriyor. Etkileri ve maliyetleri vermiyor.
- Fan siteleri birbiriyle çelişiyor. Bir kısmı yapay zekâ ile üretilmiş SEO sayfası gibi duruyor: kayıttaki kimliklerde olmayan adlar uyduruyorlar
  (aşağıda "uydurma olabilir" listesi). Kayıt kimliği listesi ile doğrulanabilen adlara daha çok güvendim.

### 1.2 Prestij parası: Jackpot Points (JP)
| Bulgu | Kaynak | Güven |
|---|---|---|
| JP **koşu içinde** jackpotlardan kazanılır. Her bilet türünde koşu başına **yalnız ilk** jackpot sayılır, süper jackpot da ayrıca bir kez sayılır | Steam tartışması "How do I get prestige points?"; kayıt: `layerOne.jackpotsGotten` ve `superJackpotsGotten` **bilet kimliği dizisi** (küme mantığı, sayaç değil) | **Yüksek** (oyuncu + kayıt yapısı) |
| Süper jackpot, o bilette normal jackpot alındıktan sonra açılır. Katalogda bilet adının yanında **mavi yıldız** ile gösterilir; normal jackpot **sarı yıldız** | Destructoid; Steam tartışması ("yellow stars / blue stars") | Orta-yüksek |
| Süper jackpotun gerçek değeri normal jackpotun 2 katı (ekrandaki değer hatalı) | Steam "JP Grinding" tartışması | Orta (tek oyuncu testi) |
| Son kataloglardaki jackpotlar çok daha değerli ("en çok puan son katalogdan") | Steam tartışmaları | Orta; kesin sayılar çelişkili (Kat.4 bilet başına ~250 JP? / Kat.4 toplam ~500?) |
| Tam bir koşu, bütün jackpotlarla ~700 ile ~2.050 JP getirir; bütün ağaç ~21.000 ile 28.450 JP; "10'dan fazla koşu × 1.500–2.000 JP" | Steam rehberleri, JA blogları (siranami-gamer, ushikoblog) | Orta (oyuncu raporları, sürüme bağlı) |
| JP'yi artıran ağaç düğümü: **Jackpot Power**, jackpot başına +1 JP, 5 seviye, maliyet **2/4/8/16/32** | 3 kaynak uyumlu (wiki tablosu, ikinci wiki rehberi, NeonLightsMedia) | **Yüksek** |
| Prestij düğmesi para hedefine (sol üst) ulaşınca açılır; basılı tutunca koşu biter ve prestij ekranı açılır. Koşuyu terk etmek JP vermez | wiki rehberi, Steam duyurusu (özet) | Orta |
| İlk prestij bedava bir kalıcı yükseltme verir (v0.7 demo devlog) | geliştirici devlogu (itch.io) | Orta-yüksek |
| Prestij ekranında **"Respec JP"** düğmesi var (ağacı sıfırla, JP iade) | rehber özeti | Orta (iade oranı bilinmiyor) |

### 1.3 Ağacın yapısı
- **Kayıttaki prestij kimlikleri (27, kesin):** Muscle Memory, Night Market, Allowance, Super Lucky, Starter Kit, Tool Belt, Jackpot Power, Booster Kit,
  Electric Fan, Completionist, Self Made Millionaire, Big Winner, Pet Lover, Picky Eater, Air Condition, Less is More, Recycling, Smart Investment,
  Time Travel, Fully Automated, Dishwasher, Fine Dining, PlateMaster5000, Experienced, Clean Freak, Shopping Spree, Magic.
  Bu liste bir oyuncunun kaydından çıkarılmış. Yalnız **o oyuncunun aldığı** yükseltmeleri içeriyor olabilir.
- Sonraki rehberlerde ek adlar var: Ignorance is Bliss, Collector, Learn by Doing, Built Different, "Rebirth 1". Büyük olasılıkla sonraki yamalarda eklendiler.
  Bu durumda toplam **~31 düğüm** olur.
- **Ölüm (Final Chance) bonusları:** ağacın **en solundaki 4 düğüm satın alınmaz**. İlk 4 Final Chance ölümünde sırayla kendiliğinden açılır:
  Muscle Memory (tüm biletler +%25), Allowance ($100 ile başla), Super Lucky (süper jackpot daha az nadir), Time Travel (Yumurta Saati ile başla).
  Birden çok kaynak bu konuda uyumlu, güven **yüksek**. Kayıttaki 27 kimlik = 23 satın alınan + 4 ölüm bonusu.
- "3 ana dal, her biri 9 alt yükseltme" iddiası yalnız tek bir fan sitesinde (tposegaming) var. Başka bir site "8 yükseltme" diyor. **Doğrulanamadı.**
  27 = 3 × 9 sayısal olarak tutuyor ama 4'ü ölüm bonusu olduğu için bu bir rastlantı olabilir.
- Ekran (TheGamer özeti): "üstte üç seçenek var; öncekiler açıldıkça yenileri görünür; bazıları önceki açılmadan seçilemez". Ölüm bonusları en solda.
  Resmî ekran görüntüsü açıklaması: Prestij paneli, Jack Point toplamı, **dallanan ağaç**, **seçili düğüm ayrıntı paneli**, Prestige ve Respec düğmeleri.
  Bir rehbere göre Prestij panelinde **Challenges** sekmesi de var (doğrulanamadı).
- **Bilinmiyor:** düğüm şekli (kare/daire), çizgi stili, kilitli/açık renkleri, ikonlar, arka plan. Hiçbir kaynak görseli tarif etmiyor.
  İncelemeler oyunun genel görünümünü "temiz, parlak, minimal ama hoş" diye anlatıyor. **Bölüm 5'teki ekran, Scritchy'nin bilinen yapısına
  (üstte 3 başlangıç, aşağı açılan dallar, solda kendiliğinden açılan sütun, sağda ayrıntı paneli, yavaş açılma, Respec) dayanıyor.
  Görsel ayrıntılar bizim tasarımımız; Scritchy'nin kopyası değil.**

### 1.4 Bilinen düğümler (maliyet: seviye başına JP)
| Düğüm | Etki | Seviye | Maliyet dizisi | Kaynak sayısı / güven |
|---|---|---|---|---|
| Starter Kit | Koşuya Scratch Bot ile başla | 1 | 1 | 3 / yüksek |
| Booster Kit | Bot daha çok kapasite, güç ve hızla başlar | 5 | 2, 3, 4, 6, 10 | 2 / orta-yüksek |
| Tool Belt | Koşuya Big Sponge (kazıma aleti) ile başla | 5 | 1, 2, 4, 8, 16 | 3 / yüksek |
| Jackpot Power | Jackpot başına +1 JP | 5 | 2, 4, 8, 16, 32 | 3 / yüksek |
| Big Winner | Jackpotlu biletlere +%15 | 7 | 1, 2, 4 … 64 (×2) | 2 / orta |
| Less is More | Jackpotsuz biletlere +%30 | 10 | 2, 3, 4, 6, 10, 15, 22, 34, 51, 76 (~×1,5) | 1–2 / orta |
| Self Made Millionaire | Elle kazınan biletlere +%20 | 10 | 2, 4 … 1024 (×2) | 2 / orta |
| Clean Freak | Day Job (bulaşık işi) +%20 | 10 | 10, 15, 22, 33, 50, 75, 113, 170, 256, 384 (×1,5) | 2 / orta |
| Completionist | Tamamen kazınan biletlere +%20 | 5 | 3, 4, 6, 10, 15 | 1–2 / orta (bir kaynak farklı) |
| Smart Investment | Bilet seviyesi başına +%10 | 5 | 15, 30, 60, 120, 240 | 2 / orta |
| Experienced | Bilet en yüksek seviyesi +10 | 5 | ? | 2 / orta (bir kaynak farklı) |
| Recycling | Kazanan bileti çöpe atınca 3 kat XP | 5 | 1, 3, 9, 27, 81 (×3) | 1 / düşük-orta |
| Ignorance is Bliss | Hiç kazınmamış her sembol alanı için +%10 | 5 | 1, 2, 4, 8, 16 | 2 / orta |
| Collector | Masadaki her farklı bilet türü için +%5 | 10 | ? | 2 / orta |
| Electric Fan | Vantilatöre pil, daha uzun çalışır | 1 | 8 | 2 / orta |
| Air Condition | Koşuya Vantilatör ile başla | 1 | 30 | 2 / orta |
| Pet Lover | Koşuya Mundo (yardımcı) ile başla | 1 | 50 | 2 / orta |
| Picky Eater | Mundo kötü biletleri atar | 1 | 250 | 1 / orta |
| Dishwasher | Bot bulaşık (Day Job) yıkar | 1 | 40 | 1–2 / orta |
| Fine Dining | Day Job'a jackpot + süper jackpot ekler | 1 | 120 | 2 / orta |
| PlateMaster5000 | Day Job seviye sınırı kalkar, 2 kat hızlı seviye atlar | 1 | 750 | 2 / orta |
| Shopping Spree | Biletlerde toplu alım | 1 | 60 | 2 / orta |
| Fully Automated | Koşuya Subscription Bot (otomatik bilet alıcı) ile başla | 1 | 350 | 2 / orta |
| Magic | Koşuya Spell Book ile başla | 1 | 35 | 2 / düşük-orta |
| Night Market | Prestij ekranından açılan kozmetik dükkânı (5 ile 10 JP arası) | 1 | 5–10 | 3 / orta |
| Muscle Memory · Allowance · Super Lucky · Time Travel | Ölüm bonusları (yukarıda) | – | satın alınmaz | 3+ / yüksek |

**Maliyet dilinin özeti (asıl öğrenilen):** (a) "koşuya X ile başla" düğümleri ucuz ve tek seviye (1–50); (b) "başlattığın şeyi güçlendir" düğümleri
çok seviyeli, yavaş artan (2, 3, 4, 6, 10); (c) oyun tarzı çarpanları (elle, jackpotlu, jackpotsuz, tam kazınmış) 5–10 seviye, **katlanan**
maliyet (×2 ya da ×1,5); (d) Day Job'un kendi küçük hattı var (Clean Freak, Fine Dining, Dishwasher, PlateMaster); (e) meta düğüm Jackpot Power
ağacın kendisini hızlandırır; (f) kozmetik dükkân (Night Market) prestij ekranından JP ile açılır. **Bizdeki Pati Dükkanı, Night Market'ın birebir karşılığı.**

### 1.5 Yöneticinin listesindeki düzeltmeler
- **Muscle Memory "prestijde yükseltme korunur" değil.** Birden çok kaynağa göre 1. ölüm bonusu: tüm biletler +%25.
- **Head Start Capital, Lucky Legacy, Speed Demon** (ayrıca fan sitelerinde: Jackpot Magnet, Scratch Memory, Lucky Charm, Steel Grip) kayıt kimliği
  listesinde **yok**. Büyük olasılıkla SEO sitelerinin uydurması. Başlangıç parası işini Allowance görüyor ($100, ölüm bonusu).
- **Scratch Luck** bir prestij düğümü değil, koşu içi yükseltme (`upgradeDataDict`).

### 1.6 Kaynaklar
- GitHub kayıt düzenleyici (klonlandı, birincil): https://github.com/raitnigol/scritchy-scratchy-save-editor
- Steam tartışmaları: https://steamcommunity.com/app/3948120/discussions/0/84031737849460614/ ·
  https://steamcommunity.com/app/3948120/discussions/0/84032037661468971/ · https://steamcommunity.com/app/3948120/discussions/0/800090666243836511/ ·
  https://steamcommunity.com/app/3948120/discussions/0/800090666243859558/
- Steam rehberleri: https://steamcommunity.com/sharedfiles/filedetails/?id=3708566865 · https://steamcommunity.com/sharedfiles/filedetails/?id=3805330708 ·
  https://steamcommunity.com/sharedfiles/filedetails/?id=3693017359
- TheGamer: https://www.thegamer.com/scritchy-scratchy-prestige-jackpot-points-best-guide/
- NeonLightsMedia: https://www.neonlightsmedia.com/blog/scritchy-scratchy-prestige-jackpot-points-guide
- Fan wikileri (düşük-orta güven): https://www.scritchy-scratchy.wiki/prestige/scritchy-scratchy-prestige-upgrades ·
  https://www.scritchy-scratchy.wiki/guide/scritchy-scratchy-upgrade-guide · https://scritchyscratchy.wiki/prestige/ ·
  https://scritchyscratchy.cc/scritchy-scratchy-prestige-jack-points · https://tposegaming.com/scritchy-scratchy-prestige/
- Geliştirici devlogları: https://lunchmoneygames.itch.io/scritchy-scratchy/devlog/1336711/big-demo-update-and-more ·
  https://lunchmoneygames.itch.io/scritchy-scratchy/devlog/1082579/new-big-update
- Süper jackpot ve mavi yıldız: https://www.destructoid.com/?p=1194774
- JA: https://siranami-gamer.com/scritchy-scratchy2/ · https://ushikoblog.com/scritchy-scratchy-playmemo01/
- İncelemeler (görünüm): https://www.peapodgirlgaming.com/blog/review-scritchy-scratchy · https://www.neonlightsmedia.com/blog/scritchy-scratchy-review

**Genel güven:** Mekanik (koşu içi jackpot ile JP, ilk-jackpot kuralı, süper jackpot, ölüm bonusları, çekirdek düğümler, katlanan maliyet,
Respec, kozmetik dükkân): **yüksek-orta**. Kesin sayılar: **orta-düşük**. Ekranın görsel dili: **bilinmiyor**.

---

## 2. Mekanik

### 2.1 Neden değişiyor (teşhis)
v60/61 ağacı neden "saçma" ve "bebek oyunu" bulundu, Scritchy ile karşılaştırma:
| v61 | Scritchy | v62 |
|---|---|---|
| Pati yalnız prestij anında (taban + 3 başarım), koşu içinde heyecan yok | JP **koşu içinde**, jackpot anında kazanılır; her bilette sarı ve mavi yıldız toplanır | Her coinde koşu başına **sarı yıldız (JACKPOT)** ve **mavi yıldız (SÜPER JACKPOT)** |
| 12 düğüm, 1–3 seviye, maliyet 1–4: oyuncak ölçeği | ~27–31 düğüm, 5–10 seviye, ×2 / ×1,5 / ×3 katlanan maliyet, 1'den 1024'e | **28 düğüm** (24 satın alınır + 4 Tecrübe), 1–5 seviye, maliyet 1'den 64'e, katlanan diziler |
| "Koşuya X ile başla" yalnız Bobby ve Oto-Tur | Her alet için "ile başla" + "başlattığını güçlendir" çifti | Bobby, Oto-Tur, Otomasyon Merkezi/robot, kaldıraç, volatilite için çiftler |
| Day Job karşılığı yok | Day Job hattı (Clean Freak, Fine Dining, Dishwasher) | **Kedi mama işi** hattı (Mama Ustası, Gurme Mama) |
| Kendiliğinden açılan düğüm yok | En solda 4 ölüm bonusu | Solda **Tecrübe** sütunu: ilk 4 boss çöküşüne yakalanma |
| Ağaç koşu ortasında da alınıyordu | JP prestij ekranında harcanır | Ağaç **yalnız prestij ekranında** alınır (koşuda görüntülenir); dükkân her zaman açık |
| Respec yok | Respec JP | Prestij ekranında **Sıfırla** (tam iade) |

### 2.2 Pati kazanımı: yıldızlar (koşu içinde)
**Kural (oyuncuya tek cümle):** "Bir coin, sen içindeyken jackpot çizgisini geçerse ve o işlemi kârla kapatırsan o coinin **sarı yıldızını**
alırsın. Süper çizgiyi geçersen **mavi yıldızını** alırsın. Her yıldız her koşuda bir kez."

- **Ölçüt:** işlemin **ham coin hareketi** = satış fiyatı / alış fiyatı − 1 (kaldıraçtan bağımsız; `calculateTradeResult(...).chg`).
  Neden kaldıraçlı kâr değil: 8x kaldıraçta +%100 kâr için %12,5 hareket yetiyor; böyle bir kural kaldıraç satın alımını ödüllendirir, zamanlamayı değil.
  Ham hareket kuralında jackpot anı zaten büyük kaldıraçlı kârla aynı anda gelir (8x'te +%50 hareket = +%400 kâr).
- **Eşik tablosu** `JPT[ci] = [jackpot, süper]` (saf bölüm):

| Coin türü | Jackpot (sarı) | Süper (mavi) | Gerekçe |
|---|---|---|---|
| Kataloğun 1. coini (Pebble, Quasar, Aurora, Eclipse; genlik yarım, en çok sv3) | **+%25** (×1,25) | **+%75** (×1,75) | Genlik yarıya iniyor (`K.amp=AMP/2`) |
| 2.–4. coin (normal) | **+%50** (×1,5) | **+%150** (×2,5) | |
| Boss (sv1'de sabit, çalkantılı, %25 çöküş) | **+%25** | **+%50** | Volatilite yükseltilemiyor. Süper için **çöküş riskine rağmen tutmak** gerekiyor |

- **Kim sayılır:** oyuncu (`w==='Sen'`) ve Bobby (`w==='R'`). Robotlar yalnız **Yıldız Avcısı** (ot8) düğümüyle sayılır.
  Likidasyon ve stop-loss kapanışları sayılmaz (zaten eksi). Aynı işlem ikisini birden verebilir: önce sarı, sonra mavi.
- **Yıldız değeri** `JPV = [2, 4, 8, 16]` Pati (coinin kataloğu 1..4; Scritchy'de olduğu gibi son kataloglar çok daha değerli).
  Süper = 2 × jackpot. Boss = 2 ×. Jackpot Gücü: yıldız başına +1 Pati / seviye.

| Katalog | Normal coin sarı / mavi | Boss sarı / mavi | Katalog en çok (5 coin) |
|---|---|---|---|
| 1 | 2 / 4 | 4 / 8 | 36 |
| 2 | 4 / 8 | 8 / 16 | 72 |
| 3 | 8 / 16 | 16 / 32 | 144 |
| 4 | 16 / 32 | 32 / 64 | 288 |

**Ölçüm (oyunun kendi `genK`/`botPlan` kodu, `sim.js` insan modeli, 2.000–3.000 tur; betik: oturum scratchpad'i `olcum/jp.js`, `jp2.js`).**
Tur başına "bu turda eşiği geçen bir işlem" olasılığı, %:

| Coin / volatilite sv | Ortalama oyuncu +50 / +100 / +150 | İyi oyuncu +50 / +100 / +150 |
|---|---|---|
| Normal coin sv1 (N=64, çok çalkantılı) | 3 / 0 / 0 | 3 / 0 / 0 |
| Normal coin sv3 | 7–11 / 1 / 0 | 60–64 / 14–18 / 4–6 |
| Normal coin sv4 (en sakin) | **41–43 / 16–19 / 8–10** | **75–77 / 39–43 / 21–27** |
| 1. coin sv3: +25 / +75 | 38 / 7 | ~60 / ~18 (tahmin) |
| Boss (tutan oyuncu): +25 / +50 | 14,5 / 2,4 | aynı (boss'ta beceri az etkili) |
| Bobby sv10, coin sv4: +50 / +100 | 67 / 32 | |

Sonuç: **volatilite seviyesi almak yıldız avının anahtarı** (ana mağaza yükseltmesiyle güzel bir bağ). Ortalama oyuncu sarı yıldızların
neredeyse hepsini, mavilerin ~%60'ını, boss mavisinin ~%40'ını alır. İyi oyuncu mavilerin ~%90'ını alır. Fark, "yıldız avcılığı" becerisinden gelir.

### 2.3 Prestij anı (mama yedirilince)
- **Mama ödülü (taban):** `5 × JPV[son katalog]` → koşu 1: **10**, koşu 2: **20**, koşu 3: **40** Pati.
- **Koşu başarımları** (her biri `2 × JPV[son katalog]` → 4 / 8 / 16):
  - **Temiz koşu:** koşuda hiç likidasyon yok (mevcut `S.rs.liq`).
  - **Boss avcısı:** boss coinde 3 kârlı tur (mevcut `S.rs.boss`).
  - **Tam koleksiyon** (yeni; eski "Rekor işlem"in yerine, çünkü o artık yıldızların işi): koşunun bütün coinlerinde sarı yıldız.
- v61'deki "boss açılınca +2 Pati" kalkar (boss yıldızları bu işi görüyor).
- **İlk prestij hediyesi** (Scritchy v0.7'deki gibi): ilk prestijde **Sadık Dost** (ot1) bedava verilir.

### 2.4 Koşu başına Pati tahmini
Varsayım (Bölüm 2.2 ölçümünden): ortalama oyuncu sarı ~%99 normal / %96 boss, mavi ~%60 normal / %40 boss; iyi oyuncu mavi ~%92 / %55.
Ortalama oyuncu 3 başarımın 2'sini, iyi oyuncu 3'ünü alır. Jackpot Gücü seviyesi REF yoluna göre. **Tahmindir; sim'e yıldız raporu eklenip doğrulanmalı.**

| Koşu | Yıldızlar ort / iyi / en çok | Jackpot Gücü ort / iyi | Mama ödülü | Başarım ort / iyi | **Toplam ort / iyi** | Ağaca harcanabilir birikim ort / iyi |
|---|---|---|---|---|---|---|
| 1 (Kat.1) | 25 / 31 / 36 | 0 / 0 | 10 | 8 / 12 | **43 / 53** | 43 / 53 |
| 2 (Kat.1–2) | 74 / 94 / 108 | 16 / 37 | 20 | 16 / 24 | **125 / 175** | 168 / 229 |
| 3 (Kat.1–3) | 172 / 219 / 252 | 70 / 111 | 40 | 32 / 48 | **314 / 418** | **482 / 647** |
| 4 (final) | 369 / 470 / 540 | 124 / 186 | – | – | ~490 / ~650 | yalnız Pati Dükkanı |

- **Ağaç toplamı 725 Pati** (Bölüm 3). 4. koşunun başında ortalama oyuncu ağacın **~%60–66**'sını, iyi oyuncu **~%85–89**'unu alabilir.
  Ortalama ve iyi oyuncu ağacı bitiremez. Her yıldızı ve başarımı alan kusursuz bir oyuncu ~710 Pati ile %95–98'e yaklaşır.
- 4. koşudaki Pati yalnız Dükkân içindir. Ağaç yalnız prestij ekranında alınıyor ve 4. koşudan sonra prestij yok.
  **Dükkân fiyatları ×3** (açma 2 → 6, eşyalar 1–9 → 3–27; toplam 122 → 366): ortalama oyuncu dükkânın çoğunu son koşuda doldurur,
  önceki koşularda bir iki eşya alır.

### 2.5 Tecrübe (Scritchy'deki ölüm bonuslarının karşılığı)
- **Tetik:** boss çöküşü anında oyuncunun **açık pozisyonu** varsa (Final Chance'ta ölmenin karşılığı: kataloğun sonundaki riskli kart = boss).
  Sayaç `S.dth` (oyun boyunca, en çok 4). Her yakalanmada sıradaki Tecrübe açılır, **sonraki koşudan** itibaren geçerli olur.
- Ekranda: "Çöküşe yakalandın, ama ders aldın. TECRÜBE 2/4: Harçlık (sonraki koşudan)". Korkulan çöküşün bir teselli ödülü olur.
- Beklenen: boss turlarının %25'inde çöküş var. Ortalama oyuncu 1. koşunun sonunda 2–3, 2. koşunun sonunda 4 Tecrübe'ye ulaşır (sim ile ölçülmeli).

### 2.6 Akış
1. **Koşu içinde:** yıldız alındıkça büyük bildirim, Pati hemen hesaba yazılır (`S.pati`, `S.patiT`, koşu sayacı `S.rj`).
   Prestij Merkezi açılabilir: ağaç **yalnız görüntülenir** ("Satın alma prestijde açılır"), Pati Dükkanı alışverişe açık.
2. Boss açılır, sonra Mama Çuvalı (değişmedi), çuval alınır ve kaba sürüklenir (`foodFed`). Pati damgası çıkar.
3. **Koşu Özeti** kartı: satırlar sırayla sayar (Sarı yıldızlar x/y +N · Mavi yıldızlar x/y +N · Jackpot Gücü +N · Mama ödülü +N · Başarımlar +N),
   altta "Bu koşu toplam +N Pati".
4. **Prestij ekranı (ağaç, alım açık):** düğüm al / Sıfırla / Dükkân sekmesi. **YENİ KOŞU** düğmesi.
5. `newRun`: koşu baştan başlar, ağacın bütün etkileri bu anda uygulanır (`startPerks`), yıldızlar sıfırlanır.
6. 4. koşuda mama = final (değişmedi).

---

## 3. Düğüm tablosu

Kısaltmalar: `sv` = seviye. "Sonraki koşudan" = bütün düğümler yeni koşu başında uygulanır (ağaç yalnız prestij ekranında alındığı için).
Dal renkleri: **Tüccar** altın `#F2B83C` · **Otomasyon** nane `#3FD3A0` · **Kasa** kobalt `#5B8CFF` · **Tecrübe** mercan `#FF8A70`.
Ebeveyn "kök" = Prestij göbeği (her zaman açık). Bir düğüm alınabilsin diye ebeveyni en az 1 seviye olmalı.

### 3.1 TÜCCAR (senin işlemlerin): 8 düğüm, toplam 206 Pati
| id | TR ad | EN ad | Ebeveyn | Maks sv | Maliyet | Kesin etki | Kod | Zorluk | Scritchy karşılığı |
|---|---|---|---|---|---|---|---|---|---|
| tc1 | Alet Çantası | Tool Kit | kök | 3 | 1 / 4 / 16 | Açılan her coin (boss hariç; koşu başında Pebble dahil) kaldıracı `1+sv` seviyesiyle hazır gelir: **2x / 4x / 8x**. Sınır `E.lmax` | `econ.ll0`; `startPerks` ve `openCoin` sarmalayıcısı: `S.ll[i]=max(S.ll[i],min(E.lmax,1+ll0))` | kolay | Tool Belt (koşuya alet ile başla) |
| tc2 | Kendi Emeğin | Self-Made | tc1 | 4 | 2 / 4 / 8 / 16 | Elle açtığın işlemlerin kârı **+%10/sv** (en çok +%40) | `econ.gP=1+.1*sv` → `tmod('Sen')` | kolay | Self Made Millionaire |
| tc3 | Sakin Grafik | Steady Charts | tc1 | 2 | 3 / 9 | Her coin (boss hariç) **+1 volatilite seviyesiyle** başlar/açılır, sv başına (coinin maks seviyesini aşmaz) | `econ.cl0` (mevcut); `openCoin` sarmalayıcısına da eklenir | kolay | Tool Belt ailesi (hazır alet) |
| tc4 | Hızlı Parmaklar | Quick Fingers | tc2 | 5 | 2 / 3 / 4 / 6 / 10 | **2 oyun saniyesinden kısa** tuttuğun kârlı işlemlerin kârı **+%15/sv** (en çok +%75) | trade açılış zamanı `tr.t0`; `tmod(w,t,tr)` ile `g×(1+.15sv)` | orta | Less is More (küçük, sık kazanç; Büyük Vurgun'un karşıtı) |
| tc5 | Seri | Hot Streak | tc2 | 3 | 4 / 8 / 16 | Kârla biten her tur (senin işlemlerinin toplamı > 0) sonraki turun kârına **+%5** ekler. Tavan **sv × %10** (sv3: +%30 = 6 tur). Zararlı ya da işlemsiz tur sıfırlar. Grafikte "SERİ ×4 · +%20" | `finish` sarmalayıcısı `G.sk`; `tmod('Sen')` | orta | Completionist (tam bitireni ödüllendir) |
| tc6 | Büyük Vurgun | Big Score | tc3 | 4 | 2 / 4 / 8 / 16 | **Jackpot çizgisini geçen** (ham hareket ≥ `JPT[ci][0]`) işlemlerin kârı **+%20/sv** (en çok +%80); senin ve Bobby'nin | `tmod(w,t,tr,u)`: `chg≥JPT` ise `g×(1+.2sv)` | orta | Big Winner (+%15 jackpotlara, ×2 maliyet) |
| tc7 | Stop-Loss | Stop-Loss | tc5 | 1 | 12 | Kaldıraçlı pozisyon −%50'ye inince kendiliğinden satılır; likidasyon olmaz (seri yine de biter) | `E.stop` (mevcut) | kolay | Built Different (ölü bileti azaltır) |
| tc8 | Usta Kaldıraç | Master Leverage | tc6 | 1 | 48 | Kaldıraç sınırı **8x → 16x** (boss hariç) | `E.lmax` 4 → 5 (mevcut) | kolay | Experienced (en yüksek seviye +) |

### 3.2 OTOMASYON (Bobby, Oto-Tur, robotlar): 8 düğüm, toplam 230 Pati
| id | TR ad | EN ad | Ebeveyn | Maks sv | Maliyet | Kesin etki | Kod | Zorluk | Scritchy karşılığı |
|---|---|---|---|---|---|---|---|---|---|
| ot1 | Sadık Dost | Loyal Friend | kök | 1 | 1 | Her koşuya **Bobby ile** başla (açık, enerji dolu). **İlk prestijde hediye** | `E.bob0` (mevcut) | kolay | Starter Kit (1 JP, bot ile başla) |
| ot2 | Antrenman Kampı | Training Camp | ot1 | 5 | 2 / 3 / 4 / 6 / 10 | Bobby her koşuya sv başına **+1 seviye** (her katalogda, en çok 10), **+1 kemik** ve **+1 kapasite** seviyesiyle başlar | `econ.bob1=sv`; `startPerks`: `S.rlv[k]`, `S.bl`, `S.bc` | kolay | Booster Kit (aynı maliyet dizisi) |
| ot3 | Hazır Tur | Ready Rounds | ot1 | 2 | 3 / 9 | sv1: koşuya **Oto-Tur açık** başla; sv2: Oto-Tur **2. seviyede** (3 sn bekleme) başlar | `E.auto0` (mevcut) + `E.al0` → `S.al` | kolay | Air Condition (Vantilatör ile başla) |
| ot4 | Dolu Kap | Full Bowl | ot2 | 3 | 2 / 4 / 8 | Bobby'nin enerjisi sv başına **%25 yavaş** biter (sv3: 4 kat uzun) | `updEn`: düşüş × `(1−.25sv)` | kolay | Electric Fan (pil, daha uzun çalışır) |
| ot5 | Asistan | Assistant | ot3 | 1 | 24 | Tur aralarında açık coinlerin **volatilite seviyesini kendisi alır** (en düşük seviyeli ve en ucuz önce). Kenarda en pahalı açık coinin fiyatı kadar nakit bırakır. Mağazada AÇIK/KAPALI anahtarı | `finish` sarmalayıcısı `asistTick()`; `cup` mantığı; `S.asi` | orta | Fully Automated (otomatik alıcı ile başla) |
| ot6 | Robot Atölyesi | Robot Workshop | ot3 | 2 | 12 / 36 | sv1: **Otomasyon Merkezi** her koşuda hazır (satın alma adımı yok); sv2: Merkez'e ayrıca **1 robotla** başla | `startPerks`: `S.spc=1`, `S.rb=[{a:E.ra0,v:1,…}]` | orta | Pet Lover (ikinci yardımcı ile başla) |
| ot7 | Titiz Robotlar | Picky Robots | ot6 | 3 | 6 / 12 / 24 | Yeni robotlar sv başına **+1 doğrulukla** gelir; robot ekleme ve doğruluk yükseltmesi sv başına **%15 ucuz** | `E.ra0=1+sv`, `E.rdisc=1−.15sv` (mevcut alanlar; `RACCC`'ye de uygula) | kolay | Picky Eater (yardımcı seçici olur) |
| ot8 | Yıldız Avcısı | Star Hunter | ot6 | 1 | 64 | **Robotların işlemleri de** sarı ve mavi yıldız toplar (eski coinlerde kalan yıldızları robotlar tamamlar) | `rSettle` sarmalayıcısı `jpCheck(ci,chg,'robot')` | kolay | Dishwasher (bot yeni bir işi üstlenir) |

### 3.3 KASA (sermaye, mama işi, şans, Pati): 8 düğüm, toplam 289 Pati
| id | TR ad | EN ad | Ebeveyn | Maks sv | Maliyet | Kesin etki | Kod | Zorluk | Scritchy karşılığı |
|---|---|---|---|---|---|---|---|---|---|
| ks1 | Sermaye | Seed Money | kök | 3 | 1 / 3 / 9 | Koşuya **$25 / $250 / $2.500** ile başla (Harçlık bunun üstüne eklenir) | `E.cash0` tablosu `[2,25,250,2500]` | kolay | Allowance'ın satın alınan, çok seviyeli hâli |
| ks2 | Mama Ustası | Food Pro | ks1 | 5 | 2 / 3 / 5 / 8 / 12 | Kedi mama işinin ödülü = **seçili coin fiyatının sv × %4'ü** (en az $2; ödeme $1 aynı). Aşama barına eskisi gibi yalnız $1 yazılır (yalnız nakit) | `finishDrink` sarmalayıcısı | kolay | Clean Freak (Day Job +%, ×1,5 maliyet) |
| ks3 | Jackpot Gücü | Jackpot Power | ks1 | 5 | 2 / 4 / 8 / 16 / 32 | Her sarı ve mavi yıldız **+1 Pati/sv** | `jpAward` | kolay | Jackpot Power (birebir) |
| ks4 | Gurme Mama | Fine Dining | ks2 | 1 | 10 | Mama işine yıldız ekler: her dökümde **%10 şansla MAMA JACKPOTU** (+JPV[son katalog] Pati, koşuda 1 kez), sonra **%3 şansla süper** (+2×, 1 kez) | `finishDrink` sarmalayıcısı, `S.mj` | kolay | Fine Dining (Day Job'a jackpot) |
| ks5 | Boğa Piyasası | Bull Market | ks3 | 3 | 4 / 8 / 16 | Grafikte **tepe sıçraması** (ani +%50) şansı **+%25/sv**, sert düşüş (−%99) şansı **−%25/sv**. Daha çok yıldız, daha az felaket | `E.mq/E.cq` → `PMOD` (mevcut) | kolay | Super Lucky / Scratch Luck (şans) |
| ks6 | Koleksiyoncu | Collector | ks3 | 3 | 6 / 12 / 24 | Bu koşuda topladığın **her sarı yıldız**, senin ve Bobby'nin kârına **+%1/sv** ekler (koşu 3'te 15 yıldız × sv3 = +%45) | `tmod`: `g×(1+.01·sv·yıldız)` | kolay | Collector (masadaki tür başına +%5) |
| ks7 | Piyasa Hafızası | Market Memory | ks6 | 2 | 16 / 48 | Önceki koşularda bitirdiğin kataloglarda coin açılma eşikleri **sv başına −%15** (sv2: −%30) | `needU`: `e.mem` seviye (0..2) | kolay | Smart Investment (bilet geçmişine göre bonus) |
| ks8 | Çöküş Sigortası | Crash Insurance | ks5 | 1 | 40 | Boss çöküşünde senin ve Bobby'nin pozisyonundaki zarar **en fazla %25** | `E.ins` (mevcut) | kolay | (Scritchy'de doğrudan karşılığı yok; Final Chance riskini yumuşatır) |

### 3.4 TECRÜBE (satın alınmaz, solda): 4 düğüm
| id | TR ad | EN ad | Açılma | Kesin etki | Kod | Zorluk | Scritchy karşılığı |
|---|---|---|---|---|---|---|---|
| tx1 | Kas Hafızası | Muscle Memory | 1. çöküşe yakalanma | Senin, Bobby'nin ve robotların kârı **+%10** | `E.g×1.1` | kolay | Muscle Memory (+%25) |
| tx2 | Harçlık | Allowance | 2. | Her koşuya **+$50** ile başla | `E.cash0+50` | kolay | Allowance ($100) |
| tx3 | Süper Şans | Super Lucky | 3. | Süper yıldız eşikleri **%20 düşer** (normal +%150 → +%120, 1. coin +%75 → +%60, boss +%50 → +%40) | `JPT[ci][1]×.8` | kolay | Super Lucky |
| tx4 | Zaman Yolcusu | Time Traveler | 4. | Oto-Tur'un turlar arası bekleme süresi **yarıya iner** (4 / 3 / 2 / 1 / 0,5 sn → 2 / 1,5 / 1 / 0,5 / 0,25 sn) | Oto-Tur zamanlayıcısı `OTD×.5` | kolay | Time Travel (zaman aleti) |

**Toplam:** 24 satın alınan düğüm, 64 seviye, **725 Pati**. Artı 4 Tecrübe. Katlanan diziler: ×2 (tc2, tc6, ks3), ×4 (tc1), ×3 (tc3, ot3, ks1, ks7),
×1,5 (ks2), Booster dizisi 2/3/4/6/10 (ot2, tc4), ×2 kısa (ot4, ot7, tc5, ks5, ks6).

**Bilerek dışarıda bırakılanlar:** PlateMaster5000 (mama işinin sınırsız büyümesi ekonomiyi açardı), Recycling (bizde XP yok), Shopping Spree
(mağazada uzun basma ile toplu alım ayrı bir kolaylık özelliği olarak önerilir, ağaçta yer tutmasın), Magic/Spell Book (karşılığı yok),
Ignorance is Bliss (karşılığı yok).

---

## 4. Denge ve telafi

### 4.1 Telafi (değişmiyor)
Prestij başına kazanç +%15, zarar −%15, mağaza fiyatları +%15 (`econ().g/l/cf`, `applyCost`). Ek olarak coin × koşu eşikleri `UTH[r][i]`, `UFD[r]`
sim ile ortalama oyuncu ve REF yolu üzerinden coin başına 8 dk'ya kalibre edilir.

### 4.2 Hangi düğüm süreyi (pacing) değiştirir
| Grup | Düğümler | Sim'de nasıl |
|---|---|---|
| Süreyi değiştirir, sim'de **zaten var** | tc3 (cl0), tc7 (stop), tc8 (lmax), ot1 (bob0), ot3 sv1 (auto0), ot7 (ra0/rdisc), ks1 (cash0), ks5 (mq/cq), ks7 (mem) | parametre değişikliği |
| Süreyi değiştirir, sim'e **eklenmeli** | tc1 (`ll0`: başlangıç kaldıracı), tc2 (`gP` aynı alan), tc4 (işlem süresi < 2 sn; `botRound` işlem başına süre kaydetmeli), tc5 (seri: tur kârı > 0 zinciri), tc6 (işlem başına `chg ≥ JPT`), ot2 (`rlv/bl/bc` başlangıcı), ot3 sv2 (`al`), ot6 (`spc` + robot başlangıcı), ks6 (yıldız sayısı ≈ açılan coin sayısı − 1; yıldız raporu ile daha iyi), ks8 (`ins`: sim'de yok, Bobby çöküş kaybı), tx1 (g×1,1), tx2 (cash+50), tx4 (`OTD×.5`) | kod |
| Sim'de etkisiz, yalnız Pati | ks3, ks4, ot8, tx3 | yıldız raporu |
| Sim'de etkisiz ama gerçek oyuncuyu hızlandırır | ot4 (sim Bobby enerjisini modellemiyor), ot5 (sim zaten en iyi alımı yapıyor), ks2 (sim yalnız parasızken mama yapıyor) | **Testçi** ile ölçülmeli |

**Yeniden kalibrasyon gerekir: EVET**, koşu 2–4 (`UTH[1..3]`, `UFD[1..3]`). Koşu 1 (`UTH[0]`, `UFD[0]`) değişmez, çünkü ağaç ve Tecrübe
etkileri sonraki koşudan başlıyor. Sıra: (1) sim'e yeni `econ` alanları + işlem başına süre/chg + yıldız raporu, (2) REF güncelle,
(3) `node araclar/denge/sim.js index.html 5 --kalibre 1 9 8`, aynısı 2 ve 3 için (ayrı süreçler, paralel çalışabilir),
(4) `node araclar/denge/sim.js index.html 8 v62` ile doğrula (ortalama 7,5–8,5 dk/coin; iyi oyuncunun hiçbir geçişi eskisinden hızlı olmamalı).
CLAUDE.md'deki "oturumda en fazla bir büyük denge değişikliği" kuralına göre bu paket **tek büyük değişiklik** sayılmalı (önce yedek).

### 4.3 REF yolları (sim için: her koşunun başındaki ağaç)
Bütçe ortalama birikimin ~%90'ı (kalan Dükkân/oynama payı).
```
REF[0] = {}                                                            // koşu 1: ağaç yok
REF[1] = { ot1:1, ks1:2, tc1:1, ks3:1, ot2:2, tc2:2, tc3:1, ot3:1,
           ks2:1, tc6:1, tc4:1, ks5:1,  tx1:1, tx2:1 }                 // 35 Pati
REF[2] = REF[1] + { ks3:3, ot2:4, tc2:3, ks1:3, tc6:3, tc1:2, ot4:2, tc5:1,
           ot6:1, tc3:2, tc7:1, ks6:1, ks2:2,  tx3:1, tx4:1 }          // toplam 142 Pati
REF[3] = REF[2] + { ks3:4, ot2:5, tc2:4, tc6:4, ot6:2, ot7:2, ks6:2, ks7:1,
           tc8:1, ks8:1, ot3:2, tc5:2, ks5:2, tc4:3, ot5:1 }           // toplam 426 Pati (%59)
```
(REF[r] = koşu r+1'in başındaki seviyeler; "+" = önceki koşunun üstüne eklenen seviyeler.)

### 4.4 Riskli yığılma ve tavan
Oyuncu işlemi için çarpanlar çarpılarak birikiyor: prestij ×1,45 (koşu 4) · Kendi Emeğin ×1,4 · Kas Hafızası ×1,1 · Seri ×1,3 · Koleksiyoncu ×1,45 ·
Büyük Vurgun ×1,8 (jackpot işleminde) · Hızlı Parmaklar ×1,75 (kısa işlemde). Bunlar bazı işlemlerde ×5–8'e çıkabilir.
**Öneri:** prestij dışındaki ağaç çarpanlarının çarpımına **×4 tavan** konsun (`tmod` içinde). Sim ortalamayı kalibre eder ama iyi oyuncu ile
ortalama oyuncu arasındaki fark tavan olmadan çok açılır.

### 4.5 Ölçülecekler (Testçi + sim)
- Koşu başına yıldız toplama oranı (ortalama/iyi), Pati toplamı: Bölüm 2.4 tablosunu doğrula. JPV ya da eşikler gerekirse bu tabloyla oynanır,
  pacing değişmez.
- Tecrübe'lerin açılma zamanı (kaçıncı koşu).
- Mama Ustası sv5: nakit duvarı adımlarında (Omega, Helios) süre farkı.
- Asistan: gerçek oyuncu süresine etkisi.

---

## 5. Ekran (UI) spesifikasyonu

### 5.1 İlke
- **Scritchy'den alınan yapı:** üstte 3 başlangıç düğümü (göbekten), aşağı doğru açılan dallar, **solda kendiliğinden açılan sütun**,
  **sağda seçili düğüm ayrıntı paneli**, **adım adım açılma** (alınmamış düğümün çocukları "?" görünür), Respec (Sıfırla), Prestij panelinde
  Pati toplamı, Dükkân sekmesi (Night Market).
- **Renk CANLI:** dal renkleri tam doygun; alınmış düğüm **dolu dal rengi**; yüzeyler koyu ama doygun kobalt-lacivert (gri cam yok).
  Soluk, saydam, gri hâl **YOK**: kilitli ve gizli hâller de dal renginde çerçeveli. Glow/neon yok, emoji yok (ikonlar SVG).
- **Bebek oyunu değil:** kalın kontur yok, oyuncak gölgesi yok, yuvarlak kalın font yok. Sistem sans 650–750, hizalı rakam (`tabular-nums`),
  küçük harf aralıklı etiketler (v61'in kabul gören tipografisi), köşeler 12–16 px, 1 px ince kenar + yumuşak gölge.
  Ciddiyet ölçü ve hizadan gelir, renksizlikten değil.

### 5.2 Renk ve yüzeyler (yeni değişkenler, `#ptree` kapsamında)
| Rol | Değer |
|---|---|
| Panel zemini | `#142057` → `#0F1A4A` dikey geçiş (doygun kobalt-lacivert) |
| Harita zemini | `#0D1640` + 24 px aralıklı nokta ızgarası `rgba(120,150,255,.14)` |
| Metin / ikincil | `#F4F6FF` / `#B9C4EE` (doygun açık mavi; gri değil) |
| Tüccar / Otomasyon / Kasa / Tecrübe | `#F2B83C` / `#3FD3A0` / `#5B8CFF` / `#FF8A70` |
| Koyu tonları (çizgi, alınabilir zemin) | `#8A6516` / `#1F8A68` / `#2F57C9` / `#B8503D` |
| Pati / altın eylem | `--acc #F2B83C`, yazı `#1A1204` |
| Yetmez / uyarı | `#FF8A70` (mercan; sert kırmızı değil) |

### 5.3 Masaüstü yerleşimi (sahne 1600×900)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ PRESTİJ 2 · KATALOG 2 TAMAMLANDI        ┌─────────────┬──────────────┐        [pati] 168  PATİ │ 84
│ Prestij Merkezi                         │ Pati Ağacı  │ Pati Dükkanı │        bu koşu +126      │
├────────┬────────────────────────────────┴─────────────┴──────────────┴──┬─────────────────────┤
│TECRÜBE │                         ╭──────────╮                            │ OTOMASYON   Sv 3/5  │
│        │                         │  PRESTİJ │  kazanç +%30 · fiyat +%30  │ Antrenman Kampı     │
│ [tx1]  │                         │    2     │                            │ ▮▮▮▯▯               │
│ Kas H. │                         ╰────┬─────╯                            │ Bobby her koşuya    │
│ [tx2]  │          ┌─────────────────────┼──────────────────────┐          │ fazladan seviye,    │
│ Harçlık│       TÜCCAR              OTOMASYON                  KASA        │ kemik ve kapasite   │
│ [tx3]  │       [tc1]                 [ot1]                    [ks1]        │ ile başlar.         │
│ Süper Ş│     ┌───┴───┐            ┌────┴────┐              ┌────┴────┐     │ ┌─────────────────┐ │
│ [ ? ]  │   [tc2]   [tc3]        [ot2]     [ot3]          [ks2]     [ks3]   │ │ŞİMDİ    +3 sv   │ │
│ 4. çök.│   ┌─┴─┐     │            │      ┌──┴──┐            │      ┌──┴──┐  │ │SONRAKİ  +4 sv   │ │
│        │ [tc4][tc5] [tc6]       [ot4]  [ot5] [ot6]        [ks4]  [ks5] [ks6]│ └─────────────────┘ │
│ ÇÖKÜŞ  │      │      │                    ┌──┴──┐                  │     │  │ [  AL · [pati] 6  ] │
│  3/4   │    [tc7]  [tc8]                [ot7] [ot8]              [ks8] [ks7]│ Yeni koşu başında   │
│        │                                                                   │ uygulanır           │
│        │                                                                   │ ─────────────────── │
│        │                                                                   │ Önce: Sadık Dost ✓  │
├────────┴───────────────────────────────────────────────────────────────────┴─────────────────────┤
│ KOŞU 2  ★ 9/10 +48   ✦ 6/10 +60   Jackpot Gücü +16   Mama +20   Başarım +16 │ [Sıfırla] [YENİ KOŞU · Katalog 1–3 →] │ 96
└──────────────────────────────────────────────────────────────────────────────────────────────┘
  ölçüler: kenar 16 · Tecrübe sütunu 132 · harita ~1030 · ayrıntı 380 · aralık 16
```
- **Satırlar:** göbek (y=60), dal kökleri R0, R1 (2/dal), R2 (3/dal = 9 sütun), R3 (2/dal). Satır aralığı 150 px. R2'de sütun adımı ~114 px.
- **Düğüm (masaüstü):** 76×76 px kare, köşe 14 px. İçinde 34 px çizgi ikon (2,25 px çizgi kalınlığı). Altında ad (15 px / 650, en çok 2 satır, genişlik 110).
  Adın altında seviye çubukları (her seviye 12×4 px, aralık 3) ve alınabilirse maliyet çipi (pati ikonu + sayı, 14 px / 750, altın).
- **Bağlantı çizgileri:** köşeli "dirsek" yollar (ebeveynden aşağı, yatay, çocuğa aşağı), **4 px**, yuvarlak uç.
  Alınmış yol: tam dal rengi · ebeveyni alınmış (alınabilir) yol: dal koyu tonu (düz) · gizli yol: `#2A3A80` kesik (6/6).
  Satın alımda çizgi ebeveynden çocuğa 400 ms'de "dolar" (`stroke-dashoffset`).
- **Göbek:** 96 px daire, 3 px altın halka, içinde pati ikonu ve "PRESTİJ 2". Yanında piyasa satırı: "kazanç +%30 · zarar −%30 · fiyatlar +%30".

### 5.4 Düğüm hâlleri
| Hâl | Koşul | Görünüş |
|---|---|---|
| **Alındı (maks)** | sv = maks | Zemin **dolu dal rengi**, ikon `#0A0F24` dolu, sağ üstte 20 px lacivert rozet içinde dal renginde ✓, seviye çubukları dolu |
| **Alındı (kısmi)** | 0 < sv < maks | Zemin dolu dal rengi, ikon koyu; çubukların bir kısmı dolu; Pati yeterse altta maliyet çipi |
| **Alınabilir** | ebeveyn alınmış, Pati yeterli | Zemin `#13204A`, **3 px dal rengi çerçeve**, ikon dal renginde; maliyet çipi altın. 2,4 sn'de bir 2 px "nefes" (translateY), glow yok |
| **Pati yetmez** | ebeveyn alınmış, Pati az | Alınabilir gibi; maliyet çipi mercan yazıyla "12 / 16" |
| **Gizli** | ebeveyn alınmamış | Zemin `#101A45`, **2 px dal koyu tonu çerçeve**, ortada dal renginde "?" (30 px / 750). Ad yerine "Gizli". Tıklanınca ayrıntı: "Önce: [ebeveyn]" (Scritchy'de "öncekiler açıldıkça yenileri görünür") |
| **Seçili** | tıklandı | Dış halka: 3 px `#0F1A4A` boşluk + 3 px `#F4F6FF` |
| **Tecrübe kilitli** | çöküş sayacı yetmez | Mercan 2 px çerçeve, asma kilit ikonu, altında "3. çöküş" |
| **Tecrübe açık** | sayaç yeterli | Dolu mercan, koyu ikon; yeni koşuya kadar köşede "SONRAKİ KOŞU" etiketi |
| **Koşu içi (alım kapalı)** | `!S.pz` | Hâller aynı; ayrıntı düğmesi "Prestijde alınır" (ikincil stil), maliyet çipleri görünür |

### 5.5 Ayrıntı paneli (sağ, 380 px)
1. Dal hapı (dal renginde dolu, koyu yazı, 12 px aralıklı büyük harf) + sağda "Sv 3/5".
2. Ad: 26 px / 750.
3. Seviye çubukları (18×5 px).
4. Açıklama: 15 px, en çok 3 satır (Bölüm 3'teki "kesin etki" metni).
5. **ŞİMDİ / SONRAKİ** kutusu: sayılar 20 px / 750, sonraki nane rengi (örnek "+%20 → +%30", "4x → 8x", "$250 → $2.500").
6. Eylem düğmesi (46 px): "AL · [pati] 16" altın dolu · "Pati yetmez · 12/16" (koyu zemin, mercan yazı) · "Prestijde alınır" · "TAMAM".
7. Alt bilgi: "Yeni koşu başında uygulanır" · ön koşul satırı ("Önce: Sakin Grafik", alınmadıysa mercan) · Scritchy karşılığı yazılmaz.
8. En altta piyasa seviyesi (prestij çarpanları).
- **Masaüstünde fareyle üstüne gelince** düğümün yanında 240 px'lik küçük ipucu kartı: ad, "Sv 2/5", sonraki etki, maliyet.

### 5.6 Üst ve alt şerit
- **Pati sayacı (sağ üst):** pati ikonu 28 px altın, sayı 30 px / 750 hizalı rakam, "PATİ" 12 px aralıklı; altında "bu koşu +126" (nane).
  Alımda sayı geri sayarak düşer (300 ms).
- **Sekmeler:** Pati Ağacı | Pati Dükkanı (v61'deki segment kontrolü; seçili sekme dolu `#22307A` + 1 px altın alt çizgi).
- **Alt şerit (prestij anında):** Koşu Özeti çipleri (★ sarı yıldızlar x/y +N, ✦ mavi yıldızlar x/y +N, Jackpot Gücü +N, Mama +N, Başarım +N).
  Sağda **[Sıfırla]** (ikincil; onay penceresi "Bütün ağaç Pati'si iade edilir. Tecrübe etkilenmez.") ve **[YENİ KOŞU · Katalog 1–3 →]**
  (altın dolu, 54 px yükseklik, 18 px / 750).
- **Alt şerit (koşu içinde):** "Toplam kazanılan 412 Pati · Ağaç prestij ekranında alınır" + [Kapat].

### 5.7 Koşu Özeti kartı (mama yedirildikten sonra, ağaçtan önce, ~2,5 sn)
Ortada 560 px kart: başlık "KATALOG 2 TAMAMLANDI". Satırlar 120 ms arayla gelir, sayılar 0'dan sayar:
`Sarı yıldızlar 9/10 · +48` · `Mavi yıldızlar 6/10 · +60` · `Jackpot Gücü · +16` · `Mama ödülü · +20` · `Temiz koşu ✓ · +8` …
Alt satırda büyük "+126 PATİ" (40 px, altın). Düğme: "Ağaca geç". Tıklanınca hemen geçilir.

### 5.8 Telefon yatay (`#stage.tel`, ~0,42 ölçek; yazılar ≥30 sahne px, dokunma hedefi ≥104 sahne px ≈ 44 pt)
Bütün ağaç 9 sütunla telefona sığmıyor (düğüm 35 pt'ye düşer). Bu yüzden **dal sekmeleri** kullanılır: harita tek dalı büyük gösterir.
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ PRESTİJ 2  Prestij Merkezi        [ Ağaç | Dükkân ]            [pati] 168    │ 100
├───────────┬──────────────────────────────────────────┬───────────────────────┤
│ TÜCCAR    │                 [tc1]                    │ TÜCCAR · Sv 1/4       │
│   5/8   ◀ │            ┌──────┴──────┐               │ Kendi Emeğin          │
│ OTOMASYON │          [tc2]          [tc3]            │ ▮▯▯▯                  │
│   3/8     │         ┌──┴──┐           │              │ Elle işlemlerin kârı  │
│ KASA      │      [tc4]  [tc5]       [tc6]            │ +%10 / sv             │
│   4/8     │                │          │              │ ŞİMDİ +%10 → +%20     │
│ TECRÜBE   │              [tc7]      [tc8]            │ [ AL · [pati] 4 ]     │
│   3/4     │                                          │                       │
├───────────┴──────────────────────────────────────────┴───────────────────────┤
│ ★ 9/10 +48  ✦ 6/10 +60  …              [Sıfırla]  [YENİ KOŞU →]              │ 110
└──────────────────────────────────────────────────────────────────────────────┘
  sol sekme sütunu 230 · harita 800 · ayrıntı 520
```
- Sol sütun: 4 dikey sekme (dal adı 30 px / 750 dal renginde + "5/8" ilerlemesi 30 px). Seçili sekme dal renginde dolu, yazı koyu.
  "TECRÜBE" sekmesi haritada 4 düğümü 2×2 gösterir.
- Düğüm 112×112 sahne px (≈47 pt), ikon 52 px, ad tek satır 30 px (en çok 240 px; "Antrenman Kampı" sığıyor), seviye çubukları 16×6.
  Satır aralığı 156 px (4 satır = 624 px).
- Ayrıntı paneli: dal hapı 30 px, ad 40 px, açıklama 30 px (en çok 4 satır), ŞİMDİ/SONRAKİ 32 px, düğme 92 px yüksekliğinde (yazı 34 px).
- Çizgiler 6 px (ölçekte ~2,5 pt). Alt şerit: çipler 30 px, YENİ KOŞU 92 px yükseklik.
- Göbek telefonda gizli; prestij seviyesi başlıkta.

### 5.9 Oyun içi yıldız gösterimi (ağacın dışında; Yazılımcı ile birlikte)
- **Grafikte çizgiler:** oyuncunun açık pozisyonu varken (`G.pt`) alış fiyatının `×(1+JPT0)` ve `×(1+JPT1)` hizasına **2 px kesik yatay çizgi**:
  sarı (`#F2B83C`, sağ uçta 22 px'lik sarı yıldız + "JACKPOT") ve mavi (`#5B9BFF`, "SÜPER"). Yıldız alınmışsa o çizgi çizilmez;
  ikisi de alınmışsa hiç çizgi yok. Bobby'nin pozisyonu için çizgi yok (karmaşa olmasın).
- **Yıldız anı:** satış noktasında 6 köşeli yıldız (40 px, ölçek 0,6 → 1,2 → 0, 600 ms, parlama yok), `reward('B')` bandı:
  "JACKPOT · Nova ×1,5 · +4 Pati" (altın) / "SÜPER JACKPOT · ×2,5 · +8 Pati" (mavi), ses (`sfx('B')` + kısa yükselen arpej).
  Bobby'nin yıldızında bant "Bobby · JACKPOT". Pati sayacına 400 ms'de uçan küçük pati.
- **Coin listesi (`renderSide`):** her satırın sağında iki 18 px yıldız (telefonda 30 px): boş = dal renginde ince çerçeve, dolu = sarı/mavi.
  Mama satırı Gurme Mama ile kendi yıldız çiftini gösterir.
- **Para plakası / pati düğmesi (`#patib`):** "[pati] 168 · ★ 9/10".

### 5.10 Pati Dükkanı sekmesi
v61 düzeni korunur, yalnız fiyatlar ×3 ve Pati her zaman harcanabilir (koşu içinde de).
Dükkân, Scritchy'deki Night Market'ın karşılığı olarak prestij panelinin ikinci sekmesidir. Masadaki "PATİ DÜKKANI" düğmesi kalır.

---

## 6. Uygulama notları

| # | Nerede | Ne |
|---|---|---|
| 1 | Saf bölüm (`/*PURE-START*/` … `const BONEC`; sim de yükler) | `TREE` yeni 28 kayıt: `{id, br:0..3, n, en, c:[…], q:ebeveyn, auto?}`. `JPT`, `JPV=[2,4,8,16]`, `PATI` → `[10,20,40]` (mama ödülü). `econ(pr,tr)` yeni alanlar: `ll0, gP, gQ, skc, gJ, bob1, al0, spc0, rb0, ra0, rdisc, cash0, mama, col, mem(0..2), ins, mq, cq, tx1..tx4` (Tecrübe `tr.tx1..4` olarak ağaçta tutulur; imza değişmez). `needU` mem seviyesi. Sim'in `this.G={…}` listesine `JPT, JPV` eklenir |
| 2 | `tmod(w,t)` → `tmod(w,t,tr,u)` | Hızlı Parmaklar (tr.t0), Büyük Vurgun (chg), Seri (`G.sk`), Koleksiyoncu (yıldız sayısı), Kas Hafızası; ×4 tavan. `TMOFF` yolu aynı kalır (testler etkilenmez). Çağrı yerleri: `settle`, `eq`, `rSettle` |
| 3 | Yıldız sistemi (prestij bloğu, `settle`/`rSettle` sarmalayıcıları) | `jpCheck(ci,chg,who)` → `jpAward(ci,'j'|'s')`: `S.js`/`S.ss` (20 bitlik tamsayı maskeleri), Pati yaz, `S.rj+=`, bant/ses. Robot yalnız `ot8` ile |
| 4 | Tecrübe | `frame` içinde `G.K.crash` anı geçilirken `G.pt` açıksa (tur başına 1 kez) `S.dth=min(4,S.dth+1)` + bant. `newRun`'da `S.tree['tx'+n]=1 (n≤S.dth)` |
| 5 | `startPerks`, `openCoin` sarmalayıcısı | ll0, cl0 (açılan coin için de), bob1 (rlv/bl/bc), al0, spc0/rb0, cash0 (+Harçlık) |
| 6 | Ağaç alımı | `treeClick` alım yalnız `S.pz` iken; `startPerks(false)` çağrısı kalkar. **Sıfırla:** ağaçtaki satın alınmış düğümlerin maliyet toplamı iade, `tx*` korunur. İlk prestijde `ot1` hediye |
| 7 | `prestigeFeed`/`patiPreview` | Taban `PATI[r]`, başarımlar (`liq`, `boss`, yeni `col` = bütün sarı yıldızlar), `S.pz` içine `stars:{j,s,max}`, `rj`. Koşu Özeti kartı |
| 8 | `newRun` | `keep`'e `dth` eklenir; `js, ss, rj, mj` sıfır |
| 9 | Ekran | `treeHTML`/`treeBodyHTML` yeniden: `TP3` (masaüstü konumları), `BTAB` (telefon dal sekmesi), hâl sınıfları `pn-own/pn-mx/pn-av/pn-nm/pn-hid/pn-tx`, dirsek çizgiler (SVG `path`), Koşu Özeti; CSS yeni `<style id="v62p">` blok (`v61c`'nin `#ptree` kuralları kaldırılır ya da ezilir). Önekli sınıf adları kullan (ders: `.mx` çakışması) |
| 10 | `drawChart` | Açık pozisyonda jackpot çizgileri; yıldız patlaması |
| 11 | `renderSide` | Yıldız pipleri; anahtar `key`'e `S.js,S.ss` eklenir |
| 12 | `finishDrink` sarmalayıcısı | Mama Ustası ödülü, Gurme Mama (`S.mj`) |
| 13 | `updEn` | Dolu Kap çarpanı |
| 14 | `finish` sarmalayıcısı | Seri sayacı `G.sk`; Asistan `asistTick()` (mağaza kartında anahtar `S.asi`) |
| 15 | Oto-Tur zamanlayıcısı (`G.at`) | `OTD[S.al-1]×(tx4?.5:1)` |
| 16 | v61 kalıntıları | `openCoin` boss +2 Pati sarmalayıcısı kalkar; `effTxt` yeni id'lere; `TIC` yeni 28 ikon |
| 17 | Kayıt (sürüm **51**) | Yeni alanlar `js, ss, dth, rj, mj, asi` varsayılan 0. **Göç:** eski ağaç (`t1..m4`) silinir; `S.pati = Σ YENİORT[r]` (tamamlanan koşular için `S.runs`'tan; `[43,125,314]`); `S.patiT` aynı; kozmetikler (`S.cos`) korunur; `S.pz` açıksa `tot` yeni ölçekle yeniden hesaplanır. Kayıt anahtarı aynı |
| 18 | `I18N.en` | 28 düğüm adı + açıklaması, yıldız bantları, Koşu Özeti, Tecrübe metinleri, sekmeler. `const L` gölgelemesine dikkat |
| 19 | Test | `runJackpotTests()` (eşik, ilk-yıldız kuralı, aynı işlemde iki yıldız, robot yalnız ot8 ile, likidasyonda yok), smoke'a v50 → v51 kayıt göçü ve prestij → Sıfırla → yeni koşu. `runTradeTests` `TMOFF` ile aynı kalmalı |
| 20 | `araclar/denge/sim.js` | `econ` alanları, `botRound` işlem başına `{chg, dur}` döndürsün, seri ve yıldız raporu, Tecrübe (çöküş anında pozisyon) sayımı, yeni `REF` |

Önerilen sıra: (a) saf bölüm + sim + kalibrasyon (Oyun tasarımcısı), (b) yıldız sistemi + oyun içi gösterim, (c) ağaç ekranı, (d) göç + çeviri + testler.

---

## 7. Riskler ve açık sorular

**Riskler**
1. **Scritchy'nin görsel dili bilinmiyor.** Ekran Scritchy'nin bilinen yapısını izliyor (üstte 3 başlangıç, aşağı açılan dallar, solda kendiliğinden
   açılan sütun, ayrıntı paneli, adım adım açılma, Respec). Düğüm şekli, renkleri ve çizgileri bizim tasarımımız. Kullanıcı Scritchy'nin ekranını
   birebir isterse oyundan bir ekran görüntüsü gerekir. Ya da ağ ayarlarında `steamcommunity.com` / `store.steampowered.com` açılırsa ekran
   görüntüsü açıklamaları okunabilir.
2. **Fan sitesi sayıları güvenilmez.** Maliyet dizilerinin *biçimi* (1-2-4-8-16, 2-3-4-6-10, ×1,5, ×3) alındı; sayıların kendisi bizim ekonomimize göre seçildi.
3. **Yıldız oranları sim'in insan modeline dayanıyor.** Gerçek oyuncular boss'ta daha etkin işlem yapabilir: boss +%50 süper yıldızı sim'deki
   "tutan oyuncu" modelinde %2,4/tur, etkin modelde %0,1–0,2/tur. Boss süperi pratikte "çöküş riskine rağmen tutmak" demek.
   Bu bilinçli bir risk-ödül seçimi ama çok nadir kalabilir (Testçi ölçsün).
4. **Ağaç koşu içinde alınamayacak** (Scritchy'ye uygun, kalibrasyonu temiz tutar). v60/61'de koşu ortası alım vardı; oyuncu bunu kayıp gibi görebilir.
   Alternatif: koşu içinde yalnız Pati Dükkânı açık (öneri bu).
5. **Pati ölçeği ~10 kat büyüyor** (koşu başına 43/125/314), Dükkân ×3. Eski kayıtlar için göç cömert (eski ağaç tam iade + yeni ölçekte birikim);
   kozmetikler korunuyor. Kayıt bozulmaz ama Pati sayısı birden büyür. Göç bandında açıklanmalı.
6. **Yeni gelir kaldıraçları:** Mama Ustası (nakit), Asistan, Dolu Kap sim'de görünmüyor. Gerçek oyuncuda süreyi kısaltabilirler. Testçi ölçümü şart.
7. **Çarpan yığılması** (Bölüm 4.4): ×4 tavan önerildi; konmazsa iyi oyuncu ile ortalama oyuncu arasındaki fark büyür.
8. **Tecrübe tetiği sık olabilir:** çöküşe yakalanmak yaygın. Ortalama oyuncu 2. koşuda 4/4'e ulaşırsa Tecrübe "taban" gibi olur, özelliğini yitirir.
   Seyrekleştirmek için tetik "kaldıraçlı pozisyonla yakalanma" ya da "likidasyon" yapılabilir.

**Açık sorular (Yönetici / kullanıcı kararı)**
1. Bobby'nin işlemleri yıldız saysın mı? Öneri: **evet** (otomasyon sinerjisi). Scritchy'de botun kazıdığı biletin jackpotunun sayılıp sayılmadığı doğrulanamadı.
2. Eşikler: normal coin sarı +%50 / mavi +%150 mi, yoksa daha akılda kalıcı +%50 / +%100 (×2) mi? +%100'de ortalama oyuncu mavilerin ~%85'ini,
   iyi oyuncu ~%100'ünü alır; beceri farkı kaybolur. Öneri +%150.
3. Dükkân fiyatları ×3 mü, ×4 mü? Ortalama oyuncu 4. koşuda ~490 Pati kazanıyor, dükkân ×3'te 366 tutuyor.
4. Telefonda dal sekmeleri mi (öneri), yoksa küçük düğümlü tam ağaç + yakınlaştırma mı?
5. "Shopping Spree" karşılığı (mağazada uzun basınca toplu alım) ağaç dışı bir kolaylık olarak eklensin mi?
6. Kullanıcıya Scritchy adını (ör. "Jackpot Gücü (Jackpot Power)") gösterelim mi? Öneri: hayır, yalnız kendi adlarımız.

---

## 8. Yönetici kararları (2026-11-30) — ONAYLANDI, uygulanacak

Belge Scritchy'nin bilinen yapısına (bilet başına ilk jackpot/süper jackpot yıldızı, koşu içinde kazanılan para birimi, prestij anında
alınan ağaç, solda ölümle açılan sütun, Respec, Night Market) sadık bulundu. Açık sorular:

| # | Soru | Karar |
|---|---|---|
| 1 | Bobby yıldız saysın mı | **Evet** (otomasyon sinerjisi). Robotlar yalnız Yıldız Avcısı (ot8) ile |
| 2 | Eşikler | **+%50 / +%150** (1. coin +%25/+%75, boss +%25/+%50). Beceri farkı korunur |
| 3 | Dükkân fiyatı | **×3** (açma 6, eşyalar 3–27) |
| 4 | Telefon ağacı | **Dal sekmeleri** (5.8) |
| 5 | Shopping Spree | Hayır (kapsam dışı) |
| 6 | Scritchy adları | Gösterilmez; yalnız kendi adlarımız |
| R4 | Ağaç alımı | Yalnız prestij ekranında; koşu içinde ağaç görüntülenir, Dükkân açık |
| R7 | Çarpan tavanı | **Evet, ×4** (prestij dışı ağaç çarpanlarının çarpımı) |
| R8 | Tecrübe tetiği | Boss çöküşüne açık pozisyonla yakalanma **veya** likidasyon; **koşu başına en çok 2**; etkisi sonraki koşudan. Ortalama: koşu 1 sonu 2, koşu 2 sonu 4 (REF ile uyumlu) |
| R5 | Göç | Cömert göç onaylandı; göç bandında "Prestij sistemi yenilendi, Pati'n yeni ölçeğe çevrildi" açıklaması |

Kabul ölçütleri: sim ortalama 7,5–8,5 dk/coin (koşu 1–4), iyi oyuncu hiçbir koşuda v61'den hızlı değil; yıldız raporu 2.4 tablosuna yakın
(±%20); `runTradeTests/runBobbyTests/runRobotE2E/runBobbyE2E` + yeni `runJackpotTests` geçer; smoke tam geçer; konsol temiz; v50 kaydı açılır;
TR/EN ve telefon yatayında taşma yok; ağaç ekranı masaüstü + telefon görüntüleri `docs/tasarim/canli/v62/`.
