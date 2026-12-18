# Trading Idle: Kod Haritası

Kaynak: `/home/user/trader_cat/index.html` (1955 satır, ~299 KB). Yalnızca okundu, proje dosyası değiştirilmedi.
Not: Satır numaraları `grep -n` / `sed -n` ile doğrulanmıştır. Tahmin içeren maddeler "doğrulanmadı" olarak işaretlidir.

## Dosya yapısı

| Bölüm | Satır aralığı | İçerik |
|---|---|---|
| `<head>` + CSS | 2–447 | `<style>` 14–442, telefon/rotasyon CSS'i 442–447 |
| HTML gövdesi | 448–480 | Sahne, sütunlar, mağaza, menü, final, modal, toast |
| Script 1 | 481–509 | Rotasyon (yatay zorlama) ve viewport hilesi (`innerWidth` descriptor override, 488–494) |
| Script 2 | 510–1955 | Oyunun tamamı (`"use strict"`, 510–511) |
| Saf (pure) bölüm | 514–574 | `/*PURE-START*/` ... `/*PURE-END*/`: ekonomi, işlem hesabı, grafik, Bobby planı |

Dikkat: `"use strict"` satır 510 ve 511'de iki kez yazılı (zararsız).

### Önemli HTML id'leri
- Sahne/sütunlar: `stage`, `left`, `right`, `tabs`, `list`, `sign`, `shop`, `shopc`, `stabs`
- Sol panel: `cashp`, `cashv`, `cbar`, `cnx`, `foodp`, `foodw`, `foodbag`, `bonebtn`, `dogc`, `dbowl`, `kennel`, `pbar`, `ptime`, `bbub`, `pac`, `fbone`, `sackw`, `sackc`
- Monitör: `mon`, `screen`, `cv` (grafik canvas), `hT` (süre), `hP` (% değişim), `hN` (coin adı), `lvr` (kaldıraç butonları), `led`, `mlab`, `note`, `news`, `newst`, `rcpt`, `receipt`
- Tur kontrol: `autob` (otomatik tur butonu), `auto` (Otomasyon Merkezi), `agrid`, `gear`, `gear2` (ayarlar)
- Sahne sonu: `end`, `fx`, `endblack`, `endt`, `endmsg`, `endtime`, `again`
- Menü/overlay: `menu`, `mlogo`, `mwood`, `mpanel`, `mver`, `sil`, `pop`, `fl`, `spot`, `sdim`, `bigsack`, `toast`, `tip`, `modal`, `mt`, `mc`, `mb`, `fl2`, `robsec`, `shint`, `catp`, `catw`, `catc`, `wallR`, `bowl`, `bowlc`, `pour`, `dbar`, `purr`
- Dinamik id'ler: `rc${r}`, `ra${r}`, `re${r}`, `rh${r}` (robot satırları, 1265), `tc${i}`

## 1. Ekonomi verileri

- **Para birimi (BigInt):** `SUF` (satır 515), `D(m,s)` = BigInt, `1$ = 10000 birim` (satır 517–518). `P("10K")` string→BigInt. `cp(u)` biçimlendirme (519–524), `fm`, `sg`, `pcs`, `fa` (1507 civarı).
- **Kayıt anahtarı:** `KEY='trading-idle-save'` (897). `defS()` (896) varsayılan durum, `v:49` sürüm.
- **Coin tanımı `DEF`:** 4 katalog × 5 coin (satır 525–530). Her coin: `[ad, fiyat, seviye maliyetleri]`. Her katalogda 5. eleman "Kedi Maması" (boss). Fiyatlar: K1 Pebble 10 → Kedi Maması 200K; K2 Quasar 4M → 400B; K3 Aurora 20T → 100Qi; K4 Eclipse 10Sx → 1No.
- **`COINS` (532–534):** `DEF`'den türetilir. Alanlar: `i, cat, k, n, boss, p` (BigInt fiyat), `p0` (baz fiyat), `pf` (Number), `costs` (volatilite yükseltme maliyetleri, boss'ta `[]`), `max`, `base`, `c` (renk). Katalog çarpanı `[1,2e6,8e12,6.4e19]`, coin çarpanı `×10` / `×24` / `×45` (satır 533).
- **Renkler:** `COL` (531). **Katalog sabitleri:** `CF`, `CM=[1,4,16,64]` (kaldıraç/katalog çarpanı), `VOLN`, `VCM=[15,40,100]` (volatilite maliyet çarpanı, 533).
- **Açılış eşiği `UNLK`:** `[150n,...]` (1 coin için 1,5 × fiyat NET kâr). `checkOpen()` (929–937) uygular. Yorum: "her katalog ~33 dk".
- **Final kartı eşiği `FRV=51800n`** (satır 936–937 çevresi).
- **Volatilite seviyesi:** `VSEQ(i)` (`i%5===4` ise `[64]`, `i%5===0` ise `[32,16,8]`, diğer `[64,32,16,8]`), `NPT(i)` = seviyeye göre dönüm noktası sayısı (908 civarı, `S.cl[i]`). Maks seviye coin başına `c.max`.
- **Kaldıraç:** `LMAX(ci)` = boss ise 1, değilse 4 (1039). Coin kaldıraç seviyesi `S.ll[ci]`; `lc = c.p × 2^ll × 2` (`lup` eylemi, 1005 civarı). Kaldıraç değerleri `2^(ll-1)`: 1x…64x (`renderLev`, 969).
- **Yükseltme maliyet tabloları (BigInt, `RMP` ile yuvarlanır):**
  - Bobby sahiplenme `ROBP = P('2K')` (1051 civarı; mağaza `rb` eylemi, satır 1008 ve 1011'de "rb").
  - Bobby seviye `RC[k]` (BMAXL'e göre) — `RC` satır 1000-ish blok, `BMAXL=[10,10,10,40]`, `BMAXR=[5,6,6,11]` (566–567).
  - Bobby kaldıraç `rlcost(k,rk)` (satır 571 civarı), `RLC` (593 civarı).
  - Bobby kemik seviyesi `BONEC` (`bup`), kapasite `CAPC` (`cpup`): 9 değer, `bl<10`, `bc<10`.
  - Bobby enerji tablosu `EB=[20,28,40,...,500]` (kemik başına sn), `CB=[60,90,...,3000]` (kapasite sn). `LVM` = [10,30,90].
  - Oto-Tur: `AUTOP=P('500')` (`bau`), seviyeler `OTC` (`aup`, 4 kademe), `OTD=[4,3,2,1,.5]`.
  - Zaman Kapsülü: `TCC[k]` (Sv2..Sv6, `tcu`), oyun hızı `spd()` = `S.tcOn ? S.tc : 1` (1872).
  - Bilgisayar Sv2 `PC2P = RMP(P('1.5M'))` (`pc2`), Süper PC `SPCP = P('500B')` (`spc`, Otomasyon Merkezi).
  - Robotlar: `RSLOT` (ekleme fiyatı, `radd`), `RACCC` (doğruluk yükseltme, `racc`), `RLEVC` (kaldıraç yükseltme, `rkal`; satır 588), `RMAX=4` (en fazla 4 robot).
  - Final mama `FOOD = COINS[19].p × 1600n × 16n` (`fb` eylemi); final kartı `FRV`.
- **Ödül sınıfları:** `reward(tier,...)` (921) → `sfx(tier)` A/B/C ve `banner` (B) veya `milestone` (C). `tier` yükseltme sonrası 'A' / 'B' / 'C' olarak atanır (mağaza handler, 1005–1020).
- **Robot doğruluk tablosu:** `RERR=[54,52,...,22]` (`raErr(a)`), robot gecikme/yakalama `rD(a)` (.30→.10), `rF(a)` (.55→.90) (1275 civarı).
- **Bobby gizli sapma (ROBD/ROBF):** `ROBD=[.49,...,.12]`, `ROBF=[.25,...,.85]`, `BOBS=.04` (566). Arayüzde gösterilmez (yorumda belirtilmiş).
- **Sapma (hata) tablosu:** `mkErr`, `ERRC`, `errOf(ci,L)` (574–577 civarı; PURE bölümü içinde).

## 2. İşlem hesabı, kaldıraç, grafik

- **`calculateTradeResult(buyU, sellU, lev, stakeU)`** (554): tek resmi formül. `delta = stake × lev × (sell−buy)/buy`; `delta ≤ −stake` ise likidasyon (`liq=true`, `delta=−stake`). Döndürür: `{chg, pct, delta, liq, value}`. Tüm işlem yolları (`settle`, `rSettle`, testler) bunu kullanır.
- **`stakeOf(w, ci)`** (1827): pozisyon = `COINS[ci].p × STAKE[w]`; `STAKE={player:1,bobby:1,robot:1}` (1826; tek ayar yeri).
- **`openTrade(w, lv, t, u, ll)`** (1830): oyuncu (`free=false`) için nakitten düşer, `S.cash < st` ise `null` döner. Bobby/robot için `free=true`. `G.tl` listesine ekler.
- **`settle(tr, why, t, u)`** (1831): kapatır; oyuncuda `S.cash += value`, serbest işlemde `S.cash += delta` (negatif olamaz). `S.hist` kaydı, `G.msg`, `notifyPL`, `save()`.
- **`buy()`** (1835): elle alım (`openTrade('Sen', G.lev, ...)`).
- **Fiyat yolu:**
  - `genT(L)` (543): zaman dönüm noktaları, AR(1) log-normal, toplam 15 sn.
  - `genK(ci, N, cl)` (544): fiyat dönüm noktaları `K` (log-fiyat). `SKEWT` (537), `lerpN`. `K.amp` (ci%5===0 ise AMP/2). `K.crash` (katalog sonundaki coinlerde %25 olasılıkla, 1,5–13,5 sn arası, `D` oranı .6–.9).
  - `gauss()` (542): Box-Muller.
  - `segAt(T,t)` (550): ikili arama.
  - `ratioAt0(K,t)` (555): smoothstep ile interpolasyon, `K.amp` ile ölçek.
  - `ratioAt(K,t)` (557): çöküş sonrası ani düşüş; `crash.t` sonrası %40 düşüş 0,25 sn, sonra `(1−u)^8` ile ~%0,2'ye.
  - `priceU(t)` (1823): `G.p0 × ratioAt(G.K, t)`. `setPrice(t)` (1824).
- **Boss çöküşü:** `crashEv(K, ev)` (559): çöküş anından önce alımları siler, `tc+0.2` anında zorunlu satış ekler.
  - `genK` içinde `ci%5===4` ise olasılıkla `K.crash` atanır (boss coin = her katalogun 5. coini).
  - Haber: `frame()` içinde `G.K.crash` → `showNews()` (1415).
- **Likidasyon kontrolü:** `liqd(tr,u)` (1829), `frame()` içinde her karede `settle(...,'liq')`.
- **Kare döngüsü (oyuncu turu):** `start()` (1847) → `frame()` (1853) → `finish()` (1859, 15 sn sonra).
- **Hız:** `G.sp = spd()`, `15000/G.sp` ms. Zaman Kapsülü seviyesi `S.tc` (2–6x).
- **Grafik çizimi:** `drawChart(now)` (1898), `sizeCv` (1895), `drawTile`/`buildGrid` (1282–1286) (ayrı alan).
- **Genel mikro-yardımcılar (doğrulanmadı):** `ready()` (1847 civarı), `hud()` (1937).
- **Tur başı ajan planı:** `robotPlan()` (1842) = `crashEv(G.K, botPlan(...))` ile `G.ev` (olaylar `{t,k:'b'|'s'}`).

## 3. Bobby ve robot sistemi

### Bobby (köpek, tek kişi)
- **Sahiplenme:** mağaza `rb` eylemi (1008/1011 civarı) → `S.rob=1`, `S.en=CB[0]/2`.
- **Enerji:** `updEn()` (1381 öncesi, ~1044–1046 civarı) — `S.en` azalır (yalnız `S.rob && S.robOn && G.st==='active'`), `CB[S.bc-1]` ile sınırlı.
- **`bobOn()`**: `S.rob && S.robOn && S.en>0`.
- **Besleme (kemik):** `feed(e, fromX, fromY)` (1366): kemik ANINDA `EB[S.bl-1]` kadar enerji verir (kapasiteyle sınırlı), animasyon ayrı (`boneFly`, 1362). Kemik `#bonebtn`: tıkla veya sürükle (1369–1373). Kedi `#dogc` hedef.
- **Otomatik işlem:** `botStep()` (1843): `G.ev` olaylarını `G.tn`'e kadar işler; `b` olayında `openTrade('R', ll, e.t, u, ll)`, `s` olayında `settle(G.rbp,'bot',...)`. `ll = 2^(S.rl[cat]-1)` (Bobby kaldıracı, katalog bazında).
- **Bobby durum makinesi:** `bobTick()` (1381), 120 ms aralık. `bobBubble`, `bobEvt`, `setBob(mood, ms)` (1045), `bobUI()` (1068).
- **Bobby testleri:** `runBobbyTests`, `runBobbyE2E` (aşağıda, Bölüm 9).

### Robotlar (Otomasyon Merkezi)
- **Kayıt yapısı:** `S.rb = [{ci, a, v, h, e}]`. `a` doğruluk (1–10), `v` kaldıraç seviyesi (1–6, `2^(v-1)`), `h` son 8 sonuç, `e` üstel ortalama kâr. `RMAX=4` robot.
- **Robot tur motoru:** `robStart(r, now)` (1243 civarı) → `RBT[r] = {ci, K, t0, sp, ev, tr, pl, tl}`. Robot yalnızca açık, boss olmayan coinde işlem yapar (`S.rci`).
- **Tick:** `robTick()` (1249), `setInterval(robTick,100)` (1258 civarı). Olayları işler, likidasyonu kontrol eder (`rLiqT`, 1247), `robEnd` ile tur sonunu kaydeder.
- **Alım/satım:** `rOpen(r, rt, t, uo)` (1243): `stakeOf('robot', ci)` nakitten düşer; `rSettle(rt, t, liq, uo)` (1245): `calculateTradeResult` ile nakde yazar.
- **Robot plan:** `robStart` içinde `crashEv(K, botPlan(K, rD(R.a), rF(R.a), raErr(R.a)/100))`.
- **Robot satın alma/yükseltme:** `robAct(a,t)` (1274): `radd` (robot ekle, `RSLOT[n]`), `racc` (doğruluk, `RACCC[R.a-1]`), `rkal` (kaldıraç, `RLEVC[R.v-1]`), `rbt` (robot açık/kapalı), `rcs` (coin seçimi). `renderRobots()` (1260), `robUI()` (1269).
- **Yönetim görünümü:** `S.view==='auto'` (Otomasyon Merkezi sekmesi), `setView(v)` (1307), `applyPC()` (1311). `S.spc` açılmadan görünmez.

### Biçim doğrulukları
- Testler (Bölüm 9) "elle, Bobby, robot aynı sonucu verir" iddiasını doğrular.

## 4. Kayıt (save/load)

- **Anahtar:** `KEY = 'trading-idle-save'` (897).
- **Yükleme:** `loadSave()` (898–910, IIFE).
  - Sıra: `KEY` → `ti-v11` → `ti-v10` (mig=1) → `ti-v9`.
  - Ayrıştırma: BigInt sentinel `"123n"` → BigInt (`rv` reviver).
  - Kabul koşulu: `typeof j.cash==='bigint' && j.v >= (mig?9:11)`.
  - Sürüm dönüşümleri: `ov<42`, `ov<14`, `ov<15`, `ov<16` (her biri `S.rb`, `S.cl`, `S.rl`, `S.rlv`, `S.tot` vb. kırpar/yeniden hesaplar). `RMAX` fazlası robotlar `RSLOT` ile nakde çevrilir.
  - `catch` boş; hata sessiz yutulur.
- **Kaydetme:** `save()` (911): `JSON.stringify` + BigInt→`"123n"`. Hata yutulur.
- **Sıfırlama:** `resetAll()` (1200): `defS()` ile, `save()`; robot durumu `RBT`/`RBW` temizlenir (v43 sarmalayıcı, ~1609 civarı).
- **Sürüm alanı:** `defS().v = 49` (896). Son migrasyon `ov<42` bloğunda.
- **Dil:** `localStorage 'ti-lang'` (1532 setLang, 1947 okuma).
- **Eski anahtarlar (yalnız okuma):** `ti-v9`, `ti-v10`, `ti-v11`.
- **Yedek dosya:** `/home/user/trader_cat/yedek/index-20261117-2314.html` (299419 bayt, ana dosyayla aynı boyut; içerik farkı karşılaştırılmadı).

## 5. Ana döngü / tick / render

- **Oyuncu kare döngüsü:** `frame()` (1853) → `ui()` + `draw()`. `requestAnimationFrame(frame)`.
- **Grafik döngüsü:** `cvLoop(now)` (1939–1940): `requestAnimationFrame`, `sizeCv()`, `drawChart(now)`, `hud()`. `S.view==='auto'` iken çizim atlanır.
- **Sayaç:** `setInterval(...,1000)` (1942): `S.ptm` (oynama süresi, ms).
- **Robot tick:** `setInterval(robTick, 100)` (1258).
- **Bobby tick:** `bobTick` (120 ms, 1381).
- **Ana UI yenileme:** `function ui()` (1876). Sürücüsü: `renderSide`, `renderLev`, `renderShop`, `renderRobots`, `robUI`, `bobUI`, `checkOpen`, `cashKick`, `applyPC`. `ui` çoklu sarmalanmış: 1604, 1650, 1689, 1769, 1790, 1793, 1808 (her biri öncekini çağırır; `preScreen()` 1688).
- **Kare içi sınırlar:** `RLAST` 250 ms.
- **Tur kontrolü:** `start()` (1847), `finish()` (1859), `ready()`.
- **Oto-tur:** `autoToggle()` (1601), `updAutoB()` (1603).
- **Başlatma:** satır 1946–1955: dil, `menuInit`, `menuRender` (oyun menüyle duraklar, `PAUSED=true`), `setView('main')`, `ready()`, `sackIntro(false)` (S.food varsa), final sahnesi (`S.over`).
- **Duraklatma:** `PAUSED` / `PAUSE_AT` (satır 511). Ana menüde ve ayar penceresi açıkken süre dolmaz.

## 6. Arayüz

### Mağaza kartları
- `card(k, ic, title, state, sg2, btn, tp, cls)` (974): `.sc` kutu, `INFOT` bilgi ikonu.
- `go(a, cost, ok)` (975): satın alma butonu `data-a`, `data-dis` yetersizlikte. `$` ile `cp(cost)`.
- `goU(a, cost, ok)` (977): ilk açılış kilit butonu (`.unl`).
- `tg(a, on)` (980): AÇIK/KAPALI anahtar (`.sw`).
- `seg(n, m)` (953): segmentli bar. `vseg`, `lockN(k, title)`.
- `renderShop()` (983 civarı): tüm kartların HTML'i; `key` ile değişim kontrolü (SH önbelleği).
- **Satın alma dispatcher:** `$('#shop').onclick` (1005–1020). `data-a` değerleri: `cup, lup, rb, rlup, rlev, bup, cpup, bau, au, aup, tct, tcu, pc2, spc, radd/racc/rbt/rcs/rkal` (robAct), `fb`. `data-feed` mama (`feed`), `data-bobc` Bobby bilgi kutusu.

### Sekmeler ve sol panel
- `renderSide()` (957): katalog sekmeleri `#tabs` (`data-cat`), coin listesi `#list` (`data-i`, `data-info`), kilitli coinler `ICN.lock`. `#list` tıklama (1020 sonrası): `G.ci`, `G.lev = 2^(ll-1)`, `ready()`.
- `setView(v)` (1307): `main` / `auto` (Ana PC / Otomasyon Merkezi). `#stabs` tıklama (1651).

### Modal, menü, bitiş sahnesi
- **Ayarlar/modal:** `G.mod` (`'s'` ayarlar, `'i'` bilgi, `'h'`?) — `renderMod()` (1813), `openTrade`... `#modal` (469). Ayarlar anahtarları `tg()` ile: `data-set="test"` (1814) dahil.
- **Ana menü:** `menuLogo()` (1553, piksel yazı `TRADING IDLE`), `menuInit()` (1561), `menuRender()` (1563, `data-m="play"`), `menuShow()`/`menuHide()` (1569–1570). Klavye gezinmesi: `MENU={screen,idx}` (1552).
- **Bitiş:** `endGame()` (1098): `S.over=1`, zamanlayıcıları temizler, `save()`, `playFinal(false)`. `finalText()` (1099): `FINALMSG` + oyun süresi. `showEndText(instant)` (1100). `playFinal(skip)` (1108): çuval/mama ile final animasyonu. `#again` düğmesi `resetAll`.
- **Final mama:** `sackIntro(bool)` (1331). `S.food` açık ise açılışta çalışır.
- **Tur sonu özeti:** `showReceipt()` (1204), `hideReceipt()` (1212), `#rcpt`, `#receipt`.
- **Spot/karartma:** `spot()`, `spotClear()`, `spotNext()` (1315–1317), `spotNow(get,msg)` (1592). `#spot`, `#sdim`, `SPQ` (1314).
- **Toast/ipucu:** `toast(t,bad)` (914), `tipShow` (1543), `tipHide` (1542).
- **Haber bandı:** `showNews()` (1415), `#news`, `#newst`.
- **Kedi/Bobby:** `introCat()` (1692), `silDraw` (1730), `silFocus`, `silNext`. Kedi "SİL" ekranı `#sil`/`#silc`.

## 7. I18N ve L() çeviri sistemi

- **Sözlük:** `const I18N = { en: {...}, pat: [...] }` (1492). `I18N.en` tam metin eşlemesi; `I18N.pat` regex kalıpları (`$1`, `$2` yakalama grupları).
- **Dil seçimi:** `LANG` (`'tr'` varsayılan, 511); ilk açılışta `?lang=` → `S.set.lang` → `localStorage 'ti-lang'` → `navigator.language` (1947). `setLang(l, doSave)` (1532).
- **Çeviri fonksiyonu `L(s)`** (1526): TR ise değişmez; EN ise tam eşleşme, sonra `I18N.pat`, aksi halde orijinal. Boşluklar korunur.
- **DOM çevirisi:** `trNode(n)` (1528) text node'ları çevirir; `trTree(root)` (1529); `TROBS` MutationObserver (1530) yeni eklenen düğümleri ve değişen metinleri izler. `_orig` (WeakMap'a benzer) orijinal Türkçe metni saklar.
- **Takma ad:** `TT(s)` = `L(s)` (1586).
- **Çeviri kapsamı:** Kod içinde doğrudan `'...'` yazılan metinler `L()` ile geçer; `renderShop`, `renderSide`, `renderMod` gibi çizimler `L()` kullanır. `hud()` (1937) `L(c.n)` kullanır. Tam kapsam doğrulanmadı.
- **Yerel gölgelemeler:** `const L=` tanımları (544, 1293, 1811, 1899) fonksiyon içi yerel değişkendir ve global `L()` fonksiyonunu gölgeler. Bu fonksiyonların içinde `L(...)` çağrısı yapılırsa hata çıkar. Bu çağrılar bu kod tabanında yapılıyor mu, doğrulanmadı.

## 8. Ses

- **Müzik motoru:** `MUS` (1610) `{ctx, next, step, bar, tm, last, bpm:96}`. Frekans `MF(n)` (1619) = `440×2^((n−69)/12)`.
  - `mTone` (1612), `mNoise` (1613), `mKick` (1614), `mMeow` (1615), `mBark` (1618), `mPad` (1623), `mNote` (1624).
  - `musTick()` (1625): 60 ms aralıklı planlayıcı (`setInterval(musTick,60)`, `musStart` içinde).
  - `musStart()` (1641): `AudioContext` oluşturur, ilk kullanıcı etkileşiminde (`pointerdown`/`keydown`, 1647) tetiklenir.
  - `musSync()` (1644): `S.set.mus` ile `suspend`/`resume`.
  - `musFast()` (1611): boss yaklaşınca tempo artışı (`k===3` veya katalog kapalı).
- **Efekt motoru:** `SX` (1655) `{ctx, out}`. `sxCtx()` (1656), `sxTone` (1657), `sxNoise` (1658), `sfx2(k)` (1659) — `k`: `unlock`, `crt`, `meow` vb.
- **Eski efekt motoru:** `tone(f,d,t,v,dl)` (917), `sfx(tier)` (918, `S.set.snd`), `sfx2` yeni. `sfx('A'|'B'|'C'|'X')`.
- **Ayar anahtarları:** `S.set.snd` (efekt), `S.set.mus` (müzik) (1648 civarı varsayılan 1).

## 9. Testler

Hepsi `window.*` ile açık (1449, 1471):

- **`runTradeTests()`** (1425): `TRADE_CASES` 6 vaka `[alış, satış, kaldıraç, beklenen%]`. Her biri üç yolda (elle `openTrade('Sen')` + `settle`, Bobby `openTrade('R', ..., lev)`, robot `rOpen`/`rSettle`) çalışır; para (`S.cash` farkı) ve yüzde beklentiyle karşılaştırılır. `console.table`. Test sırasında `_tBackup`/`_tRestore` ile durum korunur, `S.set.snd=0`. Bağımsız nakit `1e6` kullanır.
- **`runRobotE2E(lev=16, ci=1)`** (1440): tek robot, gerçek grafik (`genK`, `crashEv`, `botPlan`), gerçek `rOpen`/`rSettle`/likidasyon. Kâr yüzdesini `calculateTradeResult` ile karşılaştırır. Sonuç `console.table`.
- **`runBobbyTests()`** (1453): `BOBBY_CASES` 6 vaka `[fiyat, alış, satış, kaldıraç, beklenen%, beklenen para]`. Her vakada `openTrade`/`rOpen` yolları eşlenir (nakit 1e7). Beklenen para `SC = COINS[ci].p/p0` ile ölçeklenir.
- **`runBobbyE2E(ci=1, lv=8)`** (1463): gerçek `botStep` ile 0–15 sn arası tüm turu çalıştırır (adım 0,01 sn). `settle` sarmalanır; her işlem `log`'a yazılır. Toplam bakiye değişimi işlemlerin toplamına eşit mi diye kontrol eder.
- **Dikkat:** Bu testler `S.cash` değerini 1e6–1e9 olarak değiştirir ve `_tRestore` ile geri alır. Hata durumunda `finally` çalışır.
- **Sayfa kısayolu:** `?nomenu` ile menü atlanır (1692, 1704, 1708, 1741, 1756, 1766, 1802, 1947). Testler için kullanılır.

## 10. CSS ve HTML yapısı

- **CSS (14–442):** bölümler `/* --- ... --- */` ile işaretli:
  - 14–20: kolon/ana yapı; 44–82: sahne; 83–91: alt paneller (sol mama, sağ kedi); 92–111: mağaza (mantar pano); 112–131: paneller; 132–137: sistem çubuğu; 138–143: Otomasyon Merkezi; 144–151: robot deposu; 152–163: karartma + spot; 164–168: bölüm başlıkları; 169–186: ARAYÜZ KONFORU "Yumuşak"; 187–202: Bobby paneli; 203–207: haber bandı; 208–212: sayı fontu (5x7 piksel); 213–219: boss ekranı kırmızı kenar; 220–249: sanat/palet; 250–278: butonlar ve ipuçları; 279–295: ANA MENÜ; 296–…: grup kutuları, renk.
- **Telefon/rotasyon (442–447):** yatay oyun, dikeyde 90° döndürme (`html.rot`, `#rot`).
- **HTML gövdesi (448–480):**
  - `#stage` (sahne) içinde `#left` (sol panel), `#scene` (455), `#mon` (monitör, 458), `#screen` (459), `#cv` (460), `#right` (472), `#end` (476), `#menu` (477), `#sil` (478), `#pop` (479), `#fl` (480), `#toast`, `#tip`.
- **Dinamik ekleme:** `#modal` `#stage` içine taşınır (1586 civarı), `#auto` `#screen` içine taşınır (1597 civarı).

## 11. Hile ve geliştirici kancaları (QA için kritik)

1. **Test kipi (`S.set.test`) — para enjeksiyonu:** `ui()` (1876) içinde `if (S.set.test && S.cash < D(500000,'No'))` ise `S.cash`, `S.lc`, `S.stp`, `S.tot` değerlerini `D(1000000,'No')` seviyesine yükseltir. Açma anahtarı ayarlar penceresinde `data-set="test"` (1814). Bu kip açıkken oyuncu sınırsız para alır. Ayrıca `lc` ve `tot` de artırıldığı için açılma ve kazanç takibi etkilenir.
2. **`window.*` açık fonksiyonlar (1449, 1471, 1148):**
   - `window.runTradeTests`, `window.runRobotE2E`, `window.runBobbyTests`, `window.runBobbyE2E`.
   - `window.__fin` (1148) ve `__finGo` (1147): final sahnesini tetikler (ayrıntısı okunmadı, doğrulanmadı).
   - `window.menuShow`, `window.menuHide` (1572).
3. **`?nomenu` URL parametresi:** ana menüyü, tanıtım ekranını (`introCat`), mama sahnesini atlar. QA için hızlandırır.
4. **`?lang=en|tr`:** dil zorlar (1947).
5. **Zaman hızlandırma:** Zaman Kapsülü (`S.tc` 2–6x, `S.tcOn`) oyun saatini hızlandırır (spd()). Gerçek satın alma gerektirir.
6. **Konsol üzerinden doğrudan durum değişimi:** `S` (global `let`) — `let S` modül kapsamında değil, script düzeyinde. Tarayıcı konsolunda `S` erişilebilir (ayrıca `G`, `COINS`, `save`, `loadSave`). Bu iki satırdan çıkarım, doğrulanmadı (script `"use strict"` ile çalışıyor, `let` global lexical scope'tadır, konsolda erişilebilir).
7. **Bobby/robot "gizli" değerler:** `ROBD`, `ROBF`, `RERR`, `ERRC`, `BOBS` arayüzde gösterilmez (yorum). QA için kaynak değerleri buradan okunur.
8. **localStorage silme:** `resetAll()` (1200) "Her şeyi sıfırla" butonunun işlevi (`S=defS(); save()`).

## Doğrulanmadı / bulunamadı

- `ui()` (1876) gövdesinin tamamı okunmadı; yalnız ilk satırları ve yardımcı çağrı listesi.
- `sackIntro`, `renderMod`, `bobBubble`, `setBob`, `robUI` içleri ayrıntılı okunmadı.
- `RC` (Bobby seviye maliyet dizisi) ile `RLC`, `TCC`, `OTC` değerlerinin tam sayısal çıktısı hesaplanmadı (formüllere dayalı: `sig2` ve `RMP` ile yuvarlanır).
- `window.__fin` ve `__finGo` (1147–1148) için davranış ayrıntısı okunmadı.
- `yedek/` yedek dosyası ile ana dosya arasında içerik farkı karşılaştırılmadı (yalnız boyut aynı: 299419 bayt).
- `L()` gölgelenmesinin çağrı düzeyinde gerçekten bir hataya yol açıp açmadığı test edilmedi.
- Testler çalıştırılmadı (yalnızca okundu).

## Ne değişti / Ne test edildi / Ne riskli

**Ne değişti:** Hiçbir proje dosyası değiştirilmedi. Yalnız bu harita `/tmp/claude-0/-home-user-trader-cat/a538f2c1-40e5-543b-bf48-f5168a138070/scratchpad/kod-haritasi.md` olarak yazıldı.

**Ne test edildi:** Kodun kendisi okundu; `runTradeTests`, `runBobbyTests`, `runRobotE2E`, `runBobbyE2E` çalıştırılmadı.

**Ne riskli:**
- `S.set.test` kipi, açıkken para enjeksiyonu yapar; üretimde açılabilir olduğu için QA sonuçları bu kipe bağlı olabilir.
- `window.__fin`/`__finGo` gibi geliştirici kancaları yayında açık.
- Oyun durumu tek `localStorage` anahtarında ve BigInt ile JSON dönüşümünde tutulur; sürüm migrasyonları (`ov<42` gibi) karmaşık ve test edilmemiş olabilir.
- `"use strict"` iki kez yazılı (zararsız); `const L` yerel gölgelemesi (544, 1293, 1811, 1899) çağrı yerlerinde hataya yol açabilir.
- Çok uzun satırlar (base64 görseller, 8 KB üzerinde satırlar) düzenlemeyi ve diff okumayı zorlaştırır.

## v60 (2026-11-29): prestij, ekonomi v2, dar sütun, hareket dili

Satır numarası yerine `grep -n` ile ara:
- **Saf bölüm** (`/*PURE-START*/` … `const BONEC`, sim de yükler): `PMOD` (Şanslı Pati), `nzAt`/`NZF` (grafik gürültüsü, `ratioAt0` içinde), `calculateTradeResult(b,s,lev,stake,m)`,
  `PRICE` + `COINS` (fiyat merdiveni; `c.c0` = baz volatilite maliyetleri), `BMAXL/BMAXR`, `RC`, `rlcost`, `SPCP`, `RSLOT/RACCC/RLEVC`, `FOOD` (let),
  `BTM/RTM` (tur başı işlem sınırı), `STK` (pozisyon payları), `RVMAX`, `PRG`, `PATI`, `TREE`, `econ`, `UTH/UFD`, `needU/needF/foodP`.
- `let E=econ(...)`, `TMOFF` — `save` tanımının hemen üstünde.
- **Prestij bloğu** (`v60 PRESTİJ: koşu (S.pr` yorumu, `function cvLoop`'tan önce): eski kayıt dönüşümü (`PRMIG`), `applyCost` (fiyat çarpanı),
  `levC`, `econSync`, `tmod`, `nextLocked`, `stageNeed`/`checkOpen` (yeniden tanım), `openFood`, başarım izleme (`settle`/`finish` sarmalayıcıları),
  `renderSide` (yeniden tanım: koşu kilidi + mama satırı), `buyFood`, `finalGuide` (yeniden tanım), `foodFed`, `prestigeFeed` (pati damgası),
  `newRun`, `startPerks`, `treeHTML/openTree/closeTree/treeClick`, `patiBtn`. Ardından `start` sarmalayıcısı (prestij bekliyorken tur yok),
  `buzz` (titreşim), `fsToggle` (tam ekran).
- **CSS:** `</head>` öncesindeki son `<style>` blokları: v60 prestij arayüzü (`#ptree`, `.tk.food`, `#patib`), v60 düzen (sütunlar `--cw`=%70,
  `--cw0`, `--pk` hayvan ölçeği), dar sütun sıkıştırma, hareket dili (`--e-out`, `--e-spr`, `#pstamp`).
- **fit():** `cw0` eski sütun genişliği, `cw=cw0×0,7`, `sw=W-2cw-40`; masaüstü de artık `--cw/--sw` ile çizilir.
- **Test:** smoke.js'e prestij akışı ve v49 kayıt dönüşümü eklendi.

## v68 (2026-12-04): Analiz, ferah düzen, 3B katalog, başarımlar

`grep -n` ile ara; hepsi son `<script>` sonundaki "v68 BAŞLA" bloğunda ve `</head>` önündeki `<style id="v68">`'de:
- **Saf bölüm:** `AMAX`, `NWS`, `newsGen(an)`, `c.a0` (Analiz fiyatı), `genK(..., an)` dördüncü argüman.
- **Analiz:** `news68` (oyun döngüsünde `setPrice` sonrası), `NH68`, `nshow68`, `pulse68`; `renderShop` içinde `aup68` kartı ve Volatilite kilidi.
- **Düzen:** `fit68`, `rc68`/`icons68` (sağ üst ikonlar), `up68`/`upBuy68` (3 kart), `tabs68`, `pg68`/`pgh68`/`tag68` (Mağaza sayfaları), `lay68`, `bobE68`, `mon68`, `desk68`.
- **Katalog listesi:** `renderSide` sarmalayıcısı (`renderSide.k68` anahtarı), `kav68`, `kOpen68`, `khead68`, `svOf68`, `post68`, `fitx68`, `fixK68`.
- **Düşüş:** `drop68`, `dropNext68`, `autoDrop68`, `katDrop68`, `watch68`; `revealCard67` yönlendirmesi.
- **Eğitim:** `vt68Show`, `vtWatch68`. **Başarım:** `ACH68`, `ac68`, `check68`, `mig68`, `openAch68`/`achRender68`. **Bildirim:** `bq68`, `bp68`. **Ayarlar:** `set68`.

## v69 (2026-12-04): masa fiziği, lamba askısı, piksel katalog, Bornoz ve Koşu Yeleği

`grep -n` ile ara. Kodun çoğu son `<script>` sonundaki "v69 BAŞLA … v69 SON" bloğunda, CSS'i `</head>` önündeki `<style id="v69">`'de. Belge: `docs/tasarim/v69-tasarim.md`.

### Bloğun dışındaki kancalar
- `charTick` içinde `catO69(o,now,eating)`, `bobTick` içinde `dogO69(...)`.
- Kap çiziminde `!G.bone69`: kemik birleşince parçalar çizilmez.
- `catOutfit3` 'kbornoz', `dogOutfitBody3` 'dyelek'.
- Taşınan kemik: `dogGrid3` `o.carry`, koyu kontur.

### Dünya ve döngü
- Durum: `PH69` (cisimler `b`, lamba, ip `rope`, geometri `g`).
- Temel: `rnd69`, `phOn69`, `sm69`/`rS69`/`c2s69`, `geo69`/`regeo69`, `floor69`.
- Döngü: `loop69` (1/120 sn, ≤ 4 alt adım), `step69`.
- Çarpışma:
  - `coll69`, `cpt69` (kedi/Bobby temasında `b.pet`).
  - `boxHit69`: lamba dönmesiyle birlikte.
  - `pairs69` / `pair69`.
- Uyuma ve oturma: `sleep69` (`stab` oturma, basamak kenarı `snapDX`), `seat69`, `shrug69`, `bodyA69`.
- Görünüm ve etkiler:
  - `render69`.
  - Etkiler: `impact69`, `dust69`, `shake69`, `spill69`.
- Tutma: `relV69`, `grab69`.

### Nesneler
- **Paket:** `BAG69`, `bagSpawn69`, `bagRest69`, `startDrag`/`cancelDrink` sarmalayıcıları, yakalama aşamalı `pointerup`.
- **İkram:** `TR69`, `trBody69`, `trRest69`.
  - Sarmalayıcılar: `sackIntro`, `treatRest`, `giveTreat`, `pourSeq`.
  - Temizlik: `clear69` (`newRun`/`endGame`/`resetAll`).
- **Lamba:** `lampStep69`, `lampRender69`, `lampKick69`, `lampToggle69`.
- **Askı:** `anchor69`, `ropeInit69`, `ropeStep69`, `kick69`, `ropeClick69`, `ropeRm69`, `ropeUI69` (`#rh69`), `ropeRender69` (`#rope69`).

### Tepkiler ve kıyafetler
- **Tepkiler:** `CA69`/`DA69`, `anim69`, `hit69`.
  - Kedi: `catReact69`, `catO69`, `look69`.
  - Bobby: `dogReact69`, `dogO69`.
  - Her karede: `animTick69`.
- **Bornoz:** `groomOn69`, `groomStart69`, `groomPose69`; `#catw` için yakalama aşamalı tıklama.
- **Koşu Yeleği:** `FE69`, `yelekOn69`.
  - Kemik: `boneCanvas69`, `bonePart69`, `boneBody69`, `boneThrown69`, `boneMerge69`, `boneSplit69`, `bowlRedraw69`.
  - Getirme: `actor69` (`#dog69`), `fetchGo69`, `fetchTick69`, `fetchAbort69`.

### Katalog ve ayar
- **Katalog:** `dropNext69` (`dropNext68` yerine), `paper69`, `mix69`, `catSize69`, `CW69`.
- **Ayar ve eşitleme:** `set68` sarmalayıcısı (`data-set="phys"`), `treeHTML` sarmalayıcısı (`.sp69` notu), `sync69`, `physDef69`.
- **Başarım ve dükkân:**
  - Başarımlar: `groom69`, `fetch69` (`ACH68`'e eklenir).
  - Sayaç: `acc69`.
  - Dükkân ürünleri: COS `kbornoz`, `dyelek` (60 puan).

### Test
- Test arayüzü: `window.ph69`.
  - Alanlar: `PH69`, `FE69`, `CA69`, `DA69`, `BAG69`, `TR69`, `anim69`.
  - İşlevler: `seed`, `bag`, `geo`, `kick`, `thrown`, `go`.
- Smoke: "3n) v69" (1920×1080) ve "3o) v69 telefon".

## v70 (2026-12-06): olgun görünüm, döngüsüz müzik, siren, 48'lik piksel kedi
`grep -n` ile ara. JS son `<script>` sonundaki "v70 BAŞLA … v70 SON" bloğunda, CSS `</head>` önündeki `<style id="v70">`'de. Belge: `docs/tasarim/v70-tasarim.md`.

### Görünüm
- CSS belirteçleri `#stage`'de: `--r-card/--r-btn/--r-chip/--r-pan`, `--tx70a/b/c`, `--e70`.
- Tek birincil düğme: `pri70()` (250 ms), sınıf `.pri70`.
- Tamir etiketi `fix66Sync` içinde ("ONARIM GEREKLİ", "$4 · Onar"). Ay `.moon70` (`room62` içinde 8×8 SVG).
- Haber şeridi boss'ta `--nt70` (`.screen.bossin`).

### Müzik
- Veri: `M70K` (tonlar), `M70C` (akor aralıkları), `M70P` (maj/min/boss diziler), `M70PEN`, `M70VOL`, `m70rng`, `m70wave`.
- Motor: `m70make(c,dest,{seed,boss,gap,vol})` → `st.sched(ufuk)`, `st.sets` (`key,bpm,t0,t1,mh,secs`), `st.osc`.
- Çalışma: `M70`, `mvol70`, `musStart`/`musSync` sarmalayıcısı, `mBoss70` (boss girişi + giriş sesi), visibilitychange sönme.
- Eski motor `window.__musTick0` (yalnız test).

### Siren ve kedi
- Siren: `SIR70`, `sirenG70(fr|'rm')`, `sirenDraw`/`sirenSet` yeniden tanımlı (`SIREN.on/out/fr/t/ot`).
- Kedi: `CAT70`, `cat48(g)`, `catCanvas3` sarmalayıcısı (`window.__cat64` eski çizim).

### Ayarlar ve test
- Ayar satırları `set68` sarmalayıcısında (`data-set="mvol"`, `data-set="mgap"`), yakalama aşamalı tıklama.
- Test arayüzü `window.m70` (`make`, `M70`, `cat48`, `sirenG70`, `SIR70`).
- Smoke "3p) v70". Müzik denetimi: `araclar/qa/muzik70.js`.

## v71 (2026-12-06): işlenmiş metal monitör ve sol panel
`grep -n` ile ara. JS "v71 BAŞLA … v71 SON" (v70 bloğundan sonra), CSS `</head>` önündeki `<style id="v71">`. Belge: `docs/tasarim/v71-tasarim.md`.
- `SCR71`, `SCR71P`, `scr71(k)`: 4×4 vida sprite'ları → `--scr71a..d` (documentElement).
- `SW71`: monitör köşe → oluk eşlemesi. `hw71()`: `.sw71` vidalar (monitör + `#left` rafı), `.sp71` yansıma, çenede `.gr71` ızgara ve `.mp71` model plakası (`S.pr>=1` iken yazılı).
- `tick71()` 300 ms: `hw71` + `S.fix` 0→1 yansıması (RM'de yok). `ui` sarmalı `hw71` çağırır. Test: `window.v71`.
- CSS değişkenleri: `--grain71/--grain71v`, `--lw71` (`html.lampoff` → .06), raf `--rk71bg/bm/bd/r/sh` (eski `#left::before` kuralı), cep `--tk71bg/sh/hv/lk/bs/bson/on/onsh` (eski `#list .tk` kuralları).
- `khead68` işaretlemesi: `.kn71` numara, `.sj71/.ss71` yıldız sayaçları; "Katalog N" metni yok (yalnız `aria-label`).
- Smoke "3q) v71".
- v71b: `--pm71a/b/c/g` (tema metali), `#up68` vidalar arka plan katmanı, `#cashp` eski kuralı `--rk71*`'e bağlı; smoke "v71b sağ panel metal".

## v72 (2026-12-06): coin kataloğu tepsileri + kısa pencere
- CSS `<style id="v72">`: `.tr72` tepsi (tema değişkenleri `--kt-acc/0/1/ink-l/g/pocket/pocket-hv/on/bar/price/lock`, `data-k` 0..3), `.th72` başlık (sticky, `data-kh`, `--kc`), `.tb72` oluk, `.cc72` kart (`.so72` yuva + `coin62`, `.cb72` → `.r1` ad/yıldız `.s72`/BOSS `.bs72`, `.r2` fiyat `.pr72` + H çipi `.h72`, `.r3` Lv + `.lb72`), `.boss::before` çizgi, `.lk/.nx` kilitli/sıradaki. İkram kartı `--tx-1/--gold-400` yerel değişkenlerle krem zeminde.
- JS "v72 BAŞLA … v72 SON": `CATC[2][0]='#9B8CFF'`, `KT72`, `BIC72` 8×8 başlık ikonları, `vis72(k)`, `card72(i,nl)`, `tray72(k,nl)`, `renderSide` sarmalayıcı (v68 akordeonu çağırmaz; anahtar `renderSide.k68`), `scroll72(el)`, klavye Enter/Space, `katDrop68` hedefi tepsi başlığı. Test arayüzü `window.v72`.
- Oda kurucusu (`grep -n "win=tel"`): pencere `h:300`, ay `top:gh-118`, şehir `bottom:-84px`.
- Smoke "3r) v72" (6 kontrol).

## v73 (2026-12-10): gümüş metal, sağda mağaza, hava durumu, fiyatlar
- Saf bölüm: `ANM=[45n,120n,300n]`, `VLM=[100n,250n,625n]`, `LVK73=15n` (Kaldıraç ×1,5; `levC` içinde `*LVK73/10000n`). Sim: `G.LVK`, `lcost` ile çarpılır.
- CSS `<style id="v73">`: belirteçler `--m73-case/plate/plate-hi/plate-lo/well/well-hi/card/card-hi/card-on/ink/ink-2`, monitör `--mon-face-*` gri; `#left::before` tek levha, `#cashp`/`#v62c` oyuk, `#ch73`, `.cc72` kart, `.uc68`/`.ui68` küçük, `#stage #mon` düğme değişkenleri, `.shop73 #right` levha (`::before`) + oyuk (`::after`, üst `--wt73`), `#dbar.ln73`, `#rb73`, prestij `#ptree` kuralları (`.k1map.m67`, `.tc67`, `.nd67`, `.ps-*`), `.mir65{display:none}`.
- JS "v73 BAŞLA … v73 SON": `G.tab68` sabit `coins`; `TEL73`, `WIN73`, `lay73()` (`ui` ve `lay68` sarmalanır + 250 ms denetim); `drop68` hedefi `#pgh68`; `renderSide` `.v-coin` satır içi stilini siler; hava `WX73`, `wxState73`, `wxDraw73`, `wxTick73`, `window.wx73={state,set,storm,draw,fly}`; `SVG68.lens`; `#pac` gizli; `drinkTick` sarmalayıcı (`--p73`); `refPen73`; `BC73`, `mapHTML`/`link67` sarmalayıcılar; `mirrorHTML` boş, `G.try65=''`, `shopHTML` `data-try` siler.
- Oda kurucusu (`grep -n "win=tel"`): pencere kanvası `.wx73`; telefonda `x: st.offsetWidth-288`; oda anahtarı telefonda sahne genişliğini içerir.
- Kedi `catGrid3`: "v73" yorumlu bloklar (kuyruk kalın + püskül, dış kenar bukleleri, `curl73`, kafa kabarık kenar + perçem).
- Smoke "3s) v73" (9 kontrol).


## v74 (2026-12-11): parlak gümüş paneller, siyah parlak düğmeler, tek kutu Pati Ağacı, oranlı fiyatlar
- Saf bölüm: `ANM=[600n,1500n,3750n]`, `VLM=[500n,1250n,3125n]` (binde, coin fiyatı × oran), `KM74=[1000n,1200n,1200n,1200n]` (Katalog 2–4 ×1,2), `ladd68(ms,PP,k)` = `sg2r(PP*x*KM74[k]/1e6)` (en az $1); `FK68` artık etkisiz (2700). `UTH[0..3]`, `ITEMP` v74 kalibrasyonu.
- `levC`: `sg2r` (yuvarlama) + `*KM74[c.cat]`; oran her coinde 3/6/12 × P (Kat.2+ ×1,2). Sim: `G.KM`, `lcost` içinde.
- CSS `<style id="v74">` (v73 stilinin altında): belirteçler `--sv74a/b/sh`, `--bk74/h/sh`, `--wl74/sh`, `--gr74/sh`, `--ink74/lt74/dm74`, `--au74/cy74/gn74/rd74`; sol `#left` (`--rk71*`), `#v62c` gömme ekran, `#ch73` kazıma, `.th72` gümüş başlık, `.cc72` siyah kart; `#up68`, `.uc68`, `.ui68`, `.ub68`, `.lv68`; mağaza `#stage#stage.shop73 #right` (`--card-bg`, `--gold-*`, `--up-*`, `--tx-*`); `#stage #mon` düğme değişkenleri; prestij `.k1map.m67`, `.tc67`, `.nd67`, `.p2-det`, `.pc-tabs`, `.ps-*`.
- JS (v73 bloğu): `HC74` dal başlık renkleri, `mapHTML` sarmalayıcısı `--hc74`/`--bc` verir; `link67` çizgileri #D5DAE0 / #5A616C.
- Smoke "3s) v73" içinde v74 renk/fiyat/ağaç kontrolleri; v67b fiyat beklentileri 5/13/31.

## v75 (2026-12-11): gümüş monitör, tek sağ panel, renkli kataloglar, Prestij sol ray
- CSS `<style id="v75">` (v74 stilinin altında): belirteçler `--sv75a/h/b/p`, `--pri75/t/d/dt`; monitör `--mon-face-*` + `--sheen71/--diag71/--brush71` üzerinden; telefon çerçeve `--frs:16px;--frc:44px;--frh:718px`; katalog `.tr72[data-k]` → `--kt-acc/--t75/--h75/--k75a/--k75b`, `.kn75`, `.dt75`, `.poor` kilit (`--lk75`); Prestij seçicisi `html body #stage×7 #ptree` (telefon `#stage.tel…`), `.pc` ızgarası 280px | 1fr, `.pc-h/.pc-f` `display:contents`; `em.pz75` fiyat rozeti.
- JS "v75 BAŞLA … v75 SON" (v73 SON'dan sonra): `fit75` (telefonda yan panel +32), `stand75`, `lay73` yeniden (`#up68` → `#right`, `off75`), `tag68`/`pg68` (tek liste), `CATC` yeni renkler, `card72`/`tray72`/`treeHTML`/`nd67`/`detHTML` sarmalayıcıları, Esc, `bnPlace` yeniden (masa: kupa solu, ekran üstünde; telefon: `#hN`; Prestij açıkken altta), `lbl75` (Süre/Değişim), `revealCard67` ve `popNext` Prestij açıkken bekler.
- Kanvas "Hazır" ipucu (`grep -n "Hazır! Başla"`): `POPON` ya da `.rc67` varken çizilmez.
- `BUILD='v75 · 2026-12-11'`. Smoke: v75 tek sağ panel, H6 bildirim kesişmez, v75 renkler (kasa/para/katalog).
- **v75b:** Prestij CSS/JS (sol ray, `pz75`, `treeHTML`/`nd67`/`detHTML`/`txTxt` sarmalayıcıları) kaldırıldı → v74 düzeni. `card72` sarmalayıcısı `.r3` yerine `.lv75w` (`.lv75` rozet + `.lb72` çubuk), `tray72` sarmalayıcısı `.kn75` + `.pg75` ekler. CSS `#stage×4 #list` ile `.tb72` 2 sütun ızgara, `.cc72` dikey kart; telefon `#stage×4.tel #list`. Telefon çerçevesi `--frs:30px;--frc:72px;--frh:676px`.

## v76 (2026-12-11)
- JS "v76 BAŞLA … v76 SON" (v75 SON'dan hemen önce): `desk76` (masada `#dk76`: `.tn76` başarım kâğıdı, `.ds76` mini dükkân), `intro76` (`S.in76`), `pcb76` + `restart76/doRestart76` (Prestij tuşu basılı tut, `LP76`), `treeHTML` sarması (`.sh76` dükkân aç düğmesi, `.rs76` baştan başla şeridi), `closeTree` sarması, `auto76` (sekme adları), `renderRobots` sarması (`.shd` başlık), `drawTile` sarması (bölme gölgesi imp68), `food76` (ikram satırına kaydır), `#right` zemini imp68.
- `dropNext69` içinde kâğıt sürükleme (`body.onRelease`, `pointerdown → grab69`, `bt._drg`). `drawTile`: boş yuva kesik çerçeve, çubuk göstergeler.
- Fiyat: `SPCP=COINS[7].p`, `RSLOT` başı `COINS[8].p`, `RACCC` başı Omega ×1,2. `SHOPP=5`. Besleme `--p73` = `1-(1-p)^2.4`.

## v77 (2026-12-12)
- JS "v77 BAŞLA … v77 SON" (v76 SON'dan hemen sonra), `<style id="v77">` (v75 stilinden sonra).
- `#up68` tıklama dinleyicisi (Yükseltmeler hatası). `lc77()`: `#left::before` `clip-path` alt payı `--lc77` (katalog kapalıyken bakiye altı), `--lt77` geçiş süresi; `catOpen67` sarmalı `gr77`.
- `lay73` sarmalı: mağaza kapalıyken `#right` yüksekliği = `#up68` + 10, yükseklik geçişi 1,1 sn. `openShopAnim` yeniden: `body.rv77s` + `--i77` sırası.
- `renderSide` sarmalı: yeni görünen tepsi (k>0) `G.an77[k]` zamanı, `.tr72.in77` + `--d77` (yeniden çizimde kaldığı yerden).
- `CU77/JK77`, `rp77()` (ödenmemiş coin/yıldız, `S.rp77={pr,c,j,s}`), `cf77()` onay penceresi `#cf77`; `restart76` artık `cf77`'yi açar. `icons68` sarmalı: Prestij tuşu `S.pr≥1`, kupa `S.cos.shop`.

## v78 (2026-12-15)
- JS "v78 BAŞLA … v78 SON" (v77 SON'dan sonra), `<style id="v78">` (v77 stilinden sonra). Saf bölüm: `ANM/VLM`, `ks10.c`.
- §1 `kst78()` + `newRun` sarmalı (Kestirme). §3 `upN78/upD78/maxed78`, `checkOpen` yeniden (coin = önceki coin bitti; ikram `needF`), `stageNeed` coin için 1n, `goal62` sarmalı (`nob78`), `upBuy68` sarmalı.
- §4 `autoDrop68` yalnız `S.auto68=1`; `lay73` sarmalı (`!S.shop67` → `#right` gizli); `openShopAnim` sarmalı. §5 `ST78`, `pips78`, `card72` yeniden (`.cc78`).
- §6 final sokak: `SK78`, `sk78Start(done)`, `playFinal`/`showEndText`/`resetAll` sarmalları, `window.sk78`.
- Grafik (v78 dışı, yerinde): `sizeCv` DPR ölçeği, `tGrid78(K,tn,PW)`, `drawChart` ızgarası, ölçek `kf=1-0.9^(dt/16.67)`. Kilitler: `renderShop`, `#shop` onclick, `up68()`.

## v79 (2026-12-16) — şartname `docs/v79-prompt.md`
- JS "v79 BAŞLA … v79 SON" (v78 SON'dan sonra), `<style id="v79">` (v78 stilinden sonra). Saf bölüm: `ACH79` (16 başarım, `k` eşikler, `p` puanlar), v79a eşik ×1,5 / genlik −%25.
- `KEEP79` = `newRun`'ın koruduğu alanlar (her aşama ekler). Yükleme öncesi ham kayıt `RAW0` (göçler `!/"alan"/.test(RAW0)` ile bir kez).
- **v79a Wi-Fi:** `W79`, `tier79(ci)` (ping kademesi 1–8), `P79/ping79/png79` (gösterge `#png79`), `PD79/dly79/order79/fill79` (gecikmeli emir, gerçek tıklamada `#main.pd79`), `frz79`, kademe 8 `ce79/ceShow79/wat79`, modem `MD79/mdmG79/mdmDraw79/modem79` (`#mdm79`, 40 görünüm).
- **v79b kasalar:** Bobby `S.bw`, robot `S.rw` (`openTrade` serbest dalı, `rOpen/rSettle`), `bobEmpty79` (45 sn), `wl79UI` (para kutusu satırları `r2/r3`), göç `wl79`.
- **v79c monitör + masaüstü:** `#pw79` güç (`PW79/pwTog79`), `#os79` katman (`offIn79` ile `#screen` üstünde): `#dsk79`, `#app79`, `#bk79` geri, `#gs79` dişli, `#off79`. `AP79` 12 uygulama, `APL79` kilitler, `APX79[id]` = `{on,tick,click,draw}`, `openApp79/goDesk79/closeApp79`.
  Uygulamalar: `bank79`, `MAIL79` (`LET79/BNT79/NWS79`, `S.ml79`), `WX79`, `DFT79` (`st79()` istatistik), `TRS79/JK79`, `NOT79`, `GALX79` (`gpx79/galScene79/gview79`), `CAM79` (`camShot79`, `trading-idle-foto`), `ACHX79b`.
  Prestij tuşu `pcb76` yeniden (basılı tut 1,2 sn, `.pf79` dolum, kısa tık `.tap79`), `cf77` yeniden, `rpCap79()` = koşu Pati'sinin en çok %50'si.
- **v79d başarımlar:** `ac79()` (`S.ac79={id:{t,c},n:{sayaçlar}}`), `acVal79/acTier79/achScan79/achReady79`, `KMB79`; sayaç kancaları `settle/buy/robEnd/foodFed/newRun`; `check68` kapalı (eski ACH68 puan vermez). Kart `achCard79`, madalya `medal79`, "Al" düğmesi `.cl79` (`.pri70` değil: v70 tek birincil kuralı sınıfı siler).
- **v79e:** eğitim `cv79Start/cv79Buy` (`#cv79o .sp79`, `.pu79`), ikram kapağı `op79Open/op79Done/op79Close` (`#op79`, `OPN79`, `opened79()` = `S.op79===S.pr`), `#bigsack` yakalayıcı; katalog kâğıdı `dropNext69` sarmalı (`#dw68.b79`, `.shp79`), font `@font-face Caveat79` (base64).
- **v79f final:** `fw79Start(done)` → `sk78Start` yerine. Dünya `WW×HH` (4W×4H), satırlar `rowTop(r)`, caddeler `avX`, `houses` (`on`, `dc` altın hücresi), `squares`. Altın ızgarası `gold/rmask` (GS=4) → `GC` kanvası; küre `g4/land` (128×64), `gpx` piksel eşlemesi. Parçacık havuzu `P` (≤2000, fps<30 → yarı). Aşama `toStage(n)`, kamera `camGo/VIEW`, kapanış `drawClose` (dağ `MT/MF`, ev `HC`). Test arayüzü `window.fw79` (`stage, phase, fed, frac3, frac4, fill, toStage, tapW, skip, ms`), `window.sk78` uyumlu. Madalya `med79UI/med79Draw` (`#md79`, `#mon` içinde).
- Smoke: "3u" v79a, "3v" v79b+c, "3w" v79d+e, "3x" v79f (telefonda kare başına JS işi ≤33 ms).

## v80 (2026-12-16) — belge `docs/tasarim/v80-tasarim.md`
- `<style id="v80">` (v79 stilinden sonra): `#fc80` odak, `#op79.v80` kapak katmanı, `.dg79` sütun ızgara, `.tr80` çöp, `.fd80` klasör, `.nt80` not alanı, bildirim bekletme, kedi balonu katmanı.
- "v80 BAŞLA … v80 SON" JS (v79 SON'dan sonra): göç (`wi80/dt80/nt80`), `FC80/fc80`, `calm80`, `wi80Intro`, `OPT80/guide80` + `op79Open` sarmalı, `DESK80/DGR80`, `deskRender79` (yeni), `APX79.dgr/not`, `tip80`, `DT80/dt80Start`, `bp68` sarmalı, `PTR80`, `room80`.
- Kaynakta değişenler: `defS` (yeni alanlar), `tier79` (tanıtım öncesi 1), `png79`/modem görünürlüğü, masaüstüne gidiş kapıları (`dt80`), `playFinal` (zemin ölçüsü, altın paket, hayvan gelişi), v78 `playFinal` sarmalı (`room80`), `fw79Start` (ölçekli hayvanlar, `inView/autoF/spawn80`, HUD).


## v81 (2026-12-17) — şartname `docs/v81-prompt.md`, belge `docs/tasarim/v81-tasarim.md`
- `<style id="v81">` (v80 stilinden sonra): v81a balon, v81b masaüstü ızgarası/menü/çöp/görev çubuğu, v81c galeri/kamera/oyun kabuğu, v81d para paneli, lamba, LED şeridi + bağlayıcı, dükkân "Bilgisayar süsleri", gümüş banka cihazı; v81e jenerik `#cr81`, final yazısı, altın kaplama `html[data-gold]` değişken setleri.
- "v81 BAŞLA … v81 SON" JS (v80 SON'dan sonra), bölüm başlıkları `/* ---- v81x §… ---- */`:
  - **v81a:** `cb81` (kedi balonu sol üstte), `G.hold81` (2. işlemden sonra masaüstü tanıtımı beklerken Oto-tur bekler).
  - **v81b masaüstü:** kayıt `S.dk81` (`dk81()`, göç `dkNew81`), `rd81` çizim, `dgStart81/dgMove81/dgEnd81` sürükle, `bxStart81…` kutu seçimi, `cm81` menü, `rn81` ad, `newF81` klasör, `del81/joke81` çöp, `tg81` Trading yeniden yükleme, `apps81/dl81/dlTick81` mağaza indirme, `tb81` görev çubuğu, `ss81/aoff81` ekran koruyucu, `sq81/sec81` gizli klasör, `ik81` Bobby/Oto kurulum odağı.
  - **v81c:** oyun kabuğu `MG81` (`mgOn81/mgNew81/mgLoop81/mgOver81`, rekor `S.mg81`; anahtarlar `mgr/mgk/mgy/mgl`), galeri `wall81/wpx81/photo81/gdrag81`, kamera `cvw81` (kutucuk + 1×–4×).
  - **v81d:** banka cihazı (`APX79.bnk` görünümü), `fc81` ikonlar + `fitCash81` (bakiye sığdırma; `cashShow62` de çağırır), `lamp81/shad81/mref81` lamba, `LEDS81/ledShop81/strip81/led81` LED (kayıt `S.cos.led`, `S.cos.ledC`; ayar `S.set.ledbl`).
  - **v81e final:** `GEO81` (gömülü harita: küre RLE + 4 vektör LOD), `geo81/geoV81/gpath81`, sahne üreticileri `street81/hill81/strait81`, sprite `an81`, motor `fn81Start(done)` (= `sk78Start` = `fw79Start`; aşama `go(n)`, kayıt `S.fin81`; test arayüzü `window.fn81`, eski `window.sk78`), oda → pencere `win81` (`room80` sarmalı).
    Jenerik `CREDITS81/DEVS81/crStats81/crHTML81/crOpen81` (`window.cr81`), `roomBack81` (`S.room81`), `showEndText`/`playFinal` sarmalları. Müzik `TH81/MU81K/m81make/mus81/mus81bell` (`window.m81`). Altın `goldOk81/gold81` (`S.set.gold81`; `set68` ve `openTree` sarmalları).
- Smoke: "3x" v81e final (masa + telefon), "3z-a…3z-d" v81a–d; ayrı süreç `araclar/qa/muzik81.js` (tam modda).

## v82 (2026-12-17) — şartname `docs/v82-prompt.md`, belge `docs/tasarim/v82-tasarim.md`
- `<style id="v82">` (v81 stilinden sonra): başarım ızgarası `.al79.g82` (`--t82`, `.ok82`), klasör karartması `.fz82` + `#os79.fo82`, silme onayı `.dc82`, kamera filtre şeridi `.fs82` + küçük resim `.th82`, tanıtım karartması `.dm82` / `.ct82` / balon `.tl82`, Volatilite eğitimi balonu `#cv79o .cb82`.
- "v82 BAŞLA … v82 SON" JS (v81 SON'dan sonra):
  - **a:** `treatDrop66` yeniden (yalnız satır parlar), `achFit82` + `ACHX79b.draw` sarmalı. `pourSeq`'te (yerinde) finalde paket gizlenmez.
  - **b:** `fz82` (rd81 sarmalı), `del81` sarmalı (klasör içeriğiyle), `delInfo82/ask82` (onay; `dgEnd81` ve `cm81` "Sil" buraya gider).
  - **c:** `FL82`, `cf82()`, `flt82`, `camRaw82` + `camShot79` sarmalı, `th82`, `fs82`, `fp82`; `APX79.cam.on/click` sarmalları (`S.set.cf82`).
  - **d:** `rrp82/hit82`, `fcCat82` (fc80 `place()` içinden çağrılır), `cvDim82` + `cv79Start` sarmalı.
  - **e (final):** `C82` (harita merkezi), `Z82` (z seviyeleri 16/4/1), `HAL82/halic82` (Haliç oyma; `strait81` de çağırır), `mahalle82(W,H)` (`hill81` yerine). `fn81Start` içinde yerinde: `fedS/homeFill/zoomZ/cov2/SNAP`, `stepAnimals` (sokak: ayrılma), mahalle `dep2/cvAt/food2/mini2/land2/stepM2` (`CV2/LD2/FB`, `HM2` bizim ev), `go()` (dönüşümler, `dot3`), `G5A/drawG5A` (dünya hayvanları), harita kamerası `LB/LMk/camAt/lay/zoomDraw`. Test: `fn81.zoom/fedS/cover/minis/homeFill/houseFills/mini5`.
- Smoke: "3y) v82" (masa + telefon), "3y-e) v82 final".
