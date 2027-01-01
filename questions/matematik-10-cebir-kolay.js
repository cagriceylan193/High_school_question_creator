// MATEMATİK · 10. sınıf (Maarif MAT.10.4 karesel f(x) = x², karekök ve rasyonel f(x) = 1/x fonksiyonları ve bu
// ailelerle kurulan denklemler; kök-katsayı ilişkisi ve diskriminant yoktur), kolay düzey: kare alarak ya da
// karekök alarak çözülen karesel denklemler, karekök içeren denklemler, k/x biçimindeki rasyonel denklemler (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-cebir-kolay.js denklemi geniş bir aralıkta küçük adımlarla
// tarayıp sağlayan değeri bulur; formülü kalıptaki gibi yeniden kurmaz.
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
    "mat-10-karesel-denklem-kolay": [
      (v, f) => grafik(f, [[(x) => (x - v.h) * (x - v.h), v.h - v.s - 1.5, v.h + v.s + 1.5]], { x: [Math.min(-1, v.h - v.s - 2), v.h + v.s + 2], y: [-1, v.s * v.s + 6], yatay: [[v.s * v.s, "y = " + v.s * v.s]], not: "y = (x − " + v.h + ")²" }),
      (v, f) => kutu(f, ["x² − " + v.c + " = " + v.d, "x > 0"], {}),
      (v, f) => { const s = f.svg(310, 190), k = 140 / v.t; s.add(f.rect(85, 20, v.t * k, v.t * k, "liq"), f.rect(85, 20, v.t * k, v.t * k, "thin"), f.line(85 + (v.t - v.a) * k, 20, 85 + (v.t - v.a) * k, 20 + v.t * k, "dash"), f.text(85 + ((v.t - v.a) * k) / 2, 180, "x", { size: 12 }), f.text(85 + (v.t - v.a / 2) * k, 180, String(v.a), { size: 12 }), f.text(85 + (v.t * k) / 2, 20 + (v.t * k) / 2, v.t * v.t + " m²", { size: 12, halo: true })); return s; },
      (v, f) => grafik(f, [[(x) => x * x, -1.5, v.k + 1], [(x) => v.k * x, -1.5, v.k + 1]], { x: [-2, v.k + 2], y: [-2, v.k * v.k + 6], nokta: [[v.k, v.k * v.k, ""], [0, 0, ""]], not: "y = x²  ,  y = " + v.k + "x" }),
      (v, f) => grafik(f, [[(x) => x * x, -v.s - 1, v.s + 1]], { x: [-v.s - 1.5, v.s + 1.5], y: [-1, v.s * v.s + 4], yatay: [[v.s * v.s, "y = " + v.s * v.s]], not: "f(x) = x²" }),
    ],
    "mat-10-karekok-denklem-kolay": [
      (v, f) => grafik(f, [[(x) => (x >= -v.a ? Math.sqrt(x + v.a) : NaN), -v.a, v.b * v.b - v.a + 5]], { x: [Math.min(-1, -v.a - 1), v.b * v.b - v.a + 6], y: [-1, v.b + 2], yatay: [[v.b, "y = " + v.b]], not: "y = √(x + " + v.a + ")" }),
      (v, f) => { const s = f.svg(310, 180), w = 130; s.add(f.rect(90, 20, w, w, "liq2"), f.rect(90, 20, w, w, "thin"), f.text(155, 90, "2x m²", { size: 13, halo: true }), f.text(155, 170, v.b + " m", { size: 12 }), f.text(232, 90, v.b + " m", { size: 12, a: "start" })); return s; },
      (v, f) => kutu(f, ["√(?) + " + v.c + " = " + v.d], { not: L(f, "sayının karekökü artı " + v.c, "square root of the number plus " + v.c, "Wurzel der Zahl plus " + v.c) }),
      (v, f) => kutu(f, ["√(x − " + v.a + ") = √" + v.b], {}),
      (v, f) => grafik(f, [[(x) => (x >= v.a ? Math.sqrt(x - v.a) : NaN), v.a, v.p + 4]], { x: [-1, v.p + 5], y: [-1, v.q + 2], nokta: [[v.p, v.q, "(" + v.p + ", " + v.q + ")"]], not: "f(x) = √(x − a)" }),
    ],
    "mat-10-rasyonel-denklem-kolay": [
      (v, f) => grafik(f, [[(x) => v.a / (x - v.h), v.h + 0.05, v.h + 12], [(x) => v.a / (x - v.h), v.h - 6, v.h - 0.05]], { x: [Math.min(-1, v.h - 6), v.h + 12], y: [-8, 12], isaret: [[v.h, "x = " + v.h]], yatay: [[v.b, "y = " + v.b]], not: "y = " + v.a + " / (x − " + v.h + ")" }),
      (v, f) => kutu(f, [v.a + " / x + " + v.c + " = " + v.d, "x ≠ 0"], {}),
      (v, f) => kutu(f, ["(x + " + v.a + ") / (x − " + v.b + ") = 2", "x ≠ " + v.b], {}),
      (v, f) => grafik(f, [[(x) => (v.p * v.q) / x, 0.3, 2 * v.p + 4]], { x: [-0.5, 2 * v.p + 4], y: [-1, Math.min(v.p * v.q, 2.5 * v.q + 4)], nokta: [[v.p, v.q, "(" + v.p + ", " + v.q + ")"]], not: "f(x) = k / x" }),
      (v, f) => grafik(f, [[(x) => v.k / x, 0.3, v.k / v.c + 6]], { x: [-0.5, v.k / v.c + 6], y: [-1, Math.min(v.k, 3 * v.c + 4)], yatay: [[v.c, "y = " + v.c]], not: "f(x) = " + v.k + " / x" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Karesel denklem, kolay ----------
  add({
    id: "mat-10-karesel-denklem-kolay", topic: "mat-cebir", level: 1,
    ...K({ h: { min: 1, max: 8 }, s: { min: 2, max: 6 }, x: "h + s", d1: "h - s", d2: "s", d3: "h + s * s", d4: "2 * s" }, ["d1 > 0", "d4 != x", "d4 != d3"],
      T("(x − {h})² = {=s*s} denkleminin büyük kökü kaçtır (şekil)?",
        "What is the larger root of the equation (x − {h})² = {=s*s} (figure)?",
        "Welches ist die größere Lösung der Gleichung (x − {h})² = {=s*s} (Abbildung)?"),
      S(["İki tarafın karekökü alınır: x − {h} = {s} ya da x − {h} = −{s}.", "Kökler {=h+s} ve {=h-s}.", "Büyük kök {x}."],
        ["Take square roots: x − {h} = {s} or x − {h} = −{s}.", "The roots are {=h+s} and {=h-s}.", "The larger root is {x}."],
        ["Wurzel ziehen: x − {h} = {s} oder x − {h} = −{s}.", "Die Lösungen sind {=h+s} und {=h-s}.", "Die größere ist {x}."])),
    // Kurgular: kare alınmış ifadenin kökü, pozitif kökü verilen basit karesel denklem, karenin alanından kenar, parabol ile doğrunun sıfırdan farklı kesişimi, parabol ile yatay doğrunun pozitif kesişimi
    scenarios: [
      {},
      K({ s: { min: 3, max: 12 }, c: { min: 2, max: 30 }, d: "s * s - c", x: "s", d1: "s * s", d2: "s - 1", d3: "s + 1", d4: "d" }, ["d > 0", "d4 != x", "d4 != d3"],
        T("x² − {c} = {d} denklemini sağlayan pozitif x değeri kaçtır (şekil)?",
          "What positive value of x satisfies x² − {c} = {d} (figure)?",
          "Welcher positive Wert von x erfüllt x² − {c} = {d} (Abbildung)?"),
        S(["x² − {c} = {d} ⇒ x² = {=c+d}.", "x > 0 olduğundan x = √{=c+d}.", "x = {x}."],
          ["x² − {c} = {d} ⇒ x² = {=c+d}.", "Since x > 0, x = √{=c+d}.", "x = {x}."],
          ["x² − {c} = {d} ⇒ x² = {=c+d}.", "Da x > 0, ist x = √{=c+d}.", "x = {x}."])),
      K({ a: { min: 1, max: 5 }, t: { min: 6, max: 15 }, x: "t - a", d1: "t", d2: "t * t - a", d3: "t + a", d4: "t - a - 1" }, ["d4 > 0"],
        T("Kare biçimli bir bahçenin bir kenarı x + {a} m'dir ve bahçenin alanı {=t*t} m² olarak ölçülmüştür (şekil). x kaçtır?",
          "A square garden has side x + {a} m and area {=t*t} m² (figure). What is x?",
          "Ein quadratischer Garten hat die Seitenlänge x + {a} m und die Fläche {=t*t} m² (Abbildung). Wie groß ist x?"),
        S(["(x + {a})² = {=t*t}.", "Uzunluk pozitif olduğundan x + {a} = {t}.", "x = {x}."],
          ["(x + {a})² = {=t*t}.", "A length is positive, so x + {a} = {t}.", "x = {x}."],
          ["(x + {a})² = {=t*t}.", "Eine Länge ist positiv, also x + {a} = {t}.", "x = {x}."])),
      K({ k: { min: 2, max: 9 }, x: "k", d1: "k * k", d2: "k + 1", d3: "2 * k", d4: "k - 1" }, ["d4 > 0", "d1 != d3"],
        T("Şekilde y = x² parabolü ile y = {k}x doğrusu verilmiştir. Bu iki grafiğin orijinden farklı kesişim noktasının apsisi kaçtır?",
          "The figure shows the parabola y = x² and the line y = {k}x. What is the x-coordinate of their intersection other than the origin?",
          "Die Abbildung zeigt die Parabel y = x² und die Gerade y = {k}x. Welche x-Koordinate hat der Schnittpunkt außer dem Ursprung?"),
        S(["Kesişimde x² = {k}x.", "x ≠ 0 olduğundan iki taraf x ile bölünür.", "x = {x}."],
          ["At an intersection x² = {k}x.", "Since x ≠ 0, divide both sides by x.", "x = {x}."],
          ["Im Schnittpunkt gilt x² = {k}x.", "Da x ≠ 0, teilt man durch x.", "x = {x}."])),
      K({ s: { min: 2, max: 9 }, x: "s", d1: "s * s", d2: "s + 1", d3: "s * s / 2", d4: "2 * s" }, ["d3 != d4", "d2 != d4"],
        T("Şekilde f(x) = x² parabolü ile y = {=s*s} doğrusu verilmiştir. Bu iki grafiğin kesişim noktalarından apsisi pozitif olanın apsisi kaçtır?",
          "The figure shows the parabola f(x) = x² and the line y = {=s*s}. Of their intersection points, what is the x-coordinate of the one with positive x?",
          "Die Abbildung zeigt die Parabel f(x) = x² und die Gerade y = {=s*s}. Welche x-Koordinate hat der Schnittpunkt mit positivem x?"),
        S(["Kesişimde x² = {=s*s}.", "x = {s} ya da x = −{s}.", "Pozitif olan {x}."],
          ["At an intersection x² = {=s*s}.", "x = {s} or x = −{s}.", "The positive one is {x}."],
          ["Im Schnittpunkt gilt x² = {=s*s}.", "x = {s} oder x = −{s}.", "Die positive ist {x}."])),
    ],
  });

  // ---------- 2) Karekök denklemi, kolay ----------
  add({
    id: "mat-10-karekok-denklem-kolay", topic: "mat-cebir", level: 1,
    ...K({ a: { min: 1, max: 15 }, b: { min: 2, max: 8 }, x: "b * b - a", d1: "b * b + a", d2: "b - a", d3: "b * b", d4: "2 * b - a" }, ["x > 0", "d2 > 0", "d4 > 0"],
      T("Şekilde f(x) = √(x + {a}) fonksiyonunun grafiği ve y = {b} doğrusu verilmiştir. f fonksiyonunun {b} değerini aldığı x kaçtır?",
        "The figure shows the graph of f(x) = √(x + {a}) and the line y = {b}. For which x does f take the value {b}?",
        "Die Abbildung zeigt den Graphen von f(x) = √(x + {a}) und die Gerade y = {b}. Für welches x nimmt f den Wert {b} an?"),
      S(["İki tarafın karesi alınır: x + {a} = {=b*b}.", "x = {=b*b} − {a}.", "x = {x}."],
        ["Square both sides: x + {a} = {=b*b}.", "x = {=b*b} − {a}.", "x = {x}."],
        ["Beide Seiten quadrieren: x + {a} = {=b*b}.", "x = {=b*b} − {a}.", "x = {x}."])),
    // Kurgular: karekök içinde toplam, karekök içinde iki kat, karekök artı sabit, iki karekökün eşitliği, grafiğin geçtiği noktadan öteleme miktarı
    scenarios: [
      {},
      K({ i: { min: 1, max: 6 }, b: "2 * i", x: "b * b / 2", d1: "b * b", d2: "b / 2", d3: "2 * b * b", d4: "b" }, ["d4 != x", "d2 != d4"],
        T("Kare biçimli bir halının alanı 2x m², bir kenarı {b} m'dir (şekil). x kaçtır?",
          "A square rug has area 2x m² and side {b} m (figure). What is x?",
          "Ein quadratischer Teppich hat die Fläche 2x m² und die Seitenlänge {b} m (Abbildung). Wie groß ist x?"),
        S(["İki tarafın karesi alınır: 2x = {=b*b}.", "x = {=b*b} / 2.", "x = {x}."],
          ["Square both sides: 2x = {=b*b}.", "x = {=b*b} / 2.", "x = {x}."],
          ["Beide Seiten quadrieren: 2x = {=b*b}.", "x = {=b*b} / 2.", "x = {x}."])),
      K({ c: { min: 1, max: 9 }, e: { min: 2, max: 8 }, d: "c + e", x: "e * e", d1: "e", d2: "d * d - c", d3: "d * d", d4: "e * e + c" }, ["d2 != d3"],
        T("Bir sayının karekökü {c} artırılınca {d} elde ediliyor (şekil). Bu sayı kaçtır?",
          "When the square root of a number is increased by {c}, the result is {d} (figure). What is the number?",
          "Wird die Quadratwurzel einer Zahl um {c} vergrößert, erhält man {d} (Abbildung). Wie heißt die Zahl?"),
        S(["√x = {d} − {c} = {e}.", "İki tarafın karesi alınır: x = {e}².", "x = {x}."],
          ["√x = {d} − {c} = {e}.", "Square both sides: x = {e}².", "x = {x}."],
          ["√x = {d} − {c} = {e}.", "Beide Seiten quadrieren: x = {e}².", "x = {x}."])),
      K({ a: { min: 1, max: 20 }, b: { min: 2, max: 30 }, x: "a + b", d1: "b - a", d2: "a * b", d3: "b * b + a", d4: "a + b + 1" }, ["d1 > 0", "b != a", "d2 != d3"],
        T("√(x − {a}) = √{b} eşitliğini sağlayan x sayısı kaçtır (şekil)?",
          "Which number x makes √(x − {a}) = √{b} true (figure)?",
          "Für welche Zahl x gilt √(x − {a}) = √{b} (Abbildung)?"),
        S(["İki taraf negatif olmadığından kareleri eşittir: x − {a} = {b}.", "x = {b} + {a}.", "x = {x}."],
          ["Both sides are non-negative, so their squares are equal: x − {a} = {b}.", "x = {b} + {a}.", "x = {x}."],
          ["Beide Seiten sind nicht negativ, also sind die Quadrate gleich: x − {a} = {b}.", "x = {b} + {a}.", "x = {x}."])),
      K({ a: { min: 1, max: 8 }, q: { min: 2, max: 4 }, p: "a + q * q", x: "a", d1: "p - q", d2: "p", d3: "q * q", d4: "a + q" }, ["d1 != d3", "d1 != x"],
        T("f(x) = √(x − a) fonksiyonunun grafiği ({p}, {q}) noktasından geçiyor (şekil). a kaçtır?",
          "The graph of f(x) = √(x − a) passes through ({p}, {q}) (figure). What is a?",
          "Der Graph von f(x) = √(x − a) geht durch ({p}, {q}) (Abbildung). Wie groß ist a?"),
        S(["f({p}) = {q} ⇒ √({p} − a) = {q}.", "Kare alınır: {p} − a = {=q*q}.", "a = {p} − {=q*q} = {x}."],
          ["f({p}) = {q} ⇒ √({p} − a) = {q}.", "Square: {p} − a = {=q*q}.", "a = {p} − {=q*q} = {x}."],
          ["f({p}) = {q} ⇒ √({p} − a) = {q}.", "Quadrieren: {p} − a = {=q*q}.", "a = {p} − {=q*q} = {x}."])),
    ],
  });

  // ---------- 3) Rasyonel denklem, kolay ----------
  add({
    id: "mat-10-rasyonel-denklem-kolay", topic: "mat-cebir", level: 1,
    ...K({ h: { min: 1, max: 6 }, b: { min: 2, max: 6 }, m: { min: 1, max: 4 }, a: "b * m", x: "h + m", d1: "m", d2: "h + a", d3: "h - m", d4: "h + b" }, ["d3 > 0", "d4 != x", "d4 != d2"],
      T("Şekilde y = {a} / (x − {h}) eğrisi ve y = {b} doğrusu çizilmiştir. Eğri ile doğrunun kesiştiği noktanın apsisi kaçtır?",
        "The figure shows the curve y = {a} / (x − {h}) and the line y = {b}. What is the x-coordinate of the point where they meet?",
        "Die Abbildung zeigt die Kurve y = {a} / (x − {h}) und die Gerade y = {b}. Welche x-Koordinate hat ihr Schnittpunkt?"),
      S(["x ≠ {h} olmak üzere iki taraf (x − {h}) ile çarpılır: {a} = {b}(x − {h}).", "x − {h} = {a}/{b} = {m}.", "x = {x}."],
        ["With x ≠ {h}, multiply both sides by (x − {h}): {a} = {b}(x − {h}).", "x − {h} = {a}/{b} = {m}.", "x = {x}."],
        ["Mit x ≠ {h} multipliziert man mit (x − {h}): {a} = {b}(x − {h}).", "x − {h} = {a}/{b} = {m}.", "x = {x}."])),
    // Kurgular: paydada öteleme olan denklem, k/x artı sabit, iki ifadenin oranı, grafiğin geçtiği noktadan k, k/x fonksiyonunda verilen değerin girdisi
    scenarios: [
      {},
      K({ q: { min: 2, max: 9 }, e: { min: 1, max: 6 }, c: { min: 1, max: 9 }, a: "q * e", d: "c + e", x: "q", d1: "a / d", d2: "e", d3: "q + c", d4: "a - c" }, ["d1 % 1 != 0", "d4 > 0", "d2 != x", "d3 != d4"],
        T("{a} / x + {c} = {d} denkleminin kökü kaçtır (şekil)?",
          "What is the root of the equation {a} / x + {c} = {d} (figure)?",
          "Welche Lösung hat die Gleichung {a} / x + {c} = {d} (Abbildung)?"),
        S(["{a} / x = {d} − {c} = {e}.", "x = {a} / {e}.", "x = {x}."],
          ["{a} / x = {d} − {c} = {e}.", "x = {a} / {e}.", "x = {x}."],
          ["{a} / x = {d} − {c} = {e}.", "x = {a} / {e}.", "x = {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 8 }, x: "a + 2 * b", d1: "a + b", d2: "2 * a + b", d3: "a * b", d4: "2 * b" }, ["a != b", "d3 != x", "d3 != d1", "d3 != d2", "d4 != d1"],
        T("x ≠ {b} olmak üzere (x + {a}) / (x − {b}) = 2 denklemini sağlayan x kaçtır (şekil)?",
          "With x ≠ {b}, which x satisfies (x + {a}) / (x − {b}) = 2 (figure)?",
          "Für x ≠ {b}: Welches x erfüllt (x + {a}) / (x − {b}) = 2 (Abbildung)?"),
        S(["x ≠ {b} olmak üzere iki taraf (x − {b}) ile çarpılır: x + {a} = 2(x − {b}).", "x + {a} = 2x − {=2*b} ⇒ x = {a} + {=2*b}.", "x = {x}."],
          ["With x ≠ {b}, multiply both sides by (x − {b}): x + {a} = 2(x − {b}).", "x + {a} = 2x − {=2*b} ⇒ x = {a} + {=2*b}.", "x = {x}."],
          ["Mit x ≠ {b} multipliziert man mit (x − {b}): x + {a} = 2(x − {b}).", "x + {a} = 2x − {=2*b} ⇒ x = {a} + {=2*b}.", "x = {x}."])),
      K({ p: { min: 2, max: 8 }, q: { min: 2, max: 9 }, x: "p * q", d1: "p + q", d2: "q / p", d3: "p * q * 2", d4: "q - p" }, ["p != q", "d4 > 0", "d2 % 1 != 0"],
        T("f(x) = k / x fonksiyonunun grafiği ({p}, {q}) noktasından geçiyor (şekil). k kaçtır?",
          "The graph of f(x) = k / x passes through ({p}, {q}) (figure). What is k?",
          "Der Graph von f(x) = k / x geht durch ({p}, {q}) (Abbildung). Wie groß ist k?"),
        S(["f({p}) = {q} ⇒ k / {p} = {q}.", "k = {p} · {q}.", "k = {x}."],
          ["f({p}) = {q} ⇒ k / {p} = {q}.", "k = {p} · {q}.", "k = {x}."],
          ["f({p}) = {q} ⇒ k / {p} = {q}.", "k = {p} · {q}.", "k = {x}."])),
      K({ c: { min: 2, max: 9 }, t: { min: 2, max: 9 }, k: "c * t", x: "t", d1: "c", d2: "k * c", d3: "t + c", d4: "k - c" }, ["c != t", "d4 != d3"],
        T("f(x) = {k} / x fonksiyonu için f(t) = {c} olduğuna göre t kaçtır (şekil)?",
          "For f(x) = {k} / x, f(t) = {c}. What is t (figure)?",
          "Für f(x) = {k} / x gilt f(t) = {c}. Wie groß ist t (Abbildung)?"),
        S(["{k} / t = {c}.", "t = {k} / {c}.", "t = {x}."],
          ["{k} / t = {c}.", "t = {k} / {c}.", "t = {x}."],
          ["{k} / t = {c}.", "t = {k} / {c}.", "t = {x}."])),
    ],
  });
})();
