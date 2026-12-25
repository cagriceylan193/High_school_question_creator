// MATEMATİK · 9. sınıf (Maarif MAT.9.5 Eşlik ve benzerlik, üçgenler): temel orantı (Tales), iç teğet çember,
// kenar-açı bağıntısı, eş üçgenler (şekilli) (#246). Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Şekiller ölçekli değildir; verilenleri ve soruyu gösterir.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-ucgen.js üçgenleri koordinatla kurup uzunlukları, alanları ve teğet noktalarını ölçerek yeniden hesaplar.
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
  const DER = { unit: "°" };

  // ---------- şekil yardımcıları ----------
  const ara = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const UCG = { A: [2, 4], B: [0, 0], C: [6, 0] };
  // DE ∥ BC; D, E kenarları m : n oranında böler
  const tales = (f, m, n, o) => {
    const t = m / (m + n), D = ara(UCG.A, UCG.B, t), E = ara(UCG.A, UCG.C, t);
    return f.geoSahne({ noktalar: { ...UCG, D, E }, dolgu: o.dolgu || [], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["D", "E"]], acilar: o.acilar || [], etiket: o.etiket || [], yazi: o.yazi || [], konum: { D: [-12, 0], E: [12, 0] } });
  };
  // iç teğet çemberli üçgen: noktalar + iç merkez + yarıçap
  const icTeget = (N) => {
    const a = Math.hypot(N.B[0] - N.C[0], N.B[1] - N.C[1]), b = Math.hypot(N.A[0] - N.C[0], N.A[1] - N.C[1]), c = Math.hypot(N.A[0] - N.B[0], N.A[1] - N.B[1]), u = (a + b + c) / 2;
    const I = [(a * N.A[0] + b * N.B[0] + c * N.C[0]) / (2 * u), (a * N.A[1] + b * N.B[1] + c * N.C[1]) / (2 * u)];
    const alan = Math.abs((N.B[0] - N.A[0]) * (N.C[1] - N.A[1]) - (N.C[0] - N.A[0]) * (N.B[1] - N.A[1])) / 2;
    return { I, r: alan / u };
  };
  const kenarSekil = (f, N, o) => {
    const ust = Math.max(N.A[1], 0) + 0.18 * N.C[0];
    return f.geoSahne({ noktalar: N, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], etiket: o.etiket, acilar: o.acilar || [], isaret: o.isaret || [], yazi: o.yazi ? [{ p: [N.C[0] / 2, ust + 0.02 * N.C[0]], et: o.yazi }] : [] });
  };
  const ikiUcgen = (f, o) => {
    const N = f.ucgenKenar(5, 4, 3.2), kay = 7;
    return f.geoSahne({ noktalar: { A: N.A, B: N.B, C: N.C, D: [N.A[0] + kay, N.A[1]], E: [N.B[0] + kay, 0], F: [N.C[0] + kay, 0] },
      kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["D", "E"], ["E", "F"], ["F", "D"]], etiket: o.etiket || [], acilar: o.acilar || [], yazi: o.yazi || [], w: 340, h: 180 });
  };

  const SEKIL = {
    "mat-9-temel-oranti": [
      (v, f) => tales(f, v.m, v.n, { etiket: [{ s: ["A", "D"], et: f.n(v.m) }, { s: ["D", "B"], et: f.n(v.n) }, { s: ["B", "C"], et: f.n((v.m + v.n) * v.t) }, { s: ["D", "E"], et: "?", taraf: -1 }] }),
      (v, f) => tales(f, v.a, v.b, { acilar: [{ k: ["A", "D", "E"], et: "" }, { k: ["A", "B", "C"], et: "" }], etiket: [{ s: ["A", "D"], et: f.n(v.a) }, { s: ["D", "B"], et: f.n(v.b) }, { s: ["A", "E"], et: f.n(v.a * v.s) }, { s: ["E", "C"], et: "?" }] }),
      (v, f) => tales(f, v.m, v.n, { etiket: [{ s: ["A", "D"], et: f.n(v.m * v.u) }, { s: ["D", "B"], et: "?" }, { s: ["B", "C"], et: f.n((v.m + v.n) * v.t) }, { s: ["D", "E"], et: f.n(v.m * v.t), taraf: -1 }] }),
      (v, f) => { const t = v.m / (v.m + v.n), D = ara(UCG.A, UCG.B, t), E = ara(UCG.A, UCG.C, t);
        return tales(f, v.m, v.n, { dolgu: [{ p: ["D", "B", "C", "E"], cls: "liq" }], yazi: [{ p: [(UCG.A[0] + D[0] + E[0]) / 3, (UCG.A[1] + D[1] + E[1]) / 3 - 0.15], et: f.n(v.m * v.m * v.s) }, { p: [3.2, (D[1]) / 2], et: "?" }] }); },
      (v, f) => f.geoSahne({ noktalar: { O: [0, 0], P: [2, 0], Q: [2, 1], R: [5, 0], S: [5, 2.5] }, kenarlar: [["O", "R"], ["O", "S"], ["P", "Q"], ["R", "S"]],
        acilar: [{ k: ["O", "P", "Q"], dik: true, r: 7 }, { k: ["O", "R", "S"], dik: true, r: 7 }], yazi: [{ p: [1, -0.3], et: f.n(v.a) + " m" }, { p: [2.4, 0.45], et: f.n(v.h) + " m" }, { p: [5.3, 1.25], et: "?" }, { p: [2.5, -0.8], et: "|OR| = " + f.n(v.a * v.k) + " m" }], konum: { Q: [-8, -10] }, w: 300, h: 190 }),
    ],
    "mat-9-ic-teget": [
      (v, f) => { const N = { A: [0, v.b], B: [0, 0], C: [v.a, 0] }, it = icTeget(N);
        return f.geoSahne({ noktalar: { ...N, _I: it.I }, cemberler: [{ m: "_I", r: it.r }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], acilar: [{ k: ["A", "B", "C"], dik: true, r: 8 }], etiket: [{ s: ["A", "B"], et: f.n(v.b) }, { s: ["B", "C"], et: f.n(v.a) }] }); },
      (v, f) => { const N = f.ucgenKenar(v.a, v.b, v.c), it = icTeget(N);
        return f.geoSahne({ noktalar: { ...N, I: it.I, _T: [it.I[0], 0] }, cemberler: [{ m: "I", r: it.r }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["I", "_T"], kesik: true }], etiket: [{ s: ["A", "B"], et: f.n(v.c) }, { s: ["B", "C"], et: f.n(v.a) }, { s: ["C", "A"], et: f.n(v.b) }], yazi: [{ p: [it.I[0] + 0.22 * it.r, it.I[1] - 0.5 * it.r], et: "r" }], konum: { I: [-10, 6] } }); },
      (v, f) => { const N = f.ucgenKenar(14, 15, 13), it = icTeget(N);
        return f.geoSahne({ noktalar: { ...N, I: it.I, _T: [it.I[0], 0] }, cemberler: [{ m: "I", r: it.r }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["I", "_T"], kesik: true }], yazi: [{ p: [it.I[0] + 0.5, it.I[1] - 0.5 * it.r], et: f.n(v.r) }], konum: { I: [-10, 6] } }); },
      (v, f) => { const N = f.ucgenKenar(v.q + v.s, v.p + v.s, v.p + v.q), it = icTeget(N), c = v.p + v.q, a = v.q + v.s, b = v.p + v.s;
        const D = ara(N.A, N.B, v.p / c), E = ara(N.B, N.C, v.q / a), F = ara(N.A, N.C, v.p / b);
        return f.geoSahne({ noktalar: { ...N, _I: it.I, D, E, F }, cemberler: [{ m: "_I", r: it.r }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], etiket: [{ s: ["A", "D"], et: "?" }], konum: { D: [-14, 0], E: [0, 14], F: [12, 2] } }); },
      (v, f) => { const N = { A: [0, v.b], B: [0, 0], C: [v.a, 0] }, it = icTeget(N);
        return f.geoSahne({ noktalar: { ...N, _I: it.I }, cemberler: [{ m: "_I", r: it.r, dolgu: true }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], acilar: [{ k: ["A", "B", "C"], dik: true, r: 8 }], etiket: [{ s: ["A", "B"], et: f.n(v.b) + " m" }, { s: ["B", "C"], et: f.n(v.a) + " m" }] }); },
    ],
    "mat-9-kenar-aci": [
      (v, f) => kenarSekil(f, f.ucgenKenar(v.b + v.c / 2, v.b, v.c), { etiket: [{ s: ["B", "C"], et: "x" }, { s: ["C", "A"], et: f.n(v.b) }, { s: ["A", "B"], et: f.n(v.c) }], yazi: "m(A) > m(B) > m(C)" }),
      (v, f) => kenarSekil(f, f.ucgenKenar(v.b + v.c / 2, v.b, v.c), { etiket: [{ s: ["B", "C"], et: "x" }, { s: ["C", "A"], et: f.n(v.b) }, { s: ["A", "B"], et: f.n(v.c) }], acilar: [{ k: ["B", "A", "C"], et: "" }] }),
      (v, f) => kenarSekil(f, f.ucgenKenar(v.b + v.c / 2, v.b, v.c), { etiket: [{ s: ["B", "C"], et: "?" }, { s: ["C", "A"], et: f.n(v.b) + " cm" }, { s: ["A", "B"], et: f.n(v.c) + " cm" }], acilar: [{ k: ["B", "A", "C"], et: "" }, { k: ["A", "B", "C"], et: "" }] }),
      (v, f) => kenarSekil(f, f.ucgenKenar(v.b + v.c / 2, v.b, v.c), { etiket: [{ s: ["B", "C"], et: "x" }, { s: ["C", "A"], et: f.n(v.b) }, { s: ["A", "B"], et: f.n(v.c) }], isaret: ["A"] }),
      (v, f) => kenarSekil(f, f.ucgenKenar((Math.max(v.c, v.b - v.c) + v.b) / 2, v.b, v.c), { etiket: [{ s: ["B", "C"], et: "x" }, { s: ["C", "A"], et: f.n(v.b) }, { s: ["A", "B"], et: f.n(v.c) }], yazi: "m(B) > m(A) > m(C)" }),
    ],
    "mat-9-es-ucgen": [
      (v, f) => ikiUcgen(f, { etiket: [{ s: ["A", "B"], et: v.p + "x + " + v.q }, { s: ["D", "E"], et: f.n(v.v) }] }),
      (v, f) => ikiUcgen(f, { acilar: [{ k: ["B", "A", "C"], et: v.a + "°" }, { k: ["D", "E", "F"], et: v.b + "°" }, { k: ["D", "F", "E"], et: "x" }] }),
      (v, f) => ikiUcgen(f, { etiket: [{ s: ["A", "B"], et: f.n(v.a) }, { s: ["B", "C"], et: f.n(v.b) }, { s: ["D", "F"], et: f.n(v.c) }] }),
      (v, f) => { const A = [0, 2], B = [0.6, 0], C = [2, 1], D = [3.4, 2], E = [4, 0];
        return f.geoSahne({ noktalar: { A, B, C, D, E }, kenarlar: [["A", "B"], ["A", "E"], ["B", "D"], ["D", "E"]], esit: [{ s: ["A", "C"], n: 1 }, { s: ["C", "E"], n: 1 }, { s: ["B", "C"], n: 2 }, { s: ["C", "D"], n: 2 }],
          acilar: [{ k: ["C", "A", "B"], et: v.a + "°" }, { k: ["A", "B", "C"], et: v.b + "°" }, { k: ["D", "C", "E"], et: "x" }], konum: { C: [0, 14] }, w: 320, h: 180 }); },
      (v, f) => ikiUcgen(f, { etiket: [{ s: ["A", "B"], et: f.n(v.a) }, { s: ["B", "C"], et: f.n(v.c) }, { s: ["C", "A"], et: f.n(v.b) }, { s: ["E", "F"], et: "3x − " + v.q }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-geometri", grade: 9, ...t }));

  // ---------- 1) Temel orantı teoremi ----------
  add({
    id: "mat-9-temel-oranti", level: 2,
    ...K({ m: { min: 2, max: 5 }, n: { min: 1, max: 5 }, t: { min: 2, max: 6 }, x: "m * t", d1: "n * t", d2: "m * t + t", d3: "m * t - t", d4: "(m + n) * t - n" },
      ["m != n"],
      T("Şekilde [DE] ∥ [BC]'dir. |AD| = {m} cm, |DB| = {n} cm ve |BC| = {=(m+n)*t} cm olduğuna göre |DE| kaç cm'dir?",
        "In the figure, [DE] ∥ [BC]. |AD| = {m} cm, |DB| = {n} cm and |BC| = {=(m+n)*t} cm. How many cm is |DE|?",
        "In der Abbildung ist [DE] ∥ [BC]. |AD| = {m} cm, |DB| = {n} cm und |BC| = {=(m+n)*t} cm. Wie viele cm ist |DE| lang?"),
      S(["DE ∥ BC olduğundan ADE ve ABC üçgenleri benzerdir.", "|AD| / |AB| = |DE| / |BC| ⇒ {m} / {=m+n} = |DE| / {=(m+n)*t}.", "|DE| = {x} cm."],
        ["Since DE ∥ BC, triangles ADE and ABC are similar.", "|AD| / |AB| = |DE| / |BC| ⇒ {m} / {=m+n} = |DE| / {=(m+n)*t}.", "|DE| = {x} cm."],
        ["Wegen DE ∥ BC sind die Dreiecke ADE und ABC ähnlich.", "|AD| / |AB| = |DE| / |BC| ⇒ {m} / {=m+n} = |DE| / {=(m+n)*t}.", "|DE| = {x} cm."])),
    // Kurgular: paralel kenar, kesilen kenar parçası, kenar parçası (ters), alan farkı (yamuk), rampa direkleri
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, s: { min: 2, max: 4 }, x: "b * s", d1: "a * s", d2: "b * s + s", d3: "(a + b) * s", d4: "b * s - s" },
        ["a != b"],
        T("Şekilde [DE] ∥ [BC]'dir. |AD| = {a} birim, |DB| = {b} birim ve |AE| = {=a*s} birim olduğuna göre |EC| kaç birimdir?",
          "In the figure, [DE] ∥ [BC]. |AD| = {a} units, |DB| = {b} units and |AE| = {=a*s} units. How many units is |EC|?",
          "In der Abbildung ist [DE] ∥ [BC]. |AD| = {a} Einheiten, |DB| = {b} Einheiten und |AE| = {=a*s} Einheiten. Wie lang ist |EC|?"),
        S(["Tales teoremine göre paralel doğru kenarları aynı oranda böler: |AD| / |DB| = |AE| / |EC|.", "{a} / {b} = {=a*s} / |EC| ⇒ |EC| = {x}."],
          ["By the basic proportionality theorem, the parallel line divides the sides in the same ratio: |AD| / |DB| = |AE| / |EC|.", "{a} / {b} = {=a*s} / |EC| ⇒ |EC| = {x}."],
          ["Nach dem Strahlensatz teilt die Parallele die Seiten im gleichen Verhältnis: |AD| / |DB| = |AE| / |EC|.", "{a} / {b} = {=a*s} / |EC| ⇒ |EC| = {x}."])),
      K({ m: { min: 2, max: 5 }, n: { min: 1, max: 5 }, t: { min: 2, max: 5 }, u: { min: 2, max: 4 }, x: "n * u", d1: "m * u", d2: "(m + n) * u", d3: "n * t", d4: "n * u + u" },
        ["m != n", "t != u"],
        T("Şekilde [DE] ∥ [BC]'dir. |AD| = {=m*u}, |DE| = {=m*t} ve |BC| = {=(m+n)*t} birim olduğuna göre |DB| kaç birimdir?",
          "In the figure, [DE] ∥ [BC]. |AD| = {=m*u}, |DE| = {=m*t} and |BC| = {=(m+n)*t} units. How many units is |DB|?",
          "In der Abbildung ist [DE] ∥ [BC]. |AD| = {=m*u}, |DE| = {=m*t} und |BC| = {=(m+n)*t} Einheiten. Wie lang ist |DB|?"),
        S(["Benzerlik oranı: |DE| / |BC| = {=m*t} / {=(m+n)*t} = {m} / {=m+n}.", "|AB| = {=m*u} · {=m+n} / {m} = {=(m+n)*u}.", "|DB| = {=(m+n)*u} − {=m*u} = {x}."],
          ["Similarity ratio: |DE| / |BC| = {=m*t} / {=(m+n)*t} = {m} / {=m+n}.", "|AB| = {=m*u} · {=m+n} / {m} = {=(m+n)*u}.", "|DB| = {=(m+n)*u} − {=m*u} = {x}."],
          ["Ähnlichkeitsverhältnis: |DE| / |BC| = {=m*t} / {=(m+n)*t} = {m} / {=m+n}.", "|AB| = {=m*u} · {=m+n} / {m} = {=(m+n)*u}.", "|DB| = {=(m+n)*u} − {=m*u} = {x}."])),
      K({ m: { min: 1, max: 3 }, n: { min: 1, max: 3 }, s: { min: 2, max: 6 }, x: "((m + n) * (m + n) - m * m) * s", d1: "(m + n) * (m + n) * s", d2: "n * n * s", d3: "n * (m + n) * s", d4: "((m + n) * (m + n) - m * m) * s + s" },
        ["m != n"],
        T("Şekilde [DE] ∥ [BC] ve |AD| : |DB| = {m} : {n} olarak veriliyor. ADE üçgeninin alanı {=m*m*s} cm² olduğuna göre taralı DBCE dörtgeninin alanı kaç cm²'dir?",
          "In the figure, [DE] ∥ [BC] and |AD| : |DB| = {m} : {n}. The area of triangle ADE is {=m*m*s} cm². What is the area of the shaded quadrilateral DBCE in cm²?",
          "In der Abbildung ist [DE] ∥ [BC] und |AD| : |DB| = {m} : {n}. Das Dreieck ADE hat den Flächeninhalt {=m*m*s} cm². Wie groß ist das schraffierte Viereck DBCE in cm²?"),
        S(["Benzer üçgenlerde alanlar oranı, benzerlik oranının karesidir: A(ADE) / A(ABC) = {=m*m} / {=(m+n)*(m+n)}.", "A(ABC) = {=m*m*s} · {=(m+n)*(m+n)} / {=m*m} = {=(m+n)*(m+n)*s}.", "A(DBCE) = {=(m+n)*(m+n)*s} − {=m*m*s} = {x} cm²."],
          ["For similar triangles the ratio of areas is the square of the similarity ratio: A(ADE) / A(ABC) = {=m*m} / {=(m+n)*(m+n)}.", "A(ABC) = {=m*m*s} · {=(m+n)*(m+n)} / {=m*m} = {=(m+n)*(m+n)*s}.", "A(DBCE) = {=(m+n)*(m+n)*s} − {=m*m*s} = {x} cm²."],
          ["Bei ähnlichen Dreiecken ist das Flächenverhältnis das Quadrat des Ähnlichkeitsverhältnisses: A(ADE) / A(ABC) = {=m*m} / {=(m+n)*(m+n)}.", "A(ABC) = {=m*m*s} · {=(m+n)*(m+n)} / {=m*m} = {=(m+n)*(m+n)*s}.", "A(DBCE) = {=(m+n)*(m+n)*s} − {=m*m*s} = {x} cm²."])),
      K({ a: { min: 2, max: 6 }, k: { min: 2, max: 5 }, h: { min: 1, max: 4 }, x: "h * k", d1: "h + k", d2: "h * k + h", d3: "h * k - 1", d4: "h * (k - 1)" },
        ["h * k >= 3"],
        T("Bir rampa O noktasından başlayıp düzgün biçimde yükseliyor. O noktasından {a} m uzaktaki direğin boyu {h} m'dir ve direk rampaya değiyor. O noktasından {=a*k} m uzaktaki ikinci direk de rampaya değdiğine göre bu direğin boyu kaç metredir?",
          "A ramp starts at point O and rises evenly. A post {a} m from O is {h} m tall and touches the ramp. A second post {=a*k} m from O also touches the ramp. How many metres tall is it?",
          "Eine Rampe beginnt im Punkt O und steigt gleichmäßig an. Ein Pfosten {a} m von O entfernt ist {h} m hoch und berührt die Rampe. Ein zweiter Pfosten {=a*k} m von O entfernt berührt die Rampe ebenfalls. Wie viele Meter ist er hoch?"),
        S(["İki direk de zemine diktir, bu yüzden oluşan iki dik üçgen benzerdir.", "{h} / {a} = boy / {=a*k} ⇒ boy = {h} · {k} = {x} m."],
          ["Both posts are perpendicular to the ground, so the two right triangles are similar.", "{h} / {a} = height / {=a*k} ⇒ height = {h} · {k} = {x} m."],
          ["Beide Pfosten stehen senkrecht auf dem Boden, also sind die zwei rechtwinkligen Dreiecke ähnlich.", "{h} / {a} = Höhe / {=a*k} ⇒ Höhe = {h} · {k} = {x} m."])),
    ],
  });

  // ---------- 2) İç teğet çember ----------
  // dik üçgen (Pisagor üçlüsü × k): r = (a + b − c) / 2
  const UCLU = { a: "k * pick(i, 3, 5, 8, 7, 20)", b: "k * pick(i, 4, 12, 15, 24, 21)", c: "k * pick(i, 5, 13, 17, 25, 29)" };
  add({
    id: "mat-9-ic-teget", level: 2,
    ...K({ i: { min: 1, max: 5 }, k: { min: 1, max: 3 }, ...UCLU, x: "(a + b - c) / 2", d1: "a + b - c", d2: "c / 2", d3: "(a + b - c) / 2 + 1", d4: "(a + b) / 2" },
      ["a + b + c <= 160"],
      T("Şekildeki dik üçgenin dik kenarları {b} cm ve {a} cm'dir. Üçgenin iç teğet çemberinin yarıçapı kaç cm'dir?",
        "The legs of the right triangle in the figure are {b} cm and {a} cm. What is the radius of its inscribed circle in cm?",
        "Die Katheten des rechtwinkligen Dreiecks in der Abbildung sind {b} cm und {a} cm lang. Wie groß ist der Inkreisradius in cm?"),
      S(["Hipotenüs: √({a}² + {b}²) = {c}.", "Dik üçgende r = (dik kenarlar toplamı − hipotenüs) / 2.", "r = ({a} + {b} − {c}) / 2 = {x} cm."],
        ["Hypotenuse: √({a}² + {b}²) = {c}.", "In a right triangle, r = (sum of the legs − hypotenuse) / 2.", "r = ({a} + {b} − {c}) / 2 = {x} cm."],
        ["Hypotenuse: √({a}² + {b}²) = {c}.", "Im rechtwinkligen Dreieck gilt r = (Summe der Katheten − Hypotenuse) / 2.", "r = ({a} + {b} − {c}) / 2 = {x} cm."])),
    // Kurgular: dik üçgen, alan ve kenarlardan r, r ve çevreden alan, teğet uzunluğu, havuz bağlamında çap
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, a: "pick(i, 14, 10, 25, 6)", b: "pick(i, 15, 17, 29, 5)", c: "pick(i, 13, 9, 6, 5)", A: "pick(i, 84, 36, 60, 12)", x: "2 * A / (a + b + c)", d1: "A / (a + b + c)", d2: "4 * A / (a + b + c)", d3: "2 * A / (a + b + c) + 1", d4: "A / a" },
        [],
        T("Kenar uzunlukları {a}, {b} ve {c} birim olan üçgenin alanı {A} birimkaredir. Bu üçgenin iç teğet çemberinin yarıçapı r kaç birimdir?",
          "A triangle with sides {a}, {b} and {c} units has area {A} square units. What is the radius r of its inscribed circle?",
          "Ein Dreieck mit den Seiten {a}, {b} und {c} Einheiten hat den Flächeninhalt {A} Flächeneinheiten. Wie groß ist der Inkreisradius r?"),
        S(["Yarı çevre: u = ({a} + {b} + {c}) / 2 = {=(a+b+c)/2}.", "Alan = r · u ⇒ {A} = r · {=(a+b+c)/2}.", "r = {x}."],
          ["Semi-perimeter: s = ({a} + {b} + {c}) / 2 = {=(a+b+c)/2}.", "Area = r · s ⇒ {A} = r · {=(a+b+c)/2}.", "r = {x}."],
          ["Halber Umfang: s = ({a} + {b} + {c}) / 2 = {=(a+b+c)/2}.", "Fläche = r · s ⇒ {A} = r · {=(a+b+c)/2}.", "r = {x}."])),
      K({ r: { min: 2, max: 6 }, u: { min: 12, max: 30 }, c: "2 * u", x: "r * u", d1: "r * c", d2: "r * u / 2", d3: "r * r * u", d4: "r * u + r" },
        ["d3 <= 2000"],
        T("Çevresi {c} cm olan bir üçgenin iç teğet çemberinin yarıçapı {r} cm'dir. Bu üçgenin alanı kaç cm²'dir?",
          "A triangle has perimeter {c} cm and the radius of its inscribed circle is {r} cm. What is the area of the triangle in cm²?",
          "Ein Dreieck hat den Umfang {c} cm, sein Inkreisradius ist {r} cm. Wie groß ist sein Flächeninhalt in cm²?"),
        S(["Üçgen, iç merkeze birleştirilince yükseklikleri r olan üç üçgene ayrılır.", "Alan = r · (çevre / 2) = {r} · {u} = {x} cm²."],
          ["Joining the incentre to the vertices splits the triangle into three triangles of height r.", "Area = r · (perimeter / 2) = {r} · {u} = {x} cm²."],
          ["Verbindet man den Inkreismittelpunkt mit den Ecken, entstehen drei Dreiecke mit der Höhe r.", "Fläche = r · (Umfang / 2) = {r} · {u} = {x} cm²."])),
      K({ p: { min: 2, max: 9 }, q: { min: 2, max: 9 }, s: { min: 2, max: 9 }, x: "p", d1: "q", d2: "s", d3: "p + q", d4: "p + q + s" },
        ["p != q", "q != s", "p != s"],
        T("Şekildeki üçgende iç teğet çember [AB], [BC] ve [AC] kenarlarına sırasıyla D, E ve F noktalarında değiyor. |AB| = {=p+q}, |BC| = {=q+s} ve |AC| = {=p+s} birim olduğuna göre |AD| kaç birimdir?",
          "In the triangle, the incircle touches [AB], [BC] and [AC] at D, E and F. |AB| = {=p+q}, |BC| = {=q+s} and |AC| = {=p+s} units. How many units is |AD|?",
          "Im Dreieck berührt der Inkreis [AB], [BC] und [AC] in D, E und F. |AB| = {=p+q}, |BC| = {=q+s} und |AC| = {=p+s} Einheiten. Wie lang ist |AD|?"),
        S(["Bir noktadan çembere çizilen iki teğet parçası eşittir: |AD| = |AF|, |BD| = |BE|, |CE| = |CF|.", "|AD| = (|AB| + |AC| − |BC|) / 2 = ({=p+q} + {=p+s} − {=q+s}) / 2 = {x}."],
          ["The two tangent segments from a point to a circle are equal: |AD| = |AF|, |BD| = |BE|, |CE| = |CF|.", "|AD| = (|AB| + |AC| − |BC|) / 2 = ({=p+q} + {=p+s} − {=q+s}) / 2 = {x}."],
          ["Die beiden Tangentenabschnitte von einem Punkt an einen Kreis sind gleich lang: |AD| = |AF|, |BD| = |BE|, |CE| = |CF|.", "|AD| = (|AB| + |AC| − |BC|) / 2 = ({=p+q} + {=p+s} − {=q+s}) / 2 = {x}."])),
      K({ i: { min: 1, max: 5 }, k: { min: 1, max: 3 }, ...UCLU, x: "a + b - c", d1: "(a + b - c) / 2", d2: "c - a", d3: "a + b - c + 2", d4: "c / 2 + 1" },
        ["a + b + c <= 160"],
        T("Dik kenarları {a} m ve {b} m olan üçgen biçimli bir parkın içine, üç kenara da değen en büyük daire biçiminde bir çim alan yapılacaktır. Bu çim alanın çapı kaç metredir?",
          "Inside a triangular park whose legs are {a} m and {b} m, the largest circular lawn touching all three sides will be laid. What is the diameter of the lawn in metres?",
          "In einem dreieckigen Park mit den Katheten {a} m und {b} m soll die größte kreisförmige Rasenfläche angelegt werden, die alle drei Seiten berührt. Wie viele Meter beträgt ihr Durchmesser?"),
        S(["Üç kenara değen en büyük daire iç teğet çemberdir.", "Hipotenüs {c} m; r = ({a} + {b} − {c}) / 2 = {=(a+b-c)/2} m.", "Çap = 2r = {x} m."],
          ["The largest circle touching all three sides is the incircle.", "The hypotenuse is {c} m; r = ({a} + {b} − {c}) / 2 = {=(a+b-c)/2} m.", "Diameter = 2r = {x} m."],
          ["Der größte Kreis, der alle drei Seiten berührt, ist der Inkreis.", "Die Hypotenuse ist {c} m; r = ({a} + {b} − {c}) / 2 = {=(a+b-c)/2} m.", "Durchmesser = 2r = {x} m."])),
    ],
  });

  // ---------- 3) Kenar-açı bağıntısı ve üçgen eşitsizliği ----------
  add({
    id: "mat-9-kenar-aci", level: 2,
    ...K({ b: { min: 5, max: 12 }, c: { min: 3, max: 9 }, x: "b + 1", d1: "b", d2: "b - c + 1", d3: "b + c - 1", d4: "c + 1" },
      ["c < b"],
      T("Şekildeki ABC üçgeninde |BC| = x, |AC| = {b}, |AB| = {c} ve m(A) &gt; m(B) &gt; m(C)'dir. x bir tam sayı olduğuna göre en küçük değeri kaçtır?",
        "In triangle ABC, |BC| = x, |AC| = {b}, |AB| = {c} and m(A) &gt; m(B) &gt; m(C). If x is an integer, what is its smallest possible value?",
        "Im Dreieck ABC ist |BC| = x, |AC| = {b}, |AB| = {c} und m(A) &gt; m(B) &gt; m(C). Welches ist der kleinste ganzzahlige Wert von x?"),
      S(["Büyük açının karşısında büyük kenar vardır: x &gt; {b} &gt; {c}.", "Üçgen eşitsizliği: x &lt; {b} + {c} = {=b+c}.", "{b} &lt; x &lt; {=b+c} ⇒ en küçük tam sayı {x}."],
        ["The larger angle is opposite the longer side: x &gt; {b} &gt; {c}.", "Triangle inequality: x &lt; {b} + {c} = {=b+c}.", "{b} &lt; x &lt; {=b+c} ⇒ the smallest integer is {x}."],
        ["Dem größeren Winkel liegt die längere Seite gegenüber: x &gt; {b} &gt; {c}.", "Dreiecksungleichung: x &lt; {b} + {c} = {=b+c}.", "{b} &lt; x &lt; {=b+c} ⇒ kleinste ganze Zahl {x}."])),
    // Kurgular: en küçük, en büyük, kaç farklı değer, değerlerin toplamı, açı sırası değişince kaç değer
    scenarios: [
      {},
      K({ b: { min: 5, max: 12 }, c: { min: 3, max: 9 }, x: "b + c - 1", d1: "b + c", d2: "b + 1", d3: "b + c + 1", d4: "b - c + 1" },
        ["c < b"],
        T("ABC üçgeninde |BC| = x, |AC| = {b}, |AB| = {c} ve m(A) &gt; m(B) &gt; m(C) olarak veriliyor. x tam sayısının alabileceği en büyük değer kaçtır?",
          "In triangle ABC, |BC| = x, |AC| = {b}, |AB| = {c} and m(A) &gt; m(B) &gt; m(C). What is the largest integer value x can take?",
          "Im Dreieck ABC ist |BC| = x, |AC| = {b}, |AB| = {c} und m(A) &gt; m(B) &gt; m(C). Welches ist der größte ganzzahlige Wert von x?"),
        S(["Açı sırasından x &gt; {b}; üçgen eşitsizliğinden x &lt; {=b+c}.", "En büyük tam sayı {=b+c} − 1 = {x}."],
          ["From the order of the angles x &gt; {b}; from the triangle inequality x &lt; {=b+c}.", "The largest integer is {=b+c} − 1 = {x}."],
          ["Aus der Reihenfolge der Winkel folgt x &gt; {b}; aus der Dreiecksungleichung x &lt; {=b+c}.", "Größte ganze Zahl: {=b+c} − 1 = {x}."])),
      K({ b: { min: 5, max: 12 }, c: { min: 3, max: 9 }, x: "c - 1", d1: "c", d2: "2 * c - 1", d3: "c - 2", d4: "c + 1" },
        ["c < b", "c >= 4"],
        T("Bir ABC üçgeninde |AC| = {b} cm, |AB| = {c} cm ve en büyük açı A açısıdır; ayrıca m(B) &gt; m(C)'dir. |BC| uzunluğu cm cinsinden bir tam sayı ise kaç farklı değer alabilir?",
          "In a triangle ABC, |AC| = {b} cm, |AB| = {c} cm, the largest angle is A and m(B) &gt; m(C). If |BC| is a whole number of cm, how many different values can it take?",
          "In einem Dreieck ABC ist |AC| = {b} cm, |AB| = {c} cm, der größte Winkel ist A und m(B) &gt; m(C). Wie viele verschiedene ganzzahlige Werte in cm kann |BC| annehmen?"),
        S(["|BC| en büyük açının karşısındadır: {b} &lt; |BC|.", "Üçgen eşitsizliği: |BC| &lt; {=b+c}.", "Tam sayılar {=b+1}, …, {=b+c-1}: {x} tane."],
          ["|BC| is opposite the largest angle: {b} &lt; |BC|.", "Triangle inequality: |BC| &lt; {=b+c}.", "Integers {=b+1}, …, {=b+c-1}: {x} values."],
          ["|BC| liegt dem größten Winkel gegenüber: {b} &lt; |BC|.", "Dreiecksungleichung: |BC| &lt; {=b+c}.", "Ganze Zahlen {=b+1}, …, {=b+c-1}: {x} Werte."])),
      K({ b: { min: 5, max: 10 }, c: { min: 3, max: 6 }, x: "(c - 1) * (2 * b + c) / 2", d1: "(c - 1) * (2 * b + c) / 2 + b", d2: "(c - 1) * b", d3: "c * (2 * b + c) / 2", d4: "b + c - 1" },
        ["c < b"],
        T("Şekildeki üçgende |AC| = {b}, |AB| = {c}, |BC| = x ve en büyük açı A'dır. x'in alabileceği tüm tam sayı değerlerinin toplamı kaçtır?",
          "In the triangle, |AC| = {b}, |AB| = {c}, |BC| = x and the largest angle is A. What is the sum of all integer values x can take?",
          "Im Dreieck ist |AC| = {b}, |AB| = {c}, |BC| = x und der größte Winkel ist A. Wie groß ist die Summe aller ganzzahligen Werte von x?"),
        S(["En büyük açı A olduğundan x en uzun kenardır: x &gt; {b}.", "Üçgen eşitsizliği: x &lt; {=b+c}.", "{=b+1} + … + {=b+c-1} = {x}."],
          ["Since A is the largest angle, x is the longest side: x &gt; {b}.", "Triangle inequality: x &lt; {=b+c}.", "{=b+1} + … + {=b+c-1} = {x}."],
          ["Da A der größte Winkel ist, ist x die längste Seite: x &gt; {b}.", "Dreiecksungleichung: x &lt; {=b+c}.", "{=b+1} + … + {=b+c-1} = {x}."])),
      K({ b: { min: 7, max: 14 }, c: { min: 3, max: 10 }, lo: "max(c, b - c)", x: "b - 1 - max(c, b - c)", d1: "b - 1 - max(c, b - c) + 1", d2: "b - 1", d3: "c", d4: "2 * (b - 1 - max(c, b - c))" },
        ["c < b", "x >= 2"],
        T("Bir ABC üçgeninde |AC| = {b}, |AB| = {c}, |BC| = x ve m(B) &gt; m(A) &gt; m(C)'dir. x tam sayısı kaç farklı değer alabilir?",
          "In a triangle ABC, |AC| = {b}, |AB| = {c}, |BC| = x and m(B) &gt; m(A) &gt; m(C). How many different integer values can x take?",
          "In einem Dreieck ABC ist |AC| = {b}, |AB| = {c}, |BC| = x und m(B) &gt; m(A) &gt; m(C). Wie viele verschiedene ganzzahlige Werte kann x annehmen?"),
        S(["Açı sırasından kenar sırası: {b} &gt; x &gt; {c}.", "Üçgen eşitsizliği: x &gt; {b} − {c} = {=b-c}.", "{lo} &lt; x &lt; {b} ⇒ {x} tam sayı."],
          ["The order of the sides follows the angles: {b} &gt; x &gt; {c}.", "Triangle inequality: x &gt; {b} − {c} = {=b-c}.", "{lo} &lt; x &lt; {b} ⇒ {x} integers."],
          ["Die Reihenfolge der Seiten folgt den Winkeln: {b} &gt; x &gt; {c}.", "Dreiecksungleichung: x &gt; {b} − {c} = {=b-c}.", "{lo} &lt; x &lt; {b} ⇒ {x} ganze Zahlen."])),
    ],
  });

  // ---------- 4) Eş üçgenler ----------
  add({
    id: "mat-9-es-ucgen", level: 1,
    ...K({ p: { min: 2, max: 5 }, x0: { min: 2, max: 9 }, q: { min: 1, max: 9 }, v: "p * x0 + q", x: "x0", d1: "x0 + 1", d2: "v - q", d3: "(v + q) / p", d4: "x0 - 1" },
      ["x0 >= 3"],
      T("Şekildeki ABC ve DEF üçgenleri eştir (ABC ≅ DEF). |AB| = {p}x + {q} ve |DE| = {v} birim olduğuna göre x kaçtır?",
        "Triangles ABC and DEF in the figure are congruent (ABC ≅ DEF). |AB| = {p}x + {q} and |DE| = {v} units. What is x?",
        "Die Dreiecke ABC und DEF in der Abbildung sind kongruent (ABC ≅ DEF). |AB| = {p}x + {q} und |DE| = {v} Einheiten. Wie groß ist x?"),
      S(["Eş üçgenlerde karşılıklı kenarlar eşittir: |AB| = |DE|.", "{p}x + {q} = {v} ⇒ {p}x = {=v-q} ⇒ x = {x}."],
        ["Corresponding sides of congruent triangles are equal: |AB| = |DE|.", "{p}x + {q} = {v} ⇒ {p}x = {=v-q} ⇒ x = {x}."],
        ["Entsprechende Seiten kongruenter Dreiecke sind gleich lang: |AB| = |DE|.", "{p}x + {q} = {v} ⇒ {p}x = {=v-q} ⇒ x = {x}."])),
    // Kurgular: kenardan bilinmeyen, açılardan açı, çevre, kelebek (KAK) ile açı, levha bağlamında kenar
    scenarios: [
      {},
      K({ a: { min: 30, max: 80 }, b: { min: 30, max: 80 }, x: "180 - a - b", d1: "180 - a", d2: "a + b", d3: "180 - b", d4: "90 - a / 2" },
        ["a + b <= 150", "a != b", "a % 2 == 0"],
        T("Şekilde ABC ≅ DEF'dir. m(BAC) = {a}° ve m(DEF) = {b}° olduğuna göre m(DFE) = x kaç derecedir?",
          "In the figure, ABC ≅ DEF. m(BAC) = {a}° and m(DEF) = {b}°. How many degrees is m(DFE) = x?",
          "In der Abbildung ist ABC ≅ DEF. m(BAC) = {a}° und m(DEF) = {b}°. Wie viel Grad misst m(DFE) = x?"),
        S(["A ile D eşleştiği için m(EDF) = m(BAC) = {a}°.", "DEF üçgeninde x = 180° − {a}° − {b}° = {x}°."],
          ["A corresponds to D, so m(EDF) = m(BAC) = {a}°.", "In triangle DEF, x = 180° − {a}° − {b}° = {x}°."],
          ["A entspricht D, also m(EDF) = m(BAC) = {a}°.", "Im Dreieck DEF ist x = 180° − {a}° − {b}° = {x}°."]), DER),
      K({ a: { min: 4, max: 15 }, b: { min: 4, max: 15 }, c: { min: 4, max: 15 }, x: "a + b + c", d1: "a + b", d2: "2 * (a + b)", d3: "a + b + c + 2", d4: "a + 2 * c" },
        ["a + b > c", "a + c > b", "b + c > a", "a != b", "b != c", "a != c"],
        T("Şekilde ABC ≅ DEF'dir. |AB| = {a}, |BC| = {b} ve |DF| = {c} cm olduğuna göre DEF üçgeninin çevresi kaç cm'dir?",
          "In the figure, ABC ≅ DEF. |AB| = {a}, |BC| = {b} and |DF| = {c} cm. What is the perimeter of triangle DEF in cm?",
          "In der Abbildung ist ABC ≅ DEF. |AB| = {a}, |BC| = {b} und |DF| = {c} cm. Wie groß ist der Umfang des Dreiecks DEF in cm?"),
        S(["Eşlik eşlemesi: |DE| = |AB| = {a}, |EF| = |BC| = {b}.", "Çevre(DEF) = {a} + {b} + {c} = {x} cm."],
          ["By the correspondence: |DE| = |AB| = {a}, |EF| = |BC| = {b}.", "Perimeter(DEF) = {a} + {b} + {c} = {x} cm."],
          ["Nach der Zuordnung gilt |DE| = |AB| = {a}, |EF| = |BC| = {b}.", "Umfang(DEF) = {a} + {b} + {c} = {x} cm."])),
      K({ a: { min: 30, max: 80 }, b: { min: 30, max: 80 }, x: "180 - a - b", d1: "a", d2: "b", d3: "a + b", d4: "180 - a" },
        ["a + b <= 150", "a != b", "abs(a - b) >= 6"],
        T("Şekilde [AE] ve [BD] doğru parçaları C noktasında kesişiyor; |AC| = |CE| ve |BC| = |CD|'dir. m(CAB) = {a}° ve m(ABC) = {b}° olduğuna göre m(DCE) = x kaç derecedir?",
          "In the figure, segments [AE] and [BD] cross at C, with |AC| = |CE| and |BC| = |CD|. m(CAB) = {a}° and m(ABC) = {b}°. How many degrees is m(DCE) = x?",
          "In der Abbildung schneiden sich die Strecken [AE] und [BD] in C, mit |AC| = |CE| und |BC| = |CD|. m(CAB) = {a}° und m(ABC) = {b}°. Wie viel Grad misst m(DCE) = x?"),
        S(["Ters açılar eşittir: m(ACB) = m(DCE).", "ABC üçgeninde m(ACB) = 180° − {a}° − {b}° = {x}°.", "Kenar-açı-kenar eşliğiyle ABC ≅ ECD olur; x = {x}°."],
          ["Vertical angles are equal: m(ACB) = m(DCE).", "In triangle ABC, m(ACB) = 180° − {a}° − {b}° = {x}°.", "By side-angle-side, ABC ≅ ECD, so x = {x}°."],
          ["Scheitelwinkel sind gleich: m(ACB) = m(DCE).", "Im Dreieck ABC ist m(ACB) = 180° − {a}° − {b}° = {x}°.", "Nach SWS ist ABC ≅ ECD, also x = {x}°."]), DER),
      K({ x0: { min: 3, max: 9 }, q: { min: 1, max: 6 }, c: "3 * x0 - q", a: { min: 3, max: 25 }, b: { min: 3, max: 25 }, x: "x0", d1: "x0 + 1", d2: "(a + q) / 3", d3: "x0 + 2", d4: "x0 - 1" },
        ["a < c", "b < c", "a + b > c", "a != b", "d2 != d1", "d2 != d3"],
        T("Bir marangoz aynı kalıptan iki eş üçgen levha kesiyor. Birinci levhanın kenarları {a} cm, {b} cm ve {c} cm'dir. İkinci levhanın en uzun kenarı (3x − {q}) cm olduğuna göre x kaçtır?",
          "A carpenter cuts two congruent triangular boards from the same template. The sides of the first board are {a} cm, {b} cm and {c} cm. The longest side of the second board is (3x − {q}) cm. What is x?",
          "Ein Tischler schneidet aus derselben Schablone zwei kongruente dreieckige Platten. Die erste Platte hat die Seiten {a} cm, {b} cm und {c} cm. Die längste Seite der zweiten Platte ist (3x − {q}) cm. Wie groß ist x?"),
        S(["Eş üçgenlerde en uzun kenarlar birbirine karşılık gelir.", "3x − {q} = {c} ⇒ 3x = {=c+q} ⇒ x = {x}."],
          ["In congruent triangles the longest sides correspond.", "3x − {q} = {c} ⇒ 3x = {=c+q} ⇒ x = {x}."],
          ["In kongruenten Dreiecken entsprechen sich die längsten Seiten.", "3x − {q} = {c} ⇒ 3x = {=c+q} ⇒ x = {x}."])),
    ],
  });
})();
