# v99 — düzeltme turu: fiyatlar, zorluk ve oynarken çıkan hatalar

Dayanak: `docs/g1/2026-12-22b.md` (sıfırdan oynama notları). Kullanıcı 12-22: fiyatlar ve Pati Ağacı bedelleri değişebilir.

## a1 — en sade hâli
1. Ağaçta her seviye bir öncekinden pahalı; hiçbir düğüm, bağlı olduğu düğümden ucuz başlamaz.
2. Koşular ilerledikçe kısalmaz: iyi oyuncuda koşu 2 > koşu 1, koşu 3 > koşu 2, koşu 4 ≈ koşu 3.
3. Tek Volatilite eğitimi (kediyle); eski pencere yalnız ayarlardan açılır.
4. Kedi konuşurken/eğitim açıkken tur saati durur.
5. Masaüstü tanıtımında geri düğmesi turda da çalışır.
6. Masadaki kâğıt alınmazsa kedi hatırlatır; telefonda kâğıt masada durur.
7. Kedi balonu ve kazanç pulu Başla/Al/Sat'ı örtmez.
8. Süre/Değişim etiketleri hiçbir şeyle çakışmaz; bildirim ağaçta düğüm örtmez.
9. Yazılar birbiriyle ve düğmelerle aynı şeyi söyler.
10. Wi-Fi kartında coin içi ilerleme n/8.
11. Oynanamayan coinde düğme ne yapılacağını söyler.
12. EN: "Buy · 1 Paw", "+7.8%"; kırpık ad yok.
13. Telefonda fiş "Yeni tur"u örtmez; grafikte en çok 3 kâr etiketi.

**a1 değerlendirme:** Kayıtlar düşünülmemişti (eski fiyatla alınmış düğümler, Sıfırla iadesi) → madde 1'e eklendi: alınmış seviyeler kalır, Sıfırla ödeneni iade eder. "Koşu 1 Pati 10–15" kuralı ve Hatıra kısaltması (v93) korunur; zorluk yalnız yeni kataloglara konur. Madde 4 Bobby/robotu da durdurur (aynı saat).

## a2 — kod yeri, eski → yeni, kabul
| # | Kod | Değişiklik | Kabul |
|---|---|---|---|
| 1 | `TREE` 4894 (saf) | aşağıdaki bedel tablosu, toplam 1059 → 1523 | her düğümde c[i+1] > c[i]; çocuk c[0] ≥ ebeveyn c[0] |
| 1b | `tPaid` 7030, `respec` 7094 | kayıt `td99` = göç anında yeni − eski bedel; `tPaid` bunu düşer; Sıfırla'dan sonra 0 | eski kayıtta alınmış düğümler durur, iade = ödenen |
| 2 | `KM74` 4787, `UTH[3]` 4951, `ITEMP` 4959 | KM74 1000,1200,1200,1200 → 1000,1000,1700,3000; UTH koşu 4 Kat.4 2360,8340,7590,13200,8880 → 2900,10000,18000,28000,24000; ikram 6.2Qi → 7Qi, 2.2Sp → 5Sp | sim: iyi oyuncu 54 / 69 / 87 / 90 dk (v98: 54 / 61 / 54 / 62) |
| 3 | `vtWatch68` 8816 | `vt68Show` kendiliğinden açılmaz; yalnız `cv79` | ikisi aynı anda açık olamaz |
| 4 | `frame` 6300 | `hold99()` doğruysa PAUSED dalındaki gibi `G.last=now`, tekrar iste | eğitim açıkken `G.gt` değişmez |
| 5 | `goDesk79` 10243, `dt80Start` | tanıtım açıkken (`S.dt80===1`) etkin turda da masaüstü açılır, saat 4 ile durur | geri düğmesine gerçek tıklama masaüstünü açar |
| 6 | `dropNext69` 9336 | masada 20 sn bekleyen kâğıt: kedi bir kez "Masadaki kâğıda dokun." der, 60 sn'de tekrar; telefonda kâğıt altı masa çizgisinde | balon çıkar; telefonda kâğıt sahne içinde ve düğmeyi örtmez |
| 7 | `cb81`, `pos83`, `notifyPL` 5502 | balon #main ile kesişirse #main'in üstüne; kazanç pulu #main'in üstünde ortalı | kesişim 0 px |
| 8 | `.tstrip` 3648–3651, `bnPlace` 9747 | etiket geri düğmesinin sağına/dişlinin soluna; ağaç açıkken bildirim başlık satırında | etiket kutusu × düğme kutusu = 0; bildirim × düğüm = 0 |
| 9 | 6189–6251, 6330 | "BAŞLA" ↔ düğme yazısı aynı; "10$" → "$10"; Kat.2+ "En az $X gerek" | eski ifadeler DOM'da yok |
| 10 | `up68` 8684, `pips78` 9897 | "Sv 9 · 1/8"; kilit "Önce Wi-Fi 3/8" | ortak numara kalır |
| 11 | `ui` 6330, `ceShow79` | bağlantı yok → "Wi-Fi gerekli", not "Pebble'ın Wi-Fi'sini yükselt"; para yok → not "En iyi coinin: X" | düğme yazısı değişir, tıklanınca o coine geçer |
| 12 | `pcs`, 8607, `pcs` kullanan pullar | EN "+7.8%", "Buy · 1 Paw"; "1 Paw / 2 Paws" | EN'de "%7" biçimi grafikte yok |
| 13 | `#stage.tel #rcpt`, `drawChart` etiketleri | fiş Başla'nın üstünde biter; telefonda son 3 işlem etiketi | fiş × #main = 0 |

Riskler: `TREE` ve `KM74` saf bölümde (sim aynı dosyayı okur); eski `!important` kuralları; `Al` anahtarı iki yerde; `frame` sarmalayıcıları fill79'u da çalıştırır (durdurma en dış sarmalayıcıda yapılır); Wi-Fi ortak numarası kullanıcı kararı, değişmez.

## a3 — tam şartname
**Bedeller (Pati):**
tc2 1,2,4,10 · tc4 1,2,3,5,9 · tc5 1,3,10 · tc6 1,2,4,12 · tc7 2,6 · tc8 18 · tc9 6 · tc10 20,30 · tc11 3,6,14 · tc12 7,15
ot1 1 · ot2 1,2,3,5,9 · ot3 2,6 · ot4 2,4,8 · ot5 22 · ot6 8,40 · ot7 9,16,28 · ot8 100 · ot9 3,6,12 · ot10 6,14 · ot11 24,32 · ot12 10,24
ks1 1,3,8 · ks2 1,2,3,5,9 · ks3 2,4,7,14,32 · ks4 5 · ks5 3,7,16 · ks6 4,10,24 · ks7 14,64 · ks8 48 · ks9 50,70 · ks10 70,420 · ks11 7,20 · ks12 6

**Göç (`pm99`, bir kez, yüklemede):** seviye başına yeni − eski bedel toplanır → `S.td99`. Pati'ye, ağaca, kozmetiğe dokunulmaz. Yeni kayıtta 0. Ağaç boşalınca (Sıfırla) 0. `td99`, `pm99` prestij ve Yeni Oyun+'da taşınır.

**`hold99()`** doğru: `SIL.cur`, `#cv79o`, `FC80.on`, `S.dt80===1` tanıtımı ya da eski `#vt68.on`. Tur başlamamışsa etkisi yok. Kedi balonu (konuşma) saati durdurmaz, çünkü ekranı kapatmaz. En fazla bekleme yok; eğitim kapanınca saat kaldığı yerden sürer. Bobby, robot ve emir gecikmesi aynı saati kullandığı için onlar da durur.

**Masaüstü tanıtımı:** geri düğmesi titremez, tur korunur; oyuna dönünce açık pozisyon aynı fiyat ve sürede.

**Öğreten düğme:** kademe 8 → "WI-FI GEREKLİ"; dokununca Wi-Fi'si en az dolu önceki coine geçer. Para yetmeyen coin → düğme kapalı kalır, not "Gerekli: $X · oynayabileceğin: Nova" (en pahalı oynanabilir coin). Kurtarma turu metni aynen.

**Fiyat değişince oyuncuya söz:** göç gören kayıtta ağaç bir kez "Ağaç bedelleri değişti; aldıkların duruyor." bildirimi.

**Uygulama sırası:** yedek → saf tablolar → "v99 BAŞLA" JS bloğu (2 grup: oyun akışı, yerleşim) → smoke "v99" bloğu + eski beklentiler → baştan oynama (masa + telefon, TR + EN) → belgeler → `surum.sh`.

**Testler (smoke v99):** bedel kuralı; göç/iade; tek eğitim; saat durur; geri düğmesi; balon/pul/fiş/etiket kesişimleri masa + telefon; Wi-Fi n/8; düğme yazıları; EN yüzde ve Paw; konsol temiz.

**Ölçüm (H adayı, 12 tohum):** ortalama 123 / 155 / 141 / 159 dk (toplam 579; v98 488), iyi 54 / 69 / 87 / 90 dk (toplam 300; v98 231). Bitiren: ortalama 12 / 11 / 11 / 12, iyi 12 / 12 / 12 / 12.
**Uygularken eklenen:** EN'de "1 Paws" her yerde "1 Paw"; ağaç rozetinde "Buy"; EN'de ağacın alt sırası kesiliyordu (Experience sütunu iki satıra kayıyordu), düzeldi; telefonda biten yükseltme "✓".
