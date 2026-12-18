# v83 tasarım notu (2026-12-17)

Şartname: `docs/v83-prompt.md` (10 tur deneme/ölçüm/düzeltme günlüğü §12). Ekran: `docs/tasarim/v83-ekran/`.

## v83a–c (4ed2760)
- Masaüstü tanıtımı 2. işlem kapanınca tur içinde açılır; tur bitince "Başla" önce tanıtımı açar; hedef kaybolursa takılmaz.
- Kedili tanıtım balonları oyun başı balonu stilinde (kedinin başının üstünde, lacivert zemin, altın başlık).
- Masaüstü arka planı ilk hali: düz lacivert `#16204A`.

## v83 final animasyonu
| Konu | v82 | v83 |
|---|---|---|
| Hava | odadaki son hava | final odası hep güneşli (`sun83`: `WX73.ov=0`, fırtına yok) |
| Odadan çıkış | pencereden kesme | kedi balonu "Hadi dışarı bakalım!" → `#stage.wz83` çıtalar çekilir + pencereye yakınlaşma → pencere görüntüsü (`WV83`) devralınır → ayrıntılı gök/siluet → aşağı bakış (gök 0,4, siluet 0,6 hızla kayar, sokak alttan gelir) |
| Mama | dokununca ekstra | sürekli: sokak 90/sn, mahalle 240/sn + 8 akıntı, Boğaz meydanları 1,5 sn'de bir kendiliğinden, vapurlar hep taşır; dokunma/imleç yalnız yön verir (`tapBonus:0`) |
| Hayvan | 36 / 160 / 420 / 360 | 360 / 1600 / 4200 / 3600 (yarısı kapılardan çıkar) |
| Mahalle | bitişik evler (`mahalle82`) | v81 ayrı evler + sokaklar + merdivenler; ortada sokak bloğu, Galata Kulesi (`mahalle83`, `C82.lat=41.050`) |
| Yükseliş | bütün bulut bloklar, ters yön | yükseklik eğrisi `hAt` (ln h Hermite), 3 bulut katmanı (1,4/12/110), bulutlar 1/(h−z) ile merkeze küçülür (`cloudsDir<0`), sis dokuları küçülerek akar, küre yüksek tabakanın sisi altında devralınır; küreden sonra bulut yalnız kürenin önünde |
| Takılma | sahneler aşamada kurulur | `FIN83.prep()` oda aşamasında parça parça (12 ms) hazırlar; minikler/noktalar Uint32 tampona; aşama 4 düz harita katmanları önceden (`MIPS83`) |
| Kapanış odası | gece | gündüz gök + güneş, açık siluet |

Ölçüm (headless 1600×900): başlangıç ~20–110 ms, kare çizimi sokak ~1,3 ms, mahalle ~2,3 ms, Boğaz ~3 ms, yükseliş ≤ 6,5 ms, dünya ~3,5 ms; konsol temiz.

Test arayüzü ekleri `window.fn81`: `h, fog, fogMax, cloudsDir, tapBonus, grains, animalsN, swapAt, swapped, initMs, longest, intro, houses2n, blk2`. Smoke: "3y-g) v83 final" (eski 3y-e v82 final bloğunun yerine).
