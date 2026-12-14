# v65 PROMPT — Prestij Merkezi ve Pati Dükkânı: el yapımı tasarım + işlev iyileştirmeleri

> Yönetici 2026-12-02'de yazdı; kullanıcı "bana sormadan o promtu uygula" dedi → **ONAY noktası yok**, önerilen her şey uygulanır.
> Taban: dal `claude/wizardly-cerf-wfimtx` @ `64c745c` (v64 + kullanıcı düzeltmeleri).
> Kullanıcı (aynen): *"prestij sistemi çok yapay zeka gibi görünüyor onu düzelt … prestij sisteminin tasarımını yenile … daha sonrasında prestij sistemini ve dükkanı iyileştirmek için tasarım da dahil olmak üzere özel ayrı bir promt yaz kendi kendine en detaylı şekilde ve bana sormadan o promtu uygula"*

---

## 1. Değişmez kurallar
- Tek dosya `index.html`; kayıt anahtarı/formatı bozulmaz (bu tur kayıt alanı eklenmez; yalnız görünüm + mevcut alanlar).
- Para BigInt; tek işlem formülü; saf bölüme **dokunulmaz** (bu tur ekonomi değişikliği yok).
- Soluk renk yasak; glow/neon/emoji yok; kulüp adı/arma yok; yeni CSS'te `!important` artırılmaz (gerekirse `#stage#stage#stage #ptree.p63 …` özgüllüğü).
- Metin TR + `I18N.en`, gösterimde `L()`. Ağaç ≥ 3 dal, ≥ 40 düğüm (şu an 40). Pati ana ekranda görünmez.
- `araclar/surum.sh` ile kayıt (smoke geçmeli). Model adı repoya yazılmaz.

## 2. Teşhis — neden "yapay zekâ yapımı" görünüyor (v64 ekranı)
| Öğe | Bugün | Neden yapay duruyor |
|---|---|---|
| Başlık | büyük harfli, harf aralığı açık üst satır "PRESTİJ 3 · KATALOG 3 TAMAMLANDI" + kalın "Prestij Merkezi" | hazır panel şablonunun imzası |
| Pati sayacı | yuvarlak köşeli kutu, ikon + büyük sayı + "bu koşu +495" | gösterge paneli kalıbı |
| Ayrıntı kartı | hap etiket "OTOMASYON", "Sv 0/3", çizgi pip, açıklama, "ŞİMDİ / SONRAKİ" tanım kutusu, tam genişlik altın düğme, iki küçük dipnot | her SaaS kartının aynısı; bilgi hiyerarşisi tablo gibi |
| Alt şerit | ★ 7/15 +42 · ★ 2/15 +24 · Jackpot Gücü +9 … çip dizisi | istatistik çipi kalıbı |
| Düğmeler | "Sıfırla" lacivert kutu, "YENİ KOŞU · Katalog 1–4 →" yeşil kutu | aynı radius, aynı boşluk |
| Dükkân | kumaş kart içinde kumaş kart; her ürün aynı kutuda; seçince ne olacağını görmek mümkün değil | katalog ızgarası; deneme yok |
Ağaç sahnesi (merdiven, sisal direk, hamak, kumaş yamalar) el yapımı; **sorun etrafındaki çerçeve**. Çözüm: bütün çerçeveyi sahnenin içine çekmek (diegetik).

## 3. Tasarım dili: "Kedi atölyesi"
Her öğe odada gerçekten duran bir nesne gibi:
| Öğe | Yeni karşılık | Renk / ölçü |
|---|---|---|
| Başlık | iki çivili **ahşap tabela**, üstünde oyma yazı "Prestij"; altında tebeşirle küçük not "3. prestij · Katalog 3 bitti" | ahşap `#9A6236`/`#7A4A26` damar (mevcut `--k1ahsap`), yazı `#2A1608` 800 26px, tabela −1,5° |
| Sekmeler | **klasör sırtı** sekmeleri: tahtanın üst kenarına takılı; etkin olan öne çıkar | etkin `#FFB627` yazı `#1E1300`; diğeri `#22318A` yazı `#C9D2F5`; üst köşeler 10px, alt düz |
| Pati sayacı | **cam kavanoz** (piksel çizim, 20×24 sanat pikseli, içinde mor pati jetonları), önünde **maskeleme bandı** üstüne sayı | kavanoz cam `#9FD0F2`/`#5E8FC8` kenar, jeton `#C08BFF`/`#7C4FC8`; bant `#F3E6C8` yazı `#1E1A2A` 800 30px, +2° |
| Ayrıntı kartı | **kraft fiyat etiketi**: delikli, iple seçili düğüme bağlı izlenimi (üstte ip), dal rengi üstte **washi bant** şeridi | kraft `#D8B27A`, gölge `#A8834F` 0 4px 0; yazı `#2A1608`; washi bant dal rengi 14px, −2° |
| Seviye | pip yerine **dikiş** (alınan seviye dolu ilmek, kalan kesik ilmek) | `#2A1608` / `#A8834F` |
| Şimdi → Sonra | tek satır, el yazısı ritminde: "Sv 1 → 2 · +%10 kâr" | `#1F6B4E` (yeşil mürekkep) |
| Satın al | **lastik damga**: çift çerçeve, hafif eğik, mürekkep rengi | zemin `#C8323F`, yazı `#FFF3DC`, iç çerçeve `#FFF3DC` 2px, −1° |
| Devre dışı | damga üstünde neden yazısı ("Pati yetmez · 4/7", "Önce: Kendi Emeğin") | zemin `#6E5536`, yazı `#F3E6C8` |
| Alt şerit | **kara tahta** (arduvaz): "Bu koşu" başlığı, kalemler tebeşir satırı olarak | tahta `#22302E`, çerçeve ahşap `#7A4A26` 6px, tebeşir `#F2F0E6`, rakam `#FFD86B` |
| Sıfırla | **silgi** (pembe-gri iki renkli blok) | `#E8707F` / `#7E8CA8` |
| Yeni koşu | **kapı askılığı / ok tabela** | `#2DD4A7` yazı `#062018`, ok ucu clip-path |
| Tecrübe | mevcut kumaş cep (korunur) | — |

**Yasak kalıplar (kontrol listesi):** büyük harf + geniş harf aralıklı üst başlık; hap rozet; "ŞİMDİ / SONRAKİ" tanım kutusu; yan yana çipler; her şeyde aynı köşe yarıçapı; gradyan kart zemini.

## 4. Pati Dükkânı — tasarım + işlev
### 4.1 Görünüm
- Ürün kartlarının kutusu kalkar: ürün **rafta durur** (raf tahtası mevcut), adı küçük **asma etiket**, fiyat mevcut kraft fiyat etiketi.
- Sahip olunan ürün: köşede yeşil yuvarlak **"Senin"** çıkartması (`#1FCB8F`, yazı `#062018`).
- Kullanılan ürün: rafta altın **kurdele** "Kullanılıyor" (`#FFB627`, yazı `#1E1300`).
- Pati yetmeyen ürün: fiyat etiketi kırmızı yazı + "X Pati gerek" (mevcut davranış korunur, görünür neden).

### 4.2 Yeni işlev: **Ayna (dene)**
- Sol sütunda kategori tabelalarının altında çerçeveli **ayna**: kedi ve Bobby, şu an giydikleriyle (kıyafet + forma), 2× ölçek.
- Bir ürün kartına (düğmeler dışında) tıklayınca ürün **aynada denenir**: kıyafet/forma ilgili hayvanda, mama kabı kedinin önünde, oda/tema rengi aynanın arka planında (oda) ya da çerçevesinde (tema), sticker aynanın köşesinde.
- Aynanın altında küçük not: "Deniyorsun: Kraliyet Tacı · 38 Pati" ve "Bırak" bağlantısı. Satın alınmadan hiçbir kayıt değişmez.
- Ayna telefonda da görünür (kategori listesinin altında, daha küçük).

### 4.3 Dükkân başlığı
- Raf görünümünde de Prestij başlığı (ahşap tabela) ve kavanoz aynı; dükkân sekmesi etkin.

## 5. Prestij sistemi — işlev iyileştirmeleri
1. **Seçili düğüm ↔ etiket ipi:** seçili düğümün sağ üstünden ayrıntı etiketine giden ince ip (yalnız masaüstü; çizim: 2px `#A8834F` kesiksiz).
2. **Satın alma geri bildirimi:** damga basılır gibi 120 ms ölçek (1 → .94 → 1) ve düğümde mevcut "pop"; hareketi azalt açıkken yok.
3. **Etiket metni:** "Hemen uygulanır" / "Sonraki koşuda uygulanır" etiketi damganın üstünde kalır (v64).
4. **Kara tahta:** koşu içinde "Bu koşu: ★ 3 · ★ 1 · Sarsıntı 1/2"; prestij ekranında fiş kalemleri (Taze Su +65 …) satır satır, toplam altı çizili.
5. Sıfırla onay penceresi kraft kâğıt; "Vazgeç" / "Sil · +X Pati".

## 6. Kabul ölçütleri
- §3 yasak kalıpların hiçbiri Prestij Merkezi'nde yok (smoke: `.pc-t small` görünmez; `.p2-pill` görünmez; `.p2-nn` tanım kutusu yerine tek satır).
- Ayna: ürün tıklanınca aynadaki görsel değişir, `S.cos` değişmez; satın al/kullan akışı aynen çalışır.
- TR/EN, masaüstü 1600×900 ve telefon 844×390'da taşma yok; gerçek tıklama akışı (smoke 3g) geçer.
- Ekran görüntüleri `docs/tasarim/canli/v65/`.

## 7. Çalışma sırası
1. Prestij başlığı + kavanoz + sekmeler. 2. Kraft etiket (ayrıntı) + damga + dikiş. 3. Kara tahta + silgi + kapı. 4. Dükkân rafı + çıkartmalar + kurdele. 5. Ayna. 6. Testler, görüntüler, belge (`docs/tasarim/v65-tasarim.md`), kayıt.
