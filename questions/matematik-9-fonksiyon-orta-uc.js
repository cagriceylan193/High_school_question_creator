// MATEMATİK · 9. sınıf (Maarif MAT.9.2 nicelikler ve değişimler: doğrusal fonksiyon f(x) = x ve türevleri; eğim,
// sıfır, işaret, parçalı gösterim, en büyük ve en küçük değer), orta düzey: parçalı tanımlı fonksiyonlar ve ücret
// tarifeleri; doğrusal fonksiyonların işaret incelemesi; ötelenen ve eğimi değişen doğrular (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-fonksiyon-orta-uc.js parçalı kuralları doğrudan uygular,
// işaret sorularında tam sayıları tek tek dener, dönüşümleri noktaları kaydırarak hesaplar.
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
    "mat-9-parcali-orta": [
      (v, f) => kutu(f, ["f(x) = " + v.a + "x + " + v.b + ",  x < " + v.c, "f(x) = x + " + v.d + ",  x ≥ " + v.c]),
      (v, f) => grafik(f, [[(x) => v.m1 * x + v.n1, 0, v.c], [(x) => v.m1 * v.c + v.n1 + v.m2 * (x - v.c), v.c, v.c + 4]], { x: [-1, v.c + 5], y: [-1, v.m1 * v.c + v.n1 + 4 * v.m2 + 3], tik: true }),
      (v, f) => tablo(f, [[L(f, "süre", "time", "Dauer"), L(f, "ilk " + v.s + " saat", "first " + v.s + " h", "erste " + v.s + " h"), L(f, "sonraki her saat", "each further hour", "jede weitere Stunde")], [L(f, "ücret", "fee", "Gebühr"), v.F + " TL", v.e + " TL"]]),
      (v, f) => kutu(f, ["f(x) = " + v.a + "x − " + v.b + ",  x < " + v.c, "f(x) = " + v.p + "x + " + v.q + ",  x ≥ " + v.c, L(f, "f(x) = " + v.yv, "f(x) = " + v.yv, "f(x) = " + v.yv)]),
      (v, f) => kutu(f, ["f(x) = " + v.a + "x + k,  x < " + v.c, "f(x) = x + " + v.d + ",  x ≥ " + v.c, L(f, "iki parça x = " + v.c + " noktasında birleşiyor", "the pieces meet at x = " + v.c, "die Teile treffen sich bei x = " + v.c)]),
    ],
    "mat-9-isaret-orta": [
      (v, f) => grafik(f, [[(x) => v.a * x - v.b, v.b / v.a - 4, v.b / v.a + 4]], { x: [v.b / v.a - 5, v.b / v.a + 5], y: [-4 * v.a - 2, 4 * v.a + 2], not: "f(x) = " + v.a + "x − " + v.b }),
      (v, f) => grafik(f, [[(x) => v.m1 * x + v.n1, -6, 10], [(x) => v.m2 * x + v.n2, -6, 10]], { x: [-7, 11], y: [Math.min(v.m1 * -6 + v.n1, v.m2 * -6 + v.n2) - 2, Math.max(v.m1 * 10 + v.n1, v.m2 * 10 + v.n2) + 2], not: "f(x) = " + v.m1 + "x + " + v.n1 + ",  g(x) = " + v.m2 + "x + " + v.n2 }),
      (v, f) => tablo(f, [["x", "x < " + f.n(v.p), f.n(v.p), L(f, "arası", "between", "dazwischen"), String(v.q), "x > " + v.q], [(v.p < 0 ? "x + " + (-v.p) : "x − " + v.p), "−", "0", "+", "+", "+"], ["x − " + v.q, "−", "−", "−", "0", "+"]]),
      (v, f) => grafik(f, [[(x) => v.T0 - v.r * x, 0, v.T0 / v.r + 3]], { x: [-1, v.T0 / v.r + 4], y: [-v.r * 3 - 2, v.T0 + 3], nokta: [[0, v.T0, ""]], not: L(f, "sıcaklık (°C) − saat", "temperature (°C) − hour", "Temperatur (°C) − Stunde") }),
      (v, f) => kutu(f, ["f(x) = " + v.a + " − x", "g(x) = x − " + v.b, L(f, "f(x) ≥ 0 ve g(x) ≥ 0", "f(x) ≥ 0 and g(x) ≥ 0", "f(x) ≥ 0 und g(x) ≥ 0")]),
    ],
    "mat-9-dogru-donusum-orta": [
      (v, f) => grafik(f, [[(x) => v.m * x + v.n, -3, 4], [(x) => v.m * x + v.n + v.k, -3, 4]], { x: [-4, 5], y: [Math.min(-3 * v.m + v.n, 0) - 2, 4 * v.m + v.n + v.k + 2], not: L(f, "y = " + v.m + "x + " + v.n + " ve " + v.k + " birim yukarı ötelenmiş hâli", "y = " + v.m + "x + " + v.n + " and its shift " + v.k + " up", "y = " + v.m + "x + " + v.n + " und um " + v.k + " nach oben verschoben") }),
      (v, f) => grafik(f, [[(x) => x, -2, 6], [(x) => x - v.h, v.h - 2, v.h + 6]], { x: [-3, v.h + 7], y: [-3, 7], not: L(f, "y = x ve " + v.h + " birim sağa ötelenmiş hâli", "y = x and its shift " + v.h + " right", "y = x und um " + v.h + " nach rechts verschoben") }),
      (v, f) => grafik(f, [[(x) => v.m * x, -1, 4], [(x) => v.k * v.m * x, -1, 4 / v.k]], { x: [-2, 5], y: [-v.k * v.m - 1, 4 * v.m + 2], not: "y = " + v.m + "x,  y = " + v.k * v.m + "x" }),
      (v, f) => grafik(f, [[(x) => v.m * x + v.n, -4, 4], [(x) => -v.m * x + v.n, -4, 4]], { x: [-5, 5], y: [-4 * v.m + v.n - 1, 4 * v.m + v.n + 1], not: L(f, "f ve y eksenine göre yansıması", "f and its reflection in the y-axis", "f und sein Spiegelbild an der y-Achse") }),
      (v, f) => kutu(f, ["f(x) = " + v.m + "x + " + v.n, "g(x) = f(x − " + v.h + ") + " + v.k]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Parçalı tanımlı fonksiyonlar ----------
  add({
    id: "mat-9-parcali-orta", topic: "mat-fonksiyon", level: 2,
    ...K({ a: { min: 2, max: 4 }, b: { min: 1, max: 9 }, c: { min: 1, max: 5 }, d: { min: 1, max: 9 }, x: "a * (c - 1) + b + c + 1 + d", d1: "a * (c + 1) + b + c - 1 + d", d2: "a * (c - 1) + b", d3: "c + 1 + d", d4: "x + a" }, [],
      T("Şekilde parçalı olarak tanımlanan f fonksiyonu için f({=c-1}) + f({=c+1}) toplamı kaçtır?",
        "For the piecewise function f in the figure, what is f({=c-1}) + f({=c+1})?",
        "Wie groß ist f({=c-1}) + f({=c+1}) für die stückweise definierte Funktion f der Abbildung?"),
      S(["{=c-1} < {c} olduğundan birinci kural: f({=c-1}) = {a} · {=c-1} + {b} = {=a*(c-1)+b}.", "{=c+1} ≥ {c} olduğundan ikinci kural: f({=c+1}) = {=c+1} + {d} = {=c+1+d}.", "Toplam {x}."],
        ["{=c-1} < {c}, so the first rule: f({=c-1}) = {a} · {=c-1} + {b} = {=a*(c-1)+b}.", "{=c+1} ≥ {c}, so the second rule: f({=c+1}) = {=c+1} + {d} = {=c+1+d}.", "The sum is {x}."],
        ["{=c-1} < {c}, also die erste Regel: f({=c-1}) = {a} · {=c-1} + {b} = {=a*(c-1)+b}.", "{=c+1} ≥ {c}, also die zweite Regel: f({=c+1}) = {=c+1} + {d} = {=c+1+d}.", "Die Summe ist {x}."])),
    // Kurgular: iki parçadan iki değerin toplamı, eğimi değişen grafikten değer, otopark ücreti, değeri verilen noktayı doğru parçada bulma, iki parçanın birleşmesi için sabit
    scenarios: [
      {},
      K({ m1: { min: 1, max: 3 }, n1: { min: 0, max: 4 }, c: { min: 2, max: 4 }, m2: { min: 1, max: 3 }, x: "m1 * c + n1 + 2 * m2", d1: "m1 * (c + 2) + n1", d2: "m1 * c + n1", d3: "x + m2", d4: "m2 * (c + 2)" }, ["m1 != m2"],
        T("Şekildeki grafik iki doğru parçasından oluşur; x = {c} noktasında grafiğin eğimi değişmektedir. f({=c+2}) değeri kaçtır?",
          "The graph in the figure consists of two line segments; its slope changes at x = {c}. What is f({=c+2})?",
          "Der Graph der Abbildung besteht aus zwei Strecken; bei x = {c} ändert sich die Steigung. Wie groß ist f({=c+2})?"),
        S(["Grafikten f({c}) = {=m1*c+n1} okunur.", "x = {c} sonrasında eğim {m2}: x her 1 arttığında f(x) {m2} artar.", "f({=c+2}) = {=m1*c+n1} + 2 · {m2} = {x}."],
          ["From the graph f({c}) = {=m1*c+n1}.", "After x = {c} the slope is {m2}: each step of 1 adds {m2}.", "f({=c+2}) = {=m1*c+n1} + 2 · {m2} = {x}."],
          ["Aus dem Graphen f({c}) = {=m1*c+n1}.", "Nach x = {c} ist die Steigung {m2}: pro Schritt 1 kommt {m2} dazu.", "f({=c+2}) = {=m1*c+n1} + 2 · {m2} = {x}."])),
      K({ s: { min: 1, max: 3 }, F: { min: 20, max: 60 }, e: { min: 5, max: 20 }, u: { min: 1, max: 8 }, t: "s + u", x: "F + e * u", d1: "F + e * t", d2: "e * t", d3: "F + e * (u - 1)", d4: "F * t" }, [],
        T("Bir otoparkın ücret tarifesi şekildeki tabloda verilmiştir: ilk {s} saat için {F} TL, sonraki her saat için {e} TL ödeniyor. Otoparkta {t} saat kalan bir araç için kaç TL ödenir?",
          "A car park's fees are in the table of the figure: {F} TL for the first {s} hours and {e} TL for each further hour. How many TL does a car pay for {t} hours?",
          "Die Gebühren eines Parkhauses stehen in der Tabelle der Abbildung: {F} TL für die ersten {s} Stunden, {e} TL für jede weitere Stunde. Wie viele TL kosten {t} Stunden?"),
        S(["Ücret parçalı bir fonksiyondur: t > {s} için f(t) = {F} + {e}(t − {s}).", "Ek süre {t} − {s} = {u} saat.", "f({t}) = {F} + {e} · {u} = {x} TL."],
          ["The fee is piecewise: for t > {s}, f(t) = {F} + {e}(t − {s}).", "The extra time is {t} − {s} = {u} hours.", "f({t}) = {F} + {e} · {u} = {x} TL."],
          ["Die Gebühr ist stückweise: für t > {s} gilt f(t) = {F} + {e}(t − {s}).", "Die Zusatzzeit ist {t} − {s} = {u} Stunden.", "f({t}) = {F} + {e} · {u} = {x} TL."])),
      K({ a: { min: 2, max: 4 }, b: { min: 1, max: 6 }, c: { min: 2, max: 5 }, p: { min: 2, max: 5 }, q: { min: 1, max: 9 }, u: { min: 0, max: 5 }, xs: "c + u", yv: "p * xs + q", x: "xs", d1: "xs + 1", d2: "xs - 1", d3: "yv - q", d4: "c + 6" }, ["(yv + b) / a >= c", "d4 != x"],
        T("Şekildeki parçalı f fonksiyonu için f(x) = {yv} eşitliğini sağlayan x değeri kaçtır?",
          "For the piecewise function f in the figure, which x satisfies f(x) = {yv}?",
          "Welches x erfüllt f(x) = {yv} für die stückweise Funktion f der Abbildung?"),
        S(["Birinci kural: {a}x − {b} = {yv} ise x = {=(yv+b)/a:2}; bu değer {c} sayısından küçük olmadığından birinci kurala uymaz.", "İkinci kural: {p}x + {q} = {yv} ise x = {xs}; {xs} ≥ {c} olduğundan uygundur.", "x = {x}."],
          ["First rule: {a}x − {b} = {yv} gives x = {=(yv+b)/a:2}, which is not less than {c}, so it does not count.", "Second rule: {p}x + {q} = {yv} gives x = {xs}, and {xs} ≥ {c}, so it is valid.", "x = {x}."],
          ["Erste Regel: {a}x − {b} = {yv} ergibt x = {=(yv+b)/a:2}; das ist nicht kleiner als {c}, also ungültig.", "Zweite Regel: {p}x + {q} = {yv} ergibt x = {xs}; wegen {xs} ≥ {c} gültig.", "x = {x}."])),
      K({ a: { min: 2, max: 3 }, c: { min: 1, max: 3 }, d: { min: 4, max: 12 }, x: "c + d - a * c", d1: "c + d", d2: "a * c", d3: "x + 1", d4: "d" }, ["d2 != x", "d4 != x"],
        T("Şekildeki parçalı f fonksiyonunun iki parçası x = {c} noktasında birleşmektedir; yani iki kural bu noktada aynı değeri verir. k kaçtır?",
          "The two pieces of the function f in the figure meet at x = {c}, so both rules give the same value there. What is k?",
          "Die beiden Teile von f in der Abbildung treffen sich bei x = {c}; beide Regeln liefern dort denselben Wert. Wie groß ist k?"),
        S(["x = {c} için ikinci kural {c} + {d} = {=c+d} verir.", "Birinci kural da aynı değeri vermelidir: {a} · {c} + k = {=c+d}.", "k = {=c+d} − {=a*c} = {x}."],
          ["At x = {c} the second rule gives {c} + {d} = {=c+d}.", "The first rule must give the same: {a} · {c} + k = {=c+d}.", "k = {=c+d} − {=a*c} = {x}."],
          ["Bei x = {c} liefert die zweite Regel {c} + {d} = {=c+d}.", "Die erste muss dasselbe liefern: {a} · {c} + k = {=c+d}.", "k = {=c+d} − {=a*c} = {x}."])),
    ],
  });

  // ---------- 2) Doğrusal fonksiyonda işaret ----------
  add({
    id: "mat-9-isaret-orta", topic: "mat-fonksiyon", level: 2,
    ...K({ a: { min: 2, max: 5 }, b: { min: 3, max: 30 }, x: "floor(b / a) + 1", d1: "floor(b / a)", d2: "b", d3: "x + 1", d4: "b - a" }, ["b % a != 0"],
      T("Grafiği şekilde verilen f(x) = {a}x − {b} fonksiyonunun pozitif değer aldığı en küçük x tam sayısı kaçtır?",
        "f(x) = {a}x − {b} is graphed in the figure. What is the smallest integer x for which f(x) is positive?",
        "f(x) = {a}x − {b} ist in der Abbildung dargestellt. Für welche kleinste ganze Zahl x ist f(x) positiv?"),
      S(["f(x) > 0 ise {a}x > {b}, yani x > {=b/a:2}.", "f artan bir fonksiyondur; sıfırının sağında pozitiftir.", "{=b/a:2} sayısından büyük en küçük tam sayı {x}."],
        ["f(x) > 0 means {a}x > {b}, so x > {=b/a:2}.", "f is increasing and positive to the right of its zero.", "The smallest integer above {=b/a:2} is {x}."],
        ["f(x) > 0 heißt {a}x > {b}, also x > {=b/a:2}.", "f ist wachsend und rechts der Nullstelle positiv.", "Die kleinste ganze Zahl über {=b/a:2} ist {x}."])),
    // Kurgular: pozitif olduğu en küçük tam sayı, iki doğrunun karşılaştırılması, işaret tablosundan negatif bölge, soğuyan cismin eksiye düştüğü saat, iki koşulu sağlayan tam sayıların toplamı
    scenarios: [
      {},
      K({ m2: { min: 2, max: 3 }, g: { min: 1, max: 2 }, m1: "m2 + g", n1: { min: 1, max: 5 }, r: { min: -3, max: 6 }, n2: "n1 + g * r", x: "10 - r", d1: "11 - r", d2: "r + 5", d3: "9 - r", d4: "r + 6" }, ["d2 != x", "d4 != x", "n2 > 0"],
        T("Şekilde f(x) = {m1}x + {n1} ve g(x) = {m2}x + {n2} doğrularının grafikleri verilmiştir. −5 ile 10 arasındaki (uçlar dâhil) kaç x tam sayısı için f(x) > g(x) olur?",
          "The figure shows the lines f(x) = {m1}x + {n1} and g(x) = {m2}x + {n2}. For how many integers x from −5 to 10 (inclusive) is f(x) > g(x)?",
          "Die Abbildung zeigt die Geraden f(x) = {m1}x + {n1} und g(x) = {m2}x + {n2}. Für wie viele ganze Zahlen x von −5 bis 10 (einschließlich) gilt f(x) > g(x)?"),
        S(["f(x) − g(x) = {g}x + {n1} − {n2} = {g}x {if:n1 - n2 < 0|− {=n2-n1}|+ {=n1-n2}}.", "f(x) > g(x) ise x > {r}; doğrular x = {r} noktasında kesişir.", "{=r+1}, …, 10 tam sayıları: {x} tane."],
          ["f(x) − g(x) = {g}x + {n1} − {n2} = {g}x {if:n1 - n2 < 0|− {=n2-n1}|+ {=n1-n2}}.", "f(x) > g(x) means x > {r}; the lines cross at x = {r}.", "The integers {=r+1}, …, 10: {x} of them."],
          ["f(x) − g(x) = {g}x + {n1} − {n2} = {g}x {if:n1 - n2 < 0|− {=n2-n1}|+ {=n1-n2}}.", "f(x) > g(x) heißt x > {r}; die Geraden schneiden sich bei x = {r}.", "Die ganzen Zahlen {=r+1}, …, 10: {x} Stück."])),
      K({ p: { min: -4, max: 3 }, w: { min: 2, max: 9 }, q: "p + w", x: "w - 1", d1: "w + 1", d2: "w", d3: "w - 2", d4: "abs(p) + q" }, ["d4 != x", "d4 != d1", "d4 != d2", "d4 != d3"],
        T("Şekildeki işaret tablosu {if:p < 0|x + {=-p}|x − {p}} ve x − {q} ifadelerinin işaretlerini gösteriyor. ({if:p < 0|x + {=-p}|x − {p}}) · (x − {q}) < 0 eşitsizliğini sağlayan kaç x tam sayısı vardır?",
          "The sign table in the figure shows the signs of {if:p < 0|x + {=-p}|x − {p}} and x − {q}. How many integers x satisfy ({if:p < 0|x + {=-p}|x − {p}}) · (x − {q}) < 0?",
          "Die Vorzeichentabelle der Abbildung zeigt die Vorzeichen von {if:p < 0|x + {=-p}|x − {p}} und x − {q}. Wie viele ganze Zahlen x erfüllen ({if:p < 0|x + {=-p}|x − {p}}) · (x − {q}) < 0?"),
        S(["Çarpım, çarpanların işaretleri farklı olduğunda negatiftir.", "Tabloda bu durum {p} < x < {q} aralığındadır.", "Aradaki tam sayılar {=p+1}, …, {=q-1}: {x} tane."],
          ["The product is negative when the factors have opposite signs.", "In the table this happens for {p} < x < {q}.", "The integers {=p+1}, …, {=q-1}: {x} of them."],
          ["Das Produkt ist negativ, wenn die Faktoren verschiedene Vorzeichen haben.", "Laut Tabelle gilt das für {p} < x < {q}.", "Die ganzen Zahlen {=p+1}, …, {=q-1}: {x} Stück."])),
      K({ r: { min: 2, max: 5 }, T0: { min: 5, max: 30 }, x: "floor(T0 / r) + 1", d1: "floor(T0 / r)", d2: "T0 - r", d3: "x + 1", d4: "T0" }, ["T0 % r != 0"],
        T("Bir kış gecesi saat 0'da {T0} °C olan hava sıcaklığı her saat {r} °C düşüyor; sıcaklığın zamana göre grafiği şekildedir. Sıcaklık ilk kez saat kaçta sıfırın altında ölçülür (ölçümler tam saatlerde yapılıyor)?",
          "On a winter night the temperature is {T0} °C at hour 0 and falls by {r} °C every hour; the figure graphs it. At which whole hour is it first measured below zero?",
          "In einer Winternacht beträgt die Temperatur um 0 Uhr {T0} °C und sinkt stündlich um {r} °C; die Abbildung zeigt den Verlauf. Zu welcher vollen Stunde misst man erstmals unter null?"),
        S(["Sıcaklık T(t) = {T0} − {r}t.", "T(t) < 0 ise t > {=T0/r:2}.", "İlk tam saat {x}."],
          ["The temperature is T(t) = {T0} − {r}t.", "T(t) < 0 means t > {=T0/r:2}.", "The first whole hour is {x}."],
          ["Die Temperatur ist T(t) = {T0} − {r}t.", "T(t) < 0 heißt t > {=T0/r:2}.", "Die erste volle Stunde ist {x}."])),
      K({ b: { min: 1, max: 5 }, w: { min: 2, max: 8 }, a: "b + w", x: "(a + b) * (a - b + 1) / 2", d1: "a - b + 1", d2: "a + b", d3: "x - a", d4: "x - b" }, ["d3 != d1", "d4 != d2"],
        T("f(x) = {a} − x ve g(x) = x − {b} fonksiyonları için f(x) ≥ 0 ve g(x) ≥ 0 koşullarını birlikte sağlayan x tam sayılarının toplamı kaçtır (şekil)?",
          "For f(x) = {a} − x and g(x) = x − {b}, what is the sum of the integers x with both f(x) ≥ 0 and g(x) ≥ 0 (figure)?",
          "Für f(x) = {a} − x und g(x) = x − {b}: Wie groß ist die Summe der ganzen Zahlen x mit f(x) ≥ 0 und g(x) ≥ 0 (Abbildung)?"),
        S(["f(x) ≥ 0 ise x ≤ {a}; g(x) ≥ 0 ise x ≥ {b}.", "Ortak tam sayılar {b}, {=b+1}, …, {a}.", "Toplamları {x}."],
          ["f(x) ≥ 0 means x ≤ {a}; g(x) ≥ 0 means x ≥ {b}.", "The common integers are {b}, {=b+1}, …, {a}.", "Their sum is {x}."],
          ["f(x) ≥ 0 heißt x ≤ {a}; g(x) ≥ 0 heißt x ≥ {b}.", "Gemeinsam: {b}, {=b+1}, …, {a}.", "Ihre Summe ist {x}."])),
    ],
  });

  // ---------- 3) Doğrunun dönüşümleri ----------
  add({
    id: "mat-9-dogru-donusum-orta", topic: "mat-fonksiyon", level: 2,
    ...K({ m: { min: 1, max: 4 }, n: { min: 1, max: 6 }, k: { min: 1, max: 6 }, x: "n + k + m", d1: "n + m", d2: "n + k", d3: "m * k", d4: "x + 1" }, ["d3 != x"],
      T("y = {m}x + {n} doğrusu {k} birim yukarı ötelenerek yeni bir doğru elde ediliyor (şekil). Yeni doğrunun eğimi ile y eksenini kestiği noktanın ordinatının toplamı kaçtır?",
        "The line y = {m}x + {n} is shifted {k} units up to give a new line (figure). What is the sum of the new line's slope and its y-intercept?",
        "Die Gerade y = {m}x + {n} wird um {k} Einheiten nach oben verschoben (Abbildung). Wie groß ist die Summe aus Steigung und y-Achsenabschnitt der neuen Geraden?"),
      S(["Yukarı öteleme eğimi değiştirmez; eğim {m}.", "Yeni doğru y = {m}x + {=n+k}; y eksenini (0, {=n+k}) noktasında keser.", "{m} + {=n+k} = {x}."],
        ["A shift up keeps the slope {m}.", "The new line is y = {m}x + {=n+k}; it meets the y-axis at (0, {=n+k}).", "{m} + {=n+k} = {x}."],
        ["Eine Verschiebung nach oben ändert die Steigung {m} nicht.", "Die neue Gerade ist y = {m}x + {=n+k}; sie schneidet die y-Achse in (0, {=n+k}).", "{m} + {=n+k} = {x}."])),
    // Kurgular: yukarı ötelenen doğrunun eğimi ve kesişimi, sağa ötelenen y = x doğrusunda değer, eğimi katlanan doğrularda fark, y eksenine göre yansıyan doğruda değer, öteleme bileşkesinde değer
    scenarios: [
      {},
      K({ h: { min: 1, max: 5 }, a: { min: 2, max: 12 }, x: "a - h", d1: "a + h", d2: "h", d3: "a", d4: "x + 1" }, ["a > h", "d2 != x"],
        T("y = x doğrusu {h} birim sağa ötelenerek elde edilen doğru (şekil) ({a}, t) noktasından geçiyor. t kaçtır?",
          "The line y = x is shifted {h} units right (figure); the new line passes through ({a}, t). What is t?",
          "Die Gerade y = x wird um {h} Einheiten nach rechts verschoben (Abbildung); die neue Gerade geht durch ({a}, t). Wie groß ist t?"),
        S(["Sağa öteleme x yerine x − {h} yazdırır: y = x − {h}.", "x = {a} için y = {a} − {h}.", "t = {x}."],
          ["A shift right replaces x by x − {h}: y = x − {h}.", "At x = {a}: y = {a} − {h}.", "t = {x}."],
          ["Eine Verschiebung nach rechts ersetzt x durch x − {h}: y = x − {h}.", "Bei x = {a}: y = {a} − {h}.", "t = {x}."])),
      K({ m: { min: 1, max: 3 }, k: { min: 2, max: 3 }, c: { min: 1, max: 4 }, x: "(k - 1) * m * c", d1: "k * m * c", d2: "m * c", d3: "k * m", d4: "x + m" }, ["d3 != x", "d2 != x"],
        T("Şekilde y = {m}x ve eğimi bunun {k} katı olan y = {=k*m}x doğruları verilmiştir. x = {c} için iki doğrunun ordinatları arasındaki fark kaçtır?",
          "The figure shows y = {m}x and y = {=k*m}x, whose slope is {k} times as large. What is the difference of their y-values at x = {c}?",
          "Die Abbildung zeigt y = {m}x und y = {=k*m}x mit {k}-facher Steigung. Wie groß ist der Unterschied der y-Werte bei x = {c}?"),
        S(["x = {c} için birinci doğruda y = {=m*c}.", "İkinci doğruda y = {=k*m*c}.", "Fark {=k*m*c} − {=m*c} = {x}."],
          ["At x = {c} the first line has y = {=m*c}.", "The second has y = {=k*m*c}.", "The difference is {=k*m*c} − {=m*c} = {x}."],
          ["Bei x = {c} hat die erste Gerade y = {=m*c}.", "Die zweite hat y = {=k*m*c}.", "Der Unterschied ist {=k*m*c} − {=m*c} = {x}."])),
      K({ m: { min: 1, max: 4 }, n: { min: 1, max: 8 }, p: { min: -4, max: -1 }, x: "n - m * p", d1: "n + m * p", d2: "0 - m * p", d3: "n", d4: "x + m" }, ["d1 > 0", "d2 != d3"],
        T("f(x) = {m}x + {n} doğrusunun y eksenine göre yansıması g fonksiyonunun grafiğidir (şekil). g({p}) kaçtır?",
          "The reflection of the line f(x) = {m}x + {n} in the y-axis is the graph of g (figure). What is g({p})?",
          "Das Spiegelbild der Geraden f(x) = {m}x + {n} an der y-Achse ist der Graph von g (Abbildung). Wie groß ist g({p})?"),
        S(["y eksenine göre yansımada x yerine −x yazılır: g(x) = {m} · (−x) + {n}.", "g({p}) = {m} · ({=-p}) + {n}.", "= {x}."],
          ["Reflecting in the y-axis replaces x by −x: g(x) = {m} · (−x) + {n}.", "g({p}) = {m} · ({=-p}) + {n}.", "= {x}."],
          ["Die Spiegelung an der y-Achse ersetzt x durch −x: g(x) = {m} · (−x) + {n}.", "g({p}) = {m} · ({=-p}) + {n}.", "= {x}."])),
      K({ m: { min: 2, max: 5 }, n: { min: 1, max: 9 }, h: { min: 1, max: 4 }, k: { min: 1, max: 6 }, u: { min: 1, max: 6 }, a: "h + u", x: "m * u + n + k", d1: "m * (a + h) + n + k", d2: "m * u + n - k", d3: "m * a + n + k", d4: "m * u + n" }, [],
        T("f(x) = {m}x + {n} olmak üzere g(x) = f(x − {h}) + {k} biçiminde tanımlanıyor (şekil). g({a}) kaçtır?",
          "With f(x) = {m}x + {n}, the function g is defined by g(x) = f(x − {h}) + {k} (figure). What is g({a})?",
          "Mit f(x) = {m}x + {n} ist g(x) = f(x − {h}) + {k} (Abbildung). Wie groß ist g({a})?"),
        S(["g({a}) = f({a} − {h}) + {k} = f({u}) + {k}.", "f({u}) = {m} · {u} + {n} = {=m*u+n}.", "g({a}) = {=m*u+n} + {k} = {x}."],
          ["g({a}) = f({a} − {h}) + {k} = f({u}) + {k}.", "f({u}) = {m} · {u} + {n} = {=m*u+n}.", "g({a}) = {=m*u+n} + {k} = {x}."],
          ["g({a}) = f({a} − {h}) + {k} = f({u}) + {k}.", "f({u}) = {m} · {u} + {n} = {=m*u+n}.", "g({a}) = {=m*u+n} + {k} = {x}."])),
    ],
  });
})();
