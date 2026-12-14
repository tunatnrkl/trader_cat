# v75 — Gümüş monitör, tek sağ panel, renkli kataloglar, yeni Prestij düzeni (2026-12-11)

Şartname: `docs/v75-prompt.md` (Taslak 4, psikolog 3 tur → "kusursuz"). Uygulama: `<style id="v75">` + "v75 BAŞLA … v75 SON" JS. Ekran: `docs/tasarim/v75-ekran/`.
Kayıt v53, yeni alan yok; para BigInt; denge değişikliği yok. Masa monitörü 1048×778 aynı, masa büyümedi. Yeni `!important` yok (JS `imp68` mevcut kalıp).

## Kullanıcı istekleri → uygulama
| İstek | Uygulama |
|---|---|
| Bilgisayar gümüş, pürüzsüz, parlak | Kasa #F2F4F7→#D8DCE1→ufuk çizgisi (%52)→#9EA5AE; keskin çapraz parlama bandı (`--sv75a`, lamba kapalıyken zayıf); fırça izi, vida, ızgara, LED kalktı |
| Mobilde sıkışık, çerçeve incelsin | Telefon çerçevesi 48/104 → 16/44 (`--frs/--frc`), ekran 1104×626 → 1104×718; yan paneller 336 → 368 (`fit75`); dokunma alanı ≥ 44 px |
| Katalogda sarı yazı yok, her katalog kendi renginde | K1 kobalt #5B8CFF / K2 bakır #FF9E6E / K3 lavanta #D4B8FF / K4 fuşya #F27BD0; tepsi o rengin siyahımsı tonu, kart degrade, başlıkta numara rozeti + boss simgesi; fiyat beyaz, yetmiyorsa gri + kilit (kırmızı değil); seviye nokta (`.dt75`); sıradaki dışındaki kilitli kartlar yarım boy |
| Mağaza ve yükseltmeler tek yerde | `#up68` `#right` içine taşındı: tek panel, tek kaydırma; Yükseltmeler → MAĞAZA başlığı → tüm ürünler; sayfa okları/açılır liste kalktı |
| Para sarı olabilir | Bakiye altın #FFC54D; yeşil yalnız kâr, kırmızı yalnız zarar |
| Tasarım değişsin (ör. prestij düğmeleri) | Prestij Merkezi: masaüstünde sol ray (← Masaya dön, başlık, Pati, dikey sekmeler, koşu özeti, en altta Yeni koşu), ortada ağaç, sağda tam boy ayrıntı + altta Al; telefonda üst çubuk + yatay dal çipleri. Fiyat rozeti düğümde (dolu = alınabilir, çerçeve = Pati yetmez, yok = ön koşul yok); seçili düğüm beyaz halka; Tecrübe 1–6 numaralı; Esc kapatır (prestij anında kapalı) |

## Kullanıcının söylemediği düzeltmeler
- Bildirim: masaüstünde sağ üstte kupa yanında tek satır, ekranın üstünü kapatmaz; telefonda ekran başlık satırında; Prestij açıkken telefonda altta. Hiç düğmeyi örtmez (smoke H6).
- Başla düğmesi gümüş-beyaz (`--pri75`), tek birincil; "Süre"/"Değişim" etiketleri; değişim 36 px.
- "Hazır! Başla'ya bas" yazısı açılış kartı/rozeti varken çizilmez.
- Açılış kartı ve açılış rozeti Prestij Merkezi açıkken gizli, kapanınca gelir.
- Ön koşulu olmayan düğümde "Önce: X" üç kez yazmıyor; yalnız düğmede.
- Paneller vidasız, monitörle aynı gümüş (biraz koyu).
- Telefonda kâğıt katalog %60, COİNLER başlığı gizli, para hedefi tek satır.

## Psikolog notu
3. turda psikolog, ilk taslaktaki yeşil bakiyeye itiraz etmediğini kabul etti: altın, "para" için en hızlı okunan renk; yeşil/kırmızı yalnız kâr/zararda anlam taşımalı. Sarı yazı yasağının yıldızları ve bakiyeyi kapsamadığı açıkça yazıldı.

## Ölçüm
Smoke 179/179 (QUICK 137/137). Konsol temiz. TR/EN, masa 1920×1080 ve telefon 844×390 ekranları `v75-ekran/`.

## v75b (2026-12-11, kullanıcı geri bildirimi)
- **Telefon çerçevesi orta ölçü:** 16/44 fazla inceydi → 30/72 (v74: 48/104). Ekran 626 → 676 yüksek, yan paneller 336 → 354 (`fit75` +18).
- **Prestij Merkezi v74 düzenine döndü** (kullanıcı: "önceki hali çok daha iyiydi, gümüş versiyonu"). Sol ray, fiyat rozeti, Tecrübe 1–6, "Masaya dön", ayrıntı değişiklikleri kalktı. Kalan: Esc ile kapatma, açılış kartı/rozeti Prestij üstüne çıkmaz, telefonda bildirim ağaç kutusunun üst kenarında.
- **Sol katalogun yapısı değişti** (renkler aynı): kutu içinde uzun satırlar yerine
  - başlık: büyük numara + boss simgesi + ad; altında 5 parçalı "açılan coin" çubuğu ve yıldız sayıları (`.pg75`);
  - coinler 2 sütun kare kart: simge üstte, ad ve fiyat altta; sol üst köşede seviye rozeti (`.lv75` "Sv n"), sağ üstte yıldızlar, en altta ince seviye çubuğu;
  - boss ve ikram iki sütunu kaplar (boss yatay kart, kırmızı çizgili kenar);
  - kilitli coin kısa yuva, "Sıradaki" kare kartta ilerleme çubuğuyla;
  - ikram açıkken o katalogun kartları kısalır (88), ikram ekranda kalır.
- Smoke: kart boyu 112 (ikramla 88), seviye rozeti beklentisi.
