// MATEMATİK · 10. sınıf (Maarif MAT.10.4 nicelikler ve değişimler: fonksiyon koşulu, görüntü kümesi;
// karesel fonksiyon f(x) = x² ve dönüşümleri; doğrusal fonksiyonla modellenen durumlar ve doğrusal fonksiyonun tersi),
// kolay düzey: ok şemasıyla verilen fonksiyonlar; ötelenmiş parabolde tepe, simetri ve değer; tablo ve
// tablo ve grafikle verilen doğrusal fonksiyonun tersi (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-fonksiyon-kolay-uc.js tanım kümesini eleman eleman dolaşır,
// parabolü tam sayı noktalarda tarar ve doğrusal modelleri adım adım ilerletir.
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
  // ok şeması: A kümesinin elemanlarından B kümesinin elemanlarına oklar; ok: [i, j] çiftleri
  const sema = (f, A, B, ok, o) => {
    const n = Math.max(A.length, B.length), H = 50 + 30 * n, s = f.svg(310, H + (o && o.not ? 22 : 0)), yA = (i) => 40 + (i + 0.5) * ((H - 50) / A.length), yB = (j) => 40 + (j + 0.5) * ((H - 50) / B.length);
    s.add(f.rect(40, 34, 70, H - 38, "liq"), f.rect(40, 34, 70, H - 38, "thin"), f.rect(200, 34, 70, H - 38, "liq2"), f.rect(200, 34, 70, H - 38, "thin"), f.text(75, 24, (o && o.adA) || "A", { size: 12, cls: "b" }), f.text(235, 24, (o && o.adB) || "B", { size: 12, cls: "b" }));
    A.forEach((a, i) => s.add(f.dot(96, yA(i), 2.6), f.text(80, yA(i) + 4, a, { size: 12 })));
    B.forEach((b, j) => s.add(f.dot(214, yB(j), 2.6), f.text(232, yB(j) + 4, b, { size: 12, a: "start" })));
    ok.forEach(([i, j]) => s.add(f.arrow(100, yA(i), 209, yB(j), "acc", 6)));
    if (o && o.ad) s.add(f.text(155, 24, o.ad, { size: 12 }));
    if (o && o.not) s.add(f.text(155, H + 12, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const doguMx = (m, c) => (x) => m * x + c;

  const SEKIL = {
    "mat-10-fonksiyon-sema-kolay": [
      (v, f) => { const A = Array.from({ length: v.n }, (_, i) => i + 1), g = doguMx(v.m, v.c), B = A.map(g).concat([v.n * v.m + v.c + v.m + 1]); return sema(f, A.map(String), B.map(String), A.map((_, i) => [i, i]), { ad: "f(x) = " + v.m + "x + " + v.c }); },
      (v, f) => { const A = [v.p, v.q, v.r], B = [v.m * v.p + v.c, v.m * v.q + v.c, "?"]; return sema(f, A.map(String), B.map(String), [[0, 0], [1, 1], [2, 2]], { not: L(f, "f doğrusal bir fonksiyon", "f is a linear function", "f ist eine lineare Funktion") }); },
      (v, f) => { const A = [-2, -1, 0, 1, 2], im = [4 + v.c, 1 + v.c, v.c]; return sema(f, A.map((a) => f.n(a)), im.map(String), [[0, 0], [1, 1], [2, 2], [3, 1], [4, 0]], { ad: "f(x) = x² + " + v.c }); },
      (v, f) => kutu(f, ["f: A → ℝ,  f(x) = " + v.m + "x + " + v.c, "A: 1, 2, 3, …, 9", "f(x) = " + v.yv]),
      (v, f) => { const A = Array.from({ length: v.n }, (_, i) => i + 1), g = doguMx(v.m, v.c); return sema(f, A.map(String), A.map(g).map(String), A.map((_, i) => [i, i]), { ad: "f(x) = " + v.m + "x + " + v.c }); },
    ],
    "mat-10-karesel-oteleme-kolay": [
      (v, f) => grafik(f, [[(x) => (x - v.h) ** 2 + v.k, v.h - 3.2, v.h + 3.2]], { x: [-1, v.h + 4], y: [-1, v.k + 10], not: "y = (x − " + v.h + ")² + " + v.k }),
      (v, f) => grafik(f, [[(x) => v.a * x * x + v.k, -v.p - 0.8, v.p + 0.8]], { x: [-v.p - 1.5, v.p + 1.5], y: [-1, v.a * (v.p + 0.8) ** 2 + v.k + 1], nokta: [[v.p, v.q, "(" + v.p + ", " + v.q + ")"]], not: "y = ax² + " + v.k }),
      (v, f) => grafik(f, [[(x) => (x - v.h) ** 2 + v.k, v.h, v.h + v.t + 0.7]], { x: [-1, v.h + v.t + 2], y: [-1, v.yv + 3], yatay: [[v.yv, "y = " + v.yv]], nokta: [[v.h, v.k, ""]], not: "f(x) = (x − " + v.h + ")² + " + v.k + ",  x ≥ " + v.h }),
      (v, f) => grafik(f, [[(x) => (x - v.h) ** 2 + v.k, -0.4, 2 * v.h + 0.4]], { x: [-1, 2 * v.h + 1], y: [-1, v.h * v.h + v.k + 3], nokta: [[0, v.h * v.h + v.k, ""]], not: "y = (x − " + v.h + ")² + " + v.k }),
      (v, f) => grafik(f, [[(x) => (x - v.h) ** 2 + v.k, v.h - v.s - 0.6, v.h + v.s + 0.6]], { x: [Math.min(-1, v.h - v.s - 1), v.h + v.s + 2], y: [-1, v.m + 3], yatay: [[v.m, "y = " + v.m]], not: "y = (x − " + v.h + ")² + " + v.k }),
    ],
    "mat-10-dogrusal-ters-kolay": [
      (v, f) => kutu(f, ["f(x) = " + v.a + "x + " + v.b, "f⁻¹(" + v.y1 + ") + f⁻¹(" + v.y2 + ") = ?"]),
      (v, f) => tablo(f, [[L(f, "ağırlık (kg)", "weight (kg)", "Gewicht (kg)"), "1", "2", "3", "4"], [L(f, "ücret (TL)", "price (TL)", "Preis (TL)"), String(v.c + v.p), String(v.c + 2 * v.p), String(v.c + 3 * v.p), String(v.c + 4 * v.p)]]),
      (v, f) => grafik(f, [[(x) => v.m * x + v.c, -1, v.xs + 1.5]], { x: [-2, v.xs + 2], y: [-2, v.m * (v.xs + 1.5) + v.c + 2], tik: true, nokta: [[0, v.c, "(0, " + v.c + ")"], [1, v.m + v.c, "(1, " + (v.m + v.c) + ")"]] }),
      (v, f) => kutu(f, ["f(x) = " + v.a + "x + b", "f⁻¹(" + v.pv + ") = " + v.q]),
      (v, f) => grafik(f, [[(x) => v.a1 + v.b1 * x, 0, v.x + 3], [(x) => v.a2 + v.b2 * x, 0, v.x + 3]], { x: [-1, v.x + 4], y: [-5, v.a1 + v.b1 * (v.x + 3) + 5], nokta: [[v.x + 3, v.a1 + v.b1 * (v.x + 3), "A"], [v.x + 3, v.a2 + v.b2 * (v.x + 3), "B"]], not: L(f, "A: " + v.a1 + " + " + v.b1 + "x,   B: " + v.a2 + " + " + v.b2 + "x", "A: " + v.a1 + " + " + v.b1 + "x,   B: " + v.a2 + " + " + v.b2 + "x", "A: " + v.a1 + " + " + v.b1 + "x,   B: " + v.a2 + " + " + v.b2 + "x") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Ok şemasıyla verilen fonksiyonlar ----------
  add({
    id: "mat-10-fonksiyon-sema-kolay", topic: "mat-fonksiyon", level: 1,
    ...K({ n: { min: 3, max: 5 }, m: { min: 1, max: 4 }, c: { min: 1, max: 9 }, x: "m * n * (n + 1) / 2 + c * n", d1: "m * n * (n + 1) / 2", d2: "x + m * (n + 1) + c + 1", d3: "m * n + c", d4: "x - c" }, [],
      T("Şekildeki ok şemasında f: A → B fonksiyonu verilmiştir. f fonksiyonunun görüntü kümesinin elemanları toplamı kaçtır?",
        "The arrow diagram in the figure shows a function f: A → B. What is the sum of the elements of the image of f?",
        "Das Pfeildiagramm der Abbildung zeigt eine Funktion f: A → B. Wie groß ist die Summe der Elemente der Bildmenge von f?"),
      S(["Görüntüler f(1) = {=m+c}, …, f({n}) = {=m*n+c} değerleridir.", "B kümesindeki {=m*(n+1)+c+1} elemanına ok gelmez; bu eleman görüntü kümesinde değildir.", "Görüntülerin toplamı {x}."],
        ["The images are f(1) = {=m+c}, …, f({n}) = {=m*n+c}.", "No arrow reaches {=m*(n+1)+c+1} in B, so it is not in the image.", "The images add up to {x}."],
        ["Die Bilder sind f(1) = {=m+c}, …, f({n}) = {=m*n+c}.", "Zum Element {=m*(n+1)+c+1} von B führt kein Pfeil; es gehört nicht zur Bildmenge.", "Die Summe der Bilder ist {x}."])),
    // Kurgular: görüntü kümesinin toplamı, doğrusal fonksiyonda eksik ok, tekrarlı görüntüler, verilen görüntünün ön görüntüsü, eşikten büyük görüntüler
    scenarios: [
      {},
      K({ p: { min: 1, max: 3 }, s: { min: 1, max: 3 }, u: { min: 1, max: 4 }, q: "p + s", r: "q + u", m: { min: 2, max: 5 }, c: { min: 1, max: 9 }, x: "m * r + c", d1: "x + m", d2: "x - m", d3: "m * q + c + u", d4: "m * q + c + m * s" }, ["u != s", "d3 != d2", "d4 != d1", "d4 != d2"],
        T("Şekilde doğrusal bir f fonksiyonunun ok şeması verilmiştir; f({r}) değeri şemada soru işaretiyle gösterilmiştir. f({r}) kaçtır?",
          "The figure shows the arrow diagram of a linear function f; the value f({r}) is marked with a question mark. What is f({r})?",
          "Die Abbildung zeigt das Pfeildiagramm einer linearen Funktion f; der Wert f({r}) ist mit einem Fragezeichen markiert. Wie groß ist f({r})?"),
        S(["f({q}) − f({p}) = {=m*(q-p)} ve {q} − {p} = {s}; x her 1 arttığında f(x) {m} artar.", "{r} sayısı {q} sayısından {u} fazladır.", "f({r}) = {=m*q+c} + {m} · {u} = {x}."],
          ["f({q}) − f({p}) = {=m*(q-p)} and {q} − {p} = {s}; each step of 1 in x adds {m} to f(x).", "{r} is {u} more than {q}.", "f({r}) = {=m*q+c} + {m} · {u} = {x}."],
          ["f({q}) − f({p}) = {=m*(q-p)} und {q} − {p} = {s}; pro Schritt 1 in x wächst f(x) um {m}.", "{r} ist um {u} größer als {q}.", "f({r}) = {=m*q+c} + {m} · {u} = {x}."])),
      K({ c: { min: 1, max: 12 }, x: "3 * c + 5", d1: "5 * c + 10", d2: "c + 4", d3: "2 * c + 5", d4: "3 * c + 4" }, [],
        T("Şekilde −2'den 2'ye kadar olan tam sayılardan oluşan A kümesinde tanımlı f(x) = x² + {c} fonksiyonunun ok şeması verilmiştir. f fonksiyonunun görüntü kümesinin elemanları toplamı kaçtır?",
          "The figure shows the arrow diagram of f(x) = x² + {c}, defined on the set A of integers from −2 to 2. What is the sum of the elements of the image of f?",
          "Die Abbildung zeigt das Pfeildiagramm von f(x) = x² + {c} auf der Menge A der ganzen Zahlen von −2 bis 2. Wie groß ist die Summe der Elemente der Bildmenge von f?"),
        S(["Görüntüler sırasıyla {=4+c}, {=1+c}, {c}, {=1+c}, {=4+c} değerleridir.", "Görüntü kümesinde her değer bir kez yazılır: {c}, {=1+c} ve {=4+c}.", "Toplam {x}."],
          ["The images are {=4+c}, {=1+c}, {c}, {=1+c}, {=4+c}.", "In the image set each value appears once: {c}, {=1+c} and {=4+c}.", "The sum is {x}."],
          ["Die Bilder sind {=4+c}, {=1+c}, {c}, {=1+c}, {=4+c}.", "In der Bildmenge steht jeder Wert einmal: {c}, {=1+c} und {=4+c}.", "Die Summe ist {x}."])),
      K({ m: { min: 2, max: 7 }, c: { min: 1, max: 20 }, xs: { min: 2, max: 9 }, yv: "m * xs + c", x: "xs", d1: "xs + 1", d2: "xs - 1", d3: "xs + 2", d4: "m * xs" }, [],
        T("f(x) = {m}x + {c} fonksiyonunun tanım kümesi, 1'den 9'a kadar olan doğal sayılardan oluşan A kümesidir (şekil). A kümesinin hangi elemanının görüntüsü {yv} sayısıdır?",
          "The function f(x) = {m}x + {c} is defined on the set A of whole numbers from 1 to 9 (figure). Which element of A has image {yv}?",
          "Die Funktion f(x) = {m}x + {c} ist auf der Menge A der natürlichen Zahlen von 1 bis 9 definiert (Abbildung). Welches Element von A hat das Bild {yv}?"),
        S(["{m}x + {c} = {yv} olmalıdır.", "{m}x = {=yv-c}.", "x = {x}; bu sayı A kümesindedir."],
          ["We need {m}x + {c} = {yv}.", "{m}x = {=yv-c}.", "x = {x}, which is in A."],
          ["Es muss {m}x + {c} = {yv} gelten.", "{m}x = {=yv-c}.", "x = {x}; diese Zahl liegt in A."])),
      K({ n: { min: 5, max: 8 }, m: { min: 2, max: 5 }, c: { min: 1, max: 9 }, j: { min: 1, max: 6 }, k: "m * j + c", x: "n - j", d1: "n - j + 1", d2: "j", d3: "n", d4: "n - j - 1" }, ["j < n - 1"],
        T("Şekilde 1'den {n} sayısına kadar olan doğal sayılardan oluşan A kümesinde tanımlı f(x) = {m}x + {c} fonksiyonunun ok şeması verilmiştir. Görüntülerden kaç tanesi {k} sayısından büyüktür?",
          "The figure shows the arrow diagram of f(x) = {m}x + {c} on the set A of whole numbers from 1 to {n}. How many images are greater than {k}?",
          "Die Abbildung zeigt das Pfeildiagramm von f(x) = {m}x + {c} auf der Menge A der natürlichen Zahlen von 1 bis {n}. Wie viele Bilder sind größer als {k}?"),
        S(["f artan bir fonksiyondur; f({j}) = {k}.", "{k} sayısından büyük görüntüler f({=j+1}), …, f({n}) değerleridir.", "Sayıları {n} − {j} = {x}."],
          ["f is increasing and f({j}) = {k}.", "The images greater than {k} are f({=j+1}), …, f({n}).", "There are {n} − {j} = {x} of them."],
          ["f ist wachsend und f({j}) = {k}.", "Größer als {k} sind f({=j+1}), …, f({n}).", "Das sind {n} − {j} = {x}."])),
    ],
  });

  // ---------- 2) Ötelenmiş parabol ----------
  add({
    id: "mat-10-karesel-oteleme-kolay", topic: "mat-fonksiyon", level: 1,
    ...K({ h: { min: 1, max: 5 }, k: { min: 1, max: 6 }, x: "h + k", d1: "h * k", d2: "2 * h + k", d3: "h + 2 * k", d4: "h + k + 1" }, [],
      T("Şekilde y = (x − {h})² + {k} parabolü verilmiştir. Parabolün tepe noktasının apsisi ile ordinatının toplamı kaçtır?",
        "The figure shows the parabola y = (x − {h})² + {k}. What is the sum of the coordinates of its vertex?",
        "Die Abbildung zeigt die Parabel y = (x − {h})² + {k}. Wie groß ist die Summe der Koordinaten ihres Scheitels?"),
      S(["(x − {h})² en az 0 değerini x = {h} için alır.", "Bu noktada y = {k}; tepe noktası ({h}, {k}).", "Toplam {x}."],
        ["(x − {h})² is smallest, namely 0, at x = {h}.", "There y = {k}, so the vertex is ({h}, {k}).", "The sum is {x}."],
        ["(x − {h})² ist bei x = {h} am kleinsten, nämlich 0.", "Dort ist y = {k}; der Scheitel ist ({h}, {k}).", "Die Summe ist {x}."])),
    // Kurgular: tepe noktası, noktadan geçen dikey genişletilmiş parabol, kısıtlanmış karesel fonksiyonun tersi, y eksenini kestiği nokta, yatay doğruyla kesişimlerin apsis toplamı
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, k: { min: 1, max: 6 }, p: { min: 1, max: 3 }, q: "a * p * p + k", x: "a + k", d1: "q - k", d2: "a * p + k", d3: "q / p", d4: "a" }, ["d3 != d1"],
        T("y = ax² + {k} parabolü (şekilde) ({p}, {q}) noktasından geçmektedir. a + {k} toplamı kaçtır?",
          "The parabola y = ax² + {k} (in the figure) passes through the point ({p}, {q}). What is a + {k}?",
          "Die Parabel y = ax² + {k} (in der Abbildung) geht durch den Punkt ({p}, {q}). Wie groß ist a + {k}?"),
        S(["Nokta parabolün üzerinde: {q} = a · {=p*p} + {k}.", "a · {=p*p} = {=q-k}, yani a = {a}.", "a + {k} = {x}."],
          ["The point is on the parabola: {q} = a · {=p*p} + {k}.", "a · {=p*p} = {=q-k}, so a = {a}.", "a + {k} = {x}."],
          ["Der Punkt liegt auf der Parabel: {q} = a · {=p*p} + {k}.", "a · {=p*p} = {=q-k}, also a = {a}.", "a + {k} = {x}."])),
      K({ h: { min: 1, max: 6 }, k: { min: 1, max: 6 }, t: { min: 1, max: 4 }, yv: "k + t * t", x: "h + t", d1: "h - t", d2: "t", d3: "t * t + h", d4: "h + t + 1" }, [],
        T("x ≥ {h} için tanımlı f(x) = (x − {h})² + {k} fonksiyonunun tersi vardır (şekil). f⁻¹({yv}) kaçtır?",
          "The function f(x) = (x − {h})² + {k}, defined for x ≥ {h}, has an inverse (figure). What is f⁻¹({yv})?",
          "Die für x ≥ {h} definierte Funktion f(x) = (x − {h})² + {k} ist umkehrbar (Abbildung). Wie groß ist f⁻¹({yv})?"),
        S(["f⁻¹({yv}) = t ise (t − {h})² + {k} = {yv}, yani (t − {h})² = {=t*t}.", "t ≥ {h} olduğundan t − {h} = {t}.", "f⁻¹({yv}) = {x}."],
          ["If f⁻¹({yv}) = t, then (t − {h})² + {k} = {yv}, so (t − {h})² = {=t*t}.", "Since t ≥ {h}, t − {h} = {t}.", "f⁻¹({yv}) = {x}."],
          ["Ist f⁻¹({yv}) = t, dann (t − {h})² + {k} = {yv}, also (t − {h})² = {=t*t}.", "Wegen t ≥ {h} ist t − {h} = {t}.", "f⁻¹({yv}) = {x}."])),
      K({ h: { min: 1, max: 5 }, k: { min: 1, max: 9 }, x: "h * h + k", d1: "k", d2: "h * h", d3: "h * h - k", d4: "2 * h + k" }, [],
        T("Şekilde y = (x − {h})² + {k} parabolü verilmiştir. Parabolün y eksenini kestiği noktanın ordinatı kaçtır?",
          "The figure shows the parabola y = (x − {h})² + {k}. What is the y-coordinate of the point where it meets the y-axis?",
          "Die Abbildung zeigt die Parabel y = (x − {h})² + {k}. Welche y-Koordinate hat ihr Schnittpunkt mit der y-Achse?"),
        S(["y ekseni üzerindeki noktalarda x = 0.", "y = (0 − {h})² + {k} = {=h*h} + {k}.", "Ordinat {x}."],
          ["Points on the y-axis have x = 0.", "y = (0 − {h})² + {k} = {=h*h} + {k}.", "The y-coordinate is {x}."],
          ["Punkte auf der y-Achse haben x = 0.", "y = (0 − {h})² + {k} = {=h*h} + {k}.", "Die y-Koordinate ist {x}."])),
      K({ h: { min: 1, max: 7 }, k: { min: 1, max: 5 }, s: { min: 1, max: 3 }, m: "k + s * s", x: "2 * h", d1: "h", d2: "2 * s", d3: "h + s", d4: "s * s" }, [],
        T("Şekilde y = (x − {h})² + {k} parabolü ile y = {m} doğrusu verilmiştir. Kesim noktalarının apsisleri toplamı kaçtır?",
          "The figure shows the parabola y = (x − {h})² + {k} and the line y = {m}. What is the sum of the x-coordinates of their intersection points?",
          "Die Abbildung zeigt die Parabel y = (x − {h})² + {k} und die Gerade y = {m}. Wie groß ist die Summe der x-Koordinaten der Schnittpunkte?"),
        S(["(x − {h})² + {k} = {m} ise (x − {h})² = {=s*s}.", "x − {h} = {s} ya da x − {h} = {=-s}; apsisler {=h+s} ve {=h-s}.", "Toplam {x}."],
          ["If (x − {h})² + {k} = {m}, then (x − {h})² = {=s*s}.", "x − {h} = {s} or x − {h} = {=-s}; the x-coordinates are {=h+s} and {=h-s}.", "The sum is {x}."],
          ["Aus (x − {h})² + {k} = {m} folgt (x − {h})² = {=s*s}.", "x − {h} = {s} oder x − {h} = {=-s}; die x-Koordinaten sind {=h+s} und {=h-s}.", "Die Summe ist {x}."])),
    ],
  });

  // ---------- 3) Doğrusal fonksiyon ve tersi ----------
  add({
    id: "mat-10-dogrusal-ters-kolay", topic: "mat-fonksiyon", level: 1,
    ...K({ a: { min: 2, max: 9 }, b: { min: 1, max: 15 }, u: { min: 1, max: 8 }, w: { min: 2, max: 10 }, y1: "a * u + b", y2: "a * w + b", x: "u + w", d1: "a * (y1 + y2) + 2 * b", d2: "(y1 + y2) / a", d3: "w - u", d4: "u * w" }, ["u < w", "d2 != x", "d2 != d4", "d2 != d3"],
      T("f(x) = {a}x + {b} fonksiyonunun ters fonksiyonu f⁻¹ olduğuna göre f⁻¹({y1}) + f⁻¹({y2}) toplamı kaçtır (şekil)?",
        "f⁻¹ is the inverse of f(x) = {a}x + {b}. What is f⁻¹({y1}) + f⁻¹({y2}) (figure)?",
        "f⁻¹ ist die Umkehrfunktion von f(x) = {a}x + {b}. Wie groß ist f⁻¹({y1}) + f⁻¹({y2}) (Abbildung)?"),
      S(["f⁻¹(y) = (y − {b}) / {a}.", "f⁻¹({y1}) = {=y1-b} / {a} = {u}, f⁻¹({y2}) = {=y2-b} / {a} = {w}.", "Toplam {x}."],
        ["f⁻¹(y) = (y − {b}) / {a}.", "f⁻¹({y1}) = {=y1-b} / {a} = {u} and f⁻¹({y2}) = {=y2-b} / {a} = {w}.", "The sum is {x}."],
        ["f⁻¹(y) = (y − {b}) / {a}.", "f⁻¹({y1}) = {=y1-b} / {a} = {u}, f⁻¹({y2}) = {=y2-b} / {a} = {w}.", "Die Summe ist {x}."])),
    // Kurgular: iki ters değerin toplamı, ücret tablosundan tersine hesap, grafikteki doğrudan ters değer, ters değerden sabit terim, iki tarifenin eşitlendiği nokta
    scenarios: [
      {},
      K({ c: { min: 20, max: 60 }, p: { min: 15, max: 40 }, xs: { min: 3, max: 30 }, B: "c + p * xs", x: "xs", d1: "floor(B / p)", d2: "xs + 1", d3: "xs - 1", d4: "p * xs" }, ["c >= p", "d1 != d2"],
        T("Bir kargo firması bir gönderi için {c} TL sabit ücret ve her kilogram için {p} TL alıyor; ücretin ağırlığa göre değişimi şekildeki tabloda verilmiştir. Ücreti {B} TL olan gönderi kaç kilogramdır?",
          "A courier charges a fixed {c} TL per parcel plus {p} TL per kilogram; the table in the figure shows the price by weight. How many kilograms is a parcel that costs {B} TL?",
          "Ein Paketdienst verlangt pro Sendung {c} TL Grundgebühr und {p} TL pro Kilogramm; die Tabelle der Abbildung zeigt den Preis nach Gewicht. Wie viele Kilogramm wiegt ein Paket für {B} TL?"),
        S(["Ücret f(x) = {c} + {p}x; ağırlığı bulmak için ters fonksiyon kullanılır.", "f⁻¹(y) = (y − {c}) / {p}.", "f⁻¹({B}) = {=B-c} / {p} = {x} kg."],
          ["The price is f(x) = {c} + {p}x; the inverse function gives the weight.", "f⁻¹(y) = (y − {c}) / {p}.", "f⁻¹({B}) = {=B-c} / {p} = {x} kg."],
          ["Der Preis ist f(x) = {c} + {p}x; das Gewicht liefert die Umkehrfunktion.", "f⁻¹(y) = (y − {c}) / {p}.", "f⁻¹({B}) = {=B-c} / {p} = {x} kg."])),
      K({ m: { min: 1, max: 3 }, c: { min: 1, max: 4 }, xs: { min: 2, max: 6 }, yv: "m * xs + c", x: "xs", d1: "m * yv + c", d2: "xs + 1", d3: "yv", d4: "xs + c" }, ["d4 != d3"],
        T("Şekilde doğrusal f fonksiyonunun grafiği verilmiştir. f⁻¹({yv}) kaçtır?",
          "The figure shows the graph of a linear function f. What is f⁻¹({yv})?",
          "Die Abbildung zeigt den Graphen einer linearen Funktion f. Wie groß ist f⁻¹({yv})?"),
        S(["Grafik (0, {c}) ve (1, {=m+c}) noktalarından geçer; f(x) = {m}x + {c}.", "f⁻¹({yv}) = t ise {m}t + {c} = {yv}.", "t = {x}."],
          ["The graph passes through (0, {c}) and (1, {=m+c}); f(x) = {m}x + {c}.", "If f⁻¹({yv}) = t, then {m}t + {c} = {yv}.", "t = {x}."],
          ["Der Graph geht durch (0, {c}) und (1, {=m+c}); f(x) = {m}x + {c}.", "Ist f⁻¹({yv}) = t, dann {m}t + {c} = {yv}.", "t = {x}."])),
      K({ a: { min: 2, max: 7 }, q: { min: 2, max: 9 }, bs: { min: 1, max: 20 }, pv: "a * q + bs", x: "bs", d1: "pv + a * q", d2: "a * q", d3: "pv - q", d4: "bs + a" }, ["d3 != d2"],
        T("f(x) = {a}x + b fonksiyonu için f⁻¹({pv}) = {q} olduğuna göre b kaçtır (şekil)?",
          "For f(x) = {a}x + b we know f⁻¹({pv}) = {q} (figure). What is b?",
          "Für f(x) = {a}x + b gilt f⁻¹({pv}) = {q} (Abbildung). Wie groß ist b?"),
        S(["f⁻¹({pv}) = {q} ise f({q}) = {pv}.", "{a} · {q} + b = {pv}.", "b = {pv} − {=a*q} = {x}."],
          ["f⁻¹({pv}) = {q} means f({q}) = {pv}.", "{a} · {q} + b = {pv}.", "b = {pv} − {=a*q} = {x}."],
          ["f⁻¹({pv}) = {q} bedeutet f({q}) = {pv}.", "{a} · {q} + b = {pv}.", "b = {pv} − {=a*q} = {x}."])),
      K({ b2: { min: 2, max: 6 }, g: { min: 1, max: 4 }, b1: "b2 + g", xs: { min: 2, max: 10 }, a1: { min: 10, max: 40 }, a2: "a1 + g * xs", x: "xs", d1: "xs + 1", d2: "g * xs", d3: "xs - 1", d4: "a1 + b1 * xs" }, [],
        T("Bir spor salonunda A tarifesinde aylık ücret {a1} TL'ye her giriş için {b1} TL, B tarifesinde {a2} TL'ye her giriş için {b2} TL eklenerek hesaplanıyor (şekil). Bir ayda kaç girişte iki tarifenin ücreti eşit olur?",
          "At a gym, plan A costs {a1} TL a month plus {b1} TL per visit, and plan B costs {a2} TL plus {b2} TL per visit (figure). For how many visits in a month do the two plans cost the same?",
          "In einem Fitnessstudio kostet Tarif A monatlich {a1} TL plus {b1} TL pro Besuch, Tarif B {a2} TL plus {b2} TL pro Besuch (Abbildung). Bei wie vielen Besuchen im Monat kosten beide gleich viel?"),
        S(["Eşitlik: {a1} + {b1}x = {a2} + {b2}x.", "{=b1-b2}x = {=a2-a1}.", "x = {x}."],
          ["Equal costs: {a1} + {b1}x = {a2} + {b2}x.", "{=b1-b2}x = {=a2-a1}.", "x = {x}."],
          ["Gleiche Kosten: {a1} + {b1}x = {a2} + {b2}x.", "{=b1-b2}x = {=a2-a1}.", "x = {x}."])),
    ],
  });
})();
