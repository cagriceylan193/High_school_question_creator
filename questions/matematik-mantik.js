// MATEMATİK · Algoritma ve mantık; 9. sınıf istatistik ve deneysel olasılık (#218).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-mantik.js bağımsız olarak (önermeleri doğruluk değerleriyle tek tek değerlendirerek, algoritmaları adım adım çalıştırarak) yeniden hesaplar.
// Önermelerde 1 = doğru, 0 = yanlış: "ve" = p · q, "veya" = max(p, q), "değil" = 1 − p, "ise" = max(1 − p, q), "ancak ve ancak" = 1 − |p − q|.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 9, celdiriciIsaret: true, ...t });
  const addM = add("mat-mantik"), addV = add("mat-veri"), addO = add("mat-olasilik");
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  // Doğruluk değerinin yazılışı
  const DY = (v) => ({ tr: `{if:${v}==1|doğru|yanlış}`, en: `{if:${v}==1|true|false}`, de: `{if:${v}==1|wahr|falsch}` });
  const P = DY("p"), Q = DY("q"), R = DY("r");
  // 0–5 arası bir sayım için dört farklı yanlış şık
  const SAYIM = { d1: "(x + 1) % 6", d2: "(x + 2) % 6", d3: "(x + 3) % 6", d4: "(x + 4) % 6" };
  const V3 = { p: { values: [0, 1] }, q: { values: [0, 1] }, r: { values: [0, 1] } };

  // ---------- 1) Orta: bileşik önermelerin doğruluk değeri ----------
  addM({
    id: "mat-tyt-mantik-baglac", level: 2,
    vars: { ...V3, x: "p * q + max(p, r) + (1 - q) * r + max(1 - p, q) + max(1 - r, p)", ...SAYIM },
    where: [...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      `p önermesi ${P.tr}, q önermesi ${Q.tr}, r önermesi ${R.tr} olarak veriliyor. p ∧ q, p ∨ r, q' ∧ r, p ⇒ q ve r ⇒ p önermelerinden kaç tanesi doğrudur?`,
      `Statement p is ${P.en}, q is ${Q.en} and r is ${R.en}. How many of the statements p ∧ q, p ∨ r, q' ∧ r, p ⇒ q and r ⇒ p are true?`,
      `Die Aussage p ist ${P.de}, q ist ${Q.de} und r ist ${R.de}. Wie viele der Aussagen p ∧ q, p ∨ r, q' ∧ r, p ⇒ q und r ⇒ p sind wahr?`),
    steps: {
      tr: ["\"ve\" (∧) iki önerme de doğruysa doğrudur; \"veya\" (∨) en az biri doğruysa doğrudur; q' önermesi q'nun değilidir.", "\"ise\" (⇒) yalnız \"doğru ⇒ yanlış\" durumunda yanlıştır.", "Beşi tek tek değerlendirilince {x} tanesi doğru çıkar."],
      en: ["\"and\" (∧) is true when both are true; \"or\" (∨) when at least one is; q' is the negation of q.", "\"if … then\" (⇒) is false only for \"true ⇒ false\".", "Checking all five one by one, {x} of them are true."],
      de: ["„und“ (∧) ist wahr, wenn beide wahr sind; „oder“ (∨), wenn mindestens eine wahr ist; q' ist die Verneinung von q.", "„wenn … dann“ (⇒) ist nur bei „wahr ⇒ falsch“ falsch.", "Alle fünf einzeln geprüft: {x} sind wahr."],
    },
    // Kurgular: simgelerle, günlük cümlelerle, "ancak ve ancak" ile, doğruluk tablosu satırları, "veya" ile sayma
    scenarios: [
      {},
      { vars: { ...V3, x: "p * q + max(1 - p, r) + max(1 - p, r) + (1 - r) * q + max(p, q)", ...SAYIM },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          `p: "Hava yağmurlu.", q: "Ali şemsiye aldı.", r: "Maç ertelendi." önermeleri için p ${P.tr}, q ${Q.tr}, r ${R.tr} olarak veriliyor. Şu beş cümleden kaç tanesi doğrudur? "Hava yağmurlu ve Ali şemsiye aldı." · "Hava yağmurlu değil veya maç ertelendi." · "Hava yağmurluysa maç ertelendi." · "Maç ertelenmedi ve Ali şemsiye aldı." · "Hava yağmurlu veya Ali şemsiye aldı."`,
          `For p: "It is raining.", q: "Ali took an umbrella.", r: "The match was postponed.", p is ${P.en}, q is ${Q.en} and r is ${R.en}. How many of these five sentences are true? "It is raining and Ali took an umbrella." · "It is not raining or the match was postponed." · "If it is raining, the match was postponed." · "The match was not postponed and Ali took an umbrella." · "It is raining or Ali took an umbrella."`,
          `Für p: „Es regnet.“, q: „Ali hat einen Schirm mitgenommen.“, r: „Das Spiel wurde verschoben.“ ist p ${P.de}, q ${Q.de} und r ${R.de}. Wie viele dieser fünf Sätze sind wahr? „Es regnet und Ali hat einen Schirm mitgenommen.“ · „Es regnet nicht oder das Spiel wurde verschoben.“ · „Wenn es regnet, wurde das Spiel verschoben.“ · „Das Spiel wurde nicht verschoben und Ali hat einen Schirm mitgenommen.“ · „Es regnet oder Ali hat einen Schirm mitgenommen.“`),
        steps: {
          tr: ["Cümleler simgeyle: p ∧ q, p' ∨ r, p ⇒ r, r' ∧ q, p ∨ q.", "p' ∨ r ile p ⇒ r her zaman aynı doğruluk değerini alır.", "Tek tek değerlendirince {x} tanesi doğru çıkar."],
          en: ["In symbols: p ∧ q, p' ∨ r, p ⇒ r, r' ∧ q, p ∨ q.", "p' ∨ r and p ⇒ r always have the same truth value.", "Checking each one, {x} are true."],
          de: ["In Zeichen: p ∧ q, p' ∨ r, p ⇒ r, r' ∧ q, p ∨ q.", "p' ∨ r und p ⇒ r haben stets denselben Wahrheitswert.", "Einzeln geprüft sind {x} wahr."],
        } },
      { vars: { ...V3, x: "(1 - abs(p - q)) + (1 - abs(q - r)) + (1 - abs(p - (1 - r))) + max(1 - p * q, r) + max(1 - r, p * q)", ...SAYIM },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          `Doğruluk değerleri p: ${P.tr}, q: ${Q.tr}, r: ${R.tr} olan önermeler için p ⇔ q, q ⇔ r, p ⇔ r', (p ∧ q) ⇒ r ve r ⇒ (p ∧ q) önermelerinden kaç tanesinin doğruluk değeri "doğru"dur?`,
          `With truth values p: ${P.en}, q: ${Q.en}, r: ${R.en}, how many of p ⇔ q, q ⇔ r, p ⇔ r', (p ∧ q) ⇒ r and r ⇒ (p ∧ q) have the value "true"?`,
          `Mit den Wahrheitswerten p: ${P.de}, q: ${Q.de}, r: ${R.de}: Wie viele der Aussagen p ⇔ q, q ⇔ r, p ⇔ r', (p ∧ q) ⇒ r und r ⇒ (p ∧ q) haben den Wert „wahr“?`),
        steps: {
          tr: ["\"Ancak ve ancak\" (⇔) iki yanın değeri aynıysa doğrudur.", "Önce p ∧ q bulunur, sonra iki \"ise\" önermesi değerlendirilir.", "Doğru olanların sayısı: {x}."],
          en: ["\"If and only if\" (⇔) is true when both sides have the same value.", "Find p ∧ q first, then evaluate the two \"if … then\" statements.", "Number of true statements: {x}."],
          de: ["„Genau dann, wenn“ (⇔) ist wahr, wenn beide Seiten gleich sind.", "Zuerst p ∧ q bestimmen, dann die beiden „wenn … dann“-Aussagen.", "Anzahl wahrer Aussagen: {x}."],
        } },
      { vars: { t: { values: [1, 2, 3, 4] }, x: "pick(t, 3, 5, 5, 4)", d1: "pick(t, 4, 4, 3, 5)", d2: "pick(t, 5, 3, 7, 3)", d3: "pick(t, 2, 6, 4, 2)", d4: "8" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "p, q ve r önermelerinin doğruluk tablosu 8 satırdır. Bu tabloda {if:t==1|(p ∨ q) ∧ r|{if:t==2|p ⇒ (q ∧ r)|{if:t==3|(p ∧ q) ∨ r|p ⇔ (q ∨ r)}}} önermesi kaç satırda doğrudur?",
          "The truth table of p, q and r has 8 rows. In how many rows is {if:t==1|(p ∨ q) ∧ r|{if:t==2|p ⇒ (q ∧ r)|{if:t==3|(p ∧ q) ∨ r|p ⇔ (q ∨ r)}}} true?",
          "Die Wahrheitstafel von p, q und r hat 8 Zeilen. In wie vielen Zeilen ist {if:t==1|(p ∨ q) ∧ r|{if:t==2|p ⇒ (q ∧ r)|{if:t==3|(p ∧ q) ∨ r|p ⇔ (q ∨ r)}}} wahr?"),
        steps: {
          tr: ["Üç önermenin 2 · 2 · 2 = 8 farklı değer durumu vardır.", "Her satırda önce parantez içi, sonra dıştaki bağlaç değerlendirilir.", "Doğru çıkan satır sayısı: {x}."],
          en: ["Three statements have 2 · 2 · 2 = 8 combinations of values.", "In each row evaluate the bracket first, then the outer connective.", "Number of true rows: {x}."],
          de: ["Drei Aussagen haben 2 · 2 · 2 = 8 Wertekombinationen.", "In jeder Zeile zuerst die Klammer, dann den äußeren Junktor auswerten.", "Anzahl wahrer Zeilen: {x}."],
        } },
      { vars: { n: { min: 20, max: 60 }, a: { values: [2, 3, 4] }, b: { values: [5, 6, 7] }, x: "floor(n / a) + floor(n / b) - floor(n / lcm(a, b))", d1: "floor(n / a) + floor(n / b)", d2: "floor(n / lcm(a, b))", d3: "n - x", d4: "floor(n / a)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "1, 2, 3, …, {n} sayılarından kaç tanesi için \"x sayısı {a} ile bölünür veya x sayısı {b} ile bölünür\" önermesi doğrudur?",
          "For how many of the numbers x = 1, 2, 3, …, {n} is the statement \"x is divisible by {a} or x is divisible by {b}\" true?",
          "Für wie viele der Zahlen x = 1, 2, 3, …, {n} ist die Aussage „x ist durch {a} teilbar oder x ist durch {b} teilbar“ wahr?"),
        steps: {
          tr: ["\"Veya\" önermesi, parçalardan en az biri doğruysa doğrudur.", "{a} ile bölünenler: {=floor(n/a)}; {b} ile bölünenler: {=floor(n/b)}; ikisiyle de bölünenler ({=lcm(a,b)} ile): {=floor(n/lcm(a,b))}.", "{=floor(n/a)} + {=floor(n/b)} − {=floor(n/lcm(a,b))} = {x}. (Sık hata: ortak olanları iki kez saymak.)"],
          en: ["An \"or\" statement is true when at least one part is true.", "Divisible by {a}: {=floor(n/a)}; by {b}: {=floor(n/b)}; by both (by {=lcm(a,b)}): {=floor(n/lcm(a,b))}.", "{=floor(n/a)} + {=floor(n/b)} − {=floor(n/lcm(a,b))} = {x}. (Common mistake: counting the common ones twice.)"],
          de: ["Eine „oder“-Aussage ist wahr, wenn mindestens ein Teil wahr ist.", "Durch {a} teilbar: {=floor(n/a)}; durch {b}: {=floor(n/b)}; durch beide (durch {=lcm(a,b)}): {=floor(n/lcm(a,b))}.", "{=floor(n/a)} + {=floor(n/b)} − {=floor(n/lcm(a,b))} = {x}. (Häufiger Fehler: gemeinsame doppelt zählen.)"],
        } },
    ],
  });

  // ---------- 2) Orta: algoritmanın çıktısı ----------
  addM({
    id: "mat-tyt-algoritma", level: 2,
    vars: { a: { min: 2, max: 9 }, c: { min: 50, max: 400 }, x: "a * pow(2, floor(log(c / a) / log(2) + 0.000000001) + 1)", d1: "x / 2", d2: "x * 2", d3: "c", d4: "x + a" },
    where: ["c % a != 0", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir algoritma şöyledir: 1) s = {a} al. 2) s'yi 2 ile çarp. 3) s > {c} ise s'yi yaz ve dur; değilse 2. adıma dön. Algoritmanın yazdığı sayı kaçtır?",
      "An algorithm: 1) Let s = {a}. 2) Multiply s by 2. 3) If s > {c}, output s and stop; otherwise go back to step 2. Which number does it output?",
      "Ein Algorithmus: 1) Setze s = {a}. 2) Multipliziere s mit 2. 3) Ist s > {c}, gib s aus und halte an; sonst zurück zu Schritt 2. Welche Zahl wird ausgegeben?"),
    steps: {
      tr: ["s her turda iki katına çıkar: {a}, {=2*a}, {=4*a}, {=8*a}, …", "Döngü, s ilk kez {c} sayısını aştığında durur.", "Yazılan sayı: {x}. (Sık hata: bir tur erken, {=x/2} değerinde durmak.)"],
      en: ["s doubles each round: {a}, {=2*a}, {=4*a}, {=8*a}, …", "The loop stops the first time s is greater than {c}.", "Output: {x}. (Common mistake: stopping one round early at {=x/2}.)"],
      de: ["s verdoppelt sich in jeder Runde: {a}, {=2*a}, {=4*a}, {=8*a}, …", "Die Schleife endet, sobald s erstmals größer als {c} ist.", "Ausgabe: {x}. (Häufiger Fehler: eine Runde zu früh bei {=x/2} aufhören.)"],
    },
    // Kurgular: iki katına çıkarma döngüsü, sayaçlı toplama, rakamlar toplamı, çıkarmalı Öklid, geri sayım adımları
    scenarios: [
      {},
      { vars: { n: { min: 6, max: 30 }, x: "n * (n + 1) / 2", d1: "n * (n - 1) / 2", d2: "n * n", d3: "(n + 1) * (n + 2) / 2", d4: "2 * n" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir algoritmada önce t = 0 ve i = 1 alınıyor. Sonra şu iki adım i ≤ {n} olduğu sürece tekrarlanıyor: t'ye i'yi ekle; i'yi 1 artır. Döngü bitince t kaçtır?",
          "An algorithm starts with t = 0 and i = 1. Then, while i ≤ {n}, it repeats: add i to t; increase i by 1. What is t when the loop ends?",
          "Ein Algorithmus beginnt mit t = 0 und i = 1. Solange i ≤ {n} ist, wiederholt er: addiere i zu t; erhöhe i um 1. Wie groß ist t am Ende?"),
        steps: {
          tr: ["Döngü i = 1, 2, …, {n} için çalışır; t bu sayıların toplamı olur.", "1 + 2 + … + {n} = {n} · {=n+1} / 2.", "t = {x}. (Sık hata: döngünün {n} için de çalıştığını atlamak.)"],
          en: ["The loop runs for i = 1, 2, …, {n}; t becomes their sum.", "1 + 2 + … + {n} = {n} · {=n+1} / 2.", "t = {x}. (Common mistake: forgetting that the loop also runs for {n}.)"],
          de: ["Die Schleife läuft für i = 1, 2, …, {n}; t wird ihre Summe.", "1 + 2 + … + {n} = {n} · {=n+1} / 2.", "t = {x}. (Häufiger Fehler: vergessen, dass sie auch für {n} läuft.)"],
        } },
      { vars: { a: { min: 1, max: 9 }, b: { min: 0, max: 9 }, c: { min: 0, max: 9 }, N: "100 * a + 10 * b + c", x: "a + b + c", d1: "N % 10", d2: "a * b * c", d3: "a + b + c + 1", d4: "floor(N / 10)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir algoritma şöyle çalışıyor: 1) n = {N}, t = 0 al. 2) n'nin 10 ile bölümünden kalanı t'ye ekle. 3) n'yi 10'a böl ve tam kısmını al. 4) n > 0 ise 2. adıma dön; değilse t'yi yaz. Yazılan sayı kaçtır?",
          "An algorithm: 1) Let n = {N}, t = 0. 2) Add the remainder of n divided by 10 to t. 3) Divide n by 10 and keep the whole part. 4) If n > 0, go back to step 2; otherwise output t. Which number is output?",
          "Ein Algorithmus: 1) Setze n = {N}, t = 0. 2) Addiere den Rest von n bei Division durch 10 zu t. 3) Teile n durch 10 und behalte den ganzzahligen Teil. 4) Ist n > 0, zurück zu Schritt 2; sonst gib t aus. Welche Zahl wird ausgegeben?"),
        steps: {
          tr: ["10 ile bölümden kalan, sayının birler basamağıdır; 10'a bölüp tam kısmını almak bu basamağı siler.", "Algoritma rakamları sağdan sola tek tek toplar: {c} + {b} + {a}.", "Çıktı: {x} (sayının rakamları toplamı)."],
          en: ["The remainder on division by 10 is the units digit; dividing by 10 and keeping the whole part removes it.", "The algorithm adds the digits from right to left: {c} + {b} + {a}.", "Output: {x} (the digit sum)."],
          de: ["Der Rest bei Division durch 10 ist die Einerziffer; Teilen durch 10 mit ganzzahligem Teil entfernt sie.", "Der Algorithmus addiert die Ziffern von rechts nach links: {c} + {b} + {a}.", "Ausgabe: {x} (die Quersumme)."],
        } },
      { vars: { g: { min: 2, max: 12 }, u: { min: 2, max: 9 }, v: { min: 2, max: 9 }, A: "g * u", B: "g * v", x: "g", d1: "g * u * v", d2: "abs(A - B)", d3: "min(A, B)", d4: "g + 1" },
        where: ["gcd(u, v) == 1", "u != v", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir algoritma iki sayıyla başlıyor: a = {A}, b = {B}. Sayılar eşit olmadığı sürece büyük olanın yerine \"büyük − küçük\" yazılıyor. Sayılar eşit olunca o sayı yazılıyor. Yazılan sayı kaçtır?",
          "An algorithm starts with a = {A} and b = {B}. As long as they are not equal, the larger one is replaced by \"larger − smaller\". When they are equal, that number is output. Which number is output?",
          "Ein Algorithmus startet mit a = {A} und b = {B}. Solange sie verschieden sind, wird die größere durch „größere − kleinere“ ersetzt. Sind sie gleich, wird diese Zahl ausgegeben. Welche Zahl ist das?"),
        steps: {
          tr: ["Büyükten küçüğü çıkarmak, iki sayının ortak bölenlerini değiştirmez.", "Sayılar eşitlenince elde kalan, başlangıçtaki iki sayının en büyük ortak böleni olur (Öklid algoritması).", "EBOB({A}, {B}) = {x}."],
          en: ["Subtracting the smaller from the larger does not change the common divisors.", "When they become equal, what is left is the greatest common divisor of the two starting numbers (Euclid's algorithm).", "gcd({A}, {B}) = {x}."],
          de: ["Die kleinere von der größeren abzuziehen ändert die gemeinsamen Teiler nicht.", "Sind beide gleich, bleibt der größte gemeinsame Teiler der Startzahlen (euklidischer Algorithmus).", "ggT({A}, {B}) = {x}."],
        } },
      { vars: { n: { min: 20, max: 99 }, k: { values: [3, 4, 6, 7] }, x: "floor(n / k) + 1", d1: "floor(n / k)", d2: "floor(n / k) - 1", d3: "floor(n / k) + 2", d4: "n % k" },
        where: ["n % k != 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir algoritma s = {n} ile başlıyor ve her adımda s'den {k} çıkarıyor. s ilk kez 0'dan küçük olunca duruyor. Algoritma durana kadar kaç çıkarma yapılmıştır?",
          "An algorithm starts with s = {n} and subtracts {k} from s at each step. It stops the first time s is less than 0. How many subtractions are made before it stops?",
          "Ein Algorithmus beginnt mit s = {n} und zieht in jedem Schritt {k} ab. Er hält an, sobald s erstmals kleiner als 0 ist. Wie viele Subtraktionen werden bis dahin ausgeführt?"),
        steps: {
          tr: ["{=floor(n/k)} çıkarmadan sonra s = {=n%k} olur; bu hâlâ 0'dan küçük değildir.", "Bir çıkarma daha yapınca s = {=n%k-k} olur ve algoritma durur.", "Toplam: {=floor(n/k)} + 1 = {x} çıkarma."],
          en: ["After {=floor(n/k)} subtractions s = {=n%k}, which is not yet below 0.", "One more subtraction gives s = {=n%k-k} and the algorithm stops.", "Total: {=floor(n/k)} + 1 = {x} subtractions."],
          de: ["Nach {=floor(n/k)} Subtraktionen ist s = {=n%k}, noch nicht unter 0.", "Eine weitere ergibt s = {=n%k-k}, und der Algorithmus hält an.", "Insgesamt: {=floor(n/k)} + 1 = {x} Subtraktionen."],
        } },
    ],
  });

  // ---------- 3) Orta: çeyrekler açıklığı ve kutu grafiği ----------
  addV({
    id: "mat-tyt-ceyrekler", level: 2,
    vars: { v1: { min: 2, max: 20 }, e1: { min: 1, max: 6 }, e2: { min: 1, max: 6 }, e3: { min: 1, max: 6 }, e4: { min: 1, max: 6 }, e5: { min: 1, max: 6 }, e6: { min: 1, max: 6 },
      v2: "v1 + e1", v3: "v2 + e2", v4: "v3 + e3", v5: "v4 + e4", v6: "v5 + e5", v7: "v6 + e6",
      x: "v6 - v2", d1: "v7 - v1", d2: "v5 - v3", d3: "v6 - v1", d4: "v7 - v2" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir öğrencinin yedi gün boyunca kitap okuduğu dakikalar şöyledir: {v5}, {v2}, {v7}, {v1}, {v4}, {v6}, {v3}. Bu verinin çeyrekler açıklığı kaçtır? (Alt ve üst çeyrek, ortanca dışarıda bırakılarak alt ve üst yarıların ortancasıdır.)",
      "The minutes a student read on seven days were: {v5}, {v2}, {v7}, {v1}, {v4}, {v6}, {v3}. What is the interquartile range? (The lower and upper quartiles are the medians of the lower and upper halves, leaving out the median.)",
      "Die Leseminuten einer Schülerin an sieben Tagen waren: {v5}, {v2}, {v7}, {v1}, {v4}, {v6}, {v3}. Wie groß ist der Quartilsabstand? (Unteres und oberes Quartil sind die Mediane der unteren und oberen Hälfte, ohne den Median.)"),
    steps: {
      tr: ["Sıralanmış veri: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}; ortanca {v4}.", "Alt yarı {v1}, {v2}, {v3} → alt çeyrek {v2}; üst yarı {v5}, {v6}, {v7} → üst çeyrek {v6}.", "Çeyrekler açıklığı: {v6} − {v2} = {x}. (Sık hata: açıklığı, yani {=v7-v1}, vermek.)"],
      en: ["Sorted: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}; median {v4}.", "Lower half {v1}, {v2}, {v3} → lower quartile {v2}; upper half {v5}, {v6}, {v7} → upper quartile {v6}.", "Interquartile range: {v6} − {v2} = {x}. (Common mistake: giving the range, {=v7-v1}.)"],
      de: ["Geordnet: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}; Median {v4}.", "Untere Hälfte {v1}, {v2}, {v3} → unteres Quartil {v2}; obere Hälfte {v5}, {v6}, {v7} → oberes Quartil {v6}.", "Quartilsabstand: {v6} − {v2} = {x}. (Häufiger Fehler: die Spannweite {=v7-v1} angeben.)"],
    },
    // Kurgular: çeyrekler açıklığı, alt çeyrek, üst çeyrek, kutu grafiğinden açıklık, aykırı değerin ortalamaya etkisi
    scenarios: [
      {},
      { vars: { v1: { min: 40, max: 60 }, e1: { min: 2, max: 8 }, e2: { min: 2, max: 8 }, e3: { min: 2, max: 8 }, e4: { min: 2, max: 8 }, e5: { min: 2, max: 8 }, e6: { min: 2, max: 8 },
          v2: "v1 + e1", v3: "v2 + e2", v4: "v3 + e3", v5: "v4 + e4", v6: "v5 + e5", v7: "v6 + e6", x: "v2", d1: "v1", d2: "v3", d3: "v4", d4: "v6" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sınavdan alınan yedi not şöyledir: {v4}, {v7}, {v1}, {v6}, {v3}, {v5}, {v2}. Bu verinin alt çeyreği (birinci çeyreği) kaçtır? (Ortanca dışarıda bırakılır.)",
          "Seven exam marks are: {v4}, {v7}, {v1}, {v6}, {v3}, {v5}, {v2}. What is the lower (first) quartile? (The median is left out.)",
          "Sieben Prüfungsnoten sind: {v4}, {v7}, {v1}, {v6}, {v3}, {v5}, {v2}. Wie groß ist das untere (erste) Quartil? (Der Median wird weggelassen.)"),
        steps: {
          tr: ["Sıralanmış veri: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}.", "Ortanca {v4}; alt yarı {v1}, {v2}, {v3}.", "Alt çeyrek, alt yarının ortancası: {x}."],
          en: ["Sorted: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}.", "Median {v4}; lower half {v1}, {v2}, {v3}.", "Lower quartile, the median of the lower half: {x}."],
          de: ["Geordnet: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}.", "Median {v4}; untere Hälfte {v1}, {v2}, {v3}.", "Unteres Quartil, Median der unteren Hälfte: {x}."],
        } },
      { vars: { v1: { min: 100, max: 140 }, e1: { min: 3, max: 9 }, e2: { min: 3, max: 9 }, e3: { min: 3, max: 9 }, e4: { min: 3, max: 9 }, e5: { min: 3, max: 9 }, e6: { min: 3, max: 9 },
          v2: "v1 + e1", v3: "v2 + e2", v4: "v3 + e3", v5: "v4 + e4", v6: "v5 + e5", v7: "v6 + e6", x: "v6", d1: "v7", d2: "v5", d3: "v4", d4: "v2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kafede yedi günde satılan çay sayıları şöyledir: {v3}, {v6}, {v1}, {v7}, {v2}, {v5}, {v4}. Bu verinin üst çeyreği (üçüncü çeyreği) kaçtır? (Ortanca dışarıda bırakılır.)",
          "The numbers of teas a café sold on seven days were: {v3}, {v6}, {v1}, {v7}, {v2}, {v5}, {v4}. What is the upper (third) quartile? (The median is left out.)",
          "Die an sieben Tagen in einem Café verkauften Tees waren: {v3}, {v6}, {v1}, {v7}, {v2}, {v5}, {v4}. Wie groß ist das obere (dritte) Quartil? (Der Median wird weggelassen.)"),
        steps: {
          tr: ["Sıralanmış veri: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}.", "Ortanca {v4}; üst yarı {v5}, {v6}, {v7}.", "Üst çeyrek: {x}."],
          en: ["Sorted: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}.", "Median {v4}; upper half {v5}, {v6}, {v7}.", "Upper quartile: {x}."],
          de: ["Geordnet: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}.", "Median {v4}; obere Hälfte {v5}, {v6}, {v7}.", "Oberes Quartil: {x}."],
        } },
      { vars: { m: { min: 20, max: 40 }, a: { min: 3, max: 9 }, b: { min: 3, max: 9 }, c: { min: 3, max: 9 }, d: { min: 3, max: 9 },
          q1: "m + a", me: "q1 + b", q3: "me + c", M: "q3 + d", x: "M - m", d1: "q3 - q1", d2: "M - me", d3: "me - m", d4: "M" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kutu grafiğinde en küçük değer {m}, alt çeyrek {q1}, ortanca {me}, üst çeyrek {q3} ve en büyük değer {M} olarak gösteriliyor. Verinin açıklığı kaçtır?",
          "A box plot shows minimum {m}, lower quartile {q1}, median {me}, upper quartile {q3} and maximum {M}. What is the range of the data?",
          "Ein Boxplot zeigt Minimum {m}, unteres Quartil {q1}, Median {me}, oberes Quartil {q3} und Maximum {M}. Wie groß ist die Spannweite?"),
        steps: {
          tr: ["Açıklık = en büyük değer − en küçük değer.", "{M} − {m}.", "= {x}. (Sık hata: kutunun boyu olan çeyrekler açıklığını, {=q3-q1}, vermek.)"],
          en: ["Range = maximum − minimum.", "{M} − {m}.", "= {x}. (Common mistake: giving the length of the box, the interquartile range {=q3-q1}.)"],
          de: ["Spannweite = Maximum − Minimum.", "{M} − {m}.", "= {x}. (Häufiger Fehler: die Boxlänge, den Quartilsabstand {=q3-q1}, angeben.)"],
        } },
      { vars: { n: { values: [4, 5, 9] }, o: { min: 10, max: 30 }, y: { min: 60, max: 120 }, x: "(n * o + y) / (n + 1) - o", d1: "y - o", d2: "(y - o) / n", d3: "0", d4: "(n * o + y) / (n + 1)" },
        where: ["x == round(x)", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ortalaması {o} olan {n} değerlik bir veriye {y} gibi çok büyük bir değer ekleniyor. Aritmetik ortalama kaç artar?",
          "A very large value, {y}, is added to a data set of {n} values with mean {o}. By how much does the mean increase?",
          "Zu {n} Werten mit Mittelwert {o} kommt der sehr große Wert {y} hinzu. Um wie viel steigt der Mittelwert?"),
        steps: {
          tr: ["Eski toplam {n} · {o} = {=n*o}; yeni toplam {=n*o+y}, değer sayısı {=n+1}.", "Yeni ortalama: {=n*o+y} / {=n+1} = {=(n*o+y)/(n+1)}.", "Artış: {=(n*o+y)/(n+1)} − {o} = {x}. (Aykırı bir değer ortalamayı çok etkiler; ortancayı daha az etkiler.)"],
          en: ["Old sum {n} · {o} = {=n*o}; new sum {=n*o+y}, number of values {=n+1}.", "New mean: {=n*o+y} / {=n+1} = {=(n*o+y)/(n+1)}.", "Increase: {=(n*o+y)/(n+1)} − {o} = {x}. (An outlier changes the mean a lot, the median much less.)"],
          de: ["Alte Summe {n} · {o} = {=n*o}; neue Summe {=n*o+y}, Anzahl {=n+1}.", "Neuer Mittelwert: {=n*o+y} / {=n+1} = {=(n*o+y)/(n+1)}.", "Anstieg: {=(n*o+y)/(n+1)} − {o} = {x}. (Ein Ausreißer verändert den Mittelwert stark, den Median kaum.)"],
        } },
    ],
  });

  // ---------- 4) Kolay: deneysel olasılık (kesirli cevap) ----------
  addO({
    id: "mat-tyt-deneysel-olasilik", level: 1, kesir: true,
    vars: { N: { values: [40, 50, 60, 80, 100, 120] }, k: { min: 5, max: 30 }, x: "k / N", d1: "1 / 6", d2: "(N - k) / N", d3: "k / 100", d4: "1 / k" },
    where: ["k < N", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir zar {N} kez atılıyor ve 6 sayısı {k} kez geliyor. Bu deneye göre 6 gelmesinin deneysel olasılığı kaçtır?",
      "A die is rolled {N} times and a 6 comes up {k} times. Based on this experiment, what is the experimental probability of rolling a 6?",
      "Ein Würfel wird {N}-mal geworfen, die 6 fällt {k}-mal. Wie groß ist nach diesem Versuch die experimentelle Wahrscheinlichkeit für eine 6?"),
    steps: {
      tr: ["Deneysel olasılık = olayın gözlenme sayısı / deneme sayısı.", "{k} / {N}.", "= {=x:k}. (Sık hata: teorik olasılık olan 1/6 değerini vermek.)"],
      en: ["Experimental probability = number of times observed / number of trials.", "{k} / {N}.", "= {=x:k}. (Common mistake: giving the theoretical probability 1/6.)"],
      de: ["Experimentelle Wahrscheinlichkeit = Anzahl der Beobachtungen / Anzahl der Versuche.", "{k} / {N}.", "= {=x:k}. (Häufiger Fehler: die theoretische Wahrscheinlichkeit 1/6 angeben.)"],
    },
    // Kurgular: zar, para (tura), trafik ışığı gözlemi, tahmin (beklenen sayı), göreli sıklık tablosu
    scenarios: [
      {},
      { vars: { N: { values: [20, 30, 40, 50] }, k: { min: 6, max: 30 }, x: "k / N", d1: "1 / 2", d2: "(N - k) / N", d3: "k / (N - k)", d4: "1 / k" },
        where: ["k < N", "2 * k != N", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir madenî para {N} kez atılıyor ve {k} kez tura geliyor. Tura gelmesinin deneysel olasılığı kaçtır?",
          "A coin is tossed {N} times and lands tails {k} times. What is the experimental probability of tails?",
          "Eine Münze wird {N}-mal geworfen und zeigt {k}-mal Zahl. Wie groß ist die experimentelle Wahrscheinlichkeit für Zahl?"),
        steps: {
          tr: ["Deneme sayısı {N}, tura sayısı {k}.", "Deneysel olasılık: {k} / {N}.", "= {=x:k}. (Teorik olasılık 1/2'dir; deneme sayısı arttıkça deneysel olasılık ona yaklaşır.)"],
          en: ["Trials {N}, tails {k}.", "Experimental probability: {k} / {N}.", "= {=x:k}. (The theoretical probability is 1/2; with more trials the experimental value tends to get closer.)"],
          de: ["Versuche {N}, Zahl {k}.", "Experimentelle Wahrscheinlichkeit: {k} / {N}.", "= {=x:k}. (Theoretisch 1/2; mit mehr Versuchen nähert sich der Wert meist an.)"],
        } },
      { vars: { N: { values: [60, 80, 100, 120, 150] }, r: { min: 10, max: 50 }, y: { min: 5, max: 20 }, g: "N - r - y", x: "r / N", d1: "1 / 3", d2: "g / N", d3: "r / (y + g)", d4: "y / N" },
        where: ["g > 0", "r != g", "r != y", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kavşakta trafik ışığı {N} kez gözleniyor: {r} kez kırmızı, {y} kez sarı, {g} kez yeşil yanıyor. Bu gözlemlere göre ışığın kırmızı olma olasılığı kaçtır?",
          "A traffic light is observed {N} times: red {r} times, amber {y} times, green {g} times. Based on these observations, what is the probability that it is red?",
          "Eine Ampel wird {N}-mal beobachtet: {r}-mal rot, {y}-mal gelb, {g}-mal grün. Wie groß ist nach diesen Beobachtungen die Wahrscheinlichkeit für Rot?"),
        steps: {
          tr: ["Toplam gözlem {N}, kırmızı {r}.", "Deneysel olasılık: {r} / {N}.", "= {=x:k}. (Sık hata: üç renk olduğu için 1/3 demek.)"],
          en: ["Total observations {N}, red {r}.", "Experimental probability: {r} / {N}.", "= {=x:k}. (Common mistake: saying 1/3 because there are three colours.)"],
          de: ["Beobachtungen insgesamt {N}, rot {r}.", "Experimentelle Wahrscheinlichkeit: {r} / {N}.", "= {=x:k}. (Häufiger Fehler: wegen drei Farben 1/3 sagen.)"],
        } },
      { vars: { N: { values: [50, 100, 200] }, k: { min: 5, max: 40 }, M: { values: [500, 1000, 2000] }, x: "M * k / N", d1: "k", d2: "M / N", d3: "M * k / N / 2", d4: "M - k" },
        where: ["k < N", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir fabrikada rastgele seçilen {N} ampulden {k} tanesi bozuk çıkıyor. Bu deneye göre aynı fabrikanın ürettiği {M} ampulden kaç tanesinin bozuk olması beklenir?",
          "In a factory, {k} out of {N} randomly chosen bulbs are faulty. Based on this, how many of {M} bulbs from the same factory are expected to be faulty?",
          "In einer Fabrik sind von {N} zufällig gewählten Glühbirnen {k} defekt. Wie viele von {M} Birnen derselben Fabrik sind danach voraussichtlich defekt?"),
        steps: {
          tr: ["Deneysel olasılık: {k} / {N}.", "Beklenen sayı = olasılık · toplam adet.", "{M} · {k} / {N} = {x}."],
          en: ["Experimental probability: {k} / {N}.", "Expected number = probability · total.", "{M} · {k} / {N} = {x}."],
          de: ["Experimentelle Wahrscheinlichkeit: {k} / {N}.", "Erwartete Anzahl = Wahrscheinlichkeit · Gesamtzahl.", "{M} · {k} / {N} = {x}."],
        } },
      { vars: { a: { min: 5, max: 20 }, b: { min: 5, max: 20 }, c: { min: 5, max: 20 }, N: "a + b + c", x: "(a + b) / N", d1: "a / N", d2: "2 / 3", d3: "c / N", d4: "(a + b) / c" },
        where: ["a != b", "b != c", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir okulda öğrencilere en sevdikleri ders soruluyor: {a} kişi matematik, {b} kişi fizik, {c} kişi edebiyat diyor. Bu ankete göre rastgele seçilen bir öğrencinin matematik ya da fizik demesinin göreli sıklığı (deneysel olasılığı) kaçtır?",
          "Students are asked their favourite subject: {a} say maths, {b} physics and {c} literature. Based on this survey, what is the relative frequency (experimental probability) that a randomly chosen student says maths or physics?",
          "Schüler werden nach ihrem Lieblingsfach gefragt: {a} sagen Mathe, {b} Physik, {c} Literatur. Wie groß ist nach dieser Umfrage die relative Häufigkeit (experimentelle Wahrscheinlichkeit), dass ein zufällig gewählter Schüler Mathe oder Physik sagt?"),
        steps: {
          tr: ["Toplam yanıt: {a} + {b} + {c} = {N}.", "Matematik ya da fizik diyenler: {a} + {b} = {=a+b}.", "Göreli sıklık: {=a+b}/{N} = {=x:k}."],
          en: ["Total answers: {a} + {b} + {c} = {N}.", "Maths or physics: {a} + {b} = {=a+b}.", "Relative frequency: {=a+b}/{N} = {=x:k}."],
          de: ["Antworten insgesamt: {a} + {b} + {c} = {N}.", "Mathe oder Physik: {a} + {b} = {=a+b}.", "Relative Häufigkeit: {=a+b}/{N} = {=x:k}."],
        } },
    ],
  });
})();
