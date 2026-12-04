# v68 tasarım belgesi (2026-12-04)

Şartname: `docs/v68-prompt.md`. Varsayılan ONAY: Volatilite Analiz Sv 2'ye kadar kilitli; başarım puanı ayrı para, yalnız Pati Dükkânı'nda harcanır (Pati yalnız ağaç).
Kullanıcı kısıtı: **monitör küçülmez, masa büyümez** (ölçü testi: monitör 1048×778 sahne px ±%2). Ferahlık monitördeki metin azaltılarak ve ekran doldurularak sağlandı.

## Ekonomi ve Analiz
- Yeni yükseltme **Analiz** (`S.an`, coin başı 0..3, `AMAX`): turda gelen "kötü haber" sayısı Sv0 = 3, Sv3 = 0 (`NWS`, `newsGen`); haber açık pozisyonu ~%8 düşürür.
  Uyarı sarı çubuk (`.nb68`) → "SÖYLENTİ" başlığı → bir kerelik ipucu (`S.nh68`). Grafikte kırmızı ok.
- Volatilite kartı Analiz Sv 2'ye kadar kilitli (boss hariç). Analiz fiyatları `c.ac` (`a0` × koşu çarpanı).
- Fiyat merdiveni artan (Pebble 1.5 / 3.7 / 9.3); `cp` ≥ 1000 için yuvarlar.
- Sim (8 koşu ortalama): 47,0 / 56,1 / 83,7 / 103,1 dk, toplam ~290 dk (~4,8 sa). Yeni coin 7–10 dk, Hatıra ~2,3–3,1 dk. Analiz almayan oyuncu 1. koşuyu bitiremez (0/8).
- Göç: `an` alanı olmayan kayıtta açık coinler `an=3`, `nr68=3` (eski oyuncu haber görmez).

## Düzen (ferah)
- `fit68`: masaüstü sahne genişliği en-boy oranına göre 1600–2100, yükseklik 900; 1920×1080'de sahne tam dolu. Sütun 238 px.
- Sağ sütun `#rc68`: üstte ikonlar (Başarımlar · Prestij Merkezi · Ayarlar, nokta bildirimi), altında "Yükseltmeler" paneli — yalnız 3 kart (Analiz, Volatilite, Kaldıraç), altında kedi penceresi (`#catp`).
- Sol: 2 sekme (Coinler / Mağaza, `#tabs68`). Mağaza sayfaları okla, tuşla ve kaydırmayla değişir (`pg68`): Mağaza / Otomasyon.
- Katalog listesi üst üste: renkli başlık (`.kh68`, `CATC`), aç/kapa, Hatıra rozeti, "+N kilitli", coin satırında "Sv a/b" çubuğu; seçili coinde katalog renginde 4 px şerit.
  Başlık scroll-snap noktası; liste iç çizimden sonra her zaman birleşik HTML ile geri yazılır.
- Monitör: TRADE-OS, gereksiz LCD satırları ve 3 turdan sonra yardım notu gizli; 1920×1080'de en çok 8 metin.
- Masa: lamba, mama paketi (krem pati izi, balık yok), Bobby yatağı; Bobby enerji çubuğu köpeğin üstünde (`#be68`).

## 3B katalog düşüşü
- `drop68`: üç kanatlı katlanmış katalog, arkada huzme + parıltı (izinli tek ışıma), ekranın ortasına düşer; sıra `G.dq68`.
- Katalog 1 (altın), yeni katalog (kendi rengi, `katDrop68`, `S.kat68`), Mağaza (yeşil, Mağaza sekmesini açar), Otomasyon (`#4C8DFF`, `S.auto68`).

## Volatilite eğitimi
- `vt68Show`: hareketli grafik, tek düğme; basınca grafik sakinleşir, 2,2 sn sonra kapanır (`S.vt68`). Para değişmez. Analiz Sv 2'de tetiklenir.

## Başarımlar
- `ACH68` 35 başarım (bronz 5 / gümüş 10 / altın 25, ~405 puan). Sayfa `#ach68` (filtreler), ikon sağ üstte. Puan `S.bp` (`bpT` toplam).
- Pati Dükkânı fiyatları puanla; kıyafetler fiyata göre sıralı (`KP68`). Eski kayıtta tek "Başarımlar geldi" bildirimi (`pmig68`).

## Ek düzeltmeler
- Bildirim sırası (`bq68`): aynı başlıklar "N × başlık" olarak birleşir, dokununca sonraki.
- Ayarlar 3 sekme (Oyun / Görünüm / Geliştirici), sürüm satırı hep görünür. EN çevirileri (`I18N.pat`). Ölü K1 sahne kodu silindi. `BUILD` = v68.

## Yeni kayıt alanları (sürüm 53 değişmedi)
`an, bp, bpT, ach68, vt68, auto68, kat68, pmig68, nr68` (+ `nh68`); `newRun` bunları korur, `an` sıfırlanır.

## Test
smoke 132 kontrol (v68: merdiven, Analiz, göç, eğitim, 3B düşüş, başarım, ferah ölçüleri, Otomasyon oku, katalog düşüşü, çanta pikselleri).
- Ekran görüntüleri: `docs/tasarim/v68-ekran/` (1920×1080 ana ekran, telefon yatay).
