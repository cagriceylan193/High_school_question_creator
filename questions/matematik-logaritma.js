// MATEMATİK · Üstel ve logaritmik fonksiyonlar — AYT (grade 11) (#219).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız AYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-logaritma.js bağımsız olarak (üsleri deneyerek, sayıları BigInt ile yazıp basamaklarını sayarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-logaritma", grade: 11, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: logaritma değeri ----------
  add({
    id: "mat-ayt-log-deger", level: 1,
    vars: { b: { values: [2, 3, 5] }, n: { min: 2, max: 6 }, N: "pow(b, n)", x: "n", d1: "N / b", d2: "n + 1", d3: "b * n", d4: "n - 1" },
    where: ["N <= 3125", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "log<sub>{b}</sub> {N} değeri kaçtır?",
      "What is log<sub>{b}</sub> {N}?",
      "Wie groß ist log<sub>{b}</sub> {N}?"),
    steps: {
      tr: ["log<sub>{b}</sub> {N} = y ise {b}<sup>y</sup> = {N}.", "{N} = {b}<sup>{n}</sup>.", "y = {x}. (Sık hata: {N} sayısını {b} sayısına bölmek.)"],
      en: ["If log<sub>{b}</sub> {N} = y, then {b}<sup>y</sup> = {N}.", "{N} = {b}<sup>{n}</sup>.", "y = {x}. (Common mistake: dividing {N} by {b}.)"],
      de: ["Ist log<sub>{b}</sub> {N} = y, so gilt {b}<sup>y</sup> = {N}.", "{N} = {b}<sup>{n}</sup>.", "y = {x}. (Häufiger Fehler: {N} durch {b} teilen.)"],
    },
    // Kurgular: tam kuvvet, kesrin logaritması, 10 tabanında toplam, kesirli sonuç, tabanı kesir olan logaritma
    scenarios: [
      {},
      { vars: { b: { values: [2, 3] }, n: { min: 2, max: 6 }, N: "pow(b, n)", x: "0 - n", d1: "n", d2: "1 / n", d3: "0 - N", d4: "0 - n - 1" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "1/{N} sayısının {b} tabanında logaritması, yani log<sub>{b}</sub> (1/{N}) kaçtır?",
          "What is the base-{b} logarithm of 1/{N}, that is log<sub>{b}</sub> (1/{N})?",
          "Wie groß ist der Logarithmus von 1/{N} zur Basis {b}, also log<sub>{b}</sub> (1/{N})?"),
        steps: {
          tr: ["1/{N} = {b}<sup>−{n}</sup>.", "log<sub>{b}</sub> {b}<sup>−{n}</sup> = −{n}.", "Sonuç: {x}. (Sık hata: işareti unutmak.)"],
          en: ["1/{N} = {b}<sup>−{n}</sup>.", "log<sub>{b}</sub> {b}<sup>−{n}</sup> = −{n}.", "Result: {x}. (Common mistake: losing the minus sign.)"],
          de: ["1/{N} = {b}<sup>−{n}</sup>.", "log<sub>{b}</sub> {b}<sup>−{n}</sup> = −{n}.", "Ergebnis: {x}. (Häufiger Fehler: das Minuszeichen vergessen.)"],
        } },
      { vars: { m: { min: 2, max: 6 }, k: { min: 1, max: 4 }, M: "pow(10, m)", x: "m - k", d1: "m + k", d2: "m * k", d3: "k - m", d4: "m - k + 1" },
        where: ["m != k", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "log {M} + log 0,{if:k==1|1|{if:k==2|01|{if:k==3|001|0001}}} işleminin sonucu kaçtır? (log, 10 tabanında logaritmadır.)",
          "What is log {M} + log 0.{if:k==1|1|{if:k==2|01|{if:k==3|001|0001}}}? (log is the base-10 logarithm.)",
          "Wie groß ist log {M} + log 0,{if:k==1|1|{if:k==2|01|{if:k==3|001|0001}}}? (log ist der Zehnerlogarithmus.)"),
        steps: {
          tr: ["{M} = 10<sup>{m}</sup> ⇒ log {M} = {m}.", "Ondalık sayı 10<sup>−{k}</sup> ⇒ logaritması −{k}.", "{m} + (−{k}) = {x}."],
          en: ["{M} = 10<sup>{m}</sup> ⇒ log {M} = {m}.", "The decimal is 10<sup>−{k}</sup> ⇒ its logarithm is −{k}.", "{m} + (−{k}) = {x}."],
          de: ["{M} = 10<sup>{m}</sup> ⇒ log {M} = {m}.", "Die Dezimalzahl ist 10<sup>−{k}</sup> ⇒ Logarithmus −{k}.", "{m} + (−{k}) = {x}."],
        } },
      { vars: { t: { values: [1, 2, 3, 4] }, b: "pick(t, 4, 8, 9, 4)", N: "pick(t, 8, 4, 27, 32)", x: "pick(t, 3 / 2, 2 / 3, 3 / 2, 5 / 2)", d1: "1 / x", d2: "N / b", d3: "x + 1", d4: "x - 1 / 2" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], kesir: true,
        text: T(
          "İki sayıyı da aynı tabanın kuvveti olarak yazarak log<sub>{b}</sub> {N} değerini bulunuz.",
          "Write both numbers as powers of the same base and find log<sub>{b}</sub> {N}.",
          "Schreibe beide Zahlen als Potenzen derselben Basis und bestimme log<sub>{b}</sub> {N}."),
        steps: {
          tr: ["İki sayı da aynı tabanın kuvvetidir: {b} ve {N} ortak bir tabana yazılır.", "{b}<sup>y</sup> = {N} ⇒ üsler eşitlenir.", "y = {=x:k}."],
          en: ["Both numbers are powers of a common base.", "{b}<sup>y</sup> = {N} ⇒ set the exponents equal.", "y = {=x:k}."],
          de: ["Beide Zahlen sind Potenzen einer gemeinsamen Basis.", "{b}<sup>y</sup> = {N} ⇒ Exponenten gleichsetzen.", "y = {=x:k}."],
        } },
      { vars: { n: { min: 2, max: 6 }, N: "pow(2, n)", x: "0 - n", d1: "n", d2: "1 / n", d3: "0 - N", d4: "n + 1" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Tabanı 1/2 olan logaritmada log<sub>1/2</sub> {N} kaçtır?",
          "With base 1/2, what is log<sub>1/2</sub> {N}?",
          "Mit der Basis 1/2: Wie groß ist log<sub>1/2</sub> {N}?"),
        steps: {
          tr: ["(1/2)<sup>y</sup> = {N} = 2<sup>{n}</sup>.", "(1/2)<sup>y</sup> = 2<sup>−y</sup> ⇒ −y = {n}.", "y = {x}."],
          en: ["(1/2)<sup>y</sup> = {N} = 2<sup>{n}</sup>.", "(1/2)<sup>y</sup> = 2<sup>−y</sup> ⇒ −y = {n}.", "y = {x}."],
          de: ["(1/2)<sup>y</sup> = {N} = 2<sup>{n}</sup>.", "(1/2)<sup>y</sup> = 2<sup>−y</sup> ⇒ −y = {n}.", "y = {x}."],
        } },
    ],
  });

  // ---------- 2) Orta: logaritmanın özellikleri ----------
  add({
    id: "mat-ayt-log-ozellik", level: 2,
    vars: { t: { values: [1, 2, 3, 4] }, a: "pick(t, 4, 2, 8, 20)", b: "pick(t, 25, 50, 125, 5)", x: "log(a * b)", d1: "log(a) * log(b)", d2: "log(a + b)", d3: "log(a * b) + 1", d4: "1" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "log {a} + log {b} işleminin sonucu kaçtır? (log, 10 tabanında logaritmadır.)",
      "What is log {a} + log {b}? (log is the base-10 logarithm.)",
      "Wie groß ist log {a} + log {b}? (log ist der Zehnerlogarithmus.)"),
    steps: {
      tr: ["Toplama kuralı: log a + log b = log (a · b).", "log ({a} · {b}) = log {=a*b}.", "= {x}. (Sık hata: log ({a} + {b}) yazmak.)"],
      en: ["Sum rule: log a + log b = log (a · b).", "log ({a} · {b}) = log {=a*b}.", "= {x}. (Common mistake: writing log ({a} + {b}).)"],
      de: ["Summenregel: log a + log b = log (a · b).", "log ({a} · {b}) = log {=a*b}.", "= {x}. (Häufiger Fehler: log ({a} + {b}) schreiben.)"],
    },
    // Kurgular: toplam, fark, katsayı, taban değiştirme çarpımı, logaritmanın üssü
    scenarios: [
      {},
      { vars: { b: { values: [2, 3] }, n: { min: 2, max: 5 }, c: { values: [3, 5, 7] }, A: "c * pow(b, n)", x: "n", d1: "A - c", d2: "n + 1", d3: "A / c - 1", d4: "c" },
        where: ["b != c", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "log<sub>{b}</sub> {A} − log<sub>{b}</sub> {c} işleminin sonucu kaçtır?",
          "What is log<sub>{b}</sub> {A} − log<sub>{b}</sub> {c}?",
          "Wie groß ist log<sub>{b}</sub> {A} − log<sub>{b}</sub> {c}?"),
        steps: {
          tr: ["Çıkarma kuralı: log<sub>b</sub> x − log<sub>b</sub> y = log<sub>b</sub> (x / y).", "log<sub>{b}</sub> ({A} / {c}) = log<sub>{b}</sub> {=A/c}.", "{=A/c} = {b}<sup>{n}</sup> ⇒ sonuç {x}."],
          en: ["Quotient rule: log<sub>b</sub> x − log<sub>b</sub> y = log<sub>b</sub> (x / y).", "log<sub>{b}</sub> ({A} / {c}) = log<sub>{b}</sub> {=A/c}.", "{=A/c} = {b}<sup>{n}</sup> ⇒ result {x}."],
          de: ["Quotientenregel: log<sub>b</sub> x − log<sub>b</sub> y = log<sub>b</sub> (x / y).", "log<sub>{b}</sub> ({A} / {c}) = log<sub>{b}</sub> {=A/c}.", "{=A/c} = {b}<sup>{n}</sup> ⇒ Ergebnis {x}."],
        } },
      { vars: { k: { min: 2, max: 6 }, n: { min: 2, max: 4 }, b: { values: [2, 3] }, N: "pow(b, n)", x: "k * n", d1: "k + n", d2: "pow(n, k)", d3: "k * N", d4: "n" },
        where: ["k != n", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "log<sub>{b}</sub> ({N}<sup>{k}</sup>) değeri kaçtır?",
          "What is log<sub>{b}</sub> ({N}<sup>{k}</sup>)?",
          "Wie groß ist log<sub>{b}</sub> ({N}<sup>{k}</sup>)?"),
        steps: {
          tr: ["Üs kuralı: log<sub>b</sub> (x<sup>k</sup>) = k · log<sub>b</sub> x.", "{k} · log<sub>{b}</sub> {N} = {k} · {n}.", "= {x}."],
          en: ["Power rule: log<sub>b</sub> (x<sup>k</sup>) = k · log<sub>b</sub> x.", "{k} · log<sub>{b}</sub> {N} = {k} · {n}.", "= {x}."],
          de: ["Potenzregel: log<sub>b</sub> (x<sup>k</sup>) = k · log<sub>b</sub> x.", "{k} · log<sub>{b}</sub> {N} = {k} · {n}.", "= {x}."],
        } },
      { vars: { a: { values: [3, 5, 7, 11] }, b: { values: [2, 13, 17, 19] }, c: { min: 2, max: 9 }, x: "c", d1: "c + 1", d2: "c * a * b", d3: "1", d4: "c * 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Taban değiştirme kuralını kullanarak {c} sayısı ile log<sub>{a}</sub> {b} ve log<sub>{b}</sub> {a} değerlerinin çarpımını bulunuz.",
          "Using the change-of-base rule, find the product of {c}, log<sub>{a}</sub> {b} and log<sub>{b}</sub> {a}.",
          "Bestimme mit der Basiswechselregel das Produkt aus {c}, log<sub>{a}</sub> {b} und log<sub>{b}</sub> {a}."),
        steps: {
          tr: ["Taban değiştirme: log<sub>a</sub> b = log b / log a ve log<sub>b</sub> a = log a / log b.", "Çarpımları 1'dir: log<sub>{a}</sub> {b} · log<sub>{b}</sub> {a} = 1.", "{c} · 1 = {x}."],
          en: ["Change of base: log<sub>a</sub> b = log b / log a and log<sub>b</sub> a = log a / log b.", "Their product is 1.", "{c} · 1 = {x}."],
          de: ["Basiswechsel: log<sub>a</sub> b = log b / log a und log<sub>b</sub> a = log a / log b.", "Ihr Produkt ist 1.", "{c} · 1 = {x}."],
        } },
      { vars: { b: { values: [2, 3, 5, 7] }, n: { min: 2, max: 30 }, x: "n", d1: "b", d2: "n * b", d3: "pow(b, n)", d4: "n + 1" },
        where: ["n != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{b}<sup>log<sub>{b}</sub> {n}</sup> ifadesinin değeri kaçtır?",
          "What is the value of {b}<sup>log<sub>{b}</sub> {n}</sup>?",
          "Welchen Wert hat {b}<sup>log<sub>{b}</sub> {n}</sup>?"),
        steps: {
          tr: ["Üstel fonksiyon ile logaritma birbirinin tersidir.", "b<sup>log<sub>b</sub> x</sup> = x.", "Sonuç: {x}."],
          en: ["The exponential function and the logarithm undo each other.", "b<sup>log<sub>b</sub> x</sup> = x.", "Result: {x}."],
          de: ["Exponentialfunktion und Logarithmus heben sich auf.", "b<sup>log<sub>b</sub> x</sup> = x.", "Ergebnis: {x}."],
        } },
    ],
  });

  // ---------- 3) Orta: logaritmik ve üstel denklemler ----------
  add({
    id: "mat-ayt-log-denklem", level: 2,
    vars: { n: { min: 2, max: 6 }, a: { min: 1, max: 9 }, x: "pow(2, n) - a", d1: "2 * n - a", d2: "pow(2, n) + a", d3: "pow(n, 2) - a", d4: "pow(2, n)" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "log<sub>2</sub> (x + {a}) = {n} denkleminin çözümü kaçtır?",
      "What is the solution of log<sub>2</sub> (x + {a}) = {n}?",
      "Wie lautet die Lösung von log<sub>2</sub> (x + {a}) = {n}?"),
    steps: {
      tr: ["Tanımdan: x + {a} = 2<sup>{n}</sup> = {=pow(2,n)}.", "x = {=pow(2,n)} − {a}.", "x = {x}. (Sık hata: 2<sup>{n}</sup> yerine 2 · {n} almak.)"],
      en: ["By definition: x + {a} = 2<sup>{n}</sup> = {=pow(2,n)}.", "x = {=pow(2,n)} − {a}.", "x = {x}. (Common mistake: taking 2 · {n} instead of 2<sup>{n}</sup>.)"],
      de: ["Nach Definition: x + {a} = 2<sup>{n}</sup> = {=pow(2,n)}.", "x = {=pow(2,n)} − {a}.", "x = {x}. (Häufiger Fehler: 2 · {n} statt 2<sup>{n}</sup>.)"],
    },
    // Kurgular: log denklemi, katsayılı içerik, üstel denklem, iki logaritma toplamı, 10 tabanında
    scenarios: [
      {},
      { vars: { n: { min: 1, max: 4 }, b: { values: [2, 3] }, c: { values: [1, 3, 5] }, M: "pow(b, n)", x: "(M + c) / 2", d1: "M + c", d2: "(M - c) / 2", d3: "M / 2", d4: "(M + c) / 2 + 1" },
        where: ["(M + c) % 2 == 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "log<sub>{b}</sub> (2x − {c}) = {n} olduğuna göre x kaçtır?",
          "Given log<sub>{b}</sub> (2x − {c}) = {n}, what is x?",
          "Es gilt log<sub>{b}</sub> (2x − {c}) = {n}. Wie groß ist x?"),
        steps: {
          tr: ["2x − {c} = {b}<sup>{n}</sup> = {M}.", "2x = {=M+c}.", "x = {x}."],
          en: ["2x − {c} = {b}<sup>{n}</sup> = {M}.", "2x = {=M+c}.", "x = {x}."],
          de: ["2x − {c} = {b}<sup>{n}</sup> = {M}.", "2x = {=M+c}.", "x = {x}."],
        } },
      { vars: { n: { min: 2, max: 5 }, a: { min: 1, max: 3 }, N: "pow(3, n)", x: "n + a", d1: "n", d2: "n - a", d3: "N / 3", d4: "n + a + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "3<sup>x − {a}</sup> = {N} denklemini sağlayan x kaçtır?",
          "Which x satisfies 3<sup>x − {a}</sup> = {N}?",
          "Welches x erfüllt 3<sup>x − {a}</sup> = {N}?"),
        steps: {
          tr: ["{N} = 3<sup>{n}</sup>.", "x − {a} = {n}.", "x = {x}."],
          en: ["{N} = 3<sup>{n}</sup>.", "x − {a} = {n}.", "x = {x}."],
          de: ["{N} = 3<sup>{n}</sup>.", "x − {a} = {n}.", "x = {x}."],
        } },
      { vars: { n: { min: 4, max: 8 }, x: "pow(2, n - 2)", d1: "pow(2, n) - 4", d2: "pow(2, n) / 2", d3: "n - 2", d4: "pow(2, n)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "log<sub>2</sub> x + log<sub>2</sub> 4 = {n} olduğuna göre x kaçtır?",
          "Given log<sub>2</sub> x + log<sub>2</sub> 4 = {n}, what is x?",
          "Es gilt log<sub>2</sub> x + log<sub>2</sub> 4 = {n}. Wie groß ist x?"),
        steps: {
          tr: ["log<sub>2</sub> 4 = 2 ⇒ log<sub>2</sub> x = {n} − 2 = {=n-2}.", "x = 2<sup>{=n-2}</sup>.", "x = {x}."],
          en: ["log<sub>2</sub> 4 = 2 ⇒ log<sub>2</sub> x = {n} − 2 = {=n-2}.", "x = 2<sup>{=n-2}</sup>.", "x = {x}."],
          de: ["log<sub>2</sub> 4 = 2 ⇒ log<sub>2</sub> x = {n} − 2 = {=n-2}.", "x = 2<sup>{=n-2}</sup>.", "x = {x}."],
        } },
      { vars: { n: { min: 1, max: 4 }, c: { min: 1, max: 50 }, x: "pow(10, n) + c", d1: "10 * n + c", d2: "pow(10, n) - c", d3: "pow(10, n)", d4: "n + c" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "log (x − {c}) = {n} olduğuna göre x kaçtır? (log, 10 tabanında logaritmadır.)",
          "Given log (x − {c}) = {n}, what is x? (log is the base-10 logarithm.)",
          "Es gilt log (x − {c}) = {n}. Wie groß ist x? (log ist der Zehnerlogarithmus.)"),
        steps: {
          tr: ["x − {c} = 10<sup>{n}</sup> = {=pow(10,n)}.", "x = {=pow(10,n)} + {c}.", "x = {x}."],
          en: ["x − {c} = 10<sup>{n}</sup> = {=pow(10,n)}.", "x = {=pow(10,n)} + {c}.", "x = {x}."],
          de: ["x − {c} = 10<sup>{n}</sup> = {=pow(10,n)}.", "x = {=pow(10,n)} + {c}.", "x = {x}."],
        } },
    ],
  });

  // ---------- 4) Orta: üstel büyüme ve azalma ----------
  add({
    id: "mat-ayt-ustel-buyume", level: 2,
    vars: { N0: { values: [100, 200, 300, 500, 1000] }, t: { values: [2, 3, 4, 5] }, k: { min: 2, max: 5 }, T0: "t * k", x: "N0 * pow(2, k)", d1: "N0 * 2 * k", d2: "N0 * pow(2, k - 1)", d3: "N0 * pow(2, k + 1)", d4: "N0 + N0 * k" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir bakteri kolonisi her {t} saatte iki katına çıkıyor. Başlangıçta {N0} bakteri varsa {T0} saat sonra kaç bakteri olur?",
      "A bacteria colony doubles every {t} hours. If there are {N0} bacteria at the start, how many are there after {T0} hours?",
      "Eine Bakterienkolonie verdoppelt sich alle {t} Stunden. Wie viele Bakterien sind es nach {T0} Stunden, wenn es anfangs {N0} sind?"),
    steps: {
      tr: ["{T0} saatte {T0} / {t} = {k} kez ikiye katlanır.", "N = {N0} · 2<sup>{k}</sup>.", "N = {x}. (Sık hata: 2 · {k} katı almak.)"],
      en: ["In {T0} hours it doubles {T0} / {t} = {k} times.", "N = {N0} · 2<sup>{k}</sup>.", "N = {x}. (Common mistake: multiplying by 2 · {k}.)"],
      de: ["In {T0} Stunden verdoppelt sie sich {T0} / {t} = {k}-mal.", "N = {N0} · 2<sup>{k}</sup>.", "N = {x}. (Häufiger Fehler: mit 2 · {k} multiplizieren.)"],
    },
    // Kurgular: ikiye katlanma, yarı ömür, yüzde büyüme, katlanma süresi, değer kaybı
    scenarios: [
      {},
      { vars: { m: { values: [64, 128, 256, 320, 640, 800] }, t: { values: [5, 8, 10, 12, 30] }, k: { min: 2, max: 5 }, T0: "t * k", x: "m / pow(2, k)", d1: "m / (2 * k)", d2: "m - m / pow(2, k)", d3: "m / pow(2, k - 1)", d4: "m / pow(2, k + 1)" },
        where: ["x == round(x)", "d1 == round(d1)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "g", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yarı ömrü {t} gün olan radyoaktif bir maddeden {m} g vardır. {T0} gün sonra kaç gram madde kalır?",
          "There are {m} g of a radioactive substance with a half-life of {t} days. How many grams are left after {T0} days?",
          "Von einem radioaktiven Stoff mit {t} Tagen Halbwertszeit sind {m} g vorhanden. Wie viele Gramm bleiben nach {T0} Tagen?"),
        steps: {
          tr: ["{T0} günde {T0} / {t} = {k} yarı ömür geçer.", "Kalan = {m} · (1/2)<sup>{k}</sup>.", "= {x} g. (Sık hata: bozunan miktarı vermek.)"],
          en: ["In {T0} days {T0} / {t} = {k} half-lives pass.", "Remaining = {m} · (1/2)<sup>{k}</sup>.", "= {x} g. (Common mistake: giving the amount that decayed.)"],
          de: ["In {T0} Tagen vergehen {T0} / {t} = {k} Halbwertszeiten.", "Rest = {m} · (1/2)<sup>{k}</sup>.", "= {x} g. (Häufiger Fehler: die zerfallene Menge angeben.)"],
        } },
      { vars: { P: { values: [1000, 2000, 5000, 10000] }, p: { values: [10, 20] }, x: "P * (100 + p) * (100 + p) / 10000", d1: "P * (100 + 2 * p) / 100", d2: "P * (100 + p) / 100", d3: "P * p * 2 / 100", d4: "P * (100 + p) * (100 + p) / 10000 + 100" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ürünün fiyatı her yıl bir önceki yıla göre %{p} artıyor. Bugün {P} TL olan ürün 2 yıl sonra kaç TL olur?",
          "The price of an item rises by {p}% each year compared with the year before. It costs {P} TL today. What will it cost in 2 years?",
          "Der Preis einer Ware steigt jedes Jahr um {p} % gegenüber dem Vorjahr. Heute kostet sie {P} TL. Wie viel kostet sie in 2 Jahren?"),
        steps: {
          tr: ["Her yıl fiyat {=1+p/100} ile çarpılır.", "{P} · {=1+p/100}<sup>2</sup>.", "= {x} TL. (Sık hata: iki yılın artışını toplayıp %{=2*p} almak.)"],
          en: ["Each year the price is multiplied by {=1+p/100}.", "{P} · {=1+p/100}<sup>2</sup>.", "= {x} TL. (Common mistake: adding the increases to {=2*p}%.)"],
          de: ["Jedes Jahr wird der Preis mit {=1+p/100} multipliziert.", "{P} · {=1+p/100}<sup>2</sup>.", "= {x} TL. (Häufiger Fehler: die Steigerungen zu {=2*p} % addieren.)"],
        } },
      { vars: { t: { values: [3, 4, 5, 6] }, k: { min: 2, max: 6 }, R: "pow(2, k)", x: "t * k", d1: "t * R", d2: "t + R", d3: "t + k", d4: "t * (k + 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Her {t} saatte iki katına çıkan bir bakteri sayısı kaç saat sonra başlangıçtakinin {R} katı olur?",
          "A number of bacteria doubles every {t} hours. After how many hours is it {R} times the starting number?",
          "Eine Bakterienzahl verdoppelt sich alle {t} Stunden. Nach wie vielen Stunden ist sie {R}-mal so groß wie am Anfang?"),
        steps: {
          tr: ["2<sup>n</sup> = {R} ⇒ n = log<sub>2</sub> {R} = {k} katlanma.", "Her katlanma {t} saat sürer.", "{k} · {t} = {x} saat."],
          en: ["2<sup>n</sup> = {R} ⇒ n = log<sub>2</sub> {R} = {k} doublings.", "Each doubling takes {t} hours.", "{k} · {t} = {x} hours."],
          de: ["2<sup>n</sup> = {R} ⇒ n = log<sub>2</sub> {R} = {k} Verdopplungen.", "Jede dauert {t} Stunden.", "{k} · {t} = {x} Stunden."],
        } },
      { vars: { P: { values: [40000, 80000, 160000, 320000] }, k: { min: 1, max: 4 }, x: "P / pow(2, k)", d1: "P - P * k / 8", d2: "P * k / 10", d3: "P / pow(2, k + 1)", d4: "P / pow(2, k - 1)" },
        where: ["k != 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir aracın değeri her yıl bir önceki yılın yarısına iniyor. Bugün {P} TL olan aracın {k} yıl sonraki değeri kaç TL olur?",
          "A vehicle's value halves every year. It is worth {P} TL today. What will it be worth in {k} years?",
          "Der Wert eines Fahrzeugs halbiert sich jedes Jahr. Heute ist es {P} TL wert. Wie viel ist es in {k} Jahren wert?"),
        steps: {
          tr: ["Her yıl değer 1/2 ile çarpılır.", "{P} · (1/2)<sup>{k}</sup>.", "= {x} TL."],
          en: ["Each year the value is multiplied by 1/2.", "{P} · (1/2)<sup>{k}</sup>.", "= {x} TL."],
          de: ["Jedes Jahr wird der Wert mit 1/2 multipliziert.", "{P} · (1/2)<sup>{k}</sup>.", "= {x} TL."],
        } },
    ],
  });

  // ---------- 5) Zor: logaritma ile basamak sayısı ----------
  add({
    id: "mat-ayt-basamak-log", level: 3,
    vars: { n: { min: 10, max: 60 }, x: "floor(n * 0.301) + 1", d1: "floor(n * 0.301)", d2: "n", d3: "floor(n * 0.301) + 2", d4: "n + 1" },
    where: ["floor(n * 0.301) == floor(n * log(2))", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "log 2 ≈ 0,301 olduğuna göre 2<sup>{n}</sup> sayısı kaç basamaklıdır?",
      "Given log 2 ≈ 0.301, how many digits does 2<sup>{n}</sup> have?",
      "Mit log 2 ≈ 0,301: Wie viele Stellen hat 2<sup>{n}</sup>?"),
    steps: {
      tr: ["Bir N sayısının basamak sayısı, log N değerinin tam kısmının 1 fazlasıdır.", "log 2<sup>{n}</sup> = {n} · 0,301 = {=n*0.301:3}.", "Tam kısım {=floor(n*0.301)}; basamak sayısı {x}."],
      en: ["The number of digits of N is the whole part of log N plus 1.", "log 2<sup>{n}</sup> = {n} · 0.301 = {=n*0.301:3}.", "Whole part {=floor(n*0.301)}; number of digits {x}."],
      de: ["Die Stellenzahl von N ist der ganzzahlige Teil von log N plus 1.", "log 2<sup>{n}</sup> = {n} · 0,301 = {=n*0.301:3}.", "Ganzzahliger Teil {=floor(n*0.301)}; Stellenzahl {x}."],
    },
    // Kurgular: 2'nin kuvveti, 3'ün kuvveti, 5'in kuvveti, 6'nın kuvveti, 4'ün kuvveti
    scenarios: [
      {},
      { vars: { n: { min: 10, max: 50 }, x: "floor(n * 0.477) + 1", d1: "floor(n * 0.477)", d2: "n", d3: "floor(n * 0.477) + 2", d4: "n + 1" },
        where: ["floor(n * 0.477) == floor(n * log(3))", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci 3<sup>{n}</sup> sayısını tam olarak yazmak istiyor. log 3 ≈ 0,477 alınırsa bu sayıyı yazmak için kaç rakam gerekir?",
          "A student wants to write out 3<sup>{n}</sup> in full. Taking log 3 ≈ 0.477, how many digits are needed?",
          "Eine Schülerin will 3<sup>{n}</sup> vollständig ausschreiben. Mit log 3 ≈ 0,477: Wie viele Ziffern braucht sie?"),
        steps: {
          tr: ["Basamak sayısı = log N değerinin tam kısmı + 1.", "log 3<sup>{n}</sup> = {n} · 0,477 = {=n*0.477:3}.", "Basamak sayısı: {=floor(n*0.477)} + 1 = {x}."],
          en: ["Digits = whole part of log N + 1.", "log 3<sup>{n}</sup> = {n} · 0.477 = {=n*0.477:3}.", "Digits: {=floor(n*0.477)} + 1 = {x}."],
          de: ["Stellen = ganzzahliger Teil von log N + 1.", "log 3<sup>{n}</sup> = {n} · 0,477 = {=n*0.477:3}.", "Stellen: {=floor(n*0.477)} + 1 = {x}."],
        } },
      { vars: { n: { min: 10, max: 50 }, x: "floor(n * 0.699) + 1", d1: "floor(n * 0.699)", d2: "n", d3: "floor(n * 0.301) + 1", d4: "floor(n * 0.699) + 2" },
        where: ["floor(n * 0.699) == floor(n * log(5))", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "5 = 10 / 2 eşitliği ve log 2 ≈ 0,301 kullanılarak 5 üzeri {n} sayısının basamak sayısı bulunuyor. Bu sayı kaçtır?",
          "Using 5 = 10 / 2 and log 2 ≈ 0.301, the digit count of 5 to the power {n} is found. What is it?",
          "Mit 5 = 10 / 2 und log 2 ≈ 0,301 wird die Stellenzahl von 5 hoch {n} bestimmt. Wie groß ist sie?"),
        steps: {
          tr: ["log 5 = log 10 − log 2 ≈ 1 − 0,301 = 0,699.", "log 5<sup>{n}</sup> = {n} · 0,699 = {=n*0.699:3}.", "Basamak sayısı: {=floor(n*0.699)} + 1 = {x}. (Sık hata: log 2 değerini kullanmak.)"],
          en: ["log 5 = log 10 − log 2 ≈ 1 − 0.301 = 0.699.", "log 5<sup>{n}</sup> = {n} · 0.699 = {=n*0.699:3}.", "Digits: {=floor(n*0.699)} + 1 = {x}. (Common mistake: using log 2.)"],
          de: ["log 5 = log 10 − log 2 ≈ 1 − 0,301 = 0,699.", "log 5<sup>{n}</sup> = {n} · 0,699 = {=n*0.699:3}.", "Stellen: {=floor(n*0.699)} + 1 = {x}. (Häufiger Fehler: log 2 nehmen.)"],
        } },
      { vars: { n: { min: 10, max: 40 }, x: "floor(n * 0.778) + 1", d1: "floor(n * 0.778)", d2: "floor(n * 0.301) + 1", d3: "n", d4: "floor(n * 0.778) + 2" },
        where: ["floor(n * 0.778) == floor(n * log(6))", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "log 2 ≈ 0,301 ve log 3 ≈ 0,477 veriliyor. 6 sayısının {n}. kuvveti hesaplandığında sonuçta kaç basamak bulunur?",
          "Given log 2 ≈ 0.301 and log 3 ≈ 0.477: when 6 is raised to the power {n}, how many digits does the result have?",
          "Gegeben log 2 ≈ 0,301 und log 3 ≈ 0,477. Wie viele Stellen hat das Ergebnis, wenn man 6 hoch {n} berechnet?"),
        steps: {
          tr: ["log 6 = log 2 + log 3 ≈ 0,778.", "log 6<sup>{n}</sup> = {n} · 0,778 = {=n*0.778:3}.", "Basamak sayısı: {x}. (Sık hata: yalnız log 2 değerini kullanmak.)"],
          en: ["log 6 = log 2 + log 3 ≈ 0.778.", "log 6<sup>{n}</sup> = {n} · 0.778 = {=n*0.778:3}.", "Digits: {x}. (Common mistake: using only log 2.)"],
          de: ["log 6 = log 2 + log 3 ≈ 0,778.", "log 6<sup>{n}</sup> = {n} · 0,778 = {=n*0.778:3}.", "Stellen: {x}. (Häufiger Fehler: nur log 2 verwenden.)"],
        } },
      { vars: { n: { min: 6, max: 30 }, x: "floor(2 * n * 0.301) + 1", d1: "floor(n * 0.301) + 1", d2: "2 * n", d3: "floor(2 * n * 0.301)", d4: "n" },
        where: ["floor(2 * n * 0.301) == floor(2 * n * log(2))", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir bilgisayar 4<sup>{n}</sup> sayısını ekrana yazdırıyor. log 2 ≈ 0,301 olduğuna göre ekranda kaç rakam görünür?",
          "A computer prints the number 4<sup>{n}</sup>. Given log 2 ≈ 0.301, how many digits appear on the screen?",
          "Ein Computer gibt die Zahl 4<sup>{n}</sup> aus. Mit log 2 ≈ 0,301: Wie viele Ziffern erscheinen auf dem Bildschirm?"),
        steps: {
          tr: ["4<sup>{n}</sup> = 2<sup>{=2*n}</sup>.", "log 2<sup>{=2*n}</sup> = {=2*n} · 0,301 = {=2*n*0.301:3}.", "Basamak sayısı: {x}."],
          en: ["4<sup>{n}</sup> = 2<sup>{=2*n}</sup>.", "log 2<sup>{=2*n}</sup> = {=2*n} · 0.301 = {=2*n*0.301:3}.", "Digits: {x}."],
          de: ["4<sup>{n}</sup> = 2<sup>{=2*n}</sup>.", "log 2<sup>{=2*n}</sup> = {=2*n} · 0,301 = {=2*n*0.301:3}.", "Stellen: {x}."],
        } },
    ],
  });

  // ---------- 6) Kolay: üstel fonksiyon ----------
  add({
    id: "mat-ayt-ustel-fonksiyon", level: 1,
    vars: { b: { values: [2, 3, 4, 5] }, n: { min: 1, max: 4 }, x: "pow(b, n) + 1", d1: "pow(b, n)", d2: "b * n + 1", d3: "pow(b, n) + b", d4: "pow(b, n + 1)" },
    where: ["pow(b, n) <= 625", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "f(x) = {b}<sup>x</sup> fonksiyonu için f({n}) + f(0) kaçtır?",
      "For f(x) = {b}<sup>x</sup>, what is f({n}) + f(0)?",
      "Für f(x) = {b}<sup>x</sup>: Wie groß ist f({n}) + f(0)?"),
    steps: {
      tr: ["f({n}) = {b}<sup>{n}</sup> = {=pow(b,n)}.", "f(0) = {b}<sup>0</sup> = 1.", "Toplam: {x}. (Sık hata: f(0) = 0 almak.)"],
      en: ["f({n}) = {b}<sup>{n}</sup> = {=pow(b,n)}.", "f(0) = {b}<sup>0</sup> = 1.", "Sum: {x}. (Common mistake: taking f(0) = 0.)"],
      de: ["f({n}) = {b}<sup>{n}</sup> = {=pow(b,n)}.", "f(0) = {b}<sup>0</sup> = 1.", "Summe: {x}. (Häufiger Fehler: f(0) = 0 setzen.)"],
    },
    // Kurgular: değer toplamı, f(a + b) = f(a) · f(b), ardışık değerlerin oranı, ters fonksiyon değeri, negatif üs
    scenarios: [
      {},
      { vars: { m: { min: 2, max: 9 }, n: { min: 2, max: 9 }, x: "m * n", d1: "m + n", d2: "m * n + 1", d3: "pow(m, n)", d4: "abs(m - n)" },
        where: ["m != n", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f(x) = a<sup>x</sup> (a > 0) üstel fonksiyonu için f(p) = {m} ve f(q) = {n} olduğuna göre f(p + q) kaçtır?",
          "For the exponential function f(x) = a<sup>x</sup> (a > 0), f(p) = {m} and f(q) = {n}. What is f(p + q)?",
          "Für die Exponentialfunktion f(x) = a<sup>x</sup> (a > 0) gilt f(p) = {m} und f(q) = {n}. Wie groß ist f(p + q)?"),
        steps: {
          tr: ["a<sup>p + q</sup> = a<sup>p</sup> · a<sup>q</sup>.", "f(p + q) = f(p) · f(q) = {m} · {n}.", "= {x}. (Sık hata: değerleri toplamak.)"],
          en: ["a<sup>p + q</sup> = a<sup>p</sup> · a<sup>q</sup>.", "f(p + q) = f(p) · f(q) = {m} · {n}.", "= {x}. (Common mistake: adding the values.)"],
          de: ["a<sup>p + q</sup> = a<sup>p</sup> · a<sup>q</sup>.", "f(p + q) = f(p) · f(q) = {m} · {n}.", "= {x}. (Häufiger Fehler: die Werte addieren.)"],
        } },
      { vars: { b: { values: [2, 3, 5, 7, 10] }, k: { min: 1, max: 3 }, x: "pow(b, k)", d1: "b * k", d2: "b", d3: "k", d4: "pow(b, k) + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f(x) = {b}<sup>x</sup> olduğuna göre f(x + {k}) / f(x) oranı kaçtır?",
          "Given f(x) = {b}<sup>x</sup>, what is the ratio f(x + {k}) / f(x)?",
          "Es gilt f(x) = {b}<sup>x</sup>. Wie groß ist f(x + {k}) / f(x)?"),
        steps: {
          tr: ["f(x + {k}) = {b}<sup>x + {k}</sup> = {b}<sup>x</sup> · {b}<sup>{k}</sup>.", "Oran: {b}<sup>{k}</sup>.", "= {x}. (x'e bağlı değildir.)"],
          en: ["f(x + {k}) = {b}<sup>x + {k}</sup> = {b}<sup>x</sup> · {b}<sup>{k}</sup>.", "Ratio: {b}<sup>{k}</sup>.", "= {x}. (It does not depend on x.)"],
          de: ["f(x + {k}) = {b}<sup>x + {k}</sup> = {b}<sup>x</sup> · {b}<sup>{k}</sup>.", "Quotient: {b}<sup>{k}</sup>.", "= {x}. (Unabhängig von x.)"],
        } },
      { vars: { b: { values: [2, 3] }, n: { min: 2, max: 6 }, N: "pow(b, n)", x: "n", d1: "N / b", d2: "pow(n, b)", d3: "n + 1", d4: "b" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f(x) = {b}<sup>x</sup> fonksiyonunun tersi f⁻¹ olduğuna göre f⁻¹({N}) kaçtır?",
          "f⁻¹ is the inverse of f(x) = {b}<sup>x</sup>. What is f⁻¹({N})?",
          "f⁻¹ ist die Umkehrfunktion von f(x) = {b}<sup>x</sup>. Wie groß ist f⁻¹({N})?"),
        steps: {
          tr: ["Üstel fonksiyonun tersi logaritmadır: f⁻¹(x) = log<sub>{b}</sub> x.", "f⁻¹({N}) = log<sub>{b}</sub> {N}.", "= {x}."],
          en: ["The inverse of an exponential function is a logarithm: f⁻¹(x) = log<sub>{b}</sub> x.", "f⁻¹({N}) = log<sub>{b}</sub> {N}.", "= {x}."],
          de: ["Die Umkehrung der Exponentialfunktion ist der Logarithmus: f⁻¹(x) = log<sub>{b}</sub> x.", "f⁻¹({N}) = log<sub>{b}</sub> {N}.", "= {x}."],
        } },
      { vars: { b: { values: [2, 3, 4, 5] }, n: { min: 1, max: 3 }, x: "1 / pow(b, n)", d1: "0 - pow(b, n)", d2: "0 - 1 / pow(b, n)", d3: "pow(b, n)", d4: "1 / (b * n)" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], kesir: true,
        text: T(
          "f(x) = {b}<sup>x</sup> fonksiyonunda x yerine negatif bir sayı olan −{n} yazılıyor. Çıkan sonuç kesir olarak kaçtır?",
          "In f(x) = {b}<sup>x</sup>, the negative number −{n} is substituted for x. What is the result as a fraction?",
          "In f(x) = {b}<sup>x</sup> wird die negative Zahl −{n} für x eingesetzt. Welcher Bruch ergibt sich?"),
        steps: {
          tr: ["Negatif üs, tabanın tersini verir: {b}<sup>−{n}</sup> = 1 / {b}<sup>{n}</sup>.", "= 1/{=pow(b,n)}.", "Üstel fonksiyon hiçbir zaman negatif değer almaz: {=x:k}."],
          en: ["A negative exponent gives the reciprocal: {b}<sup>−{n}</sup> = 1 / {b}<sup>{n}</sup>.", "= 1/{=pow(b,n)}.", "An exponential function is never negative: {=x:k}."],
          de: ["Ein negativer Exponent ergibt den Kehrwert: {b}<sup>−{n}</sup> = 1 / {b}<sup>{n}</sup>.", "= 1/{=pow(b,n)}.", "Eine Exponentialfunktion ist nie negativ: {=x:k}."],
        } },
    ],
  });
})();
