// MATEMATİK · Açık uçlu yazılı soruları (12. sınıf, Maarif): türevle en büyük hacim (kutu problemi) ve aritmetik dizi
// modeli (sıra, basamak, birikim) (#249). Kalıplar AYT'de (grade 11) ve Maarif 12. sınıfta (_mufredat-matematik.js: 12) çıkar.
// Tüm sorular ve metinler bu proje için özgün yazılmıştır; MEB yazılı kitapçıklarından yalnız biçim alınmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-matematik-yazili12.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const add = (t) => QB.add({ subject: "matematik", type: "yazili", grade: 11, ...t });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];

  // =====================================================================================
  // 1) En büyük hacim: L × L kare levhanın köşelerinden x × x kareler kesilip üstü açık kutu yapılır.
  //    V(x) = x (L − 2x)², V′(x) = (L − 2x)(L − 6x) ⇒ x = L / 6, V en büyük = 2L³ / 27
  // =====================================================================================
  add({
    id: "yazili-mat-kutu-optimizasyon", topic: "mat-analiz", level: 3,
    skills: ["model", "hesap", "gerekce"],
    where: ["x0 != L / 6", "x0 < L / 2"],
    parts: [
      { kind: "number", points: 2, unit: "cm³", answer: "x0 * (L - 2 * x0) * (L - 2 * x0)",
        text: L3("Köşelerden kenarı {x0} cm olan kareler kesilirse kutunun hacmi kaç cm³ olur?", "If squares of side {x0} cm are cut from the corners, what is the volume of the box in cm³?", "Werden an den Ecken Quadrate mit der Seite {x0} cm ausgeschnitten, wie groß ist das Volumen der Schachtel in cm³?"),
        partial: [{ points: 1, text: L3("Kutunun taban kenarını {L} − 2 · {x0} = {=L-2*x0} cm olarak bulur.", "Finds the base edge of the box as {L} − 2 · {x0} = {=L-2*x0} cm.", "Bestimmt die Grundkante der Schachtel als {L} − 2 · {x0} = {=L-2*x0} cm.") }],
        solution: L3("Taban {=L-2*x0} × {=L-2*x0}, yükseklik {x0}: V = {x0} · {=L-2*x0}² = {=x0*(L-2*x0)*(L-2*x0)} cm³.", "Base {=L-2*x0} × {=L-2*x0}, height {x0}: V = {x0} · {=L-2*x0}² = {=x0*(L-2*x0)*(L-2*x0)} cm³.", "Grundfläche {=L-2*x0} × {=L-2*x0}, Höhe {x0}: V = {x0} · {=L-2*x0}² = {=x0*(L-2*x0)*(L-2*x0)} cm³.") },
      { kind: "number", points: 3, unit: "cm", answer: "L / 6",
        text: L3("Kesilen karelerin kenarı x olmak üzere hacim V(x) = x({L} − 2x)² olarak yazılır. Hacmi en büyük yapan x değeri kaç cm'dir?", "With x the side of the cut squares, V(x) = x({L} − 2x)². Which value of x, in cm, makes the volume as large as possible?", "Mit x als Seite der ausgeschnittenen Quadrate ist V(x) = x({L} − 2x)². Für welches x in cm ist das Volumen am größten?"),
        partial: [{ points: 1, text: L3("Türevi V′(x) = ({L} − 2x)({L} − 6x) olarak bulur.", "Finds the derivative V′(x) = ({L} − 2x)({L} − 6x).", "Bestimmt die Ableitung V′(x) = ({L} − 2x)({L} − 6x).") },
          { points: 1, text: L3("V′(x) = 0 denkleminin köklerini {=L/6} ve {=L/2} olarak bulur.", "Finds the roots of V′(x) = 0 as {=L/6} and {=L/2}.", "Findet die Nullstellen von V′(x) = 0 als {=L/6} und {=L/2}.") }],
        solution: L3("V′(x) = ({L} − 2x)² − 4x({L} − 2x) = ({L} − 2x)({L} − 6x). x = {=L/2} kutu oluşturmaz; x = {=L/6} cm.", "V′(x) = ({L} − 2x)² − 4x({L} − 2x) = ({L} − 2x)({L} − 6x). x = {=L/2} gives no box; x = {=L/6} cm.", "V′(x) = ({L} − 2x)² − 4x({L} − 2x) = ({L} − 2x)({L} − 6x). x = {=L/2} ergibt keine Schachtel; x = {=L/6} cm.") },
      { kind: "number", points: 2, unit: "cm³", answer: "2 * L * L * L / 27",
        text: L3("Kutunun alabileceği en büyük hacim kaç cm³'tür?", "What is the greatest possible volume of the box, in cm³?", "Wie groß ist das größtmögliche Volumen der Schachtel in cm³?"),
        solution: L3("V({=L/6}) = {=L/6} · ({L} − {=L/3})² = {=L/6} · {=2*L/3}² = {=2*L*L*L/27} cm³.", "V({=L/6}) = {=L/6} · ({L} − {=L/3})² = {=L/6} · {=2*L/3}² = {=2*L*L*L/27} cm³.", "V({=L/6}) = {=L/6} · ({L} − {=L/3})² = {=L/6} · {=2*L/3}² = {=2*L*L*L/27} cm³.") },
      { kind: "text",
        text: L3("Bulduğunuz x değerinde hacmin gerçekten en büyük olduğunu türevin işaretiyle açıklayınız.", "Use the sign of the derivative to explain why the volume really is greatest at the x you found.", "Erkläre mit dem Vorzeichen der Ableitung, warum das Volumen bei dem gefundenen x wirklich am größten ist."),
        model: L3("x, 0 ile {=L/2} arasında olmalıdır. 0 &lt; x &lt; {=L/6} iken iki çarpan da pozitif, V′(x) &gt; 0 ve hacim artar; {=L/6} &lt; x &lt; {=L/2} iken ({L} − 6x) negatif, V′(x) &lt; 0 ve hacim azalır. Türev artıdan eksiye geçtiği için x = {=L/6} yerel ve bu aralıkta mutlak maksimumdur.", "x must lie between 0 and {=L/2}. For 0 &lt; x &lt; {=L/6} both factors are positive, V′(x) &gt; 0 and the volume increases; for {=L/6} &lt; x &lt; {=L/2} the factor ({L} − 6x) is negative, V′(x) &lt; 0 and the volume decreases. Since the derivative changes from positive to negative, x = {=L/6} is a local and, on this interval, absolute maximum.", "x muss zwischen 0 und {=L/2} liegen. Für 0 &lt; x &lt; {=L/6} sind beide Faktoren positiv, V′(x) &gt; 0 und das Volumen wächst; für {=L/6} &lt; x &lt; {=L/2} ist ({L} − 6x) negativ, V′(x) &lt; 0 und das Volumen sinkt. Da die Ableitung von positiv zu negativ wechselt, ist x = {=L/6} ein lokales und auf diesem Intervall absolutes Maximum."),
        rubric: [
          { points: 1, text: L3("x için anlamlı aralığı (0, {=L/2}) belirtir.", "States the meaningful interval (0, {=L/2}) for x.", "Gibt das sinnvolle Intervall (0, {=L/2}) für x an.") },
          { points: 1, text: L3("V′'nin {=L/6} öncesinde pozitif, sonrasında negatif olduğunu gösterir.", "Shows that V′ is positive before {=L/6} and negative after it.", "Zeigt, dass V′ vor {=L/6} positiv und danach negativ ist.") },
          { points: 1, text: L3("İşaret değişiminden maksimum sonucunu çıkarır.", "Concludes a maximum from the sign change.", "Folgert aus dem Vorzeichenwechsel ein Maximum.") },
        ] },
    ],
    scenarios: [
      { vars: { L: { values: [12, 18, 24, 30, 36] }, x0: { min: 1, max: 4 } },
        text: T("Bir kenarı {L} cm olan kare biçimli bir kartonun dört köşesinden eş kareler kesilip kenarlar yukarı katlanarak üstü açık bir kutu yapılacaktır. " + SON[0],
          "Equal squares are cut from the four corners of a square piece of card with side {L} cm, and the sides are folded up to make an open box. " + SON[1],
          "Aus den vier Ecken eines quadratischen Kartons mit der Seitenlänge {L} cm werden gleiche Quadrate ausgeschnitten und die Seiten zu einer offenen Schachtel hochgeklappt. " + SON[2]) },
      { vars: { L: { values: [18, 24, 30, 36] }, x0: { min: 2, max: 5 } },
        text: T("Bir atölyede kenarı {L} cm olan kare biçimli bir sacın köşelerinden eş kareler kesilip kenarlar bükülerek üstü açık bir tepsi yapılıyor. " + SON[0],
          "In a workshop, equal squares are cut from the corners of a square metal sheet with side {L} cm and the edges are bent up to make an open tray. " + SON[1],
          "In einer Werkstatt werden aus den Ecken eines quadratischen Blechs mit der Seitenlänge {L} cm gleiche Quadrate geschnitten und die Ränder zu einem offenen Tablett hochgebogen. " + SON[2]) },
      { vars: { L: { values: [12, 18, 24] }, x0: { min: 1, max: 3 } },
        text: T("Bir öğrenci, kenarı {L} cm olan kare bir kâğıttan köşelerini keserek kalem koymak için üstü açık bir kutu yapmak istiyor. " + SON[0],
          "A student wants to make an open box for pencils from a square sheet of paper with side {L} cm by cutting out its corners. " + SON[1],
          "Ein Schüler möchte aus einem quadratischen Blatt Papier mit der Seitenlänge {L} cm durch Ausschneiden der Ecken eine offene Stiftebox basteln. " + SON[2]) },
      { vars: { L: { values: [24, 30, 36] }, x0: { min: 2, max: 6 } },
        text: T("Bir bahçıvan, kenarı {L} cm olan kare biçimli bir plastik levhadan köşeleri keserek fide yetiştirmek için üstü açık bir saksı kutusu yapacaktır. " + SON[0],
          "A gardener will make an open seedling tray from a square plastic sheet with side {L} cm by cutting out the corners. " + SON[1],
          "Ein Gärtner fertigt aus einer quadratischen Kunststoffplatte mit der Seitenlänge {L} cm durch Ausschneiden der Ecken eine offene Anzuchtschale. " + SON[2]) },
      { vars: { L: { values: [30, 36] }, x0: { min: 3, max: 7 } },
        text: T("Bir ambalaj firması, kenarı {L} cm olan kare mukavvalardan köşeleri keserek hediye kutuları üretiyor ve kutunun hacmini en büyük yapmak istiyor. " + SON[0],
          "A packaging company makes gift boxes by cutting the corners out of square boards with side {L} cm and wants the box to hold as much as possible. " + SON[1],
          "Eine Verpackungsfirma stellt aus quadratischen Pappen mit der Seitenlänge {L} cm durch Ausschneiden der Ecken Geschenkschachteln her und möchte das Volumen möglichst groß machen. " + SON[2]) },
    ],
  });

  // =====================================================================================
  // 2) Aritmetik dizi modeli: ilk terim a, ortak fark d
  // =====================================================================================
  add({
    id: "yazili-mat-dizi-model", topic: "mat-diziler", level: 2,
    skills: ["model", "hesap", "gerekce"],
    where: ["m != k", "(S - a) % d == 0", "(S - a) / d + 1 != k"],
    parts: [
      { kind: "number", points: 2, answer: "a + (k - 1) * d",
        text: L3("{k}. terimi bulunuz.", "Find term number {k}.", "Bestimme das {k}. Glied."),
        partial: [{ points: 1, text: L3("Genel terimi aₙ = {a} + (n − 1) · {d} olarak yazar.", "Writes the general term as aₙ = {a} + (n − 1) · {d}.", "Schreibt das allgemeine Glied als aₙ = {a} + (n − 1) · {d}.") }],
        solution: L3("a<sub>{k}</sub> = {a} + {=k-1} · {d} = {=a+(k-1)*d}.", "a<sub>{k}</sub> = {a} + {=k-1} · {d} = {=a+(k-1)*d}.", "a<sub>{k}</sub> = {a} + {=k-1} · {d} = {=a+(k-1)*d}.") },
      { kind: "number", points: 3, answer: "m * (2 * a + (m - 1) * d) / 2",
        text: L3("İlk {m} terimin toplamı kaçtır?", "What is the sum of the first {m} terms?", "Wie groß ist die Summe der ersten {m} Glieder?"),
        partial: [{ points: 1, text: L3("Toplam formülünü Sₙ = n(a₁ + aₙ)/2 olarak kullanır.", "Uses the sum formula Sₙ = n(a₁ + aₙ)/2.", "Verwendet die Summenformel Sₙ = n(a₁ + aₙ)/2.") },
          { points: 1, text: L3("{m}. terimi {=a+(m-1)*d} olarak bulur.", "Finds term {m} as {=a+(m-1)*d}.", "Findet das {m}. Glied als {=a+(m-1)*d}.") }],
        solution: L3("a<sub>{m}</sub> = {=a+(m-1)*d}; S<sub>{m}</sub> = {m} · ({a} + {=a+(m-1)*d}) / 2 = {=m*(2*a+(m-1)*d)/2}.", "a<sub>{m}</sub> = {=a+(m-1)*d}; S<sub>{m}</sub> = {m} · ({a} + {=a+(m-1)*d}) / 2 = {=m*(2*a+(m-1)*d)/2}.", "a<sub>{m}</sub> = {=a+(m-1)*d}; S<sub>{m}</sub> = {m} · ({a} + {=a+(m-1)*d}) / 2 = {=m*(2*a+(m-1)*d)/2}.") },
      { kind: "number", points: 2, answer: "(S - a) / d + 1",
        text: L3("Kaçıncı terim {S} olur?", "Which term equals {S}?", "Welches Glied ist gleich {S}?"),
        solution: L3("{a} + (n − 1) · {d} = {S} ⇒ n − 1 = {=(S-a)/d} ⇒ n = {=(S-a)/d+1}.", "{a} + (n − 1) · {d} = {S} ⇒ n − 1 = {=(S-a)/d} ⇒ n = {=(S-a)/d+1}.", "{a} + (n − 1) · {d} = {S} ⇒ n − 1 = {=(S-a)/d} ⇒ n = {=(S-a)/d+1}.") },
      { kind: "text",
        text: L3("Bu durumun neden aritmetik dizi ile modellendiğini açıklayınız. Artış her adımda bir önceki değerin belli bir katı olsaydı model nasıl değişirdi?", "Explain why this situation is modelled by an arithmetic sequence. How would the model change if each step increased by a fixed multiple of the previous value?", "Erkläre, warum diese Situation durch eine arithmetische Folge modelliert wird. Wie würde sich das Modell ändern, wenn jeder Schritt um ein festes Vielfaches des vorherigen Werts zunähme?"),
        model: L3("Her adımda değer aynı miktar ({d}) artıyor; ardışık terimlerin farkı sabit olduğu için dizi aritmetiktir ve aₙ = {a} + (n − 1) · {d} biçimindedir. Artış önceki değerin sabit bir katı olsaydı ardışık terimlerin oranı sabit olurdu; bu da geometrik dizi (aₙ = a₁ · rⁿ⁻¹) demektir ve değerler giderek daha hızlı büyürdü.", "Each step adds the same amount ({d}); consecutive terms have a constant difference, so the sequence is arithmetic: aₙ = {a} + (n − 1) · {d}. If each step grew by a fixed multiple of the previous value, consecutive terms would have a constant ratio; that is a geometric sequence (aₙ = a₁ · rⁿ⁻¹), and the values would grow faster and faster.", "Bei jedem Schritt kommt derselbe Betrag ({d}) hinzu; die Differenz aufeinanderfolgender Glieder ist konstant, also ist die Folge arithmetisch: aₙ = {a} + (n − 1) · {d}. Wüchse jeder Schritt um ein festes Vielfaches des vorherigen Werts, wäre der Quotient konstant; das ist eine geometrische Folge (aₙ = a₁ · rⁿ⁻¹), und die Werte wüchsen immer schneller."),
        rubric: [
          { points: 1, text: L3("Ardışık farkın sabit olduğunu belirtir.", "States that the difference between consecutive terms is constant.", "Gibt an, dass die Differenz aufeinanderfolgender Glieder konstant ist.") },
          { points: 1, text: L3("Genel terimi doğru yazar.", "Writes the general term correctly.", "Schreibt das allgemeine Glied richtig auf.") },
          { points: 1, text: L3("Sabit oranın geometrik diziye götürdüğünü açıklar.", "Explains that a constant ratio leads to a geometric sequence.", "Erklärt, dass ein konstanter Quotient zu einer geometrischen Folge führt.") },
        ] },
    ],
    scenarios: [
      { vars: { a: { min: 12, max: 20 }, d: { min: 2, max: 4 }, k: { min: 8, max: 15 }, m: { min: 10, max: 20 }, S: { min: 30, max: 80 } },
        text: T("Bir tiyatro salonunda ilk sırada {a} koltuk vardır ve her sırada bir önceki sıradan {d} koltuk fazla bulunmaktadır. Sıralardaki koltuk sayıları bir dizi oluşturuyor. " + SON[0],
          "In a theatre the first row has {a} seats and each row has {d} more seats than the row in front. The numbers of seats form a sequence. " + SON[1],
          "In einem Theater hat die erste Reihe {a} Sitze, jede weitere Reihe {d} Sitze mehr als die vorige. Die Sitzzahlen bilden eine Folge. " + SON[2]) },
      { vars: { a: { min: 2, max: 5 }, d: { min: 1, max: 2 }, k: { min: 6, max: 12 }, m: { min: 8, max: 16 }, S: { min: 10, max: 30 } },
        text: T("Bir koşucu antrenman programının ilk haftasında günde {a} km koşuyor ve her hafta günlük mesafesini {d} km artırıyor. Haftalık günlük mesafeler bir dizi oluşturuyor. " + SON[0],
          "In the first week of a training plan a runner runs {a} km a day and increases the daily distance by {d} km every week. The daily distances form a sequence. " + SON[1],
          "In der ersten Woche eines Trainingsplans läuft eine Läuferin {a} km pro Tag und steigert die tägliche Strecke jede Woche um {d} km. Die täglichen Strecken bilden eine Folge. " + SON[2]) },
      { vars: { a: { min: 50, max: 150 }, d: { min: 10, max: 30 }, k: { min: 6, max: 12 }, m: { min: 10, max: 15 }, S: { min: 200, max: 500 } },
        text: T("Elif ilk ay kumbarasına {a} TL atıyor ve sonraki her ay bir önceki aydan {d} TL fazla para atıyor. Her ay atılan miktarlar bir dizi oluşturuyor. " + SON[0],
          "Elif puts {a} TL into her piggy bank in the first month and every following month {d} TL more than the month before. The monthly amounts form a sequence. " + SON[1],
          "Elif legt im ersten Monat {a} TL in ihr Sparschwein und jeden folgenden Monat {d} TL mehr als im Vormonat. Die monatlichen Beträge bilden eine Folge. " + SON[2]) },
      { vars: { a: { min: 3, max: 8 }, d: { min: 2, max: 3 }, k: { min: 5, max: 10 }, m: { min: 6, max: 12 }, S: { min: 20, max: 40 } },
        text: T("Bir market çalışanı konserve kutularını üst üste sıralar hâlinde diziyor; en üst sırada {a} kutu var ve her alt sırada bir üstündekinden {d} kutu fazla bulunuyor. Sıralardaki kutu sayıları bir dizi oluşturuyor. " + SON[0],
          "A shop assistant stacks tins in rows; the top row has {a} tins and each row below has {d} more than the row above. The numbers of tins form a sequence. " + SON[1],
          "Ein Verkäufer stapelt Dosen in Reihen; die oberste Reihe hat {a} Dosen, jede Reihe darunter {d} Dosen mehr als die darüber. Die Dosenzahlen bilden eine Folge. " + SON[2]) },
      { vars: { a: { min: 15, max: 20 }, d: { min: 1, max: 2 }, k: { min: 5, max: 12 }, m: { min: 10, max: 20 }, S: { min: 22, max: 40 } },
        text: T("Bir fabrikada yeni bir ürünün üretimine başlanıyor. İlk gün {a} parça üretiliyor ve her gün bir önceki günden {d} parça fazla üretiliyor. Günlük üretim miktarları bir dizi oluşturuyor. " + SON[0],
          "A factory starts making a new product. On the first day {a} pieces are made, and each day {d} more pieces than the day before. The daily amounts form a sequence. " + SON[1],
          "Eine Fabrik beginnt mit einem neuen Produkt. Am ersten Tag werden {a} Stück hergestellt, an jedem weiteren Tag {d} Stück mehr als am Vortag. Die Tagesmengen bilden eine Folge. " + SON[2]) },
    ],
  });
})();
