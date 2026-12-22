# v100 — Final: sel, uçaklar, yer adları, albüm

Kaynak: `docs/g1/2026-12-22c.md`. Kapsam: Altın Mama kaba döküldükten son ekrana kadar. Fiyat, Pati, eşik, `FINAL` sayacı ve aşama bitiş koşulları (F86) değişmez.

## a1 — en sade hali
1. Mama dağı yok olmaz: pencereye akar, kedi ile Bobby arkasından atlar.
2. Oyuncu durursa paket odada kendisi gezer.
3. Sokakta bizimkiler kapıda, tanıştığın komşular çatıda.
4. İstanbul'da martılar imleci izler.
5. Semtler, şehirler, kıtalar doyunca adları yanar ve bir nota çalar.
6. Dünyada uçaklar aç kıtalara mama taşır; dokunduğun yer sıradaki hedef olur.
7. Her aşamanın sonunda bir fotoğraf köşeye düşer. Aile fotoğrafını oyuncu çeker.
8. Son ekranda albüm durur ve indirilebilir. Jenerikte fotoğraflar ve komşular geçer.
9. Yarıda kalan final kaldığı aşamadan sürer.
10. Kusurlar: telefon balkonu, okunmayan yazı, telefon noktaları, finalde çıkan ipuçları, köşeli lekeler, yavaş oda.

### a1 değerlendirmesi
- 7 ile "…doydu!" levhası aynı saniyeye düşüyor → fotoğraf levhanın altından köşeye uçar, levha yeri değişmez.
- 6 "dokunma ekstra vermez" kuralıyla çelişebilir → dokunma yalnız sıradaki uçağın hedefini seçer; uçak aralığı aynı kalır.
- 9 eski kuralı (yenile → son ekran) değiştirir; yalnız 1–5. aşamada geçerli. Kapanış (6) ve bitmiş oyun son ekrana gider.
- RM: sel, uçuş, flaş ve atlama yok; sonuçları doğrudan görünür.

## a2 — koda bağ, ölçü, kabul
| # | Yer | Şimdi → yeni | Kabul |
|---|---|---|---|
| 1 | `win83`, `playFinal` döngüsü | `#fx` 0,9 sn'de 0,35 sn'de söner → `FX.win` ile 0,25–1,65 sn arası `hm` zemine iner, taneler pencereye uçar; yakınlaşma 1,15 → 1,6 sn'de | sel ortasında yükseklik başlangıcın %20–80'i; sonunda < %5; en çok 3,4 sn'de sokak |
| 2 | `playFinal` `sack` | sabit → 2,5 sn durunca `x = bx − ,62W·(1−cos)/2`, tur 18 sn | 20 sn'de sol yarıda da mama var; imleç oynayınca paket imleçte |
| 3 | `scene1`, `tap` | — → `cast100` kapının iki yanı 2×, çatıda en çok 12 komşu | kapıda 2, çatıda tanışılan kadar; dokununca `pet` artar, `grains` artmaz |
| 4 | `scene3` | — → 9 martı (RM 3) | imleç sonrası 3 sn'de sürü ortası imlece ≤ 60 px |
| 5 | aşama 3/4/5 10 Hz | — → `PL100` | aşama bitmeden en az yarısı yanar; başlıkta "Semt n/m" |
| 6 | aşama 5 | yardım 20. sn'de → 2. sn'den başlayıp 1,3 sn'de bir uçak | dokunmadan `frac5` hiçbir 5 sn'lik dilimde durmaz; aşama 5 ≤ 32 sn |
| 7 | `done86`, `startClose` | — → `shot100` | 4 + 1 fotoğraf |
| 8 | `end87`, `crHTML81` | — → `.al100`, `Albümü indir` | taşma yok; indirilen PNG 5 fotoğraflı |
| 9 | `playFinal`, `fn81Start` | `S.done=1` → `sk78Start` aynı aşama | `S.fin81=4` ile yenile → aşama 4, sayaç ≥ 16 Mn |
| 10 | `spGeo` | `h.y+97` → kapının üstündeki katın pencere altı + 2 | telefonda balkon evin içinde (`BY` ≤ cephe altı) |
| 11 | `photo84`, `.ht79f` | üst karartma → altta krem şerit `H·,15`, lacivert el yazısı | kontrast ≥ 7:1; şerit dışına taşmaz |
| 12 | `go(3)` | 4200 → `4200·min(1, W·H/360000)`, en az 900 | telefon 963, masa 4200 |
| 13 | `catSay66` | çıkar → `fin100()` iken çıkmaz | finalde balon 0 |
| 14 | aşama 4 büyüme/boya | 4 komşu, 2 renk → çapraz ×,7, alçak frekanslı hız, 4 renk | lekenin köşegen/eksen oranı ≥ ,8 (şimdi ,71) |
| 15 | `fea87`, `go(5)` | düz kenar → piksel çözülme + 9 adım dışa taşma | gözle: dikdörtgen kenar yok |
| 16 | `up()` | her kare yeni tuval → anahtar önbelleği | odada kare işi ≥ %30 azalır |

Tuzaklar: `HS=querySelector('span')` sayaçtır (yeni öğe `<u>`); `.end/.num` sınıfı yok; `hold`, `S.over` sonrası `S.done`; `window.__nb83` eski balonu kapatır; `#fx` sahne dışında, `#rot` ile aynı ölçekte değil.

## a3 — tam şartname
### 1. Mama seli
- `win83` düz kipte (RM/dikey) eskisi gibi. Değilse `FX.win={x,y,t0}` (cam merkezi, ekran pikseli) kurulur; "Hadi dışarı bakalım!" balonu aynen.
- `playFinal` döngüsü `FX.win` varken: `k = clamp((now−t0−250)/1400)`, `e = k²(3−2k)`. Her sütunun yüksekliği `hm = hm0 + (floorY − hm0)·e`; `PC`'de o sütunun üstü silinir. Paket çizilmez, yeni tane yok.
- Her karede sütunlardan en çok 40 tane pencereye doğar: 0,45–0,7 sn'lik yay (tepe 60–140 px), cama varınca 0,1 sn'de kaybolur; toplam ≤ 900.
- Sokak hayvanları zeminle iner. Kedi `k` ,25 → ,75, Bobby ,45 → ,95 arasında pencereye yayla atlar, varışta ölçek 0,35 ve kaybolur.
- 1,35. sn'de `#fx` ,3 sn'de söner; yakınlaşma 1,6. sn'de. `sfx` yumuşak gürültü (`zoom`).
### 2. Gezen paket
- Son imleç hareketinden (veya taşmadan) 2,5 sn sonra paket `sx` hedefine üstel yaklaşır (3/sn); `y = max(.14H, …)`. Hareket olursa aynı karede imlece döner.
### 3. Sokağın yüzleri
- Kedi `door.x−22`, Bobby `door.x+6` (2×, oturur), aşama başından 0,8 / 1,1 sn sonra zıplayarak gelir.
- Komşular `rt` çizgisinde, evimizin iki yanına sırayla, 15 px arayla, 1,4 sn'den başlayıp 0,18 sn arayla konar.
- Dokunma: 12 px içindeki yüz veya sokak hayvanı → 0,4 sn zıplama, kalp, ses, `pet++`. Mama akışı değişmez. Kapanışta da kalabalığa, kedi ve Bobby'ye dokunulur; dokunmak artık jeneriğe atlatmaz (Atla atlar).
### 4. Martılar
- 9 kuş, basit yay kuvveti: hedef imleç (canlıysa) ya da ilk vapur; her biri 10–26 px yarıçapta döner; hız sınırı 90 px/sn.
### 5. Yer adları
- İstanbul: Beşiktaş, Üsküdar, Kadıköy, Fatih, Eyüp, Sarıyer, Beykoz, Ümraniye, Bakırköy. Avrupa: İzmir, Ankara, Atina, Sofya, Roma, Tunus, Bükreş, Viyana, Kiev, Varşova, Berlin, Paris, Londra, Madrid. Dünya: Afrika, Asya, Avrupa, Kuzey Amerika, Güney Amerika, Okyanusya.
- Harita dışında, kenara 5%'ten yakın, denizde (6 hücre içinde kara yok) ya da başka etikete çarpan yer konmaz.
- Bekleyen: 5 px krem nokta + küçük beyaz ad, lacivert plaka %55. Doyan: altın plaka, lacivert ad, 0,3 sn büyüyüp oturur, nota (Do pentatonik, her yerde bir üst basamak, en çok 10). Telefonda ad 11 px, yalnız sığanlar.
- Kıtalar yalnız doyunca görünür (kürede döner; arkaya geçince gizli). Kıta eşiği %97; Antarktika sayılmaz.
- Başlık: "Semt 3/8", "Şehir 5/12", "Kıta 2/6". Hepsi yanarsa üçlü nota.
### 6. Uçaklar
- 2. sn'den başlar, 1,3 sn'de bir (RM 2,2). Hedef: 40 rastgele aç kara hücresinden İstanbul'a en uzak olan %60, rastgele %40; oyuncu dokunduysa o nokta (kara değilse 12 hücre içindeki en yakın kara).
- Büyük çember yolu, süre 1,5–2,6 sn, yükseklik `1+.16·sin(πu)`. Uçak 7×5 px krem gövde + mor kuyruk; altın noktalı iz 0,9 sn yaşar; kürenin arkasında çizilmez.
- Varınca `g5burst(c,5)` + küçük halka + `blup`. RM: yol yok, varış var.
- Başlık metni: "Bütün dünya doyuyor · dokun: uçak gönder".
### 7. Albüm ve deklanşör
- `shot100(n)`: sahne tuvali (HUD'suz) 384×216'ya ortadan kırpılıp JPEG 0,85. Anahtar `trading-idle-album` (yalnız fotoğraf; ana kayda girmez), yazılamazsa oturumda kalır.
- Sol altta 4 küçük krem çerçeve (`96×54`, telefon `60×34`); fotoğraf ekran ortasından yerine 0,6 sn'de uçar, deklanşör sesi.
- Kapanış: krem geçişten sonra çerçevesiz canlı kare + 4 vizör köşesi + "Dokun: aile fotoğrafını çek". Dokunma/boşluk tuşu ya da 3,2. sn → 0,3 sn beyaz (RM yok), fotoğraf çerçevelenir, şeritte "Tüm sokak hayvanları doydu.". Balkon 6,5. sn (değişmez).
- `resetAll` albümü siler; Yeni Oyun+ korur; yeni final üstüne yazar.
### 8. Son ekran ve jenerik
- `.al100`: 5 küçük fotoğraf, hafif açılı, altında el yazısı ad. "Albümü indir": 1600×1000 krem PNG (başlık, 5 fotoğraf, beslenen, süre). Dokunmatikte paylaşım varsa paylaş, yoksa indir. Fotoğraf yoksa bölüm ve düğme yok.
- Jenerik: boş `CREDITS81` bölümü gizli; fotoğraflar bölümlerin arasına dağılır; komşu varsa "Konuk oyuncular".
### 9. Devam
- `playFinal`: `S.over && !S.done && fin81 1..5` → `FN81.from=fin81`, `sk78Start(false)`. Sayaç başlangıcı 1:0, 3:126, 4:1,1e7, 5:1,41e8.
### 10. Test (`window.fn81` ekleri)
`cast, pet, gulls, places, planes, album, resume, balcony, flood`. Smoke bloğu "v100": masa + telefon + RM.
### Sıra
Oda (1, 2, 13, 16) → sokak (3) → İstanbul (4, 5, 12) → Avrupa (14, 15) → dünya (6) → fotoğraf (7) → kapanış (10, 11) → son ekran/jenerik (8) → devam (9) → smoke → belgeler → yayın.

## Uygulama sonucu (ölçüldü)
- Mama seli: pencereden sokağa masa ~3,4 sn, telefon ~2,9 sn (v99 ~2,4).
- Dünya hiç durmuyor: her 0,7 sn'lik ölçümde altın artıyor; dokunmadan ~27 sn. Uçak ~18.
- Kare hızı v99 ile aynı (sokak 36, dünya 36–38, jenerik 38 kare/sn; test makinesi). Oda için kare işi ayrıca ölçülmedi.
- Son ekranda taşma 0–2 px (telefon). Konsol hatası 0.
- Değişen kararlar: martı hız sınırı 140 px/sn, kıta eşiği %92 (%97'de adlar hep en sonda birden yanıyordu), fotoğraf levhadan 0,55 sn sonra (harita altınla dolunca), telefonda dünya halkası kürenin yanında, vizör yazı şeridine girmiyor, uçakların hedefi 12 aç hücreden en uzağı (%60) ya da rastgele (%40).
- Sayılara dokunulmadı: fiyat, Pati, eşik, `FINAL`, `F86` aynı. Dünyanın dolma hızı uçaklar yüzünden arttı (53 sn'lik oda ve diğer aşama süreleri aynı).
- Ekranlar: `docs/tasarim/v100-ekran/`.
