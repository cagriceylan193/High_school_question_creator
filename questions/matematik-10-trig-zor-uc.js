// MATEMATİK · 10. sınıf (Maarif MAT.10.1 geometrik şekiller: dik üçgende trigonometrik oranlar ve özdeşlikler,
// üçgende alan, sinüs ve kosinüs teoremi), zor düzey: kesirli kosinüslerle kosinüs teoremi, paralelkenar köşegeni ve
// kenarortay, çok adımlı özdeşlikler, sinüslü alan formülüyle üçgen ve dörtgen alanları (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-trig-zor-uc.js üçgenleri ve dörtgenleri koordinatlarla
// gerçekten çizip uzunluk, açı ve alanları ölçer; özdeşliklerde açıyı Math.asin/atan2 ile kurup ifadeyi hesaplar.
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
  const ucgen = (f, et, cember, not) => {
    const A = [130, 50], B = [50, 176], C = [262, 176], s = f.svg(310, (cember ? 240 : 206) + (not ? 18 : 0));
    if (cember) { const ax = A[0], ay = A[1], bx = B[0], by = B[1], cx = C[0], cy = C[1], d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)), ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d, uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d, R = Math.hypot(ax - ux, ay - uy), k = 0.9, o = (p) => [155 + (p[0] - ux) * k, 120 + (p[1] - uy) * k];
      const [A2, B2, C2] = [A, B, C].map(o); s.add(f.circle(155, 120, R * k, "ln"), f.poly([A2, B2, C2], "liq"), f.poly([A2, B2, C2], "ln"), f.dot(155, 120, 3));
      if (et.R) s.add(f.line(155, 120, C2[0], C2[1], "dash"), f.text((155 + C2[0]) / 2 + 4, (120 + C2[1]) / 2 - 6, et.R, { size: 12, halo: true }));
      s.add(f.text(A2[0], A2[1] - 8, "A", { size: 12, cls: "b" }), f.text(B2[0] - 10, B2[1] + 6, "B", { size: 12, cls: "b" }), f.text(C2[0] + 10, C2[1] + 6, "C", { size: 12, cls: "b" }));
      if (et.a) s.add(f.text((B2[0] + C2[0]) / 2, B2[1] + 18, et.a, { size: 12, halo: true }));
      if (et.A) s.add(f.text(A2[0], A2[1] + 26, et.A, { size: 11, halo: true }));
      if (not) s.add(f.text(155, 254, not, { size: 11, cls: "mut" }));
      return s; }
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln"), f.text(130, 40, "A", { size: 12, cls: "b" }), f.text(40, 186, "B", { size: 12, cls: "b" }), f.text(272, 186, "C", { size: 12, cls: "b" }));
    if (et.a) s.add(f.text(156, 196, et.a, { size: 12, halo: true }));
    if (et.b) s.add(f.text(206, 106, et.b, { size: 12, a: "start", halo: true }));
    if (et.c) s.add(f.text(82, 106, et.c, { size: 12, a: "end", halo: true }));
    if (et.A) s.add(f.text(150, 50, et.A, { size: 11, a: "start", halo: true }));
    if (et.B) s.add(f.text(76, 166, et.B, { size: 11, a: "start", halo: true }));
    if (et.C) s.add(f.text(236, 166, et.C, { size: 11, a: "end", halo: true }));
    if (not) s.add(f.text(155, 218, not, { size: 11, cls: "mut" }));
    return s;
  };
  const cizim = (f, P, dolgu, kenar, ad, et, not) => {
    const s = f.svg(310, not ? 222 : 206);
    if (dolgu) s.add(f.poly(dolgu.map((n) => P[n]), "liq"));
    kenar.forEach(([u, w, c]) => s.add(f.line(P[u][0], P[u][1], P[w][0], P[w][1], c || "ln")));
    Object.keys(ad).forEach((n) => s.add(f.text(P[n][0] + ad[n][0], P[n][1] + ad[n][1], n, { size: 12, cls: "b" })));
    et.forEach(([x, y, m, a]) => s.add(f.text(x, y, m, { size: 12, a: a || "middle", halo: true })));
    if (not) s.add(f.text(155, 216, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yay = (f, cx, cy, r, a0, a1) => { const p = []; for (let i = 0; i <= 24; i++) { const t = ((a0 + ((a1 - a0) * i) / 24) * Math.PI) / 180; p.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); } return f.polyline(p, "thin"); };
  const dikUcgen = (f, et, not) => {
    const s = f.svg(310, not ? 214 : 196), B = [50, 170], C = [250, 170], A = [250, 50];
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln"), f.polyline([[236, 170], [236, 156], [250, 156]], "thin"), yay(f, 50, 170, 30, 0, 31), f.text(92, 160, "x", { size: 13, cls: "b" }));
    s.add(f.text(260, 46, "A", { size: 12, cls: "b", a: "start" }), f.text(38, 182, "B", { size: 12, cls: "b" }), f.text(262, 182, "C", { size: 12, cls: "b" }));
    if (et.k) s.add(f.text(150, 188, et.k, { size: 12, halo: true }));
    if (et.r) s.add(f.text(258, 114, et.r, { size: 12, a: "start", halo: true }));
    if (et.h) s.add(f.text(136, 100, et.h, { size: 12, a: "end", halo: true }));
    if (not) s.add(f.text(155, 208, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-kosinus-teoremi-zor": [
      (v, f) => ucgen(f, { a: String(v.a), b: String(v.b), C: "cos C = " + v.p + "/" + v.q, c: "c" }),
      (v, f) => ucgen(f, { a: String(v.a), b: String(v.b), c: String(v.c) }, false, L(f, "c en uzun kenar", "c is the longest side", "c ist die längste Seite")),
      (v, f) => cizim(f, { A: [40, 170], B: [200, 170], C: [270, 60], D: [110, 60] }, ["A", "B", "C", "D"], [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C", "dash"]], { A: [-10, 12], B: [8, 12], C: [10, -4], D: [-10, -4] }, [[120, 188, String(v.a)], [62, 112, String(v.b), "end"], [70, 160, "α", "start"]], "cos α = " + v.p + "/" + v.q),
      (v, f) => cizim(f, { A: [130, 40], B: [40, 176], C: [262, 176], D: [151, 176] }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"], ["A", "D", "dash"]], { A: [0, -8], B: [-10, 12], C: [10, 12], D: [0, 16] }, [[82, 106, String(v.b), "end"], [206, 106, String(v.a), "start"], [96, 194, String(v.c / 2)], [206, 194, String(v.c / 2)]], L(f, "D: [BC] kenarının orta noktası", "D: midpoint of [BC]", "D: Mitte von [BC]")),
      (v, f) => ucgen(f, { a: v.x1 * v.k + " cm", b: v.x2 * v.k + " cm", c: v.x3 * v.k + " cm" }, false, L(f, "C açısı aranıyor", "find angle C", "Winkel C gesucht")),
    ],
    "mat-10-ozdeslik-zor": [
      (v, f) => kutu(f, ["45° < x < 90°", "sin x + cos x = " + (v.a + v.b) + "/" + v.c]),
      (v, f) => kutu(f, [L(f, "x dar açı", "x is acute", "x ist spitz"), "(sin x + cos x) / (sin x − cos x) = " + (v.t + v.u) + "/" + (v.t - v.u)]),
      (v, f) => dikUcgen(f, { k: String(v.p), h: String(v.q) }, L(f, "C dik açı", "C is a right angle", "C ist ein rechter Winkel")),
      (v, f) => kutu(f, [L(f, "x dar açı", "x is acute", "x ist spitz"), "sin x · cos x = " + v.p + "/" + v.q]),
      (v, f) => kutu(f, ["0° < x < 90°", "sin x = " + v.t + " · cos x"]),
    ],
    "mat-10-ucgen-alan-trig-zor": [
      (v, f) => ucgen(f, { a: v.a + " m", b: v.b + " m", C: "cos C = " + v.cp + "/" + v.cq }),
      (v, f) => cizim(f, { A: [155, 110], B: [60, 50], C: [80, 180], D: [250, 60], E: [230, 180] }, ["A", "B", "C"], [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"], ["A", "E"], ["D", "E"]], { A: [0, -10], B: [-10, -4], C: [-10, 12], D: [10, -4], E: [10, 12] }, [[100, 74, String(v.b), "end"], [110, 152, String(v.c), "end"], [208, 78, String(v.d), "start"], [198, 152, String(v.e), "start"]], L(f, "∠BAC + ∠DAE = 180°", "∠BAC + ∠DAE = 180°", "∠BAC + ∠DAE = 180°")),
      (v, f) => cizim(f, { A: [40, 120], B: [170, 40], C: [270, 120], D: [120, 186], O: [150, 120] }, ["A", "B", "C", "D"], [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C", "dash"], ["B", "D", "dash"]], { A: [-10, 4], B: [0, -8], C: [10, 4], D: [0, 16] }, [[220, 112, "e = " + v.e1], [152, 80, "f = " + v.e2, "start"]], L(f, "köşegenler arasındaki açı θ, cos θ = ", "angle between diagonals θ, cos θ = ", "Winkel zwischen den Diagonalen θ, cos θ = ") + v.cp + "/" + v.cq),
      (v, f) => ucgen(f, { a: v.a + " cm", b: v.b + " cm", C: "tan C = " + v.tp + "/" + v.tr }),
      (v, f) => kutu(f, ["Alan(ABC) = Alan(DEF)", "|AB| = x, |AC| = " + v.b + ", sin A = " + v.s1 + "/" + v.q1, "|DE| = " + v.a2 + ", |DF| = " + v.c2 + ", ∠D = " + v.ang + "°"]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const CF = { ic: { min: 1, max: 10 }, p: "pick(ic, 1, 1, 2, 1, 3, 3, 4, 2, 5, 5)", q: "pick(ic, 2, 3, 3, 4, 4, 5, 5, 5, 6, 8)" };
  const CS = { it: { min: 1, max: 6 }, cp: "pick(it, 3, 4, 5, 12, 8, 15)", sp: "pick(it, 4, 3, 12, 5, 15, 8)", cq: "pick(it, 5, 5, 13, 13, 17, 17)" };
  // ---------- 1) Kosinüs teoremi ----------
  add({
    id: "mat-10-kosinus-teoremi-zor", topic: "mat-trigonometri", level: 3, kesir: true,
    ...K({ ...CF, a: { min: 3, max: 12 }, b: { min: 3, max: 12 }, x: "a * a + b * b - 2 * a * b * p / q", d1: "a * a + b * b + 2 * a * b * p / q", d2: "a * a + b * b", d3: "(a - b) * (a - b)", d4: "a * a + b * b - 2 * a * b * p / q + 1" }, ["(2 * a * b * p) % q == 0", "a != b"],
      T("Şekildeki ABC üçgeninde |BC| = {a}, |AC| = {b} ve cos C = {p}/{q} olduğuna göre |AB|² kaçtır?",
        "In triangle ABC in the figure, |BC| = {a}, |AC| = {b} and cos C = {p}/{q}. What is |AB|²?",
        "Im Dreieck ABC der Abbildung ist |BC| = {a}, |AC| = {b} und cos C = {p}/{q}. Wie groß ist |AB|²?"),
      S(["Kosinüs teoremi: |AB|² = {a}² + {b}² − 2 · {a} · {b} · cos C.", "|AB|² = {=a*a+b*b} − {=2*a*b*p/q}.", "|AB|² = {x:k}."],
        ["Law of cosines: |AB|² = {a}² + {b}² − 2 · {a} · {b} · cos C.", "|AB|² = {=a*a+b*b} − {=2*a*b*p/q}.", "|AB|² = {x:k}."],
        ["Kosinussatz: |AB|² = {a}² + {b}² − 2 · {a} · {b} · cos C.", "|AB|² = {=a*a+b*b} − {=2*a*b*p/q}.", "|AB|² = {x:k}."])),
    // Kurgular: kesirli kosinüsle üçüncü kenarın karesi, üç kenardan en büyük açının kosinüsü, paralelkenarın uzun köşegeni, kenarortay uzunluğunun karesi, tam sayı kenarlardan 60° ya da 120° açı
    scenarios: [
      {},
      K({ a: { min: 3, max: 12 }, b: { min: 3, max: 12 }, c: { min: 4, max: 15 }, x: "(a * a + b * b - c * c) / (2 * a * b)", d1: "(a * a + b * b - c * c) / (a * b)", d2: "(a * a + c * c - b * b) / (2 * a * c)", d3: "c / (a + b)", d4: "(a * a + b * b - c * c) / (2 * a * b) + 1 / 2" }, ["c > a", "c > b", "a * a + b * b > c * c"],
        T("Kenar uzunlukları şekilde verilen ABC üçgeninin en büyük açısının kosinüsü kaçtır?",
          "What is the cosine of the largest angle of triangle ABC with the side lengths in the figure?",
          "Wie groß ist der Kosinus des größten Winkels im Dreieck ABC mit den Seitenlängen der Abbildung?"),
        S(["En büyük açı en uzun kenar olan c = {c} karşısındaki C açısıdır.", "cos C = ({a}² + {b}² − {c}²) / (2 · {a} · {b}) = {=a*a+b*b-c*c} / {=2*a*b}.", "cos C = {x:k}; pozitif olduğundan üçgen dar açılıdır."],
          ["The largest angle is C, opposite the longest side c = {c}.", "cos C = ({a}² + {b}² − {c}²) / (2 · {a} · {b}) = {=a*a+b*b-c*c} / {=2*a*b}.", "cos C = {x:k}; it is positive, so the triangle is acute."],
          ["Der größte Winkel ist C gegenüber der längsten Seite c = {c}.", "cos C = ({a}² + {b}² − {c}²) / (2 · {a} · {b}) = {=a*a+b*b-c*c} / {=2*a*b}.", "cos C = {x:k}; positiv, also spitzwinklig."])),
      K({ ...CF, a: { min: 3, max: 12 }, b: { min: 3, max: 12 }, x: "a * a + b * b + 2 * a * b * p / q", d1: "a * a + b * b - 2 * a * b * p / q", d2: "a * a + b * b", d3: "a * a + b * b + 2 * a * b", d4: "a * a + b * b + 2 * a * b * p / q - 1" }, ["(2 * a * b * p) % q == 0", "a != b"],
        T("Şekildeki ABCD paralelkenarında |AB| = {a}, |AD| = {b} ve A açısı α için cos α = {p}/{q}. Uzun köşegen |AC| olduğuna göre |AC|² kaçtır?",
          "In parallelogram ABCD in the figure, |AB| = {a}, |AD| = {b} and the angle α at A has cos α = {p}/{q}. The long diagonal is |AC|. What is |AC|²?",
          "Im Parallelogramm ABCD ist |AB| = {a}, |AD| = {b}, und für den Winkel α bei A gilt cos α = {p}/{q}. Die lange Diagonale ist |AC|. Wie groß ist |AC|²?"),
        S(["ABC üçgeninde B açısı 180° − α'dır; cos B = −{p}/{q}.", "|AC|² = {a}² + {b}² − 2 · {a} · {b} · (−{p}/{q}) = {=a*a+b*b} + {=2*a*b*p/q}.", "|AC|² = {x:k}."],
          ["In triangle ABC the angle at B is 180° − α, so cos B = −{p}/{q}.", "|AC|² = {a}² + {b}² − 2 · {a} · {b} · (−{p}/{q}) = {=a*a+b*b} + {=2*a*b*p/q}.", "|AC|² = {x:k}."],
          ["Im Dreieck ABC ist der Winkel bei B gleich 180° − α, also cos B = −{p}/{q}.", "|AC|² = {a}² + {b}² − 2 · {a} · {b} · (−{p}/{q}) = {=a*a+b*b} + {=2*a*b*p/q}.", "|AC|² = {x:k}."])),
      K({ a: { min: 4, max: 12 }, b: { min: 4, max: 12 }, h: { min: 2, max: 8 }, c: "2 * h", x: "(2 * a * a + 2 * b * b - c * c) / 4", d1: "(2 * a * a + 2 * b * b - c * c) / 2", d2: "(a * a + b * b) / 2", d3: "(2 * a * a + 2 * b * b - c * c) / 4 + c", d4: "(a + b) * (a + b) / 4" }, ["c < a + b", "a < b + c", "b < a + c", "a != b"],
        T("Şekildeki ABC üçgeninde |AB| = {b}, |AC| = {a}, |BC| = {c} ve D noktası [BC] kenarının orta noktasıdır. |AD|² kaçtır?",
          "In triangle ABC in the figure, |AB| = {b}, |AC| = {a}, |BC| = {c} and D is the midpoint of [BC]. What is |AD|²?",
          "Im Dreieck ABC ist |AB| = {b}, |AC| = {a}, |BC| = {c}, und D ist die Mitte von [BC]. Wie groß ist |AD|²?"),
        S(["ABD ve ADC üçgenlerinde D açıları bütünlerdir; kosinüsleri birbirinin tersidir.", "{b}² = |AD|² + {h}² − 2 · {h} · |AD| cos D ve {a}² = |AD|² + {h}² + 2 · {h} · |AD| cos D; toplanınca {=a*a+b*b} = 2|AD|² + {=2*h*h}.", "|AD|² = {x:k}."],
          ["In ABD and ADC the angles at D are supplementary, so their cosines are opposite.", "{b}² = |AD|² + {h}² − 2 · {h} · |AD| cos D and {a}² = |AD|² + {h}² + 2 · {h} · |AD| cos D; adding gives {=a*a+b*b} = 2|AD|² + {=2*h*h}.", "|AD|² = {x:k}."],
          ["In ABD und ADC sind die Winkel bei D Nebenwinkel; ihre Kosinuswerte sind entgegengesetzt.", "{b}² = |AD|² + {h}² − 2 · {h} · |AD| cos D und {a}² = |AD|² + {h}² + 2 · {h} · |AD| cos D; addiert {=a*a+b*b} = 2|AD|² + {=2*h*h}.", "|AD|² = {x:k}."])),
      K({ iu: { min: 1, max: 10 }, x1: "pick(iu, 3, 5, 7, 8, 5, 16, 3, 7, 5, 11)", x2: "pick(iu, 8, 8, 15, 15, 21, 21, 5, 8, 16, 24)", x3: "pick(iu, 7, 7, 13, 13, 19, 19, 7, 13, 19, 31)", x: "pick(iu, 60, 60, 60, 60, 60, 60, 120, 120, 120, 120)", k: { min: 1, max: 3 }, d1: "180 - x", d2: "90", d3: "30", d4: "150" }, [],
        T("Kenarları şekilde verilen üçgende {=x3*k} cm'lik kenarın karşısındaki C açısı kaç derecedir?",
          "In the triangle with the sides given in the figure, how many degrees is the angle C opposite the {=x3*k} cm side?",
          "Wie viel Grad hat im Dreieck der Abbildung der Winkel C gegenüber der {=x3*k}-cm-Seite?"),
        S(["cos C = ({=x1*k}² + {=x2*k}² − {=x3*k}²) / (2 · {=x1*k} · {=x2*k}).", "cos C = {=(x1*x1+x2*x2-x3*x3)/(2*x1*x2):k}.", "C = {x}°."],
          ["cos C = ({=x1*k}² + {=x2*k}² − {=x3*k}²) / (2 · {=x1*k} · {=x2*k}).", "cos C = {=(x1*x1+x2*x2-x3*x3)/(2*x1*x2):k}.", "C = {x}°."],
          ["cos C = ({=x1*k}² + {=x2*k}² − {=x3*k}²) / (2 · {=x1*k} · {=x2*k}).", "cos C = {=(x1*x1+x2*x2-x3*x3)/(2*x1*x2):k}.", "C = {x}°."])),
    ],
  });

  // ---------- 2) Çok adımlı özdeşlikler ----------
  add({
    id: "mat-10-ozdeslik-zor", topic: "mat-trigonometri", level: 3, kesir: true,
    ...K({ j: { min: 1, max: 5 }, a: "pick(j, 3, 5, 8, 7, 20)", b: "pick(j, 4, 12, 15, 24, 21)", c: "pick(j, 5, 13, 17, 25, 29)", x: "(b - a) / c", d1: "(a + b) / c", d2: "(b * b - a * a) / (c * c)", d3: "1 / c", d4: "(b - a) / (a + b)" }, [],
      T("Şekilde verilen koşullara göre sin x − cos x farkı kaçtır?",
        "Under the conditions in the figure, what is sin x − cos x?",
        "Wie groß ist sin x − cos x unter den Bedingungen der Abbildung?"),
      S(["(sin x + cos x)² + (sin x − cos x)² = 2 olduğundan (sin x − cos x)² = 2 − {=(a+b)*(a+b)}/{=c*c} = {=(b-a)*(b-a)}/{=c*c}.", "45° < x < 90° iken sin x > cos x; fark pozitiftir.", "sin x − cos x = {x:k}."],
        ["Since (sin x + cos x)² + (sin x − cos x)² = 2, (sin x − cos x)² = 2 − {=(a+b)*(a+b)}/{=c*c} = {=(b-a)*(b-a)}/{=c*c}.", "For 45° < x < 90°, sin x > cos x, so the difference is positive.", "sin x − cos x = {x:k}."],
        ["Wegen (sin x + cos x)² + (sin x − cos x)² = 2 ist (sin x − cos x)² = 2 − {=(a+b)*(a+b)}/{=c*c} = {=(b-a)*(b-a)}/{=c*c}.", "Für 45° < x < 90° ist sin x > cos x, die Differenz positiv.", "sin x − cos x = {x:k}."])),
    // Kurgular: toplamdan fark, toplamın farka oranından tanjant, dik üçgende 1/(1 + sin) + 1/(1 − sin), çarpımdan altıncı kuvvetler toplamı, sinüs kosinüsün katıyken çarpım
    scenarios: [
      {},
      K({ ip: { min: 1, max: 10 }, t: "pick(ip, 2, 3, 3, 4, 4, 5, 5, 5, 7, 7)", u: "pick(ip, 1, 1, 2, 1, 3, 2, 3, 4, 3, 5)", x: "t / u", d1: "u / t", d2: "(t + u) / (t - u)", d3: "t / u + 1", d4: "(t - u) / (t + u)" }, [],
        T("Şekildeki eşitliği sağlayan x dar açısı için tan x kaçtır?",
          "For the acute angle x satisfying the equation in the figure, what is tan x?",
          "Wie groß ist tan x für den spitzen Winkel x, der die Gleichung der Abbildung erfüllt?"),
        S(["Pay ve payda cos x ile bölünür: (tan x + 1) / (tan x − 1) = {=t+u}/{=t-u}.", "İçler-dışlar: {=t-u}(tan x + 1) = {=t+u}(tan x − 1), yani {=2*u} tan x = {=2*t}.", "tan x = {x:k}."],
          ["Divide numerator and denominator by cos x: (tan x + 1) / (tan x − 1) = {=t+u}/{=t-u}.", "Cross-multiply: {=t-u}(tan x + 1) = {=t+u}(tan x − 1), so {=2*u} tan x = {=2*t}.", "tan x = {x:k}."],
          ["Zähler und Nenner durch cos x teilen: (tan x + 1) / (tan x − 1) = {=t+u}/{=t-u}.", "Über Kreuz: {=t-u}(tan x + 1) = {=t+u}(tan x − 1), also {=2*u} tan x = {=2*t}.", "tan x = {x:k}."])),
      K({ p: { min: 1, max: 8 }, q: { min: 2, max: 9 }, x: "2 * q * q / (p * p)", d1: "2 * q / p", d2: "q * q / (p * p)", d3: "2 * p * p / (q * q)", d4: "2 * q * q / (p * p) + 1" }, ["p < q"],
        T("Şekildeki ABC dik üçgeninde |BC| = {p} ve |AB| = {q} birimdir. 1 / (1 + sin x) + 1 / (1 − sin x) ifadesinin değeri kaçtır?",
          "In the right triangle ABC in the figure, |BC| = {p} and |AB| = {q} units. What is 1 / (1 + sin x) + 1 / (1 − sin x)?",
          "Im rechtwinkligen Dreieck ABC ist |BC| = {p} und |AB| = {q} Einheiten. Welchen Wert hat 1 / (1 + sin x) + 1 / (1 − sin x)?"),
        S(["Paydalar eşitlenir: ((1 − sin x) + (1 + sin x)) / (1 − sin² x) = 2 / cos² x.", "cos x = komşu / hipotenüs = {p}/{q}.", "Değer 2 / ({p}/{q})² = {x:k}."],
          ["Common denominator: ((1 − sin x) + (1 + sin x)) / (1 − sin² x) = 2 / cos² x.", "cos x = adjacent / hypotenuse = {p}/{q}.", "Value 2 / ({p}/{q})² = {x:k}."],
          ["Gemeinsamer Nenner: ((1 − sin x) + (1 + sin x)) / (1 − sin² x) = 2 / cos² x.", "cos x = Ankathete / Hypotenuse = {p}/{q}.", "Wert 2 / ({p}/{q})² = {x:k}."])),
      K({ ir: { min: 1, max: 9 }, p: "pick(ir, 1, 1, 1, 2, 1, 3, 1, 3, 2)", q: "pick(ir, 2, 3, 4, 5, 5, 7, 6, 8, 7)", x: "1 - 3 * p * p / (q * q)", d1: "1 - 2 * p * p / (q * q)", d2: "3 * p * p / (q * q)", d3: "1 - p * p / (q * q)", d4: "1 - 3 * p / q" }, ["3 * p < q"],
        T("Şekildeki koşullara göre sin⁶ x + cos⁶ x toplamı kaçtır?",
          "Under the conditions in the figure, what is sin⁶ x + cos⁶ x?",
          "Wie groß ist sin⁶ x + cos⁶ x unter den Bedingungen der Abbildung?"),
        S(["a = sin² x, b = cos² x için a + b = 1 ve a³ + b³ = (a + b)³ − 3ab(a + b).", "sin⁶ x + cos⁶ x = 1 − 3 sin² x cos² x = 1 − 3 · ({p}/{q})².", "Değer {x:k}."],
          ["With a = sin² x, b = cos² x: a + b = 1 and a³ + b³ = (a + b)³ − 3ab(a + b).", "sin⁶ x + cos⁶ x = 1 − 3 sin² x cos² x = 1 − 3 · ({p}/{q})².", "Value {x:k}."],
          ["Mit a = sin² x, b = cos² x: a + b = 1 und a³ + b³ = (a + b)³ − 3ab(a + b).", "sin⁶ x + cos⁶ x = 1 − 3 sin² x cos² x = 1 − 3 · ({p}/{q})².", "Wert {x:k}."])),
      K({ t: { min: 2, max: 6 }, x: "t / (1 + t * t)", d1: "t", d2: "1 / (1 + t * t)", d3: "t / (1 + t)", d4: "t * t / (1 + t * t)" }, [],
        T("Şekildeki eşitliği sağlayan x açısı için sin x · cos x çarpımı kaçtır?",
          "For the angle x satisfying the equation in the figure, what is sin x · cos x?",
          "Wie groß ist sin x · cos x für den Winkel x, der die Gleichung der Abbildung erfüllt?"),
        S(["tan x = {t}.", "sin x · cos x = sin x cos x / (sin² x + cos² x); pay ve payda cos² x ile bölünür: tan x / (tan² x + 1).", "Değer {t} / {=t*t+1} = {x:k}."],
          ["tan x = {t}.", "sin x · cos x = sin x cos x / (sin² x + cos² x); dividing by cos² x gives tan x / (tan² x + 1).", "Value {t} / {=t*t+1} = {x:k}."],
          ["tan x = {t}.", "sin x · cos x = sin x cos x / (sin² x + cos² x); durch cos² x geteilt: tan x / (tan² x + 1).", "Wert {t} / {=t*t+1} = {x:k}."])),
    ],
  });

  // ---------- 3) Sinüslü alan formülü ----------
  add({
    id: "mat-10-ucgen-alan-trig-zor", topic: "mat-trigonometri", level: 3, kesir: true,
    ...K({ ...CS, a: { min: 3, max: 20 }, b: { min: 3, max: 20 }, x: "a * b * sp / (2 * cq)", d1: "a * b * cp / (2 * cq)", d2: "a * b / 2", d3: "a * b * sp / cq", d4: "a * b * sp / (2 * cq) + 1" }, [],
      T("Üçgen biçimli bir arsanın iki kenarı {a} m ve {b} m, bu kenarlar arasındaki açının kosinüsü ise {cp}/{cq} olarak ölçülmüştür (şekil). Arsanın alanı kaç m²dir?",
        "A triangular plot has two sides of {a} m and {b} m, and the cosine of the angle between them is {cp}/{cq} (figure). What is its area in m²?",
        "Ein dreieckiges Grundstück hat zwei Seiten von {a} m und {b} m; der Kosinus des eingeschlossenen Winkels ist {cp}/{cq} (Abbildung). Wie viele m² ist es groß?"),
      S(["sin C = √(1 − ({cp}/{cq})²) = {sp}/{cq} (C dar açı).", "Alan = ½ · {a} · {b} · sin C.", "Alan = {x:k} m²."],
        ["sin C = √(1 − ({cp}/{cq})²) = {sp}/{cq} (C is acute).", "Area = ½ · {a} · {b} · sin C.", "Area = {x:k} m²."],
        ["sin C = √(1 − ({cp}/{cq})²) = {sp}/{cq} (C spitz).", "Fläche = ½ · {a} · {b} · sin C.", "Fläche = {x:k} m²."])),
    // Kurgular: kosinüsten sinüs bulup üçgen alanı, açıları bütünler iki üçgenin alan oranı, köşegenler ve aradaki açıyla dörtgen alanı, tanjanttan sinüs bulup alan, eşit alanlı iki üçgende bilinmeyen kenar
    scenarios: [
      {},
      K({ b: { min: 2, max: 12 }, c: { min: 2, max: 12 }, d: { min: 2, max: 12 }, e: { min: 2, max: 12 }, S: { min: 6, max: 40 }, x: "S * b * c / (d * e)", d1: "S * d * e / (b * c)", d2: "S", d3: "S * (b + c) / (d + e)", d4: "S * b * c / (d * e) + S" }, ["b * c != d * e"],
        T("Şekilde |AB| = {b}, |AC| = {c}, |AD| = {d}, |AE| = {e} ve ∠BAC + ∠DAE = 180°'dir. ADE üçgeninin alanı {S} birim kare ise ABC üçgeninin alanı kaç birim karedir?",
          "In the figure |AB| = {b}, |AC| = {c}, |AD| = {d}, |AE| = {e} and ∠BAC + ∠DAE = 180°. If triangle ADE has area {S}, what is the area of triangle ABC?",
          "In der Abbildung ist |AB| = {b}, |AC| = {c}, |AD| = {d}, |AE| = {e} und ∠BAC + ∠DAE = 180°. Hat ADE die Fläche {S}, welche Fläche hat ABC?"),
        S(["Bütünler açıların sinüsleri eşittir: sin(∠BAC) = sin(∠DAE).", "Alan(ABC) / Alan(ADE) = (½ · {b} · {c} · sin) / (½ · {d} · {e} · sin) = {=b*c}/{=d*e}.", "Alan(ABC) = {S} · {=b*c}/{=d*e} = {x:k}."],
          ["Supplementary angles have equal sines: sin(∠BAC) = sin(∠DAE).", "Area(ABC) / Area(ADE) = (½ · {b} · {c} · sin) / (½ · {d} · {e} · sin) = {=b*c}/{=d*e}.", "Area(ABC) = {S} · {=b*c}/{=d*e} = {x:k}."],
          ["Nebenwinkel haben gleiche Sinuswerte: sin(∠BAC) = sin(∠DAE).", "Fläche(ABC) / Fläche(ADE) = (½ · {b} · {c} · sin) / (½ · {d} · {e} · sin) = {=b*c}/{=d*e}.", "Fläche(ABC) = {S} · {=b*c}/{=d*e} = {x:k}."])),
      K({ ...CS, e1: { min: 4, max: 16 }, e2: { min: 4, max: 16 }, x: "e1 * e2 * sp / (2 * cq)", d1: "e1 * e2 / 2", d2: "e1 * e2 * cp / (2 * cq)", d3: "e1 * e2 * sp / cq", d4: "e1 * e2 * sp / (2 * cq) + 1" }, [],
        T("Şekildeki ABCD dörtgeninin köşegenleri e = {e1} ve f = {e2} birim, köşegenler arasındaki θ açısı için cos θ = {cp}/{cq} verilmiştir. Dörtgenin alanı kaç birim karedir?",
          "Quadrilateral ABCD in the figure has diagonals e = {e1} and f = {e2}, and the angle θ between them has cosine {cp}/{cq}. What is its area?",
          "Das Viereck ABCD hat die Diagonalen e = {e1} und f = {e2}; der Winkel θ zwischen ihnen hat den Kosinus {cp}/{cq}. Wie groß ist seine Fläche?"),
        S(["Köşegenleri ve aralarındaki açısı bilinen dörtgende Alan = ½ · e · f · sin θ.", "sin θ = {sp}/{cq}.", "Alan = ½ · {e1} · {e2} · {sp}/{cq} = {x:k}."],
          ["For a quadrilateral with known diagonals and the angle between them, Area = ½ · e · f · sin θ.", "sin θ = {sp}/{cq}.", "Area = ½ · {e1} · {e2} · {sp}/{cq} = {x:k}."],
          ["Bei bekannten Diagonalen und Zwischenwinkel gilt Fläche = ½ · e · f · sin θ.", "sin θ = {sp}/{cq}.", "Fläche = ½ · {e1} · {e2} · {sp}/{cq} = {x:k}."])),
      K({ it: { min: 1, max: 6 }, tp: "pick(it, 3, 4, 5, 12, 8, 15)", tr: "pick(it, 4, 3, 12, 5, 15, 8)", th: "pick(it, 5, 5, 13, 13, 17, 17)", a: { min: 3, max: 20 }, b: { min: 3, max: 20 }, x: "a * b * tp / (2 * th)", d1: "a * b * tp / (2 * tr)", d2: "a * b / 2", d3: "a * b * tr / (2 * th)", d4: "a * b * tp / (2 * th) + 1" }, [],
        T("Şekildeki ABC üçgeninde |BC| = {a} cm, |AC| = {b} cm ve C dar açısı için tan C = {tp}/{tr} verilmiştir. Üçgenin alanı kaç cm²dir?",
          "In triangle ABC in the figure, |BC| = {a} cm, |AC| = {b} cm and the acute angle C has tangent {tp}/{tr}. What is the area in cm²?",
          "Im Dreieck ABC ist |BC| = {a} cm, |AC| = {b} cm, und der spitze Winkel C hat den Tangens {tp}/{tr}. Wie viele cm² ist die Fläche?"),
        S(["tan C = {tp}/{tr} olan dik üçgende hipotenüs √({tp}² + {tr}²) = {th}; sin C = {tp}/{th}.", "Alan = ½ · {a} · {b} · {tp}/{th}.", "Alan = {x:k} cm²."],
          ["A right triangle with tan C = {tp}/{tr} has hypotenuse √({tp}² + {tr}²) = {th}, so sin C = {tp}/{th}.", "Area = ½ · {a} · {b} · {tp}/{th}.", "Area = {x:k} cm²."],
          ["Ein rechtwinkliges Dreieck mit tan C = {tp}/{tr} hat die Hypotenuse √({tp}² + {tr}²) = {th}, also sin C = {tp}/{th}.", "Fläche = ½ · {a} · {b} · {tp}/{th}.", "Fläche = {x:k} cm²."])),
      K({ ...CS, s1: "sp", q1: "cq", b: { min: 2, max: 12 }, a2: { min: 2, max: 12 }, c2: { min: 2, max: 12 }, ia: { min: 1, max: 2 }, ang: "pick(ia, 30, 150)", x: "a2 * c2 * q1 / (2 * b * s1)", d1: "a2 * c2 * q1 / (b * s1)", d2: "a2 * c2 / (2 * b)", d3: "a2 * c2 * s1 / (2 * b * q1)", d4: "a2 * c2 * q1 / (2 * b * s1) + 1" }, [],
        T("Şekilde verilen ABC ve DEF üçgenlerinin alanları eşittir. x kaçtır?",
          "Triangles ABC and DEF given in the figure have equal areas. What is x?",
          "Die Dreiecke ABC und DEF der Abbildung haben gleiche Flächen. Wie groß ist x?"),
        S(["Alan(DEF) = ½ · {a2} · {c2} · sin {ang}° = ½ · {a2} · {c2} · ½ = {=a2*c2/4:k}.", "Alan(ABC) = ½ · x · {b} · {s1}/{q1}.", "Eşitlenince x = {x:k}."],
          ["Area(DEF) = ½ · {a2} · {c2} · sin {ang}° = ½ · {a2} · {c2} · ½ = {=a2*c2/4:k}.", "Area(ABC) = ½ · x · {b} · {s1}/{q1}.", "Setting them equal gives x = {x:k}."],
          ["Fläche(DEF) = ½ · {a2} · {c2} · sin {ang}° = ½ · {a2} · {c2} · ½ = {=a2*c2/4:k}.", "Fläche(ABC) = ½ · x · {b} · {s1}/{q1}.", "Gleichsetzen ergibt x = {x:k}."])),
    ],
  });
})();
