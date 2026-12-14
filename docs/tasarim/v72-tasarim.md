# v72 — Coin kataloğu tepsileri ve kısa oda penceresi

Şartname: `docs/v72-prompt.md`. Ekranlar: `docs/tasarim/v72-ekran/` (`once-sonra.png`, `masa.png`, `yakin-katalog.png`, `uc-katalog.png`, `dort-katalog-kaydirma.png`, `ikram-tepside.png`, `boss.png`, `telefon.png`, `telefon-iki-katalog.png`).

## Kararlar (kullanıcı cevapları)
- Hiçbir panel genişlemez: sol/sağ 238 sahne birimi, monitör 1048×778.
- Katalog başlığı tıklanmaz, açılıp kapanmaz. Açılmamış katalog hiç görünmez (kâğıdı alınmış ya da ilk coini açık olmalı).
- Açık kataloglar alt alta, hepsi açık; liste kayar; yeni katalog açılınca liste ona kayar.
- Başlık iki satır ortalı: boss adı (Meteor / Magnetar / Kara Delik / Big Bang) + "Kataloğu".
- Renkler: pirinç #FFB627, turkuaz #2EC5E8, mor #9B8CFF, kızıl-pembe #FF5FA2; her tepsi kendi renginde fırçalı metal, 4 vida.
- Kart: solda renkli coin ikonu, sağda 3 satır (ad + yıldızlar, fiyat, Lv + kalın çubuk). Seçili kartta sol dil; boss kartında kırmızı çizgi + BOSS çipi.
- İkram kartı tepsinin en altında, krem zeminde koyu metin; o sırada coin kartları 51 birime iner, liste kaymadan sığar.
- Oda penceresi dikeyde 548 → 300; ay ve binalar sağ panelin altındaki görünen kısımda.

## Ölçüler (sahne birimi; masaüstünde ekran = ×1,2)
| Parça | Masaüstü | Telefon |
|---|---|---|
| Başlık | 40 | 64 |
| Kart | 66 (ikramla 51) | 110 (104) |
| Yuva / coin | 46 / 40 | 80 / 72 |
| Ad / fiyat / Lv | 14 / 14 / 11 | 28 / 26 / 20 |

## Test
Smoke "3r) v72": akordeon yok, 1 tepsi × 5 kart, kaymaz; başlık düğme değil ve tıklama durumu değiştirmez; panel ölçüleri aynı, mor #9B8CFF, çubuk, boss çizgisi; gizli/görünür katalog + farklı renkler + ikram en altta; pencere ≤ 300 ve ay görünür; konsol temiz.
