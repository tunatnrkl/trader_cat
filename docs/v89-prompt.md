# v89 — g1 skill'i: oyun analizi ve öneri listesi (a1)

## Amaç
Kullanıcının mesajı "g1" ile başlayınca yapay zekâ oyunu baştan sona analiz eder. Sonra iki liste çıkarır: **Düzeltilmesi gerekenler** (bozuk, can sıkan, kural dışı) ve **Düzeltilebilecekler** (iyileştirme). Kod yazmaz. Kullanıcı "uygula 3, 7" ya da "a1 5" demeden hiçbir şey uygulanmaz.

## Neden
Oyun 26 stil katmanı, 2086 `!important`, 1,9 MB ve 13 bin satıra ulaştı. Her sürümde yeni özellik eklendi, bütün resme bakan bir adım yok. Sim v88'de ~582 dk (hedef v64'te 4,3 sa idi). Nova 52 dk, Zenith 40 dk (ölçüt 35). g1 bu birikmiş borcu düzenli olarak görünür kılar.

## Skill'in davranışı (`.claude/skills/g1/SKILL.md`)
1. **Oku:** `CLAUDE.md`, `docs/kod-haritasi.md`, son şartname, `ofis/oyuncu-geri-bildirimi.md`, `ofis/ogrenilenler.md`.
2. **Ölç (tahmin yok):**
   - `node araclar/denge/sim.js index.html 6 g1`: coin başına süre, duvarlar, koşu toplamı.
   - `QUICK=1 node araclar/qa/smoke.js`: kalan kontroller, konsol hataları.
   - `node araclar/qa/v62-ekran.js <tmp> hepsi`: masa + telefon, TR/EN taşma.
   - Playwright ile ilk 10 dakikayı oyna. Tıklama sayısını, bekleme anlarını ve anlaşılmayan ekranları not et.
   - Kare süresi: ana ekran, final, telefon (844×390).
   - Kod sağlığı: stil katmanı ve `!important` sayısı, ölü kod, kopya fonksiyon, kayıt alanı sayısı.
3. **Mercekler** (her birinden en az bir bulgu ara, yoksa "temiz" yaz):
   - Tempo/ekonomi
   - İlk 10 dakika ve öğreticiler
   - Çekirdek döngü hissi (al-sat, kaldıraç, risk)
   - Bobby/robot dengesi
   - Prestij ve tekrar oynama
   - Final
   - Görsel tutarlılık (v62 kuralları)
   - Mobil/dokunma
   - Performans
   - Kayıt güvenliği/göç
   - TR/EN
   - Erişilebilirlik ve RM (azaltılmış hareket)
   - Ses
   - Kod sağlığı ve test süresi
4. **Madde biçimi** (her madde en fazla **50 kelime**):
   `N. [Gerekli|Olabilir] Başlık — kanıt (sayı/ekran) · yer (`fonksiyon`/sabit) · öneri · emek S/M/L · risk.`
5. **Sıralama:** önce Gerekli, sonra Olabilir. Her grup kendi içinde puana göre dizilir: puan = etki (1–3) × kaç oyuncuyu etkiler (1–3) ÷ emek (1–3). Toplam 15–25 madde. Benzer maddeleri birleştir.
6. **Tasarım sınırı ve serbest alanlar (kullanıcı 12-19):**
   - **Bozulmaz:** genel tasarım yapısı. Oda, masa, monitör ölçüsü, panel yerleşimi ve renk belirteçleri kalır.
   - **Serbest:**
     - hazır tasarıma minik görsel eklemeler (ayrıntı, küçük süs, ince animasyon);
     - oyun matematiği (fiyat, eşik, kazanç, süre);
     - Prestij Merkezi'ne madde ekleme/çıkarma ve Prestij matematiği (Pati, ağaç maliyeti, çarpanlar);
     - yeni özellik ve oynanış önerileri.
   - Matematik önerisinde önce/sonra sim sayısını ya da beklenen etkiyi yaz.
7. **Yasaklar:**
   - Kayıt formatını, BigInt para kuralını ve `calculateTradeResult` tekliğini bozan öneri yazma.
   - Kullanıcının geri aldığı kararları yeniden önerme (ör. kedi 48'lik çizim, Ayna, v75 Prestij düzeni). `CLAUDE.md` ve `ofis/karar-gunlugu.md`'yi kontrol et.
   - Glow/neon/emoji önerme.
8. **Çıktı:** `docs/g1/AAAA-AA-GG.md` (ölçüm özeti + liste). Kullanıcıya yalnız ilk 5 maddeyi ve dosya yolunu ver. `araclar/surum.sh` ile kaydet.

## Taslak SKILL.md
```
---
name: g1
description: Kullanıcının mesajı "g1" ile başladığında kullan. Kod yazmadan oyunu ölçerek analiz eder; düzeltilmesi gereken ve düzeltilebilecek yerleri puanlı, madde başı ≤50 kelimelik listeyle docs/g1/ altına yazar.
---
# g1 — oyun analizi
1. Kod yazma. Oku: CLAUDE.md, docs/kod-haritasi.md, son şartname, ofis/oyuncu-geri-bildirimi.md.
2. Ölç: sim (6 tohum), QUICK smoke, v62-ekran hepsi, Playwright ile ilk 10 dk, kare süresi, kod sağlığı sayıları.
3. Mercekler: tempo, ilk 10 dk, çekirdek döngü, Bobby/robot, prestij, final, görsel, mobil, performans, kayıt, TR/EN, RM, ses, kod/test.
4. Madde: "N. [Gerekli|Olabilir] Başlık — kanıt · yer · öneri · emek S/M/L · risk", en fazla 50 kelime.
5. Sırala: Gerekli önce; puan = etki × yaygınlık ÷ emek; 15–25 madde.
6. Genel tasarım yapısı bozulmaz. Serbest: minik görsel eklemeler, oyun matematiği, Prestij Merkezi madde ekle/çıkar + Prestij matematiği, öneriler (matematikte sim sayısı ver).
7. Geri alınmış kararları, kayıt/BigInt bozan ve glow/emoji önerilerini yazma.
8. docs/g1/AAAA-AA-GG.md olarak kaydet (surum.sh). Kullanıcıya ilk 5 madde + yol. "uygula N" denmeden uygulama.
```

## Değişmeyenler
`index.html`, kayıt, ekonomi tabloları, smoke. a1/a2 skill'leri aynen kalır. g1 bulguları istenirse a1 → a2 → uygula zincirine girer.

## Doğrulama
- `.claude/skills/g1/SKILL.md` var; `CLAUDE.md` komut bölümüne g1 satırı eklenmiş.
- İlk g1 çalışmasında çıkan dosyada:
  - 15–25 madde var, her madde ≤ 50 kelime (`wc -w` ile kontrol);
  - her maddede bir sayı ya da ekran kanıtı ve bir kod yeri var;
  - en az 10 mercek ele alınmış;
  - `index.html` değişmemiş.

## Varsayımlar
- "Madde başı 50 kelime" kanıt ve yer dahil sayılır.
- Analiz uzun sürebilir (sim + smoke ~20 dk). Bu kabul edilir; QUICK smoke kullanılır.
- Liste Türkçe yazılır.
