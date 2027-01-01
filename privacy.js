// Gizlilik ve aydınlatma metni (gizlilik.html). {owner}, {contact}, {months} → config.js
// Bu metin sitenin gerçekte topladığı verilere göre yazılmıştır; site değişirse güncelleyin.
globalThis.QB_PRIVACY = {
  updated: "2027-01-01",
  tr: {
    title: "Gizlilik ve aydınlatma metni",
    ownerFallback: "Bu siteyi yayınlayan öğretmen",
    contactFallback: "iletişim bilgisi henüz eklenmedi",
    updatedLabel: "Son güncelleme",
    body: `
<h2>Kısaca</h2>
<p>Siteyi hesap açmadan veya <b>e-postasız hesapla</b> kullanırsan hiçbir bilgin bir sunucuya gönderilmez; her şey kendi tarayıcında kalır. Sadece <b>e-posta ile hesap</b> açarsan aşağıdaki veriler Google Firebase'de saklanır. Reklam, analiz veya izleme çerezi kullanılmaz.</p>

<p data-needs="finder">Ayrı bir bölüm olan <a href="#ogretmen-bul">“Öğretmen bul” formunu</a> yalnız veliler doldurur; o bilgiler bize gönderilir.</p>

<h2>Veri sorumlusu</h2>
<p>{owner}. İletişim: {contact}.</p>

<h2>E-posta ile hesap açarsan hangi veriler işlenir?</h2>
<ul>
  <li>Ad soyad ve (isteğe bağlı) sınıf/şube,</li>
  <li>e-posta adresi,</li>
  <li>şifre (Firebase tarafından tek yönlü şifrelenmiş olarak saklanır; site yöneticisi dahil kimse göremez),</li>
  <li>çözdüğün sınavların kayıtları: tarih, sınav kodu, soru kalıplarının kimlikleri, verdiğin cevaplar ve puanın.</li>
</ul>
<p>Bunların dışında veri toplanmaz.</p>

<h2>Amaç</h2>
<p>Hesabına her cihazdan girebilmen ve çözdüğün sınavları sonradan görebilmen. Veriler başka bir amaçla kullanılmaz, kimseyle paylaşılmaz ve satılmaz.</p>

<h2>Nerede saklanır? (Yurt dışına aktarım)</h2>
<p>Veriler Google LLC'nin Firebase hizmetinde saklanır. Sınav kayıtların Avrupa'daki (Almanya) sunucularda tutulur; giriş bilgilerin (e-posta ve şifre) Google'ın küresel altyapısında, ABD dahil yurt dışında işlenebilir. Bu nedenle kayıt olurken bu aktarıma açık rızan istenir.</p>

<h2>Hukuki sebep</h2>
<p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında açık rızan. Rızanı istediğin zaman hesabını silerek geri alabilirsin.</p>

<h2>Ne kadar süre saklanır?</h2>
<p>Hesabını silene kadar. <b>Hesabım → Hesabı sil</b> ile hesabın ve tüm sınav kayıtların kalıcı olarak silinir. Tek tek sınavları da silebilirsin.</p>

<h2>18 yaşından küçüksen</h2>
<p>E-posta ile hesap açmadan önce velinle konuş. İstersen e-postasız hesabı kullanabilirsin; o durumda hiçbir veri sunucuya gitmez.</p>

<h2>Hakların</h2>
<p>KVKK'nın 11. maddesi uyarınca verilerinin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini veya silinmesini isteme ve diğer haklarını kullanmak için veri sorumlusuna başvurabilirsin. Verilerinin silinmesi için Hesabım sayfasındaki “Hesabı sil” düğmesini de kullanabilirsin.</p>

<section data-needs="assistant"><h2>Yapay zekâ asistanı</h2>
<p>Asistanı yalnızca e-posta ile giriş yapan öğrenciler kullanabilir. “Yardım iste”ye yazdığın mesajlar, ilgili sorunun metni ve şekli, cevap üretilmesi için ara sunucumuz (Cloudflare) üzerinden Anthropic'in Claude yapay zekâ hizmetine (ABD) gönderilir. Kötüye kullanımı önlemek için hesabına ait anonim bir kimlik kodu da gönderilir; adın ve e-postan gönderilmez. Bu sohbetler sitede saklanmaz. Anthropic, ticari kullanım koşulları gereği API üzerinden gelen verileri modellerini eğitmek için kullanmaz. Asistana adını veya kişisel bilgilerini yazma.</p></section>

<section data-needs="feedback"><h2>Beta geri bildirimi</h2>
<p>“Geri bildirim” panelinden gönderdiğin puan, yorum ve isteğe bağlı takma ad, bağlam bilgisiyle (sayfa, sınıf, konu, dil, tema; sınav sayfasında sınav kodu ve soru numarası) birlikte <b>Google Formlar</b>'da saklanır. Geri bildirim için ad veya e-posta istenmez, IP adresi kaydedilmez; yorumuna kişisel bilgi yazmamanı rica ederiz.</p></section>

<section data-needs="finderContact" id="ogretmen-iletisim"><h2>“Öğretmen bul” sayfasından bize yazarsanız (veliler için)</h2>
<p>Site bu sayfada hiçbir bilginizi kaydetmez; düğme WhatsApp'ı açar, mesajı siz gönderirsiniz.</p>
<p><b>Hangi bilgiler?</b> Mesajınızda yazdıklarınız, telefon numaranız ve WhatsApp'ta görünen adınız ile profil bilgileriniz. Çocuğunuzun adını, kimlik numarasını ve sağlık bilgilerini yazmayın.</p>
<p><b>Amaç ve hukuki sebep:</b> Size cevap vermek ve uygun bir öğretmen bulmanıza yardımcı olmak. Bilgileriniz, isteğiniz üzerine yapılacak ders görüşmesi için gerekli olduğu ölçüde işlenir (KVKK madde 5/2-c). Reklam için kullanılmaz ve satılmaz.</p>
<p><b>Kimler görür?</b> Yalnız veri sorumlusu. Bilgileriniz bir öğretmene, size hangi bilginin kime verileceği sorulup açık rızanız alınmadan verilmez.</p>
<p><b>Nerede saklanır?</b> Veri sorumlusunun WhatsApp hesabında. Mesajlar WhatsApp (Meta) altyapısından geçer; bilgileriniz bu nedenle yurt dışındaki sunuculara aktarılabilir. Bunu istemiyorsanız WhatsApp'tan yazmayın. WhatsApp'ın kendi işlediği veriler için WhatsApp'ın gizlilik politikası geçerlidir.</p>
<p><b>Ne kadar süre?</b> İşiniz bitince, en geç {months} ay içinde silinir. Daha önce silinmesini istemek ya da KVKK'nın 11. maddesindeki haklarınızı kullanmak için yazın: {contact}.</p></section>

<section data-needs="finder" id="ogretmen-bul"><h2>“Öğretmen bul” formu (veliler için)</h2>
<p><b>Hangi bilgiler?</b> Adınız soyadınız, telefonunuz, istediğiniz ders, sınıf, ders şekli; yazdıysanız şehir, bütçe ve notunuz; verdiğiniz onaylar ve gönderme zamanı. Çocuğunuzun adı istenmez; nota çocuğunuzun adını ya da sağlık bilgisi yazmayın. Sizinle görüştükten sonra isteğinize kısa bir not ve durum bilgisi (arandı, eşleşti gibi) ekleyebiliriz.</p>
<p><b>Amaç:</b> Sizi arayıp isteğinize uygun bir öğretmen bulmak. Bilgiler reklam için kullanılmaz ve satılmaz.</p>
<p><b>Kimler görür?</b> Listeyi yalnız veri sorumlusu görür. Uygun bir öğretmen bulunursa, onayınıza dayanarak iletişim ve ders bilgileriniz o öğretmenle paylaşılır.</p>
<p><b>Nerede saklanır?</b> Google Firebase'in Almanya'daki sunucularında. Bu, yurt dışına aktarım sayılır ve formda ayrıca onayınız istenir.</p>
<p><b>Hukuki sebep:</b> KVKK kapsamında açık rızanız. Formu yalnız 18 yaşından büyük veli ya da yasal temsilci doldurabilir.</p>
<p><b>Ne kadar süre?</b> En geç {months} ay içinde silinir. Daha önce silinmesini istemek, bilgilerinize erişmek ya da onayınızı geri almak için veri sorumlusuna yazın: {contact}.</p></section>

<h2>Bu cihazda saklananlar</h2>
<p>Seçtiğin dil, son yazdığın ad, e-postasız hesaplar ve oturum bilgisi tarayıcının yerel depolamasında tutulur. Tarayıcı verilerini silerek bunları kaldırabilirsin.</p>
`,
  },
  en: {
    title: "Privacy notice",
    ownerFallback: "The teacher who publishes this site",
    contactFallback: "contact details not added yet",
    updatedLabel: "Last updated",
    body: `
<h2>In short</h2>
<p>If you use the site without an account or with an <b>account without email</b>, nothing is sent to a server; everything stays in your own browser. Only if you create an <b>email account</b> is the data below stored in Google Firebase. No advertising, analytics or tracking cookies are used.</p>

<p data-needs="finder">The separate <a href="#ogretmen-bul">“Find a teacher” form</a> is for parents only; that information is sent to us.</p>

<h2>Data controller</h2>
<p>{owner}. Contact: {contact}.</p>

<h2>What data is processed if you create an email account?</h2>
<ul>
  <li>Your name and (optionally) your class,</li>
  <li>your email address,</li>
  <li>your password (stored one-way encrypted by Firebase; nobody, including the site administrator, can see it),</li>
  <li>records of the exams you solve: date, exam code, question pattern IDs, your answers and your score.</li>
</ul>
<p>No other data is collected.</p>

<h2>Purpose</h2>
<p>So that you can sign in from any device and see the exams you have solved. The data is not used for anything else, not shared and not sold.</p>

<h2>Where is it stored? (Transfer abroad)</h2>
<p>The data is stored in Firebase, a service of Google LLC. Your exam records are kept on servers in Europe (Germany); your sign-in data (email and password) may be processed on Google's global infrastructure, including in the USA. That's why your explicit consent to this transfer is requested when you sign up.</p>

<h2>Legal basis</h2>
<p>Your explicit consent under the Turkish Personal Data Protection Law (KVKK, No. 6698). You can withdraw it at any time by deleting your account.</p>

<h2>How long is it kept?</h2>
<p>Until you delete your account. <b>My account → Delete account</b> permanently deletes your account and all exam records. You can also delete individual exams.</p>

<h2>If you are under 18</h2>
<p>Talk to a parent before creating an email account. You can use the account without email instead; then no data is sent to a server.</p>

<h2>Your rights</h2>
<p>Under Article 11 of the KVKK you can ask the data controller whether your data is processed, request information, and ask for it to be corrected or deleted. You can also delete your data yourself with “Delete account” on the My account page.</p>

<section data-needs="assistant"><h2>AI assistant</h2>
<p>Only students signed in with email can use the assistant. The messages you write under “Ask for help”, together with the text and diagram of the question, are sent through our relay server (Cloudflare) to Anthropic's Claude AI service (USA) to generate a reply. An anonymous ID code of your account is also sent to prevent misuse; your name and email are not sent. These chats are not stored by the site. Under its commercial terms, Anthropic does not use data received through its API to train its models. Don't write your name or other personal information to the assistant.</p></section>

<section data-needs="feedback"><h2>Beta feedback</h2>
<p>The rating, comment and optional nickname you send from the “Feedback” panel are stored in <b>Google Forms</b> together with context (page, grade, topic, language, theme; on the test page the test code and question number). Feedback does not ask for your name or email and no IP address is recorded; please do not write personal details in your comment.</p></section>

<section data-needs="finderContact" id="ogretmen-iletisim"><h2>If you write to us from the “Find a teacher” page (for parents)</h2>
<p>The site does not store any of your information on this page; the button opens WhatsApp and you send the message yourself.</p>
<p><b>Which information?</b> What you write in your message, your phone number, and the name and profile details visible on WhatsApp. Please do not include your child's name, ID number or health information.</p>
<p><b>Purpose and legal basis:</b> To reply to you and help you find a suitable teacher. Your information is processed only as far as needed to arrange lessons at your request (KVKK Article 5/2-c). It is not used for advertising and not sold.</p>
<p><b>Who sees it?</b> Only the data controller. Your information is not given to a teacher unless you are told what would be shared with whom and give your explicit consent.</p>
<p><b>Where is it stored?</b> In the data controller's WhatsApp account. Messages pass through WhatsApp's (Meta's) infrastructure, so your information may be transferred to servers abroad. If you do not want this, please do not write on WhatsApp. WhatsApp's own privacy policy applies to the data WhatsApp itself processes.</p>
<p><b>How long?</b> It is deleted once your request is settled, within {months} months at the latest. To have it deleted earlier or to use your rights under Article 11 of the KVKK, write to: {contact}.</p></section>

<section data-needs="finder" id="ogretmen-bul"><h2>“Find a teacher” form (for parents)</h2>
<p><b>Which information?</b> Your full name, phone number, the subject, grade and lesson type you want; city, budget and note if you enter them; the consents you give and the time of sending. We do not ask for your child's name; please do not write your child's name or health information in the note. After talking to you we may add a short note and a status (such as called or matched) to your request.</p>
<p><b>Purpose:</b> To phone you and find a teacher who suits your request. The information is not used for advertising and not sold.</p>
<p><b>Who sees it?</b> Only the data controller sees the list. If a suitable teacher is found, your contact and lesson details are shared with that teacher, based on your consent.</p>
<p><b>Where is it stored?</b> On Google Firebase servers in Germany. This counts as a transfer abroad, and the form asks for your consent to it separately.</p>
<p><b>Legal basis:</b> Your explicit consent under the KVKK. Only a parent or legal guardian over 18 may fill in the form.</p>
<p><b>How long?</b> It is deleted within {months} months at the latest. To have it deleted earlier, to access your information or to withdraw your consent, contact the data controller: {contact}.</p></section>

<h2>Stored on this device</h2>
<p>Your chosen language, the last name you typed, accounts without email and sign-in state are kept in your browser's local storage. Clearing your browser data removes them.</p>
`,
  },
  de: {
    title: "Datenschutzhinweise",
    ownerFallback: "Die Lehrkraft, die diese Seite veröffentlicht",
    contactFallback: "Kontaktdaten noch nicht eingetragen",
    updatedLabel: "Zuletzt aktualisiert",
    body: `
<h2>Kurz gesagt</h2>
<p>Wenn du die Seite ohne Konto oder mit einem <b>Konto ohne E-Mail</b> nutzt, wird nichts an einen Server geschickt; alles bleibt in deinem eigenen Browser. Nur wenn du ein <b>E-Mail-Konto</b> anlegst, werden die unten genannten Daten bei Google Firebase gespeichert. Es werden keine Werbe-, Analyse- oder Tracking-Cookies verwendet.</p>

<p data-needs="finder">Das gesonderte <a href="#ogretmen-bul">Formular „Lehrkraft finden“</a> ist nur für Eltern; diese Angaben werden an uns gesendet.</p>

<h2>Verantwortlicher</h2>
<p>{owner}. Kontakt: {contact}.</p>

<h2>Welche Daten werden bei einem E-Mail-Konto verarbeitet?</h2>
<ul>
  <li>Name und (optional) Klasse,</li>
  <li>E-Mail-Adresse,</li>
  <li>Passwort (von Firebase nur als Einweg-Hash gespeichert; niemand, auch nicht die Seitenbetreiber, kann es sehen),</li>
  <li>Aufzeichnungen deiner gelösten Prüfungen: Datum, Prüfungscode, Kennungen der Aufgabenvorlagen, deine Antworten und dein Ergebnis.</li>
</ul>
<p>Darüber hinaus werden keine Daten erhoben.</p>

<h2>Zweck</h2>
<p>Damit du dich auf jedem Gerät anmelden und deine gelösten Prüfungen später ansehen kannst. Die Daten werden für nichts anderes verwendet, nicht weitergegeben und nicht verkauft.</p>

<h2>Wo werden sie gespeichert? (Übermittlung ins Ausland)</h2>
<p>Die Daten werden bei Firebase, einem Dienst der Google LLC, gespeichert. Deine Prüfungsdaten liegen auf Servern in Europa (Deutschland); deine Anmeldedaten (E-Mail und Passwort) können in Googles weltweiter Infrastruktur, auch in den USA, verarbeitet werden. Deshalb wird bei der Registrierung deine ausdrückliche Einwilligung zu dieser Übermittlung eingeholt.</p>

<h2>Rechtsgrundlage</h2>
<p>Deine ausdrückliche Einwilligung nach dem türkischen Datenschutzgesetz (KVKK, Nr. 6698). Du kannst sie jederzeit widerrufen, indem du dein Konto löschst.</p>

<h2>Wie lange werden sie gespeichert?</h2>
<p>Bis du dein Konto löschst. Mit <b>Mein Konto → Konto löschen</b> werden dein Konto und alle Prüfungsdaten endgültig gelöscht. Du kannst auch einzelne Prüfungen löschen.</p>

<h2>Wenn du unter 18 bist</h2>
<p>Sprich vor der Registrierung mit deinen Eltern. Du kannst stattdessen das Konto ohne E-Mail nutzen; dann werden keine Daten an einen Server geschickt.</p>

<h2>Deine Rechte</h2>
<p>Nach Artikel 11 KVKK kannst du beim Verantwortlichen erfragen, ob deine Daten verarbeitet werden, Auskunft verlangen und die Berichtigung oder Löschung beantragen. Du kannst deine Daten auch selbst mit „Konto löschen“ auf der Seite „Mein Konto“ löschen.</p>

<section data-needs="assistant"><h2>KI-Assistent</h2>
<p>Den Assistenten können nur mit E-Mail angemeldete Schüler nutzen. Was du unter „Hilfe holen“ schreibst, wird zusammen mit Text und Abbildung der Aufgabe über unseren Vermittlungsserver (Cloudflare) an den KI-Dienst Claude von Anthropic (USA) geschickt, um eine Antwort zu erzeugen. Zur Missbrauchsvermeidung wird außerdem eine anonyme Kennung deines Kontos übermittelt; Name und E-Mail werden nicht übermittelt. Die Unterhaltungen werden von der Seite nicht gespeichert. Nach seinen gewerblichen Nutzungsbedingungen verwendet Anthropic über die API erhaltene Daten nicht zum Training seiner Modelle. Schreib dem Assistenten nicht deinen Namen oder andere persönliche Daten.</p></section>

<section data-needs="feedback"><h2>Beta-Feedback</h2>
<p>Bewertung, Kommentar und freiwilliger Spitzname aus dem „Feedback“-Fenster werden zusammen mit dem Kontext (Seite, Klasse, Thema, Sprache, Farbschema; auf der Testseite Testcode und Fragennummer) in <b>Google Formulare</b> gespeichert. Für Feedback werden weder Name noch E-Mail abgefragt und keine IP-Adresse gespeichert; bitte schreib keine persönlichen Daten in deinen Kommentar.</p></section>

<section data-needs="finderContact" id="ogretmen-iletisim"><h2>Wenn Sie uns über die Seite „Lehrkraft finden“ schreiben (für Eltern)</h2>
<p>Die Website speichert auf dieser Seite keine Ihrer Angaben; die Schaltfläche öffnet WhatsApp, und Sie senden die Nachricht selbst ab.</p>
<p><b>Welche Angaben?</b> Der Inhalt Ihrer Nachricht, Ihre Telefonnummer sowie Ihr bei WhatsApp sichtbarer Name und Ihre Profilangaben. Bitte nennen Sie weder den Namen Ihres Kindes noch Ausweisnummer oder Gesundheitsangaben.</p>
<p><b>Zweck und Rechtsgrundlage:</b> Ihnen zu antworten und bei der Suche nach einer passenden Lehrkraft zu helfen. Ihre Angaben werden nur verarbeitet, soweit es für die von Ihnen gewünschte Unterrichtsvereinbarung nötig ist (KVKK Artikel 5/2-c). Sie werden nicht für Werbung verwendet und nicht verkauft.</p>
<p><b>Wer sieht sie?</b> Nur der Verantwortliche. An eine Lehrkraft werden Ihre Angaben erst weitergegeben, wenn Sie erfahren haben, was an wen geht, und ausdrücklich eingewilligt haben.</p>
<p><b>Wo werden sie gespeichert?</b> Im WhatsApp-Konto des Verantwortlichen. Nachrichten laufen über die Infrastruktur von WhatsApp (Meta); Ihre Angaben können daher an Server im Ausland übermittelt werden. Wenn Sie das nicht möchten, schreiben Sie bitte nicht über WhatsApp. Für die von WhatsApp selbst verarbeiteten Daten gilt die Datenschutzrichtlinie von WhatsApp.</p>
<p><b>Wie lange?</b> Sie werden nach Erledigung, spätestens nach {months} Monaten gelöscht. Für eine frühere Löschung oder Ihre Rechte nach Artikel 11 KVKK schreiben Sie an: {contact}.</p></section>

<section data-needs="finder" id="ogretmen-bul"><h2>Formular „Lehrkraft finden“ (für Eltern)</h2>
<p><b>Welche Angaben?</b> Ihr Vor- und Nachname, Ihre Telefonnummer, gewünschtes Fach, Klasse und Unterrichtsform; falls angegeben Stadt, Budget und Notiz; Ihre Einwilligungen und der Zeitpunkt des Absendens. Der Name Ihres Kindes wird nicht abgefragt; bitte tragen Sie in die Notiz weder den Namen Ihres Kindes noch Gesundheitsangaben ein. Nach dem Gespräch mit Ihnen können wir Ihrer Anfrage eine kurze Notiz und einen Status (etwa angerufen oder vermittelt) hinzufügen.</p>
<p><b>Zweck:</b> Sie anzurufen und eine passende Lehrkraft zu finden. Die Angaben werden nicht für Werbung verwendet und nicht verkauft.</p>
<p><b>Wer sieht sie?</b> Nur der Verantwortliche sieht die Liste. Wird eine passende Lehrkraft gefunden, werden Ihre Kontakt- und Unterrichtsangaben aufgrund Ihrer Einwilligung an diese Lehrkraft weitergegeben.</p>
<p><b>Wo werden sie gespeichert?</b> Auf Servern von Google Firebase in Deutschland. Das gilt als Übermittlung ins Ausland; im Formular wird dafür gesondert Ihre Einwilligung eingeholt.</p>
<p><b>Rechtsgrundlage:</b> Ihre ausdrückliche Einwilligung nach dem KVKK. Nur ein Elternteil oder eine gesetzliche Vertretung über 18 darf das Formular ausfüllen.</p>
<p><b>Wie lange?</b> Sie werden spätestens nach {months} Monaten gelöscht. Für eine frühere Löschung, Auskunft oder den Widerruf Ihrer Einwilligung wenden Sie sich an den Verantwortlichen: {contact}.</p></section>

<h2>Auf diesem Gerät gespeichert</h2>
<p>Deine Sprachwahl, der zuletzt eingegebene Name, Konten ohne E-Mail und der Anmeldestatus liegen im lokalen Speicher deines Browsers. Wenn du die Browserdaten löschst, werden sie entfernt.</p>
`,
  },
};
