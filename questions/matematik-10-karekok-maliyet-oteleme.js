// MATEMATİK · 10. sınıf (Maarif MAT.10.4 karekök, rasyonel ve karesel fonksiyonlar, dönüşümleri ve bu ailelerle
// kurulan denklem ve eşitsizlikler): karekök eşitsizliğini sağlayan tam sayılar; ortalama maliyet, üyelik, derişim
// ve not ortalaması gibi rasyonel eşitsizlik problemleri; x², √x ve k/x grafiklerinin ötelenmesi (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-karekok-maliyet-oteleme.js eşitsizliği sağlayan tam sayıları
// tek tek sayar, en küçük değeri adım adım arar ve ötelenmiş fonksiyonu noktaları kaydırarak hesaplar.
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

  const SEKIL = {
    "mat-10-karekok-esitsizlik": [
      (v, f) => grafik(f, [[(x) => (x >= v.a ? Math.sqrt(x - v.a) : NaN), v.a, v.a + v.b * v.b + 6]], { x: [-1, v.a + v.b * v.b + 6], y: [-1, v.b + 2], yatay: [[v.b, "y = " + v.b]], isaret: [[v.a, String(v.a)]], not: "y = √(x − " + v.a + ")" }),
      (v, f) => { const s = f.svg(310, 190); [v.b1, v.b2].forEach((k, i) => { const w = 26 + 16 * k / v.b2 * 4; s.add(f.rect(40 + i * 140, 150 - w, w, w, i ? "liq2" : "liq"), f.rect(40 + i * 140, 150 - w, w, w, "thin"), f.text(40 + i * 140 + w / 2, 168, k + " m", { size: 12 })); }); s.add(f.text(155, 30, L(f, "kenar en az " + v.b1 + " m, en çok " + v.b2 + " m", "side at least " + v.b1 + " m, at most " + v.b2 + " m", "Seite mindestens " + v.b1 + " m, höchstens " + v.b2 + " m"), { size: 12 }), f.text(155, 186, L(f, "alan x m², x tam sayı", "area x m², x whole", "Fläche x m², x ganzzahlig"), { size: 11, cls: "mut" })); return s; },
      (v, f) => grafik(f, [[(h) => Math.sqrt(h / 5), 0, 5 * v.T * v.T + 20]], { x: [-4, 5 * v.T * v.T + 20], y: [-0.5, v.T + 1.5], yatay: [[v.T, v.T + " s"]], not: "t = √(h / 5)" }),
      (v, f) => grafik(f, [[(x) => (x >= -v.a ? Math.sqrt(x + v.a) : NaN), -v.a, v.N + 2]], { x: [-v.a - 2, v.N + 4], y: [-1, Math.sqrt(v.N + v.a) + 1.5], yatay: [[v.b, "y = " + v.b]], isaret: [[v.N, String(v.N)]], not: "y = √(x + " + v.a + ")" }),
      (v, f) => grafik(f, [[(x) => (x >= v.a ? Math.sqrt(x - v.a) : NaN), v.a, v.a + v.N]], { x: [-1, v.a + v.N + 3], y: [-0.5, Math.sqrt(v.N) + 1.5], isaret: [[v.a, String(v.a)], [v.a + v.N, String(v.a + v.N)]], not: "y = √(x − " + v.a + ")" }),
    ],
    "mat-10-ortalama-maliyet": [
      (v, f) => grafik(f, [[(n) => v.F / n + v.c, v.F / (2.6 * v.p - v.c), 3 * v.F / (v.p - v.c)]], { x: [-2, 3 * v.F / (v.p - v.c)], y: [-v.p * 0.1, v.p * 3], yatay: [[v.p, v.p + " TL"]], not: L(f, "kişi başı maliyet (TL) – kişi sayısı", "cost per person (TL) – number of people", "Kosten pro Person (TL) – Personenzahl") }),
      (v, f) => kutu(f, [L(f, "üyelik: aylık " + v.F + " TL", "membership: " + v.F + " TL a month", "Mitgliedschaft: " + v.F + " TL im Monat"), L(f, "tek giriş: " + v.q + " TL", "single entry: " + v.q + " TL", "Einzeleintritt: " + v.q + " TL")], { not: L(f, "ayda n giriş", "n visits a month", "n Besuche im Monat") }),
      (v, f) => grafik(f, [[(x) => v.a / x, v.a / (0.9 * Math.min(v.a, 3 * v.b + 6)), v.N + 1]], { x: [-0.5, v.N + 1], y: [-1, Math.min(v.a, 3 * v.b + 6)], yatay: [[v.b, "y = " + v.b]], isaret: [[v.N, String(v.N)]], not: "y = " + v.a + " / x" }),
      (v, f) => { const s = f.svg(310, 190); s.add(f.rect(70, 50, 90, 110, "thin"), f.rect(72, 100, 86, 58, "liq"), f.arrow(250, 40, 175, 80), f.text(115, 40, v.V + " L", { size: 12 }), f.text(115, 132, v.S + " g " + L(f, "tuz", "salt", "Salz"), { size: 11, halo: true }), f.text(250, 30, L(f, "+ x L su", "+ x L water", "+ x L Wasser"), { size: 12 }), f.text(155, 184, L(f, "derişim en çok " + v.c + " g/L", "concentration at most " + v.c + " g/L", "Konzentration höchstens " + v.c + " g/L"), { size: 11, cls: "mut" })); return s; },
      (v, f) => tablo(f, [[L(f, "sınav", "exam", "Prüfung"), L(f, "ilk " + v.n, "first " + v.n, "erste " + v.n), L(f, "sonraki k", "next k", "nächste k")], [L(f, "puan", "score", "Punkte"), L(f, "ort. " + v.m, "mean " + v.m, "Mittel " + v.m), "100"]]),
    ],
    "mat-10-oteleme-karesel": [
      (v, f) => grafik(f, [[(x) => x * x, -4, 4], [(x) => (x - v.a) * (x - v.a) + v.b, v.a - 4, v.a + 4]], { x: [-4, v.a + 5], y: [-1, v.b + 10], nokta: [[0, 0, "O"], [v.a, v.b, "(" + v.a + ", " + v.b + ")"]], not: "f(x) = x², g(x) = f(x − " + v.a + ") + " + v.b }),
      (v, f) => grafik(f, [[(x) => (x - v.h) * (x - v.h) + v.k, v.h - 5, v.h + 5]], { x: [-1, 2 * v.h + 2], y: [-1, v.k + 26], isaret: [[v.h, "x = " + v.h], [v.p, String(v.p)]], not: L(f, "simetri doğrusu x = " + v.h, "axis of symmetry x = " + v.h, "Symmetrieachse x = " + v.h) }),
      (v, f) => grafik(f, [[(x) => (x >= 0 ? Math.sqrt(x) : NaN), 0, v.a + v.s * v.s + 4], [(x) => (x >= v.a ? Math.sqrt(x - v.a) + v.b : NaN), v.a, v.a + v.s * v.s + 4]], { x: [-1, v.a + v.s * v.s + 5], y: [-1, v.b + v.s + 2], nokta: [[v.a, v.b, "(" + v.a + ", " + v.b + ")"]], yatay: [[v.b + v.s, "y = " + (v.b + v.s)]], not: "y = √x → y = g(x)" }),
      (v, f) => grafik(f, [[(x) => v.k / (x - v.a) + v.b, v.a + 0.05, v.a + 10], [(x) => v.k / (x - v.a) + v.b, v.a - 6, v.a - 0.05]], { x: [Math.min(-1, v.a - 6), v.a + 10], y: [v.b - 8, v.b + 10], isaret: [[v.a, "x = " + v.a]], yatay: [[v.b, "y = " + v.b]], not: "g(x) = " + v.k + " / (x − " + v.a + ") + " + v.b }),
      (v, f) => grafik(f, [[(x) => -(x - v.a) * (x - v.a) + v.s * v.s, v.a - v.s - 1.5, v.a + v.s + 1.5]], { x: [-1, v.a + v.s + 3], y: [-4, v.s * v.s + 3], nokta: [[v.a, v.s * v.s, "T"]], not: L(f, "y = x² → sağa " + v.a + ", yansıt, yukarı " + v.s * v.s, "y = x² → right " + v.a + ", reflect, up " + v.s * v.s, "y = x² → rechts " + v.a + ", spiegeln, hoch " + v.s * v.s) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Karekök eşitsizliği ----------
  add({
    id: "mat-10-karekok-esitsizlik", topic: "mat-cebir", level: 2,
    ...K({ a: { min: 1, max: 20 }, b: { min: 2, max: 6 }, x: "b * b + 1", d1: "b * b", d2: "2 * b + 1", d3: "b * b + a", d4: "b + 1" }, [],
      T("√(x − {a}) ≤ {b} eşitsizliğini sağlayan kaç tam sayı x vardır (şekil)?",
        "How many integers x satisfy √(x − {a}) ≤ {b} (figure)?",
        "Wie viele ganze Zahlen x erfüllen √(x − {a}) ≤ {b} (Abbildung)?"),
      S(["Karekök tanımlı olmalı: x − {a} ≥ 0 ⇒ x ≥ {a}.", "İki taraf negatif olmadığından kare alınır: x − {a} ≤ {=b*b} ⇒ x ≤ {=a+b*b}.", "{a} ≤ x ≤ {=a+b*b}: {x} tam sayı."],
        ["The root must be defined: x − {a} ≥ 0 ⇒ x ≥ {a}.", "Both sides are non-negative, so square: x − {a} ≤ {=b*b} ⇒ x ≤ {=a+b*b}.", "{a} ≤ x ≤ {=a+b*b}: {x} integers."],
        ["Die Wurzel muss definiert sein: x − {a} ≥ 0 ⇒ x ≥ {a}.", "Beide Seiten sind nicht negativ, also quadrieren: x − {a} ≤ {=b*b} ⇒ x ≤ {=a+b*b}.", "{a} ≤ x ≤ {=a+b*b}: {x} ganze Zahlen."])),
    // Kurgular: tanım kümesiyle birlikte karekök eşitsizliği, kenarı iki sınır arasında olan kare oda, düşme süresine göre en büyük yükseklik, oyunda hız sınırını aşan tam sayı değerler, karekökü tam sayı olan değerler
    scenarios: [
      {},
      K({ b1: { min: 2, max: 6 }, g: { min: 1, max: 4 }, b2: "b1 + g", x: "b2 * b2 - b1 * b1 + 1", d1: "b2 * b2 - b1 * b1", d2: "b2 * b2 + 1", d3: "b2 - b1 + 1", d4: "b2 * b2 - b1 * b1 - 1" }, [],
        T("Kare biçimli bir odanın kenarı en az {b1} m, en çok {b2} m olacaktır. Odanın alanı x m² olmak üzere x bir tam sayı ise x kaç farklı değer alabilir (şekil)?",
          "A square room is to have a side of at least {b1} m and at most {b2} m. If its area is x m² and x is a whole number, how many values can x take (figure)?",
          "Ein quadratischer Raum soll eine Seitenlänge von mindestens {b1} m und höchstens {b2} m haben. Ist seine Fläche x m² und x ganzzahlig, wie viele Werte kann x annehmen (Abbildung)?"),
        S(["Kenar √x olur: {b1} ≤ √x ≤ {b2}.", "Kareler alınır: {=b1*b1} ≤ x ≤ {=b2*b2}.", "{=b2*b2} − {=b1*b1} + 1 = {x} değer."],
          ["The side is √x: {b1} ≤ √x ≤ {b2}.", "Squaring: {=b1*b1} ≤ x ≤ {=b2*b2}.", "{=b2*b2} − {=b1*b1} + 1 = {x} values."],
          ["Die Seite ist √x: {b1} ≤ √x ≤ {b2}.", "Quadrieren: {=b1*b1} ≤ x ≤ {=b2*b2}.", "{=b2*b2} − {=b1*b1} + 1 = {x} Werte."])),
      K({ T: { min: 2, max: 6 }, x: "5 * T * T", d1: "5 * T", d2: "T * T", d3: "10 * T * T", d4: "25 * T * T" }, [],
        T("Hava direnci önemsenmezse h m yükseklikten bırakılan bir topun yere düşme süresi t = √(h / 5) saniye ile modelleniyor. Düşme süresinin en çok {T} saniye olması için top en çok kaç m yükseklikten bırakılmalıdır (şekil)?",
          "Ignoring air resistance, the time for a ball dropped from h m to reach the ground is modelled by t = √(h / 5) seconds. From at most what height, in m, must the ball be dropped so that the fall takes at most {T} seconds (figure)?",
          "Ohne Luftwiderstand wird die Fallzeit eines aus h m Höhe losgelassenen Balls durch t = √(h / 5) Sekunden beschrieben. Aus welcher Höhe in m darf der Ball höchstens losgelassen werden, damit der Fall höchstens {T} Sekunden dauert (Abbildung)?"),
        S(["√(h / 5) ≤ {T}.", "Kare alınır: h / 5 ≤ {=T*T} ⇒ h ≤ {x}.", "En çok {x} m."],
          ["√(h / 5) ≤ {T}.", "Squaring: h / 5 ≤ {=T*T} ⇒ h ≤ {x}.", "At most {x} m."],
          ["√(h / 5) ≤ {T}.", "Quadrieren: h / 5 ≤ {=T*T} ⇒ h ≤ {x}.", "Höchstens {x} m."]), { unit: "m" }),
      K({ a: { min: 1, max: 10 }, b: { min: 3, max: 7 }, N: { min: 20, max: 80 }, x: "N - b * b + a", d1: "x + 1", d2: "N - b * b", d3: "N - b", d4: "b * b - a" }, ["N > b * b - a + 2", "b * b - a >= 0"],
        T("Bir bilgisayar oyununda karakterin hızı, toplanan x altına göre v(x) = √(x + {a}) birimdir. Bir oyuncu en çok {N} altın toplayabiliyor (şekil). Hızın {b} birimden büyük olduğu kaç farklı altın sayısı vardır?",
          "In a computer game a character's speed is v(x) = √(x + {a}) units, where x is the number of gold coins collected. A player can collect at most {N} coins (figure). For how many different coin counts is the speed greater than {b} units?",
          "In einem Computerspiel ist die Geschwindigkeit einer Spielfigur v(x) = √(x + {a}) Einheiten, wobei x die Zahl der gesammelten Goldmünzen ist. Man kann höchstens {N} Münzen sammeln (Abbildung). Für wie viele verschiedene Münzzahlen ist die Geschwindigkeit größer als {b} Einheiten?"),
        S(["İki taraf negatif olmadığından kare alınır: x + {a} > {=b*b} ⇒ x > {=b*b-a}.", "Tam sayılar {=b*b-a+1}, {=b*b-a+2}, …, {N}.", "{N} − {=b*b-a} = {x} tam sayı."],
          ["Both sides are non-negative, so square: x + {a} > {=b*b} ⇒ x > {=b*b-a}.", "The integers are {=b*b-a+1}, {=b*b-a+2}, …, {N}.", "{N} − {=b*b-a} = {x} integers."],
          ["Beide Seiten sind nicht negativ, also quadrieren: x + {a} > {=b*b} ⇒ x > {=b*b-a}.", "Die ganzen Zahlen sind {=b*b-a+1}, {=b*b-a+2}, …, {N}.", "{N} − {=b*b-a} = {x} ganze Zahlen."])),
      K({ a: { min: 1, max: 15 }, N: { min: 10, max: 99 }, x: "floor(sqrt(N)) + 1", d1: "floor(sqrt(N))", d2: "floor(N / 2)", d3: "x + 1", d4: "round(N / 10)" }, ["floor(sqrt(N)) * floor(sqrt(N)) != N"],
        T("f(x) = √(x − {a}) fonksiyonu [{a}, {=a+N}] aralığında tanımlıdır (şekil). Bu aralıktaki kaç tam sayı x için f(x) bir tam sayıdır?",
          "The function f(x) = √(x − {a}) is defined on the interval [{a}, {=a+N}] (figure). For how many integers x in this interval is f(x) an integer?",
          "Die Funktion f(x) = √(x − {a}) ist auf dem Intervall [{a}, {=a+N}] definiert (Abbildung). Für wie viele ganze Zahlen x in diesem Intervall ist f(x) ganzzahlig?"),
        S(["x − {a} = k² olmalı; 0 ≤ k² ≤ {N}.", "k = 0, 1, …, {=floor(sqrt(N))} olabilir.", "{x} tam sayı."],
          ["x − {a} must equal k²; 0 ≤ k² ≤ {N}.", "k can be 0, 1, …, {=floor(sqrt(N))}.", "{x} integers."],
          ["x − {a} muss k² sein; 0 ≤ k² ≤ {N}.", "k kann 0, 1, …, {=floor(sqrt(N))} sein.", "{x} ganze Zahlen."])),
    ],
  });

  // ---------- 2) Rasyonel eşitsizlikle ortalama ----------
  add({
    id: "mat-10-ortalama-maliyet", topic: "mat-cebir", level: 2,
    ...K({ i: { min: 8, max: 40 }, jj: { min: 5, max: 20 }, kk: { min: 2, max: 15 }, F: "100 * i", c: "10 * jj", u: "10 * kk", p: "c + u", x: "ceil(F / u)", d1: "floor(F / u)", d2: "ceil(F / p)", d3: "x + 1", d4: "ceil(F / c)" }, ["F % u != 0"],
      T("Bir sınıf gezisi için otobüs kiralaması {F} TL'dir; ayrıca her öğrencinin yemeği {c} TL tutuyor. Gezinin öğrenci başına maliyetinin en çok {p} TL olması için geziye en az kaç öğrenci katılmalıdır (şekil)?",
        "Renting a bus for a class trip costs {F} TL, and each student's meal costs {c} TL. At least how many students must join so that the cost per student is at most {p} TL (figure)?",
        "Ein Bus für einen Klassenausflug kostet {F} TL, dazu kostet das Essen jeder Schülerin und jedes Schülers {c} TL. Wie viele Schülerinnen und Schüler müssen mindestens mitfahren, damit die Kosten pro Person höchstens {p} TL betragen (Abbildung)?"),
      S(["n öğrenci için kişi başı maliyet ({F} + {c}n) / n = {F}/n + {c}.", "{F}/n + {c} ≤ {p} ⇒ {F}/n ≤ {u} ⇒ n ≥ {F}/{u} ≈ {=round(F/u,2)} (n > 0).", "En az {x} öğrenci."],
        ["For n students the cost per person is ({F} + {c}n) / n = {F}/n + {c}.", "{F}/n + {c} ≤ {p} ⇒ {F}/n ≤ {u} ⇒ n ≥ {F}/{u} ≈ {=round(F/u,2)} (n > 0).", "At least {x} students."],
        ["Für n Personen kostet es pro Person ({F} + {c}n) / n = {F}/n + {c}.", "{F}/n + {c} ≤ {p} ⇒ {F}/n ≤ {u} ⇒ n ≥ {F}/{u} ≈ {=round(F/u,2)} (n > 0).", "Mindestens {x} Personen."])),
    // Kurgular: gezi otobüsünde kişi başı maliyet, aylık üyelik ile tek giriş karşılaştırması, ters orantı grafiğinde eşitsizlik, su eklenince azalan tuz derişimi, sonraki sınavlarla yükselen not ortalaması
    scenarios: [
      {},
      K({ i: { min: 6, max: 30 }, jj: { min: 4, max: 20 }, F: "50 * i", q: "10 * jj", x: "floor(F / q) + 1", d1: "floor(F / q)", d2: "x + 1", d3: "ceil(F / (2 * q))", d4: "x + 3" }, ["F % q != 0", "F / q <= 30", "F / q >= 2"],
        T("Bir spor salonunda aylık üyelik {F} TL, üyeliksiz tek giriş {q} TL'dir (şekil). Bir ayda en az kaç kez gidilirse üyelikte giriş başına ödenen para tek giriş ücretinden az olur?",
          "At a gym a monthly membership costs {F} TL and a single entry without membership costs {q} TL (figure). At least how many visits in a month make the membership cost per visit less than a single entry?",
          "In einem Fitnessstudio kostet die Monatsmitgliedschaft {F} TL, ein Einzeleintritt ohne Mitgliedschaft {q} TL (Abbildung). Ab wie vielen Besuchen im Monat kostet die Mitgliedschaft pro Besuch weniger als ein Einzeleintritt?"),
        S(["n giriş için üyelikte giriş başına {F}/n TL ödenir.", "{F}/n < {q} ⇒ n > {F}/{q} ≈ {=round(F/q,2)}.", "En az {x} giriş."],
          ["With n visits the membership costs {F}/n TL per visit.", "{F}/n < {q} ⇒ n > {F}/{q} ≈ {=round(F/q,2)}.", "At least {x} visits."],
          ["Bei n Besuchen kostet die Mitgliedschaft {F}/n TL pro Besuch.", "{F}/n < {q} ⇒ n > {F}/{q} ≈ {=round(F/q,2)}.", "Mindestens {x} Besuche."])),
      K({ b: { min: 2, max: 6 }, k: { min: 3, max: 12 }, a: "b * k", N: { min: 14, max: 24 }, x: "k", d1: "k + 1", d2: "N - k", d3: "a - b", d4: "k - 1" }, ["N > k + 1"],
        T("f(x) = {a} / x fonksiyonunun x > 0 için grafiği ve y = {b} doğrusu şekilde verilmiştir. 1 ≤ x ≤ {N} aralığındaki kaç tam sayı x için f(x) ≥ {b} olur?",
          "The figure shows the graph of f(x) = {a} / x for x > 0 and the line y = {b}. For how many integers x with 1 ≤ x ≤ {N} is f(x) ≥ {b}?",
          "Die Abbildung zeigt den Graphen von f(x) = {a} / x für x > 0 und die Gerade y = {b}. Für wie viele ganze Zahlen x mit 1 ≤ x ≤ {N} gilt f(x) ≥ {b}?"),
        S(["x > 0 olduğundan iki taraf x ile çarpılır: {a} ≥ {b}x.", "x ≤ {a}/{b} = {k}.", "x = 1, 2, …, {k}: {x} tam sayı."],
          ["Since x > 0, multiply both sides by x: {a} ≥ {b}x.", "x ≤ {a}/{b} = {k}.", "x = 1, 2, …, {k}: {x} integers."],
          ["Da x > 0, multipliziert man beide Seiten mit x: {a} ≥ {b}x.", "x ≤ {a}/{b} = {k}.", "x = 1, 2, …, {k}: {x} ganze Zahlen."])),
      K({ c: { min: 4, max: 20 }, V: { min: 2, max: 10 }, e: { min: 3, max: 40 }, S: "c * V + e", x: "ceil(e / c)", d1: "floor(e / c)", d2: "ceil(S / c)", d3: "x + 2", d4: "V" }, ["e % c != 0", "d1 >= 1"],
        T("Bir kapta {V} L suda {S} g tuz çözünmüş hâldedir. Kaba x L su eklenecek ve tuz derişiminin en çok {c} g/L olması isteniyor (şekil). x tam sayı ise en az kaç litre su eklenmelidir?",
          "A container holds {S} g of salt dissolved in {V} L of water. x L of water will be added, and the salt concentration should be at most {c} g/L (figure). If x is a whole number, at least how many litres must be added?",
          "Ein Gefäß enthält {S} g Salz, gelöst in {V} L Wasser. Es werden x L Wasser hinzugefügt, und die Salzkonzentration soll höchstens {c} g/L betragen (Abbildung). Wie viele Liter müssen mindestens hinzugefügt werden, wenn x ganzzahlig ist?"),
        S(["Yeni derişim {S} / ({V} + x) g/L olur.", "{S} / ({V} + x) ≤ {c} ⇒ {S} ≤ {c}({V} + x) ⇒ x ≥ ({S} − {=c*V}) / {c} ≈ {=round(e/c,2)}.", "En az {x} L."],
          ["The new concentration is {S} / ({V} + x) g/L.", "{S} / ({V} + x) ≤ {c} ⇒ {S} ≤ {c}({V} + x) ⇒ x ≥ ({S} − {=c*V}) / {c} ≈ {=round(e/c,2)}.", "At least {x} L."],
          ["Die neue Konzentration ist {S} / ({V} + x) g/L.", "{S} / ({V} + x) ≤ {c} ⇒ {S} ≤ {c}({V} + x) ⇒ x ≥ ({S} − {=c*V}) / {c} ≈ {=round(e/c,2)}.", "Mindestens {x} L."]), { unit: "L" }),
      K({ n: { min: 3, max: 8 }, m: { min: 50, max: 75 }, M: { min: 70, max: 90 }, x: "ceil(n * (M - m) / (100 - M))", d1: "floor(n * (M - m) / (100 - M))", d2: "M - m", d3: "x + 1", d4: "ceil(n * (M - m) / 100)" }, ["M > m + 5", "(n * (M - m)) % (100 - M) != 0", "x <= 20", "d1 >= 1"],
        T("Bir öğrencinin ilk {n} sınavındaki not ortalaması {m} puandır. Sonraki her sınavdan 100 alırsa, ortalamasının en az {M} olması için en az kaç sınava daha girmesi gerekir (şekil)?",
          "A student's mean score in the first {n} exams is {m}. If the student scores 100 in every further exam, at least how many more exams are needed for the mean to be at least {M} (figure)?",
          "Der Notendurchschnitt einer Schülerin in den ersten {n} Prüfungen ist {m}. Wenn sie in jeder weiteren Prüfung 100 erreicht, wie viele weitere Prüfungen braucht sie mindestens, damit der Durchschnitt mindestens {M} ist (Abbildung)?"),
        S(["k sınav sonra ortalama ({=n*m} + 100k) / ({n} + k).", "({=n*m} + 100k) / ({n} + k) ≥ {M} ⇒ {=100-M}k ≥ {=n*(M-m)} ⇒ k ≥ {=round(n*(M-m)/(100-M),2)}.", "En az {x} sınav."],
          ["After k exams the mean is ({=n*m} + 100k) / ({n} + k).", "({=n*m} + 100k) / ({n} + k) ≥ {M} ⇒ {=100-M}k ≥ {=n*(M-m)} ⇒ k ≥ {=round(n*(M-m)/(100-M),2)}.", "At least {x} exams."],
          ["Nach k Prüfungen ist der Durchschnitt ({=n*m} + 100k) / ({n} + k).", "({=n*m} + 100k) / ({n} + k) ≥ {M} ⇒ {=100-M}k ≥ {=n*(M-m)} ⇒ k ≥ {=round(n*(M-m)/(100-M),2)}.", "Mindestens {x} Prüfungen."])),
    ],
  });

  // ---------- 3) Grafiklerin ötelenmesi ----------
  add({
    id: "mat-10-oteleme-karesel", topic: "mat-fonksiyon", level: 2,
    ...K({ a: { min: 1, max: 6 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, x: "(c - a) * (c - a) + b", d1: "(c + a) * (c + a) + b", d2: "c * c + b", d3: "(c - b) * (c - b) + a", d4: "(c - a) * (c - a) + b + a" }, ["c != a", "d2 != d4"],
      T("f(x) = x² fonksiyonunun grafiği {a} birim sağa ve {b} birim yukarı ötelenerek g fonksiyonunun grafiği elde ediliyor (şekil). g({c}) kaçtır?",
        "The graph of f(x) = x² is shifted {a} units right and {b} units up to give the graph of g (figure). What is g({c})?",
        "Der Graph von f(x) = x² wird um {a} Einheiten nach rechts und {b} Einheiten nach oben verschoben; so entsteht der Graph von g (Abbildung). Wie groß ist g({c})?"),
      S(["Sağa {a} öteleme x yerine x − {a}, yukarı {b} öteleme sonuca + {b} demektir: g(x) = (x − {a})² + {b}.", "g({c}) = ({=c-a})² + {b}.", "{x}."],
        ["Shifting {a} right replaces x by x − {a}; shifting {b} up adds {b}: g(x) = (x − {a})² + {b}.", "g({c}) = ({=c-a})² + {b}.", "{x}."],
        ["Verschiebung um {a} nach rechts ersetzt x durch x − {a}, um {b} nach oben addiert {b}: g(x) = (x − {a})² + {b}.", "g({c}) = ({=c-a})² + {b}.", "{x}."])),
    // Kurgular: x² grafiğinin ötelenmesiyle değer, parabolde simetri doğrusuna göre eş değerli nokta, √x grafiğinin ötelenmesiyle denklem çözümü, k/x grafiğinin ötelenmesi ve asimptotlar, yansıtılmış ve ötelenmiş parabolün kökü
    scenarios: [
      {},
      K({ h: { min: 3, max: 9 }, k: { min: 1, max: 8 }, e: { min: 1, max: 3 }, p: "h - e", x: "2 * h - p", d1: "h", d2: "2 * h + p", d3: "h + p", d4: "p + 1" }, ["d4 != d1"],
        T("f(x) = (x − {h})² + {k} parabolü üzerinde x = {p} apsisli nokta ile aynı yükseklikte bulunan öteki noktanın apsisi kaçtır (şekil)?",
          "On the parabola f(x) = (x − {h})² + {k}, what is the x-coordinate of the other point at the same height as the point with x = {p} (figure)?",
          "Auf der Parabel f(x) = (x − {h})² + {k}: Welche x-Koordinate hat der andere Punkt, der genauso hoch liegt wie der Punkt mit x = {p} (Abbildung)?"),
        S(["Parabol x = {h} doğrusuna göre simetriktir.", "Aynı yükseklikteki noktalar simetri doğrusuna eşit uzaklıktadır: {h} − {p} = {e}.", "Öteki apsis {h} + {e} = {x}."],
          ["The parabola is symmetric about the line x = {h}.", "Points at the same height are equally far from the axis: {h} − {p} = {e}.", "The other x-coordinate is {h} + {e} = {x}."],
          ["Die Parabel ist symmetrisch zur Geraden x = {h}.", "Gleich hohe Punkte haben den gleichen Abstand zur Achse: {h} − {p} = {e}.", "Die andere x-Koordinate ist {h} + {e} = {x}."])),
      K({ a: { min: 1, max: 8 }, b: { min: 1, max: 6 }, s: { min: 2, max: 5 }, x: "a + s * s", d1: "s + b", d2: "a + s", d3: "s * s", d4: "(s + b) * (s + b)" }, ["d4 != x"],
        T("g fonksiyonunun grafiği, y = √x grafiği başlangıç noktası ({a}, {b}) olacak biçimde ötelenerek elde ediliyor (şekil). g(x) = {=b+s} denkleminin çözümü kaçtır?",
          "The graph of g is obtained by translating the graph of y = √x so that its starting point is ({a}, {b}) (figure). What is the solution of g(x) = {=b+s}?",
          "Der Graph von g entsteht, indem man den Graphen von y = √x so verschiebt, dass sein Anfangspunkt ({a}, {b}) ist (Abbildung). Welche Lösung hat g(x) = {=b+s}?"),
        S(["Başlangıç noktası (0, 0) iken ({a}, {b}) olduysa öteleme {a} sağa ve {b} yukarıdır: g(x) = √(x − {a}) + {b}.", "√(x − {a}) + {b} = {=b+s} ⇒ √(x − {a}) = {s} ⇒ x − {a} = {=s*s}.", "x = {x}."],
          ["The starting point moved from (0, 0) to ({a}, {b}), so the shift is {a} right and {b} up: g(x) = √(x − {a}) + {b}.", "√(x − {a}) + {b} = {=b+s} ⇒ √(x − {a}) = {s} ⇒ x − {a} = {=s*s}.", "x = {x}."],
          ["Der Anfangspunkt wanderte von (0, 0) nach ({a}, {b}), also um {a} nach rechts und {b} nach oben: g(x) = √(x − {a}) + {b}.", "√(x − {a}) + {b} = {=b+s} ⇒ √(x − {a}) = {s} ⇒ x − {a} = {=s*s}.", "x = {x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, dd: { min: 1, max: 4 }, q: { min: 2, max: 6 }, k: "dd * q", x: "q + b", d1: "k * dd + b", d2: "q + b + a", d3: "q", d4: "k + b" }, ["d4 != d1", "d3 != d4"],
        T("y = {k} / x fonksiyonunun grafiği {a} birim sağa ve {b} birim yukarı ötelenerek g fonksiyonunun grafiği elde ediliyor; asimptotlar şekilde gösterilmiştir. g({=a+dd}) kaçtır?",
          "The graph of y = {k} / x is shifted {a} units right and {b} units up to give the graph of g; the asymptotes are shown in the figure. What is g({=a+dd})?",
          "Der Graph von y = {k} / x wird um {a} Einheiten nach rechts und {b} Einheiten nach oben verschoben; so entsteht g, die Asymptoten sind in der Abbildung eingezeichnet. Wie groß ist g({=a+dd})?"),
        S(["g(x) = {k} / (x − {a}) + {b}; asimptotlar x = {a} ve y = {b}.", "g({=a+dd}) = {k} / {dd} + {b} = {q} + {b}.", "{x}."],
          ["g(x) = {k} / (x − {a}) + {b}; the asymptotes are x = {a} and y = {b}.", "g({=a+dd}) = {k} / {dd} + {b} = {q} + {b}.", "{x}."],
          ["g(x) = {k} / (x − {a}) + {b}; die Asymptoten sind x = {a} und y = {b}.", "g({=a+dd}) = {k} / {dd} + {b} = {q} + {b}.", "{x}."])),
      K({ a: { min: 4, max: 9 }, s: { min: 1, max: 3 }, x: "a + s", d1: "a - s", d2: "a + s * s", d3: "s", d4: "a * s + 1" }, ["d1 > 0"],
        T("y = x² grafiği önce {a} birim sağa ötelenip x eksenine göre yansıtılıyor, sonra {=s*s} birim yukarı ötelenerek g fonksiyonunun grafiği elde ediliyor (şekil). g(x) = 0 denkleminin büyük kökü kaçtır?",
          "The graph of y = x² is shifted {a} units right, reflected in the x-axis and then shifted {=s*s} units up to give the graph of g (figure). What is the larger root of g(x) = 0?",
          "Der Graph von y = x² wird um {a} Einheiten nach rechts verschoben, an der x-Achse gespiegelt und dann um {=s*s} Einheiten nach oben verschoben; so entsteht g (Abbildung). Wie groß ist die größere Lösung von g(x) = 0?"),
        S(["Sağa öteleme: (x − {a})²; yansıtma: −(x − {a})²; yukarı öteleme: g(x) = −(x − {a})² + {=s*s}.", "g(x) = 0 ⇒ (x − {a})² = {=s*s} ⇒ x − {a} = ±{s}.", "Büyük kök {a} + {s} = {x}."],
          ["Shift right: (x − {a})²; reflect: −(x − {a})²; shift up: g(x) = −(x − {a})² + {=s*s}.", "g(x) = 0 ⇒ (x − {a})² = {=s*s} ⇒ x − {a} = ±{s}.", "The larger root is {a} + {s} = {x}."],
          ["Nach rechts: (x − {a})²; spiegeln: −(x − {a})²; nach oben: g(x) = −(x − {a})² + {=s*s}.", "g(x) = 0 ⇒ (x − {a})² = {=s*s} ⇒ x − {a} = ±{s}.", "Die größere Lösung ist {a} + {s} = {x}."])),
    ],
  });
})();
