# v82 tasarım notu (2026-12-17)

Kaynak: `docs/v82-prompt.md` (kullanıcının uzun mesajı; "şartnameyi yaz, sonra sormadan uygula").
Kayıtlar: şartname `638c5ca`, v82a–d `1849bf6`, v82e+f (final + bu belge + ekranlar) ayrı kayıt.
Ekran görüntüleri: `docs/tasarim/v82-ekran/` (masa 1600×900, telefon 844×390 ×2; `masa-NN-…`, `tel-NN-…`).
Kod: "v82 BAŞLA … v82 SON" JS bloğu + `<style id="v82">`; final motorunda (`fn81Start`, v81 bloğu) yerinde değişiklikler `v82` yorumlu.

## v82a — hatalar + başarımlar
| İstek | Çözüm |
|---|---|
| Altın Mama kaba dökülürken paket ilk anda görünmüyor | Masa, telefon ve dikey ekranda, "Kediye ver" ve sürüklemeyle denendi; birebir canlandırılamadı (paket dökerken görünüyordu). Sağlam düzeltme: finalde paket, dökme sırası bitene kadar hiçbir adımda gizlenmez (`pourSeq` r≥3). |
| Su / süt / ton balığı açılınca, satın almadan ekranda düşme animasyonu | Kök neden v66'daki `treatDrop66`: ikram açılınca monitörün önünden `#tdrop66` düşürüyordu. Artık yalnız listedeki ikram satırı parlar. |
| Başarımlar 4×4, kutucukların arkası gümüş | `.al79.g82`: 4 sütun kare kutucuk (`--t82`, masa 126 px, telefon 116 px), gümüş geçiş #F4F6F9 → #B9BFC8, yazı #14204A; açıklama `title`'a, tamamlanana tik. Taşma yok. Ekran `01`. |

## v82b — masaüstü
- Klasör açılınca yalnız bilgisayarın içi kararır (`.fz82`, görev çubuğu `fo82`); monitörün dışı aydınlık kalır. Karartmaya dokununca klasör kapanır. Ekran `02`.
- Klasör çöpe atılınca içindekilerle birlikte silinir (`del81` sarmalı).
- Her silmede bilgisayarın içinde "Emin misin?" (`ask82`, `.dc82`): klasör için "«Diğer» klasörü ve içindeki 5 öge silinsin mi?"; odak Vazgeç'te; Esc = Vazgeç, Enter = seçili düğme, dışarı dokunma = Vazgeç. Sürükleyip çöpe bırakma ve sağ tık "Sil" ikisi de onaydan geçer. Ekran `03`.

## v82c — kamera
- 8 filtre (`S.set.cf82`): Normal, Siyah-Beyaz, Sepya, Sıcak, Soğuk, Gece, Piksel, Canlı; şerit çekim düğmesinin üstünde, önizlemeler sabit renkli örnek sahneden. Fotoğraf seçili filtreyle kaydedilir (piksel renk matrisi, Piksel = blok).
- Çekimden sonra sağ altta galeri küçük resmi (`.th82`, telefondaki gibi uçarak gelir); dokununca Galeri son fotoğrafta açılır. Ekran `04`.

## v82d — kedi tanıtımları
- Bütün kedili tanıtımlar (odak aracı `fc80`: masaüstü uygulamaları, Wi-Fi, ikram vb. + Volatilite eğitimi `cv79`): tek karartma, hedef ve kedi delikli (`clip-path` evenodd; kesişirse tek delik). Balon kedinin sol üstünde (sağ kenarı kedinin %30'u, alt kenarı kedinin üst %12'si), siyah #0B0B10 zemin, sarı #FFC54D yazı, kuyruk kediye bakar. Balon hedefle çakışırsa önce hedefin üstüne, olmazsa yanına kayar. Eski "hedefin yanındaki" kâğıt balon bu tanıtımlarda gizli. Ekranlar `05`, `06`.

## v82e — büyük final
Genel ilke: mama evlerin içini doldurmaz, **hayvanları besler**; yere dökülen mama evlerin, sokakların üstünü örter; hayvanlar her zaman mamanın üstünde görünür.

| Aşama | Ne değişti |
|---|---|
| 1 Sokak | Yalnız bizim ev dolar (beslenen hayvan sayısına göre pencereler alttan; 28'de tam, sonra kapıdan ve pencerelerden sokağa taşar). Diğer evler hiç dolmaz. Aynı anda 36 hayvan (eskiden 20), 0,25–0,6 sn'de bir gelir, kedi %60. Doyan hayvan kalp çıkarır, oturur, yürüyüp ekrandan çıkar. Dokunuş 60 tane (34), imleç 0,15 sn'de 8 tane (0,22 sn'de 5), dokunuş aralığı 90 ms. 40 beslenince mahalle. Ekran `07`. |
| 2 Mahalle | Boğaz haritasının ×4 kesiti, aynı izdüşüm, merkez C = 28,976° D / 41,044° K (Tarlabaşı–Dolapdere; sokak bloğu tamamen karaya düşsün diye Cihangir'in biraz kuzeybatısı). Gerçek kıyı (GEO81 'a') + elle eklenen Haliç, Galata Kulesi, köprüler, camiler, Kız Kulesi gerçek yerlerinde; çatılar karma üretim. Evler dolmaz: kalıcı **mama örtüsü** (2 px hücre, `dep2`) çatıların üstünü kaplar; 160'a kadar minik hayvan (7×5) en yakın mamaya koşar, yer, kalp çıkarır, bir süre dolaşıp kaybolur. Dokunuş: 46 px yarıçapta yağan taneler. 150 beslenince ya da örtü karanın %55'i olunca Boğaz. Ekran `09`. |
| 3 Boğaz | Altın örtü (`g3`) = mama; mahalle örtüsü aynı yere yazılır. 420 minik hayvan (3 px), altındaki hücrede mama ≥ 0,6 olunca beslenir (küçük kalp). Bizim ev mor-altın işaret. Ekran `11`. |
| 5 Dünya | Karada 360 hayvan noktası; ön yarıküredeyken çizilir, küreyle döner; mama altına gelince parlak nokta + kalp pikseli. Ekran `12`. |

**Harita uzaklaşması (fotoğraf küçülmesi yerine):** tek harita kamerası; seviyeler sokak z=16, mahalle 4, Boğaz 1. Geçiş 2,4 sn, z logaritmik + yumuşak başla/bitir. Kaba katman (yeni aşama, canlı) altta kendi büyütmesinde, ayrıntılı katman (önceki aşamanın son karesi) üstte `z/zn` ölçeğiyle; ayrıntılı katman kenarlardan içe yumuşak maskeyle (s 1 → 0,6) ve saydamlıkla (s 0,85 → 0,45) kaybolur. Mahalle → Boğaz'da kamera merkezi C'den Boğaz merkezine 1/z ile kayar; son kare Boğaz aşamasının ilk karesiyle aynı. Geçiş sırasında hayvanlar ve mama yerinde durur, sonra yeni ölçeğe taşınır. RM: 600 ms solma. Ekranlar `08`, `10`.

**Ölçümler (masa):**
- Geçişte z tekdüze azalır, 4 köşe pikseli hiçbir karede boş değil, karenin ortalama rengi ardışık karelerde en çok ~2 değişir (sınır 18).
- Kare başına iş: sokak ~1 ms, mahalle ~2 ms, Boğaz ~3 ms, dünya ~7 ms; telefon (844×390) ≤ 2,5 ms.
- Dokunmadan süre: oda ~48 sn (v81 ölçümü) + sokak 41 + mahalle 33 + Boğaz 47 + uzaklaşma 6 + dünya 50 + kapanış 11 ≈ **3,9 dk** (v81: 4,3; şartname ~4–4,5). İlk ölçümde mahalle 19 sn sürdü (kalıcı örtüye çok hayvan geliyordu) → dokunmadan otomatik besleme 1 sn'de 4 tane, hayvan gelişi 0,3 sn; dokununca/imleçle hız aynı.

**Haliç:** Natural Earth 10 m kıyısında Haliç yok (çok dar). Orta çizgi + genişlik (m) listesi `HAL82` ile kara maskesinden oyulur; mahalle ve Boğaz aynı suyu kullanır (Boğaz'da da artık Haliç var; Süleymaniye haliçin güneyinde).

**Test arayüzü** (`window.fn81`): `zoom`, `fedS`, `cover`, `minis`, `homeFill`, `houseFills` (hep 0), `mini5`.

## Testler
Smoke 3y (v82): başarım ızgarası, ikram ön animasyonu yok, finalde paket görünür, klasör odağı + dışa dokununca kapanma, silme onayı (Vazgeç korur, Sil içerikle siler), kamera Sepya/Siyah-Beyaz ölçümü + küçük resim → galeri, Volatilite ve Wi-Fi tanıtım balonu konumu/renkleri (masa + telefon). 3y-e (v82 final): yalnız bizim ev, hayvan sayısı, uzaklaşma (tekdüze z, köşe, ortalama renk sıçraması), mahalle örtüsü + minik hayvanlar, Boğaz 420, dünya 360. Eski v81e/v80 final testleri yeni davranışa uyarlandı.

## Kayıt
Yeni kayıt alanı yalnız `S.set.cf82` (kamera filtresi; yoksa Normal). Denge değişmedi (sim gerekmez).

## Açık kalan
- Altın paket hatası birebir canlandırılamadı; oyuncu yine görürse cihaz/tarayıcı bilgisi işe yarar.
