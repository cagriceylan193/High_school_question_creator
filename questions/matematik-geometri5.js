// MATEMATİK · Geometri 5 (şekilli sorular) — çemberde kuvvet ve uzunluk, dik üçgende Öklid bağıntıları,
// kenarortay ve ağırlık merkezi (#241).
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Şekiller ölçekli değildir; verilenleri ve soruyu gösterir.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-geometri5.js bağımsız olarak (çemberi, noktaları ve doğruları koordinatla kurup
// kesişimleri ve uzunlukları ölçerek) yeniden hesaplar.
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
  const CM = { unit: "cm" }, CM2 = { unit: "cm²" };

  // ---------- şekil yardımcıları ----------
  const cm = (f, x, b = " cm") => f.n(x) + b;
  const rad = (d) => (d * Math.PI) / 180;
  // birim çemberle, P'den θ yönündeki doğrunun kesişimleri (önce yakın/geri, sonra ileri)
  const kes = (P, t) => {
    const u = [Math.cos(rad(t)), Math.sin(rad(t))], b = P[0] * u[0] + P[1] * u[1], c = P[0] * P[0] + P[1] * P[1] - 1, D = Math.sqrt(Math.max(b * b - c, 0));
    const t1 = -b - D, t2 = -b + D;
    return [[P[0] + t1 * u[0], P[1] + t1 * u[1]], [P[0] + t2 * u[0], P[1] + t2 * u[1]]];
  };
  const cember = { cemberler: [{ m: "O", r: 1 }] };
  // Dik üçgen: A dik açılı (sol altta değil, tepede), B solda, C sağda; H yüksekliğin ayağı.
  const dikUcgen = (p, k) => { const h = Math.sqrt(p * k), s = p + k; return { A: [p / s, h / s], B: [0, 0], C: [1, 0], H: [p / s, 0] }; };

  const SEKIL = {
    "mat-ayt-cember-kuvvet": [
      (v, f) => { const P = [0.2, 0.15], [A, B] = kes(P, 200), [C, D] = kes(P, 115);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], P, A, B, C, D }, kenarlar: [["A", "B"], ["C", "D"]], isaret: ["P"], etiket: [{ s: ["P", "A"], et: cm(f, v.a) }, { s: ["P", "B"], et: cm(f, v.b) }, { s: ["P", "C"], et: cm(f, v.c) }, { s: ["P", "D"], et: "x" }], konum: { O: [-10, 12], P: [6, -12] } }); },
      (v, f) => { const P = [2.1, 0.25], [A, B] = kes(P, 203), [C, D] = kes(P, 172);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], P, A, B, C, D }, kenarlar: [["P", "B"], ["P", "D"]], isaret: ["P", "A", "C"], etiket: [{ s: ["P", "A"], et: cm(f, v.a) }, { s: ["A", "B"], et: cm(f, v.e) }, { s: ["P", "C"], et: cm(f, v.c) }, { s: ["C", "D"], et: "x" }], konum: { O: [-10, 12] } }); },
      (v, f) => { const P = [2.0, 0], d = Math.hypot(P[0], P[1]), tt = Math.acos(1 / d), T0 = [Math.cos(tt), Math.sin(tt)], [A, B] = kes(P, 196);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], P, T: T0, A, B }, kenarlar: [["P", "T"], ["P", "B"]], isaret: ["P"], acilar: [{ k: ["O", "T", "P"], dik: true, r: 7 }], etiket: [{ s: ["P", "T"], et: cm(f, v.t) }, { s: ["P", "A"], et: cm(f, v.a) }, { s: ["A", "B"], et: "x" }], konum: { O: [-10, 12] } }); },
      (v, f) => { const s = v.p + v.q, xH = -1 + (2 * v.p) / s, yH = Math.sqrt(1 - xH * xH);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: [-1, 0], B: [1, 0], H: [xH, 0], C: [xH, yH], D: [xH, -yH] }, kenarlar: [["A", "B"], ["C", "D"]], acilar: [{ k: ["B", "H", "C"], dik: true, r: 7 }], etiket: [{ s: ["A", "H"], et: cm(f, v.p), taraf: -1 }, { s: ["H", "B"], et: cm(f, v.q), taraf: -1 }], yazi: [{ p: [0.45, -0.75], et: "|CD| = ?" }], konum: { O: [0, 12], H: [10, 12] } }); },
      (v, f) => { const dd = v.d / v.r, yy = Math.sqrt(1 - dd * dd);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], H: [0, -dd], A: [-yy, -dd], B: [yy, -dd], _R: [Math.cos(rad(40)), Math.sin(rad(40))] }, kenarlar: [["A", "B"], { s: ["O", "H"], kesik: true }, ["O", "_R"]], acilar: [{ k: ["O", "H", "B"], dik: true, r: 7 }], etiket: [{ s: ["O", "H"], et: cm(f, v.d), taraf: 1 }, { s: ["O", "_R"], et: "r = " + cm(f, v.r) }], yazi: [{ p: [0, -dd - 0.42], et: "|AB| = ?" }], konum: { O: [-12, -6], H: [12, 12] } }); },
    ],
    "mat-tyt-oklid": [
      (v, f) => f.geoSahne({ noktalar: dikUcgen(v.p, v.k), dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "H"], kesik: true }], acilar: [{ k: ["B", "A", "C"], dik: true, r: 8 }, { k: ["A", "H", "C"], dik: true, r: 6 }], konum: { H: [0, 14] }, etiket: [{ s: ["B", "H"], et: cm(f, v.p), taraf: -1 }, { s: ["H", "C"], et: cm(f, v.k), taraf: -1 }], yazi: [{ p: [v.p / (v.p + v.k) + 0.05, Math.sqrt(v.p * v.k) / (v.p + v.k) / 2], et: "x" }] }),
      (v, f) => f.geoSahne({ noktalar: dikUcgen(v.p, v.a - v.p), dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "H"], kesik: true }], acilar: [{ k: ["B", "A", "C"], dik: true, r: 8 }, { k: ["A", "H", "C"], dik: true, r: 6 }], konum: { H: [0, 14] }, etiket: [{ s: ["B", "H"], et: cm(f, v.p), taraf: -1 }, { s: ["A", "B"], et: "x" }], yazi: [{ p: [0.5, -0.12], et: "|BC| = " + cm(f, v.a) }] }),
      (v, f) => f.geoSahne({ noktalar: dikUcgen(v.c * v.c, v.b * v.b), dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "H"], kesik: true }], acilar: [{ k: ["B", "A", "C"], dik: true, r: 8 }, { k: ["A", "H", "C"], dik: true, r: 6 }], konum: { H: [0, 14] }, etiket: [{ s: ["A", "B"], et: cm(f, v.c) }, { s: ["A", "C"], et: cm(f, v.b) }], yazi: [{ p: [0.5, -0.14], et: "|AH| = x" }] }),
      (v, f) => f.geoSahne({ noktalar: dikUcgen(v.p, v.k), dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "H"], kesik: true }], acilar: [{ k: ["B", "A", "C"], dik: true, r: 8 }, { k: ["A", "H", "C"], dik: true, r: 6 }], konum: { H: [0, 14] }, etiket: [{ s: ["B", "H"], et: cm(f, v.p), taraf: -1 }, { s: ["H", "C"], et: "x", taraf: -1 }], yazi: [{ p: [v.p / (v.p + v.k) + 0.09, Math.sqrt(v.p * v.k) / (v.p + v.k) / 2], et: cm(f, v.h) }] }),
      (v, f) => f.geoSahne({ noktalar: dikUcgen(v.p, v.a - v.p), dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "H"], kesik: true }], acilar: [{ k: ["B", "A", "C"], dik: true, r: 8 }, { k: ["A", "H", "C"], dik: true, r: 6 }], konum: { H: [0, 14] }, etiket: [{ s: ["B", "H"], et: cm(f, v.p), taraf: -1 }, { s: ["A", "B"], et: cm(f, v.c) }], yazi: [{ p: [0.5, -0.12], et: "|BC| = x" }] }),
    ],
    "mat-tyt-kenarortay": [
      (v, f) => { const t = dikUcgen(v.b * v.b, v.c * v.c), D = [0.5, 0]; t.D = D; delete t.H;
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "D"], kesik: true }], acilar: [{ k: ["B", "A", "C"], dik: true, r: 8 }], esit: [{ s: ["B", "D"], n: 1 }, { s: ["D", "C"], n: 1 }], etiket: [{ s: ["A", "B"], et: cm(f, v.b) }, { s: ["A", "C"], et: cm(f, v.c) }], yazi: [{ p: [0.62, 0.12], et: "x" }] }); },
      (v, f) => { const t = f.ucgenAci(65, 55); t.D = [0.5, 0]; t.G = [(t.A[0] + 1) / 3, t.A[1] / 3];
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["A", "D"], { s: ["B", "G"], kesik: true }, { s: ["C", "G"], kesik: true }], isaret: ["G"], esit: [{ s: ["B", "D"], n: 1 }, { s: ["D", "C"], n: 1 }], yazi: [{ p: [0.5, -0.24], et: "|AD| = " + cm(f, v.m) }], konum: { G: [-6, 16] } }); },
      (v, f) => { const t = f.ucgenKenar(v.a, v.b, v.c), D = [v.a / 2, 0]; t.D = D;
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "D"], kesik: true }], esit: [{ s: ["B", "D"], n: 1 }, { s: ["D", "C"], n: 1 }], etiket: [{ s: ["A", "B"], et: cm(f, v.c) }, { s: ["A", "C"], et: cm(f, v.b) }, { s: ["B", "C"], et: cm(f, v.a) }], konum: { D: [10, -9] } }); },
      (v, f) => { const t = f.ucgenAci(62, 50); t.D = [t.A[0] / 2, t.A[1] / 2]; t.E = [(t.A[0] + 1) / 2, t.A[1] / 2];
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["D", "E"]], esit: [{ s: ["A", "D"], n: 1 }, { s: ["D", "B"], n: 1 }, { s: ["A", "E"], n: 2 }, { s: ["E", "C"], n: 2 }], etiket: [{ s: ["B", "C"], et: cm(f, v.a) }, { s: ["D", "E"], et: "x", taraf: 1 }] }); },
      (v, f) => { const t = f.ucgenAci(58, 52); t.G = [(t.A[0] + 1) / 3, t.A[1] / 3]; t._D = [0.5, 0]; t._E = [t.A[0] / 2, t.A[1] / 2]; t._F = [(t.A[0] + 1) / 2, t.A[1] / 2];
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"], { p: ["G", "B", "C"], cls: "liq" }], kenarlar: [{ s: ["A", "_D"], kesik: true }, { s: ["C", "_E"], kesik: true }, { s: ["B", "_F"], kesik: true }], isaret: ["G"], yazi: [{ p: [0.5, -0.14], et: "A(ABC) = " + cm(f, v.S, " cm²") }], konum: { G: [-6, 16] } }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (grade) => (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-geometri", grade, celdiriciIsaret: true, ...t }));

  // ---------- 1) Zor: çemberde kuvvet ve uzunluklar ----------
  add(11)({
    id: "mat-ayt-cember-kuvvet", level: 3,
    ...K({ a: { min: 2, max: 9 }, c: { min: 2, max: 9 }, x: { min: 2, max: 12 }, b: "c * x / a", d1: "a + b", d2: "a + b - c", d3: "a * c / b", d4: "b * c / a" },
      ["(c * x) % a == 0", "a != c", "b != x", "b <= 30"],
      T("Şekilde çemberin [AB] ve [CD] kirişleri P noktasında kesişiyor. |PA| = {a} cm, |PB| = {b} cm ve |PC| = {c} cm olduğuna göre |PD| = x kaç cm'dir?",
        "In the figure, the chords [AB] and [CD] of the circle meet at P. |PA| = {a} cm, |PB| = {b} cm and |PC| = {c} cm. How many cm is |PD| = x?",
        "In der Abbildung schneiden sich die Sehnen [AB] und [CD] des Kreises in P. |PA| = {a} cm, |PB| = {b} cm und |PC| = {c} cm. Wie viele cm misst |PD| = x?"),
      S(["Çemberin içinde kesişen iki kirişte parçaların çarpımları eşittir: |PA| · |PB| = |PC| · |PD|.", "{a} · {b} = {c} · x ⇒ {=a*b} = {c}x.", "x = {x} cm."],
        ["For two chords crossing inside a circle, the products of the pieces are equal: |PA| · |PB| = |PC| · |PD|.", "{a} · {b} = {c} · x ⇒ {=a*b} = {c}x.", "x = {x} cm."],
        ["Bei zwei sich im Kreis schneidenden Sehnen sind die Produkte der Abschnitte gleich: |PA| · |PB| = |PC| · |PD|.", "{a} · {b} = {c} · x ⇒ {=a*b} = {c}x.", "x = {x} cm."]),
      CM),
    // Kurgular: kesişen kirişler, iki kesen, teğet ve kesen, çapa dik kiriş, merkezden kirişe uzaklık
    scenarios: [
      {},
      K({ a: { min: 2, max: 8 }, e: { min: 2, max: 12 }, c: { min: 2, max: 9 }, PB: "a + e", PD: "a * (a + e) / c", x: "PD - c", d1: "a * e / c", d2: "PD", d3: "e", d4: "a + e - c" },
        ["(a * (a + e)) % c == 0", "PD > c", "c != a"],
        T("Şekilde çemberin dışındaki P noktasından çizilen iki kesen çemberi A, B ve C, D noktalarında kesiyor. |PA| = {a} cm, |AB| = {e} cm ve |PC| = {c} cm olduğuna göre |CD| = x kaç cm'dir?",
          "In the figure, two secants from the outside point P meet the circle at A, B and at C, D. |PA| = {a} cm, |AB| = {e} cm and |PC| = {c} cm. How many cm is |CD| = x?",
          "In der Abbildung schneiden zwei Sekanten vom äußeren Punkt P den Kreis in A, B und in C, D. |PA| = {a} cm, |AB| = {e} cm und |PC| = {c} cm. Wie viele cm misst |CD| = x?"),
        S(["Dışarıdaki noktadan çizilen kesenlerde: |PA| · |PB| = |PC| · |PD|.", "{a} · {PB} = {c} · |PD| ⇒ |PD| = {PD} cm.", "x = |PD| − |PC| = {PD} − {c} = {x} cm. (Sık hata: |AB| · … yazmak.)"],
          ["For secants from an outside point: |PA| · |PB| = |PC| · |PD|.", "{a} · {PB} = {c} · |PD| ⇒ |PD| = {PD} cm.", "x = |PD| − |PC| = {PD} − {c} = {x} cm. (Common mistake: using |AB| in the product.)"],
          ["Für Sekanten von einem äußeren Punkt: |PA| · |PB| = |PC| · |PD|.", "{a} · {PB} = {c} · |PD| ⇒ |PD| = {PD} cm.", "x = |PD| − |PC| = {PD} − {c} = {x} cm. (Häufiger Fehler: |AB| ins Produkt nehmen.)"]),
        CM),
      K({ a: { min: 2, max: 8 }, t: { min: 4, max: 15 }, PB: "t * t / a", x: "PB - a", d1: "t * t / a", d2: "t - a", d3: "t * t - a", d4: "2 * t - a" },
        ["(t * t) % a == 0", "PB > a"],
        T("Şekilde P noktasından çembere çizilen teğet T noktasında değiyor; P'den geçen kesen çemberi A ve B noktalarında kesiyor. |PT| = {t} cm ve |PA| = {a} cm olduğuna göre |AB| = x kaç cm'dir?",
          "In the figure, the tangent from P touches the circle at T, and a secant from P meets the circle at A and B. |PT| = {t} cm and |PA| = {a} cm. How many cm is |AB| = x?",
          "In der Abbildung berührt die Tangente von P den Kreis in T, und eine Sekante durch P schneidet ihn in A und B. |PT| = {t} cm und |PA| = {a} cm. Wie viele cm misst |AB| = x?"),
        S(["Teğet-kesen bağıntısı: |PT|<sup>2</sup> = |PA| · |PB|.", "{=t*t} = {a} · |PB| ⇒ |PB| = {PB} cm.", "x = {PB} − {a} = {x} cm."],
          ["Tangent-secant rule: |PT|<sup>2</sup> = |PA| · |PB|.", "{=t*t} = {a} · |PB| ⇒ |PB| = {PB} cm.", "x = {PB} − {a} = {x} cm."],
          ["Tangenten-Sekanten-Satz: |PT|<sup>2</sup> = |PA| · |PB|.", "{=t*t} = {a} · |PB| ⇒ |PB| = {PB} cm.", "x = {PB} − {a} = {x} cm."]),
        CM),
      K({ h: { min: 2, max: 12 }, p: { min: 1, max: 9 }, q: "h * h / p", x: "2 * h", d1: "h", d2: "p + q", d3: "h * h", d4: "2 * h + 2" },
        ["(h * h) % p == 0", "p < q", "d2 != x", "q <= 32"],
        T("Şekilde [AB] çemberin çapı ve [CD] kirişi bu çapa H noktasında diktir. |AH| = {p} cm ve |HB| = {q} cm olduğuna göre |CD| kaç cm'dir?",
          "In the figure, [AB] is a diameter and the chord [CD] is perpendicular to it at H. |AH| = {p} cm and |HB| = {q} cm. How many cm is |CD|?",
          "In der Abbildung ist [AB] ein Durchmesser, und die Sehne [CD] steht in H senkrecht darauf. |AH| = {p} cm und |HB| = {q} cm. Wie viele cm misst |CD|?"),
        S(["Çapa dik kiriş çap tarafından ortalanır: |CH| = |HD|.", "Kesişen kirişler: |CH| · |HD| = |AH| · |HB| ⇒ |CH|<sup>2</sup> = {p} · {q} = {=h*h}, |CH| = {h}.", "|CD| = 2 · {h} = {x} cm."],
          ["A diameter perpendicular to a chord bisects it: |CH| = |HD|.", "Crossing chords: |CH| · |HD| = |AH| · |HB| ⇒ |CH|<sup>2</sup> = {p} · {q} = {=h*h}, |CH| = {h}.", "|CD| = 2 · {h} = {x} cm."],
          ["Ein Durchmesser senkrecht zu einer Sehne halbiert sie: |CH| = |HD|.", "Sehnensatz: |CH| · |HD| = |AH| · |HB| ⇒ |CH|<sup>2</sup> = {p} · {q} = {=h*h}, |CH| = {h}.", "|CD| = 2 · {h} = {x} cm."]),
        CM),
      K({ u: { min: 1, max: 5 }, k: { min: 1, max: 2 }, d: "k * pick(u, 3, 5, 6, 8, 9)", s: "k * pick(u, 4, 12, 8, 15, 12)", r: "k * pick(u, 5, 13, 10, 17, 15)", x: "2 * s", d1: "s", d2: "2 * (r - d)", d3: "r + d", d4: "2 * r" },
        ["d2 != x", "d3 != x"],
        T("Şekilde yarıçapı {r} cm olan O merkezli çemberin [AB] kirişinin merkeze uzaklığı |OH| = {d} cm'dir. |AB| kaç cm'dir?",
          "In the figure, the circle with centre O has radius {r} cm, and the chord [AB] is |OH| = {d} cm from the centre. How many cm is |AB|?",
          "In der Abbildung hat der Kreis mit Mittelpunkt O den Radius {r} cm, und die Sehne [AB] hat vom Mittelpunkt den Abstand |OH| = {d} cm. Wie viele cm misst |AB|?"),
        S(["Merkezden kirişe inen dikme kirişi ortalar; OHB dik üçgeni oluşur (|OB| = r).", "|HB|<sup>2</sup> = {r}<sup>2</sup> − {d}<sup>2</sup> = {=s*s} ⇒ |HB| = {s}.", "|AB| = 2 · {s} = {x} cm."],
          ["The perpendicular from the centre bisects the chord; OHB is a right triangle (|OB| = r).", "|HB|<sup>2</sup> = {r}<sup>2</sup> − {d}<sup>2</sup> = {=s*s} ⇒ |HB| = {s}.", "|AB| = 2 · {s} = {x} cm."],
          ["Das Lot vom Mittelpunkt halbiert die Sehne; OHB ist rechtwinklig (|OB| = r).", "|HB|<sup>2</sup> = {r}<sup>2</sup> − {d}<sup>2</sup> = {=s*s} ⇒ |HB| = {s}.", "|AB| = 2 · {s} = {x} cm."]),
        CM),
    ],
  });

  // ---------- 2) Orta: dik üçgende Öklid bağıntıları ----------
  add(10)({
    id: "mat-tyt-oklid", level: 2,
    ...K({ h: { min: 2, max: 12 }, p: { min: 1, max: 9 }, k: "h * h / p", x: "h", d1: "h * h", d2: "(p + k) / 2", d3: "p + k", d4: "h + 1" },
      ["(h * h) % p == 0", "p < k", "d2 != x", "k <= 40"],
      T("Şekilde ABC dik üçgeninde m(BAC) = 90° ve [AH] ⊥ [BC]'dir. |BH| = {p} cm ve |HC| = {k} cm olduğuna göre |AH| = x kaç cm'dir?",
        "In the right triangle ABC in the figure, ∠BAC = 90° and [AH] ⊥ [BC]. |BH| = {p} cm and |HC| = {k} cm. How many cm is |AH| = x?",
        "Im rechtwinkligen Dreieck ABC der Abbildung ist ∠BAC = 90° und [AH] ⊥ [BC]. |BH| = {p} cm und |HC| = {k} cm. Wie viele cm misst |AH| = x?"),
      S(["Hipotenüse üzerindeki yükseklik için Öklid bağıntısı: |AH|<sup>2</sup> = |BH| · |HC|.", "x<sup>2</sup> = {p} · {k} = {=h*h}.", "x = {x} cm."],
        ["Euclid's relation for the altitude to the hypotenuse: |AH|<sup>2</sup> = |BH| · |HC|.", "x<sup>2</sup> = {p} · {k} = {=h*h}.", "x = {x} cm."],
        ["Höhensatz: |AH|<sup>2</sup> = |BH| · |HC|.", "x<sup>2</sup> = {p} · {k} = {=h*h}.", "x = {x} cm."]),
      CM),
    // Kurgular: yükseklik, dik kenar, kenarlardan yükseklik, yükseklik ve parçadan öbür parça, dik kenar ve izdüşümden hipotenüs
    scenarios: [
      {},
      K({ c: { min: 3, max: 12 }, p: { min: 1, max: 9 }, a: "c * c / p", x: "c", d1: "c * c", d2: "a - p", d3: "(a + p) / 2", d4: "c + 1" },
        ["(c * c) % p == 0", "a > 2 * p", "d2 != x", "a <= 40", "p >= 2"],
        T("Şekilde ABC dik üçgeninde m(BAC) = 90°, [AH] ⊥ [BC], |BH| = {p} cm ve |BC| = {a} cm'dir. |AB| = x kaç cm'dir?",
          "In the right triangle ABC in the figure, ∠BAC = 90°, [AH] ⊥ [BC], |BH| = {p} cm and |BC| = {a} cm. How many cm is |AB| = x?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist ∠BAC = 90°, [AH] ⊥ [BC], |BH| = {p} cm und |BC| = {a} cm. Wie viele cm misst |AB| = x?"),
        S(["Kathet bağıntısı: |AB|<sup>2</sup> = |BH| · |BC| (dik kenarın karesi = izdüşümü × hipotenüs).", "x<sup>2</sup> = {p} · {a} = {=c*c}.", "x = {x} cm."],
          ["Leg rule: |AB|<sup>2</sup> = |BH| · |BC| (leg squared = its projection × hypotenuse).", "x<sup>2</sup> = {p} · {a} = {=c*c}.", "x = {x} cm."],
          ["Kathetensatz: |AB|<sup>2</sup> = |BH| · |BC|.", "x<sup>2</sup> = {p} · {a} = {=c*c}.", "x = {x} cm."]),
        CM),
      K({ u: { min: 1, max: 5 }, k: { min: 1, max: 3 }, c: "k * pick(u, 3, 5, 6, 8, 9)", b: "k * pick(u, 4, 12, 8, 15, 12)", a: "k * pick(u, 5, 13, 10, 17, 15)", x: "b * c / a", d1: "(b + c) / 2", d2: "a / 2", d3: "b * c / 2", d4: "b * c / (b + c)" },
        [],
        T("Şekilde ABC dik üçgeninde m(BAC) = 90°, [AH] ⊥ [BC], |AB| = {c} cm ve |AC| = {b} cm'dir. |AH| = x kaç cm'dir?",
          "In the right triangle ABC in the figure, ∠BAC = 90°, [AH] ⊥ [BC], |AB| = {c} cm and |AC| = {b} cm. How many cm is |AH| = x?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist ∠BAC = 90°, [AH] ⊥ [BC], |AB| = {c} cm und |AC| = {b} cm. Wie viele cm misst |AH| = x?"),
        S(["Pisagor: |BC| = √({=c*c} + {=b*b}) = {a} cm.", "Alan iki türlü yazılır: |AB| · |AC| = |BC| · |AH|.", "x = {c} · {b} / {a} = {x} cm."],
          ["Pythagoras: |BC| = √({=c*c} + {=b*b}) = {a} cm.", "Write the area two ways: |AB| · |AC| = |BC| · |AH|.", "x = {c} · {b} / {a} = {x} cm."],
          ["Pythagoras: |BC| = √({=c*c} + {=b*b}) = {a} cm.", "Die Fläche auf zwei Arten: |AB| · |AC| = |BC| · |AH|.", "x = {c} · {b} / {a} = {x} cm."]),
        { unit: "cm", kesir: true }),
      K({ h: { min: 2, max: 12 }, p: { min: 1, max: 9 }, k: "h * h / p", x: "k", d1: "h * h", d2: "h - p", d3: "p * h", d4: "k + p" },
        ["(h * h) % p == 0", "p < k", "d2 != x", "k <= 40"],
        T("Şekilde ABC dik üçgeninde m(BAC) = 90°, [AH] ⊥ [BC], |AH| = {h} cm ve |BH| = {p} cm'dir. |HC| = x kaç cm'dir?",
          "In the right triangle ABC in the figure, ∠BAC = 90°, [AH] ⊥ [BC], |AH| = {h} cm and |BH| = {p} cm. How many cm is |HC| = x?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist ∠BAC = 90°, [AH] ⊥ [BC], |AH| = {h} cm und |BH| = {p} cm. Wie viele cm misst |HC| = x?"),
        S(["|AH|<sup>2</sup> = |BH| · |HC|.", "{=h*h} = {p} · x.", "x = {x} cm."],
          ["|AH|<sup>2</sup> = |BH| · |HC|.", "{=h*h} = {p} · x.", "x = {x} cm."],
          ["|AH|<sup>2</sup> = |BH| · |HC|.", "{=h*h} = {p} · x.", "x = {x} cm."]),
        CM),
      K({ c: { min: 3, max: 12 }, p: { min: 1, max: 9 }, a: "c * c / p", x: "a", d1: "c * c", d2: "a - p", d3: "c + p", d4: "2 * c" },
        ["(c * c) % p == 0", "a > 2 * p", "d2 != x", "a <= 40", "p >= 2"],
        T("Şekilde ABC dik üçgeninde m(BAC) = 90°, [AH] ⊥ [BC], |AB| = {c} cm ve |BH| = {p} cm'dir. Hipotenüs |BC| = x kaç cm'dir?",
          "In the right triangle ABC in the figure, ∠BAC = 90°, [AH] ⊥ [BC], |AB| = {c} cm and |BH| = {p} cm. How many cm is the hypotenuse |BC| = x?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist ∠BAC = 90°, [AH] ⊥ [BC], |AB| = {c} cm und |BH| = {p} cm. Wie viele cm misst die Hypotenuse |BC| = x?"),
        S(["|AB|<sup>2</sup> = |BH| · |BC|.", "{=c*c} = {p} · x.", "x = {x} cm."],
          ["|AB|<sup>2</sup> = |BH| · |BC|.", "{=c*c} = {p} · x.", "x = {x} cm."],
          ["|AB|<sup>2</sup> = |BH| · |BC|.", "{=c*c} = {p} · x.", "x = {x} cm."]),
        CM),
    ],
  });

  // ---------- 3) Orta: kenarortay ve ağırlık merkezi ----------
  add(10)({
    id: "mat-tyt-kenarortay", level: 2,
    ...K({ u: { min: 1, max: 5 }, k: { min: 1, max: 3 }, b: "k * pick(u, 3, 5, 6, 8, 9)", c: "k * pick(u, 4, 12, 8, 15, 12)", a: "k * pick(u, 5, 13, 10, 17, 15)", x: "a / 2", d1: "a", d2: "(b + c) / 2", d3: "a / 3", d4: "b * c / a" },
      [],
      T("Şekilde ABC dik üçgeninde m(BAC) = 90°, |AB| = {b} cm, |AC| = {c} cm ve D noktası [BC]'nin orta noktasıdır. |AD| = x kaç cm'dir?",
        "In the right triangle ABC in the figure, ∠BAC = 90°, |AB| = {b} cm, |AC| = {c} cm, and D is the midpoint of [BC]. How many cm is |AD| = x?",
        "Im rechtwinkligen Dreieck ABC der Abbildung ist ∠BAC = 90°, |AB| = {b} cm, |AC| = {c} cm, und D ist der Mittelpunkt von [BC]. Wie viele cm misst |AD| = x?"),
      S(["Pisagor: |BC| = √({=b*b} + {=c*c}) = {a} cm.", "Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır (D, çevrel çemberin merkezidir).", "x = {a} / 2 = {x} cm."],
        ["Pythagoras: |BC| = √({=b*b} + {=c*c}) = {a} cm.", "In a right triangle the median to the hypotenuse is half the hypotenuse (D is the circumcentre).", "x = {a} / 2 = {x} cm."],
        ["Pythagoras: |BC| = √({=b*b} + {=c*c}) = {a} cm.", "Im rechtwinkligen Dreieck ist die Seitenhalbierende zur Hypotenuse halb so lang wie diese (D ist Umkreismittelpunkt).", "x = {a} / 2 = {x} cm."]),
      { unit: "cm", kesir: true }),
    // Kurgular: hipotenüse ait kenarortay, ağırlık merkezinin ayırdığı parça, kenarortay uzunluğu teoremi, orta taban, ağırlık merkezli üçgenin alanı
    scenarios: [
      {},
      K({ t: { min: 2, max: 10 }, m: "3 * t", x: "2 * t", d1: "t", d2: "3 * t / 2", d3: "m", d4: "4 * t" },
        [],
        T("Şekilde G noktası ABC üçgeninin ağırlık merkezi, [AD] kenarortaydır ve |AD| = {m} cm'dir. |AG| kaç cm'dir?",
          "In the figure, G is the centroid of triangle ABC, [AD] is a median and |AD| = {m} cm. How many cm is |AG|?",
          "In der Abbildung ist G der Schwerpunkt des Dreiecks ABC, [AD] eine Seitenhalbierende und |AD| = {m} cm. Wie viele cm misst |AG|?"),
        S(["Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 oranında böler.", "|AG| = (2/3) · {m}.", "{x} cm. (|GD| = {t} cm.)"],
          ["The centroid divides each median in the ratio 2 : 1 from the vertex.", "|AG| = (2/3) · {m}.", "{x} cm. (|GD| = {t} cm.)"],
          ["Der Schwerpunkt teilt jede Seitenhalbierende vom Eckpunkt aus im Verhältnis 2 : 1.", "|AG| = (2/3) · {m}.", "{x} cm. (|GD| = {t} cm.)"]),
        CM),
      K({ u: { min: 1, max: 4 }, a: "pick(u, 6, 8, 10, 12)", b: "pick(u, 5, 7, 9, 11)", c: "pick(u, 7, 9, 11, 13)", x: "(2 * b * b + 2 * c * c - a * a) / 4", d1: "(b * b + c * c - a * a) / 2", d2: "(b * b + c * c) / 2", d3: "(2 * b * b + 2 * c * c + a * a) / 4", d4: "a * a / 4" },
        [],
        T("Şekilde ABC üçgeninde |AB| = {c} cm, |AC| = {b} cm, |BC| = {a} cm ve D noktası [BC]'nin orta noktasıdır. |AD|<sup>2</sup> kaçtır?",
          "In triangle ABC in the figure, |AB| = {c} cm, |AC| = {b} cm, |BC| = {a} cm, and D is the midpoint of [BC]. What is |AD|<sup>2</sup>?",
          "Im Dreieck ABC der Abbildung ist |AB| = {c} cm, |AC| = {b} cm, |BC| = {a} cm, und D ist der Mittelpunkt von [BC]. Wie groß ist |AD|<sup>2</sup>?"),
        S(["Kenarortay teoremi: |AB|<sup>2</sup> + |AC|<sup>2</sup> = 2|AD|<sup>2</sup> + |BC|<sup>2</sup>/2.", "{=c*c} + {=b*b} = 2|AD|<sup>2</sup> + {=a*a/2}.", "|AD|<sup>2</sup> = {x}."],
          ["Median theorem: |AB|<sup>2</sup> + |AC|<sup>2</sup> = 2|AD|<sup>2</sup> + |BC|<sup>2</sup>/2.", "{=c*c} + {=b*b} = 2|AD|<sup>2</sup> + {=a*a/2}.", "|AD|<sup>2</sup> = {x}."],
          ["Satz über die Seitenhalbierende: |AB|<sup>2</sup> + |AC|<sup>2</sup> = 2|AD|<sup>2</sup> + |BC|<sup>2</sup>/2.", "{=c*c} + {=b*b} = 2|AD|<sup>2</sup> + {=a*a/2}.", "|AD|<sup>2</sup> = {x}."]),
        { kesir: true }),
      K({ a: { min: 6, max: 30 }, x: "a / 2", d1: "a", d2: "a / 3", d3: "2 * a / 3", d4: "a / 4" },
        ["a % 2 == 0"],
        T("Şekilde D ve E noktaları ABC üçgeninin [AB] ve [AC] kenarlarının orta noktalarıdır. |BC| = {a} cm olduğuna göre |DE| = x kaç cm'dir?",
          "In the figure, D and E are the midpoints of sides [AB] and [AC] of triangle ABC. |BC| = {a} cm. How many cm is |DE| = x?",
          "In der Abbildung sind D und E die Mittelpunkte der Seiten [AB] und [AC] des Dreiecks ABC. |BC| = {a} cm. Wie viele cm misst |DE| = x?"),
        S(["İki kenarın orta noktalarını birleştiren doğru parçası (orta taban) üçüncü kenara paraleldir.", "Uzunluğu üçüncü kenarın yarısıdır.", "x = {a} / 2 = {x} cm."],
          ["The segment joining the midpoints of two sides (the midsegment) is parallel to the third side.", "Its length is half of the third side.", "x = {a} / 2 = {x} cm."],
          ["Die Verbindung der Mittelpunkte zweier Seiten (Mittellinie) ist parallel zur dritten Seite.", "Sie ist halb so lang wie die dritte Seite.", "x = {a} / 2 = {x} cm."]),
        CM),
      K({ t: { min: 4, max: 30 }, S: "6 * t", x: "2 * t", d1: "3 * t", d2: "t", d3: "S / 4", d4: "4 * t" },
        [],
        T("Şekilde G noktası ABC üçgeninin ağırlık merkezidir ve ABC üçgeninin alanı {S} cm²'dir. GBC üçgeninin alanı kaç cm²'dir?",
          "In the figure, G is the centroid of triangle ABC, and the area of ABC is {S} cm². How many cm² is the area of triangle GBC?",
          "In der Abbildung ist G der Schwerpunkt des Dreiecks ABC; ABC hat den Flächeninhalt {S} cm². Wie viele cm² misst das Dreieck GBC?"),
        S(["Kenarortaylar üçgeni eşit alanlı 6 küçük üçgene böler.", "GBC üçgeni bunlardan 2 tanesini içerir: alanın 1/3'ü.", "{S} / 3 = {x} cm²."],
          ["The medians cut the triangle into 6 small triangles of equal area.", "Triangle GBC contains 2 of them: one third of the area.", "{S} / 3 = {x} cm²."],
          ["Die Seitenhalbierenden teilen das Dreieck in 6 flächengleiche kleine Dreiecke.", "Das Dreieck GBC enthält 2 davon: ein Drittel der Fläche.", "{S} / 3 = {x} cm²."]),
        CM2),
    ],
  });
})();
