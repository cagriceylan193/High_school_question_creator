// MATEMATİK · 9. sınıf (Maarif MAT.9.2 nicelikler ve değişimler: doğrusal fonksiyon; eğim, artan ve azalan
// olma, sıfır, işaret), kolay düzey: tablodan ve grafikten doğrusal fonksiyonun sıfırı, verilen değerlerden kural
// ve yeni değer, eğimin işaretinden artan, azalan ve sabit fonksiyon (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-fonksiyon-kolay-uc.js doğrusal fonksiyonu iki noktadan
// kurar, sıfırı ve değerleri tam sayılarda tarayarak bulur, artan ve azalan olmayı değerleri karşılaştırarak sınar.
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
  const eksi = (v) => String(v).replace("-", "−");
  const katsayi = (c) => (c < 0 ? "−" : "") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + "x";

  const SEKIL = {
    "mat-9-dogrusal-sifir-kolay": [
      (v, f) => tablo(f, [["x", 0, 1, 2, 3], ["f(x)", eksi(-v.a * v.r), eksi(v.a * (1 - v.r)), eksi(v.a * (2 - v.r)), eksi(v.a * (3 - v.r))]]),
      (v, f) => kutu(f, ["f(x) = " + v.a + "x − " + v.a * v.r1, "g(x) = " + v.c + "x − " + v.c * v.r2]),
      (v, f) => grafik(f, [[(x) => v.m * (x - v.r), -1, v.r + 3]], { x: [-1, v.r + 3], y: [-3 * v.m - 1, 2 * v.m + 1], nokta: [[v.r - 2, -2 * v.m, "A(" + (v.r - 2) + ", −" + 2 * v.m + ")"], [v.r + 1, v.m, "B(" + (v.r + 1) + ", " + v.m + ")"]], not: L(f, "f doğrusal fonksiyonu", "linear function f", "lineare Funktion f") }),
      (v, f) => kutu(f, ["h(t) = −" + v.D + " + " + v.v + "t", L(f, "h: yüzeye göre konum (m)", "h: position relative to the surface (m)", "h: Lage zur Oberfläche (m)"), L(f, "t: dakika", "t: minutes", "t: Minuten")]),
      (v, f) => kutu(f, ["f(x) = " + v.a + "x + b", "f(" + v.r + ") = 0"]),
    ],
    "mat-9-dogrusal-kural-kolay": [
      (v, f) => kutu(f, ["f(1) = " + (v.a + v.b), "f(3) = " + (3 * v.a + v.b), L(f, "f doğrusal", "f is linear", "f ist linear")]),
      (v, f) => grafik(f, [[(x) => v.m * x + v.b, -2, 3]], { x: [-2, 3], y: [Math.min(-1, -2 * v.m + v.b - 1), 3 * v.m + v.b + 1], tik: true, not: "f(x) = ax + b" }),
      (v, f) => tablo(f, [[L(f, "hafta", "week", "Woche"), v.t1, v.t2], [L(f, "boy (cm)", "height (cm)", "Höhe (cm)"), v.a * v.t1 + v.b, v.a * v.t2 + v.b]]),
      (v, f) => kutu(f, ["f(x + 1) = f(x) + " + v.a, "f(0) = " + v.b]),
      (v, f) => kutu(f, ["f(0) + f(1) = " + (2 * v.b + v.a), "f(1) − f(0) = " + v.a, "f(x) = ax + b"]),
    ],
    "mat-9-artan-azalan-kolay": [
      (v, f) => kutu(f, ["f₁(x) = " + katsayi(v.s1) + " + 2", "f₂(x) = " + katsayi(v.s2) + " − 1", "f₃(x) = " + katsayi(v.s3) + " + 5", "f₄(x) = " + katsayi(v.s4) + " − 4"]),
      (v, f) => grafik(f, [[(x) => -2 + (6 * x) / v.p, 0, v.p], [(x) => 4 - (6 * (x - v.p)) / (v.q - v.p), v.p, v.q], [() => -2, v.q, 11]], { x: [-1, 11], y: [-3, 5], tik: true, not: L(f, "f fonksiyonunun grafiği", "graph of f", "Graph von f") }),
      (v, f) => kutu(f, ["f(x) = (k − " + v.a + ")x + 1", "g(x) = (" + v.b + " − k)x + 2", L(f, "f ve g artan", "f and g increasing", "f und g steigend")]),
      (v, f) => kutu(f, ["f(x) = (m − " + v.c + ")x + " + v.d, L(f, "f sabit fonksiyon", "f is a constant function", "f ist konstant")]),
      (v, f) => kutu(f, ["f(x) = ax + " + v.c, L(f, "f artan", "f increasing", "f steigend"), "f(" + v.t + ") < " + (v.c + v.t * v.u)]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Doğrusal fonksiyonun sıfırı ----------
  add({
    id: "mat-9-dogrusal-sifir-kolay", topic: "mat-fonksiyon", level: 1,
    ...K({ a: { min: 2, max: 4 }, r: { min: 4, max: 9 }, x: "r", d1: "a * r", d2: "r + 1", d3: "r - 1", d4: "a" }, [],
      T("Tablodaki değerler f(x) = ax + b doğrusal fonksiyonuna aittir. f(x) = 0 eşitliğini sağlayan x değeri kaçtır?",
        "The values in the table belong to the linear function f(x) = ax + b. Which value of x satisfies f(x) = 0?",
        "Die Werte der Tabelle gehören zur linearen Funktion f(x) = ax + b. Welcher Wert von x erfüllt f(x) = 0?"),
      S(["x bir arttıkça f(x) {a} artar; eğim a = {a}.", "b = f(0) = −{=a*r}; f(x) = {a}x − {=a*r}.", "{a}x = {=a*r} ⇒ x = {x}."],
        ["Each time x grows by 1, f(x) grows by {a}; the slope is a = {a}.", "b = f(0) = −{=a*r}; f(x) = {a}x − {=a*r}.", "{a}x = {=a*r} ⇒ x = {x}."],
        ["Wächst x um 1, wächst f(x) um {a}; die Steigung ist a = {a}.", "b = f(0) = −{=a*r}; f(x) = {a}x − {=a*r}.", "{a}x = {=a*r} ⇒ x = {x}."])),
    // Kurgular: tablodan sıfır, iki fonksiyonun sıfırlarının toplamı, iki noktası verilen doğrunun x eksenini kestiği yer, yüzeye çıkan dalgıç, sıfırı bilinen fonksiyonda yeni değer
    scenarios: [
      {},
      K({ a: { min: 2, max: 5 }, c: { min: 2, max: 5 }, r1: { min: 1, max: 9 }, r2: { min: 1, max: 9 }, x: "r1 + r2", d1: "a * r1 + c * r2", d2: "r1 * r2", d3: "r1 + r2 + 1", d4: "abs(r1 - r2) + a" }, ["a != c"],
        T("Şekildeki f ve g fonksiyonlarının sıfırlarının toplamı kaçtır?",
          "What is the sum of the zeros of the functions f and g in the figure?",
          "Wie groß ist die Summe der Nullstellen der Funktionen f und g der Abbildung?"),
        S(["f(x) = 0 ⇒ {a}x = {=a*r1} ⇒ x = {r1}.", "g(x) = 0 ⇒ {c}x = {=c*r2} ⇒ x = {r2}.", "Toplam {r1} + {r2} = {x}."],
          ["f(x) = 0 ⇒ {a}x = {=a*r1} ⇒ x = {r1}.", "g(x) = 0 ⇒ {c}x = {=c*r2} ⇒ x = {r2}.", "Sum {r1} + {r2} = {x}."],
          ["f(x) = 0 ⇒ {a}x = {=a*r1} ⇒ x = {r1}.", "g(x) = 0 ⇒ {c}x = {=c*r2} ⇒ x = {r2}.", "Summe {r1} + {r2} = {x}."])),
      K({ m: { min: 1, max: 3 }, r: { min: 3, max: 8 }, x: "r", d1: "r - 2", d2: "r + 1", d3: "3 * m", d4: "r + 2" }, [],
        T("Şekildeki doğrusal fonksiyonun grafiği A ve B noktalarından geçmektedir. Grafik x eksenini hangi noktada keser?",
          "The graph of the linear function in the figure passes through A and B. At which x does it cross the x-axis?",
          "Der Graph der linearen Funktion geht durch A und B. Bei welchem x schneidet er die x-Achse?"),
        S(["Eğim ({m} − (−{=2*m})) / 3 = {m}.", "B noktasından sola doğru y her birimde {m} azalır; y = 0 için 1 birim sola gidilir.", "Kesim noktası x = {x}."],
          ["Slope ({m} − (−{=2*m})) / 3 = {m}.", "Moving left from B, y drops by {m} per unit; y = 0 is reached one unit to the left.", "It crosses at x = {x}."],
          ["Steigung ({m} − (−{=2*m})) / 3 = {m}.", "Von B nach links sinkt y je Einheit um {m}; y = 0 liegt eine Einheit links.", "Schnittstelle x = {x}."])),
      K({ v: { min: 2, max: 5 }, D: { min: 6, max: 40 }, x: "D / v", d1: "D", d2: "D * v", d3: "D / v + 1", d4: "D - v" }, ["D % v == 0"],
        T("Bir dalgıcın t dakika sonraki konumu, deniz yüzeyine göre h(t) metredir (şekil). Dalgıç kaçıncı dakikada yüzeye çıkar?",
          "A diver's position after t minutes is h(t) metres relative to the sea surface (figure). After how many minutes does the diver reach the surface?",
          "Die Lage eines Tauchers nach t Minuten ist h(t) Meter relativ zur Meeresoberfläche (Abbildung). Nach wie vielen Minuten erreicht er die Oberfläche?"),
        S(["Yüzeyde konum 0'dır: h(t) = 0.", "{v}t = {D}.", "t = {x} dakika."],
          ["At the surface the position is 0: h(t) = 0.", "{v}t = {D}.", "t = {x} minutes."],
          ["An der Oberfläche ist die Lage 0: h(t) = 0.", "{v}t = {D}.", "t = {x} Minuten."])),
      K({ a: { min: 2, max: 6 }, r: { min: 1, max: 8 }, t: { min: 1, max: 9 }, k: "r + t", x: "a * t", d1: "a * k", d2: "a * k + a * r", d3: "t", d4: "a * t + a" }, [],
        T("Şekildeki doğrusal fonksiyonun sıfırı {r} olduğuna göre f({k}) kaçtır?",
          "The linear function in the figure has zero {r}. What is f({k})?",
          "Die lineare Funktion der Abbildung hat die Nullstelle {r}. Wie groß ist f({k})?"),
        S(["f({r}) = 0 ⇒ {=a*r} + b = 0, b = −{=a*r}.", "f({k}) = {=a*k} − {=a*r}.", "f({k}) = {x}."],
          ["f({r}) = 0 ⇒ {=a*r} + b = 0, b = −{=a*r}.", "f({k}) = {=a*k} − {=a*r}.", "f({k}) = {x}."],
          ["f({r}) = 0 ⇒ {=a*r} + b = 0, b = −{=a*r}.", "f({k}) = {=a*k} − {=a*r}.", "f({k}) = {x}."])),
    ],
  });

  // ---------- 2) Değerlerden kural ----------
  add({
    id: "mat-9-dogrusal-kural-kolay", topic: "mat-fonksiyon", level: 1,
    ...K({ a: { min: 2, max: 7 }, b: { min: 1, max: 12 }, x: "5 * a + b", d1: "4 * a + b", d2: "3 * a + b", d3: "5 * a", d4: "6 * a + b" }, [],
      T("Şekildeki bilgilere göre f(5) kaçtır?",
        "Using the information in the figure, what is f(5)?",
        "Wie groß ist f(5) nach den Angaben der Abbildung?"),
      S(["x 1'den 3'e iki artınca f {=2*a} artar; eğim {a}.", "x 3'ten 5'e de iki artar; f yine {=2*a} artar.", "f(5) = {=3*a+b} + {=2*a} = {x}."],
        ["When x goes from 1 to 3, f grows by {=2*a}; the slope is {a}.", "From 3 to 5 x grows by two again, so f grows by {=2*a} again.", "f(5) = {=3*a+b} + {=2*a} = {x}."],
        ["Von x = 1 bis 3 wächst f um {=2*a}; die Steigung ist {a}.", "Von 3 bis 5 wächst x wieder um zwei, f also wieder um {=2*a}.", "f(5) = {=3*a+b} + {=2*a} = {x}."])),
    // Kurgular: iki değerden ileri değer, kareli grafikten katsayıların çarpımı, haftalık uzayan bitkinin başlangıç boyu, sabit artışla değer, toplam ve farktan değer
    scenarios: [
      {},
      K({ m: { min: 1, max: 3 }, b: { min: 1, max: 4 }, x: "m * b", d1: "m + b", d2: "b", d3: "m * b + 1", d4: "m * b + m" }, ["m != b"],
        T("Grafiği şekilde verilen f(x) = ax + b fonksiyonu için a · b çarpımı kaçtır?",
          "For f(x) = ax + b with the graph in the figure, what is a · b?",
          "Wie groß ist a · b für f(x) = ax + b mit dem Graphen der Abbildung?"),
        S(["Grafik y eksenini {b} noktasında keser: b = {b}.", "x bir arttıkça y {m} artar: a = {m}.", "a · b = {x}."],
          ["The graph meets the y-axis at {b}: b = {b}.", "Each time x grows by 1, y grows by {m}: a = {m}.", "a · b = {x}."],
          ["Der Graph schneidet die y-Achse bei {b}: b = {b}.", "Wächst x um 1, wächst y um {m}: a = {m}.", "a · b = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: 3, max: 20 }, t1: { min: 1, max: 3 }, g: { min: 2, max: 5 }, t2: "t1 + g", x: "b", d1: "a * t1 + b", d2: "b + a", d3: "b - a", d4: "a * t2 + b" }, ["b > a"],
        T("Bir fidenin boyu her hafta aynı miktarda uzuyor; ölçümler tablodadır. Fide ilk dikildiğinde kaç cm idi?",
          "A seedling grows by the same amount each week; the measurements are in the table. How tall was it when planted?",
          "Ein Setzling wächst jede Woche gleich viel; die Messwerte stehen in der Tabelle. Wie hoch war er beim Pflanzen?"),
        S(["{g} haftada {=a*g} cm uzamış; haftada {a} cm.", "{t1}. haftadan geriye {t1} hafta gidilir: {=a*t1+b} − {=a*t1}.", "Başlangıç boyu {x} cm."],
          ["In {g} weeks it grew {=a*g} cm, so {a} cm per week.", "Go back {t1} weeks from week {t1}: {=a*t1+b} − {=a*t1}.", "Initial height {x} cm."],
          ["In {g} Wochen wuchs er {=a*g} cm, also {a} cm pro Woche.", "Von Woche {t1} {t1} Wochen zurück: {=a*t1+b} − {=a*t1}.", "Anfangshöhe {x} cm."])),
      K({ a: { min: 2, max: 9 }, b: { min: 1, max: 15 }, n: { min: 4, max: 12 }, x: "b + a * n", d1: "a * n", d2: "b + a * (n - 1)", d3: "b * n", d4: "b + a * n + a" }, [],
        T("Şekildeki koşulları sağlayan f fonksiyonu için f({n}) kaçtır?",
          "For the function f satisfying the conditions in the figure, what is f({n})?",
          "Wie groß ist f({n}) für die Funktion f mit den Bedingungen der Abbildung?"),
        S(["x her bir arttığında f(x) {a} artar.", "0'dan {n} değerine {n} adım vardır: f({n}) = {b} + {n} · {a}.", "f({n}) = {x}."],
          ["Each time x grows by 1, f(x) grows by {a}.", "There are {n} steps from 0 to {n}: f({n}) = {b} + {n} · {a}.", "f({n}) = {x}."],
          ["Wächst x um 1, wächst f(x) um {a}.", "Von 0 bis {n} sind es {n} Schritte: f({n}) = {b} + {n} · {a}.", "f({n}) = {x}."])),
      K({ a: { min: 1, max: 8 }, b: { min: 1, max: 12 }, x: "3 * a + b", d1: "3 * a", d2: "a + b", d3: "2 * a + b", d4: "3 * a + 2 * b" }, [],
        T("Şekilde f(x) = ax + b doğrusal fonksiyonuna ait iki bilgi verilmiştir. f(3) kaçtır?",
          "The figure gives two facts about the linear function f(x) = ax + b. What is f(3)?",
          "Die Abbildung nennt zwei Angaben zur linearen Funktion f(x) = ax + b. Wie groß ist f(3)?"),
        S(["f(1) − f(0) = a = {a}.", "f(0) + f(1) = 2b + a = {=2*b+a} ⇒ b = {b}.", "f(3) = 3 · {a} + {b} = {x}."],
          ["f(1) − f(0) = a = {a}.", "f(0) + f(1) = 2b + a = {=2*b+a} ⇒ b = {b}.", "f(3) = 3 · {a} + {b} = {x}."],
          ["f(1) − f(0) = a = {a}.", "f(0) + f(1) = 2b + a = {=2*b+a} ⇒ b = {b}.", "f(3) = 3 · {a} + {b} = {x}."])),
    ],
  });

  // ---------- 3) Artan, azalan ve sabit ----------
  add({
    id: "mat-9-artan-azalan-kolay", topic: "mat-fonksiyon", level: 1,
    ...K({ j1: { min: 1, max: 6 }, j2: { min: 1, max: 6 }, j3: { min: 1, max: 6 }, j4: { min: 1, max: 6 }, s1: "pick(j1, -3, -2, -1, 1, 2, 3)", s2: "pick(j2, -3, -2, -1, 1, 2, 3)", s3: "pick(j3, -3, -2, -1, 1, 2, 3)", s4: "pick(j4, -3, -2, -1, 1, 2, 3)", x: "if(j1 >= 4, 1, 0) + if(j2 >= 4, 1, 0) + if(j3 >= 4, 1, 0) + if(j4 >= 4, 1, 0)", d1: "x % 5 + 1", d2: "(x + 1) % 5 + 1", d3: "(x + 2) % 5 + 1", d4: "(x + 3) % 5 + 1" }, ["x >= 1", "x <= 3"],
      T("Şekildeki dört doğrusal fonksiyondan kaç tanesi artandır?",
        "How many of the four linear functions in the figure are increasing?",
        "Wie viele der vier linearen Funktionen der Abbildung sind steigend?"),
      S(["f(x) = ax + b fonksiyonu a > 0 ise artan, a < 0 ise azalandır.", "Her fonksiyonda yalnız x'in katsayısının işaretine bakılır; sabit terim önemli değildir.", "Artan fonksiyon sayısı {x}."],
        ["f(x) = ax + b is increasing if a > 0 and decreasing if a < 0.", "Only the sign of the coefficient of x matters; the constant term does not.", "Number of increasing functions {x}."],
        ["f(x) = ax + b ist steigend für a > 0 und fallend für a < 0.", "Nur das Vorzeichen des Koeffizienten von x zählt, nicht das Absolutglied.", "Anzahl steigender Funktionen {x}."])),
    // Kurgular: eğim işaretinden artan fonksiyon sayısı, grafikte azalan aralığın uzunluğu, iki fonksiyonun birlikte artan olduğu tam sayılar, sabit fonksiyonda değer, artan fonksiyonun eğim aralığı
    scenarios: [
      {},
      K({ p: { min: 2, max: 4 }, g: { min: 2, max: 6 }, q: "p + g", x: "g", d1: "q", d2: "p", d3: "11 - q", d4: "g + 1" }, ["q <= 9"],
        T("Grafiği verilen f fonksiyonunun azalan olduğu aralığın uzunluğu kaç birimdir?",
          "How long is the interval on which the function f with the given graph is decreasing?",
          "Wie lang ist das Intervall, auf dem die Funktion f mit dem gegebenen Graphen fällt?"),
        S(["Grafik x = {p} noktasına kadar yükselir, sonra x = {q} noktasına kadar alçalır, ardından yatay kalır.", "Azalan aralık [{p}, {q}].", "Uzunluk {q} − {p} = {x} birim."],
          ["The graph rises up to x = {p}, then falls until x = {q}, and is flat after that.", "The decreasing interval is [{p}, {q}].", "Length {q} − {p} = {x} units."],
          ["Der Graph steigt bis x = {p}, fällt bis x = {q} und bleibt danach waagerecht.", "Das fallende Intervall ist [{p}, {q}].", "Länge {q} − {p} = {x} Einheiten."])),
      K({ a: { min: 1, max: 6 }, gap: { min: 3, max: 10 }, b: "a + gap", x: "gap - 1", d1: "gap + 1", d2: "gap", d3: "b", d4: "gap - 2" }, [],
        T("Şekildeki f ve g fonksiyonlarının ikisi de artan olduğuna göre k'nin alabileceği kaç tam sayı değeri vardır?",
          "Both f and g in the figure are increasing. How many integer values can k take?",
          "f und g der Abbildung sind beide steigend. Wie viele ganzzahlige Werte kann k annehmen?"),
        S(["f artan ⇒ k − {a} > 0 ⇒ k > {a}.", "g artan ⇒ {b} − k > 0 ⇒ k < {b}.", "{a} < k < {b} aralığında {x} tam sayı vardır."],
          ["f increasing ⇒ k − {a} > 0 ⇒ k > {a}.", "g increasing ⇒ {b} − k > 0 ⇒ k < {b}.", "There are {x} integers with {a} < k < {b}."],
          ["f steigend ⇒ k − {a} > 0 ⇒ k > {a}.", "g steigend ⇒ {b} − k > 0 ⇒ k < {b}.", "Für {a} < k < {b} gibt es {x} ganze Zahlen."])),
      K({ c: { min: 2, max: 9 }, d: { min: 2, max: 20 }, k: { min: 2, max: 9 }, x: "d + c", d1: "d", d2: "c", d3: "d + c * k", d4: "d + c + k" }, ["c != d"],
        T("Şekildeki f sabit fonksiyon olduğuna göre f({k}) + m toplamı kaçtır?",
          "The function f in the figure is constant. What is f({k}) + m?",
          "Die Funktion f der Abbildung ist konstant. Wie groß ist f({k}) + m?"),
        S(["Sabit fonksiyonda x'in katsayısı 0'dır: m − {c} = 0, m = {c}.", "f(x) = {d} olduğundan f({k}) = {d}.", "f({k}) + m = {d} + {c} = {x}."],
          ["A constant function has x-coefficient 0: m − {c} = 0, m = {c}.", "Since f(x) = {d}, f({k}) = {d}.", "f({k}) + m = {d} + {c} = {x}."],
          ["Bei einer konstanten Funktion ist der Koeffizient von x null: m − {c} = 0, m = {c}.", "Wegen f(x) = {d} ist f({k}) = {d}.", "f({k}) + m = {d} + {c} = {x}."])),
      K({ u: { min: 3, max: 9 }, t: { min: 2, max: 5 }, c: { min: 1, max: 9 }, x: "u - 1", d1: "u", d2: "u + 1", d3: "u - 2", d4: "t * u" }, [],
        T("Şekildeki koşulları sağlayan f fonksiyonunda a'nın alabileceği kaç tam sayı değeri vardır?",
          "For the function f satisfying the conditions in the figure, how many integer values can a take?",
          "Wie viele ganzzahlige Werte kann a bei der Funktion f mit den Bedingungen der Abbildung annehmen?"),
        S(["f artan ⇒ a > 0.", "f({t}) = {t}a + {c} < {=c+t*u} ⇒ {t}a < {=t*u} ⇒ a < {u}.", "0 < a < {u} aralığında {x} tam sayı vardır."],
          ["f increasing ⇒ a > 0.", "f({t}) = {t}a + {c} < {=c+t*u} ⇒ {t}a < {=t*u} ⇒ a < {u}.", "There are {x} integers with 0 < a < {u}."],
          ["f steigend ⇒ a > 0.", "f({t}) = {t}a + {c} < {=c+t*u} ⇒ {t}a < {=t*u} ⇒ a < {u}.", "Für 0 < a < {u} gibt es {x} ganze Zahlen."])),
    ],
  });
})();
