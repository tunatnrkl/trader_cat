# v66 — uygulama notu (2026-12-03)

Şartname: `docs/v66-prompt.md` (EK 1 dahil). Kullanıcı: "tamam bunları yap".

## EK 1 (açılış akışı, masa)
- Bozuk ekran: lacivert zemin, kayan iki bant, ara sıra renk saçaklı sinyal kırığı, tarama çizgisi (beyaz karınca yok).
- Tamir $4 (`FIXT`): kendiliğinden düzelme yok; ekranın ortasında **Tamir et · $4** (`#fix66`), yetmiyorsa "$X gerek".
- Nakit $0: kedi balonu "Bu seferlik benden!" (`catSay66`), mama paketi "Ücretsiz".
- Sol katalog ilk mamaya kadar gizli (`S.cat66`); ilk mamadan sonra kraft **Katalog 1** kartı → dokununca katalog açılır.
- Mağaza ilk açılınca 3 adımlı etkileşimli volatilite eğitimi (`#vt66`, `S.vt66`; Ayarlar → "Volatilite eğitimi").
- Lamba ve mama paketi masa çizgisinde; lamba dokununca açılır/kapanır (`S.set.lamp`); yeni kraft mama çuvalı; kedinin gözleri yakın.

## Ekonomi (tek büyük denge değişikliği)
- §4.1 **Piyasa yumuşar**: aşamada 10 dk'dan uzun kalınırsa eşik ve ikram fiyatı dakikada %8 düşer, en çok %65 (`SOFT`, `softK`; süre yalnız oyun açık ve görünürken sayar; `#soft66` notu).
- §4.2 Bobby koşu 1'de ×0,5 (`gB`), koşu 2+ yeni katalogda bot kazancı ×0,6 (`gN`), Kendi Emeğin oyuncuya +%10/sv (`gP`).
- §4.3 Koşu başı nakit `cash0` = [2, 50, 1.200, 30.000] × Kestirme çarpanı.
- UTH 4 koşu yeniden kalibre (`sim --kalibre r 9 H 8 2.5`), ikram `ITEMP` 7M / 8T / 9Qi / 2.5Sp.
- §4.4 İkram satırında tahmini süre (~X dk, nakit artış hızının üstel ortalaması) + alt metin "Kedinin bu koşudaki büyük ikramı".
- §4.5 **Altın seri** (yalnız oyun bitince rafta, `cosVis`): Altın Rozet 60, Saray Kabı 80, Altın Forma 120.

### Doğrulama (sim, 8 deneme)
| Profil | K1 | K2 | K3 | K4 | Toplam | Not |
|---|---|---|---|---|---|---|
| ortalama | 45 | 60 | 81 | 87 | **4,55 sa** ✓ | Bobby payı K1 %8 ✓ |
| gerçekçi | 48 | 57 | 75 | 97 | 4,6 sa | K4 oyuncu payı %36 ✓ (önce %5) |
| temkinli | 91 | 130 | 175 | 214 | **10,2 sa** ✗ | önce ~13 sa; yeni coin K1 18 dk, K4 13 dk |
| iyi | 21 | 28 | 41 | 40 | 2,2 sa (k=.04 ile) | |

Temkinli hedef (≤ 7 sa, yeni coin ≤ 14 dk) tutmadı: temkinli oyuncunun kazancı bileşik büyüdüğü için eşiği düşürmek süreyi az kısaltıyor. Kural gereği oturumda ikinci büyük denge değişikliği yapılmadı; sonraki tur önerisi: temkinli profile koşu 1'de ucuz başlangıç yükseltmeleri ya da yumuşamanın 6 dk'da başlaması (ortalama etkisi sim ile ölçülmeli).

## Tasarım
- D1 ana menü: kraft kedi mektubu, kırmızı "Devam et" damgası (kayıt varsa), ahşap Ayarlar tabelası.
- D2 başlıklar cümle düzeni (sağ panel robot kartı, açılış kartı dahil); "Hazır! Başla'ya bas".
- D3 Ayarlar: test seçenekleri yalnız `?test` ile; ahşap başlık tabelası.
- D4 final: kedinin teşekkür mektubu + "Oyunun fişi" (süre, Pati, açılan coin, koşular); yeşil ok "Yeniden oyna".
- D5 Prestij Merkezi koşu içi: "Kapat" kapı tabelası, kara tahtada ★ sarı · ★ mavi · sarsıntı x/2; tamamlanan düğüm yeşil "Tamamlandı" damgası.
- D6 dükkân: "Kullan" kraft askı etiketi, kullanılan üründe düğme yok; kara tahtada "Rafta N · Senin X/N · Pati".
- D7 telefon ağaç dal sekmeleri ahşap tabela, seçili öne çıkar.
- D8 otomasyon: robot 56 px (telefonda 88), sağda doğruluk ve kaldıraç pipleri, boş kutu raf + priz çizimi "Robot yuvası".
- D9 ikram açılınca kart yerine ikram masaya düşer, liste satırı parlar; aynı şerit iki kez çıkmaz.
- D10 `araclar/qa/v62-ekran.js`: nakit `ITEMP`'e göre, sahnede beklenen öğe yoksa "KALDI".

## Test
- `node araclar/qa/smoke.js` (+ para-prestij denetimi, `araclar/qa/para-prestij.js` 73/73), konsol testleri 4/4.
