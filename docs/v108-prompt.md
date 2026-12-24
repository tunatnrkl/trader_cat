# v108 şartnamesi — genel düzeltme + Otomasyon Merkezi

Kaynak: kullanıcı mesajı 12-24, g1 `docs/g1/2026-12-24.md`. Sıra: g1 → a1 → a2 → a3 → uygulama.

# a1 — en sade hâli

## A. Genel düzeltme (kullanıcı emri; sayılar aynen)

**A1 Hava sesi.** Sürekli uğultu kalkar. Ortalama 2 dakikada bir, kısa ve kısık tek ses. Müziğe dokunmaz.

**A2 Masaüstü tanıtımı.** 15 saniyelik **ikinci tur bitince** masaüstü açılır, kedi o zaman konuşur.

**A3 Düşen kâğıt yok.** Katalog ya da mağaza açılınca kâğıt düşmez, tıklanacak bir şey olmaz. Panel doğrudan, üzerinden ışık geçerek açılır; kedi odaklayıp anlatır.

**A4 Başlama parası.** Nakit coinin fiyatından azsa tur başlamaz. Pebble'daki istisna (kurtarma turu) da kalkar.

**A5 Ping.** Simge Başla / Yeni tur düğmesinin solunda durur. Ping **coin başınadır**: Wi-Fi'si hiç olmayan coin 200 ms, kataloğun ilk coini 100 ms; 8 seviyede 4 ms'ye iner.

**A6 Wi-Fi seviyesi.** Sayı coinler arasında sürer: 1. coin 1–8, 2. coin 9–16. "3/8" gibi yazı hiçbir yerde yok.

**A7 Sıra.** İlk açılan yükseltme Wi-Fi'dir. Volatilite kilidi, o coinin Wi-Fi seviyesine bakar:

| Coin | V1 | V2 | V3 | V4 |
|---|---|---|---|---|
| Kataloğun 1. coini | 2 | 4 | 8 | yok |
| 2., 3., 4. coin | 2 | 4 | 6 | 8 |

**A8 Fiyatlar** (x = coinin fiyatı; her katalogda, her koşuda aynı):

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Wi-Fi | 0,2 | 0,3 | 0,5 | 0,7 | 1,1 | 1,6 | 2,4 | 4 |
| Volatilite | 0,5 | 1,2 | 2,7 | 3,5 (2.–4. coin) | | | | |
| Kaldıraç | 5 | 10 | 20 | | | | | |

**A9 Çubuk.** Sıradaki coin, **fiyatının 1,5 katı** kâr edilince açılır ($1.200 → $1.800). Su, süt ve ton balığı da öyle.

## B. Otomasyon Merkezi (k1 paketi)

Tek uygulama, tek çizilmiş oda. Uygulamalar'dan indirilir. Sekme, sağ paneldeki robot bölümü ve ayrı kasa uygulaması kalkar.

1. **Atölye:** dört masa, dört ekran, canlı grafik. 2. **Ad ve huy:** Vida, Somun, Çark, Pil; isimlik değişir. 3. **Vardiya defteri.** 4. **Her robota kendi coini.** 5. **Kasa kavanozu**, "36 tur yeter". 6. **Maaş günü** notu. 7. **Sandıktan çıkan robot.** 8. **Şalter.** 9. **Ayın elemanı.** 10. **Atölye sesi.** 11. **Masaüstünden haber.** 12. **Bobby ziyareti.**

## Değişmez
Kayıt anahtarı ve sürümü, BigInt para, tek işlem formülü, gümüş düzen, monitör ve masa ölçüsü, robot/Bobby/ikram fiyatları, Pati, final.

## Doğrulama
Smoke tam geçer. Sim: 12 tohum, iki oyuncu tipi, dört koşu da biter. TR/EN, masaüstü ve telefon ekranı. Yasak listesi yeni uygulamada da denetlenir.

## a1 değerlendirmesi
| Eksik / çelişki | Karar |
|---|---|
| "Wi-Fi 8 olmadan 3. seviye yok" cümlesi ile 2.–4. coin tablosu (V3 → 6) çelişiyor | Tablo daha ayrıntılı ve sonra yazılmış; tablo geçerli |
| Boss'un tablosu yok | Volatilite ve kaldıraç boss'ta zaten yok; Wi-Fi aynı tablo, ping 200'den |
| Altın Mama sayılmamış | Çubuk konmaz, bugünkü gibi; raporda söylenir |
| Hatıra kataloglarında yükseltme bugün %70 ucuz | Tablo "herhangi bir katalog" diyor; indirim kalkar, "yarı fiyat" yazısı da |
| 15 dk sonra eşiklerin kendiliğinden düşmesi | 1,5 katla çelişir; coinlerde kalkar. İkramda hem fiyat hem çubuk birlikte düştüğü için oran bozulmaz, kalır |
| Pati Ağacı 4. kaldıraç seviyesi açıyor | Aynı oranla sürer: 40x |
| Nakit $10'un altındaysa ne yapılacak? | Kedi besleme her zaman +$1 net verir ve $0'da bedava; yazı bunu söyler |
| İlk Wi-Fi öncesi ping görünmüyor | Mağaza açılınca önce Wi-Fi anlatılır; Volatilite eğitimi Wi-Fi 2 olunca |

---

# a2 — koda bağlı hâli

## Ölçüm: tablo süreyi nasıl değiştiriyor? (deneme kopyası, `index.html`'e dokunulmadan)
Toplam süre, dk. İkisi de 12 tohum, uygulanmış oyunla; dört koşunun hepsi 12/12 bitiyor.

| | koşu 1 | koşu 2 | koşu 3 | koşu 4 | toplam |
|---|---|---|---|---|---|
| Ortalama, v107 | 122 | 157 | 201 | 199 | 679 |
| Ortalama, v108 | 173 | 208 | 219 | 159 | 760 |
| İyi, v107 | 70 | 109 | 137 | 143 | 459 |
| İyi, v108 | 81 | 90 | 97 | 76 | 343 |

- Coin eşikleri çok düşüyor (v107'de koşu 4'ün son coinlerinde fiyatın yüzlerce katıydı). Yükseltmeler pahalanıyor (Ember: x'in 36 katından 54 katına). İkisi birbirini dengeliyor.
- Uzayan yer: 64 dönümlü ilk grafikte 200 ms ping oynatmıyor; oyuncu yeni coinde önce ~8x tutarında Wi-Fi + Volatilite alıyor. Emir kullanıcının; değiştirilmez.
- İkram çubuğu bekleyişi uzatıyor: Taze Su iyi oyuncuda 17 → 23 dk; Süt iyi 33, ortalama 64 dk; Ton Balığı iyi 42, ortalama 65 dk. İkram fiyatı emirde yok, dokunulmaz; raporda söylenir.
- Sim oyuncusunun alım kuralı değişir: v107 modeli "kazancı hemen artırmayan" yükseltmeyi almıyordu ve 390 dk'lık sahte süre veriyordu. Yeni kural: sıradaki yükseltme parası yetince alınır (`SIRA108`).

## A. Kod yerleri

| İş | Yer | Bugün → yeni |
|---|---|---|
| A8 fiyat | `WFM79, VLM, LVK73, KM74, LVK90, WFK89, ladd68, levC, applyCost` | katalog/coin/koşu çarpanlı, 2 basamağa yuvarlı → `x·oran/1000`, tam; kaldıraç `x·5·2^(sv−1)` |
| A8 Hatıra | `HATC` | 0,3 → 1; "yarı fiyat" yazıları silinir; Eski Defter (`ks11`) indirimi sürer |
| A7 kilit | `vOK79, wOK79`, 5394–5416, 8673 | Wi-Fi/Volatilite dönüşümlü → `VOW108=[[2,4,8],[2,4,6,8]]`; Wi-Fi'nin şartı yok |
| 4. Volatilite | `VSEQ`, `genK`, `COINS.costs` | [64,32,16,8] → 2.–4. coin [64,32,16,11,8]; en sakin grafik aynı kalır |
| A5 ping | `PING79, PDL79, wTier79, tier79, ping79, dly79` | toplam Wi-Fi'ye göre 8 kademe → coin başına `PNG108`; gecikme = ping / 500 sn |
| A5 yer | `png79` | ekranın sağ üstü → `.bstrip` içinde `#main`'in soluna |
| A6 yazı | 5395, 8670, `pips104`, `maxed78` | "Sv 5, 5/8" → "Sv 5"; "Wi-Fi 6/8 gerekli" → "Wi-Fi Sv 14 gerekli" |
| A9 eşik | `UTH, UTHK79, needU, UFD, needF, SOFT` | tablo × 3,3 × yumuşama → `x·1,5`; ikram `UFD=[150,150,150,0]` |
| A4 | `rescueOk`, `start`, 6318, `rd99` | Pebble'da $1 ile başlanıyor → coin fiyatı şart |
| A3 | `drop68`, `dropNext69`, `paper69`, 9616, 10613, 13605 | kâğıt kuyruğu → `open108`: sırası gelince doğrudan aç, ışık geçir, kedi anlat |
| A2 | `dt80Start`, 11495, 11538, `dtDue83` | 2. işlem → biten 2. tur (`S.fr108`); masaüstü kendiliğinden açılır |
| A1 | `amb98, crick98` | sürekli döngü → `amb108`: 90–150 sn'de bir tek ses |

## B. Kod yerleri
`AP79/APL79/APX79.oto` (uygulama), `apps81/stL103/stB103` (Uygulamalar satırı), `robStart/rOpen/robEnd/robAct` (motor aynı kalır; yalnız `S.rci` ortak coin kuralı kalkar), `setView('auto')` → uygulamayı açar, `#robsec/#auto/#stabs` kalkar, `.wl79` satırı uygulamayı açar.

## Kabul ölçütleri
1. Her katalogdaki her coinde `COINS[i].ac`, `costs`, `levC` tablonun tam katıdır; düğmede yazan para = ödenen para.
2. Hiç Wi-Fi yokken ping 200±%8 (ilk coin 100±%8), 8. seviyede 4; simge `#main`'in solunda, düğmeyle 8–24 birim aralık.
3. Volatilite yalnız 2/4/8 ya da 2/4/6/8'de açılır; Wi-Fi hep alınabilir.
4. Pebble'da $9,99 ile tur başlamaz; $10 ile başlar.
5. `$1.200`'lük Nova çubuğu `$1.800` ister; Taze Su çubuğu fiyatının 1,5 katı.
6. DOM'da hiçbir an `#dw68` oluşmaz; mağaza ve 4 katalog tıklamasız açılır.
7. 2. tur biter bitmez masaüstü açılır, kedi konuşur; 1. turda açılmaz.
8. Hava sesi 10 dakikada 4–6 kez, her biri ≤ 4 sn.
9. Otomasyon Merkezi Uygulamalar'dan indirilir; eski kayıtta (`S.spc=1`) yüklü gelir; robotlar, seviyeler, kasa aynen durur.
10. Atölye 24 kare/sn üstünde çizilmez, uygulama kapalıyken hiç çizilmez.
11. Yasak listesi yeni uygulamada temiz; TR/EN; telefonda düğmeler ≥ 44 px.

## Tuzaklar
Kayıt: `S.cl` 5 olabilir (2.–4. coin); eski kayıtta 4 geçerli kalır. `S.rci` eski kayıtta var; okunmaz. `S.view==='auto'` olan kayıt `main` açılır. `#stage button` yazı tipi `!important`: el yazısı için iç `<b>`. `.pri70` kullanma. BigInt payda: `x*1100n/1000n` hepsinde tam bölünür (birim 1/10000 $). `SOFT` ikramda çubuk dolunca sıfırlanmamalı (`S.stK` anahtarında `S.fu` var).

## Sıra
saf bölüm → sim → A5–A7 arayüz → A3/A2/A4 akış → A1 ses → B uygulama → smoke → ekranlar → belgeler.

---

# a3 — tam şartname

## 0. Kapsam
Kapsam: a1'deki A1–A9 ve B1–B12. Kapsam dışı: robot, Bobby, ikram ve ağaç fiyatları; Pati; final; monitör ölçüsü; müzik. Yeni blok: "v108 BAŞLA … v108 SON" JS + `<style id="v108">`. `BUILD` öneki v108.

## 1. Ekonomi
- `WFM79=[200,300,500,700,1100,1600,2400,4000]`, `VLM=[500,1200,2700,3500]` (binde). Kaldıraç `x·5·2^(sv−1)`; ağaç 4. seviyeyi açınca 40x.
- Yuvarlama yok. Düğmede en çok 2 ondalık (`cpx`): $1.25M, $3.24B, $40,500. $1.000 altı en çok 1 ondalık.
- Koşu çarpanı (`CFK`) coin yükseltmelerine uygulanmaz; Bobby, Oto-Tur ve robotta aynen sürer.
- Hatıra: damga kalır, fiyat aynı. Yazı: "Bu kataloğu daha önce bitirdin." / "You finished this catalog before."
- `needU = x·1,5` (Piyasa Hafızası `ks7` indirimi sürer). `needF = ikram fiyatı·1,5` (koşu 1–3). İkramda 15 dakikadan sonra fiyat ve çubuk birlikte düşer; çubuk dolunca düşüş sıfırlanmaz.
- Sonraki coin yalnız çubukla açılır; bugün de böyle, değişmez.

## 2. Ping ve Wi-Fi
- `PNG108`: ilk coin 100, 82, 66, 51, 38, 26, 16, 9, 4 · diğerleri ve boss 200, 165, 132, 102, 76, 52, 32, 16, 4.
- Emir gecikmesi `ping/500` sn (200 → 0,40; 100 → 0,20; 4 → 0). Donma ve "Bağlantı hatası" kalkar: Wi-Fi'siz coin yavaştır ama oynanır.
- Renk: ≤ 40 yeşil, ≤ 110 sarı, üstü kırmızı. Çubuk sayısı 4/3/2/1.
- Simge `.bstrip` içinde, `#main`'in solunda, düğmenin dikey ortasında; not yazısı ona yer bırakır. Uygulama ya da masaüstü açıkken görünmez.
- Seviye yazısı her yerde `8·i + a`. Kart: "Sv 9". Hiç alınmamış ilk coin: "Satın al". Kilit: "Wi-Fi Sv 10 gerekli" / "Needs Wi-Fi Lv 10".
- "Kesintisiz" başarımı: "Bir koşuyu, ping 150'nin üstündeyken hiç işlem yapmadan bitir".
- Tanıtım sırası (mağaza açılınca): ping → Wi-Fi kartı. Wi-Fi 2 olup Volatilite'ye para yetince Volatilite eğitimi.
  - "Bu ping: emrinin yola çıkıp varma süresi. Yüksekse alışın ve satışın geç olur." / "This is ping: how long your order takes to arrive. High ping makes your buys and sells late."
  - "İlk iş Wi-Fi. Her seviye pingi düşürür, 2. seviyede Volatilite açılır." / "Wi-Fi comes first. Every level lowers the ping, and level 2 unlocks Volatility."

## 3. Akış
- **Başlama:** `S.cash < c.p` ise tur başlamaz, düğme sönük. Pebble'da not: "En az $10 gerek. Mama paketini kediye dök: $1 öde, $2 kazan."
- **Açılış ışığı:** panel ya da tepsi açılırken üstünden bir kez eğik ışık bandı geçer (0,9 sn, beyaz, %55), ardından 0,6 sn'de parlaklık 1,18 → 1. Glow yok. RM: yalnız parlaklık.
- **Kedi:** her açılışta odak. Katalog 1: bugünkü konuşma. Mağaza: §2. Katalog 2–4: "{a}. Katalog açıldı! İlk coin {b}, ${c}." Oto-Tur bölümü: "Mağazaya Oto-Tur geldi. Turları senin yerine başlatır."
- **Masaüstü:** `S.fr108` biten tur sayacı. 2 olunca (fiş ekrandayken 1,2 sn sonra) masaüstü açılır. İlk söz: "Burası bilgisayarın masaüstü. Sol üstteki okla her zaman buraya dönersin." Devamı bugünkü tanıtım; son adım Trading'e dokunmak.
- **Hava:** `amb108`: ilk ses 40–80 sn, sonra 90–150 sn arayla. Yağmur 3,5 sn pıtırtı; fırtına uzak gök gürültüsü; kar rüzgâr; açık gece cırcır; açık gündüz kuş; bulutlu esinti. En yüksek kazanç 0,05 × efekt sesi. "Hava sesi" ayarı aynı.

## 4. Otomasyon Merkezi
### 4.1 Yer ve indirme
Uygulamalar listesinde her zaman görünür. Koşullar: Katalog 2 açık değilse satır sönük, yazı "2. Katalog açılınca". Açıksa düğme "$640M ile indir". Basınca `SPCP` ödenir, `S.spc=1`, indirme çubuğu dolar, simge masaüstüne gelir. Robot Atölyesi (`ot6`) olanlarda ve eski kayıtta yüklü gelir. Merkez hiç yokken mağaza satırı "Otomasyon Merkezi, Uygulamalar'da" diye oraya götürür.

### 4.2 Ekran
Üst: tek çizilmiş oda, tam genişlik. Alt: gümüş levha; solda seçili robot, sağda kasa. Kart ızgarası yok.

```
┌ duvar ─ pencere ─────── [ayın elemanı] ───────────── şalter ┐
│   Vida          Somun          Çark          (örtülü masa)  │
│  🤖[ekran]     🤖[ekran]     🤖[ekran]                      │
└─────────────────────────────────────────────────────────────┘
  Vida ✎   "Önce iki kez bakarım."      │  Kasa  $184.86M
  Coin        ‹  Omega  ›               │  Her robot için 36 işlemlik para var.
  Doğruluk 4, hata payı %18   [$ …]     │  [10 işlemlik koy] [Geri al]
  Kaldıraç 2x                 [$ …]     │  ☑ 20 işlemlik kalsın, fazlası bana gelsin
                                        │  Vardiya defteri
```

- Çözünürlük: 1 mantıksal piksel = 2 sahne birimi. Oda yüksekliği masaüstü 180, telefon 148 mantıksal piksel.
- Robot sprite'ı mevcut `robotGrid` 32×32. Durumlar: çalışıyor (2 kare, kollar), açık işlem (ekran parlak), kâr (0,8 sn zıplar), zarar (duman), kasa boş ya da şalter kapalı (gözler kapalı, "z").
- Masa ekranı 58×38: canlı grafik çizgisi, alış ve satış noktası, kalan süre çubuğu yok. Altında o turun kârı.
- İsimlik, masanın önünde kâğıt etiket, el yazısı.

### 4.3 Robotlar
Adlar: Vida, Somun, Çark, Pil (EN Bolt, Nut, Cog, Cell). Kaleme dokun → yazı kutusu, en çok 10 harf, Enter kaydeder, boş bırakılırsa ilk ada döner (`S.rb[i].n`). Dokununca zıplar ve sırayla konuşur (robot başına 3 söz + durum sözü).

| Robot | Sözler |
|---|---|
| Vida, dikkatli | "Önce iki kez bakarım, sonra alırım." · "Virgülden sonrası da paradır." · "Acele eden robot yağ döker." |
| Somun, konuşkan | "Dün rüyamda {coin} gördüm, yükseliyordu." · "Kediye selam söyle." · "Bir şey sorma, sayıyorum. Dört yüz iki." |
| Çark, telaşlı | "Aldım! Sattım! Ne aldım?" · "Dipte miyiz? Dipteyiz! Değilmişiz." · "Kahve içmem, yine de titriyorum." |
| Pil, uykucu | "Beş dakika daha… Tamam, kalktım." · "Grafik düz olunca uykum geliyor." · "Gece vardiyası benden." |

- **Coin:** `‹ ›` ile açık, boss olmayan coinler arasında. Yeni robot en pahalı açık coinle başlar.
- **Sandık:** alım anında 1,8 sn: sandık düşer, kapak kalkar, robot çıkar, el sallar. RM: doğrudan oturur.

### 4.4 Kasa
Para `S.rw`. "Her robot için N işlemlik para var": N = kasa / (robotların işlem paylarının toplamı). "10 işlemlik koy" (`10·toplam`), "Geri al" (hepsi). Ana kasada yetmiyorsa düğme sönük. **Maaş günü** (`S.v108.pay`): kasa 30 işlemliği aşınca 20 işlemliğe iner, fark ana kasaya geçer; zıplayan küçük yazı "+$X bana geldi".

### 4.5 Vardiya defteri
Kâğıt sayfa, el yazısı. Üstte "Son baktığından beri": robot başına satır "Vida, 34 işlem, +$8M"; en iyi ve en kötü tur. Altta son 12 tur. Kapatınca sayaç sıfırlanır. `S.v108.log` en çok 24 kayıt.

### 4.6 Küçük anlar
- **Ayın elemanı:** son 24 kayıtta en çok kazandıran robotun yüzü duvardaki çerçevede; altında el yazısı adı.
- **Şalter:** iner, ışık söner, robotlar uyur (`S.rbOn=0`; açık turlar biter).
- **Ses:** uygulama açıkken 1,4–3,2 sn'de bir çok kısık tuş sesi; kârlı turda küçük zil. Efekt sesine bağlı.
- **Haber:** kasa boşalınca masaüstü simgesindeki robot uyur; bir kez bildirim "Robotlar durdu, kasaları boş". Para konunca yeniden kurulur.
- **Bobby:** uygulama açıkken ilk 40 sn sonra, sonra 4–7 dakikada bir önden geçer (9 sn).
- **Klavye:** ←/→ robot seçer, 1–4 yok. Bütün düğmeler sırayla gezilir.

## 5. Kayıt
Yeni: `S.fr108` (sayı), `S.v108={pay,log,sum,em,seen}` ve `S.rb[i].n`. `KEEP79`'a `v108`, `fr108`. Eksikse varsayılan. Sürüm 53 kalır. Göç: `S.spc` varsa `dk81().got.oto=1` ve simge yoksa eklenir; `S.view='main'`.

## 6. Test (smoke)
Yeni blok "v108": fiyat tablosu 20 coin; kilit; ping yer/değer; eşik; başlama parası; kâğıt yok; 2. tur masaüstü; hava aralığı; indirme; atölye karesi; ad değiştirme; coin değiştirme; koy/geri al toplamı korur; maaş günü; defter; eski kayıt; telefon düğme boyu; EN; yasak listesi (Uygulama + Merkez). Eski kontroller yeni kurala göre güncellenir, silinmez.

## 7. Geri alma
`yedek/index-v107.html` ve commit `8b455c8`.
