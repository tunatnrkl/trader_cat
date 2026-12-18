# v87 şartnamesi — final grafikleri ve mekânlar arası geçişler (ayrıntılı)

## 0. Kapsam ve korunanlar
Bu şartname yalnız final animasyonunu (`fn81Start`) kapsar. v86 akışı aynen kalır:

- 1/4 mahalle (sokak, iç aşama 1),
- 2/4 İstanbul (iç aşama 3),
- 3/4 Avrupa ve Türkiye (iç aşama 4),
- 4/4 dünya (iç aşama 5),
- ardından aile fotoğrafı (`photo84`) ve Teşekkürler.

Değişmeyenler:
- Aşama bitiş koşulları (`F86`).
- "…doydu!" levhası (`done86`, 1 sn).
- Kepçe, halkalar, ipucu, Atla kilidi.
- Kayıt (sürüm 53, yeni alan yok) ve dökme miktarları.

Yasaklar aynen geçerli: glow, neon, bulanık parlama, emoji ve soluk renk yok. Mahalleden İstanbul'a sürekli yakınlaşma/uzaklaşma (eski harita kamerası) da yok; kullanıcı bunu "kötü görüntü" diye reddetti. Bu yüzden v87'nin bütün geçişleri **kesme** temellidir. Süreklilik hissi kameradan değil, ortak bir öğeden gelir: fotoğraf, konum işareti, cetvel, ışık.

Süre bütçesi:
- Geçiş masada 1,2 sn, RM'de 1,6 sn (v86 ile aynı).
- Kapanış 11 sn olarak kalır.
- Yeni her öğe bu bütçenin içine sığar; toplam final süresi en fazla 4 sn uzayabilir.

## 1. Albüm geçişi (`album87`)

### 1.1 Zaman çizelgesi (1,2 sn)

| Zaman | Ne olur |
|---|---|
| 0–0,25 sn | Donma ve çerçeve |
| 0,25–0,70 sn | Köşeye uçuş |
| 0,70–1,20 sn | Yeni sahnenin açılışı |

**Donma ve çerçeve (0–0,25 sn).**
- `done86` bittiği an `SNAP` alınır (bugün beyaz kesme için zaten alınıyor). Sahne durur: parçacıklar, hayvanlar ve küre dönüşü donar.
- Görüntü 0,25 sn'de %100'den %92'ye küçülür.
- Çevresinde 12 px (sanat pikseli 6) krem #FFF3D6 kenar belirir; alt kenar 28 px olur (anlık fotoğraf görünümü).
- Alt kenara Caveat yazısıyla mekân adı yazılır: "Mahalle", "İstanbul", "Avrupa ve Türkiye", "Dünya" (`Caveat79` zaten gömülü).
- Fotoğrafın arkasında sahne #0F1745 laciverte kararır (opaklık 0→0,85).

**Köşeye uçuş (0,25–0,70 sn).**
- Fotoğraf sol alt köşedeki albüm yuvasına gider.
- Yol düz değil, hafif yay çizer (orta noktada 30 px yukarı).
- Ölçek %92 → %18, dönme 0 → yuvanın açısı. Yumuşatma `1-(1-t)^3`.
- Gölge 4 px aşağı/sağa, sert kenarlı, #0A1030, opaklık 0,5. Bulanık gölge kullanılmaz.

**Açılış (0,70–1,20 sn).**
- Yeni sahne lacivert perdenin arkasından belirir (opaklık 0,85→0).
- Halkalar (`ring86`) ve etiket bu aşamanın sonunda başlar, yani v86'daki yerleri 0,7 sn kayar.

### 1.2 Albüm yığını
Yuva ekranın sol altında, kenardan 24 px içeride; telefonda 12 px. Biriken fotoğraflar:

| Sıra | Kayma | Açı |
|---|---|---|
| 1 | 0, 0 | −4° |
| 2 | +6, −5 px | +2° |
| 3 | +12, −10 px | −1° |

En yeni en üsttedir. Yığın HUD'un altında çizilir ama sahnenin üstündedir. Kepçe ve imleç yığının üstünden geçebilir. Yığın oyuncuyu engellemez; tıklama geçirir ve dökme yine çalışır. Yığının kapladığı alanda yardım mama dökmez (görünmeyen yere dökmek boşa).

### 1.3 Uygulama notları
- Fotoğraflar ayrı bir küçük kanvasta tutulur: `ALB87[n]`, en fazla 4 adet, her biri en uzun kenar 256 px. Büyük `SNAP` her karede küçültülmez.
- Uçuş sırasında `SNAP` bir kez çizilir. Her karede yalnız `drawImage` ile dönüşüm yapılır; piksel işlemi yok.
- `imageSmoothingEnabled=false` kalır, piksel sanatı korunur.
- Test arayüzü:
  - `fn81.album` (sayı),
  - `fn81.trnKind` (`'album'`),
  - `fn81.albumRect` (en üst fotoğrafın ekran dikdörtgeni).

### 1.4 RM
Uçuş ve dönme yok:
- 0–0,4 sn: fotoğraf yerinde belirir (opaklık).
- 0,4–0,8 sn: durur.
- 0,8 sn: köşeye atlar.
- 0,8–1,6 sn: yeni sahne opaklıkla gelir.

Krem renk ve lacivert perde aynıdır.

### 1.5 Dünya → aile fotoğrafı
- Dünya da fotoğraf olur ve albüme düşer (4. fotoğraf).
- Aile fotoğrafı bu kez lacivertten değil, **albüm yığınının arkasından büyüyerek** açılır: 0,5 sn'de %18 → %100, köşeden merkeze.
- Bu geçişte beyaz kesme tamamen kalkar.

## 2. Konum eşlemesi (match cut)

### 2.1 İlke
Göz geçişin son karesinde neye bakıyorsa, yeni sahnenin ilk karesinde aynı yerde benzer bir şey görmelidir. Bizim için o şey **ev**.

| Geçiş | Önceki sahnedeki nokta | Yeni sahnedeki nokta |
|---|---|---|
| Sokak → İstanbul | mor kapılı evin ekran merkezi | "Evimiz" işareti (`HX3/HY3`) |
| İstanbul → Avrupa | `HX3/HY3` | Avrupa'daki İstanbul işareti |
| Avrupa → dünya | İstanbul işaretinin ekran noktası | küre üstündeki Türkiye |

### 2.2 Kamera kaydırma
- Yeni sahne ilk karede, işaret eski ekran noktasına gelecek şekilde **kaydırılmış** çizilir. Ölçek değişmez, yalnız öteleme olur.
- 0,6 sn içinde `1-(1-t)^3` ile öteleme sıfıra iner ve sahne normal yerine oturur.
- Kaydırma yüzünden açılan kenar boşluğu sahnenin kendi kenar rengiyle doldurulur: deniz laciverti #1B3A6B, uzay #0A0E24. Kenar asla siyah ya da boş kalmaz.
- Öteleme en fazla ekran genişliğinin %35'i olur. Daha büyük fark kırpılır, böylece harita çok kaymaz.

### 2.3 Dünya
- Küre döndürülerek eşlenir: başlangıç `rot` değeri Türkiye'yi önceki ekran noktasının boylamına getirir.
- Küre merkezi sabit kalır; yalnız dönme 0,6 sn'de normal dönüşe karışır.
- `spinV` sıfırdan başlar.

### 2.4 Ölçüt
- İlk karede yeni işaret ile eski nokta arasındaki uzaklık ≤ 4 px (`fn81.matchErr`).
- 0,6 sn sonra öteleme 0.

## 3. Ölçek cetveli (`ruler87`)

### 3.1 Görünüm
- Sağ alt köşede, Atla düğmesinin üstünde 8 px boşlukla durur.
- 2 px'lik yatay çizgi (#F2E6CC), iki ucunda 6 px dikey çentik.
- Üstünde Inter 600, 13 px, tabular rakamla mesafe yazar.
- Zemin yarı saydam lacivert kutu (#0F1745, opaklık 0,7, yarıçap 6). Gölge ve parlama yok.

### 3.2 Değerler

| Aşama | Değer | Çizgi uzunluğu |
|---|---|---|
| Sokak | 50 m | 120 px |
| İstanbul | 20 km | 96 px |
| Avrupa | 2.000 km | 72 px |
| Dünya | 12.700 km ("Dünyanın çapı") | 48 px |

- Her geçişte, albüm uçuşu boyunca (0,25–0,70 sn) sayı eski değerden yenisine sayar. Sayma logaritmiktir, böylece büyük sayılar hızla akar. Çizgi aynı sürede kısalır.
- EN: "50 m", "20 km", "2,000 km", "12,700 km · Earth's diameter". Binlik ayracı dile göre değişir.
- RM'de sayma yok; değer açılış anında değişir.

### 3.3 Telefon
844×390'da cetvel 11 px yazı ve %75 uzunlukla çizilir; Atla ile çakışmaz (smoke denetler).

## 4. Gün ışığının sürekliliği (`sky87`)

### 4.1 Saat zinciri
Final, ikindiden gün batımına giden tek bir öğleden sonra gibi hissettirmelidir.

- **Sokak (ikindi):** Değişmez. Gölgeler kısa.
- **İstanbul (altın saat):**
  - Haritanın üstüne çarpma kipinde #FFE2B0, %8 renk katmanı.
  - Kuzeybatıdan gelen 5 bulut gölgesi: sert kenarlı, 4 piksellik merdiven kenarlı leke, %10 koyu. Saniyede 6 px güneydoğuya kayar; ekrandan çıkan karşı kenardan girer.
- **Avrupa (alacakaranlık):**
  - Doğudan batıya yumuşak olmayan, 8 basamaklı bir kararma: doğu yarısı en çok %12 koyu, batı aydınlık.
  - Basamak sınırları dikey ve 2 sanat pikseli genişliğinde, kademeli.
- **Dünya (gece/gündüz):**
  - Küre üstünde güneş yönü sabittir (soldan); karanlık yarı %35 koyu.
  - Sınır 3 basamaklı tırtıklı bir çizgidir.
  - Gece yarısında **doymuş** kara hücrelerinin her 7'sinden biri tek piksel #FFC54D şehir ışığı olur. Işık sabittir; yanıp sönmez ve parlama yapmaz.

### 4.2 Kapanış
Aile fotoğrafı zaten gün batımıdır; ışık zinciri orada kapanır. Kapanışa ek renk katmanı uygulanmaz.

### 4.3 Performans
- Renk katmanları sahne ön belleğine bir kez işlenir (`FIN83.prep` içinde).
- Her karede yalnız bulut gölgeleri ve şehir ışıkları çizilir.
- Şehir ışıkları `g5`'teki doymuş hücre listesinden 10 Hz'de güncellenir.

## 5. Sahne ayrıntıları

### 5.1 İstanbul
- **Vapur izi:** Her vapur arkasında 3 piksellik açık mavi (#8CC4E8) V izi bırakır. İz 2 sn'de opaklıkla söner; en fazla 40 iz parçası.
- **Yanan çatılar:** Bir kare %60'tan fazla dolunca çatılarından rastgele 1–3'ü 1 piksellik altın ışık alır. Yanma sırayla olur, 0,1 sn arayla.
- **Köprüler:** Gece değil, altın saat olduğu için köprü kabloları 1 piksel daha açık tonla çizilir.

### 5.2 Avrupa ve Türkiye
- **Nehirler:** Tuna, Ren, Po, Dinyeper, Kızılırmak ve Sakarya, tek piksellik açık mavi (#7FB8E0) çizgilerle çizilir. Veri: Natural Earth nehir verisinden elle sadeleştirilmiş en fazla 300 nokta, gömülü.
- **Nehir boyunca akış:** Mama bir nehir hücresine değince akış yönünde 40 px boyunca, 0,8 sn içinde yayılır. Böylece oyuncu "nehirden dağıttım" hissini yaşar.
- Ülke sınırı çizilmez, yalnız kıyı. Türkiye'nin açık yeşil tonu aynen kalır.

### 5.3 Dünya
- **Atmosfer halkası:** Küre kenarında 2 sanat piksellik düz, koyu mavi (#2D5BA8) halka. Bulanıklık ve degrade yok.
- **Ay:** 6×6 piksel, gri tonlu, krem kenarlı. Kürenin önünden geçerken kürenin üstüne çizilir, arkasından geçerken çizilmez. Bir tur 40 sn sürer. RM'de durur.
- **Kutuplar:** Doluluk %50'yi geçince kutup buzları krem #F2E6CC tonuna döner. Buzlar mama almaz, yalnız renk değişir.

## 6. Ses (`sfx87`)
Ses, ölçeğin büyüdüğünü kulağa söylemelidir. Mevcut `sxTone/sxNoise` yardımcılarıyla:

- **Deklanşör:** Donma anında 30 ms bant geçiren gürültü (2,4 kHz).
- **Ton:** Hemen ardından üçgen dalga, 0,25 sn, aşamaya göre 520 / 440 / 392 / 330 Hz. Mekân büyüdükçe ses alçalır.
- **Kâğıt:** Fotoğraf albüme düşünce 60 ms alçak geçiren gürültü (900 Hz).
- **Cetvel:** Sayma sırasında 3 kez çok kısa tık (12 ms).
- **Ses düzeyi:** Hepsi `S.set.mvol` ile çarpılır. Ses kapalıysa hiçbiri çalmaz. Müzik (`mus81`) geçiş boyunca %50'ye iner ve 0,6 sn'de geri döner.
- v86'nın `sfx86('cut')` sesi kalkar; `sfx86('arp')` (levha) kalır.

## 7. Kapanış

### 7.1 İğneli fotoğraflar
Aile fotoğrafı açıldıktan 0,4 sn sonra albümdeki 4 fotoğraf sırayla, 0,2 sn arayla aile fotoğrafının çevresine iğnelenir:

| Fotoğraf | Konum | Açı |
|---|---|---|
| Mahalle | sol üst | −6° |
| İstanbul | sağ üst | 4° |
| Avrupa | sol alt | 3° |
| Dünya | sağ alt | −5° |

- Her biri boyunun %14'ü kadardır ve fotoğrafın kenarına %30 taşar.
- Her fotoğraf hedefinin 8 px üstünden düşer ve iki küçük sallanmayla oturur (yay sönümü, 0,4 sn).
- Üstte 4×4 piksellik kırmızı (#FF5A6A) iğne başı vardır.

### 7.2 Metinler
- "Herkes doydu." 3,2 sn'de, "Teşekkürler." 6,2 sn'de gelir (aynen).
- İğneli fotoğraflar metnin altında kalır; metin okunurluğu ≥ 4,5:1 olmalıdır.
- 9–11 sn karartmada iğneli fotoğraflar da kararır.

### 7.3 RM
Düşme yok; fotoğraflar 0,2 sn arayla yerinde belirir.

## 8. Ölçüm ve kabul
- **Kare süresi:** Geçiş boyunca ≤ 16 ms (1600×900), ≤ 33 ms (844×390). `fn81.longest` geçiş sırasında ölçülür.
- **Renk sıçraması:** Ardışık karelerde 16×9 ortalama renk farkı < 40 (sert kesme ~150).
- **Albüm:** Her geçişte tam bir kez artar (1, 2, 3, 4). Atla ile hızlı geçilse bile fotoğraf eksik kalmaz.
- **Konum eşlemesi:** `matchErr` ≤ 4 px; 0,6 sn sonra öteleme 0. Kenarda siyah piksel yok (köşe örnekleri dolu).
- **Cetvel:** Dört değer doğru sırayla görülür; TR/EN çevrili; telefonda Atla ile çakışmaz.
- **Işık:** İstanbul ortalama tonu sokaktan daha sıcak (R−B farkı büyür); dünyada gece yarısı gündüzden en az %25 koyu; doymuş gece hücrelerinde şehir ışığı var.
- **Kapanış:** 4 iğneli fotoğraf; metin kontrastı ≥ 4,5:1.
- **Ses:** Düzey 0'da hiçbir ses düğümü oluşmaz (`muzik81.js`'e eklenecek denetim).
- **Genel:** Konsol temiz, eski kayıt açılır, RM'de hareket yok ama akış aynı.
- **Smoke "3y-j":** Yukarıdaki maddelerden en az 10 kontrol. Eski 3y-i kontrolleri, beyaz kesme yerine albüm geçişine göre güncellenir.
- **Ekran görüntüleri** (`docs/tasarim/v87-ekran/`):
  - her geçişin 0,1 / 0,4 / 0,9 sn'si,
  - albüm yığını,
  - cetvel,
  - İstanbul altın saati,
  - Avrupa alacakaranlığı,
  - dünyanın gece yarısı,
  - kapanışta iğneli fotoğraflar,
  - telefon ve EN.

## 9. Uygulama sırası
Her adımdan sonra headless kontrol yapılır ve ekran görüntüsüne bakılır.

1. Albüm geçişi ve albüm yığını (`album87`, `ALB87`, RM dalı). Beyaz kesme yalnız yedek olarak kalır (`trnKind`).
2. Konum eşlemesi (öteleme, kenar dolgusu, küre dönme eşlemesi).
3. Ölçek cetveli (DOM öğesi, sayma, çeviri, telefon).
4. Gün ışığı zinciri (ön bellek katmanları, bulut gölgeleri, gece-gündüz, şehir ışıkları).
5. Sahne ayrıntıları (vapur izi, çatılar, nehirler ve akış, atmosfer halkası, ay, kutuplar).
6. Ses (`sfx87`, müzik kısma, `muzik81.js` denetimi).
7. Kapanış iğneli fotoğrafları.
8. Smoke 3y-j, ekran görüntüleri, `docs/tasarim/v87-tasarim.md`, CLAUDE.md satırı, karar günlüğü, `BUILD` öneki v87.

Sıkışan ya da süre bütçesini aşan adım ertelenir; ertelenen adım raporda açıkça yazılır. Yarım bırakılmış görsel öğe yayımlanmaz.

## 10. Tuzaklar
- Albüm fotoğrafı sahnenin donmuş hâlidir; HUD, kepçe, halkalar ve levha fotoğrafa girmez (SNAP bunlar çizilmeden alınır).
- Atla basılırsa albüm geçişi yine tam oynar; kısaltılmaz, çünkü fotoğraf sayısı kapanışta kullanılır.
- `LB` zaten harita katmanıdır; yeni DOM öğeleri benzersiz adlar almalı (`RUL87`, `ALB87`).
- HUD sayacı `span`'dır (`HS`); cetvel ya da albüm için `span` eklenirse `querySelector('span')` bozulur.
- Global `.end` sınıfı kullanılmaz.
- Yeni CSS'te `!important` olmaz.
- `SNAP` geçiş başında bir kez alınır; her karede `getImageData` yasaktır (telefon bütçesi).
- Nehir verisi gömülü olmalıdır; dış istek yok (çevrimdışı PWA).
