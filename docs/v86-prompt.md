# v86 şartnamesi — Oyun sonu: 4 fotoğraf + ayrıntılı final animasyonu

> **4. taslak (≥ 5000 sözcük).** Tarih: 2026-12-17. Tek oturumda, tek büyük değişiklik olarak uygulanır.
> **Kapsam:** final (`fn81Start`, `FIN83` hazırlığı, `photo84`), kapanış, Teşekkürler, smoke, belgeler.
> **Kapsam dışı:** ekonomi, kayıt biçimi, oda ve altın paket aşaması (`room80`), pencere çıkışı (`win83`).
> Bu belge "ne" ve "nasıl görünür/hissettirir"i birlikte tanımlar. Sayılar başlangıç değeridir; §13'teki ölçütleri tutturmak için ±%20 oynatılabilir, daha fazlası belgeye yazılır.

---

## 0. Kullanıcı ne istedi, biz ne yaptık

### 0.1 Kullanıcının sözleri
1. "1. foto mahalle, 2. foto uzaktan İstanbul, 3. foto Avrupa ve Türkiye, 4. foto dünya olsun demiştim."
2. "Mahalle yapısı İstanbul geneline küçüldüğünde alakasız kalıyor."
3. "Uzaktan İstanbul'u oynaması zor, az mama akıyor, sıkıcı. İmlecin olduğu yere çok daha fazla mama aksın."
4. "Dünya ve Avrupa haritalarında kedi ve köpekler görünmesin."
5. (Ekran görüntüsüyle) "Mahalle görselinden sonra animasyon attığım fotoğraftaki yere gitsin. **Yakından İstanbul'u oynamayalım.** Hâlâ neyi zorluyorsun?"
6. "Promtu detaylandır ve iyileştir, **özellikle final animasyonu**."

### 0.2 Ekteki görüntü = 2. fotoğrafın hedefi
- Boğaz ekranın ortasından yukarıdan aşağı akıyor; Haliç solda, Marmara altta.
- İki yaka ızgara sokaklı, krem ve kiremit bloklu şehir; yeşil parklar, köprüler, vapurlar.
- Üstte "İstanbul doyuyor · imleçle yön ver · Beslenen: …".
- Altın mama iki yakada büyük lekeler halinde yayılmış; üstünde küçük hayvan noktaları var.
- **Sahne aynen kalır. Değişen: ona nereden, nasıl gelindiği ve oynanışın keyfi.**

### 0.3 Kök neden: aşama sayısı yanlış
| v85 | Kod | Görüntü | Kullanıcının gözünde |
|---|---|---|---|
| 1 | `scene1` | bizim ev, sokak, kapılardan çıkan hayvanlar | **1. fotoğraf: mahalle** |
| 2 | `scene2` + `mahalle83` | Boğaz ızgarasının ×4 yakın kesiti; sokaktan **yakınlaşma kamerasıyla** (z 16→4) gelinir | **"yakından İstanbul"**: istenmiyor |
| 3 | `scene3` | ekteki görüntü | 2. fotoğraf |
| 4 | `sceneEU` | Avrupa ve Türkiye | 3. fotoğraf |
| 5 | `scene5` | dünya | 4. fotoğraf |

**Karar:**
- 2. aşama finalden tamamen çıkar.
- Finalde **hiç kamera yakınlaşması/uzaklaşması kalmaz.**
- Her fotoğraf kendi başına durur; aralarında aynı geçiş dili kullanılır (§3).

### 0.4 "Güncelleme göremedim"
- `main` hâlâ v78; çalışma `claude/wizardly-cerf-wfimtx` dalında. Site hangi daldan yayınlanıyor bilinmiyor.
- §15 doğrulaması yapılmadan iş bitmiş sayılmaz.

---

## 1. Finalin bütünü: hikâye ve his

**Hikâye:** "Kedimiz doydu → evimizi doyurduk → mahallemizi → şehrimizi → ülkemizi ve komşularımızı → bütün dünyayı. Herkes doydu."

**His hedefi:**
- Her fotoğraf **küçük bir zafer** gibi bitmeli: dolar, durur, "doydu" der, sonra geçer.
- Oyuncu imleci gezdirince mamanın **hemen ve bol** aktığını görmeli. Gecikme ya da "kıtlık" hissi olmamalı.
- Dokunmayan oyuncu da hiçbir aşamada takılmaz, final kendiliğinden ilerler.
- Ton: sıcak, sakin, gururlu. Telaş, parlama efekti, neon, emoji yok; pikseller net (yumuşatma yok, haritalar hariç).

### 1.1 Zaman çizelgesi (oynayan oyuncu, yaklaşık)
```
 0,0  oda: altın paket dökülür (mevcut, %40)            ~8 sn
 8    pencere çıkışı win83 + aşağı bakış (mevcut)         ~2,4 sn
10    1/4 MAHALLE (sokak)                                 15–25 sn
      └ bitiş anı "Mahalle doydu!" 1,0 sn
      └ geçiş 1,2 sn
~38   2/4 İSTANBUL                                        15–20 sn
      └ bitiş anı "İstanbul doydu!" 1,0 sn  └ geçiş 1,2 sn
~60   3/4 AVRUPA VE TÜRKİYE                              10–15 sn
      └ bitiş anı 1,0 sn  └ geçiş 1,2 sn
~78   4/4 DÜNYA                                          20–30 sn
      └ "Bütün dünya doydu!" altın çember 2,2 sn  └ geçiş 1,2 sn
~110  KAPANIŞ: aile fotoğrafı + "Herkes doydu."           11 sn
~121  Teşekkürler (jenerik)
```
- Dokunmayan oyuncu için tavanlar: mahalle 40 sn, İstanbul 42, Avrupa 38, dünya ~60. Toplam ~3,3 dk.
- 35 sn'den sonra her aşamada "yardım serpmesi" devreye girer (mevcut).

---

## 2. Aşama kimlikleri ve uyumluluk
- İç `stage` değerleri **1, 3, 4, 5**; 2 kullanılmaz.
- `go(2)` → `go(3)` (eski çağrılar bozulmaz).
- Görünen sıra: `VIS86={1:1,3:2,4:3,5:4}`.
- `skip()` bir basışta bir aşama: 1→3→4→5→kapanış. Bitiş anı (§3.1) atlanır, geçiş oynar.
- Sokak bitişi `if(fedS>=300||el>=40)go(2)` → `done86(3)` (§3.1).
- `S.fin81` yalnız ">0 → yenilemede bitiş ekranı" için okunur; değer kümesi değişse de eski kayıt uyumlu.
- Kayıt sürümü 53, anahtar `trading-idle-save`, yeni alan yok.

---

## 3. Geçiş dili (bütün finalde aynı)

Her aşama sonu üç parçadan oluşur: **bitiş anı → beyaz geçiş → yeni fotoğrafın açılışı.**

### 3.1 Bitiş anı ("…doydu!"), 1,0 sn — yeni
**Amaç:** aşamanın kazanıldığı hissedilsin; geçiş "kesildi" değil "tamamlandı" gibi gelsin.

| t (sn) | Ne olur |
|---|---|
| 0,00 | `step` mama üretimini durdurur; parçacıklar düşmeyi bitirir. Hayvanlar oynamaya devam eder. |
| 0,00–0,35 | Ekranın ortasında, HUD'un altında başlık belirir: **"Mahalle doydu!" / "İstanbul doydu!" / "Avrupa ve Türkiye doydu!"**. Inter 600, beyaz (#FFFFFF), koyu yarı saydam şerit (`rgba(11,16,36,.55)`, yükseklik 44 px CSS). Opaklık 0→1, 8 px aşağıdan yukarı kayma, `ease-out`. |
| 0,10–0,70 | Ekranda ~60 altın tane (2×2 piksel, `GOLD81`) yukarı doğru hafifçe saçılır ve söner. Merkez: aşamanın "kalbi" (mahalle: bizim ev kapısı, İstanbul: Boğaz ortası, Avrupa: İstanbul işareti). Parıltı/ışık halesi yok, yalnız piksel tane. |
| 0,35–1,00 | Başlık sabit. Hafif ses: `sfx2('coin')` ya da bir zil (mus81bell tonu, kısık). |
| 1,00 | §3.2 beyaz geçiş başlar; başlık geçişin beyazıyla birlikte söner. |

- **Tetik:** aşamanın kendi koşulu (doluluk ya da süre) sağlanınca `done86(next)` çağrılır. `done86` tek bir zamanlayıcı kurar; ikinci çağrı yok sayılır.
- **Atla:** bitiş anı oynamaz, doğrudan geçiş.
- **RM:** başlık var, tane yok, süre 0,6 sn.
- Dünyanın bitişi bu kalıbı kullanmaz; mevcut altın çember + "Bütün dünya doydu!" HUD'u kalır (§8.4).

### 3.2 Beyaz geçiş, 1,2 sn (`cutDraw`)
| k (0→1) | Ekran |
|---|---|
| 0,00–0,40 | Son kare (`SNAP`) donar; üstüne sıcak beyaz `rgba(255,250,240,a)`, `a = smoothstep(0,.4,k)`. |
| ~0,40 | Tam beyaz. **HUD metni ve aşama göstergesi bu anda değişir.** Müzik geçişi bu anda başlar. |
| 0,40–1,00 | Yeni sahne çizilir (canlı, `step` donuk), beyaz `1−smoothstep(.4,1,k)` ile açılır. |

- Geçiş süresince giriş (imleç) yok sayılır; `ptr.on=0`.
- RM: 0,6 sn siyah karartma (mevcut).
- **Hiçbir koşulda `zoomDraw` çağrılmaz.** `fn81.zoom` hep 1.

### 3.3 Yeni fotoğrafın açılışı ("ilk 2 saniye") — yeni
Beyazdan çıkan sahne boş başlamaz; oyuncuya nereye bakacağını söyler:
1. **Kalp noktası:** önceki aşamanın bu fotoğraftaki karşılığı (İstanbul'da bizim mahalle `C82`, Avrupa'da İstanbul, dünyada Avrupa) altınla başlar.
2. **Halka:** bu noktadan 2 halka yayılır. Altın, 2 px çizgi, r 0→48 px, 0,9 sn arayla, opaklık 1→0. Mevcut `ring` çizimi kullanılır.
3. **Konum yazısı:** noktanın hemen üstünde, 1,6 sn: "Evimiz" (İstanbul'da) / "İstanbul" (Avrupa'da). Inter 600, 11 px CSS, beyaz, koyu şerit; sonra söner.
4. Mama akışı **hemen** başlar: imleç ekrandaysa ilk karede.

---

## 4. 1/4 — Mahalle (sokak)

### 4.1 Görüntü (mevcut, korunur)
- `street81` yan kesit sokak, martılar, bizim ev ortada.
- Kapılardan çıkan hayvanlar (en çok 360).
- Sürekli mama (saniyede ~90 tane, `Q[1]`).
- Yalnız bizim ev altınla dolar (`homeFill`), dolunca kapıdan sokağa taşar.

### 4.2 Animasyon iyileştirmeleri
- **Mama yayı:**
  - mama evin kapısından imlece doğru yay çizerek uçar (`arc`);
  - imleç ekrandaysa tanelerin %70'i imlece ±18 px, kalanı aç hayvanlara gider;
  - her 6. tane 3×3 piksel "iri tane": bolluk hissi verir, sayıya dahil değildir.
- **Yeme anı:** mamaya ulaşan hayvan 0,4 sn eğilir (`eat` karesi), başının üstünde 1 sn kalp (`HEART81`) belirir. Kalp 10 px yükselerek söner.
- **Ev doluşu:**
  - pencereler alttan yukarı altınla dolar (mevcut);
  - `homeFill≥1` olunca kapıdan 0,2 sn'de bir mama fışkırır, sokağa yayılır (mevcut).
- **Bitiş:** `fedS ≥ 300` ya da 40 sn → `done86(3)`. Başlık "Mahalle doydu!", taneler bizim evin kapısından saçılır.

### 4.3 HUD
"1/4 · Mahalle — Mama kendiliğinden akıyor · imleçle yön ver".

---

## 5. 2/4 — Uzaktan İstanbul (ekteki görüntü)

### 5.1 Açılış (ilk 2 sn)
- Beyazdan çıkış: tam ekran `S3` (Boğaz + ızgara şehir), **sabit kamera**.
- Bizim mahalle: `HX3=gx81(S3.V,C82.lon)`, `HY3=gy81(S3.V,C82.lat)`.
  - `dep3(HX3,HY3,10,1)` → küçük altın leke;
  - mor ev işareti (5×3 px mor #6B4FB8 + altın nokta), 2 halka, "Evimiz" yazısı (§3.3).
- 60 hayvan noktası evin 40 px çevresinde beslenmiş (`fd=1`) başlar.
- Vapurlar 3–6, iskeleler arasında; meydanlar kapalı.

### 5.2 Hayvan noktaları
- 4200 nokta (RM 1400) rastgele karada (`!S3.water`). Mahalleden eşleme yok.
- Görünüş (mevcut): 3×2 piksel gövde, kürk rengi `FUR81`, koyu ayak.
- **Yeni:** aç nokta en yakın 30 px içindeki altına yürür (hız 10 px/sn, bugün rastgele 6 px/sn dolaşma). Mama dökülen yere hayvanların toplandığı görülür.
- Beslenen nokta 1 sn kalp (3 piksel kırmızı #FF5A6A), sonra `rest`: yerinde durur, ara ara kuyruk sallar (1 piksel).

### 5.3 Mama: imleç akışı (kullanıcının ana şikâyeti)
**Hedef his:** "İmleci nereye götürsem oraya şelale gibi mama akıyor."

- **Akış hızı:** imleç son 5 sn içinde hareket ettiyse her **0,03 sn**'de:
  - `dep3(ptr.x ± 6, ptr.y ± 6, r = 8–12, 1)`: zemine kalıcı altın;
  - **görünür tane yağmuru:** imlecin 22–30 px üstünden 5 tane (RM 1), 2×2 piksel `GOLD81`, dikey hız 80–110 px/sn, yatay ±8, ömür 0,25 sn, yere değince küçük sıçrama (1 piksel, 0,1 sn);
  - en yakın meydan (34 px içinde) açılır ve büyür (+1,4 r).
- **Mama kaynağı imleçte görünür:** imlecin üstünde küçük piksel **mama kepçesi/çuvalı** (12×10 piksel, kraft #C9A46A, ağız altın). Hareket yönüne 10° eğilir, ağzından taneler akar.
  - Sistem imleci kanvas üstünde gizlenmez; kepçe imlecin 18 px üstünde durur.
  - Dokunmatikte kepçe parmağın 40 px üstünde (parmak örtmesin).
  - İmleç 5 sn hareketsizse kepçe 0,4 sn'de söner.
- **İmleç yokken:**
  - meydanlar 0,9 sn'de bir sırayla açılır (16 meydan, en yakından uzağa);
  - açık meydan "fıskiye" gibi kendi çevresine altın yayar (mevcut);
  - vapurlar iskeleye vardıkça r 16 mama bırakır (mevcut).
- **Yayılma:** 10 Hz komşu büyüme (mevcut, `+.12·m`). Altın lekeler kenarlardan büyür, Boğaz'ı aşmaz.
- **Sudaki yansıma:** doluluk arttıkça Boğaz'da altın piksel pırıltısı (mevcut `S3.wp`) artar. Parıltı efekti değil, tek tek pikseller.

### 5.4 Bitiş
- `frac3 ≥ 0,70` ya da 42 sn → `done86(4)`.
- Başlık "İstanbul doydu!", taneler Boğaz'ın ortasından saçılır.

### 5.5 Sayaç ve HUD
- Sayaç: `T3 = 2e5 + frac3^1,2 × 1,55e7`; geriye gitmez.
- HUD: "2/4 · İstanbul — İstanbul doyuyor · imleçle yön ver".

---

## 6. 3/4 — Avrupa ve Türkiye

### 6.1 Görüntü (v85, korunur)
- `eu85`: okyanus #1C3C7E + 2×1 piksel dalga deseni, kara yeşil desen, Türkiye #6CB85C, kıyı çizgisi krem #D9CFB4, Türkiye sınırı #E6DCC6.
- Görünen alan ~ −6…48° D, 32…59° K. İngiltere, İspanya, İtalya, Yunanistan, Karadeniz ve Türkiye'nin tamamı görünür (1600×900 ve 667×375'te kontrol).
- **Hayvan noktası yok.**

### 6.2 Açılış
- İstanbul işareti (mor/altın).
- İstanbul'dan leke: `dep4(ist, 8 + 14·frac3, 1)`.
- 2 halka, "İstanbul" yazısı (§3.3).

### 6.3 Mama
- **İmleç akışı:** İstanbul'la aynı his. Her 0,03 sn `dep4(ptr ± 5, r 10–14, 1)`, 5 tane yağmuru, kepçe imleci.
- **Kendiliğinden serpme:**
  - 0,25–0,4 sn'de bir;
  - ilk 10 sn yalnız İstanbul'a 250 px içinden (Türkiye ve Balkanlar önce doyar), sonra her yerden;
  - serpilen yer 0,3 sn küçük bir altın "damla" düşüşüyle gösterilir: 6 tane, yukarıdan.
- **Yayılma:** 10 Hz komşu büyüme, kara hücresine göre hız `RN4` (0,1–0,32). Kıyılarda durur, denize geçmez.
- **Görünüş:** altın 4 tonlu karışık piksel (`GOLD81`), ızgara 3 px. Yeşil üzerinde kenarlar keskin.

### 6.4 Bitiş
- `frac4 ≥ 0,75` ya da 38 sn (RM 20) → `done86(5)`.
- Başlık "Avrupa ve Türkiye doydu!", taneler İstanbul'dan saçılır.

### 6.5 Sayaç ve HUD
- Sayaç: `1,6e7 → 1,8e8` (`frac4^1,2`).
- HUD: "3/4 · Avrupa ve Türkiye — doyuyor · imleçle yön ver".

---

## 7. 4/4 — Dünya

### 7.1 Görüntü (v85, korunur)
- Uzay #070A18 + yıldızlar (`FC.STARS`).
- Küre `GRr=min(W·0,22, H·0,30)`, eğik eksen 41°.
- Kara yeşil, Türkiye açık yeşil, buzullar, gölgeli kenar (`gpx` gölgelemesi).
- Atmosfer çizgisi: `rgba(70,110,170,.6)` 2 px halka; parlama yok.
- **Hayvan noktası çizilmez** (3600 nokta yalnız beslenme sayacı için, `fn81.g5a`).

### 7.2 Açılış
- Avrupa'daki altın küreye aynı yerinde aktarılır (v85).
- Küre İstanbul önde başlar (`rot=-29°`).
- 2 halka küre üzerinde İstanbul noktasından yayılır, küreyle kırpılır.

### 7.3 Dönüş ve etkileşim
- Kendiliğinden dönüş 0,22 rad/sn (RM yok).
- Sürükleme döndürür; bırakınca 0,6 sn'de kendiliğinden dönüşe yumuşak geri döner. Bugün anında geri dönüyor; yeni davranış ataletli.
- **İmleç akışı küre üstünde:** her 0,04 sn `g5burst(c,2)` + 3 tane yağmuru + kepçe imleci. Bugün %50 olasılıkla 1 tane var.
- İmleç uzaydayken kepçe görünür ama mama dökmez (taneler düşmez).

### 7.4 Kendiliğinden yayılma
- Mevcut 10 Hz büyüme, yalnız karada.
- 35 sn sonra rastgele kara noktalarına r 8 serpme (mevcut).

### 7.5 Doluluk halkası
- HUD'un altında 48 parçalı halka (mevcut). Dolu parçalar altın #FFC54D, boş #2A3350, 2×2 piksel.

### 7.6 Bitiş: "Bütün dünya doydu!"
| t (sn) | Ne olur |
|---|---|
| 0 | `frac5 ≥ 0,999` → karanın tamamı altın (`fillLand5`); başarım "dny"; zil `mus81bell`. |
| 0–0,9 | Kürenin çevresinde 160 parçalı altın çember çizilerek kapanır (mevcut). |
| 0–2,2 | HUD "Bütün dünya doydu!"; dönüş yavaşlar (0,22 → 0,08 rad/sn). |
| 2,2 | `startClose` → §3.2 beyaz geçiş → kapanış (§9). |

---

## 8. HUD ve aşama göstergesi

### 8.1 Yerleşim
- Mevcut HUD kutusu (`.hd78`): üst orta, koyu yuvarlak şerit.
- **Solda yeni gösterge:** 4 nokta + "n/4". Nokta 6 px; aralık 4 px.
  - Geçilen: dolu altın #FFC54D.
  - Şimdiki: dolu altın, 8 px.
  - Gelecek: 1 px çerçeve #5A6488.
- Sonra metin (beyaz, Inter 600), sonra "Beslenen: n" (altın).

### 8.2 Metinler
| Aşama | TR | EN |
|---|---|---|
| 1 | 1/4 · Mahalle — Mama kendiliğinden akıyor · imleçle yön ver | 1/4 · Neighborhood — Food flows by itself · steer with the pointer |
| 2 | 2/4 · İstanbul — İstanbul doyuyor · imleçle yön ver | 2/4 · Istanbul — Istanbul is eating · steer with the pointer |
| 3 | 3/4 · Avrupa ve Türkiye — doyuyor · imleçle yön ver | 3/4 · Europe and Türkiye — eating · steer with the pointer |
| 4 | 4/4 · Dünya — Bütün dünya doyuyor · sürükle: döndür | 4/4 · World — The whole world is eating · drag: spin |

| Bitiş başlığı | TR | EN |
|---|---|---|
| Mahalle | Mahalle doydu! | The neighborhood is fed! |
| İstanbul | İstanbul doydu! | Istanbul is fed! |
| Avrupa | Avrupa ve Türkiye doydu! | Europe and Türkiye are fed! |
| Konum yazısı | Evimiz / İstanbul | Our home / Istanbul |

- **Telefonda (yükseklik < 420 px):** yalnız "n/4 · ad" + Beslenen; uzun yönerge gizlenir.
- **Sayaç animasyonu:** "Beslenen" sayısı 0,15 yumuşatmayla artar (mevcut). Binlik ayırıcı dile göre (`nf`).
- Yeni CSS `<style id="v86">` bloğunda; `!important` yok.

### 8.3 Ekran yerleşimi kuralı
HUD, bitiş başlığı, konum yazısı ve doluluk halkası üst üste binmez:
- HUD üstte;
- halka HUD'un 14 px altında (`ringY`);
- bitiş başlığı ekranın %38 yüksekliğinde;
- konum yazısı noktanın 14 px üstünde, ekran dışına taşarsa altına alınır.

### 8.4 Atla düğmesi
Sağ altta (mevcut). Bitiş anında ve geçişte de çalışır: bekleyen geçişi hemen tamamlar.

---

## 9. Kapanış: "Herkes doydu." (ayrıntılı)

### 9.1 Görüntü
- `photo84`: sokak, gün batımı tonu (turuncu→mor gradyan); üç sıra oturan kedi/köpek, aralarında küçük mama yığınları.
- Ortada **bizim kedi ve Bobby** (×3 ölçek), aralarında altın dolu gümüş kap. Üstte yazı şeridi, krem çerçeve.
- **Yeni:** sağ üst köşede küçük piksel **güneş** (gün batımı turuncusu #FFB45E, r 6) yarısı ufukta. Pencerelerde 6–8 sıcak ışık (#FFD27A, 2×3 piksel).

### 9.2 Zaman çizelgesi (11 sn)
| t (sn) | Ne olur |
|---|---|
| 0,0–1,2 | Beyaz geçiş (§3.2): küreden fotoğrafa. Küre büyütme ve bulutlar **yok**. |
| 1,2–3,2 | Fotoğraf sakin; kalpler yerden yükselir (10 kalp, döngü 4 sn, mevcut). Kedi 1,5 sn'de bir göz kırpar (göz pikselleri 2 kare). Bobby'nin kuyruğu 2 kare sallanır (0,3 sn). |
| 3,2 | "Herkes doydu." belirir (`.ht79f.on`): 0,8 sn opaklık + 6 px yukarı kayma. |
| 6,2 | Alt satır "Teşekkürler." (`.on2`) belirir. |
| 6,2–11 | Fotoğraf çok yavaş (sn'de %0,4) yaklaşır: **"Ken Burns" hissi, en çok %2**. Bu bir kamera yakınlaşması değil, fotoğraf soluması; kesme diliyle çelişmez. RM'de yok. |
| 11 | `showEnd`: karartma %45, bitiş ekranı ("Tebrikler! Bütün dünyayı doyurdun!", madalya, istatistik), ardından Teşekkürler. |

### 9.3 Ses
- 'end' müziği beyaz geçişin tam beyaz anında (k 0,4) başlar.
- Dünyanın zili ile 'end' arasında en az 0,8 sn boşluk.

---

## 10. Teşekkürler (jenerik)
- v85'ten korunan:
  - RM'de de kayar;
  - pointerup/pointercancel/lostpointercapture/touchend/touchcancel/blur bırakır;
  - 1,2 sn olaysız sürükleme bırakılmış sayılır;
  - 0,9 sn sonra akış sürer;
  - `scrollTop` sıfırlanır.
- **Yeni:**
  - `visibilitychange` → `up()` + `C.last` sıfırlanır.
  - Tekerlek/iz dörtgeni bittikten 1,5 sn sonra akış başlar. Safari ataletli kaydırmada son `wheel` olayından sayılır.
- Kullanıcı yine "duruyor" derse sorulacaklar: cihaz/tarayıcı, kaydırma yolu, Ayarlar'daki sürüm.

---

## 11. Müzik, ses, RM, telefon, performans

### 11.1 Müzik ve ses
- Müzik dizisi `['','st','','bo','cl','gl']`: sokak 'st', İstanbul 'bo', Avrupa 'cl', dünya 'gl', kapanış 'end', jenerik 'cr'.
- Geçiş anında 1,5 sn çapraz geçiş (`mus81fade`).
- Bitiş anı sesi: hafif tek nota. Sesler genel ses ayarına uyar.

### 11.2 RM
- Bitiş anı tanesiz, 0,6 sn; geçiş 0,6 sn karartma; kepçe imleci var ama sallanmaz.
- Düşen tane 1/0,03 sn; hayvan noktası 1400; küre kendiliğinden dönmez; Ken Burns yok.

### 11.3 Telefon (667×375, 844×390)
- Ortalama kare < 16 ms, en uzun < 60 ms.
- Parçacık havuzu `CAP` (fps < 30 → ×0,6, mevcut).
- Kepçe parmağın 40 px üstünde; dokunma kalkınca imleç 5 sn canlı kalır.

### 11.4 Hazırlık (`FIN83`)
- Kalkan sahne işleri hazırlığı kısaltır (§12). `FIN83.ready` oda aşaması bitmeden hazır olmalı (ölçüt: 1600×900'de < 1 sn).

---

## 12. Kod temizliği (ölü kod)
Önce `grep -n` ile kullanım doğrulanır. Başka yerde kullanılan bırakılır.

| Parça | Not |
|---|---|
| `mahalle83`, `mahalle82`, FIN83 `c.S2` | yakın İstanbul |
| `scene2`, `stepM2`, `mini2`, `land2`, `dep2`, `G2`, `cov2`, `HM2`, `streams`, `fillH2` | `fracH` yalnız `fedS/40` |
| `zoomDraw`, `camAt`, `lay`, `LB`, `LMk`, `Z82` kullanımı | `get zoom()` → 1 |
| `scene4`, `LAY83`, `hAt`, `HK/HM`, `Z4`, `swp`, `fogMax`, `clouds`, `drawClose` küre büyütme | test API `cloudsDir/fogMax/swapped` kalkar |
| `FC.TEX/FOG`, `FC.MIP`, `FC.GB` | yalnız bunlar kullanıyorsa |
| `S3.mah`, `mahDiff`, `_md` | v84 ölçümü |

`C82`, `HEART81`, `ring`, `GOLD81`, `an81`, `FUR81` **kalır**.

---

## 13. Kabul ölçütleri (smoke `3y-i`, v86)

### 13.1 Akış ve geçiş
1. Final baştan (`__finGo`), her aşamada `skip()`. Görülen `stage` listesi tam `[1,3,4,5]`, sonra `phase==='close'`.
2. Dört geçişte (1→3, 3→4, 4→5, 5→kapanış) 150'şer kare `fn81.zoom===1`; ardışık kare renk farkı < 18; köşeler dolu.
3. **Bitiş anı:** atlamadan geçişte (`fn81.fill(n)` ile doldurup) başlık `.dn86` görünür, 0,8–1,3 sn sonra geçiş başlar; TR/EN metin doğru.

### 13.2 Mahalle
4. Sokakta saniyede 70–110 tane; dokunma ekstra vermez (mevcut testler).

### 13.3 İstanbul
5. Açılışta `C82` çevresi (r 12) altın > 0,6; "Evimiz" yazısı görünür; ilk 2 sn'de en az 1 halka.
6. İmleç 3 sn dolaşınca `frac` en az +0,08; 5 sn'de +0,15.
7. İmleç sabitken 1 sn içinde imlecin 20 px çevresi `g3 ≥ .6`; düşen tane ≥ 100/sn (`fn81.pour`).
8. Kepçe imleci imleç hareketinde görünür (`fn81.scoop===1`), 5 sn hareketsizlikte söner.
9. Aç hayvanlar mamaya yaklaşır: 3 sn içinde imleç çevresindeki (60 px) nokta sayısı artar.

### 13.4 Avrupa
10. Hayvan 0; başlangıç lekesi `frac3` ile büyür; ilk 10 sn serpmeleri İstanbul'a ≤ 250 px; imleçle 3 sn'de en az +0,10; denizde altın yok.

### 13.5 Dünya
11. Hayvan çizilmez; imleç küre üstündeyken 2 sn'de `frac5` artar; deniz altını 0; sürükleyip bırakınca dönüş ataletle geri gelir.

### 13.6 Kapanış
12. Küre büyütme yok (`zoom===1`); fotoğraf sıcak tonda; 3,2 sn'de "Herkes doydu.", 6,2 sn'de "Teşekkürler."; 11 sn'de bitiş ekranı.

### 13.7 HUD
13. Her aşamada "n/4" doğru; 667×375'te HUD tek satır, taşma yok; EN'de Türkçe karakterli kalan metin yok.

### 13.8 Teşekkürler
14. `visibilitychange` sonrası 3 sn içinde `cr81.y` artar; v85 kontrolleri geçer.

### 13.9 Genel
15. Konsol hatası yok; en uzun kare < 60 ms; `FIN83.ready` < 1 sn (1600×900).

### 13.10 Güncellenecek eski kontroller
| Yer | Değişiklik |
|---|---|
| v81e aşamalar (smoke ~575) | `go(2)` ve mahalle örtüsü (`cover`) kalkar; sokak → İstanbul |
| v80 final (~667) | `go(2)` → `go(3)`; ölçüt beslenen nokta > 0 |
| 3y-g (~941–945) | `z1` (z 16→4) ve `m1` (mahalle) kalkar; sokak→İstanbul kesme ölçülür |
| 3y-h (~958) | `mahDiff`, `houses2n` kalkar; `GRr` kalır |
| RM testi (~608) | aynı |

Smoke toplamı en az 312. `muzik81.js` ve `para-prestij.js` yeşil.

---

## 14. Uygulama sırası
1. **Akış iskeleti:** `go(2)→go(3)`, `skip`, frame'de yalnız `cutDraw`, `trn` 1,2 sn, `done86` + bitiş anı.
2. **İstanbul açılışı:** rastgele 4200 nokta, ev lekesi, halka, "Evimiz".
3. **Mama hissi:** 0,03 sn akış, tane yağmuru, kepçe imleci (üç haritada ortak `scoop86` çizimi), hayvanların mamaya yürümesi.
4. **Avrupa iyileştirmeleri:** başlangıç lekesi, yakın serpme, damla.
5. **Dünya:** imleç akışı, ataletli dönüş, bitiş yavaşlaması.
6. **Kapanış:** beyaz geçiş, güneş/pencere ışıkları, göz kırpma/kuyruk, Ken Burns.
7. **HUD göstergesi + çeviriler.**
8. **Ölü kod temizliği.** Her adımda betik sözdizimi denetimi + kısa headless final koşusu.
9. **Teşekkürler `visibilitychange`.**
10. **Smoke güncellemesi** + tam koşu.
11. **Ekran görüntüleri** `docs/tasarim/v86-ekran/` (1600×900):
    `1-mahalle`, `1b-mahalle-doydu`, `2-istanbul-acilis`, `3-istanbul-imlec` (kepçe + yağmur görünür), `4-avrupa-acilis`, `5-avrupa`, `6-dunya`, `7-dunya-doydu`, `8-kapanis`; telefon 667×375: `9-tel-istanbul`.
    Ayrıca bir **geçiş şeridi:** İstanbul→Avrupa geçişinden 6 kare yan yana, tek görsel.
12. **Belgeler:** `docs/tasarim/v86-tasarim.md`, CLAUDE.md v86 satırı, `ofis/karar-gunlugu.md`, `BUILD` öneki **v86**.
13. **Kayıt:** `araclar/surum.sh` (smoke geçmeden kaydetmez).

---

## 15. Yayın doğrulaması (zorunlu)
- Kullanıcıya:
  1. "Ayarlar'daki sürüm etiketi **v86 · …** ile başlamalı."
  2. "Değilse tam yenile (Cmd+Shift+R)."
  3. "Yine eskiyse site ana daldan (main, v78) yayınlanıyor. Birleştirmemi ister misin?"
- `main`'e birleştirme yalnız açık onayla.
- Ortam izin verirse yayındaki `BUILD` doğrudan okunur.

---

## 16. Riskler ve geri dönüş
| Risk | Önlem |
|---|---|
| Ölü kod silinirken kullanılan parça gider | §12 + `grep`; adım adım headless koşu |
| Bitiş anı + geçiş "yavaş" hissettirir | Bitiş anı 1,0 sn'yi geçmez; Atla her şeyi geçer; gerekirse 0,8 sn |
| Kepçe imleci telefonda parmağı/HUD'u örter | 40 px yukarı; HUD bölgesinde (üst 60 px) kepçe çizilmez |
| Hayvanların mamaya yürümesi 4200 noktada pahalı | En yakın altını 10 Hz ızgara örneklemesiyle bul (8 yön × 30 px), her karede değil |
| Ken Burns "yakınlaşma yok" kuralıyla çelişir | En çok %2, 5 sn; kullanıcı itiraz ederse kaldırılır (tek satır) |
| Smoke zamanlama oynaklığı | Final testlerinde koşul bekleme (sabit `W()` değil) |
| "1. foto mahalle" sokak değilse | Rapor sonunda tek cümleyle teyit istenir |

**Geri dönüş:** v85 commit `63ef375`; sorun çıkarsa `git revert` ile tek adımda.

---

## 17. Yapılmayacaklar
- Yakın İstanbul, yakınlaşma kamerası, bulutlu yükseliş geri gelmez. Sahne başka sahneye küçültülüp gömülmez.
- Avrupa ve dünyada hayvan çizilmez.
- Denge/para/kayıt değişmez.
- `!important`, glow, neon, parlama halesi, emoji, soluk renk yok.
- Rapor Türkçe, kısa: ne değişti + nasıl kontrol edilir.

---


## 18. Geçişlerin kare kare anlatımı (60 fps varsayımıyla)

Bu bölüm, geliştiricinin "beyaz geçiş" ve "bitiş anı" sözcüklerini kendi yorumuyla değil, aynı biçimde uygulaması için yazılmıştır. Kare numaraları 60 fps içindir. Daha düşük kare hızında aynı **süreler** korunur, kare sayısı değişir. Bütün zamanlamalar `performance.now()` farkıyla hesaplanır, kare sayarak değil.

### 18.1 Mahalle → İstanbul
| Kare | Zaman | Ekranda | Arka planda |
|---|---|---|---|
| 0 | 0,000 | Sokak; ev dolu, kapıdan mama fışkırıyor; `fedS` 300'e ulaştı | `done86(3)` çağrılır, `fin86={to:3,t0}` |
| 1–20 | 0,0–0,33 | "Mahalle doydu!" şeridi aşağıdan kayarak belirir; kapıdan 60 tane yukarı saçılır | Yeni mama üretimi durur; hayvanlar yemeye devam eder |
| 21–60 | 0,35–1,00 | Başlık sabit; taneler söner; hayvanların bir kısmı oturur (`sit` karesi) | Zil sesi 0,35'te |
| 60 | 1,00 | Son kare `SNAP`'e kopyalanır | `go(3)`: `trn={from:1,to:3,d:1200}`, İstanbul durumu kurulur ama `step` donuk |
| 61–84 | 1,00–1,40 | Sokak beyaza açılır; başlık da beyazın altında kalır | — |
| 84 | 1,40 | Tam beyaz | HUD "2/4 · İstanbul"; müzik 'st' → 'bo' çapraz geçişi başlar |
| 85–132 | 1,40–2,20 | İstanbul beyazdan çıkar; mor ev işareti ve küçük altın leke ilk görünen şeydir | — |
| 132 | 2,20 | Geçiş biter | `step` çalışır; halka 1 başlar, "Evimiz" yazısı belirir |
| 186 | 3,10 | Halka 2 başlar | İmleç ekrandaysa kepçe görünür, mama akar |
| 228 | 3,80 | "Evimiz" söner | Oyun tam olarak İstanbul'da |

### 18.2 İstanbul → Avrupa ve Türkiye
- **Kare 0:** `frac3 ≥ 0,70` olduğu kare. Bitiş anı başlığı "İstanbul doydu!" olur, taneler Boğaz'ın ortasından (`gx81(S3.V,29.0)`, `gy81(S3.V,41.035)`) saçılır. Vapurlar durmaz; bitiş anında da kıyılar arasında yüzmeye devam eder.
- **1,00 sn:** `SNAP`, `go(4)`. Avrupa haritası İstanbul'dan, `8+14·frac3` yarıçaplı lekeyle kurulur. Örneğin `frac3=0,72` ise r ≈ 18 px.
- **1,40 sn:** tam beyaz, HUD "3/4", müzik 'cl'.
- **2,20 sn:** Avrupa görünür. İstanbul işaretinden halka, üstünde "İstanbul" yazısı.
- **2,20–12,20 sn:** kendiliğinden serpme yalnız İstanbul'a yakın yerlere (Trakya, Anadolu'nun batısı, Bulgaristan, Yunanistan). Oyuncu altının "İstanbul'dan yayıldığını" görür.

### 18.3 Avrupa → Dünya
- **Kare 0:** `frac4 ≥ 0,75`. "Avrupa ve Türkiye doydu!".
- **1,00 sn:** `go(5)`: Avrupa ızgarasındaki altın kürenin hücrelerine aynı enlem/boylamda aktarılır (v85 kodu). Küre İstanbul önde.
- **1,40 sn:** tam beyaz, HUD "4/4 · Dünya", müzik 'gl'. Uzay zemini sahnede boyanır. Bir önceki karenin artığı (eski kanvas) **asla** görünmez; v85'te düzeltilen krem zemin hatası tekrar etmemeli.
- **2,20 sn:** küre görünür; Avrupa altın, kalan kara yeşil. Kürenin üstünde, İstanbul noktasından iki halka yayılır ve küre diskine kırpılır (halka uzaya taşmaz).

### 18.4 Dünya → Kapanış
- **Kare 0:** `frac5 ≥ 0,999` → `dny=1`, kara tamamen altın, zil.
- **0–0,9 sn:** altın çember kürenin çevresinde saat yönünde çizilerek kapanır (160 parça).
- **0–2,2 sn:** dönüş 0,22 → 0,08 rad/sn'ye `ease-out` ile yavaşlar; HUD "Bütün dünya doydu!".
- **2,2 sn:** `startClose`, `SNAP` (küre + çember), beyaz geçiş başlar.
- **2,6 sn:** tam beyaz, 'end' müziği başlar, HUD gizlenir.
- **3,4 sn:** aile fotoğrafı tam görünür; kalpler yükselmeye başlar.
- **5,4 sn:** "Herkes doydu." (kapanış saatinde 3,2).
- **8,4 sn:** "Teşekkürler." (6,2).
- **13,2 sn:** bitiş ekranı (11).

### 18.5 Atla ile geçişler
- Bitiş anı sırasında Atla: başlık hemen söner, geçiş hemen başlar (kalan bitiş süresi atlanır).
- Geçiş sırasında Atla: geçiş hemen tamamlanır (`trn` biter), yeni sahne tam görünür. Bir sonraki aşamaya **geçilmez**; bir basış = bir adım.
- Atla'ya hızlı art arda basma (5 kez/sn) kilitlenme yaratmaz. Her basış `skip()` sırasına girer, aynı karede en çok bir adım işlenir.

---

## 19. Piksel çizim ayrıntıları (yeni görseller)

Tüm yeni görseller bir kez `cnv81` ile önceden çizilir, karede yeniden üretilmez. Renkler master prompt paletinden. Kontur 1 piksel, koyu ama siyah değil (#2A2630).

### 19.1 Mama kepçesi / çuvalı (`scoop86`), 14×12 piksel
- Gövde kraft kâğıt torba: ana renk #C9A46A, gölge #A88350, açık #E3C68E. Sol üstten ışık.
- Ağız: üst kenar 2 piksel kıvrık, içi altın #FFC54D ve #E8A92E karışık 3 tane görünür.
- Ön yüzde küçük pati damgası (4×3 piksel, #8C6A3E).
- Eğim: hareket yönüne göre −10°…+10° arası, 3 ön çizim (−10, 0, +10). Döndürme karede yapılmaz.
- Ölçek: sanat pikselinin 1×'i. Ekranda HUD'la aynı netlikte görünür; telefonda da okunur (en az 14 CSS px).
- Tane çıkışı: ağzın orta noktasından; taneler önce 0,05 sn yatay hızla torbadan dökülür, sonra düşer.

### 19.2 Altın tane
- 2×2 piksel, `GOLD81` dört tondan biri. İri tane 3×3, üst sol pikseli açık ton #FFE08A.
- Gölge yok (uzaktan bakış). Sokakta yere değen tanenin 1 piksel gölgesi var (mevcut).

### 19.3 Halka
- 2 piksel kalınlık, altın #FFC54D. 48 nokta ile çizilir (daire değil, pikselli çember).
- Yarıçap 0→48 px, `ease-out` 0,9 sn; opaklık 1→0 son %40'ta.
- Arka plan koyuysa (uzay) aynı renk; açık zeminde (İstanbul krem bloklar) dış kenara 1 piksel #6E4600 kontur.

### 19.4 Konum yazısı ("Evimiz", "İstanbul")
- HTML değil kanvas metni değil: **HTML öğesi** (`.lb86`), kanvasın üstünde, kanvas koordinatından ekrana çevrilerek konumlanır. Böylece yazı net ve çevrilebilir.
- Koyu şerit `rgba(11,16,36,.7)`, yarıçap 6 px, iç boşluk 3×8 px, yazı 11 px Inter 600 beyaz.
- Altında 4 px aşağı bakan küçük üçgen ok, noktayı işaret eder.

### 19.5 Bitiş başlığı (`.dn86`)
- HTML öğesi, `#sk78` kutusunun içinde, yatayda ortada, %38 yükseklikte.
- Şerit: `rgba(11,16,36,.55)`, yarıçap 10 px, iç boşluk 10×22 px.
- Yazı: Inter 600, 26 px (telefonda 18 px), beyaz. Başında küçük altın kap simgesi (SVG, 18 px, #FFC54D). Emoji değil.
- Giriş: `transform: translateY(8px)` → 0, opaklık 0→1, 350 ms `cubic-bezier(.2,.8,.2,1)`. RM'de yalnız opaklık.

### 19.6 Aşama göstergesi
- 4 nokta HTML `<i>` öğeleri. Şimdiki nokta 8 px, ötekiler 6 px. Geçişte şimdiki nokta 200 ms'de büyür.
- "n/4" sayısı noktaların sağında, 12 px, altın.

### 19.7 Kapanış fotoğrafına eklenenler
- **Güneş:** sağ üstte, ufuk çizgisinin (sokağın arka evlerinin üstü) yarısı altında, r 6, #FFB45E. Çevresinde ışın ya da hale yok.
- **Pencere ışıkları:** arka evlerin pencerelerinden 6–8 tanesi #FFD27A ile dolar; `hs81` ile sabit seçilir (her açılışta aynı).
- **Göz kırpma:** kedinin göz pikselleri 2 kare (açık/kapalı), 1,5 sn'de bir 0,12 sn kapalı. Kırpma çizimi ayrı küçük kanvas olarak fotoğrafın üstüne bindirilir; fotoğraf yeniden çizilmez.
- **Kuyruk:** Bobby'nin kuyruğu 2 kare, 0,3 sn arayla.

---

## 20. Uç durumlar

| Durum | Beklenen davranış |
|---|---|
| Final sırasında pencere boyutu değişir (döndürme, tam ekran) | Kanvas oranı korunur (mevcut `fit`); sahneler önceden çizilmiş boyutta kalır, ölçeklenir. HUD ve başlık yeniden konumlanır. Aşama sıfırlanmaz. |
| Sekme gizlenir ve 1 dk sonra dönülür | `dt` en çok 0,05 sn (mevcut); geri dönüşte sıçrama yok. Bitiş anı ya da geçiş yarıdaysa kaldığı yerden sürer. |
| Final sırasında sayfa yenilenir | `S.fin81>0` → doğrudan bitiş ekranı (mevcut). Final tekrar oynatılmak istenirse bitiş ekranındaki "Jeneriği tekrar izle" yalnız jeneriği oynatır. |
| Final sırasında dil değiştirilir | Final dil menüsüne erişim vermez. Erişilirse HUD bir sonraki güncellemede yeni dilde yazılır (`hudK` sıfırlanır). |
| FPS < 30 | `CAP` havuzu ×0,6; tane yağmuru 5 → 3; hayvan yürüme güncellemesi 5 Hz. Mama miktarı (`dep`) **azalmaz**, yalnız görsel tane azalır. |
| İmleç kanvas dışına çıkar | `pointerleave` → `ptr.on=0`, kepçe 0,4 sn'de söner, kendiliğinden akış devralır. |
| Dokunmatik + fare birlikte | Son kullanılan giriş geçerli; kepçe konumu ona göre. |
| `FIN83` hazır değilken final başlar | Oda aşaması hazırlık bitene kadar sürer (mevcut bekleme). Hazırlık 5 sn'yi geçerse sahneler anında çizilir, bir kare takılma kabul edilir. Konsola hata yazılmaz. |
| Avrupa haritasında hiç kara hücresi yoksa (ölçüm hatası) | `landN4` en az 1; 38 sn'de kendiliğinden geçer; konsola tek uyarı. |
| Hareket azaltılmış ayarı final sırasında değişir | Final başlangıçtaki değeri kullanır (`RMf` sabit). |
| Altın kaplama (`html[data-gold]`) açık | Final görüntüsü etkilenmez; HUD rengi aynı. |

---

## 21. Test arayüzü (`window.fn81`) eklemeleri

Smoke ve elle test için kod şu alanları açar. Mevcut alanlar korunur, kaldırılanlar §12'de.

| Alan | Tür | Anlam |
|---|---|---|
| `seen` | dizi | Bu finalde görülen `stage` değerleri, sırayla, tekrarsız |
| `vis` | sayı | Görünen aşama numarası (1–4) |
| `done` | nesne/null | Bitiş anı sürüyorsa `{to, t}` |
| `pour` | sayı | Son 1 sn'de düşen görünür tane sayısı |
| `scoop` | 0/1 | Kepçe şu an görünüyor mu |
| `rings` | sayı | Ekrandaki halka sayısı |
| `label` | metin | Görünen konum yazısı ("" yoksa) |
| `frac3`, `frac4`, `frac5` | sayı | Aşama dolulukları |
| `homeAt` | [x,y] | İstanbul'da bizim mahallenin ekran konumu |
| `near(x,y,r)` | işlev | İstanbul'da (x,y) çevresindeki r içindeki nokta sayısı |
| `spin` | sayı | Kürenin anlık dönüş hızı |
| `fill(n)` | işlev | Aşamayı doldurur, bitiş anını tetikler (mevcut, bitiş anıyla) |

---

## 22. Elle test listesi (kullanıcı gözüyle, 1600×900 + telefon)

Uygulayan, smoke'tan ayrı olarak bu listeyi headless ekran görüntüleriyle tek tek doğrular. Her madde için bir ekran görüntüsü ya da ölçüm yazılır.

1. Oda aşamasında altın paket dökülüyor; %40'ta pencere açılıyor ve sokağa bakılıyor. **Hiçbir yerde haritaya yakınlaşma yok.**
2. Sokakta imleci sola götürünce mama sola uçuyor; ev pencereleri doluyor; hayvanlar kalp çıkarıyor.
3. "Mahalle doydu!" yazısı ekranın ortasında okunuyor, 1 sn kalıyor.
4. Beyaz geçiş: sokak hiçbir zaman küçülmüyor; beyazdan doğrudan ekteki İstanbul görüntüsü çıkıyor.
5. İstanbul'da ilk göze çarpan, mor ev işareti, halka ve "Evimiz" yazısı.
6. İmleç Kadıköy'e götürülüp 3 sn tutulunca orada büyük altın leke oluşuyor; kepçeden tane yağdığı görülüyor; çevredeki hayvan noktaları mamaya yürüyor.
7. İmleç bırakılınca meydanlar sırayla fıskiye gibi açılıyor; vapurlar iskelelere mama bırakıyor.
8. "İstanbul doydu!" ve beyaz geçiş; Avrupa haritası İstanbul'dan büyümüş lekeyle açılıyor; "İstanbul" yazısı.
9. Avrupa'da hiç kedi/köpek yok; altın kıyılarda duruyor, denize geçmiyor; ilk saniyelerde Türkiye ve Balkanlar doluyor.
10. "Avrupa ve Türkiye doydu!" ve geçiş; küre uzayda, Avrupa altın. Krem/beyaz zemin artığı yok.
11. Küre sürüklenince dönüyor, bırakınca yumuşakça kendiliğinden dönüşe geçiyor; imleç küre üstündeyken altın yayılıyor; hiç hayvan noktası yok.
12. "Bütün dünya doydu!", altın çember kapanıyor, dönüş yavaşlıyor.
13. Beyaz geçişle aile fotoğrafı; güneş, pencere ışıkları, kedi göz kırpıyor, Bobby kuyruk sallıyor; "Herkes doydu.", sonra "Teşekkürler.".
14. Bitiş ekranı ve Teşekkürler; jenerik elle kaydırılıp bırakılınca 1 sn içinde yeniden akıyor; sekme değiştirip dönünce de akıyor.
15. Aynı listeyi İngilizcede (HUD ve başlıklar İngilizce) ve telefon yatayında (667×375) tekrarla; HUD tek satır, kepçe parmağın üstünde.
16. Hareket azaltılmışta: geçişler karartma, tane az, küre dönmüyor, jenerik yine akıyor.

---

## 23. Belge ve rapor kalıbı

### 23.1 `docs/tasarim/v86-tasarim.md` içeriği
- Akış tablosu (4 fotoğraf + kapanış), her biri için ekran görüntüsü bağlantısı.
- Geçiş şeridi görseli.
- Ölçümler tablosu:
  - her aşamada imleçli/imleçsiz doluluk hızları;
  - kare süreleri (ortalama, en uzun);
  - `FIN83` hazırlık süresi (v85 ile karşılaştırmalı).
- Kaldırılan kod listesi ve satır sayısı farkı.
- Kullanıcı isteğinden koda izlenebilirlik: §0.1'deki her söz → hangi bölüm → hangi smoke kontrolü.

### 23.2 Kullanıcıya rapor (Türkçe, kısa)
1. Tek cümle: "Final artık 4 fotoğraf: mahalle → uzaktan İstanbul → Avrupa ve Türkiye → dünya; yakın İstanbul ve yakınlaşma tamamen kalktı."
2. Madde madde, oyuncunun göreceği değişiklikler (kod adı yok).
3. Ekran görüntüleri (İstanbul imleçli, Avrupa, dünya, kapanış).
4. Nasıl kontrol edilir: Ayarlar'da sürüm "v86", tam yenileme, gerekirse ana dala birleştirme sorusu.
5. Teyit sorusu: "1. fotoğraf olarak sokağı (evimiz ve komşular) tuttum; doğru mu?"

---


## 24. Ses tasarımı ayrıntısı

Finalin müziği `m81make/mus81` ile üretilir; v86 yeni parça yazmaz, mevcut parçaları aşamalara yeniden dağıtır ve birkaç kısa efekt ekler.

- **Sokak ('st'):** sakin, orta tempo. Mama yayı için tane başına ses **çalınmaz** (saniyede 90 tane gürültü olur). Yalnız ev ilk kez dolunca bir kez yumuşak `coin` sesi çalar.
- **İstanbul ('bo'):** biraz daha geniş tınılı parça. Vapur iskeleye vardığında kısa, kısık bir düdük: tek nota, 0,2 sn, ses düzeyi müziğin %40'ı. Aynı anda en çok bir vapur sesi; 3 sn içinde ikincisi çalınmaz.
- **Avrupa ('cl'):** v85'te bulut yükselişi için yazılmış parça. Tempo aynı; yalnız aşamaya taşınır.
- **Dünya ('gl'):** en geniş parça. Bitişte zil (`mus81bell`) çalar, müzik 1,5 sn'de kısılır.
- **Kapanış ('end') ve jenerik ('cr'):** mevcut.
- **Bitiş anı sesi:** üç aşamada (mahalle, İstanbul, Avrupa) aynı kısa motif: yükselen iki nota (do–sol), 0,35 sn, sinüs dalga, lowpass 3,2 kHz (v70 kuralı: kare/testere dalga yok).
- **Geçiş:** ses efekti yok. Müzik geçişi tam beyaz anında başlar, 1,5 sn çapraz geçiş.
- **Kepçe:** sessiz. Tane yağmuruna ses eklenmez.
- **Ses kapalıysa** (`S.set.mvol=0` ya da genel ses kapalı) hiçbir efekt çalmaz. `muzik81.js` denetimine "bitiş motifi kare/testere içermez" kontrolü eklenir.

## 25. Okunurluk ve erişilebilirlik

- **Kontrast:** HUD, bitiş başlığı ve konum yazısı koyu şerit üzerinde beyaz. Kontrast oranı en az 7:1. Altın sayaç (#FFC54D) koyu şeritte en az 4,5:1.
- **Yazı boyu:** masaüstünde HUD 15 px, başlık 26 px; telefonda HUD 12 px, başlık 18 px. Hiçbir metin 11 px'in altına inmez.
- **Ekran okuyucu:** `#sk78` kutusunda `aria-live="polite"` olan gizli bir öğe aşama değişiminde "Aşama 2/4: İstanbul" ve bitişte "İstanbul doydu" okur. Kanvas `aria-hidden`.
- **Klavye:** Atla düğmesi Tab ile odaklanır, Enter/Space ile çalışır. Esc final sırasında hiçbir şey yapmaz (yanlışlıkla çıkış olmasın). Ok tuşları dünyada küreyi döndürür (←/→ 0,3 rad); diğer aşamalarda imleç yerine geçmez.
- **Renk körlüğü:** altın ve yeşil ayrımı yalnız renkle değil desenle de yapılır. Altın 4 tonlu benekli, kara düz desenli; bu mevcut ve korunur.
- **Yanıp sönme:** saniyede 3'ten fazla yanıp sönen öğe yok. Halka ve tane sönmeleri yumuşak opaklık geçişi.

## 26. Performans bütçesi (aşama başına, 1600×900, orta dizüstü)

| Aşama | Çizim (ms/kare) | Güncelleme (ms/kare) | 10 Hz büyüme (ms) | Bellek (sahne kanvasları) |
|---|---|---|---|---|
| Mahalle | ≤ 3 | ≤ 2 (360 hayvan) | — | S1 + PH |
| İstanbul | ≤ 5 (4200 nokta tek tampon) | ≤ 3 (yürüme 10 Hz) | ≤ 6 | S3 + G3 |
| Avrupa | ≤ 2 (harita + G4 ölçek) | ≤ 1 | ≤ 4 (28 bin kara hücresi) | EU + G4 |
| Dünya | ≤ 6 (küre boyama dönüşte) | ≤ 1 | ≤ 5 | GLM + gpx |
| Kapanış | ≤ 2 | — | — | PH |

- Ölçüm `fn81.ms` (çizim+güncelleme ortalaması) ve `fn81.longest` ile yapılır, belgeye yazılır.
- 10 Hz büyüme kareye yayılmaz; tek karede yapılır. 6 ms'yi aşarsa satır satır iki kareye bölünür (İstanbul için hazır, yalnız gerekirse).
- Kaldırılan sahneler (S2, MIP, TEX/FOG, GB) toplam bellekte ~%30 azalma beklenir; belgeye ölçülen değer yazılır.
- Telefonda bütçeler ×2 kabul edilir; en uzun kare yine 60 ms'yi geçmemeli.

---

## Ek 0 — Gözden geçirme (taslak 3 → 4)
- Kare kare geçiş anlatımı (§18): kare numaraları, müzik/HUD değişim anları, Atla davranışı.
- Yeni piksel çizimlerin ölçü ve renkleri (§19): kepçe, tane, halka, konum yazısı, bitiş başlığı, gösterge, kapanış eklentileri.
- Uç durumlar tablosu (§20), test arayüzü alanları (§21), kullanıcı gözüyle elle test listesi (§22), belge ve rapor kalıbı (§23).
- Ses tasarımı (§24), okunurluk ve erişilebilirlik (§25), aşama başına performans bütçesi (§26).

## Ek A — Gözden geçirme (taslak 2 → 3)
1. **Final animasyonu sahne sahne yazıldı:** açılış (ilk 2 sn), oynanış, bitiş anı, geçiş; her biri zaman çizelgesiyle (§3–§9).
2. **"Bitiş anı" eklendi:** her fotoğraf "…doydu!" ile tamamlanıyor; geçiş kesinti gibi değil, ödül gibi (§3.1).
3. **"Açılış" eklendi:** beyazdan çıkan sahnede kalp noktası, halka ve konum yazısı; oyuncu nereye bakacağını biliyor. Sokak ile İstanbul arasındaki ölçek kopukluğu bununla kapanıyor (§3.3, §5.1).
4. **Mama hissi somutlaştı:** akış hızı, tane boyutu/hızı/ömrü, kepçe imleci, hayvanların mamaya yürümesi (§5.3, §5.2).
5. **Dünya:** ataletli sürükleme, imleç akışı, bitişte dönüşün yavaşlaması (§7).
6. **Kapanış:** küre büyütme/bulut kaldırıldı; fotoğrafa canlılık (göz kırpma, kuyruk, güneş, pencere ışıkları, %2 soluma), metin zamanları (§9).
7. **HUD:** tam TR/EN metin tablosu, telefon kısaltması, çakışma kuralı (§8).
8. **Ölçütler:** her yeni animasyon için ölçülebilir smoke kontrolü (§13).
9. **Riskler:** performans (hayvan yürümesi), Ken Burns ile kural çelişkisi, kepçe örtmesi (§16).

## Ek B — Gözden geçirme (taslak 1 → 2)
- Kök neden (sokak = mahalle) ve iç numaralandırma kararı.
- Kapanış küre büyütmesinin de yakınlaşma sayılması.
- Mama sayıları, n/4 göstergesi, eski smoke listesi, yayın doğrulaması, riskler.
