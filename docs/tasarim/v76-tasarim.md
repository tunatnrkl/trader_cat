# v76 tasarım notu (2026-12-11)

Kullanıcı istekleri (12-11) ve uygulama. JS: "v76 BAŞLA … v76 SON" bloğu; CSS: `<style id="v75">` sonundaki v76 kuralları. Ekran: `docs/tasarim/v76-ekran/`.

## Sol coin kataloğu
- Coinler yine alt alta (v75b 2 sütun ızgara kalktı); başlık, numara rozeti `.kn75` ve 5 parçalı ilerleme `.pg75` kaldı.
- Siyah metal parçalar (tepsi `.tr72`, başlık `.th72`, kart `.cc72`, coin cebi `.so72`) içe basık gölgeli: mağazadaki gibi.
- Seviye rozeti `.lv75` + ince çubuk. Masada 5 coin kaydırmasız sığar (tepsi alt boşluğu 5, başlık 6/7, aralık 4).
- İkram alınabilir olunca liste bir kez ona kayar (`food76`).

## Yeni katalog kâğıdı (`dropNext69`)
- Arkasında hafif beyaz parıltı (`.c69::before`), düz katlı kâğıt (kırışık gölgeli 3 panel), kanat başına tek simge, sade.
- Fareyle/parmakla tutulup sürüklenir (`grab69`), havada bırakılınca düşer; sürükleme sonrası tıklama açmaz.

## Prestij ve dükkân
- Pati Dükkânı ağaçtan ayrı, sekme yerinde görünür düğme `.sh76`: "Pati Dükkanı · Aç · 5 Pati" (`SHOPP=5`). İlk prestijde kendiliğinden açılmaz; eski kayıtta açık olan açık kalır.
- Dükkân açılınca masada kedinin solunda, bilgisayarın altında mini dükkân `.ds76` (tente, gümüş gövde) ve yanında ayakta duran katlı kâğıt başarım çizelgesi `.tn76` (`desk76`). Tıklayınca dükkân / başarımlar açılır.
- 2. koşu başında kedi ikisini 5 balonla tanıtır (`intro76`, kayıt alanı `S.in76`, yeni koşuda korunur).

## Prestij Merkezi tuşu
- Sağ üstte enine dikdörtgen: "Prestij / Merkezi" iki satır + dolum çubuğu `.pf76`.
- Basılı tutma 1,2 sn (`LP76`) → Prestij Merkezi açılır, altta "Koşu baştan başlayacak … Vazgeç"; kapatınca (`Baştan başla`) koşu aynı prestij seviyesinde baştan başlar, ağaç/dükkân korunur (`restart76`, `doRestart76`).

## Sağ panel (Yükseltmeler + Mağaza)
- Tek parça kayar (`#right` overflow); Yükseltmeler yukarı kayıp gider. Panel zemini `#right`'ın kendi arka planı (imp68), `::before/::after` gizli — zemin içerikle kaymaz.
- Mağaza içinde iç kaydırma yok (eskiden 202 px kutuda kartlar kesiliyordu).
- "Kaldıraç" adı 1 px taşıyordu: harf aralığı −0,015em.

## Otomasyon Merkezi
- Sekmeler "Ana PC / Otomasyon Merkezi" (normal yazım), seçili sekme gümüş-beyaz `--pri75`.
- Bölmeler içe basık; "+1 Robot ekle" altın değil gümüş çerçeve, yazı beyaz, fiyat yetiyorsa yeşil; boş yuva sade kesik çizgili çerçeve "Boş yuva" (raf/priz çizimi kalktı).
- Doğruluk/Kaldıraç noktaları ince parçalı çubuk (yeşil #57E39B / camgöbeği #5ED8F5).
- Mağazada "Robotlar" başlığı diğer mağaza başlıklarıyla aynı (`.shd`).
- **Fiyat:** Otomasyon Merkezi `SPCP` Omega ×2 → ×1, robot ekleme `RSLOT` Helios ×2 → ×1 (+%8 zinciri aynı), doğruluk `RACCC` başlangıç Omega ×2 → ×1,2. Sim (8 oyuncu, ortalama): koşu 3 77,2 → 69,7 dk, toplam ~338 dk (değişmedi); robotlar eskiden kendini ödemiyordu (robotsuz sim aynı süre).

## Kedi besleme
- Besleme çizgisi başta hızlı, sonda yavaş dolar: `1-(1-t)^2,4`; toplam süre aynı (4 sn, Ebeveyn bonusuyla 2 sn).

## Açık soru
- "Oyunun başına 500 jetonla başlama" diye bir ağaç düğümü yok (Sermaye `ks1` 5/6/9 Pati, $25…; Kestirme `ks10` 96 Pati). Kullanıcıya soruldu.
