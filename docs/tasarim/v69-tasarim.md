# v69 tasarım belgesi (2026-12-04)

Şartname: `docs/v69-prompt.md`. ONAY varsayılanları:
- **1:** Sol listedeki katalog başlıkları değişmedi.
- **2:** Katalog masaya düşer ve orada bekler.
- **3:** Özel kıyafetler 60 başarım puanı.
- **4:** §4.10 ek ayrıntıların hepsi açık.
- **5:** Kedi balonları açık.

Değişmeyenler:
- Monitör 1048×778 ve masa ölçüsü değişmedi (v68 ölçü testi geçiyor).
- Kayıt sürümü 53 ve anahtar aynı kaldı.
- Fizik yalnız görseldir; para ve denge değişmedi.

Ekran görüntüleri: `docs/tasarim/v69-ekran/` (1920×1080 ve iPhone 13 yatay).

## Fizik dünyası (`phys69`, "v69 BAŞLA … v69 SON")
- **Koordinatlar ve adım:**
  - Koordinatlar sahne px.
  - Zemin masa yüzeyidir (lamba altı, ~862). Sol sütunun altı 22 px aşağıda bir basamaktır.
  - Duvarlar sahnenin iki kenarıdır.
  - Adım sabit 1/120 sn, karede en çok 4 alt adım. Telefonda da 4 (2 alt adım düşük kare hızında ağır çekime yol açıyordu).
- **Cisimler:**
  - Yapı: dikdörtgen gövde birkaç daireden oluşur (`rc69`, `mk69`).
  - Hareket: yerçekimi, sekme, sürtünme ve dönme var.
  - Uyuma ve kararlı açılar:
    - Cisim yavaşlayınca uyur (`sleep69`) ve kısa bir zıplamayla kararlı açıya oturur (`stab`).
    - Kenarda titreyip uyumayan cisim 1,2 sn sonra yerleşir (`sl2`).
    - Sol basamağın kenarında asılı kalan cisim basamağın bir yanına kayarak oturur (`snapDX`, yumuşak geçiş).
  - Yerde yuvarlanma direnci: sallanan paket uzun süre sallanmaz.
- **Engeller:**
  - Lamba: üç kutu, lamba dönünce onlar da döner.
  - Kedi ve Bobby: ikişer daire.
  - Kediler kabı ve Bobby'nin kabı.
- **Kedi ya da Bobby üstünde kalan nesne:**
  - Kedi veya Bobby onu silkip masaya atar (`shrug69`) ve hafif tepki verir.
  - Temas sürtünmesi düşüktür.
  - Nesne kedi ile duvar arasına sıkışırsa yüksek sıçratılır.
- **Rastgelelik:** tohumlu `rnd69` (`ph69.seed(n)`).
- **Mama paketi:**
  - Dağıtıcıdan sürükleyip kabın dışında bırakınca paket cisim olarak düşer, döner ve masada yatar.
  - Masadaki pakete dokunmak onu yeniden eline alır (ücretsiz).
  - Kabın üstüne bırakmak dökmeyi başlatır; eski akış değişmedi.
- **İkram:**
  - Satın alınınca ekranın ortasında 0,5 sn asılı durur, sonra masaya düşer.
  - "Kediye ver" düğmesi görünür kalır.
  - Tutup fırlatılabilir. Kaba verince 0,5 sn'lik bir yayla kaba uçar.
- **Çarpma:**
  - Hız sınırları: 250 altı yok sayılır, 700 altı hafif, 1500 altı orta, üstü sert.
  - Sesler ve masa titremesi (`shake69`).
  - Paket yere sert vurursa mama taneleri saçılır (en çok 12, 20 sn'de söner, tıklanınca küçülür).
  - Toz pikselleri.

## Tepkiler
- **Kedi (`catReact69` ve `catO69`):**
  - Hafif: kulak ve kuyruk.
  - Orta: gözler açılır, geri sıçrar, "Hey!".
  - Sert: tüyler kabarır, "Dikkat!".
  - 10 sn'de 3 sert çarpma: kedi küser ("Küstüm.", sırtını döner).
  - Bekleme 1,5 sn.
  - Gözler hareket eden nesneyi ve koşan Bobby'yi izler.
- **Bobby (`dogReact69` ve `dogO69`):**
  - Hafif: kulak ve kuyruk.
  - Orta: geri sıçrar, iki kez "Hav!".
  - Sert: başını kapatır.
  - Getirme sırasında tepki vermez.
- **Lamba:**
  - Yaylı sallanma, en çok 7°, ~1,5–2 sn'de durur.
  - Sert çarpmada ışık titrer.
  - RM ya da fizik kapalıyken yalnız ışık bir kez söner ve yanar.

## Lamba askısı (Verlet ip)
- **Yapı:**
  - 11 nokta, yerçekimi 1800, sönüm 0,988/adım, 8 kısıt yinelemesi.
  - Boncuk ağırlıklıdır, altın piksel çizimdir.
  - İp 2 px karelerle çizilir.
- **Tıklama:**
  - Rastgele bir noktaya (5..10), rastgele açıyla (−35°..55°) ve büyüklükte (520–1250) dürtü verir.
  - Komşu noktalara ters yönde %30 dürtü gider.
  - %25 olasılıkla ikinci bir dürtü gelir.
  - Ölçüm: iki tıklamanın yolları ortalama 24–27 px farklı.
- **Boncuk:** sürüklenebilir. 18 px'ten fazla aşağı çekip bırakmak lambayı açar ya da kapatır. Enter tuşu da çalışır.
- **Sapmalar:**
  - İp boyu ~42 px (şartname 74). Lamba kısa; 74 px ip masaya değiyordu. Boy, bağlantı noktası ile masa arası eksi 22 px.
  - Çekme ölçüsü, boncuğun esnemesi yerine işaretçinin aşağı çekilme mesafesidir.
  - Yavaşken (< 20 px/sn) ek sürtünme (0,97) var; ip 6 sn içinde durur (ölçülen 2–4,7 sn).

## Piksel katalog (`dropNext69`, `paper69`)
- **Görünüm:**
  - Kâğıt broşür, sanat pikseli 3 px.
  - Kıvrık köşeler, ışık ve gölge kenarı, damalı geçiş, %55 koyu kontur.
  - Orta kanat 100×138, yan kanatlar 78×138 (eskinin ~%65'i).
  - Telefonda boyut ×1,5 (dokunma alanı ≥ 44 ekran px).
- **Hareket:**
  - Ortada 0,9 sn asılı durur, sonra kâğıt gibi süzülür (sağa sola salınım, ±14°).
  - Masaya oturunca huzme söner, kanatlar 8°'ye kapanır, 10 sn'de bir kıpırdar.
- **Tıklama:**
  - Asılıyken de, masadayken de açılır.
  - Açılınca katalog 20 px kalkar, düzleşir ve sol listedeki yerine uçar. v68 akışı ve başlıklar aynı.
- **Kimlikler:** `#dw68`, `.cat68`, `.wg68` ve `.ray68` korunur (eski testler geçiyor).

## Bornoz (kedi, 60 puan)
- `S.cos.eq.cat==='kbornoz'` iken kediye tıklamak sevme yerine yalanma başlatır.
- Yalanma 2,4 sn (`groomPose69` zaman tablosu): pati yalama, yüz silme, kulak arkası.
- Üçüncü tıklamada bir kez uzun hâli oynar: esneme ve "Mis gibi.".
- Bekleme 1 sn. Para değişmez. Sayaç `groom69` başarımı "Temiz kedi"yi besler (10 kez).

## Koşu Yeleği (Bobby, 60 puan)
- **Kemik birleşmesi:** `S.cos.eq.dog==='dyelek'` ve Bobby varken kaptaki 9 kemik parçası ~1,3 sn'de tek kemiğe birleşir (`boneMerge69`). Kemik bir cisimdir (64×28).
- **Getirme:** kemik tutulup fırlatılınca (`fetchGo69` ve `fetchTick69`) Bobby şu adımları izler:
  1. İzler.
  2. Kalkar.
  3. Hızlanarak koşar; toz kalkar.
  4. Fren yapar.
  5. Kemiği alır.
  6. Ağzında getirir. Kemik sprite'ta koyu konturla çizilir, beyaz ağızda seçilir.
  7. Ekranın ortasına bırakır ("Hav!"). Sayaç `fetch69`, başarım "Getir!" (10 kez).
  8. Yatağına döner ve yatar.
- **Diğer durumlar:**
  - Kemik 30 sn boşta kalırsa kaba geri döner.
  - Yelek çıkarılınca kemik parçalara ayrılır.
  - Kemik, koşan Bobby'nin önünde çizilir.

## Ayar ve RM
- **"Masa fiziği" ayarı:**
  - Görünüm sekmesinde yer alır (`S.set.phys`, varsayılan açık; eski kayıtta tanımsız = açık).
  - Kapalıyken nesneler doğrudan yerinde durur, katalog masada belirir. Askı ve kediye tıklama çalışır.
- **RM:**
  - Fizik çalışmaz.
  - Kedi ve Bobby tepkisi tek kare.
  - Yalanma tek kare.
  - Askı 12° yatıp geri döner.
- `sync69` her 0,7 sn'de ve `applyRm` sonrasında açma/kapama geçişini yapar.

## Sapmalar (şartnameye göre)
- Fizik tek bir `<canvas>` yerine `#ph69` katmanında DOM öğeleriyle çizildi (z 3). Tıklama ve klavye her nesnede ayrı çalışıyor.
- Özel kıyafetler forma (`kit`) yuvasına değil, kedi/Bobby aksesuar yuvalarına (`cat`, `dog`) eklendi.
- Mama paketi hâlâ dağıtıcıdan sürüklenerek doğar. Ortadan doğan yalnız ikram ve kataloglardır.
- İp boyu ve çekme ölçüsü yukarıda (askı bölümü).
- Bobby'nin göz izleme ve baş çevirme hareketi yapılmadı (kedide var).

## Testler (smoke 144/144)
v69 kontrolleri (12):
- Paket tohumla 1,9 sn'de masada uyur (±0 px, 0°).
- Kaba bırakınca dökme başlar.
- Kediye çarpma tepkisi `carp`, bekleme 1,5 sn.
- Lamba 3,5°, 1,8 sn'de durur.
- Askı: iki tıklama 24 px farklı yol, 6 sn içinde uyur, çekince lamba kapanır.
- Katalog masada, orta kanat 140 px, tıklanınca açılır.
- Yalanma 2,41 sn, para değişmez.
- Kemik 9 → 1. Getirme sırası koş → al → getir → bırak → dön. Kemik ortada ±0 px. Bobby yatağında.
- RM ve fizik kapalı kontrolleri.
- Telefon yatay.
- İki konsol kontrolü.
