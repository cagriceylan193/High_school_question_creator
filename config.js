// Genel ayarlar. İhtiyaca göre değiştirebilirsiniz.
globalThis.QB_CONFIG = {
  // Desteklenen diller. Her şablonun her dilde metni olmalı.
  languages: ["tr", "en", "de"],
  // Sitede kullanılan dersler. Boş liste [] = tüm dersler.
  // Diğer dersleri açmak için ekleyin: ["fizik", "matematik", "kimya"]
  activeSubjects: ["fizik", "matematik"],
  // Sayfa ilk açıldığında seçili dil.
  defaultLanguage: "tr",
  // Öğrenci sayfasında önceden yazılı gelen sınav kodu.
  defaultExamCode: "DENEME-1",
  // Varsayılan soru sayısı.
  defaultCount: 10,
  // Şablonda 'type' yazılmazsa: "mc" = çoktan seçmeli, "open" = açık uçlu.
  defaultType: "mc",
  // Çoktan seçmeli sorularda şık sayısı (A–E için 5).
  choiceCount: 5,
  // Öğrenci "Kontrol et" dediğinde yanlış sorularda doğru cevap gösterilsin mi?
  showCorrectAfterCheck: true,

  // E-posta ile giriş ve bulutta sınav geçmişi (Firebase).
  // Bu bilgiler gizli değildir; verileri Firestore kuralları korur (firebase/firestore.rules).
  // Analytics bilerek eklenmemiştir: site öğrencileri izlemez.
  firebase: {
    apiKey: "AIzaSyBPlAm-zlrecOO-N_nK_yWJ8E84K9k97u0",
    authDomain: "soru-ureteci.firebaseapp.com",
    projectId: "soru-ureteci",
    storageBucket: "soru-ureteci.firebasestorage.app",
    messagingSenderId: "103963102137",
    appId: "1:103963102137:web:a0e92c7f04a4c9edbb4468",
  },

  // Yapay zekâ asistanı: worker/ klasöründeki ara sunucunun adresi
  // (ör. "https://soru-ureteci-asistan.ADINIZ.workers.dev"). Boşsa asistan görünmez.
  assistant: {
    endpoint: "",
    maxQuestionsPerItem: 8, // bir soru için öğrencinin sorabileceği en fazla mesaj
  },

  // Özel ders buluşturma (ders.html). Üniversite öğrencisi eğitmenler platforma ücret ödemez;
  // diğer eğitmenler aylık üyelik ücreti öder. Ücreti siz belirleyin (TL); null = "belirlenecek".
  // live: false iken sayfa örnek ilanlarla tanıtım modunda çalışır, hiçbir veri toplamaz.
  // showInMenu: false iken (ve live: false iken) "Özel Ders" menüde görünmez; sayfa yalnızca
  // doğrudan adresle (ders.html) açılır. Tanıtımı menüde göstermek için true yapın.
  tutoring: {
    live: false,
    showInMenu: false,
    memberFeeMonthly: null,
    currency: "TL",
  },

  // "Öğretmen bul" (ogretmen-bul.html). live: true olsa bile gereken bilgiler boşsa bölüm kapalı
  // kalır ve menüde görünmez ("contact": privacyOwner + whatsapp; "form": privacyOwner + privacyContact).
  // mode: "contact" = WhatsApp düğmesi; veli hazır mesajı düzenleyip kendisi gönderir, site veri kaydetmez.
  //       "form"    = veli formu; istekler Firestore'a yazılır, istekler.html'de yalnız yöneticiye görünür.
  //                   Açmadan önce README → "Öğretmen bul" adımları (kurallar, yurt dışı aktarım) tamamlanmalı.
  // whatsapp: ülke koduyla numara, ör. "+90 5xx xxx xx xx" (sitede ve depoda herkese açık olur).
  //   +90 500 000 00 00 ÖRNEKTİR: bu değer durdukça live: true olsa bile bölüm kapalı kalır. Gerçek numara yalnız buraya yazılır.
  // showNotice: form sonradan kapatılırsa, kayıtlar silinene dek true yapın; gizlilik metnindeki bölüm görünür kalır.
  // keepMonths: velinin bilgilerinin en uzun saklanma süresi (gizlilik metninde yazar; silmeyi siz yaparsınız).
  teacherFinder: { live: false, mode: "contact", whatsapp: "+90 500 000 00 00", showNotice: false, keepMonths: 6 },

  // Beta geri bildirimi (feedback.js). Google Form'un "formResponse" adresi ve 4 kısa yanıt
  // sorusunun entry.NNN alan adları (README → "Beta geri bildirimi"). formAction boşken
  // "Geri bildirim" düğmesi ve "Bu sınav nasıldı?" bağlantısı görünmez; "Beta" etiketi görünür.
  // Örnek: formAction: "https://docs.google.com/forms/d/e/<ID>/formResponse"
  feedback: {
    formAction: "",
    fields: { puan: "", yorum: "", ad: "", baglam: "" },
  },

  // Aydınlatma metninde (gizlilik.html) görünen veri sorumlusu ve iletişim.
  // Okulda kullanmadan önce kendi adınızı/okulunuzu ve bir iletişim adresi yazın.
  privacyOwner: "",
  privacyContact: "",
};
