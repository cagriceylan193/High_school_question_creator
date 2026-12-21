// MATEMATİK · Üstel ve logaritmik fonksiyonlar 2 — AYT (grade 11) ve Maarif 11. sınıf "Nicelikler ve Değişimler (2)" (#224).
// e sayısı ve doğal logaritma, taban değiştirme.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-logaritma2.js bağımsız olarak (Math.log ile ölçerek, eşitsizlikleri tam sayıları tek tek deneyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-logaritma", grade: 11, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const KS = { kesir: true };

  // ---------- 1) Kolay: e sayısı ve doğal logaritma ----------
  add({
    id: "mat-ayt-ln-e", level: 1,
    ...K({ a: { min: 2, max: 12 }, b: { min: 2, max: 12 }, x: "a + b", d1: "a * b", d2: "a + b + 1", d3: "abs(a - b)", d4: "2 * (a + b)" },
      [...POS, "a != b"],
      T("ln(e<sup>{a}</sup>) + ln(e<sup>{b}</sup>) işleminin sonucu kaçtır?",
        "What is ln(e<sup>{a}</sup>) + ln(e<sup>{b}</sup>)?",
        "Wie groß ist ln(e<sup>{a}</sup>) + ln(e<sup>{b}</sup>)?"),
      S(["ln, e tabanında logaritmadır: ln(e<sup>k</sup>) = k.", "{a} + {b} = {x}.", "(Sık hata: üsleri çarpmak.)"],
        ["ln is the logarithm to base e: ln(e<sup>k</sup>) = k.", "{a} + {b} = {x}.", "(Common mistake: multiplying the exponents.)"],
        ["ln ist der Logarithmus zur Basis e: ln(e<sup>k</sup>) = k.", "{a} + {b} = {x}.", "(Häufiger Fehler: die Exponenten multiplizieren.)"])),
    // Kurgular: toplam, e üzeri logaritma, oran, kuvvetin logaritması, sürekli büyüme
    scenarios: [
      {},
      K({ a: { min: 2, max: 5 }, b: { min: 2, max: 4 }, x: "pow(a, b)", d1: "a * b", d2: "pow(b, a)", d3: "a + b", d4: "pow(a, b) + 1" },
        [...POS, "a != b"],
        T("e<sup>{b} · ln {a}</sup> ifadesinin değeri kaçtır?",
          "What is the value of e<sup>{b} · ln {a}</sup>?",
          "Welchen Wert hat e<sup>{b} · ln {a}</sup>?"),
        S(["{b} · ln {a} = ln({a}<sup>{b}</sup>).", "e<sup>ln y</sup> = y olduğundan e<sup>ln({a}<sup>{b}</sup>)</sup> = {a}<sup>{b}</sup>.", "{a}<sup>{b}</sup> = {x}."],
          ["{b} · ln {a} = ln({a}<sup>{b}</sup>).", "Since e<sup>ln y</sup> = y, e<sup>ln({a}<sup>{b}</sup>)</sup> = {a}<sup>{b}</sup>.", "{a}<sup>{b}</sup> = {x}."],
          ["{b} · ln {a} = ln({a}<sup>{b}</sup>).", "Wegen e<sup>ln y</sup> = y gilt e<sup>ln({a}<sup>{b}</sup>)</sup> = {a}<sup>{b}</sup>.", "{a}<sup>{b}</sup> = {x}."])),
      K({ b: { min: 2, max: 9 }, m: { min: 2, max: 9 }, a: "b * m", x: "m", d1: "a - b", d2: "m + 1", d3: "b", d4: "a + b" },
        [...POS, "m != b"],
        T("ln(e<sup>{a}</sup>) sayısı, ln(e<sup>{b}</sup>) sayısının kaç katıdır?",
          "The number ln(e<sup>{a}</sup>) is how many times the number ln(e<sup>{b}</sup>)?",
          "Das Wievielfache von ln(e<sup>{b}</sup>) ist die Zahl ln(e<sup>{a}</sup>)?"),
        S(["Pay: ln(e<sup>{a}</sup>) = {a}; payda: ln(e<sup>{b}</sup>) = {b}.", "{a} / {b} = {x}.", "(Sık hata: bölmeyi üslerin farkı sanmak.)"],
          ["Numerator: ln(e<sup>{a}</sup>) = {a}; denominator: ln(e<sup>{b}</sup>) = {b}.", "{a} / {b} = {x}.", "(Common mistake: taking the difference of the exponents.)"],
          ["Zähler: ln(e<sup>{a}</sup>) = {a}; Nenner: ln(e<sup>{b}</sup>) = {b}.", "{a} / {b} = {x}.", "(Häufiger Fehler: die Differenz der Exponenten nehmen.)"])),
      K({ a: { min: 2, max: 9 }, n: { min: 2, max: 6 }, x: "n * a", d1: "pow(a, n)", d2: "a + n", d3: "n * a + 1", d4: "a" },
        [...POS, "a != n"],
        T("ln y = {a} olduğuna göre ln(y<sup>{n}</sup>) kaçtır?",
          "If ln y = {a}, what is ln(y<sup>{n}</sup>)?",
          "Wenn ln y = {a} gilt, wie groß ist ln(y<sup>{n}</sup>)?"),
        S(["Kuvvetin logaritması: ln(y<sup>{n}</sup>) = {n} · ln y.", "{n} · {a} = {x}."],
          ["Logarithm of a power: ln(y<sup>{n}</sup>) = {n} · ln y.", "{n} · {a} = {x}."],
          ["Logarithmus einer Potenz: ln(y<sup>{n}</sup>) = {n} · ln y.", "{n} · {a} = {x}."])),
      K({ m: { values: [10, 20, 25, 50] }, c: { min: 1, max: 4 }, k: "1 / m", x: "c * m", d1: "c + m", d2: "m", d3: "c * m + m", d4: "2 * c * m" },
        [...POS, "c != 2"],
        T("Bir kültürdeki bakteri sayısı t saat sonra N(t) = N<sub>0</sub> · e<sup>{k}t</sup> ile modelleniyor. Bakteri sayısı kaçıncı saatte N<sub>0</sub> · e<sup>{c}</sup> olur?",
          "The number of bacteria in a culture after t hours is modelled by N(t) = N<sub>0</sub> · e<sup>{k}t</sup>. After how many hours is the number N<sub>0</sub> · e<sup>{c}</sup>?",
          "Die Zahl der Bakterien einer Kultur nach t Stunden wird durch N(t) = N<sub>0</sub> · e<sup>{k}t</sup> beschrieben. Nach wie vielen Stunden beträgt sie N<sub>0</sub> · e<sup>{c}</sup>?"),
        S(["N<sub>0</sub> · e<sup>{k}t</sup> = N<sub>0</sub> · e<sup>{c}</sup> ise üsler eşittir: {k}t = {c}.", "t = {c} / {k} = {x}.", "{x}. saatte."],
          ["N<sub>0</sub> · e<sup>{k}t</sup> = N<sub>0</sub> · e<sup>{c}</sup> means the exponents are equal: {k}t = {c}.", "t = {c} / {k} = {x}.", "After {x} hours."],
          ["Aus N<sub>0</sub> · e<sup>{k}t</sup> = N<sub>0</sub> · e<sup>{c}</sup> folgt die Gleichheit der Exponenten: {k}t = {c}.", "t = {c} / {k} = {x}.", "Nach {x} Stunden."]),
        { unit: "saat" }),
    ],
  });

  // ---------- 2) Orta: taban değiştirme ----------
  add({
    id: "mat-ayt-log-taban", level: 2,
    ...K({ a: { values: [2, 3, 5] }, b: { values: [3, 7, 11, 13] }, n: { min: 2, max: 5 }, C: "pow(a, n)", x: "n", d1: "n + 1", d2: "n - 1", d3: "n * b", d4: "b" },
      [...POS, "a != b", "C <= 3125", "d4 != x"],
      T("log<sub>{a}</sub> {b} · log<sub>{b}</sub> {C} işleminin sonucu kaçtır?",
        "What is log<sub>{a}</sub> {b} · log<sub>{b}</sub> {C}?",
        "Wie groß ist log<sub>{a}</sub> {b} · log<sub>{b}</sub> {C}?"),
      S(["Taban değiştirme: log<sub>{a}</sub> {b} · log<sub>{b}</sub> {C} = log<sub>{a}</sub> {C} (ortadaki {b} sadeleşir).", "{C} = {a}<sup>{n}</sup>.", "log<sub>{a}</sub> {C} = {x}."],
        ["Change of base: log<sub>{a}</sub> {b} · log<sub>{b}</sub> {C} = log<sub>{a}</sub> {C} (the middle {b} cancels).", "{C} = {a}<sup>{n}</sup>.", "log<sub>{a}</sub> {C} = {x}."],
        ["Basiswechsel: log<sub>{a}</sub> {b} · log<sub>{b}</sub> {C} = log<sub>{a}</sub> {C} (die mittlere {b} kürzt sich).", "{C} = {a}<sup>{n}</sup>.", "log<sub>{a}</sub> {C} = {x}."])),
    // Kurgular: zincir (iki çarpan), tabanı kuvvet olan logaritma, tersine çevirme, iki tabanın çarpımı, zincir (üç çarpan)
    scenarios: [
      {},
      K({ a: { values: [2, 3] }, m: { min: 2, max: 3 }, n: { min: 1, max: 7 }, A: "pow(a, m)", N: "pow(a, n)", x: "n / m", d1: "m / n", d2: "n * m", d3: "(n + 1) / m", d4: "n" },
        ["gcd(n, m) == 1", "N <= 2187", "A <= 27"],
        T("log<sub>{A}</sub> {N} değeri kaçtır?",
          "What is log<sub>{A}</sub> {N}?",
          "Wie groß ist log<sub>{A}</sub> {N}?"),
        S(["{A} = {a}<sup>{m}</sup> ve {N} = {a}<sup>{n}</sup>.", "log<sub>{a}<sup>{m}</sup></sub> {a}<sup>{n}</sup> = {n}/{m}.", "Sonuç {x}."],
          ["{A} = {a}<sup>{m}</sup> and {N} = {a}<sup>{n}</sup>.", "log<sub>{a}<sup>{m}</sup></sub> {a}<sup>{n}</sup> = {n}/{m}.", "The result is {x}."],
          ["{A} = {a}<sup>{m}</sup> und {N} = {a}<sup>{n}</sup>.", "log<sub>{a}<sup>{m}</sup></sub> {a}<sup>{n}</sup> = {n}/{m}.", "Das Ergebnis ist {x}."]),
        KS),
      K({ a: { values: [2, 3, 5] }, k: { min: 2, max: 6 }, j: { min: 1, max: 5 }, P: "pow(a, j)", x: "j / k", d1: "k / j", d2: "j * k", d3: "1 / k", d4: "(j + 1) / k" },
        ["j != k", "gcd(j, k) == 1", "P <= 3125"],
        T("log<sub>{a}</sub> y = {k} olduğuna göre log<sub>y</sub> {P} kaçtır?",
          "If log<sub>{a}</sub> y = {k}, what is log<sub>y</sub> {P}?",
          "Wenn log<sub>{a}</sub> y = {k} gilt, wie groß ist log<sub>y</sub> {P}?"),
        S(["log<sub>{a}</sub> y = {k} ise y = {a}<sup>{k}</sup>.", "{P} = {a}<sup>{j}</sup>: log<sub>{a}<sup>{k}</sup></sub> {a}<sup>{j}</sup> = {j}/{k}.", "Sonuç {x}."],
          ["log<sub>{a}</sub> y = {k} means y = {a}<sup>{k}</sup>.", "{P} = {a}<sup>{j}</sup>: log<sub>{a}<sup>{k}</sup></sub> {a}<sup>{j}</sup> = {j}/{k}.", "The result is {x}."],
          ["Aus log<sub>{a}</sub> y = {k} folgt y = {a}<sup>{k}</sup>.", "{P} = {a}<sup>{j}</sup>: log<sub>{a}<sup>{k}</sup></sub> {a}<sup>{j}</sup> = {j}/{k}.", "Das Ergebnis ist {x}."]),
        KS),
      K({ m: { min: 2, max: 6 }, n: { min: 2, max: 6 }, x: "m * n / (m + n)", d1: "(m + n) / (m * n)", d2: "m + n", d3: "m * n", d4: "(m + n) / 2" },
        ["m < n"],
        T("log<sub>a</sub> y = {m} ve log<sub>b</sub> y = {n} olduğuna göre log<sub>a·b</sub> y kaçtır?",
          "If log<sub>a</sub> y = {m} and log<sub>b</sub> y = {n}, what is log<sub>a·b</sub> y?",
          "Wenn log<sub>a</sub> y = {m} und log<sub>b</sub> y = {n} gilt, wie groß ist log<sub>a·b</sub> y?"),
        S(["Ters çevir: log<sub>y</sub> a = 1/{m}, log<sub>y</sub> b = 1/{n}.", "log<sub>y</sub> (a·b) = 1/{m} + 1/{n} = {=m+n}/{=m*n}.", "log<sub>a·b</sub> y = {=m*n}/{=m+n}."],
          ["Flip them: log<sub>y</sub> a = 1/{m}, log<sub>y</sub> b = 1/{n}.", "log<sub>y</sub> (a·b) = 1/{m} + 1/{n} = {=m+n}/{=m*n}.", "log<sub>a·b</sub> y = {=m*n}/{=m+n}."],
          ["Kehrwerte: log<sub>y</sub> a = 1/{m}, log<sub>y</sub> b = 1/{n}.", "log<sub>y</sub> (a·b) = 1/{m} + 1/{n} = {=m+n}/{=m*n}.", "log<sub>a·b</sub> y = {=m*n}/{=m+n}."]),
        KS),
      K({ a: { values: [2, 3] }, b: { values: [5, 7] }, c: { values: [11, 13] }, n: { min: 2, max: 7 }, N: "pow(a, n)", x: "n", d1: "n + 1", d2: "n - 1", d3: "2 * n", d4: "n + 2" },
        [...POS, "N <= 729"],
        T("p = log<sub>{a}</sub> {b}, r = log<sub>{b}</sub> {c} ve t = log<sub>{c}</sub> {N} sayıları veriliyor. p · r · t çarpımı kaçtır?",
          "Let p = log<sub>{a}</sub> {b}, r = log<sub>{b}</sub> {c} and t = log<sub>{c}</sub> {N}. What is the product p · r · t?",
          "Gegeben sind p = log<sub>{a}</sub> {b}, r = log<sub>{b}</sub> {c} und t = log<sub>{c}</sub> {N}. Wie groß ist das Produkt p · r · t?"),
        S(["Zincir kuralı: her çarpanın paydası bir sonrakinin payıyla sadeleşir.", "Çarpım log<sub>{a}</sub> {N} olur; {N} = {a}<sup>{n}</sup>.", "Sonuç {x}."],
          ["Chain rule: each factor's base cancels with the next one's argument.", "The product is log<sub>{a}</sub> {N}; {N} = {a}<sup>{n}</sup>.", "The result is {x}."],
          ["Kettenregel: die Basis jedes Faktors kürzt sich mit dem Argument des nächsten.", "Das Produkt ist log<sub>{a}</sub> {N}; {N} = {a}<sup>{n}</sup>.", "Das Ergebnis ist {x}."])),
    ],
  });

})();
