# v87 şartnamesi — mekânlar arası "harita küçülmesi" geçişi

> **Not (2026-12-18):** Kullanıcı bu tur yalnız mekânlar arası geçişleri istedi. Uygulanacak kapsam `docs/v87-direktif.md`. Bu dosyadaki cetvel, etiketler, ses, altın sürekliliği ve ev işareti bölümleri sonraya ertelendi.

Kullanıcı isteği: mekânlar arası geçişler, harita küçülüyormuş gibi bir animasyon olsun. Beyaz kesme ve önceki taslaktaki albüm fikri iptal edildi.

## 0. Neden daha önce kötü göründü, bu kez neden düzgün olacak
v82–v83'te sokaktan mahalleye uzaklaşma vardı. Kullanıcı bunu "çok alakasız kalıyor" diye reddetti, v84b/v85'te beyaz kesmeye geçildi. Üç sebep vardı:

1. **Bakış açısı uyuşmuyordu.** Sokak yandan çizilmiş bir cephe; harita yukarıdan bakış. Cephe küçülünce haritanın içinde alakasız bir şerit gibi duruyordu.
2. **Katmanlar aynı kuralla çizilmemişti.** Küçülen resmin pikselleri, altındaki haritanın aynı yerindeki piksellerle tutmuyordu.
3. **Piksel sanatı küçülürken titriyordu.** Yumuşatma kapalı küçültme kare kare kıpırdayan desenler yapıyordu.

v87 üçünü de çözer:
- Sokaktan önce kamera **yukarı katlanır**: cepheden çatılara.
- Bütün katmanlar **aynı coğrafi izdüşüm** (`gx81/gy81`, `LS81`) ve aynı hücre kuralıyla çizilir. Mahalle için bu kural v84'te zaten yazıldı (`mahalle83`, ortalama renk farkı ≤ 25).
- Küçültme **MIP zinciriyle** yapılır.

Kod gerçeği (doğrulandı):
- İstanbul haritası `strait81`: merkez 29,03°D 41,095°K, `ppd = H/(0,3·LS81)`.
- Avrupa haritası `eu85`: merkez 21°D 45,5°K, `ppd = W/54`.
- Bu ikisi aynı izdüşümde; İstanbul'un Avrupa üstündeki kutusu kesin hesaplanabilir. Oran yaklaşık 77×.
- Küre `TLT=41°` eğik ve başlangıç dönüşü −29°. Yani küre zaten İstanbul'u önden gösterir; Avrupa→küre için yaklaşık 8,6× uzaklaşma yeter.

## 1. Akış

| Geçiş | Akış | Süre |
|---|---|---|
| 1/4 Mahalle → 2/4 İstanbul | levha 1 sn → katlanma 0,7 sn → uzaklaşma 2,8 sn | 4,5 sn |
| 2/4 İstanbul → 3/4 Avrupa | levha 1 sn → uzaklaşma 2,4 sn | 3,4 sn |
| 3/4 Avrupa → 4/4 Dünya | levha 1 sn → uzaklaşma 2,0 sn → küre oturması 0,8 sn | 3,8 sn |
| Dünya → aile fotoğrafı | v86'daki beyaz kesme (mekân değil, kapanış) | — |

Final toplamda yaklaşık 7 sn uzar; kabul edilir.

## 2. Katman merdiveni (`ZL87`)
Her katman aynı coğrafi merkezi bilir. Bir sonraki katmanda tam olarak hangi dikdörtgene düştüğü hesaplanır.

| # | Katman | Ölçek (yaklaşık m / sanat pikseli) | Kaynak |
|---|---|---|---|
| L0 | Sokak cephesi | — (yan görünüş) | `street81` + aşamanın son kare görüntüsü |
| L1 | Sokak, yukarıdan (`roof87`, YENİ) | 1,5 | yeni çizim, cephe renkleriyle |
| L2 | Yakın mahalle (YENİ, ×16) | 6 | `mahalle83` kuralı, ×16 |
| L3 | Mahalle (×4) | 24 | `mahalle83` (var, aşama 2 artık oynanmıyor) |
| L4 | İstanbul | 98 | `strait81` + oyunun altın katmanı |
| L5 | Avrupa ve Türkiye | ~7.500 | `eu85` + altın katmanı |
| L6 | Dünya | ~64.000 (merkezde) | küre (`FC.GB`) |

Kural: Ardışık iki katman arasında oran en fazla 5×. L1→L2 4×, L2→L3 4×, L3→L4 ≈ 4×. L4→L5 77× olduğu için araya bir yardımcı katman konur: L4b, İstanbul'un 8× uzağı. Bu katman `eu85`'in kuralıyla yüksek çözünürlükte, yalnız Marmara çevresi için çizilir. L5→L6 8,6×.

Bütün yeni katmanlar `FIN83.prep()` içinde, finalden önce hazırlanır. Hazır değilse v86 beyaz kesmesi yedek olarak çalışır (`trnKind='cut'`).

## 3. Katlanma: cepheden çatıya (L0 → L1)
Mahalle yandan görünür; uzaklaşmadan önce kamera yukarı çıkıp aşağı bakmalıdır.

- 0–0,7 sn, yumuşatma `smootherstep`.
- Cephe görüntüsü kaldırım çizgisinden (alt kenar sabit) dikeyde sıkışır: `scaleY` 1 → 0. Sıkıştıkça %20 kararır; böylece kendi içine doğru dönüyormuş gibi görünür.
- Aynı anda `roof87` cephenin üst kenarından aşağı doğru açılır: `scaleY` 0 → 1, %20 karanlıktan aydınlığa.
- Bu düzlemsel bir sayfa çevirme taklididir. Perspektif çizimine gerek yok.

**Görüntü sürekliliği:** `roof87`'de evler cephedeki sırayla, aynı genişlik oranıyla ve **aynı renklerle** dizilir. Çatı, cephe renginin %15 koyusu; mor kapılı bizim ev #8B5CF6 çatı. Sokak, ağaç, simit arabası ve kaldırımdaki altın tanecikleri yukarıdan görünür. Göz, katlanmadan sonra aynı renk sırasını yukarıdan görür.

**Hayvanlar:** Katlanmada cephedeki hayvanlar donar ve cephe ile birlikte sıkışır. `roof87`'de hayvanlar 2×2 piksel renkli noktalar olarak aynı yatay konumlardadır.

## 4. Uzaklaşma kamerası

### 4.1 Kamera durumu
- Kamera tek bir coğrafi nokta (`cLon, cLat`) ve bir ölçek (`ppd`) ile tanımlanır.
- Uzaklaşma boyunca `log(ppd)` başlangıçtan hedefe `smootherstep` ile iner: yavaş başlar, ortada hızlanır, yavaş oturur. Logaritmik ilerleme "Powers of Ten" hissini verir; her saniye aynı oranda küçülür.
- Kamera merkezi bizim evden (`C82`) başlar. Uzaklaşmanın son %40'ında yeni sahnenin kendi merkezine doğru kayar. Bu kayma doğrusal enterpolasyon değildir: merkezi ekran pikseli olarak değil derece olarak taşırız, böylece kayma ölçekle birlikte küçülür.

### 4.2 Çizim
Her karede en fazla iki katman çizilir:
- Ekranı dolduran en büyük katman,
- onun içinde, ölçeği 1'in üstüne çıkmamış bir küçük katman.

Küçük katmanın görünürlüğü ekrandaki boyutuna bağlıdır:
- Ekran genişliğinin %100'ündeyken opaklık 1.
- Oran katsayısının tersine (örn. %25) yaklaştıkça 0'a iner (`smoothstep`).

Yani küçülen resim, büyük katmandaki kendi yerine **erir**. İkisi aynı kuralla çizildiği için erime fark edilmez.

Katmanın büyük kalan kenarları hiç boş kalmaz: büyük katman zaten ekranı doldurur.

### 4.3 MIP zinciri
- Her katmanın ½, ¼ ve ⅛ küçükleri hazırlıkta kutu süzgeciyle üretilir.
- Çizimde ekran ölçeği [0,5; 1] aralığına düşecek MIP seçilir ve `imageSmoothingQuality='high'` ile çizilir. Ölçek tam 1 iken yumuşatma kapalıdır (piksel sanatı keskin kalır).
- Ölçüt: ardışık karelerde 16×9 ortalama renk farkı < 12 (titreme yok).

### 4.4 Altın sürekliliği
Doyurduğun yer, küçülünce de altın kalmalıdır.

- L4 (İstanbul) çizilirken oyunun gerçek altın katmanı (`g3`, kareler) üstüne işlenir.
- Avrupa açıldığında, İstanbul kutusunun içindeki `g4e` hücreleri İstanbul'un doluluğuna (`frac3`) göre önceden doldurulur. En az %70; İstanbul bittiği için genelde tam altın.
- Aynı şekilde küre açıldığında Avrupa kutusundaki kara hücreleri (`g5`) `frac4` oranında dolu başlar.
- Oyuncu yeni haritada, az önce doyurduğu yeri küçük ama altın bir leke olarak görür.

## 5. Avrupa → küre (L5 → L6)
- Düz haritadan küreye geçişte eğrilik sorunu, küçük ölçekte görünmez. Avrupa kutusu küre üstünde yaklaşık 90 sanat pikseline indiğinde erime biter.
- Kutunun küre üstündeki yeri ekran merkezi değil, 21°D 45,5°K'nin ortografik izdüşümüdür (TLT 41°, dönüş −29° ile hesaplanır).
- Erimenin son %30'unda Avrupa resmi, kutunun dört köşesinin küre üstündeki izdüşümüne göre gerilerek çizilir (dört nokta dönüşümü, `setTransform` ile iki üçgen). Kenarlar küreye oturur.
- Küre oturması (0,8 sn): küre etrafındaki uzay 0'dan 1'e gelir. Küre yarıçapı `GRr`'nin %115'inden %100'üne iner. Kendiliğinden dönüş (0,22 rad/sn) bu sırada 0'dan başlayarak açılır.

## 6. Ev işareti ve etiketler
- **"Evimiz" işareti** (v86'daki mor işaret) uzaklaşma boyunca **sabit ekran boyutunda** (8×8 piksel) evin coğrafi noktasına çivilidir. Göz tüm yolculukta bu işareti izler.
- İşaret, katman değiştiğinde 1 pikselden fazla zıplamamalıdır. Ölçüt `fn81.regErr` ≤ 2 px.
- **Mekân etiketleri** sırasıyla belirir, uzaklaşmanın %60'ında 0,3 sn'de görünür olur:
  - "Mahalle" (L3),
  - "İstanbul" (L4),
  - "Türkiye" ve "Avrupa" (L5, iki etiket),
  - "Dünya" (L6).

  Stil: Inter 600, 14 px, krem #F2E6CC yazı, 1 px lacivert kontur. Gölge yok. Bir sonraki etiket gelince öncekiler 0,3 sn'de söner.
- **Ölçek cetveli** (sağ alt, Atla'nın üstü): uzaklaşma boyunca **sürekli** güncellenir. Değer kameranın `ppd`'sinden hesaplanır, yuvarlak sayılara (1, 2, 5 × 10ⁿ) yapışır, çizgi uzunluğu buna göre değişir. "50 m" ile "5.000 km" arasında akar. EN çevirisi var.

## 7. Ses
- Uzaklaşma boyunca yumuşak bir yükselen nefes sesi: bant geçiren gürültü, merkez frekansı 400 Hz → 1.600 Hz, ses düzeyi 0 → 0,05 → 0. Süre uzaklaşmayla aynı.
- Her katman eşiği geçildiğinde çok hafif bir tık (12 ms, üçgen dalga 880 Hz).
- Katlanmada kâğıt hışırtısı (60 ms).
- Müzik (`mus81`) uzaklaşma boyunca %60'a iner.
- Hepsi `S.set.mvol` ile çarpılır.

## 8. Girdi ve oyun durumu
- Uzaklaşma ve katlanma boyunca girdi kapalıdır: dökme yok, kepçe gizli, Atla kilitli, HUD gizli. Durum `fn81.st==='zoom'`.
- Önceki aşamanın canlı öğeleri (hayvanlar, vapurlar, parçacıklar) donmuş görüntünün parçasıdır.
- Yeni aşamanın canlı öğeleri (noktalar, vapurlar) varışta 0,3 sn'de belirir.
- Halkalar ve etiket varıştan sonra başlar; `el` sayacı varışta sıfırlanır.
- Atla, levha sırasında basılmışsa uzaklaşma **yine oynar** ama 0,6× süreyle.

## 9. Hareket azaltılmış kip (RM)
Uzaklaşma ve katlanma yoktur. Yerine 1,6 sn krem kesme (v86) gelir. Ev işareti ve cetvel yeni sahnede doğrudan doğru değerdedir. Altın sürekliliği RM'de de uygulanır.

## 10. Telefon ve performans
- 844×390'da katmanlar aynı sanat çözünürlüğündedir (800×450). Yalnız ekrana ölçeklenir.
- Kare bütçesi: masada ≤ 16 ms, telefonda ≤ 33 ms (`fn81.longest` uzaklaşma boyunca ölçülür).
- Her karede en fazla iki `drawImage`, artı ev işareti, etiket ve cetvel.
- `getImageData` yasak.
- Hazırlık süresi en fazla +300 ms; L1, L2, L4b ve MIP'ler parçalı iş olarak `FIN83` kuyruğuna eklenir.
- Bellek: yeni katmanlar ve MIP'ler toplam ≤ 40 MB.

## 11. Kabul ölçütleri (smoke "3y-j")
1. Her geçişte `trnKind==='zoom'`; `ppd` monoton azalır.
2. Katlanma sırasında cephe ve çatı aynı renk sırasını taşır (8 ev için ortalama renk farkı ≤ 30).
3. Ardışık katmanlar uyumlu: küçük katman, büyük katmanın aynı kutusuyla ortalama renk farkı ≤ 25 (`fn81.layerDiff`, her çift için).
4. Titreme yok: ardışık karelerde renk farkı < 12.
5. Ekran köşeleri hiç boş değil (her karede dört köşe opak).
6. Ev işareti kayması `regErr` ≤ 2 px.
7. Altın sürekliliği: Avrupa açıldığında İstanbul kutusunda `g4e` doluluğu ≥ %70; küre açıldığında Avrupa kutusunda kara doluluğu > 0.
8. Küre varışta Avrupa'yı önden gösterir: 21°D 45,5°K görünür yarıda.
9. Cetvel uzaklaşma boyunca en az 6 farklı değer gösterir; TR/EN.
10. Kare süresi bütçede (masa ve 844×390).
11. RM'de `trnKind==='cut'`, süre 1,6 sn, hareket yok.
12. Hazırlık bitmeden final başlarsa beyaz kesme çalışır, hata yok.
13. Konsol temiz.

Eski 3y-i kontrollerinden geçişe bağlı olanlar ("kesme", `cuts`) yeni geçişe göre güncellenir.

## 12. Ekran görüntüleri
`docs/tasarim/v87-ekran/`:
- katlanmanın 0,35 sn'si,
- her uzaklaşmanın %10 / %50 / %90 anı,
- varış kareleri,
- küre oturması,
- telefon,
- EN.

## 13. Uygulama sırası
1. Kamera ve katman altyapısı (`ZL87`, coğrafi kutular, `regErr`), mevcut L3–L5 ile İstanbul→Avrupa uzaklaşması. En kolay ve en çok kazandıran adım.
2. MIP zinciri ve titreme ölçümü.
3. L4b yardımcı katmanı; 77× uzaklaşmanın düzgünlüğü.
4. Avrupa→küre (izdüşüm kutusu, dört nokta gerilme, küre oturması).
5. `roof87` + L2 + katlanma; sokak→İstanbul.
6. Altın sürekliliği.
7. Ev işareti, etiketler, cetvel.
8. Ses, RM, telefon.
9. Smoke 3y-j, ekranlar, belgeler (`docs/tasarim/v87-tasarim.md`, CLAUDE.md, karar günlüğü), `BUILD` v87.

Her adımdan sonra ekran görüntüsüne bakılır. Bir adımda katman uyumu ≤ 25'i tutturamıyorsak o geçiş beyaz kesmede kalır ve raporda açıkça yazılır. Kötü görünen bir uzaklaşma yayımlanmaz; kullanıcı bunu bir kez reddetti.

## 14. Tuzaklar
- `LB` ve `LMk` (v82 harita kamerası katmanları) zaten var. Yeniden kullanılabilir ama adları çakışmamalı. Yeni adlar `ZL87`, `ZC87`.
- `zoomDraw` (v82) ölü kod; kopyalamadan önce oku, mahalle ölçekleri `Z82=[16,16,4,1]` eski akışa göre.
- HUD sayacı `span`'dır; yeni öğelerde `span` kullanılmaz.
- Global `.end` sınıfı ve yeni CSS'te `!important` yok.
- `SNAP` (v86) uzaklaşmanın ilk katmanı olarak kullanılabilir. Ama HUD, kepçe ve levha bu görüntüye girmemeli (levha kapandıktan sonra alınır).
- İzdüşümde enlem katsayısı `LS81=1,32` unutulursa İstanbul kutusu Avrupa üstünde dikeyde kayar. `regErr` bunu yakalar.
