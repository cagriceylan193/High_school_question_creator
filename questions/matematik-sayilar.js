// MATEMATİK · TYT temel matematik — Sayılar, bölünebilme, EBOB ve EKOK (ilk matematik ailesi, #212).
//   Üç kalıp (her biri kendi ailesi: kurguları ayrı durumlar olduğundan bir testte üçü birden çıkabilir): kolay (EBOB ya da EKOK'u doğrudan bulma), orta (kalanlı sayma, EBOB·EKOK = a·b,
//   çevreye eşit aralıklı dikim, pistte buluşma), zor (iki adım: üç sayının EKOK'u + basamak koşulu, döşeme +
//   maliyet, küp oluşturma, belli sürede kaç kez buluşma, üç varilin EBOB'u + toplam kap).
// Matematik kalıpları fizik kalıplarıyla aynı motoru kullanır: subject "matematik", konu anahtarları "mat-" ile başlar.
// Bu sorular YKS 2027 (TYT) içindir; Maarif 9. sınıf programında karşılığı ayrıca eşlenmedi
// (questions/_mufredat-matematik.js: 0 = yalnız TYT'de çıkar).
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Cevaplar kodla hesaplanır; tools/solvers-matematik-sayilar.js bağımsız olarak (deneme yoluyla) yeniden hesaplar.
// Çeldiriciler d1…d4 değişkenlerinde; 'where' koşulları hepsinin birbirinden ve doğru cevaptan farklı olmasını sağlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-sayilar", grade: 9, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`(${exprs[i]}) != (${exprs[j]})`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const DK = { tr: "dakika", en: "min", de: "min" };
  const SN = { tr: "saniye", en: "s", de: "s" };

  // ---------- 1) Kolay: EBOB ya da EKOK'u doğrudan bulma ----------
  add({
    id: "mat-tyt-ebob-ekok-dogrudan", level: 1,
    vars: {
      a: { values: [6, 8, 9, 10, 12, 15, 18] },
      b: { values: [4, 6, 10, 12, 14, 15, 16, 20, 24] },
      x: "lcm(a, b)", d1: "a * b", d2: "gcd(a, b)", d3: "a + b", d4: "lcm(a, b) + min(a, b)",
    },
    where: ["a != b", "gcd(a, b) > 1", "lcm(a, b) != max(a, b)", ...distinct(ANS)],
    answer: "x", unit: DK, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir otogardan A firmasının otobüsleri {a} dakikada bir, B firmasının otobüsleri {b} dakikada bir kalkıyor. İki firmanın otobüsleri saat 08.00'de birlikte kalktığına göre en az kaç dakika sonra yeniden birlikte kalkarlar?",
      "At a bus station, company A's buses leave every {a} minutes and company B's buses leave every {b} minutes. Buses of both companies leave together at 08:00. After at least how many minutes do they leave together again?",
      "An einem Busbahnhof fahren die Busse von Firma A alle {a} Minuten und die von Firma B alle {b} Minuten ab. Um 8:00 Uhr fahren Busse beider Firmen gemeinsam ab. Nach frühestens wie vielen Minuten fahren sie wieder gemeinsam ab?"),
    steps: {
      tr: ["Birlikte kalkış süresi hem {a} hem {b} sayısının katı olmalı; en küçüğü aranır: EKOK({a}, {b}).", "{a} ve {b} sayılarının ortak bölenlerinin en büyüğü {=gcd(a,b)}; EKOK = {a} · {b} / {=gcd(a,b)} = {x}.", "Otobüsler en az {x} dakika sonra yeniden birlikte kalkar. (Sık hata: iki sayıyı çarpmak; bu da ortak kattır ama en küçüğü değildir.)"],
      en: ["The time until they leave together must be a multiple of both {a} and {b}; we need the smallest one: LCM({a}, {b}).", "The greatest common divisor of {a} and {b} is {=gcd(a,b)}; LCM = {a} · {b} / {=gcd(a,b)} = {x}.", "The buses leave together again after at least {x} minutes. (Common mistake: multiplying the numbers; that is a common multiple but not the least one.)"],
      de: ["Die Zeit bis zur gemeinsamen Abfahrt muss ein Vielfaches von {a} und {b} sein; gesucht ist das kleinste: kgV({a}, {b}).", "Der größte gemeinsame Teiler von {a} und {b} ist {=gcd(a,b)}; kgV = {a} · {b} / {=gcd(a,b)} = {x}.", "Die Busse fahren frühestens nach {x} Minuten wieder gemeinsam ab. (Häufiger Fehler: die Zahlen multiplizieren; das ist ein gemeinsames Vielfaches, aber nicht das kleinste.)"],
    },
    // Kurgular: otobüs kalkışları (EKOK), kurdele kesme (EBOB), kare fayans sayısı, öğrenci grupları (EKOK), hediye paketi (EBOB)
    scenarios: [
      {},
      { vars: { g: { values: [6, 8, 12, 18] }, m: { values: [2, 3, 4, 5, 7] }, n: { values: [3, 5, 7, 8, 9] },
          a: "g * m", b: "g * n", x: "g", d1: "g * 2", d2: "g / 2", d3: "m + n", d4: "abs(a - b)" },
        where: ["m < n", "gcd(m, n) == 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir terzinin elinde {a} cm ve {b} cm uzunluğunda iki kurdele var. Terzi iki kurdeleyi de hiç artık kalmayacak biçimde eşit uzunlukta parçalara kesecektir. Bir parçanın uzunluğu en çok kaç cm olabilir?",
          "A tailor has two ribbons, {a} cm and {b} cm long. Both ribbons are to be cut into pieces of equal length with nothing left over. At most how many cm long can one piece be?",
          "Eine Schneiderin hat zwei Bänder von {a} cm und {b} cm Länge. Beide sollen ohne Rest in gleich lange Stücke geschnitten werden. Wie viele cm darf ein Stück höchstens lang sein?"),
        steps: {
          tr: ["Parça uzunluğu hem {a} hem {b} sayısını tam bölmeli; en büyüğü aranır: EBOB({a}, {b}).", "{a} = {g} · {m} ve {b} = {g} · {n}; {m} ile {n} aralarında asal olduğundan EBOB = {g}.", "Bir parça en çok {x} cm olabilir; toplam {=m+n} parça çıkar."],
          en: ["The piece length must divide both {a} and {b}; we need the largest such number: GCD({a}, {b}).", "{a} = {g} · {m} and {b} = {g} · {n}; since {m} and {n} are coprime, GCD = {g}.", "One piece can be at most {x} cm long; there are {=m+n} pieces in total."],
          de: ["Die Stücklänge muss {a} und {b} teilen; gesucht ist die größte solche Zahl: ggT({a}, {b}).", "{a} = {g} · {m} und {b} = {g} · {n}; da {m} und {n} teilerfremd sind, ist ggT = {g}.", "Ein Stück ist höchstens {x} cm lang; insgesamt entstehen {=m+n} Stücke."],
        } },
      { vars: { g: { values: [20, 25, 30, 40, 50, 60] }, m: { values: [2, 3, 4, 5] }, n: { values: [3, 5, 7, 8, 9] },
          a: "g * m", b: "g * n", x: "m * n", d1: "g", d2: "m + n", d3: "2 * (m + n)", d4: "(m + 1) * (n + 1)" },
        where: ["m < n", "gcd(m, n) == 1", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kısa kenarı {a} cm, uzun kenarı {b} cm olan dikdörtgen biçimindeki bir oda zemini, kesilmeden ve boşluk kalmadan birbirinin aynısı olan kare fayanslarla döşenecektir. Fayanslar olabildiğince büyük seçilirse en az kaç fayans kullanılır?",
          "A rectangular room floor with a short side of {a} cm and a long side of {b} cm is to be covered with identical square tiles, without cutting any tile and without gaps. If the tiles are chosen as large as possible, at least how many tiles are used?",
          "Ein rechteckiger Zimmerboden mit der kurzen Seite {a} cm und der langen Seite {b} cm soll lückenlos und ohne Zuschneiden mit gleichen quadratischen Fliesen belegt werden. Wie viele Fliesen werden mindestens gebraucht, wenn die Fliesen so groß wie möglich gewählt werden?"),
        steps: {
          tr: ["Fayansın kenarı hem {a} hem {b} sayısını bölmeli; en büyüğü EBOB({a}, {b}) = {g} cm.", "Kısa kenara {a} / {g} = {m}, uzun kenara {b} / {g} = {n} fayans sığar.", "Fayans sayısı: {m} · {n} = {x}."],
          en: ["The tile side must divide both {a} and {b}; the largest is GCD({a}, {b}) = {g} cm.", "{a} / {g} = {m} tiles fit along the short side and {b} / {g} = {n} along the long side.", "Number of tiles: {m} · {n} = {x}."],
          de: ["Die Fliesenkante muss {a} und {b} teilen; die größte ist ggT({a}, {b}) = {g} cm.", "An die kurze Seite passen {a} / {g} = {m}, an die lange {b} / {g} = {n} Fliesen.", "Anzahl der Fliesen: {m} · {n} = {x}."],
        } },
      { vars: { a: { values: [4, 6, 8, 9, 10, 12] }, b: { values: [6, 10, 14, 15, 16, 18] },
          x: "lcm(a, b)", d1: "a * b", d2: "gcd(a, b)", d3: "a + b", d4: "lcm(a, b) + a" },
        where: ["a < b", "gcd(a, b) > 1", "lcm(a, b) != b", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir okulun öğrencileri tören için {a} kişilik ya da {b} kişilik sıralara dizildiğinde hiçbir öğrenci açıkta kalmıyor. Bu okulda en az kaç öğrenci vardır?",
          "For a ceremony, the students of a school can be lined up in rows of {a} or in rows of {b} with no student left over. At least how many students does the school have?",
          "Die Schülerinnen und Schüler einer Schule lassen sich für eine Feier in Reihen zu {a} oder zu {b} Personen aufstellen, ohne dass jemand übrig bleibt. Wie viele Schülerinnen und Schüler hat die Schule mindestens?"),
        steps: {
          tr: ["Öğrenci sayısı hem {a} hem {b} sayısının katıdır; en küçüğü EKOK({a}, {b}).", "EBOB({a}, {b}) = {=gcd(a,b)} olduğundan EKOK = {a} · {b} / {=gcd(a,b)} = {x}.", "Okulda en az {x} öğrenci vardır."],
          en: ["The number of students is a multiple of both {a} and {b}; the least one is LCM({a}, {b}).", "Since GCD({a}, {b}) = {=gcd(a,b)}, LCM = {a} · {b} / {=gcd(a,b)} = {x}.", "The school has at least {x} students."],
          de: ["Die Schülerzahl ist ein Vielfaches von {a} und {b}; das kleinste ist kgV({a}, {b}).", "Da ggT({a}, {b}) = {=gcd(a,b)}, ist kgV = {a} · {b} / {=gcd(a,b)} = {x}.", "Die Schule hat mindestens {x} Schülerinnen und Schüler."],
        } },
      { vars: { g: { values: [4, 6, 8, 9, 12] }, m: { values: [3, 4, 5, 7] }, n: { values: [5, 7, 8, 9] },
          a: "g * m", b: "g * n", x: "g", d1: "lcm(a, b)", d2: "m + n", d3: "b - a", d4: "m * n" },
        where: ["m < n", "gcd(m, n) == 1", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğretmen {a} kurşun kalem ve {b} silgiyi, hiç artmayacak biçimde ve her öğrenciye eşit sayıda kalem ile eşit sayıda silgi düşecek şekilde öğrencilere dağıtacaktır. Bu dağıtım en çok kaç öğrenciye yapılabilir?",
          "A teacher will hand out {a} pencils and {b} erasers to students so that nothing is left over and every student gets the same number of pencils and the same number of erasers. To at most how many students can this be done?",
          "Eine Lehrerin verteilt {a} Bleistifte und {b} Radiergummis so an Schülerinnen und Schüler, dass nichts übrig bleibt und alle gleich viele Bleistifte und gleich viele Radiergummis bekommen. An höchstens wie viele Kinder ist das möglich?"),
        steps: {
          tr: ["Öğrenci sayısı hem {a} hem {b} sayısını bölmeli; en büyüğü EBOB({a}, {b}).", "{a} = {g} · {m}, {b} = {g} · {n} ve {m} ile {n} aralarında asal: EBOB = {g}.", "En çok {x} öğrenciye dağıtılır; her öğrenci {m} kalem ve {n} silgi alır."],
          en: ["The number of students must divide both {a} and {b}; the largest is GCD({a}, {b}).", "{a} = {g} · {m}, {b} = {g} · {n}, and {m} and {n} are coprime: GCD = {g}.", "At most {x} students; each gets {m} pencils and {n} erasers."],
          de: ["Die Anzahl der Kinder muss {a} und {b} teilen; die größte ist ggT({a}, {b}).", "{a} = {g} · {m}, {b} = {g} · {n}, und {m} und {n} sind teilerfremd: ggT = {g}.", "Höchstens {x} Kinder; jedes bekommt {m} Bleistifte und {n} Radiergummis."],
        } },
    ],
  });

  // ---------- 2) Orta: kalanlı sayma, EBOB · EKOK = a · b, çevreye dikim, pistte buluşma ----------
  add({
    id: "mat-tyt-ebob-ekok-kalan", level: 2,
    vars: {
      a: { values: [4, 6, 8, 9, 10, 12] }, b: { values: [6, 10, 12, 14, 15, 16, 18] }, r: { min: 1, max: 3 },
      L: "lcm(a, b)", x: "L + r", d1: "L - r", d2: "L", d3: "a * b + r", d4: "L + 2 * r",
    },
    where: ["a < b", "gcd(a, b) > 1", "L != b", "r < a", ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir çiftçi topladığı yumurtaları {a} yumurtalık ya da {b} yumurtalık kolilere yerleştirdiğinde her seferinde {r} yumurta artıyor. Çiftçinin {r} taneden fazla yumurtası olduğuna göre en az kaç yumurtası vardır?",
      "A farmer packs the collected eggs into boxes of {a} or boxes of {b}, and each time {r} eggs are left over. The farmer has more than {r} eggs. At least how many eggs does the farmer have?",
      "Ein Landwirt verpackt die gesammelten Eier in Kartons zu {a} oder zu {b} Stück; jedes Mal bleiben {r} Eier übrig. Er hat mehr als {r} Eier. Wie viele Eier hat er mindestens?"),
    steps: {
      tr: ["Yumurta sayısından {r} çıkarılırsa kalan sayı hem {a} hem {b} ile tam bölünür.", "Bu sayıların en küçüğü (sıfırdan büyük) EKOK({a}, {b}) = {L}.", "Yumurta sayısı en az {L} + {r} = {x}. (Sık hata: kalanı çıkarmak ya da eklemeyi unutmak.)"],
      en: ["If {r} is subtracted from the number of eggs, the result is divisible by both {a} and {b}.", "The smallest positive such number is LCM({a}, {b}) = {L}.", "The number of eggs is at least {L} + {r} = {x}. (Common mistake: subtracting the remainder or forgetting to add it.)"],
      de: ["Zieht man {r} von der Anzahl der Eier ab, ist das Ergebnis durch {a} und {b} teilbar.", "Die kleinste positive solche Zahl ist kgV({a}, {b}) = {L}.", "Die Anzahl der Eier ist mindestens {L} + {r} = {x}. (Häufiger Fehler: den Rest abziehen oder vergessen, ihn zu addieren.)"],
    },
    // Kurgular: yumurta kolisi (fazla), boncuk dizme (eksik), EBOB·EKOK ile ikinci sayı, bahçe çevresine ağaç, koşu pisti
    scenarios: [
      {},
      { vars: { a: { values: [4, 5, 6, 8, 9] }, b: { values: [6, 10, 12, 15] }, r: { min: 1, max: 3 },
          L: "lcm(a, b)", x: "L - r", d1: "L + r", d2: "L", d3: "a * b - r", d4: "L - 2 * r" },
        where: ["a < b", "L != b", "r < a", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ece, elindeki boncukları {a} boncuklu ya da {b} boncuklu bilekliklere dizmek istiyor. İki durumda da son bilekliği tamamlamak için {r} boncuğu eksik kalıyor. Ece'nin en az kaç boncuğu vardır?",
          "Emma wants to thread her beads into bracelets of {a} beads or bracelets of {b} beads. In both cases she is {r} beads short of finishing the last bracelet. At least how many beads does she have?",
          "Lea möchte ihre Perlen zu Armbändern mit {a} oder mit {b} Perlen auffädeln. In beiden Fällen fehlen ihr {r} Perlen, um das letzte Armband fertig zu machen. Wie viele Perlen hat sie mindestens?"),
        steps: {
          tr: ["Boncuk sayısına {r} eklenirse sayı hem {a} hem {b} ile tam bölünür.", "Bu sayıların en küçüğü EKOK({a}, {b}) = {L}.", "Boncuk sayısı en az {L} − {r} = {x}."],
          en: ["If {r} is added to the number of beads, the result is divisible by both {a} and {b}.", "The smallest such number is LCM({a}, {b}) = {L}.", "The number of beads is at least {L} − {r} = {x}."],
          de: ["Addiert man {r} zur Anzahl der Perlen, ist das Ergebnis durch {a} und {b} teilbar.", "Die kleinste solche Zahl ist kgV({a}, {b}) = {L}.", "Die Anzahl der Perlen ist mindestens {L} − {r} = {x}."],
        } },
      { vars: { g: { values: [3, 4, 5, 6, 8] }, p: { values: [2, 3, 4, 5] }, q: { values: [3, 5, 7, 9] },
          a: "g * p", L: "g * p * q", x: "g * q", d1: "L / g", d2: "L - a", d3: "q", d4: "a * q" },
        where: ["p < q", "gcd(p, q) == 1", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki doğal sayının en büyük ortak böleni {g}, en küçük ortak katı {L} sayısıdır. Sayılardan biri {a} olduğuna göre diğeri kaçtır?",
          "The greatest common divisor of two natural numbers is {g} and their least common multiple is {L}. One of the numbers is {a}. What is the other one?",
          "Der größte gemeinsame Teiler zweier natürlicher Zahlen ist {g}, ihr kleinstes gemeinsames Vielfaches ist {L}. Eine der Zahlen ist {a}. Wie lautet die andere?"),
        steps: {
          tr: ["İki sayının çarpımı, EBOB ile EKOK'un çarpımına eşittir: {a} · y = {g} · {L}.", "{g} · {L} = {=g*L}.", "y = {=g*L} / {a} = {x}."],
          en: ["The product of two numbers equals the product of their GCD and LCM: {a} · y = {g} · {L}.", "{g} · {L} = {=g*L}.", "y = {=g*L} / {a} = {x}."],
          de: ["Das Produkt zweier Zahlen ist gleich dem Produkt aus ggT und kgV: {a} · y = {g} · {L}.", "{g} · {L} = {=g*L}.", "y = {=g*L} / {a} = {x}."],
        } },
      { vars: { g: { values: [3, 4, 5, 6, 8, 10] }, m: { values: [2, 3, 4, 5] }, n: { values: [3, 5, 7, 9] },
          a: "g * m", b: "g * n", x: "2 * (m + n)", d1: "m + n", d2: "2 * (m + n) + 4", d3: "2 * (m + n) + 1", d4: "m * n" },
        where: ["m < n", "gcd(m, n) == 1", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenar uzunlukları {a} m ve {b} m olan dikdörtgen biçimindeki bir bahçenin çevresine, aralarındaki uzaklıklar eşit ve olabildiğince büyük olacak biçimde fidan dikilecektir. Bahçenin her köşesine birer fidan dikileceğine göre en az kaç fidan gerekir?",
          "Saplings are to be planted around the edge of a rectangular garden with sides {a} m and {b} m, with equal and as large as possible distances between them. A sapling is planted at each corner of the garden. At least how many saplings are needed?",
          "Um einen rechteckigen Garten mit den Seiten {a} m und {b} m sollen Setzlinge in gleichen, möglichst großen Abständen gepflanzt werden. In jede Ecke kommt ein Setzling. Wie viele Setzlinge werden mindestens gebraucht?"),
        steps: {
          tr: ["Aralık hem {a} hem {b} sayısını bölmeli (köşelerde fidan var); en büyüğü EBOB({a}, {b}) = {g} m.", "Çevre: 2 · ({a} + {b}) = {=2*(a+b)} m.", "Kapalı bir çizgide fidan sayısı aralık sayısına eşittir: {=2*(a+b)} / {g} = {x}. (Sık hata: düz çizgideki gibi 1 eklemek ya da köşeler için 4 eklemek.)"],
          en: ["The spacing must divide both {a} and {b} (there are saplings at the corners); the largest is GCD({a}, {b}) = {g} m.", "Perimeter: 2 · ({a} + {b}) = {=2*(a+b)} m.", "On a closed path, the number of saplings equals the number of gaps: {=2*(a+b)} / {g} = {x}. (Common mistake: adding 1 as on a straight line, or adding 4 for the corners.)"],
          de: ["Der Abstand muss {a} und {b} teilen (in den Ecken stehen Setzlinge); der größte ist ggT({a}, {b}) = {g} m.", "Umfang: 2 · ({a} + {b}) = {=2*(a+b)} m.", "Auf einem geschlossenen Weg ist die Anzahl der Setzlinge gleich der Anzahl der Abstände: {=2*(a+b)} / {g} = {x}. (Häufiger Fehler: wie auf einer Strecke 1 addieren oder 4 für die Ecken addieren.)"],
        } },
      { vars: { a: { values: [40, 45, 48, 50, 60, 72] }, b: { values: [54, 60, 64, 75, 80, 90, 96] },
          L: "lcm(a, b)", x: "L / a", d1: "L / b", d2: "L / gcd(a, b)", d3: "b / gcd(a, b) + 1", d4: "L / a + L / b" },
        where: ["a < b", "L != b", "L <= 1200", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kerem dairesel bir koşu pistinde bir turu {a} saniyede, Zeynep ise {b} saniyede koşuyor. İkisi başlangıç çizgisinden aynı anda ve aynı yönde koşmaya başlıyor. İkisi başlangıç çizgisinde ilk kez yeniden karşılaştığında Kerem kaç tur koşmuş olur?",
          "On a circular running track, Lucas runs one lap in {a} seconds and Mia in {b} seconds. They start together from the start line in the same direction. When they first meet again at the start line, how many laps has Lucas run?",
          "Auf einer runden Laufbahn läuft Felix eine Runde in {a} Sekunden und Marie in {b} Sekunden. Beide starten gleichzeitig an der Startlinie in dieselbe Richtung. Wie viele Runden ist Felix gelaufen, wenn sie sich zum ersten Mal wieder an der Startlinie treffen?"),
        steps: {
          tr: ["İkisinin başlangıç çizgisinde buluştuğu an hem {a} hem {b} saniyenin katıdır; ilki EKOK({a}, {b}) = {L} s.", "Bu sürede Kerem {L} / {a} tur koşar.", "Kerem {x} tur, Zeynep {=L/b} tur koşmuş olur."],
          en: ["The moment they meet at the start line is a multiple of both {a} s and {b} s; the first one is LCM({a}, {b}) = {L} s.", "In this time Lucas runs {L} / {a} laps.", "Lucas has run {x} laps and Mia {=L/b} laps."],
          de: ["Der Zeitpunkt des Treffens an der Startlinie ist ein Vielfaches von {a} s und {b} s; der erste ist kgV({a}, {b}) = {L} s.", "In dieser Zeit läuft Felix {L} / {a} Runden.", "Felix ist {x} Runden gelaufen, Marie {=L/b} Runden."],
        } },
    ],
  });

  // ---------- 3) Zor: iki adım ----------
  add({
    id: "mat-tyt-ebob-ekok-iki-adim", level: 3,
    vars: {
      a: { values: [3, 4, 5, 6] }, b: { values: [4, 6, 8, 9, 10] }, c: { values: [6, 8, 10, 12, 15] }, r: { min: 1, max: 2 },
      L: "lcm(lcm(a, b), c)", k: "ceil((100 - r) / L)", x: "k * L + r",
      d1: "L + r", d2: "x + L", d3: "k * L - r", d4: "a * b * c + r",
    },
    where: ["a < b", "b < c", "L <= 90", "L != c", "x >= 100", "x <= 999", ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{a}, {b} ve {c} ile bölündüğünde her birinden {r} kalanını veren üç basamaklı en küçük doğal sayı kaçtır?",
      "What is the smallest three-digit natural number that leaves a remainder of {r} when divided by each of {a}, {b} and {c}?",
      "Welche ist die kleinste dreistellige natürliche Zahl, die bei Division durch {a}, {b} und {c} jeweils den Rest {r} lässt?"),
    steps: {
      tr: ["Sayıdan {r} çıkarılınca kalan sayı {a}, {b} ve {c} ile tam bölünür, yani EKOK({a}, {b}, {c}) = {L} sayısının katıdır.", "Sayı {L} · k + {r} biçimindedir. Üç basamaklı olması için {L} · k + {r} ≥ 100 olmalı; en küçük k = {k}.", "Sayı: {L} · {k} + {r} = {x}."],
      en: ["Subtracting {r} gives a number divisible by {a}, {b} and {c}, i.e. a multiple of LCM({a}, {b}, {c}) = {L}.", "The number has the form {L} · k + {r}. For three digits we need {L} · k + {r} ≥ 100; the smallest k is {k}.", "Number: {L} · {k} + {r} = {x}."],
      de: ["Zieht man {r} ab, ist die Zahl durch {a}, {b} und {c} teilbar, also ein Vielfaches von kgV({a}, {b}, {c}) = {L}.", "Die Zahl hat die Form {L} · k + {r}. Für drei Stellen muss {L} · k + {r} ≥ 100 sein; das kleinste k ist {k}.", "Zahl: {L} · {k} + {r} = {x}."],
    },
    // Kurgular: üç basamaklı sayı (EKOK + basamak), döşeme + maliyet (EBOB + çarpma), küp oluşturma (EKOK + hacim),
    // üç lamba belli sürede (EKOK + bölme), üç varil (EBOB + toplam)
    scenarios: [
      {},
      { vars: { g: { values: [20, 25, 30, 40, 50] }, m: { values: [3, 4, 5] }, n: { values: [5, 7, 8, 9] }, f: { values: [15, 20, 25, 30, 40] },
          a: "g * m", b: "g * n", x: "m * n * f", d1: "g * f", d2: "(m + n) * f", d3: "(m + 1) * (n + 1) * f", d4: "m * n * f * 2" },
        where: ["m < n", "gcd(m, n) == 1", ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenarları {a} cm ve {b} cm olan dikdörtgen biçimindeki bir balkon zemini, kesilmeden ve boşluk kalmadan olabildiğince büyük, birbirinin aynısı kare karolarla döşenecektir. Karoların tanesi {f} TL olduğuna göre karolar için en az kaç TL ödenir?",
          "A rectangular balcony floor with sides {a} cm and {b} cm is to be covered, without cutting and without gaps, with identical square tiles that are as large as possible. One tile costs {f} TL. At least how many TL are paid for the tiles?",
          "Ein rechteckiger Balkonboden mit den Seiten {a} cm und {b} cm soll ohne Zuschneiden und lückenlos mit möglichst großen, gleichen quadratischen Platten belegt werden. Eine Platte kostet {f} TL. Wie viele TL kosten die Platten mindestens?"),
        steps: {
          tr: ["Karonun kenarı EBOB({a}, {b}) = {g} cm olur.", "Karo sayısı: ({a} / {g}) · ({b} / {g}) = {m} · {n} = {=m*n}.", "Ödenecek tutar: {=m*n} · {f} = {x} TL."],
          en: ["The tile side is GCD({a}, {b}) = {g} cm.", "Number of tiles: ({a} / {g}) · ({b} / {g}) = {m} · {n} = {=m*n}.", "Amount paid: {=m*n} · {f} = {x} TL."],
          de: ["Die Plattenkante ist ggT({a}, {b}) = {g} cm.", "Anzahl der Platten: ({a} / {g}) · ({b} / {g}) = {m} · {n} = {=m*n}.", "Kosten: {=m*n} · {f} = {x} TL."],
        } },
      { vars: { a: { values: [2, 3, 4, 5, 6] }, b: { values: [4, 6, 8, 9, 10] }, c: { values: [6, 8, 10, 12, 15] },
          L: "lcm(lcm(a, b), c)", x: "L * L * L / (a * b * c)", d1: "L", d2: "L * L / (a * b)", d3: "a * b * c", d4: "x * 2" },
        where: ["a < b", "b < c", "L <= 30", "L != c", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Boyutları {a} cm, {b} cm ve {c} cm olan dikdörtgenler prizması biçimindeki tahta bloklar aynı yönde yan yana ve üst üste konarak içi dolu bir küp yapılacaktır. Bu iş için en az kaç blok gerekir?",
          "Wooden blocks shaped like rectangular boxes measuring {a} cm, {b} cm and {c} cm are placed side by side and on top of each other, all in the same orientation, to build a solid cube. At least how many blocks are needed?",
          "Holzklötze in Form eines Quaders mit den Maßen {a} cm, {b} cm und {c} cm werden gleich ausgerichtet neben- und aufeinandergelegt, sodass ein massiver Würfel entsteht. Wie viele Klötze braucht man mindestens?"),
        steps: {
          tr: ["Küpün kenarı {a}, {b} ve {c} sayılarının ortak katı olmalı; en küçüğü EKOK({a}, {b}, {c}) = {L} cm.", "Küpün hacmi {L}³ = {=L*L*L} cm³, bir bloğun hacmi {a} · {b} · {c} = {=a*b*c} cm³.", "Blok sayısı: {=L*L*L} / {=a*b*c} = {x}."],
          en: ["The cube's edge must be a common multiple of {a}, {b} and {c}; the smallest is LCM({a}, {b}, {c}) = {L} cm.", "Volume of the cube: {L}³ = {=L*L*L} cm³; volume of one block: {a} · {b} · {c} = {=a*b*c} cm³.", "Number of blocks: {=L*L*L} / {=a*b*c} = {x}."],
          de: ["Die Würfelkante muss ein gemeinsames Vielfaches von {a}, {b} und {c} sein; das kleinste ist kgV({a}, {b}, {c}) = {L} cm.", "Würfelvolumen: {L}³ = {=L*L*L} cm³; Volumen eines Klotzes: {a} · {b} · {c} = {=a*b*c} cm³.", "Anzahl der Klötze: {=L*L*L} / {=a*b*c} = {x}."],
        } },
      { vars: { a: { values: [4, 6, 8, 9] }, b: { values: [6, 10, 12, 15] }, c: { values: [10, 12, 18, 20] }, M: { values: [10, 15, 20, 30] },
          L: "lcm(lcm(a, b), c)", x: "floor(M * 60 / L)", d1: "x + 1", d2: "floor(M * 60 / lcm(a, b))", d3: "floor(M * 60 / c)", d4: "L" },
        where: ["a < b", "b < c", "L <= 180", "L != c", "x >= 2", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kavşaktaki üç uyarı lambasından ilki {a} saniyede bir, ikincisi {b} saniyede bir, üçüncüsü {c} saniyede bir yanıp sönüyor. Üç lamba saat 20.00'de birlikte yandıktan sonraki {M} dakika içinde üçü birlikte kaç kez daha yanar?",
          "At a junction, the first of three warning lights flashes every {a} seconds, the second every {b} seconds and the third every {c} seconds. After all three flash together at 20:00, how many more times do they flash together within the next {M} minutes?",
          "An einer Kreuzung blinkt die erste von drei Warnleuchten alle {a} Sekunden, die zweite alle {b} Sekunden und die dritte alle {c} Sekunden. Wie oft blinken alle drei in den {M} Minuten nach dem gemeinsamen Blinken um 20:00 Uhr noch gemeinsam?"),
        steps: {
          tr: ["Üçünün birlikte yandığı anlar EKOK({a}, {b}, {c}) = {L} saniyede bir tekrarlanır.", "{M} dakika = {=M*60} saniye.", "Bu sürede {=M*60} / {L} sayısının tam kısmı kadar, yani {x} kez daha birlikte yanarlar (20.00'deki yanma sayılmaz)."],
          en: ["The moments when all three flash together repeat every LCM({a}, {b}, {c}) = {L} seconds.", "{M} minutes = {=M*60} seconds.", "In this time they flash together the whole-number part of {=M*60} / {L} times, i.e. {x} more times (the flash at 20:00 is not counted)."],
          de: ["Die Zeitpunkte, an denen alle drei gemeinsam blinken, wiederholen sich alle kgV({a}, {b}, {c}) = {L} Sekunden.", "{M} Minuten = {=M*60} Sekunden.", "In dieser Zeit blinken sie so oft gemeinsam wie der ganzzahlige Teil von {=M*60} / {L}, also noch {x}-mal (das Blinken um 20:00 Uhr zählt nicht)."],
        } },
      { vars: { g: { values: [5, 6, 8, 10, 12, 15] }, p: { values: [2, 3, 4] }, q: { values: [5, 7] }, s: { values: [9, 11, 13] },
          a: "g * p", b: "g * q", c: "g * s", x: "p + q + s", d1: "g", d2: "x * g", d3: "lcm(lcm(p, q), s)", d4: "x + 3" },
        where: ["gcd(gcd(p, q), s) == 1", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir zeytinyağı üreticisinin üç varilinde {a} litre, {b} litre ve {c} litre yağ var. Yağlar, karıştırılmadan ve hiç artmadan, birbirinin aynısı ve olabildiğince büyük bidonlara doldurulacaktır. Tüm bidonlar tam dolu olacağına göre en az kaç bidon gerekir?",
          "An olive oil producer has {a} litres, {b} litres and {c} litres of oil in three barrels. Without mixing and without any oil left over, the oil is to be filled into identical cans that are as large as possible. All cans will be completely full. At least how many cans are needed?",
          "Ein Olivenölhersteller hat in drei Fässern {a} Liter, {b} Liter und {c} Liter Öl. Das Öl soll ungemischt und ohne Rest in gleiche, möglichst große Kanister gefüllt werden. Alle Kanister sind ganz voll. Wie viele Kanister braucht man mindestens?"),
        steps: {
          tr: ["Bidonun hacmi {a}, {b} ve {c} sayılarını bölmeli; en büyüğü EBOB({a}, {b}, {c}) = {g} litre.", "Her varil için bidon sayısı: {a} / {g} = {p}, {b} / {g} = {q}, {c} / {g} = {s}.", "Toplam: {p} + {q} + {s} = {x} bidon."],
          en: ["The can volume must divide {a}, {b} and {c}; the largest is GCD({a}, {b}, {c}) = {g} litres.", "Cans per barrel: {a} / {g} = {p}, {b} / {g} = {q}, {c} / {g} = {s}.", "Total: {p} + {q} + {s} = {x} cans."],
          de: ["Das Kanistervolumen muss {a}, {b} und {c} teilen; das größte ist ggT({a}, {b}, {c}) = {g} Liter.", "Kanister je Fass: {a} / {g} = {p}, {b} / {g} = {q}, {c} / {g} = {s}.", "Insgesamt: {p} + {q} + {s} = {x} Kanister."],
        } },
    ],
  });
  // ---------- 4) Kolay: bölünebilme kuralları (rakam bulma) ----------
  add({
    id: "mat-tyt-bolunebilme-rakam", level: 1,
    vars: {
      p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: { min: 0, max: 9 },
      x: "(9 - (p + q + r) % 9) % 9", d1: "9 - x", d2: "(x + 4) % 9 + 1", d3: "(3 - (p + q + r) % 3) % 3", d4: "(x + 6) % 9 + 1",
    },
    where: ["(p + q + r) % 9 != 0", "d3 != x", ...distinct(ANS), "x >= 1", "d1 >= 1", "d2 >= 1", "d3 >= 1", "d4 >= 1"],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Dört basamaklı {p}a{q}{r} sayısı 9 ile tam bölünebildiğine göre a rakamı kaçtır?",
      "The four-digit number {p}a{q}{r} is divisible by 9. What is the digit a?",
      "Die vierstellige Zahl {p}a{q}{r} ist durch 9 teilbar. Welche Ziffer ist a?"),
    steps: {
      tr: ["Bir sayı 9 ile bölünebiliyorsa rakamları toplamı 9'un katıdır.", "Rakamlar toplamı: {p} + a + {q} + {r} = {=p+q+r} + a.", "{=p+q+r} + a sayısının 9'un katı olması için a = {x} olmalıdır."],
      en: ["A number is divisible by 9 when the sum of its digits is a multiple of 9.", "Sum of the digits: {p} + a + {q} + {r} = {=p+q+r} + a.", "For {=p+q+r} + a to be a multiple of 9, a must be {x}."],
      de: ["Eine Zahl ist durch 9 teilbar, wenn ihre Quersumme ein Vielfaches von 9 ist.", "Quersumme: {p} + a + {q} + {r} = {=p+q+r} + a.", "Damit {=p+q+r} + a ein Vielfaches von 9 ist, muss a = {x} sein."],
    },
    // Kurgular: 9 ile bölünebilme, 3 ile bölünebilme (en büyük a), 4 ile bölünebilme (a değerlerinin toplamı),
    // 9 ile bölümden kalan (rakam toplamı), 10 ve 3 ile bölünebilen rakamları farklı sayı (kaç farklı a)
    scenarios: [
      {},
      { vars: { p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: { min: 0, max: 9 },
          x: "9 - (p + q + r) % 3", d1: "(3 - (p + q + r) % 3) % 3", d2: "x - 3", d3: "x - 2", d4: "x - 1" },
        where: ["(p + q + r + x) % 3 == 0", ...distinct(ANS), "d1 >= 1", "d2 >= 1", "d3 >= 1", "d4 >= 1"],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dört basamaklı {p}{q}a{r} sayısı 3 ile tam bölünebilmektedir. Buna göre a rakamının alabileceği en büyük değer kaçtır?",
          "The four-digit number {p}{q}a{r} is divisible by 3. What is the greatest value the digit a can take?",
          "Die vierstellige Zahl {p}{q}a{r} ist durch 3 teilbar. Welchen größten Wert kann die Ziffer a annehmen?"),
        steps: {
          tr: ["3 ile bölünebilme için rakamlar toplamı 3'ün katı olmalı: {=p+q+r} + a.", "a = 0, 1, …, 9 içinde {=p+q+r} + a toplamını 3'ün katı yapan değerler 3'er artar.", "En büyüğü a = {x}."],
          en: ["For divisibility by 3, the digit sum must be a multiple of 3: {=p+q+r} + a.", "Among a = 0, 1, …, 9, the values that make {=p+q+r} + a a multiple of 3 go up in steps of 3.", "The greatest is a = {x}."],
          de: ["Für Teilbarkeit durch 3 muss die Quersumme ein Vielfaches von 3 sein: {=p+q+r} + a.", "Unter a = 0, 1, …, 9 wachsen die passenden Werte in Dreierschritten.", "Der größte ist a = {x}."],
        } },
      { vars: { p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: { values: [0, 2, 4, 6, 8] },
          x: "if(r % 4 == 0, 0 + 2 + 4 + 6 + 8, 1 + 3 + 5 + 7 + 9)", d1: "if(r % 4 == 0, 1 + 3 + 5 + 7 + 9, 0 + 2 + 4 + 6 + 8)", d2: "45", d3: "x / 5", d4: "x + 10" },
        where: [...distinct(ANS), "d3 >= 1"],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir çelik kasanın şifresi, 4 ile tam bölünebilen {p}{q}a{r} biçiminde dört basamaklı bir sayıdır. Kasanın sahibi yalnız a rakamını unutmuştur. Denemesi gereken a rakamlarının toplamı kaçtır?",
          "The code of a safe is a four-digit number of the form {p}{q}a{r} that is divisible by 4. The owner has forgotten only the digit a. What is the sum of the digits a that the owner has to try?",
          "Der Code eines Tresors ist eine durch 4 teilbare vierstellige Zahl der Form {p}{q}a{r}. Die Besitzerin hat nur die Ziffer a vergessen. Wie groß ist die Summe der Ziffern a, die sie ausprobieren muss?"),
        steps: {
          tr: ["4 ile bölünebilme için son iki basamağın oluşturduğu a{r} sayısı 4'ün katı olmalıdır.", "{if:r % 4 == 0|Son rakam {r} iken a çift olmalı: a = 0, 2, 4, 6, 8.|Son rakam {r} iken a tek olmalı: a = 1, 3, 5, 7, 9.}", "Toplam: {x}."],
          en: ["For divisibility by 4, the two-digit number a{r} formed by the last two digits must be a multiple of 4.", "{if:r % 4 == 0|With last digit {r}, a must be even: a = 0, 2, 4, 6, 8.|With last digit {r}, a must be odd: a = 1, 3, 5, 7, 9.}", "Sum: {x}."],
          de: ["Für Teilbarkeit durch 4 muss die aus den letzten beiden Ziffern gebildete Zahl a{r} ein Vielfaches von 4 sein.", "{if:r % 4 == 0|Mit Endziffer {r} muss a gerade sein: a = 0, 2, 4, 6, 8.|Mit Endziffer {r} muss a ungerade sein: a = 1, 3, 5, 7, 9.}", "Summe: {x}."],
        } },
      { vars: { p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: { min: 0, max: 9 }, s: { min: 0, max: 9 },
          x: "(p + q + r + s) % 9", d1: "(p + q + r + s) % 3", d2: "s % 9", d3: "9 - x", d4: "(10 * r + s) % 9 + 1" },
        where: ["x >= 2", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dört basamaklı {p}{q}{r}{s} sayısının 9 ile bölümünden kalan kaçtır?",
          "What is the remainder when the four-digit number {p}{q}{r}{s} is divided by 9?",
          "Welchen Rest lässt die vierstellige Zahl {p}{q}{r}{s} bei Division durch 9?"),
        steps: {
          tr: ["Bir sayının 9 ile bölümünden kalan, rakamları toplamının 9 ile bölümünden kalana eşittir.", "Rakamlar toplamı: {p} + {q} + {r} + {s} = {=p+q+r+s}.", "{=p+q+r+s} sayısının 9 ile bölümünden kalan {x}."],
          en: ["The remainder of a number on division by 9 equals the remainder of its digit sum on division by 9.", "Digit sum: {p} + {q} + {r} + {s} = {=p+q+r+s}.", "{=p+q+r+s} leaves a remainder of {x} on division by 9."],
          de: ["Der Rest einer Zahl bei Division durch 9 ist gleich dem Rest ihrer Quersumme.", "Quersumme: {p} + {q} + {r} + {s} = {=p+q+r+s}.", "{=p+q+r+s} lässt bei Division durch 9 den Rest {x}."],
        } },
      { vars: { p: { min: 1, max: 9 },
          x: "3 - if(p % 3 == 0, 1, 0)", d1: "x + 1", d2: "x + 2", d3: "x + 3", d4: "x - 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Rakamları birbirinden farklı üç basamaklı {p}ab sayısı hem 10 hem 3 ile tam bölünebilmektedir. Buna göre a rakamı kaç farklı değer alabilir?",
          "The three-digit number {p}ab has all different digits and is divisible by both 10 and 3. How many different values can the digit a take?",
          "Die dreistellige Zahl {p}ab hat lauter verschiedene Ziffern und ist durch 10 und durch 3 teilbar. Wie viele verschiedene Werte kann die Ziffer a annehmen?"),
        steps: {
          tr: ["10 ile bölünebilme için son rakam b = 0 olmalı; rakamlar farklı olduğundan a ≠ 0 ve a ≠ {p}.", "3 ile bölünebilme için {p} + a + 0 toplamı 3'ün katı olmalı.", "a = 1, …, 9 arasında bu koşulları sağlayan {x} değer vardır."],
          en: ["For divisibility by 10, the last digit must be b = 0; since the digits are different, a ≠ 0 and a ≠ {p}.", "For divisibility by 3, {p} + a + 0 must be a multiple of 3.", "Among a = 1, …, 9 there are {x} values that satisfy these conditions."],
          de: ["Für Teilbarkeit durch 10 muss die letzte Ziffer b = 0 sein; da alle Ziffern verschieden sind, gilt a ≠ 0 und a ≠ {p}.", "Für Teilbarkeit durch 3 muss {p} + a + 0 ein Vielfaches von 3 sein.", "Unter a = 1, …, 9 erfüllen {x} Werte diese Bedingungen."],
        } },
    ],
  });
  // ---------- 5) Orta: asal çarpanlara ayırma (bölen sayısı, tam kare, sondaki sıfırlar) ----------
  add({
    id: "mat-tyt-asal-carpan-bolen", level: 2,
    vars: {
      e2: { min: 1, max: 4 }, e3: { min: 1, max: 3 }, e5: { min: 0, max: 2 },
      n: "pow(2, e2) * pow(3, e3) * pow(5, e5)", x: "(e2 + 1) * (e3 + 1) * (e5 + 1)",
      d1: "e2 * e3 * if(e5 == 0, 1, e5)", d2: "e2 + e3 + e5 + 1", d3: "x - 2", d4: "x + if(e5 == 0, 2, e5 + 1)",
    },
    where: ["n <= 3000", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{n} sayısının kaç tane pozitif tam sayı böleni vardır?",
      "How many positive integer divisors does {n} have?",
      "Wie viele positive ganzzahlige Teiler hat {n}?"),
    steps: {
      tr: ["Asal çarpanlarına ayrılır: {n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "Her asalın üssü 1 artırılıp çarpılır: ({e2} + 1) · ({e3} + 1){if:e5 > 0| · ({e5} + 1)|}.", "Pozitif bölen sayısı: {x}. (Sık hata: üsleri 1 artırmadan çarpmak.)"],
      en: ["Prime factorisation: {n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "Add 1 to each exponent and multiply: ({e2} + 1) · ({e3} + 1){if:e5 > 0| · ({e5} + 1)|}.", "Number of positive divisors: {x}. (Common mistake: multiplying the exponents without adding 1.)"],
      de: ["Primfaktorzerlegung: {n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "Jeden Exponenten um 1 erhöhen und multiplizieren: ({e2} + 1) · ({e3} + 1){if:e5 > 0| · ({e5} + 1)|}.", "Anzahl der positiven Teiler: {x}. (Häufiger Fehler: die Exponenten multiplizieren, ohne 1 zu addieren.)"],
    },
    // Kurgular: bölen sayısı, çift bölen sayısı, tam kare yapan en küçük çarpan, asal bölenlerin toplamı,
    // n! sayısının sonundaki sıfırlar
    scenarios: [
      {},
      { vars: { e2: { min: 1, max: 4 }, e3: { min: 1, max: 3 }, e5: { min: 0, max: 2 },
          n: "pow(2, e2) * pow(3, e3) * pow(5, e5)", x: "e2 * (e3 + 1) * (e5 + 1)",
          d1: "(e2 + 1) * (e3 + 1) * (e5 + 1)", d2: "(e3 + 1) * (e5 + 1)", d3: "x / 2", d4: "x + 1" },
        where: ["n <= 3000", "x % 2 == 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} sayısının pozitif bölenlerinden kaç tanesi çift sayıdır?",
          "How many of the positive divisors of {n} are even?",
          "Wie viele der positiven Teiler von {n} sind gerade?"),
        steps: {
          tr: ["{n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "Çift bölen en az bir 2 çarpanı içerir: 2'nin üssü 1, …, {e2} olabilir ({e2} seçenek), diğerleri her zamanki gibi.", "Çift bölen sayısı: {e2} · ({e3} + 1){if:e5 > 0| · ({e5} + 1)|} = {x}."],
          en: ["{n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "An even divisor contains at least one factor 2: the exponent of 2 can be 1, …, {e2} ({e2} choices); the others as usual.", "Number of even divisors: {e2} · ({e3} + 1){if:e5 > 0| · ({e5} + 1)|} = {x}."],
          de: ["{n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "Ein gerader Teiler enthält mindestens einen Faktor 2: Exponent von 2 ist 1, …, {e2} ({e2} Möglichkeiten), die anderen wie üblich.", "Anzahl der geraden Teiler: {e2} · ({e3} + 1){if:e5 > 0| · ({e5} + 1)|} = {x}."],
        } },
      { vars: { e2: { min: 1, max: 5 }, e3: { min: 1, max: 4 }, e5: { min: 0, max: 3 },
          n: "pow(2, e2) * pow(3, e3) * pow(5, e5)", x: "pow(2, e2 % 2) * pow(3, e3 % 2) * pow(5, e5 % 2)",
          d1: "x * 2", d2: "x * 4", d3: "2 * 3 * 5", d4: "x * 9" },
        where: ["n <= 20000", "x > 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} · k sayısı bir doğal sayının karesi olduğuna göre k doğal sayısının alabileceği en küçük değer kaçtır?",
          "{n} · k is the square of a natural number. What is the smallest possible value of the natural number k?",
          "{n} · k ist das Quadrat einer natürlichen Zahl. Welches ist der kleinste mögliche Wert der natürlichen Zahl k?"),
        steps: {
          tr: ["{n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "Tam karede her asalın üssü çift olmalı; üssü tek olan asallar bir kez daha çarpılır.", "En küçük k = {x}."],
          en: ["{n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "In a perfect square every exponent is even; the primes with odd exponents are multiplied in once more.", "Smallest k = {x}."],
          de: ["{n} = 2<sup>{e2}</sup> · 3<sup>{e3}</sup>{if:e5 > 0| · 5<sup>{e5}</sup>|}.", "In einer Quadratzahl sind alle Exponenten gerade; Primzahlen mit ungeradem Exponenten werden noch einmal dazumultipliziert.", "Kleinstes k = {x}."],
        } },
      { vars: { A: { values: [1, 2] }, B: { values: [1, 2] }, C: { values: [0, 1] }, D: { values: [0, 1] },
          n: "pow(2, A) * pow(3, B) * pow(5, C) * pow(7, D) * if(C + D == 0, 11, 1)", x: "2 + 3 + 5 * C + 7 * D + if(C + D == 0, 11, 0)",
          d1: "x + 2", d2: "n - 1", d3: "2 * A + 3 * B + 5 * C + 7 * D + if(C + D == 0, 11, 0)", d4: "x - 2" },
        where: ["n <= 2000", "n > 20", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} sayısının birbirinden farklı asal bölenlerinin toplamı kaçtır?",
          "What is the sum of the distinct prime divisors of {n}?",
          "Wie groß ist die Summe der verschiedenen Primteiler von {n}?"),
        steps: {
          tr: ["{n} sayısı asal çarpanlarına ayrılır.", "Farklı asal bölenler: 2, 3{if:C == 1|, 5|}{if:D == 1|, 7|}{if:C + D == 0|, 11|} (üsler sayılmaz).", "Toplam: {x}. (Sık hata: asalları üsleri kadar tekrar saymak.)"],
          en: ["Factorise {n} into primes.", "Distinct prime divisors: 2, 3{if:C == 1|, 5|}{if:D == 1|, 7|}{if:C + D == 0|, 11|} (exponents do not count).", "Sum: {x}. (Common mistake: counting a prime as many times as its exponent.)"],
          de: ["{n} in Primfaktoren zerlegen.", "Verschiedene Primteiler: 2, 3{if:C == 1|, 5|}{if:D == 1|, 7|}{if:C + D == 0|, 11|} (Exponenten zählen nicht).", "Summe: {x}. (Häufiger Fehler: eine Primzahl so oft zählen wie ihr Exponent.)"],
        } },
      { vars: { m: { min: 12, max: 60 }, x: "floor(m / 5) + floor(m / 25)", d1: "floor(m / 5)", d2: "floor(m / 10)", d3: "x + 1", d4: "floor(m / 2) + floor(m / 5)" },
        where: ["m % 5 != 4", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "1'den {m} sayısına kadar olan doğal sayıların çarpımı olan {m}! sayısının sonunda kaç tane sıfır vardır?",
          "How many zeros are at the end of {m}!, the product of the natural numbers from 1 to {m}?",
          "Wie viele Nullen stehen am Ende von {m}!, dem Produkt der natürlichen Zahlen von 1 bis {m}?"),
        steps: {
          tr: ["Sondaki her sıfır bir 2 · 5 çarpımından gelir; 5 çarpanları 2'lerden azdır, 5'leri saymak yeter.", "{m} sayısına kadar 5'in katları {=floor(m/5)} tane{if:m >= 25|, 25'in katları da birer 5 daha verir: {=floor(m/25)} tane|}.", "Sıfır sayısı: {x}."],
          en: ["Each trailing zero comes from a product 2 · 5; there are fewer factors 5 than 2, so it is enough to count the 5s.", "Up to {m} there are {=floor(m/5)} multiples of 5{if:m >= 25|, and the multiples of 25 give one more 5 each: {=floor(m/25)}|}.", "Number of zeros: {x}."],
          de: ["Jede Endnull kommt von einem Produkt 2 · 5; es gibt weniger Faktoren 5 als 2, also genügt es, die 5er zu zählen.", "Bis {m} gibt es {=floor(m/5)} Vielfache von 5{if:m >= 25|, und die Vielfachen von 25 liefern je eine weitere 5: {=floor(m/25)}|}.", "Anzahl der Nullen: {x}."],
        } },
    ],
  });
  // ---------- 6) Orta: basamak analizi (AB, BA, ABC sayıları) ----------
  add({
    id: "mat-tyt-basamak-analizi", level: 2,
    vars: { A: { min: 2, max: 9 }, B: { min: 1, max: 8 }, D: "9 * (A - B)", x: "A - B", d1: "A + B", d2: "if(x > 1, x - 1, x + 3)", d3: "2 * x", d4: "x + 2" },
    where: ["A > B", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "AB ve BA iki basamaklı doğal sayılardır. AB − BA = {D} olduğuna göre A − B farkı kaçtır?",
      "AB and BA are two-digit natural numbers. If AB − BA = {D}, what is A − B?",
      "AB und BA sind zweistellige natürliche Zahlen. Wenn AB − BA = {D} ist, wie groß ist A − B?"),
    steps: {
      tr: ["Çözümleme: AB = 10A + B ve BA = 10B + A.", "AB − BA = 10A + B − 10B − A = 9 · (A − B).", "9 · (A − B) = {D} → A − B = {x}."],
      en: ["Expanded form: AB = 10A + B and BA = 10B + A.", "AB − BA = 10A + B − 10B − A = 9 · (A − B).", "9 · (A − B) = {D} → A − B = {x}."],
      de: ["Stellenwertschreibweise: AB = 10A + B und BA = 10B + A.", "AB − BA = 10A + B − 10B − A = 9 · (A − B).", "9 · (A − B) = {D} → A − B = {x}."],
    },
    // Kurgular: AB − BA, AB + BA, ABC − CBA, rakam toplamı ve farkı verilen dolap şifresi, sağına 0 yazınca artış
    scenarios: [
      {},
      { vars: { A: { min: 1, max: 9 }, B: { min: 1, max: 9 }, S: "11 * (A + B)", x: "A + B", d1: "S / 10", d2: "S / 9", d3: "x + 1", d4: "abs(A - B) + 1" },
        where: ["A != B", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci iki basamaklı AB sayısının rakamlarının yerini değiştirerek BA sayısını yazıyor ve iki sayıyı topluyor. Toplam {S} çıktığına göre A + B kaçtır?",
          "A student writes the two-digit number BA by swapping the digits of AB and adds the two numbers. The sum is {S}. What is A + B?",
          "Ein Schüler vertauscht die Ziffern der zweistelligen Zahl AB, erhält BA und addiert beide Zahlen. Die Summe ist {S}. Wie groß ist A + B?"),
        steps: {
          tr: ["AB + BA = (10A + B) + (10B + A) = 11 · (A + B).", "11 · (A + B) = {S}.", "A + B = {x}."],
          en: ["AB + BA = (10A + B) + (10B + A) = 11 · (A + B).", "11 · (A + B) = {S}.", "A + B = {x}."],
          de: ["AB + BA = (10A + B) + (10B + A) = 11 · (A + B).", "11 · (A + B) = {S}.", "A + B = {x}."],
        } },
      { vars: { A: { min: 3, max: 9 }, C: { min: 1, max: 7 }, D: "99 * (A - C)", x: "A - C", d1: "D / 9", d2: "D / 100", d3: "x + 1", d4: "A + C" },
        where: ["A > C", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "ABC ve CBA üç basamaklı doğal sayılardır. ABC − CBA = {D} olduğuna göre A − C farkı kaçtır?",
          "ABC and CBA are three-digit natural numbers. If ABC − CBA = {D}, what is A − C?",
          "ABC und CBA sind dreistellige natürliche Zahlen. Wenn ABC − CBA = {D} ist, wie groß ist A − C?"),
        steps: {
          tr: ["ABC = 100A + 10B + C, CBA = 100C + 10B + A.", "Fark: 99A − 99C = 99 · (A − C); ortadaki B rakamı sonucu etkilemez.", "99 · (A − C) = {D} → A − C = {x}."],
          en: ["ABC = 100A + 10B + C, CBA = 100C + 10B + A.", "Difference: 99A − 99C = 99 · (A − C); the middle digit B does not matter.", "99 · (A − C) = {D} → A − C = {x}."],
          de: ["ABC = 100A + 10B + C, CBA = 100C + 10B + A.", "Differenz: 99A − 99C = 99 · (A − C); die mittlere Ziffer B spielt keine Rolle.", "99 · (A − C) = {D} → A − C = {x}."],
        } },
      { vars: { A: { min: 2, max: 9 }, B: { min: 0, max: 8 }, s: "A + B", d: "A - B", x: "10 * A + B", d1: "10 * B + A", d2: "s * 10 + d", d3: "x + 10", d4: "x - 1" },
        where: ["A > B", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Zeynep okul dolabının şifresinin iki basamaklı AB sayısı olduğunu ve A + B = {s}, A − B = {d} olduğunu hatırlıyor. Dolabın şifresi kaçtır?",
          "Sophia remembers that the code of her school locker is the two-digit number AB, with A + B = {s} and A − B = {d}. What is the code?",
          "Anna weiß, dass der Code ihres Schulspinds die zweistellige Zahl AB ist, mit A + B = {s} und A − B = {d}. Wie lautet der Code?"),
        steps: {
          tr: ["İki eşitlik taraf tarafa toplanır: 2A = {s} + {d} = {=s+d} → A = {A}.", "B = {s} − {A} = {B}.", "Şifre: AB = {x}. (Sık hata: rakamları ters yazmak.)"],
          en: ["Add the two equations: 2A = {s} + {d} = {=s+d} → A = {A}.", "B = {s} − {A} = {B}.", "Code: AB = {x}. (Common mistake: writing the digits the other way round.)"],
          de: ["Beide Gleichungen addieren: 2A = {s} + {d} = {=s+d} → A = {A}.", "B = {s} − {A} = {B}.", "Code: AB = {x}. (Häufiger Fehler: die Ziffern vertauschen.)"],
        } },
      { vars: { n: { min: 12, max: 98 }, N: "9 * n", x: "n", d1: "N / 10", d2: "N - n", d3: "n + 9", d4: "N / 11" },
        where: ["n % 10 != 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki basamaklı bir AB sayısının sağına bir 0 rakamı yazıldığında elde edilen üç basamaklı sayı, AB sayısından {N} fazla oluyor. AB sayısı kaçtır?",
          "When a digit 0 is written to the right of a two-digit number AB, the three-digit number obtained is {N} more than AB. What is AB?",
          "Schreibt man an eine zweistellige Zahl AB rechts eine 0, so ist die entstehende dreistellige Zahl um {N} größer als AB. Wie lautet AB?"),
        steps: {
          tr: ["Sağına 0 yazmak sayıyı 10 ile çarpmaktır: AB0 = 10 · AB.", "Artış: 10 · AB − AB = 9 · AB = {N}.", "AB = {N} / 9 = {x}. (Sık hata: artışı 10'a bölmek.)"],
          en: ["Writing a 0 on the right multiplies the number by 10: AB0 = 10 · AB.", "Increase: 10 · AB − AB = 9 · AB = {N}.", "AB = {N} / 9 = {x}. (Common mistake: dividing the increase by 10.)"],
          de: ["Eine 0 rechts anhängen heißt mit 10 multiplizieren: AB0 = 10 · AB.", "Zuwachs: 10 · AB − AB = 9 · AB = {N}.", "AB = {N} / 9 = {x}. (Häufiger Fehler: den Zuwachs durch 10 teilen.)"],
        } },
    ],
  });

  // ---------- 7) Kolay: üslü sayılar ----------
  add({
    id: "mat-tyt-uslu-sayilar", level: 1,
    vars: { a: { min: 2, max: 9 }, b: { min: 2, max: 6 }, x: "a + 2 * b", d1: "a + b", d2: "a * 2 * b", d3: "2 * a + b", d4: "x + 1" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "2<sup>{a}</sup> · 4<sup>{b}</sup> = 2<sup>n</sup> olduğuna göre n kaçtır?",
      "If 2<sup>{a}</sup> · 4<sup>{b}</sup> = 2<sup>n</sup>, what is n?",
      "Wenn 2<sup>{a}</sup> · 4<sup>{b}</sup> = 2<sup>n</sup> ist, wie groß ist n?"),
    steps: {
      tr: ["Tabanlar eşitlenir: 4 = 2<sup>2</sup>, yani 4<sup>{b}</sup> = 2<sup>{=2*b}</sup>.", "Tabanları aynı üslü sayılar çarpılırken üsler toplanır: 2<sup>{a}</sup> · 2<sup>{=2*b}</sup> = 2<sup>{x}</sup>.", "n = {x}. (Sık hata: 4'ü 2'ye çevirmeden üsleri toplamak.)"],
      en: ["Make the bases equal: 4 = 2<sup>2</sup>, so 4<sup>{b}</sup> = 2<sup>{=2*b}</sup>.", "When multiplying powers with the same base, add the exponents: 2<sup>{a}</sup> · 2<sup>{=2*b}</sup> = 2<sup>{x}</sup>.", "n = {x}. (Common mistake: adding the exponents without rewriting 4 as a power of 2.)"],
      de: ["Basen angleichen: 4 = 2<sup>2</sup>, also 4<sup>{b}</sup> = 2<sup>{=2*b}</sup>.", "Beim Multiplizieren von Potenzen mit gleicher Basis werden die Exponenten addiert: 2<sup>{a}</sup> · 2<sup>{=2*b}</sup> = 2<sup>{x}</sup>.", "n = {x}. (Häufiger Fehler: Exponenten addieren, ohne 4 als Potenz von 2 zu schreiben.)"],
    },
    // Kurgular: çarpım (taban eşitleme), kuvvetin kuvveti ve bölme, eşit terimlerin toplamı, bakterilerin ikiye bölünmesi, bilimsel gösterim
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 5 }, b: 3, c: { min: 1, max: 5 }, x: "a * b - c", d1: "a + b - c", d2: "a * b + c", d3: "a * b / c", d4: "pow(a, b) - c" },
        where: ["x > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kenarı 3<sup>{a}</sup> cm olan küp biçimindeki bir kutu, her birinin hacmi 3<sup>{c}</sup> cm³ olan özdeş şekerlerle tamamen doldurulacaktır. Gereken şeker sayısı 3<sup>n</sup> olduğuna göre n kaçtır?",
          "A cube-shaped box with an edge of 3<sup>{a}</sup> cm is to be filled completely with identical sweets, each with a volume of 3<sup>{c}</sup> cm³. The number of sweets needed is 3<sup>n</sup>. What is n?",
          "Eine würfelförmige Schachtel mit der Kantenlänge 3<sup>{a}</sup> cm wird vollständig mit gleichen Bonbons gefüllt, von denen jedes ein Volumen von 3<sup>{c}</sup> cm³ hat. Man braucht 3<sup>n</sup> Bonbons. Wie groß ist n?"),
        steps: {
          tr: ["Kutunun hacmi (kenar)³: (3<sup>{a}</sup>)<sup>3</sup> = 3<sup>{=a*b}</sup> cm³ (kuvvetin kuvvetinde üsler çarpılır).", "Bölmede üsler çıkarılır: 3<sup>{=a*b}</sup> ÷ 3<sup>{c}</sup> = 3<sup>{x}</sup>.", "n = {x}."],
          en: ["Volume of the box (edge)³: (3<sup>{a}</sup>)<sup>3</sup> = 3<sup>{=a*b}</sup> cm³ (for a power of a power, multiply the exponents).", "When dividing, subtract the exponents: 3<sup>{=a*b}</sup> ÷ 3<sup>{c}</sup> = 3<sup>{x}</sup>.", "n = {x}."],
          de: ["Volumen der Schachtel (Kante)³: (3<sup>{a}</sup>)<sup>3</sup> = 3<sup>{=a*b}</sup> cm³ (bei einer Potenz einer Potenz werden die Exponenten multipliziert).", "Beim Dividieren werden die Exponenten subtrahiert: 3<sup>{=a*b}</sup> ÷ 3<sup>{c}</sup> = 3<sup>{x}</sup>.", "n = {x}."],
        } },
      { vars: { t: { values: [2, 3, 5, 7] }, a: { min: 2, max: 9 }, x: "a + 1", d1: "a * t", d2: "a + t", d3: "a", d4: "t * (a + 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{t} tane {t}<sup>{a}</sup> sayısının toplamı {t}<sup>n</sup> olduğuna göre n kaçtır?",
          "The sum of {t} copies of the number {t}<sup>{a}</sup> is {t}<sup>n</sup>. What is n?",
          "Die Summe von {t} Summanden {t}<sup>{a}</sup> ist {t}<sup>n</sup>. Wie groß ist n?"),
        steps: {
          tr: ["{t} tane {t}<sup>{a}</sup> toplanırsa {t} · {t}<sup>{a}</sup> elde edilir.", "{t} · {t}<sup>{a}</sup> = {t}<sup>1</sup> · {t}<sup>{a}</sup> = {t}<sup>{x}</sup>.", "n = {x}. (Sık hata: üsleri {t} ile çarpmak.)"],
          en: ["Adding {t} copies of {t}<sup>{a}</sup> gives {t} · {t}<sup>{a}</sup>.", "{t} · {t}<sup>{a}</sup> = {t}<sup>1</sup> · {t}<sup>{a}</sup> = {t}<sup>{x}</sup>.", "n = {x}. (Common mistake: multiplying the exponent by {t}.)"],
          de: ["{t} Summanden {t}<sup>{a}</sup> ergeben {t} · {t}<sup>{a}</sup>.", "{t} · {t}<sup>{a}</sup> = {t}<sup>1</sup> · {t}<sup>{a}</sup> = {t}<sup>{x}</sup>.", "n = {x}. (Häufiger Fehler: den Exponenten mit {t} multiplizieren.)"],
        } },
      { vars: { h: { values: [2, 3, 4, 5, 6] }, s: { values: [20, 30] }, b: { min: 1, max: 4 },
          x: "b + h * 60 / s", d1: "h * 60 / s", d2: "b * h * 60 / s", d3: "b + h", d4: "x + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir laboratuvarda bir bakteri türü her {s} dakikada bir ikiye bölünerek çoğalıyor. Başlangıçta kapta 2<sup>{b}</sup> bakteri vardır. {h} saat sonra bakteri sayısı 2<sup>n</sup> olduğuna göre n kaçtır?",
          "In a laboratory, a type of bacterium multiplies by splitting in two every {s} minutes. At the start there are 2<sup>{b}</sup> bacteria in the dish. After {h} hours there are 2<sup>n</sup> bacteria. What is n?",
          "In einem Labor vermehrt sich eine Bakterienart, indem sie sich alle {s} Minuten teilt. Anfangs sind 2<sup>{b}</sup> Bakterien in der Schale. Nach {h} Stunden sind es 2<sup>n</sup>. Wie groß ist n?"),
        steps: {
          tr: ["{h} saat = {=h*60} dakika; bu sürede {=h*60} / {s} = {=h*60/s} kez bölünme olur.", "Her bölünmede sayı 2 ile çarpılır: 2<sup>{b}</sup> · 2<sup>{=h*60/s}</sup>.", "Bakteri sayısı 2<sup>{x}</sup>; n = {x}."],
          en: ["{h} hours = {=h*60} minutes; in this time there are {=h*60} / {s} = {=h*60/s} divisions.", "Each division multiplies the number by 2: 2<sup>{b}</sup> · 2<sup>{=h*60/s}</sup>.", "Number of bacteria 2<sup>{x}</sup>; n = {x}."],
          de: ["{h} Stunden = {=h*60} Minuten; in dieser Zeit gibt es {=h*60} / {s} = {=h*60/s} Teilungen.", "Jede Teilung verdoppelt die Anzahl: 2<sup>{b}</sup> · 2<sup>{=h*60/s}</sup>.", "Anzahl der Bakterien 2<sup>{x}</sup>; n = {x}."],
        } },
      { vars: { m: { values: [3, 4, 6, 15, 25] }, k: { min: 6, max: 9 }, V: "m * pow(10, k)", x: "k + 3", d1: "k", d2: "k + 2", d3: "k + 6", d4: "k - 3" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir uzay aracı Güneş sisteminde yolculuğu boyunca {V} km yol alıyor. Bu uzunluk metre cinsinden a · 10<sup>n</sup> biçiminde yazıldığında a = {m} ise n kaçtır?",
          "A space probe travels {V} km on its journey through the Solar System. When this length in metres is written as a · 10<sup>n</sup> with a = {m}, what is n?",
          "Eine Raumsonde legt auf ihrer Reise durch das Sonnensystem {V} km zurück. Schreibt man diese Länge in Metern als a · 10<sup>n</sup> mit a = {m}, wie groß ist n?"),
        steps: {
          tr: ["{V} km = {m} · 10<sup>{k}</sup> km.", "1 km = 10<sup>3</sup> m olduğundan {m} · 10<sup>{k}</sup> · 10<sup>3</sup> m.", "= {m} · 10<sup>{x}</sup> m; n = {x}. (Sık hata: km'yi metreye çevirmeyi unutmak.)"],
          en: ["{V} km = {m} · 10<sup>{k}</sup> km.", "Since 1 km = 10<sup>3</sup> m, this is {m} · 10<sup>{k}</sup> · 10<sup>3</sup> m.", "= {m} · 10<sup>{x}</sup> m; n = {x}. (Common mistake: forgetting to convert km to metres.)"],
          de: ["{V} km = {m} · 10<sup>{k}</sup> km.", "Da 1 km = 10<sup>3</sup> m, sind das {m} · 10<sup>{k}</sup> · 10<sup>3</sup> m.", "= {m} · 10<sup>{x}</sup> m; n = {x}. (Häufiger Fehler: km nicht in Meter umrechnen.)"],
        } },
    ],
  });
  // ---------- 8) Kolay: köklü sayılar (şıklar "a√m" biçiminde: ifade şıkkı, değeri sayı) ----------
  add({
    id: "mat-tyt-koklu-sayilar", level: 1,
    vars: { a: { values: [2, 3, 5, 6] }, m: { values: [2, 3, 5, 6, 7] }, n: "a * a * m" },
    where: [],
    ifade: [
      { t: "{a}√{m}", f: "a * sqrt(m)" },
      { t: "{=a*a}√{m}", f: "a * a * sqrt(m)" },
      { t: "{m}√{a}", f: "m * sqrt(a)" },
      { t: "{a} + √{m}", f: "a + sqrt(m)" },
      { t: "√{=a*m}", f: "sqrt(a * m)" },
      { t: "{=a*m}", f: "a * m" },
    ],
    text: T(
      "√{n} sayısının en sade biçimi aşağıdakilerden hangisidir?",
      "Which of the following is √{n} in simplest form?",
      "Welche der folgenden Darstellungen ist √{n} in einfachster Form?"),
    steps: {
      tr: ["Kök içindeki sayı tam kare bir çarpan ile ayrılır: {n} = {=a*a} · {m}.", "√({=a*a} · {m}) = √{=a*a} · √{m} = {a}√{m}.", "En sade biçim: {a}√{m}. (Sık hata: tam kare çarpanı kökün dışına karekökünü almadan çıkarmak.)"],
      en: ["Split off a perfect-square factor: {n} = {=a*a} · {m}.", "√({=a*a} · {m}) = √{=a*a} · √{m} = {a}√{m}.", "Simplest form: {a}√{m}. (Common mistake: taking the square factor out without its square root.)"],
      de: ["Einen Quadratfaktor abspalten: {n} = {=a*a} · {m}.", "√({=a*a} · {m}) = √{=a*a} · √{m} = {a}√{m}.", "Einfachste Form: {a}√{m}. (Häufiger Fehler: den Quadratfaktor ohne Wurzelziehen herausziehen.)"],
    },
    // Kurgular: kök dışına çıkarma, benzer köklerin toplamı, köklerin çarpımı, kare bahçenin kenarı, eşleniklerin çarpımı
    scenarios: [
      {},
      { vars: { p: { min: 1, max: 4 }, q: { min: 2, max: 5 }, m: { values: [2, 3, 5] }, P: "p * p * m", Q: "q * q * m" },
        where: ["p < q"],
        ifade: [
          { t: "{=p+q}√{m}", f: "(p + q) * sqrt(m)" },
          { t: "√{=P+Q}", f: "sqrt(P + Q)" },
          { t: "{=p*q}√{m}", f: "p * q * sqrt(m)" },
          { t: "{=p+q}√{=2*m}", f: "(p + q) * sqrt(2 * m)" },
          { t: "{=(p+q)*m}", f: "(p + q) * m" },
          { t: "{=q-p}√{m}", f: "(q - p) * sqrt(m)" },
        ],
        text: T(
          "√{P} + √{Q} toplamı aşağıdakilerden hangisine eşittir?",
          "Which of the following is equal to √{P} + √{Q}?",
          "Welcher der folgenden Ausdrücke ist gleich √{P} + √{Q}?"),
        steps: {
          tr: ["Her kök sadeleştirilir: √{P} = {if:p == 1||{p}}√{m}, √{Q} = {q}√{m}.", "Kök içleri aynı olan sayılar katsayıları toplanarak toplanır.", "Toplam: {=p+q}√{m}. (Sık hata: kök içlerini toplamak; √{P} + √{Q} ≠ √{=P+Q}.)"],
          en: ["Simplify each root: √{P} = {if:p == 1||{p}}√{m}, √{Q} = {q}√{m}.", "Like roots are added by adding their coefficients.", "Sum: {=p+q}√{m}. (Common mistake: adding the numbers under the roots; √{P} + √{Q} ≠ √{=P+Q}.)"],
          de: ["Jede Wurzel vereinfachen: √{P} = {if:p == 1||{p}}√{m}, √{Q} = {q}√{m}.", "Gleiche Wurzeln werden über ihre Koeffizienten addiert.", "Summe: {=p+q}√{m}. (Häufiger Fehler: die Radikanden addieren; √{P} + √{Q} ≠ √{=P+Q}.)"],
        } },
      { vars: { m: { values: [2, 3, 5, 6, 7] }, a: { min: 2, max: 5 }, b: { min: 2, max: 5 }, A: "a * a * m", B: "m * b * b" },
        where: ["a != b", "A != B"],
        ifade: [
          { t: "{=a*b*m}", f: "a * b * m" },
          { t: "{=a*b}√{m}", f: "a * b * sqrt(m)" },
          { t: "√{=A+B}", f: "sqrt(A + B)" },
          { t: "{=a*b*m*m}", f: "a * b * m * m" },
          { t: "{=a+b}√{m}", f: "(a + b) * sqrt(m)" },
          { t: "{=a*b}", f: "a * b" },
        ],
        text: T(
          "Bir dikdörtgenin kenar uzunlukları √{A} cm ve √{B} cm'dir. Bu dikdörtgenin alanı kaç cm²'dir?",
          "The side lengths of a rectangle are √{A} cm and √{B} cm. What is the area of the rectangle in cm²?",
          "Die Seitenlängen eines Rechtecks sind √{A} cm und √{B} cm. Wie groß ist sein Flächeninhalt in cm²?"),
        steps: {
          tr: ["Alan = √{A} · √{B} = √({A} · {B}).", "√{A} = {a}√{m}, √{B} = {b}√{m}; çarpım {a} · {b} · (√{m})² = {=a*b} · {m}.", "Alan: {=a*b*m} cm²."],
          en: ["Area = √{A} · √{B} = √({A} · {B}).", "√{A} = {a}√{m}, √{B} = {b}√{m}; the product is {a} · {b} · (√{m})² = {=a*b} · {m}.", "Area: {=a*b*m} cm²."],
          de: ["Fläche = √{A} · √{B} = √({A} · {B}).", "√{A} = {a}√{m}, √{B} = {b}√{m}; Produkt {a} · {b} · (√{m})² = {=a*b} · {m}.", "Fläche: {=a*b*m} cm²."],
        } },
      { vars: { a: { values: [2, 3, 5, 6, 7, 8] }, m: { values: [2, 3, 5, 6] }, S: "a * a * m" },
        where: [],
        ifade: [
          { t: "{a}√{m}", f: "a * sqrt(m)" },
          { t: "{=S/4}", f: "S / 4" },
          { t: "{=S/2}", f: "S / 2" },
          { t: "{m}√{a}", f: "m * sqrt(a)" },
          { t: "{=a*m}", f: "a * m" },
          { t: "√{=a*m}", f: "sqrt(a * m)" },
        ],
        text: T(
          "Kare biçimindeki bir sebze bahçesinin alanı {S} m²'dir. Bahçenin bir kenarı kaç metredir?",
          "A square vegetable garden has an area of {S} m². How many metres long is one side of the garden?",
          "Ein quadratischer Gemüsegarten hat eine Fläche von {S} m². Wie viele Meter lang ist eine Seite?"),
        steps: {
          tr: ["Karenin alanı kenarın karesidir: kenar = √{S}.", "{S} = {=a*a} · {m} olduğundan √{S} = {a}√{m}.", "Kenar: {a}√{m} m. (Sık hata: alanı 4'e bölmek; o, çevreden kenar bulmaktır.)"],
          en: ["The area of a square is its side squared: side = √{S}.", "Since {S} = {=a*a} · {m}, √{S} = {a}√{m}.", "Side: {a}√{m} m. (Common mistake: dividing the area by 4; that is how to get the side from the perimeter.)"],
          de: ["Die Fläche eines Quadrats ist das Quadrat der Seite: Seite = √{S}.", "Da {S} = {=a*a} · {m}, ist √{S} = {a}√{m}.", "Seite: {a}√{m} m. (Häufiger Fehler: die Fläche durch 4 teilen; so erhält man die Seite aus dem Umfang.)"],
        } },
      { vars: { m: { values: [3, 5, 6, 7, 8, 10, 11] }, k: { min: 1, max: 2 } },
        where: ["m > k * k + 1"],
        ifade: [
          { t: "{=m-k*k}", f: "m - k * k" },
          { t: "{=m+k*k}", f: "m + k * k" },
          { t: "{=m-k}", f: "m - k" },
          { t: "√{m} − {k}", f: "sqrt(m) - k" },
          { t: "{=m*m-k*k}", f: "m * m - k * k" },
          { t: "{m}", f: "m" },
        ],
        text: T(
          "(√{m} + {k}) · (√{m} − {k}) işleminin sonucu kaçtır?",
          "What is the value of (√{m} + {k}) · (√{m} − {k})?",
          "Welchen Wert hat (√{m} + {k}) · (√{m} − {k})?"),
        steps: {
          tr: ["İki kare farkı: (a + b)(a − b) = a² − b².", "a = √{m}, b = {k}: (√{m})² − {k}² = {m} − {=k*k}.", "Sonuç: {=m-k*k}. (Kök kaybolur; sonuç tam sayıdır.)"],
          en: ["Difference of squares: (a + b)(a − b) = a² − b².", "a = √{m}, b = {k}: (√{m})² − {k}² = {m} − {=k*k}.", "Result: {=m-k*k}. (The root disappears; the result is a whole number.)"],
          de: ["Dritte binomische Formel: (a + b)(a − b) = a² − b².", "a = √{m}, b = {k}: (√{m})² − {k}² = {m} − {=k*k}.", "Ergebnis: {=m-k*k}. (Die Wurzel fällt weg; das Ergebnis ist ganzzahlig.)"],
        } },
    ],
  });
})();
