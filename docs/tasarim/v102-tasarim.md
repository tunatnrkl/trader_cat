# v102 — Final: ince pikselli yeni sahneler, yazısız akış

Kullanıcı (12-22):
- "kendini değerlendir ve animasyon olarak kusursuz hale getir … jenerik yazısı gelsin, tıklayarak jenerik açılmasın ve balkon konuşması kalksın"
- "evden dışarıya çıkarken mamalar pencereden dışarı uçmaya başlıyor o saçma olmuş, şehir ve ülke isimleri yazmasın, üstte gereksiz yazılar yazmasın, sol altta fotolar olmasın, sadece animasyonları iyileştir, daha yüksek çözünürlüklü pixel art yapabilirsin"
- "ilk mahalle yapısı da illa şu an olduğu gibi olmak zorunda değil"

Kapsam yalnız final. Fiyat, Pati, eşik, `FINAL` ve `F86` sayıları aynı. Ekranlar: `v102-ekran/`.

## Kalkanlar
| Ne | Yerine |
|---|---|
| Pencereden akan mama seli (`FX.win`) | Dağ odada kalır; dağ, kedi ve Bobby odayla birlikte büyür ve söner (`#fx`) |
| Üst sayaç, "…doydu!" levhası, ipuçları, başarım bildirimleri | Yazı yok; ekranda yalnız "Atla" |
| Semt, şehir, kıta adları (`pl100`) | Yok |
| Sol alttaki albüm küçük resimleri, vizör | Yok; son ekranda "Albümü indir" kalır |
| Balkon sahnesi | Akşam meydanı, çatıda kedi ile Bobby |
| Jenerik düğmesi | Jenerik kendiliğinden, sahnenin üstünden akar; bitince son ekran gelir |

## İnce piksel
Mantıksal ölçü aynı kaldı, tuvaller iki kat sık (`Q102=2`). `cnvQ`, `ctxQ`, `lw102/lh102`; `drawImage` tuvalin `.q` değerini kendisi hesaba katar. Telefonda ekran yoğunluğuna göre `fit102`.

## Akış
| An | Ne oluyor |
|---|---|
| Pencere | Kamera pencereye girer; camda sokağın ilk karesi görünür (`view102`), geçişte kesme yok |
| Meydan (yeni) | Taş döşeli meydan, bizim mor çatılı ev ortada, renkli evler, bakkal, çeşme, simit arabası, ağaç; arkada Boğaz ve köprü |
| Meydan → İstanbul | Cephe yatar, çatılar açılır, şehir haritasına bağlanır |
| İstanbul → Avrupa → Dünya | Kesintisiz uzaklaşma; kenarlar taneli çözülür |
| Eve dalış | Dünyadan meydana tek hareket |
| Aile fotoğrafı | Hayvanlar toplanır, çerçeve açılır: "Tüm sokak hayvanları doydu." |
| Gece | Hava kararır, kamera çatıya çıkar, ışıklar yanar; jenerik bu manzaranın üstünden akar |

## Başarım (kare aralığı ms: ortanca / %95 / en uzun; ekran kartı olmayan makine)
| Bölüm | v101 masaüstü | v102 masaüstü | v102 telefon |
|---|---|---|---|
| Sokak | 33/33/50 | 17/33/33 | 17/17/17 |
| Sokak → İstanbul | 33/67/67 | 33/50/67 | 17/17/33 |
| İstanbul → Avrupa | 33/50/67 | 33/67/83 | 17/33/33 |
| Avrupa → Dünya | 33/50/67 | 33/67/83 | 17/17/33 |
| Dünya | 33/33/50 | 17/33/50 | 17/17/17 |
| Eve dalış | 50/67/83 | 33/67/100 | 17/17/33 |

Geçişlerin en uzun karesi masaüstünde biraz arttı (dört kat piksel); ortancalar aynı ya da daha iyi.
Küçülmüş katman yarı/çeyrek boyda maskelenir (`masked(c,s,z)`); küre tabloları odada hazırlanır (`T.K`).

## Kaynak düzeni
v102 kodu "v102 BAŞLA … v102 SON" bloğunda. Eski final işlevleri (street81, mahalle83, photo84, eu85, balkon, yer adları, albüm şeridi) silindi.
