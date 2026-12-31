// MATEMATİK · 10. sınıf (Maarif MAT.10.1 geometrik şekiller: dik üçgende trigonometrik oranlar ve özdeşlikler,
// sinüs teoremi), orta düzey: verilen orandan özdeşlikle ifade değeri, sinüsleri kesir olarak verilen üçgende sinüs
// teoremi ve çevrel çember, dikdörtgen, ikizkenar üçgen, kare, yamuk ve eşkenar dörtgende dik üçgen oranları (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-trig-ozdeslik-sinus.js açıyı Math.atan2/asin ile gerçekten
// kurar, ifadeyi kayan noktayla hesaplar ve üçgenleri koordinatlarla çizip uzunlukları ölçer.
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
  const yay = (f, cx, cy, r, a0, a1) => { const p = []; for (let i = 0; i <= 24; i++) { const t = ((a0 + ((a1 - a0) * i) / 24) * Math.PI) / 180; p.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); } return f.polyline(p, "thin"); };
  // dik üçgen: B açısı x, C dik açı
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
  // ABC üçgeni; kenar etiketleri a (BC), b (CA), c (AB); istenirse çevrel çember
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
  // genel çizim: P adlı noktalar, kenarlar, etiketler [x, y, metin, hiza]
  const cizim = (f, P, dolgu, kenar, ad, et, not) => {
    const s = f.svg(310, not ? 222 : 206);
    if (dolgu) s.add(f.poly(dolgu.map((n) => P[n]), "liq"));
    kenar.forEach(([u, w, c]) => s.add(f.line(P[u][0], P[u][1], P[w][0], P[w][1], c || "ln")));
    Object.keys(ad).forEach((n) => s.add(f.text(P[n][0] + ad[n][0], P[n][1] + ad[n][1], n, { size: 12, cls: "b" })));
    et.forEach(([x, y, m, a]) => s.add(f.text(x, y, m, { size: 12, a: a || "middle", halo: true })));
    if (not) s.add(f.text(155, 216, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-ozdeslik-ifade-orta": [
      (v, f) => dikUcgen(f, {}, "tan x = " + v.a + "/" + v.b),
      (v, f) => kutu(f, [L(f, "x dar açı", "x is acute", "x ist spitz"), "sin x − cos x = " + v.p + "/" + v.q]),
      (v, f) => dikUcgen(f, { r: String(v.a), k: String(v.b) }),
      (v, f) => kutu(f, ["0° < x < 90°", "sin x = " + v.p + "/" + v.q]),
      (v, f) => dikUcgen(f, { r: String(v.p), h: String(v.q) }),
    ],
    "mat-10-sinus-teoremi-orta": [
      (v, f) => ucgen(f, { a: v.a + " m", b: "?", A: "sin A = " + v.pA + "/" + v.qA, B: "sin B = " + v.pB + "/" + v.qB }),
      (v, f) => ucgen(f, { a: String(v.a), R: "R" }, true, "sin A = " + v.p + "/" + v.q),
      (v, f) => ucgen(f, { a: v.u * v.k + " cm" }, false, "sin A : sin B : sin C = " + v.u + " : " + v.vv + " : " + v.w),
      (v, f) => ucgen(f, { a: "?", R: v.R + " cm" }, true, "sin A = " + v.p + "/" + v.q),
      (v, f) => ucgen(f, { a: String(v.a), b: String(v.b), A: "sin A = " + v.p + "/" + v.q }),
    ],
    "mat-10-trig-sekil-orta": [
      (v, f) => cizim(f, { A: [60, 176], B: [250, 176], C: [250, 56], D: [60, 56] }, ["A", "B", "C", "D"], [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"]], { A: [-10, 12], B: [10, 12], C: [10, -4], D: [-10, -4] }, [[155, 194, v.b * v.k + " cm"]], "tan(∠BAC) = " + v.a + "/" + v.b),
      (v, f) => cizim(f, { A: [155, 40], B: [50, 176], C: [260, 176], H: [155, 176] }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"], ["A", "H", "dash"]], { A: [0, -8], B: [-10, 12], C: [10, 12] }, [[155, 194, 2 * v.b * v.k + " cm"]], "|AB| = |AC|, cos B = " + v.b + "/" + v.c),
      (v, f) => { const E = [70 + (170 * v.a) / v.b, 40]; return cizim(f, { A: [70, 180], B: [240, 180], C: [240, 40], D: [70, 40], E }, ["A", "B", "C", "E"], [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "E"]], { A: [-10, 12], B: [10, 12], C: [10, -4], D: [-10, -4], E: [0, -8] }, [[155, 198, v.b * v.k + " cm"]], "tan(∠DAE) = " + v.a + "/" + v.b); },
      (v, f) => cizim(f, { A: [30, 176], B: [280, 176], C: [216, 62], D: [94, 62], H: [94, 176] }, ["A", "B", "C", "D"], [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["D", "H", "dash"]], { A: [-10, 12], B: [10, 12], C: [10, -4], D: [-10, -4] }, [[155, 194, v.L + " cm"], [52, 116, v.c * v.k + " cm", "end"], [258, 116, v.c * v.k + " cm", "start"]], "sin A = " + v.a + "/" + v.c),
      (v, f) => cizim(f, { A: [40, 116], B: [155, 44], C: [270, 116], D: [155, 188] }, ["A", "B", "C", "D"], [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C", "dash"], ["B", "D", "dash"]], { A: [-10, 4], B: [0, -8], C: [10, 4], D: [0, 16] }, [[88, 72, v.c * v.k + " cm", "end"]], "cos(∠BAC) = " + v.b + "/" + v.c),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Özdeşlikle ifade değeri ----------
  const UV = { j: { min: 1, max: 5 }, pa: "pick(j, 3, 5, 8, 7, 20)", pb: "pick(j, 4, 12, 15, 24, 21)", pc: "pick(j, 5, 13, 17, 25, 29)" };
  add({
    id: "mat-10-ozdeslik-ifade-orta", topic: "mat-trigonometri", level: 2, kesir: true,
    ...K({ it: { min: 1, max: 10 }, a: "pick(it, 3, 5, 5, 7, 7, 7, 8, 9, 9, 4)", b: "pick(it, 2, 2, 3, 2, 3, 4, 3, 2, 4, 3)", m: { min: 2, max: 6 }, n: { min: 2, max: 6 }, x: "(m * a + n * b) / (a - b)", d1: "(m * a + n * b) / (a + b)", d2: "(m * b + n * a) / (a - b)", d3: "(m + n) / (a - b)", d4: "(m * a + n * b) / (a - b) + 1" }, ["a > b"],
      T("Şekildeki ABC dik üçgeninde tan x = {a}/{b} olduğuna göre ({m} sin x + {n} cos x) / (sin x − cos x) ifadesinin değeri kaçtır?",
        "In the right triangle ABC in the figure, tan x = {a}/{b}. What is the value of ({m} sin x + {n} cos x) / (sin x − cos x)?",
        "Im rechtwinkligen Dreieck ABC der Abbildung ist tan x = {a}/{b}. Welchen Wert hat ({m} sin x + {n} cos x) / (sin x − cos x)?"),
      S(["Pay ve payda cos x ile bölünür: ({m} tan x + {n}) / (tan x − 1).", "tan x = {a}/{b} yazılır: ({m} · {a} + {n} · {b}) / ({a} − {b}).", "Değer {=m*a+n*b} / {=a-b} = {x:k}."],
        ["Divide numerator and denominator by cos x: ({m} tan x + {n}) / (tan x − 1).", "Put tan x = {a}/{b}: ({m} · {a} + {n} · {b}) / ({a} − {b}).", "Value {=m*a+n*b} / {=a-b} = {x:k}."],
        ["Zähler und Nenner durch cos x teilen: ({m} tan x + {n}) / (tan x − 1).", "tan x = {a}/{b} einsetzen: ({m} · {a} + {n} · {b}) / ({a} − {b}).", "Wert {=m*a+n*b} / {=a-b} = {x:k}."])),
    // Kurgular: tanjanttan kesirli ifade, fark verilince sinüs-kosinüs çarpımı, iki dik kenardan (1 + tan²)·cos, sinüsten dördüncü kuvvetler farkı, hipotenüs ve karşı kenardan 1 + cot²
    scenarios: [
      {},
      K({ ip: { min: 1, max: 14 }, p: "pick(ip, 1, 1, 2, 1, 3, 1, 2, 3, 4, 1, 5, 2, 3, 4)", q: "pick(ip, 2, 3, 3, 4, 4, 5, 5, 5, 5, 6, 6, 7, 7, 7)", x: "(q * q - p * p) / (2 * q * q)", d1: "p * p / (q * q)", d2: "(q * q - p * p) / (q * q)", d3: "(q * q + p * p) / (2 * q * q)", d4: "p / (2 * q)" }, ["p < q"],
        T("Bir dar açı olan x açısının sinüs değeri, kosinüs değerinden {p}/{q} kadar büyüktür. Bu iki değerin çarpımı kaçtır?",
          "For an acute angle x, the sine is larger than the cosine by {p}/{q}. What is the product of these two values?",
          "Für einen spitzen Winkel x ist der Sinuswert um {p}/{q} größer als der Kosinuswert. Wie groß ist das Produkt der beiden Werte?"),
        S(["İki tarafın karesi alınır: sin² x − 2 sin x cos x + cos² x = {=p*p/(q*q):k}.", "sin² x + cos² x = 1 olduğundan 1 − 2 sin x cos x = {=p*p/(q*q):k}.", "sin x · cos x = (1 − {=p*p/(q*q):k}) / 2 = {x:k}."],
          ["Square both sides: sin² x − 2 sin x cos x + cos² x = {=p*p/(q*q):k}.", "Since sin² x + cos² x = 1, 1 − 2 sin x cos x = {=p*p/(q*q):k}.", "sin x · cos x = (1 − {=p*p/(q*q):k}) / 2 = {x:k}."],
          ["Quadrieren: sin² x − 2 sin x cos x + cos² x = {=p*p/(q*q):k}.", "Wegen sin² x + cos² x = 1 ist 1 − 2 sin x cos x = {=p*p/(q*q):k}.", "sin x · cos x = (1 − {=p*p/(q*q):k}) / 2 = {x:k}."])),
      K({ ...UV, sw: { min: 0, max: 1 }, a: "if(sw == 1, pa, pb)", b: "if(sw == 1, pb, pa)", c: "pc", x: "c / b", d1: "b / c", d2: "c / a", d3: "(a * a + b * b) / (b * b)", d4: "a / b" }, [],
        T("Şekildeki ABC dik üçgeninde |AC| = {a} birim ve |BC| = {b} birimdir. (1 + tan² x) · cos x ifadesinin değeri kaçtır?",
          "In the right triangle ABC in the figure, |AC| = {a} and |BC| = {b} units. What is the value of (1 + tan² x) · cos x?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist |AC| = {a} und |BC| = {b} Einheiten. Welchen Wert hat (1 + tan² x) · cos x?"),
        S(["1 + tan² x = 1 / cos² x olduğundan ifade 1 / cos x olur.", "Hipotenüs √({a}² + {b}²) = {c}; cos x = {b}/{c}.", "Değer {c}/{b} = {x:k}."],
          ["Since 1 + tan² x = 1 / cos² x, the expression equals 1 / cos x.", "The hypotenuse is √({a}² + {b}²) = {c}; cos x = {b}/{c}.", "Value {c}/{b} = {x:k}."],
          ["Wegen 1 + tan² x = 1 / cos² x ist der Ausdruck 1 / cos x.", "Die Hypotenuse ist √({a}² + {b}²) = {c}; cos x = {b}/{c}.", "Wert {c}/{b} = {x:k}."])),
      K({ is: { min: 1, max: 8 }, p: "pick(is, 3, 4, 5, 5, 6, 7, 7, 8)", q: "pick(is, 4, 5, 6, 7, 7, 8, 9, 9)", x: "(2 * p * p - q * q) / (q * q)", d1: "p * p / (q * q)", d2: "(q * q - p * p) / (q * q)", d3: "(2 * p - q) / q", d4: "(2 * p * p - q * q) / (q * q) + 1" }, ["p < q", "2 * p * p > q * q"],
        T("0° < x < 90° ve sin x = {p}/{q} olduğuna göre sin⁴ x − cos⁴ x ifadesinin değeri kaçtır?",
          "0° < x < 90° and sin x = {p}/{q}. What is the value of sin⁴ x − cos⁴ x?",
          "Es gilt 0° < x < 90° und sin x = {p}/{q}. Welchen Wert hat sin⁴ x − cos⁴ x?"),
        S(["sin⁴ x − cos⁴ x = (sin² x − cos² x)(sin² x + cos² x) = sin² x − cos² x.", "cos² x = 1 − sin² x olduğundan ifade 2 sin² x − 1 olur.", "Değer 2 · {=p*p/(q*q):k} − 1 = {x:k}."],
          ["sin⁴ x − cos⁴ x = (sin² x − cos² x)(sin² x + cos² x) = sin² x − cos² x.", "With cos² x = 1 − sin² x the expression is 2 sin² x − 1.", "Value 2 · {=p*p/(q*q):k} − 1 = {x:k}."],
          ["sin⁴ x − cos⁴ x = (sin² x − cos² x)(sin² x + cos² x) = sin² x − cos² x.", "Mit cos² x = 1 − sin² x wird daraus 2 sin² x − 1.", "Wert 2 · {=p*p/(q*q):k} − 1 = {x:k}."])),
      K({ p: { min: 1, max: 8 }, q: { min: 2, max: 9 }, x: "q * q / (p * p)", d1: "q / p", d2: "p * p / (q * q)", d3: "(q * q - p * p) / (p * p)", d4: "q * q / (p * p) + 1" }, ["p < q"],
        T("Şekildeki ABC dik üçgeninde |AB| = {q} birim ve |AC| = {p} birimdir. 1 + cot² x ifadesinin değeri kaçtır?",
          "In the right triangle ABC in the figure, |AB| = {q} and |AC| = {p} units. What is the value of 1 + cot² x?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist |AB| = {q} und |AC| = {p} Einheiten. Welchen Wert hat 1 + cot² x?"),
        S(["1 + cot² x = 1 / sin² x özdeşliği kullanılır.", "sin x = karşı / hipotenüs = {p}/{q}.", "Değer 1 / ({p}/{q})² = {x:k}."],
          ["Use the identity 1 + cot² x = 1 / sin² x.", "sin x = opposite / hypotenuse = {p}/{q}.", "Value 1 / ({p}/{q})² = {x:k}."],
          ["Man nutzt 1 + cot² x = 1 / sin² x.", "sin x = Gegenkathete / Hypotenuse = {p}/{q}.", "Wert 1 / ({p}/{q})² = {x:k}."])),
    ],
  });

  // ---------- 2) Sinüs teoremi ----------
  add({
    id: "mat-10-sinus-teoremi-orta", topic: "mat-trigonometri", level: 2, kesir: true,
    ...K({ i1: { min: 1, max: 18 }, i2: { min: 1, max: 18 }, pA: "pick(i1, 1, 1, 2, 1, 3, 1, 2, 3, 4, 1, 5, 2, 3, 4, 3, 5, 4, 7)", qA: "pick(i1, 2, 3, 3, 4, 4, 5, 5, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9, 9)", pB: "pick(i2, 1, 1, 2, 1, 3, 1, 2, 3, 4, 1, 5, 2, 3, 4, 3, 5, 4, 7)", qB: "pick(i2, 2, 3, 3, 4, 4, 5, 5, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9, 9)", k: { min: 1, max: 2 }, a: "k * pA * qB", x: "k * pB * qA", d1: "k * pA * pA * qB * qB / (pB * qA)", d2: "k * pB * qB", d3: "k * pB * qA + k", d4: "k * pB * qA + 1" }, ["pA * qB != pB * qA"],
      T("Bir arsa şekildeki ABC üçgeni biçimindedir. sin A = {pA}/{qA}, sin B = {pB}/{qB} ve |BC| = {a} m olduğuna göre |AC| kaç metredir?",
        "A plot of land has the shape of triangle ABC in the figure. sin A = {pA}/{qA}, sin B = {pB}/{qB} and |BC| = {a} m. How many metres is |AC|?",
        "Ein Grundstück hat die Form des Dreiecks ABC. sin A = {pA}/{qA}, sin B = {pB}/{qB} und |BC| = {a} m. Wie viele Meter ist |AC|?"),
      S(["Sinüs teoremi: |BC| / sin A = |AC| / sin B.", "|AC| = {a} · ({pB}/{qB}) / ({pA}/{qA}).", "|AC| = {x} m."],
        ["Sine rule: |BC| / sin A = |AC| / sin B.", "|AC| = {a} · ({pB}/{qB}) / ({pA}/{qA}).", "|AC| = {x} m."],
        ["Sinussatz: |BC| / sin A = |AC| / sin B.", "|AC| = {a} · ({pB}/{qB}) / ({pA}/{qA}).", "|AC| = {x} m."])),
    // Kurgular: sinüsleri verilen arsada kenar, kenar ve karşı açının sinüsünden çevrel çember yarıçapı, sinüs oranlarından çevre, çembere içten çizilmiş üçgende kenar, iki kenar ve bir sinüsten öbür sinüs
    scenarios: [
      {},
      K({ ip: { min: 1, max: 18 }, p: "pick(ip, 1, 1, 2, 1, 3, 1, 2, 3, 4, 1, 5, 2, 3, 4, 3, 5, 4, 7)", q: "pick(ip, 2, 3, 3, 4, 4, 5, 5, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9, 9)", a: { min: 2, max: 20 }, x: "a * q / (2 * p)", d1: "a * q / p", d2: "a * p / (2 * q)", d3: "a / 2", d4: "a * q / (2 * p) + 1" }, ["p < q"],
        T("Şekildeki ABC üçgeninde |BC| = {a} birim ve sin A = {p}/{q} olduğuna göre üçgenin çevrel çemberinin yarıçapı R kaç birimdir?",
          "In triangle ABC in the figure, |BC| = {a} units and sin A = {p}/{q}. What is the circumradius R of the triangle?",
          "Im Dreieck ABC ist |BC| = {a} Einheiten und sin A = {p}/{q}. Wie groß ist der Umkreisradius R?"),
        S(["Genişletilmiş sinüs teoremi: |BC| / sin A = 2R.", "2R = {a} / ({p}/{q}) = {=a*q/p:k}.", "R = {x:k} birim."],
          ["Extended sine rule: |BC| / sin A = 2R.", "2R = {a} / ({p}/{q}) = {=a*q/p:k}.", "R = {x:k} units."],
          ["Erweiterter Sinussatz: |BC| / sin A = 2R.", "2R = {a} / ({p}/{q}) = {=a*q/p:k}.", "R = {x:k} Einheiten."])),
      K({ u: { min: 2, max: 7 }, vv: { min: 2, max: 7 }, w: { min: 2, max: 7 }, k: { min: 1, max: 4 }, x: "(u + vv + w) * k", d1: "u + vv + w", d2: "(vv + w) * k", d3: "(u + vv + w) * k + k", d4: "(u + vv + w) * k - k" }, ["u < vv + w", "vv < u + w", "w < u + vv", "u != vv", "vv != w"],
        T("Bir resim çerçevesi ABC üçgeni biçimindedir. sin A : sin B : sin C = {u} : {vv} : {w} ve |BC| = {=u*k} cm olduğuna göre çerçevenin çevresi kaç cm'dir?",
          "A picture frame has the shape of triangle ABC. sin A : sin B : sin C = {u} : {vv} : {w} and |BC| = {=u*k} cm. What is the perimeter of the frame in cm?",
          "Ein Bilderrahmen hat die Form des Dreiecks ABC. sin A : sin B : sin C = {u} : {vv} : {w} und |BC| = {=u*k} cm. Wie viele cm ist der Umfang?"),
        S(["Sinüs teoremine göre kenarlar karşı açıların sinüsleriyle orantılıdır: a : b : c = {u} : {vv} : {w}.", "|BC| = {u} · {k} olduğundan |AC| = {=vv*k} cm ve |AB| = {=w*k} cm.", "Çevre {=u*k} + {=vv*k} + {=w*k} = {x} cm."],
          ["By the sine rule the sides are proportional to the sines of the opposite angles: a : b : c = {u} : {vv} : {w}.", "|BC| = {u} · {k}, so |AC| = {=vv*k} cm and |AB| = {=w*k} cm.", "Perimeter {=u*k} + {=vv*k} + {=w*k} = {x} cm."],
          ["Nach dem Sinussatz sind die Seiten proportional zu den Sinuswerten: a : b : c = {u} : {vv} : {w}.", "|BC| = {u} · {k}, also |AC| = {=vv*k} cm und |AB| = {=w*k} cm.", "Umfang {=u*k} + {=vv*k} + {=w*k} = {x} cm."])),
      K({ R: { min: 2, max: 12 }, ip: { min: 1, max: 18 }, p: "pick(ip, 1, 1, 2, 1, 3, 1, 2, 3, 4, 1, 5, 2, 3, 4, 3, 5, 4, 7)", q: "pick(ip, 2, 3, 3, 4, 4, 5, 5, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9, 9)", x: "2 * R * p / q", d1: "R * p / q", d2: "2 * R * q / p", d3: "2 * R", d4: "2 * R * p / q + 1" }, ["p < q"],
        T("Yarıçapı {R} cm olan bir çembere şekildeki gibi içten çizilen ABC üçgeninde sin A = {p}/{q} olduğuna göre |BC| kaç cm'dir?",
          "Triangle ABC is inscribed in a circle of radius {R} cm as in the figure, and sin A = {p}/{q}. How many cm is |BC|?",
          "Das Dreieck ABC ist einem Kreis mit Radius {R} cm einbeschrieben, und sin A = {p}/{q}. Wie viele cm ist |BC|?"),
        S(["Genişletilmiş sinüs teoremi: |BC| / sin A = 2R.", "|BC| = 2 · {R} · {p}/{q}.", "|BC| = {x:k} cm."],
          ["Extended sine rule: |BC| / sin A = 2R.", "|BC| = 2 · {R} · {p}/{q}.", "|BC| = {x:k} cm."],
          ["Erweiterter Sinussatz: |BC| / sin A = 2R.", "|BC| = 2 · {R} · {p}/{q}.", "|BC| = {x:k} cm."])),
      K({ a: { min: 3, max: 15 }, b: { min: 2, max: 15 }, ip: { min: 1, max: 18 }, p: "pick(ip, 1, 1, 2, 1, 3, 1, 2, 3, 4, 1, 5, 2, 3, 4, 3, 5, 4, 7)", q: "pick(ip, 2, 3, 3, 4, 4, 5, 5, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9, 9)", x: "b * p / (a * q)", d1: "a * p / (b * q)", d2: "b / a", d3: "p / q", d4: "b * q / (a * p)" }, ["p < q", "b * p < a * q", "a != b"],
        T("Şekildeki ABC üçgeninde |BC| = {a} birim, |AC| = {b} birim ve sin A = {p}/{q} olduğuna göre sin B kaçtır?",
          "In triangle ABC in the figure, |BC| = {a}, |AC| = {b} units and sin A = {p}/{q}. What is sin B?",
          "Im Dreieck ABC ist |BC| = {a}, |AC| = {b} Einheiten und sin A = {p}/{q}. Wie groß ist sin B?"),
        S(["Sinüs teoremi: |BC| / sin A = |AC| / sin B.", "sin B = |AC| · sin A / |BC| = {b} · {p}/{q} / {a}.", "sin B = {x:k}."],
          ["Sine rule: |BC| / sin A = |AC| / sin B.", "sin B = |AC| · sin A / |BC| = {b} · {p}/{q} / {a}.", "sin B = {x:k}."],
          ["Sinussatz: |BC| / sin A = |AC| / sin B.", "sin B = |AC| · sin A / |BC| = {b} · {p}/{q} / {a}.", "sin B = {x:k}."])),
    ],
  });

  // ---------- 3) Şekillerde dik üçgen oranları ----------
  const SV = { j: { min: 1, max: 5 }, a: "pick(j, 3, 5, 8, 7, 20)", b: "pick(j, 4, 12, 15, 24, 21)", c: "pick(j, 5, 13, 17, 25, 29)" };
  add({
    id: "mat-10-trig-sekil-orta", topic: "mat-trigonometri", level: 2, kesir: true,
    ...K({ ...SV, k: { min: 1, max: 3 }, x: "a * b * k * k", d1: "2 * (a + b) * k", d2: "b * b * k * k", d3: "a * b * k * k / 2", d4: "a * c * k * k" }, [],
      T("Şekildeki ABCD dikdörtgeninde |AB| = {=b*k} cm ve tan(∠BAC) = {a}/{b} olduğuna göre dikdörtgenin alanı kaç cm²dir?",
        "In rectangle ABCD in the figure, |AB| = {=b*k} cm and tan(∠BAC) = {a}/{b}. What is the area of the rectangle in cm²?",
        "Im Rechteck ABCD der Abbildung ist |AB| = {=b*k} cm und tan(∠BAC) = {a}/{b}. Wie viele cm² ist der Flächeninhalt?"),
      S(["ABC dik üçgeninde tan(∠BAC) = |BC| / |AB|.", "|BC| = {=b*k} · {a}/{b} = {=a*k} cm.", "Alan {=b*k} · {=a*k} = {x} cm²."],
        ["In the right triangle ABC, tan(∠BAC) = |BC| / |AB|.", "|BC| = {=b*k} · {a}/{b} = {=a*k} cm.", "Area {=b*k} · {=a*k} = {x} cm²."],
        ["Im rechtwinkligen Dreieck ABC ist tan(∠BAC) = |BC| / |AB|.", "|BC| = {=b*k} · {a}/{b} = {=a*k} cm.", "Fläche {=b*k} · {=a*k} = {x} cm²."])),
    // Kurgular: dikdörtgende köşegen açısının tanjantından alan, ikizkenar üçgende taban açısının kosinüsünden çevre, karede tanjantla kesilen yamuğun alanı, ikizkenar yamukta sinüsten alan, eşkenar dörtgende kosinüsten alan
    scenarios: [
      {},
      K({ ...SV, k: { min: 1, max: 3 }, x: "2 * c * k + 2 * b * k", d1: "c * k + 2 * b * k", d2: "2 * c * k", d3: "2 * a * k + 2 * b * k", d4: "a * b * k * k" }, [],
        T("Şekildeki ABC üçgeninde |AB| = |AC|, |BC| = {=2*b*k} cm ve cos B = {b}/{c} olduğuna göre üçgenin çevresi kaç cm'dir?",
          "In triangle ABC in the figure, |AB| = |AC|, |BC| = {=2*b*k} cm and cos B = {b}/{c}. What is the perimeter in cm?",
          "Im Dreieck ABC ist |AB| = |AC|, |BC| = {=2*b*k} cm und cos B = {b}/{c}. Wie viele cm ist der Umfang?"),
        S(["Tepeden indirilen yükseklik tabanı ortalar: |BH| = {=b*k} cm.", "ABH dik üçgeninde cos B = |BH| / |AB| olduğundan |AB| = {=b*k} · {c}/{b} = {=c*k} cm.", "Çevre 2 · {=c*k} + {=2*b*k} = {x} cm."],
          ["The altitude from the apex bisects the base: |BH| = {=b*k} cm.", "In right triangle ABH, cos B = |BH| / |AB|, so |AB| = {=b*k} · {c}/{b} = {=c*k} cm.", "Perimeter 2 · {=c*k} + {=2*b*k} = {x} cm."],
          ["Die Höhe von der Spitze halbiert die Basis: |BH| = {=b*k} cm.", "Im rechtwinkligen Dreieck ABH ist cos B = |BH| / |AB|, also |AB| = {=b*k} · {c}/{b} = {=c*k} cm.", "Umfang 2 · {=c*k} + {=2*b*k} = {x} cm."])),
      K({ ...SV, k: { min: 1, max: 3 }, x: "(2 * b - a) * b * k * k / 2", d1: "a * b * k * k / 2", d2: "b * b * k * k", d3: "(b - a) * b * k * k", d4: "(2 * b - a) * b * k * k / 2 + k" }, [],
        T("Şekildeki ABCD karesinin bir kenarı {=b*k} cm'dir. E noktası [DC] üzerindedir ve tan(∠DAE) = {a}/{b} olduğuna göre ABCE dörtgeninin alanı kaç cm²dir?",
          "Square ABCD in the figure has side {=b*k} cm. Point E lies on [DC] and tan(∠DAE) = {a}/{b}. What is the area of quadrilateral ABCE in cm²?",
          "Das Quadrat ABCD hat die Seite {=b*k} cm. E liegt auf [DC] und tan(∠DAE) = {a}/{b}. Wie viele cm² hat das Viereck ABCE?"),
        S(["ADE dik üçgeninde tan(∠DAE) = |DE| / |AD|; |DE| = {=b*k} · {a}/{b} = {=a*k} cm.", "Karenin alanı {=b*b*k*k} cm², ADE üçgeninin alanı {=b*k} · {=a*k} / 2 = {=a*b*k*k/2:k} cm².", "ABCE alanı {=b*b*k*k} − {=a*b*k*k/2:k} = {x:k} cm²."],
          ["In right triangle ADE, tan(∠DAE) = |DE| / |AD|; |DE| = {=b*k} · {a}/{b} = {=a*k} cm.", "The square has area {=b*b*k*k} cm², triangle ADE {=b*k} · {=a*k} / 2 = {=a*b*k*k/2:k} cm².", "Area of ABCE {=b*b*k*k} − {=a*b*k*k/2:k} = {x:k} cm²."],
          ["Im rechtwinkligen Dreieck ADE ist tan(∠DAE) = |DE| / |AD|; |DE| = {=b*k} · {a}/{b} = {=a*k} cm.", "Das Quadrat hat {=b*b*k*k} cm², das Dreieck ADE {=b*k} · {=a*k} / 2 = {=a*b*k*k/2:k} cm².", "ABCE hat {=b*b*k*k} − {=a*b*k*k/2:k} = {x:k} cm²."])),
      K({ ...SV, k: { min: 1, max: 2 }, t: { min: 2, max: 12 }, L: "2 * b * k + t", x: "(L - b * k) * a * k", d1: "L * a * k", d2: "(L - b * k) * c * k", d3: "(L - b * k) * a * k / 2", d4: "(L - 2 * b * k) * a * k" }, [],
        T("Şekildeki ABCD ikizkenar yamuğunda [AB] ∥ [DC], |AB| = {L} cm, |AD| = |BC| = {=c*k} cm ve sin A = {a}/{c} olduğuna göre yamuğun alanı kaç cm²dir?",
          "In the isosceles trapezoid ABCD in the figure, [AB] ∥ [DC], |AB| = {L} cm, |AD| = |BC| = {=c*k} cm and sin A = {a}/{c}. What is its area in cm²?",
          "Im gleichschenkligen Trapez ABCD ist [AB] ∥ [DC], |AB| = {L} cm, |AD| = |BC| = {=c*k} cm und sin A = {a}/{c}. Wie viele cm² ist die Fläche?"),
        S(["D'den indirilen dikme ile ADH dik üçgeni oluşur: yükseklik {=c*k} · {a}/{c} = {=a*k} cm, |AH| = {=b*k} cm.", "Üst taban |DC| = {L} − 2 · {=b*k} = {=L-2*b*k} cm.", "Alan ({L} + {=L-2*b*k}) / 2 · {=a*k} = {x} cm²."],
          ["The perpendicular from D forms right triangle ADH: height {=c*k} · {a}/{c} = {=a*k} cm, |AH| = {=b*k} cm.", "Top base |DC| = {L} − 2 · {=b*k} = {=L-2*b*k} cm.", "Area ({L} + {=L-2*b*k}) / 2 · {=a*k} = {x} cm²."],
          ["Das Lot von D bildet das rechtwinklige Dreieck ADH: Höhe {=c*k} · {a}/{c} = {=a*k} cm, |AH| = {=b*k} cm.", "Obere Seite |DC| = {L} − 2 · {=b*k} = {=L-2*b*k} cm.", "Fläche ({L} + {=L-2*b*k}) / 2 · {=a*k} = {x} cm²."])),
      K({ ...SV, k: { min: 1, max: 3 }, x: "2 * a * b * k * k", d1: "a * b * k * k", d2: "4 * a * b * k * k", d3: "c * c * k * k", d4: "2 * (a + b) * k" }, [],
        T("Şekildeki ABCD eşkenar dörtgeninde |AB| = {=c*k} cm ve cos(∠BAC) = {b}/{c} olduğuna göre eşkenar dörtgenin alanı kaç cm²dir?",
          "In rhombus ABCD in the figure, |AB| = {=c*k} cm and cos(∠BAC) = {b}/{c}. What is the area of the rhombus in cm²?",
          "In der Raute ABCD ist |AB| = {=c*k} cm und cos(∠BAC) = {b}/{c}. Wie viele cm² ist ihr Flächeninhalt?"),
        S(["Köşegenler O noktasında dik kesişir ve birbirini ortalar; AOB dik üçgeninde |AO| = {=c*k} · {b}/{c} = {=b*k} cm.", "|BO| = √({=c*k}² − {=b*k}²) = {=a*k} cm; köşegenler {=2*b*k} cm ve {=2*a*k} cm.", "Alan {=2*b*k} · {=2*a*k} / 2 = {x} cm²."],
          ["The diagonals meet at right angles at O and bisect each other; in right triangle AOB, |AO| = {=c*k} · {b}/{c} = {=b*k} cm.", "|BO| = √({=c*k}² − {=b*k}²) = {=a*k} cm; the diagonals are {=2*b*k} cm and {=2*a*k} cm.", "Area {=2*b*k} · {=2*a*k} / 2 = {x} cm²."],
          ["Die Diagonalen schneiden sich in O rechtwinklig und halbieren sich; im Dreieck AOB ist |AO| = {=c*k} · {b}/{c} = {=b*k} cm.", "|BO| = √({=c*k}² − {=b*k}²) = {=a*k} cm; die Diagonalen sind {=2*b*k} cm und {=2*a*k} cm.", "Fläche {=2*b*k} · {=2*a*k} / 2 = {x} cm²."])),
    ],
  });
})();
