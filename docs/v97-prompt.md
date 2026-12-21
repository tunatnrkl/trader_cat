# v97 — Final: Yeni Oyun+, özet, tekrar izleme (k1, 2026-12-21)

Kaynak: g1 `docs/g1/2026-12-21e.md` (12 madde). Prestij k1 (`docs/v96-prompt.md`) ile aynı anda.

## a1 — sade şartname
1. Final sonrası **Yeni Oyun+**: ağaç, Pati, kozmetik, başarım, madalya kalır; koşu 1'den başlanır. Son ekranda ve Prestij Merkezi'nde, onaylı.
2. Son ekranda "Teşekkürler." altında özet: beslenen hayvan, toplam süre, final Pati'si (Yeni Oyun+ sayısı varsa o da).
3. Madalyaya dokununca: "Finali tekrar izle" / "Kapat". Tekrar izleme Pati vermez.
4. Odaya ilk dönüşte kedi bir kez: madalya ve Yeni Oyun+ yolunu söyler.
5. Son ekran düğmeleri görününce odak ilk düğmede.
6. "Teşekkürler." anında yumuşak üç nota (efekt sesi açıksa).
7. Final başlatma hata verirse hata kaydı + doğrudan son ekran.
8. Telefonda özet kırılır, okunur.
9. Prestij Merkezi başlığında "Yeni Oyun+ N" etiketi.
10. Kayıt: `ng97`, `tp97` yeni alan; eski kayıt 0.
11. TR/EN, smoke v97.

## a1 değerlendirmesi
- Yeni Oyun+ normal prestij yolunu kullanmalı (`S.pr=-1; newRun()`), ayrı akış yazılmaz: koşu 1 kuralları (v96 kelepçesi dahil) aynen geçerli.
- Koşu geçmişi (`runs`) yeni turda boşalır; yoksa `endGame` 4. koşu kaydını eklemez ve final Pati'si fişte görünmez. Toplam `patiT` kalır.
- Tekrar izleme `endGame` çağırmaz; Pati vermez. `S.fin81` sıfırlanır ki 1. aşamadan başlasın.

## a2 — kod bağlantısı, ölçüm, kabul, test, sıra
### Kod yerleri (v95)
| Madde | Yer | Yeni |
|---|---|---|
| 1 | `newRun` (6481), `KEEP79` (10037), `endGame` sarmalayıcı (7913) | `ng97()`: final arayüzü temizle (`roomBack81`), `runs=[]`, `pz=0`, `fin81=0`, `pfin=0`, `pr=-1`, `newRun()`, `ng97++` |
| 1 | `end87` (12690) | `[data-ng97]` düğmesi + onay kutusu `.cf97` |
| 1, 9 | `treeHTML` | final odada `[data-ng97]` iki adımlı; başlıkta `.ng97b` |
| 2, 5, 6, 8 | `end87` sarmalayıcı | `.sm97` özet; odak `.pr87`; akor |
| 3 | `#md79` tıklama (10899) | yakalama dinleyicisi → `.mp97` kutu; `rp97()` = `S.fin81=0; sk78Start(false)` |
| 4 | `roomBack81` sarmalayıcı | `S.tp97` yoksa 1,2 sn sonra `catSay66` |
| 7 | `sk78Start` (12614) sarmalayıcı | `try/catch` → `hataYaz` + `SK78.on=0` + `end87(true)` |
| 10 | `KEEP79` | `ng97`, `tp97` |

### Ölçüm (v95, dokunmadan)
Final 208 sn: aşamalar 1/22/55/78 sn, jenerik 124 sn, son ekran 208 sn. fps 54,5. Hata 0.

### Kabul ölçütleri
- Yeni Oyun+: `S.pr===0`, `S.over` 0, ağaç ve `S.pati` aynı, `S.med79` 1, `S.ng97` 1, `S.runs` boş, son ekran yok.
- Yeni Oyun+ sonrası `endGame` yine final Pati'si verir (koşu 4 durumunda).
- Özet satırında beslenen sayısı ve süre var.
- Tekrar izleme sonunda `S.pati` değişmez.
- Odaya dönüşte `S.tp97` 1.
- Son ekranda `document.activeElement` = `.pr87` (RM'de anında).
- EN: metinler İngilizce.

### Test
smoke "v97": özet + odak; tekrar izleme Pati vermez (fn81 başlar); Yeni Oyun+ alanları; madalya kutusu.

### Sıra
1. KEEP + `ng97` → 2. `end87` sarmalayıcı (özet, düğme, onay, odak, akor) → 3. madalya kutusu + `rp97` → 4. `roomBack81` ipucu → 5. `sk78Start` koruması → 6. Prestij düğmesi + etiket → 7. I18N → 8. smoke.

## a3 — tam şartname
### 0. Sınırlar
Kayıt anahtarı/sürümü aynı; yeni alanlar `ng97` (sayı), `tp97` (0/1) varsayılan 0. `.end` sınıfı kullanılmaz. Yeni CSS `!important` yok. RM: geçişler anında.
### 1. Yeni Oyun+ `ng97()`
1. `roomBack81()` (final arayüzü kapanır, `S.room81=1`).
2. `const n=(S.ng97|0)+1; S.runs=[]; S.pz=0; S.fin81=0; S.pfin=0; S.pr=-1; newRun(); S.ng97=n; save(); ui();`
3. Bildirim: "Yeni Oyun+ başladı" / "Ağaç, Pati ve kozmetik seninle".
Onay metni: "Yeni Oyun+? Ağaç, Pati, kozmetik ve madalya kalır. Koşu 1'den başlarsın." Düğmeler: "Başla" (birincil altın) / "Vazgeç".
### 2. Son ekran (`end87` sarmalayıcı)
- `.ty87` altına `<p class="sm97">`: `Beslenen: N · Toplam süre: X · Final Pati'si: +P` (+ ` · Yeni Oyun+ n` varsa). Sayılar `toLocaleString(tr/en)`. Renk #9AA3BF, 600 16 px Inter, `.ch87` gibi 3,2 sn gecikmeli belirir; telefonda 20 px, `max-width:90%`, satır kırılır.
- `.ch87` içine `.b87` "Yeni Oyun+" (`data-ng97`), "Ana ekrana dön"dan sonra.
- Odak: 3,7 sn sonra (RM/`instant` anında) `.pr87.focus({preventScroll:true})`.
- Akor: `instant` değilse ve `S.set.snd`: 392, 494, 587 Hz, 0,5 sn, sine, vol 0,04, 0,35 sn arayla.
### 3. Madalya
`#md79` yakalama tıklaması: kutu `.mp97` (monitör içinde, madalyanın sağında): "Finali tekrar izle" (`data-rp97`) / "Kapat". Dışarı tıklayınca kapanır. `rp97()`: kutu kapanır, `S.fin81=0`, `sk78Start(false)`. Final sonunda mevcut son ekran akışı.
### 4. İpucu
`roomBack81` sonrası `!S.tp97` → `S.tp97=1; save()`; 1,2 sn sonra kedi: "Madalyaya dokun: finali yeniden izle. Prestij Merkezi'nde Yeni Oyun+ var."
### 5. Hata koruması
`sk78Start` sarmalayıcı: hata → `hataYaz('final: '+msg)`, `SK78.on=0`, `end87(true)`.
### 6. Prestij Merkezi
`S.over && S.room81`: alt çubukta `[data-ng97]` "Yeni Oyun+" (ilk tık "Emin misin? Başla", 3 sn). `S.ng97>0` iken başlıkta `.ng97b` "Yeni Oyun+ N" (gri-mor #C08BFF zemin değil; #2B2350 zemin, #E8DCFF yazı).
### 7. Test
smoke v97 (yukarıdaki kabul ölçütleri).

## Uygulama notları (v97 · 2026-12-21)
- Madalya kutusu `.mp97` `#scene` içine konur (masaüstü `#os79` `#scene` içinde, `#mon` içinde kalırsa arkada kalıyordu); konum madalyanın sağı.
- Anında açılışta (`now87`) özetin geçiş gecikmesi kapatıldı (telefonda görünmüyordu).
- Yeni Oyun+ testi: koşu 1, `over` 0, ağaç/Pati/madalya aynı, `runs` boş, yeni finalde Pati yine gelir (smoke v97).
