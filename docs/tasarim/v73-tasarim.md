# v73 — Gümüş metal, sağda mağaza, hava durumlu pencere, pahalı yükseltmeler

Şartname: `docs/v73-prompt.md`. Ekranlar: `docs/tasarim/v73-ekran/`. Kod: `<style id="v73">` + "v73 BAŞLA … v73 SON" JS bloğu (`index.html`), kedi `catGrid3` içinde "v73" yorumları.

## Ne değişti (kullanıcı maddeleri)
| # | İstek | Uygulama |
|---|---|---|
| 1 | Bilgisayar koyu gümüş #9A9A9A | `--m73-case`, `--mon-face-*` sabit gri; tema rengi kasayı artık değiştirmez |
| 2 | Mağaza sağda, Yükseltmelerle birlikte; sol sekme kalkar | `lay73()`: `#right` Yükseltmeler panelinin altına, pencerenin üstüne kadar; `#tabs68` gizli, `G.tab68` hep `coins`; solda tıklanmaz "Coinler" yazısı (`#ch73`) |
| 3 | Yükseltme fiyatları artar (Analiz, Volatilite > Kaldıraç) | Analiz ×3 (`ANM` 45/120/300), Volatilite ×2,5 (`VLM` 100/250/625), Kaldıraç ×1,5 (`LVK73`, `levC`) |
| 4 | Analiz simgesi yalnız büyüteç, simgeler küçük | `SVG68.lens` daire + sap; kart 78→64, simge kutusu 52→42, simge 32→24, coin yuvası 46→40 |
| 5 | Kedi pofuduk, kıvırcık | Tırtıklı dış kenar, gövde/göğüste "c" bukleler, kafada kabarık kenar + perçem, kalın kuyruk + püskül. Yalnız `KEDI_PALET` renkleri; forma/Bornoz varken bukle çizilmez |
| 6 | Bobby altında Aç/Tok yazısı yok | `#pac` gizli |
| 7 | Besleme süresi düz çizgi | `#dbar.ln73`: 4 birim çizgi, `--p73` doğrusal (eski bölmeli ve yavaşlayan dolum yerine) |
| 8 | Pencere sağa, kedinin arkasına, mağazaya değmez | Masaüstü {x 1394, y 612, 194×158}; telefonda sağ kenara göre (`stage genişliği − 288`, y 674, 258×96) |
| 9–10 | Paneller tek parça gümüş metal, oyuklar #2E3D49, yazı/coin #FFE1AD, coin kartı #57636D; mağaza, para kutusu, monitör düğmeleri de | Sol levha bakiye kutusunu da kapsar; bakiye, katalog başlığı, liste, Yükseltmeler başlığı, mağaza listesi oyukta; monitör sarı düğmeleri koyu metal + krem yazı |
| 11 | Pencerede 5 dk'da bir hava durumu; gün batımı; nadiren fırtına | Kanvas `.wx73`; 9 durum (gündüz/akşam/gece × açık/yağmurlu/karlı), saat dilimi 15 dk'da bir döner; gündüz→akşam 20 sn gün batımı; fırtına ~%6, şimşek + uçan ağaç/araba. RM'de parçacık yok, saniyede 1 kare |
| 12 | Prestij Merkezi aynı 3 renk metal; dallar tek kutu; simge kutuları krem; Ayna kalkar | `.k1map` tek gümüş kutu, dal başlıkları oyukta, düğüm kutusu #FFE1AD, simge dal rengi (#2E3D49 / #57636D); Pati Dükkânı aynı; `mirrorHTML` boş, `data-try` yok |
| 13 | Forma alınca görsel bozuluyor/büyüyor | Sahip olunan forma kartındaki `img{width:48%}` kuralı resmi 224×144'e geriyordu; `width:auto` ile düzeldi |
| 14 | Hakeme tıklayınca "Sarı-Kırmızı takım penaltı kazandı" | `refPen73()`: sarı kart hareketi + balon (2,5 sn), klavyeyle de açılır; EN "Yellow-Red team won a penalty!" |

## Renk belirteçleri
| Belirteç | Değer | Kullanım |
|---|---|---|
| `--m73-case` | #9A9A9A | monitör kasası |
| `--m73-plate` | #ABB1BB | panel levhası (kullanıcı "#ABB1B" yazdı; #ABB1BB varsayıldı) |
| `--m73-well` | #2E3D49 | içe basık oyuklar |
| `--m73-card` | #57636D | coin/mağaza/yükseltme kartları |
| `--m73-ink` | #FFE1AD | yazı, coin ikonları, düğüm kutuları |

Kontrast: krem yazı oyukta 8,8:1; kartta 3,68:1. Bu, kullanıcının verdiği renk çiftinden gelir. Kart yazıları kalın olduğundan smoke eşiği 3:1.

## Denge (sim, 8 tohum)
| Oyuncu | Önce (dk) | v73 (dk) | Fark |
|---|---|---|---|
| ortalama (4 koşu) | 47,0 + 56,1 + 83,7 + 103,1 = 289,9 | 57,1 + 70,7 + 91,7 + 110,6 = 330,1 | +%13,9 |
| iyi (4 koşu) | 22,9 + 28,5 + 39,5 + 39,1 = 130,0 | 29,4 + 29,5 + 39,8 + 41,5 = 140,2 | +%7,8 |
Hedef "en fazla +%20" tuttu; eşik kalibrasyonu gerekmedi.

## Telefon
Yükseltme kartı 92→80, pencere alçaldı (96 yüksek), mağaza paneline bir kart sığar ve kayar. 667 genişlikte sahne 1601 olduğundan pencere sağ kenara göre konumlanır (oda anahtarına sahne genişliği eklendi).

## Sapmalar / notlar
- Katalog tepsilerinin ayrı renkli levhaları ve vidaları kalktı (tek parça levha isteği); her katalog kendi `--kt-acc` vurgusunu korur.
- Tema rengi artık yalnız düğmelerde/kartlarda değil; kasa ve paneller sabit gümüş. Oda rengi aynı.
- Kayıt değişmedi (v53, yeni alan yok). Hava durumu gerçek saate bağlı, kaydedilmez.

## Test
Smoke "3s) v73" (9 kontrol) + uyarlanan v65/v68/v71/v71b/v72 kontrolleri.
