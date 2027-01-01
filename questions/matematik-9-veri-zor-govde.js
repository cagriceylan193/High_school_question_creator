// MATEMATİK · 9. sınıf (Maarif MAT.9.6 istatistiksel araştırma: tek nicel değişken; ortalama, ortanca, tepe değer,
// açıklık, çeyrekler açıklığı; veriyi uygun grafikle gösterme ve grafikleri eleştirel okuma), zor düzey: gövde-yaprak
// gösterimi, nokta grafiğinde veri ekleme ve çıkarma, yanıltıcı grafikler (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-veri-zor-govde.js veriyi listeye açıp sıralar, ortanca ve
// çeyrekleri sıralı listeyi ikiye bölerek okur, ekleme ve çıkarmaları tek tek deneyerek sayar.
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
  // gövde-yaprak: satirlar = [[gövde, [yapraklar]]]
  const govdeYaprak = (f, satirlar, anahtar, not) => {
    const h = 52 + 30 * satirlar.length, s = f.svg(310, h + (not ? 40 : 22));
    s.add(f.text(70, 30, L(f, "Gövde", "Stem", "Stamm"), { size: 12, cls: "b" }), f.text(190, 30, L(f, "Yaprak", "Leaf", "Blatt"), { size: 12, cls: "b" }), f.line(40, 40, 290, 40, "ln"), f.line(100, 16, 100, h - 4, "ln"));
    satirlar.forEach(([g, Y], i) => { const y = 62 + 30 * i; s.add(f.text(70, y, String(g), { size: 13 })); Y.forEach((l, j) => s.add(f.text(124 + 26 * j, y, String(l), { size: 13, cls: l === "?" ? "b" : undefined }))); });
    s.add(f.text(155, h + 12, anahtar, { size: 11, cls: "mut" }));
    if (not) s.add(f.text(155, h + 32, not, { size: 11, cls: "mut" }));
    return s;
  };
  // nokta grafiği: değerler a..a+4, sıklıklar F (null = bilinmiyor)
  const noktaG = (f, a, F, not) => {
    const s = f.svg(310, 178), X = (i) => 50 + 52 * i;
    F.forEach((n, i) => { if (n === null) s.add(f.text(X(i), 112, "?", { size: 16, cls: "b" })); else for (let j = 1; j <= n; j++) s.add(f.circle(X(i), 128 - 15 * j, 6, "liq2"), f.circle(X(i), 128 - 15 * j, 6, "thin")); });
    s.add(f.line(24, 136, 286, 136, "ln"));
    for (let i = 0; i < 5; i++) s.add(f.line(X(i), 133, X(i), 139, "ln"), f.text(X(i), 154, String(a + i), { size: 11 }));
    if (not) s.add(f.text(155, 172, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği: eksen min'den başlar
  const sutunG = (f, B, min, adim, not) => {
    const mx = Math.max(...B.map((b) => b[1])), max = min + adim * Math.ceil((mx - min) / adim), s = f.svg(310, not ? 220 : 200), Y = (v) => 170 - ((v - min) / (max - min)) * 140;
    for (let v = min; v <= max; v += adim) s.add(f.line(52, Y(v), 290, Y(v), "grid"), f.text(46, Y(v) + 4, String(v), { size: 10, a: "end" }));
    s.add(f.line(52, 170, 290, 170, "ln"), f.line(52, 24, 52, 170, "ln"));
    B.forEach(([ad, v], i) => { const x = 90 + 90 * i; s.add(f.rect(x, Y(v), 50, 170 - Y(v), "liq"), f.rect(x, Y(v), 50, 170 - Y(v), "thin"), f.text(x + 25, Y(v) - 6, String(v), { size: 11, cls: "b" }), f.text(x + 25, 186, ad, { size: 11 })); });
    if (not) s.add(f.text(171, 212, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: eşit aralıklı çizilmiş etiketler
  const cizgiG = (f, X, Yd, not) => {
    const lo = 10 * Math.floor(Math.min(...Yd) / 10) - 10, hi = 10 * Math.ceil(Math.max(...Yd) / 10) + 10, s = f.svg(310, 210), st = Math.max(10, 10 * Math.ceil((hi - lo) / 60)), Y = (v) => 170 - ((v - lo) / (hi - lo)) * 140, px = (i) => 80 + 66 * i;
    for (let v = lo; v <= hi; v += st) s.add(f.line(52, Y(v), 290, Y(v), "grid"), f.text(46, Y(v) + 4, String(v), { size: 10, a: "end" }));
    s.add(f.line(52, 170, 290, 170, "ln"), f.line(52, 24, 52, 170, "ln"), f.polyline(Yd.map((v, i) => [px(i), Y(v)]), "ln"));
    Yd.forEach((v, i) => s.add(f.dot(px(i), Y(v), 4), f.text(px(i), Y(v) - 9, String(v), { size: 11, cls: "b", halo: true }), f.text(px(i), 186, String(X[i]), { size: 11 })));
    if (not) s.add(f.text(171, 204, not, { size: 11, cls: "mut" }));
    return s;
  };
  // iki ayrı ölçekli tek sütunlu grafik
  const ikiPanel = (f, P) => {
    const s = f.svg(310, 214);
    P.forEach(([ad, adim, h], k) => { const x0 = 40 + 150 * k, Y = (u) => 170 - 26 * u; for (let u = 0; u <= 5; u++) s.add(f.line(x0, Y(u), x0 + 100, Y(u), "grid"), f.text(x0 - 5, Y(u) + 4, String(u * adim), { size: 10, a: "end" })); s.add(f.line(x0, 170, x0 + 100, 170, "ln"), f.line(x0, 34, x0, 170, "ln"), f.rect(x0 + 30, Y(h), 40, 26 * h, "liq"), f.rect(x0 + 30, Y(h), 40, 26 * h, "thin"), f.text(x0 + 50, 192, ad, { size: 12, cls: "b" })); });
    return s;
  };
  // kare simgeler: kenar oranı k
  const simgeG = (f, k, y1, y2, s1, s2) => {
    const s = f.svg(310, 200), a = 120 / k;
    s.add(f.rect(40, 150 - a, a, a, "liq"), f.rect(40, 150 - a, a, a, "thin"), f.rect(150, 30, 120, 120, "liq"), f.rect(150, 30, 120, 120, "thin"));
    s.add(f.text(40 + a / 2, 170, String(y1), { size: 11, cls: "b" }), f.text(40 + a / 2, 188, String(s1), { size: 11 }), f.text(210, 170, String(y2), { size: 11, cls: "b" }), f.text(210, 188, String(s2), { size: 11 }));
    return s;
  };

  const SEKIL = {
    "mat-9-govde-yaprak-zor": [
      (v, f) => govdeYaprak(f, [[v.t, [v.l1, v.l2, v.l3]], [v.t + 1, [v.m1, v.m2, v.m3, v.m4]], [v.t + 2, [v.n1, v.n2, v.n3, v.n4]]], L(f, "anahtar: ", "key: ", "Schlüssel: ") + v.t + " | " + v.l1 + " = " + (v.A + v.l1), L(f, "maçlarda atılan sayılar", "points per match", "Punkte pro Spiel")),
      (v, f) => govdeYaprak(f, [[v.t, [v.l1, v.l2, v.l3]], [v.t + 1, [v.m1, "?", v.m3, v.m4]], [v.t + 2, [v.n1, v.n2, v.n3, v.n4]]], L(f, "anahtar: ", "key: ", "Schlüssel: ") + (v.t + 2) + " | " + v.n1 + " = " + (v.C + v.n1), L(f, "yapraklar küçükten büyüğe", "leaves in increasing order", "Blätter aufsteigend")),
      (v, f) => govdeYaprak(f, [[v.t, [v.l1, v.l2, v.l3]], [v.t + 1, [v.m1, v.m2, v.m3, v.m4]], [v.t + 2, [v.n1, v.n2, v.n3, v.n4]]], L(f, "anahtar: ", "key: ", "Schlüssel: ") + (v.t + 1) + " | " + v.m1 + " = " + (v.B + v.m1), L(f, "11 günün ölçümleri", "readings on 11 days", "Messwerte an 11 Tagen")),
      (v, f) => govdeYaprak(f, [[v.t, [v.l1, v.l2, v.l3]], [v.t + 1, [v.m1, v.m2, v.m3, v.m4]], [v.t + 2, [v.n1, v.n2, v.n3, v.n4]]], L(f, "anahtar: ", "key: ", "Schlüssel: ") + v.t + " | " + v.l2 + " = " + (v.A + v.l2), L(f, "okuma süreleri (dakika)", "reading times (minutes)", "Lesezeiten (Minuten)")),
      (v, f) => govdeYaprak(f, [[v.t, [v.l1, v.l2, v.l3]], [v.t + 1, [v.m1, v.m2, v.m3, v.m4]], [v.t + 2, [v.n1, v.n2, v.n3, v.n4]]], L(f, "anahtar: ", "key: ", "Schlüssel: ") + (v.t + 2) + " | " + v.n4 + " = " + (v.C + v.n4), L(f, "fidan boyları (cm)", "seedling heights (cm)", "Setzlingshöhen (cm)")),
    ],
    "mat-9-nokta-grafik-zor": [
      (v, f) => noktaG(f, v.a, [v.f1, v.f2, v.f3, v.f4, v.f5], L(f, "haftalık spor saati", "hours of sport per week", "Sportstunden pro Woche")),
      (v, f) => noktaG(f, v.a, [v.f1, v.f2, v.f3, v.f4, null], L(f, "günde satılan pasta", "cakes sold per day", "verkaufte Kuchen pro Tag")),
      (v, f) => noktaG(f, v.a, [v.f1, v.f2, v.f3, v.f4, v.f5], L(f, "günde içilen su (bardak)", "glasses of water per day", "Gläser Wasser pro Tag")),
      (v, f) => noktaG(f, v.a, [v.f1, v.f2, v.f3, v.f4, v.f5], L(f, "ayda okunan kitap", "books read per month", "Bücher pro Monat")),
      (v, f) => noktaG(f, v.a, [v.f1, v.f2, v.f3, v.f4, v.f5], L(f, "bir ayda yapılan bisiklet turu", "bike rides per month", "Radtouren pro Monat")),
    ],
    "mat-9-yaniltici-grafik-zor": [
      (v, f) => sutunG(f, [["A", v.A], ["B", v.B]], v.b, Math.max(5, 5 * Math.ceil((v.A - v.b) / 25)), L(f, "dikey eksen " + v.b + " değerinden başlıyor", "the vertical axis starts at " + v.b, "die senkrechte Achse beginnt bei " + v.b)),
      (v, f) => sutunG(f, [[L(f, "bu yıl", "this year", "dieses Jahr"), v.A], [L(f, "geçen yıl", "last year", "letztes Jahr"), v.B]], v.b, 10, L(f, "dikey eksen " + v.b + " değerinden başlıyor", "the vertical axis starts at " + v.b, "die senkrechte Achse beginnt bei " + v.b)),
      (v, f) => simgeG(f, v.k, v.y1, v.y1 + 1, v.s1, v.s1 * v.k),
      (v, f) => cizgiG(f, [v.Y, v.Y + 1, v.Y + 3, v.Y + 6], [v.y1, v.y2, v.y3, v.y4], L(f, "yıllar eşit aralıkla çizilmiş", "years drawn equally spaced", "Jahre gleichmäßig gezeichnet")),
      (v, f) => ikiPanel(f, [["P", v.s1, v.hp], ["Q", v.s2, v.hq]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Gövde-yaprak gösterimi ----------
  const GV = {
    t: { min: 1, max: 6 }, A: "10 * t", B: "10 * t + 10", C: "10 * t + 20",
    l1: { min: 0, max: 3 }, u2: { min: 0, max: 3 }, u3: { min: 0, max: 3 }, l2: "l1 + u2", l3: "l2 + u3",
    m1: { min: 0, max: 2 }, v2: { min: 0, max: 3 }, v3: { min: 0, max: 2 }, v4: { min: 0, max: 3 }, m2: "m1 + v2", m3: "m2 + v3", m4: "m3 + v4",
    n1: { min: 0, max: 2 }, w2: { min: 0, max: 3 }, w3: { min: 0, max: 3 }, w4: { min: 0, max: 3 }, n2: "n1 + w2", n3: "n2 + w3", n4: "n3 + w4",
    Sm: "3 * A + 4 * B + 4 * C + l1 + l2 + l3 + m1 + m2 + m3 + m4 + n1 + n2 + n3 + n4", o: "Sm / 11",
  };
  const GW = ["m4 <= 9", "n4 <= 9"];
  const USTU = "if(A + l1 > o, 1, 0) + if(A + l2 > o, 1, 0) + if(A + l3 > o, 1, 0) + if(B + m1 > o, 1, 0) + if(B + m2 > o, 1, 0) + if(B + m3 > o, 1, 0) + if(B + m4 > o, 1, 0) + if(C + n1 > o, 1, 0) + if(C + n2 > o, 1, 0) + if(C + n3 > o, 1, 0) + if(C + n4 > o, 1, 0)";
  add({
    id: "mat-9-govde-yaprak-zor", topic: "mat-veri", level: 3,
    ...K({ ...GV, x: "20 + n2 - l3", d1: "20 + n4 - l1", d2: "10 + n2 - m3", d3: "30 + n2 - l3", d4: "10 + m3 - l3" }, GW,
      T("Bir basketbolcunun 11 maçta attığı sayılar şekildeki gövde-yaprak gösteriminde verilmiştir. Bu verinin çeyrekler açıklığı kaçtır?",
        "The points a basketball player scored in 11 matches are shown in the stem-and-leaf plot in the figure. What is the interquartile range of the data?",
        "Die Punkte einer Basketballperson in 11 Spielen stehen im Stamm-Blatt-Diagramm der Abbildung. Wie groß ist der Interquartilsabstand?"),
      S(["Sıralı 11 verinin ortancası 6. veri: {=B+m3}.", "Alt yarının (ilk 5 veri) ortancası 3. veri: Ç1 = {=A+l3}; üst yarının ortancası 9. veri: Ç3 = {=C+n2}.", "Çeyrekler açıklığı {=C+n2} − {=A+l3} = {x}."],
        ["The median of the 11 ordered values is the 6th: {=B+m3}.", "The lower half (first 5) has median the 3rd value: Q1 = {=A+l3}; the upper half has median the 9th: Q3 = {=C+n2}.", "IQR = {=C+n2} − {=A+l3} = {x}."],
        ["Der Median der 11 geordneten Werte ist der 6.: {=B+m3}.", "Die untere Hälfte (erste 5) hat als Median den 3. Wert: Q1 = {=A+l3}; die obere den 9.: Q3 = {=C+n2}.", "IQR = {=C+n2} − {=A+l3} = {x}."])),
    // Kurgular: çeyrekler açıklığı, ortalamadan silinmiş yaprak, büyük bir veri eklenince ortanca, ortalamadan büyük veri sayısı, ortalama ile ortanca farkı
    scenarios: [
      {},
      K({ ...GV, x: "B + m2", d1: "x + 10", d2: "x - 10", d3: "x + 1", d4: "x - 1" }, [...GW, "Sm % 11 == 0"],
        T("Bir sınavda 11 öğrencinin aldığı puanlar şekildeki gövde-yaprak gösteriminde verilmiş, yapraklardan biri silinmiştir. Yapraklar her satırda küçükten büyüğe yazıldığına ve puanların ortalaması {o} olduğuna göre silinen puan kaçtır?",
          "The scores of 11 students in a test are shown in the stem-and-leaf plot; one leaf has been erased. The leaves in each row are in increasing order and the mean is {o}. What is the erased score?",
          "Die Punkte von 11 Lernenden stehen im Stamm-Blatt-Diagramm; ein Blatt fehlt. Die Blätter jeder Zeile sind aufsteigend und der Mittelwert ist {o}. Welche Punktzahl fehlt?"),
        S(["11 puanın toplamı 11 · {o} = {Sm}.", "Görünen 10 puanın toplamı {=Sm-B-m2}.", "Silinen puan {Sm} − {=Sm-B-m2} = {x}."],
          ["The 11 scores add up to 11 · {o} = {Sm}.", "The 10 visible scores add up to {=Sm-B-m2}.", "The erased score is {Sm} − {=Sm-B-m2} = {x}."],
          ["Die 11 Punktzahlen ergeben 11 · {o} = {Sm}.", "Die 10 sichtbaren ergeben {=Sm-B-m2}.", "Die fehlende ist {Sm} − {=Sm-B-m2} = {x}."])),
      K({ ...GV, e: { min: 1, max: 9 }, yv: "C + n4 + e", x: "B + (m3 + m4) / 2", d1: "B + m3", d2: "B + m4 + 1", d3: "x + 5", d4: "C + n1" }, [...GW, "(m3 + m4) % 2 == 0"],
        T("Bir kafenin 11 günde ağırladığı müşteri sayıları şekildeki gövde-yaprak gösteriminde verilmiştir. 12. gün kafeye {yv} müşteri gelirse 12 günlük verinin ortancası kaç olur?",
          "The numbers of customers a café served on 11 days are shown in the stem-and-leaf plot. If {yv} customers come on the 12th day, what is the median of the 12 days?",
          "Die Gästezahlen eines Cafés an 11 Tagen stehen im Stamm-Blatt-Diagramm. Kommen am 12. Tag {yv} Gäste, wie groß ist der Median der 12 Tage?"),
        S(["{yv} bütün verilerden büyüktür; sıralı listenin sonuna eklenir.", "12 verinin ortancası 6. ve 7. verilerin ortalamasıdır: {=B+m3} ve {=B+m4}.", "Ortanca ({=B+m3} + {=B+m4}) / 2 = {x}."],
          ["{yv} is larger than every value, so it goes to the end of the ordered list.", "The median of 12 values is the mean of the 6th and 7th: {=B+m3} and {=B+m4}.", "Median ({=B+m3} + {=B+m4}) / 2 = {x}."],
          ["{yv} ist größer als alle Werte und kommt ans Ende der geordneten Liste.", "Der Median von 12 Werten ist der Mittelwert des 6. und 7.: {=B+m3} und {=B+m4}.", "Median ({=B+m3} + {=B+m4}) / 2 = {x}."])),
      K({ ...GV, x: USTU, d1: "11 - x", d2: "x + 1", d3: "x + 2", d4: "if(x > 1, x - 1, x + 3)" }, [...GW, "Sm % 11 == 0"],
        T("11 öğrencinin bir günde kitap okumaya ayırdığı süreler (dakika) şekildeki gövde-yaprak gösteriminde verilmiştir. Okuma süresi bu verinin ortalamasından uzun olan kaç öğrenci vardır?",
          "The minutes 11 students spent reading in one day are shown in the stem-and-leaf plot. How many students read for longer than the mean of the data?",
          "Die Leseminuten von 11 Lernenden an einem Tag stehen im Stamm-Blatt-Diagramm. Wie viele lasen länger als der Mittelwert?"),
        S(["Verilerin toplamı {Sm}; ortalama {Sm} / 11 = {o} dakika.", "Gösterimde {o} değerinden büyük olan veriler tek tek sayılır.", "Ortalamadan uzun okuyan {x} öğrenci vardır."],
          ["The values add up to {Sm}; the mean is {Sm} / 11 = {o} minutes.", "Count the values in the plot that are greater than {o}.", "{x} students read longer than the mean."],
          ["Die Summe ist {Sm}; der Mittelwert {Sm} / 11 = {o} Minuten.", "Man zählt die Werte über {o}.", "{x} Lernende lasen länger als der Mittelwert."])),
      K({ ...GV, x: "abs(o - B - m3)", d1: "x + 1", d2: "x + 2", d3: "abs(o - A - l3)", d4: "abs(o - C - n2)" }, [...GW, "Sm % 11 == 0"],
        T("Bir okul bahçesindeki 11 fidanın boyları (cm) şekildeki gövde-yaprak gösteriminde verilmiştir. Boyların ortalaması ile ortancası arasındaki fark kaç santimetredir?",
          "The heights (cm) of 11 seedlings in a school garden are shown in the stem-and-leaf plot. What is the difference between the mean and the median of the heights, in centimetres?",
          "Die Höhen (cm) von 11 Setzlingen im Schulgarten stehen im Stamm-Blatt-Diagramm. Wie viele Zentimeter beträgt der Unterschied zwischen Mittelwert und Median?"),
        S(["Boyların toplamı {Sm}; ortalama {Sm} / 11 = {o} cm.", "Ortanca sıralı 6. veridir: {=B+m3} cm.", "Fark |{o} − {=B+m3}| = {x} cm."],
          ["The heights add up to {Sm}; the mean is {Sm} / 11 = {o} cm.", "The median is the 6th ordered value: {=B+m3} cm.", "Difference |{o} − {=B+m3}| = {x} cm."],
          ["Die Summe ist {Sm}; der Mittelwert {Sm} / 11 = {o} cm.", "Der Median ist der 6. geordnete Wert: {=B+m3} cm.", "Unterschied |{o} − {=B+m3}| = {x} cm."])),
    ],
  });

  // ---------- 2) Nokta grafiği ----------
  const NV = { a: { min: 1, max: 6 }, f1: { min: 1, max: 5 }, f2: { min: 1, max: 5 }, f3: { min: 1, max: 5 }, f4: { min: 1, max: 5 }, f5: { min: 1, max: 5 }, N: "f1 + f2 + f3 + f4 + f5", Sm: "a * N + f2 + 2 * f3 + 3 * f4 + 4 * f5" };
  add({
    id: "mat-9-nokta-grafik-zor", topic: "mat-veri", level: 3, kesir: true,
    ...K({ ...NV, c: "f1 + f2 + f3", x: "f1 + f2 + f3 - f4 - f5 + 1", d1: "x + 1", d2: "x + 2", d3: "f1 + f2 + f3", d4: "2 * x" }, [],
      T("Bir sınıftaki öğrencilerin haftalık spor saatleri şekildeki nokta grafiğinde gösterilmiştir. Sınıfa haftada {=a+4} saat spor yapan öğrencilerden en az kaç kişi katılırsa verinin ortancası {=a+3} olur?",
        "The weekly hours of sport of the students in a class are shown in the dot plot. At least how many new students who do {=a+4} hours a week must join so that the median becomes {=a+3}?",
        "Die wöchentlichen Sportstunden einer Klasse stehen im Punktdiagramm. Wie viele neue Lernende mit {=a+4} Stunden müssen mindestens dazukommen, damit der Median {=a+3} wird?"),
      S(["{=a+3} sayısından küçük {c} veri vardır; ortancanın {=a+3} olması için bunlar verilerin yarısından az kalmalıdır.", "Veri sayısı en az 2 · {c} + 1 = {=2*c+1} olmalıdır; şu an {N} veri var.", "En az {=2*c+1} − {N} = {x} kişi katılmalıdır."],
        ["{c} values are below {=a+3}; for the median to be {=a+3} they must be fewer than half of the data.", "So there must be at least 2 · {c} + 1 = {=2*c+1} values; there are {N} now.", "At least {=2*c+1} − {N} = {x} students must join."],
        ["{c} Werte liegen unter {=a+3}; für den Median {=a+3} müssen sie weniger als die Hälfte sein.", "Also braucht man mindestens 2 · {c} + 1 = {=2*c+1} Werte; jetzt sind es {N}.", "Mindestens {=2*c+1} − {N} = {x} müssen dazukommen."])),
    // Kurgular: ortancayı değiştirmek için en az ekleme, ortalamadan silinmiş sıklık, ortalama ile ortanca farkı, tepe değeri tek yapmak için en az ekleme, en küçük değerler çıkınca ortanca
    scenarios: [
      {},
      K({ ...NV, o: "Sm / N", No: "N - f5", So: "Sm - (a + 4) * f5", x: "f5", d1: "x + 1", d2: "x + 2", d3: "N", d4: "o" }, ["Sm % N == 0"],
        T("Bir pastanenin bazı günlerde sattığı pasta sayıları şekildeki nokta grafiğinde gösterilmiştir; {=a+4} pasta satılan günlerin sayısı silinmiştir. Günlük ortalama satış {o} pasta olduğuna göre {=a+4} pasta satılan kaç gün vardır?",
          "The numbers of cakes a bakery sold on some days are shown in the dot plot; the number of days with {=a+4} cakes has been erased. The daily mean is {o} cakes. On how many days were {=a+4} cakes sold?",
          "Die an einigen Tagen verkauften Kuchen einer Bäckerei stehen im Punktdiagramm; die Zahl der Tage mit {=a+4} Kuchen fehlt. Der Tagesmittelwert ist {o} Kuchen. An wie vielen Tagen wurden {=a+4} Kuchen verkauft?"),
        S(["Görünen {No} günde toplam {So} pasta satılmıştır.", "Bilinmeyen gün sayısı g olsun: ({So} + {=a+4} · g) / ({No} + g) = {o}.", "Denklem çözülünce g = {x} bulunur."],
          ["On the {No} visible days {So} cakes were sold.", "Let g be the unknown number of days: ({So} + {=a+4} · g) / ({No} + g) = {o}.", "Solving gives g = {x}."],
          ["An den {No} sichtbaren Tagen wurden {So} Kuchen verkauft.", "Die unbekannte Zahl der Tage sei g: ({So} + {=a+4} · g) / ({No} + g) = {o}.", "Lösen ergibt g = {x}."])),
      K({ ...NV, p: "(N + 1) / 2", md: "if(p <= f1, a, if(p <= f1 + f2, a + 1, if(p <= f1 + f2 + f3, a + 2, if(p <= f1 + f2 + f3 + f4, a + 3, a + 4))))", x: "abs(Sm / N - md)", d1: "x + 1", d2: "x + 1 / 2", d3: "2 * x", d4: "abs(Sm / (N - 1) - md)" }, ["N % 2 == 1"],
        T("Bir grup kişinin günde içtiği su miktarları (bardak) şekildeki nokta grafiğinde gösterilmiştir. Bu verinin ortalaması ile ortancası arasındaki fark kaç bardaktır?",
          "The glasses of water some people drink per day are shown in the dot plot. What is the difference between the mean and the median of the data, in glasses?",
          "Die täglich getrunkenen Gläser Wasser einer Gruppe stehen im Punktdiagramm. Wie groß ist der Unterschied zwischen Mittelwert und Median in Gläsern?"),
        S(["{N} veri vardır; toplamları {Sm}, ortalama {=Sm/N:k}.", "Ortanca sıralı {p}. veridir: {md}.", "Fark |{=Sm/N:k} − {md}| = {x:k}."],
          ["There are {N} values with sum {Sm}; the mean is {=Sm/N:k}.", "The median is the {p}th ordered value: {md}.", "Difference |{=Sm/N:k} − {md}| = {x:k}."],
          ["Es gibt {N} Werte mit Summe {Sm}; der Mittelwert ist {=Sm/N:k}.", "Der Median ist der {p}. geordnete Wert: {md}.", "Unterschied |{=Sm/N:k} − {md}| = {x:k}."])),
      K({ ...NV, mx: "max(f2, f3, f4, f5)", x: "mx - f1 + 1", d1: "x + 1", d2: "mx - f1", d3: "mx", d4: "x + 2" }, [],
        T("Bir kulüpteki üyelerin bir ayda okuduğu kitap sayıları şekildeki nokta grafiğinde gösterilmiştir. Kulübe ayda {a} kitap okuyan en az kaç üye katılırsa verinin tek tepe değeri {a} olur?",
          "The numbers of books the members of a club read in a month are shown in the dot plot. At least how many new members who read {a} books a month must join so that {a} becomes the only mode?",
          "Die Bücherzahlen pro Monat der Mitglieder eines Vereins stehen im Punktdiagramm. Wie viele neue Mitglieder mit {a} Büchern müssen mindestens beitreten, damit {a} der einzige Modalwert wird?"),
        S(["Şu an {a} değerinin sıklığı {f1}; diğer değerlerin en büyük sıklığı {mx}.", "Tek tepe değer olması için sıklığı en az {=mx+1} olmalıdır.", "En az {=mx+1} − {f1} = {x} üye katılmalıdır."],
          ["Now {a} occurs {f1} times; the largest other frequency is {mx}.", "To be the only mode it needs at least {=mx+1}.", "At least {=mx+1} − {f1} = {x} members must join."],
          ["Jetzt kommt {a} {f1}-mal vor; die größte andere Häufigkeit ist {mx}.", "Als einziger Modalwert braucht er mindestens {=mx+1}.", "Mindestens {=mx+1} − {f1} = {x} müssen beitreten."])),
      K({ ...NV, M: "N - f1", p2: "(N - f1 + 1) / 2", x: "if(p2 <= f2, a + 1, if(p2 <= f2 + f3, a + 2, if(p2 <= f2 + f3 + f4, a + 3, a + 4)))", d1: "x + 2", d2: "x + 1", d3: "x + 3", d4: "x - 1" }, ["(N - f1) % 2 == 1"],
        T("Bir bisiklet grubundaki kişilerin bir ayda yaptığı tur sayıları şekildeki nokta grafiğinde gösterilmiştir. Ayda {a} tur yapan kişiler gruptan ayrılırsa kalanların tur sayılarının ortancası kaç olur?",
          "The numbers of rides the members of a cycling group made in a month are shown in the dot plot. If those who made {a} rides leave the group, what is the median of the remaining numbers?",
          "Die Radtouren pro Monat einer Gruppe stehen im Punktdiagramm. Wenn die Personen mit {a} Touren gehen, wie groß ist der Median der übrigen?"),
        S(["{f1} kişi ayrılınca {M} veri kalır.", "Kalan verilerin ortancası sıralı {p2}. veridir.", "Grafikte {=a+1} değerinden başlayarak sayılınca {p2}. veri {x} bulunur."],
          ["After {f1} leave, {M} values remain.", "Their median is the {p2}th ordered value.", "Counting from {=a+1} in the plot, the {p2}th value is {x}."],
          ["Nach dem Weggang von {f1} bleiben {M} Werte.", "Ihr Median ist der {p2}. geordnete Wert.", "Zählt man ab {=a+1}, ist der {p2}. Wert {x}."])),
    ],
  });

  // ---------- 3) Yanıltıcı grafikler ----------
  add({
    id: "mat-9-yaniltici-grafik-zor", topic: "mat-veri", level: 3, kesir: true,
    ...K({ bb: { min: 1, max: 5 }, b: "10 * bb", g: { min: 3, max: 10 }, x: { min: 2, max: 5 }, A: "b + x * g", B: "b + g", d1: "A / B", d2: "x + 1", d3: "x - 1", d4: "2 * x" }, [],
      T("Şekildeki sütun grafiğinde A ve B ürünlerinin satışları gösterilmiştir; dikey eksen {b} değerinden başlamaktadır. Grafikte A'nın sütunu B'nin sütununun kaç katı uzunlukta görünür?",
        "The bar chart in the figure shows the sales of products A and B; the vertical axis starts at {b}. How many times as long as the B bar does the A bar look?",
        "Das Säulendiagramm zeigt die Verkäufe der Produkte A und B; die senkrechte Achse beginnt bei {b}. Wievielmal so lang wie die Säule B wirkt die Säule A?"),
      S(["Sütunlar {b} değerinden başlar; A'nın sütunu {A} − {b} = {=A-b}, B'nin sütunu {B} − {b} = {g} birim uzunluktadır.", "Görünen oran {=A-b} / {g} = {x}.", "Gerçek oran ise {A} / {B} = {=A/B:k}; eksen kesildiği için fark büyük görünür."],
        ["The bars start at {b}; bar A is {A} − {b} = {=A-b} units long and bar B is {B} − {b} = {g}.", "The apparent ratio is {=A-b} / {g} = {x}.", "The true ratio is {A} / {B} = {=A/B:k}; the cut axis makes the gap look bigger."],
        ["Die Säulen beginnen bei {b}; A ist {A} − {b} = {=A-b}, B ist {B} − {b} = {g} Einheiten lang.", "Das sichtbare Verhältnis ist {=A-b} / {g} = {x}.", "Das wahre Verhältnis ist {A} / {B} = {=A/B:k}; die gekürzte Achse übertreibt."])),
    // Kurgular: kesik eksende görünen oran, kesik eksende gerçek yüzde artış, alanı büyütülmüş kare simge, eşit aralıkla çizilmiş yıllarda yıllık artış, ölçeği farklı iki grafik
    scenarios: [
      {},
      K({ bq: { min: 3, max: 10 }, p: { min: 1, max: 8 }, hb: { min: 1, max: 2 }, B: "10 * bq", A: "B + bq * p", b: "10 * (bq - hb)", x: "10 * p", d1: "10 * bq * p / hb", d2: "x + 10", d3: "bq * p", d4: "x / 2" }, ["(bq * p) % hb == 0"],
        T("Bir kütüphanenin geçen yıl ve bu yıl ödünç verdiği kitap sayıları (yüz adet) şekildeki sütun grafiğinde gösterilmiştir; dikey eksen {b} değerinden başlamaktadır. Ödünç verilen kitap sayısı gerçekte yüzde kaç artmıştır?",
          "The bar chart shows the books (in hundreds) a library lent last year and this year; the vertical axis starts at {b}. By what percent did the number of books lent actually increase?",
          "Das Säulendiagramm zeigt die verliehenen Bücher (in Hunderten) einer Bibliothek im letzten und in diesem Jahr; die Achse beginnt bei {b}. Um wie viel Prozent stieg die Zahl wirklich?"),
        S(["Artış {A} − {B} = {=A-B}.", "Gerçek artış oranı {=A-B} / {B} = {=(A-B)/B:k}.", "Yüzde olarak artış %{x}; grafikte sütun ise {=(A-b)/(B-b):k} katı görünür."],
          ["The increase is {A} − {B} = {=A-B}.", "The true rate is {=A-B} / {B} = {=(A-B)/B:k}.", "As a percent the increase is {x} %; on the chart the bar looks {=(A-b)/(B-b):k} times as long."],
          ["Der Zuwachs ist {A} − {B} = {=A-B}.", "Die wahre Rate ist {=A-B} / {B} = {=(A-B)/B:k}.", "In Prozent sind das {x} %; im Diagramm wirkt die Säule {=(A-b)/(B-b):k}-mal so lang."])),
      K({ a: { min: 1, max: 5 }, c: { min: 2, max: 9 }, y1: { min: 2018, max: 2023 }, s1: "100 * a", k: "c / a", x: "c * c / (a * a)", d1: "c / a", d2: "2 * c / a", d3: "c * c * c / (a * a * a)", d4: "c * c / (a * a) + 1" }, ["c > a"],
        T("Bir firmanın satışları {y1} yılında {s1}, {=y1+1} yılında {=100*c} adettir. Grafikte her yılın satışı, kenar uzunluğu satışla orantılı bir kare simgeyle gösterilmiştir (şekil). İkinci simgenin alanı birinci simgenin alanının kaç katıdır?",
          "A company sold {s1} units in {y1} and {=100*c} units in {=y1+1}. In the chart each year is drawn as a square whose side is proportional to the sales (figure). How many times the area of the first square is the area of the second?",
          "Eine Firma verkaufte {y1} {s1} Stück und {=y1+1} {=100*c} Stück. Im Diagramm ist jedes Jahr ein Quadrat mit zum Verkauf proportionaler Seite (Abbildung). Wievielmal so groß wie die Fläche des ersten ist die des zweiten Quadrats?"),
        S(["Kenarların oranı satışların oranına eşittir: {=100*c} / {s1} = {=c/a:k}.", "Alanların oranı kenar oranının karesidir: ({=c/a:k})² = {x:k}.", "Satış {=c/a:k} katına çıkmışken simge {x:k} kat büyük görünür."],
          ["The ratio of the sides equals the ratio of sales: {=100*c} / {s1} = {=c/a:k}.", "The ratio of the areas is the square of that: ({=c/a:k})² = {x:k}.", "Sales grew {=c/a:k} times, but the picture looks {x:k} times bigger."],
          ["Das Seitenverhältnis ist das Verkaufsverhältnis: {=100*c} / {s1} = {=c/a:k}.", "Das Flächenverhältnis ist dessen Quadrat: ({=c/a:k})² = {x:k}.", "Der Verkauf stieg {=c/a:k}-fach, das Bild wirkt {x:k}-fach so groß."])),
      K({ Y: { min: 2010, max: 2016 }, y1: { min: 20, max: 40 }, a: { min: 2, max: 9 }, c: { min: 2, max: 9 }, x: { min: 2, max: 6 }, y2: "y1 + a", y3: "y2 + c", y4: "y3 + 3 * x", d1: "3 * x", d2: "3 * x / 2", d3: "a", d4: "x + 1" }, [],
        T("Bir kentteki bisiklet yolu uzunluğu (km) şekildeki çizgi grafiğinde gösterilmiştir; grafikte yıllar eşit aralıkla çizilmiştir. {=Y+3} ile {=Y+6} yılları arasında bisiklet yolu yılda ortalama kaç km uzamıştır?",
          "The line graph shows the length (km) of the cycle paths in a city; the years are drawn equally spaced. On average, by how many km per year did the paths grow between {=Y+3} and {=Y+6}?",
          "Das Liniendiagramm zeigt die Länge (km) der Radwege einer Stadt; die Jahre sind gleichmäßig gezeichnet. Um wie viele km pro Jahr wuchsen die Radwege zwischen {=Y+3} und {=Y+6} im Mittel?"),
        S(["Bu iki ölçüm arasında {=Y+6} − {=Y+3} = 3 yıl vardır; grafikteki eşit aralık bunu gizler.", "Uzama {y4} − {y3} = {=3*x} km.", "Yıllık ortalama {=3*x} / 3 = {x} km."],
          ["There are {=Y+6} − {=Y+3} = 3 years between these readings; the equal spacing hides this.", "The growth is {y4} − {y3} = {=3*x} km.", "Per year: {=3*x} / 3 = {x} km."],
          ["Zwischen diesen Messungen liegen {=Y+6} − {=Y+3} = 3 Jahre; der gleiche Abstand verbirgt das.", "Der Zuwachs ist {y4} − {y3} = {=3*x} km.", "Pro Jahr: {=3*x} / 3 = {x} km."])),
      K({ i1: { min: 1, max: 3 }, m: { min: 2, max: 10 }, hp: { min: 1, max: 5 }, hq: { min: 1, max: 5 }, s1: "10 * i1", s2: "s1 * m", x: "hq * m / hp", d1: "hq / hp", d2: "m", d3: "hp * m / hq", d4: "hq * m / hp + 1" }, [],
        T("Şekildeki iki grafik P ve Q fabrikalarının günlük üretimini (ton) gösteriyor; grafiklerin dikey eksenleri farklı ölçeklidir. Q'nun günlük üretimi P'ninkinin kaç katıdır?",
          "The two charts in the figure show the daily output (tonnes) of factories P and Q; their vertical axes have different scales. How many times P's daily output is Q's?",
          "Die beiden Diagramme zeigen die Tagesproduktion (Tonnen) der Fabriken P und Q; die senkrechten Achsen haben verschiedene Maßstäbe. Wievielmal so groß wie die von P ist die Produktion von Q?"),
        S(["P'nin grafiğinde bir aralık {s1}, sütun {hp} aralık: üretim {=hp*s1} ton.", "Q'nun grafiğinde bir aralık {s2}, sütun {hq} aralık: üretim {=hq*s2} ton.", "Oran {=hq*s2} / {=hp*s1} = {x:k}; sütun boylarına bakmak yanıltır."],
          ["On P's chart one step is {s1} and the bar is {hp} steps: {=hp*s1} t.", "On Q's chart one step is {s2} and the bar is {hq} steps: {=hq*s2} t.", "Ratio {=hq*s2} / {=hp*s1} = {x:k}; comparing bar heights misleads."],
          ["Bei P ist ein Schritt {s1} und die Säule {hp} Schritte: {=hp*s1} t.", "Bei Q ist ein Schritt {s2} und die Säule {hq} Schritte: {=hq*s2} t.", "Verhältnis {=hq*s2} / {=hp*s1} = {x:k}; Säulenhöhen täuschen."])),
    ],
  });
})();
