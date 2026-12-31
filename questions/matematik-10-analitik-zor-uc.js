// MATEMATİK · 10. sınıf (Maarif MAT.10.6 analitik inceleme: iki nokta arası uzaklık, doğru parçasını oranla bölen
// nokta, eğim, paralel, kesişen ve çakışık doğrular), zor düzey: parametreli doğru çiftleri, eşit uzaklık koşulları,
// oranla bölen noktayla eksen ve doğru kesişimleri (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-analitik-zor-uc.js parametreyi tek tek dener, doğruların
// katsayılarını karşılaştırır, noktaları tarayıp uzaklıkları ölçer ve bölen noktayı vektörle kurar.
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
  // koordinat düzlemi: noktalar [x, y, ad], doğru parçaları [[x1, y1, x2, y2]], doğrular [m, n] (y = mx + n)
  const duzlem = (f, N, P, D, not) => {
    const xs = N.map((p) => p[0]).concat(P.flatMap((p) => [p[0], p[2]]), [0]), ys = N.map((p) => p[1]).concat(P.flatMap((p) => [p[1], p[3]]), [0]);
    const rx = Math.max(...xs) - Math.min(...xs), ry = Math.max(...ys) - Math.min(...ys), xa = Math.min(...xs) - 2, xb = Math.max(...xs) + Math.max(2, 0.12 * rx), ya = Math.min(...ys) - 2, yb = Math.max(...ys) + Math.max(4, 0.2 * ry);
    return grafik(f, (D || []).map(([m, n]) => [(x) => m * x + n, xa, xb]), { x: [xa, xb], y: [ya, yb], nokta: N, kesen: P, not });
  };

  const SEKIL = {
    "mat-10-dogru-parametre-zor": [
      (v, f) => kutu(f, ["(m − " + v.p + ")x + " + v.q + "y = " + v.c, v.k * (v.m0 - v.p) + "x + (m " + (v.s < 0 ? "− " + -v.s : "+ " + v.s) + ")y = " + v.k * v.c, L(f, "iki doğru çakışık", "the two lines coincide", "die Geraden fallen zusammen")]),
      (v, f) => kutu(f, [v.a + "x + my = " + v.c1, "mx + " + v.b + "y = " + v.c2, L(f, "doğrular paralel, m > 0", "parallel lines, m > 0", "parallele Geraden, m > 0")]),
      (v, f) => duzlem(f, [[v.x0, v.x0, ""]], [], [[1, 0], [v.k, v.q]], L(f, "K: kesim noktası; y = x ve y = " + v.k + "x − " + -v.q, "K: meeting point; y = x and y = " + v.k + "x − " + -v.q, "K: Schnittpunkt; y = x und y = " + v.k + "x − " + -v.q)),
      (v, f) => duzlem(f, [[0, v.n, "A"], [1, v.m + v.n, "B"]], [[0, v.n, 1, v.m + v.n]], [], "C(t, t² + " + v.c + ")"),
      (v, f) => duzlem(f, [[v.a, v.b, "P"]], [], [[-1, v.a + v.b]], L(f, "eksenleri kestiği noktalar eşit uzaklıkta", "equal intercepts on the axes", "gleiche Achsenabschnitte")),
    ],
    "mat-10-esit-uzaklik-zor": [
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.b1, v.b2, "B"]], [], [[1, 0]], L(f, "P noktası y = x doğrusu üzerinde", "P lies on the line y = x", "P liegt auf y = x")),
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.b1, v.b2, "B"]], [], [], L(f, "P noktası y ekseni üzerinde", "P lies on the y-axis", "P liegt auf der y-Achse")),
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.b1, v.b2, "B"]], [[v.a1, v.a2, v.b1, v.b2]], [[0, v.h]], "y = " + v.h),
      (v, f) => duzlem(f, [[0, 0, "O"], [2 * v.a, 0, "A"], [0, 2 * v.b, "B"]], [[0, 0, 2 * v.a, 0], [0, 0, 0, 2 * v.b], [2 * v.a, 0, 0, 2 * v.b]], []),
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.b1, v.b2, "B"]], [[v.a1, v.a2, v.b1, v.b2]], [], L(f, "A ve B'ye eşit uzaklıktaki noktalar", "points equidistant from A and B", "Punkte gleich weit von A und B")),
    ],
    "mat-10-oranli-nokta-zor": [
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.b1, v.b2, "B"]], [[v.a1, v.a2, v.b1, v.b2]], []),
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.b1, v.b2, "B"], [v.c1, v.c2, "C"]], [[v.a1, v.a2, v.b1, v.b2], [v.b1, v.b2, v.c1, v.c2], [v.c1, v.c2, v.a1, v.a2]], [], L(f, "|AP| : |PB| = 1 : 2, Q: [PC] orta noktası", "|AP| : |PB| = 1 : 2, Q: midpoint of [PC]", "|AP| : |PB| = 1 : 2, Q: Mitte von [PC]")),
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.b1, v.b2, "B"]], [[v.a1, v.a2, v.b1, v.b2]], [[1, 0]], "y = x"),
      (v, f) => duzlem(f, [[v.a1, v.a2, "A"], [v.a1 + 3 * v.L, v.a2 + 4 * v.L, "B"]], [[v.a1, v.a2, v.a1 + 3 * v.L, v.a2 + 4 * v.L]], [], "|AP| = " + v.d),
      (v, f) => duzlem(f, [[0, 0, "O"], [v.a1, v.a2, "A"], [v.b1, v.b2, "B"]], [[0, 0, v.a1, v.a2], [0, 0, v.b1, v.b2], [v.a1, v.a2, v.b1, v.b2]], [], L(f, "Alan(OAP) = " + v.m + " · Alan(OPB)", "Area(OAP) = " + v.m + " · Area(OPB)", "Fläche(OAP) = " + v.m + " · Fläche(OPB)")),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Parametreli doğru çiftleri ----------
  add({
    id: "mat-10-dogru-parametre-zor", topic: "mat-analitik", level: 3, kesir: true,
    ...K({ m0: { min: 3, max: 9 }, p: { min: 1, max: 5 }, q: { min: 1, max: 4 }, k: { min: 2, max: 3 }, c: { min: 1, max: 9 }, s: "k * q - m0", x: "m0", d1: "abs(p - k * q)", d2: "m0 + 1", d3: "k * q", d4: "m0 + p" }, ["m0 > p", "s != 0", "p != k * q", "p - k * q != m0"],
      T("Şekildeki (m − {p})x + {q}y = {c} ve {=k*(m0-p)}x + (m {if:s < 0|− {=-s}|+ {s}})y = {=k*c} doğruları çakışık olduğuna göre m kaçtır?",
        "The lines (m − {p})x + {q}y = {c} and {=k*(m0-p)}x + (m {if:s < 0|− {=-s}|+ {s}})y = {=k*c} in the figure coincide. What is m?",
        "Die Geraden (m − {p})x + {q}y = {c} und {=k*(m0-p)}x + (m {if:s < 0|− {=-s}|+ {s}})y = {=k*c} der Abbildung fallen zusammen. Wie groß ist m?"),
      S(["Çakışık doğrularda bütün katsayılar aynı oranla orantılıdır; sabitlerin oranı {c} / {=k*c} = 1/{k}.", "y katsayıları: {q} / (m {if:s < 0|− {=-s}|+ {s}}) = 1/{k}, yani m {if:s < 0|− {=-s}|+ {s}} = {=k*q}; m = {x}.", "Denetim: x katsayıları ({x} − {p}) / {=k*(m0-p)} = 1/{k}; m = {=p-k*q} ise doğrular yalnız paraleldir."],
        ["For coinciding lines all coefficients are in the same ratio; the constants give {c} / {=k*c} = 1/{k}.", "y-coefficients: {q} / (m {if:s < 0|− {=-s}|+ {s}}) = 1/{k}, so m {if:s < 0|− {=-s}|+ {s}} = {=k*q}; m = {x}.", "Check: x-coefficients ({x} − {p}) / {=k*(m0-p)} = 1/{k}; for m = {=p-k*q} the lines are only parallel."],
        ["Bei zusammenfallenden Geraden stehen alle Koeffizienten im selben Verhältnis; die Konstanten ergeben {c} / {=k*c} = 1/{k}.", "y-Koeffizienten: {q} / (m {if:s < 0|− {=-s}|+ {s}}) = 1/{k}, also m {if:s < 0|− {=-s}|+ {s}} = {=k*q}; m = {x}.", "Probe: x-Koeffizienten ({x} − {p}) / {=k*(m0-p)} = 1/{k}; für m = {=p-k*q} sind sie nur parallel."])),
    // Kurgular: çakışık doğrularda parametre, paralel doğrularda pozitif parametre, y = x üzerinde kesişen doğrular, doğrudaki paraboldeki nokta, eşit eksen kesimli doğrunun üçgeni
    scenarios: [
      {},
      K({ m0: { min: 2, max: 12 }, a: { min: 1, max: 6 }, b: "m0 * m0 / a", c1: { min: 1, max: 9 }, c2: { min: 1, max: 9 }, x: "m0", d1: "a + b", d2: "m0 + 1", d3: "2 * m0", d4: "m0 * m0" }, ["(m0 * m0) % a == 0", "c2 * a != c1 * m0"],
        T("Şekildeki {a}x + my = {c1} ve mx + {b}y = {c2} doğruları paraleldir ve m > 0'dır. m kaçtır?",
          "The lines {a}x + my = {c1} and mx + {b}y = {c2} in the figure are parallel and m > 0. What is m?",
          "Die Geraden {a}x + my = {c1} und mx + {b}y = {c2} der Abbildung sind parallel, und m > 0. Wie groß ist m?"),
        S(["Paralel doğrularda x ve y katsayıları orantılıdır: {a} / m = m / {b}.", "m² = {a} · {b} = {=m0*m0}; m > 0 için m = {m0}.", "Sabitlerin oranı farklı olduğundan doğrular çakışmaz; m = {x}."],
          ["Parallel lines have proportional x- and y-coefficients: {a} / m = m / {b}.", "m² = {a} · {b} = {=m0*m0}; with m > 0, m = {m0}.", "The constants are in a different ratio, so the lines do not coincide; m = {x}."],
          ["Parallele Geraden haben proportionale Koeffizienten: {a} / m = m / {b}.", "m² = {a} · {b} = {=m0*m0}; mit m > 0 ist m = {m0}.", "Die Konstanten stehen in anderem Verhältnis, also nicht zusammenfallend; m = {x}."])),
      K({ x0: { min: 2, max: 9 }, k: { min: 2, max: 5 }, m0: { min: 2, max: 6 }, q: "x0 * (1 - k)", p: "x0 * (1 - m0)", x: "m0", d1: "m0 + 1", d2: "k", d3: "k + m0", d4: "x0" }, ["m0 != k"],
        T("y = mx − {=-p} ve y = {k}x − {=-q} doğruları y = x doğrusu üzerindeki bir K noktasında kesişiyor (şekil). m kaçtır?",
          "The lines y = mx − {=-p} and y = {k}x − {=-q} meet at a point K on the line y = x (figure). What is m?",
          "Die Geraden y = mx − {=-p} und y = {k}x − {=-q} schneiden sich in einem Punkt K auf y = x (Abbildung). Wie groß ist m?"),
        S(["K = (t, t) ikinci doğrudadır: t = {k}t − {=-q}, t = {x0}.", "K = ({x0}, {x0}) birinci doğrudadır: {x0} = {x0}m − {=-p}.", "m = {x}."],
          ["K = (t, t) lies on the second line: t = {k}t − {=-q}, t = {x0}.", "K = ({x0}, {x0}) lies on the first line: {x0} = {x0}m − {=-p}.", "m = {x}."],
          ["K = (t, t) liegt auf der zweiten Geraden: t = {k}t − {=-q}, t = {x0}.", "K = ({x0}, {x0}) liegt auf der ersten: {x0} = {x0}m − {=-p}.", "m = {x}."])),
      K({ n: { min: 1, max: 6 }, r1: { min: 1, max: 5 }, g: { min: 1, max: 5 }, r2: "r1 + g", m: "r1 + r2", c: "n + r1 * r2", x: "r2", d1: "r1", d2: "m", d3: "r1 * r2", d4: "r2 + 1" }, [],
        T("A(0, {n}), B(1, {=m+n}) ve C(t, t² + {c}) noktaları aynı doğru üzerindedir (şekil). t'nin alabileceği en büyük değer kaçtır?",
          "The points A(0, {n}), B(1, {=m+n}) and C(t, t² + {c}) lie on one line (figure). What is the largest possible value of t?",
          "Die Punkte A(0, {n}), B(1, {=m+n}) und C(t, t² + {c}) liegen auf einer Geraden (Abbildung). Welchen größten Wert kann t haben?"),
        S(["AB doğrusunun eğimi {m}; denklemi y = {m}x + {n}.", "C bu doğrudaysa t² + {c} = {m}t + {n}, yani t² − {m}t + {=r1*r2} = 0.", "(t − {r1})(t − {r2}) = 0; en büyük değer t = {x}."],
          ["Line AB has slope {m}; its equation is y = {m}x + {n}.", "C on it means t² + {c} = {m}t + {n}, i.e. t² − {m}t + {=r1*r2} = 0.", "(t − {r1})(t − {r2}) = 0; the largest value is t = {x}."],
          ["Die Gerade AB hat Steigung {m}; Gleichung y = {m}x + {n}.", "C darauf heißt t² + {c} = {m}t + {n}, also t² − {m}t + {=r1*r2} = 0.", "(t − {r1})(t − {r2}) = 0; der größte Wert ist t = {x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "(a + b) * (a + b) / 2", d1: "(a + b) * (a + b)", d2: "a * b", d3: "(a + b) * (a + b) / 4", d4: "a + b" }, [],
        T("P({a}, {b}) noktasından geçen bir doğru, eksenleri başlangıç noktasından eşit uzaklıktaki pozitif noktalarda kesiyor (şekil). Bu doğrunun eksenlerle oluşturduğu üçgenin alanı kaç birim karedir?",
          "A line through P({a}, {b}) cuts both axes at positive points equally far from the origin (figure). What is the area of the triangle it forms with the axes?",
          "Eine Gerade durch P({a}, {b}) schneidet beide Achsen in positiven, gleich weit vom Ursprung entfernten Punkten (Abbildung). Welchen Flächeninhalt hat das Dreieck mit den Achsen?"),
        S(["Eksen kesimleri eşit ve pozitif ise doğru x + y = k biçimindedir; eğimi −1.", "P üzerinde olduğundan k = {a} + {b} = {=a+b}.", "Alan {=a+b} · {=a+b} / 2 = {x:k} birim kare."],
          ["Equal positive intercepts mean the line is x + y = k, with slope −1.", "P lies on it, so k = {a} + {b} = {=a+b}.", "Area {=a+b} · {=a+b} / 2 = {x:k} square units."],
          ["Gleiche positive Achsenabschnitte heißen x + y = k, Steigung −1.", "P liegt darauf, also k = {a} + {b} = {=a+b}.", "Fläche {=a+b} · {=a+b} / 2 = {x:k} Flächeneinheiten."])),
    ],
  });

  // ---------- 2) Eşit uzaklık ----------
  const EU = { a1: { min: 0, max: 9 }, a2: { min: 0, max: 9 }, b1: { min: 0, max: 9 }, b2: { min: 0, max: 9 }, Nn: "b1 * b1 + b2 * b2 - a1 * a1 - a2 * a2" };
  add({
    id: "mat-10-esit-uzaklik-zor", topic: "mat-analitik", level: 3, kesir: true,
    ...K({ ...EU, D: "2 * (b1 + b2 - a1 - a2)", x: "Nn / D", d1: "Nn / D + 1", d2: "2 * Nn / D", d3: "Nn / D + 2", d4: "abs(a1 - b1) + 1" }, ["D != 0", "Nn % D == 0", "Nn / D >= 1"],
      T("A({a1}, {a2}) ve B({b1}, {b2}) noktalarına eşit uzaklıkta olan P noktası y = x doğrusu üzerindedir (şekil). P noktasının apsisi kaçtır?",
        "Point P is equidistant from A({a1}, {a2}) and B({b1}, {b2}) and lies on the line y = x (figure). What is the x-coordinate of P?",
        "Der Punkt P ist von A({a1}, {a2}) und B({b1}, {b2}) gleich weit entfernt und liegt auf y = x (Abbildung). Welche x-Koordinate hat P?"),
      S(["P = (t, t): (t − {a1})² + (t − {a2})² = (t − {b1})² + (t − {b2})².", "t² terimleri sadeleşir: {D}t = {Nn}.", "t = {x:k}."],
        ["P = (t, t): (t − {a1})² + (t − {a2})² = (t − {b1})² + (t − {b2})².", "The t² terms cancel: {D}t = {Nn}.", "t = {x:k}."],
        ["P = (t, t): (t − {a1})² + (t − {a2})² = (t − {b1})² + (t − {b2})².", "Die t²-Terme fallen weg: {D}t = {Nn}.", "t = {x:k}."])),
    // Kurgular: y = x üzerinde eşit uzaklıktaki nokta, y ekseni üzerinde eşit uzaklıktaki nokta, yatay doğruda ikizkenar üçgenin tepesi, dik üçgenin üç köşesine eşit uzak nokta, eşit uzaklıktaki noktaların doğrusunun eğimi
    scenarios: [
      {},
      K({ ...EU, D: "2 * (b2 - a2)", x: "Nn / D", d1: "Nn / D + 1", d2: "2 * Nn / D", d3: "Nn / D + 2", d4: "abs(a2 - b2) + 1" }, ["D != 0", "Nn % D == 0", "Nn / D >= 1"],
        T("y ekseni üzerindeki P noktası A({a1}, {a2}) ve B({b1}, {b2}) noktalarına eşit uzaklıktadır (şekil). P noktasının ordinatı kaçtır?",
          "A point P on the y-axis is equidistant from A({a1}, {a2}) and B({b1}, {b2}) (figure). What is the y-coordinate of P?",
          "Ein Punkt P auf der y-Achse ist von A({a1}, {a2}) und B({b1}, {b2}) gleich weit entfernt (Abbildung). Welche y-Koordinate hat P?"),
        S(["P = (0, s): {a1}² + (s − {a2})² = {b1}² + (s − {b2})².", "s² terimleri sadeleşir: {D}s = {Nn}.", "s = {x:k}."],
          ["P = (0, s): {a1}² + (s − {a2})² = {b1}² + (s − {b2})².", "The s² terms cancel: {D}s = {Nn}.", "s = {x:k}."],
          ["P = (0, s): {a1}² + (s − {a2})² = {b1}² + (s − {b2})².", "Die s²-Terme fallen weg: {D}s = {Nn}.", "s = {x:k}."])),
      K({ ...EU, h: { min: 1, max: 6 }, Nh: "b1 * b1 + (b2 - h) * (b2 - h) - a1 * a1 - (a2 - h) * (a2 - h)", D: "2 * (b1 - a1)", x: "Nh / D", d1: "Nh / D + 1", d2: "(a1 + b1) / 2", d3: "Nh / D + 2", d4: "2 * Nh / D" }, ["D != 0", "Nh % D == 0", "Nh / D >= 1"],
        T("Tabanı [AB] olan ACB ikizkenar üçgeninde A({a1}, {a2}), B({b1}, {b2}) ve tepe noktası C, y = {h} doğrusu üzerindedir (şekil). C noktasının apsisi kaçtır?",
          "In the isosceles triangle ACB with base [AB], A({a1}, {a2}), B({b1}, {b2}) and the apex C lies on the line y = {h} (figure). What is the x-coordinate of C?",
          "Im gleichschenkligen Dreieck ACB mit Basis [AB] ist A({a1}, {a2}), B({b1}, {b2}), und die Spitze C liegt auf y = {h} (Abbildung). Welche x-Koordinate hat C?"),
        S(["C = (t, {h}) ve |CA| = |CB|.", "(t − {a1})² + ({h} − {a2})² = (t − {b1})² + ({h} − {b2})²; t² sadeleşince {D}t = {Nh}.", "t = {x:k}."],
          ["C = (t, {h}) and |CA| = |CB|.", "(t − {a1})² + ({h} − {a2})² = (t − {b1})² + ({h} − {b2})²; after t² cancels, {D}t = {Nh}.", "t = {x:k}."],
          ["C = (t, {h}) und |CA| = |CB|.", "(t − {a1})² + ({h} − {a2})² = (t − {b1})² + ({h} − {b2})²; ohne t² bleibt {D}t = {Nh}.", "t = {x:k}."])),
      K({ j: { min: 1, max: 5 }, k: { min: 1, max: 3 }, pa: "pick(j, 3, 5, 8, 7, 20)", pb: "pick(j, 4, 12, 15, 24, 21)", pc: "pick(j, 5, 13, 17, 25, 29)", a: "k * pa", b: "k * pb", x: "k * pc", d1: "k * (pa + pb)", d2: "2 * k * pc", d3: "k * pc + k", d4: "k * pb" }, [],
        T("Köşeleri O(0, 0), A({=2*a}, 0) ve B(0, {=2*b}) olan üçgenin üç köşesine eşit uzaklıktaki noktanın bu köşelere uzaklığı kaç birimdir? (şekil)",
          "What is the distance from the point equidistant from all three vertices O(0, 0), A({=2*a}, 0) and B(0, {=2*b}) to these vertices? (figure)",
          "Wie weit ist der Punkt, der von den Ecken O(0, 0), A({=2*a}, 0) und B(0, {=2*b}) gleich weit entfernt ist, von ihnen entfernt? (Abbildung)"),
        S(["O ile A'ya eşit uzak noktalar x = {a}, O ile B'ye eşit uzak noktalar y = {b} doğrusundadır.", "Aranan nokta M({a}, {b}); bu nokta [AB] kenarının orta noktasıdır.", "|MO| = √({a}² + {b}²) = {x}."],
          ["Points equally far from O and A lie on x = {a}; from O and B on y = {b}.", "The point is M({a}, {b}), the midpoint of side [AB].", "|MO| = √({a}² + {b}²) = {x}."],
          ["Gleich weit von O und A liegt auf x = {a}, von O und B auf y = {b}.", "Der Punkt ist M({a}, {b}), die Mitte von [AB].", "|MO| = √({a}² + {b}²) = {x}."])),
      K({ a1: { min: 0, max: 5 }, u: { min: 1, max: 6 }, a2: { min: 5, max: 9 }, w: { min: 1, max: 5 }, b1: "a1 + u", b2: "a2 - w", x: "u / w", d1: "w / u", d2: "u / w + 1", d3: "(u + w) / 2", d4: "2 * u / w" }, [],
        T("A({a1}, {a2}) ve B({b1}, {b2}) noktalarına eşit uzaklıktaki bütün noktalar bir doğru oluşturur (şekil). Bu doğrunun eğimi kaçtır?",
          "All points equidistant from A({a1}, {a2}) and B({b1}, {b2}) form a line (figure). What is its slope?",
          "Alle Punkte, die von A({a1}, {a2}) und B({b1}, {b2}) gleich weit entfernt sind, bilden eine Gerade (Abbildung). Welche Steigung hat sie?"),
        S(["Bu doğru [AB] doğru parçasına diktir ve orta noktasından geçer.", "AB'nin eğimi ({b2} − {a2}) / ({b1} − {a1}) = −{w}/{u}.", "Dik doğrunun eğimi {u}/{w} = {x:k}."],
          ["This line is perpendicular to [AB] and passes through its midpoint.", "Slope of AB: ({b2} − {a2}) / ({b1} − {a1}) = −{w}/{u}.", "The perpendicular slope is {u}/{w} = {x:k}."],
          ["Diese Gerade steht senkrecht auf [AB] und geht durch dessen Mitte.", "Steigung von AB: ({b2} − {a2}) / ({b1} − {a1}) = −{w}/{u}.", "Die senkrechte Steigung ist {u}/{w} = {x:k}."])),
    ],
  });

  // ---------- 3) Oranla bölen nokta ----------
  add({
    id: "mat-10-oranli-nokta-zor", topic: "mat-analitik", level: 3, kesir: true,
    ...K({ m: { min: 1, max: 4 }, n: { min: 1, max: 4 }, u: { min: 1, max: 3 }, a1: { min: 0, max: 12 }, b1: { min: 0, max: 12 }, a2: "m * u", b2: "0 - n * u", x: "(n * a1 + m * b1) / (m + n)", d1: "(a1 + b1) / 2", d2: "x + 1", d3: "(m * a1 + n * b1) / (m + n)", d4: "x + 2" }, ["m != n", "(n * a1 + m * b1) % (m + n) == 0", "x >= 1", "a1 != b1"],
      T("A({a1}, {a2}) ve B({b1}, −{=n*u}) noktalarını birleştiren [AB] doğru parçası x eksenini hangi noktada keser? Bu noktanın apsisi kaçtır? (şekil)",
        "Where does segment [AB] joining A({a1}, {a2}) and B({b1}, −{=n*u}) cross the x-axis? Give the x-coordinate of that point. (figure)",
        "Wo schneidet die Strecke [AB] von A({a1}, {a2}) nach B({b1}, −{=n*u}) die x-Achse? Gib die x-Koordinate an. (Abbildung)"),
      S(["A'nın x eksenine uzaklığı {a2}, B'ninki {=n*u}; kesim noktası P, [AB]'yi |AP| : |PB| = {a2} : {=n*u} = {m} : {n} oranında böler.", "P'nin apsisi ({n} · {a1} + {m} · {b1}) / ({m} + {n}).", "Apsis {x:k}."],
        ["A is {a2} from the x-axis and B is {=n*u}; the crossing P divides [AB] as |AP| : |PB| = {a2} : {=n*u} = {m} : {n}.", "The x-coordinate of P is ({n} · {a1} + {m} · {b1}) / ({m} + {n}).", "It is {x:k}."],
        ["A hat Abstand {a2} von der x-Achse, B hat {=n*u}; der Schnittpunkt P teilt [AB] im Verhältnis |AP| : |PB| = {a2} : {=n*u} = {m} : {n}.", "Die x-Koordinate von P ist ({n} · {a1} + {m} · {b1}) / ({m} + {n}).", "Sie ist {x:k}."])),
    // Kurgular: x eksenini kesen doğru parçasında bölme oranı, bölen noktayla üçüncü köşe arasındaki orta nokta, y = x doğrusunun ayırdığı oran, verilen uzaklıktaki iç nokta, alan oranından bölen nokta
    scenarios: [
      {},
      K({ a1: { min: 0, max: 12 }, a2: { min: 0, max: 12 }, b1: { min: 0, max: 12 }, b2: { min: 0, max: 12 }, c1: { min: 0, max: 12 }, c2: { min: 0, max: 12 }, x: "((2 * a1 + b1) / 3 + c1) / 2 + ((2 * a2 + b2) / 3 + c2) / 2", d1: "((a1 + 2 * b1) / 3 + c1) / 2 + ((a2 + 2 * b2) / 3 + c2) / 2", d2: "x + 1", d3: "(a1 + b1 + c1 + a2 + b2 + c2) / 3", d4: "x + 1 / 2" }, ["(2 * a1 + b1) % 3 == 0", "(2 * a2 + b2) % 3 == 0", "a1 != b1"],
        T("Şekildeki üçgende A({a1}, {a2}), B({b1}, {b2}), C({c1}, {c2}); P noktası [AB] üzerinde ve |AP| : |PB| = 1 : 2, Q ise [PC] doğru parçasının orta noktasıdır. Q noktasının koordinatları toplamı kaçtır?",
          "In the triangle in the figure A({a1}, {a2}), B({b1}, {b2}), C({c1}, {c2}); P lies on [AB] with |AP| : |PB| = 1 : 2, and Q is the midpoint of [PC]. What is the sum of the coordinates of Q?",
          "Im Dreieck der Abbildung ist A({a1}, {a2}), B({b1}, {b2}), C({c1}, {c2}); P liegt auf [AB] mit |AP| : |PB| = 1 : 2, und Q ist die Mitte von [PC]. Wie groß ist die Koordinatensumme von Q?"),
        S(["P = ((2 · {a1} + {b1}) / 3, (2 · {a2} + {b2}) / 3) = ({=(2*a1+b1)/3}, {=(2*a2+b2)/3}).", "Q = (({=(2*a1+b1)/3} + {c1}) / 2, ({=(2*a2+b2)/3} + {c2}) / 2).", "Koordinatlar toplamı {x:k}."],
          ["P = ((2 · {a1} + {b1}) / 3, (2 · {a2} + {b2}) / 3) = ({=(2*a1+b1)/3}, {=(2*a2+b2)/3}).", "Q = (({=(2*a1+b1)/3} + {c1}) / 2, ({=(2*a2+b2)/3} + {c2}) / 2).", "The coordinates add up to {x:k}."],
          ["P = ((2 · {a1} + {b1}) / 3, (2 · {a2} + {b2}) / 3) = ({=(2*a1+b1)/3}, {=(2*a2+b2)/3}).", "Q = (({=(2*a1+b1)/3} + {c1}) / 2, ({=(2*a2+b2)/3} + {c2}) / 2).", "Koordinatensumme {x:k}."])),
      K({ a1: { min: 0, max: 5 }, ga: { min: 1, max: 6 }, b2: { min: 0, max: 5 }, gb: { min: 1, max: 6 }, a2: "a1 + ga", b1: "b2 + gb", x: "ga / gb", d1: "gb / ga", d2: "ga / (ga + gb)", d3: "ga / gb + 1", d4: "2 * ga / gb" }, ["ga != gb"],
        T("A({a1}, {a2}) ve B({b1}, {b2}) noktalarını birleştiren [AB] doğru parçası y = x doğrusunu P noktasında kesiyor (şekil). |AP| / |PB| oranı kaçtır?",
          "Segment [AB] joining A({a1}, {a2}) and B({b1}, {b2}) meets the line y = x at P (figure). What is the ratio |AP| / |PB|?",
          "Die Strecke [AB] von A({a1}, {a2}) nach B({b1}, {b2}) trifft die Gerade y = x in P (Abbildung). Wie groß ist |AP| / |PB|?"),
        S(["P = ((k · {b1} + {a1}) / (k + 1), (k · {b2} + {a2}) / (k + 1)), k = |AP| / |PB|.", "P, y = x üzerinde: k · {b1} + {a1} = k · {b2} + {a2}, yani {gb}k = {ga}.", "k = {x:k}."],
          ["P = ((k · {b1} + {a1}) / (k + 1), (k · {b2} + {a2}) / (k + 1)) with k = |AP| / |PB|.", "P on y = x: k · {b1} + {a1} = k · {b2} + {a2}, so {gb}k = {ga}.", "k = {x:k}."],
          ["P = ((k · {b1} + {a1}) / (k + 1), (k · {b2} + {a2}) / (k + 1)) mit k = |AP| / |PB|.", "P auf y = x: k · {b1} + {a1} = k · {b2} + {a2}, also {gb}k = {ga}.", "k = {x:k}."])),
      K({ a1: { min: 0, max: 6 }, a2: { min: 0, max: 6 }, L: { min: 2, max: 4 }, e: { min: 1, max: 3 }, d: "5 * e", x: "a1 + a2 + 7 * e", d1: "a1 + a2 + 5 * e", d2: "a1 + a2 + 7 * e + 7", d3: "a1 + a2 + 7 * L", d4: "a1 + a2 + 7 * e - 7" }, ["e < L"],
        T("A({a1}, {a2}) ve B({=a1+3*L}, {=a2+4*L}) noktaları veriliyor. [AB] üzerindeki P noktası için |AP| = {d} birimdir (şekil). P noktasının koordinatları toplamı kaçtır?",
          "A({a1}, {a2}) and B({=a1+3*L}, {=a2+4*L}) are given. A point P on [AB] has |AP| = {d} units (figure). What is the sum of the coordinates of P?",
          "Gegeben sind A({a1}, {a2}) und B({=a1+3*L}, {=a2+4*L}). Ein Punkt P auf [AB] hat |AP| = {d} Einheiten (Abbildung). Wie groß ist die Koordinatensumme von P?"),
        S(["|AB| = √({=3*L}² + {=4*L}²) = {=5*L}.", "|AP| : |AB| = {d} : {=5*L}; P = A + ({d}/{=5*L}) · ({=3*L}, {=4*L}) = ({=a1+3*e}, {=a2+4*e}).", "Koordinatlar toplamı {x}."],
          ["|AB| = √({=3*L}² + {=4*L}²) = {=5*L}.", "|AP| : |AB| = {d} : {=5*L}; P = A + ({d}/{=5*L}) · ({=3*L}, {=4*L}) = ({=a1+3*e}, {=a2+4*e}).", "The coordinates add up to {x}."],
          ["|AB| = √({=3*L}² + {=4*L}²) = {=5*L}.", "|AP| : |AB| = {d} : {=5*L}; P = A + ({d}/{=5*L}) · ({=3*L}, {=4*L}) = ({=a1+3*e}, {=a2+4*e}).", "Koordinatensumme {x}."])),
      K({ m: { min: 2, max: 4 }, a1: { min: 0, max: 12 }, a2: { min: 0, max: 12 }, b1: { min: 0, max: 12 }, b2: { min: 0, max: 12 }, x: "(a1 + m * b1 + a2 + m * b2) / (m + 1)", d1: "(m * a1 + b1 + m * a2 + b2) / (m + 1)", d2: "x + 1", d3: "(a1 + b1 + a2 + b2) / 2", d4: "x + m" }, ["a1 * b2 != a2 * b1"],
        T("Şekildeki OAB üçgeninde O(0, 0), A({a1}, {a2}), B({b1}, {b2}) ve P noktası [AB] üzerindedir. OAP üçgeninin alanı OPB üçgeninin alanının {m} katı ise P noktasının koordinatları toplamı kaçtır?",
          "In triangle OAB in the figure O(0, 0), A({a1}, {a2}), B({b1}, {b2}) and P lies on [AB]. If the area of OAP is {m} times the area of OPB, what is the sum of the coordinates of P?",
          "Im Dreieck OAB ist O(0, 0), A({a1}, {a2}), B({b1}, {b2}), und P liegt auf [AB]. Ist die Fläche von OAP {m}-mal so groß wie die von OPB, wie groß ist die Koordinatensumme von P?"),
        S(["İki üçgenin O'dan [AB]'ye inen yüksekliği ortaktır; alan oranı taban oranıdır: |AP| : |PB| = {m} : 1.", "P = (({a1} + {m} · {b1}) / {=m+1}, ({a2} + {m} · {b2}) / {=m+1}).", "Koordinatlar toplamı {x:k}."],
          ["Both triangles share the height from O to [AB], so the area ratio is the base ratio: |AP| : |PB| = {m} : 1.", "P = (({a1} + {m} · {b1}) / {=m+1}, ({a2} + {m} · {b2}) / {=m+1}).", "The coordinates add up to {x:k}."],
          ["Beide Dreiecke haben dieselbe Höhe von O auf [AB]; das Flächenverhältnis ist das Basisverhältnis: |AP| : |PB| = {m} : 1.", "P = (({a1} + {m} · {b1}) / {=m+1}, ({a2} + {m} · {b2}) / {=m+1}).", "Koordinatensumme {x:k}."])),
    ],
  });
})();
