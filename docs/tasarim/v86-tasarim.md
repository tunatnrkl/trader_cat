# v86 tasarım notu — final animasyonu (4 fotoğraf, beyaz kesme, "…doydu!" levhası)

Şartname: `docs/v86-prompt.md` (5. taslak). Ekran: `docs/tasarim/v86-ekran/`. Kayıt alanı eklenmedi (sürüm 53).

| Görünen | İç aşama | Görüntü | Bitiş |
|---|---|---|---|
| 1/4 Mahalle | 1 | sokak (yan kesit) | (kendi ev dolu ve ≥120 besleme) ya da 30 sn |
| 2/4 İstanbul | 3 | uzak Boğaz haritası, "Evimiz" etiketi | doluluk ≥ %70 ya da 42 sn |
| 3/4 Avrupa ve Türkiye | 4 | `eu85` haritası, İstanbul işareti 3×3 mor | doluluk ≥ %75 ya da 38 sn (RM 20) |
| 4/4 Dünya | 5 | küre, yalnız kara | tüm kara dolu |

Kapanış: küre → beyaz kesme → sokağın gün batımı aile fotoğrafı (11 sn) → Teşekkürler.

## Değişenler
- Yakın İstanbul (2. iç aşama) kaldırıldı; `go(2)` → `go(3)`. Eski kod (`S2`, `stepM2`, `scene2`, `zoomDraw`) ölü kod olarak duruyor, sonraki temizlikte silinebilir.
- Her aşama bitince 1 sn "…doydu!" levhası (`done86`, krem #FFF3D6, lacivert yazı, 60 tane, girdi kapalı, arpej sesi), sonra beyaz kesme (`cutDraw`: 0,35 sn sönme + 0,5 bekleme + 0,35 açılma = 1,2 sn, #FFF8EC; hareket azaltılmışken krem #F2E6CC, 1,6 sn).
- Her aşama açılışında 3 halka (`ring86`) + konum etiketi (`.lb86`: İstanbul'da "Evimiz").
- Kepçe (`SCP`, 14×12) 3., 4., 5. aşamada imlecin üstünde; dokunmatikte parmağın ~40 px üstünde (`TOFF`).
- Dökme: İstanbul 0,03 sn'de 5 tane (r 8–12), Avrupa 5 tane (r 10–14; ilk 5 sn yalnız İstanbul'a 250 px içinde), dünya `g5burst(c,3)` 0,04 sn. Mahalle mamasının %70'i imlece gider.
- Dünya: sürükleyince eylemsizlik (`spinV`, ±6, `exp(-dt·2,7)`), ←/→ tuşları, dokunmatikte 120 ms / 6 px kuralı (sürükleme mi dökme mi).
- Atla düğmesi aşamanın ilk 2 sn'sinde, kesme ve levha sırasında ve iki basış arası 0,35 sn içinde kapalı.
- Başlık `.st86` (div): 4 nokta + "n/4 · Ad"; kesme sırasında gizli. Sayaç `span`'ı değişmedi.
- İpucu: 3. aşamada 8 sn imleç kıpırdamazsa; yardım 20 sn'de (mahallede 35 sn).
- Rastgelelik `RND` (tohumlanabilir): `fn81.seed(n)`.

## Test arayüzü (`window.fn81`)
`st` (room/play/done/cut/close/end), `trn`, `cutFrom`, `cuts`, `seen`, `seed`, `pour`, `scoop`, `rings`, `label`, `homeAt`, `spin`, `el`, `F`, `hint`, `near`; `fill(n)` 1, 3, 4, 5 için.

## Smoke
3y-i (12 kontrol): başlık/noktalar, `go(2)` yönlendirmesi, levha → kesme → İstanbul, "Evimiz", ipucu, kepçe + dökme, Avrupa, dünya, ok tuşu, kapanışa geçiş, konsol temiz. Eski final testleri yeni akışa göre güncellendi.

## Yapılmadı / ertelendi
Kapanış fotoğrafında kedi göz kırpma, Bobby kuyruğu, güneş ve pencere ışıkları (`photo84` bölünmesi gerekiyor); `muzik81.js`'e yeni ses denetimleri; ölü kod temizliği; telefon/RM için ayrı ekran görüntüleri. "1. foto = sokak" varsayımı kullanıcıdan teyit bekliyor.
