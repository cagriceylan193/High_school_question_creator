// MATEMATİK · 12. sınıf (Maarif MAT.12.2): çemberde iç açı ve dış açı, kirişler dörtgeni, dik üçgenin çevrel çemberi
// (şekilli) (#246). Kalıplar AYT'de (grade 11) ve Maarif 12. sınıfta (_mufredat-matematik.js: 12) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Şekiller ölçekli değildir; verilenleri ve soruyu gösterir.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-cember.js noktaları çember üzerinde koordinatla kurup açıları vektörlerle ölçerek yeniden hesaplar.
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
  const rad = (d) => (d * Math.PI) / 180;
  const P = (t) => [Math.cos(rad(t)), Math.sin(rad(t))];
  const D = (d) => d + "°";
  const cember = { cemberler: [{ m: "O", r: 1 }] };
  const yayYazi = (t1, t2, et, r = 1.2) => ({ p: P((t1 + t2) / 2).map((c) => c * r), et });
  // iki doğrunun kesişimi
  const kesisim = (A, B, C, Dd) => {
    const d1 = [B[0] - A[0], B[1] - A[1]], d2 = [Dd[0] - C[0], Dd[1] - C[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / den;
    return [A[0] + t * d1[0], A[1] + t * d1[1]];
  };
  // iç açı: A, C, B, D sırasıyla; AC yayı y1, BD yayı y2
  const icNokta = (y1, y2) => { const u = (360 - y1 - y2) / 2, a = 205; return { A: P(a), C: P(a + y1), B: P(a + y1 + u), D: P(a + y1 + u + y2) }; };
  // dış açı: uzak yay AC (y1) solda, yakın yay BD (y2) sağda; P sağda
  const disNokta = (y1, y2) => { const N = { A: P(180 + y1 / 2), C: P(180 - y1 / 2), B: P(-y2 / 2), D: P(y2 / 2) }; N.P = kesisim(N.A, N.B, N.C, N.D); return N; };

  const SEKIL = {
    "mat-12-cember-ic-aci": [
      (v, f) => { const N = icNokta(v.y1, v.y2); N.P = kesisim(N.A, N.B, N.C, N.D);
        return f.geoSahne({ cemberler: [{ m: "_O", r: 1 }], noktalar: { _O: [0, 0], ...N }, kenarlar: [["A", "B"], ["C", "D"]], acilar: [{ k: ["A", "P", "C"], et: "x" }], yazi: [yayYazi(205, 205 + v.y1, D(v.y1)), yayYazi(205 + v.y1 + (360 - v.y1 - v.y2) / 2, 205 + v.y1 + (360 - v.y1 - v.y2) / 2 + v.y2, D(v.y2))] }); },
      (v, f) => { const N = icNokta(v.y1, v.y2); N.P = kesisim(N.A, N.B, N.C, N.D);
        return f.geoSahne({ cemberler: [{ m: "_O", r: 1 }], noktalar: { _O: [0, 0], ...N }, kenarlar: [["A", "B"], ["C", "D"]], acilar: [{ k: ["A", "P", "C"], et: D(v.x0) }], yazi: [yayYazi(205, 205 + v.y1, D(v.y1)), yayYazi(205 + v.y1 + (360 - v.y1 - v.y2) / 2, 205 + v.y1 + (360 - v.y1 - v.y2) / 2 + v.y2, "?")] }); },
      (v, f) => { const N = icNokta(v.y1, v.y2); N.P = kesisim(N.A, N.B, N.C, N.D);
        return f.geoSahne({ cemberler: [{ m: "_O", r: 1 }], noktalar: { _O: [0, 0], ...N }, kenarlar: [["A", "B"], ["C", "D"]], acilar: [{ k: ["C", "P", "B"], et: "x" }], isaret: ["P"], yazi: [yayYazi(205, 205 + v.y1, D(v.y1)), yayYazi(205 + v.y1 + (360 - v.y1 - v.y2) / 2, 205 + v.y1 + (360 - v.y1 - v.y2) / 2 + v.y2, D(v.y2))] }); },
      (v, f) => { const N = icNokta(v.y1, v.y2); N.P = kesisim(N.A, N.B, N.C, N.D);
        return f.geoSahne({ cemberler: [{ m: "_O", r: 1 }], noktalar: { _O: [0, 0], ...N }, kenarlar: [["A", "B"], ["C", "D"]], acilar: [{ k: ["A", "P", "C"], et: D(v.x0) }], yazi: [yayYazi(205, 205 + v.y1, "?"), { p: [0, 1.36], et: "AC : BD = " + v.p + " : " + v.q }], konum: { P: [-16, -4] } }); },
      (v, f) => { const N = icNokta(v.y1, v.y2); N.P = kesisim(N.A, N.B, N.C, N.D);
        return f.geoSahne({ cemberler: [{ m: "_O", r: 1 }], noktalar: { _O: [0, 0], ...N }, kenarlar: [["A", "B"], ["C", "D"], { s: ["_O", "A"], kesik: true }, { s: ["_O", "C"], kesik: true }], acilar: [{ k: ["A", "P", "C"], et: "x" }], yazi: [{ p: [0, -1.42], et: "m(AOC) = " + D(v.y1) }, yayYazi(205 + v.y1 + (360 - v.y1 - v.y2) / 2, 205 + v.y1 + (360 - v.y1 - v.y2) / 2 + v.y2, D(v.y2))] }); },
    ],
    "mat-12-cember-dis-aci": [
      (v, f) => { const N = disNokta(v.y1, v.y2);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], ...N }, kenarlar: [["P", "A"], ["P", "C"]], acilar: [{ k: ["A", "P", "C"], et: "x", r: 26 }], yazi: [yayYazi(180 - v.y1 / 2, 180 + v.y1 / 2, D(v.y1), 1.25), yayYazi(-v.y2 / 2, v.y2 / 2, D(v.y2), 0.72)], konum: { O: [0, 13] } }); },
      (v, f) => { const N = disNokta(v.y1, v.y2);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], ...N }, kenarlar: [["P", "A"], ["P", "C"]], acilar: [{ k: ["A", "P", "C"], et: D(v.x0), r: 26 }], yazi: [yayYazi(180 - v.y1 / 2, 180 + v.y1 / 2, D(v.y1), 1.25), yayYazi(-v.y2 / 2, v.y2 / 2, "?", 0.72)], isaret: ["P"], konum: { O: [0, 13] } }); },
      (v, f) => { const N = disNokta(v.y1, v.y2), T0 = P(70), d = 1 / Math.cos(rad(70)), Pp = [d, 0], tA = P(180 + v.y1 / 2), tB = P(-v.y2 / 2);
        const Pq = kesisim(tA, tB, T0, Pp);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], T: T0, A: tA, B: tB, P: Pq }, kenarlar: [["P", "A"], ["P", "T"]], acilar: [{ k: ["A", "P", "T"], et: "x", r: 24 }], yazi: [{ p: [-0.3, 1.22], et: D(v.y1) }, { p: [0.95, 0.1], et: D(v.y2) }], konum: { O: [0, 13] } }); },
      (v, f) => { const h = (180 - v.y2) / 2, T1 = P(h), T2 = P(-h), d = 1 / Math.cos(rad(h));
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: T1, B: T2, P: [d, 0] }, kenarlar: [["P", "A"], ["P", "B"], { s: ["O", "A"], kesik: true }, { s: ["O", "B"], kesik: true }], acilar: [{ k: ["A", "P", "B"], et: "x", r: 22 }, { k: ["O", "A", "P"], dik: true, r: 7 }, { k: ["O", "B", "P"], dik: true, r: 7 }], yazi: [yayYazi(-h, h, D(v.y2), 0.55)], konum: { O: [-12, 0] } }); },
      (v, f) => { const N = disNokta(v.y1, v.y2);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], ...N }, kenarlar: [["P", "A"], ["P", "C"], { s: ["B", "D"], kesik: true }], acilar: [{ k: ["A", "P", "C"], et: D(v.x0), r: 26 }], yazi: [yayYazi(180 - v.y1 / 2, 180 + v.y1 / 2, "?", 1.25), yayYazi(-v.y2 / 2, v.y2 / 2, D(v.y2), 0.72)], konum: { O: [0, 13] } }); },
    ],
    "mat-12-kirisler-dortgeni": [
      (v, f) => f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: P(210), B: P(320), C: P(40), D: P(125) }, kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]], acilar: [{ k: ["D", "A", "B"], et: D(v.a) }, { k: ["B", "C", "D"], et: "x" }] }),
      (v, f) => f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: P(200), B: P(300), C: P(30), D: P(110) }, kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]], acilar: [{ k: ["A", "B", "C"], et: D(v.a) }, { k: ["C", "D", "A"], et: "x" }], dolgu: [{ p: ["A", "B", "C", "D"], cls: "liq" }] }),
      (v, f) => f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: P(215), B: P(320), C: P(35), D: P(130), _E: [P(35)[0] + 0.55 * (P(35)[0] - P(320)[0]), P(35)[1] + 0.55 * (P(35)[1] - P(320)[1])] }, kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["C", "_E"], kesik: true }], acilar: [{ k: ["D", "A", "B"], et: D(v.a) }, { k: ["D", "C", "_E"], et: "x" }] }),
      (v, f) => f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: P(205), B: P(315), C: P(45), D: P(120) }, kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]], acilar: [{ k: ["D", "A", "B"], et: "3x + " + v.p + "°" }, { k: ["B", "C", "D"], et: "2x + " + v.q + "°" }] }),
      (v, f) => f.geoSahne({ ...cember, noktalar: { O: [0, 0], B: P(180), D: P(0), A: P(240), C: P(80) }, kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["B", "D"], kesik: true }], acilar: [{ k: ["A", "B", "D"], et: D(v.a) }, { k: ["A", "D", "B"], et: "x" }], konum: { O: [0, -12] } }),
    ],
    "mat-12-cevrel-cember": [
      (v, f) => { const t = Math.atan2(v.a, v.b), C = P(180 - 2 * (t * 180) / Math.PI);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: [-1, 0], B: [1, 0], C }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], acilar: [{ k: ["A", "C", "B"], dik: true, r: 8 }], etiket: [{ s: ["C", "A"], et: v.a + " cm" }, { s: ["C", "B"], et: v.b + " cm" }], yazi: [{ p: [0, -1.3], et: "r = ?" }], konum: { O: [0, -12] } }); },
      (v, f) => { const C = P(118);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: [-1, 0], B: [1, 0], C }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], acilar: [{ k: ["A", "C", "B"], dik: true, r: 8 }], etiket: [{ s: ["C", "A"], et: v.a + " cm" }, { s: ["C", "B"], et: "x" }], yazi: [{ p: [0.35, -0.75], et: "r = " + f.n(v.c / 2) + " cm" }], konum: { O: [0, -12] } }); },
      (v, f) => { const C = P(60);
        return f.geoSahne({ cemberler: [{ m: "O", r: 1, dolgu: true }], noktalar: { O: [0, 0], A: [-1, 0], B: [1, 0], C }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], acilar: [{ k: ["A", "C", "B"], dik: true, r: 8 }], etiket: [{ s: ["C", "A"], et: v.a + " cm" }, { s: ["C", "B"], et: v.b + " cm" }], konum: { O: [0, -12] } }); },
      (v, f) => { const t = Math.atan2(v.a, v.b);
        return f.geoSahne({ cemberler: [{ m: "_O", r: 1 }], noktalar: { _O: [0, 0], A: [-Math.cos(t), -Math.sin(t)], B: [Math.cos(t), -Math.sin(t)], C: [Math.cos(t), Math.sin(t)], D: [-Math.cos(t), Math.sin(t)] }, kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["A", "C"], kesik: true }], etiket: [{ s: ["A", "B"], et: v.b + " cm" }, { s: ["B", "C"], et: v.a + " cm" }], yazi: [{ p: [0, -1.32], et: "r = ?" }] }); },
      (v, f) => { const C = P(2 * v.a);
        return f.geoSahne({ ...cember, noktalar: { O: [0, 0], A: [-1, 0], B: [1, 0], C }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], acilar: [{ k: ["C", "A", "B"], et: D(v.a) }, { k: ["C", "B", "A"], et: "x" }], konum: { O: [0, -12] } }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-geometri", grade: 11, celdiriciIsaret: true, ...t }));

  // ---------- 1) Çemberde iç açı ----------
  add({
    id: "mat-12-cember-ic-aci", level: 2,
    ...K({ y1: { min: 40, max: 140 }, y2: { min: 30, max: 120 }, x: "(y1 + y2) / 2", d1: "y1 + y2", d2: "abs(y1 - y2) / 2", d3: "180 - (y1 + y2) / 2", d4: "y1 / 2" },
      ["(y1 + y2) % 2 == 0", "y1 % 2 == 0", "y1 + y2 <= 240", "y1 != y2", "abs(y1 - y2) >= 10"],
      T("Şekilde çemberin [AB] ve [CD] kirişleri P noktasında kesişiyor. AC yayı {y1}°, BD yayı {y2}° olduğuna göre m(APC) = x kaç derecedir?",
        "In the figure, chords [AB] and [CD] of the circle meet at P. Arc AC is {y1}° and arc BD is {y2}°. How many degrees is m(APC) = x?",
        "In der Abbildung schneiden sich die Sehnen [AB] und [CD] des Kreises in P. Der Bogen AC misst {y1}°, der Bogen BD {y2}°. Wie viel Grad misst m(APC) = x?"),
      S(["İki kiriş çemberin içinde kesişince oluşan açı, gördüğü iki yayın toplamının yarısıdır.", "x = ({y1}° + {y2}°) / 2 = {x}°."],
        ["The angle formed by two chords crossing inside a circle is half the sum of the two arcs it cuts off.", "x = ({y1}° + {y2}°) / 2 = {x}°."],
        ["Der Winkel zweier sich im Kreis schneidender Sehnen ist die Hälfte der Summe der beiden Bögen, die er einschließt.", "x = ({y1}° + {y2}°) / 2 = {x}°."]), DER),
    // Kurgular: iki yaydan açı, açıdan yay, komşu açı, yay oranından yay, merkez açı ile birlikte
    scenarios: [
      {},
      K({ y1: { min: 40, max: 140 }, y2: { min: 30, max: 120 }, x0: "(y1 + y2) / 2", x: "y2", d1: "2 * x0 + y1", d2: "x0 - y1 / 2", d3: "y1", d4: "x0" },
        ["(y1 + y2) % 2 == 0", "y1 + y2 <= 240", "y1 != y2", "abs(y1 - y2) >= 10", "2 * x0 + y1 <= 400"],
        T("Şekilde çemberin [AB] ve [CD] kirişleri P noktasında kesişiyor. m(APC) = {x0}° ve AC yayı {y1}° olduğuna göre BD yayı kaç derecedir?",
          "In the figure, chords [AB] and [CD] of the circle meet at P. m(APC) = {x0}° and arc AC is {y1}°. How many degrees is arc BD?",
          "In der Abbildung schneiden sich die Sehnen [AB] und [CD] in P. m(APC) = {x0}° und der Bogen AC misst {y1}°. Wie viel Grad misst der Bogen BD?"),
        S(["m(APC) = (AC + BD) / 2 ⇒ {x0} = ({y1} + BD) / 2.", "AC + BD = {=2*x0}° ⇒ BD = {=2*x0} − {y1} = {x}°."],
          ["m(APC) = (AC + BD) / 2 ⇒ {x0} = ({y1} + BD) / 2.", "AC + BD = {=2*x0}° ⇒ BD = {=2*x0} − {y1} = {x}°."],
          ["m(APC) = (AC + BD) / 2 ⇒ {x0} = ({y1} + BD) / 2.", "AC + BD = {=2*x0}° ⇒ BD = {=2*x0} − {y1} = {x}°."]), DER),
      K({ y1: { min: 40, max: 140 }, y2: { min: 30, max: 120 }, x: "180 - (y1 + y2) / 2", d1: "(y1 + y2) / 2", d2: "360 - y1 - y2", d3: "180 - y1", d4: "90 - (y1 + y2) / 4" },
        ["(y1 + y2) % 4 == 0", "y1 + y2 <= 240", "y1 != y2", "abs(y1 - y2) >= 10"],
        T("Çemberin içinde kesişen [AB] ve [CD] kirişlerinin gördüğü yaylardan AC {y1}°, BD {y2}° ölçüsündedir. Şekilde x ile gösterilen CPB açısı, APC açısının komşusudur. Buna göre x kaç derecedir?",
          "In the figure, chords [AB] and [CD] meet at P. Arc AC is {y1}° and arc BD is {y2}°. How many degrees is m(CPB) = x?",
          "In der Abbildung schneiden sich die Sehnen [AB] und [CD] in P. Der Bogen AC misst {y1}°, der Bogen BD {y2}°. Wie viel Grad misst m(CPB) = x?"),
        S(["m(APC) = ({y1}° + {y2}°) / 2 = {=(y1+y2)/2}°.", "CPB açısı APC açısının bütünleri: x = 180° − {=(y1+y2)/2}° = {x}°."],
          ["m(APC) = ({y1}° + {y2}°) / 2 = {=(y1+y2)/2}°.", "Angle CPB is supplementary to APC: x = 180° − {=(y1+y2)/2}° = {x}°."],
          ["m(APC) = ({y1}° + {y2}°) / 2 = {=(y1+y2)/2}°.", "Der Winkel CPB ergänzt APC zu 180°: x = 180° − {=(y1+y2)/2}° = {x}°."]), DER),
      K({ k: { min: 10, max: 30 }, p: { values: [2, 3] }, q: { values: [3, 4, 5] }, y1: "p * k", y2: "q * k", x0: "(y1 + y2) / 2", x: "y1", d1: "y2", d2: "x0", d3: "2 * x0", d4: "x0 - k" },
        ["p != q", "(y1 + y2) % 2 == 0", "y1 + y2 <= 240"],
        T("Şekilde çemberin [AB] ve [CD] kirişleri P noktasında kesişiyor. m(APC) = {x0}° ve AC yayının BD yayına oranı {p}/{q} olduğuna göre AC yayı kaç derecedir?",
          "In the figure, chords [AB] and [CD] meet at P. m(APC) = {x0}° and the ratio of arc AC to arc BD is {p}/{q}. How many degrees is arc AC?",
          "In der Abbildung schneiden sich die Sehnen [AB] und [CD] in P. m(APC) = {x0}°, und der Bogen AC verhält sich zum Bogen BD wie {p}/{q}. Wie viel Grad misst der Bogen AC?"),
        S(["AC + BD = 2 · {x0}° = {=2*x0}°.", "AC = {p}k, BD = {q}k ⇒ {=p+q}k = {=2*x0} ⇒ k = {k}.", "AC = {p} · {k} = {x}°."],
          ["AC + BD = 2 · {x0}° = {=2*x0}°.", "AC = {p}k, BD = {q}k ⇒ {=p+q}k = {=2*x0} ⇒ k = {k}.", "AC = {p} · {k} = {x}°."],
          ["AC + BD = 2 · {x0}° = {=2*x0}°.", "AC = {p}k, BD = {q}k ⇒ {=p+q}k = {=2*x0} ⇒ k = {k}.", "AC = {p} · {k} = {x}°."]), DER),
      K({ y1: { min: 40, max: 140 }, y2: { min: 30, max: 120 }, x: "(y1 + y2) / 2", d1: "y1 / 2 + y2", d2: "y1", d3: "(y1 - y2) / 2 + 90", d4: "y1 / 2" },
        ["(y1 + y2) % 2 == 0", "y1 % 2 == 0", "y1 + y2 <= 240", "y1 != y2", "abs(y1 - y2) >= 10"],
        T("O merkezli çemberde [AB] ve [CD] kirişleri P noktasında kesişiyor. m(AOC) = {y1}° ve BD yayı {y2}° olduğuna göre m(APC) = x kaç derecedir?",
          "In the circle with centre O, chords [AB] and [CD] meet at P. m(AOC) = {y1}° and arc BD is {y2}°. How many degrees is m(APC) = x?",
          "Im Kreis mit Mittelpunkt O schneiden sich die Sehnen [AB] und [CD] in P. m(AOC) = {y1}° und der Bogen BD misst {y2}°. Wie viel Grad misst m(APC) = x?"),
        S(["Merkez açı gördüğü yaya eşittir: AC yayı = {y1}°.", "x = ({y1}° + {y2}°) / 2 = {x}°."],
          ["A central angle equals its arc: arc AC = {y1}°.", "x = ({y1}° + {y2}°) / 2 = {x}°."],
          ["Ein Mittelpunktswinkel ist so groß wie sein Bogen: Bogen AC = {y1}°.", "x = ({y1}° + {y2}°) / 2 = {x}°."]), DER),
    ],
  });

  // ---------- 2) Çemberde dış açı ----------
  add({
    id: "mat-12-cember-dis-aci", level: 2,
    ...K({ y1: { min: 100, max: 200 }, y2: { min: 20, max: 90 }, x: "(y1 - y2) / 2", d1: "(y1 + y2) / 2", d2: "y1 - y2", d3: "180 - (y1 - y2) / 2", d4: "y1 / 2" },
      ["(y1 - y2) % 2 == 0", "y1 + y2 <= 300", "y1 - y2 >= 30", "y1 - y2 <= 80"],
      T("Şekilde çemberin dışındaki P noktasından çizilen iki kesen çemberi B, A ve D, C noktalarında kesiyor. AC yayı {y1}°, BD yayı {y2}° olduğuna göre m(APC) = x kaç derecedir?",
        "In the figure, two secants from the outside point P meet the circle at B, A and D, C. Arc AC is {y1}° and arc BD is {y2}°. How many degrees is m(APC) = x?",
        "In der Abbildung schneiden zwei Sekanten vom äußeren Punkt P den Kreis in B, A und D, C. Der Bogen AC misst {y1}°, der Bogen BD {y2}°. Wie viel Grad misst m(APC) = x?"),
      S(["Çemberin dışında kesişen iki kesenin açısı, gördüğü büyük yay ile küçük yayın farkının yarısıdır.", "x = ({y1}° − {y2}°) / 2 = {x}°."],
        ["The angle between two secants meeting outside a circle is half the difference of the far and near arcs.", "x = ({y1}° − {y2}°) / 2 = {x}°."],
        ["Der Winkel zweier Sekanten, die sich außerhalb des Kreises schneiden, ist die halbe Differenz des fernen und des nahen Bogens.", "x = ({y1}° − {y2}°) / 2 = {x}°."]), DER),
    // Kurgular: iki kesen, açıdan küçük yay, teğet-kesen, iki teğet, açıdan büyük yay
    scenarios: [
      {},
      K({ y1: { min: 100, max: 200 }, y2: { min: 20, max: 90 }, x0: "(y1 - y2) / 2", x: "y2", d1: "y1 - x0", d2: "x0", d3: "y1 + 2 * x0", d4: "2 * x0" },
        ["(y1 - y2) % 2 == 0", "y1 + y2 <= 300", "y1 - y2 >= 30", "y1 - y2 <= 80"],
        T("Şekilde P noktasından çizilen iki kesen çemberi B, A ve D, C noktalarında kesiyor. m(APC) = {x0}° ve AC yayı {y1}° olduğuna göre BD yayı kaç derecedir?",
          "In the figure, two secants from P meet the circle at B, A and D, C. m(APC) = {x0}° and arc AC is {y1}°. How many degrees is arc BD?",
          "In der Abbildung schneiden zwei Sekanten von P den Kreis in B, A und D, C. m(APC) = {x0}° und der Bogen AC misst {y1}°. Wie viel Grad misst der Bogen BD?"),
        S(["m(APC) = (AC − BD) / 2 ⇒ {x0} = ({y1} − BD) / 2.", "BD = {y1} − 2 · {x0} = {x}°."],
          ["m(APC) = (AC − BD) / 2 ⇒ {x0} = ({y1} − BD) / 2.", "BD = {y1} − 2 · {x0} = {x}°."],
          ["m(APC) = (AC − BD) / 2 ⇒ {x0} = ({y1} − BD) / 2.", "BD = {y1} − 2 · {x0} = {x}°."]), DER),
      K({ y1: { min: 100, max: 200 }, y2: { min: 20, max: 90 }, x: "(y1 - y2) / 2", d1: "(y1 + y2) / 2", d2: "y1 - y2", d3: "y1 / 2", d4: "90 - y2 / 2" },
        ["(y1 - y2) % 2 == 0", "y1 + y2 <= 300", "y1 - y2 >= 30", "y1 - y2 <= 80"],
        T("Şekilde P noktasından çembere [PT] teğeti ve çemberi B ile A noktalarında kesen bir kesen çizilmiştir. Teğet ile kesen arasında kalan uzak yay (AT) {y1}°, yakın yay (BT) {y2}° olduğuna göre m(APT) = x kaç derecedir?",
          "In the figure, a tangent [PT] and a secant meeting the circle at B and A are drawn from P. The far arc (AT) between them is {y1}° and the near arc (BT) is {y2}°. How many degrees is m(APT) = x?",
          "In der Abbildung sind von P die Tangente [PT] und eine Sekante durch B und A gezeichnet. Der ferne Bogen (AT) misst {y1}°, der nahe Bogen (BT) {y2}°. Wie viel Grad misst m(APT) = x?"),
        S(["Teğet ile kesenin dış açısı da uzak ve yakın yayların farkının yarısıdır.", "x = ({y1}° − {y2}°) / 2 = {x}°."],
          ["The outside angle of a tangent and a secant is also half the difference of the far and near arcs.", "x = ({y1}° − {y2}°) / 2 = {x}°."],
          ["Auch der Außenwinkel von Tangente und Sekante ist die halbe Differenz von fernem und nahem Bogen.", "x = ({y1}° − {y2}°) / 2 = {x}°."]), DER),
      K({ y2: { min: 40, max: 120 }, x: "180 - y2", d1: "y2 / 2", d2: "180 - y2 / 2", d3: "360 - y2", d4: "90 - y2 / 2" },
        ["y2 % 2 == 0", "y2 != 90", "y2 != 120"],
        T("Şekilde P noktasından O merkezli çembere [PA] ve [PB] teğetleri çizilmiştir. Teğetlerin arasında kalan küçük AB yayı {y2}° olduğuna göre m(APB) = x kaç derecedir?",
          "In the figure, tangents [PA] and [PB] are drawn from P to the circle with centre O. The minor arc AB between the tangents is {y2}°. How many degrees is m(APB) = x?",
          "In der Abbildung sind von P die Tangenten [PA] und [PB] an den Kreis mit Mittelpunkt O gezeichnet. Der kleine Bogen AB zwischen ihnen misst {y2}°. Wie viel Grad misst m(APB) = x?"),
        S(["Büyük AB yayı 360° − {y2}° = {=360-y2}°.", "x = ({=360-y2}° − {y2}°) / 2 = {x}°. (Ya da OAPB dörtgeninde: x = 180° − {y2}°.)"],
          ["The major arc AB is 360° − {y2}° = {=360-y2}°.", "x = ({=360-y2}° − {y2}°) / 2 = {x}°. (Or in quadrilateral OAPB: x = 180° − {y2}°.)"],
          ["Der große Bogen AB misst 360° − {y2}° = {=360-y2}°.", "x = ({=360-y2}° − {y2}°) / 2 = {x}°. (Oder im Viereck OAPB: x = 180° − {y2}°.)"]), DER),
      K({ y1: { min: 100, max: 200 }, y2: { min: 20, max: 90 }, x0: "(y1 - y2) / 2", x: "y1", d1: "y2 + x0", d2: "2 * x0", d3: "y1 + y2", d4: "y2 + 4 * x0" },
        ["(y1 - y2) % 2 == 0", "y1 + y2 <= 300", "y1 - y2 >= 30", "y1 - y2 <= 80", "y2 + 4 * x0 != y1"],
        T("Çemberin dışındaki P noktasından iki kesen çiziliyor; aralarındaki açı {x0}°, iki kesenin arasında kalan yakın yay {y2}° ölçüsündedir. Uzak yay kaç derecedir?",
          "In the figure, two secants from P meet the circle at B, A and D, C. m(APC) = {x0}° and arc BD is {y2}°. How many degrees is arc AC?",
          "In der Abbildung schneiden zwei Sekanten von P den Kreis in B, A und D, C. m(APC) = {x0}° und der Bogen BD misst {y2}°. Wie viel Grad misst der Bogen AC?"),
        S(["(AC − {y2}) / 2 = {x0} ⇒ AC − {y2} = {=2*x0}.", "AC = {=2*x0} + {y2} = {x}°."],
          ["(AC − {y2}) / 2 = {x0} ⇒ AC − {y2} = {=2*x0}.", "AC = {=2*x0} + {y2} = {x}°."],
          ["(AC − {y2}) / 2 = {x0} ⇒ AC − {y2} = {=2*x0}.", "AC = {=2*x0} + {y2} = {x}°."]), DER),
    ],
  });

  // ---------- 3) Kirişler dörtgeni ----------
  add({
    id: "mat-12-kirisler-dortgeni", level: 2,
    ...K({ a: { min: 55, max: 125 }, x: "180 - a", d1: "a", d2: "360 - a", d3: "90 - a / 2", d4: "180 - a / 2" },
      ["a != 90", "a % 2 == 0"],
      T("Şekildeki ABCD dörtgeninin bütün köşeleri çemberin üzerindedir. m(DAB) = {a}° olduğuna göre m(BCD) = x kaç derecedir?",
        "All vertices of quadrilateral ABCD in the figure lie on the circle. m(DAB) = {a}°. How many degrees is m(BCD) = x?",
        "Alle Ecken des Vierecks ABCD in der Abbildung liegen auf dem Kreis. m(DAB) = {a}°. Wie viel Grad misst m(BCD) = x?"),
      S(["Kirişler dörtgeninde karşılıklı açıların toplamı 180°'dir (iki açı birlikte bütün çemberi görür).", "x = 180° − {a}° = {x}°."],
        ["In a cyclic quadrilateral opposite angles add up to 180° (together they cut off the whole circle).", "x = 180° − {a}° = {x}°."],
        ["Im Sehnenviereck ergänzen sich gegenüberliegende Winkel zu 180° (zusammen schließen sie den ganzen Kreis ein).", "x = 180° − {a}° = {x}°."]), DER),
    // Kurgular: A'dan C, B'den D, dış açı, cebirsel açılar, çap ile dik açı
    scenarios: [
      {},
      K({ a: { min: 55, max: 125 }, x: "180 - a", d1: "a", d2: "360 - 2 * a", d3: "90 + a / 2", d4: "a / 2" },
        ["a != 90", "a % 2 == 0"],
        T("ABCD kirişler dörtgeninde m(ABC) = {a}° olduğuna göre m(CDA) = x kaç derecedir?",
          "In cyclic quadrilateral ABCD, m(ABC) = {a}°. How many degrees is m(CDA) = x?",
          "Im Sehnenviereck ABCD ist m(ABC) = {a}°. Wie viel Grad misst m(CDA) = x?"),
        S(["B ve D karşılıklı köşelerdir: m(ABC) + m(CDA) = 180°.", "x = 180° − {a}° = {x}°."],
          ["B and D are opposite vertices: m(ABC) + m(CDA) = 180°.", "x = 180° − {a}° = {x}°."],
          ["B und D liegen gegenüber: m(ABC) + m(CDA) = 180°.", "x = 180° − {a}° = {x}°."]), DER),
      K({ a: { min: 55, max: 125 }, x: "a", d1: "180 - a", d2: "a / 2", d3: "360 - a", d4: "90 + a / 2" },
        ["a != 90", "a % 2 == 0"],
        T("Şekildeki ABCD kirişler dörtgeninde [BC] kenarı C noktasından uzatılıyor. m(DAB) = {a}° olduğuna göre C köşesindeki dış açı x kaç derecedir?",
          "In cyclic quadrilateral ABCD in the figure, side [BC] is extended beyond C. m(DAB) = {a}°. How many degrees is the exterior angle x at C?",
          "Im Sehnenviereck ABCD der Abbildung wird die Seite [BC] über C hinaus verlängert. m(DAB) = {a}°. Wie viel Grad misst der Außenwinkel x bei C?"),
        S(["m(BCD) = 180° − {a}° = {=180-a}°.", "Dış açı iç açının bütünleridir: x = 180° − {=180-a}° = {x}°, yani karşı köşedeki iç açıya eşittir."],
          ["m(BCD) = 180° − {a}° = {=180-a}°.", "The exterior angle is supplementary to the interior one: x = 180° − {=180-a}° = {x}°, equal to the opposite interior angle."],
          ["m(BCD) = 180° − {a}° = {=180-a}°.", "Der Außenwinkel ergänzt den Innenwinkel zu 180°: x = 180° − {=180-a}° = {x}°, also so groß wie der gegenüberliegende Innenwinkel."]), DER),
      K({ x: { min: 15, max: 30 }, p: { min: 5, max: 20 }, q: { min: 5, max: 30 }, d1: "x + 5", d2: "3 * x + p", d3: "x - 5", d4: "(180 - p - q) / 4" },
        ["5 * x + p + q == 180", "p != q"],
        T("ABCD kirişler dörtgeninde m(DAB) = (3x + {p})° ve m(BCD) = (2x + {q})° olduğuna göre x kaçtır?",
          "In cyclic quadrilateral ABCD, m(DAB) = (3x + {p})° and m(BCD) = (2x + {q})°. What is x?",
          "Im Sehnenviereck ABCD ist m(DAB) = (3x + {p})° und m(BCD) = (2x + {q})°. Wie groß ist x?"),
        S(["Karşılıklı açılar: (3x + {p}) + (2x + {q}) = 180.", "5x = {=180-p-q} ⇒ x = {x}."],
          ["Opposite angles: (3x + {p}) + (2x + {q}) = 180.", "5x = {=180-p-q} ⇒ x = {x}."],
          ["Gegenüberliegende Winkel: (3x + {p}) + (2x + {q}) = 180.", "5x = {=180-p-q} ⇒ x = {x}."]), { unit: "" }),
      K({ a: { min: 20, max: 70 }, x: "90 - a", d1: "a", d2: "180 - a", d3: "90 + a", d4: "2 * a" },
        ["a != 45", "a != 30", "a != 60"],
        T("Şekilde [BD] çemberin çapıdır ve A, C noktaları çemberin üzerindedir. m(ABD) = {a}° olduğuna göre m(ADB) = x kaç derecedir?",
          "In the figure, [BD] is a diameter of the circle and A, C lie on the circle. m(ABD) = {a}°. How many degrees is m(ADB) = x?",
          "In der Abbildung ist [BD] ein Durchmesser, und A, C liegen auf dem Kreis. m(ABD) = {a}°. Wie viel Grad misst m(ADB) = x?"),
        S(["Çapı gören çevre açı diktir: m(BAD) = 90°.", "ABD üçgeninde x = 180° − 90° − {a}° = {x}°."],
          ["An inscribed angle on a diameter is a right angle: m(BAD) = 90°.", "In triangle ABD, x = 180° − 90° − {a}° = {x}°."],
          ["Ein Umfangswinkel über einem Durchmesser ist ein rechter Winkel: m(BAD) = 90°.", "Im Dreieck ABD ist x = 180° − 90° − {a}° = {x}°."]), DER),
    ],
  });

  // ---------- 4) Dik üçgenin çevrel çemberi ----------
  const UC = (k) => ({ t: { min: 1, max: 4 }, k, a: "k * pick(t, 3, 5, 8, 7)", b: "k * pick(t, 4, 12, 15, 24)", c: "k * pick(t, 5, 13, 17, 25)" });
  add({
    id: "mat-12-cevrel-cember", level: 2,
    ...K({ ...UC({ min: 1, max: 3 }), x: "c / 2", d1: "c", d2: "(a + b) / 2", d3: "a * b / c", d4: "(a + b + c) / 2" },
      ["c % 2 == 0"],
      T("Şekilde ABC dik üçgeninin köşeleri çemberin üzerindedir; C açısı diktir. |CA| = {a} cm ve |CB| = {b} cm olduğuna göre çemberin yarıçapı kaç cm'dir?",
        "In the figure, the vertices of right triangle ABC lie on the circle; the right angle is at C. |CA| = {a} cm and |CB| = {b} cm. What is the radius of the circle, in cm?",
        "In der Abbildung liegen die Ecken des rechtwinkligen Dreiecks ABC auf dem Kreis; der rechte Winkel liegt bei C. |CA| = {a} cm und |CB| = {b} cm. Wie groß ist der Radius in cm?"),
      S(["Dik açı çapı görür; hipotenüs [AB] çaptır.", "|AB| = √({a}² + {b}²) = {c} cm.", "r = {c} / 2 = {x} cm."],
        ["A right angle stands on a diameter; the hypotenuse [AB] is a diameter.", "|AB| = √({a}² + {b}²) = {c} cm.", "r = {c} / 2 = {x} cm."],
        ["Ein rechter Winkel steht auf einem Durchmesser; die Hypotenuse [AB] ist ein Durchmesser.", "|AB| = √({a}² + {b}²) = {c} cm.", "r = {c} / 2 = {x} cm."]), { unit: "cm" }),
    // Kurgular: yarıçap, yarıçaptan dik kenar, daire alanı, dikdörtgenin çevrel çemberi, açı
    scenarios: [
      {},
      K({ ...UC({ min: 2, max: 4 }), x: "b", d1: "c", d2: "c - a", d3: "a + b", d4: "c / 2" },
        ["c % 2 == 0", "c - a != b"],
        T("Şekilde ABC dik üçgeni yarıçapı {=c/2} cm olan çembere içten çizilmiştir; C açısı diktir ve |CA| = {a} cm'dir. |CB| = x kaç cm'dir?",
          "In the figure, right triangle ABC is inscribed in a circle of radius {=c/2} cm; the right angle is at C and |CA| = {a} cm. How many cm is |CB| = x?",
          "In der Abbildung ist das rechtwinklige Dreieck ABC einem Kreis mit Radius {=c/2} cm einbeschrieben; der rechte Winkel liegt bei C, |CA| = {a} cm. Wie viele cm misst |CB| = x?"),
        S(["Hipotenüs çaptır: |AB| = 2 · {=c/2} = {c} cm.", "x² = {c}² − {a}² = {=c*c-a*a} ⇒ x = {x} cm."],
          ["The hypotenuse is a diameter: |AB| = 2 · {=c/2} = {c} cm.", "x² = {c}² − {a}² = {=c*c-a*a} ⇒ x = {x} cm."],
          ["Die Hypotenuse ist ein Durchmesser: |AB| = 2 · {=c/2} = {c} cm.", "x² = {c}² − {a}² = {=c*c-a*a} ⇒ x = {x} cm."]), { unit: "cm" }),
      K({ ...UC({ values: [2, 4] }), x: "3 * c * c / 4", d1: "3 * c * c", d2: "3 * c", d3: "a * b / 2", d4: "3 * c * c / 2" },
        [],
        T("Dik kenarları {a} cm ve {b} cm olan bir dik üçgen, köşeleri çemberin üzerinde olacak biçimde dairesel bir levhaya çiziliyor. Levhanın alanı kaç cm²'dir? (π = 3 alınız.)",
          "A right triangle with legs {a} cm and {b} cm is drawn on a circular plate so that its vertices lie on the circle. What is the area of the plate in cm²? (Take π = 3.)",
          "Ein rechtwinkliges Dreieck mit den Katheten {a} cm und {b} cm wird so auf eine Kreisscheibe gezeichnet, dass seine Ecken auf dem Rand liegen. Wie groß ist die Fläche der Scheibe in cm²? (π = 3.)"),
        S(["Hipotenüs çaptır: √({a}² + {b}²) = {c} cm, r = {=c/2} cm.", "Alan = 3 · {=c/2}² = {x} cm²."],
          ["The hypotenuse is a diameter: √({a}² + {b}²) = {c} cm, r = {=c/2} cm.", "Area = 3 · {=c/2}² = {x} cm²."],
          ["Die Hypotenuse ist ein Durchmesser: √({a}² + {b}²) = {c} cm, r = {=c/2} cm.", "Fläche = 3 · {=c/2}² = {x} cm²."]), { unit: "cm²" }),
      K({ ...UC({ min: 2, max: 4 }), x: "c / 2", d1: "c", d2: "(a + b) / 2", d3: "a + b", d4: "(a + b) / 4" },
        ["c % 2 == 0"],
        T("Kenarları {b} cm ve {a} cm olan bir dikdörtgenin dört köşesi bir çemberin üzerindedir. Çemberin yarıçapı kaç cm'dir?",
          "All four vertices of a {b} cm by {a} cm rectangle lie on a circle. What is the radius of the circle, in cm?",
          "Alle vier Ecken eines Rechtecks mit den Seiten {b} cm und {a} cm liegen auf einem Kreis. Wie groß ist sein Radius in cm?"),
        S(["Dikdörtgenin köşegeni çaptır (her köşedeki dik açı bir köşegeni görür).", "Köşegen = √({b}² + {a}²) = {c} cm; r = {x} cm."],
          ["The diagonal of the rectangle is a diameter (each right angle stands on a diagonal).", "Diagonal = √({b}² + {a}²) = {c} cm; r = {x} cm."],
          ["Die Diagonale des Rechtecks ist ein Durchmesser (jeder rechte Winkel steht auf einer Diagonale).", "Diagonale = √({b}² + {a}²) = {c} cm; r = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 20, max: 70 }, x: "90 - a", d1: "a", d2: "180 - 2 * a", d3: "90 + a", d4: "2 * a" },
        ["a != 45", "a != 30", "a != 60"],
        T("Şekilde [AB] çemberin çapı, C çemberin üzerinde bir noktadır. m(CAB) = {a}° olduğuna göre m(CBA) = x kaç derecedir?",
          "In the figure, [AB] is a diameter of the circle and C is a point on the circle. m(CAB) = {a}°. How many degrees is m(CBA) = x?",
          "In der Abbildung ist [AB] ein Durchmesser, C ein Punkt auf dem Kreis. m(CAB) = {a}°. Wie viel Grad misst m(CBA) = x?"),
        S(["Çapı gören çevre açı diktir: m(ACB) = 90°.", "x = 180° − 90° − {a}° = {x}°."],
          ["An inscribed angle on a diameter is right: m(ACB) = 90°.", "x = 180° − 90° − {a}° = {x}°."],
          ["Ein Umfangswinkel über einem Durchmesser ist ein rechter Winkel: m(ACB) = 90°.", "x = 180° − 90° − {a}° = {x}°."]), DER),
    ],
  });
})();
