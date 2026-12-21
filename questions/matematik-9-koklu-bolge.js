// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Köklü sayılar, MAT.10 Doğrusal eşitsizlikler): alanı verilen karelerle köklü
// ifadeler ve eşitsizlik sistemlerinin grafikteki çözüm bölgesi (şekilli) (#257). Kalıplar TYT'de çıkar; Maarif
// eşlemesi _mufredat-matematik.js'te (köklü kareler 9, çözüm bölgesi 10). Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-koklu-bolge.js kare kenarlarını Math.sqrt ile bulup katsayıyı √m'ye bölerek ve bölgedeki
// tam sayı noktalarını tek tek tarayıp sayarak / köşelerde amaç fonksiyonunu deneyerek yeniden hesaplar.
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

  // ---------- şekil yardımcıları ----------
  // yan yana iki kare (taban hizalı), alan etiketleriyle; o.kosegen: ilk karenin köşegeni
  const kareler = (f, v, o = {}) => {
    const p = v.p, q = v.q, sk = 3.6 / Math.max(p, 1), N = { _1: [0, 0], _2: [p * sk, 0], _3: [p * sk, p * sk], _4: [0, p * sk] };
    const dolgu = [{ p: ["_1", "_2", "_3", "_4"], cls: "liq" }], ken = [["_1", "_2"], ["_2", "_3"], ["_3", "_4"], ["_4", "_1"]], yazi = [{ p: [(p * sk) / 2, (p * sk) / 2], et: f.n(v.m * p * p) + " cm²" }];
    if (!o.tek) {
      const x0 = o.dik ? 0 : p * sk, y0 = o.dik ? p * sk : 0, w = o.dik ? p * sk : q * sk, h = q * sk;
      Object.assign(N, { _5: [x0, y0], _6: [x0 + w, y0], _7: [x0 + w, y0 + h], _8: [x0, y0 + h] });
      dolgu.push({ p: ["_5", "_6", "_7", "_8"], cls: "liq2" }); ken.push(["_5", "_6"], ["_6", "_7"], ["_7", "_8"], ["_8", "_5"]);
      yazi.push({ p: [x0 + w / 2, y0 + h / 2], et: o.dik ? "" : f.n(v.m * q * q) + " cm²" });
    }
    if (o.kosegen) { ken.push({ s: ["_1", "_3"], kesik: true }); yazi.push({ p: [(p * sk) / 2 + 0.5, (p * sk) / 2 - 0.5], et: "?" }); }
    if (o.not) yazi.push({ p: [((v.p + v.q) * sk) / 2, v.p * sk + 0.45], et: o.not });
    if (o.olcu) yazi.push({ p: [((p + q) * sk) / 2, -0.4], et: "?" });
    return f.geoSahne({ noktalar: N, dolgu, kenarlar: ken, yazi, w: 300, h: 220 });
  };
  // dikdörtgen: kenarları √(m p²) ve √(m q²)
  const dikdortgen = (f, v) => f.geoSahne({ noktalar: { _1: [0, 0], _2: [5, 0], _3: [5, 2.6], _4: [0, 2.6] }, dolgu: [{ p: ["_1", "_2", "_3", "_4"], cls: "liq3" }], kenarlar: [["_1", "_2"], ["_2", "_3"], ["_3", "_4"], ["_4", "_1"]], yazi: [{ p: [2.5, -0.4], et: "√" + v.m * v.p * v.p }, { p: [5.6, 1.3], et: "√" + v.m * v.q * v.q }, { p: [2.5, 1.3], et: "?" }], w: 300, h: 180 });
  // çözüm bölgesi: köşeler, sınır doğruları, tam sayı noktaları işaretsiz
  const bolge = (f, kose, cizgi, o = {}) => {
    const N = {}, ad = kose.map((p, i) => { N["_k" + i] = p; return "_k" + i; }), ken = [];
    cizgi.forEach(([a, b], i) => { N["_c" + i] = a; N["_d" + i] = b; ken.push(["_c" + i, "_d" + i]); });
    return f.geoSahne({ noktalar: N, dolgu: [{ p: ad, cls: "liq" }], kenarlar: ken, yazi: o.yazi || [], eksen: { xmin: -0.6, xmax: o.max + 1.2, ymin: -0.6, ymax: o.max + 1.2 }, w: 280, h: 260 });
  };

  const SEKIL = {
    "mat-9-koklu-kare": [
      (v, f) => kareler(f, v, { olcu: true }),
      (v, f) => kareler(f, v, {}),
      (v, f) => kareler(f, v, { not: "Ç = ?" }),
      (v, f) => kareler(f, v, { tek: true, kosegen: true }),
      (v, f) => dikdortgen(f, v),
    ],
    "mat-10-esitsizlik-bolge": [
      (v, f) => bolge(f, [[0, 0], [v.n, 0], [0, v.n]], [[[-0.5, v.n + 0.5], [v.n + 0.5, -0.5]]], { max: v.n, yazi: [{ p: [v.n * 0.62, v.n * 0.62], et: "x + y = " + v.n }] }),
      (v, f) => bolge(f, [[0, 0], [v.n, 0], [0, v.n]], [[[-0.5, v.n + 0.5], [v.n + 0.5, -0.5]]], { max: v.n, yazi: [{ p: [v.n * 0.62, v.n * 0.62], et: "x + y = " + v.n }, { p: [v.n * 0.25, v.n * 0.25], et: "z = ?" }] }),
      (v, f) => bolge(f, [[0, 0], [v.a, 0], [v.a, v.b], [0, v.b]], [[[v.a, -0.5], [v.a, v.b + 0.5]], [[-0.5, v.b], [v.a + 0.5, v.b]]], { max: Math.max(v.a, v.b) }),
      (v, f) => bolge(f, [[0, 0], [v.u, 0], [0, v.w]], [[[-0.3, v.w + 0.3 * v.w / v.u], [v.u + 0.3, -0.3 * v.w / v.u]]], { max: Math.max(v.u, v.w), yazi: [{ p: [v.u * 0.3, v.w * 0.3], et: "A = ?" }] }),
      (v, f) => bolge(f, [[0, 0], [v.n, 0], [0, v.n]], [[[-0.5, v.n + 0.5], [v.n + 0.5, -0.5]]], { max: v.n, yazi: [{ p: [v.n * 0.62, v.n * 0.62], et: "x + y < " + v.n }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Alanı verilen kareler ----------
  const KR = { m: { values: [2, 3, 5] }, p: { min: 2, max: 5 }, q: { min: 1, max: 4 } };
  add({
    id: "mat-9-koklu-kare", topic: "mat-sayilar", level: 2,
    ...K({ ...KR, x: "p + q", d1: "p * q", d2: "p + q + 1", d3: "m * (p + q)", d4: "abs(p - q) + 4" }, ["p > q"],
      T("Alanları {=m*p*p} cm² ve {=m*q*q} cm² olan iki kare şekildeki gibi yan yana konmuştur. Toplam genişlik a√{m} cm ise a kaçtır?",
        "Two squares with areas {=m*p*p} cm² and {=m*q*q} cm² are placed side by side. If the total width is a√{m} cm, what is a?",
        "Zwei Quadrate mit den Flächeninhalten {=m*p*p} cm² und {=m*q*q} cm² liegen nebeneinander. Ist die Gesamtbreite a√{m} cm, wie groß ist a?"),
      S(["Kenarlar: √{=m*p*p} = {p}√{m} ve √{=m*q*q} = {q}√{m}.", "Toplam {p}√{m} + {q}√{m} = {x}√{m} ⇒ a = {x}."],
        ["Sides: √{=m*p*p} = {p}√{m} and √{=m*q*q} = {q}√{m}.", "Total {p}√{m} + {q}√{m} = {x}√{m} ⇒ a = {x}."],
        ["Seiten: √{=m*p*p} = {p}√{m} und √{=m*q*q} = {q}√{m}.", "Zusammen {p}√{m} + {q}√{m} = {x}√{m} ⇒ a = {x}."])),
    // Kurgular: toplam genişlik, yükseklik farkı, birleşik şeklin çevresi, köşegenin karesi, dikdörtgenin alanı
    scenarios: [
      {},
      K({ ...KR, x: "p - q", d1: "p + q", d2: "m * (p - q)", d3: "p * p - q * q", d4: "p - q + 1" }, ["p > q", "d3 != x"],
        T("Şekilde alanları {=m*p*p} cm² ve {=m*q*q} cm² olan iki kare yan yana durmaktadır. Büyük karenin küçük kareden ne kadar yüksek olduğu b√{m} cm ise b kaçtır?",
          "Two squares with areas {=m*p*p} cm² and {=m*q*q} cm² stand side by side. If the big square is b√{m} cm taller than the small one, what is b?",
          "Zwei Quadrate mit den Flächeninhalten {=m*p*p} cm² und {=m*q*q} cm² stehen nebeneinander. Ist das große um b√{m} cm höher als das kleine, wie groß ist b?"),
        S(["Yükseklikler {p}√{m} ve {q}√{m}.", "Fark ({p} − {q})√{m} ⇒ b = {x}."],
          ["Heights {p}√{m} and {q}√{m}.", "Difference ({p} − {q})√{m} ⇒ b = {x}."],
          ["Höhen {p}√{m} und {q}√{m}.", "Differenz ({p} − {q})√{m} ⇒ b = {x}."])),
      K({ ...KR, x: "4 * p + 2 * q", d1: "4 * (p + q)", d2: "2 * (p + q)", d3: "4 * p + 4 * q - 2", d4: "2 * p + 4 * q" }, ["p > q", "d3 != x"],
        T("Alanları {=m*p*p} cm² ve {=m*q*q} cm² olan iki kare tabanları aynı doğru üzerinde olacak biçimde yan yana konmuştur. Oluşan şeklin çevresi c√{m} cm ise c kaçtır?",
          "Two squares with areas {=m*p*p} cm² and {=m*q*q} cm² stand side by side on the same base line. If the perimeter of the shape is c√{m} cm, what is c?",
          "Zwei Quadrate mit den Flächeninhalten {=m*p*p} cm² und {=m*q*q} cm² stehen auf derselben Grundlinie nebeneinander. Ist der Umfang der Figur c√{m} cm, wie groß ist c?"),
        S(["Taban ve üst kenarların toplamı 2 · ({p} + {q})√{m}.", "Dikey kenarlar: solda {p}√{m}, sağda {q}√{m}, ortadaki basamak ({p} − {q})√{m}: toplam 2 · {p}√{m}.", "Çevre ({=2*(p+q)} + {=2*p})√{m} ⇒ c = {x}."],
          ["Bottom and top edges add up to 2 · ({p} + {q})√{m}.", "Vertical edges: left {p}√{m}, right {q}√{m}, the step ({p} − {q})√{m}: total 2 · {p}√{m}.", "Perimeter ({=2*(p+q)} + {=2*p})√{m} ⇒ c = {x}."],
          ["Untere und obere Kanten ergeben 2 · ({p} + {q})√{m}.", "Senkrechte Kanten: links {p}√{m}, rechts {q}√{m}, die Stufe ({p} − {q})√{m}: zusammen 2 · {p}√{m}.", "Umfang ({=2*(p+q)} + {=2*p})√{m} ⇒ c = {x}."])),
      K({ m: { values: [2, 3, 5] }, p: { min: 2, max: 6 }, q: 1, x: "2 * m * p * p", d1: "m * p * p", d2: "4 * m * p * p", d3: "2 * p * p", d4: "m * p * p + 2" }, ["d3 != x"],
        T("Alanı {=m*p*p} cm² olan karenin şekildeki köşegeninin uzunluğunun karesi kaç cm²'dir?",
          "A square has area {=m*p*p} cm². What is the square of the length of its diagonal, in cm²?",
          "Ein Quadrat hat den Flächeninhalt {=m*p*p} cm². Wie groß ist das Quadrat der Länge seiner Diagonale in cm²?"),
        S(["Kenar {p}√{m}; köşegen = kenar · √2.", "Köşegen² = 2 · kenar² = 2 · {=m*p*p} = {x}."],
          ["Side {p}√{m}; diagonal = side · √2.", "Diagonal² = 2 · side² = 2 · {=m*p*p} = {x}."],
          ["Seite {p}√{m}; Diagonale = Seite · √2.", "Diagonale² = 2 · Seite² = 2 · {=m*p*p} = {x}."]), { unit: "cm²" }),
      K({ ...KR, x: "m * p * q", d1: "m * p * p * q * q", d2: "p * q", d3: "m * (p + q)", d4: "m * p * q + m" }, ["p > q"],
        T("Şekildeki dikdörtgenin kenarları √{=m*p*p} cm ve √{=m*q*q} cm'dir. Dikdörtgenin alanı kaç cm²'dir?",
          "The sides of the rectangle are √{=m*p*p} cm and √{=m*q*q} cm. What is its area in cm²?",
          "Die Seiten des Rechtecks sind √{=m*p*p} cm und √{=m*q*q} cm. Wie groß ist sein Flächeninhalt in cm²?"),
        S(["√{=m*p*p} = {p}√{m}, √{=m*q*q} = {q}√{m}.", "Alan = {p}√{m} · {q}√{m} = {=p*q} · {m} = {x} cm²."],
          ["√{=m*p*p} = {p}√{m}, √{=m*q*q} = {q}√{m}.", "Area = {p}√{m} · {q}√{m} = {=p*q} · {m} = {x} cm²."],
          ["√{=m*p*p} = {p}√{m}, √{=m*q*q} = {q}√{m}.", "Fläche = {p}√{m} · {q}√{m} = {=p*q} · {m} = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 2) Eşitsizlik sisteminin çözüm bölgesi ----------
  add({
    id: "mat-10-esitsizlik-bolge", topic: "mat-analitik", grade: 9, level: 2,
    ...K({ n: { min: 3, max: 7 }, x: "(n + 1) * (n + 2) / 2", d1: "(n + 1) * (n + 1)", d2: "n * (n + 1) / 2", d3: "(n - 1) * (n - 2) / 2", d4: "x + n" }, ["d3 > 0"],
      T("Şekilde x ≥ 0, y ≥ 0 ve x + y ≤ {n} eşitsizlik sisteminin çözüm bölgesi taranmıştır. Bölgede (sınırlar dahil) koordinatları tam sayı olan kaç nokta vardır?",
        "The figure shades the solution region of x ≥ 0, y ≥ 0 and x + y ≤ {n}. How many points with whole-number coordinates lie in the region (boundary included)?",
        "Die Abbildung zeigt schraffiert die Lösungsmenge von x ≥ 0, y ≥ 0 und x + y ≤ {n}. Wie viele Punkte mit ganzzahligen Koordinaten liegen im Bereich (Rand eingeschlossen)?"),
      S(["x = 0 için y = 0, ..., {n}: {=n+1} nokta; x = 1 için {n} nokta; ...; x = {n} için 1 nokta.", "Toplam {=n+1} + {n} + ... + 1 = {x}."],
        ["For x = 0, y = 0, ..., {n}: {=n+1} points; for x = 1, {n} points; ...; for x = {n}, 1 point.", "Total {=n+1} + {n} + ... + 1 = {x}."],
        ["Für x = 0: y = 0, ..., {n}, also {=n+1} Punkte; für x = 1: {n}; ...; für x = {n}: 1 Punkt.", "Zusammen {=n+1} + {n} + ... + 1 = {x}."])),
    // Kurgular: tam sayı noktaları, en büyük değer, dikdörtgen bölge, bölgenin alanı, iç noktalar
    scenarios: [
      {},
      K({ n: { min: 3, max: 8 }, p: { min: 2, max: 9 }, q: { min: 2, max: 9 }, x: "n * max(p, q)", d1: "n * min(p, q)", d2: "n * (p + q)", d3: "p + q", d4: "n * max(p, q) / 2" }, ["p != q"],
        T("Şekildeki taralı bölge x ≥ 0, y ≥ 0, x + y ≤ {n} sistemini gösterir. Bu bölgede z = {p}x + {q}y ifadesinin alabileceği en büyük değer kaçtır?",
          "The shaded region shows x ≥ 0, y ≥ 0, x + y ≤ {n}. What is the greatest value of z = {p}x + {q}y on this region?",
          "Der schraffierte Bereich zeigt x ≥ 0, y ≥ 0, x + y ≤ {n}. Welchen größten Wert nimmt z = {p}x + {q}y in diesem Bereich an?"),
        S(["Doğrusal ifadenin en büyük değeri bölgenin köşelerinden birindedir: (0, 0), ({n}, 0), (0, {n}).", "z: 0, {=p*n}, {=q*n} ⇒ en büyük {x}."],
          ["A linear expression takes its greatest value at a corner: (0, 0), ({n}, 0), (0, {n}).", "z: 0, {=p*n}, {=q*n} ⇒ greatest {x}."],
          ["Ein linearer Ausdruck ist an einer Ecke am größten: (0, 0), ({n}, 0), (0, {n}).", "z: 0, {=p*n}, {=q*n} ⇒ größter Wert {x}."])),
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, x: "(a + 1) * (b + 1)", d1: "a * b", d2: "(a + 1) * b", d3: "2 * (a + b)", d4: "x + 1" }, ["a != b", "d3 != x"],
        T("Şekilde 0 ≤ x ≤ {a} ve 0 ≤ y ≤ {b} sisteminin çözüm bölgesi taranmıştır. Bölgede (sınırlar dahil) koordinatları tam sayı olan kaç nokta vardır?",
          "The figure shades the solution region of 0 ≤ x ≤ {a} and 0 ≤ y ≤ {b}. How many points with whole-number coordinates lie in it (boundary included)?",
          "Die Abbildung zeigt schraffiert die Lösungsmenge von 0 ≤ x ≤ {a} und 0 ≤ y ≤ {b}. Wie viele Punkte mit ganzzahligen Koordinaten liegen darin (Rand eingeschlossen)?"),
        S(["x için {=a+1}, y için {=b+1} tam sayı değeri var.", "Çarpma ilkesi: {=a+1} · {=b+1} = {x}."],
          ["x has {=a+1} whole-number values, y has {=b+1}.", "Multiplication rule: {=a+1} · {=b+1} = {x}."],
          ["x hat {=a+1} ganzzahlige Werte, y hat {=b+1}.", "Multiplikationsprinzip: {=a+1} · {=b+1} = {x}."])),
      K({ u: { min: 2, max: 8 }, w: { min: 2, max: 8 }, x: "u * w / 2", d1: "u * w", d2: "(u + w) / 2", d3: "u * w / 4", d4: "u + w" }, ["u != w", "(u * w) % 4 == 0"],
        T("Şekildeki taralı bölge x ≥ 0, y ≥ 0 ve {w}x + {u}y ≤ {=u*w} eşitsizlikleriyle belirlenmiştir. Bölgenin alanı kaç birimkaredir?",
          "The shaded region is given by x ≥ 0, y ≥ 0 and {w}x + {u}y ≤ {=u*w}. What is its area?",
          "Der schraffierte Bereich ist durch x ≥ 0, y ≥ 0 und {w}x + {u}y ≤ {=u*w} gegeben. Wie groß ist sein Flächeninhalt?"),
        S(["Doğru eksenleri ({u}, 0) ve (0, {w}) noktalarında keser.", "Dik üçgen: alan = {u} · {w} / 2 = {x}."],
          ["The line meets the axes at ({u}, 0) and (0, {w}).", "Right triangle: area = {u} · {w} / 2 = {x}."],
          ["Die Gerade schneidet die Achsen in ({u}, 0) und (0, {w}).", "Rechtwinkliges Dreieck: Fläche = {u} · {w} / 2 = {x}."])),
      K({ n: { min: 4, max: 9 }, x: "(n - 1) * (n - 2) / 2", d1: "(n + 1) * (n + 2) / 2", d2: "n * (n - 1) / 2", d3: "(n - 1) * (n - 1)", d4: "x + 1" }, [],
        T("Şekilde x &gt; 0, y &gt; 0 ve x + y &lt; {n} sisteminin çözüm bölgesi gösterilmiştir (sınırlar dahil değil). Bölgede koordinatları tam sayı olan kaç nokta vardır?",
          "The figure shows the solution region of x &gt; 0, y &gt; 0 and x + y &lt; {n} (boundary not included). How many points with whole-number coordinates lie in it?",
          "Die Abbildung zeigt die Lösungsmenge von x &gt; 0, y &gt; 0 und x + y &lt; {n} (ohne Rand). Wie viele Punkte mit ganzzahligen Koordinaten liegen darin?"),
        S(["x = 1 için y = 1, ..., {=n-2}: {=n-2} nokta; x = 2 için {=n-3}; ...; x = {=n-2} için 1.", "Toplam {=n-2} + ... + 1 = {x}."],
          ["For x = 1, y = 1, ..., {=n-2}: {=n-2} points; for x = 2, {=n-3}; ...; for x = {=n-2}, 1.", "Total {=n-2} + ... + 1 = {x}."],
          ["Für x = 1: y = 1, ..., {=n-2}, also {=n-2} Punkte; für x = 2: {=n-3}; ...; für x = {=n-2}: 1.", "Zusammen {=n-2} + ... + 1 = {x}."])),
    ],
  });
})();
