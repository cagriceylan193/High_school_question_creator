// MATEMATİK · 11. sınıf (Maarif MAT.11.3.1 trigonometrik fonksiyonlar; MAT.11.3.3-6 üstel fonksiyonlar; MAT.11.3.7-8
// yalnız gerçek sayılarda tanımlı fonksiyonlar): kotanjant fonksiyonu (değer, periyot, tümler açı, eğim), tablodan üstel
// modeli kurma ve tahmin, köklü ve logaritmalı fonksiyonların en geniş tanım kümesindeki tam sayılar (şekilli). Kalıplar
// 11. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-kotanjant-ustel-tanim.js trigonometrik değerleri Math.tan ile,
// üstel modeli tablodaki oranları tekrar ederek, tanım kümesini tam sayıları tek tek deneyerek bulur.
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

  const RD = Math.PI / 180, cot = (x) => 1 / Math.tan(x * RD);
  const dikUcgen = (f, o) => {
    const s = f.svg(310, 190), A = [60, 160], B = [250, 160], C = [250, 50];
    s.add(f.poly([A, B, C], "liq"), f.rect(240, 150, 10, 10, "thin"));
    (o.etiket || []).forEach(([x, y, t, a]) => s.add(f.text(x, y, t, { size: 12, a: a || "middle", halo: true })));
    return s;
  };
  const sayiDogrusu = (f, a, b, isaret, o) => {
    const s = f.svg(310, 110), x0 = 25, x1 = 285, X = (x) => x0 + ((x - a) / (b - a)) * (x1 - x0);
    s.add(f.arrow(x0 - 8, 60, x1 + 12, 60));
    const adim = b - a > 14 ? 2 : 1; for (let v = a; v <= b; v++) s.add(f.line(X(v), 55, X(v), 65, "thin"), (v - a) % adim ? "" : f.text(X(v), 82, String(v), { size: 10, cls: "mut" }));
    isaret.forEach(([v, t, acik]) => s.add(acik ? f.circle(X(v), 60, 4.5, "ln") : f.dot(X(v), 60, 4.5), f.text(X(v), 42, t, { size: 12, cls: "b" })));
    if (o && o.not) s.add(f.text(155, 104, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-11-kotanjant": [
      (v, f) => grafik(f, [[(x) => v.a * cot(x) + v.b, 20, 172], [(x) => v.a * cot(x) + v.b, 200, 340]], { x: [-15, 375], y: [Math.min(-1, v.b - 3 * v.a - 1), v.b + 3 * v.a + 1], nokta: [[45, v.a + v.b, "45°"], [90, v.b, "90°"], [135, v.b - v.a, "135°"]] }),
      (v, f) => dikUcgen(f, { etiket: [[96, 152, "α", "start"], [155, 178, L(f, "yatay uzunluk", "horizontal run", "waagerechte Länge")], [262, 108, v.h + " cm", "start"]] }),
      (v, f) => { const P = 180 / v.k, g = (x) => cot(v.k * x); return grafik(f, [[g, 0.04 * P, 0.96 * P], [g, 1.04 * P, 1.96 * P]], { x: [-0.15 * P, 2.15 * P], y: [-4, 4], isaret: [[P, "?"]], not: "y = cot " + v.k + "x" }); },
      (v, f) => dikUcgen(f, { etiket: [[96, 152, v.a + "°", "start"], [238, 72, "?", "end"]] }),
      (v, f) => dikUcgen(f, { etiket: [[96, 152, "x", "start"], [155, 178, String(v.q)], [262, 108, String(v.p), "start"]] }),
    ],
    "mat-11-ustel-tablo": [
      (v, f) => tablo(f, [["n", "0", "1", "2", "3", "5"], ["f(n)", String(v.a), String(v.a * v.b), String(v.a * v.b * v.b), String(v.a * v.b ** 3), "?"]]),
      (v, f) => tablo(f, [[L(f, "saat", "hour", "Stunde"), "0", "1", "2", "?"], [L(f, "miktar", "amount", "Menge"), String(v.a * 2 ** v.m), String(v.a * 2 ** (v.m - 1)), String(v.a * 2 ** (v.m - 2)), String(v.a)]]),
      (v, f) => tablo(f, [["n", "0", "1", "2", "4"], ["f(n)", String(v.c), String(v.c + v.d), String(v.c + 2 * v.d), "?"], ["g(n)", String(v.a), String(v.a * v.b), String(v.a * v.b * v.b), "?"]]),
      (v, f) => tablo(f, [[L(f, "yıl", "year", "Jahr"), "0", "1", "2"], [L(f, "değer", "value", "Wert"), String(v.a), "?", String(v.a * v.b * v.b)]]),
      (v, f) => tablo(f, [[L(f, "gün", "day", "Tag"), "0", "1", "2", "3"], [L(f, "takipçi", "followers", "Follower"), String(v.a), String(2 * v.a), String(4 * v.a), String(8 * v.a)]]),
    ],
    "mat-11-en-genis-tanim": [
      (v, f) => sayiDogrusu(f, v.b - 2, v.a + 2, [[v.b, String(v.b)], [v.a, String(v.a), true]], { not: "g(x) = √(x − " + v.b + "),  h(x) = √(" + v.a + " − x)" }),
      (v, f) => sayiDogrusu(f, -v.n, v.n, [[-v.k, "", true], [v.k, "", true]], { not: "f(x) = 1 / (x² − " + v.k * v.k + ")" }),
      (v, f) => sayiDogrusu(f, v.a - 2, v.b + 2, [[v.a, String(v.a)], [v.b, String(v.b)]], { not: "f(x) = √(−x² + " + (v.a + v.b) + "x − " + v.a * v.b + ")" }),
      (v, f) => sayiDogrusu(f, -v.n, v.n, [[-v.k, "", true], [v.k, "", true]], { not: "f(x) = ln(x² − " + v.k * v.k + ")" }),
      (v, f) => sayiDogrusu(f, v.a - 1, v.b + 1, [[v.a, String(v.a), true], [v.a + 1, "", true], [v.b, String(v.b), true]], { not: L(f, "taban x − " + v.a + ",  içi " + v.b + " − x", "base x − " + v.a + ",  argument " + v.b + " − x", "Basis x − " + v.a + ",  Argument " + v.b + " − x") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Kotanjant fonksiyonu ----------
  add({
    id: "mat-11-kotanjant", topic: "mat-trigonometri", level: 2,
    ...K({ a: { min: 1, max: 4 }, b: { min: 1, max: 9 }, x: "3 * b", d1: "3 * b + a", d2: "a + b", d3: "2 * b", d4: "3 * b + 2 * a" }, [],
      T("Şekilde f(x) = {if:a == 1||{a}}cot x + {b} fonksiyonunun grafiği verilmiştir. f(45°) + f(90°) + f(135°) toplamı kaçtır?",
        "The figure shows the graph of f(x) = {if:a == 1||{a}}cot x + {b}. What is f(45°) + f(90°) + f(135°)?",
        "Die Abbildung zeigt den Graphen von f(x) = {if:a == 1||{a}}cot x + {b}. Wie groß ist f(45°) + f(90°) + f(135°)?"),
      S(["cot 45° = 1, cot 90° = 0, cot 135° = −1.", "f(45°) = {=a+b}, f(90°) = {b}, f(135°) = {=b-a}.", "Toplam {=a+b} + {b} + ({=b-a}) = {x}."],
        ["cot 45° = 1, cot 90° = 0, cot 135° = −1.", "f(45°) = {=a+b}, f(90°) = {b}, f(135°) = {=b-a}.", "Sum {=a+b} + {b} + ({=b-a}) = {x}."],
        ["cot 45° = 1, cot 90° = 0, cot 135° = −1.", "f(45°) = {=a+b}, f(90°) = {b}, f(135°) = {=b-a}.", "Summe {=a+b} + {b} + ({=b-a}) = {x}."])),
    // Kurgular: özel açılarda kotanjantlı ifade, rampanın eğiminden yatay uzunluk, cot kx fonksiyonunun periyodu, tümler açıda tanjant, tanjanttan kotanjanta
    scenarios: [
      {},
      K({ c: { min: 8, max: 14 }, h5: { min: 4, max: 16 }, h: "5 * h5", x: "c * h", d1: "c + h", d2: "c * h + h", d3: "h * (c - 1)", d4: "2 * c * h" }, [],
        T("Bir binanın girişine yapılacak tekerlekli sandalye rampası yerden {h} cm yükselecektir. Rampanın yerle yaptığı α açısı için cot α = {c} olması isteniyor. Rampanın yatay uzunluğu kaç cm olmalıdır?",
          "A wheelchair ramp at a building entrance must rise {h} cm. Its angle α with the ground should satisfy cot α = {c}. How long must the ramp's horizontal run be, in cm?",
          "Eine Rollstuhlrampe am Eingang soll {h} cm ansteigen. Für ihren Winkel α mit dem Boden soll cot α = {c} gelten. Wie lang muss die waagerechte Länge der Rampe in cm sein?"),
        S(["Dik üçgende cot α = komşu dik kenar / karşı dik kenar.", "Yatay uzunluk = cot α · yükseklik = {c} · {h}.", "{x} cm."],
          ["In a right triangle cot α = adjacent side / opposite side.", "Horizontal run = cot α · rise = {c} · {h}.", "{x} cm."],
          ["Im rechtwinkligen Dreieck gilt cot α = Ankathete / Gegenkathete.", "Waagerechte Länge = cot α · Höhe = {c} · {h}.", "{x} cm."]), { unit: "cm" }),
      K({ j: { min: 1, max: 8 }, k: "pick(j, 2, 3, 4, 5, 6, 9, 10, 12)", x: "180 / k", d1: "360 / k", d2: "180", d3: "180 * k", d4: "360" }, [],
        T("Şekilde f(x) = cot {k}x fonksiyonunun grafiğinin iki kolu verilmiştir. Fonksiyonun esas periyodu kaç derecedir?",
          "The figure shows two branches of the graph of f(x) = cot {k}x. What is the fundamental period in degrees?",
          "Die Abbildung zeigt zwei Äste des Graphen von f(x) = cot {k}x. Wie groß ist die kleinste Periode in Grad?"),
        S(["cot x fonksiyonunun esas periyodu 180°'dir.", "cot {k}x için periyot 180° / {k} olur.", "{x}°."],
          ["The fundamental period of cot x is 180°.", "For cot {k}x the period is 180° / {k}.", "{x}°."],
          ["Die kleinste Periode von cot x ist 180°.", "Für cot {k}x ist die Periode 180° / {k}.", "{x}°."]), { unit: "°" }),
      K({ j: { min: 1, max: 17 }, a: "5 * j", x: "90 - a", d1: "a", d2: "180 - a", d3: "90 + a", d4: "x + 10" }, ["2 * a != 90"],
        T("Şekildeki dik üçgende bir dar açı {a}°'dir. 0° < b < 90° olmak üzere cot {a}° = tan b° eşitliğini sağlayan b kaçtır?",
          "One acute angle of the right triangle in the figure is {a}°. For 0° < b < 90°, which b satisfies cot {a}° = tan b°?",
          "Ein spitzer Winkel des rechtwinkligen Dreiecks ist {a}°. Für welches b mit 0° < b < 90° gilt cot {a}° = tan b°?"),
        S(["Dik üçgende bir açının kotanjantı, diğer dar açının tanjantına eşittir.", "Diğer dar açı 90° − {a}° = {x}°.", "b = {x}."],
          ["In a right triangle the cotangent of one acute angle equals the tangent of the other.", "The other acute angle is 90° − {a}° = {x}°.", "b = {x}."],
          ["Im rechtwinkligen Dreieck ist der Kotangens eines spitzen Winkels gleich dem Tangens des anderen.", "Der andere spitze Winkel ist 90° − {a}° = {x}°.", "b = {x}."]), { unit: "°" }),
      K({ p: { min: 2, max: 9 }, q: { min: 2, max: 9 }, x: "p + q", d1: "p * q", d2: "2 * p", d3: "2 * q", d4: "x + 1" }, ["p != q"],
        T("Şekildeki dik üçgende x dar açısının karşısındaki dik kenar {p}, komşu dik kenar {q} birimdir. {p} · cot x + {q} · tan x ifadesinin değeri kaçtır?",
          "In the right triangle the leg opposite the acute angle x is {p} and the adjacent leg is {q} units. What is {p} · cot x + {q} · tan x?",
          "Im rechtwinkligen Dreieck ist die Gegenkathete des spitzen Winkels x {p} und die Ankathete {q} Einheiten lang. Wie groß ist {p} · cot x + {q} · tan x?"),
        S(["tan x = {p}/{q} ve cot x = {q}/{p}.", "{p} · {q}/{p} = {q} ve {q} · {p}/{q} = {p}.", "Toplam {q} + {p} = {x}."],
          ["tan x = {p}/{q} and cot x = {q}/{p}.", "{p} · {q}/{p} = {q} and {q} · {p}/{q} = {p}.", "Sum {q} + {p} = {x}."],
          ["tan x = {p}/{q} und cot x = {q}/{p}.", "{p} · {q}/{p} = {q} und {q} · {p}/{q} = {p}.", "Summe {q} + {p} = {x}."])),
    ],
  });

  // ---------- 2) Tablodan üstel model ----------
  add({
    id: "mat-11-ustel-tablo", topic: "mat-fonksiyon", level: 2,
    ...K({ a: { min: 2, max: 9 }, b: { min: 2, max: 3 }, x: "a * pow(b, 5)", d1: "a * pow(b, 4)", d2: "a * pow(b, 4) + a", d3: "a * b * 5", d4: "pow(a * b, 2)" }, [],
      T("Şekildeki tabloda f(n) = a · bⁿ biçimindeki üstel bir fonksiyonun bazı değerleri verilmiştir. f(5) kaçtır?",
        "The table gives some values of an exponential function f(n) = a · bⁿ. What is f(5)?",
        "Die Tabelle gibt einige Werte einer Exponentialfunktion f(n) = a · bⁿ an. Wie groß ist f(5)?"),
      S(["Ardışık değerlerin oranı sabittir: {=a*b} / {a} = {b}; f(0) = {a}.", "f(n) = {a} · {b}ⁿ.", "f(5) = {a} · {=pow(b,5)} = {x}."],
        ["The ratio of consecutive values is constant: {=a*b} / {a} = {b}; f(0) = {a}.", "f(n) = {a} · {b}ⁿ.", "f(5) = {a} · {=pow(b,5)} = {x}."],
        ["Das Verhältnis aufeinanderfolgender Werte ist konstant: {=a*b} / {a} = {b}; f(0) = {a}.", "f(n) = {a} · {b}ⁿ.", "f(5) = {a} · {=pow(b,5)} = {x}."])),
    // Kurgular: oranı bulup ileri tahmin, yarılanarak azalan miktarda süre, doğrusal ve üstel tablonun karşılaştırması, ara değeri bulma, eşiği geçen ilk gün
    scenarios: [
      {},
      K({ a: { min: 3, max: 15 }, m: { min: 4, max: 8 }, x: "m", d1: "m - 1", d2: "m + 1", d3: "2 * m", d4: "m - 2" }, [],
        T("Bir ilacın kandaki miktarı her saat bir önceki saatin yarısına iniyor; ölçümler şekildeki tabloda verilmiştir. Miktar kaçıncı saatin sonunda {a} mg olur?",
          "The amount of a drug in the blood halves every hour; the readings are in the table. After how many hours is the amount {a} mg?",
          "Die Menge eines Medikaments im Blut halbiert sich jede Stunde; die Messwerte stehen in der Tabelle. Nach wie vielen Stunden sind es {a} mg?"),
        S(["Başlangıç {=a*pow(2,m)} mg; her saat ½ ile çarpılıyor: f(t) = {=a*pow(2,m)} · (½)ᵗ.", "{=a*pow(2,m)} · (½)ᵗ = {a} ⇒ 2ᵗ = {=pow(2,m)}.", "t = {x} saat."],
          ["Start {=a*pow(2,m)} mg, multiplied by ½ each hour: f(t) = {=a*pow(2,m)} · (½)ᵗ.", "{=a*pow(2,m)} · (½)ᵗ = {a} ⇒ 2ᵗ = {=pow(2,m)}.", "t = {x} hours."],
          ["Anfangs {=a*pow(2,m)} mg, jede Stunde mal ½: f(t) = {=a*pow(2,m)} · (½)ᵗ.", "{=a*pow(2,m)} · (½)ᵗ = {a} ⇒ 2ᵗ = {=pow(2,m)}.", "t = {x} Stunden."]), { unit: "saat" }),
      K({ c: { min: 2, max: 20 }, d: { min: 2, max: 9 }, a: { min: 1, max: 5 }, b: { min: 2, max: 3 }, x: "a * pow(b, 4) - (c + 4 * d)", d1: "a * pow(b, 4)", d2: "c + 4 * d", d3: "a * pow(b, 3) - (c + 3 * d)", d4: "x + d" }, ["x > 0", "d3 > 0"],
        T("Şekildeki tabloda f fonksiyonu her adımda aynı miktar artan, g fonksiyonu ise her adımda aynı oranla artan iki fonksiyondur. g(4) − f(4) farkı kaçtır?",
          "In the table, f increases by the same amount each step and g by the same factor each step. What is g(4) − f(4)?",
          "In der Tabelle wächst f in jedem Schritt um denselben Betrag, g mit demselben Faktor. Wie groß ist g(4) − f(4)?"),
        S(["f doğrusaldır: farklar {d}, f(n) = {c} + {d}n ⇒ f(4) = {=c+4*d}.", "g üsteldir: oran {b}, g(n) = {a} · {b}ⁿ ⇒ g(4) = {=a*pow(b,4)}.", "Fark {=a*pow(b,4)} − {=c+4*d} = {x}."],
          ["f is linear: differences {d}, f(n) = {c} + {d}n ⇒ f(4) = {=c+4*d}.", "g is exponential: factor {b}, g(n) = {a} · {b}ⁿ ⇒ g(4) = {=a*pow(b,4)}.", "Difference {=a*pow(b,4)} − {=c+4*d} = {x}."],
          ["f ist linear: Differenz {d}, f(n) = {c} + {d}n ⇒ f(4) = {=c+4*d}.", "g ist exponentiell: Faktor {b}, g(n) = {a} · {b}ⁿ ⇒ g(4) = {=a*pow(b,4)}.", "Differenz {=a*pow(b,4)} − {=c+4*d} = {x}."])),
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 7 }, x: "a * b", d1: "(a + a * b * b) / 2", d2: "a * b * b / 2", d3: "a + b", d4: "a * b + a" }, ["(a + a * b * b) % 2 == 0", "(a * b * b) % 2 == 0"],
        T("Bir tablonun değeri her yıl aynı oranla artıyor: başlangıç değeri {a} bin TL, 2 yıl sonraki değeri {=a*b*b} bin TL'dir. Tablodaki eksik değer, yani 1 yıl sonraki değer kaç bin TL'dir?",
          "A painting's value grows by the same factor every year: it starts at {a} thousand TL and is {=a*b*b} thousand TL after 2 years. What is the missing value in the table, the value after 1 year, in thousand TL?",
          "Der Wert eines Gemäldes wächst jedes Jahr mit demselben Faktor: anfangs {a} Tausend TL, nach 2 Jahren {=a*b*b} Tausend TL. Wie groß ist der fehlende Wert, der Wert nach 1 Jahr, in Tausend TL?"),
        S(["Değer f(t) = {a} · bᵗ; f(2) = {a} · b² = {=a*b*b} ⇒ b² = {=b*b}.", "b > 0 olduğundan b = {b}.", "f(1) = {a} · {b} = {x} bin TL."],
          ["Value f(t) = {a} · bᵗ; f(2) = {a} · b² = {=a*b*b} ⇒ b² = {=b*b}.", "Since b > 0, b = {b}.", "f(1) = {a} · {b} = {x} thousand TL."],
          ["Wert f(t) = {a} · bᵗ; f(2) = {a} · b² = {=a*b*b} ⇒ b² = {=b*b}.", "Da b > 0 ist, gilt b = {b}.", "f(1) = {a} · {b} = {x} Tausend TL."])),
      K({ a: { min: 3, max: 30 }, m: { min: 5, max: 9 }, r: { min: 1, max: 9 }, T0: "a * pow(2, m - 1) + r", x: "m", d1: "m - 1", d2: "m + 1", d3: "m + 2", d4: "floor(T0 / a)" }, ["r < a * pow(2, m - 1)", "d4 != m", "d4 != m - 1", "d4 != m + 1", "d4 != m + 2"],
        T("Bir hesabın takipçi sayısı her gün iki katına çıkıyor; ilk günler şekildeki tabloda verilmiştir. Takipçi sayısı ilk kez kaçıncı gün {T0} kişiyi aşar?",
          "An account's followers double every day; the first days are in the table. On which day does the number first exceed {T0}?",
          "Die Follower eines Kontos verdoppeln sich täglich; die ersten Tage stehen in der Tabelle. An welchem Tag wird {T0} erstmals überschritten?"),
        S(["Takipçi sayısı f(n) = {a} · 2ⁿ (n gün sonra).", "f({=m-1}) = {=a*pow(2,m-1)} ≤ {T0}, f({m}) = {=a*pow(2,m)} > {T0}.", "İlk kez {x}. günde aşar."],
          ["Followers f(n) = {a} · 2ⁿ after n days.", "f({=m-1}) = {=a*pow(2,m-1)} ≤ {T0}, f({m}) = {=a*pow(2,m)} > {T0}.", "It first exceeds it on day {x}."],
          ["Follower f(n) = {a} · 2ⁿ nach n Tagen.", "f({=m-1}) = {=a*pow(2,m-1)} ≤ {T0}, f({m}) = {=a*pow(2,m)} > {T0}.", "Erstmals am Tag {x}."])),
    ],
  });

  // ---------- 3) En geniş tanım kümesi ----------
  add({
    id: "mat-11-en-genis-tanim", topic: "mat-fonksiyon", level: 2,
    ...K({ b: { min: 1, max: 6 }, w: { min: 2, max: 9 }, a: "b + w", x: "w", d1: "w + 1", d2: "w - 1", d3: "a", d4: "w + 2" }, ["d2 > 0"],
      T("g(x) = √(x − {b}) ve h(x) = √({a} − x) fonksiyonları veriliyor. (g/h)(x) bölüm fonksiyonunun gerçek sayılardaki en geniş tanım kümesinde kaç tam sayı vardır?",
        "Let g(x) = √(x − {b}) and h(x) = √({a} − x). How many integers are in the largest real domain of the quotient (g/h)(x)?",
        "Gegeben sind g(x) = √(x − {b}) und h(x) = √({a} − x). Wie viele ganze Zahlen enthält der größte reelle Definitionsbereich des Quotienten (g/h)(x)?"),
      S(["g için x ≥ {b}; h için {a} − x ≥ 0 ⇒ x ≤ {a}.", "Bölümde payda sıfır olamaz: h(x) ≠ 0 ⇒ x ≠ {a}. Tanım kümesi {b} ≤ x < {a}.", "Tam sayılar {b}, …, {=a-1}: {x} tane."],
        ["For g, x ≥ {b}; for h, {a} − x ≥ 0 ⇒ x ≤ {a}.", "In a quotient the denominator cannot be zero: h(x) ≠ 0 ⇒ x ≠ {a}. Domain {b} ≤ x < {a}.", "Integers {b}, …, {=a-1}: {x}."],
        ["Für g: x ≥ {b}; für h: {a} − x ≥ 0 ⇒ x ≤ {a}.", "Im Quotienten darf der Nenner nicht null sein: h(x) ≠ 0 ⇒ x ≠ {a}. Definitionsbereich {b} ≤ x < {a}.", "Ganze Zahlen {b}, …, {=a-1}: {x}."])),
    // Kurgular: iki karekökün bölümü, paydayı sıfır yapan noktaların atılması, çarpımın karekökü, ikinci dereceden ifadenin logaritması, logaritmanın tabanı ve içi
    scenarios: [
      {},
      K({ k: { min: 1, max: 6 }, n: { min: 4, max: 9 }, x: "2 * n + 1 - 2", d1: "2 * n + 1", d2: "2 * n", d3: "2 * n - 2", d4: "2 * n + 1 - k" }, ["k < n"],
        T("f(x) = 1 / (x² − {=k*k}) fonksiyonu gerçek sayılarda tanımlıdır. −{n} ≤ x ≤ {n} aralığındaki tam sayılardan kaç tanesi bu fonksiyonun en geniş tanım kümesindedir?",
          "f(x) = 1 / (x² − {=k*k}) is a real function. How many integers x with −{n} ≤ x ≤ {n} are in its largest domain?",
          "f(x) = 1 / (x² − {=k*k}) ist eine reelle Funktion. Wie viele ganze Zahlen x mit −{n} ≤ x ≤ {n} liegen in ihrem größten Definitionsbereich?"),
        S(["Payda sıfır olamaz: x² − {=k*k} = 0 ⇒ x = {k} ya da x = −{k}.", "Aralıktaki tam sayılar 2 · {n} + 1 = {=2*n+1} tanedir.", "İki değer çıkarılır: {=2*n+1} − 2 = {x}."],
          ["The denominator cannot be zero: x² − {=k*k} = 0 ⇒ x = {k} or x = −{k}.", "There are 2 · {n} + 1 = {=2*n+1} integers in the interval.", "Remove the two values: {=2*n+1} − 2 = {x}."],
          ["Der Nenner darf nicht null sein: x² − {=k*k} = 0 ⇒ x = {k} oder x = −{k}.", "Im Intervall liegen 2 · {n} + 1 = {=2*n+1} ganze Zahlen.", "Zwei Werte fallen weg: {=2*n+1} − 2 = {x}."])),
      K({ a: { min: 1, max: 6 }, w: { min: 2, max: 9 }, b: "a + w", x: "w + 1", d1: "w - 1", d2: "w", d3: "b", d4: "w + 3" }, ["d1 > 0"],
        T("Kökün içindeki ikinci dereceden ifade çarpanlarına ayrılarak incelenecek: f(x) = √(−x² + {=a+b}x − {=a*b}). f tam sayılardan kaçında gerçek bir değer alır?",
          "Factor the quadratic under the root to study f(x) = √(−x² + {=a+b}x − {=a*b}). At how many integers does f take a real value?",
          "Faktorisiere den quadratischen Term unter der Wurzel von f(x) = √(−x² + {=a+b}x − {=a*b}). An wie vielen ganzen Zahlen hat f einen reellen Wert?"),
        S(["−x² + {=a+b}x − {=a*b} = (x − {a})({b} − x) ≥ 0 olmalıdır; kökler {a} ve {b}.", "İşaret incelemesi: çarpım yalnız {a} ≤ x ≤ {b} arasında negatif değildir.", "Tam sayılar {a}, …, {b}: {x} tane."],
          ["−x² + {=a+b}x − {=a*b} = (x − {a})({b} − x) ≥ 0 is needed; the roots are {a} and {b}.", "Sign analysis: the product is non-negative only for {a} ≤ x ≤ {b}.", "Integers {a}, …, {b}: {x}."],
          ["Es muss −x² + {=a+b}x − {=a*b} = (x − {a})({b} − x) ≥ 0 gelten; Nullstellen {a} und {b}.", "Vorzeichenanalyse: das Produkt ist nur für {a} ≤ x ≤ {b} nicht negativ.", "Ganze Zahlen {a}, …, {b}: {x}."])),
      K({ k: { min: 1, max: 5 }, n: { min: 5, max: 10 }, x: "2 * (n - k)", d1: "2 * n + 1 - 2", d2: "2 * k - 1", d3: "2 * (n - k) + 2", d4: "n - k" }, ["k < n - 1"],
        T("f(x) = ln(x² − {=k*k}) fonksiyonu veriliyor. −{n} ≤ x ≤ {n} aralığındaki tam sayılardan kaç tanesinde f tanımlıdır?",
          "Let f(x) = ln(x² − {=k*k}). For how many integers x with −{n} ≤ x ≤ {n} is f defined?",
          "Gegeben ist f(x) = ln(x² − {=k*k}). Für wie viele ganze Zahlen x mit −{n} ≤ x ≤ {n} ist f definiert?"),
        S(["ln yalnız pozitif sayılarda tanımlıdır: x² − {=k*k} > 0.", "x² > {=k*k} ⇒ x < −{k} ya da x > {k}.", "Her iki yanda {=n-k} tam sayı: toplam {x}."],
          ["ln is defined only for positive numbers: x² − {=k*k} > 0.", "x² > {=k*k} ⇒ x < −{k} or x > {k}.", "{=n-k} integers on each side: {x} in total."],
          ["ln ist nur für positive Zahlen definiert: x² − {=k*k} > 0.", "x² > {=k*k} ⇒ x < −{k} oder x > {k}.", "Auf jeder Seite {=n-k} ganze Zahlen: insgesamt {x}."])),
      K({ a: { min: 1, max: 6 }, w: { min: 4, max: 10 }, b: "a + w", x: "w - 2", d1: "w - 1", d2: "w", d3: "w + 1", d4: "w - 3" }, ["d4 > 0"],
        T("f fonksiyonu, tabanı x − {a} ve içi {b} − x olan logaritma ile tanımlanıyor: f(x) = log(x − {a}) tabanında ({b} − x). f'nin gerçek sayılardaki en geniş tanım kümesinde kaç tam sayı vardır?",
          "In f(x) = log with base x − {a} of ({b} − x), the base is x − {a} and the argument is {b} − x. How many integers are in f's largest real domain?",
          "In f(x) = Logarithmus zur Basis x − {a} von ({b} − x) ist die Basis x − {a} und das Argument {b} − x. Wie viele ganze Zahlen enthält der größte reelle Definitionsbereich von f?"),
        S(["Taban pozitif ve 1'den farklı olmalı: x > {a} ve x ≠ {=a+1}.", "İçi pozitif olmalı: x < {b}.", "{a} < x < {b} aralığındaki {=w-1} tam sayıdan {=a+1} çıkarılır: {x} tane."],
          ["The base must be positive and not 1: x > {a} and x ≠ {=a+1}.", "The argument must be positive: x < {b}.", "Of the {=w-1} integers with {a} < x < {b}, remove {=a+1}: {x}."],
          ["Die Basis muss positiv und ungleich 1 sein: x > {a} und x ≠ {=a+1}.", "Das Argument muss positiv sein: x < {b}.", "Von den {=w-1} ganzen Zahlen mit {a} < x < {b} fällt {=a+1} weg: {x}."])),
    ],
  });
})();
