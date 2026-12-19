---
name: a2
description: Kullanıcının mesajı "a2" ile başladığında kullan. Mevcut bir şartnameyi (son yazılanı ya da adı verileni) kod yazmadan ayrıntılandırır, ölçümle destekler ve aynı dosyada günceller.
---
# a2 — şartnameyi ayrıntılandır

1. Kod yazma. Hedef şartname: mesajda adı geçen, yoksa en son yazılan `docs/*-prompt.md`.
2. Her maddeyi koda bağla: hangi fonksiyon/sabit (`grep -n`), şu anki değer, yeni değer.
3. Ölç: film şeridi, sim, piksel/renk farkı. Sayıları şartnameye yaz.
4. Her madde için kabul ölçütü ve test (smoke kontrolü ya da Playwright adımı) ekle.
5. Riskleri ve tuzakları kısa yaz: kayıt, BigInt, eski `!important`, RM, telefon.
6. Uygulama sırasını ver (küçük, test edilebilir adımlar).
7. Sade kal: tekrar ve süs yok. Kullanıcı kelime sınırı verdiyse uy.
8. Aynı dosyada güncelle, `araclar/surum.sh` ile kaydet, ne eklendiğini 3–5 satırda söyle. "Uygula" demeden uygulama.
