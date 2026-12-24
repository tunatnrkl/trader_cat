# Öğrenilenler — "Ne oldu → Doğrusu → durum"

- Yalnız renk değiştiren "yeniden tasarım" reddedildi → biçim/düzen/tipografi birlikte değişmeli → kesin
- Olgunlaştırmak için doygunluğu kısmak (grafit/mat) "cansız" bulundu → ciddiyeti ORANLA (ince kontur, küçük köşe/basamak, font ağırlığı) ayarla, rengi koru → kesin
- Gri/soluk mor tonlar "soluk" bulundu → koyu lacivert zemin + doygun kobalt/altın/nane → kesin
- Tasarımcı oneri.diff'i olduğu gibi uygulamak QA düzeltmelerini geri alacaktı → yalnız ilgili parçaları uygula, diff'i gözden geçir → kesin
- Paralel ajanlar aynı scratchpad dosyasına yazdı → her ajana ayrı klasör → kesin
- Coin eşiğini %50 artırmak toplam süreyi yalnız %4–9 uzattı → Kat.1'de engel nakit, sonra Bobby/robot/kaldıraç kârı katlıyor; eşik tek başına zayıf kaldıraç → kesin (sim, 2 koşu)
- Ofis yöneticisi hızlı küçük modelle pasif kaldı → yönetici Opus/yüksek efor + proaktif hedef → deneme
- Rate limit sonrası ajanı yeniden başlatmak yerine SendMessage ile devam ettirmek bağlamı korudu → kesin
- Aynı dosyada iki ajan farklı bölgelere dokunarak paralel çalıştı, sorun çıkmadı ama risk var → yeni kural: Yazılımcı/Görsel/Ses sırayla → kesin (prompt kuralı)
- Oyun tasarımcısı Kat.1 eşiğini 150→100 indirdi, iyi oyuncu hızlandı; kullanıcının "%50 daha yavaş" kararına ters → kullanıcı kararlarını brifte "DEĞİŞMEZ" diye yaz, iyi oyuncu için "hiçbir geçiş hızlanmaz" kuralı → kesin
- sim.js varsayılanları oyundan sapmıştı (Pebble Sv.1 / kaldıraç ×2; oyunda Sv.2 / ×1), teşhis süreleri ~%6 şişti → ölçmeden önce sim varsayımlarını oyunla karşılaştır → kesin
- Testçi botu Pebble'da kaldı, coin değiştirmedi → teşhiste bot coin geçişi de yapsın → deneme
- Sim'de Kat.1 %23 kısaldı ama Testçi puanı değişmedi: botlar mağazadan hiç almadı ve 1–5 ölçeği küçük gelişmeyi göstermiyor → teşhis botu mağaza alımı da yapsın; puanla birlikte ölçülebilir göstergeler (dk, mama dönüşü) de raporlansın → deneme
- Kurtarma turu bilgisayar onarılmadan önce de açılıyordu (S.fix kontrolü yoktu); Testçinin "açılışta mama gerekmedi" notundan yakalandı → oyuna yeni kapı eklerken açılış (S.fix=0) durumunu da test et → kesin
- v60'ta yalnız düzen + grafik çizgisi değişti, genel görünüm aynı kaldı → kullanıcı "tasarımı değiştirmemişsin" dedi → "en uygun tasarım" isteğinde biçim dilini (font, kenar, monitör, bildirim) de ele al, önce/sonra göster → kesin
- Yeni durum sınıfı adı mevcut genel sınıfla çakıştı (`.mx` = MAKS rozeti) ve beklenmedik çerçeve verdi → yeni bileşende önekli sınıf adı kullan → kesin
- v61'de 'renk aynı, biçim olgun' derken paneller koyu cam + gri yazı + koyu monitör oldu; kullanıcı bunu SOLUK buldu → ana yüzeylerde (çerçeve, monitör, kart, buton) doygun renk kalmalı; koyulaştırma da soluklaştırmadır → kesin
- Prestij içeriği referans oyunu (Scritchy) araştırmadan uyduruldu → referans verilen oyunun yapısını önce somut kaynakla çıkar, sonra uyarla → kesin

## 2026-12-11 (v75b)
- "Biraz incelsin" = ölçünün yaklaşık yarısı kadar değişim; uç değere gitme (telefon çerçevesi 48 → 16 fazlaydı, 30 doğru).
- Kullanıcının beğendiği bir ekranı (Prestij) "tasarım değişsin" genel isteğiyle baştan kurma; değişiklik istenen yeri değiştir (katalog yapısı), sorulmayanı yalnız renk/boyutla iyileştir.
- 6 tohumlu sim tek coin evresinde iki tepeli çıkabiliyor (Titan 19–71 dk) → denge kararı 12 tohumla verilir → kesin (v91)
- k1'de g1/şartname yazılmadan koda geçildi, kullanıcı 'kuralları çiğniyorsun' dedi → k1 sırası kesin: g1 → değerlendirme → a1 → değerlendirme → a2 → a3 → uygula → yayın; a3'ten önce index.html'e dokunma → kesin (12-20)
- Eşik (UTH) tek başına darboğaz değil: Hatıra eşiği ×0,6 yalnız darboğazı sonraki yeni coine kaydırdı (Cosmos 4 → 12 dk); eşik ve yükseltme parası (`HATC`) birlikte ölçülür → v93
- k1'de adayları scratchpad kopyalarında paralel sim et (3 aday ≈ 6 dk); baz sim'i g1 başında başlat, beklerken belge yaz → v93
- Sim çıktısı medyandır; bitirmeyen tohumu bulmak için runMany'ye geçici log eklenmiş scratchpad kopyası yeterli (sim.js'e dokunmadan) → v93
- k1'de tek maddelik paket (v91–v93) kullanıcıya 'hiçbir şey eklememişsin' dedirtti → k1 paketi en az 10 madde, 10 ayrı konu; denge en çok 1 → kural (12-21)
- Kullanıcı 12-21: 'fiyatlarla oynama artık, farklı şeylerle ilgilen' → k1/g1'de fiyat/eşik/denge maddesi yok; oynanış, görsel, ses, rehber, içerik
- Ayarlar çevirisi çizimden sonra uygulanıyor; EN taraması hemen yapılırsa sahte Türkçe kalıntı görünür → 0,5 sn bekle (v94)
- Canvas öğeler (`.lamp66`) `::after` almaz; dokunma alanı için sarmalayıcı ya da başka bir tetik gerekir (v94)
- Prestij Merkezi telefon düzeninde `.k1side` yok; sağ sütuna eklenen içerik telefonda ayrıca düşünülmeli (v94)
- Sayfa kapanırken kaydetmek (pagehide), dışarıdan yazılmış kaydı (test, başka sekme) ezer → yalnız son yazdığın kayıt depoda duruyorsa yaz (v94)

## 2026-12-21 (v95)
- Pati/ağaç ölçeği değişince sim `POLBANK` (politika bankası) de değişmeli; yoksa ağaç simde eski kalır.
- Koşu 2 ve 3 süresi ağacın ilk seviyelerine (Kendi Emeğin, Usta Kaldıraç) çok duyarlı; tek tek aday dene, 24 tohumla doğrula (12 tohumda bir bitirmeyen tohum medyanı 30 dk oynatıyor).
- Göç eklerken eski göç smoke testlerini yeni bayrakla (`pm95:1`) yalıt; yoksa eski beklenen sayılar bozulur.

- 2026-12-21 (v96): Pati'yi biraz artırmak bile sim ağaç politikasını değiştirir (bankada +2 → iki yeni düğüm) ve koşu süresini ciddi bozabilir. Pati değişince önce `polTree` çıktısını karşılaştır, sonra 24 tohum koşu 2 sim.
- 2026-12-21: kullanıcı g1'in yalnız hata/cila listesi olmasını "tembellik" sayıyor. g1 = yeni fikir önce (`yenilik` skill).
- Masaüstü `#os79` `#scene` içinde; `#mon` içine eklenen açılır kutular onun arkasında kalır.

- 2026-12-22 (v98): kedi kutusu (`#catp/#catw`) pencerenin önünü boş yerde de kaplar; pencerede dokunulan öğe `#stage` içinde z-index 6 ister, sıkışık yerde mutlaka gerçek tıklama testi yaz.
- `I18N.en`'e kısa genel kelime ('Açık', 'Al', 'Kömür') eklemeden önce var mı bak: tek sözlük, son yazan kazanır.
- `openTree(false)` Pati 0 iken ağacı açmaz; testte `openTree(true,'tree')` kullan ve açıldığını doğrula.
- Fizik (v69) kare başına en çok 50 ms ilerler; test makinesi 20 fps altına inince duvar saati ölçümü yanlış düşer. Süre testini fiziğin kendi saatine (`step69`) bağla, eşiği gevşetme. Hız karşılaştırmasını en az 3 kez, sürümleri dönüşümlü koşarak yap.
- 2026-12-22 (v99): testler tek tek özelliği dener, ilk 5 dakikanın akışını denemez. Her k1'de sıfırdan gerçek tıklamayla oyna (masa + telefon); üst üste açılan eğitimler yalnız böyle görülüyor.
- Turun gerçek bitişi `G.tm` zamanlayıcısıdır; saati durduran her şey `G.last` yanında onu da ertelemeli (`hold99`).
- Son blokta sarmalanacak işlev `const` ise sayfa yüklenirken hata verir ve bloğun kalanı hiç çalışmaz; önce konsol hatasına bak.

- 2026-12-22 (v100): sahne değişiminde yeni sahnenin DOM etiketleri eskisinin üstünde bir an görünebilir; değişimi 0,5 sn arayla çek ve bak.
- Smoke parçalarını 3 süreçle koşmak süre ölçen testleri düşürüyor; en çok 2 süreç. Sabit beklemeyi `waitForFunction` ile değiştir.
- 2026-12-22 (v101): animasyonu montajla değil gerçek kare kaydıyla (CDP screencast) incele; tek karelik kusurlar (büyütülmüş kare, düz kenar) yalnız böyle görünüyor.
- Küçülen katmanın kenarı ekrana girecekse önce katmanı aynalayıp uzat, sonra lekemsi maskele; maskeyi yalnız ekran örtülmüyorsa çalıştır.
- 2026-12-22 (v102): finale yazı, etiket, küçük resim ve konuşma ekleme; kullanıcı yalnız animasyon istiyor. Yeni süs eklemeden önce "bu animasyonu mu iyileştiriyor?" diye sor.
- Çözünürlüğü artırırken mantıksal ölçüyü sabit tut, yalnız tuvali sıklaştır; sahne kodu ve test sayıları değişmez.
- Küçülen katmanı tam boyda maskeleme: ekrandaki boyuna yakın kopyada maskele, iş 4–16 kat azalır.
- 2026-12-22 (v103): fiyat artışını düz çarpanla yapma; önce en uzun tek coini (duvar) bul, çarpanı orada düşür, yükü diğerlerine yay.
- Simde "bitiremeyen" tohumu medyana bakıp geçme: o tohumu tek başına, nakit dökümüyle koş. Neden model hatası da olabilir.
- Mini oyun nesnesinde `st, x, el, cv, k, kd, pd, t, score, ov, acc, raf` adları motorundur; oyun kendi alanlarına başka ad vermeli.
- 2026-12-22 (v104): yavaş cihazda ilk `ui()` sonraki blokların sarmalayıcılarından önce çalışır; dosyanın sonunda bir kez daha `ui()` çağır. Açılış testini CPU 4× yavaşlatarak da yap.
- Yükseltmeyi ölçerken tek tek her seviyenin kazancını yazdır; ortalama süreye bakmak boş seviyeleri gizler.
- Gizli çarpan (`gB` gibi) koyma: oyuncu parasını verir, karşılığını göremez.
- 2026-12-23 (v105): eğilip küreye sarılan katman parça parça çizilirken yarı saydam kaynak çizgi bırakır; önce opak çiz, kenar maskesini sonra tek parça uygula.
- Geçiş süresi değişirse smoke'taki sabit beklemeler de değişmeli (`go(n)` sonrası en az süre + 1 sn).
- Yazı tipi değişince satır kutusu da değişir: `ascent-override/descent-override` ile eskisine eşitle, yoksa y/g kuyrukları kesilir.
- 2026-12-23 (v106): gömülü eski Caveat (600) alt kümesinde `; ’ " + − %` yok; el yazısı hep 700. Yeni yazı tipi eklerken ekrandaki gerçek yazı tipini tarayıcıya sor (`CSS.getPlatformFontsForNode`), hesaplanan stil yanıltabilir.
- Eski `.n` kuralları `!important`; panel özelinde kapatmak için `.n:where(:not(#v62c *))` (özgüllük artmaz). Düz `:not(#id)` özgüllüğü artırıp başka fiyatları bozar.
- Tasarım izi (kutucuk, hap, nokta) tek tek değil, her pencerede gezen bir denetimle yakalanır.
- 2026-12-23 (v107): fişin/balonun kapladığı yeri ölçerken grafik ölçeğinin (`G.y0/G.y1`) hâlâ kaydığını unutma; hedef değeri hesaba kat.
- Test kaydında `kat68`, `en/enT` ve `rev` eksikse katalog kartı ya da "Bobby küstü" perdesi açılıp tıklamaları yutar.
- Eski bir smoke kontrolü düşerse önce kullanıcı kuralı mı diye şartnamesine bak; testi değil tasarımı düzeltmek gerekebilir.
- 2026-12-24 (v108): bir sistemi kaldırınca adlarını testlerde de ara (`grep`); tanımsız ad smoke bloğunu yarıda keser. Kaldırmadan önce `eslint no-undef` ile dosyayı tara.
- Yayın öncesi tek tek blok koşmak (2 süreç) tam smoke'u beklemekten hızlıdır; en son bir kez tamamı koşar.
- Testte "ilk an" ölçümü (bekleyen emir gibi) sayfanın içinde yakalanmalı; dışarıdan okuma yavaş makinede geç kalır.
- `NUMOBS` sayıları `<span>` içine alır: yeni CSS'te çocuk seçici kullan.
