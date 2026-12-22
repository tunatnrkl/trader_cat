# v94 — 12 küçük iyileştirme (k1 tur 5)

Kaynak: `docs/g1/2026-12-21b.md` madde 1–12. Fiyat/denge yok.

## a1 — en sade şartname
1. **Kayıt:** sekme gizlenince ve sayfa kapanırken kaydet. Tarayıcıdan kalıcı depolama iste.
2. **Hata kaydı:** kayıt yazılamazsa hata kaydına yaz, kedi bir kez "Kayıt yapılamadı" desin.
3. **Mobil:** güç, dişli, lamba ve askı düğmelerinin dokunma alanı en az 40 px olsun, görünüm aynı kalsın.
4. **Erişilebilirlik:** coin, yükseltme ve mağaza kartları klavyeyle seçilsin (Tab, Enter/Space), odakta altın çerçeve görünsün.
5. **Yedekleme:** Ayarlar'da "Kaydı kopyala" ve "Kayıt yükle". Yükleme önce doğrular, sonra yazar ve sayfayı yeniler.
6. **Ses:** Ayarlar'da "Efekt sesi" 4 kademe (%25–%100), müzik ayarının altında.
7. **Rehber:** kedi ipuçlarına 4 yeni ipucu: Hatıra, basılı tut Prestij, yıldızlar, Wi-Fi kademesi.
8. **Görsel:** önceki koşuda bitirilen katalog tepsisinin başlığında küçük "Hatıra" damgası.
9. **Prestij Merkezi:** "Koşu geçmişi": her koşu için süre, Pati, yıldız.
10. **Bobby:** kumbara boşken Bobby'nin yanında küçük kumbara işareti.
11. **Oynanış:** koşunun en iyi tek işlem kârı tutulur. Yeni rekorda kısa bir balon çıkar, Koşu Özeti fişinde de bir satır olarak görünür.
12. **TR/EN:** tüm yeni metinlerin İngilizcesi var. Smoke, EN'de ana ekran, Ayarlar ve Prestij'de Türkçe harf arar.

**Değişmez:** kayıt anahtarı ve biçimi, BigInt, fiyatlar, tasarım yapısı, glow/emoji yok, yeni CSS'te `!important` yok.
**Kabul:** her madde Playwright ile görülür; smoke tam geçer; eski kayıt açılır; telefon 844×390'da taşma yok.

## a1 değerlendirmesi
- **Eksik:** yeni kayıt alanları belirtilmemiş. Gerekenler: `set.evol`, `bt94` (rekor), `kf94` (kayıt uyarısı bir kez). Eski kayıtta tanımsız = varsayılan; a2'de yazılacak.
- **Risk, madde 5:** yanlış bir metin yüklenirse kayıt bozulur. Kural: yalnız `JSON.parse` geçen, `v` alanı olan ve `cash` taşıyan bir nesne kabul edilir. Yazmadan önce eski kayıt `trading-idle-save-yedek94`'e kopyalanır. Biçim değişmez, aynı dizgi aynen yazılır.
- **Risk, madde 4:** kartlarda `tabindex` her yeniden çizimde kaybolabilir. Kartlar yeniden kuruluyorsa (`renderList`), bunu tek bir belge düzeyi işleyicisi ve `MutationObserver` yerine çizim sonrası kancayla çöz.
- **Risk, madde 3:** `::after` başka bir kuralla çakışabilir. a2'de her öğenin sözde öğe kullanımı kontrol edilecek.
- **Çelişki:** yok. Fiyat maddesi yok, kural uygun. Konular 12, hepsi ayrı.

## a2 — koda bağlama, ölçüm, kabul, test, sıra
Hepsi tek blokta: `/* ===== v94 BAŞLA … v94 SON ===== */` (v92 bloğundan sonra) + `<style id="v94">`. İki satır yerinde değişir (madde 2, 6).

| # | Kod yeri (şimdi) | Değişiklik | Kabul (ölçülür) | Test |
|---|---|---|---|---|
| 1 | `visibilitychange` 4 dinleyici, hiçbiri `save()` çağırmıyor; `pagehide` yok | `visibilitychange` (hidden) + `pagehide` → `save()`; açılışta `navigator.storage.persist()` (`catch`) | gizlenince kayıt yazılır | smoke: `setItem` sayacı, `visibilitychange` olayı → +1 |
| 2 | `save` (≈5306) `catch(e){}` | `if(window.__ns94)return;` + `catch(e){hataYaz('save: '+e.message);uyarı}`. Uyarı yalnız bir kez (`G.kf94`, kayda yazılmaz): kedi "Kayıt yapılamadı; depolama dolu olabilir." | hatalı `setItem` → `trading-idle-hata`'da `save:` satırı | smoke: `setItem` geçici atar |
| 3 | `#pw79` 12×12, `#gs79` 19×19, `#lamp66` 26×24, `#rh69` 23×29 (844×390) | sözde öğe ya da `padding` + negatif `margin` ile görünmez dokunma alanı ≥ 40 (yalnız telefon `.tel`/dar ekran değil, her ekranda; görünüm aynı). Canvas ise sarmalayıcı | `elementFromPoint` merkezden ±18 px aynı öğeyi verir; ekran farkı yok | smoke: 844×390, 4 öğe |
| 4 | `.cc72` (coin), `.sc` (mağaza) div; `.ub68` zaten `button` | 0,7 sn bakım döngüsü `tick94` eksik `tabindex=0`, `role=button` ekler; `keydown` Enter/Space → `click()`; `:focus-visible` 2 px #FFC54D çerçeve | Tab ile coin kartına gelinir, Enter coini seçer (`G.ci` değişir) | smoke: focus + Enter |
| 5 | yok | Ayarlar (`set68` sarmalı, v70 kalıbı): "Kayıt" satırı: "Kopyala" (`data-set=ex94`) ve "Yükle" (`im94`). Kopyala: `save()` → `navigator.clipboard`; olmazsa metin kutusunda seçili. Yükle: metin kutusu + "Yükle" (`im94go`). Doğrulama: `JSON.parse` + nesne + `typeof v==='number'` + `cash` alanı. Önce `trading-idle-save-yedek94`'e eski kayıt, `__ns94=1`, aynı dizgi `KEY`'e, `location.reload()` | geçerli metin yüklenince oyun o kayıtla açılır; bozuk metin "Kayıt metni geçersiz" der, kayıt değişmez | smoke: bozuk → değişmedi; geçerli → `KEY` eşit |
| 6 | efekt kazancı `SX.out.gain=.35` (≈6096), `tone` `v` (≈5312) | `ev94()` = [.25,.5,.75,1][`S.set.evol` ?? 3]; iki yerde çarpan; satır "Efekt sesi" (`data-set=evol`) müzik satırının altında, döngü | `S.set.evol` 0..3, `SX.out.gain` = .35×çarpan | smoke: tıkla → evol değişir, kazanç |
| 7 | `TIP79` 8 ipucu (Wi-Fi ipucu zaten var) | 4 ipucu: Hatıra (`S.pr≥1`), basılı tut Prestij (`S.pr≥1`), yıldız (her zaman), Volatilite (her zaman). **a1 düzeltmesi:** Wi-Fi yerine Volatilite | `TIP79.length` 12 | smoke |
| 8 | `.th72[data-kh=k]` | `k < S.pr` ise başlığa `<em class="hm94">Hatıra</em>` (sağ üst, 10 px, katalog rengi, koyu zemin, yarıçap 6) | `S.pr=1`: Kat.1 başlığında damga var, Kat.2'de yok | smoke + ekran |
| 9 | `S.runs` [{r,ms,pts,stars}], Prestij sağ sütun `.k1side` (beyaz kart `.p2-det` altında boşluk) | `.k1side` sonuna `.rh94`: "Koşu geçmişi", son 4 koşu: "Koşu N · süre · Pati · ★j+s" | 2 koşu → 2 satır; telefonda taşma yok | smoke + ekran |
| 10 | Bobby uyarısı yalnız panelde (`tip79` metni) | `#dogc` görünür + `S.rob` + `S.bw < stakeOf('bobby',G.ci)` → `#pb94` piksel kumbara (20×16 SVG) Bobby'nin sağ üstünde | `S.bw=0n` → görünür; dolu → gizli | smoke |
| 11 | `settle` (≈6275) sarmalanabilir (10+ sarma) | sarma: oyuncu işlemi `tr.pl > S.bt94` → `S.bt94=tr.pl` (BigInt, `KEEP79`). Önceki rekor ≥ $1 ve son balondan 30 sn geçtiyse `toast` "Yeni rekor işlem: +$X". `runSummary` sarma: `.f-not` sonuna "Rekor işlem" + değer | rekor güncellenir; fişte satır | smoke: sahte `tr` ile `settle` |
| 12 | yeni metinler | `I18N.en`. Smoke: EN'de ana ekran + Ayarlar + Prestij Merkezi görünür metinde Türkçe harf yok ("Türkçe" hariç) | 0 kalıntı | smoke |

**Kayıt alanları:** `S.set.evol` (tanımsız = 3), `S.bt94` (tanımsız = 0n; BigInt, kayıtta `"Nn"`, mevcut reviver çözer). Sürüm `v` aynı. Göç gerekmez.
**Riskler:** (2) `save` sabit (`const`) → satır yerinde değişir. (5) yükleme sırasında `pagehide` kaydı eski `S`'i yazmasın → `__ns94`. (4) eski `outline:none !important` kuralı varsa `:focus-visible` görünmez → uygulamada ölç; gerekirse `box-shadow` (glow değil, düz 2 px). (3) genişleyen alanlar komşu düğmeyi örtmesin → merkezlerde `elementFromPoint` kontrolü. (8) damga ilerleme çubuğunu örtmesin → ekran.
**Sıra:** yedek → 2 → 1 → 6 → 5 → 4 → 3 → 8 → 10 → 9 → 11 → 7 → 12 (I18N + smoke) → BUILD v94 → Playwright ekranlar (1600 + 844, TR/EN) → belgeler → `surum.sh`.

## a3 — tam şartname (a2'ye göre)
**Amaç:** fiyat değişmeden oyunu daha güvenli (kayıt), daha erişilebilir (klavye, dokunma), daha anlaşılır (ipucu, Hatıra damgası, Bobby kumbara) ve daha ödüllendirici (rekor, koşu geçmişi) yapmak; ses ayarı tamamlanır.

**Metinler (TR → EN):**
- "Kayıt yapılamadı; depolama dolu olabilir." → "Couldn't save; storage may be full."
- "Efekt sesi" → "Effects volume"; "Kayıt" → "Save"; "Kopyala" → "Copy"; "Yükle" → "Load"; "Kayıt kopyalandı" → "Save copied"
- "Kayıt metnini buraya yapıştır" → "Paste your save text here"; "Kayıt metni geçersiz" → "Save text is invalid"
- "Bu katalog Hatıra: önceki koşuda bitirdin, coinleri ucuz ve hızlı açılır." → "This catalog is a Memory: you finished it last run, so its coins are cheap and open fast."
- "Prestij tuşuna basılı tutarsan bu koşuyu aynı prestijde baştan başlatırsın." → "Hold the Prestige button to restart this run at the same prestige."
- "Bir işlemde büyük kâr yaparsan coinin sarı ve mavi yıldızını alırsın; yıldızlar Pati getirir." → "Make a big profit in one trade to earn a coin's yellow and blue stars; stars bring Paws."
- "Volatilite yükseltince grafik sakinleşir; dip ve tepeyi yakalamak kolaylaşır." → "Upgrading Volatility calms the chart; dips and peaks get easier to catch."
- "Hatıra" → "Memory"; "Koşu geçmişi" → "Run history"; "Koşu" → "Run"; "sa" → "h"; "dk" → "min"
- "Rekor işlem" → "Record trade"; "Yeni rekor işlem" → "New record trade"; "Bobby'nin kumbarası boş" (kumbara `title`/`aria-label`) → "Bobby's piggy bank is empty"

**Görsel kurallar:** yeni CSS `<style id="v94">`, `!important` yok, glow/neon/emoji yok, yarıçap çip 6 / kart 10, ağırlık ≤ 700. Kumbara: 10×8 piksel ızgara ×2, pembe #FF8FB1 gövde, koyu kontur #2E3D49, yarık koyu; boşluğu belirtmek için içi açık. Koşu geçmişi kartı `.p2-det` ile aynı aile (açık zemin, koyu yazı), satırlar `tabular-nums`.
**Davranış ayrıntıları:**
- 1: `pagehide` ve hidden ikisi de `save()`; `__ns94` iken atlar.
- 4: Enter/Space varsayılanı engellenir (`preventDefault`), yalnız odak bu kartlardaysa. Yazı kutularında (Not Defteri, kayıt yükleme) dokunulmaz.
- 5: yükleme metin kutusu Ayarlar içinde açılır; dışarı tıklama Ayarlar'ı kapatırsa iptal sayılır.
- 9: süre `ms` → "1 sa 52 dk" / "47 dk"; yıldız `stars` yoksa "—".
- 10: kumbara `pointer-events:none`, RM'de sabit (animasyon yok).
- 11: rekor balonu `toast` ile; işlem `tr.free` (Bobby kasası) sayılmaz, yalnız `tr.w==='Sen'`.
**Test arayüzü:** `window.v94={tick,ev,bt:()=>S.bt94,exp,imp}`.
**Kabul:** a2 tablosu + smoke tam + konsol temiz + eski kayıt açılır + 844×390 ve 1600×900 TR/EN ekran görüntüsünde taşma yok.

## Uygulama notları (a3'ten sapmalar, ölçümle)
- **3 Mobil:** `.lamp66` bir canvas olduğu için sözde öğe almıyor; lamba zaten askı ipiyle (`#rh69`) açılıp kapanıyor → lamba hariç. 844×390'da etkin dokunma alanı:
  - güç 12 → 30 px
  - dişli 19 → 24–30 px
  - askı 23 → 36 px

  40 px hedefine tam ulaşılmadı. Alan, monitör kenarından ve kapsayıcının kırpmasından öteye genişlemiyor. Smoke ±12 px'i (≥ 24 px) doğruluyor.
- **9 Koşu geçmişi:** telefon düzeninde sağ sütun (`.k1side`) yok ve detay kartı zaten dolu → yalnız geniş ekranda gösteriliyor.
- **10 Bobby:** kumbara 12×9 piksel ×3 (36×27). Bobby'nin "…" balonuyla çakışmasın diye gövdenin sağında.
- **12 TR/EN:** Ayarlar çevirisi çizimden kısa süre sonra uygulanıyor. Tarama 0,5 sn bekledikten sonra yapılıyor; kalıntı yok.
- Doğrulama: smoke v94 bloğu 5/5 geçti. Ekranlar 1600×900 TR ve 844×390 EN'de alındı (scratchpad `shots94`).
- **1 Kayıt (düzeltme, tam smoke'ta bulundu):** `pagehide` kaydı, dışarıdan yazılmış kaydı yenilemede eziyordu (göç testleri; aynı risk başka sekme için de geçerli). `save` son yazılan dizgiyi `window.__sv94`'te tutuyor; `hideSave94` depodaki kayıt bundan farklıysa yazmıyor. Smoke kontrolü eklendi.
