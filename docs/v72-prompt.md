# v72 şartnamesi: coin kataloğu baştan (sekmeli tepsi, katalog başına renk teması, geniş sol panel)

> Kullanıcı (2026-12-06): "coin kataloğunun görüntüsü görsel olarak çok kötü olmuş. Coinler katalog hâlinde üstüne tıklandığı zaman liste hâlinde açılıp kapanamasın.
> Sağdaki pencere küçülsün, soldaki coin kataloğu için. Ayrı uğraş ve prompt ver. Her kataloğun farklı renk teması olsun."

Bu belge yalnız **sol coin kataloğunu** ve ona yer açmak için **sağ Yükseltmeler panelinin daralmasını** kapsar.
Uygulama ayrı bir oturumda bu belgeye göre yapılır ("uygula" denince). Cevap gelmeyen ONAY soruları §12'deki varsayılanla uygulanır.

---

## 0. Kapsam

**Değişecek:**
- Sol paneldeki coin listesinin yapısı: akordeon kalkar, yerine **sekmeli katalog tepsisi** gelir.
- Coin kartının anatomisi: ikon, ad, fiyat, seviye, yıldız, boss ve kilit durumları.
- Her katalog için ayrı renk teması (tepsi, kart, vurgu, seviye noktaları).
- Sol ve sağ panelin genişliği: sol genişler, sağ daralır.
- Sağ Yükseltmeler kartlarının iç düzeni (daralan genişliğe sığması için).

**Değişmeyecek:**
- Monitörün ölçüsü 1048×778 (kasa 1258×934); masa büyümez (kullanıcı kuralı, v68).
- Kayıt: anahtar `trading-idle-save`, sürüm 53, yeni kayıt alanı **yok**. Seçili katalog `G.ci`'den türetilir, kaydedilmez.
- Ekonomi, fiyatlar, eşikler, `calculateTradeResult`.
- v71 metal dili (raf, bakiye ekranı, vidalar). Yeni tepsi bu rafın **içine oturur**.
- Coinler/Mağaza sekmeleri (`#tabs68`) ve Mağaza sayfası.
- v69 kâğıt katalog düşüşü (yeni katalog açılınca masaya düşen piksel kâğıt). Yalnız düştükten sonra hedefi yeni sekme olur.
- Kedi, Bobby, robotlar, müzik, siren.

---

## 1. Bugünkü durum: neden kötü (ekran görüntüsüyle doğrulandı)

Kaynak: `docs/tasarim/v71-ekran/yakin-raf.png`, `masa-lamba-acik.png`, `telefon.png`.

1. **Akordeon:**
   - Katalog plakasına tıklanınca altındaki 5 coin açılır ya da kapanır (`G.kc68`, `kOpen68`, `#list [data-kh]` tıklaması).
   - Oyuncu yanlışlıkla kataloğu kapatıyor, seçili coin gözden kayboluyor.
   - Birden çok katalog açıkken liste kayıyor (masada 540 px'e 2 katalog sığmıyor), boss satırı alttan kesiliyor (`Meteor $200K` yarım görünüyor).
2. **Plaka şişkin:** v71 katalog plakası (`.kh68`, 77 px) bir coin kartı kadar yer kaplıyor ama tek bir bilgi taşıyor (ikram adı + yıldız sayacı). Kilitli 3 plaka art arda 3 × 65 px boş metal demek.
3. **Kartlar birbirinin aynısı:**
   - Beş coin kartı da aynı koyu cep. Katalog rengi yalnız plakada; aşağı inince hangi katalogda olduğun anlaşılmıyor.
   - Seçili kart katalog renginin %20'siyle "çamur kahve" oluyor (Ember kartı).
4. **Metin üç katlı ve sıkışık:**
   - Ad, fiyat ve "Lv 0/9" alt alta. 286 px genişlikte 92 px yazıya kalıyor.
   - Seviye çubuğu 4 px, yıldızlar çerçevesiz 16 px boş anahat. Kazanılmış yıldızla kazanılmamış ayırt edilmiyor.
5. **Kilitli kartlar:** "Kilitli" yazısı ve kilit. Hangi coinin geleceği, ne kadar kaldığı yalnız sıradaki kartta var. Gerisi aynı tekrar.
6. **Boss kartı:** koyu kırmızı zemin + "BOSS" çipi. Tehlike hissi yok, sadece renk değişmiş.
7. **Telefon:** sol panel 128 px (sahne birimi). Yalnız 1,5 kart görünüyor, plaka bir kartın yerini yiyor.

---

## 2. Yön: "Katalog tepsisi" — klasör ayracı + renkli eloksal tepsi

### 2.1 Fikir
Rafın içinde bir **dosya dolabı çekmecesi** düşün. Üstte dört **ayraç sekmesi** (1–4), her biri kendi kataloğunun renginde.
Bir sekmeye basınca o kataloğun **renkli tepsisi** öne gelir. Tepside 5 coin kartı ve (varsa) ikram kartı **sabit** durur. Hiçbir şey açılıp kapanmaz, kaydırma gerekmez.

### 2.2 Tek akılda kalan şey
**Kataloğun rengi tepsinin tamamına sinmiş olması.** Meteor kataloğu sıcak pirinç, Magnetar soğuk turkuaz, Kara Delik derin mor, Big Bang kızıl pembe.
Oyuncu ekrana bakınca hangi katalogda olduğunu renkten bilir.

### 2.3 Neyi yapmayacağız
- Akordeon, açılır/kapanır başlık, "+/−" mandalı.
- Katalog başına ayrı kaydırma, iç içe kaydırma.
- Gökkuşağı: bir tepside yalnız **o kataloğun** rengi, diğer kataloglar yalnız sekmelerde.
- Soluk renk, glow, neon, emoji, kalın kontur, oyuncak buton (CLAUDE.md).
- Kart başına farklı arka plan resmi ya da desen. Doku tepside bir kez; kartlar sade.

---

## 3. Yerleşim ve ölçüler

### 3.1 Masa (1920×1080 sahne)

| Öğe | Bugün (x, genişlik) | v72 |
|---|---|---|
| `#left` (bakiye + sekmeler + liste + mama) | 12, 286 | 12, **340** |
| Monitör `#mon` | 331, 1258 | **385**, 1258 (ölçü aynı, 54 px sağa) |
| `#right` (`#ic68` + `#up68`) | 1622, 286 | **1676, 232** |
| Sol/sağ panel – monitör aralığı | 33 / 33 | 33 / 33 |

- **Masa sahnesi (lamba, mama dağıtıcısı, kap, kedi, ay penceresi) monitörle birlikte kayar mı?**
  - Varsayılan: **lamba ve mama dağıtıcısı monitöre bağlı olarak 54 px sağa kayar**, kedi ve kap yerinde kalır.
  - Kedi 1730–1910 aralığında, sağ panelin altında durur. Sağ panel daraldığı için kedinin üstü açılır, çakışma yok.
  - v69 fizik cisimleri konumları DOM'dan okur. Masa zemini çizgisi aynı y'de.
  - Smoke'ta "paket masada uyur" ve "katalog masada" testleri aynen geçmeli.
- **Neden 54?** Liste içi 316 px kart genişliği, 48 px ikon + 2 satır metin + sağda yıldız sütunu için en küçük rahat ölçü. 232 px sağ panel ise Yükseltmeler kartının sığabileceği en dar ölçü (§8).
- `fit68` masa düzenini bu sayılarla hesaplar. 1920×1080'de boşluk kalmaz, taşma olmaz.

### 3.2 Sol panel dikey bütçe (masa)
- Bakiye paneli `#cashp`: 124 px, aynı. Coinler/Mağaza `#tabs68`: 41 px, aynı.
- **Liste alanı:** bugün 540 px. v72'de içinde:

  | Parça | Yükseklik |
  |---|---|
  | Katalog ayraç sekmeleri (`.kt72`) | 40 |
  | Tepsi başlık şeridi (`.th72`) | 30 |
  | 5 coin kartı (`.cc72`) | 5 × 76 + 4 × 6 boşluk = 404 |
  | İkram kartı (yalnız son katalogda, boss açılınca) | 64 + 6 |
  | **Toplam** | **544** |

  - 544 > 540 olduğundan iki seçenek var.
  - Varsayılan: ikram kartı görünürken coin kartları **72 px**'e iner. Toplam 524 olur, kaydırma yok.
  - Diğer seçenek: ikram kartı tepsinin altında, mama panelinin üstünde ayrı bir şeritte durur.
- **Kural:** masada **kaydırma yok**. Seçili kataloğun 5 coini ve ikramı her zaman tam görünür.

### 3.3 Telefon yatay (iPhone 13 yatay, sahne birimi; v63 telefon ölçeği)
- `#left`: 128 → **150**. `#right`: 128 → **106**. Monitör 22 birim sağa kayar.
- Sekmeler 4 × (en az 44 ekran px dokunma alanı). Sekmede yalnız numara.
- Tepside kartlar 2 satır (ad + fiyat), seviye noktaları adın yanında. **Kaydırma serbest**, ama seçili kart her zaman görünür alana kaydırılır (`scrollIntoView({block:'nearest'})`).
- Tepsi başlık şeridi telefonda gizli; katalog adı sekmenin `aria-label`'ında.

---

## 4. Katalog ayraç sekmeleri (`.kt72`, akordeonun yerine)

- **Yapı:** `role="tablist"`, her sekme `role="tab"`, `aria-selected`, `aria-controls="tray72"`. Klavyede ←/→ sekmeler arası, Enter/Boşluk seçer.
- **Görünüm:**
  - Dosya ayracı biçimi: 4 sekme yan yana, her biri `(liste genişliği − 3×4) / 4` geniş, 40 px yüksek.
  - Üst köşeler 6 px yuvarlak, alt köşeler düz.
  - Seçili sekme tepsiyle **birleşir**: aynı renk, alt kenarı yok, 3 px daha yüksek.
- **Sekme içeriği:**
  - Sol: büyük kazınmış numara (18 px, 600).
  - Sağ: kataloğun boss'unun 16 px piksel simgesi (Meteor taşı, Magnetar yıldızı, Kara Delik halkası, Big Bang patlaması; 8×8 sanat pikseli × 2).
  - Hatıra kataloğunda numaranın üstünde mor "H" pulu (v71 `.kk68`).
- **Durumlar:**

  | Durum | Görünüm | Tıklanınca |
  |---|---|---|
  | Seçili | Katalog rengi (`--kt-acc`), yazı `--kt-ink`, tepsiyle birleşik | — |
  | Açık, seçili değil | Katalog renginin koyu tonu (`--kt-1`), yazı `#EEF1FA`, 2 px aşağıda | O katalog seçilir |
  | Koşuda açık ama henüz kâğıt katalog alınmamış (`S.cat66`/`S.co`) | Çelik + kilit, numara görünür | Toast: "Önce bu kataloğu aç" |
  | Prestij gerekir (`k > S.pr`) | Çelik + kilit, numara yok | Toast: "Prestij N gerekir" |

- **Seçim kuralı:**
  - Seçili katalog = seçili coinin kataloğu (`COINS[G.ci].cat`).
  - Sekmeye basmak, o kataloğun **son seçilen** (yoksa ilk açık) coinini seçer ve grafiği o coine geçirir.
  - Tur sürerken (`G.st==='active'`) katalog değişmez; sekme hafifçe sallanır ve toast çıkar: "Tur bitince değiştirebilirsin". Bugünkü coin seçme kuralıyla aynı.
- **Yeni katalog açılınca:** v69 kâğıt katalog masaya düşer. Tıklanınca kâğıt **yeni sekmenin konumuna** süzülür (`target:()=>$('.kt72[data-k="N"]')`), sekme bir kez 400 ms "basılır" (RM'de yok).
- **Kalkan:** katalog plakası `.kh68`, akordeon (`G.kc68`, `kOpen68`, `#list [data-kh]` yakalayıcısı), `.kc68` mandal, `.kn71`. v70/v71 smoke testlerinden `.kh68`'e bakanlar `.kt72`/`.tray72`'ye taşınır (§10).

---

## 5. Tepsi (`#tray72`)

- **Malzeme:** kataloğun renginde **eloksal metal**. v71 dilinin devamı: renkli zemin + gri fırça izi (`--brush71`, overlay, %60) + üstte parlak kenar + altta koyulaşma (`--sheen71`). Köşe yarıçapı 8 (üst sol köşe, seçili sekme ilk sekmeyse 0).
- **İç oluk:** kartlar tepsinin içine 2 px gömülü, oluk rengi `--kt-g`.
- **Başlık şeridi `.th72` (30 px, masa):**
  - Sol: katalog adı, boss adıyla. "Meteor Kataloğu" / "Meteor Catalog". 13 px, 600, büyük harf değil.
  - Sağ: iki yıldız sayacı, sarı ★ 3/5 ve mavi ★ 1/5. Koyu küçük çiplerde, renkli yıldız + beyaz sayı.
  - Orta nokta (" · ") ve "KATALOG N" göz etiketi **yok**.
- **Katalog değişince:** tepsi 160 ms'de yeni renge geçer (`background-color` geçişi). Kartlar 120 ms soldan 8 px kayarak gelir, aralarında 20 ms gecikme. RM'de anında.

---

## 6. Coin kartı (`.cc72`)

### 6.1 Anatomi (masa, 316 × 76)
```
┌──────────────────────────────────────────────┐
│ (ikon 48)  Ember                 ★ ★        │  ← ad 16/600, sağda iki yıldız (16 px, dolu/boş)
│  soket     $ 100     ▪▪▪▫▫▫▫▫▫  3/9          │  ← fiyat 15/600 tabular, 9 seviye noktası + sayı
└──────────────────────────────────────────────┘
```
- **İkon soketi:** coin ikonu (`ICONS[i]`, 48 px) içe gömülü yuvarlak bir yuvada. Yuvanın kenarı `--kt-acc` %55, iç gölge 2 px.
- **Ad:** `#EEF1FA`, 16 px, 600, tek satır, taşarsa üç nokta.
- **Fiyat:**
  - `$` işareti ikincil renk (`#A9B3D1`), sayı `--kt-price`, 15 px, 600, `tabular-nums`.
  - Fiyat rengi her katalogda kendi tonunda; K1'de altın `#FFB627`.
- **Seviye:**
  - 9 nokta, her biri 6×6, aralık 2 px, köşe 1 px. Dolu `--kt-bar`, boş `rgba(255,255,255,.10)`.
  - Sağında "3/9" (12 px, ikincil). Tam seviyede (9/9) noktaların yerine altın şerit + "EN ÜST".
  - Bugünkü 4 px çubuk ve "Lv 0/9" metni **kalkar**.
- **Yıldızlar:**
  - Sağ üstte, 16 px, iki tane. Sarı (`JPT` eşiği) `#FFD23F`, mavi (`JPV`) `#6FA8FF`.
  - Kazanılmış: dolu + 1 px koyu kontur. Kazanılmamış: koyu dolgu `rgba(0,0,0,.28)` + `rgba(255,255,255,.22)` kontur.
  - Boş anahat (bugünkü) **yok**.
  - K1'de sarı yıldız pirinç zeminde kaybolmasın diye yıldızlar 22×22 koyu çipte durur. Dört katalogda da aynı çip, tutarlılık için.
- **Tıklama alanı:** kartın tamamı. `role="button"`, `aria-pressed` seçiliyse, `aria-label` = "Ember, $100, seviye 3/9, sarı yıldız var, mavi yok".

### 6.2 Durumlar

| Durum | Görünüm |
|---|---|
| **Normal** | Zemin `--kt-pocket` (koyu, kataloğun renk ailesinden), içe basık gölge (`inset 0 2px 3px`) |
| **Fare üstünde** | Zemin 1 kademe açık (`--kt-pocket-hv`), imleç el |
| **Seçili** | Zemin `--kt-on` (koyu ama doygun), solda 4 px `--kt-acc` dil (kartın içinde, `::after` değil gerçek öğe), kart 1 px kalkar, dış gölge. Bugünkü "çamur kahve" yok: `--kt-on` her katalog için elle seçilmiş (§7) |
| **Paran yetmiyor** (seviye alınamaz, bugün `.poor`) | Fiyat `#FF8A95`; kart değişmez |
| **Sıradaki kilitli** (`nx`) | İkon yerine kilit soketi; ad yerine "Sıradaki: ???" + ilerleme çubuğu (6 px, `--kt-bar`) + "%42" + "~3 dk" (v66 `eta66`) |
| **Uzak kilitli** | Koyu kapak (`--kt-lock`, opak, soluk değil), ortada kilit 20 px + "Kilitli". Bilgi tekrarı yok, yükseklik aynı |
| **Boss** | Solda 6 px uyarı şeridi (45° sarı-siyah değil, `#FF5A6A` / `--kt-pocket` çapraz çizgi, 4 px aralık). Adın yanında "BOSS" küçük çip (`#FF5A6A`, yazı `#2A0516`). Zemin aynı katalog cebi; kırmızı zemin **yok** |
| **Boss + kilitli** | Uyarı şeridi kapağın üstünde de görünür (boss'un nerede olduğu baştan bilinir) |
| **Hatıra** (`k < S.pr`) | Kart aynı; fiyatın yanında küçük mor "H" (v64 Hatıra ×0,5 bilgisi tooltip'te) |

### 6.3 İkram kartı (`.ik72`)
- Yalnız son açık katalogda, boss açıldıktan sonra. Tepsinin en altında, 64 px.
- **Görünüm:**
  - Krem kâğıt etiket (`#F4E6C8` zemin, `#3A2A10` yazı), tepsiye iki piksel vidayla tutturulmuş.
  - Solda ikram simgesi (`FOODSVG` ya da v65 çizimleri), ortada ad ve fiyat.
  - Sağda tek dolu birincil düğme "AL" (`.pri70` kuralına dahil).
- **Durumlar** (bugünkü 3 durum korunur):
  - İlerleme çubuğu ve "~X dk".
  - "AL".
  - "Çuvalı kedinin kabına sürükle".

---

## 7. Katalog renk temaları (`--kt-*` belirteçleri)

Her tema tepsiye `data-k="0..3"` ile bağlanır. Renkler elle seçildi; `color-mix` ile türetme yok (türetme "çamur kahve" sorununu yarattı).
Kontrast şartı: kart metni (`#EEF1FA`) / `--kt-pocket` ≥ 7; ikincil (`#A9B3D1`) / `--kt-pocket` ≥ 4,5; sekme yazısı / sekme zemini ≥ 4,5; fiyat / cep ≥ 4,5.

| Belirteç | K1 **Meteor** (pirinç) | K2 **Magnetar** (turkuaz) | K3 **Kara Delik** (mor) | K4 **Big Bang** (kızıl pembe) |
|---|---|---|---|---|
| `--kt-acc` (vurgu, seçili sekme) | `#FFB627` | `#2EC5E8` | `#9B8CFF` | `#FF5FA2` |
| `--kt-ink` (vurgu üstü yazı) | `#1E1300` | `#03202A` | `#120C33` | `#2A0516` |
| `--kt-0` (tepsi üst) | `#8A6418` | `#16708A` | `#4B3CA8` | `#9A2E62` |
| `--kt-1` (tepsi alt, pasif sekme) | `#5A400C` | `#0D4A5C` | `#2E2470` | `#651B40` |
| `--kt-g` (oluk) | `#2A1E08` | `#06242E` | `#171238` | `#300C1F` |
| `--kt-pocket` (kart) | `#2B2010` | `#0B2630` | `#1B1640` | `#2E1020` |
| `--kt-pocket-hv` | `#36290F` | `#0F3140` | `#241D52` | `#3A1529` |
| `--kt-on` (seçili kart) | `#4A3612` | `#0F4052` | `#30276E` | `#521A38` |
| `--kt-bar` (seviye, ilerleme) | `#FFB627` | `#2EC5E8` | `#9B8CFF` | `#FF5FA2` |
| `--kt-price` (fiyat) | `#FFB627` | `#7FE0F5` | `#C3B9FF` | `#FF9CC6` |
| `--kt-lock` (uzak kilit kapağı) | `#3A3222` | `#1F3540` | `#2A2648` | `#3A2230` |
| Boss simgesi | Meteor taşı | Magnetar yıldızı | Kara delik halkası | Patlama |

- K3 vurgusu `#7B6CFF` yerine `#9B8CFF`: koyu mor tepside sekme yazısı ve seviye noktaları okunsun diye.
- `CATC` dizisi (v68) **silinmez**. Prestij Merkezi ve kâğıt katalog onu kullanıyor. `CATC[k][0]` = `--kt-acc` olacak şekilde K3 değeri güncellenir; Prestij Merkezi ekran görüntüsünde fark kontrol edilir.
- **Altın seri / kullanıcı tema rengi (`data-th`):** katalog temaları kullanıcı temasından **bağımsız**. Kullanıcı tema rengi raf ve monitörde kalır, tepsi kataloğun rengindedir. Tepsi raf içinde ayrı bir parça olduğu için çatışmaz. Her `data-th` için ekran görüntüsü alınır.

---

## 8. Sağ panel daralır (`#right` 286 → 232)

- **`#ic68`** (başarım, Pati Merkezi, ayar düğmeleri): düğmeler 64 → 56 px, sağa yaslı.
- **`#up68`** (3 kart, v71b metal, 4 vida): genişlik 232. Kart iç düzeni:

  ```
  ┌──────────────────────────────┐
  │ (ikon 36)  Analiz       $5,6 │   ← ad 15/600 tek satır, fiyat çipi sağda (en az 56 px)
  │            Sv 0/3 ▪▫▫        │   ← seviye 3 nokta (Volatilite: Analiz Sv 2 ister → 2. satır sarı, 12 px, 2 satıra kırılabilir)
  └──────────────────────────────┘
  ```

  - Kart yüksekliği 94 → 84. Başlık "YÜKSELTMELER" aynı (kazıma).
  - **Ad kesilmez:** "Volatilite", "Kaldıraç", "Analysis", "Volatility", "Leverage" 15 px'te 232 − 2×10 − 36 − 10 − 56 = 110 px'e sığmalı. Sığmazsa fiyat çipi ikinci satıra iner (kart aynı yükseklik).
  - smoke v71b "kart adı kesilmez" testi geçmeli.
- **Telefon:** `#right` 106. Kartta ikon + fiyat görünür, ad 12 px tek satır.

---

## 9. Teknik kurallar

- **Kod yeri:** "v72 BAŞLA … v72 SON" JS bloğu (v71'den sonra) ve `<style id="v72">` (`</head>` önü).
  - `renderSide` sarmalayıcısı yeniden yazılır: v68'in akordeon sarmalayıcısı devre dışı kalır, kodda silinmeden bırakılabilir.
  - Tek bir `renderTray72()` sekmeleri, başlığı, 5 kartı ve ikramı **tek seferde** üretir.
  - Önbellek anahtarı v68'deki gibi (değişmeyen durumda DOM'a dokunma).
- **`!important`:** yeni CSS'te yok. Eski `#stage#stage#stage #list .tk…!important` kuralları yeni kartları etkilemesin diye kartlar **yeni sınıf** kullanır (`.cc72`, `.tk` değil). Eski `.tk` kuralları silinmez (Mağaza ve başka yerler kullanıyor olabilir; `grep -n "\.tk"` ile kontrol).
- **Tıklama:**
  - `#list` tıklayıcısı (`data-i`, `data-food`) aynı veri öznitelikleriyle çalışır. Yani `data-i` ve `data-food` yeni kartlarda da olmalı.
  - Mevcut akış (coin seç, seviye al, ikram al) değişmeden çalışır.
- **Panel genişlikleri:** tek yerde, CSS değişkenleriyle (`--lw72:340px; --rw72:232px`; telefon 150/106). `fit68` bunları okur. Sabit sayı dağıtılmaz.
- **v69 fizik:** monitöre bağlı nesnelerin (lamba, dağıtıcı, askı) x'i DOM'dan okunuyorsa kendiliğinden kayar. Sabit x varsa `--mx72` ofsetiyle düzeltilir. Askının sabitlendiği nokta lambayla birlikte kayar.
- **Sticker bölgeleri:** `stkZones()` monitör çerçevesinden hesaplanır, monitörle birlikte kayar. v63 "sticker yalnız çerçevede" testi geçmeli.
- **Metinler:** Türkçe + `I18N.en`:
  - "Meteor Kataloğu" → "Meteor Catalog" (4 tane).
  - "Sıradaki" → "Next".
  - "EN ÜST" → "MAX".
  - "Önce bu kataloğu aç" → "Open this catalog first".
  - "Tur bitince değiştirebilirsin" → "You can switch after the round".
  - "Prestij N gerekir" zaten var.
- **Erişilebilirlik:** sekmeler klavyeyle gezilir. Odak halkası 2 px `#FFB627`. Kartlar `button` ya da `role="button"` + `tabindex="0"`.
- **RM:** tepsi rengi geçişi, kart kayması ve sekme basılması yok.

---

## 10. Kabul ölçüleri (smoke'a eklenir, "3r) v72")

1. **Akordeon yok:**
   - `.kh68` öğesi yok.
   - Bir sekmeye iki kez basınca tepsi kapanmıyor (5 kart hâlâ görünür).
   - `#list` içinde aynı anda yalnız bir kataloğun kartları var.
2. **Sekme seçimi:**
   - Sekme 2'ye basınca `COINS[G.ci].cat===1` ve tepsi `data-k="1"`.
   - Tur sürerken sekme değişmiyor.
   - Kilitli sekme toast verir, seçim değişmez.
   - ←/→ klavye çalışır.
3. **Kaydırma yok (masa):** 5 kart + ikram görünürken `#list.scrollHeight <= clientHeight + 1`. Telefonda seçili kart görünür alanda.
4. **Ölçüler:**
   - `#mon` 1048×778 iç ekran ve kasa 1258×934 aynı; monitörün x'i 385 (±1).
   - `#left` 340, `#right` 232; telefonda 150/106.
   - Hiçbir öğe sahne dışına taşmıyor (1920×1080, 1440×900, 1024×640, 844×390, 667×375).
5. **Renk teması:** 4 katalogda tepsi `background-color` birbirinden farklı. `--kt-acc` değerleri §7 tablosuyla aynı.
6. **Kontrast** (her katalog × her `data-th`):

   | Metin / zemin | En az |
   |---|---|
   | Kart adı / cep | 7 |
   | İkincil / cep | 4,5 |
   | Fiyat / cep | 4,5 |
   | Sekme yazısı / sekme | 4,5 |
   | İkram yazısı / krem | 7 |

7. **Kart içeriği:**
   - Her açık kartta 9 seviye noktası, dolu sayısı `S.cl[i]`.
   - Kazanılmış yıldız dolu (`JPT/JPV` bitleri `S.js/S.ss`).
   - "Lv " metni yok.
   - Kartta " · " yok.
8. **Boss:** uyarı şeridi var. Zemin `--kt-pocket` (kırmızı zemin yok). "BOSS" çipi kontrastı ≥ 4,5.
9. **Sağ panel:** 3 kartta ad kesilmiyor (TR ve EN). Fiyat çipi tıklanabilir alan ≥ 44 ekran px (telefon).
10. **Uyumluluk:**
    - v69 fizik testleri: paket masada uyur, katalog masada, askı.
    - v63 sticker yalnız çerçevede.
    - v70 ağırlık / yarıçap / `.pri70` (en çok 1 dolu birincil, ikram "AL" dahil).
    - v71 vida, lamba ve yansıma testleri geçer.
    - v68 `--kc` renk testi `.kt72`'ye taşınır.
11. **Eski kayıt:** v53 kaydı açılır. Prestij 1–3 kayıtlarında Hatıra sekmeleri "H" pullu. Konsol temiz.

---

## 11. Ekran seti ve belgeler

- **`docs/tasarim/v72-ekran/`:**
  - Masa: K1, K2, K3, K4 seçili (4 ayrı görüntü), lamba açık.
  - Boss kartı yakın plan.
  - İkram kartı 3 durumu.
  - Kilitli sekme ve toast.
  - Sağ panel TR ve EN.
  - Her `data-th` teması için sol panel kırpması.
  - Telefon: K1 ve K3.
  - `once-sonra.png`: v71 ve v72 sol panel yan yana, 2×.
- **Belgeler:**
  - `docs/tasarim/v72-tasarim.md`: kararlar, sapmalar, kontrast tablosu (ölçülen değerlerle).
  - CLAUDE.md'ye v72 satırı.
  - `docs/kod-haritasi.md` v72 bölümü.
  - `ofis/karar-gunlugu.md` girdisi.

### 11.1 Öz denetim (tasarımcı, ekran görüntüsüyle; "evet/hayır + gerekçe" belgeye)
- Ekrana 1 saniye bakan biri hangi katalogda olduğunu **renkten** söyleyebiliyor mu?
- Seçili kart, diğer dört karttan ilk bakışta ayrılıyor mu (renk + dil + kalkma)? "Çamur" ton kaldı mı?
- Kazanılmış ve kazanılmamış yıldız siyah-beyaz görüntüde ayırt ediliyor mu?
- Boss kartı "tehlike" diyor mu, yoksa yalnız "kırmızı" mı?
- Tepsi, rafın metaliyle çatışıyor mu? İki farklı malzeme mi, yoksa bir dolabın parçaları mı görünüyor?
- **Eksiltme:** son ekran görüntüsünden bir süs çıkarıldı mı, hangisi?

---

## 12. ONAY soruları (cevap gelmezse varsayılan)

1. **"Sağdaki pencere"** Yükseltmeler paneli mi?
   - **Varsayılan: evet**, `#up68` ve üstündeki düğmeler 286 → 232 daralır.
   - Kastedilen odadaki **cam pencere** (şehir manzarası) ise o daraltılır, sağ panel aynı kalır. Sol panel yine 340 olur ve monitör yine 54 px kayar.
2. **Monitörün kayması:**
   - **Varsayılan:** monitör (ölçü aynı) ve monitöre bağlı lamba ile dağıtıcı 54 px sağa kayar.
   - Alternatif: monitör yerinde kalır, sol panel yalnız 310'a genişler (aralıktaki 24 px). Bu durumda kart 286 px'te kalır, ikon 40 px olur.
3. **Sekme seçimi grafiği değiştirsin mi?**
   - **Varsayılan: evet**, sekmeye basmak o kataloğun son coinini seçer.
   - Alternatif: sekme yalnız tepsiyi gösterir, grafik bir karta basılana kadar eski coinde kalır. Bu durumda tepsi rengi ile grafikteki coin farklı kataloglardan olabilir.
4. **İkram kartı:** **varsayılan** tepsinin içinde en altta (coin kartları 72 px'e iner); alternatif ayrı şerit.
5. **Katalog adı:** **varsayılan** boss adıyla ("Meteor Kataloğu"); alternatif ikram adıyla ("Taze Su kataloğu", bugünkü plaka gibi).
6. **K3 vurgusu** `#7B6CFF` → `#9B8CFF`; Prestij Merkezi'nde de değişir. **Varsayılan: evet.**

---

## 13. Çalışma sırası

1. Yedek (`scratchpad/index.pre72.html`). Ekran görüntüsü: önce.
2. Panel genişlikleri + monitör kayması + fizik/sticker kontrolü. Smoke QUICK.
3. Tepsi + sekmeler + kart (K1), sonra 4 tema. Kontrast ölçümü.
4. Durumlar: seçili, kilitli, sıradaki, boss, Hatıra, ikram. Telefon.
5. Sağ panel kart düzeni (TR/EN).
6. Akordeon ve plaka kalıntılarını temizle; v68/v70/v71 testlerini taşı. "3r) v72" testleri.
7. Ekran seti, öz denetim, belgeler.
8. `araclar/surum.sh` (tam smoke) ile kayıt.
