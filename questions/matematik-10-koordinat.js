// MATEMATİK · 10. sınıf (Maarif MAT.10 Analitik geometri): koordinatları verilen çokgenlerin alanı ve paralel iki doğru
// arasındaki uzaklık (şekilli) (#249). Kalıplar TYT'de ve Maarif 10. sınıfta (_mufredat-matematik.js: 10) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-koordinat.js alanları birim karelere bölünmüş ızgarada noktaları
// sayarak (Pick), uzaklıkları bir doğru üzerindeki noktadan diğerine en kısa uzaklığı tarayarak yeniden hesaplar.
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
  const P2 = (a, b) => "({" + a + "}, {" + b + "})";

  // ---------- şekil yardımcıları ----------
  const sahne = (f, N, o = {}) => {
    const xs = Object.values(N).map((p) => p[0]), ys = Object.values(N).map((p) => p[1]);
    return f.geoSahne({ noktalar: N, kenarlar: o.kenarlar || [], dolgu: o.dolgu || [], isaret: Object.keys(N).filter((k) => k[0] !== "_"), yazi: o.yazi || [], konum: o.konum || {}, acilar: o.acilar || [],
      eksen: { xmin: Math.min(0, ...xs) - 1, xmax: Math.max(0, ...xs) + 1, ymin: Math.min(0, ...ys) - 1, ymax: Math.max(0, ...ys) + 1 }, w: 300, h: 230 });
  };
  const cokgen = (f, adlar, N, o = {}) => sahne(f, N, { ...o, dolgu: [{ p: adlar, cls: "liq" }], kenarlar: [...adlar.map((a, i) => [a, adlar[(i + 1) % adlar.length]]), ...(o.ekKenar || [])] });
  // paralel doğrular 3x + 4y = c1 ve c2 (şematik: eğim −3/4)
  const paralel = (f, o) => {
    const N = { _a1: [-1, 3.25], _a2: [5, -1.25], _b1: [-1, 5.75], _b2: [5, 1.25], _H1: [1.6, 1.3], _H2: [2.8, 2.9] };
    return f.geoSahne({ noktalar: N, kenarlar: [["_a1", "_a2"], ["_b1", "_b2"], ...(o.dik ? [{ s: ["_H1", "_H2"], kesik: true }] : [])], dolgu: o.dolgu || [], yazi: o.yazi || [], acilar: o.dik ? [{ k: ["_a2", "_H1", "_H2"], dik: true, r: 7 }] : [],
      eksen: { xmin: -1.4, xmax: 8.6, ymin: -1.7, ymax: 6.1 }, w: 330, h: 220 });
  };

  const SEKIL = {
    "mat-10-koordinat-alan": [
      (v, f) => cokgen(f, ["A", "B", "C"], { A: [v.x1, v.y1], B: [v.x2, v.y1], C: [v.x3, v.y3] }),
      (v, f) => cokgen(f, ["A", "B", "C", "D"], { A: [0, 0], B: [v.p, 0], C: [v.q, v.h], D: [0, v.h] }, { konum: { A: [-10, 10], B: [0, 14] } }),
      (v, f) => cokgen(f, ["A", "B", "C"], { A: [v.x1, 0], B: [v.x1 + v.b, 0], C: [v.u, v.k], _H: [v.u, 0] }, { konum: { A: [0, 14], B: [0, 14] }, ekKenar: [{ s: ["C", "_H"], kesik: true }] }),
      (v, f) => cokgen(f, ["A", "B", "C", "D"], { A: [v.ax, v.ay], B: [v.ax + v.p, v.ay], C: [v.ax + v.p + v.q, v.ay + v.r], D: [v.ax + v.q, v.ay + v.r], _H: [v.ax + v.q, v.ay] }, { ekKenar: [{ s: ["D", "_H"], kesik: true }] }),
      (v, f) => {
        return sahne(f, { A: [-v.n, 0], B: [v.c, 0], C: [0, v.n] }, { dolgu: [{ p: ["A", "B", "C"], cls: "liq" }], kenarlar: [["A", "C"], ["C", "B"]], yazi: [{ p: [-v.n * 0.6, v.n * 0.62], et: "y = x + " + v.n }], konum: { C: [12, -4], A: [0, 14], B: [0, 14] } }); },
    ],
    "mat-10-paralel-uzaklik": [
      (v, f) => paralel(f, { dik: true, yazi: [{ p: [6.7, -1.25], et: "3x + 4y = " + f.n(v.c1) }, { p: [6.7, 1.25], et: "3x + 4y = " + f.n(v.c2) }, { p: [2.5, 1.9], et: "?" }] }),
      (v, f) => paralel(f, { dik: true, yazi: [{ p: [6.7, -1.25], et: "y = −3x/4 + " + v.n1 }, { p: [6.7, 1.25], et: "y = −3x/4 + " + v.n2 }] }),
      (v, f) => paralel(f, { dik: true, yazi: [{ p: [6.7, -1.25], et: "3x + 4y = " + f.n(v.c1) }, { p: [6.7, 1.25], et: "3x + 4y = c" }, { p: [2.55, 1.9], et: f.n(v.d) }] }),
      (v, f) => { const N = { _a1: [-1, 3.25], _a2: [5, -1.25], _b1: [-1, 5.75], _b2: [5, 1.25], _K1: [0.4, 2.2], _K2: [2.0, 1.0], _K3: [3.2, 2.6], _K4: [1.6, 3.8] };
        return f.geoSahne({ noktalar: N, kenarlar: [["_a1", "_a2"], ["_b1", "_b2"], ["_K1", "_K2"], ["_K2", "_K3"], ["_K3", "_K4"], ["_K4", "_K1"]], dolgu: [{ p: ["_K1", "_K2", "_K3", "_K4"], cls: "liq" }], yazi: [{ p: [6.7, -1.25], et: "3x + 4y = " + f.n(v.c1) }, { p: [6.7, 1.25], et: "3x + 4y = " + f.n(v.c2) }], eksen: { xmin: -1.4, xmax: 8.6, ymin: -1.7, ymax: 6.1 }, w: 330, h: 220 }); },
      (v, f) => paralel(f, { dik: true, dolgu: [{ p: ["_a1", "_a2", "_b2", "_b1"], cls: "liq" }], yazi: [{ p: [2.5, 1.9], et: "?" }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-analitik", grade: 10, ...t }));

  // ---------- 1) Koordinatlarla alan ----------
  add({
    id: "mat-10-koordinat-alan", level: 1,
    ...K({ x1: { min: 1, max: 3 }, y1: { min: 2, max: 3 }, w: { min: 3, max: 7 }, x2: "x1 + w", x3: { min: 2, max: 8 }, y3: { min: 4, max: 9 }, x: "w * (y3 - y1) / 2", d1: "w * (y3 - y1)", d2: "w * y3 / 2", d3: "w + y3 - y1", d4: "w * (y3 - y1) / 2 + w" },
      ["y3 - y1 >= 2", "x3 != x1", "x3 != x2"],
      T("Analitik düzlemde köşeleri A" + P2("x1", "y1") + ", B" + P2("x2", "y1") + " ve C" + P2("x3", "y3") + " olan ABC üçgeninin alanı kaç birimkaredir?",
        "What is the area, in square units, of triangle ABC with vertices A" + P2("x1", "y1") + ", B" + P2("x2", "y1") + " and C" + P2("x3", "y3") + "?",
        "Wie groß ist der Flächeninhalt des Dreiecks ABC mit den Ecken A" + P2("x1", "y1") + ", B" + P2("x2", "y1") + " und C" + P2("x3", "y3") + "?"),
      S(["[AB] yataydır: |AB| = {x2} − {x1} = {w}.", "C'nin [AB] doğrusuna uzaklığı yüksekliktir: {y3} − {y1} = {=y3-y1}.", "Alan = {w} · {=y3-y1} / 2 = {x}."],
        ["[AB] is horizontal: |AB| = {x2} − {x1} = {w}.", "The height is the distance from C to line AB: {y3} − {y1} = {=y3-y1}.", "Area = {w} · {=y3-y1} / 2 = {x}."],
        ["[AB] ist waagerecht: |AB| = {x2} − {x1} = {w}.", "Die Höhe ist der Abstand von C zur Geraden AB: {y3} − {y1} = {=y3-y1}.", "Fläche = {w} · {=y3-y1} / 2 = {x}."])),
    // Kurgular: yatay tabanlı üçgen, dik yamuk, alandan köşe, paralelkenar, doğrularla x ekseni arasındaki üçgen
    scenarios: [
      {},
      K({ p: { min: 3, max: 9 }, q: { min: 2, max: 9 }, h: { min: 2, max: 7 }, x: "(p + q) * h / 2", d1: "(p + q) * h", d2: "p * h", d3: "q * h", d4: "(p + q + h) / 2 * 2" },
        ["p != q", "((p + q) * h) % 2 == 0"],
        T("Köşeleri A(0, 0), B({p}, 0), C({q}, {h}) ve D(0, {h}) olan dörtgenin alanı kaç birimkaredir?",
          "What is the area, in square units, of the quadrilateral with vertices A(0, 0), B({p}, 0), C({q}, {h}) and D(0, {h})?",
          "Wie groß ist der Flächeninhalt des Vierecks mit den Ecken A(0, 0), B({p}, 0), C({q}, {h}) und D(0, {h})?"),
        S(["[AB] ve [DC] yataydır, yani paraleldir: ABCD bir dik yamuktur.", "Tabanlar {p} ve {q}, yükseklik {h}.", "Alan = ({p} + {q}) · {h} / 2 = {x}."],
          ["[AB] and [DC] are both horizontal, hence parallel: ABCD is a right trapezium.", "The bases are {p} and {q}, the height is {h}.", "Area = ({p} + {q}) · {h} / 2 = {x}."],
          ["[AB] und [DC] sind waagerecht, also parallel: ABCD ist ein rechtwinkliges Trapez.", "Die Grundseiten sind {p} und {q}, die Höhe {h}.", "Fläche = ({p} + {q}) · {h} / 2 = {x}."])),
      K({ x1: { min: 1, max: 4 }, b: { min: 2, max: 8 }, k: { min: 2, max: 9 }, u: { min: 1, max: 8 }, A: "b * k / 2", x: "k", d1: "2 * k", d2: "A / b", d3: "k + 1", d4: "b" },
        ["(b * k) % 2 == 0", "b != k", "d2 != k"],
        T("A({x1}, 0), B({=x1+b}, 0) ve C({u}, k) noktaları veriliyor (k &gt; 0). ABC üçgeninin alanı {A} birimkare olduğuna göre k kaçtır?",
          "The points A({x1}, 0), B({=x1+b}, 0) and C({u}, k) are given (k &gt; 0). The area of triangle ABC is {A} square units. What is k?",
          "Gegeben sind A({x1}, 0), B({=x1+b}, 0) und C({u}, k) mit k &gt; 0. Das Dreieck ABC hat den Flächeninhalt {A}. Wie groß ist k?"),
        S(["Taban x ekseninde: |AB| = {b}.", "Yükseklik C'nin ordinatıdır: k.", "{b} · k / 2 = {A} ⇒ k = {x}."],
          ["The base lies on the x-axis: |AB| = {b}.", "The height is the y-coordinate of C: k.", "{b} · k / 2 = {A} ⇒ k = {x}."],
          ["Die Grundseite liegt auf der x-Achse: |AB| = {b}.", "Die Höhe ist die y-Koordinate von C: k.", "{b} · k / 2 = {A} ⇒ k = {x}."])),
      K({ ax: { min: 1, max: 3 }, ay: { min: 1, max: 3 }, p: { min: 3, max: 7 }, q: { min: 1, max: 3 }, r: { min: 2, max: 6 }, x: "p * r", d1: "p * r / 2", d2: "(p + q) * r", d3: "p * (r + q)", d4: "p + r" },
        ["p != r"],
        T("ABCD paralelkenarının köşeleri A({ax}, {ay}), B({=ax+p}, {ay}), C({=ax+p+q}, {=ay+r}) ve D({=ax+q}, {=ay+r}) noktalarıdır. Paralelkenarın alanı kaç birimkaredir?",
          "The parallelogram ABCD has vertices A({ax}, {ay}), B({=ax+p}, {ay}), C({=ax+p+q}, {=ay+r}) and D({=ax+q}, {=ay+r}). What is its area in square units?",
          "Das Parallelogramm ABCD hat die Ecken A({ax}, {ay}), B({=ax+p}, {ay}), C({=ax+p+q}, {=ay+r}) und D({=ax+q}, {=ay+r}). Wie groß ist sein Flächeninhalt?"),
        S(["Taban [AB] yatay: |AB| = {p}.", "Yükseklik, [AB] ile [DC] arasındaki dikey uzaklık: {=ay+r} − {ay} = {r}.", "Alan = {p} · {r} = {x}; eğik kenar uzunluğu gerekmez."],
          ["Base [AB] is horizontal: |AB| = {p}.", "The height is the vertical gap between [AB] and [DC]: {=ay+r} − {ay} = {r}.", "Area = {p} · {r} = {x}; the slanted side is not needed."],
          ["Die Grundseite [AB] ist waagerecht: |AB| = {p}.", "Die Höhe ist der senkrechte Abstand zwischen [AB] und [DC]: {=ay+r} − {ay} = {r}.", "Fläche = {p} · {r} = {x}; die schräge Seite wird nicht gebraucht."])),
      K({ n: { min: 2, max: 8 }, m: { min: 1, max: 1 }, c: { min: 2, max: 9 }, x: "(n + c) * n / 2", d1: "(n + c) * n", d2: "n * n / 2", d3: "c * n / 2", d4: "(n + c) / 2" },
        ["c != n", "((n + c) * n) % 2 == 0"],
        T("y = x + {n} doğrusu, C(0, {n}) ile B({c}, 0) noktalarından geçen doğru ve x ekseni arasında kalan üçgenin alanı kaç birimkaredir?",
          "What is the area, in square units, of the triangle bounded by the line y = x + {n}, the line through C(0, {n}) and B({c}, 0), and the x-axis?",
          "Wie groß ist die Fläche des Dreiecks, das von der Geraden y = x + {n}, der Geraden durch C(0, {n}) und B({c}, 0) und der x-Achse begrenzt wird?"),
        S(["y = x + {n} doğrusu x eksenini A(−{n}, 0), y eksenini C(0, {n}) noktasında keser.", "İkinci doğru da C(0, {n}) noktasından geçer ve x eksenini B({c}, 0) noktasında keser.", "Taban |AB| = {c} + {n} = {=c+n}, yükseklik {n}: Alan = {=c+n} · {n} / 2 = {x}."],
          ["The line y = x + {n} meets the x-axis at A(−{n}, 0) and the y-axis at C(0, {n}).", "The second line also passes through C(0, {n}) and meets the x-axis at B({c}, 0).", "Base |AB| = {c} + {n} = {=c+n}, height {n}: Area = {=c+n} · {n} / 2 = {x}."],
          ["Die Gerade y = x + {n} schneidet die x-Achse in A(−{n}, 0) und die y-Achse in C(0, {n}).", "Die zweite Gerade geht ebenfalls durch C(0, {n}) und schneidet die x-Achse in B({c}, 0).", "Grundseite |AB| = {c} + {n} = {=c+n}, Höhe {n}: Fläche = {=c+n} · {n} / 2 = {x}."])),
    ],
  });

  // ---------- 2) Paralel doğrular arası uzaklık ----------
  add({
    id: "mat-10-paralel-uzaklik", level: 2,
    ...K({ c1: { min: -20, max: 10 }, d: { min: 1, max: 6 }, c2: "c1 + 5 * d", x: "d", d1: "5 * d", d2: "5 * d / 7", d3: "d + 1", d4: "2 * d" },
      ["c1 != 0", "c2 != 0"],
      T("3x + 4y = {c1} ve 3x + 4y = {c2} doğruları arasındaki uzaklık kaç birimdir?",
        "How far apart are the lines 3x + 4y = {c1} and 3x + 4y = {c2}?",
        "Wie weit liegen die Geraden 3x + 4y = {c1} und 3x + 4y = {c2} auseinander?"),
      S(["Doğrular paraleldir (katsayılar aynı).", "Uzaklık = |c₂ − c₁| / √(3² + 4²) = |{c2} − ({c1})| / 5.", "= {=5*d} / 5 = {x}."],
        ["The lines are parallel (same coefficients).", "Distance = |c₂ − c₁| / √(3² + 4²) = |{c2} − ({c1})| / 5.", "= {=5*d} / 5 = {x}."],
        ["Die Geraden sind parallel (gleiche Koeffizienten).", "Abstand = |c₂ − c₁| / √(3² + 4²) = |{c2} − ({c1})| / 5.", "= {=5*d} / 5 = {x}."])),
    // Kurgular: genel biçim, eğim-kesişim biçimi, uzaklıktan sabit, aralarındaki kare, şerit genişliği
    scenarios: [
      {},
      K({ n1: { min: 1, max: 5 }, t: { min: 1, max: 2 }, d: "4 * t", n2: "n1 + 5 * d / 4", x: "d", d1: "n2 - n1", d2: "5 * d", d3: "d + 1", d4: "4 * d / 5" },
        [],
        T("y = −(3/4)x + {n1} ve y = −(3/4)x + {=n1+5*d/4} doğruları arasındaki uzaklık kaç birimdir?",
          "How far apart are the lines y = −(3/4)x + {n1} and y = −(3/4)x + {=n1+5*d/4}?",
          "Wie weit liegen die Geraden y = −(3/4)x + {n1} und y = −(3/4)x + {=n1+5*d/4} auseinander?"),
        S(["4 ile çarpıp genel biçime getirelim: 3x + 4y = {=4*n1} ve 3x + 4y = {=4*n1+5*d}.", "Uzaklık = |{=4*n1+5*d} − {=4*n1}| / 5 = {x}."],
          ["Multiply by 4 to get the general form: 3x + 4y = {=4*n1} and 3x + 4y = {=4*n1+5*d}.", "Distance = |{=4*n1+5*d} − {=4*n1}| / 5 = {x}."],
          ["Mit 4 multiplizieren ergibt die allgemeine Form: 3x + 4y = {=4*n1} und 3x + 4y = {=4*n1+5*d}.", "Abstand = |{=4*n1+5*d} − {=4*n1}| / 5 = {x}."])),
      K({ c1: { min: 1, max: 15 }, d: { min: 1, max: 6 }, x: "c1 + 5 * d", d1: "c1 + d", d2: "5 * d", d3: "c1 + 5 * d + 5", d4: "c1 + 25 * d" },
        [],
        T("3x + 4y = {c1} doğrusuna paralel olan ve ondan {d} birim uzaklıkta bulunan 3x + 4y = c doğrusu için c &gt; {c1} olduğuna göre c kaçtır?",
          "The line 3x + 4y = c is parallel to 3x + 4y = {c1} and lies {d} units from it, with c &gt; {c1}. What is c?",
          "Die Gerade 3x + 4y = c ist parallel zu 3x + 4y = {c1} und hat von ihr den Abstand {d}, mit c &gt; {c1}. Wie groß ist c?"),
        S(["|c − {c1}| / 5 = {d} ⇒ |c − {c1}| = {=5*d}.", "c &gt; {c1} olduğundan c = {c1} + {=5*d} = {x}."],
          ["|c − {c1}| / 5 = {d} ⇒ |c − {c1}| = {=5*d}.", "Since c &gt; {c1}, c = {c1} + {=5*d} = {x}."],
          ["|c − {c1}| / 5 = {d} ⇒ |c − {c1}| = {=5*d}.", "Wegen c &gt; {c1} ist c = {c1} + {=5*d} = {x}."])),
      K({ c1: { min: 1, max: 10 }, d: { min: 1, max: 6 }, c2: "c1 + 5 * d", x: "d * d", d1: "d", d2: "4 * d", d3: "25 * d * d", d4: "2 * d * d" },
        ["d >= 2"],
        T("Bir karenin iki karşılıklı kenarı 3x + 4y = {c1} ve 3x + 4y = {c2} doğruları üzerindedir. Bu karenin alanı kaç birimkaredir?",
          "Two opposite sides of a square lie on the lines 3x + 4y = {c1} and 3x + 4y = {c2}. What is the area of the square in square units?",
          "Zwei gegenüberliegende Seiten eines Quadrats liegen auf den Geraden 3x + 4y = {c1} und 3x + 4y = {c2}. Wie groß ist der Flächeninhalt des Quadrats?"),
        S(["Karenin kenarı, iki paralel doğru arasındaki uzaklıktır: ({c2} − {c1}) / 5 = {d}.", "Alan = {d}² = {x}."],
          ["The side of the square is the distance between the parallel lines: ({c2} − {c1}) / 5 = {d}.", "Area = {d}² = {x}."],
          ["Die Seite des Quadrats ist der Abstand der parallelen Geraden: ({c2} − {c1}) / 5 = {d}.", "Fläche = {d}² = {x}."])),
      K({ c1: { min: 2, max: 20 }, d: { min: 2, max: 9 }, c2: "c1 + 5 * d", x: "d", d1: "5 * d", d2: "d + 1", d3: "d + 2", d4: "d * d" },
        ["d4 != x"],
        T("Bir şehir planında bir yolun iki kenarı, birimi metre olan bir koordinat sisteminde 3x + 4y = {c1} ve 3x + 4y = {c2} doğrularıyla gösteriliyor. Yolun genişliği kaç metredir?",
          "On a city map using a coordinate system in metres, the two edges of a road are the lines 3x + 4y = {c1} and 3x + 4y = {c2}. How wide is the road in metres?",
          "Auf einem Stadtplan mit einem Koordinatensystem in Metern sind die Ränder einer Straße die Geraden 3x + 4y = {c1} und 3x + 4y = {c2}. Wie breit ist die Straße in Metern?"),
        S(["Yolun genişliği iki kenar arasındaki dik uzaklıktır.", "|{c2} − {c1}| / √(3² + 4²) = {=5*d} / 5 = {x} m."],
          ["The width of the road is the perpendicular distance between the edges.", "|{c2} − {c1}| / √(3² + 4²) = {=5*d} / 5 = {x} m."],
          ["Die Straßenbreite ist der senkrechte Abstand der Ränder.", "|{c2} − {c1}| / √(3² + 4²) = {=5*d} / 5 = {x} m."])),
    ],
  });
})();
