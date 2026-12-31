// MATEMATİK · 10. sınıf (Maarif MAT.10.6 analitik geometri: iki nokta arası uzaklık, bölen nokta, eğim; paralel,
// kesişen ve çakışık doğrular), orta düzey: iki noktadan, bir nokta ve eğimden doğru kurma, paralel doğru, iki
// doğrunun kesişimi, doğrusal noktalar; uzaklıkla eksen üzerinde nokta, paralelkenar ve kare, koordinatlarla alan
// (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-analitik-orta-iki.js doğruları iki noktadan kurup değerlerini
// tarar, uzaklıkları ve alanları koordinatlardan doğrudan hesaplar.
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

  const SEKIL = {
    "mat-10-dogru-kurma-orta": [
      (v, f) => grafik(f, [[(x) => v.m * x + v.b0, -1, v.x1 + v.d + 1]], { x: [-1, v.x1 + v.d + 1], y: [-1, v.m * (v.x1 + v.d + 1) + v.b0 + 1], nokta: [[v.x1, v.m * v.x1 + v.b0, "A(" + v.x1 + ", " + (v.m * v.x1 + v.b0) + ")"], [v.x1 + v.d, v.m * (v.x1 + v.d) + v.b0, "B(" + (v.x1 + v.d) + ", " + (v.m * (v.x1 + v.d) + v.b0) + ")"]] }),
      (v, f) => grafik(f, [], { x: [-1, v.p + 2], y: [-1, v.m * v.t + 2], nokta: [[v.p, v.m * v.t, "P(" + v.p + ", " + v.m * v.t + ")"]], not: L(f, "eğim " + v.m, "slope " + v.m, "Steigung " + v.m) }),
      (v, f) => grafik(f, [[(x) => v.m * x + v.c, -1, v.p + 2]], { x: [-1, v.p + 2], y: [-1, Math.max(v.m * (v.p + 2) + v.c, v.m * v.p + v.e) + 1], nokta: [[v.p, v.m * v.p + v.e, "P(" + v.p + ", " + (v.m * v.p + v.e) + ")"]], not: "d: y = " + v.m + "x + " + v.c }),
      (v, f) => grafik(f, [[(x) => v.m1 * x + v.c1, -1, v.x0 + 2], [(x) => v.m2 * x + v.c1 + (v.m1 - v.m2) * v.x0, -1, v.x0 + 2]], { x: [-1, v.x0 + 2], y: [-1, v.m1 * (v.x0 + 2) + v.c1 + 1], not: "y = " + v.m1 + "x + " + v.c1 + ",  y = " + v.m2 + "x + " + (v.c1 + (v.m1 - v.m2) * v.x0) }),
      (v, f) => grafik(f, [], { x: [-1, v.k + 2], y: [-1, v.y1 + v.m * (v.k - 1) + 2], nokta: [[1, v.y1, "A(1, " + v.y1 + ")"], [3, v.y1 + 2 * v.m, "B(3, " + (v.y1 + 2 * v.m) + ")"]], not: "C(k, " + (v.y1 + v.m * (v.k - 1)) + ")" }),
    ],
    "mat-10-koordinat-olcu-orta": [
      (v, f) => grafik(f, [], { x: [-1, v.ax + v.h + 2], y: [-1, v.ay + 2], nokta: [[v.ax, v.ay, "A(" + v.ax + ", " + v.ay + ")"]], not: L(f, "P x ekseninde, |PA| = " + v.dd, "P on the x-axis, |PA| = " + v.dd, "P auf der x-Achse, |PA| = " + v.dd) }),
      (v, f) => grafik(f, [], { x: [-1, v.bx + v.u1 + v.u2 + 1], y: [-1, v.by + v.v1 + v.v2 + 1], tik: true, nokta: [[v.bx + v.u1, v.by + v.v1, "A"], [v.bx, v.by, "B"], [v.bx + v.u2, v.by + v.v2, "C"]], not: L(f, "ABCD paralelkenar", "ABCD parallelogram", "ABCD Parallelogramm") }),
      (v, f) => grafik(f, [], { x: [-1, Math.max(v.x2, v.x3) + 1], y: [-1, Math.max(v.y2, v.y3) + 1], tik: true, nokta: [[0, 0, "A"], [v.x2, v.y2, "B"], [v.x3, v.y3, "C"]], kesen: [[0, 0, v.x2, v.y2], [v.x2, v.y2, v.x3, v.y3], [v.x3, v.y3, 0, 0]] }),
      (v, f) => grafik(f, [], { x: [-1, v.ax + 3 * v.t * v.p + 1], y: [-1, v.ay + 3 * v.t * v.q + 1], nokta: [[v.ax, v.ay, "A(" + v.ax + ", " + v.ay + ")"], [v.ax + v.t * v.p, v.ay + v.t * v.q, "M(" + (v.ax + v.t * v.p) + ", " + (v.ay + v.t * v.q) + ")"]], not: L(f, "M, [AB] doğru parçasının orta noktası", "M is the midpoint of [AB]", "M ist die Mitte von [AB]") }),
      (v, f) => grafik(f, [], { x: [-1, v.ax + v.u + 1], y: [-1, v.ay + v.w + 1], tik: true, nokta: [[v.ax, v.ay, "A"], [v.ax + v.u, v.ay + v.w, "B"]], kesen: [[v.ax, v.ay, v.ax + v.u, v.ay + v.w]], not: L(f, "[AB] bir karenin kenarı", "[AB] is a side of a square", "[AB] ist eine Quadratseite") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  add({
    id: "mat-10-dogru-kurma-orta", topic: "mat-analitik", level: 2,
    ...K({ m: { min: 1, max: 3 }, x1: { min: 1, max: 4 }, d: { min: 1, max: 3 }, b0: { min: 1, max: 6 }, x: "b0", d1: "b0 + 1", d2: "m * x1 + b0", d3: "b0 + m", d4: "m * (x1 + d) + b0" }, ["b0 != m"],
      T("Şekildeki A ve B noktalarından geçen doğru y eksenini hangi ordinatta keser?",
        "At which y-value does the line through the points A and B in the figure cross the y-axis?",
        "Bei welchem y-Wert schneidet die Gerade durch die Punkte A und B der Abbildung die y-Achse?"),
      S(["Eğim ({=m*(x1+d)+b0} − {=m*x1+b0}) / ({=x1+d} − {x1}) = {m}.", "y = {m}x + n doğrusu A noktasından geçer: {=m*x1+b0} = {m} · {x1} + n.", "n = {x}."],
        ["Slope ({=m*(x1+d)+b0} − {=m*x1+b0}) / ({=x1+d} − {x1}) = {m}.", "The line y = {m}x + n passes through A: {=m*x1+b0} = {m} · {x1} + n.", "n = {x}."],
        ["Steigung ({=m*(x1+d)+b0} − {=m*x1+b0}) / ({=x1+d} − {x1}) = {m}.", "Die Gerade y = {m}x + n geht durch A: {=m*x1+b0} = {m} · {x1} + n.", "n = {x}."])),
    // Kurgular: iki noktadan y eksenini kesim, nokta ve eğimden x eksenini kesim, verilen doğruya paralel doğrunun y kesişimi, iki doğrunun kesişim noktası, doğrusal üç noktada bilinmeyen apsis
    scenarios: [
      {},
      K({ m: { min: 1, max: 3 }, t: { min: 1, max: 4 }, g: { min: 1, max: 5 }, p: "t + g", q: "m * t", x: "g", d1: "p + t", d2: "t", d3: "q", d4: "p" }, ["g != t"],
        T("Eğimi {m} olan ve P({p}, {q}) noktasından geçen doğru x eksenini hangi apsiste keser?",
          "The line with slope {m} through P({p}, {q}) crosses the x-axis at which x-value?",
          "Bei welchem x-Wert schneidet die Gerade mit Steigung {m} durch P({p}, {q}) die x-Achse?"),
        S(["Doğru: y − {q} = {m}(x − {p}).", "y = 0 için −{q} = {m}(x − {p}), yani x − {p} = −{t}.", "x = {x}."],
          ["The line: y − {q} = {m}(x − {p}).", "For y = 0: −{q} = {m}(x − {p}), so x − {p} = −{t}.", "x = {x}."],
          ["Gerade: y − {q} = {m}(x − {p}).", "Für y = 0: −{q} = {m}(x − {p}), also x − {p} = −{t}.", "x = {x}."])),
      K({ m: { min: 1, max: 3 }, c: { min: 0, max: 6 }, p: { min: 1, max: 4 }, e: { min: 1, max: 8 }, x: "e", d1: "c", d2: "m * p + e", d3: "e + m", d4: "m * p" }, ["e != c", "e + m != c"],
        T("Şekildeki d doğrusuna paralel olan ve P noktasından geçen doğru y eksenini hangi ordinatta keser?",
          "The line through P parallel to the line d in the figure crosses the y-axis at which y-value?",
          "Die Gerade durch P parallel zur Geraden d der Abbildung schneidet die y-Achse bei welchem y-Wert?"),
        S(["Paralel doğruların eğimleri eşittir: eğim {m}.", "y = {m}x + n, P({p}, {=m*p+e}) noktasından geçer: {=m*p+e} = {=m*p} + n.", "n = {x}."],
          ["Parallel lines have equal slopes: slope {m}.", "y = {m}x + n passes through P({p}, {=m*p+e}): {=m*p+e} = {=m*p} + n.", "n = {x}."],
          ["Parallele Geraden haben gleiche Steigung: {m}.", "y = {m}x + n geht durch P({p}, {=m*p+e}): {=m*p+e} = {=m*p} + n.", "n = {x}."])),
      K({ m2: { min: 2, max: 3 }, dm: { min: 1, max: 2 }, m1: "m2 + dm", c1: { min: 1, max: 5 }, x0: { min: 1, max: 5 }, c2: "c1 + dm * x0", y0: "m1 * x0 + c1", x: "x0 + m1 * x0 + c1", d1: "y0", d2: "x0", d3: "x0 + y0 + 1", d4: "c1 + c2" }, [],
        T("Şekildeki iki doğrunun kesişim noktası (a, b) ise a + b kaçtır?",
          "If the two lines in the figure meet at (a, b), what is a + b?",
          "Schneiden sich die beiden Geraden der Abbildung in (a, b), wie groß ist a + b?"),
        S(["{m1}x + {c1} = {m2}x + {c2} ⇒ {dm}x = {=c2-c1}.", "a = {x0}, b = {m1} · {x0} + {c1} = {y0}.", "a + b = {x}."],
          ["{m1}x + {c1} = {m2}x + {c2} ⇒ {dm}x = {=c2-c1}.", "a = {x0}, b = {m1} · {x0} + {c1} = {y0}.", "a + b = {x}."],
          ["{m1}x + {c1} = {m2}x + {c2} ⇒ {dm}x = {=c2-c1}.", "a = {x0}, b = {m1} · {x0} + {c1} = {y0}.", "a + b = {x}."])),
      K({ m: { min: 1, max: 3 }, y1: { min: 1, max: 5 }, k: { min: 4, max: 9 }, Y: "y1 + m * (k - 1)", x: "k", d1: "k + 1", d2: "k - 1", d3: "Y", d4: "k + 2" }, ["Y != k + 1", "Y != k + 2"],
        T("Şekildeki A ve B noktaları ile C noktası aynı doğru üzerindedir. k kaçtır?",
          "The points A, B in the figure and the point C lie on one line. What is k?",
          "Die Punkte A, B der Abbildung und der Punkt C liegen auf einer Geraden. Wie groß ist k?"),
        S(["AB doğrusunun eğimi ({=y1+2*m} − {y1}) / 2 = {m}.", "AC eğimi de {m} olmalıdır: ({Y} − {y1}) / (k − 1) = {m}.", "k − 1 = {=k-1} ⇒ k = {x}."],
          ["The slope of AB is ({=y1+2*m} − {y1}) / 2 = {m}.", "AC must have slope {m} too: ({Y} − {y1}) / (k − 1) = {m}.", "k − 1 = {=k-1} ⇒ k = {x}."],
          ["Die Steigung von AB ist ({=y1+2*m} − {y1}) / 2 = {m}.", "Auch AC hat Steigung {m}: ({Y} − {y1}) / (k − 1) = {m}.", "k − 1 = {=k-1} ⇒ k = {x}."])),
    ],
  });

  add({
    id: "mat-10-koordinat-olcu-orta", topic: "mat-analitik", level: 2,
    ...K({ it: { min: 1, max: 6 }, ay: "pick(it, 3, 4, 5, 12, 6, 8)", h: "pick(it, 4, 3, 12, 5, 8, 6)", dd: "pick(it, 5, 5, 13, 13, 10, 10)", ax: { min: 1, max: 6 }, x: "ax + h", d1: "abs(ax - h)", d2: "2 * ax", d3: "dd", d4: "ax + dd" }, ["abs(ax - h) >= 1"],
      T("x ekseni üzerindeki bir P noktasının şekildeki A noktasına uzaklığı {dd} birimdir. P'nin alabileceği en büyük apsis kaçtır?",
        "A point P on the x-axis is {dd} units from the point A in the figure. What is the largest x-coordinate P can have?",
        "Ein Punkt P auf der x-Achse ist {dd} Einheiten vom Punkt A der Abbildung entfernt. Welche ist die größte mögliche x-Koordinate von P?"),
      S(["P(x, 0) için (x − {ax})² + {ay}² = {dd}².", "(x − {ax})² = {=h*h} ⇒ x − {ax} = ±{h}.", "En büyük apsis {ax} + {h} = {x}."],
        ["For P(x, 0): (x − {ax})² + {ay}² = {dd}².", "(x − {ax})² = {=h*h} ⇒ x − {ax} = ±{h}.", "Largest x-coordinate {ax} + {h} = {x}."],
        ["Für P(x, 0): (x − {ax})² + {ay}² = {dd}².", "(x − {ax})² = {=h*h} ⇒ x − {ax} = ±{h}.", "Größte x-Koordinate {ax} + {h} = {x}."])),
    // Kurgular: uzaklığı verilen eksen noktasının en büyük apsisi, paralelkenarın dördüncü köşesi, köşeleri verilen üçgenin alanı, orta noktadan uzunluk, kenarı verilen karenin alanı
    scenarios: [
      {},
      K({ bx: { min: 1, max: 3 }, by: { min: 1, max: 3 }, u1: { min: 1, max: 4 }, v1: { min: 2, max: 5 }, u2: { min: 3, max: 6 }, v2: { min: 0, max: 2 }, x: "bx + u1 + u2 + by + v1 + v2", d1: "bx + u1 + by + v1", d2: "bx + u2 + by + v2", d3: "bx + u1 + u2 + by + v1 + v2 + 1", d4: "u1 + u2 + v1 + v2" }, ["u1 != u2"],
        T("Şekilde ABCD paralelkenarının A, B ve C köşeleri verilmiştir. D köşesinin koordinatları toplamı kaçtır?",
          "The figure shows the vertices A, B and C of parallelogram ABCD. What is the sum of the coordinates of D?",
          "Die Abbildung zeigt die Ecken A, B und C des Parallelogramms ABCD. Wie groß ist die Summe der Koordinaten von D?"),
        S(["Paralelkenarda köşegenler birbirini ortalar: A + C = B + D.", "D = A + C − B = ({=bx+u1+u2}, {=by+v1+v2}).", "Koordinatlar toplamı {x}."],
          ["In a parallelogram the diagonals bisect each other: A + C = B + D.", "D = A + C − B = ({=bx+u1+u2}, {=by+v1+v2}).", "Sum of coordinates {x}."],
          ["Im Parallelogramm halbieren sich die Diagonalen: A + C = B + D.", "D = A + C − B = ({=bx+u1+u2}, {=by+v1+v2}).", "Summe der Koordinaten {x}."])),
      K({ x2: { min: 2, max: 7 }, y2: { min: 0, max: 3 }, x3: { min: 0, max: 4 }, y3: { min: 3, max: 6 }, x: "abs(x2 * y3 - x3 * y2) / 2", d1: "abs(x2 * y3 - x3 * y2)", d2: "x2 * y3 / 2", d3: "abs(x2 * y3 - x3 * y2) / 2 + 1", d4: "(x2 + x3) * (y2 + y3) / 2" }, ["abs(x2 * y3 - x3 * y2) % 2 == 0", "x2 * y3 - x3 * y2 != 0", "x3 * y2 != 0"],
        T("Köşeleri şekilde verilen ABC üçgeninin alanı kaç birim karedir?",
          "What is the area of triangle ABC with the vertices shown in the figure?",
          "Wie groß ist die Fläche des Dreiecks ABC mit den Ecken der Abbildung?"),
        S(["A(0, 0), B({x2}, {y2}), C({x3}, {y3}).", "Alan = |{x2} · {y3} − {x3} · {y2}| / 2.", "Alan = {=abs(x2*y3-x3*y2)} / 2 = {x}."],
          ["A(0, 0), B({x2}, {y2}), C({x3}, {y3}).", "Area = |{x2} · {y3} − {x3} · {y2}| / 2.", "Area = {=abs(x2*y3-x3*y2)} / 2 = {x}."],
          ["A(0, 0), B({x2}, {y2}), C({x3}, {y3}).", "Fläche = |{x2} · {y3} − {x3} · {y2}| / 2.", "Fläche = {=abs(x2*y3-x3*y2)} / 2 = {x}."])),
      K({ ip: { min: 1, max: 2 }, p: "pick(ip, 3, 4)", q: "pick(ip, 4, 3)", t: { min: 1, max: 3 }, ax: { min: 1, max: 4 }, ay: { min: 1, max: 4 }, x: "10 * t", d1: "5 * t", d2: "7 * t * 2", d3: "10 * t + 2", d4: "(p + q) * t" }, [],
        T("Şekilde A noktası ve [AB] doğru parçasının orta noktası M verilmiştir. |AB| kaç birimdir?",
          "The figure gives the point A and the midpoint M of [AB]. How long is |AB|?",
          "Die Abbildung zeigt A und die Mitte M von [AB]. Wie lang ist |AB|?"),
        S(["|AM| = √({=p*t}² + {=q*t}²) = {=5*t}.", "M orta nokta olduğundan |AB| = 2 · |AM|.", "|AB| = {x}."],
          ["|AM| = √({=p*t}² + {=q*t}²) = {=5*t}.", "Since M is the midpoint, |AB| = 2 · |AM|.", "|AB| = {x}."],
          ["|AM| = √({=p*t}² + {=q*t}²) = {=5*t}.", "Da M die Mitte ist, gilt |AB| = 2 · |AM|.", "|AB| = {x}."])),
      K({ ax: { min: 1, max: 3 }, ay: { min: 1, max: 3 }, u: { min: 1, max: 5 }, w: { min: 1, max: 5 }, x: "u * u + w * w", d1: "(u + w) * (u + w)", d2: "4 * (u + w)", d3: "u * w", d4: "u * u + w * w + 1" }, ["u != w"],
        T("Şekildeki [AB] doğru parçası bir karenin kenarıdır. Karenin alanı kaç birim karedir?",
          "The segment [AB] in the figure is a side of a square. What is the area of the square?",
          "Die Strecke [AB] der Abbildung ist eine Seite eines Quadrats. Wie groß ist seine Fläche?"),
        S(["A({ax}, {ay}), B({=ax+u}, {=ay+w}).", "|AB|² = {u}² + {w}² = {x}.", "Karenin alanı |AB|² = {x}."],
          ["A({ax}, {ay}), B({=ax+u}, {=ay+w}).", "|AB|² = {u}² + {w}² = {x}.", "The area of the square is |AB|² = {x}."],
          ["A({ax}, {ay}), B({=ax+u}, {=ay+w}).", "|AB|² = {u}² + {w}² = {x}.", "Die Fläche ist |AB|² = {x}."])),
    ],
  });
})();
