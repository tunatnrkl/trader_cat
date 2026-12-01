# v63 ekonomi (faz 2b) — ilerleme notu

Ajan: oyun tasarımcısı + ekonomist. Kapsam: Pati teşhisi + yeni formül + kalibrasyon + dükkan fiyatları (ONAY B önerisi).
`index.html`'e DOKUNULMAZ. Çalışma kopyası: `araclar/denge/index-v63-econ.html`. Sim: `araclar/denge/sim.js` (index.html ile geriye uyumlu:
yeni profiller/ps/att yalnız yeni profillerde, `patiOf` yoksa eski formül ve REF ağacı).

## Yapılanlar
- [x] Brief (3.6, 4.7, 5.3), CLAUDE.md okundu; kopya alındı (temel: 2075286).
- [x] sim: `realRound` (insan modeli: geç alım/erken satış), profiller `gercekci`, `gtemkin`, `giyi`, `insan`; `ps` (yıldız sayılma olasılığı, robot hariç),
      `att`/`bob` (kullanılmadı, 0'da kapalı), `SIMTIP` env ile geçici profil ayarı; rapor: yıldız oranı %, Pati dökümü, katalog başına yıldız Pati'si.
- [x] Teşhis ölçümü (bugünkü formül, index.html, 8 tohum): `sonuc-v63once_*.json`.
- [x] Kopyada: `PATI` 4 elemanlı, `JPV=[3,6,12,24]`, `CATB`, `ACHP`, `patiOf` (saf), `jpp` ×1,5, Boss Ödülü 4→6, pzCalc → patiOf.
- [x] sim: ağaç politikası `polTree` (kökler → Tüccar → Otomasyon → Kasa, en ucuz), `POLBANK` (0,85,305,725), `treeFor` (v63 dosyada POL, yoksa REF), `KTIP` env (kalibrasyon profili).
- [~] Kalibrasyon koşu 2–4 başladı (KTIP=gercekci, 5 tohum × 9 tur), çıktılar scratchpad `kal_<r>.txt`.

## Bulgu (ara)
- `insan` profili (gerçekçi tepki + erken satış) bile yıldızı %85–98 tutturuyor: yıldız coin başına bir kez ve coin ~25 tur oynanıyor →
  oran beceriden değil coindeki tur sayısından geliyor. Kullanıcının ~50'si: az tur (test kipi / koşu ortasında v62'ye geçiş, js/ss=0) ile açıklanabilir.
- Koşu 4'te (final) Yıldız Avcısı + Jackpot Gücü + JPV 24 ile yıldız Pati'si tabanı ezip geçiyor → JPV[3] düşürülmeli (ölçülüyor).

## Durum: BİTTİ (2026-12-01)
- [x] Kalibrasyon koşu 2–4 uygulandı (kopyada UTH[1..3], UFD).
- [x] PATI=[65,180,300,230], YCAP (%35) eklendi; 8 tohum doğrulama: `sonuc-v63_*.json`.
- [x] Dükkan fiyatları kopyada (SHOPP 15, toplam 659).
- [x] Sonuç belgesi: `docs/tasarim/v63-ekonomi.md` (tablolar, sabitler, göç kuralı, sapmalar).
- [x] sim index.html ile birebir geriye uyumlu (v62 koşu 1 sonucu aynı).
- Ara JSON'lar silindi; scratchpad çıktıları geçici.

## Açık (Yönetici kararı)
- YCAP onayı; otomasyon payı koşu 2–3 %17/%20; temkinli 2x oyuncu yavaşlaması; final Pati için oyun kodu değişikliği; S.over göç +300.
