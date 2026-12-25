// MATEMATİK · 11. sınıf (Maarif MAT.11 Fonksiyonlar, MAT.11 Trigonometri): fonksiyon grafiğini ötelemek ve genişletmek;
// teknenin rotasında kosinüs teoremiyle uzaklık; parçalı tanımlı tarife grafikleri (şekilli) (#279). Kalıplar AYT'de
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-oteleme-tekne-tarife.js öteleneni noktadan noktaya taşıyıp tepe noktasını tarayarak bularak,
// teknenin konumunu koordinatlarda adım adım yürüterek, tarifeyi birim birim (km, saat, m³) toplayarak bağımsız olarak
// hesaplar.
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
  // koordinat düzlemi: x ∈ [xa, xb], y ∈ [ya, yb]; egriler: [{F, cls, et}]
  const duzlem = (f, xa, xb, ya, yb, egriler, o = {}) => {
    const W = 320, H = 230, pad = 24, sx = (W - 2 * pad) / (xb - xa), sy = (H - 2 * pad) / (yb - ya), X = (x) => pad + (x - xa) * sx, Y = (y) => H - pad - (y - ya) * sy, s = f.svg(W, H);
    for (let x = Math.ceil(xa); x <= xb; x++) s.add(f.line(X(x), Y(ya), X(x), Y(yb), "grid"));
    for (let y = Math.ceil(ya); y <= yb; y++) s.add(f.line(X(xa), Y(y), X(xb), Y(y), "grid"));
    s.add(f.arrow(X(xa), Y(0), X(xb) + 6, Y(0), "thin", 7), f.arrow(X(0), Y(ya), X(0), Y(yb) - 6, "thin", 7), f.text(X(xb) + 4, Y(0) + 12, "x", { cls: "mut" }), f.text(X(0) - 10, 12, "y", { cls: "mut" }));
    egriler.forEach((e) => { const p = []; for (let i = 0; i <= 160; i++) { const x = xa + ((xb - xa) * i) / 160, y = e.F(x); if (y >= ya - 0.5 && y <= yb + 0.5) p.push([X(x), Y(Math.max(ya, Math.min(yb, y)))]); else if (p.length) { s.add(f.polyline(p.splice(0), e.cls || "plot")); } } if (p.length) s.add(f.polyline(p, e.cls || "plot")); if (e.et) s.add(f.text(X(e.et[0]), Y(e.et[1]), e.et[2], { size: 12, cls: "b", halo: true })); });
    (o.nokta || []).forEach(([x, y, t]) => s.add(f.dot(X(x), Y(y), 3.5), f.text(X(x) + 6, Y(y) - 8, t, { size: 11, a: "start", halo: true })));
    (o.etX || []).filter((x) => x !== 0).forEach((x) => s.add(f.text(X(x), Y(0) + 13, String(x), { size: 10, cls: "mut" })));
    (o.etY || []).forEach((y) => s.add(f.text(X(0) - 5, Y(y) + 3, String(y), { size: 10, cls: "mut", a: "end" })));
    return s;
  };
  // tekne rotası: d1 doğuya, sonra açı θ ile d2 (dönüş açısı, ilk yol ile ikinci yol arasındaki iç açı = θ)
  const rota = (f, d1, d2, aci, et, o = {}) => {
    const t = (aci * Math.PI) / 180, B = [d1, 0], C = [d1 - d2 * Math.cos(t), d2 * Math.sin(t)], xs = [0, B[0], C[0]], ys = [0, 0, C[1]], sc = Math.min(240 / (Math.max(...xs) - Math.min(...xs)), 150 / (Math.max(...ys) + 0.01)), X = (p) => 40 - Math.min(...xs) * sc + p[0] * sc, Y = (p) => 190 - p[1] * sc, s = f.svg(320, 220);
    const A0 = [X([0, 0]), Y([0, 0])], B0 = [X(B), Y(B)], C0 = [X(C), Y(C)];
    s.add(f.rect(0, 196, 320, 24, "liq"), f.arrow(...A0, ...B0, "ln thick", 8), f.arrow(...B0, ...C0, "ln thick", 8));
    if (o.kapali) s.add(f.line(...C0, ...A0, "dash"));
    else s.add(f.line(...A0, ...C0, "dash"));
    s.add(f.circle(...A0, 5, "liq2"), f.circle(...A0, 5, "ln"), f.text(A0[0] - 9, A0[1] - 12, et.A || L(f, "liman", "port", "Hafen"), { size: 11, a: "end" }));
    s.add(f.text((A0[0] + B0[0]) / 2, A0[1] + 16, et.d1, { size: 12 }), f.text((B0[0] + C0[0]) / 2 + 10, (B0[1] + C0[1]) / 2, et.d2, { size: 12, a: "start", halo: true }), f.text((A0[0] + C0[0]) / 2 - 10, (A0[1] + C0[1]) / 2 - 6, et.d3 || "?", { size: 12, a: "end", halo: true }));
    const y = []; const u0 = Math.PI, u1 = Math.PI - t; for (let i = 0; i <= 12; i++) { const u = u0 + ((u1 - u0) * i) / 12; y.push([B0[0] + 16 * Math.cos(u), B0[1] - 16 * Math.sin(u)]); }
    s.add(f.polyline(y, "acc"), f.text(B0[0] - 22 * Math.cos(t / 2) * (aci > 90 ? 1.2 : 1.6), B0[1] - 24 * Math.sin(t / 2), aci + "°", { size: 11, halo: true }));
    if (o.ust) s.add(f.text(310, 16, o.ust, { size: 11, a: "end", cls: "mut" }));
    return s;
  };
  // tarife grafiği: parçalı doğrusal; noktalar [[x, y]]
  const tarife = (f, P, et, o = {}) => {
    const W = 320, H = 220, x0 = 44, y0 = 186, xm = Math.max(...P.map((p) => p[0])), ym = Math.max(...P.map((p) => p[1])) * 1.15, sx = (W - x0 - 20) / xm, sy = (y0 - 24) / ym, X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy, s = f.svg(W, H);
    s.add(f.arrow(x0, y0, W - 8, y0, "thin", 7), f.arrow(x0, y0, x0, 12, "thin", 7), f.text(W - 10, y0 + 28, et.x, { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, 12, et.y, { size: 11, a: "start", cls: "mut" }));
    s.add(f.polyline(P.map(([x, y]) => [X(x), Y(y)]), "plot"));
    (o.isaret || []).forEach(([x, y, tx, ty]) => { s.add(f.dot(X(x), Y(y), 3.5), f.line(X(x), y0, X(x), Y(y), "dash"), f.line(x0, Y(y), X(x), Y(y), "dash")); if (tx !== null) s.add(f.text(X(x), y0 + 14, tx, { size: 10 })); if (ty !== null) s.add(f.text(x0 - 5, Y(y) + 3, ty, { size: 10, a: "end" })); });
    if (o.bas !== undefined) s.add(f.text(x0 - 5, Y(P[0][1]) + 3, String(o.bas), { size: 10, a: "end" }));
    (o.nok || []).forEach(([x, y, t]) => s.add(f.text(X(x) + 8, Y(y) - 8, t, { size: 13, cls: "b", a: "start", halo: true })));
    return s;
  };

  const SEKIL = {
    "mat-11-grafik-oteleme": [
      (v, f) => duzlem(f, -2, 9, -2, 9, [{ F: (x) => (x - v.p) ** 2 + v.q, et: [v.p - 1.6, v.q + 3, "f"] }, { F: (x) => (x - v.p - v.a) ** 2 + v.q + v.b, cls: "dash", et: [v.p + v.a + 1.6, v.q + v.b + 3, "g"] }], { nokta: [[v.p, v.q, "(" + v.p + ", " + v.q + ")"]] }),
      (v, f) => duzlem(f, -2, 9, -2, 9, [{ F: (x) => (x - v.p) ** 2 + v.q, et: [v.p - 1.6, v.q + 3, "f"] }, { F: (x) => (x - v.p - v.a) ** 2 + v.q + v.b, cls: "dash", et: [v.p + v.a + 1.6, v.q + v.b + 3, "g"] }], { nokta: [[v.p, v.q, "(" + v.p + ", " + v.q + ")"], [v.p + v.a, v.q + v.b, "?"]] }),
      (v, f) => duzlem(f, -2, 9, -2, 11, [{ F: (x) => (x - v.p) ** 2 / 2 + v.q, et: [v.p - 2, v.q + 3, "f"] }], { nokta: [[v.t, (v.t - v.p) ** 2 / 2 + v.q, "(" + v.t + ", " + ((v.t - v.p) ** 2 / 2 + v.q) + ")"]], etX: [v.t] }),
      (v, f) => duzlem(f, -1, 9, -1, 9, [{ F: (x) => v.m * x / 2, et: [7, v.m * 3.5 + 0.8, "f"] }, { F: (x) => v.m * x, cls: "dash", et: [3, v.m * 3 + 0.8, "g"] }], { etX: [2, 4, 6] }),
      (v, f) => duzlem(f, -2, 9, -2, 9, [{ F: (x) => (x - v.p) ** 2 + v.q, et: [v.p - 1.6, v.q + 3, "f"] }, { F: (x) => (x - v.r) ** 2 + v.q + v.b, cls: "dash", et: [v.r + 1.6, v.q + v.b + 3, "g"] }], { nokta: [[v.p, v.q, "(" + v.p + ", " + v.q + ")"], [v.r, v.q + v.b, "(" + v.r + ", " + (v.q + v.b) + ")"]] }),
    ],
    "mat-11-tekne-rota": [
      (v, f) => rota(f, v.d1, v.d2, 120, { d1: v.d1 + " km", d2: v.d2 + " km" }, { ust: "cos 120° = −1/2" }),
      (v, f) => rota(f, v.d1, v.d2, 60, { d1: v.d1 + " km", d2: v.d2 + " km" }, { ust: "cos 60° = 1/2" }),
      (v, f) => rota(f, v.d1, v.d2, 60, { d1: v.v1 + " km/h", d2: v.v2 + " km/h", A: "O" }, { ust: v.t + L(f, " saat sonra", " hours later", " Stunden später") }),
      (v, f) => rota(f, v.d1, v.d2, 120, { d1: v.d1 + " km", d2: v.d2 + " km", d3: "" }, { kapali: true, ust: L(f, "limana dönüş", "back to port", "zurück zum Hafen") }),
      (v, f) => rota(f, v.d1, v.d2, 90, { d1: v.d1 + " km", d2: v.d2 + " km" }),
    ],
    "mat-11-parcali-tarife": [
      (v, f) => tarife(f, [[0, v.F], [v.d0, v.F], [v.u + 2, v.F + v.p * (v.u + 2 - v.d0)]], { x: "km", y: "TL" }, { bas: v.F, isaret: [[v.d0, v.F, String(v.d0), null], [v.u, v.F + v.p * (v.u - v.d0), String(v.u), "?"]] }),
      (v, f) => tarife(f, [[0, v.F], [v.d0, v.F], [v.u + 2, v.F + v.p * (v.u + 2 - v.d0)]], { x: "km", y: "TL" }, { bas: v.F, isaret: [[v.d0, v.F, String(v.d0), null], [v.u, v.C, "?", String(v.C)]] }),
      (v, f) => tarife(f, [[0, v.c], [v.k, v.c + v.m * v.k], [v.k + 6, v.c + v.m * v.k - v.n * 6]], { x: "x", y: "y" }, { bas: v.c, isaret: [[v.k, v.c + v.m * v.k, String(v.k), String(v.c + v.m * v.k)], [v.t, v.c + v.m * v.k - v.n * (v.t - v.k), String(v.t), null]], nok: [[v.t, v.c + v.m * v.k - v.n * (v.t - v.k), "?"]] }),
      (v, f) => tarife(f, [[0, 0], [0, v.A], [1, v.A], [1, v.A + v.B], [2, v.A + v.B], [2, v.A + 2 * v.B], [3, v.A + 2 * v.B], [3, v.A + 3 * v.B], [4, v.A + 3 * v.B]], { x: L(f, "saat", "hours", "Stunden"), y: "TL" }, { isaret: [[1, v.A, "1", String(v.A)], [2, v.A + v.B, "2", String(v.A + v.B)]] }),
      (v, f) => tarife(f, [[0, 0], [10, 10 * v.a], [v.u + 4, 10 * v.a + (v.u + 4 - 10) * v.b]], { x: "m³", y: "TL" }, { isaret: [[10, 10 * v.a, "10", String(10 * v.a)], [v.u, 10 * v.a + (v.u - 10) * v.b, String(v.u), "?"]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));
  const PQ = { p: { min: 1, max: 4 }, q: { min: 0, max: 3 }, a: { min: 1, max: 4 }, b: { min: 1, max: 4 } };

  // ---------- 1) Grafik öteleme ----------
  add({
    id: "mat-11-grafik-oteleme", topic: "mat-fonksiyon", level: 2,
    ...K({ ...PQ, x: "p + a", d1: "p - a", d2: "p + b", d3: "a", d4: "p + a + 1" }, ["p + a <= 7", "q + b <= 6"],
      T("Şekilde tepe noktası ({p}, {q}) olan f parabolü ve g(x) = f(x − {a}) + {b} fonksiyonunun grafiği verilmiştir. g'nin tepe noktasının apsisi kaçtır?",
        "The figure shows the parabola f with vertex ({p}, {q}) and the graph of g(x) = f(x − {a}) + {b}. What is the x-coordinate of the vertex of g?",
        "Die Abbildung zeigt die Parabel f mit dem Scheitel ({p}, {q}) und den Graphen von g(x) = f(x − {a}) + {b}. Welche x-Koordinate hat der Scheitel von g?"),
      S(["f(x − {a}) grafiği f'yi {a} birim sağa kaydırır.", "+{b} ise grafiği {b} birim yukarı taşır; apsisi değiştirmez.", "Tepe: ({p} + {a}, {q} + {b}) ⇒ apsis = {x}."],
        ["f(x − {a}) moves the graph of f {a} units to the right.", "+{b} moves it {b} units up and leaves the x-coordinate unchanged.", "Vertex: ({p} + {a}, {q} + {b}) ⇒ x-coordinate = {x}."],
        ["f(x − {a}) verschiebt den Graphen von f um {a} Einheiten nach rechts.", "+{b} verschiebt ihn um {b} nach oben; die x-Koordinate bleibt.", "Scheitel: ({p} + {a}, {q} + {b}) ⇒ x-Koordinate = {x}."])),
    // Kurgular: tepe apsisi, tepe ordinatı, dikey öteleme ile değer, dikey genişletme, ötelemeyi bulma
    scenarios: [
      {},
      K({ ...PQ, x: "q + b", d1: "q - b + 10", d2: "q + a", d3: "b", d4: "q + b + 1" }, ["p + a <= 7", "q + b <= 6", "q + b >= 1"],
        T("Şekildeki f parabolünün tepe noktası ({p}, {q}) noktasıdır. g(x) = f(x − {a}) + {b} olduğuna göre g'nin tepe noktasının ordinatı kaçtır?",
          "The parabola f in the figure has its vertex at ({p}, {q}). If g(x) = f(x − {a}) + {b}, what is the y-coordinate of the vertex of g?",
          "Die Parabel f in der Abbildung hat den Scheitel ({p}, {q}). Für g(x) = f(x − {a}) + {b}: Welche y-Koordinate hat der Scheitel von g?"),
        S(["f(x − {a}): {a} birim sağa (ordinat değişmez).", "+{b}: {b} birim yukarı.", "Ordinat = {q} + {b} = {x}."],
          ["f(x − {a}): {a} units right (y unchanged).", "+{b}: {b} units up.", "y-coordinate = {q} + {b} = {x}."],
          ["f(x − {a}): {a} nach rechts (y bleibt).", "+{b}: {b} nach oben.", "y-Koordinate = {q} + {b} = {x}."])),
      K({ p: { min: 2, max: 5 }, q: { min: 0, max: 2 }, t: { min: 0, max: 8 }, b: { min: 2, max: 6 }, F: "(t - p) * (t - p) / 2 + q", x: "F + b", d1: "F - b", d2: "F", d3: "F + 2 * b", d4: "F * b" }, ["t != p", "(t - p) % 2 == 0", "F <= 10"],
        T("Şekilde f fonksiyonunun grafiği ve üzerindeki ({t}, {F}) noktası verilmiştir. g(x) = f(x) + {b} olduğuna göre g({t}) kaçtır?",
          "The figure shows the graph of f and the point ({t}, {F}) on it. If g(x) = f(x) + {b}, what is g({t})?",
          "Die Abbildung zeigt den Graphen von f und den Punkt ({t}, {F}) darauf. Für g(x) = f(x) + {b}: Wie groß ist g({t})?"),
        S(["Grafikten f({t}) = {F}.", "g({t}) = f({t}) + {b}.", "g({t}) = {F} + {b} = {x}."],
          ["From the graph f({t}) = {F}.", "g({t}) = f({t}) + {b}.", "g({t}) = {F} + {b} = {x}."],
          ["Aus dem Graphen f({t}) = {F}.", "g({t}) = f({t}) + {b}.", "g({t}) = {F} + {b} = {x}."])),
      K({ m: { min: 1, max: 2 }, j: { min: 1, max: 3 }, t: "2 * j", F: "m * t / 2", x: "2 * F", d1: "F", d2: "F / 2", d3: "F + 2", d4: "4 * F" }, [],
        T("Şekilde f doğrusu ve g(x) = 2 · f(x) fonksiyonunun grafiği verilmiştir. f({t}) = {F} olduğuna göre g({t}) kaçtır?",
          "The figure shows the line f and the graph of g(x) = 2 · f(x). If f({t}) = {F}, what is g({t})?",
          "Die Abbildung zeigt die Gerade f und den Graphen von g(x) = 2 · f(x). Für f({t}) = {F}: Wie groß ist g({t})?"),
        S(["g, f'nin her değerini 2 ile çarpar (dikey genişletme).", "g({t}) = 2 · f({t}) = 2 · {F}.", "g({t}) = {x}."],
          ["g multiplies every value of f by 2 (vertical stretch).", "g({t}) = 2 · f({t}) = 2 · {F}.", "g({t}) = {x}."],
          ["g multipliziert jeden Wert von f mit 2 (Streckung in y-Richtung).", "g({t}) = 2 · f({t}) = 2 · {F}.", "g({t}) = {x}."])),
      K({ p: { min: 0, max: 2 }, q: { min: 0, max: 2 }, a: { min: 1, max: 5 }, b: { min: 1, max: 4 }, r: "p + a", x: "a", d1: "b", d2: "a + b", d3: "r", d4: "a + 1" }, ["r <= 7", "q + b <= 6"],
        T("Şekilde f parabolünün tepe noktası ({p}, {q}), g parabolünün tepe noktası ({r}, {=q+b}) noktasıdır. g(x) = f(x − k) + {b} olduğuna göre k kaçtır?",
          "In the figure the vertex of parabola f is ({p}, {q}) and the vertex of parabola g is ({r}, {=q+b}). If g(x) = f(x − k) + {b}, what is k?",
          "In der Abbildung hat die Parabel f den Scheitel ({p}, {q}) und die Parabel g den Scheitel ({r}, {=q+b}). Für g(x) = f(x − k) + {b}: Wie groß ist k?"),
        S(["f(x − k), grafiği k birim sağa kaydırır.", "Tepe apsisi {p} değerinden {r} değerine gelmiş: k = {r} − {p}.", "k = {x}."],
          ["f(x − k) moves the graph k units to the right.", "The vertex moved from x = {p} to x = {r}: k = {r} − {p}.", "k = {x}."],
          ["f(x − k) verschiebt den Graphen um k nach rechts.", "Der Scheitel wanderte von x = {p} nach x = {r}: k = {r} − {p}.", "k = {x}."])),
    ],
  });

  // ---------- 2) Tekne rotası ----------
  const R120 = { i: { min: 1, max: 5 }, k: { min: 1, max: 3 }, d1: "k * pick(i, 3, 5, 7, 5, 16)", d2: "k * pick(i, 5, 3, 8, 16, 5)", x: "k * pick(i, 7, 7, 13, 19, 19)" };
  const R60 = { i: { min: 1, max: 5 }, k: { min: 1, max: 3 }, d1: "k * pick(i, 3, 8, 5, 8, 15)", d2: "k * pick(i, 8, 3, 8, 15, 8)", x: "k * pick(i, 7, 7, 7, 13, 13)" };
  add({
    id: "mat-11-tekne-rota", topic: "mat-trigonometri", level: 3,
    ...K({ ...R120, d1x: "d1 + d2", d2x: "d1 + d2 - 1", d3x: "abs(d1 - d2) + 1", d4x: "x + 1" }, ["d1x != x"],
      T("Limandan çıkan bir tekne {d1} km doğuya gidiyor, sonra şekildeki gibi rotasını değiştirip {d2} km daha gidiyor; iki yol arasındaki açı 120°'dir. Tekne limandan kaç km uzaktadır? (cos 120° = −1/2)",
        "A boat leaves port, sails {d1} km east, then changes course as shown and sails another {d2} km; the angle between the two legs is 120°. How far is the boat from port, in km? (cos 120° = −1/2)",
        "Ein Boot verlässt den Hafen, fährt {d1} km nach Osten, ändert dann wie abgebildet den Kurs und fährt noch {d2} km; der Winkel zwischen beiden Strecken beträgt 120°. Wie weit ist das Boot vom Hafen entfernt, in km? (cos 120° = −1/2)"),
      S(["Kosinüs teoremi: d² = {d1}² + {d2}² − 2 · {d1} · {d2} · cos 120°.", "d² = {=d1*d1} + {=d2*d2} + {=d1*d2} = {=x*x}.", "d = {x} km."],
        ["Law of cosines: d² = {d1}² + {d2}² − 2 · {d1} · {d2} · cos 120°.", "d² = {=d1*d1} + {=d2*d2} + {=d1*d2} = {=x*x}.", "d = {x} km."],
        ["Kosinussatz: d² = {d1}² + {d2}² − 2 · {d1} · {d2} · cos 120°.", "d² = {=d1*d1} + {=d2*d2} + {=d1*d2} = {=x*x}.", "d = {x} km."]), { unit: "km", distractors: ["d1x", "d2x", "d3x", "d4x"], where: ["x > 0", "d1x > 0", "d2x > 0", "d3x > 0", "d4x > 0", ...distinct(["x", "d1x", "d2x", "d3x", "d4x"])] }),
    // Kurgular: 120° dönüş, 60° dönüş, iki teknenin hızlarından uzaklık, kapalı rotanın çevresi, dik dönüş
    scenarios: [
      {},
      K({ ...R60, d1x: "d1 + d2", d2x: "x + 2", d3x: "abs(d1 - d2)", d4x: "x - 1" }, [],
        T("Limandan çıkan bir tekne {d1} km gidiyor, sonra rotasını değiştirip {d2} km daha gidiyor; şekildeki gibi iki yol arasındaki açı 60°'dir. Tekne limandan kaç km uzaktadır? (cos 60° = 1/2)",
          "A boat leaves port, sails {d1} km, then changes course and sails another {d2} km; as shown, the angle between the two legs is 60°. How far is the boat from port, in km? (cos 60° = 1/2)",
          "Ein Boot verlässt den Hafen, fährt {d1} km, ändert den Kurs und fährt noch {d2} km; wie abgebildet beträgt der Winkel zwischen beiden Strecken 60°. Wie weit ist es vom Hafen entfernt, in km? (cos 60° = 1/2)"),
        S(["d² = {d1}² + {d2}² − 2 · {d1} · {d2} · cos 60°.", "d² = {=d1*d1} + {=d2*d2} − {=d1*d2} = {=x*x}.", "d = {x} km."],
          ["d² = {d1}² + {d2}² − 2 · {d1} · {d2} · cos 60°.", "d² = {=d1*d1} + {=d2*d2} − {=d1*d2} = {=x*x}.", "d = {x} km."],
          ["d² = {d1}² + {d2}² − 2 · {d1} · {d2} · cos 60°.", "d² = {=d1*d1} + {=d2*d2} − {=d1*d2} = {=x*x}.", "d = {x} km."]), { unit: "km", distractors: ["d1x", "d2x", "d3x", "d4x"], where: ["x > 0", "d1x > 0", "d2x > 0", "d3x > 0", "d4x > 0", ...distinct(["x", "d1x", "d2x", "d3x", "d4x"])] }),
      K({ i: { min: 1, max: 5 }, t: { min: 2, max: 4 }, v1: "pick(i, 3, 8, 5, 8, 15)", v2: "pick(i, 8, 3, 8, 15, 8)", d1: "v1", d2: "v2", x: "t * pick(i, 7, 7, 7, 13, 13)", d1x: "t * (v1 + v2)", d2x: "x + t", d3x: "t * abs(v1 - v2)", d4x: "pick(i, 7, 7, 7, 13, 13)" }, [],
        T("Aynı O limanından aynı anda çıkan iki tekneden biri saatte {v1} km, diğeri saatte {v2} km hızla gidiyor; rotaları arasındaki açı 60°'dir (şekil). {t} saat sonra tekneler arası uzaklık kaç km olur? (cos 60° = 1/2)",
          "Two boats leave port O at the same time, one at {v1} km/h and the other at {v2} km/h; the angle between their courses is 60° (figure). How far apart are they after {t} hours, in km? (cos 60° = 1/2)",
          "Zwei Boote verlassen gleichzeitig den Hafen O, eines mit {v1} km/h, das andere mit {v2} km/h; der Winkel zwischen den Kursen beträgt 60° (Abbildung). Wie weit sind sie nach {t} Stunden voneinander entfernt, in km? (cos 60° = 1/2)"),
        S(["{t} saatte alınan yollar: {=v1*t} km ve {=v2*t} km.", "d² = {=v1*t}² + {=v2*t}² − {=v1*t} · {=v2*t} = {=x*x}.", "d = {x} km."],
          ["Distances after {t} hours: {=v1*t} km and {=v2*t} km.", "d² = {=v1*t}² + {=v2*t}² − {=v1*t} · {=v2*t} = {=x*x}.", "d = {x} km."],
          ["Strecken nach {t} Stunden: {=v1*t} km und {=v2*t} km.", "d² = {=v1*t}² + {=v2*t}² − {=v1*t} · {=v2*t} = {=x*x}.", "d = {x} km."]), { unit: "km", distractors: ["d1x", "d2x", "d3x", "d4x"], where: ["x > 0", "d1x > 0", "d2x > 0", "d3x > 0", "d4x > 0", ...distinct(["x", "d1x", "d2x", "d3x", "d4x"])] }),
      K({ ...R120, P: "d1 + d2 + x", d1x: "d1 + d2", d2x: "2 * (d1 + d2)", d3x: "d1 + d2 + x + 2", d4x: "d1 + d2 + abs(d1 - d2)" }, [],
        T("Bir tekne limandan çıkıp {d1} km gidiyor, 120°'lik açıyla dönüp {d2} km daha gidiyor ve sonra doğrudan limana dönüyor (şekil). Teknenin bu turda aldığı toplam yol kaç km'dir? (cos 120° = −1/2)",
          "A boat leaves port, sails {d1} km, turns through the angle of 120° shown, sails {d2} km and then returns straight to port. How long is the whole trip, in km? (cos 120° = −1/2)",
          "Ein Boot fährt vom Hafen {d1} km, dreht um den abgebildeten Winkel von 120°, fährt {d2} km und kehrt dann direkt zum Hafen zurück. Wie lang ist die ganze Fahrt in km? (cos 120° = −1/2)"),
        S(["Dönüş yolu (kosinüs teoremi): d² = {=d1*d1} + {=d2*d2} + {=d1*d2} ⇒ d = {x} km.", "Toplam yol = {d1} + {d2} + {x}.", "Toplam = {P} km."],
          ["Way back (law of cosines): d² = {=d1*d1} + {=d2*d2} + {=d1*d2} ⇒ d = {x} km.", "Total = {d1} + {d2} + {x}.", "Total = {P} km."],
          ["Rückweg (Kosinussatz): d² = {=d1*d1} + {=d2*d2} + {=d1*d2} ⇒ d = {x} km.", "Gesamt = {d1} + {d2} + {x}.", "Gesamt = {P} km."]), { unit: "km", answer: "P", distractors: ["d1x", "d2x", "d3x", "d4x"], where: ["P > 0", "d1x > 0", "d2x > 0", "d3x > 0", "d4x > 0", ...distinct(["P", "d1x", "d2x", "d3x", "d4x"])] }),
      K({ i: { min: 1, max: 5 }, k: { min: 1, max: 3 }, d1: "k * pick(i, 3, 4, 5, 8, 12)", d2: "k * pick(i, 4, 3, 12, 15, 5)", x: "k * pick(i, 5, 5, 13, 17, 13)", d1x: "d1 + d2", d2x: "x + 1", d3x: "abs(d1 - d2)", d4x: "x - 1" }, [],
        T("Limandan çıkan bir tekne {d1} km doğuya, sonra şekildeki gibi dik açıyla dönüp {d2} km kuzeye gidiyor. Tekne limandan kaç km uzaktadır?",
          "A boat leaves port, sails {d1} km east, then turns through a right angle as shown and sails {d2} km north. How far is it from port, in km?",
          "Ein Boot fährt vom Hafen {d1} km nach Osten, dreht wie abgebildet rechtwinklig und fährt {d2} km nach Norden. Wie weit ist es vom Hafen entfernt, in km?"),
        S(["İki yol dik açı yapıyor (cos 90° = 0); kosinüs teoremi Pisagor'a dönüşür.", "d² = {d1}² + {d2}² = {=x*x}.", "d = {x} km."],
          ["The legs meet at a right angle (cos 90° = 0); the law of cosines becomes Pythagoras.", "d² = {d1}² + {d2}² = {=x*x}.", "d = {x} km."],
          ["Die Strecken stehen rechtwinklig (cos 90° = 0); der Kosinussatz wird zum Pythagoras.", "d² = {d1}² + {d2}² = {=x*x}.", "d = {x} km."]), { unit: "km", distractors: ["d1x", "d2x", "d3x", "d4x"], where: ["x > 0", "d1x > 0", "d2x > 0", "d3x > 0", "d4x > 0", ...distinct(["x", "d1x", "d2x", "d3x", "d4x"])] }),
    ],
  });

  // ---------- 3) Parçalı tarife ----------
  add({
    id: "mat-11-parcali-tarife", topic: "mat-fonksiyon", level: 2,
    ...K({ F: { min: 30, max: 60 }, d0: { min: 2, max: 4 }, p: { min: 8, max: 20 }, u: { min: 6, max: 15 }, x: "F + p * (u - d0)", d1: "F + p * u", d2: "p * (u - d0)", d3: "F + p * (u - d0) + p", d4: "F * u" }, ["u > d0 + 2"],
      T("Şekildeki grafik bir taksinin ücretini gösteriyor: ilk {d0} km için sabit {F} TL ödeniyor, sonraki her km için {p} TL ekleniyor. {u} km'lik bir yolculuk kaç TL tutar?",
        "The graph shows a taxi fare: a fixed {F} TL for the first {d0} km, plus {p} TL for each further km. How much does a {u} km ride cost, in TL?",
        "Der Graph zeigt einen Taxitarif: fest {F} TL für die ersten {d0} km, dann {p} TL für jeden weiteren km. Wie viel kostet eine Fahrt von {u} km in TL?"),
      S(["İlk {d0} km: {F} TL.", "Kalan yol: {u} − {d0} = {=u-d0} km → {=u-d0} · {p} = {=p*(u-d0)} TL.", "Ücret = {F} + {=p*(u-d0)} = {x} TL."],
        ["First {d0} km: {F} TL.", "Remaining distance: {u} − {d0} = {=u-d0} km → {=u-d0} · {p} = {=p*(u-d0)} TL.", "Fare = {F} + {=p*(u-d0)} = {x} TL."],
        ["Erste {d0} km: {F} TL.", "Restliche Strecke: {u} − {d0} = {=u-d0} km → {=u-d0} · {p} = {=p*(u-d0)} TL.", "Fahrpreis = {F} + {=p*(u-d0)} = {x} TL."]), { unit: "TL" }),
    // Kurgular: mesafeden ücret, ücretten mesafe, parçalı fonksiyonda değer, otopark, kademeli su tarifesi
    scenarios: [
      {},
      K({ F: { min: 30, max: 60 }, d0: { min: 2, max: 4 }, p: { min: 8, max: 20 }, u: { min: 6, max: 15 }, C: "F + p * (u - d0)", x: "u", d1: "u - d0", d2: "C / p", d3: "u + 1", d4: "u + d0" }, ["u > d0 + 2"],
        T("Şekildeki taksi tarifesinde ilk {d0} km için sabit {F} TL, sonraki her km için {p} TL ödeniyor. {C} TL ödeyen bir yolcu kaç km yol gitmiştir?",
          "In the taxi tariff shown, the first {d0} km cost a fixed {F} TL and each further km costs {p} TL. A passenger pays {C} TL. How many km was the ride?",
          "Beim abgebildeten Taxitarif kosten die ersten {d0} km fest {F} TL, jeder weitere km {p} TL. Ein Fahrgast zahlt {C} TL. Wie viele km war die Fahrt lang?"),
        S(["Sabit kısmın üstündeki tutar: {C} − {F} = {=C-F} TL.", "Bu tutar {=C-F} ÷ {p} = {=u-d0} km'ye karşılık gelir.", "Yol = {d0} + {=u-d0} = {x} km."],
          ["Amount above the fixed part: {C} − {F} = {=C-F} TL.", "This pays for {=C-F} ÷ {p} = {=u-d0} km.", "Distance = {d0} + {=u-d0} = {x} km."],
          ["Betrag über dem Fixanteil: {C} − {F} = {=C-F} TL.", "Das sind {=C-F} ÷ {p} = {=u-d0} km.", "Strecke = {d0} + {=u-d0} = {x} km."]), { unit: "km" }),
      K({ c: { min: 1, max: 4 }, m: { min: 1, max: 3 }, k: { min: 2, max: 4 }, n: { min: 1, max: 2 }, t: { min: 5, max: 8 }, x: "c + m * k - n * (t - k)", d1: "c + m * t", d2: "c + m * k", d3: "c + m * k + n * (t - k)", d4: "c + m * k - n * t" }, ["t <= k + 6"],
        T("Şekildeki grafik, x &lt; {k} için f(x) = {m}x + {c}, x ≥ {k} için eğimi −{n} olan azalan bir doğru olan parçalı f fonksiyonunu gösteriyor. f({t}) kaçtır?",
          "The graph shows the piecewise function f: f(x) = {m}x + {c} for x &lt; {k}, and a decreasing line with slope −{n} for x ≥ {k}. What is f({t})?",
          "Der Graph zeigt die abschnittsweise Funktion f: f(x) = {m}x + {c} für x &lt; {k} und eine fallende Gerade mit Steigung −{n} für x ≥ {k}. Wie groß ist f({t})?"),
        S(["Kırılma noktası: f({k}) = {m} · {k} + {c} = {=m*k+c}.", "x ≥ {k} için f(x) = {=m*k+c} − {n} · (x − {k}).", "f({t}) = {=m*k+c} − {n} · {=t-k} = {x}."],
          ["Break point: f({k}) = {m} · {k} + {c} = {=m*k+c}.", "For x ≥ {k}: f(x) = {=m*k+c} − {n} · (x − {k}).", "f({t}) = {=m*k+c} − {n} · {=t-k} = {x}."],
          ["Knickpunkt: f({k}) = {m} · {k} + {c} = {=m*k+c}.", "Für x ≥ {k}: f(x) = {=m*k+c} − {n} · (x − {k}).", "f({t}) = {=m*k+c} − {n} · {=t-k} = {x}."])),
      K({ A: { min: 20, max: 50 }, B: { min: 10, max: 25 }, h: { min: 3, max: 8 }, x: "A + B * (h - 1)", d1: "A * h", d2: "A + B * h", d3: "B * h", d4: "A + B * (h - 2)" }, [],
        T("Şekildeki otopark tarifesinde ilk saat {A} TL, sonraki her saat (ya da saatin bir kısmı) {B} TL'dir. Arabasını tam {h} saat bırakan biri kaç TL öder?",
          "In the car park tariff shown, the first hour costs {A} TL and each further hour (or part of an hour) costs {B} TL. How much does someone pay for parking exactly {h} hours, in TL?",
          "Beim abgebildeten Parkhaustarif kostet die erste Stunde {A} TL, jede weitere (angefangene) Stunde {B} TL. Wie viel zahlt jemand für genau {h} Stunden in TL?"),
        S(["İlk saat: {A} TL.", "Kalan {=h-1} saat: {=h-1} · {B} = {=B*(h-1)} TL.", "Toplam = {A} + {=B*(h-1)} = {x} TL."],
          ["First hour: {A} TL.", "Remaining {=h-1} hours: {=h-1} · {B} = {=B*(h-1)} TL.", "Total = {A} + {=B*(h-1)} = {x} TL."],
          ["Erste Stunde: {A} TL.", "Restliche {=h-1} Stunden: {=h-1} · {B} = {=B*(h-1)} TL.", "Gesamt = {A} + {=B*(h-1)} = {x} TL."]), { unit: "TL" }),
      K({ a: { min: 10, max: 20 }, b: { min: 15, max: 35 }, u: { min: 12, max: 30 }, x: "10 * a + (u - 10) * b", d1: "u * a", d2: "u * b", d3: "10 * b + (u - 10) * a", d4: "10 * a + u * b" }, ["b > a"],
        T("Şekildeki kademeli su tarifesinde ilk 10 m³'ün her m³'ü {a} TL, 10 m³'ün üstündeki her m³ {b} TL'dir. Bir ayda {u} m³ su kullanan aile kaç TL öder?",
          "In the stepped water tariff shown, each of the first 10 m³ costs {a} TL and each m³ above 10 costs {b} TL. How much does a family that uses {u} m³ in a month pay, in TL?",
          "Beim abgebildeten Stufentarif kostet jeder der ersten 10 m³ {a} TL, jeder m³ darüber {b} TL. Wie viel zahlt eine Familie, die im Monat {u} m³ verbraucht, in TL?"),
        S(["İlk 10 m³: 10 · {a} = {=10*a} TL.", "Kalan {=u-10} m³: {=u-10} · {b} = {=(u-10)*b} TL.", "Toplam = {=10*a} + {=(u-10)*b} = {x} TL."],
          ["First 10 m³: 10 · {a} = {=10*a} TL.", "Remaining {=u-10} m³: {=u-10} · {b} = {=(u-10)*b} TL.", "Total = {=10*a} + {=(u-10)*b} = {x} TL."],
          ["Erste 10 m³: 10 · {a} = {=10*a} TL.", "Restliche {=u-10} m³: {=u-10} · {b} = {=(u-10)*b} TL.", "Gesamt = {=10*a} + {=(u-10)*b} = {x} TL."]), { unit: "TL" }),
    ],
  });
})();
