# Sanal laboratuvar

Fizik I (Mekanik) laboratuvar deneylerinin tarayıcıda çalışan simülasyonları. Deney konuları standart üniversite laboratuvar föylerine göre seçildi; metinler, çizimler ve sayılar özgündür, hiçbir föyden kopyalanmadı. Arayüz üç dillidir (Türkçe, English, Deutsch), açık/koyu tema destekler.

Bu klasör eskiden Soru Üreteci sitesinin bir sayfasıydı (`laboratuvar.html`, menüde **Laboratuvar**). İleride ayrı bir uygulamaya dönüşmesi için siteden ayrıldı ve kendi başına çalışacak şekilde düzenlendi; şimdilik özellikleri sitedeki hâliyle aynıdır.

## Çalıştırma

Derleme adımı yoktur; düz HTML + JavaScript. Bir yerel sunucuyla açın:

```
cd laboratuvar-uygulama
python3 -m http.server 8000
# tarayıcıda: http://localhost:8000/laboratuvar.html
```

Belirli bir deneye doğrudan gitmek için adresin sonuna deney kimliğini ekleyin (ör. `laboratuvar.html#serbest-dusme`). Dil `?dil=en` ya da `?dil=de` ile seçilebilir.

**Yayın notu:** GitHub Pages depodaki her dosyayı yayınlar; bu yüzden laboratuvar sitenin adresinde `…/laboratuvar-uygulama/laboratuvar.html` yoluyla hâlâ açılabilir. Ancak sitenin hiçbir sayfasında (menü, ana sayfa, SSS, gizlilik metni) bu klasöre bağlantı yoktur; `tools/check.js` ve `tools/e2e.js` bunu denetler.

## Deneyler

| Deney | Düzenek | Bulunan |
|---|---|---|
| Hazırlık · Ölçü aletleri | Verniyeli kumpas (1/20 mm), mikrometre (0,01 mm, sıfır hatası), terazi | Hacim ve yoğunluk ± hata |
| 1 · Basit harmonik hareket | Üç yay, kütle takımı, cetvel, kronometre, kâğıt işaretçi | k (F–Δx ve T²–m), yayın etkin kütlesi, enerji oranı |
| 2-A · Kuvvet masası | Makaralar, ip, halka, makara sürtünmesi | ΣF, sinüs (Lami) teoremi, kuvvet çokgeni |
| 2-B · Young modülü | Bıçak destekler, aynalı cetvel, mikrometre | E (F–D eğimi) |
| 3 · Serbest düşme | Elektromıknatıs (bırakma gecikmesi), ışık kapısı, sayaç | g (h–t²), gecikme t₀ |
| 4 · Eğik atış | Yaylı fırlatıcı, karbon kâğıtlı ekran, namlu fotoseli | α, υ₀, menzil, tepe yüksekliği (parabol uydurma) |
| 5 · Basit ve tersinir sarkaç | İp boyu, kumpas, kronometre ya da fotosel; delikli çubuk | g (l–τ²), g (τ–h eğrisi, yatay çizgi) |
| 6 · Newton'un II. yasası | Hava rayı, ayar vidası, iki ışık kapısı (GATE/PULSE) | a–F ve a–1/m grafikleri |
| 7-A · Dairesel hareket | Hava yastıklı disk, flama, E/F fotoselleri | ω, α, eylemsizlik momenti |
| 7-B · Açısal momentum | İki disk, mıknatıslı/yapışkan parçalar | L′/L, E′/E |
| 8 · Merkezcil kuvvet | Motorlu kol, kuvvet algılayıcı (sıfırlama), veri kaydedici | F–ω², eğim = m·r |
| 9 · Çarpışmalar | Hava masası, kıvılcım zamanlayıcısı, cetvel ve iletki | Momentum vektörleri, K′/K (6 çarpışma türü) |
| 10-A · Cavendish | Burulma terazisi, ışık izi, zaman hızlandırma | G (son sapma ve ivmelenme yöntemleri) |
| 10-B · Burulma modülü | Tel, çubuk, diskler, düzensiz cisim, mikrometre | D₀, Φ, eylemsizlik momenti |

**Gerçekçilik:** Her deneyde fizik sayısal olarak çözülür (hava direnci, sürtünme, sönüm, makara eylemsizliği, mıknatıs gecikmesi gibi etkilerle). Analog ölçekleri öğrenci büyüteçle kendisi okur; dijital aletlerin çözünürlüğü ve gürültüsü vardır; kronometreyi öğrencinin kendisi başlatıp durdurur. Aletlerin değerleri her "düzenek" için rastgele biraz değişir (**Yeni düzenek** düğmesi).

**Analiz:** Tablolar seçili satıra kayıt alır, türetilmiş sütunları hesaplar; grafikler en küçük kareler ile doğru, orijinden geçen doğru ya da parabol uydurur; sonuçlar föylerdeki kurala göre yuvarlanır (hata tek anlamlı basamak, ilk basamak 1 ise iki). Ölçümler tarayıcıda saklanır, rapor PDF olarak indirilir.

## Dosyalar

```
laboratuvar.html   Sayfa (deney listesi ve deney görünümü; #deney-kimliği ile yönlendirme)
lab.js             Sayfa betiği
lab/core.js        Çekirdek (QBL): sahne, büyüteç, kronometre, tablo, grafik + uydurma, sonuç, PDF rapor
lab/draw.js        Düzenek çizimleri
lab/gauge.js       Kumpas ve mikrometre
lab/exp-*.js       Deneyler (her biri: metinler üç dilde, fizik modeli, selfTest)
lab/lab.css        Laboratuvar görünümü
tools/check-lab.js Denetleyici (Node; tarayıcı gerekmez)
```

Sitenin ortak dosyalarından **kopyalananlar** (klasör dışına `../` bağlantısı yoktur):

```
style.css          Sitenin görünümü (kara tahta / beyaz tahta teması) — olduğu gibi kopyalandı
fonts/             Caveat Brush ve Kalam (SIL OFL 1.1) — olduğu gibi kopyalandı
vendor/pdfmake/    PDF kütüphanesi (MIT) — rapor PDF'i için, olduğu gibi kopyalandı
assets/logo.svg    Sekme simgesi
config.js          Yalnız dil ayarları (sitenin config.js dosyasından)
i18n.js            Yalnız laboratuvarın kullandığı arayüz metinleri (sitenin i18n.js dosyasından)
ui.js              Dil, tema, üst menü ve alt bilgi (sitenin ui.js dosyasından; soru kartı, konu seçimi
                   ve hesap parçaları çıkarıldı, menüde yalnız laboratuvar var)
pdf.js             Yalnız ensureLib ve slug (sitenin pdf.js dosyasından)
```

Siteden ayrılınca bilerek alınmayanlar: soru motoru (`engine.js`), hesaplar (`account.js`; rapordaki ad artık hesaptan önceden doldurulmaz, öğrenci kendisi yazar) ve beta geri bildirim paneli (`feedback.js`; sitede de şu an kapalı).

## Veriler

Ölçümler, rapordaki ad ve yorumlar yalnız tarayıcının yerel depolamasında (`localStorage`) tutulur; hiçbir sunucuya gönderilmez. Dil (`qb-lang`) ve tema (`qb-theme`) anahtarları siteyle aynıdır; aynı adresten yayınlandığı sürece seçimler ortak kalır.

## Denetim

```
node laboratuvar-uygulama/tools/check-lab.js
```

Deney metinlerinin üç dilde tam olduğunu, kodda kullanılan metin anahtarlarını, her deneyin `laboratuvar.html`'de yüklendiğini, her deneyin `selfTest` fizik doğrulamalarını, belirsizlik yuvarlama ve en küçük kareler uydurmasını denetler. Ayrıca klasörün kendi başına çalıştığını denetler: sayfanın yüklediği her yerel dosya klasörde var, klasör dışına bağlantı yok. Sitenin `node tools/check.js` komutu bu denetimi de çağırır (GitHub Actions'ta her push'ta çalışır).

Tarayıcıda deneme: kök dizindeki `node tools/e2e.js` (Playwright) bu klasörü ayrı bir sunucuyla kök olarak açar; her deneyin 320 px'te taşmadan açıldığını ve bir deneyin PDF raporunun indiğini dener.

## Yeni deney eklemek

`lab/exp-ornek.js` dosyası `QBL.register({ id, order, text: {tr, en, de}, parts: [...], mount(api), selfTest() })` çağırır; `laboratuvar.html`'ye `<script>` satırı eklenir. Ardından `node laboratuvar-uygulama/tools/check-lab.js` çalıştırılır.
