# v109 şartnamesi: her katalog sokakta biter, Otomasyon Merkezi baştan kurulur

Durum: yalnız prompt. Oyun kodu değişmedi; "uygula" denince uygulanır. Sayılar tahmin değil, oyunun ayrı bir kopyasında ölçüldü (bölüm 9).

## 1. Amaç
1. Su, süt ve ton balığı alındığında önce kedinin kabına dökülür. Sonra pencereden mahalleye çıkılır ve aç hayvanların boş kapları o ikramla doldurulur. Her katalog böyle biter.
2. Otomasyon ucuz başlar, coinle birlikte büyür ve her alım kendini dakikalar içinde öder.
3. Dördüncü katalogda elle işlem yapmak zorunlu olmaz. Oyuncu yalnız seviye alır; işlemi robotlar, boss'u Bobby yapar.
4. Coin fiyatı, coin yükseltmeleri (Wi-Fi, Volatilite, Kaldıraç) ve 1,5 kat eşik **değişmez**. Diğer bütün fiyatlar serbesttir.

### Kullanıcı cümlelerinin yorumu
| Cümle | Yorum |
|---|---|
| "ilk coini otomasyonu açtıktan sonra alalım" | Merkez boş açılır. İlk iş Pebble'ın robotunu almaktır ve o anda parası yeter |
| "son boss coini sadece Bobby ile" | Robotlar hiçbir boss coinde çalışmaz (bugünkü kural). Big Bang'i kendi kendine oynayan yalnız Bobby'dir. Oyuncunun elle oynaması yasaklanmaz |
| "coin yükseltme fiyatları hariç hepsini" | Merkez, robot, Bobby, kap, Oto-Tur, kapsül ve ikram fiyatları bu belgeyle belirlenir |

## 2. Bugün ne yanlış?
| Sorun | Bugünkü sayı |
|---|---|
| Merkez alınınca ilk robota para yetmiyor | Merkez $640M, ilk robot $8B: 12,5 katı |
| Yeni robot heyecan vermiyor | 4 robotun fiyatı $8B, $8,6B, $9,3B, $10B. Hepsi aynı en iyi coinde aynı işi yapıyor |
| Seviyeler uçurum | Her doğruluk seviyesi bir öncekinin yaklaşık 44 katı ($760M, $33B, $1,4T, $64T…) |
| Coinle bağ yok | Fiyat her robot için aynı mutlak para; koşu 2'de 1–2 seviye alınabiliyor, koşu 4'te merkez bedava kalıyor |
| Kapsül geç | Beş seviyenin beşi de Katalog 4'te |
| Bobby'nin kemik ve kapasite fiyatları ulaşılmaz | Son seviyeler $750Oc ve $600Oc; oyunun en pahalı ikramı $20Sp |
| İkram beklemesi uzun | Boss'tan sonra ortalama oyuncuda 38, 64, 65, 40 dk |

## 3. Yeni kurgu: her coinin bir robotu
**16 robot.** Boss olmayan her coinin kendi robotu vardır: katalog başına 4. Bu sayı seçildi çünkü:
- Yeni coin açmak yeni robot demektir; robot sayısı ayrıca açıklanmaz.
- 20 olsaydı boss'lara da robot gerekirdi. 4 kalsaydı eski coinler ölürdü.
- Atölyedeki dört masa aynen kalır; dört salon olur.

Bir robot bir coini oynar, coini değişmez. Coin seçme listesi kalkar. Doğruluk ve kaldıraç diye iki ayrı yükseltme de kalkar; robotun tek bir **Seviye 1–10** çizgisi ve tek düğmesi vardır.

### 3.1 Seviyeler
Kazanç, robotun bir turda (15 sn işlem, 1 sn ara) getirdiği net paranın coin fiyatına oranıdır. Ember'de, volatilite en üst seviyedeyken ölçüldü.

| Sv | Doğruluk | Kaldıraç | Turda kazanç | Oyuncunun gördüğü cümle |
|---|---|---|---|---|
| 1 | 3 | 1x | 0,18 | İşe yeni başladı. |
| 2 | 5 | 1x | 0,27 | Dipleri daha iyi görüyor. |
| 3 | 5 | 2x | 0,49 | 2x kaldıraçla çalışıyor. |
| 4 | 7 | 2x | 0,72 | Daha çok işlem yapıyor. |
| 5 | 6 | 4x | 1,18 | 4x kaldıraçla çalışıyor. |
| 6 | 8 | 4x | 1,73 | Tepeyi kaçırmıyor. |
| 7 | 10 | 4x | 2,27 | Neredeyse hiç yanılmıyor. |
| 8 | 8 | 8x | 3,48 | 8x kaldıraçla çalışıyor. |
| 9 | 9 | 8x | 3,81 | Eli iyice alıştı. |
| 10 | 10 | 8x | 4,60 | Usta oldu. Bütün ekip %2 fazla kazanıyor. |

**Usta kuralı:** 10. seviyedeki her robot, bütün robotların kazancını %2 artırır (16 ustada +%32). Böylece Pebble'ın robotunu bitirmek dördüncü katalogda da işe yarar.

Seviye 5 ve 8'de doğruluk kâğıt üstünde bir adım geri gider; kaldıraç bunu fazlasıyla karşılar. Ekranda doğruluk sayısı gösterilmez, yalnız kaldıraç ve ortalama kazanç yazılır.

### 3.2 Fiyat kuralı
`robot seviyesi = coin fiyatı × seviye oranı × katalog katsayısı`
- Seviye oranı: **0,5 / 0,8 / 1,2 / 2 / 3 / 4,5 / 6,5 / 9 / 12 / 16** (toplam 55,5)
- Katalog katsayısı: **1 / 2 / 5 / 25**. Sonraki kataloglarda kapsül robotu 2–4 kat hızlandırdığı ve prestij kazancı büyüttüğü için katsayı artar.

Katalog 1'de Ember'in seviyeleri 1x hızda sırayla yaklaşık 0,7 / 2,4 / 1,5 / 2,3 / 1,7 / 2,2 / 3,2 / 2,0 / 9,7 / 5,4 dakikada kendini öder. 9. seviye bu ölçümde en zayıf halkadır; uygularken daha uzun ölçülür, gerekirse oranı 12'den 10'a iner.

| Coin | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Toplam |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Pebble | $5 | $8 | $12 | $20 | $30 | $45 | $65 | $90 | $120 | $160 | $555 |
| Ember | $50 | $80 | $120 | $200 | $300 | $450 | $650 | $900 | $1.2K | $1.6K | $5.55K |
| Nova | $600 | $960 | $1.44K | $2.4K | $3.6K | $5.4K | $7.8K | $10.8K | $14.4K | $19.2K | $66.6K |
| Titan | $7.5K | $12K | $18K | $30K | $45K | $67.5K | $97.5K | $135K | $180K | $240K | $832.5K |
| Quasar | $2.5M | $4M | $6M | $10M | $15M | $22.5M | $32.5M | $45M | $60M | $80M | $277.5M |
| Zenith | $30M | $48M | $72M | $120M | $180M | $270M | $390M | $540M | $720M | $960M | $3.33B |
| Omega | $400M | $640M | $960M | $1.6B | $2.4B | $3.6B | $5.2B | $7.2B | $9.6B | $12.8B | $44.4B |
| Helios | $5B | $8B | $12B | $20B | $30B | $45B | $65B | $90B | $120B | $160B | $555B |
| Aurora | $2T | $3.2T | $4.8T | $8T | $12T | $18T | $26T | $36T | $48T | $64T | $222T |
| Vortex | $25T | $40T | $60T | $100T | $150T | $225T | $325T | $450T | $600T | $800T | $2.77Qa |
| Nebula | $312.5T | $500T | $750T | $1.25Qa | $1.88Qa | $2.81Qa | $4.06Qa | $5.63Qa | $7.5Qa | $10Qa | $34.69Qa |
| Cosmos | $4Qa | $6.4Qa | $9.6Qa | $16Qa | $24Qa | $36Qa | $52Qa | $72Qa | $96Qa | $128Qa | $444Qa |
| Eclipse | $3.13Qi | $5Qi | $7.5Qi | $12.5Qi | $18.75Qi | $28.13Qi | $40.63Qi | $56.25Qi | $75Qi | $100Qi | $346.88Qi |
| Pulsar | $40Qi | $64Qi | $96Qi | $160Qi | $240Qi | $360Qi | $520Qi | $720Qi | $960Qi | $1.28Sx | $4.44Sx |
| Singularity | $500Qi | $800Qi | $1.2Sx | $2Sx | $3Sx | $4.5Sx | $6.5Sx | $9Sx | $12Sx | $16Sx | $55.5Sx |
| Infinity | $6.25Sx | $10Sx | $15Sx | $25Sx | $37.5Sx | $56.25Sx | $81.25Sx | $112.5Sx | $150Sx | $200Sx | $693.75Sx |

### 3.3 Merkezin açılışı
- Uygulamalar'da **Ember açılınca** görünür, fiyatı **$40**. Koşu 1'de yaklaşık 15.–20. dakika. Bugünkü gibi koşu 2'yi beklemez; Nova öncesindeki uzun boşluğu bu kapatır.
- İndirilince atölye ışığı yanar, dört masa boştur. Kedi: "Pebble için bir robot tutalım." Yalnız Pebble masasında düğme vardır: "Robotu al $5".
- Sandık düşer, robot çıkar, kendi ekranını açar, ilk turuna başlar. Bu an 3 saniyedir ve dokununca geçer.
- Robot alınırken cepten bir kez coin fiyatının 2 katı kasaya konur. Bu para harcanmaz, kasada durur. Düğmenin altında yazar: "Ayrıca $20 kasaya geçer."

### 3.4 Kasa kendi kendini yönetir
- Kasada 8 turluk paradan fazlası birikince 5 turluğu kalır, gerisi cebe geçer.
- Kasa bir tura yetmez olur ve cepte en pahalı robotlu coinin 3 katından fazla para varsa bir turluk para cepten kasaya geçer.
- "Bir turluk para" = en pahalı robotun bir turluk alışı. Robotların kazancı coin eşiğine bugünkü gibi sayılır.
- Maaş günü yazısı kalır; oran seçtiren düğme kalkar. Elle para yatırma ve çekme bankada durur.

## 4. Elle işlem ne zaman biter?
| Koşu | Beklenen his | Araç |
|---|---|---|
| 1 | Oyuncu oynar, robotlar arkadan destekler | Merkez, 4 robot, Bobby, Oto-Tur |
| 2 | İstersen bırakabilirsin | 8 robot, kapsül 2x |
| 3 | Yalnız yeni coinin ilk dakikaları elle rahat | 12 robot, kapsül 3x, Bobby kendi yer |
| 4 | Yalnız seviye alırsın | 16 robot, kapsül 4x, boss'ta Bobby |

- **Hepsini yükselt:** 8 robottan sonra atölyede görünür. En ucuz sıradaki seviyeden başlayıp parası yettiği kadar alır, cepte son açılan coinin 3 katını bırakır. Düğmede ödenecek toplam yazar. Coin yükseltmesi almaz. (Koşu 4'te 160 seviye var; tek tek basmak iş olur.)
- **Boss açılınca** kedi bir kez söyler: "Robotlar buna yanaşmıyor. Bobby halleder." Oto-Tur kapalıysa aynı balonda açma düğmesi çıkar.
- Oyuncu elle oynarsa yine daha hızlıdır: koşu 4 elle 107, elle işlemsiz 135 dakika. Oynamak ödüllüdür, zorunlu değildir.

## 5. Diğer fiyatlar
### 5.1 Zaman Kapsülü
Beş seviye üçe iner. Kural: **ilgili kataloğun üçüncü coininin 1,5 katı**.

| Hız | Coin | Fiyat | Bugün |
|---|---|---|---|
| 2x | Omega | $600M | $2Qi |
| 3x | Nebula | $187.5T | $24.8Qi |
| 4x | Singularity | $60Qi | $312Qi |

Robotlar her zaman kapsül hızında çalışır. Anahtar yalnız oyuncunun ve Bobby'nin turunu etkiler; "hızlı tur bana zor geliyor" diyen oyuncu robot gelirini kaybetmez. 5x ve 6x satılmaz: ikisi son kataloğu 1–2 dakikalık coinlere indiriyordu.

### 5.2 Bobby
Her katalogda ilk alım ikinci coine, son alım boss'a bağlıdır; aradakiler eşit katla artar.

| | Katalog 1 | Katalog 2 | Katalog 3 | Katalog 4 |
|---|---|---|---|---|
| Sv 2 | $1K | $300M | $200T | $190Qi |
| Sv 3 | $2.8K | $850M | $560T | $540Qi |
| Sv 4 | $8K | $2.4B | $1.6Qa | $1.5Sx |
| Sv 5 | $22K | $6.7B | $4.5Qa | $4.3Sx |
| Sv 6 | $63K | $19B | $13Qa | $12Sx |
| Sv 7 | $180K | $54B | $36Qa | $34Sx |
| Sv 8 | $500K | $150B | $100Qa | $97Sx |
| Sv 9 | $1.4M | $430B | $280Qa | $270Sx |
| Sv 10 | $4M | $1.2T | $800Qa | $770Sx |
| Kaldıraç 2x | $6K | $1.8B | $1.2Qa | $1.15Sx |
| 4x | $57K | $17B | $11Qa | $11Sx |
| 8x | $530K | $160B | $106Qa | $100Sx |
| 16x | $5M | $1.5T | $1Qi | $960Sx |

Bobby $3K, Oto-Tur $800 kalır. Oto-Tur seviyeleri $7.3M, $180B, $2.8Qa, $3.6Qi kalır; ölçüm bunlarla yapıldı.

### 5.3 Bobby'nin kabı
Kemik ve kapasite (9'ar seviye, sonu ulaşılmaz) tek yükseltmeye iner. Fiyat, kataloğun ikinci coininin 5 katıdır.

| Sv | Fiyat | Etki |
|---|---|---|
| 1 | $500 | Bir kemik 40, kap 135 enerji alır |
| 2 | $150M | 80 ve 300 |
| 3 | $50T | 235 ve 1100; kap boşalınca **Bobby kendisi yer** |
| 4 | $16Qi | 500 ve 3000 |

Model Bobby'yi hep tok sayar. Bu yüzden 3. seviye, elle işlemsiz oyunun şartıdır; elle beslemek yine hızlandırır ve sevimli kalır.

### 5.4 İkramlar
| İkram | Bugün | Yeni | Boss'tan sonra bekleme, ortalama ve iyi oyuncu |
|---|---|---|---|
| Taze Su | $24M | $4M | 38 → 16 dk, 23 → 11 dk |
| Süt | $31T | $5T | 64 → 15 dk, 33 → 13 dk |
| Ton Balığı | $28Qi | $4Qi | 65 → 19 dk, 42 → 14 dk |
| Altın Mama | $20Sp | $2Sp | 40 → 18 dk, 25 → 10 dk |

İlk üçünün çubuğu fiyatın 1,5 katıdır; Altın Mama'da çubuk yoktur.

### 5.5 Pati Ağacı
Pati fiyatları ve sırası değişmez; yalnız robotla ilgili etkiler yeni yapıya bağlanır.

| Düğüm | Yeni etki |
|---|---|
| Robot Atölyesi `ot6` | 1: merkez hazır. 2: Pebble'ın robotu 4. seviyede hazır |
| Titiz Robotlar `ot7` | Robot alımı ve seviyeleri her seviyede %15 ucuz |
| Robot Bakımı `ot12` | Usta payı %2 yerine %3, sonra %4 |
| Akıllı Kemik `ot9` | Aynı; kap 3. seviyeye gelene kadar işe yarar |
| Yıldız Avcısı `ot8`, Oto-Tur `ot3`, `ot11`, Asistan `ot5` | Aynı |

## 6. Atölye ekranı
Tek çizilmiş oda, dört salon. Uygulama çerçevesi, gümüş yapı ve bugünkü piksel sahne kalır.

- **Salonlar:** arka duvardaki kapıdan yan salona geçilir. Kapının üstünde el yazısıyla katalog adı yazar. Açılmamış kataloğun kapısı kapalıdır, ışığı yanmaz. Telefonda sahneyi kaydırmak da salon değiştirir.
- **Masa:** robotun ekranında kendi coininin grafiği akar. Robot alınmamışsa örtülü masa, coin açılmamışsa boş zemin görünür. Usta robotun masasında pirinç lamba yanar.
- **Sahnenin altı:** seçili robot için düz iki satır ve tek düğme. Örnek: el yazısı "Vida", altında "Pebble'da çalışıyor, 6. seviye. Turda ortalama $17 kazandırıyor." Düğme: "Yükselt $65". Yanında sıradaki seviyenin cümlesi.
- **Üst satır:** "9 robot çalışıyor, dakikada $4.2B getiriyor." Bobby'nin geliri buna girmez.
- **Zorlanmayan sıra:** en kısa sürede kendini ödeyecek robot sahnede el kaldırır. Rozet ve sayı yok.
- **Adlar:** Vida, Somun, Çark, Pil (var olan), Yay, Conta, Kablo, Rulman, Dişli, Perçin, Anten, Fener, Mıknatıs, Sigorta, Pusula, Kumanda. Oyuncu adı değiştirebilir.
- Vardiya defteri, ayın elemanı, şalter, Bobby ziyareti ve atölye sesi kalır. Defter tek tur yerine dakikada bir özet yazar; 16 robotla satır yağmuru olmaz.

Yasak listesi aynen geçerli: numara kutusu, simge karosu, hap rozet, özdeş kart ızgarası, parçalı çubuk, nokta ile birleştirilmiş yazı, oklu düğme yok. Seviye yalnız yazıyla söylenir. Bitince sorulur: "Bunu bir insan çizer miydi?"

## 7. Katalog sonu: sokak
### 7.1 Akış
| Süre | Ne olur |
|---|---|
| 0–4 sn | Su, süt ya da balık kedinin kabına dökülür (bugünkü dökme) |
| 4–5,5 | Kedi içer ya da yer, sonra başını pencereye çevirir |
| 5,5–8 | Pencereden çıkış, finaldeki hareketin aynısı. İçeriden dışarı hiçbir şey uçmaz |
| 8–10 | Meydan. Açılıştaki beş kap boş, hayvanlar yerde. Kedi ve Bobby kapının önünde |
| 10–22 | Oyuncu kapları doldurur, hayvanlar gelir |
| 22–25 | Beş kap dolu, herkes yer; kamera hafifçe uzaklaşır, ekran yumuşakça kararır |
| Sonra | Koşu Özeti fişi, ardından Prestij Merkezi |

### 7.2 Doldurma
- Boş kaba dokunulur ya da basılı tutulur. Kabın üstünde ikramın kendi çizimi belirir (sürahi, süt şişesi, balık konservesi), eğilir ve 1,2 saniyede doldurur. İmlece kepçe ya da poşet takılmaz.
- Kap dolunca en yakın iki hayvan kalkar, yürür, başını eğip yer. Her kapta bir perde yükselen yumuşak bir nota çalar.
- 3 saniye dokunulmazsa sıradaki kap kendiliğinden dolar. Hiç dokunmayan oyuncu da sahneyi bitirir.
- Ekranda yazı yoktur; ilk boş kabın kenarı iki kez hafifçe aydınlanır. "Atla" sağ altta, 1. saniyeden sonra çalışır.
- Doldurmak para ya da Pati vermez. Hayvana dokununca sevilir.

### 7.3 Her katalog başka hatırlanır
| Koşu | İkram | Işık | Fark |
|---|---|---|---|
| 1 | Taze Su | Yağmur sonrası sabah | 16 hayvan; yatanlar suya kalkar |
| 2 | Süt | Açık öğle | 20 hayvan; yavrular gelir, geçen koşunun su kapları duvar dibinde dolu durur |
| 3 | Ton Balığı | Altın ikindi | 24 hayvan; su ve süt kapları da dolu, kimse yerde yatmaz |
| 4 | Altın Mama | Bugünkü büyük final | Hiç değişmez |

Tanışılan pencere komşuları da meydanda görünür. Böylece açılıştaki boş meydan, üç koşuda gözle görülür biçimde iyileşir ve finali hazırlar.

### 7.4 Ayrıntı
- Hareketi azalt açıkken: pencere hareketi yerine kararma, kaplar sırayla dolar, toplam 6 saniye.
- Telefonda kapların dokunma alanı en az 44 px; 16 hayvandan fazlası çizilmez.
- Koşu ödülü sahneden **önce** kaydedilir. Sekme kapanırsa oyun doğrudan Koşu Özeti'nden açılır; ikram iki kez ödenmez.
- Finalin yasakları burada da geçerli: üst yazı, yer adı, balkon, köşe fotoğrafı yok.

## 8. Kod planı
Satır numaraları yaklaşıktır, `grep -n` ile doğrulanır.

| Konu | Yer | Yapılacak |
|---|---|---|
| Robot tabloları | saf bölüm ~4798–4804: `SPCP, RMAX, RSLOT, RACCC, RLEVC, RVMAX` | `RL109` (doğruluk, kaldıraç), `RPR109` (oran, binde), `RK109=[1,2,5,25]`, `robC(ci,sv)`, `USTA=2`; `RVMAX` 4; eskiler silinir |
| Kapsül | `TCC` ~4808, `tcu` 5377, `spd` 6204 | 3 seviye; robot motoru `spd()` yerine `S.tc` kullanır |
| Bobby | `RC`, `rlcost` 4794–4796, `BONEC/CAPC` 4901, `bup/cpup` 5372 | tablo 5.2 ve 5.3 |
| İkram | `ITEMP` ~4893 | 4M, 5T, 4Qi, 2Sp; `UFD` ve `SOFT` aynı |
| Motor | `robStart, rOpen, rSettle, robEnd, robTick` 5611–5629 | `S.rb` kaydına `l` (seviye); `a` ve `v` seviyeden okunur. İşlem yine `calculateTradeResult` ile. Usta payı `tmod('robot')` içinde, yalnız kâra |
| Alım | `robAct` 5634, `robSetCoin` 5630 | `radd` coin alır, `rlv` seviye; `racc/rkal`, coin seçimi kalkar |
| Kasa | ~14382–14392 | 3.4 kuralı |
| Ekran | `room108/draw108/bot108/scr108/left108/right108` | salon kaydırma, tek düğme, `Hepsini yükselt` |
| Ağaç | `TREE` 4853–4859, `econ`, 6751, 14355 | 5.5 |
| Başarımlar | 8718, 8719, 10311 | "4 robot" sözleri aynı; `every([0,1,2,3])` yerine herhangi 4 robot |
| Sokak | `prestigeFeed` 6820, `pourSeq`, `win83` 13349, `opPrep103/opCast103/bowlE103` | yeni `st109Start(r,cb)`: `pourSeq` ile `runSummary` arasına girer; açılışın sahnesini, kaplarını ve hayvanlarını kullanır |
| Sim | `araclar/denge/sim.js` | coin başına robot, seviye alımı, kasa kuralı, `yonetici` tipi |

### Kayıt
- Anahtar ve sürüm (53) değişmez. Yeni alanlar: `S.rb[].l`, `S.v109={g:1}`. Göç bir kez çalışır.
- Eski robot, turdaki kazancı eskisinin altında kalmayan en düşük seviyeye çevrilir (doğruluk 10 ve 4x → Sv 7; doğruluk 10 ve 1x → Sv 4). Aynı coindeki robotlardan ilki orada kalır, diğerleri robotu olmayan en pahalı açık coinlere geçer. Yer kalmazsa ödediği para iade edilir.
- `S.tc` 5 ya da 6 olan oyuncu bu koşuda hızını korur. Bobby seviyeleri aynen kalır. `S.bl` ve `S.bc` okunur; kap seviyesi, ikisinin altında kalmayan en düşük seviyedir.
- Robot adları (`S.v108.nm`) sırayla yeni robotlara taşınır. Para BigInt; oranlar binde tam sayı.

### Tuzaklar
- `robTick` her olayda `save()` çağırıyor. 16 robot ve 4x hızda bu saniyede onlarca kayıt demektir: kayıt en çok saniyede bir, ekran en çok 4 kez/sn.
- `win83` finalin bütün katmanlarını hazırlar; sokak için yalnız gökyüzü ve meydan hazırlanmalı. Penceredeki görüntü ile sahnenin ilk karesi aynı olmalı.
- `sk78Start` finaldir ve `S.over` ister; sokak onu çağırmaz. `.end`, `.num`, `.tn`, `.tk`, `.pri70` kullanılmaz, yeni `!important` yok.
- `bowlE103` yalnız mama çiziyor; su, süt ve balık yüzeyi eklenecek.

### Yeni metinler
| TR | EN |
|---|---|
| Pebble için bir robot tutalım. | Let's hire a robot for Pebble. |
| Robotu al | Hire the robot |
| Ayrıca {x} kasaya geçer. | {x} also goes into the safe. |
| {c} coininde çalışıyor, {n}. seviye. | Working on {c}, level {n}. |
| Turda ortalama {x} kazandırıyor. | Earns about {x} per round. |
| {n} robot çalışıyor, dakikada {x} getiriyor. | {n} robots at work, earning {x} a minute. |
| Hepsini yükselt | Upgrade them all |
| Robotlar buna yanaşmıyor. Bobby halleder. | The robots won't touch this one. Bobby will handle it. |
| Bobby'nin kabı | Bobby's bowl |
| Artık acıkınca kendisi yiyor. | He now eats by himself when he's hungry. |
| Usta oldu. Bütün ekip %2 fazla kazanıyor. | A master now. The whole team earns 2% more. |

## 9. Ölçüm (12 tohum, dakika)
| Oyuncu | Koşu 1 | Koşu 2 | Koşu 3 | Koşu 4 | Toplam |
|---|---|---|---|---|---|
| Ortalama, bugün | 173 | 208 | 219 | 159 | 760 |
| Ortalama, v109 | 92 | 142 | 144 | 107 | 485 |
| İyi, bugün | 81 | 90 | 97 | 76 | 343 |
| İyi, v109 | 61 | 72 | 84 | 71 | 288 |
| Katalog 4'te elle işlem yok, v109 | | | | 135 | |

- Bütün koşular 12/12 bitiyor. Katalog 2'den sonra hiç elle oynamayan oyuncu da bitiriyor (6 tohum: koşu 2'de 144, koşu 3'te 179 dk).
- Robotların gelir payı ortalama oyuncuda %37–54 (bugün ilk koşuda %0).
- Nova beklemesi 54 → 37 dk, Meteor sonrası su 38 → 16 dk.
- **Bilinen bedel:** oyun ortalama oyuncuda yaklaşık üçte bir kısalır. Uzatmak istenirse tek ayar `RK109` ve Bobby'nin Katalog 3–4 fiyatıdır: katsayılar 8 ve 60'a, Bobby yaklaşık 1,5 ve 5 katına çıkınca koşu 4 ortalamada 121, elle işlemsizde 171 dakika oluyor.
- **Ölçülmeyen:** Bobby'nin kabı, `ot12`'nin yeni etkisi ve sokak sahnesinin süresi (koşu başına yaklaşık 20 sn). Uygularken modele eklenir.

## 10. Kabul ölçütleri
1. Merkez alındıktan sonra Pebble robotu ve kasa parası için $25 yeter; ilk robot 60 saniye içinde alınabiliyor.
2. 16 robotun 160 fiyatı 3.2 tablosuyla birebir; düğmede yazan = ödenen.
3. Hiçbir robot boss coinde işlem açmaz.
4. Coin yükseltme fiyatları ve 1,5 kat eşik v108 ile bire bir aynı.
5. Katalog 4'te elle hiç işlem yapmadan, Oto-Tur açıkken Altın Mama alınabiliyor (sim 12/12, tarayıcıda hızlandırılmış bir deneme).
6. Boss'tan ikrama bekleme ortalama oyuncuda en çok 20, iyi oyuncuda en çok 15 dk.
7. Dört koşu, iki oyuncu tipi 12/12 bitiyor; ortalama toplam 440–560 dk.
8. "Hepsini yükselt" cebi son coinin 3 katının altına indirmez.
9. Su, süt ve ton balığında sıra: kap, pencere, meydan, beş kap, fiş. Dokunmadan 30 saniyede biter. Altın Mama'da bugünkü final aynen çalışır.
10. Sahnenin ortasında yenilenen sayfa Koşu Özeti'nden açılır; Pati bir kez verilir.
11. Eski kayıtlar (v53, v108 ve 4 robotlu, kapsülü 6x olan) hatasız açılır; hiçbir robot zayıflamaz.
12. 16 robot 4x hızda çalışırken en uzun kare 50 ms'yi, kayıt sayısı saniyede 1'i geçmez.
13. TR/EN, masaüstü ve telefon yatayında taşma yok; yasak listesi denetimi temiz.

Testler: smoke'a "v109 robot fiyatı", "v109 göç", "v109 kasa", "v109 sokak" ve "v109 elle işlemsiz" blokları; `runRobotE2E` ve `para-prestij.js` yeni tabloya göre.

## 11. Uygulama sırası
1. Saf bölüm ve sim; 12 tohumla tabloyu doğrula. Tutmazsa önce bu belge düzeltilir.
2. Kayıt göçü ve robot motoru.
3. Kapsül, Bobby, kap, ikram fiyatları; ağaç etkileri.
4. Atölye ekranı ve "Hepsini yükselt".
5. Sokak sahnesi.
6. Metinler, smoke, ekran görüntüleri (`docs/tasarim/v109-ekran/`), belge, `araclar/surum.sh`.

Geri alma: her adım ayrı kayıt; yayındaki sürüm `c6f7a28`.
