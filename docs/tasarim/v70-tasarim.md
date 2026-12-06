# v70 tasarım belgesi (2026-12-06)

Şartname: `docs/v70-prompt.md`. ONAY varsayılanları:
1. Katalog başlıkları sol şeride sadeleşti (dolu renk kalktı).
2. Müzik araları açık.
3. Bobby değişmedi (yalnız kedi 48'lik ızgaraya geçti).
4. Boss girişinde bir kerelik iki notalık giriş sesi var.
5. Bakiye 48 → 38 px.

Değişmeyenler:
- Monitör 1048×778, masa, kedi kutusu (±2 px) ve v68 ölçü testi.
- Kayıt sürümü 53 ve anahtar aynı. Yeni ayar alanları `S.set.mvol` (0–3, varsayılan 1 = %50) ve `S.set.mgap` (varsayılan 1); eski kayıtta tanımsızsa varsayılan atanır.
- Para, denge, v69 fiziği ve hayvan animasyonları.

Ekran görüntüleri: `docs/tasarim/v70-ekran/` (önce/sonra, 1920×1080 ve iPhone 13 yatay).

## Olgun görünüm (`<style id="v70">`, §2)
- **Yazı:**
  - CSS ve JS'teki bütün 800/900 ağırlıklar 700'e indi; v70 katmanı başlıkları 600, gövdeyi 500 yapar.
  - Monitör dışında 800+ ağırlıklı görünür metin yok (smoke ölçer).
  - Sayılar `tabular-nums`. Küçük etiketler ("SONRAKİ HEDEF", "YÜKSELTMELER", "KATALOG 1") büyük harf, 12 px, `.06em`, ikincil renk.
  - Bakiye 38 px.
- **Şekil:**
  - Yarıçap belirteçleri: kart 10, düğme 8, çip 6, panel 12. Görünür düğmelerde yarıçap ≤ 12 (hap hariç).
  - Ofset "oyuncak" gölgeler yerine üstte 1 px iç ışık ve tek yumuşak gölge.
- **Düğmeler:**
  - Alınabilir yükseltme düğmeleri çerçeveli (1 px altın %60), fare üstüne gelince dolar.
  - Aynı anda yalnız bir dolu birincil var (`.pri70`, `pri70()` 250 ms'de bir): tamir düğmesi görünürse o, yoksa ilk alınabilir yükseltme.
- **Sekme:** seçili sekme altın 2 px alt çizgi + beyaz metin.
- **Katalog başlıkları (`.kh68`):**
  - Lacivert yüzey, 3 px sol şerit ve sayaç rengi `--kc`.
  - `--kc` değişkeni korundu; v68 renk testi geçiyor.
- **Metin renkleri:** `#EEF1FA` / `#A9B3D1` / `#7682A8`. Smoke 6 metin/zemin çiftinde kontrast ≥ 4,5 ölçer.
- **Hareket:**
  - Aşımlı bütün `cubic-bezier` eğrileri (y > 1) `cubic-bezier(.2,.7,.2,1)` oldu (12 yer).
  - Bakiye "pop" ölçeği kapandı.
- **Sadeleşen öğeler:**
  - Balonlar: kedi balonu 8 px yarıçap, 13 px, 600. "Aç!" etiketi büyük harf küçük çip.
  - "YENİ" etiketi altın çerçeveli küçük çip.
  - Ay: 8×8 piksel çizim (×4 = 32 px, eskisi 40), renk `#E8E4D8`, kenar yumuşatma yok.
  - Tamir: kırmızı "ONARIM GEREKLİ" etiketi + "$4 · Onar" düğmesi. Para yetmezse ikincil, yeterse birincil.

## Müzik (§3, "v70 BAŞLA" JS)
- **Motor:** `m70make(ctx, dest, {seed, boss, gap, vol})`. Tohumlu `m70rng`; oyunda tohum rastgele, testte 7.
- **Zincir:** lowpass 3,2 kHz Q .5 → kompresör (−24 dB, 3:1, 20/250 ms) → kırpma .55 (kompresörün otomatik telafi kazancını geri alır) → ana ses. Gecikme 380 ms, geri besleme .25, ıslak %18; yalnız melodi ve strum.
- **Set ve ara:**
  - Set 120–240 sn, ara 40–90 sn tam sessizlik. "Müzik araları" kapalıysa ara 8 sn.
  - İlk set açılıştan 3 sn sonra başlar.
  - Ton F / D / A♭ majör ya da C minör; ardışık setlerde ton aynı olmaz. Tempo 72–84 BPM, set içinde sabit.
- **Bölümler:**
  - Giriş / Akış / Seyrek / Çıkış, her biri 8 ya da 12 ölçü. Ses düzeyleri .6 / 1 / .7 / 1→0. İki Akış art arda gelmez.
  - Set süresi hedefe sığacak şekilde bölümler eklenir.
- **Akorlar:** ton başına 6 dizi, aynı dizi sette en çok 2 kez, art arda asla.
- **Melodi:** pentatonik, 2 ölçülük motif 2 kez çalar, sonra 1–2 nota değişir. 4 ölçülük özetler `mh`'de sayılır; pencereyi tamamlayan ölçü 3. tekrarı yaratacaksa bir nota kaydırılır ya da eklenir.
- **Tınılar:**
  - Pad: ±6 cent, 600 ms / 1,5 sn, 1/20 Hz LFO'lu filtre.
  - Elektrik piyano strum: 25 ms arayla, `PeriodicWave` 3 harmonik.
  - Bas: sine.
  - Davul yalnız Akış'ta: kick 1/3, fırça 2/4 (1,2 kHz), shaker %50; her 4 ölçüde bazen nefes ölçüsü.
  - Arpej ve müzik içi miyav/havlama kalktı.
- **Boss:**
  - Tempo aynı.
  - Kick yalnız 1'de, minör dizi havuzu, bas oktav altı, her 2 ölçüde 55 Hz nabız.
  - En çok 90 sn sürer, sonra normal dizilere döner.
  - Kare ya da testere dalga yok.
- **Ayarlar ve sayfa gizlenince:**
  - "Müzik sesi" 4 kademe (%25–%100, varsayılan %50 = .14 kazanç). "Müzik araları" aç/kapa.
  - Sayfa gizlenince 400 ms'de söner ve askıya alınır; dönüşte yeni bölümden sürer.
- **Eski motor:** `musTick` boş fonksiyon; eskisi `window.__musTick0` olarak yalnız karşılaştırma testi için durur.

## Siren (§5)
- **Çizim:** 14×13 sanat pikseli (11 satır gövde + 2 satır ışın) × 4 = 56×52 sahne px, `#siren` tuvali. Ekranın orta üstüne yapışık, aşağı bakar.
- **Animasyon:**
  - Dönen ışık 8 karede gövde içinde soldan sağa geçer: ön yüz parlak, arka yüz koyu.
  - Kare 1–2'de solda, 5–6'da sağda 2 px'lik ışın görünür.
  - İlk 8 kare 60 ms, sonra 110 ms (~9 kare/sn).
  - Giriş 180 ms yukarıdan iner, çıkış 160 ms yukarı çekilir.
- **Duraklama ve RM:** PAUSED, gizli sayfa ve RM'de durur. RM'de tek sabit kare çizilir, geçiş yok.
- **Haber şeridi:** boss'ta sirenin altına iner (`--nt70`; telefonda +28 px).

## Kedi (§4)
- **Izgara:** `cat48(catGrid3(o))` 64'lük çizimi 48×48 sanat ızgarasına alan ağırlıklı örnekler.
- **Kurallar:**
  - Göz, burun ve ağız gibi ayrıntı renkleri hücrenin en az %30'unu kaplıyorsa korunur.
  - Yalnız kalan tek pikseller temizlenir.
  - Malzeme başına açık / orta / koyu bant gölge.
  - Seçici kontur: alt ve sağ kenar `#0A0F2E`, diğer kenarlar malzemenin koyu tonu.
- **Ölçü ve palet:**
  - Tuval ölçeği `round(sc·4/3)`; CSS kutusu değişmez (smoke: 64'lük çizimle ±2 px).
  - Bütün renkler `KEDI_PALET` içinde; kıyafet, forma, sticker ve v69 pozları aynı yoldan geçer.
- **Geri alındı (kullanıcı 12-06):** kedi yine eski 64×64 çizimle gösterilir. `cat48` kodda duruyor, yalnız `window.__cat48=1` ile açılır.

## Sapmalar (şartnameye göre)
- **Kedi:** elle çizilmiş `CAT70_BASE` yerine otomatik 48'lik örnekleme + kural temizliği kullanıldı. Bütün pozlar ve kıyafetler tek yoldan geçer.
- **Siren ölçüsü:** 56×52'ye ışınlar dahil (gövde 56×44).
- **Bas:** yalnız sine (şartnamede sine + %15 triangle).
- **Görünüm kapsamı:** v70 katmanı ana ekran, sekmeler, katalog başlıkları, yükseltme kartları, balon, tamir ve ay ile sınırlı. Prestij Merkezi ve modallarda yalnız ağırlık (≤ 700) ve eğri değişikliği uygulandı.

## Testler
- **Smoke "3p) v70":**
  - Monitör dışında 800+ ağırlık yok.
  - Düğme yarıçapı ≤ 12 px.
  - En çok 1 `.pri70`.
  - 6 kontrast çifti.
  - Siren: gizli → görünür, yapışık, ortalı, 1 sn'de ≥ 8 kare, RM'de sabit.
  - Kedi: 48 ızgara, palet, ≥ 12 renk, kutu ±2 px.
  - Müzik sesi kademesi.
  - Konsol temiz.
- **`araclar/qa/muzik70.js`** (smoke tam modda çağırır): 20 dk çevrimdışı çizim (22050 Hz, tohum 7). Ölçülenler:
  - Sessizlik oranı %20–35.
  - En uzun çalma ≤ 250 sn.
  - 4 kHz üstü enerji < %3.
  - Tepe < −3 dBFS.
  - Çalma RMS'i eski motordan ≥ 4 dB düşük.
  - 4 ölçülük melodi en çok 2 kez.
  - Ardışık tonlar farklı.
  - Set ≤ 240 sn.
  - Boss'ta tempo aynı, kare/testere dalga yok.
