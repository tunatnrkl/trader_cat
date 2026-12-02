# v63 maket ilerleme notu (Faz 1 + 2a, piksel sanatçısı + arayüz tasarımcısı)

Kural: `index.html`'e dokunulmadı; maketler `tasarim/v63-maket/` içinde; commit yok.
Yeniden üretim: `node tasarim/v63-maket/yap-eski.js && node tasarim/v63-maket/yap-kopya.js && node tasarim/v63-maket/sahne-v63.js`
ve `node tasarim/v63-maket/cek.js <sayfa.html> <çıktı.png> 1600 900` / `844 390`.

## Yapıldı
- [x] Faz 1: `docs/tasarim/v63-teshis.md` (ölçüm `olc-teshis.js` → `teshis-olcum.json`, kontrast `kontrast-v63.js`)
- [x] Sprite: `sprites-v63.js` (catGrid3, dogGrid3, catOutfit3, dogOutfit3, kitDraw, flat3, paletDenetim3), `sprite-sayfasi.html/.png`; palet denetimi GEÇTİ (kedi 15/15 renk, Bobby 12 renk, palet dışı yok)
- [x] Oyun kopyası katmanı: `v63-oyun.css`, `v63-oyun.js` (monitör A/B belirteçleri, çerçeve 30/76, stkZones/stkSnap, rozet SVG, cpS kısa fiyat, Bobby kartı ızgarası, apx3 ortak hayvan ölçeği)
- [x] Sahneler `png/`: mon-once, mon-A/B × 6 oda (+ `mon-A-6-oda.png`, `mon-B-6-oda.png`, gri `mon-gri-once-A-B.png`), cerceve-stickerlar/duzenle/uyari/uyari-birakinca, forma-odada, bobby-once/sonra × ucuz/uzun × TR/EN × masa/tel
- [x] Rozet SVG: `rozet-rsb|rsl|rbm|rkb.svg`
- [x] İkonlar: `ikonlar-v63.js` (42 + kese + makara), `png/ikon-sayfasi.png` (42/42 özgün)
- [x] Prestij: `prestij-ortak.js`, `k1-tirmalama.html`, `k2-defter.html`, `k3-mantar.html`, `fis.html`, `raf.html` → `png/k{1,2,3}-agac-{masa,tel}.png`, `png/fis-*.png`, `png/raf-*.png`

## Açık / sıradaki
- [ ] Kör test: `kor-test.md` hazır, ÇALIŞTIRILMADI (bu ajanda alt ajan aracı yok; görseli dışarı açma izni reddedildi) → Yönetici çalıştırmalı
- [ ] Dal vinyetleri 48×32: yalnız VIN[0] (kedi + monitör) çizildi, sayfalarda vinyet yerine iki ikonlu başlık kullanıldı
- [ ] Sticker çakışma (%40) ve 16 kapasite kuralı maket mantığında yok (yalnız bölge + en yakın nokta)
- [ ] Bobby kartı: diğer kartların (Volatilite, Kemik, robotlar…) uzun fiyat/maks matris ölçümü yapılmadı; maket yalnız `.sc.bob`
- [ ] Faz 3 notu: maket CSS'i `!important` kullanıyor (oyun katmanını ezmek için); uygulamada gölgelenen kurallar silinmeli (`.br` için index.html ~120, 318, 566-568, 743-748, 794-798, 1022; `#mon` için ~60, 585, 1928, 2203; `.stand` ~2212-2213)

## Kör test tur 1 (koordinatör çalıştırdı): A k1 2, B k2 2, C k3 3, D k1-tel 3, E fiş 3, F raf 3 (v62: 1)
## Tur 2 düzeltmeleri (yalnız K1 masa+tel, fiş, raf; K2/K3 bırakıldı) — YAPILDI
- Kesik çizgi refleksi kaldırıldı: etiket kartı, düğmeler, sekmeler düz; dikiş yalnız alınmış kumaş yamalarda (üst/alt), alınabilir yama/düğme/madalya = düz altın kenar; alınabilir/kilitli iplikler düz piksel çizgi
- "Al" → "Satın al"
- Kedi ağacı: dikey sisal direk + üst platform + iki halı kaplı yan platform (destek takozlu) + halı kaplı taban + belirgin turuncu yumak; eski "tahterevalli" ve kırmızı leke kaldırıldı
- Kilitli siluetler okunur: `LKC #7A8AD8` (kumaşa karşı 4,2:1), kilitli iplik `LKI #6F7FD0` (3,6:1), dolu ikon silueti (`ikonSilDolu`)
- Etiket ipi kaldırıldı; dal adları üçü aynı hizada (y 124) dal başlarında
- Tecrübe: cebe dikili 6 farklı kesimli turuncu kumaş yama (`txYama`)
- Fiş: piksel yazıcı (monitör A mavisi, yarık, LED, havalandırma, ayak), ahşap masa, düz (eğik olmayan) fiş, ui-monospace yazı, damga fişin önünde boş alanda (#6A3AAF), sağda birikim/alınabilir düğüm/sonraki koşu paneli
- Raf: formalarda yaka çeşidi (V / bisiklet / polo / patlet) + sağ kenar ve koltuk altı kıvrım gölgesi (`kitDraw`, palet denetimi yine GEÇTİ); piksel kaplar; rozetler rafta tek tek, kâğıt üstünde; her üründe kendi etiketi (ad + fiyat), adlarla çakışma yok; tema adları "Nane Tema" vb.; kategori tabelaları eşit genişlik; "52/54 Pati" aynı etiket stilinde koyu kırmızı yazı; 3 raf sırası ile boş alan dolduruldu
- Telefon: kurdele genişliği 78/86 px ("Otomasyon" sığıyor), ikon kutuları 32 px eşit; raf telefonuna kap rafı eklendi

## Kör test tur 2 (koordinatör): K1 masa 3, K1 tel 3, fiş masa 4, fiş tel 3, raf masa 4, raf tel 3
## Tur 3 düzeltmeleri — YAPILDI (son tur)
- K1 masa: her dalın kendi silueti — Tüccar merdivende tırmanır, Otomasyon sisal direğin iki yanında orta platformdan yukarı, Kasa iki ayaklı hamaktan iplerle aşağı sarkar; düğümler direğin üstüne binmez; zemin halısı; yumak orta platformdan iple sarkar; dal adları üstte aynı hizada; sağ sütunda Pati/satır, tam görünen sekmeler, kumaş dokulu etiket (renkli sol kenarlı kutu yok), "Sonraki koşu" satırı, Tecrübe cebi (notlar 13 px), Sıfırla + Yeni koşu
- Kilitli düğümler: koyu kumaş dolgu `#26357F` + düz `#7A8AD8` kenar + dolu siluet; madalya kurdelesi düz renk (sarı-siyah şerit yok)
- İkonlar: ortak ışık kuralı (`ikonRenk`: kontura bakan üst/sol kenar 1 ton açık, alt/sağ 1 ton koyu, tek beyaz parıltı); emoji benzeri 4 ikon değişti: tc5 pati izi, ot9 parıltılı kemik, ks5 yükselen grafik + pati, ks8 kedi kulaklı şemsiye
- K1 tel: tek çizgi dili (alınmış dal rengi, alınabilir düz altın, kilitli düz okunur), "Dükkan →" krem düğme, Sıfırla sol alta, çekmecede kısa açıklama, düğümler kenardan uzak
- Fiş: tırtıklı üst/alt kenar + kâğıt dokusu, yazıcıdan çıkan kâğıt ucu, "Ağaca geç" yazıcının ön tuşu, sağ panel yerine masadaki yapışkan not, duvarda katalog çizelgesi (1–3 bitti, 4 sıradaki), çekmeceli masa alt şeridi doldurur; Prestij 2 + 180+495=675 ağaçla tutarlı (ağaç başlığı 675 Pati)
- Raf: seçili kart diğerleriyle aynı dil, kart kumaş dokusu, raf/tabela ahşapları farklı damarlı (AHSAP(…, tohum)), kedi/Bobby poz çeşitliliği, satırlar arası boşluk kapandı, etiket adı 13 px, "54 Pati gerekir", sekmeler tam görünür; telefonda yalnız seçili kategori (formalar) + iki sekme + yuva durumu satırı, etiketler ekranda
