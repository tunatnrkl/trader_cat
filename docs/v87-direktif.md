# v87 direktif — yalnız mekânlar arası geçişler

Bu turda **yalnız iki şey** yapılacak:
- mekânlar arası geçişler,
- kepçe/mama poşeti imlecinin kaldırılması.

Ölçek cetveli, etiketler, yeni sesler, ışık ve sahne süsleri **yapılmayacak**; sonraya kalır. `docs/v87-prompt.md`'nin bu dosya dışındaki bölümleri ertelendi.

## A. Geçişler
Final animasyonunda (`fn81Start`) mekânlar arası beyaz kesmeyi kaldır. Yerine harita küçülüyormuş gibi kesintisiz bir uzaklaşma yap:

- mahalle → İstanbul,
- İstanbul → Avrupa ve Türkiye,
- Avrupa ve Türkiye → dünya.

Dünya → aile fotoğrafı geçişi bu işin dışında; olduğu gibi kalır.

### Sokaktan başlangıç
Sokak yandan görünür. Uzaklaşmadan önce 0,7 sn'lik bir katlanma gelir: cephe aşağı sıkışır, aynı ev sırası ve renkleriyle çizilmiş çatı görünümü açılır. Uzaklaşma bu çatı görünümünden başlar.

### Katmanlar
- Bütün katmanlar aynı izdüşümle (`gx81/gy81`, `LS81`) ve aynı hücre kuralıyla çizilir.
- Ardışık iki katman arası en fazla 5× olur; gerekirse yardımcı katman eklenir.
- Küçülen resim, büyük haritadaki kendi yerine erir. İkisinin ortalama renk farkı ≤ 25 olmalı.

### Kamera
- Ölçek logaritmik iner, yumuşak başlar ve yumuşak biter. Süreler sırasıyla 2,8 / 2,4 / 2,0 sn.
- Merkez bizim evden başlar, sonda yeni sahnenin merkezine kayar.

### Küre
Avrupa resmi, küre üstündeki gerçek yerine dört köşesinden gerilerek oturur.

### Görüntü kalitesi
- Titreme olmamalı: küçültmede MIP zinciri kullanılır; ardışık karelerde renk farkı < 12.
- Ekran köşeleri hiçbir karede boş kalmaz.
- Kare süresi masada ≤ 16 ms, telefonda ≤ 33 ms.

### Geçiş sırasında
- Girdi ve Atla kapalıdır.
- Hareket azaltılmış kipte uzaklaşma yerine 1,6 sn krem kesme yapılır.
- Bir geçişte uyum tutturulamazsa o geçiş beyaz kesmede kalır ve raporlanır. Kötü görünen uzaklaşma yayımlanmaz.

## B. Mama poşeti imleci kalkar
İstanbul, Avrupa ve Türkiye ve dünya haritalarında imlecin üstünde çıkan mama poşeti/kepçe görüntüsünü (`SCP`, `drawScoop`) kaldır. Mama imlecin altına dökülmeye **aynen devam eder**; yalnız görüntü kalkar. `fn81.scoop.vis` her zaman `false` olur.

## Kabul
1. Üç geçiş de uzaklaşma ile yapılır.
2. Ölçütler sağlanır:
   - renk uyumu ≤ 25,
   - titreme < 12,
   - köşeler dolu,
   - kare süresi bütçede.
3. Mama poşeti hiçbir haritada görünmez.
4. Smoke'ta geçiş ve poşet kontrolleri vardır; smoke tam geçer.
5. Konsol temizdir.
6. Ekran görüntüleri: her geçişin %10 / %50 / %90 anı.
