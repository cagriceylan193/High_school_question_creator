// MATEMATİK · 11. sınıf (Maarif MAT.11.2 dışbükey ve düzgün çokgenler, çokgen problemleri; MAT.11.1 iki nicel değişken
// ve eğilim doğrusu; MAT.11.3.3-6 logaritma): düzgün çokgenlerle düzlem döşeme ve iç-dış açı ilişkileri, eğilim
// doğrusuna göre gerçek değerin sapması, logaritma değerinin hangi ardışık tam sayılar arasında olduğu (şekilli).
// Kalıplar 11. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-doseme-sapma-log.js açıları çokgen köşelerini koordinatla kurup
// ölçerek, sapmaları doğrunun denklemini noktalarda hesaplayarak, logaritma aralıklarını üs alarak tarayıp bulur.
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

  // O köşesinde birleşen düzgün çokgenler: ns = kenar sayıları; boşluk "?" ile gösterilir.
  const kose = (f, ns, o) => {
    const s = f.svg(310, 240), cx = 155, cy = 120, a = Math.min(46, ...ns.map((n) => 300 / n));
    let th = 90;
    ns.forEach((n) => {
      const ic = 180 - 360 / n; const P = [[0, 0]]; let h = th, p = [0, 0];
      for (let i = 0; i < n - 1; i++) { p = [p[0] + a * Math.cos((h * Math.PI) / 180), p[1] + a * Math.sin((h * Math.PI) / 180)]; P.push(p); h += 360 / n; }
      const Q = P.map(([x, y]) => [cx + x, cy - y]); s.add(f.poly(Q, "liq"), f.poly(Q, "thin"));
      th += ic;
    });
    const kalan = 450 - th;
    if (kalan > 1 && o && o.bosluk) { const orta = ((th + kalan / 2) * Math.PI) / 180; s.add(f.text(cx + 30 * Math.cos(orta), cy - 30 * Math.sin(orta) + 4, o.bosluk, { size: 13, cls: "b", halo: true })); }
    s.add(f.dot(cx, cy, 3));
    (o && o.not ? [o.not] : []).forEach((t) => s.add(f.text(155, 232, t, { size: 11, cls: "mut" })));
    return s;
  };
  const tekCokgen = (f, n, et) => {
    const s = f.svg(310, 200), cx = 140, cy = 104, R = 70, P = [];
    for (let i = 0; i < n; i++) { const t = ((90 + 180 / n + (360 * i) / n) * Math.PI) / 180; P.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); }
    s.add(f.poly(P, "liq"));
    const [A, B] = [P[0], P[1]], d = [A[0] - B[0], A[1] - B[1]], L0 = Math.hypot(...d);
    s.add(f.line(A[0], A[1], A[0] + (d[0] / L0) * 50, A[1] + (d[1] / L0) * 50, "dash"));
    et.forEach(([t, dx, dy]) => s.add(f.text(A[0] + dx, A[1] + dy, t, { size: 12, cls: "b", halo: true })));
    return s;
  };
  const SEKIL = {
    "mat-11-cokgen-doseme": [
      (v, f) => kose(f, Array(v.p).fill(v.n), { bosluk: "?" }),
      (v, f) => kose(f, [v.A, v.B], { bosluk: "?" }),
      (v, f) => kose(f, [v.A, v.B, v.C], { bosluk: "?" }),
      (v, f) => tekCokgen(f, 8, [["β", 14, 10], ["α", -2, -18]]),
      (v, f) => tekCokgen(f, 6, [["β", 14, 10], ["α", -2, -18]]),
    ],
    "mat-11-artik-sapma": [
      (v, f) => grafik(f, [[(x) => v.m * x + v.b, 0, 10]], { x: [-0.5, 10.5], y: [-1, v.m * 10 + v.b + 6], nokta: [[v.x0, v.y0, "(" + v.x0 + ", " + v.y0 + ")"]], tik: true }),
      (v, f) => grafik(f, [[(x) => v.m * x + v.b, 0, 10]], { x: [-0.5, 10.5], y: [-1, v.m * 10 + v.b + 6], nokta: [[v.x0, v.y0, "(" + v.x0 + ", " + v.y0 + ")"]], tik: true }),
      (v, f) => grafik(f, [[(x) => v.m * x + v.b, 0, 10]], { x: [-0.5, 10.5], y: [-1, v.m * 10 + v.b + 6], nokta: [[v.x1, v.m * v.x1 + v.b + v.r1, "A"], [v.x2, v.m * v.x2 + v.b - v.r2, "B"], [v.x3, v.m * v.x3 + v.b + v.r3, "C"]], tik: true }),
      (v, f) => grafik(f, [[(x) => v.m * x + v.b, 0, 10]], { x: [-0.5, 10.5], y: [-1, v.m * 10 + v.b + 6], nokta: [[v.x0, v.m * v.x0 + v.b, L(f, "tahmin, x = ", "prediction, x = ", "Vorhersage, x = ") + v.x0]], tik: true }),
      (v, f) => tablo(f, [["x", String(v.x1), String(v.x2), String(v.x3)], [L(f, "gerçek y", "actual y", "echtes y"), String(v.m * v.x1 + v.b + v.r1), String(v.m * v.x2 + v.b + v.r2), String(v.m * v.x3 + v.b + v.r3)]]),
    ],
    "mat-11-log-aralik": [
      (v, f) => kutu(f, ["log₂ " + v.N, L(f, "hangi iki ardışık tam sayı arasında?", "between which consecutive integers?", "zwischen welchen ganzen Zahlen?")], {}),
      (v, f) => kutu(f, ["log₃ " + v.N, "k < log₃ " + v.N + " < k + 1"], {}),
      (v, f) => kutu(f, ["log₂ n < " + v.k, L(f, "n pozitif tam sayı", "n a positive integer", "n positive ganze Zahl")], {}),
      (v, f) => kutu(f, [v.a + " < log₂ x ≤ " + v.b, L(f, "x tam sayı", "x an integer", "x ganze Zahl")], {}),
      (v, f) => kutu(f, ["5ˣ = " + v.N, "k < x < k + 1"], {}),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Düzgün çokgenlerle döşeme ----------
  const IC = (n) => "(180 - 360 / " + n + ")";
  add({
    id: "mat-11-cokgen-doseme", topic: "mat-geometri", level: 2,
    ...K({ j: { min: 1, max: 8 }, n: "pick(j, 3, 4, 5, 6, 8, 9, 10, 12)", p: { min: 1, max: 5 }, x: "360 - p * " + IC("n"), d1: IC("n"), d2: "p * " + IC("n"), d3: "x + 10", d4: "360 / n" }, ["x > 0", "x < 360"],
      T("Bir zemin döşenirken bir köşe noktasının çevresine {p} tane düzgün {n}-gen yerleştiriliyor (şekil). Köşe çevresinde kalan boşluğun açısı kaç derecedir?",
        "While tiling a floor, {p} regular {n}-gons are placed around one vertex (figure). How many degrees is the gap left around the vertex?",
        "Beim Fliesenlegen werden {p} regelmäßige {n}-Ecke um einen Eckpunkt gelegt (Abbildung). Wie viele Grad hat die verbleibende Lücke?"),
      S(["Düzgün {n}-genin bir iç açısı 180° − 360°/{n} = {=180-360/n}°.", "{p} tanesi {=p*(180-360/n)}° kaplar.", "Boşluk 360° − {=p*(180-360/n)}° = {x}°."],
        ["One interior angle of a regular {n}-gon is 180° − 360°/{n} = {=180-360/n}°.", "{p} of them cover {=p*(180-360/n)}°.", "Gap 360° − {=p*(180-360/n)}° = {x}°."],
        ["Ein Innenwinkel des regelmäßigen {n}-Ecks ist 180° − 360°/{n} = {=180-360/n}°.", "{p} davon bedecken {=p*(180-360/n)}°.", "Lücke 360° − {=p*(180-360/n)}° = {x}°."]), { unit: "°" }),
    // Kurgular: köşedeki boşluk, iki çokgenin bıraktığı boşluğu kapatan çokgen, üç çokgenli köşe, iç açısı dış açının katı olan çokgen, iç ve dış açı farkından kenar sayısı
    scenarios: [
      {},
      K({ j: { min: 1, max: 10 }, A: "pick(j, 12, 8, 6, 12, 5, 3, 18, 24, 20, 15)", B: "pick(j, 12, 8, 4, 4, 5, 12, 9, 8, 5, 10)", x: "pick(j, 3, 4, 12, 6, 10, 12, 3, 3, 4, 3)", d1: "x + 2", d2: "A + B - x", d3: "2 * x", d4: "x + 1" }, ["d2 > 0"],
        T("Düzlemi boşluksuz döşeyen bir desende bir köşede bir düzgün {A}-gen, bir düzgün {B}-gen ve bir düzgün çokgen daha buluşuyor (şekil). Bu üçüncü düzgün çokgen kaç kenarlıdır?",
          "In a pattern that tiles the plane without gaps, a regular {A}-gon, a regular {B}-gon and one more regular polygon meet at a vertex (figure). How many sides does the third polygon have?",
          "In einem lückenlosen Parkett treffen an einer Ecke ein regelmäßiges {A}-Eck, ein regelmäßiges {B}-Eck und ein weiteres regelmäßiges Vieleck zusammen (Abbildung). Wie viele Ecken hat das dritte?"),
        S(["İç açılar {=180-360/A}° ve {=180-360/B}°; kalan boşluk 360° − ({=360-360/A-360/B}°) = {=360/A+360/B}°.", "Üçüncü çokgenin iç açısı {=360/A+360/B}° olmalı; dış açısı 180° − {=360/A+360/B}° = {=180-360/A-360/B}°.", "Kenar sayısı 360° / {=180-360/A-360/B}° = {x}."],
          ["Interior angles {=180-360/A}° and {=180-360/B}°; the gap is {=360/A+360/B}°.", "The third polygon's interior angle is {=360/A+360/B}°, so its exterior angle is {=180-360/A-360/B}°.", "Number of sides 360° / {=180-360/A-360/B}° = {x}."],
          ["Innenwinkel {=180-360/A}° und {=180-360/B}°; die Lücke beträgt {=360/A+360/B}°.", "Der Innenwinkel des dritten ist {=360/A+360/B}°, sein Außenwinkel {=180-360/A-360/B}°.", "Eckenzahl 360° / {=180-360/A-360/B}° = {x}."])),
      K({ j: { min: 1, max: 6 }, A: "pick(j, 3, 3, 4, 3, 3, 3)", B: "pick(j, 4, 12, 3, 6, 3, 3)", C: "pick(j, 4, 4, 6, 3, 4, 6)", x: "pick(j, 6, 3, 4, 6, 12, 6)", d1: "x + 2", d2: "x + 1", d3: "2 * x", d4: "x + 3" }, [],
        T("Bir parke deseninde bir köşe noktasında sırasıyla düzgün {A}-gen, düzgün {B}-gen ve düzgün {C}-gen yan yana duruyor; kalan açıyı tek bir düzgün çokgen tam olarak kapatıyor (şekil). Bu çokgenin kenar sayısı kaçtır?",
          "In a parquet pattern a regular {A}-gon, a regular {B}-gon and a regular {C}-gon sit side by side at a vertex; one more regular polygon fills the remaining angle exactly (figure). How many sides does it have?",
          "In einem Parkettmuster liegen an einer Ecke ein regelmäßiges {A}-Eck, ein {B}-Eck und ein {C}-Eck nebeneinander; ein weiteres regelmäßiges Vieleck füllt den Restwinkel genau (Abbildung). Wie viele Ecken hat es?"),
        S(["Üç iç açının toplamı {=540-360/A-360/B-360/C}°.", "Kalan açı 360° − {=540-360/A-360/B-360/C}° = {=360/A+360/B+360/C-180}°; bu, aranan çokgenin iç açısıdır.", "Dış açı {=360-360/A-360/B-360/C}° ⇒ kenar sayısı {x}."],
          ["The three interior angles add up to {=540-360/A-360/B-360/C}°.", "The remaining angle is {=360/A+360/B+360/C-180}°, the interior angle of the missing polygon.", "Exterior angle {=360-360/A-360/B-360/C}° ⇒ {x} sides."],
          ["Die drei Innenwinkel ergeben {=540-360/A-360/B-360/C}°.", "Der Restwinkel {=360/A+360/B+360/C-180}° ist der Innenwinkel des gesuchten Vielecks.", "Außenwinkel {=360-360/A-360/B-360/C}° ⇒ {x} Ecken."])),
      K({ k: { min: 1, max: 9 }, x: "2 * (k + 1)", d1: "k + 1", d2: "2 * k", d3: "x + 2", d4: "180 / (k + 1)" }, ["d4 % 1 == 0"],
        T("Düzgün bir çokgende bir iç açı (α), bir dış açının (β) {k} katıdır (şekil). Bu çokgen kaç kenarlıdır?",
          "In a regular polygon an interior angle (α) is {k} times an exterior angle (β) (figure). How many sides does it have?",
          "In einem regelmäßigen Vieleck ist ein Innenwinkel (α) {k}-mal so groß wie ein Außenwinkel (β) (Abbildung). Wie viele Ecken hat es?"),
        S(["α + β = 180° ve α = {k}β ⇒ {=k+1}β = 180°.", "β = {=180/(k+1)}°.", "Kenar sayısı 360° / {=180/(k+1)}° = {x}."],
          ["α + β = 180° and α = {k}β ⇒ {=k+1}β = 180°.", "β = {=180/(k+1)}°.", "Sides 360° / {=180/(k+1)}° = {x}."],
          ["α + β = 180° und α = {k}β ⇒ {=k+1}β = 180°.", "β = {=180/(k+1)}°.", "Ecken 360° / {=180/(k+1)}° = {x}."])),
      K({ j: { min: 1, max: 10 }, n: "pick(j, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24)", a: "180 - 720 / n", x: "n", d1: "n + 2", d2: "n - 1", d3: "2 * n", d4: "360 / n" }, ["a > 0", "d4 != x"],
        T("Düzgün bir çokgende bir iç açı (α), bir dış açıdan (β) {a}° büyüktür (şekil). Bu çokgen kaç kenarlıdır?",
          "In a regular polygon an interior angle (α) is {a}° larger than an exterior angle (β) (figure). How many sides does it have?",
          "In einem regelmäßigen Vieleck ist ein Innenwinkel (α) um {a}° größer als ein Außenwinkel (β) (Abbildung). Wie viele Ecken hat es?"),
        S(["α + β = 180° ve α − β = {a}°.", "Taraf tarafa çıkarılırsa 2β = {=180-a}° ⇒ β = {=(180-a)/2}°.", "Kenar sayısı 360° / {=(180-a)/2}° = {x}."],
          ["α + β = 180° and α − β = {a}°.", "Subtracting gives 2β = {=180-a}° ⇒ β = {=(180-a)/2}°.", "Sides 360° / {=(180-a)/2}° = {x}."],
          ["α + β = 180° und α − β = {a}°.", "Subtraktion ergibt 2β = {=180-a}° ⇒ β = {=(180-a)/2}°.", "Ecken 360° / {=(180-a)/2}° = {x}."])),
    ],
  });

  // ---------- 2) Eğilim doğrusuna göre sapma ----------
  add({
    id: "mat-11-artik-sapma", topic: "mat-veri", level: 2,
    ...K({ m: { min: 1, max: 4 }, b: { min: 1, max: 8 }, x0: { min: 2, max: 9 }, r: { min: 1, max: 6 }, y0: "m * x0 + b + r", x: "r", d1: "y0", d2: "m * x0 + b", d3: "r + m", d4: "r + 2" }, ["d3 != d4"],
      T("Bir sınıfta çalışma süresi (x, saat) ile sınav puanı (y, onlu puan) arasındaki ilişki için eğilim doğrusu y = {if:m == 1||{m}}x + {b} olarak çizilmiştir. Şekildeki ({x0}, {y0}) noktasıyla gösterilen öğrencinin gerçek değeri, doğrunun tahmininden kaç birim fazladır?",
        "For study time (x, hours) and test score (y, tens of points) in a class, the trend line y = {if:m == 1||{m}}x + {b} has been drawn. By how many units does the student at ({x0}, {y0}) exceed the line's prediction?",
        "Für Lernzeit (x, Stunden) und Testergebnis (y, Zehnerpunkte) wurde die Trendlinie y = {if:m == 1||{m}}x + {b} gezeichnet. Um wie viele Einheiten liegt die Schülerin oder der Schüler bei ({x0}, {y0}) über der Vorhersage?"),
      S(["Tahmin: y = {m} · {x0} + {b} = {=m*x0+b}.", "Gerçek değer {y0}.", "Fark {y0} − {=m*x0+b} = {x}."],
        ["Prediction: y = {m} · {x0} + {b} = {=m*x0+b}.", "Actual value {y0}.", "Difference {y0} − {=m*x0+b} = {x}."],
        ["Vorhersage: y = {m} · {x0} + {b} = {=m*x0+b}.", "Tatsächlicher Wert {y0}.", "Differenz {y0} − {=m*x0+b} = {x}."])),
    // Kurgular: doğrunun üstündeki noktanın sapması, altındaki noktanın sapması, üç noktadan en uzak sapan, sapması bilinen noktanın gerçek değeri, sapmaların toplamı
    scenarios: [
      {},
      K({ m: { min: 1, max: 4 }, b: { min: 6, max: 12 }, x0: { min: 2, max: 9 }, r: { min: 1, max: 5 }, y0: "m * x0 + b - r", x: "r", d1: "m * x0 + b", d2: "y0", d3: "r + 1", d4: "r + b" }, [],
        T("Bir şehirde günlük sıcaklık (x, °C) ile satılan dondurma sayısı (y, yüz adet) arasındaki ilişkinin eğilim doğrusu y = {if:m == 1||{m}}x + {b} olarak alınıyor. Şekildeki ({x0}, {y0}) gününde satış, doğrunun tahmininden kaç birim azdır?",
          "For daily temperature (x, °C) and ice creams sold (y, hundreds) in a city, the trend line is y = {if:m == 1||{m}}x + {b}. On the day ({x0}, {y0}), by how many units were sales below the prediction?",
          "Für Tagestemperatur (x, °C) und verkaufte Eis (y, Hunderter) gilt die Trendlinie y = {if:m == 1||{m}}x + {b}. Um wie viele Einheiten lag der Verkauf am Tag ({x0}, {y0}) unter der Vorhersage?"),
        S(["Tahmin {m} · {x0} + {b} = {=m*x0+b}.", "Gerçek değer {y0}, nokta doğrunun altındadır.", "Fark {=m*x0+b} − {y0} = {x}."],
          ["Prediction {m} · {x0} + {b} = {=m*x0+b}.", "Actual {y0}; the point lies below the line.", "Difference {=m*x0+b} − {y0} = {x}."],
          ["Vorhersage {m} · {x0} + {b} = {=m*x0+b}.", "Tatsächlich {y0}; der Punkt liegt unter der Linie.", "Differenz {=m*x0+b} − {y0} = {x}."])),
      K({ m: { min: 1, max: 3 }, b: { min: 6, max: 10 }, x1: { min: 1, max: 3 }, x2: { min: 4, max: 6 }, x3: { min: 7, max: 9 }, r1: { min: 1, max: 5 }, r2: { min: 1, max: 5 }, r3: { min: 1, max: 5 }, x: "max(r1, max(r2, r3))", d1: "min(r1, min(r2, r3))", d2: "r1 + r2 + r3", d3: "x + 1", d4: "x + 2" }, ["r1 != r2", "r2 != r3", "r1 != r3", "d1 != x - 1"],
        T("Eğilim doğrusu y = {if:m == 1||{m}}x + {b} olan bir serpme diyagramında A({x1}, {=m*x1+b+r1}), B({x2}, {=m*x2+b-r2}) ve C({x3}, {=m*x3+b+r3}) noktaları işaretlenmiştir (şekil). Bu noktalardan doğrunun tahmininden en çok sapanın sapma miktarı kaçtır?",
          "A scatter plot with trend line y = {if:m == 1||{m}}x + {b} shows A({x1}, {=m*x1+b+r1}), B({x2}, {=m*x2+b-r2}) and C({x3}, {=m*x3+b+r3}) (figure). What is the largest deviation from the line's prediction among them?",
          "Ein Streudiagramm mit Trendlinie y = {if:m == 1||{m}}x + {b} zeigt A({x1}, {=m*x1+b+r1}), B({x2}, {=m*x2+b-r2}) und C({x3}, {=m*x3+b+r3}) (Abbildung). Wie groß ist die größte Abweichung von der Vorhersage?"),
        S(["Tahminler: {=m*x1+b}, {=m*x2+b}, {=m*x3+b}.", "Sapmalar: A için {r1}, B için {r2} (doğrunun altında), C için {r3}.", "En büyük sapma {x}."],
          ["Predictions: {=m*x1+b}, {=m*x2+b}, {=m*x3+b}.", "Deviations: A {r1}, B {r2} (below the line), C {r3}.", "Largest deviation {x}."],
          ["Vorhersagen: {=m*x1+b}, {=m*x2+b}, {=m*x3+b}.", "Abweichungen: A {r1}, B {r2} (unter der Linie), C {r3}.", "Größte Abweichung {x}."])),
      K({ m: { min: 1, max: 4 }, b: { min: 1, max: 8 }, x0: { min: 2, max: 9 }, r: { min: 1, max: 6 }, x: "m * x0 + b + r", d1: "m * x0 + b - r", d2: "m * x0 + b", d3: "m * x0 + r", d4: "x + m" }, ["d1 > 0"],
        T("Bir fidanın haftalık boyu için eğilim doğrusu y = {if:m == 1||{m}}x + {b} (x hafta, y cm) olarak bulunmuştur. {x0}. haftada ölçülen boy, doğrunun tahmininden {r} cm fazladır. Bu ölçümde fidanın boyu kaç cm'dir?",
          "A seedling's weekly height has trend line y = {if:m == 1||{m}}x + {b} (x weeks, y cm). In week {x0} the measured height is {r} cm above the prediction. How tall was the seedling then, in cm?",
          "Für die wöchentliche Höhe eines Setzlings gilt die Trendlinie y = {if:m == 1||{m}}x + {b} (x Wochen, y cm). In Woche {x0} liegt die gemessene Höhe {r} cm über der Vorhersage. Wie hoch war der Setzling da?"),
        S(["Tahmin {m} · {x0} + {b} = {=m*x0+b} cm.", "Gerçek değer tahminden {r} cm fazla.", "{=m*x0+b} + {r} = {x} cm."],
          ["Prediction {m} · {x0} + {b} = {=m*x0+b} cm.", "The actual value is {r} cm more.", "{=m*x0+b} + {r} = {x} cm."],
          ["Vorhersage {m} · {x0} + {b} = {=m*x0+b} cm.", "Der echte Wert ist {r} cm größer.", "{=m*x0+b} + {r} = {x} cm."]), { unit: "cm" }),
      K({ m: { min: 1, max: 3 }, b: { min: 6, max: 10 }, x1: { min: 1, max: 3 }, x2: { min: 4, max: 6 }, x3: { min: 7, max: 9 }, r1: { min: 1, max: 5 }, r2: { min: -5, max: -1 }, r3: { min: 1, max: 5 }, x: "r1 + r2 + r3", d1: "r1 - r2 + r3", d2: "r1 + r3", d3: "x + 1", d4: "abs(r2)" }, ["x > 0", "d4 != x"],
        T("Eğilim doğrusu y = {if:m == 1||{m}}x + {b} olan bir veride üç gözlemin gerçek değerleri şekildeki tabloda verilmiştir. Her gözlem için (gerçek değer − tahmin) farkı hesaplanıp toplanırsa sonuç kaç olur?",
          "For data with trend line y = {if:m == 1||{m}}x + {b}, the table gives the actual values of three observations. If (actual − prediction) is computed for each and added, what is the total?",
          "Für Daten mit Trendlinie y = {if:m == 1||{m}}x + {b} zeigt die Tabelle die echten Werte von drei Beobachtungen. Berechnet man jeweils (echter Wert − Vorhersage) und addiert, was ergibt sich?"),
        S(["Tahminler: {=m*x1+b}, {=m*x2+b}, {=m*x3+b}.", "Farklar: {r1}, {r2}, {r3}.", "Toplam {x}."],
          ["Predictions: {=m*x1+b}, {=m*x2+b}, {=m*x3+b}.", "Differences: {r1}, {r2}, {r3}.", "Total {x}."],
          ["Vorhersagen: {=m*x1+b}, {=m*x2+b}, {=m*x3+b}.", "Differenzen: {r1}, {r2}, {r3}.", "Summe {x}."])),
    ],
  });

  // ---------- 3) Logaritmanın tam sayı aralığı ----------
  add({
    id: "mat-11-log-aralik", topic: "mat-logaritma", level: 2,
    ...K({ k: { min: 3, max: 9 }, r: { min: 1, max: 200 }, N: "pow(2, k) + r", x: "k", d1: "k + 1", d2: "k - 1", d3: "k + 2", d4: "2 * k" }, ["r < pow(2, k)"],
      T("log₂ {N} sayısı hangi iki ardışık tam sayı arasındadır? Bu tam sayılardan küçük olanı yazınız.",
        "log₂ {N} lies between which two consecutive integers? Give the smaller one.",
        "Zwischen welchen zwei aufeinanderfolgenden ganzen Zahlen liegt log₂ {N}? Gib die kleinere an."),
      S(["2 üzeri {k} = {=pow(2,k)} ve 2 üzeri {=k+1} = {=pow(2,k+1)}.", "{=pow(2,k)} < {N} < {=pow(2,k+1)}.", "log₂ artan olduğundan {k} < log₂ {N} < {=k+1}; küçük olan {x}."],
        ["2 to the {k} is {=pow(2,k)} and 2 to the {=k+1} is {=pow(2,k+1)}.", "{=pow(2,k)} < {N} < {=pow(2,k+1)}.", "log₂ is increasing, so {k} < log₂ {N} < {=k+1}; the smaller is {x}."],
        ["2 hoch {k} = {=pow(2,k)} und 2 hoch {=k+1} = {=pow(2,k+1)}.", "{=pow(2,k)} < {N} < {=pow(2,k+1)}.", "log₂ ist wachsend, also {k} < log₂ {N} < {=k+1}; die kleinere ist {x}."])),
    // Kurgular: 2 tabanında aralık, 3 tabanında aralık, eşitsizliği sağlayan pozitif tam sayı sayısı, iki yönlü eşitsizlikte tam sayı sayısı, üstel denklemin kökünün aralığı
    scenarios: [
      {},
      K({ k: { min: 2, max: 6 }, r: { min: 1, max: 400 }, N: "pow(3, k) + r", x: "k", d1: "k + 1", d2: "k - 1", d3: "3 * k", d4: "k + 2" }, ["r < 2 * pow(3, k)"],
        T("k bir tam sayı olmak üzere k < log₃ {N} < k + 1 eşitsizliği sağlanıyor. k kaçtır?",
          "For an integer k, k < log₃ {N} < k + 1 holds. What is k?",
          "Für eine ganze Zahl k gilt k < log₃ {N} < k + 1. Wie groß ist k?"),
        S(["3'ün kuvvetleri: {=pow(3,k)} ve {=pow(3,k+1)}.", "{=pow(3,k)} < {N} < {=pow(3,k+1)}.", "k = {x}."],
          ["Powers of 3: {=pow(3,k)} and {=pow(3,k+1)}.", "{=pow(3,k)} < {N} < {=pow(3,k+1)}.", "k = {x}."],
          ["Potenzen von 3: {=pow(3,k)} und {=pow(3,k+1)}.", "{=pow(3,k)} < {N} < {=pow(3,k+1)}.", "k = {x}."])),
      K({ k: { min: 3, max: 9 }, x: "pow(2, k) - 1", d1: "pow(2, k)", d2: "pow(2, k) - 2", d3: "2 * k", d4: "pow(2, k - 1)" }, [],
        T("log₂ n < {k} eşitsizliğini sağlayan kaç pozitif n tam sayısı vardır?",
          "How many positive integers n satisfy log₂ n < {k}?",
          "Wie viele positive ganze Zahlen n erfüllen log₂ n < {k}?"),
        S(["log₂ artan olduğundan n < 2 üzeri {k} = {=pow(2,k)}.", "Pozitif tam sayılar 1, 2, …, {=pow(2,k)-1}.", "{x} tane."],
          ["log₂ is increasing, so n < 2 to the {k} = {=pow(2,k)}.", "Positive integers 1, 2, …, {=pow(2,k)-1}.", "{x} of them."],
          ["log₂ ist wachsend, also n < 2 hoch {k} = {=pow(2,k)}.", "Positive ganze Zahlen 1, 2, …, {=pow(2,k)-1}.", "{x} Stück."])),
      K({ a: { min: 1, max: 5 }, w: { min: 1, max: 3 }, b: "a + w", x: "pow(2, b) - pow(2, a)", d1: "pow(2, b) - pow(2, a) + 1", d2: "pow(2, b)", d3: "b - a", d4: "x - 1" }, ["d4 > 0", "d3 != x"],
        T("{a} < log₂ x ≤ {b} eşitsizliğini sağlayan kaç x tam sayısı vardır?",
          "How many integers x satisfy {a} < log₂ x ≤ {b}?",
          "Wie viele ganze Zahlen x erfüllen {a} < log₂ x ≤ {b}?"),
        S(["log₂ artan olduğundan 2 üzeri {a} < x ≤ 2 üzeri {b}.", "{=pow(2,a)} < x ≤ {=pow(2,b)}.", "Tam sayılar {=pow(2,a)+1}, …, {=pow(2,b)}: {x} tane."],
          ["log₂ is increasing, so 2 to the {a} < x ≤ 2 to the {b}.", "{=pow(2,a)} < x ≤ {=pow(2,b)}.", "Integers {=pow(2,a)+1}, …, {=pow(2,b)}: {x}."],
          ["log₂ ist wachsend, also 2 hoch {a} < x ≤ 2 hoch {b}.", "{=pow(2,a)} < x ≤ {=pow(2,b)}.", "Ganze Zahlen {=pow(2,a)+1}, …, {=pow(2,b)}: {x}."])),
      K({ k: { min: 1, max: 4 }, r: { min: 1, max: 499 }, N: "pow(5, k) + r", x: "k", d1: "k + 1", d2: "k - 1", d3: "k + 2", d4: "5 * k" }, ["r < 4 * pow(5, k)", "d2 > 0"],
        T("5 üzeri x = {N} denkleminin çözümü x = log₅ {N} sayısıdır. k tam sayı olmak üzere k < x < k + 1 ise k kaçtır?",
          "The solution of 5 to the x = {N} is x = log₅ {N}. If k < x < k + 1 for an integer k, what is k?",
          "Die Lösung von 5 hoch x = {N} ist x = log₅ {N}. Wenn k < x < k + 1 für eine ganze Zahl k gilt, wie groß ist k?"),
        S(["5'in kuvvetleri: {=pow(5,k)} ve {=pow(5,k+1)}.", "{=pow(5,k)} < {N} < {=pow(5,k+1)}.", "Üstel fonksiyon artan olduğundan {k} < x < {=k+1}; k = {x}."],
          ["Powers of 5: {=pow(5,k)} and {=pow(5,k+1)}.", "{=pow(5,k)} < {N} < {=pow(5,k+1)}.", "The exponential is increasing, so {k} < x < {=k+1}; k = {x}."],
          ["Potenzen von 5: {=pow(5,k)} und {=pow(5,k+1)}.", "{=pow(5,k)} < {N} < {=pow(5,k+1)}.", "Die Exponentialfunktion wächst, also {k} < x < {=k+1}; k = {x}."])),
    ],
  });
})();
