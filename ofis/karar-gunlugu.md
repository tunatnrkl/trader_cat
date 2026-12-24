# Karar günlüğü (en yeni üstte)

| Tarih | Karar | Gerekçe | Önceki değer |
|---|---|---|---|
| 11-30 | v61: genel tasarım "dengeli olgun" (sistem font + hizalı rakam, 1 px kenar, yumuşak gölge, ince çerçeveli monitör, sade bildirim; renk aynı), Prestij Merkezi (ciddi düğüm haritası ağaç), Pati Dükkanı (2 Pati; 6 kategori × ≥5 eşya, 1–9 Pati; masada düğme; stickerlar bilgisayarda serbest), boss başına +2 Pati | Kullanıcı: çocuksu, para ciddiye alınmıyor; dükkan isteği | Yuvarlak font, kalın kontur, oyuncak monitör, kutulu ağaç |
| 11-29 | v60 (kullanıcı isteği, tek büyük paket): prestij (4 koşu, kedi maması, Pati, 12 düğümlü Pati Ağacı), ekonomi v2 (tek tip ×12,5 fiyat merdiveni; Bobby 4x/%50 pozisyon, robot 4x/%15; tur başı işlem sınırı BTM/RTM; coin×koşu eşikleri UTH/UFD sim ile kalibre, hedef 8 dk), Kat.1 kaldıraç ×2 kalktı, sütunlar %30 dar, grafik gürültüsü | Sim: eski ekonomide gelirin %99'u Bobby (1024x, bedava işlem), kat.3–4 coinleri 0,4–3 dk; kullanıcı: 8 dk/coin + prestij | UNLK [150,375,400,1300], BMAXR [5,6,6,11], STAKE 1/1/1, fiyatlar ×200–333 katalog sıçraması |
| 11-19 | Seviye fiyatları (Testçi, kullanıcı isteği): Kat.1 volatilite /30→/27 (~%11 pahalı, Pebble $8,3→$9,3); Bobby kaldıracı Kat.2–4 ×2 | Bobby kaldıraç 2–17 sn'de geri ödüyordu (karar değil); sim ortalama 134,8→139,3, iyi 97,5→99,1, Kat.1 geçişleri hızlanmadı | /30, ×1 |
| 11-19 | Adım 8 kabul: iPhone güvenli alan, telefonda sıkı mağaza, 13 düzen düzeltmesi | Kullanıcı: ada kataloğa denk geliyor, mağaza boşluklu | — |
| 11-19 | Ofis kendi kendine yönetiyor: yeni veri gelince (görev sonucu, döngü, uzun sessizlik) Opus yönetici kendisi toplanır (en çok 30 dk'da bir, sayfa başına 4); öncelik listesi koyar, görev (öncelik+tür+ölçüm) verir, gereksiz görevi iptal eder, geri alma önerir; plan/oyun sayıları/döngü bilgisini okur. Gerçek ekip ofis görevlerini döngüde uygular, son karar Claude Code'daki Yönetici. Günlük otomatik döngü (zamanlanmış görev) izin sisteminde reddedildi, patron kararı bekliyor | Patron: "kendi kendine yönetici karar versin her şeye, amaç daha oynanabilir" | Elle toplantı + 15 dk zamanlayıcı |
| 11-18 | Teşhis 2 sonrası iki değişiklik TUTULDU (puan düşmedi; sim ve mama dönüşü iyileşti) | Ölçüt 1–8 değişmedi; ortalama Kat.1 52,4→40,6; rastgele oyuncu ilk 4 dk'da mamaya 4→0 düşüş | — |
| 11-18 | Kurtarma turu yalnız bilgisayar onarıldıktan sonra (rescueOk ve start'ta S.fix) | Açılışta onarımdan önce $2 ile tura girilebiliyordu | S.fix kontrolü yok |
| 11-18 | Kurtarma turu KABUL: Pebble'da $1–10 nakitle tüm nakit 1x, yalnız elle (Oto-Tur başlatmaz); kaldıraç seçici kurtarmada 1x, 2x pasif; açılış/mama metinleri "$1 öde, $2 al" (TR/EN) | Teşhis 1 sorun 2: kötü oyuncu $10 altında oyundan düşüyordu; açılış metni eylemle uyuşmuyordu | BAŞLA için Pebble'da $10 şart |
| 11-18 | oneri-2 Düzeltme 1 KABUL: UNLK [150,375,400,1300], Kat.1 volatilite maliyeti ⅓, Kat.1 oyuncu kaldıraç fiyatı ×2, Bobby Kat.1 kaldıraç ÷2, RC[0] 800K, Quasar 56M, Vortex 5,12Qa, Pulsar 179Sx; sim varsayılanları PEBCL=2, LEVK=1 | Sim (5×3): ortalama Kat.1 52,4→40,6 dk, toplam 139,7→134,8; iyi Kat.1 25,4→25,0, ilk geçiş 2,5→3,9 dk, toplam 89,9→97,5; tek duvar Boss1→Quasar 17,8→10,7 | UNLK [150,375,330,900] |
| 11-18 | Oyun tasarımcısı önerisi (oneri-2) kısmen kabul: Kat.1 volatilite maliyeti ½, Bobby Kat.1 kaldıraç ×2 kaldırıldı, RC[0] 800K, Quasar 56M / Vortex 5,12Qa / Pulsar 179Sx, UNLK Kat.4 1300. RET: UNLK Kat.1 150→100 | Kullanıcı kararı "%50 daha yavaş"; iyi oyuncu Kat.1 25,4→19,9 dk hızlanıyordu | UNLK [150,375,330,900] |
| 11-18 | Ofis akıllandı: yönetici puanları, görevleri, GitHub kayıtlarını, dersleri ve kendi önceki kararlarını okuyor; görevler ölçüt+ölçüm ile kaydediliyor; roller gerçek bağlamla cevaplıyor | Patron: "daha akıllı olsun ofis" | Yalnız durum metni + son 10 konuşma |
| 11-18 | Sürüm sorumlusu (araclar/surum.sh) işe alındı | Patron: "githuba ekleyen biri de olsun" | Commit Yöneticide elle |
| 11-18 | Öncelik: 1) Kat.1 ritmi (tek büyük denge değişikliği), 2) iflas kapanı + açılış metni, 3) aktif-otomatik (yalnız öneri) | Teşhis 1: ölçüt 3,4,5,6 = 3 puan; Kat.1 56,7 dk | — |
| 11-18 | Yaşayan ofis düzeni: 8 ölçüt, teşhis→öncelik→çözüm→uygulama→ölçüm döngüsü | Kullanıcı promptu | Adım adım görsel turlar |
| 11-18 | Ekip: Oyun tasarımcısı (Opus high), Görsel (Opus med), Yazılımcı (Opus med), Ses (Sonnet), Metin (Sonnet), Testçi (Sonnet), Kod araştırmacısı (Haiku); psikologlar görsel işlerde danışman; Rakip Analisti işi bitti, ayrıldı | Kullanıcı promptu + verimlilik | Tasarımcı, Yazılımcı(Sonnet), Psikolog A/B, Rakip Analisti |
| 11-18 | Robot ekleme fiyatları: 1. aynı, sonrakiler öncekinin +%8'i (sig2 yuvarlama) | Kullanıcı isteği | ×6 coin fiyatı: $1.92Qa / $184Qi / $61Sx / $1.72Sp |
| 11-18 | UNLK [100,250,220,600] → [150,375,330,900] | Kullanıcı: coin geçişi hızlı | [100,250,220,600] |
| 11-18 | Adım 6 paleti: oda #080B1E, kobalt #3F6BD8, panel #0F1838, altın #F2B83C, nane #45D6A0 | Kullanıcı: soluk mor, canlı değil | gri-mor K3 paleti |
| 11-18 | Adım 5 geri alındı (grafit) | Kullanıcı: cansız | — |
| 11-18 | Denge paketi: Kat.1 fiyatları ÷4, VCM, UNLK 100/250/220/600, kaldıraç fiyatı = coin × hedef kaldıraç | Kat.1 74 dk → 47 dk | docs/denge-onerisi.md |

## 2026-11-30 — v62 prestij tasarımı onaylandı (Yönetici)
- Prestij tasarımcısı ajanın belgesi `docs/tasarim/prestij-v62.md` incelendi: Scritchy'nin yapısına sadık (koşu içinde jackpot/süper yıldızlardan
  Pati, prestij anında alınan 24 düğümlü ağaç + solda 4 Tecrübe, Respec, Dükkân = Night Market). Kararlar belgenin 8. bölümünde.
- Uygulama aynı ajana verildi (Yönetici denetler, commit Yönetici). Görsel yönetmen ajan kopyada (`tasarim/v62/`) bütün oyunu yeniden tasarlıyor;
  birleştirme sonra yapılacak. Yedek: `yedek/index-v61-oncesi-v62.html`. Büyük denge değişikliği: bu paket (koşu 2–4 yeniden kalibrasyon).

## 2026-12-01 — Master prompt (Yönetici)
- İki ajan (prestij tasarımcısı, görsel yönetmen) 5 saatlik kullanım sınırına takılıp durdu; ana oyun dosyası değişmedi, `tasarim/v62/` yarım taslak.
- Kullanıcının isteğiyle `docs/master-prompt.md` yazıldı: değişmez kurallar, geri bildirim geçmişi, sistem haritası, kanıtlı teşhis (H1–H9, D1–D8, V1–V6, T1–T5),
  hedef deneyim, ikramlar (Su/Süt/Ton Balığı/Altın Mama; fiyat = sonraki kataloğun 1. coini; 4. koşu sanal $80Sx), boss adları (Meteor/Magnetar/Kara Delik/Big Bang),
  Pati ana ekrandan kalkar, v62 ağacı, renk belirteçleri, bileşenler, hareket, ses, ekonomi hedefleri, test planı, onay noktaları.
- v62 prestij belgesiyle çelişkide master prompt geçerli (Pati gizli, ikramlar, erişim).

## 2026-12-01 — Uygulama başladı (kullanıcı: "evet başla, varsayılanlar olsun")
- Varsayılanlar kesin: 3. ikram Ton Balığı, final ikramı Altın Mama, tekrar kataloglar hızlı (ilk kez 9–10 dk, tekrar 5–6 dk, ortalama 8).
- S1 (Yönetici, P0): boss adları Meteor/Magnetar/Kara Delik/Big Bang; `#patib` kaldırıldı (ana ekranda Pati yok); masadaki nesne ilk prestijden sonra
  "PRESTİJ MERKEZİ" (dükkan açıksa "PATİ DÜKKANI"); ikram satırında Pati önizlemesi yerine "Kediye ver, prestij yap"; liste ikram satırına kayar, yeni koşuda başa döner;
  bant grafik başlığının altında; prestij başlarken spot/çuval katmanları kapanır, rehber prestij ekranında tetiklenmez; dükkan ve ağaçta devre dışı düğmeler
  nedenini yazar; Bobby kartında ad kesilmez. H4 (ikramlar) ve H10 (dükkan fiyatları) S2/S3'te prestij ajanıyla.
- Sanat yönetmeni ajan: ONAY 1 maketleri (`tasarim/v62-maket/`), oyun dosyasına dokunmuyor.

## 2026-12-01 — ONAY 1 verildi
- Kullanıcı: "onaylıyorum, uygulamaya başla" — `tasarim/v62-maket/` görsel yönü (6 ekran, masaüstü + telefon) onaylandı.
- Karar: S5–S8 (belirteçler, sahne, hareket + ses, telefon) prestij ajanı (S2–S4) bitip kaydedildikten sonra başlar. Neden: iki ajan aynı
  `index.html`'i aynı anda değiştirirse çakışır; görsel katman yeni prestij ekranlarını (ikram satırı, Koşu Özeti, ağaç) da biçimlendirmeli.
- Bilinen zayıflıklar uygulamada giderilecek: oda çoğunlukla mavi (sıcak ikinci ışık), telefonda hayvanlar küçük, telefon panelleri kayıyor.

## 2026-12-01 — Ağaç ≥ 40 düğüm
- Kullanıcı isteği: en az 3 dal, en az 40 öge. Karar: Tüccar / Otomasyon / Kasa 8 → 12 düğüm (36 satın alınan) + Tecrübe 4–6 = 40–42.
  Yeni düğümler çoğunlukla yan etkili (kullanım kolaylığı, bilgi, küçük adımlar); güç ×4 tavanında, D8 korunur.
  Kapsama hedefi: tipik oyuncu son koşuda ağacın %55–70'i, iyi oyuncu %85–90. Kalibrasyon ağaç kesinleştikten sonra.
  Master prompt EK G (24 düğüm) bu konuda geçersiz; prestij ajanına iletildi.

## 2026-12-01 — v62 S2–S4 (prestij ajanı): ikramlar, yıldızlar, 42 düğümlü ağaç, tek büyük denge değişikliği
- İkramlar Taze Su / Süt / Ton Balığı / Altın Mama, fiyat = sonraki kataloğun 1. coini (`itemP`); tekrar koşularında ara boss → "KATALOG k AÇILDI".
- Yıldızlar (ham hareket, oyuncu + Bobby; robot yalnız Yıldız Avcısı), Pati yalnız prestijde (Koşu Özeti), ana ekranda Pati sayısı yok.
- Ağaç 36 + 6 Tecrübe (kullanıcı isteği ≥ 40), 730 Pati; tipik oyuncu 4. koşu başında %64, yıldız avcısı üst sınırı ~%90.
- D8 için Bobby'nin boss kaldıracı ≤ 2x (`BLEV`). Oyuncu payı %46 / 75 / 60 / 72.
- UTH/UFD yeniden kalibre: ortalama 7,8 / 7,8 / 7,9 / 7,9 dk/coin; tekrar kataloglar 5,3 / 6,8 / 7,2, ilk kez ~9,8; ikram adımı 7,6–8,4.
- Sağlanamayanlar: robotsuz yavaşlık +%6–8 (hedef +%25–35, D8 ile çelişiyor); iyi oyuncu koşu 1'de 3,4 (hedef ≥ 3,5).
- Ayrıntı: `docs/prestij-ekonomi-v2.md` v62 bölümü.

## 2026-12-01 — v62 S2–S4 incelemesi (Yönetici)
- Prestij ajanı raporu incelendi: konsol testleri (6/6) yeniden çalıştırıldı, hepsi geçti; kayıt v51, ağaç 42 düğüm.
- Düzeltme: masaüstünde ikram satırı alınabilir olunca AL düğmesi adı 10 px'e eziyordu ("T $ i.") → AL düğmesi satırın altına alındı (v62p). Liste kaydırma payı 8 → 18 px (uzayan satır tam görünsün).
- Kabul edilen sapmalar: robotsuz yavaşlama +%6–8 (hedef +%25–35; D8 ile çelişiyor), iyi oyuncu koşu 1'de 3,4 dk (hedef ≥ 3,5).
- Not: koşu 4'te Bobby payı %8 (v61: %52). Otomasyon toplamı %28–40. Görsel geçişten sonra gerçek oyunda izlenecek.

## 2026-12-01 — v62 görsel (S5–S8) incelemesi (Yönetici)
- Görsel ajan raporu incelendi: konsol testleri 6/6 yeniden geçti; `!important` 2362 → 2077; önce/sonra görüntüleri onaylı maketle uyumlu.
- Düzeltmeler: telefonda OTO-TUR düğmesi yazısı okunmayacak kadar küçüktü (12 → 24 sahne px); ikram açılış kartı coin glifi gösteriyordu → ikramın kendi simgesi.
- Yapılmayanlar (sonraki tur): EK I.1 alış çizgisi koreografisi, I.10 sabah ışığı, 7.7 koşuya göre oda, ayrı ses kaydırıcıları; gerçek iOS cihaz denemesi.

## 2026-12-02 — v63 uygulandı (varsayılanlarla)
- Kullanıcı "devam ediyor musun" dedi, ONAY sorularına cevap yok → önerilen varsayılanlarla uygulandı (monitör A, sel-out, 48/104, final Pati, otomasyon sonraki tur, 4.9 yok).
- Tek büyük denge değişikliği: Pati ekonomisi (taban + katalog + yıldız tavanı), kayıt v52 göçü. Sim 7,5/8,1/8,0/8,0 dk/coin.
- Ayrıntı: docs/tasarim/v63-tasarim.md.

## 2026-12-02 — v64 uygulandı
- Kullanıcı: kedi/Bobby mevcut çizim, kedi Bobby boyunda; "kalan promtu uygula". ONAY 1–7 varsayılan; ONAY 0 (main) sorulmadı → yapılmadı.
- Tek büyük denge değişikliği: süre bütçesi (Hatıra + zaman bütçeli ikram + kalibre UTH), ağaç 1065, final Pati 385. Sim: toplam 6,5 → 4,6 sa.
- v63 hatası bulundu ve düzeltildi: göç işaretleri yeni koşuda kayboluyordu (telafi tekrar veriliyordu).
- Açık: otomasyon payı (koşu 2–3 %17–19), koşu 1 Bobby %41; Safari'de gerçek test yok.

## 2026-12-03 — v66 uygulandı
- Kullanıcı: "tamam bunları yap" (v66 + EK 1). EK 1 açılış akışı ve masa düzeltmeleri, D1–D10 tasarım, §4.4 ikram süresi, §4.5 Altın seri.
- Tek büyük denge değişikliği: piyasa yumuşaması + Bobby/robot çarpanları + koşu başı nakit, UTH ve ITEMP yeniden kalibre.
- Sim: ortalama 4,55 sa ✓, gerçekçi K4 oyuncu payı %36 ✓, K1 Bobby %8 ✓; temkinli 10,2 sa (hedef 7 sa ✗; önce 13 sa). İkinci denge değişikliği yapılmadı.

## 2026-12-04 — v67 + v67b uygulandı
- Kullanıcı: 5cb80f5'teki volatilite yanlıştı ("diğer level fiyatları DEĞİŞMEYECEK"). v67b: yalnız 4 adet 1. coine 64 dönümlü yeni seviye (fiyatın 2/5'i), eski fiyatlar aynen; kayıt göçü `vm67/vm68`.
- Kullanıcı: "kataloğa tıklayınca coin kataloğu açılmıyor, mağaza kendi açılıyor" → katalog ve mağaza açılış kartları (`S.shop67`), BUILD etiketi ana menüde.
- v67 §1 ahşap kaldırıldı (menü, ayarlar, Merkez, fiş masası, final). §4 Prestij Merkezi lacivert: 3 sütun ağaç + Tecrübe, detayda "Al · N Pati"/"N Pati eksik"/"Tamamlandı", dükkân "12 Pati", fiş sayacı ve sayı tutarlılığı, final telefonda sığar. §5 geliştirici düğmeleri.
- Tek denge değişikliği v67b (sim 8 koşu: 46/61/79/99 dk, toplam ~4,7 sa). Başka denge değişikliği yok.
- Smoke 124/124. `main` güncellenmedi (izin gerekli).

## 2026-12-04 — v68 ekonomi (tek denge değişikliği): fiyat merdiveni + Analiz
- Fiyat merdiveni `ladd68`: her basamak bir öncekinin en az 1,5 katı, iki anlamlı basamağa yuvarlı; Katalog 1'de 10/27 indirim. Pebble Volatilite $1.5 / $3.7 / $9.3 (eski $4 / $3.6 sorunu kalktı).
- Analiz (`ANM`, `an` 0–3): Sv0 turda 3 kötü haber (−%8), Sv1 2 (−%5, 0,6 sn uyarı), Sv2 1 (−%3, 1,2 sn), Sv3 yok. Volatilite Analiz Sv2 ister. Haber `genK` içinde (`K.news`, `newsF`), oyun ve sim aynı yolu görür.
- Sim (8 tohum, ortalama): koşu 1 48,2 dk · koşu 2 57,9 · koşu 3 81,8 · koşu 4 102,5 → toplam ~4,8 sa (hedef 4,3–4,8). Yeni coin 8–10 dk, Hatıra 2,4–2,7 dk.
- Analiz'siz oyuncu (`ANALIZYOK=1`): koşu 1'i 8 tohumda da bitiremedi (Ember 25 dk+) → en az %40 yavaşlık şartı fazlasıyla sağlandı. UTH kalibrasyonu gerekmedi.

## 2026-12-04 — v69 uygulandı (yalnız görsel, denge değişikliği yok)
- Kullanıcı "yap hepsini promtta": `docs/v69-prompt.md` varsayılan ONAY'larla uygulandı (başlıklar aynı, katalog masaya düşer, özel kıyafet 60 puan, §4.10 açık, kedi balonları açık).
- Fizik katmanı `#ph69` (DOM, z 3): paket, ikram, katalog, kemik, mama taneleri; lamba + Verlet askı; kedi/Bobby tepkileri; Bornoz yalanma; Koşu Yeleği getirme. Ayar "Masa fiziği" (varsayılan açık), RM'de kapalı.
- Şartnameden sapmalar belgede (`docs/tasarim/v69-tasarim.md` → Sapmalar): ip ~42 px (lamba kısa), çekme işaretçi mesafesiyle, kıyafetler aksesuar yuvasında, paket dağıtıcıdan doğar, Bobby göz izleme yok.
- Ölçümde bulunan ve düzeltilen: ip 6 sn'yi aşabiliyordu (yavaşken sürtünme), telefonda ağır çekim (2 → 4 alt adım), nesne kedinin omzunda/duvar arasında kalıyordu (`shrug69`), sol basamak kenarında titreme (yerleşme + `snapDX`), taşınan kemik beyaz ağızda görünmüyordu (kontur).
- Monitör 1048×778 ve masa değişmedi; kayıt sürümü 53. Smoke 144/144.

## 2026-12-06 — v70 uygulandı (görünüm + ses, denge değişikliği yok)
- Kullanıcı "bu promtu uygula şimdi": `docs/v70-prompt.md` varsayılan ONAY'larla (katalog başlığı sol şerit, müzik araları açık, Bobby aynı, boss giriş sesi, bakiye 38 px).
- Olgun görünüm: 800/900 ağırlıklar 700'e (tüm CSS/JS), aşımlı eğriler kalktı, yarıçaplar 10/8/6/12, sekme alt çizgisi, tek dolu birincil, tamir terminal dili, piksel ay.
- Müzik yeni motor: set 2–4 dk + 40–90 sn ara, 4 ton, tohumlu akor/motif çeşitlemesi, lowpass 3,2 kHz + kompresör, boss'ta tempo aynı; "Müzik sesi" 4 kademe, "Müzik araları".
- Siren 14×13 piksel, 8 kare dönen ışık; kedi 48'lik ızgara (otomatik örnekleme + kural temizliği; elle çizim yerine, belgede sapma).
- Monitör, masa, kedi kutusu ve kayıt (v53) değişmedi.

## 2026-12-06 — v71 uygulandı (yalnız görsel, denge değişikliği yok)
- Kullanıcı "uygula": `docs/v71-prompt.md` varsayılan ONAY'larla (tema renginde anodize monitör, vidalar 4/4/2, kâğıt katalog aynı, model plakası ilk prestijden sonra, sağ panel dokunulmadı).
- Monitör: fırça izi, lambaya bağlı sıcak pah + masa yansıması, freze ekran yuvası, çene ızgara/LED/model plakası, çelik ayak, onarımda tek yansıma. Sol panel: çelik raf, anodize katalog plakası, içe basık cep.
- Yeni `!important` yok (eski kurallar değişkene bağlandı). Sapma: monitör vidaları sticker bölgesinde (stkZones değişmedi).
- Monitör 1048×778, masa, kayıt (v53) değişmedi. Smoke 162 (QUICK 120).

## 2026-12-06 — v71b: sol ve sağ paneller tema renginde metal
- Kullanıcı "bilgisayar, sağ ve sol kataloglar temaları metalik olsun": raf, bakiye paneli ve sağ Yükseltmeler paneli monitörle aynı fırça izli metal, renk temadan (`--pm71*`). Sağ panele 4 vida, içe basık kartlar. Yeni `!important` yok. Smoke 163.

## 2026-12-06 — v71c: metal gerçekten metal
- Kullanıcı "metalik olmuş ama metal olmamış": renkli/zayıf doku → gri tonlu belirgin fırça izi + yansıma bandı + çapraz parlama + kalın pah; paneller açık çelik (tema %30). Bakiye gömme ekran, sekmeler oyukta, başlık kazıma; kontrastlar smoke'ta.

## 2026-12-06 — v72 şartnamesi yazıldı (uygulanmadı)
- Kullanıcı: coin kataloğu görsel olarak kötü, akordeon açılıp kapanmasın, sağ panel küçülsün, her katalog ayrı renk. `docs/v72-prompt.md`: sekmeli katalog tepsisi, katalog başına elle seçilmiş renk teması, sol 340 / sağ 232, monitör ölçüsü aynı (54 px kayar). ONAY 6 soru.
- v72 şartnamesi güncellendi (kullanıcı cevapları + referans görsel): ölçüler sabit, alt alta hep açık renkli katalog tepsileri, açılmamış katalog görünmez, oda penceresi dikeyde kısalır.

## 2026-12-06 — v72 uygulandı
- Renkli katalog tepsileri (boss adlı başlık, tıklanmaz, alt alta hep açık), açılmamış katalog gizli, ikram tepside en altta, pencere 300'e kısaldı. Ölçüler değişmedi. Sahne 1,2 ölçekli olduğundan kart ölçüleri sahne biriminde ayarlandı (kart 66, ikramla 51). Smoke 169/127.

## 2026-12-10 — v73 uygulandı (görsel + bir denge değişikliği)
- Kullanıcı "promtu uygula": `docs/v73-prompt.md`. Gümüş kasa #9A9A9A, tek parça gümüş paneller (#ABB1BB / oyuk #2E3D49 / kart #57636D / yazı #FFE1AD), mağaza sağda Yükseltmelerin altında, sol sekme yok, büyüteç simgesi, küçük simgeler, kıvırcık kedi, Aç/Tok yazısı yok, düz besleme çizgisi, pencere kedinin arkasında + 9 hava durumu ve nadir fırtına, prestij metal tek kutu, Ayna kalktı, forma görsel hatası, hakem penaltı balonu.
- Denge (tek büyük değişiklik): Analiz ×3, Volatilite ×2,5, Kaldıraç ×1,5. Yedek `yedek/index.pre73-fiyat.html`. Sim 8 tohum: ortalama 289,9 → 330,1 dk (+%13,9), iyi 130,0 → 140,2 dk (+%7,8); hedef ≤ +%20, kalibrasyon gerekmedi.
- Varsayım: kullanıcının "#ABB1B" rengi #ABB1BB alındı. Kart yazısı kontrastı kullanıcı paletinde 3,68:1 (kalın yazı, eşik 3).
- Kayıt v53, yeni alan yok. Monitör 1048×778 ve masa değişmedi.


## 2026-12-11 — v74 uygulandı (görsel + bir denge değişikliği)
- Kullanıcı: prestij dalları tek kutu, çizgisiz, düğümler parlak gümüş; sol/sağ paneller pürüzsüz parlak gümüş, düğmeler siyah parlak, sol/sağ psikolojik olarak ayrı renk; para gömme siyah ekranda; "renk değiştirme, tasarımla oyna". Uygulama: `docs/tasarim/v74-tasarim.md` (sol altın, sağ camgöbeği, para yeşil).
- Denge (tek büyük değişiklik): yükseltme fiyatı = coin fiyatı × sabit oran. Analiz 0,6/1,5/3,75, Volatilite 0,5/1,25/3,125, Kaldıraç 3/6/12; Katalog 2–4 ×1,2. Yedek `yedek/index.pre74.html`. Volatilite 0,6 × P üstünde 1. koşu bitirilemiyor (sim 0/8), bu yüzden 0,5.
- Eşikler: koşu 2–4 `--kalibre` ile, koşu 1 elle (Ember 72). İkram 7M / 7,5T / 6,2Qi / 2,2Sp. Sim 8 tohum ortalama ~338 dk (v73 330), iyi 128,7 dk (v73 140); hepsi 8/8 bitiriyor. 1. koşu 57 → 102 dk (Nova ~40 dk): kullanıcıya bildirildi.
- Kayıt v53, yeni alan yok. Monitör 1048×778 ve masa değişmedi. Yeni `!important` yok.

## 2026-12-11 — v75 uygulandı (yalnız görsel/düzen)
- Kullanıcı: monitör gümüş, pürüzsüz, parlak; telefonda çerçeve ince; katalogda sarı yazı yok, her katalog kendi renginde; şartname yaz → psikologla kusursuz olana dek test et → uygula; mağaza ile yükseltmeler tek yerde; para altın olabilir.
- Şartname `docs/v75-prompt.md` (Taslak 4, 3 psikolog turu). Belge `docs/tasarim/v75-tasarim.md`. Yedek `yedek/index.pre75.html`.
- Telefon ekranı 1104×626 → 1104×718, yan paneller 336 → 368. Masa monitörü 1048×778 aynı. Kayıt v53, yeni alan yok, denge değişikliği yok. Smoke 179/179.
- Açık soru (kullanıcıya soruldu, cevap yok): 1. koşuyu kısaltmak için Katalog 1 kaldıraç 2/4/8 × P. Uygulanmadı.

## 2026-12-11 — v75b (kullanıcı geri bildirimi)
- Telefon çerçevesi 16/44 fazla inceydi → 30/72 orta ölçü. Prestij Merkezi v74 düzenine geri döndü (kullanıcı önceki hali daha iyi buldu). Sol katalogun yapısı değişti: 2 sütun kare kart, başlıkta ilerleme, boss/ikram geniş kart. Ders: kullanıcı "biraz incelsin" dediğinde ölçüyü yarı yarıya değiştir, uca gitme; çalışan bir ekranı istenmeden baştan kurma.

## 2026-12-11 — v76 (kullanıcı istekleri)
- Coinler yine alt alta (2 sütun ızgara beğenilmedi), siyah metal içe basık. Katalog kâğıdı parlak, katlı, sürüklenir. Dükkân 5 Pati, ağaçtan ayrı düğme; masada mini dükkân + başarım kâğıdı, kedi 2. koşuda tanıtır. Prestij tuşu basılı tut = aynı prestijde baştan. Sağ panel tek parça kayar. Besleme çizgisi başta hızlı.
- Denge (oturumun tek büyük değişikliği): Otomasyon Merkezi ×2→×1, robot ×2→×1, doğruluk ×2→×1,2. Gerekçe: robotsuz sim aynı süreyi veriyordu (robotlar kendini ödemiyordu). Sonuç: koşu 3 77,2→69,7 dk, toplam ~338 dk aynı. Yedek `yedek/index.pre76.html`.
- Kayıt v53; yeni alan `in76` (varsayılan yok = tanıtım bir kez). Açık soru: "500 jetonla başlama" düğümü bulunamadı, kullanıcıya soruldu.

## 2026-12-12 — v77 (kullanıcı istekleri)
- Hata: Yükseltmeler düğmeleri tıklanınca almıyordu (v75'te `#up68` `#right`'a taşınmış, dinleyici `#rc68`'de kalmıştı) → `#up68`'e kendi dinleyicisi.
- Başta açık görünme: sağ panel zemini mağaza kapalıyken de tam boydu → kapalıyken yalnız Yükseltmeler boyu; sol zemin katalog alınmadan bakiyenin altında biter (`--lc77` clip-path).
- Animasyonlar: 1. katalog = gümüş zemin bakiyenin altından aşağı uzar; mağaza = panel aşağı uzar + kartlar sağdan sırayla (eski "ekran açılışı" adımlı animasyon kalktı); katalog 2–4 = tepsi yukarıdan açılır, plaka soldan, kartlar sırayla. Bilgisayar kasası bir tık koyu.
- Dükkân + Başarımlar birlikte, 1. katalog bitince Prestij Merkezi'nden (5 Pati); kupa simgesi o zamana kadar gizli. Prestij tuşu yalnız S.pr ≥ 1.
- Prestij Merkezi'ne dön (basılı tut → onay penceresi): coin 2/10/50 (Kat. 4 için 250 varsayıldı), jackpot (sarı) 1/5/25 (125), süper (mavi) 2×; aynı prestij seviyesinde her coin/yıldız bir kez (`S.rp77`, yeni alan, varsayılan yok). Normal ikram prestiji eski formülle öder (denge simi değişmedi; dönüş isteğe bağlı ek Pati). Yedek `yedek/index.pre77.html`.

## 2026-12-15 — v78 (kullanıcı istekleri)
- Kestirme 100/500 Pati. Yükseltme sırası Volatilite → Analiz dönüşümlü ($6/$8/$20/$30 Pebble'da); 3. seviyeler 3,5×/5× (ilk coin ~16 dk yerine 33 dk olmasın).
- Coin n+1 = coin n'nin tüm Volatilite + Analiz seviyeleri (kaldıraç şart değil: risk seçimi; şart olsa ilk coin ~33 dk). Eşik çubuğu kalktı.
- Sağ panel mağaza kâğıdına kadar tamamen gizli; otomasyon kâğıdı kalktı. Coin kartları yeniden (madalyon, nokta grupları). Grafik sabit zaman ızgarası (titreme) + yüksek çözünürlük.
- Final: altın mama dökme + oynanabilir sokak (hayvanları besle, ev taşar). Denge: toplam ~338 → ~234 dk (sim 6 tohum). Kayıt v53, yeni alan yok.

## 2026-12-16 — v79a (şartname docs/v79-prompt.md §1–§3, §12)
- Coin açılışı: v78 "önceki coinin tüm V+A seviyeleri" kuralı kalktı; eski eşik (needU) ×1,5 (`UTHK79`), kalibrasyon yok (kullanıcı "1,5 kat deneyelim").
- Grafik genliği −%25 (`AMP79`, ratioAt = 1 + 0,75·(eski − 1); oyuncu, Bobby, robot hepsi); yıldız eşikleri `JPT` ×0,75 (yıldız oranı aynı kalsın diye). runJackpotTests eşikleri buna göre.
- Analiz → Wi-Fi: coin başına 8 seviye, ortak numara 8i+1…8i+8, fiyat coin × 0,15/0,25/0,4/0,6/0,9/1,3/1,8/2,5 (`WFM79`); sıra V1 → W1–3 → V2 → W4–6 → V3 → W7–8 (`vOK79/wOK79`), boss yalnız Wi-Fi. Kötü haber sistemi kalktı (`newsGen` boş).
- Ping kademesi t = min(8, 1 + ⌈(8(i+1) − W)/2⌉), W = açık coinlerdeki Wi-Fi toplamı; gecikme yalnız oyuncunun #main düğmesine gerçek dokunuşunda (tasfiye, tur sonu, oto satış, Bobby/robot gecikmez). Kademe 6–7 donma, 8 bağlantı hatası.
- Sapma (kayıt): şartname "kademe 8'de açılmamış coinin açma düğmesi" diyor; oyunda coinler eşikle kendiliğinden açılıyor, açma düğmesi yok → kademe 8 yalnız Başla/Al/Sat'ı kilitler (pencere + kedi). Kedi "ekran geç tepki" cümlesi mağaza açıldıktan sonra (önce Wi-Fi alınamaz).
- Masa: desk76 (mini dükkân + başarım kâğıdı) yerine modem (40 görünüm); dükkân/başarımlar v79c masaüstü uygulamalarına taşınacak, o zamana dek Prestij Merkezi'nden.
- Sim: v78 kuralı varsayılan kapalı (`V78=1` ile denenir); ping gecikmesi tepkiye eklenir, donma ortalama gecikmeye katılır, kademe 8 coin oynanmaz; ortalama oyuncu en yüksek açık coinde kademe ≥ 4 (iyi ≥ 3) olunca parası yettiğinde önce Wi-Fi alır (yoksa diğer alımlar sürer — biriktirme kuralı ilk denemede Ember adımını 300 dk'ya çıkardı).
- Sonuç (8 tohum): ortalama 127,7 / 140,0 / 110,8 / 139,3 = ~518 dk (8,6 sa; v78 ~234) · iyi 52,2 / 47,3 / 58,6 / 71,1 = ~229 dk. Duvarlar: Nova 51,5 (koşu 1), Zenith 24,2 (koşu 2), Titan 17,7 (koşu 1). 8 saati geçiyor → kullanıcıya uyarı; sayılar onaysız değiştirilmedi. Yedek `yedek/index.pre79.html`, `yedek/sim.pre79.js`.

## 2026-12-16 — v79b + v79c (şartname §4–§6)
- Ayrı kasalar: Bobby `S.bw`, robotlar `S.rw`; boş kasada işlem açılmaz (Bobby 45 sn'de bir uyarır, robot "KASA BOŞ"). Göç `wl79` bir kez: eski kayıtta kasalar 5× stake ile başlar.
- Sim (kasalı, 8 tohum): koşu 1–4 ort. 120,3 / 141,9 / 115,2 / 141,1 dk, toplam ~518 dk (8,6 sa). 8 saati aşıyor; şartname §12.3 gereği sayılar değiştirilmedi, kullanıcıya bildirilecek.
- Monitör: güç düğmesi, dişli, masaüstü + 12 uygulama (Trading, Bobby Bankası, Otomasyon, Başarımlar, Galeri, Pati Dükkânı, Posta, Hava, Defter, Kamera, Çöp Kutusu, Not Defteri). Oda kupası/ayar düğmesi kalktı (masaüstünde).
- Prestij tuşu: basılı tut 1,2 sn → onay; yeniden başlatma Pati'si koşu Pati'sinin en çok %50'si (`rpCap79`).
- Kamera fotoğrafları ayrı anahtar `trading-idle-foto` (en çok 12, 320×180 JPEG), ana kayıt büyümez.

## 2026-12-16 — v79d + v79e (şartname §7–§10)
- 16 başarım (`ACH79`, saf bölüm), ödül elle alınır (Başarımlar uygulaması, "Al · +X"); eski ACH68 artık puan vermez, `S.bp` korunur.
- Puanlar: şartnamedeki 15/40/100/250 ölçeği ×0,18 ile ölçeklendi (3/7/18/46, 5/15/36, tek 36/46/55); toplam 989 ≈ 1,2 × dükkân toplamı (altın seri hariç 822). Bobby'nin Kumbarası eşikleri $1K/$1B/$1T/$1Qi.
- Kedi Volatilite eğitimi: mağaza açılınca spot; para yetmezse kasanın tamamı alınır, yükseltme yine verilir (kartta gerçek fiyat).
- İkram kapağı: su çevir, süt yukarı çek, ton halka + çevir, mama yırt; Enter adımları, RM tek dokunuş; açılmadan dökülmez. `S.op79` yeni koşuda sıfırlanır.
- Katalog/mağaza kâğıdı: kapalı küçük kitap, Caveat (OFL, `docs/lisanslar/caveat-OFL.txt`) alt kümesi base64 gömülü, ağ isteği yok; sıcak hale RM'de sabit.

## 2026-12-16 — v79f (şartname §11, §5.4)
- Final sokağı (`sk78Start` → `fw79Start`) 4 aşamaya genişledi: sokak (zincir: doyan hayvan evine koşar, ev fışkırır) → mahalle ½ (büyük patlama, akıntılar) → şehir ¼ (altın nehirler, meydanda fıskiye, %85) → dünya (96×96 küre, %100 = başarım 16) → kapanış (dağ, gün batımı, kedi uyur, Bobby uzanır, "Herkes doydu.").
- Ölçüm (masaüstü, başsız tarayıcı): tıklayarak ~1,5 dk, hiç tıklamadan ~2,2 dk + kapanış 10 sn. Her aşama tıklamasız da biter (kilitlenme yok).
- Atla: kapanışa geçer, başarım verilmez; kapanışta ikinci Atla bitiş kartı. Yenilenirse kapanıştan (S.done). `S.st79.fed` ve `S.med79` (madalya, korunur) kayda yazılır.
- Bitiş kartı başlığı madalyadan sonra "Bütün dünyayı doyurdun!".
- Düzeltme: v79d'deki kısa ikram adları ("Süt" → "Milk") eski çeviriyi eziyordu; gerçek adlar kullanıldı. Gerçek tıklama testi artık başarım puanını kurulumda verir (puan elle alınıyor).
- Düzeltme: masa fiziği kare başına en çok 4 adım (33 ms) atıyordu; kare 40–45 ms olan yavaş cihazda (başsız tarayıcı dahil) fizik ~%20 ağır çekim kalıyordu ve v69 zaman testleri sınırda düşüyordu. Üst sınır 6 adım (50 ms, `dt` sınırıyla aynı): 20 fps'te de gerçek zamanlı, 60 fps'te değişiklik yok.
- Test düzeltmesi: v79c Posta testi her tıklamadan sonra listeyi yeniden bulur (yeniden çizim eski düğmeleri koparıyordu; piyasa haberi 1,5 sn'de gelirse yarış oluyordu).

## 2026-12-16 — v80 (kullanıcı mesajı: Wi-Fi akışı, kapak odağı, masaüstü, final)
- Wi-Fi Volatilite eğitiminden sonra kedi tanıtımıyla başlar; öncesinde ping gizli ve gecikme yok. Eski kayıtlar (eğitim görülmüş / Wi-Fi alınmış / prestij) tanıtımı görmüş sayılır.
- Masaüstü ilk tamirde açılmaz; 2. işlemden sonra odaklı tanıtım. Bobby ve Otomasyon kilitli olduğu için tanıtımda atlanır.
- "Pati Dükkânı düğmesi mamanın sağında": kullanıcı ekran görüntüsü gönderdi; eski `#pdukkan` (v61) idi. `applyCos` `display` stilini sıfırlayıp v68'in gizlemesini bozuyordu (prestijden sonra, ekran bozukken görünüyordu). Hep gizli yapıldı.
- Final: önce oda (altın paket) ekranın %40'ı dolana kadar, sonra harita. Hata: gizli zemin yüzünden kapasite 0 → oda aşaması anında bitiyordu; zemin ölçüsü düzeltildi.
- Telefonda kedi balonu sağ panelin arkasında kalıyordu (v79'dan beri); konuşurken kedi katmanı öne alınır. Kapak/odak açıkken bildirimler bekler.
- Denge değişmedi.


## 2026-12-17 — v81a (kullanıcı: `docs/v81-prompt.md` "bu promtu uygula", hatalar)
- Final odası: kedi ve Bobby `FK(4)` ile 4× çiziliyordu, odadaki boylarının ~1,5 katıydı. Ölçek artık `#catw` genişliğinden (`PK`). Mama yığını ekranın en altından yükselir.
- Duvar posteri ve raf telefonda para panelinin altına giriyordu; `room62` telefonda 62 px aşağı (masa: yer değişmedi, aralık 33 px; telefon 14 px).
- **Masaüstü tanıtımı açılmıyordu (kök neden):** `dt80Start` için `calm80()` 1,2 sn kesintisiz doğru olmalı; `G.st==='active'` iken yanlış. Oto-tur açıkken tur biter bitmez yeni tur başlıyor, 1,2 sn hiç sakin kalmıyordu. Ölçüm: aynı kayıtla v80'de 45 sn bekleyişte tanıtım yok, v81'de ~14 sn'de açıldı.
  Çözüm: 2. işlemden sonra tanıtım bitene kadar Oto-tur bekletilir (`G.hold81`; oyuncunun kendi başlatması geçer). Güvenlik: sakin geçen 15 sn'de yine açılamazsa tanıtım atlanır, kedi "sol üstteki oka bas" der.
- Kedi balonu kedinin sol üstünde, siyah zemin sarı yazı (`cb81`); odak balonları (`#fc80 .tx80`) da aynı renk.
- Telefonda "Kurtarma turu" notunun 2. satırı ekran altında kesiliyordu (v80'de de vardı): yazı 34 → 27 px.
- Denge değişmedi.

## 2026-12-17 — v81b (kullanıcı: `docs/v81-prompt.md` §2.1, 2.2, 2.5 masaüstü)
- Masaüstü ızgarası (`S.dk81`, `KEEP79`; eski kayıt `dkNew81` ile göçer): sürükle-bırak (yer değiştirme), kutu seçimi, sağ tık / basılı tut menüsü, yeniden adlandırma (16 harf), klasörler (iç içe klasör yok).
- Çöp sağ altta, görev çubuğunun üstünde; sürükleyip silme, tıklayınca 4 kedi esprisi (art arda aynısı yok). Yalnız Uygulamalar silinmez. Trading silinirse kedi odakla yeniden yükletir (`tg81`); yüklenene kadar tur başlamaz.
- Uygulamalar (mağaza): indirme süresi Wi-Fi kademesine bağlı, kademe 8'de indirme yok. Yeni uygulamada sarı çerçeve (açılınca kalkar), rozet açılınca kalkar, sağ üstte 3 sn bildirim.
- Bobby Bankası ve Otomasyon artık hazır gelmez: açıldıklarında kedi odakla indirtir (`ik81`).
- Görev çubuğu iç temada (uygulama adı solda, saat sağda). Açılış "TI-70" 1,5 sn, sonra her zaman Trading.
- Ekran koruyucu 60 sn hareketsizlikte, 120 sn sonra kendiliğinden kapanma; ayar "Ekran koruyucu" (`S.set.ss81`). Gizli klasör: 8 sn içinde kedi→Bobby→kedi→Bobby→lamba ipi.
- Masaüstünden açılan Pati Dükkânı monitörün içinde. Tanıtım sırası: geri → Trading → Uygulamalar → Başarımlar → Posta → Dükkân → Diğer → çöp.
- Denge değişmedi.

## 2026-12-17 — v81c (kullanıcı: `docs/v81-prompt.md` §2.3, 2.4, 2.5 Oyunlar, §5)
- Galeri: en üstte "Masaüstü Fotoğrafları" klasörü, kodla çizilen 8 duvar kâğıdı (Boğaz gecesi, Pencerede uyku, Parkta top, Yeşil mumlar, Galata akşamı, Boss gezegenleri, Altın mama [final sonrası], Gümüş fırça [varsayılan]).
  Fotoğrafa dokununca menü: Aç / Masaüstü arka planı yap / Masaüstüne koy / Sil (onaylı). Fotoğraf galeriden masaüstüne sürüklenince pencere saydamlaşır, bırakılan hücreye dosya simgesi düşer (`f:` öğeleri); dosya masaüstünde görüntüleyicide açılır.
- Kamera: dokununca sarı kutucuk (sürüklenir), teker / iki parmak / dikey kaydırıcıyla kutucuğun merkezine 1×–4× yumuşak yakınlaştırma (RM'de anında), Sıfırla.
- Uygulamalar'a "Oyunlar" sekmesi: Mama Yağmuru, Bobby Koşusu, Yumak Eşleştirme, Lazer Kovalamaca. Oyunlar monitör penceresinde, 320×180 piksel tuval tam sayı ölçekte; ilk açılışta "Nasıl oynanır", duraklat, pencere/monitör kapanınca durur, rekor `S.mg81` (koşular arası korunur). Para, Pati, başarım vermez.
- Telefonda Yumak 6×4 kartı 38 px çıkıyordu (şart ≥ 44): hücre 45 px'e büyütüldü, kedi şeridi daraldı.
- Sınıf çakışmaları yakalandı: galeri başlığı `.gh81` (v81b sürükleme hayaleti) ve kamera `.cm81` (v81b sağ tık menüsü) yeniden adlandırıldı.
- Denge değişmedi.

## 2026-12-17 — v81d (kullanıcı: `docs/v81-prompt.md` §2.6, §3.1, §3.2, §4)
- Dükkân kategorisi "Bilgisayar süsleri": Stickerlar + LED'ler. LED setleri Buz, Nane, Gün batımı, Lavanta, Kiraz, Altın (yalnız final sonrası) ve Özel LED (24 hazır renk + açıklık 42–64; soluk renk seçilemez).
- **Fiyat kararı:** dükkânın birimi puan (`S.bp`, Pati değil). Şartname "set = bir sticker × 3, Özel = set × 2" diyor; referans orta fiyatlı Kedi sticker'ı 7 puan → **set 21 puan, Özel LED 42 puan**. LED'ler `COS`'a eklenmedi (kategori içi artan fiyat testi bozulmasın); sahiplik `S.cos.own.led_*`.
- LED şeridi: çerçeveden 4 px dışarıda 3×3 nokta, ~14 px aralık, en çok 4 px hale (%25, lamba kapalıyken %35); telefonda ×1,7. Sağ alt çenede 22×12 gümüş bağlayıcı + ince kablo; tık = mod 1–5 (sabit / 5 sn / 2 sn / 0,5 sn / ~60 ms), 1 sn "Mod N". RM'de ya da "LED yanıp sönmesi" kapalıyken A ve B sabit. Kayıt `S.cos.led={set,a,b,mod}`, `S.cos.ledC={a,b}`, `S.set.ledbl` (vars. 1); tanımsız alanlar eski kayıtta sorunsuz.
- Para paneli: bakiye 46 px altın (sığmazsa kendiliğinden küçülür, en uzun $999,99Sp sığar); Bobby satırı 16×16 yüz ikonu + mavi tutar, Otomasyon robot ikonu + yeşil; "Bobby" yazısı kalktı.
- Lamba: sıcak #FFD58A yumuşak kenarlı koni (kaynakta %22 → masada %8), masada elips leke, lekedeki nesnelere %15 yumuşak gölge, monitörün sol kenarında ince sıcak yansıma; kapanırken 0,3 sn söner, açılınca 0,15 sn titrer (RM'de titremez).
- Bobby Bankası / Otomasyon: gümüş fırça gövdeli cihaz — gömme koyu ekran (Bobby mavi, Otomasyon yeşil), mekanik %10/%25/%50/Hepsi tuşları, iki konumlu sürgü Yatır↔Çek, rakam tuşları (00, sil, üst sınır), geniş gümüş-beyaz Gönder. Davranış ve eski banka testi aynı.
- v81b'den kalan hata: telefonda Trading sekmeleri geri düğmesinin altında kalıyordu (masada `.os` etiketi yer açıyordu, telefonda gizli) → geri düğmesi görünürken sekmelere sol boşluk.
- Denge değişmedi.

## 2026-12-17 — v81e (kullanıcı: `docs/v81-prompt.md` §6 final, §6.8 Teşekkürler, §6.9 müzik, §6.10 altın)
- Büyük final yeniden yazıldı (`fn81Start`, `sk78Start = fw79Start = fn81Start`): oda (%40) → pencereye yakınlaşma (`win81`) → 1 İstanbul sokağı (renkli cumbalı evler, simit arabası, martılar) → 2 mahalle (yamaç, Galata Kulesi, evlerden altın dere) → 3 Boğaz (gerçek kıyı çizgisi, köprüler, camiler, Kız Kulesi, vapurlar, 16 meydan) → 4 bulutlu uzaklaşma (~5 sn) → 5 dünya (eğik eksen, döndürülür) → kapanış "Herkes doydu." + "Teşekkürler.".
- Harita verisi: Natural Earth (kamu malı, world-atlas 10m/50m) gömülü vektör (`GEO81`: İstanbul, Marmara, bölge, Türkiye; küre 512×256 RLE), ~19 KB. Ağ isteği yok.
- Sanat pikseli tam sayı (`SC=round(2·dpr)`), kanvas devicePixelRatio ölçekli. Yiyecek yayı tam hedefe iner (parçacık başına yerçekimi). 45 sn takılan aşama kendiliğinden ilerler. RM: parçacık ≤ 400, küre dönmez, uzaklaşma 5 sabit kare.
- Görsel düzeltmeler (ekran görüntüleriyle): uzaklaşmada dikdörtgen kenar → yumuşak oval geçiş; büyük altın elips küçüldü; kutup buzu ve deniz buzu dişli kenarlı (düz daire yok); küredeki altın kare/baklava yerine hücre başına rastgele hızla organik yayılır; küre kenarı camgöbeği değil koyu mavi (neon yok).
- Teşekkürler ekranı (`crOpen81`): eski bitiş kartı yerine akan jenerik (28 px/sn, Hızlandır ×4, tekerlek/sürükle/ok tuşları, Geç); geliştiriciler Tuna Tanrıkulu, Hüseyin Bulut; Teşekkürler altında 20 yer tutucu çizgi (isimler sonra); oyun ekibi; oyuncunun yolculuğu (süre, işlem, en iyi kâr, coin, yıldız, beslenen, 4 koşu süresi); lisanslar. Sonda "Kedin seni bekliyor." + Odaya dön / Jeneriği tekrar izle.
- Hata yakalandı: jenerik sonundaki `.end` sınıfı oyunun eski `.end{display:none}` kuralıyla çakışıp ekranı gizliyordu → `fin81`.
- Odaya dön (`roomBack81`, `S.room81`): oda final sonrası açılır (monitör, masaüstü, madalya); yenilemede odaya dönülmüşse oda, değilse jenerik. Yeni alanlar `fin81`, `room81` (yoksa 0).
- Müzik (`m81make`, `mus81`): ortak 8 ölçülük ana tema; oda 92, sokak/mahalle 104, Boğaz 104, uzaklaşma ritimsiz, dünya 80, kapanış 60, jenerik 112 BPM; kare/testere yok, lowpass ≤ 3,2 kHz (jenerik 5 kHz). Kapanış ve uzaklaşma sessiz çıkıyordu (−53 / −47 dB) → parça kazancı (`gm`) ile diğerleriyle aynı düzeye (~−41 dB). Denetim `araclar/qa/muzik81.js` (smoke tam modda çağırır).
- Altın kaplama (`data-gold` + `S.set.gold81`, vars. açık): final bitince (madalya) gümüş değişkenler altına döner (monitör, paneller, düğmeler, v81d banka/LED bağlayıcı); yazı koyu kahve #3B2A12 (kontrast ≥ 4,5). Aç/kapa: Pati Dükkânı üstünde satır + Ayarlar.
- Smoke: eski v79f final testleri (fw79) v81e'ye göre yeniden yazıldı (3x masa + telefon), v78/v80 final testleri yeni motora uyarlandı.
- Denge değişmedi.

## 2026-12-17 — v81f (smoke, ekranlar, belgeler)
- Ekranlar `docs/tasarim/v81-ekran/` (masa + telefon, 22'şer: oda/LED/para/lamba, masaüstü, galeri, kamera, oyunlar, banka, dükkân süsleri, finalin her aşaması, Teşekkürler, altın oda, ayarlar).
- Final süresi ölçüldü: 45 sn yardım eşiğiyle dokunmadan ~4,5 dk (şartname ~4) → eşik 35 sn; yeniden ölçüm dokunmadan ~4,3 dk, oynayarak ~3,7 dk.
- Ekran çekerken bulundu: Ayarlar'daki "Altın kaplama" satırı "Görünüm" yerine "Oyun" sekmesine düşüyordu (`set68` sınıflandırması) → satır her çizimde Görünüm'e bağlanır.
- Belgeler: `docs/tasarim/v81-tasarim.md`, CLAUDE.md v81 satırı, kod haritası v81 bölümü.
- Denge değişmedi.

## 2026-12-17 — v82a–d (hatalar, başarımlar, masaüstü, kamera, kedi tanıtımları)
- Şartname `docs/v82-prompt.md` (kullanıcı: şartnameyi yaz, sorma, uygula). Zaman için a–d tek kayıtta.
- §1.1 altın paket: hata birebir canlandırılamadı (masa/telefon/dikey, Kediye ver + sürükleme; paket 1,06 sn dökerken görünüyordu). Sağlam düzeltme: finalde paket dökme sırası bitene kadar gizlenmez.
- §1.2 ikram ön animasyonu: v66 `treatDrop66` ikram açılınca `#tdrop66`'yı monitörün önünden düşürüyordu → yalnız listedeki satır parlar.
- Başarımlar 4×4 kare gümüş kutucuk (`.g82`, `--t82`), açıklama `title`'da; masa 126 px, telefon 116 px, taşma yok.
- Klasör odağı `.fz82` (yalnız bilgisayar içi kararır, dışına dokununca kapanır); silme onayı `ask82` (bilgisayar içinde, odak Vazgeç, Esc/Enter); klasör içindekilerle silinir.
- Kamera: 8 filtre `S.set.cf82` (önizleme sabit örnek sahne), sağ altta galeri küçük resmi `.th82` → galeri son fotoğrafta açılır.
- Kedi tanıtımları (fc80 + Volatilite eğitimi cv79): tek karartma, hedef + kedi delikli (`clip-path` evenodd), balon kedinin sol üstünde siyah #0B0B10 / sarı #FFC54D; hedefle çakışırsa yukarı/yana kayar.
- Smoke 3y (v82): 15 kontrol, eski Trading-çöp testi onay kutusuna uyarlandı. Denge değişmedi.

## 2026-12-17 — v82e + v82f (final: hayvan besleme + harita uzaklaşması; ekranlar, belgeler)
- Sokak: yalnız bizim ev dolar (beslenen hayvanla), 36 hayvan, doyan hayvan ekrandan çıkar, dokunuş 60 tane / imleç 0,15 sn'de 8; 40 beslenince mahalle.
- Mahalle: hill81 yerine Boğaz haritasının ×4 kesiti (`mahalle82`). Merkez şartnamedeki Cihangir–Galata yerine 28,976/41,044 (Tarlabaşı–Dolapdere): sokak bloğu ×4'te ~3,7 km geniş, Cihangir merkezli olunca yarısı suya düşüyordu. Galata, Haliç, köprüler görünür.
- Haliç Natural Earth 10 m kıyısında yokmuş (Boğaz sahnesinde de yoktu, Süleymaniye haliçin kuzeyine düşüyordu) → `HAL82` orta çizgi + genişlikle oyuldu; Boğaz da aynı suyu kullanır.
- Harita kamerası: geçiş 2,4 sn, z logaritmik; ölçüm: z tekdüze, köşeler dolu, ortalama renk farkı ≤ 2 (sınır 18). Not: ilk ölçüm 40'larda çıktı, sebep ölçüm (64×36 örnekte ince desen + düşük kaliteli küçültme); yüksek kaliteli 16×9 ortalama ile doğrulandı. Geçişin ilk karesinde RAF zamanı go()'dan önce kaldığı için z 16'yı aşıyordu → k ≥ 0 sıkıştırıldı.
- Dokunmadan süre ilk ölçümde 2,75 dk (mahalle 19 sn) → dokunmadan otomatik besleme ve hayvan gelişi yavaşlatıldı; ölçüm ~3,9 dk (v81 4,3).
- Smoke 3y-e (v82 final, 5 kontrol); v81e testleri yeni davranışa uyarlandı. Denge değişmedi.

## 2026-12-17 — v83 final animasyonu
- Kullanıcı: dokununca ekstra mama yok, sürekli bol mama; hayvan en az 10×; eski (v81) ayrı evli mahalle; bulutlar toz/sis gibi ve doğru yönde, kamera aralarından geçsin; İstanbul→dünya takılmasın; pencereye yakınlaşıp dışarı çıkış; final havası güneşli; önce şartname, en az 8 tur deneme.
- Şartname `docs/v83-prompt.md` 10 turda prototiplerle ölçülerek yazıldı, sonra uygulandı. Hayvan 36/160/420/360 → 360/1600/4200/3600 (minikler Uint32 tampon, büyükler ayna önbelleği).
- Sokakta ilk denemede hayvanlar kenarda yığıldı (mama yanlarına düşüyordu, yürüme 14 px/sn) → yarısı kapılardan çıkar, mama sokağa yayılır.
- Yükselişte oval Boğaz lekesi → dikdörtgen yumuşak kenar; küreden sonra uzayda gri bulut → bulutlar küre diskine kırpıldı.
- Smoke 3y-e (v82 final) yerine 3y-g (v83 final, 7 kontrol). Denge değişmedi.

## 2026-12-17 — v84 oyun sonu düzeltmeleri
- Kullanıcı: "Herkes doydu" arkası değişsin; dünyada yalnız kara mamayla kaplansın; Teşekkürler elle kaydırınca duruyor; dünya daha uzaktan; ayrıntılı şartname yaz ve ona göre finali düzelt (örn. mahalle uzaklaşınca alakasız).
- Şartname `docs/v84-prompt.md` (F1–F7). Mahalle Boğaz'ın hücre kuralıyla ×4 çizildi (v81 cepheden evler bırakıldı; kullanıcı mahallenin değişebileceğini söyledi). Teşekkürler hatası masaüstünde üretilemedi; kaybolan bırakma olayı benzetimiyle yeniden üretildi ve düzeltildi.
- Smoke 3y-h (5 kontrol). Denge değişmedi.

## 2026-12-17 — v85 final dört fotoğraf
- Kullanıcı: mahalle İstanbul'a küçülünce alakasız; "1 mahalle, 2 uzaktan İstanbul, 3 Avrupa ve Türkiye, 4 dünya" olsun; İstanbul'da imlece çok daha fazla mama; dünya/Avrupa'da hayvan görünmesin; Teşekkürler elle kaydırınca hâlâ duruyor.
- Yapılan: İstanbul'a mahalle gömme kaldırıldı; bulutlu yükseliş yerine oynanır "Avrupa ve Türkiye" haritası (`eu85`); 3→4→5 beyaz kesme; İstanbul imleç maması ~8× (0,04 sn, r 6–10); dünyada hayvan noktaları çizilmiyor; jenerik RM'de de kayar, touchend/blur bırakma; `BUILD` v85 (kullanıcı Ayarlar'dan sürümü görebilir).
- Teşekkürler hatası headless'ta yine üretilemedi; olası neden hareket azaltılmış kipte hiç kaymaması (düzeltildi) ya da eski sürüm. Denge değişmedi.

## 2026-12-18 — v86 final animasyonu
- Kullanıcı "uygula bu promtu" (docs/v86-prompt.md, 5. taslak). Yakın İstanbul aşaması kaldırıldı; 4 fotoğraf, beyaz kesme, "…doydu!" levhası, halkalar, kepçe, imleçle yoğun dökme, dünya eylemsizlik, Atla kilidi.
- Karar: aşama-2 ölü kodu şimdilik silinmedi (risk/getiri); kapanış fotoğrafı canlandırma (göz kırpma, kuyruk, güneş) ve muzik81.js eklemeleri ertelendi. "1. foto = sokak" varsayımı kullanıcıya soruldu. Denge ve kayıt değişmedi.

## 2026-12-18 — a1 (v87): final ekleri + kesintisiz uzaklaşma
- Kullanıcı: şartnamenin adı a1; ekler (jenerik kayması, kedi konuşması, el yazısı Teşekkürler, kararma + iki seçenek) a1'in sonuna eklendi ve uygulandı.
- Beyaz kesmeler kamera uzaklaşmasıyla değiştirildi (RM'de kesme kalır). Mahalle ara katmanı, katlanma ve küre bükme ertelendi (görsel risk/süre); denge değişmedi.

## 2026-12-19 — v88: final düzeltmeleri + fiyatlar
- Kullanıcı: Wi-Fi her coinde ×2, Bobby kaldıracı bir seviye daha (en yüksek 4x → 8x), balkon konuşması kalksın, jenerik kendiliğinden açılsın ve kaydırınca durmasın.
- Sim (6 tohum, ortalama oyuncu): v87 517 dk → Wi-Fi ×2 + Bobby 8x 687 dk (koşu 1 Nova 52 → ~190 dk duvar; eşik kalibrasyonu çözemedi, darboğaz Wi-Fi merdiveni).
- Karar: Wi-Fi ×2 her coinde, yalnız Kat.1'in ilk iki coini (Ember, Nova) eski fiyatta → toplam ~582 dk (185/128/120/148), UTH/ITEMP değişmedi. Nova 52, Zenith 40 dk (v87'de de 52/43).

## 2026-12-19 — v90 (k1: g1 → a1 → a2 → a3)
- Denge: `WFK89` Wi-Fi coin çarpanı, `HATC` .5 → .4, `UTH[2]` Vortex 4280 → 3000, Nebula 16700 → 12000. Sim 6 tohum: 582 → 567 dk, iyi 251 → 240, Zenith 40 → 25.
- Teşhis: sim sütunu açılma süresi; Nova duvarı Ember evresinde erken nakit ($100'a ~20 dk). Wi-Fi/eşik/Ember fiyatı çözmedi; sim `cash0` okumuyor → sonraki iş.

## 2026-12-20 — v91 (k1)
- Denge: `LVK90` Pebble kaldıracı ½ fiyat. Sim 12 tohum 561 → 508 dk, iyi 237,6 → 237,5. ¼ denendi (koşu 2–3 bozuldu).
- Ders: 6 tohum tek coin evresinde iki tepeli (Titan 19–71); karar 12 tohumla.

## 2026-12-20 — v92 (k1, tur 2)
- Denge dışı (oturumda 2 denge değişikliği yapıldı). Koşu 1 kaldıraç ipucu: kedi bir kez, koşullu; `TIP79` notu.
- Kullanıcı uyarısı: k1'de g1/şartname öncesi koda geçilmişti → geri alındı, sıra baştan uygulandı; kural k1 skill'ine yazıldı.

## 2026-12-21 — v93 (k1, tur 4, yeni oturum: tek denge hakkı)
- Hatıra paketi: `UTH` koşu 2–4 Hatıra hücreleri ×0,6 + `HATC` 0,3. 6 aday 12 tohumla ölçüldü (tablo `docs/v93-prompt.md`). Seçilen 476 dk, hepsi bitirir.
- Koşu 2'de bitirmeyen tohum 6: likidasyon 24, eşik kaynaklı değil; yeni değerlerle bitiriyor.
- Kendini geliştir (kullanıcı): `.claude/skills/g1` oluşturuldu, k1 skill'ine dersler eklendi.

## 2026-12-21 — v94 (k1, tur 5: yeni kural ≥ 10 konu, fiyat yok)
- 12 madde, 12 konu: kayıt kalıcılığı, hata kaydı, dokunma alanı, klavye, kayıt yedeği, efekt sesi, ipucu, Hatıra damgası, koşu geçmişi, Bobby kumbara, rekor işlem, TR/EN taraması.
- Sapmalar: lamba (canvas) hariç; koşu geçmişi telefonda yok; dokunma 40 yerine 24–36 px (monitör kenarı).

## 2026-12-21 — v95 (k1, tur 6: Prestij Merkezi; Pati ölçeği kullanıcı isteği)
- Kullanıcı: Stop-Loss / Take Profit gibi "saçma" düğümler gitsin; Pati ≈ 10 / 75 / 500 / 3500. "Fiyat yok" kuralına kullanıcının kendi isteğiyle istisna (yalnız Pati + ağaç fiyatı + dükkân açma Pati'si; coin/yükseltme/eşik aynı).
- 15 madde, 15 konu. Otomatik satış düğümleri yerine elle oyun düğümleri (Sabırlı Eller, Mavi Vurgun, Açılış Primi).
- Sim (12 tohum): 476 → ~488 dk; koşu 2 +12–18 dk (ilk prestij 10 Pati ile ağaç küçük). Usta Kaldıraç 60 → 15 olmazsa koşu 3 +20 dk. Pati 10 / 75 / ~500 / ~3500.
- Göç `pm95`: eski oyuncunun Pati'si yeni ölçeğe, ağaç iade.

## 2026-12-21 — v96 + v97 (iki k1 birlikte: Prestij + final)
- Kullanıcı: koşu 1 Pati'si en az 10, en çok 15; diğer her şey serbest. Karar: `patiOf` r=0 kelepçesi `P1R=[10,15]`. PSC[0] 0,12 denendi → sim koşu 2 136,6 → 154,7 dk (24 tohum), geri alındı.
- Final: Yeni Oyun+ (ağaç/Pati/kozmetik/madalya kalır), son ekran özeti, finali tekrar izleme, odaya dönüş ipucu, hata koruması.
- Kullanıcı: "hata ayıkla demiyorum, yenilikçi ol" → `.claude/skills/yenilik` eklendi, g1/k1'e bağlandı (listenin en az yarısı yeni özellik, en az 3 büyük fikir).

## 2026-12-22 — v98 (k1: Pencereye gelenler)
- `yenilik` kuralıyla ilk k1: 13 yeni özellik, 13 ayrı konu, 4 büyük fikir (İsabet puanı, pencere komşuları, Mahalle Gazetesi, rekor filmi). Ödüller yalnız görsel/koleksiyon; para, Pati ve eşik değişmedi (saf bölüm aynı).
- Sonraya: mum grafiği görünümü (kullanıcıya sorulmalı), robot sohbeti. Çıkan: tek işlem turu (ödülü denge ister).
- Smoke 2 paralel sürece bölündü, düşen blok tek başına yeniden koşar; kontrol sayısı azalmadı. 3 süreç denendi: yük, süre ölçen testleri düşürdü.

## 2026-12-22 — v99 (k1: düzeltme turu, fiyatlar açık)
- Kullanıcı bu k1 için fiyatlara izin verdi. Kural: ağaçta her seviye bir öncekinden pahalı; toplam 1059 → 1523.
- Büyük denge değişikliği (oturumun tek hakkı): Katalog 3–4 yükseltmeleri, koşu 4 eşikleri, ikram 3–4. Hatıra kısaltması (v93) korundu; zorluk yalnız yeni içerikte. Sim iyi 54/61/54/62 → 54/69/87/90 dk.
- Ağaç göçü iade + sıfırlama değil: alınanlar durur, Sıfırla ödeneni iade eder.
- Elenen: Nova/Zenith Wi-Fi indirimi (ölçülebilir etkisi yok), mum grafiği (kullanıcı cevaplamadı). Sonraya: Nova duvarı (ortalama oyuncu ~47 dk).

## 2026-12-22 — v100 (k1: yalnız final, sayılara dokunulmadı)
- 16 madde: mama seli, gezen paket, sokağın yüzleri, martılar, yer adları, uçaklar, albüm, aile fotoğrafı deklanşörü, balkon, albüm indirme, jenerik fotoğrafları + konuklar, yarıda kalan finalin sürmesi, sessiz eğitim, Avrupa lekeleri, geçiş kenarı, telefon noktaları/önbellek.
- Dokunmak ek mama vermez (v83 kararı); uçak yalnız hedef değiştirir.
- Jenerikteki 20 "—" satırı isim gelene kadar gizli. Elenen: jeneriği kısaltmak. Sonraya: gece ışıkları.

## 2026-12-22 — v101 (final animasyonları, oda sonrası)
- Kullanıcı: "final bölümü animasyonlarını daha iyileştir odadan çıktıktan sonrası için." k1 değil, doğrudan uygulandı. Fiyat, Pati, eşik, `F86` aynı.
- Karar: dünya → aile fotoğrafı arasındaki beyaz kesme yerine 3 sn eve dalış. Bulutlu yükseliş sahnesi geri gelmedi (v85 kararı); dalış bulutsuz ve kısa. Atla ve hareket azaltma eski kesmeyi kullanır.
- Kapanış 1,8 sn uzadı. Smoke'ta sabit beklemeler koşula çevrildi; ölçütler aynı.
- Bilinen bedel: ekran kartı olmayan makinede dalış ortanca 50 ms/kare (telefonda 17). Sonraya: dalış katmanlarını yarı çözünürlükte çizmek.

## 2026-12-22 — v102 (final: ince pikselli sahneler, yazısız akış)
- Kullanıcı kaldırttı: pencereden akan mama, balkon, yer adları, üst yazılar, sol alt fotoğraflar, tıklayarak açılan jenerik. v100'de eklenen dört fikir geri alındı.
- Karar: piksel sıklığı iki kat (`Q102=2`), sokak yerine meydan; jenerik gece manzarasının üstünden kendiliğinden akar. Fiyat, Pati, eşik, `F86` aynı.
- Smoke'ta yalnız bilerek değişen davranışların satırları güncellendi. Süre sınırı (en uzun kare < 60 ms) gevşetilmedi; kare hızlandırıldı.
- Bilinen bedel: masaüstünde geçişlerin en uzun karesi 67 → 83 ms (ekran kartı olmayan makine). Telefon 60 kare.

## 2026-12-22 — v103 (mahalleden açılış, zor ekonomi, tek raflı mağaza)
- Kullanıcı fiyatlara yeniden izin verdi ("fiyatları bayağı bi artır"). Oturumun büyük denge değişikliği budur.
- Karar: yükseltmeler ×1,6–1,8, coin eşiği ×1,85, ikramlar ×2,7–3,1. Sim ortalama 536 → 740 dk, iyi 288 → 443 dk.
- Reddedilen: her şeyi düz ×2 yapmak (ortalama oyuncu koşu 1'de 338 dk'ya kadar takıldı). Darboğaz coinler `WFK89/LVK90/KM74/UTH` ile yumuşatıldı.
- Pati Ağacı, `PATI`, `P1R` ve tamir $4 aynı.
- Sim düzeltmesi: iflasta kasalar ana kasaya çekilir; nakit bolken en yeni coin geliştirilir. Eski modelin "duvarlarının" bir kısmı bu iki eksikten geliyordu.
- Katalog 1 yükseltmeleri yalnız ~%10 arttı; ×0,75 ve üstü `KM74[0]` Nova'da durduruyor.
- Yeni 5 mini oyun para vermez (v81 kararı).

## 2026-12-22 — v104 (var olanı iyileştirme + Bobby ayarı)
- Katalog ve sağ panel tek dille yeniden çizildi: basılabilir ya da seçili olan gümüş, gerisi koyu gömme. Alım mantığı aynı.
- Bobby'nin denge değişikliği kullanıcı isteğiyle yapıldı: seviyeler düzgün artar, 5 kaldıraç (16x), koşu 1'deki gizli yarı kazanç kalktı, Taze Su $22M → $16M. "20 dakika uzun" diye yorumlandı.
- Reddedilen: boss'ta 5x ya da sınırsız Bobby kaldıracı (oyuncunun oynamaması daha kârlı oluyordu), 32x.

## 2026-12-23 — v105 (biraz daha uzun, yeni açılış, final geçişleri, elde yapılmış görünüm)
- Fiyat ve eşik kullanıcı isteğiyle arttı: sim toplamı iyi 410 → 456 dk, ortalama 599 → 680 dk; boss → Taze Su iyi 13 → 17 dk.
- Reddedilen: Wi-Fi ×1,1 + Volatilite ×1,14 (Katalog 1'de Nova ortalama oyuncuda 30 → 61 dk takılıyordu).
- "Yapay zeka belli olmasın" somut listeye çevrildi: büyük harfli aralıklı etiket, başlık çizgisi, ok işaretli düğme, sol renk şeritli bildirim, ortalanmış kart, Inter yazı tipi kalktı.

## 2026-12-23 — v106 (hikâyeli açılış, el yazısı başlıklar, ciddi para, yasak listesi)
- El yazısı yalnız başlıklarda ve komşu sözlerinde; para, fiyat ve düğmelerde yok (okunurluk ve ciddiyet).
- Para için 8 rakam yazısı denendi, STIX Two Text + düz banka yeşili seçildi. Reddedilen: krem zemin + serif (hazır şablon görünümü), parlak siyah ekran.
- Uygulamalar'da vitrin, nokta, puan ve kart ızgarası kalktı; yerine komşuların el yazısı sözleriyle liste.
- Yapay zeka işi görünen izler kalıcı yasak: `CLAUDE.md` "Yasaklar" + smoke denetimi.
- Fiyat, eşik ve denge değişmedi.

## 2026-12-23 — v107 (ilk dakikalar, tur fişi, pencereler)
- Yeni oyuncu gibi oynanınca iki gerçek engel çıktı: hızlı bırakılan mama paketi masaya düşüyordu, işlem yapmayan oyuncu neden para kazanmadığını anlamıyordu. İkisi de giderildi.
- Pati Dükkânı ödemede kullanılmayan Pati'yi gösteriyordu; artık puanı gösterir.
- Reddedilen: telefonda başarım kartlarını geniş levha yapmak (v82 kullanıcı kuralı: kare, iki cihazda aynı).
- Fiyat, eşik ve denge değişmedi.

## 2026-12-24 — v108 (genel düzeltme, yeni fiyat tablosu, Otomasyon Merkezi uygulaması)
- Kullanıcının tablosu birebir uygulandı; katalog, coin ve koşu çarpanlarının hepsi kalktı. Sim ortalama 679 → 760 dk, iyi 459 → 343 dk: koşu 1 uzadı, koşu 4 kısaldı.
- Eşik fiyatın 1,5 katı. Süt ve ton balığı beklemesi uzadı (iyi oyuncu 33–42 dk); ikram fiyatına izin istenmeden dokunulmadı, kullanıcıya soruldu.
- "Bakiye coin fiyatından azsa tur başlamaz" kuralı kurtarma turunu gereksiz kıldı; kaldırıldı. Kilitlenme yok: $10 altındaki oyuncu kediyi besler.
- Yüksek pingde donma ve bağlantı penceresi kalktı: kullanıcı 200 ms'den başlayan, her zaman oynanan bir sistem istedi.
- Otomasyon Merkezi k1: 12 madde alındı; robota ders verme ve robot giysisi sonraya kaldı, robot gece dersi (çevrimdışı deneyim) dengeyi değiştireceği için çıkarıldı.
