# v86 şartnamesi — Oyun sonu: gerçekten 4 fotoğraf

> Sürüm: **v86** (2. taslak, ayrıntılı). Tarih: 2026-12-17. Uygulayan: tek oturum, tek büyük değişiklik.
> Kapsam: yalnız final (`fn81Start` ve `FIN83` hazırlığı), Teşekkürler ekranı, smoke testleri, belgeler.
> Kapsam dışı: oyun ekonomisi, kayıt biçimi, oda/pencere girişi (`room80`, `win83`), kapanış metni.

---

## 0. Kullanıcı ne istedi, biz ne yaptık

### 0.1 Kullanıcının sözleri (sırayla)
1. "1. foto mahalle, 2. foto uzaktan İstanbul, 3. foto Avrupa ve Türkiye, 4. foto dünya olsun demiştim."
2. "Mahalle yapısı fotoğrafı İstanbul geneline küçüldüğünde alakasız kalıyor."
3. "Uzaktan İstanbul'u oynaması zor, az mama akıyor, sıkıcı. İmlecin olduğu yere çok daha fazla mama aksın."
4. "Dünya ve Avrupa haritalarında kedi ve köpekler görünmesin."
5. (Ekran görüntüsüyle) "Dediklerim neden yapılmıyor? Mahalle görselinden sonra animasyon attığım fotoğraftaki yere gitsin. **Yakından İstanbul'u oynamayalım.** Hâlâ neyi zorluyorsun?"

### 0.2 Ekteki görüntü = hedef 2. fotoğraf
- Boğaz ekranın ortasında, yukarıdan aşağı akıyor. Haliç solda, Marmara altta.
- İki yaka ızgara sokaklı şehir (krem/kiremit bloklar, yeşil parklar). Köprüler ve vapurlar var.
- Üstte "İstanbul doyuyor · imleçle yön ver · Beslenen: 8.632.429".
- Altın mama iki yakada büyük lekeler halinde yayılmış, üstünde siyah/beyaz hayvan noktaları.
- **Bu sahne kalacak. Değişen, ona nereden ve nasıl gelindiği.**

### 0.3 Kök neden: aşama sayısı yanlış
v85 akışı (oyuncunun gördüğü):

| # | Kod | Görüntü | Kullanıcı ne diyor |
|---|---|---|---|
| 1 | `scene1` sokak | bizim ev, sokak, kapılardan hayvanlar | "mahalle" (1. fotoğraf) |
| 2 | `scene2` + `mahalle83` | Boğaz ızgarasının ×4 yakın kesiti, 1600 minik hayvan, sokaktan **yakınlaşma kamerasıyla** (z 16→4) gelinir | **"yakından İstanbul"**: istemiyor |
| 3 | `scene3` | ekteki görüntü | 2. fotoğraf |
| 4 | `sceneEU` | Avrupa ve Türkiye | 3. fotoğraf |
| 5 | `scene5` | dünya | 4. fotoğraf |

Biz "mahalle" adını 2. aşamaya vermiştik. Kullanıcı ise sokağı mahalle sayıyor. Sonuç: istenen 4 fotoğrafın arasına 5. bir oynanan aşama girdi. Kamera hareketiyle girdiği için de "zorlama" hissi verdi.

### 0.4 Karar
- **2. aşama (yakın İstanbul / `mahalle83` / `scene2`) finalden tamamen çıkar.**
- Sokak → (beyaz kesme) → ekteki uzaktan İstanbul.
- Finalde hiçbir **kamera yakınlaşması/uzaklaşması** kalmaz. Tüm aşama geçişleri aynı dilde: kısa beyaz kesme.

### 0.5 İkinci kök neden: "güncelleme göremedim"
- Ana dal (`main`) hâlâ **v78**. Çalışmalar `claude/wizardly-cerf-wfimtx` dalında.
- Sitenin hangi daldan yayınlandığını bilmiyoruz; buradan siteye erişim yok.
- Kullanıcı ayrıca tarayıcı önbelleğinde eski sayfayı görüyor olabilir.
- §10'daki doğrulama yapılmadan iş "bitti" sayılmaz.

---

## 1. Hedef akış (kesin)

```
[oda] altın paket %40 ──► [pencere] win83 (~2,4 sn, mevcut)
   ──► 1/4 SOKAK (mahalle)        40 sn'ye kadar, oynanır
   ──► beyaz kesme 1,2 sn
   ──► 2/4 UZAKTAN İSTANBUL       ekteki görüntü, oynanır, ≤ 42 sn
   ──► beyaz kesme 1,2 sn
   ──► 3/4 AVRUPA VE TÜRKİYE      oynanır, ≤ 38 sn
   ──► beyaz kesme 1,2 sn
   ──► 4/4 DÜNYA                  küre, oynanır, dolunca 2,2 sn bekler
   ──► beyaz kesme 1,2 sn
   ──► KAPANIŞ  aile fotoğrafı (photo84) + "Herkes doydu." metni
   ──► Teşekkürler (crOpen81)
```

### 1.1 Süre bütçesi
| Aşama | Oynayan (imleçle) | Dokunmayan |
|---|---|---|
| Sokak | 15–25 sn | 40 sn |
| İstanbul | 15–20 sn | 42 sn |
| Avrupa ve Türkiye | 10–15 sn | 38 sn |
| Dünya | 20–30 sn | ~60 sn (35 sn'den sonra yardım) |
| Kesmeler | 4 × 1,2 sn | aynı |
| **Toplam** | **~1,5 dk** | **~3,2 dk** |

v85'e göre yakın İstanbul aşaması (dokunmayan 38 sn) düşer.

### 1.2 Görünmeyecek her şey
- Sokaktan haritaya yakınlaşan kamera (`zoomDraw`, `Z82`, `camAt`, `lay`).
- Yakın İstanbul haritası (`mahalle83`, `mahalle82`), minik hayvanlar (`mini2`), mahalle örtüsü (`G2`, `dep2`, `cov2`), dereler (`streams`).
- Bulutlu yükseliş (`scene4`, `LAY83`, `hAt`, `FC.TEX/FOG` bulutları).
- Bir sahnenin küçültülmüş görüntüsünün başka bir sahnede durması.

---

## 2. Aşama kimlikleri ve geriye uyumluluk

- **İç numaralar korunur:** `stage` değerleri **1, 3, 4, 5** kullanılır; **2 hiç kullanılmaz**. Böylece `S.fin81`, `HUD[]`, müzik dizisi, test adresleri (`fn81.go(3)` vb.) aynı kalır.
- `go(2)` çağrılırsa (eski test, geliştirici düğmesi) **`go(3)` gibi davranır**: tek satır yönlendirme, hata yok.
- Oyuncuya gösterilen sıra numarası: `const VIS86={1:1,3:2,4:3,5:4}`.
- `skip()`: `stage===1 → go(3)`, `3 → go(4)`, `4 → go(5)`, `5 → startClose(true)`. Bir basış bir aşama.
- Sokaktaki geçiş satırı `if(fedS>=300||el>=40)go(2)` → `go(3)`.
- Yardım bloğundaki (`el>35`) `stage===2` dalı ölü koddur; kaldırılır.
- `S.fin81` yalnız ">0 ise yenilemede bitiş ekranı" için okunuyor (`playFinal` sarmalayıcı). Eski kayıtlarda `fin81=2` olabilir, bu da bitiş ekranına gider; davranış değişmez.
- **Kayıt sürümü 53 kalır; yeni alan yok; anahtar `trading-idle-save` değişmez.**

---

## 3. Geçiş dili (tek kural)

### 3.1 Beyaz kesme
- `cutDraw(now,sc)` kullanılır (v84b):
  - k < 0,4: önceki kare (`SNAP`) beyaza (`rgba(255,250,240)`) açılır;
  - k ≥ 0,4: yeni sahne beyazdan çıkar.
- Süre **1,2 sn**; RM'de 0,6 sn siyah karartma (mevcut `trn&&RMf` dalı).
- Geçiş sırasında `step` donar (mevcut `if(trn&&!RMf)return`). Mama sayacı ve HUD donuk kalır, aşama göstergesi yeni aşamaya geçer.
- `go(n)` içindeki `trn` satırı sadeleşir: `d=RMf?600:1200`, `SNAP` her zaman alınır; `zoomDraw` dalı frame'den silinir.

### 3.2 Kapanışa geçiş
- Bugün `drawClose` ilk 2 sn küreyi 7× büyütüp üstüne `clouds` (bulut dokuları) çiziyor. Bu da bir "uzaklaşma/yakınlaşma" görüntüsü ve kullanıcının istemediği dil.
- Yeni: `startClose` anında `SNAP` alınır. İlk 1,2 sn `cutDraw` ile beyaza, sonra aile fotoğrafına geçilir. Fotoğraf üzerindeki yükselen kalpler aynı.
- `drawClose` içindeki `fromStage>=4` küre büyütme bloğu ve `clouds` kullanımı silinir.

### 3.3 Ölçü
- Kesme sırasında ardışık iki kare ortalama renk farkı < 18 (smoke `smp` ölçümü).
- `fn81.zoom` finalin **hiçbir** karesinde 1'den farklı olmaz.

---

## 4. 1/4 — Sokak (mahalle)

### 4.1 Korunan
- `street81` sahnesi, martılar, kapılardan çıkan hayvanlar (en çok 360), saniyede ~90 tane sürekli mama (`Q[1]=90`), yalnız bizim ev dolar (`homeFill`), ev dolunca sokağa taşar.
- Pencereden aşağı bakış girişi (`drawIntro`).

### 4.2 Değişen
- Bitiş: `go(3)`, beyaz kesme.
- HUD: "1/4 · Mahalle — Mama kendiliğinden akıyor · imleçle yön ver".

### 4.3 Sokaktan İstanbul'a ne taşınır
- Sokaktaki tek tek hayvanlar ve yığınlar **taşınmaz**: ölçek 1:100'den fazla, anlamsız.
- İstanbul'da **bizim mahallenin konumu** `C82` (lon 28,976, lat 41,044). Ekran konumu: `HX3=gx81(S3.V,C82.lon)`, `HY3=gy81(S3.V,C82.lat)`.
- Başlangıç: o noktaya r = 10 px tam altın (`dep3(HX3,HY3,10,1)`).
- Mor ev işareti (mevcut `scene3` içindeki küçük mor/altın kare) bu noktada çizilir. Bugünkü `HM2` (mahalle haritasındaki ev konumu) bağımlılığı kaldırılır.
- İlk 2 sn, bu noktadan kısa bir altın halka yayılır (mevcut `ring` çizimi, r 0→40). Oyuncu "bizim ev burada" diye görür.

---

## 5. 2/4 — Uzaktan İstanbul (ekteki görüntü)

### 5.1 Sahne
- `strait81` + v84 kentsel yayılma. Ekran tam dolu, kamera sabit.
- Haliç, köprüler, 3+ vapur, 16 meydan.
- 4200 hayvan noktası (RM 1400). **Kalır**: kullanıcı yalnız Avrupa ve dünyada hayvan istemedi; ekteki görüntüde de noktalar var.

### 5.2 Hayvan noktalarının başlangıcı
- Bugün `go(3)` noktaları mahalle hayvanlarından eşleyip kalanı rastgele dolduruyor.
- Yeni: 4200 noktanın hepsi rastgele karada (`S3.water` değil).
- Bizim mahalle çevresinde (r 40 px) ilk 60 nokta `fd=1` (beslenmiş) başlar; "sokakta doyurduklarımız" anlamında.

### 5.3 Mama (kullanıcının 3. şikâyeti, en önemli)
- **İmleç akışı:** imleç son 5 sn içinde hareket ettiyse her **0,03 sn**'de:
  - `dep3(ptr ± 6, r 8–12, 1)`;
  - en yakın meydan (34 px içinde) açılır ve büyür (+1,4);
  - görünür akış: imlecin 20–26 px üstünden **5 tane** aşağı düşer (`pAdd(..., vy 70–95, T .25, k 1)`). RM'de 1 tane.
- **İmleç yokken:** meydanlar 0,9 sn'de bir açılır (16 meydan ~14 sn), vapurlar iskelede r 16 mama bırakır, 35 sn sonra yardım serpmesi 0,18 sn'de r 16.
- **Ölçüt:**
  - imleçle 3 sn dolaşınca doluluk (`frac3`) en az +%8;
  - 5 sn'de en az +%15;
  - yeni mamanın merkezi imlece 20 px'ten yakın.
- **Geçiş:** `frac3 ≥ 0,70` ya da 42 sn.

### 5.4 Sayaç
- Hedef: `T3 = 2e5 + frac3^1,2 × 1,55e7`; 0,15 yumuşatma.
- 1. aşama sonundaki sayaçtan küçükse sayaç geriye gitmez (`if(T3>fed)`).

### 5.5 HUD
"2/4 · İstanbul — İstanbul doyuyor · imleçle yön ver".

---

## 6. 3/4 — Avrupa ve Türkiye (v85'ten, iyileştirmelerle)

### 6.1 Korunan
- `eu85` düz harita (bölge kıyıları 'c', Türkiye 't' açık yeşil, krem kıyı çizgisi), İstanbul işareti.
- Izgara GS 3, yalnız kara.
- İmleç akışı 0,04 sn'de r 9–13 + 4 düşen tane.
- Kendiliğinden serpme 0,25–0,4 sn.
- `frac4 ≥ 0,75` ya da 38 sn (RM 20).
- **Hayvan noktası yok.**

### 6.2 İyileştirmeler
- **Başlangıç İstanbul'dan, İstanbul'un doluluğuyla orantılı:** `dep4(ist, 8 + 14·frac3, 1)`. Oyuncu "İstanbul'dan taşıyor" diye görür.
- **Kendiliğinden serpme önce İstanbul'a yakın yerlere:**
  - ilk 10 sn, seçilen kara hücresi İstanbul'a 250 px içinden;
  - sonra her yerden (yayılma hissi).
- **Ölçek:** görünen alan ~ −6…48° D, 32…59° K. Türkiye'nin tamamı ve İngiltere görünür kalmalı (1600×900 ve 667×375'te kontrol).
- **İmleç akışı İstanbul'la aynı yoğunlukta** (0,03 sn, 5 tane). Fark: yarıçap ızgaraya göre 10–14.

### 6.3 Sayaç
`1,6e7 → 1,8e8`, `frac4^1,2` ile.

### 6.4 HUD
"3/4 · Avrupa ve Türkiye — doyuyor · imleçle yön ver".

---

## 7. 4/4 — Dünya (v85'ten)

### 7.1 Korunan
- Küre `GRr=min(W·0,22, H·0,30)`, eğik eksen, kendiliğinden döner, sürükleyince döner.
- Mama yalnız karada (`LAND5`, `fillLand5`).
- Avrupa'daki altın küreye aynı yerinde geçer.
- Uzay zemini sahnede boyanır.
- **Hayvan noktası çizilmez** (3600 nokta yalnız sayılır, `fn81.g5a`).

### 7.2 İyileştirmeler
- **İmleç akışı küre üzerinde de görünür:** imleç küre üstündeyken 0,04 sn'de `g5burst(c,2)` + 3 düşen tane. Bugün yalnız %50 olasılıkla 1 tane var.
- **Doluluk halkası** (üstte 48 parçalı halka) aşama göstergesinin hemen altında. HUD'la çakışmaz (`ringY` mevcut hesap).
- **Bitiş:** `frac5 ≥ 0,999` → altın çember (mevcut) → 2,2 sn → kapanış (§3.2 beyaz kesme).

### 7.3 HUD
"4/4 · Dünya — Bütün dünya doyuyor · sürükle: döndür"; bitince "Bütün dünya doydu!".

---

## 8. HUD ve aşama göstergesi

- Mevcut HUD kutusu (`hd`) içinde, metnin solunda küçük gösterge: **4 nokta**.
  - Geçilen: dolu altın.
  - Şimdiki: dolu altın + biraz büyük.
  - Gelecek: koyu (#2A3350) çerçeve.
  - Yanında "1/4" metni.
- CSS yeni `<style id="v86">` bloğunda; `!important` yok; glow yok.
- Metinler:

| TR | EN |
|---|---|
| `Mahalle` | `Neighborhood` |
| `İstanbul` | `Istanbul` |
| `Avrupa ve Türkiye` | `Europe and Türkiye` |
| `Dünya` | `World` |

- Aşama metinleri `HUD[]` dizisinde. Göstergeyle birlikte `'1/4 · '+L('Mahalle')+' — '+HUD[1]` biçiminde; telefonda (667×375) taşarsa yalnız "1/4" ve kısa metin.
- Kesme sırasında gösterge yeni aşamaya k = 0,4'te (beyazın en yoğun anı) geçer.

---

## 9. Müzik, ses, RM, telefon

### 9.1 Müzik
- Dizi: `['','st','','bo','cl','gl']`. Aşama 2 yok.
- Sokak 'st', İstanbul 'bo', Avrupa 'cl', dünya 'gl', kapanış 'end', jenerik 'cr'. Aynı parça arka arkaya başlamaz (`MU81.k` korur).
- `muzik81.js` denetimi geçmeli.

### 9.2 RM (hareket azaltılmış)
- Geçişler 0,6 sn karartma.
- Düşen tane 1; hayvan noktası 1400; kendiliğinden dönüş yok.
- Teşekkürler yine kayar (v85).

### 9.3 Telefon (667×375, 844×390)
- Kare süresi ortalama < 16 ms, en uzun < 60 ms (`fn81.ms`, `fn81.longest`).
- HUD tek satır, taşma yok.
- Dokunma imleç sayılır (`pointerdown`/`pointermove`). Parmak kalkınca imleç 5 sn daha "canlı" kalır; bugünkü davranış aynı.

---

## 10. Kod temizliği (ölü kod)

Önce `grep -n` ile kullanım doğrulanır. Başka yerde kullanılmıyorsa kaldırılır, kullanılıyorsa bırakılıp yorumla işaretlenir.

| Parça | Nerede | Not |
|---|---|---|
| `mahalle83`, `mahalle82` | global | `FIN83` işi `c.S2` kalkar. Hazırlık ~%25 kısalır. |
| `scene2`, `stepM2`, `mini2`, `land2`, `dep2`, `G2`, `cov2`, `HM2`, `streams`, `fillH2` | fn81Start | `fracH` yalnız `fedS/40`. |
| `zoomDraw`, `camAt`, `lay`, `LB`, `LMk`, `Z82` kullanımı | fn81Start | `get zoom()` → hep 1 (kesme sırasında da). |
| `scene4`, `LAY83`, `hAt`, `HK/HM`, `Z4`, `swp`, `fogMax`, `cloudsDir`, `clouds` | fn81Start | Test API'deki `cloudsDir/fogMax/swapped` alanları kaldırılır. |
| `FC.TEX/FOG`, `FC.MIP` (+ v84 yayılma), `FC.GB` | FIN83 | Yalnız bu sahneler kullanıyorsa kalkar. Hazırlık süresi ve bellek düşer. |
| `S3.mah`, `mahDiff`, `_md` | FIN83 / API | v84 ölçümü; artık anlamsız. |

**Dikkat:** `C82` sabiti kalır (§4.3 ev konumu).

---

## 11. Teşekkürler ekranı (v85 + bir düzeltme)

- v85: RM'de de kayar; `pointerup/pointercancel/lostpointercapture/touchend/touchcancel/blur` bırakır; sürükleme 1,2 sn olaysız kalırsa bırakılmış sayılır; 0,9 sn sonra akış sürer; `scrollTop` sıfırlanır.
- **Yeni:**
  - `visibilitychange` (sekme gizlenip dönünce) → `up()`. `C.last=performance.now()` sıfırlanır; büyük `dt` sıçraması olmaz.
  - Fare tekerleği bittikten 1,5 sn sonra akış yeniden başlar (mevcut). Ekrana ek gösterge konmaz; sade kalır.
- Kullanıcı yine "duruyor" derse istenecek bilgi: cihaz (Mac/Safari mi?), kaydırma yolu (iz dörtgeni/tekerlek/sürükleme), Ayarlar'daki sürüm.
  - Safari'de iz dörtgeni `wheel` olayları atalet nedeniyle 1,5 sn'den uzun sürebilir. Bu doğal; akış atalet bitince başlar.
  - Safari ve iz dörtgeni senaryosu Playwright WebKit ile denenir (kuruluysa; değilse belgeye "denenmedi" yazılır).

---

## 12. Kabul ölçütleri (smoke)

### 12.1 Yeni kontroller (`3y-i`, v86)
1. **Akış:** final baştan oynatılır (`__finGo`), her aşamada `fn81.skip()`. Görülen `stage` listesi tam **`[1,3,4,5]`**, ardından `phase==='close'`. `2` hiç görülmez.
2. **Kamera yok:** sokak→İstanbul, İstanbul→Avrupa, Avrupa→dünya, dünya→kapanış geçişlerinde 150'şer kare boyunca `fn81.zoom===1`. Ardışık kare renk farkı < 18; köşeler dolu.
3. **Ev noktası:** İstanbul'a girişte `C82` çevresinde (r 12) altın > 0,6.
4. **İstanbul maması:**
   - imleç 3 sn dolaşınca `frac` en az +0,08;
   - imleç sabit tutulunca 1 sn içinde imlecin 20 px çevresi dolu (`g3 ≥ .6`);
   - düşen tane sayısı saniyede ≥ 100 (`fn81.grains` ya da yeni `fn81.pour`).
5. **Avrupa:** hayvan 0; başlangıç lekesi `frac3` ile büyür; imleçle 3 sn'de en az +0,10.
6. **Dünya:** hayvan çizilmez; imleç küre üstündeyken 2 sn'de `frac5` artar; deniz altını 0.
7. **Kapanış:** beyaz kesme, `fn81.zoom===1`, aile fotoğrafı (sıcak ton) görünür.
8. **Gösterge:** her aşamada HUD "n/4" doğru; TR/EN çevrili; 667×375'te HUD taşmıyor.
9. **Teşekkürler:** `visibilitychange` sonrası 3 sn içinde `cr81.y` artar.
10. Konsol hatası yok; en uzun kare < 60 ms.

### 12.2 Güncellenecek eski kontroller
| Yer | Bugün | Yeni |
|---|---|---|
| v81e aşamalar (smoke ~575–578) | `go(2)` → mahalle örtüsü `cover`, `go(3)` | `go(2)` kalkar; sokak → `go(3)`; `s[0]` İstanbul olur |
| v80 final (~667) | `go(2)` sonrası `animals ≥ 3` | `go(3)` sonrası `dots` beslenen > 0 |
| 3y-g (~941–945) | `z1` sokak→mahalle z 16→4, `m1` mahalle evleri/minikler | `z1` sokak→İstanbul kesme (z hep 1); `m1` kaldırılır |
| 3y-h (~958) | `mahDiff`, `houses2n` | kaldırılır; `GRr` kontrolü kalır |
| RM testi (~608) | `go(4)` sonrası `zt>0` | aynı (zt korunur) |

- **Toplam:** smoke en az 312 kontrol (kaldırılanların yerine yenisi). Tam koşu yeşil olmadan kayıt yok (`surum.sh`).
- Ek denetimler: `muzik81.js`, `para-prestij.js` yeşil.

---

## 13. Uygulama sırası

1. **Akış:** `go(2)` yönlendirmesi, sokak bitişi `go(3)`, `skip`, frame'de yalnız `cutDraw`, `trn` sadeleşmesi. Elle dene: 4 aşama + kapanış.
2. **İstanbul girişi:** `go(3)` yeniden yazılır (rastgele 4200 nokta, `C82` ev lekesi + halka, vapurlar, meydanlar).
3. **Mama yoğunluğu:** İstanbul, Avrupa, dünya imleç akışları (§5.3, §6.2, §7.2).
4. **Kapanış kesmesi** (§3.2).
5. **HUD göstergesi + çeviriler** (§8).
6. **Ölü kod temizliği** (§10). Her silmeden sonra sözdizimi denetimi (`node --check` ile betik blokları) ve kısa headless koşu.
7. **Teşekkürler `visibilitychange`** (§11).
8. **Smoke güncellemesi** (§12). Tam koşu.
9. **Ekran görüntüleri** `docs/tasarim/v86-ekran/` (1600×900):
   - `1-sokak`, `2-istanbul-giris` (kesmeden hemen sonra), `3-istanbul-imlec`, `4-avrupa`, `5-dunya`, `6-kapanis`;
   - telefon 667×375: `7-tel-istanbul`.
10. **Belgeler:** `docs/tasarim/v86-tasarim.md`, CLAUDE.md v86 satırı, `ofis/karar-gunlugu.md`, `BUILD` öneki **v86**.
11. **Kayıt:** `araclar/surum.sh` (smoke geçmeden kaydetmez).

---

## 14. Yayın doğrulaması (zorunlu, kullanıcı "göremedim" dediği için)

- Kayıttan sonra kullanıcıya üç şey söylenir:
  1. "Ayarlar'ın altındaki sürüm etiketi **v86 · …** ile başlamalı."
  2. "Değilse sayfayı tam yenile: Mac'te Cmd+Shift+R."
  3. "Yine eskiyse site ana daldan (main, şu an v78) yayınlanıyordur. Geliştirme dalını ana dala birleştirmemi ister misin?"
- Ana dala birleştirme / yayın **yalnız kullanıcının açık onayıyla** yapılır. Onaysız `main`'e itme yok.
- Mümkünse (ortam izin verirse) yayınlanan sayfadaki `BUILD` doğrudan okunur ve kullanıcıya bildirilir.

---

## 15. Riskler ve geri dönüş

| Risk | Önlem |
|---|---|
| Ölü kod silerken kullanılan bir parça gider (ör. `C82`, `HEART81`, `ring`) | §10 tablosu + `grep`; her adımda headless final koşusu |
| `FC.TEX` kapanış dışında başka yerde kullanılıyor | Kullanılıyorsa iş kalır, yalnız final çağrısı silinir |
| Sokak → İstanbul ölçek farkı "kopukluk" hissi verir | §4.3 ev noktası + halka; HUD "2/4 · İstanbul" bağlamı verir |
| Telefonda 4200 nokta + yoğun mama kare düşürür | `CAP` havuzu (fps < 30 → ×0,6) mevcut; RM sayıları |
| Smoke zamanlama oynaklığı (v85'te görülen FC80 ve ekran koruyucu) | Tekrar koşu; final testlerinde bekleme döngüleri (sabit `W()` değil, koşul bekleme) |
| Kullanıcı aslında sokağı da istemiyor olabilir | Belirsiz değil: "1. foto mahalle" = sokak (ev + komşular). Değiştirilmez; rapor sonunda tek cümleyle teyit istenir |

**Geri dönüş:** v85 commit `63ef375`. Bir sorun çıkarsa `git revert` ile tek adımda geri alınır.

---

## 16. Yapılmayacaklar
- Yakın İstanbul / mahalle haritası, yakınlaşma kamerası, bulutlu yükseliş geri gelmez.
- Önceki sahnenin küçültülmüş görüntüsü başka sahneye gömülmez.
- Avrupa ve dünyada hayvan çizilmez.
- Denge, para, kayıt anahtarı, kayıt sürümü değişmez.
- Yeni CSS'te `!important`, glow, neon, emoji yok; soluk renk yok.
- Kullanıcıya teknik ayrıntıyla dolu rapor verilmez: rapor Türkçe, kısa, ne değişti + nasıl kontrol edilir.

---

## Ek A — Gözden geçirme notları (taslak 1 → 2)
1. Taslak 1 "yakın İstanbul"u yalnız "kalkar" diye geçiyordu. Neden olduğu (sokak = mahalle) ve hangi kodun gittiği eklendi (§0.3, §10).
2. İç numaralandırma belirsizdi (1–4'e yeniden numaralamak mı?). Kayıt/test riskini azaltmak için 1, 3, 4, 5 korunup `go(2)→go(3)` yönlendirmesi seçildi (§2).
3. Kapanıştaki küre büyütme + bulut da bir "yakınlaşma"ydı. Aynı kesme diline alındı (§3.2).
4. Sokaktan İstanbul'a eşleme yoktu. Ev noktası + halka tanımlandı (§4.3).
5. Mama yoğunluğu sayılarla ve ölçülebilir ölçütlerle yazıldı (§5.3, §12.1-4).
6. Dünyadaki imleç akışı zayıftı (%50 olasılık, 1 tane). Güçlendirildi (§7.2).
7. Oyuncu kaç aşama kaldığını bilmiyordu. "n/4" göstergesi eklendi (§8).
8. Eski smoke testlerinin hangileri bozulacak, satır satır listelendi (§12.2).
9. "Göremedim" sorunu için yayın doğrulaması ve onay kuralı eklendi (§14).
10. Riskler ve geri dönüş eklendi (§15).
