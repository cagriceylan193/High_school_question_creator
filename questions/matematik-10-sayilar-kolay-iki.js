// MATEMATİK · 10. sınıf (Maarif MAT.10.3 sayılar: asal sayılar, asal çarpanlar ve bölenler; bölme ve kalan),
// kolay düzey: bölenleri çiftler hâlinde bulma ve sayma, bölme eşitliği ve kalanlar, asal sayıları tanıma ve sayma
// (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-sayilar-kolay-iki.js bölenleri deneme bölmesiyle listeler,
// kalanı tekrarlı çıkarmayla bulur, asal sayıları Eratosthenes kalburuyla üretir.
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
    "mat-10-bolen-liste-kolay": [
      (v, f) => tablo(f, [[L(f, "bölen", "divisor", "Teiler"), 1, 2, 3], [L(f, "eşi", "partner", "Partner"), 6 * v.t, 3 * v.t, "?"]]),
      (v, f) => kutu(f, ["N = " + v.N, L(f, "üç farklı asal böleni var", "has three different prime divisors", "hat drei verschiedene Primteiler")]),
      (v, f) => kutu(f, [L(f, v.N + " öğrenci, eşit gruplar", v.N + " students, equal groups", v.N + " Lernende, gleich große Gruppen"), L(f, "her grupta en az 2 öğrenci", "at least 2 students per group", "mindestens 2 pro Gruppe"), L(f, "en az 2 grup", "at least 2 groups", "mindestens 2 Gruppen")]),
      (v, f) => kutu(f, ["N = " + v.N, L(f, "1 < en küçük bölen", "1 < smallest divisor", "1 < kleinster Teiler"), L(f, "en büyük bölen < N", "largest divisor < N", "größter Teiler < N")]),
      (v, f) => kutu(f, ["A = " + v.g * v.u, "B = " + v.g * v.w, L(f, "ortak pozitif bölenler", "common positive divisors", "gemeinsame positive Teiler")]),
    ],
    "mat-10-kalan-kolay": [
      (v, f) => kutu(f, ["A = " + v.b + " · " + v.q + " + " + v.r, "0 ≤ " + v.r + " < " + v.b]),
      (v, f) => kutu(f, ["A ÷ " + v.b + L(f, " → kalan ", " → remainder ", " → Rest ") + v.r, v.k + "A ÷ " + v.b + L(f, " → kalan ?", " → remainder ?", " → Rest ?")]),
      (v, f) => kutu(f, ["N ÷ 5: " + L(f, "bölüm ", "quotient ", "Quotient ") + v.q + L(f, ", kalan ", ", remainder ", ", Rest ") + v.r, "N ÷ 7: " + L(f, "kalan ?", "remainder ?", "Rest ?")]),
      (v, f) => kutu(f, ["N ÷ " + v.b + ": " + L(f, "bölüm ", "quotient ", "Quotient ") + v.q, L(f, "kalan en büyük olsun", "remainder as large as possible", "Rest möglichst groß")]),
      (v, f) => kutu(f, [L(f, v.N + " ceviz, " + v.k + " kişi", v.N + " walnuts, " + v.k + " people", v.N + " Walnüsse, " + v.k + " Personen"), L(f, "hiç artmasın", "nothing left over", "nichts bleibt übrig")]),
    ],
    "mat-10-asal-sayi-kolay": [
      (v, f) => kutu(f, ["[" + v.a + ", " + v.b + "]", L(f, "aralıktaki asal sayılar", "primes in the interval", "Primzahlen im Intervall")]),
      (v, f) => kutu(f, ["p + q = " + v.N, L(f, "p ve q asal, p < q", "p and q prime, p < q", "p und q prim, p < q")]),
      (v, f) => kutu(f, [v.N + " < p", L(f, "p asal, en küçük", "p prime, as small as possible", "p prim, möglichst klein")]),
      (v, f) => kutu(f, ["1, 2, 3, …, " + v.N, L(f, "asal olmayanlar", "the non-primes", "die Nicht-Primzahlen")]),
      (v, f) => kutu(f, ["(3, 5), (5, 7), (11, 13), …", L(f, "farkı 2 olan asal çiftler, ikisi de ", "prime pairs with difference 2, both ", "Primzahlpaare mit Abstand 2, beide ") + "< " + v.N]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const DG = (i) => "(x + " + i + ") % 9 + 1";
  // ---------- 1) Bölenleri çiftlerle bulma ----------
  add({
    id: "mat-10-bolen-liste-kolay", topic: "mat-sayilar", level: 1,
    ...K({ t: { min: 2, max: 12 }, N: "6 * t", x: "2 * t", d1: "3 * t", d2: "6 * t - 3", d3: "t", d4: "2 * t + 1" }, [],
      T("{N} sayısının pozitif bölenleri çiftler hâlinde yazılıyor; her çiftteki iki sayının çarpımı {N} sayısıdır. Tablodaki ? yerine hangi sayı gelmelidir?",
        "The positive divisors of {N} are written in pairs; the two numbers in each pair multiply to {N}. Which number belongs in place of ? in the table?",
        "Die positiven Teiler von {N} werden paarweise notiert; die beiden Zahlen jedes Paars ergeben multipliziert {N}. Welche Zahl gehört an die Stelle von ? in der Tabelle?"),
      S(["Her çiftin çarpımı {N} sayısıdır.", "3 ile eşleşen bölen e olsun: 3 · e = {N}.", "e = {N} / 3 = {x}."],
        ["Each pair multiplies to {N}.", "Let e be the partner of 3: 3 · e = {N}.", "e = {N} / 3 = {x}."],
        ["Jedes Paar ergibt das Produkt {N}.", "Sei e der Partner von 3: 3 · e = {N}.", "e = {N} / 3 = {x}."])),
    // Kurgular: bölen çiftinde eksik sayı, üç asal bölenin toplamı, öğrencileri eşit gruplara ayırma yolları, en küçük ve en büyük özel bölenin çarpımı, iki sayının ortak bölenleri
    scenarios: [
      {},
      K({ it: { min: 1, max: 8 }, p: "pick(it, 2, 2, 2, 3, 2, 2, 3, 2)", q: "pick(it, 3, 3, 5, 5, 3, 5, 5, 7)", r: "pick(it, 5, 7, 7, 7, 11, 11, 11, 11)", N: "p * q * r", x: "p + q + r", d1: "p * q", d2: "p + q", d3: "p + q + r + 1", d4: "q + r" }, [],
        T("{N} sayısının asal bölenlerinin toplamı kaçtır?",
          "What is the sum of the prime divisors of {N}?",
          "Wie groß ist die Summe der Primteiler von {N}?"),
        S(["{N} = {p} · {q} · {r}.", "Asal bölenler {p}, {q} ve {r}.", "Toplam {x}."],
          ["{N} = {p} · {q} · {r}.", "The prime divisors are {p}, {q} and {r}.", "Sum {x}."],
          ["{N} = {p} · {q} · {r}.", "Die Primteiler sind {p}, {q} und {r}.", "Summe {x}."])),
      K({ in: { min: 1, max: 8 }, N: "pick(in, 12, 18, 20, 24, 30, 36, 40, 48)", D: "pick(in, 6, 6, 6, 8, 8, 9, 8, 10)", x: "D - 2", d1: "D", d2: "D - 1", d3: "D + 1", d4: "N / 2" }, [],
        T("{N} öğrenci, eşit sayıda kişiden oluşan gruplara ayrılacak. Her grupta en az 2 öğrenci olacak ve en az 2 grup kurulacak. Grup büyüklüğü kaç farklı şekilde seçilebilir?",
          "{N} students will be split into groups of equal size, with at least 2 students per group and at least 2 groups. In how many ways can the group size be chosen?",
          "{N} Lernende werden in gleich große Gruppen geteilt, mit mindestens 2 pro Gruppe und mindestens 2 Gruppen. Auf wie viele Arten kann die Gruppengröße gewählt werden?"),
        S(["Grup büyüklüğü {N} sayısının bir bölenidir.", "{N} sayısının {D} pozitif böleni vardır; 1 ve {N} koşula uymaz.", "{D} − 2 = {x}."],
          ["The group size is a divisor of {N}.", "{N} has {D} positive divisors; 1 and {N} break the conditions.", "{D} − 2 = {x}."],
          ["Die Gruppengröße ist ein Teiler von {N}.", "{N} hat {D} positive Teiler; 1 und {N} verletzen die Bedingungen.", "{D} − 2 = {x}."])),
      K({ s: { min: 2, max: 9 }, t: { min: 2, max: 15 }, N: "s * t", x: "s * t", d1: "2 * s * t", d2: "s * t + 1", d3: "s * t - 1", d4: "s * t + s" }, ["t >= s"],
        T("{N} sayısının 1'den büyük en küçük böleni ile {N} sayısından küçük en büyük böleninin çarpımı kaçtır?",
          "What is the product of the smallest divisor of {N} greater than 1 and the largest divisor of {N} less than {N}?",
          "Wie groß ist das Produkt aus dem kleinsten Teiler von {N} größer als 1 und dem größten Teiler von {N} kleiner als {N}?"),
        S(["En küçük bölen m ise {N} / m de bir bölendir ve {N} sayısından küçük en büyük bölen odur.", "İki bölen aynı çiftin sayılarıdır.", "Çarpım {x}."],
          ["If the smallest divisor is m, then {N} / m is the largest divisor below {N}.", "The two divisors form one pair.", "Product {x}."],
          ["Ist m der kleinste Teiler, so ist {N} / m der größte Teiler unter {N}.", "Beide bilden ein Teilerpaar.", "Produkt {x}."])),
      K({ ig: { min: 1, max: 6 }, g: "pick(ig, 4, 6, 8, 9, 10, 12)", x: "pick(ig, 3, 4, 4, 3, 4, 6)", iu: { min: 1, max: 5 }, u: "pick(iu, 2, 3, 2, 3, 4)", w: "pick(iu, 3, 4, 5, 5, 5)", d1: "x + 1", d2: "x + 2", d3: "x - 1", d4: "x + 3" }, [],
        T("Şekildeki A ve B sayılarının kaç tane ortak pozitif böleni vardır?",
          "How many common positive divisors do the numbers A and B in the figure have?",
          "Wie viele gemeinsame positive Teiler haben die Zahlen A und B der Abbildung?"),
        S(["Ortak bölenler, EBOB(A, B) sayısının bölenleridir.", "EBOB(A, B) = {g}.", "{g} sayısının {x} pozitif böleni vardır."],
          ["The common divisors are the divisors of gcd(A, B).", "gcd(A, B) = {g}.", "{g} has {x} positive divisors."],
          ["Die gemeinsamen Teiler sind die Teiler von ggT(A, B).", "ggT(A, B) = {g}.", "{g} hat {x} positive Teiler."])),
    ],
  });

  // ---------- 2) Bölme ve kalan ----------
  add({
    id: "mat-10-kalan-kolay", topic: "mat-sayilar", level: 1,
    ...K({ b: { min: 4, max: 12 }, q: { min: 3, max: 20 }, r: { min: 1, max: 11 }, x: "b * q + r", d1: "b * q", d2: "b + q + r", d3: "b * (q + r)", d4: "b * q + r + b" }, ["r < b"],
      T("Şekildeki bölme eşitliğine göre A sayısı kaçtır?",
        "According to the division equation in the figure, what is A?",
        "Wie groß ist A nach der Divisionsgleichung der Abbildung?"),
      S(["Bölünen = bölen · bölüm + kalan.", "A = {=b*q} + {r}.", "A = {x}."],
        ["Dividend = divisor · quotient + remainder.", "A = {=b*q} + {r}.", "A = {x}."],
        ["Dividend = Divisor · Quotient + Rest.", "A = {=b*q} + {r}.", "A = {x}."])),
    // Kurgular: bölme eşitliğinden bölünen, katının kalanı, 5'e bölümden 7'ye bölümden kalana geçiş, kalan en büyükken sayı, eşit paylaşım için eklenecek en az miktar
    scenarios: [
      {},
      K({ b: { min: 5, max: 12 }, r: { min: 1, max: 11 }, k: { min: 2, max: 5 }, x: "(k * r) % b", d1: "k * r", d2: "r", d3: "(k * r) % b + 1", d4: "b - (k * r) % b" }, ["r < b", "(k * r) % b >= 1"],
        T("A sayısının {b} ile bölümünden kalan {r} ise {k}A sayısının {b} ile bölümünden kalan kaçtır?",
          "If A leaves remainder {r} when divided by {b}, what remainder does {k}A leave when divided by {b}?",
          "Lässt A bei Division durch {b} den Rest {r}, welchen Rest lässt {k}A bei Division durch {b}?"),
        S(["A = {b}m + {r} yazılır.", "{k}A = {b} · {k}m + {=k*r}.", "{=k*r} sayısının {b} ile bölümünden kalan {x}."],
          ["Write A = {b}m + {r}.", "{k}A = {b} · {k}m + {=k*r}.", "{=k*r} leaves remainder {x} when divided by {b}."],
          ["Schreibe A = {b}m + {r}.", "{k}A = {b} · {k}m + {=k*r}.", "{=k*r} lässt bei Division durch {b} den Rest {x}."])),
      K({ q: { min: 3, max: 30 }, r: { min: 1, max: 4 }, N: "5 * q + r", x: "(5 * q + r) % 7", d1: "x % 7 + 1", d2: "(x + 1) % 7 + 1", d3: "(x + 2) % 7 + 1", d4: "(x + 3) % 7 + 1" }, ["(5 * q + r) % 7 >= 1"],
        T("N sayısı 5 ile bölündüğünde bölüm {q}, kalan {r} oluyor. N sayısının 7 ile bölümünden kalan kaçtır?",
          "Dividing N by 5 gives quotient {q} and remainder {r}. What remainder does N leave when divided by 7?",
          "Teilt man N durch 5, erhält man den Quotienten {q} und den Rest {r}. Welchen Rest lässt N bei Division durch 7?"),
        S(["N = 5 · {q} + {r} = {N}.", "{N} = 7 · {=floor(N/7)} + {x}.", "Kalan {x}."],
          ["N = 5 · {q} + {r} = {N}.", "{N} = 7 · {=floor(N/7)} + {x}.", "Remainder {x}."],
          ["N = 5 · {q} + {r} = {N}.", "{N} = 7 · {=floor(N/7)} + {x}.", "Rest {x}."])),
      K({ b: { min: 3, max: 12 }, q: { min: 2, max: 30 }, x: "b * q + b - 1", d1: "b * q", d2: "b * q + b", d3: "b * q - 1", d4: "b * q + b - 2" }, [],
        T("Bir N doğal sayısı {b} ile bölündüğünde bölüm {q} oluyor. N en çok kaç olabilir?",
          "When a natural number N is divided by {b}, the quotient is {q}. What is the largest possible N?",
          "Teilt man eine natürliche Zahl N durch {b}, ist der Quotient {q}. Wie groß kann N höchstens sein?"),
        S(["Kalan bölenden küçüktür; en çok {=b-1} olabilir.", "N = {b} · {q} + {=b-1}.", "N = {x}."],
          ["The remainder is less than the divisor, at most {=b-1}.", "N = {b} · {q} + {=b-1}.", "N = {x}."],
          ["Der Rest ist kleiner als der Divisor, höchstens {=b-1}.", "N = {b} · {q} + {=b-1}.", "N = {x}."])),
      K({ k: { min: 3, max: 12 }, N: { min: 20, max: 150 }, x: "k - N % k", d1: "N % k", d2: "k", d3: "k - N % k + 1", d4: "floor(N / k)" }, ["N % k != 0"],
        T("{N} ceviz {k} kişiye eşit olarak paylaştırılacak. Hiç ceviz artmaması için en az kaç ceviz daha eklenmelidir?",
          "{N} walnuts are to be shared equally among {k} people. At least how many more walnuts must be added so that none is left over?",
          "{N} Walnüsse sollen gleichmäßig auf {k} Personen verteilt werden. Wie viele Walnüsse müssen mindestens dazukommen, damit keine übrig bleibt?"),
        S(["{N} = {k} · {=floor(N/k)} + {=N%k}.", "Bir tur daha dağıtmak için {k} − {=N%k} ceviz gerekir.", "En az {x} ceviz."],
          ["{N} = {k} · {=floor(N/k)} + {=N%k}.", "One more round needs {k} − {=N%k} walnuts.", "At least {x} walnuts."],
          ["{N} = {k} · {=floor(N/k)} + {=N%k}.", "Für eine weitere Runde fehlen {k} − {=N%k} Walnüsse.", "Mindestens {x} Walnüsse."])),
    ],
  });

  // ---------- 3) Asal sayılar ----------
  add({
    id: "mat-10-asal-sayi-kolay", topic: "mat-sayilar", level: 1,
    ...K({ ii: { min: 1, max: 12 }, a: "pick(ii, 1, 10, 20, 30, 40, 50, 1, 10, 20, 30, 40, 60)", b: "pick(ii, 10, 20, 30, 40, 50, 60, 20, 30, 40, 50, 60, 80)", x: "pick(ii, 4, 4, 2, 2, 3, 2, 8, 6, 4, 5, 5, 5)", d1: DG(0), d2: DG(1), d3: DG(2), d4: DG(3) }, [],
      T("Şekildeki kapalı aralıkta kaç tane asal sayı vardır?",
        "How many prime numbers are there in the closed interval in the figure?",
        "Wie viele Primzahlen liegen im abgeschlossenen Intervall der Abbildung?"),
      S(["Asal sayı, yalnız 1'e ve kendisine bölünen, 1'den büyük doğal sayıdır.", "Aralıktaki sayılar 2, 3, 5 ve 7 ile bölünebilme denenerek elenir.", "Asal sayıların sayısı {x}."],
        ["A prime is a natural number greater than 1 divisible only by 1 and itself.", "Cross out the numbers in the interval divisible by 2, 3, 5 or 7 (other than these primes).", "The number of primes is {x}."],
        ["Eine Primzahl ist eine natürliche Zahl größer als 1, die nur durch 1 und sich selbst teilbar ist.", "Streiche die Zahlen des Intervalls, die durch 2, 3, 5 oder 7 teilbar sind (außer diesen Primzahlen).", "Anzahl der Primzahlen {x}."])),
    // Kurgular: aralıktaki asal sayılar, toplamı tek olan iki asalın çarpımı, bir sayıdan büyük ilk asal, listede asal olmayanlar, ikiz asal çiftleri
    scenarios: [
      {},
      K({ iN: { min: 1, max: 10 }, N: "pick(iN, 5, 7, 9, 13, 15, 19, 21, 25, 33, 39)", x: "2 * (N - 2)", d1: "N - 2", d2: "N", d3: "2 * N", d4: "3 * (N - 2)" }, [],
        T("Şekildeki p ve q asal sayıları için p · q çarpımı kaçtır?",
          "For the primes p and q in the figure, what is p · q?",
          "Wie groß ist p · q für die Primzahlen p und q der Abbildung?"),
        S(["İki asal sayının toplamı tek ise biri çift olmalıdır.", "Tek çift asal sayı 2'dir: p = 2, q = {=N-2}.", "p · q = {x}."],
          ["If two primes have an odd sum, one of them must be even.", "The only even prime is 2: p = 2, q = {=N-2}.", "p · q = {x}."],
          ["Ist die Summe zweier Primzahlen ungerade, muss eine gerade sein.", "Die einzige gerade Primzahl ist 2: p = 2, q = {=N-2}.", "p · q = {x}."])),
      K({ iN: { min: 1, max: 12 }, N: "pick(iN, 20, 24, 30, 32, 38, 42, 44, 48, 54, 60, 62, 68)", x: "pick(iN, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71)", d1: "x + 2", d2: "x - 2", d3: "x + 4", d4: "x + 6" }, [],
        T("{N} sayısından büyük en küçük asal sayı kaçtır?",
          "What is the smallest prime number greater than {N}?",
          "Welche ist die kleinste Primzahl größer als {N}?"),
        S(["{=N+1} sayısından başlayarak sayılar sırayla denenir.", "2, 3, 5 ya da 7 ile bölünen sayılar elenir.", "İlk asal sayı {x}."],
          ["Test the numbers one by one starting from {=N+1}.", "Cross out those divisible by 2, 3, 5 or 7.", "The first prime is {x}."],
          ["Prüfe die Zahlen der Reihe nach ab {=N+1}.", "Streiche die durch 2, 3, 5 oder 7 teilbaren.", "Die erste Primzahl ist {x}."])),
      K({ iN: { min: 1, max: 6 }, N: "pick(iN, 10, 20, 30, 40, 50, 60)", P: "pick(iN, 4, 8, 10, 12, 15, 17)", x: "N - P", d1: "P", d2: "N - P - 1", d3: "N - P + 1", d4: "N / 2" }, [],
        T("Şekildeki listede asal olmayan kaç sayı vardır?",
          "How many numbers in the list in the figure are not prime?",
          "Wie viele Zahlen der Liste in der Abbildung sind keine Primzahlen?"),
        S(["1 ile {N} arasında {P} asal sayı vardır.", "1 asal değildir; o da asal olmayanlara katılır.", "Asal olmayanlar {N} − {P} = {x}."],
          ["There are {P} primes from 1 to {N}.", "1 is not prime, so it counts among the non-primes.", "Non-primes {N} − {P} = {x}."],
          ["Von 1 bis {N} gibt es {P} Primzahlen.", "1 ist keine Primzahl und zählt zu den Nicht-Primzahlen.", "Nicht-Primzahlen {N} − {P} = {x}."])),
      K({ iN: { min: 1, max: 5 }, N: "pick(iN, 20, 32, 45, 62, 75)", x: "pick(iN, 4, 5, 6, 7, 8)", d1: DG(0), d2: DG(1), d3: DG(2), d4: DG(3) }, [],
        T("Farkı 2 olan ve ikisi de {N} sayısından küçük kaç asal sayı çifti vardır?",
          "How many pairs of primes differ by 2 with both primes less than {N}?",
          "Wie viele Primzahlpaare mit Abstand 2 gibt es, bei denen beide Zahlen kleiner als {N} sind?"),
        S(["{N} sayısından küçük asal sayılar sırayla yazılır.", "Ardışık iki asal arasındaki fark 2 olan çiftler seçilir.", "Çift sayısı {x}."],
          ["List the primes below {N} in order.", "Pick the neighbouring primes whose difference is 2.", "Number of pairs {x}."],
          ["Schreibe die Primzahlen unter {N} der Reihe nach auf.", "Wähle die benachbarten Primzahlen mit Abstand 2.", "Anzahl der Paare {x}."])),
    ],
  });
})();
