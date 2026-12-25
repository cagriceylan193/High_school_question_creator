// MATEMATİK · 10-11. sınıf (Maarif MAT.10 Sayma, MAT.11 Fonksiyonlar): grafiklerden bileşke ve ters fonksiyon değeri,
// komşu bölgeleri farklı renge boyama sayısı (şekilli) (#257). Kalıplar AYT/TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te (bileşke 11, boyama 10). Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli
// vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-bileske-boyama.js grafikleri nokta listesi olarak kurup değerleri okuyarak ve bütün
// boyamaları tek tek deneyip komşuluk koşulunu sağlayanları sayarak yeniden hesaplar.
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
  const FV = (v, h) => (v[h + "5"] == null ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 5, 6]).map((i) => v[h + i]);
  const grafik = (f, seri, o = {}) => {
    const n = seri[0][0].length - 1, ymax = o.ymax || n, s = f.svg(300, 250), x0 = 50, y0 = 212, gx = 184 / n, gy = Math.min(44, 180 / ymax), X = (x) => x0 + x * gx, Y = (y) => y0 - y * gy;
    for (let i = 0; i <= n; i++) s.add(f.line(X(i), Y(0), X(i), Y(ymax), "thin"), f.text(X(i), y0 + 14, String(i), { size: 11, cls: "mut" }));
    for (let j = 0; j <= ymax; j++) s.add(f.line(X(0), Y(j), X(n), Y(j), "thin"), f.text(x0 - 8, Y(j) + 4, String(j), { size: 11, cls: "mut", a: "end" }));
    s.add(f.arrow(X(0), y0, X(n) + 40, y0), f.arrow(X(0), y0, X(0), Y(ymax) - 18), f.text(X(n) + 42, y0 + 16, "x", { cls: "mut" }), f.text(X(0) - 10, Y(ymax) - 16, "y", { cls: "mut" }));
    seri.forEach(([ys, ad, cls], k) => {
      s.add(f.polyline(ys.map((y, i) => [X(i), Y(y)]), cls));
      ys.forEach((y, i) => s.add(f.dot(X(i), Y(y), 3)));
      s.add(f.text(X(n) + 12 + k * 12, Y(ys[n]) + (k ? 12 : ys[n] >= ymax - 0.5 ? 14 : -6), ad, { size: 13, cls: "b", halo: true }));
    });
    return s;
  };
  // bölgeler: dikdörtgenler listesi [x, y, w, h, ad]
  const bolgeler = (f, R, o = {}) => {
    const s = f.svg(300, 170);
    R.forEach(([x, y, w, h, ad], i) => s.add(f.rect(x, y, w, h, ["liq", "liq2", "liq3", "obj"][i % 4]), f.rect(x, y, w, h, "ln"), f.text(x + w / 2, y + h / 2 + 5, ad, { size: 14, cls: "b" })));
    if (o.not) s.add(f.text(150, 162, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const halka = (f) => {
    const s = f.svg(240, 220), cx = 120, cy = 110, R = 88, r = 38, P = (a, L) => [cx + L * Math.cos((a * Math.PI) / 180), cy - L * Math.sin((a * Math.PI) / 180)];
    [[90, -30, "liq"], [210, 90, "liq3"], [330, 210, "liq2"]].forEach(([a1, a2, cls]) => { const p1 = P(a1, R), p2 = P(a2, R); s.add(f.path(`M${cx},${cy} L${p1[0].toFixed(1)},${p1[1].toFixed(1)} A${R},${R} 0 0 1 ${p2[0].toFixed(1)},${p2[1].toFixed(1)} Z`, cls)); });
    s.add(f.circle(cx, cy, R, "ln"), f.circle(cx, cy, r, "obj"));
    [90, 210, 330].forEach((a) => { const p1 = P(a, r), p2 = P(a, R); s.add(f.line(p1[0], p1[1], p2[0], p2[1])); });
    [["M", 0, 0], ["A", 30, 64], ["B", 270, 64], ["C", 150, 64]].forEach(([t, a, L]) => { const q = P(a, L); s.add(f.text(q[0], q[1] + 5, t, { size: 14, cls: "b" })); });
    return s;
  };

  const SEKIL = {
    "mat-11-bileske-grafik": [
      (v, f) => grafik(f, [[FV(v, "f"), "f", "plot"], [FV(v, "g"), "g", "ln thick"]]),
      (v, f) => grafik(f, [[FV(v, "g"), "g", "ln thick"], [FV(v, "f"), "f", "plot"]]),
      (v, f) => grafik(f, [[FV(v, "f"), "f", "plot"]]),
      (v, f) => grafik(f, [[FV(v, "q"), "f", "plot"]], { ymax: 8 }),
      (v, f) => grafik(f, [[FV(v, "f"), "f", "plot"], [FV(v, "g"), "g", "dash"]]),
    ],
    "mat-10-boyama": [
      (v, f) => bolgeler(f, [[30, 30, 80, 100, "A"], [110, 30, 80, 100, "B"], [190, 30, 80, 100, "C"]]),
      (v, f) => bolgeler(f, [[20, 30, 65, 100, "A"], [85, 30, 65, 100, "B"], [150, 30, 65, 100, "C"], [215, 30, 65, 100, "D"]]),
      (v, f) => f.geoSahne({ noktalar: { _a: [0, 0], _b: [4, 0], _c: [2, 3.4], _m: [2, 1.15], _ab: [2, 0], _bc: [3, 1.7], _ca: [1, 1.7] }, dolgu: [{ p: ["_a", "_ab", "_m", "_ca"], cls: "liq" }, { p: ["_ab", "_b", "_bc", "_m"], cls: "liq2" }, { p: ["_ca", "_m", "_bc", "_c"], cls: "liq3" }], kenarlar: [["_a", "_b"], ["_b", "_c"], ["_c", "_a"], ["_m", "_ab"], ["_m", "_bc"], ["_m", "_ca"]], yazi: [{ p: [1.1, 0.6], et: "A" }, { p: [2.9, 0.6], et: "B" }, { p: [2, 2.2], et: "C" }], w: 240, h: 210 }),
      (v, f) => halka(f),
      (v, f) => bolgeler(f, [[70, 6, 80, 68, "A"], [150, 6, 80, 68, "B"], [150, 74, 80, 68, "C"], [70, 74, 80, 68, "D"]], { not: f.t({ tr: "A–C ve B–D çapraz", en: "A–C and B–D diagonal", de: "A–C und B–D diagonal" }) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Grafiklerden bileşke ----------
  const GV = {}; ["f", "g"].forEach((h) => { for (let i = 0; i <= 6; i++) GV[h + i] = { min: 0, max: 6 }; });
  const F = (e) => `pick((${e}) + 1, f0, f1, f2, f3, f4, f5, f6)`, G = (e) => `pick((${e}) + 1, g0, g1, g2, g3, g4, g5, g6)`;
  add({
    id: "mat-11-bileske-grafik", topic: "mat-fonksiyon", level: 2,
    ...K({ ...GV, a: { min: 0, max: 6 }, ga: G("a"), x: F("ga"), d1: G(F("a")), d2: "ga", d3: F("a"), d4: F("a") + " + ga" }, []),
    text: T("Şekilde [0, 6] aralığında tanımlı f ve g fonksiyonlarının grafikleri verilmiştir (köşeler ızgara noktalarındadır). (f ∘ g)({a}) kaçtır?",
      "The figure shows the graphs of f and g on [0, 6] (the corners lie on grid points). What is (f ∘ g)({a})?",
      "Die Abbildung zeigt die Graphen von f und g auf [0, 6] (die Ecken liegen auf Gitterpunkten). Wie groß ist (f ∘ g)({a})?"),
    steps: S(["Önce içteki fonksiyon: g({a}) = {ga}.", "Sonra f({ga}) = {x}."],
      ["First the inner function: g({a}) = {ga}.", "Then f({ga}) = {x}."],
      ["Zuerst die innere Funktion: g({a}) = {ga}.", "Dann f({ga}) = {x}."]),
    // Kurgular: f∘g, g∘f, f∘f, ters fonksiyon, f(x) = g(x) olan tam sayılar
    scenarios: [
      {},
      K({ ...GV, a: { min: 0, max: 6 }, fa: F("a"), x: G("fa"), d1: F(G("a")), d2: "fa", d3: G("a"), d4: G("fa") + " + 1" }, [],
        T("Şekilde f ve g fonksiyonlarının grafikleri verilmiştir. (g ∘ f)({a}) kaçtır?",
          "The figure shows the graphs of f and g. What is (g ∘ f)({a})?",
          "Die Abbildung zeigt die Graphen von f und g. Wie groß ist (g ∘ f)({a})?"),
        S(["f({a}) = {fa}.", "g({fa}) = {x}."],
          ["f({a}) = {fa}.", "g({fa}) = {x}."],
          ["f({a}) = {fa}.", "g({fa}) = {x}."])),
      K({ ...GV, a: { min: 0, max: 6 }, fa: F("a"), x: F("fa"), d1: "fa", d2: "fa * fa", d3: "a", d4: F("fa") + " + 1" }, ["d2 != x"],
        T("Şekilde f fonksiyonunun grafiği verilmiştir. (f ∘ f)({a}) kaçtır?",
          "The figure shows the graph of f. What is (f ∘ f)({a})?",
          "Die Abbildung zeigt den Graphen von f. Wie groß ist (f ∘ f)({a})?"),
        S(["f({a}) = {fa}.", "f({fa}) = {x}."],
          ["f({a}) = {fa}.", "f({fa}) = {x}."],
          ["f({a}) = {fa}.", "f({fa}) = {x}."])),
      K({ u: { min: 0, max: 1 }, e1: { min: 1, max: 2 }, e2: { min: 1, max: 2 }, e3: { min: 1, max: 2 }, e4: { min: 1, max: 2 }, q0: "u", q1: "q0 + e1", q2: "q1 + e2", q3: "q2 + e3", q4: "q3 + e4", a: { min: 1, max: 4 }, c: "pick(a + 1, q0, q1, q2, q3, q4)", x: "a", d1: "c", d2: "a + 1", d3: "c - a + 5", d4: "a + 2" }, ["d3 != x"],
        T("Şekilde birebir ve örten f: [0, 4] → [{q0}, {q4}] fonksiyonunun grafiği verilmiştir. f⁻¹({c}) kaçtır?",
          "The figure shows the graph of the one-to-one and onto function f: [0, 4] → [{q0}, {q4}]. What is f⁻¹({c})?",
          "Die Abbildung zeigt den Graphen der bijektiven Funktion f: [0, 4] → [{q0}, {q4}]. Wie groß ist f⁻¹({c})?"),
        S(["f⁻¹({c}) = t ⇔ f(t) = {c}.", "Grafikte y = {c} değerini veren x = {x}."],
          ["f⁻¹({c}) = t ⇔ f(t) = {c}.", "On the graph, y = {c} occurs at x = {x}."],
          ["f⁻¹({c}) = t ⇔ f(t) = {c}.", "Im Graphen gehört y = {c} zu x = {x}."])),
      K({ ...GV, x: "if(f0 == g0, 1, 0) + if(f1 == g1, 1, 0) + if(f2 == g2, 1, 0) + if(f3 == g3, 1, 0) + if(f4 == g4, 1, 0) + if(f5 == g5, 1, 0) + if(f6 == g6, 1, 0)", d1: "x + 1", d2: "x + 2", d3: "x + 3", d4: "7" }, ["x >= 1", "x <= 3"],
        T("Şekildeki f ve g grafiklerine göre 0, 1, 2, ..., 6 sayılarından kaç tanesi için f(x) = g(x) olur?",
          "Using the graphs of f and g, for how many of the integers 0, 1, 2, ..., 6 is f(x) = g(x)?",
          "Für wie viele der ganzen Zahlen 0, 1, 2, ..., 6 gilt laut den Graphen von f und g f(x) = g(x)?"),
        S(["Her tam sayıda iki grafiğin değerini karşılaştırın.", "Eşit oldukları tam sayı sayısı {x}."],
          ["Compare the two graphs at each integer.", "They are equal at {x} of them."],
          ["Vergleiche die beiden Graphen an jeder ganzen Zahl.", "Gleich sind sie an {x} davon."])),
    ],
  });

  // ---------- 2) Boyama ----------
  add({
    id: "mat-10-boyama", topic: "mat-olasilik", grade: 10, level: 2,
    ...K({ k: { min: 3, max: 7 }, x: "k * (k - 1) * (k - 1)", d1: "k * k * k", d2: "k * (k - 1) * (k - 2)", d3: "3 * k", d4: "k * (k - 1)" }, []),
    text: T("Şekildeki A, B, C bölgeleri {k} farklı renk kullanılarak boyanacaktır. Ortak kenarı olan bölgeler farklı renkte olmak üzere kaç farklı boyama yapılabilir?",
      "The regions A, B, C are to be painted using {k} different colours. Regions sharing an edge must differ. In how many ways can this be done?",
      "Die Bereiche A, B, C sollen mit {k} verschiedenen Farben bemalt werden; Bereiche mit gemeinsamer Kante müssen verschieden sein. Auf wie viele Arten geht das?"),
    steps: S(["A: {k} seçenek; B, A'dan farklı: {=k-1}; C, B'den farklı (A ile aynı olabilir): {=k-1}.", "Çarpma ilkesi: {k} · {=k-1} · {=k-1} = {x}."],
      ["A: {k} choices; B differs from A: {=k-1}; C differs from B (may equal A): {=k-1}.", "Multiplication rule: {k} · {=k-1} · {=k-1} = {x}."],
      ["A: {k} Möglichkeiten; B anders als A: {=k-1}; C anders als B (darf wie A sein): {=k-1}.", "Multiplikationsprinzip: {k} · {=k-1} · {=k-1} = {x}."]),
    // Kurgular: üç şerit, dört şerit, üçü de komşu, merkez ve halka, 2 × 2 kare
    scenarios: [
      {},
      K({ k: { min: 3, max: 6 }, x: "k * (k - 1) * (k - 1) * (k - 1)", d1: "k * (k - 1) * (k - 2) * (k - 3)", d2: "pow(k, 4)", d3: "k * (k - 1) * (k - 1)", d4: "4 * k" }, ["d1 > 0"],
        T("Dört şeritten oluşan şekildeki bayrak {k} renk kullanılarak boyanacaktır. Yan yana şeritler farklı renkte olacaksa kaç farklı bayrak yapılabilir?",
          "The four-stripe flag is to be painted with {k} colours. Neighbouring stripes must differ. How many different flags are possible?",
          "Die Flagge aus vier Streifen soll mit {k} Farben bemalt werden; benachbarte Streifen müssen verschieden sein. Wie viele verschiedene Flaggen gibt es?"),
        S(["İlk şerit {k}, her sonraki şerit bir öncekinden farklı: {=k-1}.", "{k} · {=k-1}³ = {x}."],
          ["First stripe {k}, each next one differs from the previous: {=k-1}.", "{k} · {=k-1}³ = {x}."],
          ["Erster Streifen {k}, jeder weitere anders als der vorige: {=k-1}.", "{k} · {=k-1}³ = {x}."])),
      K({ k: { min: 3, max: 7 }, x: "k * (k - 1) * (k - 2)", d1: "k * (k - 1) * (k - 1)", d2: "k * k * k", d3: "(k - 1) * (k - 2)", d4: "3 * k" }, ["d3 != d4"],
        T("Şekildeki üçgen A, B, C bölgelerine ayrılmıştır; her iki bölgenin ortak kenarı vardır. {k} renkle, komşu bölgeler farklı renkte olmak üzere kaç farklı boyama yapılabilir?",
          "The triangle is split into regions A, B, C; every two of them share an edge. With {k} colours and neighbours different, how many colourings are there?",
          "Das Dreieck ist in die Bereiche A, B, C geteilt; je zwei haben eine gemeinsame Kante. Wie viele Färbungen gibt es mit {k} Farben, wenn Nachbarn verschieden sind?"),
        S(["Üç bölge birbirine komşu: hepsi farklı renkte olmalı.", "{k} · {=k-1} · {=k-2} = {x}."],
          ["All three regions touch each other: they must all differ.", "{k} · {=k-1} · {=k-2} = {x}."],
          ["Alle drei Bereiche grenzen aneinander: alle verschieden.", "{k} · {=k-1} · {=k-2} = {x}."])),
      K({ k: { min: 4, max: 7 }, x: "k * (k - 1) * (k - 2) * (k - 3)", d1: "k * (k - 1) * (k - 1) * (k - 1)", d2: "pow(k, 4)", d3: "(k - 1) * (k - 2) * (k - 3)", d4: "k * (k - 1) * (k - 2)" }, [],
        T("Şekildeki dairede ortadaki M bölgesi ve çevresindeki A, B, C halka parçaları {k} renkle boyanacaktır. Ortak kenarı olan bölgeler farklı renkte olacaksa kaç farklı boyama yapılabilir?",
          "The disc has a middle region M and ring parts A, B, C around it, to be painted with {k} colours. Regions sharing an edge must differ. How many colourings are there?",
          "Die Scheibe hat einen mittleren Bereich M und die Ringteile A, B, C; sie sollen mit {k} Farben bemalt werden, Bereiche mit gemeinsamer Kante verschieden. Wie viele Färbungen gibt es?"),
        S(["M: {k}. A, B, C hem M'ye hem birbirine komşu: kalan {=k-1} renkten {=k-1} · {=k-2} · {=k-3}.", "Toplam {k} · {=k-1} · {=k-2} · {=k-3} = {x}."],
          ["M: {k}. A, B, C touch M and each other: from the other {=k-1} colours, {=k-1} · {=k-2} · {=k-3}.", "Total {k} · {=k-1} · {=k-2} · {=k-3} = {x}."],
          ["M: {k}. A, B, C grenzen an M und aneinander: aus den übrigen {=k-1} Farben {=k-1} · {=k-2} · {=k-3}.", "Insgesamt {k} · {=k-1} · {=k-2} · {=k-3} = {x}."])),
      K({ k: { min: 3, max: 6 }, x: "pow(k - 1, 4) + (k - 1)", d1: "k * (k - 1) * (k - 1) * (k - 1)", d2: "pow(k - 1, 4)", d3: "k * (k - 1) * (k - 2) * (k - 3)", d4: "pow(k, 4)" }, ["d3 > 0"],
        T("Şekildeki 2 × 2 karelik zeminin A, B, C, D kareleri {k} renkle boyanacaktır. Ortak kenarı olan kareler farklı renkte olacaksa kaç farklı boyama yapılabilir? (Çaprazdaki kareler aynı renk olabilir.)",
          "The squares A, B, C, D of the 2 × 2 floor are to be painted with {k} colours. Squares sharing an edge must differ. How many colourings are there? (Diagonal squares may match.)",
          "Die Quadrate A, B, C, D des 2 × 2-Bodens sollen mit {k} Farben bemalt werden; Quadrate mit gemeinsamer Kante verschieden. Wie viele Färbungen gibt es? (Diagonale Quadrate dürfen gleich sein.)"),
        S(["A ile C aynı renkse: {k} · {=k-1} · {=k-1} = {=k*(k-1)*(k-1)}.", "A ile C farklıysa: {k} · {=k-1} · {=k-2} · {=k-2} = {=k*(k-1)*(k-2)*(k-2)}.", "Toplam {x}."],
          ["If A and C match: {k} · {=k-1} · {=k-1} = {=k*(k-1)*(k-1)}.", "If A and C differ: {k} · {=k-1} · {=k-2} · {=k-2} = {=k*(k-1)*(k-2)*(k-2)}.", "Total {x}."],
          ["A und C gleich: {k} · {=k-1} · {=k-1} = {=k*(k-1)*(k-1)}.", "A und C verschieden: {k} · {=k-1} · {=k-2} · {=k-2} = {=k*(k-1)*(k-2)*(k-2)}.", "Insgesamt {x}."])),
    ],
  });
})();
