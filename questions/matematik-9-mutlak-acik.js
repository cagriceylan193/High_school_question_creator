// MATEMATİK · 9. sınıf, mutlak değer (açık uçlu, #306): kareli şehirde blok uzaklığı, eksi sıcaklıklarda fark,
// fiyat değişimlerinde net ve toplam hareket, ekmek ağırlıklarında ortalama mutlak sapma, iki deponun teslim bölgeleri.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-mutlak-acik.js adım adım sayarak bağımsız çözer.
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
  const { L3 } = QB.ORTAK;
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // sayı doğrusu: noktalar = [[değer, üst yazı, cls]]; değerin kendisi alta yazılır
  const dogru = (f, lo, hi, noktalar, birim) => {
    const s = f.svg(320, 100), X = (v) => 24 + (264 * (v - lo)) / (hi - lo), y = 62;
    s.add(f.arrow(10, y, 310, y, "thin", 7));
    if (birim) s.add(f.text(308, y + 30, birim, { size: 11, cls: "mut", a: "end" }));
    noktalar.forEach(([v, ust, cls, alt]) => {
      s.add(f.line(X(v), y - 6, X(v), y + 6, "ln"), f.circle(X(v), y, 4.5, cls || "dot"));
      if (ust) s.add(f.text(X(v), y - 14, ust, { size: 12, cls: "b", halo: true }));
      s.add(f.text(X(v), y + 20, alt == null ? f.n(v) : alt, { size: 11, halo: true }));
    });
    return s;
  };
  // kırık çizgi grafiği: sol altta başlangıç, eksen adları, noktalar [[x, y]]
  const kirik = (f, pts, xr, yr, o) => {
    const s = f.svg(320, 196), x0 = 44, y0 = 160, W = 250, H = 132, X = (x) => x0 + (W * (x - xr[0])) / (xr[1] - xr[0]), Y = (y) => y0 - (H * (y - yr[0])) / (yr[1] - yr[0]);
    s.add(f.arrow(x0 - 6, y0, x0 + W + 14, y0, "thin", 7), f.arrow(x0, y0 + 6, x0, y0 - H - 16, "thin", 7));
    s.add(f.text(x0 + W + 12, y0 + 24, o.xad, { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, y0 - H - 14, o.yad, { size: 11, a: "start", cls: "mut" }));
    s.add(f.polyline(pts.map(([x, y]) => [X(x), Y(y)]), "plot"));
    (o.xt || []).forEach(([x, t]) => s.add(f.line(X(x), y0 - 4, X(x), y0 + 4, "ln"), f.text(X(x), y0 + 16, t, { size: 11, halo: true })));
    (o.yt || []).forEach(([y, t]) => s.add(f.line(x0 - 4, Y(y), x0 + 4, Y(y), "ln"), f.text(x0 - 8, Y(y) + 4, t, { size: 11, a: "end", halo: true })));
    (o.kesik || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash")));
    (o.et || []).forEach(([x, y, t]) => s.add(f.text(X(x), Y(y), t, { size: 12, cls: "b", halo: true })));
    return s;
  };
  // iki sütunlu bilgi kutusu (tablo)
  const bilgi = (f, satir, gen) => { const s = f.svg(320, 18 + 28 * satir.length); s.add(f.table(10, 8, gen || [170, 130], 28, satir)); return s; };

  const SEKIL = {

  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const eks = (f, n) => (n < 0 ? "−" + f.n(-n) : f.n(n));
  const D5 = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
  const AC = [
    // --- 1) kareli şehirde blok uzaklığı ---
    {
      vars: { x1: { min: 0, max: 3 }, y1: { min: 0, max: 3 }, x2: { min: 5, max: 9 }, y2: { min: 4, max: 7 }, x3: { min: 1, max: 8 }, y3: { min: 1, max: 7 },
        dAB: "abs(x1 - x2) + abs(y1 - y2)", dAC: "abs(x1 - x3) + abs(y1 - y3)", dBC: "abs(x2 - x3) + abs(y2 - y3)" },
      where: ["dAB + dBC > dAC", "x3 != x2", "y3 != y2", "dAC > 0"],
      text: gir("Bir şehirde sokaklar kareli bir ızgara oluşturuyor ve yalnız sokaklar boyunca yürünebiliyor. Bir haritada ev A({x1}, {y1}), kütüphane B({x2}, {y2}), park C({x3}, {y3}) noktalarındadır (birim: blok). İki nokta arasındaki en kısa yürüme yolu |x farkı| + |y farkı| bloktur.",
        "In a city the streets form a square grid and one can only walk along them. On a map the home is at A({x1}, {y1}), the library at B({x2}, {y2}) and the park at C({x3}, {y3}) (unit: blocks). The shortest walk between two points is |difference of x| + |difference of y| blocks.",
        "In einer Stadt bilden die Straßen ein Quadratgitter; man geht nur entlang der Straßen. Auf einer Karte liegen das Haus in A({x1}, {y1}), die Bibliothek in B({x2}, {y2}) und der Park in C({x3}, {y3}) (Einheit: Blocks). Der kürzeste Fußweg zwischen zwei Punkten ist |x-Differenz| + |y-Differenz| Blocks."),
      figure: (v, f) => { const s = f.svg(320, 190), u = 26, X = (x) => 30 + u * x, Y = (y) => 176 - 20 * y; for (let i = 0; i <= 10; i++) s.add(f.line(X(i), Y(0), X(i), Y(8), "grid")); for (let j = 0; j <= 8; j++) s.add(f.line(X(0), Y(j), X(10), Y(j), "grid")); [[v.x1, v.y1, "A"], [v.x2, v.y2, "B"], [v.x3, v.y3, "C"]].forEach(([x, y, t]) => s.add(f.circle(X(x), Y(y), 5, "dot"), f.text(X(x) + 9, Y(y) - 7, t, { size: 13, cls: "b", halo: true }))); return s; },
      parts: [
        say(2, "dAB", ["Evden kütüphaneye en kısa yol kaç bloktur?", "How many blocks is the shortest walk from home to the library?", "Wie viele Blocks ist der kürzeste Weg vom Haus zur Bibliothek?"],
          ["|{x1} − {x2}| + |{y1} − {y2}| = {=abs(x1-x2)} + {=abs(y1-y2)} = {dAB}.", "|{x1} − {x2}| + |{y1} − {y2}| = {=abs(x1-x2)} + {=abs(y1-y2)} = {dAB}.", "|{x1} − {x2}| + |{y1} − {y2}| = {=abs(x1-x2)} + {=abs(y1-y2)} = {dAB}."]),
        say(2, "dAC", ["Evden parka en kısa yol kaç bloktur?", "How many blocks is the shortest walk from home to the park?", "Wie viele Blocks ist der kürzeste Weg vom Haus zum Park?"],
          ["|{x1} − {x3}| + |{y1} − {y3}| = {dAC}.", "|{x1} − {x3}| + |{y1} − {y3}| = {dAC}.", "|{x1} − {x3}| + |{y1} − {y3}| = {dAC}."]),
        say(2, "dAB + dBC", ["Evden önce kütüphaneye, oradan parka giden biri en az kaç blok yürür?", "Someone walks from home to the library and then to the park. What is the least number of blocks?", "Jemand geht vom Haus zur Bibliothek und dann zum Park. Wie viele Blocks mindestens?"],
          ["{dAB} + (|{x2} − {x3}| + |{y2} − {y3}|) = {dAB} + {dBC} = {=dAB+dBC}.", "{dAB} + (|{x2} − {x3}| + |{y2} − {y3}|) = {dAB} + {dBC} = {=dAB+dBC}.", "{dAB} + (|{x2} − {x3}| + |{y2} − {y3}|) = {dAB} + {dBC} = {=dAB+dBC}."],
          { partial: [{ points: 1, text: L3("Bir farkın işaretini alıp mutlak değeri unutur.", "Keeps the sign of a difference and forgets the absolute value.", "Vergisst bei einer Differenz den Betrag.") }] }),
        say(2, "dAB + dBC - dAC", ["Kütüphaneye uğramak, evden doğrudan parka gitmeye göre kaç blok fazla yürütür?", "How many extra blocks does the detour via the library cost compared with walking straight to the park?", "Wie viele Blocks mehr kostet der Umweg über die Bibliothek?"],
          ["{=dAB+dBC} − {dAC} = {=dAB+dBC-dAC}.", "{=dAB+dBC} − {dAC} = {=dAB+dBC-dAC}.", "{=dAB+dBC} − {dAC} = {=dAB+dBC-dAC}."]),
        yazi(["Blok uzaklığı hesaplanırken farkların neden mutlak değeri alınır? A'dan B'ye ve B'den A'ya uzaklıkları karşılaştırarak açıklayınız.", "Why are absolute values of the differences used for block distance? Explain by comparing the distance from A to B and from B to A.", "Warum nimmt man bei der Blockdistanz die Beträge der Differenzen? Vergleiche A nach B und B nach A."],
          ["Uzaklık yürünen blok sayısıdır ve negatif olamaz; yön önemli değildir. {x1} − {x2} farkı negatif çıkar ama {=abs(x1-x2)} blok yürünür. A'dan B'ye ve B'den A'ya hesapta farkların işaretleri değişir, mutlak değerleri değişmez; bu yüzden iki uzaklık da {dAB} bloktur.", "Distance counts walked blocks and cannot be negative; direction does not matter. {x1} − {x2} is negative, yet {=abs(x1-x2)} blocks are walked. From A to B and from B to A the signs of the differences change but their absolute values do not, so both distances are {dAB} blocks.", "Die Entfernung zählt gegangene Blocks und ist nie negativ; die Richtung spielt keine Rolle. {x1} − {x2} ist negativ, gegangen werden aber {=abs(x1-x2)} Blocks. Von A nach B und zurück ändern sich die Vorzeichen, nicht die Beträge; beide Entfernungen sind {dAB} Blocks."],
          [["Uzaklığın negatif olamayacağını belirtir.", "States that distance cannot be negative.", "Nennt, dass Entfernungen nicht negativ sind."], ["İki yönde aynı sonucu gösterir.", "Shows the same result both ways.", "Zeigt das gleiche Ergebnis in beide Richtungen."]]),
      ],
    },
    // --- 2) eksi sıcaklıklarda fark ---
    {
      vars: { a: { min: 2, max: 14 }, b: { min: 3, max: 18 }, c: { min: 2, max: 14 }, d: { min: 3, max: 18 }, e: { min: 2, max: 6 } },
      where: ["a != c", "a + b != c + d"],
      text: gir("Kış aylarında bir günde X şehrinde en düşük sıcaklık −{a} °C, en yüksek sıcaklık {b} °C; Y şehrinde en düşük sıcaklık −{c} °C, en yüksek sıcaklık {d} °C olarak ölçülmüştür.",
        "On a winter day town X had a low of −{a} °C and a high of {b} °C; town Y had a low of −{c} °C and a high of {d} °C.",
        "An einem Wintertag hatte Stadt X ein Minimum von −{a} °C und ein Maximum von {b} °C; Stadt Y ein Minimum von −{c} °C und ein Maximum von {d} °C."),
      figure: (v, f) => { const s = f.svg(320, 196), lo = -Math.max(v.a, v.c) - 3, hi = Math.max(v.b, v.d) + 3, Y = (t) => 178 - (160 * (t - lo)) / (hi - lo); [[90, v.a, v.b, "X"], [230, v.c, v.d, "Y"]].forEach(([x, m, M, ad]) => { s.add(f.rect(x - 8, Y(hi), 16, Y(lo) - Y(hi), "obj"), f.rect(x - 8, Y(M), 16, Y(-m) - Y(M), "liq"), f.rect(x - 8, Y(hi), 16, Y(lo) - Y(hi), "ln"), f.text(x + 14, Y(M) + 4, f.n(M) + " °C", { size: 11, a: "start" }), f.text(x + 14, Y(-m) + 4, "−" + f.n(m) + " °C", { size: 11, a: "start" }), f.text(x, 194, ad, { size: 12, cls: "b" })); }); s.add(f.line(40, Y(0), 300, Y(0), "dash"), f.text(36, Y(0) + 4, "0", { size: 11, a: "end" })); return s; },
      parts: [
        say(2, "a + b", ["X şehrinde en yüksek ile en düşük sıcaklık arasındaki fark kaç °C'dir?", "What is the difference between the high and the low in X, in °C?", "Wie groß ist der Unterschied zwischen Maximum und Minimum in X (°C)?"],
          ["|{b} − (−{a})| = {b} + {a} = {=a+b}.", "|{b} − (−{a})| = {b} + {a} = {=a+b}.", "|{b} − (−{a})| = {b} + {a} = {=a+b}."],
          { partial: [{ points: 1, text: L3("{b} − {a} olarak hesaplar.", "Computes {b} − {a} instead.", "Rechnet {b} − {a}.") }] }),
        say(2, "c + d", ["Y şehrinde bu fark kaç °C'dir?", "What is this difference in Y, in °C?", "Wie groß ist dieser Unterschied in Y?"],
          ["|{d} − (−{c})| = {=c+d}.", "|{d} − (−{c})| = {=c+d}.", "|{d} − (−{c})| = {=c+d}."]),
        say(2, "abs(a - c)", ["İki şehrin en düşük sıcaklıkları arasındaki fark kaç °C'dir?", "What is the difference between the two towns' lows, in °C?", "Wie groß ist der Unterschied zwischen den beiden Minima?"],
          ["|−{a} − (−{c})| = |{=c-a}| = {=abs(a-c)}.", "|−{a} − (−{c})| = |{=c-a}| = {=abs(a-c)}.", "|−{a} − (−{c})| = |{=c-a}| = {=abs(a-c)}."]),
        say(2, "a + e + b", ["Ertesi gün X'te en yüksek sıcaklık aynı kalıyor, en düşük sıcaklık ise {e} °C daha düşüyor. Fark kaç °C olur?", "Next day the high in X stays the same and the low drops by {e} °C. What is the difference now?", "Am nächsten Tag bleibt das Maximum in X gleich, das Minimum sinkt um {e} °C. Wie groß ist der Unterschied jetzt?"],
          ["Yeni en düşük −{=a+e} °C: |{b} − (−{=a+e})| = {=a+e+b}.", "New low −{=a+e} °C: |{b} − (−{=a+e})| = {=a+e+b}.", "Neues Minimum −{=a+e} °C: |{b} − (−{=a+e})| = {=a+e+b}."]),
        yazi(["−{a} °C ile {b} °C arasındaki farkın neden {b} − {a} değil de {b} + {a} olduğunu sayı doğrusu üzerinde açıklayınız.", "Explain on the number line why the difference between −{a} °C and {b} °C is {b} + {a} and not {b} − {a}.", "Erkläre am Zahlenstrahl, warum der Unterschied zwischen −{a} °C und {b} °C {b} + {a} und nicht {b} − {a} ist."],
          ["Fark, iki sayının sayı doğrusundaki uzaklığıdır: |{b} − (−{a})|. −{a} noktasından 0'a {a} birim, 0'dan {b} noktasına {b} birim vardır; toplam {=a+b} birimdir. {b} − {a} yazmak, −{a} sayısını {a} gibi, yani 0'ın aynı tarafındaymış gibi almaktır.", "The difference is the distance between the numbers on the number line: |{b} − (−{a})|. From −{a} to 0 is {a} units and from 0 to {b} is {b} units, {=a+b} in all. Writing {b} − {a} treats −{a} as {a}, as if it were on the same side of 0.", "Der Unterschied ist der Abstand am Zahlenstrahl: |{b} − (−{a})|. Von −{a} bis 0 sind es {a}, von 0 bis {b} sind es {b} Einheiten, zusammen {=a+b}. {b} − {a} behandelt −{a} wie {a}, also als läge es auf derselben Seite von 0."],
          [["Farkı sayı doğrusunda uzaklık olarak yorumlar.", "Interprets the difference as distance on the number line.", "Deutet den Unterschied als Abstand."], ["0'ın iki yanındaki uzaklıkları toplar.", "Adds the distances on both sides of 0.", "Addiert die Abstände auf beiden Seiten von 0."]]),
      ],
    },
    // --- 3) fiyat değişimlerinde net ve toplam hareket ---
    {
      vars: Object.assign(Object.fromEntries([1, 2, 3, 4, 5].map((i) => ["d" + i, { values: D5 }])), { P: { min: 40, max: 90 }, k: { min: 2, max: 4 },
        net: "d1 + d2 + d3 + d4 + d5", top: "abs(d1) + abs(d2) + abs(d3) + abs(d4) + abs(d5)", enb: "max(abs(d1), max(abs(d2), max(abs(d3), max(abs(d4), abs(d5)))))",
        say: "if(abs(d1) >= k, 1, 0) + if(abs(d2) >= k, 1, 0) + if(abs(d3) >= k, 1, 0) + if(abs(d4) >= k, 1, 0) + if(abs(d5) >= k, 1, 0)" }),
      where: ["min(d1, min(d2, min(d3, min(d4, d5)))) < 0", "max(d1, max(d2, max(d3, max(d4, d5)))) > 0", "top > abs(net)", "say >= 1", "say <= 4"],
      text: gir("Bir pazarda bir kilogram domatesin fiyatı pazartesi {P} TL'dir. Tabloda, sonraki beş günde fiyatın bir önceki güne göre kaç TL değiştiği verilmiştir (+ artış, − azalış).",
        "At a market a kilogram of tomatoes costs {P} TL on Monday. The table shows by how many TL the price changed each day for the next five days (+ rise, − fall).",
        "Auf einem Markt kostet ein Kilo Tomaten am Montag {P} TL. Die Tabelle zeigt die Preisänderung in TL an den nächsten fünf Tagen (+ Anstieg, − Rückgang)."),
      figure: (v, f) => { const s = f.svg(320, 76), sg = (n) => (n > 0 ? "+" + f.n(n) : "−" + f.n(-n)); s.add(f.table(6, 8, [88, 44, 44, 44, 44, 44], 28, [[L(f, "Gün", "Day", "Tag"), L(f, "Sa", "Tue", "Di"), L(f, "Ça", "Wed", "Mi"), L(f, "Pe", "Thu", "Do"), L(f, "Cu", "Fri", "Fr"), L(f, "Ct", "Sat", "Sa")], [L(f, "Değişim", "Change", "Änderung"), ...[1, 2, 3, 4, 5].map((i) => sg(v["d" + i]))]])); return s; },
      parts: [
        say(2, "P + net", ["Cumartesi günü domatesin kilogram fiyatı kaç TL olur?", "What is the price per kilogram on Saturday, in TL?", "Wie viel kostet ein Kilo am Samstag (TL)?"],
          ["Değişimlerin toplamı {if:net < 0|−{=0-net}|{net}}: {P} {if:net < 0|− {=0-net}|+ {net}} = {=P+net}.", "The changes add up to {if:net < 0|−{=0-net}|{net}}: {P} {if:net < 0|− {=0-net}|+ {net}} = {=P+net}.", "Die Änderungen ergeben {if:net < 0|−{=0-net}|{net}}: {P} {if:net < 0|− {=0-net}|+ {net}} = {=P+net}."]),
        say(2, "top", ["Fiyat beş günde toplam kaç TL yukarı ya da aşağı hareket etmiştir?", "By how many TL in total did the price move up or down over the five days?", "Um wie viele TL hat sich der Preis in fünf Tagen insgesamt nach oben oder unten bewegt?"],
          ["Değişimlerin mutlak değerleri toplanır: {top}.", "Add the absolute values of the changes: {top}.", "Beträge der Änderungen addieren: {top}."],
          { partial: [{ points: 1, text: L3("Net değişimi verir.", "Gives the net change instead.", "Gibt die Nettoänderung an.") }] }),
        say(2, "enb", ["Bir günde en büyük değişim (artış ya da azalış) kaç TL olmuştur?", "What was the largest change in one day (rise or fall), in TL?", "Wie groß war die größte Tagesänderung (Anstieg oder Rückgang)?"],
          ["Mutlak değerlerin en büyüğü: {enb}.", "The largest absolute value: {enb}.", "Der größte Betrag: {enb}."]),
        say(2, "say", ["Kaç günde fiyat en az {k} TL değişmiştir?", "On how many days did the price change by at least {k} TL?", "An wie vielen Tagen änderte sich der Preis um mindestens {k} TL?"],
          ["|değişim| ≥ {k} olan günler: {say}.", "Days with |change| ≥ {k}: {say}.", "Tage mit |Änderung| ≥ {k}: {say}."]),
        yazi(["Beş günlük toplam hareket ({top} TL) neden fiyattaki net değişimden ({=abs(net)} TL) büyüktür? Açıklayınız.", "Why is the total movement over five days ({top} TL) larger than the net change in price ({=abs(net)} TL)? Explain.", "Warum ist die Gesamtbewegung in fünf Tagen ({top} TL) größer als die Nettoänderung ({=abs(net)} TL)? Erkläre."],
          ["Net değişimde artışlar ve azalışlar birbirini götürür; toplam harekette ise her değişim yönüne bakılmaksızın mutlak değeriyle eklenir. Aynı haftada hem artış hem azalış olduğu için artı ve eksi değerler net toplamda birbirini kısmen yok eder, toplam harekette etmez. Genel olarak |d₁ + … + d₅| ≤ |d₁| + … + |d₅| olur.", "In the net change rises and falls cancel; in the total movement each change is added with its absolute value, regardless of direction. Because the week had both rises and falls, plus and minus partly cancel in the net sum but not in the total movement. In general |d₁ + … + d₅| ≤ |d₁| + … + |d₅|.", "In der Nettoänderung heben sich Anstiege und Rückgänge teilweise auf; in der Gesamtbewegung zählt jede Änderung mit ihrem Betrag. Da es Anstiege und Rückgänge gab, heben sich Plus und Minus nur in der Nettosumme auf. Allgemein gilt |d₁ + … + d₅| ≤ |d₁| + … + |d₅|."],
          [["Artı ve eksi değişimlerin net toplamda birbirini götürdüğünü belirtir.", "States that rises and falls cancel in the net sum.", "Nennt das Aufheben in der Nettosumme."], ["Toplam harekette mutlak değerin kullanıldığını açıklar.", "Explains that the total uses absolute values.", "Erklärt die Beträge in der Gesamtbewegung."]]),
      ],
    },
    // --- 4) ortalama mutlak sapma ---
    {
      vars: Object.assign(Object.fromEntries([1, 2, 3, 4].map((i) => ["e" + i, { min: -6, max: 6 }])), { m: { min: 240, max: 260 }, e5: "0 - e1 - e2 - e3 - e4",
        top: "abs(e1) + abs(e2) + abs(e3) + abs(e4) + abs(e5)", yak: "if(abs(e1) <= 2, 1, 0) + if(abs(e2) <= 2, 1, 0) + if(abs(e3) <= 2, 1, 0) + if(abs(e4) <= 2, 1, 0) + if(abs(e5) <= 2, 1, 0)" }),
      where: ["abs(e5) <= 8", "top >= 10", "yak >= 1", "yak <= 4"],
      text: gir("Bir fırında rastgele seçilen beş ekmeğin ağırlıkları tartılıyor: {=m+e1}, {=m+e2}, {=m+e3}, {=m+e4} ve {=m+e5} gram. Fırın, ekmeklerin ortalamadan ne kadar saptığını ortalama mutlak sapmayla izliyor.",
        "A bakery weighs five randomly chosen loaves: {=m+e1}, {=m+e2}, {=m+e3}, {=m+e4} and {=m+e5} grams. It tracks how far the loaves deviate from the mean with the mean absolute deviation.",
        "Eine Bäckerei wiegt fünf zufällig gewählte Brote: {=m+e1}, {=m+e2}, {=m+e3}, {=m+e4} und {=m+e5} Gramm. Sie misst die Abweichung vom Mittelwert mit der mittleren absoluten Abweichung."),
      figure: (v, f) => { const s = f.svg(320, 96), X = (w) => 20 + (280 * (w - v.m + 10)) / 20; s.add(f.arrow(10, 60, 310, 60, "thin", 7), f.line(X(v.m), 30, X(v.m), 70, "dash"), f.text(X(v.m), 24, L(f, "ortalama?", "mean?", "Mittel?"), { size: 11, cls: "mut" })); const kat = {}; [1, 2, 3, 4, 5].forEach((i) => { const w = v.m + v["e" + i]; kat[w] = (kat[w] || 0) + 1; s.add(f.circle(X(w), 60 - 12 * (kat[w] - 1), 5, "dot")); }); s.add(f.text(X(v.m - 10), 82, f.n(v.m - 10), { size: 11 }), f.text(X(v.m + 10), 82, f.n(v.m + 10), { size: 11 }), f.text(310, 48, "g", { size: 11, cls: "mut", a: "end" })); return s; },
      parts: [
        say(2, "m", ["Beş ekmeğin ortalama ağırlığı kaç gramdır?", "What is the mean weight of the five loaves in grams?", "Wie groß ist das mittlere Gewicht der fünf Brote (g)?"],
          ["Toplam {=5*m}; {=5*m} / 5 = {m}.", "Total {=5*m}; {=5*m} / 5 = {m}.", "Summe {=5*m}; {=5*m} / 5 = {m}."]),
        say(2, "top", ["Ekmeklerin ortalamadan mutlak sapmalarının toplamı kaç gramdır?", "What is the sum of the absolute deviations from the mean, in grams?", "Wie groß ist die Summe der absoluten Abweichungen vom Mittelwert (g)?"],
          ["|{=m+e1} − {m}| + … + |{=m+e5} − {m}| = {top}.", "|{=m+e1} − {m}| + … + |{=m+e5} − {m}| = {top}.", "|{=m+e1} − {m}| + … + |{=m+e5} − {m}| = {top}."]),
        say(2, "top / 5", ["Ortalama mutlak sapma kaç gramdır?", "What is the mean absolute deviation in grams?", "Wie groß ist die mittlere absolute Abweichung (g)?"],
          ["{top} / 5 = {=top/5}.", "{top} / 5 = {=top/5}.", "{top} / 5 = {=top/5}."],
          { partial: [{ points: 1, text: L3("Sapmaları mutlak değersiz toplar.", "Adds the deviations without absolute values.", "Addiert die Abweichungen ohne Betrag.") }] }),
        say(2, "yak", ["Kaç ekmeğin ağırlığı ortalamadan en çok 2 gram farklıdır?", "How many loaves differ from the mean by at most 2 grams?", "Wie viele Brote weichen höchstens 2 g vom Mittelwert ab?"],
          ["|ağırlık − {m}| ≤ 2 olan ekmekler: {yak}.", "Loaves with |weight − {m}| ≤ 2: {yak}.", "Brote mit |Gewicht − {m}| ≤ 2: {yak}."]),
        yazi(["Bir çalışan sapmaların ortalamasını mutlak değer almadan hesaplıyor ve sonucu 0 buluyor. Bu sonucun nedenini ve neden yanıltıcı olduğunu açıklayınız.", "A worker averages the deviations without absolute values and gets 0. Explain why, and why this is misleading.", "Jemand mittelt die Abweichungen ohne Betrag und erhält 0. Erkläre warum und warum das irreführt."],
          ["Ortalamanın tanımı gereği ortalamadan büyük ekmeklerin fazlalıkları ile küçük ekmeklerin eksiklikleri birbirine eşittir; işaretli sapmaların toplamı her zaman 0 olur. Bu sonuç, ekmekler arasında hiç fark yokmuş gibi yanlış bir izlenim verir. Mutlak değer alınınca her sapma pozitif sayılır ve gerçek dağılım görülür: ortalama mutlak sapma {=top/5} gramdır.", "By the definition of the mean, the excess of heavier loaves equals the shortfall of lighter ones, so signed deviations always add to 0. That suggests, wrongly, that the loaves do not differ. With absolute values every deviation counts as positive and the real spread shows: the mean absolute deviation is {=top/5} g.", "Nach Definition des Mittelwerts gleichen sich Überschüsse und Fehlmengen aus; die Summe der vorzeichenbehafteten Abweichungen ist immer 0. Das täuscht vor, es gäbe keine Unterschiede. Mit Beträgen zählt jede Abweichung positiv, die echte Streuung wird sichtbar: {=top/5} g."],
          [["İşaretli sapmaların toplamının 0 olduğunu gerekçelendirir.", "Justifies that signed deviations sum to 0.", "Begründet die Summe 0."], ["Mutlak değerin yayılımı gösterdiğini açıklar.", "Explains that absolute values show the spread.", "Erklärt, dass Beträge die Streuung zeigen."]]),
      ],
    },
    // --- 5) iki deponun teslim bölgeleri ---
    {
      vars: { a: { min: 8, max: 20 }, r1: { min: 3, max: 8 }, g: { min: 4, max: 12 }, r2: { min: 3, max: 8 }, c: "a + g",
        ort: "min(a + r1, c + r2) - max(a - r1, c - r2)" },
      where: ["ort > 0", "g > abs(r1 - r2)", "a > r1"],
      text: gir("Düz bir yol üzerinde iki kargo deposu var: birincisi {a}. kilometrede, ikincisi {c}. kilometrede. Birinci deponun drone'ları |x − {a}| ≤ {r1}, ikinci deponunkiler |x − {c}| ≤ {r2} koşulunu sağlayan x. kilometrelere teslimat yapabiliyor.",
        "Two parcel depots stand on a straight road, one at kilometre {a} and one at kilometre {c}. Drones from the first depot deliver to the kilometres x with |x − {a}| ≤ {r1}, those from the second to the x with |x − {c}| ≤ {r2}.",
        "An einer geraden Straße liegen zwei Paketlager bei Kilometer {a} und {c}. Drohnen des ersten liefern zu den Kilometern x mit |x − {a}| ≤ {r1}, die des zweiten zu x mit |x − {c}| ≤ {r2}."),
      figure: (v, f) => { const lo = v.a - v.r1 - 2, hi = v.c + v.r2 + 2, X = (x) => 20 + (280 * (x - lo)) / (hi - lo), s = f.svg(320, 110); s.add(f.arrow(10, 78, 310, 78, "thin", 7), f.rect(X(v.a - v.r1), 30, X(v.a + v.r1) - X(v.a - v.r1), 14, "liq"), f.rect(X(v.c - v.r2), 50, X(v.c + v.r2) - X(v.c - v.r2), 14, "liq2"), f.circle(X(v.a), 78, 5, "dot"), f.circle(X(v.c), 78, 5, "dot"), f.text(X(v.a), 98, f.n(v.a), { size: 11 }), f.text(X(v.c), 98, f.n(v.c), { size: 11 }), f.text(X(v.a), 24, "1", { size: 12, cls: "b" }), f.text(X(v.c + v.r2) + 10, 62, "2", { size: 12, cls: "b", a: "start" }), f.text(306, 104, "km", { size: 11, cls: "mut", a: "end" })); return s; },
      parts: [
        say(2, "2 * r1 + 1", ["Birinci depo kaç tam sayı kilometreye teslimat yapabilir?", "To how many whole-number kilometres can the first depot deliver?", "Zu wie vielen ganzzahligen Kilometern kann das erste Lager liefern?"],
          ["|x − {a}| ≤ {r1} ⇔ {=a-r1} ≤ x ≤ {=a+r1}: {=2*r1+1} değer.", "|x − {a}| ≤ {r1} ⇔ {=a-r1} ≤ x ≤ {=a+r1}: {=2*r1+1} values.", "|x − {a}| ≤ {r1} ⇔ {=a-r1} ≤ x ≤ {=a+r1}: {=2*r1+1} Werte."],
          { partial: [{ points: 1, text: L3("Aralığı doğru yazar ama uç noktaları saymaz.", "Writes the interval but omits the end points.", "Schreibt das Intervall, zählt die Enden aber nicht.") }] }),
        say(2, "ort", ["Her iki deponun da teslimat yapabildiği yol parçası kaç km uzunluğundadır?", "How long, in km, is the stretch that both depots can serve?", "Wie lang ist das Straßenstück, das beide Lager beliefern können (km)?"],
          ["Aralıklar [{=a-r1}, {=a+r1}] ve [{=c-r2}, {=c+r2}]; ortak kısım [{=max(a-r1,c-r2)}, {=min(a+r1,c+r2)}], uzunluğu {ort}.", "Intervals [{=a-r1}, {=a+r1}] and [{=c-r2}, {=c+r2}]; common part [{=max(a-r1,c-r2)}, {=min(a+r1,c+r2)}], length {ort}.", "Intervalle [{=a-r1}, {=a+r1}] und [{=c-r2}, {=c+r2}]; Schnitt [{=max(a-r1,c-r2)}, {=min(a+r1,c+r2)}], Länge {ort}."]),
        say(2, "2 * r1 + 2 * r2 - ort", ["En az bir deponun teslimat yapabildiği yolun toplam uzunluğu kaç km'dir?", "What is the total length of road that at least one depot can serve, in km?", "Wie lang ist die Straße insgesamt, die mindestens ein Lager beliefert (km)?"],
          ["{=2*r1} + {=2*r2} − {ort} = {=2*r1+2*r2-ort}.", "{=2*r1} + {=2*r2} − {ort} = {=2*r1+2*r2-ort}.", "{=2*r1} + {=2*r2} − {ort} = {=2*r1+2*r2-ort}."]),
        say(2, "ort + 1", ["Her iki deponun da teslimat yapabildiği kaç tam sayı kilometre vardır?", "How many whole-number kilometres can both depots serve?", "Wie viele ganzzahlige Kilometer können beide Lager beliefern?"],
          ["{=max(a-r1,c-r2)} ile {=min(a+r1,c+r2)} arasındaki tam sayılar: {=ort+1}.", "Integers from {=max(a-r1,c-r2)} to {=min(a+r1,c+r2)}: {=ort+1}.", "Ganze Zahlen von {=max(a-r1,c-r2)} bis {=min(a+r1,c+r2)}: {=ort+1}."]),
        yazi(["|x − {a}| ≤ {r1} eşitsizliğinin yol üzerinde ne anlama geldiğini uzaklık kavramıyla açıklayınız.", "Explain, using distance, what |x − {a}| ≤ {r1} means on the road.", "Erkläre mit dem Abstandsbegriff, was |x − {a}| ≤ {r1} auf der Straße bedeutet."],
          ["|x − {a}|, x. kilometrenin depoya olan uzaklığıdır. Eşitsizlik, depoya en çok {r1} km uzaklıktaki noktaları, yani deponun {r1} km gerisinden {r1} km ilerisine kadar olan yolu anlatır: {=a-r1} ≤ x ≤ {=a+r1}. Bu, merkezi {a}, yarı uzunluğu {r1} olan bir kapalı aralıktır.", "|x − {a}| is the distance from kilometre x to the depot. The inequality describes the points at most {r1} km from the depot, from {r1} km behind it to {r1} km ahead: {=a-r1} ≤ x ≤ {=a+r1}. It is a closed interval with centre {a} and half-length {r1}.", "|x − {a}| ist der Abstand von Kilometer x zum Lager. Die Ungleichung beschreibt alle Punkte höchstens {r1} km vom Lager entfernt, von {r1} km davor bis {r1} km dahinter: {=a-r1} ≤ x ≤ {=a+r1}. Ein abgeschlossenes Intervall mit Mitte {a} und halber Länge {r1}."],
          [["Mutlak değeri depoya uzaklık olarak yorumlar.", "Interprets the absolute value as distance to the depot.", "Deutet den Betrag als Abstand zum Lager."], ["Eşitsizliği aralık olarak yazar.", "Writes the inequality as an interval.", "Schreibt die Ungleichung als Intervall."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-mutlak-model", topic: "mat-mutlak", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
