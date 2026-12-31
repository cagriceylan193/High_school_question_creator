// MATEMATİK · 9. sınıf (Maarif MAT.9.2 doğrusal fonksiyon: sıfır, işaret, artan/azalan, en büyük ve en küçük değer,
// parçalı gösterim ve mutlak değer fonksiyonu): tanım aralığında işaret inceleyip tam sayı sayma; kapalı aralıkta
// doğrusal fonksiyonun en büyük ve en küçük değeri; |x − h| + k fonksiyonunun parçalı yazılışı ve grafiği (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-isaret-maksmin-mutlakparca.js fonksiyonu tanım aralığındaki
// her tam sayıda (ya da ince adımlarla) hesaplayıp sayar, en büyük ve en küçük değeri tarayarak bulur.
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

  const SEKIL = {
    "mat-9-dogrusal-isaret": [
      (v, f) => grafik(f, [[(x) => v.m * (x - v.r), v.p, v.q]], { x: [Math.min(-1, v.p - 1), v.q + 1], y: [v.m * (v.p - v.r) - 2, v.m * (v.q - v.r) + 2], tik: true, nokta: [[v.p, v.m * (v.p - v.r), ""], [v.q, v.m * (v.q - v.r), ""]], not: "f(x) = " + v.m + "(x − " + v.r + "), " + v.p + " ≤ x ≤ " + v.q }),
      (v, f) => grafik(f, [[(t) => v.T0 - v.k * t, 0, v.H]], { x: [-1, v.H + 1], y: [v.T0 - v.k * v.H - 2, v.T0 + 0.45 * (v.k * v.H)], nokta: [[0, v.T0, v.T0 + " °C"], [v.H, v.T0 - v.k * v.H, (v.T0 - v.k * v.H) + " °C"]], not: L(f, "sıcaklık (°C) – gece yarısından sonra saat", "temperature (°C) – hours after midnight", "Temperatur (°C) – Stunden nach Mitternacht") }),
      (v, f) => tablo(f, [["x", "0", "1", "2", "3"], ["f(x)", String(v.b), String(v.b - v.k), String(v.b - 2 * v.k), String(v.b - 3 * v.k)]]),
      (v, f) => grafik(f, [[(x) => v.a1 * (x - v.t) + v.y0, v.p, v.q], [(x) => v.a2 * (x - v.t) + v.y0, v.p, v.q]], { x: [Math.min(-1, v.p - 1), v.q + 1], y: [Math.min(-1, v.y0 - v.a1 * (v.t - v.p) - 2, v.y0 + v.a2 * (v.q - v.t) - 2), Math.max(v.y0 + v.a1 * (v.q - v.t), v.y0 - v.a2 * (v.t - v.p)) + 2], nokta: [[v.t, v.y0, "(" + v.t + ", " + v.y0 + ")"]], isaret: [[v.p, String(v.p)], [v.q, String(v.q)]], not: "f: " + v.a1 + ", g: " + v.a2 + L(f, " (eğimler)", " (slopes)", " (Steigungen)") }),
      (v, f) => kutu(f, [L(f, "f doğrusal ve artan", "f is linear and increasing", "f ist linear und steigend"), "f(" + v.p + ") = −" + v.u + ",  f(" + v.q + ") = " + v.w], { not: v.p + " ≤ x ≤ " + v.q }),
    ],
    "mat-9-dogrusal-maks-min": [
      (v, f) => grafik(f, [[(x) => v.a * x + v.b, v.p, v.q]], { x: [-1, v.q + 1], y: [-1, v.a * v.q + v.b + 3], nokta: [[v.p, v.a * v.p + v.b, ""], [v.q, v.a * v.q + v.b, ""]], isaret: [[v.p, String(v.p)], [v.q, String(v.q)]], not: "f(x) = " + v.a + "x + " + v.b }),
      (v, f) => grafik(f, [[(x) => v.c - v.a * x, v.p, v.q]], { x: [-1, v.q + 1], y: [-1, v.c + 3], nokta: [[v.p, v.c - v.a * v.p, ""], [v.q, v.c - v.a * v.q, ""]], isaret: [[v.p, String(v.p)], [v.q, String(v.q)]], not: "f(x) = " + v.c + " − " + v.a + "x" }),
      (v, f) => kutu(f, [L(f, "ücret = " + v.A + " + " + v.k + " · m (TL)", "fee = " + v.A + " + " + v.k + " · m (TL)", "Gebühr = " + v.A + " + " + v.k + " · m (TL)"), "1 ≤ m ≤ " + v.M + " kg"], {}),
      (v, f) => grafik(f, [[(x) => v.u + ((v.w - v.u) * (x - v.p)) / (v.q - v.p), v.p, v.q]], { x: [-1, v.q + 1], y: [-1, v.w + 3], nokta: [[v.p, v.u, "(" + v.p + ", " + v.u + ")"], [v.q, v.w, "(" + v.q + ", " + v.w + ")"]], not: L(f, "f doğrusal", "f is linear", "f ist linear") }),
      (v, f) => grafik(f, [[(x) => v.a * x, 0, v.U / v.a + 2]], { x: [-1, v.U / v.a + 2], y: [-1, v.U + 3], yatay: [[v.L, "y = " + v.L], [v.U, "y = " + v.U]], not: "f(x) = " + v.a + "x" }),
    ],
    "mat-9-mutlak-parcali": [
      (v, f) => grafik(f, [[(x) => Math.abs(x - v.h) + v.k, v.h - 7, v.h + 7]], { x: [-1, v.h + 7], y: [-1, v.k + 8], isaret: [[v.h, String(v.h)]], nokta: [[v.h, v.k, "T"]], not: "f(x) = |x − " + v.h + "| + " + v.k }),
      (v, f) => grafik(f, [[(x) => v.a * Math.abs(x - v.h) + v.k, v.h - 4, v.h + 4]], { x: [-1, v.h + 5], y: [-1, v.k + 4 * v.a + 2], nokta: [[v.h, v.k, "(" + v.h + ", " + v.k + ")"], [v.h + 1, v.k + v.a, "(" + (v.h + 1) + ", " + (v.k + v.a) + ")"]], not: "f(x) = a|x − h| + k" }),
      (v, f) => grafik(f, [[(t) => Math.abs(v.v * t - v.s), 0, 2 * v.s / v.v]], { x: [-0.5, 2 * v.s / v.v + 0.5], y: [-v.s * 0.08, v.s * 1.15], yatay: [[v.D, v.D + " km"]], nokta: [[0, v.s, v.s + " km"]], not: L(f, "istasyona uzaklık (km) – saat", "distance to the station (km) – hours", "Abstand zum Bahnhof (km) – Stunden") }),
      (v, f) => kutu(f, ["f(x) = x − " + (v.h - v.k) + L(f, ",  x ≥ " + v.h + " için", ",  for x ≥ " + v.h, ",  für x ≥ " + v.h), "f(x) = −x + " + (v.h + v.k) + L(f, ",  x < " + v.h + " için", ",  for x < " + v.h, ",  für x < " + v.h)], {}),
      (v, f) => grafik(f, [[(x) => Math.abs(x - v.h) + v.k, v.h - v.c - 2, v.h + v.c + 2]], { x: [-1, v.h + v.c + 3], y: [-1, 2 * v.c + 2], yatay: [[v.c, "y = " + v.c]], nokta: [[v.h, v.k, "(" + v.h + ", " + v.k + ")"]], not: "f(x) = |x − " + v.h + "| + " + v.k }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Doğrusal fonksiyonda işaret ----------
  add({
    id: "mat-9-dogrusal-isaret", topic: "mat-fonksiyon", level: 2,
    ...K({ m: { min: 2, max: 4 }, r: { min: 1, max: 6 }, e1: { min: 2, max: 5 }, e2: { min: 3, max: 8 }, p: "r - e1", q: "r + e2", x: "q - r", d1: "q - r + 1", d2: "r - p", d3: "q - p + 1", d4: "r - p + 1" }, [],
      T("Şekilde [{p}, {q}] aralığında tanımlı f(x) = {m}(x − {r}) doğrusal fonksiyonunun grafiği verilmiştir. Bu aralıktaki kaç tam sayı x için f(x) > 0 olur?",
        "The figure shows the graph of the linear function f(x) = {m}(x − {r}) defined on the interval [{p}, {q}]. For how many integers x in this interval is f(x) > 0?",
        "Die Abbildung zeigt den Graphen der linearen Funktion f(x) = {m}(x − {r}) auf dem Intervall [{p}, {q}]. Für wie viele ganze Zahlen x in diesem Intervall gilt f(x) > 0?"),
      S(["f(x) = 0 ⇒ x = {r}; eğim {m} > 0 olduğundan f artandır.", "f(x) > 0 ⇔ x > {r}; aralıkta {=r+1}, …, {q}.", "{q} − {r} = {x} tam sayı."],
        ["f(x) = 0 ⇒ x = {r}; the slope {m} > 0, so f is increasing.", "f(x) > 0 ⇔ x > {r}; in the interval {=r+1}, …, {q}.", "{q} − {r} = {x} integers."],
        ["f(x) = 0 ⇒ x = {r}; die Steigung {m} > 0, also ist f steigend.", "f(x) > 0 ⇔ x > {r}; im Intervall {=r+1}, …, {q}.", "{q} − {r} = {x} ganze Zahlen."])),
    // Kurgular: grafikte sıfırın sağında pozitif olan tam sayılar, gece boyunca sıfırın altına düşen sıcaklık saatleri, tablodan negatif olmayan en büyük tam sayı, iki doğrunun karşılaştırılması, uç değerlerden işaret
    scenarios: [
      {},
      K({ T0: { min: 4, max: 15 }, k: { min: 2, max: 4 }, H: { min: 8, max: 12 }, x: "H - floor(T0 / k)", d1: "floor(T0 / k)", d2: "x + 1", d3: "H - ceil(T0 / k)", d4: "H" }, ["T0 % k != 0", "T0 - k * H < 0", "T0 - k * H >= -14", "d3 != d1"],
        T("Bir kış gecesinde sıcaklık, gece yarısı {T0} °C iken her saat {k} °C düşüyor ve T(t) = {T0} − {k}t ile modelleniyor (0 ≤ t ≤ {H}, şekil). t = 0, 1, 2, …, {H} tam saatlerinden kaçında sıcaklık 0 °C'nin altındadır?",
          "On a winter night the temperature is {T0} °C at midnight and drops by {k} °C each hour, modelled by T(t) = {T0} − {k}t (0 ≤ t ≤ {H}, figure). At how many of the whole hours t = 0, 1, 2, …, {H} is the temperature below 0 °C?",
          "In einer Winternacht beträgt die Temperatur um Mitternacht {T0} °C und sinkt jede Stunde um {k} °C, beschrieben durch T(t) = {T0} − {k}t (0 ≤ t ≤ {H}, Abbildung). Zu wie vielen der vollen Stunden t = 0, 1, 2, …, {H} liegt die Temperatur unter 0 °C?"),
        S(["{T0} − {k}t < 0 ⇒ t > {T0}/{k} ≈ {=round(T0/k,2)}.", "Uygun tam saatler {=floor(T0/k)+1}, …, {H}.", "{H} − {=floor(T0/k)} = {x} saat."],
          ["{T0} − {k}t < 0 ⇒ t > {T0}/{k} ≈ {=round(T0/k,2)}.", "The suitable whole hours are {=floor(T0/k)+1}, …, {H}.", "{H} − {=floor(T0/k)} = {x} hours."],
          ["{T0} − {k}t < 0 ⇒ t > {T0}/{k} ≈ {=round(T0/k,2)}.", "Passende volle Stunden: {=floor(T0/k)+1}, …, {H}.", "{H} − {=floor(T0/k)} = {x} Stunden."])),
      K({ k: { min: 2, max: 6 }, b: { min: 15, max: 60 }, x: "floor(b / k)", d1: "ceil(b / k)", d2: "b - 3 * k", d3: "k + 3", d4: "floor(b / k) - 1" }, ["b % k != 0", "b - 3 * k > 0", "d4 >= 1"],
        T("Doğrusal bir f fonksiyonunun bazı değerleri şekildeki tabloda verilmiştir. f(x) ≥ 0 eşitsizliğini sağlayan en büyük tam sayı x kaçtır?",
          "Some values of a linear function f are given in the table in the figure. What is the greatest integer x with f(x) ≥ 0?",
          "Einige Werte einer linearen Funktion f stehen in der Tabelle der Abbildung. Welches ist die größte ganze Zahl x mit f(x) ≥ 0?"),
        S(["x her 1 arttığında f(x) {k} azalıyor; f(0) = {b}, yani f(x) = {b} − {k}x.", "{b} − {k}x ≥ 0 ⇒ x ≤ {b}/{k} ≈ {=round(b/k,2)}.", "En büyük tam sayı {x}."],
          ["Each time x increases by 1, f(x) decreases by {k}; f(0) = {b}, so f(x) = {b} − {k}x.", "{b} − {k}x ≥ 0 ⇒ x ≤ {b}/{k} ≈ {=round(b/k,2)}.", "The greatest integer is {x}."],
          ["Wächst x um 1, sinkt f(x) um {k}; f(0) = {b}, also f(x) = {b} − {k}x.", "{b} − {k}x ≥ 0 ⇒ x ≤ {b}/{k} ≈ {=round(b/k,2)}.", "Die größte ganze Zahl ist {x}."])),
      K({ a1: { min: 2, max: 4 }, a2: { min: -3, max: 1 }, t: { min: 1, max: 6 }, y0: { min: 3, max: 9 }, e1: { min: 2, max: 5 }, e2: { min: 3, max: 7 }, p: "t - e1", q: "t + e2", x: "q - t + 1", d1: "q - t", d2: "t - p + 1", d3: "q - p + 1", d4: "t - p" }, ["a2 != 0", "d4 != d1"],
        T("Şekilde [{p}, {q}] aralığında tanımlı, ({t}, {y0}) noktasında kesişen f ve g doğrusal fonksiyonlarının grafikleri verilmiştir; f'nin eğimi {a1}, g'nin eğimi {a2} olarak veriliyor. Bu aralıktaki kaç tam sayı x için f(x) ≥ g(x) olur?",
          "The figure shows the graphs of the linear functions f and g on [{p}, {q}], which meet at ({t}, {y0}); the slope of f is {a1} and the slope of g is {a2}. For how many integers x in this interval is f(x) ≥ g(x)?",
          "Die Abbildung zeigt die Graphen der linearen Funktionen f und g auf [{p}, {q}], die sich in ({t}, {y0}) schneiden; f hat die Steigung {a1}, g die Steigung {a2}. Für wie viele ganze Zahlen x in diesem Intervall gilt f(x) ≥ g(x)?"),
        S(["f(x) − g(x) = ({a1} − ({a2}))(x − {t}) = {=a1-a2}(x − {t}).", "{=a1-a2} > 0 olduğundan f(x) ≥ g(x) ⇔ x ≥ {t}.", "{t}, …, {q}: {x} tam sayı."],
          ["f(x) − g(x) = ({a1} − ({a2}))(x − {t}) = {=a1-a2}(x − {t}).", "Since {=a1-a2} > 0, f(x) ≥ g(x) ⇔ x ≥ {t}.", "{t}, …, {q}: {x} integers."],
          ["f(x) − g(x) = ({a1} − ({a2}))(x − {t}) = {=a1-a2}(x − {t}).", "Da {=a1-a2} > 0, gilt f(x) ≥ g(x) ⇔ x ≥ {t}.", "{t}, …, {q}: {x} ganze Zahlen."])),
      K({ mm: { min: 1, max: 4 }, p: { min: -6, max: 2 }, e1: { min: 2, max: 6 }, e2: { min: 2, max: 6 }, r: "p + e1", q: "r + e2", u: "mm * e1", w: "mm * e2", x: "r - p", d1: "q - r", d2: "r - p + 1", d3: "q - p", d4: "u + 1" }, ["d1 != x"],
        T("Doğrusal ve artan bir f fonksiyonu [{p}, {q}] aralığında tanımlıdır; f({p}) = −{u} ve f({q}) = {w} veriliyor (şekil). Bu aralıktaki kaç tam sayı x için f(x) < 0 olur?",
          "A linear increasing function f is defined on [{p}, {q}], with f({p}) = −{u} and f({q}) = {w} (figure). For how many integers x in this interval is f(x) < 0?",
          "Eine lineare, steigende Funktion f ist auf [{p}, {q}] definiert, mit f({p}) = −{u} und f({q}) = {w} (Abbildung). Für wie viele ganze Zahlen x in diesem Intervall gilt f(x) < 0?"),
        S(["Eğim ({w} − (−{u})) / ({q} − ({p})) = {=u+w}/{=q-p} = {mm}.", "f(x) = −{u} + {mm}(x − ({p})) = 0 ⇒ x = {r}; f artan olduğundan f(x) < 0 ⇔ x < {r}.", "{p}, …, {=r-1}: {x} tam sayı."],
          ["Slope ({w} − (−{u})) / ({q} − ({p})) = {=u+w}/{=q-p} = {mm}.", "f(x) = −{u} + {mm}(x − ({p})) = 0 ⇒ x = {r}; f is increasing, so f(x) < 0 ⇔ x < {r}.", "{p}, …, {=r-1}: {x} integers."],
          ["Steigung ({w} − (−{u})) / ({q} − ({p})) = {=u+w}/{=q-p} = {mm}.", "f(x) = −{u} + {mm}(x − ({p})) = 0 ⇒ x = {r}; f ist steigend, also f(x) < 0 ⇔ x < {r}.", "{p}, …, {=r-1}: {x} ganze Zahlen."])),
    ],
  });

  // ---------- 2) Kapalı aralıkta en büyük ve en küçük değer ----------
  add({
    id: "mat-9-dogrusal-maks-min", topic: "mat-fonksiyon", level: 1,
    ...K({ a: { min: 2, max: 5 }, b: { min: 1, max: 9 }, p: { min: 0, max: 3 }, g: { min: 2, max: 6 }, q: "p + g", x: "a * (q - p)", d1: "a * q + b", d2: "a * p + b", d3: "q - p", d4: "a * (q - p + 1)" }, [],
      T("Şekilde [{p}, {q}] aralığında tanımlı f(x) = {a}x + {b} fonksiyonunun grafiği verilmiştir. f'nin en büyük değeri ile en küçük değerinin farkı kaçtır?",
        "The figure shows the graph of f(x) = {a}x + {b} on the interval [{p}, {q}]. What is the difference between the greatest and the least value of f?",
        "Die Abbildung zeigt den Graphen von f(x) = {a}x + {b} auf dem Intervall [{p}, {q}]. Wie groß ist die Differenz zwischen größtem und kleinstem Wert von f?"),
      S(["Eğim {a} > 0 olduğundan f artandır; en küçük değer f({p}), en büyük değer f({q}).", "f({q}) = {=a*q+b}, f({p}) = {=a*p+b}.", "Fark {=a*q+b} − {=a*p+b} = {x}."],
        ["The slope {a} > 0, so f is increasing; the least value is f({p}), the greatest f({q}).", "f({q}) = {=a*q+b}, f({p}) = {=a*p+b}.", "Difference {=a*q+b} − {=a*p+b} = {x}."],
        ["Die Steigung {a} > 0, also ist f steigend; kleinster Wert f({p}), größter Wert f({q}).", "f({q}) = {=a*q+b}, f({p}) = {=a*p+b}.", "Differenz {=a*q+b} − {=a*p+b} = {x}."])),
    // Kurgular: artan doğrusal fonksiyonda en büyük ile en küçük değer farkı, azalan fonksiyonun en büyük değeri, ağırlığa bağlı kargo ücretinde en yüksek ve en düşük ücret, iki uç noktadan orta noktadaki değer, değer aralığından tanım aralığının uzunluğu
    scenarios: [
      {},
      K({ a: { min: 2, max: 5 }, c: { min: 20, max: 40 }, p: { min: 1, max: 3 }, g: { min: 2, max: 4 }, q: "p + g", x: "c - a * p", d1: "c - a * q", d2: "c", d3: "a * p", d4: "c - a * p + a" }, ["c - a * q > 0"],
        T("Şekilde [{p}, {q}] aralığında tanımlı f(x) = {c} − {a}x fonksiyonunun grafiği verilmiştir. f'nin bu aralıktaki en büyük değeri kaçtır?",
          "The figure shows the graph of f(x) = {c} − {a}x on [{p}, {q}]. What is the greatest value of f on this interval?",
          "Die Abbildung zeigt den Graphen von f(x) = {c} − {a}x auf [{p}, {q}]. Welches ist der größte Wert von f auf diesem Intervall?"),
        S(["Eğim −{a} < 0 olduğundan f azalandır.", "Azalan fonksiyon en büyük değerini aralığın sol ucunda alır: f({p}).", "f({p}) = {c} − {=a*p} = {x}."],
          ["The slope −{a} < 0, so f is decreasing.", "A decreasing function takes its greatest value at the left end: f({p}).", "f({p}) = {c} − {=a*p} = {x}."],
          ["Die Steigung −{a} < 0, also ist f fallend.", "Eine fallende Funktion nimmt ihren größten Wert am linken Rand an: f({p}).", "f({p}) = {c} − {=a*p} = {x}."])),
      K({ A: { min: 30, max: 80 }, k: { min: 5, max: 15 }, M: { min: 5, max: 20 }, x: "2 * A + k * (1 + M)", d1: "A + k * M", d2: "2 * A + k * M", d3: "k * (M - 1)", d4: "A + k * (1 + M)" }, ["A % 5 == 0"],
        T("Bir kargo şirketi m kg'lık bir paket için A(m) = {A} + {k}m TL ücret alıyor ve yalnızca 1 ≤ m ≤ {M} olan paketleri kabul ediyor (şekil). Bu şirkette ödenebilecek en yüksek ve en düşük ücretin toplamı kaç TL'dir?",
          "A courier charges A(m) = {A} + {k}m TL for a parcel of m kg and only accepts parcels with 1 ≤ m ≤ {M} (figure). What is the sum of the highest and the lowest possible fee, in TL?",
          "Ein Paketdienst verlangt A(m) = {A} + {k}m TL für ein Paket von m kg und nimmt nur Pakete mit 1 ≤ m ≤ {M} an (Abbildung). Wie groß ist die Summe aus höchster und niedrigster möglicher Gebühr, in TL?"),
        S(["A(m) artandır; en düşük ücret A(1) = {=A+k}, en yüksek ücret A({M}) = {=A+k*M}.", "Toplam {=A+k} + {=A+k*M}.", "{x} TL."],
          ["A(m) is increasing; lowest fee A(1) = {=A+k}, highest fee A({M}) = {=A+k*M}.", "Sum {=A+k} + {=A+k*M}.", "{x} TL."],
          ["A(m) ist steigend; niedrigste Gebühr A(1) = {=A+k}, höchste A({M}) = {=A+k*M}.", "Summe {=A+k} + {=A+k*M}.", "{x} TL."]), { unit: "TL" }),
      K({ p: { min: 0, max: 4 }, hh: { min: 1, max: 4 }, q: "p + 2 * hh", u: { min: 1, max: 9 }, e: { min: 1, max: 6 }, w: "u + 2 * e", x: "(u + w) / 2", d1: "u + w", d2: "w - u", d3: "x + 1", d4: "(w - u) / (q - p)" }, ["d4 != x", "d4 != d3"],
        T("Doğrusal bir f fonksiyonunun grafiği ({p}, {u}) ve ({q}, {w}) noktalarından geçiyor (şekil). f({=p+hh}) kaçtır?",
          "The graph of a linear function f passes through ({p}, {u}) and ({q}, {w}) (figure). What is f({=p+hh})?",
          "Der Graph einer linearen Funktion f geht durch ({p}, {u}) und ({q}, {w}) (Abbildung). Wie groß ist f({=p+hh})?"),
        S(["Eğim ({w} − {u}) / ({q} − {p}) = {=2*e}/{=2*hh}.", "{=p+hh}, iki apsisin tam ortasıdır; doğrusal fonksiyonda değer de tam ortadadır.", "f({=p+hh}) = ({u} + {w}) / 2 = {x}."],
          ["Slope ({w} − {u}) / ({q} − {p}) = {=2*e}/{=2*hh}.", "{=p+hh} is exactly halfway between the two x-values; for a linear function the value is halfway too.", "f({=p+hh}) = ({u} + {w}) / 2 = {x}."],
          ["Steigung ({w} − {u}) / ({q} − {p}) = {=2*e}/{=2*hh}.", "{=p+hh} liegt genau in der Mitte der beiden x-Werte; bei einer linearen Funktion liegt auch der Wert in der Mitte.", "f({=p+hh}) = ({u} + {w}) / 2 = {x}."])),
      K({ a: { min: 2, max: 6 }, l: { min: 1, max: 4 }, g: { min: 2, max: 6 }, L: "a * l", U: "a * (l + g)", x: "g", d1: "U - L", d2: "l + g", d3: "l", d4: "g + 1" }, [],
        T("f(x) = {a}x fonksiyonu bir [m, n] aralığında tanımlıdır ve bu aralıktaki değerleri tam olarak {L} ile {U} arasındadır (uçlar dahil, şekil). n − m kaçtır?",
          "The function f(x) = {a}x is defined on an interval [m, n], and its values on this interval run exactly from {L} to {U} (ends included, figure). What is n − m?",
          "Die Funktion f(x) = {a}x ist auf einem Intervall [m, n] definiert, und ihre Werte dort reichen genau von {L} bis {U} (Ränder eingeschlossen, Abbildung). Wie groß ist n − m?"),
        S(["f artandır; f(m) = {L} ve f(n) = {U}.", "{a}m = {L} ⇒ m = {l}; {a}n = {U} ⇒ n = {=l+g}.", "n − m = {x}."],
          ["f is increasing; f(m) = {L} and f(n) = {U}.", "{a}m = {L} ⇒ m = {l}; {a}n = {U} ⇒ n = {=l+g}.", "n − m = {x}."],
          ["f ist steigend; f(m) = {L} und f(n) = {U}.", "{a}m = {L} ⇒ m = {l}; {a}n = {U} ⇒ n = {=l+g}.", "n − m = {x}."])),
    ],
  });

  // ---------- 3) Mutlak değer fonksiyonunun parçalı yazılışı ----------
  add({
    id: "mat-9-mutlak-parcali", topic: "mat-mutlak", level: 2,
    ...K({ h: { min: 2, max: 7 }, k: { min: 1, max: 6 }, x: "h + k", d1: "h - k", d2: "h", d3: "h + k + 1", d4: "2 * h + k" }, ["h > k"],
      T("f(x) = |x − {h}| + {k} fonksiyonu x < {h} için f(x) = −x + m biçiminde yazılabiliyor (şekil). m kaçtır?",
        "For x < {h} the function f(x) = |x − {h}| + {k} can be written as f(x) = −x + m (figure). What is m?",
        "Für x < {h} lässt sich f(x) = |x − {h}| + {k} als f(x) = −x + m schreiben (Abbildung). Wie groß ist m?"),
      S(["x < {h} ise x − {h} < 0, bu yüzden |x − {h}| = −(x − {h}) = −x + {h}.", "f(x) = −x + {h} + {k}.", "m = {x}."],
        ["If x < {h}, then x − {h} < 0, so |x − {h}| = −(x − {h}) = −x + {h}.", "f(x) = −x + {h} + {k}.", "m = {x}."],
        ["Für x < {h} ist x − {h} < 0, also |x − {h}| = −(x − {h}) = −x + {h}.", "f(x) = −x + {h} + {k}.", "m = {x}."])),
    // Kurgular: mutlak değeri parçalı yazınca sabit terim, tepe noktası ve eğimden değer, istasyona uzaklığın belirli değerden az olduğu süre, parçalı tanımdan en küçük değer, yatay doğrunun altında kalan tam sayılar
    scenarios: [
      {},
      K({ a: { min: 2, max: 4 }, h: { min: 1, max: 5 }, k: { min: 1, max: 6 }, e: { min: 2, max: 4 }, P: "h + e", x: "a * e + k", d1: "e + k", d2: "a * P + k", d3: "a * e - k", d4: "a * (e + k)" }, ["d3 > 0"],
        T("Şekilde tepe noktası ({h}, {k}) olan f(x) = a|x − {h}| + {k} fonksiyonunun grafiği verilmiştir; grafik ({=h+1}, {=k+a}) noktasından da geçiyor. f({P}) kaçtır?",
          "The figure shows the graph of f(x) = a|x − {h}| + {k} with vertex ({h}, {k}); the graph also passes through ({=h+1}, {=k+a}). What is f({P})?",
          "Die Abbildung zeigt den Graphen von f(x) = a|x − {h}| + {k} mit Scheitel ({h}, {k}); er geht auch durch ({=h+1}, {=k+a}). Wie groß ist f({P})?"),
        S(["f({=h+1}) = a · 1 + {k} = {=k+a} ⇒ a = {a}.", "f({P}) = {a} · |{P} − {h}| + {k} = {a} · {e} + {k}.", "{x}."],
          ["f({=h+1}) = a · 1 + {k} = {=k+a} ⇒ a = {a}.", "f({P}) = {a} · |{P} − {h}| + {k} = {a} · {e} + {k}.", "{x}."],
          ["f({=h+1}) = a · 1 + {k} = {=k+a} ⇒ a = {a}.", "f({P}) = {a} · |{P} − {h}| + {k} = {a} · {e} + {k}.", "{x}."])),
      K({ v: { min: 40, max: 90 }, n: { min: 2, max: 4 }, s: "v * n", i: { min: 1, max: 4 }, D: "v * i / 2", x: "i", d1: "i / 2", d2: "n", d3: "2 * i", d4: "i + 1" }, ["v % 10 == 0", "D < s", "D % 1 == 0"],
        T("Bir tren düz bir hat üzerinde sabit saatte {v} km hızla ilerliyor ve hareketinden {n} saat sonra bir istasyonun önünden geçip yoluna devam ediyor. Trenin istasyona uzaklığı t saat sonra d(t) = |{v}t − {s}| km'dir (şekil). Tren kaç saat boyunca istasyona {D} km'den daha yakındır?",
          "A train runs along a straight track at a constant {v} km/h and passes a station {n} hours after setting off, then carries on. Its distance from the station after t hours is d(t) = |{v}t − {s}| km (figure). For how many hours is the train closer than {D} km to the station?",
          "Ein Zug fährt auf gerader Strecke mit konstant {v} km/h und fährt {n} Stunden nach der Abfahrt an einem Bahnhof vorbei, dann weiter. Sein Abstand zum Bahnhof nach t Stunden ist d(t) = |{v}t − {s}| km (Abbildung). Wie viele Stunden lang ist der Zug näher als {D} km am Bahnhof?"),
        S(["|{v}t − {s}| < {D} ⇔ −{D} < {v}t − {s} < {D}.", "{=s-D} < {v}t < {=s+D} ⇔ {=(s-D)/v} < t < {=(s+D)/v}.", "Süre {=(s+D)/v} − {=(s-D)/v} = {x} saat."],
          ["|{v}t − {s}| < {D} ⇔ −{D} < {v}t − {s} < {D}.", "{=s-D} < {v}t < {=s+D} ⇔ {=(s-D)/v} < t < {=(s+D)/v}.", "Duration {=(s+D)/v} − {=(s-D)/v} = {x} hours."],
          ["|{v}t − {s}| < {D} ⇔ −{D} < {v}t − {s} < {D}.", "{=s-D} < {v}t < {=s+D} ⇔ {=(s-D)/v} < t < {=(s+D)/v}.", "Dauer {=(s+D)/v} − {=(s-D)/v} = {x} Stunden."]), { unit: "h" }),
      K({ h: { min: 3, max: 9 }, k: { min: 1, max: 6 }, x: "k", d1: "h", d2: "h + k", d3: "h - k", d4: "2 * k" }, ["h > k + 1", "d4 != d1", "d4 != d3"],
        T("Bir f fonksiyonu şekildeki gibi parçalı tanımlanmıştır. f'nin en küçük değeri kaçtır?",
          "A function f is defined piecewise as in the figure. What is the least value of f?",
          "Eine Funktion f ist wie in der Abbildung abschnittsweise definiert. Welches ist der kleinste Wert von f?"),
        S(["İki parça x = {h} noktasında birleşir: {h} − {=h-k} = {k} ve −{h} + {=h+k} = {k}.", "Bu tanım f(x) = |x − {h}| + {k} demektir; |x − {h}| ≥ 0.", "En küçük değer x = {h} iken {x}."],
          ["The two pieces meet at x = {h}: {h} − {=h-k} = {k} and −{h} + {=h+k} = {k}.", "This definition means f(x) = |x − {h}| + {k}; |x − {h}| ≥ 0.", "The least value, at x = {h}, is {x}."],
          ["Die beiden Teile treffen sich bei x = {h}: {h} − {=h-k} = {k} und −{h} + {=h+k} = {k}.", "Diese Definition bedeutet f(x) = |x − {h}| + {k}; |x − {h}| ≥ 0.", "Der kleinste Wert, bei x = {h}, ist {x}."])),
      K({ h: { min: 2, max: 8 }, k: { min: 1, max: 4 }, g: { min: 2, max: 6 }, c: "k + g", x: "2 * g + 1", d1: "2 * g", d2: "g + 1", d3: "2 * c + 1", d4: "2 * g - 1" }, [],
        T("Şekilde f(x) = |x − {h}| + {k} fonksiyonunun grafiği ve y = {c} doğrusu verilmiştir. Kaç tam sayı x için f(x) ≤ {c} olur?",
          "The figure shows the graph of f(x) = |x − {h}| + {k} and the line y = {c}. For how many integers x is f(x) ≤ {c}?",
          "Die Abbildung zeigt den Graphen von f(x) = |x − {h}| + {k} und die Gerade y = {c}. Für wie viele ganze Zahlen x gilt f(x) ≤ {c}?"),
        S(["|x − {h}| + {k} ≤ {c} ⇒ |x − {h}| ≤ {g}: x, {h} noktasına en çok {g} birim uzaklıktadır.", "{=h-g} ≤ x ≤ {=h+g}.", "{x} tam sayı."],
          ["|x − {h}| + {k} ≤ {c} ⇒ |x − {h}| ≤ {g}: x is at most {g} units from {h}.", "{=h-g} ≤ x ≤ {=h+g}.", "{x} integers."],
          ["|x − {h}| + {k} ≤ {c} ⇒ |x − {h}| ≤ {g}: x ist höchstens {g} Einheiten von {h} entfernt.", "{=h-g} ≤ x ≤ {=h+g}.", "{x} ganze Zahlen."])),
    ],
  });
})();
