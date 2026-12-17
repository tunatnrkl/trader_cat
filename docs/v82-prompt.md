# v82 şartnamesi — başarım ızgarası, final (hayvan besleme + harita yakınlaşması), masaüstü odakları, kamera, kedi balonlu tanıtımlar

Tarih: 2026-12-17. Kaynak: kullanıcının 2026-12-17 mesajı (v81 sonrası oynama). Kullanıcı soru sormadan uygulanmasını istedi ("promtu yazdıktan sonra promtta yazanları uygula").

Uygulama sırası ve kayıtlar:
1. **v82a**: iki hata (altın paket, ikram ön animasyonu) + Başarımlar 4×4 gümüş.
2. **v82b**: klasör odağı, çöp, "Emin misin?".
3. **v82c**: kamera küçük resmi + filtreler.
4. **v82d**: kedi balonlu tanıtımlar.
5. **v82e**: final.
6. **v82f**: test, ekranlar, belgeler.

Her aşama ayrı kayıt olur (`araclar/surum.sh`, smoke geçmeden kayıt yok). Kod "v82 BAŞLA … v82 SON" JS bloğunda ve `<style id="v82">` içinde durur. Eski fonksiyonlar sarmalanır ya da yerinde düzeltilir.

---

## 0. Değişmez kurallar

- **Kayıt:**
  - Anahtar `trading-idle-save`, `v:53`.
  - Yeni alanlar varsayılanla gelir; eski kayıt hatasız açılır.
  - Koşular arası alanlar `KEEP79`'a eklenir.
  - Kamera filtresi yalnız `S.set.cf82` (ayar) olarak tutulur; tanımsızsa "Normal".
- Para BigInt. Final sayaçları sayıdır, para değildir.
- **Ölçüler:** monitör 1048×778 kalır. Monitör küçülmez, masa büyümez.
- **CSS:** yeni kurallarda `!important` yok.
- **Metin:** her yeni metin Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır.
- **Görünüş:** emoji, neon, glow ve soluk renk yok. Global `.end` sınıfı kullanılmaz.
- **Hareket azaltma (RM):**
  - Yakınlaştırmalar kısa solma geçişine döner.
  - Parçacıklar azalır.
  - Yanıp sönme olmaz.
- **Ekranlar:** telefon yatayı 844×390 ile masa 1600×900 ve 1920×1080'de taşma olmaz. Konsol temiz kalır.

---

## 1. Hatalar (v82a)

### 1.1 Altın Mama kaba dökülürken paket ilk anda görünmüyor
- **Görülen:**
  - Son koşuda Altın Mama alınır ve "Kediye ver" ile kaba dökülür.
  - Dökme başlarken altın paket ekranda yok; mama havadan akıyor gibi.
  - Paket bir süre sonra ya da hiç görünmüyor.
- **İstenen:**
  - Dökme sırasının ilk karesinden itibaren paket kabın üstünde, eğik (dökme açısında) görünür.
  - Mama paketin ağzından akar.
  - Paket, dökme bitince kaybolur (eski davranış).
- **Yöntem:**
  - Sorun Playwright ile canlandırılır: S.pr=3, mama alınmış, "Kediye ver".
  - İlk 10 kare `#bigsack` ve tuvalin görünürlüğü ile `getBoundingClientRect` ölçülür.
  - Neden bulunur: büyük olasılıkla `layersOff()` paketin sınıfını siliyor ya da final odası (`room80` / `playFinal`) paketi gizliyor.
  - Neden karar günlüğüne yazılır.
- **Kabul:** dökme başladıktan 100 ms sonra paket görünür (`display` ≠ none, en ve boy > 20 px, kabın ±200 px yakınında).

### 1.2 İkram açılınca, satın almadan önce düşme animasyonu oynuyor
- **Görülen:**
  - Taze Su, Süt ya da Ton Balığı kataloğun boss'u açıldığında görünür olur.
  - Daha satın alınmadan ekranda bir animasyon oynar (su ekranda aşağı düşüyormuş gibi), sonra kaybolur.
- **İstenen:**
  - İkramın ilk görünmesinde yalnız tepsideki ikram kartı belirir (mevcut kart açılış animasyonu yeterli).
  - Ekranın ortasından düşen ya da masaya inen ikram çizimi **yalnız satın alınınca** oynar.
  - Final ikramı (Altın Mama) için de aynısı geçerlidir.
- **Yöntem:**
  - Boss açılışı canlandırılır; bu sırada oluşan DOM ve kanvas çizimleri kaydedilir.
  - Adaylar:
    - `ph69` fiziğinde "ikram ortadan düşer";
    - `drop68` / `katDrop68`;
    - `sackIntro(fly)`'ın görünürlük öncesi çağrılması;
    - ikram kartı için `revealCard67`.
  - Satın alınmamış ikram (`!S.food`) için düşme tetiklenmez.
- **Kabul:** boss açılışından sonraki 3 sn içinde ekranda (tepsi dışında) ikram çizimi yok; satın alınınca düşme yine oynar.

---

## 2. Başarımlar uygulaması: 4×4 gümüş kareler (v82a)

- **Izgara:** 16 başarım 4 sütun × 4 satır kare kutucuktur; masada ve telefonda aynı. Sayfa kaymasız sığar; gerekirse kutucuk içi yazı küçülür.
- **Kutucuk:**
  - Zemin parlak gümüş: `--sv74a/b` belirteçleriyle yukarıdan aşağı açık → orta gümüş geçiş.
  - Kenarı 1 px koyu gümüş, köşe 10 px.
  - Yazı koyu lacivert (#14204A).
  - İkincil yazı #3A4566 (soluk değil, kontrast ≥ 4.5:1).
- **İçerik (yukarıdan aşağı):**
  - madalyon (kademe rengi);
  - ad (en çok 2 satır);
  - kademe noktaları;
  - ilerleme "12 / 50";
  - ödül hazırsa "Al" düğmesi (siyah parlak `--bk74`, altın yazı).
  - Açıklama yazısı kutucukta görünmez, dokunup basılı tutunca ya da üstüne gelince `title` / kısa balon olarak çıkar.
- **Durumlar:**
  - Tamamlanan kutucukta sağ üstte küçük altın tik.
  - Kilitli ya da 0 ilerlemede kutucuk yine gümüştür; yalnız madalyon gri çizilir.
- Üst şerit (Puan) aynen kalır.
- **Kabul:**
  - Uygulamada `.al79` 4 sütunlu ızgaradır.
  - Her kutucuğun en/boy oranı 0,9–1,1.
  - Kutucuk arka planı gümüş (ortalama parlaklık > 150).
  - Telefon ve masada taşma yok.

---

## 3. Masaüstü: klasör odağı, dışa dokununca kapanma, çöp ve "Emin misin?" (v82b)

### 3.1 Klasör açılınca odak yalnız bilgisayarın içinde
- **Odak katmanı:**
  - Bir klasör açıldığında (`G.fd81`) monitörün **içinde** (masaüstü alanı `#os79`) yarı saydam koyu katman (`.fz82`, rgba(4,7,24,.62)) çıkar.
  - Katman masaüstü simgelerinin ve görev çubuğunun üstünde, klasör penceresinin altındadır.
  - Monitörün dışı (oda, masa, paneller) **kararmaz**.
- **Kapanma:**
  - Klasör penceresinin dışında bir yere (koyu katmana) dokunmak klasörü kapatır.
  - Kapat (×) ve Esc de kapatır (mevcut).
- **Sürükleme:**
  - Klasör içinden bir simge dışarı sürüklenirse katmanın üstüne bırakılan simge masaüstüne çıkar.
  - Bu bırakış klasörü kapatmaz.
  - Sürükleme sırasında katman tıklaması sayılmaz.
- Klasör açılış/kapanışında katman 150 ms solar (RM'de anında).

### 3.2 Klasör çöpe atılınca içindekilerle birlikte silinir
- Klasör çöpe sürüklenince ya da sağ tık → Sil seçilince klasör ve içindeki her öge silinir.
- **İçindeki ögeler:**
  - Uygulamalar `D.del`'e girer ve Uygulamalar'dan geri indirilebilir.
  - Fotoğraf ve duvar kâğıdı kısayolları yalnız masaüstünden kalkar; galeri dosyaları silinmez.
- **İstisnalar:**
  - Klasörde "Uygulamalar" (`app`) varsa o silinmez: masaüstüne çıkar ve kedi "Onu silersen hiçbir şeyi geri yükleyemeyiz." der.
  - Klasörde Trading varsa mevcut "Trading gitti" kurtarma tanıtımı oynar.
- "Diğer" klasörü de aynı kurala uyar.

### 3.3 Her silmede "Emin misin?" (bilgisayarın içinde odaklı)
- **Ne zaman sorulur:**
  - masaüstünde çöpe sürükleme;
  - sağ tık / uzun bas → Sil;
  - galeride fotoğraf silme (mevcut onay bu yeni görünüme taşınır).
- **Ne sorulmaz:**
  - `app` yalnız başına silinmek istenirse onay yerine kedi cümlesi gelir (mevcut).
  - Sürüklenen ögeler çöpe bırakılmadıysa onay açılmaz.
- **Kutu:**
  - Monitörün içinde ortada küçük bir kutudur (`.dc82`).
  - Arkasında yalnız monitör içinde koyu katman olur; monitörün dışı kararmaz.
  - Metin:
    - tek öge: "«Ad» silinsin mi?";
    - birden çok öge: "{n} öge silinsin mi?";
    - klasör: "«Ad» klasörü ve içindeki {n} öge silinsin mi?".
  - Altında "Uygulamalar'dan geri yükleyebilirsin." notu yalnız uygulama varsa yazılır.
- **Düğmeler:**
  - "Sil" (kırmızı #FF5A6A zemin, beyaz yazı) ve "Vazgeç".
  - Odak Vazgeç'te başlar. Enter odaklı düğmeyi çalıştırır, Esc vazgeçer.
- Dışarı (katmana) dokunmak = Vazgeç.
- Onay beklerken sürüklenen simgeler eski yerine döner; Sil'e basılınca silinir.
- `del81(keys)` doğrudan çağrılırsa (testler, kod) onay sormadan siler. Arayüz yolları `ask82(keys)` kullanır.

---

## 4. Kamera: sağ altta galeri küçük resmi + filtreler (v82c)

### 4.1 Küçük resim
- Fotoğraf çekilince deklanşör flaşından sonra çekilen kare 250 ms'de küçülerek kamera görüntüsünün **sağ alt köşesine** uçar.
- Orada 64×64 (telefonda 96×96) yuvarlak köşeli (8 px) küçük resim olarak kalır: beyaz 2 px kenar, hafif gölge.
- Gerçek telefonlardaki galeri kısayolu gibidir.
- Kamera açılınca son çekilen fotoğraf (varsa) orada görünür; hiç fotoğraf yoksa küçük resim yoktur.
- Küçük resme dokununca Galeri uygulaması açılır ve son fotoğraf büyük görünümde (`gview79`) gösterilir.
- Kayıt dolu ya da gizli mod ise küçük resim çıkmaz, mevcut hata yazısı görünür.

### 4.2 Filtreler
- Deklanşörün yanında yatay filtre şeridi bulunur. Her filtre adıyla küçük bir yuvarlak önizleme kutusudur; seçili olanın altı altın çizgilidir.
- **Filtreler:**

  | Filtre | Görünüş |
  |---|---|
  | Normal | değişiklik yok |
  | Siyah-Beyaz | parlaklık |
  | Sepya | sıcak kahve |
  | Sıcak | kırmızı +, mavi − |
  | Soğuk | mavi +, kırmızı − |
  | Gece | koyu, mavi yeşil, düşük doygunluk |
  | Piksel | 4×4 blok |
  | Canlı | doygunluk +%40 |

- Filtre canlı önizlemeye ve çekilen fotoğrafa aynen uygulanır. Uygulama piksel işlemiyle yapılır (`getImageData` renk matrisi); `ctx.filter`'a güvenilmez.
- Son seçilen filtre `S.set.cf82` ile hatırlanır.
- Performans: önizleme 640×360'ta 45 ms aralıkla çizilir; filtre işi bir karede 6 ms'yi geçmez.
- **Kabul:**
  - Sepya seçilip çekilen fotoğrafın ortalama R > B olur.
  - Siyah-Beyaz'da R≈G≈B (±3).
  - Küçük resim `#app79 .th82` içindedir ve tıklanınca Galeri açılır.

---

## 5. Kedi balonlu tanıtımlar: kedinin sol üstünde, siyah zemin, sarı yazı (v82d)

- **Kapsam:**
  - Kedinin konuşarak bir yeri tanıttığı bütün odaklı akışlar (`fc80`):
    - Wi-Fi tanıtımı `wi80Intro`;
    - masaüstü tanıtımı `dt80Start`;
    - Trading kurtarma `tg81`;
    - Bobby / Otomasyon yükleme `ik81`;
    - ileride eklenecekler.
  - Volatilite eğitimi `cv79Start` de aynı görünüme geçer.
- **Yazının yeri:**
  - Açıklama yazısı artık hedefin yanında değil, **kedinin sol üstünde konuşma balonu** olarak çıkar.
  - Balonun sağ alt köşesinde kediye bakan küçük kuyruk (üçgen) vardır.
  - Konum hesabı `cb81` ile aynıdır: balonun sağ kenarı kedinin %30'unda, alt kenarı kedinin üst %12'sinde.
- **Görünüş:**
  - Zemin siyah (#0B0B10), yazı sarı (#FFC54D), ince altın kenar (1 px rgba(255,197,77,.45)), köşe 12 px.
  - Başlıkta "Kedi" yazmaz; kedinin kendisi konuşur.
  - "Devam" düğmesi balonun içinde kalır (koyu zemin, sarı yazı).
- **Odak:**
  - Ekran yine kararır.
  - Hedef altın çerçeveyle açık kalır.
  - **Kedi de karanlığın dışında, açık kalır**: ikinci delik, kedinin çevresinde 12 px pay.
  - Balon karanlığın üstündedir.
  - Karartma tek katmandır ve iki deliklidir (`clip-path: path(evenodd …)`). Yalnız hedef tıklanabilir (mevcut `wait:'click'` kuralı); kedi tıklanamaz.
- **Çakışma:**
  - Balon hedefin üstüne gelirse önce yukarı, olmazsa sola kayar. Ekran dışına taşmaz (8 px kenar).
  - Hedef kedinin kendisiyse tek delik çizilir.
- Telefonda balon en çok 560 px, yazı 24 px (mevcut ölçü).
- Bu sırada normal kedi balonu (`#catsay66`) gizlenir, yazı yalnız odak balonundadır.
- **Kabul:**
  - Her `fc80` adımında `.tx80` kutusunun sağ alt köşesi kedinin üst yarısına 60 px'ten yakındır.
  - Hedef dikdörtgeniyle kesişmez.
  - Zemin rengi rgb(11,11,16), yazı rgb(255,197,77).
  - Kedinin dikdörtgeni karartılmamıştır (`elementFromPoint` kedinin merkezinde kediyi ya da odak katmanının deliğini verir).

---

## 6. Büyük final (v82e)

Genel ilke:
- Mama artık evlerin **içini doldurmaz**. Mama **hayvanları besler**.
- Yere dökülen mama yığın olarak evlerin, sokakların, şehrin **üstünü örter**.
- Hayvanlar her zaman mamanın **üstünde** çizilir ve görünür.
- Aşamalar arası geçiş, haritada yakınlaştırma düğmesini geri çeker gibi pürüzsüz bir **harita uzaklaşmasıdır**; fotoğraf küçülmesi değildir.

### 6.1 Sokak (aşama 1): yalnız bizim ev taşar, daha çok hayvan, daha çok atış
- **Taşan ev:**
  - Yalnız bizim ev (`S1.home`) mama ile dolar ve taşar.
  - Diğer evlerin pencereleri hiçbir zaman dolmaz; evlere hayvan koşup "dolum" başlatmaz (`fillHouse` yalnız `home`).
  - Bizim evin dolumu beslenen hayvan sayısına göre artar: pencereler alttan dolar.
  - Dolum %100'e varınca kapıdan ve pencerelerden sokağa mama dereleri akar; sokakta yığınlar oluşur.
- **Hayvanlar:**
  - Aynı anda en çok 36 hayvan (eskiden 20).
  - Kenarlardan daha sık gelirler (0,25–0,6 sn).
  - Karışım: kedi %60, köpek %40.
  - Doyan hayvan kalp çıkarır, 1–2 sn oturur, sonra yürüyerek ekrandan çıkar; yerine yenisi gelir.
- **Atış:**
  - Dokunma tek avuçta 60 tane atar (eskiden 34).
  - İmleç gezdirilince 0,15 sn'de 8 tane atılır (eskiden 0,22 sn'de 5).
  - Dokunma aralığı 140 → 90 ms.
- Aşama sonu: 40 hayvan beslenince (ya da 35 sn sonraki yardımla) aşama 2'ye geçilir.
- Yardım evleri doldurmaz; aç hayvanların önüne mama atar.

### 6.2 Mahalle (aşama 2): haritanın kesiti, minik hayvanlar, mama evlerin üstünde
- **Harita kesiti:**
  - Mahalle sahnesi artık Boğaz haritasının **büyütülmüş bir kesitidir**: aynı izdüşüm (`S3.V`), Cihangir–Galata merkezli, Boğaz ölçeğinin ×4'ü.
  - Kıyı çizgisi gerçek vektörden (GEO81 'a') çizilir: Haliç ve Boğaz suyu, Galata Kulesi gerçek konumunda.
  - Evler, yokuşlar ve merdivenler yalnız karada, karma (hash) üretimle yerleşir.
- **Hayvanlar ve mama:**
  - Evler **dolmaz**.
  - Minik hayvanlar (7×5 çizim, kedi/köpek renkleri) çok sayıda dolaşır: aynı anda en çok 160.
  - Dokunma büyük mama patlaması yapar: 46 px yarıçapta yağan taneler yere iner. Kalıcı **mama örtüsü** katmanı (altın piksel yığınları) evlerin ve yolların üstünü kaplar.
  - İmleç gezdirilince oraya mama akar.
  - Minik hayvanlar en yakın mamaya koşar, yer, kalp çıkarır.
  - Hayvanlar örtünün **üstünde** çizilir.
- Aşama sonu: 150 hayvan beslenir ya da örtü karanın %55'ini kaplar (ya da 35 sn yardım). Ardından §6.4 geçişi olur.

### 6.3 Boğaz (aşama 3) ve dünya (aşama 5)
- **Boğaz:**
  - Mevcut altın örtü (`g3`) mamadır, şehrin üstünü kaplar.
  - Şehirde 420 minik hayvan dolaşır: 3×2 px kedi/köpek, renkli.
  - Bir hayvanın altındaki hücrede mama ≥ 0,6 olunca hayvan "beslenir": 1 sn küçük kalp, sayaç artar, hayvan mamanın üstünde dolaşmaya devam eder.
  - Hayvanlar örtünün üstünde çizilir.
  - Meydan fıskiyeleri, vapurlar ve mama yağmuru aynen kalır.
- **Dünya:**
  - Mevcut altın yayılma (`g5`) karadaki mamadır.
  - Kürenin karasında 360 minik hayvan noktası durur: 2×1 px, ön yarıküredeyse çizilir, dönmeyle birlikte döner.
  - Mama altına gelince beslenir: altın üstünde parlak açık nokta + 1 sn kalp pikseli.
  - Hayvanlar mamanın üstünde çizilir.
- "Beslenen" sayacı tanımlı kalır, sonda dünya nüfusuna (`FINAL`) varır.

### 6.4 Harita uzaklaşması (aşama 1 → 2 → 3, 3 → 4 aynen)
- **Tek kamera:**
  - Final tek bir "harita kamerası" ile çizilir: merkez C (Cihangir–Galata, Boğaz haritasında), büyütme z.
  - Seviyeler:
    - sokak z=16;
    - mahalle z=4;
    - Boğaz z=1;
    - z<1 bulutlu uzaklaşma (mevcut aşama 4).
- **Katmanlar:**
  - Her seviyenin kanvası kendi doğal büyütmesinde (zn) çizilir.
  - Kamera z'deyken her katman `z/zn` ölçeğiyle, C noktası ekranın ortasına gelecek biçimde basılır.
  - Kaba katman (daha uzak seviye) her zaman altta, ayrıntılı katman üstte durur.
  - Ayrıntılı katman, z kendi zn'sinin 0,85'inden 0,45'ine inerken kenarlardan içe doğru (radyal maske) ve saydamlıkla yavaşça kaybolur.
  - Böylece ekranda hiçbir an boş kenar, siyah çerçeve ya da küçülen dikdörtgen görünmez.
- **Geçiş:**
  - Süre 2,4 sn. Hız logaritmik: `z = zA·(zB/zA)^ease(k)`, ease = yumuşak başla / yumuşak bitir.
  - Geçiş sırasında hayvanlar, yığınlar ve mama örtüsü de aynı dönüşümle küçülür; yerlerinde kalır.
  - Geçiş bitince eski aşamanın hayvanları yeni aşamanın koordinatına taşınır ve minik çizime geçer. Mama yığınları yeni aşamanın örtüsüne (`dep3` / mahalle örtüsü) aynı yerde yazılır.
  - Bizim ev mahallede ve Boğaz'da parlak küçük bir işaret olarak kalır.
  - Mahalle → Boğaz sonunda görünen harita, Boğaz aşamasının ilk karesiyle piksel piksel aynıdır (sıçrama yok).
- Sokak kesiti mahallenin ortasında, bizim evin bulunduğu bloktur. Sokak ölçeğinde bizim ev merkezdedir.
- RM: geçiş yerine 600 ms solma (mevcut).
- **Kabul:**
  - Geçişin her karesinde ekranın 4 köşe pikselinin hiçbiri boş/siyah değil.
  - Ardışık iki karede ortalama renk farkı < 18 (sıçrama yok).
  - `fn81.zoom` test arayüzü z değerini verir ve z tekdüze azalır.

### 6.5 Sayılar ve performans
- Parçacık havuzu 1600 (RM 400) aynen kalır, fps < 30 olursa küçülür.
- Hayvan güncellemesi mahallede 160, Boğaz'da 420, dünyada 360 öge için 2 ms'yi geçmez. Arama ızgarası kullanılır; her kare her yığına bakılmaz.
- Toplam final süresi:
  - dokunmadan ~4–4,5 dk (yardım 35 sn);
  - oynayınca ~3–4 dk.

### 6.6 Test arayüzü (`window.fn81`) eklemeleri
- `zoom`: geçerli z.
- `fedS`: aşama içi beslenen.
- `cover`: mahalle örtü oranı.
- `minis`: Boğaz/dünya hayvan sayısı.
- `homeFill`: bizim ev dolumu.
- `houseFills`: diğer evlerin dolumu, hep 0.

---

## 7. Test ve kabul (v82f)

- Smoke'a `3y` bölümü eklenir (v82). Kontroller:
  1. başarım ızgarası 4×4, gümüş, kare;
  2. klasör açılınca monitör içi katman var, `#stage` dışı karartma yok; katmana tıklayınca klasör kapanır;
  3. klasör çöpe → onay kutusu; Sil → klasör ve içindekiler yok, uygulamalar `D.del`'de; Vazgeç → her şey yerinde;
  4. sağ tık Sil → onay; galeri fotoğraf silme → yeni onay;
  5. kamera: çekim sonrası `.th82` var; tıklayınca Galeri; Sepya ve Siyah-Beyaz renk ölçüsü;
  6. `fc80` balonu kedinin sol üstünde, siyah/sarı, hedefle kesişmez, kedi açık;
  7. final sokak: 30 sn hızlı oynatmada diğer evlerin dolumu 0, bizim ev > 0, aynı anda hayvan sayısı ≤ 36 ve en az bir anda > 20;
  8. mahalle: evler dolmaz; örtü > 0; hayvan örtünün üstünde (çizim sırası testi: `fn81.order`);
  9. geçiş: z tekdüze, köşe pikselleri dolu;
  10. Boğaz/dünya: minik hayvan sayısı, beslenen artar;
  11. ikram ön animasyonu yok;
  12. altın paket dökmede görünür.
- Eski final testleri (v78/v80/v81) yeni sayaçlara uyarlanır.
- Ekranlar `docs/tasarim/v82-ekran/` (masa + telefon), belge `docs/tasarim/v82-tasarim.md`, CLAUDE.md v82 satırı, kod haritası.

---

## 8. Açık kalan / sonra bakılacak

- Final süresi kullanıcı gördükten sonra yeniden ayarlanabilir (35 sn yardım eşiği).
- Kamera filtrelerine yenileri sonra eklenebilir; şimdilik 8.
- Mahalle kesitindeki evler gerçek bina verisi değildir; yalnız kıyı çizgisi gerçektir.
