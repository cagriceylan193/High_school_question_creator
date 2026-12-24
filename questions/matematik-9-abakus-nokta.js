// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Sayılar, MAT.10 Sayma): abaküste sayı tabanları; doğrular ve çember üzerindeki
// noktalarla üçgen, doğru ve dörtgen sayma (şekilli) (#269). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-abakus-nokta.js sayıyı basamak
// basamak çözümleyerek ve nokta kümelerinden bütün üçlüleri / ikilileri üretip doğrusal olanları ayıklayarak sayar.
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
  // abaküs: cubuklar = [[yazı, boncuk sayısı | "?"]], o.baslik
  const abakus = (f, cubuklar, o = {}) => {
    const n = cubuklar.length, s = f.svg(300, 210), x0 = 150 - (n - 1) * 34, yb = 168;
    s.add(f.rect(x0 - 40, yb, (n - 1) * 68 + 80, 12, "obj", 3));
    cubuklar.forEach(([et, k], i) => {
      const x = x0 + i * 68;
      s.add(f.line(x, yb, x, 40, "ln thick"), f.text(x, yb + 26, et, { size: 12, halo: true }));
      if (k === "?") s.add(f.text(x + 16, 100, "?", { size: 14, cls: "b" }));
      else for (let j = 0; j < k; j++) s.add(f.rect(x - 15, yb - 12 - j * 12, 30, 10, ["liq", "liq2", "liq3"][i % 3], 5), f.rect(x - 15, yb - 12 - j * 12, 30, 10, "ln", 5));
    });
    if (o.baslik) s.add(f.text(150, 20, o.baslik, { size: 12, cls: "mut" }));
    return s;
  };
  // iki paralel doğru üzerinde m ve n nokta
  const ikiDogru = (f, m, n, o = {}) => {
    const s = f.svg(300, 160), y1 = 42, y2 = 118;
    [[y1, m, "d₁"], [y2, n, "d₂"]].forEach(([y, k, ad]) => {
      s.add(f.line(20, y, 280, y), f.text(286, y + 4, ad, { size: 12, a: "start" }));
      for (let i = 0; i < k; i++) s.add(f.dot(50 + (i * 200) / Math.max(k - 1, 1), y, 4));
    });
    if (o.alt) s.add(f.text(150, 152, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // çember üzerinde n nokta
  const cemberNokta = (f, n, o = {}) => {
    const s = f.svg(240, 220), cx = 120, cy = 104, R = 80;
    s.add(f.circle(cx, cy, R, "ln"));
    for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (2 * Math.PI * i) / n + 0.2; s.add(f.dot(cx + R * Math.cos(a), cy - R * Math.sin(a), 4)); }
    if (o.kiris) { const a1 = Math.PI / 2 + 0.2, a2 = a1 + (4 * Math.PI) / n; s.add(f.line(cx + R * Math.cos(a1), cy - R * Math.sin(a1), cx + R * Math.cos(a2), cy - R * Math.sin(a2), "acc")); }
    if (o.ucgen) { const P = [0, 2, 4].map((k) => { const a = Math.PI / 2 + (2 * Math.PI * k) / n + 0.2; return [cx + R * Math.cos(a), cy - R * Math.sin(a)]; }); s.add(f.poly(P, "liq"), f.poly(P, "ln")); }
    if (o.alt) s.add(f.text(120, 210, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const ust = (b, k) => (k === 0 ? "1" : k === 1 ? String(b) : b + "⁰¹²³"[k]);

  const SEKIL = {
    "mat-9-abakus-taban": [
      (v, f) => abakus(f, [[ust(v.b, 2), v.c2], [ust(v.b, 1), v.c1], ["1", v.c0]], { baslik: f.et(v.b + " tabanında abaküs", "abacus in base " + v.b, "Abakus zur Basis " + v.b) }),
      (v, f) => abakus(f, [[ust(v.b, 2), "?"], [ust(v.b, 1), "?"], ["1", "?"]], { baslik: f.et(v.b + " tabanında abaküs", "abacus in base " + v.b, "Abakus zur Basis " + v.b) }),
      (v, f) => abakus(f, [[ust(v.b, 3), v.c3], [ust(v.b, 2), v.c2], [ust(v.b, 1), v.c1], ["1", v.c0]], { baslik: f.et(v.b + " tabanında abaküs", "abacus in base " + v.b, "Abakus zur Basis " + v.b) }),
      (v, f) => abakus(f, [["b²", 1], ["b", 1], ["1", 1]], { baslik: f.et("b tabanında abaküs", "abacus in base b", "Abakus zur Basis b") }),
      (v, f) => abakus(f, [[ust(v.b, 2), v.b - 1], [ust(v.b, 1), v.b - 1], ["1", v.b - 1]], { baslik: f.et(v.b + " tabanında abaküs", "abacus in base " + v.b, "Abakus zur Basis " + v.b) }),
    ],
    "mat-10-nokta-sayma": [
      (v, f) => ikiDogru(f, v.m, v.n, { alt: "d₁ ∥ d₂" }),
      (v, f) => ikiDogru(f, v.m, v.n, { alt: f.et("En çok kaç doğru?", "at most how many lines?", "höchstens wie viele Geraden?") }),
      (v, f) => cemberNokta(f, v.n, { ucgen: true }),
      (v, f) => cemberNokta(f, v.n, { kiris: true }),
      (v, f) => ikiDogru(f, v.m, v.n, { alt: f.et("Köşeleri bu noktalar olan dörtgenler", "quadrilaterals with these corners", "Vierecke mit diesen Ecken") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Abaküste sayı tabanı ----------
  const AB = { b: { min: 3, max: 9 }, c2: { min: 1, max: 8 }, c1: { min: 0, max: 8 }, c0: { min: 0, max: 8 } };
  add({
    id: "mat-9-abakus-taban", topic: "mat-sayilar", level: 2,
    ...K({ ...AB, x: "c2 * b * b + c1 * b + c0", d1: "100 * c2 + 10 * c1 + c0", d2: "c2 + c1 + c0", d3: "c2 * b + c1 * b + c0", d4: "c2 * b * b + c1 * b + c0 + b" }, ["c2 < b", "c1 < b", "c0 < b"],
      T("Şekildeki abaküste {b} tabanında yazılmış bir sayı gösterilmiştir; her çubuktaki boncuk sayısı o basamaktaki rakamdır. Bu sayının onluk tabandaki değeri kaçtır?",
        "The abacus shows a number written in base {b}; the beads on each rod give that digit. What is the number in base ten?",
        "Der Abakus zeigt eine Zahl zur Basis {b}; die Perlen auf jeder Stange geben die Ziffer an. Wie lautet die Zahl im Zehnersystem?"),
      S(["Rakamlar soldan sağa {c2}, {c1}, {c0}; basamak değerleri {=b*b}, {b} ve 1.", "{c2} · {=b*b} + {c1} · {b} + {c0} · 1.", "= {x}."],
        ["Digits from left to right: {c2}, {c1}, {c0}; place values {=b*b}, {b} and 1.", "{c2} · {=b*b} + {c1} · {b} + {c0} · 1.", "= {x}."],
        ["Ziffern von links: {c2}, {c1}, {c0}; Stellenwerte {=b*b}, {b} und 1.", "{c2} · {=b*b} + {c1} · {b} + {c0} · 1.", "= {x}."])),
    // Kurgular: abaküsten onluk değer, onluk sayıyı abaküse dizme, dört basamak, tabanı bulma, en büyük üç basamaklı sayı
    scenarios: [
      {},
      K({ ...AB, N: "c2 * b * b + c1 * b + c0", x: "c2 + c1 + c0", d1: "c2 + c1 + c0 + 1", d2: "c2 * c1 + c0", d3: "N % 10 + 1", d4: "c2 + c1 + c0 + b" }, ["c2 < b", "c1 < b", "c0 < b"],
        T("Onluk tabandaki {N} sayısı, şekildeki gibi {b} tabanında bir abaküse en az boncukla dizilecektir. Toplam kaç boncuk kullanılır?",
          "The base-ten number {N} is to be shown on a base-{b} abacus like the one in the figure. How many beads are used in total?",
          "Die Zahl {N} (Zehnersystem) soll auf einem Abakus zur Basis {b} dargestellt werden. Wie viele Perlen werden insgesamt gebraucht?"),
        S(["{N} sayısını {b} tabanına çevirelim: {N} = {c2} · {=b*b} + {c1} · {b} + {c0}.", "Rakamlar {c2}, {c1}, {c0}; her rakam o çubuktaki boncuk sayısıdır.", "Toplam {c2} + {c1} + {c0} = {x} boncuk."],
          ["Convert {N} to base {b}: {N} = {c2} · {=b*b} + {c1} · {b} + {c0}.", "The digits {c2}, {c1}, {c0} are the bead counts on the rods.", "Total {c2} + {c1} + {c0} = {x} beads."],
          ["{N} zur Basis {b}: {N} = {c2} · {=b*b} + {c1} · {b} + {c0}.", "Die Ziffern {c2}, {c1}, {c0} sind die Perlenzahlen.", "Zusammen {c2} + {c1} + {c0} = {x} Perlen."])),
      K({ b: { min: 2, max: 5 }, c3: { min: 1, max: 4 }, c2: { min: 0, max: 4 }, c1: { min: 0, max: 4 }, c0: { min: 0, max: 4 }, x: "c3 * b * b * b + c2 * b * b + c1 * b + c0", d1: "1000 * c3 + 100 * c2 + 10 * c1 + c0", d2: "c3 * b * b + c2 * b + c1", d3: "x + b", d4: "c3 + c2 + c1 + c0" }, ["c3 < b", "c2 < b", "c1 < b", "c0 < b"],
        T("Şekildeki abaküs {b} tabanında dört basamaklı bir sayıyı gösteriyor. Bu sayının onluk tabandaki değeri kaçtır?",
          "The abacus shows a four-digit number in base {b}. What is its value in base ten?",
          "Der Abakus zeigt eine vierstellige Zahl zur Basis {b}. Wie lautet ihr Wert im Zehnersystem?"),
        S(["Basamak değerleri {=b*b*b}, {=b*b}, {b} ve 1.", "{c3} · {=b*b*b} + {c2} · {=b*b} + {c1} · {b} + {c0}.", "= {x}."],
          ["Place values {=b*b*b}, {=b*b}, {b} and 1.", "{c3} · {=b*b*b} + {c2} · {=b*b} + {c1} · {b} + {c0}.", "= {x}."],
          ["Stellenwerte {=b*b*b}, {=b*b}, {b} und 1.", "{c3} · {=b*b*b} + {c2} · {=b*b} + {c1} · {b} + {c0}.", "= {x}."])),
      K({ b: { min: 3, max: 10 }, N: "b * b + b + 1", x: "b", d1: "b + 1", d2: "b - 1", d3: "N / 3", d4: "2 * b" }, ["d3 != x"],
        T("Şekildeki abaküsün her çubuğunda birer boncuk vardır ve gösterilen sayı onluk tabanda {N} değerindedir. Abaküsün tabanı b kaçtır?",
          "Each rod of the abacus has one bead, and the number shown equals {N} in base ten. What is the base b?",
          "Auf jeder Stange des Abakus liegt eine Perle, und die dargestellte Zahl ist im Zehnersystem {N}. Wie groß ist die Basis b?"),
        S(["Sayı, b tabanında 111 olarak yazılır: b² + b + 1 = {N}.", "b² + b = {=N-1} = {b} · {=b+1}.", "b = {x}."],
          ["The number is 111 in base b: b² + b + 1 = {N}.", "b² + b = {=N-1} = {b} · {=b+1}.", "b = {x}."],
          ["Die Zahl ist 111 zur Basis b: b² + b + 1 = {N}.", "b² + b = {=N-1} = {b} · {=b+1}.", "b = {x}."])),
      K({ b: { min: 3, max: 9 }, x: "b * b * b - 1", d1: "b * b * b", d2: "3 * (b - 1)", d3: "(b - 1) * (b - 1) * (b - 1)", d4: "100 * (b - 1) + 10 * (b - 1) + b - 1" }, ["d4 != x"],
        T("Şekildeki {b} tabanındaki abaküsün üç çubuğuna da alabileceği en çok boncuk dizilmiştir. Gösterilen sayının onluk tabandaki değeri kaçtır?",
          "All three rods of the base-{b} abacus hold as many beads as allowed. What is the number shown, in base ten?",
          "Alle drei Stangen des Abakus zur Basis {b} tragen die größtmögliche Perlenzahl. Wie lautet die Zahl im Zehnersystem?"),
        S(["{b} tabanında en büyük rakam {=b-1}; sayı üç basamaklı en büyük sayıdır.", "Bu sayıya 1 eklenince dört basamaklı en küçük sayı (1000) olur: {b}³ = {=b*b*b}.", "Sayı = {=b*b*b} − 1 = {x}."],
          ["The largest digit in base {b} is {=b-1}; this is the largest three-digit number.", "Adding 1 gives the smallest four-digit number 1000, which is {b}³ = {=b*b*b}.", "Number = {=b*b*b} − 1 = {x}."],
          ["Die größte Ziffer zur Basis {b} ist {=b-1}; das ist die größte dreistellige Zahl.", "Plus 1 ergibt die kleinste vierstellige Zahl 1000, also {b}³ = {=b*b*b}.", "Zahl = {=b*b*b} − 1 = {x}."])),
    ],
  });

  // ---------- 2) Noktalarla sayma ----------
  const ND = { m: { min: 3, max: 6 }, n: { min: 2, max: 5 } };
  add({
    id: "mat-10-nokta-sayma", topic: "mat-olasilik", grade: 10, level: 2,
    ...K({ ...ND, x: "comb(m, 2) * n + comb(n, 2) * m", d1: "comb(m + n, 3)", d2: "comb(m, 2) * n", d3: "m * n", d4: "comb(m + n, 3) - comb(m, 3)" }, [],
      T("Şekilde birbirine paralel d₁ ve d₂ doğruları üzerinde sırasıyla {m} ve {n} nokta vardır. Köşeleri bu noktalardan seçilen kaç üçgen çizilebilir?",
        "Parallel lines d₁ and d₂ carry {m} and {n} points. How many triangles have all their corners among these points?",
        "Auf den parallelen Geraden d₁ und d₂ liegen {m} bzw. {n} Punkte. Wie viele Dreiecke haben ihre Ecken unter diesen Punkten?"),
      S(["Aynı doğru üzerindeki üç nokta üçgen oluşturmaz; köşelerden ikisi bir doğruda, biri ötekinde olmalı.", "d₁'den 2, d₂'den 1: C({m}, 2) · {n} = {=comb(m,2)*n}; d₂'den 2, d₁'den 1: C({n}, 2) · {m} = {=comb(n,2)*m}.", "Toplam {x}."],
        ["Three points on one line form no triangle; two corners must be on one line and one on the other.", "Two on d₁, one on d₂: C({m}, 2) · {n} = {=comb(m,2)*n}; two on d₂, one on d₁: C({n}, 2) · {m} = {=comb(n,2)*m}.", "Total {x}."],
        ["Drei Punkte auf einer Geraden bilden kein Dreieck; zwei Ecken liegen auf einer, eine auf der anderen Geraden.", "Zwei auf d₁, einer auf d₂: C({m}, 2) · {n} = {=comb(m,2)*n}; zwei auf d₂, einer auf d₁: C({n}, 2) · {m} = {=comb(n,2)*m}.", "Zusammen {x}."])),
    // Kurgular: üçgen sayısı, doğru sayısı, çemberde üçgen, çemberde kiriş, dörtgen sayısı
    scenarios: [
      {},
      K({ ...ND, x: "m * n + 2", d1: "comb(m + n, 2)", d2: "m * n", d3: "comb(m + n, 2) - comb(m, 2)", d4: "m + n" }, [],
        T("Şekilde paralel d₁ ve d₂ doğruları üzerinde sırasıyla {m} ve {n} nokta vardır. Bu noktaların en az ikisinden geçen en çok kaç farklı doğru çizilebilir?",
          "Parallel lines d₁ and d₂ carry {m} and {n} points. At most how many different lines pass through at least two of the points?",
          "Auf den parallelen Geraden d₁ und d₂ liegen {m} bzw. {n} Punkte. Wie viele verschiedene Geraden gehen höchstens durch mindestens zwei der Punkte?"),
        S(["d₁ üzerindeki noktaların hepsi tek doğru (d₁) verir; d₂ için de öyle: 2 doğru.", "Birer nokta d₁'den ve d₂'den seçilirse her seçim ayrı doğrudur: {m} · {n} = {=m*n}.", "Toplam {=m*n} + 2 = {x}."],
          ["All points of d₁ give the single line d₁, and likewise for d₂: 2 lines.", "Choosing one point on each line gives a new line every time: {m} · {n} = {=m*n}.", "Total {=m*n} + 2 = {x}."],
          ["Alle Punkte auf d₁ liefern nur d₁, ebenso für d₂: 2 Geraden.", "Je ein Punkt auf d₁ und d₂ ergibt jedes Mal eine neue Gerade: {m} · {n} = {=m*n}.", "Zusammen {=m*n} + 2 = {x}."])),
      K({ n: { min: 5, max: 10 }, x: "comb(n, 3)", d1: "comb(n, 2)", d2: "n * (n - 1) * (n - 2)", d3: "comb(n, 3) + n", d4: "comb(n, 4)" }, [],
        T("Şekildeki çember üzerinde {n} farklı nokta vardır. Köşeleri bu noktalardan seçilen kaç farklı üçgen çizilebilir?",
          "There are {n} different points on the circle. How many triangles have their corners among these points?",
          "Auf dem Kreis liegen {n} verschiedene Punkte. Wie viele Dreiecke haben ihre Ecken unter diesen Punkten?"),
        S(["Çember üzerindeki herhangi üç nokta doğrusal değildir.", "Her 3'lü seçim bir üçgen verir; sıra önemli değildir.", "C({n}, 3) = {x}."],
          ["No three points on a circle lie on a line.", "Every choice of 3 gives a triangle; order does not matter.", "C({n}, 3) = {x}."],
          ["Keine drei Punkte eines Kreises liegen auf einer Geraden.", "Jede Auswahl von 3 Punkten ergibt ein Dreieck; die Reihenfolge zählt nicht.", "C({n}, 3) = {x}."])),
      K({ n: { min: 5, max: 12 }, x: "comb(n, 2)", d1: "n * (n - 1)", d2: "comb(n, 3)", d3: "n", d4: "comb(n, 2) + n" }, [],
        T("Şekildeki çember üzerinde {n} farklı nokta vardır. Uçları bu noktalar olan kaç farklı kiriş çizilebilir?",
          "There are {n} different points on the circle. How many different chords have both ends among them?",
          "Auf dem Kreis liegen {n} verschiedene Punkte. Wie viele verschiedene Sehnen haben beide Enden unter diesen Punkten?"),
        S(["Bir kiriş iki uç noktayla belirlenir.", "Sıra önemli değildir: iki nokta seçimi.", "C({n}, 2) = {x}."],
          ["A chord is fixed by its two end points.", "Order does not matter: choose two points.", "C({n}, 2) = {x}."],
          ["Eine Sehne ist durch ihre beiden Endpunkte festgelegt.", "Die Reihenfolge zählt nicht: zwei Punkte auswählen.", "C({n}, 2) = {x}."])),
      K({ ...ND, x: "comb(m, 2) * comb(n, 2)", d1: "comb(m + n, 4)", d2: "comb(m, 2) + comb(n, 2)", d3: "m * n", d4: "comb(m, 2) * comb(n, 2) + 1" }, [],
        T("Birbirine paralel iki yolun birinde {m}, ötekinde {n} lamba direği vardır (şekildeki noktalar). Dört direk seçilip aralarına ip gerilerek dörtgen biçimli bir alan çevrilecektir. Kaç farklı dörtgen alan çevrilebilir?",
          "Two parallel roads have {m} and {n} lamp posts (the points in the figure). Four posts are chosen and a rope is stretched between them to fence a four-sided area. How many different four-sided areas are possible?",
          "Zwei parallele Straßen haben {m} bzw. {n} Laternen (die Punkte der Abbildung). Vier Laternen werden gewählt und mit einem Seil zu einer viereckigen Fläche verbunden. Wie viele verschiedene viereckige Flächen sind möglich?"),
        S(["Bir doğrudan üç nokta seçilirse dörtgen oluşmaz; her doğrudan ikişer nokta seçilmeli.", "C({m}, 2) = {=comb(m,2)} ve C({n}, 2) = {=comb(n,2)}.", "{=comb(m,2)} · {=comb(n,2)} = {x}."],
          ["Three points from one line give no quadrilateral; take two points from each line.", "C({m}, 2) = {=comb(m,2)} and C({n}, 2) = {=comb(n,2)}.", "{=comb(m,2)} · {=comb(n,2)} = {x}."],
          ["Drei Punkte von einer Geraden ergeben kein Viereck; man nimmt zwei von jeder Geraden.", "C({m}, 2) = {=comb(m,2)} und C({n}, 2) = {=comb(n,2)}.", "{=comb(m,2)} · {=comb(n,2)} = {x}."])),
    ],
  });
})();
