# v84 şartnamesi — oyun sonu düzeltmeleri (2026-12-17)

Kaynak: kullanıcı isteği (5 madde) + v83 finalinin ekran ekran incelenmesi. Bu belge, final animasyonunu (oda → sokak → mahalle → Boğaz → yükseliş → dünya → kapanış → Teşekkürler) düzeltmek için uygulayıcıya (kendime) yazılmıştır.
Değişmez kurallar: kayıt anahtarı/formatı aynı, yeni kayıt alanı yok; para BigInt; yeni metin TR + `I18N.en`; glow/neon/emoji yok; yeni CSS'te `!important` yok; smoke geçmeden kayıt yok.

## 1. Sorunlar

| # | Sorun | Kaynak | Nerede |
|---|---|---|---|
| F1 | "Herkes doydu." yazısının arkasındaki görüntü (lacivert oda + uyuyan kedi) değişmeli | kullanıcı | `drawClose`, `ROOM` |
| F2 | Dünyada mama denizlere de yayılıyor; yalnız kara kaplanmalı | kullanıcı | aşama 5 büyüme (`g5`, `GLM`), `g5burst`, kendiliğinden besleme, `fill(5)`, `dny` |
| F3 | Teşekkürler: elle kaydırınca yazı bir daha kendiliğinden kaymıyor | kullanıcı | `crOpen81` (`C.drag` / `C.hold`) |
| F4 | Dünya daha uzaktan görünsün, uzaktan dönsün | kullanıcı | `GRr` (fn81Start + `FIN83.jobs`) |
| F5 | Mahalle uzaklaşınca Boğaz haritasıyla alakasız kalıyor (bej zemin + çapraz yollar + cepheden evler → Boğaz'da ızgara kiremit bloklar) | kullanıcı + inceleme | `mahalle83`, `strait81` |
| F6 | Yükselişin başında Boğaz şehri dikdörtgen bir leke gibi, çevresi düz yeşil (şehir aniden bitiyor) | inceleme | `MIP` katman 0 |
| F7 | Kapanışta odanın üstüne çizilen "zzz" ve uyuyan kedi yeni görüntüyle uyumsuz | inceleme | `drawClose` |

## 2. İlkeler
1. Her uzaklaşmada **bir önceki sahne bir sonrakinin içinde aynen görünmeli**: sokak ⊂ mahalle (v83'te var), mahalle ⊂ Boğaz (yeni), Boğaz ⊂ yükselişin ilk katmanı (yeni: kentsel yayılma).
2. Renk/doku eşleşmesi piksel ortalamasıyla ölçülür: mahalle ¼ küçültüldüğünde Boğaz'ın aynı bölgesiyle ortalama renk farkı küçük olmalı (§6 ölçüt).
3. Takılma yok: yeni çizimlerin hepsi `FIN83.prep()` işlerinde (oda aşamasında) hazırlanır; final başlangıcı ≤ 250 ms, kare çizimi ≤ 8 ms (headless 1600×900).

## 3. Tasarım

### 3.1 F1 + F7 — kapanış "aile fotoğrafı"
- Oda yerine **sokağımızın gün batımı fotoğrafı**: zemin = sokak sahnesi `S1.c` (bizim ev + sıra evler + kaldırım).
- Üstüne sıcak gün batımı tonu: yukarıdan aşağı `rgba(255,170,90,.22)` → `rgba(255,120,90,.10)`; alt kenarda hafif koyulaşma (fotoğraf köşe gölgesi yok, düz geçiş).
- Sokakta **doymuş hayvanlar oturur** (sprite karesi 2 "oturma"): 3 sıra, ön sıra büyük (×2), arka sıralar ×1; toplam ~70; yönleri karışık; aralarında küçük altın yığınlar; birkaç kalp yavaşça yükselir.
- **Ortada kedi + Bobby** (×3, oturma), bizim evin kapısının önünde. Kedi ve Bobby'nin arasında altın mama kabı.
- Fotoğraf kenarı: 6 px krem (`#F4EBDD`) çerçeve + dışında koyu zemin değil; tam ekran kalır (yazı ortada okunur). "Herkes doydu." yazısının altında okunurluk için yazının arkasına yumuşak koyu şerit (`rgba(11,16,36,.45)`, yükseklik yazı + 2× boşluk) — CSS değil kanvasta.
- Geçiş aynı: küreden geri büyüme → beyaz bulut → fotoğraf (0,6 sn beyazdan açılır). RM: doğrudan fotoğraf.
- `zzz` ve `SLEEP` kalkar. `ROOM` kodu silinmez (başka yerde kullanılmıyorsa bile dokunulmaz), yalnız çizilmez.
- Fotoğraf `FIN83` işinde önceden çizilir (`c.PH`): her kare yalnız `drawImage` + kalpler.

### 3.2 F2 — yalnız kara doyar
- Büyüme: deniz hücresi (`GLM[k]===0`) hiç büyümez, değeri 0 kalır; komşu araması karayı karaya taşır (denizden atlamaz).
  Not: kıtalar arası boşluklar için kendiliğinden besleme (35 sn sonrası) yalnız kara hücresi seçer.
- `g5burst`, imleçle besleme, `fill(5)`, `dny` → yalnız kara hücreleri 1 olur.
- İlerleme `frac5` = doymuş kara hücresi / kara hücresi sayısı (`landN5`). Halka göstergesi ve kendiliğinden bitiş buna göre.
- Kara içi buz (Grönland, Antarktika) karadır, doyar.
- Kabul: aşama 5 boyunca her an `g5` deniz hücrelerinin toplamı 0.

### 3.3 F3 — Teşekkürler kaydırması
Masaüstünde fare/tekerlek ile hata yeniden üretilemedi; dokunmatik cihazda parmak kalkınca `pointerup` kaybolursa `C.drag` dolu kalır ve kendiliğinden kaydırma sonsuza dek durur. Düzeltme:
- `pointerup/pointercancel` pencerede de dinlenir; `lostpointercapture` da bırakma sayılır.
- Fare için `pointermove` sırasında `e.buttons===0` ise bırakma sayılır.
- Güvenlik: sürükleme 1,2 sn hareketsiz kalırsa bırakılmış sayılır (`C.drag.t`).
- Elle kaydırmadan sonra bekleme 1,2–1,5 sn; sonra kaydırma **yumuşakça** (0,6 sn hız rampası) yeniden başlar.
- Kabul (smoke): tekerlek, fare sürükleme ve dokunma sürükleme sonrasında 3 sn içinde `cr81.y` yeniden artar; `pointerup` hiç gelmese bile (yapay `pointerdown` + `pointermove`) 3 sn içinde artar.

### 3.4 F4 — dünya daha uzaktan
- Küre yarıçapı `GRr = min(W·0,22, H·0,30)` (v83: `min(W·0,3, H·0,4)`): 800×450 sanatta 180 → 135 (%75).
- Yükseliş eğrisi bitişi (`HK` son düğüm) ve büyük küre `GB` aynı `GRr`'den türediği için otomatik uyar; yıldız alanı aynı.
- Dönüş hızı aynı açısal hız (uzaktan daha sakin görünür). Halka göstergesi (`ringY`) ve `dny` altın halkası `GRr+7` ile uyar.
- Minik hayvan sayısı 3600 kalır (küre küçüldüğü için yoğunluk artar; 1×2 nokta, üst üste binme kabul).

### 3.5 F5 — mahalle Boğaz'ın ×4 büyütülmüşü
`strait81` şehir dokusu hücre kuralıyla üretilir: hücre (i,j) 2 px; blok 5×4 hücre; yol `i%5==0 && hs81(⌊i/5⌋,99)<.8` / `j%4==0 && hs81(99,⌊j/4⌋)<.75`; park `hs81(⌊i/7⌋,⌊j/6⌋)<.07`; çatı rengi alt bloğa göre (7 renk).
Mahalle **aynı kuralı** ×4 çözünürlükte çizer (Boğaz hücresi = mahallede 8×8 px):
- Eşleme: mahalle pikseli X → Boğaz pikseli `sx = gx81(S3.V, C82.lon) + (X − W/2)/4` (y aynı), hücre `i=⌊sx/2⌋`.
- **Yol hücresi:** asfalt `#8A8274/#7E7768` (Boğaz'la aynı), 1 px açık kaldırım kenarı, kesik orta çizgi yok (sade).
- **Park hücresi:** çim `#3C7A40/#2E6632` + 3–4 px yuvarlak ağaç tepeleri (`#2A5A2E` gölge, `#4E9A52` ışık).
- **Bina:** alt blok (Boğaz'da tek renkli dikdörtgen) = mahallede **ayrık bir ev**, kuşbakışı çatı: taban renk = Boğaz rengi; üst 1 px açık, alt 2 px koyu (sırt gölgesi), ortada sırt çizgisi, küçük baca. Evler arasında 2 px ara (zemin = yol rengi, avlu). Bir alt blokta park hücresi varsa hücre hücre küçük evler (8×8, 1 px ara).
- Su, kıyı çizgisi, köprüler, camiler, Kız Kulesi, büyük Galata Kulesi, ortada sokak bloğu (`S1` ¼) **v83'teki gibi** kalır.
- Çapraz yokuşlar ve merdivenler kalkar (Boğaz'da yok).
- Ev sayısı (`hn`) ≥ 200 korunur (`houses2n` testi).
- **Boğaz'a mahalle gömülür:** `S3.c` hazırlanırken mahalle görüntüsü ¼ ölçekte (yumuşatmalı) kendi yerine çizilir: Boğaz'da da sokak bloğu ve Galata aynı yerde görünür; geçişte sınır kaybolur.
- Ölçüt: mahallenin ¼ küçüğü ile Boğaz'ın aynı bölgesi 16×9 ızgarada ortalama renk farkı ≤ 25 (0–255 kanal başına, kara hücreleri).

### 3.6 F6 — kentsel yayılma
- `MIP[0]` (2,8°) ve `MIP[1]` (11°) katmanında İstanbul çevresine düzensiz kenarlı **şehir lekesi**: merkez Boğaz sahnesinin merkezi, yarıçap Boğaz sahnesi yarı-genişliğinin 1,35 katı, kenar gürültüsü ±%25; dokusu Boğaz çatı paletinden piksel piksel rastgele (park %7 yeşil), yalnız karada.
- `MIP[1]`'de aynı leke küçük (birkaç piksel) görünür; daha uzakta (45°, 180°) yok.
- Böylece küçülen Boğaz sahnesinin yumuşak kenarı şehir dokusuna karışır, düz yeşile değil.

## 4. Test arayüzü (window.fn81 ekleri)
- `landOnly` (aşama 5: deniz hücrelerinde altın toplamı; 0 olmalı), `GRr`, `photo` (kapanış fotoğrafı hazır mı), `mahDiff` (§3.5 ölçütü, ilk çağrıda hesaplanır).
- `cr81.drag` (sürükleme durumu var mı).

## 5. Smoke "3y-h) v84 son düzeltmeler"
1. Aşama 5: `fill` olmadan 6 sn imleçle besle + kendiliğinden; `landOnly===0`; `fill(5)` sonra `landOnly===0` ve `dny`.
2. `GRr` = round(min(W·0,22, H·0,30)).
3. `mahDiff ≤ 25`; `houses2n ≥ 200`.
4. Kapanış: `phase==='close'` iken `photo===true`, kanvas ortasının ortalama rengi oda lacivertinden (#141B48) uzak (sıcak ton: R > B).
5. Teşekkürler: tekerlek / sürükleme / `pointerup`'sız sürükleme sonrası 3 sn içinde `cr81.y` artar.
6. Konsol temiz.
Eski 3y-g testleri geçmeye devam eder.

## 6. Kabul
- §5 testleri + tüm smoke geçer; TR/EN; telefon yatayında taşma yok.
- Ekran görüntüleri `docs/tasarim/v84-ekran/`: mahalle, mahalle→Boğaz geçişi ortası, yükseliş başı, dünya (uzak), kapanış fotoğrafı, Teşekkürler.
- Ölçümler `docs/tasarim/v84-tasarim.md`'ye yazılır.

## 7. Deneme günlüğü
- **Tur 1 (F3):** masaüstünde tekerlek/sürükleme/dokunma (CDP) ile kaydırma sürüyordu; hata yeniden üretilemedi. Kaybolan `pointerup` benzetimi (yalnız `pointerdown`+`pointermove`) eski kodda kaydırmayı kalıcı durdurdu → §3.3 düzeltmesi; aynı benzetimle 3 sn içinde yeniden kayıyor.
- **Tur 2 (F5):** mahalle hücre kuralıyla çizildi; ilk ölçümde ¼ küçük – Boğaz farkı 12,3 (sınır 25), ev 765. Çapraz yokuşlar kalktı. Boğaz'a mahalle gömüldü; 2→3 geçişinde sınır görünmüyor.
- **Tur 3 (F2/F4):** küre 180 → 135; 6 sn imleçle beslemede denizde altın 0, `fill(5)` sonrası 0. İlerleme kara hücresine göre (%98,5'te tam).
- **Tur 4 (F6):** MIP 0–1'de kentsel yayılma; yükselişin başında Boğaz sahnesinin kenarı şehir dokusuna karışıyor (düz yeşil dikdörtgen yok).
- **Tur 5 (F1/F7):** kapanış fotoğrafı: sokak + gün batımı tonu + 3 sıra oturan hayvan + ortada kedi, Bobby ve altın kap; yazı şeridi okunur; zzz kalktı.
- **Tur 6 (v84b, kullanıcı):** mahalle → İstanbul uzaklaşması kalktı; mahalleden doğrudan İstanbul'a 1,2 sn kısa beyaz geçiş (`cutDraw`); sonra İstanbul → Türkiye/Avrupa → dünya yükselişi aynen.
- Ölçüm: başlangıç ~26 ms, dünya kare çizimi ~6 ms, konsol temiz.
