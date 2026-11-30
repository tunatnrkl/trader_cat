# v61 Tasarım — "dengeli olgun" + Prestij Merkezi + Pati Dükkanı (2026-11-30)

Kullanıcı (11-30): "Tasarımı değiştirmemişsin. Güzel değilse değiştir; insan psikolojisine uygun, ne çok çocuksu ne çok ciddi.
Prestij ağacı bebek oyunu gibi, Scritchy Scratchy'deki gibi ciddi olsun. Oyunu şu an ciddiye alamıyorsun, kazandığın para önemsiz geliyor."

## Teşhis (önceki görünüm neden çocuksu duruyordu)
| Öğe | Etki |
|---|---|
| Her şeyde 3–5 px koyu "karikatür" kontur, alt kenarda 4 px oyuncak gölgesi | Çıkartma/oyuncak hissi; kart ve butonlar ağırlıksız |
| Yuvarlak kalın yazı tipi (SF Pro Rounded / Nunito, 800–900) | Okul öncesi uygulama tonu; rakamlar ciddiyetsiz |
| Plastik parlak kobalt monitör, renkli hap etiket, iki LED | Oyuncak bilgisayar; "borsa terminali" değil |
| Bakiye rakamları kalın konturlu, `$` yok | Para "puan" gibi; değer hissi zayıf |
| Beyaz güneş patlaması rozeti, kalın altın çerçeveli kutular | Bebek oyunu ödül dili |

## İlke (ogrenilenler.md ile uyumlu)
Renk korunur (lacivert/kobalt/altın/nane — grafit/soluk denemeleri "cansız" bulunmuştu). Olgunluk **biçimden** gelir:
1. **Yazı:** sistem sans (iPhone'da SF Pro Text), 600–750 ağırlık, para ve yüzdelerde hizalı rakam (`tabular-nums`), bakiyede `$`.
   Ciddi rakam = ciddi para (değer algısı). Küçük büyük harf etiketler (harf aralığı) bilgi hiyerarşisi verir.
2. **Kenar ve derinlik:** 1 px ince kenar + yumuşak gölge (fiziksel ağırlık), kontur yok; köşeler 9–20 px (dostça ama oyuncak değil).
3. **Monitör:** ince çerçeveli modern ekran, sade marka yazısı, tek güç ışığı, ince ayak — "gerçek işlem ekranı".
4. **Renk anlamı:** altın = para ve ana eylem, nane = kâr, mercan = zarar (sert kırmızı değil, kaygı yükseltmez).
5. **Sıcaklık kalır:** piksel kedi ve Bobby, kıyafetleri, kedinin konuşmaları, stickerlar → "ne çok ciddi".
6. **Bildirimler:** tek dil — koyu kart, ince kenar, kısa başlık + alt satır; patlama/parlama yok.

## Prestij Merkezi
- İki sekme: **Pati Ağacı** ve **Pati Dükkanı**. Üstte prestij seviyesi ve Pati bakiyesi.
- Ağaç: koyu tuval (noktalı ızgara), ince bağlantı çizgileri (alınmış yol altın), ikonlu kare düğümler. Durumlar:
  kilitli (kesik kenar, soluk) · alınabilir (dal renginde kenar) · alınmış (dal tonunda dolgu) · tamamlandı (köşede ✓).
  Sağda bilgi paneli: dal, ad, seviye çubuğu, açıklama, **Şimdi / Sonraki** etkisi, ön koşul, satın al, piyasa seviyesi.
  Not: Scritchy Scratchy'nin ekranına bu ortamdan erişilemedi (inceleme siteleri ağda kapalı); çizgi "minimal, okunur" yorumlarına
  ve yaygın strateji oyunu yetenek ağacı diline göre kuruldu.
- Telefonda kök düğüm gizli (seviye başlıkta), satırlar yeniden aralıklı, yazılar ≥30 sahne px.

## Pati Dükkanı (kozmetik)
- Prestij Merkezi'nde **2 Pati** ile açılır; açılınca bilgisayarın altında masada "PATİ DÜKKANI" düğmesi belirir.
- 6 kategori, her biri ≥5 eşya, 1–9 Pati: kedi kıyafeti (6), Bobby kıyafeti (6), mama kabı (5 + klasik), bilgisayar stickerı (8),
  oda rengi (5 + gece), tema rengi (5 + altın). Kıyafetler piksel sprite ızgarasına çizilir (animasyonla hareket eder);
  kap rengi kedi ve köpek kabına; oda/tema `html[data-bg|data-th]` CSS değişkenleri.
- Stickerlar bilgisayarın herhangi bir yerine sürüklenir (düzenleme kipi, "BİTTİ"), konum yüzde olarak kayıtta.
- Kozmetik yalnız görünüş, gücü etkilemez; prestijde ve yeni koşuda korunur (`S.cos`). Ek gelir: her boss coin açılınca +2 Pati.

## Kod
- CSS: `<style id="v61">` (genel tasarım) ve `<style id="v61c">` (Prestij Merkezi, dükkan, sticker, oda/tema) — `</head>` öncesi son bloklar.
- JS: `KF` sistem fontu; `odoDraw` temiz rakam; `menuInit` sarmalayıcı (marka yazısı); "v61 PRESTİJ MERKEZİ" bloğu
  (`COS`, `COSC`, `catOutfit`, `dogOutfit`, `BOWLS`, `STKR`, `renderStk`, `stkEdit`, `applyCos`, `treeHTML`, `treeBodyHTML`, `shopHTML`, `openTree(force,tab)`).
- Kayıt: `S.cos={shop,own,eq:{cat,dog,bowl,bg,th},stk:[{id,x,y,r}]}` (yoksa varsayılan).
- Görüntüler: `docs/tasarim/canli/v61/`.
