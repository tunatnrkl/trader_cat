# v70 şartnamesi: olgun görünüm, yorulmayan müzik, piksel kedi, boss sireni

Tarih: 2026-12-06. Kaynak: kullanıcı mesajı (aşağıda özet). Bu belge uygulayıcı için yazıldı; her madde ölçülebilir kabul ölçütüyle biter.

Kullanıcının istekleri (kendi sözleriyle özet):
1. **Genel görünüm:** Biraz çocuksu olmuş. Ekrana bakınca 10 yaşındaki birinin değil, **orta-genç (yaklaşık 18–35)** kesimin ilgisini çekecek, daha ciddi bir görünüm olsun.
2. **Müzik:** Bir süre sonra kafa şişiriyor. Sakin bir beat olabilir ama **sürekli döngü olmasın**, bir süre sonra kafa tırmalamasın. Ayrıntıyı uygulayıcı ayarlasın.
3. **Kedi:** Sağ alttaki kedi çok yapay duruyor. Biraz daha piksel art olsun ama aşırı değil. **Üzerindeki hiçbir renk değişmesin.**
4. **Boss sireni:** Boss coinde ekranın tam orta üstüne yapışık, aşağı bakan bir uyarı alarmı olsun.
   - Büyük olması gerekmez; boss coinde olunduğunu gösteren bir ayrıntı yeter.
   - Işık kendi içinde dönsün ve bu görülsün.
   - Kediyle aynı piksel düzeyinde çizilsin.

---

## 0. Değişmezler
- **Ölçüler:**
  - Monitör küçülmez, masa büyümez (smoke: monitör 1048×778 ±%2).
  - Kedinin ekrandaki boyu ve yeri değişmez (±2 px). Yalnız çizim tekniği değişir.
- **Kayıt:**
  - Anahtar `trading-idle-save`, `v` = 53 kalır.
  - Yeni ayar alanları `loadSave`'de varsayılanla yüklenir; eski kayıt açılmalı.
- **Denge:** Para BigInt. Ekonomi, sim ve denge tabloları değişmez; bu iş yalnız görsel ve ses.
- **Renk ve CSS:**
  - Soluk renk yasak (v62 kuralı). "Ciddi" = soluk değil.
  - Neon, glow ve emoji yok.
  - Yeni CSS'te `!important` yok. Eski bir `!important` kuralını kaldırmak gerekiyorsa kaldırılır, yerine `!important`'sız kural yazılır.
- **Metin:** Yeni metin Türkçe + `I18N.en`, gösterimde `L()`.
- **Hareket:**
  - "Animasyonları azalt" (`S.set.rm`) açıkken her bölümdeki **RM** satırı geçerlidir.
  - v69 fizik ve animasyonları (Bornoz, Koşu Yeleği, tepkiler, askı) bozulmaz; smoke'taki v69 kontrolleri geçmeye devam eder.

---

## 1. Özet

| # | İş | Ayrıntı | Bölüm |
|---|---|---|---|
| 1 | Olgun görünüm: tipografi, köşe, renk hiyerarşisi, hareket dili, oyuncaksı öğelerin sadeleşmesi | ayrıntılı | §2 |
| 2 | Müzik: üretken, bölümlü, araları sessiz, döngüsüz; boss'ta gerilim ama hızlanma yok | çok ayrıntılı | §3 |
| 3 | Kedi: aynı palet, daha belirgin piksel (48×48 sanat ızgarası, 4 px), elle yerleştirilmiş kümeler | ayrıntılı | §4 |
| 4 | Boss sireni: ekranın üst ortasına asılı, aşağı bakan, içinde dönen yansıtıcı | ayrıntılı | §5 |

Uygulama sırası §7'de. Her adım ayrı kayıt; smoke geçmeden kaydedilmez.

---

## 2. Olgun görünüm ("orta-genç" hedef kitle)

### 2.1 Tanım
Hedef his: **"Gece yarısı, iyi kurulmuş bir masa başı + trading terminali; yanında bir kedi."** Rahat ama ciddi, oyuncak değil araç.
Referans tarz kelimeleri: terminal, cihaz, enstrüman paneli, sakin karanlık oda. **Kaçınılacaklar:** şeker renkler, zıplayan düğmeler, kalın oyuncak kontur, şişkin yuvarlak her şey, büyük yazı ünlemleri.

Mevcut "çocuksu" görünen öğeler (uygulayıcı ekran görüntüsüyle doğrular):
- Kocaman, çok yuvarlak altın düğmeler.
- 800–900 ağırlıklı kalın yazı her yerde.
- Büyük "New" etiketleri.
- Konuşma balonları.
- Zıplayan girişler (`cubic-bezier(.3,1.4,…)` aşımı).
- Her şeyin aynı parlaklıkta olması (hiyerarşi yok).
- Karikatür ay.

### 2.2 Tipografi
- **Gövde:** Inter (gömülü), ağırlık 500. Başlıklar 600, en önemli tek sayı (bakiye) 700. **800/900 kullanılmaz** (bakiye dahil en çok 700).
- **Etiketler:** küçük kategori etiketleri BÜYÜK HARF, 11–12 px, harf aralığı `.06em`, ikincil renk. Örnekler: "SONRAKİ HEDEF", "YÜKSELTMELER", "KATALOG 1".
- **Sayılar:**
  - Para, yüzde ve fiyatlarda `font-variant-numeric: tabular-nums`; sayılar zıplamaz.
  - Monitördeki piksel sayı yazı tipi (`TIDig`) yalnız monitör içinde kalır. Paneller Inter kullanır.
- **Boyutlar:** başlık 18–20 px (bugün 24+ olanlar küçülür), kart başlığı 15–16, alt satır 12–13. Bakiye 36–40 px (bugün ~48).
- **Kabul:** 1920×1080'de panellerde 800+ ağırlıklı metin sayısı 0. Smoke ekler: `getComputedStyle(e).fontWeight >= 800` olan görünür metin yok (monitör dışı).

### 2.3 Şekil ve kontur
- **Köşe yarıçapı:**
  - Belirteç `--r`: kart 10 px, düğme 8 px, çip 6 px, büyük panel 12 px.
  - Bugün 16–24 px olan yerler küçülür. Hap (99px) yalnız durum çiplerinde.
- **Kontur ve gölge:**
  - 1 px, iç kenar `rgba(255,255,255,.06)` (üst) + dış koyu kenar.
  - Kalın 3 px "oyuncak" kontur ve ofset gölge (`0 4px 0`) kalkar. Yerine yumuşak, düşük opaklıkta tek gölge gelir: `0 6px 18px rgba(2,5,24,.35)`.
- **Düğme türleri:**
  - **Birincil:** dolu altın `#FFB627`, metin koyu lacivert.
  - **İkincil:** çerçeveli (1 px altın %60), arka plan saydam.
  - **Üçüncül:** yalnız metin.
  - Ekranda aynı anda en çok **bir** dolu birincil düğme bulunur (örn. Analiz "Al"). Diğer "Al" düğmeleri, alınabilir olsa da ikincil görünür; fare üstüne gelince dolar.
- **Kabul:** smoke, görünür `button` elemanlarında `border-radius` ≤ 12 px (çipler hariç) ve aynı anda en çok 1 birincil (`.pri70`) düğme olduğunu ölçer.

### 2.4 Renk hiyerarşisi (soluk yok, ama her şey aynı parlaklıkta da değil)
- Paletin kendisi korunur: oda `#0F1745`, altın `#FFB627`, yeşil `#1FCB8F`, kırmızı `#FF5A6A`, Pati `#C08BFF`.
- **Kullanım oranı:** yüzeylerin %85'i lacivert tonları (3 kademe), %10 metin, %5 vurgu (altın/yeşil/kırmızı). Altın yalnız birincil eylem, bakiye simgesi ve seçili sekme alt çizgisinde.
- **Seçili sekme:** dolu altın hap yerine **altın 2 px alt çizgi + beyaz metin**. Seçili olmayan sekme ikincil metin.
- **Katalog başlıkları (sol liste):**
  - Katalog rengi yalnız sol kenarda 3 px şerit ve küçük nokta olarak görünür.
  - Başlık zemini lacivert yüzeydir; bugünkü tamamen dolu renkli başlık kalkar.
  - Kullanıcı ONAY 1'de "dolu kalsın" derse eski hâl korunur.
- **Metin renkleri:** birincil `#EEF1FA`, ikincil `#A9B3D1`, üçüncül `#7682A8`. Hepsi koyu zeminde WCAG AA (≥ 4,5:1) geçer; soluk sayılmaz.
- **Kabul:** smoke, 6 örnek metin/zemin çiftinde kontrast ≥ 4,5 olduğunu ölçer.

### 2.5 Hareket dili
- Aşımlı (overshoot) yay eğrileri kalkar. Girişler `cubic-bezier(.2,.7,.2,1)`, 160–220 ms. Çıkışlar 120 ms.
- Sayı değişimi: zıplama yok; 300 ms sayma + değişen basamakta 1 kerelik renk vurgusu (yeşil/kırmızı, 600 ms'de normale döner).
- Bildirim kartları sağ üstten 8 px kayarak girer, ölçek animasyonu yok.
- Fizik (v69) ve hayvan animasyonları **olduğu gibi kalır**; yalnız arayüz hareketleri değişir.
- **RM:** tüm geçişler 0 ms opaklık değişimi.

### 2.6 Oyuncaksı öğelerin sadeleşmesi
- **Konuşma balonları:**
  - Kedi ve Bobby balonları kalır; şekil sadeleşir: kuyruğu 6 px üçgen, yarıçap 8, 13 px yazı, ağırlık 600.
  - Ünlem sayısı en çok 1 ("Hey!" kalır, "!!" yok).
- **"Yeni" etiketleri:** küçük çip olur (11 px, büyük harf "YENİ", altın çerçeve).
- **Monitör altındaki LED ve ay:** ay piksel çizimi kalır ama renk sıcaklığı düşer (`#E8E4D8`, kenar yumuşatma yok). Ay boyutu %20 küçülür.
- **Tamir düğmesi ve "$X gerekli" yazısı:** terminal dili. "ONARIM GEREKLİ" etiketi + altında "$4 · Onar" ikincil düğme (bakiye yeterse birincil).
- Emoji zaten yok; ikonlar tek renk çizgi ikon (1,75 px çizgi) olarak birleştirilir.

### 2.7 Neler değişmez
- Oda sahnesi, masa, lamba, monitör kasası, pencere, kedi/Bobby'nin yeri.
- Monitör içindeki grafik (v65 düzgün geçiş) ve piksel sayı yazısı.
- Tüm ölçüler (v68 ölçü testi).

### 2.8 Kabul (görünüm)
- 1920×1080 ve telefon yatayı için önce/sonra ekran seti: `docs/tasarim/v70-ekran/`.
- TR/EN'de taşma yok (smoke).
- §2.2–2.4'teki üç ölçüm smoke'a eklenir.

---

## 3. Müzik: yorulmayan, döngüsüz, sakin

### 3.1 Bugünkü sorun (kod okundu)
- **Döngü:** `musTick`: 82 BPM, 16 ölçülük sabit form (A A B A), her ~47 sn'de **aynı akor dizisi** baştan başlıyor.
- **Arpej:** her sekizlikte, eşit ses düzeyinde, hiç durmadan çalıyor. Tekrarlayan yüksek tını yorgunluğun ana kaynağı.
- **Boss:** `musFast()` boss'ta 160 BPM'e çıkıyor, kare dalga bas + hi-hat gürültüsü ekliyor. Uzun boss coinlerinde en rahatsız edici bölüm bu.
- **Sessizlik:** hiç yok. Ses ayarı tek (aç/kapa).

### 3.2 Hedef his
**Gece lo-fi / ambient:**
- Yumuşak Rhodes benzeri akorlar, derin ama yuvarlak bas, fırçalı/yumuşak davul.
- Arada uzun nefesler; kulağın "dikkatini" çekmeyen, arka planda kalan.
- Saatlerce açık kalabilmeli.

### 3.3 Yapı: oturum → bölüm → ölçü
- **Oturum:** müzik açıldığında başlar. Şu iki durum dönüşümlüdür:
  - **Çalma (set):** 2–4 dakika (rastgele 120–240 sn).
  - **Ara:** 40–90 sn tam sessizlik.
  - İlk set oyunun açılışından 3 sn sonra başlar. Ara sırasında yalnız oda sesi yoktur, tam sessizlik.
- **Set içi bölümler:** her set 3–5 bölümden oluşur. Bölüm uzunluğu 8 ya da 12 ölçü. Bölüm türleri:

  | Tür | Katmanlar | Ses düzeyi |
  |---|---|---|
  | Giriş | yalnız pad + bas | %60 |
  | Akış | pad + bas + davul + seyrek melodi | %100 |
  | Seyrek | pad + tek tük nota, davul yok | %70 |
  | Çıkış | pad + bas, son ölçüde yavaş sönme | %100 → 0 |

  Her set Giriş ile başlar, Çıkış ile biter. Arada Akış/Seyrek sırası rastgeledir ama **iki Akış art arda gelmez**.
- **Tempo:** set başına 72–84 BPM arası rastgele seçilir ve set içinde sabit kalır. Boss'ta da tempo **artmaz** (§3.6).
- **Ton:** her set 4 tondan biriyle başlar: F, D, A♭ majör ya da C minör. Bir sonraki set **aynı tonda başlayamaz**.

### 3.4 Döngüsüzlük kuralları (ölçülür)
- **Akor havuzu:** her ton için en az 6 farklı 4'lü dizi. Örnek F majörde:
  - Fmaj7–Dm9–B♭maj7–C7sus
  - Dm7–Gm7–B♭maj9–Fmaj7
  - B♭maj7–Am7–Gm7–C9sus
  - … (uygulayıcı tamamlar; caz-lo-fi uyumu, sert gerilim yok).
  - Seçim tohumlu `rngM()` ile yapılır. Aynı dizi bir sette en çok 2 kez çalınır, art arda asla.
- **Melodi:**
  - Notalar ton pentatoniğinden.
  - Ölçü başına en çok 3 nota; %40 olasılıkla o ölçüde hiç nota yok.
  - 2 ölçülük motif üretilir, en çok 2 kez tekrarlanır, sonra 1–2 nota değiştirilir (çeşitleme).
  - **Aynı 4 ölçülük melodi parçası bir sette 2'den fazla geçmez.** Test: ölçü başına nota dizisinin özeti (hash) tutulur.
- **Arpej:** kalkar. Yerine akor değişiminde **tek** yumuşak "strum" gelir: notalar 25 ms arayla, aşağıdan yukarı. Ölçü ortasında %30 olasılıkla 2 notalık yankı.
- **Davul (yalnız Akış):**
  - Kick 1 ve 3'te; snare yerine fırçalı gürültü 2 ve 4'te (bant geçiren 1,2 kHz, kısa).
  - Hi-hat yok, yerine %50 olasılıkla 8'liklerde çok kısık "shaker" (−30 dB).
  - Her 4 ölçüde bir küçük doldurma (fill) ya da **bir ölçü davulsuz** (nefes).
- **Kedi ve köpek sesleri:** miyav/havlama müzikten çıkar. Müzik içinde hayvan sesi yok; efektler ayrı kalır.

### 3.5 Ses tasarımı (kafa tırmalamayı önleyen teknik kurallar)
- **Ana zincir:**

  ```
  MUS.out → lowpass 3,2 kHz (Q 0,5) → hafif kompresör
  (DynamicsCompressor: eşik −24 dB, oran 3, attack 20 ms, release 250 ms)
  → ana ses düzeyi
  ```

  - 4 kHz üstünde enerji olmaz (cızırtı ve tiz yorgunluk kesilir).
  - **Kare dalga ve testere dişi kullanılmaz** (boss dahil). Tınılar: sine, triangle ve 2–3 harmonikli `PeriodicWave` ("ılık" elektrik piyano).
- **Pad:**
  - İki osilatör ±6 cent ayrık.
  - Saldırı 600 ms, bırakma 1,5 sn.
  - Düşük geçiren filtre 900 Hz ile 1400 Hz arasında 20 sn'lik çok yavaş LFO'yla gezer; nefes alır, durağan değildir.
- **Bas:** sine + %15 triangle. 1 ve 3'te, nota süresinin %80'i.
- **Yankı:** basit gecikme (380 ms, geri besleme 0,25, ıslak %18). Yalnız melodi ve strum. Davul kuru.
- **Ses düzeyi:**
  - Varsayılan ana ses düzeyi bugünkü `.22` yerine `.14`.
  - Yeni ayar "Müzik sesi": 4 kademe (%25 / %50 / %75 / %100), varsayılan %50.
  - Efekt sesleri müzikten bağımsız.
- **Sayfa gizlenince:** `document.hidden` iken müzik 400 ms'de söner ve zamanlayıcı durur. Geri gelince yeni bölümden başlar (yarım ölçüden değil).

### 3.6 Boss coinde müzik
- **Tempo ve davul:** tempo aynı kalır. Davul yarım zamana geçer (kick yalnız 1'de).
- **Gerilim:**
  - Akorlar ton içinde minöre kayar (örn. F → Fm9–D♭maj7–B♭m9–C7♭9).
  - Bas oktav altına iner.
  - Her 2 ölçüde bir çok kısık, düşük (55 Hz) "nabız" vuruşu eklenir.
- **Siren sesi yok.** Görsel siren yeterli; ses yalnız boss coine **girerken bir kez** kısa, yumuşak iki notalık uyarı çalar (efekt sesi, "Ses efektleri" ayarına bağlı, −18 dB).
- **Süre:** boss gerilim katmanı en çok 90 sn sürer. Sonra normal bölüm yapısına (Seyrek) döner; oyuncu boss'ta uzun kalsa da müzik daralmaz.
- Boss çıkışında set kaldığı yerden normal tonda devam eder.

### 3.7 Ayarlar
Ayarlar → Oyun sekmesinde:
- **"Müzik"** (aç/kapa, var).
- **"Müzik sesi"** (yeni, 4 kademe, `S.set.mvol`, varsayılan 2 = %50).
- **"Müzik araları"** (yeni, `S.set.mgap`, varsayılan açık). Kapalıyken setler arası sessizlik 8 sn'ye iner; döngüsüzlük kuralları yine geçerli.

### 3.8 Kabul (müzik), ölçüm ile
- **Ölçüm yöntemi:** `OfflineAudioContext` ile 20 dakikalık müzik tohumla (seed 7) çevrimdışı işlenir. Test aracı: `araclar/qa/muzik70.js`; smoke'tan çağrılır, QUICK'te atlanır.
- **Ölçütler:**
  - Toplam sessizlik oranı %20–%35 (−60 dBFS altı pencereler).
  - En uzun kesintisiz çalma ≤ 4 dk 10 sn.
  - 4 kHz üstü enerji toplamın %3'ünden az.
  - Tepe −3 dBFS'nin altında. Ortalama RMS bugünkünden en az 4 dB daha düşük.
  - Aynı 4 ölçülük melodi özeti bir sette ≤ 2 kez; iki ardışık set aynı tonda değil.
  - Boss kipinde tempo değişmiyor, kare/testere osilatörü oluşturulmuyor (`createOscillator` sarmalanıp `type` kaydedilir).
- **Konsol:** temiz. Müzik kapalıyken hiç `AudioContext` düğümü oluşturulmaz.

---

## 4. Kedi: daha piksel, aynı renkler

### 4.1 Sorun
`catGrid3` 64×64 ızgarada elipslerle (`L.ell`) oluşturuluyor; 3 px'lik sanat pikseliyle çiziliyor.
- **Pürüzsüz eğriler:** sonuç yumuşak, neredeyse vektör gibi; "yapay" görünüyor.
- **Gölgeleme:** otomatik ve her yerde eşit.
- **Pikseller:** sahnedeki diğer piksel nesnelerle (mama paketi, lamba, katalog) karşılaştırıldığında tek tek seçilmiyor.

### 4.2 Hedef
- **Izgara:** 48×48 sanat ızgarası.
  - Sanat pikseli 4 sahne px. Ekranda yine 192×192 sahne px; boy ve yer değişmez.
  - Telefonda `apx3` kuralı aynen geçerli; tam sayı cihaz pikseline yuvarlanır, kenar yumuşatma yok.
- **"Aşırı değil" sınırı:**
  - 32×32 ya da daha kaba **yapılmaz**.
  - Yüz ifadesi (göz, burun, bıyık) okunur kalır.
  - Göz en az 3×3 sanat pikseli.
- **Elle yerleştirme:**
  - Ana poz (oturuş) satır dizisi olarak elle yazılır (`CAT70_BASE`, 48 satır × 48 karakter, malzeme harfleri).
  - Elips üretimi yalnız kuyruk ucu gibi hareketli parçalarda kalabilir, o da tek tek kontrol edilir.
  - Tek piksel "kirli" geçişler (jaggies) temizlenir: eğrilerde merdiven adımları 1-2-3 düzeninde.

### 4.3 Renk kuralı (kullanıcı: "hiçbir rengi bozmadan")
- **Yalnız mevcut palet:** `KEDI_PALET`'teki 15 renk kullanılır. **Yeni renk eklenmez, hiçbir hex değişmez.**
- **Gölgeleme:** her malzeme `MAT3`'teki 3 tonla (açık/orta/koyu) gölgelenir. Işık sol üstten (oda lambası) gelir.
  - Açık ton sol-üst kenarda 1–2 piksel bant.
  - Koyu ton sağ-alt kenarda 1–2 piksel bant.
  - Kalan alan orta ton.
  - "Yastık gölgelemesi" (her kenarı koyu) yasak.
- **Kontur (seçici, `V63.OLM='sel'`):** malzemenin koyu tonu kullanılır. Sahneye bakan alt/sağ kenar `#0A0F2E`. Kulak içi pembe `#D98F8F`, burun `#FF8A8D`.
- **Göz:** `#8ECBF2` / `#4AA3E0`, bebek `#1A1420`, 1 piksel `#FFFFFF` parıltı.
- **Tabby çizgileri:** `#5A3724`, 2 piksel kalınlıkta kümeler; tek piksel serpme yok.
- **Kabul:** smoke'taki sprite paleti denetimi (`paletDenetim3`) aynen geçer. Ek kontrol: kedi canvas'ındaki tüm renkler `KEDI_PALET` alt kümesi, renk sayısı ≥ 12 (zenginlik kaybolmasın).

### 4.4 Animasyon ve kıyafet uyumu
Tüm seçenekler 48 ızgarada yeniden çizilir:
- `eat`, `look`, `wide`, `reach`, `groom 1–4`, `puff`, `yawn`, `lick`, `wet`, `blink`, `tail 0–3`.
- v69 tepkileri ve Bornoz yalanma tablosu (`groomPose69`) zamanlamaları değişmez.

Kıyafetlerin (`catOutfit3`, `kbornoz`, kedi formaları `kit`, şapka/fular/papyon aksesuarları) taşınması:
- **Yöntem (varsayılan):**
  - 64 ızgara koordinatları `q = Math.round(x*0.75)` ile 48'e taşınır.
  - Ardından her kıyafet 2× büyütülmüş önizlemede tek tek gözle düzeltilir.
- **Liste:** düzeltilen kıyafetler `docs/tasarim/v70-tasarim.md`'de yazılır.
- **Ekran seti:** her kıyafetle bir ekran görüntüsü: `v70-ekran/kedi-kiyafet-*.png`.

Bobby bu sürümde değişmez (kullanıcı yalnız kediyi istedi). ONAY 3'e bakın.

### 4.5 Kabul (kedi)
- Ekranda kedi kutusu ±2 px aynı.
- Smoke'taki sprite ölçek denetimi ve v69 kedi testleri geçer:
  - çarpma `carp`,
  - yalanma 2,4 sn ±0,1,
  - göz izleme.
- Önce/sonra yan yana: `v70-ekran/kedi-once-sonra.png` (4× büyütme, `image-rendering: pixelated`).

---

## 5. Boss sireni (aşağı bakan, içinde dönen ışık)

### 5.1 Yer ve bağlam
- `#screen` (monitör ekranı) **üst kenarının tam ortasına** yapışık. Yatay merkez ±1 px.
- Ters asılı tavan lambası gibi:
  - Taban (bağlantı plakası) ekran üst kenarına değer.
  - Kubbe aşağı bakar.
- Monitör çerçevesinin üstünde değil, **ekranın içinde**, grafiğin üstünde durur. Grafik ve "SÖYLENTİ" haber çubuğu (`#news`) ile çakışmaz; haber çubuğu varsa siren onun altında değil, üstündedir (z sırası). Haber çubuğu sirenin altına 2 px boşlukla kayar.
- Eski siren (`sirenGrid2`, `#siren`) v62'de CSS ile gizlenmişti (`#siren,#siren.on{display:none!important}`). Bu kural kaldırılır, yeni çizim aynı `#siren` canvas'ını ve `sirenSet(bo)` çağrısını kullanır.

### 5.2 Boy ve piksel düzeyi
- **Kediyle aynı piksel düzeyi:** sanat pikseli 4 sahne px. Telefonda `apx3` kuralı.
- **Izgara:** 14×11 sanat pikseli → 56×44 sahne px. "Büyük olmasına gerek yok."
- **Parçalar (yukarıdan aşağı):**
  1. **Bağlantı plakası:** 10×2, koyu metal `#3A4254`, üstte 1 piksel `#5A6478`. Ekran kenarına iki vida (1 piksel `#8A94A8`).
  2. **Boyun:** 6×1 `#5A6478`.
  3. **Kubbe:** 12×7 yarım elips; **aşağı doğru** yuvarlanır. Kırmızı cam 3 ton: `#FF6A6A` / `#D33A3A` / `#8A1F1F` (mevcut `MAT.R2`). Kontur `#1A1420` (kedinin göz bebeği rengi, aynı palet ailesi).
  4. **İç yansıtıcı:** kubbenin içinde, 2×3 piksel parlak dilim `#FFD0C0` + 1 piksel `#FFFFFF`.
- **Elle yerleştirme:** kedi gibi satır dizisi olarak elle yazılır (`SIREN70`); 8 kare.

### 5.3 Dönen ışık (8 kare)
- **Dönme:** yansıtıcı dilim kubbenin içinde soldan sağa, arkadan öne doğru döner. 8 kare × 110 ms = 0,88 sn'de bir tur.
  - Kare 0–3: dilim soldan merkeze ve sağa kayar. Kubbenin o tarafı bir ton açılır (orta ton → açık ton).
  - Kare 4–7: dilim arkaya geçer. Görünür parlaklık düşer (dilim 1×2, `#FF6A6A`); kubbenin karşı kenarı koyulaşır.
- **Dış ışın:** kubbenin hemen altında **ekran zemini üzerinde** 3 piksel uzunluğunda kısa kırmızı ışın çizgisi (`#FF8A8D`), yalnız dilimin önde olduğu karelerde (1–2 ve 5–6), sola/sağa eğik.
  - Glow ve bulanıklık yok; yalnız piksel çizgi.
  - Işın ekran dışına taşmaz.
- **Kesiklik:** ritim kesik (adım adım, `steps`); yumuşak geçiş yok. Piksel dili korunur.

### 5.4 Giriş, çıkış, sessiz an
- **Boss'a geçiş:**
  - Siren 180 ms'de yukarıdan 6 sahne px aşağı kayarak iner (aşımsız).
  - Bir tur hızlı döner (60 ms/kare), sonra normal hıza (110 ms) geçer.
- **Boss'tan çıkış:** dönme durur, kubbe koyu tona (kapalı) geçer, 160 ms'de yukarı çekilip kaybolur.
- **Duraklatma:** oyun duraklatılmışken (`PAUSED`) ya da sekme gizliyken dönme durur.
- **Kart sayısı:** boss kart listesinde (`.tk.boss`) bugünkü yumuşak işaret aynen kalır. Siren tek ek uyarıdır; ekran kenarı yanıp sönmez.
- **RM:** dönme yok. Kubbe sabit yanık (açık ton + yansıtıcı ortada). Giriş/çıkış yalnız opaklık.

### 5.5 Kabul (siren)
- Boss coinde `#siren` görünür.
  - Ekran üst kenarına bitişik (≤ 1 px) ve yatay ortada (±1 px).
  - Boy 56×44 sahne px ±2.
- Boss olmayan coinde gizli.
- 1 sn içinde en az 8 farklı kare çizilir. Smoke canvas özetini örnekler.
- RM'de tek kare.
- Renkler yalnız: `MAT.R2`, `MAT.S2`, `#FFD0C0`, `#FFFFFF`, `#FF8A8D`, `#1A1420`.
- Telefon yatayında monitör içinde taşmaz; haber çubuğuyla çakışmaz.

---

## 6. Ekran görüntüleri ve belge
- **Ekran seti** `docs/tasarim/v70-ekran/`:
  - 1920×1080: ana ekran, boss coin (siren kare 0 ve kare 2), ayarlar (müzik sesi), Prestij Merkezi.
  - Telefon yatayı: ana ekran ve boss.
  - Kedi önce/sonra.
- **Belge** `docs/tasarim/v70-tasarim.md`:
  - Uygulanan belirteçler (`--r`, metin renkleri, `.pri70`).
  - Müzik parametre tablosu.
  - Kedi/kıyafet düzeltme listesi.
  - Sapmalar.
- **Ek güncellemeler:** CLAUDE.md v70 satırı, `docs/kod-haritasi.md` v70 bölümü, `ofis/karar-gunlugu.md`.

## 7. Uygulama sırası (her adım ayrı kayıt, smoke geçmeden kaydetme)
1. **Müzik** (§3) + `araclar/qa/muzik70.js` + yeni ayarlar. En çok şikâyet bu, önce gelir.
2. **Boss sireni** (§5).
3. **Kedi** 48×48 yeniden çizim + kıyafet taşıma (§4).
4. **Olgun görünüm** (§2): önce belirteçler (tipografi, köşe, renk), sonra bileşenler (sekmeler, düğmeler, katalog başlıkları, balonlar), en son hareket dili.
5. **Telefon + TR/EN + RM** turu, ekran seti, belgeler.

## 8. ONAY soruları (varsayılanla ilerlenir)
1. **Sol listedeki katalog başlıkları:** dolu renkli başlıklar sadeleşsin mi (renk yalnız sol şerit)? Varsayılan: **evet, sadeleşir.**
2. **Müzik araları:** setler arası 40–90 sn sessizlik varsayılan olarak açık mı? Varsayılan: **açık** (ayardan kapatılabilir).
3. **Bobby de aynı piksel düzeyine geçsin mi?** Varsayılan: **hayır, bu sürümde yalnız kedi.** Kedi ile Bobby arasındaki fark ekranda göze batarsa v71'de Bobby.
4. **Boss'a girerken tek seferlik kısa uyarı sesi:** Varsayılan: **açık** ("Ses efektleri" kapalıysa çalmaz).
5. **Bakiye yazısı 48 → 38 px küçülsün mü?** Varsayılan: **evet.**

## 9. Kabul (genel)
- Smoke tamamı geçer (yeni kontroller dahil), konsol temiz, eski kayıt açılır.
- Monitör 1048×778, masa ve kedi kutusu aynı.
- TR/EN ve telefon yatayında taşma yok.
- 20 dk müzik ölçümü §3.8'i sağlar; boss'ta tempo sabit, tiz enerji düşük.
- Kedi yalnız eski paletteki renklerle, daha belirgin piksellerle çizili; tüm animasyonlar ve kıyafetler yerinde.
- Boss coinde ekranın üst ortasında, aşağı bakan, içinde dönen ışıklı küçük siren görünür; boss dışında görünmez.
