// MATEMATİK · TYT temel matematik — Sayılar 2 (#214): ardışık sayılar, bölme ve kalan, asal sayılar, faktöriyel.
// Her kalıp kendi ailesidir (aile yazılmaz); 5 kurgu, kurgular ayrı durumlardır.
// Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT). Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-sayilar2.js bağımsız olarak (sayarak, deneyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-sayilar", grade: 9, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const INT = ANS.map((v) => `${v} == round(${v})`);

  // ---------- 1) Kolay: ardışık sayılar ----------
  add({
    id: "mat-tyt-ardisik-sayilar", level: 1,
    vars: { a: { min: 3, max: 30 }, b: { min: 40, max: 120 }, x: "b - a + 1", d1: "b - a", d2: "b - a + 2", d3: "(b - a) / 2", d4: "b + a" },
    where: [...POS, ...INT, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir sinema salonunda koltuklar {a} numaradan {b} numaraya kadar sırayla numaralanmıştır. Bu salonda kaç koltuk vardır?",
      "In a cinema, the seats are numbered in order from {a} to {b}. How many seats are there?",
      "In einem Kino sind die Sitze der Reihe nach von {a} bis {b} nummeriert. Wie viele Sitze gibt es?"),
    steps: {
      tr: ["Ardışık sayıların adedi: son − ilk + 1.", "{b} − {a} + 1.", "Koltuk sayısı: {x}. (Sık hata: 1 eklemeyi unutmak.)"],
      en: ["Number of consecutive numbers: last − first + 1.", "{b} − {a} + 1.", "Number of seats: {x}. (Common mistake: forgetting to add 1.)"],
      de: ["Anzahl aufeinanderfolgender Zahlen: letzte − erste + 1.", "{b} − {a} + 1.", "Anzahl der Sitze: {x}. (Häufiger Fehler: 1 vergessen.)"],
    },
    // Kurgular: koltuk sayısı (terim sayısı), 1'den n'ye toplam, ardışık çift sayıların toplamı, ortadaki sayı, adımlı dizide terim sayısı
    scenarios: [
      {},
      { vars: { n: { min: 10, max: 40 }, x: "n * (n + 1) / 2", d1: "n * n / 2", d2: "n * (n - 1) / 2", d3: "n * (n + 1)", d4: "x + n" },
        where: [...POS, ...INT, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci kumbarasına ilk gün 1 TL, ikinci gün 2 TL, üçüncü gün 3 TL atıyor ve her gün bir önceki günden 1 TL fazla atmaya devam ediyor. {n} günün sonunda kumbarada kaç TL birikmiş olur?",
          "A student puts 1 TL into a money box on the first day, 2 TL on the second, 3 TL on the third, and keeps putting in 1 TL more each day. How many TL have been saved after {n} days?",
          "Eine Schülerin wirft am ersten Tag 1 TL in ihre Spardose, am zweiten 2 TL, am dritten 3 TL und jeden Tag 1 TL mehr. Wie viele TL hat sie nach {n} Tagen gespart?"),
        steps: {
          tr: ["Toplam 1 + 2 + … + {n}.", "1'den n'ye toplam: n · (n + 1) / 2 = {n} · {=n+1} / 2.", "Toplam: {x} TL."],
          en: ["The total is 1 + 2 + … + {n}.", "Sum from 1 to n: n · (n + 1) / 2 = {n} · {=n+1} / 2.", "Total: {x} TL."],
          de: ["Summe 1 + 2 + … + {n}.", "Summe von 1 bis n: n · (n + 1) / 2 = {n} · {=n+1} / 2.", "Summe: {x} TL."],
        } },
      { vars: { n: { min: 8, max: 30 }, x: "n * (n + 1)", d1: "n * (n + 1) / 2", d2: "n * n", d3: "2 * n * n", d4: "x + 2 * n" },
        where: [...POS, ...INT, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "2 + 4 + 6 + … + {=2*n} toplamının sonucu kaçtır?",
          "What is the value of 2 + 4 + 6 + … + {=2*n}?",
          "Welchen Wert hat 2 + 4 + 6 + … + {=2*n}?"),
        steps: {
          tr: ["Her terim 2'nin katıdır: 2 · (1 + 2 + … + {n}).", "1 + 2 + … + {n} = {=n*(n+1)/2}.", "Toplam: 2 · {=n*(n+1)/2} = {x}."],
          en: ["Every term is a multiple of 2: 2 · (1 + 2 + … + {n}).", "1 + 2 + … + {n} = {=n*(n+1)/2}.", "Sum: 2 · {=n*(n+1)/2} = {x}."],
          de: ["Jeder Summand ist ein Vielfaches von 2: 2 · (1 + 2 + … + {n}).", "1 + 2 + … + {n} = {=n*(n+1)/2}.", "Summe: 2 · {=n*(n+1)/2} = {x}."],
        } },
      { vars: { k: { values: [5, 7, 9] }, m: { min: 10, max: 60 }, S: "k * m", x: "m + (k - 1) / 2", d1: "m", d2: "m - (k - 1) / 2", d3: "S / (k - 1)", d4: "x + 1" },
        where: [...POS, ...INT, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ardışık {k} doğal sayının toplamı {S} olduğuna göre bu sayıların en büyüğü kaçtır?",
          "The sum of {k} consecutive natural numbers is {S}. What is the largest of these numbers?",
          "Die Summe von {k} aufeinanderfolgenden natürlichen Zahlen ist {S}. Wie heißt die größte dieser Zahlen?"),
        steps: {
          tr: ["Terim sayısı tek olduğundan ortadaki sayı ortalamaya eşittir: {S} / {k} = {m}.", "Ortanın iki yanında {=(k-1)/2} sayı vardır.", "En büyük: {m} + {=(k-1)/2} = {x}."],
          en: ["With an odd number of terms, the middle number equals the average: {S} / {k} = {m}.", "There are {=(k-1)/2} numbers on each side of the middle.", "Largest: {m} + {=(k-1)/2} = {x}."],
          de: ["Bei ungerader Anzahl ist die mittlere Zahl der Durchschnitt: {S} / {k} = {m}.", "Auf jeder Seite der Mitte stehen {=(k-1)/2} Zahlen.", "Größte: {m} + {=(k-1)/2} = {x}."],
        } },
      { vars: { s: { values: [3, 4, 5, 6, 7] }, a: { min: 2, max: 9 }, n: { min: 12, max: 40 }, b: "a + (n - 1) * s", x: "n", d1: "n - 1", d2: "n + 1", d3: "2 * n", d4: "floor(b / s)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir bahçıvan düz bir yol boyunca fidanları, ilki yolun başından {a} m uzakta olacak ve aralarında {s} metre bulunacak biçimde dikiyor. Son fidan yolun başından {b} m uzaktaysa kaç fidan dikilmiştir?",
          "A gardener plants saplings along a straight path, {s} metres apart, the first one {a} m from the start of the path. If the last sapling is {b} m from the start, how many saplings are planted?",
          "Ein Gärtner pflanzt entlang eines geraden Weges Setzlinge im Abstand von {s} m; der erste steht {a} m vom Wegbeginn. Steht der letzte {b} m vom Wegbeginn, wie viele Setzlinge wurden gepflanzt?"),
        steps: {
          tr: ["İlk ile son fidan arası: {b} − {a} = {=b-a} m.", "Aralık sayısı: {=b-a} / {s} = {=(b-a)/s}.", "Fidan sayısı aralık sayısından 1 fazladır: {x}."],
          en: ["From the first to the last sapling: {b} − {a} = {=b-a} m.", "Number of gaps: {=b-a} / {s} = {=(b-a)/s}.", "There is one more sapling than gaps: {x}."],
          de: ["Vom ersten bis zum letzten Setzling: {b} − {a} = {=b-a} m.", "Anzahl der Abstände: {=b-a} / {s} = {=(b-a)/s}.", "Es gibt einen Setzling mehr als Abstände: {x}."],
        } },
    ],
  });

  // ---------- 2) Orta: bölme ve kalan ----------
  add({
    id: "mat-tyt-bolme-kalan", level: 2,
    vars: { b: { min: 6, max: 15 }, q: { min: 5, max: 30 }, r: { min: 1, max: 14 }, A: "b * q + r", x: "A", d1: "b * q", d2: "b * r + q", d3: "A + b", d4: "(b + 1) * q + r" },
    where: ["r < b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir sayı {b} ile bölündüğünde bölüm {q}, kalan {r} oluyor. Bu sayı kaçtır?",
      "When a number is divided by {b}, the quotient is {q} and the remainder is {r}. What is the number?",
      "Teilt man eine Zahl durch {b}, ist der Quotient {q} und der Rest {r}. Wie lautet die Zahl?"),
    steps: {
      tr: ["Bölünen = bölen · bölüm + kalan.", "{b} · {q} + {r}.", "Sayı: {x}."],
      en: ["Dividend = divisor · quotient + remainder.", "{b} · {q} + {r}.", "Number: {x}."],
      de: ["Dividend = Divisor · Quotient + Rest.", "{b} · {q} + {r}.", "Zahl: {x}."],
    },
    // Kurgular: bölünen bulma, katlı bölenin kalanından küçüğün kalanı, ifadenin kalanı, en büyük kalan ile en büyük sayı, haftanın günü
    scenarios: [
      {},
      { vars: { m: { values: [2, 3, 4] }, b: { values: [3, 4, 5] }, r: { min: 1, max: 19 }, x: "r % b", d1: "r", d2: "b - x", d3: "(r + 1) % b", d4: "m * b - r" },
        where: ["r < m * b", "r >= b", "x > 0", "d2 != x", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sayı {=m*b} ile bölündüğünde kalan {r} oluyor. Aynı sayı {b} ile bölündüğünde kalan kaç olur?",
          "When a number is divided by {=m*b}, the remainder is {r}. What is the remainder when the same number is divided by {b}?",
          "Bei Division einer Zahl durch {=m*b} bleibt der Rest {r}. Welcher Rest bleibt bei Division derselben Zahl durch {b}?"),
        steps: {
          tr: ["Sayı {=m*b}k + {r} biçimindedir; {=m*b}k terimi {b} ile tam bölünür.", "Kalan, {r} sayısının {b} ile bölümünden kalandır.", "{r} = {b} · {=floor(r/b)} + {x} → kalan {x}."],
          en: ["The number is {=m*b}k + {r}; the term {=m*b}k is divisible by {b}.", "The remainder is that of {r} divided by {b}.", "{r} = {b} · {=floor(r/b)} + {x} → remainder {x}."],
          de: ["Die Zahl ist {=m*b}k + {r}; der Term {=m*b}k ist durch {b} teilbar.", "Der Rest ist der von {r} bei Division durch {b}.", "{r} = {b} · {=floor(r/b)} + {x} → Rest {x}."],
        } },
      { vars: { b: { values: [5, 6, 7, 8, 9] }, r: { min: 1, max: 8 }, c: { values: [2, 3, 4] }, e: { min: 1, max: 9 }, x: "(c * r + e) % b", d1: "c * r + e", d2: "(r + e) % b", d3: "(c * r) % b", d4: "(c * r + e + 1) % b" },
        where: ["r < b", "x > 0", "d1 > b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "A doğal sayısının {b} ile bölümünden kalan {r} olduğuna göre {c}A + {e} sayısının {b} ile bölümünden kalan kaçtır?",
          "The remainder when the natural number A is divided by {b} is {r}. What is the remainder when {c}A + {e} is divided by {b}?",
          "Die natürliche Zahl A lässt bei Division durch {b} den Rest {r}. Welchen Rest lässt {c}A + {e} bei Division durch {b}?"),
        steps: {
          tr: ["A yerine kalanı yazmak yeter: {c} · {r} + {e} = {=c*r+e}.", "{=c*r+e} sayısı {b} ile bölünür.", "Kalan: {x}. (Sık hata: {=c*r+e} sayısını kalan sanmak; kalan bölenden küçük olmalı.)"],
          en: ["It is enough to replace A by its remainder: {c} · {r} + {e} = {=c*r+e}.", "Divide {=c*r+e} by {b}.", "Remainder: {x}. (Common mistake: taking {=c*r+e} as the remainder; a remainder must be smaller than the divisor.)"],
          de: ["Es genügt, A durch den Rest zu ersetzen: {c} · {r} + {e} = {=c*r+e}.", "{=c*r+e} durch {b} teilen.", "Rest: {x}. (Häufiger Fehler: {=c*r+e} als Rest nehmen; der Rest muss kleiner als der Divisor sein.)"],
        } },
      { vars: { b: { min: 6, max: 15 }, q: { min: 4, max: 12 }, x: "b * q + b - 1", d1: "b * q + b", d2: "b * q", d3: "b * q + q", d4: "(b - 1) * q + b - 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir bölme işleminde bölen {b}, bölüm {q} olarak veriliyor. Kalan olabildiğince büyük olduğuna göre bölünen sayı kaçtır?",
          "In a division, the divisor is {b} and the quotient is {q}. If the remainder is as large as possible, what is the dividend?",
          "Bei einer Division ist der Divisor {b} und der Quotient {q}. Wie lautet der Dividend, wenn der Rest so groß wie möglich ist?"),
        steps: {
          tr: ["Kalan bölenden küçük olmalı: en büyük kalan {b} − 1 = {=b-1}.", "Bölünen = {b} · {q} + {=b-1}.", "Bölünen: {x}. (Sık hata: kalanı bölene eşit almak.)"],
          en: ["The remainder must be smaller than the divisor: the largest is {b} − 1 = {=b-1}.", "Dividend = {b} · {q} + {=b-1}.", "Dividend: {x}. (Common mistake: taking the remainder equal to the divisor.)"],
          de: ["Der Rest muss kleiner als der Divisor sein: höchstens {b} − 1 = {=b-1}.", "Dividend = {b} · {q} + {=b-1}.", "Dividend: {x}. (Häufiger Fehler: den Rest gleich dem Divisor setzen.)"],
        } },
      { vars: { g: { min: 1, max: 7 }, n: { min: 20, max: 200 }, x: "((g - 1 + n) % 7) + 1", d1: "((g + n) % 7) + 1", d2: "((g - 2 + n) % 7) + 1", d3: "(n % 7) + 1", d4: "((g + 2 + n) % 7) + 1" },
        where: ["n % 7 != 0", "d3 != x", "d3 != d1", "d3 != d2", "d3 != d4"],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Haftanın günleri pazartesi = 1, salı = 2, …, pazar = 7 biçiminde numaralanıyor. Bugün haftanın {g}. günü ise bugünden {n} gün sonra haftanın kaçıncı günü olur?",
          "The days of the week are numbered Monday = 1, Tuesday = 2, …, Sunday = 7. If today is day {g} of the week, which day of the week is it {n} days from today?",
          "Die Wochentage sind nummeriert: Montag = 1, Dienstag = 2, …, Sonntag = 7. Heute ist Tag {g} der Woche. Welcher Wochentag ist in {n} Tagen?"),
        steps: {
          tr: ["Her 7 günde aynı güne dönülür: {n} gün = {=floor(n/7)} hafta + {=n%7} gün.", "Yalnız kalan {=n%7} gün ilerlenir: {g} + {=n%7}.", "7'yi aşarsa 7 çıkarılır: {x}. gün."],
          en: ["Every 7 days the same day returns: {n} days = {=floor(n/7)} weeks + {=n%7} days.", "Only the remaining {=n%7} days count: {g} + {=n%7}.", "Subtract 7 if it goes past 7: day {x}."],
          de: ["Alle 7 Tage kehrt derselbe Tag wieder: {n} Tage = {=floor(n/7)} Wochen + {=n%7} Tage.", "Nur die übrigen {=n%7} Tage zählen: {g} + {=n%7}.", "Über 7 hinaus 7 abziehen: Tag {x}."],
        } },
    ],
  });

  // ---------- 3) Kolay: asal sayılar ----------
  add({
    id: "mat-tyt-asal-sayilar", level: 1,
    vars: { a: { values: [10, 20, 30, 40, 50, 60, 70, 80] }, w: { values: [20, 30] }, b: "a + w",
      x: "primecount(a, b)", d1: "x + 1", d2: "x - 1", d3: "w / 2", d4: "x + 2" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{a} ile {b} arasında kaç tane asal sayı vardır?",
      "How many prime numbers are there between {a} and {b}?",
      "Wie viele Primzahlen liegen zwischen {a} und {b}?"),
    steps: {
      tr: ["Asal sayı, yalnız 1'e ve kendisine bölünen 1'den büyük doğal sayıdır.", "{a} ile {b} arasındaki tek sayılar 3, 5, 7 ile bölünebilme açısından tek tek denetlenir (çift sayılar asal olamaz).", "Asal sayı adedi: {x}."],
      en: ["A prime is a natural number greater than 1 divisible only by 1 and itself.", "Check the odd numbers between {a} and {b} for divisibility by 3, 5 and 7 one by one (even numbers cannot be prime).", "Number of primes: {x}."],
      de: ["Eine Primzahl ist eine natürliche Zahl größer als 1, die nur durch 1 und sich selbst teilbar ist.", "Die ungeraden Zahlen zwischen {a} und {b} einzeln auf Teilbarkeit durch 3, 5 und 7 prüfen (gerade Zahlen sind keine Primzahlen).", "Anzahl der Primzahlen: {x}."],
    },
    // Kurgular: aralıktaki asal sayısı, aralıktaki asalların toplamı, toplamı tek olan iki asalın çarpımı, bir sayıdan sonraki ilk asal, iki asalın çarpımından fark
    scenarios: [
      {},
      { vars: { a: { values: [10, 20, 30, 40, 50] }, b: "a + 20", x: "primesum(a, b)", d1: "x - nextprime(a)", d2: "x + 2", d3: "primecount(a, b) * (a + 10)", d4: "x + nextprime(b)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir oyunda {a} ile {b} arasındaki asal sayıların her biri bir karta yazılıyor. Kartlardaki sayıların toplamı kaçtır?",
          "In a game, each prime number between {a} and {b} is written on a card. What is the sum of the numbers on the cards?",
          "In einem Spiel wird jede Primzahl zwischen {a} und {b} auf eine Karte geschrieben. Wie groß ist die Summe der Zahlen auf den Karten?"),
        steps: {
          tr: ["{a} ile {b} arasındaki asal sayılar bulunur (çiftler ve 3, 5, 7'nin katları elenir).", "Bu aralıkta {=primecount(a,b)} asal sayı vardır.", "Toplamları: {x}."],
          en: ["Find the primes between {a} and {b} (rule out even numbers and multiples of 3, 5, 7).", "There are {=primecount(a,b)} primes in this range.", "Their sum: {x}."],
          de: ["Die Primzahlen zwischen {a} und {b} bestimmen (gerade Zahlen und Vielfache von 3, 5, 7 streichen).", "In diesem Bereich gibt es {=primecount(a,b)} Primzahlen.", "Ihre Summe: {x}."],
        } },
      { vars: { p: { values: [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43] }, S: "p + 2", x: "2 * p", d1: "p * p", d2: "S * 2", d3: "p - 2", d4: "2 * p + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "a ve b asal sayılardır. a + b = {S} olduğuna göre a · b çarpımı kaçtır?",
          "a and b are prime numbers. If a + b = {S}, what is a · b?",
          "a und b sind Primzahlen. Wenn a + b = {S} ist, wie groß ist a · b?"),
        steps: {
          tr: ["İki asalın toplamı tek ({S}) ise biri çift olmalıdır; tek çift asal 2'dir.", "Diğeri {S} − 2 = {p} (asal).", "Çarpım: 2 · {p} = {x}."],
          en: ["If the sum of two primes is odd ({S}), one of them must be even; the only even prime is 2.", "The other is {S} − 2 = {p} (prime).", "Product: 2 · {p} = {x}."],
          de: ["Ist die Summe zweier Primzahlen ungerade ({S}), muss eine gerade sein; die einzige gerade Primzahl ist 2.", "Die andere ist {S} − 2 = {p} (Primzahl).", "Produkt: 2 · {p} = {x}."],
        } },
      { vars: { a: { min: 24, max: 110 }, x: "nextprime(a)", d1: "a + 1", d2: "nextprime(x)", d3: "x - 2", d4: "a + 2" },
        where: ["isprime(a + 1) == 0", "isprime(a + 2) == 0", "isprime(x - 2) == 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir apartmanın daire numaraları ardışık sayılardır. Kerem'in dairesinin numarası, {a} sayısından büyük olan en küçük asal sayıdır. Kerem'in daire numarası kaçtır?",
          "The flat numbers in a building are consecutive. Lucas's flat number is the smallest prime number greater than {a}. What is Lucas's flat number?",
          "Die Wohnungsnummern eines Hauses sind aufeinanderfolgend. Felix' Wohnungsnummer ist die kleinste Primzahl größer als {a}. Welche Nummer hat seine Wohnung?"),
        steps: {
          tr: ["{a} sayısından sonraki sayılar sırayla denenir.", "Çift sayılar ve 3, 5, 7'nin katları asal değildir.", "İlk asal: {x}."],
          en: ["Try the numbers after {a} in order.", "Even numbers and multiples of 3, 5, 7 are not prime.", "The first prime: {x}."],
          de: ["Die Zahlen nach {a} der Reihe nach prüfen.", "Gerade Zahlen und Vielfache von 3, 5, 7 sind keine Primzahlen.", "Die erste Primzahl: {x}."],
        } },
      { vars: { i: { min: 1, max: 6 }, j: { min: 2, max: 9 }, p: "pick(i, 3, 5, 7, 11, 13, 17)", q: "pick(j, 5, 7, 11, 13, 17, 19, 23, 29, 31)", N: "p * q",
          x: "q - p", d1: "q + p", d2: "N - q", d3: "q - p + 2", d4: "N / 2" },
        where: ["p < q", "N <= 400", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "a ve b asal sayılardır ve a sayısı b sayısından küçüktür. a · b = {N} olduğuna göre b − a farkı kaçtır?",
          "a and b are prime numbers, and a is less than b. If a · b = {N}, what is b − a?",
          "a und b sind Primzahlen, und a ist kleiner als b. Wenn a · b = {N} ist, wie groß ist b − a?"),
        steps: {
          tr: ["{N} asal çarpanlarına ayrılır: küçük asallar sırayla denenir.", "{N} = {p} · {q}.", "b − a = {q} − {p} = {x}."],
          en: ["Factorise {N} into primes: try small primes in order.", "{N} = {p} · {q}.", "b − a = {q} − {p} = {x}."],
          de: ["{N} in Primfaktoren zerlegen: kleine Primzahlen der Reihe nach probieren.", "{N} = {p} · {q}.", "b − a = {q} − {p} = {x}."],
        } },
    ],
  });
})();
