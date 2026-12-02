# v63 PROMPTU — Monitör, yüksek çözünürlüklü kedi ve köpek, formalar, çerçeve stickerları, Bobby kartı, el yapımı Prestij Merkezi, Pati ekonomisi

> Bu metin, `tunatnrkl/trader_cat` deposunda çalışacak bir yapay zekâ ajanına (ya da ajan ekibine) baştan sona verilecek görev tanımıdır.
> Tek başına okunur: önceki konuşmayı bilmeyen bir ajan bu dosyayla işi bitirebilmelidir.
> Tarih: 2026-12-01. Temel sürüm: dal `claude/wizardly-cerf-wfimtx`, son kayıt `deb8986` (v62: ikramlar, yıldızlar, 42 düğümlü ağaç, kayıt v51, v62 görsel sistem).

---

## ÖZET — 1 dakikada ne yapılacak

1. **Monitör** odanın duvarıyla aynı renkte, ayırt edilemiyor. Kasayı **açık-orta mavi** yap, duvara gölge düşür, masaya temas gölgesi ekle. Her oda renginde ayırt edilebilir olsun.
2. **Kedi** daha yüksek çözünürlükte, yine piksel sanatla yeniden çizilsin; **renkleri değişmesin**. **Kedi ve köpek aynı çözünürlükte** olsun (aynı ızgara yoğunluğu, ekranda aynı piksel boyu).
3. **Pati Dükkanı'na 4 çubuklu forma**: siyah-beyaz, sarı-lacivert, bordo-mavi, kırmızı-beyaz. Bir kez alınır, hem kediye hem Bobby'ye giydirilebilir.
4. **4 yuvarlak sticker** aynı renk çiftlerinde: daire, yarısı bir renk, yarısı öteki. **Stickerlar artık yalnız monitör çerçevesine yapıştırılır**, ekranın üstüne asla.
5. **Bobby kartında SEVİYE ve KALDIRAÇ fiyat düğmeleri kartın dışına taşıyor** (ölçüldü). Bunu ve bütün mağaza kartlarındaki aynı türden taşmaları düzelt; testle yakala.
6. **Prestij Merkezi baştan tasarlanacak**: şu hali "yapay zekâyla yapılmış" gibi görünüyor. **El yapımı**, sıcak, karakterli, piksel sanatla uyumlu bir tasarım. Koşu Özeti ve Pati Dükkanı da aynı dile geçsin.
7. **Pati çok az**: kullanıcı 3. kataloğu bitirince yaklaşık **50 Pati** aldı, oyunun sonuna gelmişken tek bir dal bile bitmiyor. Pati gelirini büyük ölçüde artır. 3. prestijde ağacın neredeyse tamamı alınabilsin. Dükkan fiyatlarını ve dengeyi buna göre yeniden ölç.
8. Ajanın kendi değerlendirmesinden çıkan ek düzeltmeler (Bölüm 4.8).

**Hemen kod yazma.** Önce oku ve ölç, sonra maket hazırla ve kullanıcı onayını al (ONAY A ve ONAY B), ancak ondan sonra uygula.

---

## 0. ROLÜN VE ÇALIŞMA BİÇİMİN

Bir oyun stüdyosunun küçük ekibi gibi çalış. Her rol kendi bakışıyla değerlendirir, son kararı Yönetici verir:

| Rol | Sorumluluk |
|---|---|
| **Yönetici** | Plan, onay noktaları, alt ajanlara görev, inceleme, `araclar/surum.sh` ile kayıt, kullanıcıya rapor |
| **Piksel sanatçısı** | Kedi ve köpek sprite'ları, formalar, kıyafetler, ağaç ikonları, el yapımı dokular (ip, kumaş, ahşap, kâğıt) |
| **Arayüz tasarımcısı** | Monitör, Bobby kartı, Prestij Merkezi, Koşu Özeti, Pati Dükkanı yerleşimi, telefon uyarlaması |
| **Oyun tasarımcısı + ekonomist** | Pati geliri, ağaç ilerleme hızı, dükkan fiyatları, simülasyon ve kalibrasyon |
| **Yazılımcı** | Uygulama, kayıt göçü (v52), I18N, sarmalayıcılar, testler |
| **Testçi (QA)** | Gerçek dokunma, cihaz matrisi, kabul testleri, "yapay zekâ gibi görünüyor mu" kör testi |

Çalışma kuralları:
- **Eleştirel ol.** Bu prompttaki bir öneri oyunu kötüleştiriyorsa kanıtıyla söyle ve daha iyisini öner. Kullanıcının açık isteklerini ise (Bölüm 2) değiştirme.
- **Kesilmeye dayanıklı çalış.** Kullanım sınırı yüzünden ajanlar daha önce yarıda kaldı. İlerlemeni sürekli `docs/tasarim/v63-ilerleme.md` dosyasına yaz (yapılanlar / sıradaki / açık sorular / yedek dosyalar), böylece başka bir ajan kaldığın yerden devam edebilir.
- **Paralel çalışma kuralı.** İki ajan `index.html`'i aynı anda değiştirmez. Maket ve simülasyon işleri paralel yürüyebilir; uygulama sıralıdır.
- **Kullanıcıya doğrudan yazma** (alt ajansan). Raporu Yöneticiye ver. Yarım iş saklanmaz.

---

## 1. DEĞİŞMEZ KURALLAR (proje gerçekleri, çiğnenemez)

`CLAUDE.md` ve `docs/master-prompt.md` Bölüm 1–2 geçerlidir. Özetle:

1. **Tek dosya:** bütün oyun `index.html` içinde (HTML/CSS/JS, bağımlılıksız). Dış görsel, dış font, CDN yok. Yeni görseller satır içi SVG ya da kodla çizilen canvas.
2. **Kayıt:** localStorage anahtarı `trading-idle-save`, sürüm alanı `v` (şu an **51**). Kaydı bozmak yasak. Yeni alan → eski kayıt varsayılan değerle açılır (`loadSave` göç bloğu). Bu iş kaydı **52**'ye çıkarır (Bölüm 5.3).
3. **Para BigInt:** 1 $ = 10000 birim (`D()`, `P()`, `cp()`). Para hesabında float yok. Gösterim biçimi değişebilir, hesap değişmez.
4. **Tek işlem formülü:** `calculateTradeResult(b,s,lev,stake,m)`. Oyuncu, Bobby ve robotlar hep bunu kullanır.
5. **Saf bölüm** (`/*PURE-START*/` … `const BONEC`): `PRICE`, `STK`, `PATI`, `JPT`, `JPV`, `TREE`, `econ`, `UTH/UFD`. Denge simülasyonu (`araclar/denge/sim.js`) bu bölümü doğrudan yükler. Eşik değişikliği = simülasyon:
   `node araclar/denge/sim.js index.html 5 --kalibre <koşu> 9 8` (koşu başına ayrı süreç, paralel olabilir), doğrulama `node araclar/denge/sim.js index.html 8 <etiket>`.
6. **Oturumda en fazla bir büyük denge değişikliği.** Bu işte o değişiklik **Pati ekonomisi + ona bağlı UTH/UFD kalibrasyonu**dur. Önce yedek, sonra ölçüm.
7. **Yeni metin** Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır. Not: bazı fonksiyonlarda yerel `const L` global `L()`'yi gölgeler; kontrol et.
8. **Kayıt (commit):** yalnız `araclar/surum.sh "mesaj" dosyalar…` ile ve yalnız geliştirme dalına (`claude/wizardly-cerf-wfimtx`). `index.html` değiştiyse smoke testi geçmeden kaydetmez. `main`'e dokunma. Kullanıcı açıkça istemedikçe PR açma. Commit mesajlarında model adı yazma.
9. **Görsel kurallar** (kullanıcı birçok kez söyledi):
   - **Soluk, pastel, gri-mat renk YASAK.** Kullanıcı bunu kızarak söyledi: "soluk yapınca daha az mı çocuksu oldu?"
   - Glow, neon ve emoji yok.
   - Karikatür kalın kontur ve oyuncak buton yok.
   - Ton "dengeli olgun": ne çocuksu ne aşırı ciddi.
   - Hayvanlar piksel sanattır.
   - Yeni CSS'te `!important` sayısı artmasın. Şu an **2082**; bitişte ≤ 2082 olmalı.
10. **Pati ana ekranda gösterilmez** (yalnız Prestij Merkezi, Koşu Özeti ve bir kerelik göç bandı).
11. **Kulüp adı, arma, logo, sponsor yok.** Formalar ve stickerlar yalnız renk çiftleriyle tanımlanır. Ad örneği: "Sarı-Lacivert Çubuklu Forma"; "Fenerbahçe forması" gibi adlar yasak.

---

## 2. KULLANICININ BU TURDAKİ İSTEKLERİ

### 2.1 Kullanıcının kendi sözleri (2026-12-01)

> "mesela bilgisayar monütörü arkaplan rengiyle çok benzer renkte olduğu için ayırt edilemiyor gölge ekleyebilirsin veya daha rengini açabilirsin monütörün açık mavi gibi. onu düzelt ve kedinin renklerini ellemeden kediyi temaya uygun bir şekilde yap yani daha yüksek çözünürlüklü kedi ama piksel art olsun yine. köpek ve kedi eşit çözünürlükte olsun. mağazaya tasarımı çubuklu olan siyah-beyaz, sarı-lacivert, bordo-mavi, kırmızı byeaz forma ekle bu formaları kedi ve köpeğe takabilelim. aynı şekilde bilgisayar stickerları ekle aynı renklerde ama daire ve yarısı diğer renk yarısı diğer renk ve bilgisayarın ekranına sticker yapıştırılmasın sadece çerçeveye yapıştırılsın. mesela bobby seviye level basma butonu dışta kalıyor onları falan düzelt. prestij ekranıının atasarımının yapay zekayla yapıldığı çok belli baştan aşağı yenilensin tasarımı ve hand made e benzesin. mesela 3. kataloğu bitirdim bana 50 pati verdi çok daha fazla olsun. nerdeyse oyunun sonuna yaklaşıyoruz ve daha bir ağaç bile bitmiyor çok daha fazla açabiliryor olmam lazım 3. katalog bitince."

### 2.2 Bu isteklerden çıkan kesin kurallar (kabul ölçütleri)

| Kod | Kural | Nasıl ölçülür |
|---|---|---|
| **U1** | Monitör kasası duvardan açıkça ayrılır (renk + gölge) | Kasa ile duvar arasında göreli parlaklık kontrastı **≥ 2,0:1**, 6 oda renginin hepsinde. Gri tonlamalı ekran görüntüsünde monitörün dış çizgisi seçilebilir |
| **U2** | Kedinin renkleri değişmez | Yeni kedi yalnız mevcut kedi paletindeki hex değerlerini kullanır (Bölüm 4.2.2). Bir betik sprite piksellerini palete karşı denetler |
| **U3** | Kedi daha yüksek çözünürlüklü, yine piksel sanat | Izgara 48×48 → **64×64**; ekranda bir sprite pikseli = tam sayı cihaz pikseli; yumuşatma yok (`image-rendering: pixelated`) |
| **U4** | Kedi ve köpek eşit çözünürlükte | İkisi de 64×64 ızgara ve **aynı** `--apx` (ekranda aynı piksel boyu), masaüstünde ve telefonda |
| **U5** | 4 çubuklu forma, kedi ve Bobby giyebilir | Forma bir kez alınır; kedide ve Bobby'de ayrı ayrı giyilir/çıkarılır; şapka/gözlük ile birlikte giyilebilir |
| **U6** | 4 yuvarlak, yarı yarıya iki renkli sticker | Aynı 4 renk çifti; daire dikey çizgiyle ikiye bölünür |
| **U7** | Sticker yalnız çerçevede | Ekran alanına (`#screen`) bırakılan sticker en yakın çerçeve noktasına döner. Kayıtta ekran içinde sticker kalmaz (göç dahil) |
| **U8** | Bobby kartı ve diğer kartlarda düğme dışarı taşmaz | Her mağaza kartında her düğme ve fiyat çipi kartın içinde: TR/EN, 4 görünüm boyutu, en uzun fiyat metniyle. Smoke testi bunu denetler |
| **U9** | Prestij Merkezi el yapımı görünür | Bölüm 4.6'daki "yapay zekâ izleri" listesinden hiçbiri kalmaz; kör test (Bölüm 6.4) "el yapımı" der |
| **U10** | 3. katalog sonunda çok daha fazla Pati | Tipik oyuncu 3. prestijde **≥ 300 Pati** alır (bugün ~50). 3. prestij ekranında birikim ağacın **≥ %95'ini** almaya yeter |
| **U11** | Oyun sonuna doğru ağaç neredeyse biter | 2. prestijde en az **bir dal tamamen** alınabilir; 3. prestijde tipik oyuncu ağacın ≥ %95'ini, iyi oyuncu %100'ünü alabilir |

---

## 3. BUGÜNKÜ DURUM — ÖLÇÜLMÜŞ TEŞHİS (v62, `deb8986`)

Kodu değiştirmeden önce bunları kendin yeniden ölç ve doğrula. Satır numaraları kayar; `grep -n` ile bul.

### 3.1 Monitör (U1)
- `#mon` arka planı `linear-gradient(#1B2463, #10174A)`.
- Oda belirteçleri (varsayılan): `--room-0:#070B24; --room-1:#0F1745; --room-2:#16205A; --floor:#0C1238; --desk-top:#1E2A6B; --desk-hl:#2B3A8C; --desk-front:#121A4E`.
- Sonuç: kasa ile duvar neredeyse aynı lacivert, kontrast ~1,1–1,3:1. Ekran görüntüsünde monitörün nerede bitip duvarın nerede başladığı seçilemiyor.
- Ölçüler:
  - Çerçeve kalınlığı (`#mon` ile iç `#screen` arası): masaüstü 1600×900'de üst/sol/sağ **18 px**, alt (çene `.chin`, "TRADE-OS 3000") **68 px**.
  - Telefon 844×390: sahne ölçeği **0,425**; çerçeve 8 css px (= 18 sahne px), çene 29 css px.
- Diğer oda renkleri de `html[data-bg="rbordo|rorman|rkomur|rokyanus|rgunbatimi"]` ile tanımlı (satır ~1858–1862). Monitör bunların hepsinde ayırt edilebilir olmalı.

### 3.2 Kedi ve köpek sprite'ları (U2–U4)
- **Kedi:**
  - `catGrid2(o)` içinde `new Grid(48,48)`. Çoğunlukla `g.ell` elipsleriyle çizilmiş, bu yüzden biçim "yuvarlak blob" gibi ve detay az.
  - Çizim: `catCanvas2(o,sc)` → `render(grid, 4, {ol:V62.OL})`. Masaüstünde `#catc` 192×192 canvas = 192 css px, yani 1 sprite pikseli = 4 css px.
- **Köpek (Bobby):**
  - `dogGrid2(o)` içinde `new Grid(40,42)`. İki tanım var (~2897 ve ~2946); ikincisi geçerli. Çizim `dogCanvas2` (scale 4).
  - Benekli beyaz köpek, kırmızı tasma.
- Kontur rengi `V62.OL = '#0A0F2E'`. Telefon için `--apx` (tam sayı cihaz pikseli) kullanılıyor.
- v62 notu: telefonda hayvanlar ~4,6, masa nesneleri 3,46 sahne px. Bu tek ölçek kuralından bilinçli bir sapma.
- **Kedinin bugünkü paleti** (U2: bunlar korunur, yeni renk eklenmez):

  | Bölge | Açık | Orta | Koyu |
  |---|---|---|---|
  | Kürk `MAT.h` | `#B8825A` | `#8B5A3C` | `#5A3724` |
  | Krem `MAT.C` (göğüs, ağız, pati) | `#F3DFBA` | `#E8CFA5` | `#CDB084` |

  Diğer renkler:
  - Göz: `#8ECBF2` (açık), `#4AA3E0` (iris)
  - Göz bebeği ve çizgiler: `#1A1420`
  - Göz parıltısı: `#FFFFFF`
  - Burun ve iç kulak: `#D98F8F`
  - Dil ve yanak: `#FF8A8D`
  - Bıyık: `#EFE3C8`
  - Eski kontur: `#3A2214`, v62 konturu: `#0A0F2E`

  `catGrid2` içindeki bütün `g.px/g.ell/g.tri` renklerini tarayıp bu listeyi doğrula. Eksik varsa ekle, ama yeni ton uydurma.
- **Kedinin pozları** (`catGrid2` parametreleri, tam listeyi koddan çıkar):
  - `by` (nefes/zıplama), `eat` (0/1/2), `tail` (0–3), `ear` (kulak oynatma)
  - içme, mutlu, ikram tepkileri (`itemOf` ile su/süt/ton/mama tepkisi), göz kırpma
  - kıyafet bağlantı noktaları (`catOutfit` içindeki `hx, hy`)
- **Köpeğin pozları:** `jump`, `by`, `tail`, `head` ('eat'/'down'), kıyafet bağlantıları (`dogOutfit` içindeki `hx, hy, cx`).

### 3.3 Pati Dükkanı (U5, U6)
- Kategoriler (`COSC`): Kedi kıyafeti, Bobby kıyafeti, Mama kabı, Bilgisayar stickerı, Oda rengi, Tema rengi.
- Kıyafet yuvası hayvan başına **tek** (`S.cos.eq.cat`, `S.cos.eq.dog`): şapka ile fular aynı anda giyilemiyor.
- Etkin fiyatlar (çalışma anında `COS` okunarak ölçüldü; toplam **352** Pati):
  - Dükkanı açma `SHOPP`: **6**
  - Kedi: Kırmızı Fular 3, Mavi Papyon 6, Yün Bere 9, Yuvarlak Gözlük 12, Kaptan Şapkası 18, Kraliyet Tacı 27
  - Bobby: Yeşil Fular 3, Güneş Gözlüğü 6, Parti Şapkası 9, Kovboy Şapkası 12, Altın Madalya 18, Süper Pelerin 24
  - Kap: Gece Mavisi 3, Nane 5, Mercan 7, Mermer 12, Altın Kap 21
  - Oda: Bordo Akşam 6, Orman 7, Kömür 9, Okyanus 10, Gün Batımı 15
  - Tema: Nane 6, Mercan 8, Lavanta 9, Buz Mavisi 10, Gül Kurusu 12
  - Sticker: 8 adet (Pati, Kalp, Yıldız, Roket, Ay, Kedi, Yeşil Mum, Elmas), toplam ~59
- **Sticker yerleşimi** (`stkLayer`, `renderStk`, `stkDown`, `pointermove`):
  - Kayıt: `S.cos.stk = [{id,x,y,r}]`; `x, y` `#mon`'a göre 0..1.
  - Sürükleme `clamp(.02,.98)`: sticker **ekranın her yerine**, grafiğin ve düğmelerin üstüne bırakılabiliyor (ekran görüntüsünde kaldıraç düğmesinin üstünde sticker var).
  - Boyut masaüstünde 62 px, telefonda 96 sahne px. Bugünkü 18 px'lik çerçeveye sığmaz.

### 3.4 Bobby kartı ve kart taşmaları (U8)
Ölçüm (Bobby sahiplenilmiş, ilk seviye, EN):

| Görünüm | Kart sağ kenarı | SEVİYE düğmesi sağ kenarı | KALDIRAÇ düğmesi sağ kenarı |
|---|---|---|---|
| Masaüstü 1600×900 | 1580 | **1600** (20 px dışarıda) | **1586** (6 px dışarıda) |
| Telefon 844×390 | 826 | **880** (54 px dışarıda) | **892** (66 px dışarıda) |

- Satır yapısı: `<div class="br"><small>SEVİYE n/10</small>${seg()}${go('rlup',…)}</div>`; uzun fiyat (`$2,400`) ve İngilizce "LEVEL/LEVERAGE" metniyle düğme sağa itiliyor.
- Bugünkü smoke testi bunu **yakalamıyor**: metin taşmasına bakıyor, kart dışına çıkan düğmeye bakmıyor.

### 3.5 Prestij Merkezi neden "yapay zekâ yapımı" görünüyor (U9)
Ekran görüntüleri: `docs/tasarim/canli/v62/sonra/15-agac-prestij.png`, `tel-15…`, `tel-17…`, `18-dukkan.png`, `14-kosu-ozeti.png`. Görülen kalıplar:
1. Her şey **aynı köşe yarıçaplı, aynı ince renkli kenarlı yuvarlak dikdörtgen**: düğümler, paneller, sekmeler, dükkan kartları.
2. Düğüm ikonları **genel çizgi ikon seti** gibi: ince tek renk kontur, alet çantası, kalem, dalga. Oyunun piksel dünyasıyla bağı yok.
3. Gizli düğümler **düzenli ızgarada tekdüze "?" kutuları**; ekranın yarısı aynı "Gizli" kutusu.
4. Kesik çizgili bağlantılar, simetrik dallanma, düz renk çizgiler; malzeme ve doku yok.
5. Ortada mor halkalı yuvarlak "PRESTİJ 1" rozeti; segment kontrol sekmeleri ("Pati Ağacı | Pati Dükkanı"); altta sarı gradyan "YENİ KOŞU" düğmesi. Hepsi hazır kalıp hissi veriyor.
6. Harf aralıklı büyük harf mikro etiketler her blokta: "PRESTİJ 1 · KATALOG 1 TAMAMLANDI", "ŞİMDİ / SONRAKİ", "TECRÜBE".
7. Tecrübe sütununda 6 özdeş kilit ikonu: hata gibi görünüyor.
8. Dükkan: tekdüze ızgara kartlarında aynı kedi sprite'ı, ürün küçük ve fark edilmiyor. "Kullan" / "Kullanılıyor" düğmeleri form gibi.
9. Koşu Özeti: düz tablo, "+0" satırları (Jackpot Gücü +0) gösteriliyor.

### 3.6 Pati ekonomisi (U10, U11)
- **Formül** `pzCalc(r)` (prestijde):
  `tot = pj + ps + jp + gm + base + ach.length × a1`
  - `base = PATI[min(2,r)]`, `PATI = [10, 20, 40]` (ikram ödülü, garantili kısım)
  - `pj` / `ps`: bu koşuda sarı / mavi yıldız alınan her coin için `jpVal(ci,0|1)`; `JPV = [2,4,8,16]` (katalog 1..4), mavi 2×, boss ek `E.bb`
  - `jp` = Jackpot Gücü düğümü × yıldız sayısı; `gm` = Gurme Mama / Mama Ustası
  - `a1 = 2 × JPV[r]` (başarım başına: 4 / 8 / 16 / 32); başarımlar: Temiz koşu, Boss avcısı, Tam koleksiyon
- **Ağaç:** 42 düğüm, toplam **730 Pati**. Dal toplamları: Tüccar **208**, Otomasyon **246**, Kasa **276**.
- **Simülasyon ile gerçek oyun çelişiyor:**
  - `docs/prestij-ekonomi-v2.md` (v62) tipik oyuncu için koşu 3'te **313 Pati** diyor; birikim 4. koşu başında 467 (ağacın %64'ü).
  - **Gerçek oyuncu (kullanıcı) koşu 3'te ~50 Pati aldı.**
  - Neden (doğrula): Pati'nin büyük kısmı yıldız eşiklerine bağlı (tek işlemde +%50 / +%150 vb.). Simülasyonun "tipik" oyuncusu bu eşikleri gerçek insandan çok daha sık tutturuyor (`sonuc-v62_r*.json`'da sarı/mavi oranı 12,6/15). Gerçek oyuncu yıldızı az alınca geriye yalnız `base=40` ve 1 başarım kalıyor. Bu da ~50 eder.
- Sonuç: Pati geliri **taban ödüle** dayanmalı, yıldızlar bonus olmalı. Simülasyonun yıldız modeli gerçek oyuna göre düzeltilmeli.

### 3.7 Kendi değerlendirmemden ek bulgular (Bölüm 4.8'de çözülecek)
- **E1:** Grafik başlamadan önce (düz fiyat) y ekseni etiketleri beşi de "2.5M": hassasiyet yetmiyor.
- **E2:** Koşu Özeti'nde değeri 0 olan satırlar gösteriliyor ("Jackpot Gücü +0").
- **E3:** İkram aynı anda açılıp alınabilir olunca "İkram hazır" mesajı iki kutuda (tost + spot balonu) aynı anda çıkıyor.
- **E4:** Masaüstünde sağ mağaza panelinin altında yarım kesik kart var, kaydırılabildiğini gösteren bir işaret yok.
- **E5:** Tecrübe sütunu 6 özdeş kilit gösteriyor (bkz. 3.5-7).
- **E6:** Telefonda OTO-TUR hapı v62'de çok küçüktü; Yönetici 24 sahne px'e büyüttü. Yeni tasarımda yeniden doğrula.
- **E7:** Smoke testi eksik: düğme-kart taşması, sticker-ekran, monitör kontrastı, sprite ölçek eşitliği denetlenmiyor.

---

## 4. ŞARTNAME — NE YAPILACAK (renk kodlarıyla)

Renk belirteçleri master prompt 7.2'den gelir; yeni renkler bu bölümde verilir. `color-mix()` kullanma, hex'i önceden hesapla.

### 4.1 Monitör (U1)

**Hedef:** Monitör odadaki en net nesnelerden biri olsun. Kasa açık-orta, doygun bir mavi; ekran koyu kalsın ki grafik okunsun. Duvara yumuşak gölge, masaya temas gölgesi düşsün.

**Varyant A, "açık mavi kasa" (önerilen):**

| Parça | Değer |
|---|---|
| Kasa ön yüzü | `linear-gradient(180deg, #4A70E0 0%, #3A5CCB 55%, #2F4DB4 100%)` |
| Üst kenar ışık çizgisi | `inset 0 2px 0 #8FB0FF` |
| Alt kenar | `inset 0 -3px 0 #23399A` |
| Ekranı çevreleyen iç oyuk (3 px) | `#142063`; içe gölge `inset 0 2px 4px rgba(4,8,30,.6)` |
| Ekran (`#screen`) | **değişmez** (bugünkü koyu lacivert) |
| Çene `.chin` | `linear-gradient(#3A5CCB, #2C48AA)` |
| "TRADE-OS 3000" yazısı | `#E3EBFF`, 700, 12 px, harf aralığı .18em |
| LED | `#1FCB8F` (kapalıyken `#0E5E46`) |
| Ayak boynu | `#2A43A6` |
| Taban | `#22378F`, üst kenar `#4C6FE0` 2 px |
| Duvara düşen gölge | `0 26px 50px rgba(3,6,22,.55), 0 8px 16px rgba(3,6,22,.35)` (glow değil: koyu, aşağı yönlü) |
| Masaya temas gölgesi | taban altında elips, `rgba(0,0,0,.45)`, blur 6 px, genişlik = taban × 1,1 |
| Sağ yan kalınlık (derinlik) | 6 px şerit `#1F3590`; masaüstünde monitör düz bir kart gibi değil, kutu gibi görünür |

**Varyant B, "buz mavisi kenar + lacivert gövde"** (karşılaştırma için):

| Parça | Değer |
|---|---|
| Kasa ön yüzü | `#24328A` |
| Dış kenar | 3 px `#7CC8FF`, iç ince çizgi 1 px `#3E8FE0` |
| Gölgeler | A ile aynı |

**Kurallar:**
- Kasa–duvar kontrastı (WCAG göreli parlaklık formülü) varsayılan oda ve 5 oda rengi için ≥ 2,0:1. Hesabı bir betikle yap, tabloyu raporla. Bir oda rengi tutmazsa o oda için kasa tonunu ayrı belirteçle ayarla (`html[data-bg=…] { --mon-face-0/1/2 }`).
- **Tema rengi** (Pati Dükkanı) monitörü bozmasın: tema yalnız vurgu renklerini değiştirir, kasa rengini değil.
- Belirteç adları: `--mon-face-0` (üst), `--mon-face-1` (orta), `--mon-face-2` (alt), `--mon-lip`, `--mon-edge-hi`, `--mon-edge-lo`, `--mon-chin-0`, `--mon-chin-1`, `--mon-neck`, `--mon-base`, `--mon-shadow`.
- **Çerçeve stickerlar için genişler** (bkz. 4.4): masaüstünde üst/sol/sağ çerçeve **18 → 30 css px**, çene **68 → 76 css px**. Ekran alanı biraz küçülür. Grafik, kontroller, `#lvr`, BAŞLA, ZAMAN ve yüzde göstergeleri yeniden ölçülür ve taşmaz. Telefonda oranlar korunur (sahne px).

### 4.2 Kedi ve köpeğin yeniden çizimi (U2, U3, U4)

#### 4.2.1 Ölçek ve çözünürlük

| | Bugün | Hedef |
|---|---|---|
| Kedi ızgarası | 48×48 | **64×64** |
| Köpek ızgarası | 40×42 | **64×64** (görünür köpek yaklaşık kedi kadar ya da %90'ı) |
| Masaüstü ekran boyu | 1 sprite px = 4 css px | **1 sprite px = 3 css px**, iki hayvanda aynı; kapladıkları alan bugünküyle aynı kalır (192 css px) |
| Telefon | ayrı ölçekler | `--apx` **ortak tam sayı cihaz pikseli**, iki hayvanda aynı |

- Masa nesneleri (lamba, kupa, kalemlik, mama kabı) için ayrı ölçek bırakılabilir. Ama **kedi ve köpek aynı** olacak ve bu bir testle doğrulanacak: iki canvas'ın css boyutu / ızgara boyutu eşit.
- `image-rendering: pixelated` korunur; ara değerleme (smoothing) yok.

#### 4.2.2 Renk kuralı (U2)
- Kedi yalnız Bölüm 3.2'deki palet hex'lerini kullanır: 3 tonlu kürk, 3 tonlu krem, göz, burun, dil, bıyık, kontur.
- Yeni ton ekleme. Daha yumuşak geçiş gerekiyorsa mevcut iki ton arasında piksel dokusu (dithering) kullan; yeni renk uydurma.
- Konturda iki seçenek var; ikisini de maketle, ONAY A'da kullanıcı seçsin:
  - `V62.OL #0A0F2E` tek renk kontur (bugünkü)
  - "seçici kontur" (sel-out): kontur, komşu bölgenin en koyu tonu (`#5A3724` kürkte, `#CDB084` kremde), sahneye bakan alt ve gölge kenarında `#0A0F2E`
- Bobby'nin renkleri de korunur: beyaz-benekli gövde, kırmızı tasma, mevcut hex'ler. Köpek yalnız çözünürlükte kediye eşitlenir.

#### 4.2.3 Çizim kalitesi ("temaya uygun")
- Işık yönü odadaki lamba gibi **sol üstten**, sıcak. Kürkte 3 ton + 1 parıltı pikseli. Yastık gölgelendirme (her şeyi kenardan koyulaştırma) yok.
- Kedi: bugünkü duruş korunur (masada oturan, kuyruk yanda). Ayrıntılar:
  - kulak içi
  - kafada çizgili tabby deseni (kürk koyu tonuyla 3–4 çizgi)
  - göğüste krem önlük
  - pati parmakları (her ön patide 2 çizgi)
  - bıyık her yanda 3 tel
  - göz: iris + bebek + parıltı
- Köpek: aynı ayrıntı yoğunluğu: benekler kenarı yumuşatılmış, tasmada toka, kulak kıvrımı, burun parıltısı.
- **Bütün pozlar yeniden çizilir** (Bölüm 3.2 listesi); animasyon kare sayıları ve zamanlamaları değişmez:
  - `CH.cat.key` önbelleği çalışmaya devam eder
  - dökme sahnesi ve ikram tepkileri (`pourSeq`, `itemOf`) çalışmaya devam eder
- **Bütün kıyafetler yeni ızgaraya taşınır:**
  - kedi kıyafetleri (6): `catOutfit`
  - Bobby kıyafetleri (6): `dogOutfit`
  - mama kabı derileri
  - formalar (4.3)
  - Bağlantı noktaları (`hx, hy`) her pozda doğru yerde olmalı: yemek yerken şapka başla birlikte iner.
- **Dükkan önizlemeleri** aynı fonksiyonları kullanır (`CATG0`, `DOGG0`); yeni çizimle otomatik güncellenir.
- **Teslim:** `tasarim/v63-maket/sprite-sayfasi.png`, her hayvanın her pozu ve her kıyafeti tek sayfada, 1× ve 4× büyütmeli. Önce/sonra yan yana.

### 4.3 Formalar (U5)

**Veri modeli:**
- Yeni kategori `COSC`'ye: `['kit','Forma']` (EN "Kits"). Kedi kıyafeti ve Bobby kıyafeti kategorilerinden ayrı.
- Bir forma **bir kez satın alınır** (`S.cos.own[id]=1`); kedide ve Bobby'de ayrı ayrı giyilir.
- Yeni yuvalar: `S.cos.eq.catKit` ve `S.cos.eq.dogKit` (varsayılan `''`). Mevcut `eq.cat` ve `eq.dog` **baş/aksesuar** yuvası olarak kalır.
- Katman sırası: gövde → **forma** → tasma/fular/papyon/madalya → pelerin → baş (şapka, gözlük, taç).
  - Fular ve papyon formanın yakasının üstünde durur.
  - Pelerin formanın üstünden arkaya düşer.
- Dükkan kartında iki düğme:
  - "Kediye giydir" / "Kediden çıkar"
  - "Bobby'ye giydir" / "Bobby'den çıkar"
  - Kartta hangi hayvanın giydiğini gösteren küçük pati/kemik işareti.

**Tasarım:**
- Gövdeyi saran kısa kollu forma, **dikey çubuklar**.
- 64 ızgarada çubuk genişliği **2 sprite px**, aralık 2 px; kedinin göğsünde 5–6 çubuk görünür.
- V yaka ve kol ağzı **şerit rengi** ile, 1 px.
- Kıvrım gölgesi: her rengin koyu tonuyla, gövdenin sağ alt yarısında ve kol altında.
- Krem göğüs bölgesi formanın altında kalır; yaka V'sinden 2–3 px krem görünebilir.
- Kuyruk ve bacaklar formanın dışında.
- Numara, arma, logo, yazı **yok**.

| id | Ad (TR / EN) | Renk 1 (açık / koyu) | Renk 2 (açık / koyu) | Şerit (yaka, kol) |
|---|---|---|---|---|
| `fsb` | Siyah-Beyaz Çubuklu Forma / Black & White Striped Kit | `#17171F` / `#0B0B10` | `#F2F2F5` / `#C9CBD6` | `#17171F` |
| `fsl` | Sarı-Lacivert Çubuklu Forma / Yellow & Navy Striped Kit | `#FFC72C` / `#D99A12` | `#1B2A6B` / `#121C4A` | `#1B2A6B` |
| `fbm` | Bordo-Mavi Çubuklu Forma / Claret & Blue Striped Kit | `#7B1E3A` / `#561228` | `#4FA3E6` / `#2F7EC2` | `#7B1E3A` |
| `fkb` | Kırmızı-Beyaz Çubuklu Forma / Red & White Striped Kit | `#D7263D` / `#A3182B` | `#F2F2F5` / `#C9CBD6` | `#D7263D` |

- Siyah gövde, `#0A0F2E` lacivert odada kaybolmasın: siyah çubuğun dış kenarına 1 px `#2A2A36` iç parıltı koy (kontrast için; glow değil).
- Kartta önizleme: kedi ve Bobby **yan yana**, formayı giymiş, kartın üst yarısını dolduracak boyutta. Bugün ürün küçük kalıyor; bu düzelir.

### 4.4 Yuvarlak stickerlar ve çerçeve kuralı (U6, U7)

**4 yeni sticker** (kategori: Bilgisayar stickerı):

| id | Ad (TR / EN) | Sol yarı | Sağ yarı |
|---|---|---|---|
| `rsb` | Siyah-Beyaz Rozet / Black & White Badge | `#17171F` | `#F2F2F5` |
| `rsl` | Sarı-Lacivert Rozet / Yellow & Navy Badge | `#FFC72C` | `#1B2A6B` |
| `rbm` | Bordo-Mavi Rozet / Claret & Blue Badge | `#7B1E3A` | `#4FA3E6` |
| `rkb` | Kırmızı-Beyaz Rozet / Red & White Badge | `#D7263D` | `#F2F2F5` |

SVG tarifi (`viewBox="0 0 40 40"`):
1. Kesim kenarı (die-cut): `circle r=19` dolgu `#F2F2F5`. Beyaz yarılı rozetlerde kesim kenarı `#DDE2EE`, aksi halde beyaz yarı ile kaynaşır.
2. Dış ince çizgi: `circle r=19.5`, kontur `#0A0F2E` 1 px.
3. İçerik dairesi `r=16`: sol yarı (`path` yarım daire, x ≤ 20) renk 1, sağ yarı renk 2. Bölme çizgisi **dikey**, keskin.
4. Üst parlaklık yayı: `r=13` üst çeyrek, `rgba(255,255,255,.18)`, 2 px; hafif plastik hissi verir.
5. Gölge: `filter: drop-shadow(0 1px 0 rgba(0,0,0,.45))`. Yumuşak geniş gölge yok.
6. Yapıştırıldığında rastgele dönüş ±8°, kayıtta `r` alanında.

**Çerçeve kuralı (bütün stickerlar için, eskiler dahil):**
- Geçerli alan = `#mon` dikdörtgeni **eksi** `#screen` dikdörtgeni (çerçevenin 4 bandı + çene).
- Sticker hiçbir pikseliyle `#screen`'in üstüne çıkamaz.
- Boyutlar:
  - üst/sol/sağ bantta çap = bant kalınlığı − 4 px (30 px bantta 26 css px)
  - çenede en fazla 48 css px
  - sürüklerken sticker girdiği banda göre boyut değiştirir (120 ms geçiş)
  - telefonda sahne px ile aynı oranlar
- Sürükleme davranışı:
  - Ekranın üstüne gelince sticker'ın etrafında **kırmızı kesik çizgi** (`#FF5A6A`) görünür ve "Yalnız çerçeveye yapıştırılır" ipucu çıkar.
  - Bırakılırsa en yakın geçerli noktaya 180 ms'de kayar (`ease-out`).
  - Geçerli yerde çerçeve bandı hafifçe vurgulanır: `outline 1px dashed #FFB627`.
- Çakışma: iki sticker en fazla %40 üst üste binebilir; daha fazlaysa en yakın boş yere it.
- Kapasite: çerçevede en fazla **16 sticker**. Dolu olunca dükkanda "Çerçeve dolu" ipucu.
- Kayıt alanı aynı (`S.cos.stk=[{id,x,y,r}]`, x/y `#mon`'a göre), yeni `z` alanı: `'t'|'l'|'r'|'c'` (üst/sol/sağ/çene). Göç için Bölüm 5.3.
- Sticker düzenleme kipindeki "Stickerları bilgisayarın üstünde istediğin yere sürükle" metni değişir: **"Stickerları monitörün çerçevesine sürükle"** (EN: "Drag stickers onto the monitor frame").

### 4.5 Bobby kartı ve bütün kart taşmaları (U8)

**Bobby kartı satır yerleşimi** (`.br` satırları: SEVİYE, KALDIRAÇ, ENERJİ):
- `display:grid; grid-template-columns: minmax(0,auto) 1fr max-content; column-gap: 8px; align-items:center;`
  - etiket (`small`): `white-space:nowrap`; sığmazsa kısaltma yok, satır kırılır (aşağıda)
  - pip'ler (`seg`): esnek, en az 3 pip görünür; gerekirse pip boyutu 6 → 4 px
  - fiyat çipi (`.go`): `max-content`, en az 56 css px, kartın iç kenarını asla geçmez
- **Dar kart kuralı** (kart iç genişliği < 220 css px veya telefonda):
  - Satır iki kata ayrılır: üstte etiket ve pip'ler, altta **sağa yaslı** fiyat çipi.
  - Telefonda fiyat çipi yüksekliği ≥ 64 sahne px; bütün satır dokunma hedefidir.
- **Fiyat metni kısa biçim:** ≤ 6 karakter (`$2.4K`, `$9.7B`, `$1.2Sx`). Para hesabı BigInt kalır, yalnız gösterim değişir.
- **ENERJİ satırı:** kemik düğmesi kare, kartın içinde; enerji pip'leri sığmazsa çubuk (bar) gösterimine geçer.
- **Bütün mağaza kartları ve Otomasyon Merkezi aynı denetimden geçer:**
  - Volatilite, Kaldıraç, Bobby, Kemik, Oto-Tur, Oto-Tur Süre, robot kartları, Zaman Kapsülü, Bilgisayar Sv.2
  - Kilitli, alınabilir, alınamaz, maksimum ve "AÇIK/KAPALI" anahtar durumları
- **Yeni smoke testi "Düğme kart dışında değil":**
  - Her `.sc` kartı için içindeki her `button`, `.go` ve `.sw` kartın dikdörtgeninde (±0,5 px).
  - Koşullar: TR/EN × 4 görünüm (1440×900, 1024×640, 844×390, 667×375) × 3 durum:
    - ucuz fiyat
    - en uzun fiyat metni (test kipiyle yüksek seviye)
    - maksimum seviye

### 4.6 Prestij Merkezi: el yapımı yeniden tasarım (U9)

**Amaç:** Oyuncu prestij ekranına geldiğinde "birisi bunu elle, sevgiyle yapmış" desin. Kedi masasının dünyasından bir nesne gibi dursun, bir yönetim paneli gibi değil. Ton dengeli olgun: çocuk kitabı değil, kurumsal panel de değil.

#### 4.6.1 Yasak listesi ("yapay zekâ izleri", hiçbiri kalmayacak)
1. Her öğede aynı köşe yarıçapı ve aynı ince renkli kenar.
2. Genel çizgi ikon setine benzeyen ince kontur ikonlar.
3. Düzenli ızgarada tekdüze "?" / "Gizli" kutuları.
4. Kesik çizgili düz bağlantılar ve kusursuz simetri.
5. Segment kontrol sekmeleri (hap biçimli iki seçenek).
6. Sarı gradyanlı, alt kenarı koyu "CTA" düğmesi kalıbı.
7. Her blokta harf aralıklı büyük harf mikro etiket. Ekran başına en fazla 1 tane.
8. Ortada halkalı yuvarlak rozet + yanında küçük gri açıklama.
9. Tekdüze cam (glass) karanlık paneller.
10. Aynı satır yüksekliğinde tablo gibi liste.

#### 4.6.2 Konsept (ONAY A'da 3 konsept maketlenir, kullanıcı seçer)
- **K1, "Tırmalama Ağacı" (önerilen):**
  - Ağacın merkezi **sisal halat sarılı bir tırmalama direği** (piksel sanat: halat dokusu `#C9A46A / #A07E48 / #6E5530` tonlarıyla çapraz sarım), altında yuvarlak taban ve bir yumak.
  - Üç dal direğin üç kolu, Tecrübe ayrı. Düğümler kollara **dikilmiş kumaş yamalar ve düğmeler**.
  - Bağlantılar **iplik**: alınmış düğüm = dalın renginde gergin iplik (2–3 px, hafif sarkma); alınabilir = dikiş izi (2 px dolu, 2 px boş); kilitli = ince, dalın koyu tonunda iplik.
- **K2, "Pati Defteri":**
  - Lacivert kapaklı, kenarı dikişli bir defterin açık iki sayfası. Sol sayfa dallar, sağ sayfa seçili düğümün "not kâğıdı".
  - Düğümler **mühür/damga** (her alımda damga basılır). Dallar sayfa kenarındaki **kurdele ayraçlar**.
- **K3, "Mantar Pano":**
  - Ahşap çerçeveli pano. Düğümler **raptiyeyle tutturulmuş kartlar**, aralarında renkli iplik.
  - Tecrübe, panonun köşesine iliştirilmiş "yara bandı" rozetleri.

Her konsept piksel sanattır, master prompt 7.2 belirteçlerini ve oda tonlarını kullanır.

#### 4.6.3 Bütün konseptler için ortak el yapımı ölçütleri
- **42 özgün piksel ikon:** 16×16, 2–3 tonlu, elle piksellenmiş, düğümün anlamını anlatan küçük nesneler. Örnekler:
  - Alet Çantası: deri çanta
  - Sadık Dost: kemik + tasma
  - Sermaye: kumbara kedi
  - Hedef Satış: hedef tahtası + ok
  - Çöküş Radarı: yeşil radar ekranı
  - Robot Atölyesi: anahtar + vida
  - Sabır: kum saati
  - Altın Göz: tek gözlük
- Ekranda 3× (48 px) masaüstü, tam sayı cihaz pikseli telefon. Tek renk çizgi ikon **yasak**.
- **Üç düğüm boyutu, üç biçim:**
  - kök/küçük düğüm: **düğme** (4 delikli dikiş düğmesi, 52 px)
  - orta düğüm: **yama** (dikiş kenarlı, hafif yamuk, 64 px, ±2° dönük)
  - dalın son düğümü (capstone): **madalya/rozet** (kurdeleli, 84 px)
- **Durumlar:**

  | Durum | Görünüm |
  |---|---|
  | Kilitli/gizli | İkonun **siluet dikişi**: ikon şekli `#2B3A8C` dikiş çizgisiyle. Yalnız 3. kat ve sonrası "?" olabilir |
  | Alınabilir | Yama renkli kenar, kenarda sıcak `#FFB627` dikiş, 1 px yukarı "nefes" (2 sn, hareketi azalt kapalıyken) |
  | Alınmış | Dalın renginde dolu yama + elde dikilmiş görünen beyaz dikiş izleri (`#F5F7FF`, 1 px, 2-1 aralık) |
  | Maksimum seviye | Köşesinde küçük düğüm (knot) işareti + seviye düğümleri |

- **Dal renkleri** (v62 ile aynı, doygun):

  | Dal | Ana | Koyu | Açık |
  |---|---|---|---|
  | Tüccar | `#FFB627` | `#B8861F` | `#FFD98A` |
  | Otomasyon | `#2DD4A7` | `#1F9A72` | `#8BE8CF` |
  | Kasa | `#4C8DFF` | `#2F63C8` | `#A9C6FF` |
  | Tecrübe | `#FF8A4C` | `#C45F2A` | `#FFC2A0` |
  | Pati | `#C08BFF` | | |

- **Dal başlıkları:** düz metin değil, **48×32 piksel vinyet** + el yazısı görünümlü değil, düz okunur başlık (Inter 800):
  - Tüccar: kedi küçük monitörün başında
  - Otomasyon: Bobby + küçük robot
  - Kasa: kasa ve paralar
  - Tecrübe: yara bandı yapıştırılmış pati
- **Malzeme ve doku:** zemin düz renk değil:
  - K1'de koyu lacivert kumaş dokusu (2 tonlu piksel desen `#18225E / #1C276A`, %6 gürültü)
  - K2'de kâğıt lifi
  - K3'te mantar benekleri
- **Düzensizlik (kontrollü):** yamalar ±1–3° dönük, iplikler hafif sarkık, etiketler kusursuz hizalı değil. Okunurluk her zaman öncelik: metin dönmez.
- **Seçili düğüm detayı:** sağ panel bir **iplikle asılı kâğıt etiket** (fiyat etiketi gibi):
  - Zemin `#1A2670`, kenarı `#FFB627` 2 px dikiş, deliğinde metal halka (`#BAC5F2 / #8C99D6`)
  - İçerik: ad (Inter 800, 28 px), açıklama (cümle düzeni, 16 px), "Şimdi → Sonraki" iki sütun yerine **tek cümle** ("Kaldıraç 2x → 3x")
  - Fiyat pati damgası: `#C08BFF` daire içinde rakam
  - "Al" düğmesi: dikişli kumaş düğme, `#FFB627` zemin, `#1E1300` yazı, basınca 2 px içe çöker; gradyan yok
- **Satın alma anı** (EK I gibi zaman çizelgesi; ses EK J tık + yeni "dikiş" sesi):
  1. 0–90 ms: düğme basılır, damga/iğne düşer
  2. 90–300 ms: yama dikilir (dikiş izleri soldan sağa belirir)
  3. 300–600 ms: üst bağlantı ipliği gerilir, alt düğümlerin silueti renklenir (açılır)
  4. Pati sayacı geri sayar
  - Hareketi azalt açıksa: anında durum değişimi + tek tık sesi.
- **Tecrübe:** 6 özdeş kilit yerine 6 farklı **yara bandı rozeti silueti**. Kazanılan renkli, kazanılmayanın altında küçük not ("2. sarsıntıda açılır").
- **Üst bilgi:**
  - Mikro etiketler kalkar; yerine tek satır: "Prestij 2 · 3. katalog bitti".
  - Pati sayısı büyük (48 px, `#C08BFF`), yanında küçük pati keseciği piksel ikonu.
  - "Pati Ağacı / Pati Dükkanı" geçişi segment kontrol değil, **defter ayracı / kumaş etiket sekmeleri**.
- **Alt şerit:** "Yeni koşu" düğmesi kumaş etiketli büyük düğme, gradyan yok. "Sıfırla" ikincil: ip makarası ikonu, kenarlı.
- **Telefon (844×390, 667×375):**
  - dal sekmeleri **kurdele ayraç** olarak solda dikey
  - ağaç panel içinde kayar
  - seçili düğüm etiketi alttan çekmece gibi açılır
  - düğüm adları iki satıra kırılır, asla "…" ile kesilmez

#### 4.6.4 Koşu Özeti: "fiş"
- TRADE-OS yazıcısından çıkan **kâğıt fiş**:
  - piksel tırtıklı üst ve alt kenar
  - zemin `#F3E6C8`, metin `#1E1A2A` (yüksek kontrastlı sıcak kâğıt; soluk değil)
  - rakamlar tabular
- Satırlar yazdırılır gibi tek tek gelir, 80 ms aralık, `tik` sesi:
  - ikram ödülü
  - sarı yıldızlar, mavi yıldızlar
  - başarımlar
  - varsa düğüm bonusları
- **0 olan satır basılmaz** (E2).
- En altta büyük **TOPLAM +N PATİ** ve fişe basılan pati damgası (mor, `#C08BFF`, 4° dönük).
- Düğme: "Ağaca geç →".

#### 4.6.5 Pati Dükkanı: "raf"
- Kategoriler sol tarafta, ahşap raf etiketleri.
- Ürünler raflarda ya da askıda:
  - kıyafetler askıda
  - kaplar rafta
  - stickerlar sticker kâğıdı üzerinde
  - oda ve tema renkleri boya kutusu kapağı olarak
- Her ürünün **ip ile bağlı fiyat etiketi** var.
- Önizleme büyük: kıyafet ürününde hayvan kartın %60'ını kaplar.
- Formada kedi + Bobby yan yana (4.3).
- Durumlar:
  - "Kullanılıyor" yerine üründe küçük **onay dikişi** ve "Giyiyor" etiketi
  - alınamıyorsa fiyat etiketinde "x/18 Pati" kırmızı `#FF8791`

#### 4.6.6 Süreç (zorunlu)
1. `tasarim/v63-maket/` içinde 3 konsept: masaüstü 1600×900 ve 844×390, deviceScaleFactor 2.
   - ağaç ekranı (prestij anı, 42 düğüm, bazıları alınmış)
   - fiş
   - dükkan
2. **Kör test:** maket görüntülerini bu prompt'u görmemiş yeni bir alt ajana göster, iki soru sor:
   - "Bu arayüz yapay zekâyla üretilmiş gibi mi görünüyor? Neden? 1–5 puanla."
   - "Hangi ayrıntılar el yapımı hissi veriyor?"
   - Puan ≥ 4 ("el yapımı") ve yasak listeden hiçbiri anılmayana kadar yinele.
3. ONAY A'ya üç konsept + kör test sonuçlarıyla git.

### 4.7 Pati ekonomisi (U10, U11): bu oturumun tek büyük denge değişikliği

#### 4.7.1 Önce teşhis (kanıt)
1. Gerçek oyunun Pati dökümünü ölç: test kipiyle değil, **insan benzeri bir oynayışla** koşu 3'ü bitir, `pzCalc(2)` dökümünü yaz.
   - insan benzeri oynayış: geç alım, erken satış, 1–4x kaldıraç, rastgele tepki süresi 300–900 ms
   - kaç yıldız, kaç başarım, toplam
   - Kullanıcının "~50" değeriyle karşılaştır.
2. `araclar/denge/sim.js` yıldız modelini gerçek oynayışa göre düzelt. Yeni **"gerçekçi"** profil ekle ve yıldız oranlarını raporla:
   - sarı/mavi yıldız tutturma oranı coin başına
   - Hedef: gerçekçi tipik oyuncu sarı **%20–35**, mavi **%5–15**.
3. Rapor: bugünkü formülle 3 profil (temkinli, gerçekçi tipik, iyi) için koşu başına Pati.

#### 4.7.2 Yeni hedefler (gerçekçi tipik oyuncu; "en az" = 0 yıldız alan temkinli oyuncu)

| Prestij ekranı | Bu prestijde Pati (en az / tipik / iyi) | Birikim, tipik | Ağaç kapsaması, tipik (730) | Hissettirmesi gereken |
|---|---|---|---|---|
| 1. (Katalog 1 sonu) | 60 / **85** / 120 | ~85 + hediye | %11–13 | 3 dalın kök düğümleri + birkaç 2. kat |
| 2. (Katalog 2 sonu) | 160 / **220** / 300 | ~305 | %40–45 | **Bir dal tamamen** (208–276) ya da üç dala yayılmış güçlü orta |
| 3. (Katalog 3 sonu) | 330 / **420** / 560 | ~725 | **≥ %95** | Ağacın neredeyse tamamı; iyi oyuncu %100 + dükkan payı |
| 4. (final, Altın Mama) | 300 / **400** / 520 | (dükkan) | — | Dükkanın büyük kısmı |

#### 4.7.3 Önerilen formül (sim ile ayarlanır, yapı böyle kalır)
- **Taban (garantili):** `PATI = [60, 160, 330, 300]` (koşu 1..4; 4. = final, yalnız dükkan için). `pzCalc`'teki `PATI[Math.min(2,r)]` → `PATI[Math.min(3,r)]`.
- **Katalog bitirme bonusu (garantili, yeni):** koşuda ilk kez bitirilen her katalog için `+10 × katalog no`. Tekrar oynanan katalog: `+5 × katalog no`.
- **Yıldız değerleri:** `JPV = [3, 6, 12, 24]` (bugün [2,4,8,16]), mavi 2×. Yıldız bonus olarak kalır ama artık tabanın ~%15–30'u.
- **Başarım:** `a1 = 10 × (r+1)` (10 / 20 / 30 / 40); bugün 4 / 8 / 16 / 32.
- **Ağaç düğümleri** (Jackpot Gücü, Gurme Mama, Boss Ödülü vb.): mevcut etkileri korunur, sayıları yeni ölçeğe göre ×1,5.
- Hedef tablo tutmazsa önce **taban** ayarlanır; yıldız bağımlılığı artırılmaz.

#### 4.7.4 Ağaç ilerleme hızı ve denge
- Oyuncu daha erken daha çok düğüm alacak; koşular hızlanır. Ağaç çarpanı tavanı ×4 (`TMCAP`) **değişmez**.
- Kalibrasyon:
  - Koşu 2–4 için `UTH/UFD` yeniden kalibre edilir: `--kalibre 1|2|3`, paralel; yeni Pati ve satın alma politikasıyla.
  - Sim'in ağaç satın alma politikası: tipik oyuncu her prestijde Pati'nin hepsini harcar, öncelik: kök düğümler → kendi işlem kârı (Tüccar) → otomasyon.
- Kabul:

  | Ölçüt | Hedef |
  |---|---|
  | Koşu başına ortalama | coin başına **7,5–8,5 dk** (gerçekçi tipik) |
  | İkram adımı | 7–9 dk |
  | D8 oyuncu gelir payı | **≥ %30** her koşuda |
  | Bobby + robot toplamı | %25–60 (otomasyon "etkili ama kaçak değil") |
  | İyi oyuncu | coin başına ≥ 3,5 dk |

- Rapor: önce/sonra tablo (ortalama, iyi, gerçekçi, temkinli; coin ve ikram adımı; gelir payı; yıldız oranları; koşu başına ve birikimli Pati; prestij başına alınabilen düğüm sayısı ve hangi dalın bittiği).

#### 4.7.5 Dükkan fiyatları (yeni ölçek)

**Kural:**
- Dükkanın tamamı (yeni ürünlerle) ≈ **final koşusu Pati'si + 3. prestijde artan Pati** (tipik ~400 + ~0–80 → hedef toplam **600–700**).
- Her kategoride fiyatlar farklı ve artan.
- Dükkanı açma 6 → **15**.

**Öneri (ölçüp ayarla):**

| Kategori | Fiyatlar |
|---|---|
| Kedi kıyafeti | 6, 10, 16, 22, 32, 48 |
| Bobby kıyafeti | 6, 10, 14, 20, 30, 42 |
| Forma (4, iki hayvana) | 36, 42, 48, 54 |
| Kap | 5, 8, 12, 20, 36 |
| Sticker (8 eski + 4 rozet) | eskiler 2–10 arası artan, rozetler 12, 14, 16, 18 |
| Oda | 10, 12, 15, 18, 26 |
| Tema | 10, 13, 15, 18, 22 |

- Toplamı hesapla ve raporla.
- Mevcut sahiplikler korunur. Fiyat değişimi geri ödeme gerektirmez; alınmışlar alınmış kalır.

#### 4.7.6 Pati anının hissi
- Koşu Özeti fişinde toplam büyük ve sayarak gelsin; ağaca geçince Pati sayacı "dolu kese" gibi dursun.
- Prestij öncesi, ikram satırında küçük önizleme: **"Bu ikramla yaklaşık +N Pati"** (tabandan hesaplanır, yıldızlar "+?" olarak). Oyuncu neyin geldiğini önceden bilsin.

### 4.8 Ek düzeltmeler (Bölüm 3.7)
- **E1, y ekseni:** fiyat aralığı dar olduğunda etiket hassasiyeti uyarlanır: 5 etiket birbirinden farklı olacak kadar ondalık (`2.502M, 2.501M…`). Gerekirse etiket sayısı 3'e iner. Aynı metin iki kez yazılmaz.
- **E2, Koşu Özeti:** 0 değerli satır gösterilmez (fişte de basılmaz).
- **E3, ikram hazır:** aynı anda tek mesaj. Güçlü spot (`finalGuide`) çalışıyorsa `reward` tostu bastırılır, ya da tersi. Kuyruk mantığı mevcut katman yöneticisinde.
- **E4, kaydırma ipucu:** sağ mağaza paneli ve sol coin listesi kaydırılabiliyorsa alt kenarda 24 px koyu geçiş (`linear-gradient(transparent, var(--room-1))`) ve mevcut "daha fazla" düğmesi tutarlı görünsün.
- **E5:** 4.6.3 Tecrübe rozetleri.
- **E6:** telefonda OTO-TUR hapının yazısı ≥ 24 sahne px, dokunma hedefi ≥ 56 sahne px (yeni tasarımda doğrula).
- **E7:** yeni smoke testleri (Bölüm 6.2).

### 4.9 İsteğe bağlı öneriler (UYGULAMA; ONAY A raporunda kullanıcıya sor)
- **Dal tamamlama ödülü:** bir dal bitince o dalın renginde özel bir sticker ve kedi/Bobby için forma şeridi (kozmetik), ve "Dal ustası" damgası.
- **Final sonrası Pati:** oyun bitince kalan Pati ile "Altın" kozmetik serisi (altın forma, altın rozet).
- **Koşu geçmişi defteri:** Prestij Merkezi'nde her koşunun fişi saklanır, geri bakılabilir.

---

## 5. TEKNİK UYGULAMA PLANI

### 5.1 Nereye yazılır
- **CSS:** yeni `<style id="v63">` bloğu `</head>` öncesine (v62'den sonra). Eski kurallar gölgeleniyorsa **silinir** (v62'de yapıldığı gibi: ölç, sil, piksel karşılaştır), `!important` eklenmez.
- **JS:** dosya sonundaki son `</script>` öncesine `/* v63 BAŞLA */ … /* v63 SON */` bloğu. Mevcut işlevler **sarmalayıcıyla** genişletilir; sarmalama sırası blok başında listelenir.
- **Sprite'lar:** `catGrid2` ve `dogGrid2` yeniden tanımlanır (v63 bloğunda yeni sürüm). Eski tanımlar kalabilir ama çağrılmamalı; v63 bloğundaki atama geçerli olur. `catOutfit`, `dogOutfit`, `bowlGrid2` aynı şekilde.
- **Saf bölüm:** `PATI`, `JPV` ve yeni katalog bonusu sabitleri saf bölüme. `pzCalc` saf bölümde değilse sim için saf karşılığı eklenir.

### 5.2 Okunacak ve dokunulacak işlevler (`grep -n` ile bul)
- Monitör: `#mon`, `#screen`, `.chin`, `#autob`, `pcBoot`, `#scene.pc2` (Bilgisayar Sv.2 görünümü de yeni kasayla uyumlu olmalı: TRADE-OS 5000).
- Sprite: `catGrid2`, `catCanvas2`, `dogGrid2`, `dogCanvas2`, `render`, `Grid`, `MAT`, `V62.OL`, `--apx` hesabı (`artFit`), `CH.cat.key`, `pourSeq`, `silFocus` (kedi spotları), `CATG0`, `DOGG0`.
- Dükkan: `COSC`, `COS`, `cosOf`, `SHOPP`, `applyCos`, `shopHTML`/dükkan kartları, `[data-cbuy]` ve kullan/çıkar işleyicileri (2 yerde: ~4349 ve ~4790), `ROOMS`, `THEMES`, `BOWLS`.
- Sticker: `STKR`, `stkLayer`, `renderStk`, `stkDown`, `stkEdit`, `#stkbar`, `pointermove` ve `pointerup` dinleyicileri.
- Bobby kartı: `card(...)`, `.br`, `seg`, `go`, `goU`, `afford`, `cp`.
- Prestij: `openTree`, `#ptree`, `[data-tbuy]`, `[data-tgo]`, `respec`, `econSync`, `startPerks`, `sumChips`, `pzCalc`, `prestigeFeed`, `foodFed`, `newRun`, Koşu Özeti oluşturucusu.
- Pati: `PATI`, `JPV`, `jpVal`, `JPT`, `ACH`, `pzCalc`, `S.runs`, `S.pz`.

### 5.3 Kayıt v51 → v52 göçü (bir kez, `loadSave` göç bloğu)
- `defS()` → `v:52`. Yeni alanlar: `S.cos.eq.catKit=''`, `S.cos.eq.dogKit=''`, `S.pmig52=0` (göç yapıldı bayrağı).
- **Pati telafisi:** `S.runs` (geçmiş koşular `{r, ms, pts}`) için her tamamlanmış prestij `r` başına:
  `+ (PATI_yeni[r] − PATI_eski[r]) + katalog bonusu farkı`.
  - Bir kez eklenir (`S.pati` ve `S.patiT`).
  - Bir kerelik bant: **"Pati ödülleri artırıldı: +N Pati"** (EN: "Pati rewards increased: +N Pati"). Bu bant Pati sayısını gösterebilir (K5 istisnası, v51 göç bandı gibi).
  - Tam yıldız geçmişi yoksa yalnız taban farkı verilir; raporda belirt.
- **Sticker göçü:** merkezi `#screen` içinde kalan her sticker en yakın çerçeve noktasına taşınır (önce çene), `z` alanı yazılır, dönüş korunur. 16'dan fazla varsa fazlası "sahip olunan" olarak kalır, çerçeveden kaldırılır.
- **Kıyafet:** mevcut `eq.cat` / `eq.dog` değerleri aynen korunur.
- **Göç testleri:**
  - v51 kayıt (koşu 3, 2 prestij geçmişi, ekranda 3 sticker, kedi tacı) → v52: Pati doğru eklenir, stickerlar çerçevede, taç duruyor, bant bir kez.
  - v50 ve v49 kayıtlar zincirle açılır.

### 5.4 I18N (eklenecek metinlerin tamamı TR + EN)
Örnek liste; eksiksiz listeyi uygulamada çıkar:

| TR | EN |
|---|---|
| Forma | Kits |
| Kediye giydir / Kediden çıkar | Put on cat / Take off cat |
| Bobby'ye giydir / Bobby'den çıkar | Put on Bobby / Take off Bobby |
| Giyiyor | Wearing |
| 4 forma adı | (4.3 tablosu) |
| 4 rozet adı | (4.4 tablosu) |
| Stickerları monitörün çerçevesine sürükle | Drag stickers onto the monitor frame |
| Yalnız çerçeveye yapıştırılır | Frame only |
| Çerçeve dolu | Frame is full |
| Pati ödülleri artırıldı: +N Pati | Pati rewards increased: +N Pati |
| Bu ikramla yaklaşık +N Pati | About +N Pati from this treat |
| Katalog bitirme | Catalog clear |
| TOPLAM | TOTAL |
| Ağaca geç | Go to tree |
| Dal ustası | Branch master |

Ayrıca yeni fiş satırları, Tecrübe rozet notları ve 42 düğüm metinleri (mevcut; yeni ikonlarla değişmez). `I18N.en.pat` desenleri sayılı metinler için güncellenir.

---

## 6. TEST PLANI

### 6.1 Her adımdan sonra
- Konsol testleri: `runTradeTests()`, `runBobbyTests()`, `runBobbyE2E()`, `runRobotE2E()`, `runJackpotTests()`, `runPrestigeTests()`. `runPrestigeTests` yeni Pati formülüne göre güncellenir.
- `node araclar/qa/smoke.js`: şu an 84/84. Uzun sürer; arka planda çalıştır, çıktıyı dosyaya yaz.
- Konsol temiz, TR/EN, telefon yatayında taşma yok, eski kayıt açılıyor.

### 6.2 Yeni smoke kontrolleri (eklenecek)
1. **Düğme kart dışında değil:** 4.5'teki matris.
2. **Sticker ekranda değil:** her sticker'ın dikdörtgeni `#screen` ile kesişmiyor; ekrana bırakma benzetimi → çerçeveye döndü.
3. **Monitör kontrastı:** kasa ortalama rengi ile duvar rengi arasında ≥ 2,0:1, 6 oda için.
4. **Sprite ölçek eşitliği:** `#catc` css genişliği / 64 = köpek canvas css genişliği / 64 (±0,01), masaüstü ve telefon.
5. **Palet denetimi:** kedi sprite'ının (bütün pozlar, kıyafetsiz) piksel renkleri kedi paletinin alt kümesi.
6. **Forma iki hayvanda:** bir forma al → kediye giydir → Bobby'ye giydir → ikisinde görünür → kediden çıkar → Bobby'de kalır; kayıttan sonra korunur.
7. **Pati hedefi:** `pzCalc` saf testi: 0 yıldız + 0 başarım ile koşu 3 ≥ 330 (taban + katalog bonusu).
8. **v51 → v52 göçü:** 5.3'teki senaryo.
9. **Prestij akışı:** ikram → fiş → ağaç → düğüm al (dikiş animasyonu bitince durum) → Sıfırla → yeni koşu.

### 6.3 Kabul testleri (Verilen / Yapılan / Beklenen)

| Kod | Verilen | Yapılan | Beklenen |
|---|---|---|---|
| A1 | Varsayılan oda, masaüstü | Ana ekran görüntüsü, gri tonlama | Monitörün dış hattı ve ayağı net seçiliyor |
| A2 | 6 oda rengi | Her birinde ana ekran | Monitör her birinde ayırt ediliyor (kontrast tablosu) |
| A3 | Kedi her pozda | Sprite sayfası | 64×64, palet aynı, ayrıntılar (tabby, pati, bıyık) görünür |
| A4 | Kedi + Bobby, masaüstü ve telefon | Ölç | Piksel boyları eşit |
| A5 | 15 Pati'si olan oyuncu, dükkan açık | Siyah-Beyaz forma al, ikisine giydir | İkisinde çubuklu forma, şapka ile birlikte |
| A6 | Rozet sticker alındı | Ekranın ortasına sürükle-bırak | Kırmızı uyarı, en yakın çerçeve noktasına kayar |
| A7 | EN, telefon, Bobby Lv1 | Mağazayı kaydır | SEVİYE/KALDIRAÇ fiyatları kartın içinde |
| A8 | Prestij ekranı | Kör test | "El yapımı" ≥ 4/5, yasak liste boş |
| A9 | Gerçekçi tipik oyuncu (sim) | Koşu 1–3 | Pati 85 / 220 / 420 civarı (±%15); 3. prestijde ağacın ≥ %95'i alınabilir |
| A10 | 0 yıldızlı oyuncu | Koşu 3 prestiji | ≥ 330 Pati |
| A11 | Yeni ekonomi | Sim 8 tohum | Coin başına 7,5–8,5 dk; D8 ≥ %30 |
| A12 | v51 kayıt | Aç | Bölüm 5.3 göçü, bant bir kez |
| A13 | Düz fiyatlı grafik | Başlamadan önce | 5 y-etiketi birbirinden farklı |
| A14 | Koşu Özeti | Jackpot Gücü yok | "+0" satırı yok |

### 6.4 Görsel denetim
- Bölüm 10.5 ölçeğiyle (Canlılık · Olgunluk · Sıcaklık · Tutarlılık · Okunurluk · Ticari özen) her ekran ≥ 4. Önce/sonra tablo.
- **Kör test** (4.6.6) Prestij Merkezi, fiş ve dükkan için.
- Kontrast: `tasarim/v62-maket/kontrast.js` + ekrandaki bütün metinler gerçek zeminiyle AA.
- Gerçek dokunma: Playwright `hasTouch`, `page.tap`, sticker için `touchscreen` ile sürükleme.

### 6.5 Teslim ekran görüntüleri
- Klasörler: `docs/tasarim/canli/v63/once/` ve `.../sonra/`. Masaüstü 1600×900 ve 844×390, deviceScaleFactor 2, TR (3 tanesi EN).
- Görüntüler:
  - `01-ana`
  - `02-ana-oda-<6 renk>`
  - `03-kedi-kopek-yakin` (aynı ölçek kanıtı)
  - `04-sprite-sayfasi`
  - `05-dukkan-forma`
  - `06-forma-giymis-ikisi`
  - `07-dukkan-sticker`
  - `08-sticker-duzenle-cerceve`
  - `09-sticker-ekrana-birakma-uyarisi`
  - `10-bobby-karti-tr/en`
  - `11-ikram-hazir`
  - `12-fis`
  - `13-agac-prestij-1`
  - `14-agac-prestij-3` (ağacın çoğu alınmış)
  - `15-agac-satin-alma-ani`
  - `16-agac-telefon`
  - `17-dukkan-raf`
  - `18-goc-bandi`
- Ayrıca 4 önce/sonra birleşik görsel: ana ekran, prestij ağacı, dükkan, kedi+köpek.

---

## 7. ÇALIŞMA SIRASI VE ONAY NOKTALARI

| Faz | İş | Çıktı | Kim |
|---|---|---|---|
| 0 | `CLAUDE.md`, `docs/master-prompt.md` (Bölüm 1, 2, 7, 10, EK I, J, O), `docs/tasarim/v62-tasarim.md`, `ofis/` hafıza dosyalarını oku | — | hepsi |
| 1 | Bölüm 3'ü yeniden ölç, farkları yaz | `docs/tasarim/v63-teshis.md` | QA + tasarımcı |
| 2a | Maketler: monitör A/B, kedi+köpek sprite sayfası (iki kontur seçeneği), formalar, rozetler, çerçeve sticker kipi, Bobby kartı, Prestij K1/K2/K3, fiş, raf dükkan | `tasarim/v63-maket/` (HTML + PNG) | piksel sanatçısı + arayüz tasarımcısı |
| 2b | (paralel) Pati teşhisi + yeni formül sim + dükkan fiyat tablosu | sim tablosu, `araclar/denge/sonuc-v63*.json` | ekonomist |
| **ONAY A** | Kullanıcıya: monitör varyantı, kontur seçimi, prestij konsepti, 4.9 önerileri | rapor + görseller | Yönetici |
| **ONAY B** | Kullanıcıya: Pati tablosu (koşu başına, birikim, ağaç kapsaması), dükkan fiyatları, denge (dk/coin) | tablo | Yönetici |
| 3 | Uygulama, şu sırayla; her adım sonunda test + smoke + kayıt (`surum.sh`): | kod | yazılımcı + sanatçı |
| | 1. monitör + çerçeve genişliği | | |
| | 2. Bobby kartı + kart taşmaları | | |
| | 3. kedi + köpek sprite'ları + kıyafet taşıma | | |
| | 4. formalar + rozetler + sticker çerçeve kuralı | | |
| | 5. Pati ekonomisi + kalibrasyon + v52 göçü | | |
| | 6. Prestij Merkezi + fiş + dükkan | | |
| | 7. E1–E7 | | |
| 4 | Tam test, kör test, ekran görüntüleri, belgeler | `docs/tasarim/v63-tasarim.md`, `docs/prestij-ekonomi-v2.md` v63 bölümü, `CLAUDE.md` güncellemesi, `ofis/karar-gunlugu.md` | QA + Yönetici |
| 5 | Kullanıcıya Türkçe son rapor | rapor | Yönetici |

Kullanıcı "varsayılanlar olsun" derse:
- monitör **A**
- kontur **seçici kontur (sel-out)**
- prestij **K1 Tırmalama Ağacı**
- Pati tablosu 4.7.2
- 4.9 önerileri yapılmaz

---

## 8. RAPOR BİÇİMİ (Yöneticiye ve kullanıcıya)

Türkçe, kısa başlıklar, önce sonuç:
1. **Ne değişti:** madde madde, kullanıcının 7 isteğinin her biri için "yapıldı / kısmen / yapılmadı" ve kanıt (görüntü yolu).
2. **Testler:** konsol testleri, smoke (x/y), yeni kontroller, göç testi.
3. **Pati ve denge tablosu:** önce/sonra (4.7.4'teki alanlar), dükkan toplamı.
4. **Görsel puanlar ve kör test** sonuçları; `!important` önce/sonra.
5. **Sapmalar** ve nedenleri; **bitirilemeyenler**.
6. **Kayıtlar:** commit kimlikleri. Yayın notu: GitHub Pages `main`'den yayınlar; değişiklikler `main`'e alınmadan canlıda görünmez. Kullanıcı isterse PR açılır ya da birleştirilir; sormadan yapılmaz.

**Yasaklar (son kez):**
- soluk renk; glow/neon/emoji
- kulüp adı/arması
- ekrana sticker
- kayıt anahtarını/formatını bozmak
- float para
- `main`'e doğrudan kayıt
- istenmeden PR
- model adını repoya yazmak
- yarım işi gizlemek

---

## EK 1 — Kullanıcı ekleri (2026-12-01, maketlerden sonra)

> "bir de sarı lacivert olan forma sarı ve koyu mavi olsun ama mavi olduğu belli olsun ve sarı kırmızı forma da ekle ama onu alırken uyarı çıksın yanında hakem de gelir diye. ve o formayı satın aldığın zaman ve giydiğin zaman kedinin sağından düdükle bir hakem gelsin kediden bi tık ufak, minik bir easter egg olcak bu"

| Kod | Kural |
|---|---|
| **U12** | Sarı-Lacivert forma → **Sarı-Mavi**: sarı `#FFC72C` / `#D99A12`, mavi **belirgin koyu mavi** `#1F4FC8` / `#163A96` (lacivert `#1B2A6B` değil; oda zemininde mavi olduğu açıkça görünür, kontrast ≥ 3:1 odaya karşı). Şerit `#163A96`. Rozet sticker da aynı renkler (`#FFC72C` / `#1F4FC8`). Ad: "Sarı-Mavi Çubuklu Forma" / "Yellow & Blue Striped Kit" (rozet: "Sarı-Mavi Rozet"). |
| **U13** | 5. forma: **Sarı-Kırmızı Çubuklu Forma** / "Yellow & Red Striped Kit", id `fsk`: sarı `#FFC72C` / `#D99A12`, kırmızı `#C8102E` / `#8E0B20`, şerit `#8E0B20`. Fiyat forma dizisinde en yüksek (ör. 46). Kulüp adı/arma yok. |
| **U14** | Satın alırken onay penceresi: **"Dikkat: Bu formayla birlikte bir hakem de gelir."** (EN: "Heads up: this kit comes with a referee.") — düğmeler "Yine de al" / "Vazgeç" ("Buy anyway" / "Cancel"). |
| **U15** | **Hakem (easter egg):** Sarı-Kırmızı forma kedinin üstündeyken (alındığı anda giydirilirse hemen) kedinin **sağından** küçük piksel bir hakem yürüyerek girer ve kedinin yanında durur. Boyu kediden **bir tık küçük** (~%80), aynı piksel ölçeği (64 ızgara, aynı `--apx`). Görünüm: siyah hakem forması (`#17171F`, yaka `#F2F2F5`), siyah şort, ten rengi, düdük (`#C9CBD6` metal, ip `#F2F2F5`). Davranış: girişte ve rastgele 20–40 sn'de bir düdük çalar (kısa tiz WebAudio sesi, efekt ayarı kapalıysa sessiz), ara sıra sarı kart kaldırır (1 sn). Oyuncu kedi zarar ettiğinde/likidasyonda düdük + kart tepkisi (hareketi azalt açıksa yalnız statik duruş). Forma çıkarılınca hakem sağa yürüyüp çıkar. Kayıtta ayrı alan gerekmez (`eq.catKit==='fsk'` yeterli). Masaüstünde ve telefonda kedinin sağında yer yoksa kedi alanı içinde sağa yaslanır; hiçbir paneli/düğmeyi örtmez. Bobby giyerse hakem gelmez (yalnız kedi). |
