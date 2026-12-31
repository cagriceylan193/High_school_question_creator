// MATEMATİK · 9. sınıf (Maarif MAT.9.1 mutlak değerin aralık bağlamında kullanımı, MAT.9.2 mutlak değer fonksiyonu:
// parçalı gösterim, en küçük ve en büyük değer, grafik), zor düzey: uzaklıklar toplamı fonksiyonunun en küçük ve
// en büyük değeri; mutlak değerle verilen uzaklık koşullarının belirttiği aralıklar; mutlak değer fonksiyonlarının
// grafikleri ve kesişimleri (şekilli: sayı doğrusu ve grafik).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-mutlak-zor.js tam sayıları ve küçük adımlı gerçek sayıları
// tek tek tarayarak denklem ve eşitsizlikleri sağlayanları sayar, en küçük ve en büyük değerleri bulur.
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
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };
  const dogru = (f, a, b, isaretler, o) => {
    const s = f.svg(310, o && o.yuk ? o.yuk : 110), X = (v) => 25 + ((v - a) / (b - a)) * 260, Y = 60;
    s.add(f.arrow(15, Y, 297, Y));
    const hane = Math.max(String(Math.round(a)).length, String(Math.round(b)).length), adim = Math.max(1, Math.ceil((b - a) / (hane >= 3 ? 6 : 14)));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 4, X(v), Y + 4, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 18, String(v).replace("-", "−"), { size: 10 })); }
    (isaretler || []).forEach(([v, yz, sinif]) => s.add(f.dot(X(v), Y, 4), f.text(X(v), Y - 12, yz, { size: 12, cls: sinif || "b", halo: true })));
    if (o && o.aralik) { const [p, q] = o.aralik; s.add(f.line(X(p), Y - 26, X(q), Y - 26, "plot"), f.line(X(p), Y - 31, X(p), Y - 21, "ln"), f.line(X(q), Y - 31, X(q), Y - 21, "ln")); }
    if (o && o.not) s.add(f.text(155, (o.yuk || 110) - 6, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-mutlak-uzaklik-toplam": [
      (v, f) => dogru(f, v.a - 2, v.c + 2, [[v.a, "A"], [v.b, "B"], [v.c, "C"]], { not: L(f, "üç evin konumu", "positions of three houses", "Lage von drei Häusern") }),
      (v, f) => dogru(f, v.a - v.e - 2, v.b + v.e + 2, [[v.a, "A"], [v.b, "B"]], { not: L(f, "A ve B noktalarına uzaklıklar toplamı " + v.d, "sum of distances to A and B is " + v.d, "Abstandssumme zu A und B ist " + v.d) }),
      (v, f) => dogru(f, v.a - 2, v.b + 2, [[v.a, "A"], [v.b, "B"]], { aralik: [v.a, v.b], not: "f(x) = |x − a| + |x − b|" }),
      (v, f) => dogru(f, v.a - 2, v.d + 2, [[v.a, "P"], [v.b, "R"], [v.c, "S"], [v.d, "T"]], { not: L(f, "dört durak", "four stops", "vier Haltestellen") }),
      (v, f) => dogru(f, v.a - 3, v.b + 3, [[v.a, "A"], [v.b, "B"]], { not: L(f, "A'ya uzaklık − B'ye uzaklık", "distance to A − distance to B", "Abstand zu A − Abstand zu B") }),
    ],
    "mat-9-mutlak-cift-esitsizlik": [
      (v, f) => dogru(f, v.a - v.M - 1, v.a + v.M + 1, [[v.a, "a"]], { not: L(f, "a noktasına uzaklık " + v.m + " ile " + v.M + " arasında", "distance to a between " + v.m + " and " + v.M, "Abstand zu a zwischen " + v.m + " und " + v.M) }),
      (v, f) => dogru(f, Math.floor((v.a - v.b) / 2) - 1, Math.ceil((v.a + v.b) / 2) + 1, [[v.a / 2, ""]], { not: L(f, "orta nokta " + (v.a / 2), "midpoint " + (v.a / 2), "Mittelpunkt " + (v.a / 2)) }),
      (v, f) => dogru(f, -v.n - 1, v.n + 1, [[v.a, "a"], [-v.n, ""], [v.n, ""]], { aralik: [-v.n, v.n], not: "|x| ≤ " + v.n }),
      (v, f) => dogru(f, Math.min(v.a - v.r1, v.b - v.r2) - 1, Math.max(v.a + v.r1, v.b + v.r2) + 1, [[v.a, "a"], [v.b, "b"]], { not: L(f, "iki merkez", "two centres", "zwei Mittelpunkte") }),
      (v, f) => dogru(f, -v.a - 3, v.a + 3, [[-v.a, "−" + v.a], [v.a, String(v.a)]], { not: L(f, "−" + v.a + " ve " + v.a + " noktalarına uzaklıklar", "distances to −" + v.a + " and " + v.a, "Abstände zu −" + v.a + " und " + v.a) }),
    ],
    "mat-9-mutlak-grafik-kesisim": [
      (v, f) => grafik(f, [[(x) => Math.abs(Math.abs(x - v.a) - v.b), v.a - v.b - v.c - 1, v.a + v.b + v.c + 1]], { x: [Math.min(-1, v.a - v.b - v.c - 2), v.a + v.b + v.c + 2], y: [-1, v.b + v.c + 2], yatay: [[v.c, "y = " + v.c]], not: "f(x) = ||x − " + v.a + "| − " + v.b + "|" }),
      (v, f) => { const lo = Math.min(0, v.r2, v.r1, v.a) - 2, hi = Math.max(v.r1, v.r2, v.a, v.b / 2) + 2; return grafik(f, [[(x) => Math.abs(x - v.a), lo, hi], [(x) => Math.abs(2 * x - v.b), lo, hi]], { x: [lo, hi], y: [-1, Math.max(Math.abs(v.r1 - v.a), Math.abs(v.r2 - v.a)) + 3], nokta: [[v.r1, Math.abs(v.r1 - v.a), ""], [v.r2, Math.abs(v.r2 - v.a), ""]], not: L(f, "f ve g grafikleri", "graphs of f and g", "Graphen von f und g") }); },
      (v, f) => grafik(f, [[(x) => Math.abs(x - v.a), Math.min(0, -v.bb) - 1, v.a + 4], [(x) => x + v.bb, Math.min(0, -v.bb) - 1, v.a + 4]], { x: [Math.min(-1, -v.bb - 2), v.a + 4], y: [-2, v.a + v.bb + 5], not: L(f, "f(x) = |x − a| ve eğik doğru", "f(x) = |x − a| and a slanted line", "f(x) = |x − a| und eine schräge Gerade") }),
      (v, f) => grafik(f, [[(x) => Math.abs(x - v.a), -1, v.a * 1.6 + 1], [(x) => x, -1, v.a * 1.6 + 1]], { x: [-1, v.a * 1.6 + 2], y: [-1, v.a * 1.6 + 2], not: L(f, "f(x) = |x − " + v.a + "| ve y = x", "f(x) = |x − " + v.a + "| and y = x", "f(x) = |x − " + v.a + "| und y = x") }),
      (v, f) => dogru(f, v.a - 3, v.b + 3, [[v.a, "A"], [v.b, "B"]], { not: L(f, "uzaklıklar toplamı " + v.c + " sayısından küçük", "sum of distances less than " + v.c, "Abstandssumme kleiner als " + v.c) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // "x − a" ifadesini a'nın işaretine göre yazar: x − 3, x + 2, x.
  const MX = (v) => `{if:${v} < 0|x + {=-${v}}|}{if:${v} == 0|x|}{if:${v} > 0|x − {${v}}|}`;
  // "x + b" ifadesini b'nin işaretine göre yazar.
  const PX = (v) => `{if:${v} < 0|x − {=-${v}}|}{if:${v} == 0|x|}{if:${v} > 0|x + {${v}}|}`;

  // ---------- 1) Uzaklıklar toplamı ----------
  add({
    id: "mat-9-mutlak-uzaklik-toplam", topic: "mat-mutlak", level: 3,
    ...K({ a: { min: -5, max: 3 }, gb: { min: 1, max: 6 }, gc: { min: 1, max: 6 }, b: "a + gb", c: "b + gc", x: "c - a", d1: "c - b", d2: "(c - a) + (b - a)", d3: "c - a + gc", d4: "c - a + 1" }, ["gb != gc"],
      T(`Bir sokaktaki üç evin konumları sayı doğrusunda {a}, {b} ve {c} noktalarıdır (şekil). Bir çöp konteyneri x noktasına konursa evlere uzaklıklar toplamı f(x) = |${MX("a")}| + |${MX("b")}| + |${MX("c")}| olur. Bu toplam en az kaç birim olabilir?`,
        `Three houses on a street are at {a}, {b} and {c} on the number line (figure). If a bin is placed at x, the sum of its distances to the houses is f(x) = |${MX("a")}| + |${MX("b")}| + |${MX("c")}|. What is the least possible value of this sum?`,
        `Drei Häuser einer Straße liegen auf dem Zahlenstrahl bei {a}, {b} und {c} (Abbildung). Steht ein Container bei x, ist die Summe der Abstände zu den Häusern f(x) = |${MX("a")}| + |${MX("b")}| + |${MX("c")}|. Wie klein kann diese Summe höchstens werden?`),
      S(["x, A ile C arasında olduğu sürece A ve C uzaklıklarının toplamı {=c-a} birimdir.", "B'ye uzaklık x = {b} iken 0 olur; konteyner ortadaki evin önüne konmalıdır.", "f({b}) = {=b-a} + 0 + {=c-b} = {x}."],
        ["While x lies between A and C, the distances to A and C add up to {=c-a}.", "The distance to B is 0 when x = {b}; the bin goes in front of the middle house.", "f({b}) = {=b-a} + 0 + {=c-b} = {x}."],
        ["Solange x zwischen A und C liegt, ist die Summe der Abstände zu A und C gleich {=c-a}.", "Der Abstand zu B ist 0 für x = {b}; der Container steht vor dem mittleren Haus.", "f({b}) = {=b-a} + 0 + {=c-b} = {x}."])),
    // Kurgular: üç noktaya uzaklıklar toplamının en küçüğü, iki noktaya uzaklıklar toplamı denkleminin büyük kökü, en küçük değeri veren tam sayılar, dört noktada en küçük toplam, uzaklıklar farkının en büyüğü
    scenarios: [
      {},
      K({ a: { min: -3, max: 4 }, g: { min: 2, max: 6 }, e: { min: 1, max: 5 }, b: "a + g", d: "g + 2 * e", x: "b + e", d1: "d", d2: "b + 2 * e", d3: "b", d4: "a + b + e" }, ["x > 0", "d3 > 0", "d4 > 0", "d4 != x"],
        T(`f(x) = |${MX("a")}| + |${MX("b")}| fonksiyonu {d} değerini iki farklı x için alır (şekil). Bu iki x değerinden büyük olanı kaçtır?`,
          `The function f(x) = |${MX("a")}| + |${MX("b")}| takes the value {d} at two different x (figure). What is the larger of these x values?`,
          `Die Funktion f(x) = |${MX("a")}| + |${MX("b")}| nimmt den Wert {d} an zwei Stellen x an (Abbildung). Welche der beiden ist die größere?`),
        S(["{a} ile {b} arasındaki her noktada toplam {g} olur; {d} daha büyük olduğundan kökler bu aralığın dışındadır.", "x > {b} iken toplam 2x − {=a+b} olur: 2x − {=a+b} = {d}.", "x = {x}; öbür kök simetrik olarak {=a-e} bulunur."],
          ["At every point between {a} and {b} the sum is {g}; since {d} is larger, the roots lie outside.", "For x > {b} the sum is 2x − {=a+b}: 2x − {=a+b} = {d}.", "x = {x}; the other root is symmetric at {=a-e}."],
          ["Zwischen {a} und {b} ist die Summe überall {g}; da {d} größer ist, liegen die Lösungen außerhalb.", "Für x > {b} ist die Summe 2x − {=a+b}: 2x − {=a+b} = {d}.", "x = {x}; die andere Lösung liegt symmetrisch bei {=a-e}."])),
      K({ a: { min: -6, max: 3 }, g: { min: 3, max: 9 }, b: "a + g", x: "g + 1", d1: "g", d2: "g + 2", d3: "g - 1", d4: "2" }, [],
        T(`f(x) = |${MX("a")}| + |${MX("b")}| fonksiyonu en küçük değerini birden çok noktada alır (şekil). Bu noktalardan kaç tanesi tam sayıdır?`,
          `The function f(x) = |${MX("a")}| + |${MX("b")}| takes its least value at more than one point (figure). How many of these points are integers?`,
          `Die Funktion f(x) = |${MX("a")}| + |${MX("b")}| nimmt ihren kleinsten Wert an mehreren Stellen an (Abbildung). Wie viele dieser Stellen sind ganze Zahlen?`),
        S(["{a} ≤ x ≤ {b} iken f(x) = {g} olur; aralığın dışında değer {g} sayısından büyüktür.", "En küçük değer, kapalı aralık [{a}, {b}] üzerinde alınır.", "Bu aralıktaki tam sayılar {b} − ({a}) + 1 = {x} tanedir."],
          ["For {a} ≤ x ≤ {b}, f(x) = {g}; outside this interval the value is larger.", "The least value is taken on the closed interval [{a}, {b}].", "It contains {b} − ({a}) + 1 = {x} integers."],
          ["Für {a} ≤ x ≤ {b} ist f(x) = {g}; außerhalb ist der Wert größer.", "Der kleinste Wert wird auf dem Intervall [{a}, {b}] angenommen.", "Es enthält {b} − ({a}) + 1 = {x} ganze Zahlen."])),
      K({ a: { min: -6, max: 2 }, g1: { min: 1, max: 5 }, g2: { min: 1, max: 5 }, g3: { min: 1, max: 5 }, b: "a + g1", c: "b + g2", d: "c + g3", x: "(d - a) + (c - b)", d1: "d - a", d2: "c - b", d3: "x + 1", d4: "(d - a) + (b - a)" }, ["d4 != x"],
        T(`Bir otobüs hattının dört durağı sayı doğrusunda {a}, {b}, {c} ve {d} noktalarındadır (şekil). Hat üzerinde x noktasındaki bir büfeye dört duraktan uzaklıkların toplamı en az kaç birim olabilir?`,
          `The four stops of a bus line are at {a}, {b}, {c} and {d} on the number line (figure). What is the least possible sum of the distances from the four stops to a kiosk at a point x on the line?`,
          `Die vier Haltestellen einer Buslinie liegen auf dem Zahlenstrahl bei {a}, {b}, {c} und {d} (Abbildung). Wie klein kann die Summe der Abstände der vier Haltestellen zu einem Kiosk an einer Stelle x der Linie höchstens werden?`),
        S(["Dış duraklar P ve T için x bu ikisinin arasındayken uzaklıklar toplamı {=d-a} olur.", "İç duraklar R ve S için x bu ikisinin arasındayken toplam {=c-b} olur.", "x, {b} ile {c} arasındayken en küçük toplam {=d-a} + {=c-b} = {x}."],
          ["For the outer stops P and T the distances add up to {=d-a} while x is between them.", "For the inner stops R and S they add up to {=c-b} while x is between them.", "With x between {b} and {c} the least sum is {=d-a} + {=c-b} = {x}."],
          ["Für die äußeren Haltestellen P und T ist die Summe {=d-a}, solange x dazwischen liegt.", "Für die inneren R und S ist sie {=c-b}, solange x dazwischen liegt.", "Für x zwischen {b} und {c} ist die kleinste Summe {=d-a} + {=c-b} = {x}."])),
      K({ a: { min: -5, max: 3 }, g: { min: 2, max: 8 }, k: { min: 1, max: 9 }, b: "a + g", x: "g + k", d1: "k", d2: "g", d3: "2 * g + k", d4: "g - k + 20" }, ["d2 != d1"],
        T(`f(x) = |${MX("a")}| − |${MX("b")}| + {k} fonksiyonunun alabileceği en büyük değer kaçtır (şekil)?`,
          `What is the greatest value of the function f(x) = |${MX("a")}| − |${MX("b")}| + {k} (figure)?`,
          `Was ist der größte Wert der Funktion f(x) = |${MX("a")}| − |${MX("b")}| + {k} (Abbildung)?`),
        S(["A'ya ve B'ye uzaklıkların farkı, iki nokta arasındaki {g} birimlik uzaklıktan büyük olamaz.", "x ≥ {b} iken fark tam {g} olur.", "En büyük değer {g} + {k} = {x}."],
          ["The difference of the distances to A and B cannot exceed the distance {g} between them.", "For x ≥ {b} the difference is exactly {g}.", "The greatest value is {g} + {k} = {x}."],
          ["Der Unterschied der Abstände zu A und B ist höchstens ihr Abstand {g}.", "Für x ≥ {b} ist er genau {g}.", "Der größte Wert ist {g} + {k} = {x}."])),
    ],
  });

  // ---------- 2) İki koşullu mutlak değer eşitsizlikleri ----------
  add({
    id: "mat-9-mutlak-cift-esitsizlik", topic: "mat-mutlak", level: 3,
    ...K({ a: { min: -6, max: 6 }, m: { min: 1, max: 4 }, gm: { min: 1, max: 5 }, M: "m + gm", x: "2 * (M - m + 1)", d1: "M - m + 1", d2: "2 * (M - m)", d3: "2 * M + 1", d4: "2 * (M - m + 1) + 1" }, [],
      T(`{m} ≤ |${MX("a")}| ≤ {M} eşitsizliğini sağlayan kaç x tam sayısı vardır (şekil)?`,
        `How many integers x satisfy {m} ≤ |${MX("a")}| ≤ {M} (figure)?`,
        `Wie viele ganze Zahlen x erfüllen {m} ≤ |${MX("a")}| ≤ {M} (Abbildung)?`),
      S(["x, {a} noktasına en az {m}, en çok {M} birim uzaklıktadır.", "Sağ tarafta {=a+m}, …, {=a+M} ve sol tarafta {=a-M}, …, {=a-m} sayıları vardır.", "Her tarafta {=M-m+1} sayı; toplam {x}."],
        ["x is at least {m} and at most {M} units from {a}.", "On the right: {=a+m}, …, {=a+M}; on the left: {=a-M}, …, {=a-m}.", "{=M-m+1} numbers on each side; {x} in total."],
        ["x ist mindestens {m} und höchstens {M} Einheiten von {a} entfernt.", "Rechts: {=a+m}, …, {=a+M}; links: {=a-M}, …, {=a-m}.", "Je Seite {=M-m+1} Zahlen; zusammen {x}."])),
    // Kurgular: halka biçimli uzaklık koşulu, katsayılı mutlak değer eşitsizliği, iki koşulun birlikte sağlanması, iki aralığın ortak kısmının uzunluğu, simetrik iki uzaklığın toplamı
    scenarios: [
      {},
      K({ a: { min: -7, max: 9 }, b: { min: 3, max: 12 }, x: "ceil((a + b) / 2) - floor((a - b) / 2) - 1", d1: "x + 1", d2: "x + 2", d3: "2 * b + 1", d4: "x - 1" }, [],
        T(`Bir bilgi yarışmasında oyuncu bir x tam sayısı söylüyor; |{if:a < 0|2x + {=-a}|}{if:a == 0|2x|}{if:a > 0|2x − {a}|}| < {b} koşulu sağlanırsa puan alıyor (şekil). Puan kazandıran kaç farklı tam sayı vardır?`,
          `In a quiz a player names an integer x and scores if |{if:a < 0|2x + {=-a}|}{if:a == 0|2x|}{if:a > 0|2x − {a}|}| < {b} (figure). How many different integers score?`,
          `In einem Quiz nennt man eine ganze Zahl x und punktet, wenn |{if:a < 0|2x + {=-a}|}{if:a == 0|2x|}{if:a > 0|2x − {a}|}| < {b} gilt (Abbildung). Wie viele verschiedene ganze Zahlen bringen Punkte?`),
        S(["−{b} < 2x − ({a}) < {b} yazılır; her taraf ({a}) eklenip 2 ile bölünür.", "{=(a-b)/2:1} < x < {=(a+b)/2:1}.", "Bu açık aralıktaki tam sayılar {x} tanedir."],
          ["Write −{b} < 2x − ({a}) < {b}; add ({a}) and divide by 2.", "{=(a-b)/2:1} < x < {=(a+b)/2:1}.", "This open interval contains {x} integers."],
          ["Man schreibt −{b} < 2x − ({a}) < {b}; addiert ({a}) und teilt durch 2.", "{=(a-b)/2:1} < x < {=(a+b)/2:1}.", "Dieses offene Intervall enthält {x} ganze Zahlen."])),
      K({ n: { min: 5, max: 10 }, m: { min: 2, max: 4 }, a: { min: -5, max: 5 }, x: "2 * n - 2 * m + 2", d1: "2 * n + 1", d2: "2 * m - 1", d3: "2 * n - 2 * m", d4: "2 * n - 2 * m + 4" }, ["abs(a) <= n - m + 1"],
        T(`Hem |x| ≤ {n} hem de |${MX("a")}| ≥ {m} eşitsizliğini sağlayan kaç x tam sayısı vardır (şekil)?`,
          `How many integers x satisfy both |x| ≤ {n} and |${MX("a")}| ≥ {m} (figure)?`,
          `Wie viele ganze Zahlen x erfüllen sowohl |x| ≤ {n} als auch |${MX("a")}| ≥ {m} (Abbildung)?`),
        S(["|x| ≤ {n} koşulunu {=2*n+1} tam sayı sağlar.", "Bunlardan {a} noktasına {m} birimden az uzak olanlar {=a-m+1}, …, {=a+m-1}: {=2*m-1} sayı.", "Kalan {=2*n+1} − {=2*m-1} = {x}."],
          ["|x| ≤ {n} holds for {=2*n+1} integers.", "Those less than {m} from {a} are {=a-m+1}, …, {=a+m-1}: {=2*m-1} numbers.", "Remaining: {=2*n+1} − {=2*m-1} = {x}."],
          ["|x| ≤ {n} gilt für {=2*n+1} ganze Zahlen.", "Weniger als {m} von {a} entfernt sind {=a-m+1}, …, {=a+m-1}: {=2*m-1} Zahlen.", "Übrig: {=2*n+1} − {=2*m-1} = {x}."])),
      K({ a: { min: -5, max: 4 }, r1: { min: 2, max: 6 }, r2: { min: 2, max: 6 }, gb: { min: 2, max: 8 }, b: "a + gb", x: "min(a + r1, b + r2) - max(a - r1, b - r2)", d1: "2 * r1", d2: "2 * r2", d3: "r1 + r2", d4: "gb" }, ["x > 0", "x < 2 * r1", "x < 2 * r2"],
        T(`|${MX("a")}| ≤ {r1} ve |${MX("b")}| ≤ {r2} eşitsizliklerinin ortak çözüm kümesi bir kapalı aralıktır (şekil). Bu aralığın uzunluğu kaç birimdir?`,
          `The common solution set of |${MX("a")}| ≤ {r1} and |${MX("b")}| ≤ {r2} is a closed interval (figure). How long is this interval?`,
          `Die gemeinsame Lösungsmenge von |${MX("a")}| ≤ {r1} und |${MX("b")}| ≤ {r2} ist ein abgeschlossenes Intervall (Abbildung). Wie lang ist es?`),
        S(["Birinci eşitsizlik [{=a-r1}, {=a+r1}], ikincisi [{=b-r2}, {=b+r2}] aralığını verir.", "Ortak kısım [{=max(a-r1,b-r2)}, {=min(a+r1,b+r2)}] aralığıdır.", "Uzunluk {=min(a+r1,b+r2)} − ({=max(a-r1,b-r2)}) = {x}."],
          ["The first gives [{=a-r1}, {=a+r1}], the second [{=b-r2}, {=b+r2}].", "Their common part is [{=max(a-r1,b-r2)}, {=min(a+r1,b+r2)}].", "Length {=min(a+r1,b+r2)} − ({=max(a-r1,b-r2)}) = {x}."],
          ["Die erste ergibt [{=a-r1}, {=a+r1}], die zweite [{=b-r2}, {=b+r2}].", "Der gemeinsame Teil ist [{=max(a-r1,b-r2)}, {=min(a+r1,b+r2)}].", "Länge {=min(a+r1,b+r2)} − ({=max(a-r1,b-r2)}) = {x}."])),
      K({ a: { min: 1, max: 5 }, e: { min: 0, max: 8 }, c: "2 * a + e", x: "2 * floor(c / 2) + 1", d1: "x + 2", d2: "x - 2", d3: "2 * a + 1", d4: "floor(c / 2) + 1" }, [],
        T(`Sayı doğrusunda iki istasyon −{a} ve {a} noktalarındadır. İki istasyona uzaklıklarının toplamı en çok {c} birim olan, yani |x − {a}| + |x + {a}| ≤ {c} koşulunu sağlayan kaç tam sayı noktası vardır (şekil)?`,
          `Two stations lie at −{a} and {a} on the number line. How many integer points have a total distance of at most {c} to the two stations, that is |x − {a}| + |x + {a}| ≤ {c} (figure)?`,
          `Zwei Stationen liegen bei −{a} und {a} auf dem Zahlenstrahl. Wie viele ganzzahlige Punkte haben zu beiden Stationen zusammen höchstens den Abstand {c}, also |x − {a}| + |x + {a}| ≤ {c} (Abbildung)?`),
        S(["−{a} ≤ x ≤ {a} iken toplam {=2*a} olur ve eşitsizlik sağlanır.", "x > {a} iken toplam 2x olur: 2x ≤ {c}; x < −{a} iken −2x ≤ {c}. Birlikte |x| ≤ {=c/2:1}.", "Tam sayılar −{=floor(c/2)}, …, {=floor(c/2)}: {x} tane."],
          ["For −{a} ≤ x ≤ {a} the sum is {=2*a} and the inequality holds.", "For x > {a} the sum is 2x: 2x ≤ {c}; for x < −{a}, −2x ≤ {c}. Together |x| ≤ {=c/2:1}.", "Integers −{=floor(c/2)}, …, {=floor(c/2)}: {x} of them."],
          ["Für −{a} ≤ x ≤ {a} ist die Summe {=2*a} und die Ungleichung gilt.", "Für x > {a} ist die Summe 2x: 2x ≤ {c}; für x < −{a}: −2x ≤ {c}. Zusammen |x| ≤ {=c/2:1}.", "Ganze Zahlen −{=floor(c/2)}, …, {=floor(c/2)}: {x} Stück."])),
    ],
  });

  // ---------- 3) Mutlak değer fonksiyonlarının grafikleri ve kesişimleri ----------
  add({
    id: "mat-9-mutlak-grafik-kesisim", topic: "mat-mutlak", level: 3,
    ...K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, c: { min: 1, max: 6 }, x: "2 * a * if(b > c, 2, 1) + if(b == c, a, 0)", d1: "a", d2: "5 * a", d3: "6 * a", d4: "a + b + c" }, [],
      T(`Şekilde f(x) = ||x − {a}| − {b}| fonksiyonunun grafiği ve y = {c} doğrusu verilmiştir. Grafik ile doğrunun ortak noktalarının apsisleri toplamı kaçtır?`,
        `The figure shows the graph of f(x) = ||x − {a}| − {b}| and the line y = {c}. What is the sum of the x-coordinates of their common points?`,
        `Die Abbildung zeigt den Graphen von f(x) = ||x − {a}| − {b}| und die Gerade y = {c}. Wie groß ist die Summe der x-Koordinaten ihrer gemeinsamen Punkte?`),
      S(["Dıştaki mutlak değer açılır: |x − {a}| = {=b+c} ya da |x − {a}| = {=b-c}.", "{if:b > c|İki eşitlik de pozitif uzaklık verir; her biri {a} etrafında simetrik iki kök, toplamı {=2*a}.|}{if:b == c|İlki iki kök (toplamı {=2*a}), ikincisi yalnız x = {a} kökünü verir.|}{if:b < c|Uzaklık negatif olamayacağından yalnız ilki iki kök verir; toplamları {=2*a}.|}", "Köklerin toplamı {x}."],
        ["Open the outer bars: |x − {a}| = {=b+c} or |x − {a}| = {=b-c}.", "{if:b > c|Both give a positive distance; each has two roots symmetric about {a}, adding to {=2*a}.|}{if:b == c|The first gives two roots (sum {=2*a}), the second only x = {a}.|}{if:b < c|A distance cannot be negative, so only the first gives two roots; they add to {=2*a}.|}", "The sum of the roots is {x}."],
        ["Äußere Beträge auflösen: |x − {a}| = {=b+c} oder |x − {a}| = {=b-c}.", "{if:b > c|Beide liefern einen positiven Abstand; je zwei Lösungen symmetrisch um {a}, Summe {=2*a}.|}{if:b == c|Die erste liefert zwei Lösungen (Summe {=2*a}), die zweite nur x = {a}.|}{if:b < c|Ein Abstand ist nie negativ, nur die erste liefert zwei Lösungen; Summe {=2*a}.|}", "Die Summe der Lösungen ist {x}."])),
    // Kurgular: iç içe mutlak değer grafiğinin yatay doğruyla ortak noktaları, iki mutlak değer grafiğinin kesişimi, mutlak değer grafiği ile eğik doğru, grafiğin y = x doğrusunun altında kaldığı yer, iki eve uzaklıklar toplamıyla buluşma noktaları
    scenarios: [
      {},
      K({ a: { min: -3, max: 6 }, s: { min: 1, max: 6 }, b: "3 * s - a", r1: "b - a", r2: "s", x: "r1 + r2", d1: "b", d2: "a + b", d3: "x + 1", d4: "2 * x" }, ["s != a", "x > 0", "d1 > 0", "d2 > 0", "r1 != r2"],
        T(`Şekilde f(x) = |${MX("a")}| ve g(x) = |{if:b < 0|2x + {=-b}|}{if:b == 0|2x|}{if:b > 0|2x − {b}|}| fonksiyonlarının grafikleri verilmiştir. İki grafiğin kesişim noktalarının apsisleri toplamı kaçtır?`,
          `The figure shows the graphs of f(x) = |${MX("a")}| and g(x) = |{if:b < 0|2x + {=-b}|}{if:b == 0|2x|}{if:b > 0|2x − {b}|}|. What is the sum of the x-coordinates of their intersection points?`,
          `Die Abbildung zeigt die Graphen von f(x) = |${MX("a")}| und g(x) = |{if:b < 0|2x + {=-b}|}{if:b == 0|2x|}{if:b > 0|2x − {b}|}|. Wie groß ist die Summe der x-Koordinaten ihrer Schnittpunkte?`),
        S(["İki ifade ya eşittir ya da birbirinin tersidir.", "x − ({a}) = 2x − ({b}) ise x = {r1}; x − ({a}) = −(2x − ({b})) ise 3x = {=a+b}, x = {r2}.", "Kökler toplamı {r1} + {r2} = {x}."],
          ["The two expressions are either equal or opposite.", "x − ({a}) = 2x − ({b}) gives x = {r1}; x − ({a}) = −(2x − ({b})) gives 3x = {=a+b}, x = {r2}.", "Sum of roots {r1} + {r2} = {x}."],
          ["Die beiden Terme sind gleich oder entgegengesetzt.", "x − ({a}) = 2x − ({b}) ergibt x = {r1}; x − ({a}) = −(2x − ({b})) ergibt 3x = {=a+b}, x = {r2}.", "Summe der Lösungen {r1} + {r2} = {x}."])),
      K({ r: { min: 1, max: 9 }, t: { min: 1, max: 6 }, a: "r + t", bb: "t - r", x: "r", d1: "a", d2: "a + bb", d3: "r + 1", d4: "r + t + 3" }, ["d2 > 0", "d2 != x", "d2 != d1"],
        T(`Şekilde f(x) = |x − {a}| fonksiyonunun grafiği ile g(x) = ${PX("bb")} doğrusu verilmiştir. Grafiklerin kesiştiği noktanın apsisi kaçtır?`,
          `The figure shows the graph of f(x) = |x − {a}| and the line g(x) = ${PX("bb")}. What is the x-coordinate of their intersection point?`,
          `Die Abbildung zeigt den Graphen von f(x) = |x − {a}| und die Gerade g(x) = ${PX("bb")}. Welche x-Koordinate hat ihr Schnittpunkt?`),
        S([`x ≥ {a} iken denklem x − {a} = ${PX("bb")} olur; bu {=-a} = {bb} demektir ve yanlıştır.`, `x < {a} iken {a} − x = ${PX("bb")}, yani 2x = {=a-bb}.`, "x = {x}; sağ taraf {=x+bb} olup negatif değildir, kök geçerlidir."],
          [`For x ≥ {a} the equation reads x − {a} = ${PX("bb")}, i.e. {=-a} = {bb}, which is false.`, `For x < {a}: {a} − x = ${PX("bb")}, so 2x = {=a-bb}.`, "x = {x}; the right side is {=x+bb}, not negative, so the root is valid."],
          [`Für x ≥ {a} lautet die Gleichung x − {a} = ${PX("bb")}, also {=-a} = {bb}, das ist falsch.`, `Für x < {a}: {a} − x = ${PX("bb")}, also 2x = {=a-bb}.`, "x = {x}; die rechte Seite ist {=x+bb}, nicht negativ, die Lösung gilt."])),
      K({ h: { min: 1, max: 8 }, a: "2 * h", x: "h", d1: "a", d2: "h + 1", d3: "3 * h", d4: "a + 1" }, [],
        T(`Şekilde f(x) = |x − {a}| fonksiyonunun grafiği ile y = x doğrusu verilmiştir. f grafiğinin doğrunun altında ya da üzerinde kaldığı x değerlerinden en küçüğü kaçtır?`,
          `The figure shows the graph of f(x) = |x − {a}| and the line y = x. What is the smallest x for which the graph of f lies on or below the line?`,
          `Die Abbildung zeigt den Graphen von f(x) = |x − {a}| und die Gerade y = x. Was ist das kleinste x, für das der Graph von f auf oder unter der Geraden liegt?`),
        S(["Sağ taraf x olduğundan çözüm için x ≥ 0 olmalıdır.", "x ≥ {a} iken eşitsizlik x − {a} ≤ x olur ve hep doğrudur; x < {a} iken {a} − x ≤ x, yani x ≥ {h}.", "Çözüm kümesi x ≥ {h}; en küçük sayı {x}."],
          ["Because the right side is x, a solution needs x ≥ 0.", "For x ≥ {a} it reads x − {a} ≤ x, always true; for x < {a}, {a} − x ≤ x, so x ≥ {h}.", "The solution set is x ≥ {h}; its smallest number is {x}."],
          ["Weil rechts x steht, braucht eine Lösung x ≥ 0.", "Für x ≥ {a}: x − {a} ≤ x, stets wahr; für x < {a}: {a} − x ≤ x, also x ≥ {h}.", "Lösungsmenge x ≥ {h}; die kleinste Zahl ist {x}."])),
      K({ a: { min: -4, max: 3 }, g: { min: 2, max: 6 }, e: { min: 1, max: 6 }, b: "a + g", c: "g + e", x: "ceil((a + b + c) / 2) - floor((a + b - c) / 2) - 1", d1: "g", d2: "c + 2", d3: "x + 1", d4: "2 * c" }, [],
        T(`İki arkadaşın evleri sayı doğrusunda {a} ve {b} noktalarındadır. Buluşacakları noktanın iki eve uzaklıkları toplamı {c} birimden az olmalıdır (şekil). Buluşma noktası bir tam sayı olacaksa kaç seçenek vardır?`,
          `Two friends live at {a} and {b} on the number line. The meeting point must have a total distance of less than {c} to the two homes (figure). If the meeting point is an integer, how many choices are there?`,
          `Zwei Freunde wohnen bei {a} und {b} auf dem Zahlenstrahl. Der Treffpunkt muss zu beiden Wohnungen zusammen weniger als {c} entfernt sein (Abbildung). Wie viele Möglichkeiten gibt es, wenn der Treffpunkt ganzzahlig ist?`),
        S(["{a} ile {b} arasında toplam {g} olur ve {c} sayısından küçüktür.", "Dışarıda toplam 2x − {=a+b} ya da {=a+b} − 2x olur; ikisi de {c} sayısından küçük olmalı: {=(a+b-c)/2:1} < x < {=(a+b+c)/2:1}.", "Bu açık aralıktaki tam sayılar {x} tanedir."],
          ["Between {a} and {b} the sum is {g}, which is less than {c}.", "Outside it is 2x − {=a+b} or {=a+b} − 2x; both must be less than {c}: {=(a+b-c)/2:1} < x < {=(a+b+c)/2:1}.", "This open interval contains {x} integers."],
          ["Zwischen {a} und {b} ist die Summe {g}, also kleiner als {c}.", "Außerhalb ist sie 2x − {=a+b} oder {=a+b} − 2x; beide kleiner als {c}: {=(a+b-c)/2:1} < x < {=(a+b+c)/2:1}.", "Dieses offene Intervall enthält {x} ganze Zahlen."])),
    ],
  });
})();
