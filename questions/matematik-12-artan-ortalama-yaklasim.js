// MATEMATİK · 12. sınıf (Maarif MAT.12 Türev ve İntegral): türevin işaretiyle artan ve azalan aralıklar, yerel uç değerler;
// belirli integralle bir fonksiyonun aralıktaki ortalama değeri; türevle yaklaşık değişim ve marjinal maliyet (şekilli)
// (#286). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-artan-ortalama-yaklasim.js fonksiyonu ince adımlarla tarayıp artış ve azalışı sayarak,
// alanı çok sayıda ince dikdörtgenle toplayarak ve türevi çok küçük bir adımla sayısal olarak alarak bağımsız hesaplar.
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
  // f'(x) işaret tablosu: iki kök, üç bölge
  const isaret = (f, ka, kb, o = {}) => {
    const s = f.svg(320, 150), y = 74, xa = 110, xb = 210;
    s.add(f.text(18, 40, "x", { size: 12, cls: "b" }), f.text(18, y + 4, "f′(x)", { size: 12, cls: "b", a: "start" }), f.text(18, 112, "f(x)", { size: 12, cls: "b", a: "start" }));
    s.add(f.line(60, 50, 300, 50, "thin"), f.line(60, 50, 60, 126, "thin"));
    s.add(f.text(xa, 40, ka, { size: 12, cls: "b" }), f.text(xb, 40, kb, { size: 12, cls: "b" }), f.line(xa, 50, xa, 126, "dash"), f.line(xb, 50, xb, 126, "dash"));
    const isr = o.ters ? ["−", "+", "−"] : ["+", "−", "+"];
    [[85, isr[0]], [160, isr[1]], [255, isr[2]]].forEach(([x, t]) => s.add(f.text(x, y + 4, t, { size: 16, cls: "b" })));
    const ok = (x, yukari) => s.add(f.arrow(x - 16, yukari ? 120 : 104, x + 16, yukari ? 104 : 120, "acc"));
    ok(85, isr[0] === "+"); ok(160, isr[1] === "+"); ok(255, isr[2] === "+");
    if (o.ust) s.add(f.text(160, 16, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(180, 144, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // grafik: [0, X] aralığında fonksiyon, altı taralı, ortalama çizgisi
  const grafik = (f, fn, X, ymax, o = {}) => {
    const s = f.svg(320, 210), x0 = 40, y0 = 180, w = 250, h = 150, P = (x, yv) => [x0 + (x / X) * w, y0 - (yv / ymax) * h], pts = [];
    for (let i = 0; i <= 240; i++) { const x = (X * i) / 240; pts.push(P(x, fn(x))); }
    s.add(f.poly([P(0, 0), ...pts, P(X, 0)], "liq"), f.polyline(pts, "plot"));
    s.add(f.arrow(x0 - 6, y0, x0 + w + 16, y0, "thin"), f.arrow(x0, y0 + 6, x0, y0 - h - 16, "thin"), f.text(x0 + w + 18, y0 - 11, o.xe || "t", { size: 11 }), f.text(x0 - 8, y0 - h - 14, o.ye || "v", { size: 11, a: "end" }));
    s.add(f.line(P(X, 0)[0], y0, P(X, 0)[0], y0 + 5, "thin"), f.text(P(X, 0)[0], y0 + 16, o.Xet != null ? o.Xet : String(X), { size: 11, cls: "b" }), f.text(x0 - 4, y0 + 14, "0", { size: 10, a: "end" }));
    if (o.ort != null) { const yy = P(0, o.ort)[1]; s.add(f.line(x0, yy, x0 + w, yy, "dash"), f.text(x0 + w + 4, yy + 4, o.ortEt || "?", { size: 12, cls: "b", a: "start" })); }
    (o.ek || []).forEach((e) => s.add(e(P)));
    if (o.ust) s.add(f.text(170, 16, o.ust, { size: 12, cls: "b", halo: true }));
    return s;
  };
  const SEKIL = {
    "mat-12-turev-artan-azalan": [
      (v, f) => isaret(f, String(v.a), String(v.b), { ust: "f(x) = x³ − " + v.B + "x² + " + v.C + "x", alt: L(f, "azalan aralığın uzunluğu = ?", "length of the decreasing interval = ?", "Länge des Fallintervalls = ?") }),
      (v, f) => isaret(f, String(v.a), String(v.b), { ust: "f(x) = x³ − " + v.B + "x² + " + v.C + "x", alt: L(f, "azalan aralıktaki tam sayılar = ?", "integers where f decreases = ?", "ganze Zahlen im Fallintervall = ?") }),
      (v, f) => isaret(f, "?", "?", { ust: "f(x) = x³ − " + v.B + "x² + " + v.C + "x", alt: L(f, "yerel maksimum noktası x = ?", "local maximum at x = ?", "lokales Maximum bei x = ?") }),
      (v, f) => isaret(f, "x₁", "x₂", { ust: "f(x) = x³ − " + 3 * v.a + "x² + kx", alt: L(f, "her yerde artan olsun: k ≥ ?", "increasing everywhere: k ≥ ?", "überall steigend: k ≥ ?") }),
      (v, f) => isaret(f, String(v.a), String(v.b), { ust: "f′(x) = 3(x − " + v.a + ")(x − " + v.b + ")", alt: L(f, "f(yerel maks) − f(yerel min) = ?", "f(local max) − f(local min) = ?", "f(lok. Max.) − f(lok. Min.) = ?") }),
    ],
    "mat-12-integral-ortalama": [
      (v, f) => grafik(f, (t) => v.c * t, v.T, v.c * v.T * 1.15, { ort: (v.c * v.T) / 2, ust: "v(t) = " + v.c + "t" }),
      (v, f) => grafik(f, (t) => v.k * t * t, v.T, v.k * v.T * v.T * 1.1, { ort: (v.k * v.T * v.T) / 3, ust: "v(t) = " + v.k + "t²" }),
      (v, f) => grafik(f, (t) => (t < v.t1 ? v.v1 : v.v2), v.t1 + v.t2, Math.max(v.v1, v.v2) * 1.25, { ort: v.x, ust: L(f, "hız-zaman grafiği", "speed-time graph", "Geschwindigkeit-Zeit"), ek: [(P) => f.text(P(v.t1 / 2, v.v1)[0], P(v.t1 / 2, v.v1)[1] - 8, String(v.v1), { size: 11, cls: "b", halo: true }), (P) => f.text(P(v.t1 + v.t2 / 2, v.v2)[0], P(v.t1 + v.t2 / 2, v.v2)[1] - 8, String(v.v2), { size: 11, cls: "b", halo: true }), (P) => f.text(P(v.t1, 0)[0], P(v.t1, 0)[1] + 16, String(v.t1), { size: 11, cls: "b" })] }),
      (v, f) => grafik(f, (t) => 3 * t * t + v.c, v.a, 3 * v.a * v.a + v.c + 4, { ort: v.a * v.a + v.c, xe: "x", ye: "y", ust: "f(x) = 3x² + " + v.c }),
      (v, f) => grafik(f, (t) => 2 * t, v.m, 2 * v.m * 1.15, { ort: v.m, ortEt: String(v.m), Xet: "T = ?", ust: "v(t) = 2t" }),
    ],
    "mat-12-turev-yaklasim": [
      (v, f) => grafik(f, (x) => x * x + v.b * x, v.n + 6, (v.n + 6) * (v.n + 6 + v.b) * 1.05, { xe: "x", ye: "C", Xet: "", ust: "C(x) = x² + " + v.b + "x", ek: [(P) => { const y0 = v.n * v.n + v.b * v.n, m = 2 * v.n + v.b, A = P(v.n - 4, y0 - 4 * m), B = P(v.n + 5, y0 + 5 * m); return f.line(A[0], A[1], B[0], B[1], "dash"); }, (P) => { const A = P(v.n, 0); return f.text(A[0], A[1] + 16, String(v.n), { size: 11, cls: "b" }); }, (P) => { const A = P(v.n, v.n * v.n + v.b * v.n); return f.circle(A[0], A[1], 3.5, "obj"); }] }),
      (v, f) => grafik(f, (x) => x * x + v.b * x, v.n + 6, (v.n + 6) * (v.n + 6 + v.b) * 1.05, { xe: "x", ye: "C", Xet: "", ust: "C(x) = x² + " + v.b + "x", ek: [(P) => { const A = P(v.n, 0), B = P(v.n + 1, 0); return f.line(A[0], A[1] - 4, B[0], B[1] - 4, "acc thick"); }, (P) => { const A = P(v.n, 0); return f.text(A[0] - 6, A[1] - 10, v.n + " → " + (v.n + 1), { size: 11, cls: "b", a: "start", halo: true }); }] }),
      (v, f) => grafik(f, (x) => v.p * x - (x * x) / v.q, v.p * v.q * 0.5, (v.p * v.p * v.q) / 4 * 1.1, { xe: "x", ye: "R", Xet: "", ust: "R(x) = " + v.p + "x − x²/" + v.q, ek: [(P) => { const A = P(v.n, v.p * v.n - (v.n * v.n) / v.q); return f.circle(A[0], A[1], 3.5, "obj"); }, (P) => { const A = P(v.n, 0); return f.text(A[0], A[1] + 16, String(v.n), { size: 11, cls: "b" }); }] }),
      (v, f) => { const s = f.svg(320, 200), k = 90, x = 110, y = 60, d = 34; s.add(f.poly([[x, y], [x + k, y], [x + k + d, y - d * 0.6], [x + d, y - d * 0.6]], "liq"), f.poly([[x + k, y], [x + k + d, y - d * 0.6], [x + k + d, y + k - d * 0.6], [x + k, y + k]], "liq2"), f.rect(x, y, k, k, "liq"), f.rect(x, y, k, k, "ln thick"), f.polyline([[x, y], [x + d, y - d * 0.6], [x + k + d, y - d * 0.6], [x + k + d, y + k - d * 0.6], [x + k, y + k]], "ln thick"), f.line(x + k, y, x + k + d, y - d * 0.6, "ln thick"), f.rect(x - 4, y - 4, k + 8, k + 8, "dash"), f.text(x + k / 2, y + k + 18, v.s + " cm", { size: 12, cls: "b" }), f.text(x - 10, y + k / 2, "+0,1", { size: 11, cls: "b", a: "end" }), f.text(160, 186, L(f, "hacim artışı ≈ ? cm³", "volume increase ≈ ? cm³", "Volumenzunahme ≈ ? cm³"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(320, 200), cx = 160, cy = 92, R = 62; s.add(f.circle(cx, cy, R + 8, "liq2"), f.circle(cx, cy, R, "liq"), f.circle(cx, cy, R + 8, "dash"), f.circle(cx, cy, R, "ln thick"), f.line(cx, cy, cx + R, cy, "ln"), f.circle(cx, cy, 3, "obj"), f.text(cx + R / 2, cy - 8, v.r + " cm", { size: 12, cls: "b", halo: true }), f.text(cx + R + 12, cy - 30, "+0,5", { size: 11, cls: "b", a: "start" }), f.text(160, 186, L(f, "alan artışı ≈ ? cm² (π = 3)", "area increase ≈ ? cm² (π = 3)", "Flächenzunahme ≈ ? cm² (π = 3)"), { size: 11, cls: "mut" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Artan ve azalan aralıklar ----------
  const KOK = { a: { min: 1, max: 6 }, g: { min: 1, max: 4 }, b: "a + 2 * g", B: "3 * (a + b) / 2", C: "3 * a * b" };
  add({
    id: "mat-12-turev-artan-azalan", topic: "mat-analiz", level: 2,
    ...K({ ...KOK, x: "b - a", d1: "a + b", d2: "b", d3: "(b - a) / 2", d4: "b - a + 1" }, [],
      T("f(x) = x³ − {B}x² + {C}x fonksiyonunun azalan olduğu aralığın uzunluğu kaçtır (şekil)?",
        "The function f(x) = x³ − {B}x² + {C}x decreases on an interval. How long is that interval (figure)?",
        "Die Funktion f(x) = x³ − {B}x² + {C}x fällt auf einem Intervall. Wie lang ist dieses Intervall (Abbildung)?"),
      S(["f′(x) = 3x² − {=2*B}x + {C} = 3(x − {a})(x − {b}).", "f′(x) < 0 olan aralık ({a}, {b}); f burada azalır.", "Uzunluk = {b} − {a} = {x}."],
        ["f′(x) = 3x² − {=2*B}x + {C} = 3(x − {a})(x − {b}).", "f′(x) < 0 on ({a}, {b}); f decreases there.", "Length = {b} − {a} = {x}."],
        ["f′(x) = 3x² − {=2*B}x + {C} = 3(x − {a})(x − {b}).", "f′(x) < 0 auf ({a}, {b}); dort fällt f.", "Länge = {b} − {a} = {x}."])),
    // Kurgular: azalan aralığın uzunluğu, azalan aralıktaki tam sayılar, yerel maksimumun apsisi, her yerde artan olma koşulu, yerel uç değerlerin farkı
    scenarios: [
      {},
      K({ ...KOK, x: "b - a - 1", d1: "b - a", d2: "b - a + 1", d3: "a + b", d4: "b - 1" }, ["b - a >= 3"],
        T("f(x) = x³ − {B}x² + {C}x fonksiyonu açık bir aralıkta azalandır. Bu açık aralıkta kaç tam sayı vardır (şekil)?",
          "The function f(x) = x³ − {B}x² + {C}x decreases on an open interval. How many integers lie in that open interval (figure)?",
          "Die Funktion f(x) = x³ − {B}x² + {C}x fällt auf einem offenen Intervall. Wie viele ganze Zahlen liegen darin (Abbildung)?"),
        S(["f′(x) = 3(x − {a})(x − {b}); kökler arasında f′ negatiftir.", "Azalan aralık ({a}, {b}); uç noktalar dâhil değildir.", "Aradaki tam sayılar: {=a+1}, …, {=b-1}; sayısı {x}."],
          ["f′(x) = 3(x − {a})(x − {b}); f′ is negative between the roots.", "The decreasing interval is ({a}, {b}), endpoints excluded.", "Integers inside: {=a+1}, …, {=b-1}; there are {x}."],
          ["f′(x) = 3(x − {a})(x − {b}); zwischen den Nullstellen ist f′ negativ.", "Das Fallintervall ist ({a}, {b}) ohne Randpunkte.", "Ganze Zahlen darin: {=a+1}, …, {=b-1}; das sind {x}."]), { unit: { tr: "tane", en: "integers", de: "Zahlen" } }),
      K({ ...KOK, x: "a", d1: "b", d2: "a + b", d3: "(a + b) / 2", d4: "a + 1" }, ["(a + b) % 2 == 0", "a + 1 != b"],
        T("f(x) = x³ − {B}x² + {C}x fonksiyonunun yerel maksimum değerini aldığı noktanın apsisi kaçtır (şekil)?",
          "At what x-value does f(x) = x³ − {B}x² + {C}x reach its local maximum (figure)?",
          "An welcher Stelle x hat f(x) = x³ − {B}x² + {C}x ihr lokales Maximum (Abbildung)?"),
        S(["f′(x) = 3(x − {a})(x − {b}).", "x = {a} noktasında f′ işareti + iken − olur.", "Yerel maksimum x = {x} noktasındadır."],
          ["f′(x) = 3(x − {a})(x − {b}).", "At x = {a}, the sign of f′ changes from + to −.", "The local maximum is at x = {x}."],
          ["f′(x) = 3(x − {a})(x − {b}).", "Bei x = {a} wechselt f′ von + zu −.", "Das lokale Maximum liegt bei x = {x}."])),
      K({ a: { min: 1, max: 6 }, A3: "3 * a", x: "3 * a * a", d1: "a * a", d2: "6 * a", d3: "9 * a * a", d4: "3 * a * a + 3" }, [],
        T("f(x) = x³ − {A3}x² + kx fonksiyonunun tüm gerçek sayılarda artan olması için k en az kaç olmalıdır (şekil)?",
          "What is the smallest k for which f(x) = x³ − {A3}x² + kx is increasing on all real numbers (figure)?",
          "Wie groß muss k mindestens sein, damit f(x) = x³ − {A3}x² + kx auf ganz ℝ steigt (Abbildung)?"),
        S(["f′(x) = 3x² − {=6*a}x + k ≥ 0 her x için sağlanmalı.", "Diskriminant ≤ 0: {=6*a}² − 12k ≤ 0.", "k ≥ {=36*a*a} ÷ 12 = {x}."],
          ["f′(x) = 3x² − {=6*a}x + k ≥ 0 must hold for every x.", "Discriminant ≤ 0: {=6*a}² − 12k ≤ 0.", "k ≥ {=36*a*a} ÷ 12 = {x}."],
          ["f′(x) = 3x² − {=6*a}x + k ≥ 0 muss für alle x gelten.", "Diskriminante ≤ 0: {=6*a}² − 12k ≤ 0.", "k ≥ {=36*a*a} ÷ 12 = {x}."]), { level: 3 }),
      K({ ...KOK, x: "(b - a) * (b - a) * (b - a) / 2", d1: "(b - a) * (b - a) * (b - a)", d2: "(b - a) * (b - a)", d3: "b - a", d4: "x + 2" }, [],
        T("f′(x) = 3(x − {a})(x − {b}) olan bir f fonksiyonunun yerel maksimum değeri ile yerel minimum değeri arasındaki fark kaçtır (şekil)?",
          "A function f has f′(x) = 3(x − {a})(x − {b}). What is the difference between its local maximum value and its local minimum value (figure)?",
          "Eine Funktion f hat f′(x) = 3(x − {a})(x − {b}). Wie groß ist der Unterschied zwischen lokalem Maximum und lokalem Minimum (Abbildung)?"),
        S(["Yerel maksimum x = {a}, yerel minimum x = {b} noktasındadır.", "f({a}) − f({b}) = −∫ f′(x) dx ({a} ile {b} arası).", "Hesap: ({b} − {a})³ ÷ 2 = {x}."],
          ["The local maximum is at x = {a}, the local minimum at x = {b}.", "f({a}) − f({b}) = −∫ f′(x) dx from {a} to {b}.", "Result: ({b} − {a})³ ÷ 2 = {x}."],
          ["Das lokale Maximum liegt bei x = {a}, das Minimum bei x = {b}.", "f({a}) − f({b}) = −∫ f′(x) dx von {a} bis {b}.", "Ergebnis: ({b} − {a})³ ÷ 2 = {x}."]), { level: 3 }),
    ],
  });

  // ---------- 2) Ortalama değer ----------
  const HZ = { tr: "m/s", en: "m/s", de: "m/s" };
  add({
    id: "mat-12-integral-ortalama", topic: "mat-analiz", grade: 11, level: 2,
    ...K({ c: { min: 2, max: 6 }, T: { min: 2, max: 12 }, x: "c * T / 2", d1: "c * T", d2: "c * T * T / 2", d3: "c", d4: "x + 1" }, ["(c * T) % 2 == 0"],
      T("Bir aracın hızı v(t) = {c}t m/s olarak artıyor (şekil). İlk {T} saniyedeki ortalama hızı kaç m/s'dir? (Ortalama hız = toplam yol ÷ süre)",
        "A vehicle's speed grows as v(t) = {c}t m/s (figure). What is its average speed over the first {T} seconds, in m/s? (Average speed = total distance ÷ time)",
        "Ein Fahrzeug beschleunigt mit v(t) = {c}t m/s (Abbildung). Wie groß ist die Durchschnittsgeschwindigkeit in den ersten {T} Sekunden, in m/s? (Durchschnitt = Gesamtweg ÷ Zeit)"),
      S(["Yol = ∫ {c}t dt (0 ile {T} arası) = {c} · {T}² ÷ 2 = {=c*T*T/2} m.", "Ortalama = {=c*T*T/2} ÷ {T}.", "Ortalama hız = {x} m/s."],
        ["Distance = ∫ {c}t dt from 0 to {T} = {c} · {T}² ÷ 2 = {=c*T*T/2} m.", "Average = {=c*T*T/2} ÷ {T}.", "Average speed = {x} m/s."],
        ["Weg = ∫ {c}t dt von 0 bis {T} = {c} · {T}² ÷ 2 = {=c*T*T/2} m.", "Durchschnitt = {=c*T*T/2} ÷ {T}.", "Durchschnittsgeschwindigkeit = {x} m/s."]), { unit: HZ }),
    // Kurgular: doğrusal hız, karesel hız, parçalı sabit hız, fonksiyonun ortalama değeri, ortalamadan süre
    scenarios: [
      {},
      K({ k: { min: 2, max: 6 }, T: { min: 2, max: 9 }, x: "k * T * T / 3", d1: "k * T * T / 2", d2: "k * T * T", d3: "k * T * T * T / 3", d4: "x + 2" }, ["(k * T * T) % 6 == 0"],
        T("Bir roketin ilk saniyelerdeki hızı v(t) = {k}t² m/s olarak veriliyor (şekil). İlk {T} saniyedeki ortalama hızı kaç m/s'dir?",
          "A rocket's speed in its first seconds is v(t) = {k}t² m/s (figure). What is its average speed over the first {T} seconds, in m/s?",
          "Die Geschwindigkeit einer Rakete in den ersten Sekunden ist v(t) = {k}t² m/s (Abbildung). Wie groß ist die Durchschnittsgeschwindigkeit in den ersten {T} Sekunden, in m/s?"),
        S(["Yol = ∫ {k}t² dt (0 ile {T} arası) = {k} · {T}³ ÷ 3 = {=k*T*T*T/3} m.", "Ortalama = yol ÷ süre = {=k*T*T*T/3} ÷ {T}.", "Ortalama hız = {x} m/s."],
          ["Distance = ∫ {k}t² dt from 0 to {T} = {k} · {T}³ ÷ 3 = {=k*T*T*T/3} m.", "Average = distance ÷ time = {=k*T*T*T/3} ÷ {T}.", "Average speed = {x} m/s."],
          ["Weg = ∫ {k}t² dt von 0 bis {T} = {k} · {T}³ ÷ 3 = {=k*T*T*T/3} m.", "Durchschnitt = Weg ÷ Zeit = {=k*T*T*T/3} ÷ {T}.", "Durchschnittsgeschwindigkeit = {x} m/s."]), { unit: HZ }),
      K({ v1: { min: 4, max: 20 }, v2: { min: 4, max: 20 }, t1: { min: 2, max: 10 }, t2: { min: 2, max: 10 }, x: "(v1 * t1 + v2 * t2) / (t1 + t2)", d1: "(v1 + v2) / 2", d2: "v1 + v2 - x", d3: "x + 2", d4: "abs(v1 - v2)" }, ["(v1 * t1 + v2 * t2) % (t1 + t2) == 0", "(v1 + v2) % 2 == 0", "t1 != t2", "v1 != v2"],
        T("Şekildeki hız-zaman grafiğine göre bir bisikletli ilk {t1} saniye {v1} m/s, sonraki {t2} saniye {v2} m/s sabit hızla gidiyor. Tüm hareket boyunca ortalama hızı kaç m/s'dir?",
          "According to the speed-time graph, a cyclist rides at a constant {v1} m/s for the first {t1} seconds and {v2} m/s for the next {t2} seconds. What is the average speed over the whole ride, in m/s?",
          "Laut Geschwindigkeit-Zeit-Diagramm fährt jemand mit dem Rad die ersten {t1} Sekunden konstant {v1} m/s und die nächsten {t2} Sekunden {v2} m/s. Wie groß ist die Durchschnittsgeschwindigkeit insgesamt, in m/s?"),
        S(["Grafiğin altındaki alan yoldur: {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} m.", "Toplam süre {=t1+t2} s.", "Ortalama = {=v1*t1+v2*t2} ÷ {=t1+t2} = {x} m/s."],
          ["The area under the graph is the distance: {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} m.", "Total time {=t1+t2} s.", "Average = {=v1*t1+v2*t2} ÷ {=t1+t2} = {x} m/s."],
          ["Die Fläche unter dem Graphen ist der Weg: {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} m.", "Gesamtzeit {=t1+t2} s.", "Durchschnitt = {=v1*t1+v2*t2} ÷ {=t1+t2} = {x} m/s."]), { unit: HZ }),
      K({ a: { min: 1, max: 6 }, c: { min: 1, max: 12 }, x: "a * a + c", d1: "3 * a * a + c", d2: "a * a * a + c", d3: "(3 * a * a + c) / 2", d4: "a * a" }, ["(3 * a * a + c) % 2 == 0"],
        T("f(x) = 3x² + {c} fonksiyonunun [0, {a}] aralığındaki ortalama değeri kaçtır (şekil)? (Ortalama değer = integral ÷ aralık uzunluğu)",
          "What is the average value of f(x) = 3x² + {c} on [0, {a}] (figure)? (Average value = integral ÷ interval length)",
          "Wie groß ist der Mittelwert von f(x) = 3x² + {c} auf [0, {a}] (Abbildung)? (Mittelwert = Integral ÷ Intervalllänge)"),
        S(["∫ (3x² + {c}) dx (0 ile {a} arası) = {a}³ + {c} · {a} = {=a*a*a+c*a}.", "Aralık uzunluğu {a}.", "Ortalama değer = {=a*a*a+c*a} ÷ {a} = {x}."],
          ["∫ (3x² + {c}) dx from 0 to {a} = {a}³ + {c} · {a} = {=a*a*a+c*a}.", "Interval length {a}.", "Average value = {=a*a*a+c*a} ÷ {a} = {x}."],
          ["∫ (3x² + {c}) dx von 0 bis {a} = {a}³ + {c} · {a} = {=a*a*a+c*a}.", "Intervalllänge {a}.", "Mittelwert = {=a*a*a+c*a} ÷ {a} = {x}."])),
      K({ m: { min: 3, max: 20 }, x: "m", d1: "2 * m", d2: "m / 2", d3: "m * m", d4: "m + 1" }, ["m % 2 == 0"],
        T("Hızı v(t) = 2t m/s olan bir cismin [0, T] süresindeki ortalama hızı {m} m/s'dir (şekil). T kaç saniyedir?",
          "An object with speed v(t) = 2t m/s has an average speed of {m} m/s over [0, T] (figure). What is T, in seconds?",
          "Ein Körper mit v(t) = 2t m/s hat auf [0, T] die Durchschnittsgeschwindigkeit {m} m/s (Abbildung). Wie groß ist T, in Sekunden?"),
        S(["Yol = ∫ 2t dt (0 ile T arası) = T².", "Ortalama = T² ÷ T = T.", "T = {x} s."],
          ["Distance = ∫ 2t dt from 0 to T = T².", "Average = T² ÷ T = T.", "T = {x} s."],
          ["Weg = ∫ 2t dt von 0 bis T = T².", "Durchschnitt = T² ÷ T = T.", "T = {x} s."]), { unit: { tr: "saniye", en: "s", de: "s" } }),
    ],
  });

  // ---------- 3) Türevle yaklaşık değişim ----------
  add({
    id: "mat-12-turev-yaklasim", topic: "mat-analiz", level: 2,
    ...K({ b: { min: 2, max: 30 }, n: { min: 5, max: 40 }, x: "2 * n + b", d1: "2 * n + b + 1", d2: "n * n + b * n", d3: "n + b", d4: "2 * n" }, [],
      T("Bir atölyede x ürün üretmenin maliyeti C(x) = x² + {b}x TL'dir (şekil). {n} ürün üretilirken bir ürün daha üretmenin ek maliyeti türevle yaklaşık kaç TL bulunur?",
        "In a workshop the cost of making x items is C(x) = x² + {b}x TL (figure). With {n} items made, about how many TL does one more item cost, estimated with the derivative?",
        "In einer Werkstatt kosten x Stück C(x) = x² + {b}x TL (Abbildung). Bei {n} gefertigten Stück: Wie viele TL kostet ein weiteres Stück ungefähr, mit der Ableitung geschätzt?"),
      S(["Marjinal maliyet C′(x) = 2x + {b}.", "C′({n}) = 2 · {n} + {b}.", "Yaklaşık ek maliyet {x} TL."],
        ["Marginal cost C′(x) = 2x + {b}.", "C′({n}) = 2 · {n} + {b}.", "Approximate extra cost: {x} TL."],
        ["Grenzkosten C′(x) = 2x + {b}.", "C′({n}) = 2 · {n} + {b}.", "Ungefähre Zusatzkosten: {x} TL."]), { unit: "TL" }),
    // Kurgular: marjinal maliyet, gerçek ek maliyet, marjinal gelir, küp hacminin yaklaşık artışı, dairenin alanının yaklaşık artışı
    scenarios: [
      {},
      K({ b: { min: 2, max: 30 }, n: { min: 5, max: 40 }, x: "2 * n + 1 + b", d1: "2 * n + b", d2: "(n + 1) * (n + 1) + b * (n + 1)", d3: "n + 1 + b", d4: "2 * n + 2 + b" }, [],
        T("Bir atölyede x ürün üretmenin maliyeti C(x) = x² + {b}x TL'dir (şekil). Üretim {n} üründen {=n+1} ürüne çıkarılınca maliyet gerçekte kaç TL artar?",
          "In a workshop the cost of making x items is C(x) = x² + {b}x TL (figure). If output goes from {n} to {=n+1} items, by exactly how many TL does the cost rise?",
          "In einer Werkstatt kosten x Stück C(x) = x² + {b}x TL (Abbildung). Steigt die Produktion von {n} auf {=n+1} Stück, um wie viele TL steigen die Kosten genau?"),
        S(["C({=n+1}) = {=(n+1)*(n+1)} + {=b*(n+1)} = {=(n+1)*(n+1)+b*(n+1)} TL.", "C({n}) = {=n*n} + {=b*n} = {=n*n+b*n} TL.", "Artış = {x} TL; türevle tahmin {=2*n+b} TL idi."],
          ["C({=n+1}) = {=(n+1)*(n+1)} + {=b*(n+1)} = {=(n+1)*(n+1)+b*(n+1)} TL.", "C({n}) = {=n*n} + {=b*n} = {=n*n+b*n} TL.", "Rise = {x} TL; the derivative estimate was {=2*n+b} TL."],
          ["C({=n+1}) = {=(n+1)*(n+1)} + {=b*(n+1)} = {=(n+1)*(n+1)+b*(n+1)} TL.", "C({n}) = {=n*n} + {=b*n} = {=n*n+b*n} TL.", "Anstieg = {x} TL; die Schätzung mit der Ableitung war {=2*n+b} TL."]), { unit: "TL" }),
      K({ p: { min: 40, max: 120 }, q: { min: 2, max: 4 }, n: { min: 5, max: 40 }, x: "p - 2 * n / q", d1: "p", d2: "p * n - n * n / q", d3: "p - n / q", d4: "2 * n / q" }, ["(2 * n) % q == 0", "(n * n) % q == 0", "n % q == 0", "2 * n < p * q"],
        T("Bir firmanın x ürün satınca elde ettiği gelir R(x) = {p}x − x²/{q} TL'dir (şekil). {n} ürün satıldığında marjinal gelir, yani R′({n}), kaç TL'dir?",
          "A company's revenue from selling x items is R(x) = {p}x − x²/{q} TL (figure). With {n} items sold, what is the marginal revenue R′({n}), in TL?",
          "Der Umsatz einer Firma beim Verkauf von x Stück ist R(x) = {p}x − x²/{q} TL (Abbildung). Wie groß ist bei {n} verkauften Stück der Grenzumsatz R′({n}), in TL?"),
        S(["R′(x) = {p} − 2x/{q}.", "R′({n}) = {p} − {=2*n}/{q}.", "Marjinal gelir {x} TL."],
          ["R′(x) = {p} − 2x/{q}.", "R′({n}) = {p} − {=2*n}/{q}.", "Marginal revenue {x} TL."],
          ["R′(x) = {p} − 2x/{q}.", "R′({n}) = {p} − {=2*n}/{q}.", "Grenzumsatz {x} TL."]), { unit: "TL" }),
      K({ u: { min: 1, max: 6 }, s: "10 * u", x: "3 * s * s / 10", d1: "s * s / 10", d2: "3 * s / 10", d3: "s * s * s / 10", d4: "x + 30" }, [],
        T("Kenarı {s} cm olan küp biçimindeki bir buz kalıbı ısınınca her kenarı 0,1 cm uzuyor (şekil). Küpün hacmindeki artış türevle yaklaşık kaç cm³ bulunur?",
          "A cube-shaped mould with edge {s} cm expands so that every edge grows by 0.1 cm (figure). About how many cm³ does the volume increase, estimated with the derivative?",
          "Eine würfelförmige Form mit Kante {s} cm dehnt sich aus, sodass jede Kante um 0,1 cm wächst (Abbildung). Um wie viele cm³ wächst das Volumen ungefähr, mit der Ableitung geschätzt?"),
        S(["V(x) = x³ ⇒ V′(x) = 3x².", "ΔV ≈ V′({s}) · 0,1 = 3 · {=s*s} · 0,1.", "ΔV ≈ {x} cm³."],
          ["V(x) = x³ ⇒ V′(x) = 3x².", "ΔV ≈ V′({s}) · 0.1 = 3 · {=s*s} · 0.1.", "ΔV ≈ {x} cm³."],
          ["V(x) = x³ ⇒ V′(x) = 3x².", "ΔV ≈ V′({s}) · 0,1 = 3 · {=s*s} · 0,1.", "ΔV ≈ {x} cm³."]), { unit: "cm³" }),
      K({ r: { min: 4, max: 40 }, x: "3 * r", d1: "6 * r", d2: "3 * r * r", d3: "r", d4: "3 * r + 3" }, [],
        T("Suya atılan bir taşın oluşturduğu dairesel dalganın yarıçapı {r} cm iken 0,5 cm daha büyüyor (şekil). Dairenin alanındaki artış türevle yaklaşık kaç cm² bulunur? (π = 3 alınız.)",
          "A circular ripple made by a stone has radius {r} cm and then grows by 0.5 cm (figure). About how many cm² does the enclosed area increase, estimated with the derivative? (π = 3)",
          "Eine kreisförmige Welle hat den Radius {r} cm und wächst um 0,5 cm (Abbildung). Um wie viele cm² wächst die Kreisfläche ungefähr, mit der Ableitung geschätzt? (π = 3)"),
        S(["A(r) = 3r² ⇒ A′(r) = 6r.", "ΔA ≈ A′({r}) · 0,5 = 6 · {r} · 0,5.", "ΔA ≈ {x} cm²."],
          ["A(r) = 3r² ⇒ A′(r) = 6r.", "ΔA ≈ A′({r}) · 0.5 = 6 · {r} · 0.5.", "ΔA ≈ {x} cm²."],
          ["A(r) = 3r² ⇒ A′(r) = 6r.", "ΔA ≈ A′({r}) · 0,5 = 6 · {r} · 0,5.", "ΔA ≈ {x} cm²."]), { unit: "cm²" }),
    ],
  });
})();
