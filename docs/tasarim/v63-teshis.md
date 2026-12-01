# v63 Teşhis — Bölüm 3'ün yeniden ölçümü (Faz 1)

Tarih 2026-12-01. Ölçülen dosya: `index.html` (v62, `deb8986`, değiştirilmedi).
Betikler: `tasarim/v63-maket/olc-teshis.js` (Playwright, ham sonuç `tasarim/v63-maket/teshis-olcum.json`),
`tasarim/v63-maket/kontrast-v63.js` (WCAG göreli parlaklık).
Durum: Koşu 2, Katalog 2 (Quasar), Bobby sahipli ve Lv1, Oto-Tur açık; masaüstü 1600×900, telefon 844×390, dSF 2.

## Özet: brief ile farklar

| # | Brief (Bölüm 3) | Ölçüm | Sonuç |
|---|---|---|---|
| 3.1 | Kasa–duvar kontrastı ~1,1–1,3:1 | **1,01–1,08:1** (6 odada) | Brief'ten de kötü |
| 3.1 | Çerçeve masaüstü 18/18/18, çene 68 | 18/18/18, çene 68 | Doğru |
| 3.1 | Telefon çerçeve 18 sahne px, çene ~68 | Temiz durumda 18 / 68 doğru. **Oto-Tur açıkken** `#autob` (OTO-TUR hapı, 56 sahne px) `#mon` içinde akışta kalıyor, ekranı 56 px aşağı itiyor: üst bant 74, çene **12** sahne px; `.chin` monitörün altından 40 sahne px taşıyor | **Yeni bulgu E8** |
| 3.2 | Kedi 48×48, köpek 40×42, ×4 | Doğru. Masaüstünde ikisi de 4 css px/sprite px | Doğru |
| 3.2 | "Telefonda ayrı ölçekler" | Telefonda ikisi de **aynı** `--apx` = 4,706 sahne px. Fark ölçekte değil **ızgarada**: köpek 160 css, kedi 192 css (köpek %83) | Brief kısmen yanlış; U4 asıl sorunu ızgara |
| 3.2 | Kedi paleti | 192 poz kombinasyonu (by×tail×eat×eye×ear×lick) tarandı: **15 renk**, brief listesiyle birebir: `#B8825A #8B5A3C #5A3724 #F3DFBA #E8CFA5 #CDB084 #8ECBF2 #4AA3E0 #1A1420 #FFFFFF #D98F8F #FF8A8D #EFE3C8 #3A2214 #0A0F2E` | Doğru. Not: `#3A2214` v62'de de kullanılıyor (kapalı göz, ağız çizgisi) |
| 3.2 | Köpek iki tanım | `dogGrid2` 2897 ve 2946'da; ikincisi geçerli (Dalmaçyalı). Kıyafetler `catGrid2/dogGrid2` sarmalayıcısıyla (satır ~4258) | Doğru |
| 3.3 | Dükkan toplamı 352 | Ürünler 346 + açma 6 = **352** | Doğru |
| 3.3 | Sticker `clamp(.02,.98)` | Doğru (satır ~4280) — ekranın her yerine bırakılabiliyor | Doğru |
| 3.4 | Bobby SEVİYE/KALDIRAÇ taşması | Masaüstü TR: SEVİYE **11 px** dışarı ($920M), KALDIRAÇ içeride; EN: SEVİYE 4,4 px. Telefon TR: SEVİYE **47,7**, KALDIRAÇ **55,1** css px; EN: 40,7 / 56,5 | Taşma doğrulandı. Sayılar fiyat metnine göre değişiyor (brief'teki 20/6, 54/66 başka fiyatla ölçülmüş) |
| 3.4 | Başka kartta taşma | Bu durumda yalnız `rb` (Bobby) kartı taşıyor | Diğer kartlar uzun fiyat/maks durumda Faz 3'te ayrıca ölçülmeli |
| 3.6 | `PATI=[10,20,40]`, `JPV=[2,4,8,16]`, ağaç 730 (208/246/276) | Doğru; Tecrübe dalı 0 Pati | Doğru |
| 1 | `!important` 2082 | **2082** | Doğru |
| 6.4 | `tasarim/v62-maket/kontrast.js` | **Dosya yok** | Yerine `tasarim/v63-maket/kontrast-v63.js` yazıldı |

## Monitör kontrast tablosu (duvar = `room-1 → room-2` gradyanı, iki uçla en kötü)

| Oda | v62 bugün | A ortalama | A en koyu ton (`#2F4DB4`) | A + oda belirteci* | B gövde `#24328A` | B kenar `#7CC8FF` |
|---|---|---|---|---|---|---|
| Varsayılan | 1,01 | 2,67 | 2,05 | 2,05 | 1,37 | 8,33 |
| Bordo Akşam | 1,03 | 2,72 | 2,09 | 2,09 | 1,39 | 8,49 |
| Orman | 1,02 | 2,27 | **1,74** | 2,32 | 1,16 | 7,08 |
| Kömür | 1,06 | 2,82 | 2,16 | 2,16 | 1,45 | 8,81 |
| Okyanus | 1,01 | 2,11 | **1,62** | 2,15 | 1,08 | 6,58 |
| Gün Batımı | 1,01 | 2,15 | **1,65** | 2,19 | 1,10 | 6,70 |

\* Orman, Okyanus, Gün Batımı için `--mon-face-1:#4166D2; --mon-face-2:#3D60D0` (A'nın en koyu tonu bu odalarda 2,0'ın altına düşüyor).
B'de gövde duvardan ayrılmıyor; ayrımı yalnız 3 px buz mavisi kenar sağlıyor (6,6–8,8:1).

## Yeni bulgular
- **E8 (telefon, Oto-Tur):** `#autob` monitörün içinde akışta; ekran 56 sahne px aşağı kayıyor, çene ekrana yer bırakmıyor ve `.chin` `#mon`'dan taşıyor. Çerçeve 30/76'ya genişlerken OTO-TUR hapı `position:absolute` ile çene bandına (ya da üst banda) alınmalı; yoksa sticker bantları ölçülemez.
- **E9:** Kedi ızgarasında kontur `V62.OL` ile `#3A2214` birlikte: göz kapağı/ağız çizgileri eski kahve, dış hat lacivert. Seçici kontur seçeneği bu ikiliği zaten kısmen yapıyor.
- **E10:** Masaüstünde kedi ve köpek aynı sprite px boyunda olsa da köpek ızgarası küçük olduğu için Bobby kediden %17 küçük görünüyor; 64×64'e geçişte köpeğin görünür boyu kedinin ~%90'ı olarak ayarlandı (maket).
