// MATEMATİK · 10. sınıf (Maarif: Nicelikler ve Değişimler): karekök fonksiyonu, rasyonel fonksiyon ve ikinci dereceden
// fonksiyonun grafiği (şekilli) (#246). Kalıplar TYT'de ve Maarif 10. sınıfta (_mufredat-matematik.js: 10) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-fonksiyon.js fonksiyonları noktasal hesaplayıp değerleri tarayarak yeniden çözer.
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
  const SG = (v) => `{if:${v} < 0|− {=0-(${v})}|+ {=${v}}}`;   // " + 5" ya da " − 5"

  // ---------- parabol grafiği: gizli noktalardan zincir, eksenler ----------
  const parabol = (f, v, o) => {
    const fn = (x) => v.a * (x - v.h) * (x - v.h) + v.k;
    const lo = Math.min(v.h - o.gen, 0) - 0.8, hi = Math.max(v.h + o.gen, 0) + 0.8, n = 40, N = {}, ken = [];
    for (let i = 0; i <= n; i++) { const x = lo + ((hi - lo) * i) / n; N["_p" + i] = [x, fn(x)]; if (i) ken.push(["_p" + (i - 1), "_p" + i]); }
    const ys = Object.values(N).map((p) => p[1]), sy = ((hi - lo) * 0.8) / Math.max(Math.max(...ys, 0) - Math.min(...ys, 0), 1);
    for (const k in N) N[k] = [N[k][0], N[k][1] * sy];
    const ek = {}, isaret = [], yazi = [];
    for (const [ad, x, y, et, dx, dy] of o.noktalar || []) { ek[ad] = [x, y * sy]; isaret.push(ad); if (et) yazi.push({ p: [x + (dx || 0), y * sy + (dy || 0)], et }); }
    if (o.dogru !== undefined) { ek._L1 = [lo, o.dogru * sy]; ek._L2 = [hi, o.dogru * sy]; ken.push({ s: ["_L1", "_L2"], kesik: true }); yazi.push({ p: [Math.abs(lo) > Math.abs(hi) ? lo + 0.7 : hi - 0.7, o.dogru * sy + 0.35], et: "y = " + f.n(o.dogru) }); }
    if (o.simetri) { const yy = Object.values(N).map((p) => p[1]); ek._S1 = [v.h, Math.min(...yy)]; ek._S2 = [v.h, Math.max(...yy)]; ken.push({ s: ["_S1", "_S2"], kesik: true }); }
    const ys2 = Object.values({ ...N, ...ek }).map((p) => p[1]);
    return f.geoSahne({ noktalar: { ...N, ...ek }, kenarlar: ken, eksen: { xmin: lo, xmax: hi, ymin: Math.min(...ys2) - 0.3, ymax: Math.max(...ys2) + 0.3 }, isaret, yazi, w: 320, h: 230 });
  };
  const SEKIL = {
    "mat-10-parabol-grafik": [
      (v, f) => parabol(f, v, { gen: Math.abs(v.r - v.h) + 1, noktalar: [["_T", v.h, v.k, "T(" + f.n(v.h) + ", " + f.n(v.k) + ")", 1.3, v.a > 0 ? -0.25 : 0.25], ["_R", v.r, 0, f.n(v.r), 0, v.a > 0 ? 0.4 : -0.4]] }),
      (v, f) => parabol(f, v, { gen: Math.abs(v.r - v.h) + 1, noktalar: [["_R1", v.r, 0, f.n(v.r), 0, v.a > 0 ? 0.4 : -0.4], ["_R2", 2 * v.h - v.r, 0, f.n(2 * v.h - v.r), 0, v.a > 0 ? 0.4 : -0.4], ["_C", 0, v.a * v.h * v.h + v.k, f.n(v.a * v.h * v.h + v.k), 0.6, 0]] }),
      (v, f) => parabol(f, v, { gen: Math.abs(v.h) + 1.5, simetri: true, noktalar: [["_T", v.h, v.k, "T(" + f.n(v.h) + ", " + f.n(v.k) + ")", 1.3, v.a > 0 ? -0.25 : 0.25], ["_C", 0, v.a * v.h * v.h + v.k, f.n(v.a * v.h * v.h + v.k), 0.6, 0]] }),
      (v, f) => parabol(f, v, { gen: Math.abs(v.r - v.h) + 1, noktalar: [["_R1", v.r, 0, f.n(v.r), 0, v.a > 0 ? 0.4 : -0.4], ["_R2", 2 * v.h - v.r, 0, f.n(2 * v.h - v.r), 0, v.a > 0 ? 0.4 : -0.4]] }),
      (v, f) => parabol(f, v, { gen: 3, noktalar: [["_T", v.h, v.k, "T(" + f.n(v.h) + ", " + f.n(v.k) + ")", 1.3, v.a > 0 ? -0.25 : 0.25]], dogru: v.m }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-fonksiyon", grade: 10, ...t }));

  // ---------- 1) Karekök fonksiyonu ----------
  add({
    id: "mat-10-karekok-fonksiyon", level: 2,
    ...K({ a: { values: [2, 3, 4] }, p: { min: -6, max: 6 }, b: "0 - a * p", c: { min: -5, max: 5 }, x: "p", d1: "0 - p", d2: "b", d3: "p + 1", d4: "c" },
      ["p != 0", "b != 0", "abs(c) != abs(p)", "c != p + 1"],
      T("f(x) = √({a}x " + SG("b") + ") " + SG("c") + " fonksiyonunun en geniş tanım kümesinin en küçük elemanı kaçtır?",
        "What is the smallest element of the largest domain of f(x) = √({a}x " + SG("b") + ") " + SG("c") + "?",
        "Welches ist das kleinste Element der größtmöglichen Definitionsmenge von f(x) = √({a}x " + SG("b") + ") " + SG("c") + "?"),
      S(["Kök içi negatif olamaz: {a}x " + SG("b") + " ≥ 0.", "x ≥ {=0-b} / {a} = {x}; en küçük eleman {x}."],
        ["The expression under the root cannot be negative: {a}x " + SG("b") + " ≥ 0.", "x ≥ {=0-b} / {a} = {x}; the smallest element is {x}."],
        ["Der Radikand darf nicht negativ sein: {a}x " + SG("b") + " ≥ 0.", "x ≥ {=0-b} / {a} = {x}; das kleinste Element ist {x}."])),
    // Kurgular: tanım kümesi, değer, görüntü kümesi, denklem, iki kökün ortak tanım kümesi
    scenarios: [
      {},
      K({ a: { values: [2, 3, 5] }, b: { min: -9, max: 9 }, c: { min: -6, max: 6 }, s: { min: 2, max: 7 }, k: "(s * s - b) / a", x: "s + c", d1: "s * s + c", d2: "s - c", d3: "s", d4: "s + c + 1" },
        ["(s * s - b) % a == 0", "b != 0", "c != 0"],
        T("f(x) = √({a}x " + SG("b") + ") " + SG("c") + " olduğuna göre f({k}) kaçtır?",
          "Given f(x) = √({a}x " + SG("b") + ") " + SG("c") + ", what is f({k})?",
          "Für f(x) = √({a}x " + SG("b") + ") " + SG("c") + ": Wie groß ist f({k})?"),
        S(["{a} · {k} " + SG("b") + " = {=s*s}.", "f({k}) = √{=s*s} " + SG("c") + " = {s} " + SG("c") + " = {x}."],
          ["{a} · {k} " + SG("b") + " = {=s*s}.", "f({k}) = √{=s*s} " + SG("c") + " = {s} " + SG("c") + " = {x}."],
          ["{a} · {k} " + SG("b") + " = {=s*s}.", "f({k}) = √{=s*s} " + SG("c") + " = {s} " + SG("c") + " = {x}."])),
      K({ a: { values: [1, 2, 3] }, b: { min: -9, max: 9 }, c: { min: -8, max: 8 }, x: "c", d1: "0 - c", d2: "c + 1", d3: "b + c", d4: "c - 1" },
        ["b != 0", "c != 0", "b + c != 0"],
        T("f(x) = √({if:a == 1||{a}}x " + SG("b") + ") " + SG("c") + " fonksiyonunun görüntü kümesinin en küçük elemanı kaçtır?",
          "What is the smallest element of the range of f(x) = √({if:a == 1||{a}}x " + SG("b") + ") " + SG("c") + "?",
          "Welches ist das kleinste Element der Wertemenge von f(x) = √({if:a == 1||{a}}x " + SG("b") + ") " + SG("c") + "?"),
        S(["Karekök en az 0 olabilir; bu değer tanım kümesinin sol ucunda alınır.", "En küçük değer 0 " + SG("c") + " = {x}."],
          ["A square root is at least 0, reached at the left end of the domain.", "The smallest value is 0 " + SG("c") + " = {x}."],
          ["Eine Wurzel ist mindestens 0, am linken Rand der Definitionsmenge.", "Kleinster Wert: 0 " + SG("c") + " = {x}."])),
      K({ a: { values: [2, 3, 4] }, b: { min: -9, max: 9 }, c: { min: -4, max: 4 }, s: { min: 2, max: 6 }, m: "s + c", x: "(s * s - b) / a", d1: "(s * s + b) / a", d2: "(m * m - b) / a", d3: "s * s", d4: "x + 1" },
        ["(s * s - b) % a == 0", "b != 0", "c != 0", "(m * m - b) / a != x"],
        T("f(x) = √({a}x " + SG("b") + ") " + SG("c") + " olmak üzere f(x) = {m} denklemini sağlayan x değeri kaçtır?",
          "For f(x) = √({a}x " + SG("b") + ") " + SG("c") + ", which x satisfies f(x) = {m}?",
          "Für f(x) = √({a}x " + SG("b") + ") " + SG("c") + ": Welches x erfüllt f(x) = {m}?"),
        S(["√({a}x " + SG("b") + ") = {m} " + SG("0-c") + " = {s}.", "Kare alınır: {a}x " + SG("b") + " = {=s*s} ⇒ x = {x}."],
          ["√({a}x " + SG("b") + ") = {m} " + SG("0-c") + " = {s}.", "Square both sides: {a}x " + SG("b") + " = {=s*s} ⇒ x = {x}."],
          ["√({a}x " + SG("b") + ") = {m} " + SG("0-c") + " = {s}.", "Quadrieren: {a}x " + SG("b") + " = {=s*s} ⇒ x = {x}."])),
      K({ q: { min: -6, max: 3 }, d: { min: 4, max: 12 }, p: "q + d", x: "d + 1", d1: "d", d2: "d - 1", d3: "p + q", d4: "d + 2" },
        ["p + q != d + 1", "p + q != d", "p + q != d - 1", "p + q != d + 2"],
        T("f(x) = √({p} − x) + √(x " + SG("0-q") + ") fonksiyonunun en geniş tanım kümesinde kaç tam sayı vardır?",
          "How many integers are in the largest domain of f(x) = √({p} − x) + √(x " + SG("0-q") + ")?",
          "Wie viele ganze Zahlen enthält die größtmögliche Definitionsmenge von f(x) = √({p} − x) + √(x " + SG("0-q") + ")?"),
        S(["İki kök içi de negatif olmamalı: x ≤ {p} ve x ≥ {q}.", "Tanım kümesi [{q}, {p}]; tam sayılar {q}, …, {p}: {x} tane."],
          ["Both expressions under the roots must be non-negative: x ≤ {p} and x ≥ {q}.", "Domain [{q}, {p}]; integers {q}, …, {p}: {x} of them."],
          ["Beide Radikanden dürfen nicht negativ sein: x ≤ {p} und x ≥ {q}.", "Definitionsmenge [{q}, {p}]; ganze Zahlen {q}, …, {p}: {x} Stück."])),
    ],
  });

  // ---------- 2) Rasyonel fonksiyon ----------
  add({
    id: "mat-10-rasyonel-fonksiyon", level: 2,
    ...K({ a: { min: 2, max: 6 }, b: { min: -9, max: 9 }, c: { min: -7, max: 7 }, x: "c", d1: "0 - c", d2: "0 - b / a", d3: "a", d4: "c + 1" },
      ["c != 0", "b != 0", "a * c + b != 0"],
      T("f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + ") fonksiyonu x'in hangi değeri için tanımsızdır?",
        "For which value of x is f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + ") not defined?",
        "Für welchen Wert von x ist f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + ") nicht definiert?"),
      S(["Payda sıfır olamaz: x " + SG("0-c") + " = 0.", "x = {x} için fonksiyon tanımsızdır."],
        ["The denominator cannot be zero: x " + SG("0-c") + " = 0.", "The function is not defined for x = {x}."],
        ["Der Nenner darf nicht null sein: x " + SG("0-c") + " = 0.", "Für x = {x} ist die Funktion nicht definiert."])),
    // Kurgular: tanımsız nokta, değer, denklem, büyük x davranışı, ters fonksiyon değeri
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: -9, max: 9 }, c: { min: -5, max: 5 }, k: { min: -6, max: 9 }, x: "(a * k + b) / (k - c)", d1: "(a * k - b) / (k - c)", d2: "(a * k + b) / (k + c)", d3: "a * k + b", d4: "x + a" },
        ["k != c", "k + c != 0", "b != 0", "(a * k + b) % (k - c) == 0", "(a * k - b) % (k - c) == 0", "(a * k + b) % (k + c) == 0", "abs(k - c) != 1"],
        T("f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + ") olduğuna göre f({k}) kaçtır?",
          "Given f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + "), what is f({k})?",
          "Für f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + "): Wie groß ist f({k})?"),
        S(["Pay: {a} · ({k}) " + SG("b") + " = {=a*k+b}; payda: {k} " + SG("0-c") + " = {=k-c}.", "f({k}) = {=a*k+b} / {=k-c} = {x}."],
          ["Numerator: {a} · ({k}) " + SG("b") + " = {=a*k+b}; denominator: {k} " + SG("0-c") + " = {=k-c}.", "f({k}) = {=a*k+b} / {=k-c} = {x}."],
          ["Zähler: {a} · ({k}) " + SG("b") + " = {=a*k+b}; Nenner: {k} " + SG("0-c") + " = {=k-c}.", "f({k}) = {=a*k+b} / {=k-c} = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: -8, max: 8 }, c: { min: -5, max: 5 }, m: { min: 2, max: 9 }, x: "(m * c + b) / (m - a)", d1: "(m * c - b) / (m - a)", d2: "(m * c + b) / (m + a)", d3: "m * c + b", d4: "x + 1" },
        ["m != a", "b != 0", "x != c", "x == round(x)", "d1 == round(d1)", "d2 == round(d2)", "abs(m - a) != 1"],
        T("f(x) = ({if:a == 1||{a}}x " + SG("b") + ") / (x " + SG("0-c") + ") fonksiyonu için f(x) = {m} denklemini sağlayan x değeri kaçtır?",
          "For f(x) = ({if:a == 1||{a}}x " + SG("b") + ") / (x " + SG("0-c") + "), which x satisfies f(x) = {m}?",
          "Für f(x) = ({if:a == 1||{a}}x " + SG("b") + ") / (x " + SG("0-c") + "): Welches x erfüllt f(x) = {m}?"),
        S(["x ≠ {c} için: {if:a == 1||{a}}x " + SG("b") + " = {m}(x " + SG("0-c") + ").", "{=m-a}x = {=m*c+b} ⇒ x = {x}."],
          ["For x ≠ {c}: {if:a == 1||{a}}x " + SG("b") + " = {m}(x " + SG("0-c") + ").", "{=m-a}x = {=m*c+b} ⇒ x = {x}."],
          ["Für x ≠ {c}: {if:a == 1||{a}}x " + SG("b") + " = {m}(x " + SG("0-c") + ").", "{=m-a}x = {=m*c+b} ⇒ x = {x}."])),
      K({ a: { min: 2, max: 9 }, b: { min: -9, max: 9 }, c: { min: -6, max: 6 }, x: "a", d1: "0 - b / c", d2: "b", d3: "a + 1", d4: "0" },
        ["b != 0", "c != 0", "a * c + b != 0", "b % c == 0"],
        T("f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + ") fonksiyonunda x çok büyük pozitif değerler aldıkça f(x) hangi sayıya yaklaşır?",
          "As x takes very large positive values, which number does f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + ") approach?",
          "Welcher Zahl nähert sich f(x) = ({a}x " + SG("b") + ") / (x " + SG("0-c") + "), wenn x sehr große positive Werte annimmt?"),
        S(["Pay ve payda x'e bölünür: ({a} " + SG("b") + "/x) / (1 " + SG("0-c") + "/x).", "x büyüdükçe {b}/x ve {c}/x sıfıra yaklaşır; f(x) → {a}/1 = {x}."],
          ["Divide numerator and denominator by x: ({a} " + SG("b") + "/x) / (1 " + SG("0-c") + "/x).", "As x grows, {b}/x and {c}/x approach 0; f(x) → {a}/1 = {x}."],
          ["Zähler und Nenner durch x teilen: ({a} " + SG("b") + "/x) / (1 " + SG("0-c") + "/x).", "Mit wachsendem x gehen {b}/x und {c}/x gegen 0; f(x) → {a}/1 = {x}."])),
      K({ a: { min: 2, max: 5 }, b: { min: 1, max: 9 }, c: { min: 1, max: 6 }, m: { min: -6, max: 8 }, x: "(m * c + b) / (m - a)", d1: "(a * m + b) / (m - c)", d2: "(m * c - b) / (m - a)", d3: "m - a", d4: "x + 1" },
        ["m != a", "m != c", "x == round(x)", "d1 == round(d1)", "d2 == round(d2)", "x != c", "abs(m - a) != 1"],
        T("f(x) = ({a}x + {b}) / (x − {c}) fonksiyonunun tersi f⁻¹ olduğuna göre f⁻¹({m}) kaçtır?",
          "f⁻¹ is the inverse of f(x) = ({a}x + {b}) / (x − {c}). What is f⁻¹({m})?",
          "f⁻¹ ist die Umkehrfunktion von f(x) = ({a}x + {b}) / (x − {c}). Wie groß ist f⁻¹({m})?"),
        S(["f⁻¹({m}) = t ise f(t) = {m}: ({a}t + {b}) / (t − {c}) = {m}.", "{a}t + {b} = {m}t − {=m*c} ⇒ {=m-a}t = {=m*c+b} ⇒ t = {x}."],
          ["If f⁻¹({m}) = t, then f(t) = {m}: ({a}t + {b}) / (t − {c}) = {m}.", "{a}t + {b} = {m}t − {=m*c} ⇒ {=m-a}t = {=m*c+b} ⇒ t = {x}."],
          ["Ist f⁻¹({m}) = t, dann gilt f(t) = {m}: ({a}t + {b}) / (t − {c}) = {m}.", "{a}t + {b} = {m}t − {=m*c} ⇒ {=m-a}t = {=m*c+b} ⇒ t = {x}."])),
    ],
  });

  // ---------- 3) İkinci dereceden fonksiyonun grafiği (şekilli) ----------
  add({
    id: "mat-10-parabol-grafik", level: 2,
    ...K({ a: { values: [-2, -1, 1, 2] }, h: { min: -3, max: 4 }, e: { min: 1, max: 4 }, r: "h + e", k: "0 - a * e * e", x: "h - e", d1: "h + 2 * e", d2: "0 - r", d3: "h", d4: "2 * h + e" },
      ["h != 0", "h - e != 0"],
      T("Şekilde tepe noktası T({h}, {k}) olan bir parabolün grafiği verilmiştir. Parabol x eksenini {r} apsisli noktada kestiğine göre x eksenini kestiği diğer noktanın apsisi kaçtır?",
        "The figure shows a parabola with vertex T({h}, {k}). It crosses the x-axis at x = {r}. At what other x-value does it cross the x-axis?",
        "Die Abbildung zeigt eine Parabel mit dem Scheitel T({h}, {k}). Sie schneidet die x-Achse bei x = {r}. Bei welchem anderen x-Wert schneidet sie die x-Achse?"),
      S(["Parabol, tepe noktasından geçen x = {h} doğrusuna göre simetriktir.", "Kökler bu doğruya eşit uzaklıktadır: {h} − ({r} − {h}) = {x}."],
        ["A parabola is symmetric about the line x = {h} through its vertex.", "The roots are equally far from this line: {h} − ({r} − {h}) = {x}."],
        ["Eine Parabel ist symmetrisch zur Geraden x = {h} durch ihren Scheitel.", "Die Nullstellen liegen gleich weit davon: {h} − ({r} − {h}) = {x}."])),
    // Kurgular: simetriden kök, köklerden başkatsayı, tepe ve y kesişiminden başkatsayı, negatif bölgede tam sayılar, f(x) = m çözüm sayısı
    scenarios: [
      {},
      K({ a: { values: [-2, -1, 1, 2] }, h: { min: -2, max: 3 }, e: { min: 1, max: 4 }, r: "h + e", k: "0 - a * e * e", c: "a * h * h + k", x: "a", d1: "0 - a", d2: "c", d3: "2 * a", d4: "a * e" },
        ["h != 0", "c != 0", "abs(c) != abs(a)", "abs(c) != 2 * abs(a)", "abs(a * e) != abs(a)"],
        T("Şekilde grafiği verilen ikinci dereceden f fonksiyonu x eksenini {=2*h-r} ve {r} noktalarında, y eksenini {c} noktasında kesmektedir. f(x)'in başkatsayısı kaçtır?",
          "The quadratic function f whose graph is shown crosses the x-axis at {=2*h-r} and {r} and the y-axis at {c}. What is the leading coefficient of f(x)?",
          "Die abgebildete quadratische Funktion f schneidet die x-Achse bei {=2*h-r} und {r}, die y-Achse bei {c}. Wie groß ist der Leitkoeffizient von f(x)?"),
        S(["f(x) = a(x − ({=2*h-r}))(x − {r}).", "f(0) = a · {=(2*h-r)*r} = {c} ⇒ a = {x}."],
          ["f(x) = a(x − ({=2*h-r}))(x − {r}).", "f(0) = a · {=(2*h-r)*r} = {c} ⇒ a = {x}."],
          ["f(x) = a(x − ({=2*h-r}))(x − {r}).", "f(0) = a · {=(2*h-r)*r} = {c} ⇒ a = {x}."])),
      K({ a: { values: [-3, -2, -1, 1, 2, 3] }, h: { min: -3, max: 3 }, k: { min: -6, max: 6 }, c: "a * h * h + k", x: "a", d1: "0 - a", d2: "c - k", d3: "k", d4: "2 * a" },
        ["h != 0", "k != 0", "c != 0", "abs(c - k) != abs(a)", "abs(c - k) != 2 * abs(a)", "abs(k) != abs(a)", "abs(k) != 2 * abs(a)"],
        T("Şekilde tepe noktası T({h}, {k}) olan parabolün grafiği verilmiştir; parabol y eksenini {c} noktasında kesmektedir. Parabolün denklemindeki x²'nin katsayısı kaçtır?",
          "The figure shows a parabola with vertex T({h}, {k}); it crosses the y-axis at {c}. What is the coefficient of x² in its equation?",
          "Die Abbildung zeigt eine Parabel mit Scheitel T({h}, {k}); sie schneidet die y-Achse bei {c}. Wie groß ist der Koeffizient von x² in ihrer Gleichung?"),
        S(["Tepe noktası biçimi: y = a(x − ({h}))² + ({k}).", "x = 0: a · {=h*h} + ({k}) = {c} ⇒ a = {x}."],
          ["Vertex form: y = a(x − ({h}))² + ({k}).", "x = 0: a · {=h*h} + ({k}) = {c} ⇒ a = {x}."],
          ["Scheitelform: y = a(x − ({h}))² + ({k}).", "x = 0: a · {=h*h} + ({k}) = {c} ⇒ a = {x}."])),
      K({ a: { values: [-2, -1, 1, 2] }, h: { min: -2, max: 3 }, e: { min: 2, max: 5 }, r: "h + e", k: "0 - a * e * e", x: "2 * e - 1", d1: "2 * e + 1", d2: "2 * e", d3: "e - 1", d4: "e" },
        [],
        T("Şekilde x eksenini {=2*h-r} ve {r} noktalarında kesen bir f parabolünün grafiği verilmiştir. f(x) {if:a > 0|&lt;|&gt;} 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
          "The figure shows a parabola f crossing the x-axis at {=2*h-r} and {r}. How many integers satisfy f(x) {if:a > 0|&lt;|&gt;} 0?",
          "Die Abbildung zeigt eine Parabel f, die die x-Achse bei {=2*h-r} und {r} schneidet. Wie viele ganze Zahlen erfüllen f(x) {if:a > 0|&lt;|&gt;} 0?"),
        S(["Grafik iki kök arasında x ekseninin {if:a > 0|altında|üstünde} kalır.", "{=2*h-r} &lt; x &lt; {r}: tam sayılar {=2*h-r+1}, …, {=r-1}, toplam {x} tane."],
          ["Between the roots the graph is {if:a > 0|below|above} the x-axis.", "{=2*h-r} &lt; x &lt; {r}: integers {=2*h-r+1}, …, {=r-1}, {x} in all."],
          ["Zwischen den Nullstellen liegt der Graph {if:a > 0|unter|über} der x-Achse.", "{=2*h-r} &lt; x &lt; {r}: ganze Zahlen {=2*h-r+1}, …, {=r-1}, insgesamt {x}."])),
      K({ a: { values: [-1, 1] }, h: { min: -3, max: 3 }, k: { min: -5, max: 5 }, t: { values: [-1, 0, 1] }, m: "k + a * t * 2", x: "if(t == 0, 1, if(t > 0, 2, 0))", d1: "if(t == 0, 2, 1)", d2: "if(t > 0, 0, 2)", d3: "3", d4: "4" },
        ["h != 0", "m != 0"],
        T("Şekilde tepe noktası T({h}, {k}) olan parabol ile y = {m} doğrusu verilmiştir. f(x) = {m} denkleminin kaç gerçek kökü vardır?",
          "The figure shows a parabola with vertex T({h}, {k}) and the line y = {m}. How many real roots does f(x) = {m} have?",
          "Die Abbildung zeigt eine Parabel mit Scheitel T({h}, {k}) und die Gerade y = {m}. Wie viele reelle Lösungen hat f(x) = {m}?"),
        S(["Köklerin sayısı, doğrunun parabolü kaç noktada kestiğidir.", "Parabolün kolları {if:a > 0|yukarı|aşağı} bakar ve tepe değeri {k}; y = {m} doğrusu {if:t == 0|tepe noktasından geçer: 1 kök.|{if:t > 0|parabolü iki noktada keser: 2 kök.|parabolü kesmez: kök yok.}}"],
          ["The number of roots is the number of points where the line meets the parabola.", "The parabola opens {if:a > 0|upwards|downwards} with vertex value {k}; the line y = {m} {if:t == 0|passes through the vertex: 1 root.|{if:t > 0|cuts the parabola twice: 2 roots.|misses the parabola: no root.}}"],
          ["Die Anzahl der Lösungen ist die Zahl der Schnittpunkte von Gerade und Parabel.", "Die Parabel ist nach {if:a > 0|oben|unten} geöffnet, Scheitelwert {k}; die Gerade y = {m} {if:t == 0|geht durch den Scheitel: 1 Lösung.|{if:t > 0|schneidet zweimal: 2 Lösungen.|trifft die Parabel nicht: keine Lösung.}}"]),
        { celdiriciIsaret: false }),
    ],
  });
})();
