// MATEMATİK · 10. sınıf (Maarif MAT.10.4 nicelikler ve değişimler: karekök ve rasyonel fonksiyonlarla denklemler,
// en çok ikinci dereceden denklem ve eşitsizlikler, tanım kümesi; kök-katsayı ve diskriminant yok), orta düzey:
// karekök denklemlerinde geçersiz kök, değişken değiştirme, rasyonel denklemde tanım kümesi, işaret tablosuyla
// eşitsizliklerin tam sayı çözümleri (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-cebir-denklem-orta.js her denklemi aday sayıları tek tek
// yerine koyarak çözer, eşitsizliklerde aralıktaki her tam sayıyı dener.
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
  // işaret tablosu: kökler (sıralı etiketler) ve satırlar [ad, işaretler (kök sayısı + 1)]
  const isaretT = (f, K, satir, not) => {
    const n = K.length, x0 = Math.max(90, 24 + 6.6 * Math.max(...satir.map((r) => String(r[0]).length))), w = (290 - x0) / (n + 1), h = 30, s = f.svg(310, 20 + h * (satir.length + 1) + (not ? 24 : 6));
    s.add(f.rect(10, 10, 280, h * (satir.length + 1), "liq"), f.line(x0, 10, x0, 10 + h * (satir.length + 1), "thin"), f.line(10, 10 + h, 290, 10 + h, "thin"), f.text((10 + x0) / 2, 30, "x", { size: 12, cls: "b" }));
    K.forEach((k, i) => { const x = x0 + w * (i + 1); s.add(f.text(x, 30, String(k), { size: 12, cls: "b" }), f.line(x, 10 + h, x, 10 + h * (satir.length + 1), "dash")); });
    satir.forEach(([ad, Z], j) => { const y = 10 + h * (j + 1); s.add(f.text((10 + x0) / 2, y + 20, ad, { size: 11 })); Z.forEach((z, i) => s.add(f.text(x0 + w * i + w / 2, y + 20, z, { size: 13, cls: "b" }))); });
    if (not) s.add(f.text(155, 20 + h * (satir.length + 1) + 12, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-karekok-denklem-orta": [
      (v, f) => grafik(f, [[(x) => (x >= -v.a ? Math.sqrt(x + v.a) : NaN), -v.a, v.r + 3], [(x) => x - v.b, Math.min(-v.a, 0), v.r + 3]], { x: [Math.min(-v.a, 0) - 1, v.r + 3], y: [-v.b - 1, v.r - v.b + 3], not: "y = √(x " + (v.a < 0 ? "− " + -v.a : "+ " + v.a) + ") ve y = x − " + v.b }),
      (v, f) => kutu(f, ["√(x² + " + v.c + ") = x + " + v.d, L(f, "x + " + v.d + " ≥ 0", "x + " + v.d + " ≥ 0", "x + " + v.d + " ≥ 0")]),
      (v, f) => grafik(f, [[(x) => (x >= v.a ? Math.sqrt(x - v.a) : NaN), v.a, v.a + v.k * v.k + 4], [(x) => (x - v.a) / v.k, v.a, v.a + v.k * v.k + 4]], { x: [-1, v.a + v.k * v.k + 4], y: [-1, v.k + 2.5], isaret: [[v.a, String(v.a)]], not: "y = √(x − " + v.a + ") ve y = (x − " + v.a + ") / " + v.k }),
      (v, f) => kutu(f, ["x − " + (v.p + v.q) + "√x + " + v.p * v.q + " = 0", "t = √x"]),
      (v, f) => kutu(f, ["√(x + " + v.a + ") = √x + 1"]),
    ],
    "mat-10-rasyonel-denklem-cebir-orta": [
      (v, f) => kutu(f, [v.a + " / (x − " + v.b + ") = " + v.c + " / (x − " + v.d + ")"]),
      (v, f) => kutu(f, ["(x² − " + v.a * v.a + ") / (x − " + v.a + ") = " + v.c, "x ≠ " + v.a]),
      (v, f) => isaretT(f, [v.a, v.b], [["x − " + v.a, ["−", "+", "+"]], ["x − " + v.b, ["−", "−", "+"]], [L(f, "oran", "ratio", "Quotient"), ["+", "−", "+"]]], L(f, "x = " + v.b + " tanımsız", "not defined at x = " + v.b, "bei x = " + v.b + " nicht definiert")),
      (v, f) => kutu(f, ["(2x + " + v.a + ") / (x − " + v.b + ") = (x + " + v.c + ") / (x − " + v.b + ") + 3"]),
      (v, f) => grafik(f, [[(x) => x + (v.p * v.q) / x, 0.3, v.q + 4]], { x: [-1, v.q + 4], y: [-1, Math.max(v.p + v.q + 3, 2 * Math.sqrt(v.p * v.q) + 4)], yatay: [[v.p + v.q, "y = " + (v.p + v.q)]], not: "y = x + " + v.p * v.q + " / x" }),
    ],
    "mat-10-isaret-tablosu-orta": [
      (v, f) => grafik(f, [[(x) => (x - v.p) * (x - v.q), v.p - 2, v.q + 2]], { x: [Math.min(v.p - 2, -1), v.q + 2], y: [-((v.q - v.p) ** 2) / 4 - 1, Math.max(6, ((v.q - v.p) ** 2) / 4 + 2)], tik: false, isaret: [[v.p, String(v.p)], [v.q, String(v.q)]], not: "y = x² − " + (v.p + v.q) + "x + " + v.p * v.q }),
      (v, f) => isaretT(f, [v.p, v.q], [["(x − " + v.p + ")(x − " + v.q + ")", ["+", "−", "+"]]], "−" + v.N + " ≤ x ≤ " + v.N),
      (v, f) => kutu(f, ["(x − " + v.a + ")² ≤ " + v.b * v.b]),
      (v, f) => grafik(f, [[(x) => -(x - v.p) * (x - v.q), v.p - 1.5, v.q + 1.5]], { x: [Math.min(v.p - 1.5, -1), v.q + 1.5], y: [-4, ((v.q - v.p) ** 2) / 4 + 2], isaret: [[v.p, String(v.p)], [v.q, String(v.q)]], not: L(f, "günlük kâr (bin TL)", "daily profit (thousand TL)", "Tagesgewinn (Tausend TL)") }),
      (v, f) => isaretT(f, [v.a, v.b, v.c], [["x − " + v.a, ["−", "+", "+", "+"]], ["x − " + v.b, ["−", "−", "+", "+"]], ["x − " + v.c, ["−", "−", "−", "+"]], [L(f, "çarpım", "product", "Produkt"), ["−", "+", "−", "+"]]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Karekök denklemleri ----------
  add({
    id: "mat-10-karekok-denklem-orta", topic: "mat-cebir", level: 2,
    ...K({ r: { min: 4, max: 15 }, b: { min: 1, max: 5 }, s: "r - b", a: "s * s - r", x: "r", d1: "r + 1", d2: "r - 1", d3: "s", d4: "r + b" }, ["s >= 2", "a != 0"],
      T("√(x {if:a < 0|− {=-a}|+ {a}}) = x − {b} denkleminin çözümü kaçtır? (Şekilde iki tarafın grafikleri var.)",
        "What is the solution of √(x {if:a < 0|− {=-a}|+ {a}}) = x − {b}? (The figure shows the graphs of both sides.)",
        "Welche Lösung hat √(x {if:a < 0|− {=-a}|+ {a}}) = x − {b}? (Die Abbildung zeigt die Graphen beider Seiten.)"),
      S(["İki tarafın karesi alınır: x {if:a < 0|− {=-a}|+ {a}} = (x − {b})².", "x² − {=2*b+1}x + {=b*b-a} = 0 denkleminin kökleri {r} ve {=2*b+1-r}.", "Sağ taraf negatif olamaz; x − {b} ≥ 0 koşulunu yalnız x = {x} sağlar."],
        ["Square both sides: x {if:a < 0|− {=-a}|+ {a}} = (x − {b})².", "x² − {=2*b+1}x + {=b*b-a} = 0 has roots {r} and {=2*b+1-r}.", "The right side cannot be negative; only x = {x} satisfies x − {b} ≥ 0."],
        ["Beide Seiten quadrieren: x {if:a < 0|− {=-a}|+ {a}} = (x − {b})².", "x² − {=2*b+1}x + {=b*b-a} = 0 hat die Lösungen {r} und {=2*b+1-r}.", "Die rechte Seite darf nicht negativ sein; nur x = {x} erfüllt x − {b} ≥ 0."])),
    // Kurgular: geçersiz kökü olan karekök denklemi, kare almayla doğrusal denkleme inen karekök, karekök ile doğrunun ikinci kesişimi, √x yerine t yazma, iki karekökün farkı 1
    scenarios: [
      {},
      K({ x0: { min: 1, max: 12 }, d: { min: 1, max: 6 }, c: "2 * d * x0 + d * d", x: "x0", d1: "x0 + d", d2: "2 * x0 + d", d3: "x0 + 1", d4: "2 * x0" }, [],
        T("Bir x sayısının karesine {c} eklenip karekökü alındığında x + {d} bulunuyor (şekil). x kaçtır?",
          "Adding {c} to the square of a number x and taking the square root gives x + {d} (figure). What is x?",
          "Addiert man {c} zum Quadrat einer Zahl x und zieht die Wurzel, erhält man x + {d} (Abbildung). Wie groß ist x?"),
        S(["Kare alınır: x² + {c} = x² + {=2*d}x + {=d*d}.", "x² terimleri sadeleşir: {=2*d}x = {=c-d*d}.", "x = {x}; x + {d} pozitif olduğu için çözüm geçerlidir."],
          ["Square: x² + {c} = x² + {=2*d}x + {=d*d}.", "The x² terms cancel: {=2*d}x = {=c-d*d}.", "x = {x}; x + {d} is positive, so it is valid."],
          ["Quadrieren: x² + {c} = x² + {=2*d}x + {=d*d}.", "Die x²-Terme heben sich auf: {=2*d}x = {=c-d*d}.", "x = {x}; x + {d} ist positiv, also gültig."])),
      K({ a: { min: 1, max: 5 }, k: { min: 2, max: 4 }, x: "a + k * k", d1: "a + k", d2: "k * k", d3: "a + 2 * k", d4: "a + k * k + 1" }, [],
        T("Şekilde y = √(x − {a}) ve y = (x − {a}) / {k} grafikleri x = {a} noktasında ve bir noktada daha kesişiyor. İkinci kesişim noktasının apsisi kaçtır?",
          "The graphs of y = √(x − {a}) and y = (x − {a}) / {k} in the figure meet at x = {a} and at one more point. What is the x-coordinate of the second point?",
          "Die Graphen von y = √(x − {a}) und y = (x − {a}) / {k} schneiden sich bei x = {a} und in einem weiteren Punkt. Welche x-Koordinate hat er?"),
        S(["u = x − {a} yazılırsa √u = u / {k}.", "Kare alınır: u = u² / {=k*k}; u ≠ 0 için u = {=k*k}.", "x = {a} + {=k*k} = {x}."],
          ["Write u = x − {a}: √u = u / {k}.", "Square: u = u² / {=k*k}; for u ≠ 0, u = {=k*k}.", "x = {a} + {=k*k} = {x}."],
          ["Mit u = x − {a}: √u = u / {k}.", "Quadrieren: u = u² / {=k*k}; für u ≠ 0 ist u = {=k*k}.", "x = {a} + {=k*k} = {x}."])),
      K({ p: { min: 1, max: 6 }, q: { min: 2, max: 7 }, x: "p * p + q * q", d1: "p + q", d2: "(p + q) * (p + q)", d3: "p * q", d4: "q * q" }, ["p < q"],
        T("Şekildeki x − {=p+q}√x + {=p*q} = 0 denkleminde t = √x yazılarak çözüm kümesi bulunuyor. Çözümlerin toplamı kaçtır?",
          "In the equation x − {=p+q}√x + {=p*q} = 0 in the figure, the solutions are found by writing t = √x. What is the sum of the solutions?",
          "In der Gleichung x − {=p+q}√x + {=p*q} = 0 der Abbildung findet man die Lösungen mit t = √x. Wie groß ist ihre Summe?"),
        S(["t = √x ile t² − {=p+q}t + {=p*q} = 0.", "(t − {p})(t − {q}) = 0, t = {p} ya da t = {q}; ikisi de negatif değil.", "x = {=p*p} ya da x = {=q*q}; toplam {x}."],
          ["With t = √x: t² − {=p+q}t + {=p*q} = 0.", "(t − {p})(t − {q}) = 0, so t = {p} or t = {q}; neither is negative.", "x = {=p*p} or x = {=q*q}; sum {x}."],
          ["Mit t = √x: t² − {=p+q}t + {=p*q} = 0.", "(t − {p})(t − {q}) = 0, also t = {p} oder t = {q}; beide nicht negativ.", "x = {=p*p} oder x = {=q*q}; Summe {x}."])),
      K({ u: { min: 1, max: 9 }, a: "2 * u + 1", x: "u * u", d1: "u", d2: "4 * u * u", d3: "u * u + 1", d4: "a" }, [],
        T("x + {a} sayısının karekökü, x sayısının karekökünden 1 fazladır (şekil). x kaçtır?",
          "The square root of x + {a} is 1 more than the square root of x (figure). What is x?",
          "Die Wurzel aus x + {a} ist um 1 größer als die Wurzel aus x (Abbildung). Wie groß ist x?"),
        S(["Kare alınır: x + {a} = x + 2√x + 1.", "2√x = {=a-1}, √x = {u}.", "x = {x}."],
          ["Square: x + {a} = x + 2√x + 1.", "2√x = {=a-1}, √x = {u}.", "x = {x}."],
          ["Quadrieren: x + {a} = x + 2√x + 1.", "2√x = {=a-1}, √x = {u}.", "x = {x}."])),
    ],
  });

  // ---------- 2) Rasyonel denklemler ----------
  add({
    id: "mat-10-rasyonel-denklem-cebir-orta", topic: "mat-cebir", level: 2,
    ...K({ x0: { min: 3, max: 15 }, u: { min: 1, max: 6 }, w: { min: 1, max: 6 }, k: { min: 1, max: 4 }, b: "x0 - u", d: "x0 - w", a: "k * u", c: "k * w", x: "x0", d1: "x0 + 1", d2: "b + d", d3: "x0 - 1", d4: "a + c" }, ["u != w", "b >= 1", "d >= 1"],
      T("Şekildeki {a} / (x − {b}) = {c} / (x − {d}) denkleminin çözümü kaçtır?",
        "What is the solution of {a} / (x − {b}) = {c} / (x − {d}) in the figure?",
        "Welche Lösung hat {a} / (x − {b}) = {c} / (x − {d}) in der Abbildung?"),
      S(["x ≠ {b} ve x ≠ {d}; içler-dışlar: {a}(x − {d}) = {c}(x − {b}).", "{=a-c}x = {=a*d-c*b}.", "x = {x}; bu değer paydaları sıfır yapmaz."],
        ["x ≠ {b} and x ≠ {d}; cross-multiply: {a}(x − {d}) = {c}(x − {b}).", "{=a-c}x = {=a*d-c*b}.", "x = {x}; it does not make a denominator zero."],
        ["x ≠ {b} und x ≠ {d}; über Kreuz: {a}(x − {d}) = {c}(x − {b}).", "{=a-c}x = {=a*d-c*b}.", "x = {x}; kein Nenner wird null."])),
    // Kurgular: iki kesrin eşitliği, sadeleşen ifadede tanım kümesi, işaret tablosuyla tam sayı çözümler, ortak paydalı denklem, x + k/x biçimli denklemin büyük kökü
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, c: { min: 3, max: 30 }, x: "c - a", d1: "c + a", d2: "c", d3: "a", d4: "c - 2 * a" }, ["c - a > 0", "c - a != a"],
        T("(x² − {=a*a}) / (x − {a}) kesrinin değeri {c} olduğuna göre x kaçtır? (Şekilde kesrin tanımlı olduğu koşul var.)",
          "The fraction (x² − {=a*a}) / (x − {a}) equals {c}. What is x? (The figure gives the condition for the fraction to be defined.)",
          "Der Bruch (x² − {=a*a}) / (x − {a}) hat den Wert {c}. Wie groß ist x? (Die Abbildung nennt die Definitionsbedingung.)"),
        S(["x ≠ {a} için x² − {=a*a} = (x − {a})(x + {a}) ve kesir x + {a} olur.", "x + {a} = {c}.", "x = {x}; bu değer {a} sayısına eşit değildir, çözüm geçerlidir."],
          ["For x ≠ {a}, x² − {=a*a} = (x − {a})(x + {a}) and the fraction is x + {a}.", "x + {a} = {c}.", "x = {x}; it is not {a}, so it is valid."],
          ["Für x ≠ {a} ist x² − {=a*a} = (x − {a})(x + {a}), der Bruch ist x + {a}.", "x + {a} = {c}.", "x = {x}; nicht gleich {a}, also gültig."])),
      K({ a: { min: 1, max: 10 }, g: { min: 2, max: 12 }, b: "a + g", x: "g", d1: "g + 1", d2: "g - 1", d3: "b", d4: "g + 2" }, [],
        T("(x − {a}) / (x − {b}) kesrini negatif ya da sıfır yapan kaç tane x tam sayısı seçilebilir? Kesrin işaret tablosu şekildedir.",
          "How many integers x make the fraction (x − {a}) / (x − {b}) negative or zero? Its sign table is in the figure.",
          "Wie viele ganze Zahlen x machen den Bruch (x − {a}) / (x − {b}) negativ oder null? Seine Vorzeichentabelle steht in der Abbildung."),
        S(["Oran {a} ile {b} arasında negatif; x = {a} iken sıfır, x = {b} iken tanımsız.", "Çözüm kümesi {a} ≤ x < {b}.", "Tam sayılar {a}, {=a+1}, …, {=b-1}: {x} tane."],
          ["The ratio is negative between {a} and {b}; zero at x = {a}, not defined at x = {b}.", "The solution set is {a} ≤ x < {b}.", "The integers {a}, {=a+1}, …, {=b-1}: {x} of them."],
          ["Der Quotient ist zwischen {a} und {b} negativ; null bei x = {a}, undefiniert bei x = {b}.", "Lösungsmenge {a} ≤ x < {b}.", "Ganze Zahlen {a}, {=a+1}, …, {=b-1}: {x} Stück."])),
      K({ x0: { min: 1, max: 15 }, b: { min: 1, max: 9 }, c: { min: 1, max: 12 }, a: "2 * x0 - 3 * b + c", x: "x0", d1: "x0 + b", d2: "b", d3: "x0 + 1", d4: "2 * x0" }, ["a >= 1", "x0 != b"],
        T("Şekildeki denklemde iki kesrin paydası da x − {b} biçimindedir. Denklemi sağlayan x değeri kaçtır?",
          "In the equation in the figure both fractions have the denominator x − {b}. Which value of x satisfies it?",
          "In der Gleichung der Abbildung haben beide Brüche den Nenner x − {b}. Welcher Wert von x erfüllt sie?"),
        S(["x ≠ {b}; iki taraf x − {b} ile çarpılır: 2x + {a} = x + {c} + 3(x − {b}).", "2x + {a} = 4x + {=c-3*b} olduğundan 2x = {=a-c+3*b}.", "x = {x}; bu değer {b} değildir."],
          ["x ≠ {b}; multiply by x − {b}: 2x + {a} = x + {c} + 3(x − {b}).", "2x + {a} = 4x + {=c-3*b}, so 2x = {=a-c+3*b}.", "x = {x}; it is not {b}."],
          ["x ≠ {b}; mit x − {b} multiplizieren: 2x + {a} = x + {c} + 3(x − {b}).", "2x + {a} = 4x + {=c-3*b}, also 2x = {=a-c+3*b}.", "x = {x}; nicht gleich {b}."])),
      K({ p: { min: 1, max: 5 }, q: { min: 2, max: 9 }, x: "q", d1: "p", d2: "p + q", d3: "p * q", d4: "q + 1" }, ["p < q"],
        T("x + {=p*q} / x = {=p+q} denkleminin büyük kökü kaçtır? (Şekilde y = x + {=p*q} / x eğrisi ve y = {=p+q} doğrusu var.)",
          "What is the larger root of x + {=p*q} / x = {=p+q}? (The figure shows the curve y = x + {=p*q} / x and the line y = {=p+q}.)",
          "Was ist die größere Lösung von x + {=p*q} / x = {=p+q}? (Die Abbildung zeigt die Kurve y = x + {=p*q} / x und die Gerade y = {=p+q}.)"),
        S(["x ≠ 0; iki taraf x ile çarpılır: x² − {=p+q}x + {=p*q} = 0.", "(x − {p})(x − {q}) = 0.", "Büyük kök {x}."],
          ["x ≠ 0; multiply by x: x² − {=p+q}x + {=p*q} = 0.", "(x − {p})(x − {q}) = 0.", "The larger root is {x}."],
          ["x ≠ 0; mit x multiplizieren: x² − {=p+q}x + {=p*q} = 0.", "(x − {p})(x − {q}) = 0.", "Die größere Lösung ist {x}."])),
    ],
  });

  // ---------- 3) İşaret tablosuyla eşitsizlikler ----------
  add({
    id: "mat-10-isaret-tablosu-orta", topic: "mat-cebir", level: 2,
    ...K({ p: { min: 1, max: 10 }, g: { min: 3, max: 12 }, q: "p + g", x: "g - 1", d1: "g + 1", d2: "g", d3: "g - 2", d4: "q" }, [],
      T("Şekildeki parabole göre x² − {=p+q}x + {=p*q} < 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
        "Using the parabola in the figure, how many integers satisfy x² − {=p+q}x + {=p*q} < 0?",
        "Wie viele ganze Zahlen erfüllen nach der Parabel der Abbildung x² − {=p+q}x + {=p*q} < 0?"),
      S(["x² − {=p+q}x + {=p*q} = (x − {p})(x − {q}).", "Parabol {p} ile {q} arasında x ekseninin altındadır: {p} < x < {q}.", "Tam sayılar {=p+1}, …, {=q-1}: {x} tane."],
        ["x² − {=p+q}x + {=p*q} = (x − {p})(x − {q}).", "The parabola is below the x-axis between {p} and {q}: {p} < x < {q}.", "The integers {=p+1}, …, {=q-1}: {x} of them."],
        ["x² − {=p+q}x + {=p*q} = (x − {p})(x − {q}).", "Zwischen {p} und {q} liegt die Parabel unter der x-Achse: {p} < x < {q}.", "Ganze Zahlen {=p+1}, …, {=q-1}: {x} Stück."])),
    // Kurgular: paraboldan negatif bölge, aralıkta pozitif ya da sıfır olan tam sayılar, karesi sınırlı ifadenin tam sayı çözümlerinin toplamı, kârın pozitif olduğu en büyük üretim, üç çarpanlı ifadenin negatif olduğu pozitif tam sayılar
    scenarios: [
      {},
      K({ p: { min: 1, max: 5 }, g: { min: 2, max: 6 }, q: "p + g", N: { min: 6, max: 20 }, x: "2 * N + 1 - (g - 1)", d1: "2 * N + 1", d2: "g - 1", d3: "2 * N - (g - 1)", d4: "2 * N + 2 - (g - 1)" }, ["N > q"],
        T("Şekildeki işaret tablosuna göre −{N} ≤ x ≤ {N} aralığındaki tam sayılardan kaçı (x − {p})(x − {q}) ≥ 0 eşitsizliğini sağlar?",
          "Using the sign table, how many integers with −{N} ≤ x ≤ {N} satisfy (x − {p})(x − {q}) ≥ 0?",
          "Wie viele ganze Zahlen mit −{N} ≤ x ≤ {N} erfüllen nach der Vorzeichentabelle (x − {p})(x − {q}) ≥ 0?"),
        S(["Aralıkta {=2*N+1} tam sayı vardır.", "İfade yalnız {p} < x < {q} iken negatiftir: {=g-1} tam sayı.", "Sağlayanlar {=2*N+1} − {=g-1} = {x}."],
          ["The interval contains {=2*N+1} integers.", "The expression is negative only for {p} < x < {q}: {=g-1} integers.", "So {=2*N+1} − {=g-1} = {x} satisfy it."],
          ["Das Intervall enthält {=2*N+1} ganze Zahlen.", "Negativ ist der Ausdruck nur für {p} < x < {q}: {=g-1} Zahlen.", "Also erfüllen {=2*N+1} − {=g-1} = {x} die Ungleichung."])),
      K({ a: { min: 1, max: 9 }, b: { min: 2, max: 9 }, x: "(2 * b + 1) * a", d1: "2 * b + 1", d2: "2 * a * b", d3: "(2 * b + 1) * a + a", d4: "a * b * b" }, [],
        T("Şekildeki (x − {a})² ≤ {=b*b} eşitsizliğini sağlayan tam sayıların toplamı kaçtır?",
          "What is the sum of the integers satisfying (x − {a})² ≤ {=b*b} in the figure?",
          "Wie groß ist die Summe der ganzen Zahlen, die (x − {a})² ≤ {=b*b} der Abbildung erfüllen?"),
        S(["(x − {a})² ≤ {=b*b} ise −{b} ≤ x − {a} ≤ {b}.", "{=a-b} ≤ x ≤ {=a+b}: {=2*b+1} tam sayı; ortadaki {a}.", "Simetrik oldukları için toplam {=2*b+1} · {a} = {x}."],
          ["(x − {a})² ≤ {=b*b} means −{b} ≤ x − {a} ≤ {b}.", "{=a-b} ≤ x ≤ {=a+b}: {=2*b+1} integers, centred on {a}.", "By symmetry the sum is {=2*b+1} · {a} = {x}."],
          ["(x − {a})² ≤ {=b*b} heißt −{b} ≤ x − {a} ≤ {b}.", "{=a-b} ≤ x ≤ {=a+b}: {=2*b+1} ganze Zahlen um {a}.", "Wegen der Symmetrie ist die Summe {=2*b+1} · {a} = {x}."])),
      K({ p: { min: 1, max: 8 }, g: { min: 3, max: 10 }, q: "p + g", x: "q - 1", d1: "q", d2: "p + 1", d3: "floor((p + q) / 2)", d4: "g" }, [],
        T("Bir atölyede günde x ürün üretildiğinde günlük kâr K(x) = −(x − {p})(x − {q}) bin TL oluyor (şekil). Kâr pozitifken günde en çok kaç ürün üretilebilir?",
          "A workshop making x items a day earns a daily profit K(x) = −(x − {p})(x − {q}) thousand lira (figure). At most how many items a day can it make while the profit is positive?",
          "Eine Werkstatt mit x Stück pro Tag hat den Tagesgewinn K(x) = −(x − {p})(x − {q}) Tausend Lira (Abbildung). Wie viele Stück pro Tag sind bei positivem Gewinn höchstens möglich?"),
        S(["K(x) > 0 ise (x − {p})(x − {q}) < 0.", "Bu {p} < x < {q} iken olur.", "En büyük tam sayı x = {x}."],
          ["K(x) > 0 means (x − {p})(x − {q}) < 0.", "This holds for {p} < x < {q}.", "The largest integer is x = {x}."],
          ["K(x) > 0 heißt (x − {p})(x − {q}) < 0.", "Das gilt für {p} < x < {q}.", "Die größte ganze Zahl ist x = {x}."])),
      K({ a: { min: 2, max: 6 }, g1: { min: 1, max: 5 }, g2: { min: 2, max: 6 }, b: "a + g1", c: "b + g2", x: "a - 1 + c - b - 1", d1: "c - a - 1", d2: "a - 1", d3: "c - b", d4: "a - 1 + c - b" }, [],
        T("Üç çarpanın işaretleri şekildeki tabloda verilmiştir. (x − {a})(x − {b})(x − {c}) çarpımını negatif yapan pozitif tam sayıların sayısı kaçtır?",
          "The signs of the three factors are given in the table. How many positive integers make the product (x − {a})(x − {b})(x − {c}) negative?",
          "Die Vorzeichen der drei Faktoren stehen in der Tabelle. Wie viele positive ganze Zahlen machen das Produkt (x − {a})(x − {b})(x − {c}) negativ?"),
        S(["Çarpım x < {a} iken ve {b} < x < {c} iken negatiftir.", "Pozitif tam sayılar: 1, …, {=a-1} ({=a-1} tane) ve {=b+1}, …, {=c-1} ({=c-b-1} tane).", "Toplam {x} pozitif tam sayı."],
          ["The product is negative for x < {a} and for {b} < x < {c}.", "Positive integers: 1, …, {=a-1} ({=a-1}) and {=b+1}, …, {=c-1} ({=c-b-1}).", "{x} positive integers in all."],
          ["Das Produkt ist für x < {a} und für {b} < x < {c} negativ.", "Positive ganze Zahlen: 1, …, {=a-1} ({=a-1}) und {=b+1}, …, {=c-1} ({=c-b-1}).", "Insgesamt {x} positive ganze Zahlen."])),
    ],
  });
})();
