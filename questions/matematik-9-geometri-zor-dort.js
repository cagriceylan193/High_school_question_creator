// MATEMATİK · 9. sınıf (Maarif MAT.9.3 geometrik şekiller: üçgen eşitsizliği, açı ve kenar ilişkileri; MAT.9.4 eşlik
// ve benzerlik: Tales, Öklid ve Pisagor, yansıma, öteleme ve dönme), zor düzey: ortak kenarlı üçgenlerde ve dar açılı
// üçgende tam sayı kenarlar, benzerlikle alan ve uzunluk, art arda dönüşümler (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-geometri-zor-dort.js üçgenleri tam sayı kenarlarla tek tek
// dener, benzer şekilleri koordinatlarla çizip uzunluk ve alanları ölçer, dönüşümleri noktalara uygular.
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
    "mat-9-ucgen-kenar-sayma-zor": [
      (v, f) => ucgen(f, { a: v.c + " cm", b: "2x", c: "x + " + v.m }, false, L(f, "kenarlar x'e bağlı", "sides depend on x", "Seiten hängen von x ab")),
      (v, f) => ucgen(f, { a: v.a + " cm", c: v.c + " cm", b: "?" }, false, "m(A) > m(B) > m(C)"),
      (v, f) => ucgen(f, { a: v.b + " cm", b: v.a + " cm", c: "x" }, false, L(f, "bütün açılar dar", "all angles acute", "alle Winkel spitz")),
      (v, f) => kutu(f, ["a < b < c", "a + b + c = " + v.P, L(f, "a, b, c tam sayı kenarlar", "a, b, c whole-number sides", "a, b, c ganzzahlige Seiten")]),
      (v, f) => ucgen(f, { A: v.q + "k", B: v.p + "k", C: v.r + "k" }, false, L(f, "açılar: " + v.p + " : " + v.q + " : " + v.r, "angles: " + v.p + " : " + v.q + " : " + v.r, "Winkel: " + v.p + " : " + v.q + " : " + v.r)),
    ],
    "mat-9-benzerlik-zor": [
      (v, f) => cizim(f, { A: [110, 74], B: [40, 180], C: [270, 180], H: [110, 180] }, ["A", "B", "C"], [["A", "B"], ["A", "C"], ["B", "C"], ["A", "H", "dash"]], { A: [0, -8], B: [-10, 14], C: [10, 14], H: [0, 16] }, [[75, 196, String(v.p)], [190, 196, String(v.k)], [122, 136, "AH ⊥ BC", "start"]]),
      (v, f) => cizim(f, { A: [70, 40], B: [90, 110], C: [113, 190], D: [200, 40], E: [230, 110], F: [264, 190], P: [20, 40], Q: [290, 40], R: [20, 110], S: [290, 110], U: [20, 190], V: [290, 190] }, null, [["P", "Q", "thin"], ["R", "S", "thin"], ["U", "V", "thin"], ["A", "C"], ["D", "F"]], { A: [-10, -6], B: [-12, -6], C: [-12, -6], D: [10, -6], E: [12, -6], F: [12, -6] }, [[72, 80, String(v.a), "end"], [94, 154, String(v.b), "end"], [32, 34, "d₁", "start"], [32, 104, "d₂", "start"], [32, 184, "d₃", "start"]], "|DF| = " + v.T),
      (v, f) => { const t = v.m / (v.m + v.n), A = [150, 40], B = [50, 190], C = [270, 190], D = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], E = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t]; return cizim(f, { A, B, C, D, E }, ["D", "B", "C", "E"], [["A", "B"], ["A", "C"], ["B", "C"], ["D", "E"]], { A: [0, -8], B: [-10, 14], C: [10, 14], D: [-12, 4], E: [12, 4] }, [[(A[0] + D[0]) / 2 - 8, (A[1] + D[1]) / 2, String(v.m), "end"], [(D[0] + B[0]) / 2 - 8, (D[1] + B[1]) / 2, String(v.n), "end"]], L(f, "[DE] ∥ [BC], Alan(ADE) = " + v.S, "[DE] ∥ [BC], area(ADE) = " + v.S, "[DE] ∥ [BC], Fläche(ADE) = " + v.S)); },
      (v, f) => cizim(f, { A: [110, 74], B: [40, 180], C: [270, 180], H: [110, 180] }, ["A", "B", "C"], [["A", "B"], ["A", "C"], ["B", "C"], ["A", "H", "dash"]], { A: [0, -8], B: [-10, 14], C: [10, 14], H: [0, 16] }, [[68, 122, v.a + " cm", "end"], [196, 120, v.b + " cm", "start"], [116, 140, "h", "start"]], L(f, "A açısı dik", "right angle at A", "rechter Winkel bei A")),
      (v, f) => { const A = [40, 180], B = [270, 180], C = [270, 60], D = [40, 60], E = [40 + (230 * v.p) / v.q, 180], den = (C[0] - A[0]) * (E[1] - D[1]) - (C[1] - A[1]) * (E[0] - D[0]), t = ((D[0] - A[0]) * (E[1] - D[1]) - (D[1] - A[1]) * (E[0] - D[0])) / den, F = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t]; return cizim(f, { A, B, C, D, E, F }, null, [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"], ["D", "E"]], { A: [-10, 14], B: [10, 14], C: [10, -6], D: [-10, -6], E: [0, 16], F: [16, 6] }, [[(A[0] + E[0]) / 2, 172, String(v.p)]], "|AB| = " + v.q + ",  |AC| = " + v.k * (v.p + v.q)); },
    ],
    "mat-9-donusum-zor": [
      (v, f) => grafik(f, [], { x: [-1, v.p + 2 * (v.b - v.a) + 3], y: [-1, v.q + 2], tik: true, isaret: [[v.a, "d₁"], [v.b, "d₂"]], nokta: [[v.p, v.q, "A"]], not: "d₁: x = " + v.a + ",  d₂: x = " + v.b }),
      (v, f) => grafik(f, [], { x: [-1, v.a + v.u + 2], y: [-1, v.b + v.u + 2], tik: true, nokta: [[v.a, v.b, "M"], [v.a + v.u, v.b + v.v, "P"]] }),
      (v, f) => grafik(f, [], { x: [-1, v.d + 1], y: [-1, Math.max(v.a, v.s - v.a) + 1], tik: true, nokta: [[0, v.a, "A"], [v.d, v.s - v.a, "B"]] }),
      (v, f) => grafik(f, [], { x: [-v.q - 1, v.p + 1], y: [-1, Math.max(v.p, v.q) + 1], tik: true, nokta: [[v.p, v.q, "A"], [0, 0, "O"]] }),
      (v, f) => { const P = {}, n = v.n; for (let i = 0; i < n; i++) { const t = (2 * Math.PI * i) / n - Math.PI / 2; P["K" + i] = [155 + 80 * Math.cos(t), 108 + 80 * Math.sin(t)]; } P.O = [155, 108]; const ks = []; for (let i = 0; i < n; i++) ks.push(["K" + i, "K" + ((i + 1) % n)]); ks.push(["O", "K0", "dash"]); return cizim(f, P, Array.from({ length: n }, (_, i) => "K" + i), ks, { O: [10, 4] }, [], L(f, "düzgün " + n + "-gen, merkez O", "regular " + n + "-gon, centre O", "regelmäßiges " + n + "-Eck, Mittelpunkt O")); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Üçgen eşitsizliği ve açı-kenar ----------
  add({
    id: "mat-9-ucgen-kenar-sayma-zor", topic: "mat-geometri", level: 3,
    ...K({ m: { min: 1, max: 5 }, g: { min: 3, max: 10 }, c: "m + g", Lo: "floor(g / 3)", x: "m + c - 1 - floor(g / 3)", d1: "m + c - 1", d2: "m + c - floor(g / 3)", d3: "c - 1", d4: "m + c - 2 - floor(g / 3)" }, [],
      T("Kenar uzunlukları x + {m}, 2x ve {c} cm olan bir üçgen için x tam sayısı kaç farklı değer alabilir?",
        "For a triangle with side lengths x + {m}, 2x and {c} cm, how many integer values can x take?",
        "Für ein Dreieck mit den Seitenlängen x + {m}, 2x und {c} cm: Wie viele ganzzahlige Werte kann x annehmen?"),
      S(["(x + {m}) + 2x > {c} ⇒ 3x > {g} ⇒ x > {g}/3.", "(x + {m}) + {c} > 2x ⇒ x < {=m+c}; 2x + {c} > x + {m} her zaman sağlanır.", "{g}/3 < x < {=m+c} aralığında {x} tam sayı vardır."],
        ["(x + {m}) + 2x > {c} ⇒ 3x > {g} ⇒ x > {g}/3.", "(x + {m}) + {c} > 2x ⇒ x < {=m+c}; 2x + {c} > x + {m} always holds.", "There are {x} integers with {g}/3 < x < {=m+c}."],
        ["(x + {m}) + 2x > {c} ⇒ 3x > {g} ⇒ x > {g}/3.", "(x + {m}) + {c} > 2x ⇒ x < {=m+c}; 2x + {c} > x + {m} gilt immer.", "Für {g}/3 < x < {=m+c} gibt es {x} ganze Zahlen."])),
    // Kurgular: x'e bağlı kenarlarda tam sayı değerler, açı sırası ve kenar koşulundan tam sayı kenar, dar açılı üçgende üçüncü kenar, çevresi verilen çeşitkenar tam sayı üçgenler, açı oranından en kısa kenarın karşısındaki açı
    scenarios: [
      {},
      K({ a: { min: 6, max: 15 }, c: { min: 2, max: 13 }, Lo: "max(c, a - c)", x: "a - max(c, a - c) - 1", d1: "a - max(c, a - c)", d2: "a - c - 1", d3: "2 * c - 1", d4: "a - max(c, a - c) + 1" }, ["c <= a - 2", "a - max(c, a - c) - 1 >= 2"],
        T("ABC üçgeninde m(A) > m(B) > m(C), |AB| = {c} cm ve |BC| = {a} cm'dir. |AC| bir tam sayı ise kaç farklı değer alabilir?",
          "In triangle ABC, m(A) > m(B) > m(C), |AB| = {c} cm and |BC| = {a} cm. If |AC| is an integer, how many values can it take?",
          "Im Dreieck ABC gilt m(A) > m(B) > m(C), |AB| = {c} cm und |BC| = {a} cm. Wie viele Werte kann |AC| als ganze Zahl annehmen?"),
        S(["Büyük açının karşısında büyük kenar vardır: |BC| > |AC| > |AB|, yani {c} < |AC| < {a}.", "Üçgen eşitsizliği: |AC| > {a} − {c} = {=a-c}.", "{Lo} < |AC| < {a} aralığında {x} tam sayı vardır."],
          ["The larger angle faces the larger side: |BC| > |AC| > |AB|, so {c} < |AC| < {a}.", "Triangle inequality: |AC| > {a} − {c} = {=a-c}.", "There are {x} integers with {Lo} < |AC| < {a}."],
          ["Dem größeren Winkel liegt die größere Seite gegenüber: |BC| > |AC| > |AB|, also {c} < |AC| < {a}.", "Dreiecksungleichung: |AC| > {a} − {c} = {=a-c}.", "Für {Lo} < |AC| < {a} gibt es {x} ganze Zahlen."])),
      K({ a: { min: 3, max: 9 }, g: { min: 1, max: 4 }, b: "a + g", x: "floor((a * a + b * b - 1) ^ 0.5) - floor((b * b - a * a) ^ 0.5)", d1: "x + 1", d2: "x - 1", d3: "2 * a - 1", d4: "x + 2" }, ["x >= 2"],
        T("Kenarları {a} cm, {b} cm ve x cm olan bir üçgenin bütün açıları dar açıdır. x tam sayısı kaç farklı değer alabilir?",
          "A triangle with sides {a} cm, {b} cm and x cm has only acute angles. How many integer values can x take?",
          "Ein Dreieck mit den Seiten {a} cm, {b} cm und x cm hat nur spitze Winkel. Wie viele ganzzahlige Werte kann x annehmen?"),
        S(["Üçgen, en uzun kenarın karesi öbür iki kenarın kareleri toplamından küçükse dar açılıdır.", "x en uzunsa x² < {=a*a+b*b}; {b} en uzunsa {=b*b} < {=a*a} + x², yani x² > {=b*b-a*a}.", "{=b*b-a*a} < x² < {=a*a+b*b} koşulunu {x} tam sayı sağlar."],
          ["A triangle is acute when the square of its longest side is less than the sum of the squares of the other two.", "If x is longest, x² < {=a*a+b*b}; if {b} is longest, {=b*b} < {=a*a} + x², so x² > {=b*b-a*a}.", "{x} integers satisfy {=b*b-a*a} < x² < {=a*a+b*b}."],
          ["Ein Dreieck ist spitzwinklig, wenn das Quadrat der längsten Seite kleiner ist als die Summe der Quadrate der anderen beiden.", "Ist x am längsten, gilt x² < {=a*a+b*b}; ist {b} am längsten, gilt {=b*b} < {=a*a} + x², also x² > {=b*b-a*a}.", "{x} ganze Zahlen erfüllen {=b*b-a*a} < x² < {=a*a+b*b}."])),
      K({ iP: { min: 1, max: 9 }, P: "pick(iP, 13, 15, 17, 19, 21, 23, 25, 27, 29)", x: "pick(iP, 2, 3, 4, 5, 7, 8, 10, 12, 14)", d1: "x + 1", d2: "x - 1", d3: "x + 2", d4: "2 * x" }, [],
        T("Kenar uzunlukları birbirinden farklı tam sayılar olan ve çevresi {P} cm olan kaç farklı üçgen vardır?",
          "How many different triangles have perimeter {P} cm and three different whole-number side lengths?",
          "Wie viele verschiedene Dreiecke haben den Umfang {P} cm und drei verschiedene ganzzahlige Seitenlängen?"),
        S(["En uzun kenar c ise a + b > c ve a + b + c = {P} olduğundan c < {P}/2.", "c için {=floor((P-1)/2)} ve daha küçük değerler denenir; her c için a < b < c olan çiftler sayılır.", "Toplam {x} üçgen vardır."],
          ["If c is the longest side, a + b > c and a + b + c = {P} give c < {P}/2.", "Try c = {=floor((P-1)/2)} and smaller; for each c count the pairs with a < b < c.", "There are {x} triangles in all."],
          ["Ist c die längste Seite, folgt aus a + b > c und a + b + c = {P}, dass c < {P}/2.", "Probiere c = {=floor((P-1)/2)} und kleiner; zähle für jedes c die Paare mit a < b < c.", "Insgesamt gibt es {x} Dreiecke."])),
      K({ ir: { min: 1, max: 10 }, p: "pick(ir, 1, 2, 1, 3, 2, 1, 2, 3, 4, 1)", q: "pick(ir, 2, 3, 3, 4, 3, 4, 5, 5, 5, 2)", r: "pick(ir, 3, 4, 5, 5, 7, 5, 8, 7, 6, 6)", x: "180 * p / (p + q + r)", d1: "180 * r / (p + q + r)", d2: "180 * q / (p + q + r)", d3: "180 / (p + q + r)", d4: "180 * p / (p + q + r) + 10" }, [],
        T("Bir üçgenin açıları {p} : {q} : {r} oranındadır. Üçgenin en kısa kenarının karşısındaki açı kaç derecedir?",
          "The angles of a triangle are in the ratio {p} : {q} : {r}. How many degrees is the angle opposite the shortest side?",
          "Die Winkel eines Dreiecks stehen im Verhältnis {p} : {q} : {r}. Wie viel Grad hat der Winkel gegenüber der kürzesten Seite?"),
        S(["{=p+q+r}k = 180° olduğundan k = {=180/(p+q+r)}°.", "En kısa kenarın karşısında en küçük açı vardır.", "Açı {p} · {=180/(p+q+r)}° = {x}°."],
          ["{=p+q+r}k = 180°, so k = {=180/(p+q+r)}°.", "The smallest angle lies opposite the shortest side.", "Angle {p} · {=180/(p+q+r)}° = {x}°."],
          ["{=p+q+r}k = 180°, also k = {=180/(p+q+r)}°.", "Der kleinste Winkel liegt gegenüber der kürzesten Seite.", "Winkel {p} · {=180/(p+q+r)}° = {x}°."])),
    ],
  });

  // ---------- 2) Benzerlik, Tales, Öklid ----------
  add({
    id: "mat-9-benzerlik-zor", topic: "mat-geometri", level: 3,
    ...K({ u: { min: 1, max: 4 }, w: { min: 2, max: 6 }, p: "u * u", k: "w * w", h: "u * w", x: "(p + k) * h / 2", d1: "(p + k) * h", d2: "p * k", d3: "(p + k) * h / 2 + h", d4: "h * h + p" }, ["w > u", "((p + k) * h) % 2 == 0"],
      T("Şekildeki ABC dik üçgeninde A açısı diktir ve [AH] ⊥ [BC]. |BH| = {p}, |HC| = {k} ise ABC üçgeninin alanı kaç birim karedir?",
        "In the right triangle ABC in the figure, the angle at A is right and [AH] ⊥ [BC]. If |BH| = {p} and |HC| = {k}, what is the area of ABC?",
        "Im rechtwinkligen Dreieck ABC der Abbildung ist der Winkel bei A ein rechter und [AH] ⊥ [BC]. Mit |BH| = {p} und |HC| = {k}: Wie groß ist die Fläche von ABC?"),
      S(["Öklid bağıntısı: |AH|² = |BH| · |HC| = {=p*k}, |AH| = {h}.", "|BC| = {p} + {k} = {=p+k}.", "Alan = {=p+k} · {h} / 2 = {x}."],
        ["Euclid's relation: |AH|² = |BH| · |HC| = {=p*k}, |AH| = {h}.", "|BC| = {p} + {k} = {=p+k}.", "Area = {=p+k} · {h} / 2 = {x}."],
        ["Höhensatz: |AH|² = |BH| · |HC| = {=p*k}, |AH| = {h}.", "|BC| = {p} + {k} = {=p+k}.", "Fläche = {=p+k} · {h} / 2 = {x}."])),
    // Kurgular: Öklid bağıntısıyla dik üçgenin alanı, üç paralel doğruda Tales, paralel kenarla kesilen üçgende yamuk alanı, dik kenarlardan hipotenüse ait yükseklik, dikdörtgende köşegeni kesen doğruyla oran
    scenarios: [
      {},
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, s: { min: 1, max: 6 }, T: "(a + b) * s", x: "a * s", d1: "b * s", d2: "(a + b) * s - a", d3: "a + s", d4: "a * s + s" }, ["a != b"],
        T("Şekilde d₁ ∥ d₂ ∥ d₃ doğrularını iki doğru kesiyor. |AB| = {a}, |BC| = {b} ve |DF| = {T} ise |DE| kaçtır?",
          "In the figure two lines cut the parallel lines d₁ ∥ d₂ ∥ d₃. If |AB| = {a}, |BC| = {b} and |DF| = {T}, what is |DE|?",
          "In der Abbildung schneiden zwei Geraden die Parallelen d₁ ∥ d₂ ∥ d₃. Mit |AB| = {a}, |BC| = {b} und |DF| = {T}: Wie groß ist |DE|?"),
        S(["Tales teoremi: |AB| / |BC| = |DE| / |EF|.", "|DE| / |DF| = {a} / {=a+b}.", "|DE| = {T} · {a} / {=a+b} = {x}."],
          ["Intercept theorem: |AB| / |BC| = |DE| / |EF|.", "|DE| / |DF| = {a} / {=a+b}.", "|DE| = {T} · {a} / {=a+b} = {x}."],
          ["Strahlensatz: |AB| / |BC| = |DE| / |EF|.", "|DE| / |DF| = {a} / {=a+b}.", "|DE| = {T} · {a} / {=a+b} = {x}."])),
      K({ m: { min: 1, max: 4 }, n: { min: 1, max: 4 }, s: { min: 1, max: 5 }, S: "s * m * m", x: "s * ((m + n) * (m + n) - m * m)", d1: "s * (m + n) * (m + n)", d2: "s * n * n", d3: "s * ((m + n) * (m + n) - m * m) + s * m * m + s", d4: "s * m * n" }, [],
        T("Şekildeki ABC üçgeninde [DE] ∥ [BC], |AD| = {m}, |DB| = {n} ve ADE üçgeninin alanı {S} birim karedir. DBCE dörtgeninin alanı kaç birim karedir?",
          "In triangle ABC in the figure, [DE] ∥ [BC], |AD| = {m}, |DB| = {n} and triangle ADE has area {S}. What is the area of the quadrilateral DBCE?",
          "Im Dreieck ABC der Abbildung ist [DE] ∥ [BC], |AD| = {m}, |DB| = {n}, und ADE hat die Fläche {S}. Wie groß ist die Fläche des Vierecks DBCE?"),
        S(["ADE ile ABC benzerdir; benzerlik oranı {m} / {=m+n}.", "Alanlar oranı benzerlik oranının karesidir: Alan(ABC) = {S} · {=(m+n)*(m+n)} / {=m*m} = {=s*(m+n)*(m+n)}.", "Alan(DBCE) = {=s*(m+n)*(m+n)} − {S} = {x}."],
          ["ADE and ABC are similar with ratio {m} / {=m+n}.", "Areas scale with the square of the ratio: area(ABC) = {S} · {=(m+n)*(m+n)} / {=m*m} = {=s*(m+n)*(m+n)}.", "Area(DBCE) = {=s*(m+n)*(m+n)} − {S} = {x}."],
          ["ADE und ABC sind ähnlich mit dem Verhältnis {m} / {=m+n}.", "Flächen verhalten sich wie das Quadrat des Verhältnisses: Fläche(ABC) = {S} · {=(m+n)*(m+n)} / {=m*m} = {=s*(m+n)*(m+n)}.", "Fläche(DBCE) = {=s*(m+n)*(m+n)} − {S} = {x}."])),
      K({ it: { min: 1, max: 6 }, a: "pick(it, 15, 30, 45, 60, 65, 75)", b: "pick(it, 20, 40, 60, 80, 156, 100)", c: "pick(it, 25, 50, 75, 100, 169, 125)", x: "a * b / c", d1: "a * b / c + 2", d2: "a * b / c - 2", d3: "a * b / c + 5", d4: "c - a" }, [],
        T("Dik kenarları {a} cm ve {b} cm olan bir dik üçgende hipotenüse ait yükseklik kaç cm'dir?",
          "A right triangle has legs {a} cm and {b} cm. How long is the altitude to the hypotenuse, in cm?",
          "Ein rechtwinkliges Dreieck hat die Katheten {a} cm und {b} cm. Wie lang ist die Höhe auf die Hypotenuse in cm?"),
        S(["Pisagor: hipotenüs √({a}² + {b}²) = {c}.", "Alan iki yoldan yazılır: {a} · {b} = {c} · h.", "h = {=a*b} / {c} = {x}."],
          ["Pythagoras: hypotenuse √({a}² + {b}²) = {c}.", "Write the area two ways: {a} · {b} = {c} · h.", "h = {=a*b} / {c} = {x}."],
          ["Pythagoras: Hypotenuse √({a}² + {b}²) = {c}.", "Die Fläche zweimal schreiben: {a} · {b} = {c} · h.", "h = {=a*b} / {c} = {x}."])),
      K({ p: { min: 1, max: 6 }, q: { min: 3, max: 9 }, k: { min: 1, max: 4 }, AC: "k * (p + q)", x: "k * p", d1: "k * q", d2: "k * p + k", d3: "p", d4: "k * (p + q) - p" }, ["p < q"],
        T("Şekildeki ABCD dikdörtgeninde E noktası [AB] üzerindedir ve [DE] ile [AC] köşegeni F noktasında kesişir. |AE| = {p}, |AB| = {q} ve |AC| = {AC} ise |AF| kaçtır?",
          "In rectangle ABCD in the figure, E lies on [AB] and [DE] meets the diagonal [AC] at F. If |AE| = {p}, |AB| = {q} and |AC| = {AC}, what is |AF|?",
          "Im Rechteck ABCD der Abbildung liegt E auf [AB], und [DE] schneidet die Diagonale [AC] in F. Mit |AE| = {p}, |AB| = {q} und |AC| = {AC}: Wie groß ist |AF|?"),
        S(["AEF ve CDF üçgenleri benzerdir; [AE] ∥ [DC] olduğundan iç ters açılar eşittir.", "|AF| / |FC| = |AE| / |DC| = {p} / {q}.", "|AF| = {AC} · {p} / {=p+q} = {x}."],
          ["Triangles AEF and CDF are similar, since [AE] ∥ [DC] gives equal alternate angles.", "|AF| / |FC| = |AE| / |DC| = {p} / {q}.", "|AF| = {AC} · {p} / {=p+q} = {x}."],
          ["Die Dreiecke AEF und CDF sind ähnlich, da [AE] ∥ [DC] gleiche Wechselwinkel liefert.", "|AF| / |FC| = |AE| / |DC| = {p} / {q}.", "|AF| = {AC} · {p} / {=p+q} = {x}."])),
    ],
  });

  // ---------- 3) Art arda dönüşümler ----------
  add({
    id: "mat-9-donusum-zor", topic: "mat-geometri", level: 3,
    ...K({ a: { min: 2, max: 5 }, g: { min: 1, max: 3 }, b: "a + g", p: { min: 1, max: 4 }, q: { min: 1, max: 5 }, x: "p + 2 * (b - a)", d1: "2 * b - p", d2: "2 * a - p", d3: "p + b - a", d4: "p + 2 * (b - a) + 2" }, ["p < a"],
      T("A({p}, {q}) noktası önce x = {a} doğrusuna, sonra x = {b} doğrusuna göre yansıtılıyor. Son görüntünün apsisi kaçtır?",
        "The point A({p}, {q}) is reflected first in the line x = {a}, then in the line x = {b}. What is the x-coordinate of the final image?",
        "Der Punkt A({p}, {q}) wird zuerst an der Geraden x = {a}, dann an der Geraden x = {b} gespiegelt. Wie lautet die x-Koordinate des Endbildes?"),
      S(["x = {a} doğrusuna göre yansımada apsis 2 · {a} − {p} = {=2*a-p} olur.", "x = {b} doğrusuna göre yansımada apsis 2 · {b} − {=2*a-p} olur; ordinat değişmez.", "Son apsis {x}."],
        ["Reflecting in x = {a} gives x-coordinate 2 · {a} − {p} = {=2*a-p}.", "Reflecting in x = {b} gives 2 · {b} − {=2*a-p}; the y-coordinate does not change.", "Final x-coordinate {x}."],
        ["Spiegelung an x = {a} ergibt die x-Koordinate 2 · {a} − {p} = {=2*a-p}.", "Spiegelung an x = {b} ergibt 2 · {b} − {=2*a-p}; die y-Koordinate bleibt.", "Endgültige x-Koordinate {x}."])),
    // Kurgular: paralel iki doğruya göre art arda yansıma, bir nokta etrafında 90° dönme, x eksenine yansıtarak en kısa yol, orijin etrafında dönmede üçgen alanı, düzgün çokgeni kendisiyle çakıştıran en küçük dönme
    scenarios: [
      {},
      K({ a: { min: 3, max: 6 }, b: { min: 1, max: 4 }, u: { min: 1, max: 4 }, v: { min: 1, max: 3 }, x: "a - v + b + u", d1: "a + u + b + v", d2: "a + v + b - u + 1", d3: "a - v + b + u + 2", d4: "a + b" }, ["v < a", "u != v"],
        T("P({=a+u}, {=b+v}) noktası M({a}, {b}) noktası etrafında saat yönünün tersine 90° döndürülüyor. Görüntünün koordinatlarının toplamı kaçtır?",
          "The point P({=a+u}, {=b+v}) is rotated 90° anticlockwise about M({a}, {b}). What is the sum of the coordinates of the image?",
          "Der Punkt P({=a+u}, {=b+v}) wird um M({a}, {b}) um 90° gegen den Uhrzeigersinn gedreht. Wie groß ist die Summe der Koordinaten des Bildes?"),
        S(["M merkez alınırsa P noktası M'den {u} birim sağda, {v} birim yukarıdadır.", "90° dönmede bu konum {v} birim sola, {u} birim yukarı olur.", "Görüntü ({=a-v}, {=b+u}); toplam {x}."],
          ["Seen from M, P is {u} units right and {v} units up.", "A 90° turn makes this {v} units left and {u} units up.", "The image is ({=a-v}, {=b+u}); the sum is {x}."],
          ["Von M aus liegt P {u} Einheiten rechts und {v} Einheiten oben.", "Eine Drehung um 90° macht daraus {v} Einheiten links und {u} Einheiten oben.", "Bild ({=a-v}, {=b+u}); Summe {x}."])),
      K({ it: { min: 1, max: 7 }, d: "pick(it, 8, 12, 6, 15, 12, 24, 9)", s: "pick(it, 6, 5, 8, 8, 9, 7, 12)", x: "pick(it, 10, 13, 10, 17, 15, 25, 15)", a: { min: 1, max: 11 }, d1: "d + s", d2: "x + 1", d3: "x - 1", d4: "x + 3" }, ["a < s"],
        T("A(0, {a}) ve B({d}, {=s-a}) noktaları veriliyor. A noktasından x eksenindeki bir noktaya, oradan B noktasına gidilen en kısa yol kaç birimdir?",
          "The points A(0, {a}) and B({d}, {=s-a}) are given. What is the length of the shortest path from A to a point on the x-axis and on to B?",
          "Gegeben sind A(0, {a}) und B({d}, {=s-a}). Wie lang ist der kürzeste Weg von A zu einem Punkt der x-Achse und weiter zu B?"),
        S(["A noktasının x eksenine göre yansıması A'(0, −{a}); x eksenindeki her noktaya A ile A' eşit uzaklıktadır.", "En kısa yol |A'B| doğru parçasıdır: √({d}² + {s}²).", "Yol {x} birim."],
          ["The reflection of A in the x-axis is A'(0, −{a}); every point of the x-axis is equally far from A and A'.", "The shortest path has the length of |A'B| = √({d}² + {s}²).", "Path {x} units."],
          ["Das Spiegelbild von A an der x-Achse ist A'(0, −{a}); jeder Punkt der x-Achse ist von A und A' gleich weit entfernt.", "Der kürzeste Weg hat die Länge |A'B| = √({d}² + {s}²).", "Weg {x} Einheiten."])),
      K({ p: { min: 1, max: 6 }, q: { min: 1, max: 6 }, x: "(p * p + q * q) / 2", d1: "p * p + q * q", d2: "p * q", d3: "(p * p + q * q) / 2 + 1", d4: "p * q / 2 + p + q" }, ["(p * p + q * q) % 2 == 0", "p != q"],
        T("A({p}, {q}) noktası O orijini etrafında 90° döndürülerek A' noktası elde ediliyor. OAA' üçgeninin alanı kaç birim karedir?",
          "Rotating A({p}, {q}) by 90° about the origin O gives A'. What is the area of triangle OAA'?",
          "Dreht man A({p}, {q}) um 90° um den Ursprung O, erhält man A'. Wie groß ist die Fläche des Dreiecks OAA'?"),
        S(["Dönme uzaklığı korur: |OA| = |OA'| ve aralarındaki açı 90°.", "|OA|² = {p}² + {q}² = {=p*p+q*q}.", "Alan = {=p*p+q*q} / 2 = {x}."],
          ["A rotation keeps distances: |OA| = |OA'| with a 90° angle between them.", "|OA|² = {p}² + {q}² = {=p*p+q*q}.", "Area = {=p*p+q*q} / 2 = {x}."],
          ["Eine Drehung erhält Abstände: |OA| = |OA'| mit 90° dazwischen.", "|OA|² = {p}² + {q}² = {=p*p+q*q}.", "Fläche = {=p*p+q*q} / 2 = {x}."])),
      K({ iN: { min: 1, max: 8 }, n: "pick(iN, 3, 4, 5, 6, 8, 9, 10, 12)", x: "360 / n", d1: "180 / n", d2: "180 - 360 / n", d3: "720 / n", d4: "360 / n + 10" }, [],
        T("Şekildeki düzgün çokgen O merkezi etrafında en az kaç derece döndürülürse yeniden kendisiyle çakışır?",
          "Through what smallest positive angle, in degrees, must the regular polygon in the figure be rotated about its centre O to coincide with itself again?",
          "Um welchen kleinsten positiven Winkel in Grad muss das regelmäßige Vieleck der Abbildung um seinen Mittelpunkt O gedreht werden, damit es wieder mit sich zur Deckung kommt?"),
        S(["Düzgün {n}-genin köşeleri merkez etrafında eşit aralıklıdır.", "Bir köşe bir sonraki köşenin yerine gelince çokgen kendisiyle çakışır.", "En küçük açı 360° / {n} = {x}°."],
          ["The vertices of a regular {n}-gon are equally spaced around the centre.", "When each vertex moves onto the next one, the polygon coincides with itself.", "Smallest angle 360° / {n} = {x}°."],
          ["Die Ecken eines regelmäßigen {n}-Ecks sind gleichmäßig um den Mittelpunkt verteilt.", "Rückt jede Ecke auf die nächste, deckt sich das Vieleck mit sich selbst.", "Kleinster Winkel 360° / {n} = {x}°."])),
    ],
  });
})();
