// MATEMATİK · 12. sınıf (Maarif MAT.12 Türev ve Limit): bileşke fonksiyonun türevi (zincir kuralı); birbirine bağlı
// değişim hızları; zaman büyüdükçe bir modelin yaklaştığı değer (sonsuzda limit) (şekilli) (#288). Kalıplar AYT'de
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-zincir-ilgili-limit.js türevleri çok küçük adımlarla sayısal olarak alarak, şekli zamanla
// adım adım değiştirip ölçerek ve modeli çok büyük zamanlarda değerlendirerek bağımsız olarak hesaplar.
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
  // fonksiyon makineleri: x → g → f
  const makine = (f, ilk, ara, son, o = {}) => {
    const s = f.svg(320, 150), kutu = (x, et) => s.add(f.rect(x, 50, 80, 40, "liq", 6), f.rect(x, 50, 80, 40, "ln", 6), f.text(x + 40, 75, et, { size: 13, cls: "b" }));
    kutu(70, ara); kutu(190, son);
    s.add(f.arrow(26, 70, 66, 70, "acc"), f.arrow(154, 70, 186, 70, "acc"), f.arrow(274, 70, 306, 70, "acc"), f.text(18, 74, ilk, { size: 12, cls: "b", a: "end" }));
    if (o.ust) s.add(f.text(160, 26, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 124, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // değer tablosu
  const tablo = (f, satir, o = {}) => {
    const s = f.svg(320, 160), w = 70, x0 = 160 - (w * satir[0].length) / 2;
    satir.forEach((r, i) => r.forEach((c, j) => s.add(f.rect(x0 + j * w, 30 + i * 30, w, 30, i === 0 || j === 0 ? "liq" : "ghost"), f.rect(x0 + j * w, 30 + i * 30, w, 30, "ln"), f.text(x0 + j * w + w / 2, 30 + i * 30 + 19, c, { size: 12, cls: i === 0 || j === 0 ? "b" : "" }))));
    if (o.alt) s.add(f.text(160, 150, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // büyüyen kare / daire / küp
  const buyuyen = (f, tur, o) => {
    const s = f.svg(320, 180), cx = 118, cy = 88;
    if (tur === "kare") s.add(f.rect(cx - 66, cy - 66, 132, 132, "liq2"), f.rect(cx - 56, cy - 56, 112, 112, "liq"), f.rect(cx - 66, cy - 66, 132, 132, "dash"), f.rect(cx - 56, cy - 56, 112, 112, "ln thick"));
    else if (tur === "daire") s.add(f.circle(cx, cy, 70, "liq2"), f.circle(cx, cy, 60, "liq"), f.circle(cx, cy, 70, "dash"), f.circle(cx, cy, 60, "ln thick"), f.line(cx, cy, cx + 60, cy, "ln"), f.circle(cx, cy, 3, "obj"));
    else { const k = 100, x = cx - 60, y = cy - 40, d = 30; s.add(f.poly([[x, y], [x + d, y - d * 0.6], [x + k + d, y - d * 0.6], [x + k, y]], "liq2"), f.poly([[x + k, y], [x + k + d, y - d * 0.6], [x + k + d, y + k - d * 0.6], [x + k, y + k]], "liq3"), f.rect(x, y, k, k, "liq"), f.rect(x, y, k, k, "ln thick"), f.polyline([[x, y], [x + d, y - d * 0.6], [x + k + d, y - d * 0.6], [x + k + d, y + k - d * 0.6], [x + k, y + k]], "ln thick"), f.line(x + k, y, x + k + d, y - d * 0.6, "ln thick")); }
    s.add(f.text(160, 174, o.alt, { size: 11, cls: "mut" }), f.text(310, 30, o.hiz, { size: 11, cls: "b", a: "end" }), f.text(tur === "daire" ? cx + 30 : cx, tur === "daire" ? cy - 8 : cy + 4, o.olcu, { size: 12, cls: "b", halo: true }));
    return s;
  };
  const merdiven = (f, o) => {
    const s = f.svg(320, 204), W = 70, G = 170;
    s.add(f.rect(W - 16, 20, 16, 150, "liq3"), f.line(W, 20, W, G, "ln thick"), f.line(20, G, 300, G, "ln thick"), f.line(W, 50, 200, G, "ln thick"), f.circle(W, 50, 3, "obj"), f.circle(200, G, 3, "obj"));
    s.add(f.arrow(208, G - 10, 250, G - 10, "acc"), f.text(230, G - 18, o.v, { size: 11, cls: "b" }), f.arrow(W + 10, 56, W + 10, 90, "acc"), f.text(W + 16, 76, "?", { size: 13, cls: "b", a: "start", halo: true }));
    s.add(f.text(150, 100, o.L, { size: 12, cls: "b", halo: true }), f.text((W + 200) / 2, G + 16, o.taban, { size: 11, cls: "b" }));
    return s;
  };
  const kavsak = (f, o) => {
    const s = f.svg(320, 194), O = [80, 160];
    s.add(f.line(20, 160, 300, 160, "ln"), f.line(80, 180, 80, 14, "ln"), f.circle(80, 160, 4, "obj"));
    s.add(f.rect(206, 150, 30, 18, "liq", 4), f.rect(206, 150, 30, 18, "ln", 4), f.rect(71, 50, 18, 30, "liq2", 4), f.rect(71, 50, 18, 30, "ln", 4), f.line(89, 66, 206, 158, "dash"));
    s.add(f.arrow(240, 159, 280, 159, "acc"), f.text(262, 182, o.v1, { size: 11, cls: "b" }), f.arrow(80, 46, 80, 20, "acc"), f.text(98, 26, o.v2, { size: 11, cls: "b", a: "start" }), f.text(160, 100, "?", { size: 13, cls: "b", halo: true }));
    return s;
  };
  // yatay asimptota yaklaşan grafik
  const asimptot = (f, fn, T, ymax, o) => {
    const s = f.svg(320, 190), x0 = 40, y0 = 160, w = 250, h = 130, P = (t, y) => [x0 + (t / T) * w, y0 - (y / ymax) * h], pts = [];
    for (let i = 1; i <= 120; i++) { const t = (T * i) / 120, y = fn(t); pts.push(P(t, Math.max(0, Math.min(isFinite(y) ? y : ymax, ymax)))); }
    s.add(f.arrow(x0 - 6, y0, x0 + w + 14, y0, "thin"), f.arrow(x0, y0 + 6, x0, y0 - h - 16, "thin"), f.text(x0 + w + 16, y0 - 6, "t", { size: 11 }), f.text(x0 - 8, y0 - h - 12, o.ye, { size: 11, a: "end" }));
    s.add(f.polyline(pts, "plot"), f.line(x0, P(0, o.lim)[1], x0 + w, P(0, o.lim)[1], "dash"), f.text(x0 + w + 4, P(0, o.lim)[1] + 4, "?", { size: 13, cls: "b", a: "start" }));
    s.add(f.text(176, 16, o.ust, { size: 12, cls: "b", halo: true }), f.text(176, 182, L(f, "t büyüdükçe değer = ?", "value for very large t = ?", "Wert für sehr große t = ?"), { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-12-zincir-kurali": [
      (v, f) => makine(f, "x", v.a + "x + " + v.b, "u^" + v.n, { ust: "f(x) = (" + v.a + "x + " + v.b + ")^" + v.n, alt: "f′(" + v.x0 + ") = ?" }),
      (v, f) => tablo(f, [["x", "g(x)", "g′(x)", "f′(x)"], [String(v.x0), String(v.p), String(v.q), "…"], [String(v.p), "…", "…", String(v.r)]], { alt: "(f∘g)′(" + v.x0 + ") = ?" }),
      (v, f) => makine(f, "x", "x²", "f", { ust: "h(x) = f(x²)", alt: "f′(" + v.c * v.c + ") = " + v.r + " · h′(" + v.c + ") = ?" }),
      (v, f) => makine(f, "x", v.a + "x + " + v.b, "√u", { ust: "y = √(" + v.a + "x + " + v.b + ")", alt: "y′(" + v.x0 + ") = ?" }),
      (v, f) => makine(f, "x", "x² + " + v.c, "u³", { ust: "f(x) = (x² + " + v.c + ")³", alt: "f′(1) = ?" }),
    ],
    "mat-12-ilgili-oran": [
      (v, f) => buyuyen(f, "kare", { olcu: v.s + " cm", hiz: L(f, "kenar: +" + v.r + " cm/s", "side: +" + v.r + " cm/s", "Seite: +" + v.r + " cm/s"), alt: L(f, "alanın artış hızı = ? cm²/s", "rate of area increase = ? cm²/s", "Flächenzunahme = ? cm²/s") }),
      (v, f) => buyuyen(f, "daire", { olcu: v.R + " cm", hiz: L(f, "yarıçap: +" + v.r + " cm/s", "radius: +" + v.r + " cm/s", "Radius: +" + v.r + " cm/s"), alt: L(f, "alanın artış hızı = ? cm²/s (π = 3)", "rate of area increase = ? cm²/s (π = 3)", "Flächenzunahme = ? cm²/s (π = 3)") }),
      (v, f) => merdiven(f, { L: 5 * v.k + " m", v: v.v + " m/s", taban: 3 * v.k + " m" }),
      (v, f) => buyuyen(f, "kup", { olcu: v.s + " cm", hiz: L(f, "kenar: +" + v.r + " cm/s", "edge: +" + v.r + " cm/s", "Kante: +" + v.r + " cm/s"), alt: L(f, "hacmin artış hızı = ? cm³/s", "rate of volume increase = ? cm³/s", "Volumenzunahme = ? cm³/s") }),
      (v, f) => kavsak(f, { v1: 3 * v.u + " km/sa", v2: 4 * v.u + " km/sa" }),
    ],
    "mat-12-limit-sonsuz-model": [
      (v, f) => asimptot(f, (t) => (v.a * t) / (t + v.b), 12 * v.b, v.a * 1.25, { lim: v.a, ye: "C", ust: "C(t) = " + v.a + "t / (t + " + v.b + ")" }),
      (v, f) => asimptot(f, (t) => (v.A * t + v.c) / (v.B * t + v.d), 40, Math.max(v.x, v.c / v.d) * 1.3, { lim: v.x, ye: "y", ust: "y = (" + v.A + "t + " + v.c + ") / (" + v.B + "t + " + v.d + ")" }),
      (v, f) => asimptot(f, (t) => v.K - v.m / (t + 1), 20, v.K * 1.2, { lim: v.K, ye: "N", ust: "N(t) = " + v.K + " − " + v.m + " / (t + 1)" }),
      (v, f) => asimptot(f, (t) => (v.F + v.p * t) / t, (12 * v.F) / v.p, v.p * 4, { lim: v.p, ye: "O", ust: "O(x) = (" + v.F + " + " + v.p + "x) / x" }),
      (v, f) => asimptot(f, (t) => (v.a * t * t + v.b) / (v.c * t * t + t), 30, Math.max(v.x * 1.5, 2), { lim: v.x, ye: "y", ust: "y = (" + v.a + "t² + " + v.b + ") / (" + v.c + "t² + t)" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Zincir kuralı ----------
  add({
    id: "mat-12-zincir-kurali", topic: "mat-analiz", level: 2,
    ...K({ a: { min: 2, max: 3 }, b: { min: 1, max: 4 }, n: { min: 2, max: 4 }, x0: { min: 0, max: 2 }, u0: "a * x0 + b", x: "n * a * pow(u0, n - 1)", d1: "n * pow(u0, n - 1)", d2: "a * pow(u0, n)", d3: "n * a * pow(u0, n)", d4: "x + a" }, ["x <= 2000"],
      T("f(x) = ({a}x + {b})^{n} fonksiyonu için f′({x0}) kaçtır (şekil)?",
        "For f(x) = ({a}x + {b})^{n}, what is f′({x0}) (figure)?",
        "Für f(x) = ({a}x + {b})^{n}: Wie groß ist f′({x0}) (Abbildung)?"),
      S(["Zincir kuralı: f′(x) = {n}({a}x + {b})^{=n-1} · {a}.", "x = {x0} için iç fonksiyon {a} · {x0} + {b} = {u0}.", "f′({x0}) = {n} · {u0}^{=n-1} · {a} = {x}."],
        ["Chain rule: f′(x) = {n}({a}x + {b})^{=n-1} · {a}.", "At x = {x0} the inner function is {a} · {x0} + {b} = {u0}.", "f′({x0}) = {n} · {u0}^{=n-1} · {a} = {x}."],
        ["Kettenregel: f′(x) = {n}({a}x + {b})^{=n-1} · {a}.", "Bei x = {x0} ist die innere Funktion {a} · {x0} + {b} = {u0}.", "f′({x0}) = {n} · {u0}^{=n-1} · {a} = {x}."])),
    // Kurgular: doğrusal içli kuvvet, tablodan bileşke türevi, f(x²) türevi, kök içli fonksiyon, karesel içli küp
    scenarios: [
      {},
      K({ x0: { min: 1, max: 5 }, p: { min: 2, max: 9 }, q: { min: 2, max: 7 }, r: { min: 2, max: 9 }, x: "r * q", d1: "r + q", d2: "p * q", d3: "r * p", d4: "x + 1" }, ["p != x0", "q != r", "p * q != x", "r * p != x"],
        T("Tabloya göre g({x0}) = {p}, g′({x0}) = {q} ve f′({p}) = {r} olarak veriliyor. (f∘g)′({x0}) kaçtır (şekil)?",
          "From the table, g({x0}) = {p}, g′({x0}) = {q} and f′({p}) = {r}. What is (f∘g)′({x0}) (figure)?",
          "Laut Tabelle ist g({x0}) = {p}, g′({x0}) = {q} und f′({p}) = {r}. Wie groß ist (f∘g)′({x0}) (Abbildung)?"),
        S(["(f∘g)′(x) = f′(g(x)) · g′(x).", "(f∘g)′({x0}) = f′({p}) · g′({x0}).", "= {r} · {q} = {x}."],
          ["(f∘g)′(x) = f′(g(x)) · g′(x).", "(f∘g)′({x0}) = f′({p}) · g′({x0}).", "= {r} · {q} = {x}."],
          ["(f∘g)′(x) = f′(g(x)) · g′(x).", "(f∘g)′({x0}) = f′({p}) · g′({x0}).", "= {r} · {q} = {x}."])),
      K({ c: { min: 2, max: 6 }, r: { min: 2, max: 9 }, C2: "c * c", x: "2 * c * r", d1: "c * r", d2: "C2 * r", d3: "2 * r", d4: "x + r" }, [],
        T("h(x) = f(x²) ve f′({C2}) = {r} olduğuna göre h′({c}) kaçtır (şekil)?",
          "If h(x) = f(x²) and f′({C2}) = {r}, what is h′({c}) (figure)?",
          "Wenn h(x) = f(x²) und f′({C2}) = {r} ist, wie groß ist h′({c}) (Abbildung)?"),
        S(["h′(x) = f′(x²) · 2x.", "h′({c}) = f′({C2}) · 2 · {c}.", "= {r} · {=2*c} = {x}."],
          ["h′(x) = f′(x²) · 2x.", "h′({c}) = f′({C2}) · 2 · {c}.", "= {r} · {=2*c} = {x}."],
          ["h′(x) = f′(x²) · 2x.", "h′({c}) = f′({C2}) · 2 · {c}.", "= {r} · {=2*c} = {x}."])),
      K({ k: { min: 2, max: 6 }, m: { min: 1, max: 4 }, a: "2 * k * m", x0: { min: 1, max: 3 }, b: "k * k - a * x0", x: "m", d1: "a", d2: "2 * m", d3: "k", d4: "m + 1" }, ["b > 0", "a != k", "2 * m != k"],
        T("y = √({a}x + {b}) fonksiyonunun x = {x0} noktasındaki türevi kaçtır (şekil)?",
          "What is the derivative of y = √({a}x + {b}) at x = {x0} (figure)?",
          "Wie groß ist die Ableitung von y = √({a}x + {b}) an der Stelle x = {x0} (Abbildung)?"),
        S(["y′ = {a} ÷ (2√({a}x + {b})).", "x = {x0} için {a} · {x0} + {b} = {=k*k}; √{=k*k} = {k}.", "y′({x0}) = {a} ÷ (2 · {k}) = {x}."],
          ["y′ = {a} ÷ (2√({a}x + {b})).", "At x = {x0}: {a} · {x0} + {b} = {=k*k}; √{=k*k} = {k}.", "y′({x0}) = {a} ÷ (2 · {k}) = {x}."],
          ["y′ = {a} ÷ (2√({a}x + {b})).", "Bei x = {x0}: {a} · {x0} + {b} = {=k*k}; √{=k*k} = {k}.", "y′({x0}) = {a} ÷ (2 · {k}) = {x}."])),
      K({ c: { min: 1, max: 6 }, x: "6 * (1 + c) * (1 + c)", d1: "3 * (1 + c) * (1 + c)", d2: "pow(1 + c, 3)", d3: "6 * (1 + c)", d4: "x + 6" }, [],
        T("f(x) = (x² + {c})³ fonksiyonu için f′(1) kaçtır (şekil)?",
          "For f(x) = (x² + {c})³, what is f′(1) (figure)?",
          "Für f(x) = (x² + {c})³: Wie groß ist f′(1) (Abbildung)?"),
        S(["f′(x) = 3(x² + {c})² · 2x.", "x = 1 için x² + {c} = {=1+c}.", "f′(1) = 3 · {=1+c}² · 2 = {x}."],
          ["f′(x) = 3(x² + {c})² · 2x.", "At x = 1: x² + {c} = {=1+c}.", "f′(1) = 3 · {=1+c}² · 2 = {x}."],
          ["f′(x) = 3(x² + {c})² · 2x.", "Bei x = 1: x² + {c} = {=1+c}.", "f′(1) = 3 · {=1+c}² · 2 = {x}."])),
    ],
  });

  // ---------- 2) Bağlı değişim hızları ----------
  add({
    id: "mat-12-ilgili-oran", topic: "mat-analiz", level: 2,
    ...K({ s: { min: 3, max: 20 }, r: { min: 1, max: 5 }, x: "2 * s * r", d1: "s * r", d2: "s * s * r", d3: "2 * s", d4: "x + r" }, [],
      T("Kare biçimindeki bir levhanın kenarı saniyede {r} cm uzuyor (şekil). Kenar {s} cm olduğu anda levhanın alanı saniyede kaç cm² artmaktadır?",
        "The side of a square sheet grows by {r} cm per second (figure). At the moment the side is {s} cm, how many cm² per second is the area increasing?",
        "Die Seite einer quadratischen Platte wächst um {r} cm pro Sekunde (Abbildung). In dem Moment, in dem die Seite {s} cm ist: Um wie viele cm² pro Sekunde wächst die Fläche?"),
      S(["A = x² ⇒ dA/dt = 2x · dx/dt.", "dA/dt = 2 · {s} · {r}.", "dA/dt = {x} cm²/s."],
        ["A = x² ⇒ dA/dt = 2x · dx/dt.", "dA/dt = 2 · {s} · {r}.", "dA/dt = {x} cm²/s."],
        ["A = x² ⇒ dA/dt = 2x · dx/dt.", "dA/dt = 2 · {s} · {r}.", "dA/dt = {x} cm²/s."]), { unit: "cm²/s" }),
    // Kurgular: karenin alanı, dairenin alanı, kayan merdiven, küpün hacmi, kavşaktan uzaklaşan araçlar
    scenarios: [
      {},
      K({ R: { min: 2, max: 20 }, r: { min: 1, max: 4 }, x: "6 * R * r", d1: "3 * R * r", d2: "3 * R * R * r", d3: "6 * R", d4: "x + 6" }, [],
        T("Durgun suya düşen bir damlanın oluşturduğu dairesel halkanın yarıçapı saniyede {r} cm büyüyor (şekil). Yarıçap {R} cm iken dairenin alanı saniyede kaç cm² artar? (π = 3 alınız.)",
          "A circular ripple's radius grows by {r} cm per second (figure). When the radius is {R} cm, how many cm² per second is the area increasing? (π = 3)",
          "Der Radius einer kreisförmigen Welle wächst um {r} cm pro Sekunde (Abbildung). Bei einem Radius von {R} cm: Um wie viele cm² pro Sekunde wächst die Fläche? (π = 3)"),
        S(["A = 3r² ⇒ dA/dt = 6r · dr/dt.", "dA/dt = 6 · {R} · {r}.", "dA/dt = {x} cm²/s."],
          ["A = 3r² ⇒ dA/dt = 6r · dr/dt.", "dA/dt = 6 · {R} · {r}.", "dA/dt = {x} cm²/s."],
          ["A = 3r² ⇒ dA/dt = 6r · dr/dt.", "dA/dt = 6 · {R} · {r}.", "dA/dt = {x} cm²/s."]), { unit: "cm²/s" }),
      K({ k: { min: 1, max: 4 }, w: { min: 1, max: 5 }, v: "4 * w", x: "3 * w", d1: "v", d2: "4 * v / 3", d3: "5 * w", d4: "x + 1" }, ["4 * v % 3 != 0"],
        T("{=5*k} m uzunluğundaki bir merdiven duvara dayalıdır. Merdivenin ayağı duvardan saniyede {v} m hızla uzaklaşıyor (şekil). Ayak duvardan {=3*k} m uzaktayken merdivenin üst ucu saniyede kaç m aşağı kayar?",
          "A {=5*k} m ladder leans against a wall. Its foot slides away from the wall at {v} m/s (figure). When the foot is {=3*k} m from the wall, how many metres per second is the top sliding down?",
          "Eine {=5*k} m lange Leiter lehnt an einer Wand. Ihr Fuß rutscht mit {v} m/s von der Wand weg (Abbildung). Wenn der Fuß {=3*k} m von der Wand entfernt ist: Mit wie vielen Metern pro Sekunde rutscht das obere Ende nach unten?"),
        S(["x² + y² = {=25*k*k}; x = {=3*k} iken y = {=4*k}.", "2x · dx/dt + 2y · dy/dt = 0 ⇒ dy/dt = −x · dx/dt ÷ y.", "dy/dt = −{=3*k} · {v} ÷ {=4*k} = −{x}; üst uç {x} m/s hızla iner."],
          ["x² + y² = {=25*k*k}; when x = {=3*k}, y = {=4*k}.", "2x · dx/dt + 2y · dy/dt = 0 ⇒ dy/dt = −x · dx/dt ÷ y.", "dy/dt = −{=3*k} · {v} ÷ {=4*k} = −{x}; the top falls at {x} m/s."],
          ["x² + y² = {=25*k*k}; bei x = {=3*k} ist y = {=4*k}.", "2x · dx/dt + 2y · dy/dt = 0 ⇒ dy/dt = −x · dx/dt ÷ y.", "dy/dt = −{=3*k} · {v} ÷ {=4*k} = −{x}; das obere Ende sinkt mit {x} m/s."]), { unit: "m/s", level: 3 }),
      K({ s: { min: 2, max: 12 }, r: { min: 1, max: 3 }, x: "3 * s * s * r", d1: "s * s * r", d2: "3 * s * r", d3: "s * s * s", d4: "x + 3" }, [],
        T("Küp biçimindeki bir buz kalıbının her kenarı saniyede {r} cm büyüyor (şekil). Kenar {s} cm olduğu anda küpün hacmi saniyede kaç cm³ artar?",
          "Every edge of a cube-shaped mould grows by {r} cm per second (figure). When the edge is {s} cm, how many cm³ per second is the volume increasing?",
          "Jede Kante einer würfelförmigen Form wächst um {r} cm pro Sekunde (Abbildung). Bei einer Kante von {s} cm: Um wie viele cm³ pro Sekunde wächst das Volumen?"),
        S(["V = x³ ⇒ dV/dt = 3x² · dx/dt.", "dV/dt = 3 · {s}² · {r}.", "dV/dt = {x} cm³/s."],
          ["V = x³ ⇒ dV/dt = 3x² · dx/dt.", "dV/dt = 3 · {s}² · {r}.", "dV/dt = {x} cm³/s."],
          ["V = x³ ⇒ dV/dt = 3x² · dx/dt.", "dV/dt = 3 · {s}² · {r}.", "dV/dt = {x} cm³/s."]), { unit: "cm³/s" }),
      K({ u: { min: 5, max: 25 }, x: "5 * u", d1: "7 * u", d2: "u", d3: "4 * u", d4: "12 * u" }, [],
        T("İki araç bir kavşaktan aynı anda yola çıkıyor: biri doğuya saatte {=3*u} km, diğeri kuzeye saatte {=4*u} km hızla gidiyor (şekil). Aralarındaki uzaklık saatte kaç km artar?",
          "Two cars leave a crossroads at the same time: one goes east at {=3*u} km/h, the other north at {=4*u} km/h (figure). By how many km per hour does the distance between them grow?",
          "Zwei Autos verlassen gleichzeitig eine Kreuzung: eines fährt mit {=3*u} km/h nach Osten, das andere mit {=4*u} km/h nach Norden (Abbildung). Um wie viele km pro Stunde wächst ihr Abstand?"),
        S(["t saat sonra konumlar {=3*u}t ve {=4*u}t km.", "Uzaklık = √(({=3*u}t)² + ({=4*u}t)²) = {=5*u}t.", "Uzaklık saatte {x} km artar."],
          ["After t hours the positions are {=3*u}t and {=4*u}t km.", "Distance = √(({=3*u}t)² + ({=4*u}t)²) = {=5*u}t.", "The distance grows by {x} km per hour."],
          ["Nach t Stunden sind die Positionen {=3*u}t und {=4*u}t km.", "Abstand = √(({=3*u}t)² + ({=4*u}t)²) = {=5*u}t.", "Der Abstand wächst um {x} km pro Stunde."]), { unit: { tr: "km/sa", en: "km/h", de: "km/h" } }),
    ],
  });

  // ---------- 3) Sonsuzda limit ----------
  add({
    id: "mat-12-limit-sonsuz-model", topic: "mat-analiz", level: 2,
    ...K({ a: { min: 5, max: 40 }, b: { min: 1, max: 6 }, x: "a", d1: "a / b", d2: "a + b", d3: "a * b", d4: "0.5 * a" }, ["a % b != 0", "a % 2 == 0"],
      T("Bir ilacın kandaki yoğunluğu C(t) = {a}t ÷ (t + {b}) mg/L ile modelleniyor (t saat). Zaman çok uzadıkça yoğunluk hangi değere yaklaşır (şekil)?",
        "A drug's concentration in the blood is modelled by C(t) = {a}t ÷ (t + {b}) mg/L (t in hours). As time grows very large, what value does the concentration approach (figure)?",
        "Die Konzentration eines Medikaments im Blut wird mit C(t) = {a}t ÷ (t + {b}) mg/L modelliert (t in Stunden). Welchem Wert nähert sie sich bei sehr großer Zeit (Abbildung)?"),
      S(["Pay ve paydayı t ile bölelim: C(t) = {a} ÷ (1 + {b}/t).", "t çok büyürken iken {b}/t → 0.", "lim C(t) = {a} ÷ 1 = {x} mg/L."],
        ["Divide top and bottom by t: C(t) = {a} ÷ (1 + {b}/t).", "As t çok büyürken, {b}/t → 0.", "lim C(t) = {a} ÷ 1 = {x} mg/L."],
        ["Zähler und Nenner durch t teilen: C(t) = {a} ÷ (1 + {b}/t).", "Für t çok büyürken gilt {b}/t → 0.", "lim C(t) = {a} ÷ 1 = {x} mg/L."]), { unit: "mg/L" }),
    // Kurgular: ilaç yoğunluğu, rasyonel model, azalan farkla büyüme, birim başına ortalama maliyet, ikinci dereceden oran
    scenarios: [
      {},
      K({ B: { min: 2, max: 5 }, k: { min: 2, max: 9 }, A: "B * k", c: { min: 1, max: 20 }, d: { min: 1, max: 10 }, x: "k", d1: "c / d", d2: "A", d3: "B", d4: "k + 1" }, ["c % d != 0", "c != d * k", "A != k + 1"],
        T("Bir modelde y = ({A}t + {c}) ÷ ({B}t + {d}) olarak veriliyor. t sınırsız büyüdükçe y hangi değere yaklaşır (şekil)?",
          "In a model, y = ({A}t + {c}) ÷ ({B}t + {d}). As t grows without bound, what value does y approach (figure)?",
          "In einem Modell ist y = ({A}t + {c}) ÷ ({B}t + {d}). Welchem Wert nähert sich y, wenn t unbegrenzt wächst (Abbildung)?"),
        S(["Pay ve paydanın derecesi eşittir.", "Limit, baş katsayıların oranıdır: {A} ÷ {B}.", "lim y = {x}."],
          ["Top and bottom have the same degree.", "The limit is the ratio of the leading coefficients: {A} ÷ {B}.", "lim y = {x}."],
          ["Zähler und Nenner haben denselben Grad.", "Der Grenzwert ist das Verhältnis der Leitkoeffizienten: {A} ÷ {B}.", "lim y = {x}."])),
      K({ K: { min: 50, max: 500 }, m: { min: 10, max: 40 }, x: "K", d1: "K - m", d2: "K + m", d3: "m", d4: "K - m / 2" }, ["K % 10 == 0", "m % 2 == 0", "m < K"],
        T("Bir uygulamanın kullanıcı sayısı (bin kişi) N(t) = {K} − {m} ÷ (t + 1) ile modelleniyor (t ay). Zaman ilerledikçe kullanıcı sayısı hangi değere yaklaşır (şekil)?",
          "An app's number of users (in thousands) is modelled by N(t) = {K} − {m} ÷ (t + 1) (t in months). As time goes on, what value does it approach (figure)?",
          "Die Nutzerzahl einer App (in Tausend) wird mit N(t) = {K} − {m} ÷ (t + 1) modelliert (t in Monaten). Welchem Wert nähert sie sich mit der Zeit (Abbildung)?"),
        S(["t çok büyürken iken t + 1 sınırsız büyür.", "{m} ÷ (t + 1) → 0.", "lim N(t) = {K} − 0 = {x} bin kişi."],
          ["As t çok büyürken, t + 1 grows without bound.", "{m} ÷ (t + 1) → 0.", "lim N(t) = {K} − 0 = {x} thousand."],
          ["Für t çok büyürken wächst t + 1 unbegrenzt.", "{m} ÷ (t + 1) → 0.", "lim N(t) = {K} − 0 = {x} Tausend."]), { unit: { tr: "bin kişi", en: "thousand", de: "Tausend" } }),
      K({ F: { min: 500, max: 5000 }, p: { min: 5, max: 60 }, x: "p", d1: "F", d2: "F + p", d3: "2 * p", d4: "p + 5" }, ["F % 100 == 0"],
        T("Bir atölyede x ürün üretmenin toplam maliyeti {F} + {p}x TL'dir. Ürün başına ortalama maliyet O(x) = ({F} + {p}x) ÷ x olur. Üretim sınırsız arttıkça ürün başına ortalama maliyet hangi değere yaklaşır (şekil)?",
          "Making x items in a workshop costs {F} + {p}x TL in total. The average cost per item is O(x) = ({F} + {p}x) ÷ x. As output grows without bound, what value does the average cost per item approach (figure)?",
          "Die Herstellung von x Stück kostet insgesamt {F} + {p}x TL. Die Durchschnittskosten pro Stück sind O(x) = ({F} + {p}x) ÷ x. Welchem Wert nähern sie sich bei unbegrenzt wachsender Produktion (Abbildung)?"),
        S(["O(x) = {F}/x + {p}.", "x çok büyürken {F}/x → 0.", "lim O(x) = {x} TL."],
          ["O(x) = {F}/x + {p}.", "For very large x, {F}/x → 0.", "lim O(x) = {x} TL."],
          ["O(x) = {F}/x + {p}.", "Für sehr große x gilt {F}/x → 0.", "lim O(x) = {x} TL."]), { unit: "TL" }),
      K({ c: { min: 2, max: 5 }, k: { min: 2, max: 9 }, a: "c * k", b: { min: 1, max: 20 }, x: "k", d1: "a", d2: "c", d3: "b", d4: "k + 1" }, ["b != k", "b != a", "b != c", "b != k + 1"],
        T("y = ({a}t² + {b}) ÷ ({c}t² + t) ifadesi t sınırsız büyüdükçe hangi değere yaklaşır (şekil)?",
          "What value does y = ({a}t² + {b}) ÷ ({c}t² + t) approach as t grows without bound (figure)?",
          "Welchem Wert nähert sich y = ({a}t² + {b}) ÷ ({c}t² + t), wenn t unbegrenzt wächst (Abbildung)?"),
        S(["Pay ve payda t² ile bölünür: ({a} + {b}/t²) ÷ ({c} + 1/t).", "t çok büyürken iken {b}/t² → 0 ve 1/t → 0.", "lim y = {a} ÷ {c} = {x}."],
          ["Divide top and bottom by t²: ({a} + {b}/t²) ÷ ({c} + 1/t).", "As t çok büyürken, {b}/t² → 0 and 1/t → 0.", "lim y = {a} ÷ {c} = {x}."],
          ["Zähler und Nenner durch t² teilen: ({a} + {b}/t²) ÷ ({c} + 1/t).", "Für t çok büyürken gilt {b}/t² → 0 und 1/t → 0.", "lim y = {a} ÷ {c} = {x}."])),
    ],
  });
})();
