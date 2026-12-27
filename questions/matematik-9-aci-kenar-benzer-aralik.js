// MATEMATİK · 9. sınıf (Maarif MAT.9.1 gerçek sayı aralıkları; MAT.9.3 üçgende açı ve kenar ilişkileri; MAT.9.4 eşlik ve
// benzerlik): büyük açı karşısında büyük kenar, benzerlikle ölçme ve eşlik, aralıklarla işlemler (şekilli). Kalıplar 9.
// sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-aci-kenar-benzer-aralik.js üçgeni kenarlardan kosinüs teoremiyle
// kurup açıları karşılaştırarak, benzerlikte oranları koordinatlardan hesaplayarak, aralıklarda tam sayıları tek tek
// deneyerek çözer.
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

  const ucgen = (f, P, ad, o) => {
    const s = f.svg(310, 220);
    s.add(f.poly(P, "liq"));
    P.forEach((p, i) => { const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3, dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1; s.add(f.text(p[0] + (dx / d) * 14, p[1] + (dy / d) * 14 + 4, ad[i], { size: 13, cls: "b" })); });
    (o.etiket || []).forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, halo: true })));
    (o.cizgi || []).forEach(([a, b]) => s.add(f.line(a[0], a[1], b[0], b[1], "dash")));
    return s;
  };
  const T3 = [[60, 180], [260, 180], [150, 40]];
  const golge = (f, v, o) => {
    const s = f.svg(310, 200), y0 = 170;
    s.add(f.line(15, y0, 295, y0, "thin"));
    o.cisim.forEach(([x, h, ad, gl]) => { s.add(f.line(x, y0, x, y0 - h, "plot"), f.line(x, y0 - h, x + gl, y0, "dash"), f.text(x - 6, y0 - h / 2, ad, { size: 12, a: "end", halo: true }), f.text(x + gl / 2, y0 + 16, o.gy[o.cisim.indexOf(o.cisim.find((c) => c[0] === x))], { size: 12 })); });
    if (o.not) s.add(f.text(155, 196, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const eksen = (f, ar, o) => {
    const s = f.svg(310, 60 + 34 * ar.length), [a, b] = o.x, X = (v) => 20 + ((v - a) / (b - a)) * 270, y0 = 30 + 34 * ar.length;
    s.add(f.arrow(12, y0, 300, y0));
    for (let v = a; v <= b; v++) s.add(f.line(X(v), y0 - 3, X(v), y0 + 3, "thin")), (v % o.adim === 0) && s.add(f.text(X(v), y0 + 17, String(v), { size: 10 }));
    ar.forEach(([ad, u, uk, w, wk], i) => { const y = 24 + 34 * i; s.add(f.line(X(u), y, X(w), y, "plot"), uk ? f.dot(X(u), y, 4.5) : f.circle(X(u), y, 4.5, "thin"), wk ? f.dot(X(w), y, 4.5) : f.circle(X(w), y, 4.5, "thin"), f.text(X(u) - 10, y + 4, ad, { size: 13, cls: "b", a: "end" })); });
    return s;
  };

  const SEKIL = {
    "mat-9-buyuk-aci-kenar": [
      (v, f) => ucgen(f, T3, ["A", "B", "C"], { etiket: [[86, 172, v.a + "°"], [232, 172, v.b + "°"]] }),
      (v, f) => ucgen(f, [[40, 175], [285, 175], [105, 45]], ["A", "B", "C"], { etiket: [[64, 166, v.a + "°"], [256, 166, v.b + "°"], [162, 194, "c"], [62, 108, "b"], [204, 106, "a"]] }),
      (v, f) => ucgen(f, [[60, 70], [140, 180], [280, 70]], ["B", "A", "C"], { etiket: [[86, 132, String(v.p)], [222, 132, String(v.q)], [170, 62, "?"]] }),
      (v, f) => ucgen(f, T3, ["A", "B", "C"], { etiket: [[160, 196, String(v.c)], [93, 104, String(v.b)], [218, 104, "t"]] }),
      (v, f) => { const s = ucgen(f, T3, ["A", "B", "C"], { etiket: [[86, 172, v.a + "°"], [120, 46, v.d + "°"]] }); s.add(f.line(150, 40, 128, 12, "thin")); return s; },
    ],
    "mat-9-benzer-olcum": [
      (v, f) => golge(f, v, { cisim: [[40, 50, v.h1 + " m", 50 * (v.s1 / v.h1)], [170, 50 * (v.H / v.h1), "?", 50 * (v.s2 / v.h1)]].map((c) => [c[0], Math.min(c[1], 150), c[2], Math.min(c[3], 120)]), gy: [v.s1 + " m", v.s2 + " m"] }),
      (v, f) => { const s = f.svg(310, 190), y0 = 160, mx = 30 + 250 * (v.p / (v.p + v.q)); s.add(f.line(15, y0, 295, y0, "thin"), f.line(30, y0, 30, y0 - 40, "plot"), f.line(280, y0, 280, 30, "plot"), f.line(30, y0 - 40, mx, y0, "dash"), f.line(mx, y0, 280, 30, "dash"), f.rect(mx - 8, y0 - 3, 16, 4, "obj")); s.add(f.text(22, y0 - 20, v.e + " m", { size: 12, a: "end" }), f.text((30 + mx) / 2, y0 + 16, v.p + " m", { size: 12 }), f.text((mx + 280) / 2, y0 + 16, v.q + " m", { size: 12 }), f.text(288, 90, "?", { size: 13, a: "start", cls: "b" }), f.text(mx, y0 + 30, L(f, "ayna", "mirror", "Spiegel"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 200); s.add(f.poly([[40, 40], [40, 170], [270, 170]], "liq"), f.line(40 + 230 * (v.k / (v.k + v.m)), 170, 40 + 230 * (v.k / (v.k + v.m)), 170 - 130 * (v.m / (v.k + v.m)), "plot")); s.add(f.text(28, 105, "?", { size: 13, a: "end", cls: "b" }), f.text(40 + 115 * (v.k / (v.k + v.m)), 186, v.k * v.u + " m", { size: 12 }), f.text(40 + 230 * (v.k / (v.k + v.m)) + 115 * (v.m / (v.k + v.m)), 186, v.m * v.u + " m", { size: 12 }), f.text(40 + 230 * (v.k / (v.k + v.m)) + 6, 170 - 65 * (v.m / (v.k + v.m)), v.w + " m", { size: 12, a: "start", halo: true })); return s; },
      (v, f) => { const s = f.svg(310, 180); s.add(f.poly([[20, 150], [130, 150], [60, 50]], "liq"), f.poly([[170, 150], [280, 150], [210, 50]], "liq")); [["A", 20, 150], ["B", 130, 150], ["C", 60, 50], ["D", 170, 150], ["E", 280, 150], ["F", 210, 50]].forEach(([t, x, y]) => s.add(f.text(x + (t === "C" || t === "F" ? 0 : t === "A" || t === "D" ? -10 : 10), y + (t === "C" || t === "F" ? -8 : 14), t, { size: 13, cls: "b" }))); s.add(f.text(75, 166, String(v.a), { size: 12 }), f.text(105, 96, String(v.b), { size: 12, a: "start" }), f.text(180, 96, String(v.c), { size: 12, a: "end" })); return s; },
      (v, f) => { const s = f.svg(310, 180); s.add(f.poly([[20, 150], [100, 150], [50, 90]], "liq"), f.poly([[140, 150], [140 + 80 * v.k / 2, 150], [140 + 30 * v.k / 2, 150 - 60 * v.k / 2]], "liq")); s.add(f.text(55, 130, v.S + " cm²", { size: 11 }), f.text(140 + 40 * v.k / 2, 140, "?", { size: 13, cls: "b" })); return s; },
    ],
    "mat-9-aralik-islem": [
      (v, f) => eksen(f, [["A", v.a, 1, v.b, 0], ["B", v.c, 0, v.d, 1]], { x: [Math.min(v.a, v.c) - 1, Math.max(v.b, v.d) + 1], adim: 1 }),
      (v, f) => eksen(f, [["A", v.a, 1, v.b, 1], ["B", v.c, 0, v.d, 0]], { x: [Math.min(v.a, v.c) - 1, Math.max(v.b, v.d) + 1], adim: 1 }),
      (v, f) => eksen(f, [["A", v.a, 0, v.b, 1], ["B", v.c, 1, v.d, 1]], { x: [Math.min(v.a, v.c) - 1, Math.max(v.b, v.d) + 1], adim: 1 }),
      (v, f) => eksen(f, [["A", v.a, 1, v.b, 0]], { x: [v.m - 1, v.n + 1], adim: 1 }),
      (v, f) => tablo(f, [[L(f, "Gün", "Day", "Tag"), 1, 2, 3, 4, 5, 6, 7], ["°C", v.t1, v.t2, v.t3, v.t4, v.t5, v.t6, v.t7]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Büyük açı karşısında büyük kenar ----------
  add({
    id: "mat-9-buyuk-aci-kenar", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 30, max: 100 }, b: { min: 25, max: 95 }, c: "180 - a - b", s1: { min: 4, max: 9 }, g1: { min: 1, max: 4 }, g2: { min: 1, max: 4 }, s2: "s1 + g1", s3: "s2 + g2", rA: "1 + if(a > b, 1, 0) + if(a > c, 1, 0)", x: "pick(rA, s1, s2, s3)", d1: "pick(if(rA == 1, 2, 1), s1, s2, s3)", d2: "pick(if(rA == 3, 2, 3), s1, s2, s3)", d3: "s1 + s2 + s3", d4: "s3 + s1" }, ["c >= 20", "a != b", "a != c", "b != c", "s3 < s1 + s2"],
      T("ABC üçgeninde m(A) = {a}° ve m(B) = {b}°'dir (şekil). Üçgenin kenar uzunlukları {s1} cm, {s2} cm ve {s3} cm olduğuna göre A açısının karşısındaki [BC] kenarı kaç cm'dir?",
        "In triangle ABC, angle A = {a}° and angle B = {b}° (figure). The sides are {s1} cm, {s2} cm and {s3} cm long. How long is [BC], the side opposite A, in cm?",
        "Im Dreieck ABC ist der Winkel A = {a}° und B = {b}° (Abbildung). Die Seiten sind {s1} cm, {s2} cm und {s3} cm lang. Wie lang ist [BC], die Seite gegenüber A, in cm?"),
      S(["Üçüncü açı m(C) = 180° − {a}° − {b}° = {c}°.", "Bir üçgende büyük açının karşısında büyük kenar bulunur; açıları sıralayıp kenarları aynı sırayla eşleştiririz.", "A açısı büyüklükte {rA}. sırada olduğundan karşısındaki kenar {x} cm'dir."],
        ["The third angle is C = 180° − {a}° − {b}° = {c}°.", "In a triangle the larger angle faces the longer side; order the angles and match the sides in the same order.", "Angle A is number {rA} in size, so the side opposite it is {x} cm."],
        ["Der dritte Winkel ist C = 180° − {a}° − {b}° = {c}°.", "Im Dreieck liegt dem größeren Winkel die längere Seite gegenüber; Winkel ordnen und Seiten gleich ordnen.", "Winkel A steht in der Größe an Stelle {rA}, die Gegenseite ist also {x} cm."]), { unit: "cm" }),
    // Kurgular: açılardan karşı kenar, ortanca kenarın karşısındaki açı, geniş açı için en küçük tam sayı kenar, açı koşulunu sağlayan tam sayı kenar sayısı, dış açıdan en kısa kenarın karşı açısı
    scenarios: [
      {},
      K({ a: { min: 30, max: 100 }, b: { min: 25, max: 95 }, c: "180 - a - b", x: "a + b + c - max(a, max(b, c)) - min(a, min(b, c))", d1: "max(a, max(b, c))", d2: "min(a, min(b, c))", d3: "x + 10", d4: "180 - x" }, ["c >= 20", "a != b", "a != c", "b != c"],
        T("ABC üçgeninde m(A) = {a}° ve m(B) = {b}°'dir (şekil). Üçgenin kenarları küçükten büyüğe sıralandığında ortadaki kenarın karşısındaki açı kaç derecedir?",
          "In triangle ABC, angle A = {a}° and angle B = {b}° (figure). When the sides are ordered by length, how many degrees is the angle opposite the middle side?",
          "Im Dreieck ABC ist A = {a}° und B = {b}° (Abbildung). Ordnet man die Seiten der Länge nach, wie groß ist der Winkel gegenüber der mittleren Seite?"),
        S(["m(C) = 180° − {a}° − {b}° = {c}°.", "Kenarların sırası karşılarındaki açıların sırasıyla aynıdır.", "Ortadaki kenarın karşısında ortanca büyüklükteki açı vardır: {x}°."],
          ["C = 180° − {a}° − {b}° = {c}°.", "The sides are in the same order as their opposite angles.", "The middle side faces the middle angle: {x}°."],
          ["C = 180° − {a}° − {b}° = {c}°.", "Die Seiten haben dieselbe Reihenfolge wie die Gegenwinkel.", "Der mittleren Seite liegt der mittlere Winkel gegenüber: {x}°."]), { unit: "°" }),
      K({ p: { min: 3, max: 12 }, q: { min: 3, max: 12 }, x: "floor(sqrt(p * p + q * q)) + 1", d1: "p + q - 1", d2: "abs(p - q) + 1", d3: "floor(sqrt(p * p + q * q))", d4: "max(p, q) + 1" }, ["p != q"],
        T("ABC üçgeninde |AB| = {p} cm, |AC| = {q} cm'dir ve A açısı geniş açıdır (şekil). |BC| bir tam sayı olduğuna göre en az kaç cm olabilir?",
          "In triangle ABC, |AB| = {p} cm, |AC| = {q} cm and angle A is obtuse (figure). If |BC| is a whole number, what is its least possible length in cm?",
          "Im Dreieck ABC ist |AB| = {p} cm, |AC| = {q} cm und der Winkel A stumpf (Abbildung). Wie lang kann |BC| als ganze Zahl mindestens sein (in cm)?"),
        S(["A açısı 90° olsaydı Pisagor'a göre |BC|² = {p}² + {q}² = {=p*p+q*q} olurdu.", "A açısı büyüdükçe karşısındaki kenar da büyür; geniş açıda |BC|² &gt; {=p*p+q*q}. Ayrıca üçgen eşitsizliğinden |BC| &lt; {=p+q}.", "Bu koşulu sağlayan en küçük tam sayı {x}."],
          ["If A were 90°, Pythagoras would give |BC|² = {p}² + {q}² = {=p*p+q*q}.", "A larger angle faces a longer side; for an obtuse angle |BC|² &gt; {=p*p+q*q}. The triangle inequality also gives |BC| &lt; {=p+q}.", "The least whole number satisfying this is {x}."],
          ["Wäre A = 90°, gälte nach Pythagoras |BC|² = {p}² + {q}² = {=p*p+q*q}.", "Größerem Winkel liegt die längere Seite gegenüber; bei stumpfem Winkel ist |BC|² &gt; {=p*p+q*q}. Außerdem gilt |BC| &lt; {=p+q}.", "Die kleinste ganze Zahl dazu ist {x}."]), { unit: "cm" }),
      K({ b: { min: 4, max: 15 }, c: { min: 3, max: 15 }, x: "c - 1", d1: "c", d2: "b + c - 1", d3: "2 * c - 1", d4: "b - 1" }, ["c <= b", "c >= 3", "b - 1 != c - 1"],
        T("ABC üçgeninde |AB| = {c} cm, |AC| = {b} cm ve |BC| = t cm'dir (şekil). m(A) &gt; m(B) olacak şekilde t'nin alabileceği kaç tam sayı değeri vardır?",
          "In triangle ABC, |AB| = {c} cm, |AC| = {b} cm and |BC| = t cm (figure). For how many whole numbers t is angle A larger than angle B?",
          "Im Dreieck ABC ist |AB| = {c} cm, |AC| = {b} cm und |BC| = t cm (Abbildung). Für wie viele ganze Zahlen t ist der Winkel A größer als B?"),
        S(["m(A) &gt; m(B) ⇔ A'nın karşısındaki kenar daha uzun: t &gt; {b}.", "Üçgen eşitsizliği: t &lt; {b} + {c} = {=b+c}; alt sınır {b} − {c} zaten {b} değerinden küçüktür.", "t = {=b+1}, …, {=b+c-1}: {x} değer."],
          ["A &gt; B ⇔ the side opposite A is longer: t &gt; {b}.", "Triangle inequality: t &lt; {b} + {c} = {=b+c}; the lower bound {b} − {c} is already below {b}.", "t = {=b+1}, …, {=b+c-1}: {x} values."],
          ["A &gt; B ⇔ die Gegenseite von A ist länger: t &gt; {b}.", "Dreiecksungleichung: t &lt; {b} + {c} = {=b+c}; die untere Grenze {b} − {c} liegt schon unter {b}.", "t = {=b+1}, …, {=b+c-1}: {x} Werte."])),
      K({ a: { min: 25, max: 80 }, e: { min: 20, max: 75 }, d: "a + e", c: "180 - d", x: "min(a, min(e, c))", d1: "max(a, max(e, c))", d2: "d", d3: "a + e + c - x - d1", d4: "x + 5" }, ["c >= 20", "a != e", "a != c", "e != c"],
        T("ABC üçgeninde C köşesindeki dış açı {d}°, m(A) = {a}°'dir (şekil). Üçgenin en kısa kenarının karşısındaki açı kaç derecedir?",
          "In triangle ABC the exterior angle at C is {d}° and angle A = {a}° (figure). How many degrees is the angle opposite the shortest side?",
          "Im Dreieck ABC ist der Außenwinkel bei C {d}° und A = {a}° (Abbildung). Wie groß ist der Winkel gegenüber der kürzesten Seite?"),
        S(["Dış açı, komşu olmayan iki iç açının toplamıdır: m(A) + m(B) = {d}° ⇒ m(B) = {e}°.", "m(C) = 180° − {d}° = {c}°.", "En kısa kenarın karşısında en küçük açı vardır: {x}°."],
          ["An exterior angle equals the sum of the two remote interior angles: A + B = {d}° ⇒ B = {e}°.", "C = 180° − {d}° = {c}°.", "The shortest side faces the smallest angle: {x}°."],
          ["Ein Außenwinkel ist die Summe der beiden nicht anliegenden Innenwinkel: A + B = {d}° ⇒ B = {e}°.", "C = 180° − {d}° = {c}°.", "Der kürzesten Seite liegt der kleinste Winkel gegenüber: {x}°."]), { unit: "°" }),
    ],
  });

  // ---------- 2) Benzerlik ve eşlikle ölçme ----------
  add({
    id: "mat-9-benzer-olcum", topic: "mat-geometri", level: 2,
    ...K({ h1: { min: 1, max: 3 }, k: { min: 2, max: 8 }, s1: "h1 * 2", u: { min: 2, max: 9 }, s2: "s1 * k", H: "h1 * k", x: "H", d1: "s2", d2: "H + h1", d3: "s2 - s1", d4: "H - h1" }, [],
      T("Aynı saatte boyu {h1} m olan bir çubuğun gölgesi {s1} m, bir ağacın gölgesi {s2} m ölçülüyor (şekil). Güneş ışınları paralel geldiğine göre ağacın boyu kaç metredir?",
        "At the same time a {h1} m stick casts a {s1} m shadow and a tree casts a {s2} m shadow (figure). The sun's rays are parallel. How tall is the tree in metres?",
        "Zur selben Zeit wirft ein {h1} m langer Stab einen {s1} m langen Schatten und ein Baum einen {s2} m langen (Abbildung). Die Sonnenstrahlen sind parallel. Wie hoch ist der Baum in Metern?"),
      S(["Çubuk ile gölgesi ve ağaç ile gölgesi, açıları eşit iki dik üçgen oluşturur; üçgenler benzerdir.", "Benzerlik oranı {s2} / {s1} = {k}.", "Ağacın boyu {h1} · {k} = {x} m."],
        ["The stick with its shadow and the tree with its shadow form two right triangles with equal angles; they are similar.", "Ratio {s2} / {s1} = {k}.", "Tree height {h1} · {k} = {x} m."],
        ["Stab und Schatten sowie Baum und Schatten bilden zwei rechtwinklige Dreiecke mit gleichen Winkeln; sie sind ähnlich.", "Verhältnis {s2} / {s1} = {k}.", "Baumhöhe {h1} · {k} = {x} m."]), { unit: "m" }),
    // Kurgular: gölgeyle ağaç boyu, aynayla bina yüksekliği, dik üçgende paralel direkle yükseklik, eş üçgende çevre, benzer üçgenlerde alan
    scenarios: [
      {},
      K({ e: { min: 1, max: 2 }, p: { min: 2, max: 5 }, k: { min: 3, max: 12 }, q: "p * k", x: "e * k", d1: "q", d2: "e * p", d3: "x + e", d4: "k" }, ["x != k"],
        T("Gözlerinin yerden yüksekliği {e} m olan biri, yere koyduğu aynaya {p} m uzaklıkta durduğunda bir binanın tepesini aynada görüyor. Ayna binaya {q} m uzaklıktadır (şekil). Gelme ve yansıma açıları eşit olduğuna göre bina kaç metredir?",
          "A person whose eyes are {e} m above the ground stands {p} m from a mirror on the ground and sees the top of a building in it. The mirror is {q} m from the building (figure). The angles of incidence and reflection are equal. How tall is the building in metres?",
          "Eine Person mit Augenhöhe {e} m steht {p} m von einem Spiegel am Boden und sieht darin die Spitze eines Gebäudes. Der Spiegel ist {q} m vom Gebäude entfernt (Abbildung). Einfalls- und Ausfallswinkel sind gleich. Wie hoch ist das Gebäude in Metern?"),
        S(["Göz–ayna ve ayna–bina tepesi doğruları yerle eşit açı yapar; iki dik üçgen benzerdir.", "Oran {q} / {p} = {k}.", "Bina yüksekliği {e} · {k} = {x} m."],
          ["The lines eye–mirror and mirror–roof make equal angles with the ground; the two right triangles are similar.", "Ratio {q} / {p} = {k}.", "Building height {e} · {k} = {x} m."],
          ["Die Linien Auge–Spiegel und Spiegel–Dach bilden gleiche Winkel mit dem Boden; die zwei rechtwinkligen Dreiecke sind ähnlich.", "Verhältnis {q} / {p} = {k}.", "Gebäudehöhe {e} · {k} = {x} m."]), { unit: "m" }),
      K({ k: { min: 1, max: 4 }, m: { min: 1, max: 4 }, u: { min: 2, max: 6 }, w: "m * u", x: "(k + m) * u", d1: "k * u", d2: "w + k", d3: "x + u", d4: "2 * w" }, ["k != m"],
        T("Bir rampanın yan yüzü dik üçgendir (şekil). Rampanın alt ucundan {=m*u} m içeride, rampaya dik olarak dikilen direğin boyu {w} m'dir; direğin arkasında rampanın yatay uzunluğu {=k*u} m daha devam ediyor. Rampanın en yüksek noktasının yerden yüksekliği kaç metredir?",
          "The side of a ramp is a right triangle (figure). {=m*u} m in from the lower end, a vertical post of {w} m reaches the ramp; beyond the post the ramp runs {=k*u} m further horizontally. How high is the top of the ramp in metres?",
          "Die Seitenfläche einer Rampe ist ein rechtwinkliges Dreieck (Abbildung). {=m*u} m vom unteren Ende steht ein senkrechter Pfosten von {w} m bis zur Rampe; dahinter geht die Rampe waagerecht noch {=k*u} m weiter. Wie hoch ist der höchste Punkt der Rampe in Metern?"),
        S(["Direk ile rampanın yüksek ucundaki dik kenar paraleldir; küçük ve büyük dik üçgenler benzerdir.", "Yatay uzunluklar {=m*u} ve {=(k+m)*u}; oran {=(k+m)*u} / {=m*u}.", "Yükseklik {w} · {=(k+m)*u} / {=m*u} = {x} m."],
          ["The post is parallel to the vertical side at the high end; the small and large right triangles are similar.", "Horizontal lengths {=m*u} and {=(k+m)*u}; ratio {=(k+m)*u} / {=m*u}.", "Height {w} · {=(k+m)*u} / {=m*u} = {x} m."],
          ["Der Pfosten ist parallel zur senkrechten Seite am hohen Ende; kleines und großes Dreieck sind ähnlich.", "Waagerechte Längen {=m*u} und {=(k+m)*u}; Verhältnis {=(k+m)*u} / {=m*u}.", "Höhe {w} · {=(k+m)*u} / {=m*u} = {x} m."]), { unit: "m" }),
      K({ a: { min: 5, max: 15 }, b: { min: 5, max: 15 }, c: { min: 5, max: 15 }, x: "a + b + c", d1: "a + b", d2: "2 * a + c", d3: "x + 2", d4: "a * 3" }, ["a < b + c", "b < a + c", "c < a + b", "a != b", "b != c", "a != c"],
        T("ABC ve DEF üçgenleri eştir ve köşeler A ↔ D, B ↔ E, C ↔ F biçiminde eşleşiyor (şekil). |AB| = {a} cm, |BC| = {b} cm ve |DF| = {c} cm olduğuna göre ABC üçgeninin çevresi kaç cm'dir?",
          "Triangles ABC and DEF are congruent with A ↔ D, B ↔ E, C ↔ F (figure). If |AB| = {a} cm, |BC| = {b} cm and |DF| = {c} cm, what is the perimeter of ABC in cm?",
          "Die Dreiecke ABC und DEF sind kongruent mit A ↔ D, B ↔ E, C ↔ F (Abbildung). Wie groß ist der Umfang von ABC in cm, wenn |AB| = {a} cm, |BC| = {b} cm und |DF| = {c} cm?"),
        S(["Eş üçgenlerde karşılık gelen kenarlar eşittir.", "[DF], [AC] ile eşleşir: |AC| = {c} cm.", "Çevre {a} + {b} + {c} = {x} cm."],
          ["Corresponding sides of congruent triangles are equal.", "[DF] corresponds to [AC]: |AC| = {c} cm.", "Perimeter {a} + {b} + {c} = {x} cm."],
          ["Entsprechende Seiten kongruenter Dreiecke sind gleich.", "[DF] entspricht [AC]: |AC| = {c} cm.", "Umfang {a} + {b} + {c} = {x} cm."]), { unit: "cm" }),
      K({ k: { min: 2, max: 4 }, S: { min: 3, max: 15 }, x: "k * k * S", d1: "k * S", d2: "k * k * k * S", d3: "x + S", d4: "2 * k * S" }, ["k * S != x"],
        T("Benzerlik oranı {k} olan iki üçgenden küçüğünün alanı {S} cm²'dir (şekil). Büyük üçgenin alanı kaç cm²'dir?",
          "Two similar triangles have ratio {k}; the smaller one has area {S} cm² (figure). What is the area of the larger one in cm²?",
          "Zwei ähnliche Dreiecke haben das Verhältnis {k}; das kleinere hat die Fläche {S} cm² (Abbildung). Wie groß ist die Fläche des größeren in cm²?"),
        S(["Benzer üçgenlerde karşılık gelen uzunluklar {k} katına çıkar: hem taban hem yükseklik.", "Alan taban ile yüksekliğin çarpımının yarısı olduğundan {k} · {k} = {=k*k} katına çıkar.", "Alan {=k*k} · {S} = {x} cm²."],
          ["All corresponding lengths grow by the factor {k}: both base and height.", "Area is half base times height, so it grows by {k} · {k} = {=k*k}.", "Area {=k*k} · {S} = {x} cm²."],
          ["Alle entsprechenden Längen wachsen um den Faktor {k}: Grundseite und Höhe.", "Die Fläche ist halbe Grundseite mal Höhe, wächst also um {k} · {k} = {=k*k}.", "Fläche {=k*k} · {S} = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 3) Aralıklarla işlemler ----------
  add({
    id: "mat-9-aralik-islem", topic: "mat-kumeler", level: 2,
    ...K({ a: { min: -6, max: 2 }, la: { min: 4, max: 9 }, b: "a + la", c: { min: -4, max: 5 }, lc: { min: 4, max: 9 }, d: "c + lc", x: "max(0, min(b - 1, d) - max(a, c + 1) + 1)", d1: "b - a", d2: "d - c", d3: "x + 1", d4: "x + 2" }, ["x >= 2", "c > a || d < b"],
      T("Sayı doğrusunda gösterilen A = [{a}, {b}) ve B = ({c}, {d}] aralıklarının ikisinde birden bulunan tam sayılar kaç tanedir (şekil)?",
        "The figure shows the intervals A = [{a}, {b}) and B = ({c}, {d}] on the number line. How many integers are in A ∩ B?",
        "Die Abbildung zeigt die Intervalle A = [{a}, {b}) und B = ({c}, {d}] auf der Zahlengeraden. Wie viele ganze Zahlen liegen in A ∩ B?"),
      S(["A'daki tam sayılar {a}, …, {=b-1}; B'dekiler {=c+1}, …, {d} (dolu uç dahil, boş uç hariç).", "Kesişim, ikisinde birden bulunanlardır: {=max(a,c+1)} ile {=min(b-1,d)} arası.", "Tam sayı sayısı {x}."],
        ["Integers in A: {a}, …, {=b-1}; in B: {=c+1}, …, {d} (filled end included, open end excluded).", "The intersection holds those in both: from {=max(a,c+1)} to {=min(b-1,d)}.", "Number of integers: {x}."],
        ["Ganze Zahlen in A: {a}, …, {=b-1}; in B: {=c+1}, …, {d} (voller Endpunkt dabei, offener nicht).", "Der Schnitt enthält die in beiden: von {=max(a,c+1)} bis {=min(b-1,d)}.", "Anzahl ganzer Zahlen: {x}."])),
    // Kurgular: kesişimde tam sayı, birleşimde tam sayı, farkta tam sayı, tümleyende tam sayı, sıcaklık aralığına uyan gün sayısı
    scenarios: [
      {},
      K({ a: { min: -6, max: 2 }, la: { min: 3, max: 8 }, b: "a + la", c: { min: -4, max: 6 }, lc: { min: 3, max: 8 }, d: "c + lc", ia: "b - a + 1", ib: "d - c - 1", ik: "max(0, min(b, d - 1) - max(a, c + 1) + 1)", x: "ia + ib - ik", d1: "ia + ib", d2: "ik", d3: "x + 1", d4: "max(b, d) - min(a, c) + 1" }, ["ik >= 1", "x != d4", "ib >= 1"],
        T("Bir sınıf kuralına göre A = [{a}, {b}] ya da B = ({c}, {d}) aralığında kalan her tam sayı bir kartla gösteriliyor (şekil). Hiçbir sayı iki kez yazılmadığına göre kaç kart gerekir?",
          "Each integer lying in A = [{a}, {b}] or in B = ({c}, {d}) is written on a card (figure). No number is written twice. How many cards are needed?",
          "Jede ganze Zahl in A = [{a}, {b}] oder in B = ({c}, {d}) wird auf eine Karte geschrieben (Abbildung). Keine Zahl kommt doppelt vor. Wie viele Karten braucht man?"),
        S(["A'da {ia}, B'de {ib} tam sayı vardır.", "İkisinde birden bulunan tam sayılar {ik} tanedir; bunlar iki kez sayılmamalıdır.", "Birleşimde {ia} + {ib} − {ik} = {x} tam sayı vardır."],
          ["A holds {ia} integers, B holds {ib}.", "{ik} integers lie in both and must not be counted twice.", "The union holds {ia} + {ib} − {ik} = {x} integers."],
          ["A enthält {ia} ganze Zahlen, B {ib}.", "{ik} liegen in beiden und dürfen nicht doppelt zählen.", "Die Vereinigung enthält {ia} + {ib} − {ik} = {x} ganze Zahlen."])),
      K({ a: { min: -6, max: 2 }, la: { min: 4, max: 9 }, b: "a + la", c: { min: -4, max: 5 }, lc: { min: 2, max: 6 }, d: "c + lc", ia: "b - a", ik: "max(0, min(b, d) - max(a + 1, c) + 1)", x: "ia - ik", d1: "ia", d2: "ik", d3: "x + 1", d4: "d - c + 1" }, ["ik >= 1", "x >= 1"],
        T("A = ({a}, {b}] aralığından B = [{c}, {d}] aralığındaki sayılar çıkarılıyor (şekil). Geriye kalan A ∖ B kümesinde kaç tam sayı bulunur?",
          "From A = ({a}, {b}] remove the numbers of B = [{c}, {d}] (figure). How many integers remain in A ∖ B?",
          "Aus A = ({a}, {b}] werden die Zahlen von B = [{c}, {d}] entfernt (Abbildung). Wie viele ganze Zahlen bleiben in A ∖ B?"),
        S(["A ∖ B, A'da olup B'de olmayanlardır.", "A'da {ia} tam sayı vardır; bunlardan {ik} tanesi B'de de bulunur.", "A ∖ B'de {ia} − {ik} = {x} tam sayı kalır."],
          ["A ∖ B holds the elements of A not in B.", "A holds {ia} integers, {ik} of which also lie in B.", "A ∖ B keeps {ia} − {ik} = {x} integers."],
          ["A ∖ B enthält die Elemente von A, die nicht in B liegen.", "A enthält {ia} ganze Zahlen, davon {ik} auch in B.", "In A ∖ B bleiben {ia} − {ik} = {x}."])),
      K({ m: { min: -8, max: -2 }, n: { min: 4, max: 10 }, a: { min: -5, max: 2 }, la: { min: 2, max: 6 }, b: "a + la", x: "(n - m + 1) - (b - a)", d1: "b - a", d2: "n - m + 1", d3: "x + 1", d4: "x - 1" }, ["a > m", "b < n", "x >= 3"],
        T("Evrensel küme E = [{m}, {n}] ve A = [{a}, {b}) olmak üzere A kümesi şekilde gösterilmiştir. A'nın E'ye göre tümleyeninde kaç tam sayı vardır?",
          "With universal set E = [{m}, {n}] and A = [{a}, {b}) as shown, how many integers are in the complement of A in E?",
          "Mit der Grundmenge E = [{m}, {n}] und A = [{a}, {b}) wie abgebildet: Wie viele ganze Zahlen liegen im Komplement von A in E?"),
        S(["E'de {m} ile {n} arasında {=n-m+1} tam sayı vardır.", "A'da {a}, …, {=b-1} tam sayıları, yani {=b-a} tane vardır.", "Tümleyende {=n-m+1} − {=b-a} = {x} tam sayı kalır."],
          ["E holds the {=n-m+1} integers from {m} to {n}.", "A holds {a}, …, {=b-1}, that is {=b-a} integers.", "The complement keeps {=n-m+1} − {=b-a} = {x} integers."],
          ["E enthält die {=n-m+1} ganzen Zahlen von {m} bis {n}.", "A enthält {a}, …, {=b-1}, also {=b-a} Zahlen.", "Im Komplement bleiben {=n-m+1} − {=b-a} = {x}."])),
      K({ lo: { min: 2, max: 5 }, hi: { min: 7, max: 10 }, t1: { min: 0, max: 12 }, t2: { min: 0, max: 12 }, t3: { min: 0, max: 12 }, t4: { min: 0, max: 12 }, t5: { min: 0, max: 12 }, t6: { min: 0, max: 12 }, t7: { min: 0, max: 12 }, x: "if(t1 >= lo && t1 <= hi, 1, 0) + if(t2 >= lo && t2 <= hi, 1, 0) + if(t3 >= lo && t3 <= hi, 1, 0) + if(t4 >= lo && t4 <= hi, 1, 0) + if(t5 >= lo && t5 <= hi, 1, 0) + if(t6 >= lo && t6 <= hi, 1, 0) + if(t7 >= lo && t7 <= hi, 1, 0)", d1: "7 - x", d2: "x + 1", d3: "x - 1", d4: "7" }, ["x >= 3", "x <= 5", "t1 != lo", "t2 != hi"],
        T("Bir aşı, sıcaklığı [{lo}, {hi}] aralığında (°C, uçlar dahil) olan bir dolapta saklanmalıdır. Dolabın yedi günlük ölçümleri şekildeki tablodadır. Kaç gün sıcaklık bu aralıktadır?",
          "A vaccine must be kept in a fridge whose temperature is in [{lo}, {hi}] (°C, ends included). The table gives seven daily readings. On how many days was the temperature in the interval?",
          "Ein Impfstoff muss in einem Kühlschrank mit Temperatur in [{lo}, {hi}] (°C, Ränder eingeschlossen) lagern. Die Tabelle zeigt sieben Tagesmessungen. An wie vielen Tagen lag die Temperatur im Intervall?"),
        S(["Kapalı aralıkta uç değerler de kabul edilir: {lo} ≤ t ≤ {hi}.", "Tablodaki her ölçüm bu koşula göre denetlenir.", "Koşulu sağlayan gün sayısı {x}."],
          ["In a closed interval the end values count: {lo} ≤ t ≤ {hi}.", "Check each reading in the table against this condition.", "Days satisfying it: {x}."],
          ["Im abgeschlossenen Intervall zählen die Randwerte: {lo} ≤ t ≤ {hi}.", "Jede Messung der Tabelle wird geprüft.", "Tage, die passen: {x}."])),
    ],
  });
})();
