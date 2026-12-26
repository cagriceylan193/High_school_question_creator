// MATEMATİK · 10. sınıf: kök-katsayı ilişkisi, diskriminantla parametre, parabol modelleri (şekilli) (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kok-ayrac-parabol.js kökleri ikiye bölerek arar, en büyük ve
// en küçük değerleri tarayarak bulur.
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
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
    const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer; P(x, y) ekran noktası verir
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = 36, y0 = 24, w = 248, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    if (!o.eksensiz) s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 10, y0 - 8, "y", { size: 11 }));
    const egri = (fn, a, b, cls) => { const p = []; for (let i = 0; i <= 60; i++) { const x = a + ((b - a) * i) / 60; p.push([X(x), Y(fn(x))]); } return f.polyline(p, cls || "plot"); };
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  const nokta = (f, s, p) => s.add(f.circle(p[0], p[1], 4, "dot"));

  const SEKIL = {
    "mat-10-kok-katsayi": [
      (v, f) => {
        const s = f.svg(320, 200), ust = ((v.r2 - v.r1) * (v.r2 - v.r1)) / 4, h = v.a * ust, m = (v.r1 + v.r2) / 2, p = v.r2 - v.r1;
        const d = duzlem(f, s, Math.min(0, v.r1) - 1, Math.max(0, v.r2) + 1, -h * 1.1, h * 0.7);
        s.add(d.egri((x) => v.a * (x - v.r1) * (x - v.r2), v.r1 - p * 0.12, v.r2 + p * 0.12));
        [v.r1, v.r2].forEach((r, i) => { nokta(f, s, d.P(r, 0)); s.add(et(f, d.X(r) + (i ? 10 : -10), d.Y(0) - 12, eksi(r), { a: i ? "start" : "end" })); });
        s.add(et(f, 312, 188, "y = " + v.a + "x² + bx + c", { a: "end" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 190), k = Math.min(200 / v.u, 110 / v.w), w = v.u * k, h = v.w * k, x = 160 - w / 2, y = 24;
        s.add(f.rect(x, y, w, h, "liq"), f.rect(x, y, w, h, "ln"), f.line(x, y + h, x + w, y, "dash"), et(f, x + w / 2, y + h + 16, "x₁"), et(f, x - 10, y + h / 2, "x₂", { a: "end" }), et(f, x + w / 2 - 8, y + h / 2 - 9, "d = ?", { a: "end" }));
        s.add(et(f, 160, 174, "x² − " + v.S + "x + " + v.P + " = 0", { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 130), X = (t) => 30 + (t / v.T) * 260;
        s.add(f.arrow(18, 70, 306, 70, "ln"));
        [0, v.r].forEach((t) => s.add(f.line(X(t), 63, X(t), 77, "ln")));
        nokta(f, s, [X(v.r), 70]);
        s.add(et(f, X(0), 94, "0", { size: 11 }), et(f, X(v.r), 94, String(v.r)), et(f, X(v.r), 46, L(f, "bir kök", "one root", "eine Lösung")), f.circle(268, 70, 9, "dash"), et(f, 268, 46, "?"), et(f, 160, 116, v.a + "x² − " + v.B + "x + m = 0", { size: 13 }));
        return s;
      },
      (v, f) => {
        // kareler ölçekli: kenarlar köklerin kendisi
        const s = f.svg(320, 190), k = Math.min(210 / (v.r1 + v.r2 + 0.2 * v.r2), 108 / v.r2), a = v.r1 * k, b = v.r2 * k, x = 160 - (a + b + 14) / 2, taban = 26 + Math.max(a, b);
        [[x, a, "x₁"], [x + a + 14, b, "x₂"]].forEach(([px, w, t]) => s.add(f.rect(px, taban - w, w, w, "liq2"), f.rect(px, taban - w, w, w, "ln"), et(f, px + w / 2, taban + 14, t)));
        s.add(et(f, 160, taban + 36, L(f, "alanlar toplamı " + v.T, "total area " + v.T, "Flächensumme " + v.T)), et(f, 160, 14, "x² − mx + " + v.P + " = 0", { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 222), r1 = (-v.b - v.dd) / 2, r2 = (-v.b + v.dd) / 2, h = (v.dd * v.dd) / 4, d = duzlem(f, s, Math.min(0, r1) - 1.5, Math.max(0, r2) + 1.5, -h * 1.15, h * 0.75, { h: 140 });
        s.add(d.egri((x) => (x - r1) * (x - r2), r1 - v.dd * 0.14, r2 + v.dd * 0.14), f.dimH(d.X(r1), d.X(r2), 184, String(v.dd)), f.line(d.X(r1), d.Y(0), d.X(r1), 184, "dash"), f.line(d.X(r2), d.Y(0), d.X(r2), 184, "dash"));
        nokta(f, s, d.P(r1, 0)); nokta(f, s, d.P(r2, 0));
        s.add(et(f, 160, 212, "y = x² " + (v.b < 0 ? "− " + -v.b : "+ " + v.b) + "x + c"));
        return s;
      },
    ],
    "mat-10-ayrac-parametre": [
      (v, f) => {
        const s = f.svg(320, 214), d = duzlem(f, s, -1, v.k + 4, -v.k * 0.6, v.k * v.k * 0.6 + 2);
        const w = Math.sqrt(v.k * v.k * 0.6 + 1);
        s.add(d.egri((x) => (x - v.k) * (x - v.k), Math.max(-1, v.k - w), Math.min(v.k + 4, v.k + w)));
        nokta(f, s, d.P(v.k, 0));
        s.add(et(f, d.X(v.k), d.Y(0) + 15, L(f, "teğet", "touches", "berührt")), et(f, 312, 204, "y = x² − 2kx + " + (v.p === 1 ? "" : v.p) + "k + " + v.c, { a: "end" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 212), t = v.b / 2, d = duzlem(f, s, Math.min(t - 6, -1), t + 6, -12, 18, { h: 140 });
        [-8, -2, 4].forEach((dy, i) => s.add(d.egri((x) => (x - t) * (x - t) + dy, t - Math.sqrt(16 - dy), t + Math.sqrt(16 - dy), i === 1 ? "plot" : "dash")));
        s.add(f.arrow(d.X(t) + 58, d.Y(-6), d.X(t) + 58, d.Y(10), "ln"), et(f, d.X(t) + 66, d.Y(2), L(f, "m artar", "m grows", "m wächst"), { a: "start", size: 11 }));
        s.add(et(f, 160, 200, "x² − " + v.b + "x + m + " + v.d + " = 0", { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 214), x0 = (v.t - v.p) / 2, y0 = x0 * x0 + v.p * x0 + v.q, fn = (x) => x * x + v.p * x + v.q, lin = (x) => y0 + v.t * (x - x0);
        const a = x0 - 3.2, b = x0 + 3.2, ys = [fn(a), fn(b), lin(a), lin(b), y0, fn(-v.p / 2 > a && -v.p / 2 < b ? -v.p / 2 : a)];
        const d = duzlem(f, s, x0 - 4, x0 + 4, Math.min(...ys) - 1, Math.max(...ys) + 1, { eksensiz: true, h: 150 });
        s.add(d.egri(fn, a, b), d.egri(lin, a, b, "ln thick"));
        nokta(f, s, d.P(x0, y0));
        s.add(et(f, d.X(x0) + 10, d.Y(y0) + 13, "T", { a: "start" }), et(f, 8, 16, "y = x² " + (v.p < 0 ? "− " : "+ ") + (Math.abs(v.p) === 1 ? "" : Math.abs(v.p)) + "x + " + v.q, { a: "start" }), et(f, 312, 200, "y = " + v.t + "x + m", { a: "end" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.line(40, 40, 280, 40, "ln thick"));
        for (let x = 46; x < 280; x += 16) s.add(f.line(x, 40, x + 8, 32, "thin"));
        s.add(f.rect(90, 40, 140, 76, "liq"), f.line(90, 40, 90, 116, "dash"), f.line(90, 116, 230, 116, "dash"), f.line(230, 116, 230, 40, "dash"));
        s.add(et(f, 160, 20, L(f, "duvar", "wall", "Mauer")), et(f, 80, 80, "x", { a: "end" }), et(f, 240, 80, "x", { a: "start" }), et(f, 160, 80, L(f, "alan A m²", "area A m²", "Fläche A m²")), et(f, 160, 140, L(f, "ip uzunluğu " + v.Lr + " m", "rope length " + v.Lr + " m", "Seillänge " + v.Lr + " m"), { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 196), d = duzlem(f, s, -4, 6, -3, 14);
        s.add(d.egri((x) => (x - 1.2) * (x - 1.2) + 3, 1.2 - 3.2, 1.2 + 3.2));
        s.add(et(f, 312, 188, "y = x² + mx + " + v.c, { a: "end" }));
        return s;
      },
    ],
    "mat-10-parabol-iki-adim": [
      (v, f) => {
        const s = f.svg(320, 214), k = Math.min(270 / (2 * v.w), 140 / v.H), y0 = 160, X = (x) => 160 + x * k, Y = (y) => y0 - y * k, p = [];
        for (let i = 0; i <= 60; i++) { const x = -v.w + (2 * v.w * i) / 60; p.push([X(x), Y(v.H * (1 - (x * x) / (v.w * v.w)))]); }
        s.add(f.polyline(p, "ln thick"), f.line(18, y0, 302, y0, "ln thick"), f.rect(X(-v.t), Y(v.H * 0.4), 2 * v.t * k, v.H * 0.4 * k, "liq2"), f.rect(X(-v.t), Y(v.H * 0.4), 2 * v.t * k, v.H * 0.4 * k, "dash"));
        s.add(f.line(X(v.t), Y(v.H * 0.2), 268, 58, "thin"), et(f, 268, 48, L(f, "kamyon", "truck", "Lkw")), f.dimH(X(-v.t), X(v.t), y0 + 20, f.n(2 * v.t) + " m"), f.dimH(X(-v.w), X(v.w), y0 + 46, f.n(2 * v.w) + " m"), f.line(160, Y(v.H), 160, Y(v.H * 0.4) - 2, "dash"), et(f, 166, Y(v.H * 0.72), f.n(v.H) + " m", { a: "start" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 214), kx = 112 / v.d, ky = 112 / v.H, y0 = 150, X = (x) => 160 + x * kx, Y = (y) => y0 - y * ky, h = (x) => v.h0 + (v.H - v.h0) * (x / v.d) * (x / v.d), p = [];
        for (let i = 0; i <= 60; i++) { const x = -v.d + (2 * v.d * i) / 60; p.push([X(x), Y(h(x))]); }
        s.add(f.line(14, y0, 306, y0, "ln thick"), f.polyline(p, "ln"), f.line(X(-v.d), y0, X(-v.d), Y(v.H) - 6, "ln thick"), f.line(X(v.d), y0, X(v.d), Y(v.H) - 6, "ln thick"));
        const sx = -v.d + v.u;
        s.add(f.line(X(sx), y0, X(sx), Y(h(sx)), "ln thick"), f.line(160, y0, 160, Y(v.h0), "dash"), et(f, X(sx) + 6, (y0 + Y(h(sx))) / 2, "?", { a: "start", size: 14 }), et(f, 166, y0 - 10, v.h0 + " m", { a: "start", size: 11 }), et(f, X(v.d) + 6, Y(v.H / 2), v.H + " m", { a: "start" }));
        s.add(f.dimH(X(-v.d), X(sx), 176, v.u + " m"), f.dimH(X(-v.d), X(v.d), 204, 2 * v.d + " m"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 232), m = (v.r1 + v.r2) / 2, h = ((v.r2 - v.r1) * (v.r2 - v.r1)) / 4, d = duzlem(f, s, Math.min(0, v.r1) - 1, v.r2 + 1, Math.min(0, -v.r1 * v.r2) - 1, h * 1.12, { h: 156 }), g = v.r2 - v.r1;
        s.add(f.poly([d.P(v.r1, 0), d.P(v.r2, 0), d.P(m, h)], "liq2"), d.egri((x) => -(x - v.r1) * (x - v.r2), v.r1 - g * 0.04, v.r2 + g * 0.04), f.line(d.X(v.r1), d.Y(0), d.X(m), d.Y(h), "ln"), f.line(d.X(v.r2), d.Y(0), d.X(m), d.Y(h), "ln"));
        [[v.r1, 0], [v.r2, 0], [m, h]].forEach((q) => nokta(f, s, d.P(q[0], q[1])));
        s.add(et(f, d.X(m) + 8, d.Y(h) - 8, "T", { a: "start" }), et(f, 312, 222, "y = −x² + " + v.B + "x " + (v.C < 0 ? "− " + -v.C : "+ " + v.C), { a: "end" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 196), R = v.q * v.p, top = (v.q * v.q * v.p) / 4, k = Math.min(270 / R, 120 / Math.max(top, v.wall)), y0 = 156, X = (x) => 24 + x * k, Y = (y) => y0 - y * k, p = [];
        for (let i = 0; i <= 60; i++) { const x = (R * i) / 60; p.push([X(x), Y(v.q * x - (x * x) / v.p)]); }
        s.add(f.line(10, y0, 310, y0, "ln thick"), f.polyline(p, "dash"), f.circle(X(0), y0, 5, "dot"), f.rect(X(v.s) - 3, Y(v.wall), 6, v.wall * k, "dot"));
        s.add(et(f, X(v.s) + 8, Y(v.wall / 2), v.wall + " m", { a: "start" }), f.dimH(X(0), X(v.s), y0 + 24, v.s + " m"), et(f, 312, 16, "y = " + (v.q === 1 ? "" : v.q) + "x − x²/" + v.p, { a: "end" }));
        return s;
      },
      (v, f) => {
        const b = v.m + 2 * v.u, s = f.svg(320, 232), top = (b * b) / 4, d = duzlem(f, s, -0.5, b + 0.5, -v.n - 1, top * 1.1, { h: 160 });
        const x = b * 0.3;
        s.add(d.egri((t) => -t * t + b * t, 0, b), d.egri((t) => v.m * t + v.n, 0, b * 0.85, "ln thick"), f.line(d.X(x), d.Y(-x * x + b * x), d.X(x), d.Y(v.m * x + v.n), "dash"));
        nokta(f, s, d.P(x, -x * x + b * x)); nokta(f, s, d.P(x, v.m * x + v.n));
        s.add(et(f, d.X(x) - 6, d.Y((-x * x + b * x + v.m * x + v.n) / 2), "d(x)", { a: "end" }), et(f, 8, 220, "y = −x² + " + b + "x", { a: "start" }), et(f, 312, 220, "y = " + (v.m === 1 ? "" : v.m) + "x + " + v.n, { a: "end" }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const birim = (tr, en, de) => ({ unit: { tr, en, de } });
  const M = birim("m", "m", "m");

  // ---------- 4) Kök-katsayı ilişkisi ----------
  add({
    id: "mat-10-kok-katsayi", topic: "mat-cebir", level: 2,
    ...K({ a: { min: 2, max: 4 }, r1: { min: 1, max: 6 }, r2: { min: 4, max: 10 }, B: "0 - a * (r1 + r2)", C: "a * r1 * r2", x: "C - B", d1: "C + B", d2: "r1 * r2 + r1 + r2", d3: "C", d4: "a * (r1 + r2)" }, ["r2 - r1 >= 3"],
      T("Şekilde y = {a}x² + bx + c parabolünün x eksenini kestiği noktalar gösterilmiştir. Buna göre c − b farkı kaçtır?",
        "The figure shows where the parabola y = {a}x² + bx + c crosses the x-axis. What is c − b?",
        "Die Abbildung zeigt, wo die Parabel y = {a}x² + bx + c die x-Achse schneidet. Wie groß ist c − b?"),
      S(["Kökler {r1} ve {r2}; kökler toplamı −b/{a} = {=r1+r2}, yani b = {B}.", "Kökler çarpımı c/{a} = {=r1*r2}, yani c = {C}.", "c − b = {C} − ({B}) = {x}."],
        ["The roots are {r1} and {r2}; their sum −b/{a} = {=r1+r2}, so b = {B}.", "Their product c/{a} = {=r1*r2}, so c = {C}.", "c − b = {C} − ({B}) = {x}."],
        ["Die Nullstellen sind {r1} und {r2}; ihre Summe −b/{a} = {=r1+r2}, also b = {B}.", "Ihr Produkt c/{a} = {=r1*r2}, also c = {C}.", "c − b = {C} − ({B}) = {x}."])),
    scenarios: [
      {},
      K({ i: { min: 1, max: 6 }, k: { min: 1, max: 5 }, u: "k * pick(i, 4, 12, 15, 24, 21, 40)", w: "k * pick(i, 3, 5, 8, 7, 20, 9)", S: "u + w", P: "u * w", x: "sqrt(S * S - 2 * P)", d1: "S", d2: "S * S - 2 * P", d3: "S * S - P", d4: "sqrt(S * S - P)" }, ["x == round(x)"],
        T("Kenar uzunlukları x² − {S}x + {P} = 0 denkleminin kökleri olan bir dikdörtgenin köşegen uzunluğu kaçtır?",
          "The side lengths of a rectangle are the roots of x² − {S}x + {P} = 0. How long is its diagonal?",
          "Die Seitenlängen eines Rechtecks sind die Lösungen von x² − {S}x + {P} = 0. Wie lang ist seine Diagonale?"),
        S(["x₁ + x₂ = {S} ve x₁ · x₂ = {P}.", "d² = x₁² + x₂² = {S}² − 2 · {P} = {=S*S-2*P}.", "d = {x}."],
          ["x₁ + x₂ = {S} and x₁ · x₂ = {P}.", "d² = x₁² + x₂² = {S}² − 2 · {P} = {=S*S-2*P}.", "d = {x}."],
          ["x₁ + x₂ = {S} und x₁ · x₂ = {P}.", "d² = x₁² + x₂² = {S}² − 2 · {P} = {=S*S-2*P}.", "d = {x}."])),
      K({ a: { min: 2, max: 5 }, r: { min: 1, max: 7 }, t: { min: 1, max: 9 }, B: "a * (r + t)", T: "r + t + 3", x: "a * r * t", d1: "r * t", d2: "t", d3: "a * r * (r + t)", d4: "a * (r + t) - r" }, ["t != r"],
        T("{a}x² − {B}x + m = 0 denkleminin köklerinden biri {r} olduğuna göre m kaçtır?",
          "One root of {a}x² − {B}x + m = 0 is {r}. What is m?",
          "Eine Lösung von {a}x² − {B}x + m = 0 ist {r}. Wie groß ist m?"),
        S(["Kökler toplamı {B} / {a} = {=r+t}, öteki kök {=r+t} − {r} = {t}.", "Kökler çarpımı m / {a} = {r} · {t}.", "m = {a} · {r} · {t} = {x}."],
          ["The sum of the roots is {B} / {a} = {=r+t}, so the other root is {=r+t} − {r} = {t}.", "The product of the roots is m / {a} = {r} · {t}.", "m = {a} · {r} · {t} = {x}."],
          ["Die Summe der Lösungen ist {B} / {a} = {=r+t}, die andere Lösung also {=r+t} − {r} = {t}.", "Das Produkt der Lösungen ist m / {a} = {r} · {t}.", "m = {a} · {r} · {t} = {x}."])),
      K({ r1: { min: 1, max: 8 }, r2: { min: 2, max: 12 }, P: "r1 * r2", T: "r1 * r1 + r2 * r2", x: "r1 + r2", d1: "sqrt(T)", d2: "T - 2 * P", d3: "T + 2 * P", d4: "T - P" }, ["r2 > r1"],
        T("x² − mx + {P} = 0 denkleminin pozitif kökleri x₁ ve x₂ olmak üzere, kenarları x₁ ve x₂ birim olan iki karenin alanları toplamı {T} birimkaredir. m kaçtır?",
          "x₁ and x₂ are the positive roots of x² − mx + {P} = 0, and two squares with sides x₁ and x₂ have total area {T}. What is m?",
          "x₁ und x₂ sind die positiven Lösungen von x² − mx + {P} = 0; zwei Quadrate mit den Seiten x₁ und x₂ haben zusammen den Flächeninhalt {T}. Wie groß ist m?"),
        S(["x₁ + x₂ = m ve x₁ · x₂ = {P}.", "x₁² + x₂² = m² − 2 · {P} = {T}, yani m² = {=T+2*P}.", "Kökler pozitif olduğundan m = {x}."],
          ["x₁ + x₂ = m and x₁ · x₂ = {P}.", "x₁² + x₂² = m² − 2 · {P} = {T}, so m² = {=T+2*P}.", "The roots are positive, so m = {x}."],
          ["x₁ + x₂ = m und x₁ · x₂ = {P}.", "x₁² + x₂² = m² − 2 · {P} = {T}, also m² = {=T+2*P}.", "Die Lösungen sind positiv, also m = {x}."])),
      K({ b: { min: -12, max: 12 }, dd: { min: 2, max: 12 }, x: "(b * b - dd * dd) / 4", d1: "b * b - dd * dd", d2: "(b * b + dd * dd) / 4", d3: "(abs(b) + dd) / 2", d4: "(b * b - dd * dd) / 2" }, ["b != 0", "(b + dd) % 2 == 0", "abs(b) > dd"],
        T("y = x² {if:b < 0|− {=0-b}|+ {b}}x + c parabolünün x eksenini kestiği noktalar arasındaki uzaklık {dd} birimdir. Buna göre c kaçtır?",
          "The distance between the x-intercepts of the parabola y = x² {if:b < 0|− {=0-b}|+ {b}}x + c is {dd} units. What is c?",
          "Die Nullstellen der Parabel y = x² {if:b < 0|− {=0-b}|+ {b}}x + c haben den Abstand {dd}. Wie groß ist c?"),
        S(["x₁ + x₂ = {=0-b} ve x₁ · x₂ = c.", "(x₁ − x₂)² = (x₁ + x₂)² − 4c, yani {dd}² = {=b*b} − 4c.", "c = ({=b*b} − {=dd*dd}) / 4 = {x}."],
          ["x₁ + x₂ = {=0-b} and x₁ · x₂ = c.", "(x₁ − x₂)² = (x₁ + x₂)² − 4c, so {dd}² = {=b*b} − 4c.", "c = ({=b*b} − {=dd*dd}) / 4 = {x}."],
          ["x₁ + x₂ = {=0-b} und x₁ · x₂ = c.", "(x₁ − x₂)² = (x₁ + x₂)² − 4c, also {dd}² = {=b*b} − 4c.", "c = ({=b*b} − {=dd*dd}) / 4 = {x}."])),
    ],
  });

  // ---------- 5) Diskriminantla parametre ----------
  add({
    id: "mat-10-ayrac-parametre", topic: "mat-cebir", level: 3,
    ...K({ k: { min: 3, max: 12 }, p: { min: 1, max: 6 }, c: "k * (k - p)", x: "k", d1: "k - p", d2: "p", d3: "2 * k", d4: "c" }, ["k > p"],
      T("y = x² − 2kx + {if:p == 1||{p}}k + {c} parabolü x eksenine teğettir. k pozitif olduğuna göre k kaçtır?",
        "The parabola y = x² − 2kx + {if:p == 1||{p}}k + {c} touches the x-axis. If k is positive, what is k?",
        "Die Parabel y = x² − 2kx + {if:p == 1||{p}}k + {c} berührt die x-Achse. k ist positiv. Wie groß ist k?"),
      S(["Teğet olma koşulu: Δ = 4k² − 4({if:p == 1||{p}}k + {c}) = 0.", "k² − {if:p == 1||{p}}k − {c} = 0, yani (k − {k})(k + {=k-p}) = 0.", "Pozitif kök k = {x}."],
        ["Tangency: Δ = 4k² − 4({if:p == 1||{p}}k + {c}) = 0.", "k² − {if:p == 1||{p}}k − {c} = 0, so (k − {k})(k + {=k-p}) = 0.", "The positive root is k = {x}."],
        ["Berührbedingung: Δ = 4k² − 4({if:p == 1||{p}}k + {c}) = 0.", "k² − {if:p == 1||{p}}k − {c} = 0, also (k − {k})(k + {=k-p}) = 0.", "Die positive Lösung ist k = {x}."])),
    scenarios: [
      {},
      K({ b: { min: 5, max: 15 }, d: { min: 1, max: 12 }, t: "b * b / 4 - d", x: "floor(t)", d1: "ceil(t)", d2: "floor(b * b / 4)", d3: "floor(b * b / 4) + d", d4: "floor(b * b / 2) - d" }, ["b % 2 == 1", "x > 0"],
        T("x² − {b}x + m + {d} = 0 denkleminin gerçek kökü olduğuna göre m tam sayısı en çok kaç olabilir?",
          "The equation x² − {b}x + m + {d} = 0 has real roots. What is the largest integer value of m?",
          "Die Gleichung x² − {b}x + m + {d} = 0 hat reelle Lösungen. Wie groß kann die ganze Zahl m höchstens sein?"),
        S(["Gerçek kök için Δ = {b}² − 4(m + {d}) ≥ 0.", "m ≤ {=b*b}/4 − {d} = {=b*b/4-d:2}.", "En büyük tam sayı m = {x}."],
          ["Real roots need Δ = {b}² − 4(m + {d}) ≥ 0.", "m ≤ {=b*b}/4 − {d} = {=b*b/4-d:2}.", "The largest integer is m = {x}."],
          ["Reelle Lösungen verlangen Δ = {b}² − 4(m + {d}) ≥ 0.", "m ≤ {=b*b}/4 − {d} = {=b*b/4-d:2}.", "Die größte ganze Zahl ist m = {x}."])),
      K({ p: { min: -4, max: 4 }, t: { min: 1, max: 6 }, q: { min: 3, max: 9 }, h: "(t - p) / 2", x: "h * h + p * h + q", m: "q - h * h", d1: "m", d2: "h", d3: "t * h + q", d4: "h * h + q" }, ["(t - p) % 2 == 0", "h != 0", "p != 0"],
        T("y = {t}x + m doğrusu, y = x² {if:p < 0|− |+ }{if:abs(p) == 1||{=abs(p)}}x + {q} parabolüne teğettir. Teğet noktasının ordinatı kaçtır?",
          "The line y = {t}x + m is tangent to the parabola y = x² {if:p < 0|− |+ }{if:abs(p) == 1||{=abs(p)}}x + {q}. What is the y-coordinate of the point of tangency?",
          "Die Gerade y = {t}x + m berührt die Parabel y = x² {if:p < 0|− |+ }{if:abs(p) == 1||{=abs(p)}}x + {q}. Welche y-Koordinate hat der Berührpunkt?"),
        S(["x² {if:p - t < 0|− |+ }{if:abs(p - t) == 1||{=abs(p-t)}}x + {q} − m = 0 denkleminin tek kökü olmalı: Δ = 0.", "Çift kök x = {=t-p} / 2 = {h}.", "Ordinat: {=h*h} {if:p*h < 0|−|+} {=abs(p*h)} + {q} = {x}."],
          ["x² {if:p - t < 0|− |+ }{if:abs(p - t) == 1||{=abs(p-t)}}x + {q} − m = 0 must have a double root: Δ = 0.", "The double root is x = {=t-p} / 2 = {h}.", "y-coordinate: {=h*h} {if:p*h < 0|−|+} {=abs(p*h)} + {q} = {x}."],
          ["x² {if:p - t < 0|− |+ }{if:abs(p - t) == 1||{=abs(p-t)}}x + {q} − m = 0 muss eine Doppellösung haben: Δ = 0.", "Die Doppellösung ist x = {=t-p} / 2 = {h}.", "y-Koordinate: {=h*h} {if:p*h < 0|−|+} {=abs(p*h)} + {q} = {x}."])),
      K({ Lr: { min: 11, max: 61 }, t: "Lr * Lr / 8", x: "floor(t)", d1: "floor(Lr * Lr / 16)", d2: "floor(Lr * Lr / 4)", d3: "ceil(t)", d4: "floor(Lr * Lr / 9)" }, ["Lr % 4 != 0"],
        T("{Lr} m uzunluğundaki bir iple, bir kenarı duvar olan dikdörtgen biçimli bir alan çevrilecektir (duvar tarafına ip gerilmez). Alanın metrekare cinsinden alabileceği en büyük tam sayı değer kaçtır?",
          "A rope {Lr} m long encloses a rectangular area with a wall as one side (no rope along the wall). What is the largest whole number of square metres the area can have?",
          "Mit einem {Lr} m langen Seil wird eine rechteckige Fläche abgesteckt, deren eine Seite eine Mauer ist (dort kein Seil). Welche größte ganze Zahl in m² kann der Flächeninhalt sein?"),
        S(["Duvara dik kenar x ise x({Lr} − 2x) = A, yani 2x² − {Lr}x + A = 0.", "x gerçek olmalı: Δ = {Lr}² − 8A ≥ 0, A ≤ {=Lr*Lr}/8 = {=Lr*Lr/8:2}.", "En büyük tam sayı A = {x}."],
          ["With the side x at right angles to the wall, x({Lr} − 2x) = A, so 2x² − {Lr}x + A = 0.", "x must be real: Δ = {Lr}² − 8A ≥ 0, so A ≤ {=Lr*Lr}/8 = {=Lr*Lr/8:2}.", "The largest integer is A = {x}."],
          ["Mit der Seite x senkrecht zur Mauer gilt x({Lr} − 2x) = A, also 2x² − {Lr}x + A = 0.", "x muss reell sein: Δ = {Lr}² − 8A ≥ 0, also A ≤ {=Lr*Lr}/8 = {=Lr*Lr/8:2}.", "Die größte ganze Zahl ist A = {x}."]), birim("m²", "m²", "m²")),
      K({ c: { min: 3, max: 60 }, n: "floor(sqrt(4 * c - 1))", x: "2 * n + 1", d1: "n", d2: "2 * n", d3: "n + 1", d4: "4 * c - 1" }, [],
        T("y = x² + mx + {c} parabolü x eksenini hiç kesmiyor. Buna göre m kaç farklı tam sayı değeri alabilir?",
          "The parabola y = x² + mx + {c} does not meet the x-axis. How many different integer values can m take?",
          "Die Parabel y = x² + mx + {c} schneidet die x-Achse nicht. Wie viele verschiedene ganze Werte kann m annehmen?"),
        S(["Kesişmemesi için Δ = m² − 4 · {c} &lt; 0, yani m² &lt; {=4*c}.", "|m| ≤ {n} olan tam sayılar uygundur.", "−{n}, …, 0, …, {n}: toplam {x} değer."],
          ["No intersection needs Δ = m² − 4 · {c} &lt; 0, so m² &lt; {=4*c}.", "The integers with |m| ≤ {n} qualify.", "−{n}, …, 0, …, {n}: {x} values in all."],
          ["Kein Schnittpunkt verlangt Δ = m² − 4 · {c} &lt; 0, also m² &lt; {=4*c}.", "Passend sind die ganzen Zahlen mit |m| ≤ {n}.", "−{n}, …, 0, …, {n}: insgesamt {x} Werte."])),
    ],
  });

  // ---------- 6) Parabol modelleri ----------
  const D2 = { decimals: 2 };
  add({
    id: "mat-10-parabol-iki-adim", topic: "mat-fonksiyon", level: 3,
    ...K({ w: { values: [4, 5, 8, 10] }, H: { values: [4, 5, 6, 8] }, t: { values: [1, 1.5, 2, 2.5, 3, 4] }, u: "H * t * t / (w * w)", x: "H - u", d1: "u", d2: "H * (1 - t / w)", d3: "H - H * 4 * t * t / (w * w)", d4: "H - H * t / (2 * w)" }, ["t < w", "2 * t < w", "abs(100 * x - round(100 * x)) < 0.000001", "x >= 2.5"],
      T("Yerden en yüksek noktası {H} m, yerdeki genişliği {=2*w} m olan parabol biçimli bir tünelin ortasından {=2*t} m genişliğinde bir kamyon geçecektir. Kamyonun tünele değmemesi için yüksekliği hangi değerden küçük olmalıdır (m)?",
        "A truck {=2*t} m wide drives through the middle of a parabolic tunnel that is {=2*w} m wide at ground level and {H} m high at its highest point. Below which height must the truck be so that it does not touch the tunnel (m)?",
        "Ein {=2*t} m breiter Lkw fährt mittig durch einen parabelförmigen Tunnel, der am Boden {=2*w} m breit und an der höchsten Stelle {H} m hoch ist. Unter welcher Höhe muss der Lkw bleiben, damit er den Tunnel nicht berührt (m)?"),
      S(["Tepe noktası ortada: y = {H} − ({H}/{=w*w})x².", "Kamyonun kenarı ortadan {t} m uzakta.", "y = {H} − {H} · {t}² / {=w*w} = {x} m."],
        ["The vertex is in the middle: y = {H} − ({H}/{=w*w})x².", "The side of the truck is {t} m from the middle.", "y = {H} − {H} · {t}² / {=w*w} = {x} m."],
        ["Der Scheitel liegt in der Mitte: y = {H} − ({H}/{=w*w})x².", "Die Seitenwand des Lkw ist {t} m von der Mitte entfernt.", "y = {H} − {H} · {t}² / {=w*w} = {x} m."]), { ...M, ...D2 }),
    scenarios: [
      {},
      K({ d: { values: [20, 30, 40, 50] }, H: { values: [18, 22, 27, 30, 34, 38, 43] }, h0: { values: [2, 3, 4] }, u: { values: [5, 8, 10, 12, 15] }, r: "(d - u) / d", x: "h0 + (H - h0) * r * r", d1: "(H - h0) * r * r", d2: "h0 + (H - h0) * r", d3: "h0 + (H - h0) * (u / d) * (u / d)", d4: "H * r * r" }, ["u < d", "abs(100 * x - round(100 * x)) < 0.000001"],
        T("Bir asma köprüde iki kule arasındaki uzaklık {=2*d} m'dir. Ana halat parabol biçimindedir: kulelerde yol tabliyesinden {H} m, tam ortada {h0} m yüksektedir. Bir kuleden {u} m uzaktaki düşey askı halatının boyu kaç m'dir?",
          "The towers of a suspension bridge are {=2*d} m apart. The main cable is a parabola: {H} m above the deck at the towers and {h0} m above it in the middle. How long is the vertical hanger {u} m from a tower (m)?",
          "Die Pylone einer Hängebrücke stehen {=2*d} m auseinander. Das Tragseil ist eine Parabel: an den Pylonen {H} m, in der Mitte {h0} m über der Fahrbahn. Wie lang ist der senkrechte Hänger {u} m von einem Pylon (m)?"),
        S(["Orta noktaya göre y = {h0} + k·x²; kulede x = {d}: k = {=H-h0} / {=d*d}.", "Askı halatı ortadan {d} − {u} = {=d-u} m uzakta.", "y = {h0} + {=H-h0} · ({=d-u}/{d})² = {x} m."],
          ["About the middle y = {h0} + k·x²; at a tower x = {d}: k = {=H-h0} / {=d*d}.", "The hanger is {d} − {u} = {=d-u} m from the middle.", "y = {h0} + {=H-h0} · ({=d-u}/{d})² = {x} m."],
          ["Von der Mitte aus y = {h0} + k·x²; am Pylon x = {d}: k = {=H-h0} / {=d*d}.", "Der Hänger ist {d} − {u} = {=d-u} m von der Mitte entfernt.", "y = {h0} + {=H-h0} · ({=d-u}/{d})² = {x} m."]), { ...M, ...D2 }),
      K({ r1: { min: -7, max: 6 }, g: { values: [4, 6, 8, 10, 12] }, r2: "r1 + g", B: "r1 + r2", C: "0 - r1 * r2", h: "g * g / 4", x: "g * h / 2", d1: "g * h", d2: "abs(C) * g / 2", d3: "abs(r1 + r2) * h / 2", d4: "h" }, ["r1 != 0", "r2 > 0", "B > 0", "C != 0"],
        T("y = −x² + {B}x {if:C < 0|− {=0-C}|+ {C}} parabolünün x eksenini kestiği noktalar ile tepe noktası T köşe kabul edilerek bir üçgen çiziliyor. Bu üçgenin alanı kaç birimkaredir?",
          "A triangle has as vertices the x-intercepts of y = −x² + {B}x {if:C < 0|− {=0-C}|+ {C}} and its vertex T. What is its area?",
          "Ein Dreieck hat als Ecken die Nullstellen von y = −x² + {B}x {if:C < 0|− {=0-C}|+ {C}} und den Scheitel T. Wie groß ist sein Flächeninhalt?"),
        S(["Kökler {r1} ve {r2}: taban {=r2-r1}.", "Tepe noktasının apsisi {=(r1+r2)/2}, yüksekliği {h}.", "Alan = {=r2-r1} · {h} / 2 = {x}."],
          ["The roots are {r1} and {r2}: base {=r2-r1}.", "The vertex has x = {=(r1+r2)/2} and height {h}.", "Area = {=r2-r1} · {h} / 2 = {x}."],
          ["Nullstellen {r1} und {r2}: Grundseite {=r2-r1}.", "Der Scheitel hat x = {=(r1+r2)/2} und die Höhe {h}.", "Fläche = {=r2-r1} · {h} / 2 = {x}."])),
      K({ p: { values: [5, 8, 10, 20, 25] }, q: { values: [1, 2] }, s: { values: [2, 4, 5, 8, 10, 12, 15, 20] }, wall: { values: [1, 2, 3] }, hs: "q * s - s * s / p", x: "hs - wall", d1: "hs", d2: "hs + wall", d3: "q * s - s / p - wall", d4: "q * s - wall" }, ["s < q * p", "abs(100 * x - round(100 * x)) < 0.000001", "x >= 0.2", "x <= 8", "hs <= 20"],
        T("Zeminden vurulan bir topun izlediği yol, yataydaki uzaklık x (m) olmak üzere y = {if:q == 1||{q}}x − x²/{p} parabolüdür. Vuruş noktasından {s} m uzakta {wall} m yüksekliğinde bir duvar vardır. Top duvarın üstünden kaç m farkla geçer?",
          "A ball kicked from the ground follows the parabola y = {if:q == 1||{q}}x − x²/{p}, where x is the horizontal distance in metres. A wall {wall} m high stands {s} m from the kick. By how many metres does the ball clear the wall?",
          "Ein vom Boden getretener Ball folgt der Parabel y = {if:q == 1||{q}}x − x²/{p}, x ist die waagerechte Entfernung in Metern. {s} m vom Abschuss steht eine {wall} m hohe Mauer. Um wie viele Meter fliegt der Ball über die Mauer?"),
        S(["Duvarın üstünde topun yüksekliği: {q} · {s} − {s}²/{p} = {=q*s-s*s/p:2} m.", "Duvar {wall} m yüksekliğindedir.", "Fark {=q*s-s*s/p:2} − {wall} = {x} m."],
          ["Height of the ball at the wall: {q} · {s} − {s}²/{p} = {=q*s-s*s/p:2} m.", "The wall is {wall} m high.", "Clearance {=q*s-s*s/p:2} − {wall} = {x} m."],
          ["Höhe des Balls an der Mauer: {q} · {s} − {s}²/{p} = {=q*s-s*s/p:2} m.", "Die Mauer ist {wall} m hoch.", "Abstand {=q*s-s*s/p:2} − {wall} = {x} m."]), { ...M, ...D2 }),
      K({ u: { min: 2, max: 7 }, m: { min: 1, max: 4 }, n: { min: 1, max: 12 }, b: "m + 2 * u", x: "u * u - n", d1: "u * u", d2: "u * u + n", d3: "b * b / 4 - n", d4: "u - n" }, ["n < u * u"],
        T("y = −x² + {b}x parabolü ile y = {if:m == 1||{m}}x + {n} doğrusu veriliyor. Parabol doğrunun üstünde kaldığı aralıkta, aynı x için iki y değeri arasındaki fark en çok kaç olur?",
          "Given the parabola y = −x² + {b}x and the line y = {if:m == 1||{m}}x + {n}. Where the parabola lies above the line, what is the greatest difference between the two y-values for the same x?",
          "Gegeben sind die Parabel y = −x² + {b}x und die Gerade y = {if:m == 1||{m}}x + {n}. Wo die Parabel über der Geraden liegt: Wie groß ist der Unterschied der y-Werte bei gleichem x höchstens?"),
        S(["Fark: d(x) = −x² + ({b} − {m})x − {n} = −x² + {=2*u}x − {n}.", "d en büyük değerini x = {u} noktasında alır.", "d({u}) = {=u*u} − {n} = {x}."],
          ["Difference: d(x) = −x² + ({b} − {m})x − {n} = −x² + {=2*u}x − {n}.", "d is greatest at x = {u}.", "d({u}) = {=u*u} − {n} = {x}."],
          ["Differenz: d(x) = −x² + ({b} − {m})x − {n} = −x² + {=2*u}x − {n}.", "d ist bei x = {u} am größten.", "d({u}) = {=u*u} − {n} = {x}."])),
    ],
  });
})();
