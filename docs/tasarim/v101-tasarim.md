# v101 — Final animasyonları: odadan çıktıktan sonrası

Kullanıcı (12-22): "final bölümü animasyonlarını daha iyileştir odadan çıktıktan sonrası için."
Kapsam: pencereden çıkıştan son ekrana kadar. Fiyat, Pati, eşik, `FINAL` ve `F86` sayıları aynı. Aşama sırası, "dokunma ek mama vermez", konuşmasız balkon ve kesintisiz uzaklaşma (a1) aynı.

## Bulunan kusurlar (v100 filmi, kare kare)
1. Pencere geçişinde 1–2 kare büyütülmüş gri bina: final tuvali hâlâ büyütülmüş `#rot` içindeydi, büyütme 260 ms sonra kalkıyordu.
2. Sokaktan uzaklaşırken karşıdan görünen cephe, kuşbakışı haritaya küçülmüş bir resim gibi yapışıyordu.
3. Katman kenarları düz dikdörtgendi (İstanbul altını, Avrupa haritası).
4. Avrupa → Dünya: düz harita küreye düz yapışıyordu.
5. Dünya → aile fotoğrafı arası beyaz kesmeydi; fotoğraftaki hayvanlar donuktu.
6. Boş albüm yuvaları ekranda siyah kutu gibi duruyordu.

## Yeni akış
| An | Ne oluyor |
|---|---|
| Pencere | Yemlik ve buz sarkıtları kameranın yanından geçer. Kamera durmadan ileri, sonra aşağı iner. Altın taneler kamerayla birlikte düşer ve sokağa yığılır |
| Sokak | Ev dolunca pencerelerden ve kapıdan mama fışkırır (`burst101`). Gölgeler, bulut gölgesi, öne/arkaya sıralı çizim, sıçrayan hayvanlar |
| Sokak → İstanbul | Drone eğimi: cephe yatarak çatılara döner (`tiltDraw`). Sokak iki yana aynalanarak uzar, kenarı görünmez |
| "…doydu!" | Evden yayılan ışık halkası (`wave101`) |
| İstanbul → Avrupa | Altın, şehrin dışına düzensiz leke olarak taşar (`Z0B`). Bütün katman kenarları lekemsi çözülür (`org101`, `masked`) |
| Avrupa → Dünya | Düz harita 24×14 parçayla küreye sarılır (`meshDraw`) |
| Dünya | Gölgeli küre, deniz parıltısı, süzülen bulutlar, atmosfer halesi. Bitince ışık İstanbul'dan bütün dünyayı dolaşır, küre İstanbul'a döner |
| Eve dalış (yeni) | 3 sn: dünya → Avrupa → Marmara → İstanbul → mahalle → sokak, cephe yeniden doğrulur (`diveDraw`, `DVT`) |
| Aile fotoğrafı | Canlı: hayvanlar iki yandan koşup oturur, kedi ve Bobby açık kapıdan çıkar. Kuyruk sallar, göz kırparlar; deklanşörle donar (`famDraw`) |
| Balkon | Fotoğraftan eve yaklaşma. Kedi ile Bobby korkuluğun arkasından doğrulur, kalabalık alttan yükselir |

## Kurallar
- Hareket azaltma (`RMf`): dalış, eğim, taşma, dalga yok; krem kesme ve sabit aile kalır.
- Atla: dalış yok, eski beyaz kesme.
- Ağır katmanlar (`Z0G/Z1G/Z0B`, `CLD`, `ATM`, `PH.top`) odada boşta hazırlanır (`FIN83.jobs`). Dalış haritaları "Bütün dünya doydu!" sırasında 5 adımda kurulur (`prep101`).
- Dalışta ekranı tam örten katmanın altındakiler çizilmez (`i0`); maske yalnız ekran örtülmüyorsa çalışır (`effS`).

## Ölçüm (kare aralığı ms: ortanca / %95 / en uzun; ekran kartı olmayan makine)
| Bölüm | v100 masaüstü | v101 masaüstü | v101 telefon |
|---|---|---|---|
| Sokak | 33/33/33 | 33/33/50 | 17/17/17 |
| Sokak → İstanbul | 33/33/50 | 33/67/67 | 17/17/33 |
| İstanbul → Avrupa | 33/33/50 | 33/50/67 | 17/17/33 |
| Avrupa → Dünya | 33/33/50 | 33/50/67 | 17/17/50 |
| Dünya | 33/50/50 | 33/33/50 | 17/17/17 |
| Kapanış | 33/33/50 (beyaz kesme) | 50/67/83 (dalış) | 17/17/33 |

Test: smoke "v101" (pencere karesi, taşma, beyaz kare yok, dalış, Atla/RM, konsol). Arayüz: `fn81.dive`, `fn81.burst`, `fn81.family`. Ekranlar: `v101-ekran/`.
