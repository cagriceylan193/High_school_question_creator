// MATEMATİK · 9. sınıf (Maarif MAT.9.1 sayılar: üslü ve köklü gösterimle işlemler, eşlenik, gerçek sayı aralıkları
// ve küme işlemleri, sayı kümelerinin özellikleri), zor düzey: üslü denklem ve ifadeler, köklü ifadelerin
// sadeleştirilmesi ve karşılaştırılması, aralıklarla küme işlemleri ve tam sayı sayma (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-sayilar-zor-uc.js üslü ifadeleri büyük tamsayılarla, köklü
// ifadeleri kayan noktayla hesaplar, aralıklardaki tam sayıları tek tek dener.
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
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };
  const araliklar = (f, a, b, L, not) => {
    const s = f.svg(310, 70 + 30 * L.length + (not ? 18 : 0)), X = (v) => 25 + ((v - a) / (b - a)) * 260, Y = 40 + 30 * L.length;
    s.add(f.arrow(15, Y, 297, Y));
    const adim = Math.max(1, Math.ceil((b - a) / 8));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 4, X(v), Y + 4, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 18, f.n(v), { size: 10 })); }
    L.forEach(([p, q, ap, aq, ad], i) => {
      const y = 26 + 30 * i;
      s.add(f.line(X(p), y, X(q), y, "plot"), f.line(X(p), y, X(p), Y, "dash"), f.line(X(q), y, X(q), Y, "dash"));
      s.add(f.circle(X(p), y, 4, ap ? "obj" : "dot"), f.circle(X(q), y, 4, aq ? "obj" : "dot"));
      s.add(f.text(X(p) - 10, y + 4, ad, { size: 12, cls: "b", a: "end", halo: true }));
    });
    if (not) s.add(f.text(155, Y + 36, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-uslu-ifade-zor": [
      (v, f) => kutu(f, [v.a + "^(x + " + v.n + ") − " + v.a + "^x = " + (Math.pow(v.a, v.n) - 1) + " · " + v.a + "^" + v.k]),
      (v, f) => kutu(f, ["(3^" + v.a + " · 9^" + v.b + ") / 27^" + v.c, L(f, "tek bir 3 kuvveti olarak yazın", "write as a single power of 3", "als eine Potenz von 3 schreiben")]),
      (v, f) => kutu(f, ["2^x = " + v.m, "4^(x + 1) = ?"]),
      (v, f) => kutu(f, ["2^" + v.n + " + 2^" + v.n + " + … + 2^" + v.n + " = 2^x", L(f, v.c + " terim", v.c + " terms", v.c + " Summanden")]),
      (v, f) => kutu(f, ["3^x = " + v.m, "3^y = " + v.n, "3^(2x − y) = ?"]),
    ],
    "mat-9-koklu-ifade-zor": [
      (v, f) => kutu(f, ["√" + v.k * v.k * v.p + " + √" + v.j * v.j * v.p + " − √" + v.i * v.i * v.p + " = c√" + v.p]),
      (v, f) => kutu(f, ["√" + v.a + " < n < √" + v.b, L(f, "n tam sayı", "n is an integer", "n ganze Zahl")]),
      (v, f) => kutu(f, ["√(" + (v.p + v.q) + " + 2√" + v.p * v.q + ") = √a + √b", L(f, "a > b doğal sayılar", "a > b natural numbers", "a > b natürliche Zahlen")]),
      (v, f) => kutu(f, ["x = √" + v.m + " − √" + v.n, "y = √" + v.m + " + √" + v.n]),
      (v, f) => kutu(f, ["a = " + v.p + "√" + v.q, "b = " + v.r + "√" + v.s, "c = √" + v.t]),
    ],
    "mat-9-aralik-kume-zor": [
      (v, f) => araliklar(f, v.a - 1, v.d + 1, [[v.a, v.b, 0, 1, "A"], [v.c, v.d, 1, 0, "B"]]),
      (v, f) => kutu(f, [v.a + " ≤ x² ≤ " + v.b, L(f, "x tam sayı, x ∈ A", "x is an integer, x ∈ A", "x ganze Zahl, x ∈ A")]),
      (v, f) => araliklar(f, v.a - 1, v.b + 1, [[v.a, v.b, 1, 1, "x"]], v.m + "x + " + v.n),
      (v, f) => kutu(f, ["√1, √2, √3, …, √" + v.N]),
      (v, f) => araliklar(f, Math.min(v.a, v.c) - 1, Math.max(v.b, v.d) + 1, [[v.a, v.b, 0, 0, "x"], [v.c, v.d, 0, 0, "y"]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  const KK = "pick(iq, 2, 3, 5, 6, 7)";
  // ---------- 1) Üslü ifadeler ----------
  add({
    id: "mat-9-uslu-ifade-zor", topic: "mat-sayilar", level: 3,
    ...K({ ia: { min: 1, max: 2 }, a: "pick(ia, 2, 3)", n: { min: 1, max: 3 }, k: { min: 2, max: 8 }, C: "a ^ n - 1", x: "k", d1: "k + n", d2: "k - 1", d3: "k + 1", d4: "n" }, ["n != k"],
      T("Şekildeki üslü eşitliği sağlayan x gerçek sayısı kaçtır?",
        "Which real number x satisfies the exponential equation in the figure?",
        "Welche reelle Zahl x erfüllt die Exponentialgleichung der Abbildung?"),
      S(["{a}^x ortak çarpan parantezine alınır: {a}^x · ({a}^{n} − 1) = {C} · {a}^x.", "{C} · {a}^x = {C} · {a}^{k} olur.", "x = {x}."],
        ["Factor out {a}^x: {a}^x · ({a}^{n} − 1) = {C} · {a}^x.", "So {C} · {a}^x = {C} · {a}^{k}.", "x = {x}."],
        ["{a}^x ausklammern: {a}^x · ({a}^{n} − 1) = {C} · {a}^x.", "Also {C} · {a}^x = {C} · {a}^{k}.", "x = {x}."])),
    // Kurgular: ortak çarpanla üslü denklem, farklı tabanları 3'ün kuvvetine çevirme, 2^x verilince 4'ün kuvveti, eş terimlerin toplamında üs, iki eşitlikten bileşik kuvvet
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 5 }, c: { min: 1, max: 3 }, x: "a + 2 * b - 3 * c", d1: "a + b - c", d2: "a + 2 * b + 3 * c", d3: "a + 2 * b - c", d4: "a + 2 * b - 3 * c + 1" }, ["a + 2 * b - 3 * c >= 1"],
        T("Şekildeki ifade 3'ün tek bir kuvveti olarak yazılırsa üs kaç olur?",
          "If the expression in the figure is written as a single power of 3, what is the exponent?",
          "Wird der Ausdruck der Abbildung als eine Potenz von 3 geschrieben, wie groß ist der Exponent?"),
        S(["9 = 3², 27 = 3³.", "Pay 3^({a} + {=2*b}), payda 3^{=3*c}.", "Üs {a} + {=2*b} − {=3*c} = {x}."],
          ["9 = 3², 27 = 3³.", "The numerator is 3^({a} + {=2*b}) and the denominator 3^{=3*c}.", "Exponent {a} + {=2*b} − {=3*c} = {x}."],
          ["9 = 3², 27 = 3³.", "Zähler 3^({a} + {=2*b}), Nenner 3^{=3*c}.", "Exponent {a} + {=2*b} − {=3*c} = {x}."])),
      K({ m: { min: 3, max: 9 }, x: "4 * m * m", d1: "4 * m", d2: "m * m", d3: "2 * m * m", d4: "4 * m * m + 4" }, [],
        T("2^x = {m} olduğuna göre 4^(x + 1) ifadesinin değeri kaçtır?",
          "Given 2^x = {m}, what is the value of 4^(x + 1)?",
          "Es gilt 2^x = {m}. Welchen Wert hat 4^(x + 1)?"),
        S(["4^(x + 1) = 4 · 4^x = 4 · (2^x)².", "(2^x)² = {m}² = {=m*m}.", "Değer 4 · {=m*m} = {x}."],
          ["4^(x + 1) = 4 · 4^x = 4 · (2^x)².", "(2^x)² = {m}² = {=m*m}.", "Value 4 · {=m*m} = {x}."],
          ["4^(x + 1) = 4 · 4^x = 4 · (2^x)².", "(2^x)² = {m}² = {=m*m}.", "Wert 4 · {=m*m} = {x}."])),
      K({ ic: { min: 1, max: 4 }, c: "pick(ic, 2, 4, 8, 16)", lc: "pick(ic, 1, 2, 3, 4)", n: { min: 2, max: 12 }, x: "n + lc", d1: "n * c", d2: "n + c", d3: "n", d4: "n + lc + 1" }, [],
        T("Şekilde {c} tane 2^{n} terimi toplanmıştır. Toplam 2^x biçiminde yazılırsa x kaçtır?",
          "In the figure {c} terms 2^{n} are added. If the sum is written as 2^x, what is x?",
          "In der Abbildung werden {c} Summanden 2^{n} addiert. Schreibt man die Summe als 2^x, wie groß ist x?"),
        S(["Toplam {c} · 2^{n} olur.", "{c} = 2^{lc} olduğundan toplam 2^{lc} · 2^{n}.", "Üsler toplanır: x = {lc} + {n} = {x}."],
          ["The sum is {c} · 2^{n}.", "Since {c} = 2^{lc}, the sum is 2^{lc} · 2^{n}.", "Add the exponents: x = {lc} + {n} = {x}."],
          ["Die Summe ist {c} · 2^{n}.", "Wegen {c} = 2^{lc} ist die Summe 2^{lc} · 2^{n}.", "Exponenten addieren: x = {lc} + {n} = {x}."])),
      K({ n: { min: 2, max: 6 }, t: { min: 2, max: 4 }, m: "n * t", x: "n * t * t", d1: "m * m", d2: "m - n", d3: "2 * m - n", d4: "t * t" }, [],
        T("Şekildeki iki eşitliğe göre 3^(2x − y) sayısı kaçtır?",
          "Using the two equations in the figure, what is 3^(2x − y)?",
          "Wie groß ist 3^(2x − y) nach den beiden Gleichungen der Abbildung?"),
        S(["3^(2x − y) = (3^x)² / 3^y.", "= {m}² / {n} = {=m*m} / {n}.", "Değer {x}."],
          ["3^(2x − y) = (3^x)² / 3^y.", "= {m}² / {n} = {=m*m} / {n}.", "Value {x}."],
          ["3^(2x − y) = (3^x)² / 3^y.", "= {m}² / {n} = {=m*m} / {n}.", "Wert {x}."])),
    ],
  });

  // ---------- 2) Köklü ifadeler ----------
  add({
    id: "mat-9-koklu-ifade-zor", topic: "mat-sayilar", level: 3,
    ...K({ iq: { min: 1, max: 5 }, p: KK, k: { min: 2, max: 6 }, j: { min: 2, max: 6 }, i: { min: 2, max: 5 }, x: "k + j - i", d1: "k + j + i", d2: "k + j", d3: "k + j - i + 1", d4: "abs(k - j) + i" }, ["k != j", "i != k", "i != j", "k + j - i >= 1"],
      T("Şekildeki köklü eşitlikte c kaçtır?",
        "What is c in the radical equation in the figure?",
        "Wie groß ist c in der Wurzelgleichung der Abbildung?"),
      S(["√{=k*k*p} = {k}√{p}, √{=j*j*p} = {j}√{p}, √{=i*i*p} = {i}√{p}.", "Benzer köklü terimler toplanır: ({k} + {j} − {i})√{p}.", "c = {x}."],
        ["√{=k*k*p} = {k}√{p}, √{=j*j*p} = {j}√{p}, √{=i*i*p} = {i}√{p}.", "Combine like radicals: ({k} + {j} − {i})√{p}.", "c = {x}."],
        ["√{=k*k*p} = {k}√{p}, √{=j*j*p} = {j}√{p}, √{=i*i*p} = {i}√{p}.", "Gleichartige Wurzeln zusammenfassen: ({k} + {j} − {i})√{p}.", "c = {x}."])),
    // Kurgular: benzer köklü terimlerin katsayısı, iki kök arasındaki tam sayılar, iç içe kökü iki kökün toplamı yapma, eşlenik sayıların kareleri toplamı, köklü sayıları karşılaştırma
    scenarios: [
      {},
      K({ a: { min: 5, max: 60 }, w: { min: 20, max: 150 }, b: "a + w", x: "floor(b ^ 0.5) - floor(a ^ 0.5)", d1: "floor(b ^ 0.5) - floor(a ^ 0.5) + 1", d2: "floor(b ^ 0.5)", d3: "floor(b ^ 0.5) + floor(a ^ 0.5)", d4: "floor(b ^ 0.5) - floor(a ^ 0.5) - 1" }, ["floor(a ^ 0.5) ^ 2 != a", "floor(b ^ 0.5) ^ 2 != b", "floor(b ^ 0.5) - floor(a ^ 0.5) >= 2"],
        T("Şekildeki eşitsizliği sağlayan kaç tane n tam sayısı vardır?",
          "How many integers n satisfy the inequality in the figure?",
          "Wie viele ganze Zahlen n erfüllen die Ungleichung der Abbildung?"),
        S(["√{a} < n < √{b} ise n pozitiftir ve {a} < n² < {b}.", "Kareleri bu aralıkta olan sayılar {=floor(a^0.5)+1} ile {=floor(b^0.5)} arasındadır.", "{x} tam sayı vardır."],
          ["If √{a} < n < √{b}, n is positive and {a} < n² < {b}.", "The numbers whose squares lie there run from {=floor(a^0.5)+1} to {=floor(b^0.5)}.", "There are {x} integers."],
          ["Aus √{a} < n < √{b} folgt n > 0 und {a} < n² < {b}.", "Die passenden Zahlen reichen von {=floor(a^0.5)+1} bis {=floor(b^0.5)}.", "Es gibt {x} ganze Zahlen."])),
      K({ p: { min: 2, max: 9 }, q: { min: 1, max: 8 }, x: "p - q", d1: "p + q", d2: "p * q", d3: "p", d4: "p - q + 2" }, ["p > q"],
        T("Şekildeki eşitliği sağlayan a ve b doğal sayıları için a − b farkı kaçtır?",
          "For the natural numbers a and b satisfying the equation in the figure, what is a − b?",
          "Wie groß ist a − b für die natürlichen Zahlen a und b, die die Gleichung der Abbildung erfüllen?"),
        S(["(√a + √b)² = a + b + 2√(ab).", "a + b = {=p+q} ve ab = {=p*q} olduğundan a = {p}, b = {q}.", "a − b = {x}."],
          ["(√a + √b)² = a + b + 2√(ab).", "a + b = {=p+q} and ab = {=p*q}, so a = {p}, b = {q}.", "a − b = {x}."],
          ["(√a + √b)² = a + b + 2√(ab).", "a + b = {=p+q} und ab = {=p*q}, also a = {p}, b = {q}.", "a − b = {x}."])),
      K({ m: { min: 2, max: 20 }, n: { min: 1, max: 19 }, x: "2 * (m + n)", d1: "m + n", d2: "4 * m", d3: "2 * (m + n) + 2", d4: "m * n" }, ["m > n"],
        T("Şekilde verilen x ve y sayıları için x² + y² toplamı kaçtır?",
          "For the numbers x and y given in the figure, what is x² + y²?",
          "Wie groß ist x² + y² für die Zahlen x und y der Abbildung?"),
        S(["x² = {m} + {n} − 2√{=m*n}, y² = {m} + {n} + 2√{=m*n}.", "Köklü terimler birbirini götürür.", "x² + y² = 2 · {=m+n} = {x}."],
          ["x² = {m} + {n} − 2√{=m*n}, y² = {m} + {n} + 2√{=m*n}.", "The radical terms cancel.", "x² + y² = 2 · {=m+n} = {x}."],
          ["x² = {m} + {n} − 2√{=m*n}, y² = {m} + {n} + 2√{=m*n}.", "Die Wurzelterme heben sich auf.", "x² + y² = 2 · {=m+n} = {x}."])),
      K({ p: { min: 2, max: 5 }, iq: { min: 1, max: 5 }, q: KK, r: { min: 2, max: 5 }, is: { min: 1, max: 5 }, s: "pick(is, 2, 3, 5, 6, 7)", t: { min: 10, max: 80 }, A: "p * p * q", B: "r * r * s", x: "max(A, B, t)", d1: "min(A, B, t)", d2: "A + B + t - max(A, B, t) - min(A, B, t)", d3: "max(A, B, t) + 1", d4: "p + r" }, ["A != B", "A != t", "B != t", "floor(t ^ 0.5) ^ 2 != t"],
        T("Şekildeki üç sayıdan en büyüğünün karesi kaçtır?",
          "What is the square of the largest of the three numbers in the figure?",
          "Wie groß ist das Quadrat der größten der drei Zahlen der Abbildung?"),
        S(["a² = {A}, b² = {B}, c² = {t}.", "Pozitif sayılarda karesi büyük olan sayı daha büyüktür.", "En büyüğün karesi {x}."],
          ["a² = {A}, b² = {B}, c² = {t}.", "For positive numbers, the one with the larger square is larger.", "The square of the largest is {x}."],
          ["a² = {A}, b² = {B}, c² = {t}.", "Bei positiven Zahlen ist die mit dem größeren Quadrat größer.", "Das Quadrat der größten ist {x}."])),
    ],
  });

  // ---------- 3) Aralıklar ve sayı kümeleri ----------
  add({
    id: "mat-9-aralik-kume-zor", topic: "mat-sayilar", level: 3,
    ...K({ a: { min: 1, max: 5 }, u: { min: 1, max: 5 }, c: "a + u", v: { min: 2, max: 5 }, b: "c + v", w: { min: 1, max: 5 }, d: "b + w", x: "u + w + 2", d1: "u + w", d2: "d - a + 1", d3: "u + w + 1", d4: "u + w + 3" }, [],
      T("A = [{a}, {b}) ve B = ({c}, {d}] aralıkları sayı doğrusunda gösterilmiştir. (A ∪ B) ∖ (A ∩ B) kümesinde kaç tam sayı vardır?",
        "The intervals A = [{a}, {b}) and B = ({c}, {d}] are shown on the number line. How many integers are in (A ∪ B) ∖ (A ∩ B)?",
        "Die Intervalle A = [{a}, {b}) und B = ({c}, {d}] sind auf der Zahlengeraden dargestellt. Wie viele ganze Zahlen liegen in (A ∪ B) ∖ (A ∩ B)?"),
      S(["A ∩ B = ({c}, {b}); bu aralıkta A ve B ortaktır.", "İstenen küme [{a}, {c}] ∪ [{b}, {d}] olur.", "Tam sayılar {=c-a+1} + {=d-b+1} = {x}."],
        ["A ∩ B = ({c}, {b}); A and B overlap there.", "The set asked for is [{a}, {c}] ∪ [{b}, {d}].", "Integers {=c-a+1} + {=d-b+1} = {x}."],
        ["A ∩ B = ({c}, {b}); dort überlappen A und B.", "Gesucht ist [{a}, {c}] ∪ [{b}, {d}].", "Ganze Zahlen {=c-a+1} + {=d-b+1} = {x}."])),
    // Kurgular: iki aralığın simetrik farkındaki tam sayılar, karesi aralıkta olan tam sayılar, doğrusal ifadenin aldığı tam sayı değerleri, irrasyonel kareköklerin sayısı, iki aralıktan farkın değer aralığı
    scenarios: [
      {},
      K({ a: { min: 2, max: 20 }, w: { min: 5, max: 60 }, b: "a + w", x: "2 * (floor(b ^ 0.5) - floor(a ^ 0.5))", d1: "floor(b ^ 0.5) - floor(a ^ 0.5)", d2: "2 * (floor(b ^ 0.5) - floor(a ^ 0.5)) + 1", d3: "2 * (floor(b ^ 0.5) - floor(a ^ 0.5)) + 2", d4: "2 * floor(b ^ 0.5)" }, ["floor(a ^ 0.5) ^ 2 != a", "floor(b ^ 0.5) ^ 2 != b", "floor(b ^ 0.5) - floor(a ^ 0.5) >= 1"],
        T("Şekildeki koşulu sağlayan tam sayılardan oluşan A kümesi kaç elemanlıdır?",
          "The set A consists of the integers satisfying the condition in the figure. How many elements does it have?",
          "Die Menge A besteht aus den ganzen Zahlen, die die Bedingung der Abbildung erfüllen. Wie viele Elemente hat sie?"),
        S(["{a} ≤ x² ≤ {b} için |x| değeri {=floor(a^0.5)+1} ile {=floor(b^0.5)} arasında olmalıdır.", "Bu aralıkta {=floor(b^0.5)-floor(a^0.5)} pozitif tam sayı vardır; her birinin negatifi de A kümesindedir.", "s(A) = {x}."],
          ["For {a} ≤ x² ≤ {b}, |x| must lie between {=floor(a^0.5)+1} and {=floor(b^0.5)}.", "There are {=floor(b^0.5)-floor(a^0.5)} positive integers there, and each negative partner is in A too.", "n(A) = {x}."],
          ["Für {a} ≤ x² ≤ {b} muss |x| zwischen {=floor(a^0.5)+1} und {=floor(b^0.5)} liegen.", "Dort liegen {=floor(b^0.5)-floor(a^0.5)} positive ganze Zahlen, und ihre Gegenzahlen gehören auch zu A.", "|A| = {x}."])),
      K({ m: { min: 2, max: 5 }, n: { min: 1, max: 9 }, a: { min: 1, max: 6 }, g: { min: 2, max: 6 }, b: "a + g", x: "m * g - 1", d1: "m * g + 1", d2: "m * g", d3: "g - 1", d4: "m * g - 2" }, [],
        T("x ∈ ({a}, {b}) olmak üzere {m}x + {n} ifadesi kaç farklı tam sayı değeri alabilir?",
          "For x ∈ ({a}, {b}), how many different integer values can {m}x + {n} take?",
          "Für x ∈ ({a}, {b}): Wie viele verschiedene ganzzahlige Werte kann {m}x + {n} annehmen?"),
        S(["{a} < x < {b} ⇒ {=m*a+n} < {m}x + {n} < {=m*b+n}.", "Açık aralıkta uç noktalar sayılmaz; x gerçek sayı olduğundan aradaki her tam sayı elde edilir.", "{=m*a+n+1} ile {=m*b+n-1} arasında {x} tam sayı vardır."],
          ["{a} < x < {b} ⇒ {=m*a+n} < {m}x + {n} < {=m*b+n}.", "The endpoints of an open interval are not counted; since x is real, every integer in between is reached.", "From {=m*a+n+1} to {=m*b+n-1} there are {x} integers."],
          ["{a} < x < {b} ⇒ {=m*a+n} < {m}x + {n} < {=m*b+n}.", "Die Randpunkte des offenen Intervalls zählen nicht; da x reell ist, wird jede ganze Zahl dazwischen erreicht.", "Von {=m*a+n+1} bis {=m*b+n-1} gibt es {x} ganze Zahlen."])),
      K({ N: { min: 20, max: 200 }, x: "N - floor(N ^ 0.5)", d1: "floor(N ^ 0.5)", d2: "N - floor(N ^ 0.5) - 1", d3: "N", d4: "N - 2 * floor(N ^ 0.5)" }, [],
        T("1'den {N} sayısına kadar olan doğal sayıların karekökleri şekildeki gibi yazılıyor. Bunlardan kaç tanesi irrasyoneldir?",
          "The square roots of the natural numbers from 1 to {N} are written as in the figure. How many of them are irrational?",
          "Die Quadratwurzeln der natürlichen Zahlen von 1 bis {N} werden wie in der Abbildung notiert. Wie viele davon sind irrational?"),
        S(["Bir doğal sayının karekökü, sayı tam kare değilse irrasyoneldir.", "1 ile {N} arasında {=floor(N^0.5)} tam kare vardır: 1², 2², …, {=floor(N^0.5)}².", "İrrasyonel olanlar {N} − {=floor(N^0.5)} = {x}."],
          ["The square root of a natural number is irrational unless the number is a perfect square.", "There are {=floor(N^0.5)} perfect squares from 1 to {N}: 1², 2², …, {=floor(N^0.5)}².", "Irrational ones: {N} − {=floor(N^0.5)} = {x}."],
          ["Die Wurzel einer natürlichen Zahl ist irrational, außer die Zahl ist eine Quadratzahl.", "Von 1 bis {N} gibt es {=floor(N^0.5)} Quadratzahlen: 1², 2², …, {=floor(N^0.5)}².", "Irrational sind {N} − {=floor(N^0.5)} = {x}."])),
      K({ a: { min: 1, max: 6 }, g1: { min: 2, max: 6 }, b: "a + g1", c: { min: 1, max: 6 }, g2: { min: 2, max: 6 }, d: "c + g2", x: "g1 + g2", d1: "g1 * g2", d2: "g1 + g2 + 1", d3: "b + d", d4: "abs(g1 - g2) + 1" }, [],
        T("x ∈ [{a}, {b}] ve y ∈ [{c}, {d}] olduğuna göre x − y ifadesinin en büyük değeri ile en küçük değerinin farkı kaçtır?",
          "Given x ∈ [{a}, {b}] and y ∈ [{c}, {d}], what is the difference between the largest and the smallest value of x − y?",
          "Es gilt x ∈ [{a}, {b}] und y ∈ [{c}, {d}]. Wie groß ist die Differenz zwischen dem größten und dem kleinsten Wert von x − y?"),
        S(["x − y en büyük: x = {b}, y = {c}; en küçük: x = {a}, y = {d}.", "Fark ({b} − {c}) − ({a} − {d}) = ({b} − {a}) + ({d} − {c}).", "Fark {x}."],
          ["x − y is largest for x = {b}, y = {c} and smallest for x = {a}, y = {d}.", "Difference ({b} − {c}) − ({a} − {d}) = ({b} − {a}) + ({d} − {c}).", "Difference {x}."],
          ["x − y ist am größten für x = {b}, y = {c} und am kleinsten für x = {a}, y = {d}.", "Differenz ({b} − {c}) − ({a} − {d}) = ({b} − {a}) + ({d} − {c}).", "Differenz {x}."])),
    ],
  });
})();
