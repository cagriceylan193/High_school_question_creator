// MATEMATİK · 10. sınıf (Maarif MAT.10.3 bölünebilme, kalan, EKOK ve asal çarpanlar): aynı kalanı veren sayılar,
// tam kare ve tam küp yapan en küçük çarpan, rakamları bilinmeyen sayılarda bölünebilme (şekilli). Kalıplar 10.
// sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kalan-tamkare-rakam.js sayıları tek tek dolaşıp koşulu dener,
// çarpanı 1'den başlayarak artırıp tam kare olup olmadığına bakar, rakamların bütün değerlerini dener.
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

  const dogru = (f, lo, hi, isaret, o) => {
    const s = f.svg(310, 110), X = (v) => 25 + (260 * (v - lo)) / (hi - lo);
    s.add(f.arrow(15, 60, 298, 60));
    s.add(f.line(X(lo), 52, X(lo), 68, "ln"), f.line(X(hi), 52, X(hi), 68, "ln"), f.text(X(lo), 86, String(lo), { size: 12, cls: "b" }), f.text(X(hi), 86, String(hi), { size: 12, cls: "b" }));
    s.add(f.line(X(lo), 60, X(hi), 60, "plot"));
    (isaret || []).forEach(([v, t]) => s.add(f.dot(X(v), 60, 3.4), f.text(X(v), 44, t, { size: 11, halo: true })));
    if (o && o.not) s.add(f.text(155, 104, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const karo = (f, a, b) => {
    const s = f.svg(310, 170), k = Math.min(120 / a, 110 / b), W = a * k, H = b * k, x0 = 155 - W / 2, y0 = 80 - H / 2;
    s.add(f.rect(x0, y0, W, H, "liq"), f.rect(x0, y0, W, H, "ln"));
    for (let i = 1; i < a; i++) s.add(f.line(x0 + i * k, y0, x0 + i * k, y0 + H, "thin"));
    for (let j = 1; j < b; j++) s.add(f.line(x0, y0 + j * k, x0 + W, y0 + j * k, "thin"));
    s.add(f.text(155, y0 + H + 18, a + " cm", { size: 12, cls: "b" }), f.text(x0 - 8, 84, b + " cm", { size: 12, cls: "b", a: "end" }));
    return s;
  };
  const rakam = (f, hane, o) => {
    const s = f.svg(310, 120), n = hane.length, w = Math.min(46, 290 / n), x0 = 155 - (n * w) / 2 + 3;
    hane.forEach((h, i) => { const bos = /[a-z]/.test(h); s.add(f.rect(x0 + i * w, 26, w - 6, 50, bos ? "liq2" : "liq"), f.rect(x0 + i * w, 26, w - 6, 50, "thin"), f.text(x0 + i * w + (w - 6) / 2, 60, h, { size: 20, cls: "b" })); });
    if (o && o.not) s.add(f.text(155, 104, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-10-kalan-ortak": [
      (v, f) => kutu(f, ["n ÷ " + v.a + " → " + L(f, "kalan ", "remainder ", "Rest ") + v.r, "n ÷ " + v.b + " → " + L(f, "kalan ", "remainder ", "Rest ") + v.r], { not: "1 ≤ n ≤ " + v.N }),
      (v, f) => kutu(f, ["n ÷ " + v.a + ",  n ÷ " + v.b + " → " + L(f, "kalan ", "remainder ", "Rest ") + v.r, L(f, "n en küçük üç basamaklı ?", "n smallest three-digit ?", "n kleinste dreistellige ?")], {}),
      (v, f) => dogru(f, v.lo, v.lo + v.L - 1, [], { not: L(f, "ceviz sayısı bu aralıkta", "number of walnuts in this range", "Zahl der Nüsse in diesem Bereich") }),
      (v, f) => kutu(f, [L(f, "gruplar " + v.a + " kişilik: " + v.dd + " eksik", "groups of " + v.a + ": " + v.dd + " short", v.a + "er-Gruppen: " + v.dd + " fehlen"), L(f, "gruplar " + v.b + " kişilik: " + v.dd + " eksik", "groups of " + v.b + ": " + v.dd + " short", v.b + "er-Gruppen: " + v.dd + " fehlen")], {}),
      (v, f) => kutu(f, [L(f, "bölenler: " + v.p + ", " + v.q + ", " + v.t, "divisors: " + v.p + ", " + v.q + ", " + v.t, "Teiler: " + v.p + ", " + v.q + ", " + v.t), L(f, "her birinde kalan " + v.r, "remainder " + v.r + " each time", "jeweils Rest " + v.r)], {}),
    ],
    "mat-10-tamkare-carpan": [
      (v, f) => kutu(f, [v.n + " · k = m²", L(f, "k en küçük pozitif tam sayı", "k least positive integer", "k kleinste positive ganze Zahl")], {}),
      (v, f) => kutu(f, [L(f, "küp kutu: V = " + v.n + " · k cm³", "cube box: V = " + v.n + " · k cm³", "Würfel: V = " + v.n + " · k cm³"), L(f, "kenar tam sayı (cm)", "edge a whole number (cm)", "Kante ganzzahlig (cm)")], {}),
      (v, f) => kutu(f, ["m² ÷ " + v.a + ",  m² ÷ " + v.b, L(f, "m² en küçük ?", "least m² ?", "kleinstes m² ?")], {}),
      (v, f) => kutu(f, ["n = 2^" + v.p + " · 3^" + v.q, L(f, "tam kare bölenler ?", "perfect-square divisors ?", "Quadratzahl-Teiler ?")], {}),
      (v, f) => kutu(f, ["√(" + v.n + " · k)", L(f, "tam sayı, k iki basamaklı", "integer, k two-digit", "ganzzahlig, k zweistellig")], {}),
    ],
    "mat-10-rakam-bolunme": [
      (v, f) => rakam(f, [String(v.p), "a", String(v.q), "b"], { not: L(f, "5 ve 9 ile bölünebilir", "divisible by 5 and 9", "teilbar durch 5 und 9") }),
      (v, f) => rakam(f, [String(v.p), "a", String(v.q), "4"], { not: L(f, "3 ve 4 ile bölünebilir", "divisible by 3 and 4", "teilbar durch 3 und 4") }),
      (v, f) => rakam(f, [String(v.p), "a", String(v.q), "a"], { not: L(f, "11 ile bölünebilir", "divisible by 11", "teilbar durch 11") }),
      (v, f) => rakam(f, ["a", "b", "c", "−", "c", "b", "a"], { not: "= " + v.D }),
      (v, f) => rakam(f, ["a", "b", String(v.q)], { not: L(f, "6 ile bölünebilir, rakamlar farklı", "divisible by 6, distinct digits", "teilbar durch 6, verschiedene Ziffern") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Aynı kalanı veren sayılar ----------
  const IKI = { a: "pick(j, 4, 6, 6, 4, 8, 9, 6, 10)", b: "pick(j, 6, 8, 9, 10, 12, 12, 10, 15)", L: "pick(j, 12, 24, 18, 20, 24, 36, 30, 30)" };
  add({
    id: "mat-10-kalan-ortak", topic: "mat-sayilar", level: 2,
    ...K({ j: { min: 1, max: 8 }, ...IKI, r: { min: 1, max: 5 }, N: { min: 100, max: 400 }, x: "floor((N - r) / L) + 1", d1: "floor(N / L)", d2: "floor(N / a)", d3: "x + 1", d4: "L" }, ["r < a"],
      T("1 ile {N} arasındaki (ikisi de dahil) kaç sayı hem {a} ile hem de {b} ile bölündüğünde {r} kalanını verir (şekil)?",
        "How many numbers from 1 to {N} (inclusive) leave remainder {r} when divided by {a} and also when divided by {b} (figure)?",
        "Wie viele Zahlen von 1 bis {N} (einschließlich) lassen bei Division durch {a} und auch durch {b} den Rest {r} (Abbildung)?"),
      S(["n − {r} sayısı hem {a} hem {b} ile bölünür, yani EKOK({a}, {b}) = {L} ile bölünür.", "n = {r}, {=r+L}, {=r+2*L}, … biçimindedir.", "{r} + {L} · k ≤ {N} ⇒ k = 0, 1, …, {=floor((N-r)/L)}; {x} sayı."],
        ["n − {r} is divisible by {a} and by {b}, so by lcm({a}, {b}) = {L}.", "n = {r}, {=r+L}, {=r+2*L}, …", "{r} + {L} · k ≤ {N} ⇒ k = 0, 1, …, {=floor((N-r)/L)}; {x} numbers."],
        ["n − {r} ist durch {a} und durch {b} teilbar, also durch kgV({a}, {b}) = {L}.", "n = {r}, {=r+L}, {=r+2*L}, …", "{r} + {L} · k ≤ {N} ⇒ k = 0, 1, …, {=floor((N-r)/L)}; {x} Zahlen."])),
    // Kurgular: aralıkta aynı kalanı veren sayıların adedi, bu özellikte en küçük üç basamaklı sayı, belirli aralıkta tek çözümlü ceviz sayısı, gruplara bölünürken aynı sayıda eksik kalan, üç bölende aynı kalan veren en küçük iki basamaklı sayı
    scenarios: [
      {},
      K({ j: { min: 1, max: 8 }, ...IKI, r: { min: 1, max: 5 }, x: "r + L * ceil((100 - r) / L)", d1: "100 + r", d2: "L + r", d3: "x + L", d4: "x - 1" }, ["r < a"],
        T("{a} ile bölündüğünde de {b} ile bölündüğünde de {r} kalanını veren en küçük üç basamaklı sayı kaçtır (şekil)?",
          "What is the smallest three-digit number that leaves remainder {r} when divided by {a} and when divided by {b} (figure)?",
          "Welches ist die kleinste dreistellige Zahl, die bei Division durch {a} und durch {b} den Rest {r} lässt (Abbildung)?"),
        S(["Böyle sayılar EKOK({a}, {b}) = {L} ile bölündüğünde {r} kalanını verir: {L} · k + {r}.", "{L} · k + {r} ≥ 100 için en küçük k = {=ceil((100-r)/L)}.", "{L} · {=ceil((100-r)/L)} + {r} = {x}."],
          ["Such numbers leave remainder {r} on division by lcm({a}, {b}) = {L}: {L} · k + {r}.", "For {L} · k + {r} ≥ 100 the least k is {=ceil((100-r)/L)}.", "{L} · {=ceil((100-r)/L)} + {r} = {x}."],
          ["Solche Zahlen lassen bei Division durch kgV({a}, {b}) = {L} den Rest {r}: {L} · k + {r}.", "Für {L} · k + {r} ≥ 100 ist das kleinste k = {=ceil((100-r)/L)}.", "{L} · {=ceil((100-r)/L)} + {r} = {x}."])),
      K({ j: { min: 1, max: 8 }, ...IKI, r: { min: 1, max: 5 }, lo: { min: 40, max: 150 }, x: "lo + ((r - lo) % L + L) % L", d1: "x + L", d2: "x - 1", d3: "L + r", d4: "x + a" }, ["r < a", "d2 >= lo"],
        T("Bir torbadaki cevizler {a} ceviz içeren gruplara ayrıldığında da {b} ceviz içeren gruplara ayrıldığında da {r} ceviz artıyor. Ceviz sayısı {lo} ile {=lo+L-1} arasında (ikisi de dahil) olduğuna göre torbada kaç ceviz vardır (şekil)?",
          "Walnuts in a bag counted in groups of {a} leave {r} over, and in groups of {b} also leave {r}. If there are between {lo} and {=lo+L-1} walnuts (inclusive), how many are there (figure)?",
          "Nüsse in einem Beutel, in Gruppen zu {a} gezählt, lassen {r} übrig, in Gruppen zu {b} ebenfalls {r}. Es sind zwischen {lo} und {=lo+L-1} Nüsse (einschließlich). Wie viele sind es (Abbildung)?"),
        S(["Ceviz sayısı n için n − {r}, EKOK({a}, {b}) = {L} ile bölünür.", "Ardışık {L} sayının içinde böyle tek bir sayı vardır.", "{lo} ≤ {L} · k + {r} ≤ {=lo+L-1} ⇒ n = {x}."],
          ["For n walnuts, n − {r} is divisible by lcm({a}, {b}) = {L}.", "Any {L} consecutive numbers contain exactly one such number.", "{lo} ≤ {L} · k + {r} ≤ {=lo+L-1} ⇒ n = {x}."],
          ["Für n Nüsse ist n − {r} durch kgV({a}, {b}) = {L} teilbar.", "In {L} aufeinanderfolgenden Zahlen gibt es genau eine solche Zahl.", "{lo} ≤ {L} · k + {r} ≤ {=lo+L-1} ⇒ n = {x}."])),
      K({ j: { min: 1, max: 8 }, ...IKI, dd: { min: 1, max: 5 }, x: "L - dd", d1: "L", d2: "L + dd", d3: "a * b - dd", d4: "x + a" }, ["dd < a"],
        T("Bir spor salonundaki öğrenciler {a} kişilik gruplara ayrılınca da {b} kişilik gruplara ayrılınca da son grubu tamamlamak için {dd} öğrenci eksik kalıyor (şekil). Salonda en az kaç öğrenci vardır?",
          "Students in a gym are split into groups of {a}, and also into groups of {b}; each time {dd} more students would be needed to fill the last group (figure). What is the least number of students?",
          "Schüler in einer Halle werden in Gruppen zu {a} und auch zu {b} eingeteilt; jedes Mal fehlen {dd} Schüler, um die letzte Gruppe zu füllen (Abbildung). Wie viele Schüler sind es mindestens?"),
        S(["Öğrenci sayısı n ise n + {dd} hem {a} hem {b} ile bölünür.", "n + {dd}, EKOK({a}, {b}) = {L} sayısının katıdır.", "En küçük: n + {dd} = {L} ⇒ n = {x}."],
          ["With n students, n + {dd} is divisible by {a} and by {b}.", "So n + {dd} is a multiple of lcm({a}, {b}) = {L}.", "Least: n + {dd} = {L} ⇒ n = {x}."],
          ["Bei n Schülern ist n + {dd} durch {a} und {b} teilbar.", "Also ist n + {dd} ein Vielfaches von kgV({a}, {b}) = {L}.", "Kleinstes: n + {dd} = {L} ⇒ n = {x}."])),
      K({ j: { min: 1, max: 6 }, p: "pick(j, 3, 2, 4, 3, 2, 3)", q: "pick(j, 4, 3, 5, 5, 5, 4)", t: "pick(j, 5, 5, 6, 6, 7, 7)", L: "pick(j, 60, 30, 60, 30, 70, 84)", r: { min: 1, max: 3 }, x: "L + r", d1: "L", d2: "x + L", d3: "L - r", d4: "p * q * t + r" }, ["r < p"],
        T("{p}, {q} ve {t} ile bölündüğünde her seferinde {r} kalanını veren en küçük iki basamaklı sayı kaçtır (şekil)?",
          "What is the smallest two-digit number that leaves remainder {r} when divided by {p}, by {q} and by {t} (figure)?",
          "Welches ist die kleinste zweistellige Zahl, die bei Division durch {p}, {q} und {t} jeweils den Rest {r} lässt (Abbildung)?"),
        S(["n − {r} sayısı {p}, {q} ve {t} ile bölünür: EKOK = {L}.", "n = {r}, {=L+r}, {=2*L+r}, …", "{r} iki basamaklı değildir; en küçük iki basamaklı {x}."],
          ["n − {r} is divisible by {p}, {q} and {t}: lcm = {L}.", "n = {r}, {=L+r}, {=2*L+r}, …", "{r} is not two-digit; the smallest two-digit one is {x}."],
          ["n − {r} ist durch {p}, {q} und {t} teilbar: kgV = {L}.", "n = {r}, {=L+r}, {=2*L+r}, …", "{r} ist nicht zweistellig; die kleinste zweistellige ist {x}."])),
    ],
  });

  // ---------- 2) Tam kare ve tam küp yapan çarpan ----------
  add({
    id: "mat-10-tamkare-carpan", topic: "mat-sayilar", level: 2,
    ...K({ j: { min: 1, max: 16 }, n: "pick(j, 72, 50, 108, 90, 98, 180, 200, 147, 75, 245, 12, 18, 45, 20, 28, 63)", x: "pick(j, 2, 2, 3, 10, 2, 5, 2, 3, 3, 5, 3, 2, 5, 5, 7, 7)", d1: "x + 1", d2: "2 * x", d3: "sqrt(n * x)", d4: "x * x" }, [],
      T("{n} · k çarpımının bir tam sayının karesi olması için k pozitif tam sayısı en az kaç olmalıdır (şekil)?",
        "For {n} · k to be the square of an integer, what is the least positive integer k (figure)?",
        "Wie groß muss die positive ganze Zahl k mindestens sein, damit {n} · k das Quadrat einer ganzen Zahl ist (Abbildung)?"),
      S(["{n} asal çarpanlarına ayrılır.", "Tam karede her asal çarpanın üssü çift olmalı; tek üslü asallar bir kez daha çarpılır.", "k = {x}; {n} · {x} = {=n*x} = {d3}²."],
        ["Factor {n} into primes.", "In a perfect square every prime has an even exponent; multiply once more by each prime with an odd exponent.", "k = {x}; {n} · {x} = {=n*x} = {d3}²."],
        ["{n} in Primfaktoren zerlegen.", "In einer Quadratzahl hat jede Primzahl einen geraden Exponenten; jede Primzahl mit ungeradem Exponenten noch einmal multiplizieren.", "k = {x}; {n} · {x} = {=n*x} = {d3}²."])),
    // Kurgular: tam kare yapan en küçük çarpan, tam küp yapan en küçük çarpan, iki sayının katı olan en küçük tam kare, tam kare bölen sayısı, karekökü tam sayı yapan en küçük iki basamaklı çarpan
    scenarios: [
      {},
      K({ j: { min: 1, max: 10 }, n: "pick(j, 12, 18, 24, 40, 54, 72, 50, 16, 45, 75)", x: "pick(j, 18, 12, 9, 25, 4, 3, 20, 4, 75, 45)", d1: "x + 1", d2: "2 * x", d3: "x * 3", d4: "n" }, [],
        T("Hacmi {n} · k cm³ olan küp biçiminde bir kutu yapılacak. Kutunun bir kenarının uzunluğu tam sayı (cm) olsun diye k pozitif tam sayısı en az kaç seçilmelidir (şekil)?",
          "A cube-shaped box of volume {n} · k cm³ is to be made. For its edge to be a whole number of cm, what is the least positive integer k (figure)?",
          "Eine würfelförmige Schachtel mit Volumen {n} · k cm³ soll gebaut werden. Damit die Kante eine ganze Zahl von cm ist: Wie groß muss die positive ganze Zahl k mindestens sein (Abbildung)?"),
        S(["{n} asal çarpanlarına ayrılır.", "Tam küpte her asalın üssü 3'ün katı olmalı; eksik üsler tamamlanır.", "En küçük k = {x}; {n} · {x} = {=n*x} = {=round(pow(n*x, 1/3))}³."],
          ["Factor {n} into primes.", "In a perfect cube every exponent is a multiple of 3; fill up the missing exponents.", "Least k = {x}; {n} · {x} = {=n*x} = {=round(pow(n*x, 1/3))}³."],
          ["{n} in Primfaktoren zerlegen.", "In einer Kubikzahl ist jeder Exponent ein Vielfaches von 3; fehlende Exponenten ergänzen.", "Kleinstes k = {x}; {n} · {x} = {=n*x} = {=round(pow(n*x, 1/3))}³."])),
      K({ j: { min: 1, max: 10 }, a: "pick(j, 4, 6, 8, 9, 6, 10, 12, 5, 6, 3)", b: "pick(j, 6, 10, 12, 12, 15, 12, 18, 8, 8, 8)", s: "lcm(a, b)", x: "pick(j, 36, 900, 144, 36, 900, 900, 36, 400, 144, 144)", d1: "s", d2: "s * s", d3: "a * b", d4: "x + s" }, [],
        T("Hem {a} hem de {b} ile tam bölünebilen en küçük tam kare sayı kaçtır (şekil)?",
          "What is the smallest perfect square divisible by both {a} and {b} (figure)?",
          "Welches ist die kleinste Quadratzahl, die durch {a} und durch {b} teilbar ist (Abbildung)?"),
        S(["Sayı EKOK({a}, {b}) = {s} sayısının katı olmalı.", "{s} asal çarpanlarına ayrılır; tek üslü asallar bir kez daha çarpılarak üsler çift yapılır.", "En küçük tam kare {x} = {=sqrt(x)}²."],
          ["The number must be a multiple of lcm({a}, {b}) = {s}.", "Factor {s}; multiply once more by each prime with an odd exponent so all exponents are even.", "The smallest square is {x} = {=sqrt(x)}²."],
          ["Die Zahl muss ein Vielfaches von kgV({a}, {b}) = {s} sein.", "{s} zerlegen; jede Primzahl mit ungeradem Exponenten noch einmal multiplizieren, damit alle Exponenten gerade sind.", "Die kleinste Quadratzahl ist {x} = {=sqrt(x)}²."])),
      K({ p: { min: 1, max: 8 }, q: { min: 1, max: 8 }, x: "(floor(p / 2) + 1) * (floor(q / 2) + 1)", d1: "(p + 1) * (q + 1)", d2: "floor(p / 2) + floor(q / 2)", d3: "x + 1", d4: "p * q" }, ["p + q >= 4"],
        T("n = 2^{p} · 3^{q} sayısının pozitif bölenlerinden kaç tanesi bir tam sayının karesidir (şekil)?",
          "How many positive divisors of n = 2^{p} · 3^{q} are perfect squares (figure)?",
          "Wie viele positive Teiler von n = 2^{p} · 3^{q} sind Quadratzahlen (Abbildung)?"),
        S(["Bölen 2^i · 3^j biçimindedir (0 ≤ i ≤ {p}, 0 ≤ j ≤ {q}).", "Tam kare için i ve j çift: i için {=floor(p/2)+1}, j için {=floor(q/2)+1} seçenek.", "{=floor(p/2)+1} · {=floor(q/2)+1} = {x}."],
          ["A divisor is 2^i · 3^j (0 ≤ i ≤ {p}, 0 ≤ j ≤ {q}).", "A square needs i and j even: {=floor(p/2)+1} choices for i, {=floor(q/2)+1} for j.", "{=floor(p/2)+1} · {=floor(q/2)+1} = {x}."],
          ["Ein Teiler ist 2^i · 3^j (0 ≤ i ≤ {p}, 0 ≤ j ≤ {q}).", "Für ein Quadrat sind i und j gerade: {=floor(p/2)+1} Möglichkeiten für i, {=floor(q/2)+1} für j.", "{=floor(p/2)+1} · {=floor(q/2)+1} = {x}."])),
      K({ j: { min: 1, max: 16 }, n: "pick(j, 72, 50, 108, 90, 98, 180, 200, 147, 75, 245, 12, 18, 45, 20, 28, 63)", s: "pick(j, 2, 2, 3, 10, 2, 5, 2, 3, 3, 5, 3, 2, 5, 5, 7, 7)", x: "s * pow(ceil(sqrt(10 / s)), 2)", d1: "s", d2: "x + s", d3: "10", d4: "2 * x" }, [],
        T("√({n} · k) bir tam sayı olacak biçimde k iki basamaklı bir doğal sayıdır (şekil). k en az kaçtır?",
          "k is a two-digit whole number such that √({n} · k) is an integer (figure). What is the least k?",
          "k ist eine zweistellige natürliche Zahl, sodass √({n} · k) ganzzahlig ist (Abbildung). Wie groß ist k mindestens?"),
        S(["{n} · k tam kare olmalı; en küçük çarpan {s}.", "Uygun k değerleri {s} · m² biçimindedir: {s}, {=4*s}, {=9*s}, …", "İki basamaklı en küçüğü {x}."],
          ["{n} · k must be a perfect square; the least factor is {s}.", "Suitable k are {s} · m²: {s}, {=4*s}, {=9*s}, …", "The least two-digit one is {x}."],
          ["{n} · k muss eine Quadratzahl sein; der kleinste Faktor ist {s}.", "Geeignete k sind {s} · m²: {s}, {=4*s}, {=9*s}, …", "Die kleinste zweistellige ist {x}."])),
    ],
  });

  // ---------- 3) Rakamları bilinmeyen sayıda bölünebilme ----------
  add({
    id: "mat-10-rakam-bolunme", topic: "mat-sayilar", level: 3,
    ...K({ p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, a0: "(9 - (p + q) % 9) % 9", a1: "(9 - (p + q + 5) % 9) % 9", x: "a0 + if(a0 == 0, 9, 0) + a1 + if(a1 == 0, 9, 0)", d1: "x + 2", d2: "x + 9", d3: "max(a0, a1)", d4: "x + 1" }, [],
      T("Dört basamaklı {p}a{q}b sayısı 5 ile ve 9 ile tam bölünebiliyor (şekil). a rakamının alabileceği değerlerin toplamı kaçtır?",
        "The four-digit number {p}a{q}b is divisible by 5 and by 9 (figure). What is the sum of all possible values of the digit a?",
        "Die vierstellige Zahl {p}a{q}b ist durch 5 und durch 9 teilbar (Abbildung). Wie groß ist die Summe aller möglichen Werte der Ziffer a?"),
      S(["5 ile bölünebilme: b = 0 ya da b = 5.", "9 ile bölünebilme: {p} + a + {q} + b toplamı 9'un katı.", "b = 0 için a = {a0}{if:a0 == 0| ya da 9|}, b = 5 için a = {a1}{if:a1 == 0| ya da 9|}; toplam {x}."],
        ["Divisible by 5: b = 0 or b = 5.", "Divisible by 9: {p} + a + {q} + b is a multiple of 9.", "b = 0 gives a = {a0}{if:a0 == 0| or 9|}, b = 5 gives a = {a1}{if:a1 == 0| or 9|}; sum {x}."],
        ["Teilbar durch 5: b = 0 oder b = 5.", "Teilbar durch 9: {p} + a + {q} + b ist ein Vielfaches von 9.", "b = 0 ergibt a = {a0}{if:a0 == 0| oder 9|}, b = 5 ergibt a = {a1}{if:a1 == 0| oder 9|}; Summe {x}."])),
    // Kurgular: 5 ve 9 ile bölünebilmede rakam toplamı, 3 ve 4 ile bölünebilen en büyük sayı, 11 ile bölünebilmede tekrar eden rakam, ters sıralı sayılar farkından rakam farkı, 6 ile bölünebilen rakamları farklı en büyük üç basamaklı sayı
    scenarios: [
      {},
      K({ p: { min: 1, max: 9 }, i: { min: 0, max: 4 }, q: "2 * i", c: "(3 - (p + q + 4) % 3) % 3", am: "pick(c + 1, 9, 7, 8)", x: "1000 * p + 100 * am + 10 * q + 4", d1: "x - 300", d2: "x - 100", d3: "x - 200", d4: "1000 * p + 10 * q + 4" }, [],
        T("Dört basamaklı {p}a{q}4 sayısı 3 ile ve 4 ile tam bölünebiliyor (şekil). Bu sayının alabileceği en büyük değer kaçtır?",
          "The four-digit number {p}a{q}4 is divisible by 3 and by 4 (figure). What is its greatest possible value?",
          "Die vierstellige Zahl {p}a{q}4 ist durch 3 und durch 4 teilbar (Abbildung). Wie groß ist ihr größtmöglicher Wert?"),
        S(["Son iki basamak {q}4, 4'ün katıdır; 4 ile bölünebilme her a için sağlanır.", "3 ile bölünebilme: {p} + a + {q} + 4 toplamı 3'ün katı olmalı.", "En büyük uygun a = {am}; sayı {x}."],
          ["The last two digits {q}4 form a multiple of 4, so divisibility by 4 holds for every a.", "Divisible by 3: {p} + a + {q} + 4 must be a multiple of 3.", "The largest suitable a is {am}; the number is {x}."],
          ["Die letzten beiden Ziffern {q}4 bilden ein Vielfaches von 4; die Teilbarkeit durch 4 gilt für jedes a.", "Teilbar durch 3: {p} + a + {q} + 4 muss ein Vielfaches von 3 sein.", "Das größte passende a ist {am}; die Zahl ist {x}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, x: "((p + q) * 6) % 11", d1: "(p + q) % 10", d2: "x + 1", d3: "11 - x", d4: "abs(p - q) + 1" }, ["x >= 1", "x <= 9", "d1 > 0"],
        T("Dört basamaklı {p}a{q}a sayısı 11 ile tam bölünebiliyor (şekil). a rakamı kaçtır?",
          "The four-digit number {p}a{q}a is divisible by 11 (figure). What is the digit a?",
          "Die vierstellige Zahl {p}a{q}a ist durch 11 teilbar (Abbildung). Welche Ziffer ist a?"),
        S(["11 ile bölünebilmede basamaklar sağdan başlayarak +, −, +, − işaretleriyle toplanır: a − {q} + a − {p}.", "2a − {=p+q} toplamı 11'in katı olmalı.", "a rakamları denenince a = {x}."],
          ["For 11, add the digits from the right with signs +, −, +, −: a − {q} + a − {p}.", "2a − {=p+q} must be a multiple of 11.", "Trying the digits gives a = {x}."],
          ["Für 11 die Ziffern von rechts mit +, −, +, − addieren: a − {q} + a − {p}.", "2a − {=p+q} muss ein Vielfaches von 11 sein.", "Probieren der Ziffern ergibt a = {x}."])),
      K({ m: { min: 1, max: 8 }, D: "99 * m", x: "m", d1: "11 * m", d2: "m + 1", d3: "9 * m", d4: "2 * m + 1" }, [],
        T("Üç basamaklı abc sayısından, rakamları ters sırada yazılınca oluşan cba sayısı çıkarılınca {D} bulunuyor (şekil). a − c kaçtır?",
          "Subtracting cba, the number with the digits of the three-digit number abc reversed, from abc gives {D} (figure). What is a − c?",
          "Zieht man von der dreistelligen Zahl abc die Zahl cba mit umgekehrter Ziffernfolge ab, erhält man {D} (Abbildung). Wie groß ist a − c?"),
        S(["abc = 100a + 10b + c ve cba = 100c + 10b + a.", "Fark 99a − 99c = 99 · (a − c).", "99 · (a − c) = {D} ⇒ a − c = {x}."],
          ["abc = 100a + 10b + c and cba = 100c + 10b + a.", "The difference is 99a − 99c = 99 · (a − c).", "99 · (a − c) = {D} ⇒ a − c = {x}."],
          ["abc = 100a + 10b + c und cba = 100c + 10b + a.", "Die Differenz ist 99a − 99c = 99 · (a − c).", "99 · (a − c) = {D} ⇒ a − c = {x}."])),
      K({ j: { min: 1, max: 5 }, q: "pick(j, 0, 2, 4, 6, 8)", x: "pick(j, 960, 972, 984, 936, 978)", d1: "x + 6", d2: "x - 6", d3: "x - 30", d4: "x + 12" }, [],
        T("Rakamları birbirinden farklı, birler basamağı {q} olan ab{q} üç basamaklı sayısı 6 ile tam bölünebiliyor (şekil). Bu sayının alabileceği en büyük değer kaçtır?",
          "The three-digit number ab{q} has distinct digits, units digit {q}, and is divisible by 6 (figure). What is its greatest possible value?",
          "Die dreistellige Zahl ab{q} hat verschiedene Ziffern, die Einerziffer {q} und ist durch 6 teilbar (Abbildung). Wie groß ist ihr größtmöglicher Wert?"),
        S(["Birler basamağı çift olduğundan 2 ile bölünebilme sağlanır; 3 ile bölünebilme için a + b + {q} toplamı 3'ün katı olmalı.", "Sayı en büyük olsun diye önce a, sonra b büyük seçilir; rakamlar farklı kalmalı.", "En büyük sayı {x}."],
          ["The units digit is even, so divisibility by 2 holds; for 3, a + b + {q} must be a multiple of 3.", "To make it largest choose a first, then b, as large as possible with distinct digits.", "The greatest number is {x}."],
          ["Die Einerziffer ist gerade, also gilt die Teilbarkeit durch 2; für 3 muss a + b + {q} ein Vielfaches von 3 sein.", "Für die größte Zahl zuerst a, dann b möglichst groß wählen, mit verschiedenen Ziffern.", "Die größte Zahl ist {x}."])),
    ],
  });
})();
