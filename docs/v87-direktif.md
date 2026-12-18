# v87 direktif — mekânlar arası geçişler

> **Not:** Bu direktif yerini `docs/a1-prompt.md` (a1) (son hâl, 2026-12-18) şartnamesine bıraktı.

## Kapsam
Bu turda yalnız iki şey yapılacak:
- mekânlar arası geçişler,
- mama poşeti imlecinin kaldırılması.

Ölçek cetveli, yer etiketleri, yeni sesler, ışık ve sahne süsleri yapılmayacak. Dünya → aile fotoğrafı geçişi aynı kalır.

Final ~7 sn uzar (kabul edildi).

## 1. Hedef
Beyaz kesme kalkar. Yerine harita küçülüyormuş gibi kesintisiz bir uzaklaşma gelir:
- mahalle → İstanbul,
- İstanbul → Avrupa ve Türkiye,
- Avrupa ve Türkiye → dünya.

Üç geçiş de zorunludur.

## 2. Mahalle yapısı geçişe göre kurulur
Sokak sahnesi ile üstten görünüşler **tek bir ev listesinden** (`EV87`) üretilir. Listede her ev için şunlar bulunur: sıra, genişlik, cephe rengi ve kapı. Bizim ev mor kapılıdır.

- **Sokak cephesi** (`street81`) bu listeden çizilir. Görünüş korunur.
- **Çatı görünümü** (`roof87`, yeni) aynı listeden üstten çizilir:
  - Evler cephedeki sırayla ve genişlik oranıyla yan yana dizilir.
  - Çatı rengi cephe renginin %15 koyusudur; bizim evin çatısı mor.
  - Evlerin önünde sokak, karşı sırada evlerin arka bahçeleri, ağaç ve simit arabası yukarıdan görünür.
- **Yakın mahalle** (×16, yeni): Bizim sokak bu haritada, İstanbul ızgarasında evimizin gerçek koordinatına (`C82`) yerleşir. Çevresindeki sokaklar aynı hücre kuralıyla doldurulur.
- **Mahalle** (×4, `mahalle83`) ve **İstanbul** haritasında bizim sokağın hücreleri, yakın mahalledeki ortalama çatı rengini taşır. Böylece küçülen resim, oturduğu yerdeki renkle tutar.

## 3. Katman merdiveni
Bütün katmanlar aynı izdüşümü kullanır (`gx81/gy81`, `LS81`). İki ardışık katman arasındaki oran en fazla 5×'tir:

> çatı görünümü → yakın mahalle (×16) → mahalle (×4) → İstanbul → Marmara (İstanbul'un 8× uzağı, `eu85` kuralı) → Avrupa ve Türkiye → küre

Yeni katmanlar ve küçükleri finalden önce `FIN83.prep()` içinde hazırlanır. Hazır değilse ilgili geçiş beyaz kesmeyle yapılır.

## 4. Geçişin akışı
1. "…doydu!" levhası (1 sn) aynen kalır.
2. Levha kapanınca üst çubuk gizlenir. Girdi, Atla ve dökme kapanır. Durum `fn81.st==='zoom'`.
3. **Yalnız sokaktan çıkarken katlanma** (0,7 sn): Cephe, kaldırım çizgisinden aşağı sıkışır ve %20 kararır. Çatı görünümü cephenin üst kenarından açılır. Uzaklaşma çatı görünümünden başlar.
4. **Uzaklaşma:**
   - Süreler 2,8 sn (sokak → İstanbul), 2,4 sn (İstanbul → Avrupa) ve 2,0 sn (Avrupa → dünya).
   - Ölçek logaritmik iner; yumuşak başlar, yumuşak biter (smootherstep).
   - Merkez evimizden başlar. Son %40'ta yeni sahnenin merkezine kayar; kayma derece cinsinden hesaplanır.
5. **Erime:** Her karede en çok iki katman çizilir: ekranı dolduran büyük harita ve onun içinde küçülen önceki katman. Küçülen katmanın opaklığı ekran genişliğinin %100'ündeyken 1'dir. %25'e indiğinde 0 olur (`smoothstep`).
6. **Varış:** Yeni sahnenin canlı öğeleri (hayvan noktaları, vapurlar) 0,3 sn'de belirir. Üst çubuk geri gelir. Halkalar ve süre sayacı bu andan başlar.

## 5. İçerik kuralları
- **Altın mama kalır.**
  - Doyurulan alan, küçülen resimde görünür.
  - Avrupa açıldığında İstanbul'un kutusu en az %70 altın başlar.
  - Küre açıldığında Avrupa kutusundaki kara, Avrupa'nın doluluk oranında altın başlar.
- **Hareketli öğeler donar.** Hayvanlar, vapurlar ve parçacıklar levhanın son karesindeki hâliyle küçülen resmin parçası olur.
- **Görüntüye girmeyenler:** Üst çubuk, levha ve halkalar küçülen görüntüye girmez.

## 6. Küre
- Küre başlangıçta 41° eğik ve İstanbul'a dönük durur.
- Avrupa resmi, merkezi (21°D 45,5°K) kürenin üstündeki gerçek izdüşümüne gelecek şekilde küçülür.
- Erimenin son %30'unda resim, dört köşesinin küre üstündeki izdüşümüne gerilir.
- Resim yaklaşık 90 sanat pikseline inince erime biter.
- Ardından 0,8 sn içinde:
  - uzay belirir,
  - küre %115'ten %100'e oturur,
  - kendiliğinden dönüş sıfırdan açılır.

## 7. Görüntü kalitesi
- Küçültmede ½, ¼, ⅛ küçükleri kullanılır (MIP). Tam ölçekte piksel keskindir.
- Titreme olmamalıdır: ardışık karelerde ortalama renk farkı < 12.
- Ekran köşeleri hiçbir karede boş ya da siyah kalmaz.
- Kare süresi masada ≤ 16 ms, 844×390'da ≤ 33 ms. `getImageData` kullanılmaz.

## 8. Mama poşeti imleci kalkar
- İstanbul, Avrupa ve dünyada imlecin üstündeki poşet/kepçe (`SCP`, `drawScoop`) kaldırılır. `fn81.scoop.vis` hep `false` olur.
- Dökme aynen sürer.
- Dokunmatikte mama yine parmağın yaklaşık 40 px üstüne dökülür (`TOFF` korunur), yoksa parmağın altında kaybolur.

## 9. Hareket azaltılmış kip
Katlanma ve uzaklaşma yoktur; yerine 1,6 sn krem kesme yapılır. Altın kuralı aynen geçerlidir.

## 10. Ölçüm
- **Renk uyumu:** Küçülen katman, büyük katmandaki kendi kutusuna küçültülür. 16×9 örnekte ortalama RGB farkı ≤ 25 olmalıdır. Her katman çifti için ölçülür (`fn81.layerDiff`).
- **Katlanma:** Cephe ile çatı aynı ev renk sırasını taşır. Ev başına ton farkı ≤ 30 olmalıdır.
- **Monotonluk:** Uzaklaşma boyunca ölçek hep azalır.
- **Test arayüzü:** `fn81.st`, `fn81.trnKind` (`'zoom'`/`'cut'`), `fn81.ppd`, `fn81.layerDiff`.

## 11. Smoke ve teslim
- Eski 3y-i'deki kesme ve kepçe kontrolleri güncellenir.
- Yeni 3y-j kontrolleri: üç geçiş `zoom`, renk uyumu, katlanma renk sırası, titreme, köşeler, kare süresi, altın başlangıcı, küre oturması, poşet görünmez, RM kesme, konsol temiz.
- Tam smoke geçmeden kayıt yapılmaz.
- Ekran görüntüleri: her geçişin %10 / %50 / %90 anı, katlanmanın ortası, telefon.
- Belgeler: `docs/tasarim/v87-tasarim.md`, CLAUDE.md satırı, karar günlüğü, `BUILD` v87.

## 12. Uygulama sırası
1. İstanbul → Avrupa (katman altyapısı ve MIP).
2. Avrupa → küre.
3. `EV87`, çatı görünümü, yakın mahalle ve renk taşıma.
4. Katlanma ve sokak → İstanbul.
5. Altın kuralı ve poşet.
6. RM, telefon, smoke.

Her adımdan sonra ekran görüntüsüne bakılır; tutmayan ölçüt dürüstçe raporlanır.
