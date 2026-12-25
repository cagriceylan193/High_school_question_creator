// MATEMATİK · 11. sınıf (Maarif MAT.11 Üstel Fonksiyonlar, Trigonometri): katlanarak artan nüfusta üstel model; iki
// kenar ve aradaki açıyla üçgen, paralelkenar ve dörtgen alanı (½ab sin C); sinüs teoremi ve çevrel çember yarıçapı
// (şekilli) (#282). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-nufus-sinusalan-sinusteo.js nüfusu yıl yıl çarparak, şekilleri koordinatla kurup alanı
// köşe formülüyle bularak, üçgeni açılardan kurup kenarları ölçerek bağımsız olarak hesaplar.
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
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const rad = (d) => (d * Math.PI) / 180;
  // üstel eğri: P(t) = p0 · k^(t/d), noktalar [[t, etiket]]
  const ustel = (f, p0, k, d, tmax, nok, o = {}) => {
    const s = f.svg(320, 214), y0 = 186, x0 = 52, P = (t) => p0 * Math.pow(k, t / d), m = Math.max(P(tmax), o.ikinci ? o.ikinci(tmax) : 0), X = (t) => x0 + (t / tmax) * 220, Y = (v) => y0 - (v / m) * 160;
    s.add(f.arrow(x0, y0, 312, y0, "thin"), f.arrow(x0, y0, x0, 10, "thin"), f.text(312, y0 - 8, o.gun ? L(f, "gün", "days", "Tage") : L(f, "yıl", "years", "Jahre"), { size: 10, a: "end", cls: "mut" }));
    const cz = (fn) => { const p = []; for (let i = 0; i <= 60; i++) { const t = (tmax * i) / 60; p.push([X(t), Y(fn(t))]); } return p; };
    s.add(f.polyline(cz(P), "plot"));
    if (o.ikinci) s.add(f.polyline(cz(o.ikinci), "dash"));
    nok.forEach(([t, et, fn]) => { const v = (fn || P)(t); s.add(f.dot(X(t), Y(v)), f.line(X(t), y0, X(t), Y(v), "thin"), f.text(X(t), y0 + 13, String(t), { size: 10 })); if (et) s.add(f.text(X(t) - 6, Y(v) - 10, et, { size: 11, cls: "b", a: "end", halo: true })); });
    if (o.alt) s.add(f.text(70, 22, o.alt, { size: 11, cls: "mut", a: "start" }));
    return s;
  };
  // iki kenar ve aradaki açı: tip "ucgen" | "paralel" | "dortgen"
  const acili = (f, a, b, aci, tip, et) => {
    const s = f.svg(320, 210), ca = Math.cos(rad(aci)), sa = Math.sin(rad(aci));
    let pts;
    if (tip === "paralel") pts = [[0, 0], [a, 0], [a + b * ca, b * sa], [b * ca, b * sa]];
    else if (tip === "dortgen") pts = [[-a * 0.45, 0], [b * 0.6 * ca, b * 0.6 * sa], [a * 0.55, 0], [-b * 0.4 * ca, -b * 0.4 * sa]];
    else pts = [[0, 0], [a, 0], [b * ca, b * sa]];
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
    const sc = Math.min((tip === "dortgen" ? 200 : 240) / (mxx - mnx), (tip === "dortgen" ? 120 : 140) / (mxy - mny || 1)), P = (p) => [160 + (p[0] - (mnx + mxx) / 2) * sc, 100 - (p[1] - (mny + mxy) / 2) * sc], Q = pts.map(P);
    s.add(f.poly(Q, "liq"), f.poly(Q, "ln"));
    if (tip === "dortgen") {
      s.add(f.line(Q[0][0], Q[0][1], Q[2][0], Q[2][1], "dash"), f.line(Q[1][0], Q[1][1], Q[3][0], Q[3][1], "dash"));
      const O = P([0, 0]); s.add(f.path(`M${O[0] + 20},${O[1]} A20,20 0 0,0 ${O[0] + 20 * ca},${O[1] - 20 * sa}`, "thin"), f.text(O[0] + 28, O[1] - 10, aci + "°", { size: 11, cls: "b", a: "start", halo: true }));
      s.add(f.text(160, 204, L(f, "köşegenler: ", "diagonals: ", "Diagonalen: ") + et.a + ", " + et.b, { size: 12, cls: "b" }));
    } else {
      const O = Q[0]; s.add(f.path(`M${O[0] + 22},${O[1]} A22,22 0 0,0 ${O[0] + 22 * ca},${O[1] - 22 * sa}`, "thin"), f.text(O[0] + 30 * Math.cos(rad(aci / 2)) + 4, O[1] - 30 * Math.sin(rad(aci / 2)), aci + "°", { size: 11, cls: "b", a: "start", halo: true }));
      s.add(f.text((Q[0][0] + Q[1][0]) / 2, Q[0][1] + 16, et.a, { size: 12, cls: "b" }));
      const U = tip === "paralel" ? Q[3] : Q[2]; s.add(f.text((O[0] + U[0]) / 2 - 10, (O[1] + U[1]) / 2, et.b, { size: 12, cls: "b", a: "end", halo: true }));
    }
    if (et.alt) s.add(f.text(308, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // açılardan üçgen: A, B açıları; kenar etiketleri a = BC, b = AC
  const sinUcgen = (f, A, B, et) => {
    const s = f.svg(320, 214), C = 180 - A - B, c = 1, b = (c * Math.sin(rad(B))) / Math.sin(rad(C)), Cx = b * Math.cos(rad(A)), Cy = b * Math.sin(rad(A));
    const R = 1 / (2 * Math.sin(rad(C))), Oy = Math.sqrt(Math.max(0, R * R - 0.25)) * (C < 90 ? 1 : -1);
    let mnx = Math.min(0, Cx), mxx = Math.max(1, Cx), mny = 0, mxy = Cy;
    if (et.cember) { mnx = Math.min(mnx, 0.5 - R); mxx = Math.max(mxx, 0.5 + R); mny = Math.min(mny, Oy - R); mxy = Math.max(mxy, Oy + R); }
    const sc = Math.min(230 / (mxx - mnx), (et.cember ? 160 : 130) / (mxy - mny)), P = (x, y) => [160 + (x - (mnx + mxx) / 2) * sc, (et.cember ? 112 : 105) - (y - (mny + mxy) / 2) * sc];
    const PA = P(0, 0), PB = P(1, 0), PC = P(Cx, Cy);
    if (et.cember) { const O = P(0.5, Oy); s.add(f.circle(O[0], O[1], R * sc, "dash")); }
    s.add(f.poly([PA, PB, PC], "liq"), f.poly([PA, PB, PC], "ln"));
    s.add(f.text(PA[0] - 8, PA[1] + 4, "A", { size: 12, cls: "b", a: "end" }), f.text(PB[0] + 8, PB[1] + 4, "B", { size: 12, cls: "b", a: "start" }), f.text(PC[0], PC[1] - 10, "C", { size: 12, cls: "b" }));
    s.add(f.text(PA[0] + 34, PA[1] - 8, A + "°", { size: 11, cls: "b", a: "start", halo: true }), f.text(PB[0] - 34, PB[1] - 8, et.bq ? "?" : B + "°", { size: 11, cls: "b", a: "end", halo: true }));
    if (et.a) s.add(f.text((PB[0] + PC[0]) / 2 + 10, (PB[1] + PC[1]) / 2, et.a, { size: 12, cls: "b", a: "start", halo: true }));
    if (et.b) s.add(f.text((PA[0] + PC[0]) / 2 - 10, (PA[1] + PC[1]) / 2, et.b, { size: 12, cls: "b", a: "end", halo: true }));
    if (et.alt) s.add(f.text(308, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };

  const SEKIL = {
    "mat-11-ustel-nufus": [
      (v, f) => ustel(f, v.P0, 2, v.d, v.n * v.d, [[0, String(v.P0)], [v.d, String(2 * v.P0)], [v.n * v.d, "?"]], { alt: L(f, "her " + v.d + " yılda × 2", "× 2 every " + v.d + " years", "alle " + v.d + " Jahre × 2") }),
      (v, f) => ustel(f, v.P0, 2, v.d, v.n * v.d, [[0, String(v.P0)], [v.d, String(2 * v.P0)]], { alt: L(f, "hedef: " + v.N, "target: " + v.N, "Ziel: " + v.N) }),
      (v, f) => ustel(f, v.P0, 3, v.d, v.n * v.d, [[0, String(v.P0)], [v.d, String(3 * v.P0)], [v.n * v.d, "?"]], { gun: true, alt: L(f, "her " + v.d + " günde × 3", "× 3 every " + v.d + " days", "alle " + v.d + " Tage × 3") }),
      (v, f) => ustel(f, v.P0, 2, v.d, 2 * v.m * v.d, [[0, "A"]], { ikinci: (t) => v.P0 * Math.pow(2, v.m) * Math.pow(2, t / (2 * v.d)), alt: L(f, "ne zaman eşit?", "when equal?", "wann gleich?") }),
      (v, f) => ustel(f, v.a, v.b, 1, 3, [[0, String(v.a)], [1, String(v.a * v.b)], [3, "?"]], { alt: "P(t) = a · b^t" }),
    ],
    "mat-11-ucgen-alan-sinus": [
      (v, f) => acili(f, v.a, v.b, 30, "ucgen", { a: v.a + " cm", b: v.b + " cm", alt: L(f, "alan = ?", "area = ?", "Fläche = ?") }),
      (v, f) => acili(f, v.a, v.b, 30, "ucgen", { a: v.a + " cm", b: "?", alt: L(f, "alan " + v.A + " cm²", "area " + v.A + " cm²", "Fläche " + v.A + " cm²") }),
      (v, f) => acili(f, v.a, v.b, 30, "paralel", { a: v.a + " cm", b: v.b + " cm", alt: L(f, "alan = ?", "area = ?", "Fläche = ?") }),
      (v, f) => acili(f, v.e, v.g, 30, "dortgen", { a: v.e + " cm", b: v.g + " cm", alt: L(f, "alan = ?", "area = ?", "Fläche = ?") }),
      (v, f) => acili(f, v.a, v.b, 90, "ucgen", { a: v.a + " cm", b: v.b + " cm", alt: L(f, "en büyük alan = ?", "greatest area = ?", "größte Fläche = ?") }),
    ],
    "mat-11-sinus-teoremi": [
      (v, f) => sinUcgen(f, v.A, v.B, { a: String(v.a), b: "?" }),
      (v, f) => sinUcgen(f, v.A, v.B, { a: String(v.a), cember: true, alt: "R = ?" }),
      (v, f) => sinUcgen(f, v.A, v.B, { a: String(v.a), b: String(v.b), bq: true, alt: "sin B = ?" }),
      (v, f) => sinUcgen(f, v.A, v.B, { a: "?", b: "?", alt: "|BC| : |AC| = ?" }),
      (v, f) => sinUcgen(f, v.A, v.B, { a: "?", b: v.b + " km" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));
  const YIL = { tr: "yıl", en: "years", de: "Jahre" };

  // ---------- 1) Üstel nüfus ----------
  const NF = { aa: { min: 1, max: 9 }, P0: "1000 * aa", d: { min: 5, max: 20 }, n: { min: 2, max: 5 } };
  add({
    id: "mat-11-ustel-nufus", topic: "mat-logaritma", level: 1,
    ...K({ ...NF, x: "P0 * pow(2, n)", d1: "P0 * 2 * n", d2: "P0 * pow(2, n + 1)", d3: "P0 * pow(2, n - 1)", d4: "P0 * (n + 1)" }, [],
      T("Nüfusu {P0} olan bir kasabanın nüfusu her {d} yılda bir iki katına çıkıyor (şekil). {=n*d} yıl sonra kasabanın nüfusu kaç olur?",
        "A town of {P0} people doubles its population every {d} years (figure). What will the population be after {=n*d} years?",
        "Eine Kleinstadt mit {P0} Einwohnern verdoppelt ihre Bevölkerung alle {d} Jahre (Abbildung). Wie viele Einwohner hat sie nach {=n*d} Jahren?"),
      S(["Model: P(t) = {P0} · 2^(t/{d}).", "{=n*d} yılda {=n*d} ÷ {d} = {n} kez ikiye katlanır.", "P = {P0} · 2^{n} = {x}."],
        ["Model: P(t) = {P0} · 2^(t/{d}).", "In {=n*d} years it doubles {=n*d} ÷ {d} = {n} times.", "P = {P0} · 2^{n} = {x}."],
        ["Modell: P(t) = {P0} · 2^(t/{d}).", "In {=n*d} Jahren verdoppelt sie sich {=n*d} ÷ {d} = {n}-mal.", "P = {P0} · 2^{n} = {x}."])),
    // Kurgular: t yıl sonra, hedefe kaç yıl, üçe katlanma, iki kentin eşitlenmesi, iki noktadan model
    scenarios: [
      {},
      K({ ...NF, N: "P0 * pow(2, n)", x: "n * d", d1: "n", d2: "(n + 1) * d", d3: "pow(2, n) * d", d4: "(n - 1) * d" }, [],
        T("Bir kentin nüfusu {P0} iken her {d} yılda bir iki katına çıkmaktadır (şekil). Nüfus kaç yıl sonra {N} olur?",
          "A city of {P0} doubles its population every {d} years (figure). After how many years will the population be {N}?",
          "Eine Stadt mit {P0} Einwohnern verdoppelt sich alle {d} Jahre (Abbildung). Nach wie vielen Jahren hat sie {N} Einwohner?"),
        S(["{P0} · 2^(t/{d}) = {N} ⇒ 2^(t/{d}) = {=pow(2,n)} = 2^{n}.", "t / {d} = {n}.", "t = {x} yıl."],
          ["{P0} · 2^(t/{d}) = {N} ⇒ 2^(t/{d}) = {=pow(2,n)} = 2^{n}.", "t / {d} = {n}.", "t = {x} years."],
          ["{P0} · 2^(t/{d}) = {N} ⇒ 2^(t/{d}) = {=pow(2,n)} = 2^{n}.", "t / {d} = {n}.", "t = {x} Jahre."]), { unit: YIL }),
      K({ ...NF, n: { min: 2, max: 4 }, x: "P0 * pow(3, n)", d1: "P0 * 3 * n", d2: "P0 * pow(2, n)", d3: "P0 * pow(3, n - 1)", d4: "P0 * pow(3, n + 1)" }, [],
        T("Bir arı kolonisindeki arı sayısı {P0} iken her {d} günde üç katına çıkıyor (şekil). {=n*d} gün sonra kolonide kaç arı olur?",
          "A bee colony of {P0} triples every {d} days (figure). How many bees will there be after {=n*d} days?",
          "Ein Bienenvolk mit {P0} Bienen verdreifacht sich alle {d} Tage (Abbildung). Wie viele Bienen sind es nach {=n*d} Tagen?"),
        S(["Model: {P0} · 3^(t/{d}).", "{=n*d} günde {n} kez üçe katlanır.", "{P0} · 3^{n} = {x}."],
          ["Model: {P0} · 3^(t/{d}).", "In {=n*d} days it triples {n} times.", "{P0} · 3^{n} = {x}."],
          ["Modell: {P0} · 3^(t/{d}).", "In {=n*d} Tagen verdreifacht es sich {n}-mal.", "{P0} · 3^{n} = {x}."])),
      K({ aa: { min: 1, max: 9 }, P0: "1000 * aa", d: { min: 4, max: 12 }, m: { min: 1, max: 3 }, PB: "P0 * pow(2, m)", x: "2 * m * d", d1: "m * d", d2: "4 * m * d", d3: "2 * d", d4: "2 * m * d + d" }, [],
        T("A kentinin nüfusu {P0} olup her {d} yılda bir, B kentinin nüfusu ise {PB} olup her {=2*d} yılda bir iki katına çıkıyor (şekil). Kaç yıl sonra iki kentin nüfusu eşit olur?",
          "City A has {P0} people and doubles every {d} years; city B has {PB} people and doubles every {=2*d} years (figure). After how many years are the populations equal?",
          "Stadt A hat {P0} Einwohner und verdoppelt sich alle {d} Jahre; Stadt B hat {PB} Einwohner und verdoppelt sich alle {=2*d} Jahre (Abbildung). Nach wie vielen Jahren sind beide gleich groß?"),
        S(["{P0} · 2^(t/{d}) = {PB} · 2^(t/{=2*d}).", "2^(t/{d} − t/{=2*d}) = {=pow(2,m)} ⇒ t/{=2*d} = {m}.", "t = {x} yıl."],
          ["{P0} · 2^(t/{d}) = {PB} · 2^(t/{=2*d}).", "2^(t/{d} − t/{=2*d}) = {=pow(2,m)} ⇒ t/{=2*d} = {m}.", "t = {x} years."],
          ["{P0} · 2^(t/{d}) = {PB} · 2^(t/{=2*d}).", "2^(t/{d} − t/{=2*d}) = {=pow(2,m)} ⇒ t/{=2*d} = {m}.", "t = {x} Jahre."]), { unit: YIL, level: 3 }),
      K({ c: { min: 1, max: 9 }, a: "100 * c", b: { min: 2, max: 4 }, x: "a * pow(b, 3)", d1: "a * 3 * b", d2: "a * b * b", d3: "a * pow(b, 4)", d4: "a + 3 * (a * b - a)" }, [],
        T("Bir bitkinin yaprak sayısı P(t) = a · b^t biçiminde artıyor ve grafiği şekildedir: P(0) = {a}, P(1) = {=a*b}. Buna göre P(3) kaçtır?",
          "The number of leaves on a plant grows as P(t) = a · b^t; the graph shows P(0) = {a} and P(1) = {=a*b}. What is P(3)?",
          "Die Blattzahl einer Pflanze wächst nach P(t) = a · b^t; der Graph zeigt P(0) = {a} und P(1) = {=a*b}. Wie groß ist P(3)?"),
        S(["P(0) = a = {a}.", "P(1) = {a} · b = {=a*b} ⇒ b = {b}.", "P(3) = {a} · {b}³ = {x}."],
          ["P(0) = a = {a}.", "P(1) = {a} · b = {=a*b} ⇒ b = {b}.", "P(3) = {a} · {b}³ = {x}."],
          ["P(0) = a = {a}.", "P(1) = {a} · b = {=a*b} ⇒ b = {b}.", "P(3) = {a} · {b}³ = {x}."]), { level: 2 }),
    ],
  });

  // ---------- 2) Sinüsle alan ----------
  const AL = { a: { min: 4, max: 20 }, b: { min: 4, max: 20 } };
  const CM2 = "cm²";
  add({
    id: "mat-11-ucgen-alan-sinus", topic: "mat-trigonometri", level: 1,
    ...K({ ...AL, x: "a * b / 4", d1: "a * b / 2", d2: "a * b", d3: "a * b / 4 + a", d4: "a * b / 8" }, ["round(a * b / 4) == a * b / 4", "a != b"],
      T("Şekildeki üçgende iki kenar {a} cm ve {b} cm, bu kenarlar arasındaki açı 30°'dir. Üçgenin alanı kaç cm²'dir?",
        "In the triangle two sides are {a} cm and {b} cm, and the angle between them is 30°. What is the area of the triangle, in cm²?",
        "Im Dreieck sind zwei Seiten {a} cm und {b} cm lang, der eingeschlossene Winkel beträgt 30°. Wie groß ist die Fläche, in cm²?"),
      S(["İki kenar ve aradaki açı biliniyorsa: Alan = ½ · a · b · sin C.", "sin 30° = 1/2.", "Alan = ½ · {a} · {b} · ½ = {x} cm²."],
        ["With two sides and the included angle: Area = ½ · a · b · sin C.", "sin 30° = 1/2.", "Area = ½ · {a} · {b} · ½ = {x} cm²."],
        ["Mit zwei Seiten und eingeschlossenem Winkel: Fläche = ½ · a · b · sin γ.", "sin 30° = 1/2.", "Fläche = ½ · {a} · {b} · ½ = {x} cm²."]), { unit: CM2 }),
    // Kurgular: üçgen alanı, alandan kenar, paralelkenar, köşegenlerle dörtgen, en büyük alan
    scenarios: [
      {},
      K({ ...AL, A: "a * b / 4", x: "b", d1: "b / 2", d2: "a", d3: "b + 2", d4: "2 * b" }, ["round(a * b / 4) == a * b / 4", "a != b"],
        T("Bir üçgenin alanı {A} cm²'dir. Bu üçgenin bir kenarı {a} cm ve bu kenarla ikinci kenar arasındaki açı 30° olduğuna göre ikinci kenar kaç cm'dir?",
          "A triangle has an area of {A} cm². One side is {a} cm, and the angle between it and a second side is 30°. How long is the second side, in cm?",
          "Ein Dreieck hat {A} cm² Fläche. Eine Seite ist {a} cm lang, der Winkel zwischen ihr und einer zweiten Seite beträgt 30°. Wie lang ist die zweite Seite, in cm?"),
        S(["{A} = ½ · {a} · b · sin 30° = {a} · b / 4.", "b = 4 · {A} / {a}.", "b = {x} cm."],
          ["{A} = ½ · {a} · b · sin 30° = {a} · b / 4.", "b = 4 · {A} / {a}.", "b = {x} cm."],
          ["{A} = ½ · {a} · b · sin 30° = {a} · b / 4.", "b = 4 · {A} / {a}.", "b = {x} cm."]), { unit: "cm" }),
      K({ ...AL, x: "a * b / 2", d1: "a * b / 4", d2: "a * b", d3: "2 * (a + b)", d4: "a * b / 2 + a" }, ["round(a * b / 2) == a * b / 2", "a != b"],
        T("Şekildeki paralelkenarın kenarları {a} cm ve {b} cm, bu kenarlar arasındaki dar açı 30°'dir. Paralelkenarın alanı kaç cm²'dir?",
          "The parallelogram has sides {a} cm and {b} cm with an acute angle of 30° between them. What is its area, in cm²?",
          "Das Parallelogramm hat die Seiten {a} cm und {b} cm mit einem spitzen Winkel von 30°. Wie groß ist seine Fläche, in cm²?"),
        S(["Köşegen paralelkenarı iki eş üçgene ayırır.", "Bir üçgen: ½ · {a} · {b} · sin 30° = {=a*b/4}.", "Alan = 2 · {=a*b/4} = {x} cm²."],
          ["A diagonal splits the parallelogram into two congruent triangles.", "One triangle: ½ · {a} · {b} · sin 30° = {=a*b/4}.", "Area = 2 · {=a*b/4} = {x} cm²."],
          ["Eine Diagonale teilt das Parallelogramm in zwei kongruente Dreiecke.", "Ein Dreieck: ½ · {a} · {b} · sin 30° = {=a*b/4}.", "Fläche = 2 · {=a*b/4} = {x} cm²."]), { unit: CM2 }),
      K({ e: { min: 6, max: 24 }, g: { min: 6, max: 24 }, x: "e * g / 4", d1: "e * g / 2", d2: "e * g", d3: "e + g", d4: "e * g / 8" }, ["round(e * g / 4) == e * g / 4", "e != g"],
        T("Şekildeki dörtgenin köşegenleri {e} cm ve {g} cm uzunluğunda olup birbirini 30°'lik açıyla kesiyor. Dörtgenin alanı kaç cm²'dir?",
          "The diagonals of the quadrilateral are {e} cm and {g} cm long and cross at an angle of 30°. What is the area of the quadrilateral, in cm²?",
          "Die Diagonalen des Vierecks sind {e} cm und {g} cm lang und schneiden sich unter 30°. Wie groß ist die Fläche des Vierecks, in cm²?"),
        S(["Köşegenleri e ve f, aralarındaki açı α olan dörtgende Alan = ½ · e · f · sin α.", "Alan = ½ · {e} · {g} · ½.", "Alan = {x} cm²."],
          ["For a quadrilateral with diagonals e and f crossing at angle α: Area = ½ · e · f · sin α.", "Area = ½ · {e} · {g} · ½.", "Area = {x} cm²."],
          ["Für ein Viereck mit Diagonalen e und f, die sich unter α schneiden: Fläche = ½ · e · f · sin α.", "Fläche = ½ · {e} · {g} · ½.", "Fläche = {x} cm²."]), { unit: CM2, level: 2 }),
      K({ ...AL, x: "a * b / 2", d1: "a * b / 4", d2: "a * b", d3: "(a + b) * (a + b) / 4", d4: "a * b / 2 + 1" }, ["round(a * b / 2) == a * b / 2", "a != b"],
        T("İki kenarı {a} cm ve {b} cm olan üçgenlerde bu kenarlar arasındaki açı değiştirilebiliyor. Bu üçgenlerin alanı en çok kaç cm² olabilir?",
          "In triangles with two sides {a} cm and {b} cm, the angle between these sides can vary. What is the greatest possible area, in cm²?",
          "Bei Dreiecken mit zwei Seiten {a} cm und {b} cm kann der eingeschlossene Winkel variieren. Wie groß kann die Fläche höchstens sein, in cm²?"),
        S(["Alan = ½ · {a} · {b} · sin C; sin C en çok 1 olur.", "sin C = 1 iken C = 90° (şekildeki dik üçgen).", "En büyük alan = ½ · {a} · {b} = {x} cm²."],
          ["Area = ½ · {a} · {b} · sin C; sin C is at most 1.", "sin C = 1 when C = 90° (the right triangle shown).", "Greatest area = ½ · {a} · {b} = {x} cm²."],
          ["Fläche = ½ · {a} · {b} · sin γ; sin γ ist höchstens 1.", "sin γ = 1 bei γ = 90° (das abgebildete rechtwinklige Dreieck).", "Größte Fläche = ½ · {a} · {b} = {x} cm²."]), { unit: CM2, level: 2 }),
    ],
  });

  // ---------- 3) Sinüs teoremi ----------
  const ST = { i: { min: 1, max: 6 }, A: "pick(i, 30, 37, 53, 30, 37, 53)", B: "pick(i, 37, 30, 30, 53, 53, 37)", sA: "pick(i, 0.5, 0.6, 0.8, 0.5, 0.6, 0.8)", sB: "pick(i, 0.6, 0.5, 0.5, 0.8, 0.8, 0.6)", t: { min: 1, max: 6 }, a: "pick(i, 5, 6, 8, 5, 3, 4) * t", b: "pick(i, 6, 5, 5, 8, 4, 3) * t" };
  const NOT = T(" (sin 37° = 0,6, sin 53° = 0,8 alınız.)", " (sin 37° = 0.6, sin 53° = 0.8)", " (sin 37° = 0,6, sin 53° = 0,8)");
  const ek = (t) => T(t.tr + NOT.tr, t.en + NOT.en, t.de + NOT.de);
  add({
    id: "mat-11-sinus-teoremi", topic: "mat-trigonometri", level: 2,
    ...K({ ...ST, x: "b", d1: "a", d2: "a + b", d3: "b + t", d4: "2 * b" }, [],
      ek(T("Şekildeki ABC üçgeninde m(A) = {A}°, m(B) = {B}° ve |BC| = {a} birimdir. |AC| kaç birimdir?",
        "In triangle ABC, angle A = {A}°, angle B = {B}° and |BC| = {a} units. How long is |AC|?",
        "Im Dreieck ABC ist α = {A}°, β = {B}° und |BC| = {a} Einheiten. Wie lang ist |AC|?")),
      S(["Sinüs teoremi: |BC| / sin A = |AC| / sin B.", "{a} / sin {A}° = |AC| / sin {B}°.", "|AC| = {x}."],
        ["Law of sines: |BC| / sin A = |AC| / sin B.", "{a} / sin {A}° = |AC| / sin {B}°.", "|AC| = {x}."],
        ["Sinussatz: |BC| / sin α = |AC| / sin β.", "{a} / sin {A}° = |AC| / sin {B}°.", "|AC| = {x}."])),
    // Kurgular: eksik kenar, çevrel çember yarıçapı, açının sinüsü, kenarlar oranı, deniz feneri uzaklığı
    scenarios: [
      {},
      K({ ...ST, R: "pick(i, 5, 5, 5, 5, 2.5, 2.5) * t", x: "R", d1: "2 * R", d2: "a", d3: "R / 2", d4: "R + t" }, [],
        ek(T("ABC üçgeninde m(A) = {A}° ve |BC| = {a} birimdir. Üçgenin çevrel çemberinin (şekilde kesikli) yarıçapı kaç birimdir?",
          "In triangle ABC, angle A = {A}° and |BC| = {a} units. What is the radius of its circumcircle (dashed), in units?",
          "Im Dreieck ABC ist α = {A}° und |BC| = {a} Einheiten. Wie groß ist der Umkreisradius (gestrichelt), in Einheiten?")),
        S(["Genişletilmiş sinüs teoremi: |BC| / sin A = 2R.", "2R = {a} / sin {A}°.", "R = {x}."],
          ["Extended law of sines: |BC| / sin A = 2R.", "2R = {a} / sin {A}°.", "R = {x}."],
          ["Erweiterter Sinussatz: |BC| / sin α = 2R.", "2R = {a} / sin {A}°.", "R = {x}."])),
      K({ ...ST, x: "sB", d1: "sA", d2: "1 - sB", d3: "sB / 2", d4: "b / a" }, ["b / a != 1"],
        ek(T("Şekildeki ABC üçgeninde |BC| = {a}, |AC| = {b} ve m(A) = {A}°'dir. sin B kaçtır?",
          "In triangle ABC, |BC| = {a}, |AC| = {b} and angle A = {A}°. What is sin B?",
          "Im Dreieck ABC ist |BC| = {a}, |AC| = {b} und α = {A}°. Wie groß ist sin β?")),
        S(["|BC| / sin A = |AC| / sin B.", "sin B = |AC| · sin A / |BC| = {b} · sin {A}° / {a}.", "sin B = {=x:k}."],
          ["|BC| / sin A = |AC| / sin B.", "sin B = |AC| · sin A / |BC| = {b} · sin {A}° / {a}.", "sin B = {=x:k}."],
          ["|BC| / sin α = |AC| / sin β.", "sin β = |AC| · sin α / |BC| = {b} · sin {A}° / {a}.", "sin β = {=x:k}."]), { kesir: true }),
      K({ ...ST, x: "sA / sB", d1: "sB / sA", d2: "sA", d3: "sB", d4: "(sA + sB) / 2" }, [],
        ek(T("Şekildeki ABC üçgeninde m(A) = {A}° ve m(B) = {B}°'dir. |BC| / |AC| oranı kaçtır?",
          "In triangle ABC, angle A = {A}° and angle B = {B}°. What is the ratio |BC| / |AC|?",
          "Im Dreieck ABC ist α = {A}° und β = {B}°. Wie groß ist das Verhältnis |BC| / |AC|?")),
        S(["Sinüs teoremi: kenarlar, karşılarındaki açıların sinüsleriyle orantılıdır.", "|BC| / |AC| = sin A / sin B = sin {A}° / sin {B}°.", "Oran = {=x:k}."],
          ["Law of sines: sides are proportional to the sines of the opposite angles.", "|BC| / |AC| = sin A / sin B = sin {A}° / sin {B}°.", "Ratio = {=x:k}."],
          ["Sinussatz: Seiten verhalten sich wie die Sinus der Gegenwinkel.", "|BC| / |AC| = sin α / sin β = sin {A}° / sin {B}°.", "Verhältnis = {=x:k}."]), { kesir: true }),
      K({ ...ST, x: "a", d1: "b", d2: "a + b", d3: "a + t", d4: "2 * a" }, [],
        ek(T("Kıyıdaki A ve B gözlem noktalarından bir deniz fenerine (C) bakılıyor. Şekildeki gibi m(A) = {A}°, m(B) = {B}° ve A noktasının fenere uzaklığı {b} km'dir. B noktasının fenere uzaklığı kaç km'dir?",
          "From points A and B on the shore, a lighthouse C is sighted. As shown, angle A = {A}°, angle B = {B}°, and A is {b} km from the lighthouse. How far is B from the lighthouse, in km?",
          "Von den Punkten A und B an der Küste aus sieht man einen Leuchtturm C. Wie abgebildet ist α = {A}°, β = {B}°, und A ist {b} km vom Leuchtturm entfernt. Wie weit ist B vom Leuchtturm entfernt, in km?")),
        S(["|BC| / sin A = |AC| / sin B.", "|BC| = {b} · sin {A}° / sin {B}°.", "|BC| = {x} km."],
          ["|BC| / sin A = |AC| / sin B.", "|BC| = {b} · sin {A}° / sin {B}°.", "|BC| = {x} km."],
          ["|BC| / sin α = |AC| / sin β.", "|BC| = {b} · sin {A}° / sin {B}°.", "|BC| = {x} km."]), { unit: "km" }),
    ],
  });
})();
