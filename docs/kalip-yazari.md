# Kalıp yazarı kartı (Soru Üreteci) — tek sayfa özet
Kalıp/kurgu yazan ajan yalnız bunu + `docs/sahne-katalogu.md`'den kendi konusunun bölümünü + kendi issue'sunu okur.
Tüm yollar depo köküne göredir.

## 1. Kalıp ve kurgu kuralları 
- **Kurgu sayısı:** her kalıp en az 5 kurgu (ana + 4). Kurgu yalnız ad/etiket değiştiremez; nesne/düzenek ve DURUM değişir
  (ör. dinamometreyle tartı, sarkaç, ters soru, sıfır kuvvet noktası). Çoğu kurgu aynı fizik modelinde kalır (yeni SOLVER gerekmez);
  modeli değiştiren kurgu kalıp başına 1–2, ona SOLVERS + `steps` yazılır.
- **Gerçeklik:** sayılar nesneye göre gerçekçi (`tools/gerceklik.json`: nesne + birim → aralık; tablo yetmezse genişlet).
  Etiket çizgiye binmez (halo kullan); ölçek/yörünge çizimleri ölçekli.
- **Şekil:** her kurgunun kendi şekli; çizimler `figures.js` sahne kütüphanesinden (kural 7). Kalıpta satır içi nesne çizme.
  Gerekli nesne yoksa önce `figures.js`'e açıklama satırıyla ekle + dışa aktar, `tools/sahne-galeri.js` ORNEK'e örnek koy,
  `node tools/sahne-galeri.js --md docs/sahne-katalogu.md` ile kataloğu yenile. Var olan nesneyi
  değiştirirsen önce `sekil-imza.js --kaydet`, sonra `--karsilastir` (0 fark) ve `uyum.js` 0 fark; yeni davranış = yeni seçenek.
- **Çözüm:** kurguya özel `steps` yalnız model/adım değişiyorsa; aksi halde ortak çözüm `cozumler.js`'de (`{if:kurgu==3|…|…}`).
  `{if:}` içinde `|x − y|` yazma; `{=max(a,b)} − {=min(a,b)}` kullan. Bağımsız SOLVERS (`tools/dogruluk.js`), yalnız ekleme.
- **Aile kuralı:** bir düzenek = kolay (doğrudan), orta (ters soru), zor (iki adım/durum değişimi); hepsine aynı `aile: '<ad>'`.
  Aynı aileden iki kalıp aynı teste girmez (engine, yalnız v2).
- **statements:** kurgulu yargı kalıbında ana kalıba `type:'statements'` yazılır. Doğru şıkların 7 kümesi de çıkmalı (yargi-dagilim).
- **v1/v2:** yeni kalıp ve kurgular yalnız v2'de görünür; `uyum.js` v1 = 0 fark. Ana alanları (vars/where/distractors/decimals/
  figure/statements/lures) değiştirme, kurgu `scenarios`'a eklenir; değiştirdiysen `v1-koru.js`. Kalıpta **iki `v1:` anahtarı
  olmaz** (çift anahtar, sonraki sessizce ezer; v1-koru sonrası kontrol et). Kavram `bank`'ına yalnız sona ekle.
  `questions/_surum.js` ve `tools/uyum-v1.json` dondurulmuş, dokunma.
- **Testte tekrar:** ≤12 soruluk testte aynı kalıp tekrar etmez (`NO_REPEAT_MAX = 12`); 13+ tekrar eder.
- **Dış model çıktısı** (başka bir modelin yazdığı soru/çözüm) dala girmez; yalnız kendi yazdığın ve kodla doğruladığın içerik.
- **Kalite kapısı kuralları (aile-3 dersi, 6 Ara):** (1) Aynı düzenek + aynı model, yalnız "ne soruluyor" değişiyorsa kurgu DEĞİL;
  nesne, düzenek ve durum birlikte değişir. (2) Zor/iki adım kalıpta HER kurgu ≥2 ayrı fizik adımı, `steps` ikisini ayrı gösterir.
  (3) Şekil metinle birebir: metindeki her cisim/konum/başlangıç durumu şekilde aynı. (4) Çözülen niceliği vars uç değerleriyle
  (min/max) hesapla, nesneye göre gerçekçi tut (çocuk 20–60 kg, otomobil ≤40 m/s); kurgu-denetim bunu yakalamaz.
  KAPI'dan önce her kurgunun PNG'sine bak: `bash tools/kapi.sh . <çıktı-klasörü> <id>` (check/dogruluk/kurgu-denetim + 5 kurgunun PNG'si).
- **Oturum:** bir oturum = bir issue. Bitince commit + push + issue'ya DURUM/BİTTİ yorumu ve dur. Başka kalıba/dosyaya dokunma.

## 2. Araç komutları (site reposu kökünde; her aracın kullanımı kaynağın ilk satırlarındaki yorumda)
Seçim argümanları (check/dogruluk/kurgu-denetim/kurgu-tekrar/sekil-imza/kalip-al): `--id a,b` (`fiz-hareket-*` joker),
`--dosya questions/x.js`, `--konu hareket`, `--ornek N`, `--sessiz`.
- `node tools/kalip-al.js <id> --ozet` kalıbın dosya:satır aralığı, değişkenleri, kurgu satırları; `--kurgu N` o kurgunun kaynağı (`--ham` düz).
- `node tools/kurgu-say.js` her kalıbın kurgu sayısı (hedef ≥5).
- `node tools/check.js --id <id> --sessiz` şablon + doğruluk + v1 parmak izi, tek satır özet (~1 s). Tam tarama yalnız dal sonunda.
- `node tools/dogruluk.js --id <id> --sessiz` cevap/şık/çeldirici denetimi + bağımsız SOLVERS karşılaştırması.
- `node tools/kurgu-denetim.js --id <id> --sessiz --ornek 10` yazı–çizgi çakışması, sayı gerçekliği, kurgu farklılığı (0 bulgu, 0 uyarı); `--katı`, `--png <klasör>`.
- `node tools/kurgu-tekrar.js --id <id> --sessiz --ornek 5` kurgu dağılımı.
- `node tools/yargi-dagilim.js --id <id> [--ornek 200] [--kurgu]` statements kalıbında 7 doğru-küme dağılımı (eksikli = 0 olmalı).
- `node tools/uyum.js` v1 = 0 fark (tam check de çağırır). Fark çıkarsa `git worktree add <geçici> ad6e2be` + `node tools/v1-koru.js <geçici> [id…]`.
- `node tools/sekil-imza.js --kaydet <json>` / `--karsilastir <json>` şekil davranışı değişmedi kanıtı (0 fark).
- `node tools/sahne-galeri.js --png` sahne galerisi (`galeri/sahne-galeri.png`); `--md <katalog.md>` kataloğu yeniler.
- `node tools/hucre.js` sınıf×konu×zorluk×biçim kalıp sayıları ve 10'a açık.
- `[OUT=<klasör>] node tools/onizleme.js <id>` kurgu 1–5 şekil SVG + HTML; `node tools/ekran.js <html> <png>` PNG. Hepsi birden: `bash tools/kapi.sh . <klasör> <id>…`.
- Tam test paketi (check, uyum, dogruluk, e2e) GitHub Actions'ta koşar; yerelde yalnız `--id` ile.

## 3. İskelet üreteci
```
node tools/iskelet.js --id fiz11-x-y --sinif 11 --konu momentum --zorluk kolay --tip mc|statements|order|changes|yazili \
     [--aile ad] [--dosya questions/fizik-x.js] [--solvers tools/solvers-x.js] [--kurgu 5] [--kuru]
```
- `--kuru` yazmadan kodu basar. Dosya verilmezse `questions/fizik-<konu>-yeni.js` (yoksa açılır + `questions/_liste.js` satırı; #16'dan sonra HTML'e dokunulmaz); var olan dosyada IIFE sonuna eklenir.
- Üretir: N boş kurgulu kalıp (tr/en/de TODO), `_mufredat.js` satırı (Maarif'te yoksa 0 yap), `tools/solvers-<ad>.js` taslağı (dogruluk.js solvers-*.js'i kendisi yükler).
- Yardımcılar `QB.ORTAK` (`questions/_ortak.js`): X, FC, L3, flags, flipLures, yatayFig, kureFig, eskFig. Kopyalama, bunları kullan.
- TODO kaldıkça check.js AÇIK HATA verir. Doldur → check/dogruluk/kurgu-denetim `--id <id> --sessiz` = 0.
- Tam check uzun sürer: yerelde koşma, GitHub Actions'a bırak.

## 4. Commit, issue, PR
- Kilit kuralı (`CLAUDE.md`): issue'yu kendine ata, tekrar oku, `BAŞLADI` yorumu yaz. **main'e asla** push yok; değişiklik PR ile.
- Commit: kısa, Türkçe; her kalıptan sonra commit + push (limit dolarsa iş kaybolmaz). Dal her oturum başında `origin/main`'i merge eder.
- Kullanıcıya soru yok; belirsizlikte en makul varsayım, raporda belirt.
- Issue yorumu: `KAPI: ilk 2 hazır (<id1>, <id2>)` (yazıp durmadan devam), `DURUM: dal, commit, biten/kalan`, `BİTTİ: kalıp listesi, hucre önce/sonra, öz kontrol 8/8`.
- PR açıklaması: yeni kalıp listesi (id, kova, aile), `Closes #<no>`. GitHub testleri yeşil olmadan PR'ı incelemeye açma.

## 5. Katalogdan yalnız kendi konunu oku 
```bash
grep -n '^## ' docs/sahne-katalogu.md   # bölüm başlıkları + satır no
sed -n '<başlangıç>,<sonraki bölümün satırı - 1>p' docs/sahne-katalogu.md
```
Bölümler: Temel, Devre, Mekanik, BHH, Kütle çekim, … Tüm kataloğu okuma. Konunun bölümünde nesne yoksa kural 7'deki ekleme yolu.

- **Maarif sınıfı (7 Ara, sürüm 4'ten sonra):** `iskelet.js` artık `--maarif <0|9-12>` ister (Maarif sınıfı; `--sinif` eski programın sınıfıdır, varsayılan yok); `_maarif.js` FİZ koduna bak, müfredat satırına FİZ kodunu yoruma yaz. Şekil etiketleri f.$ ile tr/en/de; çeldirici '0 birim' çıkmasın (yeni kalıpta `celdiriciIsaret`; yuvarlanmış cevaba %1'den yakın çeldiriciyi motor uzağa taşır, yakınlık bilerekse `yakinCeldirici: true`); şekil metinde olmayan büyüklük yazmaz.

## 5b. Matematik kalıpları (#212)
- Dosya `questions/matematik-<konu>.js`, `subject: "matematik"`, konu `mat-…`; Maarif sınıfı `questions/_mufredat-matematik.js` (TYT pilotu 0).
- Çözücü `tools/solvers-matematik-<konu>.js`; kapalı formül değil, deneme ya da adım adım benzetme. Şekil zorunlu değil (sözel problem).
- Kesirli cevap `kesir: true`, metinde `{=ifade:k}`; ifade şıkları `ifade: [{ t, f }]` + `{poly:…}` (ayrıntı README → Soru tipleri).
- `aile` yazılmaz: kalıbın kurguları zaten ayrı durumlar; aile verilirse bir testte yalnız biri çıkar.
- Açık uçlu matematik TYT/AYT'de çıkmaz; Maarif sınıfı eşlenmeden yazılmaz.

## 6. Kesin kurallar ve öz kontrol (geri gönderme nedenleri)
- Kurgu-denetim bulgusu şekle süs (anlamsız çizgi, nokta, kesikli kutu) ekleyerek kapatılmaz; gerçek farklı düzenek/durum yazılır.
- Aynı düzenekte yalnız sayı/ad değişen kurgu sayılmaz. Şekiller ölçekli (farklı boyut farklı çizilir).
- `.fig .acc` text'i görünmez yapar; etikette cls "acc" kullanma.
- Uzun kırılmaz ifade yazma (ör. `A/B/C`): 320 px'te büyük yazıda taşar; virgülle ayır.
- **Rapordan önce her kalıp için öz kontrol, rapora "öz kontrol: 8/8":** (1) 5 kurgu 5 farklı düzenek/durum, şekiller farklı;
  (2) şekil ölçekli; (3) cevap ya da ara sonuç şekilde/etikette yok; (4) etiket çizgiye/şekle binmiyor, tr/en/de çevrili, tr/de virgül;
  (5) metin ile şekil aynı sayıları/adları gösteriyor; (6) çeldiricide 0 birim ya da yanlış işaret yok; (7) doğru konu dosyası ve Maarif sınıfı;
  (8) sayılar gerçekçi.
- Her kurgunun PNG'sine (`tools/kapi.sh` çıktısı) Read ile bak; "OK" görmeden ve PNG'yi açmadan kalıp bitmiş sayılmaz.
