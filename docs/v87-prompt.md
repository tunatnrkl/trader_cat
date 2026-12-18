# v87 şartnamesi — final grafikleri ve mekânlar arası geçişler

Kapsam: yalnız final animasyonu (`fn81Start`). v86 akışı (1/4 mahalle → 2/4 İstanbul → 3/4 Avrupa ve Türkiye → 4/4 dünya → aile fotoğrafı) ve süreler korunur. Kayıt alanı eklenmez. Yasaklar aynen: glow, neon, emoji, soluk renk yok; mahalleden İstanbul'a sürekli uzaklaşma yok (kullanıcı reddetti).

## 1. Geçiş: "fotoğraf albüme düşer"
Düz beyaz kesmenin yerine:
- Aşama bitince sahne donar ve 0,25 sn'de 12 px krem kenarlı bir fotoğrafa dönüşür. Fotoğraf %3 eğilir ve gölgesi 4 px sert, koyu lacivert olur.
- Fotoğraf 0,45 sn'de ekranın sol altına kayar ve küçülür (%18 boy). Arkasından yeni sahne açılır.
- Önceki aşamaların fotoğrafları köşede üst üste durur, her biri 6 px kaymış ve farklı açıda (−4°, 2°, −1°). Oyuncu yolculuğu görür.
- Toplam 1,2 sn, beyaz kesmeyle aynı.
- RM'de kayma ve eğim olmaz: fotoğraf 0,3 sn'de yerinde belirir, sonra köşeye atlar.
- Test arayüzü: `fn81.album` (köşedeki fotoğraf sayısı), `fn81.trnKind='album'`.

## 2. Konum eşlemesi (match cut)
Yeni sahnede "Evimiz" işareti, bir önceki sahnede bizim evin durduğu **ekran noktasında** açılır. Harita kamerası bu nokta için kaydırılır ama ölçek değişmez. Sonra 0,6 sn içinde, `1-(1-t)^3` ile normal yerine kayar. Göz aynı noktada kalır, yer değişmiş olur.
- Avrupa'da İstanbul işareti, İstanbul sahnesindeki ekran merkezinden başlar.
- Dünyada başlangıç Türkiye'dir.

## 3. Ölçek cetveli
- Sağ altta ince bir cetvel durur: "50 m → 20 km → 2.000 km → 12.700 km".
- Geçişte sayı 0,5 sn'de yeni değere sayar (tabular rakam, Inter 600). Cetvel çizgisi kısalır ve yeni uzunluğa oturur.
- RM'de sayı doğrudan değişir.

## 4. Gün ışığının sürekliliği
Her mekân bir öncekinden biraz daha geç saatte geçer:

| Aşama | Saat | Görünüm |
|---|---|---|
| Sokak | ikindi | — |
| İstanbul | altın saat | sıcak ton %8, kuzeybatıdan uzun bulut gölgeleri |
| Avrupa | alacakaranlık | doğu yarı %12 daha koyu, batı aydınlık |
| Dünya | gece/gündüz | küre üstünde gece-gündüz sınırı çizgisi |

- Dünyanın gece yarısında doymuş kara, tek piksellik sabit sarı noktalarla (#FFC54D) yanan şehirlere dönüşür. Işık efekti yok, yalnız piksel.
- Kapanış fotoğrafı gün batımı olduğu için ışık zinciri orada kapanır.

## 5. Sahne ayrıntıları
- **İstanbul:**
  - Vapurların arkasında 3 piksellik açık mavi iz kalır, 2 sn'de söner.
  - Bulut gölgeleri haritada saniyede 6 px kayar (%10 koyu, sert kenarlı lekeler).
  - Dolan mahallelerde çatılar sırayla 1 piksel altın ışıkla yanar.
- **Avrupa ve Türkiye:**
  - Tuna, Ren ve Nil ağzı tek piksellik açık mavi çizgilerle çizilir.
  - Mama bir nehre değince akış yönünde 40 px yayılır.
  - Ülke sınırı yok; yalnız kıyı.
- **Dünya:**
  - Küre kenarında 2 piksellik düz, koyu mavi atmosfer halkası olur (bulanık değil).
  - Kürenin önünden yavaşça tek bir ay geçer (6×6 piksel, 40 sn'de bir tur).
  - Doluluk %50'yi geçince kutup buzları hafif krem olur.

## 6. Geçiş sesi
- Her geçişte, ölçek büyüdükçe bir ton aşağı inen yumuşak bir "fotoğraf makinesi" sesi: deklanşör tık (gürültü 30 ms) + üçgen dalga 520 → 440 → 392 → 330 Hz.
- Albüme düşüşte 60 ms'lik kâğıt sesi.
- Ses düzeyi `S.set.mvol`'a bağlı.

## 7. Kapanış
- Aile fotoğrafı açılınca albümdeki 4 fotoğraf köşeden çıkıp fotoğrafın çevresine iğnelenir.
- 0,2 sn arayla, her biri 8 px aşağı sallanarak oturur.
- "Herkes doydu." yazısı bunlardan sonra gelir (3,2 sn korunur).

## 8. Ölçüm ve kabul
- Geçiş sırasında kare süresi ≤ 16 ms (masa), ≤ 33 ms (844×390).
- Ardışık karelerde ortalama renk farkı < 40.
- Fotoğraf her geçişte tam bir kez oluşur (`fn81.album` 1, 2, 3, 4 olarak artar).
- Konum eşlemesinde işaret ilk karede önceki ekran noktasına ≤ 4 px uzaklıkta.
- Cetvel metni TR/EN çevrili.
- RM'de hareket yok, akış aynı.
- Smoke "3y-j": albüm sayısı, eşleme sapması, cetvel değerleri, gece-gündüz çizgisi var, kapanışta 4 iğneli fotoğraf, konsol temiz.
- Ekran: `docs/tasarim/v87-ekran/` (her geçişin ortası + kapanış).

## 9. Uygulama sırası
1. Albüm geçişi (`album87`, `SNAP`'ten fotoğraf).
2. Konum eşlemesi.
3. Cetvel.
4. Gün ışığı.
5. Sahne ayrıntıları.
6. Ses.
7. Kapanış iğneleri.
8. Smoke ve belgeler.

Her adımdan sonra headless kontrol yapılır. Sıkışan adım ertelenir ve raporda açıkça yazılır.
