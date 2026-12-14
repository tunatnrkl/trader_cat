# v74 — Parlak gümüş paneller, siyah parlak düğmeler, tek kutu Pati Ağacı, oranlı yükseltme fiyatları

İstek: kullanıcı 2026-12-11 (sohbet). Ekranlar: `docs/tasarim/v74-ekran/`. Kod: `<style id="v74">` (v73 stilinin hemen altında), v73 JS bloğunda `HC74` + `mapHTML`/`link67` sarmalayıcıları, saf bölümde `ANM/VLM/KM74/ladd68`, `levC`.

## Ne değişti (kullanıcı maddeleri)
| # | İstek | Uygulama |
|---|---|---|
| 1 | Prestij ekranında 3 dal tek kutuda, aralarında çizgi yok | `.k1map.m67` tek koyu grafit kutu (4 vida, 3 px gümüş dış halka); `.tc67` sütunlarının zemini, kenarı ve ayracı yok; dal başlıkları kutusuz, yazı ve ilerleme çubuğu dal renginde (`--hc74`: altın / camgöbeği / yeşil / pembe) |
| 2 | Her küçük düğüm kutusu parlak metalik gümüş | `.nd67` `--sv74a` (çapraz parlama) + `--sv74b` (dikey gümüş degrade #F2F4F7 → #ABB1BB → #E1E4E8) + pah gölgesi; simge çizgisi dal renginin koyusu (`--bc`); alınabilir düğüm dal renginde 2 px halka, kilitli düğüm daha koyu gümüş + kesik kenar |
| 3 | Sol (coin) ve sağ (yükseltme + mağaza) panelleri pürüzsüz, parlak gümüş; bilgisayar gibi gümüş hissi | Panel levhası fırça izi olmadan pürüzsüz gümüş degrade + hafif çapraz parlama (`--rk71bg` değişkenleri; yeni `!important` yok). Kasa #9A9A9A aynı |
| 4 | Düğmeler/kartlar siyah metalik parlak | Coin kartları, yükseltme düğmeleri, mağaza düğmeleri, monitör düğmeleri `--bk74` (üstte ışık, ortada keskin geçiş, altta koyu) siyah parlak; üzerine gelince `--bk74h`. Yükseltme ve mağaza kartları grafit (`--gr74`) |
| 5 | Sol ve sağ panelde yazı/düğme renkleri psikolojik olarak ayrı | Sol (coinler, "alım" kararı): sıcak **altın** #FFC54D vurgu (fiyat, seçili kart halkası, seviye çubuğu). Sağ (yükseltme + mağaza, "yatırım/araç"): soğuk **camgöbeği** #5ED8F5 (düğme yazısı, simge, seviye çubuğu). Para: **yeşil** #57E39B. Gümüş üstünde koyu mürekkep #1E242B, siyah üstünde #EEF1F5 |
| 6 | Sol üstte para: gümüş zemin üstünde gölgeli, göçük siyah ekran | `#v62c` içe basık siyah ekran (#0C0F12, iç gölge + alt ışık çizgisi), panelden 2 px boşlukla; tutar yeşil, alt yazılar açık gri |
| 7 | Analiz ve Volatilite fiyatları coin fiyatının sabit katı; her coinde aynı oran; Katalog 2+ %20 pahalı | Bkz. aşağıdaki tablo |

## Fiyat oranları (coin fiyatı P'ye göre)
| Yükseltme | Sv 1 | Sv 2 | Sv 3 | Kural |
|---|---|---|---|---|
| Analiz | 0,6 × P | 1,5 × P | 3,75 × P | her seviye ×2,5 (`ANM` binde 600/1500/3750) |
| Volatilite | 0,5 × P | 1,25 × P | 3,125 × P | her seviye ×2,5 (`VLM` 500/1250/3125); Analiz Sv 2 ister |
| Kaldıraç | 3 × P | 6 × P | 12 × P | her seviye ×2 (`LVK73`, `levC`) |

- Katalog 2, 3, 4 coinlerinde yükseltmeler ×1,2 (`KM74`); coin fiyatları aynı.
- Sonuç 2 anlamlı basamağa yuvarlanır (`sg2r`; en az $1). Örnek: Pebble ($10) Analiz $6/15/38, Volatilite $5/13/31, Kaldıraç $30/60/120; Ember ($100) Analiz $60/150/380.
- Basamak kuralı ve Katalog 1 indirimi (v68 `FK68` 10/27) kalktı: oran her coinde aynı.
- Neden Volatilite 0,5 × P: 1. koşu simülasyonunda Volatilite 0,6 × P ve üstünde oyuncu ilk katalogda takılıyor (8 tohumdan 0'ı bitirdi); 0,5 × P'de 8/8 bitiyor. Analiz 0,6 × P'de sorun yok.
- Hatıra (önceki koşunun katalogları) ×0,5 indirimi aynı.

## Belirteçler (`<style id="v74">`)
| Belirteç | Değer | Kullanım |
|---|---|---|
| `--sv74a`, `--sv74b`, `--sv74sh` | çapraz parlama + gümüş degrade + pah | panel levhaları, düğüm kutuları, Pati Dükkânı kartları |
| `--bk74`, `--bk74h`, `--bk74sh` | #4C525C → #2D3239 → #16191D → #22262C | siyah parlak kart ve düğmeler |
| `--wl74`, `--wl74sh` | #0C0F12 + iç gölge | para ekranı, prestij fişi |
| `--gr74`, `--gr74sh` | #3A4048 → #2A2F36 | yükseltme/mağaza kartı, Pati Ağacı kutusu |
| `--ink74` / `--lt74` / `--dm74` | #1E242B / #EEF1F5 / #9AA6B2 | gümüş üstü yazı / siyah üstü yazı / ikincil |
| `--au74` / `--cy74` / `--gn74` / `--rd74` | #FFC54D / #5ED8F5 / #57E39B / #FF8A8A | sol vurgu / sağ vurgu / para / uyarı |

## Kurallar
- Kayıt v53, yeni alan yok. Monitör 1048×778 ve masa değişmedi. Yeni `!important` yok (eski kurallar `--rk71*`, `--card-bg`, `--gold-*`, `--up-*`, `--tx-*` değişkenleriyle beslenir).
- Glow/neon/emoji yok; soluk renk yok (tüm metin/zemin çiftleri ≥ 4,5:1, smoke ölçer).

## Denge (sim, 8 tohum)
Bkz. `ofis/karar-gunlugu.md` 2026-12-11 ve `docs/denge-onerisi.md` "v74".
