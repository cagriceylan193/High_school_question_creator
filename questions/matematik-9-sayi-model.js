// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar: rasyonel ve gerçek sayılar): sayı doğrusunda eş aralıklı noktalar ve kesir
// modelleri (şekilli) (#254). Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar. Her kalıp kendi
// ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar
// kodla hesaplanır; tools/solvers-matematik-9-sayi-model.js sayı doğrusunu çentik çentik ilerleyerek ve kesir modelindeki
// parçaları tek tek sayarak (kesirleri pay/payda olarak tutup sadeleştirerek) yeniden hesaplar.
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
  // sayı doğrusu: n eş aralık; etiketler {çentik: yazı}; isaretler {çentik: ad}
  const dogru = (f, n, etiket, isaret, o = {}) => {
    const s = f.svg(330, 100), x0 = 24, W = 282, X = (i) => x0 + (i * W) / n, y = 54;
    s.add(f.arrow(x0 - 14, y, x0 + W + 16, y), f.arrow(x0 + W + 4, y, x0 - 18, y));
    for (let i = 0; i <= n; i++) s.add(f.line(X(i), y - (etiket[i] != null ? 9 : 6), X(i), y + (etiket[i] != null ? 9 : 6), etiket[i] != null ? "ln" : "thin"));
    Object.keys(etiket).forEach((i) => s.add(f.text(X(+i), y + 26, etiket[i], { size: 12 })));
    Object.keys(isaret).forEach((i) => s.add(f.dot(X(+i), y, 4), f.text(X(+i), y - 16, isaret[i], { size: 13, cls: "b" })));
    if (o.yay) { const [a, b] = o.yay; s.add(f.line(X(a), y + 36, X(b), y + 36, "acc"), f.line(X(a), y + 32, X(a), y + 40, "acc"), f.line(X(b), y + 32, X(b), y + 40, "acc")); }
    return s;
  };
  // kesir modeli: dikdörtgen a × b hücre, boyalı sayısı; ya da daire n dilim
  const dik = (f, sat, sut, boya, o = {}) => {
    const s = f.svg(300, 150), c = Math.min(240 / sut, 110 / sat), x0 = (300 - c * sut) / 2, y0 = 18;
    let k = 0;
    for (let i = 0; i < sat; i++) for (let j = 0; j < sut; j++) { s.add(f.rect(x0 + j * c, y0 + i * c, c, c, k < boya ? "liq" : k < boya + (o.ikinci || 0) ? "liq2" : "obj"), f.rect(x0 + j * c, y0 + i * c, c, c, "thin")); k++; }
    return s;
  };
  const daire = (f, n, boya, o = {}) => f.geoSahne({ noktalar: Object.assign({ _O: [0, 0], _s1: [-1.3, 0], _s2: [1.3, 0] }, ...Array.from({ length: n }, (_, i) => ({ ["_r" + i]: [Math.cos(((90 - (i * 360) / n) * Math.PI) / 180), Math.sin(((90 - (i * 360) / n) * Math.PI) / 180)] }))), dilimler: Array.from({ length: n }, (_, i) => ({ m: "_O", r: 1, a1: 90 - ((i + 1) * 360) / n, a2: 90 - (i * 360) / n, cls: i < boya ? "liq" : i < boya + (o.ikinci || 0) ? "liq2" : "obj" })), cemberler: [{ m: "_O", r: 1 }], kenarlar: Array.from({ length: n }, (_, i) => ["_O", "_r" + i]), w: 220, h: 200 });

  const SEKIL = {
    "mat-9-sayi-dogrusu": [
      (v, f) => dogru(f, 2 * v.n, { 0: f.n(v.a), [v.n]: f.n(v.a + 1) }, { [v.k]: "P" }),
      (v, f) => dogru(f, 2 * v.n, { 0: f.n(v.a), [2 * v.n]: f.n(v.a + 2 * v.h) }, { [v.k]: "P" }),
      (v, f) => dogru(f, 10, { 0: "0", 10: "1" }, { [v.k]: "A", [v.m]: "B" }, { yay: [v.k, v.m] }),
      (v, f) => dogru(f, v.n, { 0: "−" + v.a, [v.n]: f.n(v.b) }, { [v.k]: "Q" }),
      (v, f) => dogru(f, 2 * v.n, { 0: f.n(v.a), [v.n]: f.n(v.a + 1) }, { [v.k]: "R", [v.m]: "S" }),
    ],
    "mat-9-kesir-model": [
      (v, f) => dik(f, v.sat, v.sut, v.p),
      (v, f) => daire(f, v.n, v.p),
      (v, f) => dik(f, v.sat, v.sut, v.p, { ikinci: v.q }),
      (v, f) => daire(f, v.n, v.p, { ikinci: v.q }),
      (v, f) => dik(f, 1, v.n, v.p),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Sayı doğrusunda eş aralıklar ----------
  add({
    id: "mat-9-sayi-dogrusu", topic: "mat-sayilar", level: 1,
    ...K({ a: { min: 1, max: 8 }, n: { min: 4, max: 5 }, k: { min: 1, max: 4 }, x: "a + k / n", d1: "a + k / 10", d2: "a + k / (2 * n)", d3: "a + (k + 1) / n", d4: "a + 1 + k / n" }, ["k < n"],
      T("Şekildeki sayı doğrusunda {a} ile {=a+1} arası eş aralıklara bölünmüştür. P noktasının gösterdiği sayı kaçtır?",
        "On the number line, the part between {a} and {=a+1} is divided into equal steps. Which number does P show?",
        "Auf dem Zahlenstrahl ist die Strecke von {a} bis {=a+1} in gleiche Abschnitte geteilt. Welche Zahl zeigt P?"),
      S(["{a} ile {=a+1} arasında {n} eş aralık var: her biri 1/{n}.", "P, {a} sayısından {k} aralık sağda: {a} + {k}/{n} = {=x:k}."],
        ["There are {n} equal steps from {a} to {=a+1}: each is 1/{n}.", "P is {k} steps to the right of {a}: {a} + {k}/{n} = {=x:k}."],
        ["Von {a} bis {=a+1} gibt es {n} gleiche Abschnitte: jeder ist 1/{n}.", "P liegt {k} Abschnitte rechts von {a}: {a} + {k}/{n} = {=x:k}."]), { kesir: true }),
    // Kurgular: birim aralıkta nokta, iki birimlik aralıkta nokta, iki nokta arası uzaklık, negatiften pozitife, iki noktanın ortası
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, h: { min: 2, max: 5 }, n: { min: 4, max: 6 }, k: { min: 1, max: 11 }, x: "a + k * h / n", d1: "a + k / n", d2: "a + k * h / (2 * n)", d3: "a + (k + 1) * h / n", d4: "a + k * h" }, ["k < 2 * n", "k != n"],
        T("Şekildeki sayı doğrusunda {a} ile {=a+2*h} arası {=2*n} eş aralığa bölünmüştür. P noktasının gösterdiği sayı kaçtır?",
          "On the number line, the part between {a} and {=a+2*h} is divided into {=2*n} equal steps. Which number does P show?",
          "Auf dem Zahlenstrahl ist die Strecke von {a} bis {=a+2*h} in {=2*n} gleiche Abschnitte geteilt. Welche Zahl zeigt P?"),
        S(["Bir aralık = ({=a+2*h} − {a}) / {=2*n} = {=h/n:k}.", "P = {a} + {k} · {=h/n:k} = {=x:k}."],
          ["One step = ({=a+2*h} − {a}) / {=2*n} = {=h/n:k}.", "P = {a} + {k} · {=h/n:k} = {=x:k}."],
          ["Ein Abschnitt = ({=a+2*h} − {a}) / {=2*n} = {=h/n:k}.", "P = {a} + {k} · {=h/n:k} = {=x:k}."]), { kesir: true }),
      K({ k: { min: 1, max: 8 }, m: { min: 2, max: 9 }, x: "(m - k) / 10", d1: "(m + k) / 10", d2: "m - k", d3: "(m - k) / 100", d4: "(m - k + 1) / 10" }, ["m > k"],
        T("Şekilde 0 ile 1 arası 10 eş parçaya bölünmüştür. A ile B noktaları arasındaki uzaklık kaçtır?",
          "In the figure, the part between 0 and 1 is divided into 10 equal parts. What is the distance between A and B?",
          "In der Abbildung ist die Strecke von 0 bis 1 in 10 gleiche Teile geteilt. Wie groß ist der Abstand zwischen A und B?"),
        S(["A = {=k/10}, B = {=m/10} (her parça 0,1).", "|AB| = {=m/10} − {=k/10} = {x}."],
          ["A = {=k/10}, B = {=m/10} (each part is 0.1).", "|AB| = {=m/10} − {=k/10} = {x}."],
          ["A = {=k/10}, B = {=m/10} (jeder Teil ist 0,1).", "|AB| = {=m/10} − {=k/10} = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 2, max: 8 }, n: "2 * (a + b)", k: { min: 1, max: 23 }, x: "-a + k / 2", d1: "-a + k", d2: "a + k / 2", d3: "-a + (k + 1) / 2", d4: "k / 2" }, ["k < n", "x > 0", "k % 2 == 1"],
        T("Şekildeki sayı doğrusunda −{a} ile {b} arasındaki her birim iki eş parçaya ayrılmıştır. Q noktası hangi sayıya karşılık gelir?",
          "On the number line, every unit from −{a} to {b} is split into two equal parts. Which number does Q stand for?",
          "Auf dem Zahlenstrahl ist jede Einheit von −{a} bis {b} in zwei gleiche Teile geteilt. Für welche Zahl steht Q?"),
        S(["Uzunluk {b} − (−{a}) = {=a+b}; {n} aralık var, her biri 1/2.", "Q = −{a} + {k} · 1/2 = {x}."],
          ["Length {b} − (−{a}) = {=a+b}; there are {n} steps, each 1/2.", "Q = −{a} + {k} · 1/2 = {x}."],
          ["Länge {b} − (−{a}) = {=a+b}; es gibt {n} Abschnitte, jeder 1/2.", "Q = −{a} + {k} · 1/2 = {x}."])),
      K({ a: { min: 1, max: 8 }, n: { min: 4, max: 6 }, k: { min: 1, max: 11 }, m: { min: 2, max: 12 }, x: "a + (k + m) / (4 * n)", d1: "a + (m - k) / (2 * n)", d2: "a + (k + m) / (2 * n)", d3: "a + m / (2 * n)", d4: "a + (k + m) / n" }, ["m <= 2 * n", "m > k", "(m - k) % 2 == 0"],
        T("Şekildeki sayı doğrusunda {a} ile {=a+1} arası {=2*n} eş aralığa bölünmüştür. R ile S noktalarının tam ortasındaki sayı kaçtır?",
          "On the number line, the part between {a} and {=a+1} is divided into {=2*n} equal steps. Which number lies exactly halfway between R and S?",
          "Auf dem Zahlenstrahl ist die Strecke von {a} bis {=a+1} in {=2*n} gleiche Abschnitte geteilt. Welche Zahl liegt genau in der Mitte zwischen R und S?"),
        S(["R = {a} + {k}/{=2*n}, S = {a} + {m}/{=2*n}.", "Orta nokta = (R + S) / 2 = {a} + {=k+m}/{=4*n} = {=x:k}."],
          ["R = {a} + {k}/{=2*n}, S = {a} + {m}/{=2*n}.", "Midpoint = (R + S) / 2 = {a} + {=k+m}/{=4*n} = {=x:k}."],
          ["R = {a} + {k}/{=2*n}, S = {a} + {m}/{=2*n}.", "Mittelpunkt = (R + S) / 2 = {a} + {=k+m}/{=4*n} = {=x:k}."]), { kesir: true }),
    ],
  });

  // ---------- 2) Kesir modelleri ----------
  add({
    id: "mat-9-kesir-model", topic: "mat-sayilar", level: 1, kesir: true,
    ...K({ sat: { min: 2, max: 4 }, sut: { min: 3, max: 6 }, N: "sat * sut", p: { min: 1, max: 20 }, x: "p / N", d1: "(N - p) / N", d2: "p / (N - p)", d3: "(p + 1) / N", d4: "p / (N + 1)" }, ["p < N", "2 * p != N"],
      T("Şekildeki dikdörtgen eş karelere bölünmüş ve bir kısmı boyanmıştır. Boyalı kısım bütünün kaçta kaçıdır?",
        "The rectangle is divided into equal squares and part of it is shaded. What fraction of the whole is shaded?",
        "Das Rechteck ist in gleiche Quadrate geteilt, ein Teil ist schraffiert. Welcher Bruchteil des Ganzen ist schraffiert?"),
      S(["Toplam kare: {sat} · {sut} = {N}; boyalı: {p}.", "Kesir: {p}/{N} = {=x:k}."],
        ["Squares in all: {sat} · {sut} = {N}; shaded: {p}.", "Fraction: {p}/{N} = {=x:k}."],
        ["Quadrate insgesamt: {sat} · {sut} = {N}; schraffiert: {p}.", "Bruch: {p}/{N} = {=x:k}."])),
    // Kurgular: boyalı kesir, daire dilimi, iki renkli toplam, boyasız kısım, bütünden parça bulma
    scenarios: [
      {},
      K({ n: { min: 5, max: 12 }, p: { min: 1, max: 11 }, x: "p / n", d1: "(n - p) / n", d2: "p / (n - p)", d3: "1 / n", d4: "(p + 1) / n" }, ["p < n", "2 * p != n", "p != 1"],
        T("Şekildeki daire eş dilimlere ayrılmış ve bir kısmı boyanmıştır. Boyalı kısım dairenin kaçta kaçıdır?",
          "The circle is cut into equal slices and part of it is shaded. What fraction of the circle is shaded?",
          "Der Kreis ist in gleiche Stücke geteilt, ein Teil ist schraffiert. Welcher Bruchteil des Kreises ist schraffiert?"),
        S(["Dilim sayısı {n}, boyalı dilim {p}.", "Kesir {p}/{n} = {=x:k}."],
          ["{n} slices, {p} shaded.", "Fraction {p}/{n} = {=x:k}."],
          ["{n} Stücke, {p} schraffiert.", "Bruch {p}/{n} = {=x:k}."])),
      K({ sat: { min: 2, max: 4 }, sut: { min: 3, max: 6 }, N: "sat * sut", p: { min: 1, max: 10 }, q: { min: 1, max: 10 }, x: "(p + q) / N", d1: "p / N", d2: "(p + q) / (2 * N)", d3: "p * q / N", d4: "(N - p - q) / N" }, ["p + q < N", "p != q", "2 * (p + q) != N"],
        T("Şekildeki dikdörtgenin bir kısmı maviye, bir kısmı sarıya boyanmıştır. Boyalı (mavi ve sarı) kısım bütünün kaçta kaçıdır?",
          "Part of the rectangle is coloured blue and part yellow. What fraction of the whole is coloured (blue and yellow together)?",
          "Ein Teil des Rechtecks ist blau, ein Teil gelb gefärbt. Welcher Bruchteil des Ganzen ist gefärbt (blau und gelb zusammen)?"),
        S(["Mavi {p}/{N}, sarı {q}/{N}.", "Toplam ({p} + {q})/{N} = {=x:k}."],
          ["Blue {p}/{N}, yellow {q}/{N}.", "Total ({p} + {q})/{N} = {=x:k}."],
          ["Blau {p}/{N}, gelb {q}/{N}.", "Zusammen ({p} + {q})/{N} = {=x:k}."])),
      K({ n: { min: 6, max: 12 }, p: { min: 1, max: 6 }, q: { min: 1, max: 6 }, x: "(n - p - q) / n", d1: "(p + q) / n", d2: "(n - p) / n", d3: "(n - q) / n", d4: "1 / n" }, ["p + q < n", "p != q", "2 * (p + q) != n"],
        T("Bir pizzanın eş dilimlerinden mavi boyalı olanları Ece, sarı boyalı olanları Mert yemiştir. Şekle göre pizzanın kaçta kaçı kalmıştır?",
          "Ece ate the blue slices of a pizza cut into equal slices and Mert ate the yellow ones. According to the figure, what fraction of the pizza is left?",
          "Ece hat die blauen gleich großen Pizzastücke gegessen, Mert die gelben. Welcher Bruchteil der Pizza ist laut Abbildung übrig?"),
        S(["Yenen dilim: {p} + {q} = {=p+q}.", "Kalan: ({n} − {=p+q})/{n} = {=x:k}."],
          ["Slices eaten: {p} + {q} = {=p+q}.", "Left: ({n} − {=p+q})/{n} = {=x:k}."],
          ["Gegessene Stücke: {p} + {q} = {=p+q}.", "Übrig: ({n} − {=p+q})/{n} = {=x:k}."])),
      K({ n: { min: 4, max: 9 }, p: { min: 1, max: 8 }, u: { min: 2, max: 12 }, B: "n * u", x: "p * u", d1: "B - p * u", d2: "p * n", d3: "u", d4: "p * u + u" }, ["p < n", "d2 != x"],
        T("Şekildeki şerit eş parçalara bölünmüştür. Şeridin tamamı {B} cm ise boyalı kısmın uzunluğu kaç cm'dir?",
          "The strip is divided into equal parts. If the whole strip is {B} cm long, how long is the shaded part, in cm?",
          "Der Streifen ist in gleiche Teile geteilt. Ist der ganze Streifen {B} cm lang, wie lang ist der schraffierte Teil in cm?"),
        S(["Bir parça {B} / {n} = {u} cm.", "Boyalı {p} parça: {p} · {u} = {x} cm."],
          ["One part is {B} / {n} = {u} cm.", "{p} shaded parts: {p} · {u} = {x} cm."],
          ["Ein Teil ist {B} / {n} = {u} cm.", "{p} schraffierte Teile: {p} · {u} = {x} cm."]), { kesir: false, unit: "cm" }),
    ],
  });
})();
