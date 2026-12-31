// MATEMATİK · 10. sınıf (Maarif MAT.10.4 nicelikler ve değişimler: doğrusal, karesel, karekök ve rasyonel
// fonksiyonlar, bu fonksiyonların tersi ve bu ailelerle kurulan denklem problemleri; kök-katsayı ve diskriminant yok),
// orta düzey: ters fonksiyonla geriye hesaplama, sözel durumdan ikinci derece denklem, rasyonel denklemle modelleme (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-problem-model-orta.js fonksiyonu ileri yönde hesaplayıp
// aranan değeri tarayarak bulur ve denklemleri aday değerleri tek tek deneyerek çözer.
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
  // dik üçgen: dik kenarlar ve hipotenüs etiketi
  const dikG = (f, et, not) => {
    const s = f.svg(310, not ? 200 : 182), A = [60, 30], B = [60, 160], C = [250, 160];
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln"), f.polyline([[60, 146], [74, 146], [74, 160]], "thin"));
    if (et.d) s.add(f.text(52, 100, et.d, { size: 12, a: "end", halo: true }));
    if (et.y) s.add(f.text(155, 178, et.y, { size: 12, halo: true }));
    if (et.h) s.add(f.text(164, 86, et.h, { size: 12, a: "start", halo: true }));
    if (not) s.add(f.text(155, 196, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çember üzerinde n kişi, herkes herkesle birer çizgi
  const tokalas = (f, n, not) => {
    const s = f.svg(310, not ? 206 : 186), P = Array.from({ length: n }, (_, i) => [155 + 70 * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), 92 + 70 * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)]);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s.add(f.line(P[i][0], P[i][1], P[j][0], P[j][1], "thin"));
    P.forEach((p) => s.add(f.circle(p[0], p[1], 8, "liq2"), f.circle(p[0], p[1], 8, "thin")));
    if (not) s.add(f.text(155, 196, not, { size: 11, cls: "mut" }));
    return s;
  };
  // iki direnç paralel
  const direnc = (f, R1, R2, not) => {
    const s = f.svg(310, not ? 172 : 154), kutuR = (x, y, m) => s.add(f.rect(x - 34, y - 13, 68, 26, "liq"), f.rect(x - 34, y - 13, 68, 26, "thin"), f.text(x, y + 5, m, { size: 12, cls: "b" }));
    s.add(f.line(30, 80, 90, 80, "ln"), f.line(90, 40, 90, 120, "ln"), f.line(220, 40, 220, 120, "ln"), f.line(220, 80, 280, 80, "ln"), f.line(90, 40, 121, 40, "ln"), f.line(189, 40, 220, 40, "ln"), f.line(90, 120, 121, 120, "ln"), f.line(189, 120, 220, 120, "ln"));
    kutuR(155, 40, R1); kutuR(155, 120, R2); s.add(f.dot(30, 80, 4), f.dot(280, 80, 4));
    if (not) s.add(f.text(155, 160, not, { size: 11, cls: "mut" }));
    return s;
  };
  // A ile B arasında yol ve iki yolculuk
  const yolG = (f, et1, et2, not) => {
    const s = f.svg(310, not ? 152 : 134);
    s.add(f.line(40, 50, 270, 50, "ln"), f.dot(40, 50, 5), f.dot(270, 50, 5), f.text(40, 34, "A", { size: 12, cls: "b" }), f.text(270, 34, "B", { size: 12, cls: "b" }));
    s.add(f.arrow(46, 78, 264, 78), f.text(155, 72, et1, { size: 11, halo: true }), f.arrow(46, 110, 264, 110), f.text(155, 104, et2, { size: 11, halo: true }));
    if (not) s.add(f.text(155, 146, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-ters-fonksiyon-problem-orta": [
      (v, f) => grafik(f, [[(x) => v.r * x + v.c, 0, v.e + 4]], { x: [-2, v.e + 4], y: [-v.T / 10, v.T * 1.25], yatay: [[v.T, "y = " + v.T]], not: "f(x) = " + v.r + "x + " + v.c }),
      (v, f) => grafik(f, [[(x) => (x + 2 * v.a) * (x + 2 * v.a), 0, v.k + 3]], { x: [-1, v.k + 3], y: [-v.A / 10, v.A * 1.3], yatay: [[v.A, "y = " + v.A]], not: "f(x) = (x + " + 2 * v.a + ")²" }),
      (v, f) => kutu(f, ["f(n) = " + v.C + " / n + " + v.c, L(f, "n: kişi sayısı, f(n): kişi başı ücret (TL)", "n: people, f(n): cost per person", "n: Personen, f(n): Preis pro Person")]),
      (v, f) => grafik(f, [[(t) => 2 * Math.sqrt(t) + v.b, 0, v.k * v.k + 6]], { x: [-2, v.k * v.k + 6], y: [-1, 2 * v.k + v.b + 3], yatay: [[2 * v.k + v.b, "h = " + (2 * v.k + v.b)]], not: "h(t) = 2√t + " + v.b }),
      (v, f) => kutu(f, ["f(x) = " + v.m + "x − " + v.n, L(f, "f iki kez uygulanıyor: f(f(x)) = " + v.K, "f is applied twice: f(f(x)) = " + v.K, "f wird zweimal angewandt: f(f(x)) = " + v.K)]),
    ],
    "mat-10-denklem-kur-orta": [
      (v, f) => kutu(f, ["x² + " + v.p + "x = " + v.N, L(f, "x pozitif bir sayı", "x is positive", "x ist positiv")]),
      (v, f) => kutu(f, ["x · (x + 2) = " + v.N, L(f, "x ve x + 2 ardışık çift sayılar", "x and x + 2 are consecutive even numbers", "x, x + 2: benachbarte gerade Zahlen")]),
      (v, f) => dikG(f, { d: "x", y: "x + " + v.d, h: String(v.h) }),
      (v, f) => tokalas(f, 6, L(f, "6 kişiyle örnek: her çizgi bir tokalaşma", "example with 6 people: each line is one handshake", "Beispiel mit 6 Personen: jede Linie ein Händedruck")),
      (v, f) => yolG(f, "v km/sa", "(v + " + v.D + ") km/sa" + L(f, ": 1 saat kısa", ": 1 h shorter", ": 1 h kürzer"), L(f, "yol " + v.d + " km", "distance " + v.d + " km", "Strecke " + v.d + " km")),
    ],
    "mat-10-rasyonel-denklem-orta": [
      (v, f) => kutu(f, ["x + 1/x = " + (v.a * v.a + 1) + "/" + v.a, "x > 1"]),
      (v, f) => yolG(f, L(f, "gidiş: " + v.v1 + " km/sa", "out: " + v.v1 + " km/h", "hin: " + v.v1 + " km/h"), L(f, "dönüş: " + v.v2 + " km/sa", "back: " + v.v2 + " km/h", "zurück: " + v.v2 + " km/h")),
      (v, f) => kutu(f, ["(" + v.a + " + x) / (" + v.b + " + x) = " + v.p + "/" + v.q]),
      (v, f) => kutu(f, [L(f, "A musluğu doldurur: " + v.t1 + " saat", "tap A fills: " + v.t1 + " h", "Hahn A füllt: " + v.t1 + " h"), L(f, "B musluğu boşaltır: " + v.t2 + " saat", "tap B drains: " + v.t2 + " h", "Hahn B leert: " + v.t2 + " h")]),
      (v, f) => direnc(f, v.R1 + " Ω", "R", L(f, "eşdeğer direnç " + v.Re + " Ω", "equivalent resistance " + v.Re + " Ω", "Ersatzwiderstand " + v.Re + " Ω")),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Ters fonksiyonla geriye hesaplama ----------
  add({
    id: "mat-10-ters-fonksiyon-problem-orta", topic: "mat-problemler", level: 2,
    ...K({ r: { min: 2, max: 9 }, c: { min: 5, max: 40 }, e: { min: 3, max: 20 }, T: "r * e + c", x: "e", d1: "floor(T / r)", d2: "e + 1", d3: "e + 2", d4: "e - 1" }, [],
      T("Bir döviz bürosu x avro için f(x) = {r}x + {c} TL ücret alıyor (şekil). {T} TL ödeyen bir müşteri kaç avro almıştır?",
        "An exchange office charges f(x) = {r}x + {c} lira for x euros (figure). How many euros did a customer who paid {T} lira get?",
        "Eine Wechselstube verlangt für x Euro f(x) = {r}x + {c} Lira (Abbildung). Wie viele Euro bekam jemand, der {T} Lira zahlte?"),
      S(["Aranan sayı f⁻¹({T}) değeridir.", "{r}x + {c} = {T} ise {r}x = {=T-c}.", "x = {x} avro."],
        ["We need f⁻¹({T}).", "{r}x + {c} = {T} gives {r}x = {=T-c}.", "x = {x} euros."],
        ["Gesucht ist f⁻¹({T}).", "{r}x + {c} = {T} ergibt {r}x = {=T-c}.", "x = {x} Euro."])),
    // Kurgular: döviz ücretinden avro miktarı, yollu havuzun alanından kenar, kişi başı ücretten kişi sayısı, karekök büyüme modelinden süre, iki kez uygulanan doğrusal kuraldan başlangıç
    scenarios: [
      {},
      K({ a: { min: 1, max: 4 }, k: { min: 3, max: 15 }, A: "(k + 2 * a) * (k + 2 * a)", x: "k", d1: "k + 2 * a", d2: "k + a", d3: "k + 1", d4: "k + 4 * a" }, [],
        T("Kenarı x m olan kare bir havuzun çevresine her yanda {a} m genişliğinde bir yol yapılıyor. Havuzla yolun toplam alanı f(x) = (x + {=2*a})² olur (şekil). Toplam alan {A} m² ise havuzun bir kenarı kaç metredir?",
          "A path {a} m wide is built all round a square pool with side x m. The pool and path together cover f(x) = (x + {=2*a})² (figure). If the total area is {A} m², how many metres is the side of the pool?",
          "Um ein quadratisches Becken mit Seite x m wird ringsum ein {a} m breiter Weg gebaut. Zusammen bedecken sie f(x) = (x + {=2*a})² (Abbildung). Bei {A} m² Gesamtfläche: Wie viele Meter ist die Beckenseite?"),
        S(["x ≥ 0 için f(x) = (x + {=2*a})² bire birdir; aranan f⁻¹({A}).", "x + {=2*a} = √{A} = {=k+2*a}.", "x = {x} m."],
          ["For x ≥ 0, f(x) = (x + {=2*a})² is one-to-one; we need f⁻¹({A}).", "x + {=2*a} = √{A} = {=k+2*a}.", "x = {x} m."],
          ["Für x ≥ 0 ist f(x) = (x + {=2*a})² eineindeutig; gesucht ist f⁻¹({A}).", "x + {=2*a} = √{A} = {=k+2*a}.", "x = {x} m."])),
      K({ n: { min: 5, max: 30 }, u: { min: 10, max: 50 }, c: { min: 5, max: 30 }, C: "n * u", P: "u + c", x: "n", d1: "n + 1", d2: "n - 1", d3: "u", d4: "n + 2" }, [],
        T("Bir gezide otobüs kirası {C} TL'dir ve katılımcılar arasında eşit paylaşılır; ayrıca her katılımcı {c} TL giriş ücreti öder. Kişi başı ücret f(n) = {C} / n + {c} olur (şekil). Kişi başı ücret {P} TL ise geziye kaç kişi katılmıştır?",
          "On a trip the bus hire of {C} lira is shared equally, and each person also pays a {c} lira entry fee. The cost per person is f(n) = {C} / n + {c} (figure). If it is {P} lira, how many people went?",
          "Bei einem Ausflug wird die Busmiete von {C} Lira gleich geteilt, und jede Person zahlt {c} Lira Eintritt. Pro Person kostet es f(n) = {C} / n + {c} (Abbildung). Bei {P} Lira: Wie viele Personen fuhren mit?"),
        S(["Aranan n = f⁻¹({P}).", "{C} / n + {c} = {P} ise {C} / n = {u}.", "n = {C} / {u} = {x} kişi."],
          ["We need n = f⁻¹({P}).", "{C} / n + {c} = {P} gives {C} / n = {u}.", "n = {C} / {u} = {x} people."],
          ["Gesucht ist n = f⁻¹({P}).", "{C} / n + {c} = {P} ergibt {C} / n = {u}.", "n = {C} / {u} = {x} Personen."])),
      K({ b: { min: 1, max: 6 }, k: { min: 2, max: 9 }, h: "2 * k + b", x: "k * k", d1: "k", d2: "4 * k * k", d3: "k * k + b", d4: "2 * k" }, [],
        T("Bir bitkinin boyu ekildikten t gün sonra h(t) = 2√t + {b} cm olarak modelleniyor (şekil). Bitkinin boyu kaçıncı günde {h} cm olur?",
          "A plant's height t days after sowing is modelled by h(t) = 2√t + {b} cm (figure). On which day is the plant {h} cm tall?",
          "Die Höhe einer Pflanze t Tage nach der Aussaat ist h(t) = 2√t + {b} cm (Abbildung). An welchem Tag ist sie {h} cm hoch?"),
        S(["Aranan t = h⁻¹({h}).", "2√t + {b} = {h} ise √t = {k}.", "t = {k}² = {x}. gün."],
          ["We need t = h⁻¹({h}).", "2√t + {b} = {h} gives √t = {k}.", "t = {k}² = day {x}."],
          ["Gesucht ist t = h⁻¹({h}).", "2√t + {b} = {h} ergibt √t = {k}.", "t = {k}² = Tag {x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 1, max: 5 }, x0: { min: 2, max: 12 }, K: "m * (m * x0 - n) - n", x: "x0", d1: "m * x0 - n", d2: "x0 + 1", d3: "m * x0", d4: "x0 + n" }, [],
        T("Bir sayıya f(x) = {m}x − {n} kuralı art arda iki kez uygulanınca {K} elde ediliyor (şekil). Başlangıçtaki sayı kaçtır?",
          "Applying the rule f(x) = {m}x − {n} twice in a row to a number gives {K} (figure). What was the starting number?",
          "Wendet man die Regel f(x) = {m}x − {n} zweimal nacheinander auf eine Zahl an, erhält man {K} (Abbildung). Wie lautete die Startzahl?"),
        S(["f⁻¹(y) = (y + {n}) / {m}; geriye doğru iki kez uygulanır.", "f⁻¹({K}) = ({K} + {n}) / {m} = {=m*x0-n}.", "f⁻¹({=m*x0-n}) = ({=m*x0-n} + {n}) / {m} = {x}."],
          ["f⁻¹(y) = (y + {n}) / {m}; apply it twice backwards.", "f⁻¹({K}) = ({K} + {n}) / {m} = {=m*x0-n}.", "f⁻¹({=m*x0-n}) = ({=m*x0-n} + {n}) / {m} = {x}."],
          ["f⁻¹(y) = (y + {n}) / {m}; zweimal rückwärts anwenden.", "f⁻¹({K}) = ({K} + {n}) / {m} = {=m*x0-n}.", "f⁻¹({=m*x0-n}) = ({=m*x0-n} + {n}) / {m} = {x}."])),
    ],
  });

  // ---------- 2) Sözel durumdan ikinci derece denklem ----------
  add({
    id: "mat-10-denklem-kur-orta", topic: "mat-problemler", level: 2,
    ...K({ r: { min: 3, max: 15 }, p: { min: 2, max: 9 }, N: "r * r + p * r", x: "r", d1: "r + p", d2: "r - 1", d3: "r + 1", d4: "p" }, [],
      T("Pozitif bir sayının karesi ile {p} katının toplamı {N} sayısına eşittir (şekil). Bu sayı kaçtır?",
        "The square of a positive number plus {p} times the number equals {N} (figure). What is the number?",
        "Das Quadrat einer positiven Zahl plus das {p}-Fache der Zahl ist {N} (Abbildung). Wie heißt die Zahl?"),
      S(["Denklem x² + {p}x − {N} = 0.", "Çarpanlara ayırma: (x − {r})(x + {=r+p}) = 0.", "Pozitif kök x = {x}."],
        ["The equation is x² + {p}x − {N} = 0.", "Factorise: (x − {r})(x + {=r+p}) = 0.", "The positive root is x = {x}."],
        ["Die Gleichung ist x² + {p}x − {N} = 0.", "Faktorisieren: (x − {r})(x + {=r+p}) = 0.", "Die positive Lösung ist x = {x}."])),
    // Kurgular: kare ile katın toplamından sayı, ardışık çift sayıların çarpımı, dik kenarları farklı dik üçgen, tokalaşma sayısından kişi sayısı, hız artınca kısalan yolculuk
    scenarios: [
      {},
      K({ e: { min: 2, max: 20 }, s: "2 * e", N: "s * (s + 2)", x: "s + 2", d1: "s", d2: "s + 4", d3: "2 * s + 2", d4: "s + 1" }, [],
        T("Ardışık iki pozitif çift sayının çarpımı {N} olarak veriliyor (şekil). Büyük sayı kaçtır?",
          "The product of two consecutive positive even numbers is {N} (figure). What is the larger number?",
          "Das Produkt zweier aufeinanderfolgender positiver gerader Zahlen ist {N} (Abbildung). Wie heißt die größere?"),
        S(["Küçük sayı x olsun: x² + 2x − {N} = 0.", "(x − {s})(x + {=s+2}) = 0, pozitif kök x = {s}.", "Büyük sayı {s} + 2 = {x}."],
          ["Let the smaller be x: x² + 2x − {N} = 0.", "(x − {s})(x + {=s+2}) = 0, the positive root is x = {s}.", "The larger is {s} + 2 = {x}."],
          ["Die kleinere sei x: x² + 2x − {N} = 0.", "(x − {s})(x + {=s+2}) = 0, positive Lösung x = {s}.", "Die größere ist {s} + 2 = {x}."])),
      K({ j: { min: 1, max: 5 }, k: { min: 1, max: 4 }, pa: "pick(j, 3, 5, 8, 7, 20)", pb: "pick(j, 4, 12, 15, 24, 21)", pc: "pick(j, 5, 13, 17, 25, 29)", a: "k * pa", d: "k * (pb - pa)", h: "k * pc", x: "a", d1: "a + d", d2: "h - d", d3: "a + 1", d4: "d" }, [],
        T("Şekildeki dik üçgenin dik kenarlarından biri öbüründen {d} cm uzundur ve hipotenüsü {h} cm'dir. Kısa dik kenar kaç cm'dir?",
          "In the right triangle in the figure one leg is {d} cm longer than the other and the hypotenuse is {h} cm. How long is the shorter leg?",
          "Im rechtwinkligen Dreieck ist eine Kathete {d} cm länger als die andere, die Hypotenuse ist {h} cm. Wie lang ist die kürzere Kathete?"),
        S(["Pisagor: x² + (x + {d})² = {h}².", "2x² + {=2*d}x + {=d*d} = {=h*h}; düzenlenince x² + {d}x − {=(h*h-d*d)/2} = 0.", "Pozitif kök x = {x} cm."],
          ["Pythagoras: x² + (x + {d})² = {h}².", "2x² + {=2*d}x + {=d*d} = {=h*h}, i.e. x² + {d}x − {=(h*h-d*d)/2} = 0.", "The positive root is x = {x} cm."],
          ["Pythagoras: x² + (x + {d})² = {h}².", "2x² + {=2*d}x + {=d*d} = {=h*h}, also x² + {d}x − {=(h*h-d*d)/2} = 0.", "Die positive Lösung ist x = {x} cm."])),
      K({ n: { min: 6, max: 30 }, H: "n * (n - 1) / 2", x: "n", d1: "n - 1", d2: "n + 1", d3: "2 * n", d4: "n + 2" }, [],
        T("Bir toplantıda herkes herkesle birer kez tokalaşıyor ve toplam {H} tokalaşma oluyor (şekilde 6 kişiyle bir örnek var). Toplantıda kaç kişi vardır?",
          "At a meeting everyone shakes hands with everyone else once, {H} handshakes in all (the figure shows an example with 6 people). How many people are there?",
          "Bei einem Treffen gibt jede Person jeder anderen einmal die Hand, insgesamt {H}-mal (die Abbildung zeigt ein Beispiel mit 6 Personen). Wie viele Personen sind da?"),
        S(["n kişide her ikili bir tokalaşmadır: n(n − 1) / 2 = {H}.", "n² − n − {=2*H} = 0, yani (n − {n})(n + {=n-1}) = 0.", "Toplantıda {x} kişi vardır."],
          ["With n people each pair is one handshake: n(n − 1) / 2 = {H}.", "n² − n − {=2*H} = 0, so (n − {n})(n + {=n-1}) = 0.", "There are {x} people."],
          ["Bei n Personen ist jedes Paar ein Händedruck: n(n − 1) / 2 = {H}.", "n² − n − {=2*H} = 0, also (n − {n})(n + {=n-1}) = 0.", "Es sind {x} Personen."])),
      K({ t: { min: 3, max: 8 }, D: { min: 5, max: 20 }, v: "D * (t - 1)", d: "v * t", x: "v", d1: "v + D", d2: "v + 2 * D", d3: "v - D", d4: "v + 5" }, [],
        T("A ile B arasındaki {d} km'lik yolu bir araç v km/sa hızla gidiyor. Hızını {D} km/sa artırsaydı yolculuk 1 saat kısa sürecekti (şekil). v kaçtır?",
          "A car covers the {d} km from A to B at v km/h. Had it gone {D} km/h faster, the trip would have taken 1 hour less (figure). What is v?",
          "Ein Auto fährt die {d} km von A nach B mit v km/h. Wäre es {D} km/h schneller gefahren, hätte die Fahrt 1 Stunde weniger gedauert (Abbildung). Wie groß ist v?"),
        S(["{d} / v − {d} / (v + {D}) = 1.", "Paydalar eşitlenince v² + {D}v − {=d*D} = 0.", "Pozitif kök v = {x} km/sa; yolculuk {t} saat sürer."],
          ["{d} / v − {d} / (v + {D}) = 1.", "Clearing denominators: v² + {D}v − {=d*D} = 0.", "The positive root is v = {x} km/h; the trip takes {t} hours."],
          ["{d} / v − {d} / (v + {D}) = 1.", "Nenner beseitigen: v² + {D}v − {=d*D} = 0.", "Positive Lösung v = {x} km/h; die Fahrt dauert {t} Stunden."])),
    ],
  });

  // ---------- 3) Rasyonel denklemle modelleme ----------
  add({
    id: "mat-10-rasyonel-denklem-orta", topic: "mat-problemler", level: 2, kesir: true,
    ...K({ a: { min: 2, max: 9 }, x: "a", d1: "1 / a", d2: "a + 1", d3: "a * a + 1", d4: "a - 1" }, ["a > 2"],
      T("Bir sayı ile çarpmaya göre tersinin toplamı {=a*a+1}/{a} ediyor ve sayı 1'den büyüktür (şekil). Bu sayı kaçtır?",
        "A number plus its reciprocal equals {=a*a+1}/{a}, and the number is greater than 1 (figure). What is the number?",
        "Eine Zahl plus ihr Kehrwert ergibt {=a*a+1}/{a}, und die Zahl ist größer als 1 (Abbildung). Wie heißt die Zahl?"),
      S(["x + 1/x = {=a*a+1}/{a} denklemi {a}x ile çarpılır: {a}x² − {=a*a+1}x + {a} = 0.", "Çarpanlar: ({a}x − 1)(x − {a}) = 0; kökler 1/{a} ve {a}.", "1'den büyük kök x = {x}."],
        ["Multiply x + 1/x = {=a*a+1}/{a} by {a}x: {a}x² − {=a*a+1}x + {a} = 0.", "Factors: ({a}x − 1)(x − {a}) = 0; roots 1/{a} and {a}.", "The root greater than 1 is x = {x}."],
        ["x + 1/x = {=a*a+1}/{a} mit {a}x multiplizieren: {a}x² − {=a*a+1}x + {a} = 0.", "Faktoren: ({a}x − 1)(x − {a}) = 0; Lösungen 1/{a} und {a}.", "Die Lösung größer als 1 ist x = {x}."])),
    // Kurgular: sayı ile tersinin toplamı, gidiş-dönüş ortalama hızı, pay ve paydaya eklenen sayı, dolduran ve boşaltan musluk, paralel bağlı dirençler
    scenarios: [
      {},
      K({ i1: { min: 2, max: 9 }, i2: { min: 2, max: 9 }, v1: "10 * i1", v2: "10 * i2", x: "2 * v1 * v2 / (v1 + v2)", d1: "(v1 + v2) / 2", d2: "2 * v1 * v2 / (v1 + v2) + 5", d3: "(v1 + v2) / 2 - 5", d4: "v1 * v2 / (v1 + v2)" }, ["i1 < i2"],
        T("Bir araç A'dan B'ye {v1} km/sa, B'den A'ya {v2} km/sa sabit hızla gidip dönüyor (şekil). Bütün yolculuktaki ortalama hızı kaç km/sa'tir?",
          "A car goes from A to B at {v1} km/h and comes back at {v2} km/h (figure). What is its average speed for the whole trip in km/h?",
          "Ein Auto fährt von A nach B mit {v1} km/h und zurück mit {v2} km/h (Abbildung). Wie groß ist die Durchschnittsgeschwindigkeit der ganzen Fahrt in km/h?"),
        S(["Yol d olsun; toplam süre d/{v1} + d/{v2}.", "Ortalama hız 2d / (d/{v1} + d/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}).", "Ortalama hız {x:k} km/sa."],
          ["Let the distance be d; total time d/{v1} + d/{v2}.", "Average speed 2d / (d/{v1} + d/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}).", "Average speed {x:k} km/h."],
          ["Die Strecke sei d; Gesamtzeit d/{v1} + d/{v2}.", "Durchschnitt 2d / (d/{v1} + d/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}).", "Durchschnitt {x:k} km/h."])),
      K({ ip: { min: 1, max: 8 }, p: "pick(ip, 1, 1, 2, 1, 3, 2, 3, 4)", q: "pick(ip, 2, 3, 3, 4, 4, 5, 5, 5)", k: { min: 2, max: 8 }, x0: { min: 1, max: 20 }, a: "p * k - x0", b: "q * k - x0", x: "x0", d1: "x0 + 1", d2: "k", d3: "p * k", d4: "x0 + p" }, ["p * k > x0"],
        T("{a}/{b} kesrinin payına ve paydasına aynı x sayısı eklenince kesir {p}/{q} oluyor (şekil). x kaçtır?",
          "Adding the same number x to the numerator and denominator of {a}/{b} gives {p}/{q} (figure). What is x?",
          "Addiert man dieselbe Zahl x zu Zähler und Nenner von {a}/{b}, erhält man {p}/{q} (Abbildung). Wie groß ist x?"),
        S(["({a} + x) / ({b} + x) = {p}/{q}.", "İçler-dışlar: {q}({a} + x) = {p}({b} + x).", "{=q-p}x = {=p*b-q*a}, x = {x}."],
          ["({a} + x) / ({b} + x) = {p}/{q}.", "Cross-multiply: {q}({a} + x) = {p}({b} + x).", "{=q-p}x = {=p*b-q*a}, x = {x}."],
          ["({a} + x) / ({b} + x) = {p}/{q}.", "Über Kreuz: {q}({a} + x) = {p}({b} + x).", "{=q-p}x = {=p*b-q*a}, x = {x}."])),
      K({ it: { min: 1, max: 12 }, t1: "pick(it, 2, 3, 4, 3, 2, 4, 6, 10, 6, 4, 5, 6)", t2: "pick(it, 3, 4, 6, 6, 6, 12, 10, 15, 12, 5, 6, 9)", x: "t1 * t2 / (t2 - t1)", d1: "t1 * t2 / (t1 + t2)", d2: "t2 - t1", d3: "t1 * t2 / (t2 - t1) + t1", d4: "t1 + t2" }, [],
        T("Boş bir depoyu A musluğu tek başına {t1} saatte dolduruyor, dolu depoyu B musluğu tek başına {t2} saatte boşaltıyor (şekil). Boş depoda iki musluk birlikte açılırsa depo kaç saatte dolar?",
          "Tap A alone fills an empty tank in {t1} hours, and tap B alone empties a full tank in {t2} hours (figure). If both are opened on the empty tank, how many hours does it take to fill?",
          "Hahn A füllt einen leeren Tank allein in {t1} Stunden, Hahn B leert den vollen Tank allein in {t2} Stunden (Abbildung). Wie viele Stunden dauert das Füllen, wenn beide am leeren Tank offen sind?"),
        S(["Bir saatte A depoyu 1/{t1}, B ise 1/{t2} kadar değiştirir.", "Birlikte: 1/{t1} − 1/{t2} = {=(t2-t1)/(t1*t2):k}.", "Dolma süresi 1 / {=(t2-t1)/(t1*t2):k} = {x:k} saat."],
          ["In one hour A changes the tank by 1/{t1} and B by 1/{t2}.", "Together: 1/{t1} − 1/{t2} = {=(t2-t1)/(t1*t2):k}.", "Filling time 1 / {=(t2-t1)/(t1*t2):k} = {x:k} hours."],
          ["Pro Stunde ändert A den Tank um 1/{t1}, B um 1/{t2}.", "Zusammen: 1/{t1} − 1/{t2} = {=(t2-t1)/(t1*t2):k}.", "Füllzeit 1 / {=(t2-t1)/(t1*t2):k} = {x:k} Stunden."])),
      K({ ir: { min: 1, max: 14 }, R1: "pick(ir, 3, 4, 6, 10, 6, 12, 12, 20, 10, 6, 12, 15, 20, 30)", x: "pick(ir, 6, 12, 12, 15, 3, 4, 6, 30, 40, 30, 24, 30, 5, 20)", Re: "R1 * x / (R1 + x)", d1: "R1 + Re", d2: "R1 - Re", d3: "R1 * Re / (R1 + Re)", d4: "x + Re" }, [],
        T("Şekildeki devrede {R1} Ω'luk bir direnç ile R direnci paralel bağlıdır. Paralel bağlı iki direncin eşdeğeri 1/Rₑ = 1/{R1} + 1/R kuralıyla bulunur. Eşdeğer direnç {Re} Ω ise R kaç Ω'dur?",
          "In the circuit in the figure a {R1} Ω resistor and a resistor R are in parallel. Two parallel resistors give 1/Rₑ = 1/{R1} + 1/R. If the equivalent resistance is {Re} Ω, what is R in Ω?",
          "In der Schaltung der Abbildung liegen ein {R1}-Ω-Widerstand und ein Widerstand R parallel. Für zwei parallele Widerstände gilt 1/Rₑ = 1/{R1} + 1/R. Bei {Re} Ω Ersatzwiderstand: Wie viele Ω hat R?"),
        S(["1/R = 1/{Re} − 1/{R1}.", "1/R = ({R1} − {Re}) / ({R1} · {Re}) = {=(R1-Re)/(R1*Re):k}.", "R = {x} Ω."],
          ["1/R = 1/{Re} − 1/{R1}.", "1/R = ({R1} − {Re}) / ({R1} · {Re}) = {=(R1-Re)/(R1*Re):k}.", "R = {x} Ω."],
          ["1/R = 1/{Re} − 1/{R1}.", "1/R = ({R1} − {Re}) / ({R1} · {Re}) = {=(R1-Re)/(R1*Re):k}.", "R = {x} Ω."])),
    ],
  });
})();
