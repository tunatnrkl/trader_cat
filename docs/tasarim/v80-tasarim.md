# v80 tasarım notu (2026-12-16)

Kaynak: kullanıcının 2026-12-16 tarihli mesajı (Wi-Fi akışı, ikram kapağı odağı, masaüstü düzeni ve tanıtımı, ipuçları, final). Ekran görüntüleri: `docs/tasarim/v80-ekran/` (masa 1600×900, tel 844×390).

## Uygulama
| İstek | Çözüm |
|---|---|
| Bilgisayar bozuk ya da kapalıyken ping görünmesin | `png79`: `S.over`, `!S.fix`, güç kapalı ya da `!S.wi80` ise gizli. |
| Oyunun başında Wi-Fi yok; ilk işlemlerde etkisi yok | `tier79` tanıtımdan önce hep 1 (gecikme yok); modem `#mdm79` yalnız Wi-Fi alınınca. |
| Wi-Fi'nin ilk seviyesi "Satın al" | Wi-Fi kartı hiç Wi-Fi yokken "Satın al" yazar. |
| Mağaza açılıp Volatilite eğitiminden sonra ping + kedi interneti anlatır | `wi80Intro` (`S.wi80`): `cv79` bittikten 3 sn sonra, ortam sakinken (`calm80`) iki adımlı odak: ping, sonra Wi-Fi kartı. İlk Wi-Fi'de kedi "Modem geldi!". |
| İkram kapağında her yer kararsın, hareket söylensin, tarif edilsin, başka yere tıklanmasın | `#op79.v80`: koyu katman (%88), üstte hareket adı + tarif + "Klavyeyle: Enter", kanvasta kesik çizgili hareket kılavuzu (`guide80`: yay, yukarı ok, halka, yırtma çizgisi). Kapatma düğmesi kalktı, Esc kapatmaz, dışarı tıklama yutulur. Açıkken bildirimler bekler. |
| Pati Dükkânı düğmesi mamanın sağından kalksın | Kullanıcının ekran görüntüsüyle bulundu: eski v61 düğmesi `#pdukkan`. v68 onu gizliyordu ama `applyCos` (koşu başı, prestijden sonra) satır içi stili sıfırlayıp yeniden gösteriyordu. Artık hep gizli; dükkân yalnız Prestij Merkezi ve masaüstünden açılır. |
| Masaüstü gerçek bilgisayar gibi: simgeler sol üste dayalı, çöp sağ altta | `.dg79` sütun sütun dizilir (masa 4 satır, telefon 3), çöp `.tr80` sağ altta, saat yanında. |
| "Diğer" klasörü: Galeri, Kamera, Not Defteri vs. | Masaüstü: Trading, Bobby Bankası, Otomasyon, Başarımlar, Posta, Pati Dükkânı, Diğer. Diğer: Galeri, Kamera, Not Defteri, Hava Durumu, Defter. Klasörden açılan uygulamada geri → klasör. |
| Not defterine not alınabilsin | `APX79.not`: yazı alanı, en çok 2000 karakter, `S.nt80`'e kaydedilir; ipucu yok. |
| İpuçları kediye dokununca | `tip80`: kediye her dokunuşta sıradaki ipucu (`TIP79` + yeni), 0,6 sn bekleme; Bornoz yalanması açıkken devre dışı. Telefonda balon sağ panelin üstüne çıkar. |
| İlk tamirden sonra masaüstü değil Trading | `S.dt80<2` iken tamir, açılış ve güç açma masaüstüne gitmez; geri düğmesi gizli. |
| 2. işlemden sonra masaüstü tanıtımı (odak, önce geri düğmesi) | `dt80Start`: geri düğmesi odaklanır, yalnız ona tıklanır → masaüstü; sonra Trading, Başarımlar, Posta, Pati Dükkânı, Diğer, Çöp Kutusu tek tek (Bobby ve Otomasyon kilitli, atlanır); sonunda Trading'e tıklatır → `S.dt80=2`. Yarıda yenilenirse baştan. |
| Final: önce oda, altın paketten sınırsız mama, ekran %40 dolunca harita | Eski oda finali (`playFinal`) altın paketle oynar (koşu 4: `itemCanvas('mama')`), hayvanlar taşmadan 2,5 sn sonra gelir; `room80` %40'ta (ya da 75 sn) `fw79Start`'a geçer. Zemin ölçüsü düzeltildi (gizli zemin yüzünden kapasite 0 oluyordu). |
| Haritada tıklamadan besleme; video gibi olmasın | İmleç kanvasta gezdikçe evden imlece altın mama uçar (sokak 0,3 sn, mahalle/şehir 0,24 sn); imleç yoksa aç hayvanlara kendiliğinden. Mahalle ve şehirde hayvanlar ölçekli çizilir, yığın arar, doyunca en yakın sönük eve koşar, yenileri gelir; dünyada imleç altın yay bırakır. Üst satır aşamaya göre ne yapılacağını söyler. |

## Kayıt
- Yeni alanlar: `wi80` (0/1), `dt80` (0/1/2), `nt80` (metin). `KEEP79` ile yeni koşuda korunur.
- Göç: eski kayıtta (`"wi80"` yok) Volatilite eğitimi görülmüş, Wi-Fi alınmış ya da prestij yapılmışsa `wi80=1`; bunlardan biri ya da masaüstü tanıtımı görülmüşse `dt80=2`. Yeni oyuncu tanıtımları görür.

## Notlar
- Odak aracı `fc80`/`FC80` genel: tıklama beklenen adımda delikli koyu katman, diğerlerinde "Devam" / Enter.
- Tanıtım Wi-Fi'yi anlattığı için v79'un "Ekran biraz geç tepki veriyor" ipucu tekrar çıkmaz.
- Denge değişmedi (sim gerekmez).
