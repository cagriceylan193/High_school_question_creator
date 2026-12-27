// MATEMATİK · 9. sınıf (#306): mutlak değerle iki adımlı problemler, V grafikleri üzerine yargılar ve açık uçlu
// doğrusal dönüşüm soruları. Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için
// özgün yazılmıştır; tools/solvers-matematik-9-mutlak-fonksiyon-zor.js kökleri tarayarak, alanı ağ üzerinde sayarak,
// kuralları verilen noktalardan yeniden kurarak bağımsız hesaplar.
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
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  // ---------- ölçekli koordinat düzlemi ----------
  // o: { X: [x1, x2], Y: [y1, y2] (0 içerilir), ax, ay, xad, yad, dolgu: [[x, y]…], cizgi: [{ p, cls, ad, adP }], nok: [[x, y]], tx, ty }
  const adim = (m, n) => [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find((a) => m / a <= n) || 1000;
  const sira = (list) => [...list].filter((v, i, a) => a.indexOf(v) === i).sort((p, q) => p - q);
  const grafik = (f, o) => {
    const [x1, x2] = o.X, [y1, y2] = o.Y, W = 256, H = 164, s = f.svg(330, 232);
    const P = (x, y) => [44 + (W * (x - x1)) / (x2 - x1), 196 - (H * (y - y1)) / (y2 - y1)];
    const O = P(0, 0);
    if (o.dolgu) s.add(f.poly(o.dolgu.map((p) => P(...p)), "liq"));
    for (let x = Math.ceil(x1 / o.ax) * o.ax; x <= x2 + 1e-9; x += o.ax) s.add(f.line(...P(x, y1), ...P(x, y2), "grid"));
    for (let y = Math.ceil(y1 / o.ay) * o.ay; y <= y2 + 1e-9; y += o.ay) s.add(f.line(...P(x1, y), ...P(x2, y), "grid"));
    s.add(f.arrow(P(x1, 0)[0], O[1], P(x2, 0)[0] + 12, O[1], "thin", 7), f.arrow(O[0], P(0, y1)[1], O[0], P(0, y2)[1] - 14, "thin", 7));
    s.add(f.text(O[0] + 6, 12, o.yad || "y", { size: 11, a: "start" }), f.text(P(x2, 0)[0] + 14, O[1] + 26, o.xad || "x", { size: 11, a: "end" }), f.text(O[0] - 8, O[1] + 9, "O", { size: 9, cls: "mut" }));
    for (const x of o.tx || []) if (x !== 0) s.add(f.line(P(x, 0)[0], O[1] - 3, P(x, 0)[0], O[1] + 3, "thin"), f.text(P(x, 0)[0], O[1] + 11, f.n(x).replace("-", "−"), { size: 10, halo: true }));
    for (const y of o.ty || []) if (y !== 0) s.add(f.line(O[0] - 3, P(0, y)[1], O[0] + 3, P(0, y)[1], "thin"), f.text(O[0] - 6, P(0, y)[1], f.n(y).replace("-", "−"), { size: 10, a: "end", halo: true }));
    for (const c of o.cizgi) for (let i = 1; i < c.p.length; i++) s.add(f.line(...P(...c.p[i - 1]), ...P(...c.p[i]), c.cls || "ln thick"));
    for (const c of o.cizgi) if (c.ad) s.add(yaz(f, ...P(...c.adP), c.ad, { size: 11 }));
    for (const [x, y] of o.nok || []) s.add(f.circle(...P(x, y), 3, "dot"));
    return s;
  };
  // ---------- 1) Mutlak değer: iki adım ----------
  add({
    id: "mat-9-mutlak-iki-adim", topic: "mat-mutlak", level: 3,
    ...K({ a: { min: 2, max: 12 }, D: { min: 10, max: 24 }, p: { min: 2, max: 5 }, dq: { min: 1, max: 6 }, t: { min: 1, max: 20 }, q: "p + dq", b: "a + D", k: "q * D - dq * t", u: "(k + q * D) / (p + q)",
      x: "2 * a + t + u", d1: "a + u", d2: "a + b", d3: "t + u", d4: "a + t" }, ["t < D", "u % 1 == 0", "k % 10 == 0"],
      T("Düz bir yolun {a}. kilometresinde A deposu, {b}. kilometresinde B deposu vardır. Yol üzerindeki bir mağazaya her depodan bir araç gönderiliyor. A aracının ücreti kilometre başına {p} TL, B aracının ücreti kilometre başına {q} TL'dir ve toplam ücret {k} TL olmuştur. Mağazanın bulunabileceği kilometrelerin toplamı kaçtır?",
        "Depot A is at kilometre {a} and depot B at kilometre {b} of a straight road. Each depot sends a vehicle to a shop on the road. Vehicle A costs {p} TL per km, vehicle B {q} TL per km, and the total cost is {k} TL. What is the sum of the possible kilometre positions of the shop?",
        "An einer geraden Straße liegt Lager A bei Kilometer {a} und Lager B bei Kilometer {b}. Jedes Lager schickt ein Fahrzeug zu einem Geschäft an der Straße. Fahrzeug A kostet {p} TL pro km, Fahrzeug B {q} TL pro km; zusammen sind es {k} TL. Wie groß ist die Summe der möglichen Kilometerangaben des Geschäfts?"),
      T(["x. kilometre için {p}·|x − {a}| + {q}·|x − {b}| = {k} olur.", "Depoların arasında: {p}(x − {a}) + {q}({b} − x) = {k} eşitliğinden x = {=a+t}.", "B'nin ilerisinde: {p}(x − {a}) + {q}(x − {b}) = {k} eşitliğinden x = {=a+u}; toplam {x}."],
        ["For kilometre x: {p}·|x − {a}| + {q}·|x − {b}| = {k}.", "Between the depots: {p}(x − {a}) + {q}({b} − x) = {k} gives x = {=a+t}.", "Beyond B: {p}(x − {a}) + {q}(x − {b}) = {k} gives x = {=a+u}; the sum is {x}."],
        ["Für Kilometer x gilt {p}·|x − {a}| + {q}·|x − {b}| = {k}.", "Zwischen den Lagern: {p}(x − {a}) + {q}({b} − x) = {k} ergibt x = {=a+t}.", "Hinter B: {p}(x − {a}) + {q}(x − {b}) = {k} ergibt x = {=a+u}; die Summe ist {x}."])),
    scenarios: [
      {},
      K({ a: { min: 4, max: 8 }, d: { values: [2, 4, 6] }, m: { min: 1, max: 4 }, b: "a + d", c: "d + 2 * m", x: "(c * c - d * d) / 2", d1: "c * c / 2", d2: "c * c - d * d", d3: "(c - d) * (c - d) / 2", d4: "c * d / 2" }, ["a >= m + 1"],
        T("Şekilde f(x) = |x − {a}| ve g(x) = {c} − |x − {b}| fonksiyonlarının grafikleri verilmiştir. Bu iki grafiğin arasında kalan boyalı kapalı bölgenin alanı kaç birimkaredir?",
          "The figure shows the graphs of f(x) = |x − {a}| and g(x) = {c} − |x − {b}|. What is the area of the shaded region enclosed between the two graphs, in square units?",
          "Die Abbildung zeigt die Graphen von f(x) = |x − {a}| und g(x) = {c} − |x − {b}|. Wie groß ist die gefärbte Fläche zwischen den Graphen in Flächeneinheiten?"),
        T(["Kesişimler: x = {=a-m} ve x = {=b+m} (ordinatlar {m} ve {=d+m}); diğer köşeler ({a}, 0) ve ({b}, {c}).", "Kenarlar eğimi 1 ve −1 olduğundan bölge dikdörtgendir: kenarları {m}·√2 ve {=d+m}·√2.", "Alan = 2 · {m} · {=d+m} = {x} birimkare."],
          ["The graphs meet at x = {=a-m} and x = {=b+m} (heights {m} and {=d+m}); the other corners are ({a}, 0) and ({b}, {c}).", "The sides have slopes 1 and −1, so it is a rectangle with sides {m}·√2 and {=d+m}·√2.", "Area = 2 · {m} · {=d+m} = {x} square units."],
          ["Schnittpunkte bei x = {=a-m} und x = {=b+m} (Höhen {m} und {=d+m}); die anderen Ecken sind ({a}, 0) und ({b}, {c}).", "Die Seiten haben die Steigungen 1 und −1, also ein Rechteck mit {m}·√2 und {=d+m}·√2.", "Fläche = 2 · {m} · {=d+m} = {x} Flächeneinheiten."])),
      K({ a: { min: 20, max: 30 }, p: { min: 8, max: 12 }, r: { min: 2, max: 4 }, e: { min: -5, max: 5 }, b: "a + e", x: "(2 * p + 1) * a - (2 * r - 1) * b", d1: "(2 * p + 1) * a - (2 * r + 1) * b", d2: "(2 * p + 1) * a", d3: "(2 * r - 1) * b", d4: "(2 * p + 1) - (2 * r - 1)" }, ["b - r > a - p", "b + r < a + p", "e != 0"],
        T("Bir yürüyüş yolunda x, başlangıçtan uzaklığı metre cinsinden gösteriyor. Fener |x − {a}| ≤ {p} eşitsizliğini sağlayan noktaları aydınlatıyor; |x − {b}| < {r} eşitsizliğini sağlayan noktalar ise onarımda olduğu için kapalıdır. Aydınlatılan ve açık olan tam sayılı x değerlerinin toplamı kaçtır?",
          "On a walking path, x is the distance from the start in metres. A lamp lights the points with |x − {a}| ≤ {p}; the points with |x − {b}| < {r} are closed for repairs. What is the sum of the integer values of x that are both lit and open?",
          "Auf einem Spazierweg ist x der Abstand vom Anfang in Metern. Eine Laterne beleuchtet die Punkte mit |x − {a}| ≤ {p}; die Punkte mit |x − {b}| < {r} sind wegen Bauarbeiten gesperrt. Wie groß ist die Summe der ganzzahligen x-Werte, die beleuchtet und offen sind?"),
        T(["Aydınlatılan tam sayılar {=a-p}, …, {=a+p}: toplamları {=2*p+1} · {a} = {=(2*p+1)*a}.", "Kapalı olanlar {=b-r+1}, …, {=b+r-1}: toplamları {=2*r-1} · {b} = {=(2*r-1)*b}.", "Fark {x}."],
          ["Lit integers {=a-p}, …, {=a+p}: sum {=2*p+1} · {a} = {=(2*p+1)*a}.", "Closed ones {=b-r+1}, …, {=b+r-1}: sum {=2*r-1} · {b} = {=(2*r-1)*b}.", "Difference {x}."],
          ["Beleuchtet: {=a-p}, …, {=a+p}, Summe {=2*p+1} · {a} = {=(2*p+1)*a}.", "Gesperrt: {=b-r+1}, …, {=b+r-1}, Summe {=2*r-1} · {b} = {=(2*r-1)*b}.", "Differenz {x}."])),
      K({ a: { min: 6, max: 14 }, d: { min: 2, max: 7 }, e: { min: 2, max: 9 }, b: "a + d", w: "d + e", x: "4 * w / 3", d1: "w", d2: "w / 3", d3: "2 * w", d4: "2 * w / 3" }, ["w % 3 == 0", "e < 2 * d", "a >= w"],
        T("Şekilde f(x) = 2|x − {a}| ve g(x) = |x − {b}| + {e} fonksiyonlarının grafikleri verilmiştir. f(x) < g(x) eşitsizliğini sağlayan x gerçek sayıları bir açık aralık oluşturuyor. Bu aralığın uzunluğu kaç birimdir?",
          "The figure shows the graphs of f(x) = 2|x − {a}| and g(x) = |x − {b}| + {e}. The real numbers x with f(x) < g(x) form an open interval. What is the length of this interval?",
          "Die Abbildung zeigt die Graphen von f(x) = 2|x − {a}| und g(x) = |x − {b}| + {e}. Die reellen Zahlen x mit f(x) < g(x) bilden ein offenes Intervall. Wie lang ist es?"),
        T(["x < {a} için 2({a} − x) = {b} − x + {e} eşitliğinden sol uç x = {=a-w}.", "{a} ile {b} arasında 2(x − {a}) = {b} − x + {e} eşitliğinden sağ uç x = {=a+w/3}.", "Uzunluk {=a+w/3} − {=a-w} = {x}."],
          ["For x < {a}: 2({a} − x) = {b} − x + {e} gives the left end x = {=a-w}.", "Between {a} and {b}: 2(x − {a}) = {b} − x + {e} gives the right end x = {=a+w/3}.", "Length {=a+w/3} − {=a-w} = {x}."],
          ["Für x < {a}: 2({a} − x) = {b} − x + {e} liefert den linken Rand x = {=a-w}.", "Zwischen {a} und {b}: 2(x − {a}) = {b} − x + {e} liefert den rechten Rand x = {=a+w/3}.", "Länge {=a+w/3} − {=a-w} = {x}."])),
      K({ n: { min: 3, max: 6 }, a: { min: 20, max: 40 }, t: { min: 1, max: 4 }, o: { values: [20, 30, 40] }, s: { min: 1, max: 3 }, A: "10 * a", x: "n * (A + t) - (n - 1) * (o - s)", d1: "n * (A + t) - (n - 1) * (o + s)", d2: "n * (A + t)", d3: "n * A - (n - 1) * o", d4: "n * (A + t) - n * (o - s)" }, [],
        T("{n} eş tür çıta uç uca, her ek yerinde bir miktar üst üste bindirilerek yapıştırılıyor. Her çıtanın boyu x mm için |x − {A}| ≤ {t}, her ek yerindeki bindirme y mm için |y − {o}| ≤ {s} koşulu sağlanıyor. Yapıştırılmış parçanın boyu en fazla kaç mm olabilir?",
          "{n} slats of the same kind are glued end to end with an overlap at every joint. Each slat length x mm satisfies |x − {A}| ≤ {t} and each overlap y mm satisfies |y − {o}| ≤ {s}. What is the greatest possible length of the glued piece, in mm?",
          "{n} Leisten gleicher Art werden hintereinander mit Überlappung an jeder Stoßstelle verleimt. Jede Leistenlänge x mm erfüllt |x − {A}| ≤ {t}, jede Überlappung y mm erfüllt |y − {o}| ≤ {s}. Wie lang kann das verleimte Stück höchstens sein (mm)?"),
        T(["En uzun parça: çıtalar en uzun ({=A+t} mm), bindirmeler en kısa ({=o-s} mm) olmalıdır.", "{n} çıta için {=n-1} ek yeri vardır.", "{n} · {=A+t} − {=n-1} · {=o-s} = {x} mm."],
          ["Longest piece: slats as long as possible ({=A+t} mm), overlaps as short as possible ({=o-s} mm).", "{n} slats have {=n-1} joints.", "{n} · {=A+t} − {=n-1} · {=o-s} = {x} mm."],
          ["Längstes Stück: Leisten maximal ({=A+t} mm), Überlappungen minimal ({=o-s} mm).", "{n} Leisten haben {=n-1} Stoßstellen.", "{n} · {=A+t} − {=n-1} · {=o-s} = {x} mm."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 118), m = Math.max(v.b + 6, v.a + 2), X = (k) => 24 + (272 * k) / m;
      s.add(f.arrow(16, 62, 310, 62, "ln"), f.text(306, 80, "km", { size: 11 }));
      [[v.a, "A"], [v.b, "B"]].forEach(([k, n]) => s.add(f.rect(X(k) - 13, 30, 26, 22, "obj", 3), f.text(X(k), 41, n, { size: 12, cls: "b" }), f.circle(X(k), 62, 4, "dot"), f.text(X(k), 80, f.n(k), { size: 11 })));
      s.add(f.circle(X(0), 62, 2.5, "dot"), f.text(X(0), 80, "0", { size: 11 }), f.text(160, 104, L(f, "Ücret: A " + v.p + " TL/km, B " + v.q + " TL/km", "Rate: A " + v.p + " TL/km, B " + v.q + " TL/km", "Tarif: A " + v.p + " TL/km, B " + v.q + " TL/km"), { size: 12 }));
      return s; },
    (v, f) => { const m = (v.c - v.d) / 2, x2 = v.b + v.c + 1, lo = Math.max(0, v.b - v.c), y2 = v.c + 1.6;
      return grafik(f, { X: [0, x2], Y: [0, y2], ax: 1, ay: 1, tx: sira([v.a, v.b]), ty: [v.c], dolgu: [[v.a, 0], [v.b + m, v.d + m], [v.b, v.c], [v.a - m, m]],
        cizgi: [{ p: [[Math.max(0, v.a - y2 + 0.6), Math.min(v.a, y2 - 0.6)], [v.a, 0], [Math.min(x2, v.a + y2 - 0.6), Math.min(x2 - v.a, y2 - 0.6)]], ad: "f", adP: [Math.max(0.5, v.a - y2 + 1.2), Math.min(v.a, y2 - 0.6) + 0.7] },
          { p: [[lo, v.c - (v.b - lo)], [v.b, v.c], [v.b + v.c, 0]], cls: "ln", ad: "g", adP: [v.b + v.c - 0.5, 1.4] }] }); },
    (v, f) => { const s = f.svg(320, 100), lo = v.a - v.p - 2, hi = v.a + v.p + 2, X = (k) => 20 + (280 * (k - lo)) / (hi - lo);
      s.add(f.line(12, 54, 308, 54, "ln thick"));
      for (let k = lo; k <= hi; k++) s.add(f.line(X(k), 50, X(k), 58, "thin"));
      s.add(f.circle(X(v.a), 22, 7, "liq2"), f.circle(X(v.a), 22, 7, "ln"), f.line(X(v.a), 29, X(v.a), 54, "dash"), f.text(X(v.a), 74, f.n(v.a), { size: 11 }), yaz(f, X(v.a) + 24, 22, L(f, "fener", "lamp", "Laterne"), { size: 11, a: "start" }),
        f.rect(X(v.b) - 5, 46, 10, 16, "obj"), f.text(X(v.b), 90, L(f, "onarım merkezi: ", "repair centre: ", "Baustellenmitte: ") + f.n(v.b), { size: 11 }));
      return s; },
    (v, f) => { const x1 = 0, x2 = v.b + 3, yM = Math.max(2 * (x2 - v.a), 2 * v.a, v.b + v.e);
      return grafik(f, { X: [x1, x2], Y: [0, yM + 1], ax: 1, ay: adim(yM, 10), tx: [v.a, v.b], ty: [2 * v.a],
        cizgi: [{ p: [[x1, 2 * (v.a - x1)], [v.a, 0], [x2, 2 * (x2 - v.a)]], ad: "f", adP: [x2 - 0.6, 2 * (x2 - v.a) - 0.1 * yM + 0.5] }, { p: [[x1, v.b - x1 + v.e], [v.b, v.e], [x2, x2 - v.b + v.e]], cls: "dash", ad: "g", adP: [x2 - 0.4, x2 - v.b + v.e - 0.08 * yM] }], nok: [[v.a, 0], [v.b, v.e]] }); },
    (v, f) => { const s = f.svg(320, 118), w = 280 / v.n + 8;
      for (let i = 0; i < v.n; i++) s.add(f.rect(20 + i * (w - 10), 30 + (i % 2) * 14, w, 14, i % 2 ? "liq2" : "obj"), f.rect(20 + i * (w - 10), 30 + (i % 2) * 14, w, 14, "ln"));
      s.add(f.text(160, 14, L(f, "bindirmeli yapıştırma (" + v.n + " çıta)", "overlapped gluing (" + v.n + " slats)", "überlappt verleimt (" + v.n + " Leisten)"), { size: 12 }),
        f.text(160, 82, L(f, "çıta: ", "slat: ", "Leiste: ") + v.A + " ± " + v.t + " mm", { size: 12 }), f.text(160, 102, L(f, "bindirme: ", "overlap: ", "Überlappung: ") + v.o + " ± " + v.s + " mm", { size: 12 }));
      return s; },
  ]);

  // ---------- 2) V grafikleri: yargılar ----------
  const MG = [
    {
      vars: { ...FL, m: { min: 2, max: 5 }, r: { min: 3, max: 6 }, w: { min: 3, max: 5 }, k: { min: 4, max: 10 }, Q: "if(s1 == 1, k, k + m)", R: "if(s2 == 1, r + 2, r + 3)", U: "if(s3 == 1, r, r + 2)" }, where: [],
      text: yg("Bir dronun t saniyedeki yerden yüksekliği (m), 0 ≤ t ≤ {=r+w} için h(t) = {m}|t − {r}| + {k} fonksiyonuyla veriliyor (şekil).", "The height (m) of a drone after t seconds is h(t) = {m}|t − {r}| + {k} for 0 ≤ t ≤ {=r+w} (figure).", "Die Höhe (m) einer Drohne nach t Sekunden ist h(t) = {m}|t − {r}| + {k} für 0 ≤ t ≤ {=r+w} (Abbildung)."),
      statements: Y3(T("Dronun indiği en düşük yükseklik {Q} m'dir.", "The lowest height the drone reaches is {Q} m.", "Die kleinste Höhe der Drohne ist {Q} m."), "s1 == 1",
        T("t = {=r-2} ve t = {R} anlarında dronun yükseklikleri eşittir.", "At t = {=r-2} and t = {R} the drone is at the same height.", "Bei t = {=r-2} und t = {R} ist die Drohne gleich hoch."), "s2 == 1",
        T("Drone, 0 < t < {U} aralığı boyunca sürekli alçalır.", "The drone descends throughout 0 < t < {U}.", "Die Drohne sinkt im ganzen Bereich 0 < t < {U}."), "s3 == 1"),
      steps: T(["Mutlak değer en az 0'dır; en düşük yükseklik t = {r} için {k} m'dir.", "h({=r-2}) = {=2*m+k}; grafik t = {r} doğrusuna göre simetriktir, yani eşi t = {=r+2} anıdır.", "h, t = {r} anına kadar azalır, sonra artar."],
        ["An absolute value is at least 0; the lowest height is {k} m at t = {r}.", "h({=r-2}) = {=2*m+k}; the graph is symmetric about t = {r}, so its partner is t = {=r+2}.", "h decreases up to t = {r} and then increases."],
        ["Ein Betrag ist mindestens 0; die kleinste Höhe ist {k} m bei t = {r}.", "h({=r-2}) = {=2*m+k}; der Graph ist symmetrisch zu t = {r}, der Partner ist t = {=r+2}.", "h fällt bis t = {r} und steigt dann."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 4 }, w: { min: 3, max: 6 }, e: { min: 1, max: 3 }, k: "a * w", r: "w + e", Q: "if(s1 == 1, k, k + a)", R: "if(s2 == 1, 2 * w, w)", S: "if(s3 == 1, k - a, k - 2 * a)" }, where: [],
      text: yg("Bir çadırın ön yüzü, x yatay konum (m) olmak üzere f(x) = {k} − {a}|x − {r}| fonksiyonunun x ekseni üstünde kalan grafiğiyle modellenmiştir (şekil).", "The front of a tent is modelled by the part of f(x) = {k} − {a}|x − {r}| above the x-axis, where x is the horizontal position (m) (figure).", "Die Vorderseite eines Zelts wird durch den Teil von f(x) = {k} − {a}|x − {r}| oberhalb der x-Achse beschrieben, x ist die waagrechte Lage (m) (Abbildung)."),
      statements: Y3(T("Çadırın en yüksek noktası yerden {Q} m yukarıdadır.", "The highest point of the tent is {Q} m above the ground.", "Der höchste Punkt des Zelts liegt {Q} m über dem Boden."), "s1 == 1",
        T("Çadırın yerdeki genişliği {R} m'dir.", "The tent is {R} m wide on the ground.", "Das Zelt ist am Boden {R} m breit."), "s2 == 1",
        T("x = {=r-1} noktasında çadırın yüksekliği {S} m'dir.", "At x = {=r-1} the tent is {S} m high.", "An der Stelle x = {=r-1} ist das Zelt {S} m hoch."), "s3 == 1"),
      steps: T(["En büyük değer mutlak değer 0 iken: f({r}) = {k}.", "f(x) = 0 için |x − {r}| = {w}; yer noktaları {e} ve {=r+w}, genişlik {=2*w} m.", "f({=r-1}) = {k} − {a} · 1 = {=k-a}."],
        ["The maximum is where the absolute value is 0: f({r}) = {k}.", "f(x) = 0 gives |x − {r}| = {w}; ground points {e} and {=r+w}, width {=2*w} m.", "f({=r-1}) = {k} − {a} · 1 = {=k-a}."],
        ["Maximum bei Betrag 0: f({r}) = {k}.", "f(x) = 0 heißt |x − {r}| = {w}; Bodenpunkte {e} und {=r+w}, Breite {=2*w} m.", "f({=r-1}) = {k} − {a} · 1 = {=k-a}."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 5 }, r: { min: 4, max: 9 }, c: { min: 1, max: 3 }, Q: "if(s1 == 1, c, r)", R: "if(s2 == 1, 2 * r, r)", U: "if(s3 == 1, r, r + 1)" }, where: ["r != c"],
      text: yg("a > 0 olmak üzere f(x) = a|x − r| + c fonksiyonunun bazı değerleri tabloda verilmiştir.", "For a > 0, some values of f(x) = a|x − r| + c are given in the table.", "Für a > 0 sind einige Werte von f(x) = a|x − r| + c in der Tabelle angegeben."),
      statements: Y3(T("f fonksiyonunun en küçük değeri {Q} sayısıdır.", "The minimum value of f is {Q}.", "Der kleinste Wert von f ist {Q}."), "s1 == 1",
        T("f(x) = {=c+4*a} denkleminin köklerinin toplamı {R} sayısıdır.", "The sum of the solutions of f(x) = {=c+4*a} is {R}.", "Die Summe der Lösungen von f(x) = {=c+4*a} ist {R}."), "s2 == 1",
        T("f, {U} sayısından küçük bütün x değerlerinde azalandır.", "f is decreasing for all x less than {U}.", "f ist für alle x kleiner als {U} fallend."), "s3 == 1"),
      steps: T(["Tablo x = {r} noktasına göre simetriktir: r = {r}, c = f({r}) = {c}, a = {a}.", "{a}|x − {r}| = {=4*a} ise x = {=r-4} ya da {=r+4}; toplam {=2*r}.", "f, x < {r} iken azalır, x > {r} iken artar."],
        ["The table is symmetric about x = {r}: r = {r}, c = f({r}) = {c}, a = {a}.", "{a}|x − {r}| = {=4*a} gives x = {=r-4} or {=r+4}; sum {=2*r}.", "f decreases for x < {r} and increases for x > {r}."],
        ["Die Tabelle ist symmetrisch zu x = {r}: r = {r}, c = f({r}) = {c}, a = {a}.", "{a}|x − {r}| = {=4*a} ergibt x = {=r-4} oder {=r+4}; Summe {=2*r}.", "f fällt für x < {r} und steigt für x > {r}."]),
    },
    {
      vars: { ...FL, h: { min: 4, max: 8 }, k: { min: 2, max: 5 }, Q: "if(s1 == 1, 2 * h, h)", R: "if(s2 == 1, 2 * k - 1, 2 * k + 1)", S: "if(s3 == 1, h - k, h + k)" }, where: ["h >= k + 1"],
      text: yg("Şekilde f(x) = |x − {h}| − {k} fonksiyonunun grafiği verilmiştir.", "The figure shows the graph of f(x) = |x − {h}| − {k}.", "Die Abbildung zeigt den Graphen von f(x) = |x − {h}| − {k}."),
      statements: Y3(T("Grafiğin x eksenini kestiği noktaların apsisleri toplamı {Q} sayısıdır.", "The x-coordinates where the graph meets the x-axis add up to {Q}.", "Die x-Koordinaten der Schnittpunkte mit der x-Achse haben die Summe {Q}."), "s1 == 1",
        T("f(x) < 0 koşulunu sağlayan {R} tane x tam sayısı vardır.", "There are {R} integers x with f(x) < 0.", "Es gibt {R} ganze Zahlen x mit f(x) < 0."), "s2 == 1",
        T("Grafik y eksenini ordinatı {S} olan noktada keser.", "The graph meets the y-axis at the point with y-coordinate {S}.", "Der Graph schneidet die y-Achse im Punkt mit der Ordinate {S}."), "s3 == 1"),
      steps: T(["|x − {h}| = {k} ise x = {=h-k} ya da {=h+k}; toplam {=2*h}.", "f(x) < 0 aralığı ({=h-k}, {=h+k}) olup içinde {=2*k-1} tam sayı vardır.", "f(0) = |0 − {h}| − {k} = {=h-k}."],
        ["|x − {h}| = {k} gives x = {=h-k} or {=h+k}; sum {=2*h}.", "f(x) < 0 on ({=h-k}, {=h+k}), which contains {=2*k-1} integers.", "f(0) = |0 − {h}| − {k} = {=h-k}."],
        ["|x − {h}| = {k} ergibt x = {=h-k} oder {=h+k}; Summe {=2*h}.", "f(x) < 0 auf ({=h-k}, {=h+k}), darin liegen {=2*k-1} ganze Zahlen.", "f(0) = |0 − {h}| − {k} = {=h-k}."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 4 }, r: { min: 3, max: 7 }, w: { min: 2, max: 8 }, k: { min: 4, max: 12 }, M: "if(s1 == 1, a * max(r, w) + k, a * min(r, w) + k)", R: "if(s2 == 1, r, k)", U: "if(s3 == 1, r, r - 1)" }, where: ["r != w", "k != r"],
      text: yg("Bir seyyar satıcının, x. kilometredeki durağa gitme maliyeti (TL), 0 ≤ x ≤ {=r+w} için C(x) = {a}|x − {r}| + {k} fonksiyonuyla veriliyor (şekil).", "For a street vendor the cost (TL) of going to the stop at kilometre x is C(x) = {a}|x − {r}| + {k} for 0 ≤ x ≤ {=r+w} (figure).", "Für einen Händler kostet die Fahrt zur Haltestelle bei Kilometer x (TL) C(x) = {a}|x − {r}| + {k} für 0 ≤ x ≤ {=r+w} (Abbildung)."),
      statements: Y3(T("C fonksiyonunun görüntü kümesi [{k}, {M}] aralığıdır.", "The range of C is [{k}, {M}].", "Die Wertemenge von C ist [{k}, {M}]."), "s1 == 1",
        T("Maliyet en az x = {R} iken olur.", "The cost is smallest at x = {R}.", "Die Kosten sind bei x = {R} am kleinsten."), "s2 == 1",
        T("C fonksiyonu [{U}, {=r+w}] aralığının tamamında artandır.", "C is increasing on the whole interval [{U}, {=r+w}].", "C ist im ganzen Intervall [{U}, {=r+w}] steigend."), "s3 == 1"),
      steps: T(["En küçük değer C({r}) = {k}; uçlar C(0) = {=a*r+k} ve C({=r+w}) = {=a*w+k}, en büyüğü {=a*max(r,w)+k}.", "Mutlak değer x = {r} iken 0 olur.", "C, x < {r} iken azalır, x > {r} iken artar."],
        ["Minimum C({r}) = {k}; ends C(0) = {=a*r+k} and C({=r+w}) = {=a*w+k}, the larger is {=a*max(r,w)+k}.", "The absolute value is 0 at x = {r}.", "C decreases for x < {r} and increases for x > {r}."],
        ["Minimum C({r}) = {k}; Ränder C(0) = {=a*r+k} und C({=r+w}) = {=a*w+k}, der größere ist {=a*max(r,w)+k}.", "Der Betrag ist bei x = {r} null.", "C fällt für x < {r} und steigt für x > {r}."]),
    },
  ];
  add({ id: "mat-9-mutlak-grafik-yargi", topic: "mat-mutlak", level: 2, type: "statements", ...MG[0], scenarios: [{}, ...MG.slice(1)] }, [
    (v, f) => { const X = v.r + v.w, yM = v.m * Math.max(v.r, v.w) + v.k; return grafik(f, { X: [0, X + 0.6], Y: [0, yM * 1.1], ax: 1, ay: adim(yM, 10), xad: "t (s)", yad: "h (m)", tx: [v.r, X], ty: [v.k, v.m * v.r + v.k],
      cizgi: [{ p: [[0, v.m * v.r + v.k], [v.r, v.k], [X, v.m * v.w + v.k]] }], nok: [[0, v.m * v.r + v.k], [v.r, v.k], [X, v.m * v.w + v.k]] }); },
    (v, f) => grafik(f, { X: [0, v.r + v.w + 1], Y: [0, v.k * 1.2], ax: 1, ay: adim(v.k, 9), xad: "x (m)", yad: "y (m)", dolgu: [[v.e, 0], [v.r, v.k], [v.r + v.w, 0]], tx: [v.r], ty: [v.k],
      cizgi: [{ p: [[v.e, 0], [v.r, v.k], [v.r + v.w, 0]] }] }),
    (v, f) => { const xs = [v.r - 3, v.r - 1, v.r, v.r + 1, v.r + 3], s = f.svg(320, 78); s.add(f.table(20, 9, [55, 45, 45, 45, 45, 45], 30, [["x", ...xs.map((x) => f.n(x))], ["f(x)", ...xs.map((x) => f.n(v.a * Math.abs(x - v.r) + v.c))]])); return s; },
    (v, f) => { const x2 = v.h + v.k + 1.5; return grafik(f, { X: [-1, x2], Y: [-v.k - 1, v.h - v.k + 1.5], ax: 1, ay: 1, tx: [v.h], ty: [-v.k],
      cizgi: [{ p: [[-0.5, v.h + 0.5 - v.k], [v.h, -v.k], [x2 - 0.3, x2 - 0.3 - v.h - v.k]] }], nok: [[v.h, -v.k]] }); },
    (v, f) => { const X = v.r + v.w, yM = v.a * Math.max(v.r, v.w) + v.k; return grafik(f, { X: [0, X + 0.6], Y: [0, yM * 1.1], ax: 1, ay: adim(yM, 10), xad: "x (km)", yad: "C (TL)", tx: [v.r, X], ty: sira([v.k, v.a * v.r + v.k, v.a * v.w + v.k]),
      cizgi: [{ p: [[0, v.a * v.r + v.k], [v.r, v.k], [X, v.a * v.w + v.k]] }], nok: [[0, v.a * v.r + v.k], [v.r, v.k], [X, v.a * v.w + v.k]] }); },
  ]);
  // ---------- 3) Açık uçlu: doğrusal dönüşümler ----------
  const num = (points, unit, answer, text, solution, extra) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const tablo = (f, widths, rows) => { const s = f.svg(320, rows.length * 30 + 18); s.add(f.table(160 - widths.reduce((a, b) => a + b, 0) / 2, 8, widths, 30, rows)); return s; };

  // 1: Celsius → Fahrenheit
  const sicP = [
    num(1, "°F", "1.8", ["Sıcaklık 1 °C arttığında Fahrenheit değeri kaç artar?", "By how much does the Fahrenheit value rise when the temperature rises by 1 °C?", "Um wie viel steigt der Fahrenheit-Wert, wenn die Temperatur um 1 °C steigt?"], ["({=18*p+32} − {=18*q+32}) ÷ ({=10*p} − {=10*q}) = 1,8.", "({=18*p+32} − {=18*q+32}) ÷ ({=10*p} − {=10*q}) = 1.8.", "({=18*p+32} − {=18*q+32}) ÷ ({=10*p} − {=10*q}) = 1,8."]),
    num(2, "°F", "9 * c + 32", ["{=5*c} °C kaç °F olur?", "What is {=5*c} °C in °F?", "Wie viel °F sind {=5*c} °C?"], ["F = 1,8 · {=5*c} + 32 = {=9*c+32}.", "F = 1.8 · {=5*c} + 32 = {=9*c+32}.", "F = 1,8 · {=5*c} + 32 = {=9*c+32}."]),
    num(2, "°C", "5 * m", ["{=9*m+32} °F kaç °C olur?", "What is {=9*m+32} °F in °C?", "Wie viel °C sind {=9*m+32} °F?"], ["1,8C + 32 = {=9*m+32} eşitliğinden C = {=5*m}.", "1.8C + 32 = {=9*m+32} gives C = {=5*m}.", "1,8C + 32 = {=9*m+32} ergibt C = {=5*m}."]),
    num(2, "°C", "5 * u + 10", ["Fahrenheit sayısının Celsius sayısından {=4*u+40} fazla olduğu sıcaklık kaç °C'dir?", "At what temperature in °C is the Fahrenheit number {=4*u+40} larger than the Celsius number?", "Bei welcher Temperatur in °C ist die Fahrenheit-Zahl um {=4*u+40} größer als die Celsius-Zahl?"], ["1,8C + 32 − C = {=4*u+40} eşitliğinden 0,8C = {=4*u+8}, C = {=5*u+10}.", "1.8C + 32 − C = {=4*u+40} gives 0.8C = {=4*u+8}, C = {=5*u+10}.", "1,8C + 32 − C = {=4*u+40} ergibt 0,8C = {=4*u+8}, C = {=5*u+10}."]),
    metin(["\"Celsius değeri iki katına çıkarsa Fahrenheit değeri de iki katına çıkar.\" iddiası doğru mudur? Açıklayınız.", "Is the claim \"if the Celsius value doubles, the Fahrenheit value doubles too\" true? Explain.", "Stimmt die Behauptung „Verdoppelt sich der Celsius-Wert, verdoppelt sich auch der Fahrenheit-Wert“? Erkläre."],
      ["Yanlıştır. F = 1,8C + 32 kuralında sabit terim 32 olduğundan F, C ile doğru orantılı değildir; örneğin 10 °C = 50 °F iken 20 °C = 68 °F olur.", "False. In F = 1.8C + 32 the constant term 32 prevents direct proportion; e.g. 10 °C = 50 °F but 20 °C = 68 °F.", "Falsch. In F = 1,8C + 32 verhindert die Konstante 32 die direkte Proportionalität; z. B. 10 °C = 50 °F, aber 20 °C = 68 °F."],
      [["Sabit terim nedeniyle doğru orantı olmadığını söyler.", "Says the constant term prevents direct proportion.", "Nennt die Konstante als Grund."], ["Sayısal bir karşı örnek verir.", "Gives a numerical counterexample.", "Gibt ein Zahlenbeispiel an."]]),
  ];
  // 2: yay
  const yayP = [
    num(1, "cm", "s / 10", ["Yaya 100 g ek kütle asıldığında boyu kaç cm artar?", "How many cm does the spring lengthen for each extra 100 g?", "Um wie viele cm verlängert sich die Feder je 100 g?"], ["({=l0+4*s/10*1} − {=l0+s/10*2}) ÷ 2 = {=s/10} cm.", "({=l0+4*s/10*1} − {=l0+s/10*2}) ÷ 2 = {=s/10} cm.", "({=l0+4*s/10*1} − {=l0+s/10*2}) ÷ 2 = {=s/10} cm."]),
    num(1, "cm", "l0", ["Yayın boş hâlde boyu kaç cm'dir?", "What is the unloaded length of the spring, in cm?", "Wie lang ist die unbelastete Feder (cm)?"], ["200 g için {=l0+s/5} cm; {=l0+s/5} − 2 · {=s/10} = {l0} cm.", "At 200 g it is {=l0+s/5} cm; {=l0+s/5} − 2 · {=s/10} = {l0} cm.", "Bei 200 g sind es {=l0+s/5} cm; {=l0+s/5} − 2 · {=s/10} = {l0} cm."]),
    num(2, "cm", "l0 + n * s / 10", ["{=100*n} g asıldığında yayın boyu kaç cm olur?", "How long is the spring with {=100*n} g, in cm?", "Wie lang ist die Feder mit {=100*n} g (cm)?"], ["{l0} + {n} · {=s/10} = {=l0+n*s/10} cm.", "{l0} + {n} · {=s/10} = {=l0+n*s/10} cm.", "{l0} + {n} · {=s/10} = {=l0+n*s/10} cm."]),
    num(2, "g", "100 * M", ["Yayın boyu en fazla {=l0+M*s/10} cm olabiliyor. Yaya en fazla kaç gram asılabilir?", "The spring may be at most {=l0+M*s/10} cm long. What is the largest mass, in grams?", "Die Feder darf höchstens {=l0+M*s/10} cm lang werden. Welche Masse ist höchstens möglich (g)?"], ["({=l0+M*s/10} − {l0}) ÷ {=s/10} = {M} tane 100 g, yani {=100*M} g.", "({=l0+M*s/10} − {l0}) ÷ {=s/10} = {M} portions of 100 g, i.e. {=100*M} g.", "({=l0+M*s/10} − {l0}) ÷ {=s/10} = {M} mal 100 g, also {=100*M} g."]),
    metin(["Yayın boyunu asılan kütleye bağlayan fonksiyonun tanım kümesini yazınız ve neden sınırlı olduğunu açıklayınız.", "State the domain of the function giving length in terms of mass and explain why it is bounded.", "Gib die Definitionsmenge der Funktion Länge in Abhängigkeit von der Masse an und erkläre, warum sie beschränkt ist."],
      ["Kütle negatif olamaz ve yay en fazla belirtilen boya uzayabilir; bu yüzden tanım kümesi 0 ile en büyük kütle arasındaki kapalı aralıktır. Daha büyük kütlelerde yay kalıcı biçimde bozulur ve doğrusal kural geçersiz olur.", "Mass cannot be negative and the spring may only stretch to the stated length, so the domain is the closed interval from 0 to the largest mass. Beyond it the spring deforms permanently and the linear rule no longer holds.", "Die Masse kann nicht negativ sein und die Feder darf nur bis zur genannten Länge gedehnt werden; die Definitionsmenge ist das abgeschlossene Intervall von 0 bis zur größten Masse. Darüber verformt sich die Feder bleibend."],
      [["Alt sınırı 0, üst sınırı en büyük kütle olarak verir.", "Gives 0 and the largest mass as bounds.", "Nennt 0 und die größte Masse als Grenzen."], ["Üst sınırı yayın sınırıyla gerekçelendirir.", "Justifies the upper bound by the spring's limit.", "Begründet die obere Grenze mit der Feder."]]),
  ];
  // 3: taksimetre
  const taxP = [
    num(1, "TL", "r", ["Kilometre başına ücret kaç TL'dir?", "What is the fee per kilometre, in TL?", "Wie hoch ist der Preis pro Kilometer (TL)?"], ["({=a+r*8} − {=a+r*3}) ÷ 5 = {r} TL.", "({=a+r*8} − {=a+r*3}) ÷ 5 = {r} TL.", "({=a+r*8} − {=a+r*3}) ÷ 5 = {r} TL."]),
    num(1, "TL", "a", ["Açılış ücreti kaç TL'dir?", "What is the starting fee, in TL?", "Wie hoch ist die Grundgebühr (TL)?"], ["{=a+r*3} − 3 · {r} = {a} TL.", "{=a+r*3} − 3 · {r} = {a} TL.", "{=a+r*3} − 3 · {r} = {a} TL."]),
    num(2, "TL", "a + r * n", ["{n} km'lik yolculuk kaç TL tutar?", "What does a {n} km trip cost, in TL?", "Was kostet eine Fahrt von {n} km (TL)?"], ["{a} + {r} · {n} = {=a+r*n} TL.", "{a} + {r} · {n} = {=a+r*n} TL.", "{a} + {r} · {n} = {=a+r*n} TL."]),
    num(2, "km", "m", ["{=a+r*m} TL ödeyen bir yolcu kaç km gitmiştir?", "A passenger paid {=a+r*m} TL. How many km was the trip?", "Ein Fahrgast zahlte {=a+r*m} TL. Wie viele km waren es?"], ["({=a+r*m} − {a}) ÷ {r} = {m} km.", "({=a+r*m} − {a}) ÷ {r} = {m} km.", "({=a+r*m} − {a}) ÷ {r} = {m} km."]),
    metin(["Grafiğin eğimini ve dikey ekseni kestiği noktayı bu durumdaki anlamıyla yorumlayınız.", "Interpret the slope and the vertical-axis intercept of the graph in this context.", "Deute die Steigung und den Achsenabschnitt des Graphen im Sachzusammenhang."],
      ["Eğim, gidilen her kilometre için eklenen ücrettir; dikey ekseni kestiği nokta ise hiç yol gidilmeden alınan açılış ücretidir.", "The slope is the amount added per kilometre; the intercept is the starting fee charged before any distance is covered.", "Die Steigung ist der Betrag je Kilometer, der Achsenabschnitt die Grundgebühr ohne gefahrene Strecke."],
      [["Eğimi kilometre ücreti olarak yorumlar.", "Reads the slope as the fee per km.", "Deutet die Steigung als Kilometerpreis."], ["Kesim noktasını açılış ücreti olarak yorumlar.", "Reads the intercept as the starting fee.", "Deutet den Achsenabschnitt als Grundgebühr."]]),
  ];
  // 4: mum
  const mumP = [
    num(1, "cm", "r", ["Mum saatte kaç cm kısalır?", "By how many cm does the candle shorten per hour?", "Um wie viele cm wird die Kerze pro Stunde kürzer?"], ["({=b-2*r} − {=b-5*r}) ÷ 3 = {r} cm.", "({=b-2*r} − {=b-5*r}) ÷ 3 = {r} cm.", "({=b-2*r} − {=b-5*r}) ÷ 3 = {r} cm."]),
    num(1, "cm", "b", ["Mum yakılmadan önce kaç cm boyundaydı?", "How long was the candle before it was lit, in cm?", "Wie lang war die Kerze vor dem Anzünden (cm)?"], ["{=b-2*r} + 2 · {r} = {b} cm.", "{=b-2*r} + 2 · {r} = {b} cm.", "{=b-2*r} + 2 · {r} = {b} cm."]),
    num(2, "h", "n", ["Mum yakıldıktan kaç saat sonra tamamen tükenir?", "After how many hours is the candle completely burnt?", "Nach wie vielen Stunden ist die Kerze abgebrannt?"], ["{b} ÷ {r} = {n} saat.", "{b} ÷ {r} = {n} hours.", "{b} ÷ {r} = {n} Stunden."]),
    num(2, "h", "j", ["Mumun boyu kaç saat sonra {=b-j*r} cm olur?", "After how many hours is the candle {=b-j*r} cm long?", "Nach wie vielen Stunden ist die Kerze {=b-j*r} cm lang?"], ["({b} − {=b-j*r}) ÷ {r} = {j} saat.", "({b} − {=b-j*r}) ÷ {r} = {j} hours.", "({b} − {=b-j*r}) ÷ {r} = {j} Stunden."]),
    metin(["Mumun boyunu zamana bağlayan fonksiyonun tanım ve görüntü kümesini yazıp fonksiyonun artan mı azalan mı olduğunu açıklayınız.", "State the domain and range of the length function and explain whether it is increasing or decreasing.", "Gib Definitions- und Wertemenge der Längenfunktion an und erkläre, ob sie steigt oder fällt."],
      ["Tanım kümesi yakılma anından mumun tükendiği ana kadar olan zaman aralığı, görüntü kümesi 0 ile başlangıç boyu arasıdır. Zaman arttıkça boy kısaldığından fonksiyon azalandır.", "The domain runs from lighting to burning out, the range from 0 to the initial length. The length shrinks as time passes, so the function is decreasing.", "Definitionsmenge: vom Anzünden bis zum Abbrennen; Wertemenge: von 0 bis zur Anfangslänge. Die Länge nimmt ab, also ist die Funktion fallend."],
      [["Tanım ve görüntü aralıklarını doğru verir.", "Gives the correct domain and range.", "Nennt beide Intervalle richtig."], ["Azalan olduğunu gerekçesiyle söyler.", "States that it is decreasing, with a reason.", "Begründet, dass sie fällt."]]),
  ];
  // 5: yüzen kutu
  const yuzP = [
    num(1, "cm", "s", ["Kutuya her 10 kg yük konduğunda suya batan kısım kaç cm derinleşir?", "How much deeper does the box sink for every 10 kg of load, in cm?", "Um wie viele cm sinkt die Kiste je 10 kg Ladung tiefer?"], ["({=d0+4*s} − {=d0+2*s}) ÷ 2 = {s} cm.", "({=d0+4*s} − {=d0+2*s}) ÷ 2 = {s} cm.", "({=d0+4*s} − {=d0+2*s}) ÷ 2 = {s} cm."]),
    num(1, "cm", "d0", ["Boş kutunun suya batan kısmının derinliği kaç cm'dir?", "How deep does the empty box sit in the water, in cm?", "Wie tief taucht die leere Kiste ein (cm)?"], ["{=d0+2*s} − 2 · {s} = {d0} cm.", "{=d0+2*s} − 2 · {s} = {d0} cm.", "{=d0+2*s} − 2 · {s} = {d0} cm."]),
    num(2, "cm", "d0 + n * s", ["Kutuda {=10*n} kg yük varken batma derinliği kaç cm olur?", "With {=10*n} kg of load, how deep does the box sit, in cm?", "Wie tief taucht die Kiste mit {=10*n} kg ein (cm)?"], ["{d0} + {n} · {s} = {=d0+n*s} cm.", "{d0} + {n} · {s} = {=d0+n*s} cm.", "{d0} + {n} · {s} = {=d0+n*s} cm."]),
    num(2, "kg", "10 * M", ["Kutunun yüksekliği {=d0+M*s} cm'dir. Su kutunun içine girmeden en fazla kaç kg yük taşınabilir?", "The box is {=d0+M*s} cm high. What is the largest load before water gets in, in kg?", "Die Kiste ist {=d0+M*s} cm hoch. Welche Ladung passt höchstens, bevor Wasser eindringt (kg)?"], ["({=d0+M*s} − {d0}) ÷ {s} = {M} tane 10 kg, yani {=10*M} kg.", "({=d0+M*s} − {d0}) ÷ {s} = {M} portions of 10 kg, i.e. {=10*M} kg.", "({=d0+M*s} − {d0}) ÷ {s} = {M} mal 10 kg, also {=10*M} kg."]),
    metin(["Batma derinliği yükle doğru orantılı mıdır? Fonksiyonun tanım kümesini de belirterek açıklayınız.", "Is the depth directly proportional to the load? Explain, also stating the domain of the function.", "Ist die Eintauchtiefe direkt proportional zur Ladung? Erkläre und nenne die Definitionsmenge."],
      ["Doğru orantılı değildir: yük 0 iken de kutu kendi ağırlığı nedeniyle bir miktar batar. Kural doğrusaldır ve tanım kümesi 0 kg ile su kutuya girmeden taşınabilecek en büyük yük arasıdır.", "Not directly proportional: even with no load the box sits in the water because of its own weight. The rule is linear and the domain runs from 0 kg to the largest load before water gets in.", "Nicht direkt proportional: auch ohne Ladung taucht die Kiste wegen ihres Gewichts ein. Die Regel ist linear; die Definitionsmenge reicht von 0 kg bis zur größten Ladung."],
      [["Yük 0 iken derinliğin 0 olmadığını söyler.", "Notes the depth is not 0 at zero load.", "Stellt fest, dass die Tiefe ohne Ladung nicht 0 ist."], ["Tanım kümesini doğru verir.", "Gives the correct domain.", "Nennt die Definitionsmenge."]]),
  ];
  const DK = [
    { vars: { p: { min: 3, max: 6 }, q: { min: 1, max: 2 }, c: { min: 3, max: 20 }, m: { min: 3, max: 20 }, u: { min: 2, max: 8 } }, where: ["c != m"], parts: sicP, figure: (v, f) => tablo(f, [90, 60, 60], [["°C", f.n(10 * v.q), f.n(10 * v.p)], ["°F", f.n(18 * v.q + 32), f.n(18 * v.p + 32)]]),
      text: gir("Celsius ve Fahrenheit ölçekleri doğrusal bir kuralla birbirine bağlıdır: F = aC + b. Tabloda iki ölçüm verilmiştir.", "The Celsius and Fahrenheit scales are related by a linear rule F = aC + b. The table gives two readings.", "Celsius- und Fahrenheit-Skala hängen linear zusammen: F = aC + b. Die Tabelle zeigt zwei Messwerte.") },
    { vars: { l0: { min: 8, max: 20 }, s: { values: [15, 20, 25, 30, 40] }, n: { min: 5, max: 9 }, M: { min: 10, max: 15 } }, parts: yayP,
      figure: (v, f) => { const e = v.s / 10, y4 = v.l0 + 4 * e; return grafik(f, { X: [0, 5], Y: [0, y4 * 1.15], ax: 1, ay: adim(y4, 9), xad: L(f, "kütle (100 g)", "mass (100 g)", "Masse (100 g)"), yad: L(f, "boy (cm)", "length (cm)", "Länge (cm)"), tx: [2, 4], ty: [v.l0 + 2 * e, y4], cizgi: [{ p: [[2, v.l0 + 2 * e], [4, y4]] }], nok: [[2, v.l0 + 2 * e], [4, y4]] }); },
      text: gir("Bir yaya asılan kütle arttıkça yayın boyu doğrusal olarak uzuyor. Grafik iki ölçümü gösteriyor.", "The length of a spring grows linearly with the hung mass. The graph shows two measurements.", "Die Länge einer Feder wächst linear mit der angehängten Masse. Der Graph zeigt zwei Messungen.") },
    { vars: { a: { values: [20, 25, 30, 40] }, r: { values: [12, 15, 18, 20] }, n: { min: 10, max: 20 }, m: { min: 9, max: 25 } }, where: ["n != m"], parts: taxP,
      figure: (v, f) => { const y = v.a + 8 * v.r; return grafik(f, { X: [0, 9], Y: [0, y * 1.15], ax: 1, ay: adim(y, 9), xad: "km", yad: L(f, "ücret (TL)", "fee (TL)", "Preis (TL)"), tx: [3, 8], ty: [v.a + 3 * v.r, y], cizgi: [{ p: [[3, v.a + 3 * v.r], [8, y]] }], nok: [[3, v.a + 3 * v.r], [8, y]] }); },
      text: gir("Bir şehirde taksi ücreti, gidilen yolun doğrusal bir fonksiyonudur. Grafik iki yolculuğu gösteriyor.", "In a city the taxi fee is a linear function of the distance. The graph shows two trips.", "In einer Stadt ist der Taxipreis eine lineare Funktion der Strecke. Der Graph zeigt zwei Fahrten.") },
    { vars: { r: { min: 2, max: 4 }, n: { min: 7, max: 12 }, j: { min: 3, max: 6 }, b: "r * n" }, where: ["j != 2", "j != 5"], parts: mumP,
      figure: (v, f) => tablo(f, [110, 56, 56], [[L(f, "süre (saat)", "time (h)", "Zeit (h)"), "2", "5"], [L(f, "boy (cm)", "length (cm)", "Länge (cm)"), f.n(v.b - 2 * v.r), f.n(v.b - 5 * v.r)]]),
      text: gir("Sabit hızla yanan bir mumun iki farklı anda ölçülen boyu tabloda verilmiştir.", "The table shows the length of a candle, burning at a constant rate, measured at two times.", "Die Tabelle zeigt die Länge einer gleichmäßig abbrennenden Kerze zu zwei Zeitpunkten.") },
    { vars: { d0: { min: 4, max: 9 }, s: { min: 2, max: 4 }, n: { min: 5, max: 9 }, M: { min: 10, max: 14 } }, parts: yuzP,
      figure: (v, f) => { const s = f.svg(320, 148); s.add(f.rect(14, 62, 292, 74, "liq"), f.line(14, 62, 306, 62, "ln"), f.rect(105, 26, 110, 70, "obj", 3), f.rect(105, 62, 110, 34, "liq2"), f.rect(105, 26, 110, 70, "ln", 3), f.rect(140, 12, 40, 14, "obj"), yaz(f, 160, 44, L(f, "yük", "load", "Ladung"), { size: 11 }), f.dimV(230, 62, 96, "d", false), f.text(160, 121, "20 kg: d = " + f.n(v.d0 + 2 * v.s) + " cm,  40 kg: d = " + f.n(v.d0 + 4 * v.s) + " cm", { size: 11, halo: true })); return s; },
      text: gir("Suda yüzen bir kutuya yük konuldukça suya batan kısmının derinliği d, yük kütlesine göre doğrusal olarak artıyor. Şekilde iki ölçüm verilmiştir.", "As load is put into a floating box, the depth d under water grows linearly with the load mass. The figure gives two measurements.", "Belädt man eine schwimmende Kiste, wächst die Eintauchtiefe d linear mit der Masse der Ladung. Die Abbildung zeigt zwei Messungen.") },
  ];
  QB.add({ id: "yazili-mat-9-dogrusal-donusum", subject: "matematik", type: "yazili", grade: 9, level: 2, topic: "mat-fonksiyon", skills: ["model", "hesap", "gerekce"], parts: DK[0].parts, scenarios: DK });
})();
