# v75 şartnamesi — Gümüş yeniden yapım: parlak gümüş bilgisayar, katalog renkleri, ferah telefon, yeni Prestij düzeni

Taslak 4 — SON (2026-12-11). Durum: psikolog 1. tur + kullanıcı ek istekleri işlendi (bkz. §11).

## 0. Kullanıcının sözleri (2026-12-11)
> bilgisayar gümüş rengi ve parlasın demiştim hala metalik bir renkte. gümüş ve pürüzsüz bir yüzeyi olsun ve parlasın. mobildeki görünümü beğenmedim her şey çok sıkışık duruyor onu düzelt bilgisayar çerçevesini falan incelt mobil için. soldaki coinler kataloğunun tasarımını düzelt sarı yazı rengi olmasın her kataloğun rengi farklı bir şekilde belli olsun o renk onu sen seç. mesela kırmızıysa katalog rengi arkası kırmızımsı siyah olabilir gibi. ve benim söylemediğim tasarım yanlışlarını falan düzeltecek gümüş yapıyı baştan bir prompt gir ama bu sefer mesela artık prestij ekranındaki butonların yeri değişsin artık yani tasarım değiştir diyorum sadece buton renkleri değişiyor tasarım değişsin demek bu.

Ana ders: **yalnız renk değiştirmek yetmez; yerleşim, hiyerarşi ve yüzey yapısı değişmeli.**

## 1. Değişmezler
- Kayıt `trading-idle-save` v53, yeni kayıt alanı yok. Para BigInt. Denge/fiyat değişikliği yok (v74 oranları aynı).
- Masaüstü monitör dış ölçüsü 1048×778, masa büyümez. Telefonda ekran (grafik) alanı küçülmez; yalnız çerçeve incelir.
- Glow/neon/emoji yok, soluk renk yok (metin/zemin ≥ 4,5:1; büyük yazı ≥ 3:1). Yeni CSS'te `!important` yok.
- Yeni metin TR + `I18N.en`. Kedi/Bobby sprite'ları, fizik, müzik, hava durumu aynı.

## 2. Bilgisayar (monitör kasası): parlak, pürüzsüz gümüş
Sorun: kasa #9A9A9A gri, fırça izli, vidalı → "metal" ama "gümüş" değil.
- Fırça izi (`--grain71`, `--brush71`), anodize doku ve **monitör vidaları kalkar**. Yüzey tek parça, pürüzsüz.
- Renk: gümüş = keskin yansıma + geniş değer aralığı (açık gri plastik değil). Ana degrade (yukarıdan aşağı) #F2F4F7 → #D8DCE1 (%50) → keskin **ufuk çizgisi** %52'de (2 px #7F8790 üstte → #E9ECEF altta) → #B9BFC7 → #9EA5AE (alt). Sol üstten sağ alta tek, keskin kenarlı parlama bandı (beyaz %35; lamba açıkken %45, mevcut `--lw71` bağlantısı). Üst kenarda 1 px beyaz ışık çizgisi, alt kenarda 1 px #6E757E gölge. En açık nokta #F2F4F7'yi geçmez (büyük beyaz kütle grafikten dikkat çalmasın). Belirteçler `--sv75*`.
- Ekran çevresi (iç dudak): 2 px koyu #1A1F26 çizgi + iç gölge; ekran "gömülü" görünür.
- Çene sade: havalandırma ızgarası ve güç ışığı kalkar (yeşil = para/kâr; kasada anlamsız yeşil nokta yanlış sinyal). Yalnız sağda model plakası (ilk prestijden sonra, mevcut kural).
- Ayak ve masa yansıması aynı renk ailesine (gümüş) uyar.
- Malzeme bütünlüğü: sol/sağ paneller de aynı `--sv75*` pürüzsüz gümüşü kullanır, ama %5–10 daha koyu (kasa birincil kalır).
- Kabul: kasa ortalama parlaklığı v74'ten en az %25 yüksek; kasa üzerinde vida öğesi 0; fırça deseni yok.

## 3. Sol panel: Coin kataloğu yeniden tasarım
Sorunlar: sarı fiyat yazısı her yerde; katalogların rengi yalnız ince şeritte; iki "Kilitli" satırı alt alta tekrar ediyor; yapışkan başlığın arkasından bir önceki kataloğun başlığı taşıyor; "Lv 0" + uzun ince çubuk okunmuyor.
- **Sarı/altın metin yok** (sol panelin tamamında).
- Her kataloğun kimlik rengi zeminden belli olur ("kırmızıysa kırmızımsı siyah"):
  | Katalog | Ad (boss) | Kimlik rengi (vurgu) | Tepsi zemini | Kart zemini |
  |---|---|---|---|---|
  | 1 | Meteor | Kobalt mavi #5B8CFF (L* ~60) | #101A33 | #1A2A55 → #0D1630 |
  | 2 | Magnetar | Bakır #FF9E6E (L* ~74) | #2A160D | #44261A → #22120A |
  | 3 | Kara Delik | Lavanta #D4B8FF (L* ~79) | #1C1336 | #2E2058 → #150F2C |
  | 4 | Big Bang | Fuşya #F27BD0 (L* ~68) | #2A0E24 | #3D1636 → #200A1C |
  Renk körlüğü için ayrışma açıklık basamağına dayanır: mavi/mor/pembe vurgular arası ΔL* ≥ 8. Kızıl kullanılmaz: zarar kırmızısı #FF5A6A ve BOSS etiketiyle karışır ("hep zarardayım" algısı).
  Kart zemininde parlak siyah dokunun (üst %45 hafif ışık) korunması; böylece "siyah parlak" + renk tonu birlikte.
- Yazı: coin adı #F3F5F8, ikincil yazılar #B9C2CC. Fiyat: **alınabiliyorsa** #FFFFFF kalın; **alınamıyorsa** #B9C2CC + küçük kilit simgesi (kırmızı değil; kırmızı yalnız zarar). Vurgu rengi yalnız: seçili kartın 2 px halkası, seviye noktaları, katalog başlığındaki ikon ve ince sol şerit.
- Renk körlüğü: katalog kimliği yalnız renge dayanmaz; başlıkta katalog numarası (1–4) + boss ikonu. Kartta 1 px vurgu rengi %35 çerçeve (tepsiden ayrışma).
- Sarı yıldız simgeleri (★ sarı / ★ mavi) oyun kavramıdır, kalır; "sarı metin yok" kuralı yalnız yazılar içindir.
- Kart yeni düzen: ikon (sol) · ad + yıldızlar (üst satır) · fiyat (alt satır, solda) · seviye **3 nokta** (sağ alt; "Lv 0" yazısı ve uzun çubuk kalkar). Kart yüksekliği aynı.
- Kilitli coinler: yalnız **ilk kilitli** "Sıradaki" olarak tam kart (ilerleme çubuğu vurgu renginde); sonraki kilitli coinler yarım yükseklikte tek satır "Kilitli" (boss satırında BOSS etiketi kalır). Tekrar eden iki büyük "Kilitli" kartı olmaz.
- Katalog başlığı: numara rozeti + boss ikonu + tek satır "Meteor Kataloğu" + sağda yıldız sayaçları; başlık zemini katalog tepsi zemininin bir ton açığı; yapışkan başlık opak, arkasından başka başlık görünmez.
- `CATC`/kâğıt katalog renkleri yeni kimlik renkleriyle aynı olur (masaya düşen kâğıt katalog da aynı renkte).

## 4. Sağ panel: Yükseltmeler + Mağaza TEK panelde
- **Kullanıcı (kesin):** yükseltmeler ile mağaza ayrı kutularda alt alta durmaz; ikisi **tek bir gümüş panelin** içinde, tek kaydırılan listede: önce Yükseltmeler (3 kart), hemen ardından aynı listede Mağaza bölümleri. Aralarında ayrı kutu/çerçeve yok, yalnız bölüm başlığı. "Yükseltmeler" ve mağaza bölüm başlıkları yapışkan; panel açılışta en üstten başlar (asıl döngü olan yükseltmeler önce görünür).
Sorunlar: mağaza içeriği alt kenarda kesiliyor ("Özel" bölümü yarım); oklar + açılır menü iki ayrı gezinme.
- Mağaza paneli içeriği kesilmez: kaydırma alanı panelin içinde, son öğe tam görünür; alt kenarda 8 px boşluk.
- Gezinme tek biçim: **oklar ve açılır menü (`Bobby ▾`) kalkar**; mağaza tek kaydırılan liste, yapışkan bölüm başlıkları (Bobby / Robotlar / Özel …).
- Yükseltme kartı: "Sv 0/3" yazısı + çubuk yerine 3 nokta (sol paneldekiyle aynı dil); fiyat düğmesi sağda siyah parlak, camgöbeği yazı (v74).
- Kilitli Volatilite kartı kısa metin: "Analiz Sv 2 ister" (telefonda kesilmez).

## 4b. Para rengi
- **Kullanıcı önerisi, kabul:** bakiye (para) **altın sarı** #FFC54D gömme siyah ekranda (altın = para/servet, evrensel ve oyun türünde yerleşik kod). Yeşil yalnız kâr (+), kırmızı yalnız zarar (−). "Sol panelde sarı metin yok" kuralı katalog kartları içindir; bakiye ekranı bu kuralın dışında, sol paneldeki tek altın öğe (göz bakiyeyi ilk bakışta bulur).

## 5. Monitör içi
- "Başla" düğmesi ekrandaki **tek dolu birincil** düğme. Renk para yeşiliyle karışmasın diye **parlak gümüş-beyaz** dolgu (#F2F4F7 → #C9CED5) + koyu yazı #11161C, yükseklik ≥ 64 (masaüstü) / ≥ 44 CSS px (telefon). Altın sarı yazı kalkar.
- Kaldıraç seçici: "1x" çipi ve açıklama aynı satırda kalır; çip siyah parlak, beyaz yazı.
- Etiketsiz büyük sayılar: üst şeritteki süre ("15.0") ve değişim ("−%90") sayılarının üstüne 12 px etiket ("Süre", "Değişim"); değişim sayısı 36 px'e iner (56 px etiketsiz kırmızı/eksi sayı "zarar" gibi okunuyor).
- **Birincil düğme dili tek** (`--pri75`): Başla, Yeni koşuya başla, ağaçta Satın al, dükkânda Al/Kuşan aynı: #F2F4F7 → #C9CED5, yazı #11161C. Etkin: üstte 1 px #FFFFFF, alt gölge 0 2px 0 #6E757E. Devre dışı: #3A424C zemin + #B9C2CC yazı (asla açık gri değil; parlaklığı etkininkinin < %50'si). Basılı: 1 px aşağı, gölge yok. Başla ekran iç dudağından ≥ 16 px içeride, yarıçap 8.
- Açılış kartları (katalog/otomasyon kartı) "Hazır! Başla'ya bas" ipucuyla aynı anda ekranın ortasında durmaz: ipucu kartlar kapanınca gösterilir; ipucu tıklanmaz (pointer-events:none).

## 6. Bildirimler (başarım tostları)
Sorun: tost monitörün/prestij ağacının ortasında içeriği kapatıyor.
- Masaüstü: tost sağ üstte, Başarımlar (kupa) simgesinin hemen altından kayarak gelir (kaynağıyla ilişki). Genişlik ≤ 300, monitör ekranı ve düğmelerle kesişmez. Prestij Merkezi açıkken sağ üstte, ağaç kutusunun dışında.
- Telefon: tost ekranın üst başlık satırının ortasında, coin adının yerinde 2,5 sn opak; pointer-events:none; düğmelerle ve Süre/Değişim sayılarıyla kesişmez (sağ üst köşe "Analiz $60" düğmesine düşer, yanlış dokunmaya yol açar).

## 7. Prestij Merkezi: yeni yerleşim
Sorunlar: üstte ortada sekmeler, sağ üstte kavanoz, sağ altta "Kapat", altta yarısı boş özet şeridi; ayrıntı panelinin alt yarısı boş; "Önce: Kendi Emeğin" üç kez yazıyor; düğüm üstündeki "Al" rozeti "AI" gibi okunuyor; dal ilerleme çubukları 0'da kırık gibi siyah.

### 7.1 Masaüstü (sol ray + ağaç + ayrıntı)
- Genişlik bütçesi (1920 px ekranda): ray 280 · içerik ≥ 1080 · ayrıntı 400.
- **Sol üst köşe: "← Masaya dön"** (eski sağ alttaki "Kapat"); masaüstünde Esc de kapatır. Telefonda da aynı köşe (iki platformda aynı yer).
- **Sol dikey ray** (280): "← Masaya dön" altında başlık "Prestij Merkezi" + "2. koşu"; Pati sayacı (kavanoz + sayı); dikey gezinme **Pati Ağacı / Pati Dükkânı** (tam genişlik, ikon + yazı). Seçili: siyah zemin + 4 px #F3F5F8 sol şerit + kalın beyaz yazı; seçili değil: gümüş yüzey, koyu yazı (parlak gümüş "basılacak düğme" gibi okunduğu için seçili durum gümüş yapılmaz). Altında "Bu koşu" özeti alt alta (★ sarı, ★ mavi, sarsıntı, toplam Pati). Prestij anında "← Masaya dön" gizli ve Esc kapalı (geri dönüş yok). Rayın altı yalnız prestij anında kullanılır: dolu birincil "Yeni koşuya başla" (56 px); "Sıfırla" ondan 24 px yukarıda, çerçeveli ikincil, onay ister.
- **Orta:** ağaç kutusu tam yükseklikte (alttaki özet şeridi kalktığı için daha uzun).
- **Sağ ayrıntı paneli tam yükseklik:** üstte dal etiketi + Sv; büyük ikon (64 px) + ad; seviye noktaları; açıklama; "Şimdi → Sonraki"; alta yaslanmış **Satın al** düğmesi (her düğümde aynı yerde). Ön koşul yalnız bir kez yazılır (düğme metni "Önce: X açılmalı", ayrıca satır yok).
- Düğüm rozeti: "Al" yerine **fiyat rozeti** (pati simgesi + sayı). Alınabilir: dolu (siyah zemin, beyaz sayı). Pati yetmiyor: çerçeveli (1 px #B9C2CC, #B9C2CC sayı) — hedefe yaklaşma etkisi için fiyat görünür kalır. Ön koşul eksik: rozet yok.
- Düğüm durumları tek anlamlı: seçili = 3 px #F3F5F8 halka; alınabilir = fiyat rozeti; dolu = dal renginde 2 px çerçeve. Altın halka kullanılmaz.
- Tecrübe sütunu: açıklama başlıkta bir kez; düğüm altlarında yalnız "1"…"6" (6 kez "Sarsıntı 0/N → açılır" tekrarı kalkar).
- Dal başlığı ilerleme çubuğu: koyu oluk #0E1116 + dal renginde dolgu; 0'da da oluk görünür.

### 7.2 Pati Dükkânı (aynı iskelet)
- Ağaçla aynı iskelet: ray | içerik | ayrıntı. Dükkânın kendi sol kategori sütunu kalkar (iç içe iki sol gezinme olmasın); kategoriler içerik üstünde **yatay çipler**.
- Izgara 4 sütun, kart ≈ 220×230; "Yok" kartı bir hücre boyutunda.
- Sağ ayrıntı: seçili ögeyi giymiş büyük kedi/Bobby önizlemesi (≥ 128 px), ad, açıklama, altta Al/Kuşan düğmesi.

### 7.3 Telefon
- Üst çubuk: solda **"← Geri"** (masaüstüyle aynı köşe), ortada Pati Ağacı / Pati Dükkânı ikili düğme, sağda Pati sayısı.
- Dal seçimi soldaki dikey listeden **yatay çiplere** (Tüccar 0/10 · Otomasyon 0/12 · Kasa 0/12 · Tecrübe 0/6) taşınır; ağaç tam genişliğe yaklaşır.
- Sağda ayrıntı paneli (Satın al altta). Alt özet şeridi telefonda gizli (bilgi ayrıntı panelinin altında tek satır).

## 8. Telefon ana ekran: ferahlık
Sorun: her şey sıkışık; kalın monitör çerçevesi (48/104) yer yiyor; metinler kesiliyor ("Analiz Sv 2 gerekl…", "Omega · $400M" iki satır).
- Monitör çerçevesi incelir: yan/üst 48 → 16, çene 104 → 44 (sahne birimi). Kazanılan yatay yer yan panellere verilir (her biri ~+32); grafik alanı küçülmez.
- Sol panel telefonda: "COİNLER" başlığı gizli (katalog başlığı yeterli); para kutusunda hedef tek satır ("Omega $400M", sığmazsa yalnız ad).
- Sağ panel telefonda: "YÜKSELTMELER" başlığı küçük; kartlar ikon + ad + fiyat; seviye noktaları.
- Yazı: etiketler en küçük ~10,5 CSS px; fiyat, düğme ve bakiye yazısı en küçük 12 CSS px. Sığmayan metin kısaltılır, kesilmez.
- Dokunma hedefi: fiyat düğmeleri, sekmeler, Geri, çipler ≥ 44×44 CSS px tıklanabilir alan (görünür kısım küçük kalabilir; dolgu/`::after` ile).
- Kâğıt katalog (masaya düşen) telefonda %40 ölçek, monitör ekranıyla kesişimi 0.
- Mama dağıtıcısı (sol alt mor kutu) ekran kenarında kesilmez; tamamen görünür ya da çizilmez.

## 9. Fark edilen diğer düzeltmeler
- Sağ ve sol panellerdeki vidalar kalkar (pürüzsüz yüzey; vida yalnız eski endüstriyel görünümün parçasıydı).
- Prestij ayrıntı paneli boş dikey alanı ≤ %30 (içerik + altta düğme).
- Oda/masa nesneleri aynı.

## 10. Kabul (smoke)
- Kasa: vida 0, fırça deseni yok, parlaklık artışı ≥ %25.
- Sol panel: hiçbir metin rengi sarı/altın tonunda değil (ton 40°–60°, doygunluk > %50; yıldız simgeleri ve bakiye ekranı hariç); 4 katalog tepsisi 4 farklı zemin tonu; vurgular arası ΔE2000 ≥ 20, zarar kırmızısına ΔE ≥ 15; deuteranopi benzetiminde 4 vurgu ayrışır.
- Alınamayan fiyat rengi ≠ alınabilen fiyat rengi; hiçbiri kırmızı değil.
- Kilitli: en fazla 1 tam "Sıradaki" kart, diğer kilitliler yarım yükseklik.
- Mağaza: son öğe panel içinde tam görünür.
- Prestij: "Masaya dön" sol üst köşede (masaüstü + telefon), Esc kapatır; sekmeler masaüstünde dikey; ayrıntı paneli ağaçla aynı yükseklik, boş alan ≤ %30; "Önce:" metni ayrıntıda ≤ 1 kez; rozet metni "Al" değil; altın halka yok; dükkânda iç içe ikinci sol gezinme yok.
- Telefon: monitör çerçevesi ≤ 16/44; yan paneller v74'ten geniş; hiçbir metin kesilmiyor (`scrollWidth ≤ clientWidth`); yatay taşma yok; dokunma hedefleri ≥ 44 px; fiyat yazısı ≥ 12 px; kâğıt katalog ekranla kesişmiyor.
- Tost: düğmelerle kesişim 0 (masaüstünde monitör ekranıyla da 0). Alınabilir/alınamaz fiyat rozetleri farklı görünür. Devre dışı birincil düğme parlaklığı < etkinin %50'si.
- Konsol temiz, TR/EN, eski kayıt açılır, full smoke geçer.

## 11. Psikolog incelemesi
- **1. tur (DÜZELTME GEREKLİ), işlendi:** seçili sekme gümüş değil siyah + şerit; güç ışığı (yeşil) kalktı; mağaza okları da kalktı (tek kaydırma); yıldızlar sarı metin kuralı dışında; Kat.4 kızıl → fuşya, mor açıldı; alınamayan fiyat ayrı renk (kırmızı değil); gümüş değer aralığı + ufuk çizgisi; Geri iki platformda sol üst + Esc; Sıfırla ayrık + onay; Başla ≥ 64/44 ve para yeşilinden ayrı; dokunma hedefi ≥ 44; telefon tostu üst şeritte; kâğıt katalog telefonda %40; büyük sayılara etiket; renk körlüğü için numara + ikon; Pati Dükkânı aynı iskelet + yatay çipler + önizleme; altın halka yok; Tecrübe tekrarları kalktı; paneller aynı gümüş malzeme; genişlik bütçesi.
- Uygulanmayan öneri: "ortadaki Oto-tur kartını Başla'nın yanına taşı" — o kart kalıcı bir düğme değil, tek seferlik açılış kartıdır (otomasyon açıldığında); yerine kural: açılış kartı ile "Hazır" ipucu aynı anda gösterilmez.
- **2. tur (DÜZELTME GEREKLİ), işlendi:** telefon tostu başlık satırında; vurgu açıklık basamakları (kobalt #5B8CFF, lavanta #D4B8FF); alınamaz düğüm de çerçeveli fiyat rozeti gösterir; tek birincil düğme dili `--pri75` + devre dışı/basılı durumları; Başla 16 px içeride; prestij anında Geri gizli; seçili şerit #F3F5F8.
- **Kullanıcı ek istekleri (taslak 3):** yükseltme + mağaza tek panel (§4); bakiye altın sarı (§4b; psikolog 1. turda para yeşilini sorgulamadı, kullanıcı haklı: yeşil kâr anlamında da kullanıldığı için bakiye ile kâr karışıyordu).
- **3. tur, işlendi → KUSURSUZ:** 2. turun 4 maddesi Taslak 3'te zaten işlenmişti (psikolog eski kopyayı okudu); kalan iki madde eklendi: sarı metin testi bakiye ekranını hariç tutar; tek panelde yapışkan bölüm başlıkları + en üstten açılış. Psikolog bakiyenin yeşil olmasını 1. turda gözden kaçırdığını kabul etti (yeşil kâr anlamında da kullanılıyordu).
