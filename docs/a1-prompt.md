# v87 şartnamesi — final: mekânlar arası kesintisiz uzaklaşma

> Bu dosya v87'nin son hâlidir. `docs/v87-direktif.md` ve bu dosyanın önceki sürümlerinin yerini alır.

**Tek ek değişiklik:** İstanbul, Avrupa ve Türkiye ve dünya haritalarında imlecin üstünde çıkan mama poşeti (kepçe, `SCP`/`drawScoop`) görüntüsü tamamen kaldırılır; mama imlecin altına dökülmeye aynen devam eder.

Bu şartnamenin geri kalanı yalnızca mekânlar arası geçiş animasyonu içindir. Kapsam dışında kalanlar:
- kapanış (dünya → aile fotoğrafı, beyaz kesme aynen kalır),
- oyun kuralları, dökme miktarları ve bitiş koşulları,
- HUD,
- kayıt (yeni kayıt alanı yok).

---

## 1. Hedef: "tek dünya, tek kamera"
Oyuncu dört ayrı resim görmemeli. Tek bir dünyanın içinden kamerayla geriye doğru yükseldiğini hissetmeli. Mekânlar artık ayrı sahneler değil, aynı dünyanın farklı ayrıntı seviyeleridir. Geçiş sırasında hiçbir anda şunlar olmaz:

- **Durma:** Katlanma ile uzaklaşma arasında boşluk yok. Hız eğrisi kesintisizdir.
- **Sıçrama:** Bir katmandan ötekine geçerken renk, konum ya da ölçek atlamaz.
- **Titreme:** Küçülen piksel sanatı kıpır kıpır desen yapmaz.
- **Boşluk:** Ekranın hiçbir köşesi siyah ya da boş kalmaz.
- **Kopukluk:** Az önce doyurulan yer, yukarıdan bakınca da altın görünür.

Kullanıcı daha önce sokaktan uzaklaşmayı "alakasız" bulup reddetti. Bu şartnamenin bütün ayrıntısı o hissi önlemek içindir.

## 2. Ölçülen gerçekler
Ölçüm: 2026-12-18, headless, 1600×900, `FIN83` katmanları.

| Çift | İzdüşüm | Oran | Renk farkı (16×9) | Yorum |
|---|---|---|---|---|
| mahalle (`S2`, ×4) → İstanbul (`S3`) | aynı | 4,0 | 12 | uyumlu |
| İstanbul (`S3`) → Avrupa (`EU`) | aynı | 76,7 | 35–37 | uyumsuz |

**Mahalle → İstanbul:** v84'te yazılan hücre kuralı işini yapıyor.

**İstanbul → Avrupa:** İstanbul, Avrupa haritasında yalnız 10,5×5,9 sanat pikseline düşüyor. Avrupa'da kara yeşil desen, İstanbul ise kentsel bej-turuncu. Bu fark aynen bırakılırsa küçülen İstanbul yeşil bir lekenin içinde kahverengi bir pul gibi kalır. Bu da reddedilen görüntünün aynısıdır.

**Küre:** `TLT=41°` eğik ve dönüşü −29°. Yani küre başlangıçta İstanbul'u önden gösterir. Avrupa'dan küreye oran yaklaşık 8,6.

**Sonuç:** Uzaklaşmanın düzgün görünmesi için (a) ara katmanlar, (b) Avrupa'ya kentsel yayılma lekesi, (c) sokak için üstten görünüş gerekir.

## 3. Katman merdiveni
Kural: ardışık iki katman arasındaki oran **en çok 4,5×** olur. Sebebi şu: büyük katman, küçük katmanın arkasında en fazla "oran ÷ 2" kadar büyütülmüş görünür. 4,5 ile bu en çok 2,25× eder. Piksel sanatı 2×'te bloklu görünmez; 19×'te görünür.

| # | Katman | Ölçek (m / sanat pikseli) | Durum |
|---|---|---|---|
| L0 | Sokak cephesi | yan görünüş | var (`street81`) |
| L1 | Sokak, üstten (`roof87`) | ~1,5 | yeni |
| L2 | Yakın mahalle ×16 (`mah87`) | ~6 | yeni, `mahalle83` kuralı |
| L3 | Mahalle ×4 (`S2`) | ~24 | var |
| L4 | İstanbul (`S3`) | ~98 | var |
| L5 | Marmara yakın (`mar87a`) | ~415 | yeni, `eu85` kuralı |
| L6 | Marmara uzak (`mar87b`) | ~1.760 | yeni, `eu85` kuralı |
| L7 | Avrupa ve Türkiye (`EU`) | ~7.500 | var |
| L8 | Avrasya düz (`eas87`) | ~22.000 | yeni, `eu85` kuralı, 160° boylam |
| L9 | Küre | ~64.000 (merkez) | var |

Oranlar:
- L1→L2: 4
- L2→L3: 4
- L3→L4: 4
- L4→L5: 4,25
- L5→L6: 4,25
- L6→L7: 4,25
- L7→L8: 2,9
- L8→L9: ≈3, eğrilikle

### Kod notları
- `eu85(W,H)` bugün sabit görünümle çizer: `V={cx:21, cy:45.5, ppd:W/54}`. **`eu85(W,H,V)` olarak genişletilir;** V verilmezse bugünkü değerler kullanılır, eski çağrılar bozulmaz. L5, L6 ve L8 aynı işlevle, farklı V ile üretilir; renkler, desen ve kıyı aynı kaynaktan gelir.
- `mahalle83` da aynı şekilde ölçek parametresi alır. ×16 sürüm (`mah87`) yalnız evimizin çevresini çizer.
- Bütün yeni katmanlar 800×450 sanat pikselidir.

### Kentsel yayılma (İstanbul ↔ Avrupa uyumunun anahtarı)
- L5, L6, L7 ve L8'de İstanbul'un kentsel alanı ayrıca boyanır.
- Kaynak, `S3`'ün kara hücrelerinin kutu süzgeciyle küçültülmüş renk ortalamasıdır: her hedef pikselde, o pikselin kapladığı `S3` kara alanının ortalama rengi.
- Kentsel kenar, yeşil desene 2 piksellik basamaklı karışımla geçer.
- Sonuç: Avrupa'da İstanbul, yeşilin ortasında doğru büyüklükte bej bir leke olur. Küçülen İstanbul resmi tam bu lekeye oturur.
- Leke her ölçekte vardır. Avrupa oynanırken de görünür; bu bir değişiklik değil, doğruluktur.

### Bizim mahallenin rengi yukarı taşınır
L2'de bizim sokağın ve çevresinin ortalama rengi, L3 ve L4'te o koordinattaki hücrelere yazılır. Bu yalnız evimizin çevresindeki 3×3 hücre için yapılır; renk farkı ölçütünü korur.

### Hazırlık
- Yeni katmanlar ve ½, ¼, ⅛ küçükleri (MIP) `FIN83.prep()` kuyruğuna parçalı iş olarak eklenir.
- Ek süre ≤ 400 ms, ek bellek ≤ 48 MB.
- Final başladığında bir geçişin katmanları hazır değilse o geçiş v86 beyaz kesmesiyle yapılır (`trnKind='cut'`). Oyun asla beklemez.

## 4. Mahalle yapısı: tek ev listesi
Sokak → İstanbul geçişinin "alakasız" görünmemesi için sokak, yukarıdan bakılabilecek gerçek bir yer olmalıdır.

### `EV87`
Tek ev listesidir. Her kayıtta şunlar bulunur: sıra, genişlik (sanat pikseli), cephe rengi, kapı rengi, çatı tipi (düz/kırma) ve bakkal işareti. Bizim ev mor kapılı, krem cepheli.

`street81` evleri bu listeden okur. Bugünkü görünüş bire bir korunur; liste, bugünkü evlerden çıkarılır.

### `roof87` (L1, üstten)
- Kuzey yukarıdadır. Bizim sokak yatay ve ekranın ortasındadır.
- Üst sıra: cephedeki evler aynı sırayla ve aynı genişlik oranıyla dizilir. Çatı rengi, cephe renginin HSL'de L −%15 hâlidir; bizim ev mor (#7C4FD6).
  - Kırma çatı: ortada 1 piksellik açık mahya çizgisi.
  - Düz çatı: kenarda 1 piksellik parapet.
- Orta: sokak. Taş deseni cepheden alınan gri tonla çizilir. Kaldırımlar iki yanda.
- Alt sıra: karşı evlerin çatıları, aynı kuralla ama başka renk sırasıyla (`EV87` aynalanmış ve kaydırılmış).
- Ağaç: tepeden yuvarlak yeşil taç, 2 ton. Simit arabası: kırmızı dikdörtgen + beyaz çizgi.
- Hayvanlar: üstten 3×2 piksel, cephedeki konumlarıyla aynı yatay konumda.
- Altın: sokaktaki mama taneleri ve bizim evin dolu altını aynen görünür.

### `mah87` (L2, ×16)
- Bizim sokak, `mahalle83`'ün yol ızgarasında (`rdC/rdR`) evimize (`C82`) en yakın **yatay yol** üstüne yerleşir.
- Kamera merkezi o yolun ortasıdır. `HX3/HY3` bu konuma göre bir kez hesaplanır, böylece İstanbul'daki "Evimiz" işareti de aynı yeri gösterir.
- Diğer yollar ve bloklar `mahalle83` kuralıyla ×16 çizilir. Her blok 4×4 küçük çatıya bölünür ve çatılar `col3` renklerinden türetilir.

## 5. Katlanma (yalnız sokaktan çıkarken): kamera başını eğer
Basit bir sayfa çevirme değil, inandırıcı bir kamera eğilmesidir.

- **Süre:** 0,9 sn. Eğim açısı θ 0° → 90°, `smootherstep`.
- **Cephe** 24 yatay şeride bölünür (`drawImage` ile dilim dilim). Her şerit:
  - yükseklik `h·cos θ`,
  - perspektif katsayısı `1/(1 + 0,35·sin θ·(1 − y/H))`, böylece üst şeritler daha çabuk kısalır,
  - kaldırım çizgisi sabit.
- **Çatı görünümü** cephenin üst kenarından aşağı açılır: yükseklik `H·sin θ`, aynı şerit yöntemiyle ters perspektif.
- **Işık:** cephe kısalırken %18'e kadar kararır, çatı %18 karanlıktan aydınlığa gelir. Dönen bir yüzeyin ışığı böyle değişir.
- **Hız sürekliliği:** Katlanmanın son 0,3 sn'sinde ölçek 1 → 0,92'ye iner ve uzaklaşma tam bu hızla devralır. Katlanma ile uzaklaşma arasında durma olmaz; ölçek eğrisinin türevi süreklidir.
- **Hayvanlar** cephede donar ve şeritlerle birlikte kısalır. Çatı görünümünde 3×2 noktalar olarak aynı yerlerdedir.

## 6. Kamera
### 6.1 Ölçek eğrisi
- Kamera ölçeği `ppd` ile tanımlanır. Geçiş boyunca `log(ppd)`, başlangıçtan hedefe **C² sürekli** bir eğriyle iner: smootherstep (`6t⁵−15t⁴+10t³`).
- Logaritmik ilerleme şunu sağlar: her an, ekran aynı oranda büyüklük değiştirir. "Powers of Ten" hissi budur.
- Hız sınırı: `|d log(ppd)/dt|` ≤ 2,4 /sn. Daha hızlısı göz için çorbaya döner.
- Süreler:

| Geçiş | Katlanma | Uzaklaşma |
|---|---|---|
| Sokak → İstanbul | 0,9 sn | 2,6 sn |
| İstanbul → Avrupa | — | 3,0 sn (oran 76,7, en uzun) |
| Avrupa → dünya | — | 2,2 sn + küre oturması 0,8 sn |

### 6.2 Merkez yolu (yakınlaşma-kaydırma birlikte)
- Merkez evden yeni sahnenin merkezine gider; İstanbul → Avrupa geçişinde 29°D 41°K'den 21°D 45,5°K'ye.
- Ekran pikselinde doğrusal kayma kullanılmaz. Büyük ölçekte o kayma ekranı süpürür ve baş döndürür.
- **van Wijk–Nuij "en düzgün yakınlaşma-kaydırma yolu"** kullanılır (ρ = 1,4). Merkez ve ölçek birlikte, ekranda algılanan hız sabit kalacak biçimde ilerler. Eğri çoğunlukla önce uzaklaşır, sonra kayar; ev ekranda sürekli izlenebilir.
- Yalnız İstanbul → Avrupa ve Avrupa → dünya'da gerekir. Sokak → İstanbul'da merkez evdedir ve kaymaz.

### 6.3 Piksel kararlılığı
- Her karede yalnız iki katman çizilir: ekranı kaplayan büyük katman ve içinde küçülen önceki katman.
- Ekran ölçeği < 1 olan katman, ölçeği [0,5; 1] aralığına düşüren MIP'ten `imageSmoothingQuality='high'` ile çizilir.
- Ölçeği ≥ 1 olan (büyütülmüş) katman yumuşatmasız çizilir, piksel keskin kalır. Konumu tam ekran pikseline yuvarlanır; bu yarım piksel titremesini önler.
- MIP seviyesi değişirken 4 kare boyunca iki seviye karıştırılır; seviye atlaması görünmez.

## 7. Erime
- Küçülen katmanın ekrandaki genişliği `s` (ekran genişliğine oran) olsun. Opaklık:
  - `s ≥ 0,6` → 1,
  - `s ≤ 0,22` → 0,
  - arada `smoothstep`.
- Erime, büyük katman en fazla ~2× büyütülmüşken biter.
- Kenar: küçülen katmanın kenarı keskin bir dikdörtgen olarak görünmemeli. Kenardaki 6 sanat pikselinde opaklık içe doğru 0 → 1 artar. Bu bir maske gradyanıdır, bulanıklık değildir.
- Ölçüt: küçülen katman ile büyük katmanın aynı kutusu arasında ortalama renk farkı ≤ 18 (16×9 örnek). Yeni katmanların hepsi bu ölçütle denetlenir; ölçülen 12 (mahalle → İstanbul) iyi örnektir.

## 8. Altın ve canlılık sürekliliği
### Altın
Doyurulan alan, kamera yükselirken de altındır.
- `roof87` ve `mah87`: bizim evin ve sokağın altını (`homeFill`, tanecikler) çizilir.
- Küçülen İstanbul, o anki altın katmanıyla (`g3`) birlikte çizilir.
- Varışta ön doldurma:
  - İstanbul açıldığında evimizin çevresinde r = 6 hücre altın başlar.
  - Avrupa açıldığında İstanbul kentsel lekesi, `frac3` oranında altın başlar (en az %70).
  - Küre açıldığında Avrupa kutusundaki kara, `frac4` oranında altın başlar.
- Ara katmanlar (L5, L6, L8) ilgili kutularda altını taşır. Altın, kentsel leke ile aynı kutu süzgeciyle küçülür.

### Canlılık
- Uzaklaşma, levhanın son karesinin görüntüsüyle (`SNAP` değil, katman + altın; üst çubuk, levha ve halka olmadan) başlar. Hayvanlar ve vapurlar o karede donar. Uzaktan bakınca donukluk fark edilmez, çünkü küçülürler.
- Yeni sahnenin canlı öğeleri (noktalar, vapurlar) varıştan 0,15 sn önce başlar ve 0,4 sn'de belirir. Kamera dururken sahne zaten yaşıyor olur.

## 9. Avrupa → küre
- **Avrasya düz katmanı** (L8, `eas87`): `eu85` kuralıyla geniş görünüm, merkez 29°D 41°K, 160° boylam.
- Avrasya, küreye geçerken düzden küreye bükülür:
  - Görüntü 16×9 ızgaraya bölünür.
  - Her ızgara noktası, ortografik küre izdüşümüne (TLT 41°, dönüş −29°) t oranında yaklaştırılır.
  - Her hücre iki üçgen olarak `setTransform` ile çizilir.
  - t, uzaklaşmanın son %45'inde 0 → 1 olur.
  - Kenar hücreleri, kürenin arkasına düşerse çizilmez.
- Böylece düz harita gözün önünde top olur. Bu, geçişin en etkileyici anıdır.
- **Uzay:** bükülme sırasında #0A0E24 zemin belirir. Yıldız katmanı (`STARS`) son 0,6 sn'de gelir.
- **Küre oturması** (0,8 sn): yarıçap `GRr`'nin %112'sinden %100'üne iner, aşmasız. Kendiliğinden dönüş sıfırdan açılır. Küre çizimi gerçek küreye (`FC.GB`) 0,3 sn karışımla devredilir; bükülmüş Avrasya ile gerçek küre aynı izdüşümde olduğu için fark görünmez.

## 10. Ses
Tek ses yeter: uzaklaşma boyunca yumuşak bir yükselme nefesi.
- Bant geçiren gürültü, merkez frekansı ölçek eğrisine bağlı 350 → 1.500 Hz.
- Ses düzeyi 0 → 0,045 → 0.
- Katlanmada ayrıca 60 ms kâğıt sesi.
- Müzik geçiş boyunca %60'a iner.
- Hepsi `S.set.mvol` ile çarpılır. v86'nın `sfx86('cut')` sesi zoom geçişlerinde çalmaz.

## 11. Girdi, Atla, hareket azaltılmış kip
- **Girdi:** Levha bitince girdi, dökme, üst çubuk ve Atla kapanır (`fn81.st==='zoom'`). Varışta geri gelir. Süre sayacı (`el`) ve halkalar varışta başlar.
- **Atla:** Levha sırasında basılmışsa geçiş yine oynar ama süreler ×0,6 olur. Geçiş sırasında Atla görünmez.
- **Hareket azaltılmış kip:** Katlanma, uzaklaşma ve bükülme yoktur. Yerine 1,6 sn krem kesme (v86) yapılır. Ön doldurulmuş altın aynen geçerlidir.

## 12. Performans
- Kare süresi: geçiş boyunca masada ≤ 16 ms, 844×390'da ≤ 33 ms. `fn81.longest` ile ölçülür.
- Bükülme 288 üçgen kullanır. Telefonda ızgara 12×7'ye iner.
- Her karede `getImageData` yasak. Ölçümler yalnız test arayüzünde yapılır.
- Geçiş sırasında oyun mantığı (`step`) yalnız kamera ve öğe sönümünü yürütür. 10 Hz büyüme durur.

## 13. Test arayüzü
`window.fn81`'e eklenecekler:

| Alan | Anlamı |
|---|---|
| `st` | `'zoom'` geçişte |
| `trnKind` | `'zoom'` / `'cut'` |
| `ppd` | o anki kamera ölçeği |
| `layers` | o karede çizilen katman adları |
| `layerDiff(a,b)` | iki katman arasındaki renk farkı |
| `fold` | katlanma açısı, 0–90 |
| `warp` | küre bükülmesi t değeri |
| `zoomT` | geçişin 0–1 ilerlemesi |

## 14. Kabul ölçütleri (smoke "3y-j")
1. Üç mekân geçişinin hepsi `trnKind==='zoom'` (masa). RM'de `cut`, 1,6 sn.
2. Ölçek her karede azalır (monoton). Hız sınırı ≤ 2,4 /sn. Katlanmadan uzaklaşmaya hız sürekli: iki komşu karenin log-hız farkı ≤ 0,25.
3. Bütün ardışık katman çiftlerinde `layerDiff` ≤ 18.
4. Katlanma: cephe ve çatıda 8 evin renk sırası aynı. Her ev için çatı tonu cephe tonundan ≤ 30 farklı ve doğru yönde koyu.
5. Titreme: ardışık karelerde 16×9 ortalama renk farkı < 10. Tek sıçrama da kabul edilmez.
6. Her karede ekranın dört köşesi opak.
7. Avrupa'da İstanbul kentsel lekesi var. İstanbul'un ortalama rengiyle farkı ≤ 18.
8. Altın: varışta İstanbul'da evimizin çevresi, Avrupa'da İstanbul lekesi (≥ %70), kürede Avrupa karası altın başlıyor.
9. Küre bükülmesi sonunda bükülmüş Avrasya ile gerçek küre farkı ≤ 18.
10. Kare süresi bütçede (masa ve 844×390).
11. Mama poşeti hiçbir haritada çizilmiyor: `fn81.scoop.vis===false` ve imleç altında poşet renkleri yok.
12. Hazırlık yetişmediğinde geçiş `cut` ile yapılıyor, hata yok.
13. Konsol temiz, eski kayıt açılıyor.

Eski 3y-i'deki "kesme sayısı", "kepçe görünür" ve beyaz kesme kontrolleri yeni davranışa göre güncellenir.

## 15. Görsel denetim: film şeridi
Ölçütler yetmez; insan gözü karar verir.

- Her geçiş için 24 karelik bir **film şeridi** üretilir (`docs/tasarim/v87-ekran/serit-<geçiş>.png`): 6×4 ızgara, eşit aralıklı kareler.
- Ayrıca her geçişin %10, %50 ve %90 anı tam boy kaydedilir.
- Telefon ve EN görüntüleri alınır.
- Şeritte kahverengi pul, siyah köşe, renk sıçraması ya da durma görülürse ölçüt geçse bile o geçiş düzeltilir.
- Düzelmiyorsa beyaz kesmede bırakılır ve kullanıcıya dürüstçe söylenir.

## 16. Uygulama sırası
1. `eu85(W,H,V)` parametresi, L5, L6, kentsel yayılma lekesi. İstanbul → Avrupa ve `layerDiff` ölçümü. Bu en büyük uyumsuzluktu (35 → hedef ≤ 18).
2. Kamera altyapısı (ölçek eğrisi, van Wijk–Nuij yolu, MIP, iki katman çizimi, erime maskesi); İstanbul → Avrupa uçtan uca.
3. L8 ve küre bükülmesi; Avrupa → dünya.
4. `EV87`, `roof87`, `mah87` ve renk taşıma.
5. Katlanma ve sokak → İstanbul.
6. Altın ön doldurma ve canlılık sönümü.
7. Mama poşeti kaldırma.
8. Ses, RM, Atla, telefon.
9. Smoke 3y-j, film şeritleri, belgeler: `docs/tasarim/v87-tasarim.md`, CLAUDE.md satırı, karar günlüğü, `BUILD` v87.

Her adımdan sonra film şeridine bakılır. Bir adım başarısızsa sonraki adıma geçmeden önce o geçiş yedek kesmeye bağlanır.

## 17. Tuzaklar
- `eu85`'e parametre eklerken eski çağrı (`FIN83` EU işi) bozulmamalı. V verilmezse bugünkü değerler kullanılır.
- `LB`/`LMk` (v82 harita kamerası) ve `zoomDraw` ölü koddur. Okunabilir ama yeni adlar `ZC87`, `ZL87` olmalı. `Z82` değerleri eski akış içindir.
- İzdüşümde `LS81=1,32` enlem katsayısı her kutu hesabında kullanılır. Unutulursa İstanbul dikeyde kayar; `layerDiff` bunu yakalar.
- Kentsel leke, Avrupa oyununda dökme maskesini (`LI4`, kara hücreleri) değiştirmez; yalnız renktir.
- Bükülmede `setTransform` sonrası `setTransform(1,0,0,1,0,0)` ile sıfırlanır; HUD çizimi kaymaz.
- HUD sayacı `span`'dır. Yeni DOM öğelerinde `span` kullanılmaz. Global `.end` yok, yeni CSS'te `!important` yok.
- `imageSmoothingEnabled` her çizimden sonra eski değerine döner. Yoksa sahnenin piksel sanatı bulanıklaşır.

---

## Ek (kullanıcı, 2026-12-18) — a1'in sonuna eklenen minik promptlar

### E1. Jenerik kaydırması
- **Sorun:** Jenerik yukarı kayarken fareyle kaydırılınca kayma duruyor.
- **İstenen:** Fareyle (tekerlek veya sürükleme) ve dokunarak yapılan her kaydırmadan sonra jenerik en geç 1,5 sn içinde kendiliğinden kaymaya devam eder.
- Bırakma olayı hiç gelmese de (pencere dışı, sekme değişimi, sürükleme yarıda kalırsa) kayma takılmaz. Tuşa basılı tutulmadığı her an otomatik kayma yeniden başlar.
- Jenerik sona ulaşınca durur. Geri kaydırılırsa yine devam eder.

### E2. Kedinin balkon konuşması
"Herkes doydu." fotoğrafından sonra kamera bizim evin balkonuna yakınlaşır.
- **Sahne:** Kedi balkonda, yanında Bobby. Aşağıda doyan hayvanlardan bir kalabalık kediye bakar, kalpler uçuşur.
- **Konuşma:** Kedi kısa, komik, diktatörvari bir konuşma yapar. Konuşma balonla, daktilo efektiyle, satır satır ilerler.
- **Gönderme:** Konuşma bugünün siyasetine, özellikle Türkiye gündemine **incecik** göndermeler içerir (ekonomi, enflasyon, balkon konuşması geleneği gibi). Hiçbir gerçek kişi adı, parti adı ya da hakaret yoktur; mizah kedinin kendisiyle ilgilidir.
- **Etkileşim:** Tıklamak satırı tamamlar ya da sonrakine geçer. Atla konuşmayı atlar.
- **Hareket azaltılmış kipte:** daktilo ve zıplama yoktur.
- **Çeviri:** TR ve EN metin vardır.

### E3. Son ekran
Konuşma bitince her şey kaybolur, ekranda yalnız el yazısıyla (Caveat) "Teşekkürler." kalır.
1. Ardından ekran kararır.
2. Sonra iki seçenek belirir: **Odaya dön** ve **Ana ekrana dön**.
3. Jeneriği izlemek için küçük bir bağlantı da bulunur.

Sayfa yenilenirse, odaya dönülmemişse bu son ekran açılır.

### E4. Mama poşeti
İstanbul, Avrupa ve Türkiye ve dünya haritalarında imleç üstündeki mama poşeti kalkar (a1'in en başındaki cümle).

**Uygulama sırası:** önce E1–E4 (küçük, bağımsız), sonra a1 §16 sırası.
