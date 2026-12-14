# v71 şartnamesi: işlenmiş metal monitör ve katalog yüzeyleri

Tarih: 2026-12-06. Kullanıcı isteği: "Sırf bilgisayar ve katalog görünümleri için detaylı bir tasarım promtu. Yapay zekânın yaptığı belli olmasın, metalsi olsun; mesela katalogların arka planları ve bilgisayar."

Ön not: kullanıcı isteğiyle kedi eski 64×64 çizimine döndü (v70 `cat48` kapalı). Bu şartname kediye dokunmaz.

---

## 0. Kapsam

**Değişen:**
- **Monitör:** kasa, ekran çerçevesi, alt çene, boyun ve ayak.
- **Sol panel:** "Coinler / Mağaza" kutusu, katalog başlıkları (`.kh68`), coin satırları (`#list .tk`), Mağaza sayfası kartları.
- **Açılış kartları:** katalog ve mağaza açılış kartlarının (`revealCard67` / `.rc67`) zemini.

**Değişmeyen:**
- Monitör ekranının içi: grafik, piksel sayılar, Başla düğmesi.
- Oda, masa, lamba, pencere, kedi, Bobby, v69 fiziği.
- Sağ yükseltme paneli (bu sürümde yalnız renk uyumu denetlenir; bkz. §7).
- Bütün ölçüler:
  - monitör 1048×778, masa;
  - coin satırı 72 px (telefonda 112);
  - sol sütun genişliği;
  - sticker bölgeleri (`stkZones`);
  - v68 ölçü testi.
- Para, denge, kayıt (anahtar `trading-idle-save`, v53).

---

## 1. Neden bugün "yapay zekâ yapmış gibi" duruyor (ekran görüntüsüyle doğrulandı)

Ekran `docs/tasarim/v70-ekran/masa-ana.png` incelendi. Aşağıdaki işaretler hazır kalıp hissi veriyor:

1. **Monitör kasası malzemesiz:**
   - Yüzey üç duraklı dikey bir renk geçişi, üstte 2 px açık ve altta 3 px koyu çizgi.
   - Plastik mi, metal mi belli değil.
   - Işığın nereden geldiği yok.
2. **Her yüzey aynı kart:**
   - Coin satırları, katalog başlığı, Mağaza kartı ve yükseltme kartı aynı lacivert, aynı 1 px kenar, aynı 10–12 px köşe.
   - Hiyerarşiyi malzeme değil, yalnız boşluk taşıyor.
3. **Aynı yumuşak gölge her yerde:** `0 6px 18px rgba(2,5,24,.35)`.
4. **Ayrım rengi kenarda ince bir şerit:** seçili satır ve katalog başlığı rengi yalnız 3 px'lik bir çizgide. Bu, ince bir kalıp detayıdır.
5. **Etiketlerin hepsi büyük harf, aralıklı:** "CATALOG 1", "UPGRADES". Her başlığın üstünde aynı göz etiketi var.
6. **Orta noktayla birleştirilmiş meta dizeleri:**
   - "Fresh Water · ★0/5 ★0/5", "Fresh Water · $7M", "15 s round. Starts at…".
   - Bilgi yapı yerine noktayla yan yana dizilmiş.
7. **Sahneyle bağ yok:**
   - Oda sıcak bir masa lambası ve soğuk ay ışığıyla aydınlanıyor.
   - Monitör ve paneller bu ışığı hiç almıyor; sahneye yapıştırılmış gibi duruyor.

v71 bunları **malzeme, ışık ve yapım ayrıntısı** ile çözer. Süs eklemek amaç değildir.

---

## 2. Yön: "Kedinin tezgâhı — elde toplanmış bir ölçü aleti"

### 2.1 Fikir
Monitör ve sol panel, aynı atölyede yapılmış iki parçadır: **anodize alüminyumdan işlenmiş bir ölçü cihazı** ve onun **takım rafı**.

Referans dünya: 1980–90'ların laboratuvar ve stüdyo cihazları. Fırçalanmış alüminyum ön panel, köşelerinde vida, kazınmış yazılar, frezelenmiş havalandırma yarıkları, ışık borulu tek bir LED, model plakası. Marka ya da gerçek bir ürün taklit edilmez.

### 2.2 Tek akılda kalan şey
**Sahnenin ışığı metalde görünür.** Bunun dışındaki her şey sakin ve disiplinli kalır.

- **Masa lambası (sol alt, sıcak):**
  - Metal kenarların **sol ve üst** pahlarında sıcak bir parlama yapar (`--lit-warm`).
  - Alt kenara yakın yüzeyde kısa, sıcak, yatay bir fırça yansıması bırakır.
- **Pencere ve ay (sağ, soğuk):**
  - Kasanın **sağ** kenar kalınlığında (`--mon-side`) soğuk ve ince bir parlaklık verir (`--lit-cool`).
- **Lamba kapalıyken** (`S.set.lamp=0`):
  - Sıcak parlamalar 400 ms'de söner, yalnız soğuk ışık kalır.
  - Mevcut bir özelliğe bağlanan, kimsenin beklemediği bir ayrıntıdır.
  - RM'de anında değişir.

### 2.3 Neyi yapmayacağız
- **Ayna gibi krom:** Kitsch durur ve göz yorar. Metal **mat/saten** olacak; yansımalar geniş ve yumuşak, keskin beyaz çizgi yok.
- **Rengârenk parlama, glow, neon, renkli dış gölge.**
- **Deri, ahşap, perçinli "steampunk":** Fazla süslü; v67'de ahşap kullanıcı isteğiyle kalktı.
- **Pas, çizik, kir efekti:** Cihaz bakımlı ve yeni.
- **Uyarı şeridi (sarı-siyah çapraz), karbon fiber deseni:** Hazır kalıp.
- **3 duraktan fazla renk geçişi yıkaması.**

---

## 3. Malzeme sistemi (belirteçler)

Bütün değerler varsayılan **mavi tema** içindir. Temalar §3.6'daki kuralla türetilir.

### 3.1 Renkler (anodize mavi, varsayılan)

| Belirteç | Hex | Kullanım |
|---|---|---|
| `--an-hi` | `#6F8FE8` | ışık alan anodize yüzey (üst bölge) |
| `--an-mid` | `#4A6AD6` | kasa ana rengi |
| `--an-lo` | `#3452B8` | alt bölge, gölgede kalan yüzey |
| `--an-edge` | `#24398C` | pah alt/sağ koyu kenarı, frezeli oyuk dibi |
| `--gun-0` | `#2A3048` | işlenmiş çelik: vida, ayak, raf iskeleti |
| `--gun-1` | `#3B4363` | çelik ışık alan yüz |
| `--rub` | `#0B0F24` | ekran contası (mat kauçuk) |
| `--lit-warm` | `#FFD9A0` | lamba yansıması (opaklık .18–.45) |
| `--lit-cool` | `#BFD4FF` | ay yansıması (opaklık .12–.25) |
| `--eng-dk` | `rgba(6,10,34,.55)` | kazıma gölgesi |
| `--eng-lt` | `rgba(255,255,255,.18)` | kazıma alt ışığı |

- Oda `#0F1745` ile kasa ortalama parlaklığı arasındaki kontrast **≥ 2:1** kalır (v63 kuralı, smoke ölçüyor).
- **Soluk renk yasak:** anodize doygunluğu HSL'de en az %45. Gri metal yalnız vida, ayak ve raf iskeletinde.

### 3.2 Fırça izi (doku)
- **Kaynak:** tek bir satır içi SVG `feTurbulence`.
  - `baseFrequency="0.9 0.012"`: yatay uzun lifler.
  - `numOctaves=2`, gri tonlu, karo 256×256.
  - CSS değişkeni `--grain` olarak bir kez tanımlanır.
- **Boyut:** data URI en çok 4 KB.
- **Uygulama:** yüzeyin en üst arka plan katmanı, `background-blend-mode: soft-light` ya da `overlay`, opaklık .07–.10. Önce telefonda denenir, gerekirse .06.
- **Yön:**
  - Kasa ön yüzünde yatay.
  - Kasa yan kalınlığında ve boyunda dikey (90° döndürülmüş karo).
  - Ayakta dairesel izlenim yok; düz yatay.
- **Görünürlük:** doku hiçbir yerde metin okunurluğunu düşürmez. Metin zemini ölçülürken doku hariç tutulur, kontrast ≥ 4,5 korunur.

### 3.3 Kenar ve pah (bevel)
- **Dış kenar:** her metal parçanın dış kenarında 1 px pah. Sol/üst `--lit-warm` (.35), sağ/alt `--an-edge`. Blur yok (`box-shadow` ofsetli, 0 bulanıklık).
- **Oyuk kenar:** içe frezelenmiş yerlerde (ekran yuvası, coin cebi) ters pah. Üst/sol koyu (`--an-edge`), alt/sağ ince ışık (`--eng-lt`).
- **Köşe yarıçapı malzemeye göre değişir:**

  | Parça | Yarıçap |
  |---|---|
  | Kasa dış köşesi | 18 px |
  | Ekran yuvası | 10 px |
  | Conta içi | 8 px |
  | Coin cebi | 6 px |
  | Model plakası | 3 px |
  | Vida | daire |

  Her yerde aynı yarıçap kullanılmaz; bu bilinçli bir hiyerarşidir.
- **Gölge iki türdür:**
  - **Temas gölgesi:** parça altında 0–2 px, koyu, dar.
  - **Ortam gölgesi:** yalnız monitör ve sol panelin masaya/duvara düşen gölgesi; mevcut `--mon-shadow` korunur.
  - Panel içindeki parçalarda yumuşak büyük gölge kullanılmaz.

### 3.4 Vidalar ve küçük donanım (piksel)
- **Çizim:** vidalar, LED ve havalandırma ızgarası hayvanlarla uyum için **piksel çizim**dir. Sanat pikseli = `apx` (masaüstü ≈ 4, telefon ≈ 4,6 sahne px). Hepsi tek bir sprite data URI'sinden gelir.
- **Vida:**
  - 3×3 sanat pikseli (çevresi koyu, ortası `--gun-1`) ve tek pikselden bir oluk.
  - Oluk açısı vida başına **farklı** ama tohumlu sabittir: 0° / 45° / 90° / 135°, her açılışta aynı.
  - Gerçek bir cihazda vidalar aynı hizada olmaz; tek tip vida "üretilmiş" görünür.
- **Yerleşim:**
  - Monitör ön yüzünde 4 köşe vidası, kenardan 14 px içeride.
  - Sol panel rafının köşelerinde 4 vida.
  - Katalog plakalarında **2 vida** (sol ve sağ uç).
- **Sticker bölgeleri:** vidalar `stkZones` içine düşmez. Sticker sürüklenirken vidanın üstüne yapışabilir; vida sticker'ın altında kalır.

### 3.5 Kazıma yazı (engraving)
- **Uygulanır:** monitör çenesindeki "ANA PC" yazısında, model plakasında ve katalog plakası numarasında.
- **Görünüm:**
  - Metin rengi yüzeyin bir ton koyusu (`--an-edge`).
  - `text-shadow: 0 1px 0 var(--eng-lt), 0 -1px 0 var(--eng-dk)` (oyuk izlenimi).
- **Büyük harf:** yalnız gerçek bir cihazda damgalanacak yerlerde (model plakası, "ANA PC"). Panel etiketleri **cümle düzeninde** yazılır; v70'in "her etiket büyük harf, aralıklı" kuralı bu yüzeylerde kalkar (§1/5).

### 3.6 Temalar
- **Anodize rengi:** Pati Dükkânı'ndaki tema rengi (`html[data-th]`, şu an 6 tema + varsayılan) anodize rengi olur.
- **Türetme:** `--mon-face-0/1/2` → `--an-hi/mid/lo`, `--mon-edge-lo` → `--an-edge`, `--mon-side` aynen.
- **Ortak kalanlar:** fırça izi, pah ve vidalar bütün temalarda aynıdır.
- **Altın seri (final sonrası):** "şampanya anodize": `#D9B36A / #BF9550 / #9C7638`, kenar `#6E5226`. Soluk değil; doygunluk ≥ %45.
- **Kontrol:** her tema için oda kontrastı ≥ 2:1 ve kazıma okunurluğu (yazı ile zemin arası ≥ 3:1, büyük yazı) ayrı ayrı ölçülür.

---

## 4. Monitör (parça parça)

```
 ┌───────────────────────────────────────────────┐  ← kasa: anodize, yatay fırça, 18 px köşe, sol/üst sıcak pah
 │ ◦                                           ◦ │  ← köşe vidaları (oluk açıları farklı)
 │   ╔═══════════════════════════════════════╗   │
 │   ║ ▓ conta 6 px (mat kauçuk)             ║   │  ← ekran yuvası: iki basamak içe frezeli
 │   ║   ┌───────────────────────────────┐   ║   │
 │   ║   │          EKRAN (aynı)         │   ║   │
 │   ║   └───────────────────────────────┘   ║   │
 │   ╚═══════════════════════════════════════╝   │
 │ ◦  ||||||||   ANA PC  ●   [TI-70 · 03]    ◦ │  ← çene: havalandırma yarıkları, kazıma yazı, ışık borulu LED, model plakası
 └───────────────────────────────────────────────┘▌ ← sağ kalınlık: dikey fırça, ince soğuk ışık
                    ┌──────────┐
                    │  boyun   │                    ← döküm çelik (--gun), dikey fırça, kenarda tek pah
              ══════╧══════════╧══════              ← ayak: --gun-1, üst kenar sıcak pah, masaya 2 px temas gölgesi
```

- **Kasa (`#mon`):**
  - Zemin `--an-mid`. Üstte `--an-hi`'den başlayıp alta `--an-lo`'ya inen **iki duraklı** geçiş.
  - Üstüne fırça izi.
  - Üstüne lamba yansıması: sol alt köşeden çıkan, sıcak, %18 opaklıkta tek bir eliptik `radial-gradient`. Yarıçapı kasanın 1/3'ü. Lamba kapanınca kalkar.
- **Sağ kalınlık:**
  - Mevcut `6px 0 0 var(--mon-side)` gölgesi yerine bir yalancı öğe (`::after`) kullanılır.
  - Dikey fırça izi ve sol kenarında 1 px `--lit-cool`.
- **Ekran yuvası (`.swrap`):**
  - İki basamaklı içe freze. Dış basamak 4 px, ters pah; iç basamak conta 6 px, `--rub`, hafif mat doku, %3 gürültü.
  - Ekranın kendisi ve `clip-path` aynı kalır.
- **Çene (`.chin`):**
  - **Solda havalandırma:** 7 frezeli yarık, her biri 2×14 piksel; iç gölgeli, aynı aralıkta. Telefonda 5 yarık.
  - **Ortada "ANA PC":** kazıma, büyük harf, `letter-spacing:.14em`. Hap şeklindeki zemin (`border-radius:99px`) kalkar.
  - **LED:** ışık borusu. 2 sanat pikseli yeşil nokta ve çevresinde 1 piksel koyu yuva. Glow yok.
    - Durum ve renk bugünkü gibi (`.pled`).
    - Çalışırken 2,4 sn'de bir, %15'lik çok yavaş bir nefes alır. RM'de sabit.
  - **Sağda model plakası:**
    - 3 px köşeli, `--gun-1` zeminde kazıma yazı: "TI-70" ve küçük harfle seri numarası "s/n 0" + koşu sayısı (ör. "s/n 03").
    - Kayıttan okunur (`S.pr`/`S.runs`); yeni kayıt alanı yok.
    - Yalnız 1. prestijden sonra görünür; ilk koşuda plaka boş, 2 vidalı.
- **Boyun ve ayak (`.stand.n`, `.stand.f`):**
  - Ölçüler aynı. Döküm çelik (`--gun-0`/`--gun-1`), dikey fırça.
  - Ayağın üst kenarında 1 px sıcak pah, masaya 2 px temas gölgesi.
  - Ayak anodize değildir; kasayla renk ayrımı, malzeme ayrımını gösterir.
- **Tek koreografi:** bilgisayar **onarıldığında** (`S.fix` 0→1) kasanın üzerinden soldan sağa 600 ms'lik tek bir geniş, yumuşak yansıma geçer (`--lit-warm` .25).
  - Başka hiçbir yerde kendiliğinden hareket yok.
  - RM'de yok.
- **Boss coin:** kasa değişmez. Uyarıyı v70 sireni ve ekran içi taşır; metal sahnenin sabit parçasıdır.

---

## 5. Sol panel: takım rafı

```
 ┌─ raf (gunmetal iskelet, 4 köşe vidası) ─────┐
 │  Coinler        Mağaza                      │  ← sekmeler: rafın üst kenarına kazınmış iki yazı; seçili olan dolgulu (§5.4)
 │ ┌─[◦] 1  Taze Su            ★ 0/5  ★ 0/5 [◦]┐│  ← katalog plakası: anodize katalog rengi, 2 vida, damga numarası
 │ │ ╭─────────────────────────────────────╮ ││
 │ │ │ (ikon) Pebble    $10         ☆ ☆    │ ││  ← coin cebi: plakaya frezelenmiş, ters pah, 6 px köşe
 │ │ ╰─────────────────────────────────────╯ ││
 │ │ ╭─────────────────────────────────────╮ ││  ← seçili cep: içinden yükselmiş ek parça (2 px), sıcak üst pah
 │ │ │ (ikon) Ember     $100        ☆ ☆    │ ││
 │ │ ╰─────────────────────────────────────╯ ││
 │ └──────────────────────────────────────────┘│
 └─────────────────────────────────────────────┘
```

### 5.1 Raf (sol kutu, `#left` iç zemini)
- Gunmetal (`--gun-0`) zemin, yatay fırça izi (.06).
- 4 köşe vidası; dış kenarda sol/üst sıcak pah (lamba solda, raf ona en yakın parça: sıcak pah en belirgin burada, .45).
- Liste kaydırma alanı rafın içine **frezelenmiş tek bir oluk**tur: ters pah, 8 px köşe.
- Kaydırma çubuğu ince `--gun-1` ray.

### 5.2 Katalog plakası (`.kh68`)
- **Malzeme:** her katalog, **kendi renginde anodize edilmiş** bir alüminyum plaka.
  - Rengi `--kc` değişkeninden türetilir: `--kc` → `--pl-mid`, %12 koyusu `--pl-lo`, %10 açığı `--pl-hi`.
  - v70'teki 3 px sol şerit kalkar; renk artık plakanın kendisi.
  - `--kc` değişkeni korunur (v68 testi `#2EC5E8` arıyor).
- **Yapı:**
  - İki uçta vida.
  - Soldaki büyük katalog numarası kazıma (`1`, `2`…). "KATALOG 1" yazısı kalkar; numara ve plaka rengi kataloğu zaten anlatır.
  - Ortada içerik adı cümle düzeninde ("Taze Su").
  - Sağda yıldız sayaçları ayrı iki küçük sayaç. Orta noktayla birleştirilmiş dize yok.
- **Açık/kapalı:** aç/kapa ok işareti yerine plakanın sağ ucundaki küçük bir mandal (piksel, 4×3). Açıkken yatay, kapalıyken dikey.
- **Kilitli katalog:** anodize yerine çıplak `--gun-0` plaka, numara yerine kilit kazıması, vidalar var. Soluk gri değil, koyu çelik.
- **Metin kontrastı:** plaka rengi açık olan kataloglarda (ör. sarı) yazı koyu `#10173A`, koyu olanlarda `#F4F6FF`. Her katalog rengi için ≥ 4,5 ölçülür.

### 5.3 Coin cebi (`#list .tk`)
- **Malzeme:** her coin satırı, katalog plakasının altındaki koyu raf zeminine **frezelenmiş bir cep**tir.
  - Kart değildir: dış kenar, dış gölge ve 1 px çerçeve kalkar.
  - Yerine ters pah ve iç gölge (`inset 0 2px 3px rgba(4,8,30,.55)`) gelir.
  - Cep tabanı `--gun-0`'ın %6 açığı.
  - Cepler arasında boşluk yerine 2 px'lik frezeli bir set (raf yüzeyi görünür).
- **Seçili (`.tk.on`):**
  - Cebin içine oturmuş, 2 px yükselmiş bir **ek parça** (anodize, kataloğun `--pl-mid`'inin koyu bir tonu); üst kenarı sıcak pah.
  - v68/v70 sol çizgisi (`::before`) kalkar. Seçimi malzeme farkı anlatır.
- **Fare üstünde:** cep tabanı %4 aydınlanır. Hareket yok.
- **Boss cebi:**
  - Ek parça kırmızı anodize (`#B23A48` / `#8E2A38`), "BOSS" çipi kazıma plakaya dönüşür.
  - Uyarı şeridi ve titreme yok.
- **Kilitli cep:** üstü vidalı ince çelik bir kapakla kapalı (2 vida, kapak `--gun-1`), kilit kazıması.
- **Ölçüler:** coin ikonları, fiyat, seviye çubuğu ve yıldızlar aynı yerde. Satır yüksekliği 72 / 112 px değişmez.

### 5.4 Sekmeler (`#tabs68`)
- Rafın üst kenarına kazınmış iki yazı ("Coinler", "Mağaza").
- Seçili sekmenin kazıması **altın dolgu boyalıdır** (yazının içi `#FFB627`, kazıma gölgesi aynı). Seçili olmayanın dolgusu yok.
- v70'teki 2 px altın alt çizgi kalkar.
- Telefonda dokunma alanı ≥ 44 ekran px.

### 5.5 Mağaza sayfası
- Bobby / Özel kartları aynı cep dilini kullanır.
- Satın alma düğmesi cebin içinde yükseltilmiş anodize bir tuştur:
  - Yeşil (`#1FCB8F`) **alınabilir**: dolu, koyu yazı, üstte sıcak pah.
  - Para yetmiyorsa düğme cebin içine gömülü (iç gölge), yazı kırmızı.
- v70'in "tek dolu birincil" kuralı korunur: yeşil tuş birincil sayılır ve `.pri70` sırasına girer.

### 5.6 Açılış kartı (`.rc67`) ve kâğıt katalog
- **Açılış kartı:** ekran ortasında çıkan açılış kartı, katalog plakasının büyük hâlidir.
  - Anodize, 4 vida.
  - "YENİ" çipi küçük bir damga plakası olur.
  - Düğme §5.5'teki tuştur.
- **Kâğıt katalog:** v69'un piksel kâğıt kataloğu (masaya düşen) **kâğıt kalır**. Metal ile kâğıdın karşıtlığı bilinçli bir seçimdir (ONAY 3).

---

## 6. Yazı ve içerik

- **Yazı tipi:** Inter (gömülü) kalır. Ağırlıklar v70'teki gibi: 500 gövde, 600 başlık, 700 bakiye.
- **Etiketler cümle düzeninde:**
  - Büyük harf yalnız damgalı metal yazılarda ("ANA PC", model plakası).
  - "SONRAKİ HEDEF", "YÜKSELTMELER" gibi panel etiketleri bu yüzeylerde cümle düzenine döner. Sağ panel §7'deki uyum adımında.
- **Orta nokta dizeleri yapıya dönüşür:**
  - Katalog plakasında ad ve yıldızlar ayrı kutularda.
  - Coin satırında fiyat ve seviye ayrı satırlarda (bugünkü gibi).
- **Yeni metinler** Türkçe yazılır ve `I18N.en`'e eklenir. Model plakası ("TI-70", "s/n") çevrilmez.

---

## 7. Sağ panel uyumu (yalnız denetim)

- **Bu sürümde:** sağ yükseltme paneli yeniden tasarlanmaz.
- **Denetim:**
  - Ekran görüntüsünde sol raf ve monitör yanında "yabancı" durup durmadığına bakılır.
  - Gerekirse yalnız şu iki değişiklik: zemin `--gun-0` ve dış kenarda aynı pah.
  - Kartlar v70'teki gibi kalır.
  - Tam metal dönüşüm bir sonraki sürüme yazılır.

---

## 8. Teknik kurallar

- **Kod yeri:** `<style id="v71">` ve "v71 BAŞLA … v71 SON" JS bloğu.
  - **Yeni `!important` yok.** Mevcut `#stage#stage#stage …!important` kuralları gerekiyorsa **yerinde düzenlenir**; ezmek için daha uzun seçici yarışı yapılmaz.
- **Doku ve sprite:** `--grain` (≤ 4 KB) ve vida/LED/mandal sprite'ı (≤ 3 KB) tek seferlik data URI.
  - Karede bir tuval çizimi yok.
  - Büyük yüzeylerde `filter` ve `backdrop-filter` yok (telefon performansı).
- **Katman sırası (her metal yüzey):**
  1. renk geçişi;
  2. lamba/ay yansıması;
  3. fırça izi;
  4. pah gölgeleri.

  Vida ve plakalar ayrı öğeler (yalancı öğe ya da `<i>`).
- **Lamba bağlantısı:**
  - `S.set.lamp` değişince kökte bir sınıf (`.lampoff71`) açılır; sıcak katmanlar `opacity` ile 400 ms'de söner.
  - Yeni kayıt alanı yok.
- **Piksel ölçek:** vida/LED/mandal boyutları `--apx` ile hesaplanır; telefonda da tam sayı cihaz pikseline oturur (`apx62`).
- **RM:** yansıma geçişi ve LED nefesi kapalı, lamba geçişi anında.
- **Temalar:** §3.6 eşleme tablosu. Her `html[data-th]` ve Altın seri için ek bir satırla eklenir.
- **Erişilebilirlik:**
  - Kazıma yazılar dekoratif değildir: okunurluk ölçülür.
  - Odak halkası (`:focus-visible`) her cep ve plakada 2 px altın.

---

## 9. Kabul ölçüleri (smoke'a eklenir, "3q) v71")

1. **Ölçüler aynı:**
   - `#mon` kutusu 1048×778.
   - `.swrap` ve ekran kutusu ±0 px.
   - `#list .tk` yüksekliği 72 (telefon 112).
   - `stkZones()` çıktısı v70 ile birebir aynı.
2. **Kontrast (her tema + Altın seri):**
   - Monitör / oda ≥ 2:1.
   - Kazıma yazı ≥ 3:1.
   - Katalog plakası yazısı ≥ 4,5 (her katalog rengi).
   - Coin satırı metni ≥ 4,5.
3. **Doku ve sprite:** `--grain` ≤ 4 KB, sprite ≤ 3 KB. Metal yüzeylerde sonsuz animasyon yok (yalnız LED nefesi; RM'de o da yok).
4. **Vidalar:**
   - Monitörde 4, rafta 4, her açık katalog plakasında 2.
   - Oluk açıları en az 3 farklı değer.
   - Hiçbiri sticker bölgesi içinde değil.
5. **Lamba:**
   - `S.set.lamp=0` → sıcak katman opaklığı 0 (500 ms içinde).
   - Açınca geri gelir.
   - RM'de geçiş süresi 0.
6. **Onarım yansıması:** `S.fix` 0→1'de bir kez oynar, ikinci kez oynamaz. RM'de oynamaz.
7. **Kalıntı yok:**
   - `.kh68` içinde "Katalog N" metni yok.
   - `#list .tk.on::before` görünmez.
   - Katalog plakası metninde " · " yok.
8. **Uyumluluk:** v68 `--kc` testi, v69 fizik testleri, v70 ağırlık/yarıçap/`.pri70` testleri geçer.
   - Yarıçap testi: plaka 3, cep 6, ekran yuvası 10 → hepsi ≤ 12, uyumlu.
9. **Diğer:** TR/EN ve telefon yatayında taşma yok. Konsol temiz.

### 9.1 "Hazır kalıp" öz denetimi (tasarımcı, ekran görüntüsüyle)
Her biri için "evet/hayır" ve gerekçe `docs/tasarim/v71-tasarim.md`'ye yazılır:
- **Malzeme:** ekran görüntüsünü siyah-beyaza çevirince monitör ve raf hâlâ "metal" mi okunuyor? Renk değil, ışık ve pah taşıyor mu?
- **Işık:** ışık yönü sahneyle tutarlı mı (sol alt sıcak, sağ soğuk)? Lamba kapalı ekranda fark görülüyor mu?
- **Tekdüzelik:** aynı yarıçap ya da aynı gölge birden fazla malzemede tekrar ediyor mu?
- **Yazı:** her başlığın üstünde büyük harfli bir göz etiketi var mı? Orta noktalı meta dizesi kaldı mı?
- **Tek akılda kalan şey:** yansıma mı? Dikkat başka bir süse kayıyor mu?
- **Eksiltme:** "aynadan önce bir aksesuarı çıkar": son ekran görüntüsünden bir süs kaldırıldı mı, hangisi?

---

## 10. Ekran seti ve belgeler

- **`docs/tasarim/v71-ekran/`:**
  - Masa ana ekran: lamba açık ve lamba kapalı.
  - Boss.
  - Mağaza sayfası.
  - Açılış kartı.
  - Her tema (6 + varsayılan + Altın seri) için monitör ve raf kırpması.
  - Telefon ana ekran.
  - `once-sonra.png`: v70 ile v71 yan yana; monitör çenesi ve 3 coin cebi 2× yakın plan.
- **Belgeler:**
  - `docs/tasarim/v71-tasarim.md`: kararlar, sapmalar, §9.1 öz denetimi.
  - CLAUDE.md'ye v71 satırı.
  - `docs/kod-haritasi.md` v71 bölümü.
  - `ofis/karar-gunlugu.md` girdisi.

---

## 11. ONAY soruları (cevap gelmezse varsayılan uygulanır)

1. **Monitör malzemesi:**
   - **Varsayılan:** tema renginde anodize alüminyum (tema sistemi çalışmaya devam eder).
   - **Alternatif:** temadan bağımsız sabit koyu titanyum/gunmetal; tema yalnız LED ve plaka rengini değiştirir.
2. **Vidalar görünsün mü?**
   - **Varsayılan:** evet (monitör 4, raf 4, plaka 2).
   - **Alternatif:** yalnız monitörde.
3. **Masaya düşen kâğıt katalog:**
   - **Varsayılan:** kâğıt kalır (metal/kâğıt karşıtlığı).
   - **Alternatif:** küçük metal bir dosya kutusu.
4. **Model plakası "TI-70 · s/n":**
   - **Varsayılan:** 1. prestijden sonra görünür.
   - **Alternatif:** hiç olmasın.
5. **Sağ panel:**
   - **Varsayılan:** yalnız zemin ve pah uyumu.
   - **Alternatif:** bu sürümde tam metal dönüşüm (iş büyür).

---

## 12. Çalışma sırası

1. **Örnek kırpma:** önce bir tasarım plakası. Monitörün sol üst köşesinden 400×300 px ve iki coin cebi tek başına bir HTML'de yapılır; 2× ekran görüntüsü alınır.
2. **Öz denetim:** §9.1 öz denetimi bu kırpma üzerinde yapılır, kalıp kokan ne varsa değiştirilir.
3. **Uygulama:** monitör → raf → katalog plakası → coin cebi → sekmeler → Mağaza → açılış kartı → temalar → lamba bağlantısı.
4. **Test:** her adımda QUICK smoke. Sonunda tam smoke + ekran seti.
5. **Kayıt:** `araclar/surum.sh` (smoke geçmeden kaydetmez).
