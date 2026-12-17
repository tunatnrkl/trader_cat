# v81 şartnamesi — hatalar, büyük final, masaüstü, LED süsler, 4 mini oyun

Tarih: 2026-12-16. Kaynak: kullanıcının ekran görüntüleri (final odası, final haritası, onarım ekranı) ve aynı günkü mesajı.
Kullanıcının kararları (1. tur): mini oyunlar kedi/Bobby temalı ve yalnız eğlence + rekor; jenerikte gerçek isimler; İstanbul tanınır ama piksel stilde; final sonrası altın kaplama kalıcı, ayardan açılıp kapanır.

Kullanıcının kararları (2. tur, 2026-12-17):
- Uygulamalar dışında her uygulama silinebilir, mağazadan geri indirilir. Trading silinirse kedi odakla zorla yeniden yükletir.
- Oyunlar yalnız masaüstü açıkken oynanır (tur sırasında masaüstü zaten açılamaz).
- Uygulamalar masaüstünde hazır gelir. Bobby Bankası ve Otomasyon hazır gelmez; mağazada açılınca kedi odakla yükletir.
- LED'ler dükkândaki diğer ürünlerle aynı birimle alınır.
- Final süresi şimdilik plandaki gibi; görüldükten sonra düzeltilir.
- Kedi her konuştuğunda balon kedinin sol üstünde çıkar: siyah zemin, sarı yazı.
- Masaüstüne eklenecekler: görev çubuğu (bilgisayarın iç temasında, gümüş şerit değil), bildirim, simgede indirme, ekran koruyucu + otomatik kapanma, açılış ekranı, gizli klasör, kutu seçimi.
- Eklenmeyecekler: hesap makinesi, müzik çalar, Ayarlar uygulaması, geri al, masaüstü başarımları.

Uygulama sırası ve kayıtlar: **v81a** hatalar → **v81b** masaüstü → **v81c** galeri, kamera, mağaza, 4 oyun → **v81d** LED + para paneli + lamba ışığı + Bobby Bankası → **v81e** büyük final + teşekkürler + müzikler + altın kaplama → **v81f** test, ekranlar, belgeler.
Her aşama ayrı kayıt olur (`araclar/surum.sh`, smoke geçmeden kayıt yok).

---

## 0. Değişmez kurallar (her bölüm için)

- Kayıt anahtarı `trading-idle-save`, `v:53`. Yeni alanların hepsi `defS()` içinde varsayılanla gelir. Eski kayıt `RAW0` göçüyle açılır, hiçbir alan kaybolmaz.
- Para BigInt (`D/P/cp`). Mini oyun skorları sayıdır, para değildir.
- Masaüstü monitörü 1048×778 kalır. Monitör küçülmez, masa büyümez.
- Yeni CSS'te `!important` yok. Eski `!important` kurala takılırsa değişkene bağlanır (v71 yöntemi).
- Her yeni metin Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır.
- Emoji, neon ve glow yok; soluk renk yok. LED'ler bile "küçük nokta + çok hafif hale" ile çizilir (bkz. §4).
- Hareket azaltma (RM, `S.set.rm`) her animasyonda düşünülür: yanıp sönme yok, kamera sıçraması yok, kısa geçiş.
- Var olan hiçbir oyunun adı, karakteri, bölümü ya da görünüşü kopyalanmaz. Tür ve mekanik benzeyebilir.
- Telefon yatayı 844×390 ve masa 1600×900 / 1920×1080'de taşma olmaz. Konsol temiz kalır.

---

## 1. Hatalar (v81a)

### 1.1 Final odası: Bobby ve kedi dev oluyor, ekranın altı dolmuyor
- **Görülen:** Altın mama dökülürken Bobby ekranın ortasında ~4 kat, kedi sağda ~3 kat büyüyor ve paneli örtüyor. Masa çizgisinin altındaki şerit (ekranın en altı) boş kalıyor, mama oraya inmiyor.
- **İstenen:**
  - Bobby ve kedi masadaki normal boyutlarında ve yerlerinde kalır (64×64 çizim, `CATK` ölçeği). Yalnız mutlu yüz ve kuyruk sallama gibi küçük tepkiler verirler.
  - Mama yığını ekranın gerçek alt kenarından (görünür alanın dibi, `safeA().b` düşülerek) yükselir. Masa, raf ve paneller dahil her şeyin üstünü örter. %40 eşiği bu yeni toplam alana göre hesaplanır.
  - Gelen hayvanlar (kedi + köpek) yığının yüzeyinde yürür, hepsi normal hayvan boyunda.
- **Kabul:** 1600×900 ve 844×390'da en alt 1 px satır dahil mama dolar. Bobby ve kedinin `getBoundingClientRect` boyu finalden önceki boyla aynıdır (±%5).

### 1.2 Sol alttaki "PATİ DÜKKANI" yazısı
- Eski v61 düğmesi `#pdukkan`. v68 onu gizliyordu, `applyCos` satır içi stili sıfırlayınca prestijden sonra yeniden çıkıyordu.
- Kod düzeltildi ama henüz kayda geçmedi: `applyCos` hep `display:none` yazar, smoke'ta "masada Pati Dükkânı düğmesi yok" testi var. v81a ile birlikte kaydedilir.

### 1.3 Para tabelası duvardaki grafiği örtüyor
- Ekran bozukken görünen sol duvar süsleri (çerçeveli yeşil grafik + kitap rafı + saksı) para tabelasının hemen altında başlıyor; tabela grafiğin üst kenarını kapatıyor.
- Grafik ve raf birlikte **aşağı kayar**: masada ~28 px, telefonda ~14 px. Tabelanın alt kenarıyla grafiğin üst kenarı arasında en az 12 px boşluk kalır; raf masa çizgisinin üstünde kalır.
- **Kabul:** iki ölçüde tabela ile grafik dikdörtgenleri kesişmez.

### 1.4 2. işlemden sonra masaüstü açılmıyor
- **Belirti:** Oyuncu iki işlem yapıyor ama masaüstü tanıtımı (`dt80Start`) başlamıyor. Geri düğmesi gizli kalıyor ve masaüstüne hiç geçilemiyor.
- **Muhtemel neden:** Tanıtım, `calm80()` 1,2 sn kesintisiz doğru kalınca başlıyor. "Oto-tur açık" iken tur bitince yenisi hemen başlıyor (`G.st==='active'`), sakin an hiç oluşmuyor. Ayrıca açılış kartı, bildirim ya da çizim kuyruğu da `calm80`'i bozabilir.
- **İstenen:**
  1. Önce bu durum gerçek tıklamayla canlandırılır: Oto-tur açık, Oto-tur kapalı, telefon. Kesin neden bulunur, karar günlüğüne yazılır.
  2. 2. işlem bittiği anda tanıtım "bekliyor" olarak işaretlenir. Bekleyen tanıtım varken Oto-tur bir sonraki turu başlatmaz, tanıtım bitince kaldığı yerden sürer.
  3. Tanıtım 10 sn içinde başlayamazsa geri düğmesi yine de görünür olur ve kedi "Masaüstümüz hazır, sol üstteki oka bas." der. Masaüstüne hiçbir durumda kilitli kalınmaz.
  4. Tanıtım yarıda kalan kayıt yeniden açılınca masaüstüne erişim yine çalışır.
  5. Tanıtım v81 masaüstüne göre güncellenir: geri düğmesi → Trading → Uygulamalar → Başarımlar → Posta → Pati Dükkânı → Diğer → çöp kutusu ("Uygulamaları buraya sürükleyerek silersin") → Trading'e tıklat. Bobby Bankası ve Otomasyon henüz yüklü olmadığı için yoktur.
- **Kabul:** Oto-tur açıkken 2. işlemden sonra en geç 3 sn içinde odak geri düğmesindedir. Smoke'ta bunun gerçek tıklama testi olur.

### 1.5 Kedinin konuşma balonu (her yerde aynı)
- Kedi her konuştuğunda (`catSay66`, ipuçları, şakalar, uyarılar) balon **kedinin sol üstünde** çıkar.
  - Siyah zemin (#0B0B10), sarı yazı (#FFC54D), 13 px, en çok 2–3 satır, köşe yarıçapı 8. Kediye doğru küçük üçgen kuyruk.
  - Ekrandan taşacaksa aşağı-sola kayar ama hep kedinin sol üstünde kalır; panellerin ve monitörün önünde görünür.
- Odak tanıtımlarındaki (`fc80`) balonlar da aynı siyah-sarı stile geçer. Konumları odaklanan yerin yanında kalır (gösterilen yeri tarif etmek için), "Kedi" etiketi ve "Devam" düğmesi korunur (düğme sarı yazılı koyu).
- **Kabul:** masa ve telefonda balon kedinin sol üst çeyreğinde, ekran içinde, okunur (kontrast ≥ 7:1).

---

## 2. Masaüstü (v81b)

### 2.1 Gerçek masaüstü davranışı
- **Hazır gelen uygulamalar:** Trading, Uygulamalar, Başarımlar, Posta, Pati Dükkânı, Diğer klasörü (Galeri, Kamera, Not Defteri, Hava Durumu, Defter). Bobby Bankası ve Otomasyon hazır gelmez (bkz. §2.5).
- **Izgara:** Simgeler sol üstten sütun sütun dizilir; 104×96 hücre (telefonda 3 satır). Kullanıcı simgeyi sürükleyip başka hücreye bırakabilir: en yakın boş hücreye oturur, doluysa yer değiştirir. Konumlar kayda yazılır.
- **Sağ tık / uzun bas (0,5 sn) menüsü:**
  - Simgede: Aç, Yeniden adlandır, Sil (çöpe at).
  - Boş alanda: Yeni klasör, Simgeleri düzenle (varsayılan sıraya döner).
  - Menü gümüş, küçük, gölgesi hafif; dışarı tıklayınca kapanır.
- **Kutu seçimi:** Boş alanda basılı tutup sürüklemek ince sarı çerçeveli seçim kutusu çizer. Kutunun değdiği simgeler seçilir (arkaları hafif sarı). Seçili simgeler birlikte taşınır, klasöre ya da çöpe atılır. Boş alana tek dokunuş seçimi kaldırır. Telefonda uzun bas → sürükle.
- **Yeniden adlandır:** Simgenin altındaki ad yerinde düzenlenir. En çok 16 karakter; Enter kaydeder, Esc vazgeçer, boş ad kabul edilmez. Adı değişen uygulamanın pencere başlığı da yeni adı kullanır.
- **Klasör:** "Yeni klasör" boş hücrede klasör açar ve adı hemen düzenlenir. Simgeyi klasörün üstüne bırakmak onu içine taşır (klasör kısa bir "yutma" hareketi yapar). Klasör penceresinden masaüstüne sürüklemek dışarı çıkarır.
  - Klasör içinde klasör yoktur (tek düzey).
  - Klasör silinince içindekiler masaüstüne döner.
  - "Diğer" klasörü bu sisteme taşınır: sıradan bir klasör olur, adı değişebilir.
- **Yeni (hiç açılmamış) uygulama:** Simgesinin çevresinde 2 px sarı (#FFC54D) çerçeve vardır, ilk açılışta kalkar. Yanıp sönmez. İndirilip yeniden gelen uygulama da yeniden "yeni" sayılır.
- **Bildirim rozeti:** Bildirimi olan uygulamanın sağ üstünde küçük sarı rozet olur (Posta'daki gibi). Uygulama açılınca rozet söner.
- **Bildirim kutusu:** Yeni mektup, biten indirme gibi olaylarda ekranın sağ üstünde 3 sn'lik küçük kutu çıkar (uygulama simgesi + tek satır). Dokununca o uygulama açılır. Masaüstü kapalıyken (Trading açıkken) kutu çıkmaz, yalnız rozet kalır.
- **Çöp kutusu:**
  - Masaüstünün en sağ altında, görev çubuğunun hemen üstünde sabittir, taşınamaz.
  - Bir simge üstüne sürüklenince kapak açılır, bırakınca simge silinir ve kısa bir "düşme" animasyonu oynar. Silinen uygulama Uygulama Mağazası'ndan yeniden indirilir.
  - **Silinemeyen:** Yalnız Uygulamalar (mağaza). Çöpe bırakılınca yerine geri seker, kedi: "Onu silersen hiçbir şeyi geri yükleyemeyiz."
  - **Trading silinirse:** Simge çöpe düştükten hemen sonra kedi odak açar (v80 `fc80`), başka yere tıklanamaz:
    1. "Eyvah, Trading gitti! Onsuz alım satım yapamayız. Hemen geri yükleyelim." → Uygulamalar simgesi odakta, tıklatır.
    2. Mağazada Trading satırının "İndir" düğmesi odakta, tıklatır. İndirme Wi-Fi'den bağımsız 1,5 sn sürer.
    3. Bitince Trading simgesi odakta: "Tamam, yerinde. Bir daha yapma." → tıklatır, Trading açılır.
    Kesilirse (yenileme) açılışta yeniden başlar. Trading yokken tur başlamaz; Bobby ve robotlar arkada çalışmaya devam eder.
  - **Diğer silinen uygulamalar:** Sessizce silinir; içindeki veri (Not Defteri notu, Başarımlar ilerlemesi, kasalar) kaybolmaz, uygulama geri yüklenince aynen gelir. Başarımlar ya da Bobby Bankası silinirken kedi yalnız uyarır ("Ödüller orada duruyor, bilmiş ol."), engellemez.
  - Çöpe **tıklamak** pencere açmaz. Kedi 4 şakadan birini rastgele söyler, arka arkaya aynı şaka gelmez:
    1. "Çöpü karıştırmak bana yakışmaz. Gerçi geçen hafta…"
    2. "O kutu boş. Ben kontrol ettim. İki kez."
    3. "Çöp kutusunu açarsan içindeki eski grafikler kaçar."
    4. "Orası Bobby'nin gizli kemik deposu. Bilmiyormuş gibi yap."
- **Galeriden masaüstüne fotoğraf:** Galerideki fotoğraf masaüstüne sürüklenebilir (bkz. §2.3). Masaüstünde dosya simgesi olur: küçük önizleme, beyaz 2 px kenar, altta dosya adı (`foto-03.jpg` gibi). Çift tık/dokunuş tam ekran açar. Sil = yalnız masaüstündeki kopya gider, galeri aynı kalır.
- **Görev çubuğu:** Ekranın altında 30 px yüksekliğinde, monitörün iç temasında (koyu lacivert, ekran zemininden bir ton açık, üst kenarda 1 px ince açık çizgi); gümüş şerit değil.
  - Solda açık uygulamanın simgesi ve adı (masaüstündeyken "Masaüstü"), sağda saat (şimdiki `21:04` saati buraya taşınır).
  - Ping ve dişli sağ üstte kalır, görev çubuğuna taşınmaz.
  - Telefonda 26 px.
- **Kayıt:** `S.dk81 = {v:1, it:[{k, ad, x, y, in}], dr:[klasörler], wall, seen:[], del:[], inst:[]}`.
  - `it` simgelerdir. `k` uygulama anahtarı ya da `f:<foto>` / `d:<klasör>`. `x, y` ızgara konumu. `in` bulunduğu klasör.
  - Göç: yoksa v80 düzeninden kurulur, Diğer'in içi korunur.

### 2.1b Açılış ekranı, ekran koruyucu, otomatik kapanma
- **Açılış:** Güç düğmesiyle bilgisayar açılınca 1,5 sn açılış ekranı görünür: koyu zemin, ortada "TI-70" yazısı, altında küçük pati simgesi ve ince dolan çubuk (RM'de 0,3 sn). Ardından **her zaman Trading** açılır, masaüstü değil. Sayfa yeniden yüklenince de Trading ile başlanır.
- **Ekran koruyucu:** Bilgisayar açıkken 60 sn hiçbir girdi (tıklama, tuş, dokunma) olmazsa ve tur sürmüyorsa ekran koruyucu başlar: koyu zeminde coin ikonları yavaşça süzülür ve birbirinden seker, köşede küçük uyuyan kedi. Dokunmak ya da tuş kaldırır, kaldığı ekrana döner. RM'de tek sabit görüntü.
  - Oto-tur açıkken turlar sürdüğü sürece başlamaz.
  - Mini oyun duraklatılmış halde açıksa da başlar.
- **Otomatik kapanma:** Ekran koruyucu 120 sn sürerse bilgisayar kendiliğinden kapanır (v79 güç kapalı durumu, kırmızı güç düğmesi). Oto-tur durur; Bobby ve robotlar arkada çalışmaya devam eder. Açınca açılış ekranı + Trading.
- Ekran koruyucu ve kapanma ayardan kapatılabilir: Ayarlar → Oyun → "Ekran koruyucu" (varsayılan açık).

### 2.1c Gizli klasör "Kedinin Sırları"
- **Bulma:** 8 sn içinde sırasıyla kedi → Bobby → kedi → Bobby → lamba ipini çekmek. Oyunun olağan akışında kazara olmaz.
- **Ödül:** Bulununca kedi "Sırrımı buldun. Kimseye söyleme." der ve masaüstünde altın çerçeveli "Kedinin Sırları" klasörü belirir (silinebilir, mağazada "Gizli" olarak geri gelir).
- **İçerik (salt okunur):**
  - Kedinin 5 günlük sayfası (komik, kısa: "Bugün Bobby yine kuyruğunu kovaladı. Ben grafiği kovaladım. Kim kazandı belli.")
  - 3 piksel çizim (kedinin "sanat eserleri")
  - "Bobby'nin kemik haritası" (çöp kutusu şakasına bağlanan bir şaka)
- İpucu yok, Not Defteri ya da kedinin ipuçlarında anılmaz.

### 2.2 Pati Dükkânı masaüstünden açılınca
- Bütün ekranı kaplayan Prestij Merkezi katmanı açılmaz. Dükkân **monitör ekranının içinde** bir uygulama penceresi olarak açılır.
- Pencere ekranın iç alanına sığar (masada 1000×~680, telefonda ekran iç alanı). Kategoriler solda sekme olur, içerik sağda kayar.
- Satın alma ve giyme aynı fonksiyonları çağırır (kod tekrarı yok, yalnız yerleşim farklı). Prestij Merkezi'nden açılan dükkân eskisi gibi kalır.
- **Kabul:** pencere `#screen` dikdörtgeninin dışına 0 px taşar; kaydırma yalnız içerikte olur.

### 2.3 Galeri
- Fotoğrafa dokununca küçük bir menü açılır: **Sil** ve **Masaüstü arka planı yap**.
  - Sil onay ister ("Bu fotoğraf silinsin mi?" Sil / Vazgeç) ve `trading-idle-foto` deposundan kaldırır.
  - Arka plan yapılınca masaüstünün arkası o fotoğraf olur (`cover`, hafif koyulaştırma ki simge yazıları okunur).
- **"Masaüstü Fotoğrafları" klasörü:** Galeride en üstte durur, silinemez, içinde 8 hazır duvar kâğıdı vardır. Hepsi kodla üretilen piksel çizimler (dosya eklenmez, kanvasla bir kez çizilip önbelleğe alınır):
  1. Boğaz gece: köprü ışıkları, vapur
  2. Kedi pencerede uyuyor, yağmur
  3. Bobby parkta topla
  4. Yeşil mum grafiği, koyu zemin
  5. Galata çatıları gün batımı
  6. Uzay: dört boss coin gezegen gibi
  7. Altın mama tanelerinden doku (yalnız final sonrası açılır, öncesinde kilit simgesi)
  8. Sade gümüş fırça doku (varsayılan)
- Galeriden masaüstüne sürüklenen fotoğraf §2.1'deki gibi dosya simgesi olur.

### 2.4 Kamera: işaretle ve yakınlaştır
1. Vizörde bir yere dokununca orada **sarı kutucuk** (2 px #FFC54D kenar, köşe işaretleri) çıkar. Kutucuk sürüklenerek kaydırılabilir.
2. Yakınlaştırma kutucuğun merkezine doğru olur. Araçlar: fare tekerleği, iki parmak sıkıştırma ya da sağdaki dikey kaydırıcı; 1×–4×, yumuşak geçiş (RM'de anında).
3. Deklanşör o anki yakınlaştırılmış görüntüyü kaydeder (320×180 JPEG, en çok 12, eskiler gibi).
4. "Sıfırla" düğmesi 1×'e döner, kutucuğu kaldırır.

### 2.5 Uygulama Mağazası (yeni uygulama, masaüstünde hazır, silinemez)
- **Adı:** "Uygulamalar". Simgesi: gümüş çanta üstünde pati.
- **Bobby Bankası ve Otomasyon:** Hazır yüklü gelmez.
  - Sağdaki mağazada Bobby açılınca (Bobby kartı alınınca) kedi odak açar: "Bobby'nin kasası için bankayı yükleyelim." Ardından sırayla:
    1. Trading'in geri düğmesi
    2. Uygulamalar
    3. Bobby Bankası'nın "İndir" düğmesi
    4. Yeni simge
  - Her adım yalnız odaktaki yere tıklanarak geçilir. İndirme Wi-Fi'den bağımsız 1,5 sn sürer.
  - Otomasyon için aynısı, Otomasyon Merkezi açılınca.
  - Tur sürüyorsa tanıtım tur bitince başlar (bekleyen tanıtım, §1.4 ile aynı yöntem).
  - Göç: Bobby/Otomasyon'u zaten açılmış eski kayıtlarda uygulama yüklü sayılır, tanıtım gösterilmez.
- **İki sekme:**
  - **Yüklü:** Masaüstündeki her uygulama "Yüklü" etiketiyle görünür.
  - **Oyunlar:** 4 mini oyun (§5), her birinde kapak resmi, kısa tanıtım, boyut ve "İndir" düğmesi.
  - Silinmiş uygulamalar Yüklü sekmesinde "İndir" ile görünür.
- **İndirme:**
  - Düğme ilerleme çubuğuna döner. Süre Wi-Fi ping kademesine bağlıdır: kademe 1 → 1,5 sn, kademe 7 → 6 sn. Kademe 8'de (bağlantı yok) indirme başlamaz, kedi "İnternet yok, önce Wi-Fi." der.
  - İndirme sürerken simge masaüstünde ilk boş hücrede yarı saydam belirir ve altında ince ilerleme çubuğu dolar. Bitince tam görünür ve sarı çerçeveli (yeni) olur; açılınca çerçeve gider.
  - Bitince bildirim kutusu çıkar ("Yumak Eşleştirme indirildi").
- Kayıt: `S.dk81.inst` (indirilmiş oyunlar), `S.dk81.del` (silinmiş uygulamalar).

### 2.6 Bobby Bankası (ve Otomasyon kasası) yeni görünüm
- **Şu anki sorun:** Düğmeler hap şeklinde, düz renkli, birbirinin aynı. "Yapay zekâ yapmış" gibi görünüyor.
- **İstenen:** Oyunun gümüş metal diline uyan gerçek bir banka cihazı.
  - Üstte gömme koyu ekranda iki satır: "Ana kasa $X" ve "Bobby kasası $Y" (mavi #5ED8F5).
  - Altta fırçalı gümüş gövdede mekanik tuşlar: %10 · %25 · %50 · Hepsi. Tuşlar hafif bombeli, basılınca 1 px içe çöker ve gölgesi kısalır.
  - Yön seçimi iki konumlu gümüş sürgü anahtar olur ("Yatır ← → Çek"), iki ayrı hap düğme olmaz.
  - Elle tutar için gömme ekranda rakam alanı ve küçük rakam tuş takımı (telefonda kullanışlı).
  - Ana onay düğmesi geniş, gümüş-beyaz (`--pri75` ailesi), üstünde "Gönder" yazar.
  - Otomasyon kasası aynı cihazın yeşil (#57E39B) vurgulu kopyasıdır.
- Davranış ve BigInt hesap aynı kalır, smoke'taki banka testi geçmeye devam eder.

---

## 3. Para paneli, lamba ışığı (v81d)

### 3.1 Sol üst para paneli
- Ana bakiye büyür: masada 38 → 46 px, telefonda orantılı. Altın #FFC54D kalır.
- Altındaki satırlar ikonlu olur:
  - **Bobby:** solda 16×16 piksel Bobby yüzü, hemen sağında tutar **mavi** (#5ED8F5). "Bobby" yazısı kalkar.
  - **Otomasyon:** solda 16×16 piksel robot yüzü, hemen sağında tutar **yeşil** (#57E39B).
  - Satır yalnız ilgili kasa açılmışsa görünür (v79 kuralı).
- Taşma kontrolü: $999,99Sp gibi en uzun değer iki ölçüde de kutuya sığar (gerekirse yazı boyu otomatik küçülür).

### 3.2 Masa lambasının ışığı daha gerçekçi
- **Şu an:** Lambanın önünde düz, sert kenarlı bir üçgen var.
- **İstenen:**
  - Lamba başlığından çıkan, aşağı doğru genişleyen sıcak (#FFD58A) bir ışık konisi. Kenarları yumuşak, ışık uzaklıkla azalır: kaynağa yakın %22 opaklık, masada %8.
  - Masada lambanın altında elips şeklinde ışık lekesi; merkez sıcak, dışa doğru söner.
  - Işık lekesinin içindeki nesnelerin (mama paketi, kâğıtlar) masaya bakan kenarı hafif aydınlanır, arkalarına kısa ve yumuşak gölge düşer (tek yönlü, %15 siyah).
  - Monitör kasasının lambaya yakın sol kenarında ince sıcak yansıma.
  - Piksel stile uygun hafif dither (ince kareli geçiş) kullanılabilir; bulanık neon görüntüsü olmaz.
  - Lamba kapalıyken hepsi söner (0,3 sn), açılınca 0,15 sn kısa titreme ve yanma (RM'de titremesiz).

---

## 4. Bilgisayar süsleri ve LED'ler (v81d)

### 4.1 Ad değişikliği
Pati Dükkânı'nda "Bilgisayar stickerları" kategorisinin adı **"Bilgisayar süsleri"** olur. İçinde iki alt grup vardır: Stickerlar ve LED'ler.

### 4.2 LED şeritleri (dükkân)
- **Görünüş:**
  - Monitör kasasının dış kenarı boyunca, çerçeveden 4 px dışarıda, 3×3 px yuvarlak LED noktaları dizilir (masada ~14 px aralık; telefonda aynı oran).
  - Her noktanın çevresinde en çok 4 px'lik, %25 opaklıkta tek renk hale olur. Neon, bulanık parıltı ya da ekranı boyayan ışık yoktur. Minimal kalır.
  - Lamba kapalıyken haleler %35'e çıkar (odada daha belirgin).
- **Ürünler:** Her biri iki renkli (A/B) set.
  | Set | A | B |
  |---|---|---|
  | Buz | #5ED8F5 | #FFFFFF |
  | Nane | #57E39B | #1FCB8F |
  | Gün batımı | #FFB627 | #FF5A6A |
  | Lavanta | #C08BFF | #8FA2FF |
  | Kiraz | #FF5A6A | #FFC0CB |
  | Altın | #FFC54D | #FFF1C2 (yalnız final sonrası) |
- **Özel LED:** Son ürün. A ve B renkleri oyuncunun seçtiği renklerdir; renk tekerleği değil, 24 hazır renklik palet + açıklık kaydırıcısı (soluk renk seçilemez).
- **Fiyat:** Normal setler dükkânın mevcut biriminde bir sticker'ın 3 katı; Özel LED normal setin 2 katı. Uygulayan dükkân ölçeğine bakıp yuvarlar ve karar günlüğüne yazar.
- Aynı anda tek set takılı olur; "Çıkar" ile söner. Renk değiştirmek = dükkândan başka set takmak ya da Özel LED'in rengini düzenlemek.

### 4.3 LED bağlayıcı ve 5 mod
- Bir set takılınca monitörün sağ altında, çene kısmında küçük bir **LED bağlayıcı** kutusu çıkar: 22×12 px gümüş kutu, üstünde tek renk durum noktası, kutudan kasaya giden ince kablo.
- Bağlayıcıya her tıklayışta sıradaki moda geçilir (5'ten sonra 1). Mod numarası 1 sn küçük etiketle görünür ("Mod 3").
  1. **Sabit:** Hepsi A renginde sürekli yanar, hiç sönmez.
  2. **Yavaş geçiş:** Önce A'lar yanar, B'ler sönüktür (%20). 5 sn sonra tersine döner.
  3. **Orta:** Aynı geçiş, 2 sn arayla.
  4. **Hızlı:** Aynı geçiş, 0,5 sn arayla.
  5. **Hepsi yanıyor:** A ve B öyle hızlı (≈60 ms) değişir ki göz ikisini aynı anda yanıyor görür; gerçekte çok hızlı yanıp sönen LED gibi. Dönüşümlü sıralar A, B, A, B… dizilir.
- **RM'de** 2–5. modlar yanıp sönmez: A ve B aynı anda sabit yanar, yalnız mod etiketi değişir. Ayrıca ışığa duyarlılık için ayar: "LED yanıp sönmesi" aç/kapa.
- Kayıt: `S.cos.led = {set, a, b, mod}`, `S.cos.ledC = {a, b}` (özel renk). Prestijde korunur.

---

## 5. Dört mini oyun (v81c)

**Ortak kurallar:**
- Uygulama Mağazası'ndan indirilir. Monitör ekranının içindeki pencerede oynanır, tam ekran olmaz.
- Piksel çizim; ölçek tam sayı (net görüntü). Kedi ve Bobby oyundaki 64×64 çizimlerden küçültülmüş ya da 32×32 sürümleri.
- **Kontroller:** Fare/dokunuş ve klavye. Her oyunun ilk açılışında tek ekranlık "Nasıl oynanır" kartı (2–3 satır + küçük çizim); sonraki açılışta "?" düğmesinde.
- **Bir el** 1–3 dakika sürer. Duraklat düğmesi var; pencere kapanır ya da monitör kapanırsa otomatik duraklar.
- **Skor:** Her oyunun en iyi skoru kayda yazılır (`S.mg81 = {k:{best, n}}`). Rekor kırılınca kısa "Yeni rekor!" damgası.
- **Ekonomiye etkisi yok:** Para, Pati ya da başarım vermez.
- Ses: kısa, yumuşak efektler (`sfx2` ailesi), müzik ses ayarına bağlı. RM'de sarsıntı ve hızlı yanıp sönme yok.
- **Başarım-tasarım kalitesi:** Her oyunun ilk 10 saniyesi öğretici gibi kolay başlar, zorluk yavaşça artar. Kaybetme ekranı "Tekrar" düğmesi + skor + rekor gösterir. Tekrar başlamak 1 dokunuştur.

### 5.1 Mama Yağmuru (yakalama)
- **Sahne:** Odanın piksel kopyası. Kedi altta kâsesiyle sağa-sola gider.
- **Amaç:** Yukarıdan düşen mama tanelerini kâseye toplamak.
- **Kontrol:** Fare/parmakla yatay sürükleme ya da ←/→. Kedinin hızı sınırlıdır (ışınlanma yok).
- **Düşenler:**
  - Normal tane: +1.
  - Altın tane: +5, nadir.
  - Balık kılçığı: kâseye girerse 1 can gider.
  - Bobby'nin kemiği: kediye değil Bobby'ye gider. Yakalanırsa Bobby köşeden koşup kapar ve 5 sn mıknatıs verir: yakındaki taneler kâseye çekilir.
- **Can ve süre:** 3 can, süre sınırı yok. 20 tanede bir düşme hızı %8 artar. 150 taneden sonra rüzgâr taneleri hafifçe yana savurur.
- **Hissiyat:** Kâse doldukça içindeki mama yığını görünür büyür, her 50 tanede kedi kısa bir mutlu zıplama yapar.

### 5.2 Bobby Koşusu (zamanlama / zıplama)
- **Sahne:** Yandan görünüş; Bobby İstanbul sahil yolunda koşar (martılar, simit tezgâhı, banklar). Arka plan iki katmanlı ve yavaş kayar.
- **Amaç:** En uzağa gitmek.
- **Kontrol:** Dokun/boşluk = zıpla. Basılı tutmak daha yüksek zıplatır (en çok 0,25 sn'ye kadar). Havadayken bir kez daha basmak kısa süzülme yapar (kulaklar açılır).
- **Engeller:** Su birikintisi (alçak), bank (orta), uyuyan sokak kedisi (atlanır; çarpılırsa kedi uyanıp kızgın bakar, el biter), martı (yüksekte; altından geçilir, zıplanırsa çarpılır).
- **Toplananlar:** Kemik +10. Simit +25, nadir.
- **Hız:** 30 sn'de bir %6 artar. 2. dakikadan sonra akşam olur, sokak lambaları yanar (yalnız görsel).
- **Skor:** metre + kemik puanı.

### 5.3 Yumak Eşleştirme (hafıza)
- **Sahne:** Masanın üstünde kapalı kartlar; arkalarında yumak deseni.
- **Amaç:** Aynı resimli iki kartı bulmak. Resimler oyunun kozmetikleri: kedi kıyafetleri, Bobby yelekleri, kaplar, coin ikonları.
- **Kontrol:** Kart tıklanır. İki kart açılır; eşleşmezse 0,8 sn sonra kapanır.
- **Seviyeler:** 4×3 → 4×4 → 5×4 → 6×4 (telefonda kart boyu ≥ 44 px kalacak şekilde ızgara uyarlanır).
- **Kedi yardımcısı:** Her seviyede bir kez kediye dokununca kedi rastgele bir kartın köşesini 1 sn kaldırıp gösterir.
- **Skor:** Seviye başına kalan süre + yanlış sayısına göre puan. Seriler ×1,5 ile ödüllendirilir (3 doğru üst üste).

### 5.4 Lazer Kovalamaca (yönlendirme)
- **Sahne:** Kuşbakışı oda (halı, koltuk, vazolar, kitap yığınları).
- **Amaç:** Oyuncu lazer noktasını gezdirir, kedi noktayı kovalar. Kedi odadaki yıldızlara değince yıldız toplanır.
- **Kontrol:** Fare/parmak lazeri doğrudan yönetir. Kedinin ivmesi ve dönüş yarıçapı vardır, çok keskin dönüşte kayar.
- **Riskler:**
  - Kedi koşarken vazoya ya da kitap yığınına çarparsa devrilir: −1 can, 3 can.
  - Bobby ara sıra odaya girer ve kediyi kovalamaya başlar; Bobby'ye 3 kez yakalanmak 1 can.
  - Lazer 2 sn'den uzun tek yerde durursa kedi sıkılıp yatar, yıldız süresi akmaya devam eder.
- **Yıldızlar:** Yıldızın süresi 6 sn, sonra kaybolur. Her 10 yıldızda yeni oda düzeni ve daha fazla eşya.
- **Skor:** yıldız sayısı + kalan can bonusu.

---

## 6. Büyük final, teşekkürler, müzikler, altın kaplama (v81e)

Finalin amacı: oyuncunun saatlerdir beslediği kedinin "dünyayı doyurma" hayaline ortak olmak. Final bir video gibi izlenmez; **her aşamada oyuncunun eli işte**. Tıklamadan da ilerler ama dokunmak hep daha güzel bir şey yapar. Toplam süre: oynayarak ~3,5 dk, hiç dokunmadan ~4 dk, Atla ile her aşama anında geçilir.

### 6.0 Genel
- **Çözünürlük:**
  - Bütün final kanvasları `devicePixelRatio` ile çizilir (en çok 2). Piksel çizimler en yakın komşu ile tam sayı ölçeklenir.
  - Haritadaki ev, yol ve hayvan çizimleri şimdiki 2–3 katı ayrıntıda yeniden üretilir: ev pencereleri, kapı tokmağı, çatı kiremidi sırası; hayvanlarda 2 kare yürüme + oturma + yeme kareleri.
  - Bulanıklık ya da büyütülmüş iri piksel görünmez.
- **Performans:** Telefonda en az 30 fps, masada 60. Hayvan sayısı aşamaya göre artar ama ekranda çizilen en çok 220; uzaktakiler tek piksel/küçük leke olarak toplu çizilir.
- **Hayvanlar:** Her aşamada kedi + köpek (kabaca 2/3 kedi, 1/3 köpek); renk ve desenler çeşitli (tekir, siyah, beyaz, sarman, benekli köpek, kangal tipi iri köpek). İstanbul'un sokak hayvanları teması: sokakta yatan kediler, tezgâh önünde köpekler.
- **Üst satır:** Her aşamada tek satırda ne yapılacağı ve sayaç ("Beslenen: 2.175") yazar. Sağ altta Atla.
- **Kayıt ve yenileme:** Final sırasında sayfa yenilenirse doğrudan Teşekkürler ekranından devam eder (`S.done` + `S.fin81` aşama).

### 6.1 Aşama 1: Oda (altın paket)
- **Başlangıç:** Kedi Altın Mama paketini masaya çeker, kapağı açma tarifi (v80 kapak odağı) biter, paket havaya kalkar ve eğilir. Dökülen mama durmaz (sınırsız).
- Paket fare/parmağı takip eder; tutulan yere dökülür. Dokunulmazsa kendi kendine yavaşça sağa-sola gezer.
- **§1.1'e göre:** Bobby ve kedi normal boyda, yığın ekranın en altından yükselir ve masanın, panellerin üstünü örter.
- **Hayvanlar:** Kâse taşınca 2,5 sn sonra pencereden ve kapıdan kediler, köpekler gelir. Yığının üstünde yürür, yerler, kalp çıkarır, oturur.
- **Ses:** Mama tıkırtısı, hayvan sesleri yumuşak ve seyrek (en çok 2 ses/sn).
- **Bitiş ve geçiş:** Ekranın %40'ı dolunca geçiş başlar:
  - Kamera pencereye doğru yaklaşır, pencerenin camı ekranı kaplar.
  - Camdan dışarı geçilir ve kuşbakışı sokağa inilir (0,8 sn kesintisiz yakınlaşma + kararmasız geçiş).

### 6.2 Aşama 2: Sokak (İstanbul mahallesi)
- **Mekân:** Arnavut kaldırımlı dar sokak, iki yanda cumbalı renkli evler, köşede bakkal, simit tezgâhı, çınar ağacı, çatılarda martılar. Kuşbakışı, hafif eğik.
- **Etkileşim:**
  - İmleç/parmak gezdikçe kedinin evinden (mor çatılı ev) imlecin olduğu yere altın mama yayı uçar; tıklamaya gerek yok.
  - Tıklamak/dokunmak o noktaya büyük avuç mama atar (geniş halka).
  - İmleç yoksa mama aç hayvanlara kendiliğinden gider.
- **Hayvanlar:** 12–20 kedi-köpek. Doyan hayvan kalp çıkarır, kendi evine koşar; o evin pencereleri altınla dolar ve ev "fışkırır" (çatıdan mama yayı komşulara).
- **Bitiş:** Sokaktaki evlerin %70'i dolunca kamera yükselir.

### 6.3 Aşama 3: Mahalle (Cihangir–Galata yamacı)
- **Görünüm:** Ölçek ½. Evler küçülür, yokuşlu sokaklar ve merdivenler görünür. Galata Kulesi solda yükselir (piksel siluet, konik külah).
- **Hayvanlar:** 40–70, küçükken bile seçilebilir (en az 6×4 px, iki renk).
- **Etkileşim:**
  - İmleç gezdirmek yine mama uçurur.
  - Dokunmak "büyük patlama" yapar: o noktadan halka dalga, çevredeki evler aynı anda dolar.
- **Mama akıntıları:** Dolan evlerden yokuş aşağı altın dereler akar ve yolları doldurur.
- **Bitiş:** %70 dolunca kamera yükselmeye başlar.

### 6.4 Aşama 4: Şehir (Boğaz)
- **Görünüm:** Ölçek ¼. İki yaka, ortada Boğaz suyu, iki köprü (piksel kablolar, gece ışıkları), vapurlar (yavaş geçer, arkasında köpük izi), cami kubbe ve minare siluetleri, Kız Kulesi.
- **Hayvanlar:** 120–200 (çoğu nokta grubu, yakındakiler sprite).
- **Etkileşim:**
  - İmleç gezdikçe meydanlarda fıskiye açılır.
  - Dokunmak o semtte "mama yağmuru" başlatır (bulutlardan iner).
  - Vapurlar mama taşır: vapura dokunmak karşı yakaya mama götürür.
- **Altın yayılım:** Şehir yavaş yavaş altına döner, sudaki yansıma da altınlaşır.
- **Bitiş:** %70 dolunca büyük uzaklaşma başlar.

### 6.5 Aşama 5: Büyük uzaklaşma ve bulutlar (geçiş, ~5 sn, kesintisiz)
- **Kamera:** Hızla ve sürekli yükselir (üstel yakınlaşma tersine; ilk saniye yavaş, sonra hızlanır, sonda yavaşlar).
- **Sıra:**
  1. Boğaz'ın tamamı ve İstanbul'un altın lekesi.
  2. Marmara Denizi ve kıyılar.
  3. Türkiye'nin tanınır silueti (piksel, kıyılar sadeleştirilmiş). İstanbul altın bir nokta olarak parlar (glow değil, dolu altın piksel kümesi).
  4. **Bulut katmanı:** 3 katmanlı paralaks bulut kameraya doğru gelir ve kenarlardan geçer. Yakın bulutlar büyük ve hızlı, uzaktakiler yavaş. Bulut aralarından aşağıdaki Türkiye görünür. Bulutların altı gün ışığıyla sıcak, üstü beyaz.
  5. **Atmosfer:** Mavi ince kenar; gökyüzü koyulaşır, yıldızlar belirir.
  6. Dünya küresi görünür, Türkiye önde.
- **Oyuncu:** Bu kısımda imleç bulutları hafifçe iter (dokunulan bulut kenara kayar). Atla düğmesi açık.
- **RM:** Sırayla 5 sabit kare, yumuşak geçişle.

### 6.6 Aşama 6: Dünya
- Küre yavaşça döner. Altın, İstanbul'dan başlayıp kıtalara yayılır.
- **Etkileşim:**
  - İmleç kürenin üstünde gezince altın yay bırakır.
  - Dokunmak o noktada altın patlaması yapar.
  - Küre sürüklenerek döndürülebilir.
- **Sayaç:** Milyarlara çıkar ("Beslenen: 2.801.495.530"), son hanede kısa dönme animasyonu.
- **Bitiş:** %100'de küre tümüyle altın olur. Bir an durur, kürenin etrafında altın halka (dolu piksel, parıltı değil) oluşur, sonra kapanışa geçilir.

### 6.7 Aşama 7: Kapanış
- Kamera küreden geri odaya, kedinin yüzüne yavaşça döner (ters yolculuk, 2 sn, bulutlardan hızla geçerek).
- Kedi masada, karnı tok, gözleri yarı kapalı. Yanında Bobby uyuklar. Pencere dışında İstanbul gecesi, uzakta altın ışıklar.
- Ekranın ortasında tek satır: **"Herkes doydu."** (yavaşça belirir), 3 sn sonra küçük satır: "Teşekkürler."

### 6.8 Teşekkürler ekranı (eski "Baştan başla" kartının yerine)
- **Başlık:** Büyük "Teşekkürler" (Türkçe; EN: "Thank you").
- **Akan yazılar:** Altında aşağıdan yukarı yavaşça akan jenerik (≈ 28 px/sn). Kullanıcı tekerlek, sürükleme ya da dokunarak ileri-geri kaydırabilir; bırakınca akış kaldığı yerden sürer. Sağ altta "Hızlandır" (×4) ve "Geç" düğmeleri.
- **Jenerik içeriği (sırayla):**
  1. Oyunun adı ve küçük kedi + Bobby çizimi
  2. **Geliştiriciler:** Tuna Tanrıkulu, Hüseyin Bulut
  3. **Teşekkürler:** 20 satırlık yer tutucu ("—"); isimler kullanıcıdan gelecek, `CREDITS81` dizisinde kolayca değiştirilebilir
  4. **Oyun ekibi** (karakterler, şakacı ama kısa):
     - Baş Trader: Kedi
     - Güvenlik ve Moral: Bobby
     - Gece Vardiyası: Robotlar
     - Ses: Martılar
  5. **Senin yolculuğun:** toplam süre, işlem sayısı, en iyi kâr, açılan coin, kazanılan yıldız, beslenen hayvan sayısı, dört koşunun süreleri
  6. Fontlar ve lisanslar: Inter, Caveat (OFL)
  7. Son satır, ekranın ortasında kalır: "Kedin seni bekliyor." Altında iki düğme:
     - **Odaya dön:** Oyun final sonrası halinde açılır: madalya, altın kaplama, kedi masada, mini oyunlar ve masaüstü serbest.
     - **Jeneriği tekrar izle.**
- "Baştan başla" bu ekrandan kalkar; yeni oyun yalnız Ayarlar → Geliştirici/Sıfırla'dadır (onaylı).
- **Arka plan:** Koyu gece, aşağıda yavaşça geçen İstanbul silueti. Jenerik boyunca altın mama taneleri seyrek yağar. Kedi ve Bobby köşede yürüyüp yazıların arasında arada bir görünür.

### 6.9 Müzikler (her final ekranına ayrı)
Hepsi kodla üretilir (WebAudio, `m70make` altyapısı). Dosya eklenmez. Ses düzeyi `S.set.mvol`, kapalıysa sessiz. Geçişlerde 1,5 sn çapraz geçiş. Kare ve testere dalga yok; yumuşak sinüs, üçgen ve hafif FM, lowpass. Kutlama parçası daha parlak olabilir (lowpass 5 kHz).

| Ekran | Hava | Tempo | Not |
|---|---|---|---|
| Oda | Sıcak, merak | 92 | Piyano benzeri arpej + yumuşak bas; mama tıkırtısıyla ritim uyumlu |
| Sokak / Mahalle | Neşeli, yürüyen | 104 | Bağlama/kanun çağrıştıran tınılı ezgi (kopya değil), martı sesleri seyrek |
| Şehir (Boğaz) | Geniş, yükselen | 104 | Mahalle temasının orkestral, telli pad'li hali; vapur düdüğü 1 kez |
| Uzaklaşma / Bulut | Nefes kesen | 0 | Ritimsiz, yükselen pad + rüzgâr; bulut geçerken hafif hışırtı |
| Dünya | Görkemli | 80 | Ana temanın yavaş, geniş akorlu hali; %100'de tek zil |
| Kapanış | Huzur | 60 | Tek melodi, müzik kutusu tınısı |
| Teşekkürler | Kutlama | 112 | Ana temanın parlak, mutlu düzenlemesi, el çırpma benzeri vurgular. Jenerik sonunda yumuşak kapanış, sonra döngü |

- **Ana tema:** 8 ölçülük tek bir ezgi bütün parçaların ortak motifidir; oyuncu finali tek bir hikâye gibi duyar.
- Denetim: `araclar/qa/muzik70.js` benzeri `muzik81.js` ile her parçanın frekans sınırı ve ses düzeyi ölçülür.

### 6.10 Final sonrası altın kaplama
- Final bitince bütün gümüş arayüz altına döner:
  - Paneller, düğmeler, kartlar, monitör kasası, raf, bağlayıcılar.
  - Yazılar okunur kalır (koyu kahve #3B2A12 ya da krem).
  - Altın tonları: açık #FFE7A8, orta #FFC54D, koyu #B8860B, fırça dokusu gümüştekiyle aynı.
- Ayar: Pati Dükkânı ve Ayarlar → Görünüm'de "Altın kaplama" aç/kapa (varsayılan açık). `S.set.gold81`.
- Uygulama: `:root[data-gold]` ile değişken setleri değiştirilir, yeni `!important` yok. Kontrast ≥ 4,5:1 denetlenir.

---

## 7. Kayıt alanları (özet)
| Alan | Varsayılan | Açıklama |
|---|---|---|
| `dk81` | v80 düzeninden kurulur | masaüstü: simgeler, klasörler, arka plan, görülenler, silinenler, indirilenler |
| `mg81` | `{}` | mini oyun rekorları |
| `cos.led`, `cos.ledC` | yok | LED seti, mod, özel renk |
| `set.gold81` | `1` | altın kaplama (yalnız final sonrası etkili) |
| `set.ledbl` | `1` | LED yanıp sönmesi |
| `fin81` | `0` | final aşaması (yenilemede devam) |
| `set.ss81` | `1` | ekran koruyucu + otomatik kapanma |
| `sec81` | `0` | gizli klasör bulundu |

Hepsi `KEEP79` listesine eklenir (koşular arasında korunur).

---

## 8. Test ve kabul (v81f)
- **Smoke'a yeni bölüm `3z`:**
  - Masaüstü tanıtımı Oto-tur açıkken başlar.
  - Simge sürükle-bırak konumu kayda yazılır; kutu seçimiyle 3 simge birlikte taşınır.
  - Trading silinince zorunlu yeniden yükleme akışı çalışır; Bobby açılınca banka yükleme akışı çalışır.
  - Bildirim rozeti uygulama açılınca söner; indirme simgede ilerler, bitince sarı çerçeve, açılınca kalkar.
  - Açılış ekranından sonra Trading açık; 60 sn hareketsizlikte ekran koruyucu, +120 sn'de kapanma (test hızlandırılmış zamanla).
  - Gizli klasör kombinasyonu çalışır, yanlış sıra çalışmaz.
  - Kedi balonu kedinin sol üstünde, siyah-sarı.
  - Yeniden adlandırma, klasöre taşıma, çöpe atma ve mağazadan geri indirme çalışır. Trading ile Uygulamalar silinmez.
  - Çöpe tıklamak pencere açmaz, şaka söylenir.
  - Galeri: sil ve arka plan; 8 hazır duvar kâğıdı.
  - Kamera: kutucuk, 2× yakınlaştırma ve çekim.
  - Dükkân monitör içinde, taşma 0.
  - LED: 5 mod döngüsü, RM'de sabit.
  - Para paneli ikonlu, renkler doğru, taşma yok.
  - 4 oyun: aç, 5 sn oyna, rekor yaz.
  - Final: odada hayvan boyu, ekranın dibi dolu, aşama sırası, bulut geçişi, küre %100, Teşekkürler ekranı kayar ve "Odaya dön" çalışır.
  - Altın kaplama aç/kapa.
  - Göç: eski kayıt hatasız açılır.
- **Ekranlar:** `docs/tasarim/v81-ekran/` (masa 1600×900 + tel 844×390), finalin her aşaması dahil.
- **Belgeler:** CLAUDE.md v81 satırı, `docs/tasarim/v81-tasarim.md`, kod haritası, karar günlüğü.
- **Süre ölçümü:** Final oynayarak / dokunmadan süreleri ölçülüp belgeye yazılır.

## 9. Açık kalan
- Teşekkürler listesindeki 20 isim kullanıcıdan gelecek (şimdilik "—").
