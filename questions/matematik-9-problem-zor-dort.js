// MATEMATİK · 9. sınıf (Maarif MAT.9.2.3 doğrusal denklem ve eşitsizlikle modellenen problemler), zor düzey:
// bütçe, kapasite, ortalama ve karışım sıcaklığında eşitsizlik kurma; baş-ayak, madeni para, puanlama ve terazi
// problemlerinde denklem kurma; doğrusal örüntülerde adım ve eşitlik (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-problem-zor-dort.js her problemde bilinmeyenin tam sayı
// değerlerini tek tek dener ve koşulları doğrudan sınar.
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
    "mat-9-esitsizlik-model-zor": [
      (v, f) => kutu(f, [L(f, "bütçe: ", "budget: ", "Budget: ") + v.B + " TL", L(f, "defter " + v.a + " TL, kalem " + v.b + " TL", "notebook " + v.a + " TL, pen " + v.b + " TL", "Heft " + v.a + " TL, Stift " + v.b + " TL"), L(f, "toplam " + v.n + " ürün", v.n + " items in all", "insgesamt " + v.n + " Artikel")]),
      (v, f) => kutu(f, [L(f, "taşıma sınırı: ", "load limit: ", "Höchstlast: ") + v.W + " kg", L(f, "2 görevli, her biri " + v.p + " kg", "2 staff, " + v.p + " kg each", "2 Personen, je " + v.p + " kg"), L(f, "koli: " + v.w + " kg", "box: " + v.w + " kg", "Kiste: " + v.w + " kg")]),
      (v, f) => tablo(f, [[L(f, "sınavlar", "exams", "Prüfungen"), L(f, "ilk " + v.k, "first " + v.k, "erste " + v.k), L(f, "son " + v.j, "last " + v.j, "letzte " + v.j)], [L(f, "ortalama", "mean", "Mittel"), v.m, "?"]]),
      (v, f) => kutu(f, [v.a + " L, 40 °C", "y L, 10 °C", L(f, "karışım en az " + v.T + " °C", "mixture at least " + v.T + " °C", "Mischung mindestens " + v.T + " °C")]),
      (v, f) => tablo(f, [[L(f, "bilet", "ticket", "Karte"), L(f, "öğrenci", "student", "Schüler"), L(f, "tam", "full", "voll")], [L(f, "fiyat (TL)", "price (TL)", "Preis (TL)"), v.s, v.t]]),
    ],
    "mat-9-denklem-kurma-zor": [
      (v, f) => kutu(f, [L(f, "tavuklar ve tavşanlar", "hens and rabbits", "Hühner und Kaninchen"), L(f, "baş sayısı: ", "heads: ", "Köpfe: ") + v.H, L(f, "ayak sayısı: ", "legs: ", "Beine: ") + v.Lg]),
      (v, f) => kutu(f, [L(f, "yalnız 1 TL ve 5 TL", "only 1 TL and 5 TL coins", "nur 1-TL- und 5-TL-Münzen"), v.n + L(f, " madeni para", " coins", " Münzen"), L(f, "toplam ", "total ", "zusammen ") + v.T + " TL"]),
      (v, f) => cizim(f, { A: [50, 170], B: [260, 170], C: [260, 70], D: [50, 70] }, ["A", "B", "C", "D"], [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]], {}, [[155, 190, "2w + " + v.c], [272, 124, "w", "start"]], L(f, "çevre = " + v.P, "perimeter = " + v.P, "Umfang = " + v.P)),
      (v, f) => kutu(f, [v.n + L(f, " soru, hepsi yanıtlandı", " questions, all answered", " Fragen, alle beantwortet"), L(f, "doğru +4, yanlış −1", "correct +4, wrong −1", "richtig +4, falsch −1"), L(f, "puan: ", "score: ", "Punkte: ") + v.S]),
      (v, f) => { const s = f.svg(310, 190); s.add(f.line(155, 40, 155, 160, "ln"), f.line(60, 60, 250, 60, "ln"), f.line(120, 170, 190, 170, "ln"), f.line(155, 160, 120, 170, "ln"), f.line(155, 160, 190, 170, "ln"), f.line(70, 60, 70, 110, "thin"), f.line(240, 60, 240, 110, "thin"), f.rect(30, 110, 80, 50, "liq"), f.rect(200, 110, 80, 50, "liq"), f.text(70, 132, v.a + L(f, " kutu", " boxes", " Kisten"), { size: 12 }), f.text(70, 150, "+ " + v.m + " kg", { size: 12 }), f.text(240, 132, v.b + L(f, " kutu", " boxes", " Kisten"), { size: 12 }), f.text(240, 150, "+ " + v.nn + " kg", { size: 12 }), f.text(155, 186, L(f, "terazi dengede", "the scale balances", "die Waage ist im Gleichgewicht"), { size: 11, cls: "mut" })); return s; },
    ],
    "mat-9-oruntu-zor": [
      (v, f) => tablo(f, [[L(f, "altıgen", "hexagons", "Sechsecke"), 1, 2, 3, "n"], [L(f, "çubuk", "sticks", "Hölzer"), 6, 11, 16, "?"]]),
      (v, f) => tablo(f, [[L(f, "adım", "step", "Schritt"), 1, 2, 3, 4], [L(f, "kare", "squares", "Quadrate"), v.c + v.m, v.c + 2 * v.m, v.c + 3 * v.m, v.c + 4 * v.m]]),
      (v, f) => tablo(f, [[L(f, "masa", "tables", "Tische"), 1, 2, 3, 4], [L(f, "kişi", "people", "Personen"), 4, 6, 8, 10]]),
      (v, f) => tablo(f, [[L(f, "adım", "step", "Schritt"), 1, 2, 3], ["A", v.m1 + v.c1, 2 * v.m1 + v.c1, 3 * v.m1 + v.c1], ["B", v.m2 + v.c2, 2 * v.m2 + v.c2, 3 * v.m2 + v.c2]]),
      (v, f) => { const s = f.svg(310, 130); for (let i = 0; i < 4; i++) s.add(f.circle(60 + i * 52, 60, 34, "ln")); s.add(f.text(155, 118, L(f, "halka dış çapı " + v.D + " mm, kalınlık " + v.t + " mm", "outer ring diameter " + v.D + " mm, thickness " + v.t + " mm", "Ringdurchmesser außen " + v.D + " mm, Dicke " + v.t + " mm"), { size: 11, cls: "mut" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Eşitsizlikle modelleme ----------
  add({
    id: "mat-9-esitsizlik-model-zor", topic: "mat-problemler", level: 3,
    ...K({ a: { min: 6, max: 15 }, b: { min: 2, max: 5 }, n: { min: 10, max: 30 }, dd: { min: 2, max: 20 }, r: { min: 0, max: 8 }, B: "a * dd + b * (n - dd) + r", x: "dd", d1: "dd + 1", d2: "dd - 1", d3: "n - dd", d4: "floor(B / a)" }, ["dd < n - 1", "r < a - b"],
      T("{B} TL'si olan bir öğrenci {a} TL'lik defterlerden ve {b} TL'lik kalemlerden toplam {n} ürün alacak. En çok kaç defter alabilir?",
        "A student with {B} TL will buy {n} items in all, choosing from notebooks at {a} TL and pens at {b} TL. What is the largest number of notebooks the student can buy?",
        "Eine Schülerin mit {B} TL kauft insgesamt {n} Artikel, Hefte zu {a} TL und Stifte zu {b} TL. Wie viele Hefte kann sie höchstens kaufen?"),
      S(["d defter alınırsa {n} − d kalem alınır: {a}d + {b}({n} − d) ≤ {B}.", "{=a-b}d ≤ {=B-b*n}.", "d ≤ {=B-b*n}/{=a-b}; en çok {x} defter."],
        ["With d notebooks there are {n} − d pens: {a}d + {b}({n} − d) ≤ {B}.", "{=a-b}d ≤ {=B-b*n}.", "d ≤ {=B-b*n}/{=a-b}; at most {x} notebooks."],
        ["Bei d Heften sind es {n} − d Stifte: {a}d + {b}({n} − d) ≤ {B}.", "{=a-b}d ≤ {=B-b*n}.", "d ≤ {=B-b*n}/{=a-b}; höchstens {x} Hefte."])),
    // Kurgular: bütçeyle en çok defter, yük asansöründe en çok koli, hedef ortalama için gereken sınav ortalaması, karışımın sıcaklığı için en çok soğuk su, bilet gelirinden öğrenci bileti sayısı
    scenarios: [
      {},
      K({ W: { min: 300, max: 900 }, p: { min: 60, max: 95 }, w: { min: 15, max: 40 }, x: "floor((W - 2 * p) / w)", d1: "floor(W / w)", d2: "floor((W - 2 * p) / w) + 1", d3: "floor((W - p) / w)", d4: "floor((W - 2 * p) / w) - 1" }, ["(W - 2 * p) % w != 0"],
        T("Taşıma sınırı {W} kg olan bir yük asansörüne her biri {p} kg olan 2 görevli binecek. Kolilerin her biri {w} kg ise asansöre en çok kaç koli konabilir?",
          "A freight lift with a load limit of {W} kg will carry 2 staff members of {p} kg each. If each box weighs {w} kg, how many boxes can be loaded at most?",
          "Ein Lastenaufzug mit {W} kg Höchstlast fährt 2 Personen zu je {p} kg. Jede Kiste wiegt {w} kg. Wie viele Kisten passen höchstens hinein?"),
        S(["k koli için 2 · {p} + {w}k ≤ {W}.", "{w}k ≤ {=W-2*p}.", "k ≤ {=W-2*p}/{w}; en çok {x} koli."],
          ["For k boxes: 2 · {p} + {w}k ≤ {W}.", "{w}k ≤ {=W-2*p}.", "k ≤ {=W-2*p}/{w}; at most {x} boxes."],
          ["Für k Kisten: 2 · {p} + {w}k ≤ {W}.", "{w}k ≤ {=W-2*p}.", "k ≤ {=W-2*p}/{w}; höchstens {x} Kisten."])),
      K({ k: { min: 2, max: 6 }, j: { min: 1, max: 4 }, m: { min: 50, max: 80 }, y: { min: 60, max: 100 }, T: "(m * k + y * j) / (k + j)", x: "y", d1: "T", d2: "y - 1", d3: "y + 1", d4: "2 * T - m" }, ["y > m + j", "(m * k + y * j) % (k + j) == 0"],
        T("Bir öğrencinin ilk {k} sınavının ortalaması {m}. Toplam {=k+j} sınavın ortalamasının en az {T} olması için son {j} sınavın ortalaması en az kaç olmalıdır?",
          "A student's first {k} exams average {m}. What must the last {j} exams average at least, so that all {=k+j} exams average at least {T}?",
          "Die ersten {k} Prüfungen einer Schülerin haben den Mittelwert {m}. Welchen Mittelwert müssen die letzten {j} mindestens haben, damit alle {=k+j} mindestens {T} ergeben?"),
        S(["Son sınavların ortalaması s olsun: ({m} · {k} + {j}s) / {=k+j} ≥ {T}.", "{=m*k} + {j}s ≥ {=T*(k+j)}.", "s ≥ {=T*(k+j)-m*k} / {j} = {x}."],
          ["Let s be the mean of the last exams: ({m} · {k} + {j}s) / {=k+j} ≥ {T}.", "{=m*k} + {j}s ≥ {=T*(k+j)}.", "s ≥ {=T*(k+j)-m*k} / {j} = {x}."],
          ["Sei s der Mittelwert der letzten Prüfungen: ({m} · {k} + {j}s) / {=k+j} ≥ {T}.", "{=m*k} + {j}s ≥ {=T*(k+j)}.", "s ≥ {=T*(k+j)-m*k} / {j} = {x}."])),
      K({ a: { min: 2, max: 10 }, T: { min: 20, max: 35 }, x: "floor(a * (40 - T) / (T - 10))", d1: "floor(a * (40 - T) / (T - 10)) + 1", d2: "a", d3: "floor(a * (40 - T) / 30)", d4: "floor(a * (40 - T) / (T - 10)) + 2" }, ["floor(a * (40 - T) / (T - 10)) >= 1"],
        T("40 °C sıcaklıktaki {a} L su ile 10 °C sıcaklıktaki y L su karıştırılıyor. Karışımın sıcaklığı en az {T} °C olacaksa y tam sayısı en çok kaç olabilir?",
          "{a} L of water at 40 °C is mixed with y L of water at 10 °C. If the mixture must be at least {T} °C, what is the largest integer y?",
          "{a} L Wasser mit 40 °C werden mit y L Wasser mit 10 °C gemischt. Muss die Mischung mindestens {T} °C haben, wie groß ist die größte ganze Zahl y?"),
        S(["Karışımın sıcaklığı (40 · {a} + 10y) / ({a} + y) olur.", "40 · {a} + 10y ≥ {T}({a} + y) ⇒ {=40*a-T*a} ≥ {=T-10}y.", "y ≤ {=a*(40-T)}/{=T-10}; en çok {x} L."],
          ["The mixture temperature is (40 · {a} + 10y) / ({a} + y).", "40 · {a} + 10y ≥ {T}({a} + y) ⇒ {=40*a-T*a} ≥ {=T-10}y.", "y ≤ {=a*(40-T)}/{=T-10}; at most {x} L."],
          ["Die Mischtemperatur ist (40 · {a} + 10y) / ({a} + y).", "40 · {a} + 10y ≥ {T}({a} + y) ⇒ {=40*a-T*a} ≥ {=T-10}y.", "y ≤ {=a*(40-T)}/{=T-10}; höchstens {x} L."])),
      K({ s: { min: 20, max: 60 }, g: { min: 10, max: 40 }, t: "s + g", n: { min: 50, max: 200 }, u: { min: 5, max: 150 }, G: "s * u + t * (n - u)", x: "u", d1: "n - u", d2: "floor(G / t)", d3: "u + 1", d4: "u + g" }, ["u < n"],
        T("Bir konserde öğrenci bileti {s} TL, tam bilet {t} TL. Toplam {n} bilet satılıp {G} TL gelir elde edildiyse kaç öğrenci bileti satılmıştır?",
          "At a concert a student ticket costs {s} TL and a full ticket {t} TL. If {n} tickets brought in {G} TL, how many student tickets were sold?",
          "Bei einem Konzert kostet eine Schülerkarte {s} TL und eine Vollkarte {t} TL. Wenn {n} Karten {G} TL einbrachten, wie viele Schülerkarten wurden verkauft?"),
        S(["Öğrenci bileti sayısı ö olsun: {s}ö + {t}({n} − ö) = {G}.", "{=t*n} − {g}ö = {G}.", "ö = {=t*n-G} / {g} = {x}."],
          ["Let ö be the number of student tickets: {s}ö + {t}({n} − ö) = {G}.", "{=t*n} − {g}ö = {G}.", "ö = {=t*n-G} / {g} = {x}."],
          ["Sei ö die Zahl der Schülerkarten: {s}ö + {t}({n} − ö) = {G}.", "{=t*n} − {g}ö = {G}.", "ö = {=t*n-G} / {g} = {x}."])),
    ],
  });

  // ---------- 2) Denklem kurma ----------
  add({
    id: "mat-9-denklem-kurma-zor", topic: "mat-problemler", level: 3,
    ...K({ R: { min: 2, max: 30 }, C: { min: 2, max: 30 }, H: "R + C", Lg: "4 * R + 2 * C", x: "R", d1: "C", d2: "R + C", d3: "R + 1", d4: "floor(Lg / 4)" }, ["R != C"],
      T("Bir çiftlikteki tavuk ve tavşanların baş sayısı {H} ve ayak sayısı {Lg} olarak sayılıyor. Çiftlikte kaç tavşan vardır?",
        "On a farm the hens and rabbits have {H} heads and {Lg} legs in all. How many rabbits are there?",
        "Auf einem Hof haben die Hühner und Kaninchen zusammen {H} Köpfe und {Lg} Beine. Wie viele Kaninchen gibt es?"),
      S(["Hepsi tavuk olsaydı 2 · {H} = {=2*H} ayak olurdu.", "Fazladan {=Lg-2*H} ayak tavşanlardan gelir; her tavşan 2 ayak fazla getirir.", "Tavşan sayısı {=Lg-2*H} / 2 = {x}."],
        ["If all were hens there would be 2 · {H} = {=2*H} legs.", "The extra {=Lg-2*H} legs come from rabbits, 2 extra each.", "Rabbits {=Lg-2*H} / 2 = {x}."],
        ["Wären alle Hühner, gäbe es 2 · {H} = {=2*H} Beine.", "Die zusätzlichen {=Lg-2*H} Beine stammen von Kaninchen, je 2.", "Kaninchen {=Lg-2*H} / 2 = {x}."])),
    // Kurgular: baş ve ayak sayısından tavşan, madeni paralardan 5 TL sayısı, kenarları ilişkili dikdörtgenin alanı, eksi puanlı sınavda doğru sayısı, dengedeki terazide kutunun kütlesi
    scenarios: [
      {},
      K({ fv: { min: 2, max: 40 }, o: { min: 1, max: 40 }, n: "fv + o", T: "5 * fv + o", x: "fv", d1: "o", d2: "floor(T / 5)", d3: "n - 1", d4: "fv + 1" }, ["fv != o"],
        T("Bir kumbarada yalnız 1 TL ve 5 TL değerinde madeni paralar var. {n} madeni paranın toplam değeri {T} TL ise kumbarada kaç tane 5 TL vardır?",
          "A money box holds only 1 TL and 5 TL coins. If {n} coins are worth {T} TL in all, how many 5 TL coins are there?",
          "Eine Spardose enthält nur 1-TL- und 5-TL-Münzen. Wenn {n} Münzen zusammen {T} TL wert sind, wie viele 5-TL-Münzen sind es?"),
        S(["5 TL sayısı b olsun: 5b + ({n} − b) = {T}.", "4b = {=T-n}.", "b = {x}."],
          ["Let b be the number of 5 TL coins: 5b + ({n} − b) = {T}.", "4b = {=T-n}.", "b = {x}."],
          ["Sei b die Zahl der 5-TL-Münzen: 5b + ({n} − b) = {T}.", "4b = {=T-n}.", "b = {x}."])),
      K({ w: { min: 2, max: 12 }, c: { min: 1, max: 9 }, P: "6 * w + 2 * c", x: "w * (2 * w + c)", d1: "3 * w + c", d2: "2 * w * w", d3: "w * (w + c)", d4: "w * (2 * w + c) + w" }, [],
        T("Şekildeki dikdörtgenin uzun kenarı, kısa kenarının 2 katından {c} birim fazladır. Çevresi {P} birim ise alanı kaç birim karedir?",
          "The long side of the rectangle in the figure is {c} units more than twice its short side. If the perimeter is {P} units, what is the area?",
          "Die lange Seite des Rechtecks ist {c} Einheiten länger als das Doppelte der kurzen Seite. Der Umfang ist {P} Einheiten. Wie groß ist die Fläche?"),
        S(["Kısa kenar w ise 2(w + 2w + {c}) = {P}.", "6w + {=2*c} = {P} ⇒ w = {w}.", "Alan {w} · {=2*w+c} = {x}."],
          ["With short side w: 2(w + 2w + {c}) = {P}.", "6w + {=2*c} = {P} ⇒ w = {w}.", "Area {w} · {=2*w+c} = {x}."],
          ["Mit kurzer Seite w: 2(w + 2w + {c}) = {P}.", "6w + {=2*c} = {P} ⇒ w = {w}.", "Fläche {w} · {=2*w+c} = {x}."])),
      K({ n: { min: 10, max: 40 }, cr: { min: 3, max: 40 }, S: "5 * cr - n", x: "cr", d1: "n - cr", d2: "floor(S / 4)", d3: "cr + 1", d4: "cr - 1" }, ["cr < n", "5 * cr - n >= 1"],
        T("{n} soruluk bir sınavda her doğru yanıt 4 puan kazandırıyor, her yanlış yanıt 1 puan götürüyor. Bütün soruları yanıtlayan bir öğrenci {S} puan aldıysa kaç doğru yanıtı vardır?",
          "In a {n}-question test each correct answer earns 4 points and each wrong answer loses 1 point. A student answered every question and scored {S}. How many answers were correct?",
          "In einem Test mit {n} Fragen bringt jede richtige Antwort 4 Punkte, jede falsche kostet 1 Punkt. Eine Schülerin beantwortete alle Fragen und erhielt {S} Punkte. Wie viele Antworten waren richtig?"),
        S(["Doğru sayısı d olsun: 4d − ({n} − d) = {S}.", "5d = {=S+n}.", "d = {x}."],
          ["Let d be the number of correct answers: 4d − ({n} − d) = {S}.", "5d = {=S+n}.", "d = {x}."],
          ["Sei d die Zahl der richtigen Antworten: 4d − ({n} − d) = {S}.", "5d = {=S+n}.", "d = {x}."])),
      K({ a: { min: 3, max: 8 }, b: { min: 1, max: 7 }, y: { min: 2, max: 9 }, m: { min: 1, max: 10 }, nn: "m + (a - b) * y", x: "y", d1: "nn - m", d2: "y + 1", d3: "2 * y", d4: "nn - m - y" }, ["b < a", "nn - m - y != y"],
        T("Şekildeki terazi dengededir ve kutular özdeştir. Bir kutu kaç kg'dir?",
          "The scale in the figure balances and the boxes are identical. How many kg does one box weigh?",
          "Die Waage der Abbildung ist im Gleichgewicht, die Kisten sind gleich. Wie viele kg wiegt eine Kiste?"),
        S(["Bir kutu k kg olsun: {a}k + {m} = {b}k + {nn}.", "{=a-b}k = {=nn-m}.", "k = {x} kg."],
          ["Let one box be k kg: {a}k + {m} = {b}k + {nn}.", "{=a-b}k = {=nn-m}.", "k = {x} kg."],
          ["Eine Kiste wiege k kg: {a}k + {m} = {b}k + {nn}.", "{=a-b}k = {=nn-m}.", "k = {x} kg."])),
    ],
  });

  // ---------- 3) Doğrusal örüntüler ----------
  add({
    id: "mat-9-oruntu-zor", topic: "mat-problemler", level: 3,
    ...K({ n: { min: 5, max: 40 }, S: "5 * n + 1", x: "n", d1: "floor(S / 6)", d2: "n + 1", d3: "n - 1", d4: "S - n" }, [],
      T("Altıgenler şekildeki gibi yan yana dizilip çubuklarla yapılıyor. {S} çubuğun hepsi kullanılırsa kaç altıgenlik bir sıra elde edilir?",
        "Hexagons are placed side by side and built from sticks, as in the table. If all {S} sticks are used, how many hexagons are in the row?",
        "Sechsecke werden wie in der Tabelle nebeneinander aus Hölzern gelegt. Werden alle {S} Hölzer verwendet, wie viele Sechsecke hat die Reihe?"),
      S(["İlk altıgen 6 çubuk, sonraki her altıgen 5 çubuk ister: n altıgen 5n + 1 çubuk.", "5n + 1 = {S}.", "n = {x}."],
        ["The first hexagon needs 6 sticks, each further one 5: n hexagons need 5n + 1.", "5n + 1 = {S}.", "n = {x}."],
        ["Das erste Sechseck braucht 6 Hölzer, jedes weitere 5: n Sechsecke brauchen 5n + 1.", "5n + 1 = {S}.", "n = {x}."])),
    // Kurgular: altıgen sırasında çubuk sayısından altıgen sayısı, kare örüntüsünde istenen sayının adımı, uç uca masalarda gereken en az masa, iki örüntünün eşitlendiği adım, halkalardan zincir uzunluğu
    scenarios: [
      {},
      K({ c: { min: 1, max: 5 }, m: { min: 2, max: 6 }, k: { min: 6, max: 30 }, Q: "c + m * k", x: "k", d1: "k + 1", d2: "k - 1", d3: "floor(Q / m)", d4: "Q - c" }, ["floor(Q / m) != k"],
        T("Tablodaki kare örüntüsü aynı biçimde sürüyor. Kaçıncı adımda {Q} kare kullanılır?",
          "The square pattern in the table continues in the same way. At which step are {Q} squares used?",
          "Das Quadratmuster der Tabelle geht ebenso weiter. In welchem Schritt werden {Q} Quadrate verwendet?"),
        S(["Her adımda {m} kare eklenir; n. adımda {m}n + {c} kare vardır.", "{m}n + {c} = {Q}.", "n = {x}."],
          ["Each step adds {m} squares; step n has {m}n + {c} squares.", "{m}n + {c} = {Q}.", "n = {x}."],
          ["Jeder Schritt fügt {m} Quadrate hinzu; Schritt n hat {m}n + {c} Quadrate.", "{m}n + {c} = {Q}.", "n = {x}."])),
      K({ P: { min: 20, max: 100 }, x: "ceil((P - 2) / 2)", d1: "ceil(P / 4)", d2: "ceil((P - 2) / 2) + 1", d3: "ceil((P - 2) / 2) - 1", d4: "ceil((P - 2) / 2) + 2" }, [],
        T("Masalar uç uca eklendiğinde oturabilecek kişi sayısı tabloda verilmiştir. {P} kişinin oturabilmesi için en az kaç masa gerekir?",
          "The table shows how many people can sit when tables are joined end to end. At least how many tables are needed to seat {P} people?",
          "Die Tabelle zeigt, wie viele Personen an aneinandergereihten Tischen sitzen können. Wie viele Tische braucht man mindestens für {P} Personen?"),
        S(["n masada 2n + 2 kişi oturur.", "2n + 2 ≥ {P} ⇒ n ≥ ({P} − 2) / 2.", "En az {x} masa gerekir."],
          ["n tables seat 2n + 2 people.", "2n + 2 ≥ {P} ⇒ n ≥ ({P} − 2) / 2.", "At least {x} tables are needed."],
          ["An n Tischen sitzen 2n + 2 Personen.", "2n + 2 ≥ {P} ⇒ n ≥ ({P} − 2) / 2.", "Man braucht mindestens {x} Tische."])),
      K({ m2: { min: 2, max: 4 }, dm: { min: 1, max: 4 }, m1: "m2 + dm", c1: { min: 1, max: 5 }, nE: { min: 4, max: 15 }, c2: "c1 + dm * nE", x: "nE", d1: "nE + 1", d2: "nE - 1", d3: "m1 * nE + c1", d4: "c2 - c1" }, [],
        T("Tablodaki A ve B örüntüleri aynı biçimde sürüyor. Kaçıncı adımda iki örüntüdeki sayılar eşit olur?",
          "Patterns A and B in the table continue in the same way. At which step are the two numbers equal?",
          "Die Muster A und B der Tabelle gehen ebenso weiter. In welchem Schritt sind beide Zahlen gleich?"),
        S(["A: {m1}n + {c1}, B: {m2}n + {c2}.", "{m1}n + {c1} = {m2}n + {c2} ⇒ {dm}n = {=c2-c1}.", "n = {x}."],
          ["A: {m1}n + {c1}, B: {m2}n + {c2}.", "{m1}n + {c1} = {m2}n + {c2} ⇒ {dm}n = {=c2-c1}.", "n = {x}."],
          ["A: {m1}n + {c1}, B: {m2}n + {c2}.", "{m1}n + {c1} = {m2}n + {c2} ⇒ {dm}n = {=c2-c1}.", "n = {x}."])),
      K({ D: { min: 20, max: 40 }, t: { min: 2, max: 5 }, n: { min: 5, max: 30 }, x: "n * (D - 2 * t) + 2 * t", d1: "n * D", d2: "n * (D - t)", d3: "n * (D - 2 * t)", d4: "n * (D - 2 * t) + 2 * t + D" }, [],
        T("Zincir, dış çapı {D} mm ve kalınlığı {t} mm olan özdeş halkaların birbirine geçirilmesiyle yapılıyor (şekil). {n} halkalı gergin zincirin uzunluğu kaç mm olur?",
          "A chain is made by linking identical rings of outer diameter {D} mm and thickness {t} mm (figure). How long is a taut chain of {n} rings, in mm?",
          "Eine Kette besteht aus ineinandergehängten gleichen Ringen mit {D} mm Außendurchmesser und {t} mm Dicke (Abbildung). Wie lang ist eine gespannte Kette aus {n} Ringen in mm?"),
        S(["İlk halka {D} mm; sonraki her halka {D} − 2 · {t} = {=D-2*t} mm ekler.", "Uzunluk {D} + ({n} − 1) · {=D-2*t}.", "Uzunluk {x} mm."],
          ["The first ring gives {D} mm; each further ring adds {D} − 2 · {t} = {=D-2*t} mm.", "Length {D} + ({n} − 1) · {=D-2*t}.", "Length {x} mm."],
          ["Der erste Ring ergibt {D} mm; jeder weitere fügt {D} − 2 · {t} = {=D-2*t} mm hinzu.", "Länge {D} + ({n} − 1) · {=D-2*t}.", "Länge {x} mm."])),
    ],
  });
})();
