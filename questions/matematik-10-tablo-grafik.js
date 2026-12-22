// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Fonksiyonlar, MAT.10 Olasılık): grafikten fonksiyon okuma ve iki zarın sonuç
// tablosuyla olasılık (şekilli) (#254). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te (fonksiyon
// okuma 9, zar tablosu 10). Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-tablo-grafik.js grafiği parça parça
// doğrusal fonksiyon olarak kurup değer, sıfır, en büyük/en küçük değeri tarayarak ve 36 zar sonucunu tek tek sayarak
// yeniden hesaplar.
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

  // ---------- şekil yardımcıları ----------
  const XS = [-3, -1, 1, 2, 4];
  const PV = (v) => [v.p1, v.p2, v.p3, v.p4, v.p5];
  const grafik = (f, v, o = {}) => {
    const ys = PV(v), s = f.svg(300, 262), x0 = 160, y0 = 125, g = 24, X = (x) => x0 + x * g, Y = (y) => y0 - y * g;
    for (let i = -4; i <= 5; i++) s.add(f.line(X(i), Y(-4.5), X(i), Y(4.5), "thin"));
    for (let j = -4; j <= 4; j++) s.add(f.line(X(-4.5), Y(j), X(5.5), Y(j), "thin"));
    s.add(f.arrow(X(-4.6), y0, X(5.7), y0), f.arrow(x0, Y(-4.6), x0, Y(4.7)), f.text(X(5.7), y0 + 14, "x", { cls: "mut" }), f.text(x0 - 10, Y(4.6), "y", { cls: "mut" }));
    [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].forEach((i) => s.add(f.text(X(i), Y(-4.5) + 14, String(i).replace("-", "−"), { size: 10, cls: "mut" })));
    [-4, -3, -2, -1, 0, 1, 2, 3, 4].forEach((j) => s.add(f.text(X(-4.5) - 6, Y(j) + 4, String(j).replace("-", "−"), { size: 10, cls: "mut", a: "end" })));
    s.add(f.polyline(XS.map((x, i) => [X(x), Y(ys[i])]), "plot"));
    XS.forEach((x, i) => { if (i === 0 || i === 4) s.add(f.dot(X(x), Y(ys[i]), 3.5)); });
    if (o.noktalar) o.noktalar.forEach((x) => { const i = XS.indexOf(x); s.add(f.dashed(X(x), y0, X(x), Y(ys[i])), f.circle(X(x), Y(ys[i]), 5, "acc")); });
    if (o.uclar) [Math.max(...ys), Math.min(...ys)].forEach((y) => s.add(f.dashed(X(-4.5), Y(y), X(5.5), Y(y))));
    if (o.yatay != null) s.add(f.line(X(-4.5), Y(o.yatay), X(5.5), Y(o.yatay), "acc"));
    if (o.dikey != null) s.add(f.dashed(X(o.dikey), Y(-4.5), X(o.dikey), Y(4.5)));
    return s;
  };
  // iki zar tablosu: hücrede toplam (ya da fark); vurgu(i, j) → boyalı
  const zar = (f, vurgu, o = {}) => {
    const s = f.svg(300, 250), c = 30, x0 = 50, y0 = 30;
    s.add(f.rect(x0, y0, c, c, "liq3"), f.text(x0 + c / 2, y0 + c / 2 + 5, o.islem || "+", { size: 13, cls: "b" }));
    for (let i = 1; i <= 6; i++) { s.add(f.rect(x0 + i * c, y0, c, c, "liq3"), f.text(x0 + i * c + c / 2, y0 + c / 2 + 5, String(i), { cls: "b" }), f.rect(x0, y0 + i * c, c, c, "liq3"), f.text(x0 + c / 2, y0 + i * c + c / 2 + 5, String(i), { cls: "b" })); }
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
      const val = o.islem === "−" ? Math.abs(i - j) : i + j;
      s.add(f.rect(x0 + j * c, y0 + i * c, c, c, vurgu(i, j) ? "liq" : "obj"), f.text(x0 + j * c + c / 2, y0 + i * c + c / 2 + 5, String(val), { size: 12 }));
    }
    for (let k = 0; k <= 7; k++) s.add(f.line(x0 + k * c, y0, x0 + k * c, y0 + 7 * c, "thin"), f.line(x0, y0 + k * c, x0 + 7 * c, y0 + k * c, "thin"));
    s.add(f.text(x0 + 3.5 * c, y0 - 10, f.t({ tr: "2. zar", en: "die 2", de: "2. Würfel" }), { size: 11, cls: "mut" }), f.text(x0 - 6, y0 + 3.5 * c, f.t({ tr: "1. zar", en: "die 1", de: "1. W." }), { size: 11, cls: "mut", a: "end" }));
    return s;
  };

  const SEKIL = {
    "mat-9-fonksiyon-okuma": [
      (v, f) => grafik(f, v, { noktalar: [-1, 2] }),
      (v, f) => grafik(f, v, { yatay: 0 }),
      (v, f) => grafik(f, v, {}),
      (v, f) => grafik(f, v, { uclar: true }),
      (v, f) => grafik(f, v, { dikey: 0 }),
    ],
    "mat-10-zar-tablosu": [
      (v, f) => zar(f, (i, j) => i + j === v.s),
      (v, f) => zar(f, (i, j) => i + j >= v.s),
      (v, f) => zar(f, (i, j) => Math.abs(i - j) === v.d, { islem: "−" }),
      (v, f) => zar(f, (i, j) => (i + j) % v.m === 0),
      (v, f) => zar(f, (i) => i === v.k),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Grafikten fonksiyon okuma ----------
  const FG = { p1: { min: -4, max: 4 }, p2: { min: -4, max: 4 }, p3: { min: -4, max: 4 }, p4: { min: -4, max: 4 }, p5: { min: -4, max: 4 } };
  const SIF = ["p1 != 0", "p2 != 0", "p3 != 0", "p4 != 0", "p5 != 0"];
  const SAY = "if(p1 * p2 < 0, 1, 0) + if(p2 * p3 < 0, 1, 0) + if(p3 * p4 < 0, 1, 0) + if(p4 * p5 < 0, 1, 0)";
  const OKU = T("Şekilde [−3, 4] aralığında tanımlı, grafiği doğru parçalarından oluşan y = f(x) fonksiyonu verilmiştir (köşeler ızgara noktalarındadır). ",
    "The figure shows y = f(x), defined on [−3, 4], whose graph is made of line segments (the corners lie on grid points). ",
    "Die Abbildung zeigt y = f(x) auf [−3, 4]; der Graph besteht aus Strecken (die Ecken liegen auf Gitterpunkten). ");
  const OK = (tr, en, de) => T(OKU.tr + tr, OKU.en + en, OKU.de + de);
  add({
    id: "mat-9-fonksiyon-okuma", topic: "mat-fonksiyon", level: 1,
    ...K({ ...FG, x: "p2 + p4", d1: "p2 * p4", d2: "abs(p2 - p4)", d3: "p2 + p4 + 1", d4: "p1 + p5" }, [...SIF, "x >= 1"],
      OK("İşaretlenen noktalara göre f(−1) + f(2) kaçtır?", "Using the marked points, what is f(−1) + f(2)?", "Wie groß ist anhand der markierten Punkte f(−1) + f(2)?"),
      S(["Grafikten f(−1) = {p2} ve f(2) = {p4} okunur.", "Toplam {p2} + {p4} = {x}."],
        ["From the graph f(−1) = {p2} and f(2) = {p4}.", "Sum {p2} + {p4} = {x}."],
        ["Aus dem Graphen f(−1) = {p2} und f(2) = {p4}.", "Summe {p2} + {p4} = {x}."])),
    // Kurgular: iki değerin toplamı, sıfır sayısı, en büyük değer, görüntü kümesinin genişliği, f(0)
    scenarios: [
      {},
      K({ ...FG, x: SAY, d1: SAY + " + 1", d2: SAY + " + 2", d3: SAY + " + 3", d4: SAY + " + 4" }, [...SIF, SAY + " >= 1"],
        OK("f(x) = 0 denkleminin bu aralıkta kaç çözümü vardır?", "How many solutions does f(x) = 0 have on this interval?", "Wie viele Lösungen hat f(x) = 0 in diesem Intervall?"),
        S(["f(x) = 0'ın çözümleri grafiğin x eksenini kestiği noktalardır.", "Grafik x eksenini {x} kez kesiyor."],
          ["The solutions of f(x) = 0 are where the graph meets the x-axis.", "The graph crosses the x-axis {x} times."],
          ["Die Lösungen von f(x) = 0 sind die Schnittpunkte des Graphen mit der x-Achse.", "Der Graph schneidet die x-Achse {x}-mal."])),
      K({ ...FG, x: "max(p1, p2, p3, p4, p5)", d1: "x + 1", d2: "x - min(p1, p2, p3, p4, p5)", d3: "p5 + 5", d4: "x + 2" }, [...SIF, "x >= 1", "d3 != x"],
        OK("f fonksiyonunun bu aralıktaki en büyük değeri kaçtır?", "What is the greatest value of f on this interval?", "Welches ist der größte Wert von f in diesem Intervall?"),
        S(["En büyük değer grafiğin en yüksek noktasının ordinatıdır.", "En yüksek nokta y = {x} düzeyindedir."],
          ["The greatest value is the y-coordinate of the highest point of the graph.", "The highest point is at y = {x}."],
          ["Der größte Wert ist die y-Koordinate des höchsten Punktes.", "Der höchste Punkt liegt bei y = {x}."])),
      K({ ...FG, x: "max(p1, p2, p3, p4, p5) - min(p1, p2, p3, p4, p5)", d1: "abs(p5 - p1)", d2: "x + 1", d3: "7", d4: "x - 1" }, [...SIF, "d4 >= 1", "x != 7"],
        OK("Görüntü kümesi [a, b] biçiminde ise b − a kaçtır?", "If the range is [a, b], what is b − a?", "Ist die Wertemenge [a, b], wie groß ist b − a?"),
        S(["Görüntü kümesi en küçük değerden en büyük değere uzanır.", "a = {=min(p1,p2,p3,p4,p5)}, b = {=max(p1,p2,p3,p4,p5)}: b − a = {x}."],
          ["The range runs from the least to the greatest value.", "a = {=min(p1,p2,p3,p4,p5)}, b = {=max(p1,p2,p3,p4,p5)}: b − a = {x}."],
          ["Die Wertemenge reicht vom kleinsten bis zum größten Wert.", "a = {=min(p1,p2,p3,p4,p5)}, b = {=max(p1,p2,p3,p4,p5)}: b − a = {x}."])),
      K({ ...FG, x: "(p2 + p3) / 2", d1: "abs(p2)", d2: "abs(p3)", d3: "abs(p2) + abs(p3)", d4: "abs(p2 - p3) + x + 3" }, [...SIF, "(p2 + p3) % 2 == 0", "x >= 1"],
        OK("Kesikli çizilen y eksenini grafik hangi yükseklikte keser, yani f(0) kaçtır?", "At what height does the graph meet the dashed y-axis, that is, what is f(0)?", "In welcher Höhe schneidet der Graph die gestrichelte y-Achse, wie groß ist also f(0)?"),
        S(["x = 0, (−1, {p2}) ile (1, {p3}) arasındaki doğru parçasının tam ortasıdır.", "f(0) = ({p2} + {p3}) / 2 = {x}."],
          ["x = 0 is exactly halfway along the segment from (−1, {p2}) to (1, {p3}).", "f(0) = ({p2} + {p3}) / 2 = {x}."],
          ["x = 0 liegt genau in der Mitte der Strecke von (−1, {p2}) nach (1, {p3}).", "f(0) = ({p2} + {p3}) / 2 = {x}."])),
    ],
  });

  // ---------- 2) İki zarın sonuç tablosu ----------
  add({
    id: "mat-10-zar-tablosu", topic: "mat-olasilik", grade: 10, level: 1, kesir: true,
    ...K({ s: { min: 3, max: 11 }, n: "6 - abs(s - 7)", x: "n / 36", d1: "n / 6", d2: "1 / 36", d3: "(n + 1) / 36", d4: "s / 36" }, ["s != 7", "d4 != x"],
      T("İki zar birlikte atılıyor. Tabloda olası 36 sonucun toplamları verilmiştir. Toplamın {s} olma olasılığı kaçtır?",
        "Two dice are thrown together. The table shows the sums of the 36 possible outcomes. What is the probability that the sum is {s}?",
        "Zwei Würfel werden zusammen geworfen. Die Tabelle zeigt die Summen der 36 möglichen Ergebnisse. Wie groß ist die Wahrscheinlichkeit für die Summe {s}?"),
      S(["Tabloda toplamı {s} olan {n} hücre vardır (boyalı).", "P = {n}/36 = {=x:k}."],
        ["The table has {n} cells with sum {s} (shaded).", "P = {n}/36 = {=x:k}."],
        ["Die Tabelle hat {n} Felder mit der Summe {s} (schraffiert).", "P = {n}/36 = {=x:k}."])),
    // Kurgular: belli toplam, toplamın en az bir değer olması, fark, toplamın katı olması, birinci zar bilinirken koşullu olasılık
    scenarios: [
      {},
      K({ s: { min: 8, max: 11 }, n: "(13 - s) * (14 - s) / 2", x: "n / 36", d1: "(6 - abs(s - 7)) / 36", d2: "(36 - n) / 36", d3: "n / 21", d4: "(n + 2) / 36" }, [],
        T("İki zar birlikte atılıyor. Tabloya göre zarların toplamının en az {s} olma olasılığı kaçtır?",
          "Two dice are thrown together. Using the table, what is the probability that the sum is at least {s}?",
          "Zwei Würfel werden zusammen geworfen. Wie groß ist laut Tabelle die Wahrscheinlichkeit, dass die Summe mindestens {s} ist?"),
        S(["Toplamı {s} ve daha büyük olan hücreler boyalıdır: {n} hücre.", "P = {n}/36 = {=x:k}."],
          ["The cells with sum {s} or more are shaded: {n} cells.", "P = {n}/36 = {=x:k}."],
          ["Die Felder mit Summe {s} oder mehr sind schraffiert: {n} Felder.", "P = {n}/36 = {=x:k}."])),
      K({ d: { min: 1, max: 4 }, n: "2 * (6 - d)", x: "n / 36", d1: "(6 - d) / 36", d2: "n / 30", d3: "1 / 6", d4: "(n + 1) / 36" }, ["d3 != x"],
        T("İki zar birlikte atılıyor; tabloda iki zarın üst yüzlerindeki sayıların farkının mutlak değeri verilmiştir. Farkın {d} olma olasılığı kaçtır?",
          "Two dice are thrown together; the table gives the absolute difference of the two numbers. What is the probability that the difference is {d}?",
          "Zwei Würfel werden zusammen geworfen; die Tabelle zeigt den Betrag der Differenz der beiden Augenzahlen. Wie groß ist die Wahrscheinlichkeit, dass die Differenz {d} ist?"),
        S(["Farkı {d} olan hücreler köşegene paralel iki sıradadır: 2 · (6 − {d}) = {n}.", "P = {n}/36 = {=x:k}."],
          ["The cells with difference {d} lie in two rows parallel to the diagonal: 2 · (6 − {d}) = {n}.", "P = {n}/36 = {=x:k}."],
          ["Die Felder mit Differenz {d} liegen in zwei Reihen parallel zur Diagonale: 2 · (6 − {d}) = {n}.", "P = {n}/36 = {=x:k}."])),
      K({ m: { min: 3, max: 5 }, n: "pick(m - 2, 12, 9, 7)", x: "n / 36", d1: "1 / m", d2: "(n - 1) / 36", d3: "n / 30", d4: "(n + 2) / 36" }, [],
        T("İki zar birlikte atılıyor. Tabloya göre zarların toplamının {m} ile tam bölünme olasılığı kaçtır?",
          "Two dice are thrown together. Using the table, what is the probability that the sum is divisible by {m}?",
          "Zwei Würfel werden zusammen geworfen. Wie groß ist laut Tabelle die Wahrscheinlichkeit, dass die Summe durch {m} teilbar ist?"),
        S(["Toplamı {m} sayısının katı olan hücreler boyalıdır: {n} hücre.", "P = {n}/36 = {=x:k}."],
          ["The cells whose sum is a multiple of {m} are shaded: {n} cells.", "P = {n}/36 = {=x:k}."],
          ["Die Felder, deren Summe ein Vielfaches von {m} ist, sind schraffiert: {n} Felder.", "P = {n}/36 = {=x:k}."])),
      K({ k: { min: 1, max: 6 }, s: { min: 7, max: 11 }, n: "7 - (s - k)", x: "n / 6", d1: "n / 36", d2: "(6 - n) / 6", d3: "(n + 1) / 6", d4: "(6 - abs(s - 7)) / 36" }, ["s - k >= 1", "s - k <= 5"],
        T("İki zar atılıyor ve birinci zarın {k} geldiği görülüyor. Tablonun boyalı satırına göre toplamın en az {s} olma olasılığı kaçtır?",
          "Two dice are thrown and the first shows {k}. Using the shaded row of the table, what is the probability that the sum is at least {s}?",
          "Zwei Würfel werden geworfen; der erste zeigt {k}. Wie groß ist laut der schraffierten Zeile die Wahrscheinlichkeit, dass die Summe mindestens {s} ist?"),
        S(["Koşul örnek uzayını boyalı satırın 6 hücresine indirir.", "Bu satırda toplamı en az {s} olan {n} hücre var.", "P = {n}/6 = {=x:k}."],
          ["The condition reduces the sample space to the 6 cells of the shaded row.", "In this row {n} cells have sum at least {s}.", "P = {n}/6 = {=x:k}."],
          ["Die Bedingung beschränkt den Ergebnisraum auf die 6 Felder der schraffierten Zeile.", "In dieser Zeile haben {n} Felder eine Summe von mindestens {s}.", "P = {n}/6 = {=x:k}."])),
    ],
  });
})();
