# v72 şartnamesi: coin kataloğu baştan (sabit, alt alta katalog tepsileri, katalog başına renk teması) + oda penceresi

> Kullanıcı (2026-12-06): "coin kataloğunun görüntüsü görsel olarak çok kötü olmuş. Coinler katalog hâlinde üstüne tıklandığı zaman liste hâlinde açılıp kapanamasın.
> Sağdaki pencere küçülsün. Her kataloğun farklı renk teması olsun."
>
> **Cevaplanan sorular (kullanıcı, 2026-12-06), bu belge bunlara göre yazıldı:**
> 1. "Sağdaki pencere" = **odadaki cam pencere** (şehir manzarası ve ay), Yükseltmeler paneli değil.
> 2. **Hiçbir şey genişlemez:** sol panel, sağ panel ve monitör bugünkü boyutta ve yerde kalır.
> 3. Katalog başlığı **tıklanmaz**, açılıp kapanmaz. **Açılmamış kataloglar hiç görünmez**; kilitli katalog kutusu yok.
> 4. Birden çok katalog açıksa **alt alta, hepsi açık**, liste kaydırılır.
> 5. İkram kartı tepsinin içinde, en altta.
> 6. Katalog adı **boss adıyla**: Meteor / Magnetar / Kara Delik / Big Bang Kataloğu.
> 7. Renkler: **pirinç / turkuaz / mor / kızıl pembe** (mor biraz açılır).
> 8. Pencere **dikeyde kısalır**, yalnız üst kısmı görünür (gökyüzü ve ay; şehir siluetinin tepesi).

> 9. **Referans görsel** (kullanıcı 12-06, başka bir idle oyunun ekranı): sol listede katalog **kendi renginde tek bir çerçeve**. Başlık çerçevenin üst kısmı, kartlar çerçevenin içinde alt alta. Kartta ikon solda, ad + yıldız, fiyat, seviye + çubuk. Bir sonraki katalog aşağıda kendi başlığıyla başlar (§1.1).

Uygulama "uygula" denince bu belgeye göre yapılır.

---

## 0. Kapsam

**Değişecek:**
- Sol coin listesi (`#list`): akordeon kalkar. Açık her katalog kendi renginde **sabit bir tepsi** olur, tepsiler alt alta dizilir.
- Coin kartı anatomisi: ikon, ad, fiyat, seviye, yıldız, boss, kilit, Hatıra.
- Katalog başına renk teması (tepsi, kart, vurgu, seviye, fiyat).
- Odadaki cam pencere: dikeyde kısalır.

**Değişmeyecek:**
- Bütün panel ve monitör ölçüleri ve yerleri: `#left` 286, `#right` 286, `#mon` 1258×934 kasa / 1048×778 ekran; masa ve telefon ölçüleri.
- Kayıt (anahtar `trading-idle-save`, sürüm 53). Yeni kayıt alanı yok.
- Ekonomi, fiyatlar, işlem formülü.
- Sağ Yükseltmeler paneli (v71b metal), Coinler/Mağaza sekmeleri, Mağaza sayfası.
- v71 metal raf, bakiye ekranı, vidalar. Tepsiler rafın içindeki oluğa oturur.
- v69 kâğıt katalog düşüşü. Kâğıt tıklanınca yeni tepsinin başlığına süzülür.
- Kedi, Bobby, lamba, mama dağıtıcısı, masa fiziği, sticker bölgeleri.

---

## 1. Bugünkü durum: neden kötü (ekran görüntüsüyle doğrulandı)

Kaynak: `docs/tasarim/v71-ekran/yakin-raf.png`, `masa-lamba-acik.png`, `telefon.png`.

1. **Akordeon:** plakaya tıklayınca 5 coin açılıp kapanıyor (`G.kc68`, `kOpen68`, `#list [data-kh]` yakalayıcısı). Oyuncu yanlışlıkla kapatıyor, seçili coin gözden kayboluyor.
2. **Kilitli plakalar yer yiyor:** prestij gerektiren 3 katalog "Kilitli · Prestij gerekir" plakası olarak 3 × 65 px yer kaplıyor; bilgi değeri yok.
3. **Plaka şişkin:** v71 katalog plakası (`.kh68`, 77 px) bir coin kartı kadar yüksek ama tek bilgi taşıyor. Üstelik plakada ikram adı yazıyor, kataloğun kendi adı yok.
4. **Kartlar birbirinin aynısı:** beş kart da aynı koyu cep, katalog rengi yalnız plakada. Kaydırınca hangi katalogda olduğun anlaşılmıyor. Seçili kart katalog renginin %20'siyle "çamur kahve" oluyor.
5. **Metin üç katlı:** ad, fiyat ve "Lv 0/9" alt alta. 4 px seviye çubuğu, boş anahat yıldızlar; kazanılmış yıldız ayırt edilmiyor.
6. **Boss:** koyu kırmızı zemin + "BOSS" çipi. Tehlike hissi yok, liste sonunda yarım görünüyor.
7. **Telefon:** plaka bir kartın yerini yiyor, ekranda 1,5 kart kalıyor.

### 1.1 Referans görselden alınanlar ve alınmayanlar
**Alınan düzen fikirleri:**
- **Katalog = tek renkli çerçeve.** Kataloğun rengi bütün kartların çevresini saran 8–10 px'lik bir kenar. Kartlar bu çerçevenin içine gömülü, koyu dolgulu.
- **Başlık çerçevenin parçası.** Ayrı bir düğme ya da plaka değil; çerçevenin üst kısmı genişler ve kataloğun adı orada **ortalı, iki satır** yazılır. Örnek: "Meteor" büyük, "Kataloğu" küçük.
- **Kart ritmi:**
  - Kartlar eşit yükseklikte, aralarında çerçeve renginde 6 px boşluk.
  - Sol tarafta büyük ikon.
  - Sağda üç kısa satır: ad + yıldız, fiyat, seviye + çubuk. Bilgi az, okuma hızlı.
- **Sonraki katalog** aşağıda kendi renkli başlığıyla başlar. Kaydırınca başlık görünür, iki katalog arasında net bir sınır var.
- **Seviye çubuğu** kalın ve renkli, "Lv 8" yazısının yanında. Ufak noktalar yerine okunur bir çubuk.

**Alınmayanlar** (kopya yasağı ve kendi dilimiz):
- O oyunun adı, kart çizimleri, ikonları, pikselli yazı tipi, ahşap masa ve renkleri.
- Kendi dilimiz korunur:
  - Inter yazı tipi.
  - v71 metal raf ve vidalar.
  - Bizim coin ikonları (`ICONS`).
  - Bizim 4 katalog rengi.
- Görsel kullanıcının sohbette paylaştığı bir ekran görüntüsü, repoda dosya olarak yok. Yalnız düzen referansıdır; oyuna hiçbir parçası girmez.

---

## 2. Yön: "Rafa dizilmiş renkli tepsiler"

### 2.1 Fikir
Metal rafın içinde, her açık katalog için **bir eloksal tepsi** var. Tepsiler alt alta, aralarında 10 px metal raf görünür.
Her tepsinin üst kenarında kataloğun adı kazınmış küçük bir **etiket şeridi** var. Etiket bir düğme değil, yalnız yazı.
Tepside 5 coin kartı ve son katalogda ikram kartı **her zaman açık** durur. Liste uzarsa raf kaydırılır.

### 2.2 Tek akılda kalan şey
**Rengin tepsinin tamamına sinmiş olması.** Meteor sıcak pirinç, Magnetar turkuaz, Kara Delik mor, Big Bang kızıl pembe.
Kaydırırken bile hangi kataloğun içinde olduğun renkten bilinir.

### 2.3 Neyi yapmayacağız
- Tıklanan başlık, "+/−" mandalı, açılır/kapanır animasyon.
- Henüz açılmamış katalog için kutu, plaka, kilit ya da "Prestij gerekir" yazısı.
  Bir katalog listede **yalnız açıldığında** belirir: koşuda erişilebilir (`k <= S.pr`) ve kâğıt katalog alınmış (`S.co[k]` / `kav68(k)`).
- Bir tepside birden çok renk. Kataloglar arası renk geçişi yalnız tepsi kenarlarında.
- Soluk renk, glow, neon, emoji, kalın kontur, oyuncak buton.
- Kart başına desen ya da resim. Doku tepside bir kez, kartlar sade.

---

## 3. Ölçüler (değişmez çerçeve içinde)

### 3.1 Masa (1920×1080)
- `#list`: x 12, genişlik 286, yükseklik 540. Aynı.
- **Tepsi:** liste genişliği − 2 × 6 = 274 px. İç dolgu 6 px, yani kart genişliği **262**.

| Parça | Yükseklik |
|---|---|
| Etiket şeridi `.th72` (ortalı iki satır) | 52 |
| Coin kartı `.cc72` | 5 × 82 + 4 × 6 aralık = 434 |
| İkram kartı (son katalogda, boss açılınca) | 60 + 6 |
| Tepsi alt dolgusu | 6 |
| **Tek katalog** | 52 + 434 + 6 + 12 (iç dolgu) = **504**; ikramla **570** |

- Tek katalog, ikram yokken **kaydırma yok** (504 < 540).
- İkram göründüğünde iki seçenek var:
  - Kartlar 76 px'e iner: 52 + 404 + 66 + 18 = 540, kaydırma yok.
  - Kartlar 82 px kalır, liste ikram kadar kayar ve ikram görünür alana kaydırılır.
  - Varsayılan: **76 px**.
- İki ya da daha çok katalog varsa liste kayar. Tepsiler arası 10 px raf.

### 3.2 Kaydırma kuralları
- Açılışta ve coin seçildiğinde seçili kart görünür alana gelir (`scrollIntoView({block:'nearest', behavior: RM?'auto':'smooth'})`).
- **Etiket şeridi yapışkan:** kaydırırken o an görünen tepsinin etiketi listenin tepesinde kalır (`position:sticky; top:0`). Oyuncu her an hangi katalogda olduğunu görür.
- Bugünkü sıralama korunur: Katalog 1 en üstte. Yeni katalog açılınca liste o tepsiye bir kez yumuşak kayar (RM'de anında).
- Kaydırma çubuğu ince (6 px), rengi o anki tepsinin koyu tonu; Firefox'ta `scrollbar-color`.

### 3.3 Telefon yatay (sahne birimi)
- `#list` aynı yerde, aynı ölçüde (128 birim).
- Kart 2 satır: üstte ad ve yıldızlar, altta fiyat ve seviye noktaları. İkon 56 birim.
- Etiket şeridi telefonda da yapışkan, 40 birim.
- Dokunma alanı: kart tam genişlik, en az 44 ekran px.

---

## 4. Tepsi (`.tr72`, her açık katalog için bir tane, `data-k="0..3"`)

- **Malzeme:** kataloğun renginde eloksal. v71 dilinin devamı:
  - Renkli zemin (`--kt-0` → `--kt-1` dikey geçiş).
  - Gri fırça izi `--brush71` (overlay, %55).
  - Üstte parlak kenar ve altta koyulaşma `--sheen71`.
  - Köşe 8 px.
  - Kenar: üst-sol 1 px açık, alt-sağ 1 px koyu.
- **Vidalar:** tepsinin dört köşesinde v71 piksel vidaları, 12 px (telefon 20). Oluk açıları farklı (`--scr71a..d`).
- **Çerçeve:** tepsinin kenarı 8 px katalog rengi (`--kt-0` → `--kt-1`). Kartlar bu çerçevenin içinde, aralarında 6 px çerçeve rengi görünür (referans görsel).
- **Etiket şeridi `.th72` (masa 52 px; referanstaki gibi ortalı iki satır):**
  - Üst satır: boss adı, 18 px, 600, ortalı. "Meteor", "Magnetar", "Kara Delik", "Big Bang".
  - Alt satır: "Kataloğu" (EN "Catalog"), 12 px, 500, ortalı.
  - İki yanda yıldız sayaçları ve boss simgesi (aşağıda).
  - Telefonda tek satır, 40 birim.
  - Sol kenar: kataloğun boss simgesi, 16 px (8×8 sanat pikseli × 2):

    | Katalog | Simge |
    |---|---|
    | Meteor | Kayalık taş |
    | Magnetar | Dikenli yıldız |
    | Kara Delik | Halka |
    | Big Bang | Patlama |

  - Ad ortada (yukarıdaki iki satır), renk `--kt-ink-l`. Büyük harf ya da göz etiketi yok.
  - Sağ kenar: sarı ★ 3/5 ve mavi ★ 1/5 sayacı, alt alta iki küçük koyu çip. Hatıra kataloğunda (`k < S.pr`) sayacın soluna mor "H" pulu.
  - Şerit **tıklanmaz**: `pointer-events` yalnız ipucu için açık, `cursor:default`, `role` yok, `button` değil. Fare üstüne gelince değişmez.
  - Yapışkan şerit zemini tepsiyle aynı renk ve dokuda, altında 1 px koyu çizgi.
- **İç oluk:** kartlar tepsiye 1 px gömülü. Oluk rengi `--kt-g`, iç gölge `inset 0 2px 3px rgba(0,0,0,.45)`.

---

## 5. Coin kartı (`.cc72`, masa 262 × 74)

### 5.1 Anatomi (masa kartı 74 → **82** px, 3 satır; 5 × 82 + 4 × 6 = 434)
```
┌─────────────────────────────────────────┐
│ (ikon 48)  Ember ★★                     │  ← ad 15/600 + hemen yanında iki küçük yıldız (12 px)
│  soket     $ 100                         │  ← fiyat 14/600 tabular
│            Lv 3  ███████░░░░░░          │  ← "Lv 3" 12 px + 6 px seviye çubuğu (--kt-bar), referanstaki gibi
└─────────────────────────────────────────┘
```

**İkon soketi:**
- Coin ikonu (`ICONS[i]`) 44 px.
- Kenarı `--kt-acc` %50 olan içe gömülü yuvarlak yuvada, iç gölge 2 px.

**Ad:**
- Renk `#EEF1FA`, 15 px, 600.
- Tek satır; taşarsa üç nokta.

**Fiyat:**
- `$` işareti `#A9B3D1`, sayı `--kt-price`.
- 14 px, 600, `tabular-nums`.

**Seviye** (referanstaki gibi kısa yazı + kalın çubuk):
- "Lv 3" (12 px, `#A9B3D1`).
- Yanında 6 px yüksek, 3 px yuvarlak çubuk; dolgusu `--kt-bar`, boş kısmı `rgba(0,0,0,.35)` + 1 px iç kenar.
- Doluluk = `S.cl[i]/max`.
- 9/9'da çubuk altın (`#FFB627`) ve "Lv" yerine "EN ÜST".
- Bugünkü 4 px soluk çubuk ve "Lv 0/9" kesirli yazı kalkar.

**Yıldızlar:**
- Adın hemen sağında (referanstaki gibi), 12 px, iki tane: sarı `#FFD23F` (`JPT`) ve mavi `#6FA8FF` (`JPV`).
- Kazanılmış: dolu ve 1 px koyu konturlu.
- Kazanılmamış: koyu dolgu `rgba(0,0,0,.3)` ve `rgba(255,255,255,.22)` kontur.
- Kart zemini koyu olduğu için çip gerekmez. Ad uzunsa yıldızlar adın sonunda kalır, ad üç noktayla kısalır.
- Tam seviye yıldızı (bugün addaki `ICN.star`) ayrı çizilmez; "EN ÜST" şeridi bu bilgiyi taşır.

**Tıklama:**
- Kartın tamamı tıklanır (coin seçimi, bugünkü gibi).
- `data-i` korunur.
- `aria-label` örneği: "Ember, $100, seviye 3/9, sarı yıldız var, mavi yok".
- Odak halkası 2 px `#FFB627`.

### 5.2 Durumlar

| Durum | Görünüm |
|---|---|
| **Normal** | Zemin `--kt-pocket`, içe basık (`inset 0 2px 3px rgba(0,0,0,.5)`, alt kenarda 1 px açık çizgi) |
| **Fare üstünde** | Zemin `--kt-pocket-hv` |
| **Seçili** | Zemin `--kt-on` (elle seçilmiş koyu doygun ton). Solda 3 px `--kt-acc` dil (kartın içinde, gerçek öğe). Kart 1 px kalkar, `0 2px 0 rgba(0,0,0,.5)` gölge. "Çamur" ton yok. Bugünkü ok imleci (`.ptr`) kalkar |
| **Para yetmiyor** (`.poor`) | Fiyat `#FF8A95`, kart değişmez |
| **Sıradaki kilitli** (`nx`) | İkon soketinde kilit; ad yerine "Sıradaki"; altında 5 px ilerleme çubuğu (`--kt-bar`) + "%42" + "~3 dk" (`eta66`) |
| **Kilitli** (sıradakinden sonrakiler, açık katalogda) | Koyu kapak `--kt-lock` (opak), kilit 18 px + "Kilitli", yükseklik aynı |
| **Boss** | Kartın sol kenarında 5 px uyarı şeridi (`#FF5A6A` ve `--kt-pocket` 45° çizgiler, 4 px aralık). Adın yanında "BOSS" çipi (`#FF5A6A`, yazı `#2A0516`, 10 px, 600). Kırmızı zemin yok |
| **Boss + kilitli** | Uyarı şeridi kapakta da var |
| **Hatıra** (`k < S.pr`) | Kart aynı; fiyatın sağında mor "H" (tooltip: "Hatıra: yükseltmeler yarı fiyat") |

### 5.3 İkram kartı (`.ik72`, son açık kataloğun tepsisinde, en altta)
- **Ne zaman:** boss açıldıktan sonra (bugünkü koşul: `k===S.pr && S.open[lastCi()]`).
- **Görünüm:**
  - Krem kâğıt etiket: zemin `#F4E6C8`, yazı `#3A2A10`, 60 px.
  - İki üst köşede piksel vida.
  - Solda ikram simgesi; ortada ad ve fiyat.
  - Sağda tek dolu birincil "AL" düğmesi. `.pri70` kuralına dahil; "en çok 1 dolu birincil" testi.
- **Durumlar** (bugünkü 3 durum aynen):
  - İlerleme çubuğu, "~X dk" ve "%".
  - "AL".
  - "Çuvalı kedinin kabına sürükle".
- **Veri:** `data-food` öznitelikleri korunur, bugünkü tıklayıcı çalışır.

---

## 6. Katalog renk temaları (`--kt-*`)

- Tepsiye `data-k` ile bağlanır. Renkler elle seçildi; `color-mix` türetmesi yok (türetme "çamur kahve" sorununu yarattı).
- **Kontrast şartları:**

  | Metin / zemin | En az |
  |---|---|
  | `#EEF1FA` / `--kt-pocket` | 7 |
  | `#A9B3D1` / `--kt-pocket` | 4,5 |
  | `--kt-price` / `--kt-pocket` | 4,5 |
  | Etiket yazısı / `--kt-0` | 4,5 |

| Belirteç | K1 **Meteor** (pirinç) | K2 **Magnetar** (turkuaz) | K3 **Kara Delik** (mor) | K4 **Big Bang** (kızıl pembe) |
|---|---|---|---|---|
| `--kt-acc` (vurgu) | `#FFB627` | `#2EC5E8` | `#9B8CFF` | `#FF5FA2` |
| `--kt-0` (tepsi üst) | `#8A6418` | `#16708A` | `#4B3CA8` | `#9A2E62` |
| `--kt-1` (tepsi alt) | `#5A400C` | `#0D4A5C` | `#2E2470` | `#651B40` |
| `--kt-ink-l` (etiket yazısı) | `#FFF1D0` | `#E6FAFF` | `#F0EDFF` | `#FFE8F2` |
| `--kt-g` (oluk) | `#2A1E08` | `#06242E` | `#171238` | `#300C1F` |
| `--kt-pocket` (kart) | `#2B2010` | `#0B2630` | `#1B1640` | `#2E1020` |
| `--kt-pocket-hv` | `#36290F` | `#0F3140` | `#241D52` | `#3A1529` |
| `--kt-on` (seçili kart) | `#4A3612` | `#0F4052` | `#30276E` | `#521A38` |
| `--kt-bar` (seviye, ilerleme) | `#FFB627` | `#2EC5E8` | `#9B8CFF` | `#FF5FA2` |
| `--kt-price` (fiyat) | `#FFB627` | `#7FE0F5` | `#C3B9FF` | `#FF9CC6` |
| `--kt-lock` (kilit kapağı) | `#3A3222` | `#1F3540` | `#2A2648` | `#3A2230` |

- **K3 vurgusu** `#7B6CFF` → `#9B8CFF` (kullanıcı onayı: "mor biraz açılır"). `CATC[2][0]` de güncellenir, Prestij Merkezi ve kâğıt katalog aynı rengi kullanır. Prestij Merkezi ekran görüntüsüyle kontrol edilir.
- **Kullanıcı tema rengi (`data-th`):** raf ve monitörde kalır, tepsiler kataloğun rengindedir. Her `data-th` için ekran görüntüsü alınır, kontrast hepsinde ölçülür.

---

## 7. Odadaki cam pencere (dikeyde kısalır)

- **Yer:** `#room` çizimindeki pencere. Bugün masa `{x:1360, y:236, w:234, h:548}`, telefon `{x:1612, y:236, w:318, h:548}` (oda birimi, 1600 genişlik; `grep -n "win=tel"`).
- **Değişiklik:**
  - Pencerenin **genişliği ve üst kenarı aynı** kalır.
  - **Alt kenarı yukarı çekilir:** yükseklik 548 → **300**.
  - Pencerede yalnız gökyüzü, ay ve şehir siluetinin tepesi (en yüksek 2–3 binanın üst kısmı) görünür.
  - Pencerenin altı düz duvar; duvar dokusu ve renkleri oda temasıyla (`data-bg`) aynı.
- **Neden "üst kısım":** kullanıcı "dikey olarak üst tarafı görünecek kadar" dedi. Kedinin arkası sakinleşir, gökyüzü ve ay kalır.
- **Ay ve ışıklar:**
  - v70 piksel ay yeni pencerenin içinde kalacak şekilde konumlanır (pencerenin üst yarısında).
  - Şehir ışıkları (`#room .win i`) yalnız görünen binalarda; kesilen binaların ışıkları çizilmez.
- **Pencere pervazı:** kısalan pencerenin altında 6 px pervaz (çerçeve rengi `--win-frame`, üstünde 1 px açık çizgi). Pervaz masadan ve kediden ayrı durur, çakışmaz.
- **Çakışma kontrolü:**
  - Pencere Yükseltmeler panelinin (`#up68`) arkasında kalabilir. Panel opak olduğu için sorun değil.
  - Pencerenin görünen kısmı panelin altında kalıyorsa (panel 94–466 px, pencere 236–536 px, oda ölçeğine göre) en az 60 px gökyüzü görünmeli.
  - Görünmüyorsa pencere aynı yükseklikle yukarı taşınmaz, olduğu gibi kalır; görünen şerit ölçülüp belgeye yazılır.
- **Telefon:** aynı oran (548 → 300).
- **RM:** değişiklik yok (statik çizim).

---

## 8. Teknik kurallar

- **Kod yeri:** "v72 BAŞLA … v72 SON" JS (v71'den sonra), `<style id="v72">` (`</head>` önü).
- **Liste yazımı:**
  - v68 `renderSide` sarmalayıcısının yerine tek `renderTrays72()`.
  - Açık her katalog için tepsi, kartlar ve ikram tek seferde üretilir.
  - Önbellek anahtarı v68'deki gibi; değişmeyen durumda DOM'a dokunulmaz, kaydırma konumu korunur.
- **Kalkanlar:**
  - `.kh68` plakası, `G.kc68`, `kOpen68`, `#list [data-kh]` yakalayıcısı (tıklama yok), `.kc68` mandal, `.kn71`.
  - `.kh68`'e bakan v68/v70/v71 smoke testleri `.th72`/`.tr72`'ye taşınır.
- **Görünürlük kuralı:** `kav68(k)` (ya da eşdeğeri) false olan katalog için **hiçbir öğe** üretilmez.
- **`!important`:**
  - Yeni CSS'te yok.
  - Kartlar yeni sınıf kullanır (`.cc72`), eski `#stage#stage#stage #list .tk…!important` kuralları onlara dokunmaz.
  - Eski `.tk` kuralları silinmez (`grep -n "\.tk"` ile başka kullanım kontrolü).
- **Tıklama:** `#list` tıklayıcısı `data-i` / `data-food` ile aynen çalışır. Coin seçme, seviye alma, tur sürerken seçim kuralı değişmez.
- **Pencere:** oda çizim fonksiyonundaki `win` nesnesinde yalnız `h` değişir; ay, ışık ve bina çizimleri `win.h`'ye göre kırpılır. Oda tema renkleri aynı.
- **Metinler** (Türkçe + `I18N.en`):

  | Türkçe | İngilizce |
  |---|---|
  | Meteor Kataloğu | Meteor Catalog |
  | Magnetar Kataloğu | Magnetar Catalog |
  | Kara Delik Kataloğu | Black Hole Catalog |
  | Big Bang Kataloğu | Big Bang Catalog |
  | Sıradaki | Next |
  | EN ÜST | MAX |
  | Hatıra: yükseltmeler yarı fiyat | Memory: upgrades at half price |

- **RM:** kaydırma anında; kart kayma ve renk geçişi yok.

---

## 9. Kabul ölçüleri (smoke'a eklenir, "3r) v72")

1. **Akordeon yok:**
   - `.kh68` yok.
   - `.th72`'ye tıklamak hiçbir şeyi değiştirmez (kart sayısı ve seçili coin aynı).
   - `.th72` bir `button` değil.
2. **Açılmamış katalog görünmez:**
   - İlk koşuda (`S.pr=0`) yalnız 1 tepsi var; "Kilitli" ya da "Prestij gerekir" yazan katalog öğesi yok.
   - `S.pr=2` ve 3 katalog açıkken 3 tepsi var.
   - Kâğıt katalog alınmamış katalog için tepsi yok.
3. **Hepsi açık:** her tepside tam 5 coin kartı (açık ya da kilitli) var, gizli olan yok.
4. **Kaydırma:**
   - Tek katalogda (ikram dahil) `#list.scrollHeight <= clientHeight + 1`.
   - Çok katalogda seçili kart görünür alanda.
   - Etiket şeridi yapışkan (kaydırınca `top` = liste tepesi).
5. **Ölçüler değişmedi:** `#left`, `#right`, `#list`, `#mon` kutuları v71 ile ±0 px (masa ve telefon).
6. **Renk:**
   - 4 tepsinin `background-color` değerleri farklı.
   - `--kt-acc` değerleri §6 tablosuyla aynı.
   - `CATC[2][0] === '#9B8CFF'`.
7. **Kontrast:** her katalog × her `data-th` için §6 şartları.
8. **Kart içeriği:**
   - Seviye çubuğu genişliği `S.cl[i]/max` ile orantılı (±2 px).
   - Yıldız dolu/boş `S.js/S.ss` bitleriyle uyumlu.
   - Kesirli "Lv 0/9" metni yok ("Lv 3" var).
   - " · " yok.
   - `.ptr` oku yok.
9. **Boss:** uyarı şeridi var; zemin `--kt-pocket`; "BOSS" çipi kontrastı ≥ 4,5.
10. **İkram:**
    - Son tepsinin son öğesi.
    - 3 durum çalışır.
    - En çok 1 `.pri70`.
11. **Pencere:**
    - Pencere yüksekliği 300 (oda birimi).
    - Üst kenar ve genişlik aynı.
    - Ay pencerenin içinde.
    - Pencere dışında şehir ışığı yok.
12. **Uyumluluk:**
    - v69 fizik testleri (paket, katalog masada, askı).
    - v63 sticker yalnız çerçevede.
    - v70 ağırlık / yarıçap.
    - v71 vida / lamba / yansıma.
    - v71b sağ panel.
    - v68 `--kc` testi tepsiye taşınmış hâli.
13. **Taşma ve konsol:**
    - TR/EN, 5 ekran boyutu: taşma yok.
    - Eski v53 kaydı açılır.
    - Konsol temiz.

---

## 10. Ekran seti ve belgeler

- **`docs/tasarim/v72-ekran/`:**
  - Masa: ilk koşu (1 tepsi), prestij 1 (2 tepsi, Hatıra + yeni), prestij 3 (4 tepsi, kaydırılmış, yapışkan etiket görünür).
  - Her katalog seçiliyken 1 yakın plan (4 görüntü).
  - Boss kartı.
  - İkram 3 durumu.
  - Pencere önce/sonra.
  - Her `data-th` için sol panel.
  - Telefon: 1 tepsi ve 3 tepsi.
  - `once-sonra.png`: v71 ve v72 sol panel yan yana, 2×.
- **Belgeler:**
  - `docs/tasarim/v72-tasarim.md`: kararlar, sapmalar, ölçülen kontrast tablosu.
  - CLAUDE.md v72 satırı.
  - `docs/kod-haritasi.md` v72 bölümü.
  - `ofis/karar-gunlugu.md`.

### 10.1 Öz denetim (ekran görüntüsüyle; "evet/hayır + gerekçe")
- 1 saniye bakan biri hangi katalogda olduğunu renkten söyleyebiliyor mu (kaydırılmış hâlde de)?
- Seçili kart diğerlerinden ilk bakışta ayrılıyor mu? "Çamur" ton kaldı mı?
- Kazanılmış ve kazanılmamış yıldız siyah-beyaz görüntüde ayırt ediliyor mu?
- Boss kartı "tehlike" diyor mu?
- Renkli tepsi metal rafla aynı dolabın parçası gibi mi duruyor?
- Kısalan pencere odada "kesilmiş" değil, bilerek küçük yapılmış gibi mi duruyor (pervaz, ay konumu)?
- **Eksiltme:** son ekran görüntüsünden bir süs çıkarıldı mı, hangisi?

---

## 11. Çalışma sırası

1. Yedek (`scratchpad/index.pre72.html`). Önce ekran görüntüsü.
2. Pencere (oda çizimi). Ekran görüntüsü ve smoke QUICK.
3. Tepsi, etiket ve kart (K1). Sonra 4 tema ve kontrast ölçümü.
4. Durumlar: seçili, sıradaki, kilitli, boss, Hatıra, ikram. Yapışkan etiket ve kaydırma. Telefon.
5. Akordeon ve plaka kalıntılarını temizle; eski testleri taşı. "3r) v72" testleri.
6. Ekran seti, öz denetim, belgeler.
7. `araclar/surum.sh` (tam smoke) ile kayıt.
