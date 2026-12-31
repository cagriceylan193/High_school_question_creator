// MATEMATİK · 9. sınıf (Maarif MAT.9.5 algoritma ve bilişim: mantık bağlaçları ve niceleyiciler; algoritma tabanlı
// problemler, sözde kod ve akış), zor düzey: açık önermelerin bağlaçlarla doğruluk sayısı, her ve en az bir
// niceleyicisi; adım sayan algoritmaların izlenmesi (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-mantik-zor-uc.js önermeleri her x için ayrı ayrı değerlendirir,
// algoritmaları adım adım çalıştırıp sayaçları okur.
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
    "mat-9-baglac-sayma-zor": [
      (v, f) => kutu(f, ["p(x): x > " + v.a, "q(x): x < " + v.b, "x = 1, 2, …, " + v.N]),
      (v, f) => kutu(f, [L(f, "p(x): x çift", "p(x): x is even", "p(x): x gerade"), "q(x): x > " + v.a, "x = 1, 2, …, " + v.N]),
      (v, f) => kutu(f, ["x = 1, 2, …, " + v.n, v.m + "x − " + v.c + " < k"]),
      (v, f) => kutu(f, [L(f, "p(x): x çift", "p(x): x is even", "p(x): x gerade"), "q(x): x > " + v.a, "¬(p ∧ q)", "x = 1, 2, …, " + v.N]),
      (v, f) => kutu(f, ["p(x): x < " + v.a, L(f, "q(x): x çift", "q(x): x is even", "q(x): x gerade"), "r(x): x > " + v.b, "x = 1, 2, …, " + v.N]),
    ],
    "mat-9-algoritma-izleme-zor": [
      (v, f) => kutu(f, ["x ← " + v.n, L(f, "x çiftse x ← x / 2", "if x is even: x ← x / 2", "x gerade: x ← x / 2"), L(f, "tekse x ← 3x + 1", "if odd: x ← 3x + 1", "ungerade: x ← 3x + 1"), L(f, "x = 1 olunca dur", "stop when x = 1", "Stopp bei x = 1")]),
      (v, f) => kutu(f, ["(a, b) = (" + v.a + ", " + v.b + ")", L(f, "büyükten küçüğü çıkar", "subtract the smaller from the larger", "kleinere von größerer abziehen"), L(f, "a = b olunca dur", "stop when a = b", "Stopp bei a = b")]),
      (v, f) => kutu(f, [v.n + L(f, " sayısını ikilik tabanda yaz", " written in base two", " im Zweiersystem"), L(f, "1 rakamlarını say", "count the digits 1", "Einsen zählen")]),
      (v, f) => kutu(f, ["s ← 0, i ← 1, t ← 0", L(f, "s < " + v.T + " oldukça:", "while s < " + v.T + ":", "solange s < " + v.T + ":"), "s ← s + i, i ← i + 2, t ← t + 1"]),
      (v, f) => kutu(f, ["x ← " + v.n + ", c ← 0", L(f, "x > 0 oldukça:", "while x > 0:", "solange x > 0:"), L(f, "x ← x / 2 (tam kısmı), c ← c + 1", "x ← x / 2 (whole part), c ← c + 1", "x ← x / 2 (ganzer Teil), c ← c + 1")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  add({
    id: "mat-9-baglac-sayma-zor", topic: "mat-mantik", level: 3,
    ...K({ a: { min: 2, max: 20 }, b: { min: 2, max: 20 }, N: { min: 22, max: 40 }, x: "N - max(a + 1, b) + 1", d1: "N - a", d2: "N - b", d3: "max(a + 1, b) - 1", d4: "N - max(a + 1, b) + 2" }, ["a != b", "a + 1 != b"],
      T("Şekildeki p ve q açık önermeleri için x, 1 ile {N} arasında (ikisi dahil) bir tam sayıdır. Kaç x değeri için p(x) ⇒ q(x) önermesi yanlıştır?",
        "For the open statements p and q in the figure, x is an integer from 1 to {N} inclusive. For how many values of x is p(x) ⇒ q(x) false?",
        "Für die Aussageformen p und q der Abbildung ist x eine ganze Zahl von 1 bis {N} einschließlich. Für wie viele x ist p(x) ⇒ q(x) falsch?"),
      S(["Koşullu önerme yalnız p doğru, q yanlışken yanlıştır.", "x > {a} ve x ≥ {b} olmalı: x ≥ {=max(a+1,b)}.", "{=max(a+1,b)} ile {N} arasında {x} değer vardır."],
        ["An implication is false only when p is true and q is false.", "So x > {a} and x ≥ {b}: x ≥ {=max(a+1,b)}.", "From {=max(a+1,b)} to {N} there are {x} values."],
        ["Eine Implikation ist nur falsch, wenn p wahr und q falsch ist.", "Also x > {a} und x ≥ {b}: x ≥ {=max(a+1,b)}.", "Von {=max(a+1,b)} bis {N} gibt es {x} Werte."])),
    // Kurgular: koşullu önermenin yanlış olduğu değerler, iki yönlü koşullunun yanlış olduğu değerler, her niceleyicisini doğru yapan en küçük sayı, ve bağlacının değillemesi, veya ile ve bağlacının birlikte kullanımı
    scenarios: [
      {},
      K({ a: { min: 5, max: 25 }, N: { min: 30, max: 50 }, x: "floor(a / 2) + ceil(N / 2) - ceil(a / 2)", d1: "N - a", d2: "floor(N / 2)", d3: "floor(a / 2) + ceil(N / 2) - ceil(a / 2) + 1", d4: "a" }, [],
        T("x, 1 ile {N} arasında (ikisi dahil) bir tam sayıdır. Şekildeki p ve q için p(x) ⇔ q(x) önermesi kaç x değerinde yanlıştır?",
          "x is an integer from 1 to {N} inclusive. For p and q in the figure, for how many values of x is p(x) ⇔ q(x) false?",
          "x ist eine ganze Zahl von 1 bis {N} einschließlich. Für wie viele x ist p(x) ⇔ q(x) mit p und q der Abbildung falsch?"),
        S(["İki yönlü koşullu, p ile q farklı doğruluk değeri alınca yanlıştır.", "x ≤ {a} olan çift sayılar {=floor(a/2)} tane; x > {a} olan tek sayılar {=ceil(N/2)-ceil(a/2)} tane.", "Toplam {x} değer."],
          ["A biconditional is false when p and q have different truth values.", "Even x with x ≤ {a}: {=floor(a/2)}; odd x with x > {a}: {=ceil(N/2)-ceil(a/2)}.", "{x} values in all."],
          ["Eine Äquivalenz ist falsch, wenn p und q verschiedene Wahrheitswerte haben.", "Gerade x mit x ≤ {a}: {=floor(a/2)}; ungerade x mit x > {a}: {=ceil(N/2)-ceil(a/2)}.", "Zusammen {x} Werte."])),
      K({ n: { min: 4, max: 15 }, m: { min: 2, max: 6 }, c: { min: 1, max: 9 }, x: "m * n - c + 1", d1: "m * n - c", d2: "m * n", d3: "m - c + 1", d4: "m * n - c + 2" }, ["m * n - c >= 2", "m - c + 1 >= 1"],
        T("Şekildeki koşulda x, 1 ile {n} arasındaki (ikisi dahil) bütün tam sayıları alıyor. “Her x için {m}x − {c} < k” önermesi doğru olacak şekilde en küçük k tam sayısı kaçtır?",
          "In the figure, x runs through all integers from 1 to {n} inclusive. What is the smallest integer k for which “for every x, {m}x − {c} < k” is true?",
          "In der Abbildung durchläuft x alle ganzen Zahlen von 1 bis {n} einschließlich. Welche ist die kleinste ganze Zahl k, für die „für jedes x gilt {m}x − {c} < k“ wahr ist?"),
        S(["Her x için doğru olması, en büyük değer için de doğru olmasını gerektirir.", "{m}x − {c} en büyük değerini x = {n} için alır: {=m*n-c}.", "{=m*n-c} < k ⇒ en küçük k = {x}."],
          ["It must hold for every x, so it must hold for the largest value.", "{m}x − {c} is largest at x = {n}: {=m*n-c}.", "{=m*n-c} < k ⇒ smallest k = {x}."],
          ["Es muss für jedes x gelten, also auch für den größten Wert.", "{m}x − {c} ist bei x = {n} am größten: {=m*n-c}.", "{=m*n-c} < k ⇒ kleinstes k = {x}."])),
      K({ a: { min: 3, max: 25 }, N: { min: 26, max: 45 }, x: "N - (floor(N / 2) - floor(a / 2))", d1: "floor(N / 2) - floor(a / 2)", d2: "N - floor(N / 2)", d3: "N - (floor(N / 2) - floor(a / 2)) + 1", d4: "N - a" }, [],
        T("x, 1 ile {N} arasında (ikisi dahil) bir tam sayıdır. Şekildeki ¬(p ∧ q) önermesi kaç x değeri için doğrudur?",
          "x is an integer from 1 to {N} inclusive. For how many values of x is the statement ¬(p ∧ q) in the figure true?",
          "x ist eine ganze Zahl von 1 bis {N} einschließlich. Für wie viele x ist die Aussage ¬(p ∧ q) der Abbildung wahr?"),
        S(["¬(p ∧ q), p ∧ q yanlışken doğrudur.", "p ∧ q yalnız {a} sayısından büyük çift sayılarda doğrudur: {=floor(N/2)-floor(a/2)} tane.", "Doğru olduğu değerler {N} − {=floor(N/2)-floor(a/2)} = {x}."],
          ["¬(p ∧ q) is true exactly when p ∧ q is false.", "p ∧ q is true only for even numbers greater than {a}: {=floor(N/2)-floor(a/2)} of them.", "True for {N} − {=floor(N/2)-floor(a/2)} = {x} values."],
          ["¬(p ∧ q) ist genau dann wahr, wenn p ∧ q falsch ist.", "p ∧ q gilt nur für gerade Zahlen größer als {a}: {=floor(N/2)-floor(a/2)} Stück.", "Wahr für {N} − {=floor(N/2)-floor(a/2)} = {x} Werte."])),
      K({ a: { min: 3, max: 10 }, g: { min: 3, max: 15 }, b: "a + g", N: { min: 30, max: 50 }, x: "a - 1 + floor(N / 2) - floor(b / 2)", d1: "a - 1", d2: "floor(N / 2) - floor(b / 2)", d3: "a + floor(N / 2) - floor(b / 2)", d4: "N - b" }, ["b < N - 2"],
        T("x, 1 ile {N} arasında (ikisi dahil) bir tam sayıdır. Şekildeki önermelerle kurulan p(x) ∨ (q(x) ∧ r(x)) önermesi kaç x değeri için doğrudur?",
          "x is an integer from 1 to {N} inclusive. For how many values of x is p(x) ∨ (q(x) ∧ r(x)), built from the statements in the figure, true?",
          "x ist eine ganze Zahl von 1 bis {N} einschließlich. Für wie viele x ist p(x) ∨ (q(x) ∧ r(x)) aus den Aussagen der Abbildung wahr?"),
        S(["p doğru olan değerler 1, …, {=a-1}: {=a-1} tane.", "q ∧ r, {b} sayısından büyük çift sayılarda doğru: {=floor(N/2)-floor(b/2)} tane; bunlar p'nin değerleriyle çakışmaz.", "Toplam {x} değer."],
          ["p is true for 1, …, {=a-1}: {=a-1} values.", "q ∧ r holds for even numbers greater than {b}: {=floor(N/2)-floor(b/2)} values, none shared with p.", "{x} values in all."],
          ["p ist wahr für 1, …, {=a-1}: {=a-1} Werte.", "q ∧ r gilt für gerade Zahlen größer als {b}: {=floor(N/2)-floor(b/2)} Werte, keiner davon gemeinsam mit p.", "Zusammen {x} Werte."])),
    ],
  });

  add({
    id: "mat-9-algoritma-izleme-zor", topic: "mat-mantik", level: 3,
    ...K({ ii: { min: 1, max: 9 }, n: "pick(ii, 5, 6, 10, 12, 13, 20, 21, 24, 40)", x: "pick(ii, 5, 8, 6, 9, 9, 7, 7, 10, 8)", d1: "x + 1", d2: "x - 1", d3: "x + 2", d4: "x + 3" }, [],
      T("Şekildeki algoritma x = 1 olunca duruyor. Algoritma durana kadar x kaç kez değişir?",
        "The algorithm in the figure stops when x = 1. How many times does x change before it stops?",
        "Der Algorithmus der Abbildung stoppt bei x = 1. Wie oft ändert sich x bis dahin?"),
      S(["Kurallar sırayla uygulanır: x çiftse yarıya iner, tekse 3x + 1 olur.", "{n} sayısından başlayıp her yeni değer yazılır.", "x = 1 olana kadar {x} değişiklik olur."],
        ["Apply the rules in turn: halve x if even, replace it by 3x + 1 if odd.", "Start from {n} and write down each new value.", "There are {x} changes until x = 1."],
        ["Wende die Regeln der Reihe nach an: gerade x halbieren, ungerade x durch 3x + 1 ersetzen.", "Beginne bei {n} und notiere jeden neuen Wert.", "Bis x = 1 gibt es {x} Änderungen."])),
    // Kurgular: 3x + 1 kuralında adım sayısı, çıkarmalı EBOB algoritmasında adım sayısı, ikilik yazımdaki 1 sayısı, tek sayılar eklenen döngünün tur sayısı, ikiye bölme döngüsünde sayaç
    scenarios: [
      {},
      K({ ij: { min: 1, max: 12 }, a: "pick(ij, 12, 20, 21, 35, 27, 30, 40, 28, 45, 33, 26, 50)", b: "pick(ij, 18, 8, 15, 14, 12, 18, 16, 21, 20, 9, 10, 15)", x: "pick(ij, 2, 3, 4, 3, 5, 3, 3, 3, 5, 5, 5, 5)", d1: "x + 1", d2: "x - 1", d3: "x + 2", d4: "x + 3" }, [],
          T("Şekildeki algoritmada her adımda büyük sayıdan küçük sayı çıkarılıp büyüğün yerine yazılıyor. a = b olana kadar kaç çıkarma yapılır?",
            "In the algorithm in the figure, at each step the smaller number is subtracted from the larger, replacing the larger. How many subtractions are made until a = b?",
            "Im Algorithmus der Abbildung wird jeweils die kleinere Zahl von der größeren abgezogen und ersetzt diese. Wie viele Subtraktionen sind bis a = b nötig?"),
          S(["({a}, {b}) çiftinden başlanır.", "Her çıkarmada yeni çift yazılır; sayılar EBOB'a doğru küçülür.", "a = b olana kadar {x} çıkarma yapılır."],
            ["Start from the pair ({a}, {b}).", "Write the new pair after each subtraction; the numbers shrink towards the gcd.", "{x} subtractions are made until a = b."],
            ["Beginne mit dem Paar ({a}, {b}).", "Notiere nach jeder Subtraktion das neue Paar; die Zahlen nähern sich dem ggT.", "Bis a = b sind {x} Subtraktionen nötig."])),
      K({ n: { min: 20, max: 255 }, x: "n % 2 + floor(n / 2) % 2 + floor(n / 4) % 2 + floor(n / 8) % 2 + floor(n / 16) % 2 + floor(n / 32) % 2 + floor(n / 64) % 2 + floor(n / 128) % 2", d1: "x % 8 + 1", d2: "(x + 1) % 8 + 1", d3: "(x + 2) % 8 + 1", d4: "(x + 3) % 8 + 1" }, [],
        T("{n} sayısı ikilik tabanda yazıldığında kaç tane 1 rakamı kullanılır?",
          "When {n} is written in base two, how many digits 1 does it use?",
          "Wie viele Ziffern 1 hat {n} im Zweiersystem?"),
        S(["Sayı art arda 2'ye bölünür ve kalanlar yazılır.", "Kalanlar sondan başa okununca ikilik yazım elde edilir.", "1 olan kalan sayısı {x}."],
          ["Divide the number by 2 again and again and note the remainders.", "Read the remainders from last to first to get the binary form.", "The number of remainders equal to 1 is {x}."],
          ["Teile die Zahl immer wieder durch 2 und notiere die Reste.", "Die Reste von hinten gelesen ergeben die Binärdarstellung.", "Anzahl der Reste 1 ist {x}."])),
      K({ T: { min: 10, max: 200 }, x: "ceil(T ^ 0.5)", d1: "ceil(T ^ 0.5) + 1", d2: "ceil(T ^ 0.5) - 1", d3: "floor(T / 2)", d4: "ceil(T ^ 0.5) + 2" }, ["floor(T ^ 0.5) ^ 2 != T"],
        T("Şekildeki döngü bittiğinde t sayacının değeri kaç olur?",
          "What is the value of the counter t when the loop in the figure ends?",
          "Welchen Wert hat der Zähler t, wenn die Schleife der Abbildung endet?"),
        S(["Döngü s değerine sırayla 1, 3, 5, … tek sayılarını ekler.", "İlk t tek sayının toplamı t²'dir; döngü t² ≥ {T} olunca biter.", "{=x-1}² < {T} ≤ {x}² olduğundan t = {x}."],
          ["The loop adds the odd numbers 1, 3, 5, … to s.", "The first t odd numbers add up to t²; the loop ends once t² ≥ {T}.", "Since {=x-1}² < {T} ≤ {x}², t = {x}."],
          ["Die Schleife addiert die ungeraden Zahlen 1, 3, 5, … zu s.", "Die ersten t ungeraden Zahlen ergeben t²; die Schleife endet bei t² ≥ {T}.", "Da {=x-1}² < {T} ≤ {x}², ist t = {x}."])),
      K({ n: { min: 9, max: 250 }, x: "if(n >= 128, 8, if(n >= 64, 7, if(n >= 32, 6, if(n >= 16, 5, 4))))", d1: "x % 9 + 1", d2: "(x + 1) % 9 + 1", d3: "(x + 2) % 9 + 1", d4: "(x + 3) % 9 + 1" }, [],
        T("Şekildeki algoritmada x her turda yarısının tam kısmı olur. Döngü bittiğinde c kaç olur?",
          "In the algorithm in the figure, x becomes the whole part of its half each round. What is c when the loop ends?",
          "Im Algorithmus der Abbildung wird x in jeder Runde zum ganzen Teil seiner Hälfte. Welchen Wert hat c am Ende?"),
        S(["Her turda x yarıya iner ve c bir artar.", "{n} sayısı 2'nin kuvvetleriyle karşılaştırılır: 2^{=x-1} ≤ {n} < 2^{x}.", "x sıfır olana kadar {x} tur döner; c = {x}."],
          ["Each round halves x and adds 1 to c.", "Compare {n} with powers of 2: 2^{=x-1} ≤ {n} < 2^{x}.", "It takes {x} rounds to reach 0; c = {x}."],
          ["Jede Runde halbiert x und erhöht c um 1.", "Vergleiche {n} mit Zweierpotenzen: 2^{=x-1} ≤ {n} < 2^{x}.", "Bis 0 braucht es {x} Runden; c = {x}."])),
    ],
  });
})();
