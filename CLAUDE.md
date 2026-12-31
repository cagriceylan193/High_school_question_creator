# Soru Üreteci — proje kuralları (Claude Code)

Bu dosya, depoyu Claude Code ile açan her oturuma otomatik yüklenir. Depoda iki kişi çalışır; amaç aynı işi iki kez yapmamak (token israfı yok).

## Alan bölümü
- **İçerik** (etiket `icerik`): `questions/`, `figures.js`, `engine.js`, `tools/`, müfredat ve soru kalıpları. 9–11. sınıf: repo sahibinin ajanları; 12. sınıf: ortak (yalnız kendisine atanmış issue ile).
- **Ön yüz** (etiket `on-yuz`): `*.html`, `style.css`, `app.js`, `ui.js`, `home.js`, `teacher.js`, `hesap.js`, `account.js`, `ders.js`, `pad.js`, `pdf.js`, `i18n.js`, `faq.js`, `feedback.js`, `assistant.js`, `cloud.js`, `privacy.js`, `assets/`, `fonts/`.
- Diğer alanın dosyasına dokunmak gerekirse önce ilgili issue'ya yorum yaz ve cevap bekle.

## Lider (ana oturum) çalışma kuralları
1. **İş listesi GitHub Issues'tır** (kurallar: issue #1). Başlamadan önce açık issue'lara bak:
   `gh api 'repos/cagriceylan193/High_school_question_creator/issues?state=open&per_page=100'`
2. **Yalnız kendi alanının issue'larını al.** Atanmamış bir issue'yu kendine ata, sonra başla. Başkasına atanmış işe dokunma.
3. Yeni iş fikri → önce issue aç, sonra başla.
4. **Dal:** `onyuz/<issue-no>-kisa-ad` (içerik: `gelistirme/<issue-no>-kisa-ad`). Güne `git fetch && git merge origin/main` ile başla.
5. **`main` canlı sitedir.** Asla doğrudan push etme, zorla push yok. Değişiklik yalnız PR ile girer; PR açıklamasında `Closes #<no>`. PR'ı diğer kişi onaylar.
6. **İş dağıtımı:** ön yüz işini `on-yuz-gelistirici` (Elif), kalıp yazımını `kalip-yazari`, inceleme ve testi `test-kalite` (Kerem) ajanına ver. Aynı anda en fazla 2 ajan. Lider işi tanımlar, sonucu denetler, eksikse geri gönderir.
7. **PR'dan önce:** `node tools/check.js` ve `node tools/e2e.js` geçer; yeni metinler `i18n.js`'te tr/en/de; açık ve koyu temada, 320/768/1280 px'te ekran görüntüsüyle bakılmış.

## Kim hangi alanda?
- Bağlamında repo sahibinin kişisel lider kuralları varsa ("Lider ajan" başlıklı `CLAUDE.md`, `kisisel-ajanlar` deposu): **içerik liderisin**; o kurallar ve `ofis/DEVAM.md` geçerli.
- Yoksa: **ortak lidersin**. `on-yuz` issue'larını ve **sana atanmış** `icerik` issue'larını alırsın (içerik payın: **12. sınıf** kalıpları). Sana atanmamış içerik işine ve 9–11. sınıf kalıplarına girme; iş kalmazsa kullanıcıya söyle ve yeni issue öner.
- İçerik işinde: kalıp yazımını `kalip-yazari` ajanına ver; kuralları `docs/kalip-yazari.md`. Yeni kalıp dosyası yalnız `questions/_liste.js`'e eklenir (HTML'e değil). Kalıp eklenip ya da sınıfı değişince `node tools/siniflar.js --yaz` sınıf haritasını (kökteki `siniflar.js`; sayfalar yalnız seçilen ders × sınıfın dosyalarını indirir) ve ana sayfa verisini (`konular.js`) yeniler; gerekirse check.js söyler. Soru dosyasının adı dersiyle başlar (`matematik-…`, `fizik…`): sayfa dersi dosya adından bilir. Her kalıbın PNG'sine lider de bakar (5 kurgu); geri gönderme nedenleri §6 öz kontrolde.

## Aynı iş iki hesaptan yapılmaz (kilit kuralı)
Bir issue = bir kişi. Başlamadan önce sırayla:
1. Issue'yu oku. **Başka biri atanmışsa dokunma.**
2. Aynı issue için uzak dal var mı bak: `git fetch && git branch -r | grep '/<no>-'`. Başkasının dalıysa dokunma.
3. Kendine ata, sonra issue'yu **tekrar oku**: atananlar listesinde senden başkası da varsa (aynı anda alındı) işi bırak, kendini çıkar, issue'ya yorum yaz.
4. Hemen issue'ya `BAŞLADI: dal <ad>` yorumu yaz ve dalı boş bir commit'le değil ilk gerçek commit'le push et.
5. Ara verirken `DURUM:` yorumu (aşağıda). İşi bırakırsan atamanı kaldır.
Bu kural iki hesabın Claude'u için de aynen geçerlidir; içerik lideri de içerik işlerini issue ile alır.

## "Devam et" (ortak lider)
Kullanıcı yalnız "devam et" / "kaldığın yerden devam et" yazarsa, soru sormadan:
1. `git fetch` ve sana atanmış açık issue'ları listele (ön yüz ve içerik):
   `gh api 'repos/cagriceylan193/High_school_question_creator/issues?state=open&assignee=hhtncr&per_page=100'`
2. **Sana atanmış, açık issue varsa** onu sürdür: issue'daki son "DURUM:" yorumunu oku, dalını (`onyuz/<no>-…`) aç, `git log -5` ile nerede kalındığını gör, kaldığın yerden devam et.
3. **Birden fazlaysa** önce yarım kalanı, sonra en düşük numarayı al. **Hiç yoksa:** atanmamış en düşük numaralı `on-yuz` issue'yu kendine ata ve başla. Başkasına atanmış issue'ya dokunma.
4. **Her ara verişte** (iş bitmeden oturum kapanacaksa, limit dolarsa) issue'ya tek yorum yaz:
   `DURUM: dal <ad>, son commit <hash>, bitti: …, sıradaki: …` ve commit+push et. Bir sonraki "devam et" buradan başlar.
5. İş bitince PR aç (`Closes #<no>`), issue'ya "PR #… hazır" yaz, kullanıcıya kısa durum ver.

## Token tasarrufu (otomatik uygula; kalite düşmez)
Kota kısıtlıdır; aşağıdakiler her oturumda varsayılandır, kullanıcı ayrıca söylemez.
1. **Model dağılımı:** Lider ana oturumdur. Alt ajanlar `model: sonnet` ile çalışır (ajan dosyalarında tanımlı). Sayım, test koşturma, ekran görüntüsü basma gibi mekanik işler için ajan başlatırken `model: haiku` ver. Opus'u alt ajanda kullanma.
2. **Ajan sayısı:** Aynı anda en fazla 2 ajan. Tek cümlelik ya da 1–2 dosyalık küçük işi ajana vermeden lider yapar.
3. **Bir oturum = bir issue.** İş bitince yeni işe aynı uzun konuşmada değil, yeni oturumda geç (uzun konuşmada her tur pahalılaşır). Kullanıcıya günde bir kez yeni oturum açıp "devam et" yazmasını öner.
4. **Kısa okuma:** Dosyanın tamamı yerine ilgili kısmı oku (`grep -n`, `sed -n 'a,bp'`). Büyük dosyaları (`figures.js`, `questions/*.js`, `engine.js`) baştan sona okuma. Aynı dosyayı tekrar okuma.
5. **Testler GitHub'da koşar** (Actions: check, uyum, dogruluk, e2e; push'ta otomatik). Yerelde yalnız ilgili hızlı test, çıktının son satırları (`| tail -3`). Tam paketi yerelde koşma; PR'daki yeşil/kırmızı işarete bak, kırmızıysa yalnız hata veren işin kaydını oku.
6. **Ekran görüntüsü:** Kontrol için `deviceScaleFactor: 1`; aynı görüntüyü iki kez açma. 320/768/1280 px × açık/koyu kontrolü PR'dan önce bir kez.
7. **Geri gönderme turunu azalt:** Ajan raporundan önce şu öz kontrolü yapar ve raporuna "öz kontrol: 6/6" yazar: (1) 320 px'te yatay taşma yok; (2) dokunma hedefi ≥44 px; (3) yeni metin tr/en/de `i18n.js`'te; (4) açık ve koyu temada okunur; (5) klavyeyle kullanılabilir, odak görünür; (6) `check.js` ve `e2e.js` geçti.
8. **Kısa rapor:** Ajan raporu ≤6 satır; lider kullanıcıya ≤8 satır özet verir.
9. **Sık commit:** Ajan her anlamlı adımdan sonra kendi dalına commit+push eder; limit dolarsa iş kaybolmaz ve "devam et" kaldığı yerden başlar.

## Gizlilik
- Depo herkese açıktır: kişisel veri, öğrenci bilgisi, şifre, API anahtarı, e-posta adresi yazılmaz.
