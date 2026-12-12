# v77 tasarım notu (2026-12-12)

Kullanıcı isteği (özet): mağazadaki yükseltme düğmesi çalışmıyor; oyunun başında mağaza açık gibi görünüyor; coin ve mağaza kataloğu zemini dahil açılmadan görünmesin;
mağaza açılışı bilgisayar açılışına benzemesin; 1. katalog alınınca gümüş kısım bakiyenin altından uzasın; diğer katalog açılışları değişsin; bilgisayar bir tık koyu;
dükkân ve başarımlar 1. katalog bitince Prestij ekranından açılsın; coin açma / jackpot Pati versin (Kat. 1: 2/1, Kat. 2: 10/5, Kat. 3: 50/25);
sağ üstteki sıfırlama yalnız 1. katalog bitip Prestij Merkezi açıldıktan sonra; basılı tutma bitince "emin misin, şu kadar Pati kazanacaksın" sorusu.

## Uygulama
| İstek | Çözüm |
|---|---|
| Yükseltme düğmesi | `#up68` v75'te `#right`'a taşınmış, tıklama `#rc68`'e ulaşmıyordu. `#up68`'e dinleyici. |
| Başta açık görünme | Sağ panel kapalıyken yalnız Yükseltmeler boyu; sol zemin bakiyenin altında biter. |
| 1. katalog açılışı | `#left::before` `clip-path` alttan açılır (1,1 sn), sonra "Coinler" ve liste yukarıdan iner. |
| Mağaza açılışı | Panel aşağı uzar (1,1 sn), başlık ve kartlar sağdan sırayla kayar. Adımlı "ekran açılışı" kalktı. |
| Katalog 2–4 | Tepsi yukarıdan açılır, renkli plaka soldan gelir, kartlar sırayla büyüyerek belirir. |
| Bilgisayar tonu | Kasa #F2F4F7/#D8DCE1/#9EA5AE → #E4E7EB/#C9CED4/#8E959E (yapı aynı). |
| Dükkân + Başarımlar | Prestij Merkezi'nde "Dükkân ve Başarımlar · Aç · 5 Pati"; kupa simgesi o zamana kadar gizli. |
| Prestij'e dön | Sağ üst tuş yalnız 2. koşudan itibaren. Basılı tut (1,2 sn) → onay: döküm + toplam Pati, "Vazgeç / Prestij Merkezi'ne dön · +X". |

## Pati (Prestij'e dönüş)
- Coin açma: Kat. 1 = 2, Kat. 2 = 10, Kat. 3 = 50, Kat. 4 = 250 (kullanıcı söylemedi; ×5 deseni).
- Jackpot (sarı yıldız): 1 / 5 / 25 / 125; süper (mavi) 2×.
- Aynı prestij seviyesinde her coin ve yıldız bir kez ödenir (`S.rp77`); tekrar tekrar dönerek Pati toplanamaz. Yeni seviyede sıfırlanır.
- Normal ikram prestiji eski formülle (taban + katalog + yıldız + başarım) öder; dönüş ek ve isteğe bağlıdır, sim değişmedi.
