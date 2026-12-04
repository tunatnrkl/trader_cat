# v67 tasarım belgesi (2026-12-04)

Şartnameler: `docs/v67-prompt.md`, `docs/v67b-volatilite-prompt.md`.

## v67b volatilite
- Yalnız her kataloğun 1. coinine (Pebble, Quasar, Aurora, Eclipse) 64 dönümlü yeni bir 1. seviye eklendi; 1→2 fiyatı coin fiyatının 2/5'i.
- Diğer seviyelerin fiyatı ve etkisi değişmedi (`genK` 1. coinlerde bir sıra kaydırır). Diğer 16 coin aynen.
- Göç: `vm67` yoksa dört 1. coinde `cl+1`; `vm67` var `vm68` yoksa yalnız Pebble `+1`.
- Sim (8 koşu, ortalama): 46 / 61 / 79 / 99 dk, toplam ~4,7 sa.

## Açılış kartları
- `revealCard67`: kart sol (katalog) ya da sağ (mağaza) panelin üstünde; odak katmanı açıkken bekler; tıklama + pointerup yedeği; 10 sn sonra nabız.
- Mağaza tamirden sonra kendiliğinden açılmaz; "Yeni: Mağaza" kartı çıkar (`S.shop67`, eski kayıtta `shopOn` → 1).
- Ana menüde küçük "Sürüm BUILD" satırı; `surum.sh` BUILD'i commit kısaltmasıyla günceller.

## §1 Ahşap kaldırıldı
- Menü, ayarlar başlığı (düz 24 px beyaz), Merkez tabelası, dükkân rafı ve kategorileri, detay kartı, fiş masası (`#2A2F6E` düz), final kartı lacivert.
- `--k1ahsap` artık tanımlanmıyor. Ahşap renkleri yalnız kullanılmayan eski K1 sahne kodunda (`sahne()`, `tahta()`, `AHSAP`) kaldı; ekranda çizilmiyor.

## §4 Prestij Merkezi
- Masaüstü: 3 dal sütunu (Tüccar, Otomasyon, Kasa) + Tecrübe sütunu + sağda detay. Telefonda dal sekmeleri (88 sahne px), seçili dal tek sütun.
- Düğüm durumları: alınabilir (altın kenar + "Al" rozeti), alındı, tamamlandı (yeşil), kilitli. İlk prestijde alınabilir düğümler bir kez nabız atar (`S.pulse67`, kenar rengi).
- Detay: "Al · N Pati", yetmezse pasif + "N Pati eksik" (kırmızı), tamsa "Tamamlandı".
- Dükkân: altın "12 Pati" hap, "N Pati eksik", yeşil "Kullan"; "Yok" kartı sonda; Bırak ≥ 44 px (telefon 88).
- Sticker yerleştirirken Merkez geçici kapanır, "Bitti" ile geri açılır.
- Sıfırla onayı "N Pati iade edilir. Tecrübe etkilenmez."; bildirim Merkez açıkken alt çubukta.
- Fiş: sayaç bitmeden "Ağaca geç" pasif; dokunuş sayacı atlatır. Şerit = fiş TOPLAM = eklenen Pati (`pzRows67`).

## §4.7
- Katalog başlığı tek satır: ad + ✓ (tamamlandı) + ★ sayıları + Hatıra harf rozeti (tam metin ipucunda).
- "Final ikramı" kısaltması; telefonda hedef fiyatı alt satırda; "Kedinin kabına sürükle" yalnız masadaki ipucunda, bildirimler "İkram hazır".

## Geliştirici
- Ayarlar → Geliştirici: sonraki coini aç, ikramı aç ve al, koşuyu bitir, +100 Pati, koşuya git 1–4, oyun hızı, eğitimleri sıfırla. `?dev` ile sabit çubuk.
