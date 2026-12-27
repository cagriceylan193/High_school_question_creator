// MATEMATİK · 9. sınıf (#306): küme yargıları, tek adımlık küme soruları ve iki adımlı doğrusal fonksiyon problemleri. Her
// kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-kume-fonksiyon-yargi.js kümeleri eleman eleman kurarak ve fonksiyonları deneyerek hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  // ---------- Venn çizimi: iki küme, evrensel küme çerçevesi ----------
  const C1 = 128, C2 = 192, R = 58, YC = 88, YH = Math.sqrt(R * R - ((C2 - C1) / 2) * ((C2 - C1) / 2));
  const lens = () => `M160,${YC - YH} A${R},${R} 0 0 1 160,${YC + YH} A${R},${R} 0 0 1 160,${YC - YH} Z`;
  const yalnizA = () => `M160,${YC - YH} A${R},${R} 0 1 0 160,${YC + YH} A${R},${R} 0 0 1 160,${YC - YH} Z`;
  const yalnizB = () => `M160,${YC - YH} A${R},${R} 0 1 1 160,${YC + YH} A${R},${R} 0 0 0 160,${YC - YH} Z`;
  const venn = (f, boya) => {
    const s = f.svg(320, 176);
    if (boya === 3) s.add(f.rect(16, 8, 288, 160, "liq"), f.circle(C1, YC, R, "obj"), f.circle(C2, YC, R, "obj"), f.path(lens(), "obj"));
    else s.add(f.rect(16, 8, 288, 160, "ln"));
    if (boya === 0) s.add(f.path(yalnizA(), "liq"));
    if (boya === 1) s.add(f.path(yalnizB(), "liq"));
    if (boya === 2) s.add(f.path(lens(), "liq"));
    s.add(f.circle(C1, YC, R, "ghost"), f.circle(C2, YC, R, "ghost"), f.path(yalnizA(), "ln"), f.path(yalnizB(), "ln"), f.path(lens(), "ln"));
    s.add(f.text(72, 28, "A", { size: 14, cls: "b" }), f.text(248, 28, "B", { size: 14, cls: "b" }), f.text(292, 22, "E", { size: 13 }));
    return s;
  };
  const sayili = (f, a, b, c, d) => {
    const s = venn(f, -1);
    s.add(f.text(96, YC, f.n(a), { size: 14 }), f.text(160, YC, f.n(b), { size: 14 }), f.text(224, YC, f.n(c), { size: 14 }));
    if (d !== null) s.add(f.text(36, 152, typeof d === "number" ? f.n(d) : d, { size: 14 }));
    return s;
  };
  const kartlar = (f, baslik, list, y, s) => {
    s.add(f.text(160, y, baslik, { size: 13, cls: "b" }));
    const x0 = 160 - (list.length * 34) / 2;
    list.forEach((t, i) => s.add(f.rect(x0 + i * 34, y + 12, 30, 28, "obj", 4), f.text(x0 + i * 34 + 15, y + 26, f.n(t), { size: 12 })));
  };

  // ---------- 1) Küme yargıları ----------
  const BA = ["A − B", "B − A", "A ∩ B", "(A ∪ B)′"], BY = ["B − A", "A ∩ B", "(A ∪ B)′", "A − B"];
  const boyaAd = `{if:r == 0|{if:s3 == 1|A − B|B − A}|{if:r == 1|{if:s3 == 1|B − A|A ∩ B}|{if:r == 2|{if:s3 == 1|A ∩ B|(A ∪ B)′}|{if:s3 == 1|(A ∪ B)′|A − B}}}}`;
  const KY = [
    {
      vars: { ...FL, r: { min: 0, max: 3 } }, where: [],
      text: yg("E evrensel kümesinde A ve B kümeleri şekildeki gibi verilmiş, bir bölge boyanmıştır.", "Sets A and B in the universal set E are shown; one region is shaded.", "Die Mengen A und B in der Grundmenge E sind dargestellt; ein Bereich ist gefärbt."),
      statements: Y3(T("(A ∪ B)′ = A′ {if:s1 == 1|∩|∪} B′ eşitliği her A ve B için doğrudur.", "(A ∪ B)′ = A′ {if:s1 == 1|∩|∪} B′ holds for all sets A and B.", "(A ∪ B)′ = A′ {if:s1 == 1|∩|∪} B′ gilt für alle Mengen A und B."), "s1 == 1",
        T("(A ∩ B)′ = A′ {if:s2 == 1|∪|∩} B′ eşitliği her A ve B için doğrudur.", "(A ∩ B)′ = A′ {if:s2 == 1|∪|∩} B′ holds for all sets A and B.", "(A ∩ B)′ = A′ {if:s2 == 1|∪|∩} B′ gilt für alle Mengen A und B."), "s2 == 1",
        T("Boyalı bölge " + boyaAd + " kümesidir.", "The shaded region is the set " + boyaAd + ".", "Der gefärbte Bereich ist die Menge " + boyaAd + "."), "s3 == 1"),
      steps: T(["De Morgan: (A ∪ B)′ = A′ ∩ B′ ve (A ∩ B)′ = A′ ∪ B′.", "Boyalı bölgedeki elemanların A ve B'ye ait olup olmadığı tek tek belirlenir.", "Boyalı bölge {if:r == 0|A − B|{if:r == 1|B − A|{if:r == 2|A ∩ B|(A ∪ B)′}}} kümesidir."],
        ["De Morgan: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.", "Decide for the shaded elements whether they belong to A and to B.", "The shaded region is {if:r == 0|A − B|{if:r == 1|B − A|{if:r == 2|A ∩ B|(A ∪ B)′}}}."],
        ["De Morgan: (A ∪ B)′ = A′ ∩ B′ und (A ∩ B)′ = A′ ∪ B′.", "Man prüft, ob die gefärbten Elemente zu A und B gehören.", "Der gefärbte Bereich ist {if:r == 0|A − B|{if:r == 1|B − A|{if:r == 2|A ∩ B|(A ∪ B)′}}}."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 9 }, b: { min: 2, max: 7 }, c: { min: 2, max: 9 }, d: { min: 2, max: 8 }, U: "if(s1 == 1, a + b + c, a + b + c + d)", V: "if(s2 == 1, c + d, c)", W: "if(s3 == 1, c, b + c)" }, where: [],
      text: yg("Venn şemasında her bölgedeki eleman sayısı yazılmıştır.", "The Venn diagram shows the number of elements in each region.", "Das Venn-Diagramm zeigt die Elementzahl jedes Bereichs."),
      statements: Y3(T("s(A ∪ B) = {U} olur.", "n(A ∪ B) = {U}.", "|A ∪ B| = {U}."), "s1 == 1",
        T("s(A′) = {V} olur.", "n(A′) = {V}.", "|A′| = {V}."), "s2 == 1",
        T("s(B − A) = {W} olur.", "n(B − A) = {W}.", "|B − A| = {W}."), "s3 == 1"),
      steps: T(["A ∪ B: {a} + {b} + {c} = {=a+b+c}.", "A′: A dışındaki bölgeler {c} + {d} = {=c+d}.", "B − A: yalnız B bölgesi, {c}."],
        ["A ∪ B: {a} + {b} + {c} = {=a+b+c}.", "A′: regions outside A, {c} + {d} = {=c+d}.", "B − A: only B, {c}."],
        ["A ∪ B: {a} + {b} + {c} = {=a+b+c}.", "A′: Bereiche außerhalb von A, {c} + {d} = {=c+d}.", "B − A: nur B, {c}."]),
    },
    {
      vars: { ...FL, a: { min: -6, max: -1 }, p: { min: 2, max: 5 }, q: { min: 2, max: 4 }, r: { min: 2, max: 5 }, c: "a + p", b: "c + q", d: "b + r", N: "if(s3 == 1, d - a + 1, d - a)" }, where: [],
      text: yg("Sayı doğrusunda A = [{a}, {b}) ve B = ({c}, {d}] aralıkları gösterilmiştir.", "The intervals A = [{a}, {b}) and B = ({c}, {d}] are shown on the number line.", "Die Intervalle A = [{a}, {b}) und B = ({c}, {d}] sind auf der Zahlengeraden dargestellt."),
      statements: Y3(T("A ∩ B = {if:s1 == 1|({c}, {b})|[{c}, {b}]} olur.", "A ∩ B = {if:s1 == 1|({c}, {b})|[{c}, {b}]}.", "A ∩ B = {if:s1 == 1|({c}, {b})|[{c}, {b}]}."), "s1 == 1",
        T("A − B = {if:s2 == 1|[{a}, {c}]|[{a}, {c})} olur.", "A − B = {if:s2 == 1|[{a}, {c}]|[{a}, {c})}.", "A − B = {if:s2 == 1|[{a}, {c}]|[{a}, {c})}."), "s2 == 1",
        T("A ∪ B kümesinde {N} tane tam sayı vardır.", "A ∪ B contains {N} integers.", "A ∪ B enthält {N} ganze Zahlen."), "s3 == 1"),
      steps: T(["Ortak kısım: {c} &lt; x &lt; {b}.", "A − B'de x ≤ {c} kalır; {c} noktası B'de olmadığından kümededir.", "A ∪ B = [{a}, {d}] olup tam sayı sayısı {d} − ({a}) + 1 = {=d-a+1}."],
        ["Common part: {c} &lt; x &lt; {b}.", "A − B keeps x ≤ {c}, since {c} is not in B.", "A ∪ B = [{a}, {d}] with {=d-a+1} integers."],
        ["Gemeinsam: {c} &lt; x &lt; {b}.", "A − B behält x ≤ {c}, da {c} nicht in B liegt.", "A ∪ B = [{a}, {d}] mit {=d-a+1} ganzen Zahlen."]),
    },
    {
      vars: { ...FL, k: { min: 1, max: 2 }, m: { min: 1, max: 3 }, n: { min: 1, max: 2 }, o: { min: 1, max: 3 }, t: "k + m + n", V: "if(s2 == 1, pow(2, t), 2 * t)" }, where: [],
      text: yg("Şekildeki şemada her nokta bir elemanı gösterir; C kümesi A kümesinin içinde çizilmiştir.", "Each dot in the diagram is one element; set C is drawn inside set A.", "Jeder Punkt im Diagramm ist ein Element; die Menge C liegt innerhalb von A."),
      statements: Y3(T("{if:s1 == 1|C ⊂ A|B ⊂ A} ifadesi doğrudur.", "The statement {if:s1 == 1|C ⊂ A|B ⊂ A} is true.", "Die Aussage {if:s1 == 1|C ⊂ A|B ⊂ A} ist wahr."), "s1 == 1",
        T("A kümesinin alt küme sayısı {V} olur.", "Set A has {V} subsets.", "A hat {V} Teilmengen."), "s2 == 1",
        T("{if:s3 == 1|B ∩ C|A ∩ B} = ∅ olur.", "{if:s3 == 1|B ∩ C|A ∩ B} = ∅.", "{if:s3 == 1|B ∩ C|A ∩ B} = ∅."), "s3 == 1"),
      steps: T(["C'nin tüm noktaları A'nın içindedir; B'nin A dışında noktası vardır.", "A'da {t} eleman vardır; alt küme sayısı 2<sup>{t}</sup> = {=pow(2,t)}.", "B ile C'nin ortak noktası yoktur; A ile B'nin ortak noktaları vardır."],
        ["All points of C lie in A; B has points outside A.", "A has {t} elements, so it has {=pow(2,t)} subsets.", "B and C share no point; A and B do."],
        ["Alle Punkte von C liegen in A; B hat Punkte außerhalb von A.", "A hat {t} Elemente, also {=pow(2,t)} Teilmengen.", "B und C haben keinen Punkt gemeinsam; A und B schon."]),
    },
    {
      vars: { ...FL, N: { min: 20, max: 30 }, m: { min: 2, max: 4 }, k: { values: [3, 5, 6] }, e: "if(k % m == 0, k, m * k)", i: "floor(N / e)", W: "N - floor(N / m) - floor(N / k) + i", V: "if(s1 == 1, i, i + 1)", Y: "if(s2 == 1, W, W + 1)", Z: "if(s3 == 1, floor(N / m) - i, floor(N / m))" }, where: ["not (m == 4 and k == 6)", "i >= 1"],
      text: yg("Tabloda 1 sayısından {N} sayısına kadar olan doğal sayılar yazılmıştır. A kümesi {m} ile, B kümesi {k} ile tam bölünen sayılardan oluşur; evrensel küme tablodaki sayılardır.", "The table lists the natural numbers from 1 to {N}. A contains the multiples of {m}, B the multiples of {k}; the universal set is the table.", "Die Tabelle zeigt die Zahlen von 1 bis {N}. A enthält die Vielfachen von {m}, B die von {k}; Grundmenge ist die Tabelle."),
      statements: Y3(T("s(A ∩ B) = {V} olur.", "n(A ∩ B) = {V}.", "|A ∩ B| = {V}."), "s1 == 1",
        T("A ∪ B kümesinin tümleyeninde {Y} eleman vardır.", "The complement of A ∪ B has {Y} elements.", "Das Komplement von A ∪ B hat {Y} Elemente."), "s2 == 1",
        T("s(A − B) = {Z} olur.", "n(A − B) = {Z}.", "|A − B| = {Z}."), "s3 == 1"),
      steps: T(["A'da {=floor(N/m)}, B'de {=floor(N/k)} eleman vardır; ortak olanlar {e} sayısının katlarıdır: {i} tane.", "s(A ∪ B) = {=floor(N/m)} + {=floor(N/k)} − {i}; tümleyen {N} sayısından çıkarılır: {W}.", "s(A − B) = {=floor(N/m)} − {i} = {=floor(N/m)-i}."],
        ["A has {=floor(N/m)}, B has {=floor(N/k)} elements; common ones are multiples of {e}: {i}.", "n(A ∪ B) = {=floor(N/m)} + {=floor(N/k)} − {i}; subtract from {N}: {W}.", "n(A − B) = {=floor(N/m)} − {i} = {=floor(N/m)-i}."],
        ["A hat {=floor(N/m)}, B hat {=floor(N/k)} Elemente; gemeinsam sind die Vielfachen von {e}: {i}.", "|A ∪ B| = {=floor(N/m)} + {=floor(N/k)} − {i}; von {N} abziehen: {W}.", "|A − B| = {=floor(N/m)} − {i} = {=floor(N/m)-i}."]),
    },
  ];
  add({ id: "mat-9-kume-yargi", topic: "mat-kumeler", level: 2, type: "statements", ...KY[0], scenarios: [{}, ...KY.slice(1)] }, [
    (v, f) => venn(f, v.r),
    (v, f) => sayili(f, v.a, v.b, v.c, v.d),
    (v, f) => { const lo = v.a - 1, hi = v.d + 1, s = f.svg(320, 104), X = (k) => 20 + ((k - lo) * 280) / (hi - lo);
      s.add(f.line(8, 72, 312, 72, "thin")); for (let k = lo; k <= hi; k++) s.add(f.line(X(k), 69, X(k), 75, "thin"), f.text(X(k), 88, f.n(k), { size: 10 }));
      [["A", v.a, v.b, true, false, 46], ["B", v.c, v.d, false, true, 22]].forEach(([n, p, q, kp, kq, y]) => s.add(f.line(X(p), y, X(q), y, "ln thick"), f.circle(X(p), y, 4.5, kp ? "dot" : "obj"), f.circle(X(q), y, 4.5, kq ? "dot" : "obj"), f.text(X(p) - 14, y, n, { size: 13, cls: "b" })));
      return s; },
    (v, f) => { const s = f.svg(320, 196);
      s.add(f.circle(122, 100, 84, "ghost"), f.circle(92, 112, 38, "ghost"), f.circle(214, 100, 66, "ghost"));
      s.add(f.text(70, 20, "A", { size: 14, cls: "b" }), f.text(92, 62, "C", { size: 14, cls: "b" }), f.text(284, 34, "B", { size: 14, cls: "b" }));
      const nok = (list, n) => list.slice(0, n).forEach(([x, y]) => s.add(f.circle(x, y, 4, "dot")));
      nok([[120, 46], [142, 62]], v.k); nok([[80, 104], [106, 112], [88, 132]], v.m); nok([[170, 88], [176, 122]], v.n); nok([[232, 72], [248, 106], [228, 134]], v.o);
      return s; },
    (v, f) => { const sat = Math.ceil(v.N / 10), s = f.svg(320, sat * 30 + 10);
      for (let i = 0; i < v.N; i++) { const x = 11 + (i % 10) * 30, y = 5 + Math.floor(i / 10) * 30; s.add(f.rect(x, y, 27, 26, "obj", 4), f.text(x + 13.5, y + 13, f.n(i + 1), { size: 11 })); }
      return s; },
  ]);

  // ---------- 2) Küme: tek adım ----------
  add({
    id: "mat-9-kume-kolay", topic: "mat-kumeler", level: 1,
    ...K({ a: { min: 3, max: 12 }, b: { min: 2, max: 9 }, c: { min: 3, max: 12 }, x: "a + b + c", d1: "a + c", d2: "a + 2 * b + c", d3: "a + b", d4: "b + c" }, ["a != c"],
      T("Venn şemasında A ve B kümelerinin bölgelerindeki eleman sayıları verilmiştir. s(A ∪ B) kaçtır?",
        "The Venn diagram gives the number of elements in each region of A and B. What is n(A ∪ B)?",
        "Das Venn-Diagramm gibt die Elementzahl je Bereich von A und B an. Wie groß ist |A ∪ B|?"),
      T(["A ∪ B, üç bölgenin toplamıdır.", "s(A ∪ B) = {a} + {b} + {c} = {x}."], ["A ∪ B is the sum of the three regions.", "n(A ∪ B) = {a} + {b} + {c} = {x}."], ["A ∪ B ist die Summe der drei Bereiche.", "|A ∪ B| = {a} + {b} + {c} = {x}."])),
    scenarios: [
      {},
      K({ a: { min: 3, max: 11 }, b: { min: 2, max: 8 }, c: { min: 3, max: 11 }, dd: { min: 2, max: 12 }, N: "a + b + c + dd", x: "dd", d1: "N - a - b", d2: "N - b", d3: "N - a - 2 * b - c", d4: "a + b + c" }, ["a != c"],
        T("E evrensel kümesinin {N} elemanı vardır. Venn şemasında soru işareti ile gösterilen bölgede kaç eleman vardır?",
          "The universal set E has {N} elements. How many elements lie in the region marked with a question mark?",
          "Die Grundmenge E hat {N} Elemente. Wie viele Elemente liegen im Bereich mit dem Fragezeichen?"),
        T(["A ve B'nin içindekiler: {a} + {b} + {c} = {=a+b+c}.", "Dışarıdakiler: {N} − {=a+b+c} = {x}."], ["Inside A or B: {a} + {b} + {c} = {=a+b+c}.", "Outside: {N} − {=a+b+c} = {x}."], ["In A oder B: {a} + {b} + {c} = {=a+b+c}.", "Außerhalb: {N} − {=a+b+c} = {x}."])),
      K({ c: { min: 1, max: 9 }, m: { min: 5, max: 8 }, n: { min: 4, max: 7 }, t: { min: 1, max: 3 }, x: "m - t", d1: "n - t", d2: "t", d3: "m", d4: "m + n - t" }, ["m != n", "t < n"],
        T("A ve B kümelerinin elemanları şekildeki kartlarda yazılıdır. A − B kümesinin eleman sayısı kaçtır?",
          "The elements of A and B are written on the cards. How many elements does A − B have?",
          "Die Elemente von A und B stehen auf den Karten. Wie viele Elemente hat A − B?"),
        T(["A kümesinde {m} eleman vardır; B'de de bulunanlar {t} tanedir.", "s(A − B) = {m} − {t} = {x}."], ["A has {m} elements, {t} of them are also in B.", "n(A − B) = {m} − {t} = {x}."], ["A hat {m} Elemente, davon {t} auch in B.", "|A − B| = {m} − {t} = {x}."])),
      K({ n: { min: 3, max: 7 }, s: { min: 1, max: 20 }, g: { min: 2, max: 5 }, x: "pow(2, n) - 1", d1: "pow(2, n)", d2: "2 * n", d3: "n * n", d4: "pow(2, n - 1)" }, [],
        T("Elemanları şekildeki kartlarda yazılı olan K kümesinin boş kümeden farklı kaç alt kümesi vardır?",
          "How many non-empty subsets does the set K, whose elements are written on the cards, have?",
          "Wie viele nichtleere Teilmengen hat die Menge K, deren Elemente auf den Karten stehen?"),
        T(["K'nin {n} elemanı vardır; alt küme sayısı 2<sup>{n}</sup> = {=pow(2,n)}.", "Boş küme çıkarılır: {=pow(2,n)} − 1 = {x}."], ["K has {n} elements, so {=pow(2,n)} subsets.", "Without the empty set: {=pow(2,n)} − 1 = {x}."], ["K hat {n} Elemente, also {=pow(2,n)} Teilmengen.", "Ohne die leere Menge: {=pow(2,n)} − 1 = {x}."])),
      K({ a: { min: -9, max: -2 }, b: { min: 3, max: 12 }, x: "b - a", d1: "b - a + 1", d2: "b - a - 1", d3: "b - a + 2", d4: "b + a" }, ["b + a > 0"],
        T("Sayı doğrusunda [{a}, {b}) aralığı gösterilmiştir. Bu aralıkta kaç tam sayı vardır?",
          "The number line shows the interval [{a}, {b}). How many integers does it contain?",
          "Die Zahlengerade zeigt das Intervall [{a}, {b}). Wie viele ganze Zahlen enthält es?"),
        T(["{a} dahil, {b} dahil değildir.", "Tam sayı sayısı: {b} − ({a}) = {x}."], ["{a} is included, {b} is not.", "Number of integers: {b} − ({a}) = {x}."], ["{a} gehört dazu, {b} nicht.", "Anzahl: {b} − ({a}) = {x}."])),
    ],
  }, [
    (v, f) => sayili(f, v.a, v.b, v.c, null),
    (v, f) => sayili(f, v.a, v.b, v.c, "?"),
    (v, f) => { const s = f.svg(320, 116); kartlar(f, "A", Array.from({ length: v.m }, (_, i) => v.c + i), 10, s); kartlar(f, "B", Array.from({ length: v.n }, (_, i) => v.c + v.m - v.t + i), 68, s); return s; },
    (v, f) => { const s = f.svg(320, 58); kartlar(f, "K", Array.from({ length: v.n }, (_, i) => v.s + i * v.g), 10, s); return s; },
    (v, f) => { const lo = v.a - 1, hi = v.b + 1, s = f.svg(320, 64), X = (k) => 16 + ((k - lo) * 288) / (hi - lo), adim = hi - lo > 14 ? 2 : 1;
      s.add(f.line(6, 34, 314, 34, "thin"), f.line(X(v.a), 34, X(v.b), 34, "ln thick"));
      for (let k = lo; k <= hi; k++) s.add(f.line(X(k), 31, X(k), 37, "thin"));
      for (const t of [v.a, 0, v.b]) s.add(f.text(X(t), 52, f.n(t), { size: 11 }));
      s.add(f.circle(X(v.a), 34, 4.5, "dot"), f.circle(X(v.b), 34, 4.5, "obj"));
      return s; },
  ]);

  // ---------- 3) Doğrusal fonksiyon: iki adım ----------
  // koordinat düzlemi: x ∈ [x0, x1], y ∈ [y0, y1]
  const duzlem = (f, s, x0, x1, y0, y1, o) => {
    const W = 268, H = 190, X = (x) => 34 + ((x - x0) * W) / (x1 - x0), Y = (y) => 14 + ((y1 - y) * H) / (y1 - y0);
    const ax = (o && o.ax) || 1, ay = (o && o.ay) || 1;
    for (let x = Math.ceil(x0 / ax) * ax; x <= x1; x += ax) s.add(f.line(X(x), Y(y0), X(x), Y(y1), "grid"), x ? f.text(X(x), Y(0) + 11, f.n(x), { size: 10, halo: true }) : "");
    for (let y = Math.ceil(y0 / ay) * ay; y <= y1; y += ay) s.add(f.line(X(x0), Y(y), X(x1), Y(y), "grid"), y ? f.text(X(0) - 9, Y(y), f.n(y), { size: 10, halo: true }) : "");
    s.add(f.arrow(X(x0), Y(0), X(x1) + 10, Y(0), "ln", 8), f.arrow(X(0), Y(y0), X(0), Y(y1) - 10, "ln", 8), f.text(X(x1) + 8, Y(0) - 11, "x", { size: 12 }), f.text(X(0) + 11, Y(y1) - 6, "y", { size: 12 }));
    return { X, Y };
  };
  add({
    id: "mat-9-fonksiyon-zor", topic: "mat-fonksiyon", level: 3,
    ...K({ m: { min: 2, max: 4 }, c: { min: 18, max: 28 }, p: { min: 1, max: 3 }, q: { min: 4, max: 6 }, x: "2 * c - m * (p + q)", d1: "m * (q - p)", d2: "c - m * p", d3: "2 * c - 4 * m", d4: "2 * c - m * (q - p)" }, ["c - m * q >= 1", "p + q != 4"],
      T("Grafiği şekildeki A ve B noktalarından geçen doğrusal f fonksiyonunun tanım kümesi [{p}, {q}] aralığıdır. f fonksiyonunun görüntü kümesinin en büyük ve en küçük elemanlarının toplamı kaçtır?",
        "The linear function f, whose graph passes through points A and B, has domain [{p}, {q}]. What is the sum of the largest and smallest elements of its range?",
        "Die lineare Funktion f, deren Graph durch die Punkte A und B geht, hat den Definitionsbereich [{p}, {q}]. Wie groß ist die Summe aus größtem und kleinstem Funktionswert?"),
      T(["A(1, {=c-m}) ve B(3, {=c-3*m}) noktalarından f(x) = {c} − {m}x bulunur.", "f azalandır: en büyük değer f({p}) = {=c-m*p}, en küçük değer f({q}) = {=c-m*q}.", "Toplam {=c-m*p} + {=c-m*q} = {x}."],
        ["From A(1, {=c-m}) and B(3, {=c-3*m}): f(x) = {c} − {m}x.", "f decreases: largest f({p}) = {=c-m*p}, smallest f({q}) = {=c-m*q}.", "Sum {=c-m*p} + {=c-m*q} = {x}."],
        ["Aus A(1, {=c-m}) und B(3, {=c-3*m}): f(x) = {c} − {m}x.", "f fällt: größter Wert f({p}) = {=c-m*p}, kleinster f({q}) = {=c-m*q}.", "Summe {=c-m*p} + {=c-m*q} = {x}."])),
    scenarios: [
      {},
      K({ m: { min: 2, max: 5 }, t: { min: 3, max: 8 }, k: { min: 1, max: 6 }, b: "m * t", S: "m * t * t / 2", x: "m * (t - k)", d1: "b", d2: "t - k", d3: "b + m * k", d4: "b - k" }, ["k < t", "S % 1 == 0"],
        T("Eğimi −{m} olan f doğrusal fonksiyonunun grafiği koordinat eksenleriyle şekildeki gibi alanı {S} birimkare olan bir üçgen oluşturmaktadır. f({k}) kaçtır?",
          "The graph of a linear function f with slope −{m} forms, with the axes, a triangle of area {S} as shown. What is f({k})?",
          "Der Graph der linearen Funktion f mit Steigung −{m} bildet mit den Achsen wie abgebildet ein Dreieck vom Inhalt {S}. Wie groß ist f({k})?"),
        T(["f(x) = b − {m}x; eksenleri b/{m} ve b noktalarında keser, alan b²/(2 · {m}) = {S}.", "b² = {=2*m*S} olduğundan b = {b}.", "f({k}) = {b} − {=m*k} = {x}."],
          ["f(x) = b − {m}x meets the axes at b/{m} and b; area b²/(2 · {m}) = {S}.", "So b² = {=2*m*S} and b = {b}.", "f({k}) = {b} − {=m*k} = {x}."],
          ["f(x) = b − {m}x schneidet die Achsen bei b/{m} und b; Inhalt b²/(2 · {m}) = {S}.", "Also b² = {=2*m*S}, b = {b}.", "f({k}) = {b} − {=m*k} = {x}."])),
      K({ a: { min: 2, max: 5 }, j: { min: 1, max: 4 }, b: "a * j", c: { min: 2, max: 4 }, d: { min: 3, max: 9 }, x0: { min: 3, max: 9 }, y: "c * (a * x0 + b) - d", x: "x0", d1: "a * x0 + b", d2: "x0 + 2 * j", d3: "x0 + j", d4: "a * x0" }, ["y > 0"],
        T("Şekildeki iki makineden birincisi girilen sayıyı {a} ile çarpıp {b} ekler, ikincisi {c} ile çarpıp {d} çıkarır. Sayı önce birinciye, çıkan sonuç ikinciye giriyor ve sonuç {y} oluyor. Girilen ilk sayı kaçtır?",
          "In the figure, the first machine multiplies the input by {a} and adds {b}; the second multiplies by {c} and subtracts {d}. A number goes through both and {y} comes out. What was the number?",
          "In der Abbildung multipliziert die erste Maschine die Eingabe mit {a} und addiert {b}; die zweite multipliziert mit {c} und subtrahiert {d}. Am Ende kommt {y} heraus. Welche Zahl wurde eingegeben?"),
        T(["İkinci makine tersine çevrilir: ({y} + {d}) / {c} = {=a*x0+b}.", "Birinci makine tersine çevrilir: ({=a*x0+b} − {b}) / {a} = {x}."],
          ["Undo the second machine: ({y} + {d}) / {c} = {=a*x0+b}.", "Undo the first: ({=a*x0+b} − {b}) / {a} = {x}."],
          ["Zweite Maschine rückgängig: ({y} + {d}) / {c} = {=a*x0+b}.", "Erste rückgängig: ({=a*x0+b} − {b}) / {a} = {x}."])),
      K({ m: { min: 2, max: 3 }, z: { min: 1, max: 3 }, w: { min: 1, max: 3 }, h: { min: 2, max: 6 }, p: "w + h", x: "p - w", d1: "p", d2: "p + w", d3: "z", d4: "m * x" }, ["z != x", "p <= 8"],
        T("Şekildeki d doğrusu kendisine paralel olarak kaydırılıp P noktasından geçen d′ doğrusu elde ediliyor. d′ doğrusunun x eksenini kestiği noktanın apsisi kaçtır?",
          "Line d in the figure is shifted parallel to itself to give line d′ through point P. At what x-value does d′ cross the x-axis?",
          "Die Gerade d der Abbildung wird parallel verschoben, sodass d′ durch den Punkt P geht. Bei welchem x schneidet d′ die x-Achse?"),
        T(["d doğrusunun eğimi {m} olur; d′ aynı eğime sahiptir.", "P({p}, {=m*w}) için d′: y = {m}(x − {p}) + {=m*w}.", "y = 0 için x = {p} − {w} = {x}."],
          ["Line d has slope {m}; d′ has the same slope.", "Through P({p}, {=m*w}): y = {m}(x − {p}) + {=m*w}.", "y = 0 gives x = {p} − {w} = {x}."],
          ["d hat die Steigung {m}; d′ auch.", "Durch P({p}, {=m*w}): y = {m}(x − {p}) + {=m*w}.", "y = 0 ergibt x = {p} − {w} = {x}."])),
      K({ r: { min: 2, max: 5 }, s: { min: 1, max: 9 }, k: { min: 7, max: 14 }, f1: "r + s", f3: "3 * r + s", T: "r * k + s", x: "6 * r + s + k", d1: "6 * r + k", d2: "2 * f3 + k", d3: "6 * r + s", d4: "k + f3" }, [],
        T("Tabloda doğrusal bir f fonksiyonunun bazı değerleri verilmiştir. f(6) = a ve f(b) = {T} olduğuna göre a + b kaçtır?",
          "The table gives some values of a linear function f. If f(6) = a and f(b) = {T}, what is a + b?",
          "Die Tabelle zeigt einige Werte einer linearen Funktion f. Gilt f(6) = a und f(b) = {T}, wie groß ist a + b?"),
        T(["Değişim hızı ({f3} − {f1}) / 2 = {r}; f(x) = {r}x + {s}.", "a = f(6) = {=6*r+s}; {r}b + {s} = {T} ise b = {k}.", "a + b = {x}."],
          ["Rate ({f3} − {f1}) / 2 = {r}; f(x) = {r}x + {s}.", "a = f(6) = {=6*r+s}; {r}b + {s} = {T} gives b = {k}.", "a + b = {x}."],
          ["Änderungsrate ({f3} − {f1}) / 2 = {r}; f(x) = {r}x + {s}.", "a = f(6) = {=6*r+s}; {r}b + {s} = {T} ergibt b = {k}.", "a + b = {x}."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 224), ym = Math.ceil((v.c + 1) / 5) * 5, { X, Y } = duzlem(f, s, -1, 7, -4, ym, { ay: 5 });
      s.add(f.line(X(0), Y(v.c), X(6.5), Y(v.c - 6.5 * v.m), "ln thick"));
      for (const [x, n] of [[1, "A"], [3, "B"]]) s.add(f.circle(X(x), Y(v.c - v.m * x), 4, "dot"), f.text(X(x) + 8, Y(v.c - v.m * x) - 12, n + "(" + x + ", " + (v.c - v.m * x) + ")", { size: 11, cls: "b", a: "start", halo: true }));
      return s; },
    (v, f) => { const s = f.svg(320, 210), x0 = 80, y0 = 176, w = 150, h = 150;
      s.add(f.poly([[x0, y0], [x0 + w, y0], [x0, y0 - h]], "liq"), f.arrow(40, y0, 290, y0, "ln", 8), f.arrow(x0, 200, x0, 8, "ln", 8), f.line(x0 - 8, y0 - h - 8 * (h / w), x0 + w + 16, y0 + 16 * (h / w), "ln thick"));
      s.add(f.text(296, y0 - 10, "x", { size: 13 }), f.text(x0 + 12, 10, "y", { size: 13 }), f.text(x0 - 12, y0 + 12, "O", { size: 13 }), f.text(x0 + w / 3, y0 - h / 3 + 6, "S = " + v.S, { size: 13, cls: "b" }), f.text(x0 + w * 0.6 + 14, y0 - h * 0.4 - 12, "y = f(x)", { size: 12, a: "start" }));
      return s; },
    (v, f) => { const s = f.svg(320, 108);
      [[40, "× " + v.a + ", + " + v.b], [190, "× " + v.c + ", − " + v.d]].forEach(([x, t], i) => s.add(f.rect(x, 30, 90, 52, "obj", 8), f.text(x + 45, 56, t, { size: 13, cls: "b" }), f.text(x + 45, 18, L(f, (i + 1) + ". makine", "machine " + (i + 1), "Maschine " + (i + 1)), { size: 12 })));
      s.add(f.text(18, 56, "?", { size: 18, cls: "b" }), f.arrow(24, 56, 40, 56, "ln", 7), f.arrow(130, 56, 190, 56, "ln", 7), f.arrow(280, 56, 294, 56, "ln", 7), f.text(308, 56, f.n(v.y), { size: 12, cls: "b" }));
      return s; },
    (v, f) => { const s = f.svg(320, 224), y1 = 12, y0 = -10, { X, Y } = duzlem(f, s, -1, 9, y0, y1, { ay: 2 }), n = -v.m * v.z;
      const xa = Math.max(0.6, (y0 - n) / v.m), xb = Math.min(9, (y1 - n) / v.m);
      s.add(f.line(X(xa), Y(v.m * xa + n), X(xb), Y(v.m * xb + n), "ln thick"), f.text(X(xb) - 10, Y(v.m * xb + n) + 8, "d", { size: 13, cls: "b", halo: true }));
      s.add(f.circle(X(v.p), Y(v.m * v.w), 4.5, "dot"), f.text(X(v.p) + 7, Y(v.m * v.w) - 11, "P(" + v.p + ", " + v.m * v.w + ")", { size: 12, a: "start", halo: true }));
      return s; },
    (v, f) => { const s = f.svg(320, 80);
      s.add(f.table(20, 8, [70, 52, 52, 52, 52], 30, [["x", "1", "3", "6", "b"], ["f(x)", f.n(v.f1), f.n(v.f3), "a", f.n(v.T)]]));
      return s; },
  ]);
})();
