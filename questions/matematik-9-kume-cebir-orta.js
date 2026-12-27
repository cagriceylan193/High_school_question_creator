// MATEMATİK · 9. sınıf (#306): küme denklemleri, cebirsel gösterimle kısa yol ve örüntüden ispat. Her kalıpta 5 kurgu,
// her kurgunun kendi şekli (açık uçluda kendi parçaları) vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-kume-cebir-orta.js değerleri deneyerek ve sayarak bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const num = (points, answer, text, solution) => ({ kind: "number", points, unit: "", answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const kartlar = (f, s, ad, list, y) => {
    s.add(f.text(26, y + 15, ad + " =", { size: 14, cls: "b" }));
    list.forEach((t, i) => s.add(f.rect(56 + i * 86, y, 76, 30, "obj", 5), f.text(94 + i * 86, y + 15, t, { size: 13 })));
  };
  const sayiDogrusu = (f, s, x0, x1, lo, hi) => (k) => x0 + ((k - lo) * (x1 - x0)) / (hi - lo);

  // ---------- 4) Küme denklemi ----------
  add({
    id: "mat-9-kume-denklem", topic: "mat-kumeler", level: 2,
    ...K({ p: { min: 2, max: 6 }, q: { min: 1, max: 4 }, k: { min: 5, max: 12 }, N: "4 * k + p - q", x: "2 * k + p - q", d1: "k", d2: "3 * k - q", d3: "N - k", d4: "2 * k + p" }, ["k > q", "p != q"],
      T("Venn şemasında A ve B kümelerinin bölgelerindeki eleman sayıları x cinsinden verilmiştir. s(A ∪ B) = {N} olduğuna göre s(A) kaçtır?",
        "The Venn diagram gives the number of elements in each region in terms of x. If n(A ∪ B) = {N}, what is n(A)?",
        "Das Venn-Diagramm gibt die Elementzahl jedes Bereichs mit x an. Wenn |A ∪ B| = {N} ist, wie groß ist |A|?"),
      T(["Toplam: (x + {p}) + (x − {q}) + 2x = {N} → {if:p<q|4x − {=q-p}|4x + {=p-q}} = {N}.", "x = {k}.", "s(A) = (x + {p}) + (x − {q}) = {x}."],
        ["Sum: (x + {p}) + (x − {q}) + 2x = {N}, so {if:p<q|4x − {=q-p}|4x + {=p-q}} = {N}.", "x = {k}.", "n(A) = (x + {p}) + (x − {q}) = {x}."],
        ["Summe: (x + {p}) + (x − {q}) + 2x = {N}, also {if:p<q|4x − {=q-p}|4x + {=p-q}} = {N}.", "x = {k}.", "|A| = (x + {p}) + (x − {q}) = {x}."])),
    scenarios: [
      {},
      K({ p: { min: 3, max: 15 }, d: { min: 2, max: 7 }, q: "p + 2 * d", x: "(p + d) * d", d1: "p + d", d2: "d", d3: "q", d4: "p * q" }, [],
        T("Kartlarda elemanları yazılı A ve B kümeleri eşittir ve y > 0'dır. x · y çarpımı kaçtır?",
          "The sets A and B written on the cards are equal and y > 0. What is x · y?",
          "Die Mengen A und B auf den Karten sind gleich und es gilt y > 0. Wie groß ist x · y?"),
        T(["y > 0 olduğundan x + y > x − y; x + y = {q} ve x − y = {p} olur.", "x = ({q} + {p}) / 2 = {=p+d}, y = {=p+d} − {p} = {d}.", "x · y = {x}."],
          ["Since y > 0, x + y > x − y, so x + y = {q} and x − y = {p}.", "x = ({q} + {p}) / 2 = {=p+d}, y = {d}.", "x · y = {x}."],
          ["Wegen y > 0 ist x + y > x − y, also x + y = {q} und x − y = {p}.", "x = ({q} + {p}) / 2 = {=p+d}, y = {d}.", "x · y = {x}."])),
      K({ a: { min: 1, max: 3 }, p: { min: 4, max: 9 }, m: { min: 3, max: 8 }, e: { min: 1, max: 4 }, x: "p + m", b: "2 * x + e", d1: "2 * x", d2: "x + p", d3: "m + p - 1", d4: "b - m" }, ["a < x + p"],
        T("x bir tam sayı ve 2x < {b} olmak üzere A = [{a}, 2x] ve B = (x + {p}, {b}] aralıkları sayı doğrusunda gösterilmiştir. A ∩ B kümesinde {m} tane tam sayı olduğuna göre x kaçtır?",
          "For an integer x with 2x < {b}, the intervals A = [{a}, 2x] and B = (x + {p}, {b}] are shown. If A ∩ B contains {m} integers, what is x?",
          "Für eine ganze Zahl x mit 2x < {b} sind A = [{a}, 2x] und B = (x + {p}, {b}] dargestellt. Enthält A ∩ B genau {m} ganze Zahlen, wie groß ist x?"),
        T(["A ∩ B = (x + {p}, 2x].", "Bu aralıktaki tam sayı sayısı 2x − (x + {p}) = x − {p} olur.", "x − {p} = {m} → x = {x}."],
          ["A ∩ B = (x + {p}, 2x].", "It contains 2x − (x + {p}) = x − {p} integers.", "x − {p} = {m}, so x = {x}."],
          ["A ∩ B = (x + {p}, 2x].", "Darin liegen 2x − (x + {p}) = x − {p} ganze Zahlen.", "x − {p} = {m}, also x = {x}."])),
      K({ p: { min: 1, max: 4 }, q: { min: 1, max: 4 }, r: { min: 1, max: 4 }, s: { min: 1, max: 4 }, t: { min: 1, max: 4 }, u: { min: 1, max: 4 }, k: { min: 3, max: 9 }, N: "4 * k + p + q + r + s + t + u", x: "k + q + s + t + u", d1: "k + q", d2: "k", d3: "k + q + s + t", d4: "k + q + u" }, [],
        T("A, B ve C kümelerinin Venn şemasında bölgelerdeki eleman sayıları yazılmıştır. s(A ∪ B ∪ C) = {N} olduğuna göre s(C) kaçtır?",
          "The Venn diagram of A, B and C shows the number of elements in each region. If n(A ∪ B ∪ C) = {N}, what is n(C)?",
          "Das Venn-Diagramm von A, B und C zeigt die Elementzahl je Bereich. Wenn |A ∪ B ∪ C| = {N} ist, wie groß ist |C|?"),
        T(["Yedi bölgenin toplamı: 4x + {=p+q+r+s+t+u} = {N} → x = {k}.", "C'deki dört bölge: x + {q}, {s}, {t} ve {u}.", "s(C) = {=k+q} + {s} + {t} + {u} = {x}."],
          ["The seven regions: 4x + {=p+q+r+s+t+u} = {N}, so x = {k}.", "C has four regions: x + {q}, {s}, {t}, {u}.", "n(C) = {=k+q} + {s} + {t} + {u} = {x}."],
          ["Sieben Bereiche: 4x + {=p+q+r+s+t+u} = {N}, also x = {k}.", "C hat vier Bereiche: x + {q}, {s}, {t}, {u}.", "|C| = {=k+q} + {s} + {t} + {u} = {x}."])),
      K({ p: { min: 3, max: 9 }, q: { min: 2, max: 8 }, r: { min: 4, max: 9 }, s: { min: 2, max: 6 }, t: { min: 2, max: 5 }, P: "p + q + r", Q: "s + t", z: "P - Q", x: "z + P", d1: "z", d2: "z + Q", d3: "2 * z + P", d4: "P + Q" }, ["P - Q >= 2"],
        T("İki sınıfın satranç ve dama sevme durumu tablodaki gibidir (her öğrenci bir sütunda sayılmıştır). İki sınıfın mevcudu eşit olduğuna göre her sınıfta kaç öğrenci vardır?",
          "The table shows who likes chess and checkers in two classes (each student is counted in exactly one column). The classes are equally large. How many students are in each?",
          "Die Tabelle zeigt, wer in zwei Klassen Schach und Dame mag (jeder Schüler steht in genau einer Spalte). Beide Klassen sind gleich groß. Wie viele Schüler hat jede?"),
        T(["9A: x + {p} + {q} + {r} = x + {P}; 9B: 2x + {s} + {t} = 2x + {Q}.", "x + {P} = 2x + {Q} → x = {z}.", "Mevcut: {z} + {P} = {x}."],
          ["9A: x + {P}; 9B: 2x + {Q}.", "x + {P} = 2x + {Q}, so x = {z}.", "Class size: {z} + {P} = {x}."],
          ["9A: x + {P}; 9B: 2x + {Q}.", "x + {P} = 2x + {Q}, also x = {z}.", "Klassengröße: {z} + {P} = {x}."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 172);
      s.add(f.rect(6, 6, 308, 160, "ln"), f.circle(122, 90, 66, "ghost"), f.circle(198, 90, 66, "ghost"));
      s.add(f.text(70, 20, "A", { size: 14, cls: "b" }), f.text(250, 20, "B", { size: 14, cls: "b" }), f.text(86, 90, "x + " + v.p, { size: 12 }), f.text(160, 90, "x − " + v.q, { size: 12 }), f.text(234, 90, "2x", { size: 12 }));
      return s; },
    (v, f) => { const s = f.svg(320, 108); kartlar(f, s, "A", ["x + y", f.n(v.p)], 16); kartlar(f, s, "B", [f.n(v.q), "x − y"], 62); return s; },
    (v, f) => { const lo = v.a - 3, hi = v.b + 3, s = f.svg(320, 108), X = sayiDogrusu(f, null, 20, 300, lo, hi);
      s.add(f.line(8, 78, 312, 78, "thin"));
      s.add(f.line(X(v.a), 50, X(2 * v.x), 50, "ln thick"), f.circle(X(v.a), 50, 4.5, "dot"), f.circle(X(2 * v.x), 50, 4.5, "dot"), f.text(X(v.a) - 14, 50, "A", { size: 13, cls: "b" }));
      s.add(f.line(X(v.x + v.p), 24, X(v.b), 24, "ln thick"), f.circle(X(v.x + v.p), 24, 4.5, "obj"), f.circle(X(v.b), 24, 4.5, "dot"), f.text(X(v.x + v.p) - 14, 24, "B", { size: 13, cls: "b" }));
      s.add(f.line(X(v.a), 54, X(v.a), 82, "guide"), f.line(X(v.x + v.p), 28, X(v.x + v.p), 82, "guide"), f.line(X(2 * v.x), 54, X(2 * v.x), 82, "guide"), f.line(X(v.b), 28, X(v.b), 82, "guide"));
      s.add(f.text(X(v.a), 96, f.n(v.a), { size: 11 }), f.text(X(v.x + v.p) - 6, 96, "x + " + v.p, { size: 11 }), f.text(X(2 * v.x), 96, "2x", { size: 11 }), f.text(X(v.b), 9, f.n(v.b), { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 232);
      s.add(f.circle(122, 92, 72, "ghost"), f.circle(198, 92, 72, "ghost"), f.circle(160, 152, 72, "ghost"));
      s.add(f.text(50, 30, "A", { size: 14, cls: "b" }), f.text(270, 30, "B", { size: 14, cls: "b" }), f.text(236, 204, "C", { size: 14, cls: "b" }));
      [[92, 76, "x + " + v.p], [228, 76, "2x"], [160, 190, "x + " + v.q], [160, 60, f.n(v.r)], [112, 134, f.n(v.s)], [208, 134, f.n(v.t)], [160, 110, f.n(v.u)]].forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12 })));
      return s; },
    (v, f) => { const s = f.svg(320, 140);
      s.add(f.table(6, 8, [50, 64, 64, 64, 64], 30, [[L(f, "sınıf", "class", "Klasse"), "S", "D", "S + D", "—"], ["9A", "x", f.n(v.p), f.n(v.q), f.n(v.r)], ["9B", "2x", f.n(v.s), f.n(v.t), "0"]]));
      s.add(f.text(160, 114, L(f, "S: yalnız satranç, D: yalnız dama", "S: chess only, D: checkers only", "S: nur Schach, D: nur Dame"), { size: 11 }), f.text(160, 130, L(f, "S + D: ikisi, —: hiçbiri", "S + D: both, —: neither", "S + D: beide, —: keines"), { size: 11 }));
      return s; },
  ]);

  // ---------- 5) Cebirsel gösterim ----------
  const karoAdim = (f, s, n, x0, yb, k) => { for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) if (!(i === n && j === n)) s.add(f.rect(x0 + i * k, yb - (j + 1) * k, k - 1, k - 1, "obj", 1)); };
  add({
    id: "mat-9-cebir-gosterim", topic: "mat-cebir", level: 2,
    ...K({ n: { min: 6, max: 34 }, N: "n * (n + 2)", x: "n", d1: "n + 1", d2: "n + 2", d3: "n - 1", d4: "2 * n" }, [],
      T("Şekildeki örüntüde n. adımda, kenarı (n + 1) karo olan bir karenin sağ üst köşesindeki karo eksiktir. {N} karodan oluşan adım kaçıncı adımdır?",
        "In the pattern, step n is a square of side n + 1 tiles with the top-right tile missing. Which step consists of {N} tiles?",
        "Im Muster ist Schritt n ein Quadrat mit Seite n + 1 Kacheln, dem die Kachel rechts oben fehlt. Welcher Schritt besteht aus {N} Kacheln?"),
      T(["n. adımda (n + 1)² − 1 = n(n + 2) karo vardır.", "(n + 1)² = {N} + 1 = {=N+1}.", "n + 1 = {=n+1} → n = {x}."],
        ["Step n has (n + 1)² − 1 = n(n + 2) tiles.", "(n + 1)² = {N} + 1 = {=N+1}.", "n + 1 = {=n+1}, so n = {x}."],
        ["Schritt n hat (n + 1)² − 1 = n(n + 2) Kacheln.", "(n + 1)² = {N} + 1 = {=N+1}.", "n + 1 = {=n+1}, also n = {x}."])),
    scenarios: [
      {},
      K({ a: { min: 21, max: 60 }, b: { min: 5, max: 40 }, S: "a + b", D: "a * a - b * b", x: "a", d1: "a - b", d2: "b", d3: "floor(S / 2)", d4: "floor(D / 2)" }, ["a - b >= 3", "a - b <= 15"],
        T("Kare biçimli iki tarlanın kenar uzunlukları toplamı {S} m, alanları farkı {D} m²'dir (şekil). Büyük tarlanın bir kenarı kaç metredir?",
          "Two square fields have side lengths adding to {S} m and areas differing by {D} m² (figure). How long is the side of the larger field, in m?",
          "Zwei quadratische Felder haben zusammen die Seitenlänge {S} m, ihre Flächen unterscheiden sich um {D} m² (Abbildung). Wie lang ist die Seite des größeren Feldes (m)?"),
        T(["a² − b² = (a − b)(a + b) = {D} ve a + b = {S}.", "a − b = {D} / {S} = {=a-b}.", "a = ({S} + {=a-b}) / 2 = {x}."],
          ["a² − b² = (a − b)(a + b) = {D} with a + b = {S}.", "a − b = {D} / {S} = {=a-b}.", "a = ({S} + {=a-b}) / 2 = {x}."],
          ["a² − b² = (a − b)(a + b) = {D} und a + b = {S}.", "a − b = {D} / {S} = {=a-b}.", "a = ({S} + {=a-b}) / 2 = {x}."])),
      K({ h: { min: 3, max: 12 }, a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, c: { min: 2, max: 9 }, W: "a + b + c", Tp: "h * W", x: "h * b", d1: "h", d2: "floor(Tp / 3)", d3: "h * (a + c)", d4: "h * a" }, ["a != b", "c != b"],
        T("Yükseklikleri eşit üç dikdörtgenin genişlikleri {a} dm, {b} dm ve {c} dm'dir (şekil). Üçünün alanları toplamı {Tp} dm² olduğuna göre ortadaki dikdörtgenin alanı kaç dm²'dir?",
          "Three rectangles of equal height have widths {a} dm, {b} dm and {c} dm (figure). Their total area is {Tp} dm². What is the area of the middle one, in dm²?",
          "Drei gleich hohe Rechtecke sind {a} dm, {b} dm und {c} dm breit (Abbildung). Zusammen haben sie {Tp} dm². Wie groß ist das mittlere (dm²)?"),
        T(["Ortak yükseklik h: h · {a} + h · {b} + h · {c} = h · ({a} + {b} + {c}) = {Tp}.", "h = {Tp} / {W} = {h} dm.", "Ortadaki alan {h} · {b} = {x} dm²."],
          ["Common height h: h · ({a} + {b} + {c}) = {Tp}.", "h = {Tp} / {W} = {h} dm.", "Middle area {h} · {b} = {x} dm²."],
          ["Gemeinsame Höhe h: h · ({a} + {b} + {c}) = {Tp}.", "h = {Tp} / {W} = {h} dm.", "Mittlere Fläche {h} · {b} = {x} dm²."])),
      K({ c: { min: 5, max: 14 }, k: { min: 2, max: 4 }, x: "c * (k - 1) * (k - 1)", d1: "c * (k - 1)", d2: "(k - 1) * (k - 1)", d3: "c * k * k", d4: "c * k" }, [],
        T("Sayılar 1'den başlayarak her satırda {c} sayı olacak biçimde yazılmıştır. Tablonun herhangi bir {k} × {k} karesinde sağ üst köşe ile sol alt köşenin çarpımından, sol üst ile sağ alt köşenin çarpımı çıkarılırsa sonuç kaç olur?",
          "Numbers from 1 are written with {c} numbers per row. In any {k} × {k} square, the product of the top-right and bottom-left corners minus that of the top-left and bottom-right corners is what?",
          "Ab 1 stehen die Zahlen mit {c} Zahlen je Zeile. In einem beliebigen {k} × {k}-Quadrat: Produkt rechts oben mal links unten minus Produkt links oben mal rechts unten ergibt?"),
        T(["Sol üst köşe n ise köşeler n, n + {=k-1}, n + {=(k-1)*c}, n + {=(k-1)*c+k-1} olur.", "Fark (n + {=k-1})(n + {=(k-1)*c}) − n(n + {=(k-1)*c+k-1}) = {=k-1} · {=(k-1)*c}.", "Sonuç n'den bağımsız olarak {x}."],
          ["With top-left n the corners are n, n + {=k-1}, n + {=(k-1)*c}, n + {=(k-1)*c+k-1}.", "Difference = {=k-1} · {=(k-1)*c}.", "Independent of n: {x}."],
          ["Mit n oben links: n, n + {=k-1}, n + {=(k-1)*c}, n + {=(k-1)*c+k-1}.", "Differenz = {=k-1} · {=(k-1)*c}.", "Unabhängig von n: {x}."])),
      K({ y: { min: 3, max: 12 }, dd: { min: 2, max: 8 }, h: { min: 3, max: 10 }, S: "2 * h * (2 * y + dd)", x: "y + dd", d1: "y", d2: "2 * y + dd", d3: "floor(S / (4 * h))", d4: "y + 2 * dd" }, [],
        T("Taban ayrıtları x cm ve (x + {dd}) cm, yüksekliği {h} cm olan dikdörtgenler prizması biçimli bir kutunun dört yan yüzünün alanları toplamı {S} cm²'dir. Büyük taban ayrıtı kaç cm'dir?",
          "A rectangular box has base edges x cm and (x + {dd}) cm and height {h} cm. Its four side faces total {S} cm². What is the longer base edge, in cm?",
          "Ein Quader hat die Grundkanten x cm und (x + {dd}) cm und die Höhe {h} cm. Die vier Seitenflächen sind zusammen {S} cm². Wie lang ist die längere Grundkante (cm)?"),
        T(["Yan alan: 2 · {h} · (x + x + {dd}) = {S}.", "2x + {dd} = {=S/(2*h)} → x = {y}.", "Büyük ayrıt: {y} + {dd} = {x} cm."],
          ["Lateral area: 2 · {h} · (2x + {dd}) = {S}.", "2x + {dd} = {=S/(2*h)}, so x = {y}.", "Longer edge: {y} + {dd} = {x} cm."],
          ["Mantel: 2 · {h} · (2x + {dd}) = {S}.", "2x + {dd} = {=S/(2*h)}, also x = {y}.", "Längere Kante: {y} + {dd} = {x} cm."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 116), k = 16; [[1, 22], [2, 100], [3, 200]].forEach(([n, x0]) => { karoAdim(f, s, n, x0, 86, k); s.add(f.text(x0 + (k * (n + 1)) / 2, 104, L(f, n + ". adım", "step " + n, "Schritt " + n), { size: 12 })); }); return s; },
    (v, f) => { const k = 130 / v.a, s = f.svg(320, 164), yb = 140;
      s.add(f.rect(30, yb - v.a * k, v.a * k, v.a * k, "obj"), f.rect(200, yb - v.b * k, v.b * k, v.b * k, "liq"), f.text(30 + (v.a * k) / 2, yb + 14, "a", { size: 13, cls: "b" }), f.text(200 + (v.b * k) / 2, yb + 14, "b", { size: 13, cls: "b" }));
      return s; },
    (v, f) => { const s = f.svg(320, 130), k = 270 / v.W; let x = 30;
      [v.a, v.b, v.c].forEach((w, i) => { s.add(f.rect(x, 24, w * k, 70, i === 1 ? "liq" : "obj"), f.text(x + (w * k) / 2, 110, w + " dm", { size: 12 })); x += w * k; });
      s.add(f.text(16, 59, "h", { size: 14, cls: "b" }));
      return s; },
    (v, f) => { const cw = 300 / v.c, s = f.svg(320, 4 * 26 + 12);
      for (let r = 0; r < 4; r++) for (let c = 0; c < v.c; c++) { const i = r * v.c + c + 1, ic = c >= 1 && c < 1 + v.k && r < v.k; s.add(f.rect(10 + c * cw, 6 + r * 26, cw - 2, 24, ic ? "liq" : "obj", 3), f.text(10 + c * cw + cw / 2 - 1, 18 + r * 26, f.n(i), { size: 10 })); }
      return s; },
    (v, f) => { const s = f.svg(320, 172), x0 = 74, y0 = 140, w = 130, h = 80, dx = 50, dy = -34;
      s.add(f.poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 - h], [x0, y0 - h]], "liq"), f.poly([[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 - h + dy], [x0 + w, y0 - h]], "obj"), f.poly([[x0, y0 - h], [x0 + w, y0 - h], [x0 + w + dx, y0 - h + dy], [x0 + dx, y0 - h + dy]], "obj"));
      s.add(f.text(x0 + w / 2, y0 + 16, "x + " + v.dd + " cm", { size: 12 }), f.text(x0 + w + dx / 2 + 16, y0 + dy / 2 + 8, "x cm", { size: 12 }), f.text(x0 - 26, y0 - h / 2, v.h + " cm", { size: 12 }));
      return s; },
  ]);

  // ---------- 6) Açık uçlu: örüntüden kural ve ispat ----------
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const rub = (tr, en, de) => [tr, en, de];
  const takP = [
    num(1, "5 * c0", ["Merkezdeki sayı {c0} ise artı biçimindeki beş sayının toplamı kaçtır?", "If the centre number is {c0}, what is the sum of the five numbers in the plus shape?", "Ist die Mitte {c0}, wie groß ist die Summe der fünf Zahlen im Kreuz?"], ["({c0} − 7) + ({c0} − 1) + {c0} + ({c0} + 1) + ({c0} + 7) = {=5*c0}.", "({c0} − 7) + ({c0} − 1) + {c0} + ({c0} + 1) + ({c0} + 7) = {=5*c0}.", "({c0} − 7) + ({c0} − 1) + {c0} + ({c0} + 1) + ({c0} + 7) = {=5*c0}."]),
    num(2, "c1", ["Toplam {=5*c1} olan artı şeklinin merkezindeki sayı kaçtır?", "A plus shape has sum {=5*c1}. What is its centre number?", "Ein Kreuz hat die Summe {=5*c1}. Welche Zahl steht in der Mitte?"], ["Toplam 5 · merkez olduğundan merkez {=5*c1} / 5 = {c1}.", "Sum = 5 · centre, so centre = {=5*c1} / 5 = {c1}.", "Summe = 5 · Mitte, also Mitte = {=5*c1} / 5 = {c1}."]),
    num(2, "c2 + 7", ["Toplamı {=5*c2} olan artı şeklindeki en büyük sayı kaçtır?", "What is the largest number in the plus shape with sum {=5*c2}?", "Wie groß ist die größte Zahl im Kreuz mit Summe {=5*c2}?"], ["Merkez {c2}; en büyük sayı alttaki {c2} + 7 = {=c2+7}.", "Centre {c2}; the largest is below: {c2} + 7 = {=c2+7}.", "Mitte {c2}; die größte steht darunter: {=c2+7}."]),
    metin(["Artı şeklindeki beş sayının toplamının, merkezdeki sayı ne olursa olsun, merkezin 5 katı olduğunu gösteriniz.", "Show that the sum of the five numbers in the plus shape is always 5 times the centre number.", "Zeige, dass die Summe der fünf Zahlen im Kreuz immer das Fünffache der Mitte ist."],
      ["Merkez n olsun. Üstteki n − 7, alttaki n + 7, soldaki n − 1, sağdaki n + 1'dir. Toplam (n − 7) + (n − 1) + n + (n + 1) + (n + 7) = 5n olur; −7, +7 ve −1, +1 terimleri birbirini götürür.", "Let n be the centre. The others are n − 7, n + 7, n − 1, n + 1. Sum = 5n since ±7 and ±1 cancel.", "Mitte n. Die anderen sind n − 7, n + 7, n − 1, n + 1. Summe = 5n, da sich ±7 und ±1 aufheben."],
      [rub("Komşu sayıları n cinsinden doğru yazar.", "Writes the neighbours correctly in terms of n.", "Schreibt die Nachbarn richtig mit n."), rub("Toplamı 5n olarak sadeleştirir ve sonucun her n için geçerli olduğunu belirtir.", "Simplifies to 5n and states it holds for every n.", "Vereinfacht zu 5n und sagt, dass es für jedes n gilt.")]),
  ];
  const masaP = [
    num(1, "2 * s * n0 + 2", ["Uç uca birleştirilen {n0} masanın çevresine kaç sandalye konur?", "How many chairs fit around {n0} tables joined end to end?", "Wie viele Stühle passen um {n0} aneinandergestellte Tische?"], ["Her masanın iki uzun kenarında {=2*s} sandalye, iki uçta 2 sandalye: {=2*s} · {n0} + 2 = {=2*s*n0+2}.", "Each table gives {=2*s} side chairs plus 2 at the ends: {=2*s} · {n0} + 2 = {=2*s*n0+2}.", "Je Tisch {=2*s} Seitenstühle und 2 an den Enden: {=2*s} · {n0} + 2 = {=2*s*n0+2}."]),
    num(2, "n1", ["{=2*s*n1+2} sandalyelik bir yemek için kaç masa uç uca birleştirilmelidir?", "How many tables must be joined to seat {=2*s*n1+2} guests?", "Wie viele Tische braucht man für {=2*s*n1+2} Gäste?"], ["{=2*s} · n + 2 = {=2*s*n1+2} → n = {n1}.", "{=2*s} · n + 2 = {=2*s*n1+2}, so n = {n1}.", "{=2*s} · n + 2 = {=2*s*n1+2}, also n = {n1}."]),
    num(2, "2 * (n0 - 1)", ["{n0} masa ayrı ayrı durursa, birleştirilmiş duruma göre kaç fazla sandalye konabilir?", "If the {n0} tables stand apart, how many more chairs fit than when joined?", "Wie viele Stühle mehr passen, wenn die {n0} Tische einzeln stehen?"], ["Ayrı: {n0} · {=2*s+2} = {=n0*(2*s+2)}; birleşik: {=2*s*n0+2}. Fark {=2*(n0-1)}.", "Apart {=n0*(2*s+2)}, joined {=2*s*n0+2}; difference {=2*(n0-1)}.", "Einzeln {=n0*(2*s+2)}, verbunden {=2*s*n0+2}; Differenz {=2*(n0-1)}."]),
    metin(["n masa uç uca birleştirildiğinde sandalye sayısının {=2*s}n + 2 olduğunu şekle dayanarak açıklayınız.", "Using the figure, explain why n joined tables seat {=2*s}n + 2 chairs.", "Erkläre mit der Abbildung, warum n verbundene Tische {=2*s}n + 2 Stühle haben."],
      ["Her masanın iki uzun kenarında {s} sandalye vardır: n masada {=2*s}n. Birleşik sıranın yalnız iki ucunda birer sandalye kalır: + 2. Ek yerlerindeki uç sandalyeler kaybolur.", "Each table has {s} chairs on each long side, {=2*s}n in total; only the two ends of the row add 1 chair each.", "Jeder Tisch hat {s} Stühle je Längsseite, insgesamt {=2*s}n; nur die beiden Enden der Reihe liefern je einen Stuhl."],
      [rub("Uzun kenarlardaki {=2*s}n sandalyeyi açıklar.", "Explains the {=2*s}n side chairs.", "Erklärt die {=2*s}n Seitenstühle."), rub("Uçlardaki 2 sandalyeyi ve ek yerlerindeki kaybı açıklar.", "Explains the 2 end chairs and the lost ones at joints.", "Erklärt die 2 Endstühle und die verlorenen an den Fugen.")]),
  ];
  const piraP = [
    num(1, "2 * k0 - 1", ["{k0}. katmanda kaç karo vardır?", "How many tiles are in layer {k0}?", "Wie viele Kacheln hat Schicht {k0}?"], ["k. katmanda 2k − 1 karo vardır: 2 · {k0} − 1 = {=2*k0-1}.", "Layer k has 2k − 1 tiles: {=2*k0-1}.", "Schicht k hat 2k − 1 Kacheln: {=2*k0-1}."]),
    num(2, "k1 * k1", ["İlk {k1} katmanda toplam kaç karo vardır?", "How many tiles are in the first {k1} layers in total?", "Wie viele Kacheln haben die ersten {k1} Schichten zusammen?"], ["1 + 3 + … + (2 · {k1} − 1) = {k1}² = {=k1*k1}.", "1 + 3 + … + (2 · {k1} − 1) = {k1}² = {=k1*k1}.", "1 + 3 + … + (2 · {k1} − 1) = {k1}² = {=k1*k1}."]),
    num(2, "k2", ["{=k2*k2} karoyla kaç katman tamamlanır?", "How many layers can be completed with {=k2*k2} tiles?", "Wie viele Schichten lassen sich mit {=k2*k2} Kacheln fertigstellen?"], ["n² = {=k2*k2} → n = {k2}.", "n² = {=k2*k2}, so n = {k2}.", "n² = {=k2*k2}, also n = {k2}."]),
    metin(["İlk n tek sayının toplamının n² olduğunu şekildeki karo düzenine dayanarak açıklayınız.", "Use the tile arrangement to explain why the first n odd numbers add up to n².", "Erkläre mit der Kachelanordnung, warum die ersten n ungeraden Zahlen n² ergeben."],
      ["Her katman, bir önceki karenin üst ve sağ kenarına eklenen L biçimidir ve kenarı 1 artırır. k. katmanda k + (k − 1) = 2k − 1 karo vardır; n katman sonunda kenarı n olan kare oluşur, alanı n²'dir.", "Each layer is an L-shape added to the top and right of the previous square and grows the side by 1. Layer k has 2k − 1 tiles; after n layers the square has side n, so n² tiles.", "Jede Schicht ist ein L oben und rechts am vorigen Quadrat und vergrößert die Seite um 1. Schicht k hat 2k − 1 Kacheln; nach n Schichten entsteht ein Quadrat der Seite n mit n² Kacheln."],
      [rub("Her katmanın 2k − 1 karodan oluştuğunu açıklar.", "Explains that each layer has 2k − 1 tiles.", "Erklärt 2k − 1 Kacheln je Schicht."), rub("n katmanın kenarı n olan kare oluşturduğunu ve toplamın n² olduğunu belirtir.", "States that n layers form a square of side n, total n².", "Sagt, dass n Schichten ein Quadrat der Seite n bilden, Summe n².")]),
  ];
  const sayiP = [
    num(1, "m * x0 + m * p", ["Tutulan sayı {x0} ise ikinci işlemden sonra elde edilen sayı kaçtır?", "If the chosen number is {x0}, what is the result after the second operation?", "Ist die gedachte Zahl {x0}, was ergibt sich nach der zweiten Operation?"], ["{x0} · {m} = {=m*x0}; {=m*x0} + {=m*p} = {=m*x0+m*p}.", "{x0} · {m} = {=m*x0}; {=m*x0} + {=m*p} = {=m*x0+m*p}.", "{x0} · {m} = {=m*x0}; {=m*x0} + {=m*p} = {=m*x0+m*p}."]),
    num(1, "p", ["Aynı sayı için oyunun sonucu kaçtır?", "What is the final result for the same number?", "Welches Endergebnis erhält man für dieselbe Zahl?"], ["{=m*x0+m*p} / {m} = {=x0+p}; {=x0+p} − {x0} = {p}.", "{=m*x0+m*p} / {m} = {=x0+p}; {=x0+p} − {x0} = {p}.", "{=m*x0+m*p} / {m} = {=x0+p}; {=x0+p} − {x0} = {p}."]),
    num(2, "p + dd", ["Son adımda tutulan sayıdan {dd} eksiği çıkarılırsa sonuç kaç olur?", "If the last step subtracts {dd} less than the chosen number, what is the result?", "Wird im letzten Schritt um {dd} weniger als die gedachte Zahl abgezogen, was kommt heraus?"], ["(x + {p}) − (x − {dd}) = {=p+dd}.", "(x + {p}) − (x − {dd}) = {=p+dd}.", "(x + {p}) − (x − {dd}) = {=p+dd}."]),
    metin(["Oyunun sonucunun tutulan sayıya bağlı olmadığını cebirsel olarak gösteriniz.", "Show algebraically that the result does not depend on the chosen number.", "Zeige algebraisch, dass das Ergebnis nicht von der gedachten Zahl abhängt."],
      ["Tutulan sayı x olsun: {m}x, sonra {m}x + {=m*p} = {m}(x + {p}); {m} ile bölünce x + {p}; x çıkarılınca {p} kalır. x sadeleştiği için sonuç her sayıda aynıdır.", "Let the number be x: {m}x, then {m}x + {=m*p} = {m}(x + {p}); divided by {m} gives x + {p}; minus x leaves {p}.", "Zahl x: {m}x, dann {m}x + {=m*p} = {m}(x + {p}); durch {m} ergibt x + {p}; minus x bleibt {p}."],
      [rub("İşlemleri x ile adım adım yazar.", "Writes each step with x.", "Schreibt jeden Schritt mit x."), rub("x'in sadeleştiğini göstererek sonucun her x için {p} olduğunu belirtir.", "Shows x cancels, so the result is {p} for every x.", "Zeigt, dass x wegfällt: stets {p}.")]),
  ];
  const tekP = [
    num(1, "3 * t0 + 6", ["En küçüğü {t0} olan ardışık üç tek sayının toplamı kaçtır?", "What is the sum of three consecutive odd numbers whose smallest is {t0}?", "Wie groß ist die Summe dreier aufeinanderfolgender ungerader Zahlen, deren kleinste {t0} ist?"], ["{t0} + {=t0+2} + {=t0+4} = {=3*t0+6}.", "{t0} + {=t0+2} + {=t0+4} = {=3*t0+6}.", "{t0} + {=t0+2} + {=t0+4} = {=3*t0+6}."]),
    num(2, "t1 + 4", ["Toplamı {=3*t1+6} olan ardışık üç tek sayının en büyüğü kaçtır?", "Three consecutive odd numbers add to {=3*t1+6}. What is the largest?", "Drei aufeinanderfolgende ungerade Zahlen ergeben {=3*t1+6}. Wie groß ist die größte?"], ["Ortadaki sayı {=3*t1+6} / 3 = {=t1+2}; en büyüğü {=t1+4}.", "Middle number {=3*t1+6} / 3 = {=t1+2}; largest {=t1+4}.", "Mitte {=3*t1+6} / 3 = {=t1+2}; größte {=t1+4}."]),
    num(2, "5 * t2 + 20", ["En küçüğü {t2} olan ardışık beş tek sayının toplamı kaçtır?", "What is the sum of five consecutive odd numbers starting at {t2}?", "Wie groß ist die Summe von fünf aufeinanderfolgenden ungeraden Zahlen ab {t2}?"], ["Ortadaki {=t2+4}; toplam 5 · {=t2+4} = {=5*t2+20}.", "Middle {=t2+4}; sum 5 · {=t2+4} = {=5*t2+20}.", "Mitte {=t2+4}; Summe 5 · {=t2+4} = {=5*t2+20}."]),
    metin(["Ardışık üç tek sayının toplamının her zaman 3'ün katı olan bir tek sayı olduğunu gösteriniz.", "Show that the sum of three consecutive odd numbers is always an odd multiple of 3.", "Zeige, dass die Summe dreier aufeinanderfolgender ungerader Zahlen stets ein ungerades Vielfaches von 3 ist."],
      ["Sayılar 2n − 1, 2n + 1 ve 2n + 3 olsun. Toplam 6n + 3 = 3(2n + 1) olur. 3 ile 2n + 1 tek sayılarının çarpımıdır; dolayısıyla 3'ün katı ve tektir.", "Let the numbers be 2n − 1, 2n + 1, 2n + 3. The sum is 6n + 3 = 3(2n + 1), a product of two odd numbers: an odd multiple of 3.", "Zahlen 2n − 1, 2n + 1, 2n + 3. Summe 6n + 3 = 3(2n + 1), Produkt zweier ungerader Zahlen: ungerades Vielfaches von 3."],
      [rub("Tek sayıları n cinsinden doğru yazar.", "Writes the odd numbers correctly with n.", "Schreibt die ungeraden Zahlen richtig mit n."), rub("Toplamı 3(2n + 1) biçimine getirip iki özelliği gerekçelendirir.", "Writes the sum as 3(2n + 1) and justifies both properties.", "Schreibt 3(2n + 1) und begründet beide Eigenschaften.")]),
  ];
  const ORNT = [
    { vars: { c0: { values: [9, 10, 11, 12, 13, 16, 17, 18, 19, 20] }, c1: { values: [9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 23, 24] }, c2: { values: [9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 23, 24] } }, where: ["c0 != c1", "c1 != c2"], parts: takP,
      text: gir("Şekildeki takvimde artı biçiminde beş sayı işaretlenmiştir. Bu biçim takvimde istenen yere kaydırılabilir.", "A plus shape of five numbers is marked in the calendar. It can be moved anywhere in the calendar.", "Im Kalender ist ein Kreuz aus fünf Zahlen markiert. Man kann es beliebig verschieben."),
      figure: (v, f) => { const s = f.svg(320, 180); for (let d = 1; d <= 31; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), ic = [9, 15, 16, 17, 23].includes(d); s.add(f.rect(20 + c * 40, 8 + r * 33, 37, 30, ic ? "liq" : "obj", 4), f.text(38.5 + c * 40, 23 + r * 33, f.n(d), { size: 12 })); } return s; } },
    { vars: { s: { min: 2, max: 3 }, n0: { min: 3, max: 9 }, n1: { min: 10, max: 25 } }, parts: masaP,
      text: gir("Her uzun kenarında {s} kişi oturabilen dikdörtgen masalar uç uca birleştiriliyor; sıranın iki ucuna da birer sandalye konuyor.", "Rectangular tables seating {s} people along each long side are joined end to end; one chair is put at each end of the row.", "Rechteckige Tische mit {s} Plätzen je Längsseite werden aneinandergestellt; an jedes Ende kommt ein Stuhl."),
      figure: (v, f) => { const s = f.svg(320, 108), n = 3, w = 70, x0 = 55; for (let i = 0; i < n; i++) { s.add(f.rect(x0 + i * w, 36, w - 2, 36, "obj", 3)); for (let j = 0; j < v.s; j++) { const x = x0 + i * w + ((j + 0.5) * w) / v.s; s.add(f.circle(x, 22, 8, "liq"), f.circle(x, 86, 8, "liq")); } } s.add(f.circle(x0 - 14, 54, 8, "liq"), f.circle(x0 + n * w + 12, 54, 8, "liq")); return s; } },
    { vars: { k0: { min: 7, max: 30 }, k1: { min: 8, max: 15 }, k2: { min: 9, max: 20 } }, parts: piraP,
      text: gir("Bir zeminde kare karolar şekildeki gibi L biçiminde katmanlar hâlinde döşeniyor; 1. katman tek karodur.", "Square tiles are laid in L-shaped layers as shown; layer 1 is a single tile.", "Quadratische Kacheln werden wie abgebildet in L-Schichten gelegt; Schicht 1 ist eine Kachel."),
      figure: (v, f) => { const s = f.svg(320, 146), k = 30; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const kat = Math.max(i, j) + 1; s.add(f.rect(100 + i * k, 12 + (3 - j) * k, k - 2, k - 2, kat % 2 ? "liq" : "obj", 2), f.text(100 + i * k + 14, 12 + (3 - j) * k + 14, f.n(kat), { size: 11 })); } return s; } },
    { vars: { m: { min: 2, max: 6 }, p: { min: 3, max: 9 }, x0: { min: 4, max: 15 }, dd: { min: 2, max: 5 } }, parts: sayiP,
      text: gir("Bir sayı tutma oyununda oyuncu, tuttuğu sayıyı {m} ile çarpar, sonuca {=m*p} ekler, bulduğunu {m} sayısına böler ve tuttuğu sayıyı çıkarır.", "In a guessing game a player multiplies a chosen number by {m}, adds {=m*p}, divides by {m} and subtracts the chosen number.", "In einem Zahlenspiel wird die gedachte Zahl mit {m} multipliziert, {=m*p} addiert, durch {m} geteilt und die gedachte Zahl abgezogen."),
      figure: (v, f) => { const s = f.svg(320, 88), ad = ["× " + v.m, "+ " + v.m * v.p, "÷ " + v.m, "− x"]; s.add(f.text(14, 44, "x", { size: 15, cls: "b" })); ad.forEach((t, i) => { const x = 34 + i * 72; s.add(f.arrow(x - 12, 44, x - 1, 44, "ln", 6), f.rect(x, 26, 58, 36, "obj", 7), f.text(x + 29, 44, t, { size: 13, cls: "b" })); }); return s; } },
    { vars: { t0: { values: [7, 9, 11, 13, 15, 17, 19, 21, 23] }, t1: { values: [9, 11, 13, 15, 17, 19, 25, 27] }, t2: { values: [3, 5, 7, 9, 11, 13] } }, parts: tekP,
      text: gir("Sayı şeridinde ardışık tek sayılar yan yana yazılmıştır; art arda gelen kutular ardışık tek sayılardır.", "A number strip lists consecutive odd numbers; adjacent boxes hold consecutive odd numbers.", "Auf einem Zahlenstreifen stehen aufeinanderfolgende ungerade Zahlen nebeneinander."),
      figure: (v, f) => { const s = f.svg(320, 60); ["2n − 1", "2n + 1", "2n + 3", "2n + 5", "2n + 7"].forEach((t, i) => s.add(f.rect(12 + i * 60, 14, 56, 32, "obj", 5), f.text(40 + i * 60, 30, t, { size: 12 }))); return s; } },
  ];
  // son kurgunun şekli (n cinsinden) kuralı ele verir: düz sayılarla çizilir
  ORNT[4].figure = (v, f) => { const s = f.svg(320, 60); [0, 1, 2, 3, 4].forEach((i) => s.add(f.rect(12 + i * 60, 14, 56, 32, "obj", 5), f.text(40 + i * 60, 30, i < 3 ? f.n(v.t0 + 2 * i) : "…", { size: 13 }))); return s; };
  QB.add({ id: "yazili-mat-9-oruntu-ispat", subject: "matematik", type: "yazili", grade: 9, level: 3, topic: "mat-cebir", skills: ["model", "hesap", "gerekce"], parts: ORNT[0].parts, scenarios: ORNT });
})();
