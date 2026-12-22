---
name: k1
description: Kullanıcının mesajı "k1" ile başladığında kullan. Kombo, baştan sona uygulayarak çalışır — g1 → g1'i değerlendir → a1 → a1'i değerlendir → a2 → a3 (a2'ye göre) → a3'ü oyuna uygula → GitHub'a yayınla.
---
# k1 — kombo (kullanıcı "k1" dediğinde uygulama dahil tüm zincir yürür)

**Sıra kesindir (kullanıcı 12-20):** her adımın belgesi yazılmadan sonraki adıma geçilmez; a3 bitmeden `index.html`'e dokunulmaz (deneme bile yok; sim denemeleri yalnız scratchpad kopyasında). Ek "uygula" beklenmez. Her adımın çıktısı bir sonrakinin girdisidir. Mesajda konu varsa g1 ona odaklanır.

1. **g1:** `.claude/skills/g1/SKILL.md` ile analiz et, `docs/g1/AAAA-AA-GG.md` yaz. Önce baz sim'i (12 tohum, scratchpad kopyası) arka planda başlat; beklerken okuma/belge işini yap.
2. **g1'i değerlendir:** her maddeye Al / Sonra / Çıkar + gerekçe; kararı g1 dosyasına yaz. **Paket en az 10 madde, 10'u da ayrı konu** (kullanıcı 12-21: "hiçbir şey eklememişsin"): ör. ilk 10 dk/rehber, görsel süs, ses, mobil, erişilebilirlik, Prestij Merkezi, final, kod sağlığı/hata kaydı, test, TR/EN, performans. **Fiyat/eşik/denge maddesi alınmaz** (kullanıcı 12-21: "fiyatlarla oynama artık, farklı şeylerle ilgilen"; yeniden izin verene kadar). Konu listesinden "denge" çıkar. Aynı konudan iki madde tek sayılır.
3. **a1:** seçilen paketi uygula; önce en sade şartname (`docs/vNN-prompt.md`).
4. **a1'i değerlendir:** eksik, çelişki, kural ihlali; düzelt.
5. **a2:** a1 şartnamesini ayrıntılandır (kod yeri, ölçüm, kabul, test, sıra) ve uygula.
6. **a3:** a2'ye göre sınırsız tam şartname yaz (a1'e göre değil); yeni güncellemeleri ekle.
7. **a3'ü oyuna uygula:** `index.html`, `BUILD` +1, yedek, smoke tam geçmeli.
8. **GitHub'da yayınla:** `araclar/surum.sh` ile geliştirme dalına (PR yok, main yok).
9. Kullanıcıya: seçilen/çıkarılan maddeler, ö1 tarzı ≤100 kelime özet, commit kimliği.

Dersler (tur 1–6): kullanıcı mesajında açıkça sayı verirse (ör. Pati ölçeği) "fiyat yok" kuralına yalnız o konu için istisna, gerisi yasak; ölçek değişince sim `POLBANK` ve eski smoke beklentileri de güncellenir; denge kararı 12 tohumla; sim sütunu açılış süresidir; deneme hep scratchpad kopyasında, birden çok aday paralel sim; kabul ölçütüne sayı yaz.

Sınırlar: değişmez kurallar (kayıt, BigInt, tasarım yapısı) geçerli; oturumda en fazla bir büyük denge değişikliği; smoke geçmezse kayıt yok, nedenini söyle.

## Yenilik kuralı (kullanıcı 12-21)
- g1 adımında `.claude/skills/yenilik/SKILL.md` uygulanır: k1 paketinin en az yarısı oyunda bugün olmayan yeni özellik, en az 1 büyük fikir (M/L). Hata/cila/test/TR-EN "bakım"dır, konu sayısına girmez.
