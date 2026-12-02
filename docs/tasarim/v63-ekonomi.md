# v63 Pati ekonomisi — teşhis, yeni formül, kalibrasyon, dükkan (ONAY B önerisi)

Faz 2b (oyun tasarımcısı + ekonomist), 2026-12-01. `index.html`'e dokunulmadı. Bütün değişiklikler çalışma kopyasında:
`araclar/denge/index-v63-econ.html` (temel `2075286`) ve `araclar/denge/sim.js` (index.html ile birebir geriye uyumlu: v62 sonucu aynen çıkıyor,
`ortalama` koşu 1, 8 tohum: 7,815 dk, Pati 48, pay 46/54/0 — öncekiyle aynı). Commit yok.
Sonuç dosyaları: `araclar/denge/sonuc-v63once_*.json` (önce), `sonuc-v63_*.json` (sonra). İlerleme notu: `docs/tasarim/v63-ilerleme-ekonomi.md`.

## 0. Özet

- **Teşhis:** Bugün Pati'nin %60–75'i yıldızdan geliyor, taban küçük (10/20/40), final koşusu hiç Pati vermiyor. Gerçekçi tipik oyuncu
  (sarı %15–29, mavi %0–16) bugünkü formülle **15 / 35 / 114** Pati alıyor; 3. prestijde birikim 163 = ağacın **%22**'si. Temkinli (0 yıldız) **10 / 20 / 40**.
  Kullanıcının ~50'si bu iki profil arasında (koşu 3: taban 40 + birkaç yıldız).
- **Yeni formül:** taban `PATI=[65,180,300,230]` + katalog bitirme bonusu `CATB` (10 / 25 / 45 / 70) + yıldız (`JPV=[3,6,12,24]`, tavanlı) + başarım `10×(r+1)`.
- **Sonuç (gerçekçi tipik, 8 tohum):** **87 / 225 / 428 / 445** Pati (hedef 85 / 220 / 420 / 400, sapma +2 / +2 / +2 / +11 %).
  0 yıldız + 0 başarım: **75 / 205 / 345 / 300** (A10: koşu 3 ≥ 330 ✓). 2. prestijde Tüccar dalı tam (birikim 312), 3. prestijde birikim 739 → ağacın **%100**'ü.
- **Denge:** UTH/UFD koşu 2–4 yeniden kalibre (yeni ağaç politikası ile): gerçekçi tipik **7,5 / 7,8 / 7,7 / 7,9 dk/coin**; D8 oyuncu payı 58 / 84 / 80 / 69 %.
- **Sapmalar:** (1) yıldız tavanı eklendi (brief'te yok; final koşusunda robotlar + Yıldız Avcısı yıldız Pati'sini ~790'a çıkarıyor),
  (2) otomasyon payı koşu 2–3'te %17 / %20 (hedef ≥ %25), (3) temkinli 2x oyuncu çok yavaşladı, (4) "iyi" sütunu hedefin %14–27 altında (tavan bilinçli).

## 1. Teşhis (bugünkü formül, `index.html`)

### 1.1 Yöntem ve gerekçe
- Playwright ile gerçek oyunda insan benzeri bot yerine **sim profili** seçildi: koşu 3'ü bitirmek gerçek zamanda ~2 saat × tohum; sim oyunun kendi saf kodunu çalıştırıyor.
- Önce gerçek insan oynayışı modellendi (`insan` profili, `realRound`): yükselen bacağı dönüşten 0,3–0,9 sn sonra fark edip alma, kaldıraçlı kâr
  kişisel hedefe (%20–60) gelince ya da dönüşü görünce tepki gecikmesiyle satma, tur başına ≤ 5 işlem, %15 hata.
  **Sonuç: bu "geç alım, erken satış" oyuncusu bile sarı %85–98, mavi %64–87 tutturuyor.**
- Neden: yıldız coin başına koşuda **bir kez** ve oyuncu bir coinde ~25 tur (× 2–5 işlem) kalıyor. Tek işlemde eşiği geçme olasılığı küçük olsa da
  (Ember Lv1 1x: tur başına %5; Lv4 1x: %76) coin üstündeki onlarca denemede neredeyse kesin geçiliyor. Sakin grafikte (yüksek volatilite seviyesi,
  N=8) bacaklar +%45 ortalama; düşük fiyat bölgesinde oran hareketi büyük. **Yıldız oranı beceriden değil, coinde geçirilen tur sayısından geliyor.**
- Kullanıcının ~50'si ancak coinlerde az tur kalmakla açıklanıyor: (a) koşu 3 v62'den (14:56) önce başlamış olabilir; göçte `js/ss=0`, daha önce açılmış
  coinlerde yıldız yalnız geri dönülürse alınır; (b) test kipiyle coinler hızlı geçilmiş olabilir; (c) Bobby enerjisi/kemik sim'de modellenmiyor.
- Bu yüzden **`gercekci` profili** = `ortalama` ile aynı gelir/zaman modeli + `ps=[.012,.015]`: eşiği geçen bir işlemin yıldız sayılma olasılığı
  (oyuncu ve Bobby; robotlar tam). Ölçülen oran: sarı **%23**, mavi **%3–12** (koşu 1–3) → brief bandında (sarı %20–35, mavi %5–15; koşu 1 mavi düşük).
  Aynı mantıkla `giyi` (`iyi` + `ps=[.03,.03]`: sarı %29–40, mavi %8–18) ve `gtemkin` (`temkinli` + 0 yıldız + 0 başarım = "en az").
- Ağaç: "önce" ölçümünde v62 örnek ağacı (REF), "sonra"da yeni politika (§3).

### 1.2 Bugünkü formülle Pati (8 tohum, ortalama)

| Profil | Koşu 1 | Koşu 2 | Koşu 3 | Final | Sarı / mavi oranı | dk/coin |
|---|---|---|---|---|---|---|
| gtemkin (0 yıldız) | 10 | 20 | 40 | 0 | 0 / 0 | 15,4 / 23,3 / 23,2 / bitmiyor |
| **gercekci** | **15** | **35** | **114** | 0 | 15–29 / 0–16 % | 7,4 / 7,6 / 8,5 / 8,2 |
| giyi | 15 | 43 | 139 | 0 | 18–48 / 5–19 % | 3,4 / 3,7 / 4,3 / 4,0 |
| insan (realRound) | 46 | 107 | 344 | — | 85–98 / 64–87 % | 6,4 / 6,7 / 7,2 |
| v62 ortalama (eski sim) | 48 | 106 | 313 | 0 | ~84–100 % | 7,8 / 7,8 / 7,9 / 7,9 |

- Final: oyunda `foodFed` → `endGame`, Pati verilmiyor (sim eski formülde yalnız yıldızı sayıyordu: 112).
- Gerçekçi tipik birikim: P1 15 (%2), P2 49 (%7), **P3 163 (%22)** — hiçbir dal bitmiyor; kullanıcı şikâyetiyle uyumlu.
- Kullanıcı (~50, koşu 3) gtemkin (40) ile gercekci (114) arasında.

## 2. Yeni formül (kopyada uygulandı, saf bölüm)

```
Pati(r) = PATI[r] + CATB(r) + min(YCAP(r), yıldızPati) + gm + başarım × ACHP(r)
PATI   = [65, 180, 300, 230]           // koşu 1..4 taban (garantili); 4. = final, dükkan için
CATB(r) = 10 × (r+1)  +  Σ_{k=1..r} 5 × k   // ilk kez bitirilen katalog 10×no, önceki koşularda bitirilenler 5×no → 10 / 25 / 45 / 70
JPV    = [3, 6, 12, 24]                // sarı yıldız değeri (mavi 2×, boss 2×), bugün [2,4,8,16]
yıldızPati = Σ jpVal + Boss Ödülü (6) + Jackpot Gücü × yıldız sayısı   // Jackpot Gücü = round(1,5 × seviye): 2,3,5,6,8
YCAP(r) = round(0,35 × (PATI[r] + CATB(r)))   // 26 / 72 / 121 / 105  (YENİ, bkz. 6.1)
ACHP(r) = 10 × (r+1)                   // başarım başına 10 / 20 / 30 / 40 (bugün 4 / 8 / 16 / 32)
gm (Gurme Mama) = JPV'ye bağlı, ×1,5 kendiliğinden
```

- En az (0 yıldız, 0 başarım): **75 / 205 / 345 / 300**. En çok (tavan + 3 başarım): 131 / 337 / 556 / 525 (≈ brief "iyi" sütunu 120 / 300 / 560 / 520).
- Taban, gerçekçi tipik ölçümden geri hesaplandı: ölçülen ek (katalog + yıldız + başarım) 21,6 / 44,9 / 127,5 → taban = hedef − ek (+ küçük pay, 3. prestijde %95'i
  güvenceye almak için 220 → 225, 420 → 428). Final: en az 300 koşulundan `230 + 70`.
- Yıldızın tipik oyuncuda tabana oranı: %5 / %10 / %15 (brief: "tabanın ~%15–30'u"; yıldız bağımlılığı artırılmadı).

## 3. Ağaç satın alma politikası (sim, `polTree`)

- Tipik oyuncu her prestijde Pati'nin **hepsini** harcar. Sıra: kökler (`tc1`, `ks1`; `ot1` ilk prestij hediyesi) → Tüccar → Otomasyon → Kasa;
  dal içinde alınabilen en ucuz seviye. Tecrübe REF ile aynı varsayım (koşu başı 2).
- Kalibrasyonda koşu r başı birikim `POLBANK = 0, 85, 305, 725` (hedef tablo); doğrulamada gerçekleşen 0 / 87 / 312 / 739 (fark ≤ %2).
- Ortam: `AGAC=ref|pol`, `POLBANK`, `POLORD` (dal sırası). index.html (patiOf yok) → REF, eski sonuçlar aynen.

| Prestij | Birikim (tipik) | Ağaç (730) | Düğüm (36) | Biten dal |
|---|---|---|---|---|
| 1 | 87 + ot1 hediye | %12 | 12 | — (Tüccar 78/208) |
| 2 | 312 | %43 | 22 | **Tüccar tam** (0 yıldızlı oyuncu da: 280) |
| 3 | 739 | **%100** | 36 | üçü tam (0 yıldız: 625 → %85; iyi: 766 → %100 + 37 artan) |

## 4. Kalibrasyon (UTH/UFD, koşu 2–4)

Komut (paralel, her koşu ayrı süreç): `KTIP=gercekci node araclar/denge/sim.js araclar/denge/index-v63-econ.html 5 --kalibre <1|2|3> 9 8`.
Koşu 1 değişmedi (ağaç yok). Yeni ağaç daha güçlü olduğu için koşu 2–3 eşikleri ~2× arttı.

```
UTH[1] v62 [0,746,1280,1710,1600,329,1160,2520,3110,4230,300,…]
       v63 [0,1690,3620,3280,3240,522,2710,5490,6680,8380,300,300,300,300,300,300,300,300,300,300]
UTH[2] v62 [0,2270,4020,3860,4270,372,1910,3320,3640,6040,657,2860,8390,8930,10800,300,…]
       v63 [0,4990,11500,10500,9540,991,4820,9210,9680,11200,1540,7470,17900,19200,22300,300,300,300,300,300]
UTH[3] v62 [0,7700,13800,15100,15700,1160,7040,13700,17000,16400,1540,7510,15900,16600,19900,2420,10700,23400,29800,31700]
       v63 [0,8410,18600,16500,16200,1390,7820,14300,16300,20700,1500,8260,21000,18700,24100,2350,10900,27400,30400,33900]
UFD    v62 [129,276,803,2410]  →  v63 [129,449,1480,2710]
```

## 5. Doğrulama (kopya, 8 tohum) — önce / sonra

| Profil | Ölçüt | Koşu 1 | Koşu 2 | Koşu 3 | Koşu 4 (final) |
|---|---|---|---|---|---|
| **gercekci** | dk/coin önce → sonra | 7,4 → **7,5** | 7,6 → **7,8** | 8,5 → **7,7** | 8,2 → **7,9** |
| | ikram adımı (dk) | 8,6 | 6,9 | 9,1 | 8,2 |
| | gelir payı oyuncu/Bobby/robot | 58/42/0 | 84/14/3 | 80/8/12 | 69/9/21 |
| | sarı / mavi oranı | 23/3 % | 23/9 % | 23/12 % | 80/78 % (robot) |
| | Pati önce → sonra | 15 → **87** | 35 → **225** | 114 → **428** | 0 → **445** |
| | birikim / ağaç | 87 / %12 | 312 / %43 | 739 / %100 | (dükkan) |
| giyi | dk/coin | 3,4 | 3,8 | 3,9 | 3,9 |
| | Pati önce → sonra | 15 → 87 | 43 → 232 | 139 → 447 | 0 → 445 |
| gtemkin (0 yıldız) | dk/coin önce → sonra | 15,4 → 13,2 | 23,3 → **28,4** | 23,2 → **41,3 (8 saatte bitmiyor)** | — |
| | Pati önce → sonra | 10 → 75 | 20 → 205 | 40 → 345 | 0 → 300 |
| ortalama (v62 yıldız modeli, %80+) | dk/coin | 7,5 | 8,1 | 8,0 | 8,0 |
| | Pati | 115 | 277 | 496 | 445 |
| iyi (v62 yıldız modeli) | dk/coin | 3,3 | 3,7 | 3,8 | 3,9 |
| | Pati | 110 | 277 | 496 | 445 |

Kabul ölçütleri:

| Ölçüt | Hedef | Sonuç | |
|---|---|---|---|
| A9 tipik Pati | 85 / 220 / 420 / 400 ±%15 | 87 / 225 / 428 / 445 | ✓ |
| A10 0 yıldız koşu 3 | ≥ 330 | 345 (`pzCalc(2)` tarayıcıda da 345) | ✓ |
| Koşu ortalaması | 7,5–8,5 dk/coin | 7,5 / 7,8 / 7,7 / 7,9 | ✓ |
| İkram adımı | 7–9 dk | 8,6 / 6,9 / 9,1 / 8,2 | ~ (iki koşu ±0,1) |
| D8 oyuncu payı | ≥ %30 | 58 / 84 / 80 / 69 | ✓ |
| Bobby + robot | %25–60 | 42 / **17 / 20** / 31 | ✗ koşu 2–3 (6.2) |
| İyi oyuncu | ≥ 3,5 dk/coin | 3,4 / 3,8 / 3,9 / 3,9 (iyi: 3,3) | ~ koşu 1 (v62'den beri aynı, kabul edilmiş sapma) |
| 2. prestijde tam dal | en az bir | Tüccar (tipik 312, 0 yıldız 280) | ✓ |
| 3. prestijde ağaç | tipik ≥ %95, iyi %100 | %100 / %100 | ✓ |

## 6. Sapmalar ve açık konular

1. **Yıldız tavanı `YCAP` (yeni, brief'te yok).** Tavansız final koşusunda Yıldız Avcısı ile robotlar 20 coinin 16'sında sarı + mavi topluyor;
   yıldız Pati'si (Jackpot Gücü 8/yıldız dahil) ~**790**, final Pati'si ~**900** (hedef 400; dükkan 659). JPV[3]'ü düşürmek yetmiyor (Kat.1–3 yıldızları
   tek başına ~440). Tavan = garantili kısmın %35'i: tipik oyuncuyu koşu 1–3'te hiç etkilemiyor (yıldız Pati'si 4 / 20 / 53 < 26 / 72 / 121),
   yalnız yıldız avcısını ve finali sınırlıyor. Bedel: finalde Jackpot Gücü / Boss Ödülü / Yıldız Avcısı Pati'ye ek katmıyor (v62'de final zaten 0 Pati veriyordu).
   Koşu Özeti'nde "Yıldızlar +N (en çok M)" olarak gösterilmeli. Alternatif (önerilmez): tavan yok, `PATI[3]=0`, dükkan ~1000.
2. **Otomasyon payı koşu 2–3'te %17 / %20** (hedef ≥ %25; v62 REF ağacıyla %25 / %24). Neden: brief'in politikası (Tüccar önce) ve 2. prestijde
   Tüccar'ın tamamı oyuncunun kârını katlıyor. Deneme: `POLORD=1,0,2` (Otomasyon önce) payı %38 / %35'e çıkarıyor ama aynı eşiklerle koşu 2,4× yavaşlıyor
   (18,8 / 14,7 dk/coin) → dallar dengesiz: Tüccar Otomasyon'dan çok güçlü. Düzeltme ayrı bir denge değişikliği (oturum başına bir) — sonraki tur önerisi.
3. **Temkinli 2x oyuncu** (`gtemkin`, kaldıraç ≤ 2x): koşu 2 23 → 28 dk/coin, koşu 3 23 → 41 dk/coin. Eşikler kaldıraç ağırlıklı Tüccar ağacıyla
   hızlanan tipik oyuncuya göre ~2× arttı; temkinli oyuncu Pati'yi alıyor (280 → Tüccar tam) ama kaldıraç düğümlerinden yararlanamıyor.
   Kabul ölçütlerinde yok; Yöneticinin bilmesi gerekir. Öneri (sonraki tur): Tüccar'da kaldıraçsız güç (`tc2` Kendi Emeğin) payını artırmak.
4. **"İyi" sütunu** (120 / 300 / 560 / 520): giyi 87 / 232 / 447 / 445 (−27 / −23 / −20 / −14 %). Bilinçli: Pati artık tabandan; iyi oyuncu ödülünü
   zamandan alıyor (koşuyu 2× hızlı bitirir → saatte 2× Pati) ve 3. prestijde ağacın %100'ü + 37 artan. Yıldızı %80 tutturan oyuncu tavana yaklaşır (496).
5. **Final Pati'si için oyun değişikliği gerekir** (saf bölüm dışında): bugün `foodFed` koşu 4'te doğrudan `endGame`; `pzCalc(3)` hesaplanıp `S.pati`/`S.patiT`'ye
   eklenmeli, final ekranından Prestij Merkezi/Pati Dükkanı açılabilmeli.
6. Sim'de modellenmeyenler: Bobby enerjisi/kemik, Gurme Mama (gm), tc9/tc10/tc12 (yalnız kullanım kolaylığı). `ps` bir varsayımdır; tipik oyuncunun
   gerçek yıldız oranı ölçülmedi (Playwright ile 2 saatlik gerçek oyun yapılmadı). Formül yıldız oranına duyarsız: 0 yıldız 345, %80 yıldız 496 (koşu 3).

## 7. Dükkan fiyatları (4.7.5) — kopyada uygulandı

| Kategori | Ürünler (sırayla) | Önce (v62) | Sonra (v63) | Toplam önce → sonra |
|---|---|---|---|---|
| Dükkanı açma `SHOPP` | — | 6 | **15** | 6 → 15 |
| Kedi kıyafeti | Kırmızı Fular, Mavi Papyon, Yün Bere, Yuvarlak Gözlük, Kaptan Şapkası, Kraliyet Tacı | 3, 6, 9, 12, 18, 27 | 5, 8, 12, 18, 26, 38 | 75 → 107 |
| Bobby kıyafeti | Yeşil Fular, Güneş Gözlüğü, Parti Şapkası, Kovboy Şapkası, Altın Madalya, Süper Pelerin | 3, 6, 9, 12, 18, 24 | 5, 8, 11, 16, 24, 34 | 72 → 98 |
| Forma (yeni, iki hayvana) | Siyah-Beyaz, Sarı-Lacivert, Bordo-Mavi, Kırmızı-Beyaz Çubuklu | — | 30, 34, 38, 42 | — → 144 |
| Mama kabı | Gece Mavisi, Nane, Mercan, Mermer, Altın Kap | 3, 5, 7, 12, 21 | 4, 7, 10, 16, 28 | 48 → 65 |
| Sticker (eski 8) | Pati, Kalp, Yıldız, Roket, Ay, Kedi, Yeşil Mum, Elmas | 3, 4, 5, 6, 7, 9, 10, 15 | 2, 3, 4, 5, 6, 7, 8, 10 | 59 → 45 |
| Rozet sticker (yeni 4) | aynı 4 renk çifti, yarım daire | — | 12, 13, 14, 15 | — → 54 |
| Oda rengi | Bordo Akşam, Orman, Kömür, Okyanus, Gün Batımı | 6, 7, 9, 10, 15 | 8, 10, 12, 15, 22 | 47 → 67 |
| Tema rengi | Nane, Mercan, Lavanta, Buz Mavisi, Gül Kurusu | 6, 8, 9, 10, 12 | 8, 10, 12, 15, 19 | 45 → 64 |
| **Toplam** | 43 ürün + açma | **352** | **659** | |

- Hedef 600–700 ✓ (brief önerisi 796 idi; ×~0,82 ölçeklendi). Her kategoride fiyatlar farklı ve artan (sticker sırası: eski 8, sonra 4 rozet).
- Bütçe: tipik oyuncu final 445 + 3. prestijde artan ~9 ≈ **454 → dükkanın %69'u**; iyi 445 + 37 ≈ %73; 0 yıldız 300 → %46.
- Eski stickerlar ucuzladı (59 → 45): eski sahiplikler korunur, geri ödeme yok (brief kuralı).
- Kopyada forma/rozet kimlikleri öneri: `fsiyahbeyaz, fsarilacivert, fbordomavi, fkirmizibeyaz`, `zsiyahbeyaz, zsarilacivert, zbordomavi, zkirmizibeyaz`.

## 8. Kayıt göçü v51 → v52: Pati telafisi (5.3)

- Kural: `S.runs` içindeki her **farklı** tamamlanmış prestij `r` (0..2) için bir kez
  `Δ(r) = (PATI_yeni[r] − PATI_eski[r]) + CATB(r)` → **r0: 65, r1: 185, r2: 305** (birikimli 65 / 250 / 555).
- `PATI_eski = [10, 20, 40]`. Yıldız (JPV ×1,5) ve başarım (a1) farkı verilmez: `S.runs[].stars` yalnız sayı tutuyor, hangi coin olduğu yok; başarım saklanmıyor.
- Oyunu bitirmiş kayıt (`S.over`, final eskiden 0 Pati): **+ PATI[3] + CATB(3) = +300** (dükkan için; öneri, Yönetici onayına).
- `S.pati += N`, `S.patiT += N`, `S.pmig52 = 1`; bant: "Pati ödülleri artırıldı: +N Pati" / "Pati rewards increased: +N Pati".
- Örnek: kullanıcı 3. prestijde (r0–r2 bitti) **+555** → bugünkü ~50 + 555 ≈ 600+ → ağacın ~%83'ü hemen alınabilir.
- Açık prestij ekranındaki `S.pz` zaten `S.runs`'ta (prestigeFeed push eder); ayrıca sayılmaz.

## 9. Uygulama için değişiklik listesi (diff'e hazır)

Saf bölüm (`index.html`, kopyada uygulanmış hâli `araclar/denge/index-v63-econ.html`):

```
- const STK={player:1,bobby:.5,robot:.4},RVMAX=3,PRG=.15,PATI=[10,20,40];
+ const STK={player:1,bobby:.5,robot:.4},RVMAX=3,PRG=.15,PATI=[65,180,300,230];
- const JPT=…,JPV=[2,4,8,16];
+ const JPT=…,JPV=[3,6,12,24];
+ (jpVal satırından sonra)
+ const CATB=r=>{let s=0;for(let k=1;k<=r+1;k++)s+=(k===r+1?10:5)*k;return s},ACHP=r=>10*(r+1),YCAPK=.35,YCAP=r=>Math.round(YCAPK*(PATI[Math.min(3,r)]+CATB(r)));
+ const patiOf=(r,o)=>{const base=PATI[Math.min(3,r)],cb=CATB(r),a1=ACHP(r),yr=(o.pj|0)+(o.jpp|0)*(o.n|0),ycap=YCAP(r),ys=Math.min(ycap,yr);return {base,cb,a1,yr,ycap,ys,tot:base+cb+ys+(o.gm|0)+(o.ach|0)*a1}};
  econ():  jpp:lv('ks3')  →  jpp:Math.round(1.5*lv('ks3'))     bb:lv('ks10')?4:0  →  bb:lv('ks10')?6:0
  TREE ks10 metni: "+4 Pati" → "+6 Pati" (TR ve EN)
  UTH[1], UTH[2], UTH[3], UFD → §4'teki v63 satırları
```

Saf bölüm dışı (kopyada yalnız ilk üçü yapıldı):
- `pzCalc`: `base=PATI[Math.min(3,r)]`, `cb=CATB(r)`, `a1=ACHP(r)`, `tot=patiOf(r,{pj:pj+ps,n:nj+ns,jpp:E.jpp|0,gm,ach:ach.length}).tot`; dönüşe `cb` (ve gösterim için `ys`, `ycap`).
- `effTxt`: ks3 `'+'+Math.round(1.5*l)+' Pati / yıldız'`, ks10 `'+6 Pati / boss yıldızı'`.
- `SHOPP=15`; dükkan fiyat tablosu (§7).
- Final: koşu 4 ikramında `pzCalc(3)` → Pati eklenir, final sonrası Prestij Merkezi/dükkan erişilebilir (6.5).
- Koşu Özeti: "Taban", "Katalog bonusu" (yeni satır), "Yıldızlar +N (en çok M)", "Başarımlar"; 0 satırlar gizli (E2).
- İkram önizlemesi (4.7.6): "Bu ikramla yaklaşık +N Pati" = `patiOf(S.pr,{}).tot` (+? yıldız).
- Testler: `runPrestigeTests` JPV satırı (`'3,6,12,24'`, `jpVal(1,0)===3`…), `SHOPP===15`, smoke 7 (`pzCalc` 0 yıldız koşu 3 = 345 ≥ 330).
- v52 göçü (§8).

## 10. Dosyalar ve komutlar

- Kopya: `araclar/denge/index-v63-econ.html` (tarayıcıda hatasız açılıyor; `patiOf` en az 75/205/345/300, `pzCalc(2)`=345, `SHOPP`=15).
- Sim: `araclar/denge/sim.js` — yeni: `realRound`, profiller `gercekci/gtemkin/giyi/insan`, `ps`, `polTree`, `treeFor`, Pati dökümü ve yıldız oranı raporu.
- Önce: `node araclar/denge/sim.js index.html 8 v63once_gercekci 0,1,2,3 gercekci` (giyi, gtemkin, insan benzer).
- Sonra: `node araclar/denge/sim.js araclar/denge/index-v63-econ.html 8 v63_gercekci 0,1,2,3 gercekci` (+ `v63_giyi`, `v63_ortiyi … ortalama,iyi`, `v63_gtemkin`).
