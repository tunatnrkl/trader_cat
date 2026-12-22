# v88 genel tarama (2026-12-19)
- `node araclar/qa/v62-ekran.js <klasör> hepsi`: masa + telefon 52 ekran, hepsi "temiz" (taşma ve çevrilmemiş metin yok).
- Pencere çıkışı: cam büyütmesi artık `#rot`'un `transitionend` olayında kesiliyor (yedek 3,2 sn); kesmeden önce cam 1600×900'ü tam örtüyor (ölçek 9,6). Girişte HUD gizli.
- Sokak → İstanbul: sokak → mahalle → İstanbul tek uzaklaşma (2 katman, `serit-sokak-istanbul.png`); sert dikdörtgen kenarı yok.
- Kapanış: balkon konuşması yok, "Tüm sokak hayvanları doydu.", jenerik ~12 sn'de kendiliğinden açılır; sonunda 1,5 sn sonra son ekran; dokunma/sürükleme kaydırması bırakınca sürer.
- Fiyat: Wi-Fi ×2 (Kat.1 ilk iki coin hariç), Bobby 8x; sim ~582 dk. Nova (52 dk) ve Zenith (40 dk) 35 dk ölçütünü v87'de de aşıyordu; ayrı iş.
