# v83 şartnamesi: büyük final animasyonu (oda → pencere → sokak → mahalle → Boğaz → bulutlar → dünya)

- **Tarih:** 2026-12-17.
- **Kaynak:** kullanıcının 2026-12-17 tarihli iki mesajı (aşağıda aynen).
- **Durum:** son hâl (Tur 10). Uygulama yalnız bu hâle göre yapılır.

> "oyunun bitiş ekranında tıklayınca daha çok mama atıyor onu istemiyorum sürekli çok mama atılmasını istiyorum ve daha çok kedi ve köpek olmasını istiyorum kedi ve köpek sayısı en az 10 katına çıksın. eski mahalle yapısı daha güzeldi bu bitişik evler pek güzel olmamış mahalle için. istanbulun kendisinden dünyaya geçme animasyonunda bulutlar falan ters hareket ediyor ve toz halinde değil bir bütün gibi görünüyorlar kamera açısı bulut ve bulut sisinin arasından geçerek uzaklaşsın. istanbulun kendisinden dünyaya geçerken oyun kasıyor çok kötü oluyor o görüntü ayrıca evin içinden mahalleye geçiş kısmı da çok kötü pencereye zoom yaparak ordan dışarı çıkabilir mesela ama oyunun sonuna gelindiği zaman onun için havanın güneşli olması lazım. oyunun sonu animasyonundaki sorunları tespit et ve buna göre detaylı bir promt yaz animasyon promtu olsun"
>
> "onları yaptıktan sonra oyun sonu animasyonu için promt hazırla kendine ve bu promtu dene test et simule et ve hatalarını düzelte düzelte ayrıntılar ekleye ekleye en az 8 kere daha yap son halini promtu sonra yapmaya başla"

Bu belge 10 turda yazıldı. Her turda ölçüm, prototip ya da ekran görüntüsüyle denendi; bulgular §12'de. Prototipler `scratchpad/v83/p/` içinde (repo dışı).

**Kod yeri:**
- "v83 BAŞLA … v83 SON" JS bloğuna yeni bölüm: **"v83 final"**. Bu bölüm yardımcıları, önceden hazırlığı ve pencere geçişini içerir.
- `<style id="v83">` bloğuna yeni kurallar.
- `fn81Start` (v81 bloğu) **yerinde** düzenlenir; her değişiklik `v83:` yorumuyla işaretlenir.
  - Tur 2 kararı: v82 de yerinde düzenlemişti.
  - 400 satırlık yeniden yazım, test edilmiş davranışı (kapanış, atla, yenileme, RM) bozma riskini artırır.

---

## 0. Değişmez kurallar

- **Kayıt:** anahtar `trading-idle-save`, `v:53`.
  - Yeni kalıcı alan yok. Aşama yine `S.fin81`.
  - Yenilemede final yarıdaysa doğrudan bitiş ekranı açılır (eski davranış).
- **Para:** BigInt. "Beslenen" sayacı paradan bağımsız bir sayıdır.
- **Ölçüler:** monitör 1048×778. Monitör küçülmez, masa büyümez.
- **CSS:** yeni kurallarda `!important` yok. Global `.end` sınıfı kullanılmaz.
- **Metin:** yeni metin Türkçe, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır.
- **Görünüş:** emoji, neon, glow ve soluk renk yok. Hayvanlar ve evler piksel sanat kalır.
  - Bulut ve sis **yumuşak** olur; bu kullanıcının açık isteğidir ("toz halinde").
- **Hareket azaltma (RM, `RM79()`):**
  - Yakınlaşma, eğilme ve yükselme yerine 0,4 sn solma kullanılır.
  - Bulut sayısı 1/3'e iner, sis dokusu hareketsizdir.
  - Sayılar ve aşamalar aynıdır.
- **Ekranlar:** masa 1600×900 ve 1920×1080, telefon yatay 844×390.
  - Taşma yok, konsol temiz.
- **Performans:** §9 bütçesi zorunludur.

---

## 1. Tespit edilen sorunlar (v82 finali; 1600×900, 31 ekran görüntüsü + kare süreleri)

| No | Yer | Sorun |
|---|---|---|
| F1 | Oda → sokak | Pencere yakınlaşması 0,75 sn'de 1,15× "kapla" ölçeğine gidiyor. Ortadaki dikme ve yatay kayıt ekranı dev çubuklar olarak kesiyor. Sonra sokak birden geliyor (1,1 sn 1,8→1 küçülme). |
| F2 | Oda → sokak | Yakınlaşırken kedinin (FX tuvali) balonu dev boyuta büyüyor. Balondaki cümle ("Bütün sokak hayvanlarını doyurdun") henüz sokağa çıkılmadan söyleniyor. |
| F3 | Oda → sokak | Pencerede hava gece, akşam ya da yağmurlu olabiliyor; sokak ise gündüz. Kullanıcı: "havanın güneşli olması lazım". |
| F4 | Oda → sokak | Kedi ve altın paket pencerenin önünde duruyor; yakınlaşmada görüntüyü kapatıyor. |
| F5 | Her aşama | Dokununca ekstra mama çıkıyor: sokak +60 tane, mahalle +70 tane ve patlama, Boğaz'da yağmur ve vapur ödülü, dünyada 12 hücrelik leke. Kullanıcı bunu istemiyor. |
| F6 | Her aşama | Hayvan sayısı az: sokak en çok 36, mahalle 160, Boğaz 420, dünya 360. |
| F7 | Mahalle | v82 mahallesi bitişik çatı ızgarası; kullanıcı ayrık renkli v81 evlerini istiyor. |
| F8 | Sokak → mahalle | Sokak, mahallenin ortasına kenarı silik, bulanık bir dikdörtgen olarak yapışıyor. Ortadaki blok kısmen Haliç'in üstüne düşüyor. |
| F9 | Boğaz | `go(3)` hazırlığı + 10 Hz büyüme + tam ekran `putImageData` geçişte fps'i 10'a düşürüyor. |
| F10 | Bulutlar | İlk ~2 sn donmuş görünüyor (ez() log ölçekte başta çok yavaş). |
| F11 | Bulutlar | İstanbul düz bir altın elips olarak görünüyor. |
| F12 | Bulutlar | Bulutlar sert kenarlı tek parça leke ve alt kenarları şeftali rengi. Büyüyerek kenarlara kaçıyorlar, kamera iniyormuş gibi (**ters yön**). |
| F13 | Bulut → dünya | Keskin vektör harita birden kaba raster küreye dönüyor; renkler farklı. |
| F14 | Bulut/dünya | Her karede vektör kıyı dolgusu + desen + `paintGlobe` çalışıyor. Kare 1,3 → 8,9 ms; telefonda 4–6 kat ("kasıyor"). |
| F15 | Dünya | Hayvanlar 2×1 px. Dokunma iri altın lekeler bırakıyor. İlerleme halkası üst yazıya yapışık. |
| F16 | Yazılar | Üst yazılar dokunmayı öğütlüyor ("dokun: büyük avuç" vb.). |
| F17 | Kapanış | Kapanış odası gece. |
| F18 | Başlangıç | `fn81Start` tek seferde **210 ms** sürüyor (sahneler 105 ms + küre + 48 bulut). Tam geçiş anında takılıyor. (Tur 6 ölçümü) |

---

## 2. Genel ilkeler

1. **Tek kamera, kesintisiz.**
   - Pencereden dünyaya kadar ekran hiç kesilmez.
   - Her geçiş ya kamera hareketidir ya da bulut/sis perdesinin arkasında olur.
   - Tam ekran siyah ya da beyaz flaş yok.
2. **Kamera yalnız uzaklaşır.** Tek istisna odada pencereye yaklaşmaktır.
   - Uzaklaşırken her şey ekran merkezine doğru küçülür.
   - Kameraya yakın olan (bulut) zeminden **daha hızlı** küçülür.
3. **Mama sürekli ve bol.**
   - Oyuncu hiçbir şey yapmasa da akış durmaz.
   - İmleç/parmak yalnız **yön verir**.
   - Dokunmak ekstra tane, patlama, yağmur ya da vapur ödülü vermez (`tapBonus = 0`).
4. **Hayvanlar en az 10 katı** (§5). Hayvanlar mamanın üstünde çizilir.
5. **Hava güneşli:** final başlarken gündüz ve açık; kapanış dahil.
6. **Ağır iş önceden:**
   - Sahneler, bulut dokuları, harita katmanları ve büyük küre oda aşamasında parça parça hazırlanır (§9).
   - Geçiş karelerinde yalnız `drawImage` ve küçük çizimler olur.

---

## 3. Hava ve oda (aşama 0)

- **Hava:** `endGame()` sonrası oda aşaması başlarken:
  - `WX73.ov = 0` (Gündüz · Açık) ve `WX73.st = false`.
  - `WX73.parts.length = 0` (yağış temizlenir).
  - Pencere bir sonraki karede güneşli olur.
  - `S.over` sürdükçe güneşli kalır; "Odaya dön" sonrası da.
  - `resetAll` ve yeni oyunda `WX73.ov = WX73.st = null`.
- **Altın paket:** oda aşaması aynen kalır.
- **%40 dolunca (F2):** FX'in eski kedi/Bobby teşekkür balonu ve kararması **çizilmez**.
  - Uygulama: `if(doneT)` koşuluna `&&!window.__nb83` eklenir. Bayrak §4.1'de konur.
  - Böylece eski kapanış zinciri (monitör düşmesi, karartma) de başlamaz; final onun yerine geçer.

---

## 4. Oda → pencere → sokak (yeni geçiş, toplam ≈ 3,9 sn; RM: 0,4 sn solma)

### 4.1 Hazırlık (0,6 sn)
- `window.__nb83 = 1` olur.
- Kedi `#stage` dışındaki kaplamada kısa bir balon açar: **"Hadi dışarı bakalım!"** (EN "Let's look outside!").
  - Görünüm v83b'deki `.b83` stilidir. Konum: pencerenin üstü.
  - Balon yakınlaşmayla büyümez (`#rot`'un dışında, `#end` içinde).
  - Yakınlaşma başlarken 0,25 sn'de söner.
- FX tuvali (`#fx`: kedi, paket, yığın) 0,35 sn'de saydamlaşır (F4).
- Bildirimler ve toast'lar gizlenir.

### 4.2 Pencere açılır + yakınlaşma (1,2 sn)
- `#stage`'e `wz83` sınıfı eklenir.
  - CSS: `.win>.a:nth-child(2)` (dikme) `scaleY(0)` olur (orijin üst).
  - `.win>.a:nth-child(3)` (kayıt) `scaleX(0)` olur (orijin sol).
  - İkisi de 0,5 sn `ease-in`.
  - Tur 3: satır içi stil uygulanamadı; oda yeniden çizilince kayboluyordu. Sınıf yöntemi kalıcı.
- `#rot` dönüşümü: `translate(dx,dy) scale(z)`.
  - `transform-origin` = camın merkezi.
  - `z = max(VW/gw, VH/gh) × 1.02`; ölçümde 1600×900 için 9,6.
  - Süre 1,2 sn, `cubic-bezier(.45,0,.25,1)`.
- Pencere tuvali zaten `image-rendering: pixelated`. Büyüyünce keskin büyük pikseller olur, bulanık değil (Tur 3 ekranı).
- Telefon dikeyde (`#rot` döndürülmüşse) yakınlaşma yapılmaz; 0,4 sn solma kullanılır.

### 4.3 Devralma (0,15 sn)
- Final tuvali (`#sk78`) yakınlaşma bitince açılır. Giriş animasyonu (`sk78in`) bu yolda kapalıdır.
- İlk kare **pencere tuvalinin aynısıdır**: `wx73` tuvalinin pikselleri, kapla eşlemesiyle sanat çözünürlüğüne en yakın komşu çizilir.
  - Eşleme: `s = max(W/cw, H/ch) × 1.02`, merkez hizalı.
- Böylece DOM'dan tuvale geçiş görünmez. Sonra `#rot` dönüşümü ve `wz83` sınıfı tuvalin arkasında sıfırlanır.

### 4.4 Dışarı çıkış + aşağı bakış (1,9 sn)
- **Ayrıntı:** ilk 0,5 sn'de kaba pencere görüntüsünden ayrıntılı pencere görüntüsüne `WV83` çapraz geçilir.
  - Gökyüzü aynı degrade (`WXSKY73[0]`).
  - Güneş aynı yerde.
  - Şehir siluetleri **aynı** (`wxBld73(cw,ch)`, ölçekli). Pencereler ince 3×4 piksel.
  - Tur 4: siluet birebir örtüşüyor.
- **Eğilme:** sanal uzun tuval = üstte `WV83` (H), altta sokak (`street81`, H).
  - Kamera ease-in-out ile aşağı kayar.
  - **Paralaks:** uzak siluet 0,6 hızla, gök 0,4 hızla kayar.
  - Ölçek 1,12 → 1 (dışarı çıkış hissi).
  - Sokağın üst çatı şeridi siluetin önünde kalır: "karşı sıranın çatıları + arkada şehir".
- RM: kaba pencere → sokak 0,4 sn solma.
- Bitince §5.1 sokak aşaması başlar; üst yazı 0,4 sn'de belirir.

---

## 5. Aşamalar, hayvanlar, mama

### Ortak: sürekli akış (F5)
- Her aşamada akış saniyede `Q` tane mama gönderir. Kaynaklar:
  - bizim ev;
  - mahallede evimiz ve dereler;
  - Boğaz'da meydanlar ve vapurlar;
  - dünyada İstanbul ve doyan bölgeler.
- **Hedef:**
  - İmleç/parmak son 5 sn içinde hareket ettiyse: imleç çevresi (±18 sanat pikseli).
  - Etmediyse: aç hayvanlar; yakın aç kümeye öncelik verilir.
- **Dokunma:** yalnız hedefi o noktaya taşır ve 3 sn tutar. Sürükleme hedefi izler. Dünyada sürükleme döndürür.
  - Ekstra tane, patlama, yağmur, vapur ödülü, `fed` artışı **yok**.
  - Ölçüt: dokunma öncesi ve sonrası 1'er sn'lik tane sayısı farkı ≤ %10.
- **Üst yazılar (F16):**

  | Aşama | TR | EN |
  |---|---|---|
  | Sokak | "Mama kendiliğinden akıyor · imleçle yön ver" | "Food flows on its own · steer with the pointer" |
  | Mahalle | "Mahalle doyuyor · imleçle yön ver" | "The neighborhood is eating · steer with the pointer" |
  | Boğaz | "İstanbul doyuyor · imleçle yön ver" | "Istanbul is eating · steer with the pointer" |
  | Bulutlar | "Yükseliyoruz…" | "Rising…" |
  | Dünya | "Bütün dünya doyuyor · sürükle: döndür" | "The whole world is eating · drag: spin" |

- Çizim: hayvan sprite'ları önceden aynalanmış önbellekten çizilir (`save/scale` yok).
  - Minik hayvanlar ve noktalar tek bir `Uint32` sprite katmanına yazılır.
  - Katman karede bir kez `putImageData` ile basılır (Tur 2 ölçümü: 1600 minik 1,3 ms, 4200 nokta 0,85 ms).

### 5.1 Sokak (aşama 1)
- **Hayvan:** aynı anda en çok **360** (v82: 36).
  - Başta 1 sn içinde 40 hayvan iki uçtan gelir; sonra saniyede ~25 yeni hayvan.
  - Alan: üst kaldırımdan alt kaldırıma kadar.
- **Mama:** bizim evin kapısından saniyede **Q = 90** tane yay.
  - Yığın sınırı 60 → 160.
  - Ev `homeFill` ile pencere pencere dolar (v82 kuralı). Dolunca kapıdan sokağa taşar (+40 tane/sn).
- Yeme 1,1 sn. Doyan hayvan 0,6–1,2 sn oturur, kalp çıkar, kenara yürüyüp çıkar.
- **Geçiş:** `fedS ≥ 300` ya da 40 sn → mahalle.

### 5.2 Mahalle (aşama 2; F7/F8)
- **Görünüş (Tur 5 prototipi, 378 ev, 26 ms):** v81 `hill81` evleri.
  - Duvar 9 renk; üstte 3 px koyu kırmızı saçak + 1 px açık saçak; iki koyu mavi pencere; altta 2 px gölge.
  - Evler arası 3–4 px boşluk.
  - Çapraz **yokuş yollar** (açık taş) ve **merdivenler**.
  - Zemin sıcak taş-toprak degrade (v81 renkleri).
- **Coğrafya gerçek:**
  - Kara maskesi GEO81 'a' + `halic82`. Ölçek Boğaz'ın ×4'ü (v82 harita kamerası aynen).
  - **Merkez `C82` kuzeye kayar:** `lat 41.044 → 41.050`.
  - Tur 5: eski merkezde orta blok %2 suya düşüyordu; yeni merkezde %99,8 kara, görünen kara %88.
- **Simgeler:**
  - Galata Kulesi gerçek yerinde, v81 ölçüsünde büyük (yükseklik H×0,2, külah + altın uç).
  - Camiler (v82'deki 8 tanesi), köprüler (Galata, Atatürk, 15 Temmuz), Kız Kulesi.
- **Sokağın devamı (F8):**
  - Orta blok (W/4 × H/4) = sokak sahnesinin **yumuşatmalı küçültülmüş** hâli. Kenar silikliği yok.
  - Bizim ev mor çatı işaretiyle bellidir.
  - Sokak → mahalle uzaklaşmasında ayrıntılı katman tam bu bloğa oturur.
- **Hayvan:** aynı anda **1600** minik hayvan (7×5, `anMini81`), örtünün üstünde.
  - Başta sokaktan gelenler + 300 hayvan; saniyede +60.
- **Mama:**
  - Evimizden saniyede **Q = 240** tane.
  - **8 dere:** yokuş aşağı akan altın şerit, sürekli; v81'deki gibi.
  - Örtü `dep2` ile evlerin ve yolların üstünü kaplar.
- **Geçiş:** örtü ≥ %50, `fedS ≥ 1200` ya da 38 sn → Boğaz.

### 5.3 Boğaz (aşama 3; F9)
- **Görünüş:** v82 (gerçek kıyı, köprüler, camiler, vapurlar).
- **Hayvan:** **4200** nokta hayvan (3×2 + göz), karada. 420'si mahalleden taşınır, gerisi tohumlu dağılır.
- **Mama:**
  - Mahalle örtüsü taşınır.
  - 16 meydandan sürekli fıskiye (sırayla açılır, 1,5 sn'de bir yenisi).
  - Vapurlar her iskelede kendiliğinden altın bırakır.
  - İmleç yakınındaki meydan daha güçlü akar.
- **Büyüme (F9):**
  - Yalnız **sınır hücreleri** (aktif liste) güncellenir.
  - Her 100 ms'de en çok 4000 hücre işlenir.
  - Değişen hücre doğrudan altın katmana `fillRect` ile yazılır. Tam ekran `putImageData` yok.
- **Geçiş:** kaplama ≥ %70 ya da 42 sn → bulutlar.

### 5.4 Dünya (aşama 5; F15)
- **Hayvan:** **3600** nokta (3×2; kedi turuncu/beyaz/gri, köpek krem/kahve).
  - Doyunca açık altın + 1 sn kalp pikseli. Ön yüzde görünür.
- **Mama:** İstanbul'dan ve doyan bölgelerden kendiliğinden yayılır. İmleç yalnız hedef verir.
- **İlerleme halkası:** üst yazının **altında**, 14 px boşlukla.
- **Küre boyaması:** her karede değil. Yalnız dönüş en az bir dilim (360/512°) değişince ya da 100 ms'lik büyüme adımında.

---

## 6. Sokak → mahalle → Boğaz geçişleri
- v82 harita kamerası korunur (`zoomDraw`, z 16 → 4 → 1).
- Ayrıntılı katmanın kenar silikliği (`.42` kenar degradesi) **kalkar**: ayrıntılı katman, kaba katmandaki karşılığının birebir aynısıdır.
  - Sokak → mahalle: orta blok = sokağın küçüğü.
  - Mahalle → Boğaz: mahalle küçülmüşü ↔ Boğaz.
- Son %15'te ayrıntılı katman yalnız saydamlaşır.

---

## 7. Boğaz → bulutlar → dünya (aşama 4, 9 sn; F10–F14)

### 7.1 Kamera modeli (yükselme)
- Kamera yüksekliği `h`: Boğaz çerçevesinde h = 1, son kürede `h1 = 362`.
  - Ölçüm: SP0 = 0,704°, kürenin gördüğü 254,7° (GRr = 180).
- `ln h` zamanın **monoton Hermite** eğrisidir. Düğümler (sn → h):

  | sn | 0 | 1,4 | 4,2 | 6,6 | 9 |
  |---|---|---|---|---|---|
  | h | 1 | 2,2 | 18 | 150 | 362 |

  - Başta eğim > 0 (F10); sonda eğim 0.
- **Görünür ölçek:**
  - Zemin ekranda `1/h` ile küçülür.
  - `z` yüksekliğindeki bir bulut `1/(h − z)` ile küçülür.
  - Kamera bulutun **altındayken** bulut görünmez; yalnız sis vardır.
  - Kamera geçtiği an bulut dev ve saydam belirir, sonra zeminden **daha hızlı** merkeze küçülür.
  - Bu doğru yöndür (F12); ölçüt `cloudsDir < 0`.

### 7.2 Bulut katmanları (Tur 7–8 prototipi)
- **Katmanlar:** her bulutun kendi yüksekliği `z = c·(1 ± th)`, yani katmanın kalınlığı var. İçinden geçerken alt alta bulutlar ayrı ayrı belirir.

  | Katman | c | th | Yarıçap (zemin birimi) | Bulut | Boy | En çok sis |
  |---|---|---|---|---|---|---|
  | alçak tül | 1,4 | 0,12 | 2,2 | 30 | 0,25–0,6 | 0,25 |
  | ana tabaka | 12 | 0,22 | 34 | 170 | 3–8 | 0,9 |
  | yüksek tabaka | 110 | 0,22 | 520 | 170 | 40–110 | 0,95 |

- **Bulut dokusu `cloudTex83`:**
  - 8 çeşit, 256×128 / 192×96.
  - Her biri 22–36 **yumuşak parçacık**: radyal degrade, beyaz #FFFFFF → #F4F7FB → saydam.
  - Gölge tarafı #A0B2CD %12. Sert kenar ve şeftali alt kenar yok.
  - Parçacıkların %55'i küçük "toz".
- **Sis dokusu `fogTex83`:** 2 adet, 256×144, 3 oktav yumuşak değer gürültüsü.
  - Kamera bir katmanın içindeyken sis alfası `fa·exp(−(ln(h/c)/0,22)²)`.
  - Sis dokusu **küçülerek** akar: iki kopya yarım faz farkla, ölçek 2 → 1 testere + çapraz geçiş.
  - Tur 8: ilk prototipte doku büyüyordu, yani ters yön; düzeltildi.
  - Üstüne düz #EEF2F8 örtü en çok sis × 0,5.
- **Sönme:** bir katman `ln(h/c) > 1,6` olunca 0,8'lik aralıkta söner; zemin haritasına karışır.
- **İmleç:** bulutlar imleçten hafifçe kaçar (en çok 6 px, yalnız görsel).

### 7.3 Zemin
- **h < 3:** Boğaz sahnesi (`S3.c` + altın `G3`) aynı izdüşümde küçülür.
  - Çevresi harita katmanı. Kenarı yumuşak maske ile karışır; alçak tül bunu örter.
- **3 ≤ h < 110:** **önceden çizilmiş düz harita katmanları** (`MIP83`).
  - Açıklıklar 2,8°, 11°, 45°, 180°. Her biri 2× sanat çözünürlüğünde, vektör `gpath81` ile **bir kez** çizilir.
  - Her karede en çok 2 katman: kaba altta tam, ince üstte; ince olan küçülürken saydamlaşır.
  - Her karede vektör yolu yok (F14).
- **Renkler küreyle aynı:**
  - kara #48A348 + 3 tonlu doku;
  - su #1C3C7E;
  - buz enlem > 66°: #E2E8EE.
- **İstanbul altını (F11):** Boğaz'ın gerçek altın katmanı `G3` aynı izdüşümle küçültülerek çizilir.
  - Ekranda 3×3 pikselden küçük kalırsa en az 3×3 altın işaret.
  - Elips yok.
- **h ≥ 110 (yüksek tabakanın sisi ≥ 0,85 iken): düz harita → küre.**
  - Büyük küre görüntüsü `GB83`: yarıçap 360 (2×GRr). Kara maskesi çift doğrusal örneklenir, yani kıyı yumuşak.
  - Dönüş sabit (İstanbul ortada). Oda aşamasında satır satır hazırlanır.
  - Ölçek yalnız `drawImage` ile değişir.
  - Tur 9: h = 110'da büyütme 1,65 kat; sis altında görünmez.
- **h → h1:** `GB83` → aşama 5 piksel küre çapraz geçişi, son 0,5 sn.
  - Yıldızlar `h > 60`'ta belirir.

### 7.4 Zaman çizelgesi (9 sn)

| sn | h | Görünen |
|---|---|---|
| 0–1,4 | 1 → 2,2 | Boğaz gözle görülür hızla küçülür. Alçak tül saydam belirir, merkeze akar. Pus %25. |
| 1,4–4,2 | 2,2 → 18 | Ana tabakaya giriş: sis %0 → %90 → açılır (h ≈ 12'de en kalın). Alt bulutlar tek tek belirip küçülerek merkezde toplanır. |
| 4,2–6,6 | 18 → 150 | Bölge haritası, altta bulut tarlası. Yüksek tabakada sis %95; **harita → küre** bu sırada. |
| 6,6–9 | 150 → 362 | Sis açılır. Küre uzayda, yıldızlar. Bulutlar kürenin üstünde ince beyaz tül olarak kalır, sonra söner. |

---

## 8. Kapanış
- Küreden geri dönüş korunur. Oda **güneşli gündüz**: pencere `WXSKY73[0]` + güneş + gündüz şehir.
- Kedi masada tok, Bobby uyuyor. "Herkes doydu." / "Teşekkürler." aynı.

---

## 9. Performans bütçesi (masa 1600×900; sanat 800×450)
- **Ortalama kare işi (step + çizim):** sokak ≤ 3 ms, mahalle ≤ 4 ms, Boğaz ≤ 4 ms, bulutlar ≤ 4 ms, dünya ≤ 5 ms.
- **Uzun görev yok:**
  - Final başlangıcı (`fn81Start`) ≤ 25 ms; Tur 6: 210 ms → hazırlık önceden.
  - `go(n)` ≤ 10 ms.
- **Önceden hazırlık `FIN83.prep()`:** oda aşaması başlayınca, her biri ayrı `setTimeout` diliminde ve kare başına ≤ 30 ms:
  1. `street81`;
  2. `mahalle83`;
  3. `strait81`;
  4. bulut dokuları + sis;
  5. 4 `MIP83`, her biri ayrı dilim;
  6. küre noktaları (`gpx`);
  7. `GB83`, 6 dilim;
  8. yıldızlar.
- Hazırlık bitmeden final başlarsa eksikler eşzamanlı üretilir (yavaş ama doğru).
- **Gözlem:** `fps < 30` iken parçacık havuzu küçülür (eski davranış). Hayvan sayısı değişmez; yalnız yeni gelen hızı yarıya iner.

---

## 10. Test arayüzü ve smoke
- `window.fn81`'e yeni alanlar:
  - `h` (aşama 4 yüksekliği), `fog` (o anki sis), `cloudsDir` (son karede bulutların merkeze göre ortalama radyal hızı).
  - `tapBonus` (her zaman 0).
  - `grains` (son 1 sn'de üretilen tane).
  - `animalsN` (aşamadaki hayvan/nokta sayısı).
  - `swapAt` (harita → küre anındaki sis).
  - `initMs` (başlangıç süresi), `longest` (aşamadaki en uzun kare).
- `window.fin83`: `prep()`, `ready`, `win()` (pencere geçişini elle başlatır).
- **Smoke "3y-g) v83 final":**
  1. Oda aşaması: hava Gündüz · Açık (`wx73.state().tod===0&&w===0`).
  2. Pencere geçişi:
     - `#stage.wz83` olur, dikme ölçeği 0, `#fx` saydam;
     - eski FX balonu yok (`__nb83`);
     - final tuvali ilk karesinde ortalama renk pencere tuvaline yakın (fark < 20).
  3. Sokak:
     - 12 sn içinde ≥ 200 hayvan;
     - dokunmadan `grains > 50/sn`;
     - dokunma öncesi/sonrası tane farkı ≤ %10;
     - `tapBonus === 0`.
  4. Mahalle:
     - ev sayısı ≥ 300 ve evler ayrık (aynı satırdaki komşu evler arasında ≥ 2 px boşluk);
     - minik hayvan ≥ 1000;
     - orta blok %99 kara.
  5. Boğaz: `animalsN === 4200`; geçişte en uzun kare ≤ 50 ms.
  6. Bulutlar:
     - `cloudsDir < 0` olan kare sayısı ≥ 30;
     - en yüksek sis ≥ 0,85;
     - `swapAt ≥ 0,85`;
     - ortalama ms ≤ 6.
  7. Dünya: `animalsN === 3600`; ortalama ms ≤ 6.
  8. `initMs ≤ 40`, konsol temiz, RM'de sona kadar hatasız.

---

## 11. Kabul (kullanıcının 7 isteği)

| İstek | Karşılayan bölüm |
|---|---|
| Dokunma ekstra mama vermez; mama sürekli ve bol | §5 ortak, §10.3 |
| Hayvan ×10: sokak 36→360, mahalle 160→1600, Boğaz 420→4200, dünya 360→3600 | §5 |
| v81 tarzı ayrık mahalle | §5.2 |
| Bulutlar doğru yönde, toz/sis hâlinde, kamera içlerinden geçerek uzaklaşır | §7 |
| İstanbul → dünya takılmasız | §7.3 + §9 |
| Pencereden yakınlaşarak dışarı çıkış | §4 |
| Güneşli hava | §3, §8 |

- Ekran görüntüleri `docs/tasarim/v83-ekran/` (masa + telefon):
  - oda güneşli;
  - pencere açılırken;
  - pencere içi;
  - aşağı bakış ortası;
  - sokak kalabalık;
  - mahalle;
  - Boğaz;
  - tül;
  - ana tabaka sisi;
  - bulut tarlası;
  - yüksek tabaka;
  - küre + hayvanlar;
  - kapanış.

---

## 12. Revizyon geçmişi (deneme → bulgu → düzeltme)

**Tur 1 · Tespit.**
- Deneme: v82 finali 1600×900'de oynatıldı; 31 ekran görüntüsü + aşama başına kare süreleri alındı.
- Bulgu: F1–F17.
- Düzeltme: ilk taslak yazıldı ("yeni `fn83Start` yaz").

**Tur 2 · Mimari + hayvan maliyeti.**
- Deneme 1: `fn81Start` incelendi.
  - Bulgu: v82 de yerinde düzenlemişti. Kapanış, atla, yenileme, RM, test API'si bu fonksiyonun içinde.
  - Düzeltme: **yerinde düzenleme** kararı.
- Deneme 2: oyun sayfasında çizim ölçümü.
  - 360 büyük sprite `save/scale` ile 1,2 ms, aynalı önbellekle 0,78 ms.
  - 1600 minik `drawImage` ile 3,0 ms.
  - 4200 nokta `fillRect` ile 5,6 ms, `ImageData` ile 0,85 ms.
  - Ek deneme: 1600 minik `Uint32` blit ile 1,3 ms.
  - Düzeltme: §5 ortak çizim kuralı eklendi.

**Tur 3 · Pencere yakınlaşması.**
- Deneme: CSS ile cam merkezine `translate+scale(9.6)`, FX saydam, kayıtlar satır içi stille `scale(0)`.
- Bulgu 1: kedi/paket gitti, pencere pikselleri keskin.
- Bulgu 2: **kayıtlar geri geldi**; satır içi stil oda yeniden çizilince kayboluyor.
- Düzeltme: `#stage.wz83` sınıfı + CSS kuralı.
- Bulgu 3: camın tam ortasında dikme var.
- Düzeltme: "pencere açılır" hareketi (dikme yukarı, kayıt sola toplanır).

**Tur 4 · Pencereden sokağa.**
- Deneme: `wxBld73(85,60)` ölçekli siluet + ince pencereler + güneş; kapla eşlemesi; altında `street81`; aşağı kaydırma.
- Bulgu 1: ilk kare oyundaki pencerenin büyütülmüşüyle birebir örtüşüyor.
- Bulgu 2: karşı sıranın çatı şeridi siluetin önüne doğal oturuyor.
- Bulgu 3: dev siluet küçük evlerin üstünde fazla baskın.
- Düzeltme: siluet için 0,6 paralaks, ölçek 1,12 → 1.

**Tur 5 · Mahalle.**
- Deneme: v81 `hill81` evleri, gerçek kıyı maskesiyle.
- Bulgu 1: 378 ayrık ev, 26 ms; görünüm kullanıcının sevdiği v81'e döndü.
- Bulgu 2: orta sokak bloğu Haliç'in üstüne taşıyor; düz kırmızı bant gibi.
- Düzeltme 1: merkez taraması (12 aday). `lat +0,006` ile blok %99,8 kara.
- Düzeltme 2: blok sokağın yumuşatmalı küçültülmüşü.

**Tur 6 · Başlangıç süresi.**
- Deneme: `fn81Start` ölçüldü.
- Bulgu: 210 ms (`street81` 21, `mahalle82` 27, `strait81` 57 ms, gerisi küre ve bulutlar).
- Düzeltme: §9 önceden hazırlık dilimleri; başlangıç ≤ 25 ms.

**Tur 7 · Bulut 1.**
- Deneme: yumuşak parçacık dokusu + düz sis + 3 katman (c 2,2 / 12 / 150).
- Bulgu 1: bulutlar "koyun" gibi küçük ve seyrek.
- Bulgu 2: sis düz beyaz örtü, her şeyi yıkıyor.
- Bulgu 3: ilk 2 sn'de bulut yok.
- Düzeltme: katman kalınlığı (bulut başına `z`), 170 bulut, iri boylar, alçak tül c = 1,4, düz örtü × 0,5.

**Tur 8 · Bulut 2.**
- Deneme: kalın katmanlar ve toz parçacıklı dokular.
- Bulgu 1: geçişte bulutlar dev ve saydam belirip merkeze küçülüyor; doğru yön, "toz" görünüm.
- Bulgu 2: **sis dokusu büyüyordu** (ters yön).
- Düzeltme: sis ölçeği 2 → 1 testere.
- Ölçüm: kare 1,45 ms (370 bulut).

**Tur 9 · Düz harita → küre.**
- Deneme: texel hesabı. Küre maskesi 512×256 (0,7°/texel).
- Bulgu 1: 52° açıklıkta texel 10,8 px; küreye orada geçmek kaba bloklar gösterir.
- Düzeltme 1: geçiş yüksek tabakaya (h = 110, 77°) alındı.
- Düzeltme 2: büyük küre `GB83` (r = 360) çift doğrusal maskeyle önceden hazırlanır; 1,65× büyütme sis altında.
- Düzeltme 3: düz harita renkleri küre paletine eşitlendi.

**Tur 10 · Akış ve süre.**
- Deneme: tane/hayvan hesabı.
  - Sokak: 90 tane/sn → yığın başına ~6,7 birim → ~13 hayvan/sn doyar → 300 hayvan ~25 sn.
  - Mahalle: 240 tane × ~7 hücre ≈ 1700 hücre/sn; 67 bin kara hücresinin %50'si ≈ 20 sn + dereler.
- Bulgu: dokunmadan toplam süre ≈ oda 20 sn + geçiş 4 + sokak 25 + mahalle 25 + Boğaz 30 + bulut 9 + dünya 30 + kapanış 11 ≈ 2,6 dk (v82: 3,9 dk).
- Düzeltme: eşikler §5'teki değerler; uygulamada ölçülüp gerekirse ±%20 ayarlanır.
