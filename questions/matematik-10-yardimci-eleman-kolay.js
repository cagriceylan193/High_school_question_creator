// MATEMATİK · 10. sınıf (Maarif MAT.10.1 geometrik şekiller: üçgenin yardımcı elemanları; kenarortay ve ağırlık
// merkezi, iç açıortay, kenar orta dikme, iç teğet ve çevrel çember), kolay düzey: ağırlık merkezinin kenarortayı
// 2 : 1 bölmesi, açıortayın karşı kenarı komşu kenarlar oranında bölmesi, iç teğet ve çevrel çember yarıçapı (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-yardimci-eleman-kolay.js üçgeni koordinatlarla kurup
// kenarortay, açıortay ayağı, iç teğet ve çevrel çember merkezini doğrudan hesaplar.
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
  const UA = [150, 30], UB = [40, 190], UC = [270, 190];
  const ara = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  // o.cizgi: [[P, Q, sınıf]], o.nokta: [[P, ad, dx, dy]], o.yazi: [[x, y, metin]], o.cember: [[cx, cy, r]], o.dik: [P, Q, R] (Q'da dik açı), o.not
  const ucgen = (f, o) => {
    const s = f.svg(310, o.not ? 244 : 228), A = o.A || UA, B = o.B || UB, C = o.C || UC;
    s.add(f.poly([A, B, C], "liq"), f.line(A[0], A[1], B[0], B[1], "ln"), f.line(B[0], B[1], C[0], C[1], "ln"), f.line(C[0], C[1], A[0], A[1], "ln"));
    (o.cember || []).forEach(([cx, cy, r]) => s.add(f.circle(cx, cy, r, "thin")));
    (o.cizgi || []).forEach(([P, Q, c]) => s.add(f.line(P[0], P[1], Q[0], Q[1], c || "dash")));
    if (o.dik) { const [P, Q, R] = o.dik, u = [(P[0] - Q[0]), (P[1] - Q[1])], w = [(R[0] - Q[0]), (R[1] - Q[1])], lu = Math.hypot(...u), lw = Math.hypot(...w), a = [Q[0] + (u[0] / lu) * 12, Q[1] + (u[1] / lu) * 12], b = [Q[0] + (w[0] / lw) * 12, Q[1] + (w[1] / lw) * 12], c = [a[0] + b[0] - Q[0], a[1] + b[1] - Q[1]]; s.add(f.line(a[0], a[1], c[0], c[1], "thin"), f.line(b[0], b[1], c[0], c[1], "thin")); }
    [[A, "A", 0, -8], [B, "B", -10, 12], [C, "C", 10, 12]].concat(o.nokta || []).forEach(([P, ad, dx, dy]) => s.add(f.dot(P[0], P[1], 2.6), f.text(P[0] + dx, P[1] + dy + 4, ad, { size: 12, cls: "b", halo: true })));
    (o.yazi || []).forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 11, halo: true })));
    if (o.not) s.add(f.text(155, 238, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const UCLU = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29]];

  const SEKIL = {
    "mat-10-kenarortay-kolay": [
      (v, f) => { const D = ara(UB, UC, 0.5), G = ara(UA, D, 2 / 3); return ucgen(f, { cizgi: [[UA, D, "ln"]], nokta: [[D, "D", 0, 16], [G, "G", 12, 0]], yazi: [[188, 130, "AD = " + 3 * v.k]], not: L(f, "D, BC'nin orta noktası (cm)", "D is the midpoint of BC (cm)", "D ist Mittelpunkt von BC (cm)") }); },
      (v, f) => { const D = ara(UB, UC, 0.5), G = ara(UA, D, 2 / 3); return ucgen(f, { cizgi: [[UA, D, "ln"], [UB, ara(UA, UC, 0.5), "dash"]], nokta: [[D, "D", 0, 16], [G, "G", 12, 0]], yazi: [[D[0] + 24, 172, "GD = " + v.k]], not: L(f, "G ağırlık merkezi", "G is the centroid", "G ist der Schwerpunkt") }); },
      (v, f) => { const A = [60, 40], B = [60, 190], C = [270, 190], D = ara(A, C, 0.5); return ucgen(f, { A, B, C, dik: [A, B, C], cizgi: [[B, D, "ln"]], nokta: [[D, "D", 12, -4]], yazi: [[172, 70, "AC = " + 2 * v.m + " cm"]], not: L(f, "B açısı dik, D hipotenüsün orta noktası", "right angle at B, D midpoint of the hypotenuse", "rechter Winkel bei B, D Mittelpunkt der Hypotenuse") }); },
      (v, f) => grafik(f, [], { x: [Math.min(0, v.x1, v.x2, v.x3) - 1, Math.max(v.x1, v.x2, v.x3) + 1], y: [Math.min(0, v.y1, v.y2, v.y3) - 1, Math.max(v.y1, v.y2, v.y3) + 1], kesen: [[v.x1, v.y1, v.x2, v.y2], [v.x2, v.y2, v.x3, v.y3], [v.x3, v.y3, v.x1, v.y1]], nokta: [[v.x1, v.y1, "A"], [v.x2, v.y2, "B"], [v.x3, v.y3, "C"]], tik: true }),
      (v, f) => { const D = ara(UB, UC, 0.5); return ucgen(f, { cizgi: [[UA, D, "ln"]], nokta: [[D, "D", 0, 16]], yazi: [[155, 150, L(f, "Alan(ABC) = " + 2 * v.S + " cm²", "Area(ABC) = " + 2 * v.S + " cm²", "Fläche(ABC) = " + 2 * v.S + " cm²")]], not: L(f, "AD kenarortay", "AD is a median", "AD ist Seitenhalbierende") }); },
    ],
    "mat-10-aciortay-kolay": [
      (v, f) => { const D = ara(UB, UC, v.p / (v.p + v.q)); return ucgen(f, { cizgi: [[UA, D, "ln"]], nokta: [[D, "D", 0, 16]], yazi: [[78, 104, String(v.p * v.k)], [222, 104, String(v.q * v.k)], [(UB[0] + D[0]) / 2, 208, String(v.p * v.m)], [(UC[0] + D[0]) / 2, 208, "?"]], not: L(f, "AD yürüyüş yolu (m)", "AD is the path (m)", "AD ist der Weg (m)") }); },
      (v, f) => { const D = ara(UB, UC, v.p / (v.p + v.q)); return ucgen(f, { cizgi: [[UA, D, "ln"]], nokta: [[D, "D", 0, 16]], yazi: [[78, 104, String(v.p * v.k)], [222, 104, String(v.q * v.k)], [155, 222, "BC = " + (v.p + v.q) * v.m]], not: L(f, "AD sulama hortumu (m)", "AD is the hose (m)", "AD ist der Schlauch (m)") }); },
      (v, f) => { const D = ara(UB, UC, 0.45); return ucgen(f, { cizgi: [[UA, D, "ln"]], nokta: [[D, "D", 0, 16]], not: L(f, "A = " + 2 * v.al + "°, AD iç açıortay", "A = " + 2 * v.al + "°, AD bisects angle A", "A = " + 2 * v.al + "°, AD halbiert den Winkel A") }); },
      (v, f) => { const D = ara(UB, UC, v.p / (v.p + v.q)); return ucgen(f, { cizgi: [[UA, D, "ln"]], nokta: [[D, "D", 0, 16]], yazi: [[78, 104, String(v.p * v.k)], [222, 104, String(v.q * v.k)], [155, 160, L(f, "Alan = " + (v.p + v.q) * v.t, "Area = " + (v.p + v.q) * v.t, "Fläche = " + (v.p + v.q) * v.t)]], not: L(f, "AD iç açıortay (cm, cm²)", "AD bisects angle A (cm, cm²)", "AD halbiert den Winkel A (cm, cm²)") }); },
      (v, f) => { const A = [155, 30], B = [60, 190], C = [250, 190], D = ara(B, C, 0.5); return ucgen(f, { A, B, C, cizgi: [[A, D, "ln"]], dik: [A, D, C], nokta: [[D, "D", 0, 16]], yazi: [[90, 104, String(v.c)], [220, 104, String(v.c)], [155, 222, "BC = " + 2 * v.mm]], not: L(f, "AB = AC, AD açıortay (cm)", "AB = AC, AD bisector (cm)", "AB = AC, AD Winkelhalbierende (cm)") }); },
    ],
    "mat-10-teget-cevrel-kolay": [
      (v, f) => ucgen(f, { cember: [[150, 140, 42]], yazi: [[78, 104, String(v.b)], [222, 104, String(v.c)], [155, 208, String(v.a)], [155, 140, "r"]], not: L(f, "Alan = " + v.Ar + " cm²; kenarlar cm", "Area = " + v.Ar + " cm²; sides in cm", "Fläche = " + v.Ar + " cm²; Seiten in cm") }),
      (v, f) => { const A = [60, 40], B = [60, 190], C = [270, 190]; return ucgen(f, { A, B, C, dik: [A, B, C], cember: [[103, 147, 42]], yazi: [[44, 118, String(v.a)], [165, 208, String(v.b)], [178, 104, String(v.c)]], not: L(f, "dik üçgenin iç teğet çemberi (cm)", "incircle of a right triangle (cm)", "Inkreis eines rechtwinkligen Dreiecks (cm)") }); },
      (v, f) => { const A = [70, 120], B = [240, 120], C = [130, 40]; return ucgen(f, { A, B, C, dik: [A, C, B], cember: [[155, 120, 85]], nokta: [[[155, 120], "O", 0, -10]], yazi: [[155, 140, "AB = " + v.c + " cm"]], not: L(f, "C açısı dik", "right angle at C", "rechter Winkel bei C") }); },
      (v, f) => { const O = [155, 140]; return ucgen(f, { cizgi: [[O, UA, "dash"], [O, UB, "dash"], [O, UC, "dash"]], nokta: [[O, "O", 12, 4]], yazi: [[208, 80, "OA = " + v.R]], not: L(f, "O, kenar orta dikmelerin kesişimi", "O is where the perpendicular bisectors meet", "O ist Schnittpunkt der Mittelsenkrechten") }); },
      (v, f) => { const D = ara(UB, UC, 0.42), E = ara(UC, UA, 0.45), F = ara(UA, UB, 0.4); return ucgen(f, { cember: [[146, 140, 48]], nokta: [[D, "D", 0, 16], [E, "E", 12, 0], [F, "F", -12, 0]], yazi: [[(UA[0] + F[0]) / 2 - 16, (UA[1] + F[1]) / 2, String(v.p)], [(UB[0] + D[0]) / 2, 208, String(v.q)], [(UC[0] + E[0]) / 2 + 16, (UC[1] + E[1]) / 2, String(v.r)]], not: L(f, "AF, BD ve CE uzunlukları (cm)", "lengths AF, BD and CE (cm)", "Längen AF, BD und CE (cm)") }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Kenarortay ve ağırlık merkezi ----------
  add({
    id: "mat-10-kenarortay-kolay", topic: "mat-geometri", level: 1,
    ...K({ k: { min: 2, max: 12 }, x: "2 * k", d1: "k", d2: "3 * k", d3: "4 * k", d4: "2 * k + 1" }, [],
      T("ABC üçgeninde AD kenarortayının uzunluğu {=3*k} cm'dir ve G noktası üçgenin ağırlık merkezidir (şekil). AG kaç cm'dir?",
        "In triangle ABC the median AD is {=3*k} cm long, and G is the centroid (figure). How long is AG in cm?",
        "Im Dreieck ABC ist die Seitenhalbierende AD {=3*k} cm lang, G ist der Schwerpunkt (Abbildung). Wie lang ist AG in cm?"),
      S(["Ağırlık merkezi her kenarortayı köşeden itibaren 2 : 1 oranında böler.", "AD = 3 parça = {=3*k} cm, bir parça {k} cm.", "AG = 2 parça = {x} cm."],
        ["The centroid divides each median in the ratio 2 : 1 from the vertex.", "AD = 3 parts = {=3*k} cm, so one part is {k} cm.", "AG = 2 parts = {x} cm."],
        ["Der Schwerpunkt teilt jede Seitenhalbierende von der Ecke aus im Verhältnis 2 : 1.", "AD = 3 Teile = {=3*k} cm, ein Teil ist {k} cm.", "AG = 2 Teile = {x} cm."])),
    // Kurgular: kenarortaydan AG, GD'den kenarortay, dik üçgende hipotenüse ait kenarortay, koordinatlarla ağırlık merkezi, kenarortayın ayırdığı üçgenin alanı
    scenarios: [
      {},
      K({ k: { min: 2, max: 12 }, x: "3 * k", d1: "2 * k", d2: "k", d3: "4 * k", d4: "6 * k" }, [],
        T("ABC üçgeninin ağırlık merkezi G'dir. G noktası A köşesinden çizilen AD kenarortayı üzerindedir ve GD = {k} cm'dir (şekil). AD kaç cm'dir?",
          "G is the centroid of triangle ABC. It lies on the median AD from vertex A, and GD = {k} cm (figure). How long is AD in cm?",
          "G ist der Schwerpunkt des Dreiecks ABC. Er liegt auf der Seitenhalbierenden AD von A, und GD = {k} cm (Abbildung). Wie lang ist AD in cm?"),
        S(["AG : GD = 2 : 1 olduğundan GD bir parçadır.", "AG = 2 · {k} = {=2*k} cm.", "AD = AG + GD = {x} cm."],
          ["Since AG : GD = 2 : 1, GD is one part.", "AG = 2 · {k} = {=2*k} cm.", "AD = AG + GD = {x} cm."],
          ["Wegen AG : GD = 2 : 1 ist GD ein Teil.", "AG = 2 · {k} = {=2*k} cm.", "AD = AG + GD = {x} cm."])),
      K({ m: { min: 3, max: 15 }, x: "m", d1: "2 * m", d2: "m / 2", d3: "m + 2", d4: "3 * m" }, [],
        T("ABC dik üçgeninde B açısı diktir ve D noktası AC hipotenüsünün orta noktasıdır. AC = {=2*m} cm olduğuna göre BD kaç cm'dir (şekil)?",
          "In right triangle ABC the angle at B is right, and D is the midpoint of the hypotenuse AC. If AC = {=2*m} cm, how long is BD in cm (figure)?",
          "Im rechtwinkligen Dreieck ABC ist der Winkel bei B ein rechter, D ist der Mittelpunkt der Hypotenuse AC. Wie lang ist BD in cm, wenn AC = {=2*m} cm (Abbildung)?"),
        S(["Dik üçgende hipotenüsün orta noktası çevrel çemberin merkezidir.", "Bu yüzden D noktası A, B ve C köşelerine eşit uzaklıktadır: DA = DB = DC.", "BD = {=2*m} / 2 = {x} cm."],
          ["In a right triangle the midpoint of the hypotenuse is the circumcentre.", "So D is equally far from A, B and C: DA = DB = DC.", "BD = {=2*m} / 2 = {x} cm."],
          ["Im rechtwinkligen Dreieck ist der Mittelpunkt der Hypotenuse der Umkreismittelpunkt.", "Also ist D von A, B und C gleich weit entfernt: DA = DB = DC.", "BD = {=2*m} / 2 = {x} cm."])),
      K({ x1: { min: -4, max: 6 }, x2: { min: -4, max: 6 }, y1: { min: -3, max: 6 }, y2: { min: -3, max: 6 }, y3: { min: -3, max: 6 }, gx: { min: -2, max: 4 }, x3: "3 * gx - x1 - x2", x: "gx + (y1 + y2 + y3) / 3", d1: "gx", d2: "(y1 + y2 + y3) / 3", d3: "x1 + x2 + x3 + y1 + y2 + y3", d4: "x + 1" }, ["(y1 + y2 + y3) % 3 == 0", "x3 >= -5", "x3 <= 8", "x > 0", "d1 > 0", "d2 > 0", "x1 != x2", "y1 != y2"],
        T("Köşeleri A({x1}, {y1}), B({x2}, {y2}) ve C({x3}, {y3}) olan ABC üçgeninin ağırlık merkezi G(a, b) noktasıdır (şekil). a + b kaçtır?",
          "Triangle ABC has vertices A({x1}, {y1}), B({x2}, {y2}) and C({x3}, {y3}); its centroid is G(a, b) (figure). What is a + b?",
          "Das Dreieck ABC hat die Ecken A({x1}, {y1}), B({x2}, {y2}) und C({x3}, {y3}); sein Schwerpunkt ist G(a, b) (Abbildung). Wie groß ist a + b?"),
        S(["Ağırlık merkezinin koordinatları köşe koordinatlarının ortalamasıdır.", "a = ({x1} + {x2} + {x3}) / 3 = {gx}, b = ({y1} + {y2} + {y3}) / 3 = {=(y1+y2+y3)/3}.", "a + b = {x}."],
          ["The centroid's coordinates are the averages of the vertex coordinates.", "a = ({x1} + {x2} + {x3}) / 3 = {gx}, b = ({y1} + {y2} + {y3}) / 3 = {=(y1+y2+y3)/3}.", "a + b = {x}."],
          ["Die Koordinaten des Schwerpunkts sind die Mittelwerte der Eckkoordinaten.", "a = ({x1} + {x2} + {x3}) / 3 = {gx}, b = ({y1} + {y2} + {y3}) / 3 = {=(y1+y2+y3)/3}.", "a + b = {x}."])),
      K({ S: { min: 6, max: 40 }, x: "S", d1: "2 * S", d2: "S / 2", d3: "3 * S / 2", d4: "S + 2" }, [],
        T("ABC üçgeninin alanı {=2*S} cm² ve AD, BC kenarına ait kenarortaydır (şekil). ABD üçgeninin alanı kaç cm²'dir?",
          "Triangle ABC has area {=2*S} cm², and AD is the median to side BC (figure). What is the area of triangle ABD in cm²?",
          "Das Dreieck ABC hat den Flächeninhalt {=2*S} cm², AD ist die Seitenhalbierende zu BC (Abbildung). Wie groß ist die Fläche des Dreiecks ABD in cm²?"),
        S(["BD = DC olduğundan ABD ve ADC üçgenlerinin tabanları eşittir.", "İki üçgenin A köşesinden çizilen yüksekliği ortaktır; alanları eşittir.", "Alan(ABD) = {=2*S} / 2 = {x} cm²."],
          ["Since BD = DC, triangles ABD and ADC have equal bases.", "They share the height from A, so their areas are equal.", "Area(ABD) = {=2*S} / 2 = {x} cm²."],
          ["Wegen BD = DC haben ABD und ADC gleich lange Grundseiten.", "Sie haben dieselbe Höhe von A aus, also gleiche Flächen.", "Fläche(ABD) = {=2*S} / 2 = {x} cm²."])),
    ],
  });
  // ---------- 2) İç açıortay ----------
  add({
    id: "mat-10-aciortay-kolay", topic: "mat-geometri", level: 1,
    ...K({ jo: { min: 1, max: 6 }, p: "pick(jo, 1, 2, 2, 3, 3, 4)", q: "pick(jo, 2, 3, 5, 4, 5, 5)", k: { min: 2, max: 8 }, m: { min: 1, max: 7 }, x: "q * m", d1: "p * m", d2: "(p + q) * m", d3: "q * k", d4: "q * m + 1" }, ["m < k", "(q - p) * k < (p + q) * m", "d3 != x", "d3 != d2", "d3 != d4", "d1 != d4"],
      T("Üçgen biçimli bir parkın A kapısından başlayan yürüyüş yolu, A köşesindeki açıyı iki eş açıya bölerek BC çitine D noktasında ulaşıyor. AB çiti {=p*k} m, AC çiti {=q*k} m ve BD = {=p*m} m olduğuna göre DC kaç metredir (şekil)?",
        "A footpath starting at gate A of a triangular park splits the angle at A into two equal angles and reaches fence BC at D. Fence AB is {=p*k} m, fence AC is {=q*k} m and BD = {=p*m} m. How many metres is DC (figure)?",
        "Ein Fußweg beginnt am Tor A eines dreieckigen Parks, halbiert den Winkel bei A und trifft den Zaun BC in D. Zaun AB ist {=p*k} m, Zaun AC {=q*k} m lang, BD = {=p*m} m. Wie viele Meter ist DC lang (Abbildung)?"),
      S(["Yol A açısının açıortayıdır; açıortay karşı kenarı komşu kenarlar oranında böler: BD / DC = AB / AC.", "{=p*m} / DC = {=p*k} / {=q*k} = {p} / {q}.", "DC = {x} m."],
        ["The path bisects angle A, and a bisector divides the opposite side in the ratio of the adjacent sides: BD / DC = AB / AC.", "{=p*m} / DC = {=p*k} / {=q*k} = {p} / {q}.", "DC = {x} m."],
        ["Der Weg halbiert den Winkel A; eine Winkelhalbierende teilt die Gegenseite im Verhältnis der anliegenden Seiten: BD / DC = AB / AC.", "{=p*m} / DC = {=p*k} / {=q*k} = {p} / {q}.", "DC = {x} m."])),
    // Kurgular: bir parçadan öbür parça, karşı kenardan parça, açıortayın ayırdığı açı, açıortayın ayırdığı üçgenin alanı, ikizkenar üçgende açıortayın uzunluğu
    scenarios: [
      {},
      K({ jo: { min: 1, max: 6 }, p: "pick(jo, 1, 2, 2, 3, 3, 4)", q: "pick(jo, 2, 3, 5, 4, 5, 5)", k: { min: 2, max: 8 }, m: { min: 1, max: 7 }, x: "p * m", d1: "q * m", d2: "(p + q) * m / 2", d3: "p * k", d4: "p * m + 1" }, ["m < k", "(q - p) * k < (p + q) * m", "d2 != x", "d2 != d1", "d3 != x", "d3 != d1", "d3 != d4", "d2 != d4", "d2 != d3"],
        T("Üçgen biçimli bir bahçenin kenarları AB = {=p*k} m, AC = {=q*k} m ve BC = {=(p+q)*m} m'dir. A köşesinden, A açısını iki eş açıya bölen bir sulama hortumu döşenecek ve hortum BC kenarına D noktasında ulaşacaktır (şekil). D noktası B köşesinden kaç metre uzaktadır?",
          "A triangular garden has sides AB = {=p*k} m, AC = {=q*k} m and BC = {=(p+q)*m} m. A hose will be laid from corner A, splitting the angle at A into two equal angles, and it will reach side BC at D (figure). How many metres from corner B is D?",
          "Ein dreieckiger Garten hat die Seiten AB = {=p*k} m, AC = {=q*k} m und BC = {=(p+q)*m} m. Von Ecke A wird ein Schlauch verlegt, der den Winkel bei A halbiert und BC in D erreicht (Abbildung). Wie viele Meter ist D von Ecke B entfernt?"),
        S(["BD / DC = AB / AC = {p} / {q}; BC, {=p+q} eşit parçaya bölünür.", "Bir parça {=(p+q)*m} / {=p+q} = {m} m.", "BD = {p} · {m} = {x} m."],
          ["BD / DC = AB / AC = {p} / {q}; BC splits into {=p+q} equal parts.", "One part is {=(p+q)*m} / {=p+q} = {m} m.", "BD = {p} · {m} = {x} m."],
          ["BD / DC = AB / AC = {p} / {q}; BC zerfällt in {=p+q} gleiche Teile.", "Ein Teil ist {=(p+q)*m} / {=p+q} = {m} m.", "BD = {p} · {m} = {x} m."])),
      K({ al: { min: 15, max: 70 }, x: "al", d1: "2 * al", d2: "90 - al", d3: "180 - 2 * al", d4: "al + 10" }, ["d2 != x", "d3 != x", "d3 != d1", "d2 != d4", "d3 != d4"],
        T("ABC üçgeninde A açısının ölçüsü {=2*al}° ve AD bu açının iç açıortayıdır (şekil). BAD açısının ölçüsü kaç derecedir?",
          "In triangle ABC the angle at A measures {=2*al}°, and AD is its bisector (figure). What is the measure of angle BAD in degrees?",
          "Im Dreieck ABC misst der Winkel bei A {=2*al}°, AD ist seine Winkelhalbierende (Abbildung). Wie groß ist der Winkel BAD in Grad?"),
        S(["Açıortay açıyı iki eş açıya ayırır.", "BAD = DAC.", "BAD = {=2*al}° / 2 = {x}°."],
          ["A bisector splits an angle into two equal angles.", "BAD = DAC.", "BAD = {=2*al}° / 2 = {x}°."],
          ["Die Winkelhalbierende teilt den Winkel in zwei gleiche Winkel.", "BAD = DAC.", "BAD = {=2*al}° / 2 = {x}°."])),
      K({ jo: { min: 1, max: 6 }, p: "pick(jo, 1, 2, 2, 3, 3, 4)", q: "pick(jo, 2, 3, 5, 4, 5, 5)", k: { min: 2, max: 5 }, t: { min: 2, max: 9 }, x: "p * t", d1: "q * t", d2: "(p + q) * t / 2", d3: "x + p", d4: "(p + q) * t" }, ["d2 != x", "d2 != d1", "d3 != d1", "d2 != d3"],
        T("ABC üçgeninde AD iç açıortaydır; AB = {=p*k} cm, AC = {=q*k} cm ve ABC üçgeninin alanı {=(p+q)*t} cm²'dir (şekil). ABD üçgeninin alanı kaç cm²'dir?",
          "In triangle ABC, AD is an angle bisector; AB = {=p*k} cm, AC = {=q*k} cm and the area of ABC is {=(p+q)*t} cm² (figure). What is the area of triangle ABD in cm²?",
          "Im Dreieck ABC ist AD Winkelhalbierende; AB = {=p*k} cm, AC = {=q*k} cm, die Fläche von ABC ist {=(p+q)*t} cm² (Abbildung). Wie groß ist die Fläche von ABD in cm²?"),
        S(["ABD ve ADC üçgenlerinin A'dan çizilen yükseklikleri ortaktır; alanlar BD ve DC ile orantılıdır.", "BD / DC = AB / AC = {p} / {q}; alan {=p+q} parçaya bölünür, bir parça {t} cm².", "Alan(ABD) = {p} · {t} = {x} cm²."],
          ["ABD and ADC share the height from A, so their areas are proportional to BD and DC.", "BD / DC = AB / AC = {p} / {q}; the area splits into {=p+q} parts of {t} cm².", "Area(ABD) = {p} · {t} = {x} cm²."],
          ["ABD und ADC haben dieselbe Höhe von A aus; ihre Flächen verhalten sich wie BD zu DC.", "BD / DC = AB / AC = {p} / {q}; die Fläche zerfällt in {=p+q} Teile zu {t} cm².", "Fläche(ABD) = {p} · {t} = {x} cm²."])),
      K({ ju: { min: 1, max: 8 }, mm: "pick(ju, 3, 6, 5, 9, 8, 12, 7, 20)", c: "pick(ju, 5, 10, 13, 15, 17, 20, 25, 29)", x: "pick(ju, 4, 8, 12, 12, 15, 16, 24, 21)", d1: "mm", d2: "c - mm", d3: "x + 1", d4: "c" }, ["d2 != x", "d2 != d1", "d2 != d3"],
        T("ABC ikizkenar üçgeninde AB = AC = {c} cm ve BC = {=2*mm} cm'dir. AD, A açısının açıortayıdır (şekil). AD kaç cm'dir?",
          "In isosceles triangle ABC, AB = AC = {c} cm and BC = {=2*mm} cm. AD bisects angle A (figure). How long is AD in cm?",
          "Im gleichschenkligen Dreieck ABC ist AB = AC = {c} cm und BC = {=2*mm} cm. AD halbiert den Winkel bei A (Abbildung). Wie lang ist AD in cm?"),
        S(["İkizkenar üçgende tepe açısının açıortayı tabanı dik olarak ortalar: BD = {mm} cm.", "ABD dik üçgeninde AD² = {c}² − {mm}².", "AD = {x} cm."],
          ["In an isosceles triangle the bisector of the apex angle meets the base at right angles in its midpoint: BD = {mm} cm.", "In right triangle ABD, AD² = {c}² − {mm}².", "AD = {x} cm."],
          ["Im gleichschenkligen Dreieck halbiert die Winkelhalbierende der Spitze die Basis rechtwinklig: BD = {mm} cm.", "Im rechtwinkligen Dreieck ABD gilt AD² = {c}² − {mm}².", "AD = {x} cm."])),
    ],
  });

  // ---------- 3) İç teğet ve çevrel çember ----------
  add({
    id: "mat-10-teget-cevrel-kolay", topic: "mat-geometri", level: 1,
    ...K({ jh: { min: 1, max: 8 }, a: "pick(jh, 5, 10, 13, 15, 17, 20, 25, 14)", b: "pick(jh, 3, 6, 5, 9, 8, 12, 7, 13)", c: "pick(jh, 4, 8, 12, 12, 15, 16, 24, 15)", Ar: "pick(jh, 6, 24, 30, 54, 60, 96, 84, 84)", s2: "(a + b + c) / 2", x: "Ar / s2", d1: "Ar / (a + b + c)", d2: "2 * Ar / s2", d3: "x + 1", d4: "x + 2" }, ["d2 != d3", "d2 != d4"],
      T("Kenar uzunlukları {a} cm, {b} cm ve {c} cm olan bir üçgenin alanı {Ar} cm²'dir (şekil). Bu üçgenin iç teğet çemberinin yarıçapı kaç cm'dir?",
        "A triangle with sides {a} cm, {b} cm and {c} cm has area {Ar} cm² (figure). What is the radius of its incircle in cm?",
        "Ein Dreieck mit den Seiten {a} cm, {b} cm und {c} cm hat den Flächeninhalt {Ar} cm² (Abbildung). Wie groß ist der Inkreisradius in cm?"),
      S(["İç teğet çemberin merkezi köşelere birleştirilirse üçgen, yüksekliği r olan üç üçgene ayrılır.", "Alan = r · (çevre / 2): {Ar} = r · {s2}.", "r = {Ar} / {s2} = {x} cm."],
        ["Joining the incentre to the vertices splits the triangle into three triangles of height r.", "Area = r · (perimeter / 2): {Ar} = r · {s2}.", "r = {Ar} / {s2} = {x} cm."],
        ["Verbindet man den Inkreismittelpunkt mit den Ecken, entstehen drei Dreiecke der Höhe r.", "Fläche = r · (Umfang / 2): {Ar} = r · {s2}.", "r = {Ar} / {s2} = {x} cm."])),
    // Kurgular: alandan iç teğet yarıçapı, dik üçgende iç teğet yarıçapı, dik üçgende çevrel çember yarıçapı, kenar orta dikmelerin kesişiminin köşelere uzaklığı, teğet parçalarından çevre
    scenarios: [
      {},
      K({ ju: { min: 1, max: 8 }, a: "pick(ju, 3, 6, 5, 9, 8, 12, 7, 20)", b: "pick(ju, 4, 8, 12, 12, 15, 16, 24, 21)", c: "pick(ju, 5, 10, 13, 15, 17, 20, 25, 29)", x: "(a + b - c) / 2", d1: "c / 2", d2: "a + b - c", d3: "(a + b + c) / 2", d4: "x + 1" }, ["d1 != d4"],
        T("Dik kenarları {a} cm ve {b} cm, hipotenüsü {c} cm olan dik üçgenin iç teğet çemberinin yarıçapı kaç cm'dir (şekil)?",
          "A right triangle has legs {a} cm and {b} cm and hypotenuse {c} cm. What is the radius of its incircle in cm (figure)?",
          "Ein rechtwinkliges Dreieck hat die Katheten {a} cm und {b} cm und die Hypotenuse {c} cm. Wie groß ist sein Inkreisradius in cm (Abbildung)?"),
        S(["Teğet parçaları eşit olduğundan dik açılı köşeden çembere olan iki teğet parçası r uzunluğundadır.", "Hipotenüs iki teğet parçasından oluşur: ({a} − r) + ({b} − r) = {c}.", "r = ({a} + {b} − {c}) / 2 = {x} cm."],
          ["Tangent segments from a point are equal, so both segments from the right-angle vertex have length r.", "The hypotenuse is made of two tangent segments: ({a} − r) + ({b} − r) = {c}.", "r = ({a} + {b} − {c}) / 2 = {x} cm."],
          ["Tangentenabschnitte von einem Punkt sind gleich, die beiden von der rechtwinkligen Ecke sind r lang.", "Die Hypotenuse besteht aus zwei Abschnitten: ({a} − r) + ({b} − r) = {c}.", "r = ({a} + {b} − {c}) / 2 = {x} cm."])),
      K({ ju: { min: 1, max: 8 }, c: "pick(ju, 5, 10, 13, 15, 17, 20, 25, 29)", x: "c / 2", d1: "c", d2: "c / 4", d3: "x + 1", d4: "3 * c / 4" }, [],
        T("C açısı dik olan ABC dik üçgeninde hipotenüs AB = {c} cm'dir (şekil). Üçgenin çevrel çemberinin yarıçapı kaç cm'dir?",
          "In right triangle ABC with the right angle at C, the hypotenuse is AB = {c} cm (figure). What is the radius of the circumcircle in cm?",
          "Im rechtwinkligen Dreieck ABC mit rechtem Winkel bei C ist die Hypotenuse AB = {c} cm (Abbildung). Wie groß ist der Umkreisradius in cm?"),
        S(["Çevreye ait açı 90° ise gördüğü kiriş çaptır.", "C açısı dik olduğundan AB çevrel çemberin çapıdır.", "R = {c} / 2 = {x} cm."],
          ["An inscribed right angle stands on a diameter.", "Since the angle at C is right, AB is a diameter of the circumcircle.", "R = {c} / 2 = {x} cm."],
          ["Ein rechter Umfangswinkel steht über einem Durchmesser.", "Da der Winkel bei C ein rechter ist, ist AB ein Durchmesser des Umkreises.", "R = {c} / 2 = {x} cm."])),
      K({ R: { min: 3, max: 20 }, x: "3 * R", d1: "R", d2: "2 * R", d3: "4 * R", d4: "3 * R + 3" }, [],
        T("ABC üçgeninin kenar orta dikmeleri O noktasında kesişiyor ve OA = {R} cm'dir (şekil). OA + OB + OC toplamı kaç cm'dir?",
          "The perpendicular bisectors of the sides of triangle ABC meet at O, and OA = {R} cm (figure). What is OA + OB + OC in cm?",
          "Die Mittelsenkrechten des Dreiecks ABC schneiden sich in O, und OA = {R} cm (Abbildung). Wie groß ist OA + OB + OC in cm?"),
        S(["Kenar orta dikme üzerindeki her nokta o kenarın uçlarına eşit uzaklıktadır.", "O üç orta dikmenin de üzerinde olduğundan OA = OB = OC = {R} cm; O çevrel çemberin merkezidir.", "Toplam 3 · {R} = {x} cm."],
          ["Each point on a perpendicular bisector is equally far from the ends of that side.", "O lies on all three, so OA = OB = OC = {R} cm; O is the circumcentre.", "Sum 3 · {R} = {x} cm."],
          ["Jeder Punkt einer Mittelsenkrechten ist von den Enden der Seite gleich weit entfernt.", "O liegt auf allen dreien, also OA = OB = OC = {R} cm; O ist der Umkreismittelpunkt.", "Summe 3 · {R} = {x} cm."])),
      K({ p: { min: 2, max: 9 }, q: { min: 2, max: 9 }, r: { min: 2, max: 9 }, x: "2 * (p + q + r)", d1: "p + q + r", d2: "3 * (p + q + r)", d3: "x + 2", d4: "2 * (p + q)" }, ["d4 != d1"],
        T("ABC üçgeninin iç teğet çemberi AB, BC ve CA kenarlarına sırasıyla F, D ve E noktalarında teğettir. AF = {p} cm, BD = {q} cm ve CE = {r} cm olduğuna göre üçgenin çevresi kaç cm'dir (şekil)?",
          "The incircle of triangle ABC touches AB, BC and CA at F, D and E. If AF = {p} cm, BD = {q} cm and CE = {r} cm, what is the perimeter of the triangle in cm (figure)?",
          "Der Inkreis des Dreiecks ABC berührt AB, BC und CA in F, D und E. Es gilt AF = {p} cm, BD = {q} cm und CE = {r} cm. Wie groß ist der Umfang in cm (Abbildung)?"),
        S(["Bir noktadan çembere çizilen iki teğet parçası eşittir: AF = AE, BF = BD, CD = CE.", "Her kenar iki teğet parçasından oluşur; her parça iki kez sayılır.", "Çevre 2 · ({p} + {q} + {r}) = {x} cm."],
          ["The two tangent segments from a point to a circle are equal: AF = AE, BF = BD, CD = CE.", "Each side consists of two tangent segments, so each length counts twice.", "Perimeter 2 · ({p} + {q} + {r}) = {x} cm."],
          ["Die zwei Tangentenabschnitte von einem Punkt sind gleich: AF = AE, BF = BD, CD = CE.", "Jede Seite besteht aus zwei Abschnitten; jede Länge zählt doppelt.", "Umfang 2 · ({p} + {q} + {r}) = {x} cm."])),
    ],
  });
})();
