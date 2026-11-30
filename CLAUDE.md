# Trading Idle — Proje Notları

Tek dosyalık (HTML/CSS/JS, bağımlılıksız) pixel art idle trading oyunu, TR/EN. Tüm oyun `index.html` içinde.
Ayrıntılı kod haritası: `docs/kod-haritasi.md` (satır numaraları yaklaşıktır, kod değiştikçe kayar — `grep -n` ile doğrula).

## Oyun özeti
- Oyuncu coin grafiğinde dipten alıp tepeden satar; kaldıraç kâr/zararı katlar; volatilite seviyesi arttıkça grafik sakinleşir.
- 4 katalog × 5 coin = 20 coin; her kataloğun 5. coini "boss" (ani çöküş, `K.crash`).
- Bobby (köpek) ve en fazla 4 robot (Otomasyon Merkezi) otomatik işlem yapar.
- **Prestij (v60):** 4 koşu (`S.pr` 0..3). Koşu r'de yalnız Katalog 1..r+1 açılır. Son kataloğun boss'u açılınca listede boss'un altında
  **kedi maması** açılır (aşama kârıyla), alınıp kediye yedirilince prestij: Pati puanı + **Pati Ağacı** (12 düğüm, 3 dal), koşu baştan.
  4. koşuda mama = final (`endGame` / `playFinal`). Prestij başına kazanç +%15, zarar −%15; telafi: mağaza fiyatları +%15 + kalibre eşikler.
- Ekonomi v2 ve prestij ayrıntısı: `docs/prestij-ekonomi-v2.md`. Hedef: ortalama oyuncu için coin başına ~8 dk (her koşuda).
- **Prestij Merkezi (v61):** Pati Ağacı + **Pati Dükkanı** (2 Pati ile açılır, masada düğme): kedi/Bobby kıyafeti, mama kabı, bilgisayar stickerı
  (bilgisayarın her yerine sürüklenir), oda ve tema rengi — yalnız görünüş, `S.cos`, prestijde korunur. Boss coin başına +2 Pati.
- **Tasarım (v61, kullanıcı 11-30):** "dengeli olgun" — ne çocuksu ne aşırı ciddi. Renk aynı; sistem yazı tipi + hizalı rakam, ince kenar,
  yumuşak gölge, ince çerçeveli monitör, sade bildirim kartı. Karikatür kontur, oyuncak buton, yuvarlak kalın font geri gelmez. `docs/tasarim/v61-tasarim.md`.
- Mobilde PWA, ekran yatay (dikeyde CSS ile döndürülür).

## Değişmez kurallar
- **Kayıt:** localStorage anahtarı `trading-idle-save`, sürüm alanı `v` (`defS()`). Kaydı bozmak yasak. Yeni alan eklenirse eski kayıt varsayılan değerle yüklenmeli (`loadSave` migrasyon bloğu).
- **Para BigInt:** 1 $ = 10000 birim (`D()`, `P()`, `cp()`). Para hesabında float kullanma.
- **Tek işlem formülü:** `calculateTradeResult(b,s,lev,stake,m)` — oyuncu, Bobby ve robot hepsi bunu kullanır. `m` (isteğe bağlı) prestij/ağaç düzeltmesidir (`tmod(w,t)`); testler `TMOFF` ile düzeltmesiz çalışır.
- **Ekonomi tabloları saf bölümde** (`/*PURE-START*/` … `const BONEC`): fiyat merdiveni `PRICE`, `STK`, `BTM/RTM`, `TREE`, `econ`, `UTH/UFD`. Denge simülasyonu (`araclar/denge/sim.js`) bu bölümü doğrudan yükler; burada değişiklik yaparken kalibrasyon çalışıyorsa sonucu bozar.
- **Eşik değişikliği = simülasyon:** `node araclar/denge/sim.js index.html 5 --kalibre <koşu> 9 8` (her koşu ayrı süreç, paralel çalışabilir); sonra `node araclar/denge/sim.js index.html 8 etiket` ile doğrula.
- **Yeni metin:** Türkçe yazılır, İngilizcesi `I18N.en`'e eklenir, gösterimde `L()` kullanılır. Not: bazı fonksiyonlarda yerel `const L` global `L()`'yi gölgeler.
- Kayıt sürümü 50 (v60): yeni alanlar `pr, pati, patiT, tree, fu, rt, runs, rs, pz`. v61: `cos` (kozmetik; yoksa varsayılan). `"pr"` alanı olmayan kayıt eski sayılır: açık en yüksek katalog = koşu, geçilmiş kataloglar için Pati verilir, para yeni fiyat merdivenine ölçeklenir.
- Kayıt formatı ve anahtarı asla bozulmaz. Sayı/fiyat/denge değişikliği: kullanıcı (2026-11-18) Yöneticiye yetki verdi; değişikliği Oyun tasarımcısı yapar, önce yedek, sonra ölçüm (sim + testçi), oturumda en fazla bir büyük denge değişikliği. Günlük: `ofis/karar-gunlugu.md`. Denge notları: `docs/denge-onerisi.md`.
- GitHub kaydı: `araclar/surum.sh "mesaj" dosyalar…` (Sürüm sorumlusu): yalnız geliştirme dalı; index.html değiştiyse smoke geçmeden kaydetmez.
- Ofis görevleri (artifact veritabanı `gorevler`, `durum/oncelik`): ofisteki yöneticinin önerileridir; gerçek döngüde öncelik sırasıyla uygulanır, son karar Yöneticide; sonuç görev notuna yazılır.
- Yönetici çalışma düzeni ve hafıza: `ofis/` (hafiza, ogrenilenler, karar-gunlugu, oyuncu-geri-bildirimi, ajan-performansi). Oturum başında oku.
- Görsel: kullanıcı modern, yuvarlak, "oyun gibi" bir arayüz istiyor (örnek: `docs/tasarim/ornek/`); arayüz pixel art olmak zorunda değil, hayvan sprite'ları pixel kalabilir. Göz yormayan, glow/neon yok, emoji yok. Süren yeniden tasarım: `docs/tasarim/durum.md`.

## Test
- Tarayıcı konsolunda: `runTradeTests()`, `runBobbyTests()`, `runRobotE2E()`, `runBobbyE2E()` — durumu yedekleyip geri yükler.
- URL parametreleri: `?nomenu` (menü/tanıtımı atlar), `?lang=en|tr`.
- Ayarlardaki test kipi (`S.set.test`) bakiyeyi çok yükseltir — yalnız test için.
- Playwright + Chromium ortamda kurulu; sayfa `file://.../index.html` ile açılır.
- Her değişiklikten sonra: testler geçmeli, konsol temiz olmalı, eski kayıt açılmalı, TR/EN ve telefon yatayında taşma olmamalı.

## Klasörler
- `yedek/` — yerel yedekler (git dışında; asıl yedek git geçmişi).
- `docs/` — kod haritası, denge önerisi.
- `pazarlama/` — mağaza/reklam metinleri.
