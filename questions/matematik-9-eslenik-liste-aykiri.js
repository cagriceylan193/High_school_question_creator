// MATEMATİK · 9. sınıf (Maarif MAT.9.1 köklü gösterim ve eşlenik; MAT.9.5 algoritma tabanlı problem; MAT.9.6 kutu
// grafiği ve çeyrekler açıklığı): paydayı eşlenikle rasyonel yapma, listeyi yan yana değiştirerek sıralama
// algoritması, kutu grafiğinde çeyrekler açıklığı ve aykırı değer sınırları (şekilli). Kalıplar 9. sınıfta çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-eslenik-liste-aykiri.js kökleri Math.sqrt ile sayısal hesaplar,
// sıralamayı adım adım çalıştırır, çeyrekleri sıralı veriden kendisi bulur.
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

  const LISTE = [[42, 17, 35, 8, 26], [13, 51, 29, 44, 6], [38, 22, 9, 47, 15], [27, 64, 11, 39, 52], [56, 18, 33, 7, 41], [19, 45, 8, 62, 30]];
  const liste = (f, l, o) => {
    const s = f.svg(310, 96 + (o && o.alt ? 40 : 0));
    l.forEach((n, i) => { const x = 30 + 52 * i; s.add(f.rect(x, 30, 46, 36, "liq"), f.text(x + 23, 54, String(n), { size: 14, cls: "b" }), f.text(x + 23, 84, String(i + 1) + ".", { size: 11, cls: "mut" })); });
    if (o && o.alt) s.add(f.text(155, 118, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const kutuGrafik = (f, d, o) => {
    const [mn, q1, md, q3, mx] = d, lo = Math.min(mn, o && o.eksen ? o.eksen[0] : mn), hi = Math.max(mx, o && o.eksen ? o.eksen[1] : mx);
    const X = (v) => 30 + (250 * (v - lo)) / (hi - lo || 1), s = f.svg(310, 134), Y = 66;
    s.add(f.line(30, 104, 280, 104, "thin"));
    s.add(f.line(X(mn), Y, X(q1), Y, "ln"), f.line(X(q3), Y, X(mx), Y, "ln"), f.rect(X(q1), Y - 18, X(q3) - X(q1), 36, "liq"), f.line(X(md), Y - 18, X(md), Y + 18, "ln"), f.line(X(mn), Y - 9, X(mn), Y + 9, "ln"), f.line(X(mx), Y - 9, X(mx), Y + 9, "ln"));
    const et = (o && o.et) || d.map(String);
    d.forEach((v, i) => { if (et[i] !== "") s.add(f.line(X(v), 100, X(v), 108, "thin"), f.text(X(v), i === 1 || i === 3 ? Y - 24 : 124, et[i], { size: 11, cls: "mut" })); });
    if (o && o.not) s.add(f.text(296, 14, o.not, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  const dikd = (f, en, boy, et1, et2) => { const s = f.svg(310, 150), w = 40 + 160 * en, h = 30 + 80 * boy; s.add(f.rect(155 - w / 2, 75 - h / 2, w, h, "liq"), f.text(155, 75 + h / 2 + 18, et1, { size: 12, cls: "b" }), f.text(155 - w / 2 - 8, 79, et2, { size: 12, cls: "b", a: "end" })); return s; };
  const SEKIL = {
    "mat-9-eslenik-payda": [
      (v, f) => kutu(f, [v.a + " / (√" + v.m + " − √" + v.n + ")", "= k · (√" + v.m + " + √" + v.n + ")"], {}),
      (v, f) => dikd(f, 1, 0.5, "√" + v.m + " + √" + v.n, "√" + v.m + " − √" + v.n),
      (v, f) => kutu(f, ["1/(√2 + √1) + 1/(√3 + √2) + …", "… + 1/(√" + v.N * v.N + " + √" + (v.N * v.N - 1) + ")"], {}),
      (v, f) => dikd(f, 0.6, 0.6, "√" + v.m + " + √" + v.n, "√" + v.m + " + √" + v.n),
      (v, f) => kutu(f, ["p = √" + v.m + " + √" + v.n, "r = √" + v.m + " − √" + v.n], {}),
    ],
    "mat-9-liste-siralama": [
      (v, f) => liste(f, LISTE[v.j - 1], { alt: L(f, "yan yana: soldaki büyükse yer değiştir", "neighbours: swap if left is larger", "Nachbarn: tauschen, wenn links größer") }),
      (v, f) => liste(f, LISTE[v.j - 1], { alt: L(f, "yalnız 1. tur: 1–2, 2–3, 3–4, 4–5", "first pass only: 1–2, 2–3, 3–4, 4–5", "nur 1. Durchgang: 1–2, 2–3, 3–4, 4–5") }),
      (v, f) => liste(f, LISTE[v.j - 1], { alt: L(f, "1. turdan sonra 2. kutu ?", "box 2 after pass 1 ?", "Feld 2 nach Durchgang 1 ?") }),
      (v, f) => kutu(f, [L(f, v.n + " elemanlı liste", "list of " + v.n + " items", "Liste mit " + v.n + " Elementen"), L(f, "her turda tüm komşular karşılaştırılır", "every pass compares all neighbours", "jeder Durchgang vergleicht alle Nachbarn")], {}),
      (v, f) => kutu(f, [L(f, v.n + " elemanlı liste", "list of " + v.n + " items", "Liste mit " + v.n + " Elementen"), L(f, "baştan ve sondan birer eleman değiştir", "swap one from each end", "je eins von vorn und hinten tauschen")], {}),
    ],
    "mat-9-kutu-aykiri": [
      (v, f) => kutuGrafik(f, [v.mn, v.q1, v.md, v.q3, v.mx], { not: L(f, "sınav puanları", "test scores", "Testpunkte") }),
      (v, f) => kutuGrafik(f, [v.mn, v.q1, v.md, v.q3, v.mx], { not: L(f, "günlük adım (yüz)", "daily steps (hundreds)", "Tagesschritte (Hunderte)") }),
      (v, f) => kutuGrafik(f, [v.mn, v.q1, v.md, v.q3, v.mx], { not: L(f, "bekleme süresi (dk)", "waiting time (min)", "Wartezeit (min)") }),
      (v, f) => kutuGrafik(f, [v.mn, v.q1, v.md, v.q3, v.mx], { et: [String(v.mn), String(v.q1), "", String(v.q3), String(v.mx)], not: L(f, "paket kütlesi (g)", "parcel mass (g)", "Paketmasse (g)") }),
      (v, f) => kutuGrafik(f, [v.mn, v.q1, v.md, v.q3, v.mx], { not: L(f, "tam sayı veriler", "integer data", "ganzzahlige Daten") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Eşlenikle paydayı rasyonel yapma ----------
  add({
    id: "mat-9-eslenik-payda", topic: "mat-sayilar", level: 2,
    ...K({ m: { min: 3, max: 30 }, n: { min: 2, max: 29 }, k: { min: 1, max: 9 }, a: "k * (m - n)", x: "k", d1: "a", d2: "m - n", d3: "k + m", d4: "a * (m - n)" }, ["n < m", "sqrt(m) % 1 != 0", "sqrt(n) % 1 != 0", "m - n > 1"],
      T("{a} / (√{m} − √{n}) ifadesinin paydası eşleniği ile genişletilerek rasyonel yapıldığında ifade k · (√{m} + √{n}) biçiminde yazılıyor (şekil). k kaçtır?",
        "When the denominator of {a} / (√{m} − √{n}) is made rational by multiplying by its conjugate, the expression becomes k · (√{m} + √{n}) (figure). What is k?",
        "Wird der Nenner von {a} / (√{m} − √{n}) durch Erweitern mit dem konjugierten Ausdruck rational gemacht, entsteht k · (√{m} + √{n}) (Abbildung). Wie groß ist k?"),
      S(["Pay ve payda √{m} + √{n} ile çarpılır.", "Payda (√{m} − √{n})(√{m} + √{n}) = {m} − {n} = {=m-n} olur.", "k = {a} / {=m-n} = {x}."],
        ["Multiply top and bottom by √{m} + √{n}.", "The denominator becomes (√{m} − √{n})(√{m} + √{n}) = {m} − {n} = {=m-n}.", "k = {a} / {=m-n} = {x}."],
        ["Zähler und Nenner mit √{m} + √{n} multiplizieren.", "Der Nenner wird (√{m} − √{n})(√{m} + √{n}) = {m} − {n} = {=m-n}.", "k = {a} / {=m-n} = {x}."])),
    // Kurgular: eşlenikle paydadaki katsayı, kenarları eşlenik olan dikdörtgenin alanı, ardışık eşleniklerle sadeleşen toplam, iki kökün toplamının karesi olan kare alanı, eşlenik sayıların kareleri toplamı
    scenarios: [
      {},
      K({ m: { min: 3, max: 60 }, n: { min: 2, max: 59 }, x: "m - n", d1: "m + n", d2: "2 * (m - n)", d3: "x + 1", d4: "m" }, ["n < m", "sqrt(m) % 1 != 0", "sqrt(n) % 1 != 0"],
        T("Bir pano dikdörtgen biçimindedir; kenarlarından biri (√{m} + √{n}) m, diğeri (√{m} − √{n}) m'dir (şekil). Panonun alanı kaç m²'dir?",
          "A rectangular notice board has sides (√{m} + √{n}) m and (√{m} − √{n}) m (figure). What is its area, in m²?",
          "Eine rechteckige Pinnwand hat die Seiten (√{m} + √{n}) m und (√{m} − √{n}) m (Abbildung). Wie groß ist ihr Flächeninhalt in m²?"),
        S(["Alan = (√{m} + √{n})(√{m} − √{n}).", "İki terimin toplamı ile farkının çarpımı, karelerinin farkıdır: {m} − {n}.", "{x} m²."],
          ["Area = (√{m} + √{n})(√{m} − √{n}).", "Sum times difference equals the difference of squares: {m} − {n}.", "{x} m²."],
          ["Fläche = (√{m} + √{n})(√{m} − √{n}).", "Summe mal Differenz ergibt die Differenz der Quadrate: {m} − {n}.", "{x} m²."]), { unit: "m²" }),
      K({ N: { min: 2, max: 12 }, x: "N - 1", d1: "N", d2: "N * N - 1", d3: "N + 1", d4: "2 * N" }, [],
        T("1/(√2 + √1) + 1/(√3 + √2) + … + 1/(√{=N*N} + √{=N*N-1}) toplamı kaçtır (şekil)?",
          "What is the sum 1/(√2 + √1) + 1/(√3 + √2) + … + 1/(√{=N*N} + √{=N*N-1}) (figure)?",
          "Wie groß ist die Summe 1/(√2 + √1) + 1/(√3 + √2) + … + 1/(√{=N*N} + √{=N*N-1}) (Abbildung)?"),
        S(["Her terim eşleniğiyle genişletilir: 1/(√(i + 1) + √i) = √(i + 1) − √i.", "Toplam √2 − √1 + √3 − √2 + … + √{=N*N} − √{=N*N-1} olur; ara terimler birbirini götürür.", "√{=N*N} − √1 = {N} − 1 = {x}."],
          ["Multiply each term by its conjugate: 1/(√(i + 1) + √i) = √(i + 1) − √i.", "The sum becomes √2 − √1 + √3 − √2 + … + √{=N*N} − √{=N*N-1}; the middle terms cancel.", "√{=N*N} − √1 = {N} − 1 = {x}."],
          ["Jeden Term mit dem konjugierten Ausdruck erweitern: 1/(√(i + 1) + √i) = √(i + 1) − √i.", "Die Summe wird √2 − √1 + √3 − √2 + … + √{=N*N} − √{=N*N-1}; die mittleren Terme heben sich auf.", "√{=N*N} − √1 = {N} − 1 = {x}."])),
      K({ j: { min: 1, max: 5 }, p: { min: 2, max: 5 }, q: { min: 1, max: 4 }, t: "pick(j, 2, 3, 5, 6, 7)", m: "t * p * p", n: "t * q * q", x: "t * (p + q) * (p + q)", d1: "m + n", d2: "t * (p - q) * (p - q)", d3: "x + t", d4: "2 * t * p * q" }, ["q < p"],
        T("Bir kare halının bir kenarı (√{m} + √{n}) m'dir (şekil). Halının alanı kaç m²'dir?",
          "A square rug has side (√{m} + √{n}) m (figure). What is its area, in m²?",
          "Ein quadratischer Teppich hat die Seitenlänge (√{m} + √{n}) m (Abbildung). Wie groß ist seine Fläche in m²?"),
        S(["√{m} = {p}√{t} ve √{n} = {q}√{t} biçiminde yazılır.", "Kenar ({p} + {q})√{t} = {=p+q}√{t} olur.", "Alan ({=p+q}√{t})² = {=(p+q)*(p+q)} · {t} = {x} m²."],
          ["Write √{m} = {p}√{t} and √{n} = {q}√{t}.", "The side is ({p} + {q})√{t} = {=p+q}√{t}.", "Area ({=p+q}√{t})² = {=(p+q)*(p+q)} · {t} = {x} m²."],
          ["Schreibe √{m} = {p}√{t} und √{n} = {q}√{t}.", "Die Seite ist ({p} + {q})√{t} = {=p+q}√{t}.", "Fläche ({=p+q}√{t})² = {=(p+q)*(p+q)} · {t} = {x} m²."]), { unit: "m²" }),
      K({ m: { min: 3, max: 40 }, n: { min: 2, max: 39 }, x: "2 * (m + n)", d1: "m + n", d2: "2 * (m - n)", d3: "x + 2", d4: "4 * m" }, ["n < m", "sqrt(m) % 1 != 0", "sqrt(n) % 1 != 0"],
        T("p = √{m} + √{n} ve r = √{m} − √{n} sayıları veriliyor (şekil). p² + r² kaçtır?",
          "Let p = √{m} + √{n} and r = √{m} − √{n} (figure). What is p² + r²?",
          "Es sei p = √{m} + √{n} und r = √{m} − √{n} (Abbildung). Wie groß ist p² + r²?"),
        S(["p² = {m} + {n} + 2√{=m*n}, r² = {m} + {n} − 2√{=m*n}.", "Toplarken köklü terimler birbirini götürür.", "p² + r² = 2 · ({m} + {n}) = {x}."],
          ["p² = {m} + {n} + 2√{=m*n}, r² = {m} + {n} − 2√{=m*n}.", "The root terms cancel when adding.", "p² + r² = 2 · ({m} + {n}) = {x}."],
          ["p² = {m} + {n} + 2√{=m*n}, r² = {m} + {n} − 2√{=m*n}.", "Beim Addieren heben sich die Wurzelterme auf.", "p² + r² = 2 · ({m} + {n}) = {x}."])),
    ],
  });

  // ---------- 2) Yan yana değiştirerek sıralama algoritması ----------
  add({
    id: "mat-9-liste-siralama", topic: "mat-mantik", level: 2,
    ...K({ j: { min: 1, max: 6 }, l1: "pick(j, 42, 13, 38, 27, 56, 19)", l2: "pick(j, 17, 51, 22, 64, 18, 45)", l3: "pick(j, 35, 29, 9, 11, 33, 8)", l4: "pick(j, 8, 44, 47, 39, 7, 62)", l5: "pick(j, 26, 6, 15, 52, 41, 30)", x: "pick(j, 7, 6, 6, 4, 6, 4)", d1: "pick(j, 4, 3, 3, 3, 4, 2)", d2: "10", d3: "x + 1", d4: "2 * x" }, [],
      T("Bir algoritma {l1}, {l2}, {l3}, {l4}, {l5} listesini küçükten büyüğe sıralıyor. Her adımda yan yana iki sayıdan soldaki büyükse ikisinin yeri değiştiriliyor; liste sıralanana kadar baştan sona turlar tekrarlanıyor (şekil). Liste sıralanana kadar toplam kaç yer değiştirme yapılır?",
        "An algorithm sorts the list {l1}, {l2}, {l3}, {l4}, {l5} in increasing order. At each step, if the left of two neighbours is larger they are swapped; passes from start to end repeat until the list is sorted (figure). How many swaps are made in total?",
        "Ein Algorithmus sortiert die Liste {l1}, {l2}, {l3}, {l4}, {l5} aufsteigend. Ist von zwei Nachbarn der linke größer, werden sie getauscht; Durchgänge vom Anfang bis zum Ende wiederholen sich, bis die Liste sortiert ist (Abbildung). Wie viele Tausche gibt es insgesamt?"),
      S(["Her yer değiştirme, yanlış sırada duran tam bir sayı çiftini düzeltir.", "Yanlış sıradaki çiftler sayılır: soldaki sayının sağındaki daha küçük sayılar.", "Toplam {x} çift, yani {x} yer değiştirme."],
        ["Each swap fixes exactly one pair that is out of order.", "Count the out-of-order pairs: smaller numbers to the right of each number.", "{x} pairs in total, so {x} swaps."],
        ["Jeder Tausch behebt genau ein falsch geordnetes Paar.", "Zähle die falsch geordneten Paare: kleinere Zahlen rechts von jeder Zahl.", "Insgesamt {x} Paare, also {x} Tausche."])),
    // Kurgular: sıralanana kadar toplam yer değiştirme, yalnız ilk turdaki yer değiştirme, ilk turdan sonra ikinci kutudaki sayı, n elemanda bütün turlardaki karşılaştırma sayısı, listeyi ters çevirmek için değiştirme sayısı
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, l1: "pick(j, 42, 13, 38, 27, 56, 19)", l2: "pick(j, 17, 51, 22, 64, 18, 45)", l3: "pick(j, 35, 29, 9, 11, 33, 8)", l4: "pick(j, 8, 44, 47, 39, 7, 62)", l5: "pick(j, 26, 6, 15, 52, 41, 30)", x: "pick(j, 4, 3, 3, 3, 4, 2)", d1: "pick(j, 7, 6, 6, 4, 6, 4)", d2: "x + 1", d3: "2 * x + 1", d4: "10" }, [],
        T("Bir kütüphane görevlisi {l1}, {l2}, {l3}, {l4}, {l5} numaralı kitapları raf üzerinde soldan sağa yalnız bir kez geçerek düzenliyor: 1. ile 2., 2. ile 3., 3. ile 4., 4. ile 5. kitaba sırayla bakıyor ve soldaki numara büyükse ikisinin yerini değiştiriyor (şekil). Bu tek turda kaç yer değiştirme yapar?",
          "A librarian passes once from left to right over books numbered {l1}, {l2}, {l3}, {l4}, {l5}: comparing positions 1–2, 2–3, 3–4, 4–5 in turn and swapping when the left number is larger (figure). How many swaps happen in this single pass?",
          "Eine Bibliothekarin geht die Bücher mit den Nummern {l1}, {l2}, {l3}, {l4}, {l5} einmal von links nach rechts durch: Plätze 1–2, 2–3, 3–4, 4–5 der Reihe nach, getauscht wird, wenn die linke Nummer größer ist (Abbildung). Wie viele Tausche gibt es in diesem einen Durchgang?"),
        S(["Karşılaştırmalar sırayla yapılır; her değişiklik sonraki karşılaştırmayı etkiler.", "Turdaki en büyük sayı sona doğru taşınır.", "Bu turda {x} yer değiştirme olur."],
          ["Comparisons happen in order; each swap affects the next comparison.", "The largest number so far is carried to the end.", "There are {x} swaps in this pass."],
          ["Die Vergleiche erfolgen der Reihe nach; jeder Tausch beeinflusst den nächsten Vergleich.", "Die bisher größte Zahl wird ans Ende getragen.", "In diesem Durchgang gibt es {x} Tausche."])),
      K({ j: { min: 1, max: 6 }, l1: "pick(j, 42, 13, 38, 27, 56, 19)", l2: "pick(j, 17, 51, 22, 64, 18, 45)", l3: "pick(j, 35, 29, 9, 11, 33, 8)", l4: "pick(j, 8, 44, 47, 39, 7, 62)", l5: "pick(j, 26, 6, 15, 52, 41, 30)", x: "pick(j, 35, 29, 9, 11, 33, 8)", d1: "l2", d2: "l1", d3: "max(l4, l5)", d4: "x + 1" }, ["d3 != x"],
        T("{l1}, {l2}, {l3}, {l4}, {l5} listesinde soldan sağa bir tur yapılıyor: yan yana iki sayıdan soldaki büyükse yerleri değiştiriliyor (şekil). Bu turun sonunda listenin 2. kutusunda hangi sayı bulunur?",
          "One left-to-right pass is made over the list {l1}, {l2}, {l3}, {l4}, {l5}: of two neighbours, the larger left one is swapped to the right (figure). Which number is in box 2 after this pass?",
          "Über die Liste {l1}, {l2}, {l3}, {l4}, {l5} wird ein Durchgang von links nach rechts gemacht: Ist von zwei Nachbarn der linke größer, werden sie getauscht (Abbildung). Welche Zahl steht danach im Feld 2?"),
        S(["Önce 1. ve 2. kutu karşılaştırılır, sonra 2. ve 3. kutu.", "2. kutu, ilk iki karşılaştırmadan sonra bir daha değişmez.", "2. kutuda {x} kalır."],
          ["First boxes 1 and 2 are compared, then boxes 2 and 3.", "After the first two comparisons box 2 does not change again.", "Box 2 holds {x}."],
          ["Zuerst werden die Felder 1 und 2 verglichen, dann 2 und 3.", "Nach den ersten beiden Vergleichen ändert sich Feld 2 nicht mehr.", "In Feld 2 steht {x}."])),
      K({ n: { min: 4, max: 15 }, x: "n * (n - 1) / 2", d1: "n * n", d2: "(n - 1) * (n - 1)", d3: "n - 1", d4: "n * (n + 1) / 2" }, [],
        T("{n} elemanlı bir listede yan yana sıralama algoritması uygulanıyor. 1. turda tüm komşu çiftler karşılaştırılıyor, her turdan sonra son yere en büyük eleman yerleştiği için bir sonraki tur bir eksik karşılaştırma yapıyor; tek eleman kalana kadar devam ediliyor (şekil). Toplam kaç karşılaştırma yapılır?",
          "A neighbour-swapping sort runs on a list of {n} items. Pass 1 compares every neighbouring pair; after each pass the largest item is in place, so the next pass makes one comparison fewer, until one item is left (figure). How many comparisons in total?",
          "Ein Nachbartausch-Sortierverfahren läuft auf einer Liste mit {n} Elementen. Durchgang 1 vergleicht alle Nachbarpaare; danach steht das größte Element am Ende, also braucht der nächste Durchgang einen Vergleich weniger, bis ein Element übrig ist (Abbildung). Wie viele Vergleiche insgesamt?"),
        S(["1. turda {=n-1} karşılaştırma, sonra {=n-2}, …, en son 1.", "Toplam {=n-1} + {=n-2} + … + 1.", "{=n-1} · {n} / 2 = {x}."],
          ["Pass 1 makes {=n-1} comparisons, then {=n-2}, …, finally 1.", "Total {=n-1} + {=n-2} + … + 1.", "{=n-1} · {n} / 2 = {x}."],
          ["Durchgang 1 macht {=n-1} Vergleiche, dann {=n-2}, …, zuletzt 1.", "Insgesamt {=n-1} + {=n-2} + … + 1.", "{=n-1} · {n} / 2 = {x}."])),
      K({ n: { min: 6, max: 40 }, x: "floor(n / 2)", d1: "n", d2: "n - 1", d3: "x + 1", d4: "2 * n" }, [],
        T("{n} elemanlı bir listeyi ters çevirmek için bir algoritma 1. ile son elemanın, sonra 2. ile sondan 2. elemanın yerini değiştiriyor ve ortada buluşana kadar böyle devam ediyor (şekil). Kaç yer değiştirme yapılır?",
          "To reverse a list of {n} items an algorithm swaps the first and last items, then the second and second-to-last, and so on until it meets in the middle (figure). How many swaps are made?",
          "Um eine Liste mit {n} Elementen umzukehren, tauscht ein Algorithmus das erste mit dem letzten, dann das zweite mit dem vorletzten Element usw., bis er sich in der Mitte trifft (Abbildung). Wie viele Tausche gibt es?"),
        S(["Her yer değiştirme iki elemanı yerine koyar.", "{if:n % 2 == 1|Ortadaki eleman yerinde kalır. |}{=n-n%2} eleman çiftlere ayrılır.", "{=n-n%2} / 2 = {x}."],
          ["Each swap puts two items in place.", "{if:n % 2 == 1|The middle item stays. |}{=n-n%2} items form pairs.", "{=n-n%2} / 2 = {x}."],
          ["Jeder Tausch bringt zwei Elemente an ihren Platz.", "{if:n % 2 == 1|Das mittlere Element bleibt stehen. |}{=n-n%2} Elemente bilden Paare.", "{=n-n%2} / 2 = {x}."])),
    ],
  });

  // ---------- 3) Kutu grafiği, çeyrekler açıklığı ve aykırı değer ----------
  add({
    id: "mat-9-kutu-aykiri", topic: "mat-veri", level: 2,
    ...K({ q1: { min: 20, max: 60 }, k: { min: 2, max: 10 }, mm: { min: 1, max: 19 }, ra: { min: 1, max: 15 }, rb: { min: 1, max: 30 }, q3: "q1 + 2 * k", md: "q1 + mm", mn: "q1 - ra", mx: "q3 + rb", x: "q3 + 3 * k", d1: "q3 + 2 * k", d2: "mx", d3: "x + k", d4: "2 * k" }, ["mm < 2 * k", "(md - mn) * 250 >= 24 * (mx - mn)", "(mx - md) * 250 >= 24 * (mx - mn)", "(q3 - q1) * 250 >= 28 * (mx - mn)"],
      T("Şekildeki kutu grafiği bir sınıfın sınav puanlarını gösteriyor. Bir verinin aykırı sayılması için üçüncü çeyrek ile çeyrekler açıklığının 1,5 katının toplamından büyük olması gerekiyor. Bu üst sınır kaçtır?",
        "The box plot shows a class's test scores. A value counts as an outlier above if it is greater than the third quartile plus 1.5 times the interquartile range. What is this upper limit?",
        "Der Boxplot zeigt die Testpunkte einer Klasse. Ein Wert gilt nach oben als Ausreißer, wenn er größer ist als das dritte Quartil plus das 1,5-Fache des Quartilsabstands. Wie groß ist diese obere Grenze?"),
      S(["Grafikten Q1 = {q1} ve Q3 = {q3} okunur.", "Çeyrekler açıklığı {q3} − {q1} = {=2*k}; 1,5 katı {=3*k}.", "Üst sınır {q3} + {=3*k} = {x}."],
        ["From the plot Q1 = {q1} and Q3 = {q3}.", "Interquartile range {q3} − {q1} = {=2*k}; 1.5 times it is {=3*k}.", "Upper limit {q3} + {=3*k} = {x}."],
        ["Aus dem Diagramm Q1 = {q1} und Q3 = {q3}.", "Quartilsabstand {q3} − {q1} = {=2*k}; das 1,5-Fache ist {=3*k}.", "Obere Grenze {q3} + {=3*k} = {x}."])),
    // Kurgular: üst aykırı değer sınırı, çeyrekler açıklığı, alt aykırı değer sınırı, açıklık, aykırı sayılan en küçük tam sayı
    scenarios: [
      {},
      K({ q1: { min: 20, max: 60 }, k: { min: 2, max: 10 }, mm: { min: 1, max: 19 }, ra: { min: 1, max: 15 }, rb: { min: 1, max: 30 }, q3: "q1 + 2 * k", md: "q1 + mm", mn: "q1 - ra", mx: "q3 + rb", x: "2 * k", d1: "mx - mn", d2: "md - q1", d3: "q3 - md", d4: "4 * k" }, ["mm < 2 * k", "(md - mn) * 250 >= 24 * (mx - mn)", "(mx - md) * 250 >= 24 * (mx - mn)", "(q3 - q1) * 250 >= 28 * (mx - mn)"],
        T("Şekildeki kutu grafiği bir grubun günlük adım sayılarını (yüz adım olarak) gösteriyor. Verilerin ortadaki yarısının yayıldığı aralığın uzunluğu, yani çeyrekler açıklığı kaçtır?",
          "The box plot shows a group's daily steps (in hundreds). What is the interquartile range, the length covered by the middle half of the data?",
          "Der Boxplot zeigt die täglichen Schritte einer Gruppe (in Hunderten). Wie groß ist der Quartilsabstand, also die Länge, über die sich die mittlere Hälfte der Daten erstreckt?"),
        S(["Kutunun sol kenarı Q1 = {q1}, sağ kenarı Q3 = {q3}.", "Çeyrekler açıklığı Q3 − Q1'dir.", "{q3} − {q1} = {x}."],
          ["The box's left edge is Q1 = {q1}, the right edge Q3 = {q3}.", "The interquartile range is Q3 − Q1.", "{q3} − {q1} = {x}."],
          ["Der linke Rand der Box ist Q1 = {q1}, der rechte Q3 = {q3}.", "Der Quartilsabstand ist Q3 − Q1.", "{q3} − {q1} = {x}."])),
      K({ q1: { min: 25, max: 70 }, k: { min: 2, max: 8 }, mm: { min: 1, max: 15 }, ra: { min: 1, max: 15 }, rb: { min: 1, max: 30 }, q3: "q1 + 2 * k", md: "q1 + mm", mn: "q1 - ra", mx: "q3 + rb", x: "q1 - 3 * k", d1: "q1 - 2 * k", d2: "mn", d3: "q3 + 3 * k", d4: "2 * k" }, ["mm < 2 * k", "(md - mn) * 250 >= 24 * (mx - mn)", "(mx - md) * 250 >= 24 * (mx - mn)", "(q3 - q1) * 250 >= 28 * (mx - mn)"],
        T("Şekildeki kutu grafiği bir bankadaki bekleme sürelerini (dakika) gösteriyor. Birinci çeyrekten çeyrekler açıklığının 1,5 katı çıkarılarak bulunan alt sınırdan küçük veriler aykırı sayılıyor. Bu alt sınır kaçtır?",
          "The box plot shows waiting times (minutes) at a bank. Values below the first quartile minus 1.5 times the interquartile range count as outliers. What is this lower limit?",
          "Der Boxplot zeigt Wartezeiten (Minuten) in einer Bank. Werte unter dem ersten Quartil minus dem 1,5-Fachen des Quartilsabstands gelten als Ausreißer. Wie groß ist diese untere Grenze?"),
        S(["Q1 = {q1}, Q3 = {q3}; çeyrekler açıklığı {=2*k}.", "1,5 katı {=3*k}.", "Alt sınır {q1} − {=3*k} = {x}."],
          ["Q1 = {q1}, Q3 = {q3}; interquartile range {=2*k}.", "1.5 times it is {=3*k}.", "Lower limit {q1} − {=3*k} = {x}."],
          ["Q1 = {q1}, Q3 = {q3}; Quartilsabstand {=2*k}.", "Das 1,5-Fache ist {=3*k}.", "Untere Grenze {q1} − {=3*k} = {x}."])),
      K({ q1: { min: 20, max: 60 }, k: { min: 2, max: 10 }, mm: { min: 1, max: 19 }, ra: { min: 1, max: 15 }, rb: { min: 1, max: 30 }, q3: "q1 + 2 * k", md: "q1 + mm", mn: "q1 - ra", mx: "q3 + rb", x: "mx - mn", d1: "2 * k", d2: "mx", d3: "mx - q1", d4: "q3 - mn" }, ["mm < 2 * k", "(md - mn) * 250 >= 24 * (mx - mn)", "(mx - md) * 250 >= 24 * (mx - mn)", "(q3 - q1) * 250 >= 28 * (mx - mn)"],
        T("Şekildeki kutu grafiği bir depodaki paketlerin kütlelerini (gram) gösteriyor. Verilerin açıklığı, yani en büyük ile en küçük değer arasındaki fark kaçtır?",
          "The box plot shows parcel masses (grams) in a warehouse. What is the range of the data, the difference between the largest and smallest value?",
          "Der Boxplot zeigt Paketmassen (Gramm) in einem Lager. Wie groß ist die Spannweite, also der Unterschied zwischen größtem und kleinstem Wert?"),
        S(["Bıyıkların uçları en küçük ve en büyük değerdir: {mn} ve {mx}.", "Açıklık en büyük − en küçük.", "{mx} − {mn} = {x}."],
          ["The whisker ends are the smallest and largest values: {mn} and {mx}.", "Range = largest − smallest.", "{mx} − {mn} = {x}."],
          ["Die Enden der Antennen sind kleinster und größter Wert: {mn} und {mx}.", "Spannweite = größter − kleinster.", "{mx} − {mn} = {x}."])),
      K({ q1: { min: 20, max: 60 }, k: { min: 2, max: 10 }, mm: { min: 1, max: 19 }, ra: { min: 1, max: 15 }, rb: { min: 1, max: 30 }, q3: "q1 + 2 * k", md: "q1 + mm", mn: "q1 - ra", mx: "q3 + rb", x: "q3 + 3 * k + 1", d1: "q3 + 3 * k", d2: "q3 + 2 * k + 1", d3: "x + k", d4: "mx + 1" }, ["mm < 2 * k", "(md - mn) * 250 >= 24 * (mx - mn)", "(mx - md) * 250 >= 24 * (mx - mn)", "(q3 - q1) * 250 >= 28 * (mx - mn)"],
        T("Şekildeki kutu grafiğindeki veriler tam sayıdır. Veri kümesine eklenen yeni bir tam sayının üst aykırı değer sayılması için Q3 + 1,5 · (Q3 − Q1) değerinden büyük olması gerekiyor. Aykırı sayılan en küçük tam sayı kaçtır? (Q1 ve Q3 değişmiyor kabul edilecek.)",
          "The data in the box plot are integers. A new integer added to the data counts as an upper outlier if it is greater than Q3 + 1.5 · (Q3 − Q1). What is the smallest integer that counts as an outlier? (Assume Q1 and Q3 do not change.)",
          "Die Daten im Boxplot sind ganzzahlig. Eine neue ganze Zahl gilt als oberer Ausreißer, wenn sie größer ist als Q3 + 1,5 · (Q3 − Q1). Welches ist die kleinste ganze Zahl, die als Ausreißer zählt? (Q1 und Q3 bleiben gleich.)"),
        S(["Q3 + 1,5 · ({q3} − {q1}) = {q3} + {=3*k} = {=q3+3*k}.", "Aykırı olmak için bu değerden büyük olmalı.", "En küçük tam sayı {x}."],
          ["Q3 + 1.5 · ({q3} − {q1}) = {q3} + {=3*k} = {=q3+3*k}.", "An outlier must be greater than this.", "The smallest integer is {x}."],
          ["Q3 + 1,5 · ({q3} − {q1}) = {q3} + {=3*k} = {=q3+3*k}.", "Ein Ausreißer muss größer sein.", "Die kleinste ganze Zahl ist {x}."])),
    ],
  });
})();
