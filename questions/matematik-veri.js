// MATEMATİK · TYT temel matematik — Veri ve istatistik (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-veri.js bağımsız olarak (veriyi diziye koyup sıralayarak, sayarak) yeniden hesaplar.
// Sıralı veri gerektiren sorularda değerler artan biçimde üretilir (v1 < v2 < …) ve metinde karışık sırayla yazılır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-veri", grade: 9, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  // Artan beş değer: v1 < v2 < v3 < v4 < v5
  const BES = { v1: { min: 2, max: 20 }, e1: { min: 1, max: 9 }, e2: { min: 1, max: 9 }, e3: { min: 1, max: 9 }, e4: { min: 1, max: 9 },
    v2: "v1 + e1", v3: "v2 + e2", v4: "v3 + e3", v5: "v4 + e4" };

  // ---------- 1) Kolay: aritmetik ortalama ----------
  add({
    id: "mat-tyt-aritmetik-ortalama", level: 1,
    vars: { ...BES, x: "(v1 + v2 + v3 + v4 + v5) / 5", d1: "v3", d2: "(v1 + v5) / 2", d3: "(v1 + v2 + v3 + v4 + v5) / 4", d4: "(v1 + v2 + v3 + v4 + v5) / 5 + 1" },
    where: ["x == round(x)", "x != v3", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir öğrencinin beş denemedeki net sayıları sırasıyla şöyledir: {v4}, {v1}, {v5}, {v3}, {v2}. Bu netlerin aritmetik ortalaması kaçtır?",
      "A student's net scores in five practice tests were {v4}, {v1}, {v5}, {v3} and {v2}. What is the mean of these scores?",
      "Die Nettopunkte einer Schülerin in fünf Probetests waren {v4}, {v1}, {v5}, {v3} und {v2}. Wie groß ist ihr arithmetisches Mittel?"),
    steps: {
      tr: ["Toplam: {v4} + {v1} + {v5} + {v3} + {v2} = {=v1+v2+v3+v4+v5}.", "Veri sayısı 5.", "Ortalama: {=v1+v2+v3+v4+v5} / 5 = {x}."],
      en: ["Sum: {v4} + {v1} + {v5} + {v3} + {v2} = {=v1+v2+v3+v4+v5}.", "Number of values: 5.", "Mean: {=v1+v2+v3+v4+v5} / 5 = {x}."],
      de: ["Summe: {v4} + {v1} + {v5} + {v3} + {v2} = {=v1+v2+v3+v4+v5}.", "Anzahl der Werte: 5.", "Mittelwert: {=v1+v2+v3+v4+v5} / 5 = {x}."],
    },
    // Kurgular: ortalama, eksik değer, yeni kişi gelince, iki sınıfın ortak ortalaması, bir değer çıkınca
    scenarios: [
      {},
      { vars: { o: { min: 50, max: 80 }, a: { min: 40, max: 95 }, b: { min: 40, max: 95 }, c: { min: 40, max: 95 }, x: "4 * o - a - b - c", d1: "o", d2: "3 * o - a - b", d3: "(a + b + c) / 3", d4: "4 * o - a - b - c - 4" },
        where: ["x >= 30", "x <= 100", "x != a", "x != b", "x != c", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrencinin dört sınavdan aldığı notların ortalaması {o} puandır. İlk üç sınavın notları {a}, {b} ve {c} olduğuna göre dördüncü sınavdan kaç almıştır?",
          "The mean of a student's marks in four exams is {o}. The first three marks were {a}, {b} and {c}. What was the fourth mark?",
          "Der Durchschnitt der Noten einer Schülerin in vier Prüfungen ist {o}. Die ersten drei Ergebnisse waren {a}, {b} und {c}. Wie viele Punkte hatte die vierte Prüfung?"),
        steps: {
          tr: ["Dört notun toplamı: 4 · {o} = {=4*o}.", "İlk üçünün toplamı: {a} + {b} + {c} = {=a+b+c}.", "Dördüncü not: {=4*o} − {=a+b+c} = {x}."],
          en: ["Sum of the four marks: 4 · {o} = {=4*o}.", "Sum of the first three: {a} + {b} + {c} = {=a+b+c}.", "Fourth mark: {=4*o} − {=a+b+c} = {x}."],
          de: ["Summe der vier Ergebnisse: 4 · {o} = {=4*o}.", "Summe der ersten drei: {a} + {b} + {c} = {=a+b+c}.", "Viertes Ergebnis: {=4*o} − {=a+b+c} = {x}."],
        } },
      { vars: { n: { min: 5, max: 12 }, o: { min: 20, max: 40 }, y: { min: 25, max: 70 }, x: "(n * o + y) / (n + 1)", d1: "(o + y) / 2", d2: "(n * o + y) / n", d3: "o + 1", d4: "(n * o + y) / (n + 1) + 1" },
        where: ["x == round(x)", "y != o", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} kişilik bir grubun yaş ortalaması {o} olarak hesaplanmıştır. Gruba {y} yaşında bir kişi katılınca yeni yaş ortalaması kaç olur?",
          "The mean age of a group of {n} people is {o}. A person aged {y} joins the group. What is the new mean age?",
          "Das Durchschnittsalter einer Gruppe von {n} Personen ist {o}. Eine Person mit {y} Jahren kommt dazu. Wie groß ist das neue Durchschnittsalter?"),
        steps: {
          tr: ["Grubun yaşları toplamı: {n} · {o} = {=n*o}.", "Yeni kişiyle toplam {=n*o} + {y} = {=n*o+y}, kişi sayısı {=n+1}.", "Yeni ortalama: {=n*o+y} / {=n+1} = {x}. (Sık hata: iki ortalamanın ortalamasını almak.)"],
          en: ["Sum of the ages: {n} · {o} = {=n*o}.", "With the new person: {=n*o} + {y} = {=n*o+y}, and {=n+1} people.", "New mean: {=n*o+y} / {=n+1} = {x}. (Common mistake: averaging the two averages.)"],
          de: ["Summe der Alter: {n} · {o} = {=n*o}.", "Mit der neuen Person: {=n*o} + {y} = {=n*o+y}, {=n+1} Personen.", "Neues Mittel: {=n*o+y} / {=n+1} = {x}. (Häufiger Fehler: die beiden Mittelwerte mitteln.)"],
        } },
      { vars: { m: { values: [10, 15, 20, 25, 30] }, n: { values: [10, 15, 20, 30] }, a: { min: 55, max: 85 }, b: { min: 55, max: 85 }, x: "(m * a + n * b) / (m + n)", d1: "(a + b) / 2", d2: "(m * a + n * b) / (m + n) + 2", d3: "max(a, b)", d4: "min(a, b)" },
        where: ["m != n", "a != b", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{m} öğrencili A sınıfının matematik ortalaması {a}, {n} öğrencili B sınıfının ortalaması ise {b} olarak hesaplanmıştır. İki sınıfın bütün öğrencilerinin ortalaması kaçtır?",
          "Class A has {m} students with a maths mean of {a}; class B has {n} students with a mean of {b}. What is the mean of all students of both classes?",
          "Klasse A hat {m} Lernende mit Mathe-Mittelwert {a}, Klasse B hat {n} mit Mittelwert {b}. Wie groß ist der Mittelwert aller Lernenden beider Klassen?"),
        steps: {
          tr: ["A sınıfının not toplamı {m} · {a} = {=m*a}; B sınıfınınki {n} · {b} = {=n*b}.", "Tüm toplam {=m*a+n*b}, öğrenci sayısı {=m+n}.", "Ortalama: {=m*a+n*b} / {=m+n} = {x}. (Sık hata: sınıf mevcutları farklıyken {=(a+b)/2} demek.)"],
          en: ["Total of class A: {m} · {a} = {=m*a}; class B: {n} · {b} = {=n*b}.", "Grand total {=m*a+n*b}, number of students {=m+n}.", "Mean: {=m*a+n*b} / {=m+n} = {x}. (Common mistake: saying {=(a+b)/2} although the class sizes differ.)"],
          de: ["Summe Klasse A: {m} · {a} = {=m*a}; Klasse B: {n} · {b} = {=n*b}.", "Gesamtsumme {=m*a+n*b}, Anzahl {=m+n}.", "Mittelwert: {=m*a+n*b} / {=m+n} = {x}. (Häufiger Fehler: {=(a+b)/2} trotz verschiedener Klassengrößen.)"],
        } },
      { vars: { n: { min: 6, max: 12 }, o: { min: 10, max: 30 }, y: { min: 2, max: 60 }, x: "(n * o - y) / (n - 1)", d1: "o - 1", d2: "(n * o - y) / n", d3: "(n * o + y) / (n - 1)", d4: "(o + y) / 2" },
        where: ["x == round(x)", "y != o", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} sayının ortalaması {o} olarak bulunmuştur. Bu sayılardan {y} çıkarılırsa kalan sayıların ortalaması kaç olur?",
          "The mean of {n} numbers is {o}. If the number {y} is removed, what is the mean of the remaining numbers?",
          "Der Mittelwert von {n} Zahlen ist {o}. Wird die Zahl {y} entfernt, wie groß ist der Mittelwert der übrigen Zahlen?"),
        steps: {
          tr: ["Sayıların toplamı: {n} · {o} = {=n*o}.", "{y} çıkınca toplam {=n*o-y}, sayı adedi {=n-1}.", "Yeni ortalama: {=n*o-y} / {=n-1} = {x}. (Sık hata: adet olarak yine {n} almak.)"],
          en: ["Sum of the numbers: {n} · {o} = {=n*o}.", "Without {y}: sum {=n*o-y}, count {=n-1}.", "New mean: {=n*o-y} / {=n-1} = {x}. (Common mistake: still dividing by {n}.)"],
          de: ["Summe der Zahlen: {n} · {o} = {=n*o}.", "Ohne {y}: Summe {=n*o-y}, Anzahl {=n-1}.", "Neuer Mittelwert: {=n*o-y} / {=n-1} = {x}. (Häufiger Fehler: weiter durch {n} teilen.)"],
        } },
    ],
  });

  // ---------- 2) Kolay: ortanca, tepe değer, açıklık ----------
  add({
    id: "mat-tyt-ortanca-tepe", level: 1,
    vars: { ...BES, x: "v3", d1: "(v1 + v2 + v3 + v4 + v5) / 5", d2: "v5", d3: "v4", d4: "v5 - v1" },
    where: ["round(d1 * 10) == d1 * 10", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir haftada bir mağazaya gelen günlük müşteri sayıları (beş iş günü) şöyledir: {v2}, {v5}, {v3}, {v1}, {v4}. Bu verinin ortancası (medyanı) kaçtır?",
      "The daily numbers of customers at a shop on five weekdays were {v2}, {v5}, {v3}, {v1} and {v4}. What is the median of these data?",
      "Die täglichen Kundenzahlen eines Geschäfts an fünf Werktagen waren {v2}, {v5}, {v3}, {v1} und {v4}. Wie groß ist der Median?"),
    steps: {
      tr: ["Veri küçükten büyüğe sıralanır: {v1}, {v2}, {v3}, {v4}, {v5}.", "Beş değerin ortancası tam ortadaki, yani 3. değerdir.", "Ortanca: {x}. (Sık hata: sıralamadan ortadaki değeri almak.)"],
      en: ["Sort the data in increasing order: {v1}, {v2}, {v3}, {v4}, {v5}.", "The median of five values is the middle one, the 3rd.", "Median: {x}. (Common mistake: taking the middle value without sorting.)"],
      de: ["Daten aufsteigend ordnen: {v1}, {v2}, {v3}, {v4}, {v5}.", "Der Median von fünf Werten ist der mittlere, also der 3.", "Median: {x}. (Häufiger Fehler: ohne Ordnen den mittleren Wert nehmen.)"],
    },
    // Kurgular: tek sayıda veride ortanca, çift sayıda veride ortanca, tepe değer, açıklık, ortanca ile ortalama farkı
    scenarios: [
      {},
      { vars: { v1: { min: 140, max: 160 }, e1: { min: 1, max: 6 }, e2: { min: 2, max: 8 }, e3: { min: 2, max: 8 }, e4: { min: 1, max: 6 }, e5: { min: 1, max: 6 },
          v2: "v1 + e1", v3: "v2 + e2", v4: "v3 + e3", v5: "v4 + e4", v6: "v5 + e5", x: "(v3 + v4) / 2", d1: "v3", d2: "v4", d3: "(v1 + v6) / 2", d4: "(v1 + v2 + v3 + v4 + v5 + v6) / 6" },
        where: ["x == round(x)", "d3 == round(d3)", "d4 == round(d4)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir voleybol takımındaki altı oyuncunun boyları (cm) şöyledir: {v4}, {v1}, {v6}, {v3}, {v5}, {v2}. Bu boyların ortancası kaç cm'dir?",
          "The heights (cm) of six players in a volleyball team are {v4}, {v1}, {v6}, {v3}, {v5} and {v2}. What is the median height in cm?",
          "Die Körpergrößen (cm) von sechs Spielerinnen eines Volleyballteams sind {v4}, {v1}, {v6}, {v3}, {v5} und {v2}. Wie groß ist der Median in cm?"),
        steps: {
          tr: ["Sıralanmış veri: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}.", "Çift sayıda veride ortanca, ortadaki iki değerin (3. ve 4.) ortalamasıdır.", "({v3} + {v4}) / 2 = {x} cm."],
          en: ["Sorted data: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}.", "With an even number of values, the median is the mean of the two middle values (3rd and 4th).", "({v3} + {v4}) / 2 = {x} cm."],
          de: ["Geordnete Daten: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}.", "Bei gerader Anzahl ist der Median das Mittel der beiden mittleren Werte (3. und 4.).", "({v3} + {v4}) / 2 = {x} cm."],
        } },
      { vars: { a: { values: [36, 37, 38] }, b: { values: [39, 40] }, c: { values: [41, 42, 43] }, x: "b", d1: "a", d2: "c", d3: "b - 1", d4: "b + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ayakkabı mağazasında bir günde satılan ayakkabıların numaraları şöyledir: {a}, {b}, {c}, {b}, {a}, {c}, {b}, {a}, {b}, {c}. Bu verinin tepe değeri (modu) kaçtır?",
          "The sizes of the shoes sold in a shoe shop on one day were: {a}, {b}, {c}, {b}, {a}, {c}, {b}, {a}, {b}, {c}. What is the mode of these data?",
          "Die Größen der an einem Tag in einem Schuhgeschäft verkauften Schuhe waren: {a}, {b}, {c}, {b}, {a}, {c}, {b}, {a}, {b}, {c}. Wie lautet der Modalwert?"),
        steps: {
          tr: ["Her numaranın kaç kez geçtiği sayılır: {a} → 3, {b} → 4, {c} → 3.", "Tepe değer en çok tekrar eden değerdir.", "Tepe değer: {x}. (Sık hata: ortancayı ya da ortalamayı vermek.)"],
          en: ["Count how often each size occurs: {a} → 3, {b} → 4, {c} → 3.", "The mode is the most frequent value.", "Mode: {x}. (Common mistake: giving the median or the mean.)"],
          de: ["Zählen, wie oft jede Größe vorkommt: {a} → 3, {b} → 4, {c} → 3.", "Der Modalwert ist der häufigste Wert.", "Modalwert: {x}. (Häufiger Fehler: Median oder Mittelwert angeben.)"],
        } },
      { vars: { ...BES, x: "v5 - v1", d1: "v5", d2: "v3", d3: "v5 - v2", d4: "v4 - v1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "°C", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir şehirde beş gün boyunca ölçülen en yüksek sıcaklıklar (°C) şöyledir: {v3}, {v5}, {v1}, {v4}, {v2}. Bu verinin açıklığı kaç °C'dir?",
          "The highest temperatures (°C) measured in a city on five days were {v3}, {v5}, {v1}, {v4} and {v2}. What is the range of these data in °C?",
          "Die an fünf Tagen in einer Stadt gemessenen Höchsttemperaturen (°C) waren {v3}, {v5}, {v1}, {v4} und {v2}. Wie groß ist die Spannweite in °C?"),
        steps: {
          tr: ["Açıklık = en büyük değer − en küçük değer.", "En büyük {v5}, en küçük {v1}.", "Açıklık: {v5} − {v1} = {x} °C."],
          en: ["Range = largest value − smallest value.", "Largest {v5}, smallest {v1}.", "Range: {v5} − {v1} = {x} °C."],
          de: ["Spannweite = größter Wert − kleinster Wert.", "Größter {v5}, kleinster {v1}.", "Spannweite: {v5} − {v1} = {x} °C."],
        } },
      { vars: { v1: { min: 1, max: 10 }, e1: { min: 1, max: 5 }, e2: { min: 1, max: 5 }, e3: { min: 1, max: 5 }, e4: { min: 10, max: 40 },
          v2: "v1 + e1", v3: "v2 + e2", v4: "v3 + e3", v5: "v4 + e4", o: "(v1 + v2 + v3 + v4 + v5) / 5", x: "o - v3", d1: "v3", d2: "o", d3: "v5 - v1", d4: "o - v3 + 1" },
        where: ["o == round(o)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Beş arkadaşın bir ayda okuduğu kitap sayıları şöyledir: {v2}, {v5}, {v1}, {v4}, {v3}. Bu verinin aritmetik ortalaması ortancasından kaç fazladır?",
          "Five friends read {v2}, {v5}, {v1}, {v4} and {v3} books in a month. By how much is the mean of these data greater than the median?",
          "Fünf Freunde lasen in einem Monat {v2}, {v5}, {v1}, {v4} und {v3} Bücher. Um wie viel ist der Mittelwert größer als der Median?"),
        steps: {
          tr: ["Sıralı veri: {v1}, {v2}, {v3}, {v4}, {v5}; ortanca {v3}.", "Ortalama: {=v1+v2+v3+v4+v5} / 5 = {o}.", "Fark: {o} − {v3} = {x}. (Çok büyük bir değer, {v5}, ortalamayı yukarı çeker; ortancayı etkilemez.)"],
          en: ["Sorted data: {v1}, {v2}, {v3}, {v4}, {v5}; median {v3}.", "Mean: {=v1+v2+v3+v4+v5} / 5 = {o}.", "Difference: {o} − {v3} = {x}. (The very large value {v5} pulls the mean up but not the median.)"],
          de: ["Geordnet: {v1}, {v2}, {v3}, {v4}, {v5}; Median {v3}.", "Mittelwert: {=v1+v2+v3+v4+v5} / 5 = {o}.", "Differenz: {o} − {v3} = {x}. (Der sehr große Wert {v5} zieht den Mittelwert hoch, nicht den Median.)"],
        } },
    ],
  });

  // ---------- 3) Orta: ortalama problemleri ----------
  add({
    id: "mat-tyt-ortalama-problem", level: 2,
    vars: { v1: { values: [40, 60, 80] }, v2: { values: [60, 80, 120] }, d: { values: [120, 240, 480] }, x: "2 * v1 * v2 / (v1 + v2)", d1: "(v1 + v2) / 2", d2: "v1 + v2", d3: "max(v1, v2) - min(v1, v2)", d4: "2 * v1 * v2 / (v1 + v2) + 5" },
    where: ["v1 != v2", "x == round(x)", ...POS, ...distinct(ANS)],
    answer: "x", unit: "km/sa", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir araç {d} km'lik yolu saatte {v1} km hızla gidiyor, aynı yolu saatte {v2} km hızla dönüyor. Gidiş-dönüşteki ortalama hızı saatte kaç km'dir?",
      "A car drives a {d} km road at {v1} km/h and comes back the same way at {v2} km/h. What is its average speed for the round trip, in km/h?",
      "Ein Auto fährt eine {d} km lange Strecke mit {v1} km/h hin und mit {v2} km/h zurück. Wie groß ist die Durchschnittsgeschwindigkeit für Hin- und Rückfahrt in km/h?"),
    steps: {
      tr: ["Ortalama hız = toplam yol / toplam süre.", "Gidiş {d}/{v1} = {=d/v1} saat, dönüş {d}/{v2} = {=d/v2} saat; toplam yol {=2*d} km.", "{=2*d} / {=d/v1+d/v2} = {x} km/sa. (Sık hata: iki hızın ortalamasını almak.)"],
      en: ["Average speed = total distance / total time.", "There {d}/{v1} = {=d/v1} h, back {d}/{v2} = {=d/v2} h; total distance {=2*d} km.", "{=2*d} / {=d/v1+d/v2} = {x} km/h. (Common mistake: averaging the two speeds.)"],
      de: ["Durchschnittsgeschwindigkeit = Gesamtweg / Gesamtzeit.", "Hin {d}/{v1} = {=d/v1} h, zurück {d}/{v2} = {=d/v2} h; Gesamtweg {=2*d} km.", "{=2*d} / {=d/v1+d/v2} = {x} km/h. (Häufiger Fehler: die beiden Geschwindigkeiten mitteln.)"],
    },
    // Kurgular: ortalama hız, hedef ortalama için gereken not, ardışık sayıların ortalaması, ayrılan kişinin yaşı, ağırlıklı ders ortalaması
    scenarios: [
      {},
      { vars: { n: { min: 3, max: 5 }, o: { min: 55, max: 75 }, h: { min: 2, max: 10 }, x: "(n + 1) * (o + h) - n * o", d1: "o + h", d2: "n * h", d3: "o + (n + 1) * h - 1", d4: "(n + 1) * (o + h) - n * o - n" },
        where: ["x <= 100", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrencinin ilk {n} sınavının ortalaması {o} puandır. Bir sınav daha girip ortalamasını {=o+h} yapmak istiyor. Bu sınavdan kaç alması gerekir?",
          "The mean of a student's first {n} exams is {o}. She wants to raise her mean to {=o+h} with one more exam. What mark does she need?",
          "Der Mittelwert der ersten {n} Prüfungen eines Schülers ist {o}. Mit einer weiteren Prüfung will er auf {=o+h} kommen. Wie viele Punkte braucht er?"),
        steps: {
          tr: ["İstenen toplam: {=n+1} · {=o+h} = {=(n+1)*(o+h)}.", "Şu anki toplam: {n} · {o} = {=n*o}.", "Gereken not: {=(n+1)*(o+h)} − {=n*o} = {x}. (Sık hata: yalnız {=o+h} almak yeterli sanmak.)"],
          en: ["Required total: {=n+1} · {=o+h} = {=(n+1)*(o+h)}.", "Current total: {n} · {o} = {=n*o}.", "Mark needed: {=(n+1)*(o+h)} − {=n*o} = {x}. (Common mistake: thinking {=o+h} is enough.)"],
          de: ["Nötige Summe: {=n+1} · {=o+h} = {=(n+1)*(o+h)}.", "Bisherige Summe: {n} · {o} = {=n*o}.", "Benötigt: {=(n+1)*(o+h)} − {=n*o} = {x}. (Häufiger Fehler: {=o+h} für ausreichend halten.)"],
        } },
      { vars: { a: { min: 3, max: 40 }, n: { values: [5, 7, 9, 11] }, x: "a + (n - 1) / 2", d1: "a + n / 2", d2: "a + n", d3: "n * a", d4: "a + (n - 1) / 2 + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "En küçüğü {a} olan ardışık {n} tam sayının aritmetik ortalaması kaçtır?",
          "What is the mean of {n} consecutive integers, the smallest of which is {a}?",
          "Wie groß ist der Mittelwert von {n} aufeinanderfolgenden ganzen Zahlen, deren kleinste {a} ist?"),
        steps: {
          tr: ["Ardışık sayılar eşit aralıklıdır; ortalama, en küçük ile en büyüğün ortalamasıdır.", "En büyük: {a} + {=n-1} = {=a+n-1}.", "Ortalama: ({a} + {=a+n-1}) / 2 = {x}."],
          en: ["Consecutive numbers are equally spaced; the mean is the mean of the smallest and the largest.", "Largest: {a} + {=n-1} = {=a+n-1}.", "Mean: ({a} + {=a+n-1}) / 2 = {x}."],
          de: ["Aufeinanderfolgende Zahlen haben gleiche Abstände; der Mittelwert ist das Mittel von kleinster und größter.", "Größte: {a} + {=n-1} = {=a+n-1}.", "Mittelwert: ({a} + {=a+n-1}) / 2 = {x}."],
        } },
      { vars: { n: { min: 5, max: 10 }, o: { min: 20, max: 35 }, k: { min: 1, max: 3 }, x: "n * o - (n - 1) * (o - k)", d1: "o - k", d2: "o + k", d3: "n * k", d4: "n * o - (n - 1) * (o - k) - n" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} kişilik bir ekibin yaş ortalaması {o} olarak hesaplanmıştır. Ekipten bir kişi ayrılınca kalanların yaş ortalaması {k} azalıyor. Ayrılan kişi kaç yaşındadır?",
          "The mean age of a team of {n} people is {o}. When one person leaves, the mean age of the rest drops by {k}. How old is the person who left?",
          "Das Durchschnittsalter eines Teams von {n} Personen ist {o}. Als eine Person geht, sinkt der Durchschnitt der übrigen um {k}. Wie alt ist die Person, die gegangen ist?"),
        steps: {
          tr: ["Önceki toplam: {n} · {o} = {=n*o}.", "Sonraki toplam: {=n-1} · {=o-k} = {=(n-1)*(o-k)}.", "Ayrılanın yaşı: {=n*o} − {=(n-1)*(o-k)} = {x}."],
          en: ["Total before: {n} · {o} = {=n*o}.", "Total after: {=n-1} · {=o-k} = {=(n-1)*(o-k)}.", "Age of the one who left: {=n*o} − {=(n-1)*(o-k)} = {x}."],
          de: ["Summe vorher: {n} · {o} = {=n*o}.", "Summe nachher: {=n-1} · {=o-k} = {=(n-1)*(o-k)}.", "Alter der Person: {=n*o} − {=(n-1)*(o-k)} = {x}."],
        } },
      { vars: { a: { min: 50, max: 95 }, b: { min: 50, max: 95 }, c: { min: 50, max: 95 }, p: { values: [2, 3, 4] }, q: { values: [1, 2, 3] }, r: { values: [1, 2] },
          x: "(p * a + q * b + r * c) / (p + q + r)", d1: "(a + b + c) / 3", d2: "(p * a + q * b + r * c) / (p + q + r) - 3", d3: "max(a, max(b, c))", d4: "(p * a + q * b + r * c) / (p + q + r) + 3" },
        where: ["x == round(x)", "p != q", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir okulda dönem ortalaması, haftada {p} saat olan matematikten, {q} saat olan fizikten ve {r} saat olan coğrafyadan alınan notların ders saatiyle ağırlıklandırılmasıyla hesaplanıyor. Notları sırasıyla {a}, {b} ve {c} olan bir öğrencinin ortalaması kaçtır?",
          "At a school, the term average weights each mark by the weekly hours: maths has {p} hours, physics {q} hours and geography {r} hours. A student's marks are {a}, {b} and {c} in that order. What is the average?",
          "An einer Schule wird der Schnitt nach Wochenstunden gewichtet: Mathe {p} Stunden, Physik {q} Stunden, Erdkunde {r} Stunden. Die Noten einer Schülerin sind der Reihe nach {a}, {b} und {c}. Wie groß ist der Schnitt?"),
        steps: {
          tr: ["Ağırlıklı toplam: {p} · {a} + {q} · {b} + {r} · {c} = {=p*a+q*b+r*c}.", "Ağırlıkların toplamı: {p} + {q} + {r} = {=p+q+r}.", "Ortalama: {=p*a+q*b+r*c} / {=p+q+r} = {x}. (Sık hata: notları ağırlıksız ortalamak.)"],
          en: ["Weighted sum: {p} · {a} + {q} · {b} + {r} · {c} = {=p*a+q*b+r*c}.", "Sum of the weights: {p} + {q} + {r} = {=p+q+r}.", "Average: {=p*a+q*b+r*c} / {=p+q+r} = {x}. (Common mistake: averaging the marks without weights.)"],
          de: ["Gewichtete Summe: {p} · {a} + {q} · {b} + {r} · {c} = {=p*a+q*b+r*c}.", "Summe der Gewichte: {p} + {q} + {r} = {=p+q+r}.", "Schnitt: {=p*a+q*b+r*c} / {=p+q+r} = {x}. (Häufiger Fehler: ungewichtet mitteln.)"],
        } },
    ],
  });
})();
