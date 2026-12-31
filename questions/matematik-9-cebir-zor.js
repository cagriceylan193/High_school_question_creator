// MATEMATİK · 9. sınıf (Maarif MAT.9.1 işlem özelliklerinin cebirsel ifadesi ve özdeşlikler; MAT.9.2 doğrusal
// denklem ve eşitsizliklerle modellenen problemler), zor düzey: özdeşliklerle sayısal değer bulma; oran ve yüzde
// bağıntılarından bilinmeyen bulma; iki taraflı doğrusal eşitsizliklerde tam sayı çözümleri (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-cebir-zor.js bilinmeyenleri denklemleri sayısal çözerek
// (a ve b'yi ikinci derece denklemin kökleri olarak) bulur, eşitsizlikleri tam sayıları tek tek deneyerek sayar.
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
    const hane = Math.max(String(Math.round(a)).length, String(Math.round(b)).length), adim = Math.max(1, Math.ceil((b - a) / (hane >= 3 ? 6 : 14)));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 4, X(v), Y + 4, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 18, String(v).replace("-", "−"), { size: 10 })); }
    (isaretler || []).forEach(([v, yz, sinif]) => s.add(f.dot(X(v), Y, 4), f.text(X(v), Y - 12, yz, { size: 12, cls: sinif || "b", halo: true })));
    if (o && o.aralik) { const [p, q] = o.aralik; s.add(f.line(X(p), Y - 26, X(q), Y - 26, "plot"), f.line(X(p), Y - 31, X(p), Y - 21, "ln"), f.line(X(q), Y - 31, X(q), Y - 21, "ln")); }
    if (o && o.not) s.add(f.text(155, (o.yuk || 110) - 6, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-ozdeslik-sayisal": [
      (v, f) => { const s = f.svg(310, 190), A = 120 * Math.max(0.4, Math.min(0.6, v.a1 / v.s)), B = 120 - A; s.add(f.rect(95, 20, A, A, "liq2"), f.rect(95 + A, 20 + A, B, B, "liq2"), f.rect(95 + A, 20, B, A, "liq"), f.rect(95, 20 + A, A, B, "liq"), f.rect(95, 20, 120, 120, "thin"), f.text(95 + A / 2, 20 + A / 2 + 4, "a²", { size: 12, cls: "b" }), f.text(95 + A + B / 2, 20 + A + B / 2 + 4, "b²", { size: 12, cls: "b" }), f.text(95 + A + B / 2, 20 + A / 2 + 4, "ab", { size: 11 }), f.text(95 + A / 2, 20 + A + B / 2 + 4, "ab", { size: 11 })); s.add(f.text(155, 166, "a + b = " + v.s + ",  ab = " + v.p, { size: 12 }), f.text(155, 184, L(f, "kenarı a + b olan kare", "square with side a + b", "Quadrat mit Seite a + b"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, ["a − b = " + v.d, "a · b = " + v.p], { not: L(f, "a ve b gerçek sayılar", "a and b are real numbers", "a und b sind reelle Zahlen") }),
      (v, f) => kutu(f, ["x + 1/x = " + v.k], { not: L(f, "x sıfırdan farklı", "x is not zero", "x ist nicht null") }),
      (v, f) => kutu(f, [(v.M + v.e) + "² − " + (v.M - v.e) + "²"], { not: L(f, "hesap makinesi kullanmadan", "without a calculator", "ohne Taschenrechner") }),
      (v, f) => kutu(f, ["a² − b² = " + v.D, "a + b = " + v.s], { not: L(f, "a ve b pozitif", "a and b are positive", "a und b sind positiv") }),
    ],
    "mat-9-oran-denklem": [
      (v, f) => kutu(f, [v.p + "a = " + v.q + "b", "b − a = " + v.d]),
      (v, f) => kutu(f, ["a / b = " + v.m + " / " + v.n, "2a + b = " + v.T]),
      (v, f) => { const s = f.svg(310, 130), t = v.p + v.q + v.r, W = 270; let x = 20; [[v.p, "liq", "A"], [v.q, "liq2", "B"], [v.r, "liq", "C"]].forEach(([k, c, ad]) => { const w = (W * k) / t; s.add(f.rect(x, 30, w, 36, c), f.rect(x, 30, w, 36, "thin"), f.text(x + w / 2, 53, ad, { size: 11, cls: "b" }), f.text(x + w / 2, 82, String(k), { size: 11 })); x += w; }); s.add(f.text(155, 102, L(f, "pay sayıları; toplam " + v.T + " TL", "parts; total " + v.T + " TL", "Teile; zusammen " + v.T + " TL"), { size: 12 }), f.text(155, 118, L(f, "paylaşım oranı", "sharing ratio", "Aufteilungsverhältnis"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 150); [[70, "I", v.p], [210, "II", v.q]].forEach(([x, ad, k]) => s.add(f.rect(x - 35, 40, 70, 70, "liq"), f.rect(x - 35, 40, 70, 70, "thin"), f.text(x, 80, ad, { size: 14, cls: "b" }), f.text(x, 130, k + L(f, " pay", " parts", " Teile"), { size: 11 }))); s.add(f.text(155, 26, L(f, "II. kumbaraya " + v.e + " TL eklenecek", v.e + " TL will be added to box II", "In Dose II kommen " + v.e + " TL"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, [L(f, "a sayısının %" + 10 * v.jp + " kadarı", v.jp * 10 + "% of a", v.jp * 10 + " % von a"), L(f, "= b sayısının %" + 10 * v.jq + " kadarı", "= " + v.jq * 10 + "% of b", "= " + v.jq * 10 + " % von b"), "a + b = " + v.T]),
    ],
    "mat-9-esitsizlik-tam-sayi": [
      (v, f) => kutu(f, [f.n(v.a) + " < " + v.m + "x − " + v.c + " ≤ " + f.n(v.b)], { not: L(f, "x tam sayı", "x is an integer", "x ist ganzzahlig") }),
      (v, f) => kutu(f, ["3x − 1 > " + f.n(v.a), "2x + 5 ≤ " + f.n(v.b)], { not: L(f, "iki eşitsizlik birlikte", "both inequalities together", "beide Ungleichungen zugleich") }),
      (v, f) => kutu(f, ["n + (n + 1) + (n + 2)", v.a + " < " + L(f, "toplam", "sum", "Summe") + " < " + v.b], { not: L(f, "ardışık üç tam sayı", "three consecutive integers", "drei aufeinanderfolgende ganze Zahlen") }),
      (v, f) => dogru(f, v.p - 2, v.q + 2, [[v.p, "p", "mut"], [v.q, "q", "mut"]], { aralik: [v.p, v.q], not: f.n(v.p) + " < x < " + f.n(v.q) + "  →  " + v.k + " − " + v.m + "x ?" }),
      (v, f) => kutu(f, [L(f, "salon: " + v.F + " TL", "hall: " + v.F + " TL", "Saal: " + v.F + " TL"), L(f, "kişi başı: " + v.c + " TL", "per person: " + v.c + " TL", "pro Person: " + v.c + " TL"), L(f, "bütçe: " + v.A + "–" + v.B + " TL", "budget: " + v.A + "–" + v.B + " TL", "Budget: " + v.A + "–" + v.B + " TL")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Özdeşliklerle sayısal değer ----------
  add({
    id: "mat-9-ozdeslik-sayisal", topic: "mat-cebir", level: 3,
    ...K({ a1: { min: 1, max: 9 }, b1: { min: 1, max: 9 }, s: "a1 + b1", p: "a1 * b1", x: "s * s - 2 * p", d1: "s * s + 2 * p", d2: "s * s - p", d3: "s * s", d4: "2 * s + p" }, ["a1 != b1"],
      T("a + b = {s} ve a · b = {p} olduğuna göre a² + b² ifadesinin değeri kaçtır? Şekildeki kare, (a + b)² özdeşliğini alanlarla gösteriyor.",
        "If a + b = {s} and a · b = {p}, what is the value of a² + b²? The square in the figure shows the identity for (a + b)² with areas.",
        "Es gilt a + b = {s} und a · b = {p}. Welchen Wert hat a² + b²? Das Quadrat in der Abbildung zeigt die Formel für (a + b)² mit Flächen."),
      S(["Kenarı a + b olan karenin alanı a² + b² + 2ab parçalarından oluşur: (a + b)² = a² + 2ab + b².", "a² + b² = (a + b)² − 2ab = {=s*s} − {=2*p}.", "Sonuç {x}."],
        ["The square with side a + b is made of a² + b² + 2ab: (a + b)² = a² + 2ab + b².", "a² + b² = (a + b)² − 2ab = {=s*s} − {=2*p}.", "The result is {x}."],
        ["Das Quadrat mit Seite a + b besteht aus a² + b² + 2ab: (a + b)² = a² + 2ab + b².", "a² + b² = (a + b)² − 2ab = {=s*s} − {=2*p}.", "Ergebnis {x}."])),
    // Kurgular: toplam ve çarpımdan kareler toplamı, fark ve çarpımdan kareler toplamı, x + 1/x bilinince x² + 1/x², iki kare farkıyla zihinden hesap, kareler farkı ve toplamdan sayı
    scenarios: [
      {},
      K({ d: { min: 1, max: 9 }, p: { min: 2, max: 30 }, x: "d * d + 2 * p", d1: "d * d + p", d2: "d * d", d3: "x + 2", d4: "2 * d + p" }, ["d * d != 2 * p"],
        T("a − b = {d} ve a · b = {p} olan a ve b gerçek sayıları için a² + b² kaçtır (şekil)?",
          "For real numbers a and b with a − b = {d} and a · b = {p}, what is a² + b² (figure)?",
          "Für reelle Zahlen a und b mit a − b = {d} und a · b = {p}: Wie groß ist a² + b² (Abbildung)?"),
        S(["(a − b)² = a² − 2ab + b² özdeşliği kullanılır.", "a² + b² = (a − b)² + 2ab = {=d*d} + {=2*p}.", "Sonuç {x}."],
          ["Use the identity (a − b)² = a² − 2ab + b².", "a² + b² = (a − b)² + 2ab = {=d*d} + {=2*p}.", "The result is {x}."],
          ["Man nutzt (a − b)² = a² − 2ab + b².", "a² + b² = (a − b)² + 2ab = {=d*d} + {=2*p}.", "Ergebnis {x}."])),
      K({ k: { min: 3, max: 9 }, x: "k * k - 2", d1: "k * k", d2: "k * k + 2", d3: "2 * k", d4: "k * k - 1" }, [],
        T("Sıfırdan farklı bir x gerçek sayısı için x + 1/x = {k} olduğu biliniyor (şekil). x² + 1/x² ifadesinin değeri kaçtır?",
          "For a nonzero real number x it is known that x + 1/x = {k} (figure). What is the value of x² + 1/x²?",
          "Für eine reelle Zahl x ungleich null gilt x + 1/x = {k} (Abbildung). Welchen Wert hat x² + 1/x²?"),
        S(["Eşitliğin iki tarafının karesi alınır: (x + 1/x)² = {=k*k}.", "Sol taraf x² + 2 · x · (1/x) + 1/x² = x² + 2 + 1/x² olur.", "x² + 1/x² = {=k*k} − 2 = {x}."],
          ["Square both sides: (x + 1/x)² = {=k*k}.", "The left side is x² + 2 · x · (1/x) + 1/x² = x² + 2 + 1/x².", "x² + 1/x² = {=k*k} − 2 = {x}."],
          ["Beide Seiten quadrieren: (x + 1/x)² = {=k*k}.", "Links steht x² + 2 · x · (1/x) + 1/x² = x² + 2 + 1/x².", "x² + 1/x² = {=k*k} − 2 = {x}."])),
      K({ jm: { min: 5, max: 50 }, e: { min: 1, max: 9 }, M: "10 * jm", x: "4 * M * e", d1: "2 * M * e", d2: "4 * e * e", d3: "4 * M * e + 4 * e * e", d4: "2 * M * e + 2 * e * e" }, [],
        T("{=M+e}² − {=M-e}² işleminin sonucu kaçtır? (Şekildeki işlem hesap makinesi kullanılmadan yapılacaktır.)",
          "What is {=M+e}² − {=M-e}²? (The calculation in the figure is to be done without a calculator.)",
          "Was ergibt {=M+e}² − {=M-e}²? (Die Rechnung in der Abbildung soll ohne Taschenrechner erfolgen.)"),
        S(["İki kare farkı özdeşliği: A² − B² = (A + B)(A − B).", "A + B = {=2*M}, A − B = {=2*e}.", "Sonuç {=2*M} · {=2*e} = {x}."],
          ["Difference of two squares: A² − B² = (A + B)(A − B).", "A + B = {=2*M}, A − B = {=2*e}.", "Result {=2*M} · {=2*e} = {x}."],
          ["Differenz zweier Quadrate: A² − B² = (A + B)(A − B).", "A + B = {=2*M}, A − B = {=2*e}.", "Ergebnis {=2*M} · {=2*e} = {x}."])),
      K({ bb: { min: 1, max: 12 }, g: { min: 1, max: 8 }, aa: "bb + g", s: "aa + bb", D: "aa * aa - bb * bb", x: "aa", d1: "bb", d2: "s", d3: "D / s", d4: "aa + 1" }, ["d3 != d1", "d3 != x", "d2 != d4"],
        T("a ve b pozitif sayılar olmak üzere a² − b² = {D} ve a + b = {s} veriliyor (şekil). a kaçtır?",
          "For positive numbers a and b, a² − b² = {D} and a + b = {s} (figure). What is a?",
          "Für positive Zahlen a und b gilt a² − b² = {D} und a + b = {s} (Abbildung). Wie groß ist a?"),
        S(["a² − b² = (a + b)(a − b) olduğundan a − b = {D} / {s} = {=D/s}.", "a + b = {s} ve a − b = {=D/s} taraf tarafa toplanır: 2a = {=s+D/s}.", "a = {x}."],
          ["Since a² − b² = (a + b)(a − b), a − b = {D} / {s} = {=D/s}.", "Add a + b = {s} and a − b = {=D/s}: 2a = {=s+D/s}.", "a = {x}."],
          ["Wegen a² − b² = (a + b)(a − b) ist a − b = {D} / {s} = {=D/s}.", "Addiert man a + b = {s} und a − b = {=D/s}: 2a = {=s+D/s}.", "a = {x}."])),
    ],
  });

  // ---------- 2) Oran ve yüzde bağıntılarından bilinmeyen ----------
  add({
    id: "mat-9-oran-denklem", topic: "mat-cebir", level: 3,
    ...K({ jo: { min: 1, max: 8 }, p: "pick(jo, 3, 4, 5, 5, 5, 7, 7, 4)", q: "pick(jo, 2, 3, 2, 3, 4, 3, 5, 1)", k: { min: 2, max: 9 }, a: "q * k", b: "p * k", d: "b - a", x: "a + b", d1: "a", d2: "b", d3: "d * (p + q)", d4: "a + b + d" }, ["d3 != x"],
      T("{p}a = {q}b ve b − a = {d} olduğuna göre a + b kaçtır (şekil)?",
        "If {p}a = {q}b and b − a = {d}, what is a + b (figure)?",
        "Es gilt {p}a = {q}b und b − a = {d}. Wie groß ist a + b (Abbildung)?"),
      S(["{p}a = {q}b eşitliğinden a / b = {q} / {p}; a = {q}k, b = {p}k yazılır.", "b − a = {=p-q}k = {d}, buradan k = {k}.", "a = {a}, b = {b}; a + b = {x}."],
        ["From {p}a = {q}b, a / b = {q} / {p}; write a = {q}k, b = {p}k.", "b − a = {=p-q}k = {d}, so k = {k}.", "a = {a}, b = {b}; a + b = {x}."],
        ["Aus {p}a = {q}b folgt a / b = {q} / {p}; also a = {q}k, b = {p}k.", "b − a = {=p-q}k = {d}, also k = {k}.", "a = {a}, b = {b}; a + b = {x}."])),
    // Kurgular: doğrusal bağıntı ve farktan toplam, orandan ve iki katlı toplamdan sayı, üç kişilik paylaştırmada fark, para eklenince değişen oran, yüzdelerin eşitliğinden sayı
    scenarios: [
      {},
      K({ jo: { min: 1, max: 8 }, m: "pick(jo, 2, 3, 3, 4, 5, 2, 5, 1)", n: "pick(jo, 3, 4, 5, 3, 2, 5, 3, 4)", k: { min: 2, max: 9 }, a: "m * k", b: "n * k", T: "2 * a + b", x: "b", d1: "a", d2: "T / 3", d3: "a + b", d4: "T - b + 1" }, ["d2 != x", "d2 != d1"],
        T("a / b = {m} / {n} ve 2a + b = {T} olduğuna göre b kaçtır (şekil)?",
          "If a / b = {m} / {n} and 2a + b = {T}, what is b (figure)?",
          "Es gilt a / b = {m} / {n} und 2a + b = {T}. Wie groß ist b (Abbildung)?"),
        S(["a = {m}k, b = {n}k yazılır.", "2a + b = {=2*m+n}k = {T}, buradan k = {k}.", "b = {n} · {k} = {x}."],
          ["Write a = {m}k, b = {n}k.", "2a + b = {=2*m+n}k = {T}, so k = {k}.", "b = {n} · {k} = {x}."],
          ["Man schreibt a = {m}k, b = {n}k.", "2a + b = {=2*m+n}k = {T}, also k = {k}.", "b = {n} · {k} = {x}."])),
      K({ p: { min: 1, max: 4 }, q: { min: 2, max: 6 }, r: { min: 3, max: 8 }, k: { min: 5, max: 30 }, T: "(p + q + r) * k", x: "(r - p) * k", d1: "r * k", d2: "p * k", d3: "(r - p) * T / 10", d4: "q * k" }, ["p < q", "q < r", "d3 != x"],
        T("{T} TL; A, B ve C arasında sırasıyla {p}, {q} ve {r} sayılarıyla orantılı olarak paylaştırılıyor (şekil). C'nin aldığı para A'nın aldığından kaç TL fazladır?",
          "{T} TL is shared among A, B and C in proportion to {p}, {q} and {r} (figure). How many TL more does C get than A?",
          "{T} TL werden im Verhältnis {p} : {q} : {r} unter A, B und C aufgeteilt (Abbildung). Wie viele TL bekommt C mehr als A?"),
        S(["Toplam pay {p} + {q} + {r} = {=p+q+r}; bir pay {T} / {=p+q+r} = {k} TL.", "C {=r*k} TL, A {=p*k} TL alır.", "Fark ({r} − {p}) · {k} = {x} TL."],
          ["Total parts {p} + {q} + {r} = {=p+q+r}; one part is {T} / {=p+q+r} = {k} TL.", "C gets {=r*k} TL, A gets {=p*k} TL.", "Difference ({r} − {p}) · {k} = {x} TL."],
          ["Teile insgesamt {p} + {q} + {r} = {=p+q+r}; ein Teil ist {T} / {=p+q+r} = {k} TL.", "C bekommt {=r*k} TL, A {=p*k} TL.", "Unterschied ({r} − {p}) · {k} = {x} TL."])),
      K({ jo: { min: 1, max: 8 }, p: "pick(jo, 2, 3, 2, 3, 4, 3, 5, 4)", q: "pick(jo, 3, 4, 5, 5, 5, 7, 7, 7)", sd: { min: 2, max: 4 }, k: { min: 2, max: 9 }, e: "k * (sd * p - q)", a: "p * k", b: "q * k", x: "a", d1: "b", d2: "e", d3: "a + e", d4: "b + e" }, ["e > 0", "d2 != x", "d2 != d1"],
        T("İki kumbaradaki paraların oranı {p} / {q} şeklindedir. II. kumbaraya {e} TL eklenince I. kumbaradaki para II. kumbaradakinin 1/{sd} katı olur (şekil). I. kumbarada kaç TL vardır?",
          "The money in two boxes is in the ratio {p} / {q}. After {e} TL is added to box II, box I holds 1/{sd} of what box II holds (figure). How many TL are in box I?",
          "Das Geld in zwei Spardosen steht im Verhältnis {p} / {q}. Nachdem {e} TL in Dose II kommen, enthält Dose I 1/{sd} des Betrags von Dose II (Abbildung). Wie viele TL sind in Dose I?"),
        S(["I. kumbarada {p}k, II. kumbarada {q}k TL olsun.", "{sd} · {p}k = {q}k + {e} eşitliğinden {=sd*p-q}k = {e}, k = {k}.", "I. kumbarada {p} · {k} = {x} TL vardır."],
          ["Let box I hold {p}k and box II {q}k TL.", "From {sd} · {p}k = {q}k + {e}: {=sd*p-q}k = {e}, k = {k}.", "Box I holds {p} · {k} = {x} TL."],
          ["Dose I enthalte {p}k, Dose II {q}k TL.", "Aus {sd} · {p}k = {q}k + {e} folgt {=sd*p-q}k = {e}, k = {k}.", "Dose I enthält {p} · {k} = {x} TL."])),
      K({ jp: { min: 1, max: 9 }, jq: { min: 1, max: 9 }, k: { min: 2, max: 15 }, a: "jq * k", b: "jp * k", T: "a + b", x: "a", d1: "b", d2: "T / 2", d3: "jp * T / 10", d4: "a + jq" }, ["jp != jq", "d2 != d1", "d2 != x"],
        T("a sayısının %{=10*jp} kadarı, b sayısının %{=10*jq} kadarına eşittir ve a + b = {T} olarak veriliyor (şekil). a kaçtır?",
          "{=10*jp}% of a equals {=10*jq}% of b, and a + b = {T} (figure). What is a?",
          "{=10*jp} % von a sind gleich {=10*jq} % von b, und a + b = {T} (Abbildung). Wie groß ist a?"),
        S(["{=10*jp}a / 100 = {=10*jq}b / 100, yani {jp}a = {jq}b.", "a = {jq}k, b = {jp}k; {=jp+jq}k = {T}, k = {k}.", "a = {jq} · {k} = {x}."],
          ["{=10*jp}a / 100 = {=10*jq}b / 100, so {jp}a = {jq}b.", "a = {jq}k, b = {jp}k; {=jp+jq}k = {T}, k = {k}.", "a = {jq} · {k} = {x}."],
          ["{=10*jp}a / 100 = {=10*jq}b / 100, also {jp}a = {jq}b.", "a = {jq}k, b = {jp}k; {=jp+jq}k = {T}, k = {k}.", "a = {jq} · {k} = {x}."])),
    ],
  });

  // ---------- 3) İki taraflı doğrusal eşitsizliklerde tam sayılar ----------
  add({
    id: "mat-9-esitsizlik-tam-sayi", topic: "mat-cebir", level: 3,
    ...K({ jm: { min: 1, max: 2 }, m: "jm + 1", c: { min: 1, max: 5 }, a: { min: -9, max: 5 }, g: { min: 6, max: 20 }, b: "a + g", lo: "floor((a + c) / m)", hi: "floor((b + c) / m)", x: "hi - lo", d1: "g", d2: "x + 1", d3: "x - 1", d4: "round(g / m) + 2" }, ["d3 > 0", "d4 != x", "d4 != d2", "d4 != d3", "d4 != d1"],
      T("{a} < {m}x − {c} ≤ {b} eşitsizliğini sağlayan kaç x tam sayısı vardır (şekil)?",
        "How many integers x satisfy {a} < {m}x − {c} ≤ {b} (figure)?",
        "Wie viele ganze Zahlen x erfüllen {a} < {m}x − {c} ≤ {b} (Abbildung)?"),
      S(["Her tarafa {c} eklenir: {=a+c} < {m}x ≤ {=b+c}.", "Her taraf {m} ile bölünür: {=(a+c)/m:2} < x ≤ {=(b+c)/m:2}.", "Bu aralıktaki tam sayılar {=lo+1}, …, {hi}: {x} tane."],
        ["Add {c} to every part: {=a+c} < {m}x ≤ {=b+c}.", "Divide by {m}: {=(a+c)/m:2} < x ≤ {=(b+c)/m:2}.", "The integers {=lo+1}, …, {hi}: {x} of them."],
        ["Überall {c} addieren: {=a+c} < {m}x ≤ {=b+c}.", "Durch {m} teilen: {=(a+c)/m:2} < x ≤ {=(b+c)/m:2}.", "Die ganzen Zahlen {=lo+1}, …, {hi}: {x} Stück."])),
    // Kurgular: iki taraflı eşitsizlikte tam sayı sayısı, iki eşitsizliğin ortak tam sayı çözümleri, ardışık sayıların toplamının sınırlanması, aralıktan ifadenin tam sayı değerleri, alt ve üst sınırlı bütçede kişi sayısı
    scenarios: [
      {},
      K({ a: { min: -10, max: 10 }, b: { min: 10, max: 40 }, lo: "floor((a + 1) / 3)", hi: "floor((b - 5) / 2)", x: "hi - lo", d1: "hi", d2: "x + 1", d3: "hi - lo - 1", d4: "hi + lo" }, ["x >= 2", "hi > 0", "d4 > 0", "d4 != x", "d4 != d2", "d1 != d2"],
        T("3x − 1 > {a} ve 2x + 5 ≤ {b} eşitsizliklerinin ikisini birden sağlayan kaç x tam sayısı vardır (şekil)?",
          "How many integers x satisfy both 3x − 1 > {a} and 2x + 5 ≤ {b} (figure)?",
          "Wie viele ganze Zahlen x erfüllen sowohl 3x − 1 > {a} als auch 2x + 5 ≤ {b} (Abbildung)?"),
        S(["Birinci eşitsizlikten x > {=(a+1)/3:2}, ikinciden x ≤ {=(b-5)/2:1}.", "Ortak çözüm {=(a+1)/3:2} < x ≤ {=(b-5)/2:1}.", "Tam sayılar {=lo+1}, …, {hi}: {x} tane."],
          ["The first gives x > {=(a+1)/3:2}, the second x ≤ {=(b-5)/2:1}.", "Common solution {=(a+1)/3:2} < x ≤ {=(b-5)/2:1}.", "Integers {=lo+1}, …, {hi}: {x} of them."],
          ["Aus der ersten folgt x > {=(a+1)/3:2}, aus der zweiten x ≤ {=(b-5)/2:1}.", "Gemeinsam: {=(a+1)/3:2} < x ≤ {=(b-5)/2:1}.", "Ganze Zahlen {=lo+1}, …, {hi}: {x} Stück."])),
      K({ a: { min: 10, max: 60 }, g: { min: 10, max: 40 }, b: "a + g", lo: "floor((a - 3) / 3)", hi: "ceil((b - 3) / 3) - 1", x: "hi - lo", d1: "g", d2: "floor(g / 3) + 2", d3: "x + 1", d4: "x - 1" }, ["d4 > 0", "d2 != x", "d2 != d3", "d2 != d4"],
        T("Ardışık üç tam sayının toplamı {a} sayısından büyük ve {b} sayısından küçüktür (şekil). Bu üç sayıdan en küçüğü kaç farklı değer alabilir?",
          "The sum of three consecutive integers is greater than {a} and less than {b} (figure). How many different values can the smallest of the three take?",
          "Die Summe dreier aufeinanderfolgender ganzer Zahlen ist größer als {a} und kleiner als {b} (Abbildung). Wie viele verschiedene Werte kann die kleinste annehmen?"),
        S(["En küçük sayı n ise toplam n + (n + 1) + (n + 2) = 3n + 3 olur.", "{a} < 3n + 3 < {b}, yani {=(a-3)/3:2} < n < {=(b-3)/3:2}.", "n = {=lo+1}, …, {hi}: {x} farklı değer."],
          ["If the smallest is n, the sum is n + (n + 1) + (n + 2) = 3n + 3.", "{a} < 3n + 3 < {b}, so {=(a-3)/3:2} < n < {=(b-3)/3:2}.", "n = {=lo+1}, …, {hi}: {x} values."],
          ["Ist n die kleinste, ist die Summe n + (n + 1) + (n + 2) = 3n + 3.", "{a} < 3n + 3 < {b}, also {=(a-3)/3:2} < n < {=(b-3)/3:2}.", "n = {=lo+1}, …, {hi}: {x} Werte."])),
      K({ p: { min: -4, max: 3 }, w: { min: 2, max: 6 }, q: "p + w", jm: { min: 1, max: 3 }, m: "jm + 1", k: { min: 3, max: 12 }, x: "m * w - 1", d1: "w - 1", d2: "m * w + 1", d3: "m * w", d4: "w" }, [],
        T("{p} < x < {q} olan bir x gerçek sayısı için {k} − {m}x ifadesi kaç farklı tam sayı değeri alabilir (şekil)?",
          "For a real number x with {p} < x < {q}, how many different integer values can {k} − {m}x take (figure)?",
          "Für eine reelle Zahl x mit {p} < x < {q}: Wie viele verschiedene ganzzahlige Werte kann {k} − {m}x annehmen (Abbildung)?"),
        S(["Eşitsizlik −{m} ile çarpılınca yön değişir: {=-m*q} < −{m}x < {=-m*p}.", "{k} eklenir: {=k-m*q} < {k} − {m}x < {=k-m*p}.", "Bu açık aralıkta {=k-m*q+1}, …, {=k-m*p-1} tam sayıları vardır: {x} tane."],
          ["Multiplying by −{m} reverses the signs: {=-m*q} < −{m}x < {=-m*p}.", "Add {k}: {=k-m*q} < {k} − {m}x < {=k-m*p}.", "This open interval contains {=k-m*q+1}, …, {=k-m*p-1}: {x} integers."],
          ["Mal −{m} dreht die Zeichen: {=-m*q} < −{m}x < {=-m*p}.", "{k} addieren: {=k-m*q} < {k} − {m}x < {=k-m*p}.", "Dieses offene Intervall enthält {=k-m*q+1}, …, {=k-m*p-1}: {x} ganze Zahlen."])),
      K({ jf: { min: 4, max: 20 }, c: { min: 15, max: 60 }, jA: { min: 10, max: 40 }, g: { min: 100, max: 600 }, F: "50 * jf", A: "F + 10 * jA", B: "A + g", lo: "ceil((A - F) / c)", hi: "floor((B - F) / c)", x: "hi - lo + 1", d1: "hi", d2: "lo", d3: "x + 1", d4: "x - 1" }, ["x >= 3", "d2 != d4", "d2 != d3", "d1 != d3"],
        T("Bir kulüp, bir etkinlik için {F} TL salon ücreti ve katılımcı başına {c} TL ödeyecektir. Toplam harcamanın en az {A} TL, en çok {B} TL olması istenmektedir (şekil). Etkinliğe katılan kişi sayısı kaç farklı değer alabilir?",
          "A club pays a hall fee of {F} TL and {c} TL per participant for an event. The total should be at least {A} TL and at most {B} TL (figure). How many different numbers of participants are possible?",
          "Ein Club zahlt für eine Veranstaltung {F} TL Saalmiete und {c} TL pro Person. Die Gesamtkosten sollen mindestens {A} TL und höchstens {B} TL betragen (Abbildung). Wie viele verschiedene Teilnehmerzahlen sind möglich?"),
        S(["Kişi sayısı n ise {A} ≤ {F} + {c}n ≤ {B}.", "{=A-F} ≤ {c}n ≤ {=B-F}, yani {=(A-F)/c:2} ≤ n ≤ {=(B-F)/c:2}.", "n = {lo}, …, {hi}: {x} farklı değer."],
          ["With n participants, {A} ≤ {F} + {c}n ≤ {B}.", "{=A-F} ≤ {c}n ≤ {=B-F}, so {=(A-F)/c:2} ≤ n ≤ {=(B-F)/c:2}.", "n = {lo}, …, {hi}: {x} values."],
          ["Bei n Personen gilt {A} ≤ {F} + {c}n ≤ {B}.", "{=A-F} ≤ {c}n ≤ {=B-F}, also {=(A-F)/c:2} ≤ n ≤ {=(B-F)/c:2}.", "n = {lo}, …, {hi}: {x} Werte."])),
    ],
  });
})();
