# v62 maketleri (ONAY 1) — notlar

Sanat yönetmeni, 2026-12-01. Dayanak: `docs/master-prompt.md` Bölüm 1, 2 (K1–K14), 4.3 (V1–V6), 5, 6.1–6.10, 7, EK C, G, H, P.
Bu klasör yalnız maket içindir: `index.html`'e dokunulmadı, commit/push yapılmadı.

## İlerleme
- [x] Ortak parçalar: belirteçler, bileşenler, sahne, sprite'lar, denetim aracı
- [x] 1 Ana ekran — ilk sürüm + 3 düzeltme turu
- [x] 2 İkram satırı (2a) + dökme (2b) — ilk sürüm + 3 düzeltme turu
- [x] 3 Koşu Özeti — ilk sürüm + 2 düzeltme turu
- [x] 4 Prestij ağacı (masaüstü tam ağaç, telefon dal sekmeleri) — ilk sürüm + 3 düzeltme turu
- [x] 5 Pati Dükkanı — ilk sürüm + 3 düzeltme turu
- [x] 6 Menü — ilk sürüm + 2 düzeltme turu
- [x] Önce/sonra görselleri (1 ve 6, masaüstü + telefon), WCAG kontrast denetimi, taşma ve yazı boyu denetimi, dokunma hedefi ölçümü, puan tablosu

## Kullanıcı için: ne değişti, neden
**Neden artık "bebek oyunu" gibi durmuyor?** Önceki iki denemenin ortak sorunu renk ya da yazı tipi değil, sahneydi: boş, ışıksız bir zeminde
minik hayvanlar, oyuncak kaplar ve havada asılı paneller. Bu maketlerde:
- **Gerçek bir oda var:** lambrili duvar, sağda gece şehrine bakan pencere (ay, yanan pencereler), solda raf ve çerçeveli grafik baskısı,
  önde bir masa (üst yüzey, ışık alan ön kenar, ön yüz). Paneller artık "hiçliğin" değil bu odanın üstünde duruyor.
- **Tek ışık mantığı:** soldaki yeşil camlı banker lambası masaya sıcak bir ışık havuzu düşürüyor, sağdaki pencere soğuk ışık veriyor, kenarlar vinyetle koyulaşıyor.
- **Kedi masanın üstünde**, monitörün sağında, pencerenin önünde oturuyor; Bobby solda kendi minderinde. İkisi de oyunun **kendi sprite kodundan**
  (birebir kopya) ve **tek piksel ölçeğinde** (masaüstü 4 px). Kupa (buharıyla), kalemlik, mama paketi, prestij kartı da aynı ölçekte piksel nesne.
- **Kalın kontur, oyuncak düğme, yuvarlak kalın font yok.** Inter yazı tipi, hizalı rakamlar, ince 1 px kenar, koyu ve renksiz gölgeler, hafif eğimli düğmeler.
- **Para kahraman:** bakiye 40 px kalın, "$" altın; altında "SONRAKİ HEDEF" ve ilerleme çubuğu. Grafik gerçek bir işlem ekranı gibi: alış, likidasyon,
  sarı ve mavi jackpot çizgileri, fiyat çipi, büyük yeşil SAT düğmesi "SAT · +$2.1M ▲".

**Neden soluk değil?** Renkler şartnamedeki doygun belirteçler: derin lacivert-kobalt zemin, altın eylem, nane kâr, mercan zarar, camgöbeği Katalog 2,
mor yalnız Pati için. Hiçbir yüzey grileştirilmedi ya da yarı saydam yapılmadı; ciddiyet ölçüden, hizadan ve ışıktan geliyor.

**Sıcaklık nerede?** Kedi ve Bobby her ekranda; ikram hikâyesi görünür: listede boss Meteor'un altında "Taze Su", masada şişeden kaba su dökülüyor,
kedi içiyor; Koşu Özeti'nde süt bıyıklı kedi. Ağaç ve dükkân ciddi bir düzende ama pati simgesi, kedi önizlemesi ve sıcak renklerle.

## Dosyalar
| Dosya | Ne |
|---|---|
| `v62-tokens.css` | Bölüm 7.2/7.4/7.5/7.9 belirteçleri birebir (`:root` + `.tel` telefon yazı ölçeği). Uygulamada `<style id="v62">` başına kopyalanabilir |
| `maket.css` | Ortak bileşenler (önek `v-`): panel, kart, düğmeler, ilerleme çubuğu, coin ikonu, yıldız pipi, monitör, segment, çip |
| `maket.js` | Oda sahnesi, monitör, masa nesneleri, karakterler, kasa kartı, katalog paneli + coin satırı, mağaza, grafik, bildirim bandı |
| `sprites-oyun.js` | Oyunun sprite kodu (Grid, render, catGrid2, dogGrid2, bowlGrid2, kıyafetler, stickerlar) — `index.html`'den birebir kopya |
| `sprites-yeni.js` | Yeni piksel sprite'lar: EK H ikramları (Taze Su, Süt, Ton Balığı, Altın Mama), 24×11 kap (5 içerik, 6 kap rengi), minder, banker lambası, kupa, kalemlik, mama paketi, prestij kartı, saksı |
| `prestij.js` | Prestij Merkezi çerçevesi (başlık, sekmeler, Pati bakiyesi) |
| `1-ana.html` | Maket 1: ana ekran, Koşu 2 / Katalog 2, Quasar'da 4x kârlı pozisyon |
| `2a-ikram-satiri.html`, `2b-ikram-dokme.html`, `2-ikram.js` | Maket 2: boss Meteor + "Taze Su $2.5M" satırı (birikim çubuğu, "$1.47M gerek"); dökme anı |
| `3-kosu-ozeti.html` | Maket 3: Koşu 2 Özeti (Süt), +160 Pati, toplam 228 |
| `4-agac.html` | Maket 4: Pati Ağacı (24 düğüm + 4 Tecrübe), masaüstü tam ağaç; telefonda dal sekmeleri |
| `5-dukkan.html` | Maket 5: Pati Dükkanı, Kedi kıyafeti (EK P: 3·6·9·12·18·27), 12 Pati |
| `6-menu.html` | Maket 6: canlı oda üstünde menü, "Kedin için al-sat", "Devam et" |
| `cek.js` | `node cek.js [sayfa]` → `png/<sayfa>-masa.png` (1600×900) ve `-tel.png` (844×390), DPR 2; konsol hatası, metin kırpılması, sahne dışına taşma ve telefonda 30 sahne px altı yazı denetimi |
| `kontrast.js` | `node kontrast.js` → WCAG çift tablosu (41 çift, hepsi geçti) |
| `png/` | 14 ekran görüntüsü + 4 önce/sonra görseli |

PNG listesi: `png/1-ana-{masa,tel}.png`, `png/2a-ikram-satiri-{masa,tel}.png`, `png/2b-ikram-dokme-{masa,tel}.png`, `png/3-kosu-ozeti-{masa,tel}.png`,
`png/4-agac-{masa,tel}.png`, `png/5-dukkan-{masa,tel}.png`, `png/6-menu-{masa,tel}.png`,
`png/once-sonra-1-ana-masa.png`, `png/once-sonra-1-ana-tel.png`, `png/once-sonra-6-menu-masa.png`, `png/once-sonra-6-menu-tel.png`.

## Ölçek (Bölüm 10.5) — son puanlar ve gerekçe
Puanlar dürüst öz değerlendirmedir (1–5); masaüstü ve telefon birlikte, zayıf olan belirleyici.

| Ekran | Canlılık | Olgunluk | Sıcaklık | Tutarlılık | Okunurluk | Ticari özen |
|---|---|---|---|---|---|---|
| 1 Ana ekran | 4 | 5 | 4 | 4 | 4 | 4 |
| 2 İkram satırı + dökme | 4 | 4 | 5 | 4 | 4 | 4 |
| 3 Koşu Özeti | 4 | 5 | 4 | 5 | 5 | 4 |
| 4 Prestij ağacı | 5 | 5 | 4 | 5 | 4 | 4 |
| 5 Pati Dükkanı | 5 | 4 | 5 | 5 | 4 | 4 |
| 6 Menü | 4 | 5 | 4 | 4 | 5 | 4 |

Gerekçeler (kısaca, neden 5 değil):
- **1 Ana:** Renk dünyası doygun ama sahnenin büyük kısmı lacivert, sıcak ışık küçük bir alanda (Canlılık/Sıcaklık 4). Telefonda kedi ve Bobby küçük
  kalıyor (piksel ölçeği şartnameye bağlı). Oda mimarisi vektör, nesneler piksel: bilinçli ayrım, ama "tek dil" 5 için uygulamada ince ayar ister.
  İlk sürümdeki sorunlar ve düzeltmeler: duvar süsleri sütun arasından taşıyordu (taşındı), not kâğıdı lambanın üstündeydi (çeneye alındı),
  lamba ışığı yoktu (koni + masa ışık havuzu eklendi), telefonda kasa kartı ve mağaza metni kırpılıyordu (yerleşim değişti, kısa alt metinler), telefon ölçeği hiç uygulanmıyordu (araç düzeltildi).
- **2 İkram:** Dökme anı en sıcak ekran (Sıcaklık 5). Eğik şişe piksel sanatında döndürme pürüzü veriyor (Tutarlılık 4); uygulamada dökme pozu için
  ayrı çizilmiş 2 kare önerilir. Düzeltmeler: ikram satırının alt kısmı kesikti (liste kaydırması), odak deliği BAŞLA'yı kesiyordu, şişe ters yöndeydi.
- **3 Koşu Özeti:** Sayılar ve ödüller çok net; telefonda tam ekran iki sütun (kedi + süt bıyığı solda). Ticari özen 4: sayaç animasyonu statik maketle gösterilemiyor.
- **4 Ağaç:** Scritchy yapısı (göbek, 3 dal, solda Tecrübe, sağda ayrıntı, "?" düğümler, Sıfırla) tam. Okunurluk 4: masaüstünde düğüm adları 12–14 px
  (dar sütun adımı); telefonda dal haritası soldan sağa (aşağıdaki sapma S5). Düzeltmeler: dal etiketi göbek çizgisiyle çakışıyordu, uzun adlar kırpılıyordu, telefonda düğümler üst üste biniyordu.
- **5 Dükkân:** Kartlar gerçek sprite + kıyafet; her devre dışı düğme nedenini yazıyor ("Pati yetmez · 12/27"). Olgunluk 4: kedi önizlemesi büyük ve sevimli,
  ciddiyet biraz azalıyor (bilinçli). Düzeltmeler: kart içinde boşluk (yükseklik), telefonda ad ve fiyat çakışıyordu (fiyat önizleme rozetine alındı), alt boşluğa Bobby kıyafetleri.
- **6 Menü:** Oda tam görünüyor; ekran parlak bekleme görüntüsünde. Canlılık/Sıcaklık 4: oda hâlâ ağırlıkla mavi, sıcak tek kaynak lamba.
  Düzeltme: ilk sürümde ekran kapkara ve örtü %40 idi, sahne cansızdı → parlak bekleme ekranı + örtü %30 + vinyet.

## Erişilebilirlik ve ölçüm sonuçları
- **Kontrast (WCAG AA):** 41 çift ölçüldü (`node kontrast.js`), hepsi geçti. En düşükler: `--tx-3`/`--sf-1` 4,9:1, `--on-info`/`--info-500` 5,8:1,
  `--on-boss`/`--boss-500` 5,7:1. `--tx-dis` (3,4:1) yalnız devre dışı ve her zaman açıklamayla (WCAG muaf). Beyaz yazı mercan üstünde hiç kullanılmadı.
- **Taşma:** `cek.js` 14 görüntüde sahne dışına taşan ya da kırpılan metin bulmadı (kaydırılan listelerde görünmeyen satırlar hariç); konsol temiz.
- **Telefon yazı boyu:** bütün telefon metinleri ≥ 30 sahne px (≈ 13 CSS px) — araçla denetlendi.
- **Dokunma hedefleri (telefon):** bütün düğmeler, sekmeler ve kaldıraç segmenti ≥ 104 sahne px (ölçüldü). Mağaza fiyat çipi 64 px görünür; kartın tamamı dokunma hedefidir.
- Kâr/zarar her yerde renk + işaret (▲, +/−). Emoji yok: bütün simgeler SVG ya da piksel.

## Belirteç ve şartname sapmaları (gerekçeli)
| # | Sapma | Gerekçe |
|---|---|---|
| S1 | Telefonda sanat pikseli = **3 cihaz pikseli** (≈ 3,46 sahne px), şartname "3 sahne px" | 3 sahne px × 0,433 × DPR2 = 2,6 cihaz px: tam sayı değil, pikseller eşitsiz görünür. Uygulamada sprite tuvali cihaz çözünürlüğünde tam sayı katla çizilmeli |
| S2 | Telefonda kasa kartı 180 yükseklik (EK C.2: 150), katalog paneli y=198 | 60 px bakiye + 30 px etiket + hedef + çubuk + yüzde ≥ 30 px kuralıyla 150'ye sığmıyor |
| S3 | Telefonda katalog sekmesi, ikincil düğme, kaldıraç segmenti 104 (EK C/7.6: 96/88) | R11 "dokunma hedefi ≥ 104 sahne px" ile çelişiyordu; R11 öncelikli |
| S4 | Kasa kartında yüzde satırı: masaüstünde "SONRAKİ HEDEF … %63" aynı satırda, telefonda çubuğun yanında | Dar sütunda hedef adı + yüzde aynı satıra sığmıyor |
| S5 | **Telefon ağacı:** seçili dal soldan sağa açılır (derinlik → x), şartname ASCII'si dikey | Dikey düzende 4 satır × (112 düğüm + 30 px ad) 644 px haritaya sığmıyor, bağlantı çizgileri adların içinden geçiyordu. Masaüstü dikey (Scritchy) kaldı |
| S6 | Masaüstü ağaçta düğüm adı tek satır 14 px (sığmazsa 12'ye iner), şartname 15 px/2 satır; göbek 92 px (96) | 688 px haritaya göbek + 4 satır + bağlantı koridorları sığsın diye |
| S7 | Dükkân kartları: masaüstü 3 sütun ≈ 324×236 (şartname 160×200), telefon **3 sütun** ≈ 322×312 (şartname 2 sütun 320×360) | Masaüstünde 160 px kartlar panelde kayboluyordu; telefonda önizleme paneliyle birlikte 3 sütun 320 px genişliğe sığıyor ve 6 eşyanın hepsi (ve "Pati yetmez" nedenleri) kaydırmadan görünüyor |
| S8 | Dökme açısı 120° (I.8: "30° eğilir") | Şişeden su akması için ağız aşağı bakmalı; 30° yalnız eğilme başlangıcı olabilir |
| S9 | Kedi/Bobby dış hattı `#0A0F2E` (oyunda kahve `#3a2214` / gri `#2a2a32`) | 7.7 kuralı; sprite kodu başka değişmedi |
| S10 | Yeni malzeme tonları: minder açığı `#9D90FF`, banker lambası yeşil cam `#3FD3A0/#1F9A72/#0E5E46`, pirinç `#FFD98A/#E8A93A/#A8701C`, kupa `#FFFFFF/#E8ECFF/#B9C3D6`, kalemlik `#6F8CF0/#4766C2/#2C4488` | Şartname bu nesnelerin yalnız ana rengini veriyor; render() ışık-gölge için üçlü ister. `sprites-yeni.js` başında |
| S11 | Lamba ışık havuzu masada α .18–.26 (genel duvar yıkaması `--lamp` .12) | .12 masada görünmüyordu; düz yarı saydam katman, parlama değil |
| S12 | Sayı biçimi: oyunun `cp()` biçimi (nokta ondalık: "$2.5M"), yüzde Türkçe önekli "%63"; kasa kartında 2 ondalık "$21.84M" | `cp()` testleri bozulmasın. Kasa kartı için yalnız `#cashv`'ye ayrı biçimleyici önerisi (para "ciddi" görünsün); kabul edilmezse "$21.8M" |
| S13 | Menü başlığı telefonda 84 sahne px (h1 telefon 52) | Menüde başlık tek kahraman; 52 sahne px telefonda 22 CSS px kalıyor |
| S14 | İkram ikonu zemini `color-mix()` ile | Maket kolaylığı; uygulamada önceden hesaplanmış hex kullanılmalı (eski WebKit) |

## Geliştirici için uygulama notları (EK C kimlikleriyle eşleme)
| Maket parçası | Oyun öğesi | Not |
|---|---|---|
| `room()` duvar + vinyet + lamba/pencere ışığı | `#stage` arka planı (yeni katman, `#mon`'un altında) | Tek `<div id="room">`; CSS geçişleri, görsel dosya yok. Yanan pencereler 8 sn'de bir rastgele (7.2) |
| `windowEl()` | `#wallR` (bugün küçük tuval) | Sağ duvarda 234×548 pencere; ana ekranda yalnız alt kısmı (şehir, ay) görünür, menüde tamamı |
| `shelf()` + çerçeveli baskı | yeni | Sol üst; ana ekranda sütun arkasında kalır, menüde görünür |
| Masa (üst/kenar ışığı/ön yüz), `deskProps()` | Masa önü bölgesi 276,800 (EK C.2) | Banker lambası x≈286, mama paketi `#foodw` lambanın sağında, kupa + kalemlik + prestij kartı monitörün sağ önünde, not kâğıdı çenede |
| `sprPlaque()` | Prestij Merkezi masa nesnesi (6.9-1) | Sayı yok; yalnız alınabilir dükkân eşyası varsa 10 px `--pati-500` nokta |
| `monitor()` | `#mon`, `#screen` | Çerçeve 18, çene 50 ("TRADE-OS" + güç ışığı), boyun 120, taban 360×16 |
| `monTop()` | `#hT` (sayaç), `#hN` (ad + durum), `#hP` (kâr %) | Üst şerit 72 (telefon 108) |
| `chart()` | `drawChart` | Izgara 5×6, alış (kesik 6/6), likidasyon (4/4), jackpot (8/6, alınmış yıldızın çizgisi yok), sağ uçta çipler, anlık fiyat çipi; fiyat çipiyle çakışan eksen etiketi gizlenir |
| `monBottom()`, `.v-seg` | `#lvr` + BAŞLA/SAT düğmesi | Kaldıraç segmenti aktif altın; SAT kârda nane, zararda mercan |
| `band()` | `banner`/`reward` bandı | Monitör içinde üst şeridin ALTINDA (H6) |
| `cashCard()` | `#cashp`, `#cashv` | Bakiye `display-xl` + `data-fit` (28'e kadar küçülür) |
| `catalogPanel()` | `#left`, `#tabs`, yeni `#chead`, `#list` | Pati düğmesi YOK (K5). Pasif sekmede altta katalog renginde 3 px şerit |
| `coinRow()` | `renderSide` satırları | Durumlar: seçili / açık / kilitli (+ilerleme) / boss / ikram (`html`) ; yıldız pipleri sağ üstte |
| İkram satırı (`2-ikram.js` `treatRow`) | `renderSide` eşya satırı → ikram | Renk dünyası 6.2; "$X gerek" düğmesi + altın birikim çubuğu; liste bu satıra kaydırılır (H5) |
| `shopPanel()`/`shopCard()` | `#right`, `#shop` | "Daha fazla" akordeonu yok; bölüm etiketleri; uygun değilse kesik kenarlı çip + 3 px altın birikim çubuğu |
| `bobby()`, `bobbyHud()` | Bobby alanı, `#dbowl`, `#pbar` | Minder + kap; enerji hap biçiminde |
| `cat()` | `#catc`, `#bowl` | Kedi masada, 4 px/sanat pikseli; kap 24×11 sanat pikseli, içerik 'su', 'sut', 'ton', 'mama' |
| `3-kosu-ozeti.html` | prestij sekansı adım 2 | Kart 560; satırlar 120 ms arayla, sayılar 0'dan (statik maket son kareyi gösterir) |
| `prestij.js` + `4-agac.html` | `#ptree`, `treeHTML` | Düğüm 76 (telefon 112), dirsek çizgiler 4 (telefon 6), hâller 7.11-8; seçili halka 3+3 |
| `5-dukkan.html` | `shopHTML`, `COS` | Önizleme kartı gerçek sprite + `catOutfit/dogOutfit`; fiyatlar EK P |
| `6-menu.html` | `menuInit` | Oda + parlak bekleme ekranı + %30 örtü; "Çıkış" kaldırıldı, yerine "Prestij Merkezi" (6.9-2) |
- Bütün yeni CSS tek `<style id="v62">` bloğunda olmalı; maket sınıfları `v-` önekli, mevcut sınıflarla çakışmaz.
- `fitText()` (sığmazsa küçült, alt sınır `data-fit`) uzun EN metinleri için de gerekli (ör. "Singularity", "Black Hole").

## Yapılamayanlar / açık noktalar
- EN sürümleri üretilmedi (görev 6 TR ekran istedi); EN'de uzun adlar `fitText` ile denetlenmeli.
- Hareket (sayaç, dökme, nefes) statik maketlerde gösterilemez; zaman çizelgeleri EK I'de.
- Gerçek cihazda (iOS Safari) font işleme ve DPR 3 denenmedi; maketler Chromium'da, Inter Google Fonts'tan (oyunda gömülü alt küme olacak).
