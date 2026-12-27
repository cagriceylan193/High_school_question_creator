// MATEMATİK · 9. sınıf, üslü ve köklü sayılar (şekilli): sıralama, köklü uzunluklarla geometri ve açık uçlu
// büyüme/küçülme soruları (#306). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-us-kok-yargi.js sayıları büyük tam
// sayılarla, uzunlukları koordinatlarla ölçerek ve süreçleri adım adım işleterek bağımsız hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, answer, text, solution, ...(extra || {}) });
  const kismi = (...t) => [{ points: 1, text: L3(...t) }];
  const metin = (text, model, rubrik) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubrik.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const giris = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // üslü yazı: taban + küçük ve yukarıda üs (+ isteğe bağlı birim), x merkezli
  const kuv = (f, x, y, taban, us, son = "", size = 14, o = {}) => {
    const u = String(us).replace("-", "−"), k = 0.56 * size, t = String(taban).length * k * 0.95, e = u.length * k * 0.82 + 2, w = t + e + (son ? son.length * k + 5 : 0), x0 = x - w / 2;
    return f.text(x0 + t, y, String(taban), { ...o, size, a: "end" }) + f.text(x0 + t + 1, y - size * 0.38, u, { ...o, size: Math.round(size * 0.72), a: "start" }) +
      (son ? f.text(x0 + t + e + 5, y, son, { ...o, size, a: "start" }) : "");
  };
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, topic: "mat-sayilar", ...t }));

  // ---------- 1) Üslü ve köklü sayıları sıralama ----------
  const kart = (f, degerler) => {
    const s = f.svg(320, 124);
    ["K", "L", "M"].forEach((ad, i) => {
      const x = 14 + i * 102;
      s.add(f.rect(x, 26, 88, 70, "obj", 8), f.text(x + 44, 14, ad, { cls: "b" }), f.text(x + 44, 62, degerler[i], { size: 18 }));
    });
    return s;
  };
  SEKIL["mat-9-us-kok-siralama"] = [
    (v, f) => kart(f, [f.n(v.p) + "√" + f.n(v.r), f.n(v.q) + "√" + f.n(v.t), f.n(v.m)]),
    (v, f) => {
      const s = f.svg(320, 140);
      [["K", 2, v.a * v.n], ["L", 3, v.b * v.n], ["M", 5, v.c * v.n]].forEach(([ad, t, u], i) => {
        const x = 56 + i * 104;
        s.add(f.circle(x, 68, 44, "obj"), f.circle(x, 68, 37, "liq"), kuv(f, x, 70, t, u, "", 18), f.text(x, 130, L(f, ad + " kabı", "Dish " + ad, "Schale " + ad), { size: 12, cls: "b" }));
      });
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 150);
      [["K", 4, v.x], ["L", 8, v.y], ["M", 16, v.z]].forEach(([ad, t, u], i) => {
        const x = 24 + i * 102;
        s.add(f.poly([[x, 14], [x + 56, 14], [x + 74, 32], [x + 74, 112], [x, 112]], "obj"));
        for (let j = 0; j < 5; j++) s.add(f.rect(x + 7 + j * 9, 20, 5, 16, "liq2"));
        s.add(kuv(f, x + 37, 74, t, u, "", 18), f.text(x + 37, 92, L(f, "bayt", "bytes", "Byte"), { size: 11, cls: "mut" }), f.text(x + 37, 132, ad, { cls: "b" }));
      });
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 150);
      s.add(f.table(20, 20, [70, 210], 30, [
        [L(f, "Hücre", "Cell", "Zelle"), L(f, "Uzunluk", "Length", "Länge")],
        ["K", ""],
        ["L", ""],
        ["M", f.n(v.c) + " µm"],
      ]));
      s.add(kuv(f, 195, 66, f.n(v.a) + " · 10", -v.k, "m"), kuv(f, 195, 96, f.n(v.b) + " · 10", -v.l, "mm"));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 180), a = Math.sqrt(v.a), b = Math.sqrt(v.b), k = Math.min(160 / a, 110 / b), x0 = 70, y0 = 138;
      const A = [x0, y0 - 0], C = [x0 + k * a, y0], B = [x0 + k * a, y0 - k * b];
      s.add(f.poly([A, C, B], "obj"), f.polyline([[C[0] - 10, y0], [C[0] - 10, y0 - 10], [C[0], y0 - 10]], "thin"));
      s.add(et(f, (A[0] + C[0]) / 2, y0 + 13, "√" + f.n(v.a) + " m"), et(f, C[0] + 9, (B[1] + C[1]) / 2, "√" + f.n(v.b) + " m", { a: "start" }));
      s.add(f.text(A[0] - 9, A[1], "P", { cls: "b" }), f.text(B[0] + 9, B[1] - 4, "R", { cls: "b" }), f.text(C[0] + 9, y0 + 12, "S", { cls: "b" }));
      s.add(f.text(160, 170, L(f, "M yolu: ", "Path M: ", "Weg M: ") + f.n(v.n) + " m", { size: 12, cls: "b" }));
      return s;
    },
  ];
  const sor = (tr, en, de) => T(tr + " K, L ve M sayıları arasındaki ilişki nedir?", en + " How do K, L and M compare?", de + " Wie verhalten sich K, L und M zueinander?");
  add({
    id: "mat-9-us-kok-siralama", level: 2,
    vars: { p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, r: { values: [2, 3, 5, 6, 7] }, t: { values: [2, 3, 5, 6, 7] }, m: { min: 5, max: 16 } },
    where: ["p != q", "r != t", "abs(p * sqrt(r) - q * sqrt(t)) < 2.5", "abs(p * sqrt(r) - m) < 2.5"],
    items: { K: "p * sqrt(r)", L: "q * sqrt(t)", M: "m" },
    lures: [{ K: "p", L: "q", M: "m" }],
    text: sor("Üç karta, şekildeki gibi K, L ve M sayıları yazılmıştır.", "The numbers K, L and M are written on three cards as shown.", "Auf drei Karten stehen wie abgebildet die Zahlen K, L und M."),
    steps: {
      tr: ["Sayıların hepsi pozitif olduğundan kareleri karşılaştırılır.", "K² = {=p*p*r}, L² = {=q*q*t}, M² = {=m*m}.", "Kareler büyükten küçüğe dizilince sayılar da aynı sırayla dizilir."],
      en: ["All numbers are positive, so compare their squares.", "K² = {=p*p*r}, L² = {=q*q*t}, M² = {=m*m}.", "The numbers are ordered in the same way as their squares."],
      de: ["Alle Zahlen sind positiv, also vergleicht man die Quadrate.", "K² = {=p*p*r}, L² = {=q*q*t}, M² = {=m*m}.", "Die Zahlen sind wie ihre Quadrate geordnet."],
    },
    // Kurgular: köklü kartlar, ortak üslü bakteri sayıları, tabanı 2 olan bellek boyutları, hücre uzunlukları (bilimsel gösterim), köklü yol uzunlukları
    scenarios: [
      {},
      { vars: { a: { values: [3, 4, 5] }, b: { values: [2, 3] }, c: { values: [1, 2] }, n: { values: [2, 3, 4, 5] } }, where: [],
        items: { K: "2^(a * n)", L: "3^(b * n)", M: "5^(c * n)" },
        lures: [{ K: "a", L: "b", M: "c" }, { K: "2", L: "3", M: "5" }],
        text: sor("Üç kültür kabındaki bakteri sayıları K, L ve M şekilde verilmiştir.", "The figure gives the numbers of bacteria K, L and M in three dishes.", "Die Abbildung gibt die Bakterienzahlen K, L und M in drei Schalen an."),
        steps: {
          tr: ["Üsler {n} sayısının katıdır; hepsi {n}. kuvvet biçiminde yazılır.", "K = ({=2^a})<sup>{n}</sup>, L = ({=3^b})<sup>{n}</sup>, M = ({=5^c})<sup>{n}</sup>.", "Üsler eşit olunca büyük tabanlı sayı daha büyüktür."],
          en: ["The exponents are multiples of {n}; write each as a {n}th power.", "K = ({=2^a})<sup>{n}</sup>, L = ({=3^b})<sup>{n}</sup>, M = ({=5^c})<sup>{n}</sup>.", "With equal exponents the larger base gives the larger number."],
          de: ["Die Exponenten sind Vielfache von {n}; alle als {n}. Potenz schreiben.", "K = ({=2^a})<sup>{n}</sup>, L = ({=3^b})<sup>{n}</sup>, M = ({=5^c})<sup>{n}</sup>.", "Bei gleichen Exponenten ist die Zahl mit der größeren Basis größer."],
        } },
      { vars: { x: { min: 3, max: 12 }, y: { min: 2, max: 8 }, z: { min: 2, max: 6 } }, where: ["max(2 * x, 3 * y, 4 * z) - min(2 * x, 3 * y, 4 * z) <= 4", "!(2 * x == 3 * y and 3 * y == 4 * z)"],
        items: { K: "4^x", L: "8^y", M: "16^z" },
        lures: [{ K: "x", L: "y", M: "z" }, { K: "4", L: "8", M: "16" }],
        text: sor("K, L ve M bellek kartlarının boyutları bayt cinsinden şekilde verilmiştir.", "The figure gives the sizes of memory cards K, L and M in bytes.", "Die Abbildung gibt die Größen der Speicherkarten K, L und M in Byte an."),
        steps: {
          tr: ["4, 8 ve 16 sayıları 2'nin kuvvetidir; tabanlar 2 yapılır.", "K = 2<sup>{=2*x}</sup>, L = 2<sup>{=3*y}</sup>, M = 2<sup>{=4*z}</sup>.", "Tabanlar eşit olunca üssü büyük olan sayı büyüktür."],
          en: ["4, 8 and 16 are powers of 2; rewrite with base 2.", "K = 2<sup>{=2*x}</sup>, L = 2<sup>{=3*y}</sup>, M = 2<sup>{=4*z}</sup>.", "With equal bases the larger exponent gives the larger number."],
          de: ["4, 8 und 16 sind Zweierpotenzen; zur Basis 2 umschreiben.", "K = 2<sup>{=2*x}</sup>, L = 2<sup>{=3*y}</sup>, M = 2<sup>{=4*z}</sup>.", "Bei gleichen Basen ist die Zahl mit dem größeren Exponenten größer."],
        } },
      { vars: { a: { values: [1.5, 2, 2.5, 4, 6, 8] }, k: { values: [5, 6] }, b: { values: [1.5, 2, 2.5, 4, 6, 8] }, l: { values: [2, 3] }, c: { values: [2, 4, 8, 15, 20, 25, 40, 60] } },
        where: ["a * 10^(6 - k) <= 100", "b * 10^(3 - l) <= 100", "max(a * 10^(6 - k), b * 10^(3 - l), c) <= 10 * min(a * 10^(6 - k), b * 10^(3 - l), c)"],
        items: { K: "a * 10^(6 - k)", L: "b * 10^(3 - l)", M: "c" },
        lures: [{ K: "a", L: "b", M: "c" }],
        text: sor("K, L ve M hücrelerinin uzunlukları tabloda farklı birimlerle verilmiştir (1 µm = 10<sup>−6</sup> m, 1 mm = 10<sup>−3</sup> m).", "The table gives the lengths of cells K, L and M in different units (1 µm = 10<sup>−6</sup> m, 1 mm = 10<sup>−3</sup> m).", "Die Tabelle gibt die Längen der Zellen K, L und M in verschiedenen Einheiten an (1 µm = 10<sup>−6</sup> m, 1 mm = 10<sup>−3</sup> m)."),
        steps: {
          tr: ["Uzunlukların hepsi aynı birime, µm'ye çevrilir.", "K = {=a*10^(6-k)} µm, L = {=b*10^(3-l)} µm, M = {c} µm.", "Sayılar büyükten küçüğe dizilir."],
          en: ["Convert all lengths to one unit, µm.", "K = {=a*10^(6-k)} µm, L = {=b*10^(3-l)} µm, M = {c} µm.", "Then order the numbers from largest to smallest."],
          de: ["Alle Längen in dieselbe Einheit, µm, umrechnen.", "K = {=a*10^(6-k)} µm, L = {=b*10^(3-l)} µm, M = {c} µm.", "Dann die Zahlen der Größe nach ordnen."],
        } },
      { vars: { a: { min: 2, max: 30 }, b: { min: 2, max: 30 }, n: { min: 4, max: 11 } }, where: ["a != b", "abs(sqrt(a) + sqrt(b) - n) < 1.5", "abs(sqrt(a + b) - n) > 0.05"],
        items: { K: "sqrt(a) + sqrt(b)", L: "sqrt(a + b)", M: "n" },
        lures: [{ K: "sqrt(a + b)", L: "sqrt(a + b)", M: "n" }],
        text: sor("Şekildeki dik üçgen biçimli parkta P noktasından R noktasına gidilecektir. K, S noktasından geçen yolun; L, doğrudan [PR] yolunun; M ise şekilde uzunluğu yazılı başka bir yolun metre cinsinden uzunluğudur.",
          "In the right-triangle park shown, one walks from P to R. K is the length in metres of the path through S, L that of the straight path [PR], and M that of another path whose length is written in the figure.",
          "Im abgebildeten Park in Form eines rechtwinkligen Dreiecks geht man von P nach R. K ist die Länge des Weges über S in Metern, L die des direkten Weges [PR] und M die eines anderen Weges, dessen Länge in der Abbildung steht."),
        steps: {
          tr: ["K = √{a} + √{b}; Pisagor bağıntısından L = √({a} + {b}) = √{=a+b}.", "K² = {a} + {b} + 2√{=a*b} olduğundan K, L'den büyüktür.", "K² ile M² = {=n*n} karşılaştırılarak sıralama tamamlanır (K ≈ {=round(sqrt(a)+sqrt(b),2)}, L ≈ {=round(sqrt(a+b),2)})."],
          en: ["K = √{a} + √{b}; by Pythagoras L = √({a} + {b}) = √{=a+b}.", "K² = {a} + {b} + 2√{=a*b}, so K is greater than L.", "Comparing K² with M² = {=n*n} completes the order (K ≈ {=round(sqrt(a)+sqrt(b),2)}, L ≈ {=round(sqrt(a+b),2)})."],
          de: ["K = √{a} + √{b}; nach Pythagoras L = √({a} + {b}) = √{=a+b}.", "K² = {a} + {b} + 2√{=a*b}, also ist K größer als L.", "Der Vergleich von K² mit M² = {=n*n} ergibt die Reihenfolge (K ≈ {=round(sqrt(a)+sqrt(b),2)}, L ≈ {=round(sqrt(a+b),2)})."],
        } },
    ],
  });

  // ---------- 2) Köklü uzunluklarla geometri (iki adım) ----------
  SEKIL["mat-9-koklu-geometri"] = [
    (v, f) => {
      const s = f.svg(320, 200), x0 = 66, y0 = 20, w = 160, h = 120;
      s.add(f.rect(x0, y0, w, h, "obj"), f.line(x0, y0 + h, x0 + w, y0, "acc"));
      s.add(et(f, x0 + w / 2, y0 + h + 14, "√" + f.n(16 * v.k * v.k * v.m) + " cm"), et(f, x0 - 8, y0 + h / 2, "√" + f.n(9 * v.k * v.k * v.m) + " cm", { a: "end" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 210), a = 150, x = 85, y = 18, h = a / 2;
      s.add(f.rect(x, y, a, a, "obj"), f.poly([[x + h, y], [x + a, y + h], [x + h, y + a], [x, y + h]], "liq"), f.poly([[x + h, y], [x + a, y + h], [x + h, y + a], [x, y + h]], "ln"));
      [[x + h, y], [x + a, y + h], [x + h, y + a], [x, y + h]].forEach((p) => s.add(f.dot(p[0], p[1], 3)));
      s.add(et(f, 160, y + a + 18, L(f, "Dış karenin alanı: ", "Outer square area: ", "Fläche außen: ") + f.n(v.s * v.s) + " cm²"));
      return s;
    },
    (v, f) => {
      const b = v.b * Math.sqrt(v.m), h = v.h * Math.sqrt(v.m), s = f.svg(320, 200), k = Math.min(200 / b, 120 / h), x0 = 160 - (k * b) / 2, yb = 148;
      const T0 = [x0 + 0.35 * k * b, yb - k * h];
      s.add(f.poly([[x0, yb], [x0 + k * b, yb], T0], "obj"), f.dashed(T0[0], T0[1], T0[0], yb), f.polyline([[T0[0] + 9, yb], [T0[0] + 9, yb - 9], [T0[0], yb - 9]], "thin"));
      s.add(et(f, x0 + (k * b) / 2, yb + 15, "√" + f.n(v.b * v.b * v.m) + " cm"), et(f, T0[0] + 7, (T0[1] + yb) / 2, "h", { a: "start" }));
      s.add(f.text(160, 186, L(f, "Alan: ", "Area: ", "Fläche: ") + f.n(v.A) + " cm²", { size: 12 }));
      return s;
    },
    (v, f) => f.katiSekli({ tur: "kup", kosegen: true, etK: f.n(3 * v.e) + " cm" }),
    (v, f) => {
      const s = f.svg(320, 200), a = 160, h = (a * Math.sqrt(3)) / 2, x = 80, yb = 168;
      s.add(f.poly([[x, yb], [x + a, yb], [x + a / 2, yb - h]], "obj"), f.dashed(x + a / 2, yb - h, x + a / 2, yb));
      s.add(f.polyline([[x + a / 2 + 9, yb], [x + a / 2 + 9, yb - 9], [x + a / 2, yb - 9]], "thin"));
      s.add(et(f, x + a / 2 + 8, yb - h / 2 + 8, "√" + f.n(3 * v.a * v.a) + " cm", { a: "start" }));
      [[x + a / 4, yb], [x + (3 * a) / 4, yb]].forEach((p) => s.add(f.line(p[0], p[1] - 5, p[0], p[1] + 5, "ln")));
      return s;
    },
  ];
  add({
    id: "mat-9-koklu-geometri", level: 3,
    ...K({ m: { values: [2, 3, 5, 6, 7, 10] }, k: { min: 1, max: 6 }, x: "19 * k + m", d1: "14 * k + m", d2: "12 * k + m", d3: "24 * k + m", d4: "19 * k" }, [],
      T("Kenar uzunlukları √{=9*k*k*m} cm ve √{=16*k*k*m} cm olan dikdörtgenin çevresi ile bir köşegeninin uzunluğu toplanıyor (şekil). Sonuç, b en küçük doğal sayı olacak biçimde a√b cm olarak yazılırsa a + b kaçtır?",
        "A rectangle has sides √{=9*k*k*m} cm and √{=16*k*k*m} cm (figure). Its perimeter and the length of one diagonal are added. Written as a√b cm with the smallest possible natural number b, what is a + b?",
        "Ein Rechteck hat die Seiten √{=9*k*k*m} cm und √{=16*k*k*m} cm (Abbildung). Umfang und Länge einer Diagonale werden addiert. In der Form a√b cm mit kleinstmöglicher natürlicher Zahl b: Wie groß ist a + b?"),
      T(["Kenarlar: √{=9*k*k*m} = {=3*k}√{m} ve √{=16*k*k*m} = {=4*k}√{m}.", "Köşegen = √({=9*k*k*m} + {=16*k*k*m}) = {=5*k}√{m}; çevre = {=14*k}√{m}.", "Toplam {=19*k}√{m} cm; a + b = {=19*k} + {m} = {x}."],
        ["Sides: √{=9*k*k*m} = {=3*k}√{m} and √{=16*k*k*m} = {=4*k}√{m}.", "Diagonal = √({=9*k*k*m} + {=16*k*k*m}) = {=5*k}√{m}; perimeter = {=14*k}√{m}.", "Sum {=19*k}√{m} cm; a + b = {=19*k} + {m} = {x}."],
        ["Seiten: √{=9*k*k*m} = {=3*k}√{m} und √{=16*k*k*m} = {=4*k}√{m}.", "Diagonale = √({=9*k*k*m} + {=16*k*k*m}) = {=5*k}√{m}; Umfang = {=14*k}√{m}.", "Summe {=19*k}√{m} cm; a + b = {=19*k} + {m} = {x}."])),
    // Kurgular: dikdörtgen çevre+köşegen, orta noktalı iç kare, köklü tabanlı üçgende yükseklik, küpün cisim köşegeni, yüksekliğinden eşkenar üçgen alanı
    scenarios: [
      {},
      K({ s: { min: 4, max: 40, step: 2 }, x: "6 * s", d1: "8 * s", d2: "5 * s", d3: "4 * s", d4: "3 * s" }, [],
        T("Alanı {=s*s} cm² olan karenin kenarlarının orta noktaları sırayla birleştirilerek içine ikinci bir kare çiziliyor (şekil). İki karenin çevreleri toplamı p + q√2 cm (p ve q doğal sayı) ise p + q kaçtır?",
          "The midpoints of the sides of a square with area {=s*s} cm² are joined in order to form a second square inside it (figure). The perimeters of the two squares total p + q√2 cm, with p and q natural numbers. What is p + q?",
          "Die Seitenmitten eines Quadrats mit der Fläche {=s*s} cm² werden der Reihe nach zu einem zweiten, inneren Quadrat verbunden (Abbildung). Die Umfänge beider Quadrate ergeben zusammen p + q√2 cm (p, q natürliche Zahlen). Wie groß ist p + q?"),
        T(["Dış karenin kenarı √{=s*s} = {s} cm, çevresi {=4*s} cm.", "İç karenin kenarı, dik kenarları {=s/2} cm olan üçgenin hipotenüsüdür: {=s/2}√2 cm; çevresi {=2*s}√2 cm.", "p + q = {=4*s} + {=2*s} = {x}."],
          ["The outer side is √{=s*s} = {s} cm, its perimeter {=4*s} cm.", "The inner side is the hypotenuse of a triangle with legs {=s/2} cm: {=s/2}√2 cm; perimeter {=2*s}√2 cm.", "p + q = {=4*s} + {=2*s} = {x}."],
          ["Die äußere Seite ist √{=s*s} = {s} cm, der Umfang {=4*s} cm.", "Die innere Seite ist die Hypotenuse eines Dreiecks mit Katheten {=s/2} cm: {=s/2}√2 cm; Umfang {=2*s}√2 cm.", "p + q = {=4*s} + {=2*s} = {x}."])),
      K({ m: { values: [2, 3, 5, 6, 7] }, b: { min: 2, max: 9 }, h: { min: 2, max: 14, step: 2 }, A: "b * h * m / 2", x: "h + m", d1: "h / 2 + m", d2: "h * m + m", d3: "2 * h + m", d4: "h + b" }, ["h <= 1.6 * b", "2 * h >= b"],
        T("Alanı {A} cm² olan bir üçgenin tabanı √{=b*b*m} cm'dir (şekil). Bu tabana ait yükseklik, b en küçük doğal sayı olacak biçimde a√b cm olarak yazılırsa a + b kaçtır?",
          "A triangle with area {A} cm² has a base of √{=b*b*m} cm (figure). The height to this base is written as a√b cm with the smallest possible natural number b. What is a + b?",
          "Ein Dreieck mit der Fläche {A} cm² hat eine Grundseite von √{=b*b*m} cm (Abbildung). Die zugehörige Höhe wird als a√b cm mit kleinstmöglicher natürlicher Zahl b geschrieben. Wie groß ist a + b?"),
        T(["Taban: √{=b*b*m} = {b}√{m} cm.", "h = 2 · {A} / ({b}√{m}) = {=2*A/b} / √{m} = {=2*A/b}√{m} / {m} = {h}√{m} cm.", "a + b = {h} + {m} = {x}."],
          ["Base: √{=b*b*m} = {b}√{m} cm.", "h = 2 · {A} / ({b}√{m}) = {=2*A/b} / √{m} = {=2*A/b}√{m} / {m} = {h}√{m} cm.", "a + b = {h} + {m} = {x}."],
          ["Grundseite: √{=b*b*m} = {b}√{m} cm.", "h = 2 · {A} / ({b}√{m}) = {=2*A/b} / √{m} = {=2*A/b}√{m} / {m} = {h}√{m} cm.", "a + b = {h} + {m} = {x}."])),
      K({ e: { min: 2, max: 12 }, x: "18 * e * e", d1: "54 * e * e", d2: "27 * e * e", d3: "6 * e * e", d4: "12 * e * e" }, [],
        T("Cisim köşegeninin uzunluğu {=3*e} cm olan küpün (şekil) yüzey alanı kaç cm²'dir?",
          "A cube has a space diagonal of {=3*e} cm (figure). What is its surface area in cm²?",
          "Ein Würfel hat eine Raumdiagonale von {=3*e} cm (Abbildung). Wie groß ist seine Oberfläche in cm²?"),
        T(["Ayrıtı a olan küpün cisim köşegeni a√3'tür.", "a = {=3*e} / √3 = {e}√3 cm.", "Yüzey alanı = 6a² = 6 · {=3*e*e} = {x} cm²."],
          ["A cube with edge a has space diagonal a√3.", "a = {=3*e} / √3 = {e}√3 cm.", "Surface area = 6a² = 6 · {=3*e*e} = {x} cm²."],
          ["Ein Würfel mit Kante a hat die Raumdiagonale a√3.", "a = {=3*e} / √3 = {e}√3 cm.", "Oberfläche = 6a² = 6 · {=3*e*e} = {x} cm²."])),
      K({ a: { min: 4, max: 16 }, x: "a * a", d1: "2 * a * a", d2: "4 * a * a", d3: "3 * a * a", d4: "6 * a" }, [],
        T("Yüksekliği √{=3*a*a} cm olan bir eşkenar üçgenin (şekil) alanı k√3 cm² ise k kaçtır?",
          "An equilateral triangle has height √{=3*a*a} cm (figure). If its area is k√3 cm², what is k?",
          "Ein gleichseitiges Dreieck hat die Höhe √{=3*a*a} cm (Abbildung). Ist seine Fläche k√3 cm², wie groß ist k?"),
        T(["Kenar s ise yükseklik² = s² − (s/2)² = 3s²/4.", "3s²/4 = {=3*a*a} ⇒ s = {=2*a} cm.", "Alan = {=2*a} · √{=3*a*a} / 2 = {=a*a}√3; k = {x}."],
          ["With side s: height² = s² − (s/2)² = 3s²/4.", "3s²/4 = {=3*a*a} ⇒ s = {=2*a} cm.", "Area = {=2*a} · √{=3*a*a} / 2 = {=a*a}√3; k = {x}."],
          ["Mit der Seite s gilt: Höhe² = s² − (s/2)² = 3s²/4.", "3s²/4 = {=3*a*a} ⇒ s = {=2*a} cm.", "Fläche = {=2*a} · √{=3*a*a} / 2 = {=a*a}√3; k = {x}."])),
    ],
  });

  // ---------- 3) Açık uçlu: büyüme ve küçülme ----------
  const katVars = { n: { min: 3, max: 6 }, q: { min: 3, max: 15 }, t: { values: [0.1, 0.2] }, S: "q * 2^n" };
  const katParts = [
    num(1, "2^n", T("Kâğıt {n} kez katlandığında üst üste kaç kat kâğıt olur?", "After {n} folds, how many layers lie on top of each other?", "Wie viele Lagen liegen nach {n} Faltungen übereinander?"),
      T("Her katlamada kat sayısı 2 ile çarpılır: 2<sup>{n}</sup> = {=2^n}.", "Each fold doubles the layers: 2<sup>{n}</sup> = {=2^n}.", "Jede Faltung verdoppelt die Lagen: 2<sup>{n}</sup> = {=2^n}.")),
    num(1, "q", T("{n} kez katlanmış kâğıdın üst yüzünün alanı kaç cm² olur?", "What is the area in cm² of the top face after {n} folds?", "Wie groß ist die Fläche der Oberseite nach {n} Faltungen in cm²?"),
      T("{S} / 2<sup>{n}</sup> = {q} cm².", "{S} / 2<sup>{n}</sup> = {q} cm².", "{S} / 2<sup>{n}</sup> = {q} cm².")),
    num(2, "t * 2^(n + 2)", T("Kâğıt 2 kez daha katlanırsa destenin kalınlığı kaç mm olur?", "If it is folded 2 more times, how thick is the stack in mm?", "Wie dick ist der Stapel in mm, wenn noch 2-mal gefaltet wird?"),
      T("Toplam {=n+2} katlama: {t} · 2<sup>{=n+2}</sup> = {=t*2^(n+2)} mm.", "{=n+2} folds in all: {t} · 2<sup>{=n+2}</sup> = {=t*2^(n+2)} mm.", "Insgesamt {=n+2} Faltungen: {t} · 2<sup>{=n+2}</sup> = {=t*2^(n+2)} mm."),
      { decimals: 1, partial: kismi("Toplam katlama sayısını ya da kat sayısını doğru bulma.", "Correct total number of folds or layers.", "Richtige Gesamtzahl der Faltungen oder Lagen.") }),
    metin(["Katlama sayısı artsa da “kat sayısı × üst yüz alanı” çarpımı neden değişmez? Üslü ifadelerle açıklayınız.", "Why does the product “number of layers × top area” stay the same as the number of folds grows? Explain with powers.", "Warum bleibt das Produkt „Lagenzahl × Oberfläche“ gleich, wenn öfter gefaltet wird? Erkläre mit Potenzen."],
      ["Her katlamada kat sayısı 2 ile çarpılır, alan 2'ye bölünür: 2<sup>n</sup> · (S / 2<sup>n</sup>) = S. Kâğıt miktarı değişmez.", "Each fold multiplies the layers by 2 and divides the area by 2: 2<sup>n</sup> · (S / 2<sup>n</sup>) = S. The amount of paper is unchanged.", "Jede Faltung verdoppelt die Lagen und halbiert die Fläche: 2<sup>n</sup> · (S / 2<sup>n</sup>) = S. Die Papiermenge bleibt gleich."],
      [["Kat sayısının 2 katına, alanın yarıya indiğini belirtme.", "States that layers double and area halves.", "Nennt: Lagen verdoppeln, Fläche halbiert sich."], ["2<sup>n</sup> · S/2<sup>n</sup> = S bağıntısını yazma.", "Writes 2<sup>n</sup> · S/2<sup>n</sup> = S.", "Schreibt 2<sup>n</sup> · S/2<sup>n</sup> = S."]]),
  ];
  const ilacVars = { d0: { min: 4, max: 15 }, N: { min: 4, max: 6 }, T0: { values: [4, 6, 8] }, a: { min: 1, max: 3 }, D: "d0 * 2^N" };
  const ilacParts = [
    num(1, "D / 2^a", T("İlk dozdan {=a*T0} saat sonra kanda kaç mg ilaç kalır?", "How many mg of the drug remain {=a*T0} hours after the first dose?", "Wie viele mg des Wirkstoffs sind {=a*T0} Stunden nach der ersten Dosis noch vorhanden?"),
      T("{a} yarılanma süresi geçer: {D} / 2<sup>{a}</sup> = {=D/2^a} mg.", "{a} half-lives pass: {D} / 2<sup>{a}</sup> = {=D/2^a} mg.", "Es vergehen {a} Halbwertszeiten: {D} / 2<sup>{a}</sup> = {=D/2^a} mg.")),
    num(2, "N * T0", T("Yeni doz alınmazsa kandaki ilaç miktarı ilk dozdan kaç saat sonra {d0} mg olur?", "Without a further dose, how many hours after the first dose is the amount {d0} mg?", "Nach wie vielen Stunden beträgt die Menge ohne weitere Dosis {d0} mg?"),
      T("{D} / {d0} = {=2^N} = 2<sup>{N}</sup>; {N} · {T0} = {=N*T0} saat.", "{D} / {d0} = {=2^N} = 2<sup>{N}</sup>; {N} · {T0} = {=N*T0} hours.", "{D} / {d0} = {=2^N} = 2<sup>{N}</sup>; {N} · {T0} = {=N*T0} Stunden."),
      { partial: kismi("Yarılanma sayısını doğru bulma.", "Correct number of half-lives.", "Richtige Anzahl der Halbwertszeiten.") }),
    num(2, "(D / 2^a + D) / 2", T("Hasta ilk dozdan {=a*T0} saat sonra {D} mg'lık ikinci dozu alırsa, bundan {T0} saat sonra kanda kaç mg ilaç olur?", "The patient takes a second dose of {D} mg {=a*T0} hours after the first. How many mg are present {T0} hours later?", "Die Person nimmt {=a*T0} Stunden nach der ersten eine zweite Dosis von {D} mg. Wie viele mg sind {T0} Stunden später vorhanden?"),
      T("Doz anında {=D/2^a} + {D} = {=D/2^a+D} mg; yarısı {=(D/2^a+D)/2} mg.", "At the second dose: {=D/2^a} + {D} = {=D/2^a+D} mg; half of it is {=(D/2^a+D)/2} mg.", "Bei der zweiten Dosis: {=D/2^a} + {D} = {=D/2^a+D} mg; die Hälfte ist {=(D/2^a+D)/2} mg."),
      { decimals: 1, partial: kismi("Doz anındaki toplam miktarı doğru bulma.", "Correct total at the second dose.", "Richtige Gesamtmenge bei der zweiten Dosis.") }),
    metin(["Bu modele göre kandaki ilaç miktarı neden hiçbir zaman tam sıfır olmaz? Açıklayınız.", "Why, in this model, does the amount of drug never become exactly zero? Explain.", "Warum wird die Wirkstoffmenge in diesem Modell nie genau null? Erkläre."],
      ["Her yarılanmada miktarın yarısı kalır; pozitif bir sayının yarısı yine pozitiftir. {D} / 2<sup>n</sup> giderek küçülür ama sıfır olmaz.", "Each half-life leaves half of the amount, and half of a positive number is still positive. {D} / 2<sup>n</sup> gets ever smaller but never zero.", "Nach jeder Halbwertszeit bleibt die Hälfte; die Hälfte einer positiven Zahl ist positiv. {D} / 2<sup>n</sup> wird immer kleiner, aber nie null."],
      [["Her adımda kalanın yarısının kaldığını söyleme.", "States that half of what remains is left each time.", "Nennt, dass jedes Mal die Hälfte des Rests bleibt."], ["D/2<sup>n</sup> ifadesinin pozitif kaldığını açıklama.", "Explains that D/2<sup>n</sup> stays positive.", "Erklärt, dass D/2<sup>n</sup> positiv bleibt."]]),
  ];
  const bakVars = { a: { min: 10, max: 18 }, b: { min: 3, max: 9 }, t: { min: 2, max: 5 } };
  const bakParts = [
    num(1, "a + t", T("{t} saat sonra K kabındaki bakteri sayısı 2<sup>m</sup> ise m kaçtır?", "After {t} hours dish K holds 2<sup>m</sup> bacteria. What is m?", "Nach {t} Stunden enthält Schale K 2<sup>m</sup> Bakterien. Wie groß ist m?"),
      T("2<sup>{a}</sup> · 2<sup>{t}</sup> = 2<sup>{=a+t}</sup>.", "2<sup>{a}</sup> · 2<sup>{t}</sup> = 2<sup>{=a+t}</sup>.", "2<sup>{a}</sup> · 2<sup>{t}</sup> = 2<sup>{=a+t}</sup>.")),
    num(1, "b + 2 * t", T("{t} saat sonra L kabındaki bakteri sayısı 2<sup>n</sup> ise n kaçtır?", "After {t} hours dish L holds 2<sup>n</sup> bacteria. What is n?", "Nach {t} Stunden enthält Schale L 2<sup>n</sup> Bakterien. Wie groß ist n?"),
      T("4<sup>{t}</sup> = 2<sup>{=2*t}</sup>; 2<sup>{b}</sup> · 2<sup>{=2*t}</sup> = 2<sup>{=b+2*t}</sup>.", "4<sup>{t}</sup> = 2<sup>{=2*t}</sup>; 2<sup>{b}</sup> · 2<sup>{=2*t}</sup> = 2<sup>{=b+2*t}</sup>.", "4<sup>{t}</sup> = 2<sup>{=2*t}</sup>; 2<sup>{b}</sup> · 2<sup>{=2*t}</sup> = 2<sup>{=b+2*t}</sup>.")),
    num(2, "a - b", T("Kaç saat sonra iki kaptaki bakteri sayıları eşit olur?", "After how many hours are the numbers in the two dishes equal?", "Nach wie vielen Stunden sind die Anzahlen in beiden Schalen gleich?"),
      T("{a} + s = {b} + 2s ⇒ s = {=a-b} saat.", "{a} + s = {b} + 2s ⇒ s = {=a-b} hours.", "{a} + s = {b} + 2s ⇒ s = {=a-b} Stunden."),
      { decimals: 0, partial: kismi("Üsleri eşitleyen denklemi kurma.", "Sets up the equation of the exponents.", "Stellt die Gleichung der Exponenten auf.") }),
    metin(["Eşitlik anından bir saat sonra hangi kapta daha çok bakteri vardır? Kaç katı olduğunu da belirterek açıklayınız.", "One hour after the moment of equality, which dish holds more bacteria? Explain, stating by what factor.", "Welche Schale enthält eine Stunde nach dem Gleichstand mehr Bakterien? Erkläre und gib den Faktor an."],
      ["L kabı daha fazladır: bir saatte K 2 ile, L 4 ile çarpılır; bu yüzden L, K'nın 2 katı olur.", "Dish L holds more: in one hour K is multiplied by 2 and L by 4, so L is twice K.", "Schale L enthält mehr: In einer Stunde wird K mit 2, L mit 4 multipliziert, also ist L doppelt so groß wie K."],
      [["L kabında daha fazla olduğunu söyleme.", "Says dish L holds more.", "Nennt Schale L."], ["4 / 2 = 2 katı olduğunu gerekçelendirme.", "Justifies the factor 4 / 2 = 2.", "Begründet den Faktor 4 / 2 = 2."]]),
  ];
  const belVars = { c: { min: 4, max: 7 }, p: { min: 1, max: 3 }, v: { min: 7, max: 9 }, n: { min: 2, max: 8 } };
  const belParts = [
    num(1, "c + 10", T("Kartın kapasitesi 2<sup>m</sup> MB ise m kaçtır?", "The capacity of the card is 2<sup>m</sup> MB. What is m?", "Die Kapazität der Karte ist 2<sup>m</sup> MB. Wie groß ist m?"),
      T("2<sup>{c}</sup> · 2<sup>10</sup> = 2<sup>{=c+10}</sup> MB.", "2<sup>{c}</sup> · 2<sup>10</sup> = 2<sup>{=c+10}</sup> MB.", "2<sup>{c}</sup> · 2<sup>10</sup> = 2<sup>{=c+10}</sup> MB.")),
    num(1, "c + 10 - p", T("Boş karta sığan fotoğraf sayısı 2<sup>k</sup> ise k kaçtır?", "The number of photos that fit on the empty card is 2<sup>k</sup>. What is k?", "Auf die leere Karte passen 2<sup>k</sup> Fotos. Wie groß ist k?"),
      T("2<sup>{=c+10}</sup> / 2<sup>{p}</sup> = 2<sup>{=c+10-p}</sup>.", "2<sup>{=c+10}</sup> / 2<sup>{p}</sup> = 2<sup>{=c+10-p}</sup>.", "2<sup>{=c+10}</sup> / 2<sup>{p}</sup> = 2<sup>{=c+10-p}</sup>.")),
    num(2, "(2^(c + 10) - n * 2^v) / 2^p", T("Karta önce her biri 2<sup>{v}</sup> MB olan {n} video kaydediliyor. Kalan yere en çok kaç fotoğraf sığar?", "First {n} videos of 2<sup>{v}</sup> MB each are stored. How many photos at most fit in the remaining space?", "Zuerst werden {n} Videos zu je 2<sup>{v}</sup> MB gespeichert. Wie viele Fotos passen höchstens noch auf die Karte?"),
      T("Kalan: {=2^(c+10)} − {n} · {=2^v} = {=2^(c+10)-n*2^v} MB; / {=2^p} = {=(2^(c+10)-n*2^v)/2^p}.", "Remaining: {=2^(c+10)} − {n} · {=2^v} = {=2^(c+10)-n*2^v} MB; / {=2^p} = {=(2^(c+10)-n*2^v)/2^p}.", "Rest: {=2^(c+10)} − {n} · {=2^v} = {=2^(c+10)-n*2^v} MB; / {=2^p} = {=(2^(c+10)-n*2^v)/2^p}."),
      { decimals: 0, partial: kismi("Kalan belleği doğru bulma.", "Correct remaining space.", "Richtiger freier Speicher.") }),
    metin(["Bir üretici 1 GB yerine 1000 MB sayarsa bu kartta gerçekte daha az yer mi olur? Nedenini yazınız.", "If the maker counts 1 GB as 1000 MB instead, is there really less room on this card? Give the reason.", "Rechnet der Hersteller 1 GB als 1000 MB, ist dann auf dieser Karte wirklich weniger Platz? Begründe."],
      ["Evet. 2<sup>10</sup> = 1024 > 1000 olduğundan 2<sup>{c}</sup> · 1000 MB, 2<sup>{c}</sup> · 1024 MB'den {=24*2^c} MB azdır.", "Yes. Since 2<sup>10</sup> = 1024 > 1000, 2<sup>{c}</sup> · 1000 MB is {=24*2^c} MB less than 2<sup>{c}</sup> · 1024 MB.", "Ja. Wegen 2<sup>10</sup> = 1024 > 1000 sind 2<sup>{c}</sup> · 1000 MB um {=24*2^c} MB weniger als 2<sup>{c}</sup> · 1024 MB."],
      [["1024 ile 1000 sayısını karşılaştırma.", "Compares 1024 with 1000.", "Vergleicht 1024 mit 1000."], ["Farkın 2<sup>c</sup> · 24 MB olduğunu gösterme.", "Shows the difference is 2<sup>c</sup> · 24 MB.", "Zeigt, dass der Unterschied 2<sup>c</sup> · 24 MB beträgt."]]),
  ];
  const gezVars = { a: { values: [3, 6, 9, 12, 15] }, r: { min: 3, max: 9 }, w: { values: [2, 4, 5] }, b: "a * r / 10" };
  const gezParts = [
    num(1, "a * 1000 / 3", T("Dünya'dan A gezegenine gönderilen ışık sinyali kaç saniyede ulaşır?", "How many seconds does a light signal from Earth take to reach planet A?", "Wie viele Sekunden braucht ein Lichtsignal von der Erde zum Planeten A?"),
      T("{a} · 10<sup>8</sup> / (3 · 10<sup>5</sup>) = {=a/3} · 10<sup>3</sup> = {=a*1000/3} s.", "{a} · 10<sup>8</sup> / (3 · 10<sup>5</sup>) = {=a/3} · 10<sup>3</sup> = {=a*1000/3} s.", "{a} · 10<sup>8</sup> / (3 · 10<sup>5</sup>) = {=a/3} · 10<sup>3</sup> = {=a*1000/3} s.")),
    num(1, "r", T("B gezegeninin uzaklığı A gezegeninin uzaklığının kaç katıdır?", "How many times as far away as planet A is planet B?", "Wie viel Mal so weit wie Planet A ist Planet B entfernt?"),
      T("({b} · 10<sup>9</sup>) / ({a} · 10<sup>8</sup>) = {=b*10} / {a} = {r}.", "({b} · 10<sup>9</sup>) / ({a} · 10<sup>8</sup>) = {=b*10} / {a} = {r}.", "({b} · 10<sup>9</sup>) / ({a} · 10<sup>8</sup>) = {=b*10} / {a} = {r}.")),
    num(2, "a * 10^4 / w", T("Saatte {w} · 10<sup>4</sup> km hızla giden bir uzay aracı A gezegenine kaç saatte varır?", "A spacecraft flies at {w} · 10<sup>4</sup> km per hour. How many hours does it take to reach planet A?", "Eine Sonde fliegt mit {w} · 10<sup>4</sup> km pro Stunde. Wie viele Stunden braucht sie bis zum Planeten A?"),
      T("{a} · 10<sup>8</sup> / ({w} · 10<sup>4</sup>) = {=a*10^4/w} saat.", "{a} · 10<sup>8</sup> / ({w} · 10<sup>4</sup>) = {=a*10^4/w} hours.", "{a} · 10<sup>8</sup> / ({w} · 10<sup>4</sup>) = {=a*10^4/w} Stunden."),
      { decimals: 0, partial: kismi("Uzaklığı hıza bölerek üslü ifadeyi kurma.", "Sets up distance divided by speed with powers.", "Stellt Weg geteilt durch Geschwindigkeit mit Potenzen auf.") }),
    metin(["{a} · 10<sup>8</sup> km ile {b} · 10<sup>9</sup> km uzaklıklarını yalnız katsayılara bakarak karşılaştırmak neden yanlıştır? Açıklayınız.", "Why is it wrong to compare {a} · 10<sup>8</sup> km and {b} · 10<sup>9</sup> km by their coefficients only? Explain.", "Warum darf man {a} · 10<sup>8</sup> km und {b} · 10<sup>9</sup> km nicht nur nach den Faktoren vergleichen? Erkläre."],
      ["Üsler farklıdır. Aynı kuvvetle yazılınca {b} · 10<sup>9</sup> = {=10*b} · 10<sup>8</sup> olur; {=10*b} ile {a} karşılaştırılmalıdır, B gezegeni daha uzaktır.", "The exponents differ. Written with the same power, {b} · 10<sup>9</sup> = {=10*b} · 10<sup>8</sup>, so {=10*b} must be compared with {a}; planet B is farther away.", "Die Exponenten sind verschieden. Mit gleicher Potenz gilt {b} · 10<sup>9</sup> = {=10*b} · 10<sup>8</sup>, also vergleicht man {=10*b} mit {a}; Planet B ist weiter entfernt."],
      [["Üslerin farklı olduğunu belirtme.", "Notes the exponents differ.", "Nennt die verschiedenen Exponenten."], ["Sayıları aynı 10 kuvvetine yazarak karşılaştırma.", "Rewrites both with the same power of 10.", "Schreibt beide mit derselben Zehnerpotenz."]]),
  ];
  const katFig = (v, f) => {
    const s = f.svg(320, 160);
    s.add(f.rect(30, 30, 120, 90, "obj"), f.dashed(90, 30, 90, 120), f.arrow(160, 75, 192, 75, "ln", 8));
    for (let i = 4; i >= 0; i--) s.add(f.rect(205 + i * 3, 36 - i * 4 + 16, 62, 86, "obj"));
    s.add(f.text(90, 142, f.n(v.S) + " cm²", { size: 12, cls: "b" }), f.text(240, 152, L(f, "katlanmış", "folded", "gefaltet"), { size: 12 }), f.text(90, 16, f.n(v.t) + " mm", { size: 12 }));
    return s;
  };
  const ilacFig = (v, f) => {
    const s = f.svg(320, 122);
    s.add(f.rect(24, 24, 74, 74, "obj", 14), f.line(61, 24, 61, 98, "thin"), f.text(61, 112, f.n(v.D) + " mg", { size: 12, cls: "b" }));
    s.add(f.arrow(116, 61, 196, 61, "ln", 9), f.text(156, 46, f.n(v.T0) + L(f, " saat", " h", " h"), { size: 12 }));
    s.add(f.rect(212, 40, 74, 42, "liq", 14), f.rect(212, 40, 74, 42, "ln", 14), f.text(249, 112, L(f, "yarısı", "half", "Hälfte"), { size: 12, cls: "b" }));
    return s;
  };
  const bakFig = (v, f) => {
    const s = f.svg(320, 156);
    [["K", v.a, "×2"], ["L", v.b, "×4"]].forEach(([ad, u, k], i) => {
      const x = 84 + i * 152;
      s.add(f.circle(x, 68, 52, "obj"), f.text(x, 54, ad, { cls: "b" }), kuv(f, x, 82, 2, u, "", 18), f.text(x, 138, L(f, "her saat ", "each hour ", "je Stunde ") + k, { size: 12 }));
    });
    return s;
  };
  const belFig = (v, f) => {
    const s = f.svg(320, 150);
    s.add(f.poly([[30, 14], [96, 14], [118, 36], [118, 134], [30, 134]], "obj"), kuv(f, 74, 80, 2, v.c, "GB", 18));
    s.add(f.rect(160, 24, 62, 46, "liq"), f.rect(160, 24, 62, 46, "ln"), kuv(f, 191, 49, 2, v.p, "MB"), f.text(262, 47, L(f, "fotoğraf", "photo", "Foto"), { size: 12 }));
    s.add(f.rect(160, 90, 62, 46, "liq2"), f.rect(160, 90, 62, 46, "ln"), kuv(f, 191, 115, 2, v.v, "MB"), f.text(262, 113, L(f, "video", "video", "Video"), { size: 12 }));
    return s;
  };
  const gezFig = (v, f) => {
    const s = f.svg(320, 170);
    s.add(f.circle(34, 85, 20, "liq"), f.circle(34, 85, 20, "ln"), f.circle(246, 40, 13, "obj"), f.circle(284, 130, 17, "obj"));
    s.add(f.dashed(54, 80, 232, 42), f.dashed(54, 92, 266, 128));
    s.add(f.text(34, 118, L(f, "Dünya", "Earth", "Erde"), { size: 12 }), f.text(276, 40, "A", { cls: "b" }), f.text(284, 160, "B", { cls: "b" }));
    s.add(kuv(f, 134, 40, f.n(v.a) + " · 10", 8, "km", 13, { halo: true }), kuv(f, 140, 130, f.n(v.b) + " · 10", 9, "km", 13, { halo: true }));
    return s;
  };
  QB.add({
    id: "yazili-mat-9-us-buyume", subject: "matematik", type: "yazili", grade: 9, level: 2, topic: "mat-sayilar",
    skills: ["model", "hesap", "gerekce"],
    parts: katParts,
    scenarios: [
      { vars: katVars, parts: katParts, figure: katFig,
        text: giris("Alanı {S} cm², kalınlığı {t} mm olan bir kâğıt her seferinde tam ortadan ikiye katlanıyor (şekil).",
          "A sheet of paper with area {S} cm² and thickness {t} mm is folded exactly in half again and again (figure).",
          "Ein Blatt Papier mit {S} cm² Fläche und {t} mm Dicke wird immer wieder genau in der Mitte gefaltet (Abbildung).") },
      { vars: ilacVars, parts: ilacParts, figure: ilacFig,
        text: giris("Bir ilacın kandaki miktarı her {T0} saatte yarıya iniyor. Hasta {D} mg'lık bir doz alıyor (şekil).",
          "The amount of a drug in the blood halves every {T0} hours. A patient takes a dose of {D} mg (figure).",
          "Die Wirkstoffmenge im Blut halbiert sich alle {T0} Stunden. Eine Person nimmt eine Dosis von {D} mg ein (Abbildung).") },
      { vars: bakVars, where: ["t != a - b", "a - b >= 3"], parts: bakParts, figure: bakFig,
        text: giris("K kabında 2<sup>{a}</sup> bakteri vardır ve sayı her saat 2 katına çıkıyor. L kabında 2<sup>{b}</sup> bakteri vardır ve sayı her saat 4 katına çıkıyor (şekil).",
          "Dish K holds 2<sup>{a}</sup> bacteria and the number doubles every hour. Dish L holds 2<sup>{b}</sup> bacteria and the number quadruples every hour (figure).",
          "Schale K enthält 2<sup>{a}</sup> Bakterien, die Zahl verdoppelt sich stündlich. Schale L enthält 2<sup>{b}</sup> Bakterien, die Zahl vervierfacht sich stündlich (Abbildung).") },
      { vars: belVars, parts: belParts, figure: belFig,
        text: giris("Kapasitesi 2<sup>{c}</sup> GB olan bir bellek kartına her biri 2<sup>{p}</sup> MB olan fotoğraflar kaydedilecektir (1 GB = 2<sup>10</sup> MB, şekil).",
          "Photos of 2<sup>{p}</sup> MB each are to be stored on a memory card of 2<sup>{c}</sup> GB (1 GB = 2<sup>10</sup> MB, figure).",
          "Auf eine Speicherkarte mit 2<sup>{c}</sup> GB sollen Fotos zu je 2<sup>{p}</sup> MB gespeichert werden (1 GB = 2<sup>10</sup> MB, Abbildung).") },
      { vars: gezVars, parts: gezParts, figure: gezFig,
        text: giris("Bir A gezegeninin Dünya'ya uzaklığı {a} · 10<sup>8</sup> km, B gezegeninin uzaklığı {b} · 10<sup>9</sup> km'dir. Işık saniyede 3 · 10<sup>5</sup> km yol alır (şekil).",
          "Planet A is {a} · 10<sup>8</sup> km from Earth and planet B is {b} · 10<sup>9</sup> km away. Light travels 3 · 10<sup>5</sup> km per second (figure).",
          "Planet A ist {a} · 10<sup>8</sup> km von der Erde entfernt, Planet B {b} · 10<sup>9</sup> km. Licht legt pro Sekunde 3 · 10<sup>5</sup> km zurück (Abbildung).") },
    ],
  });
})();
