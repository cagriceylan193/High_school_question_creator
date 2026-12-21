// MATEMATİK · 10. sınıf (Maarif: Analitik İnceleme): doğru parçasını bölen nokta ve ağırlık merkezi (şekilli),
// paralel ve dik doğrular, doğruların kesişimi (#246). Kalıplar TYT'de ve Maarif 10. sınıfta çıkar.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-analitik.js noktaları vektörle ilerleterek, doğruları iki noktadan kurup
// kesişimleri doğrusal sistemle çözerek yeniden hesaplar.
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
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const UZAK = (...e) => e.map((x) => `abs(${x}) >= 2`);   // şekilde nokta adları eksenlere değmesin
  const SG = (v) => `{if:${v} < 0|− {=0-(${v})}|+ {=${v}}}`;
  const KS = (v) => `{if:abs(${v}) == 1|{if:${v} < 0|−|}|{=${v}}}`;   // katsayı: 1 → "", −1 → "−"
  const P2 = (a, b) => `({${a}}, {${b}})`;

  const dik = (u, w, ad) => { const L = Math.hypot(u, w) || 1; return { [ad]: [(14 * w) / L, (14 * u) / L] }; };
  const duzlem = (f, v, N, o = {}) => {
    const xs = Object.values(N).map((p) => p[0]).concat([0]), ys = Object.values(N).map((p) => p[1]).concat([0]);
    return f.geoSahne({ noktalar: N, kenarlar: o.kenarlar || [], isaret: Object.keys(N).filter((k) => k[0] !== "_"), eksen: { xmin: Math.min(...xs) - 1.5, xmax: Math.max(...xs) + 1.5, ymin: Math.min(...ys) - 1.5, ymax: Math.max(...ys) + 1.5 }, konum: o.konum || {}, w: 320, h: 230 });
  };
  const SEKIL = {
    "mat-10-bolen-nokta": [
      (v, f) => duzlem(f, v, { A: [v.x1, v.y1], B: [v.x1 + (v.m + v.n) * v.u, v.y1 + (v.m + v.n) * v.w], P: [v.x1 + v.m * v.u, v.y1 + v.m * v.w] }, { kenarlar: [["A", "B"]], konum: dik(v.u, v.w, "P") }),
      (v, f) => duzlem(f, v, { A: [v.x1, v.y1], B: [v.x1 + (v.m + v.n) * v.u, v.y1 + (v.m + v.n) * v.w], P: [v.x1 + v.m * v.u, v.y1 + v.m * v.w] }, { kenarlar: [{ s: ["A", "B"], kesik: true }], konum: dik(v.u, v.w, "P") }),
      (v, f) => duzlem(f, v, { A: [v.x1, v.y1], M: [v.x1 + v.u, v.y1 + v.w], B: [v.x1 + 2 * v.u, v.y1 + 2 * v.w] }, { kenarlar: [["A", "B"]], konum: dik(v.u, v.w, "M") }),
      (v, f) => duzlem(f, v, { A: [v.x1, v.y1], B: [v.x2, v.y2], C: [v.x3, v.y3], G: [(v.x1 + v.x2 + v.x3) / 3, (v.y1 + v.y2 + v.y3) / 3] }, { kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], konum: { G: [12, 0] } }),
      (v, f) => duzlem(f, v, { A: [v.x1, v.y1], P: [v.x1 + v.u, v.y1 + v.w], B: [v.x1 + 3 * v.u, v.y1 + 3 * v.w] }, { kenarlar: [{ s: ["A", "P"] }, { s: ["P", "B"], kesik: true }], konum: dik(v.u, v.w, "P") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-analitik", grade: 10, ...t }));

  // ---------- 1) Bölen nokta ve ağırlık merkezi ----------
  const BV = { x1: { min: -6, max: 2 }, y1: { min: -5, max: 2 }, u: { min: 1, max: 3 }, w: { values: [-2, -1, 1, 2, 3] }, m: { values: [1, 2, 3] }, n: { values: [1, 2, 3] } };
  add({
    id: "mat-10-bolen-nokta", level: 2,
    ...K({ ...BV, x2: "x1 + (m + n) * u", y2: "y1 + (m + n) * w", x: "x1 + m * u", d1: "x1 + n * u", d2: "(x1 + x2) / 2", d3: "x2 - m * u + 1", d4: "x1 + m * u + 1" },
      ["m != n", "x2 - m * u + 1 != x1 + n * u", ...UZAK("x1", "y1", "x2", "y2", "x1 + m * u", "y1 + m * w")],
      T("Analitik düzlemde A" + P2("x1", "y1") + " ve B" + P2("x2", "y2") + " noktaları veriliyor. [AB] üzerindeki P noktası için |AP| / |PB| = {m}/{n} olduğuna göre P noktasının apsisi kaçtır?",
        "In the coordinate plane, A" + P2("x1", "y1") + " and B" + P2("x2", "y2") + " are given. The point P on [AB] has |AP| / |PB| = {m}/{n}. What is the x-coordinate of P?",
        "In der Koordinatenebene sind A" + P2("x1", "y1") + " und B" + P2("x2", "y2") + " gegeben. Für den Punkt P auf [AB] gilt |AP| / |PB| = {m}/{n}. Wie groß ist die x-Koordinate von P?"),
      S(["|AP| uzunluğu |AB| uzunluğunun {m}/{=m+n} katıdır.", "x = {x1} + ({x2} − ({x1})) · {m}/{=m+n} = {x1} + {=m*u} = {x}."],
        ["P lies {m}/{=m+n} of the way from A to B.", "x = {x1} + ({x2} − ({x1})) · {m}/{=m+n} = {x1} + {=m*u} = {x}."],
        ["P liegt {m}/{=m+n} des Weges von A nach B.", "x = {x1} + ({x2} − ({x1})) · {m}/{=m+n} = {x1} + {=m*u} = {x}."])),
    // Kurgular: apsis, ordinat, orta noktadan uç, ağırlık merkezi, oran ile uç nokta
    scenarios: [
      {},
      K({ ...BV, x2: "x1 + (m + n) * u", y2: "y1 + (m + n) * w", x: "y1 + m * w", d1: "y1 + n * w", d2: "(y1 + y2) / 2", d3: "y2 - n * w + 1", d4: "y1 + m * w - 1" },
        ["m != n", "y2 - n * w + 1 != x", "(y1 + y2) % 2 == 0", ...UZAK("x1", "y1", "x2", "y2", "x1 + m * u", "y1 + m * w")],
        T("Şekildeki A" + P2("x1", "y1") + " ve B" + P2("x2", "y2") + " noktalarını birleştiren doğru parçası üzerindeki P noktası, [AB]'yi A'dan başlayarak {m} : {n} oranında bölüyor. P'nin ordinatı kaçtır?",
          "The point P on the segment joining A" + P2("x1", "y1") + " and B" + P2("x2", "y2") + " in the figure divides [AB], starting from A, in the ratio {m} : {n}. What is the y-coordinate of P?",
          "Der Punkt P auf der Strecke von A" + P2("x1", "y1") + " nach B" + P2("x2", "y2") + " teilt [AB], von A aus, im Verhältnis {m} : {n}. Wie groß ist die y-Koordinate von P?"),
        S(["y = {y1} + ({y2} − ({y1})) · {m}/{=m+n}.", "= {y1} + ({=m*w}) = {x}."],
          ["y = {y1} + ({y2} − ({y1})) · {m}/{=m+n}.", "= {y1} + ({=m*w}) = {x}."],
          ["y = {y1} + ({y2} − ({y1})) · {m}/{=m+n}.", "= {y1} + ({=m*w}) = {x}."])),
      K({ ...BV, mx: "x1 + u", my: "y1 + w", x: "x1 + 2 * u + y1 + 2 * w", d1: "mx + my", d2: "x1 + y1", d3: "2 * mx + 2 * my", d4: "x + 2" },
        ["x != 0", "mx + my != 0", ...UZAK("x1", "y1", "mx", "my", "x1 + 2 * u", "y1 + 2 * w")],
        T("[AB] doğru parçasının orta noktası M" + P2("mx", "my") + " ve A" + P2("x1", "y1") + " olduğuna göre B noktasının koordinatları toplamı kaçtır?",
          "The midpoint of segment [AB] is M" + P2("mx", "my") + " and A is " + P2("x1", "y1") + ". What is the sum of the coordinates of B?",
          "Der Mittelpunkt der Strecke [AB] ist M" + P2("mx", "my") + ", und A ist " + P2("x1", "y1") + ". Wie groß ist die Summe der Koordinaten von B?"),
        S(["M orta nokta: B = 2M − A.", "B = (2 · ({mx}) − ({x1}), 2 · ({my}) − ({y1})) = ({=2*mx-x1}, {=2*my-y1}).", "Toplam = {x}."],
          ["M is the midpoint: B = 2M − A.", "B = (2 · ({mx}) − ({x1}), 2 · ({my}) − ({y1})) = ({=2*mx-x1}, {=2*my-y1}).", "Sum = {x}."],
          ["M ist der Mittelpunkt: B = 2M − A.", "B = (2 · ({mx}) − ({x1}), 2 · ({my}) − ({y1})) = ({=2*mx-x1}, {=2*my-y1}).", "Summe = {x}."])),
      K({ x1: { min: -8, max: -2 }, y1: { min: -6, max: -2 }, x2: { min: 3, max: 9 }, y2: { min: -7, max: -2 }, x3: { min: -4, max: 6 }, y3: { min: 3, max: 9 }, x: "(x1 + x2 + x3) / 3", d1: "2 * x", d2: "(y1 + y2 + y3) / 3", d3: "x1 + x2 + x3", d4: "x + 1" },
        ["(x1 + x2 + x3) % 3 == 0", "(y1 + y2 + y3) % 3 == 0", ...UZAK("x1", "y1", "x2", "y2", "x3", "y3", "(x1 + x2 + x3) / 3", "(y1 + y2 + y3) / 3")],
        T("Köşeleri A" + P2("x1", "y1") + ", B" + P2("x2", "y2") + " ve C" + P2("x3", "y3") + " olan ABC üçgeninin ağırlık merkezi G'nin apsisi kaçtır?",
          "What is the x-coordinate of the centroid G of triangle ABC with vertices A" + P2("x1", "y1") + ", B" + P2("x2", "y2") + " and C" + P2("x3", "y3") + "?",
          "Wie groß ist die x-Koordinate des Schwerpunkts G des Dreiecks ABC mit A" + P2("x1", "y1") + ", B" + P2("x2", "y2") + " und C" + P2("x3", "y3") + "?"),
        S(["Ağırlık merkezi köşelerin ortalamasıdır.", "x = ({x1} + {x2} + {x3}) / 3 = {=x1+x2+x3} / 3 = {x}."],
          ["The centroid is the average of the vertices.", "x = ({x1} + {x2} + {x3}) / 3 = {=x1+x2+x3} / 3 = {x}."],
          ["Der Schwerpunkt ist der Mittelwert der Ecken.", "x = ({x1} + {x2} + {x3}) / 3 = {=x1+x2+x3} / 3 = {x}."])),
      K({ ...BV, px: "x1 + u", py: "y1 + w", x: "x1 + 3 * u", d1: "x1 + 2 * u", d2: "x1 + 4 * u", d3: "px + 1", d4: "x1 - 3 * u" },
        [...UZAK("x1", "y1", "px", "py", "x1 + 3 * u", "y1 + 3 * w")],
        T("A" + P2("x1", "y1") + " ve P" + P2("px", "py") + " noktaları veriliyor. P noktası [AB] üzerinde ve |AP| / |PB| = 1/2 olduğuna göre B noktasının apsisi kaçtır?",
          "A" + P2("x1", "y1") + " and P" + P2("px", "py") + " are given. P lies on [AB] with |AP| / |PB| = 1/2. What is the x-coordinate of B?",
          "Gegeben sind A" + P2("x1", "y1") + " und P" + P2("px", "py") + ". P liegt auf [AB] mit |AP| / |PB| = 1/2. Wie groß ist die x-Koordinate von B?"),
        S(["|AB| = 3|AP|: B, A'dan P yönünde 3 adım ilerdedir.", "x = {x1} + 3 · ({px} − ({x1})) = {x}."],
          ["|AB| = 3|AP|: B is three steps from A in the direction of P.", "x = {x1} + 3 · ({px} − ({x1})) = {x}."],
          ["|AB| = 3|AP|: B liegt drei Schritte von A in Richtung P.", "x = {x1} + 3 · ({px} − ({x1})) = {x}."])),
    ],
  });

  // ---------- 2) Paralel ve dik doğrular ----------
  add({
    id: "mat-10-dogru-paralel-dik", level: 2,
    ...K({ m: { values: [-3, -2, 2, 3] }, n: { min: -6, max: 6 }, k: { min: -3, max: 3 }, p: "m * k", q: { min: -5, max: 6 }, x: "q + p / m", d1: "q - m * p", d2: "q - p / m", d3: "q + m * p", d4: "x + 1" },
      ["k != 0", "n != 0"],
      T("y = {m}x " + SG("n") + " doğrusuna dik olan ve P" + P2("p", "q") + " noktasından geçen doğru y eksenini hangi ordinatlı noktada keser?",
        "A line is perpendicular to y = {m}x " + SG("n") + " and passes through P" + P2("p", "q") + ". At what y-value does it cross the y-axis?",
        "Eine Gerade ist senkrecht zu y = {m}x " + SG("n") + " und geht durch P" + P2("p", "q") + ". Bei welchem y-Wert schneidet sie die y-Achse?"),
      S(["Dik doğruların eğimleri çarpımı −1'dir: yeni eğim −1/({m}).", "y − ({q}) = (−1/{m})(x − ({p})); x = 0 için y = {q} + {p}/{m} = {x}."],
        ["Perpendicular slopes multiply to −1: the new slope is −1/({m}).", "y − ({q}) = (−1/{m})(x − ({p})); for x = 0, y = {q} + {p}/{m} = {x}."],
        ["Senkrechte Steigungen multiplizieren sich zu −1: neue Steigung −1/({m}).", "y − ({q}) = (−1/{m})(x − ({p})); für x = 0 ist y = {q} + {p}/{m} = {x}."])),
    // Kurgular: dik doğrunun y kesişimi, paralellikten parametre, diklikten parametre, dik üçgen köşesi, eğimden ordinat
    scenarios: [
      {},
      K({ b: { values: [1, 2, 4, 8, -1, -2, -4, -8] }, c: { min: 1, max: 9 }, e: { min: 1, max: 9 }, x: "8 / b", d1: "0 - 8 / b", d2: "b / 8", d3: "2 * b", d4: "b" },
        ["abs(b) != 8"],
        T("ax + 2y − {c} = 0 ve 4x {if:b < 0|−|+} {if:abs(b) == 1||{=abs(b)}}y + {e} = 0 doğruları birbirine paralel olduğuna göre a kaçtır?",
          "The lines ax + 2y − {c} = 0 and 4x {if:b < 0|−|+} {if:abs(b) == 1||{=abs(b)}}y + {e} = 0 are parallel. What is a?",
          "Die Geraden ax + 2y − {c} = 0 und 4x {if:b < 0|−|+} {if:abs(b) == 1||{=abs(b)}}y + {e} = 0 sind parallel. Wie groß ist a?"),
        S(["Paralel doğruların eğimleri eşittir: −a/2 = −4/({b}).", "a = 8/({b}) = {x}."],
          ["Parallel lines have equal slopes: −a/2 = −4/({b}).", "a = 8/({b}) = {x}."],
          ["Parallele Geraden haben gleiche Steigungen: −a/2 = −4/({b}).", "a = 8/({b}) = {x}."])),
      K({ a2: { values: [1, 2, 3, 6] }, b1: { values: [2, 3, 6] }, b2: { values: [-3, -2, -1, 1, 2, 3] }, x: "0 - b1 * b2 / a2", d1: "b1 * b2 / a2", d2: "a2 * b2 / b1", d3: "0 - a2 / b1", d4: "b1 + b2" },
        ["(b1 * b2) % a2 == 0", "x != 0", "a2 * b2 % b1 == 0"],
        T("kx + {b1}y − 5 = 0 ve {if:a2 == 1||{a2}}x " + SG("b2") + "y + 7 = 0 doğruları birbirine dik olduğuna göre k kaçtır?",
          "The lines kx + {b1}y − 5 = 0 and {if:a2 == 1||{a2}}x " + SG("b2") + "y + 7 = 0 are perpendicular. What is k?",
          "Die Geraden kx + {b1}y − 5 = 0 und {if:a2 == 1||{a2}}x " + SG("b2") + "y + 7 = 0 stehen senkrecht. Wie groß ist k?"),
        S(["Eğimler −k/{b1} ve −{a2}/({b2}); çarpımları −1 olmalı.", "Buna denk olarak k · {a2} + {b1} · ({b2}) = 0 ⇒ k = {x}."],
          ["The slopes are −k/{b1} and −{a2}/({b2}); their product must be −1.", "Equivalently k · {a2} + {b1} · ({b2}) = 0 ⇒ k = {x}."],
          ["Die Steigungen sind −k/{b1} und −{a2}/({b2}); ihr Produkt muss −1 sein.", "Gleichwertig k · {a2} + {b1} · ({b2}) = 0 ⇒ k = {x}."])),
      K({ ax: { min: -3, max: 2 }, ay: { min: -3, max: 2 }, dx: { values: [1, 2, 3] }, dy: { values: [-3, -2, -1, 1, 2, 3] }, t: { values: [-2, -1, 1, 2] }, cy: "ay + t * dx", x: "ax - t * dy", d1: "ax + t * dy", d2: "ax + dx", d3: "ax - dy", d4: "ax + t * dx" },
        ["t * dy != dy", "x != d4"],
        T("A" + P2("ax", "ay") + ", B({=ax+dx}, {=ay+dy}) ve C(k, {cy}) noktaları veriliyor. ABC üçgeninde A açısı dik olduğuna göre k kaçtır?",
          "A" + P2("ax", "ay") + ", B({=ax+dx}, {=ay+dy}) and C(k, {cy}) are given. In triangle ABC the angle at A is a right angle. What is k?",
          "Gegeben sind A" + P2("ax", "ay") + ", B({=ax+dx}, {=ay+dy}) und C(k, {cy}). Im Dreieck ABC ist der Winkel bei A ein rechter. Wie groß ist k?"),
        S(["AB'nin eğimi {dy}/{dx}; AC'nin eğimi ({cy} − ({ay})) / (k − ({ax})).", "Eğimler çarpımı −1: {dy} · {=t*dx} = −{dx} · (k − ({ax})) ⇒ k = {x}."],
          ["The slope of AB is {dy}/{dx}; the slope of AC is ({cy} − ({ay})) / (k − ({ax})).", "The product is −1: {dy} · {=t*dx} = −{dx} · (k − ({ax})) ⇒ k = {x}."],
          ["Steigung AB: {dy}/{dx}; Steigung AC: ({cy} − ({ay})) / (k − ({ax})).", "Produkt −1: {dy} · {=t*dx} = −{dx} · (k − ({ax})) ⇒ k = {x}."])),
      K({ m: { values: [-3, -2, 2, 3, 4] }, p: { min: -4, max: 3 }, q: { min: -5, max: 5 }, r: { min: 4, max: 8 }, x: "q + m * (r - p)", d1: "q + m * (r + p)", d2: "q - m * (r - p)", d3: "m * r", d4: "x + m" },
        ["r != p"],
        T("Eğimi {m} olan bir doğru P" + P2("p", "q") + " ve Q({r}, t) noktalarından geçmektedir. t kaçtır?",
          "A line with slope {m} passes through P" + P2("p", "q") + " and Q({r}, t). What is t?",
          "Eine Gerade mit Steigung {m} geht durch P" + P2("p", "q") + " und Q({r}, t). Wie groß ist t?"),
        S(["Eğim = (t − ({q})) / ({r} − ({p})) = {m}.", "t = {q} + {m} · {=r-p} = {x}."],
          ["Slope = (t − ({q})) / ({r} − ({p})) = {m}.", "t = {q} + {m} · {=r-p} = {x}."],
          ["Steigung = (t − ({q})) / ({r} − ({p})) = {m}.", "t = {q} + {m} · {=r-p} = {x}."])),
    ],
  });

  // ---------- 3) Doğruların kesişimi ----------
  add({
    id: "mat-10-dogru-kesisim", level: 2,
    ...K({ a: { min: -4, max: 4 }, c: { min: -4, max: 4 }, x: { min: -5, max: 6 }, b: { min: -8, max: 8 }, d: "(a - c) * x + b", d1: "x + 1", d2: "0 - x", d3: "a * x + b", d4: "x - 2" },
      ["a != c", "a != 0", "c != 0", "b != 0", "d != 0", "a * x + b != x + 1", "a * x + b != x - 2", "a * x + b != 0 - x"],
      T("y = " + KS("a") + "x " + SG("b") + " ve y = " + KS("c") + "x " + SG("d") + " doğrularının kesim noktasının apsisi kaçtır?",
        "What is the x-coordinate of the intersection of the lines y = " + KS("a") + "x " + SG("b") + " and y = " + KS("c") + "x " + SG("d") + "?",
        "Wie groß ist die x-Koordinate des Schnittpunkts der Geraden y = " + KS("a") + "x " + SG("b") + " und y = " + KS("c") + "x " + SG("d") + "?"),
      S(["Kesim noktasında iki y değeri eşittir: " + KS("a") + "x " + SG("b") + " = " + KS("c") + "x " + SG("d") + ".", "({=a-c})x = {=d-b} ⇒ x = {x}."],
        ["At the intersection the y values are equal: " + KS("a") + "x " + SG("b") + " = " + KS("c") + "x " + SG("d") + ".", "({=a-c})x = {=d-b} ⇒ x = {x}."],
        ["Im Schnittpunkt sind die y-Werte gleich: " + KS("a") + "x " + SG("b") + " = " + KS("c") + "x " + SG("d") + ".", "({=a-c})x = {=d-b} ⇒ x = {x}."])),
    // Kurgular: apsis, ordinat, eksenlerle üçgen alanı, üç doğrunun ortak noktası, iki doğrunun x eksenini kestiği noktalar
    scenarios: [
      {},
      K({ a: { min: -4, max: 4 }, c: { min: -4, max: 4 }, t: { min: -5, max: 6 }, b: { min: -8, max: 8 }, d: "(a - c) * t + b", x: "a * t + b", d1: "t", d2: "a * t - b", d3: "x + a", d4: "0 - x" },
        ["a != c", "a != 0", "c != 0", "b != 0", "d != 0", "x != 0"],
        T("Grafikleri y = " + KS("a") + "x " + SG("b") + " ve y = " + KS("c") + "x " + SG("d") + " olan iki doğrusal fonksiyon, x'in bir değerinde aynı değeri alıyor. Bu ortak değer kaçtır?",
          "Two linear functions with graphs y = " + KS("a") + "x " + SG("b") + " and y = " + KS("c") + "x " + SG("d") + " take the same value for one value of x. What is this common value?",
          "Zwei lineare Funktionen mit den Graphen y = " + KS("a") + "x " + SG("b") + " und y = " + KS("c") + "x " + SG("d") + " nehmen für einen Wert von x denselben Wert an. Wie groß ist dieser gemeinsame Wert?"),
        S(["" + KS("a") + "x " + SG("b") + " = " + KS("c") + "x " + SG("d") + " ⇒ x = {t}.", "y = {a} · ({t}) " + SG("b") + " = {x}."],
          ["" + KS("a") + "x " + SG("b") + " = " + KS("c") + "x " + SG("d") + " ⇒ x = {t}.", "y = {a} · ({t}) " + SG("b") + " = {x}."],
          ["" + KS("a") + "x " + SG("b") + " = " + KS("c") + "x " + SG("d") + " ⇒ x = {t}.", "y = {a} · ({t}) " + SG("b") + " = {x}."])),
      K({ p: { min: 2, max: 9 }, q: { min: 2, max: 9 }, x: "p * q / 2", d1: "p * q", d2: "p + q", d3: "(p + q) / 2", d4: "x + p" },
        ["(p * q) % 2 == 0", "p != q"],
        T("x/{p} + y/{q} = 1 doğrusu ile koordinat eksenleri arasında kalan üçgenin alanı kaç birimkaredir?",
          "What is the area of the triangle enclosed by the line x/{p} + y/{q} = 1 and the coordinate axes?",
          "Wie groß ist die Fläche des Dreiecks zwischen der Geraden x/{p} + y/{q} = 1 und den Koordinatenachsen?"),
        S(["Doğru eksenleri ({p}, 0) ve (0, {q}) noktalarında keser.", "Alan = {p} · {q} / 2 = {x}."],
          ["The line meets the axes at ({p}, 0) and (0, {q}).", "Area = {p} · {q} / 2 = {x}."],
          ["Die Gerade schneidet die Achsen in ({p}, 0) und (0, {q}).", "Fläche = {p} · {q} / 2 = {x}."]), { unit: "" }),
      K({ u: { min: -3, max: 4 }, v0: { min: -4, max: 6 }, a: { values: [1, 2, 3] }, c: { min: -4, max: 6 }, x: "(v0 - c) / u", d1: "(v0 + c) / u", d2: "0 - x", d3: "x + 1", d4: "v0 - c" },
        ["u != 0", "(v0 - c) % u == 0", "x != 0", "abs(u) != 1", "(v0 + c) % u == 0", "v0 != c"],
        T("y = {if:a == 1||{a}}x " + SG("v0-a*u") + " ve y = {v0} doğruları ile y = kx " + SG("c") + " doğrusu aynı noktadan geçtiğine göre k kaçtır?",
          "The lines y = {if:a == 1||{a}}x " + SG("v0-a*u") + ", y = {v0} and y = kx " + SG("c") + " pass through one common point. What is k?",
          "Die Geraden y = {if:a == 1||{a}}x " + SG("v0-a*u") + ", y = {v0} und y = kx " + SG("c") + " gehen durch einen gemeinsamen Punkt. Wie groß ist k?"),
        S(["İlk iki doğrunun kesimi: {if:a == 1||{a}}x " + SG("v0-a*u") + " = {v0} ⇒ x = {u}; nokta ({u}, {v0}).", "Üçüncü doğru bu noktadan geçer: {v0} = k · ({u}) " + SG("c") + " ⇒ k = {x}."],
          ["The first two lines meet where x = {u}: the point ({u}, {v0}).", "The third line passes through it: {v0} = k · ({u}) " + SG("c") + " ⇒ k = {x}."],
          ["Die ersten beiden schneiden sich bei x = {u}: Punkt ({u}, {v0}).", "Die dritte geht hindurch: {v0} = k · ({u}) " + SG("c") + " ⇒ k = {x}."])),
      K({ a: { values: [1, 2, 3] }, r1: { min: -6, max: -1 }, c: { values: [-3, -2, -1] }, r2: { min: 1, max: 7 }, x: "r2 - r1", d1: "r2 + r1", d2: "abs(a * r1) + abs(c * r2)", d3: "r2 - r1 + 1", d4: "r2 - r1 - 1" },
        ["d2 != x"],
        T("y = {if:a == 1||{a}}x " + SG("0-a*r1") + " ve y = " + KS("c") + "x " + SG("0-c*r2") + " doğrularının x eksenini kestiği noktalar arasındaki uzaklık kaç birimdir?",
          "How far apart are the points where y = {if:a == 1||{a}}x " + SG("0-a*r1") + " and y = " + KS("c") + "x " + SG("0-c*r2") + " cross the x-axis?",
          "Wie weit liegen die Schnittpunkte von y = {if:a == 1||{a}}x " + SG("0-a*r1") + " und y = " + KS("c") + "x " + SG("0-c*r2") + " mit der x-Achse auseinander?"),
        S(["y = 0 yazılır: birinci doğru x = {r1}, ikinci doğru x = {r2} noktasında keser.", "Uzaklık = {r2} − ({r1}) = {x}."],
          ["Put y = 0: the first line crosses at x = {r1}, the second at x = {r2}.", "Distance = {r2} − ({r1}) = {x}."],
          ["y = 0 setzen: die erste schneidet bei x = {r1}, die zweite bei x = {r2}.", "Abstand = {r2} − ({r1}) = {x}."]), { unit: "" }),
    ],
  });
})();
