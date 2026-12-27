// MATEMATİK · 10. sınıf (Maarif MAT.10.1 üçgenin yardımcı elemanları: yükseklik, iç ve dış teğet çember; MAT.10.4
// rasyonel fonksiyon f(x) = k/x ile modelleme): üçgende yükseklikler ve alan ilişkisi, dış teğet çemberin yarıçapı ve
// teğet uzunlukları, ters orantılı nicelikleri f(x) = k/x ile modelleme (şekilli). Kalıplar 10. sınıfta çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-yukseklik-disteget-ters.js üçgenleri koordinatla kurup
// yükseklikleri noktanın doğruya uzaklığıyla, dış teğet çemberi merkezini bulup uzaklıkları ölçerek, modelleri
// çarpımı sabit tutarak hesaplar.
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

  // Üçgen (kenar uzunluklarından) ve isteğe bağlı yükseklik / dış teğet çember; her şey kutuya sığdırılır.
  const ucgenCiz = (f, a, b, c, o) => {
    // B(0,0), C(a,0), A üstte
    const Ax = (a * a + c * c - b * b) / (2 * a), Ay = Math.sqrt(Math.max(0, c * c - Ax * Ax));
    const P = { A: [Ax, Ay], B: [0, 0], C: [a, 0] };
    let ek = [];
    if (o.dis) { // A'nın karşısındaki dış teğet çember (BC'ye teğet)
      const u = (a + b + c) / 2, S = Math.sqrt(u * (u - a) * (u - b) * (u - c)), r = S / (u - a);
      const I = [(-a * P.A[0] + b * P.B[0] + c * P.C[0]) / (-a + b + c), (-a * P.A[1] + b * P.B[1] + c * P.C[1]) / (-a + b + c)];
      ek = [I, r];
    }
    const xs = [0, a, Ax], ys = [0, Ay];
    if (ek.length) { xs.push(ek[0][0] - ek[1], ek[0][0] + ek[1]); ys.push(ek[0][1] - ek[1], ek[0][1] + ek[1]); }
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(260 / (x1 - x0), 160 / (y1 - y0)), X = (x) => 25 + (x - x0) * k, Y = (y) => 190 - (y - y0) * k;
    const s = f.svg(310, 240), Q = (p) => [X(p[0]), Y(p[1])];
    s.add(f.poly([Q(P.A), Q(P.B), Q(P.C)], "liq"), f.poly([Q(P.A), Q(P.B), Q(P.C)], "thin"));
    if (ek.length) { const [I, r] = ek; s.add(f.circle(X(I[0]), Y(I[1]), r * k, "ln"), f.dot(X(I[0]), Y(I[1]), 2.5)); const AB = [P.B[0] - P.A[0], P.B[1] - P.A[1]], AC = [P.C[0] - P.A[0], P.C[1] - P.A[1]]; const uzat = (d, t) => Q([P.A[0] + d[0] * t, P.A[1] + d[1] * t]); const t = 1.9; s.add(f.line(...Q(P.B), ...uzat(AB, t), "dash"), f.line(...Q(P.C), ...uzat(AC, t), "dash")); }
    if (o.ic) { const u = (a + b + c) / 2, S = Math.sqrt(u * (u - a) * (u - b) * (u - c)), r = S / u, I = [(a * P.A[0] + b * P.B[0] + c * P.C[0]) / (2 * u), (a * P.A[1] + b * P.B[1] + c * P.C[1]) / (2 * u)]; s.add(f.circle(X(I[0]), Y(I[1]), r * k, "ln"), f.dot(X(I[0]), Y(I[1]), 2.5)); }
    if (o.yuk) { // A'dan BC'ye yükseklik
      s.add(f.line(X(Ax), Y(Ay), X(Ax), Y(0), "dash"), f.rect(X(Ax), Y(0) - 8, 8, 8, "thin"));
      if (Ax < 0 || Ax > a) s.add(f.line(X(Math.min(0, Ax)), Y(0), X(Math.max(a, Ax)), Y(0), "dash"));
    }
    (o.dis ? [["A", P.A, 0, -8], ["B", P.B, -12, -8], ["C", P.C, 12, -8]] : [["A", P.A, 0, -8], ["B", P.B, -10, 14], ["C", P.C, 10, 14]]).forEach(([t, p, dx, dy]) => s.add(f.text(X(p[0]) + dx, Y(p[1]) + dy, t, { size: 13, cls: "b" })));
    (o.et || []).forEach(([px, py, t]) => s.add(f.text(X(px), Y(py), t, { size: 12, halo: true })));
    const G = [X((Ax + a) / 3), Y(Ay / 3)];
    Object.entries(o.kenar || {}).forEach(([ad, t]) => { const [p, q] = ad === "BC" ? [P.B, P.C] : ad === "CA" ? [P.C, P.A] : [P.A, P.B]; const M = [(X(p[0]) + X(q[0])) / 2, (Y(p[1]) + Y(q[1])) / 2], d = [M[0] - G[0], M[1] - G[1]], n = Math.hypot(...d) || 1; s.add(f.text(M[0] + (d[0] / n) * 20, M[1] + (d[1] / n) * 20 + 4, t, { size: 12, halo: true })); });
    if (o.not) s.add(f.text(155, 234, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-10-yukseklik-iliski": [
      (v, f) => ucgenCiz(f, v.a, v.b, (v.a + v.b) * 0.7, { yuk: true, kenar: { BC: "a = " + v.a, CA: "b = " + v.b }, not: L(f, "a kenarına ait yükseklik ", "height to side a ", "Höhe auf a ") + v.ha }),
      (v, f) => ucgenCiz(f, v.t, 0.8 * v.t, 0.9 * v.t, { yuk: true, et: [[v.t / 2, -0.06 * v.t, String(v.t)]], not: L(f, "alan " + v.A, "area " + v.A, "Fläche " + v.A) }),
      (v, f) => ucgenCiz(f, 25 * v.m, 15 * v.m, 20 * v.m, { yuk: true, et: [[12.5 * v.m, -1.6 * v.m, String(25 * v.m)]], not: "|AB| = " + 20 * v.m + ",  |AC| = " + 15 * v.m }),
      (v, f) => ucgenCiz(f, 35 * v.m, 75 * v.m, 100 * v.m, { not: "|BC| = " + 35 * v.m + ",  |CA| = " + 75 * v.m + ",  |AB| = " + 100 * v.m }),
      (v, f) => ucgenCiz(f, 30 * v.m, 25 * v.m, 25 * v.m, { yuk: true, et: [[15 * v.m, -2 * v.m, String(30 * v.m)]], not: "|AB| = |AC| = " + 25 * v.m }),
    ],
    "mat-10-dis-teget-cember": [
      (v, f) => ucgenCiz(f, 5 * v.k, 3 * v.k, 4 * v.k, { dis: true, not: "3k–4k–5k: " + 3 * v.k + ", " + 4 * v.k + ", " + 5 * v.k }),
      (v, f) => ucgenCiz(f, v.L * v.k, (7 - v.L) * v.k, 5 * v.k, { dis: true, not: L(f, "dik kenarlar ", "legs ", "Katheten ") + 3 * v.k + ", " + 4 * v.k }),
      (v, f) => ucgenCiz(f, v.s * v.k, (29 - v.s) * v.k, 13 * v.k, { dis: true, not: [13 * v.k, 14 * v.k, 15 * v.k].join(", ") }),
      (v, f) => ucgenCiz(f, v.a, v.b, v.c, { dis: true, not: "a = " + v.a + ",  b = " + v.b + ",  c = " + v.c }),
      (v, f) => ucgenCiz(f, 13 * v.k, 5 * v.k, 12 * v.k, { dis: true, ic: true, not: [5 * v.k, 12 * v.k, 13 * v.k].join(", ") }),
    ],
    "mat-10-ters-oranti-model": [
      (v, f) => grafik(f, [[(x) => v.W / x, 1, 2 * v.n]], { x: [-0.5, 2 * v.n + 1], y: [-1, v.W + 2], nokta: [[v.n, v.W / v.n, "?"]], not: L(f, "gün – işçi sayısı", "days – workers", "Tage – Arbeiter") }),
      (v, f) => grafik(f, [[(x) => v.D / x, 10, 150]], { x: [-5, 155], y: [-0.5, v.D / 10 + 1], not: L(f, "süre (sa) – hız (km/sa)", "time (h) – speed (km/h)", "Zeit (h) – Tempo (km/h)") }),
      (v, f) => grafik(f, [[(x) => (v.P1 * v.V1) / x, 1, 3 * v.V1]], { x: [-0.5, 3 * v.V1 + 1], y: [-1, v.P1 * v.V1 + 2], nokta: [[v.V1, v.P1, ""]], not: L(f, "basınç – hacim", "pressure – volume", "Druck – Volumen") }),
      (v, f) => grafik(f, [[(x) => v.A / x, 1, 2 * v.L1]], { x: [-0.5, 2 * v.L1 + 1], y: [-1, v.A + 2], nokta: [[v.L1, v.A / v.L1, ""]], not: L(f, "genişlik – uzunluk", "width – length", "Breite – Länge") }),
      (v, f) => grafik(f, [[(x) => (v.p * v.q) / x, 0.6, 3 * v.p]], { x: [-0.5, 3 * v.p + 1], y: [-1, (v.p * v.q) / 0.6 + 1], nokta: [[v.p, v.q, "(" + v.p + ", " + v.q + ")"]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Üçgende yükseklikler ----------
  add({
    id: "mat-10-yukseklik-iliski", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 6, max: 24 }, b: { min: 6, max: 24 }, ha: { min: 2, max: 15 }, x: "a * ha / b", d1: "b * ha / a", d2: "a * ha", d3: "x + 1", d4: "ha" }, ["(a * ha) % b == 0", "a != b", "d1 % 1 == 0", "d1 != x", "x != ha"],
      T("Şekildeki ABC üçgeninde |BC| = a = {a} cm ve |CA| = b = {b} cm'dir. a kenarına ait yükseklik {ha} cm olduğuna göre b kenarına ait yükseklik kaç cm'dir?",
        "In triangle ABC, |BC| = a = {a} cm and |CA| = b = {b} cm. The height to side a is {ha} cm. How long is the height to side b, in cm?",
        "Im Dreieck ABC ist |BC| = a = {a} cm und |CA| = b = {b} cm. Die Höhe auf a ist {ha} cm lang. Wie lang ist die Höhe auf b in cm?"),
      S(["Alan, herhangi bir kenar ile o kenara ait yüksekliğin çarpımının yarısıdır.", "{a} · {ha} / 2 = {b} · h / 2 ⇒ {=a*ha} = {b} · h.", "h = {x} cm."],
        ["The area is half of any side times the height to that side.", "{a} · {ha} / 2 = {b} · h / 2 ⇒ {=a*ha} = {b} · h.", "h = {x} cm."],
        ["Die Fläche ist die Hälfte von Seite mal zugehöriger Höhe.", "{a} · {ha} / 2 = {b} · h / 2 ⇒ {=a*ha} = {b} · h.", "h = {x} cm."]), { unit: "cm" }),
    // Kurgular: iki kenar ve bir yükseklikten öbür yükseklik, alandan yükseklik, dik üçgende hipotenüse ait yükseklik, geniş açılı üçgende yükseklik, ikizkenar üçgende yan kenara ait yükseklik
    scenarios: [
      {},
      K({ t: { min: 4, max: 30 }, x: { min: 3, max: 20 }, A: "t * x / 2", d1: "A / t", d2: "2 * A", d3: "x + 2", d4: "t" }, ["(t * x) % 2 == 0", "d1 % 1 == 0", "d1 != x", "d4 != x"],
        T("Şekildeki ABC üçgeninin alanı {A} cm², |BC| = {t} cm'dir. A köşesinden BC kenarına çizilen yükseklik kaç cm'dir?",
          "Triangle ABC has area {A} cm² and |BC| = {t} cm. How long is the height from A to BC, in cm?",
          "Das Dreieck ABC hat {A} cm² Fläche und |BC| = {t} cm. Wie lang ist die Höhe von A auf BC in cm?"),
        S(["Alan = taban · yükseklik / 2.", "{A} = {t} · h / 2 ⇒ h = {=2*A} / {t}.", "h = {x} cm."],
          ["Area = base · height / 2.", "{A} = {t} · h / 2 ⇒ h = {=2*A} / {t}.", "h = {x} cm."],
          ["Fläche = Grundseite · Höhe / 2.", "{A} = {t} · h / 2 ⇒ h = {=2*A} / {t}.", "h = {x} cm."]), { unit: "cm" }),
      K({ m: { min: 1, max: 6 }, x: "12 * m", d1: "15 * m", d2: "10 * m", d3: "20 * m", d4: "12 * m + 2" }, [],
        T("Şekildeki ABC dik üçgeninde m(BAC) = 90°, |AB| = {=20*m} cm, |AC| = {=15*m} cm ve |BC| = {=25*m} cm'dir. A köşesinden hipotenüse çizilen yükseklik kaç cm'dir?",
          "In right triangle ABC, angle BAC = 90°, |AB| = {=20*m} cm, |AC| = {=15*m} cm and |BC| = {=25*m} cm. How long is the height from A to the hypotenuse, in cm?",
          "Im rechtwinkligen Dreieck ABC ist ∠BAC = 90°, |AB| = {=20*m} cm, |AC| = {=15*m} cm und |BC| = {=25*m} cm. Wie lang ist die Höhe von A auf die Hypotenuse in cm?"),
        S(["Alan dik kenarlardan: {=20*m} · {=15*m} / 2 = {=150*m*m} cm².", "Aynı alan hipotenüs ve yükseklikle: {=25*m} · h / 2.", "h = {=300*m*m} / {=25*m} = {x} cm."],
          ["Area from the legs: {=20*m} · {=15*m} / 2 = {=150*m*m} cm².", "Same area with the hypotenuse: {=25*m} · h / 2.", "h = {=300*m*m} / {=25*m} = {x} cm."],
          ["Fläche aus den Katheten: {=20*m} · {=15*m} / 2 = {=150*m*m} cm².", "Dieselbe Fläche mit der Hypotenuse: {=25*m} · h / 2.", "h = {=300*m*m} / {=25*m} = {x} cm."]), { unit: "cm" }),
      K({ m: { min: 1, max: 4 }, x: "28 * m", d1: "21 * m", d2: "60 * m", d3: "30 * m", d4: "35 * m" }, [],
        T("Şekildeki geniş açılı ABC üçgeninde |BC| = {=35*m}, |CA| = {=75*m} ve |AB| = {=100*m} birimdir. C köşesinden AB kenarına çizilen yükseklik {=21*m} birim olduğuna göre B köşesinden CA kenarına (gerekirse uzantısına) çizilen yükseklik kaç birimdir?",
          "In obtuse triangle ABC, |BC| = {=35*m}, |CA| = {=75*m} and |AB| = {=100*m} units. The height from C to AB is {=21*m}. How long is the height from B to CA (or its extension)?",
          "Im stumpfwinkligen Dreieck ABC ist |BC| = {=35*m}, |CA| = {=75*m} und |AB| = {=100*m}. Die Höhe von C auf AB ist {=21*m} lang. Wie lang ist die Höhe von B auf CA (oder ihre Verlängerung)?"),
        S(["Alan = {=100*m} · {=21*m} / 2 = {=1050*m*m}.", "Aynı alan CA kenarıyla: {=75*m} · h / 2 = {=1050*m*m}.", "h = {=2100*m*m} / {=75*m} = {x}."],
          ["Area = {=100*m} · {=21*m} / 2 = {=1050*m*m}.", "The same area with side CA: {=75*m} · h / 2 = {=1050*m*m}.", "h = {=2100*m*m} / {=75*m} = {x}."],
          ["Fläche = {=100*m} · {=21*m} / 2 = {=1050*m*m}.", "Dieselbe Fläche mit CA: {=75*m} · h / 2 = {=1050*m*m}.", "h = {=2100*m*m} / {=75*m} = {x}."])),
      K({ m: { min: 1, max: 5 }, x: "24 * m", d1: "20 * m", d2: "30 * m", d3: "25 * m", d4: "15 * m" }, [],
        T("Şekildeki ABC ikizkenar üçgeninde |AB| = |AC| = {=25*m} cm ve |BC| = {=30*m} cm'dir. B köşesinden AC kenarına çizilen yükseklik kaç cm'dir?",
          "In isosceles triangle ABC, |AB| = |AC| = {=25*m} cm and |BC| = {=30*m} cm. How long is the height from B to AC, in cm?",
          "Im gleichschenkligen Dreieck ABC ist |AB| = |AC| = {=25*m} cm und |BC| = {=30*m} cm. Wie lang ist die Höhe von B auf AC in cm?"),
        S(["A'dan tabana inen yükseklik tabanı ortalar: √({=25*m}² − {=15*m}²) = {=20*m} cm.", "Alan {=30*m} · {=20*m} / 2 = {=300*m*m} cm².", "AC kenarına ait yükseklik {=600*m*m} / {=25*m} = {x} cm."],
          ["The height from A bisects the base: √({=25*m}² − {=15*m}²) = {=20*m} cm.", "Area {=30*m} · {=20*m} / 2 = {=300*m*m} cm².", "Height to AC {=600*m*m} / {=25*m} = {x} cm."],
          ["Die Höhe von A halbiert die Basis: √({=25*m}² − {=15*m}²) = {=20*m} cm.", "Fläche {=30*m} · {=20*m} / 2 = {=300*m*m} cm².", "Höhe auf AC {=600*m*m} / {=25*m} = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Dış teğet çember ----------
  add({
    id: "mat-10-dis-teget-cember", topic: "mat-geometri", level: 3,
    ...K({ k: { min: 1, max: 6 }, x: "6 * k", d1: "k", d2: "2 * k", d3: "5 * k", d4: "12 * k" }, [],
      T("Şekildeki ABC dik üçgeninde m(BAC) = 90°, |AC| = {=3*k} cm, |AB| = {=4*k} cm ve |BC| = {=5*k} cm'dir. Hipotenüse ve öbür iki kenarın uzantılarına teğet olan dış teğet çemberin yarıçapı kaç cm'dir?",
        "In right triangle ABC, angle BAC = 90°, |AC| = {=3*k} cm, |AB| = {=4*k} cm and |BC| = {=5*k} cm. What is the radius of the excircle tangent to the hypotenuse and to the extensions of the other two sides, in cm?",
        "Im rechtwinkligen Dreieck ABC ist ∠BAC = 90°, |AC| = {=3*k} cm, |AB| = {=4*k} cm und |BC| = {=5*k} cm. Wie groß ist der Radius des Ankreises an die Hypotenuse (der die Verlängerungen der anderen Seiten berührt) in cm?"),
      S(["Alan S = {=3*k} · {=4*k} / 2 = {=6*k*k}; yarı çevre u = {=6*k}.", "BC'ye teğet dış teğet çember için S = r · (u − |BC|).", "r = {=6*k*k} / ({=6*k} − {=5*k}) = {x} cm."],
        ["Area S = {=3*k} · {=4*k} / 2 = {=6*k*k}; semi-perimeter u = {=6*k}.", "For the excircle at BC, S = r · (u − |BC|).", "r = {=6*k*k} / ({=6*k} − {=5*k}) = {x} cm."],
        ["Fläche S = {=3*k} · {=4*k} / 2 = {=6*k*k}; halber Umfang u = {=6*k}.", "Für den Ankreis an BC gilt S = r · (u − |BC|).", "r = {=6*k*k} / ({=6*k} − {=5*k}) = {x} cm."]), { unit: "cm" }),
    // Kurgular: hipotenüse teğet dış çember, dik kenara teğet dış çember, 13-14-15 üçgeninde dış çember, köşeden teğet noktasına uzaklık, iç ve dış teğet yarıçap farkı
    scenarios: [
      {},
      K({ k: { min: 1, max: 6 }, L: { min: 3, max: 4 }, x: "6 * k / (6 - L)", d1: "6 * k", d2: "L * k", d3: "k", d4: "x + 2 * k" }, ["d2 != x", "d3 != x"],
        T("Dik kenarları {=3*k} cm ve {=4*k} cm olan bir dik üçgende, {=L*k} cm'lik dik kenara ve öbür iki kenarın uzantılarına teğet olan dış teğet çemberin yarıçapı kaç cm'dir (şekil)?",
          "A right triangle has legs {=3*k} cm and {=4*k} cm. What is the radius of the excircle tangent to the {=L*k} cm leg and the extensions of the other two sides, in cm (figure)?",
          "Ein rechtwinkliges Dreieck hat die Katheten {=3*k} cm und {=4*k} cm. Wie groß ist der Radius des Ankreises an die {=L*k}-cm-Kathete in cm (Abbildung)?"),
        S(["Hipotenüs {=5*k} cm; alan S = {=6*k*k}, yarı çevre u = {=6*k}.", "Bu çember için S = r · (u − {=L*k}).", "r = {=6*k*k} / {=(6-L)*k} = {x} cm."],
          ["Hypotenuse {=5*k} cm; area S = {=6*k*k}, semi-perimeter u = {=6*k}.", "For this circle S = r · (u − {=L*k}).", "r = {=6*k*k} / {=(6-L)*k} = {x} cm."],
          ["Hypotenuse {=5*k} cm; Fläche S = {=6*k*k}, halber Umfang u = {=6*k}.", "Für diesen Kreis gilt S = r · (u − {=L*k}).", "r = {=6*k*k} / {=(6-L)*k} = {x} cm."]), { unit: "cm" }),
      K({ k: { min: 1, max: 4 }, s: { min: 14, max: 15 }, x: "84 * k / (21 - s)", d1: "4 * k", d2: "21 * k", d3: "x + 2 * k", d4: "x - 2 * k" }, [],
        T("Kenarları {=13*k}, {=14*k} ve {=15*k} cm olan üçgenin alanı {=84*k*k} cm²'dir. {=s*k} cm'lik kenara ve öbür iki kenarın uzantılarına teğet olan dış teğet çemberin yarıçapı kaç cm'dir (şekil)?",
          "A triangle with sides {=13*k}, {=14*k} and {=15*k} cm has area {=84*k*k} cm². What is the radius of the excircle tangent to the {=s*k} cm side and the extensions of the other two, in cm (figure)?",
          "Ein Dreieck mit den Seiten {=13*k}, {=14*k} und {=15*k} cm hat {=84*k*k} cm² Fläche. Wie groß ist der Radius des Ankreises an die {=s*k}-cm-Seite in cm (Abbildung)?"),
        S(["Yarı çevre u = {=21*k}.", "S = r · (u − {=s*k}) ⇒ {=84*k*k} = r · {=(21-s)*k}.", "r = {x} cm."],
          ["Semi-perimeter u = {=21*k}.", "S = r · (u − {=s*k}) ⇒ {=84*k*k} = r · {=(21-s)*k}.", "r = {x} cm."],
          ["Halber Umfang u = {=21*k}.", "S = r · (u − {=s*k}) ⇒ {=84*k*k} = r · {=(21-s)*k}.", "r = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 5, max: 14 }, b: { min: 5, max: 14 }, c: { min: 5, max: 14 }, x: "(a + b + c) / 2", d1: "a + b + c", d2: "(b + c) / 2", d3: "x - a", d4: "x + 1" }, ["(a + b + c) % 2 == 0", "a < b + c", "b < a + c", "c < a + b", "d3 > 0", "(b + c) % 2 == 0", "d2 != x"],
        T("Şekildeki ABC üçgeninde |BC| = {a}, |CA| = {b} ve |AB| = {c} birimdir. BC kenarına teğet olan dış teğet çember, AB ve AC kenarlarının uzantılarına da teğettir. A köşesinden bu teğet noktalarından birine olan uzaklık kaç birimdir?",
          "In triangle ABC, |BC| = {a}, |CA| = {b} and |AB| = {c} units. The excircle tangent to BC also touches the extensions of AB and AC. How far is A from either of these touch points?",
          "Im Dreieck ABC ist |BC| = {a}, |CA| = {b} und |AB| = {c}. Der Ankreis an BC berührt auch die Verlängerungen von AB und AC. Wie weit ist A von einem dieser Berührpunkte entfernt?"),
        S(["Bir noktadan çembere çizilen iki teğet parçası eşittir; B ve C'den çizilen teğetler BC'yi paylaşır.", "A'dan iki teğetin toplamı |AB| + |BC| + |CA| = {=a+b+c}; ikisi eşit.", "Uzaklık {=a+b+c} / 2 = {x} (yarı çevre)."],
          ["Two tangent segments from a point to a circle are equal; the tangents from B and C share BC.", "The two tangents from A add up to |AB| + |BC| + |CA| = {=a+b+c} and are equal.", "Distance {=a+b+c} / 2 = {x}, the semi-perimeter."],
          ["Zwei Tangentenabschnitte von einem Punkt sind gleich lang; die von B und C teilen sich BC.", "Die beiden Tangenten von A ergeben zusammen |AB| + |BC| + |CA| = {=a+b+c} und sind gleich.", "Abstand {=a+b+c} / 2 = {x}, der halbe Umfang."])),
      K({ k: { min: 1, max: 5 }, x: "13 * k", d1: "15 * k", d2: "2 * k", d3: "17 * k", d4: "12 * k" }, [],
        T("Kenarları {=5*k}, {=12*k} ve {=13*k} cm olan dik üçgende iç teğet çemberin yarıçapı r, hipotenüse teğet dış teğet çemberin yarıçapı R'dir (şekil). R − r farkı kaç cm'dir?",
          "In the right triangle with sides {=5*k}, {=12*k} and {=13*k} cm, the incircle has radius r and the excircle at the hypotenuse has radius R (figure). What is R − r in cm?",
          "Im rechtwinkligen Dreieck mit den Seiten {=5*k}, {=12*k} und {=13*k} cm hat der Inkreis den Radius r und der Ankreis an die Hypotenuse den Radius R (Abbildung). Wie groß ist R − r in cm?"),
        S(["Alan S = {=5*k} · {=12*k} / 2 = {=30*k*k}; u = {=15*k}.", "r = S / u = {=2*k}; R = S / (u − {=13*k}) = {=15*k}.", "R − r = {x} cm."],
          ["Area S = {=5*k} · {=12*k} / 2 = {=30*k*k}; u = {=15*k}.", "r = S / u = {=2*k}; R = S / (u − {=13*k}) = {=15*k}.", "R − r = {x} cm."],
          ["Fläche S = {=5*k} · {=12*k} / 2 = {=30*k*k}; u = {=15*k}.", "r = S / u = {=2*k}; R = S / (u − {=13*k}) = {=15*k}.", "R − r = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 3) Ters orantı ve f(x) = k/x ----------
  add({
    id: "mat-10-ters-oranti-model", topic: "mat-fonksiyon", level: 2,
    ...K({ n: { min: 2, max: 12 }, x: { min: 2, max: 20 }, W: "n * x", m: { min: 2, max: 9 }, d1: "W / m", d2: "x + n", d3: "W", d4: "x - 1" }, ["d1 % 1 == 0", "d1 != x", "m != n", "d4 > 0"],
      T("Bir işi {m} işçi {=W/m} günde bitiriyor; işçi sayısı x iken gün sayısı g(x) = {W} / x ile veriliyor (şekil). Aynı hızda çalışan {n} işçi bu işi kaç günde bitirir?",
        "A job takes {m} workers {=W/m} days; with x workers it takes g(x) = {W} / x days (figure). How many days do {n} workers at the same rate need?",
        "Eine Arbeit dauert mit {m} Arbeitern {=W/m} Tage; mit x Arbeitern dauert sie g(x) = {W} / x Tage (Abbildung). Wie viele Tage brauchen {n} gleich schnelle Arbeiter?"),
      S(["İşçi sayısı ile gün sayısı ters orantılıdır; çarpım sabit: {m} · {=W/m} = {W}.", "g({n}) = {W} / {n}.", "{x} gün."],
        ["Workers and days are inversely proportional; the product is constant: {m} · {=W/m} = {W}.", "g({n}) = {W} / {n}.", "{x} days."],
        ["Arbeiterzahl und Tage sind umgekehrt proportional; das Produkt ist konstant: {m} · {=W/m} = {W}.", "g({n}) = {W} / {n}.", "{x} Tage."]), { unit: "gün" }),
    // Kurgular: işçi ve gün, hız ve süre, basınç ve hacim, sabit alanlı dikdörtgen, grafiği verilen k/x fonksiyonu
    scenarios: [
      {},
      K({ i1: { min: 4, max: 12 }, i2: { min: 4, max: 12 }, v1: "10 * i1", v2: "10 * i2", t1: { min: 2, max: 6 }, D: "v1 * t1", x: "D / v2", d1: "t1 + 1", d2: "i2", d3: "x + 1", d4: "t1 + 2" }, ["D % v2 == 0", "v1 != v2", "d1 != x", "d4 != x", "d2 != x"],
        T("İki şehir arasındaki yolu saatte {v1} km hızla giden bir araç {t1} saatte alıyor. Süre, hıza bağlı olarak s(v) = {D} / v ile hesaplanıyor (şekil). Aynı yol saatte {v2} km hızla kaç saatte alınır?",
          "A car covers the road between two cities in {t1} hours at {v1} km/h. Time as a function of speed is s(v) = {D} / v (figure). How many hours does it take at {v2} km/h?",
          "Ein Auto fährt die Strecke zwischen zwei Städten mit {v1} km/h in {t1} Stunden. Die Zeit hängt mit s(v) = {D} / v von der Geschwindigkeit ab (Abbildung). Wie viele Stunden dauert es mit {v2} km/h?"),
        S(["Yol sabittir: {v1} · {t1} = {D} km.", "s({v2}) = {D} / {v2}.", "{x} saat."],
          ["The distance is fixed: {v1} · {t1} = {D} km.", "s({v2}) = {D} / {v2}.", "{x} hours."],
          ["Die Strecke ist fest: {v1} · {t1} = {D} km.", "s({v2}) = {D} / {v2}.", "{x} Stunden."]), { unit: "saat" }),
      K({ x: { min: 2, max: 12 }, V2: { min: 1, max: 12 }, V1: { min: 2, max: 12 }, P1: "x * V2 / V1", d1: "P1 + V2", d2: "P1 + V1", d3: "x + P1", d4: "P1 * V1" }, ["(x * V2) % V1 == 0", "V1 != V2", "P1 > 1", "d1 != x", "d2 != x", "d1 != d2"],
        T("Sıcaklığı sabit tutulan bir gazın basıncı P ile hacmi V ters orantılıdır: P(V) = k / V. Gazın hacmi {V1} L iken basıncı {P1} atm'dir (şekil). Hacim {V2} L olduğunda basınç kaç atm olur?",
          "For a gas at constant temperature, pressure P and volume V are inversely proportional: P(V) = k / V. At {V1} L the pressure is {P1} atm (figure). What is the pressure at {V2} L, in atm?",
          "Bei konstanter Temperatur sind Druck P und Volumen V eines Gases umgekehrt proportional: P(V) = k / V. Bei {V1} L beträgt der Druck {P1} atm (Abbildung). Wie groß ist der Druck bei {V2} L in atm?"),
        S(["k = {P1} · {V1} = {=P1*V1}.", "P({V2}) = {=P1*V1} / {V2}.", "{x} atm."],
          ["k = {P1} · {V1} = {=P1*V1}.", "P({V2}) = {=P1*V1} / {V2}.", "{x} atm."],
          ["k = {P1} · {V1} = {=P1*V1}.", "P({V2}) = {=P1*V1} / {V2}.", "{x} atm."]), { unit: "atm" }),
      K({ L2: { min: 2, max: 12 }, x: { min: 2, max: 12 }, A: "L2 * x", L1: { min: 2, max: 12 }, d1: "A / L1", d2: "2 * x", d3: "L2", d4: "x + 2" }, ["A % L1 == 0", "L1 != L2", "d1 != x", "d3 != x", "d2 != d1", "A >= 12"],
        T("Alanı {A} m² olacak dikdörtgen bir bahçede genişlik, uzunluğa bağlı olarak g(u) = {A} / u ile belirleniyor (şekil). Uzunluk {L2} m seçilirse genişlik kaç m olur?",
          "A rectangular garden must have area {A} m²; its width as a function of length is g(u) = {A} / u (figure). If the length is {L2} m, how wide is it, in m?",
          "Ein rechteckiger Garten soll {A} m² haben; die Breite als Funktion der Länge ist g(u) = {A} / u (Abbildung). Wie breit ist er bei {L2} m Länge?"),
        S(["Uzunluk · genişlik = {A} sabittir.", "g({L2}) = {A} / {L2}.", "{x} m."],
          ["Length · width = {A} is constant.", "g({L2}) = {A} / {L2}.", "{x} m."],
          ["Länge · Breite = {A} ist konstant.", "g({L2}) = {A} / {L2}.", "{x} m."]), { unit: "m" }),
      K({ p: { min: 1, max: 8 }, q: { min: 2, max: 12 }, c: { min: 1, max: 24 }, x: "p * q / c", d1: "p * q", d2: "c * q", d3: "x + 1", d4: "q + c" }, ["(p * q) % c == 0", "c != p", "d2 != x", "d4 != x", "d1 != d2"],
        T("Şekildeki grafik f(x) = k / x fonksiyonuna aittir ve ({p}, {q}) noktasından geçmektedir. f({c}) kaçtır?",
          "The graph in the figure belongs to f(x) = k / x and passes through ({p}, {q}). What is f({c})?",
          "Der Graph gehört zu f(x) = k / x und geht durch ({p}, {q}). Wie groß ist f({c})?"),
        S(["f({p}) = {q} ⇒ k = {p} · {q} = {=p*q}.", "f(x) = {=p*q} / x.", "f({c}) = {=p*q} / {c} = {x}."],
          ["f({p}) = {q} ⇒ k = {p} · {q} = {=p*q}.", "f(x) = {=p*q} / x.", "f({c}) = {=p*q} / {c} = {x}."],
          ["f({p}) = {q} ⇒ k = {p} · {q} = {=p*q}.", "f(x) = {=p*q} / x.", "f({c}) = {=p*q} / {c} = {x}."])),
    ],
  });
})();
