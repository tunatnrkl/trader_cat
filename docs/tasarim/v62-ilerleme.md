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

## Sıradaki
- [ ] Kalibrasyon (4 paralel süreç): `node araclar/denge/sim.js index.html 5 --kalibre <r> 9 8` (r=0..3) → çıktıdaki UTH[r]/UFD[r] index.html'e
- [ ] Doğrulama: `node araclar/denge/sim.js index.html 8 v62` + `ROBOTYOK=1 node araclar/denge/sim.js index.html 8 v62norob 2,3 ortalama` + profiller
- [ ] smoke.js güncelle (eski prestij/dükkan testleri v62'ye; yeni: v50→v51 göçü, prestij→Sıfırla→yeni koşu, bant/başlık çakışması, ikram satırı görünür)
- [ ] Ekran görüntüleri `docs/tasarim/canli/v62/`
- [ ] docs/prestij-ekonomi-v2.md v62 bölümü, ofis/karar-gunlugu.md

## Açık konular / kararlar
- 6.12 tekrar hızı: "ilk kez 9–10, tekrar 5–6, ortalama 8" koşu 3–4'te aritmetik olarak birlikte olamaz (koşu 4: 15 tekrar + 5 yeni adım).
  Öncelik koşu ortalaması (K11): hedef yeni katalog 10 dk, ikram 8 dk, tekrar koşu 2: 5,5 · koşu 3: 6,5 · koşu 4: 6,9 dk.
- D8: Bobby'nin boss turlarındaki kaldıracı ≤ 2x (BLEV). Ölçüm (kalibrasyon öncesi, 4 tohum): oyuncu payı %58–70.
- Göç bandı (bir kez) ana ekranda Pati sayısını gösterir: şartname 9.3 bunu açıkça istiyor (K5 istisnası).
