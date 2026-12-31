// MATEMATİK · 9. sınıf (Maarif MAT.9.7 teorik olasılık, örnek uzay, ağaç, tablo ve liste; en çok üç aşamalı
// deneyler; koşullu olasılık yoktur), zor düzey: geri koymadan üç çekilişte sıralı sonuçları sayma; iki zarda
// olayların birleşimi, katları, en büyük değer ve fark; iki deneyin olasılıklarını karşılaştırma (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-olasilik-zor.js örnek uzayı (sıralı üçlüler, 36 zar çifti,
// kart ve çark sonuçları) gerçekten listeleyip istenen sonuçları sayar.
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
  const cark = (f, s, cx, cy, r, etiket, renk) => {
    const n = etiket.length;
    etiket.forEach((e, i) => { const a0 = (2 * Math.PI * i) / n - Math.PI / 2, a1 = (2 * Math.PI * (i + 1)) / n - Math.PI / 2, p = [[cx, cy]]; for (let k = 0; k <= 12; k++) { const a = a0 + ((a1 - a0) * k) / 12; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } s.add(f.poly(p, renk && renk[i] ? renk[i] : (i % 2 ? "liq" : "liq2")), f.poly(p, "thin")); const am = (a0 + a1) / 2; s.add(f.text(cx + 0.62 * r * Math.cos(am), cy + 0.62 * r * Math.sin(am) + 4, e, { size: 11 })); });
    s.add(f.circle(cx, cy, r, "ln"), f.circle(cx, cy, 3, "dot"));
  };
  const kartlar = (f, etiket, not) => {
    const n = etiket.length, w = Math.min(40, 270 / n - 6), s = f.svg(310, not ? 120 : 100), x0 = 155 - (n * (w + 6) - 6) / 2;
    etiket.forEach((e, i) => s.add(f.rect(x0 + i * (w + 6), 24, w, 56, "liq"), f.rect(x0 + i * (w + 6), 24, w, 56, "thin"), f.text(x0 + i * (w + 6) + w / 2, 57, String(e), { size: 13, cls: "b" })));
    if (not) s.add(f.text(155, 108, not, { size: 11, cls: "mut" }));
    return s;
  };
  const agac = (f, katlar, not) => {
    const s = f.svg(310, 240), X = [20, 105, 190, 275];
    let onceki = [[X[0], 110]];
    katlar.forEach((k, d) => { const sayi = onceki.length * k.length, yeni = []; for (let i = 0; i < sayi; i++) { const y = 18 + ((i + 0.5) * 184) / sayi, ata = onceki[Math.floor(i / k.length)]; s.add(f.line(ata[0] + 6, ata[1], X[d + 1] - 10, y, "thin")); if (sayi <= 12) s.add(f.text(X[d + 1], y + 4, k[i % k.length], { size: sayi > 8 ? 9 : 11, halo: true })); yeni.push([X[d + 1] + 8, y]); } onceki = yeni; });
    if (not) s.add(f.text(155, 232, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-geri-koymadan-uc": [
      (v, f) => { const s = f.svg(310, 180); s.add(f.rect(105, 30, 100, 120, "thin")); for (let i = 0; i < v.r + v.b; i++) s.add(f.circle(122 + (i % 4) * 22, 136 - Math.floor(i / 4) * 22, 9, i < v.r ? "liq2" : "liq")); s.add(f.text(155, 172, L(f, v.r + " kırmızı, " + v.b + " mavi; geri koymadan 3 çekiliş", v.r + " red, " + v.b + " blue; 3 draws without replacement", v.r + " rot, " + v.b + " blau; 3 Züge ohne Zurücklegen"), { size: 11, cls: "mut" })); return s; },
      (v, f) => agac(f, [["K", "M"], ["K", "M"], ["K", "M"]], L(f, "üç çekiliş, geri koymadan", "three draws, no replacement", "drei Züge ohne Zurücklegen")),
      (v, f) => kartlar(f, Array.from({ length: v.r }, () => "K").concat(Array.from({ length: v.b }, () => "M")), L(f, "kartlar karıştırılıp sırayla 3 kart açılıyor", "cards shuffled, 3 turned over in order", "Karten gemischt, 3 nacheinander aufgedeckt")),
      (v, f) => { const s = f.svg(310, 180); s.add(f.rect(105, 30, 100, 120, "thin")); for (let i = 0; i < v.r + v.b; i++) s.add(f.circle(122 + (i % 4) * 22, 136 - Math.floor(i / 4) * 22, 9, i < v.r ? "liq2" : "liq")); s.add(f.text(155, 172, L(f, v.r + " sarı, " + v.b + " yeşil şeker", v.r + " yellow, " + v.b + " green sweets", v.r + " gelbe, " + v.b + " grüne Bonbons"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kartlar(f, ["A", "B", "C", "D", "E", "F", "G", "H"].slice(0, v.n), L(f, v.n + " kişiden 3 kişilik kurul", "a committee of 3 from " + v.n, "ein Ausschuss aus 3 von " + v.n)),
    ],
    "mat-9-iki-zar-birlesim": [
      (v, f) => { const s = f.svg(310, 230), x0 = 60, y0 = 30, c = 28; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { const ok = i + j >= v.s || i === j; s.add(f.rect(x0 + (j - 1) * c, y0 + (i - 1) * c, c, c, ok ? "liq2" : "thin")); } for (let k = 1; k <= 6; k++) s.add(f.text(x0 + (k - 0.5) * c, y0 - 6, String(k), { size: 11, cls: "b" }), f.text(x0 - 10, y0 + (k - 0.5) * c + 4, String(k), { size: 11, cls: "b" })); s.add(f.text(155, 214, L(f, "boyalı hücreler istenen olay", "shaded cells: the event", "schattiert: das Ereignis"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 230), x0 = 60, y0 = 30, c = 28; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) s.add(f.rect(x0 + (j - 1) * c, y0 + (i - 1) * c, c, c, "thin")); for (let k = 1; k <= 6; k++) s.add(f.text(x0 + (k - 0.5) * c, y0 - 6, String(k), { size: 11, cls: "b" }), f.text(x0 - 10, y0 + (k - 0.5) * c + 4, String(k), { size: 11, cls: "b" })); s.add(f.text(155, 214, L(f, "iki zarın 36 sonucu", "the 36 outcomes of two dice", "die 36 Ergebnisse zweier Würfel"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 230), x0 = 60, y0 = 30, c = 28; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) s.add(f.rect(x0 + (j - 1) * c, y0 + (i - 1) * c, c, c, "thin"), f.text(x0 + (j - 0.5) * c, y0 + (i - 0.5) * c + 4, String(i + j), { size: 10 })); for (let k = 1; k <= 6; k++) s.add(f.text(x0 + (k - 0.5) * c, y0 - 6, String(k), { size: 11, cls: "b" }), f.text(x0 - 10, y0 + (k - 0.5) * c + 4, String(k), { size: 11, cls: "b" })); s.add(f.text(155, 214, L(f, "hücrelerde toplamlar", "sums in the cells", "Summen in den Zellen"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 230), x0 = 60, y0 = 30, c = 28; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) s.add(f.rect(x0 + (j - 1) * c, y0 + (i - 1) * c, c, c, "thin"), f.text(x0 + (j - 0.5) * c, y0 + (i - 0.5) * c + 4, String(Math.max(i, j)), { size: 10 })); for (let k = 1; k <= 6; k++) s.add(f.text(x0 + (k - 0.5) * c, y0 - 6, String(k), { size: 11, cls: "b" }), f.text(x0 - 10, y0 + (k - 0.5) * c + 4, String(k), { size: 11, cls: "b" })); s.add(f.text(155, 214, L(f, "hücrelerde büyük olan sayı", "the larger number in each cell", "die größere Zahl in jeder Zelle"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 230), x0 = 60, y0 = 30, c = 28; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) s.add(f.rect(x0 + (j - 1) * c, y0 + (i - 1) * c, c, c, "thin"), f.text(x0 + (j - 0.5) * c, y0 + (i - 0.5) * c + 4, String(Math.abs(i - j)), { size: 10 })); for (let k = 1; k <= 6; k++) s.add(f.text(x0 + (k - 0.5) * c, y0 - 6, String(k), { size: 11, cls: "b" }), f.text(x0 - 10, y0 + (k - 0.5) * c + 4, String(k), { size: 11, cls: "b" })); s.add(f.text(155, 214, L(f, "hücrelerde farkın mutlak değeri", "absolute difference in each cell", "Betrag der Differenz in jeder Zelle"), { size: 11, cls: "mut" })); return s; },
    ],
    "mat-9-olasilik-karsilastirma": [
      (v, f) => { const s = f.svg(310, 170); [[v.r1, v.t1, 40, "A"], [v.r2, v.t2, 180, "B"]].forEach(([rr, tt, x, ad]) => { s.add(f.rect(x, 30, 90, 110, "thin"), f.text(x + 45, 22, ad, { size: 12, cls: "b" })); for (let i = 0; i < tt; i++) s.add(f.circle(x + 15 + (i % 4) * 20, 128 - Math.floor(i / 4) * 20, 8, i < rr ? "liq2" : "liq")); }); s.add(f.text(155, 164, L(f, "turuncu: kırmızı bilye", "orange: red marble", "orange: rote Kugel"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 170); cark(f, s, 80, 80, 55, Array.from({ length: v.n }, (_, i) => String(i + 1)), Array.from({ length: v.n }, (_, i) => (i < v.k ? "liq2" : "liq"))); s.add(f.rect(200, 50, 60, 60, "liq"), f.rect(200, 50, 60, 60, "thin"), f.text(230, 86, L(f, "zar", "die", "Würfel"), { size: 12 }), f.text(155, 164, L(f, "çark: " + v.k + " kırmızı dilim", "spinner: " + v.k + " red sectors", "Glücksrad: " + v.k + " rote Felder"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 150); [0, 1, 2].forEach((i) => s.add(f.circle(50 + i * 40, 70, 16, "liq2"), f.circle(50 + i * 40, 70, 16, "thin"), f.text(50 + i * 40, 74, "?", { size: 11 }))); s.add(f.rect(190, 45, 80, 50, "liq"), f.rect(190, 45, 80, 50, "thin"), f.text(230, 75, "1–" + v.n, { size: 12 }), f.text(90, 120, L(f, "3 para", "3 coins", "3 Münzen"), { size: 11 }), f.text(230, 120, L(f, "kart", "card", "Karte"), { size: 11 })); return s; },
      (v, f) => kartlar(f, Array.from({ length: Math.min(v.n, 8) }, (_, i) => i + 1).concat(v.n > 8 ? ["…", v.n] : []), L(f, "bir kart rastgele çekiliyor", "one card drawn at random", "eine Karte zufällig gezogen")),
      (v, f) => { const s = f.svg(310, 150); [0, 1].forEach((i) => s.add(f.rect(40 + i * 60, 45, 46, 46, "liq"), f.rect(40 + i * 60, 45, 46, 46, "thin"))); s.add(f.rect(220, 45, 46, 46, "liq2"), f.rect(220, 45, 46, 46, "thin"), f.text(93, 120, L(f, "I: iki zar", "I: two dice", "I: zwei Würfel"), { size: 11 }), f.text(243, 120, L(f, "II: bir zar", "II: one die", "II: ein Würfel"), { size: 11 })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  const ZAR_GE = (s) => `if(${s} <= 7, 36 - (${s} - 1) * (${s} - 2) / 2, (13 - ${s}) * (14 - ${s}) / 2)`;
  const ZAR_W = (s) => `6 - abs(${s} - 7)`;

  // ---------- 1) Geri koymadan üç çekiliş ----------
  add({
    id: "mat-9-geri-koymadan-uc", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ r: { min: 3, max: 6 }, b: { min: 2, max: 5 }, t: "r + b", D: "t * (t - 1) * (t - 2)", x: "r * (r - 1) * (r - 2) / D", d1: "(r / t) * (r / t) * (r / t)", d2: "r / t", d3: "r * (r - 1) / (t * (t - 1))", d4: "(r - 2) / (t - 2)" }, ["t <= 10", "d4 != d3"],
      T("Bir torbada {r} kırmızı ve {b} mavi bilye vardır (şekil). Torbadan geri konmadan art arda üç bilye çekiliyor. Üç bilyenin de kırmızı olma olasılığı kaçtır?",
        "A bag holds {r} red and {b} blue marbles (figure). Three marbles are drawn one after another without replacement. What is the probability that all three are red?",
        "Ein Beutel enthält {r} rote und {b} blaue Kugeln (Abbildung). Es werden nacheinander drei Kugeln ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass alle drei rot sind?"),
      S(["Bilyeler numaralandırılıp sıralı üçlüler sayılır: {t} · {=t-1} · {=t-2} = {D} eş olası sonuç.", "Üçü de kırmızı olan sıralı üçlüler {r} · {=r-1} · {=r-2} = {=r*(r-1)*(r-2)}.", "Olasılık {=r*(r-1)*(r-2)}/{D} = {=r*(r-1)*(r-2)/D:k}."],
        ["Number the marbles and count ordered triples: {t} · {=t-1} · {=t-2} = {D} equally likely outcomes.", "Ordered triples with three reds: {r} · {=r-1} · {=r-2} = {=r*(r-1)*(r-2)}.", "Probability {=r*(r-1)*(r-2)}/{D} = {=r*(r-1)*(r-2)/D:k}."],
        ["Man nummeriert die Kugeln und zählt geordnete Tripel: {t} · {=t-1} · {=t-2} = {D} gleich wahrscheinliche Ergebnisse.", "Tripel mit dreimal Rot: {r} · {=r-1} · {=r-2} = {=r*(r-1)*(r-2)}.", "Wahrscheinlichkeit {=r*(r-1)*(r-2)}/{D} = {=r*(r-1)*(r-2)/D:k}."])),
    // Kurgular: üçü de kırmızı, tam ikisi kırmızı, belirli sırayla iki kırmızı bir mavi kart, en az bir yeşil şeker, kurulda belirli kişinin bulunması
    scenarios: [
      {},
      K({ r: { min: 2, max: 6 }, b: { min: 2, max: 5 }, t: "r + b", D: "t * (t - 1) * (t - 2)", x: "3 * r * (r - 1) * b / D", d1: "r * (r - 1) * b / D", d2: "3 * (r / t) * (r / t) * (b / t)", d3: "r * (r - 1) / (t * (t - 1))", d4: "2 / 3" }, ["t <= 10", "x < 1", "d2 < 1"],
        T("Bir torbadaki {r} kırmızı ve {b} mavi bilyeden geri konmadan art arda üç bilye çekiliyor (şekil). Çekilen bilyelerden tam olarak ikisinin kırmızı olma olasılığı kaçtır?",
          "From a bag with {r} red and {b} blue marbles, three marbles are drawn one after another without replacement (figure). What is the probability that exactly two of them are red?",
          "Aus einem Beutel mit {r} roten und {b} blauen Kugeln werden nacheinander drei Kugeln ohne Zurücklegen gezogen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass genau zwei davon rot sind?"),
        S(["Tam iki kırmızı için renk sıraları KKM, KMK, MKK: 3 dal.", "Her dalda sıralı sonuç sayısı {r} · {=r-1} · {b} = {=r*(r-1)*b}; toplam {=3*r*(r-1)*b}.", "Olasılık {=3*r*(r-1)*b}/{D} = {=3*r*(r-1)*b/D:k}."],
          ["For exactly two reds the colour orders are KKM, KMK, MKK: 3 branches.", "Each branch has {r} · {=r-1} · {b} = {=r*(r-1)*b} ordered outcomes; in total {=3*r*(r-1)*b}.", "Probability {=3*r*(r-1)*b}/{D} = {=3*r*(r-1)*b/D:k}."],
          ["Für genau zweimal Rot gibt es die Farbfolgen KKM, KMK, MKK: 3 Äste.", "Jeder Ast hat {r} · {=r-1} · {b} = {=r*(r-1)*b} geordnete Ergebnisse; zusammen {=3*r*(r-1)*b}.", "Wahrscheinlichkeit {=3*r*(r-1)*b}/{D} = {=3*r*(r-1)*b/D:k}."])),
      K({ r: { min: 2, max: 5 }, b: { min: 2, max: 5 }, t: "r + b", D: "t * (t - 1) * (t - 2)", x: "r * (r - 1) * b / D", d1: "3 * x", d2: "(r / t) * (r / t) * (b / t)", d3: "r * (r - 1) / (t * (t - 1))", d4: "b / t" }, ["t <= 9", "d1 < 1"],
        T("Üzerinde K yazan {r} kart ile M yazan {b} kart karıştırılıp ters çevrilmiş olarak diziliyor; sonra kartlar sırayla açılıyor (şekil). Açılan ilk iki kartın K, üçüncü kartın M olma olasılığı kaçtır?",
          "{r} cards marked K and {b} cards marked M are shuffled and laid face down; then the cards are turned over in order (figure). What is the probability that the first two are K and the third is M?",
          "{r} Karten mit K und {b} Karten mit M werden gemischt und verdeckt ausgelegt; dann werden sie der Reihe nach aufgedeckt (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass die ersten beiden K und die dritte M zeigen?"),
        S(["İlk üç kart için sıralı sonuç sayısı {t} · {=t-1} · {=t-2} = {D}.", "İstenen sıra K, K, M: {r} · {=r-1} · {b} = {=r*(r-1)*b} sonuç.", "Olasılık {=r*(r-1)*b}/{D} = {=r*(r-1)*b/D:k}."],
          ["The first three cards have {t} · {=t-1} · {=t-2} = {D} ordered outcomes.", "The order K, K, M gives {r} · {=r-1} · {b} = {=r*(r-1)*b} outcomes.", "Probability {=r*(r-1)*b}/{D} = {=r*(r-1)*b/D:k}."],
          ["Die ersten drei Karten haben {t} · {=t-1} · {=t-2} = {D} geordnete Ergebnisse.", "Die Folge K, K, M liefert {r} · {=r-1} · {b} = {=r*(r-1)*b} Ergebnisse.", "Wahrscheinlichkeit {=r*(r-1)*b}/{D} = {=r*(r-1)*b/D:k}."])),
      K({ r: { min: 3, max: 7 }, b: { min: 1, max: 4 }, t: "r + b", D: "t * (t - 1) * (t - 2)", x: "1 - r * (r - 1) * (r - 2) / D", d1: "r * (r - 1) * (r - 2) / D", d2: "b / t", d3: "1 - (r / t) * (r / t) * (r / t)", d4: "3 * b / t" }, ["t <= 10", "d4 < 1"],
        T("Bir kavanozda {r} sarı ve {b} yeşil şeker vardır (şekil). Kavanozdan bakmadan, geri koymadan art arda üç şeker alınıyor. Alınan şekerlerden en az birinin yeşil olma olasılığı kaçtır?",
          "A jar holds {r} yellow and {b} green sweets (figure). Three sweets are taken without looking, one after another and without replacement. What is the probability that at least one of them is green?",
          "In einem Glas sind {r} gelbe und {b} grüne Bonbons (Abbildung). Ohne hinzusehen werden nacheinander drei Bonbons ohne Zurücklegen genommen. Wie groß ist die Wahrscheinlichkeit, dass mindestens eines grün ist?"),
        S(["“En az bir yeşil” olayının tümleyeni “üçü de sarı” olayıdır.", "Üçü de sarı: {r} · {=r-1} · {=r-2} / ({t} · {=t-1} · {=t-2}) = {=r*(r-1)*(r-2)/D:k}.", "Olasılık 1 − {=r*(r-1)*(r-2)/D:k} = {=1-r*(r-1)*(r-2)/D:k}."],
          ["The complement of “at least one green” is “all three yellow”.", "All three yellow: {r} · {=r-1} · {=r-2} / ({t} · {=t-1} · {=t-2}) = {=r*(r-1)*(r-2)/D:k}.", "Probability 1 − {=r*(r-1)*(r-2)/D:k} = {=1-r*(r-1)*(r-2)/D:k}."],
          ["Das Gegenereignis zu „mindestens ein grünes“ ist „alle drei gelb“.", "Alle drei gelb: {r} · {=r-1} · {=r-2} / ({t} · {=t-1} · {=t-2}) = {=r*(r-1)*(r-2)/D:k}.", "Wahrscheinlichkeit 1 − {=r*(r-1)*(r-2)/D:k} = {=1-r*(r-1)*(r-2)/D:k}."])),
      K({ n: { min: 5, max: 8 }, x: "3 / n", d1: "1 / n", d2: "2 / n", d3: "3 / (n - 1)", d4: "1 / 3" }, ["n != 9"],
        T("A, B, C, … harfleriyle gösterilen {n} kişiden rastgele 3 kişilik bir kurul seçiliyor (şekil). Kurulda A kişisinin bulunma olasılığı kaçtır?",
          "A committee of 3 is chosen at random from {n} people named A, B, C, … (figure). What is the probability that A is on the committee?",
          "Aus {n} Personen A, B, C, … wird zufällig ein Ausschuss aus 3 Personen gewählt (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass A im Ausschuss ist?"),
        S(["Sırasız üçlüler listelenir: {n} · {=n-1} · {=n-2} / 6 = {=n*(n-1)*(n-2)/6} kurul.", "A'yı içeren kurullarda kalan iki kişi öteki {=n-1} kişiden seçilir: {=(n-1)*(n-2)/2} kurul.", "Olasılık {=(n-1)*(n-2)/2}/{=n*(n-1)*(n-2)/6} = {=3/n:k}."],
          ["List the unordered triples: {n} · {=n-1} · {=n-2} / 6 = {=n*(n-1)*(n-2)/6} committees.", "In committees with A, the other two come from the remaining {=n-1}: {=(n-1)*(n-2)/2} committees.", "Probability {=(n-1)*(n-2)/2}/{=n*(n-1)*(n-2)/6} = {=3/n:k}."],
          ["Ungeordnete Tripel: {n} · {=n-1} · {=n-2} / 6 = {=n*(n-1)*(n-2)/6} Ausschüsse.", "Mit A werden die anderen zwei aus den übrigen {=n-1} gewählt: {=(n-1)*(n-2)/2} Ausschüsse.", "Wahrscheinlichkeit {=(n-1)*(n-2)/2}/{=n*(n-1)*(n-2)/6} = {=3/n:k}."])),
    ],
  });

  // ---------- 2) İki zarda olaylar ----------
  add({
    id: "mat-9-iki-zar-birlesim", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ s: { min: 6, max: 11 }, G: ZAR_GE("s"), dd: "7 - ceil(s / 2)", x: "(G + 6 - dd) / 36", d1: "G / 36", d2: "(G + 6) / 36", d3: "6 / 36", d4: "(G - dd) / 36" }, ["d4 > 0"],
      T("Hilesiz iki zar birlikte atılıyor (şekil). Üst yüzlerdeki sayıların toplamının {s} ya da daha büyük olması veya iki zarın aynı sayıyı göstermesi olasılığı kaçtır?",
        "Two fair dice are rolled together (figure). What is the probability that the sum is {s} or more, or that both dice show the same number?",
        "Zwei faire Würfel werden zusammen geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass die Augensumme {s} oder mehr beträgt oder beide Würfel dieselbe Zahl zeigen?"),
      S(["Toplamı {s} ya da daha büyük olan sonuçlar: {G}; aynı sayılı sonuçlar: 6.", "İkisinde birden sayılanlar (aynı sayı ve toplam en az {s}): {dd}.", "({G} + 6 − {dd}) / 36 = {=(G+6-dd)/36:k}."],
        ["Outcomes with sum {s} or more: {G}; doubles: 6.", "Counted in both (double with sum at least {s}): {dd}.", "({G} + 6 − {dd}) / 36 = {=(G+6-dd)/36:k}."],
        ["Ergebnisse mit Summe {s} oder mehr: {G}; Pasche: 6.", "Doppelt gezählt (Pasch mit Summe mindestens {s}): {dd}.", "({G} + 6 − {dd}) / 36 = {=(G+6-dd)/36:k}."])),
    // Kurgular: toplam sınırı veya aynı sayı, belirli bir sayının gelmesi veya belirli toplam, toplamın bir sayının katı olması, büyük zarın en az belirli değer olması, iki sayının farkı
    scenarios: [
      {},
      K({ k: { min: 1, max: 6 }, s: { min: 4, max: 10 }, W: ZAR_W("s"), I: "if(s - k >= 1, if(s - k <= 6, if(s - k == k, 1, 2), 0), 0)", x: "(11 + W - I) / 36", d1: "11 / 36", d2: "(11 + W) / 36", d3: "W / 36", d4: "(11 + W - 2 * I) / 36" }, ["I > 0"],
        T("Hilesiz iki zar birlikte atılıyor (şekil). Zarlardan en az birinin {k} göstermesi veya toplamın {s} olması olasılığı kaçtır?",
          "Two fair dice are rolled together (figure). What is the probability that at least one die shows {k} or that the sum is {s}?",
          "Zwei faire Würfel werden zusammen geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass mindestens ein Würfel {k} zeigt oder die Summe {s} beträgt?"),
        S(["En az bir zarın {k} gösterdiği sonuçlar: 6 + 6 − 1 = 11.", "Toplamı {s} olan sonuçlar: {W}; bunların {I} tanesinde {k} de vardır.", "(11 + {W} − {I}) / 36 = {=(11+W-I)/36:k}."],
          ["Outcomes where at least one die shows {k}: 6 + 6 − 1 = 11.", "Outcomes with sum {s}: {W}; {I} of them also contain {k}.", "(11 + {W} − {I}) / 36 = {=(11+W-I)/36:k}."],
          ["Ergebnisse mit mindestens einer {k}: 6 + 6 − 1 = 11.", "Ergebnisse mit Summe {s}: {W}; {I} davon enthalten auch {k}.", "(11 + {W} − {I}) / 36 = {=(11+W-I)/36:k}."])),
      K({ jm: { min: 1, max: 4 }, m: "pick(jm, 3, 4, 5, 6)", c: "pick(jm, 12, 9, 7, 6)", x: "c / 36", d1: "1 / m", d2: "(c + 1) / 36", d3: "(c - 1) / 36", d4: "2 / m" }, ["d1 != x", "d4 < 1"],
        T("Hilesiz iki zar atılıyor ve üst yüzlerdeki sayılar toplanıyor (şekil). Toplamın {m} sayısının katı olma olasılığı kaçtır?",
          "Two fair dice are rolled and the numbers on top are added (figure). What is the probability that the sum is a multiple of {m}?",
          "Zwei faire Würfel werden geworfen und die Augenzahlen addiert (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass die Summe ein Vielfaches von {m} ist?"),
        S(["Toplamlar 2'den 12'ye kadardır; tablodaki 36 hücreden toplamı {m} sayısının katı olanlar sayılır.", "Bu hücrelerin sayısı {c}.", "Olasılık {c}/36 = {=c/36:k}."],
          ["The sums run from 2 to 12; count the cells of the 36 whose sum is a multiple of {m}.", "There are {c} such cells.", "Probability {c}/36 = {=c/36:k}."],
          ["Die Summen reichen von 2 bis 12; man zählt die der 36 Zellen, deren Summe ein Vielfaches von {m} ist.", "Es sind {c} Zellen.", "Wahrscheinlichkeit {c}/36 = {=c/36:k}."])),
      K({ k: { min: 2, max: 5 }, x: "(36 - (k - 1) * (k - 1)) / 36", d1: "(7 - k) / 6", d2: "(k - 1) * (k - 1) / 36", d3: "(36 - k * k) / 36", d4: "((7 - k) / 6) * ((7 - k) / 6)" }, ["d3 > 0"],
        T("Hilesiz iki zar atılıyor; tabloda her sonuç için iki sayıdan büyük olanı yazılmıştır (şekil). Büyük sayının en az {k} olma olasılığı kaçtır?",
          "Two fair dice are rolled; the table shows, for each outcome, the larger of the two numbers (figure). What is the probability that the larger number is at least {k}?",
          "Zwei faire Würfel werden geworfen; die Tabelle zeigt für jedes Ergebnis die größere der beiden Zahlen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass die größere Zahl mindestens {k} ist?"),
        S(["Tümleyen: büyük sayı {=k-1} ya da daha küçük, yani iki zar da {=k-1} ya da daha küçük.", "Bunun sonuç sayısı {=k-1} · {=k-1} = {=(k-1)*(k-1)}.", "Olasılık (36 − {=(k-1)*(k-1)}) / 36 = {=(36-(k-1)*(k-1))/36:k}."],
          ["Complement: the larger number is {=k-1} or less, so both dice are {=k-1} or less.", "That gives {=k-1} · {=k-1} = {=(k-1)*(k-1)} outcomes.", "Probability (36 − {=(k-1)*(k-1)}) / 36 = {=(36-(k-1)*(k-1))/36:k}."],
          ["Gegenereignis: die größere Zahl ist {=k-1} oder kleiner, also beide Würfel {=k-1} oder kleiner.", "Das sind {=k-1} · {=k-1} = {=(k-1)*(k-1)} Ergebnisse.", "Wahrscheinlichkeit (36 − {=(k-1)*(k-1)}) / 36 = {=(36-(k-1)*(k-1))/36:k}."])),
      K({ d: { min: 0, max: 4 }, c: "if(d == 0, 6, 2 * (6 - d))", x: "c / 36", d1: "(6 - d) / 36", d2: "1 / 6", d3: "(c + 2) / 36", d4: "2 * (5 - d) / 36" }, ["d1 != x", "d2 != x", "d4 > 0", "d2 != d3"],
        T("Hilesiz iki zar atılıyor; tabloda her sonuç için iki sayının farkının mutlak değeri yazılmıştır (şekil). Farkın mutlak değerinin {d} olma olasılığı kaçtır?",
          "Two fair dice are rolled; the table shows, for each outcome, the absolute difference of the two numbers (figure). What is the probability that the absolute difference is {d}?",
          "Zwei faire Würfel werden geworfen; die Tabelle zeigt für jedes Ergebnis den Betrag der Differenz (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass der Betrag der Differenz {d} ist?"),
        S(["Tabloda {d} yazan hücreler sayılır.", "{if:d == 0|Bunlar köşegendeki 6 hücredir.|Köşegenin iki yanında eşit sayıda, toplam {c} hücre vardır.}", "Olasılık {c}/36 = {=c/36:k}."],
          ["Count the cells showing {d}.", "{if:d == 0|These are the 6 cells on the diagonal.|There are {=6-d} cells on each side of the diagonal: {c} cells.}", "Probability {c}/36 = {=c/36:k}."],
          ["Man zählt die Zellen mit {d}.", "{if:d == 0|Das sind die 6 Zellen der Diagonale.|Auf jeder Seite der Diagonale sind {=6-d} Zellen: {c} Zellen.}", "Wahrscheinlichkeit {c}/36 = {=c/36:k}."])),
    ],
  });

  // ---------- 3) İki deneyin olasılıklarını karşılaştırma ----------
  add({
    id: "mat-9-olasilik-karsilastirma", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ t1: { min: 4, max: 8 }, t2: { min: 4, max: 8 }, r1: { min: 1, max: 7 }, r2: { min: 1, max: 7 }, x: "abs(r1 / t1 - r2 / t2)", d1: "r1 / t1", d2: "r2 / t2", d3: "abs(r1 - r2) / (t1 + t2)", d4: "(r1 + r2) / (t1 + t2)" }, ["r1 < t1", "r2 < t2", "r1 * t2 != r2 * t1", "t1 != t2"],
      T("A torbasında {t1} bilyeden {r1} tanesi, B torbasında {t2} bilyeden {r2} tanesi kırmızıdır (şekil). Bir torbadan rastgele bir bilye çekilecektir. A ve B torbalarından kırmızı bilye çekme olasılıkları arasındaki fark (büyükten küçüğün çıkarılmasıyla) kaçtır?",
        "Bag A has {r1} red marbles out of {t1}, and bag B has {r2} red out of {t2} (figure). One marble will be drawn at random from a bag. What is the difference (larger minus smaller) between the probabilities of drawing red from bag A and from bag B?",
        "Beutel A enthält {r1} rote von {t1} Kugeln, Beutel B {r2} rote von {t2} (Abbildung). Aus einem Beutel wird zufällig eine Kugel gezogen. Wie groß ist der Unterschied (größere minus kleinere) der Wahrscheinlichkeiten für Rot aus A und aus B?"),
      S(["A: {r1}/{t1}; B: {r2}/{t2}.", "Ortak paydada karşılaştırılır: {=r1*t2}/{=t1*t2} ve {=r2*t1}/{=t1*t2}.", "Fark {=abs(r1/t1-r2/t2):k}."],
        ["A: {r1}/{t1}; B: {r2}/{t2}.", "Compare with a common denominator: {=r1*t2}/{=t1*t2} and {=r2*t1}/{=t1*t2}.", "Difference {=abs(r1/t1-r2/t2):k}."],
        ["A: {r1}/{t1}; B: {r2}/{t2}.", "Mit gemeinsamem Nenner vergleichen: {=r1*t2}/{=t1*t2} und {=r2*t1}/{=t1*t2}.", "Unterschied {=abs(r1/t1-r2/t2):k}."])),
    // Kurgular: iki torbanın kırmızı olasılıkları farkı, çark ile zarın karşılaştırılması, üç para ile kart çekmenin karşılaştırılması, kartta asal ve tek sayı olasılıkları, iki zarla bir zarın karşılaştırılması
    scenarios: [
      {},
      K({ n: { min: 4, max: 8 }, k: { min: 1, max: 7 }, m: { min: 2, max: 6 }, x: "abs(k / n - (7 - m) / 6)", d1: "k / n", d2: "(7 - m) / 6", d3: "abs(k - (7 - m)) / (n + 6)", d4: "(k + 7 - m) / (n + 6)" }, ["k < n", "k * 6 != (7 - m) * n"],
        T("{n} eş dilimli bir çarkın {k} dilimi kırmızıdır; ayrıca hilesiz bir zar vardır (şekil). Çarkın kırmızıda durma olasılığı ile zarın {m} ya da daha büyük bir sayı gösterme olasılığı arasındaki fark (büyükten küçüğün çıkarılmasıyla) kaçtır?",
          "A spinner with {n} equal sectors has {k} red sectors; there is also a fair die (figure). What is the difference (larger minus smaller) between the probability that the spinner stops on red and the probability that the die shows {m} or more?",
          "Ein Glücksrad mit {n} gleichen Feldern hat {k} rote Felder; außerdem gibt es einen fairen Würfel (Abbildung). Wie groß ist der Unterschied (größere minus kleinere) zwischen der Wahrscheinlichkeit für Rot und der, dass der Würfel {m} oder mehr zeigt?"),
        S(["Çark: {k}/{n}.", "Zar: {m}, …, 6 sayıları {=7-m} sonuç; olasılık {=7-m}/6.", "Fark |{k}/{n} − {=7-m}/6| = {=abs(k/n-(7-m)/6):k}."],
          ["Spinner: {k}/{n}.", "Die: the numbers {m}, …, 6 are {=7-m} outcomes; probability {=7-m}/6.", "Difference |{k}/{n} − {=7-m}/6| = {=abs(k/n-(7-m)/6):k}."],
          ["Glücksrad: {k}/{n}.", "Würfel: die Zahlen {m}, …, 6 sind {=7-m} Ergebnisse; Wahrscheinlichkeit {=7-m}/6.", "Unterschied |{k}/{n} − {=7-m}/6| = {=abs(k/n-(7-m)/6):k}."])),
      K({ jj: { min: 1, max: 3 }, n: { min: 7, max: 20 }, p1: "pick(jj, 7 / 8, 1 / 2, 1 / 8)", m3: "floor(n / 3)", x: "abs(p1 - m3 / n)", d1: "p1", d2: "m3 / n", d3: "abs(p1 - 1 / 3)", d4: "p1 + m3 / n" }, ["n % 3 != 0", "d3 != x", "d4 < 1"],
        T("I. deneyde üç madenî para atılıyor ve en az {jj} tura gelmesi isteniyor. II. deneyde 1'den {n} sayısına kadar numaralı kartlardan biri çekiliyor ve 3'ün katı olması isteniyor (şekil). İki deneydeki olasılıkların farkı (büyükten küçüğün çıkarılmasıyla) kaçtır?",
          "In experiment I three coins are tossed and at least {jj} heads are wanted. In experiment II one card is drawn from cards numbered 1 to {n} and a multiple of 3 is wanted (figure). What is the difference (larger minus smaller) of the two probabilities?",
          "In Versuch I werden drei Münzen geworfen; gewünscht ist mindestens {jj}-mal Kopf. In Versuch II wird eine Karte von 1 bis {n} gezogen; gewünscht ist ein Vielfaches von 3 (Abbildung). Wie groß ist der Unterschied (größere minus kleinere) der beiden Wahrscheinlichkeiten?"),
        S(["Üç parada 8 eş olası sonuç vardır; en az {jj} tura içerenler sayılınca olasılık {=p1:k}.", "1'den {n} sayısına kadar 3'ün katları {m3} tane: olasılık {m3}/{n}.", "Fark |{=p1:k} − {m3}/{n}| = {=abs(p1-m3/n):k}."],
          ["Three coins have 8 equally likely outcomes; counting those with at least {jj} heads gives {=p1:k}.", "From 1 to {n} there are {m3} multiples of 3: probability {m3}/{n}.", "Difference |{=p1:k} − {m3}/{n}| = {=abs(p1-m3/n):k}."],
          ["Drei Münzen haben 8 gleich wahrscheinliche Ergebnisse; mit mindestens {jj}-mal Kopf ergibt sich {=p1:k}.", "Von 1 bis {n} gibt es {m3} Vielfache von 3: Wahrscheinlichkeit {m3}/{n}.", "Unterschied |{=p1:k} − {m3}/{n}| = {=abs(p1-m3/n):k}."])),
      K({ n: { min: 9, max: 20 }, pc: "primecount(1, n)", od: "ceil(n / 2)", x: "abs(od - pc) / n", d1: "pc / n", d2: "od / n", d3: "(od + pc) / n", d4: "abs(od - pc) / (2 * n)" }, ["od != pc", "d3 < 1"],
        T("Üzerinde 1'den {n} sayısına kadar sayılar yazan {n} karttan biri rastgele çekiliyor (şekil). Çekilen kartta tek sayı bulunma olasılığı ile asal sayı bulunma olasılığı arasındaki fark (büyükten küçüğün çıkarılmasıyla) kaçtır?",
          "One of {n} cards numbered 1 to {n} is drawn at random (figure). What is the difference (larger minus smaller) between the probability of an odd number and the probability of a prime?",
          "Von {n} Karten mit den Zahlen 1 bis {n} wird zufällig eine gezogen (Abbildung). Wie groß ist der Unterschied (größere minus kleinere) zwischen der Wahrscheinlichkeit einer ungeraden Zahl und der einer Primzahl?"),
        S(["1'den {n} sayısına kadar {od} tek sayı vardır.", "Asal sayılar sayılınca {pc} tane bulunur.", "Fark |{od} − {pc}|/{n} = {=abs(od-pc)/n:k}."],
          ["From 1 to {n} there are {od} odd numbers.", "Counting the primes gives {pc}.", "Difference |{od} − {pc}|/{n} = {=abs(od-pc)/n:k}."],
          ["Von 1 bis {n} gibt es {od} ungerade Zahlen.", "Primzahlen gibt es {pc}.", "Unterschied |{od} − {pc}|/{n} = {=abs(od-pc)/n:k}."])),
      K({ s: { min: 2, max: 12 }, W: ZAR_W("s"), x: "abs(W / 36 - 1 / 6)", d1: "W / 36", d2: "1 / 6", d3: "abs(W - 1) / 36", d4: "(W + 6) / 36" }, ["s != 7", "d3 != x", "d3 != d1"],
        T("I. deneyde iki zar atılıp toplamın {s} olması, II. deneyde tek zar atılıp 6 gelmesi isteniyor (şekil). İki olasılık arasındaki fark (büyükten küçüğün çıkarılmasıyla) kaçtır?",
          "In experiment I two dice are rolled and a sum of {s} is wanted; in experiment II one die is rolled and a 6 is wanted (figure). What is the difference (larger minus smaller) between the two probabilities?",
          "In Versuch I werden zwei Würfel geworfen, gewünscht ist die Summe {s}; in Versuch II wird ein Würfel geworfen, gewünscht ist eine 6 (Abbildung). Wie groß ist der Unterschied (größere minus kleinere) der beiden Wahrscheinlichkeiten?"),
        S(["İki zarda toplamı {s} olan sonuçlar {W}: olasılık {W}/36.", "Tek zarda 6: 1/6 = 6/36.", "Fark |{W} − 6|/36 = {=abs(W/36-1/6):k}."],
          ["Two dice give sum {s} in {W} outcomes: probability {W}/36.", "One die shows 6: 1/6 = 6/36.", "Difference |{W} − 6|/36 = {=abs(W/36-1/6):k}."],
          ["Zwei Würfel ergeben die Summe {s} in {W} Fällen: Wahrscheinlichkeit {W}/36.", "Ein Würfel zeigt 6: 1/6 = 6/36.", "Unterschied |{W} − 6|/36 = {=abs(W/36-1/6):k}."])),
    ],
  });
})();
