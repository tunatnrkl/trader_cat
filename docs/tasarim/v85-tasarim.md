# v85 tasarım notu — final "dört fotoğraf"

Şartname: `docs/v85-prompt.md`. Ekran: `docs/tasarim/v85-ekran/`.

| Aşama | Görüntü | Geçiş | Hayvan |
|---|---|---|---|
| 1 Sokak | yan kesit sokak | pencereden iniş | 360 sprite |
| 2 Mahalle | Boğaz hücre kuralı ×4 | harita kamerası z 16→4 | 1600 minik |
| 3 İstanbul | Boğaz haritası (mahalle gömülü değil) | beyaz kesme 1,2 sn | 4200 nokta |
| 4 Avrupa ve Türkiye | düz bölge haritası `eu85` | beyaz kesme 1,2 sn | yok |
| 5 Dünya | küre (yalnız kara doyar) | beyaz kesme 1,2 sn | yok (sayılır) |

Ölçümler (1600×900, headless): İstanbul imleçle 5 sn'de %0,5 → %17; Avrupa kendiliğinden 5 sn'de %14, imleçle +5 sn'de %57; Avrupa kara hücresi 28 305; ön hazırlık ~25–30 ms; kare ~1,4 ms.

Kod: `eu85` (global, `FIN83` öncesi), fn81Start içinde `EU/g4e/dep4/paint4/sceneEU`, `frac4`, `fn81.frac4/euLand/g5a`.
