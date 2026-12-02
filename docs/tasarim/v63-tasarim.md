# v63 — uygulanan tasarım ve ekonomi (2026-12-02)

Şartname: `docs/v63-prompt.md` (U1–U15, E1–E8). Maketler ve kör test: `tasarim/v63-maket/`, `docs/tasarim/v63-ilerleme-maket.md`.
Ekonomi önerisi ve sim: `docs/tasarim/v63-ekonomi.md`, `araclar/denge/sonuc-v63-uygulama.json`.
Kullanıcı ONAY sorularına cevap vermedi; önerilen varsayılanlar uygulandı: monitör A, seçici kontur, telefonda geniş çerçeve (48/104),
final koşusu Pati verir (+ bitmiş kayda telafi), otomasyon payı düzeltmesi sonraki tura, 4.9 öneriler yapılmadı.

## Kod yerleşimi
- CSS: `<style id="v63">` (v62'den sonra). Yeni `!important` yok: eski kurallar yerinde belirteçlere bağlandı ya da aynı özgüllükte (`#stage#stage#stage …`) yazıldı.
- JS: "v63 BAŞLA … v63 SON" bloğu (v62 GÖRSEL SON'dan sonra). `K1` kapalı modül: maket ikonları (`ikonlar-v63.js`) ve çizim yardımcıları (`prestij-ortak.js`), oyunun `P()` vb. adlarıyla çakışmaz.

## Adımlar ve commitler
| Adım | İş | Commit |
|---|---|---|
| 1 | Monitör açık mavi kasa (A), gölgeler, çerçeve 30/76 (tel 48/104) | 19dfe46 |
| 2 | Bobby kartı ızgara düzeni, EN "BUILT", smoke: kart dışına taşan düğme | 1960b88 |
| 3 | Kedi + Bobby 64×64, aynı ölçek; tel OTO-TUR ekranı itmez (E8); Bobby paneli | ab75080 |
| 4 | 5 forma (sarı-mavi `#1F4FC8`, sarı-kırmızı + hakem), 5 rozet, yalnız çerçeve kuralı | 1002dcf |
| 5 | Pati ekonomisi, kalibre eşikler, dükkan fiyatları, final Pati'si, kayıt v52 | c37796a |
| 6 | Prestij Merkezi: Tırmalama Ağacı, yazıcı fişi, raf dükkân | 5ec27de |
| 7 | E1–E4, smoke: monitör kontrastı, sprite ölçeği | a729dd3 |

## Ölçümler
- Monitör–duvar kontrastı (WCAG): gece 2,91 · bordo 3,01 · orman 2,96 · kömür 3,04 · okyanus 2,87 · gün batımı 2,94 (önce ~1,05).
- Bobby kartı: masaüstü düğme sağı 1569 < kart 1580 (önce 1583); telefon 819 < 827 (önce 874).
- Sim (ortalama oyuncu, dk/coin): 7,5 / 8,1 / 8,0 / 8,0. Pati/koşu: 115 / 277 / 496 / 445 (önce 15 / 35 / 114 / 0). 3. katalog sonunda ~500 Pati → ağacın büyük kısmı alınabilir.
- Göç v51 → v52: biten her prestij için `PATI_yeni − PATI_eski + CATB` (r0 +65, r1 +185, r2 +305), oyunu bitirmişe +300; bir kez (`pmig52`).
- Smoke 100/100.

## Hakem (easter egg)
`S.cos.eq.catKit==='fsk'` iken `#catp` içinde `#refc` (64 ızgara, kedinin %80'i, aynı ölçek). Sağdan yürüyerek gelir, kedi biraz sola kayar.
Girişte ve 20–40 sn'de bir düdük (WebAudio, ses kapalıysa sessiz), ara sıra sarı kart; zarar → düdük, likidasyon → düdük + kart.
Hareketi azalt: yürüme/poz yok. Forma çıkınca sağa yürüyüp gider. Bobby giyerse gelmez.

## Bilinen sapmalar / kalanlar
- Kör test 3. tur maketlerde yapıldı (K1 3/2, fiş 4/3, raf 3/3); uygulamadan sonra yeniden kör test **koşturulmadı**.
- Raf dükkân, maketteki "askılı ray + raflarda kategori grupları" yerine mevcut kart ızgarasının ahşap/kumaş/etiket diliyle yeniden giydirilmesi.
- Otomasyon gelir payı koşu 2–3'te %17–20 (öneri: sonraki tur). İyi oyuncu koşu 1'de ~3,3 dk/coin.
- Rozet `rsk` (sarı-kırmızı) şartnamede yoktu; formaya uyum için eklendi.

Görüntüler: `docs/tasarim/canli/v63/`.
