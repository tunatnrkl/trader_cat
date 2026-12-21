---
name: g1
description: Kullanıcının mesajı "g1" ile başladığında kullan. Kod yazmadan oyunu ölçerek analiz eder; düzeltilmesi gereken ve düzeltilebilecek yerleri puanlı, madde başı ≤50 kelimelik listeyle docs/g1/ altına yazar.
---
# g1 — oyun analizi (şartname: `docs/v89-prompt.md`)
1. Kod yazma. Oku: CLAUDE.md, son `docs/g1/*.md` (önceki karar tablosu), son şartname, `ofis/oyuncu-geri-bildirimi.md`, `ofis/ogrenilenler.md`.
2. Ölç (tahmin yok): sim **12 tohum** (`node araclar/denge/sim.js <kopya> 12 etiket`, index.html'in scratchpad kopyasıyla); gerekirse QUICK smoke, v62-ekran, Playwright ilk 10 dk, kod sağlığı sayıları.
   Sim sütunu = o coinin **açılış** süresi; "X coini yavaş" çoğu zaman bir önceki coinin evresidir.
3. **Yenilik önce (kullanıcı 12-21):** `.claude/skills/yenilik/SKILL.md` her g1'de uygulanır — listenin en az yarısı oyunda bugün olmayan yeni özellik, en az 3 büyük fikir (M/L); hata/cila/test/TR-EN "bakım" sayılır, konu sayısına girmez. Yalnız hata ayıklayan g1 = başarısız g1.
4. Mercekler: tempo, ilk 10 dk, çekirdek döngü, Bobby/robot, prestij, final, görsel, mobil, performans, kayıt, TR/EN, RM, ses, kod/test.
5. **k1 için:** liste en az 15 madde ve en az 10 ayrı konu (mercek) içerir; k1 paketi bunlardan ≥ 10 ayrı konuyu alır; paketin en az yarısı yeni özellik, en az 1 büyük fikir (kullanıcı 12-21). Her konuda S emekli, bir sürüme sığan en az bir madde bulunur.
6. Madde: "N. [Gerekli|Olabilir] Başlık — kanıt · yer · öneri · emek S/M/L · risk", en fazla 50 kelime; Gerekli önce, puan = etki × yaygınlık ÷ emek.
7. **Fiyat/eşik/denge önerisi yazma** (kullanıcı 12-21, yeniden izin verene kadar). Sim yalnız oynanış değişikliğinin süreyi bozmadığını doğrulamak için koşulur. Yeni oynanış, görsel süs, ses, rehber, Prestij Merkezi içeriği, final, mobil, erişilebilirlik, kod/test öne çıkar.
8. Kullanıcının geri aldığı kararları önerme; glow/neon/emoji yok; kayıt/BigInt/calculateTradeResult kuralları bozulmaz.
9. Çıktı `docs/g1/AAAA-AA-GG[b].md` (ölçüm özeti + liste); kullanıcıya ilk 5 madde + yol. k1 içinde değerlendirme tablosu aynı dosyaya eklenir.
