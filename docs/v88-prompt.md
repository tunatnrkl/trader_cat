# v88 — oyun sonu düzeltmeleri + fiyatlar (2026-12-19, a2 ayrıntılı)

Kapsam: final (pencere, sokak → İstanbul, balkon, jenerik), Wi-Fi ×2, fiyat gözden geçirme, genel tarama.
Değişmez: kayıt anahtarı/biçimi (v53), BigInt para, `calculateTradeResult`, monitör/masa ölçüleri, RM'de sade geçiş, yeni CSS'te `!important` yok.

---

## 1. Pencereden çıkış

**Kod:** `win83` (≈12941), `un83`, `WV83`, `WVL` + `drawIntro` (fn81Start içinde), oda penceresi `WIN73` (masa 194×158 @ 1394,612), hava kanvası `wx73/wxBld73/WXSKY73`.

**Ölçüm** (1600×900 ve 844×390, yakınlaşmanın son karesi):

| Bulgu | Değer |
|---|---|
| `#rot` ölçeği | masa ×3,49, telefon ×14,7 |
| Seçilen "cam" dikdörtgeni | masada değişmiyor (994,407 – 1588,826); telefonda üstte 19 px açık |
| Bilgi çubuğu `.hd78` | iniş boyunca (`fn81.st==='room'`, ~2,1 sn) opaklık 1 |
| Film şeridi | çerçeve ve oda sol/üstte görünüyor; güneş boyu ve binalar sıçrıyor; sokak alttan ayrı şerit, gökdelenler yarım kesik |

**Neden (olası):** `document.querySelector('#rot .win')||document.querySelector('.win')` seçicisi. `.win`, kâr balonlarıyla (`.pl.win`) çakışıyor. Hedef ve ölçek yanlış hesaplanıyor.

**Yapılacak:**
1. Cam öğesini kesin seç: pencere kanvasının kendisi ya da `WIN73()` alanı. Ölçek `z = max(iw/gw, ih/gh)·1,04`, merkez camın ortası.
2. Yakınlaşma sonunda cam ekranı tam kaplar. Sonra 0,3 sn çapraz geçişle `drawIntro`'ya.
3. `WVL` camdaki görüntüyü yeniden üretmesin; camın son karesi (`WV83.c`) ilk kare olsun. Güneş yeri ve boyu, bina dizisi aynı kalsın: `wxBld73` aynı tohumla, ölçek camın ölçeği.
4. Tek uzun resim: gök (0) → binalar (0,6 hız) → sokak (1,0). Binaların alt kenarı evlerin çatı çizgisinin arkasında biter; yatay dikiş yok.
5. `.hd78` ancak `intro` bitince açılır.

**Kabul:**
- Yakınlaşmanın son karesinde cam ekranı her kenarda kaplar (≥ 0 px taşma), masa ve telefonda.
- Geçiş anında ardışık iki karenin 16×9 ortalama renk farkı ≤ 12.
- İniş boyunca `.hd78` opaklığı 0.

**Test (smoke 3y-j):** `fin83.win()` → 2,25 sn → cam dikdörtgeni ⊇ pencere; iniş boyunca `hd78` opaklığı 0; `drawIntro` ilk karesi ile `WV83.c` arasındaki fark ≤ 12.

---

## 2. Sokak → İstanbul (mahalle ara katmanı)

**Kod:** `zmPlan(1,3)` (şu an `k=.25`, sokak doğrudan İstanbul'a), `HX3/HY3`, `mahalle83` (S2; `V.ppd = 4 × S3.ppd`, merkez `C82` 28.976/41.05), `zoomDraw87`, `fea87`.

**Ölçüm** (16×9 ortalama renk farkı, 0–255):

| Geçiş | Fark |
|---|---|
| sokak → İstanbul (şimdiki, ×4) | **36,1** ("fotoğraf" görüntüsü) |
| sokak → mahalle (/4) | **4,8** |
| mahalle → İstanbul (/4) | **12,0** |

Ölçek de yanlış: sokak mahallenin ×4'ü, mahalle İstanbul'un ×4'ü, yani sokak = İstanbul ×16. Kod ×4 kullanıyor.

**Yapılacak:**
1. `zmPlan(1,3)` katmanları: `[S2 (k=.25, o=C82 konumu), SNAP sokak (k=1/16)]`. Hedef: İstanbul.
2. `HX3/HY3` yeniden hesaplanır: `gx81(S3.V,C82.lon) + (home.cx−W/2)/16`, y için de aynı. Ev işareti ve altın leke bu noktaya.
3. Süre 3,2 sn, `wijk87` ρ = 1,4.
4. Sokak katmanı s < 0,6'da solar. Mahalle s < 0,35'te solar, yumuşak kenar `fea87` %10.
5. Bizim evin çatısı mahallede mor çatı olarak aynı noktada.
6. RM: krem kesme (değişmez).

**Kabul:**
- Her karede ardışık 16×9 fark ≤ 14.
- Görünür dikdörtgen kenar yok: katman kenarı boyunca 4 px bantta kontrast ≤ 10.
- `fn81.zoomPlan.n === 2`.

**Test:** 3y-i'deki a1 kontrolü genişler (`n===2`, `homeAt` yeni formül); film şeridi `docs/tasarim/a2/serit-sokak-istanbul.png`.

---

## 3. Balkon ve jenerik akışı

**Kod:** `drawClose` (≈12379), `SPT87/SPL87/spStart/spStep/spAdv/drawSpeech` (≈12359), `SPB .sp87`, `TX .ht79f` (≈12056), `showEnd` (≈12196), `end87` (≈12535), `showEndText` sarmalayıcıları (≈10025, 12545, 12614), `crOpen81`.

**Yapılacak:**
1. Konuşma kalkar: `spStart/spStep/spAdv` çağrılmaz, `.sp87` oluşturulmaz. `SPL87` ve I18N satırları silinir.
2. `drawSpeech` → `drawBalcony`: kedi + Bobby balkonda, kalabalık ve kalpler kalır, balon yok.
3. Metin: `'Herkes doydu.'` → `'Tüm sokak hayvanları doydu.'` (EN `'Every street animal is fed.'`). İki `box.innerHTML` (≈10641 eski v79, ≈12056) ve I18N. Eski anahtar silinmez, kullanılmaz.
4. Zaman çizelgesi (`tc` sn):

   | Zaman | Olay |
   |---|---|
   | 0 | fotoğraf |
   | 3,2 | yazı |
   | 6,5 | balkon |
   | 12,5 | `showEnd` → `crOpen81()` kendiliğinden |

5. Jenerik sonu (`C.done`): 1,5 sn bekle → `end87(false)` (koyu ekran, "Teşekkürler." el yazısı, Odaya dön / Ana ekrana dön). "Jeneriği izle" bağlantısı kalır (tekrar izlemek için).
6. Atla:
   - balkonda → jenerik;
   - jenerikte mevcut "skip" → sona → `end87`.
7. Yenileme (`S.over && S.fin81===6`): `end87(true)`. Jenerik baştan açılmaz.

**Kabul:**
- Kapanıştan sonra ≤ 13 sn içinde `#cr81` var.
- `.sp87` hiç yok.
- `.ht79f` metni yeni cümle (TR/EN).
- Jenerik bitince `#en87` + 2 düğme (≥ 44 px, telefonda ekranın içinde).

**Test:** 3x ve 3y-i'deki konuşma kontrolleri çıkar. Yerlerine: `fill(5)` → 14 sn → `#cr81`; `cr81` "skip" → 2 sn → `#en87`; yenileme → `#en87`.

---

## 4. Jenerik kayması durmasın

**Kod:** `crOpen81` döngüsü: `C.drag`, `C.hold`, `C.done`, bekçi. Ayrıca `wheel`, `pointerdown/move/up`, `keydown`.

**Bulgu:** headless'ta tekerlek, sürükleme, dışarıda bırakma ve tutma sonrası kayma sürüyor. Durma, sona varınca `C.done` ile oluyor: hızlı tekerlekle sona gelmek kolay ve kullanıcı bunu "durdu" sanıyor. Dokunmatik kaydırmada `pointercancel` sonrası `touchmove` dinlenmiyor (dokunmatik sürükleme hiç kaydırmıyor olabilir).

**Yapılacak:**
1. Sona elle varılırsa 1,5 sn sonra son ekran (§3.5). Sessiz durma yok.
2. `touchstart/touchmove` dinleyicisi (pasif değil). Sürükleme = parmak farkı. Bırakınca `hold` 900 ms.
3. `v.style.touchAction='none'`.
4. Kural: sona gelmeden, elle kaydırma bittikten en geç 1 sn sonra kayma sürer.

**Kabul ve test (Playwright, masa + telefon `hasTouch`):** her senaryodan sonra 1,5 sn içinde `cr81.y` artar ya da `#en87` açılır:
- tekerlek aşağı 300 / yukarı 300 / 20×120 hızlı;
- fareyle sürükle-bırak; pencere dışında bırak;
- dokunmatik sürükle (`touchscreen` CDP);
- ok tuşu.

---

## 5. Fiyatlar

**Kod:** `WFM79=[150n,250n,400n,600n,900n,1300n,1800n,2500n]` (≈4779, ‰ coin fiyatı × `KM74`), `ladd68`, `VLM=[600n,2000n,3500n]`, `LVK73=15n`, `KM74`, `ITEMP` (≈4955), `UTH/UFD` (saf bölüm, sim yükler).

**Ölçüm** (sim, 6 tohum, ortalama oyuncu, dk):

| Koşu | Şimdi | Wi-Fi ×2 (`WFM79` = 300,500,800,1200,1800,2600,3600,5000) |
|---|---|---|
| 1 | 119 | **297** (Nova 52 → 191) |
| 2 | 142 | 159 (Zenith 43 → 53) |
| 3 | 114 | 122 |
| 4 | 141 | 150 |
| **Toplam** | **517** | **728 (+%41)** |

Coin başına Wi-Fi toplamı coin fiyatının 7,9 katı; ×2 ile 15,8 katı. Volatilite toplamı 6,1 katı.

**Yapılacak:**
1. Önce yedek: `yedek/index-v87.html`.
2. `WFM79` ×2 (yukarıdaki değerler).
3. Duvarı kalibre et: `node araclar/denge/sim.js index.html 5 --kalibre <r> 9 8` her koşu için (paralel). `UTH` ve `ITEMP` güncellenir.
4. Doğrula: `node araclar/denge/sim.js index.html 8 v88`.
5. Diğer fiyatlar: değiştirme, tablo çıkar. Her fiyat için "coin fiyatının kaç katı" ve "sim dakika payı". Ucuz olanları `docs/denge-onerisi.md`'ye öneri olarak yaz (oturumda tek büyük denge değişikliği).

**Kabul:**
- Hiçbir coin ortalaması > 35 dk (şimdi Nova 52 ve Zenith 43 de bu sınırı aşıyor; kalibre ikisini de düzeltmeli).
- Toplam 520–620 dk.
- Bitiren ≥ 5/6 her koşuda.
- `para-prestij.js` 73/73.

Toplam 620'yi aşarsa dur ve kullanıcıya sayıyla bildir.

**Not:** `ofis/karar-gunlugu.md`'ye önce/sonra tablosu.

---

## 6. Genel tarama

**Nasıl:**
- `node araclar/qa/v62-ekran.js docs/tasarim/a2/ekran hepsi` (masa + telefon, TR/EN).
- Smoke tam.
- Konsol hatası taraması: 10 dk hızlandırılmış oyun (`S.set.test`), final dahil.

**Kural:**
- Taşma, yanlış/eksik çeviri, konsol hatası → düzelt.
- Tasarım ya da denge sorusu → listele, dokunma.

**Çıktı:** `docs/tasarim/a2/tarama.md` (bulgu · yer · durum).

---

## Riskler / tuzaklar
- `.win` gibi genel sınıflarla seçim yapma (kâr balonu `.pl.win`). Yeni sınıflara `88` eki.
- `.end` global sınıfını kullanma. `.st86` div kalır (span sayaçtır). Yerel `L` gölgelemesine dikkat.
- Sim saf bölümü yükler: `WFM79` saf bölümde (4749–4839 arası), kalibre çalışırken başka değişiklik yapma.
- Kayıt: yeni alan gerekmiyor. Gerekirse `defS` + göç.
- RM: pencere yakınlaşması yok (`flat`), geçişler kesme. Testler RM'de de koşar.
- Telefon 844×390: pencere ölçeği ×14,7 (piksel büyük); cam kaplama testi telefonda da.

## Uygulama sırası
1. §3 akış (konuşma çıkar, yeni metin, jenerik kendiliğinden, son ekran) + testler.
2. §4 jenerik dokunmatik + sona varınca son ekran + Playwright senaryoları.
3. §1 pencere seçici + kaplama + `WV83` ilk kare + `.hd78` zamanı.
4. §2 mahalle ara katmanı + `HX3` ×16 + film şeridi.
5. §5 yedek → `WFM79` ×2 → kalibre → doğrulama sim → rapor.
6. §6 tarama + küçük düzeltmeler.
7. Smoke tam, `BUILD` v88, CLAUDE.md satırı, `docs/tasarim/a2/` belgeleri, kayıt.
