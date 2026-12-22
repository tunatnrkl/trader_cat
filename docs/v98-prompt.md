# v98 — Pencereye gelenler (k1, 2026-12-22)

Kaynak: `docs/g1/2026-12-22.md` (13 yeni konu). Fiyat, eşik, Pati ve puan değişmez.

## a1 — sade şartname
1. **İsabet:** tur bitince oyuncunun en iyi işlemi 0–100 puanlanır; ideal al-sat noktaları grafikte görünür.
2. **Ziyaretçiler:** 12 komşu pencereye gelir (hava ve saate bağlı); dokununca tanışılır.
3. **Mahalle Gazetesi:** masaüstünde tek uygulama, 4 sekme: Manşet, Günün İşleri, Komşular, Rekor Filmi.
4. **Rekor filmi:** en kârlı işlemin grafiği saklanır ve oynatılır.
5. **Albüm:** 12 yuva; 6 komşuda pencereye yemlik asılır.
6. **Günün üç işi:** her gün 3 iş, takvim damgası; üçü bitince sıradaki ziyaretçi yeni biridir.
7. **Kayan yıldız:** açık gecede nadiren; dokununca nadir komşu gelir.
8. **Okşama:** kedi gözlerini kapatır, mırlar.
9. **Bobby'nin rüyası:** uzun boşlukta balon.
10. **Hava sesi:** pencerenin havasına uyar, ayarı var.
11. **Sen yokken:** 30 dk+ sonra pervazda iz, kediden haber.
12. **Mevsim süsü:** pencere çerçevesinde.
13. **Final:** son ekranda tanışılan komşular.

## a1 değerlendirmesi
- **Rahatsız etmeme:** ziyaretçi, rüya ve haberler tanıtım, kart, final ve prestij ekranlarında çıkmaz. Kedi balonu en fazla ilk tanışmada açılır.
- **Yer:** kedi pencerenin ortasını kapatıyor. Ziyaretçi masada kedinin solundaki, telefonda sağındaki boş pervazda durur.
- **Okşama ile ipucu çakışır:** kısa dokunuş eskisi gibi ipucu, sürterek okşama mırıltı. Okşama sonrası tıklama yutulur.
- **İsabet adil olmalı:** yalnız oyuncunun kapattığı işlem sayılır, en iyisi alınır. Ölçü yalnız yön ve zamanlama, kaldıraç katılmaz.
- **Dört ayrı simge yerine tek uygulama:** masaüstü kalabalıklaşmaz.
- **Kaçırma baskısı yok:** gün atlayınca ceza ve seri sıfırlama yok, damgalar birikir.

## a2 — kod yeri, kabul, test, sıra (b6cb640)
| Konu | Yer | Yeni |
|---|---|---|
| veri | `S.v98` (yoksa boş nesne), `KEEP79.push('v98')` | `{nb,ac,dj,st,rec,ed,pet,seen,sure,rare,last,trk}` |
| isabet | `finish` / `showReceipt` / `drawChart` sarmalayıcı | `acc98()`, `.ac98` satırı, `ideal98()` çizimi |
| ziyaretçi | `#stage` içinde `#vis98` (düğme) + `#win98` (tuval); `WIN73()`, `wxState73()` | `VIS98` 12 kayıt, `spawn98/meet98/leave98` |
| gazete | `AP79/APS79/BASE81/APX79.gzt/ico79` | 4 sekme, rozet `cnt81` |
| rekor | `settle` (işaretle) → `finish` (tüm grafikle sakla) | `rec` = 120 nokta, BigInt yok |
| baskı | `newRun` öncesi + `endGame` | `ed` son 8 baskı |
| işler | `job98(id,n)` | tarih tohumlu 3 iş |
| okşama | `#catw` pointer; `catCanvas2` `eye:'c'` | `PET98` |
| rüya | `bobBubble` benzeri `#drm98` | 45 sn boşluk |
| ses | `sxCtx/SX.out` | döngü gürültü + süzgeç, `S.set.amb` |
| final | `end87` | `.nb98` tuvali |

### Kabul ölçütleri
- Saf bölümün v97'ye farkı 0 satır; para ve Pati değiştiren satır yok.
- Kusursuz işlem ≥ %99, dipte alıp zararda satan %0, işlemsiz turda satır yok.
- 12 komşunun her biri en az bir hava/saat bileşiminde gelebilir; sprite'lar birbirinden farklı.
- Ziyaretçi kedinin görünen çiziminin yanında durur (kutu örtüşmesi ≤ %55, çünkü kedi kutusunun solu boş), dokunma alanı masada ≥ 60 px, telefonda ≥ 40 px.
- Ziyaretçi ağaç, prestij ve final ekranlarının üstüne çıkmaz.
- Kısa tıklama ipucu verir, okşama vermez.
- Günün işleri aynı gün aynı, ertesi gün yeni; eski gün ilerlemesi taşınmaz.
- Eski kayıt (`v98` yok) hatasız açılır; prestijden sonra `v98` korunur.
- RM: ziyaretçi zıplamaz, film son kareyi gösterir, yıldız çıkmaz.
- TR/EN; telefon yatayında uygulama taşmaz; konsol temiz.

### Sıra
veri → isabet → rekor → ziyaretçi + süs → gazete → işler → okşama/rüya → ses → yokluk → final → I18N → smoke.

## a3 — tam şartname (a2'ye göre)
### 0. Sınırlar
Kayıt anahtarı ve sürümü aynı. Yeni alan yalnız `S.v98` ve `S.set.amb`. Yeni CSS'te `!important` yok, emoji/neon yok. Blok "v98 BAŞLA … v98 SON", stil `#v98`. Her iş `S.fix` sonrası.
**Sessiz hâl `quiet98()`:** `G.mod`, açık ağaç/menü, `FC80.on`, `#op79`, `S.pz`, `S.over` ve oda dışı, açılış kartı → yeni ziyaretçi/rüya yok.

### 1. İsabet
- `G.K` üzerinde 0–15 sn, 301 örnek. İdeal: önce al sonra sat, oranı en büyük çift `(i,j)`; `R=ratio[j]/ratio[i]`.
- İşlem oranı `r=sf/bf`. Puan `round(100·ln(r)/ln(R))`, 0–100'e kırpılır. Turdaki en iyi işlem alınır. Tur `R<1,01` ise puan yok.
- Unvan: 0–24 Acemi göz, 25–49 Dikkatli göz, 50–74 Keskin göz, 75–89 Usta göz, 90–100 Kartal göz.
- Fişte `İsabet · %72 · Keskin göz`. Grafikte ideal alım ve satım içi boş altın halka, aralarında kesikli altın çizgi; yalnız tur bitmişken ve oyuncu işlem yaptıysa.
- Saklanır: `ac={n,s,b,r}` (sayı, toplam, en iyi, son 12).

### 2. Ziyaretçiler
| id | Ad | Koşul |
|---|---|---|
| ser | Serçe Limon | gündüz, yağışsız |
| guv | Güvercin Paşa | her hava, gece değil |
| mar | Martı Kaptan | gündüz ya da akşam |
| krg | Karga Şair | akşam |
| kiz | Kızılgerdan Nar | kar |
| bay | Baykuş Profesör | gece, nadir |
| sar | Sarman | gündüz ya da akşam, yağışsız |
| kom | Kömür | gece |
| tek | Tekir Damla | yağmur |
| kir | Kirpi Düğme | gece, yağışsız |
| sin | Sincap Fındık | akşam ya da kar |
| kel | Kelebek İpek | gündüz, açık, nadir |
- 16×16 piksel, 3× (48 px). İlk ziyaret 60–90 sn, sonra 120–240 sn arayla (yemlikle 90–180). 40 sn kalır. Nadir ağırlık 0,25; tanışılmamış ağırlığı 3×.
- Dokununca zıplar, kendi sesi çalar, isim etiketi 2,5 sn görünür. İlk tanışmada kedi komşunun hikâyesini söyler. `nb[id]={n,t}`.
- `sure=1` ise o an gelebilen tanışılmamış biri seçilir; yoksa koşul aranmadan tanışılmamış biri. `rare=1` ise nadir biri.
- Yer: masa `x=WIN.x−4`, telefon `x=WIN.x+WIN.w−60`; alt kenar pervazda.

### 3. Mahalle Gazetesi `gzt`
Kâğıt zemin #F1E8D6, mürekkep #2A241C, başlık koyu 700. Sekmeler: Manşet · Günün İşleri · Komşular · Rekor Filmi.
- **Manşet:** canlı baskı + arşiv. Manşet kural sırası: likidasyon ≥5, isabet en iyi ≥90, yeni komşu ≥3, yıldız ≥5, işlem ≥100, hiçbiri. Altında 3 kısa haber (isabet ortalaması, en iyi işlem, pencere). "Hava" köşesi.
- **Komşular:** 4×3 yuva; tanışılmayan siyah gölge + ipucu. Altta "n/12 · 6'da yemlik".
- **Rekor Filmi:** `rec={c,t0,t1,p[121],pl,lv,ac,d}`; 5 sn'de çizilir, al/sat işareti, sonunda kâr. Rekor yoksa boş metin.
- **Rozet:** tamamlanıp damgalanmamış gün ya da yeni komşu.

### 4. Günün üç işi
Havuz: 5 kârlı işlem · 3 farklı coinde işlem · 5 sn+ tutup kârla sat · %60+ isabet · bir komşuyu selamla · kediyi okşa · kediye mama ver · lambayı aç/kapa. Gün tohumu yerel tarih. Yapılamayacak iş seçilmez. Üçü bitince `st[]`'e tarih (son 60), `sure=1`, bildirim "Günün damgası".

### 5. Kayan yıldız
Açık gece, 1 dk'da %12, en az 4 dk arayla. 1,6 sn süzülür; geçişten 4 sn sonrasına kadar pencereye dokunulabilir: "Dilek tuttun" → `rare=1`, ziyaretçi 8 sn içinde gelir.

### 6. Okşama
Kedi üstünde basılı ≥160 px yol ve ≥2 yön değişimi: `PET98.on` → göz kapalı, mırıltı (2,2 sn arayla), bitince günde ilk kez bir söz. Bornoz varken çalışmaz. Paket sürüklenirken çalışmaz.

### 7. Bobby'nin rüyası
`S.rob`, tur yok, 45 sn giriş yok: başının üstünde 3 noktalı balon, içinde kemik / son coin / kedi / mama paketi. 7 sn; 40 sn arayla. Giriş olunca kapanır.

### 8. Hava sesi
Yağmur 1,8 kHz bant gürültü, fırtına + alçak uğultu, kar 400 Hz rüzgâr, açık gece 4,2 kHz cırcır, gündüz/akşam sessiz. Kazanç ≤ 0,05, 2 sn geçiş. `S.set.snd` ve `S.set.amb` (tanımsız = açık). Sekme gizliyken durur. Ayar satırı "Hava sesi".

### 9. Sen yokken
`last` dakikada bir yazılır. Fark ≥30 dk: pervazda pati izi, kedi "Sen yokken … uğradı". İze dokununca iz silinir, `sure=1`, ziyaretçi 5 sn içinde.

### 10. Mevsim süsü
Aralık–Şubat kar + buz sarkıtı, Mart–Mayıs çiçekli dal, Haziran–Ağustos fesleğen saksısı, Eylül–Kasım sarı yapraklar. Çerçevenin üst/sağ kenarı; kediyi örtmez.

### 11. Final
Son ekranda özetin altında tanışılan komşular sırası + "Komşular: n/12".

### 12. Test arayüzü
`window.v98={spawn,meet,acc,ideal,jobs,job,season,state,star,away,edition,cond}`.
