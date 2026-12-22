# v103 — Mahalleden açılış, zor ekonomi, tek raflı mağaza

Kullanıcı (12-22):
- "oyunun en başını mahalle ortamından başlatmamız daha mantıklı olur … oyuncular tüm sokak hayvanlarının en başta aç olduğunu görsünler"
- "dünya haritasından dağ emojilerini kaldır"
- "her şeyin fiyatını analiz et ve zorlaştır oyunu, süresini uzatmak için fiyatları bayağı bi artır"
- "'uygulamalar' uygulamasının iç tasarımını gerçek oyun yükleme araçları gibi yap, hepsi tek bir yerde toplansın … daha çok uygulama ve oyun ekle"
- "geri kalan her şeyi gözden geçir ve tasarımını iyileştir, genel gümüş yapıyı bozmadan"

Ekranlar: `v103-ekran/`. Kod: "v103 BAŞLA … v103 SON" ve `<style id="v103">` (JS ile eklenir).

## 1. Açılış (`OP103`, `opStart103`)
| An (sn) | Ne oluyor |
|---|---|
| 0–4,2 | Kamera gökyüzünden finaldeki meydana iner |
| 2,1 | "Mahallede bütün kaplar boş." 26 hayvan (telefonda 16), 5 boş kap |
| 5,5 | "Sokaktaki kediler de köpekler de aç." Kap düşünen balonlar sırayla çıkar |
| 8,7 | Evimizin penceresi yanar: "Evdeki kedi de öyle. Önce onu doyuralım." |
| 9,7–12,4 | Kamera pencereden girer, odadaki aç kedi tanıtımı başlar |

Yalnız yeni oyunda çıkar (`opNew103`), bir kez (`S.op103`). Atla düğmesi, Esc, Enter ve Boşluk geçer. Hareket azaltmada kamera sabit. Eski kayıt görmez.
Ana menünün arkasında aynı meydan durur (`mnOn103`, saniyede ~10 kare; hareket azaltmada durgun).

## 2. Fiyatlar
| Kalem | v102 | v103 |
|---|---|---|
| Coin açma eşiği `UTHK79` | 1,5 | 2,775 (×1,85) |
| Wi-Fi tabanı `WFM79` | 300 … 5000 | 550 … 9000 (×1,8) |
| Volatilite `VLM` | 600 / 2000 / 3500 | 1100 / 3600 / 6300 (×1,8) |
| Kaldıraç `LVK73` | 15 | 24 (×1,6) |
| Katalog çarpanı `KM74` | 1 / 1 / 1,7 / 3 | 0,6 / 0,72 / 1,7 / 2,7 |
| İkram `ITEMP` | 7M / 7,5T / 7Qi / 5Sp | 22M / 21T / 19Qi / 14Sp |
| Bobby, robot, Otomasyon Merkezi | — | ×1,6 |
| Bobby ilk alım / Oto-Tur | $2K / $500 | $3K / $800 |
| Kemik, kapasite, Oto-Tur süresi | — | ×1,5–1,6 |
| Piyasa yumuşaması `SOFT` | 10. dk, dakikada %8 | 15. dk, dakikada %7 |

Katalog çarpanıyla birlikte oyuncunun gördüğü artış: Volatilite Kat.1 +%10, Kat.2 +%30, Kat.3 ×1,8, Kat.4 ×1,6.
İlk katalogda süreyi coin eşiği ve ikram uzatır; yükseltmeler orada az arttı, çünkü daha fazlası ortalama oyuncuyu Nova'da durduruyor.
Darboğaz coinlerde (Ember, Nova, Quasar, Zenith) Wi-Fi ya da kaldıraç çarpanı bilerek düşürüldü (`WFK89`, `LVK90`).
Pati Ağacı değişmedi: v99'da 1059 → 1523 olmuştu ve koşu başına Pati hedefi sabit. Tamir $4 kaldı, ilk eğitim ona bağlı.

Simülasyon (ortanca, dakika; ortalama oyuncu 6–8, iyi oyuncu 3–6 tohum; iki sürüm aynı modelle):

| | Koşu 1 | Koşu 2 | Koşu 3 | Koşu 4 | Toplam |
|---|---|---|---|---|---|
| Ortalama v102 | 116 | 144 | 145 | 131 | 536 |
| Ortalama v103 | 132 | 188 | 222 | 198 | **740** (+%38) |
| İyi v102 | 51 | 64 | 87 | 86 | 288 |
| İyi v103 | 74 | 102 | 132 | 135 | **443** (+%54) |

Bütün tohumlar bitirdi. En uzun tek coin: v103'te 68 dk (Nova ya da Vortex, bazı tohumlar), v102'de 69 dk.

`araclar/denge/sim.js` iki yerde düzeltildi, bu yüzden v102 sayıları eski belgelerdekinden farklı:
- İflasta Bobby ve robot kasası ana kasaya çekilir (oyunda vardı, modelde yoktu).
- Nakit bolken en yeni coinin yükseltmesi alınır. Önceden model, tek başına kazanç getirmeyen ucuz yükseltmeyi almayıp saatlerce bekliyordu.

Oyunda da `nt99` artık "Kasalarında para var, ana kasaya çek: $X" diyor.

## 3. Mağaza (`ST103`, `APX79.app`)
- Tek ızgara: oyunlar ve uygulamalar yan yana, sekme yok. Kapak, tür, boyut, puan, İndir → ilerleme → Aç.
- Üstte dönen vitrin (7 sn; hareket azaltmada durur), arama ve yüklü sayısı.
- Ayrıntı sayfası: büyük kapak, nasıl oynanır, mahalleden yorum, rekor. Esc rafa döner.
- 5 yeni oyun: Mama Kulesi, Yumak Kıran, Balkon Zıplama, Mama Birleştir, İskelede Balık. Rekor tutar, para vermez.
- 5 yeni uygulama: Hesap Makinesi (oyunun kendi al-sat formülüyle), Saat, Coin Rehberi, Pati Boya (3 resim, galeriye ekler), Mahalle Radyosu. Resimler `S.v103.px`.

## 4. Genel görünüm
- Ana menü, Ayarlar ve bütün pencereler gümüş çerçeve + siyah iç; aç/kapa düğmeleri gerçek anahtar (`role="switch"`).
- Koşu Özeti yazıcısı gümüş, masa ahşap. "Prestije dön" düğmesi gümüş.
- Coin kartında BOSS etiketi fiyat satırına indi, boss adı artık kesilmiyor; seviye noktaları ve harfleri okunur.
- Telefonda Ayarlar'ın kapatma işareti ortalandı; kedi balonu grafiğe dönünce "Başla" düğmesinin üstünde kalmıyor.
- İkram kartındaki açık mavi yazı koyulaştı.
- Dünya ve Avrupa haritasında dağ simgesi yok (`RNG102` silindi); nehirler duruyor.
