# v64 — prestij, ikram, fiyatlandırma, hata avı (2026-12-02)

Şartname: `docs/v64-prompt.md`. Kullanıcı: "kedi ve bobby eski halinin yüksek çözünürlük hali olsun ve aynı boyda olsunlar yani kedi ufak küçülsün kalan promtu uygula".
ONAY 1–7 önerilen varsayılanlarla uygulandı; ONAY 5 (çizim) kullanıcı kararıyla: v63 64×64 çizimler kalır, kedi Bobby boyuna küçülür.
ONAY 0 (dalı `main`'e alma) **cevapsız → yapılmadı**; canlı site hâlâ eski sürüm.

## Commitler
| Aşama | İş | Commit |
|---|---|---|
| 1 | Kedi = Bobby boyu (53/60), sürüm etiketi `BUILD`, cihazda hata kaydı (`trading-idle-hata`), `?debug`, Safari: `-webkit-mask-image`, `structuredClone` yedeği | 4dc2229 |
| 2 | Hatıra, ikram fiyatları, kalibrasyon, ağaç 1065, Kestirme/Eski Defter, koşu içi ağaç alımı, ücretsiz dükkân, final Pati, final ekranı, v53 göçü, göç işareti hatası | 2527b0a |
| 2b | Hatıra sekme ipucu, koşu içi altbilgi | 6498d1b |

## Süre (sim, ortalama oyuncu, 8 tohum) — `araclar/denge/sonuc-v64.json` (git dışı)
| Koşu | Önce (v63) | Sonra (v64) | Tekrar coin | Yeni coin | İkram |
|---|---|---|---|---|---|
| 1 | 37,8 dk | 43,5 dk | — | 8,8 | 7,8 |
| 2 | 80,6 | 60,1 | 2,2 | 8,2 | 9,5 |
| 3 | 114,4 | 72,1 | 2,5 | 7,9 | 10,8 |
| 4 | 157,7 | 97,9 | 3,2 | 8,7 | 11,2 |
| **Toplam** | **6,5 sa** | **4,6 sa** | | | |
İyi oyuncu: 20,2 / 28,8 / 37,1 / 49,7 dk (2,3 sa). Hedef aralıkları (prompt 4.1) tutuyor.

## Fiyat tablosu (önce → sonra)
| Öğe | v63 | v64 |
|---|---|---|
| Taze Su | $2.5M (+ aşama eşiği %129) | **$5M**, boss açılınca görünür |
| Süt | $800B (+ %449) | **$8T** |
| Ton Balığı | $250Qa (+ %1480) | **$8Qi** |
| Altın Mama | $80Sx (+ %2710) | **$4Sp** |
| İkram aşama eşiği `UFD` | 129 / 449 / 1480 / 2710 | 0 / 0 / 0 / 0 |
| Hatıra katalog yükseltmeleri | ×cf (1+0,15·koşu) | ×0,5, cf yok (Eski Defter: −%20/sv) |
| Coin eşikleri `UTH` | v63 tablosu | `index.html` saf bölüm (koşu 2–4 Hatıra coinleri ~%25–45'e indi) |
| Pati Ağacı toplamı | 730 | **1065** (Tüccar 284, Otomasyon 328, Kasa 453); kökler 5 |
| Final Pati tabanı `PATI[3]` | 230 | **385** |
| Dükkân açma | 15 Pati | **0**, ilk prestijde kendiliğinden |
| Dükkân ürün toplamı | 706 (45 ürün) | değişmedi |

## Pati (sim, ortalama)
| | Koşu 1 | Koşu 2 | Koşu 3 | Final |
|---|---|---|---|---|
| Pati | 101 | 277 | 496 | 654 |
| Birikim | 101 | 378 | 874 | 1528 |
| Ağaç kapsaması (1065) | %9 | %35 | %82 | %100 + 463 dükkâna |

## Ağaç değişiklikleri
- `ks10` Boss Ödülü → **Kestirme** (96 Pati, Piyasa Hafızası'nın ardılı): 3. koşudan itibaren Katalog 1 bitmiş başlar, en az $600K nakit. Boss yıldızı +6 Pati Pati bolluğunda zayıftı.
- `ks11` Sabır → **Eski Defter** (10/22): Hatıra yükseltmeleri sv başına −%20. Sabır, ikram eşiği kalkınca anlamsızdı.
- Ağaçtan **koşu içinde** satın alma (etiket: "Hemen uygulanır" / "Sonraki koşuda uygulanır": `SONRAKI=['ks1','ot1','ot2','ot3','ot6','ks10']`). Sıfırla yalnız prestijde.

## Kayıt v52 → v53 (`pmig53`)
Ağaç Pati'si **eski** maliyetlerle iade, ağaç boşaltılır (`g1`, hediye `ot1`, Tecrübe kalır), `S.pr ≥ 1` → dükkân açık, bitmiş oyuna +155 Pati.
**Bulunan v63 hatası:** `newRun`/`resetAll` kaydı yeniden kurarken `pmig52` kayboluyordu → sonraki her yenilemede v52 telafisi tekrar veriliyordu. Düzeltildi (işaretler korunur).

## Hata avı
- Ayarlar: `Sürüm v64 · <commit> · <tarih>` (`araclar/surum.sh` günceller) ve "Hata kaydı · Kopyala".
- `window.onerror` sayfanın en başında; eski Safari'de sözdizimi hatası da kaydolur.
- `?debug`: dokunulan hedefi çerçeveler.
- Gerçek Safari/WebKit'te **doğrulanmadı** (ortamda yok). `:has(` kuralları (18) tek tek denetlenmedi.

## Yapılmayanlar / sapmalar
- Otomasyon payı koşu 2–3'te %17–19 (hedef %25–35); koşu 1'de Bobby %41 (hedef ≤ %35). Bobby/robot fiyatları bu tur değişmedi.
- Kedi/Bobby yeni pozları, ifadeler, yürüme/yeme/içme animasyonları: kullanıcı mevcut çizimi istedi → yapılmadı.
- Dükkân fiyatları yeniden türetilmedi (toplam 706 zaten hedef aralıkta).
- Kayıt ve sim çıktısı JSON'u `.gitignore`'da.
