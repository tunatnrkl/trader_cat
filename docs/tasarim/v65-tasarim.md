# v65 — kullanıcı düzeltmeleri + el yapımı Prestij Merkezi ve Pati Dükkânı (2026-12-02)

Şartname: `docs/v65-prompt.md` (kullanıcı: "bana sormadan o promtu uygula" → onay noktası yok).

## Kullanıcı düzeltmeleri (64c745c ve sonrası)
| İstek | Yapılan |
|---|---|
| Tema rengi düğmeleri, katalog kutularını ve bilgisayarı etkilesin; arka plan ayrı | Tema → `--gold-*` (düğmeler) + `--card-bg/--card-ln/--tab-bg` (katalog ve mağaza kartları, katalog sekmeleri) + `--mon-face-*` (kasa, çene, ayak). Oda rengi (`data-bg`) ayrı. |
| Grafik eskisi gibi düzgün, tırtıklı değil | v60'ta eklenen gürültü (`nzAt`) ve yarı-doğrusal dönüş kaldırıldı; v60 öncesi formül (`e=u²(3−2u)`) geri. Tam doğrusal denendi: tepelerde fiyat durmadığı için sim'de süre 4,6 → 10+ sa çıktı, reddedildi. |
| Kedinin gözleri arası çok açık | göz aralığı 11 → 7 sanat pikseli (gözlük kıyafeti de) |
| Otomasyon robot grafikleri | robot 18×18 → 32×32 yeni çizim (kafa, vizör ekran, göğüste mini grafik, palet); kutucuk grafikleri kârda yeşil / zararda kırmızı + dolgu, robot büyük |
| Kedi maması paketi yeni, masanın tam üstünde | 22×28 yeni paket (altın kıvrım, kırmızı kese, kedi etiketi), alt kenarı masa çizgisinde (852) |
| Kalemlik ve kahve kupası kalksın | kaldırıldı (buhar dahil) |
| Ağaçtan seviyeli grafik sakinleştirme ve kaldıraç artırma kalksın | `tc3` Sakin Grafik ve `tc1` Alet Çantası kaldırıldı; Tüccar kökü `tc2` Kendi Emeğin, `tc6` → `tc2`'ye bağlı; 40 düğüm (kural ≥ 40). Alınmışsa Pati iadesi (`pmig64b`). |

## El yapımı Prestij Merkezi ("kedi atölyesi")
- Başlık: çivili ahşap tabela "Prestij" + tebeşir notu ("3. prestij · Katalog 3 bitti"); büyük harfli üst başlık kalktı.
- Pati: piksel cam kavanoz (mor pati jetonları, Pati'ye göre dolar) + maskeleme bandında sayı.
- Sekmeler: klasör sırtı.
- Ayrıntı: kraft fiyat etiketi (delik + ip), dal rengi washi bant (küçük harf), seviye dikiş ilmekleri, "Şimdi: … → Sonra: …" tek satır, damga düğmesi (kırmızı, çift çerçeve; devre dışı kahverengi + neden).
- Alt: kara tahta "Bu koşu", silgi (Sıfırla), ok tabela (Yeni koşu). Dal adları küçük harf.

## Pati Dükkânı
- Kutusuz ürünler rafta; "Senin" yeşil çıkartma, "Kullanılıyor" altın kurdele.
- **Ayna:** ürüne dokun → kedi/Bobby aynada dener (kıyafet, forma, oda, tema, kap/sticker köşede); kayıt değişmez, "Bırak". Telefonda ızgaranın başında yatay.

## Testler
Smoke: v65 Prestij Merkezi kalıp kontrolü, Ayna gerçek tıklama, v53 göçü, gerçek tıklama akışı.

## Yeniden kalibrasyon (düzgün grafik + tc1/tc3 kaldırıldıktan sonra)
`UTH[2]`, `UTH[3]` sim ile yeniden; Altın Mama $4Sp → **$3Sp**. Doğrulama (8 tohum):
| | Koşu 1 | Koşu 2 | Koşu 3 | Koşu 4 | Toplam |
|---|---|---|---|---|---|
| Ortalama | 40,5 | 53,4 | 77,1 | 88,5 dk | **4,3 sa** |
| İyi | 18,1 | 27,3 | 36,3 | 40,5 dk | 2,0 sa |
Tekrar coin 2,3–2,5 dk, yeni coin 7,3–9,1 dk. Açık: koşu 1'de Bobby payı %62 (hedef ≤ %35); otomasyon koşu 2–3 %18–20.
