// MATEMATİK · 9. sınıf (Maarif MAT.9 Geometri ve Sayılar): kareli kâğıtta çokgenlerin alanı ve çevresi, EBOB ile
// döşeme ve bölme problemleri (şekilli) (#269). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her
// kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-izgara-ebob.js çokgen alanını köşe koordinatlarından (ayakkabı
// bağı formülü) ve çevreyi kenar uzunluklarını toplayarak, EBOB/EKOK'u ise adayları tek tek deneyerek bulur.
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
  // W × H birim kareli ızgara üzerinde çokgen (köşeler ızgara noktalarında); o.alt: altta yazı
  const izgara = (f, W, H, poly, o = {}) => {
    const c = Math.min(250 / W, 180 / H), x0 = (300 - c * W) / 2, y0 = 18, s = f.svg(300, y0 + c * H + (o.alt ? 40 : 20));
    const X = (x) => x0 + x * c, Y = (y) => y0 + (H - y) * c;
    for (let i = 0; i <= W; i++) s.add(f.line(X(i), Y(0), X(i), Y(H), "grid"));
    for (let j = 0; j <= H; j++) s.add(f.line(X(0), Y(j), X(W), Y(j), "grid"));
    const pts = poly.map(([x, y]) => [X(x), Y(y)]);
    s.add(f.poly(pts, "liq"), f.poly(pts, "ln"));
    pts.forEach((p) => s.add(f.dot(p[0], p[1], 3)));
    if (o.alt) s.add(f.text(150, y0 + c * H + 26, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // a × b dikdörtgen (ölçekli), kenar yazıları; o.kare: köşede kesik kare (kenar g); o.karo: köşede [en, boy] karo;
  // o.soru: kenar yazıları yerine "?"; o.birim: kenar birimi (varsayılan m); o.agac: kenarlarda g aralıklı noktalar
  const dikdortgen = (f, a, b, o = {}) => {
    const k = Math.min(230 / a, 150 / b), w = a * k, h = b * k, x0 = (300 - w) / 2, y0 = 22, s = f.svg(300, h + 70);
    s.add(f.rect(x0, y0, w, h, o.kare ? "obj" : "liq2"), f.rect(x0, y0, w, h, "ln"));
    if (o.karo) { const [u, t] = o.karo.map((z) => z * k); s.add(f.rect(x0, y0 + h - t, u, t, "liq"), f.rect(x0, y0 + h - t, u, t, "dash"), f.text(x0 + u / 2, y0 + h - t / 2, f.et("karo", "tile", "Fliese"), { size: 11 })); }
    if (o.kare) { const g = o.kare * k; s.add(f.rect(x0, y0 + h - g, g, g, "liq"), f.rect(x0, y0 + h - g, g, g, "dash"), f.text(x0 + g / 2, y0 + h - g / 2, "?", { size: 13, cls: "b" })); }
    if (o.agac) for (let t = 0; t < 2 * (a + b); t += o.agac) {
      const p = t <= a ? [x0 + t * k, y0] : t <= a + b ? [x0 + w, y0 + (t - a) * k] : t <= 2 * a + b ? [x0 + w - (t - a - b) * k, y0 + h] : [x0, y0 + h - (t - 2 * a - b) * k];
      s.add(f.circle(p[0], p[1], 5, "liq3"), f.circle(p[0], p[1], 5, "ln"));
    }
    const et = (z) => (o.soru ? "?" : z + " " + (o.birim || "m"));
    s.add(f.text(x0 + w / 2, y0 + h + 16, et(a), { size: 12, halo: true }), f.text(x0 + w + 8, y0 + h / 2, et(b), { size: 12, a: "start", halo: true }));
    if (o.alt) s.add(f.text(150, y0 + h + 40, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // iki ip: uzunlukları a ve b
  const ipler = (f, a, b) => {
    const k = 200 / Math.max(a, b), s = f.svg(300, 120);
    [[a, 30, f.et("1. ip", "string 1", "Schnur 1")], [b, 80, f.et("2. ip", "string 2", "Schnur 2")]].forEach(([L, y, ad]) => s.add(f.line(30, y, 30 + L * k, y, "ln thick"), f.text(30, y - 12, ad, { size: 11, cls: "mut", a: "start" }), f.text(30 + L * k + 6, y + 4, L + " cm", { size: 12, a: "start" })));
    return s;
  };

  const SEKIL = {
    "mat-9-izgara-alan": [
      (v, f) => izgara(f, v.w, v.h, [[0, v.y1], [v.x2, 0], [v.w, v.h]]),
      (v, f) => izgara(f, v.n, v.n, [[v.k, 0], [v.n, v.k], [v.n - v.k, v.n], [0, v.n - v.k]]),
      (v, f) => izgara(f, v.b + 1, v.h + 1, [[0, 0], [v.b, 0], [v.s + v.a, v.h], [v.s, v.h]]),
      (v, f) => izgara(f, v.w, v.h, [[0, 0], [v.w, 0], [v.w, v.h - v.v], [v.w - v.u, v.h - v.v], [v.w - v.u, v.h], [0, v.h]], { alt: f.et("Alan = ?", "area = ?", "Fläche = ?") }),
      (v, f) => izgara(f, v.w, v.h, [[0, 0], [v.w, 0], [v.w, v.h - v.v], [v.w - v.u, v.h - v.v], [v.w - v.u, v.h], [0, v.h]], { alt: f.et("Çevre = ?", "perimeter = ?", "Umfang = ?") }),
    ],
    "mat-9-ebob-doseme": [
      (v, f) => dikdortgen(f, v.g * v.p, v.g * v.q, { kare: v.g, alt: f.et("Kare sayısı = ?", "number of squares = ?", "Anzahl der Quadrate = ?") }),
      (v, f) => dikdortgen(f, v.g * v.p, v.g * v.q, { kare: v.g, alt: f.et("Karenin kenarı = ?", "side of the square = ?", "Seite des Quadrats = ?") }),
      (v, f) => dikdortgen(f, v.g * v.p * v.q, v.g * v.p * v.q, { karo: [v.g * v.p, v.g * v.q], soru: true, alt: f.et("karo: ", "tile: ", "Fliese: ") + v.g * v.p + " cm × " + v.g * v.q + " cm" }),
      (v, f) => dikdortgen(f, v.g * v.p, v.g * v.q, { agac: v.g }),
      (v, f) => ipler(f, v.g * v.p, v.g * v.q),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Kareli kâğıtta alan ve çevre ----------
  const LS = { w: { min: 5, max: 9 }, h: { min: 4, max: 8 }, u: { min: 1, max: 6 }, v: { min: 1, max: 6 } };
  add({
    id: "mat-9-izgara-alan", topic: "mat-geometri", level: 2,
    ...K({ w: { min: 4, max: 8 }, h: { min: 3, max: 7 }, y1: { min: 1, max: 6 }, x2: { min: 1, max: 7 }, x: "(x2 * (h - y1) + w * y1) / 2", d1: "w * h - x", d2: "x + 1", d3: "x2 * (h - y1) + w * y1", d4: "x - 1" }, ["y1 < h", "x2 < w", "(x2 * (h - y1) + w * y1) % 2 == 0"],
      T("Şekildeki kareli kâğıtta her karenin kenarı 1 birimdir. Köşeleri kare köşelerinde olan taralı üçgenin alanı kaç birimkaredir?",
        "On the squared paper each square has side 1 unit. The shaded triangle has its corners on grid points. What is its area in square units?",
        "Auf dem Karopapier hat jedes Kästchen die Seitenlänge 1. Die Ecken des schraffierten Dreiecks liegen auf Gitterpunkten. Wie groß ist sein Flächeninhalt?"),
      S(["Üçgeni {w} × {h} boyutlu dikdörtgenin içine alalım: dikdörtgenin alanı {=w*h}.", "Dışarıda kalan üç dik üçgenin alanları: {=x2*y1/2}, {=(w-x2)*h/2} ve {=w*(h-y1)/2}.", "Üçgenin alanı = {=w*h} − {=w*h-x} = {x}."],
        ["Enclose the triangle in a {w} × {h} rectangle of area {=w*h}.", "The three right triangles outside it have areas {=x2*y1/2}, {=(w-x2)*h/2} and {=w*(h-y1)/2}.", "Triangle area = {=w*h} − {=w*h-x} = {x}."],
        ["Man umschließt das Dreieck mit einem {w} × {h}-Rechteck der Fläche {=w*h}.", "Die drei rechtwinkligen Dreiecke außen haben die Flächen {=x2*y1/2}, {=(w-x2)*h/2} und {=w*(h-y1)/2}.", "Dreiecksfläche = {=w*h} − {=w*h-x} = {x}."])),
    // Kurgular: üçgen (dikdörtgenden çıkarma), eğik kare, yamuk, L biçiminin alanı, L biçiminin çevresi
    scenarios: [
      {},
      K({ n: { min: 3, max: 8 }, k: { min: 1, max: 7 }, x: "k * k + (n - k) * (n - k)", d1: "n * n", d2: "2 * k * (n - k)", d3: "k * k", d4: "(n - k) * (n - k)" }, ["k < n"],
        T("Şekildeki {n} × {n} kareli bölgede köşeleri kenarlar üzerinde olan eğik bir kare taranmıştır. Taralı karenin alanı kaç birimkaredir?",
          "In the {n} × {n} grid a tilted square with its corners on the sides is shaded. What is its area in square units?",
          "Im {n} × {n}-Gitter ist ein schräges Quadrat schraffiert, dessen Ecken auf den Seiten liegen. Wie groß ist sein Flächeninhalt?"),
        S(["Büyük karenin alanı {=n*n}.", "Köşelerde dik kenarları {k} ve {=n-k} olan 4 eş üçgen kalır: toplam 4 · {k} · {=n-k} / 2 = {=2*k*(n-k)}.", "Taralı kare = {=n*n} − {=2*k*(n-k)} = {x}."],
          ["The big square has area {=n*n}.", "Four equal corner triangles with legs {k} and {=n-k} remain: total 4 · {k} · {=n-k} / 2 = {=2*k*(n-k)}.", "Shaded square = {=n*n} − {=2*k*(n-k)} = {x}."],
          ["Das große Quadrat hat die Fläche {=n*n}.", "In den Ecken bleiben 4 gleiche Dreiecke mit Katheten {k} und {=n-k}: zusammen 4 · {k} · {=n-k} / 2 = {=2*k*(n-k)}.", "Schraffiertes Quadrat = {=n*n} − {=2*k*(n-k)} = {x}."])),
      K({ b: { min: 3, max: 8 }, a: { min: 1, max: 6 }, h: { min: 2, max: 5 }, s: { min: 0, max: 4 }, x: "(a + b) * h / 2", d1: "b * h", d2: "a * h", d3: "(a + b) * h", d4: "(a + b) * h / 2 + h" }, ["a < b", "s + a <= b", "((a + b) * h) % 2 == 0"],
        T("Şekildeki kareli kâğıtta her karenin kenarı 1 birimdir. Köşeleri ızgara noktalarında olan taralı yamuğun alanı kaç birimkaredir?",
          "On the squared paper each square has side 1 unit. What is the area of the shaded trapezoid whose corners are on grid points?",
          "Auf dem Karopapier hat jedes Kästchen die Seitenlänge 1. Wie groß ist der Flächeninhalt des schraffierten Trapezes, dessen Ecken auf Gitterpunkten liegen?"),
        S(["Paralel kenarlar kareleri sayarak {b} ve {a} birimdir; yükseklik {h} birimdir.", "Yamuk alanı = (alt taban + üst taban) · yükseklik / 2.", "({b} + {a}) · {h} / 2 = {x}."],
          ["Counting squares, the parallel sides are {b} and {a} units; the height is {h} units.", "Trapezoid area = (bottom + top) · height / 2.", "({b} + {a}) · {h} / 2 = {x}."],
          ["Durch Abzählen sind die parallelen Seiten {b} und {a} lang, die Höhe {h}.", "Trapezfläche = (untere + obere Seite) · Höhe / 2.", "({b} + {a}) · {h} / 2 = {x}."])),
      K({ ...LS, x: "w * h - u * v", d1: "w * h", d2: "2 * (w + h)", d3: "u * v", d4: "w * h - u * v + u" }, ["u <= w - 2", "v <= h - 2"],
        T("Kareli kâğıda çizilen şekildeki L biçimli bölge, {w} × {h} boyutlu bir dikdörtgenin köşesinden {u} × {v} boyutlu bir dikdörtgen kesilerek elde edilmiştir. Bölgenin alanı kaç birimkaredir?",
          "The L-shaped region on squared paper was made by cutting a {u} × {v} rectangle from a corner of a {w} × {h} rectangle. What is its area in square units?",
          "Der L-förmige Bereich auf Karopapier entstand, indem aus einer Ecke eines {w} × {h}-Rechtecks ein {u} × {v}-Rechteck geschnitten wurde. Wie groß ist sein Flächeninhalt?"),
        S(["Büyük dikdörtgen: {w} · {h} = {=w*h}.", "Kesilen parça: {u} · {v} = {=u*v}.", "Kalan alan = {=w*h} − {=u*v} = {x}."],
          ["Big rectangle: {w} · {h} = {=w*h}.", "Cut piece: {u} · {v} = {=u*v}.", "Remaining area = {=w*h} − {=u*v} = {x}."],
          ["Großes Rechteck: {w} · {h} = {=w*h}.", "Ausgeschnittenes Stück: {u} · {v} = {=u*v}.", "Restfläche = {=w*h} − {=u*v} = {x}."])),
      K({ ...LS, x: "2 * (w + h)", d1: "2 * (w + h) - 2 * u", d2: "2 * (w + h) + 2 * u", d3: "2 * (w + h + u + v)", d4: "w * h - u * v" }, ["u <= w - 2", "v <= h - 2", "d4 != x"],
        T("Kareli kâğıda çizilen şekildeki L biçimli bölge, {w} × {h} boyutlu bir dikdörtgenin köşesinden {u} × {v} boyutlu bir parça kesilerek elde edilmiştir. Bölgenin çevresi kaç birimdir?",
          "The L-shaped region on squared paper was made by cutting a {u} × {v} piece from a corner of a {w} × {h} rectangle. What is its perimeter in units?",
          "Der L-förmige Bereich auf Karopapier entstand, indem aus einer Ecke eines {w} × {h}-Rechtecks ein {u} × {v}-Stück geschnitten wurde. Wie groß ist sein Umfang?"),
        S(["Köşeden parça kesilince kaybolan iki kenarın yerine aynı uzunlukta iki yeni kenar gelir.", "İçe dönen yatay kenar {u}, dikey kenar {v} birimdir; dışta eksilen parçalar da {u} ve {v} birimdir.", "Çevre değişmez: 2 · ({w} + {h}) = {x}."],
          ["Cutting a corner replaces two lost edge pieces with two new edges of the same lengths.", "The new horizontal edge is {u} and the vertical one {v}; the outer pieces lost are also {u} and {v}.", "The perimeter stays 2 · ({w} + {h}) = {x}."],
          ["Beim Abschneiden einer Ecke ersetzen zwei neue Kanten gleicher Länge die weggefallenen Stücke.", "Die neue waagerechte Kante ist {u}, die senkrechte {v}; außen fallen ebenfalls {u} und {v} weg.", "Der Umfang bleibt 2 · ({w} + {h}) = {x}."])),
    ],
  });

  // ---------- 2) EBOB ile döşeme ----------
  const EB = { g: { min: 2, max: 6 }, p: { min: 2, max: 5 }, q: { min: 2, max: 5 } };
  add({
    id: "mat-9-ebob-doseme", topic: "mat-sayilar", level: 2,
    ...K({ ...EB, x: "p * q", d1: "p + q", d2: "g * g * p * q", d3: "p * q * g", d4: "(p + 1) * (q + 1)" }, ["p > q", "gcd(p, q) == 1"],
      T("Boyutları {=g*p} m ve {=g*q} m olan şekildeki dikdörtgen bahçe, hiç boşluk kalmadan birbirine eş ve olabildiğince büyük kare parsellere bölünecektir. Kaç parsel oluşur?",
        "The rectangular garden measuring {=g*p} m by {=g*q} m is to be split, with no gaps, into equal square plots that are as large as possible. How many plots are formed?",
        "Der rechteckige Garten mit {=g*p} m mal {=g*q} m soll lückenlos in gleiche, möglichst große quadratische Beete geteilt werden. Wie viele Beete entstehen?"),
      S(["Karenin kenarı iki boyutu da tam bölmeli ve en büyük olmalı: EBOB({=g*p}, {=g*q}) = {g} m.", "Uzun kenarda {=g*p} ÷ {g} = {p}, kısa kenarda {=g*q} ÷ {g} = {q} kare olur.", "Parsel sayısı {p} · {q} = {x}."],
        ["The side must divide both lengths and be as large as possible: gcd({=g*p}, {=g*q}) = {g} m.", "The long side holds {=g*p} ÷ {g} = {p} squares and the short side {=g*q} ÷ {g} = {q}.", "Number of plots {p} · {q} = {x}."],
        ["Die Seite muss beide Längen teilen und möglichst groß sein: ggT({=g*p}, {=g*q}) = {g} m.", "Die lange Seite fasst {=g*p} ÷ {g} = {p}, die kurze {=g*q} ÷ {g} = {q} Quadrate.", "Anzahl {p} · {q} = {x}."])),
    // Kurgular: parsel sayısı, en büyük karenin kenarı, karoyla en küçük kare zemin, köşelerde ağaç dikimi, ipleri eş parçalara bölme
    scenarios: [
      {},
      K({ ...EB, x: "g", d1: "g * p * q", d2: "2 * g", d3: "p * q", d4: "g + 1" }, ["p > q", "gcd(p, q) == 1"],
        T("Kenarları {=g*p} m ve {=g*q} m olan şekildeki dikdörtgen alan, artık kalmadan eş karelere ayrılacaktır. Karelerin kenarı en fazla kaç metre olabilir?",
          "The rectangle with sides {=g*p} m and {=g*q} m is to be divided into equal squares with nothing left over. At most how many metres can the side of a square be?",
          "Das Rechteck mit den Seiten {=g*p} m und {=g*q} m soll ohne Rest in gleiche Quadrate geteilt werden. Wie viele Meter darf die Quadratseite höchstens sein?"),
        S(["Kare kenarı {=g*p} ve {=g*q} sayılarının ortak böleni olmalıdır.", "En büyük ortak bölen: {=g*p} = {g} · {p}, {=g*q} = {g} · {q} ve {p} ile {q} aralarında asal.", "EBOB = {x} m."],
          ["The square's side must be a common divisor of {=g*p} and {=g*q}.", "Greatest common divisor: {=g*p} = {g} · {p}, {=g*q} = {g} · {q}, and {p}, {q} share no factor.", "gcd = {x} m."],
          ["Die Quadratseite muss gemeinsamer Teiler von {=g*p} und {=g*q} sein.", "Größter gemeinsamer Teiler: {=g*p} = {g} · {p}, {=g*q} = {g} · {q}, und {p}, {q} sind teilerfremd.", "ggT = {x} m."]), { unit: "m" }),
      K({ ...EB, x: "g * p * q", d1: "g * g * p * q", d2: "g", d3: "p * q", d4: "g * (p + q)" }, ["p > q", "gcd(p, q) == 1"],
        T("Kenarları {=g*p} cm ve {=g*q} cm olan dikdörtgen karolar aynı yönde yan yana dizilerek boşluksuz bir kare zemin yapılacaktır. Bu karenin kenarı en az kaç cm olur?",
          "Rectangular tiles of {=g*p} cm by {=g*q} cm are laid side by side, all facing the same way, to cover a square with no gaps. At least how many cm is the side of this square?",
          "Rechteckige Fliesen von {=g*p} cm mal {=g*q} cm werden gleich ausgerichtet lückenlos zu einem Quadrat gelegt. Wie viele cm misst dessen Seite mindestens?"),
        S(["Karenin kenarı hem {=g*p} hem {=g*q} sayısının katı olmalıdır.", "En küçük ortak kat: EKOK({=g*p}, {=g*q}) = {g} · {p} · {q}.", "Kenar = {x} cm."],
          ["The side must be a multiple of both {=g*p} and {=g*q}.", "Least common multiple: lcm({=g*p}, {=g*q}) = {g} · {p} · {q}.", "Side = {x} cm."],
          ["Die Seite muss Vielfaches von {=g*p} und {=g*q} sein.", "Kleinstes gemeinsames Vielfaches: kgV({=g*p}, {=g*q}) = {g} · {p} · {q}.", "Seite = {x} cm."]), { unit: "cm" }),
      K({ ...EB, x: "2 * (p + q)", d1: "p * q", d2: "2 * (p + q) + 4", d3: "p + q", d4: "2 * g * (p + q)" }, ["p > q", "gcd(p, q) == 1"],
        T("Kenarları {=g*p} m ve {=g*q} m olan dikdörtgen bir bahçenin çevresine, her köşede birer tane olmak üzere, ardışık ikisi arasındaki uzaklık eşit ve olabildiğince büyük olacak biçimde fidan dikilecektir. En az kaç fidan gerekir?",
          "Saplings are planted around a rectangular garden of {=g*p} m by {=g*q} m, one at each corner, with equal and as large as possible gaps between neighbours. How many saplings are needed?",
          "Um einen rechteckigen Garten von {=g*p} m mal {=g*q} m werden Setzlinge gepflanzt, je einer an jeder Ecke, mit gleichen und möglichst großen Abständen. Wie viele Setzlinge werden gebraucht?"),
        S(["Aralık her iki kenarı da tam bölmeli ve en büyük olmalı: EBOB = {g} m.", "Çevre 2 · ({=g*p} + {=g*q}) = {=2*g*(p+q)} m.", "Kapalı bir çizgide fidan sayısı = çevre ÷ aralık = {=2*g*(p+q)} ÷ {g} = {x}."],
          ["The gap must divide both sides and be as large as possible: gcd = {g} m.", "Perimeter 2 · ({=g*p} + {=g*q}) = {=2*g*(p+q)} m.", "On a closed loop, saplings = perimeter ÷ gap = {=2*g*(p+q)} ÷ {g} = {x}."],
          ["Der Abstand muss beide Seiten teilen und möglichst groß sein: ggT = {g} m.", "Umfang 2 · ({=g*p} + {=g*q}) = {=2*g*(p+q)} m.", "Auf einer geschlossenen Linie: Anzahl = Umfang ÷ Abstand = {=2*g*(p+q)} ÷ {g} = {x}."])),
      K({ ...EB, x: "p + q", d1: "p * q", d2: "g", d3: "p + q + 2", d4: "g * (p + q)" }, ["p > q", "gcd(p, q) == 1"],
        T("Şekildeki {=g*p} cm ve {=g*q} cm uzunluğundaki iki ip, hiç artık kalmadan eşit uzunlukta ve olabildiğince uzun parçalara kesilecektir. Toplam kaç parça elde edilir?",
          "Two strings of {=g*p} cm and {=g*q} cm are cut, with nothing left over, into pieces of equal length that are as long as possible. How many pieces are obtained in total?",
          "Zwei Schnüre von {=g*p} cm und {=g*q} cm werden ohne Rest in gleich lange, möglichst lange Stücke geschnitten. Wie viele Stücke entstehen insgesamt?"),
        S(["Parça boyu iki uzunluğu da bölmeli ve en büyük olmalı: EBOB = {g} cm.", "1. ipten {=g*p} ÷ {g} = {p}, 2. ipten {=g*q} ÷ {g} = {q} parça çıkar.", "Toplam {p} + {q} = {x} parça."],
          ["The piece length must divide both and be as large as possible: gcd = {g} cm.", "String 1 gives {=g*p} ÷ {g} = {p} pieces, string 2 gives {=g*q} ÷ {g} = {q}.", "Total {p} + {q} = {x} pieces."],
          ["Die Stücklänge muss beide teilen und möglichst groß sein: ggT = {g} cm.", "Schnur 1 ergibt {=g*p} ÷ {g} = {p} Stücke, Schnur 2 {=g*q} ÷ {g} = {q}.", "Zusammen {p} + {q} = {x} Stücke."])),
    ],
  });
})();
