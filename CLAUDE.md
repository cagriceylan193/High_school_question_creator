# Soru Üreteci — proje kuralları (Claude Code)

Bu dosya, depoyu Claude Code ile açan her oturuma otomatik yüklenir. Depoda iki kişi çalışır; amaç aynı işi iki kez yapmamak (token israfı yok).

## Alan bölümü
- **İçerik** (etiket `icerik`): `questions/`, `figures.js`, `engine.js`, `tools/`, müfredat ve soru kalıpları. Repo sahibinin ajanları çalışır.
- **Ön yüz** (etiket `on-yuz`): `*.html`, `style.css`, `app.js`, `ui.js`, `home.js`, `teacher.js`, `hesap.js`, `account.js`, `ders.js`, `pad.js`, `pdf.js`, `i18n.js`, `faq.js`, `feedback.js`, `assistant.js`, `cloud.js`, `privacy.js`, `assets/`, `fonts/`.
- Diğer alanın dosyasına dokunmak gerekirse önce ilgili issue'ya yorum yaz ve cevap bekle.

## Lider (ana oturum) çalışma kuralları
1. **İş listesi GitHub Issues'tır** (kurallar: issue #1). Başlamadan önce açık issue'lara bak:
   `gh api 'repos/cagriceylan193/High_school_question_creator/issues?state=open&per_page=100'`
2. **Yalnız kendi alanının issue'larını al.** Atanmamış bir issue'yu kendine ata, sonra başla. Başkasına atanmış işe dokunma.
3. Yeni iş fikri → önce issue aç, sonra başla.
4. **Dal:** `onyuz/<issue-no>-kisa-ad` (içerik: `gelistirme/<issue-no>-kisa-ad`). Güne `git fetch && git merge origin/main` ile başla.
5. **`main` canlı sitedir.** Asla doğrudan push etme, zorla push yok. Değişiklik yalnız PR ile girer; PR açıklamasında `Closes #<no>`. PR'ı diğer kişi onaylar.
6. **İş dağıtımı:** ön yüz işini `on-yuz-gelistirici` (Elif) ajanına, inceleme ve testi `test-kalite` (Kerem) ajanına ver. Aynı anda en fazla 2 ajan. Lider işi tanımlar, sonucu denetler, eksikse geri gönderir.
7. **PR'dan önce:** `node tools/check.js` ve `node tools/e2e.js` geçer; yeni metinler `i18n.js`'te tr/en/de; açık ve koyu temada, 320/768/1280 px'te ekran görüntüsüyle bakılmış.

## Gizlilik
- Depo herkese açıktır: kişisel veri, öğrenci bilgisi, şifre, API anahtarı, e-posta adresi yazılmaz.
