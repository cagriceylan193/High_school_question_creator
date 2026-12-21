// MATEMATİK · 9., 11. ve 12. sınıf (Maarif MAT.9 Sayılar, MAT.11 Olasılık, MAT.12 İntegral): yuvarlama ve tahmin;
// rastgele kuyrukta belirli kişilerin yerleriyle olasılık; tek ve çift fonksiyonların simetrik aralıkta integrali
// (şekilli) (#288). Kalıplar TYT ve AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir;
// 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-9-yuvarlama-kuyruk-simetri.js sayıları tek tek yuvarlayarak, kuyrukların tüm
// sıralamalarını listeleyerek ve alanı ince dikdörtgenlerle toplayarak bağımsız olarak hesaplar.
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
  // fiş: satırlar ve toplam
  const fis = (f, satir, o = {}) => {
    const s = f.svg(320, 40 + satir.length * 24 + 64);
    s.add(f.rect(70, 14, 180, 30 + satir.length * 24 + 42, "ghost", 4), f.rect(70, 14, 180, 30 + satir.length * 24 + 42, "ln", 4), f.text(160, 32, o.ust || L(f, "fiş", "receipt", "Beleg"), { size: 12, cls: "b" }));
    satir.forEach(([a, b], i) => s.add(f.text(84, 58 + i * 24, a, { size: 11, a: "start" }), f.text(236, 58 + i * 24, b, { size: 11, cls: "b", a: "end" })));
    const y = 58 + satir.length * 24;
    s.add(f.line(84, y - 12, 236, y - 12, "dash"), f.text(84, y + 4, o.son || L(f, "toplam", "total", "Summe"), { size: 11, cls: "b", a: "start" }), f.text(236, y + 4, "?", { size: 13, cls: "b", a: "end" }));
    return s;
  };
  // sayı doğrusunda yuvarlama aralığı
  const yuvAralik = (f, lo, hi, R, o = {}) => {
    const s = f.svg(320, 130), X = (v) => 30 + ((v - lo) / (hi - lo)) * 260;
    s.add(f.arrow(16, 66, 306, 66, "ln"), f.line(X(R), 56, X(R), 76, "ln thick"), f.text(X(R), 96, String(R), { size: 12, cls: "b" }));
    if (o.p != null) s.add(f.line(X(o.p), 66, X(o.q), 66, "acc thick"), f.circle(X(o.p), 66, 4, o.pDolu ? "obj" : "ghost"), f.circle(X(o.p), 66, 4, "ln"), f.circle(X(o.q), 66, 4, o.qDolu ? "obj" : "ghost"), f.circle(X(o.q), 66, 4, "ln"));
    if (o.ust) s.add(f.text(160, 26, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 120, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // çarpımı yuvarlama: dikdörtgen alanı
  const carpim = (f, a, b, o = {}) => {
    const s = f.svg(320, 186);
    s.add(f.rect(70, 30, 180, 100, "liq"), f.rect(70, 30, 180, 100, "ln thick"), f.text(160, 148, String(a), { size: 12, cls: "b" }), f.text(62, 84, String(b), { size: 12, cls: "b", a: "end" }), f.text(160, 84, o.ic || "≈ ?", { size: 13, cls: "b" }));
    if (o.alt) s.add(f.text(160, 178, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // kuyruk: n kişi, işaretli olanlar
  const kuyruk = (f, n, isaret, o = {}) => {
    const s = f.svg(320, 150), g = Math.min(n, 10), w = 280 / g;
    for (let i = 0; i < g; i++) { const x = 20 + w * (i + 0.5), et = isaret[i]; s.add(f.circle(x, 60, 11, et ? "liq2" : "liq"), f.circle(x, 60, 11, "ln"), f.line(x, 72, x, 96, "ln"), f.line(x - 8, 84, x + 8, 84, "ln")); if (et) s.add(f.text(x, 64, et, { size: 11, cls: "b" })); }
    if (n > g) s.add(f.text(306, 64, "…", { size: 14 }));
    s.add(f.arrow(300, 120, 30, 120, "thin"), f.text(30, 138, L(f, "kuyruğun başı", "front of the queue", "vorne"), { size: 10, cls: "mut", a: "start" }));
    if (o.ust) s.add(f.text(160, 24, o.ust, { size: 12, cls: "b" }));
    return s;
  };
  // simetrik aralıkta grafik ve taralı alan
  const simetri = (f, fn, a, ymin0, ymax0, o) => {
    const ymin = Math.min(ymin0, -0.15 * ymax0), ymax = Math.max(ymax0, 0.15 * Math.abs(ymin0)), s = f.svg(320, 210), cx = 160, cy = 40 + (ymax / (ymax - ymin)) * 150, sx = 120 / a, sy = 150 / (ymax - ymin), P = (x, y) => [cx + x * sx, cy - y * sy], pts = [];
    for (let i = 0; i <= 80; i++) { const x = -a + (2 * a * i) / 80; pts.push(P(x, Math.max(ymin, Math.min(ymax, fn(x))))); }
    s.add(f.poly([P(-a, 0), ...pts, P(a, 0)], "liq"), f.polyline(pts, "plot"));
    s.add(f.arrow(20, cy, 304, cy, "thin"), f.arrow(cx, 200, cx, 24, "thin"), f.text(304, cy + 14, "x", { size: 11 }), f.text(cx - 8, 28, "y", { size: 11, a: "end" }));
    s.add(f.line(P(-a, 0)[0], cy - 4, P(-a, 0)[0], cy + 4, "thin"), f.line(P(a, 0)[0], cy - 4, P(a, 0)[0], cy + 4, "thin"), f.text(P(-a, 0)[0], cy + 16, "−" + a, { size: 11, cls: "b", halo: true }), f.text(P(a, 0)[0], cy + 16, String(a), { size: 11, cls: "b", halo: true }));
    s.add(f.text(160, 16, o.ust, { size: 12, cls: "b", halo: true }));
    if (o.et) s.add(f.text(P(a / 2, 0)[0] + 10, cy - 16, o.et, { size: 11, cls: "b", halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-9-yuvarlama-tahmin": [
      (v, f) => fis(f, [[L(f, "kitap", "book", "Buch"), v.p1 + " TL"], [L(f, "defter", "notebook", "Heft"), v.p2 + " TL"], [L(f, "kalem", "pen", "Stift"), v.p3 + " TL"], [L(f, "çanta", "bag", "Tasche"), v.p4 + " TL"]], { son: L(f, "tahmini toplam", "estimated total", "geschätzte Summe") }),
      (v, f) => yuvAralik(f, v.R - 10, v.R + 10, v.R, { p: v.R - 5, q: v.R + 5, pDolu: true, qDolu: false, ust: L(f, "en yakın onluğa yuvarlanınca " + v.R, "rounds to " + v.R + " (nearest ten)", "auf Zehner gerundet " + v.R), alt: L(f, "en büyük tam sayı = ?", "largest whole number = ?", "größte ganze Zahl = ?") }),
      (v, f) => yuvAralik(f, v.R - 100, v.R + 100, v.R, { p: v.R - 50, q: v.R + 50, pDolu: true, qDolu: false, ust: L(f, "en yakın yüzlüğe yuvarlanınca " + v.R, "rounds to " + v.R + " (nearest hundred)", "auf Hunderter gerundet " + v.R), alt: L(f, "en küçük tam sayı = ?", "smallest whole number = ?", "kleinste ganze Zahl = ?") }),
      (v, f) => carpim(f, v.a, v.b, { alt: L(f, "çarpanları en yakın onluğa yuvarla", "round each factor to the nearest ten", "jeden Faktor auf Zehner runden") }),
      (v, f) => fis(f, [["A", v.p1 + " TL"], ["B", v.p2 + " TL"], ["C", v.p3 + " TL"], ["D", v.p4 + " TL"]], { ust: L(f, "market fişi", "shop receipt", "Kassenbon"), son: L(f, "gerçek − tahmin", "actual − estimate", "echt − Schätzung") }),
    ],
    "mat-11-olasilik-kuyruk": [
      (v, f) => kuyruk(f, v.n, { 2: "A", 3: "B" }, { ust: v.n + L(f, " kişi rastgele sıralanıyor", " people line up at random", " Personen stellen sich zufällig an") }),
      (v, f) => kuyruk(f, v.n, { 0: "A", [Math.min(v.n, 10) - 1]: "B" }, { ust: L(f, "A başta, B sonda", "A first, B last", "A vorne, B hinten") }),
      (v, f) => kuyruk(f, v.n, { 0: "?", [Math.min(v.n, 10) - 1]: "?" }, { ust: L(f, "uçlarda A ile B", "A and B at the two ends", "A und B an den Enden") }),
      (v, f) => kuyruk(f, v.n, { 1: "A", 2: "B", 3: "C" }, { ust: L(f, "A, B, C yan yana", "A, B, C next to each other", "A, B, C nebeneinander") }),
      (v, f) => kuyruk(f, v.n, { 1: "A", 4: "B" }, { ust: L(f, "A ile B yan yana değil", "A and B not next to each other", "A und B nicht nebeneinander") }),
    ],
    "mat-12-integral-simetri": [
      (v, f) => simetri(f, (x) => x * x * x / (v.a * v.a) + v.c, v.a, -v.a + v.c - 1, v.a + v.c + 1, { ust: "∫ (x³ + " + v.c + ") dx, [−" + v.a + ", " + v.a + "]" }),
      (v, f) => simetri(f, (x) => 3 * x * x + v.k * x, v.a, -v.k * v.a, 3 * v.a * v.a + v.k * v.a, { ust: "∫ (3x² + " + v.k + "x) dx, [−" + v.a + ", " + v.a + "]" }),
      (v, f) => simetri(f, (x) => 4 - (x * x * 3) / (v.a * v.a), v.a, -0.5, 4.5, { ust: L(f, "f çift fonksiyon", "f is even", "f ist gerade"), et: "∫₀^" + v.a + " f = " + v.m }),
      (v, f) => simetri(f, (x) => x * x * x / (v.a * v.a) + v.c, v.a, -v.a + v.c - 1, v.a + v.c + 1, { ust: L(f, "f tek fonksiyon, ∫ (f(x) + " + v.c + ") dx", "f is odd, ∫ (f(x) + " + v.c + ") dx", "f ungerade, ∫ (f(x) + " + v.c + ") dx") }),
      (v, f) => simetri(f, (x) => x * x * x, v.a, -v.a * v.a * v.a, v.a * v.a * v.a, { ust: L(f, "y = x³ ile x ekseni arası alan", "area between y = x³ and the x-axis", "Fläche zwischen y = x³ und x-Achse") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Yuvarlama ve tahmin ----------
  const FIYAT = { q1: { min: 12, max: 98 }, q2: { min: 12, max: 98 }, q3: { min: 12, max: 98 }, q4: { min: 12, max: 98 }, p1: "q1", p2: "q2", p3: "q3", p4: "q4", r1: "round(q1 / 10) * 10", r2: "round(q2 / 10) * 10", r3: "round(q3 / 10) * 10", r4: "round(q4 / 10) * 10" };
  const BES = ["q1 % 10 != 5", "q2 % 10 != 5", "q3 % 10 != 5", "q4 % 10 != 5", "q1 % 10 != 0", "q2 % 10 != 0", "q3 % 10 != 0", "q4 % 10 != 0"];
  add({
    id: "mat-9-yuvarlama-tahmin", topic: "mat-sayilar", level: 1,
    ...K({ ...FIYAT, x: "r1 + r2 + r3 + r4", d1: "q1 + q2 + q3 + q4", d2: "x + 10", d3: "x - 10", d4: "floor((q1 + q2 + q3 + q4) / 100) * 100" }, [...BES, "r1 + r2 + r3 + r4 != q1 + q2 + q3 + q4"],
      T("Bir kırtasiyede fişteki dört ürünün fiyatları en yakın onluğa yuvarlanıp toplanarak tahmini bir toplam bulunuyor (şekil). Tahmini toplam kaç TL'dir?",
        "At a stationery shop, the four prices on the receipt are each rounded to the nearest ten and added to get an estimated total (figure). What is the estimated total, in TL?",
        "In einem Schreibwarenladen werden die vier Preise auf dem Beleg auf Zehner gerundet und addiert, um die Summe zu schätzen (Abbildung). Wie hoch ist die geschätzte Summe, in TL?"),
      S(["Yuvarlama: {q1} → {r1}, {q2} → {r2}, {q3} → {r3}, {q4} → {r4}.", "Birler basamağı 5 ve üzeriyse yukarı, değilse aşağı yuvarlanır.", "Tahmini toplam = {x} TL."],
        ["Rounding: {q1} → {r1}, {q2} → {r2}, {q3} → {r3}, {q4} → {r4}.", "A ones digit of 5 or more rounds up, otherwise down.", "Estimated total = {x} TL."],
        ["Runden: {q1} → {r1}, {q2} → {r2}, {q3} → {r3}, {q4} → {r4}.", "Ab Einerziffer 5 wird aufgerundet, sonst abgerundet.", "Geschätzte Summe = {x} TL."]), { unit: "TL" }),
    // Kurgular: tahmini toplam, onluğa yuvarlanan en büyük sayı, yüzlüğe yuvarlanan en küçük sayı, çarpım tahmini, gerçek ile tahmin farkı
    scenarios: [
      {},
      K({ t: { min: 5, max: 99 }, R: "10 * t", x: "R + 4", d1: "R + 5", d2: "R + 9", d3: "R - 5", d4: "R + 1" }, [],
        T("Bir tam sayı en yakın onluğa yuvarlandığında {R} elde ediliyor (şekil). Bu sayı en çok kaç olabilir?",
          "A whole number rounds to {R} when rounded to the nearest ten (figure). What is the largest the number can be?",
          "Eine ganze Zahl ergibt auf Zehner gerundet {R} (Abbildung). Wie groß kann die Zahl höchstens sein?"),
        S(["{R} sayısına yuvarlananlar {=R-5} ile {=R+4} arasındadır.", "{=R+5} ise {=R+10} sayısına yuvarlanır.", "En büyük sayı {x}."],
          ["Numbers rounding to {R} run from {=R-5} to {=R+4}.", "{=R+5} would round to {=R+10}.", "The largest number is {x}."],
          ["Auf {R} gerundet werden die Zahlen von {=R-5} bis {=R+4}.", "{=R+5} würde auf {=R+10} gerundet.", "Die größte Zahl ist {x}."])),
      K({ t: { min: 2, max: 99 }, R: "100 * t", x: "R - 50", d1: "R - 49", d2: "R - 100", d3: "R + 49", d4: "R - 51" }, [],
        T("Bir tam sayı en yakın yüzlüğe yuvarlandığında {R} elde ediliyor (şekil). Bu sayı en az kaç olabilir?",
          "A whole number rounds to {R} when rounded to the nearest hundred (figure). What is the smallest the number can be?",
          "Eine ganze Zahl ergibt auf Hunderter gerundet {R} (Abbildung). Wie klein kann die Zahl mindestens sein?"),
        S(["Onlar basamağı 5 ve üzeriyse yukarı yuvarlanır.", "{R} sayısına yuvarlananlar {=R-50} ile {=R+49} arasındadır.", "En küçük sayı {x}."],
          ["A tens digit of 5 or more rounds up.", "Numbers rounding to {R} run from {=R-50} to {=R+49}.", "The smallest number is {x}."],
          ["Ab Zehnerziffer 5 wird aufgerundet.", "Auf {R} gerundet werden die Zahlen von {=R-50} bis {=R+49}.", "Die kleinste Zahl ist {x}."])),
      K({ a: { min: 12, max: 98 }, b: { min: 12, max: 98 }, A: "round(a / 10) * 10", B: "round(b / 10) * 10", x: "A * B", d1: "a * b", d2: "A * b", d3: "a * B", d4: "x + 100" }, ["a % 10 != 5", "b % 10 != 5", "a % 10 != 0", "b % 10 != 0"],
        T("{a} · {b} çarpımı, çarpanların her biri en yakın onluğa yuvarlanarak tahmin ediliyor (şekil). Tahmini sonuç kaçtır?",
          "The product {a} · {b} is estimated by rounding each factor to the nearest ten (figure). What is the estimate?",
          "Das Produkt {a} · {b} wird geschätzt, indem jeder Faktor auf Zehner gerundet wird (Abbildung). Wie lautet die Schätzung?"),
        S(["{a} → {A} ve {b} → {B}.", "Tahmin = {A} · {B}.", "Tahmin = {x}."],
          ["{a} → {A} and {b} → {B}.", "Estimate = {A} · {B}.", "Estimate = {x}."],
          ["{a} → {A} und {b} → {B}.", "Schätzung = {A} · {B}.", "Schätzung = {x}."])),
      K({ ...FIYAT, top: "q1 + q2 + q3 + q4", tah: "r1 + r2 + r3 + r4", x: "abs(top - tah)", d1: "tah", d2: "x + 10", d3: "x + 2", d4: "x * 2" }, [...BES, "top != tah", "abs(top - tah) != 1"],
        T("Bir market fişindeki dört ürünün fiyatları en yakın onluğa yuvarlanıp toplanarak tahmini bir toplam bulunuyor (şekil). Gerçek toplam ile tahmini toplam arasındaki fark kaç TL'dir?",
          "The four prices on a shop receipt are rounded to the nearest ten and added to get an estimated total (figure). How many TL apart are the actual total and the estimate?",
          "Die vier Preise auf einem Kassenbon werden auf Zehner gerundet und addiert (Abbildung). Um wie viele TL unterscheiden sich echte Summe und Schätzung?"),
        S(["Gerçek toplam: {q1} + {q2} + {q3} + {q4} = {top} TL.", "Tahmini toplam: {r1} + {r2} + {r3} + {r4} = {tah} TL.", "Fark = {x} TL."],
          ["Actual total: {q1} + {q2} + {q3} + {q4} = {top} TL.", "Estimated total: {r1} + {r2} + {r3} + {r4} = {tah} TL.", "Difference = {x} TL."],
          ["Echte Summe: {q1} + {q2} + {q3} + {q4} = {top} TL.", "Geschätzte Summe: {r1} + {r2} + {r3} + {r4} = {tah} TL.", "Unterschied = {x} TL."]), { unit: "TL", level: 2 }),
    ],
  });

  // ---------- 2) Kuyrukta olasılık ----------
  add({
    id: "mat-11-olasilik-kuyruk", topic: "mat-olasilik", grade: 11, level: 2,
    ...K({ h: { min: 3, max: 10 }, n: "2 * h", x: "h", d1: "n", d2: "h + 1", d3: "n - 1", d4: "h - 1" }, [],
      T("Aralarında A ve B'nin de bulunduğu {n} kişi bir kuyruğa rastgele diziliyor (şekil). A ile B'nin yan yana olma olasılığı 1/k ise k kaçtır?",
        "{n} people, including A and B, line up in a queue at random (figure). If the probability that A and B stand next to each other is 1/k, what is k?",
        "{n} Personen, darunter A und B, stellen sich zufällig in eine Schlange (Abbildung). Ist die Wahrscheinlichkeit, dass A und B nebeneinander stehen, 1/k, wie groß ist k?"),
      S(["Tüm sıralamalar {n}!; A ile B'yi tek blok sayarsak blok içi 2 sıra: 2 · {=n-1}!.", "Olasılık = 2 · {=n-1}! ÷ {n}! = 2/{n}.", "2/{n} = 1/{x}; k = {x}."],
        ["All orders: {n}!; treating A and B as one block (2 orders inside): 2 · {=n-1}!.", "Probability = 2 · {=n-1}! ÷ {n}! = 2/{n}.", "2/{n} = 1/{x}; k = {x}."],
        ["Alle Reihenfolgen: {n}!; A und B als Block (2 innere Reihenfolgen): 2 · {=n-1}!.", "Wahrscheinlichkeit = 2 · {=n-1}! ÷ {n}! = 2/{n}.", "2/{n} = 1/{x}; k = {x}."])),
    // Kurgular: iki kişinin yan yana olması, birinin başta diğerinin sonda olması, ikisinin uçlarda olması, üç kişinin yan yana olması, iki kişinin yan yana olmaması
    scenarios: [
      {},
      K({ n: { min: 4, max: 12 }, x: "n * (n - 1)", d1: "n * (n - 1) / 2", d2: "n * n", d3: "2 * n", d4: "x - n" }, [],
        T("A ve B'nin de bulunduğu {n} kişi bir kuyruğa rastgele diziliyor (şekil). A'nın en başta, B'nin en sonda olma olasılığı 1/k ise k kaçtır?",
          "{n} people, including A and B, line up at random (figure). If the probability that A is first and B is last is 1/k, what is k?",
          "{n} Personen, darunter A und B, stellen sich zufällig an (Abbildung). Ist die Wahrscheinlichkeit, dass A ganz vorne und B ganz hinten steht, 1/k, wie groß ist k?"),
        S(["A başa, B sona sabitlenince kalan {=n-2} kişi {=n-2}! biçimde dizilir.", "Olasılık = {=n-2}! ÷ {n}! = 1 ÷ ({n} · {=n-1}).", "k = {x}."],
          ["With A first and B last, the other {=n-2} people can be arranged in {=n-2}! ways.", "Probability = {=n-2}! ÷ {n}! = 1 ÷ ({n} · {=n-1}).", "k = {x}."],
          ["Mit A vorne und B hinten lassen sich die übrigen {=n-2} auf {=n-2}! Arten anordnen.", "Wahrscheinlichkeit = {=n-2}! ÷ {n}! = 1 ÷ ({n} · {=n-1}).", "k = {x}."])),
      K({ n: { min: 4, max: 12 }, x: "n * (n - 1) / 2", d1: "n * (n - 1)", d2: "n", d3: "n * (n - 1) / 2 + 1", d4: "2 * n" }, ["n * (n - 1) / 2 != 2 * n"],
        T("A ve B'nin de bulunduğu {n} kişi bir kuyruğa rastgele diziliyor (şekil). A ile B'nin kuyruğun iki ucunda (biri başta, biri sonda) olma olasılığı 1/k ise k kaçtır?",
          "{n} people, including A and B, line up at random (figure). If the probability that A and B are at the two ends (one first, one last) is 1/k, what is k?",
          "{n} Personen, darunter A und B, stellen sich zufällig an (Abbildung). Ist die Wahrscheinlichkeit, dass A und B an den beiden Enden stehen (eine Person vorne, eine hinten), 1/k, wie groß ist k?"),
        S(["Uçlara A ve B 2 biçimde yerleşir; kalanlar {=n-2}! biçimde.", "Olasılık = 2 · {=n-2}! ÷ {n}! = 2 ÷ ({n} · {=n-1}).", "k = {n} · {=n-1} ÷ 2 = {x}."],
          ["A and B can take the two ends in 2 ways; the rest in {=n-2}! ways.", "Probability = 2 · {=n-2}! ÷ {n}! = 2 ÷ ({n} · {=n-1}).", "k = {n} · {=n-1} ÷ 2 = {x}."],
          ["A und B besetzen die Enden auf 2 Arten, der Rest auf {=n-2}! Arten.", "Wahrscheinlichkeit = 2 · {=n-2}! ÷ {n}! = 2 ÷ ({n} · {=n-1}).", "k = {n} · {=n-1} ÷ 2 = {x}."])),
      K({ i: { min: 1, max: 5 }, n: "pick(i, 4, 6, 7, 9, 10)", x: "n * (n - 1) / 6", d1: "n * (n - 1) / 2", d2: "n", d3: "x + 1", d4: "n - 1" }, ["n * (n - 1) / 6 != n - 1", "n * (n - 1) / 6 + 1 != n"],
        T("A, B ve C'nin de bulunduğu {n} kişi bir kuyruğa rastgele diziliyor (şekil). A, B ve C'nin (herhangi bir sırayla) yan yana olma olasılığı 1/k ise k kaçtır?",
          "{n} people, including A, B and C, line up at random (figure). If the probability that A, B and C stand next to one another (in any order) is 1/k, what is k?",
          "{n} Personen, darunter A, B und C, stellen sich zufällig an (Abbildung). Ist die Wahrscheinlichkeit, dass A, B und C (in beliebiger Reihenfolge) nebeneinander stehen, 1/k, wie groß ist k?"),
        S(["Üçünü tek blok sayalım: blok içinde 3! = 6 sıra, bloklarla {=n-2}! sıra.", "Olasılık = 6 · {=n-2}! ÷ {n}! = 6 ÷ ({n} · {=n-1}).", "k = {=n*(n-1)} ÷ 6 = {x}."],
          ["Treat the three as one block: 3! = 6 orders inside, {=n-2}! orders of blocks.", "Probability = 6 · {=n-2}! ÷ {n}! = 6 ÷ ({n} · {=n-1}).", "k = {=n*(n-1)} ÷ 6 = {x}."],
          ["Die drei als Block: 3! = 6 innere Reihenfolgen, {=n-2}! Anordnungen der Blöcke.", "Wahrscheinlichkeit = 6 · {=n-2}! ÷ {n}! = 6 ÷ ({n} · {=n-1}).", "k = {=n*(n-1)} ÷ 6 = {x}."]), { level: 3 }),
      K({ i: { min: 1, max: 4 }, n: "pick(i, 4, 5, 8, 10)", x: "100 - 200 / n", d1: "200 / n", d2: "100 - 100 / n", d3: "x + 5", d4: "x - 10" }, [],
        T("A ve B'nin de bulunduğu {n} kişi bir kuyruğa rastgele diziliyor (şekil). A ile B'nin yan yana olmama olasılığı yüzde kaçtır?",
          "{n} people, including A and B, line up at random (figure). What is the probability, in percent, that A and B do not stand next to each other?",
          "{n} Personen, darunter A und B, stellen sich zufällig an (Abbildung). Mit wie viel Prozent stehen A und B nicht nebeneinander?"),
        S(["Yan yana olma olasılığı 2/{n}.", "Yan yana olmama = 1 − 2/{n} = {=n-2}/{n}.", "Yüzde {x}."],
          ["The probability of standing together is 2/{n}.", "Not together = 1 − 2/{n} = {=n-2}/{n}.", "{x}%."],
          ["Nebeneinander mit Wahrscheinlichkeit 2/{n}.", "Nicht nebeneinander = 1 − 2/{n} = {=n-2}/{n}.", "{x} %."]), { unit: "%" }),
    ],
  });

  // ---------- 3) Simetrik aralıkta integral ----------
  add({
    id: "mat-12-integral-simetri", topic: "mat-analiz", grade: 12, level: 2,
    ...K({ a: { min: 1, max: 6 }, c: { min: 1, max: 9 }, x: "2 * a * c", d1: "a * c", d2: "2 * pow(a, 4) / 4 + 2 * a * c", d3: "4 * a * c", d4: "x + 1" }, [],
      T("∫ (x³ + {c}) dx integralinin −{a} ile {a} arasındaki değeri kaçtır (şekil)?",
        "What is the value of ∫ (x³ + {c}) dx from −{a} to {a} (figure)?",
        "Wie groß ist ∫ (x³ + {c}) dx von −{a} bis {a} (Abbildung)?"),
      S(["x³ tek fonksiyondur; simetrik aralıkta integrali 0'dır.", "{c} sabitinin integrali: {c} · ({a} − (−{a})) = {c} · {=2*a}.", "Sonuç = 0 + {x} = {x}."],
        ["x³ is odd, so its integral over a symmetric interval is 0.", "The constant {c} gives {c} · ({a} − (−{a})) = {c} · {=2*a}.", "Result = 0 + {x} = {x}."],
        ["x³ ist ungerade; über ein symmetrisches Intervall ist das Integral 0.", "Die Konstante {c} ergibt {c} · ({a} − (−{a})) = {c} · {=2*a}.", "Ergebnis = 0 + {x} = {x}."])),
    // Kurgular: tek fonksiyon ve sabit, çift ve tek terim, çift fonksiyonun yarı integralinden tamamı, tek f ile sabit, x³ ile eksen arası alan
    scenarios: [
      {},
      K({ a: { min: 1, max: 6 }, k: { min: 1, max: 9 }, x: "2 * a * a * a", d1: "a * a * a", d2: "2 * a * a * a + k * a * a", d3: "3 * a * a", d4: "x + k" }, [],
        T("f(x) = 3x² + {k}x fonksiyonunun grafiği şekilde verilmiştir. f fonksiyonunun [−{a}, {a}] aralığındaki belirli integrali kaçtır?",
          "The graph of f(x) = 3x² + {k}x is shown in the figure. What is the definite integral of f over [−{a}, {a}]?",
          "Die Abbildung zeigt den Graphen von f(x) = 3x² + {k}x. Wie groß ist das bestimmte Integral von f über [−{a}, {a}]?"),
        S(["{k}x tek fonksiyondur; simetrik aralıkta katkısı 0'dır.", "3x² çift fonksiyondur: 2 · ∫ 3x² dx (0 ile {a} arası) = 2 · {a}³.", "Sonuç = {x}."],
          ["{k}x is odd, so it contributes 0 over a symmetric interval.", "3x² is even: 2 · ∫ 3x² dx from 0 to {a} = 2 · {a}³.", "Result = {x}."],
          ["{k}x ist ungerade und trägt über ein symmetrisches Intervall 0 bei.", "3x² ist gerade: 2 · ∫ 3x² dx von 0 bis {a} = 2 · {a}³.", "Ergebnis = {x}."])),
      K({ a: { min: 1, max: 9 }, m: { min: 2, max: 30 }, x: "2 * m", d1: "m", d2: "m / 2", d3: "a * m", d4: "2 * m + a" }, ["a != 2", "a * m != 2 * m + a"],
        T("f çift bir fonksiyondur ve f'nin 0 ile {a} arasındaki integrali {m} olarak veriliyor (şekil). f'nin −{a} ile {a} arasındaki integrali kaçtır?",
          "f is an even function, and its integral from 0 to {a} is {m} (figure). What is its integral from −{a} to {a}?",
          "f ist eine gerade Funktion, ihr Integral von 0 bis {a} ist {m} (Abbildung). Wie groß ist ihr Integral von −{a} bis {a}?"),
        S(["Çift fonksiyonun grafiği y eksenine göre simetriktir.", "−{a} ile 0 arasındaki integral de {m} olur.", "Toplam = 2 · {m} = {x}."],
          ["The graph of an even function is symmetric about the y-axis.", "The integral from −{a} to 0 is also {m}.", "Total = 2 · {m} = {x}."],
          ["Der Graph einer geraden Funktion ist symmetrisch zur y-Achse.", "Das Integral von −{a} bis 0 ist ebenfalls {m}.", "Gesamt = 2 · {m} = {x}."])),
      K({ a: { min: 1, max: 8 }, c: { min: 2, max: 9 }, x: "2 * a * c", d1: "a * c", d2: "0.5 * c", d3: "2 * c", d4: "x + c" }, ["a != 1"],
        T("f tek bir fonksiyon olduğuna göre ∫ (f(x) + {c}) dx integralinin −{a} ile {a} arasındaki değeri kaçtır (şekil)?",
          "If f is an odd function, what is ∫ (f(x) + {c}) dx from −{a} to {a} (figure)?",
          "Wenn f eine ungerade Funktion ist, wie groß ist ∫ (f(x) + {c}) dx von −{a} bis {a} (Abbildung)?"),
        S(["Tek fonksiyonun simetrik aralıktaki integrali 0'dır.", "Sabitin integrali: {c} · {=2*a}.", "Sonuç = {x}."],
          ["An odd function integrates to 0 over a symmetric interval.", "The constant gives {c} · {=2*a}.", "Result = {x}."],
          ["Eine ungerade Funktion ergibt über ein symmetrisches Intervall 0.", "Die Konstante ergibt {c} · {=2*a}.", "Ergebnis = {x}."])),
      K({ h: { min: 1, max: 3 }, a: "2 * h", x: "pow(a, 4) / 2", d1: "2 * pow(a, 3)", d2: "pow(a, 4) / 4", d3: "pow(a, 4)", d4: "pow(a, 3)" }, [],
        T("y = x³ eğrisi ile x ekseni arasında, x = −{a} ile x = {a} doğruları arasında kalan bölgenin alanı kaç birim karedir (şekil)?",
          "What is the area, in square units, of the region between the curve y = x³ and the x-axis from x = −{a} to x = {a} (figure)?",
          "Wie groß ist die Fläche zwischen der Kurve y = x³ und der x-Achse von x = −{a} bis x = {a}, in Flächeneinheiten (Abbildung)?"),
        S(["Alan için negatif kısmın mutlak değeri alınır; x³ tek olduğundan iki parça eşittir.", "Sağ parça: ∫ x³ dx (0 ile {a} arası) = {a}⁴ ÷ 4 = {=pow(a,4)/4}.", "Alan = 2 · {=pow(a,4)/4} = {x}."],
          ["For area take the absolute value of the negative part; since x³ is odd, the two parts are equal.", "Right part: ∫ x³ dx from 0 to {a} = {a}⁴ ÷ 4 = {=pow(a,4)/4}.", "Area = 2 · {=pow(a,4)/4} = {x}."],
          ["Für die Fläche zählt der negative Teil als Betrag; da x³ ungerade ist, sind beide Teile gleich.", "Rechter Teil: ∫ x³ dx von 0 bis {a} = {a}⁴ ÷ 4 = {=pow(a,4)/4}.", "Fläche = 2 · {=pow(a,4)/4} = {x}."]), { unit: { tr: "birim kare", en: "square units", de: "Flächeneinheiten" } }),
    ],
  });
})();
