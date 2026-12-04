# v68 şartnamesi: ferah ekran, yeni sol/sağ düzen, Analiz yükseltmesi, 3B katalog, başarımlar

Tarih: 2026-12-04. Kaynak: kullanıcı mesajı + referans ekran görüntüsü (1920×1080, kazı-kazan temalı bir idle oyun).
Bu şartname v67'nin üstüne gelir. v67'de yapılanlar (ahşabın kalkması, Prestij Merkezi, geliştirici düğmeleri) korunur.

## 0. Kurallar
- Referans oyun **yalnız düzen, ölçü ve ferahlık** için örnektir. Çizimi, adı, ikonları, yazı tipi ve renkleri kopyalanmaz. Bizim oyun kendi kedisi, Bobby'si, monitörü ve renkleriyle kalır.
- Değişmez kurallar geçerli:
  - Kayıt anahtarı ve biçimi bozulmaz. Yeni alanlar `loadSave` içinde varsayılanla gelir.
  - Para BigInt.
  - Tek işlem formülü `calculateTradeResult`.
  - Yeni metin Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir.
  - Yeni CSS'te `!important` yok.
  - Emoji yok, neon yok, soluk renk yok.
- **İstisna (kullanıcı isteği):** §5'teki düşen kataloğun **arkası parlar**. Bu yalnız o an için ışık huzmesidir. Başka hiçbir yerde parıltı yok.
- **Tek büyük denge değişikliği:** fiyat merdiveni (§3.1) ve Analiz (§3.2) birlikte tek değişiktir.
  - Önce yedek alınır, sonra simülasyon çalıştırılır.
  - Bu oturumda başka denge değişikliği yapılmaz.
- §14'teki iki ONAY sorusunun varsayılanı yazılıdır. Kullanıcı itiraz etmezse varsayılanla uygulanır.

## 1. Referans analizi: neden orası ferah, bizimki boğucu

### 1.1 Ölçüler
- Referans 1920×1080 ölçüldü. Sahne 1600×900 olduğu için hedef = referans × 0,833.
- Bizdeki değerler 1920×1080 tarayıcıda, `?nomenu`, koşu 3 ile ölçüldü.

| Öge | Referans (px) | Hedef (sahne px) | Bizde şimdi (sahne px) |
|---|---|---|---|
| Oyunun ekranı kaplaması | %100 | %100 | **%69**. Sahne 1600×900 ölçek 1,0'da kalıyor, çevrede 160/90 px siyah çerçeve var. |
| Sol panel genişliği | 296 | 246 | 238 |
| Para kutusu | 296×105 | 246×88 | 238×124 |
| Para yazısı | ~38 | 32 | 40 |
| Sol üst sekmeler | 2 adet, 140×40 | 2 adet, 117×34 | 4 katalog sekmesi, 52 yükseklik |
| Katalog başlığı | 273×85, renkli dolgu, 2 satır | 230×64 | 214×32, tek satır, sıkışık |
| Coin kartı | 265×93, aralık 7 | 230×76, aralık 6 | 222×72, aralık 8 |
| Kart ikonu | 64 | 52 | ~40 |
| Kart başlığı | 20 | 17 | 18 |
| Sağ panel | 290 geniş, yalnız 3 kart kadar yüksek (372) | 242×≈310 | 238×880 tam boy; 7 kart, 4 bölüm başlığı, 26 metin |
| Sağ başlık sekmesi | 222×60 | 184×48 | yalnız "Mağaza" yazısı |
| Yükseltme kartı | 270×92 | 226×78 | 218×97 |
| Ayar düğmesi | 70×66, sağ üst köşe | 56×56 | 32×32, monitörün içinde |
| Oyunun oynandığı alan | masa 1255×900 | 1046×750 | monitör 1048×778. Referanstaki masanın karşılığı bizim monitör; ölçü zaten tutuyor. **Monitör küçülmez.** |
| Oyun alanının içi | masada tek odak (bilet 493×270), çevresi boş | — | monitörün içinde 14 yazı, grafik etiketlerle dolu |
| Ortadaki metin öğesi | 3 | — | 14 (TRADE-OS ×2, Zaman ×1, Hazır, 5 fiyat etiketi, 6 saniye etiketi, açıklama) |
| Kenarlıklı öge | ~5 | ≤ 8 | 25 |
| Aynı anda bildirim | 1 | 1 | 5 kart üst üste ("Yeni coin" yığını) |

### 1.2 Referansın avantajları ve bizdeki karşılığı

| # | Referansta | Bizde | Yapılacak |
|---|---|---|---|
| A1 | Oyun bütün ekranı kaplıyor | Kutunun içinde kutu (siyah çerçeve) | F1: sahne ekranı doldurur |
| A2 | Oyunun oynandığı alan (masa) büyük, içi sakin: tek odak nesnesi, çevresi boş | Oyun alanı (monitör) aynı büyüklükte, ama içi kalabalık | Monitör aynı boyda kalır, **içi** sadeleşir (§4.5) |
| A3 | Üç katman net ayrılıyor: koyu arka plan, orta tonda masa, doygun paneller | Lacivert üstüne lacivert; panel, oda ve monitör iç içe geçiyor | F4: katman kontrastı |
| A4 | Sağda yalnız 3 yükseltme | Sağda 7 kart ve 4 bölüm | §4.3: sağda yalnız seçili coinin 3 yükseltmesi |
| A5 | Solda iki sekme: "ürünler" ve "eşyalar" | 4 katalog sekmesi ve uzun mağaza | §4.2: Coinler / Mağaza sekmeleri |
| A6 | Kataloglar alt alta, her biri kendi renginde başlıkla | Katalog sekmeyle seçiliyor, başlık 32 px | §4.2: alt alta, renkli başlık |
| A7 | Büyük ikon, az yazı: bir kartta 3 satır | Bir kartta 5–6 öge (nokta, yıldız, "i", çubuk) | F7 |
| A8 | Kenarlık yok, kartlar dolgu ve tek alt gölgeyle ayrılıyor | Her kartta 1–2 px kenarlık ve gölge | F5 |
| A9 | Tek yazı ailesi, 3 boyut | 11–40 px arası 9 farklı boyut | F6 |
| A10 | Kilitli şeyler az yer kaplıyor (sonraki katalog yalnız başlık) | 3 ayrı "Kilitli" kartı | F8 |
| A11 | Tek ortam hareketi (vantilatör) | Pek çok yanıp sönen ve kayan öge | F12 |
| A12 | Sağ üstte tek, büyük ayar düğmesi | Dişli monitörün içinde, Prestij hapı masada | §4.4: sağ üst ikon sırası |

Referansın zayıf yanı (almayacağız): açık durum bilgisi azdır, sonraki hedef görünmez. Bizdeki "Sonraki hedef" çubuğu kalır, ama küçülür.

## 2. Ferahlık kuralları (her ekranda geçerli)
- **F1 Tam ekran:** sahne tarayıcı penceresini doldurur, siyah çerçeve kalmaz.
  - `fit()` masaüstünde de telefondaki gibi en-boy oranına göre genişler: `W = clamp(round(900×en/boy), 1440, 2100)`.
  - Ölçek sürekli olur (bugünkü çeyrek adım `floor(k*4)/4` kalkar).
  - `body` arka planı oda rengidir. Pixel sprite'lar `image-rendering:pixelated` ile keskin kalır.
- **F2 Bölge bütçesi:**
  - Sol panelde en çok 7 kart görünür (başlıklar hariç).
  - Sağ panelde 3 kart olur.
  - Monitörde en çok 8 metin öğesi olur.
  - Masada en çok 6 nesne olur (kedi, Bobby, lamba, mama paketi, kap, ikram).
  - Smoke bunları sayar.
- **F3 8 px ızgara:**
  - Panel içi boşluk 16, kart arası 6–8, bölgeler arası en az 24.
  - Nesneler birbirinin üstüne binmez. Örneğin bugün lamba, mama ve Prestij hapı monitör ayağına biniyor.
  - Smoke, masa nesnelerinin kutularının çakışmadığını denetler.
- **F4 Katman kontrastı:**
  - Oda en koyu ve az doygun (`#0F1745`).
  - Monitörün altındaki masa şeridi odadan açık tonda (`#3A4290`). Masa büyümez.
  - Paneller ve kartlar doygun ve en açık katmandır.
  - Panel ile oda arasındaki parlaklık oranı ≥ 1,6:1 olur. Monitör kasası ≥ 2:1 (v63 kuralı) kalır.
- **F5 Kenarlık yerine dolgu:** kartlarda 1 px kenarlık kalkar. Kart = dolgu + 3 px düz alt gölge. Kenarlıklı öge ≤ 8.
- **F6 Yazı ölçeği:**
  - 4 boyut: 32 (para), 20 (başlık), 17 (kart), 14 (alt bilgi). 12 px ve altı yok.
  - 2 ağırlık: 700 ve 800.
  - Telefonda bu boyutların sahne karşılıkları ×1,8.
- **F7 Büyük ikon, az yazı:**
  - Kart ikonu 52 px. Kartta en çok 3 satır: ad, fiyat, seviye çubuğu.
  - "i" bilgi ikonları kalkar. Açıklama, masaüstünde fareyle üstüne gelince, telefonda uzun basınca ipucu olarak çıkar.
- **F8 Kilitli öğeleri gizle:**
  - Katalogda yalnız **sıradaki** kilitli coin bir kart olarak görünür (açılma koşulu ve yüzdesiyle).
  - Ondan sonrakiler tek satırda "+2 kilitli" olarak gösterilir.
  - Açılmamış kataloglar yalnız başlık olarak görünür.
- **F9 Tek bildirim:**
  - Ödül kartları sıraya girer; aynı anda en çok 1 görünür.
  - Aynı türden olanlar birleşir ("3 yeni coin: Nova, Titan, Quasar").
  - Her kart 2,2 sn kalır, dokununca geçer.
- **F10 İçeriğe göre panel:** sağ panel 3 kart kadar yüksek olur, altı boş kalır. Oda, pencere ve kedi görünür.
- **F11 Tek odak:**
  - Ekranda ana öge grafiktir.
  - Altın renk yalnız alınabilir fiyatta ve ana düğmede (Başla, Al) kullanılır.
  - Alınamayan fiyat kırmızı yazılır (referanstaki gibi).
- **F12 Sakin ortam:**
  - Boş alanda tek ve yavaş bir ortam hareketi olur: pencere ışıkları 8 sn'de bir yavaşça değişir, kedi kuyruğu sallanır. Yeni dekor eklenmez.
  - Sürekli yanıp sönen öge olmaz. Nabız yalnız bir kez atar.
- **F13 Yardım metni bir kez:** "15 sn tur. Sabit fiyattan başlar." gibi açıklamalar yalnız ilk 3 turda görünür, sonra kalkar.
- **F14 Liste sonu:** sol listenin altı 24 px yumuşak geçişle biter. Bugün "Meteor" kartı yarıda kesiliyor.

## 3. Ekonomi (tek denge değişikliği)

### 3.1 Fiyat merdiveni ve Pebble sorusu
**Neden $4 → $3,70?** v67b'de yeni seviyeye "coin fiyatının 2/5'i" kuralı uygulandı ($4). Ama Katalog 1'in eski seviyeleri indirimli hesaplanıyor (fiyat × 10/27, yani ~0,37). Sonuçta yeni basamak eskisinden pahalı çıktı. Bu yanlış.

Dökümde başka tutarsızlıklar da var:
- Katalog 1'de Volatilite fiyatın ×0,37'sinden, diğer kataloglarda ×1,0'ından başlıyor.
- 1. coinler ×0,4'ten başlıyor, diğer coinler ×1,0'dan. Her katalogda başka bir kural var.
- Gösterilen fiyat yuvarlanmıyor, kesiliyor: $9,26 "9.2", 6,25M "6.2M" görünüyor.

**Yeni kural (bütün coinler aynı):**
- Coin fiyatı P, katalog katsayısı f: Katalog 1'de 10/27 (bugünkü indirim korunur), diğer kataloglarda 1.
- **Analiz** (yeni, 3 alım): P·f × 0,15 / 0,4 / 1,0.
- **Volatilite** (3 alım, boss'ta yok): P·f × 0,4 / 1,0 / 2,5.
- **Kaldıraç** (3 alım): P × 2 / 4 / 8 (bugünkü kural, değişmez).
- Her basamak öncekinin en az 1,5 katıdır. En düşük fiyat $1'dır.
- Fiyatlar tablo kurulurken 2 anlamlı basamağa **yuvarlanır** (`sig2`). Gösterilen fiyat ödenen fiyattır.
- Hatıra (bitmiş katalog) ×0,5 indirimi Analiz'e de uygulanır.
- Sim, zaman hedefini tutturmak için yalnız katalog katsayısı f'yi (katalog başına tek sayı) ve `UTH` eşiklerini ayarlayabilir. Oranlar (0,15/0,4/1,0 ve 0,4/1/2,5) sabittir.

**Başlangıç tablosu** (sim'den önce; Kaldıraç değişmez):

| Coin | Volatilite şimdi | Volatilite yeni | Analiz (yeni) |
|---|---|---|---|
| Pebble $10 | 4 / 3.7 / 9.2 | **1.5** / 3.7 / 9.3 | 1 / 1.5 / 3.7 |
| Ember $100 | 37 / 92 / 220 | 15 / 37 / 93 | 5.6 / 15 / 37 |
| Nova $1.200 | 440 / 1.100 / 2.600 | 180 / 440 / 1.100 | 67 / 180 / 440 |
| Titan $15K | 5.500 / 13K / 33K | 2.200 / 5.600 / 14K | 830 / 2.200 / 5.600 |
| Meteor (boss) | — | — | 11K / 30K / 74K |
| Quasar $2,5M | 1M / 2.5M / 6.2M | 1M / 2.5M / 6.3M | 380K / 1M / 2.5M |
| Zenith $30M | 30M / 75M / 180M | 12M / 30M / 75M | 4.5M / 12M / 30M |
| Omega $400M | 400M / 1B / 2.4B | 160M / 400M / 1B | 60M / 160M / 400M |
| Helios $5B | 5B / 12B / 30B | 2B / 5B / 12B | 750M / 2B / 5B |
| Magnetar (boss) | — | — | 9B / 24B / 60B |
| Aurora $800B | 320B / 800B / 2T | 320B / 800B / 2T | 120B / 320B / 800B |
| Vortex $10T | 10T / 25T / 60T | 4T / 10T / 25T | 1.5T / 4T / 10T |
| Nebula $125T | 120T / 310T / 750T | 50T / 120T / 310T | 19T / 50T / 120T |
| Cosmos $1,6Qa | 1.6Qa / 4Qa / 9.6Qa | 640T / 1.6Qa / 4Qa | 240T / 640T / 1.6Qa |
| Kara Delik (boss) | — | — | 3Qa / 8Qa / 20Qa |
| Eclipse $250Qa | 100Qa / 250Qa / 620Qa | 100Qa / 250Qa / 630Qa | 38Qa / 100Qa / 250Qa |
| Pulsar $3,2Qi | 3.2Qi / 8Qi / 19Qi | 1.3Qi / 3.2Qi / 8Qi | 480Qa / 1.3Qi / 3.2Qi |
| Singularity $40Qi | 40Qi / 100Qi / 240Qi | 16Qi / 40Qi / 100Qi | 6Qi / 16Qi / 40Qi |
| Infinity $500Qi | 500Qi / 1.2Sx / 3Sx | 200Qi / 500Qi / 1.2Sx | 75Qi / 200Qi / 500Qi |
| Big Bang (boss) | — | — | 960Qi / 2.6Sx / 6.4Sx |

Not:
- 1. coinlerin (Pebble, Quasar, Aurora, Eclipse) eski fiyatları aynen kalır. Pebble'ın yalnız ilk basamağı $1,50 olur.
- Diğer coinlerde Volatilite bir basamak ucuzlar. Bu, yeni Analiz maliyetini dengeler.
- Coin başına toplam (Kaldıraç hariç) yaklaşık aynı kalır: eskisi 3,5–9,5 P·f, yenisi 5,45 P·f.

### 3.2 Analiz yükseltmesi (yeni)
**Amaç:** Analiz yükseltilmezse sık sık kötü haber gelir ve grafiği düşürür. Seviye arttıkça haberler azalır. Son seviyede oyun bugünkü gibi oynanır.

- **Seviyeler** (coin başına `S.an[i]`, 0–3):

  | Sv | Kötü haber / 15 sn tur | Düşüş | Önceden uyarı |
  |---|---|---|---|
  | 0 | 3 | −%8 | yok |
  | 1 | 2 | −%5 | 0,6 sn |
  | 2 | 1 | −%3 | 1,2 sn |
  | 3 (son) | 0 | — | — |

- **Olay:** kötü haber, fiyat yolunun parçasıdır ve tohumla belirlenir. Saf bölümde `newsEv(K, an)` olarak yazılır; `crashEv` gibi oyun da simülasyon da aynı olayı görür.
  - Haber anında fiyat 0,5 sn içinde yüzde kadar düşer, tur o yeni seviyeden devam eder (toparlanma yok).
  - Olaydan sonra alan kaybetmez. Açık pozisyonu olan kaybeder; Bobby ve robotlar da etkilenir.
  - Haber zamanı turun 2.–13. saniyesi arasında rastgeledir. İki haber arasında en az 3 sn olur.
  - `calculateTradeResult` değişmez.
- **Görünüm:**
  - Monitörün üstündeki mevcut haber şeridi (`#news`) kısa başlık gösterir ("Söylenti: Pebble madencisi zarar açıkladı"). Her coin için en az 4 başlık olur, TR ve EN.
  - Uyarı süresi varsa şerit önce sarı bir geri sayım çubuğuyla gelir, sonra fiyat düşer. Ustalaşan oyuncu satıp kaçabilir; Analiz böylece "haberi önceden görmek" olur.
  - Grafikte düşüş noktasına küçük kırmızı bir ok konur.
- **Kilit:** Volatilite, o coinde **Analiz Sv 2** olmadan alınamaz (ONAY 1).
  - Kilitli Volatilite kartı kilit ikonu ve "Analiz Sv 2 gerekli" yazısıyla gösterilir.
  - Kilitli karta dokununca Analiz kartı bir kez nabız atar.
- **Boss coinler:** Analiz'i olur, kötü haberi de olur. Boss çöküşü (`K.crash`) Analiz'den etkilenmez.
- **İlk karşılaşma:**
  - Oyuncunun ilk 3 turunda kötü haber gelmez.
  - İlk haberde tek seferlik ipucu çıkar: "Kötü haber! Analizi yükselttikçe azalır." Analiz kartı bir kez nabız atar. Etkileşim yok, 3 sn sonra kapanır.
- **Simülasyon:** `araclar/denge/sim.js` önce `newsEv`'i, sonra satın alma sırasını (Analiz → Volatilite → Kaldıraç) modeller. Ardından `UTH` yeniden kalibre edilir.
  - Hedef: yeni coin ~8 dk, Hatıra coin ~2,5 dk, ikram ~9 dk (final 11), toplam 4,3–4,8 sa.
  - Ortalama profilde Analiz'i hiç almayan oyuncu koşu 1'i en az %40 yavaş bitirmeli. Yoksa yükseltmenin anlamı olmaz.

## 4. Yeni düzen

### 4.1 Sahne
F1 uygulanır. Masaüstü sütun genişlikleri: sol 246, sağ 242. Orta alan kalan genişliktir (1600'de 1056).

### 4.2 Sol panel
Yukarıdan aşağı:

1. **Para kutusu** (246×88):
   - Para 32 px / 800.
   - Altında tek satır "Sonraki: Meteor · $200K" (14 px) ve 4 px çubuk.
   - Yüzde yazısı çubuğun sağında. Telefonda fiyat alt satıra iner (v67 kuralı).
2. **Sekmeler** (2 adet, 117×34; telefonda 88 yükseklik):
   - **Coinler** ve **Mağaza**.
   - Mağaza, açılış kartı (§5) açılana kadar kilit ikonuyla pasif durur.
   - Bugünkü 1–4 katalog sekmeleri (`#tabs`) kalkar.
3. **Coinler sekmesi:** kataloglar alt alta, tek kaydırma listesinde.
   - **Katalog başlığı** (230×64):
     - Katalog rengiyle dolu (`CATC[k]`: altın, turkuaz, mor, pembe).
     - 1. satır "Katalog 1" (20/800), 2. satır ikramın adı ve yıldızlar "★3/5 ★1/5" (14).
     - Hatıra rozeti sağda, mor ve küçük. Bitmişse ✓.
     - Başlığa dokununca katalog açılır ya da kapanır (akordeon).
     - Varsayılan: oynanan katalog açık; bitmiş ve Hatıra kataloglar kapalı; açılmamış kataloglar yalnız başlık, koyu tonda ve kilitli.
   - **Coin kartı** (230×76):
     - İkon 52, ad (17), fiyat (15).
     - Yıldızlar adın yanında, 14 px dolu ya da boş.
     - Altta seviye çubuğu: "Sv 5/9" (Analiz + Volatilite + Kaldıraç toplamı) ve katalog renginde 110×6 çubuk.
     - Seçili kartta daha açık dolgu ve solda 4 px katalog rengi şerit olur.
     - Karta dokununca coin seçilir; grafik ve sağ panel o coine geçer.
   - **Sıradaki kilitli coin:** tek kart, açılma yüzdesiyle. Sonrakiler "+2 kilitli" satırında (F8).
   - İkram satırı (boss'un altında) ve "Bobby" alt satırı korunur ama kart biçimine uyar. Bugün panelin altında kalan boş "Bobby —" satırı kalkar.
4. **Mağaza sekmesi:** bugünkü sağ paneldeki **COİN dışı her şey** buraya taşınır.
   - Sayfa başlığında `‹  Mağaza  ›` ve sayfa noktaları olur.
   - **Sayfa 1 — Mağaza:** BOBBY bölümü (Bobby al, seviye, kaldıraç, enerji/kemik) ve ÖZEL bölümü.
   - **Sayfa 2 — Otomasyon:** OTOMASYON bölümü (Oto-tur, otomatik satış, asistan, Otomasyon Merkezi, robotlar).
   - Sayfalar arasında oklarla (masaüstü 44, telefon 88), telefonda sağa-sola kaydırarak, klavyede ←/→ ile geçilir.
   - Otomasyon sayfası, otomasyon kartı (§5) açılana kadar yoktur; oklar da görünmez.
   - Kartlar coin kartıyla aynı ölçüde olur.
   - Monitördeki "Otomasyon Merkezi" sekmesi (robot ayar ekranı) yerinde kalır. Yalnız satın almalar sola taşınır.

### 4.3 Sağ üst: Yükseltmeler
- Panel başlığı sekme biçiminde: "Yükseltmeler" (184×48, 20/800).
- Altında yalnız **seçili coinin 3 yükseltmesi** bu sırayla: **Analiz**, **Volatilite**, **Kaldıraç**. Kartlar 226×78, aralık 7.
- Kart içeriği:
  - İkon 52: Analiz = büyüteç + mum grafik, Volatilite = dalga, Kaldıraç = şimşek.
  - Ad (17), fiyat (15).
  - Fiyat alınabilirse altın, alınamazsa kırmızı olur.
  - Altta "Sv 1/3" ve çubuk.
- Son seviyede fiyatın yerine yeşil "Tamamlandı" yazar. Kilitli Volatilite için §3.2'deki kilit gösterimi kullanılır.
- Boss coinde Volatilite kartı yerine tek satır "Boss: volatilite yok" görünür.
- Panel yüksekliği içerik kadardır (≈310). Altı boş kalır; pencere ve kedi görünür.

### 4.4 Sağ üst ikon sırası
- Sahnenin sağ üst köşesinde, panelin üstünde 3 kare düğme olur (56×56; telefonda 88): **Başarımlar** (kupa ikonu, §8), **Prestij Merkezi** (pati, ilk prestijden sonra), **Ayarlar** (dişli).
- Monitörün içindeki dişli ve masadaki "PRESTİJ MERKEZİ" hapı kalkar.
- Yeni başarım ya da alınabilir ağaç düğümü varsa ikonun köşesinde 10 px'lik bir nokta olur. Sayı yazılmaz, yanıp sönmez.

### 4.5 Monitör: boyut aynı, içi sadeleşir
- **Monitör küçülmez, yeri ve çerçevesi değişmez.** Bugünkü dış ölçü (≈1048×778 sahne px) ve v63 çerçeve belirteçleri (`--frs/--frc/--frh`) kalır.
  - Referanstaki masa (1046×750 sahne px) ile aynı büyüklükte; oyun burada oynanır.
  - F1 ile sahne ekranı doldurunca monitör ekranla birlikte büyür: 1920×1080'de ekranda ≈1258×934 px.
- Ferahlık monitörün **içinden** gelir. Referanstaki masada tek bir odak nesnesi ve çevresinde boşluk var; monitörde de odak grafiktir, çevresindeki yazılar azalır.
- Ekranda kalanlar:
  - Geri sayım, coin adı, kâr yüzdesi, grafik.
  - Fiyat ekseninde 3 etiket (bugün 5). Zaman ekseninde 4 etiket (0, 5, 10, 15).
  - Kaldıraç seçici, Başla.
- Kalkanlar:
  - "TRADE-OS" ve "TRADE-OS 3000" yazıları.
  - "Hazır" alt yazısı.
  - "Zaman ×1" çipi: yalnız ×1 değilse görünür.
  - Açıklama metni (F13).
- Toplam en çok 8 metin öğesi (F2).

### 4.6 Masa ve nesneler
- Masa bugünkü gibi monitörün altında şerit olarak kalır, **büyümez**.
- Nesneler masa çizgisinde durur, birbirine ve monitör ayağına binmez; aralarında en az 24 px boşluk olur.
- Soldan sağa: Bobby (yatağı tam görünür), lamba, mama paketi, monitör ayağı, ikram yeri, kedi kabı, kedi.
- Kedi sağ panelin altında sıkışmaz; panel kısaldığı için önünde boş alan olur.
- Bobby'nin enerji durumu, sol paneldeki satır yerine Bobby'nin üstünde küçük bir çubukla gösterilir (60×6, yalnız dolarken).

### 4.7 Telefon
- Aynı yapı geçerlidir: sol panelde sekmeler, sağ üstte 3 yükseltme, sağ üst ikon sırası.
- Dokunma hedefleri en az 88 sahne px.
- Sağ panel 3 kartı tek sütunda sığdıramazsa kartlar 3 satırlık sıkı biçime geçer: ikon 40, ad ve fiyat aynı satırda.
- Taşma olmaz (smoke: 844×390 ve 667×375, TR/EN).

## 5. 3B katlanmış katalog (açılış kartlarının yerine)
v67'deki `revealCard67` panel üstü kartları kalkar. Yerine, eskisi gibi ekranın ortasına bir katalog düşer, ama 3 boyutlu ve katlanmış.

- **Ne zaman düşer?**
  - İlk mamadan sonra: Katalog 1 (altın).
  - Tamirden sonra: Mağaza (yeşil `#1FCB8F`).
  - Otomasyon açılınca: Otomasyon (turkuaz-mavi `#4C8DFF`).
  - Her yeni katalog açıldığında: o kataloğun `CATC` rengi.
- **Biçim:**
  - Üç kanatlı broşür: orta kanat 150×210, yan kanatlar 120×210.
  - Yan kanatlar iç kenarlarından ±28° (`rotateY`) açık durur. `perspective: 900px`.
  - Kapakta katalog adı ("Katalog 2" ya da "Mağaza"), yan kanatlarda 3–4 küçük coin ya da eşya ikonu, köşede "Yeni" şeridi olur.
  - Düz renk ve 1 px koyu çizgi kullanılır; doku yoktur.
- **Düşüş:**
  - Yukarıdan ortaya 480 ms'de iner, küçük bir sekme yapar, X ekseninde 8°'den 0°'ye oturur.
  - Sonra ±4 px yavaşça yüzer (3 sn döngü).
  - "Animasyonları azalt" açıksa yalnız belirir.
- **Arkası parlar (istisna):**
  - Arkasında katalog renginde 12 ışık huzmesi olur (`conic-gradient`, %25 opaklık) ve yumuşak bir yuvarlak aydınlık (`radial-gradient`, %20).
  - Huzme 14 sn'de bir tur döner. Bulanık gölge ve neon kenar yok.
  - Arka plan %40 karartılır.
- **Tıklayınca:**
  - Kanatlar 300 ms'de düzleşir (açılır).
  - Sonra katalog 500 ms'de küçülerek gideceği yere uçar: sol panelde ilgili kataloğun başlığı, ya da Mağaza sekmesi ve ilgili sayfa.
  - Hedef bir kez nabız atar ve açılır: Coinler sekmesine geçilir, katalog genişler ve görünür alana kayar; ya da Mağaza sekmesi açılır.
  - Başka etkileşim yoktur. Klavyede Enter ile de açılır.
- **Bekleme:**
  - Odak katmanı, eğitim ya da başka bir düşüş varken sırada bekler. Aynı anda tek katalog düşer.
  - 10 sn tıklanmazsa bir kez nabız atar.
  - Kayıt: `S.cat66` ve `S.shop67` bayrakları korunur. Otomasyon için `S.auto68` eklenir; yeni kataloglar için `S.kat68[k]` eklenir.

## 6. Volatilite eğitimi (baştan)
- Bugünkü 3 adımlı `#vt66` kalkar. `S.vt66 = 1` olan oyuncuya yeni eğitim gösterilmez.
- **Ne zaman?** Volatilite ilk kez alınabilir olduğunda (Pebble'da Analiz Sv 2'den hemen sonra).
- **Görünüm:**
  - Ekran ortasında 640×380 kart: başlık "Volatilite" (20/800).
  - Ortada 560×200 mini grafik **sürekli ve hızlı** dalgalanır (64 dönüm, kayarak akar).
  - Altında tek büyük altın düğme "Volatiliteyi yükselt" (240×64).
  - Grafiğin altında tek satır: "Grafik çok hareketli: dibi ve tepeyi yakalamak zor."
- **Tek etkileşim düğmedir:**
  - Düğmeye basınca grafik 900 ms'de yumuşak bir eğriye dönüşür (8 dönüm; gürültülü yoldan düzgün yola ara değerleme).
  - Satır "Sakin grafik: dipten al, tepeden sat." olur.
  - 2,2 sn sonra kart kendiliğinden kapanır, sağdaki gerçek Volatilite kartı bir kez nabız atar.
- Kapatma düğmesi, "İleri" ya da adım yoktur. Karta ya da arka plana dokunmak bir şey yapmaz.
- Eğitim gerçek satın alma yapmaz, para harcanmaz.
- Kayıt `S.vt68`. Ayarlar → Geliştirici → "Eğitimleri sıfırla" bunu da sıfırlar.

## 7. Mama paketi: balık yok
- `bagGrid64` lacivert etiketindeki krem balık kalkar. Yerine krem bir **pati izi** konur: 4 parmak + taban, 7×7 piksel, ortada.
- Kedi kulağı köşesi ve mama taneleri kalır.
- Smoke'taki palet kontrolü geçmelidir.
- Ton Balığı ikramı adı gereği balık kalır; bu kural yalnız mama paketi içindir.

## 8. Başarımlar sayfası ve başarım puanı
- **Açılış:** sağ üstte, ayarların solundaki kupa ikonu (§4.4).
- **Puan:**
  - Her başarım puan verir: bronz 5, gümüş 10, altın 25. Puanlar birikir (`S.bp`; toplam kazanılan `S.bpT`).
  - Puanlar **Pati Dükkânı'nda** harcanır (ONAY 2).
  - Pati yalnız Pati Ağacı'na gider. Dükkân fiyatları puan cinsinden yazılır ("12 puan"), ikon olarak madalya kullanılır.
- **Sayfa:**
  - 1000×640 panel. Başlık "Başarımlar", sağda "Puan 135".
  - Filtreler: Tümü / Açılan / Kilitli.
  - 4 sütunlu kart ızgarası. Her kartta ikon 40, ad (17), tek satır açıklama (14) ve ilerleme çubuğu "37/100" bulunur. Puan rozeti kartın sağ üstündedir.
  - Açılan kart dolu renkte olur; kilitli kart koyu dolgu ve beyaz yazıyla gösterilir (soluk değil).
  - Telefonda 2 sütun.
- **Kazanınca:** bildirim sırasına (F9) "Başarım: İlk kâr · +5 puan" girer. İkonda nokta çıkar.
- **Liste** (en az 30; kalıcıdır, koşu başına değil; prestijde korunur):

  | Grup | Başarım | Seviye |
  |---|---|---|
  | İşlem | İlk kâr | bronz |
  | İşlem | 10 / 100 / 1.000 kârlı işlem | bronz / gümüş / altın |
  | İşlem | Tek işlemde +%100 | gümüş |
  | İşlem | 8x kaldıraçla kâr | gümüş |
  | İşlem | Kötü haberden önce sat (uyarıda çık) | gümüş |
  | Coin | 5 / 10 / 20 coin aç | bronz / gümüş / altın |
  | Coin | Bir coinde her şey son seviye | gümüş |
  | Coin | Bir katalogda bütün yükseltmeler son seviye | altın |
  | Yıldız | 10 / 40 sarı yıldız | bronz / gümüş |
  | Yıldız | 10 / 40 mavi yıldız | gümüş / altın |
  | Boss | Her boss coini aç (4 ayrı) | gümüş |
  | Boss | Boss coinde 3 kârlı tur | gümüş |
  | Analiz | İlk Analiz | bronz |
  | Analiz | 10 coinde Analiz Sv 3 | gümüş |
  | Bobby | Bobby'yi al | bronz |
  | Bobby | Bobby son seviye | gümüş |
  | Otomasyon | İlk robot | bronz |
  | Otomasyon | 4 robot | altın |
  | Prestij | 1. / 2. / 3. prestij | gümüş / gümüş / altın |
  | Prestij | Final (Altın Mama) | altın |
  | Prestij | Likidasyonsuz koşu | gümüş |
  | Kedi | Kediyi 10 kez sev | bronz |
  | Kedi | 5 kıyafet | bronz |
  | Kedi | Bir forma giydir | bronz |

  Mevcut koşu başarımları (Temiz koşu, Boss avcısı, Rekor işlem) fişte Pati vermeye devam eder. Kalıcı listede de ayrıca yer alırlar.
- **Toplam puan ≈ 400.** Dükkân fiyatları (12–120) aynı sayıda puan olarak kalır. Altın seri final sonrası açılır (v66 kuralı).
- **Göç:**
  - Eski kayıtta ölçülebilen başarımlar ilk yüklemede geriye dönük verilir: açık coin sayısı, prestij sayısı, yıldızlar, Bobby, robotlar, kıyafetler.
  - Puan tek seferde eklenir; tek bir "Başarımlar geldi · +N puan" bildirimi çıkar. Bayrak `pmig68`.
  - Pati'ye dokunulmaz.

## 9. Forma fiyatları (dükkân)

| Forma | Şimdi | Yeni |
|---|---|---|
| Sarı-Kırmızı (`fsk`, hakem gelir) | 46 | **30** (en ucuz) |
| Bordo-Mavi / bordo-lacivert (`fbm`) | 38 | **34** |
| Siyah-Beyaz (`fsb`) | 30 | **38** |
| Sarı-Mavi (`fsl`) | 34 | **38** (Siyah-Beyaz ile eşit) |
| Kırmızı-Beyaz (`fkb`) | 42 | **46** (en pahalı) |
| Altın Forma (`fal`) | 120 | 120 (değişmez) |

- Dükkânda sıralama fiyata göre artan olur.
- Daha önce alınmış formalar sahipte kalır; iade ya da ek ödeme yoktur.

## 10. Ek düzeltmeler (gözlem)
- **E1 Bildirim yığını:** koşu atlamada 5 "Yeni coin" kartı üst üste biniyor ve monitörü kapatıyor. F9 ile düzelir.
- **E2 Çeviri eksikleri:** bazı metinler `L()`'siz yazılmış (ör. `pay(…, 'Bobby Katalog '+…)` notları, "satın alındı"). İngilizcede Türkçe görünüyor. Bütün `reward(`, `pay(` ve `toast(` metinleri taranır ve `L()` ile sarılır.
- **E3 Seçili coin görünmüyor:** monitörde coin adı var, solda hangi kartın seçili olduğu belli değil. §4.2'deki seçim şeridi bunu çözer.
- **E4 Kilitli kartlar:** "Kilitli" kartı 3 kez tekrar ediyor (F8).
- **E5 Gece penceresi:** sağ panelin arkasında kalıyor; panel kısalınca görünür olur. Pencere, odanın tek dekoru olarak kalır.
- **E6 Ayar penceresi uzun:** geliştirici bölümü uzun bir listenin ortasında. Ayarlar 3 sekmeye ayrılır: Oyun · Görünüm · Geliştirici.
- **E7 Fiyat gösterimi:** kesme yerine yuvarlama kullanılır (§3.1); her yerde aynı `cp` kullanılır.
- **E8 Ölü kod:** artık çizilmeyen eski K1 sahne kodu (`sahne()`, `tahta()`, `AHSAP`) silinir. v67 ahşap kabul taraması (grep) temiz çıkar.
- **E9 Sürüm etiketi:** yalnız ana menüde ve Ayarlar'ın altında kalır. Yazı 14 px, okunur renkte (`#8C9BE0`). Oyun ekranının köşesine konmaz, ekranı kalabalıklaştırmasın.

## 11. Kayıt ve göç
- Kayıt sürümü 53 kalır. Yeni alanların hepsi `loadSave`'de varsayılanla gelir:
  - `an` (20 elemanlı dizi, 0)
  - `bp`, `bpT` (0)
  - `ach68` (nesne)
  - `vt68`, `auto68` (0)
  - `kat68` (dizi)
  - `pmig68`
- **Analiz göçü:**
  - Eski kayıtta açılmış her coinde `an = 3` (son seviye) olur. Oyuncu oynadığı coinlerde yeni bir cezayla karşılaşmaz.
  - Açılmamış coinler 0'dan başlar.
  - Yeni koşuda (`newRun`) `an` sıfırlanır, tıpkı `cl` gibi.
  - Ağaçta "başlangıç seviyesi" etkisi Analiz'e uygulanmaz.
- **Volatilite seviyeleri (`cl`) değişmez.** Yalnız fiyat tablosu değişir; geçmiş ödemeler için iade yoktur.
- `newRun` ve `resetAll` sarmalayıcıları yeni bayrakları korur (`pmig68`, `vt68`; `S.ach68`, `S.bp`, `S.bpT` kalıcıdır).

## 12. Uygulama sırası (her adım ayrı kayıt, `surum.sh`)
1. **Yedek, saf bölüm, sim:**
   - Fiyat merdiveni (§3.1), `newsEv` (§3.2), `sim.js` güncellemesi.
   - Kalibrasyon: `node araclar/denge/sim.js index.html 5 --kalibre <koşu> 9 8`, 4 koşu paralel.
   - Doğrulama: `node araclar/denge/sim.js index.html 8 v68 0,1,2,3 ortalama`.
   - Sonuç `ofis/karar-gunlugu.md`'ye yazılır.
2. **Analiz** oyun içi: haber şeridi, uyarı çubuğu, kilit, göç, ilk karşılaşma ipucu.
3. **Sahne doldurma** (F1) ve **sağ üst ikon sırası** (§4.4).
4. **Sol panel:** sekmeler, alt alta kataloglar, Mağaza sayfaları. **Sağ panel:** 3 yükseltme.
5. **Monitörün içi** sadeleşir (boyut aynı) ve masa nesneleri çakışmaz (§4.5–4.6). Ferahlık kuralları F2–F14 uygulanır.
6. **3B katalog** (§5) ve **volatilite eğitimi** (§6).
7. **Mama paketi** (§7) ve **forma fiyatları** (§9).
8. **Başarımlar** (§8) ve dükkânın puana geçişi.
9. **Ek düzeltmeler** (§10). Sonra telefon geçişi, TR/EN, ekran seti.
10. **Belgeler:**
    - `docs/tasarim/v68-tasarim.md`.
    - `CLAUDE.md` v68 satırı: yeni alanlar, smoke sayısı.
    - `docs/kod-haritasi.md`.

## 13. Kabul ve testler
- **Smoke'a eklenecekler:**
  - Fiyat: her coinde basamaklar artan, Pebble Volatilite 1.5 / 3.7 / 9.3, gösterilen = ödenen.
  - Analiz:
    - Sv 0'da 15 sn'lik turda 3 haber, Sv 3'te 0.
    - Haber açık pozisyonu düşürür, sonradan alanı etkilemez.
    - Volatilite Analiz Sv 2 olmadan alınamaz.
  - Göç: eski kayıtta açık coinler `an = 3`; ikinci yüklemede değişmez; başarım puanı bir kez gelir.
  - Düzen:
    - 1920×1080'de sahne ekranı doldurur (çerçeve ≤ 2 px).
    - Sağ panelde 3 kart.
    - Sol panelde 2 sekme.
    - Monitör dış ölçüsü bugünküyle aynı (±%2).
    - Monitörde ≤ 8 metin.
    - Kenarlıklı öge ≤ 8.
    - Masa nesneleri çakışmaz.
  - Ölçü: §1.1'deki hedef ölçüler ±%10 içinde (para kutusu, para yazısı, kart, ikon, sağ panel, ikon düğmeleri).
  - Gerçek tıklama:
    - Katalog düşer → tıkla → sol panelde katalog açılır.
    - Mağaza düşer → tıkla → Mağaza sekmesi açılır.
    - Otomasyon sayfasına okla ve kaydırarak geçilir.
  - Volatilite eğitimi: tek düğme, basınca grafik düzelir, kendiliğinden kapanır, para değişmez.
  - Mama paketinde balık rengi yok, palet kontrolü geçer.
  - Başarım: ikona tıkla → sayfa açılır; bir başarım kazan → puan artar → dükkânda puanla ürün alınır.
  - Forma fiyatları ve sıralama tablodaki gibi.
- **Her adımda:** konsol temiz, eski kayıt açılır, TR/EN ve telefon yatayında (844×390, 667×375) taşma yok.
- **Ekran seti:** `node araclar/qa/v62-ekran.js <klasör> hepsi`. Ayrıca 1920×1080 tam ekran görüntüsü, referansla yan yana bir sayfa.
- **Sim sonucu kullanıcıya rakamla bildirilir:** koşu süreleri, toplam, Analiz'siz oyuncu farkı.

## 14. ONAY (varsayılanla uygulanır)
1. **Volatilite kilidi:** varsayılan **Analiz Sv 2**. Alternatif: Sv 1 (daha yumuşak).
2. **Başarım puanı:** varsayılan **ayrı para**. Puan yalnız Pati Dükkânı'nda, Pati yalnız ağaçta.
   - Alternatif: puan Pati kavanozuna eklenir, Pati hem ağaçta hem dükkânda harcanır. Bu durumda ağaç dengesi sim ile yeniden ölçülür.
