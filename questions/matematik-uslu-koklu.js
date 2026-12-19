// MATEMATİK · TYT temel matematik — Üslü ve köklü sayılar 2 (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-uslu-koklu.js bağımsız olarak (üsleri tek tek deneyerek, kökleri tam sayıları sayarak) yeniden hesaplar.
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

  // ---------- 1) Kolay: üslü ifadelerde işlem ----------
  add({
    id: "mat-tyt-uslu-islem", level: 1,
    vars: { a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, c: { min: 2, max: 9 }, x: "a + b - c", d1: "a * b / c", d2: "a + b + c", d3: "a * b - c", d4: "a - b + c" },
    where: ["a + b > c", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Tabanları aynı olan üslü sayılarla yapılan 2<sup>{a}</sup> · 2<sup>{b}</sup> / 2<sup>{c}</sup> işleminin sonucu 2<sup>n</sup> biçiminde yazılıyor. n kaçtır?",
      "The result of 2<sup>{a}</sup> · 2<sup>{b}</sup> / 2<sup>{c}</sup>, a calculation with powers of the same base, is written as 2<sup>n</sup>. What is n?",
      "Das Ergebnis von 2<sup>{a}</sup> · 2<sup>{b}</sup> / 2<sup>{c}</sup>, einer Rechnung mit Potenzen gleicher Basis, wird als 2<sup>n</sup> geschrieben. Wie groß ist n?"),
    steps: {
      tr: ["Tabanları aynı üslü sayılar çarpılırken üsler toplanır, bölünürken çıkarılır.", "n = {a} + {b} − {c}.", "n = {x}. (Sık hata: üsleri çarpmak.)"],
      en: ["With the same base, exponents add when multiplying and subtract when dividing.", "n = {a} + {b} − {c}.", "n = {x}. (Common mistake: multiplying the exponents.)"],
      de: ["Bei gleicher Basis addieren sich die Exponenten beim Multiplizieren und subtrahieren sich beim Dividieren.", "n = {a} + {b} − {c}.", "n = {x}. (Häufiger Fehler: die Exponenten multiplizieren.)"],
    },
    // Kurgular: çarpma-bölme, kuvvetin kuvveti, aynı terimlerin toplamı, sıfırıncı ve negatif üs, basamak sayısı
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 6 }, b: { min: 2, max: 5 }, x: "a * b", d1: "a + b", d2: "a + b + 1", d3: "a * b + 1", d4: "a * b - 1" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kuvvetin kuvveti olan (3<sup>{a}</sup>)<sup>{b}</sup> ifadesi tek bir üslü sayı olarak 3<sup>n</sup> biçiminde yazılırsa n kaç olur?",
          "If the power of a power (3<sup>{a}</sup>)<sup>{b}</sup> is written as a single power 3<sup>n</sup>, what is n?",
          "Schreibt man die Potenz einer Potenz (3<sup>{a}</sup>)<sup>{b}</sup> als eine Potenz 3<sup>n</sup>, wie groß ist n?"),
        steps: {
          tr: ["Bir kuvvetin kuvvetinde üsler çarpılır.", "n = {a} · {b}.", "n = {x}. (Sık hata: üsleri toplamak.)"],
          en: ["For a power of a power, multiply the exponents.", "n = {a} · {b}.", "n = {x}. (Common mistake: adding the exponents.)"],
          de: ["Bei einer Potenz einer Potenz werden die Exponenten multipliziert.", "n = {a} · {b}.", "n = {x}. (Häufiger Fehler: die Exponenten addieren.)"],
        } },
      { vars: { a: { min: 3, max: 12 }, x: "a + 1", d1: "5 * a", d2: "a", d3: "a + 5", d4: "5 * a + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Beş tane eş terimin toplamı 5'in bir kuvvetine eşittir: 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> = 5<sup>n</sup>. Buna göre üs (n) kaçtır?",
          "The sum of five equal terms is a power of 5: 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> = 5<sup>n</sup>. What is the exponent n?",
          "Die Summe von fünf gleichen Summanden ist eine Potenz von 5: 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> + 5<sup>{a}</sup> = 5<sup>n</sup>. Wie groß ist der Exponent n?"),
        steps: {
          tr: ["Beş eş terim: 5 · 5<sup>{a}</sup>.", "5 · 5<sup>{a}</sup> = 5<sup>1</sup> · 5<sup>{a}</sup> = 5<sup>{=a+1}</sup>.", "n = {x}. (Sık hata: üsleri toplayıp 5 · {a} demek.)"],
          en: ["Five equal terms: 5 · 5<sup>{a}</sup>.", "5 · 5<sup>{a}</sup> = 5<sup>1</sup> · 5<sup>{a}</sup> = 5<sup>{=a+1}</sup>.", "n = {x}. (Common mistake: adding the exponents to get 5 · {a}.)"],
          de: ["Fünf gleiche Summanden: 5 · 5<sup>{a}</sup>.", "5 · 5<sup>{a}</sup> = 5<sup>1</sup> · 5<sup>{a}</sup> = 5<sup>{=a+1}</sup>.", "n = {x}. (Häufiger Fehler: die Exponenten zu 5 · {a} addieren.)"],
        } },
      { vars: { a: { min: 2, max: 9 }, b: { values: [2, 3, 4, 5] }, k: { min: 2, max: 3 }, x: "1 + pow(b, k)", d1: "pow(b, k)", d2: "0 - pow(b, k)", d3: "1 - pow(b, k)", d4: "a + pow(b, k)" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{a}<sup>0</sup> + (1/{b})<sup>−{k}</sup> işleminin sonucu kaçtır?",
          "What is {a}<sup>0</sup> + (1/{b})<sup>−{k}</sup>?",
          "Wie groß ist {a}<sup>0</sup> + (1/{b})<sup>−{k}</sup>?"),
        steps: {
          tr: ["Sıfırdan farklı her sayının sıfırıncı kuvveti 1'dir: {a}<sup>0</sup> = 1.", "Negatif üs kesri ters çevirir: (1/{b})<sup>−{k}</sup> = {b}<sup>{k}</sup> = {=pow(b,k)}.", "1 + {=pow(b,k)} = {x}. (Sık hata: {a}<sup>0</sup> = 0 almak.)"],
          en: ["Every non-zero number to the power 0 is 1: {a}<sup>0</sup> = 1.", "A negative exponent flips the fraction: (1/{b})<sup>−{k}</sup> = {b}<sup>{k}</sup> = {=pow(b,k)}.", "1 + {=pow(b,k)} = {x}. (Common mistake: taking {a}<sup>0</sup> = 0.)"],
          de: ["Jede Zahl ungleich 0 hoch 0 ist 1: {a}<sup>0</sup> = 1.", "Ein negativer Exponent kehrt den Bruch um: (1/{b})<sup>−{k}</sup> = {b}<sup>{k}</sup> = {=pow(b,k)}.", "1 + {=pow(b,k)} = {x}. (Häufiger Fehler: {a}<sup>0</sup> = 0 setzen.)"],
        } },
      { vars: { a: { min: 3, max: 9 }, e: { values: [4, 5, 6] }, b: "a + e", x: "a + floor(e * log(5) + 0.0000001) + 1", d1: "a + b", d2: "b", d3: "a + 1", d4: "b + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "2<sup>{a}</sup> · 5<sup>{b}</sup> sayısı kaç basamaklıdır?",
          "How many digits does the number 2<sup>{a}</sup> · 5<sup>{b}</sup> have?",
          "Wie viele Stellen hat die Zahl 2<sup>{a}</sup> · 5<sup>{b}</sup>?"),
        steps: {
          tr: ["2 ile 5 eşleşerek 10 yapar: 2<sup>{a}</sup> · 5<sup>{a}</sup> = 10<sup>{a}</sup>.", "Geriye 5<sup>{e}</sup> = {=pow(5,e)} kalır: sayı {=pow(5,e)} · 10<sup>{a}</sup>.", "{=pow(5,e)} sayısının basamakları ve {a} sıfır: {x} basamak."],
          en: ["Each 2 pairs with a 5 to make 10: 2<sup>{a}</sup> · 5<sup>{a}</sup> = 10<sup>{a}</sup>.", "5<sup>{e}</sup> = {=pow(5,e)} remains: the number is {=pow(5,e)} · 10<sup>{a}</sup>.", "The digits of {=pow(5,e)} plus {a} zeros: {x} digits."],
          de: ["Je eine 2 und eine 5 ergeben 10: 2<sup>{a}</sup> · 5<sup>{a}</sup> = 10<sup>{a}</sup>.", "Es bleibt 5<sup>{e}</sup> = {=pow(5,e)}: die Zahl ist {=pow(5,e)} · 10<sup>{a}</sup>.", "Die Stellen von {=pow(5,e)} plus {a} Nullen: {x} Stellen."],
        } },
    ],
  });

  // ---------- 2) Orta: üslü denklemler ----------
  add({
    id: "mat-tyt-uslu-denklem", level: 2,
    vars: { a: { min: 1, max: 5 }, m: { min: 4, max: 9 }, N: "pow(2, m)", x: "m - a", d1: "m + a", d2: "m", d3: "N / 2 - a", d4: "m - a + 1" },
    where: ["m > a", ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "2<sup>x + {a}</sup> = {N} denklemini sağlayan x kaçtır?",
      "Which x satisfies 2<sup>x + {a}</sup> = {N}?",
      "Welches x erfüllt 2<sup>x + {a}</sup> = {N}?"),
    steps: {
      tr: ["{N} sayısı 2'nin kuvveti olarak yazılır: {N} = 2<sup>{m}</sup>.", "Tabanlar eşit olduğundan üsler eşittir: x + {a} = {m}.", "x = {x}."],
      en: ["Write {N} as a power of 2: {N} = 2<sup>{m}</sup>.", "Equal bases, so equal exponents: x + {a} = {m}.", "x = {x}."],
      de: ["{N} als Potenz von 2 schreiben: {N} = 2<sup>{m}</sup>.", "Gleiche Basen, also gleiche Exponenten: x + {a} = {m}.", "x = {x}."],
    },
    // Kurgular: tek üslü denklem, çarpanlı denklem, farklı tabanlar, kesirli taban, ortak çarpan parantezi
    scenarios: [
      {},
      { vars: { n: { min: 4, max: 8 }, N: "pow(3, n)", x: "n - 2", d1: "n - 9", d2: "n / 2", d3: "n + 2", d4: "n" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "3<sup>x</sup> · 9 = {N} eşitliğinde x yerine hangi sayı yazılmalıdır?",
          "Which number must replace x in 3<sup>x</sup> · 9 = {N}?",
          "Welche Zahl muss in 3<sup>x</sup> · 9 = {N} für x stehen?"),
        steps: {
          tr: ["9 = 3<sup>2</sup> ve {N} = 3<sup>{n}</sup>.", "3<sup>x + 2</sup> = 3<sup>{n}</sup>, yani x + 2 = {n}.", "x = {x}. (Sık hata: 9'u üsten çıkarmak.)"],
          en: ["9 = 3<sup>2</sup> and {N} = 3<sup>{n}</sup>.", "3<sup>x + 2</sup> = 3<sup>{n}</sup>, so x + 2 = {n}.", "x = {x}. (Common mistake: subtracting 9 from the exponent.)"],
          de: ["9 = 3<sup>2</sup> und {N} = 3<sup>{n}</sup>.", "3<sup>x + 2</sup> = 3<sup>{n}</sup>, also x + 2 = {n}.", "x = {x}. (Häufiger Fehler: 9 vom Exponenten abziehen.)"],
        } },
      { vars: { k: { values: [2, 4, 6, 8] }, x: "3 * k / 2", d1: "2 * k / 3", d2: "k", d3: "2 * k", d4: "3 * k / 2 + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Tabanları farklı olan 4<sup>x</sup> ve 8<sup>{k}</sup> sayıları birbirine eşittir. Buna göre x değeri nedir?",
          "The numbers 4<sup>x</sup> and 8<sup>{k}</sup>, which have different bases, are equal. What is the value of x?",
          "Die Zahlen 4<sup>x</sup> und 8<sup>{k}</sup> mit verschiedenen Basen sind gleich. Welchen Wert hat x?"),
        steps: {
          tr: ["İki taban da 2'nin kuvvetidir: 4 = 2<sup>2</sup>, 8 = 2<sup>3</sup>.", "2<sup>2x</sup> = 2<sup>{=3*k}</sup>, yani 2x = {=3*k}.", "x = {x}. (Sık hata: oranı ters kurup 2 · {k} / 3 bulmak.)"],
          en: ["Both bases are powers of 2: 4 = 2<sup>2</sup>, 8 = 2<sup>3</sup>.", "2<sup>2x</sup> = 2<sup>{=3*k}</sup>, so 2x = {=3*k}.", "x = {x}. (Common mistake: setting up the ratio the other way and getting 2 · {k} / 3.)"],
          de: ["Beide Basen sind Potenzen von 2: 4 = 2<sup>2</sup>, 8 = 2<sup>3</sup>.", "2<sup>2x</sup> = 2<sup>{=3*k}</sup>, also 2x = {=3*k}.", "x = {x}. (Häufiger Fehler: das Verhältnis umdrehen und 2 · {k} / 3 erhalten.)"],
        } },
      { vars: { m: { min: 2, max: 7 }, N: "pow(2, m)", x: "0 - m", d1: "m", d2: "1 / m", d3: "0 - N", d4: "m - 1" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "(1/2)<sup>x</sup> = {N} olduğuna göre x kaçtır?",
          "Given (1/2)<sup>x</sup> = {N}, what is x?",
          "Es gilt (1/2)<sup>x</sup> = {N}. Wie groß ist x?"),
        steps: {
          tr: ["1/2 = 2<sup>−1</sup> olduğundan (1/2)<sup>x</sup> = 2<sup>−x</sup>.", "{N} = 2<sup>{m}</sup>: −x = {m}.", "x = {x}. (Sık hata: işareti unutup {m} demek.)"],
          en: ["Since 1/2 = 2<sup>−1</sup>, (1/2)<sup>x</sup> = 2<sup>−x</sup>.", "{N} = 2<sup>{m}</sup>: −x = {m}.", "x = {x}. (Common mistake: dropping the sign and saying {m}.)"],
          de: ["Wegen 1/2 = 2<sup>−1</sup> ist (1/2)<sup>x</sup> = 2<sup>−x</sup>.", "{N} = 2<sup>{m}</sup>: −x = {m}.", "x = {x}. (Häufiger Fehler: das Vorzeichen vergessen und {m} sagen.)"],
        } },
      { vars: { x: { min: 2, max: 8 }, N: "7 * pow(2, x)", d1: "x + 2", d2: "x + 3", d3: "x - 1", d4: "x + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Üsleri birer artan üç kuvvetin toplamı veriliyor: 2<sup>x</sup> + 2<sup>x + 1</sup> + 2<sup>x + 2</sup> = {N}. Bu eşitliği sağlayan x değerini bulunuz.",
          "The sum of three powers whose exponents go up by one is given: 2<sup>x</sup> + 2<sup>x + 1</sup> + 2<sup>x + 2</sup> = {N}. Find the value of x that makes this true.",
          "Gegeben ist die Summe dreier Potenzen mit um eins steigenden Exponenten: 2<sup>x</sup> + 2<sup>x + 1</sup> + 2<sup>x + 2</sup> = {N}. Bestimme x."),
        steps: {
          tr: ["2<sup>x</sup> ortak çarpan parantezine alınır: 2<sup>x</sup> · (1 + 2 + 4) = 7 · 2<sup>x</sup>.", "7 · 2<sup>x</sup> = {N} ⇒ 2<sup>x</sup> = {=N/7}.", "{=N/7} = 2<sup>{x}</sup>, yani x = {x}."],
          en: ["Factor out 2<sup>x</sup>: 2<sup>x</sup> · (1 + 2 + 4) = 7 · 2<sup>x</sup>.", "7 · 2<sup>x</sup> = {N} ⇒ 2<sup>x</sup> = {=N/7}.", "{=N/7} = 2<sup>{x}</sup>, so x = {x}."],
          de: ["2<sup>x</sup> ausklammern: 2<sup>x</sup> · (1 + 2 + 4) = 7 · 2<sup>x</sup>.", "7 · 2<sup>x</sup> = {N} ⇒ 2<sup>x</sup> = {=N/7}.", "{=N/7} = 2<sup>{x}</sup>, also x = {x}."],
        } },
    ],
  });

  // ---------- 3) Orta: köklü sayılarda işlem ----------
  add({
    id: "mat-tyt-koklu-islem", level: 2,
    vars: { p: { min: 2, max: 6 }, q: { min: 2, max: 7 }, x: "p + q", d1: "p * q", d2: "p * p + q * q", d3: "p + q + 1", d4: "abs(p - q)" },
    where: ["p != q", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "√{=3*p*p} + √{=3*q*q} = k√3 olduğuna göre k kaçtır?",
      "Given √{=3*p*p} + √{=3*q*q} = k√3, what is k?",
      "Es gilt √{=3*p*p} + √{=3*q*q} = k√3. Wie groß ist k?"),
    steps: {
      tr: ["Kök içindeki tam kareler dışarı çıkarılır: √{=3*p*p} = √({=p*p} · 3) = {p}√3.", "√{=3*q*q} = {q}√3.", "{p}√3 + {q}√3 = {x}√3, k = {x}. (Sık hata: kök içlerini toplamak.)"],
      en: ["Take the perfect squares out of the roots: √{=3*p*p} = √({=p*p} · 3) = {p}√3.", "√{=3*q*q} = {q}√3.", "{p}√3 + {q}√3 = {x}√3, k = {x}. (Common mistake: adding the numbers under the roots.)"],
      de: ["Quadratzahlen aus der Wurzel ziehen: √{=3*p*p} = √({=p*p} · 3) = {p}√3.", "√{=3*q*q} = {q}√3.", "{p}√3 + {q}√3 = {x}√3, k = {x}. (Häufiger Fehler: die Radikanden addieren.)"],
    },
    // Kurgular: benzer kökleri toplama, iki kare farkı, kökün arasında kaldığı tam sayılar, iki kök arasındaki tam sayılar, iç içe kök
    scenarios: [
      {},
      { vars: { a: { min: 5, max: 20 }, b: { min: 2, max: 15 }, x: "a - b", d1: "a + b", d2: "a * a - b * b", d3: "sqrt(a) - sqrt(b)", d4: "a - b + 2" },
        where: ["a > b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "(√{a} + √{b}) · (√{a} − √{b}) işleminin sonucu kaçtır?",
          "What is (√{a} + √{b}) · (√{a} − √{b})?",
          "Wie groß ist (√{a} + √{b}) · (√{a} − √{b})?"),
        steps: {
          tr: ["İki kare farkı özdeşliği: (x + y)(x − y) = x² − y².", "(√{a})² − (√{b})² = {a} − {b}.", "Sonuç: {x}."],
          en: ["Difference of squares: (x + y)(x − y) = x² − y².", "(√{a})² − (√{b})² = {a} − {b}.", "Result: {x}."],
          de: ["Dritte binomische Formel: (x + y)(x − y) = x² − y².", "(√{a})² − (√{b})² = {a} − {b}.", "Ergebnis: {x}."],
        } },
      { vars: { n: { min: 20, max: 140 }, x: "floor(sqrt(n))", d1: "floor(sqrt(n)) + 1", d2: "floor(n / 2)", d3: "floor(sqrt(n)) - 1", d4: "floor(n / 10)" },
        where: ["sqrt(n) != floor(sqrt(n))", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "√{n} sayısı ardışık iki tam sayı arasındadır. Bu iki tam sayıdan küçük olanı kaçtır?",
          "√{n} lies between two consecutive integers. What is the smaller of these integers?",
          "√{n} liegt zwischen zwei aufeinanderfolgenden ganzen Zahlen. Welches ist die kleinere?"),
        steps: {
          tr: ["{n} sayısına en yakın tam kareler aranır.", "{=pow(floor(sqrt(n)),2)} ≤ {n} ve {n} ≤ {=pow(floor(sqrt(n))+1,2)} olduğundan {x} ≤ √{n} ≤ {=floor(sqrt(n))+1}.", "Küçük olan: {x}."],
          en: ["Look for the perfect squares nearest to {n}.", "{=pow(floor(sqrt(n)),2)} ≤ {n} ≤ {=pow(floor(sqrt(n))+1,2)}, so {x} ≤ √{n} ≤ {=floor(sqrt(n))+1}.", "The smaller one: {x}."],
          de: ["Die nächstgelegenen Quadratzahlen zu {n} suchen.", "{=pow(floor(sqrt(n)),2)} ≤ {n} ≤ {=pow(floor(sqrt(n))+1,2)}, also {x} ≤ √{n} ≤ {=floor(sqrt(n))+1}.", "Die kleinere: {x}."],
        } },
      { vars: { a: { min: 5, max: 30 }, b: { min: 60, max: 200 }, x: "floor(sqrt(b)) - floor(sqrt(a))", d1: "floor(sqrt(b)) - floor(sqrt(a)) + 1", d2: "floor(sqrt(b - a))", d3: "floor(sqrt(b)) - floor(sqrt(a)) - 1", d4: "floor(sqrt(b))" },
        where: ["sqrt(a) != floor(sqrt(a))", "sqrt(b) != floor(sqrt(b))", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "√{a} ile √{b} sayıları arasında kaç tane tam sayı vardır?",
          "How many integers are there between √{a} and √{b}?",
          "Wie viele ganze Zahlen liegen zwischen √{a} und √{b}?"),
        steps: {
          tr: ["√{a} sayısı {=floor(sqrt(a))} ile {=floor(sqrt(a))+1} arasında; √{b} sayısı {=floor(sqrt(b))} ile {=floor(sqrt(b))+1} arasındadır.", "Aradaki tam sayılar {=floor(sqrt(a))+1}, …, {=floor(sqrt(b))}.", "Sayısı: {=floor(sqrt(b))} − {=floor(sqrt(a))+1} + 1 = {x}."],
          en: ["√{a} lies between {=floor(sqrt(a))} and {=floor(sqrt(a))+1}; √{b} between {=floor(sqrt(b))} and {=floor(sqrt(b))+1}.", "The integers in between are {=floor(sqrt(a))+1}, …, {=floor(sqrt(b))}.", "Count: {=floor(sqrt(b))} − {=floor(sqrt(a))+1} + 1 = {x}."],
          de: ["√{a} liegt zwischen {=floor(sqrt(a))} und {=floor(sqrt(a))+1}; √{b} zwischen {=floor(sqrt(b))} und {=floor(sqrt(b))+1}.", "Dazwischen liegen {=floor(sqrt(a))+1}, …, {=floor(sqrt(b))}.", "Anzahl: {=floor(sqrt(b))} − {=floor(sqrt(a))+1} + 1 = {x}."],
        } },
      { vars: { x: { min: 3, max: 9 }, c: { min: 2, max: 8 }, a: "x * x - c", d1: "sqrt(a) + c", d2: "x * x", d3: "x + 1", d4: "c" },
        where: ["a > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İç içe köklü √({a} + √{=c*c}) ifadesi hangi tam sayıya eşittir?",
          "Which whole number is the nested root √({a} + √{=c*c}) equal to?",
          "Welcher ganzen Zahl ist die verschachtelte Wurzel √({a} + √{=c*c}) gleich?"),
        steps: {
          tr: ["İçteki kökten başlanır: √{=c*c} = {c}.", "{a} + {c} = {=a+c}.", "√{=a+c} = {x}."],
          en: ["Start with the inner root: √{=c*c} = {c}.", "{a} + {c} = {=a+c}.", "√{=a+c} = {x}."],
          de: ["Mit der inneren Wurzel beginnen: √{=c*c} = {c}.", "{a} + {c} = {=a+c}.", "√{=a+c} = {x}."],
        } },
    ],
  });
})();
