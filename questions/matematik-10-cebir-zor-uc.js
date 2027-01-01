// MATEMATİK · 10. sınıf (Maarif MAT.10.4 nicelikler ve değişimler: karesel, karekök ve rasyonel fonksiyonlarla
// denklem ve eşitsizlikler, bu fonksiyonların tersi; kök-katsayı ve diskriminant yok), zor düzey: parabol, doğru ve
// karekök eğrilerinin kesişimi, özdeşliklerle sistem, rasyonel eşitsizliklerin tam sayı çözümleri, rasyonel ve karesel
// fonksiyonların tersi (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-cebir-zor-uc.js kesişimleri aday değerleri tarayarak bulur,
// sistemleri sağlayan sayıları tek tek dener, eşitsizliklerde her tam sayıyı yerine koyar ve tersleri ileri yönde arar.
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
  const isaretT = (f, K, satir, not) => {
    const n = K.length, x0 = Math.max(90, 24 + 6.6 * Math.max(...satir.map((r) => String(r[0]).length))), w = (290 - x0) / (n + 1), h = 30, s = f.svg(310, 20 + h * (satir.length + 1) + (not ? 24 : 6));
    s.add(f.rect(10, 10, 280, h * (satir.length + 1), "liq"), f.line(x0, 10, x0, 10 + h * (satir.length + 1), "thin"), f.line(10, 10 + h, 290, 10 + h, "thin"), f.text((10 + x0) / 2, 30, "x", { size: 12, cls: "b" }));
    K.forEach((k, i) => { const x = x0 + w * (i + 1); s.add(f.text(x, 30, String(k), { size: 12, cls: "b" }), f.line(x, 10 + h, x, 10 + h * (satir.length + 1), "dash")); });
    satir.forEach(([ad, Z], j) => { const y = 10 + h * (j + 1); s.add(f.text((10 + x0) / 2, y + 20, ad, { size: 11 })); Z.forEach((z, i) => s.add(f.text(x0 + w * i + w / 2, y + 20, z, { size: 13, cls: "b" }))); });
    if (not) s.add(f.text(155, 20 + h * (satir.length + 1) + 12, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-kesisim-sistem-zor": [
      (v, f) => grafik(f, [[(x) => x * x + v.b * x + v.c, v.r1 - 2.5, v.r2 + 2.5], [(x) => v.m * x + v.n, v.r1 - 2.5, v.r2 + 2.5]], { x: [Math.min(v.r1 - 2.5, -1), v.r2 + 2.5], y: [Math.min(-3, v.m * v.r1 + v.n - 4), Math.max(v.m * v.r2 + v.n + 4, 6)], nokta: [[v.r1, v.m * v.r1 + v.n, ""], [v.r2, v.m * v.r2 + v.n, ""]], not: L(f, "parabol ve doğru", "parabola and line", "Parabel und Gerade") }),
      (v, f) => kutu(f, ["x + y = " + v.s, "x · y = " + v.p]),
      (v, f) => grafik(f, [[(x) => Math.sqrt(x), 0, v.u * v.u + 4], [(x) => x - v.u * v.u + v.u, v.u * v.u - v.u - 1, v.u * v.u + 4]], { x: [-1, v.u * v.u + 4], y: [-1.5, v.u + 2.5], nokta: [[v.u * v.u, v.u, ""]], not: "y = √x, y = x − " + (v.u * v.u - v.u) }),
      (v, f) => kutu(f, ["x² + y² = " + (v.x0 * v.x0 + v.y0 * v.y0), "x + y = " + (v.x0 + v.y0)]),
      (v, f) => grafik(f, [[(x) => x * x + v.p * x + v.q, v.r1 - 2, v.r2 + 2], [(x) => -x * x + v.rr * x + v.ss, v.r1 - 2, v.r2 + 2]], { x: [Math.min(v.r1 - 2, -1), v.r2 + 2], y: [Math.min(v.y1, v.y2, 0) - 6, Math.max(v.y1, v.y2, 0) + 6], nokta: [[v.r1, v.y1, ""], [v.r2, v.y2, ""]], not: L(f, "iki parabol", "two parabolas", "zwei Parabeln") }),
    ],
    "mat-10-rasyonel-esitsizlik-zor": [
      (v, f) => isaretT(f, ["−" + v.p, v.p, v.q], [["x² − " + v.p * v.p, ["+", "−", "+", "+"]], ["x − " + v.q, ["−", "−", "−", "+"]]], "−" + v.N + " ≤ x ≤ " + v.N),
      (v, f) => isaretT(f, [v.b, v.a], [["x − " + v.a, ["−", "−", "+"]], ["(x − " + v.b + ")²", ["+", "+", "+"]]], L(f, "x = " + v.b + " tanımsız", "not defined at x = " + v.b, "bei x = " + v.b + " nicht definiert")),
      (v, f) => kutu(f, ["1 / (x − " + v.a + ") > 1 / (x " + (v.b < 0 ? "+ " + -v.b : "− " + v.b) + ")", "−" + v.N + " ≤ x ≤ " + v.N]),
      (v, f) => grafik(f, [[(x) => x + (v.p * v.q) / x, 0.4, v.q + 4]], { x: [-1, v.q + 4], y: [-1, v.p + v.q + 6], yatay: [[v.p + v.q, "y = " + (v.p + v.q)]], not: "y = x + " + v.p * v.q + " / x" }),
      (v, f) => isaretT(f, ["−" + v.b, 0, v.a, v.b], [["x", ["−", "−", "+", "+", "+"]], ["x − " + v.a, ["−", "−", "−", "+", "+"]], ["x − " + v.b, ["−", "−", "−", "−", "+"]], ["x + " + v.b, ["−", "+", "+", "+", "+"]]]),
    ],
    "mat-10-ters-rasyonel-zor": [
      (v, f) => kutu(f, ["f(x) = (" + v.a + "x " + (v.b < 0 ? "− " + -v.b : "+ " + v.b) + ") / (x − " + v.c + ")", "x ≠ " + v.c]),
      (v, f) => grafik(f, [[(x) => (x >= v.p ? x * x - 2 * v.p * x + v.q : NaN), v.p, v.p + v.u + 2]], { x: [Math.min(-1, v.p - 1), v.p + v.u + 2], y: [Math.min(v.q - v.p * v.p, 0) - 2, v.q - v.p * v.p + (v.u + 2) * (v.u + 2) + 2], not: "f(x) = x² − " + 2 * v.p + "x " + (v.q < 0 ? "− " + -v.q : "+ " + v.q) + ", x ≥ " + v.p }),
      (v, f) => kutu(f, ["f(x) = √(" + v.a + "x " + (v.b < 0 ? "− " + -v.b : "+ " + v.b) + ") − " + v.c]),
      (v, f) => kutu(f, ["f(x) = " + v.m + "x " + (v.n < 0 ? "− " + -v.n : "+ " + v.n), "g(x) = x² + " + v.c]),
      (v, f) => kutu(f, ["f(x) = (mx + " + v.p + ") / (" + v.q + "x − " + v.r + ")", "f = f⁻¹"]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const IS = (n) => "{if:" + n + " < 0|− {=-" + n + "}|+ {" + n + "}}";
  // ---------- 1) Kesişim ve sistemler ----------
  add({
    id: "mat-10-kesisim-sistem-zor", topic: "mat-cebir", level: 3,
    ...K({ r1: { min: 1, max: 5 }, g: { min: 1, max: 6 }, r2: "r1 + g", m: { min: 1, max: 4 }, n: { min: 1, max: 8 }, b: "m - r1 - r2", c: "n + r1 * r2", x: "m * r2 + n", d1: "m * r1 + n", d2: "r2", d3: "r2 * r2", d4: "m * r2 + n + m" }, ["b != 0", "b != 1", "b != -1"],
      T("y = x² " + IS("b") + "x + {c} parabolü ile y = {m}x + {n} doğrusu iki noktada kesişiyor (şekil). Bu noktalardan apsisi büyük olanın ordinatı kaçtır?",
        "The parabola y = x² " + IS("b") + "x + {c} and the line y = {m}x + {n} meet at two points (figure). What is the y-coordinate of the point with the larger x-coordinate?",
        "Die Parabel y = x² " + IS("b") + "x + {c} und die Gerade y = {m}x + {n} schneiden sich in zwei Punkten (Abbildung). Welche y-Koordinate hat der Punkt mit der größeren x-Koordinate?"),
      S(["Eşitlenir: x² " + IS("b") + "x + {c} = {m}x + {n}, yani x² − {=r1+r2}x + {=r1*r2} = 0.", "(x − {r1})(x − {r2}) = 0; büyük apsis {r2}.", "Ordinat {m} · {r2} + {n} = {x}."],
        ["Set equal: x² " + IS("b") + "x + {c} = {m}x + {n}, i.e. x² − {=r1+r2}x + {=r1*r2} = 0.", "(x − {r1})(x − {r2}) = 0; the larger x is {r2}.", "y = {m} · {r2} + {n} = {x}."],
        ["Gleichsetzen: x² " + IS("b") + "x + {c} = {m}x + {n}, also x² − {=r1+r2}x + {=r1*r2} = 0.", "(x − {r1})(x − {r2}) = 0; größere x-Koordinate {r2}.", "y = {m} · {r2} + {n} = {x}."])),
    // Kurgular: parabol ile doğrunun kesişiminde ordinat, toplam ve çarpımdan küpler toplamı, karekök eğrisi ile doğrunun kesişimi, kareler toplamı ve toplamdan çarpım, iki parabolün kesişim ordinatlarının toplamı
    scenarios: [
      {},
      K({ s: { min: 3, max: 9 }, p: { min: 1, max: 20 }, x: "s * s * s - 3 * p * s", d1: "s * s * s - p * s", d2: "s * (s * s - 2 * p)", d3: "s * s * s - 3 * p", d4: "s * s * s - 3 * p * s + s" }, ["s * s >= 4 * p"],
        T("x ve y gerçek sayıları için şekildeki eşitlikler veriliyor. x³ + y³ kaçtır?",
          "The equations in the figure hold for real numbers x and y. What is x³ + y³?",
          "Für reelle Zahlen x und y gelten die Gleichungen der Abbildung. Wie groß ist x³ + y³?"),
        S(["(x + y)³ = x³ + y³ + 3xy(x + y).", "{=s*s*s} = x³ + y³ + 3 · {p} · {s}.", "x³ + y³ = {=s*s*s} − {=3*p*s} = {x}."],
          ["(x + y)³ = x³ + y³ + 3xy(x + y).", "{=s*s*s} = x³ + y³ + 3 · {p} · {s}.", "x³ + y³ = {=s*s*s} − {=3*p*s} = {x}."],
          ["(x + y)³ = x³ + y³ + 3xy(x + y).", "{=s*s*s} = x³ + y³ + 3 · {p} · {s}.", "x³ + y³ = {=s*s*s} − {=3*p*s} = {x}."])),
      K({ u: { min: 2, max: 9 }, k: "u * u - u", x: "u * u", d1: "u", d2: "(u - 1) * (u - 1)", d3: "u * u - u", d4: "u * u + u" }, [],
        T("y = √x eğrisi ile y = x − {k} doğrusunun kesim noktasının apsisi kaçtır? (şekil)",
          "What is the x-coordinate of the point where the curve y = √x meets the line y = x − {k}? (figure)",
          "Welche x-Koordinate hat der Schnittpunkt der Kurve y = √x mit der Geraden y = x − {k}? (Abbildung)"),
        S(["t = √x (t ≥ 0) yazılırsa t = t² − {k}, yani t² − t − {k} = 0.", "(t − {u})(t + {=u-1}) = 0; t ≥ 0 olduğundan t = {u}.", "x = t² = {x}."],
          ["With t = √x (t ≥ 0): t = t² − {k}, i.e. t² − t − {k} = 0.", "(t − {u})(t + {=u-1}) = 0; since t ≥ 0, t = {u}.", "x = t² = {x}."],
          ["Mit t = √x (t ≥ 0): t = t² − {k}, also t² − t − {k} = 0.", "(t − {u})(t + {=u-1}) = 0; wegen t ≥ 0 ist t = {u}.", "x = t² = {x}."])),
      K({ x0: { min: 1, max: 9 }, y0: { min: 1, max: 9 }, A: "x0 * x0 + y0 * y0", s: "x0 + y0", x: "x0 * y0", d1: "s * s - A", d2: "A - s", d3: "x0 * y0 + 1", d4: "s * s" }, ["x0 != y0"],
        T("x ve y gerçek sayıları şekildeki iki eşitliği sağlıyor. x · y çarpımı kaçtır?",
          "Real numbers x and y satisfy the two equations in the figure. What is x · y?",
          "Reelle Zahlen x und y erfüllen die beiden Gleichungen der Abbildung. Wie groß ist x · y?"),
        S(["(x + y)² = x² + y² + 2xy.", "{=s*s} = {A} + 2xy.", "xy = ({=s*s} − {A}) / 2 = {x}."],
          ["(x + y)² = x² + y² + 2xy.", "{=s*s} = {A} + 2xy.", "xy = ({=s*s} − {A}) / 2 = {x}."],
          ["(x + y)² = x² + y² + 2xy.", "{=s*s} = {A} + 2xy.", "xy = ({=s*s} − {A}) / 2 = {x}."])),
      K({ r1: { min: 1, max: 4 }, g: { min: 1, max: 5 }, r2: "r1 + g", p: { min: -4, max: 4 }, q: { min: 1, max: 9 }, rr: "p + 2 * (r1 + r2)", ss: "q - 2 * r1 * r2", y1: "r1 * r1 + p * r1 + q", y2: "r2 * r2 + p * r2 + q", x: "y1 + y2", d1: "y2", d2: "y1 + y2 + 2", d3: "y2 - y1", d4: "r1 + r2" }, ["p != 0", "p != 1", "p != -1", "rr != 0", "rr != 1", "rr != -1", "ss != 0", "y1 > 0"],
        T("y = x² " + IS("p") + "x + {q} ve y = −x² " + IS("rr") + "x " + IS("ss") + " parabolleri iki noktada kesişiyor (şekil). Bu noktaların ordinatları toplamı kaçtır?",
          "The parabolas y = x² " + IS("p") + "x + {q} and y = −x² " + IS("rr") + "x " + IS("ss") + " meet at two points (figure). What is the sum of the y-coordinates of these points?",
          "Die Parabeln y = x² " + IS("p") + "x + {q} und y = −x² " + IS("rr") + "x " + IS("ss") + " schneiden sich in zwei Punkten (Abbildung). Wie groß ist die Summe der y-Koordinaten?"),
        S(["Eşitlenir ve düzenlenir: 2x² − {=2*(r1+r2)}x + {=2*r1*r2} = 0, yani (x − {r1})(x − {r2}) = 0.", "Ordinatlar: x = {r1} için {y1}, x = {r2} için {y2}.", "Toplam {y1} + {y2} = {x}."],
          ["Set equal and simplify: 2x² − {=2*(r1+r2)}x + {=2*r1*r2} = 0, i.e. (x − {r1})(x − {r2}) = 0.", "y-values: {y1} at x = {r1}, {y2} at x = {r2}.", "Sum {y1} + {y2} = {x}."],
          ["Gleichsetzen: 2x² − {=2*(r1+r2)}x + {=2*r1*r2} = 0, also (x − {r1})(x − {r2}) = 0.", "y-Werte: {y1} bei x = {r1}, {y2} bei x = {r2}.", "Summe {y1} + {y2} = {x}."])),
    ],
  });

  // ---------- 2) Rasyonel eşitsizlikler ----------
  add({
    id: "mat-10-rasyonel-esitsizlik-zor", topic: "mat-cebir", level: 3,
    ...K({ p: { min: 1, max: 5 }, g: { min: 1, max: 6 }, q: "p + g", N: { min: 8, max: 20 }, x: "2 * p + 1 + N - q", d1: "2 * p + 1", d2: "N - q", d3: "2 * p + 2 + N - q", d4: "2 * N + 1 - (2 * p + 1 + N - q)" }, ["N > q"],
      T("(x² − {=p*p}) / (x − {q}) kesri sıfır ya da pozitif olacak biçimde, −{N} ile {N} arasından (uçlar dahil) kaç tam sayı seçilebilir? Kesrin çarpanlarının işaretleri şekildedir.",
        "How many integers from −{N} to {N} (inclusive) make the fraction (x² − {=p*p}) / (x − {q}) zero or positive? The signs of its factors are in the figure.",
        "Wie viele ganze Zahlen von −{N} bis {N} (einschließlich) machen den Bruch (x² − {=p*p}) / (x − {q}) null oder positiv? Die Vorzeichen der Faktoren stehen in der Abbildung."),
      S(["Kritik noktalar −{p}, {p} ve {q}; x = {q} tanımsızdır.", "Çözüm: −{p} ≤ x ≤ {p} ya da x > {q}.", "Tam sayılar: {=2*p+1} + {=N-q} = {x}."],
        ["Critical points −{p}, {p} and {q}; x = {q} is excluded.", "Solution: −{p} ≤ x ≤ {p} or x > {q}.", "Integers: {=2*p+1} + {=N-q} = {x}."],
        ["Kritische Stellen −{p}, {p} und {q}; x = {q} ist ausgeschlossen.", "Lösung: −{p} ≤ x ≤ {p} oder x > {q}.", "Ganze Zahlen: {=2*p+1} + {=N-q} = {x}."])),
    // Kurgular: çift kökü ve kutbu olan kesrin aralıktaki çözümleri, kare paydalı kesirde pozitif çözümlerin toplamı, iki ters kesrin karşılaştırılması, x + k/x eşitsizliği, dört kritik noktalı kesir
    scenarios: [
      {},
      K({ a: { min: 4, max: 15 }, b: { min: 1, max: 12 }, x: "a * (a + 1) / 2 - b", d1: "a * (a + 1) / 2", d2: "a * (a + 1) / 2 - b - a", d3: "a * (a - 1) / 2", d4: "a * (a + 1) / 2 - b + 1" }, ["b < a"],
        T("(x − {a}) / (x − {b})² ≤ 0 eşitsizliğini sağlayan pozitif tam sayıların toplamı kaçtır? (şekil)",
          "What is the sum of the positive integers satisfying (x − {a}) / (x − {b})² ≤ 0? (figure)",
          "Wie groß ist die Summe der positiven ganzen Zahlen mit (x − {a}) / (x − {b})² ≤ 0? (Abbildung)"),
        S(["Payda her yerde pozitiftir, yalnız x = {b} için tanımsızdır.", "x − {a} ≤ 0 olmalı: x ≤ {a} ve x ≠ {b}.", "1 + 2 + … + {a} = {=a*(a+1)/2}; {b} çıkarılınca toplam {x}."],
          ["The denominator is positive everywhere, not defined only at x = {b}.", "We need x − {a} ≤ 0: x ≤ {a} and x ≠ {b}.", "1 + 2 + … + {a} = {=a*(a+1)/2}; removing {b} leaves {x}."],
          ["Der Nenner ist überall positiv, nur bei x = {b} nicht definiert.", "Nötig ist x − {a} ≤ 0: x ≤ {a} und x ≠ {b}.", "1 + 2 + … + {a} = {=a*(a+1)/2}; ohne {b} bleibt {x}."])),
      K({ a: { min: 2, max: 9 }, b: { min: -6, max: 8 }, N: { min: 10, max: 20 }, x: "2 * N + b - a", d1: "2 * N + 1 - (2 * N + b - a)", d2: "a - b - 1", d3: "2 * N + b - a + 2", d4: "2 * N - (2 * N + b - a)" }, ["b < a", "b > -N", "b != 0"],
        T("−{N} ≤ x ≤ {N} aralığındaki tam sayılardan kaçı şekildeki 1 / (x − {a}) > 1 / (x " + "{if:b < 0|+ {=-b}|− {b}}" + ") eşitsizliğini sağlar?",
          "How many integers with −{N} ≤ x ≤ {N} satisfy the inequality 1 / (x − {a}) > 1 / (x " + "{if:b < 0|+ {=-b}|− {b}}" + ") in the figure?",
          "Wie viele ganze Zahlen mit −{N} ≤ x ≤ {N} erfüllen die Ungleichung 1 / (x − {a}) > 1 / (x " + "{if:b < 0|+ {=-b}|− {b}}" + ") der Abbildung?"),
        S(["Bir tarafa toplanır: 1 / (x − {a}) − 1 / (x " + "{if:b < 0|+ {=-b}|− {b}}" + ") = {=a-b} / ((x − {a})(x " + "{if:b < 0|+ {=-b}|− {b}}" + ")) > 0.", "Pay pozitif olduğundan (x − {a})(x " + "{if:b < 0|+ {=-b}|− {b}}" + ") > 0: x < {b} ya da x > {a}.", "Tam sayılar: {=N+b} + {=N-a} = {x}."],
          ["Bring to one side: 1 / (x − {a}) − 1 / (x " + "{if:b < 0|+ {=-b}|− {b}}" + ") = {=a-b} / ((x − {a})(x " + "{if:b < 0|+ {=-b}|− {b}}" + ")) > 0.", "The numerator is positive, so (x − {a})(x " + "{if:b < 0|+ {=-b}|− {b}}" + ") > 0: x < {b} or x > {a}.", "Integers: {=N+b} + {=N-a} = {x}."],
          ["Auf eine Seite: 1 / (x − {a}) − 1 / (x " + "{if:b < 0|+ {=-b}|− {b}}" + ") = {=a-b} / ((x − {a})(x " + "{if:b < 0|+ {=-b}|− {b}}" + ")) > 0.", "Der Zähler ist positiv, also (x − {a})(x " + "{if:b < 0|+ {=-b}|− {b}}" + ") > 0: x < {b} oder x > {a}.", "Ganze Zahlen: {=N+b} + {=N-a} = {x}."])),
      K({ p: { min: 1, max: 5 }, g: { min: 3, max: 9 }, q: "p + g", x: "q - p - 1", d1: "q - p + 1", d2: "q - p", d3: "p * q", d4: "q - p - 2" }, [],
        T("x > 0 olmak üzere x + {=p*q} / x < {=p+q} eşitsizliğini sağlayan kaç tam sayı vardır? (şekil)",
          "For x > 0, how many integers satisfy x + {=p*q} / x < {=p+q}? (figure)",
          "Wie viele ganze Zahlen x > 0 erfüllen x + {=p*q} / x < {=p+q}? (Abbildung)"),
        S(["x > 0 ile çarpılır: x² − {=p+q}x + {=p*q} < 0.", "(x − {p})(x − {q}) < 0, yani {p} < x < {q}.", "Tam sayılar {=p+1}, …, {=q-1}: {x} tane."],
          ["Multiply by x > 0: x² − {=p+q}x + {=p*q} < 0.", "(x − {p})(x − {q}) < 0, i.e. {p} < x < {q}.", "Integers {=p+1}, …, {=q-1}: {x} of them."],
          ["Mit x > 0 multiplizieren: x² − {=p+q}x + {=p*q} < 0.", "(x − {p})(x − {q}) < 0, also {p} < x < {q}.", "Ganze Zahlen {=p+1}, …, {=q-1}: {x} Stück."])),
      K({ a: { min: 1, max: 6 }, g: { min: 2, max: 8 }, b: "a + g", x: "2 * b - a", d1: "2 * b - a + 2", d2: "b", d3: "b - a", d4: "2 * b" }, [],
        T("Şekildeki işaret tablosundan yararlanarak x(x − {a}) / ((x − {b})(x + {b})) ≤ 0 eşitsizliğini sağlayan tam sayıların sayısı kaçtır?",
          "Using the sign table in the figure, how many integers satisfy x(x − {a}) / ((x − {b})(x + {b})) ≤ 0?",
          "Wie viele ganze Zahlen erfüllen mithilfe der Vorzeichentabelle x(x − {a}) / ((x − {b})(x + {b})) ≤ 0?"),
        S(["Kritik noktalar −{b}, 0, {a}, {b}; ±{b} tanımsızdır.", "Kesir −{b} < x ≤ 0 ve {a} ≤ x < {b} aralıklarında sıfır ya da negatiftir.", "Tam sayılar: {b} + {=b-a} = {x}."],
          ["Critical points −{b}, 0, {a}, {b}; ±{b} are excluded.", "The fraction is zero or negative on −{b} < x ≤ 0 and {a} ≤ x < {b}.", "Integers: {b} + {=b-a} = {x}."],
          ["Kritische Stellen −{b}, 0, {a}, {b}; ±{b} sind ausgeschlossen.", "Der Bruch ist auf −{b} < x ≤ 0 und {a} ≤ x < {b} null oder negativ.", "Ganze Zahlen: {b} + {=b-a} = {x}."])),
    ],
  });

  // ---------- 3) Rasyonel ve karesel fonksiyonların tersi ----------
  add({
    id: "mat-10-ters-rasyonel-zor", topic: "mat-fonksiyon", level: 3,
    ...K({ a: { min: 2, max: 5 }, c: { min: 1, max: 6 }, e: { min: 1, max: 8 }, x0: "c + e", kd: { min: 1, max: 6 }, k: "a + kd", b: "k * (x0 - c) - a * x0", x: "x0", d1: "x0 + 1", d2: "k", d3: "x0 - c", d4: "x0 + c" }, ["b != 0"],
      T("Şekilde verilen rasyonel f fonksiyonunun tersi f⁻¹ olmak üzere f⁻¹({k}) kaçtır?",
        "Let f⁻¹ be the inverse of the rational function f in the figure. What is f⁻¹({k})?",
        "f⁻¹ sei die Umkehrfunktion der gebrochenrationalen Funktion f der Abbildung. Wie groß ist f⁻¹({k})?"),
      S(["f⁻¹({k}) = t ise f(t) = {k}: ({a}t " + IS("b") + ") / (t − {c}) = {k}.", "{a}t " + IS("b") + " = {k}t − {=k*c}, yani {=k-a}t = {=k*x0-a*x0}.", "t = {x}."],
        ["If f⁻¹({k}) = t then f(t) = {k}: ({a}t " + IS("b") + ") / (t − {c}) = {k}.", "{a}t " + IS("b") + " = {k}t − {=k*c}, so {=k-a}t = {=k*x0-a*x0}.", "t = {x}."],
        ["Ist f⁻¹({k}) = t, dann f(t) = {k}: ({a}t " + IS("b") + ") / (t − {c}) = {k}.", "{a}t " + IS("b") + " = {k}t − {=k*c}, also {=k-a}t = {=k*x0-a*x0}.", "t = {x}."])),
    // Kurgular: rasyonel fonksiyonun tersinde değer, yarım parabolün tersi, karekök fonksiyonunun tersi, tersin bileşkesi, kendi tersine eşit rasyonel fonksiyonda parametre
    scenarios: [
      {},
      K({ p: { min: 1, max: 5 }, q: { min: -6, max: 8 }, u: { min: 1, max: 6 }, k: "q - p * p + u * u", x: "p + u", d1: "u", d2: "p + u + 1", d3: "p * u", d4: "p + u * u" }, ["q != 0"],
        T("Şekildeki f(x) = x² − {=2*p}x " + IS("q") + " (x ≥ {p}) fonksiyonu bire bir ve örtendir. f⁻¹({k}) kaçtır?",
          "The function f(x) = x² − {=2*p}x " + IS("q") + " (x ≥ {p}) in the figure is a bijection. What is f⁻¹({k})?",
          "Die Funktion f(x) = x² − {=2*p}x " + IS("q") + " (x ≥ {p}) der Abbildung ist bijektiv. Wie groß ist f⁻¹({k})?"),
        S(["f(x) = (x − {p})² " + "{if:q - p*p < 0|− {=p*p-q}|+ {=q-p*p}}" + ".", "f(t) = {k} ise (t − {p})² = {=u*u}; t ≥ {p} olduğundan t − {p} = {u}.", "f⁻¹({k}) = {x}."],
          ["f(x) = (x − {p})² " + "{if:q - p*p < 0|− {=p*p-q}|+ {=q-p*p}}" + ".", "f(t) = {k} gives (t − {p})² = {=u*u}; since t ≥ {p}, t − {p} = {u}.", "f⁻¹({k}) = {x}."],
          ["f(x) = (x − {p})² " + "{if:q - p*p < 0|− {=p*p-q}|+ {=q-p*p}}" + ".", "f(t) = {k} ergibt (t − {p})² = {=u*u}; wegen t ≥ {p} ist t − {p} = {u}.", "f⁻¹({k}) = {x}."])),
      K({ a: { min: 2, max: 5 }, x0: { min: 1, max: 12 }, c: { min: 1, max: 6 }, ct: { min: 1, max: 6 }, t: "c + ct", b: "t * t - a * x0", k: "t - c", x: "x0", d1: "t", d2: "x0 + a", d3: "t * t", d4: "x0 + 1" }, ["b != 0"],
        T("Şekildeki karekök fonksiyonu tanımlı olduğu yerde bire birdir. f(s) = {k} eşitliğini sağlayan s, yani f⁻¹({k}) kaçtır?",
          "The square-root function in the figure is one-to-one where it is defined. What is the s with f(s) = {k}, that is f⁻¹({k})?",
          "Die Wurzelfunktion der Abbildung ist auf ihrem Definitionsbereich eineindeutig. Welches s erfüllt f(s) = {k}, also f⁻¹({k})?"),
        S(["f(s) = {k} ise √({a}s " + IS("b") + ") = {k} + {c} = {t}.", "{a}s " + IS("b") + " = {=t*t}.", "s = {x}; yani f⁻¹({k}) = {x}."],
          ["f(s) = {k} means √({a}s " + IS("b") + ") = {k} + {c} = {t}.", "{a}s " + IS("b") + " = {=t*t}.", "s = {x}, so f⁻¹({k}) = {x}."],
          ["f(s) = {k} heißt √({a}s " + IS("b") + ") = {k} + {c} = {t}.", "{a}s " + IS("b") + " = {=t*t}.", "s = {x}, also f⁻¹({k}) = {x}."])),
      K({ m: { min: 2, max: 5 }, R: { min: 1, max: 12 }, t: { min: 1, max: 6 }, c: { min: 1, max: 9 }, n: "t * t + c - m * R", x: "R", d1: "m * (t * t + c) + n", d2: "R + 1", d3: "t * t + c", d4: "R + m" }, ["n != 0"],
        T("Şekilde verilen f ve g fonksiyonları için (f⁻¹ ∘ g)({t}) değeri kaçtır?",
          "For the functions f and g in the figure, what is (f⁻¹ ∘ g)({t})?",
          "Wie groß ist (f⁻¹ ∘ g)({t}) für die Funktionen f und g der Abbildung?"),
        S(["g({t}) = {t}² + {c} = {=t*t+c}.", "f⁻¹(y) = (y " + "{if:n < 0|+ {=-n}|− {n}}" + ") / {m}.", "f⁻¹({=t*t+c}) = ({=t*t+c} " + "{if:n < 0|+ {=-n}|− {n}}" + ") / {m} = {x}."],
          ["g({t}) = {t}² + {c} = {=t*t+c}.", "f⁻¹(y) = (y " + "{if:n < 0|+ {=-n}|− {n}}" + ") / {m}.", "f⁻¹({=t*t+c}) = ({=t*t+c} " + "{if:n < 0|+ {=-n}|− {n}}" + ") / {m} = {x}."],
          ["g({t}) = {t}² + {c} = {=t*t+c}.", "f⁻¹(y) = (y " + "{if:n < 0|+ {=-n}|− {n}}" + ") / {m}.", "f⁻¹({=t*t+c}) = ({=t*t+c} " + "{if:n < 0|+ {=-n}|− {n}}" + ") / {m} = {x}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 1, max: 6 }, r: { min: 2, max: 9 }, x: "r", d1: "r + 1", d2: "p", d3: "q", d4: "r + q" }, [],
        T("Şekildeki f(x) = (mx + {p}) / ({q}x − {r}) fonksiyonu kendi tersine eşittir. m kaçtır?",
          "The function f(x) = (mx + {p}) / ({q}x − {r}) in the figure equals its own inverse. What is m?",
          "Die Funktion f(x) = (mx + {p}) / ({q}x − {r}) der Abbildung ist gleich ihrer Umkehrfunktion. Wie groß ist m?"),
        S(["y = (mx + {p}) / ({q}x − {r}) denkleminde x yalnız bırakılır: x = ({r}y + {p}) / ({q}y − m).", "f⁻¹(x) = ({r}x + {p}) / ({q}x − m).", "f = f⁻¹ için katsayılar eşit olmalı: m = {x}."],
          ["Solve y = (mx + {p}) / ({q}x − {r}) for x: x = ({r}y + {p}) / ({q}y − m).", "f⁻¹(x) = ({r}x + {p}) / ({q}x − m).", "f = f⁻¹ needs equal coefficients: m = {x}."],
          ["y = (mx + {p}) / ({q}x − {r}) nach x auflösen: x = ({r}y + {p}) / ({q}y − m).", "f⁻¹(x) = ({r}x + {p}) / ({q}x − m).", "f = f⁻¹ verlangt gleiche Koeffizienten: m = {x}."])),
    ],
  });
})();
