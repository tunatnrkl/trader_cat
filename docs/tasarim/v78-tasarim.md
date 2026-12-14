# v78 tasarım notu (2026-12-14)

Kullanıcı isteği (özet): Kestirme 1. seviye 100, 2. seviye 1. katalog Patisiyle alınamayacak (≈500) Pati;
yeni oyuncu önce Volatilite basabilsin (ilk fiyat 6 $), sonraki Volatilite için Analiz 1 gereksin (örnek: Analiz 1 = 8, Volatilite 2 = 20, Analiz 2 = 30);
mağaza kartı düşüp tıklanmadan yükseltmeler görünmesin, ayrı otomasyon kâğıdı düşmesin (hepsi mağazada);
mobil ve masaüstünde ufak düzeltmeler, daha güçlü animasyonlar; bitiş ekranı eskisi gibi altın mamayı döksün, ardından
kuş bakışı piksel bir sokakta sokak hayvanları beslensin (küçük oyun); coin kataloğundaki küçük coin kutucukları, jackpot yıldızları
ve yazının arkasındaki kabartmalar baştan tasarlansın (renk, boyut, gümüş çerçeve ve siyah içe göçük aynı); siyah içe göçük gölge
coin ve mağaza kataloğunda daha belirgin olsun.

## Uygulama
| İstek | Çözüm |
|---|---|
| Kestirme | `ks10` `c:[100,500]`. Sv 2: 4. koşudan itibaren Katalog 2 de hazır başlar (en az 180B $ nakit = 3 × Katalog 2 son coin fiyatı). |
| Volatilite önce | Kural: Volatilite Sv n, Analiz Sv n−1 ister (Sv 1 serbest). Kart sırası Volatilite, Analiz, Kaldıraç. Oyun (`up68`, eski `renderShop`, satın alma, `vtWatch68`, `asistTick`) ve sim aynı kuralı kullanır. |
| İlk coin fiyatları | Volatilite 6 / 15 / 30 $, Analiz 8 / 10 / 30 $ (yalnız Pebble; diğer coinler v74 oranlarında). Ayrıntı: Denge. |
| Yükseltmeler gizli | Mağaza kartı (`S.shop67`) açılmadan `#right` yüksekliği 0, görünmez, tıklanmaz (`hid78`). Otomasyon kâğıdı düşmez; mağaza açılınca `S.auto68` açılır. |
| Animasyonlar | Mağaza açılışında yükseltme kartları da sırayla kayar; satın alınca kısa basma ve parlama (`bf78`); coin açılınca kart soldan kayar (`op78`); dokunmada basılı görünüm, mobilde dokunma vurgusu kapalı. Hareket azaltma seçeneğine uyar. |
| Coin kutucukları | Düz piksel plaka (köşeler 2 px kesik, üstte 2 px sert ışık, altta 3 px koyu kenar), ad yazısı içe gömülü yuva, fiyatta katalog renginde `$` çipi, kare seviye rozeti, bölmeli seviye çubuğu. Renkler katalog başına `--p78/--hi78/--lo78/--sl78/--lt78`. |
| Yıldızlar | 9×9 piksel yıldız (sarı ve mavi, keskin kenar), başlıkta da aynı yıldız. Soket halkaları daha derin. |
| İçe göçük | Coin tepsisi, katalog başlığı, mağaza kartları ve simge kuyuları daha derin, sert iç gölge (yumuşak dağınık gölge yok). |
| Bitiş ekranı | `street78()`: altın çuval devrilir, mama taneleri yığılır; perde soldan açılır, kuş bakışı piksel sokak (binalar, kaldırım, yol, yaya geçidi, ağaçlar, lambalar) gelir. 10 kedi ve köpek gelir. Basılı tutunca mama dökülür, hayvanlar yığına gidip yer, kalp çıkar. 10/10 doyunca eski bitiş yazısı gelir. "Geç" ile atlanır. Hata olursa eski final çalışır. |

## Denge
Kullanıcının örnek fiyatları (Volatilite 6/20, Analiz 8/30, üçüncüler 50/75) ile sim ortalama oyuncusu 1. koşuda 8 tohumun hiçbirinde bitiremedi:
Volatilite 1 ve Analiz 1 alındıktan sonra Pebble ortalama oyuncu için zararda (beklenen gelir < 0), Analiz 2 (30 $) 10 dakikalık ufukta kendini ödemiyor,
Volatilite 2 + 3 (70 $) ise kediyle ulaşılan ~50 $ tavanının üstünde. Denenen fiyatlar (yalnız 1. koşu, ortalama, 8 tohum):

| Volatilite | Analiz | Bitiren |
|---|---|---|
| 6/20/50 | 8/30/75 | 0/8 |
| 5/13/31 (v77) | 6/15/38 (v77) | 4/8 |
| 6/20/25 | 8/18/45 | 2/8 |
| 6/20/25 | 8/15/40 | 4/8 |
| 6/15/20 | 8/12/30 | 7/8 |
| 6/20/22 | 8/10/30 | 7/8 |
| 6/12/24 · 6/14/28 | 8/10/30 | 7/8 (63 · 94 dk) |
| **6/15/30** | **8/10/30** | **7/8 (77 dk)** |
| 6/16/32 · 6/18/36 · 6/20/40 | 8/10/30 | 7/8 (92 · 166 · 177 dk) |

İlk seçim 6/20/22 idi; kullanıcı 20 → 22 farkını sordu (v78b). Asıl takılma Analiz 2 fiyatından; Volatilite 3 yalnız süreyi uzatıyor (30 $ üstünde hızla). Seçilen: Volatilite 6/15/30 (her seviye ~2 kat), Analiz 8/10/30. Kalan 1 tohum Analiz 2 fiyatı 8 $ olsa da takılıyor (o tohumda Analiz 2'nin getirisi çok düşük); v77'de bu tohum bitiriyordu.
Tam sim sonuçları karar günlüğünde.

## v78b (aynı gün, kullanıcı ek istekleri)
- **2. coin kapısı:** Ember, Pebble'ın bütün seviyeleri (Volatilite 3, Analiz 3, Kaldıraç son) alınınca açılır; kâr eşiği bu adımda aranmaz. Bu sırada bakiyenin altındaki aşama barı ve Ember kartındaki "Sıradaki" barı gizli; kartta "Pebble: tüm seviyeleri al · x/9" yazar (`gate78`, `full78`). Sim aynı kuralı uygular (oyuncu eksik Pebble seviyelerini en ucuzdan alır).
- **Grafik titremesi:** çizgi her karede baştan, tur süresine göre kayan noktalarda örnekleniyordu; sert harekette tepe ve dipler her kare başka noktadan örneklenip zıplıyordu. Artık örnekler sabit zaman ızgarasında (yarım mantıksal px) ve grafiğin dönüm noktalarında alınır.
- **Çözünürlük:** grafik tuvali cihaz pikselinde, 1× ekranda 2× çizilir; 1 px'lik yuvarlama oynamasında tuval yeniden boyutlanıp silinmez.
- **Sim (v78b, 8 tohum):** ortalama 81,4 / 63,0 / 79,0 / 95,8 dk, hepsi 8/8 (kapı oyuncuyu Pebble'ın Analiz 2'sini almaya yönelttiği için takılan tohum da bitiriyor). Ember 9 → 18 dk. İyi oyuncu 31,6 / 26,1 / 34,3 / 36,9 dk, 8/8.
