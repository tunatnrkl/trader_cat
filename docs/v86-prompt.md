# v86 şartnamesi — oyun sonu: gerçekten 4 fotoğraf, "yakın İstanbul" yok

Tarih: 2026-12-17. Kullanıcı mesajı (özet, kendi sözleri):
> "Dediklerim neden yapılmıyor? Mahalle görselinden sonra animasyon attığım fotoğraftaki yere gitsin, yakından İstanbul'u oynamayalım. Hâlâ neyi zorluyorsun?"

Ekte gönderdiği görüntü, finaldeki **uzaktan İstanbul** aşaması: Boğaz ortada, iki yaka ızgaralı şehir, altın mama yayılıyor, üstte "İstanbul doyuyor · imleçle yön ver".

## 0. Neyi yanlış anladık (kök neden)
Kullanıcı finali **4 fotoğraf** olarak istedi: 1 mahalle, 2 uzaktan İstanbul, 3 Avrupa ve Türkiye, 4 dünya.
v85'te ise hâlâ **5 oynanan aşama** vardı:

| v85 aşaması | Ne görünüyor | Kullanıcının gözünde |
|---|---|---|
| 1 Sokak (`scene1`) | evimiz, sokak, kapılardan çıkan hayvanlar | **1. fotoğraf "mahalle"** |
| 2 "Mahalle" (`scene2`, `mahalle83`) | Boğaz ızgarasının ×4 yakın kesiti, 1600 minik hayvan, oynanır | **"yakından İstanbul"**: istenmeyen ara aşama |
| 3 Boğaz (`scene3`) | ekteki fotoğraf | 2. fotoğraf |
| 4 Avrupa ve Türkiye (`sceneEU`) | düz harita | 3. fotoğraf |
| 5 Dünya (`scene5`) | küre | 4. fotoğraf |

Kullanıcı sokağı "mahalle" olarak görüyor. Bizim "mahalle" dediğimiz 2. aşama ona göre İstanbul'un yakın hali ve oynanmasını istemiyor.
**Karar:** 2. aşama (yakın İstanbul / `mahalle83`) finalden tamamen çıkar. Sokaktan sonra doğrudan ekteki uzaktan İstanbul gelir.

Ek kontrol: kullanıcı değişiklikleri sitede (`tunatnrkl.github.io`) görmediğini de söylüyor. Ayarlar'daki sürüm etiketi (`BUILD`) yayında kaçı gösteriyor, doğrulanmalı (§9).

## 1. Yeni akış (kesin)
```
oda (altın paket, %40) → pencereden çıkış (win83) → [1] SOKAK / MAHALLE
   → beyaz kesme 1,2 sn → [2] UZAKTAN İSTANBUL (ekteki görüntü)
   → beyaz kesme 1,2 sn → [3] AVRUPA VE TÜRKİYE
   → beyaz kesme 1,2 sn → [4] DÜNYA
   → kapanış: "Herkes doydu." + aile fotoğrafı (photo84) → Teşekkürler
```
- Hiçbir geçişte yakınlaşma/uzaklaşma (`zoomDraw`) **kullanılmaz**. Önceki sahnenin küçülmüş hali hiçbir yerde görünmez.
- İç aşama numaraları en az değişiklikle korunabilir (`stage` 1, 3, 4, 5; 2 atlanır), ama oyuncuya gösterilen her şey 4 aşamadır.
- HUD'da küçük aşama göstergesi: "1/4 · Mahalle", "2/4 · İstanbul", "3/4 · Avrupa ve Türkiye", "4/4 · Dünya" (TR/EN, `L()`).

## 2. [1] Sokak / mahalle (değişmez, yalnız bitiş)
- Oynanış v83/v84'teki gibi: sürekli mama, kapılardan hayvanlar, yalnız bizim ev dolar.
- Geçiş koşulu aynı (`fedS ≥ 300` ya da 40 sn). Sonra `go(3)`: beyaz kesme, doğrudan İstanbul.
- Sokaktaki hayvan ve mama **İstanbul'a taşınmaz** (ölçek farkı yüzünden anlamsız). Yalnız İstanbul'da evimizin konumuna (`C82`) başlangıç altın lekesi (r≈8) ve küçük mor ev işareti.

## 3. [2] Uzaktan İstanbul (ekteki görüntü)
- Sahne: `strait81` + MIP ızgara şehir (v84). Kesmeden sonra ilk karede tam ekran, kamera hareketi yok.
- **Mama bol ve imlece bağlı:** imleç son 5 sn'de oynadıysa 0,03–0,04 sn'de bir imleç altına r 8–12 tam mama + yukarıdan düşen 4–6 tane (görünür akış). İmleç yoksa meydanlar 0,9 sn'de bir açılır, vapurlar iskelelere mama bırakır.
- Hedef süre: imleçle oynayan ~15–20 sn'de %70'e ulaşır; dokunmayan 42 sn'de kendiliğinden ilerler (35 sn sonra yardım serpmesi).
- Hayvan noktaları (4200) kalır; mama altına gelince kalp + sayaç.
- 2. aşama kalktığı için mahalle → İstanbul eşlemesi (`go(3)` içindeki `toB`, `GW2/LD2/CV2` örtü aktarımı) silinir ya da yalnız 1. aşamadan gelindiğinde atlanır.

## 4. [3] Avrupa ve Türkiye (v85, korunur)
- `eu85` düz harita, Türkiye açık yeşil, İstanbul işareti; hayvan yok.
- İmleç altına 0,04 sn'de r 9–13; kendiliğinden 0,25–0,4 sn'de serpme; `frac4 ≥ 0,75` ya da 38 sn → dünya.
- Giriş: İstanbul'daki altın oranına göre İstanbul çevresine başlangıç lekesi (frac3 ↑ → r ↑).

## 5. [4] Dünya (v85, korunur)
- Küre `GRr=min(W·0,22,H·0,30)`, yalnız kara doyar, hayvan noktası çizilmez, uzay zemini sahnede boyanır.
- Avrupa'daki altın küreye aynı yerinde geçer (v85).
- Tamamlanınca ("dny") altın halka, 2,2 sn sonra kapanış.

## 6. Kapanış ve Teşekkürler
- `drawClose`: küreden aile fotoğrafına geçiş. Küre büyürken bulut görüntüsü **kullanılmaz**; beyaz kesmeyle fotoğrafa geçilir (diğer geçişlerle aynı dil).
- Teşekkürler: v85 kuralları (RM'de de kayar; touchend/blur/lostpointercapture bırakma; 0,9 sn sonra akış). Ek: sekme gizlenip geri gelince (`visibilitychange`) sürükleme durumu sıfırlanır.

## 7. Ses, kayıt, Atla
- Müzik: aşama 1 'st', 2 'bo', 3 'cl', 4 'gl' (`mus81`). 2. aşama kalktığı için sıra kayar; tekrar başlayan parça olmamalı.
- `S.fin81` yalnız ">0 → yenilenirse bitiş ekranı" için kullanılıyor; değer kümesi değişse de kayıt uyumlu. Eski kayıtta `fin81=2` → bitiş ekranı (değişmez). Kayıt sürümü 53 kalır, yeni alan yok.
- Atla: 1 → 2 → 3 → 4 → kapanış (her basış bir aşama). RM: 0,6 sn karartma, parçacık az.

## 8. Ölçüt (smoke)
- Akış: sokak → (kesme) İstanbul: `fn81.stage` 1'den doğrudan 3'e; hiçbir karede `fn81.zoom ≠ 1` yok (yakınlaşma yok); 2. aşama hiç görülmez (`seen` listesi `[1,3,4,5]`).
- İstanbul: imleç 3 sn gezinince en az %8 dolar; yeni mama imleç çevresinde (r ≤ 20 px) oluşur.
- Avrupa: hayvan 0, imleçle 3 sn'de en az %10. Dünya: hayvan çizilmez.
- Geçişlerde ardışık kare renk farkı < 18; en uzun kare < 60 ms; konsol temiz; TR/EN HUD metinleri çevrili.
- Eski smoke kontrolleri: v81e/v83 mahalle testleri (3y-g `m1`, `z1` sokak→mahalle z 16→4, v81e "mahalle patlama" `on0/on1`) yeni akışa göre güncellenir ya da kaldırılır; v82 `mahalle82/mahalle83` ve `mahDiff` testleri kaldırılır (kod kalırsa ölü kod olarak işaretlenir ya da silinir).

## 9. Yayın doğrulaması (kullanıcı "göremedim" dediği için zorunlu)
- `index.html`'deki `BUILD` öneki **v86**. Kayıttan sonra kullanıcıya: "Ayarlar → sürüm v86 · … yazıyor mu?" diye sorulur.
- Site hangi daldan yayınlanıyor kontrol edilir (main hâlâ v78). Yayın dalı geliştirme dalı değilse ana dala birleştirme **yalnız kullanıcı onayıyla** yapılır.
- Tarayıcı önbelleği: sayfa tam yenileme (Cmd+Shift+R) önerilir.

## 10. Yapılmayacaklar
- Yakın İstanbul / mahalle haritası, uzaklaşma kamerası, bulutlu yükseliş geri gelmez.
- Önceki sahnenin küçültülmüş görüntüsü başka sahneye gömülmez.
- Denge/para/kayıt anahtarı değişmez; yeni CSS'te `!important` yok; emoji/neon yok.
