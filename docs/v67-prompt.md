# v67 şartnamesi: katalog/mağaza kartı, ahşabın kaldırılması, Prestij Merkezi

Tarih: 2026-12-04. Kaynak: kullanıcı isteği, Psikolog A/B incelemesi (p67 ekran seti) ve Testçi uçtan uca testi (masa/telefon × TR/EN, 100 kontrol/yapılandırma, 11 hata).
Kurallar `CLAUDE.md`'de: kayıt anahtarı/formatı bozulmaz, para BigInt, soluk renk/glow/neon/emoji yok, yeni CSS'te `!important` artmaz, yeni metin TR + `I18N.en`.

## 0. Bu turda doğrudan yapıldı (5cb80f5; tekrar yapılmaz, yalnız korunur)
- Ayarlarda **Geliştirici (hile)** başlığı altında test parası ve sınırsız para geri geldi (`.dev67`).
- Katalog kartına dokununca bilgisayar bozukken de sol katalog görünür (`body.cat66on`).
- Volatilite: her kataloğun 1. coini yeni 1. seviyeden başlar (2× dönüm). Pebble 32→16→8, Kat.2–4 1. coini 64→32→16→8. 1→2 yükseltmesi coin fiyatının 2/5'i ($4, $1M, $320B, $100Qa). Diğer seviyelerin fiyat ve etkisi aynı (`genK` Kat.2–4'te seviyeyi bir kaydırır). Eski kayıt göçü `vm67`.
- Volatilite eğitimi oyunun panel diliyle yeniden çizildi (lacivert panel, seviye düğmeleri, AL/SAT etiketleri, altın birincil düğme).
- Sim (8 deneme): ortalama koşu 1 49 dk (önce 45), koşu 2 54 dk.

## 1. Görsel dil kararı: ahşap ve kraft kalkar
Tek dil **oyunun lacivert paneli**:
- Panel ve kenar: panel `#141E5C` / `#1A2670`, kenar `#2C3D99`, köşe 14–18 px.
- Düğmeler:
  - Birincil: altın `#FFB627`, yazı `#1E1300`.
  - İkincil: `#1E2A6B` dolgu, `#3A4BA8` kenar, beyaz yazı.
  - Tehlike: lacivert dolgu, `#FF5A6A` kenar ve yazı.
- Metin `#FFFFFF` / `#C9D2F5`; kontrast en az 4,5:1.

Korunan nesneler (ahşap değil): fiş kâğıdı, Pati kavanozu, mama paketi, masanın kendisi (oda sahnesi). Masa düz `#2A2F6E` olur ve desenli tahta yerine tek çizgi kullanılır.

| # | Ekran | Ahşap/kraft öge (seçici) | Yerine |
|---|---|---|---|
| A1 | Ana menü | kraft mektup `#mwood` (`d1Style66`), ahşap Ayarlar `.mrow62 .mbtn` | lacivert başlık paneli; logo + "Kedin için al-sat" (`#FFB627`); birincil "Devam et/Oyna"; ikincil Ayarlar. `d1Style66` kaldırılır |
| A2 | Ayarlar | ahşap başlık `#modal.set66 .mh #mt` | düz başlık 24 px beyaz, bölümler Ses · Görünüm · Dil · Veri · **Geliştirici** |
| A3 | Bozuk ekran | "Tamir et" kahverengi düğme `#fix66 button` | birincil altın (yetince), yetmezken ikincil + "$X gerek" |
| A4 | Katalog kartı | kraft `#catcard66` | §2 |
| A5 | Prestij başlığı | ahşap tabela `.sign65` | Inter 28 px kalın beyaz + altta 14 px `#C9D2F5` alt satır |
| A6 | Pati Ağacı | tırmalama ağacı, merdiven, direk, raf, zemin kalası, ip (K1 çizimi) | §4.2 sütun kartları |
| A7 | Ağaç detay kartı | ten rengi kart + raptiye `.p2-det` | `#1B2668` panel, üstte 4 px dal rengi şerit |
| A8 | Alt şerit | kahverengi kenarlı kara tahta `.slate65` | `#121A50` bilgi çubuğu, kenar `#2A377F` |
| A9 | Kapat / Yeni koşu | kraft etiket `[data-tclose].pc-go`, ok biçimli | ikincil "Kapat", birincil "Yeni koşu · Katalog 1–N" (dikdörtgen, ok simgesi içeride) |
| A10 | Telefon dal sekmeleri | ahşap `.p2-bt button` | lacivert sekme, 4 px dal rengi sol şerit, seçili olan altın kenar |
| A11 | Dükkân | ahşap kategori listesi `.ps-cats button`, raf çizgileri, kraft "Kullan" `.ps-b.use`, kraft fiyat etiketi | lacivert liste (seçili altın); ürün kartı `--card-bg`; "Kullan" yeşil `#1FCB8F` düğme; fiyat altın hap |
| A12 | Koşu Özeti | masa, çekmece, zemin tahta deseni `.f-masa` | düz masa çizgisi (oda ile aynı) |
| A13 | Final | kraft mektup `#end #endt` | lacivert kart, başlık `#FFB627`; fiş korunur |

Kabul: `grep` ile `k1ahsap`, `#8E5A30`, `#D8B27A`, `#9A6236`, `#6E5536`, `#A8834F` yalnız korunan nesnelerde (paket, kavanoz) kalır.

## 2. Katalog kartı (yeniden tasarım)
Sorun: kraft not kâğıdı, monitörün ortasını kapatıyor, ne olduğu belirsiz. Ayrıca bozuk ekranda tıklanınca katalog görünmüyordu (düzeltildi).

Yeni kart **"Yeni: Coin kataloğu"**:
- Konum ve boyut: sol panelin yerinde (katalog nereye açılacaksa orada), 260×300 px lacivert panel, sol kenara yapışık. Monitörü kapatmaz.
- İçerik:
  - Üstte 13 px altın "Yeni" etiketi.
  - Başlık "Coin kataloğu" 22 px.
  - 5 coin ikonu: ilki renkli, diğerleri kilit silüeti.
  - Bir satır açıklama "Kedinin al-sat yapacağı coinler burada".
  - Birincil düğme "Kataloğu aç".
- Hareket ve tıklama: kart soldan kayarak girer (300 ms). Kartın her yerine dokunmak açar. Açılınca kart yerinde katalog listesine dönüşür (aynı kutu; ikonlar listedeki yerlerine kayar).
- Odak katmanı: `#sil` açıkken kart gösterilmez. Kuyrukta bekler (`SIL.cur` boşalınca çıkar).
- Telefon: kart sol panel boyutunda; yazılar en az 22 sahne px.

## 3. Mağaza kartı (aynı mantık)
- Bugün mağaza (`#right`) tamirle birlikte açılıyor (`openShopAnim`).
- Yeni akış: mağaza paneli ilk açılış koşulunda gizli kalır (`S.shop67=0`, `body.noshop67`). Aynı biçimde **"Yeni: Mağaza"** kartı sağ panelin yerinde çıkar.
- Kart içeriği:
  - "Volatilite" ve "Kaldıraç" kart küçük resimleri.
  - Açıklama "Coin grafiğini sakinleştir, kârı katla".
  - Düğme "Mağazayı aç".
- Dokununca mağaza açılır. Volatilite eğitimi (`vtShow`) bundan sonra başlar, önce değil.
- Kayıt ve göç: `S.shop67` alanı eklenir. Eski kayıtta `shopOn` varsa 1 kabul edilir (`loadSave` göçü). `newRun`/`resetAll` sarmalayıcıları korunur.
- Aynı kart dili gelecekteki açılışlar için ortak bileşen olur: `revealCard67({side:'left'|'right', etiket, başlık, ikonlar, açıklama, düğme, aç()})`.

## 4. Prestij Merkezi (ayrıntılı)
### 4.1 Yerleşim (masaüstü 1600×900)
- **Üst şerit (72 px):**
  - Solda başlık "Prestij Merkezi" ve alt satır "Koşu 1 bitti · sırada Koşu 2".
  - Ortada sekmeler "Pati Ağacı | Pati Dükkânı": 44 px yüksek; seçili altın, öteki ikincil.
  - Sağda kavanoz ve "112 Pati". Altında "bu koşu +100", aynı sayının kaynağı fiş olmalı (§4.5).
- **Gövde:**
  - Sol %70 ağaç ya da dükkân ızgarası.
  - Sağ %30 detay paneli (ağaçta düğüm, dükkânda Ayna).
- **Alt çubuk (64 px):**
  - Solda koşu bilgisi.
  - Sağda "Sıfırla" (yalnız prestijde, tehlike düğmesi) ve birincil "Yeni koşu · Katalog 1–2".
  - Koşu içinde "Sıfırla" yok, yalnız ikincil "Kapat".

### 4.2 Pati Ağacı
- Sahne çizimi kalkar. **Üç sütun kartı** (Tüccar / Otomasyon / Kasa) ve dördüncü dar sütun **Tecrübe**:
  - Her sütunun üstünde dal adı (16 px) ve "3/10 açık" ilerleme çubuğu (dal rengi).
  - Düğümler 56 px kare, 16 px aralık, kökten yukarı değil **yukarıdan aşağı** dizilir.
  - Bağlantılar 2 px dal renginde, alınmamışsa `#3A4BA8`.
- Düğüm durumları; hepsi soluk değil, en az 3:1:

| Durum | Görünüm |
|---|---|
| Alındı | dal renginde dolgu + seviye pipleri (10 px; dolu `#FFB627`, boş `#3A4BA8`) |
| Alınabilir | lacivert + 2 px altın halka + küçük "Al" rozeti; ilk prestijde bu düğümlere 1 kez nabız |
| Pati yetmiyor | lacivert + ikon beyaz + "N Pati eksik" ipucu |
| Kilitli | ikon `#6F7FD6` kontur. "?" kalkar; ikon her zaman görünür, adı detayda "Önce: X" ile |

- **Detay paneli:**
  - Dal etiketi, ad 26 px, "Sv 2/4".
  - Açıklama 16 px. "Şimdi → Sonra" satırı (sonra yeşil).
  - Altın birincil "Al · 5 Pati". Kırmızı kalkar; kırmızı yalnız tehlike için.
  - Durum metni:
    - Tamamlanınca `#1FCB8F` zeminli "Tamamlandı" rozeti (bugün soluk, kontrast ~1,3:1).
    - Pati yetmiyorsa düğme pasif ve altında "3 Pati eksik".
  - Kural notu ("Pati yalnız prestijde kazanılır…") tek yerde, 13 px, panelin altında. Alt şeritteki tekrarı kalkar.
- **Tecrübe dili:**
  - Başlık altına 13 px açıklama: "Çöküş ya da likidasyon anında pozisyonun açıksa kazanılır (koşu başı en fazla 2)".
  - Kilitli öğe yazısı "Sarsıntıyla açılır" yerine "Sarsıntı 1/6 → açılır".
- **Telefon:**
  - Dal sekmesi seçili dalı tam genişlikte gösterir; komşu dal kırpık görünmez (bugün Otomasyon sütunu yarım kesik, ekranın %40'ı boş).
  - Detay paneli altta açılır.
  - Dal etiketi ve "Bu koşu" en az 22 sahne px (bugün ~6 px).
- **Sıfırla:**
  - Yalnız prestijde. Tehlike düğmesi; onay penceresinde "N Pati iade edilir".
  - Bugün yarı kırmızı/yarı gri, belirsiz.
  - "Sıfırlandı" bildirimi sekmelerin üstüne binmez (Testçi #10; bildirim alt çubuğa).

### 4.3 Pati Dükkânı
- **Sol kategori listesi:** lacivert (seçili altın), sayaç "1/6".
- **Ürün ızgarası:** kart `--card-bg`, ürün resmi ortada, ad 16 px. Altta tek eylem:

| Durum | Eylem |
|---|---|
| Alınmamış | altın hap "12 Pati" |
| Pati yetmiyor | pasif hap + "6 Pati eksik" `#FF5A6A` (bugün soluk pembe "12/18") |
| Sahip | yeşil "Kullan" |
| Kullanılıyor | yeşil kenar + "Kullanılıyor" rozeti (düğme yok) |

- "Yok" (kıyafetsiz) kartı listenin sonuna gider.
- **Ayna** sağ detay panelinde: denenen ürün, "Bırak" düğmesi en az 44 px (telefonda 23×11 px idi, Testçi #9).
- **Telefon:** Ayna 64 px'lik şerit olarak ızgaranın sağında; ikinci sıra yarım görünmez, kaydırma ipucu (alt gölge).
- **Sticker alınca:** Prestij Merkezi geçici kapanır, monitör görünür. Sticker düzenleme çubuğu alttadır; "Bitti" ile Merkez'e geri dönülür (Testçi #5, `placeStk`).

### 4.4 Koşu Özeti (fiş)
- **Sayaç:**
  - Sayaç bitmeden "Ağaca geç" pasif.
  - Fişe dokunmak sayacı atlatır; satırlar ve TOPLAM anında son değerine gelir.
  - Ekran görüntüsünde TOPLAM "+0" iken satırlar +55 görünüyordu; oyuncu üç farklı sayı görmemeli.
- **Sağ not:**
  - Kraft değil, lacivert panel.
  - "Önceki 12 + bu koşu 100 = 112 Pati" biçiminde.
  - Masanın altında kalmaz; 360 px, tam görünür (Testçi #7).
- **Masa:** ahşap desen ve çekmeceler kalkar (A12).

### 4.5 Sayı tutarlılığı (Testçi #4, yüksek öncelik)
- Alt çubuktaki "Bu koşu" satırları fişle **aynı kaynaktan** üretilir: `pz` satırları ikram, katalog bitirme `pz.cb`, sarı, mavi, başarım.
  - Bugün şerit katalog bitirmeyi göstermiyor (103 ≠ 113; koşu 2'de 238 ≠ 263).
- `sumChips` ve 6460'taki `replace` yeniden yazılır. `replace` sınıf adını bozuyor (`p2-sum"=""`); HTML string replace yerine DOM ile değiştirilir.
- Kabul: şerit toplamı = fiş TOPLAM = eklenen Pati (para-prestij.js'e kontrol eklenir).

### 4.6 Final (4. koşu)
- **Telefonda "Yeniden oyna" ekran dışında, oyun yeniden başlatılamıyor (Testçi #1, YÜKSEK):**
  - Kart en fazla 360 sahne px yüksekliğe sığmalı: mektup 3 satır, fiş 4 satır, düğme altta sabit.
  - Gerekirse fiş içinde kaydırma olur; düğme her zaman görünür.
- **EN'de final mesajı Türkçe (Testçi #2):**
  - `FINALMSG` ve `finalText` `L()` kullanır.
  - Fişteki "dk/sa" çevrilir.
- **Yeniden yükleyince final kartı bozuk (Testçi #3):** `playFinal(true)` sarmalayıcılar tanımlandıktan sonra çağrılır (ya da final metni çizimi tek fonksiyonda toplanır).
- **Final fişinde 4. koşu yok (Testçi #11):** `endGame`, `S.runs`'a 4. koşu kaydını ekler; "Toplam süre 0 dk" görünmez, gerçek süre yazılır.

### 4.7 Diğer Testçi bulguları
- Kat. başlığındaki "Tamamlandı · Koşu 1", yıldızlar ve Hatıra rozeti 32 px kutuda gizli (Testçi #6). Başlık iki satıra çıkar ya da bilgi ikon + sayı olarak tek satıra sığar.
- Kesik metinler (Testçi #8):
  - 4. koşu ikram satırı "Kediyi doyur, oyunu b…": kısalt → "Final ikramı".
  - Telefonda nakit kutusunda "Sonraki hedef · $2.5Sp" taşıyor: sayı alt satıra.
- Telefon dokunma hedefleri en az 44 px (88 sahne px): merkez sekmeleri, dişli, Bırak.
- "Kedinin kabına sürükle" üç yerde tekrar ediyor. Yalnız masadaki ipucunda kalır; tost "İkram hazır" der.
- İkram düşme animasyonundan sonra grafikte ikon kalmaz.

## 5. Geliştirici araçları (Ayarlar → Geliştirici)
Kullanıcı geliştirici; hızlı test için hile düğmeleri kalıcıdır ve şunlar eklenir:
- **Para:** "+ Para (×10)" ve "Sınırsız para" (mevcut).
- **Akış:**
  - "Sonraki coini aç" (`openCoin(nextLocked())`).
  - "İkramı aç ve al" (`openFood` + `FOOD` kadar para).
  - "Koşuyu bitir" (ikram verilmiş say → Koşu Özeti).
- **Pati:** "+100 Pati". Kayda yazılır; normal oyunda görünmez etkisi yok.
- **Koşu:** "Koşu 1/2/3/4'e git" (`S.pr` ayarla + `newRun` benzeri temiz başlangıç).
- **Hız:** "Oyun hızı ×1/×4/×16" (yalnız görsel zaman çarpanı; kayda yazılmaz).
- **Sıfırla:** "Eğitimleri sıfırla" (`vt66`, `cat66`, `shop67`).
- Bu düğmeler `.dev67` başlığı altında ve kırmızı başlıklı. Ayrıca `?dev` ile Merkez'de küçük bir geliştirici şeridi açılır.

## 6. Sıra
1. §4.5 sayı tutarlılığı ve §4.6 final (yüksek). Smoke ve para-prestij kontrolleri eklenir.
2. §5 geliştirici araçları (sonraki testleri hızlandırır).
3. §2 ve §3 kart bileşeni (`revealCard67`) ile katalog ve mağaza kartı, `S.shop67` göçü.
4. §1 ahşap envanteri: menü, ayarlar, tamir, final.
5. §4.1–4.4 Prestij Merkezi yeniden yerleşim (ağaç sütunları, detay paneli, dükkân, fiş), telefon.
6. §4.7 kalan bulgular.
7. Ekran seti "sonra" (`araclar/qa/v62-ekran.js`), Psikolog A/B ikinci bakış, Testçi uçtan uca tekrar, belge `docs/tasarim/v67-tasarim.md`, `CLAUDE.md`.

## 7. Kabul
| Ölçüt | Hedef |
|---|---|
| Testçi hataları | 11/11 kapalı (1 yüksek dahil) |
| Sayı | şerit = fiş = eklenen Pati; final Pati çift sayılmaz |
| Telefon final | "Yeniden oyna" görünür ve dokunulur |
| Ahşap | §1 tablo; grep kabulü |
| Kontrast | metin en az 4,5:1, ikon/kontur en az 3:1; "Tamamlandı" düzeldi |
| Yazı boyutu | masaüstü en az 13 px, telefon en az 22 sahne px |
| Kartlar | katalog ve mağaza kartı monitörü kapatmaz, odak katmanıyla çakışmaz, bozuk ekranda çalışır |
| Testler | smoke + para-prestij + konsol testleri geçer, konsol temiz, eski kayıt açılır, TR/EN taşma yok |
