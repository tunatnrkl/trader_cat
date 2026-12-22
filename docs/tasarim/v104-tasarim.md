# v104 — Var olanı iyileştirme (2026-12-22)

Kullanıcı: "oyunu daha da iyileştir çok detay ekleme olan şeyleri iyileştir" ve "katalog ve sağ mağaza kısmı tasarımları da değiştirebilirsin … genel yapıyı bozmadan".
Yeni özellik, yeni metin, fiyat ya da kayıt alanı yok. Gümüş gövde, panel yeri ve ölçüsü aynı.

## Tek kural
Basılabilir ya da seçili olan = **açık gümüş plaka** (`--pl104`), gerisi koyu gömme. Başla düğmesi, seçili coin ve alınabilir fiyat aynı dili konuşur.
Simgeler solda ve sağda aynı: dalga = Volatilite, yay = Wi-Fi, şimşek = Kaldıraç.

## Katalog (sol)
- Kart iki satır: ad · fiyat, altında üç yükseltmenin değeri (2/3 · 13 · 4x). Eski "V ●● Wi-Fi 4 K ●●●" yazısı 8 px idi, okunmuyordu.
- Kazanılan yıldızlar madalyonun altında; kazanılmayan çizilmez (sayı başlıkta).
- Seçili coin gümüş plaka, koyu yazı. Boss'ta kırmızı tarama kalktı, BOSS etiketi kaldı.
- Başlık: numara, ad, yıldız sayıları, tek ilerleme çubuğu; Hatıra yazısı yıldızları örtmez, kart başına "H" kalktı.

## Yükseltmeler + Mağaza (sağ)
- Bobby tek kutu: üstte anahtar, altında Seviye, Kaldıraç, Enerji, Kemik, Kapasite aynı satır düzeninde. "Bobby" iki kez yazmaz, "Katalo…" kesilmez.
- Seviye çubukları camgöbeği, boş kısmı görünür (önce koyu üstüne koyuydu).
- Kilitli dört büyük boş kart yerine bölüm başına bir ince satır.
- Çizim `shop104()`; kaynak gizli eski kartlar (`#shopc`), düğmeler aynı `data-a`. Alım mantığına dokunulmadı.

## Düzeltilen kusurlar
- **Yavaş telefonda açılış:** ilk çizim v79 öncesinde kalıyordu; "Sonraki hedef", "Zaman ×1", "Hazır" yazıları kalıcı görünüyordu. Bütün bloklar yüklendikten sonra bir kez `ui()`.
- Eğitim balonu "BAŞLA'ya bas" derken Başla düğmesini örtüyordu; artık üstünde durur.
- Bildirim, Ayarlar ya da fiş açıkken bekler, üstüne binmez.
- Koşu Özeti: yazıcı masanın üstünde durur, alttaki büyük kahverengi boşluk kalktı.
- Ağaçta satın alma düğmesi eğik değil; telefonda coin adı üstten kırpılmaz; "BİTTİ" yazısı "SÜRE" etiketine değmez; başarım yazıları biraz büyük.

- Finalde İstanbul → Avrupa geçişindeki takılma: ilk kez çizilen büyük katman 56 ms sürüyordu, önceden ısıtılıyor; görünmeyen oda grafiği de duruyor. En uzun kare 60–70 → 30 ms.

Ekranlar: `docs/tasarim/v104-ekran/`. Test: `window.v104`, smoke "v104".

## Bobby ayarı (kullanıcı: "bobby levellerini çok iyi ayarlamak istiyorum, gerekirse kaldıraç level sayısını artır; suyu boss coinden itibaren 20 dakikada açtım")
Ölçülen sorun (v103, sim koşu 1): boss → Taze Su iyi oyuncuda 20,0 dk (kullanıcının süresiyle aynı), Bobby gelirin %3–6'sı.
- Koşu 1'de kazancı gizli bir çarpanla yarıya iniyordu (`gB` 0,5).
- Boss coin'de 4x ve 8x parası boşa gidiyordu (sınır 2x).
- Seviyeler dengesizdi: 2–3 neredeyse boş, 4 ve 9 sıçrıyordu.

| | v103 | v104 |
|---|---|---|
| Titan'da tur başı kazanç, Sv 1→10 (1x, coin fiyatına oran) | ,023 ,041 ,054 ,146 ,185 ,230 ,268 ,298 ,509 ,555 | ,048 ,086 ,116 ,155 ,199 ,256 ,319 ,381 ,474 ,566 |
| Kaldıraç | 4 seviye (8x) | 5 seviye (16x) |
| Boss'ta kaldıraç | 1/2/2/2 | 1/2/2/3/3 |
| Koşu 1 kazanç çarpanı | 0,5 | 1 |
| Son seviye / son kaldıraç fiyatı | boss × 6,4 (4. kaldıraç × 102) | boss × 4,5 |
| Taze Su | $22M | $16M |

Tam eğitimli Bobby Titan'da turda ~$130 bin, iyi oyuncu ~$170 bin: ikisi de önemli.
Denendi, alınmadı: boss'ta sınırsız kaldıraç (Taze Su 5,6 dk, Bobby %75) ve 5x (oyuncu oynamasa daha kârlı); 6 kaldıraç (32x, oyuncunun iki katı).

Para panelindeki Bobby / Otomasyon satırına dokununca bankası açılır (tur sürerken değil). Boss coin'deyken kart gerçek kaldıracı yazar: "16x · Boss 3x".
Sim düzeltmesi: ikram aşamasında model yalnız net paraya bakar (`val`).
