// MATEMATİK · 9. sınıf (Maarif MAT.9.1 işlem özelliklerinin cebirsel ifadesi; MAT.9.2 doğrusal denklem ve
// eşitsizliklerle modellenen problemler), orta düzey: paydalı ve parantezli birinci dereceden denklemler;
// doğrusal eşitsizliklerin tam sayı çözümleri; cebirsel ifadelerin değeri ve sadeleştirilmesi (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-cebir-orta-uc.js denklemleri x'i tarayarak, eşitsizlikleri
// tam sayıları tek tek deneyerek, ifadeleri değişkenleri yerine koyarak hesaplar.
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
  const dogru = (f, a, b, isaretler, o) => {
    const s = f.svg(310, o && o.yuk ? o.yuk : 110), X = (v) => 25 + ((v - a) / (b - a)) * 260, Y = 60;
    s.add(f.arrow(15, Y, 297, Y));
    const hane = Math.max(String(Math.round(Math.abs(a))).length, String(Math.round(Math.abs(b))).length), adim = Math.max(1, Math.ceil((b - a) / (hane >= 3 ? 6 : 14)));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 4, X(v), Y + 4, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 18, String(v).replace("-", "−"), { size: 10 })); }
    (isaretler || []).forEach(([v, yz, sinif]) => s.add(f.dot(X(v), Y, 4), f.text(X(v), Y - 12, yz, { size: 12, cls: sinif || "b", halo: true })));
    if (o && o.aralik) { const [p, q] = o.aralik; s.add(f.line(X(p), Y - 26, X(q), Y - 26, "plot"), f.line(X(p), Y - 31, X(p), Y - 21, "ln"), f.line(X(q), Y - 31, X(q), Y - 21, "ln")); }
    if (o && o.not) s.add(f.text(155, (o.yuk || 110) - 6, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-paydali-denklem": [
      (v, f) => kutu(f, ["x/" + v.a + " + x/" + v.b + " = " + v.c]),
      (v, f) => { const s = f.svg(310, 130), W = 260, a = W * v.pa / v.qa, b = W * v.pb / v.qb; s.add(f.rect(25, 30, W, 28, "thin"), f.text(155, 22, L(f, "toplanan para", "money raised", "Erlös"), { size: 12, cls: "b" }), f.rect(25, 66, a, 22, "liq"), f.rect(25, 66, a, 22, "thin"), f.rect(25, 96, b, 22, "liq2"), f.rect(25, 96, b, 22, "thin"), f.text(25 + a - 6, 81, v.pa + "/" + v.qa + " " + L(f, "kitaplık", "library", "Bibliothek"), { size: 11, a: "end" }), f.text(25 + b - 6, 111, v.pb + "/" + v.qb + " " + L(f, "spor", "sports", "Sport"), { size: 11, a: "end" })); return s; },
      (v, f) => { const s = f.svg(310, 120), W = 260, h = W / 2, t = W / 3; s.add(f.rect(25, 30, W, 30, "liq"), f.rect(25, 30, W, 30, "thin"), f.rect(25, 70, h, 24, "liq2"), f.rect(25 + h, 70, t, 24, "liq"), f.rect(25, 70, h + t, 24, "thin"), f.text(155, 50, L(f, "sayı", "number", "Zahl"), { size: 12, cls: "b" }), f.text(25 + h / 2, 86, L(f, "yarısı", "half", "Hälfte"), { size: 11 }), f.text(25 + h + t / 2, 86, L(f, "üçte biri", "third", "Drittel"), { size: 11 }), f.text(155, 112, L(f, "toplam " + v.c, "sum " + v.c, "Summe " + v.c), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, [v.a + "(x − " + v.b + ") − " + v.c + "(x + " + v.d + ") = " + f.n(v.e)]),
      (v, f) => kutu(f, [L(f, "bir sayının " + v.a + " fazlasının " + v.b + " katı", v.b + " times (a number plus " + v.a + ")", v.b + "-mal (eine Zahl plus " + v.a + ")"), L(f, "= sayının " + v.c + " katı + " + v.d, "= " + v.c + " times the number + " + v.d, "= " + v.c + "-mal die Zahl + " + v.d)]),
    ],
    "mat-9-esitsizlik-orta": [
      (v, f) => kutu(f, [v.a + "x − " + v.b + " < " + v.c + "x + " + v.d], { not: L(f, "x tam sayı", "x is an integer", "x ist ganzzahlig") }),
      (v, f) => kutu(f, ["(x + " + v.a + ") / " + v.b + " ≥ " + v.c], { not: L(f, "x tam sayı", "x is an integer", "x ist ganzzahlig") }),
      (v, f) => kutu(f, [f.n(-v.a) + " < 2x + 1 ≤ " + v.b], { not: L(f, "tam sayı çözümler", "integer solutions", "ganzzahlige Lösungen") }),
      (v, f) => { const s = f.svg(310, 150); s.add(f.rect(70, 30, 170, 80, "liq"), f.rect(70, 30, 170, 80, "thin"), f.text(155, 24, "x + " + v.d + " cm", { size: 12 }), f.text(56, 74, "x", { size: 12, a: "end" }), f.text(155, 138, L(f, "çevre en çok " + v.P + " cm", "perimeter at most " + v.P + " cm", "Umfang höchstens " + v.P + " cm"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, ["2x − 3 > " + f.n(v.a), "x + 4 ≤ " + v.b]),
    ],
    "mat-9-ifade-deger": [
      (v, f) => kutu(f, ["a = " + f.n(v.a) + ",  b = " + f.n(v.b), "2a − 3b + ab"]),
      (v, f) => kutu(f, [v.p + "(x + " + v.q + ") − " + v.r + "(x − " + v.s + ")", "x = " + v.k]),
      (v, f) => { const s = f.svg(310, 140); s.add(f.rect(40, 30, 120, 70, "liq"), f.rect(160, 30, 110, 70, "liq2"), f.rect(40, 30, 230, 70, "thin"), f.text(100, 70, "a · c", { size: 12 }), f.text(215, 70, "b · c", { size: 12 }), f.text(155, 22, "a + b = " + v.ab, { size: 12 }), f.text(28, 70, "c", { size: 12, a: "end" }), f.text(155, 126, "c = " + v.c + " cm", { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, ["x − y = " + v.d, "y = " + v.y, "3x − 2y = ?"]),
      (v, f) => { const s = f.svg(310, 150); s.add(f.rect(70, 30, 170, 80, "liq"), f.rect(70, 30, 170, 80, "thin"), f.text(155, 24, "2x − " + v.b + " cm", { size: 12 }), f.text(56, 74, "x + " + v.a, { size: 12, a: "end" }), f.text(155, 138, L(f, "çevre " + v.P + " cm", "perimeter " + v.P + " cm", "Umfang " + v.P + " cm"), { size: 11, cls: "mut" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Paydalı ve parantezli denklemler ----------
  add({
    id: "mat-9-paydali-denklem", topic: "mat-cebir", level: 2,
    ...K({ jo: { min: 1, max: 6 }, a: "pick(jo, 2, 2, 3, 3, 4, 2)", b: "pick(jo, 3, 5, 4, 5, 5, 7)", t: { min: 1, max: 6 }, x: "a * b * t", c: "b * t + a * t", d1: "c", d2: "a * b * t / 2", d3: "x + a * b", d4: "x - b" }, ["d4 != d1", "d4 != d2"],
      T("x/{a} + x/{b} = {c} denklemini sağlayan x sayısı kaçtır (şekil)?",
        "Which number x satisfies x/{a} + x/{b} = {c} (figure)?",
        "Welche Zahl x erfüllt x/{a} + x/{b} = {c} (Abbildung)?"),
      S(["Paydaların en küçük ortak katı {=a*b}; her terim {=a*b} ile çarpılır.", "{b}x + {a}x = {=a*b*c}, yani {=a+b}x = {=a*b*c}.", "x = {x}."],
        ["The least common multiple of the denominators is {=a*b}; multiply every term by {=a*b}.", "{b}x + {a}x = {=a*b*c}, so {=a+b}x = {=a*b*c}.", "x = {x}."],
        ["Das kleinste gemeinsame Vielfache der Nenner ist {=a*b}; jeder Term wird mit {=a*b} multipliziert.", "{b}x + {a}x = {=a*b*c}, also {=a+b}x = {=a*b*c}.", "x = {x}."])),
    // Kurgular: iki kesirli terimin toplamı, kesir kadarlarının farkı, sayının yarısı ve üçte biri, iki parantezli denklem, sözle verilen denklem
    scenarios: [
      {},
      K({ jo: { min: 1, max: 4 }, pa: "pick(jo, 3, 2, 4, 5)", qa: "pick(jo, 4, 3, 5, 6)", pb: "pick(jo, 2, 1, 3, 3)", qb: "pick(jo, 3, 2, 4, 4)", t: { min: 2, max: 12 }, L: "qa * qb / pick(jo, 1, 1, 1, 2)", x: "25 * L * t", e: "pa * x / qa - pb * x / qb", d1: "x / 2", d2: "e * qa", d3: "x + L", d4: "e * qb" }, ["e > 0", "d1 != e", "d2 != x", "d4 != x", "d2 != d4", "d2 != d3", "d4 != d3"],
        T("Bir okul kermesinde toplanan paranın {pa}/{qa} kadarı kitaplığa, {pb}/{qb} kadarı spor malzemesine ayrılmıştır. Kitaplığa ayrılan para spor malzemesine ayrılandan {e} TL fazladır (şekil). Toplanan para kaç TL'dir?",
          "At a school fair, {pa}/{qa} of the money raised goes to the library and {pb}/{qb} to sports equipment. The library gets {e} TL more than sports equipment (figure). How many TL were raised?",
          "Auf einem Schulfest gehen {pa}/{qa} des Erlöses an die Bibliothek und {pb}/{qb} an Sportgeräte. Die Bibliothek erhält {e} TL mehr als die Sportgeräte (Abbildung). Wie viele TL wurden eingenommen?"),
        S(["Toplanan para x olsun: {pa}x/{qa} − {pb}x/{qb} = {e}.", "Fark {=pa*qb-pb*qa}x/{=qa*qb}; yani {=pa*qb-pb*qa}x = {=e*qa*qb}.", "x = {x} TL."],
          ["Let the amount be x: {pa}x/{qa} − {pb}x/{qb} = {e}.", "The difference is {=pa*qb-pb*qa}x/{=qa*qb}; so {=pa*qb-pb*qa}x = {=e*qa*qb}.", "x = {x} TL."],
          ["Der Betrag sei x: {pa}x/{qa} − {pb}x/{qb} = {e}.", "Die Differenz ist {=pa*qb-pb*qa}x/{=qa*qb}; also {=pa*qb-pb*qa}x = {=e*qa*qb}.", "x = {x} TL."])),
      K({ t: { min: 2, max: 15 }, x: "6 * t", c: "5 * t", d1: "5 * t", d2: "2 * c", d3: "3 * c", d4: "x + 6" }, [],
        T("Bir sayının yarısı ile üçte birinin toplamı {c} sayısıdır (şekil). Bu sayı kaçtır?",
          "Half of a number plus a third of it equals {c} (figure). What is the number?",
          "Die Hälfte einer Zahl plus ein Drittel davon ergibt {c} (Abbildung). Wie lautet die Zahl?"),
        S(["Sayı x olsun: x/2 + x/3 = {c}.", "Her terim 6 ile çarpılır: 3x + 2x = {=6*c}, yani 5x = {=6*c}.", "x = {x}."],
          ["Let the number be x: x/2 + x/3 = {c}.", "Multiply every term by 6: 3x + 2x = {=6*c}, so 5x = {=6*c}.", "x = {x}."],
          ["Die Zahl sei x: x/2 + x/3 = {c}.", "Jeder Term mal 6: 3x + 2x = {=6*c}, also 5x = {=6*c}.", "x = {x}."])),
      K({ a: { min: 4, max: 7 }, c: { min: 2, max: 3 }, b: { min: 1, max: 5 }, d: { min: 1, max: 5 }, xs: { min: 2, max: 12 }, e: "a * (xs - b) - c * (xs + d)", x: "xs", d1: "xs + 1", d2: "xs + 2", d3: "e", d4: "xs - 1" }, ["c < a", "d3 != x", "d3 > 0", "d3 != d1", "d3 != d2", "d4 > 0", "d3 != d4"],
        T("Bir sayının {b} eksiğinin {a} katından, aynı sayının {d} fazlasının {c} katı çıkarılınca {e} elde ediliyor; işlem şekildeki eşitlikle gösterilmiştir. Bu sayı kaçtır?",
          "{c} times (a number plus {d}) is subtracted from {a} times (the number minus {b}), giving {e}; the figure shows this as an equation. What is the number?",
          "Vom {a}-fachen von (einer Zahl minus {b}) wird das {c}-fache von (der Zahl plus {d}) abgezogen; es ergibt sich {e}, wie die Gleichung der Abbildung zeigt. Wie lautet die Zahl?"),
        S(["Parantezler açılır: {a}x − {=a*b} − {c}x − {=c*d} = {e}.", "Benzer terimler toplanır: {=a-c}x − {=a*b+c*d} = {e}.", "{=a-c}x = {=e+a*b+c*d}, x = {x}."],
          ["Expand: {a}x − {=a*b} − {c}x − {=c*d} = {e}.", "Collect like terms: {=a-c}x − {=a*b+c*d} = {e}.", "{=a-c}x = {=e+a*b+c*d}, x = {x}."],
          ["Klammern auflösen: {a}x − {=a*b} − {c}x − {=c*d} = {e}.", "Zusammenfassen: {=a-c}x − {=a*b+c*d} = {e}.", "{=a-c}x = {=e+a*b+c*d}, x = {x}."])),
      K({ a: { min: 2, max: 9 }, b: { min: 3, max: 6 }, c: { min: 2, max: 4 }, xs: { min: 2, max: 20 }, d: "b * (xs + a) - c * xs", x: "xs", d1: "xs + a", d2: "d / b", d3: "xs + 1", d4: "d" }, ["c < b", "d2 != x", "d2 != d1", "d2 != d3", "d4 != d1"],
        T("Bir sayının {a} fazlasının {b} katı, aynı sayının {c} katından {d} fazladır (şekil). Bu sayı kaçtır?",
          "{b} times (a number plus {a}) is {d} more than {c} times the number (figure). What is the number?",
          "Das {b}-fache von (einer Zahl plus {a}) ist um {d} größer als das {c}-fache der Zahl (Abbildung). Wie lautet die Zahl?"),
        S(["Sayı x olsun: {b}(x + {a}) = {c}x + {d}.", "{b}x + {=a*b} = {c}x + {d}, yani {=b-c}x = {=d-a*b}.", "x = {x}."],
          ["Let the number be x: {b}(x + {a}) = {c}x + {d}.", "{b}x + {=a*b} = {c}x + {d}, so {=b-c}x = {=d-a*b}.", "x = {x}."],
          ["Die Zahl sei x: {b}(x + {a}) = {c}x + {d}.", "{b}x + {=a*b} = {c}x + {d}, also {=b-c}x = {=d-a*b}.", "x = {x}."])),
    ],
  });

  // ---------- 2) Doğrusal eşitsizlikler ----------
  add({
    id: "mat-9-esitsizlik-orta", topic: "mat-cebir", level: 2,
    ...K({ c: { min: 1, max: 4 }, g: { min: 1, max: 3 }, a: "c + g", b: { min: 1, max: 9 }, d: { min: 1, max: 9 }, x: "ceil((b + d) / g) - 1", d1: "x + 1", d2: "x - 1", d3: "b + d", d4: "x + 2" }, ["x > 1", "d3 != x", "d3 != d1", "d3 != d4"],
      T("{a}x − {b} < {c}x + {d} eşitsizliğini sağlayan en büyük x tam sayısı kaçtır (şekil)?",
        "What is the greatest integer x with {a}x − {b} < {c}x + {d} (figure)?",
        "Welches ist die größte ganze Zahl x mit {a}x − {b} < {c}x + {d} (Abbildung)?"),
      S(["x'li terimler sola, sayılar sağa toplanır: {a}x − {c}x < {d} + {b}.", "{g}x < {=b+d}, yani x < {=(b+d)/g:2}.", "En büyük tam sayı {x}."],
        ["Bring x terms to the left and numbers to the right: {a}x − {c}x < {d} + {b}.", "{g}x < {=b+d}, so x < {=(b+d)/g:2}.", "The greatest integer is {x}."],
        ["x-Terme nach links, Zahlen nach rechts: {a}x − {c}x < {d} + {b}.", "{g}x < {=b+d}, also x < {=(b+d)/g:2}.", "Die größte ganze Zahl ist {x}."])),
    // Kurgular: iki tarafı x'li eşitsizlikte en büyük tam sayı, kesirli eşitsizlikte en küçük tam sayı, iki taraflı eşitsizliğin tam sayılarının toplamı, çevre sınırında kenar, iki eşitsizliğin ortak tam sayıları
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, b: { min: 2, max: 5 }, c: { min: 2, max: 9 }, x: "b * c - a", d1: "x + 1", d2: "x - 1", d3: "c - a", d4: "b * c" }, ["x > 1", "d3 > 0", "d3 != d1", "d3 != d2", "d3 != x"],
        T("(x + {a}) / {b} ≥ {c} eşitsizliğini sağlayan en küçük x tam sayısı kaçtır (şekil)?",
          "What is the smallest integer x with (x + {a}) / {b} ≥ {c} (figure)?",
          "Welches ist die kleinste ganze Zahl x mit (x + {a}) / {b} ≥ {c} (Abbildung)?"),
        S(["Her iki taraf {b} ile çarpılır; {b} pozitif olduğundan yön değişmez: x + {a} ≥ {=b*c}.", "x ≥ {=b*c} − {a} = {x}.", "En küçük tam sayı {x}."],
          ["Multiply both sides by {b}; it is positive, so the sign stays: x + {a} ≥ {=b*c}.", "x ≥ {=b*c} − {a} = {x}.", "The smallest integer is {x}."],
          ["Beide Seiten mal {b}; positiv, also bleibt das Zeichen: x + {a} ≥ {=b*c}.", "x ≥ {=b*c} − {a} = {x}.", "Die kleinste ganze Zahl ist {x}."])),
      K({ a: { min: 1, max: 7 }, b: { min: 5, max: 15 }, lo: "floor((-a - 1) / 2) + 1", hi: "floor((b - 1) / 2)", x: "(lo + hi) * (hi - lo + 1) / 2", d1: "hi - lo + 1", d2: "x + hi", d3: "x - lo", d4: "x + 1" }, ["x > 0", "d3 != x", "d2 != d1", "d3 != d1", "d3 != d4", "d2 != d4"],
        T("{=-a} < 2x + 1 ≤ {b} eşitsizliğini sağlayan x tam sayılarının toplamı kaçtır (şekil)?",
          "What is the sum of the integers x with {=-a} < 2x + 1 ≤ {b} (figure)?",
          "Wie groß ist die Summe der ganzen Zahlen x mit {=-a} < 2x + 1 ≤ {b} (Abbildung)?"),
        S(["Her taraftan 1 çıkarılıp 2 ile bölünür: {=(-a-1)/2:1} < x ≤ {=(b-1)/2:1}.", "Tam sayılar {lo}, …, {hi}.", "Toplamları {x}."],
          ["Subtract 1 everywhere and divide by 2: {=(-a-1)/2:1} < x ≤ {=(b-1)/2:1}.", "The integers are {lo}, …, {hi}.", "Their sum is {x}."],
          ["Überall 1 abziehen und durch 2 teilen: {=(-a-1)/2:1} < x ≤ {=(b-1)/2:1}.", "Die ganzen Zahlen sind {lo}, …, {hi}.", "Ihre Summe ist {x}."])),
      K({ d: { min: 2, max: 12 }, P: { min: 30, max: 90 }, x: "floor((P - 2 * d) / 4)", d1: "x + 1", d2: "floor(P / 4)", d3: "x - 1", d4: "x + d" }, ["(P - 2 * d) % 4 != 0", "d2 != x", "d2 != d1", "d2 != d4"],
        T("Uzun kenarı kısa kenarından {d} cm fazla olan dikdörtgen biçimli bir panonun çevresi en çok {P} cm olacaktır (şekil). Kısa kenar tam sayı olmak üzere en çok kaç cm olabilir?",
          "A rectangular board has its long side {d} cm longer than its short side, and its perimeter may be at most {P} cm (figure). If the short side is a whole number, at most how many cm can it be?",
          "Eine rechteckige Tafel hat eine lange Seite, die {d} cm länger als die kurze ist; der Umfang darf höchstens {P} cm sein (Abbildung). Wie lang kann die kurze Seite höchstens sein, wenn sie ganzzahlig ist?"),
        S(["Kısa kenar x olsun: çevre 2x + 2(x + {d}) = 4x + {=2*d}.", "4x + {=2*d} ≤ {P}, yani x ≤ {=(P-2*d)/4:2}.", "En büyük tam sayı {x} cm."],
          ["Let the short side be x: perimeter 2x + 2(x + {d}) = 4x + {=2*d}.", "4x + {=2*d} ≤ {P}, so x ≤ {=(P-2*d)/4:2}.", "The greatest whole number is {x} cm."],
          ["Die kurze Seite sei x: Umfang 2x + 2(x + {d}) = 4x + {=2*d}.", "4x + {=2*d} ≤ {P}, also x ≤ {=(P-2*d)/4:2}.", "Die größte ganze Zahl ist {x} cm."])),
      K({ a: { min: -5, max: 7 }, b: { min: 3, max: 15 }, lo: "floor((a + 3) / 2) + 1", hi: "b - 4", x: "hi - lo + 1", d1: "x + 1", d2: "x - 1", d3: "hi", d4: "x + 2" }, ["x > 1", "d3 != x", "d3 != d1", "d3 != d4", "d3 != d2", "d3 > 0"],
        T("2x − 3 > {a} ve x + 4 ≤ {b} eşitsizliklerini birlikte sağlayan kaç x tam sayısı vardır (şekil)?",
          "How many integers x satisfy both 2x − 3 > {a} and x + 4 ≤ {b} (figure)?",
          "Wie viele ganze Zahlen x erfüllen zugleich 2x − 3 > {a} und x + 4 ≤ {b} (Abbildung)?"),
        S(["Birinci eşitsizlikten x > {=(a+3)/2:1}, ikinciden x ≤ {hi}.", "Ortak çözümdeki tam sayılar {lo}, …, {hi}.", "Sayıları {x}."],
          ["The first gives x > {=(a+3)/2:1}, the second x ≤ {hi}.", "The common integers are {lo}, …, {hi}.", "There are {x} of them."],
          ["Aus der ersten folgt x > {=(a+3)/2:1}, aus der zweiten x ≤ {hi}.", "Gemeinsame ganze Zahlen: {lo}, …, {hi}.", "Das sind {x}."])),
    ],
  });

  // ---------- 3) Cebirsel ifadelerin değeri ----------
  add({
    id: "mat-9-ifade-deger", topic: "mat-cebir", level: 2,
    ...K({ a: { min: -5, max: 8 }, b: { min: -5, max: 6 }, x: "2 * a - 3 * b + a * b", d1: "2 * a + 3 * b + a * b", d2: "2 * a - 3 * b - a * b", d3: "x + 1", d4: "2 * a - 3 * b" }, ["a != 0", "b != 0", "x > 0", "d1 > 0", "d2 > 0", "d4 > 0", "d1 != d4", "d2 != d4"],
      T("a = {a} ve b = {b} için 2a − 3b + ab ifadesinin değeri kaçtır (şekil)?",
        "For a = {a} and b = {b}, what is the value of 2a − 3b + ab (figure)?",
        "Welchen Wert hat 2a − 3b + ab für a = {a} und b = {b} (Abbildung)?"),
      S(["Değerler yerine konur: 2 · ({a}) − 3 · ({b}) + ({a}) · ({b}).", "= {=2*a} − ({=3*b}) + ({=a*b}).", "= {x}."],
        ["Substitute: 2 · ({a}) − 3 · ({b}) + ({a}) · ({b}).", "= {=2*a} − ({=3*b}) + ({=a*b}).", "= {x}."],
        ["Einsetzen: 2 · ({a}) − 3 · ({b}) + ({a}) · ({b}).", "= {=2*a} − ({=3*b}) + ({=a*b}).", "= {x}."])),
    // Kurgular: işaretli sayılarla ifade değeri, sadeleştirip değer bulma, dağılma özelliğiyle alan, ifadenin bilinenlerle yazılması, çevre ifadesinden kenar
    scenarios: [
      {},
      K({ p: { min: 2, max: 6 }, q: { min: 1, max: 9 }, r: { min: 1, max: 4 }, s: { min: 1, max: 9 }, k: { min: 2, max: 10 }, x: "(p - r) * k + p * q + r * s", d1: "(p + r) * k + p * q - r * s", d2: "(p - r) * k + p * q - r * s", d3: "(p - r) * k + q + s", d4: "x + 1" }, ["p > r", "d1 != x", "d2 > 0", "d3 > 0", "d2 != d3", "d1 != d3"],
        T("{p}(x + {q}) − {r}(x − {s}) ifadesi sadeleştiriliyor ve x = {k} için değeri hesaplanıyor (şekil). Sonuç kaçtır?",
          "The expression {p}(x + {q}) − {r}(x − {s}) is simplified and evaluated at x = {k} (figure). What is the result?",
          "Der Term {p}(x + {q}) − {r}(x − {s}) wird vereinfacht und für x = {k} ausgewertet (Abbildung). Was ergibt sich?"),
        S(["Parantezler açılır: {p}x + {=p*q} − {r}x + {=r*s}.", "Sadeleşince {=p-r}x + {=p*q+r*s}.", "x = {k} için {=p-r} · {k} + {=p*q+r*s} = {x}."],
          ["Expand: {p}x + {=p*q} − {r}x + {=r*s}.", "Simplified: {=p-r}x + {=p*q+r*s}.", "For x = {k}: {=p-r} · {k} + {=p*q+r*s} = {x}."],
          ["Ausmultiplizieren: {p}x + {=p*q} − {r}x + {=r*s}.", "Vereinfacht: {=p-r}x + {=p*q+r*s}.", "Für x = {k}: {=p-r} · {k} + {=p*q+r*s} = {x}."])),
      K({ ab: { min: 5, max: 20 }, c: { min: 3, max: 12 }, x: "ab * c", d1: "ab + c", d2: "2 * (ab + c)", d3: "ab * c / 2", d4: "x + c" }, [],
        T("Şekildeki dikdörtgen iki parçaya ayrılmıştır; parçaların alanları a · c ve b · c'dir. a + b = {ab} ve c = {c} cm olduğuna göre iki parçanın alanları toplamı kaç cm²'dir?",
          "The rectangle in the figure is split into two parts with areas a · c and b · c. If a + b = {ab} and c = {c} cm, what is the total area of the two parts in cm²?",
          "Das Rechteck der Abbildung ist in zwei Teile mit den Flächen a · c und b · c geteilt. Wie groß ist die Gesamtfläche in cm², wenn a + b = {ab} und c = {c} cm?"),
        S(["Dağılma özelliği: a · c + b · c = (a + b) · c.", "= {ab} · {c}.", "= {x} cm²."],
          ["Distributive property: a · c + b · c = (a + b) · c.", "= {ab} · {c}.", "= {x} cm²."],
          ["Distributivgesetz: a · c + b · c = (a + b) · c.", "= {ab} · {c}.", "= {x} cm²."])),
      K({ d: { min: 1, max: 9 }, y: { min: 1, max: 12 }, x: "3 * (d + y) - 2 * y", d1: "3 * d", d2: "3 * d + 2 * y", d3: "d + y", d4: "x + 2" }, ["d2 != x", "d3 != x"],
        T("x − y = {d} ve y = {y} olduğuna göre 3x − 2y ifadesinin değeri kaçtır (şekil)?",
          "If x − y = {d} and y = {y}, what is the value of 3x − 2y (figure)?",
          "Wenn x − y = {d} und y = {y} gilt, welchen Wert hat 3x − 2y (Abbildung)?"),
        S(["x = y + {d} = {=y+d}.", "3x − 2y = 3 · {=y+d} − 2 · {y}.", "= {x}."],
          ["x = y + {d} = {=y+d}.", "3x − 2y = 3 · {=y+d} − 2 · {y}.", "= {x}."],
          ["x = y + {d} = {=y+d}.", "3x − 2y = 3 · {=y+d} − 2 · {y}.", "= {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 5 }, xs: { min: 4, max: 15 }, P: "2 * (xs + a) + 2 * (2 * xs - b)", x: "xs", d1: "xs + a", d2: "2 * xs - b", d3: "P / 6", d4: "xs + 1" }, ["2 * xs - b > xs + a", "d3 != x", "d3 != d4", "d3 != d1", "d3 != d2"],
        T("Kenarları (x + {a}) cm ve (2x − {b}) cm olan dikdörtgenin çevresi {P} cm'dir (şekil). x kaçtır?",
          "A rectangle has sides (x + {a}) cm and (2x − {b}) cm and perimeter {P} cm (figure). What is x?",
          "Ein Rechteck hat die Seiten (x + {a}) cm und (2x − {b}) cm und den Umfang {P} cm (Abbildung). Wie groß ist x?"),
        S(["Çevre 2(x + {a}) + 2(2x − {b}) = 6x + {=2*a-2*b}.", "6x + {=2*a-2*b} = {P}.", "x = {x}."],
          ["Perimeter 2(x + {a}) + 2(2x − {b}) = 6x + {=2*a-2*b}.", "6x + {=2*a-2*b} = {P}.", "x = {x}."],
          ["Umfang 2(x + {a}) + 2(2x − {b}) = 6x + {=2*a-2*b}.", "6x + {=2*a-2*b} = {P}.", "x = {x}."])),
    ],
  });
})();
