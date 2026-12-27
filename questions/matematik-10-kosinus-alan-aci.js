// MATEMATİK · 10. sınıf, trigonometri (şekilli): kosinüs teoremiyle iki adımlı problemler, ½·a·b·sin C ile alan ve
// 30°, 45°, 60° dik üçgenleri (#306). Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-kosinus-alan-aci.js şekilleri koordinatla kurup ölçerek ve tarayarak bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100000 * (${exprs[i]})) != round(100000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const U = (u) => ({ unit: u });

  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const rad = (d) => (d * Math.PI) / 180;
  const kutupta = (r, d) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];
  // kenarları c = |AB|, b = |AC|, a = |BC| olan üçgen: A orijinde, B yatayda
  const ucgen = (c, b, a) => { const cs = (b * b + c * c - a * a) / (2 * b * c); return { A: [0, 0], B: [c, 0], C: [b * cs, b * Math.sqrt(1 - cs * cs)] }; };

  // ---------- 1) Kosinüs teoremi, iki adım ----------
  const gemiFig = (v, f) => f.geoSahne({
    noktalar: { O: [0, 0], A: [v.v1, 0], B: kutupta(v.v2, v.th) }, w: 320, h: 196, pad: 34,
    kenarlar: [["O", "A"], ["O", "B"], { s: ["A", "B"], kesik: true }], isaret: ["A", "B"],
    etiket: [{ s: ["O", "A"], et: v.v1 + L(f, " km/sa", " km/h", " km/h") }, { s: ["O", "B"], et: v.v2 + L(f, " km/sa", " km/h", " km/h") }, { s: ["A", "B"], et: v.D + " km" }],
    acilar: [{ k: ["A", "O", "B"], et: v.th + "°", r: 18 }],
  });
  const parFig = (v, f) => {
    const cs = (v.a * v.a + v.b * v.b - v.e * v.e) / (2 * v.a * v.b), D = [v.b * cs, v.b * Math.sqrt(1 - cs * cs)];
    return f.geoSahne({
      noktalar: { A: [0, 0], B: [v.a, 0], C: [v.a + D[0], D[1]], D }, w: 320, h: 196, pad: 32,
      dolgu: [{ p: ["A", "B", "C", "D"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["B", "D"], kesik: true }, ["A", "C"]],
      etiket: [{ s: ["A", "B"], et: v.a + " cm" }, { s: ["D", "A"], et: v.b + " cm" }],
      yazi: [{ p: [(v.a + D[0]) / 2 - 0.19 * (v.a - D[0]), D[1] / 2 + 0.19 * D[1]], et: v.e + " cm" }, { p: [0.77 * (v.a + D[0]), 0.77 * D[1] - 0.09 * D[1]], et: "?" }],
    });
  };
  const kirisFig = (v, f) => {
    const b = v.m + v.n, t = ucgen(v.c, b, v.a), D = [(t.C[0] * v.m) / b, (t.C[1] * v.m) / b];
    return f.geoSahne({
      noktalar: { A: t.A, B: t.B, C: t.C, D }, w: 320, h: 206, pad: 34,
      dolgu: [{ p: ["A", "B", "C"], cls: "liq3" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["B", "D"], kesik: true }], isaret: ["D"], konum: { D: [(-14 * t.C[1]) / b, (-14 * t.C[0]) / b] },
      etiket: [{ s: ["A", "B"], et: v.c + " m" }, { s: ["B", "C"], et: v.a + " m" }, { s: ["A", "D"], et: v.m + " m", uzak: 24 }, { s: ["D", "C"], et: v.n + " m", uzak: 24 }],
    });
  };
  const dortFig = (v, f) => {
    // BD köşegeni yatay: A üstte (|AB| = p, |AD| = q), C altta (|BC| = u, |CD| = s)
    const x1 = (v.p * v.p - v.q * v.q + v.r * v.r) / (2 * v.r), x2 = (v.u * v.u - v.s * v.s + v.r * v.r) / (2 * v.r);
    return f.geoSahne({
      noktalar: { B: [0, 0], D: [v.r, 0], A: [x1, Math.sqrt(v.p * v.p - x1 * x1)], C: [x2, -Math.sqrt(v.u * v.u - x2 * x2)] }, w: 320, h: 230, pad: 32,
      dolgu: [{ p: ["A", "B", "C", "D"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["B", "D"], kesik: true }],
      etiket: [{ s: ["A", "B"], et: v.p + " m" }, { s: ["D", "A"], et: v.q + " m" }, { s: ["B", "C"], et: v.u + " m" }],
      acilar: [{ k: ["B", "A", "D"], et: "60°", r: 16 }, { k: ["B", "C", "D"], et: "120°", r: 14 }],
    });
  };
  const saatFig = (v, f) => {
    const s = f.svg(320, 222), O = [160, 111], R = 98, k = 68 / (v.x + v.m);
    s.add(f.circle(O[0], O[1], R, "ln thick"));
    for (let i = 0; i < 12; i++) { const c = Math.cos(rad(i * 30)), n = Math.sin(rad(i * 30)); s.add(f.line(O[0] + c * (R - 6), O[1] - n * (R - 6), O[0] + c * R, O[1] - n * R, "thin")); }
    [["12", 90], ["3", 0], ["6", -90], ["9", 180]].forEach(([t, d]) => s.add(f.text(O[0] + 84 * Math.cos(rad(d)), O[1] - 84 * Math.sin(rad(d)), t, { size: 11, cls: "mut", halo: true })));
    const yel = [O[0], O[1] - k * (v.x + v.m)], akr = [O[0] + k * v.x * Math.cos(rad(-30)), O[1] - k * v.x * Math.sin(rad(-30))];
    s.add(f.line(O[0], O[1], yel[0], yel[1], "ln thick"), f.line(O[0], O[1], akr[0], akr[1], "ln thick"), f.line(yel[0], yel[1], akr[0], akr[1], "dash"), f.circle(O[0], O[1], 3.5, "dot"), f.circle(yel[0], yel[1], 3, "dot"), f.circle(akr[0], akr[1], 3, "dot"));
    s.add(f.text((yel[0] + akr[0]) / 2 + 9, (yel[1] + akr[1]) / 2 - 7, v.r + " cm", { size: 11, cls: "b", a: "start", halo: true }));
    return s;
  };

  // ---------- 2) Alan: ½ · a · b · sin C ----------
  const SIN = { j: { min: 1, max: 4 }, pay: "pick(j, 3, 4, 5, 12)", hip: "pick(j, 5, 5, 13, 13)", kom: "pick(j, 4, 3, 12, 5)" };
  const parkFig = (v, f) => {
    const sn = v.pay / v.hip, cs = v.kom / v.hip;
    return f.geoSahne({
      noktalar: { A: [0, 0], B: [v.a, 0], C: [v.b * cs, v.b * sn] }, w: 320, h: 196, pad: 32,
      dolgu: [{ p: ["A", "B", "C"], cls: "liq3" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]],
      etiket: [{ s: ["A", "B"], et: v.a + " m" }, { s: ["C", "A"], et: v.b + " m" }], acilar: [{ k: ["B", "A", "C"], et: "α", r: 18 }],
    });
  };
  const yelkenFig = (v, f) => {
    const sn = v.pay / v.hip, cs = v.kom / v.hip, t = { B: [0, 0], A: [0, v.a], C: [v.b * sn, v.a - v.b * cs] };
    const k = 140 / Math.max(v.a, t.C[1] + 0.001, v.a - Math.min(0, t.C[1])), alt = Math.min(0, t.C[1]), xs = 160 - (k * t.C[0]) / 2;
    const P = (p) => [xs + k * p[0], 160 - k * (p[1] - alt)], A = P(t.A), B = P(t.B), C = P(t.C);
    const s = f.svg(320, 198);
    s.add(f.path(`M${A[0] - 62},${166} L${A[0] + 100},${166} L${A[0] + 76},${184} L${A[0] - 40},${184} Z`, "obj"), f.line(A[0], 166, A[0], Math.min(A[1], 26) - 8, "ln thick"));
    s.add(f.poly([A, B, C], "liq"), f.line(A[0], A[1], B[0], B[1], "ln thick"), f.line(B[0], B[1], C[0], C[1], "ln"), f.line(A[0], A[1], C[0], C[1], "ln"));
    const v1 = [B[0] - A[0], B[1] - A[1]], v2 = [C[0] - A[0], C[1] - A[1]], a1 = Math.atan2(v1[1], v1[0]), a2 = Math.atan2(v2[1], v2[0]);
    s.add(f.polyline(Array.from({ length: 11 }, (_, i) => { const u = a1 + ((a2 - a1) * i) / 10; return [A[0] + 18 * Math.cos(u), A[1] + 18 * Math.sin(u)]; }), "thin"));
    s.add(f.text(A[0] + 29 * Math.cos((a1 + a2) / 2), A[1] + 29 * Math.sin((a1 + a2) / 2), "α", { size: 12, cls: "b", halo: true }));
    s.add(f.text(A[0] - 8, (A[1] + B[1]) / 2, v.a + " m", { size: 11, cls: "b", a: "end", halo: true }), f.text((A[0] + C[0]) / 2 + 10, (A[1] + C[1]) / 2 - 6, v.b + " m", { size: 11, cls: "b", a: "start", halo: true }));
    return s;
  };
  const masaFig = (v, f) => {
    const b = (2 * v.S) / v.a, D = kutupta(b, v.ac);
    return f.geoSahne({
      noktalar: { A: [0, 0], B: [v.a, 0], C: [v.a + D[0], D[1]], D }, w: 320, h: 180, pad: 34,
      dolgu: [{ p: ["A", "B", "C", "D"], cls: "liq2" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
      etiket: [{ s: ["A", "B"], et: v.a + " dm" }], acilar: [{ k: ["B", "A", "D"], et: v.ac + "°", r: 22 }],
      yazi: [{ p: [v.ac > 90 ? 0.6 * v.a : (v.a + D[0]) / 2, D[1] / 2], et: v.S + " dm²" }],
    });
  };
  const onikiFig = (v, f) => {
    const nk = { _O: [0, 0] }, kose = [];
    for (let i = 0; i < 12; i++) { nk["_" + i] = kutupta(v.r, 30 * i); kose.push("_" + i); }
    const dil = Array.from({ length: v.k }, (_, i) => ({ p: ["_O", "_" + i, "_" + ((i + 1) % 12)], cls: "liq" }));
    return f.geoSahne({
      noktalar: nk, w: 320, h: 222, pad: 22, dolgu: dil,
      kenarlar: [...kose.map((k, i) => [k, kose[(i + 1) % 12]]), ...kose.map((k) => ({ s: ["_O", k], kesik: true })), ["_O", "_9"]],
      etiket: [{ s: ["_O", "_9"], et: v.r + " cm" }], isaret: ["_O"],
    });
  };
  const uzatFig = (v, f) => {
    const A0 = (Math.asin((2 * v.S) / (v.p * v.u)) * 180) / Math.PI;
    const B = kutupta(v.p, -A0 / 4), D = kutupta(v.p + v.q, -A0 / 4), C = kutupta(v.u, (3 * A0) / 4), E = kutupta(v.u + v.w, (3 * A0) / 4);
    return f.geoSahne({
      noktalar: { A: [0, 0], B, D, C, E }, w: 320, h: 222, pad: 30,
      dolgu: [{ p: ["B", "D", "E", "C"], cls: "liq" }], kenarlar: [["A", "D"], ["A", "E"], ["B", "C"], ["D", "E"]],
      etiket: [{ s: ["A", "B"], et: v.p + " m", taraf: -1 }, { s: ["B", "D"], et: v.q + " m", taraf: -1 }, { s: ["A", "C"], et: v.u + " m" }, { s: ["C", "E"], et: v.w + " m" }],
    });
  };

  // ---------- 3) Özel açılar ----------
  const ucurtmaFig = (v, f) => {
    const P = kutupta(v.L, 30);
    return f.geoSahne({
      noktalar: { _A: [0, 0], _H: [P[0], 0], U: P, _Z1: [-0.1 * v.L, 0], _Z2: [1.05 * v.L, 0] }, w: 320, h: 190, pad: 28,
      kenarlar: [["_Z1", "_Z2"], ["_A", "U"], { s: ["U", "_H"], kesik: true }], acilar: [{ k: ["_H", "_A", "U"], et: "30°", r: 30 }, { k: ["_A", "_H", "U"], dik: true }],
      etiket: [{ s: ["_A", "U"], et: v.L + " m" }], yazi: [{ p: [P[0] + 0.05 * v.L, P[1] / 2], et: "?" }],
    });
  };
  const rafFig = (v, f) => f.geoSahne({
    noktalar: { A: [0, v.a], B: [v.a, v.a], C: [0, 0], _D: [0, 1.25 * v.a], _E: [0, -0.2 * v.a], _F: [1.2 * v.a, v.a] }, w: 320, h: 200, pad: 26,
    dolgu: [{ p: ["A", "B", "C"], cls: "liq3" }], kenarlar: [["_D", "_E"], ["A", "_F"], ["C", "B"]],
    acilar: [{ k: ["A", "B", "C"], et: "45°", r: 24 }, { k: ["B", "A", "C"], dik: true }],
    yazi: [{ p: [0.64 * v.a, 0.4 * v.a], et: v.a + "√2 cm" }],
  });
  const merdivenFig = (v, f) => {
    const h = v.d * Math.sqrt(3);
    return f.geoSahne({
      noktalar: { A: [0, 0], B: [v.d, h], O: [v.d, 0], _Z1: [-0.35 * v.d, 0], _T: [v.d, 1.1 * h] }, w: 320, h: 206, pad: 24,
      kenarlar: [["_Z1", "O"], ["O", "_T"], ["A", "B"]], acilar: [{ k: ["O", "A", "B"], et: "60°", r: 22 }, { k: ["A", "O", "B"], dik: true }],
      etiket: [{ s: ["A", "O"], et: v.d + " m" }], yazi: [{ p: [0.33 * v.d, 0.55 * h], et: "?" }],
    });
  };
  const levhaFig = (v, f) => {
    const h = v.a * Math.sqrt(3);
    return f.geoSahne({
      noktalar: { A: [0, 0], B: [2 * v.a, 0], C: [v.a, h], _H: [v.a, 0] }, w: 320, h: 200, pad: 28,
      dolgu: [{ p: ["A", "B", "C"], cls: "liq2" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["C", "_H"], kesik: true }],
      acilar: [{ k: ["C", "_H", "B"], dik: true }], yazi: [{ p: [1.04 * v.a, 0.36 * h], et: v.a + "√3 cm" }], konum: { C: [0, -10] },
    });
  };
  const catiFig = (v, f) => {
    const w = v.a * Math.sqrt(3);
    return f.geoSahne({
      noktalar: { A: [0, 0], H: [w, 0], T: [w, v.a], _B: [2 * w, 0], _C: [0, -0.7 * v.a], _D: [2 * w, -0.7 * v.a] }, w: 320, h: 180, pad: 24,
      dolgu: [{ p: ["_C", "_D", "_B", "A"], cls: "liq3" }], kenarlar: [["A", "_B"], ["A", "T"], ["T", "_B"], ["A", "_C"], ["_B", "_D"], ["_C", "_D"], { s: ["T", "H"], kesik: true }],
      acilar: [{ k: ["H", "A", "T"], et: "30°", r: 34 }, { k: ["A", "H", "T"], dik: true }], konum: { H: [8, 11] },
      yazi: [{ p: [0.5 * w, -0.22 * v.a], et: v.a + "√3 m" }, { p: [0.4 * w, 0.72 * v.a], et: "?" }],
    });
  };

  const SEKIL = {
    "mat-10-kosinus-iki-adim": [gemiFig, parFig, kirisFig, dortFig, saatFig],
    "mat-10-sinusle-alan": [parkFig, yelkenFig, masaFig, onikiFig, uzatFig],
    "mat-10-ozel-aci": [ucurtmaFig, rafFig, merdivenFig, levhaFig, catiFig],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const TRI = "pick(j, 3, 7, 3, 5, 8, 7)";
  add({
    id: "mat-10-kosinus-iki-adim", topic: "mat-trigonometri", level: 3,
    ...K({ j: { min: 1, max: 6 }, g: { min: 2, max: 6 }, x: { min: 2, max: 6 }, th: "pick(j, 60, 120, 120, 60, 60, 60)",
        p: "pick(j, 3, 7, 3, 5, 8, 7)", q: "pick(j, 8, 8, 5, 8, 15, 15)", r: "pick(j, 7, 13, 7, 7, 13, 13)",
        v1: "p * g", v2: "q * g", D: "r * g * x", d1: "D / (v1 + v2)", d2: "D / (v2 - v1)", d3: "D / v2", d4: "D / v1" },
      ["v1 >= 12", "v2 <= 45"],
      T("Bir limandan aynı anda ayrılan iki gemiden biri saatte {v1} km, öteki saatte {v2} km hızla düz yollarda ilerliyor. Yolları arasındaki açı {th}°'dir (şekil). Kaç saat sonra gemiler arasındaki uzaklık {D} km olur?",
        "Two ships leave a port at the same time on straight courses, one at {v1} km/h and the other at {v2} km/h. The angle between their courses is {th}° (figure). After how many hours are the ships {D} km apart?",
        "Zwei Schiffe verlassen gleichzeitig einen Hafen auf geraden Kursen, eines mit {v1} km/h, das andere mit {v2} km/h. Der Winkel zwischen den Kursen beträgt {th}° (Abbildung). Nach wie vielen Stunden sind die Schiffe {D} km voneinander entfernt?"),
      T(["t saat sonra gemilerin limana uzaklıkları {v1}t ve {v2}t kilometredir.", "Kosinüs teoremi: uzaklık² = ({v1}t)² + ({v2}t)² − 2 · {v1}t · {v2}t · cos {th}°; buradan uzaklık = {=r*g}t.", "{=r*g}t = {D} olduğundan t = {x} saattir."],
        ["After t hours the ships are {v1}t and {v2}t kilometres from the port.", "Cosine rule: distance² = ({v1}t)² + ({v2}t)² − 2 · {v1}t · {v2}t · cos {th}°, so the distance is {=r*g}t.", "{=r*g}t = {D}, so t = {x} hours."],
        ["Nach t Stunden sind die Schiffe {v1}t und {v2}t Kilometer vom Hafen entfernt.", "Kosinussatz: Abstand² = ({v1}t)² + ({v2}t)² − 2 · {v1}t · {v2}t · cos {th}°, also Abstand = {=r*g}t.", "{=r*g}t = {D}, also t = {x} Stunden."]), { ...U(""), kesir: true }),
    // Kurgular: iki gemi (süre), paralelkenarda ikinci köşegen, kenarı bölen noktaya uzaklık, iki üçgenli tarla çevresi, saat kolları
    scenarios: [
      {},
      K({ j: { min: 1, max: 10 }, g: { min: 1, max: 5 },
          a: "g * pick(j, 4, 5, 6, 6, 6, 7, 7, 7, 8, 9)", b: "g * pick(j, 7, 10, 7, 13, 17, 9, 11, 16, 9, 13)",
          e: "g * pick(j, 7, 9, 7, 11, 17, 8, 12, 13, 11, 10)", x: "g * pick(j, 9, 13, 11, 17, 19, 14, 14, 21, 13, 20)",
          d1: "a + b", d2: "b - a + e", d3: "x * x", d4: "2 * (a + b) - e" }, ["x < a + b", "b <= 2 * a"],
        T("Bir paralelkenar masa örtüsünün kenarları {a} cm ve {b} cm, kısa köşegeni {e} cm'dir (şekil). Uzun köşegeni kaç cm'dir?",
          "A parallelogram-shaped tablecloth has sides of {a} cm and {b} cm and a shorter diagonal of {e} cm (figure). How long is the longer diagonal, in cm?",
          "Eine parallelogrammförmige Tischdecke hat Seiten von {a} cm und {b} cm; die kürzere Diagonale misst {e} cm (Abbildung). Wie lang ist die längere Diagonale in cm?"),
        T(["ABD üçgeninde kosinüs teoremi: cos A = ({a}² + {b}² − {e}²) ÷ (2 · {a} · {b}) = {=(a*a+b*b-e*e)/(2*a*b):k}.", "ABC üçgeninde B açısı 180° − A olduğundan cos B = −cos A'dır.", "|AC|² = {a}² + {b}² + 2 · {a} · {b} · cos A = {=x*x}, |AC| = {x} cm."],
          ["Cosine rule in triangle ABD: cos A = ({a}² + {b}² − {e}²) ÷ (2 · {a} · {b}) = {=(a*a+b*b-e*e)/(2*a*b):k}.", "In triangle ABC angle B is 180° − A, so cos B = −cos A.", "|AC|² = {a}² + {b}² + 2 · {a} · {b} · cos A = {=x*x}, |AC| = {x} cm."],
          ["Kosinussatz im Dreieck ABD: cos A = ({a}² + {b}² − {e}²) ÷ (2 · {a} · {b}) = {=(a*a+b*b-e*e)/(2*a*b):k}.", "Im Dreieck ABC ist der Winkel B gleich 180° − A, also cos B = −cos A.", "|AC|² = {a}² + {b}² + 2 · {a} · {b} · cos A = {=x*x}, |AC| = {x} cm."]), U("cm")),
      K({ j: { min: 1, max: 9 }, g: { min: 1, max: 7 },
          c: "g * pick(j, 6, 10, 11, 13, 14, 16, 17, 20, 24)", m: "g * pick(j, 4, 3, 10, 11, 7, 9, 7, 7, 7)", n: "g * pick(j, 5, 15, 14, 5, 21, 12, 14, 4, 14)",
          a: "g * pick(j, 12, 16, 19, 11, 18, 12, 22, 13, 27)", x: "g * pick(j, 8, 9, 9, 9, 9, 10, 16, 15, 23)",
          d1: "(c * n + a * m) / (m + n)", d2: "(c + a) / 2", d3: "c - m + n", d4: "a - n" }, ["n <= 2.6 * m", "m <= 2.6 * n"],
        T("ABC üçgeni biçimindeki bir parkta |AB| = {c} m, |BC| = {a} m'dir. [AC] kenarı üzerindeki D noktası için |AD| = {m} m ve |DC| = {n} m'dir (şekil). B ile D arasına düz bir yürüyüş yolu yapılacaktır. Yolun uzunluğu kaç m'dir?",
          "In a park shaped like triangle ABC, |AB| = {c} m and |BC| = {a} m. For the point D on side [AC], |AD| = {m} m and |DC| = {n} m (figure). A straight path will join B and D. How long is the path, in m?",
          "In einem Park in Form des Dreiecks ABC gilt |AB| = {c} m und |BC| = {a} m. Für den Punkt D auf der Seite [AC] gilt |AD| = {m} m und |DC| = {n} m (Abbildung). Ein gerader Weg soll B mit D verbinden. Wie lang ist der Weg in m?"),
        T(["|AC| = {m} + {n} = {=m+n}. ABC üçgeninde: cos A = ({c}² + {=m+n}² − {a}²) ÷ (2 · {c} · {=m+n}) = {=(c*c+(m+n)*(m+n)-a*a)/(2*c*(m+n)):k}.", "ABD üçgeninde: |BD|² = {c}² + {m}² − 2 · {c} · {m} · cos A = {=x*x}.", "|BD| = {x} m."],
          ["|AC| = {m} + {n} = {=m+n}. In triangle ABC: cos A = ({c}² + {=m+n}² − {a}²) ÷ (2 · {c} · {=m+n}) = {=(c*c+(m+n)*(m+n)-a*a)/(2*c*(m+n)):k}.", "In triangle ABD: |BD|² = {c}² + {m}² − 2 · {c} · {m} · cos A = {=x*x}.", "|BD| = {x} m."],
          ["|AC| = {m} + {n} = {=m+n}. Im Dreieck ABC: cos A = ({c}² + {=m+n}² − {a}²) ÷ (2 · {c} · {=m+n}) = {=(c*c+(m+n)*(m+n)-a*a)/(2*c*(m+n)):k}.", "Im Dreieck ABD: |BD|² = {c}² + {m}² − 2 · {c} · {m} · cos A = {=x*x}.", "|BD| = {x} m."]), U("m")),
      K({ j: { min: 1, max: 16 }, g: { min: 2, max: 5 },
          p: "g * pick(j, 3, 8, 5, 8, 3, 8, 5, 8, 7, 15, 8, 15, 5, 21, 6, 10)", q: "g * pick(j, 8, 3, 8, 5, 8, 3, 8, 5, 15, 7, 15, 8, 21, 5, 16, 16)",
          u: "g * pick(j, 3, 3, 3, 3, 5, 5, 5, 5, 7, 7, 7, 7, 5, 5, 6, 6)", s: "g * pick(j, 5, 5, 5, 5, 3, 3, 3, 3, 8, 8, 8, 8, 16, 16, 10, 10)",
          r: "g * pick(j, 7, 7, 7, 7, 7, 7, 7, 7, 13, 13, 13, 13, 19, 19, 14, 14)",
          x: "p + q + u + s", d1: "p + q + u + r", d2: "u + s + r", d3: "p + q + u", d4: "p + q + u + s + r" }, ["p <= 2.5 * q", "q <= 2.5 * p", "u <= 2.5 * s", "s <= 2.5 * u"],
        T("ABCD dörtgeni biçimindeki bir arazide |AB| = {p} m, |AD| = {q} m, |BC| = {u} m, m(DAB) = 60° ve m(BCD) = 120°'dir (şekil). Arazinin çevresine tel çit çekilecektir. Çit kaç m olur?",
          "In the plot ABCD, |AB| = {p} m, |AD| = {q} m, |BC| = {u} m, angle DAB = 60° and angle BCD = 120° (figure). A wire fence will go round the plot. How long is the fence, in m?",
          "Im Grundstück ABCD gilt |AB| = {p} m, |AD| = {q} m, |BC| = {u} m, Winkel DAB = 60° und Winkel BCD = 120° (Abbildung). Um das Grundstück kommt ein Zaun. Wie lang ist er in m?"),
        T(["ABD üçgeninde: |BD|² = {p}² + {q}² − {p} · {q} = {=r*r}, |BD| = {r} m.", "BCD üçgeninde (cos 120° = −1/2): {=r*r} = {u}² + |CD|² + {u} · |CD|; pozitif kök |CD| = {s} m.", "Çevre = {p} + {q} + {u} + {s} = {x} m."],
          ["In triangle ABD: |BD|² = {p}² + {q}² − {p} · {q} = {=r*r}, |BD| = {r} m.", "In triangle BCD (cos 120° = −1/2): {=r*r} = {u}² + |CD|² + {u} · |CD|; the positive root is |CD| = {s} m.", "Perimeter = {p} + {q} + {u} + {s} = {x} m."],
          ["Im Dreieck ABD: |BD|² = {p}² + {q}² − {p} · {q} = {=r*r}, |BD| = {r} m.", "Im Dreieck BCD (cos 120° = −1/2): {=r*r} = {u}² + |CD|² + {u} · |CD|; die positive Lösung ist |CD| = {s} m.", "Umfang = {p} + {q} + {u} + {s} = {x} m."]), U("m")),
      K({ j: { min: 1, max: 2 }, g: { min: 4, max: 18 },
          hr: "g * pick(j, 3, 7)", m: "g * pick(j, 2, 1)", r: "g * pick(j, 7, 13)",
          x: "hr + m", d1: "hr", d2: "r / 2", d3: "r + m", d4: "r - hr" }, ["x <= 140", "r >= 28"],
        T("Bir kule saatinde yelkovan, akrepten {m} cm uzundur. Saat tam 4.00 iken yelkovanın ucu ile akrebin ucu arasındaki uzaklık {r} cm'dir (şekil). Yelkovan kaç cm'dir?",
          "On a tower clock the minute hand is {m} cm longer than the hour hand. At exactly 4:00 the tips of the two hands are {r} cm apart (figure). How long is the minute hand, in cm?",
          "Bei einer Turmuhr ist der Minutenzeiger {m} cm länger als der Stundenzeiger. Genau um 4.00 Uhr sind die Zeigerspitzen {r} cm voneinander entfernt (Abbildung). Wie lang ist der Minutenzeiger in cm?"),
        T(["Saat 4.00'te kollar arasındaki açı 4 · 30° = 120°'dir.", "Akrep a ise: {r}² = a² + (a + {m})² − 2 · a · (a + {m}) · cos 120° = a² + (a + {m})² + a(a + {m}).", "Pozitif kök a = {=hr}; yelkovan {=hr} + {m} = {x} cm."],
          ["At 4:00 the angle between the hands is 4 · 30° = 120°.", "With hour hand a: {r}² = a² + (a + {m})² − 2 · a · (a + {m}) · cos 120° = a² + (a + {m})² + a(a + {m}).", "The positive root is a = {=hr}; the minute hand is {=hr} + {m} = {x} cm."],
          ["Um 4.00 Uhr beträgt der Winkel zwischen den Zeigern 4 · 30° = 120°.", "Stundenzeiger a: {r}² = a² + (a + {m})² − 2 · a · (a + {m}) · cos 120° = a² + (a + {m})² + a(a + {m}).", "Die positive Lösung ist a = {=hr}; der Minutenzeiger ist {=hr} + {m} = {x} cm."]), U("cm")),
    ],
  });

  add({
    id: "mat-10-sinusle-alan", topic: "mat-trigonometri", level: 2,
    ...K({ ...SIN, m: { min: 3, max: 9 }, n: { min: 8, max: 30 }, f: { values: [40, 50, 60, 80, 100, 120] },
        a: "hip * m", b: "2 * n", S: "a * b * pay / hip / 2", x: "S * f", d1: "a * b * f * pay / hip", d2: "a * b * f / 2", d3: "a * b * kom / hip / 2 * f", d4: "S" }, ["a <= 120", "a <= 2.5 * b", "b <= 2 * a"],
      T("ABC üçgeni biçimindeki bir parkta |AB| = {a} m, |AC| = {b} m ve A açısı α'dır (şekil). sin α = {=pay/hip:k} olduğuna göre parkın tamamına metrekaresi {f} TL olan çim serilirse kaç TL ödenir?",
        "In a park shaped like triangle ABC, |AB| = {a} m, |AC| = {b} m and angle A is α (figure). Given sin α = {=pay/hip:k}, what does it cost to cover the whole park with turf at {f} TL per square metre, in TL?",
        "In einem Park in Form des Dreiecks ABC gilt |AB| = {a} m, |AC| = {b} m und der Winkel bei A ist α (Abbildung). Mit sin α = {=pay/hip:k}: Was kostet es in TL, den ganzen Park mit Rollrasen zu {f} TL je Quadratmeter zu belegen?"),
      T(["Alan = ½ · |AB| · |AC| · sin α = ½ · {a} · {b} · {=pay/hip:k} = {S} m².", "Ücret = {S} · {f} = {x} TL."],
        ["Area = ½ · |AB| · |AC| · sin α = ½ · {a} · {b} · {=pay/hip:k} = {S} m².", "Cost = {S} · {f} = {x} TL."],
        ["Fläche = ½ · |AB| · |AC| · sin α = ½ · {a} · {b} · {=pay/hip:k} = {S} m².", "Kosten = {S} · {f} = {x} TL."]), U("TL")),
    // Kurgular: park çimleme, yelkende sinüs bulma, paralelkenar masanın çevresi, düzgün onikigen dilimleri, uzatılan kenarlarla büyüyen bahçe
    scenarios: [
      {},
      K({ ...SIN, m: { min: 1, max: 3 }, n: { min: 2, max: 12 }, a: "hip * m", b: "2 * n", S: "a * b * pay / hip / 2",
          x: "pay / hip", d1: "S / (a * b)", d2: "a * b / (2 * S)", d3: "kom / hip", d4: "S / (a + b)" }, ["a <= 26", "b <= a", "b >= 0.35 * a"],
        T("Bir teknenin üçgen yelkeninde direk boyunca uzanan kenar {a} m, direkle α açısı yapan kenar {b} m'dir (şekil). Yelkenin alanı {S} m² olduğuna göre sin α kaçtır?",
          "In the triangular sail of a boat the edge along the mast is {a} m and the edge making angle α with the mast is {b} m (figure). The sail has an area of {S} m². What is sin α?",
          "Beim dreieckigen Segel eines Bootes ist die Kante am Mast {a} m lang, die Kante im Winkel α zum Mast {b} m (Abbildung). Die Segelfläche beträgt {S} m². Wie groß ist sin α?"),
        T(["Alan = ½ · {a} · {b} · sin α.", "{S} = {=a*b/2} · sin α.", "sin α = {=pay/hip:k}."],
          ["Area = ½ · {a} · {b} · sin α.", "{S} = {=a*b/2} · sin α.", "sin α = {=pay/hip:k}."],
          ["Fläche = ½ · {a} · {b} · sin α.", "{S} = {=a*b/2} · sin α.", "sin α = {=pay/hip:k}."]), { ...U(""), kesir: true }),
      K({ a: { values: [8, 10, 12, 14, 16, 18, 20] }, h: { min: 3, max: 6 }, ac: { values: [30, 150] }, b: "2 * h", S: "a * h",
          x: "2 * (a + b)", d1: "2 * (a + S / a)", d2: "a + b", d3: "2 * (a + S / (2 * a))", d4: "b" }, ["b <= a", "b >= 6"],
        T("Paralelkenar biçimli bir masa tablasının bir kenarı {a} dm, bu kenarla komşu kenar arasındaki açı {ac}°, tablanın alanı ise {S} dm²'dir (şekil). Tablanın çevresine kaplama şeridi yapıştırılacaktır. Şerit kaç dm olmalıdır?",
          "A parallelogram-shaped tabletop has one side of {a} dm, the angle between this side and the adjacent side is {ac}°, and its area is {S} dm² (figure). A trim strip goes round the tabletop. How long must the strip be, in dm?",
          "Eine parallelogrammförmige Tischplatte hat eine Seite von {a} dm, der Winkel zur Nachbarseite beträgt {ac}° und der Flächeninhalt {S} dm² (Abbildung). Um die Platte wird ein Kantenband geklebt. Wie lang muss es in dm sein?"),
        T(["sin {ac}° = 1/2 olduğundan alan = {a} · b · 1/2.", "{S} = {=a/2} · b, b = {b} dm.", "Çevre = 2 · ({a} + {b}) = {x} dm."],
          ["sin {ac}° = 1/2, so area = {a} · b · 1/2.", "{S} = {=a/2} · b, b = {b} dm.", "Perimeter = 2 · ({a} + {b}) = {x} dm."],
          ["sin {ac}° = 1/2, also Fläche = {a} · b · 1/2.", "{S} = {=a/2} · b, b = {b} dm.", "Umfang = 2 · ({a} + {b}) = {x} dm."]), U("dm")),
      K({ r: { values: [6, 8, 10, 12, 14, 16, 18, 20, 22, 24] }, k: { min: 2, max: 5 },
          x: "k * r * r / 4", d1: "k * r * r / 2", d2: "3 * r * r", d3: "(12 - k) * r * r / 4", d4: "k * r * r / 8" }, [],
        T("Köşelerinin merkeze uzaklığı {r} cm olan düzgün onikigen biçimli bir tepsi, merkezden köşelere çizilen doğrularla 12 eş üçgene ayrılmış ve bunların yan yana {k} tanesi boyanmıştır (şekil). Boyalı bölgenin alanı kaç cm²'dir? (sin 30° = 1/2)",
          "A tray shaped like a regular dodecagon, with vertices {r} cm from the centre, is split by lines from the centre to the vertices into 12 congruent triangles, and {k} adjacent ones are painted (figure). What is the painted area, in cm²? (sin 30° = 1/2)",
          "Ein Tablett in Form eines regelmäßigen Zwölfecks, dessen Ecken {r} cm vom Mittelpunkt entfernt sind, ist durch Linien vom Mittelpunkt zu den Ecken in 12 kongruente Dreiecke geteilt; {k} benachbarte sind bemalt (Abbildung). Wie groß ist die bemalte Fläche in cm²? (sin 30° = 1/2)"),
        T(["Her üçgenin tepe açısı 360° ÷ 12 = 30°'dir.", "Bir üçgenin alanı = ½ · {r} · {r} · sin 30° = {=r*r/4} cm².", "Boyalı alan = {k} · {=r*r/4} = {x} cm²."],
          ["The apex angle of each triangle is 360° ÷ 12 = 30°.", "Area of one triangle = ½ · {r} · {r} · sin 30° = {=r*r/4} cm².", "Painted area = {k} · {=r*r/4} = {x} cm²."],
          ["Der Winkel an der Spitze jedes Dreiecks ist 360° ÷ 12 = 30°.", "Fläche eines Dreiecks = ½ · {r} · {r} · sin 30° = {=r*r/4} cm².", "Bemalte Fläche = {k} · {=r*r/4} = {x} cm²."]), U("cm²")),
      K({ p: { min: 5, max: 12 }, q: { min: 2, max: 8 }, u: { min: 5, max: 12 }, w: { min: 2, max: 8 }, S: { min: 8, max: 70 },
          x: "S * (p + q) * (u + w) / (p * u) - S", d1: "S + x", d2: "S * q * w / (p * u)", d3: "S * (q / p + w / u)", d4: "S * ((p + q) * (p + q) / (p * p) - 1)" }, ["q != w", "p != u", "S <= 0.48 * p * u", "S >= 0.25 * p * u", "S * (p + q) * (u + w) / (p * u) == floor(S * (p + q) * (u + w) / (p * u))", "p + q <= 1.9 * (u + w)", "u + w <= 1.9 * (p + q)"],
        T("Alanı {S} m² olan ABC üçgeni biçimindeki bir çiçek tarhı, [AB] ve [AC] kenarları uzatılarak ADE üçgenine büyütülüyor. |AB| = {p} m, |BD| = {q} m, |AC| = {u} m ve |CE| = {w} m'dir (şekil). Tarha eklenen BDEC bölgesinin alanı kaç m²'dir?",
          "A flower bed shaped like triangle ABC with area {S} m² is enlarged to triangle ADE by extending sides [AB] and [AC]. |AB| = {p} m, |BD| = {q} m, |AC| = {u} m and |CE| = {w} m (figure). What is the area of the added region BDEC, in m²?",
          "Ein Blumenbeet in Form des Dreiecks ABC mit {S} m² Fläche wird durch Verlängern der Seiten [AB] und [AC] zum Dreieck ADE vergrößert. |AB| = {p} m, |BD| = {q} m, |AC| = {u} m und |CE| = {w} m (Abbildung). Wie groß ist die hinzugekommene Fläche BDEC in m²?"),
        T(["İki üçgenin A açısı ortaktır: A(ADE) ÷ A(ABC) = (|AD| · |AE|) ÷ (|AB| · |AC|).", "A(ADE) = {S} · ({=p+q} · {=u+w}) ÷ ({p} · {u}) = {=S+x} m².", "A(BDEC) = {=S+x} − {S} = {x} m²."],
          ["The triangles share angle A: A(ADE) ÷ A(ABC) = (|AD| · |AE|) ÷ (|AB| · |AC|).", "A(ADE) = {S} · ({=p+q} · {=u+w}) ÷ ({p} · {u}) = {=S+x} m².", "A(BDEC) = {=S+x} − {S} = {x} m²."],
          ["Beide Dreiecke haben den Winkel A: A(ADE) ÷ A(ABC) = (|AD| · |AE|) ÷ (|AB| · |AC|).", "A(ADE) = {S} · ({=p+q} · {=u+w}) ÷ ({p} · {u}) = {=S+x} m².", "A(BDEC) = {=S+x} − {S} = {x} m²."]), { ...U("m²"), decimals: 2 }),
    ],
  });

  add({
    id: "mat-10-ozel-aci", topic: "mat-trigonometri", level: 1,
    ...K({ L: { min: 20, max: 90 }, x: "L / 2", d1: "L * 2", d2: "L - 10", d3: "L / 4", d4: "L * 0.6" }, ["L / 2 == floor(L / 2)"],
      T("Gergin duran bir uçurtma ipi {L} m uzunluğundadır ve yatayla 30° açı yapmaktadır (şekil). Uçurtma, ipin tutulduğu noktadan kaç m yüksektedir?",
        "A taut kite string is {L} m long and makes a 30° angle with the horizontal (figure). How high is the kite above the point where the string is held, in m?",
        "Eine gespannte Drachenschnur ist {L} m lang und bildet mit der Waagerechten einen Winkel von 30° (Abbildung). Wie hoch steht der Drachen über dem Punkt, an dem die Schnur gehalten wird, in m?"),
      T(["Dik üçgende 30°'lik açının karşısındaki kenar hipotenüsün yarısıdır: sin 30° = 1/2.", "Yükseklik = {L} · 1/2 = {x} m."],
        ["In a right triangle the side opposite 30° is half the hypotenuse: sin 30° = 1/2.", "Height = {L} · 1/2 = {x} m."],
        ["Im rechtwinkligen Dreieck ist die Gegenkathete zu 30° halb so lang wie die Hypotenuse: sin 30° = 1/2.", "Höhe = {L} · 1/2 = {x} m."]), U("m")),
    // Kurgular: uçurtma ipi, 45° raf desteği, 60° merdiven, eşkenar levha yüksekliği, 30° çatı kirişi
    scenarios: [
      {},
      K({ a: { min: 8, max: 40 }, x: "a * a / 2", d1: "a * a", d2: "2 * a", d3: "a * a / 4", d4: "a * a * 2" }, ["x != 2 * a"],
        T("Duvara dik bir raf, {a}√2 cm uzunluğundaki eğik bir destekle tutulmaktadır. Destek rafla 45° açı yapar (şekil). Raf, duvar ve desteğin oluşturduğu üçgenin alanı kaç cm²'dir?",
          "A shelf perpendicular to a wall is held by a slanted brace {a}√2 cm long. The brace makes a 45° angle with the shelf (figure). What is the area of the triangle formed by the shelf, the wall and the brace, in cm²?",
          "Ein Regalbrett senkrecht zur Wand wird von einer {a}√2 cm langen schrägen Strebe gehalten. Die Strebe bildet mit dem Brett einen Winkel von 45° (Abbildung). Wie groß ist die Fläche des Dreiecks aus Brett, Wand und Strebe in cm²?"),
        T(["45°-45°-90° üçgeninde hipotenüs dik kenarın √2 katıdır: dik kenarlar {a} cm.", "Alan = {a} · {a} ÷ 2 = {x} cm²."],
          ["In a 45°-45°-90° triangle the hypotenuse is √2 times a leg: the legs are {a} cm.", "Area = {a} · {a} ÷ 2 = {x} cm²."],
          ["Im 45°-45°-90°-Dreieck ist die Hypotenuse √2-mal so lang wie eine Kathete: die Katheten sind {a} cm.", "Fläche = {a} · {a} ÷ 2 = {x} cm²."]), U("cm²")),
      K({ d: { min: 1, max: 30 }, x: "2 * d", d1: "d / 2", d2: "3 * d", d3: "d + 2", d4: "4 * d" }, ["x >= 3"],
        T("Bir itfaiye merdiveni düşey bir duvara yaslanmıştır ve yerle 60° açı yapmaktadır. Merdivenin alt ucu duvardan {d} m uzaktadır (şekil). Merdiven kaç m uzunluğundadır?",
          "A fire ladder leans against a vertical wall and makes a 60° angle with the ground. The foot of the ladder is {d} m from the wall (figure). How long is the ladder, in m?",
          "Eine Feuerwehrleiter lehnt an einer senkrechten Wand und bildet mit dem Boden einen Winkel von 60°. Das untere Ende steht {d} m von der Wand entfernt (Abbildung). Wie lang ist die Leiter in m?"),
        T(["cos 60° = 1/2 = (duvara uzaklık) ÷ (merdiven).", "Merdiven = {d} · 2 = {x} m."],
          ["cos 60° = 1/2 = (distance to wall) ÷ (ladder).", "Ladder = {d} · 2 = {x} m."],
          ["cos 60° = 1/2 = (Wandabstand) ÷ (Leiter).", "Leiter = {d} · 2 = {x} m."]), U("m")),
      K({ a: { min: 5, max: 40 }, x: "6 * a", d1: "3 * a", d2: "2 * a", d3: "4 * a", d4: "12 * a" }, [],
        T("Eşkenar üçgen biçimindeki bir uyarı levhasının yüksekliği {a}√3 cm'dir (şekil). Levhanın çevresi kaç cm'dir?",
          "A warning sign shaped like an equilateral triangle has a height of {a}√3 cm (figure). What is its perimeter, in cm?",
          "Ein Warnschild in Form eines gleichseitigen Dreiecks ist {a}√3 cm hoch (Abbildung). Wie groß ist sein Umfang in cm?"),
        T(["Yükseklik = kenar · sin 60° = kenar · √3 / 2.", "Kenar = {=2*a} cm; çevre = 3 · {=2*a} = {x} cm."],
          ["Height = side · sin 60° = side · √3 / 2.", "Side = {=2*a} cm; perimeter = 3 · {=2*a} = {x} cm."],
          ["Höhe = Seite · sin 60° = Seite · √3 / 2.", "Seite = {=2*a} cm; Umfang = 3 · {=2*a} = {x} cm."]), U("cm")),
      K({ a: { min: 2, max: 30 }, x: "2 * a", d1: "a", d2: "3 * a", d3: "4 * a", d4: "a + 3" }, ["a != 3"],
        T("Bir evin çatısındaki eğik kiriş yatayla 30° açı yapıyor. Kirişin yatayda kapladığı uzaklık {a}√3 m'dir (şekil). Kirişin boyu kaç m'dir?",
          "A sloping roof beam makes a 30° angle with the horizontal. It covers a horizontal distance of {a}√3 m (figure). How long is the beam, in m?",
          "Ein schräger Dachbalken bildet mit der Waagerechten einen Winkel von 30°. Er überspannt waagerecht {a}√3 m (Abbildung). Wie lang ist der Balken in m?"),
        T(["cos 30° = √3/2 = (yatay uzaklık) ÷ (kiriş).", "Kiriş = {a}√3 ÷ (√3/2) = {x} m."],
          ["cos 30° = √3/2 = (horizontal distance) ÷ (beam).", "Beam = {a}√3 ÷ (√3/2) = {x} m."],
          ["cos 30° = √3/2 = (waagerechter Abstand) ÷ (Balken).", "Balken = {a}√3 ÷ (√3/2) = {x} m."]), U("m")),
    ],
  });
})();
