// MATEMATİK · 10. sınıf (Maarif MAT.10 Dönüşümler): koordinat düzleminde yansıma, öteleme ve dönme (şekilli) (#249).
// Kalıplar TYT'de ve Maarif 10. sınıfta (_mufredat-matematik.js: 10) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-donusum.js noktaları dönüşüm matrisleri ve vektörlerle taşıyıp
// uzaklıkları ve alanları koordinattan ölçerek yeniden hesaplar.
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
  const UZAK = (...e) => e.map((x) => `abs(${x}) >= 1`);

  // ---------- şekil yardımcıları ----------
  const sahne = (f, N, o = {}) => {
    const xs = Object.values(N).map((p) => p[0]), ys = Object.values(N).map((p) => p[1]);
    return f.geoSahne({ noktalar: N, kenarlar: o.kenarlar || [], dolgu: o.dolgu || [], isaret: Object.keys(N).filter((k) => k[0] !== "_"), yazi: o.yazi || [], konum: o.konum || {}, acilar: o.acilar || [],
      eksen: { xmin: Math.min(0, ...xs) - 1.2, xmax: Math.max(0, ...xs) + 1.2, ymin: Math.min(0, ...ys) - 1.2, ymax: Math.max(0, ...ys) + 1.2 }, w: 300, h: 230 });
  };
  const ki = (p, q) => "(" + p + ", " + q + ")";
  const k = (a, b) => ({ s: [a, b], kesik: true });

  const SEKIL = {
    "mat-10-yansima": [
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [v.a, -v.b] }, { kenarlar: [k("A", "A'")], yazi: [] }),
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [-v.a, v.b], "A''": [-v.a, -v.b] }, { kenarlar: [k("A", "A'"), k("A'", "A''"), k("A", "A''")], yazi: [] }),
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [2 * v.c - v.a, v.b], _L1: [v.c, -1], _L2: [v.c, v.b + 1.5] }, { kenarlar: [{ s: ["_L1", "_L2"] }, k("A", "A'")], yazi: [{ p: [v.c + 0.15, v.b + 2.1], et: "x = " + v.c }] }),
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [v.b, v.a], _O: [0, 0], _L: [Math.max(v.a, v.b) + 0.8, Math.max(v.a, v.b) + 0.8] }, { kenarlar: [{ s: ["_O", "_L"], kesik: true }, ["_O", "A"], ["_O", "A'"], ["A", "A'"]], dolgu: [{ p: ["_O", "A", "A'"], cls: "liq" }], yazi: [{ p: [Math.max(v.a, v.b) + 0.9, Math.max(v.a, v.b) + 1.3], et: "y = x" }] }),
      (v, f) => sahne(f, { A: [v.a, v.b], M: [v.m, v.n], "A'": [2 * v.m - v.a, 2 * v.n - v.b] }, { konum: { M: [-12, -10] }, kenarlar: [k("A", "A'")], yazi: [] }),
    ],
    "mat-10-oteleme": [
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [v.a + v.p, v.b + v.q] }, { kenarlar: [{ s: ["A", "A'"], kesik: true }], yazi: [] }),
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [v.a + v.p, v.b + v.q], _H: [v.a + v.p, v.b] }, { kenarlar: [k("A", "_H"), k("_H", "A'")], yazi: [] }),
      (v, f) => sahne(f, { A: [v.a, v.b], B: [v.a + 2, v.b], C: [v.a + v.u, v.b + v.w], "A'": [v.a + v.p, v.b + v.q], _B2: [v.a + 2 + v.p, v.b + v.q], _C2: [v.a + v.u + v.p, v.b + v.w + v.q] },
        { kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["A'", "_B2"], kesik: true }, { s: ["_B2", "_C2"], kesik: true }, { s: ["_C2", "A'"], kesik: true }], dolgu: [{ p: ["A", "B", "C"], cls: "liq" }], konum: { "A'": [-12, -8] } }),
      (v, f) => sahne(f, { A: [2, 2], _B: [2 + v.p1, 2 + v.q1], C: [2 + v.p1 + v.p2, 2 + v.q1 + v.q2] }, { kenarlar: [{ s: ["A", "_B"], kesik: true }, { s: ["_B", "C"], kesik: true }, ["A", "C"]], konum: { A: [12, 10] } }),
      (v, f) => sahne(f, { R: [v.a, v.b], _1: [v.a + v.p, v.b], _2: [v.a + v.p, v.b + v.q], H: [v.a + v.p - v.r, v.b + v.q] }, { kenarlar: [k("R", "_1"), k("_1", "_2"), k("_2", "H")] }),
    ],
    "mat-10-donme": [
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [-v.b, v.a], _O: [0, 0] }, { kenarlar: [["_O", "A"], ["_O", "A'"], ["A", "A'"]], dolgu: [{ p: ["_O", "A", "A'"], cls: "liq" }], acilar: [{ k: ["A", "_O", "A'"], dik: true, r: 8 }] }),
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [-v.a, -v.b] }, { kenarlar: [k("A", "A'")], yazi: [] }),
      (v, f) => sahne(f, { A: [v.a, v.b], "A'": [v.b, -v.a], _O: [0, 0] }, { kenarlar: [k("_O", "A"), k("_O", "A'")], acilar: [{ k: ["A'", "_O", "A"], dik: true, r: 8 }], yazi: [] }),
      (v, f) => sahne(f, { A: [v.a, v.b], M: [v.m, v.n], "A'": [2 * v.m - v.a, 2 * v.n - v.b] }, { konum: { M: [-12, -10] }, kenarlar: [k("A", "M"), k("M", "A'")], yazi: [] }),
      (v, f) => f.geoSahne({ noktalar: { _O: [0, 0], ...f.duzgunCokgen(v.n) }, kenarlar: Array.from({ length: v.n }, (_, i) => ["_" + (i + 1), "_" + (((i + 1) % v.n) + 1)]), isaret: ["_O"], dolgu: [{ p: Array.from({ length: v.n }, (_, i) => "_" + (i + 1)), cls: "liq" }], w: 220, h: 200 }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-analitik", grade: 10, ...t }));
  const UCLU = { a: "k * pick(i, 3, 4, 6, 8, 5)", b: "k * pick(i, 4, 3, 8, 6, 12)", c5: "k * pick(i, 5, 5, 10, 10, 13)" };

  // ---------- 1) Yansıma ----------
  add({
    id: "mat-10-yansima", level: 1,
    ...K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "2 * b", d1: "b", d2: "2 * a", d3: "a + b", d4: "2 * b + 2" },
      ["a != b"],
      T("A({a}, {b}) noktasının x eksenine göre yansıması A' noktasıdır. |AA'| kaç birimdir?",
        "A' is the reflection of A({a}, {b}) in the x-axis. How many units is |AA'|?",
        "A' ist das Spiegelbild von A({a}, {b}) an der x-Achse. Wie viele Einheiten ist |AA'| lang?"),
      S(["x eksenine göre yansımada apsis aynı kalır, ordinatın işareti değişir: A'({a}, −{b}).", "|AA'| = {b} − (−{b}) = {x}."],
        ["Reflecting in the x-axis keeps x and changes the sign of y: A'({a}, −{b}).", "|AA'| = {b} − (−{b}) = {x}."],
        ["Bei der Spiegelung an der x-Achse bleibt x gleich, das Vorzeichen von y ändert sich: A'({a}, −{b}).", "|AA'| = {b} − (−{b}) = {x}."])),
    // Kurgular: x eksenine göre, iki eksene art arda, x = c doğrusuna göre, y = x doğrusuna göre alan, noktaya göre yansıma
    scenarios: [
      {},
      K({ i: { min: 1, max: 5 }, k: { min: 1, max: 1 }, ...UCLU, x: "2 * c5", d1: "c5", d2: "2 * (a + b)", d3: "a + b", d4: "2 * c5 + 2" },
        [],
        T("A({a}, {b}) noktası önce y eksenine göre yansıtılarak A' noktası, sonra A' noktası x eksenine göre yansıtılarak A'' noktası elde ediliyor. |AA''| kaç birimdir?",
          "A({a}, {b}) is reflected in the y-axis to get A', and then A' is reflected in the x-axis to get A''. How many units is |AA''|?",
          "A({a}, {b}) wird an der y-Achse zu A' gespiegelt, dann A' an der x-Achse zu A''. Wie viele Einheiten ist |AA''| lang?"),
        S(["A'(−{a}, {b}), A''(−{a}, −{b}).", "|AA''| = √(({=2*a})² + ({=2*b})²) = √{=4*(a*a+b*b)} = {x}."],
          ["A'(−{a}, {b}), A''(−{a}, −{b}).", "|AA''| = √(({=2*a})² + ({=2*b})²) = √{=4*(a*a+b*b)} = {x}."],
          ["A'(−{a}, {b}), A''(−{a}, −{b}).", "|AA''| = √(({=2*a})² + ({=2*b})²) = √{=4*(a*a+b*b)} = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, c: { min: 3, max: 8 }, x: "2 * c - a", d1: "c - a", d2: "2 * c + a", d3: "c + a", d4: "2 * c" },
        ["c > a + 1"],
        T("A({a}, {b}) noktasının x = {c} doğrusuna göre yansıması olan A' noktasının apsisi kaçtır?",
          "A' is the reflection of A({a}, {b}) in the line x = {c}. What is the x-coordinate of A'?",
          "A' ist das Spiegelbild von A({a}, {b}) an der Geraden x = {c}. Wie groß ist die x-Koordinate von A'?"),
        S(["Doğru, A ile A' arasındaki doğru parçasının orta dikmesidir: ({a} + x') / 2 = {c}.", "x' = 2 · {c} − {a} = {x}."],
          ["The line is the perpendicular bisector of AA': ({a} + x') / 2 = {c}.", "x' = 2 · {c} − {a} = {x}."],
          ["Die Gerade ist die Mittelsenkrechte von AA': ({a} + x') / 2 = {c}.", "x' = 2 · {c} − {a} = {x}."])),
      K({ a: { min: 2, max: 7 }, b: { min: 1, max: 6 }, x: "abs(a * a - b * b) / 2", d1: "a * b", d2: "abs(a * a - b * b)", d3: "(a * a + b * b) / 2", d4: "a * b / 2" },
        ["a > b"],
        T("A({a}, {b}) noktasının y = x doğrusuna göre yansıması A' noktasıdır. O başlangıç noktası olmak üzere taralı AOA' üçgeninin alanı kaç birimkaredir?",
          "A' is the reflection of A({a}, {b}) in the line y = x. With O the origin, what is the area of the shaded triangle AOA', in square units?",
          "A' ist das Spiegelbild von A({a}, {b}) an der Geraden y = x. O ist der Ursprung. Wie groß ist die schraffierte Dreiecksfläche AOA'?"),
        S(["y = x doğrusuna göre yansımada koordinatlar yer değiştirir: A'({b}, {a}).", "Alan = |{a} · {a} − {b} · {b}| / 2 = {x}."],
          ["Reflecting in y = x swaps the coordinates: A'({b}, {a}).", "Area = |{a} · {a} − {b} · {b}| / 2 = {x}."],
          ["Bei der Spiegelung an y = x tauschen die Koordinaten: A'({b}, {a}).", "Fläche = |{a} · {a} − {b} · {b}| / 2 = {x}."])),
      K({ a: { min: 2, max: 5 }, b: { min: 2, max: 4 }, m: { min: 3, max: 7 }, n: { min: 3, max: 7 }, x: "2 * m - a + 2 * n - b", d1: "m + n", d2: "2 * m + 2 * n", d3: "m - a + n - b", d4: "a + b" },
        ["m > a", "n > b", "m != n"],
        T("A({a}, {b}) noktasının M({m}, {n}) noktasına göre yansıması A'(x', y') noktasıdır. x' + y' toplamı kaçtır?",
          "A'(x', y') is the reflection of A({a}, {b}) in the point M({m}, {n}). What is x' + y'?",
          "A'(x', y') ist das Spiegelbild von A({a}, {b}) am Punkt M({m}, {n}). Wie groß ist x' + y'?"),
        S(["M, [AA'] doğru parçasının orta noktasıdır.", "x' = 2 · {m} − {a} = {=2*m-a}, y' = 2 · {n} − {b} = {=2*n-b}.", "x' + y' = {x}."],
          ["M is the midpoint of segment [AA'].", "x' = 2 · {m} − {a} = {=2*m-a}, y' = 2 · {n} − {b} = {=2*n-b}.", "x' + y' = {x}."],
          ["M ist der Mittelpunkt der Strecke [AA'].", "x' = 2 · {m} − {a} = {=2*m-a}, y' = 2 · {n} − {b} = {=2*n-b}.", "x' + y' = {x}."])),
    ],
  });

  // ---------- 2) Öteleme ----------
  add({
    id: "mat-10-oteleme", level: 1,
    ...K({ a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, p: { min: 1, max: 5 }, q: { min: 1, max: 5 }, x: "a + p + b + q", d1: "a + b", d2: "a + p", d3: "a + b + p - q", d4: "p + q" },
      ["p != q"],
      T("A({a}, {b}) noktası x ekseni yönünde {p} birim, y ekseni yönünde {q} birim ötelenerek A'(x', y') noktası elde ediliyor. x' + y' kaçtır?",
        "A({a}, {b}) is translated {p} units in the x-direction and {q} units in the y-direction to give A'(x', y'). What is x' + y'?",
        "A({a}, {b}) wird um {p} Einheiten in x-Richtung und {q} Einheiten in y-Richtung verschoben; es entsteht A'(x', y'). Wie groß ist x' + y'?"),
      S(["Ötelemede her noktaya aynı vektör eklenir: A'({a} + {p}, {b} + {q}) = ({=a+p}, {=b+q}).", "x' + y' = {x}."],
        ["In a translation every point is moved by the same vector: A'({a} + {p}, {b} + {q}) = ({=a+p}, {=b+q}).", "x' + y' = {x}."],
        ["Bei einer Verschiebung wird zu jedem Punkt derselbe Vektor addiert: A'({a} + {p}, {b} + {q}) = ({=a+p}, {=b+q}).", "x' + y' = {x}."])),
    // Kurgular: ötelenmiş nokta, öteleme miktarı, üçgenin ötelenmesi, art arda iki öteleme, robot
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, p: { min: 2, max: 6 }, q: { min: 1, max: 6 }, x: "p * q", d1: "p + q", d2: "p", d3: "q", d4: "p * q + 1" },
        ["p != q", "p * q != p + q"],
        T("Bir öteleme A({a}, {b}) noktasını A'({=a+p}, {=b+q}) noktasına taşıyor. Bu ötelemenin x ve y yönündeki miktarlarının çarpımı kaçtır?",
          "A translation takes A({a}, {b}) to A'({=a+p}, {=b+q}). What is the product of its x- and y-components?",
          "Eine Verschiebung bildet A({a}, {b}) auf A'({=a+p}, {=b+q}) ab. Wie groß ist das Produkt ihrer x- und y-Komponente?"),
        S(["x yönünde: {=a+p} − {a} = {p}; y yönünde: {=b+q} − {b} = {q}.", "Çarpım: {p} · {q} = {x}."],
          ["x-direction: {=a+p} − {a} = {p}; y-direction: {=b+q} − {b} = {q}.", "Product: {p} · {q} = {x}."],
          ["x-Richtung: {=a+p} − {a} = {p}; y-Richtung: {=b+q} − {b} = {q}.", "Produkt: {p} · {q} = {x}."])),
      K({ a: { min: 1, max: 3 }, b: { min: 1, max: 3 }, u: { min: 1, max: 3 }, w: { min: 2, max: 3 }, p: { min: 2, max: 5 }, q: { min: 1, max: 4 }, x: "b + w + q", d1: "b + w", d2: "b + q", d3: "a + u + p", d4: "b + w + q + 1" },
        ["p != q", "a + u + p != b + w + q"],
        T("Şekildeki ABC üçgeninde A({a}, {b}), B({=a+2}, {b}) ve C({=a+u}, {=b+w}) olarak verilmiştir. Üçgen, A noktası A'({=a+p}, {=b+q}) noktasına gelecek biçimde ötelenirse C noktasının görüntüsünün ordinatı kaç olur?",
          "In triangle ABC, A({a}, {b}), B({=a+2}, {b}) and C({=a+u}, {=b+w}). The triangle is translated so that A goes to A'({=a+p}, {=b+q}). What is the y-coordinate of the image of C?",
          "Im Dreieck ABC ist A({a}, {b}), B({=a+2}, {b}) und C({=a+u}, {=b+w}). Das Dreieck wird so verschoben, dass A auf A'({=a+p}, {=b+q}) fällt. Wie groß ist die y-Koordinate des Bildes von C?"),
        S(["Öteleme vektörü: ({p}, {q}).", "C' = ({=a+u} + {p}, {=b+w} + {q}) = ({=a+u+p}, {x})."],
          ["Translation vector: ({p}, {q}).", "C' = ({=a+u} + {p}, {=b+w} + {q}) = ({=a+u+p}, {x})."],
          ["Verschiebungsvektor: ({p}, {q}).", "C' = ({=a+u} + {p}, {=b+w} + {q}) = ({=a+u+p}, {x})."])),
      K({ i: { min: 1, max: 4 }, k: { min: 1, max: 2 }, P: "k * pick(i, 3, 4, 6, 8)", Q: "k * pick(i, 4, 3, 8, 6)", p1: { min: 1, max: 2 }, q1: { min: 1, max: 3 }, p2: "P - p1", q2: "Q - q1", x: "k * pick(i, 5, 5, 10, 10)", d1: "P + Q", d2: "x + 1", d3: "abs(P - Q) + 1", d4: "x * 2" },
        ["p2 > 0", "q2 > 0"],
        T("Bir nokta önce ({p1}, {q1}), sonra ({p2}, {q2}) vektörü kadar ötelenerek A noktasından C noktasına geliyor. |AC| kaç birimdir?",
          "A point is translated first by the vector ({p1}, {q1}) and then by ({p2}, {q2}), moving from A to C. How many units is |AC|?",
          "Ein Punkt wird zuerst um den Vektor ({p1}, {q1}) und dann um ({p2}, {q2}) verschoben und gelangt von A nach C. Wie viele Einheiten ist |AC| lang?"),
        S(["Art arda iki öteleme tek bir ötelemedir: ({p1} + {p2}, {q1} + {q2}) = ({P}, {Q}).", "|AC| = √({P}² + {Q}²) = {x}."],
          ["Two successive translations make one translation: ({p1} + {p2}, {q1} + {q2}) = ({P}, {Q}).", "|AC| = √({P}² + {Q}²) = {x}."],
          ["Zwei Verschiebungen nacheinander ergeben eine Verschiebung: ({p1} + {p2}, {q1} + {q2}) = ({P}, {Q}).", "|AC| = √({P}² + {Q}²) = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, p: { min: 4, max: 8 }, r: { min: 1, max: 3 }, q: { min: 2, max: 6 }, x: "a + p - r", d1: "a + p", d2: "a + p + r", d3: "p - r", d4: "b + q" },
        ["a + p - r != b + q"],
        T("Bir oyunda robot R({a}, {b}) karesinden yola çıkıyor; önce {p} birim sağa, sonra {q} birim yukarı, en son {r} birim sola gidip H noktasında duruyor. H noktasının apsisi kaçtır?",
          "In a game a robot starts at R({a}, {b}); it moves {p} units right, then {q} units up, and finally {r} units left, stopping at H. What is the x-coordinate of H?",
          "In einem Spiel startet ein Roboter bei R({a}, {b}); er fährt {p} Einheiten nach rechts, dann {q} nach oben und zuletzt {r} nach links und hält in H. Wie groß ist die x-Koordinate von H?"),
        S(["Sağa ve sola hareket yalnız apsisi değiştirir.", "{a} + {p} − {r} = {x}."],
          ["Moving right or left changes only the x-coordinate.", "{a} + {p} − {r} = {x}."],
          ["Bewegungen nach rechts oder links ändern nur die x-Koordinate.", "{a} + {p} − {r} = {x}."])),
    ],
  });

  // ---------- 3) Dönme ----------
  add({
    id: "mat-10-donme", level: 2,
    ...K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "(a * a + b * b) / 2", d1: "a * b", d2: "a * a + b * b", d3: "a * b / 2", d4: "(a + b) * (a + b) / 2" },
      ["a != b"],
      T("A({a}, {b}) noktası başlangıç noktası O etrafında saat yönünün tersine 90° döndürülerek A' noktası elde ediliyor. AOA' üçgeninin alanı kaç birimkaredir?",
        "A({a}, {b}) is rotated 90° anticlockwise about the origin O to give A'. What is the area of triangle AOA', in square units?",
        "A({a}, {b}) wird um 90° gegen den Uhrzeigersinn um den Ursprung O gedreht; es entsteht A'. Wie groß ist die Fläche des Dreiecks AOA'?"),
      S(["90° dönmede A'(−{b}, {a}) olur ve |OA| = |OA'|, m(AOA') = 90°.", "|OA|² = {a}² + {b}² = {=a*a+b*b}.", "Alan = |OA| · |OA'| / 2 = {=a*a+b*b} / 2 = {x}."],
        ["A 90° rotation gives A'(−{b}, {a}), with |OA| = |OA'| and m(AOA') = 90°.", "|OA|² = {a}² + {b}² = {=a*a+b*b}.", "Area = |OA| · |OA'| / 2 = {=a*a+b*b} / 2 = {x}."],
        ["Die Drehung um 90° ergibt A'(−{b}, {a}), mit |OA| = |OA'| und m(AOA') = 90°.", "|OA|² = {a}² + {b}² = {=a*a+b*b}.", "Fläche = |OA| · |OA'| / 2 = {=a*a+b*b} / 2 = {x}."])),
    // Kurgular: 90° dönmede alan, 180° dönmede uzaklık, saat yönünde 90°, bir nokta etrafında 180°, düzgün çokgenin dönme açısı
    scenarios: [
      {},
      K({ i: { min: 1, max: 5 }, k: { min: 1, max: 2 }, ...UCLU, x: "2 * c5", d1: "c5", d2: "2 * (a + b)", d3: "a + b", d4: "c5 + a" },
        [],
        T("A({a}, {b}) noktası başlangıç noktası etrafında 180° döndürülerek A' noktası elde ediliyor. |AA'| kaç birimdir?",
          "A({a}, {b}) is rotated 180° about the origin to give A'. How many units is |AA'|?",
          "A({a}, {b}) wird um 180° um den Ursprung gedreht; es entsteht A'. Wie viele Einheiten ist |AA'| lang?"),
        S(["180° dönmede A'(−{a}, −{b}) olur; O, [AA']'nün orta noktasıdır.", "|OA| = √({a}² + {b}²) = {c5}.", "|AA'| = 2 · {c5} = {x}."],
          ["A 180° rotation gives A'(−{a}, −{b}); O is the midpoint of [AA'].", "|OA| = √({a}² + {b}²) = {c5}.", "|AA'| = 2 · {c5} = {x}."],
          ["Die Drehung um 180° ergibt A'(−{a}, −{b}); O ist der Mittelpunkt von [AA'].", "|OA| = √({a}² + {b}²) = {c5}.", "|AA'| = 2 · {c5} = {x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "b", d1: "a", d2: "a + b", d3: "b + 1", d4: "2 * b" },
        ["a != b", "a != b + 1", "a + b != 2 * b"],
        T("A({a}, {b}) noktası başlangıç noktası etrafında saat yönünde 90° döndürülerek A'(x', y') noktası elde ediliyor. x' kaçtır?",
          "A({a}, {b}) is rotated 90° clockwise about the origin to give A'(x', y'). What is x'?",
          "A({a}, {b}) wird um 90° im Uhrzeigersinn um den Ursprung gedreht; es entsteht A'(x', y'). Wie groß ist x'?"),
        S(["Saat yönünde 90° dönmede (x, y) → (y, −x).", "A'({b}, −{a}) ⇒ x' = {x}."],
          ["A 90° clockwise rotation sends (x, y) to (y, −x).", "A'({b}, −{a}) ⇒ x' = {x}."],
          ["Eine Drehung um 90° im Uhrzeigersinn bildet (x, y) auf (y, −x) ab.", "A'({b}, −{a}) ⇒ x' = {x}."])),
      K({ a: { min: 2, max: 4 }, b: { min: 2, max: 4 }, m: { min: 3, max: 7 }, n: { min: 3, max: 7 }, x: "(2 * m - a) * (2 * n - b)", d1: "m * n", d2: "(2 * m + a) * (2 * n + b)", d3: "(m - a) * (n - b)", d4: "(2 * m - a) + (2 * n - b)" },
        ["m > a", "n > b", "m != n"],
        T("A({a}, {b}) noktası M({m}, {n}) noktası etrafında 180° döndürülerek A'(x', y') noktası elde ediliyor. x' · y' çarpımı kaçtır?",
          "A({a}, {b}) is rotated 180° about M({m}, {n}) to give A'(x', y'). What is x' · y'?",
          "A({a}, {b}) wird um 180° um M({m}, {n}) gedreht; es entsteht A'(x', y'). Wie groß ist x' · y'?"),
        S(["Bir nokta etrafında 180° dönme, o noktaya göre yansımadır: M, [AA']'nün orta noktasıdır.", "x' = 2 · {m} − {a} = {=2*m-a}, y' = 2 · {n} − {b} = {=2*n-b}.", "x' · y' = {x}."],
          ["A 180° rotation about a point is a reflection in that point: M is the midpoint of [AA'].", "x' = 2 · {m} − {a} = {=2*m-a}, y' = 2 · {n} − {b} = {=2*n-b}.", "x' · y' = {x}."],
          ["Eine Drehung um 180° um einen Punkt ist die Spiegelung an diesem Punkt: M ist der Mittelpunkt von [AA'].", "x' = 2 · {m} − {a} = {=2*m-a}, y' = 2 · {n} − {b} = {=2*n-b}.", "x' · y' = {x}."])),
      K({ n: { values: [5, 6, 8, 9, 10, 12] }, x: "360 / n", d1: "180 / n", d2: "180 - 360 / n", d3: "720 / n", d4: "360 / n + 30" },
        [],
        T("Şekildeki düzgün {n}-gen, merkezi etrafında saat yönünün tersine döndürülüyor. Kendisiyle ilk kez çakışması için en az kaç derece döndürülmelidir?",
          "The regular {n}-gon in the figure is rotated anticlockwise about its centre. By at least how many degrees must it be turned to land on itself for the first time?",
          "Das abgebildete regelmäßige {n}-Eck wird gegen den Uhrzeigersinn um seinen Mittelpunkt gedreht. Um wie viel Grad muss es mindestens gedreht werden, bis es erstmals mit sich selbst zur Deckung kommt?"),
        S(["Bir köşe, komşu köşenin yerine geldiğinde çokgen kendisiyle çakışır.", "Merkez açısı: 360° / {n} = {x}°."],
          ["The polygon lands on itself when a vertex moves to the next vertex.", "Central angle: 360° / {n} = {x}°."],
          ["Das Vieleck deckt sich mit sich selbst, wenn eine Ecke auf die nächste fällt.", "Mittelpunktswinkel: 360° / {n} = {x}°."]), { unit: "°" }),
    ],
  });
})();
