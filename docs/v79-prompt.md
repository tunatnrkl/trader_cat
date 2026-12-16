# v79 şartnamesi (ayrıntılı, son hâl)

**Konu:** Masaüstü ve uygulamalar, Wi-Fi (8 seviye/coin), ayrı kasalar, 16 başarım, ikram açma, katalog kâğıdı, büyük final, ekonomi.

**Tarih:** 2026-12-16.

**Kaynak:**
- Kullanıcının 12-15 ve 12-16 mesajları ve e/h seçimleri.
- Kullanıcının 12-16 Wi-Fi düzeltmesi: her coine 8 Wi-Fi seviyesi; 8. seviye 1. coini 4 ms ile, 16. seviye 2. coini 4 ms ile çalıştırır; 20 coin varsa en çok 160. Yükseltmenin altında seviye yazar, ilerleme (stamina) çubuğu olmaz.

Bu belge tek parça uygulama emridir. Belirsiz kalan her nokta "Karar" olarak yazılmıştır. Uygulayan bu kararlardan ayrılırsa `ofis/karar-gunlugu.md`'ye gerekçesiyle yazar.

---

## 0. Başlamadan

### 0.1 Okunacaklar
- `CLAUDE.md`
- `docs/kod-haritasi.md` (v77–v78 bölümleri)
- `docs/tasarim/v78-tasarim.md`
- `ofis/hafiza*`, `ofis/ogrenilenler*`, `ofis/karar-gunlugu.md`

### 0.2 Değişmez kurallar
- Kayıt anahtarı `trading-idle-save`, sürüm 53. Bozulmaz.
- Her yeni alanın varsayılanı vardır. Eski kayıt göçü `loadSave` göç bloğunda yapılır ve bir kez çalışır (bayrakla).
- Para BigInt (1 $ = 10000 birim). Kasalar arası aktarım dahil hiçbir para hesabında float kullanılmaz.
- Tek işlem formülü `calculateTradeResult`. Ping gecikmesi yalnız formüle giren alış/satış fiyatını değiştirir; formül değişmez.
- Monitör 1048×778 küçülmez, masa büyümez.
- Yeni CSS'te `!important` artırılmaz. Eski `!important` kuralları değişkenle ya da JS `imp68` ile aşılır.
- Yeni metin önce Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır.
- Emoji, neon ve soluk renk yok. Tek istisna §10'daki katalog kapağının arka ışığı (kullanıcı izin verdi).
- Belirteçler:

  | Belirteç | Renk |
  |---|---|
  | oda | #0F1745 |
  | altın | #FFB627 |
  | yeşil | #1FCB8F |
  | kırmızı | #FF5A6A |
  | Pati | #C08BFF |
  | bakiye altını | #FFC54D |

### 0.3 Kod düzeni
- JS: "v79 BAŞLA … v79 SON" bloğu ("v78 SON"dan sonra).
- CSS: `<style id="v79">` (v78 stilinden sonra).
- Saf bölüme (`/*PURE-START*/` … `const BONEC`) eklenecek sabitler:
  - `UTHK79` (eşik çarpanı)
  - `AMP79` (genlik)
  - `WMAX79`, `WFM79` (Wi-Fi)
  - `PING79`, `ACH79`

  Sim bunları doğrudan yükleyecek.
- Belgeler:
  - Tasarım: `docs/tasarim/v79-tasarim.md`
  - Ekranlar: `docs/tasarim/v79-ekran/`
  - Kod haritası ve `CLAUDE.md`'ye v79 satırı.

### 0.4 Aşamalar
Her aşama ayrı kayıttır. Her kayıttan önce smoke testi çalışır; o aşamanın testleri eklenir. Kayıt `araclar/surum.sh` ile yapılır.

| Aşama | Konu | Bölümler |
|---|---|---|
| v79a | Ekonomi | §1 eşik, §2 genlik, §3 Wi-Fi, §12 sim |
| v79b | Kasalar | §4 kasalar, para kutusu, ince çubuk |
| v79c | Monitör ve masaüstü | §5 monitör kontrolleri, §6 masaüstü ve uygulamalar |
| v79d | Başarımlar | §7 |
| v79e | Eğitim, ikram, katalog | §8 kedi eğitimi, §9 ikram açma, §10 katalog kâğıdı |
| v79f | Final | §11 büyük final |

---

## 1. Coin açılışı: eski eşik sistemi ×1,5
- **Kalkacaklar:** v78'in "önceki coinin bütün V+A seviyeleri" kuralı tamamen kalkar:
  - `maxed78`, `upN78`, `upD78`
  - `checkOpen` yeniden tanımı
  - `stageNeed`'in coin için 1n dönmesi
  - Para kutusundaki "Önce X · d/n" yazısı ve `nob78` sınıfı
  - Coin kartındaki "Sıradaki / önce X · d/n" metni

  Kart "Sıradaki" olarak kalabilir ama altında yalnız açma fiyatı ya da kilit görünür.
- **Dönecek:** v77'deki eşik sistemi döner (`needU`/`UTH`, `S.stp`, `stageNeed`, `checkOpen`).
- **Yeni çarpan:** Her coin eşiği `UTHK79 = 1.5` ile çarpılır. Örnek: bir coini açmak için eskiden X kâr gerekiyorsa artık 1,5X gerekir.
  - İkram eşiği (`needF`, `ITEMP`) değişmez.
  - Çarpan tek yerde uygulanır (`needU` sonucu × 1,5, BigInt: `×3n/2n`).
- **Kalibrasyon yok:** Kullanıcı "1,5 kat deneyelim" dedi. Sim yalnız ölçer (§12).

## 2. Grafik genliği −%25
- **Formül** (saf bölüm, `AMP79 = 0.75`):
  ```
  r' = 1 + 0,75 · (r − 1)
  ```
  - `r`: fiyatın başlangıca oranı.
  - Örnek: +%100 tepe → +%75; çöküşte −%90 dip → −%67,5; +%20 → +%15.
- **Uygulama yeri:** `ratioAt` (ve `ratioAt0`) sarmalayıcısı. Bütün kullanıcılar aynı fonksiyonu görür:
  - trading grafiği
  - otomasyon ekranı grafiği
  - Bobby ve robot işlemleri
  - tasfiye hesabı
  - jackpot denetimi
  - sim
- **Yıldız eşikleri** (`JPT`, `JPV`): Kâr eşikleri aynı formülle ölçeklenir (`1 + 0,75·(e − 1)`), böylece yıldız zorluğu değişmez.
- **Etkilenmeyen:** Grafik eksen etiketleri ve ölçek yumuşatması (`tGrid78`, `kf`) yeni değerlerle çalışır, kendileri değişmez.

## 3. Wi-Fi (Analiz'in yerine)

### 3.1 Kalkanlar
- Analiz yükseltmesi, adı ve büyüteç simgesi (`SVG68.lens`) kalkar.
- "Kötü haber" sistemi kalkar: `NWS`, `newsGen`, haberin fiyata etkisi, `genK`'nin `an` parametresi. Haberler fiyatı artık hiç etkilemez.
- Volatilite Analiz Sv 2 istiyordu; o bağ da kalkar. Yeni bağ §3.3'te.
- `AMAX = 3` kullanılan 18 yer gözden geçirilir ve Wi-Fi'ye geçirilir (`WMAX79 = 8`). `c.ac` (Analiz fiyat dizisi) 8 elemanlı Wi-Fi fiyat dizisi olur.

### 3.2 Seviye mantığı

**Her coinin Wi-Fi'si**
- Her coinin kartında 8 Wi-Fi yükseltmesi vardır. Coin başına sayı `S.an[i]` (0..8) alanında tutulur.
- Seviye numaraları bütün coinlerde ortaktır. Coin i (0'dan sayılır) için gösterilen numaralar `8i+1 … 8i+8`:
  - 1. coin (Pebble): Sv 1–8
  - 2. coin: Sv 9–16
  - 3. coin: Sv 17–24
  - 20. coin: Sv 153–160
- Bir koşuda en yüksek numara: koşu 1: 40, koşu 2: 80, koşu 3: 120, koşu 4: 160.

**Oyuncunun Wi-Fi gücü ve gereken seviye**
- Oyuncunun Wi-Fi gücü `W = Σ S.an[j]`: bütün açık coinlerde alınan Wi-Fi sayısı.
  - Kartta görünen numara `8i + S.an[i]`'dir, `W` değil. `W` yalnız ping hesabında kullanılır.
- Coin i'nin 4 ms ile (kusursuz) çalışması için gereken güç `R_i = 8(i+1)`. Kullanıcının örneği tam bu: 8. seviye 1. coini, 16. seviye 2. coini, 24. seviye 3. coini 4 ms'de çalıştırır.
- Açık `d_i = max(0, R_i − W)`.

**Ping kademesi** (Karar, "güzel oran"):
```
t_i = min(8, 1 + ceil(d_i / 2))
```
Her 2 eksik seviye bir kademe kötüleşir.

| Açık d | 0 | 1–2 | 3–4 | 5–6 | 7–8 | 9–10 | 11–12 | ≥13 |
|---|---|---|---|---|---|---|---|---|
| Kademe t | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Ortalama ping | 4 | 10 | 29 | 44 | 83 | 125 | 236 | 452 |

**Sonuçlar:**
- Önceki coinlerin hepsi tamken (W = 8i) yeni açılan coin i'de d = 8, yani kademe 5 (83 ms, belirgin gecikme). Oyuncu o coinin Wi-Fi'sini aldıkça ping düşer: 2 alımda 44, 4'te 29, 6'da 10, 8'de 4 ms.
- Bir önceki coinin Wi-Fi'si hiç alınmamışsa d = 16, yani kademe 8: bağlantı yok.
- Kademe 8 her zaman çözülebilir. W'yi artıran herhangi bir Wi-Fi alımı (önceki coinlerde ya da kademe 8'deki coinin kendi kartında) açığı kapatır.

**Kestirme ve sıfırlama**
- Kestirme (`ks10`) ile Katalog 1 bitmiş başlarsa ilk 5 coinin `S.an` değeri 8 olur (W = 40).
- Yeni koşuda Wi-Fi sıfırlanır (eskiden Analiz'in sıfırlandığı yerde).
- Hatıra katalogda fiyat ×`HATC` (0,5).

**Eski kayıt göçü** (bayrak `S.wf79`, bir kez): `S.an` 0..3 değerleri 0..8'e çevrilir: 0→0, 1→3, 2→5, 3→8.

### 3.3 Alım sırası (Volatilite ↔ Wi-Fi)
Boss olmayan coinde Volatilite 3 seviye (`cl` 1→4), Wi-Fi 8 seviye. Sıra (Karar):

1. Volatilite Sv 1: serbest.
2. Wi-Fi 1–3: Volatilite Sv 1 ister.
3. Volatilite Sv 2: o coinin Wi-Fi'si ≥ 3 ister.
4. Wi-Fi 4–6: Volatilite Sv 2 ister.
5. Volatilite Sv 3: o coinin Wi-Fi'si ≥ 6 ister.
6. Wi-Fi 7–8: Volatilite Sv 3 ister.

- Boss coinde Volatilite yoktur. Wi-Fi 1–8 sırayla, ön koşulsuz alınır.
- Kilitli kart metinleri:
  - "Önce Volatilite Sv n" / "Volatility Lv n first"
  - "Wi-Fi Sv x gerekli" / "Wi-Fi Lv x needed" (x, ortak numara: 8i+3 ya da 8i+6)
- Kaldıraç sıraya girmez (risk seçimi).
- Oyun ve sim aynı kuralı kullanır.

### 3.4 Fiyat
Wi-Fi fiyatı = coin fiyatı × oran.

- Oranlar (saf bölüm `WFM79`, BigInt ‰):
  ```
  0,15 / 0,25 / 0,4 / 0,6 / 0,9 / 1,3 / 1,8 / 2,5
  ```
  Toplam 7,9; eski Analiz toplamı 8,8'e yakın.
- Katalog 2–4 ×1,2 (`KM74`), Hatıra ×0,5.
- Pebble ($10) örnek sırası:

  | Adım | Fiyat |
  |---|---|
  | Volatilite Sv 1 | $6 |
  | Wi-Fi Sv 1 / 2 / 3 | $1,5 / $2,5 / $4 |
  | Volatilite Sv 2 | $20 |
  | Wi-Fi Sv 4 / 5 / 6 | $6 / $9 / $13 |
  | Volatilite Sv 3 | $35 |
  | Wi-Fi Sv 7 / 8 | $18 / $25 |

- Volatilite (`VLM` 0,6/2/3,5) ve Kaldıraç fiyatları değişmez.
- Bu oranlar sim sonucuna göre bir kez ayarlanabilir. Ayarlanırsa günlüğe yazılır.

### 3.5 Yükseltme kartı (sağ panel, Yükseltmeler)
- Sıra: Volatilite, Wi-Fi, Kaldıraç.
- Wi-Fi kartı:
  - Simge: piksel Wi-Fi yayı (3 yay + nokta). Büyüteç kalkar.
  - Başlık: "Wi-Fi"
  - Alt satır: yalnız seviye yazısı, ör. "Sv 12" / "Lv 12". **İlerleme çubuğu ve nokta yok** (kullanıcı).
  - Sağda fiyat düğmesi.
  - 8 seviye dolunca "Tamamlandı" çipi.
- Volatilite ve Kaldıraç kartları bugünkü gibi kalır.
- Tooltip (`data-tip`):
  > "Wi-Fi: Daha yüksek coinler daha iyi internet ister. Yetmezse işlemlerin gecikir, sonunda bağlantı kopar. Her 3 Wi-Fi sonraki Volatilite'yi açar."

  Kademe adları hiçbir yerde yazmaz.

### 3.6 Sol coin kartı
- v78 `pips78`: "A ●●●" grubu kalkar. Yerine küçük "Wi-Fi 12" metni gelir (ortak numara; nokta yok).
- V (3 nokta) ve K grupları kalır.

### 3.7 Sekiz kademenin işleme etkisi
Etki yalnız oyuncunun elle yaptığı al ve sat için geçerlidir. Kademe adı oyuncuya hiç gösterilmez.

| t | Ping (ort. ms) | Emir gecikmesi | Donma | Diğer |
|---|---|---|---|---|
| 1 | 4 | 0 | yok | — |
| 2 | 10 | 0 | yok | — |
| 3 | 29 | 0,05 sn | yok | — |
| 4 | 44 | 0,15 sn | yok | — |
| 5 | 83 | 0,35 sn | yok | — |
| 6 | 125 | 0,6 sn | her emirde %10 ihtimalle 0,5 sn | — |
| 7 | 236 | 1,0 sn | 4–6 sn'de bir 1 sn | — |
| 8 | 452 | — | — | bağlantı yok (aşağıda) |

**Gecikme**
- Tıklama anında emir "bekliyor" olur. Doluş fiyatı = tıklama zamanı + gecikme anındaki fiyat (oyun zamanı).
- Bekleyen emir sırasında aynı yöne ikinci tık yok sayılır.
- Tur sonu otomatik kapanış ve tasfiye gecikmez.
- Görsel: Al ve Sat düğmesinde 0,15 sn'den uzun gecikmede ince bir "bekliyor" titremesi olur; yazı yok.

**Donma**
- Grafik çizimi ve girdi durur. Oyun zamanı akar. Donma bitince grafik bir karede yetişir.
- Donmadaki tıklamalar yok sayılır.
- Ping göstergesinde küçük dönen simge çıkar.

**Kademe 8**
- Açılmamış coinin açma düğmesine (sol kart) basılınca coin açılmaz, para alınmaz. Monitörde piksel "Bağlantı hatası" penceresi açılır:
  - Başlık: "Bağlantı hatası" / "Connection error"
  - Metin: "Bu coine internet yetmiyor." / "Not enough internet for this coin."
  - Düğme: "Tamam" / "OK"
- Açık bir coin seçilirse grafik alanında aynı pencere durur. Başla, Al ve Sat çalışmaz. Yükseltmeler (Wi-Fi dahil) alınabilir; böylece kilit her zaman çözülür.
- İlk seferde (bayrak `S.wt79`) kedi konuşur:
  > "Modem bu coine yetmiyor. Önceki coinlerin Wi-Fi'sini yükselt, ping düşsün." / "The modem can't handle this coin. Upgrade Wi-Fi on earlier coins to bring the ping down."

**Diğer kurallar**
- Ping ilk kez kademe 4 ve üstüne çıkınca kedi bir kez kısa bir cümle söyler:
  > "Ekran biraz geç tepki veriyor. Wi-Fi'ye bakalım mı?"
- Bobby ve robotlar ping'den etkilenmez (Karar: "kablolu bağlı"; sim sade kalır).
- Tasfiye ve boss çöküşü gecikmeden bağımsızdır.

### 3.8 Ping göstergesi
- **Yer:** Monitör ekranının sağ üstü, küçük Ayarlar düğmesinin (§5.2) hemen solu.
- **Görünüm:** 4 çubuklu sinyal simgesi (14×12) + küçük yazı (12 px; telefonda 20 px), ör. "44 ms".
- **Değer:**
  - Ortalama, seçili coinin kademesine göre (tablo).
  - 0,6–1,0 sn'de bir ±%8 içinde rastgele yürür.
  - Kademe 5 ve üstünde 8–15 sn'de bir, 1 sn süren +%30 sıçrama.
  - Tam sayı yazılır.
- **Çubuk ve renk:**

  | Kademe | Çubuk | Renk |
  |---|---|---|
  | 1–2 | 4 | yeşil #1FCB8F |
  | 3–4 | 3 | yeşil #1FCB8F |
  | 5–6 | 2 | altın #FFB627 |
  | 7 | 1 | kırmızı #FF5A6A |
  | 8 | 0 + küçük çarpı | kırmızı #FF5A6A |

- **Hangi coin:** Masaüstündeyken ya da hiçbir coin seçili değilken en yüksek açık coinin pingi gösterilir.
- **Azaltılmış hareket (RM):** Değer yürümez, ortalama yazılır.

### 3.9 Modem (masa, monitörün sağ altı)
- **Kalkan:** v76 `desk76` (masa üstü mini dükkân + katlı başarım kâğıdı). Yerine piksel modem gelir.
  - Boyut yaklaşık 64×48 (masa ölçeğinde).
  - Masa çizgisine oturur; v69 fiziğine göre durağan bir nesnedir. Paket ve ikram çarpınca hafifçe sarsılır.
- **Görünüm 4 Wi-Fi seviyesinde bir değişir:**
  - En çok 160 seviye → 40 görünüm.
  - Görünüm sırası `g = min(39, floor(W / 4))`. Üç bileşenle kurulur (Karar):
    - **Gövde = katalog** `floor(g / 10)`:
      - K1: eski bej plastik kutu, tek LED şeridi
      - K2: tek antenli koyu gri router
      - K3: çift antenli beyaz mesh kule
      - K4: üç antenli lacivert-altın fiber kule
    - **Renk = katalog içindeki coin** `floor((g % 10) / 2)`: 5 palet.
      - Her gövdede 5 farklı kasa ve şerit rengi.
      - Renkler katalog rengine yakın, soluk değil.
    - **Ayrıntı = coinin yarısı** `g % 2`:
      - 0: temel
      - 1: ek ayrıntı (anten ucu ışığı, ön ızgara, etiket ya da ikinci LED şeridi; gövdeye göre)
  - Böylece her yeni coinin Wi-Fi'siyle modemin rengi değişir; 4 Wi-Fi'de bir ayrıntı eklenir; yeni katalogda gövde değişir.
- **Değişim anı:** Modem 0,4 sn hafifçe zıplar, 3 LED sırayla yanar ("kurulum"). RM'de anında değişir.
- **LED'ler:**
  - Ping kademesinin rengiyle sürekli yanar.
  - Kademe 7'de yavaş, kademe 8'de hızlı kırmızı yanıp söner.
  - Yazı yok.
- **Tıklama:** Bir şey satın almaz. Kedi seviyeye göre kısa bir yorum yapar. Sırayla 6 cümle, ör.:
  - "Bu kutu benden yaşlı."
  - "Anten! Artık uydu gibiyiz."
- Telefonda modem çizimi aynı oranda küçülür ve dokunma alanı en az 44 ekran px olur.

## 4. Ayrı kasalar ve para kutusu

### 4.1 Kasalar
| Kasa | Alan | Varsayılan |
|---|---|---|
| Ana kasa | `S.cash` | (bugünkü gibi) |
| Bobby kasası | `S.bw` | 0n |
| Otomasyon kasası | `S.rw` | 0n |

Yeni alanlar kayıtta BigInt yazım biçimiyle tutulur (mevcut `cash` ile aynı yöntem).

### 4.2 Bobby kasası
- Bobby işlem payını yalnız `S.bw`'den alır. Kâr ve zarar `S.bw`'ye yazılır. Ana kasaya hiçbir şey otomatik geçmez.
- `S.bw` işlem payına yetmezse Bobby işlem açmaz, kulübesinin önünde oturur ve konuşma balonuyla uyarır.
  - En çok 45 sn'de bir; sırayla, tekrar etmeden:
    - "Hav! Kumbaram boş."
    - "Bana biraz harçlık?"
    - "Kemik parası bile kalmadı."
    - "Bankaya bir bak, patron."
    - "Boş kumbara, boş mide."
  - EN karşılıkları da yazılır.
- Bobby'nin "küsme" ve diğer davranışları değişmez.

### 4.3 Otomasyon kasası
- Robotlar işlem payını yalnız `S.rw`'den alır, sonuç `S.rw`'ye yazılır.
- Kasa boşsa robotlar "bekliyor" durumuna geçer; ekranda küçük bir uyarı ikonu çıkar.

### 4.4 Eski kayıt göçü
- Bayrak `S.wl79`, bir kez çalışır.
- Bobby'ye sahip kayıtta ana kasanın %10'u `S.bw`'ye aktarılır. Bu tutar Bobby'nin işlem payının 3 katından azsa, ana kasada yetiyorsa 3 katı aktarılır.
- Robot sahibi kayıtta aynı kural `S.rw` için uygulanır.
- İlk açılışta kedi açıklar:
  > "Bobby ve robotlar artık kendi kasasıyla çalışıyor. Bankadan para gönderebilirsin."

### 4.5 Para kutusu (sol üst, siyah gömme ekran)
**Satırlar**
- Ne Bobby ne Otomasyon varken bugünkü gibi tek büyük bakiye.
- Bobby alınınca 2 satır; Otomasyon Merkezi de alınınca 3 satır:
  - Ana kasa: büyük, altın #FFC54D, 30 px (telefonda 44)
  - Bobby: küçük etiket "Bobby" + tutar, 16 px (telefonda 26)
  - Otomasyon: aynı biçim
- Satırlar alt alta, dikeyde ortalı. Kutunun yüksekliği değişmez; büyük satır küçülerek sığar (`fit62`).
- Uzun tutarlar kısaltılır ($1,2T gibi).

**İnce ilerleme çubuğu** ("stamina")
- Sonraki coine ya da ikrama ilerleme, siyah kutunun hemen altında 4 px (telefonda 6 px) ince çubuk olarak görünür.
- Yüzde, sayı ve yazı yok. Renk: katalog rengi.
- Hedef adı yazmaz.
- v78'in `nob78` gizlemesi ve "Önce X" yazısı kalkar.

## 5. Monitör kontrolleri

### 5.1 Açma kapama düğmesi
- **Yer:** Monitör çerçevesinin sağ altı. 14 px çaplı yuvarlak (telefonda 24); çerçeve rengiyle uyumlu ince halka.
- **Renk:** Açıkken yeşil #1FCB8F, kapalıyken kırmızı #FF5A6A. Parlama yok, düz dolgu.
- **Kapatınca:**
  - 0,3 sn'lik "tüp söner" animasyonu: yatay çizgiye iner, sonra nokta.
  - Ekran siyah kalır, yansıma (`#mon::before`) durur.
  - Oyuncu işlem yapamaz.
  - Bobby ve robotlar devam eder. Tur yoksa oyun akar.
- **Açınca:** 1,2 sn açılış: logo ("TI-70") ve yükleme çizgisi. Ardından masaüstü (§6).
- **Tur sırasında:** Kapatılamaz; düğme 0,2 sn yatay titrer.
- **Kayıt:** `S.set.pw` (tanımsız = açık). Sayfa yenilenince durum korunur.
- **Bozuk bilgisayar:** Onarılmamışken (`!S.fix`) düğme görünür ama çalışmaz; kedi "Önce onaralım." der.

### 5.2 Ayarlar düğmesi
- Oda sağ üstünden monitör ekranının sağ üst köşesine taşınır.
- Boyut yaklaşık 28×28 (telefonda 44). Ekran içinde, kenara 10 px.
- Ping göstergesi (§3.8) hemen solunda.
- Açtığı ayar penceresi aynıdır.

### 5.3 Oda sağ üstü: yalnız Prestij sıfırlama
**Görünürlük**
- Yalnız `S.pr ≥ 1` iken (1. katalog bitip ilk prestij yapılmışsa). Başka düğme yoktur.

**Düğme ve dolum**
- Enine düğme: "Prestije dön" + satırında "+X Pati". X, şu an basılı tutsan kazanacağın Pati'dir.
- Basılı tutunca düğmenin içi soldan sağa dolar: 1,2 sn, Pati moru #C08BFF, %35 opak.
- v77'deki alttaki ilerleme çizgisi kalkar.
- Bırakılınca dolum 0,2 sn'de geri boşalır.

**Kısa tık (< 0,25 sn)**
- Düğmenin altında kırmızı #FF5A6A küçük yazı 1,5 sn görünür: "Basılı tut" / "Hold".
- Hiçbir şey sıfırlanmaz.

**Dolum tamamlanınca**
- Sıfırlama yapılmaz; onay penceresi açılır:

  > **Prestije dön?**
  > "Prestiji sıfırlayıp Pati Ağacı'na dönmek istediğine emin misin? Bu koşu baştan başlar. Kazanacağın: +X Pati"
  >
  > [Vazgeç] [Evet, dön · +X]

  > **EN:** Return to prestige? / "Reset this run and go back to the Paw Tree? This run starts over. You'll earn: +X Paw" / Cancel / Yes, return · +X
- "Evet" denince v76 `restart76` yolu çalışır. Pati eklenir.

**Pati miktarı**
- v77 `rp77` mantığı aynen kalır: coin 2/10/50/250, jackpot 1/5/25/125, mavi 2×, aynı prestij seviyesinde her biri bir kez.
- Ek tavan: Toplam, bu koşunun ikramı içirilince verilecek Pati'nin (`patiOf` tahmini) %50'sini geçemez.
- Düğmede ve pencerede tavanlı değer yazar.

**Erişim**
- Prestij Merkezi'ne masaüstünden ya da başka bir yoldan ulaşılamaz. Yalnız ikram ya da bu düğme açar.

### 5.4 Final madalyası
- Final bittikten sonra (`S.med79 = 1`) monitör çerçevesinin sol üst köşesinde, çerçevenin dışına sarkan piksel madalya:
  - Kurdele: lacivert-altın.
  - Madalyon: altın pati kabartması, 22×30.
- Hafifçe sallanır (RM'de sabit).
- Tıklayınca kedi tek cümle söyler: "Bütün dünyayı doyurduk. Fena değil." / "We fed the whole world. Not bad."
- Kalıcıdır, prestijde korunur.

## 6. Bilgisayar masaüstü

### 6.1 Geri düğmesi ve gezinme
- Bilgisayar onarıldıktan sonra (`S.fix`) monitör ekranının sol üstünde küçük bir geri düğmesi bulunur: ok simgesi + "Masaüstü", telefonda yalnız ok.
- Bu düğme her uygulamadan masaüstüne döndürür.
- Masaüstünde düğme gizlenir.
- Alınmamış başarım ödülü varsa geri düğmesinin sağ üstünde 8 px sarı #FFB627 nokta yanar.
- Klavye: Esc masaüstüne döner. Prestij ve onay pencereleri açıkken Esc bunları kapatır.
- Aktif tur sırasında Trading'den çıkılamaz. Geri düğmesi titrer ve küçük "Tur bitince" yazısı çıkar.

### 6.2 Masaüstü
**Zemin ve simgeler**
- Zemin ekranın içinde, ekranın kendi lacivert tonunda sade bir düzlem (kasa rengi `--mon-face-*` kullanılmaz).
- Sol altta küçük saat (gerçek saat). Başka durum simgesi yok; ping sağ üstte.
- Simgeler piksel çizimdir (32×32 çizim, 2× ölçek), altında ad (12 px; telefonda 20).
- Izgara 2 satır × 6 sütun, ekranda ortalı. Telefonda dokunma alanı en az 44 ekran px.

**Simge durumları**
- Simge rozeti: 10 px sarı #FFB627 yuvarlak, simgenin sağ üstünde.
  - Başarımlar: alınmamış ödül varsa
  - Posta: okunmamış varsa
- Henüz kullanılamayan uygulamalar gri ve kilitli görünür, tıklanınca kedi nedenini söyler:
  - Bobby Bankası: Bobby alınmadan
  - Otomasyon: Otomasyon Merkezi alınmadan
  - Pati Dükkânı: dükkân açılmadan
- Uygulama açılınca 0,18 sn'lik ölçek açılışı olur (RM'de solma). Pencere ekranı kaplar: üstte başlık çubuğu (uygulama adı + geri).

**İlk açılış ve tanıtım**
- Onarımdan sonraki ilk açılış masaüstüdür. Sonraki açılışlar son kullanılan uygulamaya döner.
- Kedi masaüstünü ilk görüşte bir kez tanıtır (§8 tarzı konuşma balonu):
  > "Burası bilgisayarın masaüstü. Al-sat için Trading'e gir."
- Her uygulamanın ilk açılışında kedi bir cümleyle anlatır.
- Bayraklar `S.ds79 = {intro, apps: {…}}`.

### 6.3 Uygulamalar (12 simge)

#### 1. Trading
- Bugünkü al-sat ekranı, aynen.
- Sol paneldeki herhangi bir coin kartına tıklamak Trading'i o coinle açar (masaüstündeyken de).

#### 2. Bobby Bankası
- Üstte iki kart: "Ana kasa" ve "Bobby kasası" tutarları.
- Ortada "Bobby'ye gönder" / "Ana kasaya çek" sekmeleri.
- Tutar seçimi: hazır %10 / %25 / %50 / Hepsi düğmeleri + elle tutar alanı.
  - Elle tutar: yalnız rakam; BigInt'e çevrilir; kasadan fazlası girilemez.
- "Gönder" ya da "Çek" düğmesi. Bir para animasyonu kasadan kasaya akar (0,5 sn).
- Altta Bobby'nin son 10 işlemi (coin, kâr/zarar) ve toplam Bobby kârı.
- Bobby kasası boşken kedi küçük bir ipucu verir.
- Başarım 8 (Bobby'nin Kumbarası) burada sayılır.

#### 3. Otomasyon
- Aynı banka düzeni, Otomasyon kasası için.
- Ek olarak robot listesi: her robotun adı, coini, durumu ("çalışıyor / bekliyor / kasa boş") ve son kârı.
- Robot satın alma ve yönetimi mağazada (Otomasyon Merkezi) kalır; bu uygulama yalnız kasa ve izlemedir.

#### 4. Başarımlar
- 16 başarım kartı (§7), alt alta, kaydırılır.
- Her kartta:
  - ad
  - açıklama
  - kademe noktaları
  - ilerleme yazısı (ör. "312 / 600")
  - ödül
- Hazır ödül varsa "Al · +40" düğmesi.
- Üstte toplam puan ve "Pati Dükkânı'na git" kısayolu.

#### 5. Galeri
- 8 hazır piksel görsel, kodla çizilir; her biri 160×90, 2× gösterilir.
- Ton yumuşak (kullanıcı kararı); kan, yara, şiddet yok.
- **4 sokak hayvanı karesi:**
  1. Yağmurda karton kutuda bir kedi yavrusu (kutunun üstünde yırtık bir şemsiye).
  2. Boş mama kabının başında bekleyen köpek; arkada kapanmış bir kapı.
  3. Kış gecesi bir arabanın kaputunda ısınan iki kedi.
  4. "Hayvan giremez" tabelasının önünde oturan kedi.
- **4 selfie:**
  5. Kedi ve Bobby selfie (kedinin patisi kameraya uzanmış).
  6. Monitörün önünde, klavyenin üstünde uyuyan kedi.
  7. Ağzında kemikle Bobby.
  8. Pencerede ay ışığında ikisi.
- Altta "Fotoğraflarım": Kamera ile çekilenler.
- Tıklanan kare büyür; sol ve sağ okla gezilir.
- Başarım 12 (Fotoğrafçı) için 8 kare de açılıp bakılmış olmalı.

#### 6. Pati Dükkânı
- Kıyafet dükkânı; başarım puanı (`S.bp`) ile alınır. Bugünkü dükkânın aynısı, masaüstü penceresinde.
- Prestij Merkezi'ndeki dükkân girişi de aynen kalır.
- Dükkân daha açılmadıysa (`SHOPP` kuralı) simge kilitli.

#### 7. Posta
- Gelen kutusu; tarih ve konu listesi. Okunmamışlar kalın, simgede sarı nokta.
- Kaynaklar:
  - Kedinin hikâye mektupları: her prestijde 1; toplam 5.
    1. "Seni ilk gördüğüm gün" (kayıt başlangıcı)
    2. "Su kabı"
    3. "Bobby hakkında"
    4. "Mahalledeki kediler"
    5. "Bir gün herkes doyacak" (finalden önce)
  - Bobby'nin notları: Bobby ilk alınınca, kasası ilk boşalınca, 100. işleminde.
  - Coin ve katalog açılınca kısa "piyasa haberi". Yalnız metin; fiyata etkisi yok.
- Okundu bayrakları `S.ml79`.
- Metinlerin hepsi TR ve EN yazılır; ton sıcak ve kısa (en çok 5 cümle).

#### 8. Hava Durumu
- Odadaki pencerenin hava durumu (`wx73`) aynen:
  - durum adı (Açık, Yağmurlu, Fırtına…)
  - piksel simge
  - uydurma ama tutarlı sıcaklık
  - gün batımına ya da doğumuna kalan süre
  - sonraki durum tahmini
- Tıklayınca hava değişmez.

#### 9. Defter (İstatistik)
- Koşu başına:
  - süre
  - en iyi işlem (% ve $)
  - toplam kâr
  - tasfiye sayısı
  - sarı ve mavi yıldız
  - Bobby kârı, robot kârı
- Bütün oyun toplamı ve rekorlar (en hızlı koşu, en büyük tek kâr).
- Yeni alan `S.st79`. Yalnız sayılır, oyun mantığını etkilemez.

#### 10. Kamera
- Masanın canlı görüntüsü: kedi, Bobby, modem, lamba, mama kabı. Odadaki çizimler bir kanvasa kopyalanarak üretilir; dış kütüphane yok.
- Yakınlaştırma 1×–3×: kaydırıcı ya da iki parmak; sürükleyerek gezinme. Kedinin yüzüne kadar yaklaşılabilir.
- Deklanşör: kısa beyaz flaş (RM'de yok) + "çık" sesi. Fotoğraf galeriye eklenir.
- **Depolama:** Fotoğraflar ayrı localStorage anahtarı `trading-idle-foto` içinde, JPEG ya da PNG dataURL.
  - Boyut en çok 320×180.
  - En çok 12 fotoğraf; dolunca en eskisi silinir.
  - Ana kayıt (`trading-idle-save`) şişmez.
  - Erişim hatası (gizli mod) olursa uyarı verilir, oyun bozulmaz.

#### 11. Çöp Kutusu
- Her tıklamada farklı bir şaka; 20 şakanın hepsi bitmeden tekrar yok. Sıra kayıtta: `S.jk79` (karışık sıra + konum).
- Şaka kısa bir pencerede çıkar; kedi bazen yorum yapar.
- Şakalar gerçekten komik olmalı: oyunun kendisiyle, trading alışkanlıklarıyla, Bobby ile ve kediyle dalga geçen, kısa ve doğal Türkçe. İngilizceleri çeviri değil, İngilizcede de komik olacak şekilde uyarlama.
- Örnek ton (bunlar listeye girer, kalan 14'ü uygulayan yazar):
  1. "Boş. Tıpkı Bobby'nin portföyü gibi."
  2. "Silinenler: 1 adet 'bu sefer stop koyacağım' sözü."
  3. "İçinde 16 kat kaldıraçlı bir pişmanlık var. Dokunma, hâlâ sıcak."
  4. "Kedi buraya oturmak istiyor. Çünkü kutu."
  5. "Çöpü boşalttım. İçinden 'kesin uçar' diye aldığın Meteor çıktı."
  6. "Kaybettiğin paralar geri dönüştürülemez. Denedik."

#### 12. Not Defteri (Karar: kullanıcı "aklına gelenleri ekle" dedi)
- Kedinin oyun ipuçları; açılan özelliklere göre her seferinde rastgele bir ipucu.
- Örnekler:
  - "Wi-Fi'yi unutma, ping düşerse işlemler hızlanır."
  - "Bobby'nin kumbarasını boş bırakma."

## 7. Başarımlar: 16 tane, zor, elle alınır

### 7.1 Eskiler ve yeni yapı
- Eski başarım listesi (`ACH68`, başarım sayacı) kalkar; yerine `ACH79` (saf bölüm).
- Önceden kazanılmış puan (`S.bp`) korunur; kimse puan kaybetmez.
- Eski başarım verisi (`S.ach68`) silinmez; yalnız artık gösterilmez.
- Kayıt alanı: `S.ac79 = {id: {t: ulaşılan kademe, c: alınan kademe}}`.
- İlerleme sayaçları `S.ac79.n = {…}`.

### 7.2 Kademeler ve ödül
- 4 kademeli başarımlar: kademe başına 15 / 40 / 100 / 250 puan.
- 3 kademeliler: 25 / 80 / 200.
- Tek kademeli zor olanlar: 200–300.
- Bütün başarımların toplamı, Pati Dükkânı'ndaki bütün kıyafetlerin (`COS`, altın seri hariç) toplam fiyatının yaklaşık 1,2 katı olmalı. Uygulayan hesaplar; tutmuyorsa kademe ödüllerini orantılı ölçekler.

### 7.3 Alma akışı
- Kademe tamamlanınca alt bildirim çıkar ("Başarım hazır: Başarımlar'dan al") ve sarı noktalar yanar. Puan kendiliğinden eklenmez.
- Başarımlar uygulamasında "Al"a basınca:
  - puan sayacı 0,6 sn'de yukarı sayar
  - madalyon kısa bir parıltı yapar
  - ses çalar
- Bir kademe alınmadan bir sonrakine ulaşılırsa ikisi de ayrı ayrı alınır.

### 7.4 Hedef
- İlk koşu bitince 3–5 başarımın 1. kademesi doğal olarak tamamlanmış olmalı: Tüccar 1, Koleksiyoncu 1, Yol Arkadaşı 1, Mutfak Şefi 1, belki Yıldız Avcısı 1.
- Üst kademeler ve tek kademeliler gerçekten zor olmalı. Bu sim ve testçi ile ölçülür.

### 7.5 Liste

| # | Kimlik | Ad (EN) | Koşul | Kademeler |
|---|---|---|---|---|
| 1 | trd | Tüccar (Trader) | kârlı işlem (oyuncu) | 25 / 150 / 600 / 2000 |
| 2 | tim | Kusursuz Zamanlama (Perfect Timing) | tek işlemde kâr | %50 / %150 / %400 / %1000 |
| 3 | yld | Yıldız Avcısı (Star Hunter) | toplam sarı yıldız (bütün koşular, coin başına bir kez) | 5 / 10 / 15 / 20 |
| 4 | mav | Mavi Gökyüzü (Blue Sky) | bütün mavi yıldızları toplanmış katalog | 1 / 2 / 3 / 4 |
| 5 | kol | Koleksiyoncu (Collector) | açılan farklı coin | 5 / 10 / 15 / 20 |
| 6 | yol | Yol Arkadaşı (Companion) | prestij (4 = final) | 1 / 2 / 3 / 4 |
| 7 | sef | Mutfak Şefi (Head Chef) | kendi elinle açılan ikram (§9) | Su / Süt / Ton / Altın Mama |
| 8 | kmb | Bobby'nin Kumbarası (Bobby's Piggy Bank) | Bobby'ye toplam gönderim | $1K / $1B / $1T / $1Qi |
| 9 | cok | Çöküşten Önce (Before the Crash) | boss çöküşünden en fazla 1 sn önce kârla sat | 1 / 5 / 20 kez |
| 10 | rbt | Robot Ordusu (Robot Army) | 4 robotun aynı turda kârla kapanması | 1 / 10 / 50 kez |
| 11 | hiz | Hızlı Koşu (Speedrun) | koşu 2 < 60 dk · koşu 3 < 45 dk · final toplam oyun süresi < 4 sa | 3 kademe |
| 12 | fot | Fotoğrafçı (Photographer) | 8 fotoğraf çek + galerinin 8 karesini aç | 1 |
| 13 | tsf | Sıfır Tasfiye (Zero Liquidations) | bir koşuyu hiç tasfiye olmadan bitir (ikrama kadar) | 1 |
| 14 | klr | Kaldıraç Ustası (Leverage Master) | o coindeki en yüksek kaldıraçla art arda 5 kârlı işlem (aradaki zarar sayacı sıfırlar) | 1 |
| 15 | knt | Kesintisiz (Unbroken) | bir koşuyu hiç kademe ≥ 6 pingde işlem yapmadan bitir | 1 |
| 16 | dny | Dünyayı Doyur (Feed the World) | finalde dünya küresini %100 altına boya (§11) | 1 |

- Ödüller: 1–8 4 kademeli, 9–11 3 kademeli, 12–16 tek kademeli (200–300).
- Rakamlar ince ayarlanabilir; değişiklik karar günlüğüne yazılır.
- Kesintisiz için tanım: Koşu boyunca açılan her işlemin açılış anındaki kademe kaydedilir; ≥ 6 olan tek bir işlem başarımı o koşu için bozar.

## 8. Mağaza açılışında kedinin Volatilite eğitimi
**Tetik**
- Mağaza kâğıdı ilk kez tıklanıp panel açılınca (`openShopAnim` bittikten sonra). v66 Volatilite eğitiminden (`S.vt66`) önce çalışır.

**Akış** (bayrak `S.cv79`)
1. Ekran yarı saydam kararır (#0F1745, %55). Volatilite kartının çevresinde yuvarlak köşeli bir boşluk açılır (spot). Spotun kenarı yumuşak, ışık efekti yok.
2. Kedi masadan konuşur:
   > "Bak, bu Volatilite. Grafiği sakinleştirir. Hadi ilkini birlikte alalım." / "Look, this is Volatility. It calms the chart. Let's buy the first one together."
3. Kartın fiyat düğmesi hafifçe nabız atar. Oyuncu ona tıklar; başka yere tıklamak bir şey yapmaz. Kedi 6 sn sonra cümlesini bir kez tekrar eder.
4. **Para yetmezse** (`S.cash < fiyat`):
   - Kasadaki paranın tamamı çekilir (`S.cash = 0n`) ve yükseltme yine alınır.
   - Kartta görünen fiyat aynı kalır (ör. $6); "eksik" ya da indirim yazmaz.
   - Kedi: "Gerisi benden." / "I'll cover the rest."
5. Para yeterse normal fiyat düşülür.
6. Satın alınca spot kalkar. Kedi:
   > "İşte bu! Şimdi grafik daha yumuşak." / "There! The chart is smoother now."

   Ardından v66 eğitimi normal akar.

**Kenar durumu**
- Oyuncu sayfayı eğitim ortasında yenilerse, `S.cv79` yoksa eğitim baştan başlar. Alım olmuşsa (`cl ≥ 2`) eğitim atlanır.

## 9. İkram açma (her ikramın kendine özgü kapak açması)

### 9.1 Akış
1. İkram satın alınınca masaya düşer (bugünkü v69 akışı).
2. Oyuncu ikramı tutup 12 px'den fazla sürüklediği anda:
   - Kamera o noktaya yaklaşır.
   - İkram büyüyerek ekranın ortasına gelir (0,5 sn, yumuşak geçiş; ekranın yaklaşık %40'ı boyunda).
   - Arka plan kararır (%60) ve hafif bulanıklaşır.
   - Sürükleme bırakılır; odak tamamen ikramdadır.
3. Kapağı oyuncu açar (§9.2). Üstte tek satır ipucu: "Kapağı aç" / "Open the lid" ve hareketi gösteren küçük piksel el animasyonu. İpucu 3 sn hareketsiz kalınca çıkar.
4. Kapak açılınca 0,6 sn'lik ödül anı yaşanır, sonra kamera geri çekilir.
5. İkram artık serbestçe sürüklenir ve kaba dökülür (v69). Kabın dışına bırakılırsa masaya düşer; dökme yalnız kabın üstünde başlar.
6. Kapak açıldıktan sonra yenilense bile açık kalır (`S.op79`).
7. Başarım 7 (Mutfak Şefi) kapak açılınca sayılır.

### 9.2 Hareketler

**Taze Su (plastik şişe, mavi etiket)**
- Hareket: kapağın üstünde dairesel sürükleme, saat yönünün tersi.
- Toplam yaklaşık 1,5 tur (540°). Kapak çevrildikçe döner ve bir piksel yükselir.
- Ödül anı: 540°'de güvenlik halkası "çıt" diye kopar. Kapak yay çizerek fırlar ve masaya düşer. Şişenin ağzından küçük bir su sıçraması (6–8 damla).

**Süt (cam şişe, folyo kapak)**
- Hareket: folyonun kenarına basılı tut ve yukarı sürükle (en az 40 px).
- Folyo kenarından kabarır, katlanır.
- Ödül anı: eşikte "pop" sesi. Folyo kıvrılıp kenara düşer. Şişenin ağzından bir damla süt süzülür.

**Ton Balığı (konserve)**
- Hareket, iki adım:
  1. Halkaya dokun: halka 45° kalkar, "tık".
  2. Halkayı kapağın yayı boyunca geriye çek. Sürükleme yolu kapağın kenarını izler; yoldan çok saparsa kapak durur, geri dönünce devam eder.
- Kapak açılan kısmında kıvrılarak soyulur.
- Ödül anı: kapak tamamen ayrılır. Küçük bir buhar bulutu ve yağ parıltısı çıkar, kedi uzaktan "Mrrr?" der.

**Altın Mama (torba)**
- Hareket: üst köşedeki çentikten başlayarak yatay sürükleme ile yırt (soldan sağa, en az torba genişliğinin %80'i).
- Yırtık piksel piksel ilerler.
- Ödül anı: torbanın ağzı açılır. İçinden altın tanecikler taşar (12–20 tane), sıcak bir ışık çıkar. Bu final akışını başlatır (§11).

### 9.3 Telefon, klavye ve RM
- Telefonda bütün hareketler tek parmakla yapılır. Dokunma alanları en az 44 ekran px.
- Klavye: Enter "bir adım ilerlet" olarak çalışır. Su 3 basış, süt 2, ton 2, mama 3.
- Azaltılmış hareket (RM):
  - Yakınlaşma yerine 0,2 sn'lik solma.
  - Kapak tek dokunuşla açılır.
  - Sıçrama ve parçacıklar azaltılır.

### 9.4 Dökme
- Dökme ve kedinin içmesi bugünkü akıştır. Yalnız açılmış ikram dökülebilir.

## 10. Katalog kâğıtları: minimal, katlı kitap, el yazısı

**Kapsam**
- Masaya düşen bütün kâğıtlar: Katalog 1–4 kâğıdı ve Mağaza kâğıdı. Bu kâğıtların düşüş, süzülme ve sürükleme davranışı (v69 `paper69`, v76 `grab69`, v68 3B düşüş) aynen kalır; yalnız çizim değişir.

**Görünüm: kapalı küçük kitap / katlı broşür**
- Kalın kapak, en çok 3 renk düzlüğü + gölge, süs yok.
- Sol kenarda sırt: 4 px daha koyu şerit + ince sırt çizgisi.
- Ortada belli belirsiz kat izi; kapağın sağ alt köşesinde hafif kalkık köşe.
- Kapak rengi:
  - kataloğun kendi rengi (kobalt / bakır / lavanta / fuşya, `CATC`), doygun; soluk değil
  - Mağaza kâğıdı: krem #F3E6C8 kapak + lacivert sırt

**Başlık**
- Kapakta el yazısıyla:
  - Katalog: "Katalog 1"… / "Catalog 1"…
  - Mağaza: "Mağaza" / "Shop"
- Altına boss adı küçük el yazısıyla (ör. "Meteor").
- Yazı rengi koyu mürekkep (#1B1B2F), krem kapakta lacivert.
- Hafif eğim (−4°) ve doğal düzensizlik.

**Font**
- OFL lisanslı bir el yazısı fontunun (ör. Caveat ya da Kalam) yalnız gereken harfleri (TR + EN harfler, rakamlar, boşluk) alt küme olarak base64 gömülür.
- Ağ isteği yok.
- Lisans metni `docs/lisanslar/` altına yazılır.
- Alternatif: başlıkların SVG yolu olarak çizilmesi.

**Arka ışık**
- Kâğıdın arkasında sıcak, yumuşak bir hale:
  - tek renk #FFD58A
  - %22–35 opaklık
  - 24 px yayılma
  - 3 sn'lik yavaş nefes animasyonu
- Glow yasağının bilinçli istisnasıdır; yalnız bu kâğıtlarda.
- RM'de sabit %28.
- Kâğıt masaya oturduktan sonra hale %15'e iner.

## 11. Büyük final: dünyayı doyur

### 11.1 Başlangıç
- Altın Mama torbası yırtılınca (§9) ve kaba dökülünce bugünkü dökme sahnesi oynar. Ardından v78 sokağı (`#sk78`) zincirli biçimde genişler.
- Toplam süre yaklaşık 2–3 dk. Sağ altta "Atla" düğmesi her an var.
- Atla: dünya %100 sayılmaz; başarım 16 verilmez; doğrudan kapanış sahnesine (§11.4) geçilir.

### 11.2 Aşamalar

**1. Sokak (oynanır)**
- Tıklanan yere bizim evden mama fırlar (v78). Kedi ve köpekler gelir, yer, kalp çıkarır.
- **Zincir:** Doyan her hayvan 1 sn sonra kendi evine koşar. O evin pencere, kapı ve bacasından mama fışkırmaya başlar (bizim ev gibi), yeni hayvanlar çeker. Böylece mama evden eve yayılır.
- Aşama sonu: sokaktaki bütün evler fışkırıyorsa ya da 30 hayvan doyduysa.

**2. Mahalle**
- Kamera 1,5 sn'de yumuşakça geri çekilir (ölçek ½). Komşu sokaklar görünür.
- Tıklamalar artık büyük mama patlamalarıdır (yarıçap 3×). Fışkıran evlerden mama, kaldırımlardan akarak komşu sokakların evlerine ulaşır ve onları da "uyandırır".
- Aşama sonu: mahalledeki evlerin %80'i fışkırıyorsa.

**3. Şehir**
- Kamera daha geri (ölçek ¼). Çatılar, parklar, meydanlar.
- Mama nehirleri caddelerden akar. Tıklamalar meydanlarda altın fıskiyeler açar.
- Aşama sonu: şehir haritasının %85'i altın.

**4. Dünya**
- Kamera uzaya çıkar: 96×96 piksel dönen bir dünya küresi (okyanuslar lacivert, kıtalar yeşil).
- Altın lekeler kıtalara kendiliğinden yayılır. Oyuncunun her tıklaması tıklanan noktada yeni bir altın patlaması açar.
- Altın oranı üstte küçük bir halkayla gösterilir; sayı yok.
- Küre %100 altın olunca başarım 16 hazır olur (§7).

### 11.3 Sayaç
- Ekranın üstünde tek satır: "Beslenen: 1.284.903" / "Fed: 1,284,903".
- Sokakta birer birer artar. Mahallede onlar ve yüzlerce, şehirde binler ve milyonlar akar. Dünyada milyarlarda durur.
- Sayaç gösterim içindir; kayda yalnız son değer yazılır (`S.st79.fed`).

### 11.4 İkonik kapanış
1. Kamera dünyadan hızla bizim eve iner (1,5 sn). Ev, altın bir mama dağının altında kalmıştır; pencerelerden hâlâ tanecikler düşer.
2. Gün batımı ışığı (turuncu-mor gradyan, sade).
3. Kedi dağın tepesine tırmanır, bir tur döner, kıvrılıp uyur (piksel animasyon, 2 sn).
4. Bobby yanına gelip uzanır, kuyruğunu bir kez sallar.
5. Ortada tek satır, el yazısıyla (§10 fontu):
   > "Herkes doydu." / "Everyone is fed."
6. 3 sn sessizlik (müzik yavaşça susar). Ekran yavaşça kararır.
7. Bitiş kartı (bugünkü `#endt`) gelir. Masaya dönülünce madalya asılır (§5.4).

- Jenerik yok (kullanıcı istemedi).

### 11.5 Performans ve erişilebilirlik
- Parçacıklar bir havuzdan gelir, en çok 2000 tane.
- Telefonda en az 30 fps; düşerse parçacık sayısı kendiliğinden yarıya iner.
- RM:
  - kamera geçişleri solma olur
  - parçacıklar %25
  - küre dönmez (sabit)
- Final yenilenirse kaldığı aşamadan değil, kapanıştan devam eder (`S.done`).

## 12. Denge ve simülasyon

### 12.1 Kapsam
- Bu sürümün denge değişiklikleri tek paket sayılır (oturumda tek büyük denge değişikliği kuralı):
  - eşik ×1,5
  - genlik −%25
  - Wi-Fi (fiyat ve ping gecikmesi; haberin kalkması)
  - ayrı kasalar
- Önce yedek: `yedek/index.pre79.html`.

### 12.2 Sim güncellemesi (`araclar/denge/sim.js`)
**Eşik ve genlik**
- `UTHK79` ve `AMP79` saf bölümden okunur.
- v78 kuralı (`maxed`, `chk78`, `LEV78`) kalkar; eski eşik yolu varsayılan olur.

**Wi-Fi**
- 8 seviye, `WFM79` fiyatı ve §3.3 sırası.
- Ortalama oyuncu, seçtiği coinde açık d ≥ 5 (kademe ≥ 4) olunca Wi-Fi'yi öncelikli alır. Daha iyi oyuncu kademe ≥ 3'te alır.
- Ping gecikmesi: emirler tablodaki gecikmeyle dolar (fiyat o andan alınır). Donmada emir yok.
- Kademe 8 coinde işlem yok.

**Haber ve kasalar**
- Haber etkisi kaldırılır.
- Kasalar:
  - Ortalama oyuncu Bobby kasasında Bobby payının 5 katını tutar. Kasa bunun yarısına düşünce doldurur; 10 katını aşınca fazlasını çeker.
  - Robotlar için aynı politika.

### 12.3 Ölçüm ve rapor
- Çalıştırma: `node araclar/denge/sim.js index.html 8 v79 0,1,2,3 ortalama,iyi`.
- Kalibrasyon yok (kullanıcı "1,5 kat deneyelim" dedi).
- Kullanıcıya rapor:
  - koşu başına dakika ve toplam
  - en uzun 3 adım (duvar)
  - ilk koşuda tamamlanan başarım 1. kademeleri
- Toplam 8 saati geçerse ayrıca uyarılır, ama sayılar kullanıcı onayı olmadan değiştirilmez.

## 13. Kalkanlar (özet)
- Analiz adı, büyüteç simgesi ve kötü haber sistemi (yerine Wi-Fi).
- v78 "önceki coinin tüm seviyeleri" kuralı ve yazıları.
- Masadaki mini dükkân ve katlı başarım kâğıdı (`desk76`); yerine modem.
- Oda sağ üstündeki Ayarlar düğmesi; monitöre taşınır.
- Oda sağ üstündeki Prestij Merkezi düğmesi; yalnız basılı tutulan sıfırlama düğmesi kalır.
- Prestij düğmesinin altındaki ilerleme çizgisi; yerine içten dolan düğme.
- 30'dan fazla eski başarım; 16 yeni, puan korunur.
- Para kutusundaki yüzde ve "Önce X" yazıları; yerine ince çubuk.

## 14. Kayıt alanları (hepsi varsayılanla, sürüm 53 kalır)

| Alan | Varsayılan | Anlam |
|---|---|---|
| `bw` | 0n | Bobby kasası |
| `rw` | 0n | Otomasyon kasası |
| `wf79` | yok | Wi-Fi göçü yapıldı (an 0..3 → 0..8) |
| `wl79` | yok | kasa göçü yapıldı |
| `wt79` | yok | kedi Wi-Fi hata eğitimi gösterildi |
| `cv79` | yok | kedi Volatilite eğitimi bitti |
| `ac79` | {} | yeni başarımlar (t/c/n) |
| `ds79` | {} | masaüstü ve uygulama tanıtım bayrakları |
| `ml79` | {} | posta okundu bayrakları |
| `st79` | {} | istatistikler (Defter) |
| `jk79` | yok | çöp kutusu şaka sırası |
| `op79` | yok | açılmış ikram (kapak) |
| `med79` | yok | final madalyası |
| `set.pw` | yok (= açık) | monitör açık/kapalı |

- Fotoğraflar ayrı anahtar: `trading-idle-foto`.
- `newRun` korur: `ac79`, `ds79`, `ml79`, `st79`, `jk79`, `med79`, `wf79`, `wl79`, `wt79`, `cv79`.
- `newRun` sıfırlar: `bw = rw = 0n`, `op79`. Karar: kasalar koşudan koşuya taşınmaz; nakit gibi her koşu sıfırdan başlar.
- `resetAll` her şeyi siler, ama `trading-idle-foto` kullanıcı sorulmadan silinmez.

## 15. Test ve teslim

### 15.1 Smoke'a eklenecek kontroller
**v79a: Ekonomi**
- Eşik = v77 eşiği × 1,5; v78 kuralı yok.
- Genlik formülü: +%100 → +%75, çöküş −%90 → −%67,5. Yıldız eşiği ölçeği doğru; tasfiye aynı fonksiyonla.
- Wi-Fi:
  - 2. coin kartında 1. Wi-Fi "Sv 9", 3. coin 8. Wi-Fi "Sv 24"
  - koşu 1'de en çok 40
  - kartta ilerleme çubuğu ve nokta yok
- Ping kademesi: W = 8i iken yeni coin t = 5; d = 16 → t = 8.
- Kademe 4'te emir 0,15 sn geç dolar (fiyat o andan).
- Kademe 8:
  - coin açma parasız ve başarısız, hata penceresi
  - açık coinde Başla, Al ve Sat çalışmaz, yükseltme alınır
- Bobby ve robot etkilenmez.
- Alım sırası (V1 → W1–3 → V2 → W4–6 → V3 → W7–8); boss yalnız Wi-Fi.
- Eski kayıt: an 3 → 8, ikinci yüklemede değişmez.
- Ping yazısı yürür, ortalama kademe değerinin ±%10'unda kalır.
- Modem görünümü 4 Wi-Fi'de bir değişir (W 0, 4, 8, 40, 159 → görünüm 0, 1, 2, 10, 39).

**v79b: Kasalar**
- Bobby boş kasada işlem açmaz ve uyarır; dolunca devam eder.
- Aktarım BigInt doğru (%10, %25, %50, Hepsi, elle); kasadan fazlası girilemez.
- Eski kayıt kasa göçü bir kez.
- Para kutusu 1 / 2 / 3 satır, dikey ortalı.
- İnce çubuk var; yüzde ve sayı yok.

**v79c: Monitör ve masaüstü**
- Açma kapama: yeşil / kırmızı; kapalıyken işlem yok; tur sırasında kapanmaz.
- Ayarlar monitörde, ping solunda.
- Prestij düğmesi:
  - kısa tık → kırmızı "Basılı tut", hiçbir şey olmaz
  - 1,2 sn basılı → içten dolum → onay penceresi; Pati düğmede ve pencerede aynı
  - Pati ≤ ikram Pati'sinin %50'si
  - masaüstünde prestij yolu yok
- Masaüstü:
  - 12 uygulama açılır, geri ve Esc masaüstüne döner
  - coin kartına tıklayınca Trading o coinle açılır
  - sarı noktalar: Başarımlar, geri düğmesi, Posta
  - kilitli uygulamalar kilitli
  - çöp kutusu 20 farklı şaka, tekrar yok
  - kamera fotoğrafı ayrı anahtarda, en çok 12, en çok 320×180

**v79d: Başarımlar**
- 16 adet; ödül elle alınır; eski puan korunur.
- Toplam ödül ≈ 1,2 × dükkân toplamı.
- Sim'de ilk koşuda 3–5 tanesinin 1. kademesi.

**v79e: Eğitim, ikram, katalog**
- Kedi eğitimi spotu.
- Para yetmezse: kasa 0, yükseltme alınmış, kartta görünen fiyat aynı.
- İkram açma: dört farklı hareket; klavye adımları; RM tek dokunuş; açılmadan dökülmez.
- Katalog kâğıdı:
  - el yazısı başlık gömülü (ağ isteği yok)
  - hale var, RM'de sabit
  - kâğıt sürüklenir

**v79f: Final**
- Zincir: doyan hayvan evini fışkırtır.
- 4 aşama sırayla; sayaç artar.
- Küre %100 → başarım hazır.
- Atla → kapanış; başarım verilmez.
- Kapanış sahnesi ve "Herkes doydu."; madalya asılır.
- Telefonda ≥ 30 fps.

**Genel**
- v53 eski kayıt açılır; §14 alanları varsayılanla gelir.
- TR/EN ve telefon yatayında (844×390, 667×375) taşma yok.
- Konsol temiz.

### 15.2 Belgeler ve ekranlar
- `BUILD = 'v79 · …'`
- `CLAUDE.md` v79 satırı + test sayısı.
- Kod haritası, karar günlüğü, `docs/tasarim/v79-tasarim.md`.
- Ekranlar (`docs/tasarim/v79-ekran/`):
  - masa ve telefon, TR ve EN
  - masaüstü
  - her uygulama
  - modemin 4 gövdesi
  - ping kademeleri (göstergesi)
  - dört ikram açma
  - katalog kâğıdı
  - prestij onayı
  - final aşamaları ve kapanış
- Kullanıcıya: Türkçe kısa rapor + sim tablosu + ekranlar.

---

## 16. Öz denetim (yazar tarafından yapıldı, 2026-12-16)
Bu belge yazıldıktan sonra baştan sona okunup aşağıdaki sorular soruldu. Bulunan sorunlar belgede düzeltildi.

1. **Wi-Fi seviye sayısı kullanıcının son sözüyle aynı mı?**
   - Evet: 8/coin, Sv 8i+1…8i+8, 20 coin → 160, koşu başına 40/80/120/160.
   - Önceki taslaktaki "3/coin, en çok 60" tamamen çıkarıldı.
2. **8. seviye 1. coini 4 ms ile çalıştırıyor mu?** R_0 = 8, W = 8 → d = 0 → t = 1 → 4 ms. 16 → 2. coin, 24 → 3. coin de aynı şekilde tutuyor.
3. **"Güzel oran" yeni coini oynanmaz yapıyor mu?**
   - İlk taslakta d = 8 doğrudan kademe 8 olurdu ve her yeni coin kilitli başlardı.
   - Düzeltme: `t = 1 + ceil(d/2)`. Yeni coin 83 ms ile başlar; 8 seviyeyi tamamen ihmal etmek (d ≥ 13) bağlantıyı koparır.
4. **Kademe 8 kilidi her zaman çözülebilir mi?**
   - W ortak toplam olduğu için önceki coinlerde Wi-Fi alınabilir.
   - Açık coinde kademe 8 olsa bile Yükseltmeler alınabilir.
   - Açılmamış coin zaten W'yi artırmaz; oyuncu önceki coinleri yükseltir.
   - Kilitlenme yolu yok.
5. **Yükseltme kartında çubuk var mı?** Hayır; yalnız "Sv n" (kullanıcı). Sol coin kartındaki nokta grubu da Wi-Fi için kaldırıldı.
6. **Kademe adları oyuncuya görünüyor mu?** Hayır. Yalnız ms sayısı, çubuk simgesi, modem LED'i ve kedinin genel cümleleri var.
7. **Volatilite sırası 8 seviyeyle tutarlı mı?** V1 → W1–3 → V2 → W4–6 → V3 → W7–8. Boss'ta V yok. Kestirme ile `an = 8`.
8. **Eski kayıt bozuluyor mu?**
   - `S.an` korunuyor, 0..3 → 0..8 göçü bayraklı.
   - Yeni alanların hepsi varsayılanlı; sürüm 53; fotoğraf ayrı anahtarda.
9. **Para kuralı:** Bütün aktarımlar ve kedi eğitimindeki "kasanın tamamı" BigInt. Ping gecikmesi yalnız doluş fiyatını değiştiriyor; `calculateTradeResult` aynı.
10. **Kullanıcının "hayır" dediği şeyler belgeye sızmış mı?** Kontrol edildi:
    - jenerik yok (A3)
    - altın kıyafet ödülü yok, yalnız madalya (A4)
    - müzik uygulaması yok (A12)
    - duvar kâğıdı teması yok (A16)
    - Bobby faizi yok (A19)
    - robotlar ana kasayla değil, ayrı kasayla (A20h + kullanıcı ek isteği)
11. **Kullanıcının istediği ama ilk taslakta eksik kalanlar eklendi mi?**
    - Geri düğmesinde sarı nokta (§6.1)
    - Prestij Pati'sinin hem düğmede hem pencerede yazması (§5.3)
    - Ayarların küçülerek monitöre taşınması (§5.2)
    - Wi-Fi hatasında kedinin öğretmesi (§3.7)
    - Para kutusunda satırların dikey ortalı olması (§4.5)
12. **Çakışan istekler:**
    - "Glow yok" kuralı ile kâğıt arka ışığı: kullanıcı izniyle tek istisna, sınırları yazıldı.
    - "Prestij masaüstünden açılmasın" ile "dükkân masaüstüne gelsin": dükkân geldi, prestij yolu yok.
13. **Belirsiz kalan ve Karar olarak çözülenler:**
    - ping formülü
    - modem görünüm bileşenleri
    - Wi-Fi fiyat oranları
    - Bobby ve robotun ping'den etkilenmemesi
    - kasaların prestijde sıfırlanması
    - 12. uygulama (Not Defteri)
    - başarım rakamları

    Hepsi uygulayanın değiştirebileceği, gerekçesini yazacağı noktalar olarak işaretlendi.
14. **Denge riski:** Eşik ×1,5 + genlik −%25 + gecikme birlikte oyunu belirgin uzatır. Kalibrasyon yasak; ölç ve raporla. 8 saat eşiği uyarı için.
15. **İkinci okuma düzeltmeleri:**
    - §14'te kasaların hem korunduğu hem sıfırlandığı yazıyordu; tek karar: `newRun` sıfırlar.
    - §6.2'de masaüstü zemini için çelişkili renk tarifi vardı; düzeltildi.
16. **Kodla tutarlılık:**
    - `AMAX` 18 yerde kullanılıyor ve `c.ac` 3 elemanlı; ikisinin de 8'e geçmesi gerektiği yazıldı (§3.1).
    - `desk76`, `restart76`, `rp77`, `openShopAnim`, `sk78`, `paper69`, `grab69` mevcut adlarla anıldı.
