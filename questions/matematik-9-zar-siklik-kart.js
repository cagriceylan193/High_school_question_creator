// MATEMATİK · 9. sınıf (Maarif MAT.9.7 deneysel ve teorik olasılık, örnek uzay, tablo ve liste, en çok üç aşamalı
// deney; koşullu olasılık yok): iki zar ve zar-para deneylerinde tabloyla örnek uzay, göreli sıklıktan tahmin,
// numaralı kartlarda olayın eleman sayısı (şekilli). Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-zar-siklik-kart.js örnek uzayın bütün sonuçlarını tek tek üretip
// sayar, deneyleri göreli sıklıkla oranlar, kartları tek tek dener.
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

  const zarTablo = (f, ust, sol, o) => {
    const s = f.svg(310, 246), c = 28, x0 = 100, y0 = 34;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) { const x = x0 + (j - 1) * c, y = y0 + (i - 1) * c + c; if (i === 0 && j === 0) continue; s.add(f.rect(x, y - c, c, c, i === 0 || j === 0 ? (o && o.renk && i === 0 ? "liq2" : "liq") : "thin")); if (i === 0) s.add(f.text(x + c / 2, y - 9, ust[j - 1], { size: 11, cls: "b" })); else if (j === 0) s.add(f.text(x + c / 2, y - 9, sol[i - 1], { size: 11, cls: "b" })); else if (o && o.doldur) s.add(f.text(x + c / 2, y - 9, String(o.doldur(i, j)), { size: 10 })); }
    if (o && o.renk) s.add(f.text(x0 + 6 * c + 4, 24, o.renk[0], { size: 11, cls: "mut", a: "start" }), f.text(x0 - c / 2, y0 + 6 * c + 16, o.renk[1], { size: 11, cls: "mut" }));
    if (o && o.not) s.add(f.text(170, 240, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const sutunlar = (f, etiket, deg, o) => {
    const s = f.svg(310, 200), en = Math.max(...deg), yt = Math.ceil(en / 5) * 5, H = 130, X0 = 40, Y0 = 160, w = 230 / etiket.length;
    s.add(f.line(X0, Y0, 290, Y0, "ln"), f.line(X0, Y0, X0, Y0 - H - 6, "ln"));
    for (let t = 0; t <= yt; t += yt / 5) { const y = Y0 - (H * t) / yt; s.add(f.line(X0 - 3, y, 290, y, "grid"), f.text(X0 - 6, y + 4, String(t), { size: 10, a: "end" })); }
    etiket.forEach((e, i) => { const h = (H * deg[i]) / yt, x = X0 + 8 + i * w; s.add(f.rect(x, Y0 - h, w - 14, h, "liq"), f.rect(x, Y0 - h, w - 14, h, "thin"), f.text(x + (w - 14) / 2, Y0 + 15, e, { size: 11 })); });
    if (o && o.not) s.add(f.text(165, 194, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const kartlar = (f, n, o) => {
    const s = f.svg(310, 150), et = ["1", "2", "3", "…", String(n)];
    et.forEach((t, i) => { const x = 60 + i * 40; if (t !== "…") s.add(f.rect(x, 26, 32, 44, "liq"), f.rect(x, 26, 32, 44, "thin")); s.add(f.text(x + 16, 54, t, { size: 13, cls: "b" })); });
    s.add(f.text(155, 96, L(f, n + " kart", n + " cards", n + " Karten"), { size: 12 }));
    if (o && o.not) s.add(f.text(155, 124, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const Z = ["1", "2", "3", "4", "5", "6"];
  const SEKIL = {
    "mat-9-iki-zar": [
      (v, f) => zarTablo(f, Z, Z, { not: L(f, "iki zar: toplam " + v.s, "two dice: sum " + v.s, "zwei Würfel: Summe " + v.s) }),
      (v, f) => zarTablo(f, Z, Z, { doldur: (i, j) => i + j, not: L(f, "toplam en az " + v.s, "sum at least " + v.s, "Summe mindestens " + v.s) }),
      (v, f) => zarTablo(f, Z, Z, { doldur: (i, j) => i * j, not: L(f, "çarpım " + v.k + " ile bölünür", "product divisible by " + v.k, "Produkt durch " + v.k + " teilbar") }),
      (v, f) => zarTablo(f, Z, Z, { renk: [L(f, "kırmızı", "red", "rot"), L(f, "mavi", "blue", "blau")], not: L(f, "kırmızı − mavi = " + v.dd, "red − blue = " + v.dd, "rot − blau = " + v.dd) }),
      (v, f) => tablo(f, [[""].concat(Z), [L(f, "Y", "H", "K")].concat(Z.map(() => "")), [L(f, "T", "T", "Z")].concat(Z.map(() => ""))]),
    ],
    "mat-9-goreli-siklik": [
      (v, f) => sutunlar(f, [L(f, "kırmızı", "red", "rot"), L(f, "mavi", "blue", "blau"), L(f, "sarı", "yellow", "gelb")], [v.r, v.b, v.n - v.r - v.b], { not: L(f, v.n + " çevirme", v.n + " spins", v.n + " Drehungen") }),
      (v, f) => sutunlar(f, [L(f, "yazı", "heads", "Kopf"), L(f, "tura", "tails", "Zahl")], [v.h, 50 - v.h], { not: L(f, "50 atış", "50 tosses", "50 Würfe") }),
      (v, f) => sutunlar(f, Z, [v.f1, v.f2, v.f3, v.f4, v.f5, v.f6], { not: L(f, v.n + " zar atışı", v.n + " die rolls", v.n + " Würfe") }),
      (v, f) => kutu(f, [L(f, "işaretlenen balık: " + v.m, "tagged fish: " + v.m, "markierte Fische: " + v.m), L(f, "2. avda " + v.c + " balık, " + v.k + " işaretli", "2nd catch " + v.c + ", " + v.k + " tagged", "2. Fang " + v.c + ", " + v.k + " markiert")], {}),
      (v, f) => sutunlar(f, [L(f, "kırmızı", "red", "rot"), L(f, "diğer", "other", "andere")], [v.r, v.n - v.r], { not: L(f, v.n + " çekiliş, top geri atılıyor", v.n + " draws, ball put back", v.n + " Züge mit Zurücklegen") }),
    ],
    "mat-9-kart-olay": [
      (v, f) => kartlar(f, v.n, { not: L(f, "çekilen kart asal ?", "card drawn is prime ?", "gezogene Karte prim ?") }),
      (v, f) => kartlar(f, v.n, { not: L(f, "iki basamaklı, rakamlar farklı ?", "two-digit, different digits ?", "zweistellig, verschiedene Ziffern ?") }),
      (v, f) => kartlar(f, v.n, { not: L(f, "tam kare ?", "perfect square ?", "Quadratzahl ?") }),
      (v, f) => kartlar(f, v.n, { not: L(f, "rakamları toplamı " + v.s, "digit sum " + v.s, "Quersumme " + v.s) }),
      (v, f) => kartlar(f, v.n, { not: L(f, "tek ve > " + v.k, "odd and > " + v.k, "ungerade und > " + v.k) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) İki zar ve tabloyla örnek uzay ----------
  add({
    id: "mat-9-iki-zar", topic: "mat-olasilik", level: 1,
    ...K({ s: { min: 3, max: 11 }, x: "6 - abs(s - 7)", d1: "s", d2: "x + 1", d3: "36 - x", d4: "2 * x" }, [],
      T("Hilesiz iki zar birlikte atılıyor. Üst yüzlerdeki sayıların toplamının {s} olma olasılığı a/36 biçiminde yazılırsa a kaçtır (şekil)?",
        "Two fair dice are thrown together. If the probability that the top faces add up to {s} is written as a/36, what is a (figure)?",
        "Zwei faire Würfel werden zusammen geworfen. Schreibt man die Wahrscheinlichkeit, dass die Augensumme {s} ist, als a/36: Wie groß ist a (Abbildung)?"),
      S(["Örnek uzay 6 · 6 = 36 eş olası sonuçtur; tabloda her hücre bir sonuçtur.", "Toplamı {s} olan hücreler sayılır.", "{x} hücre; olasılık {x}/36, a = {x}."],
        ["The sample space has 6 · 6 = 36 equally likely outcomes; each cell of the table is one.", "Count the cells whose sum is {s}.", "{x} cells; probability {x}/36, a = {x}."],
        ["Der Ergebnisraum hat 6 · 6 = 36 gleich wahrscheinliche Ergebnisse; jede Zelle ist eines.", "Zähle die Zellen mit Summe {s}.", "{x} Zellen; Wahrscheinlichkeit {x}/36, a = {x}."])),
    // Kurgular: belirli toplam, en az belirli toplam, çarpımın bir sayıyla bölünmesi, iki renkli zarda fark, para ve zarın birlikte atılması
    scenarios: [
      {},
      K({ j: { min: 1, max: 5 }, s: "pick(j, 7, 8, 9, 10, 11)", x: "pick(j, 21, 15, 10, 6, 3)", d1: "36 - x", d2: "6 - abs(s - 7)", d3: "x + 1", d4: "2 * x" }, [],
        T("Bir kutu oyununda iki zar atılıyor ve toplam en az {s} olursa oyuncu ileri gidiyor. İleri gitme olasılığı a/36 ise a kaçtır (şekil)?",
          "In a board game two dice are thrown and the player moves on if the sum is at least {s}. If the probability of moving on is a/36, what is a (figure)?",
          "In einem Brettspiel werden zwei Würfel geworfen; ab einer Summe von mindestens {s} darf man vorrücken. Ist die Wahrscheinlichkeit a/36, wie groß ist a (Abbildung)?"),
        S(["Tabloda toplamı {s} ve daha büyük olan hücreler sayılır.", "Toplamlar {s}, {=s+1}, …, 12 için hücre sayıları toplanır.", "{x} hücre; a = {x}."],
          ["Count the cells with sum {s} or more.", "Add the cell counts for sums {s}, {=s+1}, …, 12.", "{x} cells; a = {x}."],
          ["Zähle die Zellen mit Summe {s} oder mehr.", "Addiere die Anzahlen für die Summen {s}, {=s+1}, …, 12.", "{x} Zellen; a = {x}."])),
      K({ j: { min: 1, max: 5 }, k: "pick(j, 2, 3, 4, 5, 6)", x: "pick(j, 27, 20, 15, 11, 15)", d1: "36 - x", d2: "12", d3: "x + 1", d4: "x - 3" }, [],
        T("İki zar atılıyor ve üst yüzlerdeki sayılar çarpılıyor. Çarpımın {k} ile tam bölünme olasılığı a/36 ise a kaçtır (şekil)?",
          "Two dice are thrown and the top numbers are multiplied. If the probability that the product is divisible by {k} is a/36, what is a (figure)?",
          "Zwei Würfel werden geworfen und die Augenzahlen multipliziert. Ist die Wahrscheinlichkeit, dass das Produkt durch {k} teilbar ist, a/36: Wie groß ist a (Abbildung)?"),
        S(["Tablonun her hücresine iki sayının çarpımı yazılır.", "{k} ile bölünen çarpımlar işaretlenip sayılır.", "{x} hücre; a = {x}."],
          ["Write the product of the two numbers in each cell.", "Mark and count the products divisible by {k}.", "{x} cells; a = {x}."],
          ["Trage in jede Zelle das Produkt der beiden Zahlen ein.", "Markiere und zähle die durch {k} teilbaren Produkte.", "{x} Zellen; a = {x}."])),
      K({ dd: { min: 1, max: 5 }, x: "6 - dd", d1: "2 * (6 - dd)", d2: "dd", d3: "x + 1", d4: "36 - x" }, [],
        T("Biri kırmızı biri mavi iki zar atılıyor. Kırmızı zardaki sayının mavi zardakinden tam {dd} fazla olma olasılığı a/36 ise a kaçtır (şekil)?",
          "A red die and a blue die are thrown. If the probability that the red number is exactly {dd} more than the blue number is a/36, what is a (figure)?",
          "Ein roter und ein blauer Würfel werden geworfen. Ist die Wahrscheinlichkeit, dass die rote Zahl genau um {dd} größer ist als die blaue, a/36: Wie groß ist a (Abbildung)?"),
        S(["Sıralı ikililer (kırmızı, mavi) yazılır: kırmızı = mavi + {dd}.", "Mavi zar 1, 2, …, {=6-dd} değerlerinden birini alabilir.", "{x} sonuç; a = {x}."],
          ["Write ordered pairs (red, blue) with red = blue + {dd}.", "Blue can be 1 up to {=6-dd}.", "{x} outcomes; a = {x}."],
          ["Schreibe geordnete Paare (rot, blau) mit rot = blau + {dd}.", "Blau kann 1 bis {=6-dd} sein.", "{x} Ergebnisse; a = {x}."])),
      K({ m: { min: 1, max: 4 }, x: "6 - m", d1: "12 - x", d2: "6", d3: "x + 1", d4: "2 * x" }, [],
        T("Bir madeni para ve bir zar birlikte atılıyor. Paranın yazı, zarın {m} sayısından büyük gelme olasılığı a/12 ise a kaçtır (şekil)?",
          "A coin and a die are thrown together. If the probability of heads and a number greater than {m} on the die is a/12, what is a (figure)?",
          "Eine Münze und ein Würfel werden zusammen geworfen. Ist die Wahrscheinlichkeit für Kopf und eine Zahl größer als {m} a/12: Wie groß ist a (Abbildung)?"),
        S(["Örnek uzay 2 · 6 = 12 sonuçtur: (Y, 1), …, (T, 6).", "Yazı ile birlikte {=m+1}, …, 6 gelmeli.", "{x} sonuç; a = {x}."],
          ["The sample space has 2 · 6 = 12 outcomes: (H, 1), …, (T, 6).", "Heads together with {=m+1}, …, 6.", "{x} outcomes; a = {x}."],
          ["Der Ergebnisraum hat 2 · 6 = 12 Ergebnisse: (K, 1), …, (Z, 6).", "Kopf zusammen mit {=m+1}, …, 6.", "{x} Ergebnisse; a = {x}."])),
    ],
  });

  // ---------- 2) Göreli sıklıktan tahmin ----------
  add({
    id: "mat-9-goreli-siklik", topic: "mat-olasilik", level: 2,
    ...K({ t: { min: 1, max: 4 }, n: "pick(t, 20, 25, 40, 50)", u: { min: 1, max: 4 }, N: "pick(u, 100, 200, 500, 1000)", r: { min: 3, max: 18 }, b: { min: 2, max: 15 }, x: "N * r / n", d1: "r", d2: "N - x", d3: "x + 10", d4: "N / 2" }, ["r + b < n", "(N * r) % n == 0", "d4 != x"],
      T("Üç renkli bir çark {n} kez çevrildi ve sonuçlar grafikte gösterildi (şekil). Aynı çark {N} kez çevrilirse yaklaşık kaç kez kırmızı gelmesi beklenir?",
        "A three-colour spinner was spun {n} times and the results are in the chart (figure). If it is spun {N} times, about how many reds are expected?",
        "Ein dreifarbiges Glücksrad wurde {n}-mal gedreht; die Ergebnisse stehen im Diagramm (Abbildung). Wie oft ist bei {N} Drehungen etwa Rot zu erwarten?"),
      S(["Kırmızının göreli sıklığı {r} / {n}.", "Bu oran deneysel olasılık olarak kullanılır.", "{N} · {r} / {n} = {x}."],
        ["The relative frequency of red is {r} / {n}.", "Use this as the experimental probability.", "{N} · {r} / {n} = {x}."],
        ["Die relative Häufigkeit von Rot ist {r} / {n}.", "Sie dient als empirische Wahrscheinlichkeit.", "{N} · {r} / {n} = {x}."])),
    // Kurgular: çark sonuçlarından beklenen sayı, para atışında deneysel ve teorik olasılık farkı, zar sıklıklarından göreli sıklık yüzdesi, işaretli balıklarla göldeki balık sayısı tahmini, geri atılan çekilişlerle torbadaki top sayısı tahmini
    scenarios: [
      {},
      K({ h: { min: 10, max: 40 }, x: "abs(2 * h - 50)", d1: "h", d2: "2 * h", d3: "50 - h", d4: "x + 10" }, ["h != 25", "x >= 4"],
        T("Bir madeni para 50 kez atıldı; sonuçlar grafikte verilmiştir (şekil). Yazı gelmenin deneysel olasılığı ile teorik olasılığı (%50) arasında kaç yüzde puanı fark vardır?",
          "A coin was tossed 50 times; the results are in the chart (figure). How many percentage points apart are the experimental and theoretical (50%) probabilities of heads?",
          "Eine Münze wurde 50-mal geworfen; die Ergebnisse stehen im Diagramm (Abbildung). Wie viele Prozentpunkte liegen empirische und theoretische (50 %) Wahrscheinlichkeit für Kopf auseinander?"),
        S(["Yazı {h} kez geldi: deneysel olasılık {h} / 50 = %{=2*h}.", "Teorik olasılık %50.", "{=max(2*h,50)} − {=min(2*h,50)} = {x} yüzde puanı."],
          ["Heads came up {h} times: experimental probability {h} / 50 = {=2*h}%.", "Theoretical probability 50%.", "{=max(2*h,50)} − {=min(2*h,50)} = {x} percentage points."],
          ["Kopf kam {h}-mal: empirische Wahrscheinlichkeit {h} / 50 = {=2*h} %.", "Theoretische Wahrscheinlichkeit 50 %.", "{=max(2*h,50)} − {=min(2*h,50)} = {x} Prozentpunkte."])),
      K({ n: "50", f1: { min: 4, max: 12 }, f2: { min: 4, max: 12 }, f3: { min: 4, max: 12 }, f4: { min: 4, max: 12 }, f5: { min: 4, max: 12 }, f6: "50 - f1 - f2 - f3 - f4 - f5", x: "2 * f6", d1: "f6", d2: "x + 2", d3: "50 - f6", d4: "x + 10" }, ["f6 >= 2"],
        T("Bir zar 50 kez atıldı ve her yüzün kaç kez geldiği grafikte gösterildi (şekil). 6 gelmesinin göreli sıklığı yüzde kaçtır?",
          "A die was rolled 50 times and the chart shows how often each face came up (figure). What percent is the relative frequency of a 6?",
          "Ein Würfel wurde 50-mal geworfen; das Diagramm zeigt, wie oft jede Seite kam (Abbildung). Wie viel Prozent beträgt die relative Häufigkeit der 6?"),
        S(["6, toplam 50 atışta {f6} kez geldi.", "Göreli sıklık = gelme sayısı / toplam atış.", "{f6} / 50 = %{x}."],
          ["A 6 came up {f6} times in 50 rolls.", "Relative frequency = number of times / total rolls.", "{f6} / 50 = {x}%."],
          ["Die 6 kam in 50 Würfen {f6}-mal.", "Relative Häufigkeit = Anzahl / alle Würfe.", "{f6} / 50 = {x} %."]), { unit: "%" }),
      K({ i: { min: 2, max: 8 }, m: "10 * i", c: { min: 20, max: 60 }, k: { min: 2, max: 10 }, x: "m * c / k", d1: "m + c", d2: "m * c", d3: "x + m", d4: "m" }, ["(m * c) % k == 0", "k < c", "k < m"],
        T("Bir göldeki balıklardan {m} tanesi yakalanıp işaretlendi ve göle geri bırakıldı. Bir hafta sonra yakalanan {c} balığın {k} tanesinin işaretli olduğu görüldü (şekil). Göldeki balık sayısı yaklaşık kaçtır?",
          "{m} fish from a lake were caught, tagged and released. A week later {k} of {c} fish caught were tagged (figure). About how many fish are in the lake?",
          "{m} Fische eines Sees wurden gefangen, markiert und freigelassen. Eine Woche später waren {k} von {c} gefangenen Fischen markiert (Abbildung). Wie viele Fische leben etwa im See?"),
        S(["İkinci avda işaretlilerin oranı {k} / {c}.", "Bu oranın göldeki işaretlilerin oranına yakın olduğu kabul edilir: {m} / N ≈ {k} / {c}.", "N ≈ {m} · {c} / {k} = {x}."],
          ["In the second catch the tagged share is {k} / {c}.", "Assume it is close to the lake's tagged share: {m} / N ≈ {k} / {c}.", "N ≈ {m} · {c} / {k} = {x}."],
          ["Im zweiten Fang ist der markierte Anteil {k} / {c}.", "Er wird dem Anteil im See gleichgesetzt: {m} / N ≈ {k} / {c}.", "N ≈ {m} · {c} / {k} = {x}."])),
      K({ t: { min: 1, max: 4 }, T: "pick(t, 10, 20, 30, 40)", u: { min: 1, max: 2 }, n: "pick(u, 50, 100)", r: { min: 5, max: 45 }, x: "T * r / n", d1: "r", d2: "T - x", d3: "x + 1", d4: "2 * x" }, ["(T * r) % n == 0", "x < T", "r < n"],
        T("Bir torbada {T} top var; bazıları kırmızı. Torbadan top çekilip rengine bakıldı ve geri atıldı; bu {n} kez yapıldı ve {r} kez kırmızı geldi (şekil). Torbada yaklaşık kaç kırmızı top vardır?",
          "A bag holds {T} balls, some of them red. A ball was drawn, its colour noted and put back; this was done {n} times and red came up {r} times (figure). About how many red balls are in the bag?",
          "Ein Beutel enthält {T} Kugeln, einige davon rot. Eine Kugel wurde gezogen, ihre Farbe notiert und zurückgelegt; das {n}-mal, mit {r}-mal Rot (Abbildung). Wie viele rote Kugeln sind etwa im Beutel?"),
        S(["Kırmızının deneysel olasılığı {r} / {n}.", "Bu oran torbadaki kırmızıların oranına yakındır: k / {T} ≈ {r} / {n}.", "k ≈ {T} · {r} / {n} = {x}."],
          ["The experimental probability of red is {r} / {n}.", "This is close to the share of red balls: k / {T} ≈ {r} / {n}.", "k ≈ {T} · {r} / {n} = {x}."],
          ["Die empirische Wahrscheinlichkeit für Rot ist {r} / {n}.", "Sie liegt nahe am Anteil roter Kugeln: k / {T} ≈ {r} / {n}.", "k ≈ {T} · {r} / {n} = {x}."])),
    ],
  });

  // ---------- 3) Numaralı kartlarda olayın eleman sayısı ----------
  add({
    id: "mat-9-kart-olay", topic: "mat-olasilik", level: 2,
    ...K({ n: { min: 20, max: 60 }, x: "primecount(1, n)", d1: "floor(n / 2)", d2: "x + 1", d3: "n - x", d4: "x - 1" }, [],
      T("Bir kutuda üzerinde 1, 2, …, {n} yazan {n} kart var. Rastgele çekilen bir kartın asal sayı olma olasılığı a/{n} ise a kaçtır (şekil)?",
        "A box holds {n} cards numbered 1, 2, …, {n}. If the probability that a randomly drawn card is prime is a/{n}, what is a (figure)?",
        "Eine Schachtel enthält {n} Karten mit 1, 2, …, {n}. Ist die Wahrscheinlichkeit, eine Primzahl zu ziehen, a/{n}: Wie groß ist a (Abbildung)?"),
      S(["Örnek uzay {n} eş olası karttır.", "1 asal değildir; 2, 3, 5, 7, 11, … sayılır.", "1 ile {n} arasında {x} asal sayı var; a = {x}."],
        ["The sample space is {n} equally likely cards.", "1 is not prime; count 2, 3, 5, 7, 11, …", "There are {x} primes from 1 to {n}; a = {x}."],
        ["Der Ergebnisraum sind {n} gleich wahrscheinliche Karten.", "1 ist keine Primzahl; zähle 2, 3, 5, 7, 11, …", "Von 1 bis {n} gibt es {x} Primzahlen; a = {x}."])),
    // Kurgular: asal kart, rakamları farklı iki basamaklı kart, tam kare kart, rakamları toplamı verilen kart, verilen sayıdan büyük tek kart
    scenarios: [
      {},
      K({ n: { min: 22, max: 60 }, x: "(n - 9) - floor(n / 11)", d1: "n - 9", d2: "floor(n / 11)", d3: "x + 1", d4: "n - x" }, [],
        T("1, 2, …, {n} numaralı {n} karttan biri rastgele çekiliyor. Kartın iki basamaklı ve rakamları birbirinden farklı bir sayı olma olasılığı a/{n} ise a kaçtır (şekil)?",
          "One of {n} cards numbered 1, 2, …, {n} is drawn at random. If the probability that it is a two-digit number with different digits is a/{n}, what is a (figure)?",
          "Aus {n} Karten mit 1, 2, …, {n} wird zufällig eine gezogen. Ist die Wahrscheinlichkeit für eine zweistellige Zahl mit verschiedenen Ziffern a/{n}: Wie groß ist a (Abbildung)?"),
        S(["İki basamaklı kartlar 10, 11, …, {n}: {=n-9} tane.", "Rakamları aynı olanlar 11, 22, …: {d2} tane.", "{=n-9} − {d2} = {x}; a = {x}."],
          ["Two-digit cards 10, 11, …, {n}: {=n-9} of them.", "Those with equal digits 11, 22, …: {d2}.", "{=n-9} − {d2} = {x}; a = {x}."],
          ["Zweistellige Karten 10, 11, …, {n}: {=n-9} Stück.", "Mit gleichen Ziffern 11, 22, …: {d2}.", "{=n-9} − {d2} = {x}; a = {x}."])),
      K({ n: { min: 20, max: 99 }, x: "floor(sqrt(n))", d1: "x + 1", d2: "floor(n / 10)", d3: "x * x", d4: "x - 1" }, ["d3 != n"],
        T("1, 2, …, {n} numaralı kartlardan biri rastgele çekiliyor. Çekilen kartın bir tam sayının karesi olma olasılığı a/{n} ise a kaçtır (şekil)?",
          "One of the cards numbered 1, 2, …, {n} is drawn at random. If the probability that it is a perfect square is a/{n}, what is a (figure)?",
          "Eine der Karten mit 1, 2, …, {n} wird zufällig gezogen. Ist die Wahrscheinlichkeit für eine Quadratzahl a/{n}: Wie groß ist a (Abbildung)?"),
        S(["Tam kareler 1, 4, 9, 16, …", "{n} sayısını aşmayan en büyük tam kare {=x*x} = {x}².", "{x} kart; a = {x}."],
          ["Perfect squares 1, 4, 9, 16, …", "The largest one not above {n} is {=x*x} = {x}².", "{x} cards; a = {x}."],
          ["Quadratzahlen 1, 4, 9, 16, …", "Die größte bis {n} ist {=x*x} = {x}².", "{x} Karten; a = {x}."])),
      K({ s: { min: 2, max: 17 }, n: "99", x: "if(s <= 9, s + 1, 19 - s)", d1: "s", d2: "x + 1", d3: "x + 2", d4: "abs(10 - s) + 3" }, ["s != 9", "s != 10"],
        T("1, 2, …, 99 numaralı kartlardan biri rastgele çekiliyor. Kartın rakamları toplamının {s} olma olasılığı a/99 ise a kaçtır (şekil)?",
          "One of the cards numbered 1, 2, …, 99 is drawn at random. If the probability that its digits add up to {s} is a/99, what is a (figure)?",
          "Eine der Karten mit 1, 2, …, 99 wird zufällig gezogen. Ist die Wahrscheinlichkeit für Quersumme {s} a/99: Wie groß ist a (Abbildung)?"),
        S(["{if:s <= 9|Tek basamaklı {s} kartı bir sonuçtur.|Tek basamaklı kartlarda bu toplam yoktur.}", "İki basamaklı ab için a + b = {s}, a ≥ 1, a ve b rakam: a değerleri sayılır.", "Toplam {x} kart; a = {x}."],
          ["{if:s <= 9|The one-digit card {s} is one outcome.|No one-digit card has this sum.}", "For a two-digit ab: a + b = {s}, a ≥ 1, both digits: count the values of a.", "{x} cards in total; a = {x}."],
          ["{if:s <= 9|Die einstellige Karte {s} ist ein Ergebnis.|Keine einstellige Karte hat diese Summe.}", "Für zweistelliges ab: a + b = {s}, a ≥ 1, beides Ziffern: Werte von a zählen.", "Insgesamt {x} Karten; a = {x}."])),
      K({ n: { min: 20, max: 60 }, k: { min: 5, max: 19 }, x: "floor((n + 1) / 2) - floor((k + 1) / 2)", d1: "n - k", d2: "floor((n + 1) / 2)", d3: "x + 1", d4: "floor((n - k) / 2) + 2" }, ["k < n - 5"],
        T("1, 2, …, {n} numaralı kartlardan biri rastgele çekiliyor. Kartın tek sayı ve {k} sayısından büyük olma olasılığı a/{n} ise a kaçtır (şekil)?",
          "One of the cards numbered 1, 2, …, {n} is drawn at random. If the probability that it is odd and greater than {k} is a/{n}, what is a (figure)?",
          "Eine der Karten mit 1, 2, …, {n} wird zufällig gezogen. Ist die Wahrscheinlichkeit, dass sie ungerade und größer als {k} ist, a/{n}: Wie groß ist a (Abbildung)?"),
        S(["1 ile {n} arasında {=floor((n+1)/2)} tek sayı vardır.", "Bunlardan {k} ya da daha küçük olanlar {=floor((k+1)/2)} tanedir.", "{=floor((n+1)/2)} − {=floor((k+1)/2)} = {x}; a = {x}."],
          ["From 1 to {n} there are {=floor((n+1)/2)} odd numbers.", "Of these, {=floor((k+1)/2)} are {k} or less.", "{=floor((n+1)/2)} − {=floor((k+1)/2)} = {x}; a = {x}."],
          ["Von 1 bis {n} gibt es {=floor((n+1)/2)} ungerade Zahlen.", "Davon sind {=floor((k+1)/2)} höchstens {k}.", "{=floor((n+1)/2)} − {=floor((k+1)/2)} = {x}; a = {x}."])),
    ],
  });
})();
