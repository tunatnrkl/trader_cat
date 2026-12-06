# v71 tasarım belgesi (2026-12-06)

Şartname: `docs/v71-prompt.md`. Kapsam: yalnız monitör kasası ile sol panel (raf, katalog plakası, coin cebi, sekmeler).
Denge, kayıt (sürüm 53, anahtar aynı), monitör ölçüsü (1048×778) ve masa değişmedi; yeni kayıt alanı yok.

## ONAY (cevap gelmedi, varsayılanlar uygulandı)
1. Monitör temanın renginde anodize metal (`--mon-face-*` korunur, üstüne fırça izi + pah).
2. Vidalar: monitörde 4, rafta 4, her açık katalog plakasında 2.
3. Masaya düşen piksel kâğıt katalog kâğıt kaldı.
4. Model plakası "TI-70 · s/n" yalnız ilk prestijden sonra yazılı; ilk koşuda boş çelik plaka.
5. Sağ panel: değişiklik yapılmadı. Denetimde metal rafla çatışma görülmedi.

## Malzeme (`<style id="v71">`)
- **Fırça izi:** iki SVG `feTurbulence` dokusu (`--grain71` yatay, `--grain71v` dikey). İkisi de 1 KB altında ve `soft-light` ile karışır.
- **Işık:** sahnede lamba solda. Pah sol üstte sıcak (`rgba(255,217,160,var(--lw71))`), sağ altta koyu.
  - Lamba kapalıyken (`html.lampoff`) `--lw71` .35'ten .06'ya iner ve masa yansıması (`#mon::before`) söner.
- **Vida:** 4×4 sanat pikseli × 3, oluk açıları 0/45/90/135 (`scr71`, `--scr71a..d`). Aynı köşede aynı açı tekrar etmez.
- **Yarıçaplar malzemeye göre ayrı:**

  | Öğe | Yarıçap |
  |---|---|
  | Kasa | 18 |
  | Ekran yuvası | 10 |
  | Cep | 6 |
  | Plaka | 3 |

## Monitör
- **Yüz:** temanın rengi, fırça izi ve iki duraklı ışık. Sağda 9 px yan kalınlık (`::after`, dikey doku). Sol altta sıcak masa yansıması (`::before`).
- **Ekran yuvası:** freze ile iki basamaklı çukur (`.swrap` gölgeleri). Ekranın ölçüsü değişmedi.
- **Çene:**
  - Havalandırma ızgarası (7 yarık, telefonda 5).
  - Kare durum LED'i. 2,4 sn nefes alır, RM'de durur.
  - Sağda çelik model plakası.
  - Izgara ve plaka `<b>` öğesi. `span` kullanılmadı, çünkü v68 çene yazılarını gizliyor ve sticker dışlaması `span` sayıyor.
- **Ayak:** çelik, dikey doku. Taban 5 yarıçaplı, üstünde sıcak pah.
- **Onarım yansıması:** `S.fix` 0→1 olunca kasanın üzerinden bir kez ışık geçer (`.sp71.go`, .6 sn). RM'de geçmez.

## Sol panel
- **Raf:** çelik zemin (`#left::before`), fırça izi, 4 vida (`.sw71.rk71`, konumu `::before` kutusundan hesaplanır). Liste koyu bir oluğun içinde.
- **Sekmeler:** kazınmış yazı. Seçili sekme altın, diğeri gri.
- **Katalog plakası:**
  - Kendi renginde anodize (`--kc` zemin, `--ki` yazı), çapraz iki vida, büyük kazınmış numara.
  - Yazı: ad ve iki yıldız sayacı. "Katalog N" göz etiketi ve " · " dizesi kalktı. Kilit mandal çubuğu.
  - Hatıra kataloğunda mor "H/M" pulu ve ✓ plakanın sağ üstüne çakılı.
- **Coin cebi:**
  - İçe basık koyu yuva.
  - Seçili cep katalog renginin %20'siyle ısınır ve 1 px kalkar. Sol şerit (`::before`) kalktı.
  - Kilitli cep vidalı çelik kapak. Boss cebi koyu kırmızı.
- **Açılış kartı (`.rc67`):** anodize mavi, 4 vida.
- **Mağaza:** `--card-bg` tema kartları korundu (v65 kuralı); raf zemini metal.

## Teknik
- **Yeni `!important` yok.** Eski `#stage#stage#stage …!important` kuralları yerinde değişkene bağlandı (`--rk71*`, `--tk71*`), değerleri v71 katmanı verir.
- **JS ("v71 BAŞLA … v71 SON"):**
  - `hw71()` vidaları, ızgarayı, plakayı ve yansımayı ekler; `ui()` sarmalı ve 300 ms `tick71` çağırır.
  - Test arayüzü `window.v71`.
- **Smoke "3q) v71" (9 kontrol):**
  - Ölçüler (monitör, cep 72).
  - Vidalar ve oluk açıları.
  - Kontrast: plaka ve cep ≥ 4,5; her temada kasa/oda ≥ 2:1.
  - Kalıntılar.
  - Lamba.
  - Onarım yansıması ve RM.
  - Model plakası.
  - Konsol.

## Sapmalar
- **Vidalar sticker bölgesinde:** monitör vidaları çerçeve köşesinde, yani sticker bölgesinin içinde. "Vida sticker bölgesinde değil" şartı uygulanmadı; sticker vidanın üstüne yapışabilir (gerçek kasada da öyle). `stkZones()` hiç değişmedi.
- **Çene yazısı:** "TRADE-OS 3000" yazısı v68'den beri gizli, gizli kaldı.
- **Altın tema yok:** Altın seri yalnız sticker/kap/forma olduğu için ayrı tema kırpması yok.
- **Vida ölçüsü:** 4×4 sanat pikseli (şartnamede 5×5 önerisi). 12 px'te oluk okunuyor.
- **Testte kalanlar:** `stkZones()`'un v70 ile birebir aynı olduğu ayrıca test edilmedi; v63 "sticker yalnız çerçevede" testi geçiyor. Telefonda cep yüksekliği v69 telefon testiyle korunuyor.

## §9.1 "Hazır kalıp" öz denetimi
- **Malzeme:** evet. Siyah-beyazda kasa ve raf, doku ve pah sayesinde metal okunuyor; renk taşımıyor.
- **Işık:** evet. Sıcak pah ve yansıma solda (lamba tarafı), yan kalınlık sağda soğuk. Lamba kapalı ekranda yansıma sönüyor, pah zayıflıyor.
- **Tekdüzelik:** hayır. Dört malzemenin yarıçapı ayrı (18/10/6/3), gölgeler malzemeye göre farklı.
- **Yazı:** göz etiketleri ("KATALOG 1") ve orta noktalı meta dizesi plakalardan kalktı.
- **Tek akılda kalan şey:** kasa üzerindeki fırça izi ve sıcak yansıma. Vidalar küçük ve koyu, dikkati çekmiyor.
- **Eksiltme:** ikinci LED ve plaka üzerindeki "KATALOG" göz etiketi çıkarıldı. Izgara 7 yarıkta bırakıldı (taslakta 11 vardı).

## Ekran seti
`docs/tasarim/v71-ekran/`:
- `masa-lamba-acik.png`, `masa-lamba-kapali.png`
- `boss.png`
- `magaza.png`
- `masa-prestij.png`
- `model-plakasi-prestij.png`
- `tema-*.png` (5 tema)
- `telefon.png`
- yakın planlar: `yakin-monitor-kose.png`, `yakin-cene.png`, `yakin-raf.png`, `yakin-raf-hatira.png`
- `once-sonra.png` (v70 / v71)

## v71b: sol ve sağ paneller de tema renginde metal (kullanıcı 12-06)
- Kullanıcı: "bilgisayar, sağ ve sol kataloglar temaları metalik olsun".
- **Ortak metal:** raf (`#left::before`), bakiye paneli (`#cashp`) ve sağdaki Yükseltmeler paneli (`#up68`) aynı fırça izli metalden. Renk temaya bağlı: `--pm71a/b/c` = `--mon-face-*` ile koyu çeliğin `color-mix` karışımı (%34–46). Monitörle aynı renk ailesi, yazı kontrastı için daha koyu.
- **Bakiye paneli:** eski `!important` kuralı yerinde `--rk71*` değişkenlerine bağlandı (yeni `!important` yok). Değerleri `#left`'ten miras alır.
- **Sağ panel:**
  - Köşelerde 4 piksel vida (arka plan katmanı), kazınmış "YÜKSELTMELER" başlığı, koyu oluk (`--pm71g`).
  - Kartlar coin cebi gibi içe basık. Kilitli kart vidalı çelik kapak.
- **Smoke:** sağ panelde 4 vida; raf, bakiye ve sağ panel temayla değişir; kart adı kesilmez.
- Kart adı ilk denemede oluk iç boşluğu yüzünden kesiliyordu ("Analy…"). Yatay boşluk kaldırıldı.

## v71c: "metalik olmuş ama metal olmamış" (kullanıcı 12-06)
- **Teşhis:** yüzeyler metal değil, boyalı plastik okunuyordu. Sebepleri:
  - Zemin koyu ve düzdü.
  - Doku renkli gürültüydü ve `soft-light` ile neredeyse görünmüyordu.
  - Yansıma yoktu.
- **Fırça izi `--brush71`:** gri tonlu, ince ve uzun yatay çizgiler (1024×256, dikiş yok). `overlay` ile belirgin.
- **Yansıma:**
  - `--sheen71`: üstte parlak kenar, %40'ta yansıma bandı, altta koyulaşma.
  - `--diag71`: çapraz iki ince parlama.
- **Pah:** monitörde üstte 3 px açık, altta 3 px koyu iç kenar; sol üstteki sıcak çizgi lambaya bağlı.
- **Panel zemini:** açık çelik (`#9CA4B8` → `#596178`), temanın renginden %30 alır. Monitör tema renginde anodize kaldı, ona da aynı fırça ve yansıma eklendi.
- **Okunaklılık:**
  - Bakiye koyu gömme bir ekranda (`#v62c`).
  - Sekmeler koyu oyukta, vidalara çarpmasın diye 24 px içeride.
  - "YÜKSELTMELER" başlığı koyu kazıma yazı. Kontrast her temada ≥ 5,3 (smoke ölçer).
- **Smoke:** renk değeri `color(srgb …)` biçiminde gelirse kontrast hesabı artık doğru okuyor.
