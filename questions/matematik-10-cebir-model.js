// MATEMATİK · 10. sınıf (Maarif MAT.10 Nicelikler ve değişimler, polinomlar): alan modeliyle çarpanlar ve doğru/ters
// orantı grafikleri (şekilli) (#251). Kalıplar TYT'de (grade 9) ve Maarif 10. sınıfta (_mufredat-matematik.js: 10) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-cebir-model.js dikdörtgeni parçalarına ayırıp alanları tek tek
// toplayarak ve orantı sabitini grafiğin bir noktasından bulup değer hesaplayarak yeniden hesaplar.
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
  // alan modeli: kenarlar (x + a) ve (x + b); şematik x = 3, a ve b ölçekli
  const alan = (f, v, o = {}) => {
    const X = 3, A = 0.6 + 0.25 * Math.min(v.a, 6), B = 0.6 + 0.25 * Math.min(v.b, 6), N = { _1: [0, 0], _2: [X, 0], _3: [X + A, 0], _4: [0, X], _5: [X, X], _6: [X + A, X], _7: [0, X + B], _8: [X, X + B], _9: [X + A, X + B] };
    const dolgu = [{ p: ["_1", "_2", "_5", "_4"], cls: "liq" }, { p: ["_2", "_3", "_6", "_5"], cls: "liq2" }, { p: ["_4", "_5", "_8", "_7"], cls: "liq2" }, { p: ["_5", "_6", "_9", "_8"], cls: "liq3" }];
    const ken = [["_1", "_3"], ["_3", "_9"], ["_9", "_7"], ["_7", "_1"], ["_2", "_8"], ["_4", "_6"]];
    const yazi = [{ p: [X / 2, -0.35], et: "x" }, { p: [X + A / 2, -0.35], et: o.aEt || f.n(v.a) }, { p: [-0.35, X / 2], et: "x" }, { p: [-0.35, X + B / 2], et: o.bEt || f.n(v.b) }, ...(o.ic ? [{ p: [X / 2, X / 2], et: "x²" }, { p: [X + A / 2, X / 2], et: o.ic[0] }, { p: [X / 2, X + B / 2], et: o.ic[1] }, { p: [X + A / 2, X + B / 2], et: o.ic[2] }] : []), ...(o.yazi || [])];
    return f.geoSahne({ noktalar: N, dolgu, kenarlar: ken, yazi, w: 260, h: 230 });
  };
  // orantı grafiği: doğru (y = m x) ya da hiperbol (x y = k), şematik
  const grafik = (f, tur, o) => {
    const n = 40, N = {}, ken = [];
    const fn = tur === "dogru" ? (x) => 0.8 * x : (x) => 4 / x;
    const xa = tur === "dogru" ? 0 : 0.9, xb = tur === "dogru" ? 5 : 5.2;
    for (let i = 0; i <= n; i++) { const x = xa + ((xb - xa) * i) / n; N["_p" + i] = [x, fn(x)]; if (i) ken.push(["_p" + (i - 1), "_p" + i]); }
    if (o.ikinci) for (let i = 0; i <= n; i++) { const x = (5 * i) / n; N["_q" + i] = [x, 0.45 * x]; if (i) ken.push(["_q" + (i - 1), "_q" + i]); }
    const P = o.P, Q = [P[0], 0], R = [0, P[1]];
    Object.assign(N, { _P: P, _Px: Q, _Py: R }); if (o.ikinci) N._Q = [P[0], 0.45 * P[0]];
    return f.geoSahne({ noktalar: N, kenarlar: [...ken, { s: ["_P", "_Px"], kesik: true }, { s: ["_P", "_Py"], kesik: true }], isaret: o.ikinci ? ["_P", "_Q"] : ["_P"], yazi: o.yazi, eksen: { xmin: -0.2, xmax: 5.6, ymin: -0.2, ymax: 4.6 }, w: 300, h: 220 });
  };

  const SEKIL = {
    "mat-10-alan-modeli": [
      (v, f) => alan(f, v, { ic: ["?", "?", f.n(v.a * v.b)] }),
      (v, f) => alan(f, v, { ic: [f.n(v.a) + "x", f.n(v.b) + "x", "?"] }),
      (v, f) => alan(f, v, { aEt: "a", bEt: "b", yazi: [{ p: [1.9, -0.95], et: "x² + " + (v.a + v.b) + "x + " + v.a * v.b }] }),
      (v, f) => alan(f, { a: v.a, b: v.a }, { ic: [f.n(v.a) + "x", f.n(v.a) + "x", f.n(v.a * v.a)] }),
      (v, f) => {
        const X = 3, A = 0.35 + 0.2 * v.a, B = 0.35 + 0.2 * v.b, W = X + 2 * A, H = X + 2 * B;
        const N = { _1: [0, 0], _2: [W, 0], _3: [W, H], _4: [0, H], _5: [A, B], _6: [A + X, B], _7: [A + X, B + X], _8: [A, B + X] };
        return f.geoSahne({ noktalar: N, dolgu: [{ p: ["_1", "_2", "_3", "_4"], cls: "liq2" }, { p: ["_5", "_6", "_7", "_8"], cls: "liq" }], kenarlar: [["_1", "_2"], ["_2", "_3"], ["_3", "_4"], ["_4", "_1"], ["_5", "_6"], ["_6", "_7"], ["_7", "_8"], ["_8", "_5"]],
          yazi: [{ p: [A + X / 2, B + X / 2], et: f.t({ tr: "resim", en: "picture", de: "Bild" }) }, { p: [A + X / 2, B + 0.3], et: "x" }, { p: [A + X - 0.3, B + X / 2], et: "x" }, { p: [A / 2, H / 2], et: f.n(v.a) }, { p: [W - A / 2, H / 2], et: f.n(v.a) }, { p: [W / 2, B / 2], et: f.n(v.b) }, { p: [W / 2, H - B / 2], et: f.n(v.b) }], w: 260, h: 230 });
      },
    ],
    "mat-10-orantili-grafik": [
      (v, f) => grafik(f, "dogru", { P: [2.5, 2], yazi: [{ p: [2.5, -0.3], et: f.n(v.a) }, { p: [-0.35, 2], et: f.n(v.b) }, { p: [-0.3, -0.3], et: "O" }] }),
      (v, f) => grafik(f, "ters", { P: [2, 2], yazi: [{ p: [2, -0.3], et: f.n(v.a) }, { p: [-0.35, 2], et: f.n(v.b) }] }),
      (v, f) => grafik(f, "ters", { P: [1.6, 2.5], yazi: [{ p: [1.6, -0.3], et: f.n(v.w1) }, { p: [-0.4, 2.5], et: f.n(v.g1) }, { p: [0.75, 4.45], et: f.t({ tr: "gün", en: "days", de: "Tage" }) }, { p: [4.7, -0.35], et: f.t({ tr: "işçi", en: "workers", de: "Arbeiter" }) }] }),
      (v, f) => grafik(f, "dogru", { P: [2.5, 2], yazi: [{ p: [2.5, -0.3], et: f.n(v.a) + " kg" }, { p: [-0.75, 2], et: f.n(v.b) + " TL" }] }),
      (v, f) => grafik(f, "dogru", { ikinci: true, P: [2.5, 2], yazi: [{ p: [2.5, -0.3], et: f.n(v.t0) }, { p: [-0.4, 2], et: f.n(v.vA * v.t0) }, { p: [4.9, 4.2], et: "A" }, { p: [5.0, 2.0], et: "B" }, { p: [3.5, 0.95], et: "(" + v.t0 + ", " + v.vB * v.t0 + ")" }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Alan modeli ----------
  add({
    id: "mat-10-alan-modeli", topic: "mat-cebir", level: 1,
    ...K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, x: "a + b", d1: "a * b", d2: "a + b + 1", d3: "2 * (a + b)", d4: "a" },
      ["a != b", "d1 != x", "d3 != d1"],
      T("Şekildeki dikdörtgenin kenarları (x + {a}) ve (x + {b}) birimdir. Dikdörtgenin alanı x² + mx + n biçiminde yazılırsa m kaçtır?",
        "The rectangle has sides (x + {a}) and (x + {b}). If its area is written as x² + mx + n, what is m?",
        "Das Rechteck hat die Seiten (x + {a}) und (x + {b}). Schreibt man seinen Flächeninhalt als x² + mx + n, wie groß ist m?"),
      S(["Alan dört parçadan oluşur: x², {a}x, {b}x ve {=a*b}.", "x'li terimler: {a}x + {b}x = {x}x ⇒ m = {x}."],
        ["The area has four parts: x², {a}x, {b}x and {=a*b}.", "The x terms: {a}x + {b}x = {x}x ⇒ m = {x}."],
        ["Die Fläche besteht aus vier Teilen: x², {a}x, {b}x und {=a*b}.", "Die x-Terme: {a}x + {b}x = {x}x ⇒ m = {x}."])),
    // Kurgular: x'in katsayısı, sabit terim, alandan kenarlar, kare açılımı, çerçevenin alanı
    scenarios: [
      {},
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, x: "a * b", d1: "a + b", d2: "a * b + a", d3: "a * a + b * b", d4: "2 * a * b" },
        ["a != b", "d1 != x"],
        T("Şekildeki dikdörtgenin kenarları (x + {a}) ve (x + {b}) birimdir. Köşedeki soru işaretli parçanın alanı kaç birimkaredir?",
          "The rectangle has sides (x + {a}) and (x + {b}). What is the area of the part marked with a question mark in the corner?",
          "Das Rechteck hat die Seiten (x + {a}) und (x + {b}). Wie groß ist der mit Fragezeichen markierte Teil in der Ecke?"),
        S(["Bu parça {a} × {b} boyutlu bir dikdörtgendir.", "Alan = {a} · {b} = {x}; bu, açılımdaki sabit terimdir."],
          ["This part is a {a} × {b} rectangle.", "Area = {a} · {b} = {x}; it is the constant term of the expansion."],
          ["Dieser Teil ist ein {a} × {b}-Rechteck.", "Fläche = {a} · {b} = {x}; das ist das konstante Glied der Entwicklung."])),
      K({ a: { min: 1, max: 6 }, b: { min: 7, max: 12 }, k: { min: 2, max: 9 }, x: "k + b", d1: "k + a", d2: "a + b", d3: "k * b", d4: "k + a + b" },
        ["d3 != x"],
        T("Alanı x² + {=a+b}x + {=a*b} olan şekildeki dikdörtgenin kenarları (x + a) ve (x + b) biçimindedir (a &lt; b). x = {k} için dikdörtgenin uzun kenarı kaç birimdir?",
          "The rectangle has area x² + {=a+b}x + {=a*b} and sides of the form (x + a) and (x + b) with a &lt; b. For x = {k}, how long is its longer side?",
          "Das Rechteck hat den Flächeninhalt x² + {=a+b}x + {=a*b} und Seiten der Form (x + a) und (x + b) mit a &lt; b. Wie lang ist für x = {k} die längere Seite?"),
        S(["Toplamı {=a+b}, çarpımı {=a*b} olan iki sayı: {a} ve {b}.", "x² + {=a+b}x + {=a*b} = (x + {a})(x + {b}).", "x = {k}: uzun kenar {k} + {b} = {x}."],
          ["Two numbers with sum {=a+b} and product {=a*b}: {a} and {b}.", "x² + {=a+b}x + {=a*b} = (x + {a})(x + {b}).", "x = {k}: longer side {k} + {b} = {x}."],
          ["Zwei Zahlen mit Summe {=a+b} und Produkt {=a*b}: {a} und {b}.", "x² + {=a+b}x + {=a*b} = (x + {a})(x + {b}).", "x = {k}: längere Seite {k} + {b} = {x}."])),
      K({ a: { min: 1, max: 9 }, k: { min: 2, max: 9 }, x: "(k + a) * (k + a)", d1: "k * k + a * a", d2: "k * k + a * k + a * a", d3: "(k + a) * (k + a) + a", d4: "2 * k * a" },
        ["d4 != x"],
        T("Şekildeki kare, kenarı (x + {a}) olacak biçimde dört parçaya ayrılmıştır. x = {k} için karenin alanı kaç birimkaredir?",
          "The square with side (x + {a}) is split into four parts as shown. For x = {k}, what is the area of the square?",
          "Das Quadrat mit der Seite (x + {a}) ist wie abgebildet in vier Teile zerlegt. Wie groß ist sein Flächeninhalt für x = {k}?"),
        S(["Parçalar: x², {a}x, {a}x, {=a*a}: (x + {a})² = x² + {=2*a}x + {=a*a}.", "x = {k}: {=k*k} + {=2*a*k} + {=a*a} = {x}."],
          ["Parts: x², {a}x, {a}x, {=a*a}: (x + {a})² = x² + {=2*a}x + {=a*a}.", "x = {k}: {=k*k} + {=2*a*k} + {=a*a} = {x}."],
          ["Teile: x², {a}x, {a}x, {=a*a}: (x + {a})² = x² + {=2*a}x + {=a*a}.", "x = {k}: {=k*k} + {=2*a*k} + {=a*a} = {x}."])),
      K({ a: { min: 1, max: 3 }, b: { min: 1, max: 3 }, k: { min: 4, max: 12 }, x: "(k + 2 * a) * (k + 2 * b) - k * k", d1: "(k + 2 * a) * (k + 2 * b)", d2: "4 * a * b", d3: "2 * (a + b) * k", d4: "x + 4 * a * b" },
        ["d3 != x"],
        T("Kare biçimli bir resmin bir kenarı x cm'dir. Resmin çevresine iki yanına {a} cm, alt ve üstüne {b} cm genişliğinde çerçeve yapılıyor. x = {k} için çerçevenin (resim hariç) alanı kaç cm²'dir?",
          "A square picture has side x cm. A frame {a} cm wide on the left and right and {b} cm wide at the top and bottom is put around it. For x = {k}, what is the area of the frame alone, in cm²?",
          "Ein quadratisches Bild hat die Seite x cm. Um das Bild kommt ein Rahmen, links und rechts {a} cm, oben und unten {b} cm breit. Wie groß ist für x = {k} die Fläche des Rahmens allein in cm²?"),
        S(["Dış dikdörtgen: (x + {=2*a})(x + {=2*b}).", "Çerçeve = (x + {=2*a})(x + {=2*b}) − x² = {=2*(a+b)}x + {=4*a*b}.", "x = {k}: {=2*(a+b)*k} + {=4*a*b} = {x} cm²."],
          ["Outer rectangle: (x + {=2*a})(x + {=2*b}).", "Frame = (x + {=2*a})(x + {=2*b}) − x² = {=2*(a+b)}x + {=4*a*b}.", "x = {k}: {=2*(a+b)*k} + {=4*a*b} = {x} cm²."],
          ["Äußeres Rechteck: (x + {=2*a})(x + {=2*b}).", "Rahmen = (x + {=2*a})(x + {=2*b}) − x² = {=2*(a+b)}x + {=4*a*b}.", "x = {k}: {=2*(a+b)*k} + {=4*a*b} = {x} cm²."])),
    ],
  });

  // ---------- 2) Doğru ve ters orantı grafikleri ----------
  add({
    id: "mat-10-orantili-grafik", topic: "mat-problemler", level: 1,
    ...K({ a: { min: 2, max: 8 }, b: { min: 3, max: 15 }, t: { min: 2, max: 5 }, x: "b * t", d1: "a * t", d2: "b + t", d3: "b * t + b", d4: "a * b" },
      ["a != b", "d4 != x"],
      T("Şekilde x ile doğru orantılı olan y'nin grafiği verilmiştir. Grafik ({a}, {b}) noktasından geçtiğine göre x = {=a*t} için y kaçtır?",
        "The figure shows the graph of y, which is directly proportional to x. It passes through ({a}, {b}). What is y when x = {=a*t}?",
        "Die Abbildung zeigt den Graphen von y, das direkt proportional zu x ist. Er geht durch ({a}, {b}). Wie groß ist y für x = {=a*t}?"),
      S(["Doğru orantıda y / x sabittir: {b} / {a}.", "y = {=a*t} · {b} / {a} = {x}."],
        ["In direct proportion y / x is constant: {b} / {a}.", "y = {=a*t} · {b} / {a} = {x}."],
        ["Bei direkter Proportionalität ist y / x konstant: {b} / {a}.", "y = {=a*t} · {b} / {a} = {x}."])),
    // Kurgular: doğru orantıda değer, ters orantıda değer, işçi-gün, fiyat-miktar, iki doğru orantının farkı
    scenarios: [
      {},
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 12 }, c: { min: 2, max: 12 }, x: "a * b / c", d1: "b * c / a", d2: "a * c / b", d3: "a * b", d4: "a + b - c" },
        ["(a * b) % c == 0", "c != a", "x != b", "d4 > 0"],
        T("Eğrisi şekilde çizilen bir niceliğin değeri x arttıkça azalıyor ve x ile çarpımı hep aynı kalıyor. x = {a} iken bu nicelik {b} olduğuna göre x = {c} iken kaç olur?",
          "The curve in the figure shows a quantity that falls as x grows, while its product with x stays the same. It equals {b} when x = {a}. What does it equal when x = {c}?",
          "Die Kurve in der Abbildung zeigt eine Größe, die mit wachsendem x fällt, wobei ihr Produkt mit x gleich bleibt. Für x = {a} beträgt sie {b}. Wie groß ist sie für x = {c}?"),
        S(["Ters orantıda x · y sabittir: {a} · {b} = {=a*b}.", "y = {=a*b} / {c} = {x}."],
          ["In inverse proportion x · y is constant: {a} · {b} = {=a*b}.", "y = {=a*b} / {c} = {x}."],
          ["Bei umgekehrter Proportionalität ist x · y konstant: {a} · {b} = {=a*b}.", "y = {=a*b} / {c} = {x}."])),
      K({ w1: { min: 2, max: 8 }, g1: { min: 6, max: 30 }, w2: { min: 3, max: 15 }, x: "w1 * g1 / w2", d1: "w2 * g1 / w1", d2: "g1 - w2 + w1", d3: "w1 * g1", d4: "x + 1" },
        ["(w1 * g1) % w2 == 0", "w2 != w1", "d2 > 0", "d2 != x"],
        T("Grafikte bir işin, çalışan işçi sayısına göre kaç günde bittiği gösterilmiştir; işçi sayısı ile gün sayısı ters orantılıdır. {w1} işçi işi {g1} günde bitirdiğine göre aynı hızda çalışan {w2} işçi işi kaç günde bitirir?",
          "The graph shows how many days a job takes for different numbers of workers; workers and days are inversely proportional. {w1} workers finish in {g1} days. How many days do {w2} workers, working at the same rate, need?",
          "Der Graph zeigt, wie viele Tage eine Arbeit je nach Anzahl der Arbeiter dauert; Arbeiter und Tage sind umgekehrt proportional. {w1} Arbeiter brauchen {g1} Tage. Wie viele Tage brauchen {w2} gleich schnelle Arbeiter?"),
        S(["İşin tamamı: {w1} · {g1} = {=w1*g1} işçi-gün.", "{w2} işçi: {=w1*g1} / {w2} = {x} gün."],
          ["The whole job: {w1} · {g1} = {=w1*g1} worker-days.", "{w2} workers: {=w1*g1} / {w2} = {x} days."],
          ["Die gesamte Arbeit: {w1} · {g1} = {=w1*g1} Arbeitertage.", "{w2} Arbeiter: {=w1*g1} / {w2} = {x} Tage."])),
      K({ a: { min: 2, max: 5 }, u: { min: 10, max: 40 }, b: "a * u", t: { min: 2, max: 9 }, x: "t * a", d1: "t * u", d2: "t", d3: "t * a + a", d4: "u / a" },
        ["d4 != x", "d4 == round(d4)"],
        T("Grafikte bir pazarda satılan cevizin miktarı ile ödenen tutarın doğru orantılı olduğu gösterilmiştir: {a} kg ceviz {b} TL'dir. {=t*b} TL ile kaç kg ceviz alınır?",
          "The graph shows that the price paid for walnuts at a market is directly proportional to the amount: {a} kg cost {b} TL. How many kg can be bought for {=t*b} TL?",
          "Der Graph zeigt, dass der Preis für Walnüsse auf einem Markt direkt proportional zur Menge ist: {a} kg kosten {b} TL. Wie viele kg bekommt man für {=t*b} TL?"),
        S(["1 kg: {b} / {a} = {u} TL.", "{=t*b} / {u} = {x} kg."],
          ["1 kg: {b} / {a} = {u} TL.", "{=t*b} / {u} = {x} kg."],
          ["1 kg: {b} / {a} = {u} TL.", "{=t*b} / {u} = {x} kg."])),
      K({ vA: { min: 6, max: 15 }, vB: { min: 2, max: 5 }, t0: { min: 2, max: 6 }, T1: { min: 7, max: 12 }, x: "(vA - vB) * T1", d1: "vA * T1", d2: "(vA + vB) * T1", d3: "(vA - vB) * t0", d4: "vA - vB" },
        ["d4 != x"],
        T("Grafikte A ve B araçlarının aldıkları yolun zamanla doğru orantılı olarak arttığı gösterilmiştir. t = {t0} saatte A {=vA*t0} km, B {=vB*t0} km yol almıştır. Aynı yerden aynı anda çıktıklarına göre {T1}. saatin sonunda aralarında kaç km fark olur?",
          "The graph shows that the distances travelled by vehicles A and B grow in direct proportion to time. At t = {t0} hours, A has gone {=vA*t0} km and B {=vB*t0} km. They started together from the same place. How far apart are they after {T1} hours, in km?",
          "Der Graph zeigt, dass die Strecken der Fahrzeuge A und B direkt proportional zur Zeit wachsen. Bei t = {t0} Stunden hat A {=vA*t0} km und B {=vB*t0} km zurückgelegt. Sie starteten zusammen am selben Ort. Wie weit sind sie nach {T1} Stunden auseinander, in km?"),
        S(["Hızlar: A {vA} km/sa, B {vB} km/sa.", "Fark her saat {=vA-vB} km artar: {=vA-vB} · {T1} = {x} km."],
          ["Speeds: A {vA} km/h, B {vB} km/h.", "The gap grows by {=vA-vB} km each hour: {=vA-vB} · {T1} = {x} km."],
          ["Geschwindigkeiten: A {vA} km/h, B {vB} km/h.", "Der Abstand wächst stündlich um {=vA-vB} km: {=vA-vB} · {T1} = {x} km."])),
    ],
  });
})();
