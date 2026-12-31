// MATEMATİK · 10. sınıf (Maarif MAT.10.7 veriden olasılığa: koşullu olasılık, bağımlı ve bağımsız olaylar;
// MAT.10.5 sayma stratejileri), kolay düzey: iki aşamalı olasılık ağaçları; bağımsız olayların birlikte
// gerçekleşmesi; çarpma ilkesi, sıralama ve adım adım sayma (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-olasilik-sayma-kolay-uc.js olasılık ağaçlarını 100 (ya da 1000)
// eş olasılıklı duruma yayarak sayar, sayma sorularında bütün durumları tek tek listeler.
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
  const kartlar = (f, etiket, not) => {
    const n = etiket.length, w = Math.min(40, 270 / n - 6), s = f.svg(310, not ? 120 : 100), x0 = 155 - (n * (w + 6) - 6) / 2;
    etiket.forEach((e, i) => s.add(f.rect(x0 + i * (w + 6), 24, w, 56, "liq"), f.rect(x0 + i * (w + 6), 24, w, 56, "thin"), f.text(x0 + i * (w + 6) + w / 2, 57, String(e), { size: 13, cls: "b" })));
    if (not) s.add(f.text(155, 108, not, { size: 11, cls: "mut" }));
    return s;
  };
  // iki aşamalı olasılık ağacı: b1 = [[ad, olasılık], [ad, olasılık]], b2 = [[[ad, ol], [ad, ol]], [[ad, ol], [ad, ol]]]
  const agacP = (f, b1, b2, not) => {
    const s = f.svg(310, not ? 236 : 220), R = [22, 110], Y1 = [60, 160], Y2 = [[28, 92], [128, 192]];
    s.add(f.dot(R[0], R[1], 3));
    b1.forEach(([ad, p], i) => {
      s.add(f.line(R[0] + 4, R[1], 108, Y1[i], "thin"), f.text(112, Y1[i] + 4, ad, { size: 11, cls: "b", a: "start" }), f.text(60, (R[1] + Y1[i]) / 2 + (i ? 14 : -6), p, { size: 11, halo: true }));
      (b2[i] || []).forEach(([ad2, q], j) => s.add(f.line(184, Y1[i], 228, Y2[i][j], "thin"), f.text(232, Y2[i][j] + 4, ad2, { size: 10, cls: "b", a: "start" }), f.text(200, (Y1[i] + Y2[i][j]) / 2 + (j ? 18 : -10), q, { size: 11, halo: true })));
    });
    if (not) s.add(f.text(155, 230, not, { size: 11, cls: "mut" }));
    return s;
  };
  const kesirY = (p, q) => { const g = (a, b) => (b ? g(b, a % b) : a), d = g(p, q); return d === q ? String(p / d) : p / d + "/" + q / d; };

  const SEKIL = {
    "mat-10-agac-kolay": [
      (v, f) => agacP(f, [[L(f, "yetişir", "catches", "erreicht"), kesirY(v.a, 10)], [L(f, "yetişmez", "misses", "verpasst"), kesirY(10 - v.a, 10)]], [[[L(f, "zamanında", "on time", "pünktlich"), kesirY(v.b, 10)], [L(f, "geç", "late", "spät"), kesirY(10 - v.b, 10)]], null]),
      (v, f) => agacP(f, [[L(f, "yağmur", "rain", "Regen"), kesirY(v.a, 10)], [L(f, "yağmursuz", "dry", "trocken"), kesirY(10 - v.a, 10)]], [[[L(f, "gecikir", "late", "verspätet"), kesirY(v.b, 10)], [L(f, "zamanında", "on time", "pünktlich"), kesirY(10 - v.b, 10)]], [[L(f, "gecikir", "late", "verspätet"), kesirY(v.c, 10)], [L(f, "zamanında", "on time", "pünktlich"), kesirY(10 - v.c, 10)]]]),
      (v, f) => agacP(f, [["A", kesirY(v.a, 10)], ["A′", "?"]], [[["B", ""], ["B′", ""]], [["B", kesirY(v.c, 10)], ["B′", ""]]]),
      (v, f) => agacP(f, [["A", kesirY(v.a, 10)], ["A′", ""]], [[["B", "?"], ["B′", ""]], [["B", ""], ["B′", ""]]], "P(A ∩ B) = " + kesirY(v.a * v.b, 100)),
      (v, f) => agacP(f, [[L(f, "1. makine", "machine 1", "Maschine 1"), kesirY(v.a, 10)], [L(f, "2. makine", "machine 2", "Maschine 2"), kesirY(10 - v.a, 10)]], [[[L(f, "kusurlu", "faulty", "fehlerhaft"), kesirY(v.b, 10)], [L(f, "sağlam", "sound", "einwandfrei"), kesirY(10 - v.b, 10)]], [[L(f, "kusurlu", "faulty", "fehlerhaft"), kesirY(v.c, 10)], [L(f, "sağlam", "sound", "einwandfrei"), kesirY(10 - v.c, 10)]]]),
    ],
    "mat-10-bagimsiz-kolay": [
      (v, f) => kartlar(f, ["1", "2", "3", "4", "5", "6", "T", "Y"], L(f, "zarın yüzleri ve paranın iki yüzü", "die faces and the two coin sides", "Würfelseiten und die zwei Münzseiten")),
      (v, f) => kutu(f, [L(f, "1. atıcı: isabet " + kesirY(v.a, 10), "shooter 1: hit " + kesirY(v.a, 10), "1. Schütze: Treffer " + kesirY(v.a, 10)), L(f, "2. atıcı: isabet " + kesirY(v.b, 10), "shooter 2: hit " + kesirY(v.b, 10), "2. Schütze: Treffer " + kesirY(v.b, 10)), L(f, "atışlar bağımsız", "shots independent", "Schüsse unabhängig")]),
      (v, f) => kutu(f, ["P(A) = " + kesirY(v.a, 10), "P(A ∩ B) = " + kesirY(v.a * v.b, 100), L(f, "A ile B bağımsız", "A and B independent", "A und B unabhängig")]),
      (v, f) => kutu(f, [L(f, "1. ışık yeşil: " + kesirY(v.a, 10), "light 1 green: " + kesirY(v.a, 10), "Ampel 1 grün: " + kesirY(v.a, 10)), L(f, "2. ışık yeşil: " + kesirY(v.b, 10), "light 2 green: " + kesirY(v.b, 10), "Ampel 2 grün: " + kesirY(v.b, 10)), L(f, "3. ışık yeşil: " + kesirY(v.c, 10), "light 3 green: " + kesirY(v.c, 10), "Ampel 3 grün: " + kesirY(v.c, 10))]),
      (v, f) => kartlar(f, ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], L(f, "her hane ayrı ayrı rastgele seçilir", "each digit chosen at random separately", "jede Ziffer einzeln zufällig")),
    ],
    "mat-10-sayma-kolay": [
      (v, f) => kutu(f, [L(f, v.g + " gömlek", v.g + " shirts", v.g + " Hemden"), L(f, v.p + " pantolon", v.p + " trousers", v.p + " Hosen"), L(f, v.a + " çift ayakkabı", v.a + " pairs of shoes", v.a + " Paar Schuhe")]),
      (v, f) => kartlar(f, Array.from({ length: v.n }, (_, i) => String(i + 1)), L(f, "rakam kartları", "digit cards", "Ziffernkarten")),
      (v, f) => kartlar(f, Array.from({ length: v.n }, (_, i) => String.fromCharCode(65 + i)), L(f, "aday öğrenciler", "candidates", "Kandidaten")),
      (v, f) => { const s = f.svg(310, 190), A = [30, 100], B = [155, 100], C = [280, 100]; s.add(f.dot(...A, 4), f.dot(...B, 4), f.dot(...C, 4), f.text(30, 122, "A", { size: 12, cls: "b" }), f.text(155, 122, "B", { size: 12, cls: "b" }), f.text(280, 122, "C", { size: 12, cls: "b" })); for (let i = 0; i < Math.min(v.a, 4); i++) { const h = 14 + 12 * i; s.add(f.polyline([[34, 100], [92, 100 - h], [151, 100]], "thin")); } for (let i = 0; i < Math.min(v.b, 4); i++) { const h = 14 + 12 * i; s.add(f.polyline([[159, 100], [217, 100 - h], [276, 100]], "thin")); } for (let i = 0; i < Math.min(v.c, 3); i++) { const h = 30 + 14 * i; s.add(f.polyline([[30, 104], [155, 104 + h], [280, 104]], "thin")); } s.add(f.text(92, 30, L(f, v.a + " yol", v.a + " roads", v.a + " Wege"), { size: 11 }), f.text(217, 30, L(f, v.b + " yol", v.b + " roads", v.b + " Wege"), { size: 11 }), f.text(155, 184, L(f, "A'dan C'ye doğrudan " + v.c + " yol", v.c + " direct roads A–C", v.c + " direkte Wege A–C"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 170), n = v.n, w = 240 / n, h = 120 / n; let p = [[30, 150]]; for (let i = 0; i < n; i++) { p.push([30 + w * i, 150 - h * (i + 1)]); p.push([30 + w * (i + 1), 150 - h * (i + 1)]); } s.add(f.polyline(p, "plot"), f.line(30, 150, 280, 150, "ln"), f.text(155, 166, L(f, n + " basamaklı merdiven", "stairs with " + n + " steps", "Treppe mit " + n + " Stufen"), { size: 11, cls: "mut" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) İki aşamalı olasılık ağacı ----------
  add({
    id: "mat-10-agac-kolay", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, x: "a * b / 100", d1: "(a + b) / 20", d2: "b / 10", d3: "a / 10", d4: "(10 - a) * b / 100" }, [],
      T("Bir öğrencinin sabah otobüse yetişme olasılığı {=a/10:k}; otobüse yetişirse derse zamanında gelme olasılığı {=b/10:k} olarak veriliyor (şekil). Öğrencinin otobüse yetişip derse zamanında gelme olasılığı kaçtır?",
        "A student catches the morning bus with probability {=a/10:k}; having caught it, the student is on time for class with probability {=b/10:k} (figure). What is the probability of catching the bus and being on time?",
        "Eine lernende Person erreicht den Morgenbus mit Wahrscheinlichkeit {=a/10:k}; mit Bus ist sie mit Wahrscheinlichkeit {=b/10:k} pünktlich (Abbildung). Wie groß ist die Wahrscheinlichkeit, den Bus zu erreichen und pünktlich zu sein?"),
      S(["İstenen durum ağaçta tek bir yoldur: yetişir, sonra zamanında.", "Yol üzerindeki olasılıklar çarpılır: {=a/10:k} · {=b/10:k}.", "= {=a*b/100:k}."],
        ["The event is one path of the tree: catches, then on time.", "Multiply along the path: {=a/10:k} · {=b/10:k}.", "= {=a*b/100:k}."],
        ["Das Ereignis ist ein Pfad im Baum: erreicht, dann pünktlich.", "Entlang des Pfades multiplizieren: {=a/10:k} · {=b/10:k}.", "= {=a*b/100:k}."])),
    // Kurgular: bir yol boyunca çarpım, iki yolun toplamıyla toplam olasılık, tümleyen daldan kesişim, kesişimden koşullu olasılık, bir makinenin sağlam ürünü
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, x: "(a * b + (10 - a) * c) / 100", d1: "(b + c) / 20", d2: "a * b / 100", d3: "(10 - a) * c / 100", d4: "b * c / 100" }, ["b != c"],
        T("Yarın yağmur yağma olasılığı {=a/10:k}. Yağmurlu bir günde servisin gecikme olasılığı {=b/10:k}, yağmursuz bir günde {=c/10:k} olarak veriliyor (şekil). Yarın servisin gecikme olasılığı kaçtır?",
          "The chance of rain tomorrow is {=a/10:k}. On a rainy day the shuttle is late with probability {=b/10:k}, on a dry day with probability {=c/10:k} (figure). What is the probability that the shuttle is late tomorrow?",
          "Morgen regnet es mit Wahrscheinlichkeit {=a/10:k}. An Regentagen ist der Shuttle mit Wahrscheinlichkeit {=b/10:k} verspätet, an trockenen Tagen mit {=c/10:k} (Abbildung). Wie wahrscheinlich ist er morgen verspätet?"),
        S(["Gecikmeye iki yol götürür: yağmur ve gecikme ya da yağmur yok ve gecikme.", "{=a/10:k} · {=b/10:k} + {=(10-a)/10:k} · {=c/10:k} = {=a*b/100:k} + {=(10-a)*c/100:k}.", "= {=(a*b+(10-a)*c)/100:k}."],
          ["Two paths lead to a delay: rain then late, or no rain then late.", "{=a/10:k} · {=b/10:k} + {=(10-a)/10:k} · {=c/10:k} = {=a*b/100:k} + {=(10-a)*c/100:k}.", "= {=(a*b+(10-a)*c)/100:k}."],
          ["Zwei Pfade führen zur Verspätung: Regen und verspätet oder kein Regen und verspätet.", "{=a/10:k} · {=b/10:k} + {=(10-a)/10:k} · {=c/10:k} = {=a*b/100:k} + {=(10-a)*c/100:k}.", "= {=(a*b+(10-a)*c)/100:k}."])),
      K({ a: { min: 1, max: 8 }, c: { min: 1, max: 9 }, x: "(10 - a) * c / 100", d1: "a * c / 100", d2: "c / 10", d3: "(10 - a) / 10", d4: "(10 - a) * (10 - c) / 100" }, [],
        T("Şekildeki ağaçta P(A) = {=a/10:k} ve P(B | A′) = {=c/10:k} olarak verilmiştir. P(A′ ∩ B) kaçtır?",
          "In the tree of the figure, P(A) = {=a/10:k} and P(B | A′) = {=c/10:k}. What is P(A′ ∩ B)?",
          "Im Baum der Abbildung ist P(A) = {=a/10:k} und P(B | A′) = {=c/10:k}. Wie groß ist P(A′ ∩ B)?"),
        S(["Tümleyen dal: P(A′) = 1 − {=a/10:k} = {=(10-a)/10:k}.", "P(A′ ∩ B) = P(A′) · P(B | A′) = {=(10-a)/10:k} · {=c/10:k}.", "= {=(10-a)*c/100:k}."],
          ["Complement branch: P(A′) = 1 − {=a/10:k} = {=(10-a)/10:k}.", "P(A′ ∩ B) = P(A′) · P(B | A′) = {=(10-a)/10:k} · {=c/10:k}.", "= {=(10-a)*c/100:k}."],
          ["Gegenzweig: P(A′) = 1 − {=a/10:k} = {=(10-a)/10:k}.", "P(A′ ∩ B) = P(A′) · P(B | A′) = {=(10-a)/10:k} · {=c/10:k}.", "= {=(10-a)*c/100:k}."])),
      K({ a: { min: 2, max: 9 }, b: { min: 1, max: 9 }, x: "b / 10", d1: "a * b / 100", d2: "a / 10", d3: "(10 - b) / 10", d4: "a * b / 1000" }, [],
        T("Şekildeki ağaçta P(A) = {=a/10:k} ve P(A ∩ B) = {=a*b/100:k} olarak verilmiştir. Soru işaretiyle gösterilen P(B | A) olasılığı kaçtır?",
          "In the tree of the figure, P(A) = {=a/10:k} and P(A ∩ B) = {=a*b/100:k}. What is the probability P(B | A) marked with a question mark?",
          "Im Baum der Abbildung ist P(A) = {=a/10:k} und P(A ∩ B) = {=a*b/100:k}. Wie groß ist die mit Fragezeichen markierte Wahrscheinlichkeit P(B | A)?"),
        S(["Yol kuralı: P(A ∩ B) = P(A) · P(B | A).", "{=a*b/100:k} = {=a/10:k} · P(B | A).", "P(B | A) = {=b/10:k}."],
          ["Path rule: P(A ∩ B) = P(A) · P(B | A).", "{=a*b/100:k} = {=a/10:k} · P(B | A).", "P(B | A) = {=b/10:k}."],
          ["Pfadregel: P(A ∩ B) = P(A) · P(B | A).", "{=a*b/100:k} = {=a/10:k} · P(B | A).", "P(B | A) = {=b/10:k}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 4 }, c: { min: 1, max: 4 }, x: "a * (10 - b) / 100", d1: "a * b / 100", d2: "(10 - b) / 10", d3: "(10 - a) * (10 - c) / 100", d4: "(a * (10 - b) + (10 - a) * (10 - c)) / 100" }, ["b != c"],
        T("Bir fabrikada ürünlerin {=a/10:k} kadarı 1. makinede, kalanı 2. makinede üretiliyor. 1. makinenin ürettiği bir ürünün kusurlu olma olasılığı {=b/10:k}, 2. makineninki {=c/10:k} (şekil). Rastgele seçilen bir ürünün 1. makinede üretilmiş ve sağlam olma olasılığı kaçtır?",
          "In a factory, {=a/10:k} of the products come from machine 1 and the rest from machine 2. A product of machine 1 is faulty with probability {=b/10:k}, one of machine 2 with {=c/10:k} (figure). What is the probability that a randomly chosen product is from machine 1 and sound?",
          "In einer Fabrik stammen {=a/10:k} der Produkte von Maschine 1, der Rest von Maschine 2. Ein Produkt von Maschine 1 ist mit Wahrscheinlichkeit {=b/10:k} fehlerhaft, eines von Maschine 2 mit {=c/10:k} (Abbildung). Wie wahrscheinlich stammt ein zufälliges Produkt von Maschine 1 und ist einwandfrei?"),
        S(["1. makinede sağlam olma olasılığı 1 − {=b/10:k} = {=(10-b)/10:k}.", "Yol: 1. makine, sonra sağlam: {=a/10:k} · {=(10-b)/10:k}.", "= {=a*(10-b)/100:k}."],
          ["A machine-1 product is sound with probability 1 − {=b/10:k} = {=(10-b)/10:k}.", "Path: machine 1, then sound: {=a/10:k} · {=(10-b)/10:k}.", "= {=a*(10-b)/100:k}."],
          ["Ein Produkt von Maschine 1 ist mit 1 − {=b/10:k} = {=(10-b)/10:k} einwandfrei.", "Pfad: Maschine 1, dann einwandfrei: {=a/10:k} · {=(10-b)/10:k}.", "= {=a*(10-b)/100:k}."])),
    ],
  });

  // ---------- 2) Bağımsız olaylar ----------
  add({
    id: "mat-10-bagimsiz-kolay", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ k: { min: 2, max: 6 }, x: "(7 - k) / 12", d1: "(7 - k) / 6", d2: "1 / 2", d3: "(k - 1) / 12", d4: "(8 - k) / 12" }, [],
      T("Bir zar ve bir madenî para birlikte atılıyor (şekil). Zarın üst yüzüne {k} ya da daha büyük bir sayı gelmesi ve paranın tura (T) gelmesi olasılığı kaçtır?",
        "A die and a coin are thrown together (figure). What is the probability that the die shows {k} or more and the coin shows heads (T)?",
        "Ein Würfel und eine Münze werden zusammen geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass der Würfel {k} oder mehr zeigt und die Münze Kopf (T)?"),
      S(["Zar ile para birbirini etkilemez; olaylar bağımsızdır.", "P(zar ≥ {k}) = {=(7-k)/6:k}, P(tura) = 1/2.", "Çarpım {=(7-k)/12:k}."],
        ["The die and the coin do not affect each other; the events are independent.", "P(die ≥ {k}) = {=(7-k)/6:k}, P(heads) = 1/2.", "The product is {=(7-k)/12:k}."],
        ["Würfel und Münze beeinflussen sich nicht; die Ereignisse sind unabhängig.", "P(Würfel ≥ {k}) = {=(7-k)/6:k}, P(Kopf) = 1/2.", "Das Produkt ist {=(7-k)/12:k}."])),
    // Kurgular: zar ve para, iki atıcıdan en az birinin isabeti, bağımsızlıktan eksik olasılık, üç ışığın da yeşil olması, iki hanenin de küçük rakam olması
    scenarios: [
      {},
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, x: "1 - (10 - a) * (10 - b) / 100", d1: "a * b / 100", d2: "(a + b) / 10", d3: "(10 - a) * (10 - b) / 100", d4: "(a + b) / 20" }, ["d2 != x"],
        T("İki atıcı birer kez hedefe atış yapıyor. Birinci atıcının isabet olasılığı {=a/10:k}, ikincininki {=b/10:k}; atışlar birbirinden bağımsızdır (şekil). Hedefin en az bir kez vurulma olasılığı kaçtır?",
          "Two shooters each fire once. The first hits with probability {=a/10:k}, the second with {=b/10:k}; the shots are independent (figure). What is the probability that the target is hit at least once?",
          "Zwei Schützen schießen je einmal. Der erste trifft mit Wahrscheinlichkeit {=a/10:k}, der zweite mit {=b/10:k}; die Schüsse sind unabhängig (Abbildung). Wie wahrscheinlich wird die Scheibe mindestens einmal getroffen?"),
        S(["Tümleyen: hiç isabet olmaması.", "P(ikisi de ıskalar) = {=(10-a)/10:k} · {=(10-b)/10:k} = {=(10-a)*(10-b)/100:k}.", "En az bir isabet: 1 − {=(10-a)*(10-b)/100:k} = {=1-(10-a)*(10-b)/100:k}."],
          ["Complement: no hit at all.", "P(both miss) = {=(10-a)/10:k} · {=(10-b)/10:k} = {=(10-a)*(10-b)/100:k}.", "At least one hit: 1 − {=(10-a)*(10-b)/100:k} = {=1-(10-a)*(10-b)/100:k}."],
          ["Gegenereignis: kein Treffer.", "P(beide verfehlen) = {=(10-a)/10:k} · {=(10-b)/10:k} = {=(10-a)*(10-b)/100:k}.", "Mindestens ein Treffer: 1 − {=(10-a)*(10-b)/100:k} = {=1-(10-a)*(10-b)/100:k}."])),
      K({ a: { min: 2, max: 9 }, b: { min: 1, max: 9 }, x: "b / 10", d1: "a * b / 100", d2: "a / 10", d3: "(10 - b) / 10", d4: "(a + b) / 20" }, ["a != b"],
        T("A ile B bağımsız iki olaydır. P(A) = {=a/10:k} ve P(A ∩ B) = {=a*b/100:k} olduğuna göre P(B) kaçtır (şekil)?",
          "A and B are independent events. If P(A) = {=a/10:k} and P(A ∩ B) = {=a*b/100:k}, what is P(B) (figure)?",
          "A und B sind unabhängige Ereignisse. Wie groß ist P(B), wenn P(A) = {=a/10:k} und P(A ∩ B) = {=a*b/100:k} (Abbildung)?"),
        S(["Bağımsız olaylarda P(A ∩ B) = P(A) · P(B).", "{=a*b/100:k} = {=a/10:k} · P(B).", "P(B) = {=b/10:k}."],
          ["For independent events P(A ∩ B) = P(A) · P(B).", "{=a*b/100:k} = {=a/10:k} · P(B).", "P(B) = {=b/10:k}."],
          ["Bei unabhängigen Ereignissen gilt P(A ∩ B) = P(A) · P(B).", "{=a*b/100:k} = {=a/10:k} · P(B).", "P(B) = {=b/10:k}."])),
      K({ a: { min: 3, max: 9 }, b: { min: 3, max: 9 }, c: { min: 3, max: 9 }, x: "a * b * c / 1000", d1: "(a + b + c) / 30", d2: "a * b / 100", d3: "(10 - a) * (10 - b) * (10 - c) / 1000", d4: "a * b * c / 100" }, [],
        T("Bir yolda birbirinden bağımsız çalışan üç trafik ışığı vardır. Bir sürücünün bu ışıklara yeşilde varma olasılıkları sırasıyla {=a/10:k}, {=b/10:k} ve {=c/10:k} (şekil). Sürücünün üç ışığa da yeşilde varma olasılığı kaçtır?",
          "A road has three traffic lights that work independently. A driver reaches them on green with probabilities {=a/10:k}, {=b/10:k} and {=c/10:k} (figure). What is the probability of reaching all three on green?",
          "Eine Straße hat drei unabhängig schaltende Ampeln. Man erreicht sie mit den Wahrscheinlichkeiten {=a/10:k}, {=b/10:k} und {=c/10:k} bei Grün (Abbildung). Wie wahrscheinlich sind alle drei grün?"),
        S(["Işıklar bağımsız olduğundan olasılıklar çarpılır.", "{=a/10:k} · {=b/10:k} · {=c/10:k}.", "= {=a*b*c/1000:k}."],
          ["The lights are independent, so the probabilities multiply.", "{=a/10:k} · {=b/10:k} · {=c/10:k}.", "= {=a*b*c/1000:k}."],
          ["Die Ampeln sind unabhängig, also wird multipliziert.", "{=a/10:k} · {=b/10:k} · {=c/10:k}.", "= {=a*b*c/1000:k}."])),
      K({ m: { min: 2, max: 8 }, x: "m * m / 100", d1: "m / 10", d2: "2 * m / 10", d3: "m * (m - 1) / 90", d4: "(10 - m) * (10 - m) / 100" }, [],
        T("İki haneli bir kilit şifresinde her hane 0–9 rakamlarından birbirinden bağımsız ve rastgele seçiliyor (şekil). İki hanenin de {m} sayısından küçük bir rakam olma olasılığı kaçtır?",
          "In a two-digit lock code each digit is chosen at random from 0–9, independently of the other (figure). What is the probability that both digits are less than {m}?",
          "Bei einem zweistelligen Schlosscode wird jede Ziffer unabhängig und zufällig aus 0–9 gewählt (Abbildung). Wie wahrscheinlich sind beide Ziffern kleiner als {m}?"),
        S(["{m} sayısından küçük rakamlar 0, 1, …, {=m-1}: {m} tane.", "Bir hane için olasılık {=m/10:k}.", "İki bağımsız hane: {=m/10:k} · {=m/10:k} = {=m*m/100:k}."],
          ["The digits less than {m} are 0, 1, …, {=m-1}: {m} of them.", "For one digit the probability is {=m/10:k}.", "Two independent digits: {=m/10:k} · {=m/10:k} = {=m*m/100:k}."],
          ["Die Ziffern kleiner als {m} sind 0, 1, …, {=m-1}: {m} Stück.", "Für eine Ziffer ist die Wahrscheinlichkeit {=m/10:k}.", "Zwei unabhängige Ziffern: {=m/10:k} · {=m/10:k} = {=m*m/100:k}."])),
    ],
  });

  // ---------- 3) Sayma stratejileri ----------
  add({
    id: "mat-10-sayma-kolay", topic: "mat-olasilik", level: 1,
    ...K({ g: { min: 2, max: 6 }, p: { min: 2, max: 5 }, a: { min: 2, max: 4 }, x: "g * p * a", d1: "g + p + a", d2: "g * p", d3: "g * p + a", d4: "x + g" }, [],
      T("Bir öğrencinin dolabında {g} gömlek, {p} pantolon ve {a} çift ayakkabı vardır (şekil). Bir gömlek, bir pantolon ve bir çift ayakkabıdan oluşan kaç farklı kıyafet seçebilir?",
        "A student's wardrobe has {g} shirts, {p} pairs of trousers and {a} pairs of shoes (figure). How many different outfits of one shirt, one pair of trousers and one pair of shoes are possible?",
        "Im Schrank einer lernenden Person sind {g} Hemden, {p} Hosen und {a} Paar Schuhe (Abbildung). Wie viele verschiedene Outfits aus einem Hemd, einer Hose und einem Paar Schuhe gibt es?"),
      S(["Her gömlek her pantolonla eşleşir: {g} · {p} = {=g*p} ikili.", "Her ikili her ayakkabıyla eşleşir.", "{=g*p} · {a} = {x}."],
        ["Each shirt goes with each pair of trousers: {g} · {p} = {=g*p} pairs.", "Each pair goes with each pair of shoes.", "{=g*p} · {a} = {x}."],
        ["Jedes Hemd passt zu jeder Hose: {g} · {p} = {=g*p} Paare.", "Jedes Paar passt zu jedem Paar Schuhe.", "{=g*p} · {a} = {x}."])),
    // Kurgular: kıyafet seçimi (çarpma ilkesi), rakamları farklı üç basamaklı sayılar, başkan ve yardımcı, iki aşamalı ya da doğrudan yollar, merdiveni bir ya da iki basamakla çıkma
    scenarios: [
      {},
      K({ n: { min: 4, max: 7 }, x: "n * (n - 1) * (n - 2)", d1: "n * n * n", d2: "n * (n - 1)", d3: "3 * n", d4: "n * (n - 1) * (n - 2) / 6" }, [],
        T("Şekildeki kartlarda 1'den {n} sayısına kadar rakamlar yazılıdır. Bu kartlardan üçü seçilip yan yana dizilerek rakamları farklı üç basamaklı sayılar oluşturuluyor. Kaç farklı sayı oluşturulabilir?",
          "The cards in the figure show the digits 1 to {n}. Three cards are placed side by side to form three-digit numbers with different digits. How many different numbers can be formed?",
          "Die Karten der Abbildung zeigen die Ziffern 1 bis {n}. Drei Karten werden nebeneinander gelegt, sodass dreistellige Zahlen mit verschiedenen Ziffern entstehen. Wie viele verschiedene Zahlen gibt es?"),
        S(["Yüzler basamağı için {n} seçenek vardır.", "Onlar basamağı için {=n-1}, birler basamağı için {=n-2} seçenek kalır.", "{n} · {=n-1} · {=n-2} = {x}."],
          ["There are {n} choices for the hundreds digit.", "Then {=n-1} for the tens and {=n-2} for the units.", "{n} · {=n-1} · {=n-2} = {x}."],
          ["Für die Hunderterstelle gibt es {n} Möglichkeiten.", "Dann {=n-1} für die Zehner und {=n-2} für die Einer.", "{n} · {=n-1} · {=n-2} = {x}."])),
      K({ n: { min: 4, max: 9 }, x: "n * (n - 1)", d1: "n * (n - 1) / 2", d2: "2 * n", d3: "n * n", d4: "(n - 1) * (n - 2)" }, [],
        T("Bir kulübün başkanlık seçiminde şekildeki {n} aday vardır. Adaylardan biri başkan, bir başkası başkan yardımcısı seçilecektir. Bu seçim kaç farklı biçimde sonuçlanabilir?",
          "A club election has the {n} candidates of the figure. One becomes president and another vice-president. In how many different ways can the election end?",
          "Bei einer Vereinswahl gibt es die {n} Kandidaten der Abbildung. Eine Person wird Vorsitz, eine andere Stellvertretung. Auf wie viele Arten kann die Wahl ausgehen?"),
        S(["Başkan {n} adaydan biri olabilir.", "Başkan seçilince yardımcı için {=n-1} aday kalır.", "{n} · {=n-1} = {x}."],
          ["The president can be any of the {n} candidates.", "Then {=n-1} candidates remain for vice-president.", "{n} · {=n-1} = {x}."],
          ["Den Vorsitz kann jede der {n} Personen bekommen.", "Danach bleiben {=n-1} für die Stellvertretung.", "{n} · {=n-1} = {x}."])),
      K({ a: { min: 2, max: 4 }, b: { min: 2, max: 4 }, c: { min: 1, max: 3 }, x: "a * b + c", d1: "a + b + c", d2: "a * b * c", d3: "a * b", d4: "(a + c) * b" }, [],
        T("A kentinden B kentine {a}, B kentinden C kentine {b} farklı yol vardır; ayrıca A kentinden C kentine B'ye uğramadan giden {c} yol daha vardır (şekil). A kentinden C kentine kaç farklı yoldan gidilebilir?",
          "There are {a} roads from town A to town B and {b} from B to C; in addition, {c} roads lead from A to C without passing B (figure). In how many different ways can one travel from A to C?",
          "Von Stadt A nach B führen {a} Wege, von B nach C {b}; außerdem führen {c} Wege von A nach C ohne B (Abbildung). Auf wie vielen verschiedenen Wegen kommt man von A nach C?"),
        S(["B üzerinden: her A–B yolu her B–C yoluyla birleşir, {a} · {b} = {=a*b} yol.", "Doğrudan giden yollar {c} tanedir.", "Bu iki durum ayrık olduğundan toplanır: {=a*b} + {c} = {x}."],
          ["Through B: each A–B road combines with each B–C road, {a} · {b} = {=a*b} routes.", "There are {c} direct roads.", "The two cases do not overlap, so add: {=a*b} + {c} = {x}."],
          ["Über B: jeder Weg A–B mit jedem Weg B–C, {a} · {b} = {=a*b} Routen.", "Direkt gibt es {c} Wege.", "Beide Fälle überschneiden sich nicht, also addieren: {=a*b} + {c} = {x}."])),
      K({ n: { min: 4, max: 10 }, x: "pick(n - 3, 5, 8, 13, 21, 34, 55, 89)", d1: "x + 1", d2: "2 * n", d3: "x - 1", d4: "n * (n - 1) / 2" }, ["d4 != x", "d2 != x"],
        T("{n} basamaklı bir merdiven her adımda 1 ya da 2 basamak çıkılarak tırmanılıyor (şekil). Merdivenin en üstüne kaç farklı biçimde çıkılabilir?",
          "A staircase with {n} steps is climbed taking 1 or 2 steps at a time (figure). In how many different ways can the top be reached?",
          "Eine Treppe mit {n} Stufen wird mit Schritten von 1 oder 2 Stufen erklommen (Abbildung). Auf wie viele Arten erreicht man die oberste Stufe?"),
        S(["1. basamağa 1, 2. basamağa 2 yoldan çıkılır.", "Her basamağa ya bir alttaki ya da iki alttaki basamaktan gelinir; yol sayıları toplanır: 1, 2, 3, 5, 8, ….", "{n}. basamak için {x} yol vardır."],
          ["Step 1 can be reached in 1 way, step 2 in 2 ways.", "Each step is reached from the one or two steps below, so the counts add: 1, 2, 3, 5, 8, ….", "Step {n} has {x} ways."],
          ["Stufe 1 erreicht man auf 1 Art, Stufe 2 auf 2 Arten.", "Jede Stufe erreicht man von einer oder zwei Stufen darunter; die Zahlen addieren sich: 1, 2, 3, 5, 8, ….", "Stufe {n} hat {x} Wege."])),
    ],
  });
})();
