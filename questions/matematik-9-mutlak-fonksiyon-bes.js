// MATEMATİK · 9. sınıf (#306): mutlak değer ve fonksiyon yargıları.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-mutlak-fonksiyon-bes.js sık aralıklı tarama ve sayma ile yeniden hesaplar.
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
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const br = (f, x, u) => f.n(x) + " " + u;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const kurgulu = (o, k, figs) => add({ ...o, ...k[0], scenarios: [{}, ...k.slice(1)] }, figs);
  // sayı doğrusu: [lo, hi] aralığı 20..300 px; noktalar [değer, yazı, üstte mi]
  const dogru = (f, s, y, lo, hi, noktalar) => {
    const X = (t) => 24 + ((t - lo) / (hi - lo)) * 272;
    s.add(f.arrow(10, y, 312, y, "ln", 7));
    (noktalar || []).forEach(([t, et, alt]) => s.add(f.circle(X(t), y, 4, "dot"), yaz(f, X(t), alt ? y + 18 : y - 16, et)));
    return X;
  };
  // grafik ekseni: veri -> piksel
  const eksen = (o) => ({ X: (t) => o.x + (t / o.xmax) * o.w, Y: (v) => o.y + o.h - ((v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0))) * o.h });
  const num = (points, unit, answer, text, solution) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), model: undefined, rubric: undefined });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const tablo = (f, rows, w, W) => { const s = f.svg(320, 16 + rows.length * 28); s.add(f.table((320 - w.reduce((a, b) => a + b, 0)) / 2, 8, w, 28, rows)); return s; };



  const eksi = (t) => (t < 0 ? "−" + -t : String(t));
  const izgara = (f, o) => { const s = f.svg(320, o.y + o.h + 34); s.add(f.graph({ ...o, fy: eksi })); return s; };

  // ---------- 8) Mutlak değer yargıları ----------
  const MY = [
    // k1: sayı doğrusunda uzaklık
    { vars: { ...FL, a: { min: 2, max: 9 }, b: { min: 2, max: 7 }, S: "if(s1 == 1, 2 * a, 2 * a + 1)", N: "if(s2 == 1, 2 * b + 1, 2 * b)", u: "a + b" }, where: ["a != b"],
      text: yg("Sayı doğrusunda A noktası {a} sayısına karşılık gelmektedir (şekil). x bir gerçek sayıdır.", "Point A on the number line is at {a} (figure). x is a real number.", "Der Punkt A auf der Zahlengeraden liegt bei {a} (Abbildung). x ist eine reelle Zahl."),
      statements: Y3(T("A noktasına uzaklığı {b} birim olan iki sayının toplamı {S} olur.", "The two numbers at distance {b} from A add up to {S}.", "Die zwei Zahlen im Abstand {b} von A haben die Summe {S}."), "s1 == 1",
        T("|x − {a}| ≤ {b} koşulunu sağlayan {N} tam sayı vardır.", "Exactly {N} integers satisfy |x − {a}| ≤ {b}.", "Genau {N} ganze Zahlen erfüllen |x − {a}| ≤ {b}."), "s2 == 1",
        T("x = {u} sayısı |x − {a}| &lt; {b} eşitsizliğini {if:s3 == 1|sağlamaz|sağlar}.", "x = {u} {if:s3 == 1|does not satisfy|satisfies} |x − {a}| &lt; {b}.", "x = {u} erfüllt |x − {a}| &lt; {b} {if:s3 == 1|nicht|}."), "s3 == 1"),
      steps: T(["Uzaklığı {b} olan sayılar {=a-b} ve {u}; toplamları {=2*a}.", "|x − {a}| ≤ {b} ise {=a-b} ≤ x ≤ {u}: {=2*b+1} tam sayı.", "|{u} − {a}| = {b} olduğu için kesin eşitsizlik sağlanmaz."], ["Numbers at distance {b}: {=a-b} and {u}; sum {=2*a}.", "{=a-b} ≤ x ≤ {u}: {=2*b+1} integers.", "|{u} − {a}| = {b}, so the strict inequality fails."], ["Abstand {b}: {=a-b} und {u}; Summe {=2*a}.", "{=a-b} ≤ x ≤ {u}: {=2*b+1} ganze Zahlen.", "|{u} − {a}| = {b}, also gilt die strenge Ungleichung nicht."]) },
    // k2: tolerans
    { vars: { ...FL, G: { min: 40, max: 80 }, t: { min: 2, max: 5 }, d1: { min: -8, max: 8 }, d2: { min: -8, max: 8 }, d3: { min: -8, max: 8 }, d4: { min: -8, max: 8 }, d5: { min: -8, max: 8 },
        kab: "if(abs(d1) <= t, 1, 0) + if(abs(d2) <= t, 1, 0) + if(abs(d3) <= t, 1, 0) + if(abs(d4) <= t, 1, 0) + if(abs(d5) <= t, 1, 0)", N: "if(s1 == 1, kab, kab + 1)", mn: "if(s2 == 1, G - t, G - t - 1)", w: "if(s3 == 1, 2 * t, t)" },
      where: ["kab >= 1", "kab <= 4"],
      text: yg("Bir atölyede boyu x mm olan bir pim |x − {G}| ≤ {t} koşulunu sağlıyorsa kabul ediliyor. Ölçülen beş pimin boyları tabloda verilmiştir (şekil).", "A workshop accepts a pin of length x mm if |x − {G}| ≤ {t}. The table lists the measured lengths of five pins (figure).", "Eine Werkstatt nimmt einen Stift der Länge x mm an, wenn |x − {G}| ≤ {t}. Die Tabelle zeigt fünf gemessene Längen (Abbildung)."),
      statements: Y3(T("Kabul edilen pim sayısı {N} olur.", "{N} pins are accepted.", "{N} Stifte werden angenommen."), "s1 == 1",
        T("Kabul edilen en kısa boy {mn} mm'dir (boy tam sayı mm olarak ölçülüyor).", "The shortest accepted whole-mm length is {mn} mm.", "Die kürzeste angenommene Länge in ganzen mm ist {mn} mm."), "s2 == 1",
        T("Kabul aralığının en uzun ve en kısa boyu arasındaki fark {w} mm'dir.", "The longest and shortest accepted lengths differ by {w} mm.", "Längste und kürzeste angenommene Länge unterscheiden sich um {w} mm."), "s3 == 1"),
      steps: T(["Kabul aralığı {=G-t} ≤ x ≤ {=G+t}.", "Tabloda bu aralıkta {kab} pim vardır.", "Uçlar farkı {=G+t} − {=G-t} = {=2*t} mm."], ["Accepted range {=G-t} ≤ x ≤ {=G+t}.", "{kab} pins of the table lie in it.", "The ends differ by {=2*t} mm."], ["Bereich {=G-t} ≤ x ≤ {=G+t}.", "{kab} Stifte liegen darin.", "Die Enden unterscheiden sich um {=2*t} mm."]) },
    // k3: V grafiği
    { vars: { ...FL, h: { min: 3, max: 6 }, k: { min: 1, max: 4 }, u: { min: 1, max: 3 }, c: "k + u + 1", M: "if(s1 == 1, k, h)", S: "if(s2 == 1, 2 * h, 2 * k)" }, where: ["h != k", "u < h", "c < h + k"],
      text: yg("Şekilde f(x) = |x − {h}| + {k} fonksiyonunun grafiği verilmiştir.", "The figure shows the graph of f(x) = |x − {h}| + {k}.", "Die Abbildung zeigt den Graphen von f(x) = |x − {h}| + {k}."),
      statements: Y3(T("f fonksiyonunun en küçük değeri {M} olur.", "The smallest value of f is {M}.", "Der kleinste Wert von f ist {M}."), "s1 == 1",
        T("f(x) = {c} denkleminin köklerinin toplamı {S} olur.", "The roots of f(x) = {c} add up to {S}.", "Die Summe der Lösungen von f(x) = {c} ist {S}."), "s2 == 1",
        T("f({=h-u}) {if:s3 == 1|= f({=h+u}) eşitliği|&lt; f({=h+u}) eşitsizliği} doğrudur.", "f({=h-u}) {if:s3 == 1|=|&lt;} f({=h+u}) is true.", "Es gilt f({=h-u}) {if:s3 == 1|=|&lt;} f({=h+u})."), "s3 == 1"),
      steps: T(["En küçük değer x = {h} için {k}.", "|x − {h}| = {=c-k} ise x = {=h-c+k} ya da {=h+c-k}; toplam {=2*h}.", "f, x = {h} doğrusuna göre simetriktir."], ["Minimum {k} at x = {h}.", "|x − {h}| = {=c-k}: x = {=h-c+k} or {=h+c-k}; sum {=2*h}.", "f is symmetric about x = {h}."], ["Minimum {k} bei x = {h}.", "|x − {h}| = {=c-k}: x = {=h-c+k} oder {=h+c-k}; Summe {=2*h}.", "f ist zu x = {h} symmetrisch."]) },
    // k4: kartta eşitsizlik
    { vars: { ...FL, m: { min: 1, max: 9 }, r: { min: 2, max: 8 }, c: "2 * m", d: "2 * r", N: "if(s2 == 1, 2 * r - 1, 2 * r + 1)", z: "if(s3 == 1, m + r - 1, m + r)", sol: "m - r", sag: "m + r" }, where: ["m != r"],
      text: yg("Kartta bir mutlak değerli eşitsizlik yazılıdır; x gerçek sayıdır.", "The card shows an inequality with an absolute value; x is real.", "Auf der Karte steht eine Betragsungleichung; x ist reell."),
      statements: Y3(T("Çözüm kümesi {if:s1 == 1|({sol}, {sag})|[{sol}, {sag}]} aralığıdır.", "The solution set is {if:s1 == 1|({sol}, {sag})|[{sol}, {sag}]}.", "Die Lösungsmenge ist {if:s1 == 1|({sol}, {sag})|[{sol}, {sag}]}."), "s1 == 1",
        T("Eşitsizliği sağlayan {N} tam sayı vardır.", "Exactly {N} integers satisfy it.", "Genau {N} ganze Zahlen erfüllen sie."), "s2 == 1",
        T("x = {z} sayısı eşitsizliği sağlar.", "x = {z} satisfies the inequality.", "x = {z} erfüllt die Ungleichung."), "s3 == 1"),
      steps: T(["−{d} &lt; 2x − {c} &lt; {d} ise {=c-d} &lt; 2x &lt; {=c+d}.", "{sol} &lt; x &lt; {sag}; uçlar dahil değildir.", "Tam sayılar {=m-r+1} ile {=m+r-1} arasıdır: {=2*r-1} tane."], ["−{d} &lt; 2x − {c} &lt; {d}, so {=c-d} &lt; 2x &lt; {=c+d}.", "{sol} &lt; x &lt; {sag}, ends excluded.", "Integers {=m-r+1} to {=m+r-1}: {=2*r-1}."], ["−{d} &lt; 2x − {c} &lt; {d}, also {=c-d} &lt; 2x &lt; {=c+d}.", "{sol} &lt; x &lt; {sag}, Enden ausgeschlossen.", "Ganze Zahlen {=m-r+1} bis {=m+r-1}: {=2*r-1}."]) },
    // k5: iki noktaya uzaklıkların toplamı
    { vars: { ...FL, a: { min: 1, max: 6 }, g: { min: 3, max: 8 }, j: { min: 1, max: 3 }, b: "a + g", M: "if(s1 == 1, g, a + b)", V: "g + 2 * j", ns: "if(s2 == 1, 2, 3)", ic: "if(s3 == 1, g + 1, g)" }, where: [],
      text: yg("Sayı doğrusunda A = {a} ve B = {b} noktaları verilmiştir (şekil). T(x) = |x − {a}| + |x − {b}| toplamı x noktasının A ile B noktalarına uzaklıkları toplamıdır.", "Points A = {a} and B = {b} are on the number line (figure). T(x) = |x − {a}| + |x − {b}| is the sum of the distances from x to A and B.", "A = {a} und B = {b} liegen auf der Zahlengeraden (Abbildung). T(x) = |x − {a}| + |x − {b}| ist die Summe der Abstände von x zu A und B."),
      statements: Y3(T("T(x) toplamının en küçük değeri {M} olur.", "The smallest value of T(x) is {M}.", "Der kleinste Wert von T(x) ist {M}."), "s1 == 1",
        T("T(x) = {V} eşitliğini sağlayan {ns} farklı x sayısı vardır.", "Exactly {ns} numbers x satisfy T(x) = {V}.", "Genau {ns} Zahlen x erfüllen T(x) = {V}."), "s2 == 1",
        T("T(x) toplamını en küçük yapan {ic} tam sayı vardır.", "Exactly {ic} integers give the smallest value of T(x).", "Genau {ic} ganze Zahlen liefern den kleinsten Wert von T(x)."), "s3 == 1"),
      steps: T(["x ∈ [{a}, {b}] iken T(x) = {g} en küçük değerdir.", "T(x) = {V} için x = {=a-j} ya da {=b+j}.", "[{a}, {b}] aralığında {=g+1} tam sayı vardır."], ["T(x) = {g}, the minimum, for x in [{a}, {b}].", "T(x) = {V} for x = {=a-j} or {=b+j}.", "[{a}, {b}] holds {=g+1} integers."], ["T(x) = {g} ist minimal für x ∈ [{a}, {b}].", "T(x) = {V} für x = {=a-j} oder {=b+j}.", "[{a}, {b}] enthält {=g+1} ganze Zahlen."]) },
  ];
  add({ id: "mat-9-mutlak-yargi-bes", topic: "mat-mutlak", level: 2, type: "statements", ...MY[0], scenarios: [{}, ...MY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 80), X = (t) => 160 + (t - v.a) * 22; s.add(f.arrow(8, 36, 314, 36, "ln", 7)); for (let i = -5; i <= 5; i++) s.add(f.line(X(v.a + i), 32, X(v.a + i), 40, "thin"), f.text(X(v.a + i), 56, eksi(v.a + i), { size: 11, cls: "mut" })); s.add(f.circle(X(v.a), 36, 5, "dot"), yaz(f, X(v.a), 18, "A", { cls: "b" })); return s; },
    (v, f) => tablo(f, [[L(f, "pim", "pin", "Stift"), "1", "2", "3", "4", "5"], [L(f, "boy (mm)", "length (mm)", "Länge (mm)"), v.G + v.d1, v.G + v.d2, v.G + v.d3, v.G + v.d4, v.G + v.d5]], [100, 42, 42, 42, 42, 42]),
    (v, f) => { const top = v.h + v.k, o = { x: 46, y: 30, w: 230, h: 150, xmax: 2 * v.h, ymax: top + 1, xticks: [v.h, 2 * v.h], yticks: [v.k, top], pts: [[0, top], [v.h, v.k], [2 * v.h, top]] }; return izgara(f, o); },
    (v, f) => { const s = f.svg(320, 80); s.add(f.rect(60, 14, 200, 52, "obj", 10), yaz(f, 160, 40, "|2x − " + v.c + "| < " + v.d, { size: 18, cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 84), lo = v.a - 4, hi = v.b + 4, X = (t) => 20 + ((t - lo) / (hi - lo)) * 280; s.add(f.arrow(8, 36, 314, 36, "ln", 7), f.circle(X(v.a), 36, 5, "dot"), f.circle(X(v.b), 36, 5, "dot"), yaz(f, X(v.a), 56, "A = " + v.a), yaz(f, X(v.b), 56, "B = " + v.b)); return s; },
  ]);

  // ---------- 9) Fonksiyon yargıları ----------
  const say = (n, k) => "min(1, " + Array.from({ length: n }, (_, i) => `if(f${i + 1} == ${k}, 1, 0)`).join(" + ") + ")";
  const FY = [
    // k1: eşleme şeması
    { vars: { ...FL, f1: { min: 1, max: 5 }, f2: { min: 1, max: 5 }, f3: { min: 1, max: 5 }, f4: { min: 1, max: 5 }, g: [1, 2, 3, 4, 5].map((k) => say(4, k)).join(" + "), W: "if(s1 == 1, g, if(g < 4, g + 1, g - 1))", inj: "if(g == 4, 1, 0)", q: "if(s2 == 1, inj, 1 - inj)", V: "if(s3 == 1, f1 + f3, f1 + f3 + 1)" }, where: [],
      text: yg("Şekildeki eşleme şeması A kümesinden (1, 2, 3, 4) B kümesine (1, 2, 3, 4, 5) tanımlı f fonksiyonunu göstermektedir.", "The arrow diagram shows a function f from the set A (1, 2, 3, 4) to the set B (1, 2, 3, 4, 5).", "Das Pfeildiagramm zeigt eine Funktion f von A (1, 2, 3, 4) nach B (1, 2, 3, 4, 5)."),
      statements: Y3(T("f fonksiyonunun görüntü kümesi {W} elemanlıdır.", "The range of f has {W} elements.", "Die Bildmenge von f hat {W} Elemente."), "s1 == 1",
        T("f fonksiyonu {if:q == 1|bire birdir|bire bir değildir}.", "f {if:q == 1|is|is not} one-to-one.", "f ist {if:q == 1||nicht }injektiv."), "s2 == 1",
        T("f(1) + f(3) = {V} eşitliği doğrudur.", "f(1) + f(3) = {V} holds.", "Es gilt f(1) + f(3) = {V}."), "s3 == 1"),
      steps: T(["Oklardan f(1) = {f1}, f(2) = {f2}, f(3) = {f3}, f(4) = {f4}.", "Farklı görüntü sayısı {g}; bire bir olması için 4 olmalıdır.", "f(1) + f(3) = {=f1+f3}."], ["f(1) = {f1}, f(2) = {f2}, f(3) = {f3}, f(4) = {f4}.", "{g} different images; one-to-one needs 4.", "f(1) + f(3) = {=f1+f3}."], ["f(1) = {f1}, f(2) = {f2}, f(3) = {f3}, f(4) = {f4}.", "{g} verschiedene Bilder; injektiv braucht 4.", "f(1) + f(3) = {=f1+f3}."]) },
    // k2: doğrusal grafik
    { vars: { ...FL, m: { min: 1, max: 3 }, z: { min: 1, max: 4 }, e: { min: 2, max: 3 }, t: "z + e", n: "m * z", M: "if(s1 == 1, m, m + 1)", u: "t + 2", Fu: "if(s2 == 1, m * (u - z), m * (u - z) + 1)", Z: "if(s3 == 1, z, z + 1)" }, where: ["m * e != n"],
      text: yg("Şekilde doğrusal f fonksiyonunun grafiği ve üzerindeki iki nokta verilmiştir.", "The figure shows the graph of a linear function f and two points on it.", "Die Abbildung zeigt den Graphen einer linearen Funktion f mit zwei Punkten."),
      statements: Y3(T("Doğrunun eğimi {M} olur.", "The slope of the line is {M}.", "Die Steigung der Geraden ist {M}."), "s1 == 1",
        T("f({u}) = {Fu} eşitliği doğrudur.", "f({u}) = {Fu} holds.", "Es gilt f({u}) = {Fu}."), "s2 == 1",
        T("f(x) = 0 denkleminin kökü {Z} olur.", "The root of f(x) = 0 is {Z}.", "Die Nullstelle von f ist {Z}."), "s3 == 1"),
      steps: T(["(0, −{n}) ve ({t}, {=m*e}) noktalarından eğim ({=m*e} + {n}) : {t} = {m}.", "f(x) = {if:m == 1|x|{m}x} − {n}, f({u}) = {=m*u-n}.", "f(x) = 0 için x = {z}."], ["From (0, −{n}) and ({t}, {=m*e}): slope {m}.", "f(x) = {if:m == 1|x|{m}x} − {n}, f({u}) = {=m*u-n}.", "f(x) = 0 at x = {z}."], ["Aus (0, −{n}) und ({t}, {=m*e}): Steigung {m}.", "f(x) = {if:m == 1|x|{m}x} − {n}, f({u}) = {=m*u-n}.", "Nullstelle x = {z}."]) },
    // k3: parçalı grafik
    { vars: { ...FL, y0: { min: 1, max: 6 }, y1: { min: 1, max: 6 }, y2: { min: 1, max: 6 }, y3: { min: 1, max: 6 }, c: { min: 2, max: 5 }, mx: "max(y0, y1, y2, y3)", n: "if((y0 - c) * (y1 - c) < 0, 1, 0) + if((y1 - c) * (y2 - c) < 0, 1, 0) + if((y2 - c) * (y3 - c) < 0, 1, 0)", M: "if(s1 == 1, mx, mx + 1)", N: "if(s2 == 1, n, n + 1)", up: "if(y2 > y1, 1, 0)", q: "if(s3 == 1, up, 1 - up)" },
      where: ["y0 != y1", "y1 != y2", "y2 != y3", "y0 != c", "y1 != c", "y2 != c", "y3 != c", "n >= 1"],
      text: yg("Şekilde [0, 6] aralığında tanımlı, doğru parçalarından oluşan f fonksiyonunun grafiği verilmiştir.", "The figure shows a function f on [0, 6] made of line segments.", "Die Abbildung zeigt eine aus Strecken bestehende Funktion f auf [0, 6]."),
      statements: Y3(T("f fonksiyonunun en büyük değeri {M} olur.", "The largest value of f is {M}.", "Der größte Wert von f ist {M}."), "s1 == 1",
        T("f(x) = {c} denkleminin {N} farklı kökü vardır.", "f(x) = {c} has {N} different solutions.", "f(x) = {c} hat {N} verschiedene Lösungen."), "s2 == 1",
        T("f fonksiyonu [2, 4] aralığında {if:q == 1|artandır|azalandır}.", "f is {if:q == 1|increasing|decreasing} on [2, 4].", "f ist auf [2, 4] {if:q == 1|steigend|fallend}."), "s3 == 1"),
      steps: T(["Köşe değerleri {y0}, {y1}, {y2}, {y3}; en büyüğü {mx}.", "y = {c} doğrusu {n} parçayı keser.", "[2, 4] üzerinde değer {y1} → {y2} olur."], ["Corner values {y0}, {y1}, {y2}, {y3}; maximum {mx}.", "The line y = {c} crosses {n} segments.", "On [2, 4] the value goes {y1} → {y2}."], ["Eckwerte {y0}, {y1}, {y2}, {y3}; Maximum {mx}.", "y = {c} schneidet {n} Strecken.", "Auf [2, 4] geht der Wert {y1} → {y2}."]) },
    // k4: değer tablosu
    { vars: { ...FL, m: { min: 2, max: 6 }, n: { min: 1, max: 9 }, d: { values: [1, 2, 3] }, v5: "5 * m + n + if(s1 == 1, 0, d)", M: "if(s2 == 1, m, m + 1)", V: "if(s3 == 1, 10 * m + n, 10 * m + n + m)" }, where: [],
      text: yg("Tabloda bir f fonksiyonunun beş değeri verilmiştir (şekil).", "The table lists five values of a function f (figure).", "Die Tabelle gibt fünf Werte einer Funktion f an (Abbildung)."),
      statements: Y3(T("Tablodaki beş değerin tümü tek bir doğrusal fonksiyonla elde edilebilir.", "All five values can come from one linear function.", "Alle fünf Werte können aus einer linearen Funktion stammen."), "s1 == 1",
        T("x değeri 1 ile 4 arasında 1 arttıkça f(x) değeri {M} artar.", "For x from 1 to 4, f(x) grows by {M} each time x grows by 1.", "Für x von 1 bis 4 wächst f(x) um {M}, wenn x um 1 wächst."), "s2 == 1",
        T("İlk dört değere uyan doğrusal fonksiyon için f(10) = {V} olur.", "For the linear function fitting the first four values, f(10) = {V}.", "Für die lineare Funktion zu den ersten vier Werten ist f(10) = {V}."), "s3 == 1"),
      steps: T(["İlk dört değerde ardışık farklar {m}: f(x) = {m}x + {n}.", "Bu kurala göre f(5) = {=5*m+n} olmalı; tabloda {v5} var.", "f(10) = {=10*m+n}."], ["The first four values differ by {m}: f(x) = {m}x + {n}.", "That rule gives f(5) = {=5*m+n}; the table has {v5}.", "f(10) = {=10*m+n}."], ["Die ersten vier Werte unterscheiden sich um {m}: f(x) = {m}x + {n}.", "Danach wäre f(5) = {=5*m+n}; die Tabelle zeigt {v5}.", "f(10) = {=10*m+n}."]) },
    // k5: işaret ve artan–azalan
    { vars: { ...FL, p: { min: 1, max: 3 }, a: { min: 1, max: 2 }, b: { min: 1, max: 2 }, top: "p + a", r: "top + b", h: { min: 2, max: 4 }, k: { min: 1, max: 3 }, T: "if(s2 == 1, p + r, p * r)", w: "if(s3 == 1, top, r)" }, where: ["r <= 7", "p * r != p + r"],
      text: yg("Şekilde [0, 8] aralığında tanımlı f fonksiyonunun doğru parçalarından oluşan grafiği verilmiştir.", "The figure shows a piecewise linear function f on [0, 8].", "Die Abbildung zeigt eine stückweise lineare Funktion f auf [0, 8]."),
      statements: Y3(T("f(x) &gt; 0 eşitsizliğinin çözüm kümesi {if:s1 == 1|({p}, {r})|[{p}, {r}]} aralığıdır.", "The solution set of f(x) &gt; 0 is {if:s1 == 1|({p}, {r})|[{p}, {r}]}.", "Die Lösungsmenge von f(x) &gt; 0 ist {if:s1 == 1|({p}, {r})|[{p}, {r}]}."), "s1 == 1",
        T("f(x) = 0 denkleminin köklerinin toplamı {T} olur.", "The roots of f(x) = 0 add up to {T}.", "Die Nullstellen von f haben die Summe {T}."), "s2 == 1",
        T("f fonksiyonu [0, {w}] aralığında artandır.", "f is increasing on [0, {w}].", "f ist auf [0, {w}] steigend."), "s3 == 1"),
      steps: T(["f, {p} ile {r} arasında pozitiftir; uçlarda sıfırdır.", "Kökler {p} ve {r}; toplam {=p+r}.", "f, {top} noktasına kadar artar, sonra azalır."], ["f is positive between {p} and {r} and zero at the ends.", "Roots {p} and {r}; sum {=p+r}.", "f increases up to {top}, then decreases."], ["f ist zwischen {p} und {r} positiv, an den Enden null.", "Nullstellen {p} und {r}; Summe {=p+r}.", "f steigt bis {top}, dann fällt es."]) },
  ];
  add({ id: "mat-9-fonksiyon-yargi-bes", topic: "mat-fonksiyon", level: 2, type: "statements", ...FY[0], scenarios: [{}, ...FY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 210); const Y = (i) => 40 + i * 36; s.add(f.rect(62, 16, 52, 4 * 36 + 12, "ln", 24), f.rect(206, 16, 52, 5 * 36 + 4, "ln", 24));
      for (let i = 0; i < 4; i++) s.add(f.text(88, Y(i), String(i + 1), { cls: "b" }), f.arrow(102, Y(i), 218, Y(v["f" + (i + 1)] - 1), "ln", 7)); for (let i = 0; i < 5; i++) s.add(f.text(232, Y(i), String(i + 1), { cls: "b" }));
      s.add(yaz(f, 44, 24, "A", { cls: "b" }), yaz(f, 280, 24, "B", { cls: "b" })); return s; },
    (v, f) => { const ym = v.m * v.e, o = { x: 56, y: 30, w: 220, h: 170, xmax: v.t + 1, ymax: ym + 1, ymin: -v.n - 1, xticks: [v.t], yticks: [ym, -v.n], pts: [[0, -v.n], [v.t, ym]] }; const s = izgara(f, o); const X = (t) => o.x + (t / o.xmax) * o.w, Y = (q) => o.y + o.h - ((q - o.ymin) / (o.ymax - o.ymin)) * o.h; s.add(f.circle(X(0), Y(-v.n), 4, "dot"), f.circle(X(v.t), Y(ym), 4, "dot")); return s; },
    (v, f) => { const o = { x: 46, y: 26, w: 240, h: 160, xmax: 6, ymax: 7, xticks: [2, 4, 6], yticks: [1, 2, 3, 4, 5, 6], pts: [[0, v.y0], [2, v.y1], [4, v.y2], [6, v.y3]] }; const s = izgara(f, o); o.pts.forEach(([a, b]) => s.add(f.circle(o.x + (a / 6) * o.w, o.y + o.h - (b / 7) * o.h, 3.5, "dot"))); return s; },
    (v, f) => tablo(f, [["x", "1", "2", "3", "4", "5"], ["f(x)", v.m + v.n, 2 * v.m + v.n, 3 * v.m + v.n, 4 * v.m + v.n, v.v5]], [70, 46, 46, 46, 46, 46]),
    (v, f) => { const o = { x: 40, y: 24, w: 250, h: 170, xmax: 8, ymax: v.h + 1, ymin: -v.k - 1, xticks: [], yticks: [v.h, -v.k], pts: [[0, -v.k], [v.p, 0], [v.top, v.h], [v.r, 0], [8, -v.k]] }; const s = izgara(f, o), X = (t) => o.x + (t / 8) * o.w, Y = (q) => o.y + o.h - ((q - o.ymin) / (o.ymax - o.ymin)) * o.h;
      [v.p, v.top, v.r, 8].forEach((t) => s.add(f.line(X(t), Y(0) - 3, X(t), Y(0) + 3, "ln"), yaz(f, X(t), Y(0) + (t === v.top ? 14 : -12), String(t), { size: 11 }))); s.add(f.line(X(v.top), Y(v.h), X(v.top), Y(0), "dash")); return s; },
  ]);
})();
