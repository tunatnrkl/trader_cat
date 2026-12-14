# v73 şartnamesi: gümüş metal arayüz, Mağaza sağa döner, pahalı yükseltmeler, kıvırcık kedi, hava durumlu pencere, metal Prestij Merkezi

> Kullanıcı (2026-12-10) isteği, maddeler aynen korunarak düzenlendi. Uygulama "uygula" denince bu belgeye göre yapılır.
> Sürüm etiketi v73, CSS `<style id="v73">`, JS "v73 BAŞLA … v73 SON", belge `docs/tasarim/v73-tasarim.md`, ekranlar `docs/tasarim/v73-ekran/`.

---

## 0. Kapsam ve değişmezler

**Değişecek (kullanıcı maddeleri, §1–§12):**
1. Bilgisayar kasası koyu gümüş **#9A9A9A**.
2. Mağaza eskisi gibi **sağda**, Yükseltmeler ile aynı panelde. Soldaki Mağaza sekmesi kalkar.
3. Coin yükseltmelerinin fiyatı artar: Analiz ve Volatilite daha çok, Kaldıraç daha az.
4. Analiz simgesi yalnız büyüteç. Bütün simgeler biraz küçülür.
5. Kedi daha tüylü ve pofuduk, kıvırcık tüylü.
6. Bobby'nin altındaki "Aç / Tok" yazıları kalkar.
7. Kedi beslenirken çıkan süre çubuğu düz bir çizgi olarak dolar.
8. Oda penceresi sağa, kedinin arkasına geçer; sağdaki panele değmez.
9. Sol ve sağ panel: gümüş metal **tek parça**, içe göçmeli oyuklar. Renkler §1.
10. Aynı tasarım Mağaza sayfası, sol üstteki para kutusu ve monitör içindeki sarı düğmeler için de geçerli.
11. Pencerede hava durumu ve gün saati 5 dakikada bir değişir; gün batımı geçişi var, nadiren fırtına çıkar.
12. Prestij Merkezi: Pati Ağacı ve Pati Dükkânı aynı metal renklerde (arka plan hariç). Tüccar / Otomasyon / Kasa **tek kutuda**. Dükkânda "Aynada dene" kalkar.
13. Hata: forma satın alınınca görsel bozuluyor ve büyüyor.
14. Hakeme tıklanınca "Sarı-Kırmızı takım penaltı kazandı" yazar.

**Değişmeyecek:**
- Kayıt anahtarı `trading-idle-save`, sürüm 53. **Yeni kayıt alanı yok.** Hava durumu zamana bağlı hesaplanır, kaydedilmez.
- Monitör 1048×778 ekran, kasa ölçüsü, masa ölçüsü (kullanıcı kuralı: monitör küçülmez, masa büyümez).
- Sol/sağ panel genişliği (238 sahne birimi) ve v72 düzeni: alt alta hep açık katalog tepsileri, başlık tıklanmaz, açılmamış katalog görünmez, ikram tepside en altta.
- İşlem formülü, para BigInt, Pati fiyatları.
- Kurallar: yeni CSS'te `!important` yok, soluk renk / glow / neon / emoji yok, yeni metin TR + `I18N.en`, smoke geçmeden kayıt yok.

---

## 1. Renk belirteçleri (tek kaynak)

Kullanıcının verdiği renkler. Hepsi metal görünümde: fırça izi (`--brush71` / `--grain71`), yansıma bandı (`--sheen71`), pah. Düz boya değil.

| Belirteç | Değer | Kullanım |
|---|---|---|
| `--m73-case` | **#9A9A9A** | Bilgisayar kasası (koyu gümüş) |
| `--m73-plate` | **#ABB1BB** ⚠ | Sol/sağ panel, para kutusu, Mağaza, Prestij kutuları: dış gümüş metal |
| `--m73-well` | **#2E3D49** | İçe göçmeli (gölgeli) yerler: sekme oluğu, katalog oluğu, liste zemini, para ekranı |
| `--m73-card` | **#57636D** | Coin adının yazdığı dikdörtgen (coin kartı), Mağaza kartı, ağaç düğümü |
| `--m73-ink` | **#FFE1AD** | Paneller üzerindeki yazılar, coin simge rengi, simge kutularının içi |

⚠ Kullanıcı "#ABB1B" yazdı (5 hane, geçersiz). **#ABB1BB** (soğuk gümüş) varsayıldı. Uygulamadan önce kullanıcıya bir kez sorulur; cevap yoksa #ABB1BB kalır.

Türetilen tonlar (metal için, aynı renk ailesinde, soluk değil):
- `--m73-plate-hi` = plate %18 beyaz karışım (üst kenar ışığı)
- `--m73-plate-lo` = plate %35 #2E3D49 karışım (alt kenar, pah gölgesi)
- `--m73-card-hi` = card %12 beyaz karışım; `--m73-card-on` = card %20 #FFE1AD karışım (seçili kart)

**Kontrast (smoke ölçer):**
- #FFE1AD üstünde #57636D ≈ 4,9:1
- #FFE1AD üstünde #2E3D49 ≈ 8,8:1

Gümüş plate (#ABB1BB) üstüne #FFE1AD yazı **okunmaz** (≈1,7:1). Bu yüzden plate üstünde yazı ya bir `--m73-well` oyuğuna (kazınmış etiket) konur ya da koyu #2E3D49 ile kazınır. "Yazılar #FFE1AD" kuralı oyuk ve kart üstündeki bütün yazılara uygulanır.

---

## 2. Bilgisayar kasası #9A9A9A (madde 1)

- `--mon-face-*` belirteçleri (v63/v65/v71) temadan bağımsız **koyu gümüş** olur: ana ton #9A9A9A, üst ışık #B4B4B4, alt pah #6E6E6E. Fırça izi ve yansıma (v71c) korunur.
- Tema rengi artık kasayı boyamaz. Tema yalnız odayı ve vurguları etkiler. Pati Dükkânı'ndaki tema seçenekleri kayıtta kalır; kart açıklaması "oda rengi" olarak güncellenir.
- Oda kontrastı ≥ 2:1 (oda #0F1745 / #9A9A9A ≈ 6:1; smoke v71 temalar testi uyarlanır).
- Model plakası, vidalar, çene ızgarası aynen kalır; renkleri gümüşe uyar.

## 3. Monitör içindeki sarı düğmeler (madde 10)

- "Başlat", kaldıraç seçici, onarım düğmesi ve `.pri70` birincil düğme artık altın sarı (#FFB627) değil.
- Yeni birincil düğme: zemin `--m73-card` (#57636D) metal, yazı `--m73-ink` (#FFE1AD), 1 px üst ışık, alt pah. Basılınca içe göçer.
- İkincil düğme: zemin `--m73-well`, yazı #FFE1AD.
- Ekranda en çok bir birincil düğme kuralı (`pri70`) korunur.
- Grafik renkleri (yeşil/kırmızı kâr-zarar) değişmez.

## 4. Sol ve sağ panel: tek parça gümüş metal (madde 9, 10)

**Tek parça hissi:**
- `#left` ve `#right` dış gövdesi `--m73-plate` gümüş metal bir levha.
- Ayrı ayrı kutu görünümü (her panelin kendi çerçevesi, vidalı ayrı plakalar) kalkar.
- Sekmeler, katalog tepsileri ve listeler bu levhanın **içine oyulmuş** gibi durur: `--m73-well` zemin, iç gölge `inset 0 2px 3px rgba(0,0,0,.45)`, alt kenar ince ışık.
- Vidalar yalnız levhanın 4 köşesinde.

**Sol panel:**
- Para kutusu (sol üst, `#cashp`) aynı levhanın üst parçası. Bakiye yazısı `--m73-well` gömme ekran içinde, #FFE1AD.
- Sekme oluğu kalkar (madde 2: yalnız Coinler). Yerine kazınmış başlık "Coinler", oyuk içinde #FFE1AD, tıklanmaz.
- Katalog tepsileri (v72) korunur ama **renkleri değişir**:
  - tepsi oluğu `--m73-well`
  - coin kartı `--m73-card`
  - yazılar #FFE1AD
- v72 katalog renkleri (pirinç/turkuaz/mor/pembe) yalnız **küçük bir vurgu** olarak kalır: başlıktaki 8×8 simge ve kartın soldaki 3 px seçili dili.
- Coin simgesi (`coin62`): disk zemini `--m73-well`, glif #FFE1AD.
- Fiyat #FFE1AD, yetersiz parada #FF8A95.
- Seviye çubuğu: boş kısım `--m73-well`, dolu kısım #FFE1AD.
- Boss kartı kırmızı çizgi + BOSS çipi aynen.

**Sağ panel (Yükseltmeler + Mağaza, madde 2):**
- Aynı levha. Üstte kazınmış "Yükseltmeler" başlığı ve 3 kart (Analiz, Volatilite, Kaldıraç).
- Altında kazınmış "Mağaza" başlığı ve mağaza kartları, hepsi `--m73-card`.
- Fiyat düğmeleri §3 düğmesi.
- Liste taşarsa yalnız Mağaza bölümü kayar; Yükseltmeler sabit.

## 5. Mağaza sağa döner, sol sekme kalkar (madde 2)

- `#tabs68` (Coinler / Mağaza) kalkar. Sol panel yalnız coin kataloğunu gösterir.
- Sekme alanı tıklanmaz. `G.tab68` daima `'coins'`.
- Mağaza içeriği (`#shopc`, sayfalar `pg68`: Bobby, Otomasyon, …) sağ panelde Yükseltmeler'in altına taşınır. v68 öncesi düzen gibi.
- Sayfa okları (`.pa68`) korunur, sağ panelde Mağaza başlığının yanında durur.
- Mağaza açılış kartı (`revealCard67`, `S.shop67`) aynen. Hedefi artık sağ paneldeki Mağaza başlığı.
- `S.shopOn` kapalıysa Mağaza bölümü görünmez; Yükseltmeler paneli eski boyunda kalır.
- Sağ panel genişliği aynı kalır (238). Yükseklik masaya kadar (sol panelle eşit).
- Pencere (§9) bu panelin altında **değil**, kedinin arkasına taşınır. Panel aşağı uzayabilir.

## 6. Coin yükseltme fiyatları artar (madde 3)

Bu bir **denge değişikliğidir**. CLAUDE.md kuralı:
- önce yedek
- sonra ölçüm (sim + testçi)
- oturumda en fazla bir büyük denge değişikliği
- kayıt `ofis/karar-gunlugu.md` dosyasına

**Yer:**
- Saf bölümdeki taban tablolar: Volatilite `c0` → `c.costs`, Analiz `a0` → `c.ac`.
- Kaldıraç fiyatı `levC(c,ll)`.

**Önerilen çarpanlar:**

| Yükseltme | Çarpan |
|---|---|
| Analiz | ×3 |
| Volatilite | ×2,5 |
| Kaldıraç | ×1,5 |

- Hatıra (`HATC`) ve prestij düzeltmeleri çarpandan sonra aynen uygulanır.
- Çarpanlar saf bölümde sabit olarak durur (`UPM73={an:3,vol:2.5,lev:1.5}`).

**Ölçüm:**
- `node araclar/denge/sim.js index.html 8 v73` çalıştırılır.
- Hedef: toplam süre v72'ye göre **en çok +%20**; yeni coin ~8–9 dk.
- Daha uzunsa eşikler kalibre edilir: `--kalibre <koşu> 9 8`, her koşu ayrı süreç.
- Sonuç `docs/denge-onerisi.md` ve `ofis/karar-gunlugu.md` dosyalarına yazılır.

## 7. Simgeler (madde 4)

- Analiz simgesi: **yalnız büyüteç**. Daire + sap, içinde çizgi/grafik yok. 24×24 vektör, çizgi 2.
- Sağ paneldeki yükseltme simgeleri ve kutuları **%20 küçülür**: kutu 56 → 44, simge 28 → 22 (sahne birimi; telefonda orantılı).
- Sol kart simgesi 40 → 34.
- Simge rengi #FFE1AD. Simge kutusu zemini `--m73-well`.

## 8. Kedi, Bobby, besleme (madde 5, 6, 7)

**Kedi (madde 5):**
- 64×64 çizim (`catGrid3`) korunur, kullanıcının geri aldığı eski görünüm temel alınır. Yalnız tüy dokusu eklenir:
  - **Kıvırcık tüy:** dış konturda 2 piksellik dalgalı kıvrımlar (kulak dibi, yanaklar, göğüs, kuyruk). Silüet yaklaşık 2 px dolgunlaşır, "pofuduk" görünür.
  - Göğüs ve yanakta açık tonda 1 px kıvrım lekeleri (C ve S şekilleri), sırtta koyu tonda kıvrım çizgileri.
  - Kuyruk kalınlaşır (+2 px), ucunda tüy püskülü.
- Palet aynı kahverengi aile. Yeni renk en çok 2. Göz, ağız, bıyık aynen.
- Formalar (`catKit`) ve Bornoz yeni silüete oturur. Forma bölgesi kıvrımların altında kalır.
- Smoke: kedi sprite paleti ve ölçek testi güncellenir.

**Bobby (madde 6):**
- Bobby'nin altında görünen "Aç" / "Tok" (EN "Hungry!" / "Full") yazıları kalkar.
- Açlık bilgisi yalnız kemik çubuğu ve kap görünümüyle verilir.

**Besleme süresi (madde 7):**
- Kedi mama yerken çıkan süre çubuğu **düz, ince, tek renk bir çizgi**: yükseklik 4, yarıçap 2.
- Soldan sağa **doğrusal** dolar; parçalı/piksel basamak ya da dairesel gösterge yok.
- Renk #FFE1AD, zemin `--m73-well`.

## 9. Oda penceresi: kedinin arkasında, hava durumlu (madde 8, 11)

**Konum (madde 8):**
- Pencere sağa, kedinin arkasına taşınır: alt kenarı masa çizgisinin hemen üstünde, kedi önde.
- Sağ panele (Yükseltmeler + Mağaza) **değmez**: aralarında en az 12 birim boşluk.
- Masaüstü örnek: `x` kedinin merkezine hizalı, `w` 234, `h` 300. Panel aşağı uzadığı için gerekirse `w` küçülür; monitörle çakışmaz.
- Telefonda aynı kural.
- Smoke: pencere kutusu `#right` ve `#mon` ile kesişmez, kedi pencerenin önünde (z-index).

**Hava ve gün saati (madde 11):**
- Durum her **5 dakikada** bir değişir. Gerçek zamana bağlı hesaplanır, kayıt yok: `slot = floor(Date.now()/300000)`.
- 9 durum:

  | Saat | Durumlar |
  |---|---|
  | Gündüz | açık, yağmurlu, karlı |
  | Akşam | açık, yağmurlu, karlı |
  | Gece | açık, yağmurlu, karlı |

- **Sıra:** gün saati gündüz → akşam → gece → gündüz döner (her saat dilimi 3 slot = 15 dk). Her slotta hava, slot numarasından türetilen sabit bir tohumla seçilir (açık %50, yağmurlu %25, karlı %25).
- **Gün batımı:** gündüzden akşama geçişte 20 sn'lik turuncu-pembe gökyüzü geçişi ve güneşin şehir arkasına inişi. Gece/gündüz geçişleri 6 sn yumuşak renk geçişi.
- **Gökyüzü renkleri** (soluk değil, doygun):
  - gündüz #4AA8F0 → #9AD4FF
  - akşam/gün batımı #FF8A4C → #C2407A → #3A2A6E
  - gece #0F1745 (oda ile uyumlu)
- **Yağmur:** 1×4 px eğik piksel damlalar, 40–60 adet, düşer.
- **Kar:** 2×2 px taneler, salınarak iner, pencere pervazında birikmiş 2 px beyaz şerit.
- **Fırtına (nadir):** slotların ~%6'sı. Koyu gri gökyüzü, rüzgârla yatay yağmur, ara sıra şimşek (pencerede 120 ms açık parlama, en çok 10 sn'de bir). **Piksel ağaçlar ve arabalar pencereden yatay uçar** (her 4–8 sn'de bir nesne, döne döne geçer).
- **Ay/güneş:** gece ay (v70 piksel ay), gündüz güneş (8×8 piksel), akşam alçak güneş.
- Şehir siluetinin pencereleri gece yanar, gündüz söner.
- **RM (azaltılmış hareket):** yağmur/kar/uçan nesne yok, şimşek yok; yalnız durgun gökyüzü rengi ve pervazda kar şeridi.
- **Performans:** tek `<canvas>` veya en çok 80 DOM öğesi; 30 fps ile sınırlı; sekme gizliyken durur.
- Geliştirici: `?dev` çubuğuna "Hava" düğmesi (sonraki duruma geç). Test arayüzü `window.wx73={state(),set(i),storm(on)}`.

## 10. Prestij Merkezi: metal Pati Ağacı ve Pati Dükkânı (madde 12)

**Arka plan aynen kalır.** Kutular, düğümler, kartlar, yazılar değişir.

**Renk eşlemesi (kullanıcı: "3 renk + yazılar #FFE1AD"):**

| Rol | Renk |
|---|---|
| Dış kutu | `--m73-plate` (#ABB1BB) gümüş metal |
| Oyuk / bölme zemini | `--m73-well` (#2E3D49) |
| Düğüm / kart | `--m73-card` (#57636D) |
| Yazı | #FFE1AD; plate üstündeki başlıklar oyuk içinde kazınmış |

**Pati Ağacı:**
- Tüccar / Otomasyon / Kasa (+ Tecrübe) **ayrı kutulara bölünmez**. Hepsi **tek bir büyük metal kutuda**, sütunlar arasında yalnız ince kazınmış ayraç çizgisi.
- Dal adları kutunun içinde, sütun üstünde, #FFE1AD.
- **Düğüm simgeleri:** simgenin kendisi 3 renkten biri olur. Dal başına sabit eşleme:
  - Tüccar: #2E3D49
  - Otomasyon: #57636D
  - Kasa: #2E3D49
  - Tecrübe: #57636D
- **Simgenin arkasındaki küçük kare kutunun içi #FFE1AD.** Kutu kenarı 1 px `--m73-plate-lo`.
- Düğüm durumları:
  - **alınmış:** kart `--m73-card`, alt kenarda 3 px #FFE1AD şerit
  - **alınabilir:** kart `--m73-card` + kenar #FFE1AD 1 px
  - **kilitli:** kart `--m73-well`, simge kutusu #FFE1AD ama simge %60 değil; simge yerine kilit glifi #57636D (soluk yok)
- Bağlantı çizgileri #FFE1AD (alınmış) / #57636D (alınmamış).
- Kavanoz, fiş sayacı, Koşu Özeti fişi gibi atölye öğeleri yerinde kalır; çerçeveleri gümüş metale uyar.

**Pati Dükkânı:**
- Aynı mantık:
  - raf/kutu `--m73-plate`
  - bölmeler `--m73-well`
  - ürün kartları `--m73-card`
  - yazılar #FFE1AD
  - ürün önizleme kutusu içi #FFE1AD
- **"Aynada dene" tamamen kalkar:** `G.try65`, `data-try` / `data-try65x` tıklamaları, Ayna önizlemesi ve ilgili metinler. Kart tıklanınca yalnız satın alma / giyme çalışır.
- Smoke'taki v65 Ayna testi kaldırılır; yerine "Aynada dene öğesi yok" kontrolü eklenir.

## 11. Hata: forma satın alınınca görsel bozuluyor (madde 13)

- **Belirti:** Pati Dükkânı'nda forma (`c:'kit'`) satın alınınca kedi/forma görseli bozuluyor ve büyüyor.
- **İnceleme yeri:** `kitBuy(id)` → `applyCos()` → kedi yeniden çizimi; `#kitask` onay penceresi; `[data-cbuy]` dükkân tıklaması.
- **Olası nedenler** (uygulamada doğrulanır): yeniden çizimde ölçek (`apx3/dev3`, `CATK`) iki kez uygulanıyor ya da canvas CSS boyutu sıfırlanıyor.
- **Düzeltme ölçütleri:**
  - Satın alma öncesi ve sonrası `#catw canvas` CSS boyutu ve `width/height` özniteliği aynı (±0).
  - Görselde bulanıklık yok: `image-rendering: pixelated` korunur.
  - Dükkân kartındaki forma önizlemesi de büyümez.
- **Smoke:** 5 formanın her biri için satın al → kedi canvas ölçüsü değişmez → giy/çıkar → değişmez.

## 12. Hakem penaltı yazısı (madde 14)

- Sarı-Kırmızı forma (`fsk`) giyildiğinde çıkan hakeme (`#refc`) tıklanınca:
  - hakem düdük + kart hareketi (`refAct('card')`)
  - hakemin üstünde **"Sarı-Kırmızı takım penaltı kazandı!"** balonu 2,5 sn görünür
- EN: "Yellow-Red team won a penalty!"
- `#refc` tıklanabilir olur (`pointer-events:auto`, `cursor:pointer`, `role="button"`, `aria-label`), Enter/Space ile de çalışır.
- Art arda tıklamada balon yeniden başlar, üst üste binmez.
- RM'de hareket yok, yalnız balon.

---

## 13. Metinler (TR → EN)

| TR | EN |
|---|---|
| Mağaza (sağ panel başlığı) | Shop |
| Yükseltmeler | Upgrades |
| Sarı-Kırmızı takım penaltı kazandı! | Yellow-Red team won a penalty! |
| Gündüz / Akşam / Gece | Day / Evening / Night |
| Yağmurlu / Karlı / Fırtınalı | Rainy / Snowy / Stormy |

Pencere durumu yalnız `aria-label` ve `title` olarak verilir; ekranda yazı yok.

## 14. Testler (smoke "3s) v73")

1. `#tabs68` yok ya da görünmez, solda tıklanabilir sekme yok; `G.tab68==='coins'`.
2. Mağaza (`#shopc`) `#right` içinde; Yükseltmeler 3 kart; ikisi aynı anda görünür.
3. Renkler (hesaplanmış stil):
   - kasa ana ton #9A9A9A
   - panel levhası #ABB1BB
   - oyuk #2E3D49
   - coin kartı #57636D
   - kart yazısı #FFE1AD
4. Kontrast: #FFE1AD yazılar zeminine göre ≥ 4,5; plate üstünde #FFE1AD yazı yok.
5. Analiz simgesi tek büyüteç (yol sayısı ≤ 2); yükseltme simge kutusu ≤ 44.
6. Fiyatlar:
   - Analiz = eski ×3
   - Volatilite = eski ×2,5
   - Kaldıraç = eski ×1,5
   - Hatıra kataloğunda `HATC` sonrası aynı oran
7. Bobby altında "Aç/Tok/Hungry/Full" metni yok.
8. Besleme çubuğu: tek öğe, yükseklik 4, genişlik zamanla doğrusal artar (3 ölçüm, sapma < %5).
9. Pencere `#right`, `#mon` ile kesişmez; kedi önde; `wx73.set(i)` 9 durumun hepsini hatasız çizer; fırtınada uçan nesne var; RM'de parçacık yok.
10. Prestij: dallar tek kutuda (`.col67` ortak ebeveyn ≥ 3 dal); düğüm simge kutusu içi #FFE1AD; `[data-try]` ve "Aynada dene" yok.
11. 5 forma satın alma: kedi canvas ölçüsü değişmez.
12. Hakem tıklaması: balon metni doğru (TR/EN), 2,5 sn sonra kalkar.
13. Konsol temiz; TR/EN ve telefon yatayında (667×375 dahil) taşma yok; eski kayıt açılır.

Mevcut testlerden uyarlanacaklar:
- v68 "solda 2 sekme" → 0
- v68 Mağaza oku testi → sağ panelde
- v71/v71b tema kasa testleri → sabit gümüş
- v65 Ayna → kaldırılır
- v63 sprite paleti → yeni kedi paleti
- v72 katalog renk testi → vurgu simgesi renkleri

## 15. Teslim

- Önce yedek: `yedek/index.pre73.html`.
- Sıra:
  1. renk belirteçleri + paneller + düğmeler
  2. Mağaza sağa
  3. simgeler
  4. Bobby yazısı + besleme çizgisi
  5. forma hatası + hakem
  6. kedi tüyü
  7. pencere konumu + hava
  8. Prestij Merkezi
  9. **en son** fiyat çarpanları + sim
- Ekran seti `docs/tasarim/v73-ekran/`:
  - masa (gündüz / gün batımı / gece yağmurlu / fırtına)
  - sol ve sağ panel yakın
  - Prestij Ağacı
  - Pati Dükkânı
  - kedi yakın (önce/sonra)
  - hakem balonu
  - telefon
  - `once-sonra.png`
- Belgeler:
  - `docs/tasarim/v73-tasarim.md`
  - CLAUDE.md v73 satırı + smoke sayısı
  - `docs/kod-haritasi.md` v73 bölümü
  - `ofis/karar-gunlugu.md` (denge sonucu dahil)
- Kayıt `araclar/surum.sh` ile; smoke tam geçmeden kayıt yok.

## 16. Açık soru (uygulamadan önce)

1. "#ABB1B" rengi: **#ABB1BB** mi? (Varsayılan bu.)
