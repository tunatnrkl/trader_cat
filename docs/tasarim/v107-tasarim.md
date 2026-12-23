# v107 — ilk dakikalar, tur fişi ve bilgisayardaki pencereler

Kullanıcı isteği (2026-12-23): "oyunu geliştir ve iyileştir". Fiyat, eşik ve denge değişmedi. Oyun baştan oynandı, her pencereye iki cihazda bakıldı.

## İlk dakikalar
- Mama paketi kabın yakınına bırakılınca da dökülür (alan genişledi); fare uzaklaşınca dökme kesilmez. Paketi kaçırana kedi yol gösterir, onarımdan önce küsmez.
- Eğitimde anlatılan yer tam aydınlık; balon Başla düğmesini örtmez.

## Tur fişi (`showReceipt`, `place107`)
- "Kâr ettin / Zarar ettin / Tur bitti" el yazısı; altında yalnız sonuç, isabet ve (çalışıyorsa) Bobby.
- İşlem yapmayan yeni oyuncuya nedeni tek cümleyle söylenir, en iyi alış ve satış grafikte halkayla gösterilir (25 işleme kadar, en çok 6 kez, `S.v107.w`).
- Fiş halkaların üstüne gelmeyen en sağdaki yere konur. Yer yoksa satış halkası açık kalır.

## Pencereler
| pencere | ne değişti |
|---|---|
| Posta | el yazısı mektup; iki cevaptan biri seçilir, karşılığı gelir (`RP107`, `S.v107.rp`); borsa haberleri tek satır |
| Hava Durumu | canlı geniş pencere, kedinin sözü, uğrayabilecek komşular, sonraki 5 hava |
| Defter | çizgili defter; son 40 işlem elle çizilmiş gibi (`S.v107.tr`) |
| Coin Rehberi | dört liste; kart ve sol şerit yok |
| Gazete | o günün pencere görünümü sepya fotoğraf |
| Başarımlar | karta dokununca ne istediği yazar; kartlar iki cihazda da 4×4 kare, telefonda yazı büyüdü |
| Pati Dükkânı | orada geçen puanı gösterir (Pati değil); "Yok" kartında süssüz kedi/Bobby; sayaç yerine cümle |
| Bobby Bankası | kumbaranın kaç işleme yettiği |
| Mini oyunlar | telefonda yalnız dokunma anlatılır |
| Radyo | kedi kulaklık takar |

## Bildirimler
Mavi hap yerine koyu düz levha. "JACKPOT", "SARI YILDIZ" gibi bağıran yazılar normal harfe döndü (`sc107`). Aynı başarım iki kez haber verilmez; ekran notu sağ altta, başlığı örtmez.

Kayıt: tek yeni alan `S.v107` (`tr`, `rp`, `w`); yoksa boş açılır. Denetim: smoke "v107" (25 kontrol, iki cihaz).
