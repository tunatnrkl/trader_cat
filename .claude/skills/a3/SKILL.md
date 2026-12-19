---
name: a3
description: Kullanıcının mesajı "a3" ile başladığında kullan. Kod yazmadan, uzunluk sınırı olmayan, eksiksiz ve uygulamaya hazır tam şartname (prompt) yazar; genelde bir a2'nin üstüne kurulur.
---
# a3 — sınırsız tam şartname

1. Kod yazma. Kaynak: mesajda adı geçen şartname, yoksa son a2'lenmiş `docs/*-prompt.md`.
2. Uzunluk sınırı yok; ama dolgu yok. Her cümle bir karar, ölçü ya da test taşır.
3. Eksiksiz yaz: amaç, kapsam / kapsam dışı, her değişiklik için kod yeri (`grep -n`), şu anki → yeni değer,
   TR + EN metinler (`I18N.en`), kayıt alanları ve göç (`loadSave`), BigInt para, RM, telefon, eski `!important` tuzakları.
4. Ölçümle destekle: sim (`araclar/denge/sim.js`), film şeridi, ekran görüntüsü; sayıları yaz.
5. Kabul ölçütleri + smoke/Playwright testleri, uygulama sırası (küçük adımlar), geri alma planı, açık sorular ve varsayımlar.
6. Değişmez kurallara uy (CLAUDE.md). Tasarım yapısını bozma.
7. Aynı dosyaya "a3" bölümü olarak ekle ya da `docs/vNN-prompt.md` yeni dosya; `araclar/surum.sh` ile kaydet; kullanıcıya yol + 3–5 satır özet.
8. Kullanıcı "uygula" demeden uygulama.
