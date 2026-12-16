# v79 şartnamesi — Masaüstü, Wi-Fi, 16 başarım, ikram açma, büyük final

Tarih: 2026-12-16. Kaynak: kullanıcının 12-15 ve 12-16 mesajları + e/h seçimleri. Bu belge tek parça uygulama emridir.
Uygulayan oturum önce `CLAUDE.md`, `docs/kod-haritasi.md`, `docs/tasarim/v78-tasarim.md` ve `ofis/` dosyalarını okur.

**Genel kurallar (değişmez):**
- Kayıt anahtarı `trading-idle-save` ve sürüm 53 bozulmaz; her yeni alanın varsayılanı olur (`loadSave` göç bloğu).
- Para BigInt.
- Tek işlem formülü `calculateTradeResult`.
- Monitör 1048×778 küçülmez, masa büyümez.
- Yeni CSS'te `!important` artırılmaz (gerekirse JS `imp68`).
- Yeni metin önce Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir.
- Emoji, neon ve soluk renk yok. Tek istisna: bölüm 10'daki katalog kapağının arka ışığı (kullanıcı izin verdi).

**Kod düzeni:** "v79 BAŞLA … v79 SON" JS bloğu + `<style id="v79">`. Belge `docs/tasarim/v79-tasarim.md`, ekranlar `docs/tasarim/v79-ekran/`.

**Uygulama sırası:** Her aşama ayrı kayıt; her kayıttan önce smoke testi.

| Aşama | Konu | Bölümler |
|---|---|---|
| v79a | Ekonomi | 1, 2, 3 |
| v79b | Para kutusu ve cüzdanlar | 4 |
| v79c | Monitör kontrolleri ve masaüstü | 5, 6 |
| v79d | Başarımlar | 7 |
| v79e | Kedi eğitimi, katalog kâğıdı, ikram açma | 8, 9, 10 |
| v79f | Büyük final | 11 |

---

## 1. Coin açılışı: eski eşik sistemi ×1,5
- v78'in "önceki coinin tüm V+A seviyeleri" kuralı (`maxed78`, `checkOpen` yeniden tanımı, `stageNeed` 1n, `.nx` "Önce X · d/n" yazısı, `nob78`) tamamen kalkar.
- Yerine v77'deki eşik sistemi döner (`needU`/`UTH`, `S.stp`), ancak bütün coin eşikleri **1,5 katı** olur.
  - Örnek: $100'lık coini açmak için önce X kâr gerekiyorsa artık 1,5X gerekir.
  - İkram eşiği (`needF`/`ITEMP`) değişmez.
- Bu bir deneme. Simülasyon (bölüm 12) toplam süreyi ölçer, eşikler hedefe göre yeniden kalibre edilmez. Sonuç kullanıcıya rapor edilir.
- Sim'de `ESKI78` yolu varsayılan olur. Eşik çarpanı `UTHK79=1.5` saf bölümde tutulur.
- **Volatilite ↔ Wi-Fi sırası (v78'deki V↔A sırası) korunur:**
  - Volatilite Sv 1 serbesttir.
  - Wi-Fi Sv n, Volatilite Sv n'yi ister.
  - Volatilite Sv n+1, Wi-Fi Sv n'yi ister.

## 2. Grafik genliği −%25
- Tüm grafikler bu kurala uyar: trading, otomasyon ekranı, Bobby ve robot işlemleri. Hepsi aynı fiyat fonksiyonunu kullandığı için değişiklik tek yerde yapılır.
- Kural, başlangıca göre doğrusal:
  ```
  r' = 1 + 0,75 · (r − 1)
  ```
  - Eskiden %100 kâr gösteren tepe artık %75 gösterir.
  - Çöküşte −%90 olan dip −%67,5 olur.
- Saf bölümde `AMP79=0.75`, `ratioAt` sarmalayıcısında uygulanır.
- Tasfiye, yıldız eşikleri (`JPT/JPV`) ve sim aynı fonksiyonu görmelidir.
- Yıldız eşikleri aynı oranla ölçeklenir (`1 + 0,75 · (eşik − 1)`), böylece yıldız zorluğu değişmez. Bunu doğrulayan bir test eklenir.

## 3. Wi-Fi (Analiz'in yerine)

### 3.1 Ne kalkar
- Analiz yükseltmesi ve "kötü haber" sistemi (`NWS/newsGen`, haberin fiyata etkisi) tamamen kalkar.
- `S.an` alanı korunur; anlamı artık "o coine bağlı Wi-Fi seviyesi" (0..3). Kayıt göçü gerekmez.

### 3.2 Seviye mantığı
- Her coinin kartında 3 Wi-Fi yükseltmesi vardır, ama numaraları ortaktır:
  - Coin i (0'dan sayılır) için gösterilen seviyeler `3i+1`, `3i+2`, `3i+3`'tür.
  - Örnek: 2. coinin 1. Wi-Fi'si "Sv 4", 4. coinin 2. Wi-Fi'si "Sv 11".
  - Toplam en çok 60 seviye.
- Oyuncunun Wi-Fi gücü `W = Σ S.an[j]`, yani bütün coinlerde alınan Wi-Fi sayısı.
- Coin i'yi sorunsuz çalıştırmak için gereken seviye `R_i = 3(i+1)`. Açık `d = max(0, R_i − W)`.
- **Ping kademesi** `t = min(8, 1 + d)`:
  - Önceki coinlerin Wi-Fi'si tamken yeni açılan coinde `d = 3`, yani kademe 4 (hafif gecikme). Oyuncu o coinin 3 Wi-Fi'sini alınca kademe 1'e iner.
  - Wi-Fi ihmal edilirse açık büyür ve kademe 8'de bağlantı kopar.
- Fiyat: eski Analiz oranları (coin fiyatı × 0,8 / 3 / 5; Katalog 2–4 ×1,2; Hatıra ×0,5).
- Kestirme ile Katalog 1 bitmiş başlarsa ilk 5 coinin Wi-Fi'si dolu olur (`W = 15`).
- Yeni koşuda Wi-Fi sıfırlanır (eskiden Analiz'in sıfırlandığı gibi).
- Kart adı "Wi-Fi"; alt yazı "Sv 4" ve 3 nokta. Kilitliyken "Önce Volatilite Sv n".

### 3.3 Sekiz kademe (oyuncu kademe adını hiç görmez)

| Kademe | Ping (ms, ortalama) | Etki (yalnız oyuncunun elle yaptığı al/sat) |
|---|---|---|
| 1 | 4 | yok |
| 2 | 10 | yok |
| 3 | 29 | yok (yalnız sayı) |
| 4 | 44 | emir 0,15 sn geç işlenir |
| 5 | 83 | emir 0,35 sn geç işlenir |
| 6 | 125 | 0,6 sn gecikme; her işlemde %10 ihtimalle 0,5 sn ekran donması |
| 7 | 236 | 1,0 sn gecikme; her 4–6 sn'de 1 sn donma |
| 8 | 452 | bağlantı yok: coin seçilemez, işlem yapılamaz |

- **Gecikme:** Al ya da sat tıklaması anında işlenmez. Emir "tıklama zamanı + gecikme" anındaki fiyattan dolar (oyun zamanı). Tur sonundaki otomatik kapanış gecikmez.
- **Donma:** Grafik çizimi ve girdi durur, zaman akmaya devam eder. Donma bitince grafik bir anda yetişir. Donma sırasındaki tıklamalar yok sayılır, yalnız ping göstergesinde dönen küçük bir simge çıkar.
- **Kademe 8:**
  - Coine tıklayınca monitörde piksel bir "Bağlantı hatası" penceresi açılır.
  - İlk seferde kedi konuşur ve Wi-Fi'yi öğretir: "İnternet bu coine yetmiyor. Önce modemi güçlendir: Wi-Fi yükselt."
  - Kademe 8 olan coin hiç açılamaz; hata verir.
- Bobby ve robotlar etkilenmez (kendi bağlantıları var, sim'i sade tutar).
- Ping ilk kez kademe 4 ve üstüne çıktığında kedi bir kez kısa bir cümle söyler.

### 3.4 Ping göstergesi
- Monitörün sağ üstünde, küçülmüş Ayarlar düğmesinin hemen solunda durur: 4 çubuklu sinyal simgesi + küçük yazı (ör. "44 ms").
- Değer sabit durmaz. 0,6–1,0 sn'de bir, ortalamanın ±%8'i içinde rastgele yürür. Kademe 5 ve üstünde ara sıra 1 sn'lik +%30 sıçrama olur.
- Çubuk sayısı ve renk:
  - Kademe 1–2: 4 çubuk, yeşil #1FCB8F
  - Kademe 3–4: 3 çubuk
  - Kademe 5–6: 2 çubuk, altın #FFB627
  - Kademe 7: 1 çubuk, kırmızı #FF5A6A
  - Kademe 8: 0 çubuk + küçük kırmızı çarpı
- Seçili coinin pingi gösterilir. Masaüstündeyken en yüksek açık coinin pingi gösterilir.

### 3.5 Modem (masada, monitörün sağ altında)
- v76'daki masa üstü mini dükkân ve katlı başarım kâğıdı (`desk76`) kalkar. Yerine piksel bir Wi-Fi modemi gelir.
- **Görünüm her 4 Wi-Fi seviyesinde değişir:**
  - 60 seviye → 16 görünüm (0–3, 4–7, …, 56–60).
  - Gövde biçimi katalogla değişir:
    - Katalog 1 (Sv 0–15): eski bej plastik kutu
    - Katalog 2 (16–30): tek antenli koyu router
    - Katalog 3 (31–45): çift antenli beyaz mesh
    - Katalog 4 (46–60): üç antenli fiber kule
  - Her gövdede 4 ara görünüm, renk ve ayrıntıyla ayrılır: kasa rengi (A/B/C/D paleti), anten sayısı veya boyu, ön ışık şeridi, etiket.
  - Görünüm değişince modem 0,4 sn hafifçe zıplar; kısa bir "kurulum" ışık dizisi yanar.
- Ön LED'ler ping kademesinin rengiyle yanar. Kademe 7–8'de kırmızı yanıp söner (yazı yok, yalnız görsel ipucu).
- Modeme tıklamak bir şey satın almaz; kedi seviyeye göre kısa bir yorum yapar.

## 4. Para kutusu ve ayrı cüzdanlar (Bobby, Otomasyon)
- Üç kasa olur:
  - **Ana kasa:** `S.cash`
  - **Bobby kasası:** yeni alan `S.bw`, varsayılan 0
  - **Otomasyon kasası:** yeni alan `S.rw`, varsayılan 0
- Bobby yalnız kendi kasasıyla işlem yapar. Kârı ve zararı Bobby kasasına yazılır.
- Bobby kasası boşsa veya işlem payına yetmiyorsa Bobby durur ve konuşma balonuyla uyarır. Birkaç farklı cümle, sırayla:
  - "Hav! Kumbaram boş."
  - "Bana biraz harçlık?"
  - "Kemik parası bile kalmadı."
- Robotlar da aynı mantıkla yalnız Otomasyon kasasını kullanır.
- **Eski kayıt göçü:** Bobby veya robot sahibi olan eski kayıtta, ilk yüklemede ana kasanın %10'u (en az bir işlem payı kadar) ilgili kasaya bir kez aktarılır. Kedi bunu açıklar.
- **Para kutusu (sol üst, siyah gömme ekran):**
  - Bobby ve Otomasyon yokken bugünkü gibi tek büyük bakiye.
  - Bobby alınınca, ve sonra Otomasyon açılınca, kutuda alt alta 2 ya da 3 satır olur: Ana kasa (büyük), Bobby, Otomasyon. Satırlar dikeyde ortalanır.
  - Her satırda küçük etiket ve tutar bulunur.
- **İlerleme çubuğu:** Bir sonraki coine ya da ikrama ilerleme, siyah kutunun hemen altında ince bir "stamina" çubuğu olarak görünür. Yüzde yazısı ve sayı yok.

## 5. Monitör kontrolleri

### 5.1 Açma kapama düğmesi
- Monitör çerçevesinin sağ altında yuvarlak düğme: açıkken yeşil #1FCB8F, kapalıyken kırmızı #FF5A6A.
- **Kapalıyken:**
  - Ekran siyah, yansıma kalır.
  - Oyuncu işlem yapamaz; Bobby ve robotlar devam eder.
- **Açınca:** 1,2 sn açılış animasyonu, ardından masaüstü.
- Tur sırasında kapatılamaz; düğme kısa bir titreme yapar.
- Ayar alanı `S.set.pw` (tanımsız = açık).

### 5.2 Ayarlar düğmesi
- Oda sağ üstünden monitör ekranının sağ üst köşesine taşınır ve küçülür (yaklaşık 28 px).
- Ping göstergesi bu düğmenin solunda durur.

### 5.3 Oda sağ üstü: yalnız Prestij sıfırlama
- 1. katalog bitip ilk prestij yapılınca (`S.pr ≥ 1`) görünür. Başka düğme yoktur.
- **Basılı tutma:**
  - Yalnız basılı tutunca çalışır.
  - Düğmenin içi soldan sağa dolar (1,2 sn). v77'deki alttaki çizgi kalkar.
  - Bırakınca dolgu hızla geri boşalır.
- **Kısa tık:** Düğmenin altında kırmızı küçük "Basılı tut" yazısı 1,5 sn görünür. Hiçbir şey sıfırlanmaz.
- Düğmenin üzerinde kazanılacak Pati yazar (ör. "+12 Pati").
- **Dolunca onay penceresi:**
  > "Prestiji sıfırlayıp Pati Ağacı'na dönmek istediğine emin misin? Bu koşudan +X Pati kazanacaksın."
  - Seçenekler: Vazgeç / Evet, dön.
- **Pati miktarı:**
  - v77 `rp77` mantığı korunur (coin 2/10/50/250, jackpot 1/5/25/125, mavi 2×, aynı seviyede bir kez).
  - Ancak bu koşunun ikramının vereceği Pati'nin en çok yarısı olabilir. Böylece emek boşa gitmez, ama süt içirmek kadar da kazandırmaz.
- Prestij Merkezi'ne masaüstünden ulaşılamaz. Yalnız ikram veya bu düğme açar.

### 5.4 Final madalyası
- Final bittikten sonra monitörün sol üst köşesine piksel bir başarım madalyası asılır: kurdele + altın pati madalyon.
- Tıklayınca kedi kısa bir cümle söyler. Kalıcıdır: `S.med79`.

## 6. Bilgisayar masaüstü
- **Geri düğmesi:** Bilgisayar onarıldıktan sonra monitör ekranının sol üstündeki geri düğmesi masaüstüne döndürür.
  - Alınmamış başarım ödülü varsa geri düğmesinin üzerinde de küçük sarı nokta yanar.
- **Masaüstü:**
  - Ekranın içinde, tema renginde sade bir zemin üzerinde piksel simge ızgarası.
  - Simgeler 2 satır × 5–6 sütun, telefonda dokunma alanı en az 44 ekran px.
  - Uygulama açılınca ekranı kaplayan pencere olur: üstte başlık + geri.
- **İlk açılışlar:** Kedi masaüstünü ilk açılışta bir kez tanıtır, her uygulamayı da ilk açılışta bir cümleyle anlatır. Bayraklar `S.ds79` alanında tutulur.

### 6.1 Uygulamalar

1. **Trading:** Bugünkü al-sat ekranı. Sol panelde herhangi bir coine tıklamak da Trading'i o coinle açar.
2. **Bobby Bankası:**
   - Ana kasa ↔ Bobby kasası arasında para gönderir ve çeker. Hazır tutarlar %10 / %25 / %50 / Hepsi + elle tutar.
   - Bobby'nin kasası, son 10 işlemi ve kârı görünür.
3. **Otomasyon:** Aynı banka mantığı, Otomasyon kasası için. Robotların durumu (çalışıyor / bekliyor / kasa boş) burada görünür.
4. **Başarımlar:**
   - 16 başarım (bölüm 7).
   - Ödül otomatik verilmez; burada "Al" düğmesiyle alınır.
   - Alınmamış ödül varsa masaüstündeki simgenin sağ üstünde sarı yuvarlak yanar.
5. **Galeri:**
   - 8 hazır piksel görsel, kodla çizilir. Ton yumuşak (kullanıcı kararı):
     - **4 sokak hayvanı karesi:** yağmurda karton kutuda kedi yavrusu; boş mama kabının başında bekleyen köpek; kış gecesi araba kaputunda ısınan iki kedi; "Hayvan giremez" tabelası önünde oturan kedi.
     - **4 selfie:** kedi + Bobby selfie; monitör önünde uyuyan kedi; kemikli Bobby; pencerede ay ışığında ikisi.
   - Bunlara Kamera'yla çekilen fotoğraflar eklenir.
6. **Pati Dükkânı:** Kıyafet dükkânı; başarım puanıyla (`S.bp`) alınır. Prestij Merkezi'ndeki girişi de aynen kalır.
7. **Posta:**
   - Kedinin hikâye mektupları, Bobby'nin notları, coin ve katalog açılınca gelen kısa "haberler" (yalnız metin, fiyata etkisi yok).
   - Okunmamış posta varsa simgede sarı nokta. Okundu bayrakları `S.ml79` alanında tutulur.
8. **Hava Durumu:** Odadaki pencerenin hava durumunu (`wx73`) gösterir: durum, sıcaklık ve gün batımına kalan süre.
9. **Defter (İstatistik):**
   - Koşu süreleri, en iyi işlem, toplam kâr, tasfiye sayısı, toplam yıldız, Bobby ve robot kârı.
   - Yeni alan `S.st79`; istatistikler yalnız sayılır, oyun mantığını etkilemez.
10. **Kamera:**
    - Masayı canlı gösterir (kedi, Bobby, modem, lamba).
    - Kaydırıcı ya da iki parmakla yakınlaştırma (en çok 3×), sürükleyerek kedinin yüzüne kadar yaklaşma.
    - Deklanşörle fotoğraf çekilir ve galeriye eklenir.
    - Fotoğraflar ayrı localStorage anahtarında, küçük boyda tutulur: `trading-idle-foto`, en çok 12 fotoğraf, her biri en çok 320×180.
    - Ana kayıt bu fotoğraflarla şişmez.
11. **Çöp Kutusu:**
    - Her tıklamada farklı bir şaka; liste bitene kadar tekrar yok.
    - En az 20 şaka yazılır; gerçekten komik, Türkçesi doğal, İngilizcesi de ayrıca komik olmalı.
    - Örnek ton:
      - "Boş. Tıpkı Bobby'nin portföyü gibi."
      - "Silinenler: 1 adet 'bu sefer stop koyacağım' sözü."
      - "İçinde 16 kat kaldıraçlı bir pişmanlık var. Dokunma, hâlâ sıcak."
      - "Kedi buraya oturmak istiyor. Çünkü kutu."
      - "Çöpü boşalttım, içinden 'kesin uçar' diye aldığın Meteor çıktı."
      - "Kaybettiğin paralar geri dönüştürülemez. Denedik."

## 7. Başarımlar: 16 tane, zor, elle alınır
- Eski başarım listesi (`ACH68`, 30'dan fazla) kalkar, yerine `ACH79` gelir. Önceden kazanılmış puan (`S.bp`) korunur, kimse puan kaybetmez.
- Kayıt alanı `S.ac79 = {id: {t: ulaşılan kademe, c: alınan kademe}}`.
- **Kademeli yapı:** Bazı başarımların 4 kademesi, bazılarının 1 kademesi vardır.
  - İlk koşu bitince 3–5 başarımın 1. kademesi doğal olarak tamamlanmış olmalı.
  - Üst kademeler ve tek kademeli olanlar gerçekten zor olmalı.
- **Ödül:** Her kademe başarım puanı verir.
  - 4 kademeli olanlar: 15 / 40 / 100 / 250.
  - Tek kademeli zor olanlar: 200–300.
  - Bütün başarımların toplamı, Pati Dükkânı'ndaki tüm kıyafetlerin toplam fiyatının yaklaşık 1,2 katı olsun. Uygulayan kontrol eder ve rakamları buna göre ayarlar.
- **Tamamlanınca:** Kısa bir bildirim çıkar ("Başarım hazır: Başarımlar'dan al"). Puan kendiliğinden eklenmez.
  - Başarımlar uygulamasında "Al" düğmesine basınca puan sayacı yukarı sayar, madalyon parlar.

| # | Ad | Koşul | Kademe |
|---|---|---|---|
| 1 | Tüccar | kârlı işlem sayısı 25 / 150 / 600 / 2000 | 4 |
| 2 | Kusursuz Zamanlama | tek işlemde kâr %50 / %150 / %400 / %1000 | 4 |
| 3 | Yıldız Avcısı | toplam sarı yıldız 5 / 10 / 15 / 20 | 4 |
| 4 | Mavi Gökyüzü | bir kataloğun bütün mavi yıldızları: 1 / 2 / 3 / 4 katalog | 4 |
| 5 | Koleksiyoncu | açılan coin 5 / 10 / 15 / 20 | 4 |
| 6 | Yol Arkadaşı | prestij 1 / 2 / 3 / 4 (final) | 4 |
| 7 | Mutfak Şefi | ikramı kendi elinle aç: Su / Süt / Ton Balığı / Altın Mama | 4 |
| 8 | Bobby'nin Kumbarası | Bobby kasasına toplam gönderim $1K / $1B / $1T / $1Qi | 4 |
| 9 | Çöküşten Önce | boss çöküşünden en fazla 1 sn önce kârla sat: 1 / 5 / 20 kez | 3 |
| 10 | Robot Ordusu | 4 robot aynı anda kârda kapanır: 1 / 10 / 50 kez | 3 |
| 11 | Hızlı Koşu | koşu 2 < 60 dk · koşu 3 < 45 dk · final toplam < 4 sa | 3 |
| 12 | Fotoğrafçı | 8 fotoğraf çek + galerinin tamamını gör | 1 |
| 13 | Sıfır Tasfiye | bir koşuyu hiç tasfiye olmadan bitir | 1 |
| 14 | Kaldıraç Ustası | en yüksek kaldıraçla art arda 5 kârlı işlem | 1 |
| 15 | Kesintisiz | bir koşuyu hiç kademe 6+ pingde işlem yapmadan bitir | 1 |
| 16 | Dünyayı Doyur | finalde dünyayı tamamen altına boya | 1 |

Rakamlar, sim ve testçi ölçümüyle "ilk koşuda 3–5 tane 1. kademe" hedefine göre ince ayarlanabilir. Değişiklikler karar günlüğüne yazılır.

## 8. Mağaza açılışında kedinin Volatilite eğitimi
- Mağaza kâğıdı ilk kez açılınca, v66 Volatilite eğitiminden (`S.vt66`) önce şu akış çalışır:
  1. Kedi konuşur.
  2. Ekran kararır ve Volatilite kartına spot ışığı düşer.
  3. Kedi "Hadi ilk yükseltmeyi birlikte alalım" der; oyuncu karta tıklar ve Volatilite Sv 1 alınır.
- **Para yetmezse:** Oyuncunun parası fiyata yetmezse, kasadaki paranın tamamı çekilir ve yükseltme yine alınır.
  - Kartta görünen fiyat aynı kalır (ör. $6), oyuncuya "eksik" yazılmaz.
  - Kedi "Gerisi benden" der.
- Bayrak `S.cv79`. Ardından v66 eğitimi normal akar.

## 9. İkram açma (her ikram için ikonik kapak açma)
- İkram satın alınınca masaya düşer (bugünkü gibi).
- Oyuncu onu kaba doğru sürüklemeye başlayınca:
  1. Kamera o noktaya yaklaşır; ikram büyüyerek ekranın ortasına gelir (0,5 sn).
  2. Arka plan kararır ve hafif bulanıklaşır. Odak tamamen ikramdadır.
  3. Kapağı oyuncu açar. Her ikramın kendine özgü hareketi ve animasyonu vardır:
     - **Taze Su (plastik şişe):** Kapağı dairesel sürükleyerek çevir (yaklaşık 1,5 tur). Halka koparken "çıt" sesi, kapak yay çizerek fırlar, küçük bir su sıçraması olur.
     - **Süt (cam şişe, folyo kapak):** Başparmakla folyonun kenarını yukarı it (basılı tut + yukarı sürükle). Folyo kabarır ve "pop" diye açılır, bir damla süt şişenin ağzından süzülür.
     - **Ton Balığı (konserve):** Halkaya dokunup kaldır, sonra kapağı yay boyunca geriye çek. Sürükleme yolu kapağın kenarını izler; kapak kıvrılarak soyulur, buhar ve küçük bir yağ parıltısı çıkar.
     - **Altın Mama (torba):** Üst köşedeki çentikten yatay sürükleyerek yırt. Yırtık piksel piksel ilerler, içinden altın tanecikler ve sıcak bir ışık taşar.
  4. Kapak açılınca kamera geri çekilir. İkram artık serbestçe hareket ettirilir ve kaba dökülür (v69 fiziği).
- Telefonda hareketler dokunmatiğe uygun olmalı. Klavye için Enter ile adım adım açma yolu olur.
- Azaltılmış hareket (RM) ayarında yakınlaşma yerine kısa bir solma, ve tek dokunuşla açma.
- Başarım 7 (Mutfak Şefi) burada sayılır.

## 10. Katalog kâğıtları: minimal, katlı kitap, el yazısı
- Ekrana düşüp masaya inen katalog ve mağaza kâğıtları yeniden çizilir:
  - Kapalı, katlı bir broşür ya da küçük kitap görünümü: kalın kapak, sırt çizgisi, hafif kat izi.
  - Sade renk düzlükleri, katalog renginde ince bir şerit; süs yok.
- Kapakta el yazısıyla başlık: "Mağaza", "Katalog 1"… (EN: "Shop", "Catalog 1"…).
  - El yazısı için OFL lisanslı bir el yazısı fontunun yalnız gereken harfleri (TR + EN, rakamlar) base64 olarak gömülür. Ya da başlıklar SVG yolu olarak çizilir. Dışarıdan yükleme yok.
- **Arka ışık:** Kâğıdın arkasında sıcak, yumuşak bir ışık halesi.
  - Glow yasağına bilinçli bir istisna; kullanıcı onayladı.
  - Abartısız: tek renk, düşük opaklık, yavaş nefes alan bir animasyon (3 sn). RM'de sabit.
- Sürükleme (`grab69`), düşüş ve süzülme davranışı aynı kalır.

## 11. Büyük final: dünyayı doyur
- Altın mama dökme sahnesi aynen kalır. Ardından v78 sokağı gelir, ama bu kez zincirleme büyür.
- Akış (yaklaşık 2–3 dk, "Atla" her an var):
  1. **Sokak (oynanır):**
     - Tıklanan yere evden mama fırlar. Hayvanlar gelir, yer, kalp çıkarır.
     - **Zincir:** Her doyan hayvan kendi evine koşar ve o evin pencere ve bacasından da mama fışkırmaya başlar. Sokak evden eve altına boğulur.
  2. **Mahalle:**
     - Belli sayıda hayvan doyunca kamera yumuşakça geri çekilir.
     - Tıklamalar artık büyük mama patlamaları yapar; fışkıran evler komşu sokaklara yayılır.
  3. **Şehir:** Daha geri çekilir. Çatılar, parklar ve meydanlar altınla dolar; mama nehri yollardan akar.
  4. **Dünya:**
     - Piksel bir dünya küresi döner. Altın lekeler kıtalara yayılır; oyuncu tıkladıkça yeni noktalar parlar.
     - Küre %100 altın olunca "Dünyayı Doyur" başarımı hazır olur.
- **Sayaç:** Ekranın üstünde "Beslenen: 1.284.903" sayacı. Önce birer birer, sonra binler ve milyonlar hızla akar; en sonda milyarlarda durur.
- **İkonik kapanış:** Kamera dünyadan hızla bizim eve iner.
  - Ev altın bir dağın altında kalmıştır.
  - Gün batımında kedi dağın tepesine tırmanır, bir tur döner ve kıvrılıp uyur. Bobby yanına gelip uzanır, kuyruğunu bir kez sallar.
  - Ekranda tek satır: "Herkes doydu." (EN: "Everyone is fed.")
  - 3 sn sessizlik, sonra ekran yavaşça kararır.
  - Ardından bitiş kartı gelir; masaya dönülünce madalya monitörün sol üstüne asılır (5.4).
- Jenerik yok (kullanıcı istemedi).
- Performans: Parçacıklar bir havuzdan gelir, en çok 2.000 tane. Telefonda en az 30 fps. RM'de parçacıklar azaltılır, kamera geçişleri solma olur.

## 12. Denge ve simülasyon
- Bu sürümdeki denge değişiklikleri tek paket sayılır: eşik ×1,5, genlik −%25, Wi-Fi gecikmesi, ayrı cüzdanlar.
- **Sim güncellemesi (`araclar/denge/sim.js`):**
  - Eşik ×1,5 ve genlik −%25 eklenir.
  - Haber etkisi kaldırılır.
  - Wi-Fi seviye mantığı ve ping gecikmesi eklenir: ortalama oyuncu emirleri gecikmeyle doldurur; Wi-Fi'yi açık ≥ 3 olunca alır.
  - Bobby ve robot cüzdanları eklenir: ortalama oyuncu, Bobby'ye bir işlem payının 5 katını tutar.
- **Çalıştırma:** Önce yedek alınır, sonra `node araclar/denge/sim.js index.html 8 v79`. Kalibrasyon yok (kullanıcı "1,5 kat deneyelim" dedi).
- Sonuç (koşu başına dakika ve toplam) kullanıcıya rapor edilir. Toplam 8 saati geçerse uyarılır, ama sayılar değiştirilmez.

## 13. Kalkanlar
- Analiz ve kötü haber sistemi (yerine Wi-Fi).
- v78 "önceki coinin tüm seviyeleri" kuralı ve onun yazıları.
- Masadaki mini dükkân ve katlı başarım kâğıdı (`desk76`); yerine modem.
- Oda sağ üstündeki Ayarlar düğmesi (monitöre taşınır).
- Prestij düğmesinin altındaki ilerleme çizgisi (yerine içten dolan düğme).
- 30'dan fazla eski başarım (16 yeni; puan korunur).

## 14. Test ve teslim
- **Smoke'a eklenecek kontroller:**
  - Eşik ×1,5; v78 kuralının yokluğu.
  - Genlik formülü ve yıldız eşiği ölçeği.
  - Wi-Fi seviye numaraları (2. coin Sv 4, 4. coin Sv 11).
  - Ping kademeleri:
    - kademe 4 → 0,15 sn geç dolum
    - kademe 8 → coin açılmaz, hata penceresi
    - ping yazısı oynar ama ortalamada kalır
    - Bobby ve robot etkilenmez
  - Modem görünümü 4 seviyede bir değişir (16 görünüm).
  - Cüzdanlar:
    - Bobby boş kasada durur ve uyarır
    - transfer BigInt doğru
    - eski kayıt göçü bir kez
    - para kutusu 1 / 2 / 3 satır ortalı
    - ince çubukta yüzde yazısı yok
  - Monitör:
    - açma kapama renkleri, kapalıyken işlem yok
    - Ayarlar monitörde
    - prestij: kısa tık → kırmızı "Basılı tut", dolunca onay + Pati, Pati ≤ ikram Pati'sinin yarısı
    - masaüstünden prestij yolu yok
  - Masaüstü ve uygulamalar:
    - hepsi açılır, geri düğmesi döner
    - coine tıklayınca Trading açılır
    - sarı noktalar (başarım simgesi + geri düğmesi + posta)
    - çöp kutusunda 20 şaka, tekrar yok
    - kamera fotoğrafı ayrı anahtarda, en çok 12
  - Başarımlar:
    - 16 adet
    - ödül elle alınır
    - eski puan korunur
    - ilk koşu sim'inde 3–5 tanesinin 1. kademesi
  - İkram açma: dört farklı hareket, RM ve klavye yolu.
  - Katalog kâğıdı: el yazısı başlık gömülü (ağ isteği yok), hale RM'de sabit.
  - Final:
    - zincir yayılması (doyan hayvan evi fışkırtır)
    - 4 aşama
    - sayaç
    - kapanış sahnesi
    - madalya
    - "Atla" ile bitiş kartı
    - telefonda 30 fps
  - Kayıt: v53 kayıt açılır; yeni alanlar `bw, rw, ac79, ds79, ml79, st79, cv79, med79, set.pw` varsayılanla yüklenir.
- TR/EN ve telefon yatayında taşma olmaz, konsol temiz.
- `BUILD` = v79. `CLAUDE.md`'ye v79 satırı yazılır; kod haritası, karar günlüğü, tasarım belgesi ve ekranlar (masa, telefon, masaüstü, her uygulama, modem görünümleri, dört ikram açma, final aşamaları) eklenir.
- Kayıt `araclar/surum.sh` ile yapılır.
