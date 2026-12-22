// MATEMATİK · 12. sınıf (Maarif MAT.12 Diziler ve Toplam Sembolü, MAT.12 Türev Uygulamaları, MAT.12 Geometrik Cisimler):
// bloklardan merdiven ve piramitte sonlu toplamlar; parabol ve doğru altındaki en büyük dikdörtgen; silindirin içine
// yerleşen küreler (şekilli) (#275). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi
// ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar
// kodla hesaplanır; tools/solvers-matematik-12-merdiven-dikdortgen-kure.js blokları tek tek sayarak, dikdörtgenin
// genişliğini ince adımlarla tarayıp en büyüğünü seçerek, hacimleri dilimleyip toplayarak bağımsız olarak hesaplar.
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
  // sütunlar: yükseklik dizisi (birim kare); o.yaz: sütun altı yazıları; o.ust: başlık
  const sutunlar = (f, h, o = {}) => {
    const n = h.length, hm = Math.max(...h), W = 320, k = Math.min(260 / n, 160 / hm, 26), x0 = (W - n * k) / 2, yz = 186, s = f.svg(W, 210), adim = Math.ceil(22 / k);
    h.forEach((y, i) => { for (let j = 0; j < y; j++) s.add(f.rect(x0 + i * k, yz - (j + 1) * k, k, k, (o.renk && o.renk(i, j)) || "liq"), f.rect(x0 + i * k, yz - (j + 1) * k, k, k, "ln")); if (o.yaz && (i % adim === 0 || i === n - 1) && !(i !== n - 1 && n - 1 - i < adim)) s.add(f.text(x0 + i * k + k / 2, yz + 12, o.yaz(i), { size: 10, cls: "mut" })); });
    if (o.ust) s.add(f.text(W / 2, 12, o.ust, { size: 12, cls: "mut" }));
    return s;
  };
  // kare piramit (önden görünüş): katlar üstten alta 1, 2, ..., n kare genişliğinde
  const piramit = (f, n, o = {}) => {
    const W = 320, k = Math.min(240 / n, 150 / n, 30), s = f.svg(W, 30 + n * k + 20);
    for (let i = 0; i < n; i++) { const w = i + 1, x0 = (W - w * k) / 2, y = 16 + i * k; for (let j = 0; j < w; j++) s.add(f.rect(x0 + j * k, y, k, k, i % 2 ? "liq3" : "liq"), f.rect(x0 + j * k, y, k, k, "ln")); s.add(f.text(x0 + w * k + 8, y + k / 2, w + " × " + w, { size: 10, cls: "mut", a: "start" })); }
    if (o.alt) s.add(f.text(W / 2, 30 + n * k + 8, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // parabol (y = k − x²) ya da doğru (y = a − x) altında dikdörtgen
  const altinda = (f, F, xa, xb, ymax, dik, o = {}) => {
    const W = 300, H = 230, pad = 30, sx = (W - 2 * pad) / (xb - xa), sy = (H - 2 * pad) / (ymax * 1.1), X = (x) => pad + (x - xa) * sx, Y = (y) => H - pad - y * sy, s = f.svg(W, H);
    const [x1, x2, h] = dik;
    s.add(f.rect(X(x1), Y(h), (x2 - x1) * sx, h * sy, "liq"), f.rect(X(x1), Y(h), (x2 - x1) * sx, h * sy, "ln"));
    const nok = []; for (let i = 0; i <= 80; i++) { const x = xa + ((xb - xa) * i) / 80, y = F(x); if (y >= -0.02 * ymax) nok.push([X(x), Y(y)]); }
    s.add(f.polyline(nok, "plot"), f.arrow(X(xa), Y(0), X(xb) + 8, Y(0), "thin", 7), f.arrow(X(Math.max(0, xa)), Y(0), X(Math.max(0, xa)), Y(ymax * 1.08), "thin", 7));
    s.add(f.text(X(xb) + 4, Y(0) + 12, "x", { cls: "mut" }), f.text(X(Math.max(0, xa)) - 10, Y(ymax * 1.08), "y", { cls: "mut" }));
    (o.yazi || []).forEach(([x, y, t]) => s.add(f.text(X(x), Y(y), t, { size: 12, halo: true })));
    return s;
  };
  // silindir içinde küreler (önden görünüş): n küre üst üste
  const kutu = (f, n, o = {}) => {
    const W = 300, R = Math.min(60, 160 / (2 * n)), cx = 150, yb = 200, H = 2 * R * n, s = f.svg(W, 220), ry = R * 0.25;
    s.add(f.rect(cx - R, yb - H, 2 * R, H, "obj"), f.path(`M${cx - R},${yb} A${R},${ry} 0 0 0 ${cx + R},${yb}`, "ln"), f.path(`M${cx - R},${yb - H} A${R},${ry} 0 1 0 ${cx + R},${yb - H} A${R},${ry} 0 1 0 ${cx - R},${yb - H}`, "ln"));
    s.add(f.line(cx - R, yb - H, cx - R, yb, "ln"), f.line(cx + R, yb - H, cx + R, yb, "ln"));
    for (let i = 0; i < n; i++) s.add(f.circle(cx, yb - R - 2 * R * i, R - 1, "liq"), f.circle(cx, yb - R - 2 * R * i, R - 1, "ln"));
    s.add(f.line(cx, yb - R, cx + R - 1, yb - R, "thin"), f.text(cx + R / 2, yb - R - 8, o.etR || "r", { size: 12, halo: true }));
    if (o.ust) s.add(f.text(cx, 14, o.ust, { size: 12, halo: true }));
    if (o.h) s.add(f.line(cx + R + 14, yb - H, cx + R + 14, yb, "thin"), f.text(cx + R + 20, yb - H / 2, (2 * n) + "r", { size: 12, a: "start" }));
    return s;
  };

  const SEKIL = {
    "mat-12-blok-merdiven": [
      (v, f) => sutunlar(f, Array.from({ length: v.n }, (_, i) => i + 1), { yaz: (i) => String(i + 1) }),
      (v, f) => sutunlar(f, Array.from({ length: v.n }, (_, i) => 2 * i + 1), { yaz: (i) => String(2 * i + 1) }),
      (v, f) => sutunlar(f, Array.from({ length: Math.min(v.n, 6) }, (_, i) => i + 1), { ust: "Σ = " + v.B }),
      (v, f) => piramit(f, v.n),
      (v, f) => sutunlar(f, Array.from({ length: v.n }, (_, i) => v.a + i * v.d), { yaz: (i) => String(v.a + i * v.d) }),
    ],
    "mat-12-parabol-dikdortgen": [
      (v, f) => altinda(f, (x) => v.k - x * x, -Math.sqrt(v.k) * 1.15, Math.sqrt(v.k) * 1.15, v.k, [-v.m, v.m, v.k - v.m * v.m], { yazi: [[Math.sqrt(v.k) * 0.55, v.k * 0.95, "y = " + v.k + " − x²"]] }),
      (v, f) => altinda(f, (x) => v.k - x * x, -Math.sqrt(v.k) * 1.15, Math.sqrt(v.k) * 1.15, v.k, [-v.m * 0.7, v.m * 0.7, v.k - 0.49 * v.m * v.m], { yazi: [[Math.sqrt(v.k) * 0.55, v.k * 0.95, "y = " + v.k + " − x²"], [v.m * 0.7, -0.07 * v.k, "t"]] }),
      (v, f) => altinda(f, (x) => v.k - x * x, -Math.sqrt(v.k) * 1.15, Math.sqrt(v.k) * 1.15, v.k, [-1, 1, v.k - 1], { yazi: [[Math.sqrt(v.k) * 0.55, v.k * 0.95, "y = " + v.k + " − x²"], [0, (v.k - 1) / 2, "?"]] }),
      (v, f) => altinda(f, (x) => v.a - x, 0, v.a * 1.1, v.a, [0, v.a / 2, v.a / 2], { yazi: [[v.a * 0.75, v.a * 0.45, "y = " + v.a + " − x"]] }),
      (v, f) => altinda(f, (x) => v.k - x * x, -Math.sqrt(v.k) * 1.15, Math.sqrt(v.k) * 1.15, v.k, [-v.t, v.t, v.k - v.t * v.t], { yazi: [[Math.sqrt(v.k) * 0.55, v.k * 0.95, "y = " + v.k + " − x²"], [v.t, -0.06 * v.k, "x = " + v.t]] }),
    ],
    "mat-12-kure-silindir": [
      (v, f) => kutu(f, 1, { etR: v.r + " cm" }),
      (v, f) => kutu(f, 1, { etR: v.r + " cm", h: true }),
      (v, f) => kutu(f, 1, { etR: "r", ust: "V = " + v.V + " cm³" }),
      (v, f) => kutu(f, 1, { etR: v.r + " cm", ust: "S = ?" }),
      (v, f) => kutu(f, 3, { etR: v.r + " cm", h: true }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Blok merdiven ----------
  add({
    id: "mat-12-blok-merdiven", topic: "mat-diziler", level: 2,
    ...K({ n: { min: 5, max: 12 }, x: "n * (n + 1) / 2", d1: "n * n", d2: "n * (n - 1) / 2", d3: "n * (n + 1)", d4: "n * (n + 1) / 2 + n" }, [],
      T("Şekildeki gibi birim bloklardan bir merdiven yapılıyor: 1. basamak 1 blok, 2. basamak 2 blok yüksekliğinde, ... {n}. basamak {n} blok yüksekliğindedir. Merdivende toplam kaç blok vardır?",
        "A staircase is built from unit blocks as shown: step 1 is 1 block high, step 2 is 2 blocks high, ..., step {n} is {n} blocks high. How many blocks are there in all?",
        "Aus Einheitsblöcken wird wie abgebildet eine Treppe gebaut: Stufe 1 ist 1 Block hoch, Stufe 2 ist 2 Blöcke hoch, ..., Stufe {n} ist {n} Blöcke hoch. Wie viele Blöcke sind es insgesamt?"),
      S(["Toplam = 1 + 2 + ... + {n} = Σ k (k = 1, 2, ..., {n}).", "Σ k = n(n + 1)/2 = {n} · {=n+1} / 2.", "Toplam = {x} blok."],
        ["Total = 1 + 2 + ... + {n} = Σ k (k from 1 to {n}).", "Σ k = n(n + 1)/2 = {n} · {=n+1} / 2.", "Total = {x} blocks."],
        ["Gesamt = 1 + 2 + ... + {n} = Σ k (k von 1 bis {n}).", "Σ k = n(n + 1)/2 = {n} · {=n+1} / 2.", "Gesamt = {x} Blöcke."])),
    // Kurgular: 1'den n'ye merdiven, tek sayılarla merdiven, bloktan basamak sayısı, kare piramit, aritmetik merdiven
    scenarios: [
      {},
      K({ n: { min: 4, max: 9 }, x: "n * n", d1: "n * (n + 1) / 2", d2: "2 * n - 1", d3: "n * (n + 1)", d4: "(n + 1) * (n + 1)" }, [],
        T("Şekildeki merdivende basamak yükseklikleri 1, 3, 5, ... biçiminde ikişer blok artıyor ve {n} basamak var. Merdivende toplam kaç blok vardır?",
          "In this staircase the step heights are 1, 3, 5, ..., growing by two blocks each time, and there are {n} steps. How many blocks are there in all?",
          "Bei dieser Treppe sind die Stufen 1, 3, 5, ... Blöcke hoch, jeweils zwei mehr, und es gibt {n} Stufen. Wie viele Blöcke sind es insgesamt?"),
        S(["Son basamak: 2 · {n} − 1 = {=2*n-1} blok.", "İlk {n} tek sayının toplamı: (1 + {=2*n-1}) · {n} / 2.", "Toplam = {n}² = {x} blok."],
          ["Last step: 2 · {n} − 1 = {=2*n-1} blocks.", "Sum of the first {n} odd numbers: (1 + {=2*n-1}) · {n} / 2.", "Total = {n}² = {x} blocks."],
          ["Letzte Stufe: 2 · {n} − 1 = {=2*n-1} Blöcke.", "Summe der ersten {n} ungeraden Zahlen: (1 + {=2*n-1}) · {n} / 2.", "Gesamt = {n}² = {x} Blöcke."])),
      K({ n: { min: 6, max: 20 }, B: "n * (n + 1) / 2", x: "n", d1: "n + 1", d2: "n - 1", d3: "n + 2", d4: "2 * n" }, [],
        T("1, 2, 3, ... blok yüksekliğinde basamaklarla şekildeki gibi bir merdiven yapılacaktır. Elde {B} blok varsa ve hepsi kullanılacaksa merdiven kaç basamaklı olur?",
          "A staircase with steps 1, 2, 3, ... blocks high is to be built as shown. There are {B} blocks and all of them are used. How many steps does the staircase have?",
          "Eine Treppe mit Stufen von 1, 2, 3, ... Blöcken Höhe soll wie abgebildet gebaut werden. Es gibt {B} Blöcke und alle werden verwendet. Wie viele Stufen hat die Treppe?"),
        S(["n basamak için n(n + 1)/2 blok gerekir.", "n(n + 1)/2 = {B} ⇒ n(n + 1) = {=2*B}.", "Ardışık iki sayının çarpımı {=2*B}: {n} · {=n+1} ⇒ n = {x}."],
          ["n steps need n(n + 1)/2 blocks.", "n(n + 1)/2 = {B} ⇒ n(n + 1) = {=2*B}.", "Two consecutive numbers with product {=2*B}: {n} · {=n+1} ⇒ n = {x}."],
          ["n Stufen brauchen n(n + 1)/2 Blöcke.", "n(n + 1)/2 = {B} ⇒ n(n + 1) = {=2*B}.", "Zwei aufeinanderfolgende Zahlen mit Produkt {=2*B}: {n} · {=n+1} ⇒ n = {x}."])),
      K({ n: { min: 3, max: 8 }, x: "n * (n + 1) * (2 * n + 1) / 6", d1: "n * (n + 1) / 2", d2: "n * n * n", d3: "n * n", d4: "n * (n + 1) * (2 * n + 1) / 3" }, [],
        T("Şekildeki piramidin en üst katı 1 × 1, altındaki 2 × 2, ..., en alt katı {n} × {n} küpten oluşur. Piramitte toplam kaç küp vardır?",
          "The top layer of the pyramid is 1 × 1 cubes, the next 2 × 2, ..., the bottom {n} × {n}. How many cubes are there in all?",
          "Die oberste Schicht der Pyramide besteht aus 1 × 1 Würfeln, die nächste aus 2 × 2, ..., die unterste aus {n} × {n}. Wie viele Würfel sind es insgesamt?"),
        S(["Toplam = 1² + 2² + ... + {n}² = Σ k².", "Σ k² = n(n + 1)(2n + 1)/6 = {n} · {=n+1} · {=2*n+1} / 6.", "Toplam = {x} küp."],
          ["Total = 1² + 2² + ... + {n}² = Σ k².", "Σ k² = n(n + 1)(2n + 1)/6 = {n} · {=n+1} · {=2*n+1} / 6.", "Total = {x} cubes."],
          ["Gesamt = 1² + 2² + ... + {n}² = Σ k².", "Σ k² = n(n + 1)(2n + 1)/6 = {n} · {=n+1} · {=2*n+1} / 6.", "Gesamt = {x} Würfel."])),
      K({ a: { min: 2, max: 5 }, d: { min: 2, max: 4 }, n: { min: 4, max: 8 }, x: "n * (2 * a + (n - 1) * d) / 2", d1: "n * (a + (n - 1) * d)", d2: "a + (n - 1) * d", d3: "n * (2 * a + n * d) / 2", d4: "n * a + d" }, ["a + (n - 1) * d <= 16"],
        T("Şekildeki merdivenin ilk basamağı {a} blok yüksekliğindedir ve her basamak bir öncekinden {d} blok yüksektir. Merdiven {n} basamaklı olduğuna göre toplam kaç blok kullanılmıştır?",
          "The first step is {a} blocks high and each step is {d} blocks higher than the one before. The staircase has {n} steps. How many blocks are used in all?",
          "Die erste Stufe ist {a} Blöcke hoch, jede weitere ist {d} Blöcke höher. Die Treppe hat {n} Stufen. Wie viele Blöcke wurden insgesamt verwendet?"),
        S(["Yükseklikler aritmetik dizidir: ilk terim {a}, ortak fark {d}; son terim {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Toplam = (ilk + son) · terim sayısı / 2 = ({a} + {=a+(n-1)*d}) · {n} / 2.", "Toplam = {x} blok."],
          ["The heights form an arithmetic sequence: first term {a}, difference {d}; last term {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Sum = (first + last) · number of terms / 2 = ({a} + {=a+(n-1)*d}) · {n} / 2.", "Sum = {x} blocks."],
          ["Die Höhen bilden eine arithmetische Folge: erstes Glied {a}, Differenz {d}; letztes Glied {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Summe = (erstes + letztes) · Anzahl / 2 = ({a} + {=a+(n-1)*d}) · {n} / 2.", "Summe = {x} Blöcke."])),
    ],
  });

  // ---------- 2) Parabol altında dikdörtgen ----------
  add({
    id: "mat-12-parabol-dikdortgen", topic: "mat-analiz", level: 3,
    ...K({ m: { min: 1, max: 4 }, k: "3 * m * m", x: "4 * m * m * m", d1: "2 * m * k", d2: "k * m", d3: "2 * m * m * m", d4: "4 * m * m * m + 2 * m" }, [],
      T("Şekilde bir kenarı x ekseni üzerinde olan ve üst köşeleri y = {k} − x² parabolü üzerinde bulunan dikdörtgen, y eksenine göre simetriktir. Bu dikdörtgenin alanı en çok kaç birimkare olabilir?",
        "A rectangle has one side on the x axis, its top corners on the parabola y = {k} − x², and is symmetric about the y axis. What is the largest possible area of the rectangle?",
        "Ein Rechteck liegt mit einer Seite auf der x-Achse, die oberen Ecken auf der Parabel y = {k} − x², und ist symmetrisch zur y-Achse. Wie groß kann seine Fläche höchstens sein?"),
      S(["Sağ üst köşe (t, {k} − t²) olsun: A(t) = 2t({k} − t²) = {=2*k}t − 2t³.", "A′(t) = {=2*k} − 6t² = 0 ⇒ t² = {=k/3}, t = {m}.", "A = 2 · {m} · ({k} − {=m*m}) = {x}."],
        ["Let the top right corner be (t, {k} − t²): A(t) = 2t({k} − t²) = {=2*k}t − 2t³.", "A′(t) = {=2*k} − 6t² = 0 ⇒ t² = {=k/3}, t = {m}.", "A = 2 · {m} · ({k} − {=m*m}) = {x}."],
        ["Die rechte obere Ecke sei (t, {k} − t²): A(t) = 2t({k} − t²) = {=2*k}t − 2t³.", "A′(t) = {=2*k} − 6t² = 0 ⇒ t² = {=k/3}, t = {m}.", "A = 2 · {m} · ({k} − {=m*m}) = {x}."])),
    // Kurgular: en büyük alan, en büyük alanı veren yarı genişlik, en büyük çevre, doğru altında dikdörtgen, verilen genişlikte alan
    scenarios: [
      {},
      K({ m: { min: 1, max: 5 }, k: "3 * m * m", x: "m", d1: "2 * m", d2: "m * m", d3: "k / 2", d4: "m + 1" }, ["d2 != x", "d3 != d1"],
        T("Şekilde x ekseni üzerinde tabanı olan, üst köşeleri y = {k} − x² parabolü üzerinde bulunan ve y eksenine göre simetrik olan dikdörtgenin sağ alt köşesi (t, 0)'dır. Dikdörtgenin alanı en büyük olduğunda t kaçtır?",
          "A rectangle with its base on the x axis, top corners on y = {k} − x² and symmetric about the y axis has its bottom right corner at (t, 0). For which t is its area largest?",
          "Ein Rechteck mit Grundseite auf der x-Achse, oberen Ecken auf y = {k} − x² und symmetrisch zur y-Achse hat die rechte untere Ecke (t, 0). Für welches t ist die Fläche am größten?"),
        S(["A(t) = 2t({k} − t²) = {=2*k}t − 2t³.", "A′(t) = {=2*k} − 6t² = 0 ⇒ t² = {=m*m}.", "t > 0 olduğundan t = {x}."],
          ["A(t) = 2t({k} − t²) = {=2*k}t − 2t³.", "A′(t) = {=2*k} − 6t² = 0 ⇒ t² = {=m*m}.", "Since t > 0, t = {x}."],
          ["A(t) = 2t({k} − t²) = {=2*k}t − 2t³.", "A′(t) = {=2*k} − 6t² = 0 ⇒ t² = {=m*m}.", "Da t > 0, ist t = {x}."])),
      K({ k: { min: 3, max: 16 }, x: "2 * k + 2", d1: "2 * k", d2: "4 * k", d3: "k + 2", d4: "2 * k + 4" }, [],
        T("Şekilde tabanı x ekseninde, üst köşeleri y = {k} − x² parabolü üzerinde ve y eksenine göre simetrik bir dikdörtgen çizilmiştir. Bu dikdörtgenin çevresi en çok kaç birim olabilir?",
          "A rectangle has its base on the x axis, its top corners on y = {k} − x² and is symmetric about the y axis. What is the largest possible perimeter?",
          "Ein Rechteck hat seine Grundseite auf der x-Achse, die oberen Ecken auf y = {k} − x² und ist symmetrisch zur y-Achse. Wie groß kann sein Umfang höchstens sein?"),
        S(["Sağ alt köşe (t, 0): Ç(t) = 2 · 2t + 2({k} − t²) = 4t + {=2*k} − 2t².", "Ç′(t) = 4 − 4t = 0 ⇒ t = 1.", "Ç(1) = 4 + {=2*k} − 2 = {x}."],
          ["Bottom right corner (t, 0): P(t) = 2 · 2t + 2({k} − t²) = 4t + {=2*k} − 2t².", "P′(t) = 4 − 4t = 0 ⇒ t = 1.", "P(1) = 4 + {=2*k} − 2 = {x}."],
          ["Rechte untere Ecke (t, 0): U(t) = 2 · 2t + 2({k} − t²) = 4t + {=2*k} − 2t².", "U′(t) = 4 − 4t = 0 ⇒ t = 1.", "U(1) = 4 + {=2*k} − 2 = {x}."])),
      K({ j: { min: 2, max: 10 }, a: "2 * j", x: "j * j", d1: "a * a / 2", d2: "a", d3: "j * j + j", d4: "a * a" }, [],
        T("Şekilde bir köşesi orijinde, iki kenarı eksenler üzerinde olan dikdörtgenin karşı köşesi y = {a} − x doğrusu üzerindedir. Bu dikdörtgenin alanı en çok kaç birimkaredir?",
          "A rectangle has one corner at the origin and two sides on the axes; its opposite corner lies on the line y = {a} − x. What is its largest possible area?",
          "Ein Rechteck hat eine Ecke im Ursprung und zwei Seiten auf den Achsen; die gegenüberliegende Ecke liegt auf der Geraden y = {a} − x. Wie groß kann die Fläche höchstens sein?"),
        S(["Köşe (t, {a} − t): A(t) = t({a} − t) = {a}t − t².", "A′(t) = {a} − 2t = 0 ⇒ t = {j}.", "A = {j} · {j} = {x}."],
          ["Corner (t, {a} − t): A(t) = t({a} − t) = {a}t − t².", "A′(t) = {a} − 2t = 0 ⇒ t = {j}.", "A = {j} · {j} = {x}."],
          ["Ecke (t, {a} − t): A(t) = t({a} − t) = {a}t − t².", "A′(t) = {a} − 2t = 0 ⇒ t = {j}.", "A = {j} · {j} = {x}."])),
      K({ k: { min: 5, max: 30 }, t: { min: 1, max: 4 }, x: "2 * t * (k - t * t)", d1: "t * (k - t * t)", d2: "2 * t * k", d3: "k - t * t", d4: "2 * t * (k - t)" }, ["k > t * t + 1", "d4 != x"],
        T("Şekilde tabanı x ekseninde olan dikdörtgenin üst köşeleri y = {k} − x² parabolü üzerindedir ve sağ alt köşesi x = {t} noktasındadır (dikdörtgen y eksenine göre simetrik). Dikdörtgenin alanı kaç birimkaredir?",
          "A rectangle with its base on the x axis has its top corners on y = {k} − x², and its bottom right corner is at x = {t} (it is symmetric about the y axis). What is its area?",
          "Ein Rechteck mit Grundseite auf der x-Achse hat seine oberen Ecken auf y = {k} − x², die rechte untere Ecke liegt bei x = {t} (symmetrisch zur y-Achse). Wie groß ist seine Fläche?"),
        S(["Genişlik: 2 · {t} = {=2*t}.", "Yükseklik: {k} − {t}² = {=k-t*t}.", "Alan = {=2*t} · {=k-t*t} = {x}."],
          ["Width: 2 · {t} = {=2*t}.", "Height: {k} − {t}² = {=k-t*t}.", "Area = {=2*t} · {=k-t*t} = {x}."],
          ["Breite: 2 · {t} = {=2*t}.", "Höhe: {k} − {t}² = {=k-t*t}.", "Fläche = {=2*t} · {=k-t*t} = {x}."])),
    ],
  });

  // ---------- 3) Küre ve silindir ----------
  add({
    id: "mat-12-kure-silindir", topic: "mat-kati", level: 2,
    ...K({ r: { min: 1, max: 8 }, x: "4 * r * r * r", d1: "6 * r * r * r", d2: "12 * r * r", d3: "3 * r * r * r", d4: "2 * r * r * r" }, [],
      T("Şekildeki silindirin içine tam oturan kürenin yarıçapı {r} cm'dir. Kürenin hacmi kaç cm³'tür? (π = 3 alınız.)",
        "The sphere that fits exactly inside the cylinder has a radius of {r} cm. What is the volume of the sphere in cm³? (π = 3)",
        "Die Kugel, die genau in den Zylinder passt, hat den Radius {r} cm. Wie groß ist das Kugelvolumen in cm³? (π = 3)"),
      S(["Kürenin hacmi: (4/3) · π · r³.", "(4/3) · 3 · {r}³ = 4 · {=r*r*r}.", "Hacim = {x} cm³."],
        ["Sphere volume: (4/3) · π · r³.", "(4/3) · 3 · {r}³ = 4 · {=r*r*r}.", "Volume = {x} cm³."],
        ["Kugelvolumen: (4/3) · π · r³.", "(4/3) · 3 · {r}³ = 4 · {=r*r*r}.", "Volumen = {x} cm³."]), { unit: "cm³" }),
    // Kurgular: kürenin hacmi, silindirde kalan boşluk, küreden silindir hacmi, kürenin yüzey alanı, üç topun kutusundaki boşluk
    scenarios: [
      {},
      K({ r: { min: 1, max: 8 }, x: "2 * r * r * r", d1: "6 * r * r * r", d2: "4 * r * r * r", d3: "r * r * r", d4: "3 * r * r * r" }, [],
        T("Yarıçapı {r} cm olan bir küre, şekildeki gibi kendisine tam oturan bir silindirin (taban yarıçapı {r} cm, yüksekliği {=2*r} cm) içine konuyor. Silindirde boş kalan hacim kaç cm³'tür? (π = 3 alınız.)",
          "A sphere of radius {r} cm is placed in a cylinder that fits it exactly (base radius {r} cm, height {=2*r} cm). How much of the cylinder's volume is left empty, in cm³? (π = 3)",
          "Eine Kugel mit Radius {r} cm liegt in einem genau passenden Zylinder (Radius {r} cm, Höhe {=2*r} cm). Wie viel Volumen des Zylinders bleibt leer, in cm³? (π = 3)"),
        S(["Silindir: π · {r}² · {=2*r} = 3 · {=2*r*r*r} = {=6*r*r*r} cm³.", "Küre: (4/3) · 3 · {r}³ = {=4*r*r*r} cm³.", "Boşluk = {=6*r*r*r} − {=4*r*r*r} = {x} cm³."],
          ["Cylinder: π · {r}² · {=2*r} = 3 · {=2*r*r*r} = {=6*r*r*r} cm³.", "Sphere: (4/3) · 3 · {r}³ = {=4*r*r*r} cm³.", "Empty = {=6*r*r*r} − {=4*r*r*r} = {x} cm³."],
          ["Zylinder: π · {r}² · {=2*r} = 3 · {=2*r*r*r} = {=6*r*r*r} cm³.", "Kugel: (4/3) · 3 · {r}³ = {=4*r*r*r} cm³.", "Leer = {=6*r*r*r} − {=4*r*r*r} = {x} cm³."]), { unit: "cm³" }),
      K({ r: { min: 1, max: 8 }, V: "4 * r * r * r", x: "3 * V / 2", d1: "2 * V", d2: "2 * V / 3", d3: "V + 32", d4: "3 * V" }, [],
        T("Şekildeki silindirin içine tam oturan kürenin hacmi {V} cm³'tür. Silindirin hacmi kaç cm³'tür?",
          "The sphere that fits exactly inside the cylinder has a volume of {V} cm³. What is the volume of the cylinder in cm³?",
          "Die genau in den Zylinder passende Kugel hat das Volumen {V} cm³. Wie groß ist das Zylindervolumen in cm³?"),
        S(["Küre: (4/3)πr³; silindir: πr² · 2r = 2πr³.", "Küre ÷ silindir = (4/3) ÷ 2 = 2/3 (Arşimet'in oranı).", "Silindir = {V} · 3/2 = {x} cm³."],
          ["Sphere: (4/3)πr³; cylinder: πr² · 2r = 2πr³.", "Sphere ÷ cylinder = (4/3) ÷ 2 = 2/3 (Archimedes' ratio).", "Cylinder = {V} · 3/2 = {x} cm³."],
          ["Kugel: (4/3)πr³; Zylinder: πr² · 2r = 2πr³.", "Kugel ÷ Zylinder = (4/3) ÷ 2 = 2/3 (Verhältnis des Archimedes).", "Zylinder = {V} · 3/2 = {x} cm³."]), { unit: "cm³" }),
      K({ r: { min: 1, max: 10 }, x: "12 * r * r", d1: "4 * r * r * r", d2: "6 * r * r", d3: "18 * r * r", d4: "3 * r * r" }, [],
        T("Şekildeki silindirin içine tam oturan kürenin yarıçapı {r} cm'dir. Kürenin yüzey alanı kaç cm²'dir? (π = 3 alınız.)",
          "The sphere that fits exactly in the cylinder has radius {r} cm. What is its surface area in cm²? (π = 3)",
          "Die genau in den Zylinder passende Kugel hat den Radius {r} cm. Wie groß ist ihre Oberfläche in cm²? (π = 3)"),
        S(["Kürenin yüzey alanı 4πr²'dir; bu, silindirin yan yüzey alanına (2πr · 2r) eşittir.", "4 · 3 · {r}² = 12 · {=r*r}.", "Yüzey alanı = {x} cm²."],
          ["The surface area of a sphere is 4πr²; it equals the cylinder's curved area (2πr · 2r).", "4 · 3 · {r}² = 12 · {=r*r}.", "Surface area = {x} cm²."],
          ["Die Kugeloberfläche ist 4πr²; sie ist gleich der Mantelfläche des Zylinders (2πr · 2r).", "4 · 3 · {r}² = 12 · {=r*r}.", "Oberfläche = {x} cm²."]), { unit: "cm²" }),
      K({ r: { min: 1, max: 6 }, x: "6 * r * r * r", d1: "18 * r * r * r", d2: "12 * r * r * r", d3: "2 * r * r * r", d4: "4 * r * r * r" }, [],
        T("Yarıçapı {r} cm olan 3 top, şekildeki silindir biçimli kutuya üst üste tam sığacak biçimde konmuştur (kutunun yarıçapı {r} cm, yüksekliği {=6*r} cm). Kutuda boş kalan hacim kaç cm³'tür? (π = 3 alınız.)",
          "Three balls of radius {r} cm fit exactly on top of each other in the cylindrical can (radius {r} cm, height {=6*r} cm). How much volume is left empty, in cm³? (π = 3)",
          "Drei Bälle mit Radius {r} cm passen genau übereinander in die zylindrische Dose (Radius {r} cm, Höhe {=6*r} cm). Wie viel Volumen bleibt leer, in cm³? (π = 3)"),
        S(["Kutu: 3 · {r}² · {=6*r} = {=18*r*r*r} cm³.", "Üç top: 3 · 4 · {r}³ = {=12*r*r*r} cm³.", "Boşluk = {=18*r*r*r} − {=12*r*r*r} = {x} cm³."],
          ["Can: 3 · {r}² · {=6*r} = {=18*r*r*r} cm³.", "Three balls: 3 · 4 · {r}³ = {=12*r*r*r} cm³.", "Empty = {=18*r*r*r} − {=12*r*r*r} = {x} cm³."],
          ["Dose: 3 · {r}² · {=6*r} = {=18*r*r*r} cm³.", "Drei Bälle: 3 · 4 · {r}³ = {=12*r*r*r} cm³.", "Leer = {=18*r*r*r} − {=12*r*r*r} = {x} cm³."]), { unit: "cm³" }),
    ],
  });
})();
