# v88 — oyun sonu düzeltmeleri + fiyatlar (2026-12-19)

Kapsam: final (pencere, sokak → İstanbul, balkon, jenerik), Wi-Fi ×2, fiyat gözden geçirme, genel tarama.
Değişmez: kayıt anahtarı/biçimi, BigInt para, tek işlem formülü, monitör/masa ölçüleri, RM'de sade geçişler.

## 1. Pencereden çıkış (`win83` → `drawIntro`)
Ölçülen eksikler (1600×900 film şeridi):
- Yakınlaşma bitince pencerenin çerçevesi ve oda solda/üstte görünüyor (cam ekranı tam kaplamıyor).
- Camdaki kaba görüntü ile dış sahne farklı: güneşin boyu ve yeri sıçrıyor, binalar değişiyor.
- Sokak alttan ayrı bir şerit olarak geliyor; gökdelenler evlerin arkasında yarım kesik kalıyor, yatay dikiş var.
- Kamera inerken üstteki bilgi çubuğu (1/4 · Mahalle) erken çıkıyor.

Yapılacak:
- Yakınlaşma camın içini tam kaplasın (kenarda oda kalmasın), sonra 0,3 sn'de dış sahneye geçsin.
- Camdaki görüntü ile dış sahnenin ilk karesi aynı olsun: aynı gök, aynı güneş, aynı bina dizisi.
- Gök + binalar + sokak tek uzun resim olsun; kamera aşağı insin (binalar biraz daha yavaş kaysın), dikiş ve kesik bina olmasın.
- Bilgi çubuğu kamera durunca açılsın.

## 2. Sokak → İstanbul geçişi
Sorun: sokak fotoğrafı, büyütülmüş İstanbul'un üstünde kenarı belli bir dikdörtgen gibi küçülüyor. Sokak yandan, İstanbul yukarıdan bakış; renkler de uymuyor.

Öneri (seçilen):
- Ara katman mahalle olsun. `mahalle83` Boğaz hücre kuralının ×4 hâli, yani renk ve desen İstanbul'la birebir aynı. Ölçek gerçek olsun: sokak ×4 → mahalle ×4 → İstanbul.
- İlk 0,6 sn'de sokak hafif küçülürken üstten görünüşe geçsin. Bizim evin çatısı aynı yerde ve renkte kalsın, böylece "aynı yer" hissi kopmaz.
- Mahalle küçülürken kenarı İstanbul'a karışsın: aynı kural, aynı renk olduğu için kenar belirsizleşir. Dikdörtgen görünmez.
- Toplam 3–3,5 sn; ev işareti ve altın mama baştan sona aynı noktada.
- Kabul: hiçbir karede sert dikdörtgen kenar yok. Ardışık karelerde ortalama renk farkı küçük; ölç ve şeritle göster.

## 3. Balkon ve jenerik
- Balkon konuşması kalksın: balon yok, `SPL87` metinleri kullanılmasın.
- Kedi ve Bobby balkonda, aşağıda kalabalık; sahne yaklaşık 6 sn sürsün.
- Yazı "Herkes doydu." yerine **"Tüm sokak hayvanları doydu."** (İngilizcesi "Every street animal is fed."). Final içindeki bütün kullanımlar değişsin.
- Balkon sahnesinden sonra jenerik **kendiliğinden** açılsın.
- Jenerik bitince koyu ekranda el yazısıyla "Teşekkürler." ve iki düğme: Odaya dön / Ana ekrana dön.
- Atla: balkonu geçer, jenerikte de sona atlar.
- Yenileme: final bitmişse doğrudan son ekran ("Teşekkürler." + düğmeler).

## 4. Jenerik kayması durmasın
Kural: elle kaydırma (tekerlek, sürükleme, dokunma, ok tuşu) bitince en geç 1 sn içinde yeni yerinden kaymaya devam eder.
- Olası neden: tekerlekle hızlıca sona varınca `C.done` ile duruyor ve kullanıcı bunu "durdu" sanıyor. Sona elle varılırsa son ekrana geçsin.
- Sona gelmeden hiçbir durumda durmasın.
- Test: Playwright'ta gerçek tekerlek (aşağı/yukarı, çok hızlı), fareyle sürükle-bırak, pencere dışında bırakma ve dokunmatik kaydırma. Her birinden sonra 1,5 sn içinde `cr81.y` artmalı.

## 5. Fiyatlar
- Wi-Fi her coinde 2 katı: `WFM79` = 300, 500, 800, 1200, 1800, 2600, 3600, 5000 (‰ coin fiyatı).
- Önce yedek al. Sonra sim çalıştır (`node araclar/denge/sim.js index.html 8 etiket`), ikram fiyatlarını (`ITEMP`) süreye göre yeniden kalibre et.
- Gözden geçir, ama değiştirme: Volatilite, Kaldıraç, katalog, Otomasyon, ikram. Her biri için "coin fiyatının kaç katı" ve sim'deki dakika tablosunu çıkar. Ucuz kalanları öneri olarak yaz (oturumda tek büyük denge değişikliği kuralı).
- Rapor: önceki ve yeni toplam süre, koşu başına süre, `ofis/karar-gunlugu.md` notu.

## 6. Genel tarama
- Oyunu baştan sona tara: TR/EN, masa 1600×900 ve telefon 844×390. Smoke + ekran görüntüleri.
- Bulunanları listele.
- Küçük ve açık olanları düzelt: taşma, yanlış yazı, konsol hatası. Gerisini listede bırak.

## Doğrulama
- Smoke tam geçer. 3y-i/3x güncellenir: konuşma yok, yeni yazı, jenerik kendiliğinden, son ekran, kayma testi.
- Film şeritleri `docs/tasarim/a2/`: pencere çıkışı, sokak→İstanbul.
- Konsol temiz; eski kayıt açılır.
- `BUILD` öneki v88; CLAUDE.md'ye tek satır.
