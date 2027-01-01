// MATEMATİK · 10. sınıf (Maarif MAT.10.3 sayılar: asal çarpanlar ve bölenler; EBOB, EKOK, aralarında asal;
// bölünebilme ve kalan), kolay düzey: çarpan ağacı ve asal çarpanlar, EBOB ve EKOK'un doğrudan kullanımı,
// bölünebilme kurallarıyla rakam ve kalan bulma (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-sayilar-kolay-uc.js sayıyı deneme bölmesiyle çarpanlarına
// ayırır, EBOB ve EKOK'u Öklid algoritmasıyla bulur, rakamları ve aralıktaki sayıları tek tek dener.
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
    "mat-10-asal-carpan-kolay": [
      (v, f) => carpanAgaci(f, "?", v.p, [v.q * v.r, v.q, v.r], L(f, "renkli düğümler asal sayılar", "shaded nodes are primes", "farbige Knoten sind Primzahlen")),
      (v, f) => kutu(f, ["N = 2^" + v.a + " · 5^" + v.b, L(f, "N sayısının sonundaki sıfırlar", "trailing zeros of N", "Endnullen von N")]),
      (v, f) => kutu(f, ["N = " + v.N, L(f, "en büyük asal çarpan", "largest prime factor", "größter Primfaktor")]),
      (v, f) => carpanAgaci(f, v.N, 2, [v.N / 2, v.q2, v.N / (2 * v.q2)], L(f, "ağacı asal sayılara kadar sürdürün", "continue the tree down to primes", "Baum bis zu Primzahlen fortsetzen"), false),
      (v, f) => kutu(f, ["N = " + v.N, L(f, "üç farklı asal çarpanı var", "three different prime factors", "drei verschiedene Primfaktoren")]),
    ],
    "mat-10-ebob-ekok-kolay": [
      (v, f) => kutu(f, ["a = 2^" + v.p + " · 3^" + v.q, "b = 2^" + v.r + " · 3^" + v.s]),
      (v, f) => kutu(f, ["a = " + v.g * v.m, "b = " + v.g * v.n]),
      (v, f) => kutu(f, [L(f, "EBOB(a, b) = ", "gcd(a, b) = ", "ggT(a, b) = ") + v.g, L(f, "EKOK(a, b) = ", "lcm(a, b) = ", "kgV(a, b) = ") + v.g * v.m * v.n, "a = " + v.g * v.m]),
      (v, f) => kutu(f, [L(f, v.g * v.m + " kalemlik paketler", "packs of " + v.g * v.m + " pens", "Packungen mit " + v.g * v.m + " Stiften"), L(f, v.g * v.n + " kalemlik paketler", "packs of " + v.g * v.n + " pens", "Packungen mit " + v.g * v.n + " Stiften")]),
      (v, f) => kutu(f, [L(f, v.g * v.m + " kırmızı boncuk", v.g * v.m + " red beads", v.g * v.m + " rote Perlen"), L(f, v.g * v.n + " mavi boncuk", v.g * v.n + " blue beads", v.g * v.n + " blaue Perlen")]),
    ],
    "mat-10-bolunme-kolay": [
      (v, f) => rakamlar(f, [v.u, v.vv, "a", v.w], L(f, "dört basamaklı sayı 9 ile bölünüyor", "the four-digit number is divisible by 9", "die vierstellige Zahl ist durch 9 teilbar")),
      (v, f) => rakamlar(f, [v.u, v.vv, v.w, v.z]),
      (v, f) => aralik(f, v.A, v.B, L(f, "uçlar dahil", "endpoints included", "Endpunkte eingeschlossen")),
      (v, f) => rakamlar(f, [v.u, v.vv, v.w, v.z], L(f, "25 ile bölümünden kalan", "remainder on division by 25", "Rest bei Division durch 25")),
      (v, f) => kutu(f, [L(f, "n iki basamaklı", "n has two digits", "n ist zweistellig"), v.a + " | n, " + v.b + " | n"]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Asal çarpanlar ----------
  const PR = "pick(ip, 2, 3, 5, 7, 11, 13)";
  add({
    id: "mat-10-asal-carpan-kolay", topic: "mat-sayilar", level: 1,
    ...K({ ip: { min: 1, max: 4 }, p: PR, iq: { min: 1, max: 6 }, q: "pick(iq, 2, 3, 5, 7, 11, 13)", ir: { min: 1, max: 6 }, r: "pick(ir, 2, 3, 5, 7, 11, 13)", x: "p * q * r", d1: "p + q + r", d2: "q * r", d3: "p * q", d4: "p * q * r + q" }, ["iq <= ir"],
      T("Şekildeki çarpan ağacında renkli düğümlerde asal sayılar vardır. Ağacın en üstündeki sayı kaçtır?",
        "In the factor tree in the figure the shaded nodes hold primes. What number is at the top of the tree?",
        "Im Faktorbaum der Abbildung stehen in den farbigen Knoten Primzahlen. Welche Zahl steht ganz oben?"),
      S(["Sağ daldaki sayı {q} · {r} = {=q*r}.", "En üstteki sayı iki dalının çarpımıdır: {p} · {=q*r}.", "Sayı {x}."],
        ["The right branch holds {q} · {r} = {=q*r}.", "The top number is the product of its branches: {p} · {=q*r}.", "It is {x}."],
        ["Der rechte Ast hat {q} · {r} = {=q*r}.", "Die oberste Zahl ist das Produkt ihrer Äste: {p} · {=q*r}.", "Sie ist {x}."])),
    // Kurgular: çarpan ağacında en üstteki sayı, 2 ve 5 kuvvetlerinden sondaki sıfırlar, en büyük asal çarpan, asal çarpanların üsleri toplamı, en küçük ve en büyük asal çarpanların toplamı
    scenarios: [
      {},
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "min(a, b)", d1: "max(a, b)", d2: "a + b", d3: "a * b", d4: "min(a, b) + 1" }, ["a != b"],
        T("N = 2^{a} · 5^{b} sayısının sonunda kaç tane sıfır vardır?",
          "How many zeros are there at the end of N = 2^{a} · 5^{b}?",
          "Wie viele Nullen stehen am Ende von N = 2^{a} · 5^{b}?"),
        S(["Sondaki her sıfır bir 2 · 5 = 10 çarpanından gelir.", "{a} tane 2 ve {b} tane 5 ile en çok {x} tane 10 kurulur.", "N sayısının sonunda {x} sıfır vardır."],
          ["Each trailing zero comes from a factor 2 · 5 = 10.", "With {a} twos and {b} fives at most {x} tens can be formed.", "N ends in {x} zeros."],
          ["Jede Endnull kommt von einem Faktor 2 · 5 = 10.", "Mit {a} Zweien und {b} Fünfen bildet man höchstens {x} Zehner.", "N endet auf {x} Nullen."])),
      K({ a: { min: 1, max: 4 }, ip: { min: 1, max: 6 }, x: "pick(ip, 7, 11, 13, 17, 19, 23)", N: "2 ^ a * 3 * x", d1: "3", d2: "2 ^ a", d3: "x + 2", d4: "3 * x" }, ["d2 != 3"],
        T("{N} sayısının en büyük asal çarpanı kaçtır?",
          "What is the largest prime factor of {N}?",
          "Was ist der größte Primfaktor von {N}?"),
        S(["{N} sayısı 2 ile bölündükçe bölünür: {N} = 2^{a} · {=3*x}.", "{=3*x} = 3 · {x}; {x} asal bir sayıdır.", "En büyük asal çarpan {x}."],
          ["Divide {N} by 2 as long as possible: {N} = 2^{a} · {=3*x}.", "{=3*x} = 3 · {x}, and {x} is prime.", "The largest prime factor is {x}."],
          ["{N} so oft wie möglich durch 2 teilen: {N} = 2^{a} · {=3*x}.", "{=3*x} = 3 · {x}, und {x} ist prim.", "Der größte Primfaktor ist {x}."])),
      K({ a: { min: 2, max: 5 }, b: { min: 1, max: 4 }, N: "2 ^ a * 3 ^ b", q2: "2", x: "a + b", d1: "a * b", d2: "(a + 1) * (b + 1)", d3: "a + b + 1", d4: "a + b - 1" }, [],
        T("Şekildeki çarpan ağacı {N} sayısıyla başlıyor. Ağaç asal sayılara kadar sürdürülüp {N} = 2^m · 3^n biçiminde yazılırsa m + n toplamı kaç olur?",
          "The factor tree in the figure starts with {N}. If it is continued down to primes and written as {N} = 2^m · 3^n, what is m + n?",
          "Der Faktorbaum beginnt mit {N}. Setzt man ihn bis zu Primzahlen fort und schreibt {N} = 2^m · 3^n, wie groß ist m + n?"),
        S(["{N} sayısı 2 ile {a} kez bölünür ve {=3^b} kalır.", "{=3^b} = 3^{b}; böylece {N} = 2^{a} · 3^{b}.", "m + n = {a} + {b} = {x}."],
          ["{N} can be divided by 2 {a} times, leaving {=3^b}.", "{=3^b} = 3^{b}, so {N} = 2^{a} · 3^{b}.", "m + n = {a} + {b} = {x}."],
          ["{N} ist {a}-mal durch 2 teilbar, übrig bleibt {=3^b}.", "{=3^b} = 3^{b}, also {N} = 2^{a} · 3^{b}.", "m + n = {a} + {b} = {x}."])),
      K({ i1: { min: 1, max: 3 }, j2: { min: 1, max: 3 }, j3: { min: 1, max: 3 }, p1: "pick(i1, 2, 3, 5)", p2: "pick(i1 + j2, 3, 5, 7, 11, 13, 17)", p3: "pick(i1 + j2 + j3, 5, 7, 11, 13, 17, 19, 23, 29, 31)", N: "p1 * p2 * p3", x: "p1 + p3", d1: "p1 + p2 + p3", d2: "p3 - p1", d3: "p2 + p3", d4: "p1 * p3" }, ["p1 < p2", "p2 < p3"],
        T("{N} sayısının üç farklı asal çarpanı vardır. En küçük ve en büyük asal çarpanlarının toplamı kaçtır?",
          "{N} has three different prime factors. What is the sum of its smallest and largest prime factors?",
          "{N} hat drei verschiedene Primfaktoren. Wie groß ist die Summe aus kleinstem und größtem?"),
        S(["En küçük asal sayılardan başlanarak bölünür: {N} = {p1} · {=p2*p3}.", "{=p2*p3} = {p2} · {p3}.", "En küçük {p1}, en büyük {p3}: toplam {x}."],
          ["Divide starting from the smallest primes: {N} = {p1} · {=p2*p3}.", "{=p2*p3} = {p2} · {p3}.", "Smallest {p1}, largest {p3}: sum {x}."],
          ["Man teilt ab den kleinsten Primzahlen: {N} = {p1} · {=p2*p3}.", "{=p2*p3} = {p2} · {p3}.", "Kleinster {p1}, größter {p3}: Summe {x}."])),
    ],
  });

  // ---------- 2) EBOB ve EKOK ----------
  const AP = { ia: { min: 1, max: 10 }, m: "pick(ia, 2, 3, 2, 3, 4, 3, 5, 2, 4, 5)", n: "pick(ia, 3, 4, 5, 5, 5, 7, 6, 7, 7, 7)", g: { min: 2, max: 6 } };
  add({
    id: "mat-10-ebob-ekok-kolay", topic: "mat-sayilar", level: 1,
    ...K({ p: { min: 0, max: 3 }, q: { min: 0, max: 3 }, r: { min: 0, max: 3 }, s: { min: 0, max: 3 }, x: "2 ^ min(p, r) * 3 ^ min(q, s)", d1: "2 ^ max(p, r) * 3 ^ max(q, s)", d2: "2 ^ min(p, r) + 3 ^ min(q, s)", d3: "2 ^ min(p, r)", d4: "3 * 2 ^ min(p, r) * 3 ^ min(q, s)" }, ["p != r", "q != s"],
      T("Asal çarpanları şekilde verilen a ve b sayılarının en büyük ortak böleni (EBOB) kaçtır?",
        "The prime factorisations of a and b are given in the figure. What is their greatest common divisor?",
        "Die Primfaktorzerlegungen von a und b stehen in der Abbildung. Was ist ihr größter gemeinsamer Teiler?"),
      S(["EBOB, ortak asal çarpanların küçük üslüleri çarpılarak bulunur.", "2 için küçük üs {=min(p,r)}, 3 için küçük üs {=min(q,s)}.", "EBOB = 2^{=min(p,r)} · 3^{=min(q,s)} = {x}."],
        ["The gcd takes each common prime with its smaller exponent.", "For 2 the smaller exponent is {=min(p,r)}, for 3 it is {=min(q,s)}.", "gcd = 2^{=min(p,r)} · 3^{=min(q,s)} = {x}."],
        ["Der ggT nimmt jede gemeinsame Primzahl mit dem kleineren Exponenten.", "Für 2 ist er {=min(p,r)}, für 3 ist er {=min(q,s)}.", "ggT = 2^{=min(p,r)} · 3^{=min(q,s)} = {x}."])),
    // Kurgular: asal çarpanlardan EBOB, iki sayının EKOK'u, EBOB · EKOK = a · b ile eksik sayı, eşit sayıda kalem için en az paket, eşit bileklikler için en çok bileklik
    scenarios: [
      {},
      K({ ...AP, x: "g * m * n", d1: "g", d2: "g * g * m * n", d3: "m * n", d4: "g * m * n + g" }, [],
        T("Şekilde verilen a ve b sayılarının en küçük ortak katı (EKOK) kaçtır?",
          "What is the least common multiple of the numbers a and b given in the figure?",
          "Was ist das kleinste gemeinsame Vielfache der Zahlen a und b der Abbildung?"),
        S(["a = {g} · {m}, b = {g} · {n}; {m} ile {n} aralarında asaldır.", "EBOB(a, b) = {g}.", "EKOK = {g} · {m} · {n} = {x}."],
          ["a = {g} · {m}, b = {g} · {n}; {m} and {n} are coprime.", "gcd(a, b) = {g}.", "lcm = {g} · {m} · {n} = {x}."],
          ["a = {g} · {m}, b = {g} · {n}; {m} und {n} sind teilerfremd.", "ggT(a, b) = {g}.", "kgV = {g} · {m} · {n} = {x}."])),
      K({ ...AP, x: "g * n", d1: "g * m * n", d2: "g * m", d3: "m * n", d4: "g * n + g" }, [],
        T("İki pozitif tam sayının EBOB'u ve EKOK'u ile bu sayılardan biri şekilde verilmiştir. Öbür sayı kaçtır?",
          "The gcd and lcm of two positive integers and one of the numbers are given in the figure. What is the other number?",
          "ggT und kgV zweier positiver ganzer Zahlen sowie eine der Zahlen stehen in der Abbildung. Wie heißt die andere Zahl?"),
        S(["EBOB(a, b) · EKOK(a, b) = a · b.", "{g} · {=g*m*n} = {=g*m} · b.", "b = {x}."],
          ["gcd(a, b) · lcm(a, b) = a · b.", "{g} · {=g*m*n} = {=g*m} · b.", "b = {x}."],
          ["ggT(a, b) · kgV(a, b) = a · b.", "{g} · {=g*m*n} = {=g*m} · b.", "b = {x}."])),
      K({ ...AP, x: "m + n", d1: "g * m * n", d2: "g", d3: "m * n", d4: "m + n + 1" }, [],
        T("Bir kırtasiye, şekildeki iki türden paketlerle iki türden de toplam eşit sayıda kalem almak istiyor. Bunun için en az kaç paket (iki türün toplamı) alması gerekir?",
          "A stationery shop wants the same total number of pens from each of the two kinds of packs in the figure. At least how many packs (both kinds together) must it buy?",
          "Ein Schreibwarenladen will von beiden Packungsarten der Abbildung gleich viele Stifte. Wie viele Packungen (beide Arten zusammen) muss er mindestens kaufen?"),
        S(["Her türden alınan kalem sayısı hem {=g*m} hem {=g*n} sayısının katıdır; en az EKOK = {=g*m*n}.", "{=g*m*n} / {=g*m} = {n} paket ve {=g*m*n} / {=g*n} = {m} paket.", "En az {n} + {m} = {x} paket."],
          ["The number of pens of each kind is a multiple of both {=g*m} and {=g*n}; the least is the lcm = {=g*m*n}.", "{=g*m*n} / {=g*m} = {n} packs and {=g*m*n} / {=g*n} = {m} packs.", "At least {n} + {m} = {x} packs."],
          ["Die Stiftzahl je Art ist Vielfaches von {=g*m} und {=g*n}; mindestens das kgV = {=g*m*n}.", "{=g*m*n} / {=g*m} = {n} und {=g*m*n} / {=g*n} = {m} Packungen.", "Mindestens {n} + {m} = {x} Packungen."])),
      K({ ...AP, x: "g", d1: "g * m * n", d2: "m + n", d3: "g * m", d4: "g + 1" }, [],
        T("Şekildeki boncukların hepsi kullanılarak bileklikler yapılacak. Her bileklikte eşit sayıda kırmızı ve eşit sayıda mavi boncuk olacaksa en çok kaç bileklik yapılabilir?",
          "Bracelets are made using all the beads in the figure. If each bracelet must have the same number of red and the same number of blue beads, at most how many bracelets can be made?",
          "Aus allen Perlen der Abbildung werden Armbänder gemacht. Jedes soll gleich viele rote und gleich viele blaue Perlen haben. Wie viele Armbänder sind höchstens möglich?"),
        S(["Bileklik sayısı hem {=g*m} hem {=g*n} sayısını bölmelidir.", "En büyük ortak bölen EBOB({=g*m}, {=g*n}) = {g}.", "En çok {x} bileklik yapılır."],
          ["The number of bracelets must divide both {=g*m} and {=g*n}.", "The greatest common divisor is gcd({=g*m}, {=g*n}) = {g}.", "At most {x} bracelets."],
          ["Die Zahl der Armbänder muss {=g*m} und {=g*n} teilen.", "Der größte gemeinsame Teiler ist ggT({=g*m}, {=g*n}) = {g}.", "Höchstens {x} Armbänder."])),
    ],
  });

  // ---------- 3) Bölünebilme ----------
  const DV = { u: { min: 1, max: 9 }, vv: { min: 0, max: 9 }, w: { min: 0, max: 9 }, z: { min: 0, max: 9 }, N: "1000 * u + 100 * vv + 10 * w + z", t: "u + vv + w + z" };
  add({
    id: "mat-10-bolunme-kolay", topic: "mat-sayilar", level: 1,
    ...K({ u: { min: 1, max: 9 }, vv: { min: 0, max: 9 }, w: { min: 0, max: 9 }, r: "(u + vv + w) % 9", x: "9 - r", d1: "10 - r", d2: "if(r > 1, r, r + 2)", d3: "if(x > 2, x - 2, x + 3)", d4: "(u + vv + w + 9 - r) / 9" }, ["r != 0"],
      T("Şekildeki dört basamaklı sayı 9 ile tam bölünüyorsa a rakamı kaçtır?",
        "The four-digit number in the figure is divisible by 9. What is the digit a?",
        "Die vierstellige Zahl der Abbildung ist durch 9 teilbar. Welche Ziffer ist a?"),
      S(["9 ile bölünebilmek için rakamlar toplamı 9'un katı olmalıdır.", "Bilinen rakamların toplamı {=u+vv+w}; a eklendiğinde 9'un katı olmalı.", "a = {x}; toplam {=u+vv+w+x} olur."],
        ["For divisibility by 9 the digit sum must be a multiple of 9.", "The known digits add up to {=u+vv+w}; adding a must give a multiple of 9.", "a = {x}; the sum becomes {=u+vv+w+x}."],
        ["Für Teilbarkeit durch 9 muss die Quersumme ein Vielfaches von 9 sein.", "Die bekannten Ziffern ergeben {=u+vv+w}; mit a muss ein Vielfaches von 9 entstehen.", "a = {x}; die Summe wird {=u+vv+w+x}."])),
    // Kurgular: 9 ile bölünmeyi sağlayan rakam, rakamlar toplamıyla 9'a bölümden kalan, aralıktaki katların sayısı, son iki basamakla 25'e bölümden kalan, iki sayının da katı olan iki basamaklı sayıların toplamı
    scenarios: [
      {},
      K({ ...DV, x: "N % 9", d1: "t", d2: "x + 1", d3: "N % 10", d4: "9 - x" }, ["x != 0"],
        T("Şekildeki sayının 9 ile bölümünden kalan kaçtır?",
          "What is the remainder when the number in the figure is divided by 9?",
          "Welchen Rest lässt die Zahl der Abbildung bei Division durch 9?"),
        S(["Bir sayının 9 ile bölümünden kalan, rakamları toplamının 9 ile bölümünden kalana eşittir.", "Rakamlar toplamı {u} + {vv} + {w} + {z} = {t}.", "{t} sayısının 9 ile bölümünden kalan {x}."],
          ["The remainder on division by 9 equals the remainder of the digit sum.", "Digit sum {u} + {vv} + {w} + {z} = {t}.", "{t} leaves remainder {x} on division by 9."],
          ["Der Neunerrest ist der Rest der Quersumme.", "Quersumme {u} + {vv} + {w} + {z} = {t}.", "{t} lässt bei 9 den Rest {x}."])),
      K({ A: { min: 10, max: 99 }, sp: { min: 50, max: 300 }, B: "A + sp", d: { min: 3, max: 12 }, x: "floor(B / d) - floor((A - 1) / d)", d1: "x + 2", d2: "x + 1", d3: "x - 1", d4: "floor(B / d)" }, [],
        T("Şekilde gösterilen [{A}, {B}] aralığında {d} ile tam bölünen kaç tam sayı vardır?",
          "How many integers in the interval [{A}, {B}] shown in the figure are divisible by {d}?",
          "Wie viele ganze Zahlen im Intervall [{A}, {B}] der Abbildung sind durch {d} teilbar?"),
        S(["1'den {B} sayısına kadar {d} ile bölünenler {=floor(B/d)} tanedir.", "1'den {=A-1} sayısına kadar olanlar {=floor((A-1)/d)} tanedir.", "Aralıkta {=floor(B/d)} − {=floor((A-1)/d)} = {x} sayı vardır."],
          ["From 1 to {B} there are {=floor(B/d)} multiples of {d}.", "From 1 to {=A-1} there are {=floor((A-1)/d)}.", "The interval contains {=floor(B/d)} − {=floor((A-1)/d)} = {x}."],
          ["Von 1 bis {B} gibt es {=floor(B/d)} Vielfache von {d}.", "Von 1 bis {=A-1} sind es {=floor((A-1)/d)}.", "Im Intervall liegen {=floor(B/d)} − {=floor((A-1)/d)} = {x}."])),
      K({ ...DV, x: "N % 25", d1: "N % 100", d2: "z", d3: "x + 5", d4: "25 - x" }, ["x != 0", "x != 25 - x"],
        T("Şekildeki dört basamaklı sayının 25 ile bölümünden kalan kaçtır?",
          "What is the remainder when the four-digit number in the figure is divided by 25?",
          "Welchen Rest lässt die vierstellige Zahl der Abbildung bei Division durch 25?"),
        S(["100 sayısı 25'in katı olduğundan kalan, son iki basamağın oluşturduğu sayıya bakılarak bulunur.", "Son iki basamak {=10*w+z}.", "{=10*w+z} sayısının 25 ile bölümünden kalan {x}."],
          ["Since 100 is a multiple of 25, only the number formed by the last two digits matters.", "The last two digits form {=10*w+z}.", "{=10*w+z} leaves remainder {x} on division by 25."],
          ["Da 100 ein Vielfaches von 25 ist, zählt nur die Zahl aus den letzten zwei Ziffern.", "Sie ist {=10*w+z}.", "{=10*w+z} lässt bei 25 den Rest {x}."])),
      K({ ib: { min: 1, max: 10 }, a: "pick(ib, 2, 3, 2, 3, 2, 4, 3, 4, 5, 4)", b: "pick(ib, 3, 4, 5, 5, 7, 5, 7, 7, 7, 9)", Lc: "a * b", km: "floor(99 / Lc)", kn: "floor(9 / Lc)", x: "Lc * (km * (km + 1) - kn * (kn + 1)) / 2", d1: "km - kn", d2: "x - Lc", d3: "x + Lc", d4: "Lc * km" }, [],
        T("Hem {a} hem de {b} ile tam bölünen iki basamaklı sayıların toplamı kaçtır?",
          "What is the sum of the two-digit numbers divisible by both {a} and {b}?",
          "Wie groß ist die Summe der zweistelligen Zahlen, die durch {a} und durch {b} teilbar sind?"),
        S(["{a} ile {b} aralarında asal olduğundan sayılar {Lc} sayısının katlarıdır.", "İki basamaklı katlar {=Lc*(kn+1)}, …, {=Lc*km}; {=km-kn} tane.", "Toplam {Lc} · ({=kn+1} + … + {km}) = {x}."],
          ["{a} and {b} are coprime, so the numbers are multiples of {Lc}.", "The two-digit multiples are {=Lc*(kn+1)}, …, {=Lc*km}: {=km-kn} of them.", "Sum {Lc} · ({=kn+1} + … + {km}) = {x}."],
          ["{a} und {b} sind teilerfremd, also sind es Vielfache von {Lc}.", "Die zweistelligen Vielfachen sind {=Lc*(kn+1)}, …, {=Lc*km}: {=km-kn} Stück.", "Summe {Lc} · ({=kn+1} + … + {km}) = {x}."])),
    ],
  });
})();
