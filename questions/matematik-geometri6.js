// MATEMATİK · Geometri 6 (şekilli sorular) — üçgende alan oranları, paralellik ve benzerlik (#241).
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Şekiller ölçekli değildir; verilenleri ve soruyu gösterir.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-geometri6.js bağımsız olarak (noktaları koordinatla kurup alanları ve uzunlukları ölçerek) yeniden hesaplar.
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
  const ara = (P, Q, t) => [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])];
  const tri = (f) => f.ucgenAci(64, 52);

  const SEKIL = {
    "mat-tyt-alan-oran": [
      (v, f) => { const t = tri(f); t.D = ara(t.B, t.C, 0.42);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"], { p: ["A", "B", "D"], cls: "liq" }], kenarlar: [["A", "D"]], etiket: [{ s: ["B", "D"], et: cm(f, v.m) }, { s: ["D", "C"], et: cm(f, v.n) }], yazi: [{ p: [ (t.A[0] + t.B[0] + t.D[0]) / 3, (t.A[1]) / 3 ], et: cm(f, v.S1, " cm²") }, { p: [(t.A[0] + t.D[0] + 1) / 3, t.A[1] / 3], et: "x" }] }); },
      (v, f) => { const t = tri(f); t.D = ara(t.B, t.C, 0.42);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"], { p: ["A", "B", "D"], cls: "liq" }], kenarlar: [["A", "D"]], etiket: [{ s: ["B", "D"], et: (v.m === 1 ? "" : v.m) + "k" }, { s: ["D", "C"], et: (v.n === 1 ? "" : v.n) + "k" }], yazi: [{ p: [0.5, -0.16], et: "A(ABC) = " + cm(f, v.S, " cm²") }, { p: [(t.A[0] + t.D[0]) / 3, t.A[1] / 3], et: "?" }] }); },
      (v, f) => { const t = tri(f); t.D = ara(t.A, t.B, v.p / (v.p + v.q)); t.E = ara(t.A, t.C, v.r / (v.r + v.s));
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"], { p: ["A", "D", "E"], cls: "liq" }], kenarlar: [["D", "E"]], etiket: [{ s: ["A", "D"], et: (v.p === 1 ? "" : v.p) + "a" }, { s: ["D", "B"], et: (v.q === 1 ? "" : v.q) + "a" }, { s: ["A", "E"], et: (v.r === 1 ? "" : v.r) + "b" }, { s: ["E", "C"], et: (v.s === 1 ? "" : v.s) + "b" }], yazi: [{ p: [0.5, -0.16], et: "A(ABC) = " + cm(f, v.S, " cm²") }], konum: { D: [-12, 2], E: [12, 2] } }); },
      (v, f) => { const A = [0, 0], B = [1.6, 0], C = [2.1, 0.9], D = [0.5, 0.9], E = [0.5 + 1.6 * 0.62, 0.9];
        return f.geoSahne({ noktalar: { A, B, C, D, E }, dolgu: [["A", "B", "C", "D"], { p: ["A", "B", "E"], cls: "liq" }], isaret: ["E"], yazi: [{ p: [0.8, -0.22], et: "A(ABCD) = " + cm(f, v.S, " cm²") }] }); },
      (v, f) => { const t = tri(f); t.D = [0.5, 0]; t.E = ara(t.A, t.D, 0.5);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"], { p: ["B", "E", "D"], cls: "liq" }], kenarlar: [["A", "D"], ["B", "E"]], esit: [{ s: ["B", "D"], n: 1 }, { s: ["D", "C"], n: 1 }, { s: ["A", "E"], n: 2 }, { s: ["E", "D"], n: 2 }], yazi: [{ p: [0.5, -0.16], et: "A(ABC) = " + cm(f, v.S, " cm²") }] }); },
    ],
    "mat-tyt-benzerlik-2": [
      (v, f) => { const t = tri(f), k = 0.42; t.D = ara(t.A, t.B, k); t.E = ara(t.A, t.C, k);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["D", "E"]], etiket: [{ s: ["A", "D"], et: cm(f, v.a) }, { s: ["D", "B"], et: cm(f, v.b) }, { s: ["D", "E"], et: cm(f, v.d), taraf: -1 }, { s: ["B", "C"], et: "x" }], yazi: [{ p: [1.12, 0.62], et: "DE ∥ BC" }] }); },
      (v, f) => { const A = [0, 0], B = [1.6, 0], E = [0.8, 0.55], s = 1.6, D = [E[0] + s * (E[0] - B[0]), E[1] + s * (E[1] - B[1])], C = [E[0] + s * (E[0] - A[0]), E[1] + s * (E[1] - A[1])];
        return f.geoSahne({ noktalar: { A, B, C, D, E }, kenarlar: [["A", "B"], ["C", "D"], ["A", "C"], ["B", "D"]], etiket: [{ s: ["A", "B"], et: cm(f, v.p) }, { s: ["C", "D"], et: cm(f, v.q) }, { s: ["A", "E"], et: cm(f, v.m), taraf: -1 }, { s: ["E", "C"], et: "x", taraf: 1 }], yazi: [{ p: [2.6, 1.0], et: "AB ∥ DC" }] }); },
      (v, f) => { const t = tri(f), k = 0.42; t.D = ara(t.A, t.B, k); t.E = ara(t.A, t.C, k);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["D", "E"]], isaret: ["D", "E"], etiket: [{ s: ["A", "D"], et: cm(f, v.a) }, { s: ["D", "B"], et: cm(f, v.b) }, { s: ["A", "E"], et: cm(f, v.c) }, { s: ["E", "C"], et: "x" }], yazi: [{ p: [0.5, -0.16], et: "[DE] ∥ [BC]" }] }); },
      (v, f) => { const t = tri(f), k = v.p / v.q; t.D = ara(t.A, t.B, k); t.E = ara(t.A, t.C, k);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"], { p: ["A", "D", "E"], cls: "liq" }], kenarlar: [["D", "E"]], yazi: [{ p: [0.5, -0.16], et: "|AD| : |AB| = " + v.p + " : " + v.q + ",  DE ∥ BC" }] }); },
      (v, f) => { const t = tri(f), k = 0.4; t.D = ara(t.A, t.B, k); t.E = ara(t.A, t.C, k);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"], { p: ["D", "B", "C", "E"], cls: "liq" }], kenarlar: [["D", "E"]], etiket: [{ s: ["A", "D"], et: "k", taraf: 1 }, { s: ["D", "B"], et: v.r + "k" }], yazi: [{ p: [0.5, -0.16], et: "DE ∥ BC" }] }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-geometri", grade: 10, celdiriciIsaret: true, ...t }));

  // ---------- 1) Orta: üçgende alan oranları ----------
  add({
    id: "mat-tyt-alan-oran", level: 2,
    ...K({ m: { min: 2, max: 9 }, n: { min: 2, max: 9 }, t: { min: 1, max: 6 }, S1: "m * t * 2", x: "n * t * 2", d1: "S1", d2: "S1 * m / n", d3: "S1 + n", d4: "(m + n) * t * 2" },
      ["m != n"],
      T("Şekilde D noktası ABC üçgeninin [BC] kenarı üzerindedir. |BD| = {m} cm, |DC| = {n} cm ve A(ABD) = {S1} cm² olduğuna göre A(ADC) = x kaç cm²'dir?",
        "In the figure, D lies on side [BC] of triangle ABC. |BD| = {m} cm, |DC| = {n} cm and Area(ABD) = {S1} cm². How many cm² is Area(ADC) = x?",
        "In der Abbildung liegt D auf der Seite [BC] des Dreiecks ABC. |BD| = {m} cm, |DC| = {n} cm und A(ABD) = {S1} cm². Wie viele cm² misst A(ADC) = x?"),
      S(["ABD ve ADC üçgenlerinin A'dan BC'ye inen yüksekliği ortaktır.", "Yükseklikleri eşit üçgenlerin alanları tabanlarıyla orantılıdır: x / {S1} = {n} / {m}.", "x = {x} cm²."],
        ["Triangles ABD and ADC share the height from A to BC.", "With equal heights, areas are proportional to bases: x / {S1} = {n} / {m}.", "x = {x} cm²."],
        ["Die Dreiecke ABD und ADC haben dieselbe Höhe von A auf BC.", "Bei gleicher Höhe verhalten sich die Flächen wie die Grundseiten: x / {S1} = {n} / {m}.", "x = {x} cm²."]),
      { unit: "cm²", kesir: true }),
    // Kurgular: ortak yükseklik, oranla bölünen taban, iki kenarda bölen noktalar, paralelkenarda üçgen, kenarortayın orta noktası
    scenarios: [
      {},
      K({ m: { min: 1, max: 5 }, n: { min: 2, max: 7 }, t: { min: 2, max: 10 }, S: "(m + n) * t", x: "m * t", d1: "n * t", d2: "S / 2", d3: "S * m / n", d4: "S - n" },
        ["m != n", "d3 != x"],
        T("Şekilde ABC üçgeninin alanı {S} cm², D noktası [BC] üzerinde ve |BD| : |DC| = {m} : {n} olduğuna göre A(ABD) kaç cm²'dir?",
          "In the figure, the area of triangle ABC is {S} cm², D lies on [BC] and |BD| : |DC| = {m} : {n}. How many cm² is Area(ABD)?",
          "In der Abbildung hat das Dreieck ABC den Flächeninhalt {S} cm², D liegt auf [BC] und |BD| : |DC| = {m} : {n}. Wie viele cm² misst A(ABD)?"),
        S(["ABD ve ABC üçgenlerinin yüksekliği ortaktır; alanlar tabanlarla orantılıdır.", "A(ABD) / A(ABC) = |BD| / |BC| = {m} / {=m+n}.", "{S} · {m} / {=m+n} = {x} cm²."],
          ["ABD and ABC share their height; their areas are proportional to their bases.", "Area(ABD) / Area(ABC) = |BD| / |BC| = {m} / {=m+n}.", "{S} · {m} / {=m+n} = {x} cm²."],
          ["ABD und ABC haben dieselbe Höhe; die Flächen verhalten sich wie die Grundseiten.", "A(ABD) / A(ABC) = |BD| / |BC| = {m} / {=m+n}.", "{S} · {m} / {=m+n} = {x} cm²."]),
        CM2),
      K({ p: { min: 1, max: 4 }, q: { min: 1, max: 4 }, r: { min: 1, max: 4 }, s: { min: 1, max: 4 }, t: { min: 1, max: 5 }, S: "(p + q) * (r + s) * t", x: "p * r * t", d1: "q * s * t", d2: "(p + r) * t", d3: "S - p * r * t", d4: "p * s * t" },
        ["p != q", "r != s", "d4 != x"],
        T("Şekilde D, ABC üçgeninin [AB] kenarı ve E, [AC] kenarı üzerindedir. |AD| : |DB| = {p} : {q}, |AE| : |EC| = {r} : {s} ve A(ABC) = {S} cm² olduğuna göre A(ADE) kaç cm²'dir?",
          "In the figure, D lies on side [AB] and E on side [AC] of triangle ABC. |AD| : |DB| = {p} : {q}, |AE| : |EC| = {r} : {s} and Area(ABC) = {S} cm². How many cm² is Area(ADE)?",
          "In der Abbildung liegt D auf [AB] und E auf [AC] des Dreiecks ABC. |AD| : |DB| = {p} : {q}, |AE| : |EC| = {r} : {s} und A(ABC) = {S} cm². Wie viele cm² misst A(ADE)?"),
        S(["Ortak A açılı iki üçgende alan oranı, A'yı içeren kenarların çarpımlarının oranıdır.", "A(ADE) / A(ABC) = ({p}/{=p+q}) · ({r}/{=r+s}).", "{S} · {=p*r}/{=(p+q)*(r+s)} = {x} cm²."],
          ["For two triangles sharing angle A, the area ratio is the ratio of the products of the sides at A.", "Area(ADE) / Area(ABC) = ({p}/{=p+q}) · ({r}/{=r+s}).", "{S} · {=p*r}/{=(p+q)*(r+s)} = {x} cm²."],
          ["Für zwei Dreiecke mit gemeinsamem Winkel A ist das Flächenverhältnis das Verhältnis der Produkte der Seiten an A.", "A(ADE) / A(ABC) = ({p}/{=p+q}) · ({r}/{=r+s}).", "{S} · {=p*r}/{=(p+q)*(r+s)} = {x} cm²."]),
        CM2),
      K({ t: { min: 4, max: 40 }, S: "2 * t", x: "t", d1: "S", d2: "t / 2", d3: "3 * t / 2", d4: "2 * t / 3" },
        [],
        T("Şekilde ABCD paralelkenarının alanı {S} cm² ve E noktası [DC] kenarı üzerinde herhangi bir noktadır. A(ABE) kaç cm²'dir?",
          "In the figure, parallelogram ABCD has area {S} cm², and E is any point on side [DC]. How many cm² is Area(ABE)?",
          "In der Abbildung hat das Parallelogramm ABCD den Flächeninhalt {S} cm², und E ist ein beliebiger Punkt auf [DC]. Wie viele cm² misst A(ABE)?"),
        S(["ABE üçgeninin tabanı [AB], yüksekliği paralelkenarın yüksekliğidir (E, AB'ye paralel DC üzerindedir).", "A(ABE) = |AB| · h / 2, A(ABCD) = |AB| · h.", "A(ABE) = {S} / 2 = {x} cm² (E nerede olursa olsun)."],
          ["Triangle ABE has base [AB] and the parallelogram's height (E lies on DC, parallel to AB).", "Area(ABE) = |AB| · h / 2, Area(ABCD) = |AB| · h.", "Area(ABE) = {S} / 2 = {x} cm² (wherever E is)."],
          ["Das Dreieck ABE hat die Grundseite [AB] und die Höhe des Parallelogramms (E liegt auf DC ∥ AB).", "A(ABE) = |AB| · h / 2, A(ABCD) = |AB| · h.", "A(ABE) = {S} / 2 = {x} cm² (egal, wo E liegt)."]),
        CM2),
      K({ t: { min: 2, max: 25 }, S: "4 * t", x: "t", d1: "2 * t", d2: "t / 2", d3: "3 * t", d4: "4 * t / 3" },
        [],
        T("Şekilde [AD], ABC üçgeninin kenarortayı ve E noktası [AD]'nin orta noktasıdır. A(ABC) = {S} cm² olduğuna göre A(BED) kaç cm²'dir?",
          "In the figure, [AD] is a median of triangle ABC and E is the midpoint of [AD]. Area(ABC) = {S} cm². How many cm² is Area(BED)?",
          "In der Abbildung ist [AD] eine Seitenhalbierende des Dreiecks ABC und E der Mittelpunkt von [AD]. A(ABC) = {S} cm². Wie viele cm² misst A(BED)?"),
        S(["Kenarortay üçgeni eşit iki alana böler: A(ABD) = {S} / 2 = {=S/2}.", "[BE], ABD üçgeninin kenarortayıdır: A(BED) = A(ABD) / 2.", "{=S/2} / 2 = {x} cm²."],
          ["A median splits the area in half: Area(ABD) = {S} / 2 = {=S/2}.", "[BE] is a median of triangle ABD: Area(BED) = Area(ABD) / 2.", "{=S/2} / 2 = {x} cm²."],
          ["Eine Seitenhalbierende halbiert die Fläche: A(ABD) = {S} / 2 = {=S/2}.", "[BE] ist Seitenhalbierende im Dreieck ABD: A(BED) = A(ABD) / 2.", "{=S/2} / 2 = {x} cm²."]),
        CM2),
    ],
  });

  // ---------- 2) Orta: paralellik ve benzerlik ----------
  add({
    id: "mat-tyt-benzerlik-2", level: 2,
    ...K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, d: { min: 2, max: 12 }, x: "d * (a + b) / a", d1: "d * b / a", d2: "d + b", d3: "d * a / b", d4: "2 * d" },
      ["(d * (a + b)) % a == 0", "a != b"],
      T("Şekilde DE ∥ BC, |AD| = {a} cm, |DB| = {b} cm ve |DE| = {d} cm olduğuna göre |BC| = x kaç cm'dir?",
        "In the figure, DE ∥ BC, |AD| = {a} cm, |DB| = {b} cm and |DE| = {d} cm. How many cm is |BC| = x?",
        "In der Abbildung ist DE ∥ BC, |AD| = {a} cm, |DB| = {b} cm und |DE| = {d} cm. Wie viele cm misst |BC| = x?"),
      S(["DE ∥ BC olduğundan ADE ∼ ABC.", "|DE| / |BC| = |AD| / |AB| ⇒ {d} / x = {a} / {=a+b}.", "x = {x} cm. (Sık hata: |AB| yerine |DB| almak.)"],
        ["Since DE ∥ BC, ADE ∼ ABC.", "|DE| / |BC| = |AD| / |AB| ⇒ {d} / x = {a} / {=a+b}.", "x = {x} cm. (Common mistake: using |DB| instead of |AB|.)"],
        ["Da DE ∥ BC, gilt ADE ∼ ABC.", "|DE| / |BC| = |AD| / |AB| ⇒ {d} / x = {a} / {=a+b}.", "x = {x} cm. (Häufiger Fehler: |DB| statt |AB| nehmen.)"]),
      CM),
    // Kurgular: paralel kenardan taban, kelebek (paralel tabanlar), Tales oranı, çevre oranı, yamuk bölgenin alanı
    scenarios: [
      {},
      K({ p: { min: 3, max: 12 }, q: { min: 2, max: 12 }, m: { min: 2, max: 12 }, x: "m * q / p", d1: "m * p / q", d2: "q - p + m", d3: "m", d4: "m * q / (p + q)" },
        ["p != q", "(m * q) % p == 0", "d3 != x"],
        T("Şekilde AB ∥ DC ve [AC] ile [BD] köşegenleri E noktasında kesişiyor. |AB| = {p} cm, |DC| = {q} cm ve |AE| = {m} cm olduğuna göre |EC| = x kaç cm'dir?",
          "In the figure, AB ∥ DC and the segments [AC] and [BD] meet at E. |AB| = {p} cm, |DC| = {q} cm and |AE| = {m} cm. How many cm is |EC| = x?",
          "In der Abbildung ist AB ∥ DC, und [AC] und [BD] schneiden sich in E. |AB| = {p} cm, |DC| = {q} cm und |AE| = {m} cm. Wie viele cm misst |EC| = x?"),
        S(["AB ∥ DC olduğundan iç ters açılar eşittir: ABE ∼ CDE (kelebek benzerliği).", "|EC| / |AE| = |DC| / |AB| ⇒ x / {m} = {q} / {p}.", "x = {x} cm."],
          ["Since AB ∥ DC, alternate angles are equal: ABE ∼ CDE (the bow-tie similarity).", "|EC| / |AE| = |DC| / |AB| ⇒ x / {m} = {q} / {p}.", "x = {x} cm."],
          ["Da AB ∥ DC, sind Wechselwinkel gleich: ABE ∼ CDE (Schmetterlingsfigur).", "|EC| / |AE| = |DC| / |AB| ⇒ x / {m} = {q} / {p}.", "x = {x} cm."]),
        CM),
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, c: { min: 2, max: 12 }, x: "b * c / a", d1: "a * c / b", d2: "c + b - a", d3: "c * (a + b) / a", d4: "b + c" },
        ["(b * c) % a == 0", "a != b", "d2 > 0"],
        T("Şekilde DE ∥ BC, |AD| = {a} cm, |DB| = {b} cm ve |AE| = {c} cm olduğuna göre |EC| = x kaç cm'dir?",
          "In the figure, DE ∥ BC, |AD| = {a} cm, |DB| = {b} cm and |AE| = {c} cm. How many cm is |EC| = x?",
          "In der Abbildung ist DE ∥ BC, |AD| = {a} cm, |DB| = {b} cm und |AE| = {c} cm. Wie viele cm misst |EC| = x?"),
        S(["Temel orantı (Tales) teoremi: paralel doğru iki kenarı aynı oranda böler.", "|AD| / |DB| = |AE| / |EC| ⇒ {a} / {b} = {c} / x.", "x = {x} cm."],
          ["Basic proportionality (Thales) theorem: the parallel line cuts both sides in the same ratio.", "|AD| / |DB| = |AE| / |EC| ⇒ {a} / {b} = {c} / x.", "x = {x} cm."],
          ["Strahlensatz: die Parallele teilt beide Seiten im selben Verhältnis.", "|AD| / |DB| = |AE| / |EC| ⇒ {a} / {b} = {c} / x.", "x = {x} cm."]),
        CM),
      K({ p: { min: 1, max: 4 }, q: { min: 3, max: 7 }, t: { min: 2, max: 12 }, P: "q * t * 2", x: "p * t * 2", d1: "P * p * p / (q * q)", d2: "P - p * t * 2", d3: "P / 2", d4: "P * q / p" },
        ["p < q", "gcd(p, q) == 1", "d4 != x", "d2 != x"],
        T("Şekilde DE ∥ BC, |AD| : |AB| = {p} : {q} ve ABC üçgeninin çevresi {P} cm olduğuna göre ADE üçgeninin çevresi kaç cm'dir?",
          "In the figure, DE ∥ BC and |AD| : |AB| = {p} : {q}. Triangle ABC has perimeter {P} cm. What is the perimeter of triangle ADE, in cm?",
          "In der Abbildung ist DE ∥ BC und |AD| : |AB| = {p} : {q}. Das Dreieck ABC hat den Umfang {P} cm. Wie groß ist der Umfang des Dreiecks ADE in cm?"),
        S(["ADE ∼ ABC ve benzerlik oranı {p}/{q}.", "Benzer üçgenlerde çevrelerin oranı benzerlik oranına eşittir.", "Ç(ADE) = {P} · {p}/{q} = {x} cm. (Alan olsaydı oranın karesi alınırdı.)"],
          ["ADE ∼ ABC with ratio {p}/{q}.", "Perimeters of similar triangles are in the similarity ratio.", "P(ADE) = {P} · {p}/{q} = {x} cm. (For areas you would square the ratio.)"],
          ["ADE ∼ ABC mit dem Verhältnis {p}/{q}.", "Umfänge ähnlicher Dreiecke stehen im Ähnlichkeitsverhältnis.", "U(ADE) = {P} · {p}/{q} = {x} cm. (Bei Flächen würde man das Verhältnis quadrieren.)"]),
        CM),
      K({ r: { min: 1, max: 4 }, S1: { min: 2, max: 15 }, x: "S1 * ((1 + r) * (1 + r) - 1)", d1: "S1 * r", d2: "S1 * r * r", d3: "S1 * (1 + r) * (1 + r)", d4: "S1 * (2 * r + 1) + S1" },
        ["d4 != x"],
        T("Şekilde DE ∥ BC, |AD| = k ve |DB| = {r}k'dir. A(ADE) = {S1} cm² olduğuna göre DBCE dörtgeninin alanı kaç cm²'dir?",
          "In the figure, DE ∥ BC, |AD| = k and |DB| = {r}k. Area(ADE) = {S1} cm². How many cm² is the area of quadrilateral DBCE?",
          "In der Abbildung ist DE ∥ BC, |AD| = k und |DB| = {r}k. A(ADE) = {S1} cm². Wie viele cm² misst das Viereck DBCE?"),
        S(["Benzerlik oranı |AD| / |AB| = 1 / {=1+r}; alanların oranı bunun karesi: 1 / {=(1+r)*(1+r)}.", "A(ABC) = {S1} · {=(1+r)*(1+r)} = {=S1*(1+r)*(1+r)} cm².", "A(DBCE) = {=S1*(1+r)*(1+r)} − {S1} = {x} cm²."],
          ["The similarity ratio is |AD| / |AB| = 1 / {=1+r}; the area ratio is its square: 1 / {=(1+r)*(1+r)}.", "Area(ABC) = {S1} · {=(1+r)*(1+r)} = {=S1*(1+r)*(1+r)} cm².", "Area(DBCE) = {=S1*(1+r)*(1+r)} − {S1} = {x} cm²."],
          ["Das Ähnlichkeitsverhältnis ist |AD| / |AB| = 1 / {=1+r}; das Flächenverhältnis ist sein Quadrat: 1 / {=(1+r)*(1+r)}.", "A(ABC) = {S1} · {=(1+r)*(1+r)} = {=S1*(1+r)*(1+r)} cm².", "A(DBCE) = {=S1*(1+r)*(1+r)} − {S1} = {x} cm²."]),
        CM2),
    ],
  });
})();
