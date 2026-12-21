# v96 — Prestij Merkezi: koşu 1 Pati 10–15 + rehber, klavye, final Sıfırla (k1, 2026-12-21)

Kaynak: g1 `docs/g1/2026-12-21d.md` (12 madde alındı). Kullanıcı 12-21: "ilk koşu sonrası minimum 10 maksimum 15 Pati; bu kural hariç istediğini değiştirebilirsin".
Final k1 ile birlikte yapılır: `docs/v97-prompt.md`.

## a1 — sade şartname
1. Koşu 1 Pati'si her zaman 10..15 (yıldızsız oyuncu da 10).
2. Eski kayıtta koşu 1 için 10'dan az alınmışsa fark bir kez verilir.
3. Fiş satırları toplamı tutar; kelepçe "KOŞU 1 GARANTİSİ" / "KOŞU 1 TAVANI" satırıyla gösterilir.
4. Koşu 1 önizlemesi "(10–15)" aralığını da yazar.
5. İlk prestijde, ağaç boşken iki kök düğümde "Önerilen" rozeti.
6. Ağaçta ok tuşlarıyla düğümden düğüme geçilir.
7. Sıfırlamada inen üç nota.
8. Final sonrası odada ağaç Sıfırlanabilir (Yeni Oyun+ öncesi).
9. Sim bankası yeni koşu 1 Pati'sine göre.
10. Smoke v96, TR/EN.

## a1 değerlendirmesi
- Kural yalnız `patiOf` içinde uygulanırsa fiş, önizleme, sim ve `endGame` aynı sayıyı görür. Tek yer: doğru.
- PSC[0] 0,10 → 0,12: yalnız sayı aralığını kurala ortalar (yıldız tavanlı oyuncu 101 ham → 12). Kural "10–15" olduğu için ortası makul.
- Rozet için kedi konuşması eklenmedi: Prestij Merkezi kedinin üstünü örtüyor. Rozet yeterli.
- Final Sıfırla tek başına küçük; asıl anlamı v97 Yeni Oyun+ ile.

## a2 — kod bağlantısı, ölçüm, kabul, test, sıra
### Kod yerleri (v95 · e6c50f9)
| Madde | Yer | Şimdi | Yeni |
|---|---|---|---|
| 1 | `PSC` (saf, ~4890), `patiOf` (~4891) | `tot=max(1,round(raw·k))` | `P1R=[10,15]`, r=0: `min(15,max(10,·))` (PSC[0] 0,1 kalır, bkz. notlar) |
| 2 | v96 bloğu `pm96` | — | `runs` r=0 `pts<10` → fark `pati/patiT`'ye |
| 3 | `pzRows67` fark satırı (~8251) | `YILDIZ TAVANI`/`DİĞER` | r=0 ve tot=10/15 ise `KOŞU 1 GARANTİSİ`/`KOŞU 1 TAVANI` |
| 4 | v95 `treeHTML` önizleme `.pv95` | "≈ N Pati" | koşu 1'de + `<small>(10–15)</small>` |
| 5 | `nd67` sarmalayıcı | — | `tc2`, `ks1`: `.rc96` + "Önerilen" (S.pr≤1, `tPaid()==0`, tek koşu geçmişi, final değil) |
| 6 | `#ptree` keydown | Tab | ←↑→↓: en yakın `[data-tn2]` (ekran konumu) |
| 7 | `[data-rspy]` tıklama | sessiz | 784/659/523 Hz, `S.set.snd` |
| 8 | `respec` (~7094) `if(!S.pz)return 0` | final odada yok | `r96()` + `[data-rsp96]` iki adımlı düğme (S.over && S.room81) |
| 9 | `araclar/denge/sim.js` POLBANK | `0,10,85,585` | `0,12,87,587` |

### Ölçüm
- Sim v95 koşu 1 (24 tohum): Pati medyanı 10; ham 101 (yıldız tavan 26). En düşük olası ham 75 → 8.
- Yeni: ham 75 → 9 → **10**; ham 101 → **12**; ham 141 → 17 → **15**.

### Kabul ölçütleri
- `patiOf(0,{})`.tot = 10; `patiOf(0,{pj:999,ach:9}).tot` = 15; `patiOf(0,{pj:26}).tot` = 12; koşu 2–4 değişmez.
- Göç: `runs=[{r:0,pts:8}]` → `pati` +2, `pts` 10; ikinci çağrı −1.
- Fiş satırları toplamı = `tot` (r=0, tot 10 ve 15 durumları).
- Önizleme koşu 1'de "(10–15)".
- İlk prestijde `tc2` ve `ks1` `.rc96`; bir alım sonrası rozet yok.
- Ok tuşu odakta düğümü değiştirir.
- Final odada Sıfırla: iki tıkla ağaç boşalır, Pati iade.
- Sim 12 tohum: koşu 1 Pati 12; toplam süre raporlanır.

### Test
- smoke "v96" bloğu (yukarıdaki maddeler), `runPrestigeTests` Pati beklentisi kelepçeli.

### Sıra
1. Saf bölüm (PSC, P1R, patiOf) → 2. fiş satırı → 3. v96 bloğu (göç, önizleme, rozet, ok, ses, final Sıfırla, I18N) → 4. sim POLBANK → 5. smoke → 6. sim.

## a3 — tam şartname (a2'ye göre)
### 0. Sınırlar
Kayıt anahtarı/sürümü değişmez. BigInt dokunulmaz. Yeni CSS `!important` yok. Metin TR + `I18N.en`.
### 1. Saf bölüm
`const PSC=[.12,.27,1.07,5.7],P1R=[10,15];` `patiOf`: `const k=PSC[min(3,r)],t=Math.round(raw*k);tot=r===0?Math.min(P1R[1],Math.max(P1R[0],t)):Math.max(1,t)`. Dönüşe `raw,k` kalır.
### 2. Fiş
`pzRows67` fark satırı: `d=pz.tot−Σrows`. `(pz.r|0)===0` ve `pz.tot===P1R[0]` ve d>0 → `KOŞU 1 GARANTİSİ`; `pz.tot===P1R[1]` ve d<0 → `KOŞU 1 TAVANI`; değilse eski etiketler.
### 3. Göç `pm96` (bir kez, `S.pm96`)
`runs` içindeki `r===0` kayıtları: `pts<10` ise `add=10−pts`, `pts=10`, `S.pati+=add`, `S.patiT+=add`. `S.pz` r=0 ve `tot<10` ise `tot=10`. Hata `hataYaz`. `newRun`/`resetAll` sonrası `S.pm96=1`.
### 4. Arayüz
- Önizleme: `.pv95` içine koşu 1'de `<small class="pr96">(10–15)</small>`.
- Rozet: `nd67` çıktısına `tc2`/`ks1` için `rc96` sınıfı ve `<b class="rc96t">Önerilen</b>`; koşul `S.pr<=1 && tPaid()===0 && (S.runs||[]).length<=1 && !S.over`.
  Stil: düğüm üstünde küçük altın (#FFC54D) etiket, 11 px, 700; telefonda 16 px.
- Ok tuşları: `#ptree` keydown, hedef `[data-tn2]`; yöndeki düğümler arasında `dx²+dy²·4` (yatay ok) / `dy²+dx²·4` (dikey ok) en küçük; `focus()` + `preventDefault`.
- Final Sıfırla: `S.over && S.room81 && tPaid()>0` iken alt çubukta `[data-rsp96]` "Sıfırla"; ilk tık "Emin misin? Sıfırla" (3 sn), ikinci tık `r96()` = respec mantığı (`ot1` hediyesi korunur), toast "Sıfırlandı · +N Pati".
### 5. Ses
`[data-rspy]` ve `[data-rsp96]` sıfırlamasında `S.set.snd` açıksa 784, 659, 523 Hz, 0,12 sn, 0,1 sn arayla.
### 6. Sim
`POLBANK` varsayılanı `0,12,87,587`.
### 7. Test
smoke v96: patiOf sınırları, göç, fiş toplamı (r=0 tot 10), önizleme metni, rozet, ok tuşu, final Sıfırla.

## Uygulama notları (v96 · 2026-12-21)
- **PSC[0] 0,12 denendi, geri alındı.** Sim (24 tohum, koşu 2): banka 10 → 136,6 dk, banka 12 → 154,7 dk. 12 Pati'yle politika ağacı ek olarak Soğukkanlı (tc11) + Antrenman Kampı (ot2) alıyor ve koşu 2 ~18 dk uzuyor.
  Kural yalnız kelepçeyle sağlanıyor: `PSC[0]=0,1`, `P1R=[10,15]`. Ham 75 → 10 (eskiden 8), 101 → 10, 141 → 14, tavan 15. Sim `POLBANK` `0,10,87,587`.
- Ayrıştırma: banka 11 (yalnız tc11) koşu 2 = 136,3 dk (etkisiz). **Yavaşlatan Antrenman Kampı (ot2, Bobby fazladan seviye).** Açık: sim modeli mi gerçek oyun mu, ayrı incelenecek.
- Final odasında sağ üst "Prestije dön +N Pati" yazısı "Prestij Merkezi" oldu (basılı tutma zaten kapalıydı; yanıltıcıydı).
- Smoke v96: 2 kontrol + konsol; v95 göç beklentisi aynı kaldı.
