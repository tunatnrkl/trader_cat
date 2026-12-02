# v62 S2–S4 ilerleme notu (devam eden ajan için)

Görev: master-prompt S2 (ikramlar), S3 (yıldız + Koşu Özeti + 24 düğüm ağaç + Tecrübe + v51 göçü + dükkan fiyatları), S4 (denge).
Kural: commit/push YOK (Yönetici yapar). `tasarim/v62-maket/` dokunulmaz. Yeni CSS `<style id="v62p">` (v62s1'den sonra), yeni JS "v62 PRESTİJ" bloğu (v62 S1 bloğundan sonra, son `</script>` önce).

## Yedekler
- `yedek/index-v62-oncesi-S2S4.html` (değişiklikten önceki index.html, commit 6465fad ile aynı)
- `yedek/sim-v62-oncesi.js`

## Yapılanlar
- [x] Taban sim (eski dosya): `node araclar/denge/sim.js yedek/index-v62-oncesi-S2S4.html 8 v62taban` → `araclar/denge/sonuc-v62taban.json`
  (ort. 8,1 / 8,0 / 7,7 / 7,9 dk; iyi 4,0 / 4,1 / 4,1 / 4,5; oyuncu payı %39 / %9 / %8 / %2)
- [x] Saf bölüm: `PATI=[10,20,40]`, `JPT`, `JPV`, `jpVal`, yeni `TREE` (24 + 4 Tecrübe, n/en/d/de), `econ` yeni alanlar, `TMCAP=4`,
  `needU` (ks7 seviye × −%15), `itemP(r)` (foodP kaldırıldı), `needF` itemP ile, `BLEV` (Bobby boss kaldıracı ≤ 2x, D8).
- [x] `defS` v:51 + `js, ss, dth, dthr, rj, mj, asi`. v61 bloğunda `SHOPP=6`, boss +2 Pati satırı kaldırıldı.
- [x] sim.js v3: işlem listesi `{chg,dur,y,liq,caught}`, ağaç çarpanları (×4 tavan, hızlı/jackpot sınıfları), seri, yıldız ve Pati raporu, Tecrübe,
  ikram adımı (`fuA` açılış / `fuN` nakit), yeni REF, profiller (ilk, temkinli, riskci, hizli, bosta), tekrar/yeni hedefli kalibrasyon.
- [x] JS "v62 PRESTİJ" bloğu (index.html sonunda): ikramlar, masa nesnesi + "Kediye ver", dökme sekansı, Koşu Özeti, katalog kutlaması, yıldızlar,
  Tecrübe, tmod (TMC bağlamı), Asistan, Mama Ustası/Gurme, Dolu Kap, startPerks, Prestij Merkezi (ağaç + Sıfırla + dükkan), v51 göçü, I18N, testler.
- [x] CSS `<style id="v62p">`.
- [x] Konsol testleri: runTradeTests, runBobbyTests, runBobbyE2E, runRobotE2E, runJackpotTests, runPrestigeTests → hepsi geçti (scratchpad t1.js).

## Ek (kullanıcı isteği, 12-01): ağaç ≥ 3 dal, ≥ 40 düğüm
- [x] TREE 36 satın alınan (dal başına 12) + 6 Tecrübe = 42 düğüm; maliyet toplamı 730 Pati (Tüccar 208, Otomasyon 246, Kasa 276).
  Yeni: tc9 Hedef Satış, tc10 Çöküş Radarı, tc11 Soğukkanlı, tc12 Kâr Kilidi, ot9 Akıllı Kemik, ot10 Bobby Koçu, ot11 Oto-Tur Ritmi, ot12 Robot Bakımı,
  ks9 Altın Göz, ks10 Boss Ödülü, ks11 Sabır, ks12 Mama Sepeti, tx5 Sağlam Eller, tx6 Gazi. Yeni kayıt alanları: tpo (otomatik satış anahtarı, 1), sbn (akıllı kemik sayacı).
- [x] Ağaç ekranı 5 satır (masaüstü kaydırmasız sığar; telefonda dal sekmesi içinde kaydırma).
- [x] r0 kalibrasyonu geçerli (koşu 1 ağaçsız): UTH[0], UFD[0]=129 yazıldı. r1–r3 yeni ağaçla yeniden çalışıyor (scratchpad kal_1..3.txt, cal.html kopyası).
- Kalibrasyon sonrası: `python3 scratchpad/setuth.py index.html <r> '<UTH dizi>' <UFD>` (dikkat: önce r=3'ün satır sonu "]]" kontrolü).

## Durum: TAMAMLANDI (2026-12-01)
- Kalibrasyon r0–r3 bitti, UTH/UFD index.html'de. Doğrulama: `araclar/denge/sonuc-v62_r0..3.json`, robotsuz `sonuc-v62norob_r2/3.json`, profiller `sonuc-v62prof_r0/2.json`.
- Konsol testleri (6) geçti; `node araclar/qa/smoke.js` 84/84 geçti.
- Ekran görüntüleri `docs/tasarim/canli/v62/` (TR masaüstü, TR telefon, EN masaüstü, 42 düğümlü ağaç TR/EN masaüstü + telefon).
- Belgeler: `docs/prestij-ekonomi-v2.md` v62 bölümü, `ofis/karar-gunlugu.md`.

## Açık konular
- Robotsuz yavaşlık +%6–8 (hedef +%25–35; D8 ile çelişiyor, bkz. ekonomi belgesi).
- İyi oyuncu koşu 1'de 3,4 dk/coin (hedef ≥ 3,5; v61 4,0).
- Profil modelleri (ilk, temkinli, bosta) kaba; sonuçları gerçek oyuncu testiyle doğrulanmalı.
- 6.12 hedefleri koşu 3–4'te aritmetik olarak birlikte sağlanamaz (tekrar 6,8 / 7,2).
- CLAUDE.md (kayıt v51, 42 düğüm, ikramlar) Yönetici tarafından güncellenmeli.
