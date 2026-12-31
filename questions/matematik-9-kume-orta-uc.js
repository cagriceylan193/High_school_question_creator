// MATEMATİK · 9. sınıf (Maarif MAT.9.1 sayılar: küme gösterimi, birleşim, kesişim, fark ve tümleme; sayı kümelerinin
// özellikleri ve kapalılık), orta düzey: üç kümeli Venn şemaları; bir işleme göre kapalılıkta sıralı ikili sayma;
// üç bölünebilme özelliğiyle tanımlanan kümelerde içerme-dışarma (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-kume-orta-uc.js Venn bölgelerini tek tek toplar, sıralı ikilileri
// ve sayıları baştan sona dolaşıp sayar.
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
  // üç kümeli Venn: R = { a, b, c, ab, ac, bc, abc, d } (d: dışarıda); değer "" ise yazılmaz
  const venn3 = (f, ad, R, not) => {
    const s = f.svg(310, not ? 236 : 220), A = [125, 88], B = [185, 88], C = [155, 140], r = 56;
    s.add(f.rect(16, 10, 278, 200, "thin"), f.circle(...A, r, "liq"), f.circle(...B, r, "liq2"), f.circle(...C, r, "liq3"), f.circle(...A, r, "thin"), f.circle(...B, r, "thin"), f.circle(...C, r, "thin"));
    const P = { a: [100, 72], b: [210, 72], c: [155, 172], ab: [155, 66], ac: [118, 128], bc: [192, 128], abc: [155, 106], d: [272, 198] };
    Object.keys(P).forEach((k) => { if (R[k] !== undefined && R[k] !== "") s.add(f.text(P[k][0], P[k][1] + 4, String(R[k]), { size: 12, cls: "b", halo: true })); });
    s.add(f.text(80, 30, ad[0], { size: 12, cls: "b", halo: true }), f.text(230, 30, ad[1], { size: 12, cls: "b", halo: true }), f.text(88, 182, ad[2], { size: 12, cls: "b", halo: true }));
    if (not) s.add(f.text(155, 228, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-uc-kume-orta": [
      (v, f) => venn3(f, ["A", "B", "C"], { a: v.a, b: v.b, c: v.c, ab: v.ab, ac: "?", bc: v.bc, abc: v.abc }, "s(A) = " + v.SA),
      (v, f) => venn3(f, ["A", "B", "C"], { a: v.a, b: v.b, c: "?", ab: v.ab, ac: v.ac, bc: v.bc, abc: v.abc }, "s(A ∪ B ∪ C) = " + v.U),
      (v, f) => venn3(f, [L(f, "kitap", "books", "Bücher"), L(f, "müzik", "music", "Musik"), L(f, "spor", "sport", "Sport")], { a: v.a, b: v.b, c: v.c, ab: v.ab, ac: v.ac, bc: v.bc, abc: v.abc }),
      (v, f) => kutu(f, ["s(Y) = " + v.SA + ",  s(B) = " + v.SB + ",  s(F) = " + v.SC, "s(Y ∩ B) = " + v.SAB + ",  s(Y ∩ F) = " + v.SAC + ",  s(B ∩ F) = " + v.SBC, "s(Y ∩ B ∩ F) = " + v.abc]),
      (v, f) => venn3(f, ["A", "B", "C"], { ab: "?", abc: v.abc }, "s(A ∩ B) = " + (v.ab + v.abc)),
    ],
    "mat-9-kapalilik-orta": [
      (v, f) => kutu(f, ["A: 1, 2, …, " + v.n, L(f, "a + b ∈ A olan (a, b) ikilileri", "pairs (a, b) with a + b ∈ A", "Paare (a, b) mit a + b ∈ A")]),
      (v, f) => { const s = f.svg(310, 200), cx = 155, cy = 90, R = 64; s.add(f.circle(cx, cy, R, "thin")); for (let i = 0; i < v.m; i++) { const a = (2 * Math.PI * i) / v.m - Math.PI / 2; s.add(f.dot(cx + R * Math.cos(a), cy + R * Math.sin(a), 3), f.text(cx + (R + 14) * Math.cos(a), cy + (R + 14) * Math.sin(a) + 4, String(i), { size: 11 })); } s.add(f.text(155, 192, L(f, "a ⊕ b: a + b toplamının " + v.m + " ile bölümünden kalan", "a ⊕ b: remainder of a + b on division by " + v.m, "a ⊕ b: Rest von a + b bei Division durch " + v.m), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, ["A: 1, 2, 4, 8, …, " + Math.pow(2, v.n), L(f, "a · b ∈ A olan (a, b) ikilileri", "pairs (a, b) with a · b ∈ A", "Paare (a, b) mit a · b ∈ A")]),
      (v, f) => kutu(f, ["A: 0, 1, 2, …, " + v.n, L(f, "a − b ∈ A olan (a, b) ikilileri", "pairs (a, b) with a − b ∈ A", "Paare (a, b) mit a − b ∈ A")]),
      (v, f) => { const s = f.svg(310, 200), n = v.n, c = Math.min(14, 168 / n); for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) s.add(f.rect(70 + (b - 1) * c, 14 + (a - 1) * c, c, c, "liq"), f.rect(70 + (b - 1) * c, 14 + (a - 1) * c, c, c, "thin")); s.add(f.text(155, 194, L(f, n + " × " + n + " çarpım tablosu", n + " × " + n + " multiplication table", n + " × " + n + " Einmaleins-Tafel"), { size: 11, cls: "mut" })); return s; },
    ],
    "mat-9-uc-bolunme-orta": [
      (v, f) => kutu(f, ["E: 1, 2, …, " + v.N, L(f, "A: 2 ile, B: 3 ile, C: 5 ile bölünenler", "A, B, C: multiples of 2, 3, 5", "A, B, C: Vielfache von 2, 3, 5"), "s(A ∪ B ∪ C)"]),
      (v, f) => kutu(f, ["E: 1, 2, …, " + v.N, L(f, "2, 3, 5 ile bölünmeyenler", "not divisible by 2, 3, 5", "nicht durch 2, 3, 5 teilbar")]),
      (v, f) => venn3(f, ["2", "3", "5"], { ab: "?" }, L(f, "1'den " + v.N + " sayısına kadar", "from 1 to " + v.N, "von 1 bis " + v.N)),
      (v, f) => venn3(f, ["2", "3", "5"], { a: "?", b: "?", c: "?" }, L(f, "yalnız bir bölgedekiler, 1'den " + v.N + " sayısına", "exactly one region, 1 to " + v.N, "genau ein Bereich, 1 bis " + v.N)),
      (v, f) => kutu(f, [L(f, v.N + " kapı: 1, 2, …, " + v.N, v.N + " doors: 1, 2, …, " + v.N, v.N + " Türen: 1, 2, …, " + v.N), L(f, "2'ye bölünen: kırmızı etiket", "divisible by 2: red label", "durch 2 teilbar: rotes Etikett"), L(f, "3'e bölünen: mavi, 5'e bölünen: yeşil", "by 3: blue, by 5: green", "durch 3: blau, durch 5: grün")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  const R7 = { a: { min: 2, max: 12 }, b: { min: 2, max: 12 }, c: { min: 2, max: 12 }, ab: { min: 1, max: 8 }, ac: { min: 1, max: 8 }, bc: { min: 1, max: 8 }, abc: { min: 1, max: 6 } };
  // ---------- 1) Üç kümeli Venn şeması ----------
  add({
    id: "mat-9-uc-kume-orta", topic: "mat-kumeler", level: 2,
    ...K({ ...R7, SA: "a + ab + ac + abc", x: "ac", d1: "SA - a - abc", d2: "SA - a", d3: "ac + abc", d4: "ac + 1" }, [],
      T("Şekildeki Venn şemasında A, B ve C kümelerinin bölgelerindeki eleman sayıları verilmiştir; soru işaretli bölge yalnız A ve C kümelerinde olan elemanları gösterir. s(A) = {SA} olduğuna göre bu bölgede kaç eleman vardır?",
        "The Venn diagram in the figure gives the numbers of elements in the regions of A, B and C; the marked region holds the elements in A and C only. If s(A) = {SA}, how many elements are in that region?",
        "Das Venn-Diagramm der Abbildung zeigt die Elementzahlen der Bereiche von A, B und C; der markierte Bereich enthält die Elemente nur in A und C. Wie viele Elemente hat er, wenn s(A) = {SA}?"),
      S(["A kümesi dört bölgeden oluşur: yalnız A, yalnız A ve B, yalnız A ve C, üçünün kesişimi.", "{a} + {ab} + t + {abc} = {SA}; t aranan bölge.", "t = {SA} − {=a+ab+abc} = {x}."],
        ["A is made of four regions: only A, only A and B, only A and C, and all three.", "{a} + {ab} + t + {abc} = {SA}, with t the marked region.", "t = {SA} − {=a+ab+abc} = {x}."],
        ["A besteht aus vier Bereichen: nur A, nur A und B, nur A und C, alle drei.", "{a} + {ab} + t + {abc} = {SA}; t ist der markierte Bereich.", "t = {SA} − {=a+ab+abc} = {x}."])),
    // Kurgular: bir kümenin eleman sayısından eksik bölge, birleşimden eksik bölge, en az iki etkinliğe katılanlar, içerme-dışarmayla üç takıma katılanlar, iki kümenin kesişiminden yalnız ikisinde olanlar
    scenarios: [
      {},
      K({ ...R7, U: "a + b + c + ab + ac + bc + abc", x: "c", d1: "c + abc", d2: "c + bc", d3: "c + ac + bc + abc", d4: "c + 1" }, [],
        T("Şekildeki Venn şemasında s(A ∪ B ∪ C) = {U} olarak veriliyor. Soru işaretiyle gösterilen ve yalnız C kümesinde bulunan bölgede kaç eleman vardır?",
          "In the Venn diagram of the figure, s(A ∪ B ∪ C) = {U}. How many elements are in the marked region, which lies only in C?",
          "Im Venn-Diagramm der Abbildung ist s(A ∪ B ∪ C) = {U}. Wie viele Elemente hat der markierte Bereich, der nur in C liegt?"),
        S(["Birleşim, yedi bölgenin toplamıdır.", "Bilinen altı bölgenin toplamı {=a+b+ab+ac+bc+abc}.", "Yalnız C: {U} − {=a+b+ab+ac+bc+abc} = {x}."],
          ["The union is the sum of the seven regions.", "The six known regions add up to {=a+b+ab+ac+bc+abc}.", "Only C: {U} − {=a+b+ab+ac+bc+abc} = {x}."],
          ["Die Vereinigung ist die Summe der sieben Bereiche.", "Die sechs bekannten Bereiche ergeben {=a+b+ab+ac+bc+abc}.", "Nur C: {U} − {=a+b+ab+ac+bc+abc} = {x}."])),
      K({ ...R7, x: "ab + ac + bc + abc", d1: "ab + ac + bc", d2: "a + b + c", d3: "abc", d4: "x + abc" }, ["d2 != x"],
        T("Bir okulda öğrencilerin kitap, müzik ve spor kulüplerinden hangilerine katıldığı şekildeki Venn şemasında gösterilmiştir. En az iki kulübe katılan kaç öğrenci vardır?",
          "The Venn diagram in the figure shows which of the book, music and sport clubs the students of a school attend. How many students attend at least two clubs?",
          "Das Venn-Diagramm der Abbildung zeigt, welche der Buch-, Musik- und Sport-AGs die Lernenden einer Schule besuchen. Wie viele besuchen mindestens zwei AGs?"),
        S(["En az iki kulüp: tam iki kulübe katılanlar ile üç kulübe katılanlar.", "Tam ikisi: {ab} + {ac} + {bc} = {=ab+ac+bc}; üçü: {abc}.", "Toplam {x}."],
          ["At least two clubs: exactly two, or all three.", "Exactly two: {ab} + {ac} + {bc} = {=ab+ac+bc}; all three: {abc}.", "The total is {x}."],
          ["Mindestens zwei AGs: genau zwei oder alle drei.", "Genau zwei: {ab} + {ac} + {bc} = {=ab+ac+bc}; alle drei: {abc}.", "Insgesamt {x}."])),
      K({ ...R7, SA: "a + ab + ac + abc", SB: "b + ab + bc + abc", SC: "c + ac + bc + abc", SAB: "ab + abc", SAC: "ac + abc", SBC: "bc + abc", x: "a + b + c + ab + ac + bc + abc", d1: "SA + SB + SC", d2: "SA + SB + SC - SAB - SAC - SBC", d3: "x + abc", d4: "x - 1" }, [],
        T("Bir spor kulübünde üyelerin yüzme (Y), basketbol (B) ve futbol (F) takımlarına katılım sayıları şekilde verilmiştir. En az bir takımda olan kaç üye vardır?",
          "The figure gives how many members of a sports club are in the swimming (Y), basketball (B) and football (F) teams. How many members are in at least one team?",
          "Die Abbildung zeigt, wie viele Mitglieder eines Sportvereins in den Teams Schwimmen (Y), Basketball (B) und Fußball (F) sind. Wie viele sind in mindestens einem Team?"),
        S(["İçerme-dışarma: s(Y ∪ B ∪ F) = s(Y) + s(B) + s(F) − ikili kesişimler + üçlü kesişim.", "{=SA+SB+SC} − {=SAB+SAC+SBC} + {abc}.", "= {x}."],
          ["Inclusion–exclusion: s(Y ∪ B ∪ F) = singles − pairwise intersections + triple intersection.", "{=SA+SB+SC} − {=SAB+SAC+SBC} + {abc}.", "= {x}."],
          ["Ein- und Ausschluss: s(Y ∪ B ∪ F) = Einzelne − paarweise Schnitte + dreifacher Schnitt.", "{=SA+SB+SC} − {=SAB+SAC+SBC} + {abc}.", "= {x}."])),
      K({ ab: { min: 2, max: 15 }, abc: { min: 1, max: 9 }, x: "ab", d1: "ab + abc", d2: "abc", d3: "ab + 2 * abc", d4: "ab - 1" }, ["ab != abc"],
        T("A, B ve C kümeleri için s(A ∩ B) = {=ab+abc} ve s(A ∩ B ∩ C) = {abc} olarak veriliyor (şekil). A ve B kümelerinde olup C kümesinde olmayan kaç eleman vardır?",
          "For sets A, B and C, s(A ∩ B) = {=ab+abc} and s(A ∩ B ∩ C) = {abc} (figure). How many elements are in A and B but not in C?",
          "Für die Mengen A, B, C gilt s(A ∩ B) = {=ab+abc} und s(A ∩ B ∩ C) = {abc} (Abbildung). Wie viele Elemente liegen in A und B, aber nicht in C?"),
        S(["A ∩ B iki bölgeden oluşur: C'de olmayanlar ve üçünün kesişimi.", "s((A ∩ B) − C) = s(A ∩ B) − s(A ∩ B ∩ C).", "{=ab+abc} − {abc} = {x}."],
          ["A ∩ B has two regions: outside C, and the triple intersection.", "s((A ∩ B) − C) = s(A ∩ B) − s(A ∩ B ∩ C).", "{=ab+abc} − {abc} = {x}."],
          ["A ∩ B besteht aus zwei Bereichen: außerhalb C und dem dreifachen Schnitt.", "s((A ∩ B) − C) = s(A ∩ B) − s(A ∩ B ∩ C).", "{=ab+abc} − {abc} = {x}."])),
    ],
  });

  // ---------- 2) Kapalılık ----------
  add({
    id: "mat-9-kapalilik-orta", topic: "mat-kumeler", level: 2,
    ...K({ n: { min: 5, max: 15 }, x: "n * (n - 1) / 2", d1: "n * n", d2: "n * (n + 1) / 2", d3: "(n - 1) * (n - 2) / 2", d4: "n - 1" }, [],
      T("A kümesi 1'den {n} sayısına kadar olan doğal sayılardan oluşuyor (şekil). A kümesi toplama işlemine göre kapalı değildir. a ve b, A kümesinin elemanları olmak üzere a + b toplamı yine A kümesinde olan kaç (a, b) sıralı ikilisi vardır?",
        "A is the set of whole numbers from 1 to {n} (figure); it is not closed under addition. For how many ordered pairs (a, b) of elements of A is a + b also in A?",
        "A ist die Menge der natürlichen Zahlen von 1 bis {n} (Abbildung); sie ist nicht abgeschlossen bezüglich der Addition. Für wie viele geordnete Paare (a, b) aus A liegt a + b wieder in A?"),
      S(["a + b ≤ {n} olmalıdır.", "a = 1 için b, 1 ile {=n-1} arasında: {=n-1} seçenek; a = 2 için {=n-2}; …; a = {=n-1} için 1.", "Toplam {=n-1} + {=n-2} + … + 1 = {x}."],
        ["We need a + b ≤ {n}.", "For a = 1, b runs from 1 to {=n-1}: {=n-1} choices; for a = 2, {=n-2}; …; for a = {=n-1}, 1.", "Total {=n-1} + {=n-2} + … + 1 = {x}."],
        ["Es muss a + b ≤ {n} gelten.", "Für a = 1 läuft b von 1 bis {=n-1}: {=n-1} Möglichkeiten; für a = 2 {=n-2}; …; für a = {=n-1} 1.", "Insgesamt {=n-1} + {=n-2} + … + 1 = {x}."])),
    // Kurgular: toplamı kümede kalan ikililer, kalanlı toplamada art arda işlem, ikinin kuvvetlerinde çarpma, sıfırdan başlayan kümede çıkarma, ilk n doğal sayıda çarpma
    scenarios: [
      {},
      K({ m: { min: 5, max: 9 }, p: { min: 1, max: 8 }, q: { min: 1, max: 8 }, r: { min: 1, max: 8 }, x: "(p + q + r) % m", d1: "p + q + r", d2: "(p + q) % m", d3: "(q + r) % m", d4: "m - (p + q + r) % m" }, ["p < m", "q < m", "r < m", "d2 != 0", "d3 != 0"],
        T("0'dan {=m-1} sayısına kadar olan tam sayılar kümesinde a ⊕ b işlemi, a + b toplamının {m} ile bölümünden kalan olarak tanımlanıyor; bu küme ⊕ işlemine göre kapalıdır (şekil). ({p} ⊕ {q}) ⊕ {r} kaçtır?",
          "On the set of integers from 0 to {=m-1}, a ⊕ b is the remainder of a + b on division by {m}; the set is closed under ⊕ (figure). What is ({p} ⊕ {q}) ⊕ {r}?",
          "Auf der Menge der ganzen Zahlen von 0 bis {=m-1} ist a ⊕ b der Rest von a + b bei Division durch {m}; die Menge ist bezüglich ⊕ abgeschlossen (Abbildung). Wie groß ist ({p} ⊕ {q}) ⊕ {r}?"),
        S(["{p} ⊕ {q}: {=p+q} sayısının {m} ile bölümünden kalan {=(p+q)%m}.", "{=(p+q)%m} ⊕ {r}: {=(p+q)%m+r} sayısının {m} ile bölümünden kalan.", "Sonuç {x}."],
          ["{p} ⊕ {q}: the remainder of {=p+q} on division by {m} is {=(p+q)%m}.", "{=(p+q)%m} ⊕ {r}: the remainder of {=(p+q)%m+r} on division by {m}.", "The result is {x}."],
          ["{p} ⊕ {q}: Rest von {=p+q} bei Division durch {m} ist {=(p+q)%m}.", "{=(p+q)%m} ⊕ {r}: Rest von {=(p+q)%m+r} bei Division durch {m}.", "Ergebnis {x}."])),
      K({ n: { min: 3, max: 8 }, x: "(n + 1) * (n + 2) / 2", d1: "(n + 1) * (n + 1)", d2: "n * (n + 1) / 2", d3: "n + 1", d4: "2 ^ n" }, ["d4 != x", "d4 != d1"],
        T("A kümesi 1, 2, 4, 8, … biçiminde ikinin kuvvetlerinden oluşuyor ve en büyük elemanı {=2^n} sayısıdır (şekil). a ve b, A kümesinin elemanları olmak üzere a · b çarpımı yine A kümesinde olan kaç (a, b) sıralı ikilisi vardır?",
          "A consists of the powers of two 1, 2, 4, 8, … with largest element {=2^n} (figure). For how many ordered pairs (a, b) of elements of A is a · b also in A?",
          "A besteht aus den Zweierpotenzen 1, 2, 4, 8, … mit größtem Element {=2^n} (Abbildung). Für wie viele geordnete Paare (a, b) aus A liegt a · b wieder in A?"),
        S(["a = 2^i, b = 2^j yazılırsa a · b = 2^(i + j); i ve j sayıları 0 ile {n} arasında.", "Çarpım A'da kalır ancak i + j ≤ {n} ise.", "i = 0 için {=n+1}, i = 1 için {n}, …, i = {n} için 1 seçenek: toplam {x}."],
          ["Write a = 2^i, b = 2^j; then a · b = 2^(i + j), with i and j from 0 to {n}.", "The product stays in A exactly when i + j ≤ {n}.", "i = 0 gives {=n+1} choices, i = 1 gives {n}, …, i = {n} gives 1: total {x}."],
          ["Mit a = 2^i, b = 2^j ist a · b = 2^(i + j); i und j liegen zwischen 0 und {n}.", "Das Produkt bleibt genau dann in A, wenn i + j ≤ {n}.", "i = 0: {=n+1} Möglichkeiten, i = 1: {n}, …, i = {n}: 1; insgesamt {x}."])),
      K({ n: { min: 4, max: 14 }, x: "(n + 1) * (n + 2) / 2", d1: "(n + 1) * (n + 1)", d2: "n * (n + 1) / 2", d3: "n * n", d4: "x + n" }, [],
        T("A kümesi 0'dan {n} sayısına kadar olan tam sayılardan oluşuyor (şekil). a ve b, A kümesinin elemanları olmak üzere a − b farkı yine A kümesinde olan kaç (a, b) sıralı ikilisi vardır?",
          "A is the set of integers from 0 to {n} (figure). For how many ordered pairs (a, b) of elements of A is a − b also in A?",
          "A ist die Menge der ganzen Zahlen von 0 bis {n} (Abbildung). Für wie viele geordnete Paare (a, b) aus A liegt a − b wieder in A?"),
        S(["a − b, A kümesinde olması için 0 ile {n} arasında olmalıdır; a ≤ {n} olduğundan yalnız a ≥ b koşulu kalır.", "a = 0 için 1, a = 1 için 2, …, a = {n} için {=n+1} seçenek vardır.", "Toplam 1 + 2 + … + {=n+1} = {x}."],
          ["a − b must lie between 0 and {n}; since a ≤ {n}, only a ≥ b is needed.", "a = 0 gives 1 choice, a = 1 gives 2, …, a = {n} gives {=n+1}.", "Total 1 + 2 + … + {=n+1} = {x}."],
          ["a − b muss zwischen 0 und {n} liegen; wegen a ≤ {n} bleibt nur a ≥ b.", "a = 0: 1 Möglichkeit, a = 1: 2, …, a = {n}: {=n+1}.", "Insgesamt 1 + 2 + … + {=n+1} = {x}."])),
      K({ n: { min: 6, max: 12 }, x: "pick(n - 5, 14, 16, 20, 23, 27, 29, 35)", d1: "n * n", d2: "n * (n - 1) / 2", d3: "x + 1", d4: "2 * n" }, ["d4 != x", "d2 != x"],
        T("Bir öğrenci {n} satır ve {n} sütunluk bir çarpım tablosu hazırlıyor; a. satır ile b. sütunun kesiştiği kutuya a · b yazılıyor. Tablodaki sayıları 1'den {n} sayısına kadar olan doğal sayılar kümesinde kalan kutuları boyuyor (şekil). Kaç kutu boyanır?",
          "A student makes a multiplication table with {n} rows and {n} columns; the box in row a and column b holds a · b. The boxes whose number stays within the whole numbers 1 to {n} are coloured (figure). How many boxes are coloured?",
          "Eine lernende Person legt eine Einmaleins-Tafel mit {n} Zeilen und {n} Spalten an; im Feld von Zeile a und Spalte b steht a · b. Gefärbt werden die Felder, deren Zahl innerhalb von 1 bis {n} bleibt (Abbildung). Wie viele Felder werden gefärbt?"),
        S(["Her a için b sayısı a · b ≤ {n} olacak biçimde seçilir: b en çok {n} / a sayısının tam kısmı kadar olabilir.", "a = 1, 2, 3, … için seçenekler {n}, {=floor(n/2)}, {=floor(n/3)}, … biçiminde azalır.", "Hepsi toplanınca {x}."],
          ["For each a, b must satisfy a · b ≤ {n}: b is at most the whole part of {n} / a.", "For a = 1, 2, 3, … the choices are {n}, {=floor(n/2)}, {=floor(n/3)}, ….", "They add up to {x}."],
          ["Für jedes a muss a · b ≤ {n} gelten: b höchstens der ganze Teil von {n} / a.", "Für a = 1, 2, 3, … sind es {n}, {=floor(n/2)}, {=floor(n/3)}, … Möglichkeiten.", "Zusammen {x}."])),
    ],
  });

  // ---------- 3) Üç bölünebilme kümesi ----------
  add({
    id: "mat-9-uc-bolunme-orta", topic: "mat-kumeler", level: 2,
    ...K({ N: { min: 30, max: 120 }, x: "floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)", d1: "floor(N / 2) + floor(N / 3) + floor(N / 5)", d2: "N - x", d3: "x - floor(N / 30)", d4: "x + floor(N / 30)" }, [],
      T("E evrensel kümesi 1'den {N} sayısına kadar olan doğal sayılardır. A, B ve C sırasıyla 2, 3 ve 5 ile bölünen sayıların kümeleridir (şekil). s(A ∪ B ∪ C) kaçtır?",
        "The universal set E is the whole numbers from 1 to {N}. A, B and C are the multiples of 2, 3 and 5 (figure). What is s(A ∪ B ∪ C)?",
        "Die Grundmenge E sind die natürlichen Zahlen von 1 bis {N}. A, B und C sind die Vielfachen von 2, 3 und 5 (Abbildung). Wie groß ist s(A ∪ B ∪ C)?"),
      S(["s(A) = {=floor(N/2)}, s(B) = {=floor(N/3)}, s(C) = {=floor(N/5)}.", "İkili kesişimler 6, 10, 15 ile bölünenler: {=floor(N/6)}, {=floor(N/10)}, {=floor(N/15)}; üçlü kesişim 30 ile bölünenler: {=floor(N/30)}.", "İçerme-dışarma: {=floor(N/2)+floor(N/3)+floor(N/5)} − {=floor(N/6)+floor(N/10)+floor(N/15)} + {=floor(N/30)} = {x}."],
        ["s(A) = {=floor(N/2)}, s(B) = {=floor(N/3)}, s(C) = {=floor(N/5)}.", "Pairwise intersections are the multiples of 6, 10, 15: {=floor(N/6)}, {=floor(N/10)}, {=floor(N/15)}; the triple one, multiples of 30: {=floor(N/30)}.", "Inclusion–exclusion: {=floor(N/2)+floor(N/3)+floor(N/5)} − {=floor(N/6)+floor(N/10)+floor(N/15)} + {=floor(N/30)} = {x}."],
        ["s(A) = {=floor(N/2)}, s(B) = {=floor(N/3)}, s(C) = {=floor(N/5)}.", "Paarweise Schnitte sind Vielfache von 6, 10, 15: {=floor(N/6)}, {=floor(N/10)}, {=floor(N/15)}; der dreifache Schnitt Vielfache von 30: {=floor(N/30)}.", "Ein- und Ausschluss: {=floor(N/2)+floor(N/3)+floor(N/5)} − {=floor(N/6)+floor(N/10)+floor(N/15)} + {=floor(N/30)} = {x}."])),
    // Kurgular: üç kümenin birleşimi, hiçbirine bölünmeyenler, 2 ve 3 ile bölünüp 5 ile bölünmeyenler, yalnız birine bölünenler, üç etiketi taşıyan kapılar
    scenarios: [
      {},
      K({ N: { min: 30, max: 120 }, x: "N - (floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30))", d1: "floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)", d2: "N - floor(N / 2)", d3: "x + 1", d4: "floor(N / 30)" }, [],
        T("1'den {N} sayısına kadar olan doğal sayılardan 2, 3 ve 5 sayılarının hiçbirine bölünmeyen kaç sayı vardır (şekil)?",
          "How many of the whole numbers from 1 to {N} are divisible by none of 2, 3 and 5 (figure)?",
          "Wie viele der natürlichen Zahlen von 1 bis {N} sind durch keine der Zahlen 2, 3 und 5 teilbar (Abbildung)?"),
        S(["En az birine bölünenler içerme-dışarmayla bulunur: {=floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)}.", "Kalanlar hiçbirine bölünmez.", "{N} − {=floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)} = {x}."],
          ["Those divisible by at least one: by inclusion–exclusion, {=floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)}.", "The rest are divisible by none.", "{N} − {=floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)} = {x}."],
          ["Durch mindestens eine teilbar: mit Ein- und Ausschluss {=floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)}.", "Der Rest ist durch keine teilbar.", "{N} − {=floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)} = {x}."])),
      K({ N: { min: 30, max: 120 }, x: "floor(N / 6) - floor(N / 30)", d1: "floor(N / 6)", d2: "floor(N / 30)", d3: "floor(N / 6) + floor(N / 30)", d4: "x + 1" }, [],
        T("1'den {N} sayısına kadar olan doğal sayılardan 2 ve 3 ile bölünüp 5 ile bölünmeyen kaç sayı vardır? Şekildeki Venn şemasında bu bölge soru işaretiyle gösterilmiştir.",
          "How many of the whole numbers from 1 to {N} are divisible by 2 and 3 but not by 5? The Venn diagram in the figure marks this region.",
          "Wie viele der natürlichen Zahlen von 1 bis {N} sind durch 2 und 3, aber nicht durch 5 teilbar? Das Venn-Diagramm der Abbildung markiert diesen Bereich."),
        S(["2 ve 3 ile bölünenler 6 ile bölünür: {=floor(N/6)} sayı.", "Bunlardan 5 ile de bölünenler 30 ile bölünür: {=floor(N/30)} sayı.", "{=floor(N/6)} − {=floor(N/30)} = {x}."],
          ["Divisible by 2 and 3 means divisible by 6: {=floor(N/6)} numbers.", "Of these, those divisible by 5 too are multiples of 30: {=floor(N/30)}.", "{=floor(N/6)} − {=floor(N/30)} = {x}."],
          ["Durch 2 und 3 teilbar heißt durch 6 teilbar: {=floor(N/6)} Zahlen.", "Davon durch 5 teilbar: Vielfache von 30, {=floor(N/30)}.", "{=floor(N/6)} − {=floor(N/30)} = {x}."])),
      K({ N: { min: 30, max: 120 }, x: "floor(N / 2) + floor(N / 3) + floor(N / 5) - 2 * (floor(N / 6) + floor(N / 10) + floor(N / 15)) + 3 * floor(N / 30)", d1: "floor(N / 2) + floor(N / 3) + floor(N / 5)", d2: "floor(N / 2) + floor(N / 3) + floor(N / 5) - floor(N / 6) - floor(N / 10) - floor(N / 15) + floor(N / 30)", d3: "x + floor(N / 30)", d4: "x - 1" }, ["d2 != x"],
        T("1'den {N} sayısına kadar olan doğal sayılardan 2, 3 ve 5 sayılarından yalnız birine bölünen kaç sayı vardır (şekil)?",
          "How many of the whole numbers from 1 to {N} are divisible by exactly one of 2, 3 and 5 (figure)?",
          "Wie viele der natürlichen Zahlen von 1 bis {N} sind durch genau eine der Zahlen 2, 3 und 5 teilbar (Abbildung)?"),
        S(["Yalnız 2'ye bölünenler: {=floor(N/2)} − {=floor(N/6)} − {=floor(N/10)} + {=floor(N/30)}; diğerleri benzer biçimde bulunur.", "Toplamı s(A) + s(B) + s(C) − 2 · (ikili kesişimler) + 3 · (üçlü kesişim) verir.", "{=floor(N/2)+floor(N/3)+floor(N/5)} − 2 · {=floor(N/6)+floor(N/10)+floor(N/15)} + 3 · {=floor(N/30)} = {x}."],
          ["Only by 2: {=floor(N/2)} − {=floor(N/6)} − {=floor(N/10)} + {=floor(N/30)}; the others are found the same way.", "Their sum is s(A) + s(B) + s(C) − 2 · (pairwise) + 3 · (triple).", "{=floor(N/2)+floor(N/3)+floor(N/5)} − 2 · {=floor(N/6)+floor(N/10)+floor(N/15)} + 3 · {=floor(N/30)} = {x}."],
          ["Nur durch 2: {=floor(N/2)} − {=floor(N/6)} − {=floor(N/10)} + {=floor(N/30)}; die anderen ebenso.", "Die Summe ist s(A) + s(B) + s(C) − 2 · (paarweise) + 3 · (dreifach).", "{=floor(N/2)+floor(N/3)+floor(N/5)} − 2 · {=floor(N/6)+floor(N/10)+floor(N/15)} + 3 · {=floor(N/30)} = {x}."])),
      K({ N: { min: 60, max: 240 }, x: "floor(N / 30)", d1: "floor(N / 10)", d2: "floor(N / 6)", d3: "x + 1", d4: "floor(N / 15)" }, ["d4 != d2", "x > 1"],
        T("Bir okulda 1'den {N} sayısına kadar numaralanmış {N} kapı vardır. Numarası 2 ile bölünen kapılara kırmızı, 3 ile bölünenlere mavi, 5 ile bölünenlere yeşil etiket yapıştırılıyor (şekil). Üç renk etiketi de olan kaç kapı vardır?",
          "A school has {N} doors numbered 1 to {N}. Doors whose number is divisible by 2 get a red label, by 3 a blue one, by 5 a green one (figure). How many doors carry all three labels?",
          "Eine Schule hat {N} Türen mit den Nummern 1 bis {N}. Durch 2 teilbare Nummern bekommen ein rotes, durch 3 ein blaues, durch 5 ein grünes Etikett (Abbildung). Wie viele Türen tragen alle drei?"),
        S(["Üç etiket için numara 2, 3 ve 5 ile bölünmelidir.", "Bu, 2 · 3 · 5 = 30 ile bölünmek demektir.", "1'den {N} sayısına kadar 30'un katları {x} tanedir."],
          ["All three labels need a number divisible by 2, 3 and 5.", "That means divisible by 2 · 3 · 5 = 30.", "From 1 to {N} there are {x} multiples of 30."],
          ["Alle drei Etiketten verlangen Teilbarkeit durch 2, 3 und 5.", "Das heißt Teilbarkeit durch 2 · 3 · 5 = 30.", "Von 1 bis {N} gibt es {x} Vielfache von 30."])),
    ],
  });
})();
