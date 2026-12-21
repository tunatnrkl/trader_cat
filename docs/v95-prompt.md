# v95 — Prestij Merkezi: elle oyun düğümleri + yeni Pati ölçeği (k1, 2026-12-21)

Kaynak: kullanıcı 12-21. "prestij merkeziyle ilgili bi k1 yap; stop loss ve take profit gibi saçma özellikler gitsin;
ilk koşu sonrası ~10 Pati, 2 sonrası ~75, 3 sonrası ~500, en son ~3500 olsun oyun bittiğinde."
g1: `docs/g1/2026-12-21c.md` (17 madde, 15'i alındı).

---
## a1 — sade şartname

1. **Otomatik satış düğümleri kalkar.** Tüccar dalındaki Stop-Loss (`tc7`), Hedef Satış (`tc9`) ve Kâr Kilidi (`tc12`) kalkar. Mağazadaki "OTOMATİK SATIŞ" anahtarı da kalkar.
   Yerlerine elle oyunu ödüllendiren 3 düğüm gelir. Aynı yuvalar kullanılır, ağaç 40 düğüm kalır.
   - **Sabırlı Eller** (`tc7`): 5 sn'den uzun tutulan kârlı işlem, seviye başına +%15.
   - **Mavi Vurgun** (`tc9`): mavi yıldız çizgisini geçen işlem +%30 (sen ve Bobby).
   - **Açılış Primi** (`tc12`): turdaki ilk işlemin kârı, seviye başına +%20.
2. **Pati ölçeği.** Koşu başına Pati ≈ 10 / 75 / 500 / 3500. Ham formül aynı, toplam × `PSC=[.1,.27,1.07,5.7]`.
3. **Ağaç fiyatları yeni ölçeğe** iner (toplam ≈ 1100). İlk prestijin ~10 Pati'si birkaç seviye alır.
4. **Eski kayıt** bir kez yeni ölçeğe geçer: ağaç iade edilip sıfırlanır, Pati yeniden hesaplanır, bildirim gösterilir.
5. **Dükkân açma** 5 → 1 Pati.
6. **Önizleme:** Prestij Merkezi alt çubuğunda "Prestijde ≈ N Pati".
7. **Basılı tut baştan başla** Pati'si de aynı ölçekle çarpılır.
8. **Yeni simgeler:** kum saati, çift yıldız, zil.
9. **Düğüm etiketi** (ekran okuyucu): ad · seviye · fiyat.
10. **Satın alma sesi** seviyeyle yükselir. Dal bitince kısa kapanış sesi çalar.
11. **Final sonrası** Prestij Merkezi açılır ve ağaç alınabilir. Ağaç tamamlanınca başlıkta "Tam ağaç" mührü çıkar.
12. **TR/EN:** bütün yeni metinler.
13. **Smoke:** yeni denetim.
14. **Sim:** yeni banka.

## a1 değerlendirmesi
- **Kural:** fiyat yasağı. Pati ve ağaç fiyatı kullanıcının açık isteği. Coin/yükseltme fiyatı ve eşik değişmez. Oturumdaki tek denge değişikliği budur.
- **Eksik 1:** yeni düğümler simde yok. Sim onları değerlendirmez, yani ölçüm temkinlidir. Not edildi.
- **Eksik 2:** Stop-Loss kalkınca likidasyon artar. Sim bunu ölçer (`e.stop` false).
- **Çelişki:** Açılış Primi ilk tasarımda Kâr Kilidi'nin yerine (`q:'tc9'`), Mavi Vurgun'un altına geliyor. Konumlar `TP62` / K1 yuvalarıyla aynı kalır.
- **Kayıt:** yeni alanlar `pm95` (göç bayrağı) ve `tc95` (dal kapanış sesi bir kez, kayda girmez). Eski `S.tpo` alanı zararsız, silinmez.
- **Risk:** koşu 2'nin ağacı küçük kalır (10 Pati). Bu yüzden ilk seviyeler 1 Pati. Sim ile ölçülür (aşağıda).

---
## a2 — kod bağlantısı, ölçüm, kabul, test, sıra

### Kod yerleri (v94 · 4bd51cd)

| # | Madde | Yer | Şimdi | Yeni |
|---|---|---|---|---|
| 1 | düğümler | `TREE` saf bölüm (~4893) `tc7/tc9/tc12` | Stop-Loss [13], Hedef Satış [8], Kâr Kilidi [10] | Sabırlı Eller [1,3] `q:tc5`, Mavi Vurgun [4] `q:tc4`, Açılış Primi [2,6] `q:tc9` |
| 1 | etki | `econ` (~4937) | `stop/tp/lk` | `stop/tp/lk:false`, `gL=.15·lv(tc7)`, `gS=.3·lv(tc9)`, `gO=.2·lv(tc12)` |
| 1 | işlem | `tmod` yeniden tanımı (~6820) | `gQ` (<2 sn), `gJ` (sarı çizgi) | + `gL` (≥5 sn, oyuncu), `gS` (mavi çizgi `JPT[ci][1]`, oyuncu + Bobby), `gO` (`G.trades===0`, oyuncu) |
| 1 | metin | `eff2` (~7033) | `tc7/tc9/tc12` Açık/Kapalı | `+%15·l`, `+%30`, `+%20·l` |
| 2 | Pati | `patiOf` (~4890) | ham toplam | `PSC=[.1,.27,1.07,5.7]`, `tot=max(1,round(raw·PSC[r]))`, `raw` ve `k` de döner |
| 2 | fiş | `pzCalc` (~6927) | base/cb/pj/ps/jp/gm/achP ham | hepsi `·k` yuvarlanır. Fark satırı (`pzRows67` "DİĞER/YILDIZ TAVANI") toplamı tutar |
| 3 | fiyat | `TREE` `c` dizileri | toplam 1547 | toplam ≈ 1110 (tablo a3'te) |
| 4 | göç | v95 bloğu | — | `S.pm95` yoksa: Pati = Σ round(runs.pts·PSC[r]) + ölçekli artık; ağaç sıfır (ot1/g1/tx korunur); bildirim. `newRun/resetAll` bayrağı korur |
| 5 | anahtar | `tpUI` (~6882), `autoSell` (~6877) | `E.tp/E.lk` ile görünür | econ hep false → anahtar çıkmaz. Kod kalır (ölü) |
| 6 | dükkân | `SHOPP` (~6540) | 5 | 1 |
| 7 | önizleme | v95 `tick`, Prestij alt çubuğu | — | `#ptree` alt çubukta "Prestijde ≈ N Pati" (`pzCalc(S.pr).tot`). Prestij ekranında (`S.pz`) ve finalde gizli |
| 8 | basılı tut | `rp77` (~9839) | `CU77/JK77` ham | `x.p=round(ham·PSC[pr])`. Tavan aynı (%50) |
| 9 | simge | `TIC2` (~7009), K1 piksel (~7941) | dur levhası, hedef, kilit | kum saati, çift yıldız, zil |
| 10 | etiket | `nd67` (~8594) | `aria-label` ad | ad · Sv l/m · fiyat ya da Kilitli ya da Tam |
| 11 | ses | alım (~7102) | `sfx3('tik')` + `sfx2('unlock')` | + `tone` 440·2^(l/12) Hz. Dal tamamlanınca 3 nota (`ev94` ile) |
| 12 | final | `icons68` (~8669), alım (~7101) | `S.over` → düğme gizli, alım "nope" | `S.over && S.room81` → düğme görünür, alım serbest. Hepsi alınınca `.full95` mührü |
| 13 | TR/EN | `I18N.en` | — | yeni metinler |
| 14 | test | `smoke.js`, `runPrestigeTests` | SHOPP 5, Pati 65+10+12+20 | SHOPP 1, Pati = round(107·.1) |
| 15 | sim | `sim.js` `POLBANK` | 0,85,305,725 | 0,10,85,585 |

### Ölçüm (sim 12 tohum, `ortalama`)
- **Taban v94:** 123,2 / 119,3 / 107,7 / 126,0 = **476 dk**; Pati 101 / 277 / 496 / 654.
- **Aday 1** (maliyet ≈ 0,086·eski^1,7): Pati 10 / 75 ✓. Koşu 2 **176 dk** (10/12 bitirir), ilk 10 Pati'yle ağaç fakir.
- **Banka duyarlılığı (koşu 2):** 20 → 111 dk (9/12), 40 → 104, 85 → 113. Koşu 2 ağaçta Kendi Emeğin / Büyük Vurgun seviyesine duyarlı.
- **Aday 2** (Tüccar kökleri ucuz: tc2 1/1/2/8, tc5 1/2/8, tc6 1/1/2/8, ks1 1/1/4): koşu 2 **137 dk** (11/12).
- **Aday 3** (tc2 1/1/1/8): koşu 2 169 dk. Tohum gürültüsü büyük; bir tohum bitirmeyince medyan sıçrıyor.
- Sonuç ve seçim: aşağıda "Sim sonucu".

### Kabul ölçütleri
1. `TREE` 40 düğüm. `tc7/tc9/tc12` adları Sabırlı Eller / Mavi Vurgun / Açılış Primi. `econ(...)` içinde `stop,tp,lk` hep false. `#tpob` hiç oluşmaz.
2. `tmod('Sen')` kârı: tc7 Sv1 ile 6 sn tutulmuş işlemde ×1,15; tc12 Sv1 ile turun ilk işleminde ×1,2.
3. `patiOf(r,o).tot` = round(ham·PSC[r]). Sim medyanı koşu 1 ∈ [8,12], koşu 2 ∈ [60,90], koşu 3 ∈ [420,580], koşu 4 ∈ [3000,4000].
4. Fiş satırlarının toplamı = `pz.tot` (smoke var olan denetimi).
5. Göç: eski kayıt (runs 101/277, ağaç dolu) yüklenince ağaç = {ot1,g1,tx*}, Pati = 10+75 (+ artık). İkinci yüklemede değişmez.
6. Dükkân 1 Pati ile açılır.
7. Önizleme koşu içinde görünür, `S.pz` iken görünmez. Sayı `pzCalc(S.pr).tot`'a eşit.
8. `rp77` toplamı ×PSC.
9. Üç yeni simge farklı ve görünür (ekran görüntüsü).
10. Düğüm `aria-label` "Sv" ve "Pati" içerir.
11. Alımda hata yok. Ses ayarı 0 iken ton yok.
12. Final sonrası (`S.over=1, S.room81=1`) Prestij düğmesi görünür, ağaç alınır. Hepsi alınınca mühür çıkar.
13. EN taramasında Prestij Merkezi Türkçe harf içermez.
14. Smoke tam geçer, konsol temiz.
15. Sim toplamı raporlanır. Koşu 2 artışı kullanıcıya açıkça söylenir.

### Sıra
1. Saf bölüm (TREE, PSC, econ) — sim ile doğrula.
2. tmod + eff2 + simgeler + K1 piksel.
3. pzCalc ölçek + rp77 + SHOPP.
4. v95 bloğu: göç, önizleme, etiket, ses, final ağacı, mühür, I18N, `window.v95`.
5. sim.js POLBANK, smoke, runPrestigeTests güncelle.
6. BUILD v95, yedek, smoke, ekran, belgeler, surum.sh.

---
## a3 — tam şartname (a2'ye göre)

### 0. Sınırlar
- Kayıt anahtarı ve sürüm alanı (`v`=53) değişmez. Para BigInt. `calculateTradeResult` aynı.
- Coin/yükseltme fiyatı, `UTH`/`ITEMP` eşikleri değişmez.
- Yalnız Pati (`PSC`), ağaç maliyetleri (`TREE.c`) ve dükkân açma Pati'si (`SHOPP`) değişir: kullanıcının açık isteği, oturumdaki tek denge değişikliği.
- Yeni CSS `<style id="v95">` (JS ile eklenir), `!important` yok, glow/emoji yok. Global `.end` kullanılmaz.

### 1. Ağaç (saf bölüm)
Tüccar dalı (yuvalar ve konumlar aynı):

| id | ad (TR / EN) | ebeveyn | maliyet | etki |
|---|---|---|---|---|
| tc2 | Kendi Emeğin / Self-Made | — | 1,1,2,8 | +%10/sv elle işlem |
| tc4 | Hızlı Parmaklar | tc2 | 1,1,1,2,4 | <2 sn +%15/sv |
| tc5 | Seri | tc2 | 1,2,8 | seri tavanı %10/sv |
| tc6 | Büyük Vurgun | tc2 | 1,1,2,8 | sarı çizgi +%20/sv |
| **tc7** | **Sabırlı Eller / Patient Hands** | tc5 | 1,3 | ≥5 sn kârlı işlem +%15/sv (oyuncu) |
| tc8 | Usta Kaldıraç | tc6 | 15 | 16x |
| **tc9** | **Mavi Vurgun / Blue Score** | tc4 | 4 | mavi çizgi +%30 (oyuncu + Bobby) |
| tc10 | Çöküş Radarı | tc8 | 2,7 | — |
| tc11 | Soğukkanlı | tc7 | 1,2,6 | zarar −%5/sv |
| **tc12** | **Açılış Primi / Opening Bell** | tc9 | 2,6 | turun ilk işlemi +%20/sv |

Otomasyon: ot1 1 · ot2 1,1,1,2,4 · ot3 1,4 · ot4 1,1,3 · ot5 18 · ot6 7,38 · ot7 2,7,18 · ot8 96 · ot9 1,1,3 · ot10 3,10 · ot11 2,7 · ot12 4,15.
Kasa: ks1 1,1,4 · ks2 1,1,1,3,6 · ks3 1,1,3,10,29 · ks4 4 · ks5 1,3,10 · ks6 2,6,18 · ks7 10,60 · ks8 44 · ks9 3,10 · ks10 60,400 · ks11 4,16 · ks12 1.
Toplam 1059 Pati (eski 1547). Tecrübe aynı.
Açıklamalar: Kestirme ve diğer metinler aynı. Yeni üçünün `d/de` metni:
- tc7: "5 saniyeden uzun tuttuğun kârlı işlemler daha çok kazandırır." / "Profitable trades held over 5 seconds earn more."
- tc9: "Mavi yıldız çizgisini geçen işlemlerin kârı artar (sen ve Bobby)." / "Trades that cross the blue star line earn more (you and Bobby)."
- tc12: "Her turdaki ilk işleminin kârı artar." / "The first trade you make each round earns more."

`econ`: `stop:false, tp:false, lk:false, gL:.15*lv('tc7'), gS:.3*lv('tc9'), gO:.2*lv('tc12')`.

### 2. Pati ölçeği (saf bölüm)
`const PSC=[.1,.27,1.07,5.7]`. `patiOf` ham toplamı (`raw`) aynı hesaplar, `k=PSC[min(3,r)]`, `tot=max(1,round(raw·k))`.
Sim aynı `patiOf`'u okur.

### 3. İşlem etkisi (`tmod` sarmalayıcı, v95 bloğu)
Önceki `tmod` sonucunu alır. Ek çarpan `x`:
- oyuncu (`w==='Sen'`), `TMC.t−TMC.tr.t0 ≥ 5` ise ×(1+gL);
- oyuncu, `G.trades===0` ise ×(1+gO);
- oyuncu ya da Bobby (`'R'`), ham hareket ≥ `JPT[ci][1]` ise ×(1+gS).

`o.g = E.g · min(TMCAP, (o.g/E.g)·x)`: ×4 tavan korunur. Zarar (`o.l`) değişmez.

### 4. Fiş ve basılı tut
`pzCalc` sonuç alanları `base, cb, stars.pj, stars.ps, jp, gm, achP` × k yuvarlanır. `tot` = `patiOf(...).tot`.
`pzRows67` fark satırı toplamı tutar. `rp77` her katalog payı `round(ham·PSC[pr])`. `rpCap79` tavanı aynı (%50).

### 5. Göç `pm95` (bir kez)
- Koşul: `!S.pm95`.
- Her `S.runs[i].pts` ← `round(pts·PSC[r])`. Σ = yeni toplam. Artık (`patiT−Σeski`) × `PSC[pr−1]` eklenir.
- Ağaç ← `{ot1,g1}` (hediye varsa) + Tecrübe (`tx*`).
- `S.patiT` = toplam. `S.pati` = toplam − (dükkân açıksa `SHOPP`).
- `S.pz` varsa alanları × k. `S.pfin` × `PSC[3]`.
- Bildirim: "Pati yeni ölçeğe geçti" / "Ağaç iade edildi, yeniden seç."
- `newRun` ve `resetAll` `S.pm95=1` korur. Yeni oyun ilk yüklemede bayrak alır (geçmiş yok → yalnız bayrak).

### 6. Arayüz
- `SHOPP=1`.
- **Önizleme:** `treeHTML` sarmalayıcı `<span class="ch66">` içine `<span class="pv95">Prestijde ≈ <b>N</b> Pati</span>` ekler (`!S.pz && !S.over`, N = `pzCalc(S.pr).tot`).
- **`aria-label`:** `nd67` sonrası, `ad · Sv l/m · N Pati`, `Kilitli` ya da `Tam`.
- **Simgeler:** `TIC2.tc7` çapa (kum saati Kasa ve Tecrübe’de var, karışmasın), `tc9` çift yıldız, `tc12` zil. K1 piksel ızgaraları: kum saati, iki elmas, zil.
- **Ses:** alım sonrası (`S.set.snd` açık) `tone(440·2^(lv·2/12), .09, 'sine', .05)`. Dal tamamlanınca 523/659/784 Hz üç nota (0/.1/.2 sn).
- **Final:** `S.over && S.room81` iken Prestij düğmesi görünür, ağaç alınır. Bütün satın alınabilir düğümler tamsa başlıkta `.full95` "Tam ağaç" mührü (#FFC54D zemin, koyu yazı).
- **I18N.en:** Sabırlı Eller → Patient Hands, Mavi Vurgun → Blue Score, Açılış Primi → Opening Bell, Prestijde → At prestige, Tam ağaç → Full tree, Kilitli → Locked, Tam → Maxed, Pati yeni ölçeğe geçti → Paws moved to a new scale, "Ağaç iade edildi, yeniden seç." → "Your tree was refunded, choose again.", "≥5 sn" etiketi.

### 7. Sim
`POLBANK` varsayılanı `0,10,85,585`. Simde `e.stop` artık false. Yeni üç düğümün kârı simde yok (temkinli ölçüm).

### 8. Testler
- **`runPrestigeTests`:** Pati formül satırı `round((65+10+12+20)·.1)=11`. `SHOPP===1`.
- **smoke:**
  - Dükkân testi 1 Pati.
  - Eski göç testleri `pm95:1` ile yalıtılır.
  - **v95 bloğu:** 40 düğüm, ad + `econ` false, `#tpob` yok, `patiOf` ölçek, tmod gL/gO çarpanı, göç bir kez (iki yükleme), önizleme = `pzCalc`, `aria-label`, final alımı + mühür, EN taraması (Prestij Merkezi), konsol temiz.

### Sim sonucu (seçilen aday 4, `POLBANK=0,10,85,585`, 12 tohum, ortalama oyuncu)
| | koşu 1 | koşu 2 | koşu 3 | koşu 4 | toplam |
|---|---|---|---|---|---|
| v94 süre (dk) | 123,2 | 119,3 | 107,7 | 126,0 | 476 |
| v95 süre (dk) | 123,2 | 137,2 (11/12) | 109,0 | 118,6 | **488** |
| v94 Pati | 101 | 277 | 496 | 654 | |
| v95 Pati (PSC .1/.27/1/5.35) | 10 | 75 | 466 | 3285 | |

- 24 tohum: koşu 2 124,5 → 136,6 dk (ağaç ilk 10 Pati'yle küçük), koşu 3 105,2 → 107,9 dk.
- Pati 3 ve 4 hedefe göre düşük kaldı. **Son ölçek `PSC=[.1,.27,1.07,5.7]`** → beklenen ≈ 10 / 75 / 500 / 3500.
- Yeni üç düğüm simde modellenmedi, yani gerçek oyunda süre biraz daha kısa olur.
- Usta Kaldıraç 60 → 15 (koşu 3'ün başında alınabilsin; 60'ta koşu 3 128 dk).

---
## Uygulama notları (v95 · 2026-12-21)
- **Doğrulama simi** (`index.html` kopyası, 12 tohum, yeni `POLBANK` varsayılanı):
  - ortalama süre 123,2 / 137,2 / 109,0 / 118,6 = **488 dk** (v94 476);
  - **Pati 10 / 75 / 499 / 3500** ✓;
  - iyi oyuncu koşu 1–3: 54 / 61 / 55 dk.
- **Sapma 1:** Sabırlı Eller simgesi kum saati yerine **çapa**, çünkü Kasa ve Tecrübe'de kum saati var. Piksel (K1) ızgarası kum saati kaldı.
- **Sapma 2:** final sonrası ayrıntı kartındaki "Oyun bitti" satırı da odada (`S.room81`) alıma döndü (`detHTML`).
- Yedek: `yedek/index-v94.html`.
