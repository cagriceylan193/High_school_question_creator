// MATEMATİK · 11. sınıf (Maarif MAT.11 Veriden olasılığa): iki yönlü tablodan koşullu olasılık (tablo şekilli),
// bağımsız olaylar, ağaç şemasıyla ters koşullu olasılık (şekilli) (#249). Kalıplar AYT'de (grade 11) ve Maarif 11. sınıfta
// (_mufredat-matematik.js: 11) çıkar. Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-olasilik.js tablodaki kişileri ve olası tüm durumları tek tek
// listeleyip sayarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları ----------
  // 2 × 2 tablo + toplamlar: satırlar r1, r2; sütunlar c1, c2
  const tablo = (f, v, o) => {
    const s = f.svg(330, 112), T2 = t3(f, "Toplam", "Total", "Summe");
    const rows = [["", o.sut[0], o.sut[1], T2], [o.sat[0], f.n(v.a), f.n(v.b), f.n(v.a + v.b)], [o.sat[1], f.n(v.c), f.n(v.d), f.n(v.c + v.d)], [T2, f.n(v.a + v.c), f.n(v.b + v.d), f.n(v.a + v.b + v.c + v.d)]];
    s.add(f.table(8, 4, [104, 72, 72, 66], 26, rows));
    return s;
  };
  const agac = (f, o) => {
    const s = f.svg(330, 200), R = [24, 100], A1 = [[120, 48], [120, 152]], U = [[[220, 20], [220, 76]], [[220, 124], [220, 180]]];
    s.add(f.circle(R[0], R[1], 3));
    A1.forEach((p, i) => {
      const g = o.gen || 14;
      s.add(f.line(R[0], R[1], p[0] - g, p[1]), f.text(p[0], p[1], o.ad1[i], { size: 13 }));
      s.add(f.text((R[0] + p[0]) / 2 - 6, (R[1] + p[1]) / 2 + (i ? 14 : -8), o.p1[i], { size: 12, halo: true }));
      U[i].forEach((q, j) => {
        s.add(f.line(p[0] + g, p[1], q[0] - 14, q[1], (o.vurgu || []).some((w) => w[0] === i && w[1] === j) ? "acc" : "ln"), f.text(q[0], q[1], o.ad2[j], { size: 13 }));
        s.add(f.text((p[0] + q[0]) / 2 + 2, (p[1] + q[1]) / 2 + (j ? 13 : -7), o.p2[i][j], { size: 12, halo: true }));
      });
    });
    return s;
  };
  const yuzde = (p) => "%" + p;

  const SEKIL = {
    "mat-11-kosullu-tablo": [
      (v, f) => tablo(f, v, { sat: [t3(f, "Kız", "Girls", "Mädchen"), t3(f, "Erkek", "Boys", "Jungen")], sut: [t3(f, "Gözlüklü", "Glasses", "Brille"), t3(f, "Gözlüksüz", "No glasses", "Ohne")] }),
      (v, f) => tablo(f, v, { sat: [t3(f, "Bisiklet", "Cycles", "Fahrrad"), t3(f, "Yürüyerek", "Walks", "Zu Fuß")], sut: [t3(f, "9. sınıf", "Grade 9", "Klasse 9"), t3(f, "10. sınıf", "Grade 10", "Klasse 10")] }),
      (v, f) => tablo(f, v, { sat: [t3(f, "Sabah", "Morning", "Morgens"), t3(f, "Akşam", "Evening", "Abends")], sut: [t3(f, "Kahve", "Coffee", "Kaffee"), t3(f, "Çay", "Tea", "Tee")] }),
      (v, f) => tablo(f, v, { sat: [t3(f, "Hatalı", "Faulty", "Defekt"), t3(f, "Sağlam", "Sound", "Intakt")], sut: [t3(f, "A makinesi", "Machine A", "Maschine A"), t3(f, "B makinesi", "Machine B", "Maschine B")] }),
      (v, f) => tablo(f, v, { sat: [t3(f, "Geçti", "Passed", "Bestanden"), t3(f, "Kaldı", "Failed", "Nicht best.")], sut: [t3(f, "Kursa gitti", "Took course", "Mit Kurs"), t3(f, "Gitmedi", "No course", "Ohne Kurs")] }),
    ],
    "mat-11-ters-kosullu": [
      (v, f) => agac(f, { ad1: ["A", "B"], ad2: [t3(f, "H", "D", "D"), t3(f, "S", "S", "I")], p1: [yuzde(v.p), yuzde(100 - v.p)], p2: [[yuzde(v.h1), yuzde(100 - v.h1)], [yuzde(v.h2), yuzde(100 - v.h2)]], vurgu: [[0, 0], [1, 0]] }),
      (v, f) => agac(f, { ad1: ["A", "B"], ad2: [t3(f, "H", "D", "D"), t3(f, "S", "S", "I")], p1: [yuzde(v.p), yuzde(100 - v.p)], p2: [[yuzde(v.h1), yuzde(100 - v.h1)], [yuzde(v.h2), yuzde(100 - v.h2)]], vurgu: [[0, 1], [1, 1]] }),
      (v, f) => agac(f, { ad1: [t3(f, "Y", "R", "R"), t3(f, "Y'", "R'", "R'")], ad2: [t3(f, "G", "L", "V"), t3(f, "G'", "L'", "V'")], p1: [v.p + "/10", 10 - v.p + "/10"], p2: [[v.q1 + "/10", 10 - v.q1 + "/10"], [v.q2 + "/10", 10 - v.q2 + "/10"]], vurgu: [[0, 0], [1, 0]] }),
      (v, f) => agac(f, { ad1: ["1", "2"], ad2: [t3(f, "K", "R", "R"), t3(f, "M", "B", "B")], p1: ["1/2", "1/2"], p2: [[v.r1 + "/" + (v.r1 + v.b1), v.b1 + "/" + (v.r1 + v.b1)], [v.r2 + "/" + (v.r2 + v.b2), v.b2 + "/" + (v.r2 + v.b2)]], vurgu: [[0, 0], [1, 0]] }),
      (v, f) => agac(f, { gen: 34, ad1: [t3(f, "Hasta", "Ill", "Krank"), t3(f, "Sağlıklı", "Healthy", "Gesund")], ad2: ["+", "−"], p1: [yuzde(v.p), yuzde(100 - v.p)], p2: [[yuzde(v.h1), yuzde(100 - v.h1)], [yuzde(v.h2), yuzde(100 - v.h2)]], vurgu: [[0, 0], [1, 0]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-olasilik", grade: 11, kesir: true, ...t }));

  // ---------- 1) İki yönlü tablodan koşullu olasılık ----------
  const TB = { a: { min: 3, max: 15 }, b: { min: 3, max: 15 }, c: { min: 3, max: 15 }, d: { min: 3, max: 15 }, N: "a + b + c + d" };
  add({
    id: "mat-11-kosullu-tablo", level: 2,
    ...K({ ...TB, x: "a / (a + b)", d1: "a / N", d2: "a / (a + c)", d3: "(a + b) / N", d4: "b / (a + b)" },
      ["a != b", "a + b != a + c"],
      T("Tabloda bir sınıftaki öğrencilerin cinsiyete ve gözlük kullanımına göre dağılımı verilmiştir. Rastgele seçilen bir öğrencinin kız olduğu bilindiğine göre gözlüklü olma olasılığı kaçtır?",
        "The table shows the students of a class by gender and whether they wear glasses. A randomly chosen student is known to be a girl. What is the probability that she wears glasses?",
        "Die Tabelle zeigt die Schüler einer Klasse nach Geschlecht und Brille. Ein zufällig gewählter Schüler ist bekanntlich ein Mädchen. Wie groß ist die Wahrscheinlichkeit, dass sie eine Brille trägt?"),
      S(["Koşul örnek uzayı daraltır: yalnız kızlar sayılır, {=a+b} kişi.", "Bunlardan gözlüklü olanlar: {a}.", "P(gözlüklü | kız) = {a}/{=a+b} = {=x:k}."],
        ["The condition shrinks the sample space: only the girls count, {=a+b} people.", "Of them, {a} wear glasses.", "P(glasses | girl) = {a}/{=a+b} = {=x:k}."],
        ["Die Bedingung verkleinert den Ergebnisraum: nur die Mädchen zählen, {=a+b} Personen.", "Davon tragen {a} eine Brille.", "P(Brille | Mädchen) = {a}/{=a+b} = {=x:k}."])),
    // Kurgular: satır koşulu, sütun koşulu, kesişim olasılığı, hatalı ürünün makinesi, kursun etkisi (iki koşullu farkı)
    scenarios: [
      {},
      K({ ...TB, x: "c / (a + c)", d1: "c / N", d2: "c / (c + d)", d3: "a / (a + c)", d4: "(a + c) / N" },
        ["a != c", "a + c != c + d"],
        T("Tabloda bir okuldaki öğrencilerin sınıflarına ve okula geliş biçimlerine göre dağılımı verilmiştir. Rastgele seçilen bir öğrencinin 9. sınıfta olduğu bilindiğine göre okula yürüyerek gelme olasılığı kaçtır?",
          "The table shows the students of a school by grade and how they get to school. A randomly chosen student is known to be in grade 9. What is the probability that this student walks to school?",
          "Die Tabelle zeigt die Schüler einer Schule nach Klasse und Schulweg. Ein zufällig gewählter Schüler ist bekanntlich in Klasse 9. Wie groß ist die Wahrscheinlichkeit, dass er zu Fuß kommt?"),
        S(["Koşul: 9. sınıf sütunu, {=a+c} öğrenci.", "Bunlardan yürüyerek gelenler: {c}.", "Olasılık: {c}/{=a+c} = {=x:k}."],
          ["Condition: the grade 9 column, {=a+c} students.", "Of them, {c} walk.", "Probability: {c}/{=a+c} = {=x:k}."],
          ["Bedingung: die Spalte Klasse 9, {=a+c} Schüler.", "Davon kommen {c} zu Fuß.", "Wahrscheinlichkeit: {c}/{=a+c} = {=x:k}."])),
      K({ ...TB, x: "d / N", d1: "d / (b + d)", d2: "d / (c + d)", d3: "(b + d) / N", d4: "(c + d) / N" },
        ["b + d != c + d", "d != b"],
        T("Tabloda bir kafede bir günde satılan içeceklerin türüne ve zamanına göre dağılımı verilmiştir. Rastgele seçilen bir satışın akşam yapılmış bir çay satışı olma olasılığı kaçtır?",
          "The table shows the drinks sold in a café in one day by type and time of day. What is the probability that a randomly chosen sale is a tea sold in the evening?",
          "Die Tabelle zeigt die an einem Tag in einem Café verkauften Getränke nach Art und Tageszeit. Wie groß ist die Wahrscheinlichkeit, dass ein zufällig gewählter Verkauf ein abends verkaufter Tee ist?"),
        S(["Burada koşul yok; örnek uzay bütün satışlar: {N}.", "Akşam ve çay hücresi: {d}.", "P(akşam ∩ çay) = {d}/{N} = {=x:k}."],
          ["There is no condition here; the sample space is all sales: {N}.", "The evening-and-tea cell: {d}.", "P(evening ∩ tea) = {d}/{N} = {=x:k}."],
          ["Hier gibt es keine Bedingung; der Ergebnisraum sind alle Verkäufe: {N}.", "Die Zelle abends und Tee: {d}.", "P(abends ∩ Tee) = {d}/{N} = {=x:k}."])),
      K({ ...TB, x: "b / (a + b)", d1: "b / (b + d)", d2: "a / (a + b)", d3: "b / N", d4: "(a + b) / N" },
        ["a != b", "a + b != b + d"],
        T("Tabloda bir fabrikada iki makinenin ürettiği hatalı ve sağlam parça sayıları verilmiştir. Rastgele seçilen bir parçanın hatalı olduğu biliniyor. Bu parçanın B makinesinde üretilmiş olma olasılığı kaçtır?",
          "The table shows the numbers of faulty and sound parts made by two machines in a factory. A randomly chosen part is known to be faulty. What is the probability that it was made on machine B?",
          "Die Tabelle zeigt die Anzahl defekter und intakter Teile zweier Maschinen einer Fabrik. Ein zufällig gewähltes Teil ist bekanntlich defekt. Wie groß ist die Wahrscheinlichkeit, dass es von Maschine B stammt?"),
        S(["Koşul: hatalı satırı, {=a+b} parça.", "Bunlardan B makinesinin ürettiği: {b}.", "Olasılık: {b}/{=a+b} = {=x:k}."],
          ["Condition: the faulty row, {=a+b} parts.", "Of them, machine B made {b}.", "Probability: {b}/{=a+b} = {=x:k}."],
          ["Bedingung: die Zeile defekt, {=a+b} Teile.", "Davon stammen {b} von Maschine B.", "Wahrscheinlichkeit: {b}/{=a+b} = {=x:k}."])),
      K({ ...TB, x: "a / (a + c) - b / (b + d)", d1: "a / (a + c)", d2: "b / (b + d)", d3: "(a - b) / N", d4: "a / (a + b) - c / (c + d)" },
        ["a * (b + d) > b * (a + c)", "a != b"],
        T("Tabloda bir sınava hazırlık kursuna giden ve gitmeyen öğrencilerin sınav sonuçları verilmiştir. Kursa gidenlerde geçme olasılığı, gitmeyenlerdeki geçme olasılığından ne kadar fazladır?",
          "The table shows exam results for students who did and did not take a preparation course. By how much is the probability of passing among those who took the course greater than among those who did not?",
          "Die Tabelle zeigt Prüfungsergebnisse von Schülern mit und ohne Vorbereitungskurs. Um wie viel ist die Wahrscheinlichkeit zu bestehen mit Kurs größer als ohne Kurs?"),
        S(["P(geçti | kursa gitti) = {a}/{=a+c}.", "P(geçti | gitmedi) = {b}/{=b+d}.", "Fark: {a}/{=a+c} − {b}/{=b+d} = {=x:k}."],
          ["P(passed | course) = {a}/{=a+c}.", "P(passed | no course) = {b}/{=b+d}.", "Difference: {a}/{=a+c} − {b}/{=b+d} = {=x:k}."],
          ["P(bestanden | Kurs) = {a}/{=a+c}.", "P(bestanden | ohne Kurs) = {b}/{=b+d}.", "Differenz: {a}/{=a+c} − {b}/{=b+d} = {=x:k}."])),
    ],
  });

  // ---------- 2) Bağımsız olaylar ----------
  add({
    id: "mat-11-bagimsiz-olay", level: 2,
    ...K({ p: { min: 1, max: 9 }, q: { min: 1, max: 9 }, x: "p * q / 100", d1: "(p + q) / 10", d2: "p * q / 10", d3: "(p + q) / 10 - p * q / 100", d4: "p / 10" },
      ["p != q"],
      T("Bir sabah otobüsün zamanında gelme olasılığı {p}/10, aktarma yapılacak trenin zamanında kalkma olasılığı {q}/10 ve bu iki olay birbirinden bağımsızdır. İkisinin de zamanında olma olasılığı kaçtır?",
        "One morning the bus arrives on time with probability {p}/10 and the connecting train leaves on time with probability {q}/10, independently. What is the probability that both are on time?",
        "An einem Morgen kommt der Bus mit Wahrscheinlichkeit {p}/10 pünktlich und der Anschlusszug fährt mit Wahrscheinlichkeit {q}/10 pünktlich ab, unabhängig voneinander. Wie groß ist die Wahrscheinlichkeit, dass beide pünktlich sind?"),
      S(["Bağımsız olaylarda iki olayın birlikte olma olasılığı çarpımdır: P(A ∩ B) = P(A) · P(B).", "{p}/10 · {q}/10 = {=p*q}/100 = {=x:k}."],
        ["For independent events, P(A ∩ B) = P(A) · P(B).", "{p}/10 · {q}/10 = {=p*q}/100 = {=x:k}."],
        ["Für unabhängige Ereignisse gilt P(A ∩ B) = P(A) · P(B).", "{p}/10 · {q}/10 = {=p*q}/100 = {=x:k}."])),
    // Kurgular: kesişim, birleşim, ikisinin de olmaması, iki atıcıdan en az biri, koşullu olasılık bağımsızlıkla
    scenarios: [
      {},
      K({ p: { min: 1, max: 9 }, q: { min: 1, max: 9 }, x: "p * (10 - q) / 100", d1: "p * q / 100", d2: "(10 - p) * q / 100", d3: "p / 10", d4: "(p + 10 - q) / 20" },
        ["p != q", "p + q != 10"],
        T("Hava durumuna göre pazartesi yağmur yağma olasılığı {p}/10, salı yağmur yağma olasılığı {q}/10 ve iki günün havası birbirinden bağımsız kabul ediliyor. Yalnız pazartesi yağmur yağma (salı yağmama) olasılığı kaçtır?",
          "The forecast gives rain on Monday with probability {p}/10 and on Tuesday with probability {q}/10, and the two days are taken as independent. What is the probability that it rains only on Monday (not on Tuesday)?",
          "Laut Vorhersage regnet es am Montag mit Wahrscheinlichkeit {p}/10 und am Dienstag mit {q}/10; die beiden Tage gelten als unabhängig. Wie groß ist die Wahrscheinlichkeit, dass es nur am Montag (nicht am Dienstag) regnet?"),
        S(["Salı yağmama olasılığı: 1 − {q}/10 = {=10-q}/10.", "Bağımsız olduklarından: {p}/10 · {=10-q}/10 = {=p*(10-q)}/100 = {=x:k}."],
          ["Probability of no rain on Tuesday: 1 − {q}/10 = {=10-q}/10.", "By independence: {p}/10 · {=10-q}/10 = {=p*(10-q)}/100 = {=x:k}."],
          ["Kein Regen am Dienstag: 1 − {q}/10 = {=10-q}/10.", "Wegen der Unabhängigkeit: {p}/10 · {=10-q}/10 = {=p*(10-q)}/100 = {=x:k}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 1, max: 9 }, x: "(10 - p) * (10 - q) / 100", d1: "p * q / 100", d2: "1 - p * q / 100", d3: "(20 - p - q) / 10", d4: "(10 - p) / 10" },
        ["p != q", "d3 < 1"],
        T("Bir öğrencinin matematik ödevini zamanında bitirme olasılığı {p}/10, fizik ödevini zamanında bitirme olasılığı {q}/10 olarak tahmin ediliyor ve bu iki olay birbirinden bağımsız. Öğrencinin iki ödevden hiçbirini zamanında bitirememe olasılığı kaçtır?",
          "A student finishes the maths homework on time with probability {p}/10 and the physics homework with probability {q}/10, independently. What is the probability of finishing neither on time?",
          "Ein Schüler erledigt die Mathe-Hausaufgabe mit Wahrscheinlichkeit {p}/10 rechtzeitig, die Physik-Hausaufgabe mit {q}/10, unabhängig voneinander. Wie groß ist die Wahrscheinlichkeit, dass er keine von beiden rechtzeitig erledigt?"),
        S(["Bitirememe olasılıkları: {=10-p}/10 ve {=10-q}/10.", "Bağımsız oldukları için çarpılır: {=(10-p)*(10-q)}/100 = {=x:k}."],
          ["Probabilities of not finishing: {=10-p}/10 and {=10-q}/10.", "They are independent, so multiply: {=(10-p)*(10-q)}/100 = {=x:k}."],
          ["Wahrscheinlichkeiten, nicht fertig zu werden: {=10-p}/10 und {=10-q}/10.", "Unabhängig, also multiplizieren: {=(10-p)*(10-q)}/100 = {=x:k}."])),
      K({ p: { min: 3, max: 8 }, q: { min: 3, max: 8 }, x: "1 - (10 - p) * (10 - q) / 100", d1: "p * q / 100", d2: "(p + q) / 10", d3: "(10 - p) * (10 - q) / 100", d4: "(p + q) / 20" },
        ["p != q", "d2 != 1"],
        T("İki okçu aynı hedefe birer atış yapıyor. Birinci okçunun hedefi vurma olasılığı {p}/10, ikincininki {q}/10 ve atışlar birbirinden bağımsız. Hedefin en az bir kez vurulma olasılığı kaçtır?",
          "Two archers each shoot once at the same target. The first hits with probability {p}/10, the second with {q}/10, independently. What is the probability that the target is hit at least once?",
          "Zwei Bogenschützen schießen je einmal auf dieselbe Scheibe. Der erste trifft mit Wahrscheinlichkeit {p}/10, der zweite mit {q}/10, unabhängig. Wie groß ist die Wahrscheinlichkeit, dass die Scheibe mindestens einmal getroffen wird?"),
        S(["Tümleyen olay: ikisi de ıskalar, {=10-p}/10 · {=10-q}/10 = {=(10-p)*(10-q)}/100.", "En az bir isabet: 1 − {=(10-p)*(10-q)}/100 = {=x:k}."],
          ["Complement: both miss, {=10-p}/10 · {=10-q}/10 = {=(10-p)*(10-q)}/100.", "At least one hit: 1 − {=(10-p)*(10-q)}/100 = {=x:k}."],
          ["Gegenereignis: beide verfehlen, {=10-p}/10 · {=10-q}/10 = {=(10-p)*(10-q)}/100.", "Mindestens ein Treffer: 1 − {=(10-p)*(10-q)}/100 = {=x:k}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 1, max: 9 }, x: "p / 10", d1: "q / 10", d2: "p * q / 100", d3: "p / q", d4: "(p + q) / 20" },
        ["p != q", "p < q", "d3 != d4"],
        T("Ali'nin derse geç kalma olasılığı {p}/10, Ece'nin geç kalma olasılığı {q}/10 ve ikisinin geç kalması birbirinden bağımsızdır. Bir gün Ece'nin geç kaldığı bilindiğine göre Ali'nin de geç kalmış olma olasılığı kaçtır?",
          "Ali is late for class with probability {p}/10 and Ece with probability {q}/10, independently. On a day when Ece is known to be late, what is the probability that Ali is late too?",
          "Ali kommt mit Wahrscheinlichkeit {p}/10 zu spät zum Unterricht, Ece mit {q}/10, unabhängig voneinander. An einem Tag kam Ece bekanntlich zu spät. Wie groß ist die Wahrscheinlichkeit, dass auch Ali zu spät kam?"),
        S(["P(A | B) = P(A ∩ B) / P(B) = ({p}/10 · {q}/10) / ({q}/10).", "Sadeleşir: P(A | B) = P(A) = {=x:k}; B'nin olması A'nın olasılığını değiştirmez."],
          ["P(A | B) = P(A ∩ B) / P(B) = ({p}/10 · {q}/10) / ({q}/10).", "It simplifies: P(A | B) = P(A) = {=x:k}; B happening does not change the probability of A."],
          ["P(A | B) = P(A ∩ B) / P(B) = ({p}/10 · {q}/10) / ({q}/10).", "Es kürzt sich: P(A | B) = P(A) = {=x:k}; das Eintreten von B ändert die Wahrscheinlichkeit von A nicht."])),
    ],
  });

  // ---------- 3) Ağaç şemasıyla ters koşullu olasılık ----------
  add({
    id: "mat-11-ters-kosullu", level: 3,
    ...K({ p: { values: [20, 30, 40, 60, 70] }, h1: { values: [2, 4, 5, 6, 8, 10] }, h2: { values: [1, 2, 3, 4, 5] }, H: "p * h1 + (100 - p) * h2", x: "p * h1 / H", d1: "h1 / 100", d2: "p / 100", d3: "p * h1 / 10000", d4: "(100 - p) * h2 / H" },
      ["h1 != h2", "d3 != d1"],
      T("Bir fabrikadaki parçaların yüzde {p} kadarı A makinesinde, kalanı B makinesinde üretiliyor. A makinesinin ürettiklerinin yüzde {h1} kadarı, B makinesinin ürettiklerinin yüzde {h2} kadarı hatalı (H) çıkıyor. Rastgele seçilen bir parça hatalı çıktığına göre A makinesinde üretilmiş olma olasılığı kaçtır?",
        "In a factory, {p}% of the parts are made on machine A and the rest on machine B. {h1}% of A's parts and {h2}% of B's parts are defective (D). A randomly chosen part turns out to be defective. What is the probability that it was made on machine A?",
        "In einer Fabrik werden {p} % der Teile auf Maschine A und der Rest auf Maschine B hergestellt. {h1} % der Teile von A und {h2} % der Teile von B sind defekt (D). Ein zufällig gewähltes Teil ist defekt. Wie groß ist die Wahrscheinlichkeit, dass es von Maschine A stammt?"),
      S(["Hatalıya giden iki dal: A ve H: {p}/100 · {h1}/100; B ve H: {=100-p}/100 · {h2}/100.", "P(H) = ({=p*h1} + {=(100-p)*h2}) / 10000 = {H}/10000.", "P(A | H) = {=p*h1} / {H} = {=x:k}."],
        ["Two branches end in defective: A and D: {p}/100 · {h1}/100; B and D: {=100-p}/100 · {h2}/100.", "P(D) = ({=p*h1} + {=(100-p)*h2}) / 10000 = {H}/10000.", "P(A | D) = {=p*h1} / {H} = {=x:k}."],
        ["Zwei Zweige enden bei defekt: A und D: {p}/100 · {h1}/100; B und D: {=100-p}/100 · {h2}/100.", "P(D) = ({=p*h1} + {=(100-p)*h2}) / 10000 = {H}/10000.", "P(A | D) = {=p*h1} / {H} = {=x:k}."])),
    // Kurgular: hatalının A'dan gelmesi, sağlamın B'den gelmesi, gecikmenin yağmurdan olması, kırmızının birinci kutudan gelmesi, pozitif testin hasta olması
    scenarios: [
      {},
      K({ p: { values: [20, 30, 40, 60, 70] }, h1: { values: [2, 4, 5, 6, 8, 10] }, h2: { values: [1, 2, 3, 4, 5] }, G: "p * (100 - h1) + (100 - p) * (100 - h2)", x: "(100 - p) * (100 - h2) / G", d1: "(100 - h2) / 100", d2: "(100 - p) / 100", d3: "p * (100 - h1) / G", d4: "(100 - p) * (100 - h2) / 10000" },
        ["h1 != h2", "d2 != x"],
        T("Bir fabrikada parçaların yüzde {p} kadarı A, kalanı B makinesinde üretiliyor. A'nın ürettiklerinde hatalı oranı yüzde {h1}, B'ninkilerde yüzde {h2} olarak ölçülmüş. Rastgele seçilen bir parça sağlam (S) çıktığına göre B makinesinde üretilmiş olma olasılığı kaçtır?",
          "In a factory, {p}% of the parts are made on machine A and the rest on B. The defect rate is {h1}% for A and {h2}% for B. A randomly chosen part turns out to be sound (S). What is the probability that it was made on machine B?",
          "In einer Fabrik werden {p} % der Teile auf A und der Rest auf B hergestellt. Die Fehlerquote beträgt {h1} % bei A und {h2} % bei B. Ein zufällig gewähltes Teil ist intakt (I). Wie groß ist die Wahrscheinlichkeit, dass es von B stammt?"),
        S(["Sağlama giden dallar: A ve S: {p} · {=100-h1}; B ve S: {=100-p} · {=100-h2} (onbinde).", "P(S) = {G}/10000.", "P(B | S) = {=(100-p)*(100-h2)} / {G} = {=x:k}."],
          ["Branches ending in sound: A and S: {p} · {=100-h1}; B and S: {=100-p} · {=100-h2} (per 10000).", "P(S) = {G}/10000.", "P(B | S) = {=(100-p)*(100-h2)} / {G} = {=x:k}."],
          ["Zweige, die bei intakt enden: A und I: {p} · {=100-h1}; B und I: {=100-p} · {=100-h2} (pro 10000).", "P(I) = {G}/10000.", "P(B | I) = {=(100-p)*(100-h2)} / {G} = {=x:k}."])),
      K({ p: { min: 2, max: 6 }, q1: { min: 5, max: 9 }, q2: { min: 1, max: 3 }, Gs: "p * q1 + (10 - p) * q2", x: "p * q1 / Gs", d1: "q1 / 10", d2: "p / 10", d3: "p * q1 / 100", d4: "(10 - p) * q2 / Gs" },
        ["p != 5", "d4 != x"],
        T("Bir şehirde bir günün yağmurlu (Y) olma olasılığı {p}/10 olarak tahmin ediliyor. Yağmurlu günlerde servisin gecikme (G) olasılığı {q1}/10, yağmursuz günlerde {q2}/10. Servisin geciktiği bir günün yağmurlu olma olasılığı kaçtır?",
          "In a city a day is rainy (R) with probability {p}/10. On rainy days the bus is late (L) with probability {q1}/10, on dry days with {q2}/10. Given that the bus was late on a day, what is the probability that the day was rainy?",
          "In einer Stadt ist ein Tag mit Wahrscheinlichkeit {p}/10 regnerisch (R). An Regentagen ist der Bus mit Wahrscheinlichkeit {q1}/10 verspätet (V), an trockenen Tagen mit {q2}/10. Der Bus war an einem Tag verspätet. Wie groß ist die Wahrscheinlichkeit, dass es regnete?"),
        S(["P(Y ∩ G) = {p}/10 · {q1}/10 = {=p*q1}/100.", "P(G) = ({=p*q1} + {=(10-p)*q2}) / 100 = {Gs}/100.", "P(Y | G) = {=p*q1} / {Gs} = {=x:k}."],
          ["P(R ∩ L) = {p}/10 · {q1}/10 = {=p*q1}/100.", "P(L) = ({=p*q1} + {=(10-p)*q2}) / 100 = {Gs}/100.", "P(R | L) = {=p*q1} / {Gs} = {=x:k}."],
          ["P(R ∩ V) = {p}/10 · {q1}/10 = {=p*q1}/100.", "P(V) = ({=p*q1} + {=(10-p)*q2}) / 100 = {Gs}/100.", "P(R | V) = {=p*q1} / {Gs} = {=x:k}."])),
      K({ r1: { min: 2, max: 6 }, b1: { min: 1, max: 5 }, r2: { min: 1, max: 5 }, b2: { min: 2, max: 6 }, n1: "r1 + b1", n2: "r2 + b2", Kp: "r1 / n1 + r2 / n2", x: "(r1 / n1) / Kp", d1: "r1 / (r1 + r2)", d2: "r1 / n1", d3: "1 / 2", d4: "(r2 / n2) / Kp" },
        ["r1 * n2 != r2 * n1", "d1 != x"],
        T("Birinci kutuda {r1} kırmızı (K) ve {b1} mavi (M), ikinci kutuda {r2} kırmızı ve {b2} mavi bilye vardır. Bir para atılıyor; yazı gelirse birinci, tura gelirse ikinci kutudan bir bilye çekiliyor. Çekilen bilye kırmızı olduğuna göre birinci kutudan çekilmiş olma olasılığı kaçtır?",
          "Box 1 holds {r1} red (R) and {b1} blue (B) marbles, box 2 holds {r2} red and {b2} blue. A coin is tossed; on heads a marble is drawn from box 1, on tails from box 2. The marble is red. What is the probability that it came from box 1?",
          "Kiste 1 enthält {r1} rote (R) und {b1} blaue (B) Murmeln, Kiste 2 enthält {r2} rote und {b2} blaue. Eine Münze wird geworfen; bei Kopf wird aus Kiste 1, bei Zahl aus Kiste 2 gezogen. Die Murmel ist rot. Wie groß ist die Wahrscheinlichkeit, dass sie aus Kiste 1 stammt?"),
        S(["P(1 ∩ K) = 1/2 · {r1}/{n1}; P(2 ∩ K) = 1/2 · {r2}/{n2}.", "P(K) = 1/2 · ({r1}/{n1} + {r2}/{n2}).", "P(1 | K) = ({r1}/{n1}) / ({r1}/{n1} + {r2}/{n2}) = {=x:k}."],
          ["P(1 ∩ R) = 1/2 · {r1}/{n1}; P(2 ∩ R) = 1/2 · {r2}/{n2}.", "P(R) = 1/2 · ({r1}/{n1} + {r2}/{n2}).", "P(1 | R) = ({r1}/{n1}) / ({r1}/{n1} + {r2}/{n2}) = {=x:k}."],
          ["P(1 ∩ R) = 1/2 · {r1}/{n1}; P(2 ∩ R) = 1/2 · {r2}/{n2}.", "P(R) = 1/2 · ({r1}/{n1} + {r2}/{n2}).", "P(1 | R) = ({r1}/{n1}) / ({r1}/{n1} + {r2}/{n2}) = {=x:k}."])),
      K({ p: { values: [2, 5, 10, 20] }, h1: { values: [80, 90, 95] }, h2: { values: [5, 10, 15, 20] }, Pz: "p * h1 + (100 - p) * h2", x: "p * h1 / Pz", d1: "h1 / 100", d2: "p / 100", d3: "1 - p * h1 / Pz", d4: "p * h1 / 10000" },
        ["d3 != x"],
        T("Bir hastalık toplumun yüzde {p} kadarında görülüyor. Bir test, hastaların yüzde {h1} kadarında, sağlıklı kişilerin ise yüzde {h2} kadarında pozitif (+) sonuç veriyor. Testi pozitif çıkan birinin gerçekten hasta olma olasılığı kaçtır?",
          "A disease affects {p}% of a population. A test is positive (+) for {h1}% of ill people and for {h2}% of healthy people. Someone tests positive. What is the probability that this person is really ill?",
          "Eine Krankheit betrifft {p} % der Bevölkerung. Ein Test ist bei {h1} % der Kranken und bei {h2} % der Gesunden positiv (+). Jemand testet positiv. Wie groß ist die Wahrscheinlichkeit, dass er wirklich krank ist?"),
        S(["Pozitife giden dallar: hasta ve +: {p} · {h1}; sağlıklı ve +: {=100-p} · {h2} (onbinde).", "P(+) = {Pz}/10000.", "P(hasta | +) = {=p*h1} / {Pz} = {=x:k}; hastalık nadir olduğu için bu olasılık testin doğruluğundan çok küçüktür."],
          ["Branches ending in +: ill and +: {p} · {h1}; healthy and +: {=100-p} · {h2} (per 10000).", "P(+) = {Pz}/10000.", "P(ill | +) = {=p*h1} / {Pz} = {=x:k}; because the disease is rare, this is far below the test's accuracy."],
          ["Zweige, die bei + enden: krank und +: {p} · {h1}; gesund und +: {=100-p} · {h2} (pro 10000).", "P(+) = {Pz}/10000.", "P(krank | +) = {=p*h1} / {Pz} = {=x:k}; weil die Krankheit selten ist, liegt dieser Wert weit unter der Testgenauigkeit."])),
    ],
  });
})();
