# v108 — genel düzeltme ve Otomasyon Merkezi uygulaması

Kullanıcı isteği (2026-12-24): hava sesleri, masaüstü zamanı, kâğıt kataloglar kalksın, tur parası, ping ve Wi-Fi sistemi, yeni fiyat tablosu, ×1,5 eşik; ayrıca Otomasyon Merkezi'ne k1 ve onun masaüstü uygulaması olması. Şartname `docs/v108-prompt.md`, analiz `docs/g1/2026-12-24.md`.

## Genel düzeltmeler
- **Hava sesi** (`amb98/amP108`): ortalama iki dakikada bir (90–150 sn), kısa ve kısık; müziğe dokunmaz. Yağmur pıtırtısı, uzak gök gürültüsü, kar rüzgârı, cırcır, kuş, esinti. "Hava sesi" ayarı aynı.
- **Masaüstü** oyuncunun işlem yaptığı ikinci tur bitince (15 sn dolunca) açılır; kedi o an konuşur (`S.fr108`, `dt80Start`).
- **Katalog ve mağaza açılışı:** masaya kâğıt düşmez, tıklanacak bir şey yok. Tepsi ya da panel bir kez metal parıltıyla (`sheen108`) açılır, ardından kedi odaklanıp anlatır. Sıra `open108/OPEN108`.
- **Tur parası:** bakiye coinin fiyatından azsa tur başlamaz. Eski "kurtarma turu" bu yüzden kalktı; $10 altındaki oyuncu kediyi besler, $0'da mama ücretsiz.
- **Ping** Al düğmesinin solunda. Kataloğun ilk coini 100 ms, diğerleri 200 ms ile başlar, 8 Wi-Fi seviyesiyle 4 ms'ye iner (`PNG108`). Gecikme = ping / 500 sn. Donma ve "Bağlantı hatası" penceresi kalktı; yüksek ping yavaş ama oynanır.
- **Wi-Fi numarası** coinler boyunca sürer: ikinci coin "Sv 8"den başlar, 1/8 yazmaz.
- **Sıra:** önce Wi-Fi. İlk coinde Volatilite 1/2/3 için Wi-Fi 2/4/8; 2.–4. coinde Volatilite 1/2/3/4 için 2/4/6/8 (`vW108`).

## Fiyatlar (x = coinin fiyatı; her katalog ve koşuda aynı)
| yükseltme | seviyeler |
|---|---|
| Wi-Fi | 0,2 · 0,3 · 0,5 · 0,7 · 1,1 · 1,6 · 2,4 · 4 |
| Volatilite (ilk coin) | 0,5 · 1,2 · 2,7 |
| Volatilite (2.–4. coin) | 0,5 · 1,2 · 2,7 · 3,5 |
| Kaldıraç | 5 · 10 · 20 |
| sıradaki coin, su, süt, ton balığı eşiği | fiyatın 1,5 katı kâr |

Altın Mama'da eşik yok. Hatıra indirimi ve katalog/coin çarpanları (`KM74, WFK89, LVK90, HATC`) kalktı; damga duruyor. İkram fiyatları değişmedi.

Sim, 12 tohum (dk):

| | koşu 1 | koşu 2 | koşu 3 | koşu 4 | toplam | v107 |
|---|---|---|---|---|---|---|
| ortalama oyuncu | 173 | 208 | 219 | 159 | 760 | 679 |
| iyi oyuncu | 81 | 90 | 97 | 76 | 343 | 459 |

İkram beklemesi: ortalama 38/64/65/40, iyi 23/33/42/25 dk (v107: 21–25). Süt ve ton balığı uzadı; eşik aynı kalıp ikram fiyatı düşürülerek kısaltılabilir.

## Otomasyon Merkezi (uygulama `oto`)
- Uygulamalar'dan iner, 2. katalog açılınca fiyatı düğmede yazar. Eski kayıtta satın alınmışsa simgesi kendiliğinden masaüstündedir.
- **Atölye** (`room108/draw108`): dört masa, dört ayrı gövdeli robot (Vida, Somun, Çark, Pil). Pencerede dışarıdaki hava. Robotun ekranında gerçekten oynadığı tur akar.
- Her robotun adı değişir, coini oklarla seçilir. Kârda zıplar, zararda duman çıkarır, kasa boşsa uyur; huyuna göre konuşur.
- **Sandık:** yeni robot sandıktan çıkar.
- **Kasa:** kaç işlemlik para olduğu cümleyle yazar; "10 işlemlik koy", "Geri al".
- **Maaş günü** (açık gelir, kapatılabilir): kasa 30 işlemi aşınca 20 işlemlik kalır, fazlası oyuncuya gelir.
- **Vardiya defteri:** son baktığından beri kim ne kazandı, en iyi ve en kötü tur, son turlar.
- **Ayın elemanı** çerçevede; **şalter** hepsini durdurur; arada **Bobby** önden geçer. Açıkken çok kısık tuş sesi.
- Kasa boşalınca bir kez bildirim gelir, masaüstündeki simge uyur.

Kayıt: `S.fr108` (sayı), `S.v108` (`pay, log, sum, nm, em, nw`); yoksa varsayılan. Denetim: smoke "v108" (iki cihaz, 22 kontrol). Ekranlar: `docs/tasarim/v108-ekran/`.
