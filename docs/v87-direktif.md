# v87 direktif — harita küçülmesi geçişi

Ayrıntı: `docs/v87-prompt.md`. Bu direktif onun özetidir; çelişkide şartname geçerlidir.

Görev: final animasyonunda (`fn81Start`) mekânlar arası beyaz kesmeyi kaldır. Yerine haritanın küçülerek bir üst ölçeğe açıldığı kesintisiz bir uzaklaşma yap. Sıra: mahalle → İstanbul → Avrupa ve Türkiye → dünya.

Kurallar:
1. **Bakış açısı:** Sokak yandan görünür. Uzaklaşmadan önce 0,7 sn'lik katlanma gelir: cephe aşağı sıkışır, aynı renk sırasıyla çizilmiş çatı görünümü (`roof87`) açılır.
2. **Aynı kural:** Bütün katmanlar aynı izdüşümle (`gx81/gy81`, `LS81`) ve aynı hücre kuralıyla çizilir. İki ardışık katman arası en fazla 5× olur; gerekirse yardımcı katman eklenir (L2 ×16, L4b Marmara). Küçülen resim büyük haritadaki kendi yerine erir; ortalama renk farkı ≤ 25.
3. **Kamera:** `log(ppd)` smootherstep ile iner. Merkez bizim evden başlar, sonda yeni sahnenin merkezine kayar. Süreler: 2,8 / 2,4 / 2,0 sn.
4. **Titreme yok:** MIP zinciri (½, ¼, ⅛) kullanılır. Ardışık karelerde renk farkı < 12.
5. **Süreklilik:**
   - "Evimiz" işareti sabit boyutta evin koordinatına çivilidir (sapma ≤ 2 px).
   - Doyurulan alan yeni haritada altın başlar.
   - Ölçek cetveli sürekli akar.
   - Mekân etiketleri sırayla belirir.
6. **Küre:** Avrupa kutusu küre üstündeki gerçek yerine dört noktadan gerilerek oturur; ardından küre oturması 0,8 sn sürer.
7. **Girdi:** Geçişte girdi, kepçe, HUD ve Atla kapalıdır. RM'de 1,6 sn krem kesme kullanılır.
8. **Performans:** Kare ≤ 16 ms (masa), ≤ 33 ms (telefon). Karede en fazla iki katman çizilir; `getImageData` yasak.
9. **Yedek:** Hazırlık bitmemişse ya da bir geçişte uyum tutturulamazsa o geçiş beyaz kesmede kalır ve raporlanır. Kötü görünen uzaklaşma yayımlanmaz.

Uygulama sırası: İstanbul→Avrupa → MIP → L4b → Avrupa→küre → katlanma + sokak→İstanbul → altın → işaret/cetvel/etiket → ses/RM/telefon → smoke 3y-j, ekranlar, belgeler, `BUILD` v87.
