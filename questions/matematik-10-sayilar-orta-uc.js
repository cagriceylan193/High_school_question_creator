// MATEMATİK · 10. sınıf (Maarif MAT.10.3 sayılar: asal çarpanlar ve bölenler; EBOB, EKOK, aralarında asal;
// bölünebilme ve kalan), orta düzey: bölen tablosundan bölen toplamı ve özel bölenler, kalandan yeni ifadenin kalanı,
// bölen-bölüm-kalan ilişkisi, EBOB ve EKOK ile kesme, dikme ve sadeleştirme problemleri (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-sayilar-orta-uc.js bölenleri tek tek dener, kalanları
// gerçek sayılarla bölerek bulur, EBOB ve EKOK'u Öklid algoritmasıyla hesaplar.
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
  // bölen tablosu: satır 3^j, sütun 2^i; isaret(i, j) true ise hücre renkli
  const bolenTablo = (f, a, b, isaret, not) => {
    const c = Math.min(46, 250 / (a + 2)), x0 = 155 - (c * (a + 2)) / 2, h = 30, s = f.svg(310, 24 + h * (b + 2) + (not ? 22 : 4));
    s.add(f.rect(x0, 14, c, h, "liq2"), f.text(x0 + c / 2, 34, "·", { size: 13, cls: "b" }));
    for (let i = 0; i <= a; i++) s.add(f.rect(x0 + (i + 1) * c, 14, c, h, "liq"), f.text(x0 + (i + 1) * c + c / 2, 34, String(2 ** i), { size: 11, cls: "b" }));
    for (let j = 0; j <= b; j++) { const y = 14 + (j + 1) * h; s.add(f.rect(x0, y, c, h, "liq"), f.text(x0 + c / 2, y + 20, String(3 ** j), { size: 11, cls: "b" })); for (let i = 0; i <= a; i++) s.add(f.rect(x0 + (i + 1) * c, y, c, h, isaret && isaret(i, j) ? "liq2" : "thin"), f.text(x0 + (i + 1) * c + c / 2, y + 20, String(2 ** i * 3 ** j), { size: 10 })); }
    if (not) s.add(f.text(155, 24 + h * (b + 2) + 12, not, { size: 11, cls: "mut" }));
    return s;
  };
  // dikdörtgen tarla: köşelerde ve kenarlarda eşit aralıklı noktalar
  const tarla = (f, a, b, g, not) => {
    const W = 220, H = Math.max(60, Math.min(140, (220 * b) / a)), x0 = 45, y0 = 26, s = f.svg(310, y0 + H + (not ? 50 : 34));
    s.add(f.rect(x0, y0, W, H, "liq"), f.rect(x0, y0, W, H, "ln"));
    const na = Math.min(a / g, 12), nb = Math.min(b / g, 8);
    for (let i = 0; i <= na; i++) s.add(f.circle(x0 + (W * i) / na, y0, 4, "liq2"), f.circle(x0 + (W * i) / na, y0 + H, 4, "liq2"));
    for (let j = 1; j < nb; j++) s.add(f.circle(x0, y0 + (H * j) / nb, 4, "liq2"), f.circle(x0 + W, y0 + (H * j) / nb, 4, "liq2"));
    s.add(f.text(x0 + W / 2, y0 + H + 20, a + " m", { size: 12, halo: true }), f.text(x0 - 8, y0 + H / 2 + 4, b + " m", { size: 12, a: "end", halo: true }));
    if (not) s.add(f.text(155, y0 + H + 40, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çubuklar
  const cubuklar = (f, U, not) => {
    const mx = Math.max(...U), s = f.svg(310, 24 + 34 * U.length + (not ? 22 : 4));
    U.forEach((u, i) => { const w = (220 * u) / mx, y = 16 + 34 * i; s.add(f.rect(20, y, w, 18, "liq"), f.rect(20, y, w, 18, "thin"), f.text(w + 28, y + 14, u + " cm", { size: 11, a: "start" })); });
    if (not) s.add(f.text(155, 24 + 34 * U.length + 12, not, { size: 11, cls: "mut" }));
    return s;
  };
  const rakamlar = (f, R, not) => {
    const n = R.length, w = 40, x0 = 155 - (n * w) / 2, s = f.svg(310, not ? 110 : 90);
    R.forEach((r, i) => s.add(f.rect(x0 + i * w, 24, w, 44, r === "a" ? "liq2" : "liq"), f.rect(x0 + i * w, 24, w, 44, "thin"), f.text(x0 + i * w + w / 2, 53, String(r), { size: 18, cls: "b" })));
    if (not) s.add(f.text(155, 96, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-bolen-toplam-orta": [
      (v, f) => bolenTablo(f, v.a, v.b, null, L(f, "N = " + v.N + " sayısının pozitif bölenleri", "positive divisors of N = " + v.N, "positive Teiler von N = " + v.N)),
      (v, f) => kutu(f, ["N = 2^" + v.a + " · 3^" + v.b + " · 5^" + v.c, L(f, "tek bölenler", "odd divisors", "ungerade Teiler")]),
      (v, f) => bolenTablo(f, v.a, v.b, null, L(f, "satır ve sütun başlıklarının çarpımı", "products of row and column heads", "Produkte der Kopfzeilen")),
      (v, f) => kutu(f, ["N = 2^" + v.a + " · 3^" + v.c + " · 5^" + v.b, L(f, "10 ile bölünen bölenler", "divisors divisible by 10", "durch 10 teilbare Teiler")]),
      (v, f) => bolenTablo(f, v.a, v.b, (i) => i > 0, L(f, "renkli hücreler çift bölenler", "shaded cells are even divisors", "farbige Felder sind gerade Teiler")),
    ],
    "mat-10-kalan-problem-orta": [
      (v, f) => kutu(f, ["A = " + v.d + " · k + " + v.r, L(f, "k bir doğal sayı", "k is a natural number", "k ist eine natürliche Zahl")]),
      (v, f) => kutu(f, [L(f, "A sayısının " + v.d + " ile bölümünden kalan " + v.r, "A leaves remainder " + v.r + " on division by " + v.d, "A lässt bei " + v.d + " den Rest " + v.r), "A² + " + v.c + "A"]),
      (v, f) => kutu(f, ["n, n + 1, …, n + " + (v.k - 1), L(f, "n sayısının " + v.d + " ile bölümünden kalan " + v.r, "n leaves remainder " + v.r + " on division by " + v.d, "n lässt bei " + v.d + " den Rest " + v.r)]),
      (v, f) => kutu(f, ["A = " + v.B + " · " + v.Q + " + K", "K = " + v.Q + " + " + v.t]),
      (v, f) => rakamlar(f, [v.u, "a", v.w, "b"], L(f, "9 ile tam bölünür, 5 ile bölümünden kalan " + v.r, "divisible by 9, remainder " + v.r + " on division by 5", "durch 9 teilbar, Rest " + v.r + " bei Division durch 5")),
    ],
    "mat-10-ebob-ekok-problem-orta": [
      (v, f) => tarla(f, v.g * v.n, v.g * v.m, v.g, L(f, "köşelerde de birer fidan var", "a sapling at every corner too", "auch an jeder Ecke ein Setzling")),
      (v, f) => cubuklar(f, [v.g * v.m1, v.g * v.m2, v.g * v.m3], L(f, "parçalar eşit ve olabildiğince uzun", "pieces equal and as long as possible", "gleich lange, möglichst lange Stücke")),
      (v, f) => kutu(f, [L(f, "fayans: " + v.g * v.m + " cm × " + v.g * v.n + " cm", "tile: " + v.g * v.m + " cm × " + v.g * v.n + " cm", "Fliese: " + v.g * v.m + " cm × " + v.g * v.n + " cm"), L(f, "fayanslar aynı yönde dizilir", "tiles laid the same way", "Fliesen gleich ausgerichtet")]),
      (v, f) => kutu(f, [L(f, "EBOB(a, b) = ", "gcd(a, b) = ", "ggT(a, b) = ") + v.g, L(f, "EKOK(a, b) = ", "lcm(a, b) = ", "kgV(a, b) = ") + v.g * v.p * v.q]),
      (v, f) => kutu(f, ["a / b = " + v.p + "/" + v.q, "a + b = " + v.S]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Bölenler ----------
  const BV = { a: { min: 1, max: 3 }, b: { min: 1, max: 3 }, N: "2 ^ a * 3 ^ b" };
  add({
    id: "mat-10-bolen-toplam-orta", topic: "mat-sayilar", level: 2,
    ...K({ ...BV, x: "(2 ^ (a + 1) - 1) * (3 ^ (b + 1) - 1) / 2", d1: "(a + 1) * (b + 1)", d2: "x - N", d3: "(2 ^ (a + 1) - 1) * (3 ^ (b + 1) - 1)", d4: "x + 1" }, [],
      T("Şekildeki tabloda {N} sayısının bütün pozitif bölenleri yazılmıştır. Bu bölenlerin toplamı kaçtır?",
        "The table in the figure lists all positive divisors of {N}. What is their sum?",
        "Die Tabelle der Abbildung enthält alle positiven Teiler von {N}. Wie groß ist ihre Summe?"),
      S(["Her bölen 2^i · 3^j biçimindedir; toplam (1 + 2 + … + 2^{a}) · (1 + 3 + … + 3^{b}) olur.", "1 + 2 + … + 2^{a} = {=2^(a+1)-1} ve 1 + 3 + … + 3^{b} = {=(3^(b+1)-1)/2}.", "Toplam {=2^(a+1)-1} · {=(3^(b+1)-1)/2} = {x}."],
        ["Every divisor is 2^i · 3^j, so the sum is (1 + 2 + … + 2^{a}) · (1 + 3 + … + 3^{b}).", "1 + 2 + … + 2^{a} = {=2^(a+1)-1} and 1 + 3 + … + 3^{b} = {=(3^(b+1)-1)/2}.", "Sum {=2^(a+1)-1} · {=(3^(b+1)-1)/2} = {x}."],
        ["Jeder Teiler ist 2^i · 3^j, also ist die Summe (1 + 2 + … + 2^{a}) · (1 + 3 + … + 3^{b}).", "1 + 2 + … + 2^{a} = {=2^(a+1)-1} und 1 + 3 + … + 3^{b} = {=(3^(b+1)-1)/2}.", "Summe {=2^(a+1)-1} · {=(3^(b+1)-1)/2} = {x}."])),
    // Kurgular: bölen tablosundan bölenler toplamı, üç asallı sayıda tek bölen sayısı, 6 ile bölünen bölenler, 10 ile bölünen bölenler, çift bölenlerin toplamı
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, b: { min: 1, max: 4 }, c: { min: 1, max: 4 }, x: "(b + 1) * (c + 1)", d1: "(a + 1) * (b + 1) * (c + 1)", d2: "a * (b + 1) * (c + 1)", d3: "b * c", d4: "(b + 1) * (c + 1) + 1" }, [],
        T("N = 2^{a} · 3^{b} · 5^{c} sayısının kaç tane tek pozitif böleni vardır?",
          "How many odd positive divisors does N = 2^{a} · 3^{b} · 5^{c} have?",
          "Wie viele ungerade positive Teiler hat N = 2^{a} · 3^{b} · 5^{c}?"),
        S(["Tek bölenlerde 2 çarpanı bulunmaz; bunlar 3^{b} · 5^{c} sayısının bölenleridir.", "3'ün üssü 0 ile {b} arasında, 5'in üssü 0 ile {c} arasında seçilir.", "Tek bölen sayısı {=b+1} · {=c+1} = {x}."],
          ["Odd divisors contain no factor 2; they are the divisors of 3^{b} · 5^{c}.", "The exponent of 3 runs from 0 to {b}, that of 5 from 0 to {c}.", "Number of odd divisors {=b+1} · {=c+1} = {x}."],
          ["Ungerade Teiler enthalten keinen Faktor 2; es sind die Teiler von 3^{b} · 5^{c}.", "Der Exponent von 3 läuft von 0 bis {b}, der von 5 von 0 bis {c}.", "Anzahl {=b+1} · {=c+1} = {x}."])),
      K({ ...BV, x: "a * b", d1: "(a + 1) * (b + 1)", d2: "(a + 1) * b", d3: "a + b", d4: "a * b + 1" }, [],
        T("Şekildeki tabloda {N} sayısının pozitif bölenleri yazılmıştır. Bu bölenlerden kaç tanesi 6 ile tam bölünür?",
          "The table lists the positive divisors of {N}. How many of them are divisible by 6?",
          "Die Tabelle enthält die positiven Teiler von {N}. Wie viele davon sind durch 6 teilbar?"),
        S(["6 ile bölünen bir bölende 2'nin ve 3'ün üssü en az 1 olmalıdır.", "2'nin üssü 1 ile {a} arasında ({a} seçenek), 3'ün üssü 1 ile {b} arasında ({b} seçenek).", "{a} · {b} = {x} bölen."],
          ["A divisor divisible by 6 needs exponent at least 1 for both 2 and 3.", "Exponent of 2: 1 to {a} ({a} choices); exponent of 3: 1 to {b} ({b} choices).", "{a} · {b} = {x} divisors."],
          ["Ein durch 6 teilbarer Teiler braucht bei 2 und 3 mindestens Exponent 1.", "Exponent von 2: 1 bis {a} ({a} Möglichkeiten), von 3: 1 bis {b} ({b}).", "{a} · {b} = {x} Teiler."])),
      K({ a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, c: { min: 1, max: 3 }, x: "a * b * (c + 1)", d1: "(a + 1) * (b + 1) * (c + 1)", d2: "a * b", d3: "(a + 1) * (b + 1) * c", d4: "a * b * (c + 1) + c + 1" }, [],
        T("N = 2^{a} · 3^{c} · 5^{b} sayısının pozitif bölenlerinden kaç tanesi 10 ile tam bölünür?",
          "How many positive divisors of N = 2^{a} · 3^{c} · 5^{b} are divisible by 10?",
          "Wie viele positive Teiler von N = 2^{a} · 3^{c} · 5^{b} sind durch 10 teilbar?"),
        S(["10 ile bölünen bölende 2'nin ve 5'in üssü en az 1 olmalıdır.", "2 için {a}, 5 için {b}, 3 için {=c+1} seçenek vardır.", "{a} · {b} · {=c+1} = {x} bölen."],
          ["A divisor divisible by 10 needs exponent at least 1 for 2 and for 5.", "There are {a} choices for 2, {b} for 5 and {=c+1} for 3.", "{a} · {b} · {=c+1} = {x} divisors."],
          ["Ein durch 10 teilbarer Teiler braucht bei 2 und 5 mindestens Exponent 1.", "Für 2 gibt es {a}, für 5 {b}, für 3 {=c+1} Möglichkeiten.", "{a} · {b} · {=c+1} = {x} Teiler."])),
      K({ ...BV, x: "(2 ^ (a + 1) - 2) * (3 ^ (b + 1) - 1) / 2", d1: "(2 ^ (a + 1) - 1) * (3 ^ (b + 1) - 1) / 2", d2: "(3 ^ (b + 1) - 1) / 2", d3: "a * (b + 1)", d4: "x + 2" }, [],
        T("Şekildeki tabloda {N} sayısının pozitif bölenleri yazılmış, çift olanlar renklendirilmiştir. Çift bölenlerin toplamı kaçtır?",
          "The table lists the positive divisors of {N}; the even ones are shaded. What is the sum of the even divisors?",
          "Die Tabelle enthält die positiven Teiler von {N}; die geraden sind farbig. Wie groß ist die Summe der geraden Teiler?"),
        S(["Çift bölenler 2^i · 3^j biçimindedir, i en az 1.", "Toplam (2 + 4 + … + 2^{a}) · (1 + 3 + … + 3^{b}) = {=2^(a+1)-2} · {=(3^(b+1)-1)/2}.", "Çift bölenlerin toplamı {x}."],
          ["Even divisors are 2^i · 3^j with i at least 1.", "Sum (2 + 4 + … + 2^{a}) · (1 + 3 + … + 3^{b}) = {=2^(a+1)-2} · {=(3^(b+1)-1)/2}.", "The even divisors add up to {x}."],
          ["Gerade Teiler sind 2^i · 3^j mit i mindestens 1.", "Summe (2 + 4 + … + 2^{a}) · (1 + 3 + … + 3^{b}) = {=2^(a+1)-2} · {=(3^(b+1)-1)/2}.", "Die geraden Teiler ergeben {x}."])),
    ],
  });

  // ---------- 2) Kalan problemleri ----------
  const KV = { d: { min: 5, max: 13 }, r: { min: 1, max: 12 } };
  add({
    id: "mat-10-kalan-problem-orta", topic: "mat-sayilar", level: 2,
    ...K({ ...KV, m: { min: 2, max: 7 }, c: { min: 1, max: 9 }, x: "(m * r + c) % d", d1: "m * r + c", d2: "(m + c) % d", d3: "(r + c) % d", d4: "if(x > 1, x - 1, x + 2)" }, ["r < d"],
      T("Bir A doğal sayısı şekildeki gibi yazılabiliyor. {m}A + {c} sayısının {d} ile bölümünden kalan kaçtır?",
        "A natural number A can be written as in the figure. What is the remainder when {m}A + {c} is divided by {d}?",
        "Eine natürliche Zahl A lässt sich wie in der Abbildung schreiben. Welchen Rest lässt {m}A + {c} bei Division durch {d}?"),
      S(["A sayısının {d} ile bölümünden kalan {r}.", "{m}A + {c} sayısının kalanı, {m} · {r} + {c} = {=m*r+c} sayısının kalanıyla aynıdır.", "{=m*r+c} sayısının {d} ile bölümünden kalan {x}."],
        ["A leaves remainder {r} on division by {d}.", "{m}A + {c} has the same remainder as {m} · {r} + {c} = {=m*r+c}.", "{=m*r+c} leaves remainder {x} on division by {d}."],
        ["A lässt bei {d} den Rest {r}.", "{m}A + {c} hat denselben Rest wie {m} · {r} + {c} = {=m*r+c}.", "{=m*r+c} lässt bei {d} den Rest {x}."])),
    // Kurgular: doğrusal ifadenin kalanı, ikinci dereceden ifadenin kalanı, ardışık sayıların toplamının kalanı, bölümle kalan arasındaki ilişkiden bölünen, iki koşullu rakam bulma
    scenarios: [
      {},
      K({ ...KV, c: { min: 1, max: 9 }, x: "(r * r + c * r) % d", d1: "(r * r + c) % d", d2: "(r + c * r) % d", d3: "(r * r) % d", d4: "x + 1" }, ["r < d"],
        T("Şekilde verilen A sayısı için A² + {c}A ifadesinin {d} ile bölümünden kalan kaçtır?",
          "For the number A in the figure, what is the remainder when A² + {c}A is divided by {d}?",
          "Welchen Rest lässt A² + {c}A für die Zahl A der Abbildung bei Division durch {d}?"),
        S(["A yerine kalanı olan {r} yazılabilir.", "{r}² + {c} · {r} = {=r*r+c*r}.", "{=r*r+c*r} sayısının {d} ile bölümünden kalan {x}."],
          ["A can be replaced by its remainder {r}.", "{r}² + {c} · {r} = {=r*r+c*r}.", "{=r*r+c*r} leaves remainder {x} on division by {d}."],
          ["A darf durch seinen Rest {r} ersetzt werden.", "{r}² + {c} · {r} = {=r*r+c*r}.", "{=r*r+c*r} lässt bei {d} den Rest {x}."])),
      K({ ...KV, k: { min: 3, max: 6 }, x: "(k * r + k * (k - 1) / 2) % d", d1: "(k * r) % d", d2: "(r + k) % d", d3: "(k * r + k) % d", d4: "x + 1" }, ["r < d"],
        T("n sayısıyla başlayan {k} ardışık doğal sayı şekilde verilmiştir. Bu sayıların toplamının {d} ile bölümünden kalan kaçtır?",
          "The {k} consecutive natural numbers starting at n are shown in the figure. What is the remainder when their sum is divided by {d}?",
          "Die {k} aufeinanderfolgenden natürlichen Zahlen ab n stehen in der Abbildung. Welchen Rest lässt ihre Summe bei Division durch {d}?"),
        S(["Toplam {k}n + (0 + 1 + … + {=k-1}) = {k}n + {=k*(k-1)/2}.", "n yerine {r} yazılır: {k} · {r} + {=k*(k-1)/2} = {=k*r+k*(k-1)/2}.", "{=k*r+k*(k-1)/2} sayısının {d} ile bölümünden kalan {x}."],
          ["The sum is {k}n + (0 + 1 + … + {=k-1}) = {k}n + {=k*(k-1)/2}.", "Replace n by {r}: {k} · {r} + {=k*(k-1)/2} = {=k*r+k*(k-1)/2}.", "{=k*r+k*(k-1)/2} leaves remainder {x} on division by {d}."],
          ["Die Summe ist {k}n + (0 + 1 + … + {=k-1}) = {k}n + {=k*(k-1)/2}.", "n durch {r} ersetzen: {k} · {r} + {=k*(k-1)/2} = {=k*r+k*(k-1)/2}.", "{=k*r+k*(k-1)/2} lässt bei {d} den Rest {x}."])),
      K({ B: { min: 8, max: 20 }, Q: { min: 2, max: 9 }, t: { min: 1, max: 5 }, x: "B * Q + Q + t", d1: "B * Q + t", d2: "B * (Q + t)", d3: "B * Q + Q + t + B", d4: "(B + 1) * Q" }, ["Q + t < B"],
        T("Bir A doğal sayısı {B} ile bölündüğünde bölüm {Q}, kalan ise bölümden {t} fazladır (şekil). A kaçtır?",
          "When a natural number A is divided by {B}, the quotient is {Q} and the remainder is {t} more than the quotient (figure). What is A?",
          "Bei Division einer natürlichen Zahl A durch {B} ist der Quotient {Q} und der Rest um {t} größer als der Quotient (Abbildung). Wie groß ist A?"),
        S(["Kalan K = {Q} + {t} = {=Q+t}; bu kalan bölenden küçüktür.", "A = {B} · {Q} + {=Q+t}.", "A = {x}."],
          ["The remainder is K = {Q} + {t} = {=Q+t}, which is less than the divisor.", "A = {B} · {Q} + {=Q+t}.", "A = {x}."],
          ["Der Rest ist K = {Q} + {t} = {=Q+t}, kleiner als der Teiler.", "A = {B} · {Q} + {=Q+t}.", "A = {x}."])),
      K({ u: { min: 1, max: 9 }, w: { min: 0, max: 9 }, r: { min: 1, max: 4 }, a1: "(9 - (u + w + r) % 9) % 9", a2: "(9 - (u + w + r + 5) % 9) % 9", x: "a1 + if(a1 == 0, 9, 0) + a2 + if(a2 == 0, 9, 0)", d1: "x + 9", d2: "if(x > 9, x - 9, x + 4)", d3: "x + 1", d4: "if(x > 2, x - 2, x + 2)" }, [],
        T("Rakamları soldan sağa {u}, a, {w} ve b olan dört basamaklı sayı 9 ile tam bölünüyor; 5 ile bölümünden kalan ise {r} (şekil). a rakamının alabileceği değerlerin toplamı kaçtır?",
          "The four-digit number with digits {u}, a, {w} and b from left to right is divisible by 9 and leaves remainder {r} on division by 5 (figure). What is the sum of the possible values of the digit a?",
          "Die vierstellige Zahl mit den Ziffern {u}, a, {w} und b von links ist durch 9 teilbar und lässt bei 5 den Rest {r} (Abbildung). Wie groß ist die Summe der möglichen Werte der Ziffer a?"),
        S(["5 ile bölümünden kalan {r} olduğundan b = {r} ya da b = {=r+5}.", "Rakamlar toplamı 9'un katı olmalıdır: b = {r} için a = {a1}{if:a1 == 0| ya da 9|}; b = {=r+5} için a = {a2}{if:a2 == 0| ya da 9|}.", "a değerlerinin toplamı {x}."],
          ["Remainder {r} on division by 5 means b = {r} or b = {=r+5}.", "The digit sum must be a multiple of 9: for b = {r}, a = {a1}{if:a1 == 0| or 9|}; for b = {=r+5}, a = {a2}{if:a2 == 0| or 9|}.", "The values of a add up to {x}."],
          ["Rest {r} bei 5 heißt b = {r} oder b = {=r+5}.", "Die Quersumme muss ein Vielfaches von 9 sein: für b = {r} ist a = {a1}{if:a1 == 0| oder 9|}; für b = {=r+5} ist a = {a2}{if:a2 == 0| oder 9|}.", "Die Werte von a ergeben {x}."])),
    ],
  });

  // ---------- 3) EBOB ve EKOK problemleri ----------
  const EP = { ia: { min: 1, max: 10 }, m: "pick(ia, 2, 3, 2, 3, 4, 3, 5, 2, 4, 5)", n: "pick(ia, 3, 4, 5, 5, 5, 7, 6, 7, 7, 7)" };
  add({
    id: "mat-10-ebob-ekok-problem-orta", topic: "mat-sayilar", level: 2,
    ...K({ ...EP, g: { min: 2, max: 12 }, x: "2 * (m + n)", d1: "2 * (m + n) + 4", d2: "m * n", d3: "m + n", d4: "2 * (m + n) - 2" }, [],
      T("Kenarları {=g*m} m ve {=g*n} m olan dikdörtgen bir tarlanın kenarlarına, köşelere de gelecek biçimde eşit aralıklarla fidan dikilecek (şekil). Aralıklar olabildiğince uzun olursa en az kaç fidan gerekir?",
        "Saplings are planted at equal gaps along the sides of a rectangular field {=g*m} m by {=g*n} m, with one at every corner (figure). If the gaps are as long as possible, how many saplings are needed?",
        "Entlang der Seiten eines rechteckigen Feldes von {=g*m} m mal {=g*n} m werden in gleichen Abständen Setzlinge gepflanzt, auch an den Ecken (Abbildung). Wie viele braucht man bei möglichst großen Abständen?"),
      S(["Aralık hem {=g*m} hem {=g*n} sayısını bölmelidir; en uzun aralık EBOB = {g} m.", "Çevre 2 · ({=g*m} + {=g*n}) = {=2*g*(m+n)} m.", "Kapalı çevrede fidan sayısı {=2*g*(m+n)} / {g} = {x}."],
        ["The gap must divide both {=g*m} and {=g*n}; the longest is the gcd = {g} m.", "The perimeter is 2 · ({=g*m} + {=g*n}) = {=2*g*(m+n)} m.", "On a closed path the number of saplings is {=2*g*(m+n)} / {g} = {x}."],
        ["Der Abstand muss {=g*m} und {=g*n} teilen; am größten ist der ggT = {g} m.", "Der Umfang ist 2 · ({=g*m} + {=g*n}) = {=2*g*(m+n)} m.", "Auf dem geschlossenen Weg braucht man {=2*g*(m+n)} / {g} = {x} Setzlinge."])),
    // Kurgular: tarla kenarına fidan, çubukları eşit parçalara kesme, fayanslarla en küçük kare, EBOB ve EKOK'tan en küçük toplam, sadeleşen kesirde pay
    scenarios: [
      {},
      K({ it: { min: 1, max: 8 }, m1: "pick(it, 2, 3, 2, 3, 4, 2, 3, 5)", m2: "pick(it, 3, 4, 5, 5, 5, 3, 4, 6)", m3: "pick(it, 5, 5, 7, 7, 9, 7, 7, 7)", g: { min: 2, max: 9 }, x: "m1 + m2 + m3", d1: "g", d2: "m1 + m2 + m3 + 1", d3: "g * (m1 + m2 + m3)", d4: "m1 * m2 + m3" }, [],
        T("Uzunlukları şekilde verilen üç çubuk, hiç artık kalmadan eşit ve olabildiğince uzun parçalara kesiliyor. Toplam kaç parça elde edilir?",
          "The three rods in the figure are cut, with nothing left over, into equal pieces as long as possible. How many pieces are there in all?",
          "Die drei Stäbe der Abbildung werden ohne Rest in gleich lange, möglichst lange Stücke geschnitten. Wie viele Stücke entstehen insgesamt?"),
        S(["Parça boyu üç uzunluğun da EBOB'u olmalıdır: EBOB({=g*m1}, {=g*m2}, {=g*m3}) = {g} cm.", "Parça sayıları {m1}, {m2} ve {m3}.", "Toplam {x} parça."],
          ["The piece length is the gcd of all three: gcd({=g*m1}, {=g*m2}, {=g*m3}) = {g} cm.", "The rods give {m1}, {m2} and {m3} pieces.", "{x} pieces in all."],
          ["Die Stücklänge ist der ggT aller drei: ggT({=g*m1}, {=g*m2}, {=g*m3}) = {g} cm.", "Die Stäbe ergeben {m1}, {m2} und {m3} Stücke.", "Insgesamt {x} Stücke."])),
      K({ ...EP, g: { min: 2, max: 10 }, x: "m * n", d1: "g * m * n", d2: "m + n", d3: "m * n * m * n", d4: "m * n + 1" }, [],
        T("Şekilde boyutları verilen dikdörtgen fayanslar aynı yönde dizilerek boşluksuz bir kare oluşturulacak. Bunun için en az kaç fayans gerekir?",
          "Rectangular tiles of the size in the figure are laid the same way, without gaps, to make a square. At least how many tiles are needed?",
          "Rechteckige Fliesen der Größe aus der Abbildung werden gleich ausgerichtet lückenlos zu einem Quadrat gelegt. Wie viele braucht man mindestens?"),
        S(["Karenin kenarı hem {=g*m} hem {=g*n} sayısının katıdır; en küçüğü EKOK = {=g*m*n} cm.", "Bir kenara {=g*m*n} / {=g*m} = {n} ve öbür kenara {=g*m*n} / {=g*n} = {m} fayans gelir.", "En az {n} · {m} = {x} fayans."],
          ["The side of the square is a multiple of both {=g*m} and {=g*n}; the least is the lcm = {=g*m*n} cm.", "One side takes {=g*m*n} / {=g*m} = {n} tiles, the other {=g*m*n} / {=g*n} = {m}.", "At least {n} · {m} = {x} tiles."],
          ["Die Quadratseite ist Vielfaches von {=g*m} und {=g*n}; am kleinsten ist das kgV = {=g*m*n} cm.", "Eine Seite braucht {=g*m*n} / {=g*m} = {n}, die andere {=g*m*n} / {=g*n} = {m} Fliesen.", "Mindestens {n} · {m} = {x} Fliesen."])),
      K({ ip: { min: 1, max: 6 }, p: "pick(ip, 2, 2, 3, 2, 3, 5)", q: "pick(ip, 3, 5, 5, 7, 7, 7)", g: { min: 2, max: 9 }, x: "g * (p + q)", d1: "g * (1 + p * q)", d2: "g * p * q - g", d3: "g * p * q", d4: "g * (p + q) + g" }, [],
        T("İki pozitif tam sayının EBOB'u ve EKOK'u şekilde verilmiştir. Bu iki sayının toplamı en az kaçtır?",
          "The gcd and lcm of two positive integers are given in the figure. What is the least possible sum of the two numbers?",
          "ggT und kgV zweier positiver ganzer Zahlen stehen in der Abbildung. Wie groß ist die kleinstmögliche Summe der beiden Zahlen?"),
        S(["Sayılar {g}u ve {g}v biçimindedir; u ile v aralarında asal ve u · v = {=g*p*q} / {g} = {=p*q}.", "Seçenekler (1, {=p*q}) ve ({p}, {q}); toplamlar {=g*(1+p*q)} ve {=g*(p+q)}.", "En küçük toplam {x}."],
          ["The numbers are {g}u and {g}v with u, v coprime and u · v = {=g*p*q} / {g} = {=p*q}.", "The options are (1, {=p*q}) and ({p}, {q}), with sums {=g*(1+p*q)} and {=g*(p+q)}.", "The least sum is {x}."],
          ["Die Zahlen sind {g}u und {g}v mit teilerfremden u, v und u · v = {=g*p*q} / {g} = {=p*q}.", "Möglich sind (1, {=p*q}) und ({p}, {q}) mit Summen {=g*(1+p*q)} und {=g*(p+q)}.", "Die kleinste Summe ist {x}."])),
      K({ ...EP, p: "m", q: "n", k: { min: 2, max: 15 }, S: "k * (m + n)", x: "k * m", d1: "k * n", d2: "k", d3: "m + n", d4: "k * m + m" }, [],
        T("Sadeleştirildiğinde şekildeki kesre eşit olan a / b kesrinde a + b toplamı şekilde verilmiştir. a kaçtır?",
          "The fraction a / b equals the reduced fraction in the figure, and a + b is given there too. What is a?",
          "Der Bruch a / b ist gekürzt gleich dem Bruch der Abbildung, und a + b steht ebenfalls dort. Wie groß ist a?"),
        S(["a = {m}k ve b = {n}k biçimindedir (k, a ile b'nin EBOB'u).", "a + b = {=m+n}k = {S}, k = {k}.", "a = {m} · {k} = {x}."],
          ["a = {m}k and b = {n}k, where k is the gcd of a and b.", "a + b = {=m+n}k = {S}, so k = {k}.", "a = {m} · {k} = {x}."],
          ["a = {m}k und b = {n}k, k ist der ggT von a und b.", "a + b = {=m+n}k = {S}, also k = {k}.", "a = {m} · {k} = {x}."])),
    ],
  });
})();
