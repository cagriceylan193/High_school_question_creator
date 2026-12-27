// MATEMATİK · 10. sınıf (Maarif MAT.10.7 koşullu olasılık ve Bayes; MAT.10.4 tek ve çift fonksiyon; MAT.10.3 aralarında
// asal sayılar): iki kaynaktan gelen ürünlerde ağaçla Bayes hesabı, grafiğin yarısından tek ya da çift fonksiyonu
// tamamlama, aralarında asal sayıları sayma ve dikdörtgen kafeste köşegenin geçtiği kareler (şekilli). Kalıplar 10.
// sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-bayes-tekcift-asal.js olasılıkları 1000 kişilik bir topluluğu
// sayarak, fonksiyon değerlerini simetri tanımından, aralarında asal sayıları EBOB'u tek tek hesaplayarak ve köşegenin
// kestiği kareleri kafesi tarayarak bulur.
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

  const agac = (f, ust, alt, o) => {
    const s = f.svg(310, 210), K = [30, 105], A = [130, 55], B = [130, 155];
    s.add(f.line(K[0], K[1], A[0], A[1], "ln"), f.line(K[0], K[1], B[0], B[1], "ln"), f.dot(K[0], K[1], 3));
    s.add(f.text(70, 62, ust[0], { size: 11, halo: true }), f.text(70, 146, ust[1], { size: 11, halo: true }));
    [[A, alt[0], alt[1], o.ad[0], -10], [B, alt[2], alt[3], o.ad[1], 20]].forEach(([P, a, b, ad, dy]) => {
      s.add(f.dot(P[0], P[1], 3), f.text(P[0], P[1] + dy, ad, { size: 12, cls: "b", halo: true }));
      s.add(f.line(P[0], P[1], 238, P[1] - 22, "thin"), f.line(P[0], P[1], 238, P[1] + 22, "thin"));
      s.add(f.text(194, P[1] - 22, a, { size: 11, halo: true }), f.text(194, P[1] + 26, b, { size: 11, halo: true }));
      s.add(f.text(246, P[1] - 20, o.son[0], { size: 11, a: "start" }), f.text(246, P[1] + 27, o.son[1], { size: 11, a: "start" }));
    });
    return s;
  };
  const kafes = (f, a, b, o) => {
    const s = f.svg(310, 200), c = Math.min(250 / a, 130 / b), x0 = 155 - (a * c) / 2, y0 = 92 + (b * c) / 2;
    for (let i = 0; i <= a; i++) s.add(f.line(x0 + i * c, y0, x0 + i * c, y0 - b * c, "thin"));
    for (let j = 0; j <= b; j++) s.add(f.line(x0, y0 - j * c, x0 + a * c, y0 - j * c, "thin"));
    s.add(f.line(x0, y0, x0 + a * c, y0 - b * c, "ln"));
    s.add(f.text(155, y0 + 16, String(a), { size: 12, cls: "b" }), f.text(x0 - 8, 96, String(b), { size: 12, cls: "b", a: "end" }));
    if (o && o.not) s.add(f.text(155, 195, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-10-bayes-agac": [
      (v, f) => agac(f, ["%" + v.p, "%" + (100 - v.p)], ["%" + v.a, "%" + (100 - v.a), "%" + v.b, "%" + (100 - v.b)], { ad: ["A", "B"], son: [L(f, "kusurlu", "faulty", "defekt"), L(f, "sağlam", "sound", "fehlerfrei")] }),
      (v, f) => agac(f, ["%" + v.p, "%" + (100 - v.p)], ["%" + v.a, "%" + (100 - v.a), "%" + v.b, "%" + (100 - v.b)], { ad: ["1", "2"], son: [L(f, "geç", "late", "spät"), L(f, "zamanında", "on time", "pünktlich")] }),
      (v, f) => agac(f, [String(v.h), String(1000 - v.h)], ["%" + v.r1, "%" + (100 - v.r1), "%" + v.r2, "%" + (100 - v.r2)], { ad: [L(f, "hasta", "ill", "krank"), L(f, "sağlıklı", "healthy", "gesund")], son: ["+", "−"] }),
      (v, f) => agac(f, ["%" + v.p, "%" + (100 - v.p)], ["%" + v.a, "%" + (100 - v.a), "%" + v.b, "%" + (100 - v.b)], { ad: [L(f, "yağmur", "rain", "Regen"), L(f, "kuru", "dry", "trocken")], son: [L(f, "trafik", "traffic", "Stau"), L(f, "akıcı", "clear", "frei")] }),
      (v, f) => agac(f, [String(v.h), String(1000 - v.h)], ["%" + v.r1, "%" + (100 - v.r1), "%" + v.r2, "%" + (100 - v.r2)], { ad: [L(f, "hasta", "ill", "krank"), L(f, "sağlıklı", "healthy", "gesund")], son: [L(f, "pozitif", "positive", "positiv"), L(f, "negatif", "negative", "negativ")] }),
    ],
    "mat-10-tek-cift-fonk": [
      (v, f) => grafik(f, [[(x) => (v.v * x) / v.a, 0, v.a + 1]], { x: [-v.a - 2, v.a + 2], y: [Math.min(-0.5, -1), v.v + 2], nokta: [[v.a, v.v, "(" + v.a + ", " + v.v + ")"]], not: L(f, "f çift; x ≥ 0 kısmı", "f even; part x ≥ 0", "f gerade; Teil x ≥ 0") }),
      (v, f) => grafik(f, [[(x) => (v.v * x * x) / (v.a * v.a), 0, v.a + 1]], { x: [-v.a - 2, v.a + 2], y: [-v.v - 2, v.v + 2], nokta: [[v.a, v.v, "(" + v.a + ", " + v.v + ")"]], not: L(f, "orijine göre simetrik; sağ yarı", "symmetric about origin; right half", "punktsymmetrisch; rechte Hälfte") }),
      (v, f) => kutu(f, ["f(x) = x² + (m − " + v.k + ")x + " + v.c, L(f, "f çift fonksiyon", "f is even", "f ist gerade")], {}),
      (v, f) => grafik(f, [[(x) => (v.v * x) / 2, 0, 3]], { x: [-3, 3], y: [-v.v - 2, v.v + 2], nokta: [[2, v.v, "(2, " + v.v + ")"]], not: L(f, "g tek; h(x) = g(x) + " + v.c, "g odd; h(x) = g(x) + " + v.c, "g ungerade; h(x) = g(x) + " + v.c) }),
      (v, f) => grafik(f, [[(x) => Math.abs(x - v.a), 0, v.a + v.e]], { x: [-v.a - v.e, v.a + v.e], y: [Math.min(-0.5, -1), v.a + 1], nokta: [[v.a, 0, String(v.a)], [0, v.a, String(v.a)]], not: L(f, "f çift; x ≥ 0 için f(x) = |x − " + v.a + "|", "f even; f(x) = |x − " + v.a + "| for x ≥ 0", "f gerade; f(x) = |x − " + v.a + "| für x ≥ 0") }),
    ],
    "mat-10-aralarinda-asal": [
      (v, f) => kutu(f, ["1, 2, 3, …, " + v.N, L(f, v.n + " ile aralarında asal olanlar ?", "coprime to " + v.n + " ?", "teilerfremd zu " + v.n + " ?")], {}),
      (v, f) => kutu(f, ["a + b = " + v.S, L(f, "EBOB(a, b) = 1,  a < b", "gcd(a, b) = 1,  a < b", "ggT(a, b) = 1,  a < b")], {}),
      (v, f) => kutu(f, [L(f, "dişli: " + v.n + " ve " + (v.n + 1) + " diş", "gears: " + v.n + " and " + (v.n + 1) + " teeth", "Zahnräder: " + v.n + " und " + (v.n + 1) + " Zähne")], {}),
      (v, f) => kafes(f, v.a, v.b, { not: L(f, "köşegen kaç kareden geçer?", "squares crossed by the diagonal?", "vom Diagonal durchquerte Quadrate?") }),
      (v, f) => kafes(f, v.a, v.b, { not: L(f, "köşegen üzerindeki iç kafes noktaları?", "inner grid points on the diagonal?", "innere Gitterpunkte auf der Diagonale?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Ağaçla Bayes hesabı ----------
  add({
    id: "mat-10-bayes-agac", topic: "mat-olasilik", level: 3,
    ...K({ i: { min: 1, max: 9 }, a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, p: "10 * i", x: "100 * p * a / (p * a + (100 - p) * b)", d1: "p", d2: "100 - x", d3: "x + 5", d4: "a * p / 10" }, ["a != b", "(100 * p * a) % (p * a + (100 - p) * b) == 0"],
      T("Bir fabrikada ürünlerin %{p} kadarı A makinesinde, kalanı B makinesinde üretiliyor. A makinesinin ürünlerinin %{a} kadarı, B makinesininkilerin ise %{b} kadarı kusurludur (şekil). Rastgele seçilen bir ürünün kusurlu olduğu biliniyor. Bu ürünün A makinesinde üretilmiş olma olasılığı yüzde kaçtır?",
        "In a factory {p}% of items are made on machine A and the rest on machine B. {a}% of A's items and {b}% of B's items are faulty (figure). A randomly chosen item is known to be faulty. What percent is the chance it was made on machine A?",
        "In einer Fabrik werden {p} % der Teile auf Maschine A gefertigt, der Rest auf Maschine B. {a} % der Teile von A und {b} % der Teile von B sind defekt (Abbildung). Ein zufällig gewähltes Teil ist bekanntlich defekt. Mit wie viel Prozent stammt es von Maschine A?"),
      S(["A'dan gelip kusurlu: {p}/100 · {a}/100; B'den gelip kusurlu: {=100-p}/100 · {b}/100.", "Kusurlu olma olasılığı bu iki dalın toplamıdır: ({=p*a} + {=(100-p)*b}) / 10000.", "P(A | kusurlu) = {=p*a} / {=p*a+(100-p)*b} = %{x}."],
        ["From A and faulty: {p}/100 · {a}/100; from B and faulty: {=100-p}/100 · {b}/100.", "Faulty overall is the sum of the two branches: ({=p*a} + {=(100-p)*b}) / 10000.", "P(A | faulty) = {=p*a} / {=p*a+(100-p)*b} = {x}%."],
        ["Von A und defekt: {p}/100 · {a}/100; von B und defekt: {=100-p}/100 · {b}/100.", "Defekt insgesamt ist die Summe beider Zweige: ({=p*a} + {=(100-p)*b}) / 10000.", "P(A | defekt) = {=p*a} / {=p*a+(100-p)*b} = {x} %."]), { unit: "%" }),
    // Kurgular: kusurlu üründen makineye geri gitme, iki hattan gelen seferlerde geç kalan sefer sayısı, testte pozitif çıkan kişi sayısı, trafik olmadığına göre yağmur olasılığı, pozitif sonuca göre gerçekten hasta olma
    scenarios: [
      {},
      K({ i: { min: 1, max: 9 }, a: { min: 1, max: 30 }, b: { min: 1, max: 30 }, p: "10 * i", x: "(p * a + (100 - p) * b) / 10", d1: "p * a / 10", d2: "(100 - p) * b / 10", d3: "x + 10", d4: "10 * (a + b)" }, ["a != b"],
        T("Bir durağa uğrayan seferlerin %{p} kadarı 1. hattan, kalanı 2. hattan geliyor. 1. hat seferlerinin %{a} kadarı, 2. hat seferlerinin %{b} kadarı geç kalıyor (şekil). Bu durağa gelen 1000 seferden kaçının geç kalması beklenir?",
          "Of the buses at a stop, {p}% come from line 1 and the rest from line 2. {a}% of line-1 buses and {b}% of line-2 buses are late (figure). Of 1000 buses at this stop, how many are expected to be late?",
          "Von den Bussen an einer Haltestelle kommen {p} % von Linie 1, der Rest von Linie 2. {a} % der Busse von Linie 1 und {b} % von Linie 2 sind verspätet (Abbildung). Wie viele von 1000 Bussen sind voraussichtlich verspätet?"),
        S(["1. hattan {=10*p} sefer; bunların {d1} tanesi geç kalır.", "2. hattan {=1000-10*p} sefer; bunların {d2} tanesi geç kalır.", "{d1} + {d2} = {x}."],
          ["{=10*p} buses from line 1; {d1} of them are late.", "{=1000-10*p} buses from line 2; {d2} of them are late.", "{d1} + {d2} = {x}."],
          ["{=10*p} Busse von Linie 1; {d1} davon verspätet.", "{=1000-10*p} Busse von Linie 2; {d2} davon verspätet.", "{d1} + {d2} = {x}."])),
      K({ i: { min: 1, max: 30 }, u: { min: 6, max: 10 }, r2: { min: 1, max: 20 }, h: "10 * i", r1: "10 * u", x: "h * r1 / 100 + (1000 - h) * r2 / 100", d1: "h * r1 / 100", d2: "(1000 - h) * r2 / 100", d3: "h", d4: "x + 10" }, ["((1000 - h) * r2) % 100 == 0", "r1 < 100"],
        T("1000 kişilik bir toplulukta {h} kişi belirli bir hastalığı taşıyor. Bir tarama testi hastaların %{r1} kadarında, sağlıklı kişilerin ise %{r2} kadarında pozitif sonuç veriyor (şekil). Topluluğun tamamı test edilirse kaç kişinin sonucu pozitif çıkar?",
          "In a community of 1000 people, {h} carry a certain disease. A screening test is positive for {r1}% of those ill and for {r2}% of the healthy (figure). If everyone is tested, how many results are positive?",
          "In einer Gemeinschaft von 1000 Personen tragen {h} eine bestimmte Krankheit. Ein Suchtest ist bei {r1} % der Kranken und bei {r2} % der Gesunden positiv (Abbildung). Wie viele Ergebnisse sind positiv, wenn alle getestet werden?"),
        S(["Hasta ve pozitif: {h} · {r1}/100 = {d1}.", "Sağlıklı ama pozitif: {=1000-h} · {r2}/100 = {d2}.", "Toplam pozitif {d1} + {d2} = {x}."],
          ["Ill and positive: {h} · {r1}/100 = {d1}.", "Healthy but positive: {=1000-h} · {r2}/100 = {d2}.", "Total positive {d1} + {d2} = {x}."],
          ["Krank und positiv: {h} · {r1}/100 = {d1}.", "Gesund, aber positiv: {=1000-h} · {r2}/100 = {d2}.", "Positiv insgesamt {d1} + {d2} = {x}."])),
      K({ i: { min: 1, max: 9 }, ja: { min: 1, max: 9 }, jb: { min: 1, max: 9 }, p: "10 * i", a: "10 * ja", b: "10 * jb", x: "100 * p * (100 - a) / (p * (100 - a) + (100 - p) * (100 - b))", d1: "p", d2: "100 - x", d3: "100 - a", d4: "x + 10" }, ["a != b", "(100 * p * (100 - a)) % (p * (100 - a) + (100 - p) * (100 - b)) == 0", "x < 100"],
        T("Bir şehirde günlerin %{p} kadarı yağmurlu geçiyor. Yağmurlu günlerin %{a} kadarında, kuru günlerin %{b} kadarında ana yolda trafik sıkışıyor (şekil). Bir gün ana yolda trafik sıkışmadığı biliniyor. O günün yağmurlu olma olasılığı yüzde kaçtır?",
          "In a city {p}% of days are rainy. The main road is jammed on {a}% of rainy days and {b}% of dry days (figure). On a certain day the road was not jammed. What percent is the chance that day was rainy?",
          "In einer Stadt sind {p} % der Tage regnerisch. An {a} % der Regentage und {b} % der trockenen Tage staut sich die Hauptstraße (Abbildung). An einem Tag gab es keinen Stau. Mit wie viel Prozent war es ein Regentag?"),
        S(["Yağmurlu ve akıcı: {p}/100 · {=100-a}/100; kuru ve akıcı: {=100-p}/100 · {=100-b}/100.", "Akıcı olma olasılığı iki dalın toplamı: ({=p*(100-a)} + {=(100-p)*(100-b)}) / 10000.", "P(yağmur | akıcı) = {=p*(100-a)} / {=p*(100-a)+(100-p)*(100-b)} = %{x}."],
          ["Rainy and clear: {p}/100 · {=100-a}/100; dry and clear: {=100-p}/100 · {=100-b}/100.", "Clear overall is the sum: ({=p*(100-a)} + {=(100-p)*(100-b)}) / 10000.", "P(rain | clear) = {=p*(100-a)} / {=p*(100-a)+(100-p)*(100-b)} = {x}%."],
          ["Regen und frei: {p}/100 · {=100-a}/100; trocken und frei: {=100-p}/100 · {=100-b}/100.", "Frei insgesamt ist die Summe: ({=p*(100-a)} + {=(100-p)*(100-b)}) / 10000.", "P(Regen | frei) = {=p*(100-a)} / {=p*(100-a)+(100-p)*(100-b)} = {x} %."]), { unit: "%" }),
      K({ i: { min: 1, max: 30 }, u: { min: 10, max: 19 }, r2: { min: 1, max: 20 }, h: "10 * i", r1: "5 * u", x: "100 * h * r1 / (h * r1 + (1000 - h) * r2)", d1: "r1", d2: "100 - x", d3: "h / 10", d4: "x + 5" }, ["(100 * h * r1) % (h * r1 + (1000 - h) * r2) == 0", "(h * r1) % 100 == 0", "((1000 - h) * r2) % 100 == 0", "x < 100"],
        T("1000 kişilik bir grupta {h} kişi hastadır. Bir test hastaların %{r1} kadarında, sağlıklıların %{r2} kadarında pozitif sonuç veriyor (şekil). Testi pozitif çıkan bir kişinin gerçekten hasta olma olasılığı yüzde kaçtır?",
          "In a group of 1000 people, {h} are ill. A test is positive for {r1}% of the ill and {r2}% of the healthy (figure). What percent is the chance that a person who tests positive is really ill?",
          "In einer Gruppe von 1000 Personen sind {h} krank. Ein Test ist bei {r1} % der Kranken und {r2} % der Gesunden positiv (Abbildung). Mit wie viel Prozent ist eine positiv getestete Person wirklich krank?"),
        S(["Hasta ve pozitif: {h} · {r1}/100 = {=h*r1/100} kişi.", "Sağlıklı ama pozitif: {=1000-h} · {r2}/100 = {=(1000-h)*r2/100} kişi.", "{=h*r1/100} / {=h*r1/100+(1000-h)*r2/100} = %{x}."],
          ["Ill and positive: {h} · {r1}/100 = {=h*r1/100} people.", "Healthy but positive: {=1000-h} · {r2}/100 = {=(1000-h)*r2/100} people.", "{=h*r1/100} / {=h*r1/100+(1000-h)*r2/100} = {x}%."],
          ["Krank und positiv: {h} · {r1}/100 = {=h*r1/100} Personen.", "Gesund, aber positiv: {=1000-h} · {r2}/100 = {=(1000-h)*r2/100} Personen.", "{=h*r1/100} / {=h*r1/100+(1000-h)*r2/100} = {x} %."]), { unit: "%" }),
    ],
  });

  // ---------- 2) Tek ve çift fonksiyon ----------
  add({
    id: "mat-10-tek-cift-fonk", topic: "mat-fonksiyon", level: 2,
    ...K({ a: { min: 1, max: 6 }, v: { min: 1, max: 8 }, x: "2 * v", d1: "v", d2: "a + v", d3: "3 * v", d4: "2 * a" }, [],
      T("f bir çift fonksiyondur; grafiğinin x ≥ 0 olan kısmı şekilde verilmiştir ve grafik ({a}, {v}) noktasından geçer. f(−{a}) + f({a}) toplamı kaçtır?",
        "f is an even function; the part of its graph with x ≥ 0 is shown and passes through ({a}, {v}). What is f(−{a}) + f({a})?",
        "f ist eine gerade Funktion; der Teil des Graphen mit x ≥ 0 ist dargestellt und geht durch ({a}, {v}). Wie groß ist f(−{a}) + f({a})?"),
      S(["Çift fonksiyonda f(−x) = f(x); grafik y eksenine göre simetriktir.", "f({a}) = {v} olduğundan f(−{a}) = {v}.", "{v} + {v} = {x}."],
        ["For an even function f(−x) = f(x); the graph is symmetric about the y-axis.", "Since f({a}) = {v}, f(−{a}) = {v}.", "{v} + {v} = {x}."],
        ["Bei einer geraden Funktion gilt f(−x) = f(x); der Graph ist symmetrisch zur y-Achse.", "Aus f({a}) = {v} folgt f(−{a}) = {v}.", "{v} + {v} = {x}."])),
    // Kurgular: çift fonksiyonda simetrik iki değerin toplamı, tek fonksiyonda farkı, çift olma koşulundan katsayı, tek fonksiyona sabit eklenince simetrik değerlerin toplamı, yarısı mutlak değer olan çift fonksiyonun negatif noktadaki değeri
    scenarios: [
      {},
      K({ a: { min: 1, max: 6 }, v: { min: 1, max: 8 }, x: "2 * v", d1: "v", d2: "a + v", d3: "3 * v", d4: "2 * a" }, [],
        T("Grafiği başlangıç noktasına göre simetrik olan bir fonksiyonun sağ yarısı çizilmiştir; bu yarıda x = {a} için değer {v} okunuyor (şekil). Fonksiyonun x = {a} ve x = −{a} noktalarındaki değerlerinin farkı, yani f({a}) − f(−{a}) kaçtır?",
          "The right half of a function whose graph is symmetric about the origin is drawn; at x = {a} it reads {v} (figure). What is the difference of its values at x = {a} and x = −{a}, i.e. f({a}) − f(−{a})?",
          "Die rechte Hälfte einer Funktion, deren Graph punktsymmetrisch zum Ursprung ist, ist gezeichnet; bei x = {a} liest man {v} ab (Abbildung). Wie groß ist der Unterschied ihrer Werte bei x = {a} und x = −{a}, also f({a}) − f(−{a})?"),
        S(["Başlangıç noktasına göre simetri tek fonksiyon demektir: f(−x) = −f(x).", "f(−{a}) = −{v}.", "{v} − (−{v}) = {x}."],
          ["Symmetry about the origin means an odd function: f(−x) = −f(x).", "f(−{a}) = −{v}.", "{v} − (−{v}) = {x}."],
          ["Punktsymmetrie zum Ursprung heißt ungerade Funktion: f(−x) = −f(x).", "f(−{a}) = −{v}.", "{v} − (−{v}) = {x}."])),
      K({ k: { min: 1, max: 12 }, c: { min: 1, max: 15 }, x: "k", d1: "2 * k", d2: "c", d3: "k + c", d4: "k + 1" }, [],
        T("f(x) = x² + (m − {k})x + {c} fonksiyonu çift fonksiyondur (şekil). m kaçtır?",
          "The function f(x) = x² + (m − {k})x + {c} is even (figure). What is m?",
          "Die Funktion f(x) = x² + (m − {k})x + {c} ist gerade (Abbildung). Wie groß ist m?"),
        S(["f(−x) = x² − (m − {k})x + {c}.", "f(−x) = f(x) için x'li terimin katsayısı 0 olmalı: m − {k} = 0.", "m = {x}."],
          ["f(−x) = x² − (m − {k})x + {c}.", "For f(−x) = f(x) the x term must vanish: m − {k} = 0.", "m = {x}."],
          ["f(−x) = x² − (m − {k})x + {c}.", "Für f(−x) = f(x) muss der x-Term verschwinden: m − {k} = 0.", "m = {x}."])),
      K({ v: { min: 1, max: 8 }, c: { min: 1, max: 9 }, x: "2 * c", d1: "2 * v", d2: "2 * v + 2 * c", d3: "c", d4: "v + c" }, [],
        T("g bir tek fonksiyondur ve grafiği (2, {v}) noktasından geçer (şekil). h(x) = g(x) + {c} olduğuna göre h(2) + h(−2) kaçtır?",
          "g is an odd function whose graph passes through (2, {v}) (figure). If h(x) = g(x) + {c}, what is h(2) + h(−2)?",
          "g ist eine ungerade Funktion, deren Graph durch (2, {v}) geht (Abbildung). Mit h(x) = g(x) + {c}: Wie groß ist h(2) + h(−2)?"),
        S(["h(2) = {v} + {c}.", "g tek olduğundan g(−2) = −{v}; h(−2) = −{v} + {c}.", "Toplam ({v} + {c}) + (−{v} + {c}) = {x}."],
          ["h(2) = {v} + {c}.", "g is odd, so g(−2) = −{v}; h(−2) = −{v} + {c}.", "Sum ({v} + {c}) + (−{v} + {c}) = {x}."],
          ["h(2) = {v} + {c}.", "g ist ungerade, also g(−2) = −{v}; h(−2) = −{v} + {c}.", "Summe ({v} + {c}) + (−{v} + {c}) = {x}."])),
      K({ a: { min: 2, max: 7 }, e: { min: 1, max: 6 }, t: { min: 1, max: 12 }, x: "abs(t - a)", d1: "t + a", d2: "t", d3: "a", d4: "x + 1" }, ["t != a", "t <= a + e"],
        T("f çift bir fonksiyondur ve x ≥ 0 için f(x) = |x − {a}| biçimindedir (şekil). f(−{t}) kaçtır?",
          "f is an even function with f(x) = |x − {a}| for x ≥ 0 (figure). What is f(−{t})?",
          "f ist eine gerade Funktion mit f(x) = |x − {a}| für x ≥ 0 (Abbildung). Wie groß ist f(−{t})?"),
        S(["Çift fonksiyonda f(−{t}) = f({t}).", "f({t}) = |{t} − {a}|.", "f(−{t}) = {x}."],
          ["For an even function f(−{t}) = f({t}).", "f({t}) = |{t} − {a}|.", "f(−{t}) = {x}."],
          ["Bei einer geraden Funktion gilt f(−{t}) = f({t}).", "f({t}) = |{t} − {a}|.", "f(−{t}) = {x}."])),
    ],
  });

  // ---------- 3) Aralarında asal sayılar ----------
  add({
    id: "mat-10-aralarinda-asal", topic: "mat-sayilar", level: 3,
    ...K({ j: { min: 1, max: 8 }, m: { min: 1, max: 6 }, n: "pick(j, 6, 10, 12, 14, 15, 18, 20, 21)", fi: "pick(j, 2, 4, 4, 6, 8, 6, 8, 12)", N: "m * n", x: "m * fi", d1: "N - x", d2: "x + m", d3: "N", d4: "2 * x" }, [],
      T("1, 2, 3, …, {N} sayılarından kaçı {n} ile aralarında asaldır (şekil)?",
        "How many of the numbers 1, 2, 3, …, {N} are coprime to {n} (figure)?",
        "Wie viele der Zahlen 1, 2, 3, …, {N} sind teilerfremd zu {n} (Abbildung)?"),
      S(["İki sayının ortak böleni yalnız 1 ise bu sayılar aralarında asaldır.", "1 ile {n} arasında {n} ile aralarında asal {fi} sayı vardır; bu desen her {n} sayıda bir tekrar eder.", "{m} blok · {fi} = {x}."],
        ["Two numbers are coprime if their only common divisor is 1.", "From 1 to {n} there are {fi} numbers coprime to {n}; the pattern repeats every {n} numbers.", "{m} blocks · {fi} = {x}."],
        ["Zwei Zahlen sind teilerfremd, wenn ihr einziger gemeinsamer Teiler 1 ist.", "Von 1 bis {n} gibt es {fi} zu {n} teilerfremde Zahlen; das Muster wiederholt sich alle {n} Zahlen.", "{m} Blöcke · {fi} = {x}."])),
    // Kurgular: bir aralıkta verilen sayı ile aralarında asal olanlar, toplamı sabit aralarında asal ikililer, ardışık diş sayılı dişlilerin yeniden buluşması, aralarında asal kenarlı kafeste köşegenin geçtiği kareler, köşegen üzerindeki iç kafes noktaları
    scenarios: [
      {},
      K({ j: { min: 1, max: 11 }, S: "pick(j, 12, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30)", x: "pick(j, 2, 4, 4, 3, 4, 6, 4, 10, 9, 6, 4)", d1: "2 * x", d2: "floor(S / 2)", d3: "x + 1", d4: "S - 1" }, [],
        T("Toplamları {S} olan, a < b koşulunu sağlayan ve aralarında asal olan kaç farklı (a, b) pozitif tam sayı ikilisi vardır (şekil)?",
          "How many pairs (a, b) of positive integers with a < b, a + b = {S} and a, b coprime are there (figure)?",
          "Wie viele Paare (a, b) positiver ganzer Zahlen mit a < b, a + b = {S} und a, b teilerfremd gibt es (Abbildung)?"),
        S(["EBOB(a, {S} − a) = EBOB(a, {S}) olduğundan a ile {S} aralarında asal olmalı.", "1 ≤ a < {S} aralığında {S} ile aralarında asal {d1} sayı vardır; her ikili iki kez sayılır.", "a < b için {d1} / 2 = {x} ikili."],
          ["Since gcd(a, {S} − a) = gcd(a, {S}), a must be coprime to {S}.", "Between 1 and {S} there are {d1} numbers coprime to {S}; each pair is counted twice.", "With a < b: {d1} / 2 = {x} pairs."],
          ["Wegen ggT(a, {S} − a) = ggT(a, {S}) muss a zu {S} teilerfremd sein.", "Zwischen 1 und {S} gibt es {d1} zu {S} teilerfremde Zahlen; jedes Paar wird doppelt gezählt.", "Mit a < b: {d1} / 2 = {x} Paare."])),
      K({ n: { min: 5, max: 30 }, x: "n * (n + 1)", d1: "n + 1", d2: "2 * n + 1", d3: "n * n", d4: "x + n" }, [],
        T("Birbirine geçmiş iki dişliden birinde {n}, diğerinde {=n+1} diş vardır. Başlangıçta karşı karşıya gelen işaretli iki diş, temas noktasından en az kaç diş geçtikten sonra yeniden karşı karşıya gelir (şekil)?",
          "Two meshing gears have {n} and {=n+1} teeth. Two marked teeth touch at the start. After at least how many teeth have passed the contact point do they touch again (figure)?",
          "Zwei ineinandergreifende Zahnräder haben {n} und {=n+1} Zähne. Zwei markierte Zähne berühren sich am Anfang. Nach wie vielen Zähnen am Berührpunkt berühren sie sich frühestens wieder (Abbildung)?"),
        S(["Geçen diş sayısı hem {n} hem {=n+1} ile bölünmelidir: EKOK({n}, {=n+1}).", "Ardışık iki sayı aralarında asaldır; EBOB = 1.", "EKOK = {n} · {=n+1} = {x}."],
          ["The number of teeth passed must be divisible by {n} and {=n+1}: lcm({n}, {=n+1}).", "Consecutive numbers are coprime; gcd = 1.", "lcm = {n} · {=n+1} = {x}."],
          ["Die Zahl der vorbeigezogenen Zähne muss durch {n} und {=n+1} teilbar sein: kgV({n}, {=n+1}).", "Aufeinanderfolgende Zahlen sind teilerfremd; ggT = 1.", "kgV = {n} · {=n+1} = {x}."])),
      K({ a: { min: 3, max: 12 }, b: { min: 2, max: 8 }, x: "a + b - 1", d1: "a + b", d2: "a * b", d3: "max(a, b)", d4: "a + b - 2" }, ["gcd(a, b) == 1", "a != b"],
        T("{a} × {b} boyutlarında birim karelerden oluşan dikdörtgen bir kafeste bir köşeden karşı köşeye köşegen çiziliyor; {a} ile {b} aralarında asaldır (şekil). Köşegen kaç birim karenin içinden geçer?",
          "In a {a} × {b} rectangle of unit squares a diagonal is drawn from corner to corner; {a} and {b} are coprime (figure). Through how many unit squares does the diagonal pass?",
          "In einem Rechteck aus {a} × {b} Einheitsquadraten wird eine Diagonale von Ecke zu Ecke gezogen; {a} und {b} sind teilerfremd (Abbildung). Durch wie viele Einheitsquadrate verläuft sie?"),
        S(["Köşegen her dikey çizgiyi ve her yatay çizgiyi geçince yeni bir kareye girer: {=a-1} + {=b-1} geçiş.", "Aralarında asal olduklarından köşegen iç kafes noktasından geçmez; geçişler hiç çakışmaz.", "İlk kare ile birlikte 1 + {=a-1} + {=b-1} = {x}."],
          ["The diagonal enters a new square at each vertical and each horizontal line it crosses: {=a-1} + {=b-1} crossings.", "Since they are coprime, it passes through no inner grid point, so no crossings coincide.", "With the first square: 1 + {=a-1} + {=b-1} = {x}."],
          ["Die Diagonale betritt an jeder senkrechten und waagerechten Linie ein neues Quadrat: {=a-1} + {=b-1} Übergänge.", "Da sie teilerfremd sind, trifft sie keinen inneren Gitterpunkt; keine Übergänge fallen zusammen.", "Mit dem ersten Quadrat: 1 + {=a-1} + {=b-1} = {x}."])),
      K({ g: { min: 2, max: 5 }, m: { min: 1, max: 4 }, k: { min: 1, max: 3 }, a: "g * m", b: "g * k", x: "g - 1", d1: "g", d2: "g + 1", d3: "m + k", d4: "a + b - g" }, ["gcd(m, k) == 1", "m != k", "a <= 14", "b <= 10"],
        T("{a} × {b} boyutlarında birim karelerden oluşan dikdörtgen bir kafeste bir köşeden karşı köşeye köşegen çiziliyor (şekil). Köşegen, uç noktaları dışında kaç kafes noktasından (karelerin köşesinden) geçer?",
          "In a {a} × {b} rectangle of unit squares a diagonal is drawn from corner to corner (figure). Apart from its endpoints, through how many grid points (square corners) does it pass?",
          "In einem Rechteck aus {a} × {b} Einheitsquadraten wird eine Diagonale von Ecke zu Ecke gezogen (Abbildung). Durch wie viele Gitterpunkte (Quadratecken) verläuft sie außer den Endpunkten?"),
        S(["EBOB({a}, {b}) = {g}; {a} = {g} · {m} ve {b} = {g} · {k}, {m} ile {k} aralarında asaldır.", "Köşegen her {m} birim sağa ve {k} birim yukarıda bir kafes noktasına değer; kafes {g} eş parçaya bölünür.", "Uçlar dışında {g} − 1 = {x} nokta."],
          ["gcd({a}, {b}) = {g}; {a} = {g} · {m} and {b} = {g} · {k} with {m}, {k} coprime.", "The diagonal hits a grid point every {m} right and {k} up, splitting into {g} equal parts.", "Apart from the ends: {g} − 1 = {x} points."],
          ["ggT({a}, {b}) = {g}; {a} = {g} · {m} und {b} = {g} · {k} mit {m}, {k} teilerfremd.", "Die Diagonale trifft alle {m} nach rechts und {k} nach oben einen Gitterpunkt und zerfällt in {g} gleiche Teile.", "Ohne die Enden: {g} − 1 = {x} Punkte."])),
    ],
  });
})();
