---
name: k1
description: Kullanıcının mesajı "k1" ile başladığında kullan. Kombo — sırayla g1 analizi, maddeleri değerlendirip seçme, seçilene a1, a1'i değerlendirme, a2, a3, a3'ü değerlendirme ve GitHub'a kayıt. Kod yazmaz.
---
# k1 — kombo (g1 → seçim → a1 → değerlendirme → a2 → a3 → değerlendirme → GitHub)

Kod yazma. Her adımın çıktısı bir sonrakinin girdisidir. Mesajda konu verildiyse g1'i o konuya odakla.

1. **g1:** oyunu analiz et, `docs/v89-prompt.md` kurallarıyla madde listesi yaz (`docs/g1/AAAA-AA-GG.md`).
   g1 skill'i yoksa aynı kuralları elle uygula.
2. **Değerlendir ve seç:** her maddeye "Al / Sonra / Çıkar" + bir cümle gerekçe (etki, emek, risk, tasarım sınırı).
   Birbirine bağlı ve tek sürümde yapılabilir bir paket seç. Kararı g1 dosyasının sonuna yaz.
3. **a1:** seçilen paket için en sade şartname (`a1` skill'i) → `docs/vNN-prompt.md`.
4. **a1'i değerlendir:** eksik, çelişki, aşırı kapsam, ölçülemeyen madde, kural ihlali (kayıt, BigInt, tasarım). Düzelt; kısa "Değerlendirme" notu ekle.
5. **a2:** aynı dosyayı ayrıntılandır (`a2` skill'i): kod yerleri, ölçüm, kabul, test, sıra.
6. **a3:** aynı dosyaya sınırsız tam şartname (`a3` skill'i).
7. **a3'ü değerlendir (final):** a1–a2 ile tutarlılık, eksik test/kabul, kural ihlali, uygulanabilirlik; düzelt, "Final değerlendirme" notu ekle.
8. **GitHub'da yayınla:** g1 dosyası + şartnameyi tek `araclar/surum.sh` ile geliştirme dalına kaydet ve gönder (PR yok).
9. Kullanıcıya: dosya yolları, seçilen/çıkarılan maddeler, ö1 tarzı ≤100 kelime özet, commit kimliği.
10. Kullanıcı "uygula" demeden uygulama.
