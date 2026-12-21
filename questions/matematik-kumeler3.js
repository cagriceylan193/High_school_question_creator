// MATEMATİK · TYT kümeler: Venn şemasıyla eleman sayıları (şekilli) ve alt küme sayıları (#246).
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-kumeler3.js kümeleri eleman listeleri olarak kurup sayarak ve alt kümeleri bit maskeleriyle
// tek tek üreterek yeniden hesaplar.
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

  // İki kümeli Venn şeması: bölge yazıları [yalnız A, ortak, yalnız B, dışarıda]
  const venn = (f, b, o = {}) => f.geoSahne({
    noktalar: { _A: [-0.55, 0], _B: [0.55, 0], _E1: [-1.75, -1.25], _E2: [1.75, -1.25], _E3: [1.75, 1.25], _E4: [-1.75, 1.25] },
    cemberler: [{ m: "_A", r: 1 }, { m: "_B", r: 1 }],
    kenarlar: o.evren ? [["_E1", "_E2"], ["_E2", "_E3"], ["_E3", "_E4"], ["_E4", "_E1"]] : [],
    yazi: [{ p: [-1.05, 0], et: b[0] }, { p: [0, 0], et: b[1] }, { p: [1.05, 0], et: b[2] }, { p: [-1.3, 1.12], et: o.adA || "A" }, { p: [1.3, 1.12], et: o.adB || "B" }, ...(o.evren ? [{ p: [1.45, -1.0], et: b[3] }, { p: [-1.55, -1.0], et: "E" }] : [])],
    w: 300, h: 200,
  });
  const SEKIL = {
    "mat-tyt-venn": [
      (v, f) => venn(f, [f.n(v.a - v.c), f.n(v.c), f.n(v.b - v.c)]),
      (v, f) => venn(f, ["", "?", ""]),
      (v, f) => venn(f, ["", f.n(v.c), "", "?"], { evren: true, adA: f.t({ tr: "Kitap", en: "Books", de: "Bücher" }), adB: f.t({ tr: "Film", en: "Films", de: "Filme" }) }),
      (v, f) => venn(f, ["?", f.n(v.c), ""]),
      (v, f) => venn(f, [f.n(v.p), f.n(v.c), f.n(v.q), f.n(v.r)], { evren: true, adA: f.t({ tr: "Yüzme", en: "Swim", de: "Schwimmen" }), adB: f.t({ tr: "Tenis", en: "Tennis", de: "Tennis" }) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-kumeler", grade: 9, ...t }));

  // ---------- 1) Venn şeması ----------
  add({
    id: "mat-tyt-venn", level: 1,
    ...K({ c: { min: 2, max: 9 }, a: { min: 8, max: 20 }, b: { min: 8, max: 20 }, x: "a + b - c", d1: "a + b", d2: "a + b - 2 * c", d3: "a - c", d4: "x + 1" },
      ["a > c + 1", "b > c + 1", "a - c != b - c"],
      T("Şekildeki Venn şemasında bölgelerdeki eleman sayıları verilmiştir. s(A ∪ B) kaçtır?",
        "The Venn diagram shows the number of elements in each region. What is n(A ∪ B)?",
        "Das Venn-Diagramm zeigt die Anzahl der Elemente in jedem Bereich. Wie groß ist |A ∪ B|?"),
      S(["Birleşim, üç bölgenin toplamıdır.", "{=a-c} + {c} + {=b-c} = {x}."],
        ["The union is the sum of the three regions.", "{=a-c} + {c} + {=b-c} = {x}."],
        ["Die Vereinigung ist die Summe der drei Bereiche.", "{=a-c} + {c} + {=b-c} = {x}."])),
    // Kurgular: bölgelerden birleşim, birleşimden kesişim, ikisini de sevmeyenler, fark kümesi, toplamlardan bölge
    scenarios: [
      {},
      K({ c: { min: 2, max: 9 }, a: { min: 8, max: 20 }, b: { min: 8, max: 20 }, u: "a + b - c", x: "c", d1: "a + b", d2: "u - a", d3: "c + 2", d4: "u - b" },
        ["a > c + 1", "b > c + 1", "a != b"],
        T("s(A) = {a}, s(B) = {b} ve s(A ∪ B) = {u} olduğuna göre şekilde soru işaretiyle gösterilen A ∩ B kümesi kaç elemanlıdır?",
          "n(A) = {a}, n(B) = {b} and n(A ∪ B) = {u}. How many elements does A ∩ B, marked with a question mark, have?",
          "|A| = {a}, |B| = {b} und |A ∪ B| = {u}. Wie viele Elemente hat A ∩ B (mit Fragezeichen markiert)?"),
        S(["s(A ∪ B) = s(A) + s(B) − s(A ∩ B).", "{u} = {a} + {b} − s(A ∩ B) ⇒ s(A ∩ B) = {x}."],
          ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B).", "{u} = {a} + {b} − n(A ∩ B) ⇒ n(A ∩ B) = {x}."],
          ["|A ∪ B| = |A| + |B| − |A ∩ B|.", "{u} = {a} + {b} − |A ∩ B| ⇒ |A ∩ B| = {x}."])),
      K({ n: { min: 30, max: 40 }, a: { min: 10, max: 22 }, b: { min: 8, max: 20 }, c: { min: 3, max: 8 }, x: "n - (a + b - c)", d1: "n - a - b", d2: "a + b - c", d3: "n - c", d4: "x + c" },
        ["x > 0", "a > c", "b > c"],
        T("{n} kişilik bir sınıfta kitap okumayı sevenler {a}, film izlemeyi sevenler {b} kişidir; ikisini de sevenler {c} kişidir. Bu ikisinden hiçbirini sevmeyen kaç öğrenci vardır?",
          "In a class of {n}, {a} like reading books and {b} like watching films; {c} like both. How many students like neither?",
          "In einer Klasse mit {n} Schülern lesen {a} gern Bücher und {b} sehen gern Filme; {c} mögen beides. Wie viele mögen keines von beiden?"),
        S(["En az birini sevenler: {a} + {b} − {c} = {=a+b-c}.", "Hiçbirini sevmeyenler: {n} − {=a+b-c} = {x}."],
          ["Those who like at least one: {a} + {b} − {c} = {=a+b-c}.", "Those who like neither: {n} − {=a+b-c} = {x}."],
          ["Mindestens eines mögen: {a} + {b} − {c} = {=a+b-c}.", "Keines mögen: {n} − {=a+b-c} = {x}."])),
      K({ c: { min: 2, max: 9 }, a: { min: 8, max: 20 }, b: { min: 6, max: 20 }, x: "a - c", d1: "a", d2: "b - c", d3: "a + c", d4: "a - c + 1" },
        ["a > c + 1", "b - c != a - c"],
        T("Bir okulun satranç kulübünde (A) {a} öğrenci vardır; bunlardan {c} tanesi bilim kulübüne (B) de üyedir. Yalnız satranç kulübüne üye olan, şekilde soru işaretiyle gösterilen öğrenci sayısı kaçtır?",
          "A school chess club (A) has {a} students; {c} of them are also in the science club (B). How many students are only in the chess club, the region marked with a question mark?",
          "Die Schach-AG (A) einer Schule hat {a} Mitglieder; {c} davon sind auch in der Naturwissenschafts-AG (B). Wie viele sind nur in der Schach-AG (mit Fragezeichen markiert)?"),
        S(["A − B, A'nın B'de olmayan elemanlarıdır.", "{a} − {c} = {x}."],
          ["A − B is the elements of A that are not in B.", "{a} − {c} = {x}."],
          ["A \\ B sind die Elemente von A, die nicht in B liegen.", "{a} − {c} = {x}."])),
      K({ p: { min: 3, max: 12 }, c: { min: 2, max: 8 }, q: { min: 3, max: 12 }, r: { min: 2, max: 9 }, x: "p + c", d1: "p", d2: "p + c + q", d3: "c + q", d4: "p + c + r" },
        ["p != q"],
        T("Bir spor kulübündeki üyelerin yüzme ve tenis tercihleri şekildeki Venn şemasında gösterilmiştir. Yüzme kursuna katılan kaç üye vardır?",
          "The swimming and tennis choices of the members of a sports club are shown in the Venn diagram. How many members attend swimming?",
          "Das Venn-Diagramm zeigt, welche Vereinsmitglieder Schwimmen und Tennis belegen. Wie viele Mitglieder schwimmen?"),
        S(["Yüzme kümesi, yalnız yüzme bölgesi ile ortak bölgedir.", "{p} + {c} = {x}."],
          ["The swimming set is the 'swimming only' region plus the common region.", "{p} + {c} = {x}."],
          ["Die Menge Schwimmen sind der Bereich 'nur Schwimmen' und der gemeinsame Bereich.", "{p} + {c} = {x}."])),
    ],
  });

  // ---------- 2) Alt küme sayıları ----------
  add({
    id: "mat-tyt-alt-kume", level: 2,
    ...K({ n: { min: 3, max: 8 }, x: "pow(2, n)", d1: "2 * n", d2: "pow(2, n) - 1", d3: "n * n", d4: "pow(2, n - 1)" },
      ["n != 4"],
      T("{n} elemanlı bir kümenin kaç alt kümesi vardır?",
        "How many subsets does a set with {n} elements have?",
        "Wie viele Teilmengen hat eine Menge mit {n} Elementen?"),
      S(["Her eleman için iki seçenek vardır: alt kümeye girer ya da girmez.", "2<sup>{n}</sup> = {x}."],
        ["Each element has two choices: in the subset or not.", "2<sup>{n}</sup> = {x}."],
        ["Jedes Element hat zwei Möglichkeiten: in der Teilmenge oder nicht.", "2<sup>{n}</sup> = {x}."])),
    // Kurgular: alt küme, öz alt küme, belirli elemanı içeren, k elemanlı, en az bir çift sayı içeren
    scenarios: [
      {},
      K({ n: { min: 3, max: 8 }, x: "pow(2, n) - 1", d1: "pow(2, n)", d2: "pow(2, n) - 2", d3: "2 * n - 1", d4: "pow(2, n - 1)" },
        ["n != 2"],
        T("A kümesi 1, 2, 3, … sayılarıyla başlayan ve en büyük elemanı {n} olan ardışık doğal sayılardan oluşuyor. A kümesinin kaç öz alt kümesi vardır?",
          "Set A consists of the consecutive natural numbers 1, 2, 3, … up to {n}. How many proper subsets does A have?",
          "Die Menge A besteht aus den aufeinanderfolgenden natürlichen Zahlen 1, 2, 3, … bis {n}. Wie viele echte Teilmengen hat A?"),
        S(["Bütün alt kümeler: 2<sup>{n}</sup> = {=pow(2,n)}.", "Kümenin kendisi öz alt küme değildir: {=pow(2,n)} − 1 = {x}."],
          ["All subsets: 2<sup>{n}</sup> = {=pow(2,n)}.", "The set itself is not a proper subset: {=pow(2,n)} − 1 = {x}."],
          ["Alle Teilmengen: 2<sup>{n}</sup> = {=pow(2,n)}.", "Die Menge selbst ist keine echte Teilmenge: {=pow(2,n)} − 1 = {x}."])),
      K({ n: { min: 4, max: 8 }, x: "pow(2, n - 1)", d1: "pow(2, n)", d2: "pow(2, n - 2)", d3: "pow(2, n) - 1", d4: "n - 1" },
        [],
        T("{n} elemanlı bir kümenin alt kümelerinden kaç tanesinde belirli bir a elemanı bulunur?",
          "Of the subsets of a set with {n} elements, how many contain a given element a?",
          "Wie viele Teilmengen einer Menge mit {n} Elementen enthalten ein bestimmtes Element a?"),
        S(["a her zaman alınır; kalan {=n-1} elemanın her biri alınır ya da alınmaz.", "2<sup>{=n-1}</sup> = {x}."],
          ["a is always taken; each of the other {=n-1} elements is taken or not.", "2<sup>{=n-1}</sup> = {x}."],
          ["a ist immer dabei; jedes der übrigen {=n-1} Elemente ist dabei oder nicht.", "2<sup>{=n-1}</sup> = {x}."])),
      K({ n: { min: 5, max: 9 }, k: { values: [2, 3] }, x: "if(k == 2, n * (n - 1) / 2, n * (n - 1) * (n - 2) / 6)", d1: "if(k == 2, n * (n - 1), n * (n - 1) * (n - 2))", d2: "pow(2, n)", d3: "n * k", d4: "x + n" },
        ["d4 != d1"],
        T("{n} elemanlı bir kümenin {k} elemanlı kaç alt kümesi vardır?",
          "How many {k}-element subsets does a set with {n} elements have?",
          "Wie viele {k}-elementige Teilmengen hat eine Menge mit {n} Elementen?"),
        S(["Alt kümede sıra önemsizdir: C({n}, {k}).", "C({n}, {k}) = {x}."],
          ["Order does not matter in a subset: C({n}, {k}).", "C({n}, {k}) = {x}."],
          ["In einer Teilmenge spielt die Reihenfolge keine Rolle: C({n}, {k}).", "C({n}, {k}) = {x}."])),
      K({ n: { min: 4, max: 9 }, t: "floor(n / 2)", o: "n - floor(n / 2)", x: "pow(2, n) - pow(2, o)", d1: "pow(2, n) - pow(2, t)", d2: "pow(2, t)", d3: "pow(2, n) - 1", d4: "pow(2, o)" },
        ["t != o"],
        T("A kümesi 1 ile {n} arasındaki (ikisi de dahil) doğal sayılardan oluşuyor. A kümesinin alt kümelerinden kaç tanesinde en az bir çift sayı bulunur?",
          "Set A consists of the natural numbers from 1 to {n} inclusive. How many subsets of A contain at least one even number?",
          "Die Menge A besteht aus den natürlichen Zahlen von 1 bis einschließlich {n}. Wie viele Teilmengen von A enthalten mindestens eine gerade Zahl?"),
        S(["A'da {t} çift, {o} tek sayı vardır.", "Hiç çift sayı içermeyen alt kümeler yalnız tek sayılardan oluşur: 2<sup>{o}</sup> = {=pow(2,o)}.", "En az bir çift içeren: 2<sup>{n}</sup> − 2<sup>{o}</sup> = {x}."],
          ["A has {t} even and {o} odd numbers.", "Subsets with no even number use only odd numbers: 2<sup>{o}</sup> = {=pow(2,o)}.", "At least one even: 2<sup>{n}</sup> − 2<sup>{o}</sup> = {x}."],
          ["A enthält {t} gerade und {o} ungerade Zahlen.", "Teilmengen ohne gerade Zahl bestehen nur aus ungeraden: 2<sup>{o}</sup> = {=pow(2,o)}.", "Mindestens eine gerade: 2<sup>{n}</sup> − 2<sup>{o}</sup> = {x}."])),
    ],
  });
})();
