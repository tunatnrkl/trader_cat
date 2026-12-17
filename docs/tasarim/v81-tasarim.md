# v81 tasarım notu (2026-12-17)

Kaynak: `docs/v81-prompt.md` (kullanıcının ekran görüntülü mesajı + iki soru turundaki cevaplar). Beş aşamada uygulandı, her biri ayrı kayıt:
v81a `611d96d`, v81b `12e9ce7`, v81c `a9dd032`, v81d `d50368d`, v81e `afe91b2`, v81f (bu belge, ekranlar).
Ekran görüntüleri: `docs/tasarim/v81-ekran/` (masa 1600×900, telefon 844×390; `masa-NN-…`, `tel-NN-…`).

## v81a — hatalar
| İstek | Çözüm |
|---|---|
| Final odasında kedi ve Bobby dev | Ölçek `#catw` genişliğinden; mama yığını ekranın en altından yükselir. |
| Sol alttaki "PATİ DÜKKANI" yazısı | Kalktı (dükkân yalnız Prestij Merkezi ve masaüstünden). |
| Para tabelası duvardaki grafiği örtüyor | Telefonda poster + raf 62 px aşağı. |
| 2. işlemden sonra masaüstü açılmıyor | Kök neden: Oto-tur açıkken hiç "sakin" an olmuyordu. Tanıtım bitene kadar Oto-tur bekler (`G.hold81`), 15 sn'de yine açılamazsa kedi "sol üstteki oka bas" der. |
| Kedi balonu | Her yerde kedinin sol üstünde, siyah zemin sarı yazı (`cb81`). |

## v81b — masaüstü
Izgara (`S.dk81`), sürükle-bırak, kutu seçimi, sağ tık / basılı tut menüsü, ad değiştirme, klasörler, çöp (4 kedi esprisi; yalnız Uygulamalar silinmez, Trading silinirse kedi yeniden yükletir), uygulama mağazası (indirme Wi-Fi kademesine bağlı, sarı çerçeve + rozet), görev çubuğu, açılış "TI-70", ekran koruyucu (60 sn) + kapanma (120 sn), gizli klasör (kedi→Bobby→kedi→Bobby→lamba ipi), dükkân monitörün içinde. Ekran: `02-masaustu`.

## v81c — galeri, kamera, oyunlar
Galeri: "Masaüstü Fotoğrafları" (kodla çizilen 8 duvar kâğıdı), aç / arka plan yap / masaüstüne koy / sil. Kamera: sarı kutucuk + 1×–4× yakınlaştırma. Uygulamalar'da "Oyunlar": Mama Yağmuru, Bobby Koşusu, Yumak Eşleştirme, Lazer Kovalamaca — yalnız eğlence ve rekor (`S.mg81`), para / Pati / başarım vermez. Ekranlar: `03`–`07`.

## v81d — süsler, para paneli, lamba, banka
Dükkânda "Bilgisayar süsleri" (Stickerlar + LED'ler; set 21 puan, Özel LED 42 puan, Altın set yalnız final sonrası); LED bağlayıcı 5 mod, RM'de sabit. Para paneli bakiye 46 px (sığmazsa küçülür), Bobby / Otomasyon satırları ikonlu. Lamba: sıcak yumuşak koni, masada leke, gölge, monitörde yansıma. Bobby Bankası gümüş cihaz (gömme ekran, mekanik tuşlar, sürgü). Ekranlar: `01`, `08`, `09`.

## v81e — büyük final, Teşekkürler, müzik, altın
| Aşama | Ne olur | Oyuncunun eli |
|---|---|---|
| Oda | Altın paketten sınırsız mama, hayvanlar gelir; ekran %40 dolunca kamera pencereye yaklaşır (`win81`) | Paket imleci izler |
| 1 Sokak | Renkli cumbalı İstanbul evleri, bakkal, simitçi, martılar | İmleç: evden mama uçar; dokunuş: büyük avuç. Doyan hayvan evine koşar, ev altınla dolar |
| 2 Mahalle | Cihangir–Galata yamacı, Galata Kulesi, deniz | Dokunuş: mama patlaması; dolan evlerden altın dere akar |
| 3 Boğaz | Gerçek kıyı çizgisi (Natural Earth 10m), köprüler, camiler, Kız Kulesi, vapurlar, 16 meydan | Meydanda fıskiye, dokunuş: mama yağmuru, vapura dokun → karşı kıyıya altın taşır |
| 4 Uzaklaşma | ~5 sn kesintisiz: İstanbul → Marmara → Türkiye → bölge → küre; 48 bulut kameraya gelir | Bulutları iter |
| 5 Dünya | Eğik eksenli küre, döner; altın kıtalara organik yayılır | Dokunuş: altın yay, sürükle: döndür. %100 → başarım 16 + zil |
| Kapanış | Küreden odaya ters yolculuk, uyuyan kedi + Bobby, pencerede İstanbul gecesi; "Herkes doydu." + 3 sn sonra "Teşekkürler." | — |

- **Süre (ölçüm, masa, otomatik oyuncu):** dokunmadan oda 48 sn + sokak 37 + mahalle 53 + Boğaz 52 + uzaklaşma 6 + dünya 49 + kapanış 11 ≈ **4,3 dk**; imleç gezdirip dokunarak (otomatik, gerçek oyuncudan zayıf) ≈ **3,7 dk**. Şartname: oynayarak ~3,5, dokunmadan ~4 dk.
- Takılan aşama 35 sn sonra kendiliğinden ilerler (ilk ölçümde 45 sn ile dokunmadan ~4,5 dk çıktı; şartname ~4 dk). Atla her aşamayı anında geçer; dünyada Atla başarım vermez.
- Çözünürlük: kanvas devicePixelRatio ölçekli, sanat pikseli tam sayı (`SC=round(2·dpr)`). Telefonda kare başına iş ≤ 2 ms (bütçe 33 ms).
- Teşekkürler ekranı (`crOpen81`): eski bitiş kartının yerine; akan jenerik (28 px/sn, Hızlandır ×4, tekerlek / sürükle / ok tuşları, Geç). Geliştiriciler Tuna Tanrıkulu, Hüseyin Bulut; "Teşekkürler" altında 20 yer tutucu (`CREDITS81`, isimler kullanıcıdan gelecek); oyun ekibi; oyuncunun yolculuğu; lisanslar. Sonda "Kedin seni bekliyor." + Odaya dön / Jeneriği tekrar izle. Ekranlar `18`–`20`.
- Odaya dön (`S.room81`): oda final sonrası açılır (monitör, masaüstü, mini oyunlar, madalya). Final yarıda yenilenirse Teşekkürler ekranı, odaya dönülmüşse oda.
- Müzik: 7 parça, ortak 8 ölçülük ana tema; oda 92, sokak/mahalle 104, Boğaz 104, uzaklaşma ritimsiz, dünya 80, kapanış 60, jenerik 112 BPM. Kare/testere yok, lowpass ≤ 3,2 kHz (jenerik 5 kHz), düzey ~−41 dB. Denetim `araclar/qa/muzik81.js` (42 kontrol).
- Altın kaplama (`html[data-gold]`, `S.set.gold81` vars. açık): final bitince gümüş değişkenler altına döner (monitör, paneller, düğmeler, banka, LED bağlayıcı), yazı koyu kahve #3B2A12 (kontrast açık altında 11,3, orta altında 8,8). Aç/kapa: Pati Dükkânı başında + Ayarlar → Görünüm. Ekranlar `21`, `22`.

## Kayıt
Yeni alanlar (hepsi `KEEP79`, yoksa varsayılan): `dk81`, `mg81`, `sec81`, `cos.led`, `cos.ledC`, `set.ledbl`, `set.ss81`, `set.gold81`, `fin81`, `room81`. Eski kayıtta masaüstü v80 düzeninden kurulur (`dkNew81`).

## Açık kalan
- Teşekkürler listesindeki 20 isim (şimdilik "—").
- Denge değişmedi (sim gerekmez).
