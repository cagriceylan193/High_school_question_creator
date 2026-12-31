// MATEMATİK · 9. sınıf (Maarif MAT.9.7 veriden olasılığa: teorik olasılık, örnek uzay, tablo ve liste ile sonuçları
// sayma, tümleyen olay; koşullu olasılık yoktur), orta düzey: iki zarın sonuç tablosunda toplam, fark ve çarpım; sıklık
// tablosundan rastgele seçimde olasılık; tümleyen olayla en az bir sonucu (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-olasilik-orta-uc.js iki zarın 36 sonucunu, tablodaki kişileri
// ve çok aşamalı deneylerin bütün sonuçlarını tek tek listeleyip sayar.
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
  // iki zar sonuç tablosu: islem(a, b) hücre değeri
  const zarTablo = (f, islem, baslik, not) => {
    const s = f.svg(310, not ? 236 : 220), c = 26, x0 = 80, y0 = 14;
    s.add(f.rect(x0, y0, c, c, "liq2"), f.text(x0 + c / 2, y0 + 17, baslik, { size: 11, cls: "b" }));
    for (let i = 1; i <= 6; i++) { s.add(f.rect(x0 + i * c, y0, c, c, "liq"), f.text(x0 + i * c + c / 2, y0 + 17, String(i), { size: 11, cls: "b" }), f.rect(x0, y0 + i * c, c, c, "liq"), f.text(x0 + c / 2, y0 + i * c + 17, String(i), { size: 11, cls: "b" })); for (let j = 1; j <= 6; j++) s.add(f.rect(x0 + j * c, y0 + i * c, c, c, "thin"), f.text(x0 + j * c + c / 2, y0 + i * c + 17, String(islem(i, j)), { size: 10 })); }
    if (not) s.add(f.text(155, 228, not, { size: 11, cls: "mut" }));
    return s;
  };
  const tabloG = (f, satirlar, w0 = 104) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), cw = (290 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 10 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  const SEKIL = {
    "mat-9-iki-zar-orta": [
      (v, f) => zarTablo(f, (a, b) => a + b, "+", L(f, "iki zarın toplamı", "sum of two dice", "Augensumme zweier Würfel")),
      (v, f) => zarTablo(f, (a, b) => Math.abs(a - b), "|−|", L(f, "iki zarın farkının mutlak değeri", "absolute difference of two dice", "Betrag der Differenz")),
      (v, f) => zarTablo(f, (a, b) => a + b, "+", L(f, "kırmızı zar: satır, mavi zar: sütun", "red die: row, blue die: column", "roter Würfel: Zeile, blauer: Spalte")),
      (v, f) => zarTablo(f, (a, b) => Math.max(a, b), "max", L(f, "iki zardan büyük olanı", "the larger of the two dice", "die größere Augenzahl")),
      (v, f) => zarTablo(f, (a, b) => Math.min(a, b), "min", L(f, "iki zardan küçük olanı", "the smaller of the two dice", "die kleinere Augenzahl")),
    ],
    "mat-9-siklik-tablo-orta": [
      (v, f) => tabloG(f, [[L(f, "not", "score", "Note"), "0–49", "50–69", "70–84", "85–100"], [L(f, "öğrenci", "students", "Lernende"), v.f1, v.f2, v.f3, v.f4]]),
      (v, f) => tabloG(f, [[L(f, "kan grubu", "blood type", "Blutgruppe"), "A", "B", "AB", "0"], [L(f, "kişi", "people", "Personen"), v.f1, v.f2, v.f3, v.f4]]),
      (v, f) => tabloG(f, [[L(f, "ulaşım", "transport", "Weg"), L(f, "yürüme", "walk", "zu Fuß"), L(f, "otobüs", "bus", "Bus"), L(f, "bisiklet", "bike", "Rad"), L(f, "araba", "car", "Auto")], [L(f, "öğrenci", "students", "Lernende"), v.f1, v.f2, v.f3, v.f4]], 72),
      (v, f) => tabloG(f, [[L(f, "mevsim", "season", "Jahreszeit"), L(f, "ilkbahar", "spring", "Frühling"), L(f, "yaz", "summer", "Sommer"), L(f, "sonbahar", "autumn", "Herbst"), L(f, "kış", "winter", "Winter")], [L(f, "doğan", "born", "geboren"), v.f1, "?", v.f3, v.f4]], 76),
      (v, f) => tabloG(f, [[L(f, "numara", "size", "Größe"), "36", "37", "38", "39", "40"], [L(f, "kişi", "people", "Personen"), v.f1, v.f2, v.f3, v.f4, v.f5]], 80),
    ],
    "mat-9-en-az-bir-orta": [
      (v, f) => kutu(f, [L(f, v.n + " madenî para atılıyor", v.n + " coins are tossed", v.n + " Münzen werden geworfen"), L(f, "olay: en az bir tura", "event: at least one heads", "Ereignis: mindestens einmal Kopf")]),
      (v, f) => zarTablo(f, (a, b) => a + "" + b, "", L(f, "36 eş olasılıklı sonuç (kırmızı, mavi)", "36 equally likely outcomes (red, blue)", "36 gleich wahrscheinliche Ergebnisse (rot, blau)")),
      (v, f) => kutu(f, [L(f, "torba: " + v.r + " kırmızı, " + v.m + " mavi", "bag: " + v.r + " red, " + v.m + " blue", "Beutel: " + v.r + " rot, " + v.m + " blau"), L(f, "iki çekiliş, geri koyarak", "two draws, with replacement", "zwei Züge mit Zurücklegen")]),
      (v, f) => kutu(f, [L(f, "çark: " + v.s + " eş dilim, " + v.r + " tanesi kırmızı", "spinner: " + v.s + " equal sectors, " + v.r + " red", "Glücksrad: " + v.s + " gleiche Felder, " + v.r + " rot"), L(f, "çark iki kez çevriliyor", "spun twice", "zweimal gedreht")]),
      (v, f) => kutu(f, [L(f, v.n + " soru, her soruda " + v.c + " seçenek", v.n + " questions, " + v.c + " options each", v.n + " Fragen mit je " + v.c + " Optionen"), L(f, "her soruda yalnız bir doğru", "one correct option each", "je eine richtige Option")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) İki zarın sonuç tablosu ----------
  add({
    id: "mat-9-iki-zar-orta", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ s: { min: 2, max: 12 }, c: "pick(s - 1, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1)", x: "c / 36", d1: "c / 12", d2: "(c + 1) / 36", d3: "c / 6", d4: "s / 36" }, ["s != 7", "d4 != x"],
      T("İki zar birlikte atılıyor; üst yüzlere gelen sayıların toplamları şekildeki tabloda gösterilmiştir. Toplamın {s} olma olasılığı kaçtır?",
        "Two dice are thrown; the table in the figure shows the sums of the top faces. What is the probability that the sum is {s}?",
        "Zwei Würfel werden geworfen; die Tabelle der Abbildung zeigt die Augensummen. Wie groß ist die Wahrscheinlichkeit für die Summe {s}?"),
      S(["Tabloda 6 · 6 = 36 eş olasılıklı sonuç vardır.", "Toplamı {s} olan hücreler {c} tanedir.", "Olasılık {c}/36 = {=c/36:k}."],
        ["The table has 6 · 6 = 36 equally likely outcomes.", "{c} cells have sum {s}.", "Probability {c}/36 = {=c/36:k}."],
        ["Die Tabelle hat 6 · 6 = 36 gleich wahrscheinliche Ergebnisse.", "{c} Felder haben die Summe {s}.", "Wahrscheinlichkeit {c}/36 = {=c/36:k}."])),
    // Kurgular: toplamın bir sayı olması, farkın bir sayı olması, toplamın bir sayıdan küçük olmaması, büyük zarın bir sayıdan küçük olmaması, iki zarın da bir sayıdan büyük olması
    scenarios: [
      {},
      K({ d: { min: 0, max: 5 }, c: "pick(d + 1, 6, 10, 8, 6, 4, 2)", x: "c / 36", d1: "c / 18", d2: "(c + 2) / 36", d3: "1 / 6", d4: "(6 - d) / 36" }, ["d4 != x", "d3 != x"],
        T("İki zar atılıyor; şekildeki tabloda üst yüzlerdeki sayıların farkının mutlak değeri gösterilmiştir. Bu değerin {d} olma olasılığı kaçtır?",
          "Two dice are thrown; the table shows the absolute difference of the top faces. What is the probability that it equals {d}?",
          "Zwei Würfel werden geworfen; die Tabelle zeigt den Betrag der Differenz der Augenzahlen. Wie groß ist die Wahrscheinlichkeit, dass er {d} ist?"),
        S(["Örnek uzayda 36 sonuç vardır.", "Tabloda {d} yazan hücreler {c} tanedir.", "Olasılık {c}/36 = {=c/36:k}."],
          ["The sample space has 36 outcomes.", "{c} cells show {d}.", "Probability {c}/36 = {=c/36:k}."],
          ["Der Ergebnisraum hat 36 Ergebnisse.", "{c} Felder zeigen {d}.", "Wahrscheinlichkeit {c}/36 = {=c/36:k}."])),
      K({ s: { min: 3, max: 12 }, c: "pick(s - 2, 35, 33, 30, 26, 21, 15, 10, 6, 3, 1)", x: "c / 36", d1: "(36 - c) / 36", d2: "c / 12", d3: "(c - 1) / 36", d4: "s / 36" }, ["d4 != x", "d1 != x"],
        T("Kırmızı ve mavi iki zar atılıyor (şekil). Üst yüzlerdeki sayıların toplamının {s} ya da daha büyük olma olasılığı kaçtır?",
          "A red and a blue die are thrown (figure). What is the probability that the sum of the top faces is {s} or more?",
          "Ein roter und ein blauer Würfel werden geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass die Augensumme mindestens {s} ist?"),
        S(["Tabloda toplamı en az {s} olan hücreler sayılır.", "Bu hücreler {c} tanedir.", "Olasılık {c}/36 = {=c/36:k}."],
          ["Count the cells whose sum is at least {s}.", "There are {c} such cells.", "Probability {c}/36 = {=c/36:k}."],
          ["Man zählt die Felder mit Summe mindestens {s}.", "Das sind {c} Felder.", "Wahrscheinlichkeit {c}/36 = {=c/36:k}."])),
      K({ k: { min: 2, max: 6 }, c: "pick(k - 1, 35, 32, 27, 20, 11)", x: "c / 36", d1: "(36 - c) / 36", d2: "(7 - k) / 6", d3: "c / 18", d4: "k / 36" }, ["d2 != x"],
        T("İki zar atılıyor; şekildeki tabloda iki zardan büyük olanının değeri gösterilmiştir (eşitse o sayı). Bu değerin {k} ya da daha büyük olma olasılığı kaçtır?",
          "Two dice are thrown; the table shows the larger of the two values (or that value if equal). What is the probability that it is {k} or more?",
          "Zwei Würfel werden geworfen; die Tabelle zeigt die größere Augenzahl (bei Gleichheit diese). Wie groß ist die Wahrscheinlichkeit, dass sie mindestens {k} ist?"),
        S(["Büyük olanın {k} sayısından küçük olması, iki zarın da {=k-1} ya da daha küçük olması demektir: {=(k-1)*(k-1)} sonuç.", "Tümleyen: 36 − {=(k-1)*(k-1)} = {c} sonuç.", "Olasılık {c}/36 = {=c/36:k}."],
          ["The larger is below {k} only when both dice show {=k-1} or less: {=(k-1)*(k-1)} outcomes.", "Complement: 36 − {=(k-1)*(k-1)} = {c} outcomes.", "Probability {c}/36 = {=c/36:k}."],
          ["Die größere ist nur dann kleiner als {k}, wenn beide höchstens {=k-1} zeigen: {=(k-1)*(k-1)} Ergebnisse.", "Gegenereignis: 36 − {=(k-1)*(k-1)} = {c} Ergebnisse.", "Wahrscheinlichkeit {c}/36 = {=c/36:k}."])),
      K({ k: { min: 1, max: 5 }, x: "(6 - k) * (6 - k) / 36", d1: "(6 - k) / 6", d2: "(6 - k) / 36", d3: "1 - (6 - k) * (6 - k) / 36", d4: "(7 - k) * (7 - k) / 36" }, [],
        T("İki zar atılıyor; şekildeki tabloda iki zardan küçük olanının değeri gösterilmiştir. İki zarın da {k} sayısından büyük gelme olasılığı kaçtır?",
          "Two dice are thrown; the table shows the smaller of the two values. What is the probability that both dice show more than {k}?",
          "Zwei Würfel werden geworfen; die Tabelle zeigt die kleinere Augenzahl. Wie groß ist die Wahrscheinlichkeit, dass beide Würfel mehr als {k} zeigen?"),
        S(["İki zar da {k} sayısından büyükse küçük olanı da {k} sayısından büyüktür.", "Her zarda {=6-k} uygun sonuç var: {=6-k} · {=6-k} = {=(6-k)*(6-k)} hücre.", "Olasılık {=(6-k)*(6-k)}/36 = {=(6-k)*(6-k)/36:k}."],
          ["Both dice above {k} means the smaller is above {k} too.", "Each die has {=6-k} suitable values: {=6-k} · {=6-k} = {=(6-k)*(6-k)} cells.", "Probability {=(6-k)*(6-k)}/36 = {=(6-k)*(6-k)/36:k}."],
          ["Beide über {k} heißt: auch die kleinere ist über {k}.", "Jeder Würfel hat {=6-k} passende Werte: {=6-k} · {=6-k} = {=(6-k)*(6-k)} Felder.", "Wahrscheinlichkeit {=(6-k)*(6-k)}/36 = {=(6-k)*(6-k)/36:k}."])),
    ],
  });

  // ---------- 2) Sıklık tablosundan olasılık ----------
  const FV = { f1: { min: 1, max: 12 }, f2: { min: 1, max: 12 }, f3: { min: 1, max: 12 }, f4: { min: 1, max: 12 } };
  add({
    id: "mat-9-siklik-tablo-orta", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ ...FV, N: "f1 + f2 + f3 + f4", x: "(f3 + f4) / N", d1: "f3 / N", d2: "(f3 + f4) / (f1 + f2)", d3: "(f1 + f2) / N", d4: "(f2 + f3 + f4) / N" }, ["d2 < 1"],
      T("Bir sınıftaki öğrencilerin matematik sınavı notlarının sıklıkları şekildeki tabloda verilmiştir. Sınıftan rastgele seçilen bir öğrencinin notunun 70 ya da daha yüksek olma olasılığı kaçtır?",
        "The table in the figure gives how often each band of maths scores occurs in a class. What is the probability that a randomly chosen student scored 70 or more?",
        "Die Tabelle der Abbildung zeigt die Häufigkeiten der Mathenoten einer Klasse. Wie wahrscheinlich hat eine zufällig gewählte lernende Person 70 oder mehr?"),
      S(["Sınıfta {f1} + {f2} + {f3} + {f4} = {N} öğrenci vardır.", "Notu 70 ya da daha yüksek olanlar {f3} + {f4} = {=f3+f4} öğrencidir.", "Olasılık {=f3+f4}/{N} = {=(f3+f4)/N:k}."],
        ["The class has {f1} + {f2} + {f3} + {f4} = {N} students.", "{f3} + {f4} = {=f3+f4} scored 70 or more.", "Probability {=f3+f4}/{N} = {=(f3+f4)/N:k}."],
        ["Die Klasse hat {f1} + {f2} + {f3} + {f4} = {N} Lernende.", "{f3} + {f4} = {=f3+f4} haben 70 oder mehr.", "Wahrscheinlichkeit {=f3+f4}/{N} = {=(f3+f4)/N:k}."])),
    // Kurgular: not aralığından olasılık, iki kan grubundan birinin olması, tümleyenle otobüse binmeyenler, eksik hücreden mevsim olasılığı, ayakkabı numarası büyük olanlar
    scenarios: [
      {},
      K({ ...FV, N: "f1 + f2 + f3 + f4", x: "(f1 + f3) / N", d1: "f1 / N", d2: "f3 / N", d3: "(f2 + f4) / N", d4: "(f1 + f3) / (N + f3)" }, [],
        T("Bir kan bağışı gününde bağış yapanların kan grupları şekildeki tabloda verilmiştir. Bağışçılardan rastgele seçilen birinin kan grubunun A ya da AB olma olasılığı kaçtır?",
          "The table in the figure gives the blood types of the donors on a blood donation day. What is the probability that a randomly chosen donor has type A or AB?",
          "Die Tabelle der Abbildung zeigt die Blutgruppen der Spendenden eines Spendetags. Wie wahrscheinlich hat eine zufällig gewählte Person Blutgruppe A oder AB?"),
        S(["Toplam {N} bağışçı vardır.", "A ya da AB grubundakiler {f1} + {f3} = {=f1+f3} kişidir; iki grup ayrıktır.", "Olasılık {=f1+f3}/{N} = {=(f1+f3)/N:k}."],
          ["There are {N} donors in total.", "Type A or AB: {f1} + {f3} = {=f1+f3} people; the groups do not overlap.", "Probability {=f1+f3}/{N} = {=(f1+f3)/N:k}."],
          ["Insgesamt {N} Spendende.", "A oder AB: {f1} + {f3} = {=f1+f3} Personen; die Gruppen sind disjunkt.", "Wahrscheinlichkeit {=f1+f3}/{N} = {=(f1+f3)/N:k}."])),
      K({ ...FV, N: "f1 + f2 + f3 + f4", x: "(N - f2) / N", d1: "f2 / N", d2: "(N - f2) / f2", d3: "f1 / N", d4: "(N - f2 - f1) / N" }, ["d2 < 1"],
        T("Bir okulda öğrencilerin okula nasıl geldikleri şekildeki tabloda gösterilmiştir. Rastgele seçilen bir öğrencinin okula otobüsle gelmemiş olma olasılığı kaçtır?",
          "The table in the figure shows how the students of a school get to school. What is the probability that a randomly chosen student did not come by bus?",
          "Die Tabelle der Abbildung zeigt, wie die Lernenden einer Schule zur Schule kommen. Wie wahrscheinlich kam eine zufällig gewählte Person nicht mit dem Bus?"),
        S(["Toplam {N} öğrenci vardır; otobüsle gelenler {f2}.", "Tümleyen olay: otobüsle gelmeyenler {N} − {f2} = {=N-f2}.", "Olasılık {=N-f2}/{N} = {=(N-f2)/N:k}."],
          ["There are {N} students; {f2} came by bus.", "Complement: {N} − {f2} = {=N-f2} did not.", "Probability {=N-f2}/{N} = {=(N-f2)/N:k}."],
          ["Es gibt {N} Lernende; {f2} kamen mit dem Bus.", "Gegenereignis: {N} − {f2} = {=N-f2} nicht.", "Wahrscheinlichkeit {=N-f2}/{N} = {=(N-f2)/N:k}."])),
      K({ ...FV, N: "f1 + f2 + f3 + f4", x: "f2 / N", d1: "f2 / (N - f2)", d2: "(N - f2) / N", d3: "1 / 4", d4: "(f2 + 1) / N" }, ["d1 < 1", "d3 != x"],
        T("Bir sınıftaki {N} öğrencinin doğduğu mevsimler şekildeki tabloda verilmiştir; yazın doğanların sayısı silinmiştir. Rastgele seçilen bir öğrencinin yazın doğmuş olma olasılığı kaçtır?",
          "The table in the figure gives the birth seasons of the {N} students of a class; the summer number has been erased. What is the probability that a randomly chosen student was born in summer?",
          "Die Tabelle der Abbildung zeigt die Geburtsjahreszeiten der {N} Lernenden einer Klasse; die Zahl für den Sommer fehlt. Wie wahrscheinlich ist eine zufällig gewählte Person im Sommer geboren?"),
        S(["Yazın doğanlar: {N} − ({f1} + {f3} + {f4}) = {f2}.", "Örnek uzayda {N} öğrenci vardır.", "Olasılık {f2}/{N} = {=f2/N:k}."],
          ["Born in summer: {N} − ({f1} + {f3} + {f4}) = {f2}.", "The sample space has {N} students.", "Probability {f2}/{N} = {=f2/N:k}."],
          ["Im Sommer geboren: {N} − ({f1} + {f3} + {f4}) = {f2}.", "Der Ergebnisraum hat {N} Lernende.", "Wahrscheinlichkeit {f2}/{N} = {=f2/N:k}."])),
      K({ ...FV, f5: { min: 1, max: 12 }, N: "f1 + f2 + f3 + f4 + f5", x: "(f4 + f5) / N", d1: "(f3 + f4 + f5) / N", d2: "f5 / N", d3: "(f1 + f2) / N", d4: "(f4 + f5) / (N - f4 - f5)" }, ["d4 < 1"],
        T("Bir spor kulübündeki üyelerin ayakkabı numaraları şekildeki tabloda verilmiştir. Rastgele seçilen bir üyenin ayakkabı numarasının 38'den büyük olma olasılığı kaçtır?",
          "The table in the figure gives the shoe sizes of the members of a sports club. What is the probability that a randomly chosen member has a size above 38?",
          "Die Tabelle der Abbildung zeigt die Schuhgrößen der Mitglieder eines Sportvereins. Wie wahrscheinlich hat ein zufällig gewähltes Mitglied eine Größe über 38?"),
        S(["Toplam {N} üye vardır.", "38'den büyük numaralar 39 ve 40: {f4} + {f5} = {=f4+f5} üye.", "Olasılık {=f4+f5}/{N} = {=(f4+f5)/N:k}."],
          ["There are {N} members in total.", "Sizes above 38 are 39 and 40: {f4} + {f5} = {=f4+f5} members.", "Probability {=f4+f5}/{N} = {=(f4+f5)/N:k}."],
          ["Insgesamt {N} Mitglieder.", "Größen über 38 sind 39 und 40: {f4} + {f5} = {=f4+f5}.", "Wahrscheinlichkeit {=f4+f5}/{N} = {=(f4+f5)/N:k}."])),
    ],
  });

  // ---------- 3) Tümleyenle en az bir ----------
  add({
    id: "mat-9-en-az-bir-orta", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ n: { min: 2, max: 5 }, x: "1 - 1 / 2 ^ n", d1: "1 / 2 ^ n", d2: "n / 2 ^ n", d3: "1 / 2", d4: "(n - 1) / n" }, ["d4 != x", "d2 != d4"],
      T("{n} madenî para birlikte atılıyor (şekil). En az bir paranın tura gelme olasılığı kaçtır?",
        "{n} coins are tossed together (figure). What is the probability of at least one heads?",
        "{n} Münzen werden zusammen geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit für mindestens einmal Kopf?"),
      S(["Tümleyen olay: hiç tura gelmemesi, yani hepsinin yazı gelmesi.", "Örnek uzayda 2^{n} = {=2^n} sonuç var; hepsi yazı yalnız 1 sonuçtur.", "Olasılık 1 − 1/{=2^n} = {=1-1/2^n:k}."],
        ["Complement: no heads at all, i.e. all tails.", "There are 2^{n} = {=2^n} outcomes; all tails is just 1.", "Probability 1 − 1/{=2^n} = {=1-1/2^n:k}."],
        ["Gegenereignis: kein Kopf, also nur Zahl.", "Es gibt 2^{n} = {=2^n} Ergebnisse; nur Zahl ist 1 davon.", "Wahrscheinlichkeit 1 − 1/{=2^n} = {=1-1/2^n:k}."])),
    // Kurgular: paralarda en az bir tura, iki zarda en az biri büyük, geri koyarak çekilişte en az bir kırmızı, iki çevirmede en az bir kırmızı dilim, rastgele işaretlenen testte en az bir yanlış
    scenarios: [
      {},
      K({ k: { min: 1, max: 5 }, x: "1 - k * k / 36", d1: "k * k / 36", d2: "(6 - k) / 6", d3: "(6 - k) * (6 - k) / 36", d4: "(12 - 2 * k) / 36" }, [],
        T("Kırmızı ve mavi iki zar atılıyor; 36 sonuç şekilde listelenmiştir. Zarlardan en az birinin {k} sayısından büyük gelme olasılığı kaçtır?",
          "A red and a blue die are thrown; the 36 outcomes are listed in the figure. What is the probability that at least one die shows more than {k}?",
          "Ein roter und ein blauer Würfel werden geworfen; die 36 Ergebnisse stehen in der Abbildung. Wie wahrscheinlich zeigt mindestens ein Würfel mehr als {k}?"),
        S(["Tümleyen: iki zarın da en çok {k} gelmesi: {k} · {k} = {=k*k} sonuç.", "P(tümleyen) = {=k*k}/36.", "Olasılık 1 − {=k*k}/36 = {=1-k*k/36:k}."],
          ["Complement: both dice show at most {k}: {k} · {k} = {=k*k} outcomes.", "P(complement) = {=k*k}/36.", "Probability 1 − {=k*k}/36 = {=1-k*k/36:k}."],
          ["Gegenereignis: beide höchstens {k}: {k} · {k} = {=k*k} Ergebnisse.", "P(Gegenereignis) = {=k*k}/36.", "Wahrscheinlichkeit 1 − {=k*k}/36 = {=1-k*k/36:k}."])),
      K({ r: { min: 1, max: 6 }, m: { min: 1, max: 6 }, t: "r + m", x: "1 - m * m / (t * t)", d1: "r * r / (t * t)", d2: "r / t", d3: "2 * r / t", d4: "m * m / (t * t)" }, ["d3 < 1", "r != m"],
        T("Bir torbada {r} kırmızı ve {m} mavi bilye vardır. Torbadan bir bilye çekilip rengine bakılıyor, torbaya geri konuyor ve bir bilye daha çekiliyor (şekil). En az bir kez kırmızı bilye çekilme olasılığı kaçtır?",
          "A bag holds {r} red and {m} blue marbles. A marble is drawn, its colour noted, put back, and another is drawn (figure). What is the probability of drawing red at least once?",
          "Ein Beutel enthält {r} rote und {m} blaue Kugeln. Eine Kugel wird gezogen, angesehen, zurückgelegt und noch eine gezogen (Abbildung). Wie wahrscheinlich ist mindestens einmal Rot?"),
        S(["Tümleyen: iki çekilişte de mavi gelmesi.", "Her çekilişte mavi olasılığı {m}/{t}; iki çekiliş için {=m*m}/{=t*t}.", "Olasılık 1 − {=m*m}/{=t*t} = {=1-m*m/(t*t):k}."],
          ["Complement: blue both times.", "Blue has probability {m}/{t} each time; both times {=m*m}/{=t*t}.", "Probability 1 − {=m*m}/{=t*t} = {=1-m*m/(t*t):k}."],
          ["Gegenereignis: beide Male Blau.", "Blau hat jedes Mal {m}/{t}; zweimal {=m*m}/{=t*t}.", "Wahrscheinlichkeit 1 − {=m*m}/{=t*t} = {=1-m*m/(t*t):k}."])),
      K({ s: { min: 4, max: 10 }, r: { min: 1, max: 5 }, x: "1 - (s - r) * (s - r) / (s * s)", d1: "r * r / (s * s)", d2: "r / s", d3: "(s - r) * (s - r) / (s * s)", d4: "2 * r / s" }, ["r < s", "d4 < 1", "d2 != x"],
        T("{s} eş dilimli bir çarkın {r} dilimi kırmızıdır. Çark iki kez çevriliyor (şekil). Çevirmelerden en az birinde okun kırmızı dilimde durma olasılığı kaçtır?",
          "A spinner has {s} equal sectors, {r} of them red. It is spun twice (figure). What is the probability that the pointer stops on red at least once?",
          "Ein Glücksrad hat {s} gleiche Felder, davon {r} rot. Es wird zweimal gedreht (Abbildung). Wie wahrscheinlich bleibt der Zeiger mindestens einmal auf Rot stehen?"),
        S(["Tümleyen: iki çevirmede de kırmızı olmayan dilim.", "Bir çevirmede kırmızı olmama {=s-r}/{s}; ikisinde {=(s-r)*(s-r)}/{=s*s}.", "Olasılık 1 − {=(s-r)*(s-r)}/{=s*s} = {=1-(s-r)*(s-r)/(s*s):k}."],
          ["Complement: not red on both spins.", "Not red once: {=s-r}/{s}; both times: {=(s-r)*(s-r)}/{=s*s}.", "Probability 1 − {=(s-r)*(s-r)}/{=s*s} = {=1-(s-r)*(s-r)/(s*s):k}."],
          ["Gegenereignis: beide Male nicht Rot.", "Einmal nicht Rot: {=s-r}/{s}; zweimal: {=(s-r)*(s-r)}/{=s*s}.", "Wahrscheinlichkeit 1 − {=(s-r)*(s-r)}/{=s*s} = {=1-(s-r)*(s-r)/(s*s):k}."])),
      K({ n: { min: 2, max: 3 }, c: { min: 2, max: 5 }, x: "1 - 1 / c ^ n", d1: "1 / c ^ n", d2: "(c - 1) / c", d3: "n / c", d4: "((c - 1) / c) ^ n" }, ["d3 < 1"],
        T("Bir testte {n} soru vardır ve her sorunun {c} seçeneğinden yalnız biri doğrudur (şekil). Bütün soruları rastgele işaretleyen bir öğrencinin en az bir sorusunun yanlış olma olasılığı kaçtır?",
          "A test has {n} questions, each with {c} options of which exactly one is correct (figure). What is the probability that a student who guesses every answer gets at least one wrong?",
          "Ein Test hat {n} Fragen mit je {c} Optionen, von denen genau eine stimmt (Abbildung). Wie wahrscheinlich hat jemand, der alles rät, mindestens eine falsch?"),
        S(["Tümleyen: bütün soruların doğru olması.", "Her soru için doğru olasılığı 1/{c}; hepsi için 1/{=c^n}.", "Olasılık 1 − 1/{=c^n} = {=1-1/c^n:k}."],
          ["Complement: all answers correct.", "Each is correct with probability 1/{c}; all of them 1/{=c^n}.", "Probability 1 − 1/{=c^n} = {=1-1/c^n:k}."],
          ["Gegenereignis: alles richtig.", "Jede Frage ist mit 1/{c} richtig; alle mit 1/{=c^n}.", "Wahrscheinlichkeit 1 − 1/{=c^n} = {=1-1/c^n:k}."])),
    ],
  });
})();
