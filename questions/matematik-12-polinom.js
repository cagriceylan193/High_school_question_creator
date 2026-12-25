// MATEMATİK · 12. sınıf (Maarif MAT.12.1.3–12.1.5): polinom fonksiyonların sıfırları ve işareti, grafikten okuma (şekilli),
// polinom ve rasyonel denklem/eşitsizlik problemleri (#246). Kalıplar AYT'de (grade 11) ve Maarif 12. sınıfta çıkar.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-polinom.js polinomları çarpanlardan açıp değer hesaplayarak ve tam sayıları tek tek
// deneyerek yeniden çözer.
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
  // (x − r) çarpanı düzgün işaretle: r = 0 → x, r < 0 → (x + |r|)
  const C = (r) => `{if:${r} == 0|x|(x {if:${r} < 0|+ {=0-${r}}|− {${r}}})}`;

  // ---------- grafik: y = a(x − r1)(x − r2)(x − r3) eğrisi, gizli noktalardan zincir ----------
  const egri = (f, v, o) => {
    const fn = (x) => v.a * (x - v.r1) * (x - v.r2) * (o.ikinci ? 1 : x - v.r3);
    const lo = Math.min(v.r1, 0) - 1.2, hi = Math.max(o.ikinci ? v.r2 : v.r3, 0) + 1.2, n = 48, N = {}, ken = [];
    let ymin = 0, ymax = 0;
    for (let i = 0; i <= n; i++) { const x = lo + ((hi - lo) * i) / n, y = fn(x); N["_p" + i] = [x, y]; ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); if (i) ken.push(["_p" + (i - 1), "_p" + i]); }
    // dikey ölçek: eğriyi yatayla orantılı bir kutuya sıkıştır
    const sy = (hi - lo) * 0.75 / Math.max(ymax - ymin, 1);
    for (const k in N) N[k] = [N[k][0], N[k][1] * sy];
    const kok = (r) => [r, 0];
    const yazi = [];
    for (const [r, et] of o.kokEt || []) yazi.push({ p: [r, -0.45], et });
    if (o.yEt) yazi.push({ p: [0.45, fn(0) * sy + (fn(0) >= 0 ? 0.35 : -0.35)], et: o.yEt });
    return f.geoSahne({ noktalar: { ...N, ...(o.isaretli ? { _k1: kok(v.r1), _k2: kok(v.r2), ...(o.ikinci ? {} : { _k3: kok(v.r3) }) } : {}) }, kenarlar: ken, eksen: { xmin: lo, xmax: hi, ymin: Math.min(...Object.values(N).map((p) => p[1])) - 0.3, ymax: Math.max(...Object.values(N).map((p) => p[1])) + 0.3 }, isaret: o.isaretli ? ["_k1", "_k2", ...(o.ikinci ? [] : ["_k3"])] : [], yazi, w: 320, h: 230 });
  };
  const SEKIL = {
    "mat-12-polinom-grafik": [
      (v, f) => egri(f, v, { isaretli: true, kokEt: [[v.r1, f.n(v.r1)], [v.r2, f.n(v.r2)], [v.r3, f.n(v.r3)]], yEt: f.n(v.c) }),
      (v, f) => egri(f, v, { isaretli: true, kokEt: [[v.r1, f.n(v.r1)], [v.r2, f.n(v.r2)], [v.r3, f.n(v.r3)]] }),
      (v, f) => egri(f, v, { isaretli: true, kokEt: [[v.r1, f.n(v.r1)], [v.r2, f.n(v.r2)], [v.r3, f.n(v.r3)]], yEt: "?" }),
      (v, f) => egri(f, v, { ikinci: true, isaretli: true, kokEt: [[v.r1, f.n(v.r1)], [v.r2, f.n(v.r2)]], yEt: f.n(v.c) }),
      (v, f) => egri(f, v, { isaretli: true, kokEt: [[v.r1, f.n(v.r1)], [v.r2, f.n(v.r2)], [v.r3, f.n(v.r3)]], yEt: "y = P(x)" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-polinom", grade: 11, ...t }));

  // ---------- 1) Polinomun sıfırları ----------
  add({
    id: "mat-12-polinom-kok", level: 2,
    ...K({ a: { values: [-3, -2, 2, 3] }, r1: { min: -4, max: -1 }, r2: { min: 1, max: 3 }, r3: { min: 2, max: 5 }, x: "0 - a * r1 * r2 * r3", d1: "a * r1 * r2 * r3", d2: "r1 + r2 + r3", d3: "0 - r1 * r2 * r3", d4: "a * (r1 + r2 + r3)" },
      ["r2 < r3"],
      T("Baş katsayısı {a} olan üçüncü dereceden P(x) polinomunun kökleri {r1}, {r2} ve {r3} sayılarıdır. Buna göre P(0) kaçtır?",
        "The cubic polynomial P(x) with leading coefficient {a} has roots {r1}, {r2} and {r3}. What is P(0)?",
        "Das Polynom dritten Grades P(x) mit Leitkoeffizient {a} hat die Nullstellen {r1}, {r2} und {r3}. Wie groß ist P(0)?"),
      S(["Kökleri bilinen polinom çarpanlarıyla yazılır: P(x) = {a}" + C("r1") + C("r2") + C("r3") + ".", "P(0) = {a} · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {x}."],
        ["A polynomial with known roots is written with its factors: P(x) = {a}" + C("r1") + C("r2") + C("r3") + ".", "P(0) = {a} · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {x}."],
        ["Ein Polynom mit bekannten Nullstellen schreibt man mit seinen Faktoren: P(x) = {a}" + C("r1") + C("r2") + C("r3") + ".", "P(0) = {a} · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {x}."])),
    // Kurgular: P(0), çarpanlardan değer, P(0)'dan baş katsayı, ortak kök ile parametre, P(2x − 1) kökleri
    scenarios: [
      {},
      K({ r1: { min: -4, max: -1 }, r2: { min: 0, max: 3 }, r3: { min: 2, max: 6 }, k: { min: 4, max: 8 }, x: "(k - r1) * (k - r2) * (k - r3)", d1: "(k + r1) * (k + r2) * (k + r3)", d2: "k * k * k - r1 * r2 * r3", d3: "(k - r1) * (k - r2) + (k - r3)", d4: "(k - r1) + (k - r2) + (k - r3)" },
        ["r2 < r3", "k > r3"],
        T("P(x) = " + C("r1") + C("r2") + C("r3") + " polinom fonksiyonu için P({k}) kaçtır?",
          "For the polynomial function P(x) = " + C("r1") + C("r2") + C("r3") + ", what is P({k})?",
          "Für die Polynomfunktion P(x) = " + C("r1") + C("r2") + C("r3") + ": Wie groß ist P({k})?"),
        S(["Çarpanlara x = {k} yazılır: ({k} − ({r1})) · ({k} − ({r2})) · ({k} − ({r3})).", "= {=k-r1} · {=k-r2} · {=k-r3} = {x}."],
          ["Put x = {k} into each factor: ({k} − ({r1})) · ({k} − ({r2})) · ({k} − ({r3})).", "= {=k-r1} · {=k-r2} · {=k-r3} = {x}."],
          ["x = {k} in jeden Faktor einsetzen: ({k} − ({r1})) · ({k} − ({r2})) · ({k} − ({r3})).", "= {=k-r1} · {=k-r2} · {=k-r3} = {x}."])),
      K({ a: { values: [-4, -3, -2, 2, 3, 4] }, r1: { min: -5, max: -1 }, r2: { min: 1, max: 5 }, c: "a * r1 * r2", x: "a", d1: "0 - a", d2: "c", d3: "a * r1", d4: "r1 * r2" },
        ["abs(a) != abs(r1 * r2)", "a != r1"],
        T("İkinci dereceden P(x) polinomunun kökleri {r1} ve {r2} sayılarıdır; grafiği y eksenini (0, {c}) noktasında keser. P(x)'in baş katsayısı kaçtır?",
          "The quadratic polynomial P(x) has roots {r1} and {r2}; its graph crosses the y-axis at (0, {c}). What is the leading coefficient of P(x)?",
          "Das quadratische Polynom P(x) hat die Nullstellen {r1} und {r2}; sein Graph schneidet die y-Achse in (0, {c}). Wie groß ist der Leitkoeffizient?"),
        S(["P(x) = a" + C("r1") + C("r2") + ".", "P(0) = a · ({=0-r1}) · ({=0-r2}) = {=r1*r2}a = {c} ⇒ a = {x}."],
          ["P(x) = a" + C("r1") + C("r2") + ".", "P(0) = a · ({=0-r1}) · ({=0-r2}) = {=r1*r2}a = {c} ⇒ a = {x}."],
          ["P(x) = a" + C("r1") + C("r2") + ".", "P(0) = a · ({=0-r1}) · ({=0-r2}) = {=r1*r2}a = {c} ⇒ a = {x}."])),
      K({ r: { min: 2, max: 6 }, b: { min: 2, max: 9 }, x: "r * r * r - b * r * r", d1: "b * r * r - r * r * r", d2: "r * r * r", d3: "r * r - b * r", d4: "r * r * r + b * r * r" },
        ["x != 0", "b != r"],
        T("P(x) = x³ − {b}x² + m polinomunun bir kökü {r} olduğuna göre m kaçtır?",
          "One root of P(x) = x³ − {b}x² + m is {r}. What is m?",
          "Eine Nullstelle von P(x) = x³ − {b}x² + m ist {r}. Wie groß ist m?"),
        S(["{r} kök olduğundan P({r}) = 0.", "{=r*r*r} − {b} · {=r*r} + m = 0 ⇒ m = {=b*r*r} − {=r*r*r} = {=b*r*r-r*r*r}."],
          ["Since {r} is a root, P({r}) = 0.", "{=r*r*r} − {b} · {=r*r} + m = 0 ⇒ m = {=b*r*r} − {=r*r*r} = {=b*r*r-r*r*r}."],
          ["Da {r} eine Nullstelle ist, gilt P({r}) = 0.", "{=r*r*r} − {b} · {=r*r} + m = 0 ⇒ m = {=b*r*r} − {=r*r*r} = {=b*r*r-r*r*r}."]),
        { answer: "0 - x", distractors: ["0 - d1", "0 - d2", "0 - d3", "0 - d4"] }),
      K({ r1: { min: -5, max: -1 }, r2: { min: 1, max: 9 }, r3: { min: 3, max: 11 }, x: "(r1 + r2 + r3 + 3) / 2", d1: "2 * (r1 + r2 + r3) - 3", d2: "r1 + r2 + r3", d3: "(r1 + r2 + r3) / 2", d4: "(r1 + r2 + r3 - 3) / 2" },
        ["r2 < r3", "(r1 + 1) % 2 == 0", "(r2 + 1) % 2 == 0", "(r3 + 1) % 2 == 0"],
        T("P(x) polinomunun bütün kökleri {r1}, {r2} ve {r3} sayılarıdır. Buna göre P(2x − 1) polinomunun köklerinin toplamı kaçtır?",
          "All the roots of the polynomial P(x) are {r1}, {r2} and {r3}. What is the sum of the roots of P(2x − 1)?",
          "Alle Nullstellen des Polynoms P(x) sind {r1}, {r2} und {r3}. Wie groß ist die Summe der Nullstellen von P(2x − 1)?"),
        S(["P(2x − 1) = 0 ⇔ 2x − 1 = {r1}, 2x − 1 = {r2} ya da 2x − 1 = {r3} ⇔ x = (k + 1) / 2.", "Kökler {=(r1+1)/2}, {=(r2+1)/2}, {=(r3+1)/2}; toplam = {x}."],
          ["P(2x − 1) = 0 ⇔ 2x − 1 is one of {r1}, {r2}, {r3} ⇔ x = (k + 1) / 2.", "Roots {=(r1+1)/2}, {=(r2+1)/2}, {=(r3+1)/2}; sum = {x}."],
          ["P(2x − 1) = 0 ⇔ 2x − 1 ist {r1}, {r2} oder {r3} ⇔ x = (k + 1) / 2.", "Nullstellen {=(r1+1)/2}, {=(r2+1)/2}, {=(r3+1)/2}; Summe = {x}."])),
    ],
  });

  // ---------- 2) Polinom eşitsizlikleri ----------
  add({
    id: "mat-12-polinom-isaret", level: 2,
    ...K({ a: { min: -6, max: -1 }, b: { min: 1, max: 5 }, d: { min: 3, max: 8 }, c: "b + d", x: "c - b + 1", d1: "c - b - 1", d2: "c - b", d3: "c - a + 1", d4: "c - a" },
      [],
      T(C("a") + C("b") + C("c") + " ≤ 0 eşitsizliğini sağlayan kaç pozitif tam sayı vardır?",
        "How many positive integers satisfy " + C("a") + C("b") + C("c") + " ≤ 0?",
        "Wie viele positive ganze Zahlen erfüllen " + C("a") + C("b") + C("c") + " ≤ 0?"),
      S(["Kökler {a} < {b} < {c}; en sağdaki aralıkta çarpım pozitif, köklerde işaret değişir.", "Çözüm: x ≤ {a} ya da {b} ≤ x ≤ {c}.", "Pozitif tam sayılar {b}, …, {c}: {x} tane."],
        ["Roots {a} < {b} < {c}; the product is positive to the right of all roots and changes sign at each root.", "Solution: x ≤ {a} or {b} ≤ x ≤ {c}.", "Positive integers {b}, …, {c}: {x} of them."],
        ["Nullstellen {a} < {b} < {c}; rechts von allen ist das Produkt positiv, an jeder Nullstelle wechselt das Vorzeichen.", "Lösung: x ≤ {a} oder {b} ≤ x ≤ {c}.", "Positive ganze Zahlen {b}, …, {c}: {x} Stück."])),
    // Kurgular: ≤ 0 pozitif çözüm, < 0 pozitif çözüm, çift katlı kök, negatif çözüm sayısı, en küçük çözüm
    scenarios: [
      {},
      K({ a: { min: -6, max: -1 }, b: { min: 1, max: 5 }, d: { min: 3, max: 8 }, c: "b + d", x: "c - b - 1", d1: "c - b + 1", d2: "c - b", d3: "c - a - 1", d4: "c" },
        [],
        T("P(x) = " + C("a") + C("b") + C("c") + " olmak üzere P(x) değeri negatif olan pozitif tam sayıların sayısı kaçtır?",
          "How many positive integers satisfy " + C("a") + C("b") + C("c") + " &lt; 0?",
          "Wie viele positive ganze Zahlen erfüllen " + C("a") + C("b") + C("c") + " &lt; 0?"),
        S(["Çözüm: x &lt; {a} ya da {b} &lt; x &lt; {c} (kökler dahil değil).", "Pozitif tam sayılar {=b+1}, …, {=c-1}: {x} tane."],
          ["Solution: x &lt; {a} or {b} &lt; x &lt; {c} (roots excluded).", "Positive integers {=b+1}, …, {=c-1}: {x} of them."],
          ["Lösung: x &lt; {a} oder {b} &lt; x &lt; {c} (ohne Nullstellen).", "Positive ganze Zahlen {=b+1}, …, {=c-1}: {x} Stück."])),
      K({ a: { min: 1, max: 6 }, b: { min: -8, max: -1 }, m: { min: 8, max: 15 }, x: "m - b + 1", d1: "m - b", d2: "m - a + 1", d3: "m - b + 2", d4: "m + b + 1" },
        [],
        T(C("a") + "² · " + C("b") + " ≥ 0 eşitsizliğini sağlayan ve {m} sayısından büyük olmayan kaç tam sayı vardır?",
          "How many integers not greater than {m} satisfy " + C("a") + "² · " + C("b") + " ≥ 0?",
          "Wie viele ganze Zahlen, die nicht größer als {m} sind, erfüllen " + C("a") + "² · " + C("b") + " ≥ 0?"),
        S(["Kare çarpan negatif olamaz; ifade x ≥ {b} için ≥ 0 olur (x = {a} zaten bu aralıkta).", "Tam sayılar {b}, …, {m}: {x} tane."],
          ["The square factor is never negative; the expression is ≥ 0 for x ≥ {b} (x = {a} is already in this range).", "Integers {b}, …, {m}: {x} of them."],
          ["Der quadratische Faktor ist nie negativ; der Term ist für x ≥ {b} nicht negativ (x = {a} liegt schon darin).", "Ganze Zahlen {b}, …, {m}: {x} Stück."])),
      K({ a: { min: 2, max: 7 }, b: { min: 3, max: 9 }, x: "b - 1", d1: "b", d2: "a + b - 2", d3: "b + 1", d4: "a - 1" },
        ["a != b"],
        T("x · " + C("a") + " · (x + {b}) &gt; 0 eşitsizliğini sağlayan kaç negatif tam sayı vardır?",
          "How many negative integers satisfy x · " + C("a") + " · (x + {b}) &gt; 0?",
          "Wie viele negative ganze Zahlen erfüllen x · " + C("a") + " · (x + {b}) &gt; 0?"),
        S(["Kökler −{b} < 0 < {a}; işaret sağdan: +, −, +, −.", "Çözüm: −{b} &lt; x &lt; 0 ya da x &gt; {a}.", "Negatif tam sayılar −{=b-1}, …, −1: {x} tane."],
          ["Roots −{b} < 0 < {a}; signs from the right: +, −, +, −.", "Solution: −{b} &lt; x &lt; 0 or x &gt; {a}.", "Negative integers −{=b-1}, …, −1: {x} of them."],
          ["Nullstellen −{b} < 0 < {a}; Vorzeichen von rechts: +, −, +, −.", "Lösung: −{b} &lt; x &lt; 0 oder x &gt; {a}.", "Negative ganze Zahlen −{=b-1}, …, −1: {x} Stück."])),
      K({ a: { min: 1, max: 4 }, d: { min: 2, max: 6 }, b: "a + d", x: "b", d1: "a", d2: "b + 1", d3: "a + 1", d4: "b - 1" },
        [],
        T("Bir şirketin aylık kârı, üretilen x yüz birim ürüne bağlı olarak K(x) = (x − {a})(x − {b})(x + 2) milyon TL'dir (x ≥ 0). Kârın negatif olmaması için x en az kaç olmalıdır? (x &gt; {a})",
          "A company's monthly profit is K(x) = (x − {a})(x − {b})(x + 2) million TL when x hundred units are produced (x ≥ 0). For x &gt; {a}, what is the smallest x for which the profit is not negative?",
          "Der Monatsgewinn einer Firma beträgt K(x) = (x − {a})(x − {b})(x + 2) Millionen TL bei x Hundert Stück (x ≥ 0). Wie groß muss x für x &gt; {a} mindestens sein, damit der Gewinn nicht negativ ist?"),
        S(["x ≥ 0 için x + 2 &gt; 0; işareti (x − {a})(x − {b}) belirler.", "{a} &lt; x &lt; {b} aralığında kâr negatif; x ≥ {b} için negatif değil.", "En küçük x = {x}."],
          ["For x ≥ 0, x + 2 &gt; 0; the sign comes from (x − {a})(x − {b}).", "For {a} &lt; x &lt; {b} the profit is negative; for x ≥ {b} it is not.", "Smallest x = {x}."],
          ["Für x ≥ 0 ist x + 2 &gt; 0; das Vorzeichen bestimmt (x − {a})(x − {b}).", "Für {a} &lt; x &lt; {b} ist der Gewinn negativ, für x ≥ {b} nicht.", "Kleinstes x = {x}."])),
    ],
  });

  // ---------- 3) Rasyonel denklem ve eşitsizlik ----------
  add({
    id: "mat-12-rasyonel-denklem", level: 2,
    ...K({ k: { values: [2, 3, 4, 5] }, b: { min: 1, max: 6 }, x: { min: 2, max: 12 }, a: "k * (x - b) - x", d1: "x + 1", d2: "x - b", d3: "b", d4: "k * x" },
      ["x != b", "a != 0", "k * x != x + 1", "k * x != x - b", "d2 > 0"],
      T("{if:a < 0|(x − {=0-a})|(x + {a})} / (x − {b}) = {k} denklemini sağlayan x değeri kaçtır?",
        "Which value of x satisfies {if:a < 0|(x − {=0-a})|(x + {a})} / (x − {b}) = {k}?",
        "Welcher Wert von x erfüllt {if:a < 0|(x − {=0-a})|(x + {a})} / (x − {b}) = {k}?"),
      S(["x ≠ {b} olmak üzere içler dışlar: x {if:a < 0|− {=0-a}|+ {a}} = {k}(x − {b}).", "{=k-1}x = {=k*b+a} ⇒ x = {x}."],
        ["For x ≠ {b}, cross-multiply: x {if:a < 0|− {=0-a}|+ {a}} = {k}(x − {b}).", "{=k-1}x = {=k*b+a} ⇒ x = {x}."],
        ["Für x ≠ {b} über Kreuz multiplizieren: x {if:a < 0|− {=0-a}|+ {a}} = {k}(x − {b}).", "{=k-1}x = {=k*b+a} ⇒ x = {x}."])),
    // Kurgular: temel denklem, iş problemi, tanımsız kök, rasyonel eşitsizlik, ortalama hız
    scenarios: [
      {},
      K({ m: { min: 1, max: 5 }, s: { values: [1, 2] }, x: "s * pick(m, 3, 4, 6, 10, 20)", e: "s * pick(m, 3, 8, 6, 5, 10)", t: "s * pick(m, 2, 3, 4, 6, 12)", d1: "2 * t", d2: "t", d3: "x + e", d4: "e" },
        ["d4 != d2", "d4 != d1"],
        T("Bir havuzu A musluğu tek başına x saatte, B musluğu tek başına x + {e} saatte dolduruyor. İki musluk birlikte havuzu {t} saatte doldurduğuna göre x kaçtır?",
          "Tap A alone fills a pool in x hours and tap B alone in x + {e} hours. Together they fill it in {t} hours. What is x?",
          "Hahn A allein füllt ein Becken in x Stunden, Hahn B allein in x + {e} Stunden. Zusammen brauchen sie {t} Stunden. Wie groß ist x?"),
        S(["Saatte doldurdukları kısımlar toplanır: 1/x + 1/(x + {e}) = 1/{t}.", "Paydalar eşitlenir: {t}(2x + {e}) = x(x + {e}) ⇒ x² − {=2*t-e}x − {=t*e} = 0.", "Pozitif kök x = {x}."],
          ["Add the parts filled per hour: 1/x + 1/(x + {e}) = 1/{t}.", "Clearing denominators: {t}(2x + {e}) = x(x + {e}) ⇒ x² − {=2*t-e}x − {=t*e} = 0.", "The positive root is x = {x}."],
          ["Die pro Stunde gefüllten Anteile addieren: 1/x + 1/(x + {e}) = 1/{t}.", "Nenner beseitigen: {t}(2x + {e}) = x(x + {e}) ⇒ x² − {=2*t-e}x − {=t*e} = 0.", "Die positive Lösung ist x = {x}."])),
      K({ a: { min: 2, max: 9 }, c: { min: 2, max: 6 }, x: "1", d1: "0", d2: "2", d3: "3", d4: "4" },
        ["a != c"],
        T("x / (x − {a}) = {a} / (x − {a}) + {c} denkleminin çözüm kümesi kaç elemanlıdır?",
          "How many elements does the solution set of x / (x − {a}) = {a} / (x − {a}) + {c} have?",
          "Wie viele Elemente hat die Lösungsmenge von x / (x − {a}) = {a} / (x − {a}) + {c}?"),
        S(["x ≠ {a} olmalıdır.", "{a} / (x − {a}) terimi sola alınır: (x − {a}) / (x − {a}) = {c}, yani x ≠ {a} için 1 = {c} olur. Bu hiçbir x için doğru değildir; çözüm kümesi boştur."],
          ["x ≠ {a}.", "x / (x − {a}) − {a} / (x − {a}) = 1, so the equation becomes 1 = {c}: no solution."],
          ["x ≠ {a}.", "x / (x − {a}) − {a} / (x − {a}) = 1, also 1 = {c}: keine Lösung."]),
        { answer: "0", distractors: ["1", "2", "3", "4"] }),
      K({ a: { min: -5, max: 2 }, d: { min: 3, max: 9 }, b: "a + d", x: "b - a", d1: "b - a + 1", d2: "b - a - 1", d3: "2 * (b - a)", d4: "d + 2" },
        [],
        T(C("a") + " / " + C("b") + " ≤ 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
          "How many integers satisfy " + C("a") + " / " + C("b") + " ≤ 0?",
          "Wie viele ganze Zahlen erfüllen " + C("a") + " / " + C("b") + " ≤ 0?"),
        S(["Pay x = {a} için sıfır olur; ifade x = {b} için tanımsızdır.", "Çözüm: {a} ≤ x &lt; {b} (payda sıfır olamaz).", "Tam sayılar {a}, …, {=b-1}: {x} tane."],
          ["The numerator is zero at x = {a}; the expression has no value at x = {b}.", "Solution: {a} ≤ x &lt; {b} (the denominator cannot be zero).", "Integers {a}, …, {=b-1}: {x} of them."],
          ["Der Zähler ist bei x = {a} null, bei x = {b} ist der Term nicht definiert.", "Lösung: {a} ≤ x &lt; {b} (Nenner darf nicht null sein).", "Ganze Zahlen {a}, …, {=b-1}: {x} Stück."])),
      K({ v1: { values: [40, 60, 80] }, v2: { values: [60, 80, 120] }, x: "2 * v1 * v2 / (v1 + v2)", d1: "(v1 + v2) / 2", d2: "v1 * v2 / (v1 + v2)", d3: "v2 - v1", d4: "x + 10" },
        ["v1 < v2", "x == round(x)"],
        T("Bir araç A'dan B'ye saatte {v1} km, aynı yoldan geri dönüşte saatte {v2} km hızla gidiyor. Gidiş-dönüşteki ortalama hızı kaç km/sa'tir?",
          "A car goes from A to B at {v1} km/h and comes back along the same road at {v2} km/h. What is its average speed for the round trip, in km/h?",
          "Ein Auto fährt mit {v1} km/h von A nach B und auf derselben Strecke mit {v2} km/h zurück. Wie groß ist die Durchschnittsgeschwindigkeit für Hin- und Rückweg in km/h?"),
        S(["Yol s ise süreler s/{v1} ve s/{v2}.", "Ortalama hız = 2s / (s/{v1} + s/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}) = {x} km/sa."],
          ["If the distance is s, the times are s/{v1} and s/{v2}.", "Average speed = 2s / (s/{v1} + s/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}) = {x} km/h."],
          ["Bei der Strecke s sind die Zeiten s/{v1} und s/{v2}.", "Durchschnitt = 2s / (s/{v1} + s/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}) = {x} km/h."]),
        { unit: "km/sa" }),
    ],
  });

  // ---------- 4) Grafikten polinom (şekilli) ----------
  const GV = { a: { values: [-1, 1] }, r1: { min: -4, max: -1 }, r2: { min: 1, max: 3 }, r3: { min: 4, max: 6 } };
  add({
    id: "mat-12-polinom-grafik", level: 3,
    ...K({ ...GV, a: { values: [-2, -1, 1, 2] }, c: "0 - a * r1 * r2 * r3", x: "a", d1: "0 - a", d2: "c", d3: "a * 3", d4: "0 - 2 * a" },
      [],
      T("Şekilde üçüncü dereceden bir P(x) polinom fonksiyonunun grafiği verilmiştir. Grafik x eksenini {r1}, {r2}, {r3} noktalarında, y eksenini {c} noktasında kesmektedir. P(x)'in baş katsayısı kaçtır?",
        "The figure shows the graph of a cubic polynomial function P(x). It crosses the x-axis at {r1}, {r2}, {r3} and the y-axis at {c}. What is the leading coefficient of P(x)?",
        "Die Abbildung zeigt den Graphen einer Polynomfunktion dritten Grades P(x). Er schneidet die x-Achse bei {r1}, {r2}, {r3} und die y-Achse bei {c}. Wie groß ist der Leitkoeffizient?"),
      S(["P(x) = a" + C("r1") + C("r2") + C("r3") + ".", "P(0) = a · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {=0-r1*r2*r3}a = {c} ⇒ a = {x}."],
        ["P(x) = a" + C("r1") + C("r2") + C("r3") + ".", "P(0) = a · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {=0-r1*r2*r3}a = {c} ⇒ a = {x}."],
        ["P(x) = a" + C("r1") + C("r2") + C("r3") + ".", "P(0) = a · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {=0-r1*r2*r3}a = {c} ⇒ a = {x}."])),
    // Kurgular: baş katsayı, pozitif değerli tam sayılar, P(0), ikinci derece ile P(k), P(x − 2) köklerinin toplamı
    scenarios: [
      {},
      K({ ...GV, x: "if(a > 0, r2 - r1 - 1, r3 - r2 - 1)", d1: "r3 - r1 - 3", d2: "if(a > 0, r3 - r2 - 1, r2 - r1 - 1)", d3: "r3 - r1 - 1", d4: "r3 - r1 + 1" },
        ["r3 - r2 >= 2", "r2 - r1 >= 2", "r3 - r1 - 3 > 0"],
        T("Şekilde üçüncü dereceden bir P(x) polinom fonksiyonunun grafiği verilmiştir; grafik x eksenini yalnız {r1}, {r2} ve {r3} noktalarında kesmektedir. {r1} &lt; x &lt; {r3} aralığında P(x) &gt; 0 olan kaç tam sayı vardır?",
          "The figure shows the graph of a cubic polynomial function P(x); it crosses the x-axis only at {r1}, {r2} and {r3}. How many integers x with {r1} &lt; x &lt; {r3} have P(x) &gt; 0?",
          "Die Abbildung zeigt den Graphen einer Polynomfunktion dritten Grades P(x); er schneidet die x-Achse nur bei {r1}, {r2} und {r3}. Für wie viele ganze Zahlen x mit {r1} &lt; x &lt; {r3} ist P(x) &gt; 0?"),
        S(["Grafiğin x ekseninin üstünde kaldığı aralık okunur: {if:a > 0|{r1} &lt; x &lt; {r2}|{r2} &lt; x &lt; {r3}}.", "Bu aralıktaki tam sayılar sayılır: {x} tane."],
          ["Read where the graph lies above the x-axis: {if:a > 0|{r1} &lt; x &lt; {r2}|{r2} &lt; x &lt; {r3}}.", "Count the integers there: {x}."],
          ["Ablesen, wo der Graph über der x-Achse liegt: {if:a > 0|{r1} &lt; x &lt; {r2}|{r2} &lt; x &lt; {r3}}.", "Ganze Zahlen dort zählen: {x}."])),
      K({ ...GV, a: { values: [-2, -1, 1, 2] }, k: { values: [1, 2] }, c: "0 - a * r1 * r2 * r3", x: "c", d1: "0 - c", d2: "a * (k - r1) * (k - r2) * (k - r3)", d3: "r1 * r2 * r3", d4: "c + a" },
        ["k != r2", "d2 != c", "abs(r1 * r2 * r3) != abs(c)"],
        T("Şekilde grafiği verilen üçüncü dereceden P(x) polinomunun kökleri {r1}, {r2}, {r3} sayılarıdır ve P({k}) = {=a*(k-r1)*(k-r2)*(k-r3)} olarak veriliyor. Grafiğin y eksenini kestiği noktanın ordinatı kaçtır?",
          "The cubic P(x) whose graph is shown has roots {r1}, {r2}, {r3}, and P({k}) = {=a*(k-r1)*(k-r2)*(k-r3)}. What is the y-coordinate where the graph crosses the y-axis?",
          "Das abgebildete Polynom dritten Grades P(x) hat die Nullstellen {r1}, {r2}, {r3}, und es gilt P({k}) = {=a*(k-r1)*(k-r2)*(k-r3)}. Bei welchem y-Wert schneidet der Graph die y-Achse?"),
        S(["P(x) = a" + C("r1") + C("r2") + C("r3") + "; P({k}) = a · {=(k-r1)*(k-r2)*(k-r3)} = {=a*(k-r1)*(k-r2)*(k-r3)} ⇒ a = {a}.", "P(0) = {a} · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {x}."],
          ["P(x) = a" + C("r1") + C("r2") + C("r3") + "; P({k}) = a · {=(k-r1)*(k-r2)*(k-r3)} = {=a*(k-r1)*(k-r2)*(k-r3)} ⇒ a = {a}.", "P(0) = {a} · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {x}."],
          ["P(x) = a" + C("r1") + C("r2") + C("r3") + "; P({k}) = a · {=(k-r1)*(k-r2)*(k-r3)} = {=a*(k-r1)*(k-r2)*(k-r3)} ⇒ a = {a}.", "P(0) = {a} · ({=0-r1}) · ({=0-r2}) · ({=0-r3}) = {x}."])),
      K({ a: { values: [-2, -1, 1, 2] }, r1: { min: -4, max: -1 }, r2: { min: 1, max: 4 }, r3: "r2", k: { min: 2, max: 5 }, c: "a * r1 * r2", x: "a * (k - r1) * (k - r2)", d1: "a * (k + r1) * (k + r2)", d2: "(k - r1) * (k - r2)", d3: "c + k", d4: "0 - x" },
        ["k != r2", "x != 0"],
        T("Şekilde grafiği verilen ikinci dereceden P(x) polinomu x eksenini {r1} ve {r2} noktalarında, y eksenini {c} noktasında kesmektedir. P({k}) kaçtır?",
          "The quadratic P(x) whose graph is shown crosses the x-axis at {r1} and {r2} and the y-axis at {c}. What is P({k})?",
          "Das abgebildete quadratische Polynom P(x) schneidet die x-Achse bei {r1} und {r2}, die y-Achse bei {c}. Wie groß ist P({k})?"),
        S(["P(x) = a" + C("r1") + C("r2") + "; P(0) = {=r1*r2}a = {c} ⇒ a = {a}.", "P({k}) = {a} · {=k-r1} · {=k-r2} = {x}."],
          ["P(x) = a" + C("r1") + C("r2") + "; P(0) = {=r1*r2}a = {c} ⇒ a = {a}.", "P({k}) = {a} · {=k-r1} · {=k-r2} = {x}."],
          ["P(x) = a" + C("r1") + C("r2") + "; P(0) = {=r1*r2}a = {c} ⇒ a = {a}.", "P({k}) = {a} · {=k-r1} · {=k-r2} = {x}."])),
      K({ ...GV, x: "r1 + r2 + r3 + 6", d1: "r1 + r2 + r3 - 6", d2: "r1 + r2 + r3", d3: "r1 + r2 + r3 + 2", d4: "r1 + r2 + r3 + 3" },
        [],
        T("Şekilde grafiği verilen P(x) polinom fonksiyonu x eksenini yalnız {r1}, {r2} ve {r3} noktalarında kesmektedir. y = P(x − 2) fonksiyonunun grafiğinin x eksenini kestiği noktaların apsisleri toplamı kaçtır?",
          "The polynomial function P(x) whose graph is shown crosses the x-axis only at {r1}, {r2} and {r3}. What is the sum of the x-coordinates where the graph of y = P(x − 2) crosses the x-axis?",
          "Die abgebildete Polynomfunktion P(x) schneidet die x-Achse nur bei {r1}, {r2} und {r3}. Wie groß ist die Summe der x-Werte, an denen der Graph von y = P(x − 2) die x-Achse schneidet?"),
        S(["y = P(x − 2) grafiği, P'nin grafiğinin 2 birim sağa ötelenmişidir.", "Kökler {=r1+2}, {=r2+2}, {=r3+2}; toplam = {x}."],
          ["The graph of y = P(x − 2) is the graph of P shifted 2 units to the right.", "Roots {=r1+2}, {=r2+2}, {=r3+2}; sum = {x}."],
          ["Der Graph von y = P(x − 2) ist der Graph von P um 2 nach rechts verschoben.", "Nullstellen {=r1+2}, {=r2+2}, {=r3+2}; Summe = {x}."])),
    ],
  });
})();
