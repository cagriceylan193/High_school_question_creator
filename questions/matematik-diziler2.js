// MATEMATİK · AYT diziler ve logaritma uygulamaları — toplamdan genel terim, dizi özellikleri, logaritmanın gerçek hayatta
// kullanımı (pH, ses düzeyi, deprem büyüklüğü, ikiye katlanma) (#241).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız AYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-diziler2.js bağımsız olarak dizinin terimlerini tek tek üretip toplayarak, logaritmaları
// Math.log10 ve Math.log2 ile hesaplayarak yeniden bulur.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 11, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- 1) Orta: toplamdan genel terim ----------
  add("mat-diziler")({
    id: "mat-ayt-dizi-toplam-terim", level: 2,
    ...K({ a: { min: 1, max: 5 }, b: { min: -6, max: 9 }, k: { min: 3, max: 12 }, x: "a * (2 * k - 1) + b", d1: "a * k * k + b * k", d2: "2 * a * k + b", d3: "a * (2 * k + 1) + b", d4: "a * k + b" },
      ["b != 0", "abs(b) != 1"],
      T("Bir (a<sub>n</sub>) dizisinin ilk n teriminin toplamı S<sub>n</sub> = {if:a == 1||{a}}n² {if:b < 0|−|+} {=abs(b)}n olduğuna göre a<sub>{k}</sub> kaçtır?",
        "The sum of the first n terms of a sequence (a<sub>n</sub>) is S<sub>n</sub> = {if:a == 1||{a}}n² {if:b < 0|−|+} {=abs(b)}n. What is a<sub>{k}</sub>?",
        "Die Summe der ersten n Glieder einer Folge (a<sub>n</sub>) ist S<sub>n</sub> = {if:a == 1||{a}}n² {if:b < 0|−|+} {=abs(b)}n. Wie groß ist a<sub>{k}</sub>?"),
      S(["a<sub>{k}</sub> = S<sub>{k}</sub> − S<sub>{=k-1}</sub> (ilk {k} terimin toplamından ilk {=k-1} terimin toplamı çıkarılır).", "S<sub>{k}</sub> = {=a*k*k+b*k}, S<sub>{=k-1}</sub> = {=a*(k-1)*(k-1)+b*(k-1)}.", "a<sub>{k}</sub> = {x}. (Sık hata: S<sub>{k}</sub>'yı terim sanmak.)"],
        ["a<sub>{k}</sub> = S<sub>{k}</sub> − S<sub>{=k-1}</sub> (the first {k} terms minus the first {=k-1}).", "S<sub>{k}</sub> = {=a*k*k+b*k}, S<sub>{=k-1}</sub> = {=a*(k-1)*(k-1)+b*(k-1)}.", "a<sub>{k}</sub> = {x}. (Common mistake: taking S<sub>{k}</sub> as the term.)"],
        ["a<sub>{k}</sub> = S<sub>{k}</sub> − S<sub>{=k-1}</sub> (die ersten {k} Glieder minus die ersten {=k-1}).", "S<sub>{k}</sub> = {=a*k*k+b*k}, S<sub>{=k-1}</sub> = {=a*(k-1)*(k-1)+b*(k-1)}.", "a<sub>{k}</sub> = {x}. (Häufiger Fehler: S<sub>{k}</sub> für das Glied halten.)"])),
    // Kurgular: ikinci dereceden toplam, üstel toplam, toplamdan ortak fark, aritmetik dizide simetrik toplam, geometrik dizide çarpım
    scenarios: [
      {},
      K({ c: { values: [2, 3] }, k: { min: 2, max: 7 }, x: "pow(c, k) - pow(c, k - 1)", d1: "pow(c, k) - 1", d2: "pow(c, k)", d3: "pow(c, k - 1)", d4: "pow(c, k + 1) - pow(c, k)" },
        ["d3 != x"],
        T("Bir dizinin ilk n teriminin toplamı S<sub>n</sub> = {c}<sup>n</sup> − 1 olduğuna göre bu dizinin {k}. terimi kaçtır?",
          "The sum of the first n terms of a sequence is S<sub>n</sub> = {c}<sup>n</sup> − 1. What is its term number {k}?",
          "Die Summe der ersten n Glieder einer Folge ist S<sub>n</sub> = {c}<sup>n</sup> − 1. Wie lautet ihr {k}. Glied?"),
        S(["a<sub>{k}</sub> = S<sub>{k}</sub> − S<sub>{=k-1}</sub>.", "({c}<sup>{k}</sup> − 1) − ({c}<sup>{=k-1}</sup> − 1) = {=pow(c,k)} − {=pow(c,k-1)}.", "{x}."],
          ["a<sub>{k}</sub> = S<sub>{k}</sub> − S<sub>{=k-1}</sub>.", "({c}<sup>{k}</sup> − 1) − ({c}<sup>{=k-1}</sup> − 1) = {=pow(c,k)} − {=pow(c,k-1)}.", "{x}."],
          ["a<sub>{k}</sub> = S<sub>{k}</sub> − S<sub>{=k-1}</sub>.", "({c}<sup>{k}</sup> − 1) − ({c}<sup>{=k-1}</sup> − 1) = {=pow(c,k)} − {=pow(c,k-1)}.", "{x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: -9, max: 9 }, x: "2 * a", d1: "a", d2: "a + b", d3: "4 * a", d4: "2 * a + b" },
        ["b != 0", "abs(b) != 1", "d2 != x", "d4 != x"],
        T("Bir aritmetik dizinin ilk n teriminin toplamı S<sub>n</sub> = {if:a == 1||{a}}n² {if:b < 0|−|+} {=abs(b)}n olduğuna göre dizinin ortak farkı kaçtır?",
          "The sum of the first n terms of an arithmetic sequence is S<sub>n</sub> = {if:a == 1||{a}}n² {if:b < 0|−|+} {=abs(b)}n. What is the common difference?",
          "Die Summe der ersten n Glieder einer arithmetischen Folge ist S<sub>n</sub> = {if:a == 1||{a}}n² {if:b < 0|−|+} {=abs(b)}n. Wie groß ist die Differenz?"),
        S(["a<sub>1</sub> = S<sub>1</sub> = {=a+b}; a<sub>2</sub> = S<sub>2</sub> − S<sub>1</sub> = {=4*a+2*b} − ({=a+b}) = {=3*a+b}.", "Ortak fark d = a<sub>2</sub> − a<sub>1</sub>.", "d = {x} (n<sup>2</sup>'nin katsayısının iki katı)."],
          ["a<sub>1</sub> = S<sub>1</sub> = {=a+b}; a<sub>2</sub> = S<sub>2</sub> − S<sub>1</sub> = {=4*a+2*b} − ({=a+b}) = {=3*a+b}.", "Common difference d = a<sub>2</sub> − a<sub>1</sub>.", "d = {x} (twice the coefficient of n<sup>2</sup>)."],
          ["a<sub>1</sub> = S<sub>1</sub> = {=a+b}; a<sub>2</sub> = S<sub>2</sub> − S<sub>1</sub> = {=4*a+2*b} − ({=a+b}) = {=3*a+b}.", "Differenz d = a<sub>2</sub> − a<sub>1</sub>.", "d = {x} (das Doppelte des Koeffizienten von n<sup>2</sup>)."])),
      K({ m: { min: 3, max: 9 }, v: { min: 2, max: 30 }, n: "2 * m - 1", x: "n * v", d1: "m * v", d2: "2 * m * v", d3: "n * v / 2", d4: "(n - 1) * v" },
        [],
        T("{n} terimli bir aritmetik dizinin ortanca (tam ortadaki) terimi {v} olduğuna göre bütün terimlerin toplamı kaçtır?",
          "An arithmetic sequence has {n} terms and its middle term is {v}. What is the sum of all its terms?",
          "Eine arithmetische Folge hat {n} Glieder; das mittlere Glied ist {v}. Wie groß ist die Summe aller Glieder?"),
        S(["Aritmetik dizide baştan ve sondan eşit uzaklıktaki terimlerin ortalaması ortanca terime eşittir.", "Bu yüzden terimlerin ortalaması {v} olur.", "Toplam = {n} · {v} = {x}."],
          ["In an arithmetic sequence, terms equally far from both ends average to the middle term.", "So the average of all terms is {v}.", "Sum = {n} · {v} = {x}."],
          ["In einer arithmetischen Folge ist der Mittelwert gleich weit vom Rand entfernter Glieder das mittlere Glied.", "Der Durchschnitt aller Glieder ist also {v}.", "Summe = {n} · {v} = {x}."])),
      K({ q: { values: [2, 3] }, g: { min: 1, max: 3 }, a3: "pow(q, g)", x: "pow(a3, 5)", d1: "5 * a3", d2: "pow(a3, 3)", d3: "pow(q, 5)", d4: "pow(a3, 4)" },
        [],
        T("Pozitif terimli bir geometrik dizide a<sub>3</sub> = {a3} olduğuna göre a<sub>1</sub> · a<sub>2</sub> · a<sub>3</sub> · a<sub>4</sub> · a<sub>5</sub> çarpımı kaçtır?",
          "In a geometric sequence with positive terms, a<sub>3</sub> = {a3}. What is a<sub>1</sub> · a<sub>2</sub> · a<sub>3</sub> · a<sub>4</sub> · a<sub>5</sub>?",
          "In einer geometrischen Folge mit positiven Gliedern ist a<sub>3</sub> = {a3}. Wie groß ist a<sub>1</sub> · a<sub>2</sub> · a<sub>3</sub> · a<sub>4</sub> · a<sub>5</sub>?"),
        S(["Geometrik dizide a<sub>1</sub> · a<sub>5</sub> = a<sub>2</sub> · a<sub>4</sub> = a<sub>3</sub><sup>2</sup>.", "Çarpım = a<sub>3</sub><sup>2</sup> · a<sub>3</sub><sup>2</sup> · a<sub>3</sub> = a<sub>3</sub><sup>5</sup>.", "{a3}<sup>5</sup> = {x}."],
          ["In a geometric sequence a<sub>1</sub> · a<sub>5</sub> = a<sub>2</sub> · a<sub>4</sub> = a<sub>3</sub><sup>2</sup>.", "Product = a<sub>3</sub><sup>2</sup> · a<sub>3</sub><sup>2</sup> · a<sub>3</sub> = a<sub>3</sub><sup>5</sup>.", "{a3}<sup>5</sup> = {x}."],
          ["In einer geometrischen Folge gilt a<sub>1</sub> · a<sub>5</sub> = a<sub>2</sub> · a<sub>4</sub> = a<sub>3</sub><sup>2</sup>.", "Produkt = a<sub>3</sub><sup>2</sup> · a<sub>3</sub><sup>2</sup> · a<sub>3</sub> = a<sub>3</sub><sup>5</sup>.", "{a3}<sup>5</sup> = {x}."])),
    ],
  });

  // ---------- 2) Orta: logaritmanın uygulamaları ----------
  add("mat-logaritma")({
    id: "mat-ayt-log-uygulama", level: 2,
    ...K({ k: { min: 2, max: 12 }, x: "k", d1: "0 - k", d2: "14 - k", d3: "k + 1", d4: "10 * k" },
      ["d2 != x", "d2 != d3"],
      T("Bir çözeltinin pH değeri pH = −log[H<sup>+</sup>] ile hesaplanır. Hidrojen iyonu derişimi [H<sup>+</sup>] = 10<sup>−{k}</sup> mol/L olan çözeltinin pH değeri kaçtır?",
        "The pH of a solution is pH = −log[H<sup>+</sup>]. What is the pH of a solution with hydrogen-ion concentration [H<sup>+</sup>] = 10<sup>−{k}</sup> mol/L?",
        "Der pH-Wert einer Lösung ist pH = −log[H<sup>+</sup>]. Welchen pH-Wert hat eine Lösung mit [H<sup>+</sup>] = 10<sup>−{k}</sup> mol/L?"),
      S(["log 10<sup>−{k}</sup> = −{k}.", "pH = −(−{k}).", "pH = {x}."],
        ["log 10<sup>−{k}</sup> = −{k}.", "pH = −(−{k}).", "pH = {x}."],
        ["log 10<sup>−{k}</sup> = −{k}.", "pH = −(−{k}).", "pH = {x}."])),
    // Kurgular: pH, pH farkından derişim oranı, ses düzeyi (desibel), deprem büyüklüğü farkı, ikiye katlanma süresi
    scenarios: [
      {},
      K({ p1: { min: 2, max: 6 }, dd: { min: 1, max: 4 }, p2: "p1 + dd", x: "pow(10, dd)", d1: "dd", d2: "10 * dd", d3: "pow(10, dd) / 2", d4: "pow(10, dd + 1)" },
        ["d2 != x"],
        T("pH = −log[H<sup>+</sup>] olmak üzere pH değeri {p1} olan A çözeltisinin hidrojen iyonu derişimi, pH değeri {p2} olan B çözeltisininkinin kaç katıdır?",
          "With pH = −log[H<sup>+</sup>], solution A has pH {p1} and solution B has pH {p2}. How many times B's hydrogen-ion concentration is A's?",
          "Mit pH = −log[H<sup>+</sup>] hat Lösung A den pH-Wert {p1} und Lösung B den pH-Wert {p2}. Das Wievielfache der Wasserstoffionen-Konzentration von B hat A?"),
        S(["[H<sup>+</sup>] = 10<sup>−pH</sup>: A için 10<sup>−{p1}</sup>, B için 10<sup>−{p2}</sup>.", "Oran 10<sup>−{p1}</sup> / 10<sup>−{p2}</sup> = 10<sup>{dd}</sup>.", "{x} katı. (pH'deki 1 birim fark, derişimde 10 kat fark demektir.)"],
          ["[H<sup>+</sup>] = 10<sup>−pH</sup>: 10<sup>−{p1}</sup> for A and 10<sup>−{p2}</sup> for B.", "Ratio 10<sup>−{p1}</sup> / 10<sup>−{p2}</sup> = 10<sup>{dd}</sup>.", "{x} times. (One pH unit means a factor of 10.)"],
          ["[H<sup>+</sup>] = 10<sup>−pH</sup>: 10<sup>−{p1}</sup> für A und 10<sup>−{p2}</sup> für B.", "Verhältnis 10<sup>−{p1}</sup> / 10<sup>−{p2}</sup> = 10<sup>{dd}</sup>.", "{x}-fach. (Eine pH-Einheit entspricht dem Faktor 10.)"])),
      K({ d1v: { values: [20, 30, 40, 50, 60, 70] }, d2v: { values: [10, 20, 30] }, L2: "d1v + d2v", x: "pow(10, d2v / 10)", d1: "d2v", d2: "d2v / 10", d3: "pow(10, d2v / 10) * 2", d4: "pow(2, d2v / 10)" },
        ["d2 != x", "d4 != d2"],
        T("Ses düzeyi L = 10 · log(I / I<sub>0</sub>) desibel ile ölçülür. {L2} dB'lik bir sesin şiddeti, {d1v} dB'lik bir sesin şiddetinin kaç katıdır?",
          "Sound level is L = 10 · log(I / I<sub>0</sub>) decibels. How many times the intensity of a {d1v} dB sound is the intensity of a {L2} dB sound?",
          "Der Schallpegel ist L = 10 · log(I / I<sub>0</sub>) Dezibel. Das Wievielfache der Intensität eines {d1v}-dB-Schalls hat ein {L2}-dB-Schall?"),
        S(["İki ses için L<sub>2</sub> − L<sub>1</sub> = 10 · log(I<sub>2</sub> / I<sub>1</sub>).", "{d2v} = 10 · log(I<sub>2</sub> / I<sub>1</sub>) ⇒ log(I<sub>2</sub> / I<sub>1</sub>) = {=d2v/10}.", "I<sub>2</sub> / I<sub>1</sub> = 10<sup>{=d2v/10}</sup> = {x}."],
          ["For two sounds L<sub>2</sub> − L<sub>1</sub> = 10 · log(I<sub>2</sub> / I<sub>1</sub>).", "{d2v} = 10 · log(I<sub>2</sub> / I<sub>1</sub>) ⇒ log(I<sub>2</sub> / I<sub>1</sub>) = {=d2v/10}.", "I<sub>2</sub> / I<sub>1</sub> = 10<sup>{=d2v/10}</sup> = {x}."],
          ["Für zwei Schalle gilt L<sub>2</sub> − L<sub>1</sub> = 10 · log(I<sub>2</sub> / I<sub>1</sub>).", "{d2v} = 10 · log(I<sub>2</sub> / I<sub>1</sub>) ⇒ log(I<sub>2</sub> / I<sub>1</sub>) = {=d2v/10}.", "I<sub>2</sub> / I<sub>1</sub> = 10<sup>{=d2v/10}</sup> = {x}."])),
      K({ m1: { min: 3, max: 5 }, dd: { min: 1, max: 3 }, m2: "m1 + dd", x: "pow(10, dd)", d1: "dd", d2: "10 * dd", d3: "pow(10, dd + 1)", d4: "m2 / m1" },
        ["d2 != x"],
        T("Bir ölçekte deprem büyüklüğü M = log(A / A<sub>0</sub>) ile verilir (A: sismografta ölçülen dalga genliği). Büyüklüğü {m2} olan bir depremin dalga genliği, büyüklüğü {m1} olanınkinin kaç katıdır?",
          "On one scale, earthquake magnitude is M = log(A / A<sub>0</sub>) (A: wave amplitude on the seismograph). How many times the amplitude of a magnitude-{m1} quake is the amplitude of a magnitude-{m2} quake?",
          "Auf einer Skala ist die Erdbebenstärke M = log(A / A<sub>0</sub>) (A: Wellenamplitude am Seismographen). Das Wievielfache der Amplitude eines Bebens der Stärke {m1} hat ein Beben der Stärke {m2}?"),
        S(["M<sub>2</sub> − M<sub>1</sub> = log(A<sub>2</sub> / A<sub>1</sub>).", "{m2} − {m1} = {dd} ⇒ A<sub>2</sub> / A<sub>1</sub> = 10<sup>{dd}</sup>.", "{x} katı. (Büyüklükteki 1 birim artış genliği 10 katına çıkarır.)"],
          ["M<sub>2</sub> − M<sub>1</sub> = log(A<sub>2</sub> / A<sub>1</sub>).", "{m2} − {m1} = {dd} ⇒ A<sub>2</sub> / A<sub>1</sub> = 10<sup>{dd}</sup>.", "{x} times. (One unit of magnitude multiplies the amplitude by 10.)"],
          ["M<sub>2</sub> − M<sub>1</sub> = log(A<sub>2</sub> / A<sub>1</sub>).", "{m2} − {m1} = {dd} ⇒ A<sub>2</sub> / A<sub>1</sub> = 10<sup>{dd}</sup>.", "{x}-fach. (Eine Stärkeeinheit verzehnfacht die Amplitude.)"])),
      K({ T0: { min: 2, max: 9 }, j: { min: 2, max: 6 }, K2: "pow(2, j)", x: "j * T0", d1: "K2 * T0", d2: "K2 / T0", d3: "(j + 1) * T0", d4: "T0 * K2 / 2" },
        ["d4 != x", "d2 != d3"],
        T("Bir bankadaki birikim her {T0} yılda ikiye katlanıyor. Birikimin başlangıçtakinin {K2} katı olması kaç yıl sürer?",
          "Savings in a bank double every {T0} years. How many years does it take for them to reach {K2} times the starting amount?",
          "Ein Guthaben verdoppelt sich alle {T0} Jahre. Wie viele Jahre dauert es, bis es das {K2}-Fache des Anfangsbetrags erreicht?"),
        S(["t yılda birikim 2<sup>t/{T0}</sup> katına çıkar.", "2<sup>t/{T0}</sup> = {K2} ⇒ t/{T0} = log<sub>2</sub> {K2} = {j}.", "t = {j} · {T0} = {x} yıl. (Sık hata: {K2} · {T0} almak.)"],
          ["After t years the savings are 2<sup>t/{T0}</sup> times as large.", "2<sup>t/{T0}</sup> = {K2} ⇒ t/{T0} = log<sub>2</sub> {K2} = {j}.", "t = {j} · {T0} = {x} years. (Common mistake: taking {K2} · {T0}.)"],
          ["Nach t Jahren ist das Guthaben 2<sup>t/{T0}</sup>-mal so groß.", "2<sup>t/{T0}</sup> = {K2} ⇒ t/{T0} = log<sub>2</sub> {K2} = {j}.", "t = {j} · {T0} = {x} Jahre. (Häufiger Fehler: {K2} · {T0} nehmen.)"]),
        { unit: "yıl" }),
    ],
  });
})();
