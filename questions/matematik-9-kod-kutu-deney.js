// MATEMATİK · 9. sınıf (Maarif MAT.9.5 algoritma ve bilişim; MAT.9.6 istatistiksel araştırma; MAT.9.7 veriden olasılığa):
// sözde kod, şifreleme ve çizgede en kısa yol; kutu grafiği, çeyrekler açıklığı ve histogram; deneysel ve teorik olasılık
// (şekilli). Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-kod-kutu-deney.js sözde kodu adım adım çalıştırır, çizgede bütün
// yolları dener, veriyi sıralayıp çeyrekleri bulur ve olasılık için bütün sonuçları tek tek sayar.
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

  const kod = (f, sat) => {
    const s = f.svg(310, 34 + 22 * sat.length);
    s.add(f.rect(14, 8, 282, 18 + 22 * sat.length, "thin"));
    sat.forEach((t, i) => { const g = (t.match(/^ */) || [""])[0].length; s.add(f.text(28 + g * 4, 30 + 22 * i, t.trim(), { size: 13, a: "start" })); });
    return s;
  };
  const kutuGr = (f, kutular, o) => {
    const s = f.svg(310, 70 + 50 * kutular.length), [a, b] = o.x, X = (v) => 30 + ((v - a) / (b - a)) * 250;
    kutular.forEach(([ad, m0, q1, me, q3, m1], i) => { const y = 34 + 50 * i; s.add(f.line(X(m0), y, X(q1), y, "thin"), f.line(X(q3), y, X(m1), y, "thin"), f.line(X(m0), y - 8, X(m0), y + 8, "thin"), f.line(X(m1), y - 8, X(m1), y + 8, "thin"), f.rect(X(q1), y - 14, X(q3) - X(q1), 28, "liq"), f.line(X(me), y - 14, X(me), y + 14, "plot")); if (ad) s.add(f.text(X(a) - 6, y + 4, ad, { size: 12, a: "end", cls: "b" })); });
    const y0 = 34 + 50 * kutular.length - 14;
    s.add(f.line(X(a), y0, X(b), y0, "thin"));
    for (let v = a; v <= b; v += o.adim) s.add(f.line(X(v), y0, X(v), y0 + 5, "thin"), f.text(X(v), y0 + 18, String(v), { size: 10 }));
    if (o.not) s.add(f.text(155, y0 + 34, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const histo = (f, sinir, frek, o) => {
    const s = f.svg(310, 230), mx = Math.max(...frek) * 1.15, w = 240 / frek.length, y0 = 190;
    s.add(f.line(36, y0, 290, y0, "thin"), f.line(40, y0, 40, 24, "thin"));
    frek.forEach((v, i) => { const h = (v / mx) * 150; s.add(f.rect(40 + i * w, y0 - h, w, h, "liq"), f.text(40 + i * w + w / 2, y0 - h - 5, String(v), { size: 11 })); });
    sinir.forEach((v, i) => s.add(f.text(40 + i * w, y0 + 15, String(v), { size: 10 })));
    if (o.not) s.add(f.text(165, 222, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const cark = (f, acilar, adlar) => {
    const s = f.svg(310, 220), cx = 155, cy = 110, r = 90; let a0 = -90;
    acilar.forEach((a, i) => { const a1 = a0 + a, p = []; p.push([cx, cy]); for (let t = a0; t <= a1 + 0.01; t += 2) p.push([cx + r * Math.cos((t * Math.PI) / 180), cy + r * Math.sin((t * Math.PI) / 180)]); s.add(f.poly(p, i === 1 ? "thin" : "liq"), f.line(cx, cy, cx + r * Math.cos((a0 * Math.PI) / 180), cy + r * Math.sin((a0 * Math.PI) / 180), "plot")); const m = ((a0 + a1) / 2) * (Math.PI / 180); s.add(f.text(cx + r * 0.68 * Math.cos(m), cy + r * 0.68 * Math.sin(m) + 4, adlar[i], { size: 12, cls: "b", halo: true })); a0 = a1; });
    s.add(f.circle(cx, cy, r, "thin"), f.arrow(cx, cy, cx - 20, cy + 22));
    return s;
  };
  const cizge = (f, kenar, w) => {
    const P = { A: [40, 110], B: [130, 40], C: [130, 180], D: [220, 60], E: [280, 150] }, s = f.svg(310, 220);
    kenar.forEach(([a, b], i) => { const [x1, y1] = P[a], [x2, y2] = P[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; s.add(f.line(x1 + 16 * ux, y1 + 16 * uy, x2 - 16 * ux, y2 - 16 * uy, "plot"), f.text((x1 + x2) / 2 + 6, (y1 + y2) / 2 - 6, String(w[i]), { size: 12, halo: true })); });
    Object.entries(P).forEach(([k, [x, y]]) => s.add(f.circle(x, y, 13, "liq"), f.text(x, y + 5, k, { size: 13, cls: "b" })));
    return s;
  };
  const KENAR = [["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"], ["C", "D"], ["C", "E"], ["D", "E"]];

  const SEKIL = {
    "mat-9-sozde-kod": [
      (v, f) => kod(f, ["toplam ← 0", "i = 1, 2, …, " + v.n + " için:", "    eğer i, " + v.k + " ile tam bölünüyorsa", "        toplam ← toplam + i", "yaz toplam"]),
      (v, f) => kod(f, ["x ← " + v.x0 + ",  adım ← 0", "x &lt; " + v.L + " olduğu sürece:", "    x ← 2 · x + 1", "    adım ← adım + 1", "yaz adım"].map((t) => t.replace("&lt;", "<"))),
      (v, f) => kod(f, ["liste ← [" + [v.a1, v.a2, v.a3, v.a4, v.a5, v.a6].join(", ") + "]", "say ← 0", "listedeki her e için:", "    eğer e > liste[1] ise say ← say + 1", "yaz say"]),
      (v, f) => kod(f, ["Her rakam r, (r + " + v.k + ") mod 10 ile değiştirilir.", "Kod: " + v.c1 + v.c2 + v.c3 + v.c4]),
      (v, f) => cizge(f, KENAR, [v.w1, v.w2, v.w3, v.w4, v.w5, v.w6, v.w7]),
    ],
    "mat-9-kutu-grafik": [
      (v, f) => kutuGr(f, [["", v.m0, v.q1, v.me, v.q3, v.m1]], { x: [0, 100], adim: 10, not: L(f, "sınav puanları", "test scores", "Testpunkte") }),
      (v, f) => kod(f, [L(f, "Dakika: ", "Minutes: ", "Minuten: ") + [v.a1, v.a2, v.a3, v.a4, v.a5, v.a6, v.a7].join(", ")]),
      (v, f) => kutuGr(f, [["", v.m0, v.q1, v.me, v.q3, v.m1]], { x: [0, 100], adim: 10, not: L(f, "günlük adım sayısı (yüz adım)", "daily steps (hundreds)", "Tagesschritte (Hunderte)") }),
      (v, f) => kutuGr(f, [["A", v.a0, v.aq1, v.ame, v.aq3, v.a9], ["B", v.b0, v.bq1, v.bme, v.bq3, v.b9]], { x: [0, 100], adim: 10 }),
      (v, f) => histo(f, [0, 20, 40, 60, 80, 100], [v.f1, v.f2, v.f3, v.f4, v.f5], { not: L(f, "puan", "score", "Punkte") }),
    ],
    "mat-9-deneysel-olasilik": [
      (v, f) => tablo(f, [[L(f, "Yüz", "Face", "Zahl"), 1, 2, 3, 4, 5, 6], [L(f, "Sıklık", "Count", "Anzahl"), v.s1, v.s2, v.s3, v.s4, v.s5, v.s6]]),
      (v, f) => { const s = f.svg(310, 150); for (let i = 0; i < v.r + v.b; i++) s.add(f.circle(40 + (i % 10) * 26, 40 + Math.floor(i / 10) * 30, 10, i < v.r ? "liq" : "thin")); s.add(f.text(155, 140, L(f, "dolu: kırmızı, boş: mavi", "filled: red, empty: blue", "gefüllt: rot, leer: blau"), { size: 11, cls: "mut" })); return s; },
      (v, f) => cark(f, [v.aA, v.aB, 360 - v.aA - v.aB], ["A", "B", "C"]),
      (v, f) => kutu(f, [L(f, "2 madeni para ve 1 zar", "2 coins and 1 die", "2 Münzen und 1 Würfel")], {}),
      (v, f) => { const s = f.svg(310, 80); for (let i = 1; i <= v.n; i++) s.add(f.circle(30 + (i - 1) * 32, 40, 13, "liq"), f.text(30 + (i - 1) * 32, 45, String(i), { size: 12, cls: "b" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Sözde kod, şifreleme ve çizge ----------
  add({
    id: "mat-9-sozde-kod", topic: "mat-mantik", level: 2,
    ...K({ k: { min: 2, max: 7 }, n: { min: 15, max: 60 }, m: "floor(n / k)", x: "k * m * (m + 1) / 2", d1: "m", d2: "k * m", d3: "n * (n + 1) / 2", d4: "x + k" }, ["m >= 3"],
      T("Şekildeki sözde kod çalıştırıldığında ekrana yazılan sayı kaçtır?",
        "What number does the pseudocode in the figure print?",
        "Welche Zahl gibt der Pseudocode in der Abbildung aus?"),
      S(["Döngü 1'den {n} sayısına kadar yalnız {k} ile tam bölünen sayıları toplar.", "Bu sayılar {k}, {=2*k}, …, {=k*m}; toplam {m} tanedir.", "Toplam {k} · (1 + 2 + … + {m}) = {k} · {=m*(m+1)/2} = {x}."],
        ["The loop adds only the numbers from 1 to {n} that are divisible by {k}.", "These are {k}, {=2*k}, …, {=k*m}; there are {m} of them.", "Sum {k} · (1 + 2 + … + {m}) = {k} · {=m*(m+1)/2} = {x}."],
        ["Die Schleife addiert nur die Zahlen von 1 bis {n}, die durch {k} teilbar sind.", "Das sind {k}, {=2*k}, …, {=k*m}, insgesamt {m} Zahlen.", "Summe {k} · (1 + 2 + … + {m}) = {k} · {=m*(m+1)/2} = {x}."])),
    // Kurgular: bölünenleri toplayan döngü, koşullu döngüde adım sayısı, listede ilk elemandan büyükleri sayma, rakam kaydırarak şifreleme, çizgede en kısa yol
    scenarios: [
      {},
      K({ x0: { min: 1, max: 5 }, t: { min: 2, max: 6 }, e: { min: 1, max: 40 }, L: "(x0 + 1) * pow(2, t - 1) - 1 + e", x: "t", d1: "t + 1", d2: "t - 1", d3: "2 * t", d4: "t + 2" }, ["e <= (x0 + 1) * pow(2, t - 1)"],
        T("Şekildeki sözde kod çalıştırıldığında ekrana yazılan adım sayısı kaçtır?",
          "What step count does the pseudocode in the figure print?",
          "Welche Schrittzahl gibt der Pseudocode in der Abbildung aus?"),
        S(["x değerleri sırasıyla {x0}, {=2*x0+1}, {=4*x0+3}, … biçiminde büyür; her adımda x ← 2x + 1.", "{t} adım sonra x = {=(x0+1)*pow(2,t)-1} olur ve ilk kez {L} sayısından küçük olmaktan çıkar; {=t-1} adım sonra x = {=(x0+1)*pow(2,t-1)-1} hâlâ küçüktür.", "Döngü {x} adımda durur."],
          ["x grows as {x0}, {=2*x0+1}, {=4*x0+3}, …; each step does x ← 2x + 1.", "After {t} steps x = {=(x0+1)*pow(2,t)-1}, the first value not below {L}; after {=t-1} steps x = {=(x0+1)*pow(2,t-1)-1} is still below.", "The loop stops after {x} steps."],
          ["x wächst als {x0}, {=2*x0+1}, {=4*x0+3}, …; jeder Schritt macht x ← 2x + 1.", "Nach {t} Schritten ist x = {=(x0+1)*pow(2,t)-1}, erstmals nicht kleiner als {L}; nach {=t-1} Schritten ist x = {=(x0+1)*pow(2,t-1)-1} noch kleiner.", "Die Schleife endet nach {x} Schritten."])),
      K({ a1: { min: 10, max: 60 }, a2: { min: 5, max: 70 }, a3: { min: 5, max: 70 }, a4: { min: 5, max: 70 }, a5: { min: 5, max: 70 }, a6: { min: 5, max: 70 }, x: "if(a2 > a1, 1, 0) + if(a3 > a1, 1, 0) + if(a4 > a1, 1, 0) + if(a5 > a1, 1, 0) + if(a6 > a1, 1, 0)", d1: "6 - x", d2: "6", d3: "x + 1", d4: "5 - x" }, ["x >= 1", "x <= 4", "x != 3", "a2 != a1", "a3 != a1", "a4 != a1", "a5 != a1", "a6 != a1"],
        T("Şekildeki sözde kodda liste[1] listenin ilk elemanıdır. Kod çalıştırıldığında ekrana yazılan say değeri kaçtır?",
          "In the pseudocode, liste[1] is the first element of the list. What value of say does it print?",
          "Im Pseudocode ist liste[1] das erste Listenelement. Welchen Wert von say gibt er aus?"),
        S(["Karşılaştırma ölçütü ilk eleman {a1}.", "Listede {a1} sayısından büyük olan elemanlar sayılır; ilk elemanın kendisi büyük değildir.", "Bu koşulu sağlayan {x} eleman vardır."],
          ["The reference value is the first element {a1}.", "Elements larger than {a1} are counted; the first element itself is not larger.", "{x} elements satisfy this."],
          ["Vergleichswert ist das erste Element {a1}.", "Gezählt werden die Elemente größer als {a1}; das erste Element selbst ist nicht größer.", "{x} Elemente erfüllen das."])),
      K({ k: { min: 1, max: 9 }, c1: { min: 1, max: 9 }, c2: { min: 0, max: 9 }, c3: { min: 0, max: 9 }, c4: { min: 0, max: 9 }, e1: "(c1 + k) % 10", e2: "(c2 + k) % 10", e3: "(c3 + k) % 10", e4: "(c4 + k) % 10", x: "1000 * e1 + 100 * e2 + 10 * e3 + e4", d1: "1000 * c1 + 100 * c2 + 10 * c3 + c4 + k", d2: "1000 * e4 + 100 * e3 + 10 * e2 + e1", d3: "1000 * c1 + 100 * c2 + 10 * c3 + c4", d4: "1000 * ((c1 + k + 1) % 10) + 100 * e2 + 10 * e3 + e4" }, ["e1 != 0", "e4 != 0", "(c1 + k + 1) % 10 != 0"],
        T("Bir kilit kodu, şekildeki kurala göre her rakamı ayrı ayrı değiştirilerek şifreleniyor (mod 10, 10'a bölümden kalandır). Şekildeki kod şifrelendiğinde hangi dört basamaklı sayı elde edilir?",
          "A lock code is encrypted digit by digit using the rule in the figure (mod 10 is the remainder on division by 10). Which four-digit number does the code in the figure become?",
          "Ein Schlosscode wird Ziffer für Ziffer nach der Regel in der Abbildung verschlüsselt (mod 10 ist der Rest bei Division durch 10). Welche vierstellige Zahl entsteht aus dem Code der Abbildung?"),
        S(["Her rakama {k} eklenir; sonuç 10 veya daha büyükse 10 çıkarılır.", "{c1} → {e1}, {c2} → {e2}, {c3} → {e3}, {c4} → {e4}.", "Şifreli kod {x}."],
          ["Add {k} to each digit; if the result is 10 or more, subtract 10.", "{c1} → {e1}, {c2} → {e2}, {c3} → {e3}, {c4} → {e4}.", "Encrypted code {x}."],
          ["Zu jeder Ziffer wird {k} addiert; ist das Ergebnis 10 oder mehr, wird 10 abgezogen.", "{c1} → {e1}, {c2} → {e2}, {c3} → {e3}, {c4} → {e4}.", "Verschlüsselter Code {x}."])),
      K({ w1: { min: 2, max: 9 }, w2: { min: 2, max: 9 }, w3: { min: 1, max: 6 }, w4: { min: 2, max: 9 }, w5: { min: 2, max: 9 }, w6: { min: 3, max: 12 }, w7: { min: 2, max: 9 }, p1: "w1 + w4 + w7", p2: "w2 + w6", p3: "w2 + w5 + w7", p4: "w1 + w3 + w6", p5: "w1 + w3 + w5 + w7", p6: "w2 + w3 + w4 + w7", p7: "w1 + w4 + w5 + w6", x: "min(p1, min(p2, min(p3, min(p4, min(p5, min(p6, p7))))))", d1: "w1 + w2 + w3 + w4 + w5 + w6 + w7", d2: "p2", d3: "p1", d4: "x + 1" }, ["p1 != p2", "x != p1 || x != p2"],
        T("Şekildeki çizgede noktalar kasabaları, çizgiler yolları, sayılar yolların km cinsinden uzunluklarını gösteriyor. A kasabasından E kasabasına en kısa yol kaç km'dir?",
          "In the graph, nodes are towns, edges are roads and the numbers are road lengths in km. How many km is the shortest route from town A to town E?",
          "Im Graphen sind die Knoten Orte, die Kanten Straßen und die Zahlen Straßenlängen in km. Wie viele km ist der kürzeste Weg von A nach E?"),
        S(["A'dan E'ye giden yolları listeleyelim: A–C–E = {p2}, A–B–D–E = {p1}, A–C–D–E = {p3}, A–B–C–E = {p4}.", "Ara yolları da kullananlar: A–B–C–D–E = {p5}, A–C–B–D–E = {p6}, A–B–D–C–E = {p7}.", "En küçüğü {x} km."],
          ["List the routes from A to E: A–C–E = {p2}, A–B–D–E = {p1}, A–C–D–E = {p3}, A–B–C–E = {p4}.", "Routes using the cross roads: A–B–C–D–E = {p5}, A–C–B–D–E = {p6}, A–B–D–C–E = {p7}.", "The smallest is {x} km."],
          ["Wege von A nach E: A–C–E = {p2}, A–B–D–E = {p1}, A–C–D–E = {p3}, A–B–C–E = {p4}.", "Wege über die Querstraßen: A–B–C–D–E = {p5}, A–C–B–D–E = {p6}, A–B–D–C–E = {p7}.", "Der kürzeste ist {x} km."]), { unit: "km" }),
    ],
  });

  // ---------- 2) Kutu grafiği, çeyrekler ve histogram ----------
  add({
    id: "mat-9-kutu-grafik", topic: "mat-veri", level: 2,
    ...K({ u0: { min: 1, max: 4 }, g1: { min: 1, max: 4 }, g2: { min: 1, max: 4 }, g3: { min: 1, max: 4 }, g4: { min: 1, max: 4 }, m0: "5 * u0", q1: "m0 + 5 * g1", me: "q1 + 5 * g2", q3: "me + 5 * g3", m1: "q3 + 5 * g4", x: "q3 - q1", d1: "m1 - m0", d2: "me - q1", d3: "q3 - me", d4: "q3 - m0" }, ["m1 <= 100"],
      T("Bir sınıftaki öğrencilerin sınav puanlarının kutu grafiği şekilde verilmiştir. Bu verinin çeyrekler açıklığı kaçtır?",
        "The box plot shows the test scores of a class. What is the interquartile range of the data?",
        "Der Boxplot zeigt die Testpunkte einer Klasse. Wie groß ist der Interquartilsabstand der Daten?"),
      S(["Kutunun sol kenarı alt çeyrek Q₁ = {q1}, sağ kenarı üst çeyrek Q₃ = {q3}.", "Çeyrekler açıklığı Q₃ − Q₁ ile bulunur.", "{q3} − {q1} = {x}."],
        ["The left edge of the box is the lower quartile Q₁ = {q1}, the right edge the upper quartile Q₃ = {q3}.", "The interquartile range is Q₃ − Q₁.", "{q3} − {q1} = {x}."],
        ["Der linke Rand der Box ist das untere Quartil Q₁ = {q1}, der rechte das obere Quartil Q₃ = {q3}.", "Der Interquartilsabstand ist Q₃ − Q₁.", "{q3} − {q1} = {x}."])),
    // Kurgular: kutu grafiğinden çeyrekler açıklığı, sıralanmamış listeden çeyrekler, aykırı değer sınırı, iki kutunun karşılaştırılması, histogramdan sayım
    scenarios: [
      {},
      K({ b: { min: 5, max: 20 }, h1: { min: 1, max: 6 }, h2: { min: 1, max: 6 }, h3: { min: 1, max: 6 }, h4: { min: 1, max: 6 }, h5: { min: 1, max: 6 }, h6: { min: 1, max: 6 }, a4: "b", a1: "b + h1", a7: "b + h1 + h2", a3: "b + h1 + h2 + h3", a6: "b + h1 + h2 + h3 + h4", a2: "b + h1 + h2 + h3 + h4 + h5", a5: "b + h1 + h2 + h3 + h4 + h5 + h6", x: "a2 - a1", d1: "a5 - a4", d2: "a6 - a1", d3: "a2 - a7", d4: "a3" }, [],
        T("Yedi öğrencinin bir günde kitap okumaya ayırdığı süreler (dakika) şekilde sırasız verilmiştir. Bu verinin çeyrekler açıklığı kaçtır? (Çeyrekler, sıralı verinin ortanca dışında kalan alt ve üst yarılarının ortancalarıdır.)",
          "The figure lists, unsorted, the minutes seven students spent reading in one day. What is the interquartile range? (The quartiles are the medians of the lower and upper halves of the sorted data, the median excluded.)",
          "Die Abbildung zeigt ungeordnet die Leseminuten von sieben Schülern an einem Tag. Wie groß ist der Interquartilsabstand? (Die Quartile sind die Mediane der unteren und oberen Hälfte der geordneten Daten ohne den Median.)"),
        S(["Sıralayalım: {a4}, {a1}, {a7}, {a3}, {a6}, {a2}, {a5}; ortanca {a3}.", "Alt yarı {a4}, {a1}, {a7} ⇒ Q₁ = {a1}; üst yarı {a6}, {a2}, {a5} ⇒ Q₃ = {a2}.", "Çeyrekler açıklığı {a2} − {a1} = {x}."],
          ["Sort: {a4}, {a1}, {a7}, {a3}, {a6}, {a2}, {a5}; median {a3}.", "Lower half {a4}, {a1}, {a7} ⇒ Q₁ = {a1}; upper half {a6}, {a2}, {a5} ⇒ Q₃ = {a2}.", "Interquartile range {a2} − {a1} = {x}."],
          ["Sortiert: {a4}, {a1}, {a7}, {a3}, {a6}, {a2}, {a5}; Median {a3}.", "Untere Hälfte {a4}, {a1}, {a7} ⇒ Q₁ = {a1}; obere Hälfte {a6}, {a2}, {a5} ⇒ Q₃ = {a2}.", "Interquartilsabstand {a2} − {a1} = {x}."])),
      K({ u0: { min: 1, max: 3 }, g1: { min: 1, max: 2 }, g2: { min: 1, max: 3 }, g3: { min: 1, max: 3 }, g4: { min: 1, max: 2 }, m0: "5 * u0", q1: "m0 + 10 * g1", me: "q1 + 10 * g2", q3: "me + 10 * g3", m1: "q3 + 10 * g4", x: "q3 + 3 * (q3 - q1) / 2", d1: "q3 + q3 - q1", d2: "m1 + 3 * (q3 - q1) / 2", d3: "q3 + 3 * (q3 - q1)", d4: "me + 3 * (q3 - q1) / 2" }, [],
        T("Bir grubun günlük adım sayılarının (yüz adım) kutu grafiği şekilde verilmiştir. Üst çeyrekten çeyrekler açıklığının 1,5 katından daha fazla büyük olan değerler aykırı sayılıyor. Bir değerin aykırı sayılması için hangi sayıdan büyük olması gerekir?",
          "The box plot shows a group's daily steps (in hundreds). Values more than 1.5 interquartile ranges above the upper quartile count as outliers. Above which number must a value be to count as an outlier?",
          "Der Boxplot zeigt die täglichen Schritte einer Gruppe (in Hunderten). Werte, die mehr als das 1,5-Fache des Interquartilsabstands über dem oberen Quartil liegen, gelten als Ausreißer. Über welcher Zahl muss ein Wert liegen, um als Ausreißer zu gelten?"),
        S(["Grafikten Q₁ = {q1}, Q₃ = {q3}; çeyrekler açıklığı {=q3-q1}.", "1,5 · {=q3-q1} = {=3*(q3-q1)/2}.", "Sınır {q3} + {=3*(q3-q1)/2} = {x}."],
          ["From the plot Q₁ = {q1}, Q₃ = {q3}; interquartile range {=q3-q1}.", "1.5 · {=q3-q1} = {=3*(q3-q1)/2}.", "Bound {q3} + {=3*(q3-q1)/2} = {x}."],
          ["Aus dem Diagramm Q₁ = {q1}, Q₃ = {q3}; Interquartilsabstand {=q3-q1}.", "1,5 · {=q3-q1} = {=3*(q3-q1)/2}.", "Grenze {q3} + {=3*(q3-q1)/2} = {x}."])),
      K({ a0: { min: 5, max: 15 }, ag: { min: 2, max: 5 }, bg: { min: 2, max: 5 }, b0: { min: 5, max: 15 }, aq1: "a0 + 10", ame: "aq1 + 5 * ag", aq3: "ame + 5 * ag", a9: "aq3 + 10", bq1: "b0 + 15", bme: "bq1 + 5 * bg", bq3: "bme + 5 * bg", b9: "bq3 + 5", x: "abs((aq3 - aq1) - (bq3 - bq1))", d1: "abs(ame - bme)", d2: "abs(a9 - b9) + 5", d3: "aq3 - aq1", d4: "bq3 - bq1" }, ["ag != bg", "a9 <= 100", "b9 <= 100"],
        T("A ve B sınıflarının aynı sınavdaki puanlarının kutu grafikleri şekilde verilmiştir. İki sınıfın çeyrekler açıklıkları arasındaki fark kaçtır?",
          "The box plots show the scores of classes A and B on the same test. What is the difference between their interquartile ranges?",
          "Die Boxplots zeigen die Punkte der Klassen A und B im selben Test. Wie groß ist der Unterschied ihrer Interquartilsabstände?"),
        S(["A: Q₁ = {aq1}, Q₃ = {aq3}; çeyrekler açıklığı {=aq3-aq1}.", "B: Q₁ = {bq1}, Q₃ = {bq3}; çeyrekler açıklığı {=bq3-bq1}.", "Fark {x}; açıklığı büyük olan sınıfın ortadaki puanları daha dağınıktır."],
          ["A: Q₁ = {aq1}, Q₃ = {aq3}; interquartile range {=aq3-aq1}.", "B: Q₁ = {bq1}, Q₃ = {bq3}; interquartile range {=bq3-bq1}.", "Difference {x}; the class with the larger range has more spread in its middle scores."],
          ["A: Q₁ = {aq1}, Q₃ = {aq3}; Interquartilsabstand {=aq3-aq1}.", "B: Q₁ = {bq1}, Q₃ = {bq3}; Interquartilsabstand {=bq3-bq1}.", "Unterschied {x}; die Klasse mit dem größeren Abstand streut in der Mitte stärker."])),
      K({ f1: { min: 1, max: 6 }, f2: { min: 2, max: 10 }, f3: { min: 3, max: 14 }, f4: { min: 2, max: 12 }, f5: { min: 1, max: 8 }, x: "f4 + f5", d1: "f3 + f4 + f5", d2: "f5", d3: "f1 + f2 + f3 + f4 + f5", d4: "f4" }, [],
        T("Bir sınavdaki puanların histogramı şekilde verilmiştir; sınıflar [0, 20), [20, 40), [40, 60), [60, 80) ve [80, 100] aralıklarıdır. Kaç öğrenci 60 ve üzeri puan almıştır?",
          "The histogram shows test scores in the classes [0, 20), [20, 40), [40, 60), [60, 80) and [80, 100]. How many students scored 60 or more?",
          "Das Histogramm zeigt Testpunkte in den Klassen [0, 20), [20, 40), [40, 60), [60, 80) und [80, 100]. Wie viele Schüler haben 60 oder mehr Punkte?"),
        S(["60 ve üzeri puanlar [60, 80) ve [80, 100] sınıflarındadır.", "Bu sınıfların sıklıkları {f4} ve {f5}.", "Toplam {x} öğrenci."],
          ["Scores of 60 or more are in the classes [60, 80) and [80, 100].", "Their frequencies are {f4} and {f5}.", "In total {x} students."],
          ["Punkte ab 60 liegen in den Klassen [60, 80) und [80, 100].", "Ihre Häufigkeiten sind {f4} und {f5}.", "Zusammen {x} Schüler."])),
    ],
  });

  // ---------- 3) Deneysel ve teorik olasılık ----------
  add({
    id: "mat-9-deneysel-olasilik", topic: "mat-olasilik", level: 2,
    ...K({ s1: { min: 3, max: 12 }, s2: { min: 3, max: 12 }, s3: { min: 3, max: 12 }, s4: { min: 3, max: 12 }, s5: { min: 3, max: 12 }, s6: "50 - s1 - s2 - s3 - s4 - s5", x: "2 * (s2 + s4 + s6)", d1: "2 * (s1 + s3 + s5)", d2: "s2 + s4 + s6", d3: "x + 10", d4: "2 * s6" }, ["s6 >= 3", "s6 <= 14", "x != 50"],
      T("Bir zar 50 kez atılmış ve her yüzün gelme sayısı şekildeki tabloya yazılmıştır. Bu deneye göre çift sayı gelmesinin deneysel olasılığı yüzde kaçtır?",
        "A die was rolled 50 times and the count of each face is in the table. In this experiment, what is the experimental probability of an even number, as a percentage?",
        "Ein Würfel wurde 50-mal geworfen; die Anzahl jeder Augenzahl steht in der Tabelle. Wie groß ist in diesem Versuch die experimentelle Wahrscheinlichkeit einer geraden Zahl in Prozent?"),
      S(["Çift yüzler 2, 4 ve 6: {s2} + {s4} + {s6} = {=s2+s4+s6} kez.", "Deneysel olasılık göreli sıklıktır: {=s2+s4+s6} / 50.", "%{x}; teorik olasılık ise %50'dir ve atış sayısı arttıkça deneysel değer ona yaklaşır."],
        ["Even faces 2, 4 and 6: {s2} + {s4} + {s6} = {=s2+s4+s6} times.", "The experimental probability is the relative frequency: {=s2+s4+s6} / 50.", "{x}%; the theoretical probability is 50%, and with more rolls the experimental value tends towards it."],
        ["Gerade Augenzahlen 2, 4, 6: {s2} + {s4} + {s6} = {=s2+s4+s6}-mal.", "Die experimentelle Wahrscheinlichkeit ist die relative Häufigkeit: {=s2+s4+s6} / 50.", "{x} %; die theoretische Wahrscheinlichkeit ist 50 %, und bei mehr Würfen nähert sich der experimentelle Wert ihr an."]), { unit: "%" }),
    // Kurgular: zar tablosundan deneysel olasılık, geri koyarak çekilişte beklenen sayı, çarkta iki bölmeden birine gelme, iki para ve zarda sonuç sayısı, iki çekilişte toplamı verilen sıralı çiftler
    scenarios: [
      {},
      K({ r: { min: 1, max: 9 }, b: "10 - r", m: { min: 2, max: 10 }, N: "10 * m", x: "m * r", d1: "m * b", d2: "r", d3: "N / 2", d4: "x + m" }, ["r != 5"],
        T("Şekildeki torbada {r} kırmızı ve {b} mavi top vardır. Torbadan bir top çekilip rengine bakılıyor ve geri konuyor; bu işlem {N} kez yapılıyor. Teorik olasılığa göre yaklaşık kaç kez kırmızı top çekilmesi beklenir?",
          "The bag in the figure holds {r} red and {b} blue balls. A ball is drawn, its colour noted and put back; this is done {N} times. Based on the theoretical probability, about how many red draws are expected?",
          "Im Beutel der Abbildung sind {r} rote und {b} blaue Kugeln. Eine Kugel wird gezogen, die Farbe notiert und zurückgelegt; das geschieht {N}-mal. Wie viele rote Züge erwartet man nach der theoretischen Wahrscheinlichkeit etwa?"),
        S(["Bir çekilişte kırmızı gelme olasılığı {r} / 10.", "Beklenen sayı = deneme sayısı · olasılık = {N} · {r} / 10.", "{x} kez."],
          ["Probability of red in one draw: {r} / 10.", "Expected count = number of trials · probability = {N} · {r} / 10.", "{x} times."],
          ["Wahrscheinlichkeit für Rot bei einem Zug: {r} / 10.", "Erwartete Anzahl = Versuche · Wahrscheinlichkeit = {N} · {r} / 10.", "{x}-mal."])),
      K({ p: { min: 2, max: 9 }, q: { min: 2, max: 9 }, aA: "18 * p", aB: "18 * q", x: "5 * (p + q)", d1: "5 * p", d2: "5 * q", d3: "100 - x", d4: "aA + aB" }, ["p + q <= 16", "p != q", "x != 50"],
        T("Şekildeki çark A, B ve C bölmelerine ayrılmıştır; A bölmesinin merkez açısı {aA}°, B bölmesininki {aB}°'dir. Çark çevrildiğinde okun A ya da B bölmesinde durma olasılığı yüzde kaçtır?",
          "The spinner is divided into sectors A, B and C; the central angle of A is {aA}° and of B is {aB}°. What is the probability, as a percentage, that the arrow stops on A or B?",
          "Das Glücksrad ist in die Sektoren A, B und C geteilt; der Mittelpunktswinkel von A ist {aA}°, der von B {aB}°. Mit welcher Wahrscheinlichkeit in Prozent bleibt der Pfeil auf A oder B stehen?"),
        S(["Olasılık, bölmenin açısının 360°'ye oranıdır.", "A ya da B: ({aA} + {aB}) / 360 = {=aA+aB} / 360.", "= %{x}."],
          ["The probability is the sector angle divided by 360°.", "A or B: ({aA} + {aB}) / 360 = {=aA+aB} / 360.", "= {x}%."],
          ["Die Wahrscheinlichkeit ist der Sektorwinkel geteilt durch 360°.", "A oder B: ({aA} + {aB}) / 360 = {=aA+aB} / 360.", "= {x} %."]), { unit: "%" }),
      K({ i: { min: 1, max: 3 }, k: { min: 1, max: 5 }, cc: "pick(i, 3, 2, 1)", x: "cc * (6 - k)", d1: "24", d2: "6 - k", d3: "x + 6 - k", d4: "4 * (6 - k)" }, ["x != 24"],
        T("İki madeni para ve bir zar aynı anda atılıyor (şekil). {if:i == 1|En az bir paranın tura|{if:i == 2|İki paranın aynı yüzü|İki paranın da yazı}} gösterdiği ve zarda {k} sayısından büyük bir sayı geldiği kaç farklı sonuç vardır?",
          "Two coins and a die are thrown together (figure). In how many different outcomes {if:i == 1|does at least one coin show heads|{if:i == 2|do both coins show the same face|do both coins show tails}} and the die show a number greater than {k}?",
          "Zwei Münzen und ein Würfel werden gleichzeitig geworfen (Abbildung). Bei wie vielen verschiedenen Ergebnissen {if:i == 1|zeigt mindestens eine Münze Kopf|{if:i == 2|zeigen beide Münzen dieselbe Seite|zeigen beide Münzen Zahl}} und der Würfel eine Zahl größer als {k}?"),
        S(["Örnek uzayda 2 · 2 · 6 = 24 sonuç vardır.", "Paralar için uygun sonuç sayısı {cc}; zar için {k} sayısından büyükler {=6-k} tane.", "İkisinin birlikte gerçekleştiği sonuçlar {cc} · {=6-k} = {x}."],
          ["The sample space has 2 · 2 · 6 = 24 outcomes.", "Suitable coin results: {cc}; die results greater than {k}: {=6-k}.", "Outcomes with both: {cc} · {=6-k} = {x}."],
          ["Der Ergebnisraum hat 2 · 2 · 6 = 24 Ergebnisse.", "Passende Münzergebnisse: {cc}; Augenzahlen größer als {k}: {=6-k}.", "Ergebnisse mit beidem: {cc} · {=6-k} = {x}."])),
      K({ n: { min: 4, max: 8 }, s: { min: 3, max: 15 }, x: "min(s - 1, 2 * n - s + 1)", d1: "n * n", d2: "s", d3: "x + 1", d4: "2 * x" }, ["s <= 2 * n - 1", "x >= 2"],
        T("Bir torbada 1'den {n} sayısına kadar numaralı {n} top vardır (şekil). Bir top çekilip numarası yazılıyor, geri konuyor ve ikinci bir top çekiliyor. Numaraların toplamının {s} olduğu kaç farklı sıralı sonuç vardır?",
          "A bag holds {n} balls numbered 1 to {n} (figure). A ball is drawn, its number noted, it is put back and a second ball is drawn. In how many different ordered outcomes is the sum of the numbers {s}?",
          "Ein Beutel enthält {n} Kugeln mit den Nummern 1 bis {n} (Abbildung). Eine Kugel wird gezogen, notiert, zurückgelegt und eine zweite gezogen. Bei wie vielen geordneten Ergebnissen ist die Summe der Nummern {s}?"),
        S(["Sıralı sonuçlar (birinci, ikinci) biçimindedir; her biri 1 ile {n} arasındadır.", "Birinci top a ise ikinci {s} − a olmalı ve 1 ile {n} arasında kalmalı.", "Uygun a değerlerinin sayısı {x}; bu kadar sıralı sonuç vardır."],
          ["Ordered outcomes are (first, second), each between 1 and {n}.", "If the first ball is a, the second must be {s} − a and lie between 1 and {n}.", "There are {x} suitable values of a, so {x} ordered outcomes."],
          ["Geordnete Ergebnisse sind (erste, zweite), jeweils zwischen 1 und {n}.", "Ist die erste Kugel a, muss die zweite {s} − a sein und zwischen 1 und {n} liegen.", "Es gibt {x} passende Werte für a, also {x} geordnete Ergebnisse."])),
    ],
  });
})();
