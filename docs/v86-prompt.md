# v86 şartnamesi — Oyun sonu: 4 fotoğraf + ayrıntılı final animasyonu

> **5. taslak (4. taslağın 4 katından uzun; %95'i final animasyonu).** Tarih: 2026-12-17. Uygulanmadı: yalnız şartname ve simülasyon. Uygulama §44'teki adımlarla, küçük kayıtlarla yapılır.
> **Hızlı başlangıç:** önce §49 (tek sayfalık özet).
> **Öncelik kuralı:** §0–§26 ilk tasarımdır. §27–§48 simülasyon, uzman turları ve ayrıntıdır. Bir sayı ya da davranış çeliştiğinde **sonraki bölüm geçerlidir**, özellikle §27.8 (simülasyon değişiklikleri), §31 (uzman kararları) ve §35 (`F86` sabitleri).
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
10    1/4 MAHALLE (sokak)                                 19–30 sn
      └ bitiş anı "Mahalle doydu!" 1,0 sn
      └ geçiş 1,2 sn
~33   2/4 İSTANBUL                                        15–28 sn
      └ bitiş anı "İstanbul doydu!" 1,0 sn  └ geçiş 1,2 sn
~51   3/4 AVRUPA VE TÜRKİYE                              13–19 sn
      └ bitiş anı 1,0 sn  └ geçiş 1,2 sn
~66   4/4 DÜNYA                                          21–33 sn
      └ "Bütün dünya doydu!" altın çember 2,2 sn  └ geçiş 1,2 sn
~91   KAPANIŞ: aile fotoğrafı + "Herkes doydu."           11 sn
~102  Teşekkürler (jenerik)   (hızlı oyuncu; saniye saniye §32)
```
- Dokunmayan oyuncu (simülasyon, §27, §32): mahalle 30 sn, İstanbul ~28, Avrupa ~19, dünya ~33; oda ve pencere hariç toplam ~131 sn. Güvenlik tavanları: 30 / 42 / 38 / 60.
- İstanbul ve dünyada 20 sn'den sonra "yardım serpmesi" devreye girer (v85'te 35 sn).

---

## 2. Aşama kimlikleri ve uyumluluk
- İç `stage` değerleri **1, 3, 4, 5**; 2 kullanılmaz.
- `go(2)` → `go(3)` (eski çağrılar bozulmaz).
- Görünen sıra: `VIS86={1:1,3:2,4:3,5:4}`.
- `skip()` bir basışta bir aşama: 1→3→4→5→kapanış. Atla'dan sonra bitiş anı (§3.1) oynamaz, geçiş oynar. Bitiş anında ve kesme sürerken Atla kapalıdır (§31.4).
- Sokak bitişi `if(fedS>=300||el>=40)go(2)` → `if((homeFill>=1&&fedS>=120)||el>=30)done86(3)` (§3.1, §27.8).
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
| 0,00–0,22 | Ekranın ortasında, HUD'un altında başlık belirir: **"Mahalle doydu!" / "İstanbul doydu!" / "Avrupa ve Türkiye doydu!"**. Krem levha #FFF3D6, koyu lacivert yazı #0F1745 (Inter 600), altında 2 px #D18E1C çizgi (§31.2). Opaklık 0→1, 12 px yukarıdan inerek, `ease-out`. |
| 0,10–0,70 | Ekranda ~60 altın tane (2×2 piksel, `GOLD81`) yukarı doğru hafifçe saçılır ve söner. Merkez: aşamanın "kalbi" (mahalle: bizim ev kapısı, İstanbul: Boğaz ortası, Avrupa: İstanbul işareti). Parıltı/ışık halesi yok, yalnız piksel tane. |
| 0,35–1,00 | Başlık sabit. Hafif ses: do–mi–sol arpeji, 3 × 110 ms, düzey 0,10 (§42). |
| 1,00 | §3.2 beyaz geçiş başlar; başlık geçişin beyazıyla birlikte söner. |

- **Tetik:** aşamanın kendi koşulu (doluluk ya da süre) sağlanınca `done86(next)` çağrılır. `done86` tek bir zamanlayıcı kurar; ikinci çağrı yok sayılır.
- **Atla:** bitiş anında kapalı. Atla'yla geçilen aşamada bitiş anı oynamaz.
- **RM:** başlık var, tane yok, süre 0,6 sn.
- Dünyanın bitişi bu kalıbı kullanmaz; mevcut altın çember + "Bütün dünya doydu!" HUD'u kalır (§8.4).

### 3.2 Beyaz geçiş, 1,2 sn (`cutDraw`)
| k (0→1) | Ekran |
|---|---|
| 0,00–0,29 | Son kare (`SNAP`) donar; üstüne sıcak beyaz #FFF8EC, `a = smoothstep(0,.29,k)` (0,35 sn). |
| 0,29–0,71 | Tam beyaz, 0,5 sn. **Sahne değişimi (`go`), HUD metni ve aşama göstergesi bu aralığın başında değişir.** Müzik geçişi burada başlar. |
| 0,71–1,00 | Yeni sahne çizilir (canlı, `step` donuk), beyaz `1−smoothstep(.71,1,k)` ile açılır (0,35 sn). |

v85 değerleri: #FFFAF0, %40 çıkış, beklemesiz %60 iniş. Neden değişti: §31.2 madde 6.

- Geçiş süresince giriş (imleç) yok sayılır; `ptr.on=0`.
- RM: krem #F2E6CC kesme, 1,6 sn (0,5 + 0,6 + 0,5); v85'teki 0,6 sn düz geçiş yerine (§31.6).
- **Hiçbir koşulda `zoomDraw` çağrılmaz.** `fn81.zoom` hep 1.

### 3.3 Yeni fotoğrafın açılışı ("ilk 2 saniye") — yeni
Beyazdan çıkan sahne boş başlamaz; oyuncuya nereye bakacağını söyler:
1. **Kalp noktası:** önceki aşamanın bu fotoğraftaki karşılığı (İstanbul'da bizim mahalle `C82`, Avrupa'da İstanbul, dünyada Avrupa) altınla başlar.
2. **Halka:** bu noktadan 3 halka yayılır, 0,25 sn arayla. Altın, 2 px çizgi, r 6→46 px, her biri 0,9 sn, büyüme `ease-out`, opaklık 1→0. Ayrı dizi `ring86` (yardım serpmesinin `ring` dizisiyle karışmaz, §48 madde 9).
3. **Konum yazısı:** noktanın hemen üstünde: 0,2 sn belirir, 1,4 sn durur, 0,4 sn söner. "Evimiz" (mahallede evin çatısında ve İstanbul'da işaretin üstünde, §43.5) / "İstanbul" (Avrupa'da). Dünyada yok. Inter 600, 11 px CSS, beyaz, koyu şerit.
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
- **Bitiş:** `homeFill ≥ 1 ve fedS ≥ 120` ya da 30 sn → `done86(3)` (§27.8). 20 sn'den sonra ev dolumu tabana çekilir (`homeFloor = (el−20)/10`), izleyen oyuncu da evin taştığını görür. Başlık "Mahalle doydu!", taneler bizim evin kapısından saçılır.

### 4.3 HUD
"1/4 · Mahalle — Mama kendiliğinden akıyor · imleçle yön ver".

---

## 5. 2/4 — Uzaktan İstanbul (ekteki görüntü)

### 5.1 Açılış (ilk 2 sn)
- Beyazdan çıkış: tam ekran `S3` (Boğaz + ızgara şehir), **sabit kamera**.
- Bizim mahalle: `HX3=gx81(S3.V,C82.lon)`, `HY3=gy81(S3.V,C82.lat)`.
  - `dep3(HX3,HY3,10,1)` → küçük altın leke;
  - mor ev işareti (5×3 px mor #6B4FB8 + altın nokta), 3 halka, "Evimiz" yazısı (§3.3).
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
  - meydanlar **0,6 sn**'de bir sırayla açılır (16 meydan, en yakından uzağa; v85 0,9);
  - açık meydan "fıskiye" gibi kendi çevresine altın yayar (mevcut);
  - vapurlar iskeleye vardıkça r 16 mama bırakır (mevcut).
- **Yayılma:** 10 Hz komşu büyüme, **`+.16·m`** (v85 `.12`). Altın lekeler kenarlardan büyür, Boğaz'ı aşmaz.
- **Yardım:** 20 sn'den sonra 0,18 sn'de bir rastgele karaya r 16 (v85 35 sn).
- **İpucu:** 8 sn hiç imleç hareketi yoksa bir kez, 2,5 sn: "İpucu: imleci şehrin üstünde gezdir" (§29.8, §45).
- **Su üstünde imleç:** tane yağmuru görünür, örtü boyanmaz; suya değen tane 1 piksel beyaz halka bırakır (§30.3).
- **Kare hızından bağımsız dökme:** `while(autoT<=0){autoT+=.03;dök()}`, en çok 4 tekrar (§48 madde 10).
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
- 3 halka, "İstanbul" yazısı (§3.3).

### 6.3 Mama
- **İmleç akışı:** İstanbul'la aynı his. Her 0,03 sn `dep4(ptr ± 5, r 10–14, 1)`, 5 tane yağmuru, kepçe imleci.
- **Kendiliğinden serpme:**
  - 0,25–0,4 sn'de bir;
  - ilk **5 sn** yalnız İstanbul'a 250 px içinden (Türkiye ve Balkanlar önce doyar), sonra her yerden (v85 10 sn; 10 sn izleyen oyuncuyu 20,9 sn'ye yavaşlatıyor, §27);
  - serpilen yer 0,3 sn küçük bir altın "damla" düşüşüyle gösterilir: 6 tane, yukarıdan.
- **Yayılma:** 10 Hz komşu büyüme, kara hücresine göre hız `RN4` (0,1–0,32). Kıyılarda durur, denize geçmez.
- **Görünüş:** altın 4 tonlu (`GOLD81`), ton hücrenin dolma yaşına göre: taze #FFE08A, olgun #FFC54D, eski #E8A92E, kenar #D18E1C (§31.2). Izgara 3 px. Örtü `ImageData` + yaş tamponu (§31.5). Yeşil üzerinde kenarlar keskin.
- **İstanbul işareti:** 3×3 mor #6B4FB8, 1 piksel krem kenar.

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
- 3 halka küre üzerinde İstanbul noktasından yayılır, küreyle kırpılır. Konum yazısı yok.

### 7.3 Dönüş ve etkileşim
- Kendiliğinden dönüş 0,22 rad/sn; açılışta 0,6 sn'de sıfırdan yumuşakça başlar. RM'de dönüş yok, küre İstanbul önde sabit; ←/→ ve sürükleme ataletsiz döndürür.
- Sürükleme döndürür; bırakınca atalet 0,6 sn'de %80 söner, sonra 0,4 sn'de 0,22 rad/sn'ye karışır. Hız ±6 rad/sn'ye kırpılır. Bugün anında geri dönüyor; yeni davranış ataletli.
- Dokunmatikte 120 ms / 6 px kuralı: hızlı hareket döndürür, durup gezinme döker (§45.2).
- Klavye ←/→ 0,3 rad döndürür.
- **İmleç akışı küre üstünde:** her 0,04 sn **`g5burst(c,3)`** + 3 tane yağmuru + kepçe imleci (§27.8). Bugün %50 olasılıkla 1 tane var.
- İmleç uzaydayken kepçe görünür ama mama dökmez (taneler düşmez).

### 7.4 Kendiliğinden yayılma
- Mevcut 10 Hz büyüme, yalnız karada.
- **20 sn** sonra 0,5 sn'de bir rastgele kara noktasına r 8 serpme (v85 35 sn).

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
- **Solda yeni gösterge:** 4 nokta + "n/4". Nokta 6 px; aralık 4 px. Gösterge bir `div`tir (`.st86`); `span` olursa `HS=querySelector('span')` sayaç metnini onun içine yazar (§48 madde 3).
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
Sağ altta (mevcut). Her aşamada 2 sn sonra etkinleşir. Bitiş anında ve kesme sürerken kapalıdır; iki basış arası en az 0,35 sn (§31.4, §34.12). Telefonda dokunma alanı ≥ 44 px ve `touchstart` yayılmaz (§45.4).

---

## 9. Kapanış: "Herkes doydu." (ayrıntılı)

### 9.1 Görüntü
- `photo84`: sokak, gün batımı tonu (turuncu→mor gradyan); üç sıra oturan kedi/köpek, aralarında küçük mama yığınları.
- Ortada **bizim kedi ve Bobby** (×3 ölçek), aralarında altın dolu gümüş kap. Üstte yazı şeridi, krem çerçeve.
- **Yeni:** sağ üst köşede küçük piksel **güneş** (gün batımı turuncusu #FFB45E, r 6) yarısı ufukta. Pencerelerde 6–8 sıcak ışık (#FFD27A, 2×3 piksel). Kedi, Bobby ve kap ayrı katmanda canlı çizilir (`PH.bg` + `PH.k`, §46.2).

### 9.2 Zaman çizelgesi (11 sn)
| t (sn) | Ne olur |
|---|---|
| 0,0–1,2 | Beyaz geçiş (§3.2): küreden fotoğrafa. Küre büyütme ve bulutlar **yok**. |
| 1,2–3,2 | Fotoğraf sakin; kalpler yerden yükselir (10 kalp, döngü 4 sn, mevcut). Kedi 1,5 sn'de bir göz kırpar (göz pikselleri 2 kare). Bobby'nin kuyruğu 2 kare sallanır (0,3 sn). |
| 3,2 | "Herkes doydu." belirir (`.ht79f.on`): 0,8 sn opaklık + 6 px yukarı kayma. |
| 6,2 | Alt satır "Teşekkürler." (`.on2`) belirir. |
| 6,2–9 | Fotoğraf **sabit**. Ken Burns (taslak 4'te %2 yakınlaşma) kaldırıldı: piksel sanatında satır kayması titreme yapıyor, "aile fotoğrafı kıpırdamaz" (§31.2, §41.9). Canlılık göz kırpma, kuyruk, kalpler ve tek bir pencerenin sönüp yanmasından gelir. |
| 9–11 | Karartma %0 → %45 (bitiş ekranı karartmasına sıçramadan bağlanır). |
| 11 | `showEnd`: karartma %45 (zaten ulaşıldı), bitiş ekranı ("Tebrikler! Bütün dünyayı doyurdun!", madalya, istatistik), ardından Teşekkürler. |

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
6. **Kapanış:** beyaz geçiş, güneş/pencere ışıkları, göz kırpma/kuyruk (Ken Burns yok, §31.2).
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
| Ken Burns "yakınlaşma yok" kuralıyla çelişir | Kaldırıldı (taslak 5, §31.2, §41.9); risk kapandı |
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
| 0 | 0,000 | Sokak; ev dolu, kapıdan mama fışkırıyor; `homeFill ≥ 1` ve `fedS` 120'ye ulaştı | `done86(3)` çağrılır, `fin86={to:3,t0}`; girdi ve Atla kapanır |
| 1–13 | 0,0–0,22 | "Mahalle doydu!" krem levhası 12 px yukarıdan inerek belirir; kapıdan 60 tane yukarı saçılır | Yeni mama üretimi durur; `step` çalışır, hayvanlar yemeye devam eder |
| 13–60 | 0,22–1,00 | Levha sabit; taneler söner; hayvanların bir kısmı oturur (`sit` karesi) | Arpej sesi 0,22'de (§42) |
| 60 | 1,00 | Son kare `SNAP`'e kopyalanır | `trn={from:1,to:3,d:1200}`; `step` donar |
| 61–81 | 1,00–1,35 | Sokak sıcak beyaza (#FFF8EC) açılır; levha beyazın altında kalır, 0,35 sn'de gizlenir | "fıs" sesi |
| 81 | 1,35 | Tam beyaz | `go(3)`: İstanbul durumu kurulur; HUD "2/4 · İstanbul"; müzik 'st' → 'bo' çapraz geçişi başlar |
| 81–111 | 1,35–1,85 | Beyaz bekler (0,5 sn) | — |
| 100 | 1,67 | (beyazın altında) ilk halka başlar | `ring86` |
| 111–132 | 1,85–2,20 | İstanbul beyazdan çıkar; mor ev işareti, altın leke ve ilk halka ilk görünenlerdir | — |
| 132 | 2,20 | Geçiş biter | `step` çalışır; girdi açılır; "Evimiz" yazısı belirmeye başlar, 2. halka |
| 147 | 2,45 | 3. halka | İmleç ekrandaysa kepçe görünür, mama akar |
| 252 | 4,20 | "Evimiz" sönmeye başlar | Atla etkinleşir (2 sn) |
| 276 | 4,60 | Yazı gitti | Oyun tam olarak İstanbul'da |

Kare numaraları taslak 5'in zamanlamasıyla (§3.2, §43.1) güncellendi. §18.2–§18.4 aynı kalıbı izler: bitiş anı 60 kare, beyaza çıkış 21, beyaz 30, iniş 21.

### 18.2 İstanbul → Avrupa ve Türkiye
- **Kare 0:** `frac3 ≥ 0,70` olduğu kare. Bitiş anı başlığı "İstanbul doydu!" olur, taneler Boğaz'ın ortasından (`gx81(S3.V,29.0)`, `gy81(S3.V,41.035)`) saçılır. Vapurlar durmaz; bitiş anında da kıyılar arasında yüzmeye devam eder.
- **1,00 sn:** `SNAP`. **1,35 sn** (tam beyaz): `go(4)`. Avrupa haritası İstanbul'dan, `8+14·frac3` yarıçaplı lekeyle kurulur. Örneğin `frac3=0,72` ise r ≈ 18 px.
- **1,35–1,85 sn:** beyaz bekler; HUD "3/4", müzik 'cl'.
- **2,20 sn:** Avrupa görünür. İstanbul işaretinden halka, üstünde "İstanbul" yazısı.
- **2,20–7,20 sn** (ilk 5 sn, §27.8): kendiliğinden serpme yalnız İstanbul'a yakın yerlere (Trakya, Anadolu'nun batısı, Bulgaristan, Yunanistan). Oyuncu altının "İstanbul'dan yayıldığını" görür.

### 18.3 Avrupa → Dünya
- **Kare 0:** `frac4 ≥ 0,75`. "Avrupa ve Türkiye doydu!".
- **1,35 sn** (tam beyaz): `go(5)`: Avrupa ızgarasındaki altın kürenin hücrelerine aynı enlem/boylamda aktarılır (v85 kodu). Küre İstanbul önde.
- **1,35–1,85 sn:** beyaz bekler; HUD "4/4 · Dünya", müzik 'gl'. Uzay zemini sahnede boyanır. Bir önceki karenin artığı (eski kanvas) **asla** görünmez; v85'te düzeltilen krem zemin hatası tekrar etmemeli.
- **2,20 sn:** küre görünür; Avrupa altın, kalan kara yeşil. Kürenin üstünde, İstanbul noktasından üç halka yayılır ve küre diskine kırpılır (halka uzaya taşmaz).

### 18.4 Dünya → Kapanış
- **Kare 0:** `frac5 ≥ 0,999` → `dny=1`, kara tamamen altın, zil.
- **0–0,9 sn:** altın çember kürenin çevresinde saat yönünde çizilerek kapanır (160 parça).
- **0–2,2 sn:** dönüş 0,22 → 0,08 rad/sn'ye `ease-out` ile yavaşlar; HUD "Bütün dünya doydu!".
- **2,2 sn:** `startClose`, `SNAP` (küre + çember), beyaz geçiş başlar.
- **2,55–3,05 sn:** tam beyaz; 'end' müziği başlar, HUD gizlenir.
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
- **Bitiş anı sesi:** üç aşamada (mahalle, İstanbul, Avrupa) aynı kısa motif: do–mi–sol arpeji, 3 × 110 ms (§42), sinüs dalga, lowpass 3,2 kHz (v70 kuralı: kare/testere dalga yok).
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

## 27. Simülasyon raporu (sayısal)

Bu bölüm şartnamedeki sayıların "kâğıt üstünde" değil, gerçek harita verisiyle sınanmış hâlidir.

**Yöntem:**
- Oyunun kendisinden (v85, 1600×900, sanat kanvası 800×450) dışa aktarılan gerçek veriler: İstanbul kara maskesi (400×225 hücre, 79 576 kara hücresi), 16 meydan, 6 vapur hattı, Avrupa kara maskesi (267×150 hücre, 28 305 kara hücresi), bizim mahallenin İstanbul'daki konumu (338,6 ; 301,5).
- Bu veriler üzerinde oyundaki büyüme kuralları (10 Hz komşu büyüme, meydan fıskiyeleri, vapur iskeleleri, imleç dökmesi, 35 sn yardımı) Node'da birebir çalıştırıldı.
- Her satır 5 farklı rastgele tohumla ortalama.
- Sokak ve dünya aşamaları ayrıca gerçek oyunda headless tarayıcıyla, hiç dokunmadan ve imleçle hızlı gezinerek ölçüldü.

Betikler depoda: `araclar/denge/final86/` (`ex.js` veri çıkarma, `sim.js` simülasyon, `tl.js` sokak/dünya ölçümü, `sonuc-*.txt` çıktılar, `OKU.md`). Oyunu değiştirmezler; `masks.json` her çalıştırmada yeniden üretilir.

### 27.1 Oyuncu modelleri
| Model | Tanım |
|---|---|
| **hızlı** | İmleç hep ekranda. Her 0,6 sn en yakın doymamış kara noktasını hedef seçer, saniyede 400 sanat pikseli hızla oraya gider (masaüstünde hızlı fare). |
| **rahat** | 4 sn gezinir, 4 sn bırakır. Hız 250 px/sn, hedef seçiminde rastgelelik (gezinerek bakan oyuncu). |
| **yok** | İmleç hiç ekranda değil (izleyen ya da telefonu masaya bırakan oyuncu). |

### 27.2 Uzaktan İstanbul: sürüm karşılaştırması
Sütunlar: 3, 5, 10, 20 sn'deki doluluk (`frac3`), %70'e ulaşma süresi (sn), saniyedeki imleç dökmesi.

| Sürüm | Oyuncu | 3 sn | 5 sn | 10 sn | 20 sn | Bitiş | Dökme/sn |
|---|---|---|---|---|---|---|---|
| v84 | hızlı | 0,023 | 0,054 | 0,184 | 0,539 | 26,8 | 6,8 |
| v84 | rahat | 0,023 | 0,054 | 0,164 | 0,415 | 32,5 | 3,3 |
| v84 | yok | 0,014 | 0,027 | 0,075 | 0,231 | 42,0 | 0 |
| v85 | hızlı | 0,073 | 0,145 | 0,357 | 0,682 | 19,4 | 20 |
| v85 | rahat | 0,065 | 0,114 | 0,242 | 0,570 | 25,1 | 10,6 |
| v85 | yok | 0,015 | 0,030 | 0,090 | 0,283 | 41,4 | 0 |
| v86 taslak | hızlı | 0,095 | 0,176 | 0,420 | (bitti) | 16,3 | 30 |
| v86 taslak | rahat | 0,082 | 0,131 | 0,265 | 0,588 | 25,3 | 15,8 |
| v86 taslak | yok | 0,018 | 0,034 | 0,094 | 0,289 | 41,4 | 0 |

**Okuma:**
- Kullanıcının "az mama akıyor, sıkıcı" dediği sürüm büyük olasılıkla v84'tü: hızlı oyuncu bile 27 sn'de bitiriyordu.
- v85 bunu 19,4 sn'ye, v86 taslağı 16,3 sn'ye indiriyor. Hızlı oyuncu hedefi (15–20 sn) tutuyor.
- **Sorun:** dokunmayan oyuncu hâlâ 41 sn bekliyor, 20 sn'de şehrin yalnız %29'u dolu. Bu, "sıkıcı" şikâyetinin ikinci yarısı. İzleyen oyuncu 20 sn boyunca neredeyse hiçbir şey olmayan bir harita görüyor.

### 27.3 Uzaktan İstanbul: dokunmayan oyuncu için seçenekler
| Seçenek | Oyuncu | 3 sn | 5 sn | 10 sn | 20 sn | Bitiş |
|---|---|---|---|---|---|---|
| v86 taslak | hızlı / rahat / yok | 0,095 / 0,082 / 0,018 | 0,176 / 0,131 / 0,034 | 0,420 / 0,265 / 0,094 | – / 0,588 / 0,289 | 16,3 / 25,3 / 41,4 |
| A: yardım 35 → 20 sn | hızlı / rahat / yok | aynı | aynı | aynı | – / 0,588 / 0,289 | 16,3 / 23,9 / **30,6** |
| B: meydan 0,9 → 0,6 sn | hızlı / rahat / yok | 0,096 / 0,083 / 0,019 | 0,178 / 0,135 / 0,038 | 0,426 / 0,276 / 0,111 | – / 0,608 / 0,319 | 16,3 / 24,6 / 40,9 |
| C: büyüme 0,12 → 0,16 | hızlı / rahat / yok | 0,107 / 0,091 / 0,021 | 0,202 / 0,155 / 0,042 | 0,462 / 0,323 / 0,123 | – / 0,661 / 0,369 | 15,5 / 21,7 / 37,5 |
| D: A+B | hızlı / rahat / yok | 0,096 / 0,083 / 0,019 | 0,178 / 0,135 / 0,038 | 0,426 / 0,276 / 0,111 | – / 0,608 / 0,319 | 16,3 / 23,4 / 30,2 |
| **E: A+B+C** | hızlı / rahat / yok | 0,109 / 0,093 / 0,023 | 0,205 / 0,159 / 0,047 | 0,464 / 0,334 / 0,147 | – / 0,661 / 0,404 | **15,3 / 21,5 / 27,9** |

**Karar: E.**
- Yardım serpmesi 20 sn'de başlar, meydanlar 0,6 sn'de bir açılır, komşu büyüme 0,16.
- Hızlı oyuncu 15 sn, rahat 21 sn, dokunmayan 28 sn.
- Üç oyuncu arasındaki fark korunuyor: imleç gerçekten işe yarıyor, ama izleyen de 28 sn'de geçiyor.
- §5.3 ve §5.4 bu değerlere göre güncellendi (§27.8).

### 27.4 Avrupa ve Türkiye
| Seçenek | Oyuncu | 3 sn | 5 sn | 10 sn | Bitiş (%75) |
|---|---|---|---|---|---|
| v85 | hızlı / rahat / yok | 0,139 / 0,100 / 0,025 | 0,274 / 0,195 / 0,068 | 0,653 / 0,491 / 0,301 | 11,8 / 14,4 / 17,9 |
| v86 taslak (yakın serpme 10 sn) | hızlı / rahat / yok | 0,164 / 0,123 / 0,028 | 0,309 / 0,226 / 0,072 | 0,640 / 0,493 / 0,274 | 12,4 / 16,6 / 20,9 |
| yakın serpme 5 sn | hızlı / rahat / yok | 0,164 / 0,123 / 0,028 | 0,309 / 0,226 / 0,072 | 0,672 / 0,499 / 0,284 | **11,4 / 15,7 / 19,3** |
| yakın serpme yok | hızlı / rahat / yok | 0,157 / 0,118 / 0,028 | 0,298 / 0,222 / 0,072 | 0,683 / 0,516 / 0,304 | 11,3 / 14,2 / 17,9 |

**Okuma:**
- "Önce İstanbul çevresine serp" fikri görsel olarak güzel, ama serpmeler üst üste binip boşa gidiyor; 10 sn sürerse dokunmayan oyuncuyu 3 sn yavaşlatıyor.
- **Karar: 5 sn.** Görsel anlam korunur (ilk 5 sn'de Trakya, Balkanlar ve batı Anadolu dolar), kayıp 1,4 sn.

İstanbul doluluğuna bağlı başlangıç lekesi (r = 8 + 14·frac3) süreyi hiç değiştirmiyor:

| frac3 | r | 3 sn | 5 sn | Bitiş |
|---|---|---|---|---|
| 0,30 | 12,2 | 0,026 | 0,070 | 20,9 |
| 0,50 | 15,0 | 0,027 | 0,071 | 20,9 |
| 0,72 | 18,1 | 0,028 | 0,072 | 20,9 |
| 0,90 | 20,6 | 0,030 | 0,074 | 20,9 |

Kural kalır, ama yalnız görsel bağ olarak.

### 27.5 Sokak ve dünya (gerçek oyunda ölçüm, v85)
| Aşama | Dokunmayan | Hızlı imleç | Not |
|---|---|---|---|
| Sokak (1/4) | 40,1 sn | 37,9 sn | İkisi de 40 sn süre sınırına takılıyor. `fedS ≥ 300` koşulu pratikte hiç tutmuyor. |
| Dünya (4/4) | 40,4 sn | 40,0 sn | İmleç küre üstünde gezinse de süre değişmiyor. Dünyayı yardım serpmesi (35 sn+) bitiriyor. |
| Kare süresi | ort. 2,3 ms, en uzun 30,7 ms | ort. 4,9 ms, en uzun 30,1 ms | Bütçe içinde. |

**Bu, şartnamenin en önemli yeni bulgusu.**
- İki aşamada oyuncunun imleci **hiçbir şeyi hızlandırmıyor.** Kullanıcının İstanbul için söylediği "sıkıcı" duygusu sokakta ve dünyada da var, ama henüz söylenmedi.
- Final toplamı (geçişler hariç) bugün: sokak 40 + İstanbul 16–41 + Avrupa 11–19 + dünya 40 ≈ **107–140 sn**. İmleç yalnız ortadaki iki aşamada fark yaratıyor.

**Karar (yeni, §4 ve §7'ye eklendi):**
- **Sokak bitişi:** `fedS ≥ 300 || el ≥ 40` → `(homeFill ≥ 1 && fedS ≥ 120) || el ≥ 30`.
  - İmleçle oynayan, ev dolduktan ve 120 hayvan doyduktan sonra geçer (tahmin ~18–22 sn).
  - Dokunmayan oyuncu 30 sn'de geçer.
  - Uygulamada ölçülür; hedef hızlı ≤ 22 sn, dokunmayan = 30 sn.
- **Dünya imleç gücü:**
  - küre üstünde 0,04 sn'de `g5burst(c,3)` (r 2 → 3);
  - yardım serpmesi 35 → 20 sn;
  - kendi büyüme hızı aynı.
  - Hedef: hızlı oyuncu ≤ 25 sn, dokunmayan ≤ 32 sn. Uygulamada headless ölçülür; tutmazsa r 4 denenir.

### 27.6 Toplam final süresi (simülasyon + karar sonrası tahmin)
| Bölüm | Hızlı | Rahat | Dokunmayan |
|---|---|---|---|
| Oda (altın paket %40) | ~8 | ~8 | ~8 |
| Pencere + aşağı bakış | 2,4 | 2,4 | 2,4 |
| 1/4 Sokak | ~20 | ~25 | 30 |
| Bitiş anı + kesme | 2,2 | 2,2 | 2,2 |
| 2/4 İstanbul | 15,3 | 21,5 | 27,9 |
| Bitiş anı + kesme | 2,2 | 2,2 | 2,2 |
| 3/4 Avrupa ve Türkiye | 11,4 | 15,7 | 19,3 |
| Bitiş anı + kesme | 2,2 | 2,2 | 2,2 |
| 4/4 Dünya | ~22 | ~27 | ~32 |
| Dünya doydu + kesme | 3,4 | 3,4 | 3,4 |
| Kapanış (bitiş ekranına kadar) | 11 | 11 | 11 |
| **Toplam** | **~100 sn (1 dk 40 sn)** | **~120 sn (2 dk)** | **~140 sn (2 dk 20 sn)** |

v85'te dokunmayan oyuncu yaklaşık 3 dk 40 sn bekliyordu (40+41+18+40 + geçişler + kapanış). v86 ile **~1 dk 20 sn kısalır.** Hızlı oyuncu da yaklaşık 1 dk kazanır.

### 27.7 Kesme geçişi renk sıçraması (önceki ölçümler)
- v84b'de mahalle → İstanbul kesmesi 900 ms iken ardışık kare ortalama renk farkı 17,2 (sınır 18, sınırda); 1200 ms'de 13,6.
- v85'te İstanbul → Avrupa 13,5.
- v86'da bütün kesmeler 1200 ms; beklenen değer 12–15.
- Kapanış kesmesi (küre → sıcak fotoğraf) en büyük renk değişimi. Uzay koyu, fotoğraf turuncu; tahmini 16. Sınıra yakın olduğu için kapanış kesmesinde beyaz evresi 0,4 → 0,45 yapılabilir. Uygulamada ölçülür.

### 27.8 Simülasyonun şartnameye etkisi (değişiklik listesi)
| Bölüm | Eski | Yeni |
|---|---|---|
| §4.2 sokak bitişi | `fedS ≥ 300` ya da 40 sn | `homeFill ≥ 1 ve fedS ≥ 120` ya da 30 sn |
| §5.3 meydanlar | 0,9 sn | 0,6 sn |
| §5.3 yardım | 35 sn | 20 sn (0,18 sn'de r 16) |
| §5.3 büyüme | 0,12·m | 0,16·m |
| §5.4 süre tavanı | 42 sn | 42 sn (pratikte ≤ 30) |
| §6.3 yakın serpme | 10 sn | 5 sn |
| §7.3 küre imleç | `g5burst(c,2)` | `g5burst(c,3)` |
| §7.4 dünya yardımı | 35 sn | 20 sn |
| §9.2 Ken Burns | %2 | kaldırıldı (§28.9: piksel titremesi) |
| §1.1 süre tablosu | ~1,5 / ~3,3 dk | ~1,5 dk (hızlı) / ~2,2 dk (dokunmayan); saniye saniye §32.12 |

Bu değişiklikler §4–§9'daki sayılara işlendi; çelişki olursa **§27.8 geçerlidir**.

---

## 28. Kuru uygulama simülasyonu (şartname adım adım "uygulanmış gibi")

Bu bölüm, şartnamenin koda dökülürken nerelerde takılacağını önceden görmek için yazıldı. Her adımda:
- **(a)** bugünkü kod (v85, `index.html`);
- **(b)** önerilen değişikliğin taslak kodu;
- **(c)** simülasyonda bulunan sorun ve karar.

Taslak kodlar **örnektir**; isim ve satırlar uygulamada `grep -n` ile doğrulanır. Burada yazılan hiçbir şey oyuna uygulanmadı. Bu bölüm yalnız şartnameyi sınamak içindir.

### 28.1 Adım 1 — Aşama iskeleti

**(a) Bugün:**
```
const go=n=>{if(stage>=n)return;const was=stage;stage=n;st0=performance.now();save81(n);ptr.on=0;
  try{mus81(['','st','st','bo','cl','gl'][n])}catch(e){}
  if(was>=1){trn={from:was,to:n,t0:st0,d:RMf?600:n>=3?1200:2400};if(!RMf){...SNAP...}}
  ...
  if(n===2){/* mahalle eşlemesi */}
  if(n===3){/* mahalle → Boğaz eşlemesi */}
  if(n===4){/* Avrupa başlangıcı */}
  if(n===5){/* Avrupa → küre aktarımı */}}
```

**(b) Taslak:**
```
const MUS86=['','st','','bo','cl','gl'],VIS86={1:1,3:2,4:3,5:4},seen=[];
const go=n=>{if(n===2)n=3;                    // v86: yakın İstanbul yok
  if(stage>=n)return;const was=stage;stage=n;st0=performance.now();save81(n);ptr.on=0;seen.push(n);
  if(was>=1){trn={from:was,to:n,t0:st0,d:RMf?600:1200,mus:MUS86[n],hud:0};
    if(!RMf){if(!SNAP)SNAP=cnv81(W,H);SNAP[1].clearRect(0,0,W,H);SNAP[1].drawImage(AC,0,0)}}
  else{try{mus81(MUS86[n])}catch(e){}}
  fedS=0;lng=0;if(was>=1)intro=0;np=0;hearts.length=0;ring.length=0;
  if(n===3)enter3(); if(n===4)enter4(); if(n===5)enter5()};
```

- Müzik ve HUD değişimi, kesmenin tam beyaz anına (k = 0,4) ertelenir. `frame` içinde:
```
if(trn&&!trn.hud&&(now-trn.t0)/trn.d>=.4){trn.hud=1;try{mus81(trn.mus)}catch(e){}hudK='';hud()}
```
- RM'de karartmanın ortasında (k = 0,5) aynı iş yapılır.

**(c) Simülasyonda bulunanlar:**
1. `go` içindeki `np=0` (parçacıkları silmek) bugün yalnız `n<=3` için çalışıyor. v86'da her geçişte çalışmalı. Yoksa Avrupa'nın yağan taneleri dünyanın ilk karesinde havada asılı görünür (SNAP alındıktan sonra silinmeleri sorun değil, çünkü eski kare zaten SNAP'te).
2. `ring` dizisi bugün yalnız 2. aşamada kullanılıyor. Açılış halkaları için genel hale gelir; geçişte temizlenmezse eski aşamanın halkası yeni sahnede kalır. Karar: `ring.length=0`.
3. `seen` dizisi testler için. `fn81.seen` ile açılır.
4. `trn.d` her zaman 1200. Ancak `drawIntro` bitişinde `st0=now` atanıyor; ilk aşamada `trn` yok. Doğru.
5. `skip()` bugün `go(stage+1)` yapıyor. `stage===1` için `go(2)`, yönlendirmeyle `go(3)` olur, sorun yok. Ama okunurluk için açık eşleme yazılır:
```
const NEXT86={1:3,3:4,4:5};
function skip(){if(phase==='play'){if(fin86){fin86.t0=-1e9;return}      // bitiş anını hemen bitir
  if(trn&&!RMf){trn.t0=performance.now()-trn.d;return}                 // geçişi hemen bitir
  if(NEXT86[stage]){go(NEXT86[stage]);return}startClose(true);return}
 if(phase==='close'&&!endShown){tc=99;showEnd()}}
```
6. **Sorun:** "Atla" geçiş sırasında basılınca `trn.t0` geriye alınıyor, ama `trn.hud` henüz 0 ise müzik değişimi atlanabilir. Karar: `frame` içindeki kontrol `k>=.4` olduğundan, `t0` geriye alınınca k ≥ 1 olur ve aynı karede `hud` işi yapılır, sonra `trn=null`. Sıra: önce hud/müzik kontrolü, sonra `trn` sonlandırma. Şartnameye not edildi (§18.5).

### 28.2 Adım 2 — Bitiş anı (`done86`)

**(b) Taslak:**
```
let fin86=null;                                  // {to,t0,cx,cy,txt}
const DN86={3:L('Mahalle doydu!'),4:L('İstanbul doydu!'),5:L('Avrupa ve Türkiye doydu!')};
const done86=(to)=>{if(fin86||trn||phase!=='play')return;
  const c=to===3?[S1.home.door[0],S1.home.door[1]-6]:to===4?[gx81(S3.V,29.0),gy81(S3.V,41.035)]:[EU.ist[0],EU.ist[1]];
  fin86={to,t0:performance.now(),cx:c[0],cy:c[1]};DN.textContent=DN86[to];DN.classList.add('on');
  if(!RMf)for(let i=0;i<60;i++){const a=R(-2.6,-.5),v=R(30,80);pAdd(c[0],c[1],Math.cos(a)*v,Math.sin(a)*v,0,R(.4,.7),0,1)}
  try{sfx86done()}catch(e){}live86('done',to)};
```
- `step` içinde: `if(fin86){if(performance.now()-fin86.t0>=(RMf?600:1000)){const n=fin86.to;fin86=null;DN.classList.remove('on');go(n)}}`
- Mama üretim blokları `if(phase==='play'&&!trn&&!fin86)` koşuluna alınır. Hayvanlar ve büyüme (10 Hz) sürer: bitiş anında altın yayılmaya devam eder, oyuncu "doluyor" görür.

**(c) Bulunanlar:**
1. `done86` üç yerden çağrılır (sokak, İstanbul, Avrupa koşulları). Her karede koşul doğru olduğundan çağrı tekrarlanır; `if(fin86)return` korur.
2. **Sorun:** bitiş anında 10 Hz büyüme sürünce `frac3` 0,70'ten 0,72'ye çıkar. Avrupa başlangıç lekesi `frac3`'e bağlı olduğundan 1 sn fark eder. Etkisi görsel ve küçük (simülasyon C: r 12 → 20 değişimi Avrupa süresini değiştirmiyor). Kabul.
3. **Sorun:** `DN` öğesi (`.dn86`) `#sk78` kutusunda HTML. Kutunun `innerHTML` şablonuna eklenmeli (`box.innerHTML=...`). Bugünkü şablon `.hd78`, `.ht79f`, `.bl79`, `.sk78b` içeriyor; yeni öğe `.ht79f`'den önce gelir ki kapanış metni üstte kalsın.
4. **Sorun:** dünya için `done86` kullanılmıyor. `dny` akışı mevcut. `startClose` çağrısı 2,2 sn sonra (mevcut `now-dnyT>2200`). Doğru.
5. **Sorun:** Atla ile bitiş anı geçilirse `fin86.t0=-1e9` → sonraki `step`'te `go(n)`. Ancak `step` kesme sırasında donuk (`if(trn&&!RMf)return`), bitiş anı ise kesmeden önce. Sorun yok.

### 28.3 Adım 3 — Beyaz kesme (bugünkü `cutDraw` yeterli mi?)

**(a) Bugün:**
```
function cutDraw(now,sc){const k=...;zoomZ=1;x.setTransform(1,0,0,1,0,0);
  if(k<.4){x.drawImage(SNAP[0],0,0);x.fillStyle=`rgba(255,250,240,${sst(0,.4,k)})`}
  else{sc&&sc(now);x.fillStyle=`rgba(255,250,240,${1-sst(.4,1,k)})`}x.fillRect(0,0,W,H)}
```

**(c) Bulunanlar:**
1. `sc(now)` yeni sahneyi çizerken sahne kendi arka planını tam boyamalı. v85'te dünya sahnesi yıldızları saydam kanvasa çiziyordu; eski kare altta kalıp krem zemin oluştu (v85'te düzeltildi). Kural: **her sahne fonksiyonu ilk iş olarak tüm ekranı opak boyar.** `scene1` (S1.c opak), `scene3` (S3.c opak), `sceneEU` (EU.c opak), `scene5` (v85'te #070A18 eklendi). Kapanış `drawClose` (FC.PH opak). Kontrol listesine eklendi.
2. **Sorun:** `x0.drawImage(AC,...)` görünen kanvasa kopyalıyor; AC saydam piksel bırakırsa görünen kanvasın eski içeriği kalır. Önlem: `frame` başında `x.clearRect` var, sahneler opak. Ek önlem: `x0` kopyalamadan önce `x0.fillStyle='#070A18';x0.fillRect(...)` yapılmaz (pahalı değil ama gereksiz). Sahne opaklığı yeterli.
3. **Sorun:** `zoomZ=1` atanıyor ama `zoomDraw` silindiğinde `zoomZ` değişkeni yalnız test için kalıyor. Karar: `get zoom(){return 1}` ve `zoomZ` silinir. Test "zoom hep 1" doğal olarak geçer. Asıl ölçüt renk farkı ve `seen` listesidir.
4. **Kapanış kesmesi:** `startClose` → `SNAP` + `trnC={t0,d:1200}`. `drawClose` başında `if(trnC&&k<1)cutDraw2(now,()=>photo(now))`. Ayrı küçük fonksiyon ya da `cutDraw`'a sahne fonksiyonu verilerek yapılır. `tc` zamanlayıcısı (3,2/6,2/11) kesme bitince değil, `startClose` anında başlar. Yani kesme süresi 1,2 sn, metin 3,2'de; arada 2 sn sakin fotoğraf. §18.4 tablosu buna göre düzeltildi: "Herkes doydu." kapanış saatinin 3,2 sn'sinde, kesmenin bitiminden 2 sn sonra.

### 28.4 Adım 4 — İstanbul girişi (`enter3`)

**(a) Bugün (`go(3)` içinde):**
- mahalle hayvanlarını `toB` ile Boğaz'a eşler;
- mahalle örtüsünü g3'e aktarır;
- `dep3(bx+(HM2[0]-W/2)/4, ...)`;
- `paint3`;
- kalan noktaları rastgele doldurur;
- vapurları kurar.

**(b) Taslak:**
```
const HX3=gx81(S3.V,C82.lon),HY3=gy81(S3.V,C82.lat);
function enter3(){animals.length=0;piles.length=0;dots.length=0;
  dep3(HX3,HY3,10,1);paint3();
  const NG=RMf?1400:4200;let q=0;while(dots.length<NG&&q<NG*30){q++;const X=R(2,W-2),Y=R(2,H-2);if(S3.water(X,Y))continue;dots.push(dot3(X,Y))}
  dots.sort((a,b)=>Math.hypot(a.x-HX3,a.y-HY3)-Math.hypot(b.x-HX3,b.y-HY3));for(let i=0;i<60;i++){dots[i].fd=1;dots[i].ht=0}
  S3.ferries.forEach((f,q)=>ferries.push({...}));
  ring.push({x:HX3,y:HY3,r:0,t:0},{x:HX3,y:HY3,r:0,t:-.9});label86(L('Evimiz'),HX3,HY3,1600)}
```

**(c) Bulunanlar:**
1. `dots.sort` 4200 öğe: 1 kez, ~2 ms. Kabul.
2. **Sorun:** en yakın 60 nokta evin "40 px çevresinde" olmayabilir. Rastgele dağılımda 40 px yarıçaplı dairede beklenen nokta sayısı 4200 × (π·40² / kara alanı ≈ 318 bin px²) ≈ 66. Yeterli; ama bizim mahalle kıyıya yakınsa (Beyoğlu, `C82`) daire yarısı denizde kalır, yaklaşık 33 nokta düşer. Karar: "en yakın 60 nokta" kuralı kalsın; yarıçap tutmayabilir ama sayı tutar. §5.1 metni "en yakın 60 nokta" diye düzeltildi.
3. **Sorun:** "Evimiz" konum yazısı HTML öğesi. Kanvas koordinatı (sanat pikseli) → ekran: `cv.getBoundingClientRect()` ile `left + X/W*width`. Pencere yeniden boyutlanırsa konum güncellenmeli. Karar: `label86` her karede değil, 500 ms'de bir ve `resize` olayında konumlanır.
4. **Sorun:** `HM2` artık yok. `scene3` içindeki mor ev işareti `HM2`'ye bağlı (`gx81(S3.V,C82.lon)+(HM2[0]-W/2)/4`). Doğrudan `HX3/HY3` kullanılır. Yoksa `HM2` tanımsız hatası verir. Ölü kod temizliğinde **en çok kırılacak yer burası**; kontrol listesine yazıldı.

### 28.5 Adım 5 — Mama akışı ve kepçe

**(b) Taslak (ortak):**
```
const POUR86={3:{pI:.03,r:[8,12],j:6},4:{pI:.03,r:[10,14],j:5},5:{pI:.04}};
let pourN=0,pourT0=0,pourRate=0,scoopA=0,scoopAng=0;
function pour86(now,dt,live){const c=POUR86[stage];if(!c)return;scoopA=Math.max(0,Math.min(1,scoopA+(live?dt/.15:-dt/.4)));if(!live)return;
  autoT-=dt;while(autoT<=0){autoT+=c.pI;
    if(stage===3){dep3(ptr.x+R(-c.j,c.j),ptr.y+R(-c.j,c.j),R(c.r[0],c.r[1]),1);openNearSquare(ptr)}
    else if(stage===4){dep4(ptr.x+R(-c.j,c.j),ptr.y+R(-c.j,c.j),R(c.r[0],c.r[1]),1)}
    else if(stage===5&&!drag){const g=g5cell(ptr.x,ptr.y);if(g>=0)g5burst(g,2);else break}
    const n=RMf?1:stage===5?3:5;for(let i=0;i<n;i++){pAdd(ptr.x+R(-7,7),ptr.y-R(22,30),R(-8,8),R(80,110),0,.25,0,1);pourN++}}}
```
- `autoT` artık `while` döngüsüyle çalışır: 30 Hz'den düşük kare hızında da saniyede 33 dökme olur. Bugünkü `if(autoT<=0){autoT=.04}` kare başına en çok bir dökme yapıyor; 30 fps'te hız yarıya iner. **Simülasyonda bulunan gerçek hata:** telefonda mama yarı hızda akıyor.
- `while` döngüsü bir karede en çok 6 tur (`dt` 0,05 sn sınırı / 0,03 ≈ 1,7; güvenlik için 6).

**Kepçe çizimi:**
```
const SCOOP86=[-10,0,10].map(a=>drawScoop(a));            // önceden 3 açı
function drawScoop86(){if(scoopA<=0||!ptr.on)return;const k=scoopAng<-4?0:scoopAng>4?2:1,c=SCOOP86[k],
  oy=touch86?40:18;x.globalAlpha=scoopA;x.drawImage(c,Math.round(ptr.x-c.width/2),Math.round(ptr.y-oy-c.height));x.globalAlpha=1}
```
- `scoopAng` imlecin son 0,2 sn yatay hızından: `scoopAng += ((vx/40)*10 - scoopAng)*min(1,dt*8)`, ±10'a kırpılır.
- HUD bölgesinde (üst 60 CSS px → sanat pikseline çevrilir) kepçe çizilmez.

**(c) Bulunanlar:**
1. **Sorun:** `pAdd` havuz sınırı `CAP`. Saniyede 33 × 5 = 165 tane, ömür 0,25 sn → aynı anda ~41 tane. Sorun yok. Bitiş anının 60 tanesiyle 100'ü geçmez. `CAP` en düşük 180 (×0,6 düşüşlerden sonra); güvenli.
2. **Sorun:** tanelerin `T=.25` ömrü ve `vy=80–110` ile düştüğü yol 20–28 px. Kepçe imlecin 18 px üstünde (dokunmada 40). Fareyle taneler kepçeden çıkıp imlecin biraz altına düşer, doğru. Dokunmada kepçe 40 px yukarıda, taneler 28 px düşüp parmağın 12 px üstünde kaybolur; "parmağa düşmüyor" gibi görünür. Karar: dokunmada `T=.45`.
3. **Sorun:** dünyada imleç küre dışındayken (`g5cell<0`) `break`: tane de üretilmez. §7.3 "uzayda kepçe görünür ama mama dökmez" ile uyumlu.
4. **Sorun:** `openNearSquare` bugün imleç bloğunda; `pAlways` gibi davranıyor. Simülasyonda meydan büyütme, dökmeden bağımsız ve küçük etkili. Kalır.

### 28.6 Adım 6 — Hayvan noktalarının mamaya yürümesi

**(b) Taslak:**
```
tick10: for(const d of dots){if(d.fd)continue;let best=null,bv=0;
  for(let a=0;a<8;a++){const X=d.x+DIR8[a][0]*30,Y=d.y+DIR8[a][1]*30,c=cell3(X,Y);if(c>=0&&g3[c]>bv){bv=g3[c];best=[X,Y]}}
  if(best&&bv>=.6){d.tx=best[0];d.ty=best[1];d.sp=10}}
```
- 10 Hz'de 4200 × 8 = 33 600 ızgara okuması: ~0,3 ms. Kabul.
- Hareket kodu mevcut (`d.x+=...*6*dt`); hız `d.sp||6`.

**(c) Bulunanlar:**
1. **Sorun:** yürüyen nokta suya girmemeli. Mevcut hareket `if(!S3.water(...))` kontrol ediyor. Hedef suyun karşısındaysa nokta kıyıda takılır, titrer. Karar: hedef seçimi `!S3.water(X,Y)` olanlardan.
2. **Sorun:** aynı anda 300 nokta aynı mama lekesine yürürse leke kenarında yığılma "karınca sürüsü" görüntüsü verir. Bu istenen bir şey: mama dökülen yere toplanma. Ancak beslenen nokta durur (`rest`), üst üste binmez. Kabul.
3. Ölçüt (§13.3-9) "imleç çevresindeki 60 px içinde nokta sayısı 3 sn'de artar". Simülasyonla beklenen: 30 px menzil ve 10 px/sn hızla 3 sn'de 30 px yol. 60–90 px halkadaki noktaların bir kısmı 60 px içine girer; artış ~%10–20. Test eşiği "+%5" konur.

### 28.7 Adım 7 — Avrupa girişi (`enter4`)

**(b) Taslak:**
```
function enter4(){zt=0;frac4=0;g4e.fill(0);g4f.fill(0);dep4(EU.ist[0],EU.ist[1],8+14*frac3,1);eu4T=.3;eu4N=0;
  dots.length=0;ferries.length=0;ring.push({x:EU.ist[0],y:EU.ist[1],r:0,t:0},{...,t:-.9});label86(L('İstanbul'),EU.ist[0],EU.ist[1],1600)}
```
- Kendiliğinden serpme: `eu4N<…` yerine zamana bağlı: `if(el<5)` → İstanbul'a 250 px içinden seç (en çok 50 deneme).

**(c) Bulunanlar:**
1. **Simülasyon C:** "yakın serpme 10 sn" dokunmayan oyuncuda Avrupa'yı 17,9 → 20,9 sn uzatıyor. 5 sn'de 19,3. Karar: **5 sn** (§6.3 güncellendi). Görsel amaç (önce Türkiye ve Balkanlar doluyor) 5 sn'de de görünür.
2. **Simülasyon C:** başlangıç lekesinin `frac3`'e bağlanması süreyi değiştirmiyor (20,9 sn her durumda). Yalnız görsel anlam taşıyor. Kabul, ama "İstanbul ne kadar doluysa leke o kadar büyük" cümlesi oyuncuya bir şey vaat etmiyor; ödül değil, süs.
3. **Sorun:** `dots.length=0` dizinin kendisini boşaltıyor. API `fn81.dots` aynı diziyi gösterdiği için test de boş görür. Doğru.

### 28.8 Adım 8 — Dünya: imleç ve ataletli sürükleme

**(b) Taslak:**
```
let spin=.22,spinV=0;                       // spinV: sürükleme hızı (rad/sn)
pointermove: if(drag&&stage===5){const d=(a-drag.x)/GRr*1.2;rot+=d;spinV=d/Math.max(.008,dtMove);drag.x=a}
step: if(stage===5&&!drag){const target=dny?.08:RMf?0:.22;spin+=(target-spin)*Math.min(1,dt*2);spinV*=Math.pow(.2,dt/.6);rot+=(spin+spinV)*dt}
```
- Bırakınca `spinV` 0,6 sn'de %80 söner (atalet), sonra kendi dönüşü.

**(c) Bulunanlar:**
1. **Sorun:** hızlı fırlatmada `spinV` 20 rad/sn olabilir; küre görünmez hızda döner. Karar: `spinV` ±6 rad/sn'ye kırpılır.
2. **Sorun:** küre boyama (`paintGlobe`) dönüş açısı `GLW/2` hücre değişince tetikleniyor. Hızlı dönüşte her karede boyama: 6 ms (bütçe içinde). Kabul.
3. **Sorun:** `drag` sırasında imleç akışı kapalı (`!drag`). Sürükleyen oyuncu mama dökmez. Doğru: sürükleme = döndürme, gezinme = dökme.

### 28.9 Adım 9 — Kapanış

**(b) Taslak:**
```
function startClose(sk){if(phase==='close')return;phase='close';tc=0;fromStage=stage;
  if(!RMf){if(!SNAP)SNAP=cnv81(W,H);SNAP[1].clearRect(0,0,W,H);SNAP[1].drawImage(AC,0,0);trnC={t0:performance.now(),d:1200}}...}
function drawClose(now){if(trnC){const k=(now-trnC.t0)/trnC.d;if(k<1){cutDraw2(now,k,photo86);return}trnC=null}photo86(now)}
function photo86(now){x.drawImage(FC.PH,0,0);/* güneş, pencere ışıkları önceden PH içinde */blink86(now);tail86(now);hearts86(now);kenBurns86(now)}
```
- Ken Burns: `x.setTransform(s,0,0,s,W/2*(1-s),H*.6*(1-s))`, `s = 1 + min(.02, max(0,tc-6.2)*.004)`. Bu dönüşüm fotoğrafa ve üstündeki çizimlere uygulanır; HTML metinleri etkilenmez.

**(c) Bulunanlar:**
1. **Sorun:** `photo84` güneşi ve pencere ışıklarını içermiyor. `FIN83` işinde çizilir (bir kez). Göz kırpma ve kuyruk ise PH üstüne küçük karelerle çizilir; kedinin ve Bobby'nin fotoğraftaki konumu (`dx±W*.045`, `Yc`) `photo84`'ten dışarı verilmeli: `c.PHpos={cat:[..],dog:[..],sc:3}`.
2. **Sorun:** Ken Burns pikselli fotoğrafta (`imageSmoothingEnabled=false`) %2 büyütmede piksel kenarları "yüzer" (titrer). Simülasyonda 1600×900'de 1 sanat pikseli = 2 ekran pikseli; %2 = 16 sanat pikseli kayma, 5 sn'de, yani her 0,3 sn'de bir piksel atlar. Göze "takılma" gibi görünebilir. Karar: Ken Burns **kaldırıldı**. Yerine hiçbir şey yok; fotoğraf sabit, kalpler, göz kırpma ve kuyruk canlılığı verir. §9.2 ve §16'dan çıkarıldı.
3. `drawClose` içindeki `fromStage>=4` küre büyütme bloğu ve `clouds` silinir. `clouds` başka yerde kullanılmıyorsa `FC.TEX` hazırlığı da kalkar (§12).

### 28.10 Adım 10 — HUD göstergesi

**(b) Taslak HTML:**
```
<div class="hd78"><span class="st86" aria-hidden="true"><i></i><i></i><i></i><i></i><em>1/4</em></span><b></b><span></span></div>
<div class="dn86" role="status"></div><div class="lb86"></div><div class="sr86" aria-live="polite"></div>
```
- `hud()`: `st86` içindeki `i` öğelerine `pa` (geçilen), `on` (şimdiki) sınıfları; `em` metni `VIS86[stage]+'/4'`.
- Metin: `L(NAME86[stage])+' — '+HUD[stage]`. Telefonda `.hd78 b` içinde `— …` kısmı `<small>` olarak sarılır ve CSS ile gizlenir.

**(c) Bulunanlar:**
1. **Sorun:** `.hd78 span` bugün "Beslenen" için kullanılıyor (`HS=hd.querySelector('span')`). Yeni `span.st86` ilk sırada olursa `querySelector('span')` onu bulur ve sayaç göstergenin içine yazılır! **Gerçek hata adayı.** Karar: `HS=hd.querySelector('span:last-child')` ya da gösterge `div.st86` olur. Şartnamede gösterge `div` olarak tanımlandı.
2. **Sorun:** smoke'ta `$('#sk78 .hd78 span').textContent` ile "Beslenen" aranıyor (v81e testi). Gösterge `div` olursa test bozulmaz.
3. CSS seçicileri `#sk78 .st86 i` gibi kutuya bağlı; global `.on` sınıfı çakışması (`.ht79f.on`) olmasın diye göstergede `on86` kullanılır.

### 28.11 Adım 11 — Ölü kod temizliği (bağımlılık simülasyonu)

`grep` ile her ismin kullanım yerleri sayıldığında beklenen tablo (uygulamada doğrulanacak):

| İsim | Tanım | Kullanım (v85) | v86 sonrası |
|---|---|---|---|
| `mahalle83` | global | FIN83 `c.S2` | sil |
| `mahalle82` | global | yok (v83'ten beri) | sil |
| `S2` | fn81Start | scene2, stepM2, land2, `S2.water/sea`, streams | sil |
| `HM2` | fn81Start | scene2, go(2), go(3), scene3 ev işareti | **scene3 yeniden yazılmalı** |
| `G2`, `dep2`, `cov2` | fn81Start | scene2, stepM2, parçacık iniş (`land` 2), streams | sil; parçacık iniş dalı sadeleşir |
| `streams` | fn81Start | step dereler bloğu, fillH2 | sil |
| `Z82` | global | zoomDraw, get zoom | global kalabilir (başka kullanım yoksa sil) |
| `zoomDraw`, `camAt`, `lay`, `LB`, `LMk`, `CEN`, `PPD` | fn81Start | frame | sil |
| `scene4`, `LAY83`, `hAt`, `HK`, `HM`, `swp`, `swapAt`, `fogNow`, `fogMax`, `cdir`, `hNow`, `Z4`, `IX4`, `IY4` | fn81Start | scene4, api | sil |
| `clouds`, `puff`, `pat` | fn81Start | drawClose, scene4 | sil |
| `FC.TEX`, `FC.FOG`, `cloudTex83`, `fogTex83` | global + FIN83 | clouds, scene4, `crOpen81`? | **grep ile Teşekkürler arka planında kullanılıyor mu bak** |
| `FC.MIP`, `MIPS83`, `MR83` | FIN83 | scene4 | sil |
| `FC.GB` | FIN83 | scene4 (yükselişte küre) | sil |
| `SP0`, `spanAt` | fn81Start | get zoom, scene4 | sil |
| `S3.mah`, `mahDiff`, `_md` | FIN83 + api | test | sil |

**Bulunanlar:**
1. Silme sırası önemli. Önce kullanan yerler (frame dalları, api alanları), sonra tanımlar. Her silmeden sonra betik sözdizimi denetimi ve 1 dk'lık headless final koşusu.
2. `parçacık iniş` bloğu (`if(p.land){if(stage===1)addPile(...);else if(stage===2)dep2(...)}`) sadeleşir: yalnız `stage===1`.
3. Beklenen kazanç: `fn81Start` gövdesinde ~%30 daha az kod; `FIN83` hazırlık işleri 30+ → ~15; hazırlık süresi ~850 ms → tahminen ~450 ms (ölçülecek).

### 28.12 Adım 12 — Teşekkürler `visibilitychange`

```
const vis=()=>{if(document.hidden){up()}else{C.last=performance.now()}};document.addEventListener('visibilitychange',vis);
// loop sonunda temizlik: document.removeEventListener('visibilitychange',vis)
```
**Bulunan:** `up()` sürükleme yoksa hiçbir şey yapmıyor (`if(C.drag)`). Gizlenmede `C.hold` sıfırlanmaz; dönüşte akış hemen sürer. Doğru.

### 28.13 Adım 13 — Smoke

Yeni `3y-i` bloğunun iskeleti:
```
{const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
 await startFinal(w);                                   // oda → __finGo → stage 1
 const seen=[];for(let i=0;i<12;i++){const s=await w.evaluate(()=>fn81.stage);if(!seen.includes(s))seen.push(s);
   await w.evaluate(()=>fn81.skip());await W(1500);if(await w.evaluate(()=>fn81.phase)==='close')break}
 add('v86 akış: 1 → 3 → 4 → 5 → kapanış (yakın İstanbul yok)',JSON.stringify(await w.evaluate(()=>fn81.seen))==='[1,3,4,5]',...);
 ...}
```
**Bulunanlar:**
1. Atla ile bitiş anı atlanıyor. Bitiş anı ayrıca `fn81.fill(n)` ile test edilir: fill doluluk koşulunu sağlar, `done86` çalışır, `.dn86.on` 0,3 sn sonra görünür.
2. `fn81.fill(3)` bugün yok (`fill(5)` var). Eklenmeli: `fill(n)` aşamanın ızgarasını doldurur.
3. Smoke süresi: yeni blok ~70 sn; kaldırılan mahalle/yükseliş kontrolleri ~40 sn. Toplam süre ~+30 sn.

---

## 29. Oyuncu simülasyonları (finali baştan sona yaşamak)

Bu bölümde şartname yedi farklı oyuncunun gözünden, saniye saniye "oynandı". Her oyuncu için ne gördüğü, ne hissettiği, nerede takıldığı ve şartnameye ne eklendiği yazılı. Süreler §27'deki simülasyondan alındı. Oyuncular kurgusaldır; amaç şartnamenin boşluklarını bulmaktır.

### 29.1 Oyuncu 1 — Tuna (masaüstü, fare, hızlı, oyunun sahibi)
Tuna dört koşunun sonunda Altın Mama'yı aldı, "Kediye ver" dedi. Ekteki görüntüyü gönderen ve "yakından İstanbul'u oynamayalım" diyen oyuncu. Beklentisi net: mahalle → uzaktan İstanbul → Avrupa ve Türkiye → dünya.

| Zaman | Ekranda | Tuna'nın tepkisi | Şartnameye etkisi |
|---|---|---|---|
| 0:00 | Odada altın paket; kap doluyor, taşıyor. Fareyle paketi yönlendiriyor. | Tanıdık, sorun yok. | — |
| 0:08 | Kap %40; "Hadi dışarı bakalım" balonu, pencere yakınlaşıyor, çıtalar çekiliyor, sokağa aşağı bakılıyor. | Pencereden çıkış bir yakınlaşma, ama haritaya değil, odadan dışarıya. İtiraz etmiyor; v83'ten beri var. | Kapsam dışı (§0); dokunulmaz. |
| 0:10 | **1/4 · Mahalle.** Sokak, ortada bizim ev, kapılardan hayvanlar çıkıyor. HUD solunda 4 nokta, ilki büyük altın. | "Tamam, 4'ün 1'i." Göstergeyi görünce kaç aşama kaldığını anlıyor. | §8 doğrulandı. |
| 0:11–0:30 | İmleci sokağın sağına götürüyor; kapıdan altın yayla mama uçuyor, hayvanlar yiyor, kalp çıkıyor. Evin pencereleri alttan doluyor. 0:22 civarında ev doldu, kapıdan mama fışkırıyor. | Akış iyi. Bir ara fareyi bırakıp HUD'a bakıyor; mama aç hayvanlara gitmeye devam ediyor. | — |
| 0:30 | `homeFill ≥ 1` ve `fedS ≥ 120` → **"Mahalle doydu!"** şeridi, kapıdan taneler saçılıyor. | "Ha, bitti." İlk kez aşamanın tamamlandığını açıkça görüyor. v85'te sokak 40 sn sonunda sessizce kesiliyordu. | §3.1 + §27.5 kararı doğrulandı. |
| 0:31 | Beyaz geçiş. Sokak küçülmüyor, beyaza açılıyor. | Önemli an. Tuna'nın şikâyeti tam burasıydı. **Yakın İstanbul gelmiyor.** | §1, §3.2. |
| 0:32 | Beyazdan **ekteki görüntü** çıkıyor: Boğaz, köprüler, ızgara şehir. Beyoğlu tarafında küçük mor ev, altın leke, iki halka, "Evimiz" yazısı. HUD "2/4 · İstanbul". | "Evet, bu." Evin yerini görünce sokakla bağ kuruyor. | §3.3, §5.1. |
| 0:33–0:47 | İmleci Kadıköy'e götürüyor; imlecin üstünde kraft çuval, ağzından tane yağıyor; altın leke saniyeler içinde büyüyor. Çevredeki küçük noktalar (kedi/köpek) mamaya yürüyor. Sonra Üsküdar, Beşiktaş, Fatih. | "Şimdi oldu, bol bol akıyor." 15 sn'de %70. | §5.3 ve E seçeneği. |
| 0:47 | **"İstanbul doydu!"** Boğaz'ın ortasından taneler. | — | — |
| 0:48 | Beyaz geçiş → **Avrupa ve Türkiye**, İstanbul'da leke, "İstanbul" yazısı. HUD "3/4". | "Türkiye haritası, güzel." İlk 5 sn'de Trakya ve Balkanlar kendiliğinden doluyor. | §6. |
| 0:49–1:00 | İmleçle İngiltere'ye, İspanya'ya gidiyor; kepçe, tane yağmuru. Hiç hayvan yok. | Hayvan olmadığını fark etmiyor bile; istediği buydu. | §6.1. |
| 1:00 | "Avrupa ve Türkiye doydu!" → beyaz → **dünya**. Uzay, küre, Avrupa altın. HUD "4/4". | — | — |
| 1:01–1:22 | Küreyi sürüklüyor, Amerika'yı öne getiriyor, bırakıyor; küre yumuşakça kendi dönüşüne dönüyor. İmleci Amerika'nın üstünde gezdiriyor, altın yayılıyor. | v85'te imlecin küre üstünde etkisi zayıftı; şimdi r 3 burst, fark ediliyor. | §7.3, §27.5. |
| 1:22 | "Bütün dünya doydu!", altın çember, küre yavaşlıyor. | Gururlu an. | §7.6. |
| 1:25 | Beyaz → **aile fotoğrafı**: gün batımı, sokak, yüzlerce kedi-köpek, ortada bizim kedi ve Bobby, gümüş kapta altın mama. Kedi göz kırpıyor. | "Herkes doydu." 2 sn sonra geliyor. | §9. |
| 1:36 | Bitiş ekranı, madalya, Teşekkürler. Jeneriği fareyle aşağı sürükleyip bırakıyor; 0,9 sn sonra akıyor. | Daha önce "duruyor" dediği yer. | §10. |

**Bulunan:** Tuna'nın ilk 30 sn'si sokakta geçiyor. Sokak aşaması hep 40 sn sürseydi, "neyi zorluyorsun" duygusu yakın İstanbul kalksa da sürebilirdi. Sokak bitişinin kısalması (§27.5) bu oyuncu için kritik.

### 29.2 Oyuncu 2 — Elif (masaüstü, finali izleyen, dokunmuyor)
Elif finali "film gibi" izlemek istiyor; fareyi masaya bırakıyor.

| Zaman | Ekranda | Elif | Etki |
|---|---|---|---|
| 0:10–0:40 | Sokak; mama kendiliğinden aç hayvanlara akıyor, ev doluyor. 30 sn'de "Mahalle doydu!". | Sakin, hoş. 30 sn biraz uzun ama hayvanların gelişi oyalıyor. | Kabul. |
| 0:42–1:10 | İstanbul; mor ev + halka. İmleç yok, kepçe yok. Meydanlar 0,6 sn'de bir sırayla açılıyor, vapurlar iskelelere mama bırakıyor. 20. sn'den sonra yardım serpmeleri, şehir hızla doluyor. 28 sn'de "İstanbul doydu!". | İlk 10 sn yalnız meydanlar; "bir şey mi yapmam lazım?" diye düşünüyor. HUD "imleçle yön ver" diyor ama zorunlu değil. | **Ek:** 8 sn hiç imleç hareketi yoksa HUD altında 2 sn'lik küçük ipucu: "İpucu: imleci şehrin üstünde gezdir". Bir kez gösterilir. §31.4'e yazıldı. |
| 1:12–1:31 | Avrupa; kendiliğinden serpmeler, İstanbul'dan yayılım. 19 sn. | İzlemesi keyifli; serpmeler "yağmur damlası" gibi. | §6.3 damla görseli doğrulandı. |
| 1:33–2:05 | Dünya; küre dönüyor, altın kendiliğinden yayılıyor, 20 sn'den sonra yardım. 32 sn. | Biraz uzun ama küre dönüşü izlenir. | Kabul. |
| 2:08–2:20 | Kapanış fotoğrafı. | "Ne tatlı." | — |

**Bulunan:** dokunmayan oyuncuya imlecin işe yaradığını söyleyen nazik bir ipucu yok. HUD yönergesi var ama sabit duruyor, göz alışıyor. Tek seferlik ipucu eklendi.

### 29.3 Oyuncu 3 — Deniz (telefon yatay 844×390, dokunmatik)
| Zaman | Ekranda | Deniz | Etki |
|---|---|---|---|
| Sokak | Parmağıyla sokağa dokunup sürüklüyor. Mama parmağa doğru uçuyor. | Parmak mamanın düştüğü yeri örtüyor. | Sokakta kepçe yok, yay kapıdan geliyor; örtme sorunu yok. |
| İstanbul | Parmakla sürüklüyor; kepçe parmağın 40 px üstünde, taneler 0,45 sn ömürle (§28.5) parmağa doğru düşüyor. | "Mama elimden akıyor gibi." | §28.5 kararı doğrulandı. |
| İstanbul | HUD tek satır: "2/4 · İstanbul · Beslenen 1,2 Mn". | Okunuyor. | §8.2 telefon kısaltması. |
| İstanbul | Parmağını kaldırınca kepçe 5 sn kalıyor, sonra söner. Bu sürede mama parmağın son yerine akmaya devam ediyor. | "Parmağı kaldırdım ama hâlâ akıyor?" Kafası biraz karışıyor. | **Değişiklik:** dokunmatikte parmak kalkınca akış **1 sn** sonra durur (farede 5 sn kalır). `live` koşulu: `touch86 ? now-ptr.t<1000 : now-ptr.t<5000`. §20'ye eklendi. |
| Avrupa | Parmakla Türkiye'ye dokunuyor. | Rahat. | — |
| Dünya | Parmakla sürükleyince küre dönüyor; dokunup bekleyince mama. Dönme ile dökme ayrımı belirsiz: sürüklemenin ilk 3 pikselinde mama dökülüyor. | Küçük sorun. | **Değişiklik:** dünyada parmak 120 ms içinde 6 px'ten fazla hareket ederse sürükleme sayılır, dökme yapılmaz; aksi hâlde dökme. Farede sürükleme yalnız basılıyken. §7.3'e not. |
| Kapanış | Fotoğraf ekranı dolduruyor, "Herkes doydu." okunuyor. | — | — |

**Bulunan:** dokunmatikte "parmak kalktı = dökme bitti" beklentisi, farede "imleç durdu = hâlâ orada" beklentisinden farklı. Ayrı süreler tanımlandı.

### 29.4 Oyuncu 4 — Mert ("Atla" düğmesine basıp duran)
Mert finali hızlı geçmek istiyor.

| Basış | Beklenen | Simülasyonda | Etki |
|---|---|---|---|
| 1 (sokakta) | Sokak biter, beyaz geçiş, İstanbul | Doğru. Bitiş anı oynamaz. | §3.1. |
| 2 (geçiş sırasında) | Geçiş hemen biter, İstanbul tam görünür | Doğru (§28.1-6). | — |
| 3 | İstanbul → Avrupa geçişi | Doğru. | — |
| 4, 5 (hızlı art arda) | Avrupa → dünya, sonra dünya → kapanış | İki basış aynı karede gelirse ikisi de işlenmez; biri bir sonraki karede. | §18.5 doğrulandı. |
| 6 | Kapanışta: bitiş ekranı hemen | Doğru (mevcut). | — |
| 7 | Bitiş ekranında Atla yok (gizli) | Doğru. | — |

**Bulunan:** Mert'in 6 basışta finali bitirmesi ~8 sn. Beyaz geçişler 1,2 sn; art arda 4 tam beyaz flaş "yanıp sönme" gibi görünebilir (§25: saniyede 3'ten fazla flaş yok kuralı). 4 geçiş 4 sn'ye yayıldığı için kurala uyuyor. Ama Atla'ya basılı tutup tekrar eden klavye (Enter basılı) 30 Hz basış gönderir. **Değişiklik:** Atla en çok 0,35 sn'de bir işlenir.

### 29.5 Oyuncu 5 — Ayşe (hareket azaltılmış ayarı açık)
| Aşama | Ekranda | Etki |
|---|---|---|
| Geçişler | Beyaz yerine 0,6 sn siyah karartma. | Tutarlı mı? Beyaz kesmenin amacı "fotoğraf değişimi"; siyah da aynı işi görür ve RM'de daha az parlak. Kabul. |
| Bitiş anı | Şerit belirir (yalnız opaklık), tane yok, 0,6 sn. | Kabul. |
| İstanbul | Tek tane yağmuru, 1400 nokta, meydanlar açılıyor. | Kabul. |
| Dünya | Küre kendiliğinden dönmüyor; sürüklenirse dönüyor. Atalet yok (RM). | **Değişiklik:** RM'de `spinV` hemen 0. §7.3'e eklendi. |
| Kapanış | Göz kırpma ve kuyruk **var mı?** RM'de küçük, yavaş, kendiliğinden hareketler kabul edilebilir ama gerekli değil. | Karar: RM'de göz kırpma yok, kuyruk yok, kalpler yok; fotoğraf durağan. |
| Teşekkürler | Yazılar kayar (v85 kararı). | Kabul. |

### 29.6 Oyuncu 6 — John (İngilizce)
| Yer | Görünen | Sorun | Etki |
|---|---|---|---|
| HUD | "2/4 · Istanbul — Istanbul is eating · steer with the pointer" | Uzun; 1440 genişlikte sığar, 1024'te iki satır olabilir. | 1024 genişlikte kontrol; taşarsa `—` sonrası kısalır. |
| Bitiş | "Europe and Türkiye are fed!" | — | — |
| Konum | "Our home" | — | — |
| Kapanış | "Everyone is fed." / "Thank you." | — | — |
| Jenerik | mevcut | — | — |

**Bulunan:** "Türkiye" İngilizcede de "Türkiye" (resmî ad); "Turkey" değil. Tutarlılık için `I18N.en` içinde kontrol edilir.

### 29.7 Oyuncu 7 — Yavaş dizüstü (fps 25)
| Aşama | Etki |
|---|---|
| Sokak | 360 hayvan sprite; fps 25 → `CAP` ×0,6. Mama yayları azalır ama `Q` (tane/sn) zaman tabanlı; ev yine dolar. |
| İstanbul | Eski kodda `autoT` kare başına bir dökme yapıyordu: 25 fps'te 0,04 sn aralık tutmaz, 25 dökme/sn. Yeni `while` döngüsü (§28.5) 33/sn garanti eder. **Simülasyonda bulunan gerçek hata, düzeltildi.** |
| Avrupa | 10 Hz büyüme tek karede 4 ms. 25 fps'te kare 40 ms bütçe; sorun yok. |
| Dünya | Küre boyama 6 ms + dönüş; sorun yok. |
| Geçişler | `cutDraw` SNAP + yeni sahne çizimi: tek karede 2 sahne yok (k<0,4'te yalnız SNAP, sonra yalnız sahne). Ucuz. |

### 29.8 Oyuncu simülasyonlarından çıkan değişiklikler (özet)
1. Dokunmayan oyuncuya tek seferlik ipucu (8 sn hareketsizlik, yalnız İstanbul'da, bir kez).
2. Dokunmatikte parmak kalkınca dökme 1 sn sonra durur.
3. Dünyada dokunmatik sürükleme/dökme ayrımı: 120 ms / 6 px.
4. Atla en çok 0,35 sn'de bir.
5. RM'de küre ataleti ve kendiliğinden dönüş yok. Kapanışta yalnız küçük hareketler (göz kırpma, kuyruk); kalpler sabit (son karar §31.6).
6. 1024 genişlikte İngilizce HUD taşma kontrolü; "Türkiye" yazımı.
7. Kare hızından bağımsız dökme (`while` döngüsü).

---

## 30. Sahne sahne ayrıntılı animasyon kitabı

Bu bölüm her fotoğrafı bir animasyon yönetmeninin "çekim kâğıdı" gibi tanımlar:
- **Kompozisyon:** kadrajda ne var, göz nereye gider.
- **Katmanlar:** çizim sırası, alttan üste.
- **Hareketli öğeler:** her birinin hızı, ritmi, rengi.
- **Oyuncu etkileşimi:** girdi → görsel tepki.
- **Ritim:** aşamanın başı, ortası, sonu nasıl hissettirir.

Amaç, iki farklı geliştiricinin aynı şartnameden aynı görüntüyü üretmesidir.

### 30.1 Ortak kurallar (bütün fotoğraflar)
1. **Piksel sanatı:** sanat kanvası 800×450 (masaüstü). Ekrana tam sayı ölçekle (`SC`) basılır, yumuşatma yok. Haritalar (Avrupa, küre) kendi içinde piksel görünümlüdür. Tek istisna: önceden çizilmiş harita katmanları çizim anında yumuşatılmış olabilir, ama ekrana basılırken yumuşatılmaz.
2. **Renk paleti:**
   - altın tonları `GOLD81` (#FFC54D, #E8A92E, #FFE08A, #D18E1C);
   - deniz #1C3C7E – #1A426C;
   - kara yeşilleri #3C9448 – #54B248;
   - Türkiye #6CB85C;
   - krem kıyı #D9CFB4;
   - uzay #070A18;
   - kalp #FF5A6A;
   - mor ev #6B4FB8.
   Yeni renk eklenmez; eklenecekse bu listeye yazılır.
3. **Hareket ilkeleri:**
   - Hiçbir şey "zıplamaz". Başlangıç ve bitişler `ease-out` ya da `smoothstep`.
   - Sabit hızlı hareketler (vapur, küre dönüşü) yumuşak başlar.
   - Parlama, hale, ışık patlaması yok; "ödül" hissi tane saçılması ve renk dolumuyla verilir.
4. **Ritim:** her aşama üç bölümlüdür:
   - **açılış** (0–2 sn): bağ kurma;
   - **gövde:** oyun;
   - **kapanış** (son 1 sn): "doydu" anı.
   Gövde boyunca en az her 2 sn'de bir "küçük olay" olur (meydan açılması, vapur varışı, serpme, kalp); ekran hiçbir zaman donmuş görünmez.
5. **Kalp:** her aşamada beslenen hayvanın üstünde 1 sn. Avrupa ve dünyada hayvan olmadığı için kalp yok; onların "küçük olay"ı serpme damlaları ve dolum.
6. **Sayaç:** "Beslenen" sayısı hep artar, hiç azalmaz. Aşama geçişinde donar; yeni aşamada kaldığı yerden artar.

### 30.2 1/4 Mahalle (sokak) — çekim kâğıdı

**Kompozisyon:**
- Kadraj yandan, hafif yukarıdan sokak: arka sıra evler (üst %40), kaldırım, sokak, ön kaldırım.
- **Bizim ev** ortada, diğerlerinden bir tık büyük, mor çatı.
- Göz önce evimize, sonra sokağın iki ucuna (hayvanların geldiği yerler) gider.

**Katmanlar (alttan üste):**
1. `S1.c` arka plan: gökyüzü, evler, sokak.
2. Bizim evin pencere dolumu (altın, alttan yukarı).
3. Kuşlar (mevcut `street81` çizimi ve davranışı, değişmez).
4. Mama yığınları (`piles`).
5. Hayvanlar (sprite, y'ye göre sıralı: arkadakiler önce).
6. Uçan mama taneleri (yaylar).
7. Kalpler.
8. Bitiş anı taneleri.
9. HTML: HUD, bitiş şeridi, Atla.

**Hareketli öğeler:**

| Öğe | Davranış | Hız / ritim |
|---|---|---|
| Hayvan çıkışı | %55'i kapılardan (3 px kapı önünde belirir, 0,3 sn opaklık), %45'i sokağın iki ucundan yürüyerek | 0,02–0,04 sn'de bir, en çok 360 |
| Hayvan yürüyüşü | 2 kare yürüme (0,25 sn), hedefe düz çizgi; aç hayvan en yakın yığına yönelir | 22–34 px/sn |
| Yeme | `eat` karesi 0,4 sn, yığın 1 azalır; doyunca `sit` sonra `happy` | — |
| Mama yayı | kapıdan hedefe parabol, tepe yüksekliği mesafenin %30'u, uçuş 0,5–0,9 sn | saniyede ~90 tane |
| İri tane | her 6. tane 3×3 | — |
| Ev dolumu | pencereler alttan yukarı, sırayla (alt kat önce) | `homeFill`, beslenen sayısıyla |
| Ev taşması | `homeFill = 1`: kapıdan 0,15–0,25 sn'de bir 8 tanelik demet sokağa | — |
| Kuşlar | mevcut davranış korunur; v86 dokunmaz | — |

**Oyuncu etkileşimi:**
- İmleç sokakta: tanelerin %70'i imlece ±18 px, ±8 px dikey; dikey konum sokak sınırına kırpılır.
- İmleç evlerin üstündeyse (sokak dışı) tane sokağın en yakın noktasına iner.
- Tıklama ek tane vermez (v83 kuralı). Yalnız imleç konumunu tazeler.

**Ritim:**
- 0–4 sn: HUD "Evin altın mamayla doldu, taşıyor!" yerine v86 metni. İlk hayvanlar kapılardan çıkıyor.
- 4–15 sn: sokak kalabalıklaşır, ev dolmaya başlar.
- 15–25 sn: ev dolar ve taşar; sokak altın yığınlarla dolu.
- Bitiş: `homeFill ≥ 1 ve fedS ≥ 120` (hızlı ~20 sn) ya da 30 sn.

**Bitiş anı:** şerit "Mahalle doydu!", 60 tane kapıdan yukarı. Hayvanların çoğu oturur (`sit`), birkaçı kuyruk sallar.

### 30.3 2/4 Uzaktan İstanbul — çekim kâğıdı

**Kompozisyon:**
- Kuşbakışı harita. Boğaz ekranın ortasından hafif sağa kıvrılarak yukarıdan aşağı iner; Haliç sol altta, Marmara en altta, iki yaka ızgara şehir.
- Göz önce Boğaz'a (koyu mavi kontrast), sonra mor ev işaretine (halka ve yazı yüzünden) gider.

**Katmanlar:**
1. `S3.c` harita: deniz, kıyı, şehir blokları, parklar.
2. Altın örtü `G3` (ızgara 2 px, 4 ton).
3. Sudaki altın pırıltı (doluluğa bağlı sayıda tek piksel, 260 ms'de bir yer değiştirir).
4. Köprüler (`drawBridges`).
5. Mor ev işareti.
6. Hayvan noktaları (tek tampon, 4200).
7. Vapurlar ve iz köpüğü.
8. Meydan fıskiyeleri (açık meydanda 2×4 piksel altın sütun).
9. Halkalar.
10. Tane yağmuru.
11. Kepçe.
12. Bitiş anı taneleri.
13. HTML: HUD, konum yazısı, bitiş şeridi, ipucu, Atla.

**Hareketli öğeler:**

| Öğe | Davranış | Hız / ritim |
|---|---|---|
| Vapur | iki iskele arası gidiş-dönüş, 12–18 px/sn; arkasında 5 piksellik köpük izi; iskeleye varınca 0,5 sn durur, r 16 mama bırakır | 6 vapur, ~8–15 sn'de bir varış |
| Meydan | sırayla açılır (evimize en yakından başlayarak); açılınca altın sütun belirir, yarıçap 4 → 40 px büyür (2,2 px/sn) | 0,6 sn'de bir |
| Hayvan noktası | dolaşma: 1–4 sn bekle, 14×10 px içinde yeni hedef, 6 px/sn; aç ve 30 px içinde altın varsa 10 px/sn oraya | 4200 |
| Kalp | beslenen noktanın üstünde 3 piksel kırmızı, 1 sn | — |
| Büyüme | 10 Hz komşu yayılma, 0,16·m | — |
| Yardım serpmesi | 20 sn sonra, 0,18 sn'de bir rastgele karada r 16 | — |
| Pırıltı | sudaki altın pikseller: sayı = doluluk × W × 0,8 | 260 ms |

**Oyuncu etkileşimi:**
- **İmleç gezinmesi:** 0,03 sn'de bir dökme (r 8–12), 5 tane yağmuru, kepçe imleç yönüne eğilir.
  - İmleç meydana 34 px yakınsa meydan açılır ya da büyür (+1,4).
  - İmleç suyun üstündeyse dökme yine yapılır ama `dep3` yalnız karayı boyar; su üstünde tane yağmuru görünür, suya düşen taneler küçük beyaz halka (1 piksel, 0,2 sn) bırakır. Mama boşa gitmiş gibi değil, "denize düştü" gibi görünür. Oyuncu imleci karaya taşımayı öğrenir.
- **Tıklama:** ek mama yok; imleç konumunu tazeler.
- **İpucu:** İstanbul'a girildikten 8 sn sonra hiç imleç hareketi yoksa bir kez, 2,5 sn: "İpucu: imleci şehrin üstünde gezdir".

**Ritim:**
- 0–2 sn: açılış (ev, halka, "Evimiz"). Meydanlar henüz açılmamış; şehir boş ve sakin.
- 2–8 sn: imleçli oyuncu ilk büyük lekelerini yapar; imleçsiz oyuncu ilk 10 meydanın açılışını görür.
- 8–20 sn: lekeler birleşir, yakalar kaplanır, hayvan noktaları lekelere toplanır, kalpler yağar.
- 20+ sn: yardım serpmeleri (imleçsiz oyuncu için), kalan boşluklar dolar.
- Bitiş: %70.

**Bitiş anı:** şerit "İstanbul doydu!", taneler Boğaz'ın ortasından yukarı; vapurlar düdük çalmaz (ses yükü olmasın).

### 30.4 3/4 Avrupa ve Türkiye — çekim kâğıdı

**Kompozisyon:**
- Düz harita (eşdikdörtgen benzeri, `LS81` en/boy düzeltmeli).
- Akdeniz ortada; Türkiye sağ altta, açık yeşil ve krem sınır çizgisiyle öne çıkar; İstanbul işareti Boğaz'da.
- Göz önce Türkiye'ye (tek açık yeşil alan), sonra halkaya gider.

**Katmanlar:**
1. `EU.c`: okyanus + dalga deseni, kara deseni, Türkiye, sınır, kıyı çizgisi.
2. Altın örtü `G4` (ızgara 3 px, alfa doluluğa göre).
3. İstanbul işareti.
4. Serpme damlaları.
5. Halkalar.
6. Tane yağmuru.
7. Kepçe.
8. Bitiş anı taneleri.
9. HTML: HUD, "İstanbul" yazısı, bitiş şeridi, Atla.

**Hareketli öğeler:**

| Öğe | Davranış | Ritim |
|---|---|---|
| Serpme damlası | seçilen kara noktasının 30 px üstünden 6 tane düşer (0,3 sn), yere değince r 6–10 leke | 0,25–0,4 sn'de bir; ilk 5 sn İstanbul'a 250 px içi |
| Büyüme | 10 Hz, 4 komşu, hücreye göre hız `RN4` 0,1–0,32: kenarlar "pürüzlü", doğal | — |
| Okyanus | dalga deseni sabit (önceden çizili). Hareketli dalga **yok** (performans ve sakinlik). | — |

**Oyuncu etkileşimi:**
- **İmleç:** 0,03 sn'de bir dökme r 10–14, 5 tane, kepçe.
- **Denizde imleç:** taneler denize düşer (beyaz küçük halka), altın oluşmaz.

**Ritim:**
- 0–2 sn: açılış.
- 2–5 sn: Türkiye ve Balkanlar dolar.
- 5–15 sn: kıta geneline serpmeler, imleçle büyük alanlar.
- Bitiş: %75.

**Bitiş anı:** "Avrupa ve Türkiye doydu!", taneler İstanbul'dan.

### 30.5 4/4 Dünya — çekim kâğıdı

**Kompozisyon:**
- Uzay; ortada küre (`GRr` = 0,22W ya da 0,3H'nin küçüğü). Üstte HUD ve doluluk halkası.
- Küre eğik eksenli; İstanbul öne dönük başlar.
- Göz küreye gider; altın Avrupa ilk anda görünür.

**Katmanlar:**
1. Uzay rengi #070A18.
2. Yıldızlar.
3. Atmosfer halkası (2 px, `rgba(70,110,170,.6)`).
4. Küre (boyanmış `GC` kanvası).
5. Halkalar (küreye kırpılı).
6. Tane yağmuru (küre üstünde).
7. Kepçe.
8. Doluluk halkası (HUD altında).
9. Bitişte altın çember.
10. HTML.

**Hareketli öğeler:**

| Öğe | Davranış |
|---|---|
| Dönüş | 0,22 rad/sn; sürükleme ataleti ±6 rad/sn'ye kırpılı, 0,6 sn'de %80 söner |
| Büyüme | 10 Hz, kara hücreleri, `RN5` hız çeşitliliği |
| Yardım | 20 sn sonra 0,5 sn'de bir r 8 |
| Doluluk halkası | 48 parça, `frac5` ile dolar |
| Yıldızlar | sabit; titreşim **yok** (yanıp sönme kuralı) |

**Oyuncu etkileşimi:**
- Gezinme: küre üstünde `g5burst(c,3)` 0,04 sn'de bir.
- Sürükleme: döndürür.
- Dokunmatikte 120 ms / 6 px kuralı.
- Klavye ←/→: 0,3 rad döndürür.

**Ritim:**
- 0–2 sn: açılış halkası İstanbul'dan.
- 2–20 sn: oyuncu kıtaları döndürüp doyurur.
- 20+ sn: yardım.
- Bitiş: %99,9 → altın çember → yavaşlama → 2,2 sn.

### 30.6 Kapanış — çekim kâğıdı

**Kompozisyon:**
- Sokağın aynı kadrajı, gün batımı ışığında.
- Ortada kedi ve Bobby, aralarında gümüş kapta altın mama.
- Çevrede 3 sıra oturan hayvan.
- Üstte yazı şeridi ("Herkes doydu.").
- Krem çerçeve fotoğraf hissi verir.

**Katmanlar:**
1. `PH.bg`: aile olmadan fotoğraf, güneş ve pencere ışıkları dahil (§46.2).
2. Kedi, Bobby ve kap (canlı sprite, ölçek 3).
3. Yükselen kalpler.
4. HTML: "Herkes doydu." + "Teşekkürler.", karartma, bitiş ekranı.

**Hareketli öğeler:**

| Öğe | Davranış |
|---|---|
| Kalpler | 10 adet, 4 sn döngüde yerden 28 px yükselip söner, yatayda ±3 px salınım |
| Göz kırpma | 1,5 sn'de bir 0,12 sn |
| Kuyruk | 0,3 sn'de bir 2 kare |
| Metinler | 3,2 sn ve 6,2 sn (kapanış saatiyle) |

**Ritim:** sakin; hiçbir şey hızlı değil. 11 sn sonra bitiş ekranı.

---

## 31. Uzman gözden geçirme turları (yalnız final animasyonu)

Şartname sekiz farklı göz tarafından okundu. Her tur şu kalıpta yazıldı:
- **bakış açısı:** kim, neye bakıyor;
- **bulgular:** ne sorun gördü;
- **karar:** şartnamede ne değişti, ya da neden değişmedi.

Kararlar yukarıdaki bölümlere işlendi. Bu bölüm "neden böyle" sorusunun kaydıdır. Uygulama oturumu bir sayıyı değiştirmek isterse önce buraya bakar: sayı bir tartışmanın sonucuysa, değişiklik o tartışmayı yeniden açmadan yapılmaz.

### 31.1 Tur 1 — Oyun tasarımcısı (akış ve ödül)

**Bakış açısı:** Final, oyunun 4–8 saatlik emeğinin ödülü. Oyuncu "ben yaptım" demeli, "izledim" değil. Ama final bir mini oyun da değil; başarısızlık yok, zorluk yok.

**Bulgular:**
1. **v85'te ödül hissi dağınık.** 5 aşamanın ikisi (yakın İstanbul ve Boğaz geçişi) aynı yeri iki kez dolduruyor. Kullanıcı bunu "yakından İstanbul'u oynamayalım" diye söyledi. Tekrar, ödülü sulandırır.
2. **Sokak aşaması oyuncu ne yaparsa yapsın 40 sn.** Ölçüm: hareketsiz 40,1, aktif 37,9. Oyuncunun emeği süreyi kısaltmıyor, yani etkileşim hissi yok. `fedS ≥ 300` koşulu hiçbir zaman sağlanmıyor; bitişi yalnız zaman belirliyor.
3. **Dünya aşamasında da aynısı** (40,4 / 40,0). İmleç küreyi doyurmuyor; doluluk yalnız kendiliğinden yayılmayla artıyor.
4. **İstanbul'da imleç az mama döküyor** (kullanıcı: "az mama akıyor sıkıcı olmuş"). v85'te imleç dökmesi 0,04 sn, r 6–10; ama meydan açılmaları yavaş, yardım 35 sn'de geliyor. Hareketsiz oyuncu 41 sn bekliyor.

**Kararlar:**
- Aşama sayısı 4 (§2). Yakın İstanbul silinir.
- Sokak bitişi `(homeFill ≥ 1 ve fedS ≥ 120) ya da el ≥ 30`. Simülasyonda hızlı oyuncu ~20 sn, hareketsiz 30 sn. Emek süreyi üçte bir kısaltır: hissedilir ama cezalandırmaz.
- İstanbul: meydan 0,6 sn'de bir, yardım 20 sn, büyüme 0,16. Hızlı 15,3 / rahat 21,5 / yok 27,9 sn (§27). En yavaş oyuncu bile yarım dakikayı geçmez.
- Dünya: imleç `g5burst(c,3)`, yardım 20 sn. İmleç artık gerçekten doyurur.
- **İlke:** her aşamada "oynayan oyuncu, izleyen oyuncudan belirgin hızlı bitirir, ama izleyen oyuncu da 30 sn civarında ilerler". Bu ilke her yeni sayı önerisinde sınanır.

**Değişmeyen:** "Başarısızlık yok" kuralı. Bir aşamada zaman sınırı geçince oyun kaybettirmez; aşama doymuş sayılır ve dolum son 1 sn'de hızlanarak tamamlanır (§3.1 bitiş anı). Bunun alternatifi (oyuncu %70'e ulaşmadan geçmeme) reddedildi: telefonu masaya bırakan oyuncu sonsuza dek takılırdı.

### 31.2 Tur 2 — Sanat yönetmeni (kompozisyon ve renk)

**Bakış açısı:** Dört fotoğraf ve kapanış aynı albümün sayfaları gibi görünmeli. Ölçek her seferinde büyür ama "el yapımı piksel" dili bozulmaz.

**Bulgular:**
1. **İstanbul'dan Avrupa'ya geçişte deniz tonu.** İki haritanın denizi aynı aileden (#1C3C7E çevresi) ama İstanbul'da kıyıya yakın açık şerit var, Avrupa'da dalga deseni. Beyaz kesme bu farkı doğal gösterir: "yeni fotoğraf" hissi. Karar: kesme kalır, deniz renkleri değişmez.
2. **Altın tonlarının dört aşamada aynı olması gerek.** v85'te Avrupa örtüsü tek ton (#FFC54D). İstanbul'da 4 ton (`GOLD81`), dünyada 3 ton. Karar: Avrupa da 4 tona geçer. Ton, hücrenin doluluk yaşına göre seçilir: yeni dolan açık #FFE08A, olgun #FFC54D, eski #E8A92E, kenar #D18E1C. Böylece her haritada "taze mama" ile "eski mama" ayırt edilir ve dolum canlı görünür.
3. **Mor ev işareti üç aşamada aynı renk** (#6B4FB8). Avrupa'da İstanbul işareti mor değil, beyaz kenarlı altın nokta. Karar: Avrupa'daki İstanbul işareti de mor olur: 3×3 mor kare, 1 piksel krem kenar. "Bizim ev oradan geldi" bağı görsel olarak sürer. Dünyada işaret yok, çünkü 2 piksel altına düşer.
4. **Kapanış fotoğrafında Ken Burns** (%2 yakınlaşma) piksel sanatında titreşim yapıyor. Simülasyonda (§27) 1600×900'de her 0,4 sn'de bir piksel satırı kayıyor ve "su gibi oynuyor" görünüyor. Karar: kaldırıldı. Kapanış sabit kadraj; canlılık göz kırpma, kuyruk ve kalplerden gelir.
5. **Bitiş başlığı (`.dn86`) renk:** altın yazı + koyu gölge önerildi. Reddedildi (glow yasağı). Karar: krem levha (#FFF3D6), koyu lacivert yazı (#0F1745), 2 px #D18E1C alt çizgi. Oyundaki kâğıt/fiş diliyle aynı.
6. **Beyaz kesme:** v85'te #FFFAF0, 1,2 sn'nin %40'ında beyaza çıkıp kalan %60'ta iner; beyazda hiç durmaz. Sahne değişimi tam beyaz anında olduğu için göz yeni fotoğrafı "yakalayamıyor". Karar: #FFF8EC (bir tık daha sıcak); 0,35 sn çıkış, 0,5 sn beyaz bekleme (değişim bu sırada), 0,35 sn iniş. Toplam yine 1,2 sn.

**Değişmeyen:** Haritaların çizim stili (v84–v85) korunur. Kullanıcı ekran görüntüsüyle İstanbul'u "bu olsun" diye gösterdi; o görüntüye dokunulmaz.

### 31.3 Tur 3 — Animasyon yönetmeni (zamanlama ve eğriler)

**Bakış açısı:** Hareketin ağırlığı, hızlanıp yavaşlaması, olayların sıklığı. "Ekran hiç donmasın, ama hiç telaş da olmasın."

**Bulgular:**
1. **Geçişte sahne donuyor ama müzik devam ediyor.** `trn` sırasında `step` duruyor. Bu doğru (geçişte büyüme olmamalı), ama bitiş anında (§3.1) taneler havada kalıyor. Karar: bitiş anı `trn`'den önce gelir; 1,0 sn boyunca `step` çalışır, yalnız oyuncu girdisi kapalıdır. Sonra kesme.
2. **Mama yayları sokakta hep aynı yükseklikte.** Tepe yüksekliği sabit 30 px. Karar: mesafenin %30'u, en az 12, en çok 60 px. Yakın hedefe alçak, uzağa yüksek atılır.
3. **Vapur hareketi düz hızlı.** İskeleye "çarpar gibi" duruyor. Karar: son 20 px'te hız yarıya iner (ease-out), kalkışta ilk 20 px'te ease-in. İskelede 0,5 sn bekleme.
4. **Küre dönüşü sürüklemeden sonra aniden normale dönüyor.** Karar: atalet 0,6 sn'de %80 söner (üstel), sonra varsayılan 0,22 rad/sn'ye 0,4 sn'de yumuşakça karışır.
5. **Halkalar (açılış):** v86 taslağı 3 halka, 0,25 sn aralık, her biri 0,9 sn. Halkanın büyümesi doğrusal. Karar: ease-out (`1-(1-t)^2`); alfa 1 → 0 doğrusal. Böylece halka hızlı başlar, sakin biter.
6. **"…doydu!" levhası:** taslakta 0,2 sn kayarak gelir. Karar: 0,22 sn ease-out, yukarıdan 12 px; 0,6 sn durur; kesmenin beyazı onu örter (ayrıca kaybolma animasyonu yok).
7. **Taneler:** bitiş anında 60 tane yukarı. Yerçekimi 380 px/sn², ilk hız 120–220 px/sn, yatay ±60. Ömür 0,9 sn. Taneler ekranın üst %20'sine çıkmaz (HUD'u örtmesin).

**Kararlar:** Tüm eğriler §30'daki çekim kâğıtlarına ve §18'deki kare kare anlatıma işlendi.

### 31.4 Tur 4 — QA (test edilebilirlik)

**Bakış açısı:** Her davranış bir smoke kontrolüyle ölçülebilmeli. "Güzel görünüyor" ölçüt değil.

**Bulgular:**
1. **Kesme sırasında aşama numarası ne?** Test, `fn81.stage`'i geçişin ortasında okursa eski mi yeni mi döner? Karar: `fn81.stage` geçişin başlangıcında yeni değeri alır. Ayrıca `fn81.trn` (0..1, yoksa -1) ve `fn81.cutFrom` okunur.
2. **`seen` dizisi:** hangi aşamaların gerçekten çizildiğini kaydeder. Smoke 3y-i bunu `[1,3,4,5]` (iç numaralar) ve sonra `close` ile karşılaştırır. Aşama 2 hiçbir zaman görünmemeli.
3. **Zaman kısaltma:** smoke gerçek 30–40 sn beklemez. `fn81.fill(n)` aşamayı anında %90 doldurur. Ama bu, bitiş koşulunu doğal yoldan sınamaz. Karar: bir kontrol (3y-i-5) gerçek zamanla İstanbul'u imleç benzetimiyle oynar; süre sınırı 32 sn (yok modeli 27,9 + pay).
4. **Rastgelelik:** smoke'ta tohum sabit olmalı. Karar: `fn81.seed(n)` final başlamadan önce çağrılır; `Math.random` yerine finalde `rnd81()` (mulberry32) kullanılır. Mevcut `Math.random` çağrıları sayıldı: 41 yer. Hepsi değiştirilir. Test dışında tohum `Date.now()`.
5. **Kapanışta "Herkes doydu." kaç sn'de görünür?** Ölçüt: 3,2 ± 0,15 sn.
6. **Atla:** her aşamada Atla bir sonraki aşamaya kesmeyle geçer. Hızlı art arda tıklama kesmeleri üst üste bindirmemeli. Karar: kesme sürerken (1,2 sn) ve bitiş anında (1,0 sn) Atla kapalıdır; kesme bitince açılır. Ayrıca iki basış arası en az 0,35 sn. Test: 2 sn içinde 10 tıklama → en çok 2 aşama ilerler.

**Kararlar:** §21 test arayüzüne `trn`, `cutFrom`, `seed` eklendi; §13'e 3y-i-5 ve Atla kontrolü eklendi.

### 31.5 Tur 5 — Performans mühendisi

**Bakış açısı:** Final, oyunun en ağır bölümü. Telefonda 30 fps altına düşmemeli. Masaüstünde en uzun kare 33 ms'yi geçmemeli.

**Bulgular (v85 ölçümü):**
- Kare süresi ortalama 2,3–4,9 ms, en uzun ~30 ms.
- En uzun kare, aşama başında `putImageData` ile tüm örtünün yeniden çizildiği kare.

**Bulgular (v86 riskleri):**
1. **İstanbul'da imleç dökmesi 0,04 → 0,03 sn.** Her dökme `dep3` ile r 8–12 daire boyar: en çok 452 hücre. Saniyede 33 dökme × 452 = 15 000 hücre/sn. Kabul edilebilir.
2. **Tane yağmuru:** her dökmede 5 tane, ömür 0,45 sn. Aynı anda en çok ~75 parçacık. `pAdd` havuzu 600. Sorun yok.
3. **Avrupa'da 4 tona geçiş:** örtü çizimi `fillRect` ile hücre başına yapılırsa 28 305 hücre × 10 Hz yüklenir. Karar: örtü `ImageData` tamponunda tutulur; yalnız değişen hücreler yazılır; kanvasa 10 Hz'de bir `putImageData`. Ton, hücrenin dolma zamanından okunur (`Uint16Array` yaş).
4. **Dünya `g5burst(c,3)`:** her çağrıda küre koordinatından enlem/boylama dönüşüm (asin, atan2). 0,04 sn'de bir, ucuz.
5. **Hayvan noktaları (4200):** tek tampona çizim zaten var. v86'da kalp sayısı artıyor (daha çok mama → daha çok beslenme). Karar: aynı anda en çok 80 kalp; fazlası çizilmez ama sayaç sayar.

**Kararlar:**
- Bütçe tablosu §26'ya eklendi.
- Kontrol: `fn81.longest` (en uzun kare, ms) her aşamada ölçülür. Smoke'ta sınır 50 ms (headless yazılım çizimi yavaş), elle testte 33 ms.

### 31.6 Tur 6 — Erişilebilirlik ve RM (azaltılmış hareket)

**Bakış açısı:** "Hareketi azalt" açık oyuncu finali görmeli, ama ekranda dönme, uçuşma, titreme olmamalı. Işığa duyarlı oyuncu için beyaz kesme riskli mi?

**Bulgular:**
1. **Beyaz kesme:** 0,35 sn'de koyu sahneden açık beyaza çıkış. Saniyede 3'ten fazla parlaklık değişimi yok, tek geçiş; WCAG 2.3.1 eşiğinin altında. Ama koyu uzaydan (dünya) beyaza geçiş yüksek kontrastlı. Karar: RM'de kesme beyaz değil krem (#F2E6CC) ve 1,6 sn (0,5 + 0,6 + 0,5).
2. **Küre dönüşü RM'de:** v85'te RM'de dönüş 0,08 rad/sn. Karar: RM'de dönüş yok. Küre İstanbul öne dönük sabit durur; oyuncu ←/→ ya da sürükleme ile döndürebilir (atalet yok, bıraktığı yerde durur). Yardım serpmesi kürenin arka yüzünü de doldurur, ama görünmez; doluluk halkası ilerlemeyi gösterir.
3. **Tane yağmuru RM'de:** yok. Dökme anında yalnız örtü boyanır.
4. **Halkalar RM'de:** tek halka, sabit, 1,2 sn göster-gizle (büyüme yok).
5. **Bitiş taneleri RM'de:** yok; levha kaymadan görünür.
6. **Kapanış RM'de:** göz kırpma ve kuyruk kalır (küçük, yavaş), kalpler yükselmez, sabit 4 kalp görünür.
7. **Ekran okuyucu:** HUD bölgesi `aria-live="polite"`; aşama değişince "2/4 İstanbul. İmleci şehrin üstünde gezdir." okunur. Sayaç her değişimde okunmaz (çok sık); yalnız aşama başında ve sonunda.
8. **Klavye:** dünyada ←/→ döndürür, Boşluk/Enter = Atla değil (yanlışlıkla geçmesin); Esc = Atla onayı yok, Esc doğrudan atlar. (Esc'nin oyunun başka yerinde "kapat" anlamı var; finalde kapatılacak pencere yok, "atla" ona en yakın anlam.)

**Kararlar:** §25 ve §11.2'ye işlendi.

### 31.7 Tur 7 — Yerelleştirme (TR/EN)

**Bakış açısı:** Her metin iki dilde, aynı uzunluk sınırında. Yer adları doğru.

**Bulgular:**
1. "Avrupa ve Türkiye" → "Europe and Türkiye" (resmî ad; "Turkey" değil).
2. "İstanbul" → "Istanbul" (İngilizcede noktalı İ yok).
3. "Mahalle doydu!" → "The neighbourhood is fed!". İngiliz yazımı oyunun geri kalanında da "neighbourhood" mu? Kontrol: `I18N.en`'de "neighborhood" 2 kez, "neighbourhood" 0 kez. Karar: oyunla tutarlı, Amerikan yazımı "neighborhood".
4. "Bütün dünya doydu!" → "The whole world is fed!".
5. "Herkes doydu." → "Everyone is fed." (v84'ten beri, korunur).
6. "Evimiz" → "Our home".
7. Uzunluk: en uzun TR metin "Avrupa ve Türkiye doydu!" (24 karakter), EN "Europe and Türkiye is fed!" (26). Dilbilgisi: "Europe and Türkiye are fed!" doğru. Karar: "are". Levha genişliği 30 karaktere göre; telefonda 13 px yazıyla sığar.
8. Sayaç biçimi: TR "12.480" (nokta binlik), EN "12,480". `fmtN()` dil kontrolü yapar mı? Evet (v81 `toLocaleString`). Korunur.
9. İpucu: "İpucu: imleci şehrin üstünde gezdir" / "Tip: move the pointer over the city". Telefonda: "Parmağını şehrin üstünde gezdir" / "Drag your finger over the city".

**Kararlar:** §8.2 tablolarına işlendi.

### 31.8 Tur 8 — Kullanıcı gözü (Tuna'nın söyledikleri)

**Bakış açısı:** Kullanıcının bu oturumdaki ve önceki oturumlardaki her cümlesi şartnamenin bir maddesine karşılık geliyor mu?

| Kullanıcının sözü | Karşılık | Durum |
|---|---|---|
| "mahalle görselinden sonra animasyon attığım fotoğraftaki yere gitsin" | §2: 1 → 3 doğrudan, §5 açılış | karşılandı |
| "yakından İstanbul'u oynamayalım" | §2, §12: aşama 2 silinir | karşılandı |
| "hala neyi zorluyorsun?" | §0.3 kök neden; §15 yayın doğrulaması | karşılandı |
| "1. foto mahalle 2. foto uzaktan istanbul 3. foto avrupa ve türkiye 4. foto dünya" | §1, §2, §8 gösterge 1/4–4/4 | karşılandı, ama "mahalle = sokak" onayı bekleniyor |
| "uzaktan istanbulu oynaması biraz zor az mama akıyor sıkıcı olmuş" | §5.3, §27 seçenek E | karşılandı |
| "daha çok mama aksın mouse olduğu yere" | §5.3: 0,03 sn, r 8–12, 5 tane | karşılandı |
| "dünya ve avrupa haritalarında kedi ve köpekler görünmesin" | §6, §7: hayvan çizilmez | karşılandı (v85'te yapıldı, v86 korur) |
| "kaydırıp durdurunca yazılar akmıyor" | §10 `visibilitychange` + bırakma | karşılandı (v85 + v86) |
| "bir güncelleme göremedim" | §0.4, §15: site eski sürüm sunuyor olabilir | **kullanıcıya bildirilecek** |
| "herkes doydu yazısının arkasındaki foto değişsin" | §9 (v84 aile fotoğrafı) | korunur |
| "dünya animasyonu daha uzaktan dönsün" | §7.1 `GRr` (v84) | korunur |
| "sadece kara olan yerler mamayla kaplanabilsin" | §7 `LAND5` (v84) | korunur |

**Bulgu:** "1. foto mahalle" sözü iki türlü okunabilir:
- (a) sokak (v85 aşama 1, bizim ev ve sokaktaki hayvanlar);
- (b) yakın İstanbul (v85 aşama 2, "mahalle83").

Kullanıcı aynı mesajda "yakından İstanbul'u oynamayalım" dediği ve v85 HUD'unda aşama 1'in başlığı zaten "Mahalle" olduğu için (a) seçildi. Rapor bunu açıkça sorar.

**Karar:** Şartname (a) ile yazılır. Kullanıcı (b) derse, değişiklik küçüktür: aşama 1 sokak yerine `mahalle83` kullanılır, sokak kapanış fotoğrafında kalır (zaten orada). Bu yedek yol §16'ya yazıldı.

### 31.9 Turların özeti

| Tur | Değişen madde sayısı | En önemli karar |
|---|---|---|
| 1 Oyun tasarımcısı | 4 | emek süreyi kısaltır, izleyen de ~30 sn'de ilerler |
| 2 Sanat yönetmeni | 5 | 4 altın ton her haritada, Ken Burns yok |
| 3 Animasyon yönetmeni | 7 | bitiş anı `trn`'den önce, ease eğrileri |
| 4 QA | 5 | `seed`, `trn`, gerçek zamanlı İstanbul testi |
| 5 Performans | 3 | Avrupa örtüsü ImageData + yaş tamponu |
| 6 Erişilebilirlik | 8 | RM'de krem kesme, sabit küre |
| 7 Yerelleştirme | 4 | "Türkiye", "are fed" |
| 8 Kullanıcı gözü | 1 | "mahalle = sokak" onayı sorulur |

---

## 32. Saniye saniye zaman çizelgeleri (üç oyuncu modeli)

Bu bölüm finali üç oyuncu modeli için saniye saniye anlatır. Modeller §27.1'deki gibidir: **hızlı**, **rahat**, **yok**. Sayılar §27 simülasyonundan ve §28 kuru uygulamasından gelir.

Amaç, uygulayıcının her an ekranda ne olması gerektiğini bilmesidir. Bir ekran kaydı bu tablolarla karşılaştırılarak "doğru mu" diye denetlenebilir.

Notlar:
- "t" aşamanın başından itibaren saniyedir. Geçişler ayrı satırdadır.
- "doluluk" ilgili aşamanın oranıdır (`homeFill`, `frac3`, `frac4`, `frac5`).
- Sayaç değerleri yuvarlaktır.

### 32.1 1/4 Mahalle — hızlı oyuncu (~20 sn)

| t | Ekranda | Doluluk | Beslenen |
|---|---|---|---|
| 0,0 | Kesmeden çıkış yok (final odadan başlar; oda → sokak geçişi v83 `win83`). Sokak tam ekran, HUD "1/4 · Mahalle". | 0 | 0 |
| 0,3 | Bizim evin kapısından ilk mama yayları; ilk 4 hayvan kapılardan çıkıyor. | 0,02 | 0 |
| 1,0 | Oyuncu imleci sokağa getiriyor; kepçe görünür; yaylar imlece yöneliyor. | 0,05 | 3 |
| 2,0 | Halka + "Evimiz" yazısı söner (açılış biter). Sokakta 25 hayvan. | 0,09 | 12 |
| 4,0 | Sokak iki ucundan hayvan akışı; yığınlar kaldırımda belirgin. | 0,18 | 30 |
| 6,0 | Alt kat pencereleri altın. İlk kalpler sürekli. | 0,28 | 48 |
| 8,0 | İkinci kat pencereleri dolmaya başlıyor. | 0,38 | 64 |
| 10,0 | Sokak ortası kalabalık. | 0,49 | 78 |
| 12,0 | Üçüncü kat. | 0,60 | 90 |
| 14,0 | — | 0,72 | 101 |
| 16,0 | Çatı penceresi dolmaya başlıyor. | 0,84 | 110 |
| 18,0 | `homeFill = 1`: kapıdan 8'li taşma demetleri. HUD "Evin doldu, taşıyor!". | 1,00 | 116 |
| 19,4 | `fedS = 120` → koşul sağlandı → `done86`. | 1,00 | 120 |
| 19,4–20,4 | **Bitiş anı:** levha "Mahalle doydu!", 60 tane kapıdan yukarı; girdi kapalı, `step` çalışıyor. | — | 124 |
| 20,4–21,6 | **Beyaz kesme** (0,35 çıkış + 0,5 beyaz + 0,35 iniş). Ortada `go(3)`. | — | — |

### 32.2 1/4 Mahalle — rahat oyuncu (~25 sn)
- İlk 4 sn imleç sokakta, sonra 4 sn yok (yaylar evin önüne rastgele iner), sonra yine 4 sn.
- Beslenme hızı hızlıdan ~%20 düşük; `homeFill = 1` ~22 sn'de; `fedS = 120` ~25 sn'de.
- Bitiş ~25 sn, kesme bitişi ~27,2 sn.

### 32.3 1/4 Mahalle — yok (30 sn)
- Yaylar rastgele; hayvanlar yine gelir.
- `homeFill = 1` ~27 sn'de, `fedS` 30 sn'de ~105.
- `el ≥ 30` → `done86`. Bitiş anı ve kesme aynen. Toplam 32,2 sn.
- **Önemli:** oyuncu hiçbir şey yapmasa da ev dolmuş olur (beslenen sayısına bağlı dolum hızlandırması: `el > 20` ise `homeFill` hedefi `(el-20)/10` ile tabanlanır). Böylece "Evin doldu" anı her oyuncuya görünür.

### 32.4 2/4 İstanbul — hızlı oyuncu (~15 sn)

| t | Ekranda | frac3 | Sayaç |
|---|---|---|---|
| 0,0 | Beyazdan çıkış: İstanbul kuşbakışı. Ev işareti, 1. halka. | 0,005 | 200 000 |
| 0,25 | 2. halka; "Evimiz" yazısı 0,2 sn'de belirir. | 0,006 | — |
| 0,6 | 1. meydan (eve en yakın) açılır; altın sütun. | 0,008 | — |
| 1,0 | Oyuncu imleci haritaya getirir; kepçe 0,15 sn'de belirir; tane yağmuru başlar. | 0,012 | — |
| 2,0 | Açılış biter, yazı söner. İmleç Avrupa yakasında 3 leke bırakmış. | 0,04 | 450 000 |
| 3,0 | İmlecin altında 30 hayvan noktası toplanıyor, kalpler. | 0,08 | — |
| 4,0 | 6 meydan açık. | 0,13 | 1,5 M |
| 6,0 | Lekeler birleşiyor; Avrupa yakası kıyısı altın şerit. | 0,25 | 3,2 M |
| 8,0 | Oyuncu Asya yakasına geçmiş; vapur iskeleye varıyor, r 16. | 0,37 | 5,5 M |
| 10,0 | Boğaz'da altın pırıltı belirgin. 16 meydanın hepsi açık. | 0,48 | 8,0 M |
| 12,0 | Kalan boşluklar: Haliç'in kuzeyi, Asya iç kesimi. | 0,58 | 10,2 M |
| 14,0 | — | 0,66 | 12,0 M |
| 15,3 | `frac3 ≥ 0,70` → `done86`. | 0,70 | 12,9 M |
| 15,3–16,3 | Bitiş anı "İstanbul doydu!", taneler Boğaz ortasından. | — | — |
| 16,3–17,5 | Beyaz kesme; `go(4)`. | — | — |

### 32.5 2/4 İstanbul — rahat (~21,5 sn)
- İlk 4 sn hızlıyla aynı.
- 4–8 sn imleç yok: meydanlar 0,6 sn'de bir açılmaya devam, büyüme 0,16.
- 8–12 sn imleç: oyuncu rastgele yerlerde (hedef seçimi rastgele), etkinlik %60.
- 12–16 sn yok; 16–20 sn imleç; 20 sn yardım serpmesi başlar.
- `frac3 = 0,70` ~21,5 sn.

### 32.6 2/4 İstanbul — yok (~27,9 sn)

| t | Ekranda | frac3 |
|---|---|---|
| 0–2 | Açılış. | 0,006 |
| 0,6–9,6 | 16 meydan sırayla açılır (eve en yakından). Her biri 4 → 40 px büyür. | 0,01 → 0,12 |
| 8,0 | **İpucu** (bir kez, 2,5 sn): "İpucu: imleci şehrin üstünde gezdir". | 0,10 |
| 10–20 | Meydan lekeleri birleşir; vapurlar 8–15 sn'de bir iskeleye mama bırakır. | 0,12 → 0,42 |
| 20,0 | Yardım serpmesi başlar (0,18 sn'de bir, r 16). | 0,42 |
| 24,0 | — | 0,57 |
| 27,9 | %70 → bitiş. | 0,70 |

Not: v85'te bu model 41,4 sn'ydi. Kullanıcının "sıkıcı" bulduğu durum buydu.

### 32.7 3/4 Avrupa ve Türkiye — hızlı (~13 sn)

| t | Ekranda | frac4 |
|---|---|---|
| 0,0 | Beyazdan çıkış: Avrupa haritası. İstanbul'da mor işaret ve altın leke (r = 8 + 14·0,70 ≈ 18). | 0,01 |
| 0,25 | Halkalar; "İstanbul" yazısı. | — |
| 0,3 | İlk serpme damlası, İstanbul'a 250 px içinde (Trakya). | — |
| 1,0 | Oyuncu imleci Balkanlar'a götürüyor. | 0,03 |
| 3,0 | Türkiye'nin batısı ve Yunanistan altın. | 0,12 |
| 5,0 | Yakın serpme biter, serpmeler her yerden (İspanya, İngiltere…). | 0,24 |
| 7,0 | Oyuncu İtalya ve Orta Avrupa'yı tarıyor. | 0,38 |
| 9,0 | — | 0,51 |
| 11,0 | Kalan: İskandinavya'nın güneyi, Kuzey Afrika kıyısı (görünen kısım). | 0,64 |
| 12,9 | `frac4 ≥ 0,75` → bitiş. | 0,75 |
| 12,9–13,9 | "Avrupa ve Türkiye doydu!", taneler İstanbul'dan. | — |
| 13,9–15,1 | Kesme; `go(5)`; altın küreye aktarılır. | — |

### 32.8 3/4 Avrupa — rahat (~17 sn) ve yok (~19,3 sn)
- **Rahat:** imleçli dönemlerde hızlıyla aynı eğim, imleçsiz dönemlerde serpme ve büyüme. 17 sn.
- **Yok:** yalnız serpme (0,25–0,4 sn) ve büyüme. 5 sn yakın serpme Türkiye–Balkanlar'ı doldurur. 19,3 sn'de %75. Süre sınırı 38 sn hiçbir modelde devreye girmez; o yalnız güvenlik ağıdır.

### 32.9 4/4 Dünya — hızlı (~22 sn)

| t | Ekranda | frac5 |
|---|---|---|
| 0,0 | Beyazdan çıkış: uzay, küre; Avrupa altın, İstanbul önde. | 0,04 |
| 0,25 | Halkalar İstanbul'dan küre üstünde. | — |
| 1,0 | Oyuncu küreyi sürükleyerek Asya'yı öne getiriyor. | 0,05 |
| 3,0 | İmleç Asya üstünde: `g5burst` r3, tane yağmuru. | 0,10 |
| 6,0 | Afrika. | 0,24 |
| 9,0 | Amerika'lar (sürükleme ile). | 0,42 |
| 12,0 | Avustralya, Güneydoğu Asya. | 0,60 |
| 15,0 | Kalan: Kanada kuzeyi, Sibirya, Grönland kenarları. Büyüme bunları kapatıyor. | 0,78 |
| 18,0 | Doluluk halkası 46/48. | 0,93 |
| 20,0 | Yardım serpmesi başlıyor (gerek kalmadı ama kural öyle). | 0,98 |
| 21,4 | `frac5 ≥ 0,999` → `fillLand5`, çember, zil. | 1,00 |
| 21,4–23,6 | "Bütün dünya doydu!", dönüş yavaşlar. | — |
| 23,6–24,8 | Kesme → kapanış. | — |

### 32.10 4/4 Dünya — rahat (~28 sn) ve yok (~33 sn)
- **Rahat:** sürükleme yok, yalnız imleç; arka yüz kendiliğinden dönüşle öne gelir (0,22 rad/sn → tam tur 28,6 sn). %99,9 ~28 sn.
- **Yok:** büyüme + 20 sn sonra yardım. ~33 sn. v85'te 40,4 sn.

### 32.11 Kapanış (11 sn, hepsi için aynı)

| t | Ekranda |
|---|---|
| 0,0–0,6 | Beyazdan iniş; sokak gün batımı fotoğrafı. |
| 0,6 | Kalpler yükselmeye başlar (10 adet, sırayla 0,4 sn arayla). |
| 1,5 | İlk göz kırpma (kedi). |
| 3,2 | "Herkes doydu." 0,5 sn'de belirir. |
| 6,2 | "Teşekkürler." altında belirir. |
| 9,0–11,0 | Karartma %0 → %45 (11 sn'deki bitiş ekranı karartmasına sıçramadan bağlanır). |
| 11,0 | Bitiş ekranı: Teşekkürler (jenerik), Odaya dön, Altın kaplama. |

### 32.12 Toplamlar

| Model | Mahalle | İstanbul | Avrupa | Dünya | Bitiş anları + kesmeler | Kapanış | Toplam |
|---|---|---|---|---|---|---|---|
| hızlı | 19,4 | 15,3 | 12,9 | 21,4 + 2,2 | 3 × 2,2 + 1,2 | 11 | **~90 sn** |
| rahat | 25 | 21,5 | 17 | 28 + 2,2 | 7,8 | 11 | **~112 sn** |
| yok | 30 | 27,9 | 19,3 | 33 + 2,2 | 7,8 | 11 | **~131 sn** |
| v85 (karş.) | 40 | 41 (+ yakın İst. ~35) | 38 | 40 | — | 11 | ~220 sn |

Önceki taslakta tahmin 100 / 120 / 140 sn idi. Saniye saniye hesap biraz daha kısa çıktı. Fark, bitiş anının tahminde 1,5 sn sayılmasından. Hedef "2 dakika civarı, hiçbir model 2,5 dakikayı aşmasın" sağlanıyor.

### 32.13 Atla ile en kısa yol
- Her aşamada Atla 2 sn sonra etkin. 4 kez Atla: 4 × (2 + 1,2) = 12,8 sn; ardından kapanış 11 sn. Toplam ~24 sn.
- Bitiş anı Atla'da gösterilmez (atlayan beklemek istemiyor). Ama sayaç ve doluluk o aşamanın sonuna atlar: `fill(n)`, `fedS` taban değerleri. Böylece bir sonraki aşamanın açılışı doğru başlar (örneğin Avrupa'daki İstanbul lekesi `frac3 = 0,70` ile çizilir).

---

## 33. Final durum makinesi

v85'te finalin durumu birkaç değişkene dağılmış:
- `stage`;
- `trn` (geçiş nesnesi ya da null);
- `closeT` (kapanış saati);
- `done` bayrakları (`d1..d5`);
- `S.fin81` (kayıtta aşama).

Hangi değişkenin hangi anda neyi temsil ettiği kodu okumadan bilinmiyor. v86 bunları tek bir durum makinesi olarak tanımlar. Kod yapısı zorunlu değil, ama davranış bu tabloya uymalı ve test arayüzü `fn81.st` bu adları döndürmeli.

### 33.1 Durumlar

| Durum | Anlamı | `fn81.stage` | Girdi | `step` |
|---|---|---|---|---|
| `room` | oda, altın paket, pencere (v83) | 0 | var | çalışır |
| `play` | bir aşama oynanıyor | 1/3/4/5 | var | çalışır |
| `done` | bitiş anı (1,0 sn; dünyada 2,2 sn) | aynı | **yok** | çalışır |
| `cut` | beyaz kesme (1,2 sn; RM 1,6) | yeni | **yok** | **durur** |
| `close` | kapanış fotoğrafı (11 sn) | 6 | Atla yok, tıklama yok | kapanış saati |
| `end` | bitiş ekranı (jenerik, odaya dön) | 6 | düğmeler | — |

### 33.2 Olaylar ve geçişler

| Şu durumdayken | Olay | Yeni durum | Yan etkiler |
|---|---|---|---|
| `room` | pencereden çıkış biter | `play(1)` | `seen.push(1)`, HUD 1/4 |
| `play(n)` | bitiş koşulu (doluluk ya da süre) | `done(n)` | levha, taneler, `mus81bell` (yalnız dünya) |
| `play(n)` | Atla | `cut(n → next)` | `fill(n)`, sayaç tabanı |
| `done(n)` | süre doldu | `cut(n → next)` | — |
| `cut(a → b)` | ortası (t = 0,5) | aynı | `go(b)`: sahne kurulumu, `np = 0`, `ring.length = 0`, `seen.push(b)` |
| `cut(a → b)` | süre doldu | `play(b)` ya da `close` | açılış halkaları başlar |
| `close` | 11 sn | `end` | `S.fin81 = 6`, kayıt |
| `end` | Odaya dön | (final kapanır) | `S.room81 = 1` |

`next(1) = 3`, `next(3) = 4`, `next(4) = 5`, `next(5) = close`. `go(2)` çağrılırsa `go(3)` olarak yönlendirilir (§2). Bu yalnız eski test ve göç güvenliği içindir; normal akışta hiç çağrılmaz.

### 33.3 Kayıt ve yeniden yükleme
- `S.fin81` yalnız iki anlam taşır: 0 = final bitmedi, > 0 = final görüldü (bitiş ekranı ve Odaya dön açılır). v85'te aşama numarası yazılıyordu. Yeniden yüklemede ara aşamadan başlamak hiç desteklenmedi; bu bilinçli bir karardır. Sayfa finalin ortasında yenilenirse final odadan baştan başlar.
- Eski kayıtta `S.fin81 = 2` olabilir (v85 yakın İstanbul'da kaydetmiş oyuncu). Anlamı aynı ("final başladı ama bitmedi" değil, v85'te de > 0 = görüldü). Göç gerekmez.
- **Kayıt anahtarı ve sürüm (53) değişmez.** v86 yeni alan eklemez. İpucu "bir kez" bilgisi oturum içi değişkendir (`hint86`), kayda yazılmaz. Final zaten bir kez oynanır; tekrar oynanırsa ipucu yine çıkar, zararsız.

### 33.4 Sekme gizlenince
- `visibilitychange` → gizli: `step` durur (zaten `requestAnimationFrame` durur), müzik `mus81` kısılır (v81 davranışı).
- Geri gelince ilk karede `dt` 0,1 sn'ye kırpılır. Uzun ara büyümeyi "zıplatmaz".
- `cut` sürerken gizlenirse, dönüşte kesme kaldığı yerden sürer (zaman `dt` kırpılı).
- `done` sürerken gizlenirse aynı.
- `close` sırasında gizlenirse kapanış saati durur; metinler geri gelince doğru zamanda belirir.

### 33.5 Pencere boyutu değişince
- `play` sırasında yeniden boyut: sanat kanvası `SC` yeniden hesaplanır. Sahne tamponları (`S3.c`, `EU.c`, `GC`) 800×450 sabit olduğu için yeniden hazırlanmaz, yalnız ölçeklenerek basılır.
- Kepçe ve imleç konumu yeni ölçeğe çevrilir.
- `cut` sırasında yeniden boyut: kesme sürer; yeni sahne yeni ölçekle kurulur.
- Telefonda dikeye çevirme: oyun CSS ile döner (`rotate`); imleç koordinat dönüşümü `ptr81()` zaten bunu hesaba katıyor (v81). v86 yeni etkileşimler de `ptr81()` kullanır.

### 33.6 Hata durumları
- `FIN83.ready` false iken final başlarsa (hazırlık bitmemiş): oda aşaması hazırlığın bitmesini bekler. Oda en az 4 sn sürdüğü için pratikte hiç beklenmez. Hazırlık 6 sn'yi aşarsa `FIN83.prep()` eşzamanlı tamamlanır (bir kerelik ~850 ms donma kabul).
- Bir sahne kurulumunda istisna olursa (`go(n)` içinde): hata kaydına yazılır (`trading-idle-hata`), aşama atlanır (`next(n)`'e kesme). Final hiçbir koşulda takılı kalmaz.
- `fn81.longest > 200 ms` olursa (ağır cihaz): o aşamada tane yağmuru ve kalpler yarıya iner (`lite86 = 1`). Bu yalnız görünüşü azaltır, süreleri değiştirmez.

## 34. Smoke 3y-i — adım adım test senaryoları

§13 kabul ölçütlerini listeler. Bu bölüm her ölçütün smoke'ta nasıl sınanacağını adım adım yazar. Kontroller `araclar/qa/smoke.js` içinde "3y-i" önekiyle eklenir. Her kontrol bağımsızdır (kendi sayfası ya da `fn81.reset()`).

Ortak hazırlık (her kontrol):
1. `?nomenu&dev` ile sayfayı aç, 1600×900, `deviceScaleFactor: 1`.
2. `localStorage` temiz; `S.pr = 3`, Altın Mama alınmış duruma getir (`dev67('fin')`).
3. `fn81.seed(86)`.
4. `fn81Start()`; `await until(() => fn81.st === 'play' && fn81.stage === 1, 8000)`.

### 34.1 3y-i-1 Akış sırası
1. Sırayla dört kez: `fn81.fill(fn81.stage)`, `until(st === 'play' && stage !== önceki)`.
2. Beklenen `fn81.seen`: `[1, 3, 4, 5]`.
3. Ardından `until(st === 'close')`.
4. **Geçme ölçütü:** `seen` eşit; `seen.includes(2) === false`.

### 34.2 3y-i-2 Kesme ve bitiş anı
1. `fn81.fill(1)`.
2. `until(st === 'done')`, zamanı kaydet: t0.
3. `until(st === 'cut')`, t1. Beklenen t1 − t0 ∈ [0,9 ; 1,15] sn.
4. Kesmenin ortasında (`fn81.trn ≈ 0,5`) bir ekran pikseli oku: renk #FFF8EC ± 6 (beyaz kesme), ya da RM'de #F2E6CC.
5. `until(st === 'play')`, t2. Beklenen t2 − t1 ∈ [1,1 ; 1,35].
6. `.dn86` levhasının metni "Mahalle doydu!".
7. Kesme sırasında `fn81.zoom === undefined` ya da 1 (zoomDraw kullanılmaz).

### 34.3 3y-i-3 Mahalle bitiş koşulu
1. Hareketsiz: `until(st === 'done', 33000)`; `fn81.el ∈ [29,5 ; 30,6]`.
2. Ayrı sayfa, imleç benzetimi: her 50 ms'de `mousemove` sokakta rastgele noktaya. `until(st === 'done', 33000)`; `fn81.el < 27`, `fn81.homeFill >= 1`, `fn81.fedS >= 120`.

### 34.4 3y-i-4 İstanbul açılışı
1. `fn81.fill(1)`, `until(stage === 3 && st === 'play')`.
2. İlk 0,5 sn içinde `fn81.rings >= 1`.
3. `fn81.label === 'Evimiz'` (EN: "Our home").
4. `fn81.homeAt` ekran koordinatı; kanvasta o noktada mor piksel (#6B4FB8 ± 10).
5. 2,5 sn sonra `fn81.label === ''`.
6. 60 hayvan noktası evin 40 px içinde `fd = 1`: `fn81.near(40).fed >= 55`.

### 34.5 3y-i-5 İstanbul gerçek zamanlı oyun
1. İmleç benzetimi: hızlı model (her 0,6 sn en yakın doymamış kara noktası, 400 px/sn). Hedef listesi `fn81.unfed3(8)`.
2. `until(st === 'done', 22000)`; `fn81.el <= 20`.
3. Ayrı sayfa, hareketsiz: `until(st === 'done', 34000)`; `fn81.el ∈ [22 ; 32]`.
4. Hareketsiz sayfada 8,5 sn'de `#hint86` görünür, 11 sn'de görünmez.

### 34.6 3y-i-6 İmleç akışı ve kepçe
1. İstanbul'da imleci kara bir noktaya getir, 1 sn titret (±3 px).
2. `fn81.pour` 1 sn içinde ≥ 28 (0,03 sn'de bir).
3. `fn81.scoop.vis === true`; kepçe konumu imlecin 18 ± 2 px üstü.
4. İmleci 5,5 sn bırak: `fn81.scoop.vis === false`.
5. Dokunmatik benzetimi (`touchstart/touchmove`): kepçe parmağın 40 ± 2 px üstü.
6. Su üstünde imleç: `fn81.pour` artar ama `frac3` artışı < 0,001.

### 34.7 3y-i-7 Hayvanlar Avrupa ve dünyada yok
1. `stage === 4`: `fn81.minis === 0`, kanvasta `FUR81` renkleri yok (örneklem 2000 piksel).
2. `stage === 5`: aynı; `fn81.g5a.n === 3600` (sayaç için var).

### 34.8 3y-i-8 Avrupa
1. Açılışta İstanbul lekesi: `fn81.eu.r0 ≈ 8 + 14·frac3` (± 0,5).
2. İlk 5 sn serpmelerin hepsi İstanbul'a ≤ 250 px: `fn81.drops.every(d => d.dist <= 250)`.
3. Hareketsiz `until(st === 'done', 40000)`; `fn81.el ∈ [15 ; 24]`.
4. Örtü 4 ton: kanvasta altın piksellerde en az 3 farklı `GOLD81` tonu.

### 34.9 3y-i-9 Dünya
1. İmleç küre üstünde 1 sn: `fn81.pour >= 22`, `frac5` artışı > 0,004.
2. Sürükle-bırak: `fn81.spin` bırakınca > 0,22; 0,6 sn sonra |spin − 0,22| < 0,3; 1,2 sn sonra < 0,02.
3. Hız kırpma: çok hızlı sürüklemede |spin| ≤ 6.
4. `fill(5)` → `until(st === 'done')`; 2,2 ± 0,15 sn sonra `cut`.

### 34.10 3y-i-10 Kapanış
1. `until(st === 'close')`, t0.
2. `#fc81t` (Herkes doydu.) opaklık > 0,5: t ∈ [t0 + 3,05 ; t0 + 3,9].
3. "Teşekkürler." t0 + 6,2 ± 0,2.
4. `until(st === 'end')`: t0 + 11 ± 0,3.
5. Kanvas ortası her 0,5 sn örneklendiğinde, kapanış boyunca piksel kaymasıyla oluşan fark sınırlı: aynı noktada (kalp ve göz bölgesi dışı) renk değişmez (Ken Burns yok).

### 34.11 3y-i-11 HUD ve gösterge
1. Her aşamada `.hd78 .st86` (div) metni "n/4".
2. `HS = .hd78 span` hâlâ sayaç metnini tutar (gösterge span değil div, çakışma yok).
3. EN'de "2/4 · Istanbul", "3/4 · Europe and Türkiye".
4. Telefon 667×375: HUD tek satır, taşma yok (`scrollWidth <= clientWidth`).

### 34.12 3y-i-12 Atla
1. Her aşamada 2,1 sn bekle, Atla → `cut`.
2. 2 sn içinde 10 tıklama: `seen.length` artışı ≤ 2.
3. Atla sonrası Avrupa'da İstanbul lekesi `frac3 = 0,70` varsayımıyla çizilir.

### 34.13 3y-i-13 RM
1. `matchMedia` RM benzetimi (`S.set.rm = 1`).
2. Kesme rengi krem, süre 1,6 ± 0,1.
3. Dünyada `spin === 0` (oyuncu dokunmadıkça).
4. `fn81.grains === 0` her aşamada.
5. Kapanışta kalp konumları sabit.

### 34.14 3y-i-14 Performans
1. Her aşamada 3 sn imleçli oyun, `fn81.longest < 50` ms (headless sınırı).
2. Ortalama kare < 8 ms.

### 34.15 3y-i-15 Teşekkürler
1. Jenerik aç, 1 sn bekle: `scrollTop` artıyor.
2. `touchstart`, 50 px kaydır, `touchend` yerine `blur` gönder: 1 sn sonra `scrollTop` yine artıyor.
3. `visibilitychange` (gizli → görünür): kaydırma sürüyor.
4. RM'de de kayıyor (hız yarı).

### 34.16 Eski kontroller
- v81e (`go(4)` sonra `go(5)`): v86'da `go(4)` Avrupa'dır; kontrol aynı kalır.
- v83 "3y-g" yakın İstanbul kontrolleri: silinir. Yerine 3y-i-4.
- v84 "3y-h" `cutDraw` kontrolü: korunur, süre ölçütü 1,2.
- v82 "mahalle82" görsel kontrolü: silinir (sahne yok).
- Toplam smoke kontrol sayısı: 312 − 6 (silinen) + 15 (3y-i) = **321**.

---

## 35. Ayar düğmeleri sözlüğü (bütün final sabitleri)

Finalin hissi yaklaşık 60 sabite bağlı. Bu bölüm her sabiti tek satırda tanımlar:
- **değer:** v86'da önerilen değer;
- **v85:** bugünkü değer (yoksa —);
- **artarsa / azalırsa:** ne olur;
- **güvenli aralık:** simülasyonla sınanmış aralık.

"v85" sütunu bu şartname yazılırken `index.html`'den okundu; "(doğrula)" yazan değerler kodda tek bir sabit olarak bulunamadı, uygulama oturumu `grep -n` ile doğrular.

Uygulama oturumu bu sabitleri tek bir nesnede toplar: `const F86 = {…}`, finalin başında. Böylece sonraki ayarlamalar tek yerden yapılır ve smoke `fn81.F` ile okur. Sabitler saf bölüme (`/*PURE-START*/`) girmez: ekonomiyle ilgisi yoktur, denge simülasyonunu etkilemez.

### 35.1 Ortak

| Ad | Değer | v85 | Artarsa | Azalırsa | Aralık |
|---|---|---|---|---|---|
| `doneT` | 1,0 sn | — | bitiş anı uzar, akış ağırlaşır | levha okunamaz | 0,8–1,4 |
| `doneTG` (dünya) | 2,2 sn | 2,2 | — | çember yarım kalır | 2,0–2,6 |
| `cutIn` | 0,35 sn | 0,48 (1,2 sn'nin %40'ı) | kesme yumuşar, yavaşlar | ani parlama | 0,3–0,5 |
| `cutHold` | 0,5 sn | 0 (beyazda bekleme yok) | beyaz uzun, boşluk hissi | sahne değişimi göze batar | 0,3–0,6 |
| `cutOut` | 0,35 sn | 0,72 | — | — | 0,3–0,5 |
| `cutCol` | #FFF8EC | #FFFAF0 | — | — | sıcak beyaz |
| `cutColRM` | #F2E6CC | kesme yok (RM'de 0,6 sn düz geçiş) | — | — | krem |
| `ringN` | 3 | — (yalnız yardım serpmesinde halka) | kalabalık | bağ zayıf | 2–3 |
| `ringGap` | 0,25 sn | — | — | — | 0,2–0,35 |
| `ringT` | 0,9 sn | — (90 px/sn, 60 px'te silinir) | — | — | 0,8–1,2 |
| `ringR` | 6 → 46 px (sanat) | 0 → 60 | — | — | 36–56 |
| `labelT` | 0,2 / 1,4 / 0,4 sn (giriş/dur/çıkış) | — | — | — | — |
| `doneGrains` | 60 | — | performans | coşku az | 40–80 |
| `grainG` | 380 px/sn² | — | taneler hemen düşer | süzülür | 300–450 |
| `skipArm` | 2,0 sn | — (doğrula) | atlamak zorlaşır | açılış atlanır | 1,5–3 |
| `skipGap` | 0,35 sn | — | — | çift basış | 0,3–0,5 |
| `hudFade` | 0,3 sn | — | — | — | — |

### 35.2 Mahalle

| Ad | Değer | v85 | Artarsa | Azalırsa | Aralık |
|---|---|---|---|---|---|
| `endFed1` | 120 | 300 | hızlı oyuncu da 30 sn bekler (v85 sorunu) | ev dolmadan biter | 100–160 |
| `endT1` | 30 sn | 40 | izleyen sıkılır | hikâye kısa kalır | 26–34 |
| `homeFloor` | `(el−20)/10` | — | — | izleyen evin dolduğunu görmez | — |
| `spawnGap` | 0,02–0,04 sn | aynı | — | — | — |
| `animMax` | 360 | 360 | performans | sokak boş görünür | 240–400 |
| `doorShare` | %55 | %55 | — | — | — |
| `walkV` | 22–34 px/sn | aynı | — | — | — |
| `eatT` | 0,4 sn | aynı | — | — | — |
| `arcH` | mesafe × 0,30 (12–60) | `arc(…,hgt)` çağrıya göre | — | — | 0,2–0,4 |
| `arcT` | 0,5–0,9 sn | — (doğrula) | — | — | — |
| `ptrShare` | %70 | %100 (imleç canlıysa hepsi) | imleç baskın, rastgele yaylar azalır | imleç etkisiz hissedilir | 60–80 |
| `ptrSpread` | ±18 / ±8 px | ±18 / ±8 | yığınlar imlece sıkışık | dağınık | — |
| `overflowGap` | 0,15–0,25 sn | aynı | — | — | — |

### 35.3 İstanbul

| Ad | Değer | v85 | Artarsa | Azalırsa | Aralık |
|---|---|---|---|---|---|
| `end3` | 0,70 | 0,70 | süre uzar (her +0,05 ≈ +3 sn) | "doydu" inandırıcı değil | 0,65–0,75 |
| `endT3` | 42 sn | 42 | — | — | güvenlik ağı |
| `pourGap3` | 0,03 sn | 0,04 | performans | "az mama" (kullanıcı) | 0,025–0,04 |
| `pourR3` | 8–12 | 6–10 | hızlı oyuncu 12 sn altına iner | — | 7–13 |
| `pourJit3` | ±6 px | ±5 | — | — | — |
| `rain3` | 5 tane | 4 | — | — | 4–6 |
| `rainV` | 80–110 px/sn | — | — | — | — |
| `rainLife` | 0,25 sn (dokunma 0,45) | — | — | — | — |
| `scoopUp` | 18 px (dokunma 40) | — | — | parmak örter | — |
| `scoopIdle` | 5 sn | — | — | — | — |
| `plazaGap` | 0,6 sn | 0,9 (`sqT`) | — | izleyen için yavaş | 0,5–0,9 |
| `plazaGrow` | 2,2 px/sn, en çok 40 | imleçte +1,4, en çok 40 | — | — | — |
| `plazaNear` | 34 px | 34 | — | — | — |
| `grow3` | 0,16 | 0,12 | lekeler hızlı birleşir, imleç etkisi azalır | yavaş | 0,12–0,2 |
| `help3` | 20 sn | 35 | — | izleyen 41 sn bekler (v85) | 15–25 |
| `helpGap3` | 0,18 sn | 0,18 | — | — | — |
| `helpR3` | 16 | 16 | — | — | — |
| `ferryDrop` | r 16 | aynı | — | — | — |
| `dotN` | 4200 (RM 1400) | aynı | — | — | — |
| `dotSeek` | 30 px / 10 px/sn | — | hayvanlar imlece "koşar" | toplanma görünmez | 20–40 / 8–14 |
| `homeDots` | 60 (40 px) | — | — | — | — |
| `heartMax` | 80 | — | — | — | — |
| `hintT` | 8 sn / 2,5 sn | — | — | — | — |
| `T3` | 2e5 + frac3^1,2 × 1,55e7 | aynı | — | — | — |

### 35.4 Avrupa ve Türkiye

| Ad | Değer | v85 | Artarsa | Azalırsa | Aralık |
|---|---|---|---|---|---|
| `end4` | 0,75 | 0,75 | — | — | 0,7–0,8 |
| `endT4` | 38 sn (RM 20) | aynı | — | — | güvenlik ağı |
| `pourGap4` | 0,03 | 0,04 | — | — | — |
| `pourR4` | 10–14 | 9–13 | — | — | — |
| `drop4` | 0,25–0,4 sn | aynı | — | — | — |
| `near4T` | 5 sn | 10 | izleyen yavaşlar (10 sn → 20,9) | Türkiye önce dolmaz | 4–7 |
| `near4R` | 250 px | 250 | — | — | — |
| `r0_4` | 8 + 14·frac3 | aynı | — | — | — |
| `tones4` | 4 | 1 | — | — | — |
| `istMark4` | 3×3 mor + krem kenar | altın nokta | — | — | — |

### 35.5 Dünya

| Ad | Değer | v85 | Artarsa | Azalırsa | Aralık |
|---|---|---|---|---|---|
| `end5` | 0,999 | aynı | — | — | — |
| `spin0` | 0,22 rad/sn (RM 0) | 0,22 (RM 0,08) | — | — | — |
| `spinMax` | 6 rad/sn | — | baş döndürür | — | 4–8 |
| `spinDecay` | %80 / 0,6 sn | anında | — | — | — |
| `burst5` | r 3, 0,04 sn | r 2, %50 | — | imleç etkisiz (v85) | r 2–4 |
| `rain5` | 3 | %50 olasılıkla 1 | — | — | — |
| `help5` | 20 sn | 35 | — | — | 15–25 |
| `helpR5` | 8 | 8 | — | — | — |
| `f4base` | 1,8e8 | aynı | — | — | — |
| `ringSeg` | 48 | aynı | — | — | — |
| `slowTo` | 0,08 rad/sn (bitişte) | aynı | — | — | — |

### 35.6 Kapanış

| Ad | Değer | v85 | Not |
|---|---|---|---|
| `closeT` | 11 sn | 11 | — |
| `txt1` | 3,2 sn | 3,5 | §9.2 |
| `txt2` | 6,2 sn | 6,5 | — |
| `hearts` | 10, 4 sn döngü, 28 px | 6 | RM 4 sabit |
| `blink` | 1,5 sn / 0,12 sn | — | — |
| `tail` | 0,3 sn, 2 kare | — | — |
| `dim` | 9–11 sn, %0 → %45 | 11 sn'de anında %45 | bitiş ekranına yumuşak bağlanır |
| `kenBurns` | **yok** | yok | taslak 4'teki %2 kaldırıldı (§31.2) |

### 35.7 Sabit değiştirme kuralı
1. Bir sabit "güvenli aralık" dışına çıkarılacaksa önce `araclar/denge/final86/sim.js` üç modelle çalıştırılır (yeni değer betiğe eklenir).
2. Toplam süre hiçbir modelde 150 sn'yi aşmamalı.
3. Hızlı model ile yok modeli arasındaki fark her aşamada en az %30 olmalı (emek hissedilir).
4. Sonuç `ofis/karar-gunlugu.md`'ye yazılır.

---

## 36. İzlenebilirlik matrisi (istek → bölüm → test)

Her satır bir kullanıcı isteğini, onu karşılayan şartname bölümünü ve onu ölçen smoke kontrolünü bağlar. Uygulama oturumu bitince bu tabloyu `docs/tasarim/v86-tasarim.md`'ye kopyalar ve "Durum" sütununu doldurur.

| # | İstek (kullanıcının sözü, kısaltılmış) | Bölüm | Kontrol | Elle test |
|---|---|---|---|---|
| 1 | mahalle görselinden sonra attığım fotoğraftaki yere gitsin | §2, §5.1, §18.1, §33.2 | 3y-i-1, 3y-i-4 | §22 madde 2 |
| 2 | yakından İstanbul'u oynamayalım | §2, §12 | 3y-i-1 (`seen` 2 içermez) | §22 madde 2 |
| 3 | 1 mahalle, 2 uzaktan İstanbul, 3 Avrupa ve Türkiye, 4 dünya | §1, §8, §32 | 3y-i-1, 3y-i-11 | §22 madde 1 |
| 4 | uzaktan İstanbul'u oynamak zor, az mama akıyor | §5.3, §27, §35.3 | 3y-i-5, 3y-i-6 | §22 madde 3 |
| 5 | daha çok mama aksın mouse olduğu yere | §5.3, §19.1, §30.3 | 3y-i-6 | §22 madde 3 |
| 6 | dünya ve Avrupa haritalarında kedi ve köpek görünmesin | §6.1, §7.1 | 3y-i-7 | §22 madde 5 |
| 7 | kaydırıp durdurunca yazılar akmıyor | §10 | 3y-i-15 | §22 madde 8 |
| 8 | bir güncelleme göremedim | §0.4, §15 | — (yayın) | §15 adımları |
| 9 | Herkes doydu'nun arkasındaki foto değişsin | §9 (v84, korunur) | 3y-i-10 | §22 madde 7 |
| 10 | dünya daha uzaktan dönsün | §7.1 (v84, korunur) | v84 3y-h | — |
| 11 | yalnız karalar mamayla kaplansın | §7 (v84, korunur) | v84 3y-h | — |
| 12 | (dolaylı) sıkıcı olmasın, akıcı olsun | §3, §31.1, §32 | 3y-i-2, 3y-i-3 | §22 madde 9 |

### 36.1 Ters yön: kullanıcının istemediği ama şartnamenin eklediği
Şartname bazı şeyleri kullanıcı açıkça istemeden ekliyor. Her biri için gerekçe:

| Ek | Gerekçe | Geri alınabilir mi |
|---|---|---|
| Bitiş anı "…doydu!" levhası | Beyaz kesme tek başına "neden geçtik?" sorusunu doğuruyor (v85 elle testi). Levha başarıyı adlandırır. | evet: `doneT = 0` |
| Mama kepçesi | Kullanıcı "mouse olduğu yere" dedi; kaynak görünmezse mama "nereden geliyor" belli değil. | evet: `scoop86` çizimi kapatılır |
| Aşama göstergesi 1/4…4/4 | Kullanıcı aşamaları numarayla anlattı ("1. foto… 4. foto"). | evet |
| İpucu (8 sn) | İstanbul'da imleç kullanmayan oyuncu etkileşimi hiç fark etmiyor. | evet |
| Hayvanların mamaya yürümesi | Mama dökülen yerde "doyma" görülsün. | evet: `dotSeek = 0` |
| Avrupa'da 4 altın ton | Görsel dil birliği. | evet: `tones4 = 1` |

Kullanıcı bunlardan birini istemezse tek bir sabitle kapatılır. Bu yüzden her ek `F86` içinde bir anahtara bağlıdır.

## 37. Sık sorulan sorular (uygulayıcı için)

**S1. Neden yakın İstanbul'u tamamen silmiyoruz da sahne kodunu bırakıyoruz?**
`mahalle83` hazırlık işi (`FIN83.S2`) ~180 ms sürüyor ve hiçbir yerde kullanılmayacak. Hazırlıktan çıkarılır (§12). Ama `go(2)` yönlendirmesi (2 → 3) eski testler ve olası eski çağrılar için kalır. Çizim fonksiyonu `scene2` ve `zoomDraw` ölü koddur, silinir. Silmemenin tek gerekçesi kullanıcının "1. foto mahalle"yi (b) anlamında kastetmiş olması (§31.8). O durumda `mahalle83` git geçmişinden geri getirilir. Bu yüzden silme ayrı bir kayıtta (commit) yapılır.

**S2. Sokak neden "Mahalle" adını taşıyor?**
v82'den beri HUD'da aşama 1 "Mahalle" diye geçiyor, ve kullanıcı "mahalle görselinden sonra" derken gördüğü ilk sahneyi kastediyor. Sokak bizim mahallenin sokağıdır. Ad değişmez.

**S3. İstanbul'a geçişte neden yakınlaşma/uzaklaşma (zoom) yok?**
v82–v84'te denendi: harita kamerası 16 → 4 kat uzaklaşırken mahalle görüntüsü İstanbul'a "oturmuyor", çünkü sokak yandan çizim, İstanbul kuşbakışı. Kullanıcı v84'te "uzaklaştığı zaman çok alakasız kalıyor" dedi. v84b'den beri beyaz kesme. v86 bunu bütün geçişlere yayar ve kesmenin içine bağ kuran öğeler (ev işareti, halka, "Evimiz") koyar.

**S4. İmleç hiç yoksa (telefonda dokunmadan izleyen) final yine biter mi?**
Evet. Her aşamanın süre sınırı var: 30 / 42 / 38 / güvenlik. Ayrıca yardım serpmeleri var. Ölçülen en uzun toplam ~131 sn.

**S5. Neden İstanbul %70'te bitiyor da %100'de değil?**
Son %30 küçük, dağınık boşluklardan oluşuyor (park köşeleri, dar kıyı şeritleri). Simülasyonda %70 → %90 hızlı oyuncuda +11 sn, izleyende +19 sn sürüyor. Bu süre "sıkıcı" bölgesi. Bitiş anında (1 sn) dolum hızlanarak görsel olarak %85'e çıkar (`fillTo(.85)`), böylece "doydu" inandırıcı görünür.

**S6. Dünyada neden %99,9?**
Dünya son aşama ve "Bütün dünya doydu!" yazacak. Yarım dolu küre yalan olurdu. Son kısım büyüme ve yardımla kendiliğinden kapanıyor; `fillLand5` kalan birkaç hücreyi tamamlar.

**S7. Bitiş anında oyuncu girdisi neden kapalı?**
Oyuncu 1 sn içinde tıklarsa bu, Atla gibi algılanıp kesme hızlanmamalı. Ayrıca levha okunmalı.

**S8. Kesme sırasında müzik ne olur?**
Müzik `mus81` aşama anahtarlarına göre değişir (`st`, `st`, `bo`, `cl`, `gl`). v86 iç numaralarla: 1 `st`, 3 `bo`, 4 `cl`, 5 `gl`; kapanış `'end'`, jenerik `'cr'`. Değişim kesmenin beyaz anında yapılır (0,5 sn bekleme içinde). v81 çapraz geçiş süresi 0,8 sn korunur.

**S9. `seen` neden iç numaralarla?**
Testler v81'den beri iç numaraları (1..5) kullanıyor. Görünen numaralar (1/4..4/4) yalnız HUD'da. Dönüşüm `VIS86 = {1:1, 3:2, 4:3, 5:4}`.

**S10. Kayıt değişiyor mu?**
Hayır. Ne anahtar, ne sürüm, ne yeni alan (§33.3).

**S11. Neden `Math.random` yerine `rnd81`?**
Smoke'un aynı finali iki kez aynı oynaması için (§31.4). Oyunun geri kalanı etkilenmez; `rnd81` yalnız final kapsamında.

**S12. RM'de final ne kadar sürer?**
Süre sınırları RM'de: mahalle 20, İstanbul 28, Avrupa 20, dünya 25. Toplam en çok ~105 sn. RM'de büyüme hızları aynı, yalnız görsel hareketler azalır.

**S13. Altın kaplama (`html[data-gold]`) finali etkiler mi?**
Hayır. Final kendi kanvasında çizilir; HUD ve düğmeler altın kaplamadan etkilenmez (v81 kuralı, `.hd78` kendi renklerini taşır).

**S14. Telefonda kepçe neden parmağın 40 px üstünde?**
Parmak ucu ~40 CSS piksel çapında bir alanı örter. Kepçe ve tane yağmuru parmağın altında kalırsa oyuncu mamanın aktığını görmez.

**S15. Atla ile atlanan aşama "doymuş" sayılır mı?**
Evet. `fill(n)` aşamayı bitiş değerine getirir ve sayaç tabanı uygulanır. Kapanıştaki "Herkes doydu." yine doğru olur.

## 38. Sözlük (final terimleri)

| Terim | Anlamı |
|---|---|
| **aşama** | finalin oynanan bir fotoğrafı (Mahalle, İstanbul, Avrupa ve Türkiye, Dünya) |
| **iç numara** | koddaki aşama numarası: 1, 3, 4, 5 (2 artık yok) |
| **görünen numara** | HUD'daki 1/4…4/4 |
| **bitiş anı** | aşama doyunca 1 sn'lik "…doydu!" levhası (`done86`) |
| **kesme** | 1,2 sn beyaz geçiş (`cutDraw`) |
| **açılış** | yeni aşamanın ilk 2 sn'si: halkalar, konum yazısı |
| **halka** | açılışta konumdan genişleyen 1 piksel çember |
| **konum yazısı** | "Evimiz", "İstanbul" (açılışta 1,4 sn) |
| **dökme** (`pour`) | imleç altına kalıcı altın boyama (`dep3/dep4/g5burst`) |
| **tane yağmuru** | dökmeyle birlikte görünen düşen 2×2 taneler (`pAdd`) |
| **kepçe** (`scoop86`) | imlecin üstündeki mama kaynağı çizimi |
| **serpme** | Avrupa'da kendiliğinden düşen mama damlası |
| **meydan** (`S3.squares`) | İstanbul'da fıskiye gibi altın yayan 16 nokta |
| **yardım** | süre geçince rastgele karaya kendiliğinden dökme |
| **büyüme** | 10 Hz komşu hücre yayılması |
| **doluluk** | `homeFill`, `frac3`, `frac4`, `frac5` |
| **sayaç** | HUD'daki "Beslenen" sayısı (geriye gitmez) |
| **hayvan noktası** | İstanbul'daki 3×2 piksel minik hayvan (4200) |
| **hazırlık** (`FIN83`) | final başlamadan önce sahnelerin arka planda çizilmesi |
| **kapanış** | sokak gün batımı aile fotoğrafı, 11 sn |
| **jenerik** | Teşekkürler ekranı (`crOpen81`) |
| **RM** | azaltılmış hareket (sistem ayarı ya da oyun ayarı) |
| **model** (hızlı/rahat/yok) | simülasyondaki oyuncu davranış tipi |
| **F86** | final sabitleri nesnesi (§35) |

---

## 39. Duygu yolculuğu: Altın Mama'dan jeneriğe

Bu bölüm finali sayılarla değil, oyuncunun yaşadığı duyguyla anlatır. Her sahnenin "neden var olduğunu" yazar. Uygulayıcı bir ayrıntıda kararsız kalırsa (bir öğe eklensin mi, bir hareket hızlansın mı), buradaki duyguya hizmet edip etmediğine bakar.

### 39.1 Öncesi: dört koşunun yükü
Oyuncu buraya 4–8 saatte geldi. Dört kez prestij yaptı; Taze Su, Süt, Ton Balığı ve en sonunda Altın Mama aldı. Her koşuda kediye bir ikram verdi ve kedi her seferinde biraz daha mutlu oldu. Ama oyunun asıl sorusu hiç sorulmadı: "Bu kadar parayı ne için kazandık?"

Final bu soruya cevap verir: **kediyle birlikte bütün dünyayı doyurmak için.** Kedi altın mamayı yalnız kendisi için değil, herkes için istedi.

Bu yüzden finalin her aşaması "biz" duygusuyla başlar ve "herkes" duygusuyla biter. Bizim ev → bizim mahalle → bizim şehir → bizim bölgemiz → bütün dünya → herkes doydu.

### 39.2 Oda: "Şimdi ne olacak?"
Oyuncu Altın Mama'yı kediye verdiğinde oda (v83) güneşle dolar. Altın paket masada açılır, mama taşar. Bu an şaşkınlıktır: "bu kadar çok mama mı?"

Pencere açılır ve kamera dışarı çıkar. Oyuncu ilk kez odanın dışını görür. Bu, 4–8 saattir hep aynı odaya bakan oyuncu için büyük bir andır. Pencereden çıkış (`win83`) v86'da değişmez.

### 39.3 Mahalle: "Bizim sokak"
Oyuncu sokağa iner ve kendi evini görür: ortada, mor çatılı, bir tık büyük. Evden altın mama yaylar hâlinde sokağa uçar. Kapılardan kediler, köpekler çıkar.

**İlk duygu sıcaklıktır:** "bunlar bizim komşularımız."

Oyuncu imleci sokağa getirir ve yayların imlece döndüğünü görür. Bu, finaldeki ilk etkileşim dersidir: *imleç mamanın nereye gideceğini söyler*. İpucu yazısına gerek kalmadan öğrenilir. Hayvan imlecin altındaki mamaya koşar, yer, başının üstünde kalp belirir.

Ev pencere pencere dolar ve sonunda taşar: "evimiz doldu, artık dağıtabiliriz." Bu, hikâyenin ilk dönüm noktasıdır. Bolluk artık bizim evimize sığmıyor.

**"Mahalle doydu!"** Oyuncu ilk kez başarıyı adıyla okur. Beyaz kesme gelir.

### 39.4 İstanbul: "Bizim şehir"
Beyazdan İstanbul çıkar, kuşbakışı. Oyuncu bir an yönünü kaybeder: neredeyiz? Hemen mor bir işaret, halkalar ve "Evimiz" yazısı belirir. **Bağ kurulur:** "evimiz burada, bu koca şehrin içinde küçücük bir nokta."

Bu, finalin en önemli ölçek dersidir. Mahalle bütün ekranı kaplıyordu; şimdi bir nokta. v82–v85'te bu dersi kamera hareketiyle vermeye çalıştık (yakınlaşma, uzaklaşma) ve başaramadık. v86 aynı dersi bir işaret ve bir kelimeyle verir.

Sonra oyun başlar. İmleç şehrin üstüne gelince bir kepçe belirir ve mama şelale gibi akar. **Kullanıcının istediği his budur:** "mouse olduğu yere daha çok mama aksın." İmlecin geçtiği yerde altın iz kalır. Minik hayvan noktaları altına yürür, kalpler yağar.

Oyuncu bir süre sonra stratejiyi keşfeder: boş yerlere git, meydanların yanından geç (meydanlar açılır), vapur iskelelerine dikkat et. Ama strateji zorunlu değil; hiçbir şey yapmayan oyuncu için meydanlar kendiliğinden açılır.

**İstanbul aşamasının duygusu "akış"tır.** Oyuncu bir şeyi doğru yapmaya çalışmıyor; elini gezdiriyor ve şehir altına boyanıyor. Boyama kitabı hissi. Kullanıcının "sıkıcı" dediği v85'te bu his yoktu, çünkü mama azdı ve imleç etkisizdi.

**"İstanbul doydu!"** Boğaz'ın ortasından taneler yükselir.

### 39.5 Avrupa ve Türkiye: "Bizim bölgemiz"
Beyazdan bir harita çıkar. Türkiye tanıdık şekliyle hemen fark edilir. Yine mor işaret ve "İstanbul" yazısı: az önce doyurduğumuz şehir artık bir nokta.

Bu aşama İstanbul'dan **daha hızlı ve daha geniş** hissettirmeli. Oyuncu artık ne yapacağını biliyor; imleç dökmesi daha geniş (r 10–14) ve serpmeler gökyüzünden yağıyor. İlk 5 saniye serpmeler Türkiye ve Balkanlar'a düşer: önce komşular doyar. Sonra her yere.

**Duygu "cömertlik"tir:** sınır yok, deniz dışında her yer doyuyor. Hayvan noktası yok (kullanıcı istemedi), bu yüzden doyma, haritanın renginin değişmesiyle görülür. Yeşil kara altına döner.

**"Avrupa ve Türkiye doydu!"**

### 39.6 Dünya: "Herkes"
Beyazdan uzay ve dönen bir küre çıkar. Avrupa zaten altın; az önce yaptığımız iş kürede yerinde duruyor. Halkalar İstanbul'dan yayılır.

Oyuncu küreyi sürükleyip döndürebileceğini keşfeder (sürükleme, Avrupa'dan sonraki doğal hareket). Kıtaları tek tek öne getirir ve doyurur.

**Duygu "tamamlama"dır:** doluluk halkası parça parça dolar, son kıyılar altına döner. %99,9'da kürenin çevresine altın bir çember çizilir, zil çalar, küre yavaşlar. **"Bütün dünya doydu!"**

### 39.7 Kapanış: "Eve dönüş"
Beyazdan sokak çıkar, ama artık gün batımı. Aynı sokak; mahalle aşamasının başladığı yer. Ortada kedi ve Bobby, aralarında altın mama kabı. Çevrede oturan hayvanlar: mahalle aşamasında doyurduklarımız.

**Bu, finalin en önemli anıdır:** dünyayı dolaştık ve eve döndük. Ölçek yeniden küçüldü. Büyük olan şey (dünya) bize küçük bir şeyle (sokakta bir aile fotoğrafı) anlatılıyor.

Kedi göz kırpar, Bobby kuyruk sallar, kalpler yükselir. **"Herkes doydu."** Sonra "Teşekkürler."

Ken Burns hareketi (yavaş yakınlaşma) bu yüzden kaldırıldı. Fotoğraf sabit durmalı. Bir aile fotoğrafı kıpırdamaz; içindekiler kıpırdar.

### 39.8 Jenerik: "Kim yaptı?"
Teşekkürler ekranı yavaşça kayar. Oyuncu durdurup okuyabilir, bırakınca devam eder. Bu, oyuncunun kendi hızında vedalaşmasıdır. Kullanıcının "kaydırıp durdurunca akmıyor" şikâyeti bu vedayı bozuyordu; v85 ve v86 bunu kapatır.

### 39.9 Duygu eğrisi (özet)

| An | Duygu | Yoğunluk (1–5) | Görsel taşıyıcı |
|---|---|---|---|
| Oda | şaşkınlık | 3 | altın paket, güneş |
| Pencere | merak | 3 | dışarı çıkış |
| Mahalle başı | sıcaklık | 2 | ev, komşular |
| Ev taşar | gurur | 4 | taşma demeti |
| Mahalle doydu | başarı | 3 | levha |
| İstanbul başı | ölçek şaşkınlığı | 4 | işaret, "Evimiz" |
| İstanbul gövde | akış | 3 | kepçe, şelale |
| İstanbul doydu | başarı | 3 | levha |
| Avrupa | cömertlik | 3 | serpme yağmuru |
| Dünya başı | büyüklük | 4 | küre |
| Dünya sonu | tamamlama | 5 | çember, zil |
| Kapanış | huzur | 5 | aile fotoğrafı |
| Jenerik | veda | 2 | kayan yazı |

Eğrinin iki tepesi var: ev taşarken (4) ve dünya tamamlanınca (5). Aralarda 3'te dinlenir. Kapanış yoğunluğu yüksek ama sakin bir 5'tir: heyecan değil, duygusallık. **Hiçbir anda yoğunluk iki adım birden düşmemeli:** dünya sonu 5'ten kapanış 5'e, kapanıştan jenerik 2'ye karartmayla yavaş iner (§9.2, 9–11 sn).

### 39.10 Yapılmaması gereken duygu hataları
1. **Telaş:** sayaç çok hızlı akarsa, taneler çok fazlaysa, her şey aynı anda hareket ederse final "kumarhane" gibi görünür. Kumarhane hissi oyunun trading temasıyla zaten riskli. Final bunun tersi olmalı: cömertlik. Sayaç yumuşak artar; büyük sayılar (milyar) yalnız dünyada.
2. **Yalnızlık:** Avrupa ve dünyada hayvan yok. Bu, haritalar boş ve soğuk görünme riski taşır. Çözüm: mor İstanbul işareti (bizden bir parça) ve sıcak altın tonları. Altın örtü canlı olmalı (4 ton, taze/eski ayrımı).
3. **Kopukluk:** her kesmede oyuncu "neredeyim?" diye sorar. Çözüm: her açılışta bir önceki fotoğraftan bir bağ (ev → İstanbul işareti, İstanbul → Avrupa'daki işaret, Avrupa'nın altını kürede yerinde).
4. **Bekletme:** oyuncu bir aşamanın bitmesini beklerken "ne zaman biter?" diye düşünmemeli. Çözüm: süreler kısa (§32), aşama göstergesi 1/4…4/4 ne kadar kaldığını söyler.
5. **Kandırma:** "doydu" yazıp yarım dolu harita göstermek. Çözüm: bitiş anında dolum %85'e hızlanır (§37 S5); dünyada %99,9.

---

## 40. Görsel kalite denetimi (ekran görüntüsüyle)

Smoke sayıları ölçer, ama "güzel mi, kullanıcının istediği gibi mi" sorusunu ancak göz cevaplar. Bu bölüm, uygulama oturumunun alması gereken ekran görüntülerini ve her birinde nelere bakacağını tanımlar. Görüntüler `docs/tasarim/v86-ekran/` klasörüne kaydedilir. Her görüntü için bir "geçer / kalır" listesi var. Bir madde kalırsa, kayıt yapılmadan önce düzeltilir.

Görüntüler `araclar/qa/v62-ekran.js` ile değil, final için ayrı bir küçük betikle alınır (`fn81.seed(86)`, `fn81.fill`, belirli `t` değerleri). Betik scratchpad'de kalabilir. Çözünürlük 1600×900, `deviceScaleFactor: 2` (kullanıcı görecek). Telefon görüntüleri için Playwright'ın "iPhone 13" yatay aygıtı (844×390).

### 40.1 G1 — Mahalle, t = 6 sn, imleç sokak ortasında
**Bakılacaklar:**
- Bizim ev ortada, mor çatı belirgin, diğer evlerden ayırt ediliyor.
- Alt kat pencereleri altın, üst katlar henüz değil.
- Yaylar imlece doğru; imlecin çevresinde yığınlar var.
- Kepçe yok (mahallede kepçe kullanılmaz; mama evden uçar). Bu bilinçli bir karar: mahallede kaynak ev, sonraki aşamalarda kaynak kepçe.
- HUD üstte tek satır: "1/4 · Mahalle — Mama kendiliğinden akıyor · imleçle yön ver". Taşma yok.
- Atla sağ altta, HUD'la çakışmıyor.

**Kalır:**
- Yaylar imlece değil rastgele gidiyor.
- Ev dolumu yukarıdan aşağı (yanlış yön).
- HUD iki satıra kırılıyor.

### 40.2 G2 — Mahalle bitiş anı, t = bitiş + 0,4 sn
**Bakılacaklar:**
- Krem levha ekranın üst üçte birinde, ortalı: "Mahalle doydu!". Lacivert yazı, altın alt çizgi.
- Taneler evin kapısından yukarı yayılıyor, HUD'a ulaşmıyor.
- Hayvanların çoğu oturuyor.
- Glow, gölge, parlama yok.

**Kalır:**
- Levha HUD'u örtüyor.
- Taneler ekranın tepesine çıkıyor.

### 40.3 G3 — Kesme ortası (beyaz)
**Bakılacaklar:**
- Ekran tamamen sıcak beyaz (#FFF8EC), eski ve yeni sahneden iz yok.
- HUD gizli (kesmede HUD 0,3 sn'de söner, yeni aşamada geri gelir).
- Atla gizli.

**Kalır:**
- Eski sahne beyazın altından görünüyor (yanlış zamanlama).
- Saf beyaz #FFFFFF.

### 40.4 G4 — İstanbul açılış, t = 0,6 sn
**Bakılacaklar:**
- Kullanıcının ekran görüntüsüyle **aynı kadraj**: Boğaz, iki yaka, Haliç, Marmara kıyısı. Bu görüntü kullanıcının gönderdiği görüntüyle yan yana konur. Kadraj farkı 20 pikseli geçmemeli.
- Mor ev işareti Avrupa yakasında (Beyoğlu–Şişli civarı, `C82`).
- En az 2 halka görünüyor.
- "Evimiz" yazısı işaretin üstünde, okunur.
- 60 hayvan noktası işaretin çevresinde.

**Kalır:**
- Kadraj farklı (yakınlaştırılmış ya da kaymış).
- İşaret denizde.
- Yazı işareti örtüyor.

### 40.5 G5 — İstanbul oyun, t = 8 sn, hızlı model
**Bakılacaklar:**
- İmlecin üstünde kepçe; kepçeden aşağı tane yağmuru.
- İmlecin geçtiği yollarda altın izler (lekeler birleşmiş).
- Altın 4 ton: taze açık, eski koyu.
- Hayvan noktaları altın lekelerin üstünde toplanmış; kalpler görünüyor.
- En az 6 meydan açık, altın sütunlar.
- Boğaz'da tek tük altın pırıltı pikselleri.
- HUD sayacı milyonlarda.

**Kalır:**
- Kepçe imleci örtüyor ya da imleçten uzak.
- Altın tek ton.
- Lekeler denize taşmış.

### 40.6 G6 — İstanbul, imleçsiz, t = 8,5 sn
**Bakılacaklar:**
- İpucu yazısı görünüyor: "İpucu: imleci şehrin üstünde gezdir". Ekranın alt ortasında, krem küçük levha.
- Meydanlar açılmış, lekeler büyüyor.

### 40.7 G7 — İstanbul bitiş anı
**Bakılacaklar:**
- Harita en az %80 altın görünüyor (bitiş anında %85'e hızlanmış).
- Levha "İstanbul doydu!".
- Taneler Boğaz'ın ortasından.

### 40.8 G8 — Avrupa açılış, t = 0,6 sn
**Bakılacaklar:**
- Bütün Avrupa ve Türkiye görünüyor: İngiltere, İspanya, İtalya, Yunanistan, Karadeniz, Türkiye'nin doğu ucu.
- Türkiye açık yeşil, sınırı krem.
- İstanbul'da mor 3×3 işaret ve çevresinde altın leke.
- "İstanbul" yazısı okunur.
- Hayvan yok.

**Kalır:**
- Türkiye'nin doğusu kesik.
- İşaret mor değil.

### 40.9 G9 — Avrupa oyun, t = 7 sn
**Bakılacaklar:**
- Türkiye ve Balkanlar büyük ölçüde altın.
- Serpme damlaları görünüyor (6 tanelik düşüşler).
- Kepçe ve tane yağmuru imleçte.
- Altın kıyıda duruyor, denize geçmiyor.
- 4 ton.

### 40.10 G10 — Dünya açılış
**Bakılacaklar:**
- Küre ekranın ortasında, HUD'la çakışmıyor.
- Avrupa altın, İstanbul önde.
- Halkalar küre üstünde, kürenin dışına taşmıyor.
- Uzay koyu lacivert #070A18, krem değil (v85 hatası tekrar etmesin).
- Yıldızlar sabit.
- Hayvan yok.

### 40.11 G11 — Dünya sürükleme
**Bakılacaklar:**
- Amerika öne gelmiş, imleç altında tane yağmuru.
- Doluluk halkası kısmen dolu.

### 40.12 G12 — Dünya bitişi
**Bakılacaklar:**
- Bütün karalar altın, denizler mavi.
- Kürenin çevresinde altın çember.
- "Bütün dünya doydu!".

### 40.13 G13 — Kapanış, t = 4 sn
**Bakılacaklar:**
- Sokak gün batımı, sıcak renkler.
- Kedi ve Bobby ortada, kap aralarında.
- "Herkes doydu." okunur, fotoğrafın önemli kısmını (kedi, Bobby) örtmüyor.
- Kalpler yükseliyor.

### 40.14 G14 — Kapanış, t = 7 sn
- "Teşekkürler." de görünüyor.
- Fotoğraf G13 ile aynı kadrajda. Piksel kayması yok; iki görüntü kalpler ve göz dışında birebir aynı.

### 40.15 G15–G18 — Telefon (844×390)
- G15 Mahalle: HUD tek satır, Atla dokunma alanı ≥ 44 px.
- G16 İstanbul: dokunma benzetimi, kepçe parmağın 40 px üstünde.
- G17 Avrupa: Türkiye'nin tamamı görünüyor.
- G18 Kapanış: yazılar okunur (≥ 13 px).

### 40.16 G19–G20 — İngilizce
- G19 İstanbul açılış: "Our home", HUD "2/4 · Istanbul".
- G20 Avrupa bitiş: "Europe and Türkiye are fed!".

### 40.17 G21 — RM
- Dünya: küre sabit, tane yok.
- Kesme krem.

### 40.18 Karşılaştırma levhası
Uygulama oturumu, kullanıcının gönderdiği İstanbul ekran görüntüsü ile G4'ü yan yana tek bir görüntüde birleştirir: `v86-ekran/karsilastirma.jpg`. Raporda bu gösterilir. Kullanıcının "attığım fotoğraftaki yere gitsin" isteğinin karşılandığının en açık kanıtıdır.

Kullanıcının görüntüsü depoda değilse (sohbet eki), oturum bunu `docs/tasarim/v86-ekran/kullanici-istanbul.jpg` olarak kaydedemez. O durumda G4 tek başına gösterilir ve raporda "gönderdiğiniz görüntüdeki kadraj" diye anılır.

### 40.19 Görsel denetimin sırası
1. Önce masaüstü TR (G1–G14).
2. Sonra telefon (G15–G18).
3. Sonra EN (G19–G20).
4. En son RM (G21).

Her görüntüye bakılır, "Kalır" maddelerinden biri görülürse düzeltilip yalnız o görüntü yeniden alınır. Bütün görüntüler geçmeden smoke'a başlanmaz (smoke 12–14 dk sürüyor; görsel hata smoke'ta yakalanmaz).

---

## 41. Düşünülen ve reddedilen seçenekler

Final için bu oturumda ve önceki oturumlarda (v78–v85) birçok seçenek denendi ya da tartışıldı. Bu bölüm her birini, neden reddedildiğini ve hangi koşulda yeniden düşünülebileceğini kaydeder. Amaç, gelecekteki bir oturumun aynı yolu yeniden yürümemesidir. v82–v85 arasında aynı sorun (mahalleden İstanbul'a geçiş) dört kez farklı yollarla çözülmeye çalışıldı ve kullanıcı dördünde de memnun kalmadı.

### 41.1 Kamera ile sürekli uzaklaşma (v82, v83)
**Fikir:** Mahalleden İstanbul'a, oradan dünyaya tek bir kesintisiz kamera hareketi. "Powers of Ten" belgeseli gibi.

**Neden reddedildi:**
- Sokak yandan çizilmiş bir sahne, harita kuşbakışı. İki bakış açısı arasında kesintisiz geçiş için ya sokağın kuşbakışı bir hâli gerekir (v82 `mahalle82`, v83 `mahalle83`) ya da bir "yükselme" sahnesi (v83 bulut katmanları).
- İkisi de denendi. Kuşbakışı mahalle sokaktan "alakasız" göründü (kullanıcı v84: "uzaklaştığı zaman çok alakasız kalıyor"). Bulut sahnesi ise yavaş ve boş göründü.
- Ayrıca piksel sanatında sürekli ölçek değişimi titreme yapar: her ara ölçekte pikseller farklı yuvarlanır.

**Yeniden düşünülme koşulu:** her ölçek için ayrı, el yapımı ve birbirine oturan çizimler olursa. Bu, bu oyunun kapsamını aşar.

### 41.2 Yakın İstanbul'un oynanması (v83–v85)
**Fikir:** Mahalleden sonra İstanbul'un yakın bir kesiti (4× yakınlaştırılmış Boğaz haritası, `mahalle83`) oynanır, sonra uzak İstanbul.

**Neden reddedildi:** Kullanıcı açıkça istemedi: "yakından İstanbul'u oynamayalım". Ayrıca aynı yer iki kez doyuruluyor ve final uzuyordu (v85 ~220 sn).

**Yeniden düşünülme koşulu:** yok. Kullanıcı kararı.

### 41.3 Sadece izlenen final (etkileşimsiz)
**Fikir:** Final bir sinematik olsun; oyuncu yalnız izlesin. Daha kısa, daha kontrollü.

**Neden reddedildi:**
- Kullanıcı v80'den beri "haritada imleçle besleme" istiyor, ve v86 isteğinde de "mouse olduğu yere daha çok mama aksın" diyor. Etkileşim, kullanıcının finalden beklediği şey.
- Ayrıca 4–8 saatlik bir idle oyunun ödülü pasif olursa oyuncu "ben yapmadım" hisseder.

**Uzlaşma:** İzleyen oyuncu da finali bitirir (yardım serpmeleri, süre sınırı). Etkileşim zorunlu değil ama ödüllendirilir.

### 41.4 Her aşamada başarısızlık / süre baskısı
**Fikir:** "60 saniyede İstanbul'u doyur" gibi bir hedef; başaramazsa tekrar.

**Neden reddedildi:** Final bir ödül, sınav değil. Oyunun genel tonu ("dengeli olgun", "göz yormayan") baskıyla uyuşmaz. Ayrıca telefonu bırakan oyuncu sonsuza dek takılırdı.

### 41.5 Avrupa yerine doğrudan Türkiye haritası
**Fikir:** İstanbul → Türkiye → dünya. Avrupa'yı atla.

**Neden reddedildi:** Kullanıcı "avrupa ve türkiye" dedi. Ayrıca Türkiye haritası tek başına dünyaya geçişte çok küçük kalır: küre üzerinde Türkiye ~20 piksel. Avrupa ile birlikte ~90 piksel, kürede tanınır bir altın alan bırakır.

### 41.6 Avrupa ve dünyada hayvanlar
**Fikir:** v83–v84'te Avrupa ve dünya haritalarında minik hayvan noktaları vardı (360 / 3600).

**Neden kaldırıldı:** Kullanıcı istemedi ("kedi ve köpekler görünmesin"). Haritanın ölçeğinde hayvanlar gerçekçi görünmüyor: kıtanın üstünde 3 piksellik kedi şehirden büyük. Dünyada 3600 hayvan beslenme sayacı için sayılır ama çizilmez.

### 41.7 Kepçe yerine sistem imlecinin değişmesi
**Fikir:** CSS `cursor: url(...)` ile imleci mama kepçesine çevirmek.

**Neden reddedildi:**
- Özel imleç görüntüleri tarayıcılara göre farklı ölçeklenir. Yüksek DPI'da bulanık olur, piksel sanatı bozulur.
- Dokunmatikte imleç yok; kepçe yine kanvas üstünde çizilmek zorunda.
- Tek bir yol (kanvasta çizim) her iki durumu da kapsar.

**Karar:** Sistem imleci kalır (oyuncu nereye işaret ettiğini kaybetmesin), kepçe 18 px üstünde çizilir.

### 41.8 Tıklayınca ekstra mama
**Fikir:** Her tıklama bir "mama bombası" (büyük r).

**Neden reddedildi:** v83'te kaldırıldı ("dokunma ekstra vermez"). Tıklama ödüllendirilirse oyuncu tıklamaya başlar ve final bir tıklama oyununa döner; bileği yorar. Gezinme (hover) daha sakin ve aynı derecede etkili.

### 41.9 Ken Burns kapanış
**Fikir (taslak 4):** Kapanış fotoğrafında %2 yavaş yakınlaşma.

**Neden kaldırıldı:** §31.2. Piksel sanatında kayma titreşimi; "aile fotoğrafı kıpırdamaz".

### 41.10 Kesme yerine kararma (siyah)
**Fikir:** Aşamalar arasında siyaha geçiş.

**Neden reddedildi:** Siyah "son" hissi verir: oyuncu finalin bittiğini sanabilir. Beyaz "flaş, yeni fotoğraf" hissi verir. Kullanıcı "1. foto, 2. foto" diye düşünüyor; fotoğraf makinesi flaşı bu dile uyuyor. RM'de krem (yumuşak beyaz).

### 41.11 Aşamalar arası "kart" ekranı
**Fikir:** Her aşamadan önce "2/4 İstanbul" yazan tam ekran bir kart, 2 sn.

**Neden reddedildi:** Akışı böler ve süreyi uzatır (4 × 2 sn). Aynı bilgi HUD göstergesinde ve açılıştaki konum yazısında zaten var.

### 41.12 Dünyada kıta kıta ayrı hedefler
**Fikir:** Dünya aşamasında "Asya %40, Afrika %20…" gibi kıta göstergeleri.

**Neden reddedildi:** Çok bilgi. Tek doluluk halkası yeterli ve sakin.

### 41.13 Sayaçta "kedi/köpek" ayrımı
**Fikir:** "Beslenen: 12 400 kedi, 9 800 köpek".

**Neden reddedildi:** HUD kalabalıklaşır. Tek "Beslenen" sayısı yeterli.

### 41.14 Mahallede de kepçe
**Fikir:** Mahalle aşamasında da imleçte kepçe olsun; tutarlılık.

**Neden reddedildi:** Mahallede mamanın kaynağı ev. Hikâye "evimiz taştı, mama kapıdan dağılıyor". Kepçe bu hikâyeyi bulanıklaştırır. İmleç yalnız yönü belirler. İstanbul'dan itibaren kaynak artık görünmez (ev bir nokta), bu yüzden kepçe orada başlar. Bu geçiş, ölçeğin büyüdüğünü de anlatır: "artık evden değil, gökyüzünden dağıtıyoruz".

### 41.15 Final müziğinin her aşamada değişmemesi
**Fikir:** Tek bir müzik parçası baştan sona.

**Neden reddedildi:** v81'den beri her aşamanın kendi tonu var (`st`, `bo`, `cl`, `gl`). Ses değişimi kesmeyle birleşince "yeni fotoğraf" hissi güçlenir. Korunur.

### 41.16 Atla düğmesinin tamamen kaldırılması
**Fikir:** Final kısa olduğu için Atla gereksiz.

**Neden reddedildi:** Finali ikinci kez gören oyuncu (Odaya dön → tekrar izle yok, ama geliştirici, test, ya da başka cihazda yeniden oynayan) atlamak isteyebilir. Erişilebilirlik açısından da hareketli bir sahneyi geçebilme hakkı önemli. 2 sn sonra etkinleşir, açılışı korur.

### 41.17 Özet
Reddedilen seçeneklerin ortak noktası:
- ya kullanıcının açık isteğine aykırı (41.2, 41.5, 41.6);
- ya oyunun genel tonuna aykırı (41.4, 41.8, 41.12);
- ya piksel sanatının teknik sınırına takılıyor (41.1, 41.7, 41.9).

v86'nın seçtiği yol (beyaz kesmeli 4 fotoğraf, bağ kuran açılışlar, kepçeyle akış) bu üç sınırın hepsinin içinde kalan en basit yol.

---

## 42. Ses ipucu tablosu (final olayları)

§24 ses tasarımının ilkelerini verir. Bu bölüm her olay için tek tek ses ipucunu tanımlar.

Bütün sesler v70/v81 ses motoruyla (WebAudio, `m70make`/`m81make` yardımcıları) sentezlenir; ses dosyası eklenmez. Ortak kurallar:
- kare ve testere dalga yok;
- lowpass 3,2 kHz;
- ses düzeyi `S.set.mvol` (0–3) ile ölçeklenir;
- 0 ise hiç ses yok.

Efekt sesleri müzikten ayrı bir kazanç düğümünden (`sfx86`) geçer, düzeyi müziğin %60'ı.

### 42.1 Olay tablosu

| Olay | Ses | Dalga | Frekans | Süre | Düzey | Sıklık sınırı |
|---|---|---|---|---|---|---|
| Mama yayı kalkışı (mahalle) | yumuşak "tık" | sinüs | 900 → 600 Hz | 40 ms | 0,05 | 0,12 sn'de en çok bir |
| Hayvan yedi | yok | — | — | — | — | — |
| Kalp | çok kısa "ping" | üçgen | 1320 Hz | 60 ms | 0,03 | 0,25 sn'de bir |
| Ev taştı (ilk kez) | iki nota yükselen | üçgen | 660 → 880 Hz | 2 × 120 ms | 0,08 | bir kez |
| Bitiş anı ("…doydu!") | üç nota arpej | üçgen + sinüs | do–mi–sol (523, 659, 784) | 3 × 110 ms | 0,10 | aşama başına bir |
| Kesme (beyaza çıkış) | hafif "fıs" | filtreli gürültü, bandpass 1,8 kHz | — | 300 ms, yükselen | 0,04 | kesme başına bir |
| Açılış halkası | yok (müzik değişimi yeter) | — | — | — | — | — |
| Kepçe dökme | taneler, sürekli | filtreli gürültü, highpass 2,5 kHz, 8 Hz genlik titreşimi | — | dökme sürdükçe | 0,025 | — |
| Meydan açıldı | su "blup" | sinüs | 300 → 520 Hz | 90 ms | 0,05 | 0,4 sn'de bir |
| Vapur iskeleye vardı | yok (sakinlik) | — | — | — | — | — |
| Serpme damlası (Avrupa) | yok (çok sık) | — | — | — | — | — |
| Küre sürükleme | yok | — | — | — | — | — |
| Dünya doydu (zil) | `mus81bell` (v81) | — | — | — | — | bir kez |
| Kapanış göz kırpma | yok | — | — | — | — | — |
| Kapanış "Herkes doydu." | ayrı ses yok; `'end'` müziği sürer | — | — | — | — | — |

### 42.2 Kepçe sesi ayrıntısı
Kepçe sesi, kullanıcının istediği "mama akıyor" hissinin işitsel yarısıdır.
- **Kaynak:** beyaz gürültü tamponu (1 sn, döngülü), highpass 2,5 kHz, lowpass 3,2 kHz (bant: tane şıkırtısı).
- **Genlik titreşimi:** 8 Hz, derinlik %40. Taneler tek tek düşüyormuş gibi.
- **Açılış ve kapanış:** imleç hareket edince 80 ms'de 0,025'e çıkar, imleç 0,3 sn durunca 200 ms'de 0'a iner. İmleç dururken dökme sürer (5 sn), ama ses azalır (0,01): sürekli şıkırtı yormasın.
- **Su üstünde:** highpass 1,2 kHz'e iner, düzey yarıya. "Denize düşüyor" hissi.
- **RM'de:** ses aynen (RM hareketle ilgili, sesle değil).
- **Sekme gizli:** ses kapanır (bağlam askıya alınır, v81).

### 42.3 Müzik geçişleri

| Geçiş | Eski | Yeni | Zamanlama |
|---|---|---|---|
| oda → mahalle | `''` (sessiz) | `st` | pencere çıkışında |
| mahalle → İstanbul | `st` | `bo` | kesmenin beyaz bekleme anında, 0,8 sn çapraz geçiş |
| İstanbul → Avrupa | `bo` | `cl` | aynı |
| Avrupa → dünya | `cl` | `gl` | aynı |
| dünya → kapanış | `gl` | `'end'` (mevcut v81 kapanış müziği, `mus81('end')`) | aynı; zil ile arasında en az 0,8 sn (§9.3) |

v85 anahtar dizisi `['','st','st','bo','cl','gl']` beş aşamalıydı (2. aşama `st`). v86'da iç numara 2 kullanılmadığı için dizi aynen kalabilir; 2. eleman okunmaz. Dizi değiştirilmez (eski testler okuyor).

Kapanış ve jenerik mevcut `'end'` ve `'cr'` parçalarını kullanır. Yeni parça bestelenmez.

### 42.4 Ses denetimi
`araclar/qa/muzik81.js` finali hızlandırılmış oynatır ve her olayın sesinin tetiklendiğini kontrol eder. v86 için eklenecekler:
- her aşamada bitiş arpeji tam bir kez;
- kesme "fıs" sesi tam üç kez (mahalle → İstanbul, İstanbul → Avrupa, Avrupa → dünya) ve bir kez kapanışa;
- kepçe sesi yalnız İstanbul, Avrupa ve dünyada;
- `mvol = 0` iken hiç düğüm oluşturulmaz.

## 43. Açılışların kare kare anlatımı (60 fps)

§18 geçişleri kare kare anlatır. Bu bölüm, yeni aşamanın ilk 2 sn'sini (açılış) aynı ayrıntıyla tanımlar. Kare numarası "f" kesmenin bitişinden (yeni sahnenin tam görünür olduğu an) itibarendir. Kesmenin iniş bölümü (0,35 sn = 21 kare) f −21…0'dır; açılış öğeleri inişin ortasında başlar ki beyaz kalkarken bağ kurulmuş olsun.

### 43.1 İstanbul açılışı
- **f −21:** beyaz iniş başlar. Altta İstanbul sahnesi, ev işaretinin bulunduğu yerde küçük altın leke (`dep3` r 10) zaten çizili.
- **f −10:** beyaz %50. İlk halka başlar: ev işaretinden r 6.
- **f 0:** beyaz bitti. Halka r ~20, alfa 0,7. Ev işareti tam görünür: 5×3 mor + altın nokta.
- **f 5:** "Evimiz" yazısı belirmeye başlar (0,2 sn = 12 kare).
- **f 5:** ikinci halka başlar.
- **f 17:** yazı tam görünür. İlk halka r ~40, alfa 0,2.
- **f 20:** üçüncü halka başlar.
- **f 33:** ilk halka biter (0,9 sn). Ev çevresindeki 60 hayvan noktası kuyruk sallıyor (1 piksel, 0,3 sn).
- **f 36:** 1. meydan (eve en yakın) açılır: 2×4 altın sütun, r 4.
- **f 50:** HUD 0,3 sn'de belirir: "2/4 · İstanbul — …".
- **f 50:** ikinci halka biter.
- **f 65:** üçüncü halka biter.
- **f 72:** 2. meydan açılır.
- **f 101:** yazı sönmeye başlar (1,4 sn durdu); 24 karede söner.
- **f 120:** açılış biter. Atla etkinleşir (2 sn).

**İmleç açılışta:** oyuncu imleci f 0'dan itibaren kullanabilir; dökme hemen başlar. Açılış öğeleri dökmeyle çakışırsa (imleç ev işaretinin üstünde) yazı yine görünür, kepçe yazının önünde çizilir. Yazı katmanı HTML, kepçe kanvas: yazı her zaman üstte. Bu kabul edilir; kepçe yazıyı örtmez.

### 43.2 Avrupa açılışı
- **f −21:** iniş başlar. Sahnede İstanbul'da mor 3×3 işaret ve altın leke (r = 8 + 14·frac3, ~18).
- **f −10:** ilk halka İstanbul'dan.
- **f 0:** beyaz bitti.
- **f 5:** "İstanbul" yazısı belirmeye başlar; ikinci halka.
- **f 18:** ilk serpme damlası Trakya'ya (0,3 sn).
- **f 20:** üçüncü halka.
- **f 36:** ilk damla yere değer, r 6–10 leke.
- **f 33–65:** halkalar biter, 3–4 damla daha (hepsi 250 px içinde).
- **f 50:** HUD.
- **f 101–125:** yazı söner.
- **f 120:** Atla etkin.

### 43.3 Dünya açılışı
- **f −21:** iniş. Uzay, küre, İstanbul önde; Avrupa altın.
- **f −10:** ilk halka İstanbul noktasından, küre üstünde (küreye kırpılı).
- **f 0:** dönüş başlar (0 → 0,22 rad/sn, 0,6 sn ease-in). Açılışın ilk anında küre durgun, sonra yavaşça döner: "dünya uyanıyor".
- **f 5, f 20:** halkalar.
- **f 36:** dönüş tam hızda.
- **f 50:** HUD + doluluk halkası.
- Konum yazısı yok: dünyada İstanbul 2 pikselden küçük, yazı yanıltıcı olur.
- **f 120:** Atla etkin.

### 43.4 Kapanış açılışı
- **f −21:** iniş. Sokak gün batımı; kedi, Bobby, hayvanlar.
- **f 0:** beyaz bitti. HUD yok (kapanışta HUD gösterilmez). Atla yok.
- **f 36:** ilk kalp yükselmeye başlar (0,6 sn).
- **f 60:** ikinci kalp. Sonra 0,4 sn'de bir, 10'a kadar.
- **f 90:** ilk göz kırpma (kedi).
- **f 192:** "Herkes doydu." (3,2 sn).
- **f 372:** "Teşekkürler." (6,2 sn).
- **f 540–660:** karartma.
- **f 660:** bitiş ekranı.

### 43.5 Mahalle açılışı (oda → sokak)
Mahalle açılışı kesmeyle değil v83 pencere çıkışıyla gelir (`win83`, `WV83`). v86 bu geçişi değiştirmez, yalnız açılışın sonuna halka ve "Evimiz" yazısı ekler.
- Pencere çıkışı bittiği kare **f 0** sayılır.
- **f 0:** ev kapısından ilk halka.
- **f 5:** "Evimiz" yazısı evin çatısının üstünde.
- **f 50:** HUD 1/4.
- **f 101–125:** yazı söner.

Böylece "Evimiz" sözü iki kez görülür: önce sokakta kocaman bir ev, sonra İstanbul'da küçücük bir işaret. Aynı kelimenin iki ölçekte görünmesi, ölçek dersini tek başına verir. Kamera hareketi gerekmez.

---

## 44. Uygulama oturumu için ayrıntılı iş planı

§14 uygulama sırasını kısaca verir. Bu bölüm her adımı kayıt (commit) sınırlarıyla, doğrulama yöntemiyle ve geri dönüş noktasıyla yazar. v85'te bütün değişiklik tek kayıtta yapıldı. Bir hata (kurulumdaki `const` içine atama) bütün smoke'u bekletti. v86'da adımlar küçük tutulur, her adım kendi başına çalışır.

**Ön koşul:** Kullanıcı "1. foto = sokak" yorumunu onaylamış olmalı (§31.8). Onay yoksa uygulama (a) yorumuyla başlar ve raporda yine sorulur. Değişiklik geri alınabilir.

### 44.1 Adım A — Akışın kısaltılması (aşama 2'nin çıkarılması)
**Ne:**
- `go(1)` bitişinde `go(3)`.
- `go(2)` çağrısı `go(3)`'e yönlendirilir.
- `FIN83` hazırlığından `S2` işi çıkarılır.
- HUD göstergesi `VIS86`.
- `seen` dizisi.

**Doğrulama:**
- `fn81Start()` + 4 × `fill` ile `seen = [1,3,4,5]`.
- Hazırlık süresi `FIN83.ms` önceki değerden ~180 ms kısa.
- Eski smoke 3y-g'nin yakın İstanbul kontrolleri bu adımda kırılır. Aynı kayıtta silinir ya da 3y-i-1 ile değiştirilir.

**Kayıt:** "v86 A: final 4 aşama (yakın İstanbul çıkarıldı)". Smoke tam.

**Geri dönüş:** bu kayıt geri alınırsa v85 akışı döner.

### 44.2 Adım B — Bitiş anı ve kesme
**Ne:**
- `done86(n)` durumu, `.dn86` levhası, bitiş taneleri.
- `cutDraw` yeni zamanlama (0,35 / 0,5 / 0,35) ve renk #FFF8EC; RM krem 1,6 sn.
- `trn.d` her geçişte 1200 (RM 1600).
- `zoomDraw` çağrısı kaldırılır.
- Atla kilidi (kesme ve bitiş anında kapalı, 0,35 sn arası).
- `fn81.st`, `fn81.trn`.

**Doğrulama:** 3y-i-2, 3y-i-12; G2, G3 görüntüleri.

**Kayıt:** "v86 B: bitiş anı ve beyaz kesme".

### 44.3 Adım C — Açılışlar
**Ne:**
- Halka sistemi (`ring86`, 3 halka, ease-out); konum yazısı (`#lb86`).
- Mahalle'de "Evimiz" (evin üstünde), İstanbul'da "Evimiz" (işaretin üstünde), Avrupa'da "İstanbul".
- İstanbul ev işareti `HX3/HY3`; `HM2` kullanımı kaldırılır.
- 60 beslenmiş hayvan noktası.
- Avrupa'da mor işaret.

**Doğrulama:** 3y-i-4; G4, G8, G10 görüntüleri. **G4'ü kullanıcının görüntüsüyle karşılaştır** (§40.4).

**Kayıt:** "v86 C: aşama açılışları (halka, konum yazısı)".

### 44.4 Adım D — Mahalle ayarları
**Ne:**
- Bitiş `(homeFill ≥ 1 ve fedS ≥ 120) ya da el ≥ 30`.
- `homeFloor`.
- Yay yüksekliği mesafeye göre.
- İmleç payı %70.
- İri tane.

**Doğrulama:** 3y-i-3 (iki model); G1 görüntüsü. Hızlı modelde ~20 sn, hareketsizde 30 sn.

**Kayıt:** "v86 D: mahalle bitişi ve yaylar".

### 44.5 Adım E — İstanbul akışı (kullanıcının ana şikâyeti)
**Ne:**
- Dökme 0,03 sn, r 8–12, ±6.
- Tane yağmuru 5.
- Kepçe `scoop86` (çizim §19.1, konum, eğim, sönme, dokunmatik 40 px).
- Meydan 0,6 sn; büyüme 0,16; yardım 20 sn.
- Hayvan noktalarının altına yürümesi.
- Kalp sınırı 80.
- İpucu 8 sn.
- Su üstünde dökme (tane var, örtü yok, beyaz halka).
- Bitiş anında %85'e hızlanma.

**Doğrulama:** 3y-i-5, 3y-i-6; G5, G6, G7. **Elle:** 1 dakika boyunca imleçle oyna ve "şelale" hissini değerlendir. Akış az görünüyorsa önce `rain3` (6), sonra `pourR3` (13) artırılır, bu sırayla. Süre etkisi simülasyonla kontrol edilir.

**Kayıt:** "v86 E: İstanbul'da imleç altına bol mama, kepçe".

### 44.6 Adım F — Avrupa
**Ne:**
- Dökme 0,03, r 10–14; kepçe.
- Yakın serpme 5 sn; damla düşüşü.
- 4 ton örtü (ImageData + yaş tamponu).

**Doğrulama:** 3y-i-8; G8, G9.

**Kayıt:** "v86 F: Avrupa serpme ve 4 ton".

### 44.7 Adım G — Dünya
**Ne:**
- `g5burst(c,3)` 0,04 sn + 3 tane + kepçe.
- Atalet (±6, %80/0,6 sn, 0,4 sn karışım).
- Yardım 20 sn.
- Açılışta dönüşün yavaş başlaması.
- RM'de sabit küre.
- Klavye ←/→.

**Doğrulama:** 3y-i-9; G10–G12.

**Kayıt:** "v86 G: dünya imleç ve atalet".

### 44.8 Adım H — Kapanış
**Ne:**
- Metin zamanları 3,2 / 6,2.
- 10 kalp.
- Göz kırpma, kuyruk.
- Karartma 9–11.
- Ken Burns yok (varsa kaldır).
- RM'de sabit kalpler.

**Doğrulama:** 3y-i-10; G13, G14 (iki görüntü aynı kadraj).

**Kayıt:** "v86 H: kapanış fotoğrafı canlandırma".

### 44.9 Adım I — Ses
**Ne:** §42 ipuçları, `sfx86` düğümü, kepçe sesi, kesme sesi, arpej.

**Doğrulama:** `muzik81.js` + v86 ekleri; elle dinleme (kulaklıkla, düzey 1).

**Kayıt:** "v86 I: final ses ipuçları".

### 44.10 Adım J — Test arayüzü, tohum, F86, performans
**Ne:**
- `rnd81` (41 `Math.random` çağrısı);
- `fn81.seed`;
- `F86` nesnesi (bütün sabitler buraya taşınır);
- `lite86`;
- `fn81.longest`.

**Doğrulama:** iki kez aynı tohumla final → aynı `seen` zaman damgaları (± 1 kare). 3y-i-14.

**Kayıt:** "v86 J: final sabitleri ve test arayüzü".

Not: J adımı B–I'dan önce de yapılabilir. Sabitler başta toplanırsa sonraki adımlar `F86` üzerinden ayarlanır. Önerilen sıra: A, J, B, C, D, E, F, G, H, I. Bu sırayla her adımın testi tohumlu çalışır.

### 44.11 Adım K — Teşekkürler ve RM son kontrol
**Ne:** §10 `visibilitychange`, blur bırakma (v85'te yapıldı; kontrol). RM toplam süre.

**Doğrulama:** 3y-i-13, 3y-i-15.

### 44.12 Adım L — Ölü kod temizliği
**Ne:** §12 tablosu: `scene2`, `zoomDraw`, `mahalle83` (hazırlık işi zaten A'da çıktı), `Z82` dizisi kullanılmıyorsa, `HM2`, `land2`, `dep2`, eski yakın İstanbul smoke kalıntıları.

**Doğrulama:** `grep` ile her adın kalmadığı; smoke tam.

**Kayıt:** "v86 L: final ölü kod temizliği". **Ayrı kayıt**, ki kullanıcı (b) yorumunu seçerse yalnız bu kayıt geri alınsın.

### 44.13 Adım M — Belgeler ve yayın
**Ne:**
- `docs/tasarim/v86-tasarim.md` (§23.1 + §36 matrisi, durum sütunu dolu);
- `docs/tasarim/v86-ekran/` (G1–G21 + karşılaştırma);
- CLAUDE.md v86 satırı;
- `ofis/karar-gunlugu.md`;
- `BUILD` öneki v86;
- `docs/kod-haritasi.md` final bölümü güncellenir (iç numaralar, yeni adlar).

**Yayın doğrulaması (§15):**
- Geliştirme dalı itildi mi?
- Kullanıcının sitesi hangi daldan yayınlanıyor? (main v78'de kalmış olabilir.)
- Kullanıcıya Ayarlar'daki sürüm etiketini kontrol etmesi söylenir.
- **main'e itme kullanıcının açık onayı olmadan yapılmaz.**

### 44.14 Süre tahmini
| Adım | Kod | Test + görüntü | Smoke |
|---|---|---|---|
| A | 20 dk | 10 dk | 14 dk |
| J | 40 dk | 10 dk | 14 dk |
| B | 40 dk | 15 dk | 14 dk |
| C | 40 dk | 20 dk | 14 dk |
| D | 20 dk | 15 dk | 14 dk |
| E | 60 dk | 30 dk | 14 dk |
| F | 40 dk | 15 dk | 14 dk |
| G | 40 dk | 15 dk | 14 dk |
| H | 30 dk | 10 dk | 14 dk |
| I | 40 dk | 10 dk | 14 dk |
| K | 10 dk | 10 dk | — |
| L | 20 dk | 5 dk | 14 dk |
| M | 30 dk | 20 dk | — |

Toplam ~11 saat; bunun ~2,5 saati smoke beklemesi. Smoke her adımda değil, iki adımda bir çalıştırılabilir (A+J, B+C, D+E, F+G, H+I, L). Ancak `surum.sh` index.html değiştiğinde smoke'suz kaydetmiyor. Bu durumda iki adım tek kayıtta birleşir. Kayıt sayısı 6–7'ye iner, süre ~9 saate.

### 44.15 Durma noktaları
Uygulama bir oturumda bitmeyebilir (kullanım sınırı). Güvenli durma noktaları: her kayıttan sonra. Kayıt yapılmamış değişiklik bırakılmaz. Durulursa `ofis/hafiza` dosyasına (ya da karar günlüğüne) "v86: A, J, B tamam; sıradaki C" yazılır. Sonraki oturum buradan devam eder.

---

## 45. Telefon ve dokunmatik: ayrıntılı davranış

Kullanıcı oyunu hem bilgisayarda hem telefonda (PWA, yatay) oynuyor. Finalin dokunmatik davranışı masaüstünden farklı düşünülmeli. Parmak imleç değildir:
- havada gezinmez;
- dokunduğu yeri örter;
- sürükleme ile dokunma arasındaki fark belirsizdir.

Bu bölüm her aşamada parmağın ne yaptığını tek tek yazar.

### 45.1 Genel dokunma modeli
- **Dokunma başlangıcı** (`touchstart`): parmak konumu `ptr` olur, `ptr.on = 1`, `ptr.touch = 1`. Kepçe parmağın 40 CSS px üstünde belirir.
- **Sürükleme** (`touchmove`): `ptr` güncellenir. Dökme parmağın değil, **kepçenin altına** yapılır. Kepçe parmağın üstünde olduğu için mama, parmağın hemen üstündeki alana akar. Oyuncu parmağı "tutup" mamayı yönlendirir. Bu, "parmağımın altına" değil "parmağımın ucundan" hissi verir ve parmak dökülen mamayı örtmez.

  Masaüstünde dökme imlecin kendisine yapılır, kepçe 18 px üstte durur ve taneler kepçeden imlece düşer.
- **Dokunma bitişi** (`touchend`/`touchcancel`): dökme 1 sn daha sürer, sonra durur. Kepçe 0,4 sn'de söner. (Masaüstünde dökme 5 sn sürer, çünkü imleç ekranda kalır.)
- **Dokunma kayboldu** (sistem hareketi, bildirim, `blur`): `touchend` gibi davranılır.

### 45.2 Dünya aşamasında sürükleme ile dökme ayrımı
Dünyada iki farklı niyet var: küreyi döndürmek ve küreyi doyurmak. Masaüstünde ayrım kolay: basılı sürükleme döndürür, gezinme doyurur. Telefonda her şey basılı sürüklemedir.

**Kural:**
- Dokunmadan sonraki ilk 120 ms içinde parmak 6 px'ten fazla hareket ederse bu bir **döndürme** sürüklemesidir. Dökme yapılmaz, küre parmakla döner.
- 120 ms boyunca parmak 6 px içinde kalırsa bu bir **dökme** dokunuşudur. Sonraki hareketler küreyi döndürmez, kepçe parmağı izler ve döker.

Bu kural yaygın "uzun bas = farklı işlem" kalıbının kısa bir hâli. 120 ms neredeyse fark edilmez.

**Kepçenin görünüşü** ayrımı öğretir: döndürmede kepçe görünmez, dökmede görünür.

**İlk dokunuş ipucu:** dünyada ilk 8 sn hiç dökme olmazsa (yalnız döndürme ya da hiç), bir kez: "Parmağını küre üstünde tut ve gezdir" (EN: "Hold your finger on the globe and move it").

### 45.3 İstanbul ve Avrupa'da kaydırma çatışması
Final tam ekran; sayfa kaydırılmaz (`touch-action: none` final kökünde). Tarayıcının kendi hareketleri (aşağı çekip yenileme, geri kaydırma) devre dışı. Bu v81'den beri var; v86 yeni öğelerde (levha, ipucu, yazı) da `touch-action: none` ve `pointer-events: none` kullanır, ki dokunma onlara takılmasın.

### 45.4 Atla düğmesi telefonda
- Konum: sağ alt, kenardan 12 px; dokunma alanı en az 44×44 CSS px.
- Kepçe ve tane yağmuru Atla'nın üstünde çizilmez (Atla alanı dökme bölgesi dışı). Parmak Atla'ya giderken yanlışlıkla mama dökülmesi sorun değil, ama Atla'ya dokunma bir dökme dokunuşu sayılmamalı.
- **Uygulama:** Atla `touchstart`'ta `stopPropagation`.

### 45.5 Ekran ölçüleri
| Aygıt | CSS boyut | Sanat ölçeği | Not |
|---|---|---|---|
| küçük Android | 640×360 | SC 0,8 → piksel ölçeği 1 | yazılar en az 13 px |
| iPhone SE yatay | 667×375 | 1 | §11.3 |
| iPhone 13 yatay | 844×390 | 1 | G15–G18 |
| tablet | 1024×768 | 1,28 → 1 | harita dikeyde ortalanır, üst/alt boşluk uzay rengi |
| dizüstü | 1440×900 | 1,8 → 2 | — |
| masaüstü | 1920×1080 | 2,4 → 2 | ortalanır |

Sanat ölçeği tam sayıya aşağı yuvarlanır. Kalan alan sahnenin kenar rengiyle doldurulur:
- mahalle: gökyüzü;
- İstanbul ve Avrupa: deniz;
- dünya: uzay;
- kapanış: krem çerçeve.

Siyah şerit olmaz.

### 45.6 Dikey tutulan telefon
Oyun CSS ile döndürülür (v62'den beri). Finalde de aynı: dokunma koordinatları `ptr81()` ile dönüştürülür. v86'nın yeni dokunma kodu (120 ms ayrımı, 40 px kepçe) bu dönüşümden **sonra** çalışır. "40 px üstü", döndürülmüş ekranda kullanıcının gördüğü "üst" demektir, cihazın fiziksel üstü değil. Test: dikey telefon benzetiminde kepçe parmağın görsel üstünde (G16'nın dikey versiyonu, isteğe bağlı).

### 45.7 Performans telefonda
- Orta Android'de (4 çekirdek, 2019) v85 finali ~45 fps ölçüldü (önceki oturumlar). v86 ek yükleri kepçe, 5 tane ve hayvan yürüyüşü.
- `lite86` 200 ms'lik kare görülünce devreye girer. Ama 33 ms'nin sürekli aşılması da (30 fps altı) kötüdür.
- **Ek kural:** 2 sn boyunca ortalama kare > 28 ms ise tane yağmuru 5 → 2, kalpler 80 → 30. Aşama değişince ölçüm sıfırlanır.

### 45.8 Titreşim
Telefonda `navigator.vibrate` var. **Kullanılmaz.** Titreşim oyunun hiçbir yerinde kullanılmıyor, finalde başlatmak tutarsız olur. Ayrıca sürekli dökmede titreşim pili ve sinirleri yorar.

---

## 46. Kapanış fotoğrafının ayrıntılı tarifi

Kapanış fotoğrafı (`photo84`, `FC.PH`) v84'te eklendi; kullanıcı "herkes doydu yazısının arkasındaki foto değişsin" demişti. v86 fotoğrafı yeniden çizmez, canlandırır. Bu bölüm fotoğrafın içeriğini ve canlandırılacak noktaları tam konumlarıyla tanımlar. Böylece canlandırma kareleri fotoğrafa piksel piksel oturur.

### 46.1 Bugünkü fotoğraf (`photo84`, koddan okundu)
- **Taban:** mahalle sokağının kendisi (`S1.c`), üstüne gün batımı gradyanı: üstte turuncu `rgba(255,170,90,.26)`, ortada `rgba(255,140,90,.14)`, altta mor `rgba(120,60,90,.22)`. Güneş ve yanan pencere yok.
- **Hayvanlar:** üç sıra oturan kedi/köpek (`an81` sokak sprite'ı, %60 kedi):
  - 1. sıra: kaldırımın %18'inde, 26 yer, ölçek 1;
  - 2. sıra: %50'de, 24 yer, ölçek 1;
  - 3. sıra: sokağın önünde, 12 yer, ölçek 2.

  Bizim evin kapısının önü boş bırakılır. Hayvanların yaklaşık yarısının yanında 3–5 tanelik altın mama yığını var.
- **Aile:** bizim evin kapısı hizasında (`dx = S1.home.door[0]`), sokağın önünde (`Yc = y1 + 4`), ölçek 3. Bobby solda (`dx − 0,045W`), kedi sağda ve aynalı (`dx + 0,04W`). Aralarında gümüş kap (#C8CCD4, alt çizgi #9AA6B4), üstünde 9 altın tane.
- **Yazı şeridi:** üstte %3–%27 yükseklikte, kenarları yumuşak koyu lacivert geçiş (`rgba(11,16,36,.42)`). "Herkes doydu." bu şeridin üstünde okunur.
- **Çerçeve:** krem #F4EBDD, kalınlık `max(3, H·0,012)`.

### 46.2 Canlandırma için katman ayrımı
Fotoğraf tek bir hazır kanvas. Kedi ve Bobby'yi canlandırmak için önce onları fotoğraftan ayırmak gerekir.

`photo84` iki çıktı verecek şekilde genişletilir:
- `PH.bg`: aile ve kap **olmadan** fotoğraf;
- `PH.k`: aile konumları `{dog:{x,y,sc}, cat:{x,y,sc,flip}, bowl:{x,y}}`.

Kapanış her karede `PH.bg`'yi basar, sonra kedi, Bobby ve kabı canlı çizer. Sprite'lar `an81(k, f, kare)` ile seçilir; ölçek 3, piksel net. Böylece:
- **göz kırpma:** kedinin `an81` karesinde gözlü/gözsüz iki hâl. Bugün sprite'ta kırpma karesi yoksa göz pikselleri, sprite tamponunun bir kopyasında kürk rengiyle örtülür. Konum sprite içinden bulunur (en koyu 2 piksel), sabit kodlanmaz;
- **kuyruk:** Bobby için `an81('dog', 0, kare)` yürüme karelerinden kuyruğun farklı durduğu iki kare seçilir, 0,3 sn'de bir değişir. Uygun kare yoksa kuyruk pikselleri (sprite'ın arka ucu, 2–3 piksel) bir piksel yukarı/aşağı kaydırılır.

Konumlar `PH.k`'dan okunur; `photo84` değişirse canlandırma kaymaz.

### 46.3 Eklenecek ışıklar (§9.1)
- **Güneş:** sağ üstte, yarısı en yüksek çatının arkasında, r 6 sanat pikseli, #FFB45E, 2 tonlu (iç #FFD08A). Yazı şeridinin altında kalır, şeridi delmez.
- **Pencere ışıkları:** sokağın arka sıra evlerinden 6–8 pencere #FFD27A ile doldurulur. Bizim evin pencereleri zaten altın (mahalle aşamasından); onlara dokunulmaz.
- Bunlar `PH.bg`'ye hazırlıkta çizilir. Canlı olan yalnız pencerelerden birinin ara ara sönüp yanmasıdır (§46.5).

### 46.4 Kalpler
- 10 kalp, fotoğraftaki hayvanların başından çıkar. Konumlar `PH.k.sits` listesinden okunur; `photo84` oturan hayvanların konumlarını bu listeye yazar.
- `HEART81` (5×4 piksel), #FF5A6A, ölçek fotoğraftaki hayvanın ölçeğiyle aynı (1 ya da 2).
- 4 sn döngüde 28 px yükselir. İlk 0,3 sn belirir, son 1 sn söner. Yatayda ±3 px sinüs salınım (2 sn periyot).
- Bir kalp sönünce başka bir hayvandan yeniden başlar.
- RM'de: 4 kalp, sabit konumda, hayvanların başında, sönüp yanma yok.

### 46.5 Pencere ışıkları
§46.3'te eklenen ışıklı pencerelerden biri 2–4 sn'de bir sönüp yanar (0,2 sn geçiş). Bu, "akşam, evlerde insanlar var" hissi. RM'de yok.

### 46.6 Yazılar
- **"Herkes doydu."** bugünkü `.ht79f` öğesi ve biçimi korunur (v84). Yalnız zamanlama değişir: 3,2 sn'de 0,8 sn opaklık + 6 px yukarı kayma.
- **"Teşekkürler."** `.on2` ile 6,2 sn'de.
- **Konum kuralı:** yazılar yazı şeridinin içinde kalır; kedi ve Bobby'yi örtmez. Telefonda sığmazsa yazı boyutu küçülür, konum değil.

### 46.7 Karartma ve bitiş ekranı
- 9–11 sn arası karartma %0 → %45 yükselir; 11 sn'de `showEnd` (bugünkü davranış) aynı %45'le açılır, sıçrama olmaz; bitiş ekranı ("Tebrikler! Bütün dünyayı doyurdun!", madalya, istatistik), ardından Teşekkürler, Odaya dön.
- Fotoğraf arkada karartılmış hâlde kalır. Canlandırma (kalpler, göz, kuyruk) bitiş ekranında da yarı hızda sürer. Bitiş ekranı açıkken kare başına maliyet çok düşük: bir `drawImage` ve üç sprite.

### 46.8 Fotoğrafın gerçekliği
Fotoğrafta görünen hayvanlar mahalle aşamasında beslenen hayvanlardan seçilir mi? v84'te fotoğraf sabit: türler ve kürkler `hs81` ile tohumlanmış, her oyuncuda aynı.

v86 önerisi: mahalle aşamasında beslenen ilk 62 hayvanın kürk renkleri ve türleri (kedi/köpek) kaydedilir. Fotoğraf hazırlanırken (`photo84`) bu liste kullanılır. Oyuncu bunu bilinçli fark etmez, ama "sokaktaki o turuncu kedi burada" hissi doğabilir.

**Uygulama notu:** `photo84` hazırlığı final başında (`FIN83.prep`) yapılıyor, mahalleden önce. Bu yüzden fotoğraf kapanış öncesi (dünya aşamasında, arka planda) yeniden hazırlanır: `FIN83.rePH(list)`, ~40 ms. Bu öneri isteğe bağlıdır; zaman kalmazsa atlanır. Kabul ölçütü değildir.

---

## 47. v85 ile v86 karşılaştırmalı anlatım

Bu bölüm kullanıcının v85'te gördüğünü ve v86'da göreceğini yan yana anlatır. Rapor yazılırken buradan özet çıkarılır. Kullanıcı teknik değil; "neyi değiştirdiniz" sorusunun cevabı ekranda gördüğü şeyler üzerinden verilmeli.

### 47.1 Mahalle
**v85'te:** Sokağa iniyorsun, evden mama uçuyor, hayvanlar geliyor. Ne yaparsan yap 40 saniye sürüyor. İmleci sokağa getirince mama imlece gidiyor, ama bu süreyi değiştirmiyor. Bitince ekran beyaza dönüyor ve yakın bir İstanbul haritası geliyor.

**v86'da:** Aynı sokak, aynı ev. Ev pencere pencere doluyor. Ev dolup taşınca ve 120 hayvan doyunca aşama bitiyor: imleçle oynarsan ~20 saniye, izlersen 30 saniye. Bitince ekranın üstünde "Mahalle doydu!" yazısı ve kapıdan yükselen mama taneleri. Bir saniye sonra beyaz flaş.

**Kullanıcının fark edeceği:** daha kısa; bitişte ne başardığını söyleyen bir yazı; imleçle oynamak işe yarıyor.

### 47.2 Yakın İstanbul (v85'te 2. aşama)
**v85'te:** Mahalleden sonra Boğaz'ın yakın bir kesiti geliyordu: evler, sokaklar, büyük ölçek. Burayı da doyurmak gerekiyordu. Sonra kamera uzaklaşıp uzak İstanbul'a geçiyordu.

**v86'da:** Bu aşama yok. Kullanıcının dediği gibi: "yakından İstanbul'u oynamayalım."

### 47.3 Uzak İstanbul
**v85'te:** Kullanıcının ekran görüntüsünü aldığı yer. Kuşbakışı İstanbul. İmleç altına mama dökülüyor ama az (0,04 saniyede bir küçük leke). Meydanlar yavaş açılıyor, 35 saniyeden önce yardım gelmiyor. İzleyen oyuncu 41 saniye bekliyor. Kullanıcı: "az mama akıyor, sıkıcı olmuş."

**v86'da:** Mahalleden hemen sonra bu harita, **aynı kadrajla** geliyor. Açılışta evimizin yeri mor bir işaretle ve "Evimiz" yazısıyla gösteriliyor; etrafında halkalar. İmleci haritaya getirince imlecin üstünde küçük bir mama kepçesi beliriyor ve kepçeden şelale gibi mama akıyor. Dökme %33 daha sık, lekeler daha büyük, tane yağmuru görünür. Minik hayvanlar mamaya doğru yürüyor, başlarında kalpler. Hızlı oynayan ~15, izleyen ~28 saniyede bitiriyor. Bitişte "İstanbul doydu!".

**Kullanıcının fark edeceği:** kesme sonrası doğrudan bu harita; imleç altında çok daha fazla mama; kepçe; daha kısa.

### 47.4 Avrupa ve Türkiye
**v85'te:** Bu aşama v85'te eklendi. İmleçle doldurulan bir Avrupa haritası, hayvansız. İlk 10 saniye serpmeler İstanbul çevresine düşüyor.

**v86'da:** Aynı harita. İstanbul mor işaretle ve "İstanbul" yazısıyla gösteriliyor. Kepçe burada da var. İlk 5 saniye serpmeler Türkiye ve Balkanlar'a, sonra her yere. Altın 4 tonlu: yeni dolan yerler açık, eskiler koyu. Bitişte "Avrupa ve Türkiye doydu!".

**Kullanıcının fark edeceği:** daha canlı altın; İstanbul'un yeri belli; daha kısa.

### 47.5 Dünya
**v85'te:** Dönen küre, hayvan yok. İmleç küre üstünde neredeyse hiç etki etmiyor (yarı olasılıkla tek bir tane). Doluluk yalnız kendiliğinden yayılmayla artıyor, 40 saniye sürüyor. Sürükleyince küre dönüyor, bırakınca anında eski hızına dönüyor.

**v86'da:** Aynı küre. İmleç küre üstünde gerçekten mama döküyor (kepçe ve tane yağmuru). Sürükleyip bırakınca küre bir süre dönmeye devam ediyor ve yavaşlıyor (atalet). Hızlı oynayan ~21, izleyen ~33 saniyede bitiriyor. Sonunda altın çember, zil, "Bütün dünya doydu!".

**Kullanıcının fark edeceği:** imleç işe yarıyor; küre daha doğal dönüyor.

### 47.6 Kapanış
**v85'te:** Sokağın gün batımı fotoğrafı, "Herkes doydu.", "Teşekkürler.", 11 saniye.

**v86'da:** Aynı fotoğraf, ama canlı: kedi göz kırpıyor, Bobby kuyruk sallıyor, hayvanların üstünden kalpler yükseliyor, evlerin pencerelerinde ışıklar yanıp sönüyor.

### 47.7 Teşekkürler
**v85'te:** Kaydırıp bırakınca yeniden akması düzeltildi (dokunma bitişi ve pencere odağı kaybı). Kullanıcı "güncelleme göremedim" dediği için sitenin eski sürüm sunuyor olması ihtimali var.

**v86'da:** Aynı davranış; ek olarak sekme değiştirilip geri gelince de akış sürüyor. Yayın kontrolü yapılıyor.

### 47.8 Toplam
| | v85 | v86 hızlı | v86 izleyen |
|---|---|---|---|
| Aşama sayısı | 5 | 4 | 4 |
| Toplam süre | ~220 sn | ~90 sn | ~131 sn |
| İmleç etkisi | yalnız İstanbul ve Avrupa'da belirgin | her aşamada | — |
| Bitiş yazısı | yok | her aşamada | her aşamada |

## 48. Uygulayıcıya tuzak listesi (final kodu)

Bu oturumlarda finalde yapılan hatalar ve kod tabanının bilinen tuzakları. Uygulayıcı her adımda bu listeye bakar.

1. **`const` içine atama.** v85'te `const B3=…,c.S3.mah=…` yazıldı ve sayfa açılmadı. Bir `const` bildirimi içinde nesne özelliğine atama yapılmaz; ayrı deyim (`;c.S3.mah=…`) kullanılır. Her düzenlemeden sonra sayfayı açıp konsolu kontrol et; smoke'u beklemeden.
2. **Şeffaf yıldız katmanı.** `FC.STARS` şeffaf. Dünya sahnesinde önce #070A18 boyanmazsa önceki kare (krem) arkada kalır. v85'te düzeltildi; yeni sahne çizimlerinde de her karede arka plan boyanır.
3. **`HS = querySelector('span')`.** HUD sayacı `.hd78` içindeki ilk `span`. Aşama göstergesi `span` yapılırsa sayaç onun içine yazılır. Gösterge `div` olmalı.
4. **Global `.end` sınıfı.** Eski bir kural `.end{display:none}` yapıyor. Yeni öğelere `.end` sınıfı verme.
5. **`.pri70`, `.num`, `.tn`, `.tk`, `.mx` sınıfları.** Eski `!important` kurallar sızar. Yeni final öğelerinde `86` sonekli adlar kullan (`.dn86`, `.st86`, `#lb86`, `#hint86`).
6. **`!important`.** Yeni CSS'te yasak.
7. **Yerel `L` gölgelemesi.** Bazı fonksiyonlarda `const L` global `L()`'yi gölgeliyor. Final içinde metin için `L()` çağırmadan önce kapsamda yerel `L` olmadığını kontrol et. Varsa `window.L` ya da `I18N` doğrudan.
8. **`trn` sırasında `step` durur.** Bitiş anı `trn`'den önce olmalı, yoksa taneler havada donar.
9. **`ring` dizisi paylaşımlı.** Yardım serpmesi de `ring.push` yapıyor. Açılış halkaları ayrı dizi (`ring86`) olmalı ya da tür alanı taşımalı. Her geçişte `ring.length = 0`, `np = 0`.
10. **`autoT` döngüsü.** `if (autoT <= 0)` tek dökme yapar; düşük kare hızında (30 fps = 0,033 sn) 0,03 sn'lik dökme bazen atlanır. `while (autoT <= 0) { autoT += gap; dök(); }` kullan, en çok 4 tekrar.
11. **`HM2` kullanımı.** Sahne 3'teki ev işareti `HM2`'ye (sahne 2 koordinatı) bağlı olabilir. Sahne 2 silinince `HM2` tanımsız kalır. `HX3/HY3`'e çevir.
12. **`SNAP` tamponu.** Kesme eski sahnenin görüntüsünü `SNAP[0]`'dan çiziyor. Bitiş anının son karesi `SNAP`'a alınmalı (levha HTML olduğu için tamponda görünmez; bu doğru, beyaz kesme levhanın üstünü kapatır, levha 0,35 sn'de gizlenir).
13. **RM bayrağı `RMf`.** Finalin başında okunur. Final sırasında ayar değişirse etkisi yok. Bu kabul edilir.
14. **Smoke süreleri.** Headless Chromium'da yazılım çizimi yavaş. Gerçek zamanlı kontroller (3y-i-3, 3y-i-5) için süre sınırlarında pay bırak.
15. **`surum.sh` ve BUILD.** Betik `BUILD` satırını kendisi günceller; elle değiştirirken öneki (`v86`) değiştir, gerisini betiğe bırak.
16. **Kayıt.** Final kayda yeni alan yazmaz. `S.fin81` yalnız > 0 kontrolüyle okunur. Göç bloğuna dokunma.

---

## 49. Tek sayfalık özet (uygulayıcı için)

Belgenin tamamını okumadan önce bu sayfa okunur. Ayrıntı için parantez içindeki bölümlere gidilir.

**Ne değişiyor?** Oyun sonu dört fotoğraf olur: Mahalle (sokak) → uzaktan İstanbul → Avrupa ve Türkiye → Dünya. Ardından sokağın gün batımı aile fotoğrafı ve Teşekkürler gelir. v85'teki yakın İstanbul aşaması kalkar (§2, §12). Kullanıcının ekran görüntüsündeki İstanbul kadrajı mahalleden hemen sonra gelir (§5.1, §40.4).

**Her aşama nasıl akar?** Üç parça:
1. **Açılış:** 2 sn. Halkalar ve konum yazısı önceki fotoğrafla bağ kurar: "Evimiz", "İstanbul" (§3.3, §43).
2. **Oyun:** imleç ya da parmak mamayı yönlendirir. İstanbul, Avrupa ve dünyada imlecin üstünde bir kepçe vardır ve altına şelale gibi mama akar (§5.3, §19.1, §30).
3. **Bitiş anı:** 1 sn, "…doydu!" levhası ve yükselen taneler. Ardından 1,2 sn sıcak beyaz kesme (§3.1, §3.2).

**Ne kadar sürer?**
- Hızlı oyuncu ~90 sn, dokunmayan oyuncu ~131 sn (v85 ~220 sn) (§32.12).
- Her aşamada oynayan oyuncu belirgin hızlı bitirir; dokunmayan oyuncu da takılmaz (§31.1).

**En önemli sayılar** (hepsi `F86` nesnesinde, §35):
- Mahalle bitişi: ev dolu ve 120 hayvan, ya da 30 sn.
- İstanbul:
  - dökme 0,03 sn, r 8–12, 5 tane;
  - meydan 0,6 sn, büyüme 0,16, yardım 20 sn;
  - bitiş %70.
- Avrupa: dökme 0,03 sn, r 10–14; ilk 5 sn yakın serpme; bitiş %75.
- Dünya:
  - `g5burst` r3;
  - atalet ±6, %80 / 0,6 sn;
  - yardım 20 sn;
  - bitiş %99,9.
- Kesme: 0,35 + 0,5 + 0,35 sn, #FFF8EC; RM'de krem 1,6 sn.
- Kapanış: 11 sn, "Herkes doydu." 3,2 sn'de, "Teşekkürler." 6,2 sn'de; Ken Burns yok.

**Neyi bozmamalı?**
- Kayıt (anahtar, sürüm 53, alan yok) (§33.3).
- Para hesabı (final parayla ilgilenmez).
- Oda ve pencere çıkışı (`room80`, `win83`).
- v84'ün dünya kuralları: yalnız kara, uzaktan küre.
- Teşekkürler kaydırma düzeltmeleri.

**Tuzaklar** (§48):
- `const` içinde atama;
- şeffaf yıldız katmanı;
- HUD `span`'ı;
- `.end` sınıfı;
- `ring` paylaşımı;
- `autoT` tek dökme;
- `HM2`.

**Nasıl doğrulanır?**
- Smoke 3y-i (15 kontrol, §34): akış sırası `seen = [1,3,4,5]`, kesme zamanları, gerçek zamanlı İstanbul, kepçe, hayvansız haritalar, RM, performans, Teşekkürler.
- Görsel denetim G1–G21 (§40). G4 kullanıcının görüntüsüyle yan yana konur.

**Nasıl uygulanır?** On iki küçük adım, önerilen sıra A, J, B, C, D, E, F, G, H, I, K, L, M (§44). Ölü kod temizliği (L) ayrı bir kayıttır, ki kullanıcı "1. foto"yu farklı kastettiyse yalnız o geri alınsın (§31.8).

**Açık soru:** Kullanıcının "1. foto mahalle" sözü sokak sahnesi mi (şartnamenin varsayımı), yoksa v85'teki yakın İstanbul kesiti mi? Rapor bunu sorar. Cevap "yakın İstanbul" olursa aşama 1 `mahalle83` olur, sokak yalnız kapanışta kalır (§16, §31.8).

**Neden bu tasarım?** Kullanıcının sözleri dört şeyi istiyor:
1. doğru sıra (4 fotoğraf);
2. yakın İstanbul yok;
3. İstanbul'da imleç altına bol mama;
4. haritalarda hayvan yok.

Bunların dışında eklenen her şey (bitiş levhası, kepçe, gösterge, ipucu, 4 ton) tek bir sabitle kapatılabilir (§36.1). Duygu hedefi: "biz" ile başlayıp "herkes" ile biten, telaşsız, cömert bir yolculuk (§39). Reddedilen yollar ve nedenleri (sürekli kamera, sinematik, süre baskısı, Ken Burns) §41'de kayıtlı. Aynı tartışma yeniden açılmadan önce oraya bakılır.

---

## Ek 00 — Gözden geçirme (taslak 4 → 5)
- Kullanıcı isteği: "en az 4 kat daha ayrıntılılaştır ve simüle et, promtu uygulama" ve "promtun %95'i final animasyonu hakkında olsun". Belge 4. taslağın 4 katından uzun; final dışı içerik (kayıt, yayın, iş planı) %5'in altında.
- **Simülasyon** (§27): gerçek harita maskeleriyle Node'da büyüme simülasyonu (3 oyuncu modeli × 5 tohum) ve gerçek oyunda headless ölçüm. Sonuç: İstanbul için seçenek E (meydan 0,6 / yardım 20 / büyüme 0,16), sokak bitişi 120 + 30 sn, dünya `g5burst` r3 + yardım 20 sn. Değişiklikler §1–§9'a işlendi.
- **Kuru uygulama** (§28): şartname kod üzerinde adım adım "uygulanmış gibi" yürütüldü. Bulunan çakışmalar: HUD `span`, `autoT` kare hızı, `HM2`, `ring` paylaşımı, Atla zamanlaması.
- **Oyuncu simülasyonları** (§29): 7 oyuncu profili.
- **Sahne çekim kâğıtları** (§30), **uzman turları** (§31, 8 tur), **saniye saniye zaman çizelgeleri** (§32), **durum makinesi** (§33), **adım adım smoke** (§34), **sabitler sözlüğü `F86`** (§35).
- **İzlenebilirlik, SSS, sözlük** (§36–§38), **duygu yolculuğu** (§39), **görsel denetim G1–G21** (§40), **reddedilen seçenekler** (§41), **ses ipuçları** (§42), **açılışların kare kare anlatımı** (§43).
- **İş planı** (§44), **telefon ve dokunmatik** (§45), **kapanış fotoğrafı** (§46, `photo84` koddan okunarak), **v85/v86 karşılaştırması** (§47), **tuzak listesi** (§48), **tek sayfalık özet** (§49).
- "v85" diye anılan değerler bu taslakta `index.html`'den okundu; bulunamayanlar "(doğrula)" diye işaretli.
- Taslak 4'ten kaldırılan: Ken Burns, kesmenin beklemesiz zamanlaması, RM'de siyah geçiş, bitiş anında Atla.
- **Uygulanmadı:** `index.html`'e dokunulmadı.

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
