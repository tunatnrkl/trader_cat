# v79 tasarım notu (2026-12-16)

Şartname: `docs/v79-prompt.md` (kullanıcıyla birlikte yazıldı, "başla" ile uygulandı). Aşamalar ayrı kayıtlar: v79a, v79b+c, v79d+e+f.

## Uygulama
| Bölüm | Çözüm |
|---|---|
| §1–2 Ekonomi | Coin açılışı eski eşik sistemine döndü, eşik ×1,5; grafik genliği −%25 (+%100 → +%75, çöküş −%90 → −%67,5). |
| §3 Wi-Fi | Analiz'in yerine coin başına 8 Wi-Fi seviyesi; toplam Wi-Fi ping kademesini (1–8) belirler. Kötü kademede emir gecikir, donar; kademe 8'de bağlantı yok. Sıra V1 → W1–3 → V2 → W4–6 → V3 → W7–8. Monitörde ping göstergesi, masada 40 görünümlü modem. |
| §4 Kasalar | Bobby ve robotların ayrı kasası (`S.bw`, `S.rw`); boş kasada işlem açılmaz. Para kutusu 1–3 satır, altında ince çubuk (yüzde/sayı yok). Bobby Bankası uygulamasıyla aktarım (%10/%25/%50/Hepsi/elle). |
| §5 Monitör | Güç düğmesi (yeşil/kırmızı, tur sırasında kapanmaz), ekrandaki dişli (ayarlar), oda sağ üstünde yalnız Prestij: kısa tık "Basılı tut", 1,2 sn basılı → onay; Pati en çok koşu Pati'sinin %50'si. |
| §6 Masaüstü | 12 uygulama: Trading, Bobby Bankası, Otomasyon, Başarımlar, Galeri, Pati Dükkânı, Posta, Hava Durumu, Defter, Kamera, Çöp Kutusu, Not Defteri. Geri / Esc masaüstüne; tur sırasında Trading'den çıkılmaz ("Tur bitince"). Sarı noktalar yeni içerik. Fotoğraflar ayrı anahtarda (`trading-idle-foto`, en çok 12, 320×180). |
| §7 Başarımlar | 16 başarım, kademeli; ödül "Al · +X" ile elle alınır, puan sayarak artar. Toplam 989 puan ≈ 1,2 × dükkân. Eski başarım puanı korunur. |
| §8 Eğitim | Mağaza açılınca kedi Volatilite kartını spotla gösterir, yalnız fiyat düğmesi çalışır; para yetmezse "Gerisi benden." (kasa 0, yükseltme alınır). |
| §9 İkram kapağı | Su: kapağı çevir (540°), Süt: kulakçığı yukarı çek, Ton: halkayı kaldır + kapağı çevir, Altın Mama: dikişi yırt. Enter ile adım, RM'de tek dokunuş. Açılmadan dökülmez. |
| §10 Katalog kâğıdı | Kapalı küçük kitap: sırt, kıvrık köşe, el yazısı başlık (Caveat, OFL, base64 gömülü, ağ isteği yok), alt satırda boss adı; mağaza kâğıdı krem + lacivert. Sıcak hale nefes alır, RM'de sabit. Sürüklenir. |
| §11 Final | Sokak (zincir: doyan hayvan evine koşar, ev fışkırır) → mahalle ½ (büyük patlama, akıntılar komşu evleri uyandırır) → şehir ¼ (altın nehirler, meydanlarda fıskiye, %85) → dünya (96×96 dönen küre, %100 → başarım 16). Üstte "Beslenen" sayacı. Kapanış: ev altın dağın altında, gün batımı, kedi tırmanır ve uyur, Bobby uzanıp kuyruğunu sallar, "Herkes doydu." el yazısıyla, kararma, bitiş kartı. Atla → kapanış (başarım yok). |
| §5.4 Madalya | Final sonrası monitör çerçevesinin sol üstünde sallanan piksel madalya; tıklayınca kedi: "Bütün dünyayı doyurduk. Fena değil." |

## Kararlar
- Başarım puanları şartnamedeki ölçeğin ×0,18'i (dükkân toplamına göre); toplam 989.
- Final süresi (başsız tarayıcı ölçümü): tıklayarak ~1,5 dk, hiç tıklamadan ~2,2 dk + 10 sn kapanış. Her aşama tıklamasız da biter.
- Kasalar koşudan koşuya taşınmaz; nakit gibi her koşu 0'dan.

## Denge (sim, 8 tohum)
| Koşu | v78 | v79 ortalama | v79 iyi oyuncu |
|---|---|---|---|
| 1 | 74,9 | 120,3 | 56,5 |
| 2 | 70,2 | 141,9 | 48,4 |
| 3 | 51,2 | 115,2 | 58,8 |
| 4 | 37,5 | 141,1 | 72,5 |
| Toplam | ~234 dk | ~518 dk (8,6 sa) | ~236 dk |

En uzun adımlar (ortalama oyuncu): Nova (koşu 1) 53,5 dk, Zenith (koşu 2) 39,4 dk, Titan (koşu 1) 18,1 dk.
Toplam 8 saati aşıyor; şartname §12.3 gereği sayılar değiştirilmedi, kullanıcıya bildirildi. İlk koşuda ortalama 4 başarımın 1. kademesi (hedef 3–5).

## Ekranlar
`docs/tasarim/v79-ekran/`: masa ve telefon TR/EN, masaüstü, uygulamalar, ikram açma, katalog kâğıdı, prestij onayı, final aşamaları ve kapanış.
