// MATEMATİK · 9. sınıf (Maarif MAT.9.2 parçalı tanımlı doğrusal fonksiyonlar, en büyük ve en küçük değer, doğrusal
// modeller; MAT.9.3 üçgende iç ve dış açı özellikleri): parçalı doğrusal fonksiyonda en büyük ve en küçük değer,
// yıldız ve zikzak şekillerinde açı hesapları, sabit ve değişken maliyetle başa baş noktası ve kâr (şekilli). Kalıplar
// 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-parcali-yildiz-basabas.js fonksiyonu sık aralıkla tarayarak,
// açıları noktaları koordinatla kurup ölçerek, başa baş noktasını adet adet deneyerek bulur.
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

  // parçalı doğrusal: köşe noktaları [[x, y], ...]
  const kirik = (K) => (x) => { for (let i = 0; i < K.length - 1; i++) { const [a, b] = [K[i], K[i + 1]]; if (x >= a[0] - 1e-9 && x <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return NaN; };
  const koseler = (v) => [[0, v.y0], [v.x1, v.y1], [v.x2, v.y2], [v.x3, v.y3]];
  const yildiz = (f, o) => {
    const s = f.svg(310, 220), cx = 155, cy = 115, R = 92, P = [];
    for (let i = 0; i < 5; i++) { const t = ((90 + 72 * i) * Math.PI) / 180; P.push([cx + R * Math.cos(t), cy - R * Math.sin(t)]); }
    const sira = [0, 2, 4, 1, 3, 0];
    s.add(f.polyline(sira.map((i) => P[i]), "plot"));
    "ABCDE".split("").forEach((t, i) => s.add(f.text(cx + (R + 14) * Math.cos(((90 + 72 * i) * Math.PI) / 180), cy - (R + 14) * Math.sin(((90 + 72 * i) * Math.PI) / 180) + 4, t, { size: 13, cls: "b" })));
    (o.et || []).forEach(([i, t]) => { const p = P[i], d = [cx - p[0], cy - p[1]], n = Math.hypot(...d); s.add(f.text(p[0] + (d[0] / n) * 26, p[1] + (d[1] / n) * 26 + 4, t, { size: 12, halo: true })); });
    return s;
  };
  const okUcu = (f, et) => {
    const s = f.svg(310, 200), P1 = [40, 175], T = [155, 25], P2 = [270, 175], R = [155, 120];
    s.add(f.poly([P1, T, P2, R], "liq"), f.poly([P1, T, P2, R], "thin"));
    [["A", T, 0, -8], ["B", P1, -10, 14], ["C", P2, 10, 14], ["D", R, 0, 18]].forEach(([t, p, dx, dy]) => s.add(f.text(p[0] + dx, p[1] + dy, t, { size: 13, cls: "b" })));
    [[155, 58], [74, 164], [236, 164], [155, 104]].forEach(([x, y], i) => s.add(f.text(x, y, et[i], { size: 12, halo: true })));
    return s;
  };
  const SEKIL = {
    "mat-9-parcali-maks-min": [
      (v, f) => grafik(f, [[kirik(koseler(v)), 0, v.x3]], { x: [-0.5, v.x3 + 0.5], y: [Math.min(-1, v.y1 - 1, v.y2 - 1), Math.max(v.y0, v.y1, v.y2, v.y3) + 1], tik: true }),
      (v, f) => grafik(f, [[kirik(koseler(v)), 0, v.x3]], { x: [-0.5, v.x3 + 0.5], y: [Math.min(-1, v.y1 - 1, v.y2 - 1), Math.max(v.y0, v.y1, v.y2, v.y3) + 1], nokta: [[0, v.y0, ""], [v.x3, v.y3, ""]], tik: true }),
      (v, f) => grafik(f, [[kirik(koseler(v)), 0, v.x3]], { x: [-0.5, v.x3 + 0.5], y: [Math.min(-1, v.y1 - 1, v.y2 - 1), Math.max(v.y0, v.y1, v.y2, v.y3) + 1], nokta: koseler(v).map(([x, y]) => [x, y, ""]), tik: true }),
      (v, f) => grafik(f, [[kirik(koseler(v)), 0, v.x3]], { x: [-0.5, v.x3 + 0.5], y: [Math.min(-1, v.y1 - 1, v.y2 - 1), Math.max(v.y0, v.y1, v.y2, v.y3) + 1], not: L(f, "sıcaklık (°C) – saat", "temperature (°C) – hour", "Temperatur (°C) – Stunde"), tik: true }),
      (v, f) => kutu(f, ["f(x) = " + (v.m === 1 ? "" : v.m) + "x + " + v.b + ",  0 ≤ x ≤ " + v.p, "f(x) = " + v.q + " − x,  " + v.p + " < x ≤ " + v.q], {}),
    ],
    "mat-9-yildiz-aci": [
      (v, f) => okUcu(f, [v.a + "°", v.b + "°", v.c + "°", "?"]),
      (v, f) => yildiz(f, { et: [[0, v.t + "°"], [1, "y"], [2, "y"], [3, "y"], [4, "y"]] }),
      (v, f) => yildiz(f, { et: [[0, v.r1 + "k"], [1, v.r2 + "k"], [2, v.r3 + "k"], [3, v.r4 + "k"], [4, v.r5 + "k"]] }),
      (v, f) => yildiz(f, { et: [[0, "x"], [1, "x + " + v.d], [2, "x + " + 2 * v.d], [3, "x + " + 3 * v.d], [4, "x + " + 4 * v.d]] }),
      (v, f) => okUcu(f, [v.a + "°", v.b + "°", "?", v.x0 + "°"]),
    ],
    "mat-9-basa-bas": [
      (v, f) => grafik(f, [[(x) => v.F + v.c * x, 0, 2 * v.x], [(x) => v.p * x, 0, 2 * v.x]], { x: [-1, 2 * v.x + 2], y: [-5, v.p * 2 * v.x + 10], not: L(f, "gelir ve gider (TL) – adet", "revenue and cost (TL) – units", "Erlös und Kosten (TL) – Stück") }),
      (v, f) => grafik(f, [[(x) => v.p * x - v.F - v.c * x, 0, 3 * v.n]], { x: [-1, 3 * v.n + 2], y: [-v.F - 5, (v.p - v.c) * 3 * v.n - v.F + 10], not: L(f, "kâr (TL) – adet", "profit (TL) – units", "Gewinn (TL) – Stück") }),
      (v, f) => tablo(f, [[L(f, "adet", "units", "Stück"), "0", "10", "20"], [L(f, "gider", "cost", "Kosten"), String(v.F), String(v.F + 10 * v.c), String(v.F + 20 * v.c)], [L(f, "gelir", "revenue", "Erlös"), "0", String(10 * v.p), String(20 * v.p)]]),
      (v, f) => kutu(f, [L(f, "sabit gider: ", "fixed cost: ", "Fixkosten: ") + v.F + " TL", L(f, "birim gider: ", "unit cost: ", "Stückkosten: ") + v.c + " TL", L(f, "hedef kâr: ", "target profit: ", "Zielgewinn: ") + v.kar + " TL"], {}),
      (v, f) => grafik(f, [[(x) => v.F + v.c * x, 0, 2 * v.n], [(x) => v.p * x, 0, 2 * v.n]], { x: [-1, 2 * v.n + 2], y: [-5, v.p * 2 * v.n + 10], nokta: [[v.n, v.p * v.n, ""]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Parçalı doğrusal fonksiyonda en büyük ve en küçük değer ----------
  add({
    id: "mat-9-parcali-maks-min", topic: "mat-fonksiyon", level: 2,
    ...K({ y0: { min: 1, max: 9 }, x1: { min: 1, max: 3 }, y1: { min: 1, max: 9 }, x2: { min: 4, max: 6 }, y2: { min: 1, max: 9 }, x3: { min: 7, max: 9 }, y3: { min: 1, max: 9 }, x: "max(max(y0, y1), max(y2, y3))", d1: "min(min(y0, y1), min(y2, y3))", d2: "y3", d3: "x + 1", d4: "x - 1" }, ["y0 != y1", "y1 != y2", "y2 != y3", "y0 != y2", "y1 != y3", "y0 != y3", "d2 != x", "d4 != d1"],
      T("Şekilde [0, {x3}] aralığında tanımlı, parçalı doğrusal bir f fonksiyonunun grafiği verilmiştir. f'nin bu aralıktaki en büyük değeri kaçtır?",
        "The figure shows the graph of a piecewise linear function f on [0, {x3}]. What is the greatest value of f on this interval?",
        "Die Abbildung zeigt den Graphen einer stückweise linearen Funktion f auf [0, {x3}]. Was ist der größte Wert von f auf diesem Intervall?"),
      S(["Doğrusal parçalarda en büyük değer uç noktalardan birinde olur; köşe noktalarına bakılır.", "Köşe değerleri: {y0}, {y1}, {y2}, {y3}.", "En büyük değer {x}."],
        ["On linear pieces the greatest value is at an endpoint, so check the corner points.", "Corner values: {y0}, {y1}, {y2}, {y3}.", "Greatest value {x}."],
        ["Auf linearen Stücken liegt der größte Wert an einem Endpunkt; man prüft die Eckpunkte.", "Eckwerte: {y0}, {y1}, {y2}, {y3}.", "Größter Wert {x}."])),
    // Kurgular: grafikten en büyük değer, en küçük değer, görüntü kümesinin uzunluğu, en büyük değerin alındığı an, kuralı verilen parçalı fonksiyonda en büyük değer
    scenarios: [
      {},
      K({ y0: { min: 2, max: 12 }, x1: { min: 1, max: 3 }, y1: { min: 2, max: 12 }, x2: { min: 4, max: 6 }, y2: { min: 2, max: 12 }, x3: { min: 7, max: 9 }, y3: { min: 2, max: 12 }, x: "min(min(y0, y1), min(y2, y3))", d1: "max(max(y0, y1), max(y2, y3))", d2: "y0", d3: "x + 1", d4: "x + 2" }, ["y0 != y1", "y1 != y2", "y2 != y3", "y0 != y2", "y1 != y3", "y0 != y3", "d2 != x", "d1 != x + 1", "d1 != x + 2"],
        T("Şekildeki grafik, [0, {x3}] aralığında tanımlı parçalı doğrusal bir f fonksiyonuna aittir. f'nin bu aralıkta alabileceği en küçük değer kaçtır?",
          "The graph belongs to a piecewise linear function f defined on [0, {x3}]. What is the least value f takes on this interval?",
          "Der Graph gehört zu einer stückweise linearen Funktion f auf [0, {x3}]. Was ist der kleinste Wert, den f dort annimmt?"),
        S(["En küçük değer de köşe noktalarından birindedir.", "Köşe değerleri {y0}, {y1}, {y2}, {y3}.", "En küçük değer {x}."],
          ["The least value is also at one of the corners.", "Corner values {y0}, {y1}, {y2}, {y3}.", "Least value {x}."],
          ["Auch der kleinste Wert liegt an einer Ecke.", "Eckwerte {y0}, {y1}, {y2}, {y3}.", "Kleinster Wert {x}."])),
      K({ y0: { min: 1, max: 12 }, x1: { min: 1, max: 3 }, y1: { min: 1, max: 12 }, x2: { min: 4, max: 6 }, y2: { min: 1, max: 12 }, x3: { min: 7, max: 9 }, y3: { min: 1, max: 12 }, x: "max(max(y0, y1), max(y2, y3)) - min(min(y0, y1), min(y2, y3))", d1: "max(max(y0, y1), max(y2, y3))", d2: "min(min(y0, y1), min(y2, y3))", d3: "x + 1", d4: "y3 - y0" }, ["y0 != y1", "y1 != y2", "y2 != y3", "x > 2", "d2 > 0", "d4 > 0", "d4 != x"],
        T("[0, {x3}] aralığında tanımlı parçalı doğrusal f fonksiyonunun grafiği şekildedir. f'nin görüntü kümesi bir kapalı aralıktır. Bu aralığın uzunluğu (en büyük değer − en küçük değer) kaçtır?",
          "The figure shows a piecewise linear f on [0, {x3}]. Its range is a closed interval. What is the length of that interval (greatest − least value)?",
          "Die Abbildung zeigt eine stückweise lineare Funktion f auf [0, {x3}]. Ihre Wertemenge ist ein abgeschlossenes Intervall. Wie lang ist es (größter − kleinster Wert)?"),
        S(["Köşe değerleri: {y0}, {y1}, {y2}, {y3}.", "En büyük {d1}, en küçük {d2}; görüntü kümesi [{d2}, {d1}].", "Uzunluk {d1} − {d2} = {x}."],
          ["Corner values: {y0}, {y1}, {y2}, {y3}.", "Greatest {d1}, least {d2}; the range is [{d2}, {d1}].", "Length {d1} − {d2} = {x}."],
          ["Eckwerte: {y0}, {y1}, {y2}, {y3}.", "Größter {d1}, kleinster {d2}; Wertemenge [{d2}, {d1}].", "Länge {d1} − {d2} = {x}."])),
      K({ y0: { min: 1, max: 9 }, x1: { min: 1, max: 3 }, y1: { min: 1, max: 9 }, x2: { min: 4, max: 6 }, y2: { min: 1, max: 9 }, x3: { min: 7, max: 9 }, y3: { min: 1, max: 9 }, M: "max(max(y0, y1), max(y2, y3))", x: "if(y1 == M, x1, if(y2 == M, x2, x3))", d1: "M", d2: "x + 1", d3: "if(y1 == M, x2, x1)", d4: "x3 + 1" }, ["y0 < M", "y0 != y1", "y1 != y2", "y2 != y3", "y1 != y3", "d1 != x", "d4 != x", "d3 != d1"],
        T("Bir şehirde sabah saat 6'dan itibaren geçen x saatte ölçülen sıcaklık, şekildeki parçalı doğrusal grafikle modellenmiştir. Sıcaklık en yüksek değerine saat 6'dan kaç saat sonra ulaşmıştır?",
          "In a city the temperature x hours after 6 a.m. is modelled by the piecewise linear graph. How many hours after 6 a.m. did it reach its highest value?",
          "In einer Stadt wird die Temperatur x Stunden nach 6 Uhr mit dem stückweise linearen Graphen modelliert. Wie viele Stunden nach 6 Uhr war sie am höchsten?"),
        S(["Köşelerdeki sıcaklıklar: {y0}, {y1}, {y2}, {y3} °C.", "En yüksek değer {M} °C.", "Bu değer x = {x} saatinde alınır."],
          ["Temperatures at the corners: {y0}, {y1}, {y2}, {y3} °C.", "Highest value {M} °C.", "It occurs at x = {x} hours."],
          ["Temperaturen an den Ecken: {y0}, {y1}, {y2}, {y3} °C.", "Höchster Wert {M} °C.", "Er tritt bei x = {x} Stunden auf."]), { unit: "saat" }),
      K({ m: { min: 1, max: 4 }, b: { min: 1, max: 9 }, p: { min: 2, max: 6 }, q: { min: 8, max: 16 }, x: "m * p + b", d1: "q - p", d2: "b", d3: "x + m", d4: "q" }, ["x > q - p", "d4 != x", "d1 != d2"],
        T("f fonksiyonu 0 ≤ x ≤ {p} için f(x) = {if:m == 1||{m}}x + {b}, {p} < x ≤ {q} için f(x) = {q} − x biçiminde tanımlanıyor (şekil). f'nin en büyük değeri kaçtır?",
          "f is defined by f(x) = {if:m == 1||{m}}x + {b} for 0 ≤ x ≤ {p} and f(x) = {q} − x for {p} < x ≤ {q} (figure). What is the greatest value of f?",
          "f ist für 0 ≤ x ≤ {p} durch f(x) = {if:m == 1||{m}}x + {b} und für {p} < x ≤ {q} durch f(x) = {q} − x definiert (Abbildung). Was ist der größte Wert von f?"),
        S(["Birinci parça artandır; en büyük değeri x = {p}: {m} · {p} + {b} = {x}.", "İkinci parça azalandır ve {=q-p} değerinden küçük değerler alır.", "{x} > {=q-p} olduğundan en büyük değer {x}."],
          ["The first piece increases; its greatest value is at x = {p}: {m} · {p} + {b} = {x}.", "The second piece decreases and stays below {=q-p}.", "Since {x} > {=q-p}, the greatest value is {x}."],
          ["Das erste Stück wächst; sein größter Wert ist bei x = {p}: {m} · {p} + {b} = {x}.", "Das zweite Stück fällt und bleibt unter {=q-p}.", "Da {x} > {=q-p}, ist der größte Wert {x}."])),
    ],
  });

  // ---------- 2) Yıldız ve ok ucu şekillerinde açılar ----------
  add({
    id: "mat-9-yildiz-aci", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 20, max: 70 }, b: { min: 15, max: 50 }, c: { min: 15, max: 50 }, x: "a + b + c", d1: "180 - a", d2: "b + c", d3: "360 - x", d4: "x + 10" }, ["x < 180", "d3 != x"],
        T("Şekildeki ABCD içbükey dörtgeni ok ucu biçimindedir: m(BAC) = {a}°, m(ABD) = {b}° ve m(ACD) = {c}°'dir. İçe doğru giren D köşesindeki m(BDC) açısı kaç derecedir?",
          "Concave quadrilateral ABCD is arrow-shaped: angle BAC = {a}°, angle ABD = {b}° and angle ACD = {c}°. What is angle BDC at the inward vertex D?",
          "Das konkave Viereck ABCD hat Pfeilform: ∠BAC = {a}°, ∠ABD = {b}° und ∠ACD = {c}°. Wie groß ist ∠BDC an der einspringenden Ecke D?"),
        S(["[BD] uzatılıp AC'yi kestiği nokta E olsun; ABE üçgeninde dış açı: m(BEC) = {a} + {b} = {=a+b}°.", "DEC üçgeninde D'deki dış açı: m(BDC) = m(BEC) + {c}.", "m(BDC) = {=a+b} + {c} = {x}°."],
          ["Extend BD to meet AC at E; in triangle ABE the exterior angle is BEC = {a} + {b} = {=a+b}°.", "In triangle DEC the exterior angle at D is BDC = BEC + {c}.", "Angle BDC = {=a+b} + {c} = {x}°."],
          ["Verlängere BD bis E auf AC; im Dreieck ABE ist der Außenwinkel BEC = {a} + {b} = {=a+b}°.", "Im Dreieck DEC ist der Außenwinkel bei D: BDC = BEC + {c}.", "∠BDC = {=a+b} + {c} = {x}°."]), { unit: "°" }),
    // Kurgular: ok ucu biçimli içbükey dörtgende içe giren açı, bir ucu verilen ve öbür uçları eşit yıldız, oranlı uç açıları, ardışık artan uç açıları, ok ucunda eksik açı
    scenarios: [
      {},
      K({ t: { min: 20, max: 100 }, x: "(180 - t) / 4", d1: "(360 - t) / 4", d2: "180 - t", d3: "x + 5", d4: "36" }, ["(180 - t) % 4 == 0", "d1 % 1 == 0", "d4 != x"],
        T("Şekildeki beş köşeli yıldızın A ucundaki açı {t}°'dir; öbür dört uçtaki açılar birbirine eşittir (y). y kaç derecedir?",
          "The star's tip angle at A is {t}°; the other four tip angles are equal (y). What is y in degrees?",
          "Der Spitzenwinkel des Sterns bei A beträgt {t}°; die anderen vier sind gleich (y). Wie groß ist y in Grad?"),
        S(["Beş köşeli yıldızda uç açılarının toplamı 180°'dir.", "{t} + 4y = 180 ⇒ 4y = {=180-t}.", "y = {x}°."],
          ["The tip angles of a five-pointed star add up to 180°.", "{t} + 4y = 180 ⇒ 4y = {=180-t}.", "y = {x}°."],
          ["Die Spitzenwinkel eines fünfzackigen Sterns ergeben 180°.", "{t} + 4y = 180 ⇒ 4y = {=180-t}.", "y = {x}°."]), { unit: "°" }),
      K({ j: { min: 1, max: 6 }, r1: "pick(j, 1, 1, 2, 1, 1, 1)", r2: "pick(j, 1, 2, 3, 2, 1, 1)", r3: "pick(j, 2, 2, 3, 3, 1, 1)", r4: "pick(j, 2, 3, 4, 4, 1, 2)", r5: "pick(j, 3, 4, 6, 5, 2, 4)", u: "180 / (r1 + r2 + r3 + r4 + r5)", x: "r5 * u", d1: "r1 * u", d2: "r4 * u", d3: "u", d4: "x + u" }, ["d2 != x", "d1 != d3"],
        T("Şekildeki beş köşeli yıldızın uç açıları sırasıyla {r1}, {r2}, {r3}, {r4} ve {r5} sayılarıyla orantılıdır. En büyük uç açısı kaç derecedir?",
          "The star's tip angles are proportional to {r1}, {r2}, {r3}, {r4} and {r5}. What is the largest tip angle in degrees?",
          "Die Spitzenwinkel des Sterns verhalten sich wie {r1}, {r2}, {r3}, {r4} und {r5}. Wie groß ist der größte Spitzenwinkel?"),
        S(["Uç açılarının toplamı 180°; açılar {r1}k, {r2}k, {r3}k, {r4}k, {r5}k.", "{=r1+r2+r3+r4+r5}k = 180 ⇒ k = {u}.", "En büyük açı {r5} · {u} = {x}°."],
          ["The tip angles add up to 180°; they are {r1}k, {r2}k, {r3}k, {r4}k, {r5}k.", "{=r1+r2+r3+r4+r5}k = 180 ⇒ k = {u}.", "Largest angle {r5} · {u} = {x}°."],
          ["Die Spitzenwinkel ergeben 180°; sie sind {r1}k, {r2}k, {r3}k, {r4}k, {r5}k.", "{=r1+r2+r3+r4+r5}k = 180 ⇒ k = {u}.", "Größter Winkel {r5} · {u} = {x}°."]), { unit: "°" }),
      K({ d: { min: 1, max: 9 }, x: "36 + 2 * d", d1: "36 - 2 * d", d2: "36", d3: "36 + 4 * d", d4: "x + 2" }, ["d3 != d4"],
        T("Şekildeki beş köşeli yıldızın uçlarındaki açılar x, x + {d}, x + {=2*d}, x + {=3*d} ve x + {=4*d} derecedir. En büyük uç açısı kaç derecedir?",
          "The star's tip angles are x, x + {d}, x + {=2*d}, x + {=3*d} and x + {=4*d} degrees. What is the largest tip angle?",
          "Die Spitzenwinkel des Sterns sind x, x + {d}, x + {=2*d}, x + {=3*d} und x + {=4*d} Grad. Wie groß ist der größte?"),
        S(["Uç açılarının toplamı 180°: 5x + {=10*d} = 180.", "x = {=36-2*d}.", "En büyük açı x + {=4*d} = {x}°."],
          ["The tip angles add up to 180°: 5x + {=10*d} = 180.", "x = {=36-2*d}.", "Largest angle x + {=4*d} = {x}°."],
          ["Die Spitzenwinkel ergeben 180°: 5x + {=10*d} = 180.", "x = {=36-2*d}.", "Größter Winkel x + {=4*d} = {x}°."]), { unit: "°" }),
      K({ a: { min: 20, max: 70 }, b: { min: 15, max: 50 }, x: { min: 15, max: 50 }, x0: "a + b + x", d1: "x0 - a", d2: "x0 - b", d3: "180 - x0", d4: "x + 10" }, ["x0 < 180", "d3 > 0", "d3 != x"],
        T("Ok ucu biçimindeki ABCD içbükey dörtgeninde m(BAC) = {a}°, m(ABD) = {b}° ve içe giren D köşesinde m(BDC) = {x0}°'dir (şekil). m(ACD) kaç derecedir?",
          "In the arrow-shaped concave quadrilateral ABCD, angle BAC = {a}°, angle ABD = {b}° and, at the inward vertex D, angle BDC = {x0}° (figure). What is angle ACD?",
          "Im pfeilförmigen konkaven Viereck ABCD ist ∠BAC = {a}°, ∠ABD = {b}° und an der einspringenden Ecke D ∠BDC = {x0}° (Abbildung). Wie groß ist ∠ACD?"),
        S(["Ok ucunda içe giren açı, öbür üç açının toplamıdır.", "{x0} = {a} + {b} + m(ACD).", "m(ACD) = {x}°."],
          ["In an arrowhead the inward angle equals the sum of the other three.", "{x0} = {a} + {b} + ∠ACD.", "∠ACD = {x}°."],
          ["Bei einer Pfeilspitze ist der einspringende Winkel die Summe der drei anderen.", "{x0} = {a} + {b} + ∠ACD.", "∠ACD = {x}°."]), { unit: "°" }),
    ],
  });

  // ---------- 3) Başa baş noktası ----------
  add({
    id: "mat-9-basa-bas", topic: "mat-problemler", level: 2,
    ...K({ c: { min: 2, max: 20 }, p: { min: 5, max: 40 }, x: { min: 5, max: 60 }, F: "x * (p - c)", d1: "F / p", d2: "x + 10", d3: "F / c", d4: "x - 5" }, ["p > c", "d1 % 1 == 0", "d3 % 1 == 0", "d1 != x", "d3 != x", "d4 > 0"],
      T("Bir kafe yeni bir içecek için {F} TL sabit gider (makine) yapıyor; her bardağın malzemesi {c} TL, satış fiyatı {p} TL'dir. Gider G(x) = {F} + {c}x, gelir H(x) = {p}x doğrularıyla gösterilmiştir (şekil). Kafe kaç bardak sattığında gelir gidere eşit olur?",
        "A café pays {F} TL fixed cost (a machine) for a new drink; each cup costs {c} TL to make and sells for {p} TL. Cost C(x) = {F} + {c}x and revenue R(x) = {p}x are shown (figure). After how many cups is revenue equal to cost?",
        "Ein Café zahlt {F} TL Fixkosten (Maschine) für ein neues Getränk; jeder Becher kostet {c} TL und wird für {p} TL verkauft. Kosten K(x) = {F} + {c}x und Erlös E(x) = {p}x sind dargestellt (Abbildung). Ab wie vielen Bechern sind Erlös und Kosten gleich?"),
      S(["Başa baş noktası: {p}x = {F} + {c}x.", "{=p-c}x = {F}.", "x = {x} bardak."],
        ["Break-even point: {p}x = {F} + {c}x.", "{=p-c}x = {F}.", "x = {x} cups."],
        ["Gewinnschwelle: {p}x = {F} + {c}x.", "{=p-c}x = {F}.", "x = {x} Becher."])),
    // Kurgular: başa baş adedi, belli adette kâr, tablodan başa baş noktası, hedef kâr için adet, başa başta gelir
    scenarios: [
      {},
      K({ c: { min: 2, max: 20 }, p: { min: 5, max: 40 }, F: { min: 50, max: 500 }, n: { min: 20, max: 100 }, x: "(p - c) * n - F", d1: "p * n - F", d2: "(p - c) * n", d3: "x + F / 10", d4: "p * n" }, ["p > c", "x > 0", "F % 10 == 0", "n % 5 == 0"],
        T("Bir öğrenci kulübü tişört basıyor: sabit gider {F} TL, tişört başına gider {c} TL, satış fiyatı {p} TL'dir. Kâr K(x) = ({p} − {c})x − {F} ile hesaplanıyor (şekil). {n} tişört satılırsa kâr kaç TL olur?",
          "A student club prints T-shirts: fixed cost {F} TL, cost per shirt {c} TL, price {p} TL. Profit P(x) = ({p} − {c})x − {F} (figure). What is the profit if {n} shirts are sold, in TL?",
          "Ein Schülerclub druckt T-Shirts: Fixkosten {F} TL, Kosten pro Shirt {c} TL, Preis {p} TL. Gewinn G(x) = ({p} − {c})x − {F} (Abbildung). Wie hoch ist der Gewinn bei {n} verkauften Shirts in TL?"),
        S(["Tişört başına katkı {p} − {c} = {=p-c} TL.", "{n} tişörtte {=(p-c)*n} TL katkı.", "Kâr {=(p-c)*n} − {F} = {x} TL."],
          ["Contribution per shirt {p} − {c} = {=p-c} TL.", "{n} shirts give {=(p-c)*n} TL.", "Profit {=(p-c)*n} − {F} = {x} TL."],
          ["Beitrag pro Shirt {p} − {c} = {=p-c} TL.", "{n} Shirts bringen {=(p-c)*n} TL.", "Gewinn {=(p-c)*n} − {F} = {x} TL."]), { unit: "TL" }),
      K({ c: { min: 2, max: 15 }, p: { min: 5, max: 30 }, x: { min: 11, max: 60 }, F: "x * (p - c)", d1: "x + 10", d2: "20", d3: "F / c", d4: "x - 1" }, ["p > c", "d3 % 1 == 0", "d3 != x", "x != 20"],
        T("Bir atölyenin ürettiği kalemliklerin adetine göre gider ve geliri şekildeki tabloda verilmiştir; ikisi de adetle doğrusal değişir. Gelir kaçıncı kalemlikte gidere eşit olur?",
          "The table gives a workshop's cost and revenue by number of pen holders made; both change linearly. At how many pen holders are revenue and cost equal?",
          "Die Tabelle zeigt Kosten und Erlös einer Werkstatt nach Anzahl der Stiftehalter; beide ändern sich linear. Bei wie vielen Stück sind Erlös und Kosten gleich?"),
        S(["Tablodan: sabit gider {F} TL, adet başına gider {c} TL, adet başına gelir {p} TL.", "{p}x = {F} + {c}x ⇒ {=p-c}x = {F}.", "x = {x}."],
          ["From the table: fixed cost {F} TL, cost per item {c} TL, revenue per item {p} TL.", "{p}x = {F} + {c}x ⇒ {=p-c}x = {F}.", "x = {x}."],
          ["Aus der Tabelle: Fixkosten {F} TL, Stückkosten {c} TL, Erlös pro Stück {p} TL.", "{p}x = {F} + {c}x ⇒ {=p-c}x = {F}.", "x = {x}."])),
      K({ c: { min: 2, max: 15 }, p: { min: 5, max: 30 }, F10: { min: 5, max: 50 }, F: "10 * F10", kar: { min: 50, max: 500 }, x: "(F + kar) / (p - c)", d1: "F / (p - c)", d2: "kar / (p - c)", d3: "x + 5", d4: "(F + kar) / p" }, ["p > c", "(F + kar) % (p - c) == 0", "kar % 10 == 0", "d1 % 1 == 0", "d2 % 1 == 0", "d4 % 1 == 0", "d4 != x"],
        T("Bir fırın yeni bir pasta için {F} TL sabit gider ayırıyor; pastanın tanesi {c} TL'ye mal oluyor ve {p} TL'ye satılıyor. Fırının {kar} TL kâr etmesi için kaç pasta satması gerekir?",
          "A bakery sets aside {F} TL fixed cost for a new cake; each cake costs {c} TL and sells for {p} TL. How many cakes must it sell to make {kar} TL profit?",
          "Eine Bäckerei plant {F} TL Fixkosten für einen neuen Kuchen; jeder kostet {c} TL und wird für {p} TL verkauft. Wie viele Kuchen muss sie verkaufen, um {kar} TL Gewinn zu machen?"),
        S(["Kâr = ({p} − {c})x − {F}.", "{=p-c}x − {F} = {kar} ⇒ {=p-c}x = {=F+kar}.", "x = {x} pasta."],
          ["Profit = ({p} − {c})x − {F}.", "{=p-c}x − {F} = {kar} ⇒ {=p-c}x = {=F+kar}.", "x = {x} cakes."],
          ["Gewinn = ({p} − {c})x − {F}.", "{=p-c}x − {F} = {kar} ⇒ {=p-c}x = {=F+kar}.", "x = {x} Kuchen."])),
      K({ c: { min: 2, max: 20 }, p: { min: 5, max: 40 }, n: { min: 5, max: 60 }, F: "n * (p - c)", x: "p * n", d1: "F", d2: "c * n", d3: "x + p", d4: "n" }, ["p > c", "d1 != x", "d2 != d4"],
        T("Gider G(x) = {F} + {c}x ve gelir H(x) = {p}x doğrularının kesiştiği nokta şekilde işaretlenmiştir. Bu başa baş noktasında gelir kaç TL'dir?",
          "The intersection of cost C(x) = {F} + {c}x and revenue R(x) = {p}x is marked in the figure. What is the revenue at this break-even point, in TL?",
          "Der Schnittpunkt von K(x) = {F} + {c}x und E(x) = {p}x ist markiert. Wie hoch ist der Erlös in dieser Gewinnschwelle in TL?"),
        S(["{p}x = {F} + {c}x ⇒ x = {n}.", "Gelir H({n}) = {p} · {n}.", "{x} TL."],
          ["{p}x = {F} + {c}x ⇒ x = {n}.", "Revenue R({n}) = {p} · {n}.", "{x} TL."],
          ["{p}x = {F} + {c}x ⇒ x = {n}.", "Erlös E({n}) = {p} · {n}.", "{x} TL."]), { unit: "TL" }),
    ],
  });
})();
