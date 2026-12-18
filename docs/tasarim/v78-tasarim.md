# v78 tasarım notu (2026-12-15)

Kullanıcı isteği (özet): "500 jeton" düğümü = Kestirme (Sv 1 100, Sv 2 ~500 Pati); yükseltme sırası önce Volatilite ($6) → Analiz ($8) → Volatilite ($20) → Analiz ($30);
mağaza kâğıdı düşüp tıklanmadan Yükseltmeler de görünmesin, otomasyon için ayrı katalog düşmesin; mobil ve masa ayrıntıları, daha güçlü animasyonlar;
final: altın mama dökülür, sonra oynanabilir piksel kuş bakışı sokak (sokak hayvanlarını besle, bizim ev dolar, pencerelerden mama fışkırır);
coin kutuları baştan (gümüş + siyah içe basık kalır, katalog rengi), içe basık daha derin; 1. coinin tüm seviyeleri alınmadan 2. coin açılmaz, seviye barı kalkar;
grafik sert harekette titremesin, çizgi piksel piksel olmasın.

## Uygulama
| İstek | Çözüm |
|---|---|
| Kestirme | `ks10` `c:[100,500]`; Sv 2 = 2. koşudan, Sv 1 = 3. koşudan Katalog 1 bitmiş başlar (`kst78`, `newRun` sarmalayıcı). |
| Yükseltme sırası | Volatilite Sv n+1 için Analiz Sv n gerekir; Analiz Sv n için önce Volatilite Sv n. Fiyat oranı (× coin fiyatı): Volatilite 0,6/2/3,5, Analiz 0,8/3/5 (`VLM/ANM`). Pebble: $6 → $8 → $20 → $30 → $35 → $50. Kilitli kartta "Önce Volatilite Sv n" / "Analiz Sv n gerekli". |
| Sağ panel | `S.shop67` yoksa `#right` tamamen gizli (Yükseltmeler dahil); mağaza kâğıdı tıklanınca panel sıfırdan uzar, kartlar sırayla kayar. Otomasyon kâğıdı (`autoDrop68`) kalktı, Otomasyon Merkezi mağazanın içinde. |
| Coin kartları | `.cc78`: katalog renginde halkalı madalyon, ad + BOSS, yıldız hapı, fiyat, H çipi, V/A/K nokta grupları, bitince "TAMAM". Kilitli/sıradaki kart sade. Tepsi ve mağaza kuyusu daha derin gölge. |
| Coin sırası | Coin n+1, coin n'nin tüm Volatilite + Analiz seviyeleri alınınca açılır (`maxed78`; kaldıraç risk seçimi, şart değil). Eşik çubuğu kalktı; hedef satırında "Önce Pebble · 3/5". |
| Grafik | Örnekler sabit zaman ızgarasında (`tGrid78`) → kareden kareye kayma yok; ölçek yumuşatması kare hızından bağımsız; kanvas cihaz piksel oranıyla (en çok 3×), `image-rendering:auto`. |
| Final | Altın mama dökme aynı; ardından `#sk78` sokak: kuş bakışı piksel sokak, ön sırada bizim ev (mor çatı, pati tabelası). Tıkla → mama fırlat; kedi/köpekler gelir, yer, kalp çıkarır, evin önüne oturur. Ev dolar, pencere/kapı/bacadan mama fışkırır. "Atla" ile bitiş kartı. |

## Denge (oturumun tek büyük değişikliği)
Sim 6 tohum, ortalama oyuncu (`LEV78=1`, kaldıraç şart değil):

| Koşu | v77 | v78 |
|---|---|---|
| 1 | 102,1 | 74,9 |
| 2 | 61,7 | 70,2 |
| 3 | 69,7 | 51,2 |
| 4 | 104,0 | 37,5 |
| Toplam | ~338 dk | ~234 dk |

Eşik (UTH) artık coin açmaz; ikram fiyatı (ITEMP) aynı. Geç koşular hızlandı (prestij gücü yükseltmeleri ucuz kılıyor). Kaldıraç da şart olsaydı (`LEV78=4`) 1. coin ~33 dk sürüyordu.
Uzun duvar: 2. koşuda Zenith (~27 dk, Quasar'ın yükseltmeleri). `ESKI78=1` sim'de eski kuralı verir.
