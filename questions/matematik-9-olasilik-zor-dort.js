// MATEMATİK · 9. sınıf (Maarif MAT.9.7 veriden olasılığa: teorik olasılık, örnek uzay, ağaç ve tablo; en çok üç
// olaylı deneyler), zor düzey: art arda çarkta aynı renk, geri koymadan iki çekilişte farklı renk, üç atışta hepsini
// ıskalama, iki kattan birine bölünen kart, farklı yüzlü iki zarda en az bir 1 (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-olasilik-zor-dort.js örnek uzayı listeleyip uygun sonuçları
// sayar ve olasılığı kesir olarak verir.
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

  const SEKIL = {
    "mat-9-bagimsiz-olasilik-zor": [
      (v, f) => { const s = f.svg(310, 200); for (let i = 0; i < v.n; i++) { const a0 = (2 * Math.PI * i) / v.n - Math.PI / 2, a1 = (2 * Math.PI * (i + 1)) / v.n - Math.PI / 2, P = [[155, 95]]; for (let j = 0; j <= 12; j++) { const t = a0 + ((a1 - a0) * j) / 12; P.push([155 + 75 * Math.cos(t), 95 + 75 * Math.sin(t)]); } s.add(f.poly(P, i < v.r ? "liq2" : "liq"), f.poly(P, "thin")); if (i < v.r) { const t = (a0 + a1) / 2; s.add(f.text(155 + 48 * Math.cos(t), 99 + 48 * Math.sin(t), "A", { size: 13, cls: "b" })); } } s.add(f.text(155, 190, L(f, v.n + " eş bölme, " + v.r + " tanesinde A yazılı", v.n + " equal sectors, " + v.r + " marked A", v.n + " gleiche Felder, " + v.r + " mit A"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, [v.r + L(f, " kırmızı", " red", " rot"), v.b + L(f, " mavi", " blue", " blau"), L(f, "geri koymadan 2 çekiliş", "2 draws without replacement", "2 Züge ohne Zurücklegen")]),
      (v, f) => tablo(f, [[L(f, "atış", "shot", "Schuss"), "1", "2", "3"], [L(f, "vurma", "hit", "Treffer"), v.a + "/" + v.b, v.a + "/" + v.b, v.a + "/" + v.b]]),
      (v, f) => kutu(f, ["1, 2, 3, …, " + v.N, L(f, v.a + " veya " + v.bb + " ile bölünen", "divisible by " + v.a + " or " + v.bb, "teilbar durch " + v.a + " oder " + v.bb)]),
      (v, f) => kutu(f, [L(f, v.n1 + " yüzlü zar: 1, …, " + v.n1, v.n1 + "-sided die: 1, …, " + v.n1, v.n1 + "-seitiger Würfel: 1, …, " + v.n1), L(f, v.n2 + " yüzlü zar: 1, …, " + v.n2, v.n2 + "-sided die: 1, …, " + v.n2, v.n2 + "-seitiger Würfel: 1, …, " + v.n2), L(f, "en az birinde 1", "at least one shows 1", "mindestens einmal die 1")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  add({
    id: "mat-9-bagimsiz-olasilik-zor", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ n: { min: 4, max: 9 }, r: { min: 1, max: 8 }, x: "r * r / (n * n)", d1: "r / n", d2: "(n - r) * (n - r) / (n * n)", d3: "r / (n * n)", d4: "2 * r * (n - r) / (n * n)" }, ["r < n"],
      T("Şekildeki çark iki kez çevriliyor. İki çevirmede de A yazan bölmeye gelme olasılığı kaçtır?",
        "The spinner in the figure is spun twice. What is the probability that it lands on a sector marked A both times?",
        "Das Glücksrad der Abbildung wird zweimal gedreht. Wie groß ist die Wahrscheinlichkeit, dass es beide Male auf einem Feld mit A stehen bleibt?"),
      S(["Bir çevirmede A yazan bölmeye gelme olasılığı {r}/{n}.", "Çevirmeler birbirini etkilemez; olasılıklar çarpılır.", "({r}/{n}) · ({r}/{n}) = {x:k}."],
        ["One spin lands on A with probability {r}/{n}.", "The spins do not affect each other, so multiply.", "({r}/{n}) · ({r}/{n}) = {x:k}."],
        ["Bei einer Drehung ist die Wahrscheinlichkeit für A gleich {r}/{n}.", "Die Drehungen beeinflussen sich nicht; man multipliziert.", "({r}/{n}) · ({r}/{n}) = {x:k}."])),
    // Kurgular: çarkta iki kez A yazan bölme, geri koymadan iki çekilişte farklı renk, üç atışta hepsini ıskalama, iki sayıdan birine bölünen kart, farklı yüzlü iki zarda en az bir 1
    scenarios: [
      {},
      K({ r: { min: 2, max: 7 }, b: { min: 2, max: 7 }, x: "2 * r * b / ((r + b) * (r + b - 1))", d1: "2 * r * b / ((r + b) * (r + b))", d2: "r * b / ((r + b) * (r + b - 1))", d3: "(r * (r - 1) + b * (b - 1)) / ((r + b) * (r + b - 1))", d4: "r / (r + b)" }, ["r + b <= 10", "r != b"],
        T("Torbadan geri koymadan art arda iki bilye çekiliyor. Çekilen bilyelerin farklı renkte olma olasılığı kaçtır?",
          "Two marbles are drawn one after the other from the bag without replacement. What is the probability that they have different colours?",
          "Aus dem Beutel werden nacheinander zwei Murmeln ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass sie verschiedene Farben haben?"),
        S(["Önce kırmızı sonra mavi: ({r}/{=r+b}) · ({b}/{=r+b-1}).", "Önce mavi sonra kırmızı: ({b}/{=r+b}) · ({r}/{=r+b-1}).", "Toplam {=2*r*b}/{=(r+b)*(r+b-1)} = {x:k}."],
          ["Red then blue: ({r}/{=r+b}) · ({b}/{=r+b-1}).", "Blue then red: ({b}/{=r+b}) · ({r}/{=r+b-1}).", "Total {=2*r*b}/{=(r+b)*(r+b-1)} = {x:k}."],
          ["Erst rot, dann blau: ({r}/{=r+b}) · ({b}/{=r+b-1}).", "Erst blau, dann rot: ({b}/{=r+b}) · ({r}/{=r+b-1}).", "Zusammen {=2*r*b}/{=(r+b)*(r+b-1)} = {x:k}."])),
      K({ b: { min: 2, max: 4 }, a: { min: 1, max: 3 }, x: "(b - a) * (b - a) * (b - a) / (b * b * b)", d1: "1 - (b - a) * (b - a) * (b - a) / (b * b * b)", d2: "(b - a) / b", d3: "a * a * a / (b * b * b)", d4: "(b - a) * (b - a) / (b * b)" }, ["a < b"],
        T("Bir okçunun her atışta hedefi vurma olasılığı tabloda verilmiştir ve atışlar birbirini etkilemez. Üç atışın üçünde de hedefi ıskalama olasılığı kaçtır?",
          "The table gives an archer's probability of hitting the target on each shot, and the shots are independent. What is the probability of missing on all three shots?",
          "Die Tabelle zeigt die Trefferwahrscheinlichkeit einer Bogenschützin je Schuss; die Schüsse sind unabhängig. Wie groß ist die Wahrscheinlichkeit, alle drei Male zu verfehlen?"),
        S(["Bir atışta ıskalama olasılığı 1 − {a}/{b} = {=b-a}/{b}.", "Üç atış bağımsızdır; olasılıklar çarpılır.", "({=b-a}/{b})³ = {x:k}."],
          ["A single shot misses with probability 1 − {a}/{b} = {=b-a}/{b}.", "The three shots are independent, so multiply.", "({=b-a}/{b})³ = {x:k}."],
          ["Ein Schuss verfehlt mit Wahrscheinlichkeit 1 − {a}/{b} = {=b-a}/{b}.", "Die drei Schüsse sind unabhängig; man multipliziert.", "({=b-a}/{b})³ = {x:k}."])),
      K({ ip: { min: 1, max: 6 }, a: "pick(ip, 2, 2, 3, 3, 2, 4)", bb: "pick(ip, 3, 5, 4, 5, 7, 6)", Lc: "pick(ip, 6, 10, 12, 15, 14, 12)", iN: { min: 1, max: 6 }, N: "pick(iN, 20, 24, 30, 36, 40, 48)", x: "(floor(N / a) + floor(N / bb) - floor(N / Lc)) / N", d1: "(floor(N / a) + floor(N / bb)) / N", d2: "floor(N / Lc) / N", d3: "1 - (floor(N / a) + floor(N / bb) - floor(N / Lc)) / N", d4: "floor(N / a) / N" }, [],
        T("Şekildeki numaralı kartlardan biri rastgele çekiliyor. Kartın {a} veya {bb} ile bölünen bir sayı olma olasılığı kaçtır?",
          "One of the numbered cards in the figure is drawn at random. What is the probability that its number is divisible by {a} or {bb}?",
          "Eine der nummerierten Karten der Abbildung wird zufällig gezogen. Wie groß ist die Wahrscheinlichkeit, dass ihre Zahl durch {a} oder {bb} teilbar ist?"),
        S(["{a} ile bölünen {=floor(N/a)}, {bb} ile bölünen {=floor(N/bb)} kart vardır.", "İkisiyle de bölünenler ({Lc} sayısının katları) iki kez sayılmıştır: {=floor(N/Lc)}.", "Olasılık ({=floor(N/a)} + {=floor(N/bb)} − {=floor(N/Lc)}) / {N} = {x:k}."],
          ["{=floor(N/a)} cards are divisible by {a} and {=floor(N/bb)} by {bb}.", "Those divisible by both (multiples of {Lc}) were counted twice: {=floor(N/Lc)}.", "Probability ({=floor(N/a)} + {=floor(N/bb)} − {=floor(N/Lc)}) / {N} = {x:k}."],
          ["{=floor(N/a)} Karten sind durch {a} und {=floor(N/bb)} durch {bb} teilbar.", "Die durch beide teilbaren (Vielfache von {Lc}) wurden doppelt gezählt: {=floor(N/Lc)}.", "Wahrscheinlichkeit ({=floor(N/a)} + {=floor(N/bb)} − {=floor(N/Lc)}) / {N} = {x:k}."])),
      K({ ij: { min: 1, max: 7 }, n1: "pick(ij, 4, 4, 6, 4, 6, 8, 6)", n2: "pick(ij, 6, 8, 8, 12, 6, 12, 12)", x: "(n1 + n2 - 1) / (n1 * n2)", d1: "2 / (n1 + n2)", d2: "1 / (n1 * n2)", d3: "(n1 - 1) * (n2 - 1) / (n1 * n2)", d4: "(n1 + n2) / (n1 * n2)" }, [],
        T("Şekildeki iki zar birlikte atılıyor. Zarlardan en az birinin 1 gelme olasılığı kaçtır?",
          "The two dice in the figure are rolled together. What is the probability that at least one of them shows 1?",
          "Die beiden Würfel der Abbildung werden zusammen geworfen. Wie groß ist die Wahrscheinlichkeit, dass mindestens einer die 1 zeigt?"),
        S(["Örnek uzayda {n1} · {n2} = {=n1*n2} sonuç vardır.", "Hiçbirinin 1 gelmediği sonuçlar {=n1-1} · {=n2-1} = {=(n1-1)*(n2-1)}.", "Olasılık 1 − {=(n1-1)*(n2-1)}/{=n1*n2} = {x:k}."],
          ["The sample space has {n1} · {n2} = {=n1*n2} outcomes.", "Outcomes with no 1 at all: {=n1-1} · {=n2-1} = {=(n1-1)*(n2-1)}.", "Probability 1 − {=(n1-1)*(n2-1)}/{=n1*n2} = {x:k}."],
          ["Der Ergebnisraum hat {n1} · {n2} = {=n1*n2} Ergebnisse.", "Ergebnisse ganz ohne 1: {=n1-1} · {=n2-1} = {=(n1-1)*(n2-1)}.", "Wahrscheinlichkeit 1 − {=(n1-1)*(n2-1)}/{=n1*n2} = {x:k}."])),
    ],
  });
})();
