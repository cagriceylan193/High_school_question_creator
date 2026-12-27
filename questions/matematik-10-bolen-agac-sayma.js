// MATEMATİK · 10. sınıf (Maarif MAT.10.3 sayılar: asal çarpanlar, bölenler, aralarında asal sayılar; MAT.10.5 sayma
// stratejileri): bölen sayısı ve bölen problemleri, asal çarpan ağacı, tablo ve ağaçla sayma (şekilli). Kalıplar 10.
// sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-bolen-agac-sayma.js bölenleri tek tek deneyerek, çarpan ağacını
// yeniden kurarak ve bütün durumları listeleyip sayarak çözer.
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

  const bolenSay = (n, kosul) => Array.from({ length: 40 }, (_, i) => i + 1).map((d) => "if(" + n + " % " + d + " == 0 && " + kosul.replace(/D/g, String(d)) + ", 1, 0)").join(" + ");
  const agac = (f, kok, dal, o) => {
    const s = f.svg(310, 60 + 46 * dal.length);
    let x = 155, y = 26; s.add(f.text(x, y, String(kok), { size: 14, cls: "b" }));
    dal.forEach(([p, kalan], i) => { const y2 = y + 46; s.add(f.line(x - 6, y + 6, x - 40, y2 - 14, "thin"), f.line(x + 6, y + 6, x + 40, y2 - 14, "thin"), f.circle(x - 46, y2 - 5, 14, "liq"), f.text(x - 46, y2, String(p), { size: 13, cls: "b" }), f.text(x + 46, y2, String(kalan), { size: 13, cls: "b" })); x = x + 46; y = y2; });
    if (o && o.not) s.add(f.text(155, 50 + 46 * dal.length, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const izgara = (f, m, n) => {
    const s = f.svg(310, 200), w = Math.min(220 / m, 140 / n), x0 = 155 - (m * w) / 2, y0 = 170;
    for (let i = 0; i <= m; i++) s.add(f.line(x0 + i * w, y0, x0 + i * w, y0 - n * w, "thin"));
    for (let j = 0; j <= n; j++) s.add(f.line(x0, y0 - j * w, x0 + m * w, y0 - j * w, "thin"));
    s.add(f.dot(x0, y0, 4), f.dot(x0 + m * w, y0 - n * w, 4), f.text(x0 - 10, y0 + 14, "A", { size: 13, cls: "b" }), f.text(x0 + m * w + 10, y0 - n * w - 6, "B", { size: 13, cls: "b" }));
    return s;
  };
  const koltuk = (f, n) => { const s = f.svg(310, 90); for (let i = 0; i < n; i++) s.add(f.rect(155 - (n * 38) / 2 + i * 38, 30, 32, 32, "liq"), f.text(155 - (n * 38) / 2 + i * 38 + 16, 52, String(i + 1), { size: 12 })); return s; };

  const SEKIL = {
    "mat-10-bolen-sayisi": [
      (v, f) => { const s = f.svg(310, 140); const r = [1, 2, 3].includes(v.n % 7) ? 3 : 2; for (let i = 0; i < 12; i++) s.add(f.rect(40 + (i % 6) * 38, 30 + Math.floor(i / 6) * 38, 34, 34, i < 9 ? "liq" : "thin")); s.add(f.text(155, 130, L(f, n2s(v) + " kare fayans, dikdörtgen dizilişler", n2s(v) + " square tiles, rectangular layouts", n2s(v) + " quadratische Fliesen, Rechteckanordnungen"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, ["n = " + us(v)], {}),
      (v, f) => kutu(f, ["n = " + us(v)], { not: L(f, "tam kare bölenler", "square divisors", "Quadratteiler") }),
      (v, f) => { const s = f.svg(310, 120); for (let i = 0; i < Math.min(v.n, 40); i++) s.add(f.circle(28 + (i % 20) * 13, 30 + Math.floor(i / 20) * 16, 5, "liq")); s.add(f.text(155, 110, L(f, v.n + " öğrenci", v.n + " students", v.n + " Schüler"), { size: 12, cls: "mut" })); return s; },
      (v, f) => kutu(f, ["n = " + v.p + " · " + v.q + " = " + v.p * v.q], {}),
    ],
    "mat-10-carpan-agaci": [
      (v, f) => agac(f, "?", [[v.p1, v.p2 * v.p3 * v.p4], [v.p2, v.p3 * v.p4], [v.p3, v.p4]]),
      (v, f) => agac(f, v.p1 * v.p2 * v.p3 * v.p4, [[v.p1, "A"], [v.p2, v.p3 * v.p4], ["B", v.p4]]),
      (v, f) => kutu(f, ["n = " + v.n], {}),
      (v, f) => kutu(f, ["n = " + us2(v)], {}),
      (v, f) => tablo(f, [[L(f, "Asal", "Prime", "Primzahl"), 2, 3, 5, 7], [L(f, "Üs", "Exponent", "Exponent"), v.a, v.b, v.c, v.e]]),
    ],
    "mat-10-sayma-strateji": [
      (v, f) => tablo(f, [["", L(f, "Tatlı 1", "Dessert 1", "Dessert 1"), L(f, "Tatlı 2", "Dessert 2", "Dessert 2"), L(f, "Tatlı 3", "Dessert 3", "Dessert 3")], [L(f, "Ana 1", "Main 1", "Haupt 1"), "✓", "✓", "✗"], [L(f, "Ana 2", "Main 2", "Haupt 2"), "✓", "✓", "✓"]]),
      (v, f) => { const s = f.svg(310, 215); s.add(f.text(30, 105, "●", { size: 14 })); for (let i = 0; i < 2; i++) { const y = 55 + i * 100; s.add(f.line(36, 100, 110, y, "thin"), f.text(120, y + 4, i ? "Y" : "T", { size: 12, cls: "b" })); for (let j = 0; j < 2; j++) { const y2 = y - 25 + j * 50; s.add(f.line(130, y, 200, y2, "thin"), f.text(210, y2 + 4, j ? "Y" : "T", { size: 12, cls: "b" })); for (let k = 0; k < 2; k++) s.add(f.line(220, y2, 262, y2 - 12 + k * 24, "thin"), f.text(272, y2 - 8 + k * 24, k ? "Y" : "T", { size: 11, cls: "b" })); } } return s; },
      (v, f) => { const s = f.svg(310, 80); [v.r1, v.r2, v.r3, v.r4, v.r5].forEach((r, i) => s.add(f.rect(40 + i * 48, 20, 40, 40, "liq"), f.text(60 + i * 48, 47, String(r), { size: 16, cls: "b" }))); return s; },
      (v, f) => izgara(f, v.m, v.n),
      (v, f) => koltuk(f, v.n),
    ],
  };
  function n2s(v) { return String(v.n); }
  function us(v) { return ["2" + (v.a > 1 ? "^" + v.a : ""), v.b ? "3" + (v.b > 1 ? "^" + v.b : "") : "", v.c ? "5" + (v.c > 1 ? "^" + v.c : "") : ""].filter(Boolean).join(" · ").replace(/\^(\d)/g, (m, d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]); }
  function us2(v) { return ["2" + (v.a > 1 ? "^" + v.a : ""), v.b ? "3" + (v.b > 1 ? "^" + v.b : "") : "", v.c ? "5" + (v.c > 1 ? "^" + v.c : "") : "", v.e ? "7" + (v.e > 1 ? "^" + v.e : "") : ""].filter(Boolean).join(" · ").replace(/\^(\d)/g, (m, d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]); }
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Bölen sayısı ve bölen problemleri ----------
  add({
    id: "mat-10-bolen-sayisi", topic: "mat-sayilar", level: 2,
    ...K({ a: { min: 1, max: 4 }, b: { min: 0, max: 3 }, c: { min: 0, max: 2 }, n: "pow(2, a) * pow(3, b) * pow(5, c)", x: "(a + 1) * (b + 1) * (c + 1)", d1: "a + b + c", d2: "x + 2", d3: "(a + 2) * (b + 1) * (c + 1)", d4: "x - 1" }, ["n <= 2000", "n >= 24", "x >= 6"],
      T("{n} özdeş kare fayans, boşluk kalmadan r satır ve s sütunluk dikdörtgen biçiminde dizilecektir (r · s = {n}). 1 × {n} ve {n} × 1 gibi satır sayısı farklı olan dizilişler ayrı sayıldığına göre kaç farklı diziliş vardır? ({n} = {if:a == 1|2|2<sup>{a}</sup>}{if:b == 0||{if:b == 1| · 3| · 3<sup>{b}</sup>}}{if:c == 0||{if:c == 1| · 5| · 5<sup>{c}</sup>}})",
        "{n} identical square tiles are laid without gaps as a rectangle of r rows and s columns (r · s = {n}). Layouts with a different number of rows, such as 1 × {n} and {n} × 1, count separately. How many layouts are there? ({n} = {if:a == 1|2|2<sup>{a}</sup>}{if:b == 0||{if:b == 1| · 3| · 3<sup>{b}</sup>}}{if:c == 0||{if:c == 1| · 5| · 5<sup>{c}</sup>}})",
        "{n} gleiche quadratische Fliesen werden lückenlos als Rechteck mit r Reihen und s Spalten gelegt (r · s = {n}). Anordnungen mit verschiedener Reihenzahl wie 1 × {n} und {n} × 1 zählen getrennt. Wie viele Anordnungen gibt es? ({n} = {if:a == 1|2|2<sup>{a}</sup>}{if:b == 0||{if:b == 1| · 3| · 3<sup>{b}</sup>}}{if:c == 0||{if:c == 1| · 5| · 5<sup>{c}</sup>}})"),
      S(["Her diziliş, r satır sayısının {n} sayısının bir pozitif böleni olmasıyla belirlenir.", "Bir bölende 2'nin üssü 0…{a}, 3'ün üssü 0…{b}, 5'in üssü 0…{c} olabilir.", "Bölen sayısı ({a} + 1) · ({b} + 1) · ({c} + 1) = {x}; diziliş sayısı {x}."],
        ["Each layout is fixed by the number of rows r, which must be a positive divisor of {n}.", "In a divisor the power of 2 is 0…{a}, of 3 is 0…{b}, of 5 is 0…{c}.", "Divisors ({a} + 1) · ({b} + 1) · ({c} + 1) = {x}; so {x} layouts."],
        ["Jede Anordnung ist durch die Reihenzahl r bestimmt, die ein positiver Teiler von {n} sein muss.", "In einem Teiler ist die Potenz von 2 0…{a}, von 3 0…{b}, von 5 0…{c}.", "Teiler ({a} + 1) · ({b} + 1) · ({c} + 1) = {x}; also {x} Anordnungen."])),
    // Kurgular: fayans dizilişleri, çift bölenler, tam kare bölenler, aralıktaki bölenlerle gruplama, aralarında asal sayılar
    scenarios: [
      {},
      K({ a: { min: 1, max: 4 }, b: { min: 0, max: 3 }, c: { min: 0, max: 2 }, n: "pow(2, a) * pow(3, b) * pow(5, c)", x: "a * (b + 1) * (c + 1)", d1: "(a + 1) * (b + 1) * (c + 1)", d2: "(b + 1) * (c + 1)", d3: "x + 1", d4: "2 * x" }, ["n <= 3000", "x >= 3", "b + c >= 1"],
        T("Asal çarpanlarına ayrılmış biçimi şekildeki gibi olan n sayısının kaç tane çift pozitif böleni vardır?",
          "How many even positive divisors does n, whose prime factorisation is shown, have?",
          "Wie viele gerade positive Teiler hat n mit der abgebildeten Primfaktorzerlegung?"),
        S(["Çift bir bölende 2'nin üssü en az 1 olmalıdır: 1…{a}, yani {a} seçenek.", "3'ün üssü için {=b+1}, 5'in üssü için {=c+1} seçenek vardır.", "Çift bölen sayısı {a} · {=b+1} · {=c+1} = {x}."],
          ["An even divisor needs the power of 2 to be at least 1: 1…{a}, so {a} choices.", "The power of 3 has {=b+1} choices and the power of 5 has {=c+1}.", "Even divisors {a} · {=b+1} · {=c+1} = {x}."],
          ["Ein gerader Teiler braucht die Potenz von 2 mindestens 1: 1…{a}, also {a} Möglichkeiten.", "Die Potenz von 3 hat {=b+1}, die von 5 {=c+1} Möglichkeiten.", "Gerade Teiler {a} · {=b+1} · {=c+1} = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: 0, max: 4 }, c: { min: 0, max: 3 }, n: "pow(2, a) * pow(3, b) * pow(5, c)", x: "(floor(a / 2) + 1) * (floor(b / 2) + 1) * (floor(c / 2) + 1)", d1: "(a + 1) * (b + 1) * (c + 1)", d2: "x + 1", d3: "x + 2", d4: "a + b + c + 1" }, ["n <= 50000", "x >= 2"],
        T("Asal çarpanlarına ayrılmış biçimi şekilde verilen n sayısını tam bölen pozitif tam sayılardan kaç tanesi bir tam karedir?",
          "Of the positive divisors of n, whose prime factorisation is shown, how many are perfect squares?",
          "Wie viele positive Teiler von n mit der abgebildeten Primfaktorzerlegung sind Quadratzahlen?"),
        S(["Bir tam karede her asal çarpanın üssü çifttir.", "2'nin üssü 0, 2, … ({=floor(a/2)+1} seçenek); 3'ün üssü {=floor(b/2)+1}, 5'in üssü {=floor(c/2)+1} seçenek.", "Tam kare bölen sayısı {x}."],
          ["In a perfect square every prime has an even exponent.", "The power of 2 is 0, 2, … ({=floor(a/2)+1} choices); 3 has {=floor(b/2)+1}, 5 has {=floor(c/2)+1} choices.", "Square divisors: {x}."],
          ["In einer Quadratzahl hat jede Primzahl einen geraden Exponenten.", "Die Potenz von 2 ist 0, 2, … ({=floor(a/2)+1} Möglichkeiten); 3 hat {=floor(b/2)+1}, 5 hat {=floor(c/2)+1}.", "Quadratteiler: {x}."])),
      K({ n: { min: 24, max: 40 }, lo: { min: 2, max: 4 }, hi: { min: 8, max: 15 }, x: bolenSay("n", "D >= lo && D <= hi"), d1: bolenSay("n", "1 == 1"), d2: "x + 1", d3: "x - 1", d4: "x + 2" }, ["x >= 3", "d1 != x + 1", "d1 != x + 2"],
        T("Bir öğretmen {n} öğrenciyi, her grupta eşit sayıda öğrenci olacak ve kimse dışarıda kalmayacak biçimde gruplara ayıracaktır. Bir gruptaki öğrenci sayısı en az {lo}, en çok {hi} olmalıdır (şekil). Kaç farklı grup büyüklüğü seçilebilir?",
          "A teacher splits {n} students into groups of equal size with nobody left over. A group must have at least {lo} and at most {hi} students (figure). How many different group sizes are possible?",
          "Eine Lehrkraft teilt {n} Schüler in gleich große Gruppen, ohne dass jemand übrig bleibt. Eine Gruppe muss mindestens {lo} und höchstens {hi} Schüler haben (Abbildung). Wie viele Gruppengrößen sind möglich?"),
        S(["Grup büyüklüğü {n} sayısını tam bölmelidir.", "{lo} ile {hi} arasındaki sayılar tek tek denenir; {n} sayısını kalansız bölenler seçilir.", "Uygun grup büyüklüğü sayısı {x}."],
          ["The group size must divide {n} exactly.", "Try each number from {lo} to {hi} and keep those dividing {n} without remainder.", "Possible group sizes: {x}."],
          ["Die Gruppengröße muss {n} ohne Rest teilen.", "Jede Zahl von {lo} bis {hi} prüfen und die Teiler von {n} behalten.", "Mögliche Gruppengrößen: {x}."])),
      K({ i: { min: 1, max: 5 }, j: { min: 2, max: 6 }, p: "pick(i, 2, 3, 5, 7, 11)", q: "pick(j, 2, 3, 5, 7, 11, 13)", x: "(p - 1) * (q - 1)", d1: "p * q - p - q", d2: "p + q", d3: "p * q - 1", d4: "x + 2" }, ["p < q"],
        T("n = {=p*q} sayısı şekildeki gibi iki asal sayının çarpımıdır. 1 ile {=p*q} arasındaki (ikisi dahil) tam sayılardan kaç tanesi n ile aralarında asaldır?",
          "n = {=p*q} is the product of two primes, as shown. Of the integers from 1 to {=p*q} (both included), how many are coprime to n?",
          "n = {=p*q} ist wie abgebildet das Produkt zweier Primzahlen. Wie viele der ganzen Zahlen von 1 bis {=p*q} (beide eingeschlossen) sind zu n teilerfremd?"),
        S(["Bir sayı n ile aralarında asal değilse {p} ya da {q} ile bölünür.", "{p} ile bölünenler {q} tane, {q} ile bölünenler {p} tane; ikisiyle birden bölünen yalnız {=p*q}.", "Aralarında asal olanlar {=p*q} − {q} − {p} + 1 = {x}."],
          ["A number not coprime to n is divisible by {p} or {q}.", "Multiples of {p}: {q}; multiples of {q}: {p}; only {=p*q} is a multiple of both.", "Coprime numbers: {=p*q} − {q} − {p} + 1 = {x}."],
          ["Eine nicht teilerfremde Zahl ist durch {p} oder {q} teilbar.", "Vielfache von {p}: {q}; von {q}: {p}; nur {=p*q} ist Vielfaches von beiden.", "Teilerfremde Zahlen: {=p*q} − {q} − {p} + 1 = {x}."])),
    ],
  });

  // ---------- 2) Asal çarpan ağacı ----------
  add({
    id: "mat-10-carpan-agaci", topic: "mat-sayilar", level: 2,
    ...K({ i1: { min: 1, max: 4 }, i2: { min: 1, max: 4 }, i3: { min: 1, max: 4 }, i4: { min: 1, max: 4 }, p1: "pick(i1, 2, 3, 5, 7)", p2: "pick(i2, 2, 3, 5, 7)", p3: "pick(i3, 2, 3, 5, 7)", p4: "pick(i4, 2, 3, 5, 7)", x: "p1 * p2 * p3 * p4", d1: "p1 + p2 + p3 + p4", d2: "p2 * p3 * p4", d3: "x + p1", d4: "2 * x" }, ["d1 != d2"],
      T("Şekildeki çarpan ağacında her dallanmada üstteki sayı, alttaki iki sayının çarpımıdır ve daire içindeki sayılar asaldır. En üstteki sayı kaçtır?",
        "In the factor tree, each number is the product of the two numbers below it, and the circled numbers are prime. What is the number at the top?",
        "Im Faktorbaum ist jede Zahl das Produkt der beiden Zahlen darunter; die eingekreisten Zahlen sind Primzahlen. Welche Zahl steht oben?"),
      S(["Ağaç aşağıdan yukarı çarpılarak kurulur: {p3} · {p4} = {=p3*p4}.", "{p2} · {=p3*p4} = {=p2*p3*p4}.", "En üst: {p1} · {=p2*p3*p4} = {x}."],
        ["Build the tree upwards by multiplying: {p3} · {p4} = {=p3*p4}.", "{p2} · {=p3*p4} = {=p2*p3*p4}.", "Top: {p1} · {=p2*p3*p4} = {x}."],
        ["Den Baum von unten nach oben multiplizieren: {p3} · {p4} = {=p3*p4}.", "{p2} · {=p3*p4} = {=p2*p3*p4}.", "Oben: {p1} · {=p2*p3*p4} = {x}."])),
    // Kurgular: ağacın tepesi, ağaçta eksik iki sayının toplamı, asal olmayan bölen sayısı, tam kare yapan en küçük çarpan, tam küp yapan en küçük çarpan
    scenarios: [
      {},
      K({ i1: { min: 1, max: 4 }, i2: { min: 1, max: 4 }, i3: { min: 1, max: 4 }, i4: { min: 1, max: 4 }, p1: "pick(i1, 2, 3, 5, 7)", p2: "pick(i2, 2, 3, 5, 7)", p3: "pick(i3, 2, 3, 5, 7)", p4: "pick(i4, 2, 3, 5, 7)", A: "p2 * p3 * p4", x: "A + p3", d1: "A", d2: "A * p3", d3: "A - p3", d4: "x + 1" }, [],
        T("Şekildeki asal çarpan ağacında A ve B ile gösterilen sayılar silinmiştir. A + B kaçtır?",
          "In the prime factor tree, the numbers marked A and B have been erased. What is A + B?",
          "Im Primfaktorbaum wurden die mit A und B markierten Zahlen gelöscht. Wie groß ist A + B?"),
        S(["A, ağacın tepesindeki sayının {p1} ile bölümüdür: A = {=p1*p2*p3*p4} / {p1} = {A}.", "B ile {p4} çarpımı {=p3*p4} olmalıdır: B = {p3}.", "A + B = {A} + {p3} = {x}."],
          ["A is the top number divided by {p1}: A = {=p1*p2*p3*p4} / {p1} = {A}.", "B times {p4} must be {=p3*p4}: B = {p3}.", "A + B = {A} + {p3} = {x}."],
          ["A ist die oberste Zahl geteilt durch {p1}: A = {=p1*p2*p3*p4} / {p1} = {A}.", "B mal {p4} muss {=p3*p4} sein: B = {p3}.", "A + B = {A} + {p3} = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 0, max: 3 }, c: { min: 0, max: 2 }, n: "pow(2, a) * pow(3, b) * pow(5, c)", w: "1 + if(b > 0, 1, 0) + if(c > 0, 1, 0)", x: "(a + 1) * (b + 1) * (c + 1) - w", d1: "(a + 1) * (b + 1) * (c + 1)", d2: "x - 1", d3: "x + 1", d4: "w + 1" }, ["n <= 3000", "x >= 4"],
        T("n = {n} sayısının kaç tane pozitif böleni asal değildir? (1 sayısı asal değildir.)",
          "How many positive divisors of n = {n} are not prime? (1 is not prime.)",
          "Wie viele positive Teiler von n = {n} sind keine Primzahl? (1 ist keine Primzahl.)"),
        S(["{n} = {if:a == 1|2|2<sup>{a}</sup>}{if:b == 0||{if:b == 1| · 3| · 3<sup>{b}</sup>}}{if:c == 0||{if:c == 1| · 5| · 5<sup>{c}</sup>}}; bölen sayısı ({a} + 1) · ({b} + 1) · ({c} + 1) = {=(a+1)*(b+1)*(c+1)}.", "Bu bölenlerden yalnız {w} tanesi asaldır: n'nin asal çarpanları.", "Asal olmayan bölenler {=(a+1)*(b+1)*(c+1)} − {w} = {x}; 1 de bunların içindedir."],
          ["{n} = {if:a == 1|2|2<sup>{a}</sup>}{if:b == 0||{if:b == 1| · 3| · 3<sup>{b}</sup>}}{if:c == 0||{if:c == 1| · 5| · 5<sup>{c}</sup>}}; number of divisors ({a} + 1) · ({b} + 1) · ({c} + 1) = {=(a+1)*(b+1)*(c+1)}.", "Only {w} of them are prime: the prime factors of n.", "Non-prime divisors {=(a+1)*(b+1)*(c+1)} − {w} = {x}; 1 is one of them."],
          ["{n} = {if:a == 1|2|2<sup>{a}</sup>}{if:b == 0||{if:b == 1| · 3| · 3<sup>{b}</sup>}}{if:c == 0||{if:c == 1| · 5| · 5<sup>{c}</sup>}}; Teileranzahl ({a} + 1) · ({b} + 1) · ({c} + 1) = {=(a+1)*(b+1)*(c+1)}.", "Nur {w} davon sind Primzahlen: die Primfaktoren von n.", "Nicht-prime Teiler {=(a+1)*(b+1)*(c+1)} − {w} = {x}; auch 1 gehört dazu."])),
      K({ a: { min: 1, max: 5 }, b: { min: 0, max: 3 }, c: { min: 0, max: 3 }, e: { min: 0, max: 2 }, x: "pow(2, a % 2) * pow(3, b % 2) * pow(5, c % 2) * pow(7, e % 2)", d1: "2 * x", d2: "3 * x", d3: "x * x", d4: "x + 1" }, ["x >= 2"],
        T("Asal çarpanlarına ayrılmış biçimi şekildeki gibi olan n sayısı, en küçük hangi k pozitif tam sayısıyla çarpılırsa n · k bir tam kare olur?",
          "n has the prime factorisation shown. What is the smallest positive integer k for which n · k is a perfect square?",
          "n hat die abgebildete Primfaktorzerlegung. Für welche kleinste positive ganze Zahl k ist n · k eine Quadratzahl?"),
        S(["Tam karede her asal çarpanın üssü çift olmalıdır.", "Üssü tek olan her asaldan bir tane daha gerekir.", "k, üssü tek olan asalların çarpımıdır: k = {x}."],
          ["In a perfect square every prime exponent is even.", "Each prime with an odd exponent needs one more factor.", "k is the product of the primes with odd exponents: k = {x}."],
          ["In einer Quadratzahl ist jeder Primexponent gerade.", "Jede Primzahl mit ungeradem Exponenten braucht einen Faktor mehr.", "k ist das Produkt der Primzahlen mit ungeradem Exponenten: k = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: 0, max: 4 }, c: { min: 0, max: 2 }, e: { min: 0, max: 1 }, x: "pow(2, (3 - a % 3) % 3) * pow(3, (3 - b % 3) % 3) * pow(5, (3 - c % 3) % 3) * pow(7, (3 - e % 3) % 3)", d1: "pow(2, a % 3) * pow(3, b % 3) * pow(5, c % 3) * pow(7, e % 3)", d2: "2 * x", d3: "x + 1", d4: "3 * x" }, ["x >= 2", "x <= 500", "d1 != x"],
        T("Bir bulmacada n sayısının asal çarpanlarının üsleri şekildeki tabloda verilmiştir. n, bir k sayısıyla çarpıldığında sonuç bir tam sayının küpü olmalıdır. k pozitif tam sayısı en az kaçtır?",
          "In a puzzle, the table gives the exponents of the primes in n. Multiplying n by k must give the cube of a whole number. What is the least positive integer k?",
          "In einem Rätsel gibt die Tabelle die Exponenten der Primfaktoren von n an. n mal k soll die dritte Potenz einer ganzen Zahl sein. Welches ist die kleinste mögliche positive ganze Zahl k?"),
        S(["Tam küpte her asal çarpanın üssü 3'ün katı olmalıdır.", "Her asalın üssü bir sonraki 3'ün katına tamamlanır.", "Gereken çarpanların çarpımı k = {x}."],
          ["In a perfect cube every prime exponent is a multiple of 3.", "Raise each exponent to the next multiple of 3.", "The product of the missing factors is k = {x}."],
          ["In einer Kubikzahl ist jeder Primexponent ein Vielfaches von 3.", "Jeden Exponenten bis zum nächsten Vielfachen von 3 ergänzen.", "Das Produkt der fehlenden Faktoren ist k = {x}."])),
    ],
  });

  // ---------- 3) Tablo ve ağaçla sayma ----------
  add({
    id: "mat-10-sayma-strateji", topic: "mat-olasilik", level: 2,
    ...K({ s: { min: 2, max: 6 }, x: "5 * s", d1: "6 * s", d2: "5", d3: "s + 5", d4: "4 * s" }, [],
      T("Bir lokantada {s} çeşit çorba, 2 çeşit ana yemek ve 3 çeşit tatlı vardır. Bir menü bir çorba, bir ana yemek ve bir tatlıdan oluşur; şekildeki tabloda ✗ ile gösterilen ana yemek–tatlı ikilisi birlikte sunulmuyor. Kaç farklı menü hazırlanabilir?",
        "A restaurant has {s} soups, 2 main courses and 3 desserts. A menu is one soup, one main course and one dessert; the main–dessert pair marked ✗ in the table is not served together. How many different menus are possible?",
        "Ein Lokal hat {s} Suppen, 2 Hauptgerichte und 3 Desserts. Ein Menü besteht aus je einer Suppe, einem Hauptgericht und einem Dessert; das in der Tabelle mit ✗ markierte Paar wird nicht zusammen serviert. Wie viele Menüs sind möglich?"),
      S(["Tablodan uygun ana yemek–tatlı ikilileri sayılır: 2 · 3 − 1 = 5.", "Her ikiliye {s} çorbadan biri eklenir.", "Menü sayısı 5 · {s} = {x}."],
        ["Count the allowed main–dessert pairs in the table: 2 · 3 − 1 = 5.", "Each pair goes with one of {s} soups.", "Menus: 5 · {s} = {x}."],
        ["Erlaubte Paare aus der Tabelle: 2 · 3 − 1 = 5.", "Zu jedem Paar kommt eine von {s} Suppen.", "Menüs: 5 · {s} = {x}."])),
    // Kurgular: tabloda yasaklı ikiliyle menü, ağaçta koşullu sonuçlar, rakam kartlarıyla tek sayı, ızgarada en kısa yollar, yan yana oturma
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, x: "pick(i, 3, 4, 7, 6)", d1: "8", d2: "pick(i, 4, 3, 6, 7)", d3: "5", d4: "2" }, [],
        T("Bir para üç kez atılıyor ve sonuçlar şekildeki ağaçla gösteriliyor (T: tura, Y: yazı). {if:i == 1|Tam olarak bir tura|{if:i == 2|En az iki tura|{if:i == 3|En az bir tura|Üç atışın hepsinin aynı olmadığı}}} gelen kaç sonuç vardır?",
          "A coin is tossed three times and the outcomes are shown in the tree (T: heads, Y: tails). How many outcomes have {if:i == 1|exactly one head|{if:i == 2|at least two heads|{if:i == 3|at least one head|not all three tosses the same}}}?",
          "Eine Münze wird dreimal geworfen; die Ergebnisse zeigt der Baum (T: Kopf, Y: Zahl). Wie viele Ergebnisse haben {if:i == 1|genau einmal Kopf|{if:i == 2|mindestens zweimal Kopf|{if:i == 3|mindestens einmal Kopf|nicht dreimal dasselbe}}}?"),
        S(["Ağacın 2 · 2 · 2 = 8 dalı vardır; her dal bir sonuçtur.", "Dallar tek tek koşula göre işaretlenir.", "Koşulu sağlayan sonuç sayısı {x}."],
          ["The tree has 2 · 2 · 2 = 8 branches; each is one outcome.", "Mark each branch against the condition.", "Outcomes satisfying it: {x}."],
          ["Der Baum hat 2 · 2 · 2 = 8 Äste; jeder ist ein Ergebnis.", "Jeden Ast mit der Bedingung prüfen.", "Passende Ergebnisse: {x}."])),
      K({ r1: { min: 1, max: 5 }, g2: { min: 1, max: 2 }, g3: { min: 1, max: 2 }, g4: { min: 1, max: 2 }, g5: { min: 1, max: 2 }, r2: "r1 + g2", r3: "r2 + g3", r4: "r3 + g4", r5: "r4 + g5", o: "r1 % 2 + r2 % 2 + r3 % 2 + r4 % 2 + r5 % 2", x: "12 * o", d1: "60", d2: "12 * (5 - o)", d3: "25 * o", d4: "x + 12" }, ["o >= 1", "o <= 4", "r5 <= 9"],
        T("Şekildeki beş rakam kartından üçü seçilip yan yana dizilerek üç basamaklı sayılar oluşturuluyor; bir kart yalnız bir kez kullanılabiliyor. Bu sayılardan kaç tanesi tek sayıdır?",
          "Three of the five digit cards shown are placed side by side to form three-digit numbers; each card can be used once. How many of these numbers are odd?",
          "Drei der fünf abgebildeten Ziffernkarten werden nebeneinandergelegt und bilden dreistellige Zahlen; jede Karte nur einmal. Wie viele davon sind ungerade?"),
        S(["Önce koşullu basamak doldurulur: birler basamağına {o} tek rakamdan biri gelir.", "Kalan dört karttan yüzler basamağına 4, onlar basamağına 3 seçenek vardır.", "Tek sayılar {o} · 4 · 3 = {x}."],
          ["Fill the restricted place first: the units digit is one of the {o} odd digits.", "From the remaining four cards: 4 choices for hundreds, 3 for tens.", "Odd numbers {o} · 4 · 3 = {x}."],
          ["Zuerst die eingeschränkte Stelle: Einer ist eine der {o} ungeraden Ziffern.", "Aus den übrigen vier Karten: 4 Möglichkeiten für Hunderter, 3 für Zehner.", "Ungerade Zahlen {o} · 4 · 3 = {x}."])),
      K({ m: { min: 2, max: 5 }, n: { min: 2, max: 4 }, x: "comb(m + n, m)", d1: "m * n", d2: "pow(2, m + n)", d3: "m + n", d4: "x + m" }, [],
        T("Şekildeki ızgarada yalnız sağa ya da yukarıya doğru çizgiler üzerinde ilerlenerek A noktasından B noktasına kaç farklı yoldan gidilebilir?",
          "On the grid, moving only right or up along the lines, how many different paths lead from A to B?",
          "Auf dem Gitter, nur nach rechts oder oben entlang der Linien: Wie viele Wege führen von A nach B?"),
        S(["Her kesişime ulaşan yol sayısı, solundaki ve altındaki kesişimlere ulaşan yolların toplamıdır.", "Alt ve sol kenardaki kesişimlere tek yol vardır; tablo bu kuralla adım adım doldurulur.", "B noktasına {x} yol ulaşır."],
          ["The number of paths to a crossing is the sum of the paths to the crossings left of it and below it.", "Crossings on the bottom and left edge have one path; fill the table step by step.", "{x} paths reach B."],
          ["Die Wegezahl zu einem Knoten ist die Summe der Wegezahlen zu den Knoten links und darunter.", "Knoten am unteren und linken Rand haben einen Weg; Tabelle Schritt für Schritt füllen.", "{x} Wege erreichen B."])),
      K({ n: { min: 4, max: 6 }, x: "2 * fact(n - 1)", d1: "fact(n)", d2: "fact(n - 1)", d3: "fact(n) - x", d4: "2 * (n - 1)" }, [],
        T("Şekildeki {n} koltuğa, aralarında Ece ile Can'ın da bulunduğu {n} arkadaş oturacaktır. Ece ile Can yan yana oturmak istediğine göre kaç farklı oturma düzeni vardır?",
          "{n} friends, including Ece and Can, sit on the {n} seats shown. Ece and Can want to sit next to each other. How many seating orders are possible?",
          "{n} Freunde, darunter Ece und Can, setzen sich auf die {n} abgebildeten Plätze. Ece und Can wollen nebeneinander sitzen. Wie viele Sitzordnungen gibt es?"),
        S(["Ece ile Can'ı tek bir blok gibi düşünelim: {=n-1} birim sıralanır, {=n-1}! = {=fact(n-1)} yol.", "Blok içinde Ece ile Can 2 farklı sırada oturabilir.", "Toplam 2 · {=fact(n-1)} = {x}."],
          ["Treat Ece and Can as one block: {=n-1} units are arranged in {=n-1}! = {=fact(n-1)} ways.", "Inside the block they can sit in 2 orders.", "Total 2 · {=fact(n-1)} = {x}."],
          ["Ece und Can als einen Block betrachten: {=n-1} Einheiten lassen sich auf {=n-1}! = {=fact(n-1)} Arten anordnen.", "Im Block gibt es 2 Reihenfolgen.", "Zusammen 2 · {=fact(n-1)} = {x}."])),
    ],
  });
})();
