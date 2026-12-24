// MATEMATİK · 10. sınıf (Maarif MAT.10 Dörtgenler ve Çokgenler, MAT.10 Sayma): köşegenleriyle dörtgen alanı; çokgende
// köşegen sayma; kareli zeminde kare ve dikdörtgen sayma (şekilli) (#271). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kosegen-kare.js dörtgenleri
// köşe koordinatlarından ayakkabı bağı formülüyle, köşegenleri ve kesişimlerini köşe çiftlerini tek tek sayarak, kare ve
// dikdörtgenleri ızgaradaki bütün köşe dörtlülerini tarayarak bulur.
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
  // köşegenleri kesişen dörtgen: üst/alt yarılar u1, u2 (dikey), sol/sağ v1, v2 (yatay); açı derece
  const dortgen = (f, v1, v2, u1, u2, o = {}) => {
    const a = ((o.aci || 90) * Math.PI) / 180, d = [Math.cos(a), Math.sin(a)];
    const N = { A: [-v1, 0], C: [v2, 0], B: [u1 * d[0], u1 * d[1]], D: [-u2 * d[0], -u2 * d[1]], _O: [0, 0] };
    return f.geoSahne({ noktalar: N, dolgu: [["A", "B", "C", "D"]], kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["A", "C"], kesik: true }, { s: ["B", "D"], kesik: true }], acilar: o.aci ? [{ k: ["A", "_O", "D"], et: o.aci + "°", r: 40 }] : [{ k: ["C", "_O", "B"], dik: true }], etiket: o.etiket || [], yazi: o.yazi || [], w: 280, h: 220 });
  };
  // düzgün n-gen ve bir köşeden / tüm köşegenler
  const cokgen = (f, n, o = {}) => {
    const s = f.svg(260, 230), cx = 130, cy = 112, R = 92, P = Array.from({ length: n }, (_, i) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / n + (o.hepsi ? 0.12 * Math.sin(2.3 * i + 1) : 0); return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
    s.add(f.poly(P, "liq"), f.poly(P, "ln"));
    if (o.hepsi) for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) s.add(f.line(P[i][0], P[i][1], P[j][0], P[j][1], "thin"));
    if (o.bir) for (let j = 2; j < n - 1; j++) s.add(f.line(P[0][0], P[0][1], P[j][0], P[j][1], "acc"));
    P.forEach((p) => s.add(f.dot(p[0], p[1], 3)));
    if (o.alt) s.add(f.text(130, 222, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // m × n ızgara; o.vurgu: [x, y, w, h] örnek bölge
  const izgara = (f, m, n, o = {}) => {
    const c = Math.min(220 / n, 160 / m), x0 = (280 - c * n) / 2, y0 = 14, s = f.svg(280, y0 + c * m + (o.alt ? 38 : 18));
    if (o.vurgu) { const [x, y, w, h] = o.vurgu; s.add(f.rect(x0 + x * c, y0 + y * c, w * c, h * c, "liq")); }
    for (let i = 0; i <= n; i++) s.add(f.line(x0 + i * c, y0, x0 + i * c, y0 + m * c));
    for (let j = 0; j <= m; j++) s.add(f.line(x0, y0 + j * c, x0 + n * c, y0 + j * c));
    if (o.alt) s.add(f.text(140, y0 + c * m + 26, o.alt, { size: 12, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-kosegen-alan": [
      (v, f) => dortgen(f, v.p, v.p, v.q, v.e - v.q),
      (v, f) => dortgen(f, v.p, v.p, v.q, v.q, { etiket: [{ s: ["A", "B"], et: String(v.s) }], yazi: [{ p: [v.p * 0.5, -0.5], et: String(v.p) }] }),
      (v, f) => dortgen(f, v.a1, v.e - v.a1, v.b1, v.f - v.b1, { aci: 30 }),
      (v, f) => dortgen(f, v.d / 2, v.d / 2, v.d / 2, v.d / 2, { etiket: [{ s: ["A", "C"], et: String(v.d), taraf: 1 }] }),
      (v, f) => dortgen(f, v.e / 2, v.e / 2, v.f / 2, v.f / 2, { yazi: [{ p: [0.45, v.f / 4], et: "?" }] }),
    ],
    "mat-10-kosegen-sayma": [
      (v, f) => cokgen(f, v.n, { hepsi: true }),
      (v, f) => cokgen(f, v.n, { bir: true, alt: f.et("Bir köşeden çizilen köşegenler", "diagonals from one corner", "Diagonalen von einer Ecke aus") }),
      (v, f) => cokgen(f, Math.min(v.n, 12), { alt: f.et("köşegen sayısı ", "number of diagonals: ", "Anzahl der Diagonalen: ") + v.D }),
      (v, f) => cokgen(f, v.n, { bir: true, alt: f.et("Oluşan üçgen sayısı = ?", "number of triangles = ?", "Anzahl der Dreiecke = ?") }),
      (v, f) => cokgen(f, v.n, { hepsi: true, alt: f.et("Köşegenlerin iç kesişim noktaları", "inner crossing points of the diagonals", "innere Schnittpunkte der Diagonalen") }),
    ],
    "mat-10-kare-sayma": [
      (v, f) => izgara(f, v.n, v.n, { vurgu: [0, 0, 2, 2] }),
      (v, f) => izgara(f, v.m, v.n, { vurgu: [1, 0, 2, 1], alt: f.et("Dikdörtgen sayısı = ?", "number of rectangles = ?", "Anzahl der Rechtecke = ?") }),
      (v, f) => izgara(f, v.n, v.n, { vurgu: [1, 1, 2, 2], alt: f.et("2 × 2 kare sayısı = ?", "number of 2 × 2 squares = ?", "Anzahl der 2 × 2-Quadrate = ?") }),
      (v, f) => izgara(f, v.m, v.n, { vurgu: [0, 0, 1, 1], alt: f.et("Kare sayısı = ?", "number of squares = ?", "Anzahl der Quadrate = ?") }),
      (v, f) => izgara(f, v.n, v.n, { vurgu: [0, 1, 3, 1], alt: f.et("Kare olmayan dikdörtgen sayısı = ?", "rectangles that are not squares = ?", "Rechtecke, die keine Quadrate sind = ?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Köşegenlerle alan ----------
  add({
    id: "mat-10-kosegen-alan", topic: "mat-geometri", level: 2,
    ...K({ p: { min: 2, max: 7 }, e: { min: 4, max: 12 }, q: { min: 1, max: 5 }, x: "2 * p * e / 2", d1: "2 * p * e", d2: "p * e / 2", d3: "2 * p + e", d4: "p * (e + 1)" }, ["q < e - 1"],
      T("Şekildeki deltoidin köşegenleri birbirine diktir; |AC| = {=2*p} cm ve |BD| = {e} cm'dir. Deltoidin alanı kaç cm²'dir?",
        "The kite's diagonals are perpendicular, with |AC| = {=2*p} cm and |BD| = {e} cm. What is its area in cm²?",
        "Die Diagonalen des Drachenvierecks stehen senkrecht; |AC| = {=2*p} cm und |BD| = {e} cm. Wie groß ist seine Fläche in cm²?"),
      S(["Köşegenleri dik olan dörtgende alan = köşegenlerin çarpımı / 2.", "{=2*p} · {e} / 2.", "= {x} cm²."],
        ["A quadrilateral with perpendicular diagonals has area = product of the diagonals / 2.", "{=2*p} · {e} / 2.", "= {x} cm²."],
        ["Bei senkrechten Diagonalen ist die Fläche = Produkt der Diagonalen / 2.", "{=2*p} · {e} / 2.", "= {x} cm²."]), { unit: "cm²" }),
    // Kurgular: deltoid alanı, kenarı verilen eşkenar dörtgen, 30° açılı köşegenler, köşegeni verilen kare, alandan köşegen
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, p: "pick(j, 3, 4, 6, 5, 8, 12)", q: "pick(j, 4, 3, 8, 12, 6, 5)", s: "pick(j, 5, 5, 10, 13, 10, 13)", x: "2 * p * q", d1: "4 * p * q", d2: "p * q", d3: "s * s", d4: "4 * s" }, [],
        T("Şekildeki ABCD eşkenar dörtgeninin bir kenarı {s} cm, AC köşegeninin yarısı {p} cm'dir. Eşkenar dörtgenin alanı kaç cm²'dir?",
          "Rhombus ABCD has side {s} cm and half of diagonal AC is {p} cm. What is its area in cm²?",
          "Die Raute ABCD hat die Seite {s} cm, die halbe Diagonale AC ist {p} cm. Wie groß ist ihre Fläche in cm²?"),
        S(["Eşkenar dörtgenin köşegenleri birbirini dik ortalar: OB² = {s}² − {p}² = {=q*q} ⇒ OB = {q}.", "|AC| = {=2*p}, |BD| = {=2*q}.", "Alan = {=2*p} · {=2*q} / 2 = {x} cm²."],
          ["The diagonals of a rhombus bisect each other at right angles: OB² = {s}² − {p}² = {=q*q} ⇒ OB = {q}.", "|AC| = {=2*p}, |BD| = {=2*q}.", "Area = {=2*p} · {=2*q} / 2 = {x} cm²."],
          ["Die Diagonalen einer Raute halbieren sich rechtwinklig: OB² = {s}² − {p}² = {=q*q} ⇒ OB = {q}.", "|AC| = {=2*p}, |BD| = {=2*q}.", "Fläche = {=2*p} · {=2*q} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ e: { min: 4, max: 12 }, f: { min: 4, max: 12 }, a1: "floor(e / 2)", b1: "floor(f * 2 / 5)", x: "e * f / 4", d1: "e * f / 2", d2: "e * f", d3: "e * f / 8", d4: "e + f" }, ["(e * f) % 8 == 0", "a1 < e", "b1 < f"],
        T("Şekildeki ABCD dörtgeninin köşegenleri |AC| = {e} cm ve |BD| = {f} cm'dir ve aralarındaki açı 30°'dir. Dörtgenin alanı kaç cm²'dir?",
          "The diagonals of quadrilateral ABCD are |AC| = {e} cm and |BD| = {f} cm, with a 30° angle between them. What is its area in cm²?",
          "Die Diagonalen des Vierecks ABCD sind |AC| = {e} cm und |BD| = {f} cm und schließen 30° ein. Wie groß ist seine Fläche in cm²?"),
        S(["Köşegenleri θ açısıyla kesişen dörtgende alan = (1/2) · |AC| · |BD| · sin θ.", "sin 30° = 1/2.", "Alan = {e} · {f} / 4 = {x} cm²."],
          ["For diagonals meeting at angle θ, area = (1/2) · |AC| · |BD| · sin θ.", "sin 30° = 1/2.", "Area = {e} · {f} / 4 = {x} cm²."],
          ["Schneiden sich die Diagonalen unter θ, gilt Fläche = (1/2) · |AC| · |BD| · sin θ.", "sin 30° = 1/2.", "Fläche = {e} · {f} / 4 = {x} cm²."]), { unit: "cm²" }),
      K({ d: { values: [4, 6, 8, 10, 12, 14] }, x: "d * d / 2", d1: "d * d", d2: "d * d / 4", d3: "2 * d", d4: "4 * d" }, [],
        T("Şekildeki karenin köşegeni {d} cm'dir. Karenin alanı kaç cm²'dir?",
          "The diagonal of the square is {d} cm. What is its area in cm²?",
          "Die Diagonale des Quadrats ist {d} cm lang. Wie groß ist seine Fläche in cm²?"),
        S(["Kare, köşegenleri eşit ve dik olan bir dörtgendir.", "Alan = köşegen · köşegen / 2.", "{d} · {d} / 2 = {x} cm²."],
          ["A square has equal, perpendicular diagonals.", "Area = diagonal · diagonal / 2.", "{d} · {d} / 2 = {x} cm²."],
          ["Ein Quadrat hat gleich lange, senkrechte Diagonalen.", "Fläche = Diagonale · Diagonale / 2.", "{d} · {d} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ e: { values: [4, 6, 8, 10, 12] }, f: { values: [4, 6, 8, 10, 12, 14] }, A: "e * f / 2", x: "f", d1: "2 * f", d2: "f / 2", d3: "e", d4: "f + 2" }, ["e != f"],
        T("Şekildeki eşkenar dörtgenin alanı {A} cm² ve AC köşegeni {e} cm'dir. BD köşegeni kaç cm'dir?",
          "The rhombus has area {A} cm² and diagonal AC = {e} cm. How long is diagonal BD?",
          "Die Raute hat die Fläche {A} cm² und die Diagonale AC = {e} cm. Wie lang ist die Diagonale BD?"),
        S(["Alan = |AC| · |BD| / 2.", "{A} = {e} · |BD| / 2.", "|BD| = 2 · {A} / {e} = {x} cm."],
          ["Area = |AC| · |BD| / 2.", "{A} = {e} · |BD| / 2.", "|BD| = 2 · {A} / {e} = {x} cm."],
          ["Fläche = |AC| · |BD| / 2.", "{A} = {e} · |BD| / 2.", "|BD| = 2 · {A} / {e} = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Köşegen sayma ----------
  add({
    id: "mat-10-kosegen-sayma", topic: "mat-olasilik", level: 2,
    ...K({ n: { min: 5, max: 12 }, x: "n * (n - 3) / 2", d1: "n * (n - 3)", d2: "n * (n - 1) / 2", d3: "n - 3", d4: "n * (n - 3) / 2 - 1" }, [],
      T("Şekildeki düzgün {n}-genin bütün köşegenleri çizilmiştir. Kaç köşegen vardır?",
        "All diagonals of the regular {n}-gon are drawn. How many diagonals are there?",
        "Alle Diagonalen des regelmäßigen {n}-Ecks sind gezeichnet. Wie viele Diagonalen gibt es?"),
      S(["İki köşeyi birleştiren doğru parçası sayısı C({n}, 2) = {=n*(n-1)/2}.", "Bunlardan {n} tanesi kenardır.", "Köşegen = {=n*(n-1)/2} − {n} = {x}."],
        ["Segments joining two corners: C({n}, 2) = {=n*(n-1)/2}.", "{n} of them are sides.", "Diagonals = {=n*(n-1)/2} − {n} = {x}."],
        ["Strecken zwischen zwei Ecken: C({n}, 2) = {=n*(n-1)/2}.", "{n} davon sind Seiten.", "Diagonalen = {=n*(n-1)/2} − {n} = {x}."])),
    // Kurgular: bütün köşegenler, bir köşeden köşegenler, köşegen sayısından kenar sayısı, bir köşeden oluşan üçgenler, kesişim noktaları
    scenarios: [
      {},
      K({ n: { min: 6, max: 15 }, x: "n - 3", d1: "n - 2", d2: "n - 1", d3: "n * (n - 3) / 2", d4: "n" }, [],
        T("Şekildeki {n} kenarlı çokgenin bir köşesinden en çok kaç köşegen çizilebilir?",
          "At most how many diagonals can be drawn from one corner of the {n}-sided polygon?",
          "Wie viele Diagonalen kann man höchstens von einer Ecke des {n}-Ecks aus zeichnen?"),
        S(["Bir köşe kendisiyle ve iki komşusuyla köşegen oluşturmaz.", "Geriye {n} − 3 köşe kalır.", "Köşegen sayısı = {x}."],
          ["A corner forms no diagonal with itself or its two neighbours.", "That leaves {n} − 3 corners.", "Diagonals = {x}."],
          ["Eine Ecke bildet mit sich selbst und ihren zwei Nachbarn keine Diagonale.", "Es bleiben {n} − 3 Ecken.", "Diagonalen = {x}."])),
      K({ n: { min: 5, max: 14 }, D: "n * (n - 3) / 2", x: "n", d1: "n + 1", d2: "n - 1", d3: "D / 2", d4: "n + 2" }, ["d3 != x"],
        T("Bir dışbükey çokgenin {D} köşegeni vardır. Bu çokgen kaç kenarlıdır?",
          "A convex polygon has {D} diagonals. How many sides does it have?",
          "Ein konvexes Vieleck hat {D} Diagonalen. Wie viele Seiten hat es?"),
        S(["n kenarlı çokgende köşegen sayısı n · (n − 3) / 2.", "n · (n − 3) / 2 = {D} ⇒ n · (n − 3) = {=2*D}.", "{=2*D} = {n} · {=n-3} ⇒ n = {x}."],
          ["An n-gon has n · (n − 3) / 2 diagonals.", "n · (n − 3) / 2 = {D} ⇒ n · (n − 3) = {=2*D}.", "{=2*D} = {n} · {=n-3} ⇒ n = {x}."],
          ["Ein n-Eck hat n · (n − 3) / 2 Diagonalen.", "n · (n − 3) / 2 = {D} ⇒ n · (n − 3) = {=2*D}.", "{=2*D} = {n} · {=n-3} ⇒ n = {x}."])),
      K({ n: { min: 6, max: 15 }, x: "n - 2", d1: "n - 3", d2: "n", d3: "n - 1", d4: "2 * n - 4" }, [],
        T("Şekildeki {n} kenarlı dışbükey çokgenin bir köşesinden bütün köşegenler çizilince çokgen kaç üçgene ayrılır?",
          "When all diagonals from one corner of the convex {n}-gon are drawn, into how many triangles is it divided?",
          "Zeichnet man im konvexen {n}-Eck alle Diagonalen von einer Ecke aus, in wie viele Dreiecke wird es zerlegt?"),
        S(["Bir köşeden {=n-3} köşegen çıkar.", "k köşegen bölgeyi k + 1 parçaya ayırır.", "Üçgen sayısı = {=n-3} + 1 = {x}."],
          ["From one corner {=n-3} diagonals start.", "k diagonals cut the region into k + 1 parts.", "Triangles = {=n-3} + 1 = {x}."],
          ["Von einer Ecke gehen {=n-3} Diagonalen aus.", "k Diagonalen zerlegen die Fläche in k + 1 Teile.", "Dreiecke = {=n-3} + 1 = {x}."])),
      K({ n: { min: 5, max: 10 }, x: "comb(n, 4)", d1: "n * (n - 3) / 2", d2: "comb(n, 3)", d3: "comb(n, 4) + n", d4: "comb(n, 2)" }, ["d1 != x"],
        T("Şekildeki {n} köşeli dışbükey çokgenin bütün köşegenleri çizilmiştir; hiçbir üç köşegen aynı iç noktadan geçmemektedir. Köşegenler çokgenin içinde kaç noktada kesişir?",
          "All diagonals of the convex polygon with {n} corners are drawn, and no three meet at one inner point. In how many points inside do the diagonals cross?",
          "Alle Diagonalen des konvexen {n}-Ecks sind gezeichnet; keine drei schneiden sich im selben inneren Punkt. In wie vielen inneren Punkten schneiden sich die Diagonalen?"),
        S(["Her iç kesişim noktası, iki köşegenin oluşturduğu bir dörtgenin köşegenlerinin kesişimidir.", "Her 4 köşe seçimi tam bir kesişim noktası verir.", "C({n}, 4) = {x}."],
          ["Each inner crossing is where the two diagonals of a quadrilateral of corners meet.", "Every choice of 4 corners gives exactly one crossing.", "C({n}, 4) = {x}."],
          ["Jeder innere Schnittpunkt ist der Diagonalschnitt eines Vierecks aus vier Ecken.", "Jede Wahl von 4 Ecken liefert genau einen Schnittpunkt.", "C({n}, 4) = {x}."])),
    ],
  });

  // ---------- 3) Kareli zeminde kare ve dikdörtgen sayma ----------
  const KS = (m) => `pick(${m} - 1, 2 * n + (n - 1), 3 * n + 2 * (n - 1) + (n - 2), 4 * n + 3 * (n - 1) + 2 * (n - 2) + (n - 3))`;
  add({
    id: "mat-10-kare-sayma", topic: "mat-olasilik", level: 2,
    ...K({ n: { min: 2, max: 6 }, x: "n * (n + 1) * (2 * n + 1) / 6", d1: "n * n", d2: "comb(n + 1, 2) * comb(n + 1, 2)", d3: "n * (n + 1) * (2 * n + 1) / 6 + 1", d4: "2 * n * n" }, [],
      T("Şekildeki {n} × {n} kareli bölgede, kenarları ızgara çizgileri üzerinde olan her boyda toplam kaç kare vardır?",
        "In the {n} × {n} grid, how many squares of all sizes have their sides on grid lines?",
        "Wie viele Quadrate aller Größen mit Seiten auf Gitterlinien gibt es im {n} × {n}-Gitter?"),
      S(["Kenarı k olan karelerden ({n} − k + 1)² tane vardır.", "k = 1, 2, …, {n} için toplam 1² + 2² + … + {n}².", "= {n} · {=n+1} · {=2*n+1} / 6 = {x}."],
        ["There are ({n} − k + 1)² squares of side k.", "For k = 1, 2, …, {n} the total is 1² + 2² + … + {n}².", "= {n} · {=n+1} · {=2*n+1} / 6 = {x}."],
        ["Es gibt ({n} − k + 1)² Quadrate der Seite k.", "Für k = 1, 2, …, {n} ist die Summe 1² + 2² + … + {n}².", "= {n} · {=n+1} · {=2*n+1} / 6 = {x}."])),
    // Kurgular: n × n'de kareler, m × n'de dikdörtgenler, 2 × 2 kareler, m × n'de kareler, kare olmayan dikdörtgenler
    scenarios: [
      {},
      K({ m: { min: 2, max: 4 }, n: { min: 3, max: 6 }, x: "comb(m + 1, 2) * comb(n + 1, 2)", d1: "m * n", d2: "comb(m + 1, 2) + comb(n + 1, 2)", d3: "(m + 1) * (n + 1)", d4: "comb(m + 1, 2) * comb(n + 1, 2) - m * n" }, ["m < n"],
        T("Şekildeki {m} × {n} kareli bölgede kenarları ızgara çizgileri üzerinde olan kaç dikdörtgen (kareler dahil) vardır?",
          "In the {m} × {n} grid, how many rectangles (squares included) have their sides on grid lines?",
          "Wie viele Rechtecke (Quadrate eingeschlossen) mit Seiten auf Gitterlinien gibt es im {m} × {n}-Gitter?"),
        S(["Bir dikdörtgen 2 yatay ve 2 dikey çizgiyle belirlenir.", "Yatay çizgi {=m+1}, dikey çizgi {=n+1}: C({=m+1}, 2) · C({=n+1}, 2).", "= {=comb(m+1,2)} · {=comb(n+1,2)} = {x}."],
          ["A rectangle is fixed by 2 horizontal and 2 vertical lines.", "There are {=m+1} horizontal and {=n+1} vertical lines: C({=m+1}, 2) · C({=n+1}, 2).", "= {=comb(m+1,2)} · {=comb(n+1,2)} = {x}."],
          ["Ein Rechteck ist durch 2 waagerechte und 2 senkrechte Linien bestimmt.", "Es gibt {=m+1} waagerechte und {=n+1} senkrechte Linien: C({=m+1}, 2) · C({=n+1}, 2).", "= {=comb(m+1,2)} · {=comb(n+1,2)} = {x}."])),
      K({ n: { min: 3, max: 8 }, x: "(n - 1) * (n - 1)", d1: "n * n", d2: "(n - 2) * (n - 2)", d3: "n * n / 4", d4: "(n - 1) * n" }, ["d3 != x"],
        T("Şekildeki {n} × {n} kareli bölgede, kenarları ızgara çizgileri üzerinde olan 2 × 2 boyutlu kaç kare vardır?",
          "In the {n} × {n} grid, how many 2 × 2 squares have their sides on grid lines?",
          "Wie viele 2 × 2-Quadrate mit Seiten auf Gitterlinien gibt es im {n} × {n}-Gitter?"),
        S(["2 × 2 karenin sol üst köşesi yatayda {=n-1} farklı yerde olabilir.", "Dikeyde de {=n-1} yer vardır.", "Sayı = {=n-1} · {=n-1} = {x}."],
          ["The top-left corner of a 2 × 2 square has {=n-1} possible positions across.", "There are also {=n-1} positions down.", "Count = {=n-1} · {=n-1} = {x}."],
          ["Die obere linke Ecke eines 2 × 2-Quadrats hat waagerecht {=n-1} mögliche Lagen.", "Senkrecht ebenfalls {=n-1}.", "Anzahl = {=n-1} · {=n-1} = {x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 3, max: 7 }, x: KS("m"), d1: "m * n", d2: "comb(m + 1, 2) * comb(n + 1, 2)", d3: KS("m") + " + 1", d4: "m * n + m" }, ["m < n"],
        T("Bir bahçe şekildeki gibi {m} × {n} eş kare parsele ayrılmıştır. Kenarları parsel sınırları üzerinde olan, bir ya da daha çok parselden oluşan kaç farklı kare bölge seçilebilir?",
          "A garden is split into {m} × {n} equal square plots. How many different square regions made of one or more plots, with sides on plot borders, can be chosen?",
          "Ein Garten ist in {m} × {n} gleiche quadratische Beete geteilt. Wie viele verschiedene quadratische Bereiche aus einem oder mehr Beeten mit Seiten auf Beetgrenzen gibt es?"),
        S(["Kenarı k olan karelerden ({m} − k + 1) · ({n} − k + 1) tane vardır; k en çok {m} olabilir.", "k = 1: {=m*n}, k = 2: {=(m-1)*(n-1)}, … diye toplayalım.", "Toplam = {x}."],
          ["There are ({m} − k + 1) · ({n} − k + 1) squares of side k, with k up to {m}.", "Add k = 1: {=m*n}, k = 2: {=(m-1)*(n-1)}, …", "Total = {x}."],
          ["Es gibt ({m} − k + 1) · ({n} − k + 1) Quadrate der Seite k, k höchstens {m}.", "Addiere k = 1: {=m*n}, k = 2: {=(m-1)*(n-1)}, …", "Summe = {x}."])),
      K({ n: { min: 2, max: 6 }, x: "comb(n + 1, 2) * comb(n + 1, 2) - n * (n + 1) * (2 * n + 1) / 6", d1: "comb(n + 1, 2) * comb(n + 1, 2)", d2: "n * (n + 1) * (2 * n + 1) / 6", d3: "n * n * (n - 1)", d4: "comb(n + 1, 2) * comb(n + 1, 2) - n * n" }, ["d3 != x"],
        T("Şekildeki {n} × {n} kareli bölgede kenarları ızgara çizgileri üzerinde olan dikdörtgenlerden kaç tanesi kare değildir?",
          "In the {n} × {n} grid, how many of the rectangles with sides on grid lines are not squares?",
          "Wie viele der Rechtecke mit Seiten auf Gitterlinien im {n} × {n}-Gitter sind keine Quadrate?"),
        S(["Bütün dikdörtgenler: C({=n+1}, 2) · C({=n+1}, 2) = {=comb(n+1,2)*comb(n+1,2)}.", "Kareler: 1² + … + {n}² = {=n*(n+1)*(2*n+1)/6}.", "Kare olmayanlar = {=comb(n+1,2)*comb(n+1,2)} − {=n*(n+1)*(2*n+1)/6} = {x}."],
          ["All rectangles: C({=n+1}, 2) · C({=n+1}, 2) = {=comb(n+1,2)*comb(n+1,2)}.", "Squares: 1² + … + {n}² = {=n*(n+1)*(2*n+1)/6}.", "Non-squares = {=comb(n+1,2)*comb(n+1,2)} − {=n*(n+1)*(2*n+1)/6} = {x}."],
          ["Alle Rechtecke: C({=n+1}, 2) · C({=n+1}, 2) = {=comb(n+1,2)*comb(n+1,2)}.", "Quadrate: 1² + … + {n}² = {=n*(n+1)*(2*n+1)/6}.", "Keine Quadrate = {=comb(n+1,2)*comb(n+1,2)} − {=n*(n+1)*(2*n+1)/6} = {x}."])),
    ],
  });
})();
