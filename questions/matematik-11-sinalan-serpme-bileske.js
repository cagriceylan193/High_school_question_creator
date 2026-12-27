// MATEMATİK · 11. sınıf (Maarif MAT.11.2 paralelkenar ve dörtgenlerde alan; MAT.11.1 serpme diyagramı ve eğilim
// doğrusu; MAT.11.3.7-8 bileşke fonksiyon ve tanım kümesi): iki kenar ve aradaki açının sinüsüyle alan, serpme
// diyagramında eğilim doğrusuna göre noktalar ve tahmin, bileşke fonksiyonun tanımlı olduğu değerler (şekilli).
// Kalıplar 11. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-sinalan-serpme-bileske.js alanları köşeleri koordinatla kurup
// ayakkabı bağı formülüyle, serpme sorularını noktaları doğruyla karşılaştırarak, bileşke sorularını tam sayıları
// tek tek deneyerek bulur.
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

  const RD = Math.PI / 180;
  const paralel = (f, aci, et, o) => {
    const s = f.svg(310, 190), a = 170, b = 100, dx = Math.max(0, -b * Math.cos(aci * RD)), A = [40 + dx, 160], B = [40 + dx + a, 160], D = [40 + dx + b * Math.cos(aci * RD), 160 - b * Math.sin(aci * RD)], C = [D[0] + a, D[1]];
    if (dx) { const k = 280 / (a + dx); [A, B, C, D].forEach((p) => { p[0] = 15 + (p[0] - 15) * k; }); }
    const P = o && o.ucgen ? [A, B, D] : [A, B, C, D];
    s.add(f.poly(P, "liq"), f.poly(P, "thin"));
    if (o && o.kosegen) s.add(f.line(A[0], A[1], C[0], C[1], "dash"), f.line(B[0], B[1], D[0], D[1], "dash"));
    const ad = o && o.ucgen ? ["A", "B", "C"] : ["A", "B", "C", "D"], kon = o && o.ucgen ? [A, B, D] : [A, B, C, D];
    kon.forEach((p, i) => s.add(f.text(p[0] + (i === 0 || i === 3 || (o && o.ucgen && i === 2) ? -14 : 10), p[1] + (p[1] > 100 ? 14 : o && o.ucgen && i === 2 ? -10 : -6), ad[i], { size: 13, cls: "b" })));
    if (o && o.esit) for (let i = 0; i < 4; i++) { const p = kon[i], q = kon[(i + 1) % 4], M = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = [q[0] - p[0], q[1] - p[1]], n = Math.hypot(...d), N = [-d[1] / n, d[0] / n]; s.add(f.line(M[0] - N[0] * 6, M[1] - N[1] * 6, M[0] + N[0] * 6, M[1] + N[1] * 6, "plot")); }
    et.forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, halo: true })));
    if (o && o.kenarEt) { s.add(f.text((A[0] + B[0]) / 2, A[1] + 16, o.kenarEt[0], { size: 12, halo: true })); if (o.kenarEt[1]) s.add(f.text((A[0] + D[0]) / 2 + (aci > 90 ? 12 : -12), (A[1] + D[1]) / 2, o.kenarEt[1], { size: 12, halo: true })); }
    if (o && o.aciEt) { const t = ((aci / 2) * Math.PI) / 180; s.add(f.text(A[0] + 34 * Math.cos(t), A[1] - 34 * Math.sin(t) + 4, o.aciEt, { size: 11, halo: true })); }
    return s;
  };
  const serpme = (f, v, o) => grafik(f, (o.dogru === false ? [] : [[(x) => v.m * x + v.b, 0, 10]]), { x: [-0.5, 10.5], y: [-1, v.m * 10 + v.b + 6], nokta: (o.nok || []).map(([x, y, t]) => [x, y, t || ""]), tik: true });
  const makine = (f, adim, o) => {
    const s = f.svg(310, 110), w = 280 / adim.length;
    adim.forEach((t, i) => { const x = 15 + i * w; s.add(f.rect(x + 4, 30, w - 22, 40, i % 2 ? "liq" : "thin"), f.text(x + w / 2 - 7, 55, t, { size: 12 })); if (i < adim.length - 1) s.add(f.arrow(x + w - 18, 50, x + w + 4, 50)); });
    if (o && o.not) s.add(f.text(155, 100, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-11-sin-alan": [
      (v, f) => paralel(f, v.aci, [], { kenarEt: [String(v.a), String(v.b)], aciEt: v.aci + "°" }),
      (v, f) => paralel(f, 30, [], { esit: true, kenarEt: [String(v.s), ""], aciEt: "30°" }),
      (v, f) => paralel(f, 150, [], { ucgen: true, kenarEt: [String(v.a), String(v.b)], aciEt: "150°" }),
      (v, f) => paralel(f, 30, [], { kenarEt: [String(v.a), "?"], aciEt: "30°" }),
      (v, f) => paralel(f, 30, [[150, 120, v.p + " , " + v.q]], { kosegen: true }),
    ],
    "mat-11-serpme-ozet": [
      (v, f) => serpme(f, v, { nok: [[1, v.m + v.b + v.r1], [3, 3 * v.m + v.b - v.r2], [5, 5 * v.m + v.b + v.r3], [7, 7 * v.m + v.b - v.r4], [9, 9 * v.m + v.b + v.r5]] }),
      (v, f) => serpme(f, v, { nok: [[2, 2 * v.m + v.b - v.r1], [4, 4 * v.m + v.b + v.r2], [6, 6 * v.m + v.b - v.r3], [8, 8 * v.m + v.b - v.r4]] }),
      (v, f) => serpme(f, v, { dogru: false, nok: [[v.x1, v.m * v.x1 + v.b, "P"], [v.x2, v.m * v.x2 + v.b, "Q"]] }),
      (v, f) => tablo(f, [["x", String(v.x1), String(v.x2)], ["y", String(v.y1), String(v.y2)]]),
      (v, f) => serpme(f, v, { nok: [[v.x0, v.m * v.x0 + v.b, "?"]] }),
    ],
    "mat-11-bileske-tanim": [
      (v, f) => makine(f, ["x", "g", "f", "?"], { not: "g(x) = " + v.a + " − x,  f(x) = √x" }),
      (v, f) => makine(f, ["x", "g", "f", "?"], { not: "g(x) = x − " + v.a + ",  f(x) = 1 / x" }),
      (v, f) => makine(f, ["x", "g", "f", "?"], { not: "g(x) = x² − " + v.k * v.k + ",  f(x) = √x" }),
      (v, f) => makine(f, [String(v.c), "f", "g", "?"], { not: "f(x) = √(x − " + v.a + "),  g(x) = x² + " + v.b }),
      (v, f) => makine(f, ["x", "g", "f", "?"], { not: "g(x) = " + v.n + " − x,  f(x) = √(x − " + v.a + ")" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Sinüsle alan ----------
  add({
    id: "mat-11-sin-alan", topic: "mat-geometri", level: 2,
    ...K({ j: { min: 1, max: 2 }, aci: "pick(j, 30, 150)", a: { min: 4, max: 20 }, b: { min: 3, max: 15 }, x: "a * b / 2", d1: "a * b", d2: "a * b / 4", d3: "a + b", d4: "x + a" }, ["(a * b) % 4 == 0", "a != b"],
      T("Bir sebze bahçesi ABCD paralelkenarı biçimindedir; çitlerden biri {a} m, ona komşu olan çit {b} m uzunluğundadır ve bu iki çit arasındaki açı {aci}°'dir (şekil). Bahçenin alanı kaç m²'dir?",
        "A vegetable garden is shaped like parallelogram ABCD; one fence is {a} m and the neighbouring fence {b} m, with an angle of {aci}° between them (figure). What is the garden's area in m²?",
        "Ein Gemüsegarten hat die Form des Parallelogramms ABCD; ein Zaun ist {a} m, der benachbarte {b} m lang, der Winkel zwischen ihnen beträgt {aci}° (Abbildung). Wie groß ist die Fläche in m²?"),
      S(["Paralelkenarın alanı, iki komşu kenar ile aradaki açının sinüsünün çarpımıdır.", "sin {aci}° = 1/2.", "Alan {a} · {b} · 1/2 = {x} m²."],
        ["The area of a parallelogram is the product of two adjacent sides and the sine of the angle between them.", "sin {aci}° = 1/2.", "Area {a} · {b} · 1/2 = {x} m²."],
        ["Die Fläche eines Parallelogramms ist das Produkt zweier Nachbarseiten mit dem Sinus des Zwischenwinkels.", "sin {aci}° = 1/2.", "Fläche {a} · {b} · 1/2 = {x} m²."]), { unit: "m²" }),
    // Kurgular: paralelkenar alanı, eşkenar dörtgen alanı, geniş açılı üçgen alanı, alandan kenar, köşegenlerden alan
    scenarios: [
      {},
      K({ s: { min: 2, max: 20 }, x: "s * s / 2", d1: "s * s", d2: "s * s / 4", d3: "4 * s", d4: "x + s" }, ["(s * s) % 4 == 0"],
        T("Bir kenarı {s} m olan eşkenar dörtgen biçimindeki bir parkın dar açısı 30°'dir (şekil). Parkın alanı kaç m²'dir?",
          "A park shaped like a rhombus has side {s} m and an acute angle of 30° (figure). What is its area in m²?",
          "Ein rautenförmiger Park hat die Seite {s} m und einen spitzen Winkel von 30° (Abbildung). Wie groß ist seine Fläche in m²?"),
        S(["Eşkenar dörtgen bir paralelkenardır; alan = kenar · kenar · sin 30°.", "sin 30° = 1/2.", "{s} · {s} / 2 = {x} m²."],
          ["A rhombus is a parallelogram; area = side · side · sin 30°.", "sin 30° = 1/2.", "{s} · {s} / 2 = {x} m²."],
          ["Eine Raute ist ein Parallelogramm; Fläche = Seite · Seite · sin 30°.", "sin 30° = 1/2.", "{s} · {s} / 2 = {x} m²."]), { unit: "m²" }),
      K({ a: { min: 4, max: 24 }, b: { min: 4, max: 24 }, x: "a * b / 4", d1: "a * b / 2", d2: "a * b", d3: "x + 1", d4: "a + b" }, ["(a * b) % 4 == 0", "a != b", "d4 != x"],
        T("Şekildeki ABC üçgeninde |AB| = {a} cm, |AC| = {b} cm ve m(BAC) = 150°'dir. Üçgenin alanı kaç cm²'dir?",
          "In triangle ABC, |AB| = {a} cm, |AC| = {b} cm and angle BAC = 150°. What is its area in cm²?",
          "Im Dreieck ABC ist |AB| = {a} cm, |AC| = {b} cm und ∠BAC = 150°. Wie groß ist sein Flächeninhalt in cm²?"),
        S(["Üçgenin alanı = (1/2) · |AB| · |AC| · sin A.", "sin 150° = sin 30° = 1/2.", "(1/2) · {a} · {b} · (1/2) = {x} cm²."],
          ["Triangle area = (1/2) · |AB| · |AC| · sin A.", "sin 150° = sin 30° = 1/2.", "(1/2) · {a} · {b} · (1/2) = {x} cm²."],
          ["Dreiecksfläche = (1/2) · |AB| · |AC| · sin A.", "sin 150° = sin 30° = 1/2.", "(1/2) · {a} · {b} · (1/2) = {x} cm²."]), { unit: "cm²" }),
      K({ a: { min: 4, max: 20 }, x: { min: 3, max: 20 }, A: "a * x / 2", d1: "2 * A / x", d2: "A / a", d3: "x + 2", d4: "2 * x" }, ["(a * x) % 2 == 0", "d1 != x", "d2 % 1 == 0", "d2 != x", "a != x"],
        T("Şekildeki ABCD paralelkenarının alanı {A} cm², |AB| = {a} cm ve m(DAB) = 30°'dir. |AD| kaç cm'dir?",
          "Parallelogram ABCD has area {A} cm², |AB| = {a} cm and angle DAB = 30°. How long is AD, in cm?",
          "Das Parallelogramm ABCD hat {A} cm² Fläche, |AB| = {a} cm und ∠DAB = 30°. Wie lang ist AD in cm?"),
        S(["Alan = |AB| · |AD| · sin 30° = {a} · |AD| / 2.", "{a} · |AD| / 2 = {A} ⇒ |AD| = {=2*A} / {a}.", "|AD| = {x} cm."],
          ["Area = |AB| · |AD| · sin 30° = {a} · |AD| / 2.", "{a} · |AD| / 2 = {A} ⇒ |AD| = {=2*A} / {a}.", "|AD| = {x} cm."],
          ["Fläche = |AB| · |AD| · sin 30° = {a} · |AD| / 2.", "{a} · |AD| / 2 = {A} ⇒ |AD| = {=2*A} / {a}.", "|AD| = {x} cm."]), { unit: "cm" }),
      K({ p: { min: 4, max: 24 }, q: { min: 4, max: 24 }, x: "p * q / 4", d1: "p * q / 2", d2: "p * q", d3: "p + q", d4: "x + 2" }, ["(p * q) % 4 == 0", "p != q", "d3 != x"],
        T("Bir dışbükey dörtgenin köşegenleri {p} cm ve {q} cm'dir; köşegenler arasındaki açı 30°'dir (şekil). Dörtgenin alanı kaç cm²'dir?",
          "A convex quadrilateral has diagonals {p} cm and {q} cm meeting at an angle of 30° (figure). What is its area in cm²?",
          "Ein konvexes Viereck hat die Diagonalen {p} cm und {q} cm, die sich unter 30° schneiden (Abbildung). Wie groß ist seine Fläche in cm²?"),
        S(["Dışbükey dörtgende alan = (1/2) · e · f · sin θ (e, f köşegenler).", "sin 30° = 1/2.", "(1/2) · {p} · {q} · (1/2) = {x} cm²."],
          ["For a convex quadrilateral, area = (1/2) · e · f · sin θ (e, f diagonals).", "sin 30° = 1/2.", "(1/2) · {p} · {q} · (1/2) = {x} cm²."],
          ["Für ein konvexes Viereck ist die Fläche (1/2) · e · f · sin θ (e, f Diagonalen).", "sin 30° = 1/2.", "(1/2) · {p} · {q} · (1/2) = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 2) Serpme diyagramı ve eğilim doğrusu ----------
  add({
    id: "mat-11-serpme-ozet", topic: "mat-veri", level: 2,
    ...K({ m: { min: 1, max: 3 }, b: { min: 3, max: 8 }, r1: { min: -3, max: 3 }, r2: { min: -3, max: 3 }, r3: { min: -3, max: 3 }, r4: { min: -3, max: 3 }, r5: { min: -3, max: 3 }, x: "if(r1 > 0, 1, 0) + if(r2 < 0, 1, 0) + if(r3 > 0, 1, 0) + if(r4 < 0, 1, 0) + if(r5 > 0, 1, 0)", d1: "5 - x", d2: "x + 1", d3: "5", d4: "x + 2" }, ["r1 != 0", "r2 != 0", "r3 != 0", "r4 != 0", "r5 != 0", "d1 != x", "x < 5", "x > 0", "d1 != d2", "d1 != d4"],
      T("Bir sınıfta beş öğrencinin haftalık kitap okuma süreleri (x, saat) ile dil puanları (y) şekildeki serpme diyagramında gösterilmiş ve eğilim doğrusu y = {if:m == 1||{m}}x + {b} çizilmiştir. Kaç öğrencinin puanı, doğrunun tahmininden yüksektir?",
        "A scatter plot shows the weekly reading time (x, hours) and language score (y) of five students, with trend line y = {if:m == 1||{m}}x + {b}. How many students scored above the line's prediction?",
        "Ein Streudiagramm zeigt die wöchentliche Lesezeit (x, Stunden) und die Sprachnote (y) von fünf Personen mit der Trendlinie y = {if:m == 1||{m}}x + {b}. Wie viele liegen über der Vorhersage der Linie?"),
      S(["Doğrunun üstündeki noktalarda gerçek değer tahminden büyüktür.", "Her nokta için y ile {m}x + {b} karşılaştırılır.", "Doğrunun üstünde {x} nokta vardır."],
        ["At points above the line the actual value exceeds the prediction.", "Compare y with {m}x + {b} for each point.", "{x} points lie above the line."],
        ["Bei Punkten über der Linie ist der echte Wert größer als die Vorhersage.", "Für jeden Punkt y mit {m}x + {b} vergleichen.", "{x} Punkte liegen über der Linie."])),
    // Kurgular: doğrunun üstündeki noktalar, altındaki noktalar, iki noktadan geçen doğruyla tahmin, eğimin anlamı, verilen y için x tahmini
    scenarios: [
      {},
      K({ m: { min: 1, max: 3 }, b: { min: 3, max: 8 }, r1: { min: 1, max: 3 }, r2: { min: -3, max: 3 }, r3: { min: 1, max: 3 }, r4: { min: -3, max: 3 }, x: "2 + if(r2 < 0, 1, 0) + if(r4 > 0, 1, 0)", d1: "4 - x", d2: "x + 1", d3: "x + 2", d4: "x + 3" }, ["r2 != 0", "r4 != 0", "d1 != x", "x < 4", "x > 0"],
        T("Bir fabrikada makinelerin yaşı (x, yıl) ile yıllık arıza sayısı (y) arasındaki ilişkide eğilim doğrusu y = {if:m == 1||{m}}x + {b} alınmıştır. Şekildeki dört makineden kaçının arıza sayısı, doğrunun tahmininden azdır?",
          "For machine age (x, years) and yearly breakdowns (y) in a factory, the trend line is y = {if:m == 1||{m}}x + {b}. Of the four machines in the figure, how many had fewer breakdowns than predicted?",
          "Für Maschinenalter (x, Jahre) und jährliche Ausfälle (y) gilt die Trendlinie y = {if:m == 1||{m}}x + {b}. Wie viele der vier Maschinen hatten weniger Ausfälle als vorhergesagt?"),
        S(["Doğrunun altındaki noktalarda gerçek değer tahminden küçüktür.", "Noktalar tek tek doğruyla karşılaştırılır.", "{x} makine."],
          ["At points below the line the actual value is below the prediction.", "Compare each point with the line.", "{x} machines."],
          ["Bei Punkten unter der Linie liegt der echte Wert unter der Vorhersage.", "Jeden Punkt mit der Linie vergleichen.", "{x} Maschinen."])),
      K({ m: { min: 1, max: 4 }, b: { min: 1, max: 8 }, x1: { min: 1, max: 3 }, x2: { min: 4, max: 6 }, x3: { min: 7, max: 10 }, x: "m * x3 + b", d1: "m * x2 + b", d2: "x + m", d3: "m * x3", d4: "x - m" }, ["d4 != d1"],
        T("Bir eğilim doğrusu, serpme diyagramındaki P({x1}, {=m*x1+b}) ve Q({x2}, {=m*x2+b}) noktalarından geçiyor (şekil). Bu doğruya göre x = {x3} için tahmin edilen y değeri kaçtır?",
          "A trend line passes through P({x1}, {=m*x1+b}) and Q({x2}, {=m*x2+b}) in the scatter plot (figure). What y does it predict for x = {x3}?",
          "Eine Trendlinie geht durch P({x1}, {=m*x1+b}) und Q({x2}, {=m*x2+b}) (Abbildung). Welchen y-Wert sagt sie für x = {x3} vorher?"),
        S(["Eğim ({=m*x2+b} − {=m*x1+b}) / ({x2} − {x1}) = {m}.", "Doğru y = {m}x + {b}.", "x = {x3} için y = {x}."],
          ["Slope ({=m*x2+b} − {=m*x1+b}) / ({x2} − {x1}) = {m}.", "Line y = {m}x + {b}.", "For x = {x3}, y = {x}."],
          ["Steigung ({=m*x2+b} − {=m*x1+b}) / ({x2} − {x1}) = {m}.", "Gerade y = {m}x + {b}.", "Für x = {x3} ist y = {x}."])),
      K({ m: { min: 2, max: 9 }, x1: { min: 1, max: 4 }, w: { min: 2, max: 6 }, x2: "x1 + w", y1: { min: 10, max: 40 }, y2: "y1 + m * w", b: "y1 - m * x1", x: "m", d1: "y2 - y1", d2: "w", d3: "m + 1", d4: "y2 / x2" }, ["d2 != x", "d4 % 1 == 0", "d4 != x", "d1 != d4"],
        T("Bir sinema salonunun reklam bütçesi (x, bin TL) ile bilet satışı (y, yüz adet) için eğilim doğrusu, tablodaki iki gözlemden geçecek biçimde çizilmiştir. Bu doğruya göre reklam bütçesi 1 bin TL arttığında bilet satışının kaç yüz adet artması beklenir?",
          "A cinema's ad budget (x, thousand TL) and ticket sales (y, hundreds) have a trend line through the two observations in the table. By how many hundred tickets do sales rise for each extra thousand TL?",
          "Für das Werbebudget eines Kinos (x, Tausend TL) und die Ticketverkäufe (y, Hunderte) geht die Trendlinie durch die zwei Beobachtungen der Tabelle. Um wie viele Hundert Tickets steigen die Verkäufe pro zusätzlichem Tausend TL?"),
        S(["Eğim, x bir birim artınca y'deki değişimdir.", "Eğim ({y2} − {y1}) / ({x2} − {x1}) = {=y2-y1} / {w}.", "{x} yüz adet."],
          ["The slope is the change in y for one more unit of x.", "Slope ({y2} − {y1}) / ({x2} − {x1}) = {=y2-y1} / {w}.", "{x} hundred."],
          ["Die Steigung ist die Änderung von y pro Einheit x.", "Steigung ({y2} − {y1}) / ({x2} − {x1}) = {=y2-y1} / {w}.", "{x} Hundert."])),
      K({ m: { min: 1, max: 4 }, b: { min: 1, max: 8 }, x0: { min: 2, max: 10 }, Y: "m * x0 + b", x: "x0", d1: "Y - b", d2: "x0 + 1", d3: "Y / m", d4: "x0 - 1" }, ["d1 != x", "d3 % 1 == 0", "d3 != x", "d4 > 0"],
        T("Bir spor salonunda haftalık antrenman sayısı (x) ile dayanıklılık puanı (y) için eğilim doğrusu y = {if:m == 1||{m}}x + {b} bulunmuştur. Dayanıklılık puanının {Y} olması için doğruya göre haftada kaç antrenman yapılmalıdır?",
          "At a gym the trend line for weekly sessions (x) and stamina score (y) is y = {if:m == 1||{m}}x + {b}. According to the line, how many weekly sessions give a stamina score of {Y}?",
          "In einem Fitnessstudio gilt für Trainings pro Woche (x) und Ausdauerwert (y) die Trendlinie y = {if:m == 1||{m}}x + {b}. Wie viele Trainings pro Woche ergeben laut Linie den Wert {Y}?"),
        S(["{m}x + {b} = {Y}.", "{m}x = {=Y-b}.", "x = {x}."],
          ["{m}x + {b} = {Y}.", "{m}x = {=Y-b}.", "x = {x}."],
          ["{m}x + {b} = {Y}.", "{m}x = {=Y-b}.", "x = {x}."])),
    ],
  });

  // ---------- 3) Bileşkenin tanımlı olduğu değerler ----------
  add({
    id: "mat-11-bileske-tanim", topic: "mat-fonksiyon", level: 2,
    ...K({ a: { min: 3, max: 15 }, x: "a + 1", d1: "a", d2: "a - 1", d3: "2 * a", d4: "a + 2" }, [],
      T("g(x) = {a} − x ve f(x) = √x fonksiyonları veriliyor (şekil). x doğal sayı olmak üzere (f∘g)(x) ifadesi kaç farklı x değeri için gerçek sayıdır?",
        "Let g(x) = {a} − x and f(x) = √x (figure). For how many natural numbers x is (f∘g)(x) a real number?",
        "Gegeben sind g(x) = {a} − x und f(x) = √x (Abbildung). Für wie viele natürliche Zahlen x ist (f∘g)(x) reell?"),
      S(["(f∘g)(x) = f(g(x)) = √({a} − x).", "Kökün içi negatif olamaz: {a} − x ≥ 0 ⇒ x ≤ {a}.", "x = 0, 1, …, {a}: {x} değer."],
        ["(f∘g)(x) = f(g(x)) = √({a} − x).", "The root needs {a} − x ≥ 0 ⇒ x ≤ {a}.", "x = 0, 1, …, {a}: {x} values."],
        ["(f∘g)(x) = f(g(x)) = √({a} − x).", "Unter der Wurzel: {a} − x ≥ 0 ⇒ x ≤ {a}.", "x = 0, 1, …, {a}: {x} Werte."])),
    // Kurgular: kök içinde bileşke, bileşkenin tanımsız olduğu nokta, kare farkı içeren bileşkede tam sayılar, köklü bileşkenin değeri, aralıkta tanımlı değerler
    scenarios: [
      {},
      K({ a: { min: 2, max: 20 }, x: "a", d1: "a + 2", d2: "a + 1", d3: "2 * a", d4: "a - 1" }, ["d4 > 0"],
        T("g(x) = x − {a} ve f(x) = 1 / x fonksiyonları için (f∘g)(x) hangi x değerinde tanımsızdır (şekil)?",
          "For g(x) = x − {a} and f(x) = 1 / x, at which x is (f∘g)(x) not defined (figure)?",
          "Für g(x) = x − {a} und f(x) = 1 / x: Für welches x ist (f∘g)(x) nicht definiert (Abbildung)?"),
        S(["(f∘g)(x) = 1 / (x − {a}).", "Payda sıfır olamaz: x − {a} = 0.", "x = {x}."],
          ["(f∘g)(x) = 1 / (x − {a}).", "The denominator cannot be zero: x − {a} = 0.", "x = {x}."],
          ["(f∘g)(x) = 1 / (x − {a}).", "Der Nenner darf nicht null sein: x − {a} = 0.", "x = {x}."])),
      K({ k: { min: 1, max: 5 }, n: { min: 6, max: 10 }, x: "2 * (n - k + 1)", d1: "2 * k - 1", d2: "2 * n + 1", d3: "x - 2", d4: "n - k + 1" }, ["d4 != x", "d3 > 0"],
        T("g(x) = x² − {=k*k} ve f(x) = √x fonksiyonları veriliyor (şekil). −{n} ≤ x ≤ {n} aralığındaki tam sayılardan kaçı için (f∘g)(x) gerçek sayıdır?",
          "Let g(x) = x² − {=k*k} and f(x) = √x (figure). For how many integers x with −{n} ≤ x ≤ {n} is (f∘g)(x) real?",
          "Gegeben sind g(x) = x² − {=k*k} und f(x) = √x (Abbildung). Für wie viele ganze Zahlen x mit −{n} ≤ x ≤ {n} ist (f∘g)(x) reell?"),
        S(["(f∘g)(x) = √(x² − {=k*k}); x² ≥ {=k*k} olmalı.", "x ≤ −{k} ya da x ≥ {k}.", "Her yanda {=n-k+1} tam sayı: toplam {x}."],
          ["(f∘g)(x) = √(x² − {=k*k}); need x² ≥ {=k*k}.", "x ≤ −{k} or x ≥ {k}.", "{=n-k+1} integers on each side: {x} in total."],
          ["(f∘g)(x) = √(x² − {=k*k}); nötig ist x² ≥ {=k*k}.", "x ≤ −{k} oder x ≥ {k}.", "Je {=n-k+1} ganze Zahlen: zusammen {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, w: { min: 1, max: 15 }, c: "a + w", x: "w + b", d1: "w * w + b", d2: "c + b", d3: "w", d4: "x + 1" }, ["d2 != x", "d3 != x", "d1 != x"],
        T("f(x) = √(x − {a}) ve g(x) = x² + {b} fonksiyonları veriliyor (şekil). (g∘f)({c}) kaçtır?",
          "Let f(x) = √(x − {a}) and g(x) = x² + {b} (figure). What is (g∘f)({c})?",
          "Gegeben sind f(x) = √(x − {a}) und g(x) = x² + {b} (Abbildung). Wie groß ist (g∘f)({c})?"),
        S(["Önce f({c}) = √({c} − {a}) = √{w}.", "g(√{w}) = (√{w})² + {b} = {w} + {b}.", "(g∘f)({c}) = {x}."],
          ["First f({c}) = √({c} − {a}) = √{w}.", "g(√{w}) = (√{w})² + {b} = {w} + {b}.", "(g∘f)({c}) = {x}."],
          ["Zuerst f({c}) = √({c} − {a}) = √{w}.", "g(√{w}) = (√{w})² + {b} = {w} + {b}.", "(g∘f)({c}) = {x}."])),
      K({ a: { min: 1, max: 6 }, n: { min: 10, max: 20 }, x: "n - a + 1", d1: "n - a", d2: "n + 1", d3: "a + 1", d4: "x + 1" }, ["d3 != x"],
        T("Bir depodaki su miktarı g(x) = {n} − x ile azalıyor; f(x) = √(x − {a}) ise ölçüm cihazının okuduğu değeri veriyor (şekil). 0 ≤ x ≤ {n} olan kaç x tam sayısında (f∘g)(x) bir gerçek sayı olur?",
          "Let g(x) = {n} − x and f(x) = √(x − {a}) (figure). For how many integers x with 0 ≤ x ≤ {n} is (f∘g)(x) real?",
          "Gegeben sind g(x) = {n} − x und f(x) = √(x − {a}) (Abbildung). Für wie viele ganze Zahlen x mit 0 ≤ x ≤ {n} ist (f∘g)(x) reell?"),
        S(["(f∘g)(x) = √({n} − x − {a}) = √({=n-a} − x).", "{=n-a} − x ≥ 0 ⇒ x ≤ {=n-a}.", "0, 1, …, {=n-a}: {x} tam sayı."],
          ["(f∘g)(x) = √({n} − x − {a}) = √({=n-a} − x).", "{=n-a} − x ≥ 0 ⇒ x ≤ {=n-a}.", "0, 1, …, {=n-a}: {x} integers."],
          ["(f∘g)(x) = √({n} − x − {a}) = √({=n-a} − x).", "{=n-a} − x ≥ 0 ⇒ x ≤ {=n-a}.", "0, 1, …, {=n-a}: {x} ganze Zahlen."])),
    ],
  });
})();
