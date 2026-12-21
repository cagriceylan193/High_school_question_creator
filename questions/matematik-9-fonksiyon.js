// MATEMATİK · 9. sınıf (Maarif MAT.9.2 Nicelikler ve değişimler, MAT.9.8 Veriden olasılığa): doğrusal fonksiyon grafiği,
// mutlak değer fonksiyonu grafiği, geometrik olasılık (şekilli) (#249). Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Şekiller ölçekli değildir; verilenleri ve soruyu gösterir.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-fonksiyon.js
// doğruyu iki noktasından kurarak, mutlak değer fonksiyonunu tam sayılarda tarayarak ve bölgeleri ince ızgarada sayarak yeniden hesaplar.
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
  // doğru: y = m x + n; xa..xb aralığında çizilir; noktalar işaretlenir; yazilar matematik koordinatında
  const dogru = (f, m, n, xa, xb, o) => {
    const N = { _L1: [xa, m * xa + n], _L2: [xb, m * xb + n], ...o.noktalar };
    const ys = Object.values(N).map((p) => p[1]), xs = Object.values(N).map((p) => p[0]);
    return f.geoSahne({ noktalar: N, kenarlar: [{ s: ["_L1", "_L2"] }, ...(o.kenarlar || [])], dolgu: o.dolgu || [], acilar: o.acilar || [], isaret: Object.keys(o.noktalar).filter((k) => k[0] !== "_"), yazi: o.yazi || [], konum: o.konum || {},
      eksen: { xmin: Math.min(0, ...xs) - 0.8, xmax: Math.max(0, ...xs) + 0.8, ymin: Math.min(0, ...ys) - 0.8, ymax: Math.max(0, ...ys) + 0.8 }, w: 300, h: 220 });
  };
  // y = a|x − h| + c, V biçimi
  const vGrafik = (f, a, h, c, gen, o) => {
    const N = { _S: [h - gen, a * gen + c], _T: [h, c], _R: [h + gen, a * gen + c], ...(o.noktalar || {}) };
    const ys = Object.values(N).map((p) => p[1]), xs = Object.values(N).map((p) => p[0]);
    return f.geoSahne({ noktalar: N, kenarlar: [["_S", "_T"], ["_T", "_R"], ...(o.kenarlar || [])], dolgu: o.dolgu || [], isaret: o.isaret || [], yazi: o.yazi || [], konum: o.konum || {},
      eksen: { xmin: Math.min(0, ...xs) - 0.8, xmax: Math.max(0, ...xs) + 0.8, ymin: Math.min(0, ...ys) - 0.8, ymax: Math.max(0, ...ys) + 0.8 }, w: 300, h: 220 });
  };
  const ki = (p, q) => "(" + p + ", " + q + ")";

  const SEKIL = {
    "mat-9-dogrusal-grafik": [
      // şematik: eksen kesişimleri (−2, 0) ve (0, 2.5); yazılar gerçek değerleri gösterir
      (v, f) => dogru(f, 1.25, 2.5, -2.8, 1.6, { noktalar: { A: [-2, 0], B: [0, 2.5] }, yazi: [{ p: [-2, -0.45], et: "−" + v.a }, { p: [-0.45, 2.5], et: f.n(v.b) }, { p: [1.25, 4.45], et: "y = f(x)" }], konum: { A: [-6, -12], B: [12, 4] } }),
      (v, f) => dogru(f, 1.25, 2.5, -2.8, 1.6, { noktalar: { A: [-2, 0], B: [0, 2.5], _O: [0, 0] }, kenarlar: [], yazi: [{ p: [-2, -0.45], et: "−" + v.a }, { p: [-0.45, 2.5], et: f.n(v.b) }], acilar: [{ k: ["_O", "A", "B"], et: "" }], konum: { A: [-6, -12], B: [12, 4] } }),
      (v, f) => dogru(f, 1.25, 2.5, -2.8, 1.2, { noktalar: { A: [-2, 0], B: [0, 2.5], _O: [0, 0] }, dolgu: [{ p: ["A", "_O", "B"], cls: "liq" }], yazi: [{ p: [-2, -0.45], et: "−" + v.a }, { p: [-0.45, 2.5], et: f.n(v.b) }], konum: { A: [-6, -12], B: [12, 4] } }),
      (v, f) => dogru(f, 1.25, 2.5, -2.5, 2.4, { noktalar: { _A: [-2, 0], B: [0, 2.5], P: [1.6, 4.5], _Px: [1.6, 0], _Py: [0, 4.5] }, kenarlar: [{ s: ["P", "_Px"], kesik: true }, { s: ["P", "_Py"], kesik: true }],
        yazi: [{ p: [-2, -0.45], et: "−" + v.a }, { p: [-0.5, 2.5], et: f.n(v.b) }, { p: [-0.5, 4.5], et: f.n(v.b + v.m * v.s) }, { p: [1.6, -0.45], et: "?" }], konum: { B: [12, 4], P: [12, 0] } }),
      (v, f) => dogru(f, 0.6, 1.5, 0, 4.4, { noktalar: { _B: [0, 1.5], P: [3, 3.3], _Px: [3, 0], _Py: [0, 3.3] }, kenarlar: [{ s: ["P", "_Px"], kesik: true }, { s: ["P", "_Py"], kesik: true }],
        yazi: [{ p: [-0.55, 1.5], et: f.n(v.n) }, { p: [-0.55, 3.3], et: f.n(v.n + v.m * v.d) }, { p: [3, -0.4], et: f.n(v.d) }], konum: { P: [12, 0] } }),
    ],
    "mat-9-mutlak-grafik": [
      (v, f) => vGrafik(f, 1, v.h, -v.k, v.k + 1.5, { noktalar: { A: [v.h - v.k, 0], B: [v.h + v.k, 0] }, isaret: ["A", "B"], yazi: [{ p: [v.h, -v.k - 0.7], et: ki(v.h, "−" + v.k) }], konum: { A: [-4, 14], B: [4, 14] } }),
      (v, f) => vGrafik(f, 1, v.h, -v.k, v.k + 1.5, { noktalar: { A: [v.h - v.k, 0], B: [v.h + v.k, 0], _T2: [v.h, -v.k] }, dolgu: [{ p: ["A", "_T2", "B"], cls: "liq" }], isaret: ["A", "B"], yazi: [{ p: [v.h, -v.k - 0.7], et: ki(v.h, "−" + v.k) }], konum: { A: [-4, 14], B: [4, 14] } }),
      (v, f) => vGrafik(f, 1, v.h, -v.k, v.k + 1.5, { kenarlar: [], yazi: [{ p: [v.h, -v.k - 0.8], et: "y = |x − " + v.h + "| − " + v.k }] }),
      (v, f) => vGrafik(f, 1, v.h, -v.k, v.k + 1.5, { noktalar: { _A: [v.h - v.k, 0], _B: [v.h + v.k, 0] }, kenarlar: [{ s: ["_A", "_B"], kesik: true }], yazi: [{ p: [v.h, -v.k - 0.8], et: "y = |x − " + v.h + "| − " + v.k }] }),
      (v, f) => vGrafik(f, v.a, v.h, v.c, v.h, { noktalar: { P: [0, v.a * v.h + v.c] }, isaret: ["P"], yazi: [{ p: [v.h, v.c - 0.7], et: ki(v.h, v.c) }, { p: [-0.9, v.a * v.h + v.c], et: f.n(v.a * v.h + v.c) }], konum: { P: [12, -4] } }),
    ],
    "mat-9-geometrik-olasilik": [
      (v, f) => { const a = v.s / 2, b = v.t / 2;
        return f.geoSahne({ noktalar: { _1: [-a, -a], _2: [a, -a], _3: [a, a], _4: [-a, a], _5: [-b, -b], _6: [b, -b], _7: [b, b], _8: [-b, b] }, dolgu: [{ p: ["_5", "_6", "_7", "_8"], cls: "liq" }], kenarlar: [["_1", "_2"], ["_2", "_3"], ["_3", "_4"], ["_4", "_1"], ["_5", "_6"], ["_6", "_7"], ["_7", "_8"], ["_8", "_5"]],
          etiket: [{ s: ["_1", "_2"], et: f.n(v.s) }, { s: ["_5", "_6"], et: f.n(v.t), taraf: 1 }], w: 240, h: 200 }); },
      (v, f) => f.geoSahne({ noktalar: { _A: [0, 0], _B: [v.L, 0], _C: [v.p, 0], _D: [v.q, 0], _C1: [v.p, 0.012 * v.L], _D1: [v.q, 0.012 * v.L], _C0: [v.p, -0.012 * v.L], _D0: [v.q, -0.012 * v.L] }, kenarlar: [["_A", "_B"], { s: ["_C1", "_D1"] }, { s: ["_C0", "_D0"] }, ["_C1", "_C0"], ["_D1", "_D0"]], dolgu: [{ p: ["_C1", "_D1", "_D0", "_C0"], cls: "liq2" }], isaret: ["_A", "_B"],
        yazi: [{ p: [0, -0.06 * v.L], et: "0" }, { p: [v.L, -0.06 * v.L], et: f.n(v.L) }, { p: [v.p, -0.06 * v.L], et: f.n(v.p) }, { p: [v.q, -0.06 * v.L], et: f.n(v.q) }], w: 320, h: 90 }),
      (v, f) => f.geoSahne({ noktalar: { A: [0, v.h], B: [0, 0], C: [v.w, 0], D: [v.w, v.h], E: [v.p, 0], F: [0, v.q] }, dolgu: [{ p: ["B", "E", "F"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "F"]], konum: { E: [0, 14], F: [-14, 0] },
        etiket: [{ s: ["C", "D"], et: f.n(v.h) }, { s: ["D", "A"], et: f.n(v.w) }, { s: ["B", "E"], et: f.n(v.p) }, { s: ["F", "B"], et: f.n(v.q) }], w: 300, h: 200 }),
      (v, f) => f.geoSahne({ noktalar: { _O: [0, 0], _R: [v.R, 0], _r: [0, v.r] }, cemberler: [{ m: "_O", r: v.R, cls: "liq" }, { m: "_O", r: v.R }, { m: "_O", r: v.r, dolgu: true }], kenarlar: [{ s: ["_O", "_R"], kesik: true }, { s: ["_O", "_r"], kesik: true }],
        yazi: [{ p: [v.R / 2, -0.12 * v.R], et: f.n(v.R) }, { p: [-0.12 * v.R, v.r / 2], et: f.n(v.r) }], w: 240, h: 220 }),
      (v, f) => { const s = f.svg(300, 210), c = Math.min(240 / v.n, 170 / v.m), x0 = (300 - c * v.n) / 2, y0 = (210 - c * v.m) / 2;
        for (let i = 0; i < v.m; i++) for (let j = 0; j < v.n; j++) { const k = i * v.n + j; s.add(f.rect(x0 + j * c, y0 + i * c, c, c, (k * 7) % (v.n * v.m) < v.k ? "liq2" : "liq")); s.add(f.rect(x0 + j * c, y0 + i * c, c, c, "thin")); }
        return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Doğrusal fonksiyon grafiği ----------
  add({
    id: "mat-9-dogrusal-grafik", topic: "mat-fonksiyon", level: 1,
    ...K({ a: { min: 1, max: 5 }, b: { min: 2, max: 8 }, t: { min: 1, max: 3 }, x: "b * (t + 1)", d1: "b * t", d2: "b * (t + 2)", d3: "a * (t + 1)", d4: "b + a * t" },
      ["a != b"],
      T("Şekilde y = f(x) doğrusal fonksiyonunun grafiği verilmiştir. Grafik x eksenini −{a} noktasında, y eksenini {b} noktasında kesiyor. Buna göre f({=a*t}) kaçtır?",
        "The figure shows the graph of the linear function y = f(x). It crosses the x-axis at −{a} and the y-axis at {b}. What is f({=a*t})?",
        "Die Abbildung zeigt den Graphen der linearen Funktion y = f(x). Er schneidet die x-Achse bei −{a} und die y-Achse bei {b}. Wie groß ist f({=a*t})?"),
      S(["Eğim: ({b} − 0) / (0 − (−{a})) = {b}/{a}.", "f(x) = ({b}/{a})x + {b}.", "f({=a*t}) = ({b}/{a}) · {=a*t} + {b} = {=b*t} + {b} = {x}."],
        ["Slope: ({b} − 0) / (0 − (−{a})) = {b}/{a}.", "f(x) = ({b}/{a})x + {b}.", "f({=a*t}) = ({b}/{a}) · {=a*t} + {b} = {=b*t} + {b} = {x}."],
        ["Steigung: ({b} − 0) / (0 − (−{a})) = {b}/{a}.", "f(x) = ({b}/{a})x + {b}.", "f({=a*t}) = ({b}/{a}) · {=a*t} + {b} = {=b*t} + {b} = {x}."])),
    // Kurgular: değer bulma, eğim, eksenlerle üçgen alanı, değerden x bulma, taksi ücreti
    scenarios: [
      {},
      K({ a: { min: 1, max: 4 }, m: { min: 2, max: 4 }, b: "a * m", x: "m", d1: "1 / m", d2: "b", d3: "m + 1", d4: "a" },
        ["a != m", "a != m + 1"],
        T("Şekildeki doğrunun eksenleri kestiği noktalar (−{a}, 0) ve (0, {b}) olduğuna göre doğrunun eğimi kaçtır?",
          "The line in the figure meets the axes at (−{a}, 0) and (0, {b}). What is the slope of the line?",
          "Die Gerade in der Abbildung schneidet die Achsen in (−{a}, 0) und (0, {b}). Wie groß ist ihre Steigung?"),
        S(["Eğim = (y₂ − y₁) / (x₂ − x₁).", "({b} − 0) / (0 − (−{a})) = {b} / {a} = {x}."],
          ["Slope = (y₂ − y₁) / (x₂ − x₁).", "({b} − 0) / (0 − (−{a})) = {b} / {a} = {x}."],
          ["Steigung = (y₂ − y₁) / (x₂ − x₁).", "({b} − 0) / (0 − (−{a})) = {b} / {a} = {x}."])),
      K({ a: { min: 2, max: 8 }, b: { min: 2, max: 8 }, x: "a * b / 2", d1: "a * b", d2: "a + b", d3: "(a + b) / 2", d4: "a * b / 2 + 2" },
        ["a != b"],
        T("Şekildeki doğru x eksenini −{a}, y eksenini {b} noktasında kesiyor. Doğru ile koordinat eksenleri arasında kalan taralı üçgenin alanı kaç birimkaredir?",
          "The line in the figure crosses the x-axis at −{a} and the y-axis at {b}. What is the area of the shaded triangle between the line and the axes, in square units?",
          "Die Gerade in der Abbildung schneidet die x-Achse bei −{a} und die y-Achse bei {b}. Wie groß ist das schraffierte Dreieck zwischen Gerade und Achsen?"),
        S(["Üçgen diktir; dik kenarları {a} ve {b} birimdir.", "Alan = {a} · {b} / 2 = {x}."],
          ["The triangle is right-angled with legs {a} and {b}.", "Area = {a} · {b} / 2 = {x}."],
          ["Das Dreieck ist rechtwinklig mit den Katheten {a} und {b}.", "Fläche = {a} · {b} / 2 = {x}."])),
      K({ a: { min: 1, max: 4 }, m: { min: 1, max: 3 }, b: "a * m", s: { min: 1, max: 5 }, x: "s", d1: "s + 1", d2: "b + m * s", d3: "m * s", d4: "s + a" },
        ["m * s != s + 1", "m * s != s + a"],
        T("Şekildeki doğru (−{a}, 0) ve (0, {b}) noktalarından geçiyor. Doğru üzerindeki P noktasının ordinatı {=b+m*s} olduğuna göre apsisi kaçtır?",
          "The line in the figure passes through (−{a}, 0) and (0, {b}). Point P on the line has y-coordinate {=b+m*s}. What is its x-coordinate?",
          "Die Gerade in der Abbildung geht durch (−{a}, 0) und (0, {b}). Der Punkt P auf der Geraden hat die y-Koordinate {=b+m*s}. Wie groß ist seine x-Koordinate?"),
        S(["Eğim {b}/{a} = {m}; doğru y = {m}x + {b}.", "{m}x + {b} = {=b+m*s} ⇒ {m}x = {=m*s} ⇒ x = {x}."],
          ["Slope {b}/{a} = {m}; the line is y = {m}x + {b}.", "{m}x + {b} = {=b+m*s} ⇒ {m}x = {=m*s} ⇒ x = {x}."],
          ["Steigung {b}/{a} = {m}; die Gerade ist y = {m}x + {b}.", "{m}x + {b} = {=b+m*s} ⇒ {m}x = {=m*s} ⇒ x = {x}."])),
      K({ n: { min: 30, max: 60 }, m: { min: 15, max: 40 }, d: { values: [10, 20] }, D: { min: 12, max: 40 }, x: "n + m * D", d1: "m * D", d2: "(n + m * d) * D / d", d3: "n + m * (D - 1)", d4: "n * D" },
        ["D != d", "n % 5 == 0", "m % 5 == 0"],
        T("Bir taksinin ödenecek ücreti, gidilen yola göre grafikteki gibi doğrusal değişiyor. Taksiye binince açılış ücreti {n} TL, {d} km sonundaki ücret ise {=n+m*d} TL olarak gösteriliyor. {D} km yol için kaç TL ödenir?",
          "A taxi fare changes linearly with distance, as in the graph. The starting fare is {n} TL and after {d} km the fare is {=n+m*d} TL. How many TL is paid for {D} km?",
          "Ein Taxipreis ändert sich wie im Graphen linear mit der Strecke. Der Grundpreis ist {n} TL, nach {d} km beträgt der Preis {=n+m*d} TL. Wie viele TL kosten {D} km?"),
        S(["Kilometre başına: ({=n+m*d} − {n}) / {d} = {m} TL.", "Ücret = {n} + {m} · km.", "{D} km: {n} + {m} · {D} = {x} TL."],
          ["Per kilometre: ({=n+m*d} − {n}) / {d} = {m} TL.", "Fare = {n} + {m} · km.", "{D} km: {n} + {m} · {D} = {x} TL."],
          ["Pro Kilometer: ({=n+m*d} − {n}) / {d} = {m} TL.", "Preis = {n} + {m} · km.", "{D} km: {n} + {m} · {D} = {x} TL."])),
    ],
  });

  // ---------- 2) Mutlak değer fonksiyonu grafiği ----------
  add({
    id: "mat-9-mutlak-grafik", topic: "mat-mutlak", level: 2,
    ...K({ h: { min: 1, max: 5 }, k: { min: 1, max: 6 }, x: "2 * k", d1: "k", d2: "2 * h", d3: "h + k", d4: "2 * k + 2" },
      ["h != k"],
      T("Şekilde tepe noktası ({h}, −{k}) olan y = |x − {h}| − {k} fonksiyonunun grafiği verilmiştir. Grafiğin x eksenini kestiği A ve B noktaları arasındaki uzaklık kaç birimdir?",
        "The figure shows the graph of y = |x − {h}| − {k} with vertex ({h}, −{k}). How far apart are the points A and B where the graph crosses the x-axis?",
        "Die Abbildung zeigt den Graphen von y = |x − {h}| − {k} mit dem Scheitel ({h}, −{k}). Wie weit liegen die Schnittpunkte A und B mit der x-Achse auseinander?"),
      S(["|x − {h}| − {k} = 0 ⇒ |x − {h}| = {k}.", "x = {=h-k} ya da x = {=h+k}.", "|AB| = {=h+k} − ({=h-k}) = {x}."],
        ["|x − {h}| − {k} = 0 ⇒ |x − {h}| = {k}.", "x = {=h-k} or x = {=h+k}.", "|AB| = {=h+k} − ({=h-k}) = {x}."],
        ["|x − {h}| − {k} = 0 ⇒ |x − {h}| = {k}.", "x = {=h-k} oder x = {=h+k}.", "|AB| = {=h+k} − ({=h-k}) = {x}."])),
    // Kurgular: kökler arası uzaklık, taralı üçgen alanı, iki değer toplamı, negatif değerli tam sayılar, eğimi bulma
    scenarios: [
      {},
      K({ h: { min: 1, max: 5 }, k: { min: 2, max: 6 }, x: "k * k", d1: "2 * k * k", d2: "k * k / 2", d3: "2 * k", d4: "k * (k + 1)" },
        ["h != k"],
        T("Şekilde y = |x − {h}| − {k} fonksiyonunun grafiği verilmiştir. Grafik ile x ekseni arasında kalan taralı bölgenin alanı kaç birimkaredir?",
          "The figure shows the graph of y = |x − {h}| − {k}. What is the area of the shaded region between the graph and the x-axis, in square units?",
          "Die Abbildung zeigt den Graphen von y = |x − {h}| − {k}. Wie groß ist die schraffierte Fläche zwischen dem Graphen und der x-Achse?"),
        S(["Taralı bölge bir üçgendir; tabanı x eksenindeki kökler arası uzaklık: 2 · {k} = {=2*k}.", "Yüksekliği tepe noktasının x eksenine uzaklığı: {k}.", "Alan = {=2*k} · {k} / 2 = {x}."],
          ["The shaded region is a triangle; its base is the distance between the roots: 2 · {k} = {=2*k}.", "Its height is the distance from the vertex to the x-axis: {k}.", "Area = {=2*k} · {k} / 2 = {x}."],
          ["Die schraffierte Fläche ist ein Dreieck; die Grundseite ist der Abstand der Nullstellen: 2 · {k} = {=2*k}.", "Die Höhe ist der Abstand des Scheitels zur x-Achse: {k}.", "Fläche = {=2*k} · {k} / 2 = {x}."])),
      K({ h: { min: 1, max: 5 }, k: { min: 1, max: 4 }, u: { min: 3, max: 8 }, x: "2 * u - 2 * k", d1: "2 * u", d2: "u - k", d3: "2 * u - k", d4: "2 * u + 2 * k" },
        ["u > k + 1"],
        T("Şekilde grafiği verilen f(x) = |x − {h}| − {k} fonksiyonu için f({=h+u}) + f({=h-u}) toplamı kaçtır?",
          "For the function f(x) = |x − {h}| − {k} graphed in the figure, what is f({=h+u}) + f({=h-u})?",
          "Für die abgebildete Funktion f(x) = |x − {h}| − {k}: Wie groß ist f({=h+u}) + f({=h-u})?"),
        S(["f({=h+u}) = |{u}| − {k} = {=u-k}.", "f({=h-u}) = |−{u}| − {k} = {=u-k}.", "Toplam: {x}."],
          ["f({=h+u}) = |{u}| − {k} = {=u-k}.", "f({=h-u}) = |−{u}| − {k} = {=u-k}.", "Sum: {x}."],
          ["f({=h+u}) = |{u}| − {k} = {=u-k}.", "f({=h-u}) = |−{u}| − {k} = {=u-k}.", "Summe: {x}."])),
      K({ h: { min: 1, max: 5 }, k: { min: 2, max: 7 }, x: "2 * k - 1", d1: "2 * k + 1", d2: "2 * k", d3: "k", d4: "k - 1" },
        [],
        T("Şekilde grafiği verilen f(x) = |x − {h}| − {k} fonksiyonunun negatif değer aldığı kaç tam sayı x vardır?",
          "For the function f(x) = |x − {h}| − {k} graphed in the figure, for how many integers x is f(x) negative?",
          "Für wie viele ganze Zahlen x ist die abgebildete Funktion f(x) = |x − {h}| − {k} negativ?"),
        S(["f(x) &lt; 0 ⇒ |x − {h}| &lt; {k} ⇒ {=h-k} &lt; x &lt; {=h+k}.", "Bu aralıktaki tam sayılar {=h-k+1}, …, {=h+k-1}: {x} tane."],
          ["f(x) &lt; 0 ⇒ |x − {h}| &lt; {k} ⇒ {=h-k} &lt; x &lt; {=h+k}.", "Integers in this interval are {=h-k+1}, …, {=h+k-1}: {x} of them."],
          ["f(x) &lt; 0 ⇒ |x − {h}| &lt; {k} ⇒ {=h-k} &lt; x &lt; {=h+k}.", "Ganze Zahlen in diesem Intervall: {=h-k+1}, …, {=h+k-1}, also {x}."])),
      K({ a: { min: 2, max: 4 }, h: { min: 1, max: 4 }, c: { min: 1, max: 4 }, x: "a", d1: "a + 1", d2: "a * h + c", d3: "a * h", d4: "h" },
        ["a != h", "a * h != a + 1"],
        T("Şekilde grafiği verilen y = a|x − {h}| + {c} fonksiyonunun tepe noktası ({h}, {c}) dir ve grafik y eksenini {=a*h+c} noktasında kesiyor. Buna göre a kaçtır?",
          "The graph of y = a|x − {h}| + {c} in the figure has vertex ({h}, {c}) and crosses the y-axis at {=a*h+c}. What is a?",
          "Der abgebildete Graph von y = a|x − {h}| + {c} hat den Scheitel ({h}, {c}) und schneidet die y-Achse bei {=a*h+c}. Wie groß ist a?"),
        S(["x = 0 yazılırsa: a · |0 − {h}| + {c} = {=a*h+c}.", "{h}a = {=a*h} ⇒ a = {x}."],
          ["Put x = 0: a · |0 − {h}| + {c} = {=a*h+c}.", "{h}a = {=a*h} ⇒ a = {x}."],
          ["Setze x = 0: a · |0 − {h}| + {c} = {=a*h+c}.", "{h}a = {=a*h} ⇒ a = {x}."])),
    ],
  });

  // ---------- 3) Geometrik olasılık ----------
  add({
    id: "mat-9-geometrik-olasilik", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ s: { min: 6, max: 12 }, t: { min: 2, max: 5 }, x: "t * t / (s * s)", d1: "t / s", d2: "(s * s - t * t) / (s * s)", d3: "4 * t / (s * s)", d4: "t * t / (2 * s * s)" },
      ["t < s - 1", "s != 2 * t"],
      T("Bir kenarı {s} cm olan kare biçimli bir hedef tahtasının ortasında, bir kenarı {t} cm olan taralı bir kare vardır. Tahtaya rastgele atılan bir dart tahtaya isabet ettiğine göre taralı kareye gelme olasılığı kaçtır?",
        "A square dartboard with side {s} cm has a shaded square with side {t} cm in its centre. A dart thrown at random hits the board. What is the probability that it lands in the shaded square?",
        "Eine quadratische Dartscheibe mit der Seitenlänge {s} cm hat in der Mitte ein schraffiertes Quadrat mit der Seitenlänge {t} cm. Ein zufällig geworfener Pfeil trifft die Scheibe. Wie groß ist die Wahrscheinlichkeit, dass er im schraffierten Quadrat landet?"),
      S(["Olasılık = taralı alan / toplam alan.", "{=t*t} / {=s*s} = {=x:k}."],
        ["Probability = shaded area / total area.", "{=t*t} / {=s*s} = {=x:k}."],
        ["Wahrscheinlichkeit = schraffierte Fläche / Gesamtfläche.", "{=t*t} / {=s*s} = {=x:k}."])),
    // Kurgular: iç kare, doğru parçası, dikdörtgende üçgen, halka, ızgarada kareler
    scenarios: [
      {},
      K({ L: { min: 10, max: 30 }, p: { min: 2, max: 10 }, w: { min: 3, max: 12 }, q: "p + w", x: "w / L", d1: "q / L", d2: "p / L", d3: "(L - w) / L", d4: "w / q" },
        ["q < L - 1"],
        T("[0, {L}] aralığından rastgele bir gerçek sayı seçiliyor. Seçilen sayının şekilde gösterilen [{p}, {q}] aralığında olma olasılığı kaçtır?",
          "A real number is chosen at random from [0, {L}]. What is the probability that it lies in the interval [{p}, {q}] shown in the figure?",
          "Aus [0, {L}] wird zufällig eine reelle Zahl gewählt. Wie groß ist die Wahrscheinlichkeit, dass sie im abgebildeten Intervall [{p}, {q}] liegt?"),
        S(["Olasılık = istenen uzunluk / toplam uzunluk.", "({q} − {p}) / {L} = {w}/{L} = {=x:k}."],
          ["Probability = favourable length / total length.", "({q} − {p}) / {L} = {w}/{L} = {=x:k}."],
          ["Wahrscheinlichkeit = günstige Länge / Gesamtlänge.", "({q} − {p}) / {L} = {w}/{L} = {=x:k}."])),
      K({ w: { min: 6, max: 12 }, h: { min: 4, max: 8 }, p: { min: 2, max: 6 }, q: { min: 2, max: 6 }, x: "p * q / (2 * w * h)", d1: "p * q / (w * h)", d2: "(p + q) / (w + h)", d3: "1 - p * q / (2 * w * h)", d4: "p * q / (4 * w * h)" },
        ["p < w", "q < h", "p != q"],
        T("Kenarları {w} m ve {h} m olan dikdörtgen bir bahçenin bir köşesinde, dik kenarları {p} m ve {q} m olan üçgen biçiminde bir çiçek tarhı vardır. Bahçeye rastgele düşen bir yaprağın tarha düşme olasılığı kaçtır?",
          "A rectangular garden is {w} m by {h} m. In one corner there is a triangular flower bed with legs {p} m and {q} m. What is the probability that a leaf falling at random in the garden lands on the bed?",
          "Ein rechteckiger Garten misst {w} m mal {h} m. In einer Ecke liegt ein dreieckiges Blumenbeet mit den Katheten {p} m und {q} m. Wie groß ist die Wahrscheinlichkeit, dass ein zufällig fallendes Blatt auf dem Beet landet?"),
        S(["Tarhın alanı: {p} · {q} / 2 = {=p*q/2} m².", "Bahçenin alanı: {w} · {h} = {=w*h} m².", "Olasılık: {=p*q/2} / {=w*h} = {=x:k}."],
          ["Area of the bed: {p} · {q} / 2 = {=p*q/2} m².", "Area of the garden: {w} · {h} = {=w*h} m².", "Probability: {=p*q/2} / {=w*h} = {=x:k}."],
          ["Fläche des Beets: {p} · {q} / 2 = {=p*q/2} m².", "Fläche des Gartens: {w} · {h} = {=w*h} m².", "Wahrscheinlichkeit: {=p*q/2} / {=w*h} = {=x:k}."])),
      K({ R: { min: 5, max: 9 }, r: { min: 2, max: 6 }, x: "(R * R - r * r) / (R * R)", d1: "r * r / (R * R)", d2: "(R - r) / R", d3: "r / R", d4: "(R * R - r * r) / (r * r)" },
        ["r < R - 1"],
        T("Şekildeki hedef, aynı merkezli {R} cm ve {r} cm yarıçaplı iki daireden oluşuyor. Büyük daireye rastgele isabet eden bir okun iki çember arasındaki halkaya gelme olasılığı kaçtır?",
          "The target in the figure consists of two concentric discs with radii {R} cm and {r} cm. An arrow hits the large disc at random. What is the probability that it lands in the ring between the two circles?",
          "Die abgebildete Zielscheibe besteht aus zwei konzentrischen Kreisen mit den Radien {R} cm und {r} cm. Ein Pfeil trifft die große Scheibe zufällig. Wie groß ist die Wahrscheinlichkeit, dass er im Ring zwischen den Kreisen landet?"),
        S(["Halka alanı: π · {=R*R} − π · {=r*r} = π · {=R*R-r*r}.", "Büyük dairenin alanı: π · {=R*R}.", "Olasılık: {=R*R-r*r} / {=R*R} = {=x:k}; π sadeleşir."],
          ["Ring area: π · {=R*R} − π · {=r*r} = π · {=R*R-r*r}.", "Area of the large disc: π · {=R*R}.", "Probability: {=R*R-r*r} / {=R*R} = {=x:k}; π cancels."],
          ["Ringfläche: π · {=R*R} − π · {=r*r} = π · {=R*R-r*r}.", "Fläche der großen Scheibe: π · {=R*R}.", "Wahrscheinlichkeit: {=R*R-r*r} / {=R*R} = {=x:k}; π kürzt sich."])),
      K({ n: { min: 4, max: 6 }, m: { min: 3, max: 5 }, k: { min: 3, max: 9 }, x: "k / (n * m)", d1: "k / (n + m)", d2: "(n * m - k) / (n * m)", d3: "1 / k", d4: "k / (2 * n * m)" },
        ["k < n * m / 2"],
        T("Şekildeki pano {m} satır ve {n} sütundan oluşan eş karelere bölünmüş ve karelerden {k} tanesi turuncuya boyanmıştır. Panoya rastgele yapıştırılan bir çıkartmanın turuncu bir kareye gelme olasılığı kaçtır?",
          "The board in the figure is divided into equal squares in {m} rows and {n} columns, and {k} of the squares are painted orange. A sticker is placed on the board at random. What is the probability that it lands on an orange square?",
          "Die abgebildete Tafel ist in gleich große Quadrate mit {m} Zeilen und {n} Spalten geteilt; {k} Quadrate sind orange. Ein Aufkleber wird zufällig auf die Tafel geklebt. Wie groß ist die Wahrscheinlichkeit, dass er auf einem orangen Quadrat landet?"),
        S(["Toplam kare: {m} · {n} = {=n*m}.", "Olasılık: {k} / {=n*m} = {=x:k}."],
          ["Total squares: {m} · {n} = {=n*m}.", "Probability: {k} / {=n*m} = {=x:k}."],
          ["Quadrate insgesamt: {m} · {n} = {=n*m}.", "Wahrscheinlichkeit: {k} / {=n*m} = {=x:k}."])),
    ],
  });
})();
