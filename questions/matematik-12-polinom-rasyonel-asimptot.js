// MATEMATİK · 12. sınıf (Maarif MAT.12.1.3–12.1.5 polinom fonksiyonlar ve nitel özellikleri, polinom ve rasyonel
// fonksiyonlarla denklem ve eşitsizlik problemleri; MAT.12.2 limit: dikey ve yatay asimptot): dördüncü dereceden
// polinomun grafiği, rasyonel eşitsizlikle kurulan gerçek yaşam problemleri, rasyonel fonksiyonun asimptotları (şekilli).
// Kalıplar 12. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-polinom-rasyonel-asimptot.js polinomu köklerinden kurup tam
// sayıları tek tek dener, eşitsizlikleri değer deneyerek çözer, asimptotları fonksiyonun çok büyük ve kutba çok yakın
// x değerlerindeki davranışından sayısal olarak bulur.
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
  // y = g(x) grafiği; o.x: [xmin, xmax], o.y: [ymin, ymax]; o.kok: işaretlenecek x'ler; o.nokta: [[x, y, yazı]]; o.dikey/o.yatay: asimptotlar
  const grafik = (f, g, o) => {
    const W = 310, H = 246, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 24 + ((x - xa) / (xb - xa)) * (W - 48), Y = (y) => 24 + ((yb - y) / (yb - ya)) * (H - 58);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.dikey !== undefined) s.add(f.line(X(o.dikey), Y(ya), X(o.dikey), Y(yb), "dash"));
    if (o.yatay !== undefined) s.add(f.line(X(xa), Y(o.yatay), X(xb), Y(o.yatay), "dash"));
    const parca = [[]];
    for (let i = 0; i <= 240; i++) {
      const x = xa + ((xb - xa) * i) / 240, y = g(x);
      if (!Number.isFinite(y) || y < ya - 0.5 || y > yb + 0.5 || (o.dikey !== undefined && Math.abs(x - o.dikey) < (xb - xa) / 120)) { if (parca[parca.length - 1].length) parca.push([]); continue; }
      parca[parca.length - 1].push([X(x), Y(Math.max(ya, Math.min(yb, y)))]);
    }
    parca.filter((p) => p.length > 1).forEach((p) => s.add(f.polyline(p, "plot")));
    (o.kok || []).forEach((r) => s.add(f.dot(X(r), Y(0), 3), f.text(X(r), Y(0) + (o.kokAlt === false ? -8 : 15), String(r).replace("-", "−"), { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kokler = (a, rs) => (x) => rs.reduce((p, r) => p * (x - r), a);
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length);
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 34 + 26 * satir.length + 10, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-12-polinom-dorduncu": [
      (v, f) => { const g = kokler(0.06, [v.r1, v.r2, v.r3, v.r4]); return grafik(f, g, { x: [v.r1 - 1.5, v.r4 + 1.5], y: [-6, 8], kok: [v.r1, v.r2, v.r3, v.r4] }); },
      (v, f) => { const g = kokler(0.05, [v.r1, v.r1, v.r2, v.r3]); return grafik(f, g, { x: [Math.min(v.r2, v.r3) - 1.5, v.r1 + 2], y: [-5, 9], kok: [v.r2, v.r3, v.r1], not: L(f, "başkatsayı 1", "leading coefficient 1", "Leitkoeffizient 1") }); },
      (v, f) => { const g = kokler(0.05, [v.r1, v.r2, v.r3, v.r4]), y0 = g(0); return grafik(f, g, { x: [v.r1 - 1.5, v.r4 + 1.5], y: [-6, Math.max(8, y0 + 2)], kok: [v.r1, v.r2, v.r3, v.r4], nokta: [[0, y0, "(0, " + v.c + ")"]] }); },
      (v, f) => { const g = (x) => 0.02 * (x * x - v.u * v.u) * (x * x - v.w * v.w); return grafik(f, g, { x: [-v.w - 1.5, v.w + 1.5], y: [-6, 8], not: "P(x) = x⁴ − " + (v.u * v.u + v.w * v.w) + "x² + " + v.u * v.u * v.w * v.w }); },
      (v, f) => { const g = kokler(-0.05, [v.r1, v.r2, v.r2, v.r3]); return grafik(f, g, { x: [v.r1 - 1.5, v.r3 + 1.5], y: [-8, 6], kok: [v.r1, v.r2, v.r3], not: "P(x) = −(x − a)(x − b)²(x − c)" }); },
    ],
    "mat-12-rasyonel-model": [
      (v, f) => kutu(f, [L(f, "sabit gider: " + v.F + " TL", "fixed cost: " + v.F + " TL", "Fixkosten: " + v.F + " TL"), L(f, "tanesi: " + v.p + " TL malzeme", "materials: " + v.p + " TL each", "Material: " + v.p + " TL pro Stück"), L(f, "hedef: tane başı ≤ " + v.c + " TL", "target: ≤ " + v.c + " TL each", "Ziel: ≤ " + v.c + " TL pro Stück")]),
      (v, f) => grafik(f, (t) => (v.a * t) / (t + v.b), { x: [-0.5, 3 * v.b + 2], y: [-0.5 * v.a / 5, v.a * 1.1], yatay: v.a, not: "C(t) = " + v.a + "t / (t + " + v.b + ")" }),
      (v, f) => kutu(f, [L(f, "gidiş: " + v.v1 + " km/sa", "out: " + v.v1 + " km/h", "Hin: " + v.v1 + " km/h"), L(f, "dönüş: v km/sa", "back: v km/h", "Zurück: v km/h"), L(f, "ortalama hız ≥ " + v.V + " km/sa", "average speed ≥ " + v.V + " km/h", "Durchschnitt ≥ " + v.V + " km/h")]),
      (v, f) => kutu(f, [L(f, v.W + " L suda " + v.S + " g tuz", v.S + " g salt in " + v.W + " L water", v.S + " g Salz in " + v.W + " L Wasser"), L(f, "x L saf su ekleniyor", "x L of pure water added", "x L reines Wasser dazu"), L(f, "hedef: litrede en çok " + v.k + " g", "target: at most " + v.k + " g per litre", "Ziel: höchstens " + v.k + " g pro Liter")]),
      (v, f) => grafik(f, (t) => v.a / (t + v.b), { x: [-0.5, v.T + 4], y: [-v.a / v.b / 8, (v.a / v.b) * 1.1], yatay: v.k, not: "C(t) = " + v.a + " / (t + " + v.b + ")" }),
    ],
    "mat-12-asimptot": [
      (v, f) => grafik(f, (x) => v.a + v.k / (x - v.p), { x: [Math.min(-1, v.p - 8), v.p + 8], y: [Math.min(-1, v.a - 8), v.a + 8], dikey: v.p, yatay: v.a, not: "f(x) = (" + (v.a === 1 ? "" : v.a) + "x + " + v.b + ") / (x − " + v.p + ")" }),
      (v, f) => grafik(f, (x) => v.q + v.k / (x - v.p), { x: [Math.min(-2, v.p - 6), v.p + 6], y: [Math.min(-2, v.q - 7), v.q + 7], dikey: v.p, yatay: v.q, nokta: [[0, v.y0, "(0, " + v.y0 + ")"]], not: L(f, "asimptotlar: x = " + v.p + ", y = " + v.q, "asymptotes: x = " + v.p + ", y = " + v.q, "Asymptoten: x = " + v.p + ", y = " + v.q) }),
      (v, f) => kutu(f, ["f(x) = (x − " + v.c + ") / ((x − " + v.a + ")(x − " + v.b + ")(x − " + v.e + "))"], {}),
      (v, f) => grafik(f, (x) => v.q + 2 / (x - v.p), { x: [-1, v.p + 6], y: [-1, v.q + 6], dikey: v.p, yatay: v.q, not: L(f, "asimptotlar ve eksenler bir dikdörtgen sınırlar", "asymptotes and axes bound a rectangle", "Asymptoten und Achsen begrenzen ein Rechteck") }),
      (v, f) => grafik(f, (x) => v.q + v.k / (x - v.p), { x: [Math.min(-1, v.p - 4), v.p + v.k + 4], y: [Math.min(-1, v.q - 6), v.q + 6], dikey: v.p, yatay: v.q, not: "f(x) = " + v.q + " + " + v.k + " / (x − " + v.p + ")" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Dördüncü dereceden polinom ----------
  add({
    id: "mat-12-polinom-dorduncu", topic: "mat-polinom", level: 2,
    ...K({ r1: { min: -6, max: -3 }, g1: { min: 2, max: 4 }, r2: "r1 + g1", g2: { min: 1, max: 3 }, r3: "r2 + g2", g3: { min: 2, max: 4 }, r4: "r3 + g3", x: "g1 + g3 - 2", d1: "x + 1", d2: "x + 2", d3: "g1 + g2 + g3", d4: "x - 1" }, ["x >= 2"],
      T("Şekilde başkatsayısı pozitif olan dördüncü dereceden bir P(x) polinom fonksiyonunun grafiği verilmiştir. Grafik x eksenini yalnız {r1}, {r2}, {r3} ve {r4} noktalarında kesiyor. P(x) &lt; 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
        "The figure shows the graph of a fourth-degree polynomial P(x) with a positive leading coefficient. It crosses the x axis only at {r1}, {r2}, {r3} and {r4}. How many integers satisfy P(x) &lt; 0?",
        "Die Abbildung zeigt den Graphen eines Polynoms P(x) vierten Grades mit positivem Leitkoeffizienten. Er schneidet die x-Achse nur bei {r1}, {r2}, {r3} und {r4}. Wie viele ganze Zahlen erfüllen P(x) &lt; 0?"),
      S(["Başkatsayı pozitif ve derece çift: grafik iki uçta da yukarıdadır; her basit kökte işaret değişir.", "P(x) &lt; 0 olan aralıklar ({r1}, {r2}) ve ({r3}, {r4})'tür.", "Tam sayılar: {=g1-1} + {=g3-1} = {x}."],
        ["Positive leading coefficient and even degree: the graph is up at both ends; the sign changes at each simple root.", "P(x) &lt; 0 on ({r1}, {r2}) and ({r3}, {r4}).", "Integers: {=g1-1} + {=g3-1} = {x}."],
        ["Positiver Leitkoeffizient und gerader Grad: der Graph geht an beiden Enden nach oben; an jeder einfachen Nullstelle wechselt das Vorzeichen.", "P(x) &lt; 0 auf ({r1}, {r2}) und ({r3}, {r4}).", "Ganze Zahlen: {=g1-1} + {=g3-1} = {x}."])),
    // Kurgular: işaret aralıkları, çift katlı kökle P(0), P(0)'dan başkatsayı, x⁴ − px² + q'nun kökleri, negatif başkatsayılı polinomda değer
    scenarios: [
      {},
      K({ r1: { min: 1, max: 3 }, r2: { min: -5, max: -1 }, r3: { min: -6, max: -1 }, x: "r1 * r1 * r2 * r3", d1: "r1 * r2 * r3", d2: "r1 * r1 + r2 * r3", d3: "2 * x", d4: "r2 * r3" }, ["r2 > r3"],
        T("Şekilde başkatsayısı 1 olan dördüncü dereceden bir P(x) polinom fonksiyonunun grafiği verilmiştir. Grafik x eksenini {r3} ve {r2} noktalarında keser, {r1} noktasında ise x eksenine teğet olup geri döner. P(0) kaçtır?",
          "The figure shows the graph of a fourth-degree polynomial P(x) with leading coefficient 1. It crosses the x axis at {r3} and {r2} and touches it at {r1} without crossing. What is P(0)?",
          "Die Abbildung zeigt den Graphen eines Polynoms P(x) vierten Grades mit Leitkoeffizient 1. Er schneidet die x-Achse bei {r3} und {r2} und berührt sie bei {r1}, ohne sie zu schneiden. Wie groß ist P(0)?"),
        S(["Grafiğin değip geri döndüğü {r1} çift katlı köktür: (x − {r1})² çarpanı vardır.", "P(x) = (x − {r1})² (x − ({r2})) (x − ({r3})).", "P(0) = {r1}² · ({r2}) · ({r3}) = {x}."],
          ["The root {r1}, where the graph touches and turns back, is a double root: factor (x − {r1})².", "P(x) = (x − {r1})² (x − ({r2})) (x − ({r3})).", "P(0) = {r1}² · ({r2}) · ({r3}) = {x}."],
          ["Die Nullstelle {r1}, an der der Graph nur berührt, ist doppelt: Faktor (x − {r1})².", "P(x) = (x − {r1})² (x − ({r2})) (x − ({r3})).", "P(0) = {r1}² · ({r2}) · ({r3}) = {x}."])),
      K({ a: { min: 1, max: 3 }, r1: { min: -5, max: -3 }, r2: { min: -2, max: -1 }, r3: { min: 1, max: 2 }, r4: { min: 3, max: 5 }, c: "a * r1 * r2 * r3 * r4", x: "a", d1: "a + 1", d2: "r1 * r2 * r3 * r4", d3: "2 * a", d4: "a + 2" }, [],
        T("Şekilde dördüncü dereceden bir P(x) polinom fonksiyonunun grafiği verilmiştir. Grafik x eksenini yalnız {r1}, {r2}, {r3} ve {r4} noktalarında keser ve y eksenini (0, {c}) noktasında keser. P(x)'in başkatsayısı kaçtır?",
          "The figure shows the graph of a fourth-degree polynomial P(x). It crosses the x axis only at {r1}, {r2}, {r3} and {r4}, and meets the y axis at (0, {c}). What is the leading coefficient of P(x)?",
          "Die Abbildung zeigt den Graphen eines Polynoms P(x) vierten Grades. Er schneidet die x-Achse nur bei {r1}, {r2}, {r3} und {r4} und die y-Achse bei (0, {c}). Wie groß ist der Leitkoeffizient von P(x)?"),
        S(["Kökler bilindiğine göre P(x) = a(x − ({r1}))(x − ({r2}))(x − {r3})(x − {r4}).", "P(0) = a · ({r1}) · ({r2}) · (−{r3}) · (−{r4}) = a · {=r1*r2*r3*r4}.", "a · {=r1*r2*r3*r4} = {c} ⇒ a = {x}."],
          ["With known roots, P(x) = a(x − ({r1}))(x − ({r2}))(x − {r3})(x − {r4}).", "P(0) = a · ({r1}) · ({r2}) · (−{r3}) · (−{r4}) = a · {=r1*r2*r3*r4}.", "a · {=r1*r2*r3*r4} = {c} ⇒ a = {x}."],
          ["Mit bekannten Nullstellen ist P(x) = a(x − ({r1}))(x − ({r2}))(x − {r3})(x − {r4}).", "P(0) = a · ({r1}) · ({r2}) · (−{r3}) · (−{r4}) = a · {=r1*r2*r3*r4}.", "a · {=r1*r2*r3*r4} = {c} ⇒ a = {x}."])),
      K({ u: { min: 1, max: 4 }, w: { min: 2, max: 7 }, x: "u + w", d1: "u * w", d2: "u * u + w * w", d3: "w - u", d4: "2 * (u + w)" }, ["w > u"],
        T("Şekilde grafiği verilen P(x) = x⁴ − {=u*u+w*w}x² + {=u*u*w*w} polinomunun pozitif köklerinin toplamı kaçtır?",
          "What is the sum of the positive roots of P(x) = x⁴ − {=u*u+w*w}x² + {=u*u*w*w}, whose graph is shown?",
          "Wie groß ist die Summe der positiven Nullstellen von P(x) = x⁴ − {=u*u+w*w}x² + {=u*u*w*w}, dessen Graph abgebildet ist?"),
        S(["x² = t denirse t² − {=u*u+w*w}t + {=u*u*w*w} = 0 olur.", "(t − {=u*u})(t − {=w*w}) = 0 ⇒ x² = {=u*u} veya x² = {=w*w}.", "Kökler ±{u}, ±{w}; pozitif köklerin toplamı {u} + {w} = {x}."],
          ["Put x² = t: t² − {=u*u+w*w}t + {=u*u*w*w} = 0.", "(t − {=u*u})(t − {=w*w}) = 0 ⇒ x² = {=u*u} or x² = {=w*w}.", "Roots ±{u}, ±{w}; the positive ones add up to {u} + {w} = {x}."],
          ["Mit x² = t: t² − {=u*u+w*w}t + {=u*u*w*w} = 0.", "(t − {=u*u})(t − {=w*w}) = 0 ⇒ x² = {=u*u} oder x² = {=w*w}.", "Nullstellen ±{u}, ±{w}; die positiven ergeben {u} + {w} = {x}."])),
      K({ r1: { min: -4, max: -1 }, r2: { min: 0, max: 2 }, r3: { min: 3, max: 6 }, k: { min: -3, max: 5 }, x: "0 - (k - r1) * (k - r2) * (k - r2) * (k - r3)", d1: "(k - r1) * abs(k - r2) * (r3 - k)", d2: "x + 1", d3: "(k - r1) * (r3 - k)", d4: "2 * x" }, ["k > r1", "k < r3", "k != r2"],
        T("Şekilde grafiği verilen P(x) = −(x − a)(x − b)²(x − c) polinomunda a = {r1}, b = {r2} ve c = {r3} olarak veriliyor. P({k}) kaçtır?",
          "For the polynomial P(x) = −(x − a)(x − b)²(x − c) whose graph is shown, a = {r1}, b = {r2} and c = {r3}. What is P({k})?",
          "Für das abgebildete Polynom P(x) = −(x − a)(x − b)²(x − c) ist a = {r1}, b = {r2} und c = {r3}. Wie groß ist P({k})?"),
        S(["P({k}) = −({k} − ({r1})) · ({k} − {r2})² · ({k} − {r3}).", "= −{=k-r1} · {=(k-r2)*(k-r2)} · ({=k-r3}).", "P({k}) = {x}; değer pozitiftir, çünkü {k}, a ile c arasındadır ve başkatsayı negatiftir."],
          ["P({k}) = −({k} − ({r1})) · ({k} − {r2})² · ({k} − {r3}).", "= −{=k-r1} · {=(k-r2)*(k-r2)} · ({=k-r3}).", "P({k}) = {x}; it is positive because {k} lies between a and c and the leading coefficient is negative."],
          ["P({k}) = −({k} − ({r1})) · ({k} − {r2})² · ({k} − {r3}).", "= −{=k-r1} · {=(k-r2)*(k-r2)} · ({=k-r3}).", "P({k}) = {x}; positiv, weil {k} zwischen a und c liegt und der Leitkoeffizient negativ ist."])),
    ],
  });

  // ---------- 2) Rasyonel eşitsizlikle kurulan problemler ----------
  add({
    id: "mat-12-rasyonel-model", topic: "mat-fonksiyon", level: 2,
    ...K({ F: { min: 200, max: 2000 }, p: { min: 2, max: 10 }, dc: { min: 2, max: 10 }, c: "p + dc", x: "ceil(F / dc)", d1: "ceil(F / dc) - 1", d2: "ceil(F / c)", d3: "x + 1", d4: "ceil(F / p)" }, [],
      T("Bir atölyenin aylık sabit gideri {F} TL, her ürünün malzeme gideri {p} TL'dir. Ayda x ürün üretilirse ürün başına ortalama maliyet ({F} + {p}x) / x TL olur. Ortalama maliyetin {c} TL'yi geçmemesi için ayda en az kaç ürün üretilmelidir?",
        "A workshop has fixed monthly costs of {F} TL and material costs of {p} TL per item. Making x items a month gives an average cost of ({F} + {p}x) / x TL per item. At least how many items a month keep the average cost at or below {c} TL?",
        "Eine Werkstatt hat monatliche Fixkosten von {F} TL und Materialkosten von {p} TL pro Stück. Bei x Stück im Monat kostet ein Stück im Mittel ({F} + {p}x) / x TL. Wie viele Stück müssen mindestens hergestellt werden, damit dieser Wert höchstens {c} TL ist?"),
      S(["({F} + {p}x) / x ≤ {c}; x pozitif olduğundan iki taraf x ile çarpılabilir: {F} + {p}x ≤ {c}x.", "{F} ≤ {dc}x ⇒ x ≥ {F} / {dc}.", "x tam sayı olduğundan en az {x} ürün üretilmelidir."],
        ["({F} + {p}x) / x ≤ {c}; x is positive, so multiply by x: {F} + {p}x ≤ {c}x.", "{F} ≤ {dc}x ⇒ x ≥ {F} / {dc}.", "x is a whole number, so at least {x} items."],
        ["({F} + {p}x) / x ≤ {c}; x ist positiv, also mit x multiplizieren: {F} + {p}x ≤ {c}x.", "{F} ≤ {dc}x ⇒ x ≥ {F} / {dc}.", "x ist ganz, also mindestens {x} Stück."])),
    // Kurgular: ortalama maliyet, ilaç derişimi, ortalama hız, seyreltme, azalan derişim
    scenarios: [
      {},
      K({ a: { min: 10, max: 40 }, k: { min: 2, max: 30 }, b: { min: 1, max: 10 }, x: "ceil(k * b / (a - k))", d1: "x + 1", d2: "ceil(k * b / a)", d3: "x + 2", d4: "b + 3" }, ["k <= a - 2", "x >= 2"],
        T("Bir ilacın kandaki derişimi, ilaç alındıktan t saat sonra C(t) = {a}t / (t + {b}) mg/L ile modelleniyor (şekil). Derişimin en az {k} mg/L olması için ilaç alındıktan sonra en az kaç tam saat geçmelidir?",
          "The blood concentration of a medicine t hours after it is taken is modelled by C(t) = {a}t / (t + {b}) mg/L (figure). At least how many whole hours must pass for the concentration to be at least {k} mg/L?",
          "Die Blutkonzentration eines Medikaments t Stunden nach der Einnahme wird durch C(t) = {a}t / (t + {b}) mg/L beschrieben (Abbildung). Wie viele volle Stunden müssen mindestens vergehen, bis sie mindestens {k} mg/L beträgt?"),
        S(["{a}t / (t + {b}) ≥ {k}; t + {b} &gt; 0 olduğundan {a}t ≥ {k}t + {=k*b}.", "{=a-k}t ≥ {=k*b} ⇒ t ≥ {=k*b} / {=a-k}.", "En az {x} tam saat geçmelidir."],
          ["{a}t / (t + {b}) ≥ {k}; since t + {b} &gt; 0, {a}t ≥ {k}t + {=k*b}.", "{=a-k}t ≥ {=k*b} ⇒ t ≥ {=k*b} / {=a-k}.", "At least {x} whole hours."],
          ["{a}t / (t + {b}) ≥ {k}; da t + {b} &gt; 0, gilt {a}t ≥ {k}t + {=k*b}.", "{=a-k}t ≥ {=k*b} ⇒ t ≥ {=k*b} / {=a-k}.", "Mindestens {x} volle Stunden."]), { unit: "saat" }),
      K({ v1: { min: 30, max: 60 }, V: { min: 35, max: 110 }, x: "ceil(V * v1 / (2 * v1 - V))", d1: "2 * V - v1", d2: "x + 1", d3: "V", d4: "x + 5" }, ["V >= v1 + 5", "V <= 2 * v1 - 10"],
        T("Bir araç bir kentten diğerine saatte {v1} km hızla gidiyor ve aynı yoldan saatte v km hızla geri dönüyor (şekil). Gidiş-dönüşteki ortalama hızın en az saatte {V} km olması için v en az kaç olmalıdır? (v bir tam sayıdır.)",
          "A car drives from one town to another at {v1} km/h and comes back on the same road at v km/h (figure). What is the smallest whole number v for which the average speed for the round trip is at least {V} km/h?",
          "Ein Auto fährt mit {v1} km/h in eine andere Stadt und auf derselben Straße mit v km/h zurück (Abbildung). Wie groß muss die ganze Zahl v mindestens sein, damit die Durchschnittsgeschwindigkeit für Hin- und Rückweg mindestens {V} km/h beträgt?"),
        S(["Yol d olsun: toplam süre d/{v1} + d/v; ortalama hız = 2d ÷ (d/{v1} + d/v) = 2 · {v1} · v / ({v1} + v).", "2 · {v1} · v / ({v1} + v) ≥ {V} ⇒ {=2*v1}v ≥ {V}v + {=V*v1} ⇒ {=2*v1-V}v ≥ {=V*v1}.", "v ≥ {=V*v1} / {=2*v1-V}; en küçük tam sayı {x}."],
          ["Let the distance be d: total time d/{v1} + d/v; average speed = 2d ÷ (d/{v1} + d/v) = 2 · {v1} · v / ({v1} + v).", "2 · {v1} · v / ({v1} + v) ≥ {V} ⇒ {=2*v1}v ≥ {V}v + {=V*v1} ⇒ {=2*v1-V}v ≥ {=V*v1}.", "v ≥ {=V*v1} / {=2*v1-V}; the smallest whole number is {x}."],
          ["Strecke d: Gesamtzeit d/{v1} + d/v; Durchschnitt = 2d ÷ (d/{v1} + d/v) = 2 · {v1} · v / ({v1} + v).", "2 · {v1} · v / ({v1} + v) ≥ {V} ⇒ {=2*v1}v ≥ {V}v + {=V*v1} ⇒ {=2*v1-V}v ≥ {=V*v1}.", "v ≥ {=V*v1} / {=2*v1-V}; kleinste ganze Zahl {x}."]), { unit: "km/sa" }),
      K({ W: { min: 2, max: 10 }, k: { min: 5, max: 20 }, y: { min: 2, max: 20 }, r: { min: 1, max: 4 }, S: "k * (W + y) - r", x: "y", d1: "y + 1", d2: "W + y", d3: "y - 1", d4: "y + 2" }, ["r < k"],
        T("{W} L suda {S} g tuz çözünmüştür. Karışıma x L saf su eklenince litre başına düşen tuz {S} / ({W} + x) gram olur. Litrede en çok {k} g tuz kalması için en az kaç litre su eklenmelidir? (x tam sayıdır.)",
          "{S} g of salt is dissolved in {W} L of water. After adding x L of pure water, the salt per litre is {S} / ({W} + x) grams. At least how many whole litres must be added for at most {k} g per litre?",
          "In {W} L Wasser sind {S} g Salz gelöst. Nach Zugabe von x L reinem Wasser sind es {S} / ({W} + x) g pro Liter. Wie viele ganze Liter müssen mindestens dazukommen, damit höchstens {k} g pro Liter bleiben?"),
        S(["{S} / ({W} + x) ≤ {k}; payda pozitif olduğundan {S} ≤ {k}({W} + x).", "{W} + x ≥ {S} / {k} ⇒ x ≥ {S} / {k} − {W}.", "En küçük tam sayı x = {x} L."],
          ["{S} / ({W} + x) ≤ {k}; the denominator is positive, so {S} ≤ {k}({W} + x).", "{W} + x ≥ {S} / {k} ⇒ x ≥ {S} / {k} − {W}.", "Smallest whole x = {x} L."],
          ["{S} / ({W} + x) ≤ {k}; der Nenner ist positiv, also {S} ≤ {k}({W} + x).", "{W} + x ≥ {S} / {k} ⇒ x ≥ {S} / {k} − {W}.", "Kleinstes ganzes x = {x} L."]), { unit: "L" }),
      K({ b: { min: 1, max: 5 }, k: { min: 1, max: 5 }, T: { min: 2, max: 12 }, a: "k * (T + b)", x: "T", d1: "T + 1", d2: "T + b", d3: "T - 1", d4: "T + 2" }, ["T - 1 > 0"],
        T("Bir boyanın kokusunun ortamdaki yoğunluğu, boyama bittikten t saat sonra C(t) = {a} / (t + {b}) birim ile modelleniyor (şekil). Yoğunluğun {k} birime ya da daha aşağıya inmesi için en az kaç saat geçmelidir?",
          "The strength of a paint smell in a room t hours after painting ends is modelled by C(t) = {a} / (t + {b}) units (figure). At least how many hours must pass for it to drop to {k} units or below?",
          "Die Stärke eines Farbgeruchs t Stunden nach dem Streichen wird durch C(t) = {a} / (t + {b}) Einheiten beschrieben (Abbildung). Wie viele Stunden müssen mindestens vergehen, bis sie auf {k} Einheiten oder weniger sinkt?"),
        S(["{a} / (t + {b}) ≤ {k}; t + {b} &gt; 0 olduğundan {a} ≤ {k}(t + {b}).", "t + {b} ≥ {a} / {k} = {=T+b} ⇒ t ≥ {T}.", "En az {x} saat geçmelidir."],
          ["{a} / (t + {b}) ≤ {k}; since t + {b} &gt; 0, {a} ≤ {k}(t + {b}).", "t + {b} ≥ {a} / {k} = {=T+b} ⇒ t ≥ {T}.", "At least {x} hours."],
          ["{a} / (t + {b}) ≤ {k}; da t + {b} &gt; 0, gilt {a} ≤ {k}(t + {b}).", "t + {b} ≥ {a} / {k} = {=T+b} ⇒ t ≥ {T}.", "Mindestens {x} Stunden."]), { unit: "saat" }),
    ],
  });

  // ---------- 3) Rasyonel fonksiyonun asimptotları ----------
  add({
    id: "mat-12-asimptot", topic: "mat-analiz", level: 2,
    ...K({ a: { min: 1, max: 6 }, p: { min: 1, max: 8 }, b: { min: 1, max: 9 }, k: "a * p + b", x: "p + a", d1: "p * a", d2: "p + a + 1", d3: "b + p", d4: "a + 2 * p" }, [],
      T("f(x) = ({if:a == 1||{a}}x + {b}) / (x − {p}) fonksiyonunun dikey asimptotu x = m, yatay asimptotu y = n doğrusudur (şekil). m + n kaçtır?",
        "The function f(x) = ({if:a == 1||{a}}x + {b}) / (x − {p}) has vertical asymptote x = m and horizontal asymptote y = n (figure). What is m + n?",
        "Die Funktion f(x) = ({if:a == 1||{a}}x + {b}) / (x − {p}) hat die senkrechte Asymptote x = m und die waagerechte Asymptote y = n (Abbildung). Wie groß ist m + n?"),
      S(["Payda x = {p} için sıfır olur; pay orada {k} olduğundan sadeleşme yoktur: x → {p} iken |f(x)| sınırsız büyür, m = {p}.", "x sınırsız büyürken f(x) = ({a} + {b}/x) / (1 − {p}/x) ifadesi {a} sayısına yaklaşır: n = {a}.", "m + n = {x}."],
        ["The denominator is zero at x = {p}; the numerator is {k} there, so nothing cancels: |f(x)| grows without bound as x → {p}, m = {p}.", "As x grows, f(x) = ({a} + {b}/x) / (1 − {p}/x) approaches {a}: n = {a}.", "m + n = {x}."],
        ["Der Nenner ist bei x = {p} null; der Zähler ist dort {k}, es kürzt sich nichts: |f(x)| wächst für x → {p} unbeschränkt, m = {p}.", "Für große x nähert sich f(x) = ({a} + {b}/x) / (1 − {p}/x) dem Wert {a}: n = {a}.", "m + n = {x}."])),
    // Kurgular: asimptotların toplamı, asimptot ve bir noktadan değer, dikey asimptot sayısı, asimptotlarla eksenler arasındaki dikdörtgen, denklem çözümü
    scenarios: [
      {},
      K({ p: { min: 1, max: 5 }, q: { min: 2, max: 6 }, j: { min: 1, max: 4 }, k: "p * j", y0: "q - j", x: "q + p * j", d1: "q + j", d2: "p * j", d3: "x + 1", d4: "q + p + j" }, ["q > j"],
        T("Şekilde grafiği verilen f(x) = (ax + b) / (x − c) fonksiyonunun asimptotları x = {p} ve y = {q} doğrularıdır. Grafik (0, {y0}) noktasından geçtiğine göre f({=p+1}) kaçtır?",
          "The graph of f(x) = (ax + b) / (x − c) is shown; its asymptotes are x = {p} and y = {q}. The graph passes through (0, {y0}). What is f({=p+1})?",
          "Der Graph von f(x) = (ax + b) / (x − c) ist abgebildet; die Asymptoten sind x = {p} und y = {q}. Er geht durch (0, {y0}). Wie groß ist f({=p+1})?"),
        S(["Asimptotlar x = {p}, y = {q} olduğundan f(x) = {q} + k / (x − {p}) biçiminde yazılır.", "(0, {y0}): {y0} = {q} + k / (−{p}) ⇒ k = {k}.", "f({=p+1}) = {q} + {k} / 1 = {x}."],
          ["With asymptotes x = {p} and y = {q}, f(x) = {q} + k / (x − {p}).", "(0, {y0}): {y0} = {q} + k / (−{p}) ⇒ k = {k}.", "f({=p+1}) = {q} + {k} / 1 = {x}."],
          ["Mit den Asymptoten x = {p} und y = {q} ist f(x) = {q} + k / (x − {p}).", "(0, {y0}): {y0} = {q} + k / (−{p}) ⇒ k = {k}.", "f({=p+1}) = {q} + {k} / 1 = {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, e: { min: 1, max: 9 }, i: { min: 1, max: 4 }, c: "pick(i, a, b, e, 11)", x: "if(i <= 3, 2, 3)", d1: "5 - x", d2: "1", d3: "4", d4: "6" }, ["a < b", "b < e"],
        T("f(x) = (x − {c}) / ((x − {a})(x − {b})(x − {e})) fonksiyonunun grafiğinin kaç tane dikey asimptotu vardır?",
          "How many vertical asymptotes does the graph of f(x) = (x − {c}) / ((x − {a})(x − {b})(x − {e})) have?",
          "Wie viele senkrechte Asymptoten hat der Graph von f(x) = (x − {c}) / ((x − {a})(x − {b})(x − {e}))?"),
        S(["Payda {a}, {b} ve {e} noktalarında sıfır olur.", "{if:i <= 3|x = {c} noktasında pay da sıfırdır; (x − {c}) çarpanı sadeleşir ve orada asimptot değil, grafikte boşluk vardır.|Pay bu noktaların hiçbirinde sıfır olmaz.}", "Dikey asimptot sayısı {x}."],
          ["The denominator is zero at {a}, {b} and {e}.", "{if:i <= 3|At x = {c} the numerator is zero too; the factor (x − {c}) cancels, leaving a hole, not an asymptote.|The numerator is not zero at any of these points.}", "Number of vertical asymptotes: {x}."],
          ["Der Nenner ist bei {a}, {b} und {e} null.", "{if:i <= 3|Bei x = {c} ist auch der Zähler null; (x − {c}) kürzt sich, dort ist eine Lücke, keine Asymptote.|Der Zähler ist an keiner dieser Stellen null.}", "Anzahl senkrechter Asymptoten: {x}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 1, max: 9 }, x: "p * q", d1: "p + q", d2: "2 * (p + q)", d3: "p * q + p", d4: "(p + 1) * q" }, ["p * q > 2"],
        T("f(x) = ({if:q == 1||{q}}x − {=p*q-2}) / (x − {p}) fonksiyonunun dikey ve yatay asimptotları, koordinat eksenleriyle birlikte bir dikdörtgen sınırlar (şekil). Bu dikdörtgenin alanı kaç birimkaredir?",
          "The vertical and horizontal asymptotes of f(x) = ({if:q == 1||{q}}x − {=p*q-2}) / (x − {p}) bound a rectangle together with the coordinate axes (figure). What is its area in square units?",
          "Die senkrechte und die waagerechte Asymptote von f(x) = ({if:q == 1||{q}}x − {=p*q-2}) / (x − {p}) begrenzen mit den Koordinatenachsen ein Rechteck (Abbildung). Wie groß ist seine Fläche in Flächeneinheiten?"),
        S(["Dikey asimptot x = {p} (pay orada 2 olduğu için sadeleşme yoktur).", "Yatay asimptot y = {q} (en yüksek dereceli terimlerin katsayıları oranı).", "Dikdörtgenin kenarları {p} ve {q}: alan = {x}."],
          ["Vertical asymptote x = {p} (the numerator is 2 there, so nothing cancels).", "Horizontal asymptote y = {q} (ratio of the leading coefficients).", "The rectangle has sides {p} and {q}: area = {x}."],
          ["Senkrechte Asymptote x = {p} (der Zähler ist dort 2, nichts kürzt sich).", "Waagerechte Asymptote y = {q} (Verhältnis der höchsten Koeffizienten).", "Das Rechteck hat die Seiten {p} und {q}: Fläche = {x}."])),
      K({ p: { min: 1, max: 8 }, q: { min: 1, max: 8 }, k: { min: 1, max: 9 }, x: "p + k", d1: "p + k + 1", d2: "k", d3: "p + q", d4: "p * k" }, [],
        T("f(x) = {q} + {k} / (x − {p}) fonksiyonunun grafiği ve asimptotları şekilde verilmiştir. f(x) = {=q+1} denklemini sağlayan x değeri kaçtır?",
          "The graph of f(x) = {q} + {k} / (x − {p}) and its asymptotes are shown. Which x satisfies f(x) = {=q+1}?",
          "Der Graph von f(x) = {q} + {k} / (x − {p}) und seine Asymptoten sind abgebildet. Welches x erfüllt f(x) = {=q+1}?"),
        S(["{q} + {k} / (x − {p}) = {=q+1} ⇒ {k} / (x − {p}) = 1.", "x − {p} = {k} (x ≠ {p}).", "x = {x}."],
          ["{q} + {k} / (x − {p}) = {=q+1} ⇒ {k} / (x − {p}) = 1.", "x − {p} = {k} (x ≠ {p}).", "x = {x}."],
          ["{q} + {k} / (x − {p}) = {=q+1} ⇒ {k} / (x − {p}) = 1.", "x − {p} = {k} (x ≠ {p}).", "x = {x}."])),
    ],
  });
})();
