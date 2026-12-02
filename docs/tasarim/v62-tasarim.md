# v62 görsel sistem — uygulama belgesi (S5–S8)

Kaynak: `docs/master-prompt.md` Bölüm 7, EK C/H/I/J/O/Q/R; onaylı maket `tasarim/v62-maket/` (ONAY 1, `NOTLAR.md`).
Uygulama: `index.html` içinde `<style id="v62">` (CSS) ve dosya sonundaki `/* v62 GÖRSEL BAŞLA */ … /* v62 GÖRSEL SON */` (JS).
Oyun mantığına, ekonomiye, saf bölüme (`/*PURE-START*/`…`const BONEC`) ve kayıt biçimine dokunulmadı. Yedek: `yedek/index-v62-gorsel-oncesi.html`.

## 1. Belirteçler ve yazı tipi (S5)
- `:root` 7.2/7.4/7.5/7.9 değerleri birebir (`v62-tokens.css`); telefon yazı ölçeği `#stage.tel` altında. `color-mix` yok (NOTLAR S14).
- Eski katmanların değişken adları belirtece bağlandı (`--acc → --gold-500`, `--pos → --up-500`, `--sf → --sf-0`, `--tx → --tx-1` …), böylece
  v61c/v62p (Prestij Merkezi, ikram, yıldız) kuralları da yeni paleti kullanır.
- **Inter** gömülü woff2 alt kümesi: 500 / 700 (600–700) / 800 (800–900), Latin + Latin-1 + Latin Ext-A (ç ğ ı İ ö ş ü) + oklar, ▲▼, ★, ×;
  toplam ≈ 68 KB ikili (base64 ≈ 91 KB). Lisans: Inter, SIL Open Font License 1.1, © The Inter Project Authors (rsms/inter); alt küme `pyftsubset` ile.
  Yedek yığın: -apple-system, SF Pro Text, Segoe UI, Roboto, Helvetica Neue, Arial. Bütün rakamlar `tabular-nums`.
- Pati Dükkanı oda rengi (`html[data-bg]`) `--room-*`, `--floor`, `--desk-*`; tema rengi (`html[data-th]`) `--gold-*` ve `--info-*` ailesini değiştirir
  (EK P değerleri; 300–700 tonları ve üstüne yazı rengi önceden hesaplandı, üstüne yazı/500 oranı 8,0–9,9:1). `--up`, `--dn`, `--boss` hiçbir temada değişmez.
- Eski `<style id="v61">` silindi; kuralları belirteçlerle `v62` bloğunun başına taşındı. v61c içindeki eski oda/tema satırları silindi.

## 2. Bileşenler
| Bileşen | Uygulama |
|---|---|
| Kasa kartı | `#cashp` ayrı panel (124 / telefon 180). Kanvas sayaç gizli; DOM `#v62c`: "$" `--gold-400` + bakiye display-xl 40/60 px, sığmazsa 28/44'e küçülür. Biçim yalnız gösterim: `fmt62` 2 ondalık ("$21.84M"), BigInt hesap değişmedi. "SONRAKİ HEDEF" + hedef (sonraki kilitli coin ya da ikram) + 8/16 px ilerleme çubuğu + yüzde; ikram hedefinde çubuk ikram renginde. Artışta 600 ms, azalışta 300 ms sayar; büyük kârda 700. ms'de 1 → 1,04 → 1 |
| Katalog sekmeleri | Aktif = katalog rengi + üstüne yazı; pasif/kilitli = `--sf-in` + altta katalog renginde şerit; bitmiş katalogda ✓ (`--up-500`). Pati sekmesi yok (K5) |
| Katalog başlığı | "Katalog 2" (cümle düzeni) + yıldız sayacı |
| Coin satırı | 72 / 112 px; EK H.2 glifli radyal coin ikonu (20 coin, boss 2,5 px çizgi); ad h2, fiyat `--gold-400`, volatilite pipleri, yıldız pipleri; seçili = `--sf-2` + coin renginde 3 px şerit; kilitli = `--sf-in`; boss = `--boss-bg`; sonraki kilitli coinin adı/fiyatı + altın ilerleme (kasa kartındaki hedefle aynı); ikram satırı içeriği kadar uzar, AL düğmesi alt satırda |
| Mağaza kartı | `--sf-1`, 14 px köşe, `--e1`; ikon 34/64 px gömük kutu; başlık cümle düzeni; fiyat çipi: alınabilirse altın birincil, değilse gömük + kesik kenar + altında biriken yüzde kadar 3/5 px altın çubuk; "daha fazla" ipucu kaldırıldı, liste alttan yumuşak kaybolur |
| Monitör | 26 px köşe, `--mon-a → --mon-b`, koyu gölge, sol altta lamba yansıması; ekran `--ch-bg`; çene "TRADE-OS", güç ışığı parlamasız; boyun 120×40, taban 360×16 |
| Üst şerit | sayaç display 40/72, "ZAMAN ×1" çipi, coin adı h2 + durum label, kâr % display (▲▼ + `--up-400`/`--dn-400`) |
| Alt şerit | "KALDIRAÇ" etiketi + gömük segment (aktif altın), açıklama body, BAŞLA/SAT 280×56 (telefon 300×112): altın / nane (kâr) / mercan (zarar) eğimli düğme, basılı 2 px |
| Grafik | Çizim kodu değişmedi; `#cv` bağlamında renk eşleme (zemin `#0A1240`, kâr çizgisi `--up-400`, zarar çizgisi `--dn-400` (eskiden turuncu), eksen `--tx-3`) |
| Bildirimler | bant `--sf-1` + sol 4 px tür şeridi; kutlama `--gold-400` başlık; çöküş haberi üst şeridin ALTINDA (`--boss-bg`, sol `--boss-500` şerit, `--boss-300` yazı) |
| Modal | `--scrim`, `--sf-0`, 24 px köşe, `--e3`, başlık h1 |
| Menü | maket 6: canlı oda + %18–62 vinyet örtü; monitörde parlak bekleme ekranı; kart: altın ikon + "Trading Idle" + "Kedin için al-sat" + DEVAM ET → + "Koşu 2 · Katalog 2 · 1 sa 24 dk" + Ayarlar / Prestij Merkezi; sağ üstte TR/EN + ses. "Çıkış" kaldırıldı |
| Prestij Merkezi | ağaç (42 düğüm, mevcut 5 sıra yerleşim): maliyet çipi ikonun altında ortada, ad 13 px; telefonda ad iki satıra kırılır (30 px), harita panel içinde kayar (yükseklik 1260). Dükkan: 3 sütun büyük kart, gerçek sprite önizleme, altın AL, kullanılan kart nane çerçeve. Koşu Özeti telefonda iki sütun (düğme kaydırmadan görünür) |

## 3. Sahne (S6)
- `#room` (z 0, `#stage`'in ilk çocuğu): vinyet, lambrili duvar (`--room-1 → --room-2`), sol lamba sıcak ışığı + sağ pencere soğuk ışığı,
  ahşap raf (kitaplar, saksı), çerçeveli grafik baskısı, sağda pencere (gök, 34 yıldız, ay, şehir; yanan pencereler 8 sn'de bir değişir, ahşap pervaz),
  zemin, masa (üst yüzey `--desk-top`, lamba ışık havuzu α .34, **ahşap ön kenar ve ön yüz**), minder (Bobby).
- `#room2` (z 2, monitörün önünde): banker lambası + ışık konisi, kupa + 4 sn buhar, kalemlik.
- Karakterler: kedi masada monitörün sağında, Bobby solda minderde; kedi kabı 24×11 sanat pikseli (içerik ikrama göre: su, süt, ton, mama; kozmetik kap renkleri).
  Dış hat `#0A0F2E`. Tek piksel ölçeği `--apx`: sanat pikseli = tam sayı cihaz pikseli (`round(taban × sahne ölçeği × DPR)`), masaüstü 4 sahne px,
  telefonda ≈ 4,6 sahne px (hayvanlar maketin 3,46'sından büyük; görev isteği). Masa nesneleri telefonda ≈ 3,46 sahne px (sapma S-T1).
- Eski taban/duvar tuvalleri, "BOBBY"/"KEDİ" etiketleri ve köpek kulübesi gizlendi; alt paneller (`#foodp`, `#catp`) artık ölçeklenmiyor (tek ölçek).
- Pati Dükkanı/Prestij Merkezi masa düğmesi lambanın ve mama paketinin sağında; stickerlar monitör üzerinde çalışmaya devam eder.

## 4. Hareket (S7, EK I)
| An | Uygulama |
|---|---|
| Düğmeye basma | 80 ms 2 px aşağı (BAŞLA/SAT, fiyat çipi, menü) |
| SAT kâr (I.2) | kâr sesi; ≥ +%50'de 8 altın coin (8 px) satış noktasından bakiyeye yay çizer (600 ms, 30 ms arayla); bakiye 600 ms sayar; 700. ms'de bakiye nabzı |
| SAT zarar (I.3) | zarar sesi; kâr yüzdesi 160 ms 2 px yatay titreme; bakiye 300 ms azalır |
| Likidasyon (I.4) | ekran kenarı `rgba(255,90,106,.18)` yıkama 600 ms; "LİKİDASYON" çipi (ölçek .9 → 1); ses; titreşim 20 ms |
| Coin açılışı (I.6) | 200. ms'de çan; satır soldan kayar + 2 nabız (1 → 1,03) |
| Oda | pencere ışıkları 8 sn, kupa buharı 4 sn |
| Diğer | yıldız (I.5), katalog (I.7), ikram (I.8), ağaç (I.9), final (I.11): prestij işinden (v62p) aynen |
- Hareketi azalt: ayar (`S.set.rm`) ya da `prefers-reduced-motion` → `html.rm62`; coin uçuşu, titreme, yıkama, satır kayması, sayaç, buhar ve pencere ışıkları kapanır.

## 5. Ses (S7, EK J)
Mevcut `SX` altyapısı (`sxTone`, `sxNoise`). Ayarda efektler kapalıysa `sxCtx` boş döner, çalmaz. Yeni: sekme gizliyken ses yok; aynı ses 80 ms içinde tekrar çalmaz.
Yeni tarifler (`sfx3`): tık 1200 Hz 50 ms (eski kare dalga tık yerine), kâr C5→E5, büyük kâr C5·E5·G5 + 6 kHz şıngırtı, zarar 110 Hz, likidasyon E4→C4→A3,
coin açılışı 880 + 1318,5 Hz çan. Hav/miyav/mırlama, jackpot, katalog fanfarı, ikram sesleri mevcut (sfx2/sfx3). Düzey: 0,2 × kategori × olay (EK J oranları).

## 6. Telefon (S8)
- 844×390 ve 667×375 (dikeyde mevcut döndürme). Taşma denetimi (smoke): 24/24. Metinler ≥ 30 sahne px; uzun adlar `fit62` ile küçülür, mağazada gerekirse iki satıra kırılır.
- Telefonda coin satırında volatilite pipleri ve BOSS çipi gizli (ad tam genişlik); boss satırı rengi ve glifiyle ayrışır; yıldız pipleri fiyat satırında.
- Dokunma hedefleri: BAŞLA/SAT 112, kaldıraç 104, sekme 104 yükseklik (genişlik 73: 336 px sütunda 4 sekme), mağaza kartının tamamı fiyat çipine dokunur,
  Bobby satırları çipe dokunur, küçük düğmelere (i, anahtar, dişli, "Bobby ▾") 104 px görünmez dokunma payı.

## 7. Maketten sapmalar (gerekçeli)
| # | Sapma | Gerekçe |
|---|---|---|
| S-G1 | Ekranın üstünde ince "TRADE-OS" şeridi (ayarlar dişlisi, ANA PC / OTOMASYON MERKEZİ sekmeleri) kaldı | Ayarlar ve Otomasyon Merkezi'ne erişim gerekli; grafik çizimi bu şeride göre sabit (drawChart değiştirilmedi) |
| S-G2 | Telefonda hayvanlar ≈ 4,6, masa nesneleri ≈ 3,46 sahne px / sanat pikseli | Hayvanlar büyütüldü (görev); lamba aynı ölçekte ekranın alt şeridini örtüyordu |
| S-G3 | Ahşap masa ön kenarı/ön yüzü, raf ve pencere pervazı (`#C98A52 / #9A6436`, `#7A4A26 → #5E3519`); lamba havuzu α .34 | Görev: odaya doygun sıcak ikinci yüzey/ışık; `--desk-front` yerine ahşap |
| S-G4 | Kilitli coinlerden yalnız **sonraki** coinin adı/fiyatı görünür; diğerleri "Kilitli" | Maket hepsini gösteriyordu; v52 kuralı (kilitli içerik sızdırmaz) ile kasa kartındaki hedef arasında orta yol |
| S-G5 | Telefon coin satırında volatilite pipleri ve BOSS çipi yok | Adlar ≥ 30 sahne px'te kesilmeden sığsın; pipler mağazadaki Volatilite kartında |
| S-G6 | Kedi kabı doluluk seviyesi yerine dolu/boş | 24×11 maket kabı tek piksel ölçeğinde; içerik (su, süt, ton, mama) görünür |
| S-G7 | Pati Dükkanı'nda sağdaki büyük önizleme paneli yok | Dükkan HTML'i (v61c/v62) yeniden kurulmadı; kartlar büyük önizlemeli 3 sütun |
| S-G8 | Ağaçta maketin 24 düğüm yerleşimi değil, mevcut 42 düğüm 5 sıra yerleşimi | Kullanıcı ≥ 40 düğüm istedi; masaüstü kaydırmasız sığar |
| S-G9 | "Rapor" ayrı ekran değil; işlem geçmişi Ayarlar penceresinde | Mevcut yapı |
| S-G10 | Inter 600 ağırlığı 700 yüzüyle çizilir | Boyut sınırı (≤ 70 KB) |

## 8. Ölçüm
- Testler: runTradeTests, runBobbyTests, runBobbyE2E, runRobotE2E, runJackpotTests, runPrestigeTests geçti; `node araclar/qa/smoke.js` 84/84; konsol temiz.
- `!important`: önce 2362 → sonra **2077**. Yöntem: v62 kuralları yalnız gereken yerde `!important`; v62'nin her eşleştiği öğede gölgelediği eski
  `!important` bildirimleri (937 adet, 22 sahne × masaüstü/telefon ölçümüyle) silindi; silme öncesi/sonrası 20 görüntü piksel karşılaştırması: aynı.
- Kontrast: `tasarim/v62-maket/kontrast.js` 41 çift geçti; canlı sayfa denetimi (8 sahne, görünür bütün metinler, gerçek zemin rengi) AA'yı geçti
  (tek bulgu "0/6" kategori sayacı `--tx-3` → `--tx-2` yapıldı). Tema düğme yazıları 8,0–9,9:1.

## 9. Ekran puanları (Bölüm 10.5; 1–5: Canlılık · Olgunluk · Sıcaklık · Tutarlılık · Okunurluk · Ticari özen)
| Ekran | Önce | Sonra |
|---|---|---|
| Menü | 3·3·2·3·4·2 | 5·5·4·5·5·4 |
| Ana ekran masaüstü | 3·4·3·3·4·3 | 4·5·4·4·4·4 |
| Ana ekran telefon | 3·3·3·3·3·3 | 4·4·4·4·4·4 |
| Tur içi kâr | 3·4·3·3·4·3 | 4·5·4·4·4·4 |
| Zarar / likidasyon | 3·4·3·3·4·3 | 4·5·4·4·5·4 |
| Boss çöküşü | 3·3·3·3·3·3 | 4·4·4·4·4·4 |
| İkram satırı | 4·4·4·4·3·3 | 4·4·5·4·4·4 |
| Dökme | 4·4·4·3·4·3 | 4·4·5·4·4·4 |
| Koşu Özeti | 4·4·3·4·4·4 | 4·5·4·4·4·4 |
| Ağaç masaüstü | 4·4·3·4·4·4 | 5·5·4·5·4·4 |
| Ağaç telefon | 4·4·3·4·3·3 | 4·4·4·4·4·4 |
| Dükkan | 3·4·4·3·4·3 | 4·4·5·4·4·4 |
Neden 5 değil: oda hâlâ ağırlıkla lacivert (sıcaklık lamba, ahşap masa, kedi/Bobby ile geliyor); Pati Dükkanı'nda önizleme paneli yok; telefon coin satırı sade (pip yok).
İyileştirme turları: (1) belirteç + bileşen + sahne ilk sürüm; (2) taşma/telefon satırı/menü/ağaç düğüm/Koşu Özeti; (3) dükkan, ikram satırı, haber bandı, kasa çubuğu, dokunma hedefleri.

## 10. Ekran görüntüleri (EK R) — `docs/tasarim/canli/v62/{once,sonra}/`, masaüstü `NN-ad.png`, telefon `tel-NN-ad.png` (1600×900 / 844×390, DPR 2, 256 renk)
| Dosya | Ne gösteriyor · kanıtladığı kural |
|---|---|
| 01-menu | canlı oda + kart, DEVAM ET, Prestij Merkezi · K1, K2, K3, K10 |
| 02-ana | ana ekran, kasa kartı, oda, kedi masada · K1, K13, K14, R12 |
| 03-tur-kar | kârda nane SAT, ▲ yüzde · 7.3, 7.6 |
| 04-tur-zarar | zarar (mercan, ▼) · 7.3 |
| 05-likidasyon | yıkama + LİKİDASYON çipi · EK I.4 |
| 06-boss-cokus | çöküş bandı üst şeridin altında · 7.3 |
| 07-yildiz | jackpot bandı, yıldız pipi · 6.6 |
| 08-coin-acilis | yeni coin bandı · EK I.6 |
| 09-katalog-acilis | katalog 2 kutlaması · K8 |
| 10-ikram-kilitli / 11-ikram-hazir | ikram satırı ve hedef · K6, K7 |
| 12-ikram-masada / 13-dokme | masadaki şişe, dökme · EK I.8 |
| 14-kosu-ozeti | Koşu Özeti (telefonda iki sütun) · K5 |
| 15-agac-prestij / 16-agac-kosu-ici / 17 (telefon dal sekmesi) | 42 düğüm, çipler, iki satır ad · K4 |
| 18-dukkan | Pati Dükkanı 3 sütun · K10 |
| 19-sticker-duzenle | sticker düzenleme, masa düğmesi · 6.10 |
| 20-otomasyon-merkezi / 21-ayarlar / 22-rapor / 23-final | ikincil ekranlar yeni belirteçlerle |
| 24-en-ana / 25-en-agac / 26-en-dukkan | EN taşma yok · R7, R11 |
Önce/sonra birleşik: `docs/tasarim/canli/v62/once-sonra-{ana-masa,ana-tel,menu-masa,dukkan-masa}.png`.
Araç: `node araclar/qa/v62-ekran.js <klasör> [masa|tel|hepsi] [regex]` (önce görüntüleri için `TI_URL=file://…/yedek/index-v62-gorsel-oncesi.html`).

## 11. Açık kalanlar
- EK I.1 (alış noktası/çizgisi çizim koreografisi) ve I.10 (yeni koşuda sabah ışığı) yapılmadı; grafik çizimi değiştirilmedi.
- EK J süzgeçleri (alçak geçiren) uygulanmadı; ayrı ses kaydırıcıları yok (ayarlar: müzik / efekt aç-kapa).
- 7.7 "Koşuya göre oda" (P2) yapılmadı. Pati Dükkanı önizleme paneli yok.
- Gerçek iOS Safari / DPR 3 cihazda denenmedi (Chromium).
