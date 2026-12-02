# v62 görsel uygulama (S5–S8) — ara durum notu

Görev: onaylı maket `tasarim/v62-maket/` (ONAY 1) görsel sistemini `index.html`'e uygulamak. Commit/push YOK (Yönetici yapar).
Yedek: `yedek/index-v62-gorsel-oncesi.html` (değişiklikten önceki dosya, commit 11ac58a ile aynı).

## Nasıl çalışılıyor (devralan ajan için)
- Kaynaklar scratchpad'de değil, **doğrudan index.html'de**: `<style id="v62">` (belirteçler + v61 kaplamasının belirteçlerle yeniden yazımı + v62 bileşenleri) ve
  dosya sonundaki `/* v62 GÖRSEL BAŞLA */ … /* v62 GÖRSEL SON */` JS bloğu. v61 `<style id="v61">` bloğu silindi (kuralları v62'ye taşındı);
  v61c içindeki eski oda/tema renk satırları silindi (EK P değerleri v62'de).
- Ekran görüntüsü aracı: `node araclar/qa/v62-ekran.js <klasör> [masa|tel|hepsi] [sahne-regex]` (EK R sahneleri, DPR 2, 256 renge indirger).
  "Önce" görüntüleri: `TI_URL=file:///home/user/trader_cat/yedek/index-v62-gorsel-oncesi.html node araclar/qa/v62-ekran.js docs/tasarim/canli/v62/once`.

## Yapılanlar
- [x] Önce görüntüleri (EK R, masaüstü + telefon, TR + 3 EN): `docs/tasarim/canli/v62/once/`
- [x] S5 belirteçler (7.2/7.4/7.5/7.9 birebir), Inter gömülü woff2 alt kümesi (500/700/800, ~68 KB), eski değişken adları belirtece bağlandı
- [x] Kasa kartı (DOM, "$21.84M", SONRAKİ HEDEF + ilerleme, 600/300 ms sayaç), katalog sekmeleri (katalog rengi, şerit, onay), katalog başlığı,
      coin satırı (glif ikonları EK H.2, durumlar, yıldız pipleri, sonraki kilitli coin adı/fiyatı), mağaza kartı + fiyat çipi birikimi, monitör, üst/alt şerit,
      kaldıraç segmenti, BAŞLA/SAT, bildirim/tost/modal, Bobby enerji hapı
- [x] S6 oda katmanı `#room` (duvar, raf, baskı, pencere + şehir ışıkları, zemin, masa + ahşap ön kenar, lamba ışık havuzu, vinyet) ve `#room2`
      (lamba, kupa + buhar, kalemlik — monitörün önünde); kedi masada, Bobby minderde, tek piksel ölçeği (`--apx`, tam sayı cihaz pikseli)
- [x] Menü (maket 6): canlı oda, kart, DEVAM ET, koşu bilgisi, Ayarlar + Prestij Merkezi, TR/EN + ses
- [x] Ağaç düğüm çipi/ad (42 düğüm), telefonda iki satır ad ve uzun harita; Koşu Özeti telefonda iki sütun
- [x] S7 ses (EK J: kâr, büyük kâr, zarar, likidasyon, çan, tık; gizli sekmede sessiz, 80 ms tekrar engeli) ve hareket (EK I.2–I.4, I.6), hareketi azalt

- [x] Konsol testleri (6) geçti, smoke 84/84, taşma 24/24; `!important` 2362 → 2077 (gölgelenen eski bildirimler silindi, görüntü farkı yok)
- [x] Kozmetik denetimi (kedi tacı, Bobby kovboy, altın kap, sticker, Orman oda, Nane tema; masaüstü + telefon), kontrast (41 çift + canlı sayfa AA), dokunma hedefleri
- [x] Sonra görüntüleri `docs/tasarim/canli/v62/sonra/` (51) + 4 önce/sonra birleşik görsel; belge `docs/tasarim/v62-tasarim.md` (puan tablosu, sapmalar)

## Durum: TAMAMLANDI (2026-12-01). Açık kalanlar `v62-tasarim.md` §11.
