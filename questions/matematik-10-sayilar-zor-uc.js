// MATEMATİK · 10. sınıf (Maarif MAT.10.3 sayılar: asal çarpanlar ve bölenler; EBOB, EKOK, aralarında asal;
// bölünebilme), zor düzey: EBOB ve EKOK'u verilen sayı çiftleri, asal çarpan kuvvetlerinden bölen sayıları ve
// bölen toplamları, tam kare ve tam küp yapma, faktöriyeldeki asal çarpan kuvvetleri (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-sayilar-zor-uc.js sayı çiftlerini ve bölenleri tek tek
// dener, EBOB'u Öklid algoritmasıyla bulur, faktöriyelleri büyük tamsayılarla çarpıp asal çarpanlara böler.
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
  // çarpan ağacı: kök N, sol yapraklar asal
  const carpanAgaci = (f, N, sol, sag, not, renk = true) => {
    const s = f.svg(310, not ? 212 : 194), R = 20;
    const dug = (x, y, m, asal) => s.add(f.circle(x, y, R, asal ? "liq2" : "liq"), f.circle(x, y, R, "thin"), f.text(x, y + 4, String(m), { size: 11, cls: "b" }));
    const kol = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.hypot(dx, dy); s.add(f.line(a[0] + (dx * R) / u, a[1] + (dy * R) / u, b[0] - (dx * R) / u, b[1] - (dy * R) / u, "ln")); };
    const P0 = [155, 30], P1 = [100, 88], P2 = [210, 88], P3 = [160, 150], P4 = [260, 150];
    kol(P0, P1); kol(P0, P2); kol(P2, P3); kol(P2, P4);
    dug(...P0, N, false); dug(...P1, sol, renk); dug(...P2, sag[0], false); dug(...P3, sag[1], renk); dug(...P4, sag[2], renk);
    if (not) s.add(f.text(155, 204, not, { size: 11, cls: "mut" }));
    return s;
  };
  // rakam kutuları
  const rakamlar = (f, R, not) => {
    const n = R.length, w = 40, x0 = 155 - (n * w) / 2, s = f.svg(310, not ? 110 : 90);
    R.forEach((r, i) => s.add(f.rect(x0 + i * w, 24, w, 44, r === "a" ? "liq2" : "liq"), f.rect(x0 + i * w, 24, w, 44, "thin"), f.text(x0 + i * w + w / 2, 53, String(r), { size: 18, cls: "b" })));
    if (not) s.add(f.text(155, 96, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sayı doğrusu üzerinde aralık
  const aralik = (f, A, B, not) => {
    const s = f.svg(310, not ? 104 : 86);
    s.add(f.line(20, 50, 290, 50, "ln"), f.line(60, 50, 250, 50, "plot"), f.circle(60, 50, 5, "liq2"), f.circle(250, 50, 5, "liq2"), f.circle(60, 50, 5, "thin"), f.circle(250, 50, 5, "thin"), f.text(60, 74, String(A), { size: 12, cls: "b" }), f.text(250, 74, String(B), { size: 12, cls: "b" }));
    if (not) s.add(f.text(155, 96, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-ebob-ekok-cift-zor": [
      (v, f) => kutu(f, [L(f, "EBOB(a, b) = ", "gcd(a, b) = ", "ggT(a, b) = ") + v.g, L(f, "EKOK(a, b) = ", "lcm(a, b) = ", "kgV(a, b) = ") + v.g * v.m * v.n, "a + b = " + v.g * (v.m + v.n)]),
      (v, f) => kutu(f, [L(f, "EBOB(a, b) = ", "gcd(a, b) = ", "ggT(a, b) = ") + v.g, L(f, "EKOK(a, b) = ", "lcm(a, b) = ", "kgV(a, b) = ") + v.g * v.p * v.q, L(f, "a ve b pozitif tam sayı", "a and b positive integers", "a und b positive ganze Zahlen")]),
      (v, f) => kutu(f, ["a · b = " + v.g * v.g * v.m * v.n, L(f, "EBOB(a, b) = ", "gcd(a, b) = ", "ggT(a, b) = ") + v.g]),
      (v, f) => kutu(f, ["a + b = " + v.g * v.s, L(f, "EBOB(a, b) = ", "gcd(a, b) = ", "ggT(a, b) = ") + v.g, L(f, "a · b en büyük olsun", "make a · b as large as possible", "a · b möglichst groß")]),
      (v, f) => kutu(f, ["a = 2^" + v.p + " · 3^" + v.q, "b = 2^" + v.r + " · 3^" + v.s, L(f, "EKOK / EBOB", "lcm / gcd", "kgV / ggT")]),
    ],
    "mat-10-bolen-ileri-zor": [
      (v, f) => kutu(f, ["N = 2^" + v.a + " · 3^" + v.b + " · 5^" + v.c, L(f, "6'nın katı olan bölenler", "divisors that are multiples of 6", "Teiler, die Vielfache von 6 sind")]),
      (v, f) => kutu(f, ["N = " + Math.pow(2, v.a) * Math.pow(3, v.b), L(f, "pozitif bölenlerin toplamı", "sum of the positive divisors", "Summe der positiven Teiler")]),
      (v, f) => kutu(f, ["N = " + v.N, L(f, "N² sayısının bölenleri", "divisors of N²", "Teiler von N²")]),
      (v, f) => kutu(f, ["N = 2^" + v.a + " · 3^k", L(f, v.D + " pozitif böleni var", "has " + v.D + " positive divisors", "hat " + v.D + " positive Teiler")]),
      (v, f) => kutu(f, ["N = " + v.p + "^" + v.a, L(f, "bütün pozitif bölenlerin çarpımı = " + v.p + "^k", "product of all positive divisors = " + v.p + "^k", "Produkt aller positiven Teiler = " + v.p + "^k")]),
    ],
    "mat-10-kuvvet-bolunme-zor": [
      (v, f) => kutu(f, ["m = " + v.m, L(f, "alan = m · k", "area = m · k", "Fläche = m · k")]),
      (v, f) => kutu(f, ["m = " + v.m, "∛(m · k) ∈ ℕ"]),
      (v, f) => kutu(f, [v.n + "! = 1 · 2 · 3 · … · " + v.n, L(f, "sondaki sıfırlar", "trailing zeros", "Endnullen")]),
      (v, f) => kutu(f, [v.n + "!", L(f, "sonuç tek olana kadar 2 ile bölünür", "divided by 2 until the result is odd", "durch 2 geteilt, bis es ungerade ist")]),
      (v, f) => kutu(f, ["P = " + (v.m + 1) + " · " + (v.m + 2) + " · … · " + v.n, L(f, "3^e ile bölünür", "divisible by 3^e", "durch 3^e teilbar")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const MN = { im: { min: 1, max: 10 }, m: "pick(im, 1, 2, 3, 3, 4, 2, 5, 3, 4, 5)", n: "pick(im, 2, 3, 4, 5, 5, 5, 6, 7, 7, 7)" };
  // ---------- 1) EBOB ve EKOK'u verilen sayı çiftleri ----------
  add({
    id: "mat-10-ebob-ekok-cift-zor", topic: "mat-sayilar", level: 3,
    ...K({ ...MN, g: { min: 2, max: 12 }, x: "g * (n - m)", d1: "g * m * n", d2: "g * (m + n)", d3: "g * n * n", d4: "n - m" }, [],
      T("Şekildeki koşulları sağlayan a ve b pozitif tam sayıları için |a − b| kaçtır?",
        "For the positive integers a and b satisfying the conditions in the figure, what is |a − b|?",
        "Wie groß ist |a − b| für die positiven ganzen Zahlen a und b mit den Bedingungen der Abbildung?"),
      S(["a = {g}m, b = {g}n yazılır; m ile n aralarında asaldır ve EKOK = {g} · m · n olduğundan m · n = {=m*n}.", "a + b = {=g*(m+n)} olduğundan m + n = {=m+n}; toplamı {=m+n}, çarpımı {=m*n} olan sayılar {m} ve {n}.", "|a − b| = {g} · {=n-m} = {x}."],
        ["Write a = {g}m, b = {g}n with m and n coprime; since lcm = {g} · m · n, m · n = {=m*n}.", "Since a + b = {=g*(m+n)}, m + n = {=m+n}; the numbers with sum {=m+n} and product {=m*n} are {m} and {n}.", "|a − b| = {g} · {=n-m} = {x}."],
        ["Setze a = {g}m, b = {g}n mit teilerfremden m, n; wegen kgV = {g} · m · n ist m · n = {=m*n}.", "Wegen a + b = {=g*(m+n)} ist m + n = {=m+n}; Summe {=m+n} und Produkt {=m*n} haben {m} und {n}.", "|a − b| = {g} · {=n-m} = {x}."])),
    // Kurgular: EBOB, EKOK ve toplamdan farkın mutlak değeri, iki asal çarpanlı oranda en küçük toplam, çarpım ve EBOB'dan EKOK − EBOB, toplam ve EBOB sabitken en büyük çarpım, asal kuvvetlerden EKOK / EBOB oranı
    scenarios: [
      {},
      K({ ip: { min: 1, max: 6 }, p: "pick(ip, 2, 2, 3, 2, 3, 5)", q: "pick(ip, 3, 5, 5, 7, 7, 7)", g: { min: 2, max: 9 }, x: "g * (p + q)", d1: "g * (1 + p * q)", d2: "g * p * q", d3: "p + q", d4: "g * g * (p + q)" }, [],
        T("EBOB ve EKOK değerleri şekilde verilen a ve b sayıları için a + b toplamının alabileceği en küçük değer kaçtır?",
          "For numbers a and b with the gcd and lcm in the figure, what is the smallest possible value of a + b?",
          "Welcher ist der kleinstmögliche Wert von a + b für Zahlen a und b mit ggT und kgV der Abbildung?"),
        S(["a = {g}m, b = {g}n; m ile n aralarında asal ve m · n = {=p*q}.", "Uygun çiftler (1, {=p*q}) ve ({p}, {q}); toplamları {=1+p*q} ve {=p+q}.", "En küçük a + b = {g} · {=p+q} = {x}."],
          ["a = {g}m, b = {g}n with m, n coprime and m · n = {=p*q}.", "The possible pairs are (1, {=p*q}) and ({p}, {q}), with sums {=1+p*q} and {=p+q}.", "The smallest a + b = {g} · {=p+q} = {x}."],
          ["a = {g}m, b = {g}n mit teilerfremden m, n und m · n = {=p*q}.", "Mögliche Paare (1, {=p*q}) und ({p}, {q}) mit Summen {=1+p*q} und {=p+q}.", "Kleinstes a + b = {g} · {=p+q} = {x}."])),
      K({ ...MN, g: { min: 2, max: 12 }, x: "g * m * n - g", d1: "g * g * m * n - g", d2: "g * m * n", d3: "g * m * n + g", d4: "m * n - 1" }, [],
        T("Çarpımları ve EBOB'ları şekilde verilen iki pozitif tam sayının EKOK'u ile EBOB'unun farkı kaçtır?",
          "Two positive integers have the product and gcd shown in the figure. What is their lcm minus their gcd?",
          "Zwei positive ganze Zahlen haben das Produkt und den ggT der Abbildung. Wie groß ist kgV minus ggT?"),
        S(["EBOB(a, b) · EKOK(a, b) = a · b.", "EKOK = {=g*g*m*n} / {g} = {=g*m*n}.", "EKOK − EBOB = {=g*m*n} − {g} = {x}."],
          ["gcd(a, b) · lcm(a, b) = a · b.", "lcm = {=g*g*m*n} / {g} = {=g*m*n}.", "lcm − gcd = {=g*m*n} − {g} = {x}."],
          ["ggT(a, b) · kgV(a, b) = a · b.", "kgV = {=g*g*m*n} / {g} = {=g*m*n}.", "kgV − ggT = {=g*m*n} − {g} = {x}."])),
      K({ s: { min: 5, max: 15 }, g: { min: 2, max: 9 }, M: "if(s % 2 == 1, (s * s - 1) / 4, if((s / 2) % 2 == 0, s * s / 4 - 1, s * s / 4 - 4))", x: "g * g * M", d1: "g * M", d2: "g * g * (s - 1)", d3: "g * g * M + g * g", d4: "g * s * s" }, [],
        T("Toplamları ve EBOB'ları şekilde verilen a ve b pozitif tam sayıları için a · b çarpımının alabileceği en büyük değer kaçtır?",
          "Positive integers a and b have the sum and gcd shown in the figure. What is the largest possible value of a · b?",
          "Positive ganze Zahlen a und b haben Summe und ggT der Abbildung. Welcher ist der größtmögliche Wert von a · b?"),
        S(["a = {g}m, b = {g}n; m + n = {s} ve m ile n aralarında asal.", "m · n, m ile n birbirine en yakın ve aralarında asal olduğunda en büyüktür: {M}.", "a · b = {=g*g} · {M} = {x}."],
          ["a = {g}m, b = {g}n with m + n = {s} and m, n coprime.", "m · n is largest when m and n are as close as possible and still coprime: {M}.", "a · b = {=g*g} · {M} = {x}."],
          ["a = {g}m, b = {g}n mit m + n = {s} und teilerfremden m, n.", "m · n ist am größten, wenn m und n möglichst nah beieinander und teilerfremd sind: {M}.", "a · b = {=g*g} · {M} = {x}."])),
      K({ p: { min: 1, max: 5 }, q: { min: 1, max: 5 }, r: { min: 1, max: 5 }, s: { min: 1, max: 5 }, x: "2 ^ abs(p - r) * 3 ^ abs(q - s)", d1: "2 ^ abs(p - r) + 3 ^ abs(q - s)", d2: "2 ^ max(p, r) * 3 ^ max(q, s)", d3: "2 ^ min(p, r) * 3 ^ min(q, s)", d4: "2 * 2 ^ abs(p - r) * 3 ^ abs(q - s)" }, ["abs(p - r) + abs(q - s) > 0"],
        T("Asal çarpanları şekilde verilen a ve b sayıları için EKOK(a, b) / EBOB(a, b) oranı kaçtır?",
          "For a and b with the prime factorizations in the figure, what is lcm(a, b) / gcd(a, b)?",
          "Wie groß ist kgV(a, b) / ggT(a, b) für a und b mit den Primfaktorzerlegungen der Abbildung?"),
        S(["EBOB her asalın küçük üssünü, EKOK büyük üssünü alır.", "Oran 2^{=abs(p-r)} · 3^{=abs(q-s)} olur.", "EKOK / EBOB = {x}."],
          ["The gcd takes the smaller exponent of each prime, the lcm the larger one.", "The ratio is 2^{=abs(p-r)} · 3^{=abs(q-s)}.", "lcm / gcd = {x}."],
          ["Der ggT nimmt jeweils den kleineren Exponenten, das kgV den größeren.", "Das Verhältnis ist 2^{=abs(p-r)} · 3^{=abs(q-s)}.", "kgV / ggT = {x}."])),
    ],
  });

  // ---------- 2) Bölen sayısı ve bölen toplamı ----------
  add({
    id: "mat-10-bolen-ileri-zor", topic: "mat-sayilar", level: 3,
    ...K({ a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, c: { min: 1, max: 3 }, x: "a * b * (c + 1)", d1: "(a + 1) * (b + 1) * (c + 1)", d2: "a * b * c", d3: "(a + 1) * (b + 1)", d4: "a * b * (c + 1) + c + 1" }, [],
      T("Şekildeki N sayısının pozitif bölenlerinden kaç tanesi 6'nın katıdır?",
        "How many positive divisors of the number N in the figure are multiples of 6?",
        "Wie viele positive Teiler der Zahl N in der Abbildung sind Vielfache von 6?"),
      S(["6'nın katı olan bir bölen 6 · t biçimindedir; t, 2^{=a-1} · 3^{=b-1} · 5^{c} sayısının bir bölenidir.", "Bu sayının bölen sayısı {a} · {b} · {=c+1}.", "Cevap {x}."],
        ["A divisor that is a multiple of 6 has the form 6 · t, where t divides 2^{=a-1} · 3^{=b-1} · 5^{c}.", "That number has {a} · {b} · {=c+1} divisors.", "Answer {x}."],
        ["Ein Teiler, der Vielfaches von 6 ist, hat die Form 6 · t, wobei t ein Teiler von 2^{=a-1} · 3^{=b-1} · 5^{c} ist.", "Diese Zahl hat {a} · {b} · {=c+1} Teiler.", "Antwort {x}."])),
    // Kurgular: 6'nın katı olan bölenler, iki asal kuvvetli sayının bölen toplamı, karesinin bölen sayısı, bölen sayısından bilinmeyen üs, bütün bölenlerin çarpımındaki üs
    scenarios: [
      {},
      K({ a: { min: 1, max: 4 }, b: { min: 1, max: 3 }, x: "(2 ^ (a + 1) - 1) * (3 ^ (b + 1) - 1) / 2", d1: "(a + 1) * (b + 1)", d2: "2 ^ a * 3 ^ b", d3: "(2 ^ (a + 1) - 1) * (3 ^ (b + 1) - 1) / 2 - 2 ^ a * 3 ^ b", d4: "(2 ^ (a + 1) - 1) * (3 ^ (b + 1) - 1)" }, [],
        T("Şekildeki N sayısının pozitif bölenlerinin toplamı kaçtır?",
          "What is the sum of the positive divisors of the number N in the figure?",
          "Wie groß ist die Summe der positiven Teiler der Zahl N in der Abbildung?"),
        S(["N = 2^{a} · 3^{b}.", "Bölenlerin toplamı (2^0 + … + 2^{a}) · (3^0 + … + 3^{b}) = {=2^(a+1)-1} · {=(3^(b+1)-1)/2}.", "Toplam {x}."],
          ["N = 2^{a} · 3^{b}.", "The divisor sum is (2^0 + … + 2^{a}) · (3^0 + … + 3^{b}) = {=2^(a+1)-1} · {=(3^(b+1)-1)/2}.", "Sum {x}."],
          ["N = 2^{a} · 3^{b}.", "Die Teilersumme ist (2^0 + … + 2^{a}) · (3^0 + … + 3^{b}) = {=2^(a+1)-1} · {=(3^(b+1)-1)/2}.", "Summe {x}."])),
      K({ iq: { min: 1, max: 3 }, q: "pick(iq, 3, 5, 7)", a: { min: 1, max: 4 }, b: { min: 1, max: 2 }, N: "2 ^ a * q ^ b", x: "(2 * a + 1) * (2 * b + 1)", d1: "(a + 1) * (b + 1)", d2: "2 * (a + 1) * (b + 1)", d3: "(2 * a + 1) * (b + 1)", d4: "(a + 1) * (b + 1) * (a + 1) * (b + 1)" }, [],
        T("Şekilde verilen N sayısının karesi olan N² sayısının kaç pozitif böleni vardır?",
          "How many positive divisors does N², the square of the number N in the figure, have?",
          "Wie viele positive Teiler hat N², das Quadrat der Zahl N in der Abbildung?"),
        S(["{N} = 2^{a} · {q}^{b}.", "N² = 2^{=2*a} · {q}^{=2*b}.", "Bölen sayısı {=2*a+1} · {=2*b+1} = {x}."],
          ["{N} = 2^{a} · {q}^{b}.", "N² = 2^{=2*a} · {q}^{=2*b}.", "Number of divisors {=2*a+1} · {=2*b+1} = {x}."],
          ["{N} = 2^{a} · {q}^{b}.", "N² = 2^{=2*a} · {q}^{=2*b}.", "Teileranzahl {=2*a+1} · {=2*b+1} = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: 1, max: 6 }, D: "(a + 1) * (b + 1)", x: "b", d1: "b + 1", d2: "b + 2", d3: "D", d4: "D - a" }, [],
        T("N = 2^{a} · 3^k sayısının tam {D} pozitif böleni vardır. k doğal sayısı kaçtır?",
          "The number N = 2^{a} · 3^k has exactly {D} positive divisors. What is the natural number k?",
          "Die Zahl N = 2^{a} · 3^k hat genau {D} positive Teiler. Welche natürliche Zahl ist k?"),
        S(["Bölen sayısı ({a} + 1)(k + 1) = {D}.", "k + 1 = {D} / {=a+1} = {=b+1}.", "k = {x}."],
          ["The number of divisors is ({a} + 1)(k + 1) = {D}.", "k + 1 = {D} / {=a+1} = {=b+1}.", "k = {x}."],
          ["Die Teileranzahl ist ({a} + 1)(k + 1) = {D}.", "k + 1 = {D} / {=a+1} = {=b+1}.", "k = {x}."])),
      K({ ip: { min: 1, max: 3 }, p: "pick(ip, 2, 3, 5)", a: { min: 2, max: 8 }, x: "a * (a + 1) / 2", d1: "a + 1", d2: "a * (a + 1)", d3: "a * a", d4: "(a + 1) * (a + 2) / 2" }, [],
        T("Şekildeki N sayısının bütün pozitif bölenleri çarpılınca {p}^k elde ediliyor. k kaçtır?",
          "Multiplying all positive divisors of the number N in the figure gives {p}^k. What is k?",
          "Das Produkt aller positiven Teiler der Zahl N in der Abbildung ist {p}^k. Wie groß ist k?"),
        S(["Bölenler 1, {p}, {p}², …, {p}^{a}; {=a+1} tanedir.", "Çarpımları {p}^(0 + 1 + … + {a}).", "k = {x}."],
          ["The divisors are 1, {p}, {p}², …, {p}^{a}; there are {=a+1} of them.", "Their product is {p}^(0 + 1 + … + {a}).", "k = {x}."],
          ["Die Teiler sind 1, {p}, {p}², …, {p}^{a}; es sind {=a+1}.", "Ihr Produkt ist {p}^(0 + 1 + … + {a}).", "k = {x}."])),
    ],
  });

  // ---------- 3) Kuvvetler ve faktöriyelde bölünme ----------
  add({
    id: "mat-10-kuvvet-bolunme-zor", topic: "mat-sayilar", level: 3,
    ...K({ a: { min: 1, max: 4 }, b: { min: 1, max: 3 }, c: { min: 1, max: 2 }, m: "2 ^ a * 3 ^ b * 5 ^ c", x: "2 ^ (a % 2) * 3 ^ (b % 2) * 5 ^ (c % 2)", d1: "m", d2: "2 * x", d3: "x + 1", d4: "30 / x" }, ["x > 1"],
      T("Kenar uzunluğu tam sayı olan bir karenin alanı, şekildeki m sayısının k katıdır. k pozitif tam sayısı en az kaçtır?",
        "A square with whole-number side length has area k times the number m in the figure. What is the least positive integer k?",
        "Ein Quadrat mit ganzzahliger Seitenlänge hat den k-fachen Flächeninhalt der Zahl m der Abbildung. Wie groß ist die kleinste mögliche positive ganze Zahl k?"),
      S(["{m} = 2^{a} · 3^{b} · 5^{c}.", "Tam karede her üs çifttir; üssü tek olan asal çarpanlar birer kez daha eklenir.", "En küçük k = {x}."],
        ["{m} = 2^{a} · 3^{b} · 5^{c}.", "In a perfect square every exponent is even; each prime with an odd exponent is added once more.", "The smallest k = {x}."],
        ["{m} = 2^{a} · 3^{b} · 5^{c}.", "In einer Quadratzahl sind alle Exponenten gerade; jede Primzahl mit ungeradem Exponenten kommt noch einmal dazu.", "Kleinstes k = {x}."])),
    // Kurgular: tam kare yapan en küçük çarpan, tam küp yapan en küçük çarpan, faktöriyelin sonundaki sıfırlar, faktöriyelde 2'nin en büyük kuvveti, ardışık sayıların çarpımında 3'ün en büyük kuvveti
    scenarios: [
      {},
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 4 }, m: "2 ^ a * 3 ^ b", x: "2 ^ ((3 - a % 3) % 3) * 3 ^ ((3 - b % 3) % 3)", d1: "2 ^ (a % 3) * 3 ^ (b % 3)", d2: "2 * x", d3: "3 * x", d4: "x + 6" }, ["x > 1"],
        T("∛(m · k) ifadesi bir doğal sayıya eşitse, şekildeki m için k pozitif tam sayısının en küçük değeri kaçtır?",
          "If ∛(m · k) equals a natural number, what is the least positive integer k for the m in the figure?",
          "Ist ∛(m · k) eine natürliche Zahl, welcher ist der kleinste Wert der positiven ganzen Zahl k für das m der Abbildung?"),
        S(["{m} = 2^{a} · 3^{b}.", "Tam küpte üsler 3'ün katıdır; 2'nin üssü {=a+(3-a%3)%3}, 3'ün üssü {=b+(3-b%3)%3} yapılır.", "En küçük k = {x}."],
          ["{m} = 2^{a} · 3^{b}.", "In a perfect cube the exponents are multiples of 3; raise the exponent of 2 to {=a+(3-a%3)%3} and that of 3 to {=b+(3-b%3)%3}.", "The smallest k = {x}."],
          ["{m} = 2^{a} · 3^{b}.", "In einer Kubikzahl sind die Exponenten Vielfache von 3; der Exponent von 2 wird {=a+(3-a%3)%3}, der von 3 wird {=b+(3-b%3)%3}.", "Kleinstes k = {x}."])),
      K({ n: { min: 30, max: 160 }, x: "floor(n / 5) + floor(n / 25) + floor(n / 125)", d1: "floor(n / 5)", d2: "floor(n / 10)", d3: "floor(n / 5) + floor(n / 25) + floor(n / 125) + 1", d4: "floor(n / 2)" }, [],
        T("Şekildeki çarpım hesaplanıp yazıldığında, sıfırdan farklı en sağdaki rakamın sağında kaç rakam bulunur?",
          "When the product in the figure is worked out and written down, how many digits stand to the right of its rightmost nonzero digit?",
          "Wird das Produkt der Abbildung ausgerechnet und aufgeschrieben, wie viele Ziffern stehen rechts von seiner letzten Ziffer ungleich null?"),
        S(["Sondaki sıfırların sayısı {n}! içindeki 5 çarpanlarının sayısıdır; 2 çarpanları daha çoktur.", "⌊{n}/5⌋ + ⌊{n}/25⌋ + ⌊{n}/125⌋ = {=floor(n/5)} + {=floor(n/25)} + {=floor(n/125)}.", "Sıfır sayısı {x}."],
          ["The number of trailing zeros is the number of factors 5 in {n}!; there are more factors 2.", "⌊{n}/5⌋ + ⌊{n}/25⌋ + ⌊{n}/125⌋ = {=floor(n/5)} + {=floor(n/25)} + {=floor(n/125)}.", "Number of zeros {x}."],
          ["Die Anzahl der Endnullen ist die Anzahl der Faktoren 5 in {n}!; Faktoren 2 gibt es mehr.", "⌊{n}/5⌋ + ⌊{n}/25⌋ + ⌊{n}/125⌋ = {=floor(n/5)} + {=floor(n/25)} + {=floor(n/125)}.", "Anzahl der Nullen {x}."])),
      K({ n: { min: 10, max: 40 }, x: "floor(n / 2) + floor(n / 4) + floor(n / 8) + floor(n / 16) + floor(n / 32)", d1: "floor(n / 2)", d2: "n - 1", d3: "floor(n / 2) + floor(n / 4) + floor(n / 8) + floor(n / 16) + floor(n / 32) + 1", d4: "floor(n / 2) + floor(n / 4)" }, [],
        T("{n}! sayısı art arda 2 ile bölünüyor. Sonuç ilk kez tek sayı olduğunda kaç bölme yapılmış olur?",
          "The number {n}! is divided by 2 again and again. How many divisions have been made when the result first becomes odd?",
          "Die Zahl {n}! wird immer wieder durch 2 geteilt. Wie viele Divisionen sind erfolgt, wenn das Ergebnis zum ersten Mal ungerade ist?"),
        S(["{n}! içindeki 2 çarpanları ⌊{n}/2⌋ + ⌊{n}/4⌋ + ⌊{n}/8⌋ + ⌊{n}/16⌋ + ⌊{n}/32⌋ ile sayılır.", "{=floor(n/2)} + {=floor(n/4)} + {=floor(n/8)} + {=floor(n/16)} + {=floor(n/32)}.", "En büyük e = {x}."],
          ["The factors 2 in {n}! are counted by ⌊{n}/2⌋ + ⌊{n}/4⌋ + ⌊{n}/8⌋ + ⌊{n}/16⌋ + ⌊{n}/32⌋.", "{=floor(n/2)} + {=floor(n/4)} + {=floor(n/8)} + {=floor(n/16)} + {=floor(n/32)}.", "The largest e = {x}."],
          ["Die Faktoren 2 in {n}! zählt ⌊{n}/2⌋ + ⌊{n}/4⌋ + ⌊{n}/8⌋ + ⌊{n}/16⌋ + ⌊{n}/32⌋.", "{=floor(n/2)} + {=floor(n/4)} + {=floor(n/8)} + {=floor(n/16)} + {=floor(n/32)}.", "Größtes e = {x}."])),
      K({ m: { min: 10, max: 40 }, t: { min: 10, max: 45 }, n: "m + t", En: "floor(n / 3) + floor(n / 9) + floor(n / 27) + floor(n / 81)", Em: "floor(m / 3) + floor(m / 9) + floor(m / 27)", x: "En - Em", d1: "floor(n / 3) - floor(m / 3)", d2: "En", d3: "En - Em + 1", d4: "floor(t / 3)" }, ["n <= 85"],
        T("Ardışık sayıların şekildeki P çarpımının 3'ün kuvveti olan en büyük böleni 3^e ise e kaçtır?",
          "If the largest divisor of the product P of consecutive numbers in the figure that is a power of 3 is 3^e, what is e?",
          "Ist der größte Teiler des Produkts P aufeinanderfolgender Zahlen der Abbildung, der eine Potenz von 3 ist, gleich 3^e, wie groß ist e?"),
        S(["P = {n}! / {m}!.", "{n}! içinde {En}, {m}! içinde {Em} tane 3 çarpanı vardır.", "e = {En} − {Em} = {x}."],
          ["P = {n}! / {m}!.", "{n}! contains {En} factors 3 and {m}! contains {Em}.", "e = {En} − {Em} = {x}."],
          ["P = {n}! / {m}!.", "{n}! enthält {En} Faktoren 3, {m}! enthält {Em}.", "e = {En} − {Em} = {x}."])),
    ],
  });
})();
