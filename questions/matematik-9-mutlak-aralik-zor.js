// MATEMATİK · 9. sınıf (Maarif MAT.9.1 gerçek sayı aralıkları ve küme gösterimi; mutlak değer yalnız aralık
// bağlamında), zor düzey: |x − a| ≤ r biçiminde verilen aralıkların kesişimi, birleşimi ve farkındaki tam sayılar,
// kesişimin uzunluğu, bir aralığı kapsayan en küçük yarıçap (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-mutlak-aralik-zor.js tam sayıları ve küçük adımlı gerçek
// sayıları tek tek dener, her biri için mutlak değer koşullarını doğrudan sınar.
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
  const araliklar = (f, a, b, L, not) => {
    const s = f.svg(310, 70 + 30 * L.length + (not ? 18 : 0)), X = (v) => 25 + ((v - a) / (b - a)) * 260, Y = 40 + 30 * L.length;
    s.add(f.arrow(15, Y, 297, Y));
    const adim = Math.max(1, Math.ceil((b - a) / 8));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 4, X(v), Y + 4, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 18, f.n(v), { size: 10 })); }
    L.forEach(([p, q, ap, aq, ad], i) => {
      const y = 26 + 30 * i;
      s.add(f.line(X(p), y, X(q), y, "plot"), f.line(X(p), y, X(p), Y, "dash"), f.line(X(q), y, X(q), Y, "dash"));
      s.add(f.circle(X(p), y, 4, ap ? "obj" : "dot"), f.circle(X(q), y, 4, aq ? "obj" : "dot"));
      s.add(f.text(X(p) - 10, y + 4, ad, { size: 12, cls: "b", a: "end", halo: true }));
    });
    if (not) s.add(f.text(155, Y + 36, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-mutlak-aralik-zor": [
      (v, f) => araliklar(f, Math.min(v.a - v.r, v.b - v.s) - 1, Math.max(v.a + v.r, v.b + v.s) + 1, [[v.a - v.r, v.a + v.r, 0, 0, "A"], [v.b - v.s, v.b + v.s, 1, 1, "B"]], "A: |x − " + v.a + "| ≤ " + v.r + ",  B: |x − " + v.b + "| < " + v.s),
      (v, f) => kutu(f, ["A: |x − " + v.a + "| ≤ " + v.r, "B: |x − " + v.b + "| ≤ " + v.s, L(f, "A ∪ B kümesindeki tam sayılar", "integers in A ∪ B", "ganze Zahlen in A ∪ B")]),
      (v, f) => araliklar(f, Math.min(v.a - v.r, v.b - v.s) - 1, Math.max(v.a + v.r, v.b + v.s) + 1, [[v.a - v.r, v.a + v.r, 0, 0, "A"], [v.b - v.s, v.b + v.s, 0, 0, "B"]], "A ∖ B"),
      (v, f) => kutu(f, ["A: |2x − " + 2 * v.a + "| ≤ " + 2 * v.r, "B: |x − " + v.b + "| ≤ " + v.s, L(f, "A ∩ B aralığının uzunluğu", "length of the interval A ∩ B", "Länge des Intervalls A ∩ B")]),
      (v, f) => kutu(f, ["A: |x − " + v.a + "| ≤ r", "B: |x − " + v.b + "| ≤ " + v.s, "B ⊂ A"]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  const MI = { a: { min: 4, max: 12 }, r: { min: 2, max: 6 }, b: { min: 4, max: 14 }, s: { min: 2, max: 6 } };
  add({
    id: "mat-9-mutlak-aralik-zor", topic: "mat-kumeler", level: 3,
    ...K({ ...MI, lo: "max(a - r, b - s + 1)", hi: "min(a + r, b + s - 1)", x: "min(a + r, b + s - 1) - max(a - r, b - s + 1) + 1", d1: "min(a + r, b + s) - max(a - r, b - s) + 1", d2: "2 * r + 1", d3: "min(a + r, b + s - 1) - max(a - r, b - s + 1)", d4: "2 * s - 1" }, ["min(a + r, b + s - 1) - max(a - r, b - s + 1) >= 1", "a != b", "a - r >= 1", "b - s >= 1"],
      T("Şekildeki A ve B kümeleri gerçek sayılardan oluşmaktadır. A ∩ B kümesinde kaç tam sayı vardır?",
        "The sets A and B in the figure consist of real numbers. How many integers are in A ∩ B?",
        "Die Mengen A und B der Abbildung bestehen aus reellen Zahlen. Wie viele ganze Zahlen liegen in A ∩ B?"),
      S(["|x − {a}| ≤ {r} ⇔ {=a-r} ≤ x ≤ {=a+r}; |x − {b}| < {s} ⇔ {=b-s} < x < {=b+s}.", "Kesişimdeki tam sayılar {lo} ile {hi} arasındadır.", "{x} tam sayı vardır."],
        ["|x − {a}| ≤ {r} ⇔ {=a-r} ≤ x ≤ {=a+r}; |x − {b}| < {s} ⇔ {=b-s} < x < {=b+s}.", "The integers in the intersection run from {lo} to {hi}.", "There are {x} integers."],
        ["|x − {a}| ≤ {r} ⇔ {=a-r} ≤ x ≤ {=a+r}; |x − {b}| < {s} ⇔ {=b-s} < x < {=b+s}.", "Die ganzen Zahlen im Schnitt reichen von {lo} bis {hi}.", "Es gibt {x} ganze Zahlen."])),
    // Kurgular: kapalı ve açık mutlak değer aralıklarının kesişimi, birleşimdeki tam sayılar, farktaki tam sayılar, katsayılı mutlak değerle kesişim uzunluğu, bir aralığı kapsayan en küçük yarıçap
    scenarios: [
      {},
      K({ ...MI, x: "(2 * r + 1) + (2 * s + 1) - max(0, min(a + r, b + s) - max(a - r, b - s) + 1)", d1: "(2 * r + 1) + (2 * s + 1)", d2: "max(a + r, b + s) - min(a - r, b - s)", d3: "(2 * r + 1) + (2 * s + 1) - max(0, min(a + r, b + s) - max(a - r, b - s) + 1) + 1", d4: "max(0, min(a + r, b + s) - max(a - r, b - s) + 1)" }, ["a != b", "a - r >= 1", "b - s >= 1", "min(a + r, b + s) - max(a - r, b - s) >= 1"],
        T("Şekilde mutlak değerle verilen A ve B aralıkları için A ∪ B kümesinde kaç tam sayı vardır?",
          "For the intervals A and B given with absolute values in the figure, how many integers are in A ∪ B?",
          "Wie viele ganze Zahlen liegen in A ∪ B für die mit Beträgen gegebenen Intervalle A und B der Abbildung?"),
        S(["A = [{=a-r}, {=a+r}] içinde {=2*r+1}, B = [{=b-s}, {=b+s}] içinde {=2*s+1} tam sayı vardır.", "Ortak tam sayılar iki kez sayılmıştır: {=max(0,min(a+r,b+s)-max(a-r,b-s)+1)} tane.", "A ∪ B içinde {x} tam sayı vardır."],
          ["A = [{=a-r}, {=a+r}] holds {=2*r+1} integers and B = [{=b-s}, {=b+s}] holds {=2*s+1}.", "The shared integers were counted twice: {=max(0,min(a+r,b+s)-max(a-r,b-s)+1)} of them.", "A ∪ B holds {x} integers."],
          ["A = [{=a-r}, {=a+r}] enthält {=2*r+1}, B = [{=b-s}, {=b+s}] enthält {=2*s+1} ganze Zahlen.", "Die gemeinsamen wurden doppelt gezählt: {=max(0,min(a+r,b+s)-max(a-r,b-s)+1)} Stück.", "A ∪ B enthält {x} ganze Zahlen."])),
      K({ ...MI, x: "(2 * r + 1) - max(0, min(a + r, b + s) - max(a - r, b - s) + 1)", d1: "2 * r + 1", d2: "max(0, min(a + r, b + s) - max(a - r, b - s) + 1)", d3: "(2 * r + 1) - max(0, min(a + r, b + s) - max(a - r, b - s) + 1) + 1", d4: "2 * s + 1" }, ["a != b", "a - r >= 1", "b - s >= 1", "(2 * r + 1) - max(0, min(a + r, b + s) - max(a - r, b - s) + 1) >= 2", "min(a + r, b + s) - max(a - r, b - s) >= 0"],
        T("|x − {a}| ≤ {r} koşulunu sağlayan ama |x − {b}| ≤ {s} koşulunu sağlamayan kaç x tam sayısı vardır?",
          "How many integers x satisfy |x − {a}| ≤ {r} but do not satisfy |x − {b}| ≤ {s}?",
          "Wie viele ganze Zahlen x erfüllen |x − {a}| ≤ {r}, aber nicht |x − {b}| ≤ {s}?"),
        S(["İlk koşul A = [{=a-r}, {=a+r}] aralığını verir; içinde {=2*r+1} tam sayı vardır.", "Bunlardan B = [{=b-s}, {=b+s}] içinde de bulunanlar {=max(0,min(a+r,b+s)-max(a-r,b-s)+1)} tanedir.", "A ∖ B içinde {x} tam sayı kalır."],
          ["The first condition gives A = [{=a-r}, {=a+r}], which holds {=2*r+1} integers.", "Of these, {=max(0,min(a+r,b+s)-max(a-r,b-s)+1)} also lie in B.", "{x} integers remain in A ∖ B."],
          ["Die erste Bedingung ergibt A = [{=a-r}, {=a+r}] mit {=2*r+1} ganzen Zahlen.", "Davon liegen {=max(0,min(a+r,b+s)-max(a-r,b-s)+1)} auch in B.", "In A ∖ B bleiben {x} ganze Zahlen."])),
      K({ ...MI, x: "min(a + r, b + s) - max(a - r, b - s)", d1: "2 * r", d2: "2 * s", d3: "min(a + r, b + s) - max(a - r, b - s) + 1", d4: "abs(a - b)" }, ["a != b", "a - r >= 1", "b - s >= 1", "min(a + r, b + s) - max(a - r, b - s) >= 1"],
        T("Şekildeki A ve B gerçek sayı aralıkları için A ∩ B aralığının uzunluğu kaçtır?",
          "For the real intervals A and B in the figure, what is the length of A ∩ B?",
          "Wie lang ist das Intervall A ∩ B für die reellen Intervalle A und B der Abbildung?"),
        S(["|2x − {=2*a}| ≤ {=2*r} ⇔ |x − {a}| ≤ {r} ⇔ {=a-r} ≤ x ≤ {=a+r}.", "B = [{=b-s}, {=b+s}]; kesişim [{=max(a-r,b-s)}, {=min(a+r,b+s)}].", "Uzunluk {x}."],
          ["|2x − {=2*a}| ≤ {=2*r} ⇔ |x − {a}| ≤ {r} ⇔ {=a-r} ≤ x ≤ {=a+r}.", "B = [{=b-s}, {=b+s}]; the intersection is [{=max(a-r,b-s)}, {=min(a+r,b+s)}].", "Length {x}."],
          ["|2x − {=2*a}| ≤ {=2*r} ⇔ |x − {a}| ≤ {r} ⇔ {=a-r} ≤ x ≤ {=a+r}.", "B = [{=b-s}, {=b+s}]; der Schnitt ist [{=max(a-r,b-s)}, {=min(a+r,b+s)}].", "Länge {x}."])),
      K({ a: { min: 4, max: 12 }, b: { min: 4, max: 14 }, s: { min: 1, max: 5 }, x: "max(abs(b - s - a), abs(b + s - a))", d1: "abs(b - a)", d2: "s", d3: "max(abs(b - s - a), abs(b + s - a)) + 1", d4: "abs(b - a) + 2 * s" }, ["a != b", "b - s >= 1"],
        T("Şekildeki A ve B aralıkları için B ⊂ A olacak şekilde r'nin alabileceği en küçük değer kaçtır?",
          "For the intervals A and B in the figure, what is the smallest value of r for which B ⊂ A?",
          "Welcher ist der kleinste Wert von r, für den B ⊂ A bei den Intervallen der Abbildung gilt?"),
        S(["A = [{a} − r, {a} + r], B = [{=b-s}, {=b+s}].", "B'nin iki ucu da A içinde olmalı: |{=b-s} − {a}| ≤ r ve |{=b+s} − {a}| ≤ r.", "En küçük r = {x}."],
          ["A = [{a} − r, {a} + r], B = [{=b-s}, {=b+s}].", "Both ends of B must lie in A: |{=b-s} − {a}| ≤ r and |{=b+s} − {a}| ≤ r.", "Smallest r = {x}."],
          ["A = [{a} − r, {a} + r], B = [{=b-s}, {=b+s}].", "Beide Enden von B müssen in A liegen: |{=b-s} − {a}| ≤ r und |{=b+s} − {a}| ≤ r.", "Kleinstes r = {x}."])),
    ],
  });
})();
