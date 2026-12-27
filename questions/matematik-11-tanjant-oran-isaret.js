// MATEMATİK · 11. sınıf (Maarif MAT.11.3.1 tanjant fonksiyonu, periyot ve radyan; MAT.11.3.3-6 üstel artış ve azalış;
// MAT.11.3.7-8 fonksiyonlarda dört işlem): tanjant fonksiyonunun asimptotları, periyodu ve değerleri, sabit oranla
// artan ve azalan nicelikler, iki doğrusal fonksiyonun toplamı, farkı, çarpımı ve bölümünün işareti (şekilli).
// Kalıplar 11. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-tanjant-oran-isaret.js tanjantı Math.tan ile tarayarak,
// üstel değerleri yıl yıl çarparak, işaret sorularını tam sayıları tek tek deneyerek bulur.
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

  const RD = Math.PI / 180;
  const tanDallar = (g, a, b, P) => { const D = []; for (let s = a; s < b; s += P) D.push([g, s + 0.04 * P, s + 0.96 * P]); return D; };
  const SEKIL = {
    "mat-11-tanjant-grafik": [
      (v, f) => { const P = 180 / v.k; return grafik(f, tanDallar((x) => Math.tan(v.k * x * RD), -P / 2, 360, P), { x: [-10, 370], y: [-4, 4], not: "y = tan " + (v.k === 1 ? "" : v.k) + "x,  0° < x < 360°" }); },
      (v, f) => grafik(f, tanDallar((x) => Math.tan(x * RD), -90, 360, 180), { x: [-10, 370], y: [-4, 4], isaret: [[v.a, v.a + "°"]] }),
      (v, f) => grafik(f, tanDallar((x) => v.a * Math.tan(x * RD) + v.b, -90, 270, 180), { x: [-10, 280], y: [Math.min(-1, v.b - 3 * v.a - 1), v.b + 3 * v.a + 1], nokta: [[135, v.b - v.a, "135°"], [225, v.a + v.b, "225°"]] }),
      (v, f) => grafik(f, tanDallar((x) => Math.tan((Math.PI * x) / v.k), -v.k / 2, 2 * v.k, v.k), { x: [-0.2 * v.k, 2.1 * v.k], y: [-4, 4], not: "y = tan(πx / " + v.k + ")" }),
      (v, f) => grafik(f, [[(x) => v.m * x, -4, 4]], { x: [-4.5, 4.5], y: [-4.5 * v.m, 4.5 * v.m], nokta: [[v.p, v.m * v.p, "(" + v.p + ", " + v.m * v.p + ")"]] }),
    ],
    "mat-11-ustel-oran": [
      (v, f) => tablo(f, [[L(f, "yıl", "year", "Jahr"), "0", "1", "2", String(v.t)], [L(f, "değer (TL)", "value (TL)", "Wert (TL)"), String(v.P), String((v.P * 3) / 2), String((v.P * 9) / 4), "?"]]),
      (v, f) => tablo(f, [[L(f, "yıl", "year", "Jahr"), "0", "1", String(v.t)], [L(f, "değer (TL)", "value (TL)", "Wert (TL)"), String(v.P), String((v.P * 3) / 4), "?"]]),
      (v, f) => kutu(f, [L(f, "her dönem × 4/3", "each period × 4/3", "jede Periode × 4/3"), L(f, "başlangıç ", "start ", "Start ") + v.P], {}),
      (v, f) => kutu(f, [L(f, "her yıl × 3/2", "each year × 3/2", "jedes Jahr × 3/2"), v.t + L(f, " yıl sonra ", " years later ", " Jahre später ") + v.A], {}),
      (v, f) => kutu(f, [L(f, "her yıl %50 artış", "50% growth each year", "50 % Wachstum pro Jahr"), L(f, "hedef: başlangıcın " + v.k + " katı", "goal: " + v.k + " times the start", "Ziel: " + v.k + "-fache")], {}),
    ],
    "mat-11-fonk-isaret": [
      (v, f) => grafik(f, [[(x) => x - v.a, v.a - 3, v.b + 3], [(x) => v.b - x, v.a - 3, v.b + 3]], { x: [Math.min(-0.5, v.a - 3.5), v.b + 3.5], y: [-6, 6], nokta: [[v.a, 0, String(v.a)], [v.b, 0, String(v.b)]], not: "f(x) = x − " + v.a + ",  g(x) = " + v.b + " − x" }),
      (v, f) => grafik(f, [[(x) => x - v.a, -v.n, v.n], [(x) => v.b - x, -v.n, v.n]], { x: [-v.n - 0.5, v.n + 0.5], y: [-v.n - 3, v.n + 3], nokta: [[v.a, 0, ""], [v.b, 0, ""]], tik: true }),
      (v, f) => grafik(f, [[(x) => x - v.a, v.a - 3, v.b + 3], [(x) => v.b - x, v.a - 3, v.b + 3]], { x: [Math.min(-0.5, v.a - 3.5), v.b + 3.5], y: [-6, 6], nokta: [[v.a, 0, String(v.a)], [v.b, 0, String(v.b)]], not: "(f + g)(" + v.c + ") ?" }),
      (v, f) => grafik(f, [[(x) => (x - v.a) * (v.b - x), v.a - 1, v.b + 1]], { x: [Math.min(-0.5, v.a - 1.5), v.b + 1.5], y: [-3, ((v.b - v.a) / 2) ** 2 + 3], not: "(f · g)(x)" }),
      (v, f) => grafik(f, [[(x) => x - v.a, v.a - 3, v.b + 3], [(x) => v.b - x, v.a - 3, v.b + 3]], { x: [Math.min(-0.5, v.a - 3.5), v.b + 3.5], y: [-6, 6], nokta: [[v.a, 0, String(v.a)], [v.b, 0, String(v.b)]], not: "f(x) = g(x) ?" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Tanjant fonksiyonu ----------
  add({
    id: "mat-11-tanjant-grafik", topic: "mat-trigonometri", level: 2,
    ...K({ k: { min: 1, max: 6 }, x: "2 * k", d1: "k", d2: "2 * k + 1", d3: "4 * k", d4: "2 * k - 1" }, ["d4 > 0", "d4 != d1"],
      T("f(x) = tan {if:k == 1||{k}}x fonksiyonunun grafiği 0° < x < 360° aralığında şekilde verilmiştir. Grafiğin bu aralıkta kaç tane düşey asimptotu vardır?",
        "The figure shows the graph of f(x) = tan {if:k == 1||{k}}x for 0° < x < 360°. How many vertical asymptotes does it have on this interval?",
        "Die Abbildung zeigt den Graphen von f(x) = tan {if:k == 1||{k}}x für 0° < x < 360°. Wie viele senkrechte Asymptoten hat er dort?"),
      S(["tan u, u = 90° + 180° · m değerlerinde tanımsızdır.", "{k}x = 90° + 180° · m ⇒ x = (90° + 180° · m) / {k}; periyot {=180/k}°.", "0° < x < 360° aralığında m = 0, 1, …, {=2*k-1}: {x} asimptot."],
        ["tan u has no value at u = 90° + 180° · m.", "{k}x = 90° + 180° · m ⇒ x = (90° + 180° · m) / {k}; period {=180/k}°.", "For 0° < x < 360°, m = 0, 1, …, {=2*k-1}: {x} asymptotes."],
        ["tan u ist bei u = 90° + 180° · m nicht definiert.", "{k}x = 90° + 180° · m ⇒ x = (90° + 180° · m) / {k}; Periode {=180/k}°.", "Für 0° < x < 360° ist m = 0, 1, …, {=2*k-1}: {x} Asymptoten."])),
    // Kurgular: asimptot sayısı, aynı tanjant değerini veren ikinci açı, tanjantlı ifadede değerler, radyanla verilen periyot, bitim kenarından tanjant
    scenarios: [
      {},
      K({ j: { min: 1, max: 35 }, a: "5 * j", x: "a + 180", d1: "180 - a", d2: "360 - a", d3: "a + 90", d4: "a" }, ["a != 90", "d3 != d2"],
        T("Şekilde y = tan x fonksiyonunun grafiği ve x = {a}° doğrusu verilmiştir. 180° < b < 360° olmak üzere tan b = tan {a}° eşitliğini sağlayan b açısı kaç derecedir?",
          "The figure shows y = tan x and the line x = {a}°. For 180° < b < 360°, which angle b satisfies tan b = tan {a}°?",
          "Die Abbildung zeigt y = tan x und die Gerade x = {a}°. Für welches b mit 180° < b < 360° gilt tan b = tan {a}°?"),
        S(["Tanjantın esas periyodu 180°'dir: tan(x + 180°) = tan x.", "İstenen aralıktaki açı {a}° + 180°.", "b = {x}°."],
          ["The fundamental period of tangent is 180°: tan(x + 180°) = tan x.", "The angle in the required interval is {a}° + 180°.", "b = {x}°."],
          ["Die kleinste Periode des Tangens ist 180°: tan(x + 180°) = tan x.", "Im gesuchten Intervall liegt {a}° + 180°.", "b = {x}°."]), { unit: "°" }),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 9 }, x: "2 * a + b", d1: "2 * a", d2: "a + b", d3: "3 * b", d4: "x + a" }, ["d2 != x", "d3 != x"],
        T("Şekilde f(x) = {if:a == 1||{a}}tan x + {b} fonksiyonunun grafiği verilmiştir. f(225°) − f(135°) + f(180°) ifadesinin değeri kaçtır?",
          "The figure shows f(x) = {if:a == 1||{a}}tan x + {b}. What is f(225°) − f(135°) + f(180°)?",
          "Die Abbildung zeigt f(x) = {if:a == 1||{a}}tan x + {b}. Wie groß ist f(225°) − f(135°) + f(180°)?"),
        S(["tan 225° = 1, tan 135° = −1, tan 180° = 0.", "f(225°) = {=a+b}, f(135°) = {=b-a}, f(180°) = {b}.", "{=a+b} − ({=b-a}) + {b} = {x}."],
          ["tan 225° = 1, tan 135° = −1, tan 180° = 0.", "f(225°) = {=a+b}, f(135°) = {=b-a}, f(180°) = {b}.", "{=a+b} − ({=b-a}) + {b} = {x}."],
          ["tan 225° = 1, tan 135° = −1, tan 180° = 0.", "f(225°) = {=a+b}, f(135°) = {=b-a}, f(180°) = {b}.", "{=a+b} − ({=b-a}) + {b} = {x}."])),
      K({ k: { min: 2, max: 12 }, x: "k", d1: "2 * k", d2: "k + 1", d3: "k + 2", d4: "4 * k" }, [],
        T("x gerçek sayı (radyan ölçüsünde açı katsayısı) olmak üzere f(x) = tan(πx / {k}) fonksiyonunun grafiği şekildedir. f'nin esas periyodu kaçtır?",
          "For real x (the angle in radians is πx / {k}), the figure shows f(x) = tan(πx / {k}). What is the fundamental period of f?",
          "Für reelles x (der Winkel im Bogenmaß ist πx / {k}) zeigt die Abbildung f(x) = tan(πx / {k}). Wie groß ist die kleinste Periode von f?"),
        S(["tan u fonksiyonunun periyodu π radyandır.", "πx / {k} ifadesinin π artması için x'in {k} artması gerekir.", "Periyot {x}."],
          ["The period of tan u is π radians.", "For πx / {k} to grow by π, x must grow by {k}.", "Period {x}."],
          ["Die Periode von tan u ist π.", "Damit πx / {k} um π wächst, muss x um {k} wachsen.", "Periode {x}."])),
      K({ m: { min: 1, max: 4 }, p: { min: 1, max: 4 }, x: "3 * m", d1: "m", d2: "2 * m", d3: "3 * m + 1", d4: "m * p" }, ["d4 != x", "d4 != d1", "d4 != d2"],
        T("Bir θ açısının bitim kenarı, şekildeki ({p}, {=m*p}) noktasından geçen ışındır. tan θ + tan(θ + 180°) + tan(θ + 360°) toplamı kaçtır?",
          "The terminal side of an angle θ is the ray through ({p}, {=m*p}) in the figure. What is tan θ + tan(θ + 180°) + tan(θ + 360°)?",
          "Der Endschenkel eines Winkels θ ist der Strahl durch ({p}, {=m*p}). Wie groß ist tan θ + tan(θ + 180°) + tan(θ + 360°)?"),
        S(["Bitim kenarındaki noktada tan θ = y / x = {=m*p} / {p} = {m}.", "Periyot 180° olduğundan tan(θ + 180°) = tan(θ + 360°) = {m}.", "Toplam 3 · {m} = {x}."],
          ["For a point on the terminal side, tan θ = y / x = {=m*p} / {p} = {m}.", "The period is 180°, so tan(θ + 180°) = tan(θ + 360°) = {m}.", "Sum 3 · {m} = {x}."],
          ["Für einen Punkt auf dem Endschenkel ist tan θ = y / x = {=m*p} / {p} = {m}.", "Die Periode ist 180°, also tan(θ + 180°) = tan(θ + 360°) = {m}.", "Summe 3 · {m} = {x}."])),
    ],
  });

  // ---------- 2) Sabit oranla artış ve azalış ----------
  add({
    id: "mat-11-ustel-oran", topic: "mat-logaritma", level: 2,
    ...K({ t: { min: 3, max: 5 }, u: { min: 1, max: 9 }, P: "pow(2, t) * u", x: "pow(3, t) * u", d1: "P + t * P / 2", d2: "pow(3, t - 1) * u * 2", d3: "x + P", d4: "pow(3, t + 1) * u / 2" }, ["d4 % 1 == 0", "d1 != x"],
      T("Bir koleksiyon parçasının değeri her yıl bir önceki yılın %50 fazlası oluyor; ilk yılların değerleri şekildeki tabloda verilmiştir. {t} yıl sonra değeri kaç TL olur?",
        "A collector's item gains 50% of its previous value every year; the first values are in the table. What is it worth after {t} years, in TL?",
        "Ein Sammlerstück gewinnt jedes Jahr 50 % seines Vorjahreswertes; die ersten Werte stehen in der Tabelle. Wie viel ist es nach {t} Jahren wert, in TL?"),
      S(["%50 artış her yıl 3/2 ile çarpmaktır: f(n) = {P} · (3/2)ⁿ.", "f({t}) = {P} · 3 üzeri {t} / 2 üzeri {t} = {P} · {=pow(3,t)} / {=pow(2,t)}.", "{x} TL."],
        ["A 50% increase means multiplying by 3/2 each year: f(n) = {P} · (3/2)ⁿ.", "f({t}) = {P} · 3 to the {t} / 2 to the {t} = {P} · {=pow(3,t)} / {=pow(2,t)}.", "{x} TL."],
        ["50 % Zuwachs heißt jedes Jahr mal 3/2: f(n) = {P} · (3/2)ⁿ.", "f({t}) = {P} · 3 hoch {t} / 2 hoch {t} = {P} · {=pow(3,t)} / {=pow(2,t)}.", "{x} TL."]), { unit: "TL" }),
    // Kurgular: %50 artışla değer, %25 azalışla değer, 4/3 çarpanıyla değer, son değerden başlangıç, katına ulaşma süresi
    scenarios: [
      {},
      K({ t: { min: 2, max: 3 }, u: { min: 1, max: 9 }, P: "pow(4, t) * u", x: "pow(3, t) * u", d1: "P - t * P / 4", d2: "P * 3 / 4", d3: "x + u", d4: "P / 4" }, ["d1 != x", "d2 != x"],
        T("Bir aracın değeri her yıl bir önceki yılın %25'i kadar azalıyor (şekil). Başlangıçta {P} TL olan aracın değeri {t} yıl sonra kaç TL olur?",
          "A car loses 25% of its previous value each year (figure). If it starts at {P} TL, what is it worth after {t} years, in TL?",
          "Ein Auto verliert jedes Jahr 25 % seines Vorjahreswertes (Abbildung). Wenn es {P} TL kostet, wie viel ist es nach {t} Jahren wert, in TL?"),
        S(["%25 azalış her yıl 3/4 ile çarpmaktır: f(n) = {P} · (3/4)ⁿ.", "f({t}) = {P} · {=pow(3,t)} / {=pow(4,t)}.", "{x} TL."],
          ["A 25% decrease means multiplying by 3/4 each year: f(n) = {P} · (3/4)ⁿ.", "f({t}) = {P} · {=pow(3,t)} / {=pow(4,t)}.", "{x} TL."],
          ["25 % Abnahme heißt jedes Jahr mal 3/4: f(n) = {P} · (3/4)ⁿ.", "f({t}) = {P} · {=pow(3,t)} / {=pow(4,t)}.", "{x} TL."]), { unit: "TL" }),
      K({ t: { min: 2, max: 4 }, u: { min: 1, max: 5 }, P: "pow(3, t) * u", x: "pow(4, t) * u", d1: "P + t * P / 3", d2: "pow(4, t - 1) * u * 3", d3: "x + P", d4: "x - u" }, ["d1 != x", "d2 != x"],
        T("Bir bitki kolonisindeki birey sayısı her ölçüm döneminde 4/3 katına çıkıyor. Başlangıçta {P} birey varsa {t} dönem sonra kaç birey olur (şekil)?",
          "A plant colony grows to 4/3 of its size every measuring period. Starting with {P} individuals, how many are there after {t} periods (figure)?",
          "Eine Pflanzenkolonie wächst in jeder Messperiode auf das 4/3-Fache. Mit {P} Individuen am Anfang, wie viele sind es nach {t} Perioden (Abbildung)?"),
        S(["f(n) = {P} · (4/3)ⁿ.", "f({t}) = {P} · {=pow(4,t)} / {=pow(3,t)}.", "{x} birey."],
          ["f(n) = {P} · (4/3)ⁿ.", "f({t}) = {P} · {=pow(4,t)} / {=pow(3,t)}.", "{x} individuals."],
          ["f(n) = {P} · (4/3)ⁿ.", "f({t}) = {P} · {=pow(4,t)} / {=pow(3,t)}.", "{x} Individuen."])),
      K({ t: { min: 2, max: 4 }, u: { min: 2, max: 9 }, A: "pow(3, t) * u", x: "pow(2, t) * u", d1: "A - x", d2: "pow(2, t - 1) * u * 3", d3: "x + u", d4: "A / 3" }, ["d1 != x", "d2 != x", "d4 != x", "d1 != d4"],
        T("Bir dijital oyunun kullanıcı sayısı her yıl bir önceki yılın 3/2 katı oluyor. {t} yıl sonra kullanıcı sayısı {A} bin olduğuna göre başlangıçta kaç bin kullanıcı vardı (şekil)?",
          "A game's user count becomes 3/2 of the previous year's each year. After {t} years there are {A} thousand users. How many thousand were there at the start (figure)?",
          "Die Nutzerzahl eines Spiels wird jedes Jahr das 3/2-Fache des Vorjahres. Nach {t} Jahren sind es {A} Tausend. Wie viele Tausend waren es am Anfang (Abbildung)?"),
        S(["{A} = P · (3/2) üzeri {t} = P · {=pow(3,t)} / {=pow(2,t)}.", "P = {A} · {=pow(2,t)} / {=pow(3,t)}.", "P = {x} bin."],
          ["{A} = P · (3/2) to the {t} = P · {=pow(3,t)} / {=pow(2,t)}.", "P = {A} · {=pow(2,t)} / {=pow(3,t)}.", "P = {x} thousand."],
          ["{A} = P · (3/2) hoch {t} = P · {=pow(3,t)} / {=pow(2,t)}.", "P = {A} · {=pow(2,t)} / {=pow(3,t)}.", "P = {x} Tausend."])),
      K({ j: { min: 1, max: 5 }, k: "pick(j, 2, 3, 5, 7, 10)", x: "pick(j, 2, 3, 4, 5, 6)", d1: "x + 1", d2: "x - 1", d3: "x + 3", d4: "x + 2" }, ["d2 > 0"],
        T("Bir yatırımın değeri her yıl %50 artıyor. Değer, başlangıç değerinin {k} katına ilk kez kaçıncı yılın sonunda ulaşır ya da onu geçer (şekil)?",
          "An investment grows by 50% each year. At the end of which year does it first reach or exceed {k} times its starting value (figure)?",
          "Eine Geldanlage wächst jedes Jahr um 50 %. Am Ende welchen Jahres erreicht oder übertrifft sie erstmals das {k}-Fache des Startwerts (Abbildung)?"),
        S(["Her yıl 3/2 ile çarpılır; n yıl sonra başlangıcın (3/2)ⁿ katıdır.", "(3/2)ⁿ değerleri: 1,5; 2,25; 3,375; 5,0625; 7,59…; 11,39…", "{k} katına ilk kez n = {x} yılında ulaşılır."],
          ["The value is multiplied by 3/2 each year; after n years it is (3/2)ⁿ times the start.", "(3/2)ⁿ: 1.5; 2.25; 3.375; 5.0625; 7.59…; 11.39…", "It first reaches {k} times at n = {x}."],
          ["Jedes Jahr mal 3/2; nach n Jahren das (3/2)ⁿ-Fache.", "(3/2)ⁿ: 1,5; 2,25; 3,375; 5,0625; 7,59…; 11,39…", "Das {k}-Fache wird erstmals bei n = {x} erreicht."]), { unit: "yıl" }),
    ],
  });

  // ---------- 3) Fonksiyonlarda dört işlem ve işaret ----------
  add({
    id: "mat-11-fonk-isaret", topic: "mat-fonksiyon", level: 2,
    ...K({ a: { min: 1, max: 5 }, w: { min: 3, max: 9 }, b: "a + w", x: "w - 1", d1: "w + 1", d2: "w", d3: "w - 2", d4: "b" }, ["d3 > 0", "d4 != d1"],
      T("Şekilde f(x) = x − {a} ve g(x) = {b} − x doğrularının grafikleri verilmiştir. (f · g)(x) > 0 eşitsizliğini sağlayan kaç x tam sayısı vardır?",
        "The figure shows the lines f(x) = x − {a} and g(x) = {b} − x. How many integers x satisfy (f · g)(x) > 0?",
        "Die Abbildung zeigt die Geraden f(x) = x − {a} und g(x) = {b} − x. Wie viele ganze Zahlen x erfüllen (f · g)(x) > 0?"),
      S(["f, x > {a} için pozitif; g, x < {b} için pozitif.", "Çarpım iki fonksiyon aynı işaretliyken pozitiftir: {a} < x < {b} (x < {a} iken f negatif, g pozitif).", "Tam sayılar {=a+1}, …, {=b-1}: {x} tane."],
        ["f is positive for x > {a}; g is positive for x < {b}.", "The product is positive when both have the same sign: {a} < x < {b} (for x < {a}, f is negative and g positive).", "Integers {=a+1}, …, {=b-1}: {x}."],
        ["f ist für x > {a} positiv, g für x < {b}.", "Das Produkt ist positiv, wenn beide dasselbe Vorzeichen haben: {a} < x < {b} (für x < {a} ist f negativ, g positiv).", "Ganze Zahlen {=a+1}, …, {=b-1}: {x}."])),
    // Kurgular: çarpımın pozitif olduğu tam sayılar, bölümün pozitif olmadığı tam sayılar, toplam fonksiyonunun değeri, çarpımın en büyük değeri, iki fonksiyonun eşit olduğu yer
    scenarios: [
      {},
      K({ n: { min: 6, max: 9 }, a: { min: 1, max: 3 }, w: { min: 2, max: 4 }, b: "a + w", x: "(a + n + 1) + (n - b)", d1: "2 * n + 1", d2: "x + 1", d3: "x - 1", d4: "w" }, ["b < n", "d4 != x"],
        T("f(x) = x − {a} ve g(x) = {b} − x fonksiyonları veriliyor (şekil). −{n} ≤ x ≤ {n} aralığındaki tam sayılardan kaç tanesi (f / g)(x) ≤ 0 koşulunu sağlar?",
          "Let f(x) = x − {a} and g(x) = {b} − x (figure). How many integers x with −{n} ≤ x ≤ {n} satisfy (f / g)(x) ≤ 0?",
          "Gegeben sind f(x) = x − {a} und g(x) = {b} − x (Abbildung). Wie viele ganze Zahlen x mit −{n} ≤ x ≤ {n} erfüllen (f / g)(x) ≤ 0?"),
        S(["Bölüm g(x) = 0 iken (x = {b}) tanımsızdır.", "f / g ≤ 0 için x ≤ {a} ya da x > {b}.", "−{n}, …, {a}: {=a+n+1} tane; {=b+1}, …, {n}: {=n-b} tane; toplam {x}."],
          ["The quotient cannot be computed where g(x) = 0 (x = {b}).", "f / g ≤ 0 for x ≤ {a} or x > {b}.", "−{n}, …, {a}: {=a+n+1}; {=b+1}, …, {n}: {=n-b}; total {x}."],
          ["Der Quotient ist bei g(x) = 0 (x = {b}) nicht definiert.", "f / g ≤ 0 für x ≤ {a} oder x > {b}.", "−{n}, …, {a}: {=a+n+1}; {=b+1}, …, {n}: {=n-b}; zusammen {x}."])),
      K({ a: { min: 1, max: 5 }, w: { min: 3, max: 9 }, b: "a + w", c: { min: 1, max: 15 }, x: "w", d1: "a + b", d2: "2 * c - w", d3: "w + 1", d4: "c" }, ["d2 > 0", "d4 != x", "d2 != x"],
        T("f(x) = x − {a} ve g(x) = {b} − x fonksiyonları için (f + g)({c}) kaçtır (şekil)?",
          "For f(x) = x − {a} and g(x) = {b} − x, what is (f + g)({c}) (figure)?",
          "Für f(x) = x − {a} und g(x) = {b} − x, wie groß ist (f + g)({c}) (Abbildung)?"),
        S(["(f + g)(x) = (x − {a}) + ({b} − x).", "x terimleri sadeleşir: (f + g)(x) = {b} − {a} = {w}; sabit fonksiyondur.", "(f + g)({c}) = {x}."],
          ["(f + g)(x) = (x − {a}) + ({b} − x).", "The x terms cancel: (f + g)(x) = {b} − {a} = {w}, a constant function.", "(f + g)({c}) = {x}."],
          ["(f + g)(x) = (x − {a}) + ({b} − x).", "Die x-Terme fallen weg: (f + g)(x) = {b} − {a} = {w}, eine konstante Funktion.", "(f + g)({c}) = {x}."])),
      K({ a: { min: 1, max: 5 }, h: { min: 1, max: 5 }, w: "2 * h", b: "a + w", x: "h * h", d1: "w * w", d2: "w", d3: "x + 1", d4: "a * b" }, ["d4 != x", "d2 != x", "d4 != d1"],
        T("f(x) = x − {a} ve g(x) = {b} − x olmak üzere (f · g)(x) fonksiyonunun grafiği şekildedir. (f · g)'nin alabileceği en büyük değer kaçtır?",
          "With f(x) = x − {a} and g(x) = {b} − x, the figure shows (f · g)(x). What is the greatest value of f · g?",
          "Mit f(x) = x − {a} und g(x) = {b} − x zeigt die Abbildung (f · g)(x). Was ist der größte Wert von f · g?"),
        S(["(f · g)(x) = (x − {a})({b} − x); kökler {a} ve {b}.", "Parabol aşağı açılır; tepe noktası köklerin ortasında, x = {=a+h}.", "En büyük değer {h} · {h} = {x}."],
          ["(f · g)(x) = (x − {a})({b} − x); roots {a} and {b}.", "The parabola opens downward; its vertex is midway between the roots, x = {=a+h}.", "Greatest value {h} · {h} = {x}."],
          ["(f · g)(x) = (x − {a})({b} − x); Nullstellen {a} und {b}.", "Die Parabel ist nach unten offen; der Scheitel liegt in der Mitte, x = {=a+h}.", "Größter Wert {h} · {h} = {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 2, max: 19 }, x: "(a + b) / 2", d1: "a + b", d2: "b - a", d3: "x + 1", d4: "(b - a) / 2" }, ["(a + b) % 2 == 0", "b > a + 2", "d4 != x"],
        T("f(x) = x − {a} ve g(x) = {b} − x doğruları şekilde verilmiştir. (f − g)(x) = 0 eşitliğini sağlayan x değeri kaçtır?",
          "The lines f(x) = x − {a} and g(x) = {b} − x are shown. Which x satisfies (f − g)(x) = 0?",
          "Die Geraden f(x) = x − {a} und g(x) = {b} − x sind dargestellt. Welches x erfüllt (f − g)(x) = 0?"),
        S(["(f − g)(x) = (x − {a}) − ({b} − x) = 2x − {=a+b}.", "2x − {=a+b} = 0.", "x = {x}; doğrular bu noktada kesişir."],
          ["(f − g)(x) = (x − {a}) − ({b} − x) = 2x − {=a+b}.", "2x − {=a+b} = 0.", "x = {x}; the lines meet there."],
          ["(f − g)(x) = (x − {a}) − ({b} − x) = 2x − {=a+b}.", "2x − {=a+b} = 0.", "x = {x}; dort schneiden sich die Geraden."])),
    ],
  });
})();
