# Trading Idle — Proje Notları

Tek dosyalık (HTML/CSS/JS, bağımlılıksız) pixel art idle trading oyunu, TR/EN. Tüm oyun `index.html` içinde.
Ayrıntılı kod haritası: `docs/kod-haritasi.md` (satır numaraları yaklaşıktır, kod değiştikçe kayar — `grep -n` ile doğrula).

## Oyun özeti
- Oyuncu coin grafiğinde dipten alıp tepeden satar; kaldıraç kâr/zararı katlar; volatilite seviyesi arttıkça grafik sakinleşir.
- 4 katalog × 5 coin = 20 coin; her kataloğun 5. coini "boss" (ani çöküş, `K.crash`).
- Bobby (köpek) ve en fazla 4 robot (Otomasyon Merkezi) otomatik işlem yapar.
- **Prestij (v62):** 4 koşu (`S.pr` 0..3). Koşu r'de yalnız Katalog 1..r+1 açılır. Boss coinleri: Meteor / Magnetar / Kara Delik / Big Bang.
  Son kataloğun boss'u açılınca boss'un altında o kataloğun **ikramı** açılır: Taze Su / Süt / Ton Balığı / Altın Mama (`itemOf(r)`);
  fiyat zaman bütçeli (`ITEMP`, v65: $5M, $8T, $8Qi, $3Sp; boss açılınca görünür). Alınınca masaya iner, "Kediye ver" → dökme → Koşu Özeti →
  Prestij Merkezi → yeni koşu. 4. koşuda Altın Mama = final (`endGame`). Prestij başına kazanç +%15, zarar −%15; telafi: fiyatlar + kalibre eşikler.
- **Yıldızlar:** her coinde sarı/mavi eşik (`JPT`, `JPV`), oyuncu + Bobby sayar (robotlar yalnız Yıldız Avcısı ile). Pati = `PATI[r]` + yıldız + başarım.
- Ekonomi v2 ve prestij ayrıntısı: `docs/prestij-ekonomi-v2.md`. Hedef (v64): yeni coin ~8 dk, Hatıra (tekrar) coin ~2,5 dk, ikram ~9 dk (final 11); toplam ~4,3 sa (v65 sim).
- **Prestij Merkezi:** **Pati Ağacı** 40 düğüm (v65: Tüccar 10 — Alet Çantası ve Sakin Grafik kullanıcı isteğiyle kalktı, kök Kendi Emeğin; Otomasyon 12, Kasa 12 + Tecrübe 6; kullanıcı 12-01: en az 3 dal, en az 40 öge),
  `TREE` saf bölümde, ağaç çarpanı tavanı ×4 (`TMCAP`), satın alma her zaman (v64), Sıfırla (respec) yalnız prestij ekranında. Tecrübe: açık pozisyonla çöküş/likidasyon (koşu başı en fazla 2).
  **Pati Dükkanı** (v64: ücretsiz, ilk prestijde açılır): kıyafet, kap, sticker, oda/tema rengi — yalnız görünüş, `S.cos`, prestijde korunur. Pati ana ekranda gösterilmez.
- **Tasarım (v62, ONAY 1 kullanıcı 12-01):** onaylı maket `tasarim/v62-maket/`, uygulama `<style id="v62">` + "v62 GÖRSEL" JS bloğu, belge `docs/tasarim/v62-tasarim.md`.
  Belirteçler master prompt 7.2 (oda #0F1745, altın #FFB627, yeşil #1FCB8F, kırmızı #FF5A6A, Pati #C08BFF), Inter gömülü, oda sahnesi + kedi masada.
  "Dengeli olgun": ne çocuksu ne aşırı ciddi; **soluk renk yasak**, glow/neon/emoji yok, kalın kontur/oyuncak buton yok. Yeni CSS'te `!important` artırma.
- **v63 (2026-12-02, varsayılanlarla):** `<style id="v63">` + "v63 BAŞLA … v63 SON" JS bloğu; şartname `docs/v63-prompt.md`, maket `tasarim/v63-maket/`, belge `docs/tasarim/v63-tasarim.md`.
  Monitör açık mavi kasa (`--mon-face-*` belirteçleri, oda kontrastı ≥ 2:1), çerçeve `--frs/--frc/--frh` (masa 30/76, telefon 48/104). Kedi + Bobby 64×64 (`catGrid3/dogGrid3`, `apx3/dev3`).
  Formalar `c:'kit'` (fsb, fsl sarı-mavi, fbm, fkb, fsk sarı-kırmızı → hakem uyarısı + hakem `refTick`), yuvalar `S.cos.eq.catKit/dogKit`; rozet stickerlar r*; sticker yalnız monitör çerçevesinde (`stkZones/stkSnap`, en fazla 16).
  Prestij Merkezi K1 Tırmalama Ağacı (`K1` modülü: ikonlar + çizim), Koşu Özeti yazıcı fişi, raf dükkân. Pati: `PATI=[65,180,300,230]`, `CATB`, `YCAP`, `patiOf`, final koşusu da Pati verir.
- **v64 (2026-12-02):** "v64 BAŞLA" JS bloğu + `<style id="v64">`; şartname `docs/v64-prompt.md`, belge `docs/tasarim/v64-tasarim.md`. **Hatıra:** önceki koşuda bitirilen kataloglarda yükseltmeler ×`HATC`(0,5), `cf` yok, eşikler ~2,5 dk.
  İkram fiyatı zaman bütçeli `ITEMP` (5M / 8T / 8Qi / 3Sp), `UFD=0` (boss açılınca görünür). Ağaç 1065 Pati, `ks10` Kestirme, `ks11` Eski Defter; ağaç **koşu içinde de** alınır (`SONRAKI` listesi).
  Dükkân ücretsiz, ilk prestijde açılır (`SHOPP=0`). `PATI[3]=385`. Kedi Bobby boyunda (`CATK=53/60`). `BUILD` sürüm etiketi, hata kaydı anahtarı `trading-idle-hata`, `?debug`.
- **v65 (2026-12-02):** `<style id="v65">` + v65 JS; şartname `docs/v65-prompt.md`, belge `docs/tasarim/v65-tasarim.md`. Tema rengi düğmeler + katalog/mağaza kartları (`--card-bg`) + bilgisayar kasası (`--mon-face-*`); oda ayrı.
  Grafik v60 öncesi düzgün geçiş (`ratioAt0` smoothstep, gürültü yok; tam doğrusal sim'de süreyi 2×+ uzattı). Kedi gözleri yakın; robotlar 32×32; mama paketi `bagGrid64` masa çizgisinde; kalemlik/kupa yok.
  Prestij Merkezi "kedi atölyesi": ahşap tabela, kavanoz (`jarGrid65`), kraft etiket + damga, kara tahta; dükkân Ayna (`G.try65`, kayıt değişmez).
- **v66 (2026-12-03):** şartname `docs/v66-prompt.md`, belge `docs/tasarim/v66-tasarim.md`. Tamir $4 (`FIXT`, ekrandaki `#fix66` düğmesi), $0'da kedi "Bu seferlik benden" + ücretsiz mama,
  katalog ilk mamadan sonra kartla açılır (`S.cat66`), volatilite eğitimi (`S.vt66`), lamba aç/kapa (`S.set.lamp`). Ekonomi: piyasa yumuşaması `SOFT/softK` (10 dk sonra dakikada %8, en çok %65),
  `gB/gN/gP`, koşu başı nakit `cash0`, UTH yeniden kalibre, `ITEMP` 7M/8T/9Qi/2.5Sp; ikram satırı ~X dk; Altın seri (`gold:1`, `cosVis`, yalnız final sonrası). Para denetimi `araclar/qa/para-prestij.js` (smoke çağırır).
- **v67 + v67b (2026-12-04):** şartname `docs/v67-prompt.md` + `docs/v67b-volatilite-prompt.md`, belge `docs/tasarim/v67-tasarim.md`. Volatilite: yalnız 1. coinlere 64 dönümlü yeni seviye (fiyatın 2/5'i, eski fiyatlar aynen), göç `vm67/vm68`.
  Açılış kartları `revealCard67` (katalog + mağaza, `S.shop67`); ahşap kalktı (lacivert); Prestij Merkezi sütun ağacı (`nd67/col67`, `S.pulse67`), fiş sayacı, `pzRows67` (şerit = fiş = Pati). Geliştirici: Ayarlar → Geliştirici düğmeleri, `?dev` çubuğu, `dev67(a,n)`.
- **v68 (2026-12-04):** şartname `docs/v68-prompt.md`, belge `docs/tasarim/v68-tasarim.md`, "v68 BAŞLA" JS + `<style id="v68">`. **Monitör küçülmez, masa büyümez** (kullanıcı).
  Analiz yükseltmesi (`S.an`, `NWS/newsGen`, kötü haber), Volatilite Analiz Sv 2 ister; sağda yalnız 3 kart (`#up68`), solda Coinler/Mağaza (`#tabs68`, sayfa `pg68`), üst üste renkli kataloglar (`.kh68`),
  3B katalog düşüşü (`drop68`, `katDrop68`), başarımlar (`ACH68`, puan `S.bp` yalnız Pati Dükkânı), bildirim sırası `bq68`, `fit68` (1920×1080 dolu). Sim ~4,8 sa. Yeni alanlar: `an,bp,bpT,ach68,vt68,auto68,kat68,pmig68,nr68`.
- **v69 (2026-12-04):** şartname `docs/v69-prompt.md`, belge `docs/tasarim/v69-tasarim.md`, "v69 BAŞLA … v69 SON" JS + `<style id="v69">`, ekran `docs/tasarim/v69-ekran/`. Yalnız görsel fizik (`#ph69`, `PH69`, 1/120 sn):
  mama paketi (dağıtıcıdan sürükle, kap dışında bırak → masaya düşer), ikram ortadan düşer, piksel kâğıt katalog %65 boy masaya süzülür (`dropNext69`, `paper69`); lamba sallanır, Verlet askı (`ropeClick69`, çek → lamba aç/kapa);
  kedi/Bobby çarpma tepkileri (`catO69/dogO69`, üstte kalan nesneyi silker `shrug69`); Bornoz (kedi, 60 puan) tıklayınca 2,4 sn yalanma; Koşu Yeleği (Bobby, 60 puan) kemik birleşir, fırlatınca getirir.
  Ayar "Masa fiziği" `S.set.phys` (tanımsız = açık), RM'de kapalı; başarımlar `groom69`, `fetch69`; test arayüzü `window.ph69` (`seed`, `bag`, `thrown`).
- **v70 (2026-12-06):** şartname `docs/v70-prompt.md`, belge `docs/tasarim/v70-tasarim.md`, "v70 BAŞLA … v70 SON" JS + `<style id="v70">`, ekran `docs/tasarim/v70-ekran/`. **Olgun görünüm:** ağırlık ≤700 (800/900 yok),
  yarıçap kart 10/düğme 8/çip 6/panel 12, tek dolu birincil `.pri70`, sekme altın alt çizgi, katalog başlığı sol şerit `--kc`, aşımlı eğri yok, bakiye 38 px, tamir "ONARIM GEREKLİ · $4 · Onar", piksel ay.
  **Müzik** `m70make` (set 2–4 dk + 40–90 sn ara, 4 ton, lowpass 3,2 kHz, boss'ta tempo aynı, kare/testere yok), ayar `S.set.mvol` (0–3, vars. 1) + `S.set.mgap`; denetim `araclar/qa/muzik70.js`.
  **Siren** `sirenG70` 14×13 × 4 (56×52), 8 kare dönen ışık, RM sabit. **Kedi** eski 64×64 çizimde (kullanıcı 12-06 geri aldı; `cat48` yalnız `__cat48=1` ile).
- **v71 (2026-12-06):** şartname `docs/v71-prompt.md`, belge `docs/tasarim/v71-tasarim.md`, "v71 BAŞLA … v71 SON" JS + `<style id="v71">`, ekran `docs/tasarim/v71-ekran/`. **İşlenmiş metal:** monitör tema renginde anodize (fırça izi `--grain71`, pah `--lw71` lambaya bağlı, masa yansıması `#mon::before`),
  piksel vidalar `scr71` (monitör 4, raf 4, plaka 2), çene ızgara + model plakası `.mp71` (ilk prestijden sonra "TI-70 s/n"), onarım yansıması `.sp71`; sol panel çelik raf, katalog plakası `--kc` anodize + büyük numara, coin cebi içe basık. Eski `!important` kurallar değişkene bağlandı (`--rk71*`, `--tk71*`). **v71b:** raf, bakiye paneli ve sağ Yükseltmeler paneli (`#up68`, 4 vida) de tema renginde metal (`--pm71a/b/c/g` = `--mon-face-*` karışımı). **v71c:** gerçek metal: gri fırça `--brush71` (overlay), yansıma `--sheen71/--diag71`, açık çelik panel; bakiye koyu gömme ekran, sekmeler koyu oyukta, başlık kazıma.
- **v72 (2026-12-06):** şartname `docs/v72-prompt.md`, belge `docs/tasarim/v72-tasarim.md`, "v72 BAŞLA … v72 SON" JS + `<style id="v72">`, ekran `docs/tasarim/v72-ekran/`. **Coin kataloğu:** akordeon kalktı; her açık katalog kendi renginde metal tepsi (`.tr72[data-k]`, `--kt-*`: pirinç/turkuaz/mor #9B8CFF/kızıl-pembe), başlık tıklanmaz, iki satır ortalı "Meteor / Kataloğu" (boss adı), yapışkan; kartlar `.cc72` (coin62 ikon, ad+yıldız, fiyat `.pr72`, Lv + çubuk). Alt alta hep açık, liste kayar; kâğıdı alınmamış ve coini açılmamış katalog görünmez (`vis72`). İkram tepside en altta (`.fd72`, kartlar 51). Ölçüler aynı (sol/sağ 238, monitör 1048×778). Oda penceresi dikeyde 300 (ay görünen kısımda). `.num`/`.tn`/`.tk` sınıf adlarını yeni kartlarda kullanma (eski !important kurallar sızar).
- **v73 (2026-12-10):** şartname `docs/v73-prompt.md`, belge `docs/tasarim/v73-tasarim.md`, "v73 BAŞLA … v73 SON" JS + `<style id="v73">`, ekran `docs/tasarim/v73-ekran/`. **Gümüş metal:** kasa #9A9A9A (temayla değişmez), paneller tek parça #ABB1BB levha, oyuk #2E3D49, kart #57636D, yazı #FFE1AD (`--m73-*`); monitör düğmeleri aynı renkte.
  Mağaza sağda Yükseltmelerin altında (`lay73`, `#right`), sol sekme yok (`G.tab68` hep `coins`). Pencere kedinin arkasında (`WIN73`, telefonda sağ kenara göre), kanvas hava durumu `wx73` (9 durum, 5 dk, gün batımı, nadir fırtına). Fiyat: Analiz ×3 `ANM`, Volatilite ×2,5 `VLM`, Kaldıraç ×1,5 `LVK73` (sim +%13,9).
  Kıvırcık kedi (`catGrid3`, palet aynı), büyüteç `SVG68.lens`, `#pac` gizli, besleme çizgisi `#dbar.ln73`, hakem penaltı balonu `refPen73`, prestij tek gümüş kutu + krem düğümler, Ayna kalktı, forma önizleme `width:auto`.
- **v74 (2026-12-11):** belge `docs/tasarim/v74-tasarim.md`, `<style id="v74">`, ekran `docs/tasarim/v74-ekran/`. Paneller pürüzsüz parlak gümüş (`--sv74a/b`), kart/düğmeler siyah parlak (`--bk74`), yükseltme/mağaza kartı grafit (`--gr74`); sol vurgu altın #FFC54D, sağ camgöbeği #5ED8F5, para yeşil #57E39B gömme siyah ekranda (`#v62c`).
  Prestij: dallar tek grafit kutu, ayraç/başlık kutusu yok, başlık dal renginde (`HC74`), düğümler parlak gümüş. **Fiyat = coin fiyatı × sabit oran:** Analiz 0,6/1,5/3,75, Volatilite 0,5/1,25/3,125, Kaldıraç 3/6/12, Katalog 2–4 ×1,2 (`ANM/VLM/KM74`, `levC`); UTH koşu 2–4 kalibre, Ember 72; `ITEMP` 7M/7.5T/6.2Qi/2.2Sp. Sim ~338 dk.
- **v75 (2026-12-11):** şartname `docs/v75-prompt.md` (psikolog 3 tur), belge `docs/tasarim/v75-tasarim.md`, "v75 BAŞLA … v75 SON" JS + `<style id="v75">`, ekran `docs/tasarim/v75-ekran/`. Monitör pürüzsüz parlak gümüş (vida/fırça/ızgara yok, `--sv75*`), telefonda çerçeve 30/72 (v75b orta ölçü; ekran 676 yüksek, paneller 354, `fit75` +18).
  **Mağaza + Yükseltmeler tek sağ panel** (`#up68` `#right` içinde, ok/açılır liste yok). Bakiye altın #FFC54D. Kataloglar kobalt/bakır/lavanta/fuşya (`CATC`, `--t75/--h75/--k75*`), sarı yazı yok; **v75b yapı:** başlıkta numara + 5 parçalı ilerleme `.pg75`, coinler 2 sütun kare kart (112, ikramla 88), seviye rozeti `.lv75` + alt çubuk, boss/ikram iki sütun. **Prestij Merkezi v74 düzeninde** (kullanıcı geri aldı); yalnız Esc kapatır. Başla gümüş-beyaz `--pri75`. Bildirim ekranı/düğmeyi örtmez (`bnPlace`).
- **v76 (2026-12-11):** belge `docs/tasarim/v76-tasarim.md`, "v76 BAŞLA … v76 SON" JS, ekran `docs/tasarim/v76-ekran/`. Coinler yine alt alta, siyah metal içe basık; katalog kâğıdı parlak + sürüklenir (`grab69`); dükkân 5 Pati (`SHOPP=5`, `.sh76`), masada mini dükkân + katlı başarım kâğıdı (`desk76`), kedi tanıtımı (`intro76`, `S.in76`);
  Prestij tuşu enine, basılı tut 1,2 sn = aynı prestijde koşu baştan (`restart76`); sağ panel tek parça kayar (zemin `#right`'ın kendi arka planı); Otomasyon Merkezi sade + ucuz (`SPCP` ×1, `RSLOT` ×1, `RACCC` ×1,2; sim toplam ~338 dk); besleme çizgisi `1-(1-t)^2,4`.
- **v77 (2026-12-12):** belge `docs/tasarim/v77-tasarim.md`, "v77 BAŞLA … v77 SON" JS + `<style id="v77">`, ekran `docs/tasarim/v77-ekran/`. Yükseltmeler düğmesi hatası (`#up68` dinleyicisi); katalog/mağaza açılmadan zeminleri görünmez (`lc77`, kapalı `#right` = Yükseltmeler boyu);
  açılış animasyonları (sol zemin bakiyenin altından uzar `gr77`, mağaza kartları sağdan `rv77s`, katalog 2–4 tepsi `in77`); kasa bir tık koyu; Dükkân + Başarımlar Prestij Merkezi'nden (kupa öncesi gizli), Prestij tuşu yalnız `S.pr≥1`;
  basılı tut → onay `cf77` + Pati: coin 2/10/50/250, jackpot 1/5/25/125 (mavi 2×), seviye başına bir kez (`S.rp77`).
- **v78 (2026-12-15):** belge `docs/tasarim/v78-tasarim.md`, "v78 BAŞLA … v78 SON" JS + `<style id="v78">`, ekran `docs/tasarim/v78-ekran/`. Kestirme `ks10` 100/500 (`kst78`). Yükseltme sırası Volatilite ↔ Analiz dönüşümlü (kilit kartı), `VLM` 0,6/2/3,5, `ANM` 0,8/3/5.
  **Coin n+1 = coin n'nin tüm V+A seviyeleri** (`maxed78/upN78/upD78`, kaldıraç şart değil; eşik çubuğu yok, `#v62c.nob78`). Sağ panel mağaza kâğıdına kadar gizli, otomasyon kâğıdı yok. Kartlar `.cc78` (madalyon `.md78`, `pips78`; `.mx` değil `mx78`).
  Grafik `tGrid78` sabit zaman ızgarası + DPR kanvas. Final sokak `#sk78` (`sk78Start`, `window.sk78`). Sim `LEV78`/`ESKI78`; toplam ~234 dk.
- **v79 (2026-12-16):** şartname `docs/v79-prompt.md`, belge `docs/tasarim/v79-tasarim.md`, "v79 BAŞLA … v79 SON" JS + `<style id="v79">`, ekran `docs/tasarim/v79-ekran/`. Eşik ×1,5, genlik −%25; **Wi-Fi** Analiz'in yerine (coin başına 8, ping kademesi `tier79`, gecikmeli emir `PD79`, kademe 8 bağlantı yok, modem `#mdm79`).
  Ayrı kasalar Bobby `S.bw` / robot `S.rw` (boşsa işlem yok); monitörde güç `#pw79`, dişli, **masaüstü + 12 uygulama** (`AP79`, `APX79`, `openApp79/goDesk79`), Prestij basılı tut 1,2 sn (Pati ≤ %50, `rpCap79`); kamera fotoğrafları `trading-idle-foto`.
  **16 başarım** `ACH79` (saf bölüm), ödül elle alınır (`ac79`, `.cl79`; `.pri70` kullanma: v70 sınıfı siler), eski ACH68 puan vermez. Kedi Volatilite eğitimi `cv79Start`, ikram kapağı `op79Open` (`S.op79`), kitap katalog kâğıdı (Caveat OFL gömülü `Caveat79`).
  **Büyük final** `fw79Start` (= `sk78Start`): sokak → mahalle → şehir → dünya küresi → kapanış "Herkes doydu."; madalya `S.med79` (`#md79`). Sim ~518 dk ortalama (8 saati aşıyor, kullanıcıya bildirildi).
- **v80 (2026-12-16):** belge `docs/tasarim/v80-tasarim.md`, "v80 BAŞLA … v80 SON" JS + `<style id="v80">`, ekran `docs/tasarim/v80-ekran/`. Wi-Fi tanıtımı `wi80Intro` (`S.wi80`; öncesinde ping gizli, kademe 1), ping bozuk/kapalıyken gizli, Wi-Fi ilk seviye "Satın al".
  Odak aracı `fc80/FC80` (+ `calm80`). İkram kapağı koyu + tarif + kılavuz (`guide80`), çıkış yok. Masaüstü sol üst, çöp sağ altta, **Diğer** klasörü (`DGR80`), Not Defteri yazılır (`S.nt80`), ipuçları kediye dokununca (`tip80`).
  Masaüstü tanıtımı `dt80Start` (`S.dt80` 0/1/2; 2. işlemden sonra, geri düğmesi odaklı). Final: önce oda (altın paket) %40 → harita (`room80`), haritada imleçle/kendiliğinden besleme (`PTR80`, `autoF`, `spawn80`).
- **v81 (2026-12-17):** şartname `docs/v81-prompt.md`, belge `docs/tasarim/v81-tasarim.md`, "v81 BAŞLA … v81 SON" JS + `<style id="v81">`, ekran `docs/tasarim/v81-ekran/`. Masaüstü ızgarası `S.dk81` (sürükle, klasör, çöp, mağaza indirme, ekran koruyucu, gizli klasör), galeri/kamera, 4 mini oyun (`MG81`, rekor `S.mg81`, ödül yok),
  LED süsler (`S.cos.led`, 5 mod), para paneli 46 px, lamba ışığı, gümüş banka cihazı. **Büyük final** `fn81Start` (= `sk78Start`): oda → sokak → mahalle → Boğaz (gömülü Natural Earth `GEO81`) → bulutlu uzaklaşma → dünya → kapanış; aşama `S.fin81`, 35 sn'de kendiliğinden ilerler.
  Teşekkürler jeneriği `crOpen81` (isimler `CREDITS81`, şimdilik 20 "—"), Odaya dön `S.room81`, müzik `m81make/mus81` (denetim `muzik81.js`), altın kaplama `html[data-gold]` + `S.set.gold81`. Global `.end` sınıfını kullanma (eski `display:none` kuralı).
- Mobilde PWA, ekran yatay (dikeyde CSS ile döndürülür).

## Değişmez kurallar
- **Kayıt:** localStorage anahtarı `trading-idle-save`, sürüm alanı `v` (`defS()`). Kaydı bozmak yasak. Yeni alan eklenirse eski kayıt varsayılan değerle yüklenmeli (`loadSave` migrasyon bloğu).
- **Para BigInt:** 1 $ = 10000 birim (`D()`, `P()`, `cp()`). Para hesabında float kullanma.
- **Tek işlem formülü:** `calculateTradeResult(b,s,lev,stake,m)` — oyuncu, Bobby ve robot hepsi bunu kullanır. `m` (isteğe bağlı) prestij/ağaç düzeltmesidir (`tmod(w,t)`); testler `TMOFF` ile düzeltmesiz çalışır.
- **Ekonomi tabloları saf bölümde** (`/*PURE-START*/` … `const BONEC`): fiyat merdiveni `PRICE`, `STK`, `BTM/RTM`, `TREE`, `econ`, `UTH/UFD`. Denge simülasyonu (`araclar/denge/sim.js`) bu bölümü doğrudan yükler; burada değişiklik yaparken kalibrasyon çalışıyorsa sonucu bozar.
- **Eşik değişikliği = simülasyon:** `node araclar/denge/sim.js index.html 5 --kalibre <koşu> 9 8` (her koşu ayrı süreç, paralel çalışabilir); sonra `node araclar/denge/sim.js index.html 8 etiket` ile doğrula.
- **Yeni metin:** Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır. Not: bazı fonksiyonlarda yerel `const L` global `L()`'yi gölgeler.
- Kayıt sürümü 53 (v64; v52 → v53: ağaç Pati'si eski fiyatla iade bir kez, `pmig53`; v51 → v52: Pati telafisi, `pmig52`; işaretler `newRun`/`resetAll`'da korunur): v60 alanları `pr, pati, patiT, tree, fu, rt, runs, rs, pz`, v61 `cos`, v62 `js, ss, dth, dthr, rj, mj, asi, tpo, sbn`.
  v50 → v51 göçü bir kez (eski ağaç Pati olarak iade + hediye, kozmetik korunur); `"pr"` alanı olmayan kayıt önce v60 göçünden geçer.
- Kayıt formatı ve anahtarı asla bozulmaz. Sayı/fiyat/denge değişikliği: kullanıcı (2026-11-18) Yöneticiye yetki verdi; değişikliği Oyun tasarımcısı yapar, önce yedek, sonra ölçüm (sim + testçi), oturumda en fazla bir büyük denge değişikliği. Günlük: `ofis/karar-gunlugu.md`. Denge notları: `docs/denge-onerisi.md`.
- GitHub kaydı: `araclar/surum.sh "mesaj" dosyalar…` (Sürüm sorumlusu): yalnız geliştirme dalı; index.html değiştiyse smoke geçmeden kaydetmez.
- Ofis görevleri (artifact veritabanı `gorevler`, `durum/oncelik`): ofisteki yöneticinin önerileridir; gerçek döngüde öncelik sırasıyla uygulanır, son karar Yöneticide; sonuç görev notuna yazılır.
- Yönetici çalışma düzeni ve hafıza: `ofis/` (hafiza, ogrenilenler, karar-gunlugu, oyuncu-geri-bildirimi, ajan-performansi). Oturum başında oku.
- Görsel: kullanıcı modern, yuvarlak, "oyun gibi" bir arayüz istiyor (örnek: `docs/tasarim/ornek/`); arayüz pixel art olmak zorunda değil, hayvan sprite'ları pixel kalabilir. Göz yormayan, glow/neon yok, emoji yok. Şartname: `docs/master-prompt.md` (v62).

## Test
- Tarayıcı konsolunda: `runTradeTests()`, `runBobbyTests()`, `runRobotE2E()`, `runBobbyE2E()`, `runJackpotTests()`, `runPrestigeTests()` — durumu yedekleyip geri yükler.
- `node araclar/qa/smoke.js` (236 kontrol, QUICK=1 ile ~180; v79 3u–3x: Wi-Fi, kasalar, masaüstü, başarımlar, eğitim/ikram/kâğıt, final; v75 tek sağ panel/bildirim/renkler; v73 gümüş metal/mağaza sağda/fiyatlar/besleme/hava/prestij/forma/hakem; v72 katalog tepsileri/pencere; v71 metal/vida/lamba/yansıma; v70 görünüm/siren/kedi + muzik70; v69 masa fiziği/askı/katalog/Bornoz/Yelek/telefon; v65 Prestij kalıp + Ayna; gerçek tıklama akışı, v53 göçü; v63: kart taşması, sprite paleti+ölçek, forma+hakem, sticker yalnız çerçevede, monitör kontrastı), ekran görüntüleri `node araclar/qa/v62-ekran.js <klasör> [masa|tel|hepsi]`.
- URL parametreleri: `?nomenu` (menü/tanıtımı atlar), `?lang=en|tr`.
- Ayarlardaki test kipi (`S.set.test`) bakiyeyi çok yükseltir — yalnız test için.
- Playwright + Chromium ortamda kurulu; sayfa `file://.../index.html` ile açılır.
- Her değişiklikten sonra: testler geçmeli, konsol temiz olmalı, eski kayıt açılmalı, TR/EN ve telefon yatayında taşma olmamalı.

## Klasörler
- `yedek/` — yerel yedekler (git dışında; asıl yedek git geçmişi).
- `docs/` — kod haritası, denge önerisi.
- `pazarlama/` — mağaza/reklam metinleri.
