# Soru Üreteci (High School Question Creator)

Lise öğrencileri için **kişiye özel soru** üreten, tarayıcıda çalışan bir araç.

- Her soru bir **şablondur**: kalıp aynı kalır, sayılar her öğrenci için değişir.
- Aynı öğrenci + aynı sınav kodu → her zaman **aynı sorular** (tekrar açınca değişmez).
- Farklı öğrenci → aynı soru kalıpları, **farklı sayılar** (kopya çekmek zorlaşır).
- **3 dil:** Türkçe, İngilizce, Almanca. Dil değişince sayılar aynı kalır, sadece metin değişir.
- Çoktan seçmeli (A–E) veya açık uçlu sorular. Doğru cevap kodla hesaplanır.
- **Öğretmen sayfası:** sınıf listesi için cevap anahtarı, yazdırılabilir kişiye özel sınav kâğıtları ve şablon önizleme.
- Kurulum gerekmez: düz HTML + JavaScript, sunucu ya da veritabanı yok.

## Nasıl kullanılır?

### Öğrenci

1. **Sorular** sayfasını aç (öğretmenin bir bağlantı gönderdiyse onu aç; sınıf, kod ve soru sayısı hazır gelir).
2. Sınıfını seç (9, 10, 11, 12, TYT, AYT), istersen konu ve zorluk seç.
3. Adını ve sınav kodunu yaz. **Adını her seferinde aynı yaz**: aynı ad + aynı kod = aynı sorular.
4. Soruları çöz, **Cevapları kontrol et**'e bas. Yanlış ve boş bıraktığın soruların altında **adım adım çözüm** açılır.
5. **PDF indir** ile sınavı (kontrolden önce boş kâğıt, sonra cevaplarınla) kaydedebilirsin.
6. İstersen **Hesabım**'dan e-postasız bir hesap aç: çözdüğün sınavlar, konulara göre başarın ve “Yanlışlarımı yeni sayılarla çöz” düğmesi orada.

Sınav sırasında:
- Cevaplar bu tarayıcıya **otomatik kaydedilir**; sayfa yenilenir ya da kapanırsa “Kaldığın yerden devam et” çıkar. “Başka sınav” cevap varken önce sorar.
- Üstteki **ilerleme şeridi** kaç sorunun cevaplandığını gösterir; numaraya basınca o soruya gidilir. Boş soru varken “Kontrol et” önce sorar.
- Sayısal cevap kutusunun altında **tuş şeridi** (`×10^`, `√`, `π`, `/`, `−`, ondalık ayırıcı) çıkar.
- İstersen formda **süre** (dakika) verilir; öğretmen bağlantısına `&sure=40` eklenebilir. Varsayılan kapalıdır.
- Her soruda **“Sonra dön”** işareti var; kontrolden sonra hesap gerekmeden **“Yanlışlarımı yeni sayılarla çöz”** çıkar.
- **Tek soru** düğmesi ekranda yalnız bir soru ve geniş çalışma kutusu gösterir (Önceki/Sonraki, dokunmatikte yana kaydırma).
- Başlıktaki **Aa** düğmesiyle düz yazı tipi ve büyük yazı seçilebilir (varsayılan el yazısı).

Kendi başına çalışırken her yeni sınav kodu yeni sayılar demektir. “Daha önce çözdüğüm soru kalıplarını tekrar verme” seçiliyse aynı kodla bile farklı kalıplar gelir (öğretmen bağlantısıyla açınca bu seçenek kapalı başlar ki sorular öğretmenin cevap anahtarıyla aynı olsun).

Seçilen konu/zorluk/biçimde istenenden az soru kalıbı varsa (12'den uzun testte) önce aynı konunun diğer zorluklarındaki kalıplar eklenir, sonra kalıplar tekrar kullanılır: kurgusu olan kalıp her tekrarda başka bir kurguyla (bağlam, nesne, şekil) gelir, kurgular bitince farklı sayılarla; aynı kalıbın kopyaları aralıklı dizilir. Sayfa bunu bir notla söyler; kalıplardan farklı soru da kalmazsa “Bu seçimde yalnız N farklı soru kalıbı var” mesajı çıkar. Hiç soru yoksa sınav açılmaz, seçimi genişletmeniz istenir.

### Öğretmen

1. **Öğretmen** sayfasında sınıfı, sınav kodunu, soru sayısını (ve istersen konu, zorluk, biçim) seç; öğrenci adlarını her satıra bir ad gelecek şekilde yapıştır.
2. **Cevap anahtarını oluştur**: her öğrencinin cevapları tabloda görünür; **Anahtarı yazdır** ile üstünde kod, sınıf ve tarih olan bir çıktı alınır.
3. **Öğrenci bağlantısını** kopyalayıp gönderin. Öğrenci adını anahtardakiyle **aynı yazmalıdır** (büyük-küçük harf ve fazladan boşluk fark etmez).
4. Not verilecek sınavlarda **Sınav kâğıtlarını yazdır** ya da **Kâğıtları PDF indir** ile her öğrenciye kendi kâğıdını verin; isterseniz PDF'in sonuna cevap anahtarı eklenir.
5. **Soru şablonları** sekmesinde tüm kalıpları önizleyip “Yeni sayılar” ile farklı örnekler görebilirsiniz.

Ortaokul öğrencileri (ör. 7. sınıf basınç) için **9. sınıf → Basınç / Kuvvet** konularının **Kolay** soruları uygundur.

## Sayfalar

| Sayfa | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa: sitenin tanıtımı, denenebilen örnek soru, fizik ve matematik konu kartları. |
| `sorular.html` | Soru sayfası: öğrenci adını ve sınav kodunu yazar, konu seçer, kendi sorularını çözer, "Kontrol et" ile sonucunu görür. |
| `sss.html` | Sık sorulan sorular (içerik `faq.js` dosyasında, 3 dilde). |
| `ogretmen.html` | Öğretmen sayfası: cevap anahtarı, öğrenci linki, yazdırılabilir ve PDF kâğıtlar, şablon önizleme. |
| `hesap.html` | Hesabım: öğrenci hesabı, çözülen sınavların geçmişi, konulara göre başarı, PDF ve yedek. |

Öğretmen sayfasının verdiği link (`sorular.html?kod=...&n=...&konu=...&dil=...`) öğrencilere gönderilir. Linke `&ad=Ali` eklenirse sınav doğrudan açılır.

Sitede **fizik** ve **matematik** açık (`config.js` → `activeSubjects`). Başka bir ders açmak için adını bu listeye ekleyin; kimya ve geometri örnekleri `questions/ornekler.js` içinde.

> **Not:** Her şey tarayıcıda çalıştığı için teknik bilgisi olan bir öğrenci cevapları hesaplayabilir. Not verilen sınavlar için öğretmen sayfasından **kâğıt çıktı** alın; çevrim içi sayfa alıştırma için idealdir.

## Hesap (üyelik) ve geçmiş

`hesap.html` sayfasında iki tür hesap vardır:

| | E-posta ile hesap | E-postasız hesap |
|---|---|---|
| Giriş | E-posta + şifre, **her cihazdan** | Yalnızca o cihazdaki tarayıcı |
| Sınav geçmişi | Google Firebase'de (Firestore) | Tarayıcıda (localStorage) |
| Şifre unutulursa | Sıfırlama e-postası | İsteğe bağlı 4 haneli PIN |
| Cihaz değiştirme | Otomatik | “Yedek indir / Yedek yükle” |

Giriş yapan öğrencinin “Cevapları kontrol et”e bastığı her sınav kaydedilir. Hesap sayfasında çözülen sınav, cevaplanan soru ve başarı oranı, konulara göre başarı çubukları ve sınav listesi görünür; her sınav şekilleriyle **yeniden incelenebilir**, **PDF olarak indirilebilir** veya silinebilir. E-postasız hesaptaki sınavlar sonradan e-posta hesabına aktarılabilir. Hesap silindiğinde tüm veriler kalıcı olarak silinir.

Bir sınav kaydı soruların kendisini değil, onları yeniden üretmek için gerekenleri tutar (tohum, şablon kimlikleri, cevaplar); kayıtlar çok küçüktür. Not: Bir şablonun değişkenleri sonradan değiştirilirse eski kayıtlarda o sorunun sayıları da değişir.

### Firebase kurulumu (e-posta ile hesap için)

Proje bilgileri `config.js` içindeki `firebase` alanındadır (bunlar gizli değildir; verileri Firestore kuralları korur). Firebase konsolunda yapılması gerekenler:

1. **Authentication → Başlayın → Oturum açma yöntemi → E-posta/Şifre**: açın.
2. **Authentication → Ayarlar → Yetkili alan adları**: `cagriceylan193.github.io` ekleyin.
3. **Firestore Database → Veritabanı oluştur**: konum `europe-west3 (Frankfurt)`, üretim modu.
4. **Firestore Database → Kurallar**: `firebase/firestore.rules` dosyasının içeriğini yapıştırıp **Yayınla**.
5. `config.js` içindeki `privacyOwner` ve `privacyContact` alanlarına veri sorumlusunun adını ve iletişim adresini yazın (aydınlatma metninde görünür).

Kurallar her öğrencinin yalnızca kendi verisini okuyup yazmasına izin verir ve kayıtların biçimini/boyutunu denetler. Site Google Analytics kullanmaz.

**KVKK:** E-posta ile hesap açan öğrencinin verileri Google Firebase'de saklanır ve giriş bilgileri yurt dışında işlenebilir. Kayıt sırasında aydınlatma metni (`gizlilik.html`) onayı istenir. Okulda kullanmadan önce metni okul yönetimiyle gözden geçirin; 18 yaş altı öğrenciler için veli bilgilendirmesi önerilir. E-posta vermek istemeyenler e-postasız hesabı kullanabilir.

### Yerel test (Firebase emülatörleri)

```bash
npm install -g firebase-tools
firebase emulators:start --only auth,firestore --project soru-ureteci
python3 -m http.server 8000
# tarayıcıda: http://127.0.0.1:8000/hesap.html?emulator
```

`?emulator` parametresi yalnızca `localhost` / `127.0.0.1` adreslerinde çalışır ve gerçek projeye dokunmadan emülatörleri kullanır.

## Öğretmen bul

İki sürümü vardır (`config.js` → `teacherFinder.mode`):

- **`"contact"` (varsayılan):** `ogretmen-bul.html` WhatsApp düğmesi gösterir; veli hazır mesajı düzenleyip kendisi gönderir, site hiçbir veri kaydetmez. Açmak için `privacyOwner` ve `teacherFinder.whatsapp` (ülke koduyla) alanlarını doldurup `live: true` yapın (bu bilgiler sitede ve depoda herkese açık olur). Gelen mesajları gizlilik metnindeki sürede (`keepMonths`) silmek ve bilgiyi bir öğretmene vermeden önce velinin onayını almak size düşer.
- **`"form"`:** aşağıdaki veli formu ve istek listesi. Veriler yurt dışında (Almanya) saklandığından açmadan önce KVKK'nın yurt dışı aktarım koşulları bir hukukçuyla netleştirilmeli.

### Veli formu ve istek listesi

`ogretmen-bul.html` velinin doldurduğu form, `istekler.html` yalnız yöneticinin görebildiği istek listesidir (yeni, arandı, eşleşti, kapandı; not ve silme). İstek listesine siteden bağlantı verilmez; asıl koruma Firestore kurallarındadır: herkes yalnız istek **gönderebilir**, okuma, güncelleme ve silme yalnız yöneticidedir.

Form kapalıdır. Açmak için sırayla:

1. `config.js` → `privacyOwner` ve `privacyContact` alanlarını doldurun; `gizlilik.html` metnini gözden geçirin. Bu iki alan boşken form açılmaz.
2. Firebase konsolu → **Firestore Database → Kurallar**: `firebase/firestore.rules` içeriğini yapıştırıp **Yayınla**.
3. Yönetici hesabı: e-posta hesabınızla `istekler.html` sayfasına girin (hesabınız yoksa **Authentication → Kullanıcı ekle**). Sayfa “yetkisi yok” deyip hesap kodunuzu gösterir. **Firestore Database → Veri**: `admins` adlı koleksiyonda belge kimliği bu kod olan bir belge oluşturun (alan gerekmez). Bu kodu ve e-postanızı depoya yazmayın.
4. `config.js` → `teacherFinder.mode: "form"` ve `live: true`.

Formu kapatırken `live: false` yeterli değildir; gönderimi sunucuda da durdurmak için kurallardaki `teacherRequests` → `allow create` satırını `if false` yapıp yayınlayın. Kayıtlı istekler silinene dek `showNotice: true` bırakın; gizlilik metnindeki bölüm görünür kalır.

`teacherFinder.keepMonths`: gizlilik metnindeki saklama süresi. Süresi dolan istekler kendiliğinden silinmez; istek listesi süre dolmadan bir ay önce uyarır, **Eskileri sil** düğmesiyle silinir. Gizlilik metninin bu bölümü değişirse `ogretmen-bul.js` içindeki `NOTICE` tarihini de güncelleyin (her isteğe kaydedilir).

Kuralları denemek (gerçek projeye dokunmaz):

```bash
firebase emulators:exec --only auth,firestore --project demo-soru "node tools/kurallar-test.js"
```

## Yapay zekâ asistanı

Soru sayfasında her sorunun altında **Yardım iste** paneli vardır. Öğrenci hazır sorulardan birini seçer (“Soruyu anlamadım”, “İpucu ver”, “Kavramı açıkla”) ya da kendi sorusunu yazar; asistan sorunun metnini ve şeklini (resim olarak) görerek akış hâlinde cevap verir.

- **Test sırasında ipucu modu:** cevabı ve doğru şıkkı söylemez; doğru cevap sunucuya hiç gönderilmez.
- **Kontrolden sonra açıklama modu:** çözümü adım adım anlatır, öğrencinin hatasını gösterir.
- Yalnızca **e-posta ile giriş yapmış** öğrenciler kullanabilir (Firebase kimliği sunucuda doğrulanır). Soru başına mesaj sınırı vardır (`config.js → assistant.maxQuestionsPerItem`).
- Model: Claude Opus 5.5 (`worker/wrangler.toml → MODEL`). Güvenlik sınıflandırıcısı bir isteği reddederse sunucu tarafında yedek modele geçiş (`fallbacks: "default"`) açıktır.

**Mimari:** API anahtarı tarayıcıya konamaz. `worker/` klasöründeki küçük Cloudflare Worker ara sunucu olarak çalışır: anahtarı gizli değer olarak saklar, Firebase kimlik belgesini doğrular, izin verilen siteyi (`ALLOWED_ORIGINS`) kontrol eder, istek boyutlarını sınırlar ve cevabı akış hâlinde iletir.

### Kurulum

1. **Anthropic API anahtarı:** https://console.anthropic.com → hesap açın → **Billing**'den kredi yükleyin → **API Keys → Create Key**. **Limits** bölümünden aylık harcama sınırı koymanız önerilir.
2. **Cloudflare (ücretsiz):** https://dash.cloudflare.com → hesap açın → **Workers & Pages** sayfasını bir kez açıp workers.dev alt alan adınızı seçin. **My Profile → API Tokens → Create Token → “Edit Cloudflare Workers”** şablonuyla bir anahtar oluşturun. **Account ID**'yi Workers & Pages sayfasının sağ tarafından kopyalayın.
3. **GitHub gizli değerleri:** depo → **Settings → Secrets and variables → Actions → New repository secret**: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `ANTHROPIC_API_KEY`.
4. **Yayınla:** depo → **Actions → “Asistanı yayınla (Cloudflare Worker)” → Run workflow**. Bitince Worker adresi (ör. `https://soru-ureteci-asistan.ADINIZ.workers.dev`) Cloudflare'de Workers & Pages altında görünür.
5. Bu adresi `config.js → assistant.endpoint` alanına yazın. Boşken asistan sitede görünmez; SSS’teki “Yapay zekâ asistanı nedir?” sorusu (`faq.js` → `needs: "assistant"`) ve gizlilik metnindeki asistan bölümü (`privacy.js` → `data-needs="assistant"`) da gizlenir.

İsteğe bağlı **günlük sınır:** Cloudflare'de bir KV alanı oluşturun ve `worker/wrangler.toml` içindeki `USAGE` bağlamasının yorumunu kaldırıp kimliğini yazın; öğrenci başına günlük sınır `DAILY_LIMIT` ile ayarlanır.

**Maliyet:** Her cevap Claude API'den ücretlendirilir. Opus 5.5 ile bir öğrenci mesajı yaklaşık 1–2 ABD senti tutar (sistem talimatı, soru metni ve şekil girdisi ile kısa bir cevap; aynı sohbetteki sonraki mesajlar önceki mesajları da gönderdiği için biraz daha pahalıdır). Maliyeti düşürmek için `MODEL = "claude-haiku-5-5"` yazılabilir (yaklaşık 40 kat daha ucuz; açıklamalar daha basit olabilir).

**Yerel test:** `cd worker && npm install && npx wrangler dev` (anahtarı `worker/.dev.vars` dosyasına `ANTHROPIC_API_KEY=...` olarak yazın; bu dosya depoya eklenmez).

## Sınıf / sınav seçimi

Sınav oluşturmadan önce öğrenci (ve öğretmen) **9., 10., 11., 12. sınıf, TYT veya AYT** seçer; seçilmeden sınav oluşmaz. Konu, zorluk ve biçim seçenekleri seçime göre süzülür. Öğretmen bağlantısı seçimi `sinif=` parametresiyle taşır.

- **9–11. sınıf:** MEB Türkiye Yüzyılı Maarif Modeli fizik programına (2026) göre. Her şablonun Maarif'teki sınıfı `questions/_mufredat.js` dosyasındadır (0 = programda yok). Programın 106 öğrenme çıktısının tamamı `questions/_maarif.js`'tedir.
- **12. sınıf:** Maarif 12 ile 2018 programının 12. sınıf konularının birleşimi (2026–27'de 12. sınıflar 2018 programını okuyor).
- **TYT / AYT:** YKS 2027 (2018 programı) konuları; şablonun `grade` alanı eski programdaki sınıfıdır (9–10 → TYT, 11–12 → AYT), yalnız çoktan seçmeli sorular.

Yeni şablon eklerken `_mufredat.js`'e Maarif sınıfını da yazın; `node tools/check.js` eksik olanı hata sayar.

## Dersler (Fizik / Matematik)

Sorular, öğretmen ve Hesabım sayfalarında ders seçilir (`config.js` → `activeSubjects`; tek ders açıksa seçim görünmez). Seçim bu tarayıcıda hatırlanır; bağlantıda `ders=matematik` ile taşınır. **Ders yazılmayan bağlantı fizik sayılır**: eski öğretmen bağlantıları ve cevap anahtarları birebir aynı sınavı üretir. Hesabım'da konular ders başlıkları altında listelenir.

- Matematik kalıpları `questions/matematik-*.js` dosyalarındadır: `subject: "matematik"`, konu anahtarı `mat-` ile başlar (`mat-sayilar`, `mat-rasyonel`, `mat-problemler`, `mat-cebir`, `mat-mutlak`, `mat-fonksiyon`, `mat-polinom`, `mat-kumeler`, `mat-olasilik`, `mat-veri`, `mat-geometri`, `mat-mantik`, `mat-analitik`, `mat-trigonometri`, `mat-logaritma`, `mat-diziler`, `mat-kati`, `mat-analiz`). `grade` 11–12 olan kalıplar (trigonometri dışında Maarif eşlemesi 0 olanlar) yalnız AYT'de çıkar; π gereken geometri sorularında metin π = 3 alınmasını söyler. Yeni konu anahtarının adı `i18n.js` içindeki `topics` listesine üç dilde eklenir. Maarif sınıfları `questions/_mufredat-matematik.js`'tedir.
- Matematik kalıpları TYT temel matematik içindir. Bütün kurguları Maarif 9., 10. ya da 11. sınıf programına uyan kalıplar `_mufredat-matematik.js`'te 9, 10 ya da 11 olarak işaretlidir; bunlar o sınıfta ve `grade` alanına göre **TYT** (grade 9–10) ya da **AYT** (grade 11–12) seçiminde çıkar. Öbürleri (0) yalnız TYT/AYT'de çıkar. Geometri ve katı cisim soruları şekillidir (`mat-geometri`, `mat-kati`): şekiller `figures.js`'teki `geoSahne` (nokta, kenar, açı yayı, çember, dilim, eşitlik çentiği, eksen) ve `katiSekli` (küp, prizma, silindir, koni, küre, piramit) yardımcılarıyla çizilir; her dosyanın başındaki `SEKIL` haritası kurgu başına şekli verir. Şekiller ölçekli değildir, verilenleri ve soruyu gösterir. Açık uçlu (yazılı) matematik soruları sonraki adımdır.
- Formüller Unicode ile yazılır (x², √, ·, −); kesir için `3/4`, üs için `2<sup>3</sup>`.

## Özel ders buluşturma

`ders.html`, ders vermek isteyenlerle ders almak isteyenleri buluşturur. Üniversite öğrencisi eğitmenler platforma ücret ödemez; diğer eğitmenler aylık üyelik ücreti öder. Ders ücretini eğitmen belirler, site komisyon almaz. Ayarlar `config.js` → `tutoring`:

- `live: false` → sayfa açıkça işaretli örnek ilanlarla tanıtım modunda (“Yakında”) çalışır; mesaj ve başvuru kapalıdır, veri toplanmaz.
- `showInMenu: false` (varsayılan) → `live: false` iken **Özel Ders menüde ve alt bilgide görünmez**, öğrenciler yarım bir bölümle karşılaşmaz; sayfa yalnızca `ders.html` adresiyle açılır. Tanıtımı menüde göstermek için `true`, gerçek hizmeti açınca `live: true` yapın (ikisi de menüyü geri getirir).
- `memberFeeMonthly` → aylık üyelik ücreti (TL); `null` iken "belirlenecek" yazar.

Gerçek ilan, mesajlaşma ve ödeme açılmadan önce yapılacaklar raporda (veli onayı, eğitmen doğrulama, KVKK metni, fatura kesebilecek tüzel kişilik) anlatılmıştır.

## Kalıp çeşitliliği ve yanlışları tekrar çözme

- **Çeşitlilik:** Soru sayfasında "Daha önce çözdüğüm soru kalıplarını tekrar verme" seçiliyken (varsayılan) en az görülen kalıplar önce gelir; aynı sınav kodu tekrar kullanılsa bile hem kalıplar hem sayılar yenilenir. Görülen kalıplar hesaptaki geçmişten ve bu tarayıcıdaki kayıttan (`qb-seen`) sayılır. Öğretmen sayfası bundan etkilenmez: aynı kodla herkes aynı kalıpları alır.
- **Yanlışlarım:** Hesabım'da düzeltilmemiş yanlış kalıplar sayılır. "Yanlışlarımı yeni sayılarla çöz" (`sorular.html?tekrar=1`, konuya göre `&konu=…`) bu kalıplardan yeni sayılarla sınav kurar; doğru çözülen kalıp listeden düşer.

## Yazılı sınav biçimi (MEB "Yazılıya Hazırlanıyorum")

Açık uçlu sorular MEB'in yazılı örnek kitapçıklarındaki biçimdedir: bağlam metni, **1.1., 1.2. …** maddeler ve cevap kutuları; sonda **Soru no / Öğrenme çıktısı / Beceriler** tablosu ve toplam **100 puanlık puanlama tablosu**; cevap anahtarında her madde için çözüm ile **TAM PUAN / KISMİ PUAN / SIFIR PUAN** ölçütleri. Sınav yalnız açık uçlu sorulardan oluşuyorsa madde puanları toplam 100 olacak şekilde ölçeklenir.

Şablon alanları: `outcome: "FİZ.10.1.2"` (kodlar `questions/_maarif.js`), isteğe bağlı `beceri: ["FBAB10"]`; sayısal maddelerde `solution` (çözüm adımları) ve `partial: [{ points, text }]` (sonuç yanlışsa kısmi puan ölçütleri, ör. "Formülü doğru yazar"). Sorular özgündür; MEB kitapçıklarından yalnızca biçim alınmıştır.

## Sanal laboratuvar

Laboratuvar ayrı klasöre taşındı: [`laboratuvar-uygulama/`](laboratuvar-uygulama/README.md).

## PDF indirme

- **Soru sayfası:** “PDF indir” sınavı şekilleriyle gerçek bir PDF dosyası olarak indirir. Kontrol etmeden önce boş sınav kâğıdı (istenirse sonda cevap anahtarı), kontrolden sonra öğrencinin cevapları ve doğru cevaplar işaretli olarak.
- **Hesabım:** geçmişteki her sınav için “PDF indir”.
- **Öğretmen sayfası:** “Kâğıtları PDF indir” tüm sınıfın kâğıtlarını tek dosyada, istenirse sonda cevap anahtarıyla verir.

PDF'ler [pdfmake](https://github.com/bpampuch/pdfmake) 0.2.7 ile tarayıcıda oluşturulur (MIT lisansı, Roboto fontu Apache 2.0). Kütüphane `vendor/pdfmake/` klasöründedir ve yalnızca ilk “PDF indir” tıklamasında yüklenir; internet bağlantısı veya CDN gerekmez. Şekiller PDF'te vektördür, metin seçilebilir.

## Beta geri bildirimi (Google Form)

Menüde logonun yanında her zaman küçük bir **Beta** etiketi görünür. `config.js` → `feedback` doldurulursa
her sayfanın köşesinde **Geri bildirim** düğmesi (telefonda sayfanın sonunda) ve sınav kontrol edildikten
sonra **Bu sınav nasıldı?** bağlantısı çıkar. Panel 1–5 puan, en fazla 500 karakterlik yorum ve isteğe bağlı
takma ad ister; bağlam (sayfa, sınıf, konu, dil, tema; sınav sayfasında sınav kodu ve soru numarası) otomatik
eklenir. Öğrencinin adı, e-postası veya IP'si gönderilmez. Aynı tarayıcıdan 20 saniyede en fazla bir gönderim yapılır.

Kurulum:

1. Google Formlar'da yeni bir form aç ve **4 "Kısa yanıt" sorusu** ekle: `Puan`, `Yorum`, `Takma ad`, `Bağlam`
   (hiçbirini "zorunlu" yapma; Ayarlar → Yanıtlar → "E-posta adreslerini topla" **kapalı** kalsın).
2. Sağ üstteki ⋮ menüsünden **Önceden doldurulmuş bağlantı al**'ı seç, her alana bir şey yaz (ör. 1, 2, 3, 4)
   ve **Bağlantı al → Bağlantıyı kopyala** de. Bağlantı şöyle görünür:
   `https://docs.google.com/forms/d/e/1FAIpQL…/viewform?usp=pp_url&entry.111=1&entry.222=2&entry.333=3&entry.444=4`
3. `config.js`'e yaz: `viewform?…` yerine `formResponse`, alan adları sırasıyla `entry.NNN`:

```js
feedback: {
  formAction: "https://docs.google.com/forms/d/e/1FAIpQL…/formResponse",
  fields: { puan: "entry.111", yorum: "entry.222", ad: "entry.333", baglam: "entry.444" },
},
```

Gönderim `fetch(formAction, { method: "POST", mode: "no-cors" })` ile yapılır; Google'ın yanıtı okunamadığı için
ağ hatası yoksa "Teşekkürler!" gösterilir. Yanıtları formun **Yanıtlar** sekmesinde (ya da bağlı E-Tablo'da) görürsün.
`formAction` boşken düğme ve bağlantı görünmez, gizlilik metnindeki geri bildirim bölümü de gizlenir.

## İnternette yayınlama (GitHub Pages, ücretsiz)

1. GitHub'da depo sayfasında **Settings → Pages** bölümüne gidin.
2. **Source:** "Deploy from a branch", **Branch:** `main` ve `/ (root)` seçip **Save**'e basın.
3. Birkaç dakika sonra site şu adreste açılır:
   `https://cagriceylan193.github.io/High_school_question_creator/`

Bilgisayarda denemek için `index.html` dosyasını tarayıcıda açmanız yeterli.

## Yeni soru ekleme

> **Dikkat (sınav dönemi):** Bir sınıfa yeni şablon eklemek ya da bir şablonu silmek, o sınıf için **daha önce dağıtılmış sınav kodlarında hangi kalıpların seçildiğini değiştirir** (havuz yeniden karıştırılır). (İçerik sürümü v1'in, yani sürümsüz eski bağlantıların kalıp listesi dondurulmuştur ve etkilenmez; aşağıda "İçerik sürümü".) Öğrencilere bir kod ve cevap anahtarı verdiyseniz, sınav bitmeden yeni şablonları yayına almayın ya da yayına aldıktan sonra cevap anahtarını aynı kodla yeniden oluşturun. Hesaplarda kayıtlı eski sınavlar etkilenmez (kayıt, şablon kimliklerini saklar).

Sorular `questions/` klasöründeki `.js` dosyalarındadır. Fizik soruları: `fizik.js` (temel), `fizik-madde.js` (madde, basınç, kaldırma kuvveti, ısı), `fizik-hareket.js` (hareket, kuvvet, enerji), `fizik-elektrik-optik.js` (elektrostatik, elektrik, optik, dalgalar), `fizik-maarif.js` (açık uçlu, bağlamlı sorular), `fizik-mekanik-ek.js` (11. sınıf limit hız, sürtünme, atışlar, çembersel hareket; 10. sınıf iş-güç-enerji — çözümleri dosyanın sonunda), `fizik-ek2.js` (kütle çekimi, atom, momentum, basit harmonik hareket, elektrostatik, fizik bilimi, vektörler, manyetizma, kaldırma kuvveti, modern fizik, tork — çözümleri her bölümün sonunda), `fizik-isi-abc.js` (ısı ve sıcaklık: buz-su karışımında tam ve kısmi erime, ocakta ısıtma ve buharlaşma, kalorimetre ile öz ısı — çözümleri dosyanın sonunda), `fizik-optik-abc.js` (11. sınıf optik: düzlem aynada görüş alanı, görünür derinlik sıralaması, sınır açısı ve tam yansıma, mercekte odak uzaklığı, prizmada tam yansıma yazılısı — çözümleri dosyanın sonunda). Tüm sorular ve şekiller bu proje için özgün olarak yazılmıştır; yayınevi kitaplarından soru, metin veya şekil kopyalanmamalıdır. Yeni bir konu eklerseniz adını `i18n.js` içindeki `topics` listesine 3 dilde yazın. Her soru bir `QB.add({...})` bloğudur:
Ek fizik dosyası: `fizik-cembersel-abc.js` (düzgün çembersel hareket: konik sarkaçta ip gerilmesi, düşey çemberde enerji korunumu ile üst/alt nokta gerilmesi, dönen platformda kayma sırası, kasnak–kayış–mil frekans sıralaması, lunapark rotoru yazılısı — çözümleri dosyanın sonunda).
İkinci çeşitlendirme dosyaları (çözümleri dosyaların sonunda): `questions/fizik-isi-gel2.js` (buhar çubuğunda yoğuşma ve denge sıcaklığı, ısıl denge grafiğinden öz ısı oranı — grafikli, temas eden iki sıvıda ısı akışı / denge sıcaklığı yargıları, kaynar sudan alınan metallerin denge sıcaklığı sıralaması, dondurucuda buz kalıbı — yazılı), `questions/fizik-optik-gel2.js` (tank dibindeki lambayı örten disk, iki düzlem aynada ışın yolu — şekilli, mercekte görüntü ve yarısı kapatılan mercek yargıları, üç masanın aydınlanma sıralaması, çukur makyaj aynası — yazılı), `questions/fizik-dalga-gel2.js` (P–S varış farkından depremin uzaklığı, y–t grafiğinden dalga sürati — grafikli, binalarda rezonans yargıları, üç ipte dalga boyu sıralaması, sonar ile derinlik — yazılı), `questions/fizik-cembersel-gel2.js` (aynı ipe bağlı iki cisimde iç ipin gerilmesi, masa deliğinden asılı cisim — şekilli, Dünya'nın dönmesinde enlem yargıları, yarıçap ve periyot değişince ω–v–a, dönen uzay istasyonu — yazılı).
Elektrik alan (11. sınıf) için ek şablonlar `fizik-elektrikalan-abc.js` dosyasındadır: iki yükün dik ortay üzerindeki bileşke alanı (şekilli), sıfır alan noktası yargıları, doğru üzerindeki noktalarda alan sıralaması, paralel levhalarda saparak giden proton ve düzgün alanda asılı kalan yağ damlası (yazılı) — çözümleri dosyanın sonunda.
Vektörler ve bağıl hareket için ek şablonlar `fizik-vektor-abc.js` dosyasındadır: kareli zeminde üç kuvvetin bileşkesi (şekilli), nehirde en kısa süre ile en kısa yol arasındaki süre farkı, yağmurda hareketli gözlemcinin bağıl hızı ve şemsiye eğimi yargıları, farklı yönlerde giden araçların otobüse göre süratlerinin sıralanması ve iki iple asılı lambada üç kuvvetin dengesi (yazılı) — çözümleri dosyanın sonunda.
Dalgalar için ek dosya: `questions/fizik-dalga-abc.js` (makaralı ip düzeneğinde dalga boyu, dalga leğeninde derinlik değişimi — şekilli, ince–kalın ip ekinde yansıma ve iletim — yargı, kaynak/ortam değişiminde hız–dalga boyu–periyot — λ = υ·T ile tutarlı üçlü seçenekler, çift kaynakta girişim — yazılı; çözümleri dosyanın sonunda).
Kütle çekim için ek dosya: `questions/fizik-kutlecekim-gel.js` (başka gezegende düşey atışta uçuş süresi, gezegenin içinde ve dışında g–r grafiği — şekilli, iki uyduda sürat–periyot–kuvvet yargıları, aynı robotun farklı gezegenlerdeki ağırlık sıralaması, uydu yörüngesinde g, sürat ve periyot — yazılı; çözümleri dosyanın sonunda).
Basit harmonik hareket için ek dosya: `questions/fizik-bhh-gel.js` (ilk hızla bırakılan yay–kütlede genlik ve en büyük sürat, konum–zaman grafiğinden en büyük sürat/ivme — şekilli, sarkaçta boy–kütle–asansör yargıları, yay ve sarkaçlardan oluşan üç sistemin periyot sıralaması, düşey yayda periyot ve Ay'da aynı düzenek — yazılı; çözümleri dosyanın sonunda).
Atom fiziği için ek dosya: `questions/fizik-atom-gel.js` (hidrojenden yayılan fotonla fotoelektrik olay, kalan kütle–zaman grafiğinden yarı ömür — şekilli, fotonla ve elektronla uyarma yargıları, hidrojen geçişlerinde dalga boyu sıralaması, hayali bir atomun enerji düzeyleri — yazılı, şekilli; çözümleri dosyanın sonunda).
Modern fizik için ek dosya: `questions/fizik-modern-gel.js` (dalga boyu değişince durdurma gerilimi, fotosel akım–gerilim grafiğinden dalga boyu — şekilli, şiddet–enerji–eşik yargıları, üç deneyde durdurma gerilimi sıralaması, fotoselli kapı — yazılı; çözümleri dosyanın sonunda).
Tork ve denge için ek dosya: `questions/fizik-tork-gel.js` (menteşeli çubukta eğik ip gerilmesi, kareli zeminde delikli levhanın kütle merkezi — şekilli, ipe asılı çubuk yargıları, masadan taşan tahtaların sıralaması, el arabası — yazılı; çözümleri dosyanın sonunda).
Manyetizma için ek dosya: `questions/fizik-manyetizma-gel.js` (akım makarasının içindeki tele etki eden kuvvet, iki paralel telin bileşke alanı — şekilli, Faraday–Lenz yargıları, düzgün alandaki tellere etki eden kuvvetlerin sıralaması, iletim hattında transformatör ve kayıp güç — yazılı; çözümleri dosyanın sonunda).

Ek fizik dosyası: `fizik-atis-abc.js` (atış hareketleri: merdivene yatay atışta ilk düşülen basamak, yatay ve düşey yukarı atılan topların havada çarpışması, hareketli kamyonetten atışta bağıl hız yargıları, fıskiyelerde menzil–açı sıralaması, balkondan yukarı atışın konum–zaman grafiği yazılısı — çözümleri dosyanın sonunda).

Sorular `questions/` klasöründeki `.js` dosyalarındadır. Fizik soruları: `fizik.js` (temel), `fizik-madde.js` (madde, basınç, kaldırma kuvveti, ısı), `fizik-hareket.js` (hareket, kuvvet, enerji), `fizik-elektrik-optik.js` (elektrostatik, elektrik, optik, dalgalar), `fizik-maarif.js` (açık uçlu, bağlamlı sorular), `fizik-mekanik-ek.js` (11. sınıf limit hız, sürtünme, atışlar, çembersel hareket; 10. sınıf iş-güç-enerji — çözümleri dosyanın sonunda), `fizik-ek2.js` (kütle çekimi, atom, momentum, basit harmonik hareket, elektrostatik, fizik bilimi, vektörler, manyetizma, kaldırma kuvveti, modern fizik, tork — çözümleri her bölümün sonunda), `fizik-isi-abc.js` (ısı ve sıcaklık: buz-su karışımında tam ve kısmi erime, ocakta ısıtma ve buharlaşma, kalorimetre ile öz ısı — çözümleri dosyanın sonunda). Tüm sorular ve şekiller bu proje için özgün olarak yazılmıştır; yayınevi kitaplarından soru, metin veya şekil kopyalanmamalıdır. Yeni bir konu eklerseniz adını `i18n.js` içindeki `topics` listesine 3 dilde yazın. Her soru bir `QB.add({...})` bloğudur:
Sorular `questions/` klasöründeki `.js` dosyalarındadır. Fizik soruları: `fizik.js` (temel), `fizik-madde.js` (madde, basınç, kaldırma kuvveti, ısı), `fizik-hareket.js` (hareket, kuvvet, enerji), `fizik-elektrik-optik.js` (elektrostatik, elektrik, optik, dalgalar), `fizik-maarif.js` (açık uçlu, bağlamlı sorular), `fizik-mekanik-ek.js` (11. sınıf limit hız, sürtünme, atışlar, çembersel hareket; 10. sınıf iş-güç-enerji — çözümleri dosyanın sonunda), `fizik-ek2.js` (kütle çekimi, atom, momentum, basit harmonik hareket, elektrostatik, fizik bilimi, vektörler, manyetizma, kaldırma kuvveti, modern fizik, tork — çözümleri her bölümün sonunda), `fizik-isi-grafik.js` (ısı ve sıcaklık: sıcaklık–zaman ve sıcaklık–ısı grafiği yorumlama — çözümleri dosyanın sonunda). Tüm sorular ve şekiller bu proje için özgün olarak yazılmıştır; yayınevi kitaplarından soru, metin veya şekil kopyalanmamalıdır. Yeni bir konu eklerseniz adını `i18n.js` içindeki `topics` listesine 3 dilde yazın. Her soru bir `QB.add({...})` bloğudur:
Ek elektrostatik soruları: `fizik-elektrostatik-abc.js` (doğru üzerindeki üç yükte bileşke Coulomb kuvveti, ipe asılı yüklü kürenin dengesi, elektroskobun etkiyle yüklenip topraklanması, farklı yarıçaplı kürelerin ardışık dokundurulması, iki özdeş kürede dokunmadan önce/sonra kuvvet — yazılı; çözümleri dosyanın sonunda).

`fizik-momentum-abc.js` (itme ve momentum: F–t grafiğinden son sürat, kafa kafaya kenetlenmede kinetik enerji kaybı, dik açılı kenetlenme yargıları, eşit kuvvetle durma sürelerinin sıralanması, balistik sarkaç yazılı sorusu — çözümleri dosyanın sonunda).

`fizik-enerji-abc.js` (iş, güç ve mekanik enerji: eğimli rayda itilen lunapark vagonunda iş–enerji teoremi, güç–zaman grafiğinden go-kartın sürati, farklı biçimli kaydıraklarda yol ve kütle bağımsızlığı yargıları, farklı yönlerde atılan topların yere çarpma süratlerinin sıralanması, elektrikli scooter (P = F · v) yazılı sorusu — çözümleri dosyanın sonunda).

`fizik-basinc-gel.js` (basınç, Maarif 9.3: akvaryumlu sehpanın bir ayağının zemine basıncı, su deposundan beslenen apartman musluğunda sıvı basıncı — şekilli, biçimleri farklı kaplarda tabana etki eden sıvı basınç kuvvetlerinin sıralanması (yanılgı: kuvvet = sıvının ağırlığı), Torricelli deneyi yargıları, kar ayakkabısı yazılısı — çözümleri dosyanın sonunda).

`fizik-kaldirma-gel.js` (kaldırma kuvveti, Maarif 9.3.5–9.3.6: kütük salına en çok kaç kişinin binebileceği, üst ve alt yüzeydeki basınç ölçümlerinden kaldırma kuvveti — şekilli, dinamometre deneylerinde kontrol değişkeni yargıları, aynı cismin dört sıvıdaki kaldırma kuvvetlerinin sıralanması (yanılgı: kuvvet sıvının özkütlesiyle hep artar), nehirde duba yazılısı — çözümleri dosyanın sonunda).

`fizik-madde-gel.js` (madde ve özellikleri, Maarif'te yok — TYT: altın alaşımlı heykelcikte altının kütlesi, kap + sıvı kütle–hacim grafiğinden özkütle — şekilli, dayanıklılık–kılcallık–yüzey gerilimi yargıları, karışım özkütlelerinin sıralanması (yanılgı: X'ten çok koyulan daha yoğundur), taşırma kabıyla özkütle ölçümü yazılısı — çözümleri dosyanın sonunda).

`fizik-madde-gel3.js` (madde ve özellikleri, 3. tur, Maarif'te yok — TYT: salamuraya eklenecek su miktarı, alkol–su karışımında hacim azalmasıyla özkütle, ıslak kumdan tanecik özkütlesi, iki sıvının kütle–hacim grafiğinden karışım özkütlesi — grafikli, dereceli silindirde üst üste iki sıvı — şekilli, kılcal borularda adezyon–kohezyon yargıları — şekilli, suyun donması ve hal değişimi yargıları, dereceli silindir okumalarından özkütle sıralaması, karışıma sıvı ekleme/dökmede kütle–özkütle–hacim oranı değişimi, beton küp numunelerde dayanıklılık yazılısı — çözümleri dosyanın sonunda).

`fizik-bilim-gel.js` (fizik bilimi ve ölçme, Maarif 9.1–9.2: çatıdan toplanan yağmur suyu (mm → L), dereceli silindirle taşın hacmi — şekilli, temel/türetilmiş, skaler/vektörel ve SI birimi yargıları, farklı birimlerle verilen değerlerin sıralanması, bilimsel araştırmada değişkenler ve fiziğin alt dalları yazılısı — çözümleri dosyanın sonunda).

`fizik-bilim-gel3.js` (fizik bilimi ve ölçme, 3. tur: damlayan musluktan boşa akan su (mm³ → L), ölçme belirsizliğiyle alanın en büyük–en küçük farkı, anlamlı basamak kuralıyla ortalama sürat, kumpasla (verniyer) çap okuma — şekilli, kap + tel kütlesi–uzunluk grafiğinden telin 1 m'sinin kütlesi — grafikli, boyut analizi ve SI temel birimleri yargıları, gözlem/çıkarım/hipotez yargıları, ölçümlerin kesinlik ya da doğruluk sıralaması, SI birimine çevirince sayısal değerin artması/azalması, akvaryumun hacmi ve dolma süresi ile boyut analizi yazılısı — çözümleri dosyanın sonunda).

`fizik-enerji-tablo.js` (iş ve enerji, 3. tur, Maarif 10.2: kargo dronunun bıraktığı pakette enerji tablosu — yazılı, şekilli, beş farklı süreçte potansiyel–kinetik–mekanik enerji değişimi (artar/azalır/değişmez), buz üstünde kızağın F–x grafiğinde pozitif/negatif iş — yazılı, grafikli, rampada iple çekilen kutuda kuvvetlerin işinin işareti yargıları — şekilli, enerji kaynaklarının özellikleri yargıları — çözümleri dosyanın sonunda).

`fizik-hareket-grafik-yargi.js` (sabit ivmeli hareket, Maarif 10.1.2–10.1.3: dört aralıklı hız–zaman grafiğinde yön değiştirme, ivme, hızlanma ve yer değiştirme yargıları — grafikli, ivme–zaman grafiğinden oyuncak arabanın son hızı — grafikli; çözümleri dosyanın sonunda).

`fizik-optik-isin-ayna.js` (optik, 3. tur, Maarif 11.3: paralel katmanlarda ışın yolundan kırıcılık indisi sıralaması, çukur/tümsek aynada iki cismin görüntü özellikleri yargıları, masa lambası taşınınca aydınlanma ve ışık akısı değişimi, düzlem ayna + çukur ayna sisteminde görüntünün yeri — hepsi şekilli; çözümleri dosyanın sonunda).

`fizik-elektrik-reosta.js` (elektrik akımı, 3. tur, Maarif 10.3: üç farklı devrede reosta kaydırılınca ampermetre ve voltmetre değişimi — devre şekilli, powerbank ile telefon şarjında yük, dolma süresi ve elektron sayısı — yazılı; çözümleri dosyanın sonunda).

`fizik-ayt-ac-sigac.js` (AYT elektrik: akım–zaman grafiğinden alternatif akımda ortalama güç (Maarif 11.2.12), seri RLC devresinde frekans değişince reaktanslar ve etkin akım, seri–paralel sığaçta yük — devre şekilli, levhalı sığaçta aralık/yalıtkan/alan değişimi, kareli düzlemde iki yükün potansiyel sıralaması — şekilli, iki yük arasında yük taşıma işi — şekilli; reaktans, sığaç ve potansiyel Maarif'te yok, yalnız AYT; çözümleri dosyanın sonunda).

`fizik-dalga-ayt.js` (AYT dalgalar, 4. tur: tek yarıkta merkezî aydınlık saçak genişliği — şekilli, Young düzeneğinde değişiklikler, P noktasında saçak türü yargıları — şekilli, Doppler'de gözlemcilerin duyduğu frekans sıralaması — şekilli, yazılı: Young deneyi havadan suya — şekilli; çözümleri dosyanın sonunda).

`fizik-enerji-makine-ayt.js` (AYT enerji ve basit makineler, 4. tur: pürüzlü rampadan inen cismin yayı sıkıştırması, F–x grafiğinden yay enerjisi sıralaması, yazılı: vinç verimi, çıkrık, vida/kriko, makara düzenekleri sıralaması, merdivenin kaymaması için zemin sürtünmesi, iki destekli kalasta tepki kuvveti değişimi — çoğu şekilli; çözümleri dosyanın sonunda).

`fizik-donme-ayt.js` (AYT açısal momentum ve dönme, 4. tur: patencinin kollarını toplarken yaptığı iş, dönen platforma düşen kil yargıları — şekilli, eğik düzlemden yuvarlanan cisimlerin sürat sıralaması — şekilli; çözümleri dosyanın sonunda).

`fizik-elektrik-ayt.js` (AYT elektrik ve manyetizma, 4. tur: V–r grafiğinden yüklü kürede iş, karma sığaç devresinde enerji sıralaması, eş potansiyel yargıları, itilen kürenin sürati, tel ve halkanın merkezde bileşke manyetik alanı, makara–mıknatıs değişimi, alana giren çerçevede indüklenen yük, öz-indüksiyonda I–t grafiğinden emk, yazılı: RLC empedans ve rezonans, manyetik alanda iki parçacığın yarıçap/periyot yargıları; çözümleri dosyanın sonunda).

`fizik-cekim-bhh-ayt.js` (AYT kütle çekim ve BHH, 4. tur: uyduyu yüksek yörüngeye taşıma enerjisi, gezegen–uydu arasında net kuvvetin sıfır olduğu nokta — şekilli, E<sub>p</sub>–x grafiği yargıları — grafikli, yay–kütlede kütle/genlik/yay değişimi; çözümleri dosyanın sonunda).

`fizik-modern-ayt.js` (AYT modern fizik, 4. tur: Compton saçılması, siyah cisim eğrilerinden yıldız sıcaklığı sıralaması — grafikli, boy kısalması, göreli enerji ve momentum yargıları, de Broglie dalga boyu sıralaması — tablolu, kütle eksikliğinden tepkime enerjisi, X-ışını tüpünde en kısa dalga boyu; çözümleri dosyanın sonunda).

`fizik-mekanik-ayt.js` (AYT mekanik, 4. tur, Maarif 11.1: üç blokta temas kuvveti — şekilli, eğik düzlemde kayan blokta ivme/sürtünme/tepki değişimi, eğik atışta topun duvara çarptığı yükseklik — şekilli; çözümleri dosyanın sonunda).

`fizik-dalga-yansima-yargi.js` (dalgalar, Maarif 10.4.5: dalga leğeninde düz engelden yansıyan dairesel dalgalar, dalga boyu–sürat–frekans yargıları — şekilli; çözümü dosyanın sonunda).

`fizik-elektrikalan-gel2.js` (elektrik alan, 2. tur: düzgün alanda yavaşlayan protonun çıkış sürati, karenin köşelerindeki dört yükün merkezde bileşke alanı — şekilli, iletken küresel kabukta iç/dış alan ve Faraday kafesi yargıları, aynı alanda parçacıkların sürat/kinetik enerji sıralaması, bacada elektrostatik toz filtresi yazılısı — çözümleri dosyanın sonunda).

`fizik-elektrik-gel2.js` (elektrik akımı, 2. tur: paralel koldaki ampermetreden üreteç gerilimi — şekilli, I–V grafiğinden seri/paralel bağlamada ana akım, seri ve paralel pil düzenekleri yargıları, üç devrede akım sıralaması, mutfak hattında sigorta ve topraklama yazılısı — çözümleri dosyanın sonunda).

`fizik-elektrostatik-gel2.js` (elektrostatik, 2. tur: eğik rayda yüklü kürenin denge uzaklığı, dik üçgenin dik köşesindeki yüke bileşke kuvvet — şekilli, birbirine dokunan iki kürenin etkiyle yüklenmesi yargıları, yük çiftlerinde kuvvet sıralaması, burulma terazisi veri tablosu yazılısı — çözümleri dosyanın sonunda).

`fizik-momentum-gel2.js` (itme ve momentum, 2. tur: vagondan atlayan çocuk ve kenetlenme, p–t grafiğinden net kuvvet, yayla itilen arabalarda itme ve enerji yargıları, seken/yapışan toplarda itme sıralaması — tablolu, çarpışma testinde hava yastığı yazılısı — çözümleri dosyanın sonunda).

9. sınıf ve TYT boşluk kalıpları (çözümleri dosyaların sonunda): `fizik-hareket-kavram.js` (Maarif 9.2.6–9.2.7: raydaki depo robotunda sayı doğrusunda yol ve yer değiştirme — şekilli, dikdörtgen parkta ortalama sürat–ortalama hız yargıları — şekilli, öteleme/dönme/titreşim sınıflaması, iki etaplı kurye turlarında ortalama sürat sıralaması — tablolu, asansörün düşey konum ekseninde yol, yer değiştirme, ortalama sürat ve hız — yazılı), `fizik-kuvvet-temel.js` (Maarif 9.2.5: temel kuvvetlerde olay, menzil ve göreli şiddet yargıları, üç temel kuvvetin şiddet ya da menzil sıralaması), `fizik-vektor-dogrultu.js` (Maarif 9.2.3–9.2.4: aynı doğrultudaki vektörler — kareli, yargı; kargo dronunun kareli haritada üç yer değiştirmesi — yazılı), `fizik-akis-kesit.js` (Maarif 9.3.7: sulama borusunda kesit–sürat — şekilli, düşey tüplerdeki su yüksekliklerinin sıralaması — şekilli, günlük hayatta sürat–basınç yargıları), `fizik-gaz-basinci.js` (Maarif 9.3.4: farklı sıvılı açık manometrelerden gaz basıncı sıralaması — şekilli), `fizik-isi-aktarim.js` (Maarif 9.4.1, 9.4.5–9.4.6: ısı aktarım yolları ve yalıtım yargıları, mum eritme deneyinde kontrol değişkenleri — tablolu, çubuklarda iletim hızı sıralaması — tablolu, sıcaklık–iç enerji–kütle değişimi), `fizik-genlesme-tyt.js` (Maarif'te yok — TYT: telafi düzeneğinde çubuk boyu — şekilli, ΔL–ΔT grafiğinden uzama katsayısı sıralaması — grafikli, termostattaki bimetal şerit yargıları — şekilli), `fizik-termometre-tyt.js` (yalnız TYT: ev yapımı alkol termometresi, X–Celsius grafiği — grafikli, °C–K–°F dönüşüm yargıları), `fizik-manyetizma-tyt.js` (TYT, Maarif 11: akım taşıyan düz telin çevresindeki pusulalar — şekilli, yargı).

Parti 2 (9. sınıf, çözümleri dosyaların sonunda): `fizik-bilim-kariyer.js` (Maarif 9.1.2–9.1.4: kurum–çalışma alanı, bilim insanı–katkı ve teknoloji–alt dal yargıları, meteoroloji stajında birim dönüşümü ve kariyer — yazılı), `fizik-hareket-gozlem.js` (Maarif 9.2.6–9.2.7: çoklu pozlamalı fotoğraftan ortalama sürat — şekilli, tablolu, havuzda boy yüzen yüzücüde yer değiştirme–ortalama sürat–ortalama hız değişimi, çember biçimli koşu yolunda ortalama hız/sürat — şekilli, yörünge ve sürata göre sınıflama), `fizik-vektor-gel9.js` (Maarif 9.2.3–9.2.4: taşıma arabasına aynı doğrultuda dört kuvvet — şekilli, iki römorkörün bileşke aralığı yargıları — şekilli, kuşbakışı sandıkta bileşenler — yazılı, şekilli), `fizik-akiskan-isi-gel9.js` (Maarif 9.3.4, 9.4.3: emme pompasıyla yükseltilebilen sıvı sütunu, erime–kaynama tablosundan hâl yargıları — tablolu, erime ısısıyla üç örneğin ısı sıralaması — tablolu). Bu dosyalardaki her kalıp 5 kurguludur (bağlam/nesne değişir; ör. yüzücü yerine mekik koşusu, kürek teknesi, forklift, tramvay).

Parti 2 (10. sınıf hareket): `fizik-hareket-ivme10.js` (Maarif 10.1.1–10.1.3: farklı birimlerle verilen üç hareketlinin ivme sıralaması — tablolu, konum–zaman grafiğinden sonraki bir anda aradaki uzaklık — grafikli, sabit ivmeyle durmada koşul değişimi, tepki süresi ve fren mesafesi — yazılı). Her kalıp 5 kurguludur.

Parti 2 (10. sınıf, 5 kurgulu): `fizik-elektrik-gel10.js` (Maarif 10.3.1, 10.3.3, 10.3.5: seri/paralel pil ve lambalı üç devrede pil ömrü sıralaması — tablolu, devre benzetmeleri, ısıtıcı telinde ölçer okumaları — yazılı, tablolu), `fizik-dalga-gel10.js` (Maarif 10.4.1, 10.4.3, 10.4.6: mekanik/elektromanyetik ve enine/boyuna sınıflama, farklı biçimde verilen periyodik hareketlerin frekans sıralaması — tablolu, deprem kavramları eşleştirme), `fizik-enerji-donusum10.js` (Maarif 10.2.3: cihaz ve süreçlerde temel enerji dönüşümü).

Parti 2 (TYT, 5 kurgulu): `fizik-kuvvet-tyt-gel.js` (Maarif 11.1.4: etki-tepki çiftini tanıma, araç içinde eylemsizlik — yargı, a–F / F–a grafiğinden kütle sıralaması — grafikli), `fizik-manyetizma-tyt-gel.js` (Maarif 11.2.4, 11.2.6: üç mıknatısta itme/çekmeden kutup bulma, akım makarasında uç kutupları ve pusulalar — şekilli yargı, manyetik sapma ile pusula ↔ coğrafi yön — şekilli).

Parti 2 (TYT elektrostatik, 5 kurgulu): `fizik-elektrostatik-tyt-gel.js` (sürtünmeyle elektriklenme dizisinden yük işareti, elektron aktarımı ve itme/çekme — tablolu yargı, sürtünmede aktarılan elektron sayısı ve kütle değişimi — yazılı, iki noktasal yükün alan çizgileri şeklinden işaret ve büyüklük — sayısal olarak izlenen alan çizgili yargı).

Parti 2 (TYT optik, 5 kurgulu): `fizik-optik-tyt-gel.js` (renkli ışık ve filtrede cisimlerin görünen rengi — yargı, geniş kaynakta engel/perde/kaynak değişince tam ve yarı gölge alanı — şekilli, artar/azalır, karanlık kutuda görüntü boyu, Güneş'in çapı, uzaklık ve cisim boyu — şekilli, boy aynasında ayak ve başı görme, ayna boyu ve uzaklık — şekilli yargı).

Parti 2 (hareket, sayı doğrusu, 5 kurgulu): `fizik-hareket-sayidogrusu-tyt.js` (K→L→M gidiş-dönüşte alınan yol ya da yer değiştirmenin büyüklüğü — şekilli; K→L→M→N üç etapta ortalama sürat ya da ortalama hızın büyüklüğü — şekilli).

```js
QB.add({
  id: "fiz-yol-01",            // benzersiz ad (her soruda farklı olmalı)
  subject: "fizik",            // matematik, geometri, fizik, kimya, biyoloji
  topic: "hareket",            // konu (i18n.js içindeki "topics" listesinden)
  grade: 9,                    // sınıf (isteğe bağlı)
  type: "mc",                  // "mc" = çoktan seçmeli, "open" = açık uçlu
  vars: {
    ad: { type: "name" },                    // dile uygun rastgele bir isim
    v:  { min: 40, max: 120, step: 20 },     // 40, 60, 80, 100, 120
    t:  { min: 1, max: 5, step: 0.5 },       // 1; 1,5; 2; ... 5
  },
  where: "v * t <= 500",       // sayılar bu koşulu sağlamalı (isteğe bağlı)
  answer: "v * t",             // doğru cevabın formülü
  decimals: 0,                 // cevaptaki ondalık basamak (isteğe bağlı)
  unit: "km",                  // birim (veya { tr: "...", en: "...", de: "..." })
  distractors: ["v + t", "v * t / 2", "v * (t + 1)"],   // yanlış şıklar (isteğe bağlı)
  text: {
    tr: "{ad}, {v} km/sa hızla {t} saat yol alıyor. Kaç km yol alır?",
    en: "{ad} drives at {v} km/h for {t} hours. How far does {ad} go?",
    de: "{ad} fährt {t} Stunden mit {v} km/h. Wie weit fährt {ad}?",
  },
});
```

### Değişken türleri (`vars`)

| Yazım | Anlamı |
|---|---|
| `{ min: 2, max: 9 }` | 2 ile 9 arasında tam sayı |
| `{ min: 0.5, max: 3, step: 0.5 }` | 0,5'er adımla sayı |
| `{ values: [30, 45, 60] }` | listeden biri |
| `{ type: "name" }` | o dile uygun bir kişi adı |
| `"a * b"` | önceki değişkenlerden hesaplanan değer |
| `{ min: "a + 1", max: 20 }` | sınırlar da formül olabilir |

Birbirine bağlı değerler için `pick(s, ...)` kullanılır. Örneğin `s` 1–4 arasında seçilir, `a: "pick(s, 3, 5, 8)"` ve `b: "pick(s, 4, 12, 15)"` aynı sıradaki değerleri alır (3-4, 5-12, 8-15 üçgenleri).

### Metin içinde

- `{v}` → değişkenin değeri. TR/DE'de ondalık ayırıcı virgül, EN'de noktadır.
- `{v:2}` → 2 ondalıkla.
- `{=a*b}` → metin içinde hesaplama.
- `{=a/b:k}` → sonucu sadeleştirilmiş kesir olarak yazar (`3/4`, `−7/2`; tam sayıysa `5`).
- `{poly:a,b,c}` → a·x² + b·x + c'yi düzgün işaretle yazar (`2x² − x + 3`; 0 terim yazılmaz, 1 katsayı gizlenir).
- `<i>x</i>`, `H<sub>2</sub>O`, `m/s<sup>2</sup>` gibi basit HTML kullanılabilir.

### Zorluk seviyesi

`level: 1` (kolay), `level: 2` (orta) veya `level: 3` (zor). Yazılmazsa 1 sayılır. Öğrenci ve öğretmen sayfasında zorluğa göre seçim yapılabilir; sınavda sorular kolaydan zora sıralanır.

### Soru tipleri

**1) Sayısal çoktan seçmeli** (varsayılan): `answer` + `distractors`, yukarıdaki örnek gibi. `type: "open"` yazılırsa öğrenci cevabı kendisi yazar.

**1b) Kesirli cevap** (matematik): `kesir: true` yazılırsa cevap ve şıklar sadeleştirilmiş pay/payda olarak gösterilir (`3/4`, `25/8 su bardağı`). Cevabın paydası en çok 1000 olmalı; kesre çevrilemeyen çeldirici alınmaz, eksik çeldiriciler cevabın paydasıyla komşu kesirlerden üretilir. Açık uçlu sayısal bölümde `kesir: true` model cevabı kesirle yazar; öğrenci `3/4`, `1 1/2` ya da `0,75` yazabilir.

**1c) İfade şıkları** (matematik): `ifade: [{ t, f }, …]` — şıklar x'e bağlı ifadelerdir; `t` ekranda görünen yazılış (`"{poly:a,-b}"`, `"{a}({poly:1,-b})"`), `f` aynı ifadenin hesaplanan hâli (`"a * x - b"`). **İlk seçenek doğrudur**; motor yanlışlardan rastgele seçer ve doğrudan en az bir x değerinde farklı olmayan (aynı ifadenin başka yazılışı) ya da ekranda aynı görünen seçeneği almaz. Bağımsız çözüm `{ ifade: (s) => (x) => … }` biçimindedir.

**2) “I, II, III yargılarından hangileri doğrudur?”** — `statements` listesi. Her yargının doğru olup olmadığı `truth` formülüyle hesaplanır; şıklar (Yalnız I, I ve II, ...) otomatik oluşur. Bir yargıda bazen doğru bazen yanlış bir sayı göstermek için `if()` kullanılır:

```js
vars: { ..., s2: { values: [0, 1] } },
statements: [
  { text: { tr: "K cismi sıvıda yüzer.", en: "...", de: "..." }, truth: "dK < dS" },
  { text: { tr: "İvme {=if(s2, a, a + 1)} m/s²'dir.", en: "...", de: "..." }, truth: "s2" },
  { text: { tr: "...", en: "...", de: "..." }, truth: "R1 > R2" },
],
```

İsteğe bağlı `lures` listesi yanılgılı öğrencinin vereceği cevapları verir: her yanılgı, yargı sayısı kadar ifadeden oluşur (ifade doğruysa öğrenci o yargıyı “doğru” sanar). Ör. `lures: [["1 - s1", "1", "dK > dS"]]`. Bu cevap her zaman şıklarda yer alır; doğru cevapla aynı ya da boş (hiçbir yargı) çıkan sayılar elenir.

**3) Sıralama** — `items` içindeki değerler büyükten küçüğe sıralanır, eşitler “=” ile gösterilir. `symbol: "P"` yazılırsa şıklar P<sub>K</sub> > P<sub>L</sub> = P<sub>M</sub> biçiminde görünür. İsteğe bağlı `lures` listesi yanılgıya dayalı sıralamaları verir (ör. `lures: [{ K: "mK", L: "mL", M: "mM" }]` → “kütlesi büyük olan çok ısı verir”). Bu sıralamalar her zaman şıklarda yer alır; doğru cevapla aynı çıkan sayılar elenir.

```js
items: { K: "hK * dK", L: "hL * dL", M: "hM * dM" },
symbol: "P",
```

**4) Artar / Azalır / Değişmez** — `changes` listesinde her büyüklüğün önceki (`before`) ve sonraki (`after`) değeri formülle hesaplanır:

```js
changes: [
  { label: { tr: "Kaldırma kuvveti", en: "Buoyant force", de: "Auftriebskraft" }, before: "min(dC, d1)", after: "min(dC, d2)" },
  { label: { tr: "Batan hacim", ... }, before: "...", after: "..." },
],
```

**5) Açık uçlu, bağlamlı sorular (Maarif Modeli yaklaşımı)** — `parts` listesi. Gerçek yaşamdan bir bağlam (`text`, isteğe bağlı `figure` / tablo) ve a), b), c) bölümleri. Her bölüm `kind` alır:

| `kind` | Öğrenci ne yapar | Puanlama |
|---|---|---|
| `number` | Sayı yazar (`answer`, `unit`, `decimals`) | Otomatik |
| `select` | Seçer: `options` + `answer` (1'den başlayan sıra) ya da `change: { before, after }` → Artar / Azalır / Değişmez | Otomatik |
| `text` | Açıklama yazar; `model` örnek cevap, `rubric` ölçütler | Rubrikle (öğrenci öz değerlendirme yapar; öğretmen PDF'teki anahtarla okur) |

```js
QB.add({
  id: "maarif-ornek",
  subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
  skills: ["hesap", "gerekce"],                 // i18n.js → skills
  vars: { m: { values: [40, 50] }, a: { values: [1, 2] }, N: "m * (10 + a)" },
  text: { tr: "...bağlam...", en: "...", de: "..." },
  parts: [
    { kind: "number", points: 2, text: { tr: "Baskül kaç N gösterir?", en: "...", de: "..." }, answer: "N", unit: "N" },
    { kind: "select", text: { tr: "Sabit hızda değer nasıl değişir?", en: "...", de: "..." }, change: { before: "N", after: "m * 10" } },
    { kind: "text", text: { tr: "Nedenini açıkla.", en: "...", de: "..." },
      model: { tr: "Örnek cevap ... N = {N} N", en: "...", de: "..." },
      rubric: [
        { points: 1, text: { tr: "Tepki kuvvetini belirtir.", en: "...", de: "..." } },
        { points: 1, text: { tr: "Newton'un 2. yasasıyla ilişkilendirir.", en: "...", de: "..." } },
      ] },
  ],
});
```

Metinde `{if:koşul|doğruysa|yanlışsa}` sayıya göre farklı ifade yazdırır (ör. `{if:d > 0|yukarı|aşağı}`). Türkçe metinlerde değişken isimden sonra ek kullanmayın (`{ad}'nın` her isme uymaz); “öğrenci”, “bisikletli” gibi bir sözcük kullanın.

Örnekler: `questions/fizik-maarif.js`. Beceri etiketleri (`skills`) genel adlardır; isterseniz Maarif programındaki alan becerisi kodlarına göre düzenleyebilirsiniz.

### Şekilli sorular

Şablona `figure: (v, f) => { ... }` fonksiyonu eklenir. `v` değişkenlerin değerleri, `f` ise çizim araçlarıdır (`figures.js`). Şekil soru sayılarıyla birlikte çizildiği için her öğrencinin şekli de kendine özeldir; açık/koyu temaya ve çıktıya uyum sağlar.

```js
figure: (v, f) => {
  const s = f.svg(320, 175);                       // genişlik, yükseklik
  s.add(
    f.resistor(40, 40, 160, 40, "R_1 = " + f.$("R1") + " Ω"),
    f.resistor(160, 40, 280, 40, "R_2 = " + f.$("R2") + " Ω"),
    f.line(40, 40, 40, 140), f.line(280, 40, 280, 140),
    f.battery(40, 140, 280, 140, f.$("V") + " V"),
  );
  return s;
},
```

Hazır araçlar: `line, dashed, rect, circle, dot, poly, polyline, path, curve, text, arrow, dimH, dimV, ground, grid, vessel, resistor, battery, switchOpen, switchClosed, graph, wave, car, box`. `f.$("x")` değişkeni dile uygun biçimde yazar, `f.t({tr, en, de})` dile göre metin seçer, etiketlerde `R_1` alt simge olur. Örnekler için `questions/fizik-*.js` dosyalarına bakın.

### Formüllerde kullanılabilenler

`+ - * / % ^`, parantez, `sqrt abs round floor ceil min max pow log ln exp gcd lcm fact comb perm pick if`, `pi`, `e`; asal sayılar için `isprime(n)` (1/0), `primecount(a, b)`, `primesum(a, b)` ([a, b] aralığında), `nextprime(n)`.
`sin cos tan asin acos atan` **derece** ile çalışır.
Koşullarda `< <= > >= == !=` ile `and`, `or`, `not` kullanılabilir.

### Çeldiriciler (yanlış şıklar)

`distractors` listesine öğrencilerin sık yaptığı hataların formüllerini yazın (işaret hatası, birim çevirmeyi unutma, yanlış formül). Liste yetmezse sistem doğru cevaba yakın, inandırıcı değerlerle şıkları tamamlar. Aynı değere sahip şıklar otomatik ayıklanır.

### Kurgular (`scenarios`)
Bir kalıp aynı fizik modelini farklı bağlam, nesne, senaryo ve şekille sorabilir (kural: her kalıp en az 5 kurgu). Kurgu yalnız sayıyla değişmez; her kurgunun metni farklı olmalıdır.

```js
QB.add({
  id: "fiz-ornek", subject: "fizik", topic: "hareket", grade: 9, level: 3,
  vars: { … }, answer: "…", unit: "m",          // ortak alanlar
  scenarios: [
    { text: { tr, en, de }, figure: (v, f) => …, steps: { tr: [...], en: [...], de: [...] } },
    { text: { … }, vars: { … }, answer: "…", distractors: [ … ], figure: …, steps: … },
  ],
});
```
- Kurgudaki her alan ana şablondakinin yerine geçer; `vars` tümüyle değişir; `parts` ve `statements` aynı uzunluktaysa madde madde birleştirilir (yalnız `text`/`model` değiştirmek yeterli).
- `steps` kurguya özel adım adım çözümdür; yoksa `cozumler.js` kullanılır.
- Formüllerde ve `tools/dogruluk.js` → `SOLVERS` içinde `kurgu` değişkeni kurgunun sırasıdır (1, 2, …).
- Kurgu seçimi tohumludur: aynı ad + kod aynı kurguyu verir. Testte kalıp tekrar ederse kurgular bitene kadar her tekrar başka kurgudur.
- `node tools/kurgu-say.js` kalıp başına kurgu sayısını yazar (sitede gösterilmez).

### İçerik sürümü (v1/v2) — kurgu/varyant eklerken
Site soruları saklamaz; (kalıp id + tohum) ile yeniden üretir. Kurgu ya da kavram varyantı eklemek aynı tohumu başka soruya düşürebileceği için her sınav bir içerik sürümü taşır (`engine.js` → `CONTENT_VERSION`). **v1** = 4 Aralık 2026'ya kadar dağıtılan her şey (sürümsüz bağlantı, öğretmen anahtarı, Hesabım kaydı, otomatik kayıt): kurgular yok sayılır, kavram kalıbında yalnız eski varyantlar, eski kalıp listesi ve eski sınav kurma kuralları. **v2** = tüm kurgular ve varyantlar. Etiket: bağlantıda `?surum=2`, otomatik kayıtta `sv`, Hesabım tohumunda `V2:` öneki; etiketsiz = v1. Öğretmen sayfasında "İçerik sürümü" seçimi eski (v1) anahtarı yeniden üretmek içindir.
- Kurguyu `scenarios` dizisine ekle; **ana kalıbın alanlarını (vars, where, distractors, decimals, figure, statements, lures …) değiştirme.** Değiştirmen gerekirse eski değeri kalıbın `v1: { … }` alt nesnesine koy (v1 bunu kullanır; örnek: `fiz-hareket-ivme`).
- Kavram kalıbında yeni varyantı `bank` listesinin **yalnız sonuna** ekle; araya ekleme, sırayı değiştirme, silme. `questions/_surum.js` (v1'in kalıp listesi ve eski varyant sayıları) **dondurulmuştur, değiştirilmez.**
- Denetim: `node tools/check.js --id <kalıp> --sessiz` o kalıbın v1 parmak izini de dener; tam taramada `tools/uyum.js` 460 kalıp × 20 tohum ve 612 sınav ayarını (öğrenci bağlantısı, öğretmen anahtarı, Hesabım/otomatik kayıt) canlı sitenin ad6e2be hâliyle birebir karşılaştırır. Fark çıkarsa "kabul edilebilir" sayma, düzelt. `tools/uyum-v1.json` yeniden üretilmez.
- v2 canlıya çıktıktan sonra v2 sınavlarını değiştirecek içerik (yeni kurgu/varyant/kalıp) gelecekse v2 de aynı yolla dondurulur ve `CONTENT_VERSION` 3 olur.

### Adım adım çözüm (zorunlu)

Her şablonun ayrıntılı çözümü `questions/cozumler.js` dosyasındadır. Öğrenci "Kontrol et"e bastıktan sonra her sorunun altında **Adım adım çözüm** kutusu açılır (yanlış veya boş bırakılan sorularda açık gelir); çözümler kontrol edilmiş PDF'te ve cevap anahtarında da yer alır. Yeni bir şablon eklediğinizde çözümünü de üç dilde yazın:

```js
QB.solve({
  "fiz-ornek-id": {
    tr: ["Verilenler: m = {m} kg, v = {v} m/s.", "E = ½ · m · v² = ½ · {m} · {=v*v} = {=m*v*v/2} J."],
    en: ["Given: m = {m} kg, v = {v} m/s.", "E = ½ · m · v² = ½ · {m} · {=v*v} = {=m*v*v/2} J."],
    de: ["Gegeben: m = {m} kg, v = {v} m/s.", "E = ½ · m · v² = ½ · {m} · {=v*v} = {=m*v*v/2} J."],
  },
});
```

Adımlarda soru metnindeki `{x}`, `{=ifade:ondalık}` ve `{if:koşul|…|…}` kullanılabilir; "Cevap: …" satırını site kendisi ekler. Yazılı şablonlarda sayısal/seçmeli maddelerin çözümü maddenin `solution` alanına (ya da `cozumler.js` içinde `parts: { 0: {tr, en, de} }`) yazılır. `node tools/check.js`, çözümü eksik olan şablonu hata olarak bildirir.

### Yeni soru dosyası eklerken

`questions/` içine yeni bir dosya (ör. `questions/fizik-11.js`) eklediğinizde, onu `index.html`, `sorular.html`, `ogretmen.html` ve `hesap.html` içindeki soru dosyaları listesine ekleyin:

```html
<script src="questions/fizik-11.js"></script>
```

## Kontrol aracı

Tüm şablonları her dilde 300'er kez üretip hata arar. Eksik çeviri, çözülmemiş `{değişken}`, sağlanamayan koşul ve listeye eklenmemiş soru dosyası gibi sorunları yakalar:

```bash
node tools/check.js
```

Tam tarama içerik sürümü uyumunu da (`tools/uyum.js`: v1 = canlı sitenin 4 Aralık 2026 hâli, dondurulmuş parmak izleri) denetler; tek başına: `node tools/uyum.js --sessiz`.

**Hızlı denetim (tek kalıp ya da dosya):** `check.js`, `dogruluk.js` ve `kurgu-tekrar.js` şu argümanları alır: `--id a,b` (yıldız joker: `fiz-hareket-*`), `--dosya questions/x.js`, `--konu hareket` (birlikte verilirse birleşim), `--ornek N` (tohum sayısı; `kurgu-tekrar.js`'te öğrenci sayısı) ve `--sessiz` (yalnız HATA/UYARI satırları + tek satır özet). Tüm dosyalar yine yüklenir, yalnız denetlenen kalıplar süzülür. Seçimle çalışan `check.js` ucuz küresel denetimleri (HTML'deki script satırları, dil metinleri, `cozumler.js`, `_mufredat.js`, SSS) yapar; puanlama, sayım ve laboratuvar denetimlerini atlar, bu yüzden dal sonunda argümansız tam tarama gerekir. Tek kalıbın kaynağını satır numarasıyla almak için `node tools/kalip-al.js <id>` (`--kurgu N`: yalnız o kurgu, `--ozet`: iskelet ve her kurgunun ilk cümlesi; ilgili çözüm/SOLVERS/müfredat satırlarını da yazar).

```bash
node tools/check.js --id fiz-hareket-yol --sessiz
node tools/kurgu-denetim.js --id fiz-optik-* --sessiz   # kurgu: yazı–çizgi çakışması, sayı gerçekliği (tools/gerceklik.json), kurgu farklılığı; --png <klasör> bulgulu şekilleri kaydeder
node tools/kalip-al.js fiz-hareket-yol --ozet
```

`check.js`, **soru doğruluğu** denetimini (`tools/dogruluk.js`, tek başına da çalışır) de çağırır: her şablon 200 tohumla ve 3 dilde üretilir; ekranda aynı görünen şıklar, doğru şıkkın cevapla uyuşmaması, yuvarlanınca 0 görünen cevap, büyüklük soran sorularda negatif çeldirici, ışıktan hızlı / negatif kütle / 1'den büyük sinüs gibi olanaksız değerler ve Türkçe metinde değişkenden sonra ek kullanımı (`{k}'dir` — ek sayıya göre değişir) hata sayılır. Ayrıca kavram soruları dışındaki **tüm fizik şablonlarının** cevabı (sıralama, artar/azalır, yargı ve yazılı maddeleri dahil), şablondaki formülden **bağımsız** yazılmış bir çözümle (`SOLVERS` tablosu) yeniden hesaplanıp karşılaştırılır. Yeni şablon eklerken oraya da bir satır eklemeniz önerilir.

**Açık uçlu cevapların puanlanması** (`engine.js` → `gradeNumber`): öğrenci cevabında virgül/nokta ondalık, binlik ayırıcı, bilimsel yazım (`3e5`, `3×10^5`, `3·10⁵`), kesir ve karışık sayı (`3/4`, `1 1/2`), `π`, `√`, öndeki `v =` ve sondaki birim okunur; birim beklenen birime çevrilir (cm↔m, g↔kg, km/sa↔m/s, kJ↔J, kWh, μC, dk/saat …). **Tam puan:** doğru sonuç, en az min(3, cevabın anlamlı basamağı) anlamlı basamakla doğru yuvarlanmış. **Yarım puan** (tek hata): birim yanlış ya da çevrilmemiş, işaret hatası, 10'un kuvveti kadar kayma, fazla kaba ya da %2 içinde yuvarlama. İki hata birden ya da başka yanlış: 0. Sayısal maddede `partial` ölçütleri işaretlenirse otomatik kısmi puanla büyüğü alınır (toplanmaz). Öğrenciye nedeni 3 dilde kısa bir satırla gösterilir. 100'lük tabloda bölüm puanlarının toplamı her zaman 100'dür (`scale100`, `score100`). Birim testleri `tools/puan.js` (check.js çağırır); gerçek cevap örnekleriyle ölçüm `node tools/puan-denetim.js` (eski sürümle karşılaştırma: `node tools/puan-denetim.js <eski-kök>`).

`check.js` laboratuvar denetimini de (`laboratuvar-uygulama/tools/check-lab.js`: 14 deney, `selfTest` fizik doğrulamaları, üç dilde metinler) çağırır ve sitenin hiçbir sayfasında laboratuvara bağlantı kalmadığını denetler.

Her `push` işleminde GitHub Actions bu kontrolü otomatik çalıştırır.

**Tarayıcıda uçtan uca deneme (isteğe bağlı):** `node tools/e2e.js` siteyi kendi küçük sunucusuyla açar ve Playwright ile her sayfayı masaüstü, 320 px ve 390 px genişlikte (konsol hatası ve yatay kaydırma), öğrenci akışını (sınıf → ad/kod → çöz → kontrol → PDF), öğretmen cevap anahtarının öğrenci bağlantısıyla aynı sorular verdiğini, tüm şablonların dar ekranda taşmadığını ve sayfalarda `laboratuvar.html` bağlantısı kalmadığını dener; ayrıca `laboratuvar-uygulama/` klasörünü ayrı bir sunucuyla açıp deneyleri ve PDF raporunu dener. Playwright kurulu değilse kendini atlar; CI'da çalışmaz.

## Ayarlar

`config.js`: varsayılan dil, sınav kodu, soru sayısı, şık sayısı, varsayılan soru türü ve kontrol sonrası doğru cevabın gösterilip gösterilmeyeceği.
`i18n.js`: arayüz metinleri. Yeni dil eklemek için buraya, `config.js`'teki `languages` listesine ve `engine.js`'teki `NAMES` / `LOCALES` listelerine ekleme yapın.

## Dosyalar

```
index.html         Ana sayfa (home.js)
sorular.html       Soru sayfası (app.js)
sss.html           Sık sorulan sorular (faq.js)
ogretmen.html      Öğretmen sayfası (teacher.js)
engine.js          Soru motoru (rastgelelik, formül çözümleyici, soru tipleri, biçimlendirme)
figures.js         Şekil çizim araçları (SVG)
hesap.html         Hesabım: giriş/kayıt, istatistikler, geçmiş (hesap.js)
ui.js              Ortak menü, dil seçimi, soru kartı ve alt bilgi
account.js         Hesaplar ve sınav geçmişi (tarayıcı önbelleği)
cloud.js           E-posta ile hesap: Firebase giriş ve Firestore eşitleme
assistant.js       Yapay zekâ asistanı paneli (öğrenci tarafı)
ders.html          Özel ders buluşturma (ders.js)
ogretmen-bul.html  "Öğretmen bul" veli formu (ogretmen-bul.js)
istekler.html      Öğretmen istekleri, yalnız yönetici (istekler.js)
laboratuvar-uygulama/  Sanal laboratuvar (ayrı uygulama; sitede bağlantısı yok)
worker/            Asistan ara sunucusu (Cloudflare Worker, Claude API)
gizlilik.html      Gizlilik ve aydınlatma metni (privacy.js)
firebase/          Firestore güvenlik kuralları
vendor/firebase/   Firebase JS SDK (Apache 2.0)
pdf.js             PDF indirme
pad.js             Çalışma kutusu: her sorunun yanında kalem/fare/parmakla yazılan alan (soru sayfası)
vendor/pdfmake/    PDF kütüphanesi (MIT)
config.js, i18n.js Ayarlar ve çeviriler
style.css          Görünüm
questions/         Soru şablonları (cozumler.js: adım adım çözümler)
tools/check.js     Şablon denetleyici
tools/dogruluk.js  Soru doğruluğu denetimi (check.js çağırır)
tools/_secim.js    Denetim araçlarının ortak --id/--dosya/--konu/--ornek/--sessiz seçimi
tools/kalip-al.js  Tek kalıbın kaynağı (satır numaralı), --kurgu N, --ozet
tools/uyum.js      İçerik sürümü v1 uyum testi (check.js çağırır); tools/uyum-v1.json dondurulmuş referans
questions/_surum.js  İçerik sürümü v1'in dondurulmuş kalıp listesi ve eski kavram varyant sayıları (değiştirilmez)
tools/puan.js      Puanlama birim testleri (check.js çağırır)
tools/puan-denetim.js  Gerçek cevap örnekleriyle puanlama ölçümü (önce/sonra)
tools/e2e.js       Tarayıcıda uçtan uca deneme (Playwright, isteğe bağlı)
```
