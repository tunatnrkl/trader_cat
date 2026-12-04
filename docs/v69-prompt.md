# v69 şartnamesi: fiziksel masa, lamba askısı, özel kıyafet animasyonları, piksel katalog

Tarih: 2026-12-04. Kaynak: kullanıcı mesajı + v68'de gönderilen referans ekran görüntüsü (masaya rastgele açılarla düşmüş, kenarları kıvrık piksel kâğıt biletler).
Kullanıcı isteği: animasyonlar ayrıntılı yazılsın, diğer maddeler kısa olsun.

## 0. Değişmezler
- **Monitör küçülmez, masa büyümez** (v68 kuralı; smoke ölçüyor: monitör 1048×778 ±%2).
- Kayıt anahtarı `trading-idle-save`, `v` = 53 kalır. Yeni alanlar `loadSave`'de varsayılanla yüklenir. Para BigInt.
- Fizik yalnız görünüştür: hiçbir çarpma, fırlatma ya da animasyon para, Pati, puan ya da ekonomi değiştirmez. Simülasyon etkilenmez.
- Referans oyun yalnız **tarz** örneğidir (piksel kâğıt nesne, kıvrık kenar, masaya düşmüş görünüm). Çizimi, yazısı, adı, ikonları kopyalanmaz.
- Emoji, neon ve parlama yok. Soluk renk yok. Yeni CSS'te `!important` yok. Yeni metin Türkçe + `I18N.en`.
- "Animasyonları azalt" (`S.set.rm`) açıksa her bölümdeki **RM** satırı uygulanır.

## 0.1 Yapıldı (bu mesajla birlikte)
- **Kedi havada duruyordu.** v68'de kedi paneli (`#catp`) Yükseltmeler panelinin hemen altına diziliyordu, masa çizgisinin ~290 px üstünde kalıyordu.
  `desk68` artık kedi panelini masa yüzeyine (lamba ve mama paketinin alt kenarı, sahne y = 862) hizalıyor. 1920×1080, 1440×900 ve telefon yatayında ölçüldü.

---

## 1. Özet

| # | İş | Ayrıntı düzeyi |
|---|---|---|
| 1 | Katalog düşüşü: piksel kâğıt broşür, %65 boyut, fizikle masaya düşer, tıklanınca açılır | kısa + düşüş animasyonu ayrıntılı (§4.8) |
| 2 | Fizik dünyası: mama paketi, ikramlar, katalog, kemik, mama taneleri masaya düşer, döner, sekebilir | ayrıntılı (§3) |
| 3 | Çarpınca lamba sallanır, kedi ve Bobby tepki animasyonuna girer | ayrıntılı (§4.2–4.4) |
| 4 | Lamba askısı: ipli küçük boncuk; her tıklamada ip farklı sallanır; çekince lamba açılır/kapanır | ayrıntılı (§4.5) |
| 5 | Kedi özel kıyafeti: giyiliyken kediye tıklayınca kedi kendini yalar | ayrıntılı (§4.6) |
| 6 | Bobby özel kıyafeti: kaptaki kemik parçaları tek kemik olur; fırlatınca Bobby koşar, getirir, ortaya bırakır, yerine döner | ayrıntılı (§4.7) |
| 7 | Ek ayrıntılar (öneri): kedi gözleri nesneyi izler, kedi nesneyi patisiyle iter, masa titrer, mama taneleri saçılır | ayrıntılı (§4.10) |

---

## 2. Katalog görünümü (kısa)
- **Hangi kataloglar?** Ekrana düşen hepsi: Katalog 1–4 (`CATC` rengi), Mağaza (yeşil), Otomasyon (mavi). Sol listedeki katalog başlıkları değişmez (ONAY 1).
- **Tarz:** piksel çizim kâğıt broşür (canvas, `image-rendering: pixelated`, sanat pikseli = 3 sahne px).
  - Üç kanat, katlanmış; kâğıdın üst ve alt kenarı hafifçe kıvrık (2 sanat pikseli yükselen köşeler), kanat birleşim yerinde 1 piksel koyu kıvrım çizgisi.
  - 2 ton gölge: kâğıt rengi = katalog rengi; ışık alan kenar +%18 açık, gölge kenar −%28 koyu, köşelerde 2×2 damalı (dither) geçiş. Kontur 1 sanat pikseli, rengin %55 koyusu.
  - Kapak yazısı piksel yazı tipiyle (oyundaki gömülü piksel yazı), büyük ve kalın, altında küçük alt başlık. Yan kanatlarda 2'şer coin ikonu (oyunun kendi coin çizimleri, piksel hâli).
  - Köşede küçük "Yeni" etiketi: beyaz kâğıt şerit, 1 piksel kontur.
- **Boyut:** bugünün ~%65'i. Masaüstünde orta kanat 100×138, yan kanatlar 78×138 sahne px (bugün 150×210 ve 120×210). Telefonda sahne ölçeğiyle aynı oran, dokunma alanı en az 44 ekran px.
- **Akış:** katalog ekranın ortasında belirir, kısa bir an asılı durur, sonra **kâğıt gibi süzülerek masaya düşer** (§4.8) ve masada, düştüğü açıyla durur. Tıklanınca bugünkü gibi açılır ve sol paneldeki yerine uçar.
  Huzme + arka karartma, katalog masaya oturunca 400 ms'de söner (dikkat çekme işi bitmiştir); masadaki katalog 10 sn'de bir hafifçe kıpırdar (§4.8).

---

## 3. Fizik dünyası (ayrıntılı)

### 3.1 Dünya
- Koordinatlar **sahne px** (1600–2100 × 900), ekran pikseline `G.sk68` ile çevrilir. Tek bir `<canvas id="phys69">` sahnenin tamamını kaplar, `pointer-events: none`; tutma, nesnenin kendi isabet kutusuyla yapılır.
- Katman sırası: oda < monitör < masa nesneleri (lamba, paket) < **fizik katmanı** < paneller (sol, sağ) < bildirim/odak. Uçan nesne panellerin **arkasından** geçer; masada duran nesne panellere hiç girmez.
- **Zemin:** masa yüzeyi, y = `D.front` (862). Masa yüzeyi sol panelin altından sağ kenara kadar uzanır. Bobby'nin yatağının olduğu sol alt köşe (x < sol sütun sağ kenarı) zemini y = 884'tür (2 sanat pikseli basamak); nesne bu basamaktan aşağı yuvarlanabilir.
- **Duvarlar:** sahnenin sol ve sağ kenarı (sekme katsayısı 0,3). Tavan yok; yukarı fırlatılan nesne geri düşer.
- **Monitör ve paneller çarpışmaz.** Monitör arkada kalır; yalnız monitör ayağı (alt ortadaki taban) alçak bir engeldir (yükseklik 10 px).
- **Adım:** sabit 1/120 sn, kare başına en çok 4 alt adım; sekme kapalıyken (`document.hidden`) dünya durur.
- **Rastgelelik:** `rnd69()` tek bir tohumlu üreteçten gelir; testte tohum sabitlenir.

### 3.2 Cisimler

| Cisim | Ne zaman | Şekil (sahne px) | Kütle | Sekme | Sürtünme | Hava direnci | Not |
|---|---|---|---|---|---|---|---|
| Mama paketi (`#foodw`) | satın alınınca / bırakılınca | dikdörtgen 66×84, köşeler 6 px yuvarlak | 1,0 | 0,18 | 0,7 | 0,02 | ağırlık merkezi alttan %40 (dik durmaya meyilli) |
| İkram (Taze Su, Süt, Ton Balığı, Altın Mama) | satın alınınca (`buyFood`) | kendi çizim kutusu, 2–3 daireyle yaklaşık | 1,4 | 0,15 | 0,7 | 0,02 | Taze Su şişesi yuvarlanabilir (silindir: yan yatınca döner) |
| Katalog | düşüş (§4.8) | ince dikdörtgen 256×138, kalınlık 8 | 0,3 | 0,05 | 0,9 | 0,35 | kâğıt: düşerken süzülür |
| Kemik (Bobby kıyafeti) | birleşince (§4.7) | kapsül 64×18 | 0,5 | 0,35 | 0,5 | 0,01 | sekip dönmeyi sever |
| Mama tanesi | paket sert düşünce (§4.10) | daire r = 3 | 0,05 | 0,4 | 0,6 | 0,01 | en çok 12 tane, 20 sn sonra solar |

- Yerçekimi 2600 sahne px/sn². Açısal sönüm 0,8/sn, doğrusal sönüm hava direncine göre.
- Çarpışma: cisim = birkaç daireden bileşik şekil (dikdörtgen 3–5 daire). Cisim–cisim çarpışması var (paket ikramın üstüne düşebilir). Katalogla cisimler çarpışır, ama katalog altta kalırsa ezilmez.
- **Uyku:** hız < 8 px/sn ve açısal hız < 0,06 rad/sn, 0,4 sn sürerse cisim uyur; dünya hepsi uyuyunca durur (rAF döngüsü kapanır).
- **Oturma açısı:** uyuyan cisim en yakın kararlı yüzeyine 120 ms'de hizalanır (paket dik ya da yan, katalog düz, kemik yan). Kararsız açıda (ör. 30°) kalmaz.
- En çok 8 büyük cisim + 12 tane. Fazlası gelirse en eski tane silinir.

### 3.3 Engeller ve tepkili nesneler
- **Lamba:** taban (kutu 120×14), gövde (çubuk 12×70), şapka (yamuk 108×44). Sabit ama **sallanır** (§4.4). Şapkanın üstü eğik: üstüne düşen nesne kayıp düşer, orada duramaz.
- **Kedi:** elips 120×150 (oturan gövde) + baş dairesi r = 34. Statik engel, sekme 0,25. Çarpınca §4.2.
- **Bobby:** elips 130×110 + baş dairesi r = 30. Statik engel (koşarken hareketli kinematik). Çarpınca §4.3.
- **Kediler/Bobby kapları:** alçak engel (yükseklik 22). Mama paketi kabın üstüne **bırakılırsa** bugünkü dökme akışı başlar (§3.5); fırlatılarak düşerse yalnız engeldir.

### 3.4 Tutma, sürükleme, fırlatma
- Pointer basınca cisim tutulur; tutulan cisim pointer'a yay ile bağlıdır (sertlik 900, sönüm 2·√900), dönmesi serbest: tutulan noktanın altında sarkacak gibi döner.
- Son 80 ms'deki pointer hızının ortalaması bırakma hızıdır; en çok 3200 sahne px/sn. 30 px'ten az hareketle bırakılırsa hız 0 (yerinde bırakır).
- Telefonda aynı; isabet kutusu en az 44 ekran px.
- Tur sırasında da tutulabilir; tutulan nesne grafik tıklamasını engellemez (yalnız nesnenin üstü).

### 3.5 Ortadan bırakma ve mevcut akışlarla uyum
- **Satın alınan her şey ekranın ortasında doğar:** monitörün ortası, yükseklik y = 340.
  - 0–180 ms: ölçek 0,6 → 1,05 → 1 (geri yaylı), saydamlık 0 → 1.
  - 180–530 ms: havada asılı; ±3° yavaş salınım, 2 px yukarı-aşağı.
  - 530 ms: serbest kalır, düşer. Bu arada oyuncu tutarsa düşmez, tutulmuş olur.
- **Mama paketi:** kabın üstüne bırakılırsa (kabın kutusuyla kesişim > %30) bugünkü dökme (`startDrink/finishDrink`, `sackIntro`, `G.pour`) aynen çalışır. Başka yerde bırakılırsa düşer ve masada bekler.
- **İkram:** bugünkü "Kediye ver" ve sürükle-dök akışı korunur; masadaki ikram artık sabit yerde değil, fiziğin bıraktığı yerdedir. "Kediye ver" düğmesi ikramı kabın üstüne 500 ms'lik bir yay ile taşır, sonra dökme başlar.
- Masadaki konumlar kaydedilmez. Yüklemede masada olması gereken paket/ikram varsayılan yerine (bugünkü yer) uyuyan hâlde konur.
- Prestij, koşu özeti ve final ekranında dünya temizlenir (taneler ve kemik hariç her şey varsayılan yerine).

### 3.6 Çarpma algılama
- Çarpma hızı = temas normali boyunca bağıl hız.
  - < 250: sessiz (yalnız sürtünme).
  - 250–700: **hafif** çarpma: kısa "tok" sesi (`sfx3('tik')` alçak perdeli), %35 ses.
  - 700–1500: **orta**: ses %70, masa titreşimi (§4.10).
  - > 1500: **sert**: ses %100, masa titreşimi, paket ise mama taneleri saçılır.
- Lamba, kedi, Bobby'ye çarpma tepki çağırır: `react69(hedef, şiddet, yön)`. Her hayvan için 1,5 sn bekleme süresi; bekleme sırasında gelen çarpma yalnız sekme yapar.

### 3.7 RM (animasyonları azalt)
- Fizik uçuşu yok: nesne doğrudan masadaki varsayılan yerinde belirir (150 ms saydamlık). Fırlatma = bırakılan yere düz iner (200 ms). Çarpma tepkileri yalnız tek kare (kulak/göz).

---

## 4. Animasyonlar (ayrıntılı)

### 4.1 Ortak kurallar
- Hayvanlar 64×64 sanat ızgarası (`catGrid3`, `dogGrid3`), `apx3()` ölçeği. Yeni pozlar bu fonksiyonlara **parametre** olarak eklenir; ayrı resim dosyası yok.
- Konumlar tam sanat pikseline yuvarlanır (kayma görünmesin). Dönme yalnız fizik cisimlerinde ve lambada var; hayvan sprite'ı döndürülmez, yalnız yatay çevrilir (`flip`).
- Kare süreleri tablodaki gibidir; ara geçişte "ease-out" = `cubic-bezier(.2,.8,.3,1)`, "yay" = `cubic-bezier(.3,1.4,.6,1)`.
- **Öncelik:** yemek yeme > özel animasyon (yalanma, getirme) > çarpma tepkisi > göz izleme > boşta. Daha yüksek öncelikli olan başlarsa düşük olan hemen biter, ilk kareye döner.
- Her animasyon `anim69` durum nesnesinde tutulur: `{ad, t0, kare, bitiş}`. `ui()` içinde değil, kendi rAF döngüsünde çizilir; boştayken döngü durur.

### 4.2 Kedi çarpma tepkileri

**Hafif (250–700):**
| Süre | Kare |
|---|---|
| 0–80 ms | Çarpma tarafındaki kulak geri yatar (`ear: 1` o tarafta), gözler çarpma yönüne 1 piksel kayar. |
| 80–400 ms | Kuyruk ucu 2 kez hızlı sallanır (`tail` 1-2-1-2, 80 ms ara). |
| 400–600 ms | Kulak düzelir, gözler 1 kez kırpılır (`eye:'c'` 90 ms). |

**Orta (700–1500):**
| Süre | Kare |
|---|---|
| 0–60 ms | Göz bebekleri büyür (gözün içi 2×2 → 3×3 siyah), iki kulak dik. |
| 60–260 ms | Kedi zıplar: `by` 0 → −14 sanat px "ease-out", gövde 1 piksel inceler (dikey uzama). |
| 260–420 ms | İner: −14 → 0, inişte 80 ms boyunca 1 piksel basıklık (gövde 1 piksel geniş, 1 piksel kısa). |
| 420–520 ms | Tüyler kabarık: gövde konturuna 6 noktada 1'er piksel çıkıntı; kuyruk dik (`tail: 3`) ve 2 piksel kalın. |
| 520–1200 ms | Kedi çarpan nesneye bakar (baş o yöne 1 piksel kayar), kuyruk yavaşça iner (3 → 0, 220 ms arayla). |
| 1200 ms | Kabarıklık kalkar; balon "Hey!" 900 ms (`catSay66`). |

**Sert (> 1500):** orta tepki + zıplama −22 piksel, inişten sonra kedi 400 ms gözlerini kısar (`eye:'c'` yarım: göz kapağı 1 piksel iner) ve balon "Dikkat!" olur. Sert çarpma 10 sn içinde 3 kez olursa kedi 3 sn sırtını döner (yatay çevrilir) ve "Küstüm." der; sonra eski yönüne döner.

**RM:** yalnız 0–80 ms karesi (kulak) 400 ms tutulur.

### 4.3 Bobby çarpma tepkileri

**Hafif:**
| Süre | Kare |
|---|---|
| 0–100 ms | Kulaklar kalkar (`ear: 2`), başı çarpma yönüne döner (`head` ±1). |
| 100–700 ms | Kuyruk 6 kez sallanır (`tail` 0-2, 100 ms). |

**Orta:**
| Süre | Kare |
|---|---|
| 0–80 ms | `brow: 's'` (şaşkın kaşlar), göz büyür. |
| 80–300 ms | Geri sıçrar: `jump` 0 → 1, gövde çarpmanın tersi yönüne 6 sanat px kayar, yukarı 10 px. |
| 300–460 ms | İner, 1 piksel basıklık. |
| 460–1100 ms | Nesneye doğru 2 kez havlar: ağız aç/kapa (`tongue` 0/1, 160 ms), her açılışta "Hav!" balonu (14 px yazı) 300 ms. |
| 1100–1500 ms | Kuyruk sallar, yerine (6 px) geri kayar. |

**Sert:** orta + 600 ms "kulaklar düşük, patiler başın üstünde" pozu (yeni `cover: 1` parametresi: iki ön pati 4×6 piksel başın önüne), sonra normal.
**RM:** yalnız kulak karesi 400 ms.

### 4.4 Lamba sallanması ve ışık titremesi
- Lamba tabanının çarpmaya uzak alt köşesi etrafında döner (menteşe gibi).
- Açı: sönümlü yay, θ'' = −k·θ − c·θ', k = 260, c = 9. Çarpma θ' ye anlık katkı: (çarpma hızı / 1500) × 1,4 rad/sn, yön çarpma yönü. En çok ±7°.
- Şapka gövdeye göre ayrıca ±2° gecikmeli sallanır (aynı yay, k = 400, 60 ms faz farkı).
- Işık konisi (`.lampc`) lambayla aynı açıda döner. Orta/sert çarpmada ışık 2 kez titrer: saydamlık 1 → 0,45 (60 ms) → 1 (60 ms) → 0,6 (50 ms) → 1. Lamba kapalıysa titreme yok.
- Askı (§4.5) lambanın hareketinden etkilenir: askının bağlantı noktası şapkayla birlikte hareket eder.
- **RM:** dönme yok, ışık bir kez 0,7'ye iner.

### 4.5 Lamba askısı (ip fiziği)
- **Görünüş:** şapkanın ön alt kenarından sarkan ince ip (2 sahne px, koyu `#2B1F14`), ucunda 10×12 sanat pikselli küçük piksel boncuk: altın renkli (`#FFB627`), 1 piksel kontur, üstte 2 piksel parlak nokta (parlama efekti değil, çizim). İpin boyu 74 sahne px.
- **Model:** Verlet ip.
  - 11 nokta (10 bölüm, 7,4 px), ilk nokta şapkaya bağlı (lamba dönerse onunla döner).
  - Yerçekimi 1800, hız sönümü 0,988/adım, 8 kısıt yinelemesi, adım 1/120 sn.
  - Boncuk = son nokta, kütlesi ipin bir noktasının 4 katı (kısıt düzeltmesi ağırlıklı).
  - Çizim: noktalar arası çizgi 2 px'lik karelerle (piksel görünüm, kenar yumuşatma yok); boncuk ip yönüne göre en yakın 8 açıdan biriyle çizilir.
- **Tıklama (her seferinde farklı):**
  - Dürtü uygulanan nokta rastgele 5..10 arası.
  - Yön: tıklanan nokta ipin solundaysa sağa, sağındaysa sola; açı yataydan rastgele −35°..+55°.
  - Büyüklük rastgele 520–1250 px/sn; ek olarak 2 komşu noktaya ters yönde %30 dürtü (ip kıvrılır, S şekli verir).
  - %25 olasılıkla ikinci, küçük bir dürtü 90–160 ms sonra (çift sallanma).
  - Böylece aynı yere iki tıklama asla aynı yolu çizmez. Test: iki tıklamanın 1 sn sonraki boncuk yolları arasında ortalama fark > 12 px.
- **Sürükleme:** boncuk tutulabilir; ip esner en çok +%12; bırakınca sallanır.
  - Aşağı doğru 18 px'ten fazla çekip bırakmak lambayı açar/kapar (çekmeli lamba gibi): "tık" sesi, boncuk yukarı sıçrar (bırakma hızı + 300 yukarı).
  - Lamba gövdesine tıklama bugünkü gibi aç/kapa yapar ve ipe küçük bir dürtü (300 px/sn) verir.
- **Dış etkiler:** lamba sallanırsa (§4.4) ip bağlantı noktasından sürüklenir. Masa titreşimi (§4.10) ipe 0–120 px/sn rastgele dürtü verir. Yakından uçan nesne (30 px) rüzgâr etkisi: hızının %4'ü.
- **Durma:** tüm noktalar 0,6 sn boyunca 2 px/sn'den yavaşsa ip uyur.
- **İsabet alanı:** ip boyunca 24 sahne px genişlik, boncukta 36 px daire; telefonda en az 44 ekran px.
- **RM:** tıklayınca ip tek kare 12° yana yatar, 400 ms'de düz geri döner.

### 4.6 Kedi özel kıyafeti: "Bornoz" ve yalanma animasyonu
- **Kıyafet:** krem-beyaz havlu bornoz (beyaz `#F4EFE6`, gölge `#D6CFC2`, kenar şeridi pembe `#FF8FA3`), gövdeyi ve kolları sarar, belde 1 piksel kuşak, başta yok. `c:'kit'`, yuva `S.cos.eq.catKit`, adı "Bornoz", fiyat 60 puan (ONAY 3).
- **Tetik:** Bornoz giyiliyken kediye tıklamak (bugünkü sevme yerine). Yemek yerken çalışmaz. Bekleme 1 sn.
- **Yalanma (toplam 2400 ms):**

| Süre | Kare (yeni `groom` parametresi) |
|---|---|
| 0–120 ms | `groom:1` Kedi oturur, sağ ön pati 3 piksel yükselir; gözler yarım kapalı. |
| 120–260 ms | `groom:2` Pati ağız hizasına gelir (pati 6 piksel yukarıda, 2 piksel içeride); baş 1 piksel öne eğilir. |
| 260–1260 ms | **Yalama döngüsü** ×4 (250 ms her biri): 0–90 ms dil çıkar (2×2 pembe `#FF8A8D`, ağız altında), patiye değer; 90–160 ms dil içeride, baş 1 piksel yukarı; 160–250 ms bekle. Her yalamada patinin üstünde 1 piksellik beyaz ıslak nokta belirir (en çok 3). |
| 1260–1440 ms | `groom:3` Pati yukarı, kulağın önüne çıkar (pati başın sağ üstünde). |
| 1440–2040 ms | **Silme** ×2 (300 ms her biri): pati kulaktan yanağa 4 piksel iner; aynı anda kulak 1 piksel bükülür (`ear:1`), gözler tam kapalı. |
| 2040–2200 ms | Pati iner (`groom:1`). |
| 2200–2400 ms | Normal oturuş; gözler 1 kez yavaş kırpılır (`eye:'c'` 160 ms); kuyruk ucu gövdeye kıvrılır (`tail: 2`). Islak noktalar 3 sn'de söner. |

- 3. tıklamada bir kez (oturum başına) uzun sürüm: döngüden sonra kedi esner (ağız 4 piksel açılır, 400 ms), "Mis gibi." balonu.
- Başarım için sayaç: "Temiz kedi" (bornozla 10 yalanma), bronz 5 puan.
- **RM:** 600 ms'lik tek kare: pati ağızda, gözler kapalı.

### 4.7 Bobby özel kıyafeti: "Koşu Yeleği", kemik birleşmesi ve getirme
- **Kıyafet:** turuncu yansıtıcı yelek (`#FF7A2E`, gölge `#C65412`, yansıtıcı şerit `#FFE38A` 1 piksel iki çizgi). `c:'kit'`, `S.cos.eq.dogKit`, adı "Koşu Yeleği", fiyat 60 puan (ONAY 3).

**A) Kemik birleşmesi (yelek giyilince bir kez, ya da yeleği giyili açılışta):**
| Süre | Kare |
|---|---|
| 0–200 ms | Bobby'nin kabındaki 9 kemik parçası (`v17` parça yerleri) 1 piksel titrer. |
| 200–700 ms | Parçalar kabın üstünde ortak bir noktaya doğru yükselir (her biri kendi yolunda, 40–80 px yay çizerek, 30 ms arayla sırayla kalkar), dönerek gelir. |
| 700–820 ms | Parçalar tek kemik şeklinde birleşir: kemik kontur çizgisi soldan sağa 120 ms'de "çizilir". |
| 820–1000 ms | Kemik 1,15 → 1 ölçekle oturur, kabın üstüne 6 px düşer ve fizik cismi olur (§3.2). Bobby kuyruk sallar (`tail` 4 kez). |
- Yelek çıkarılınca kemik kaba döner ve 9 parçaya ayrılır (ters animasyon, 600 ms). Bobby'ye kemik verme (`feed`) yelek giyiliyken bugünkü gibi çalışır; besleme sırasında getirme durur.

**B) Fırlatma ve getirme (durum makinesi `fetch69`):**
| Durum | Ne olur | Süre / hız | Kare |
|---|---|---|---|
| `bekle` | Kemik masada. Oyuncu kemiği tutunca Bobby kalkar: kulaklar dik, kuyruk hızlı. | — | `ear:2`, `tail` 0-2 (90 ms) |
| `izle` | Kemik havada. Bobby başını kemiğe çevirir, gövde 2 piksel öne eğilir. | kemik havadayken | `head` kemik yönüne |
| `kalk` | Kemik ilk kez masaya değince Bobby yataktan masaya zıplar (yatak y = 884 → masa y = 862). | 300 ms, yay | `jump:1` sonra koşu |
| `koş` | Kemiğe koşar. İvme 2400, en yüksek hız 820 px/sn. Yön değişirse sprite çevrilir. Kemik hâlâ hareket ediyorsa onun tahmini duracağı yere koşar. | mesafeye göre | Koşu döngüsü 4 kare, 70 ms/kare (yeni `run:0..3`: ön/arka bacak çiftleri karşılıklı, gövde 1 piksel aşağı-yukarı, kulaklar geride `ear:3`); her 2 karede bir 2×2 toz pikseli arkada (0,4 sn'de söner) |
| `fren` | Kemiğe 40 px kala yavaşlar: 160 ms kayma, önde 3 toz pikseli. | 160 ms | arka bacaklar önde (`run:4`) |
| `al` | Başını eğer, kemiği ağzına alır. Kemik fizik cismi olmaktan çıkar, Bobby'nin ağzına bağlanır (yatay, ağzın 4 piksel önünde). | 260 ms | `head:-2`, sonra `carry:1` |
| `getir` | Ekranın ortasına (monitör orta x) koşar; ağızda kemikle hafif tırıs. | en yüksek 560 px/sn | koşu döngüsü 90 ms/kare, `carry:1` |
| `bırak` | Durur, oturur, kemiği önüne bırakır. Kemik 8 px düşer, 1 kez seker, uyur. Bobby oyuncuya (ekrana) bakar, dili çıkar. | 600 ms | `sit`, `tongue:1`, `tail` 6 kez |
| `dön` | Yatağına döner, yatağa zıplar, dönerek yatar (kendi etrafında yarım tur: 2 kez çevrilir). | yerine göre | koşu döngüsü 90 ms/kare, sonra `jump:1` |
| `bekle` | Kemik ekranın ortasında, yeniden fırlatılabilir. | — | — |

- Bobby koşarken `#dogc` gizlenir; koşan Bobby fizik katmanında ayrı bir aktör olarak çizilir (aynı ölçek). Yatakta tekrar `#dogc`'ye geçer.
- Koşan Bobby kediye ve lambaya çarpmaz (onların önünden geçer, z sırası önde); kedi geçen Bobby'yi başıyla izler (§4.10 göz izleme).
- Kemik Bobby'nin ulaşamayacağı yere düşerse (sol duvar köşesi, yatağın altı) Bobby oraya kadar gider, bulamazsa kemik 300 ms'de en yakın masa noktasına "kayar" ve iş sürer. Kemik 30 sn kimse oynamazsa kaba geri döner (birleşik hâlde).
- Oyuncu Bobby koşarken kemiği yeniden fırlatırsa Bobby yeni hedefe döner (yön değişiminde 120 ms kayma).
- Tur sırasında da çalışır; robotlar ve Bobby'nin işlemleri etkilenmez (yalnız görünüş).
- Başarım: "Getir!" (Bobby 10 kez getirir), bronz 5 puan.
- **RM:** fırlatınca kemik doğrudan ortada belirir, Bobby kuyruk sallar.

### 4.8 Katalog düşüşü (kâğıt süzülmesi) ve açılma
| Süre | Ne olur |
|---|---|
| 0–180 ms | Ortada belirir (§3.5): ölçek 0,6 → 1,05 → 1, huzme ve %40 karartma açılır. |
| 180–900 ms | Havada asılı, kanatlar ±28° açık; 3 sn döngülü yüzme (±4 px) başlar. Oyuncu bu sırada tıklarsa doğrudan açılır. |
| 900 ms | Serbest kalır. Kâğıt süzülmesi: düşerken yatay salınım x(t) = A·sin(2π·t/0,7 sn), A = 46 px ve her yarım salınımda sönerek %80'e iner; açı salınımla aynı fazda ±14°. Hava direnci yüksek (0,35), düşme hızı en çok 700 px/sn. |
| masaya değince | Kanatlar 200 ms'de 28° → 8°'ye kapanır (masada yarı açık durur), katalog 1 kez 4 px seker, düştüğü açıyla uyur (±10° içinde). Huzme 400 ms'de söner. |
| masada | 10 sn'de bir: kanatlar 8° → 14° → 8° (300 ms), "beni aç" kıpırtısı. |
| tıklanınca | Kanatlar 300 ms'de düzleşir, katalog masadan 20 px kalkar, sonra bugünkü gibi 500 ms'de sol paneldeki başlığına uçar. |
- Katalog masadayken üstüne başka cisim düşebilir; tıklanınca üstteki cisim katalogla birlikte kaymaz, katalog altından çekilip çıkar (cisim 1 kez seker).
- Mağaza ve Otomasyon kataloğu da aynıdır; tıklanınca bugünkü gibi Mağaza sekmesi ve ilgili sayfa açılır.
- **RM:** masada doğrudan belirir, kanatlar yarı açık; tıklayınca bugünkü açılma.

### 4.9 Mama paketi ve ikram düşüşü
| An | Ne olur |
|---|---|
| doğuş | §3.5 (ortada belirme + asılı durma). |
| düşüş | Serbest düşme; her cisim doğuşta rastgele ±1,2 rad/sn açısal hız alır (dönerek düşer). |
| iniş (hız > 700) | 90 ms basıklık: genişlik ×1,08, yükseklik ×0,92 (piksel çizim ölçeklenmez, yalnız canvas `scale`; tam sanat pikseline yuvarlanır), sonra 120 ms'de ×1. |
| iniş sonrası | 1–3 küçük sekme, sonra oturma açısına hizalanma (§3.2). Taze Su şişesi yan yatarsa yuvarlanır, sürtünmeyle durur. |
| sert iniş (> 1500, yalnız paket) | 3–6 mama tanesi paketin ağzından fırlar (§4.10). |

### 4.10 Ek ayrıntılar (öneri; ONAY 4 ile hepsi açık)
1. **Göz izleme:** kedi ve Bobby, tutulan ya da uçan nesneye bakar. Göz bebeği o yöne 1 piksel kayar (sınır ±1); nesne 400 px'ten uzaksa bakmaz. Nesne durunca 1,5 sn sonra gözler ortaya döner.
2. **Kedi iter:** masada uyuyan bir cisim kedinin patisine 70 px'ten yakınsa ve 25 sn dokunulmazsa kedi patisini uzatır.
   - Pati 6 piksel uzanır (200 ms), cisme 260 px/sn itme verir (kedinin tersi yöne), pati geri çekilir (200 ms).
   - Kedi 600 ms "masum bakış" yapar (gözler yukarı 1 piksel). En fazla dakikada bir kez.
   - Cisim asla sahne dışına itilmez (duvar var).
3. **Masa titreşimi:** orta/sert çarpmada masadaki uyuyan küçük nesneler (kaplar, uyuyan taneler) 1 piksel zıplar (60 ms). Lamba askısı dürtü alır (§4.5). Mesafe 300 px üstünde etki yok.
4. **Mama taneleri:** sert düşen paketten 3–6 tane saçılır. Kedi 1,5 sn sonra en yakın taneye bakar. Tane tıklanınca 120 ms'de küçülüp kaybolur. 20 sn sonra 600 ms'de solar. Para vermez.
5. **Kuyruk:** Bobby'ye 200 px'ten yakın bir yere nesne düşerse Bobby 3 kez kuyruk sallar (çarpma olmasa da).

---

## 5. Diğerleri (kısa)
- **Dükkân:** Bornoz ve Koşu Yeleği kıyafet sırasında fiyatlarına göre yer alır. Kartta küçük not: "Özel: kediye dokun" / "Özel: kemiği fırlat".
- **Ayarlar → Görünüm:** "Masa fiziği" aç/kapa (`S.set.phys`, varsayılan 1). Kapalıyken RM davranışı uygulanır.
- **Kayıt:** yeni alanlar `set.phys`, `ach68` sayaçları (`groom`, `fetch`). Konumlar kaydedilmez. Sürüm 53 kalır.
- **Metinler (TR/EN):** "Bornoz / Bathrobe", "Koşu Yeleği / Running Vest", "Hey!", "Dikkat! / Watch it!", "Küstüm. / Not talking to you.", "Mis gibi. / So fresh.", "Hav! / Woof!", "Getir! / Fetch!", "Temiz kedi / Clean cat", "Masa fiziği / Desk physics", "Özel: kediye dokun / Special: tap the cat", "Özel: kemiği fırlat / Special: throw the bone".
- **Erişilebilirlik:** askı ve kemik `role="button"`, klavyede Enter: askı = tıklama dürtüsü, kemik = rastgele yöne fırlatma (hız 1400).
- **Performans:** fizik ve hayvan döngüsü yalnız bir şey hareket ederken çalışır. 60 sn boyunca hareket yoksa CPU'da ek yük ~0. Telefonda alt adım en çok 2.

## 6. Uygulama sırası (her adım ayrı kayıt, smoke geçmeden kaydetme)
1. Fizik çekirdeği (`phys69`): dünya, cisimler, uyku, tutma/fırlatma, test tohumu. Mama paketi ve ikram ortadan doğar ve düşer; dökme akışı korunur.
2. Engeller + çarpma tepkileri: lamba sallanması, kedi ve Bobby tepkileri (§4.2–4.4).
3. Lamba askısı (§4.5).
4. Katalog: piksel broşür çizimi, %65 boyut, kâğıt süzülmesi, masada bekleme (§2, §4.8).
5. Bornoz + yalanma (§4.6).
6. Koşu Yeleği + kemik birleşmesi + getirme (§4.7).
7. Ek ayrıntılar (§4.10), ayar, başarımlar, EN metinleri.
8. Telefon + TR/EN + RM turu, ekran seti, belge (`docs/tasarim/v69-tasarim.md`, CLAUDE.md, kod haritası).

## 7. Test (smoke eklemeleri)
- Tohum sabit: paket ortada doğar, 2,5 sn içinde masada uyur; alt kenarı masa yüzeyinde ±2 px; açısı kararlı (0° ya da 90° ±3°).
- Paket kabın üstüne bırakılınca dökme başlar (eski test geçmeye devam eder).
- Paket kediye fırlatılınca kedi tepki animasyonuna girer (`anim69.cat.ad` = 'carp'), 1,5 sn bekleme işler.
- Lamba: çarpmada açı en çok 7°, 3 sn'de durur.
- Askı: aynı noktaya iki tıklama farklı yol çizer (ortalama fark > 12 px); 6 sn içinde uyur; 18 px aşağı çekip bırakmak lambayı açar/kapar.
- Katalog: düşer, masada uyur, tıklanınca açılır ve sol panelde kendi başlığı açık olur (v68 testi korunur); boyut ≤ %70.
- Bornoz giyili: kediye tıklama → `groom` animasyonu 2,4 sn ±0,1 sürer, para değişmez.
- Koşu Yeleği: kemik birleşir (9 parça → 1 cisim). Programlı fırlatma → durumlar sırayla `koş → al → getir → bırak → dön`; kemik monitör ortasının ±40 px içinde uyur; Bobby yatağına döner.
- RM ve "Masa fiziği kapalı": nesneler doğrudan yerinde, konsol temiz.
- Bütün yeni akışlarda konsol hatası yok; 1920×1080 ve telefon yatayında ölçü testleri (v68) geçer.

## 8. ONAY soruları (varsayılanla ilerlenir)
1. **Sol listedeki katalog başlıkları** da piksel kâğıt tarzına geçsin mi? Varsayılan: **hayır**, yalnız ekrana düşen kataloglar.
2. **Katalog masaya düşüp beklesin mi**, yoksa bugünkü gibi ortada mı kalsın? Varsayılan: **masaya düşer** (asılı durduğu 0,7 sn içinde tıklanırsa doğrudan açılır).
3. **Özel kıyafet fiyatı:** varsayılan **60 puan** (başarım puanı), en pahalı normal formadan sonra, Altın Forma'dan önce.
4. **Ek ayrıntılar (§4.10):** varsayılan **hepsi açık**.
5. **Kediye çarpınca balon** ("Hey!", "Dikkat!", "Küstüm."): varsayılan **açık**.

## 9. Kabul
- Kedi masada oturuyor (yapıldı), monitör ve masa ölçüsü değişmedi.
- Satın alınan paket/ikram ve düşen katalog ortadan masaya fizik kurallarıyla düşüyor, dönüyor, sekiyor; lambaya, kediye, Bobby'ye çarpıyor ve onlar tepki veriyor.
- Askı her tıklamada farklı sallanıyor.
- Bornozlu kedi tıklanınca yalanıyor; yelekli Bobby kemiği getirip ortaya bırakıp yatağına dönüyor.
- smoke tamamı geçiyor, konsol temiz, TR/EN ve telefon yatayında taşma yok.
