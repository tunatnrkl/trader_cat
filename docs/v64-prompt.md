# v64 PROMPT — Prestij sistemi, ikramlar, bütün fiyatlandırma ve kedi/Bobby tasarımının baştan düşünülmesi

> Bu belge bir uygulayıcı ajana (ya da Yöneticiye) verilecek **tam iş tanımıdır**. Kod yazmadan önce baştan sona okunur.
> Hazırlayan: Yönetici, 2026-12-02. Taban: dal `claude/wizardly-cerf-wfimtx` @ `f251aba` (v63 + düzeltme).
> Kullanıcının isteği (aynen): *"prestij sistemini ve genel prestije geçmek için gereken süt su ton balığı vs fiyatları falan bide kedi ve köpek tasarımı dahil her şeyi baştan düşün ve fiyatlandırma da dahil olmak üzere, her şeyi detaylı düşün"*
> Bir önceki mesajı: *"prestij sisteminde bug var tıklanıp satın alınamıyor ayrıca pati dükkanı açılmıyor buglu düzelt onları"* (emülasyonda üretilemedi, bkz. Bölüm 8).

---

## ÖZET — 1 dakikada ne yapılacak

1. **Önce hata avı (Bölüm 8).** Canlı site (`main` @ `44dfc4b`) hâlâ **eski prestij sistemini** sunuyor (kayıt v50, dükkân 2 Pati, `PATI=[5,7,9]`); geliştirme dalı 28 commit önde. Kullanıcı canlı siteden oynuyorsa "satın alınamıyor / dükkân açılmıyor" şikayeti büyük olasılıkla eski sürümdendir. Görünür bir sürüm etiketi ve cihazda hata kaydı eklenir; kullanıcıya hangi bağlantıdan oynadığı sorulur; `main`'e alma **yalnız kullanıcı izniyle**.
2. **Süre bütçesi (Bölüm 4).** Bugün oyunun **%46'sı daha önce bitirilmiş coinleri tekrar oynamakla** geçiyor (ortalama oyuncu 390 dk'nın 182 dk'sı). Hedef: *yeni* coin ~8 dk (kullanıcının kuralı korunur), *tekrar* coin ~2,5 dk, ikram ~9 dk. Toplam ~6,5 sa → ~4,3 sa; tekrar payı %46 → ~%26.
3. **Prestij gücü hissedilsin (Bölüm 5).** Bugün her prestij kazancı +%15 artırıyor ama maliyetler de +%15 artıyor (`cf=1+PRG·pr`), yani oyuncu güçlendiğini hissetmiyor. Telafi **yalnız yeni kataloglarda** kalır; tekrar kataloglarda "Hatıra" ile hız gelir.
4. **İkramlar (Bölüm 5.4).** Taze Su / Süt / Ton Balığı / Altın Mama adları kalır. Fiyat "sonraki kataloğun ilk coini" yerine **zaman bütçesine** göre hesaplanır ve boss açıldığı andan itibaren masada bir **hazırlık çubuğu** görünür (önerilen; kullanıcının 12-01 kuralını değiştirdiği için ONAY).
5. **Pati, ağaç ve dükkân yeniden fiyatlanır (Bölüm 5.5–5.7, 6).** Bugün 3. prestijden sonra ağacın tamamı alınabiliyor, 4. koşuda karar kalmıyor. Hedef: 4. koşu başında ağacın ~%80'i. Ağaçtan **koşu içinde de** satın alınabilir; dükkân ilk prestijde **kendiliğinden** açılır.
6. **Bütün fiyatlar tek yöntemle (Bölüm 6):** her öğe için hedef süre → fiyat; elle sayı seçilmez, simülasyonla kalibre edilir, tablo belgelenir.
7. **Kedi ve Bobby yeniden çizilir (Bölüm 7):** "az oyunlaştırılmış", doğal oranlı, 3/4 oturuş, ayrı bacaklar, yüz ifadeleri, yürüme/yeme/içme animasyonları; kedinin renkleri **değişmez**. Formalar gövdeyi kutuya çevirmez.
8. Her adım sonunda test + smoke + `araclar/surum.sh`. Onay noktaları Bölüm 11'de; cevap gelmezse önerilen varsayılanlar.

---

## 0. ROLÜN VE ÇALIŞMA BİÇİMİN

- Sen bu projede **Yönetici + Oyun tasarımcısı + Ekonomist + Piksel sanatçısı + QA** rollerini üstlenen uygulayıcısın. Rollerin her biri kendi çıktısını üretir, Yönetici denetler. Alt ajan açmak yalnız kullanıcı isterse.
- Kodlamadan önce: `CLAUDE.md`, `ofis/oyuncu-geri-bildirimi.md`, `ofis/karar-gunlugu.md`, `docs/prestij-ekonomi-v2.md`, `docs/tasarim/v63-tasarim.md`, `docs/tasarim/v63-ekonomi.md`, `docs/v63-prompt.md` oku.
- **Kullanıcının daha önce koyduğu kuralları** (Bölüm 2.2) bu turda değiştirmek gerekiyorsa sessizce değiştirme: ONAY sorusuna koy, gerekçeyi bir cümleyle yaz, önerini belirt.
- Kullanıcıya Türkçe, kısa, önce sonuç. Model adı repoya yazılmaz. `main`'e doğrudan kayıt yok; istenmeden PR yok.
- Bu tur oturumun **tek büyük denge değişikliğidir** (CLAUDE.md kuralı). Önce yedek (git geçmişi + `yedek/`), sonra ölçüm.

---

## 1. DEĞİŞMEZ KURALLAR (çiğnenemez)

| Kural | Ayrıntı |
|---|---|
| Tek dosya | Oyun `index.html`; bağımlılık yok. |
| Kayıt | Anahtar `trading-idle-save`, sürüm alanı `v`. Format ve anahtar bozulmaz. Bu tur **v52 → v53** göçü (Bölüm 9.3). v49/v50/v51/v52 kayıtları açılmalı. |
| Para | BigInt, 1 $ = 10000 birim (`D()`, `P()`, `cp()`). Para hesabında float yok. |
| Tek işlem formülü | `calculateTradeResult(b,s,lev,stake,m)`; oyuncu, Bobby, robot aynı formül. |
| Saf bölüm | Ekonomi tabloları `/*PURE-START*/ … const BONEC` arasında; `araclar/denge/sim.js` bunu yükler. |
| Eşik değişikliği = simülasyon | `node araclar/denge/sim.js index.html 5 --kalibre <koşu> 9 8`, doğrulama `node araclar/denge/sim.js index.html 8 etiket`. |
| Metin | Türkçe yazılır, `I18N.en`'e İngilizcesi, gösterimde `L()`. |
| Görsel | Soluk renk yasak; glow/neon/emoji yok; "dengeli olgun"; yeni CSS'te `!important` artırılmaz (gerekirse aynı özgüllükte `#stage#stage#stage …`). |
| Kayıt aracı | `araclar/surum.sh "mesaj" dosyalar…` — index.html değiştiyse smoke geçmeden kaydetmez. |
| Kulüp | Forma/rozetlerde kulüp adı, arma, logo yok. |

---

## 2. KULLANICININ İSTEKLERİ

### 2.1 Bu tur
- Prestij sistemini **baştan** düşün.
- Prestije geçmek için gereken ikramların (Taze Su, Süt, Ton Balığı, Altın Mama) **fiyatlarını** baştan düşün.
- **Kedi ve köpek tasarımını** baştan düşün.
- **Bütün fiyatlandırmayı** dahil et.
- Önceki mesaj: prestijde tıklayıp satın alınamıyor, Pati Dükkanı açılmıyor.

### 2.2 Bu konulara dokunan, kullanıcının daha önce koyduğu kurallar (kaynak: `ofis/oyuncu-geri-bildirimi.md`)

| Tarih | Kural | Bu turda durumu |
|---|---|---|
| 11-29 | Coin başına ortalama ~8 dk; otomasyon eğlenceli ve etkili. | **Yeni** coinler için korunur; tekrar coinler için değişir → ONAY 1. |
| 11-29 | "Prestij bonuslarını fiyatlarla telafi et, oynanış süresi korunsun." | Yalnız yeni kataloglarda korunur → ONAY 1. |
| 11-29 | Her katalog sonunda prestij (boss'un altında kedi ikramı al-yedir → başa dön), 4. katalogda bitiş. | **Korunur** (bölüm/koşu yapısı aynı). |
| 11-29 | Biraz daha gerçekçi (az oyunlaştırılmış) grafik/animasyon. | Kedi/Bobby yönü C'ye temel (Bölüm 7). |
| 11-30 | Prestij ağacı Scritchy Scratchy gibi ciddi; çocuk/bebek oyunu grafiği olmasın. | Korunur. |
| 11-30 | Dükkân: kedi/köpek kıyafeti, kap, sticker, oda, tema; her birinden ≥ 5, farklı fiyat; alınınca bilgisayarın altında çıksın. | Korunur. |
| 12-01 | Katalog sonları farklı: 1 su, 2 süt, 3 (ton balığı), 4 mama. Prestij eşyası fiyatı = **sonraki kataloğun ilk coini**. | Adlar korunur; **fiyat kuralı değişebilir → ONAY 2**. |
| 12-01 | Pati ana oyun ekranında görünmesin. | Korunur. |
| 12-01 | Prestij ağacı ≥ 3 dal, ≥ 40 öge. | Korunur (42 düğüm). |
| 12-01 | Kedinin renklerine dokunma; kedi ve köpek eşit çözünürlükte, piksel art. | Korunur (Bölüm 7). |
| 12-01 | Soluk renk yasak (iki kez ihlal edildi, kullanıcı çok kızdı). | Korunur. |
| 12-01 | Sarı-mavi, sarı-kırmızı forma + hakem easter egg. | Korunur; hakem yeni çizim diline taşınır. |

---

## 3. BUGÜNKÜ DURUM — ÖLÇÜLMÜŞ (dal @ `f251aba`)

### 3.1 Canlı site ile dal farkı (hata şikayetinin olası kaynağı)
- GitHub Pages `main`'den yayınlar. `main` = `44dfc4b` (PR #2 birleştirmesi). İçinde: kayıt `v:50`, `SHOPP=2`, `PATI=[5,7,9]` — **v61 dönemi prestij** (kullanıcının 11-30'da reddettiği sürüm).
- Dal `main`'in **28 commit önünde** (v62 + v63 + düzeltmeler).
- `ofis/oyuncu-geri-bildirimi.md`: "prestij dükkanı çalışmıyor" şikayeti **11-30, 12-01 ve 12-02'de** geldi; üçünde de emülasyonda üretilemedi.
- 12-02'de dalda gerçek tıklamayla (Playwright `click`/`tap`) 7 ekran boyutu, 2 cihaz tipi, eski kayıt ve 7 dükkân kategorisi denendi: **hepsi çalışıyor**.
- Sonuç: kullanıcı büyük olasılıkla canlı siteden (eski sürüm) ya da ana ekrana eklenmiş eski bir PWA kopyasından oynuyor. İkinci olasılık: iPhone/Safari'ye özgü bir sorun (kullanıcı 11-19'da iPhone'dan bahsetti).

### 3.2 Safari/WebKit riski taşıyan özellikler (dalda sayım)
| Özellik | Adet | Not |
|---|---|---|
| CSS `:has(` | 18 | Safari 15.4+; daha eskide kural düşer. |
| `mask-image` | 14 | Safari'de `-webkit-mask-image` gerekir (bazıları var, hepsi denetlenmeli). |
| `conic-gradient` | 6 | Safari 12.1+. |
| `inset:` | 58 | Safari 14.1+. |
| `?.` | 10 | Safari 13.1+. |
| `.at(` | 2 | Safari 15.4+ → **eski iPhone'da TypeError**. |
| `structuredClone` | 1 | Safari 15.4+ → **eski iPhone'da ReferenceError**. |

### 3.3 Fiyat merdiveni (taban fiyatlar; maliyetlere koşu çarpanı `cf` uygulanır)
| Katalog | Coin 1 | Coin 2 | Coin 3 | Coin 4 | Boss |
|---|---|---|---|---|---|
| 1 | Pebble $10 | Ember $100 | Nova $1.2K | Titan $15K | Meteor $200K |
| 2 | Quasar $2.5M | Zenith $30M | Omega $400M | Helios $5B | Magnetar $60B |
| 3 | Aurora $800B | Vortex $10T | Nebula $125T | Cosmos $1.6Qa | Kara Delik $20Qa |
| 4 | Eclipse $250Qa | Pulsar $3.2Qi | Singularity $40Qi | Infinity $500Qi | Big Bang $6.4Sx |

Adım ≈ ×10–×13; katalog ≈ ×12 500.

### 3.4 İkramlar bugün
| Koşu | İkram | Fiyat (taban) | Son boss'a göre | Ortalama oyuncuda süre |
|---|---|---|---|---|
| 1 | Taze Su | $2.5M (= Quasar) | ×12,5 | 7,4 dk |
| 2 | Süt | $800B (= Aurora) | ×13,3 | 9,1 dk |
| 3 | Ton Balığı | $250Qa (= Eclipse) | ×12,5 | 8,9 dk |
| 4 | Altın Mama | $80Sx (sabit) | ×12,5 | 8,7 dk |

Sorun: ikram "bir coin daha" gibi; boss açıldığında oyuncu hedefi ve ilerlemeyi görmüyor; finalde bir doruk hissi yok.

### 3.5 Koşu süreleri (sim `araclar/denge/sonuc-v63-uygulama.json`, ortalama oyuncu)
| Koşu | Toplam | Coin başına | Tekrar coin | Yeni coin | İkram | Gelir payı (oyuncu/Bobby/robot) |
|---|---|---|---|---|---|---|
| 1 (Kat. 1) | 37,8 dk | 7,5 | — | 7,6 | 7,4 | 49 / 51 / 0 |
| 2 (Kat. 1–2) | 80,6 dk | 8,1 | 5,6 | 9,8 | 9,1 | 82 / 14 / 4 |
| 3 (Kat. 1–3) | 114,4 dk | 8,0 | 6,4 | 10,6 | 8,9 | 80 / 8 / 13 |
| 4 (Kat. 1–4) | 157,7 dk | 8,0 | 7,2 | 10,2 | 8,7 | 69 / 10 / 21 |
| **Toplam** | **390 dk (6,5 sa)** | | | | | |

- **Tekrar oynanan coinler toplam ~182 dk = oyunun %46'sı.** 4. koşunun ~101 dk'sı daha önce 3 kez oynanmış coinler.
- "Coin başına 8 dk" hedefi ortalamada tutuyor ama **yeni coinler 10 dk'nın üstünde**, tekrar coinler 6–7 dk: hem yenilik yavaş hem tekrar sıkıcı.
- İyi oyuncu: 17,8 / 37,1 / 55,8 / 78,9 dk (toplam ~3,2 sa).
- Koşu 1'de Bobby gelirin %51'i (oyuncu bir şey yapmasa da ilerliyor); 2–3. koşularda otomasyon %18–21 (hedefin altında).

### 3.6 Prestij gücü bugün
- `econ(pr)`: kazanç `g=1+0,15·pr`, zarar `l=max(.4, 1−0,15·pr)`, **maliyet `cf=1+0,15·pr`**.
- Kazanç artışı maliyet artışıyla sıfırlanıyor (kullanıcının 11-29 isteği). Oyuncunun gerçek güç artışı yalnız zarar azalması ve ağaç.
- Ekranda "Piyasa seviyesi 2 · Kazanç +%30 · Zarar −%30" yazıyor ama hissedilmiyor; fiyatlar da sessizce artıyor.

### 3.7 Pati akışı ve harcama yerleri
| | Koşu 1 | Koşu 2 | Koşu 3 | Final |
|---|---|---|---|---|
| Pati (ortalama) | 115 | 277 | 496 | 445 |
| Birikimli | 115 | 392 | 888 | 1333 |

- Harcama: **Ağaç 730** (Tüccar 208, Otomasyon 246, Kasa 276; Tecrübe 0, sarsıntıyla açılır) + **Dükkân 659** (açma 15 + ürünler). Toplam 1389.
- 3. prestijden sonra (888 Pati) ağacın **tamamı** alınabiliyor → 4. koşuda ağaç kararı yok; final Pati'si yalnız dükkâna gidiyor.
- Formül: `Pati(r) = PATI[r] + CATB(r) + min(YCAP(r), yıldız) + Gurme + başarım×10(r+1)`; `PATI=[65,180,300,230]`, `CATB=[10,25,45,70]`, `YCAP=[26,72,121,105]`, `JPV=[3,6,12,24]`.
- Ağaçtan satın alma **yalnız prestij ekranında** (koşu içinde düğme "Prestijde alınır" yazıyor). Kullanıcı bunu "tıklayıp satın alınamıyor" diye yaşıyor olabilir.
- Dükkân açma: 15 Pati; Pati yetmezse düğme gri. Kullanıcı bunu "dükkân açılmıyor" diye yaşıyor olabilir.

### 3.8 Ağaç düğüm maliyetleri (bugün)
```
tc1:1/3/12 tc2:2/3/6/12 tc3:2/7 tc4:2/2/3/5/8 tc5:3/6/12 tc6:2/3/6/12 tc7:10 tc8:36 tc9:6 tc10:5/10 tc11:3/6/12 tc12:8
ot1:1 ot2:2/2/3/5/8 ot3:2/7 ot4:2/3/6 ot5:18 ot6:10/28 ot7:5/10/18 ot8:48 ot9:2/3/6 ot10:6/12 ot11:5/10 ot12:8/16
ks1:1/2/7 ks2:2/2/4/6/9 ks3:2/3/6/12/24 ks4:8 ks5:3/6/12 ks6:5/9/18 ks7:12/36 ks8:30 ks9:6/12 ks10:16 ks11:5/14 ks12:4
tx1..tx6: 0 (sarsıntıyla)
```
Maliyetler düz; "katlanan maliyet" hissi zayıf; kök düğümler 1–2 Pati (Pati 115 gelirken anlamsız ucuz).

### 3.9 Kedi ve Bobby bugün (64×64, `catGrid3/dogGrid3`)
Görüntü: `docs/tasarim/canli/v63/` ve ekte üretilecek sprite sayfası. Gözlemler:
- **Kedi:** tam önden oturuş; baş gövde kadar geniş, kare silüet; ön bacaklar üst üste dikdörtgen bloklar; "yerken" karesi yalnız gözleri kapatıp başı indiriyor (kap yok, ağız hareketi yok); bıyıklar uzun beyaz çizgi; tekir deseni gürültü gibi.
- **Bobby:** ön bacaklar **içi boş dikdörtgen** gibi okunuyor (kontur kutusu); benekler seyrek ve rastgele; gövde kutu; "yerken" yalnız baş iniyor.
- **Formalar** gövdeyi tam bir dikdörtgene çeviriyor; bacak/kuyruk ayrımı kayboluyor.
- Yürüyen sahnelerde (kedi kaba gider, Bobby kulübeden çıkar) **yürüme karesi yok**; durağan resim kayıyor.
- Tepkiler (kâr/zarar, likidasyon) yüzde ifade olarak yok; Bobby'de kaş/kulak var ama okunmuyor.
- Telefonda sanat pikseli ~1,5 css px: silüet yeterince belirgin değil.
- Hakem aynı dilde ama daha basit (düz bloklar).

### 3.10 Dokunulmayacak, iyi çalışan şeyler
- v63 Prestij Merkezi görünümü (Tırmalama Ağacı, yazıcı fişi, raf dükkân), monitör, formalar/rozetler/çerçeve kuralı, hakem davranışı. Bu tur yalnız **içerik/fiyat/akış** değişir; görsel dil korunur.

---

## 4. TASARIM HEDEFLERİ — SÜRE BÜTÇESİ (ONAY 1)

### 4.1 Önerilen model A: "Yeni yavaş ve değerli, tekrar hızlı ve güçlü"
| Birim | Hedef (ortalama oyuncu) | Kabul aralığı |
|---|---|---|
| Yeni coin (o koşuda ilk kez açılan katalog) | 8 dk | 7–9,5 |
| Tekrar coin (önceki koşuda bitirilmiş katalog) | 2,5 dk | 1,8–3,5 |
| İkram (boss açılışından ikram alınana kadar) | 9 dk (final 11 dk) | 8–12 |
| Koşu 1 | ~41 dk | 36–48 |
| Koşu 2 | ~59 dk | 52–68 |
| Koşu 3 | ~72 dk | 62–82 |
| Koşu 4 | ~87 dk | 75–100 |
| **Toplam** | **~4,3 sa** | 3,8–4,9 sa |
| Tekrar payı | ~%26 | ≤ %30 |
| İyi oyuncu toplam | ~2,3 sa | 1,9–2,8 sa |
| Otomasyon (Bobby + robot) gelir payı, koşu 2–4 | %25–35 | %22–40 |
| Koşu 1'de Bobby payı | ≤ %35 | (bugün %51: oyuncu pasif kalıyor) |

Hesap: koşu 1 = 4 yeni × 8 + 9; koşu 2 = 4 tekrar × 2,5 + 5 yeni × 8 + 9; koşu 3 = 9 × 2,5 + 40 + 9; koşu 4 = 14 × 2,5 + 40 + 11.

### 4.2 Alternatif B: bugünkü uzunluk
"Her koşuda coin başına ortalama 8 dk" korunur (toplam ~6,5 sa), yalnız yeni/tekrar oranı dengelenir (yeni 9, tekrar 6). Tekrar hissi sürer. **Önerilmez.**

### 4.3 Gerekçe (kullanıcıya sorarken kullan)
"Bugün oyunun neredeyse yarısı daha önce bitirdiğin coinleri yeniden oynamakla geçiyor. Önerim: yeni coinler yine ~8 dk sürsün, ama bitirdiğin katalogları her prestijde çok daha hızlı geç; prestij seni gerçekten güçlendirsin."

---

## 5. PRESTİJ SİSTEMİ — YENİDEN TASARIM

### 5.1 Korunan iskelet
- 4 koşu (`S.pr` 0..3). Koşu r'de Katalog 1..r+1. Son kataloğun boss'u → ikram → kediye ver → dökme → Koşu Özeti (fiş) → Prestij Merkezi → yeni koşu. 4. koşu Altın Mama = final.
- Pati, Pati Ağacı (≥ 3 dal, ≥ 40 düğüm), Tecrübe, Pati Dükkanı, Sıfırla.

### 5.2 Yeni: "Hatıra" (tekrar kataloglar)
Önceki bir koşuda bitirilmiş kataloglar yeni koşuda **Hatıra** durumundadır:
- Coin açma eşiği (`UTH`) Hatıra'da **×0,30** (sim ile kalibre; hedef tekrar coin 2,5 dk).
- Volatilite ve kaldıraç yükseltme fiyatları **×0,50**.
- Hatıra kataloglarına **`cf` (koşu maliyet çarpanı) uygulanmaz**; kazanç çarpanı `g` uygulanır → prestij gücü hissedilir.
- Katalog düğmesinde/sekmesinde küçük bir "Hatıra" işareti (çentikli köşe, dal rengi değil: `#C08BFF` Pati moru, metin `#F5F7FF`). Açıklama: "Bu kataloğu daha önce bitirdin: coinler daha ucuz açılır."
- Koşu Özeti fişine yeni satır: **"HATIRA · Katalog 1–2 · −23 dk"** (önceki koşuya göre kazanılan süre; ilk koşuda gösterilmez).
- Kayıt: ayrı alan gerekmez; `S.pr` yeterli (Katalog k, k ≤ S.pr ise Hatıra). Göçte bir şey yapılmaz.

### 5.3 Prestij gücü (ONAY 1'e bağlı)
- **Yeni kataloglarda** bugünkü telafi korunur (`g` ve `cf` birlikte; kullanıcının 11-29 kuralı; yeni coin 8 dk).
- **Hatıra kataloglarında** yalnız `g` (kazanç) artar, `cf` yok + 5.2 indirimleri.
- Ekrandaki "Piyasa seviyesi" satırı değişir: "Prestij 2 · Hatıra: Katalog 1–2 hızlı · Kazanç +%30". Gizli fiyat artışı oyuncudan saklanmaz: Prestij Merkezi'nde küçük açıklama "Yeni kataloglar her prestijde biraz daha pahalı başlar."
- `l` (zarar azalması) aynen.

### 5.4 İkramlar (ONAY 2)
Adlar ve sıra kalır: **Taze Su → Süt → Ton Balığı → Altın Mama**.

**Önerilen B: zaman bütçeli fiyat + hazırlık çubuğu**
- Fiyat: `P_ikram(r) = güzelYuvarla( gelirHızı(son boss açıldığı an, ortalama oyuncu, sim) × T_ikram )`, `T_ikram = 9 dk` (r = 0..2), `11 dk` (final).
  - `güzelYuvarla`: 1–2–2,5–5 dizisine yuvarla (ör. $3M, $1.2T değil $1T…). Sim çıktısından tabloya yazılır, saf bölümde sabit dizi olur (`ITEMP=[…]`); kodda hesaplanmaz.
  - `cf` ikramlara uygulanır mı? İkram yeni kataloğun parçası sayılır → **evet**.
- **Hazırlık çubuğu:** boss açıldığı anda ikram satırı listede belirir ve **masada ikramın yeri** (boş kap/şişe silüeti) görünür; altında ince çubuk `nakit / fiyat` (dolgu `#1FCB8F`, zemin `#0D1546`, 6 px). Çubuk dolunca "Kediye al" düğmesi altın olur. Pati gösterilmez (ana ekran kuralı).
- Kedi, ikram yaklaştıkça (çubuk %70+) masada ikram yerine doğru bakar / kuyruk sallar (Bölüm 7.4 ifadeleri).
- Final (Altın Mama): son 2 dk'da oda ışığı hafif altın tona döner (`--lamp` sıcaklığı; glow yok, yalnız renk sıcaklığı).

**Alternatif A (kullanıcının 12-01 kuralı):** fiyat = sonraki kataloğun ilk coini; yalnız boss → ikram süresi eşiklerle 9 dk'ya kalibre; hazırlık çubuğu yine eklenir.

**Alternatif C:** 3 parçalı tarif (ör. Süt: kap + süt + ısıtma; her parça ayrı fiyat, toplam aynı). Daha çok ara hedef, daha çok arayüz. **Önerilmez** (karmaşıklık).

İkram fiyat tablosu (önce/sonra, her koşu) Bölüm 6.3'teki fiyat belgesine girer.

### 5.5 Pati kazancı
Kaynak kalemleri aynı kalır (taban, katalog, yıldız, Gurme, başarım). Hedef **kapsama oranları**:

| An | Hedef birikim | Ağaç kapsaması | Not |
|---|---|---|---|
| Koşu 2 başı | ~120 | %10–15 | Kökler + 2–3 erken düğüm |
| Koşu 3 başı | ~400 | %35–45 | Bir dal derin ya da iki dal yarım |
| Koşu 4 başı | ~900 | %75–85 | Son koşuda hâlâ 2–4 hedef düğüm kalsın |
| Final sonrası | ~1500 | %100 + dükkânın %65–75'i | Dükkân "tamamlama" hedefi kalır |

- Bunu tutturmak için **ağaç toplamı ~730 → ~1050** (5.6) ve final Pati'si ~445 → ~550 (dükkân için). Pati/koşu önerisi (sim ile kesinleşir): ~120 / ~280 / ~500 / ~600.
- `YCAP` (yıldız tavanı) korunur; fişte negatif satır olarak "YILDIZ TAVANI" gösterilir (bugün de var).
- **Kural:** Pati hiçbir koşuda bir öncekinden az olmaz (final hariç değil: final ≥ koşu 3 Pati'sinin %100'ü).

### 5.6 Pati Ağacı
**Korunan:** 42 düğüm, 3 dal (Tüccar 12, Otomasyon 12, Kasa 12) + Tecrübe 6; K1 Tırmalama Ağacı görünümü; Sıfırla (yalnız prestij ekranında).

**Değişen:**
1. **Satın alma her zaman (ONAY 3, önerilen: evet).** Ağaçtan koşu içinde de satın alınır. Pati yalnız prestijde kazanıldığı için sömürü yok.
   - Etki zamanı düğüm başına etiketlenir: **"Hemen"** (ör. robot doğruluğu, kazanç %) ya da **"Sonraki koşuda"** (ör. başlangıç nakdi, hazır kaldıraç). Etiket ayrıntı kartında, düğmenin üstünde.
   - Koşu içinde Sıfırla yok (yalnız prestij ekranı).
2. **Katlanan maliyet.** Düğüm seviyeleri geometrik artar (oran ~1,6–2,0); derinlik d'deki ilk seviye ≈ `taban × 1,8^d`. Kökler 1–2 değil **5–8 Pati** (Pati 120 gelirken anlamlı ilk karar). Kapaklar (derinlik 4) 60–120. Toplam ~1050.
3. **Hatıra düğümleri (tekrar hızını kişiselleştirir), mevcut zayıf düğümlerin yerine** (düğüm sayısı değişmez):
   - *Kısa Yol* (Tüccar, derinlik 2): Hatıra kataloglarında coin açma eşiği ek −%15 / −%30.
   - *Eski Dostlar* (Otomasyon, derinlik 2): Hatıra kataloglarında Bobby ve robotlar +%25 hızlı işlem açar.
   - **Kestirme** (Kasa kapağı, derinlik 4, ONAY 7): 3. koşudan itibaren Katalog 1 **bitmiş başlar** (coinler açık, nakit = Katalog 1 sonu ortalamasının %60'ı). Tekrar süresini ~10 dk azaltır.
   - Hangi düğümlerin yerine geçtiğini `docs/tasarim/v64-agac.md`'de gerekçesiyle yaz (kullanıcı 11-30'da "saçma prestij maddeleri"ni reddetti: her düğüm çekirdek döngüye somut bağlanmalı).
4. **Tecrübe** (sarsıntıyla açılan 6 düğüm) aynı; açıklaması netleşir: "Açık pozisyonla boss çöküşüne yakalanınca ya da likidasyonda 1 Tecrübe; koşu başına en fazla 2."
5. Ağaç çarpanı tavanı `TMCAP ×4` korunur; yeni Hatıra etkileri bu tavana **sayılmaz** (ayrı çarpan).

### 5.7 Pati Dükkanı
- **Açma ücreti kalkar (ONAY 4, önerilen: evet).** İlk prestijde kendiliğinden açılır; fişte satır: "PATİ DÜKKÂNI AÇILDI". Masadaki dükkân nesnesi ilk prestijden sonra görünür.
- Göç: `S.cos.shop` 0 olan ve `S.pr ≥ 1` olan kayıtta otomatik 1; daha önce ödenmiş açma Pati'si iade edilmez (çok küçük).
- Fiyatlar 6.2 yöntemiyle yeniden; toplam ~650–700 korunur; her kategoride farklı ve artan (smoke kuralı).
- Yeni ürün **yok** (bu tur ekonomi + çizim; dükkân içeriği v63'te büyüdü).

### 5.8 Final ve sonrası (ONAY 6)
- **Önerilen:** Altın Mama → final sahnesi → final fişi (final Pati'si) → "Oyun bitti" ekranı: toplam süre, toplam Pati, en iyi koşu, "Yeniden başla (kozmetikler ve Pati Dükkânı korunur)". Ağaç sıfırlanır mı? Kozmetik korunur, ağaç sıfırlanır (temiz yeni oyun).
- Alternatif: "Sonsuz koşu" (5. koşu+: Katalog 1–4, her koşu +%15, Pati yalnız dükkâna). **Bu tur önerilmez**, ileride.

---

## 6. FİYATLANDIRMA — TEK YÖNTEM

### 6.1 İlke
Her fiyat **bir süre hedefinden** türetilir; elle "güzel sayı" seçilmez. Akış:
1. Öğeyi ve hedef süresini yaz (ör. "Nova açılışı, yeni coin: 8 dk").
2. Sim'de ortalama oyuncunun o anki gelir hızını ölç.
3. `fiyat = gelir hızı × hedef süre`, `güzelYuvarla` ile yuvarla.
4. Kalibrasyon (`--kalibre`) ile döngüyü kapat; kabul aralığında değilse 2'ye dön.
5. Sonucu tabloya yaz. Sim ile kodun saf bölümü **aynı sayıları** kullanır.

### 6.2 Fiyatlandırılacak her şey (eksiksiz liste)
| Grup | Öğeler | Hedef |
|---|---|---|
| Coin açma (yeni) | 20 coinin `UTH` eşikleri, 4 koşu | 8 dk/coin |
| Coin açma (Hatıra) | aynı coinler, Hatıra çarpanı | 2,5 dk/coin |
| Volatilite yükseltme | `COINS[].costs` | Bir coin süresi içinde 1–2 yükseltme alınabilsin; son seviye o coinin ~%40'ı |
| Kaldıraç yükseltme | `lup` maliyetleri, `LMAX` | Riskli ama erişilebilir; 4x, coinin ~yarısında |
| Bobby seviye / kaldıraç / kemik / enerji | `BL`, `EB`, `CB`, kemik fiyatı | Koşu 1'de Bobby payı ≤ %35; koşu 2–4 otomasyon %25–35 |
| Robotlar (4) + Otomasyon Merkezi `SPCP` | robot açma, doğruluk, hız | Koşu 2–4'te otomasyon payının yarısı robot |
| İkramlar | `ITEMP[4]` | 9 / 9 / 9 / 11 dk |
| Pati kalemleri | `PATI`, `CATB`, `JPV`, `YCAP`, başarım | 5.5 tablosu |
| Ağaç | 42 düğüm, seviye maliyetleri | 5.5 kapsama, toplam ~1050 |
| Dükkân | ~43 ürün | Toplam ~650–700, kategoride artan |

### 6.3 Belgeler (zorunlu çıktı)
- `docs/tasarim/v64-fiyat-tablosu.md`: her öğe için **önce → sonra**, hedef süre, ölçülen süre (ortalama + iyi + 0 yıldız profili), sapma.
- `araclar/denge/sonuc-v64-*.json`: sim çıktıları.
- `docs/prestij-ekonomi-v2.md`'ye "v64" bölümü.

### 6.4 Sim değişiklikleri
- `sim.js` Hatıra'yı (eşik çarpanı, yükseltme indirimi, `cf` yok) ve "Kestirme"yi modellemeli; iki profil "Kestirme alındı / alınmadı".
- Ağaç satın alma politikası (sim içindeki): koşu içinde de satın alır (ONAY 3 evetse).
- Profil "yavaş" (0 yıldız, Bobby'yi geç alan) eklenir: kabul — toplam ≤ 6,5 sa, hiçbir coin > 14 dk.

---

## 7. KEDİ VE BOBBY — YENİDEN TASARIM

### 7.1 Yön (ONAY 5)
| Yön | Tanım | Öneri |
|---|---|---|
| A | Bugünkü çizime rötuş (bacak, yüz, benek) | Hayır — sorunlar oranlarda |
| B | Yuvarlak chibi (büyük baş, küçük gövde) | Hayır — kullanıcı "bebek oyunu" grafiğini reddetti |
| **C** | **Doğal oran, sevimli yüz, 3/4 oturuş** ("az oyunlaştırılmış", 11-29) | **Evet** |

### 7.2 Sabitler
- Izgara **64×64** (outfit sistemi buna bağlı; değiştirme). Ekran: aynı `apx3` ölçeği, kedi ve Bobby eşit.
- Kontur: **seçici kontur (sel-out)** + sahneye bakan alt/sağ kenar `#0A0F2E`.
- **Kedinin renkleri değişmez** (`KEDI_PALET`; kullanıcı kuralı). Kedi paletine yalnız aynı tonların arasına ara ton eklenebilir mi? **Hayır**; mevcut 15 renk.
- **Bobby:** Dalmaçyalı kimliği kalır (beyaz gövde, siyah benek, siyah kulak, kırmızı tasma + altın künye). Palet `KOPEK_PALET`; benekler için **1 ara gri** (`#8A8A96`) eklenebilir (soluk değil, gölge tonu). Palet denetimi (`paletDenetim3`) smoke'ta kalır.
- Işık sol üstten (masa lambası); 3 ton gölge (açık/orta/koyu) + ince kenar ışığı yalnız baş tepesinde 1 px.

### 7.3 Oranlar ve silüet (kabul ölçütleri)
| | Kedi | Bobby |
|---|---|---|
| Duruş | 3/4 oturuş, sola bakar (ekranın ortasına doğru) | 3/4 oturuş, sağa bakar (ortaya doğru) |
| Yükseklik (ızgarada) | 52–56 px | 50–54 px |
| Baş / toplam yükseklik | %34–38 | %36–40 |
| Gözler | badem, 4×5 px, iris + göz bebeği + **2 parıltı pikseli** | yuvarlak 4×4, 1 parıltı |
| Ön bacaklar | iki ayrı bacak, aralarında en az 1 px boşluk, 3 parmak pikseli | iki ayrı bacak, **içi dolu** (bugünkü içi boş kutu görünümü yasak), 3 parmak pikseli |
| Arka bacak | kalça kıvrımı görünür (oturan kedi) | kalça + yere değen ayak |
| Kuyruk | gövdeden çıkan, kalınlığı uca doğru azalan | kısa, kalkık, 4 kare sallanma |
| Kürk | tekir çizgileri gruplu (alında "M", sırtta 3 bant), rastgele gürültü değil | benekler: 9–13 adet, farklı boy (2–5 px), kulak siyah |
| Silüet testi | 1 renkli silüette "kedi" olarak tanınmalı (3 kör hakemden 3) | 1 renkli silüette "köpek" (3/3) |

### 7.4 İfadeler ve animasyonlar
Her kare ayrı ızgara fonksiyonu girdisi (`o.pose`, `o.face`); kıyafet bağlantı noktaları (`A`: boyun, baş tepesi, gövde kutusu, sağ/sol omuz) **her karede** döner.

| Durum | Kedi | Bobby | Kare | Süre |
|---|---|---|---|---|
| Bekleme | nefes (gövde 1 px), kuyruk ucu 4 kare | nefes, kuyruk 3 kare | 2 + 4 | 700 ms / 180 ms |
| Göz kırpma | 2 kare | 2 kare | 2 | 120 ms, 3–7 sn'de bir |
| Kâr | kulaklar dik, gözler ^ ^ (1 sn) | zıplama 3 kare + dil | 3 | 150 ms |
| Zarar | kulaklar yana, göz kısık | kulaklar düşük, kaşlar | 1 | 1,2 sn |
| Likidasyon | tüyler kabarık (silüet +1 px), göz kocaman | arkaya çekilme 2 kare | 2 | 200 ms |
| Uyuklama (60 sn işlem yok) | göz kapalı, baş öne, "z" yok (emoji benzeri yasak) — yalnız yavaş nefes | yatma pozu | 2 | 1,2 sn |
| Yürüme | 4 kare (yan görünüş değil, 3/4) | 4 kare | 4 | 140 ms |
| Yeme (mama) | baş kaba, çene 2 kare, kuyruk sallanır | baş kaba, çene 2 kare | 3 | 180 ms |
| **İçme (Taze Su, Süt)** | dil 2 kare (`#FF8A8D`), su/süt yüzeyi titrer | — | 2 | 160 ms |
| **Ton Balığı** | balığı pençeyle çekme 3 kare | — | 3 | 200 ms |
| **Altın Mama (final)** | yeme + son karede mutlu oturuş, kuyruk kıvrık | Bobby yanına gelir | 4 | 220 ms |
| İkram yaklaşırken (%70+) | masadaki ikram yerine bakar | — | 1 | — |

- Hareketi azalt açıksa: yalnız göz kırpma ve tek kare ifade değişimi.
- Yürüme kareleri dökme sahnesinde (kedi kaba gider) ve Bobby'nin kulübeden çıkışında kullanılır (bugün resim kayıyor).

### 7.5 Formalar ve kıyafetler yeni gövdeye
- Forma **gövde silüetini izler**: omuz kıvrımı, kısa kol, etek kenarı kalça üstünde; ön bacaklar, arka bacak ve kuyruk **formanın dışında**. Gövde dikdörtgene dönüşmesi yasak (bugünkü sorun).
- Çubuklar gövdenin 3/4 açısına göre hafif eğik (perspektif): ön yüzde 2 px, yan yüzde 1 px çubuk.
- 12 kıyafet (6 kedi + 6 Bobby) ve 5 forma her pozda bağlantı noktasıyla çizilir; sprite sayfasında **her kıyafet × her poz** görünür.
- Hakem aynı dilde yeniden çizilir (doğal oran, kediden ~%80 boy), yürüme 4 kare, düdük ve kart kareleri.

### 7.6 Çıktılar ve onay
- `tasarim/v64-maket/sprite-sayfasi.html` + PNG: 3 yön (A/B/C) yan yana, her yön için kedi + Bobby: bekleme, kâr, zarar, yeme, yürüme 1 karesi; masaüstü ve telefon ölçeğinde; oda arka planı üstünde.
- Telefon ölçeği testi: sahne 0,425, dpr 2 ve 3 görüntüsü.
- Kör test (3 bağımsız değerlendirici, 1–5): "çocuksu mu / olgun mu", "kedi/köpek tanınıyor mu", "eski çizimden iyi mi". Kabul: C yönü ortalama ≥ 4.
- Kullanıcıya ONAY 5 görsellerle sorulur; ardından bütün kareler.

---

## 8. HATA AVI — "SATIN ALINAMIYOR / DÜKKÂN AÇILMIYOR"

### 8.1 İlk iş: hangi sürüm?
1. Kullanıcıya sor (kısa, tek soru): "Oyunu hangi bağlantıdan açıyorsun: GitHub Pages sitesi mi, ana ekrana eklenmiş uygulama mı, başka bir yer mi?"
2. Bilgi notu: canlı site `main`'den yayınlar; `main` eski sürüm (v61 dönemi, 11-30'da reddedilen prestij). Dalı `main`'e almak için **kullanıcı izni** gerekir: PR açmayı öner, kendiliğinden yapma.
3. **Görünür sürüm etiketi:** Ayarlar alt satırında ve konsolda `Sürüm v64 · <kısa commit> · <tarih>`. `araclar/surum.sh` kayıt sırasında `index.html`'deki `const BUILD='…'` satırını günceller (yalnız bu satır; smoke yine çalışır).

### 8.2 Cihazda hata kaydı
- `window.onerror` + `unhandledrejection` → son 30 hata, **ayrı anahtarda** (`trading-idle-hata`, kayıttan bağımsız; kayıt anahtarına dokunulmaz). Her kayıt: zaman, mesaj, dosya:satır, `BUILD`, ekran boyutu, `navigator.userAgent` kısaltılmış.
- Ayarlar → "Hata kaydını kopyala" düğmesi (pano; panoya erişim yoksa seçilebilir metin kutusu).
- `?debug` parametresi: dokunulan noktada `elementFromPoint` hedefini 1 sn çerçeveler ve köşede adını yazar → görünmez katman engellerini iPhone'da bulmak için.

### 8.3 WebKit/Safari uyumu
- `.at(` (2) ve `structuredClone` (1) kaldırılır ya da korumalı yazılır (`arr[arr.length-1]`, `JSON.parse(JSON.stringify())` / elle kopya; BigInt alanlarına dikkat).
- `mask-image` kullanan her kurala `-webkit-mask-image` eşi.
- `:has(` kuralları (18): her biri için `:has` desteklenmezse ne olduğunu yaz; düzen/tıklamayı bozan varsa sınıfla değiştir.
- Playwright'ı **yeniden kurma** (ortam kuralı). WebKit ikilisi yoksa: Chromium + iPhone emülasyonu + yukarıdaki statik denetim; raporda "gerçek Safari'de doğrulanmadı" diye açıkça yaz.

### 8.4 Akış hataları (dalda bulunan, kullanıcıya hata gibi görünen)
- Koşu içinde ağaçtan alım engeli → 5.6/1 ile kalkar (ONAY 3).
- Dükkân açma ücreti → 5.7 ile kalkar (ONAY 4).
- Gri düğmeler için kural: **sebepsiz devre dışı düğme yok.** Her devre dışı düğmenin altında neden yazar ("Pati yetmez · 8/15", "Önce: Alet Çantası").

### 8.5 Kalıcı test
- Smoke'taki **gerçek tıklama akışı** (3g) genişler: koşu içinde ağaçtan alım, dükkânın ilk prestijde açılması, ikram hazırlık çubuğu, Hatıra etiketi.
- Gerçek tıklama testinde `page.click/tap` kullanılır; `element.click()` ile yazılmış eski kontroller dokunuşu doğrulamaz.

---

## 9. TEKNİK PLAN

### 9.1 Nereye
- CSS: `<style id="v64">` (v63'ten sonra). JS: "v64 BAŞLA … v64 SON" bloğu (v63 SON'dan sonra).
- Ekonomi tabloları **saf bölümde** (`ITEMP`, yeni `UTH/UFD`, ağaç maliyetleri, Hatıra sabitleri `HATU=.30`, `HATC=.50`).
- Sprite'lar: `catGrid3/dogGrid3` yerine `catGrid4/dogGrid4` (aynı imza + `pose/face`); `catCanvas2/dogCanvas2` yönlendirmesi v63'teki gibi.

### 9.2 Dokunulacak işlevler (`grep -n` ile bul)
`econ`, `applyCost`, `UTH/UFD`, `itemP/itemOf`, `prestigeFeed`, `pzCalc`, `patiOf`, `runSummary` (fiş satırları), `treeClick` (koşu içi alım), `detHTML` (etki etiketi), `shopHTML` (kilit ekranı kalkar), `applyCos`, `newRun`, `endGame`, `loadSave` göç bloğu, `catGrid3/dogGrid3`, `refGrid`, sahne çizimleri (`pourStart`, Bobby çıkış).

### 9.3 Kayıt v52 → v53 (bir kez, `pmig53`)
- Ağaç maliyetleri değiştiği için: **bütün ağaç Pati'si iade edilir** (`tPaid()` eski maliyetle), ağaç boşaltılır (hediye `ot1/g1` ve Tecrübe korunur); bant: "Pati Ağacı yeniden fiyatlandı: X Pati iade edildi, yeniden seç."
- `S.pr ≥ 1` ve `S.cos.shop==0` → `S.cos.shop=1`.
- Koşu ortasındaki oyuncu: ikram fiyatı yeni tablodan; zaten alınmış ikram (`S.food`) korunur.
- Pati telafisi gerekirse (5.5 tablosu koşu başına daha fazla Pati veriyorsa) v52'deki gibi: biten her prestij için `PATI_yeni − PATI_v63` farkı.
- `defS().v = 53`; `newRun` ve `resetAll` içindeki `v:52` atamaları da 53.

### 9.4 I18N
Bütün yeni metinler TR + EN: Hatıra, "Hemen" / "Sonraki koşuda", "PATİ DÜKKÂNI AÇILDI", "HATIRA", "Pati Ağacı yeniden fiyatlandı…", sürüm etiketi, hata kaydı düğmeleri, yeni düğüm adları ve açıklamaları, final ekranı.

---

## 10. TEST PLANI VE KABUL

### 10.1 Her adımdan sonra
- Konsol testleri: `runTradeTests`, `runBobbyTests`, `runRobotE2E`, `runBobbyE2E`, `runJackpotTests`, `runPrestigeTests` (eski beklenen sayılar yeni tabloya göre güncellenir; **testi gevşetmek yasak**, yalnız sayıyı yeni tasarıma eşitle ve nedenini yaz).
- `node araclar/qa/smoke.js` tam geçer; `surum.sh` ile kayıt.

### 10.2 Yeni smoke kontrolleri
1. Hatıra: koşu 2'de Katalog 1 coin eşikleri ≤ yeni eşiklerin %35'i; etiket görünür.
2. Koşu içinde ağaçtan gerçek tıklamayla alım (ONAY 3 evetse); etki etiketi var.
3. İlk prestijde dükkân kendiliğinden açık; masada nesne var.
4. İkram hazırlık çubuğu boss açılınca görünür, oran doğru, dolunca düğme altın.
5. Fişte HATIRA satırı (koşu ≥ 2) ve satırların toplamı = Pati.
6. v49, v50, v51, v52 kayıtları açılır; v53 göçü bir kez; ağaç iadesi doğru.
7. Sprite: kedi paleti değişmedi (`KEDI_PALET` dışı renk yok), Bobby içi boş bacak yok (bacak bölgesinde iç piksel dolu), her poz × kıyafet çiziliyor.
8. `BUILD` etiketi ayarlarda; hata kaydı anahtarı ayrı ve kayıt anahtarı bozulmadı.
9. Sebepsiz devre dışı düğme yok: her `button[disabled]`'ın yanında neden metni.
10. TR/EN, masaüstü 1600×900 ve telefon 844×390'da taşma yok (mevcut kontroller).

### 10.3 Sim kabulü (Bölüm 4.1 tablosu)
Ortalama / iyi / yavaş profiller; her biri 8 tohum. Tablo `v64-fiyat-tablosu.md`'de. Bir kalem aralık dışındaysa uygulama durmaz ama raporda **kırmızı** olarak yazılır.

### 10.4 Görsel kabul
- Ekran görüntüleri `docs/tasarim/canli/v64/`: ana ekran (koşu 1 ve 3, masa+tel), ikram hazırlık çubuğu, Hatıra etiketi, Prestij Merkezi (koşu içi alım), fiş (HATIRA satırı), dükkân, kedi/Bobby tüm ifadeler, yeme/içme sahneleri, hakem, final ekranı.
- Kör test: kedi/Bobby C yönü ≥ 4/5; Prestij Merkezi v63 puanlarından düşmez.

---

## 11. ÇALIŞMA SIRASI VE ONAY NOKTALARI

| Faz | İş | Çıktı |
|---|---|---|
| 0 | Belgeleri oku, Bölüm 3'ü yeniden ölç, farkları yaz | `docs/tasarim/v64-teshis.md` |
| 1 | **Hata avı** (8.1–8.4): sürüm etiketi, hata kaydı, WebKit düzeltmeleri, sebepsiz devre dışı düğmeler | kod + kayıt; kullanıcıya sürüm sorusu |
| 2a | Ekonomi önerisi: süre bütçesi, Hatıra, ikram fiyatları, Pati, ağaç ve dükkân maliyetleri (kopyada: `araclar/denge/index-v64-econ.html`) | sim tabloları |
| 2b | (paralel) Kedi/Bobby 3 yön sprite sayfası + kör test | `tasarim/v64-maket/` |
| **ONAY A** | Kullanıcıya soruları sor (aşağıda), görselleri ve tabloyu göster | rapor |
| 3 | Uygulama: 1) Hatıra + prestij gücü 2) ikram fiyat + hazırlık çubuğu 3) Pati + ağaç + dükkân + koşu içi alım 4) v53 göçü 5) kedi/Bobby/hakem bütün kareler 6) yeme/içme/yürüme sahneleri 7) final ekranı | her adım test + `surum.sh` |
| 4 | Tam test, sim, ekran görüntüleri, belgeler (`v64-tasarim.md`, `v64-fiyat-tablosu.md`, `v64-agac.md`, `CLAUDE.md`, `karar-gunlugu`) | |
| 5 | Kullanıcıya Türkçe son rapor (Bölüm 12) | |

### ONAY soruları (önerilen varsayılan **kalın**)
0. **Canlı site:** Dalı `main`'e almak için PR açayım mı? (Varsayılan yok — açıkça izin gerekir; yalnız sorulur.)
1. **Süre modeli:** **A — yeni coin 8 dk, tekrar 2,5 dk, toplam ~4,3 sa** / B — bugünkü ~6,5 sa.
2. **İkram fiyatı:** A — sonraki kataloğun ilk coini (12-01 kuralın) / **B — zaman bütçeli fiyat + hazırlık çubuğu** / C — 3 parçalı tarif.
3. **Ağaçtan koşu içinde satın alma:** **Evet** / Hayır.
4. **Dükkân açma ücreti kalksın, ilk prestijde kendiliğinden açılsın:** **Evet** / Hayır.
5. **Kedi/Bobby çizim yönü:** A rötuş / B chibi / **C doğal oran (renkler aynı)**.
6. **Final sonrası:** **Oyun biter + istatistik + yeniden başla (kozmetik korunur)** / Sonsuz koşu.
7. **Kestirme düğümü** (3. koşudan itibaren Katalog 1 bitmiş başlar): **Evet** / Hayır.

Kullanıcı "varsayılanlar olsun" derse kalın seçenekler uygulanır; 0. soru varsayılanla geçilmez.

---

## 12. RAPOR BİÇİMİ VE YASAKLAR

**Rapor (Türkçe, kısa başlıklar, önce sonuç):**
1. Hata avı sonucu: kullanıcının sürümü, bulunan/bulunamayan hatalar, eklenen kayıt araçları.
2. Ne değişti: her ONAY kalemi ve 2.1'deki her istek için "yapıldı / kısmen / yapılmadı" + kanıt (görüntü yolu).
3. Süre ve Pati tablosu: önce/sonra (Bölüm 3.5, 3.7 ↔ 4.1, 5.5).
4. Fiyat tablosu özeti ve dosya yolu.
5. Testler: konsol, smoke x/y, yeni kontroller, göç testi.
6. Kör test puanları.
7. Sapmalar ve bitirilemeyenler (açıkça).
8. Commit kimlikleri; yayın notu: değişiklikler `main`'e alınmadan canlı sitede görünmez.

**Yasaklar:** soluk renk; glow/neon/emoji; kulüp adı/arma; ekrana sticker; kayıt anahtarını/formatını bozmak; float para; `main`'e doğrudan kayıt; istenmeden PR; model adını repoya yazmak; testi gevşeterek geçirmek; yarım işi gizlemek; kullanıcının önceki kurallarını sormadan değiştirmek.
