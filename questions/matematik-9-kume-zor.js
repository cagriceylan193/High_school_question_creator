// MATEMATİK · 9. sınıf (Maarif MAT.9.1 gerçek sayı aralıkları ve küme gösterimi: birleşim, kesişim, fark, tümleme),
// zor düzey: açık ve kapalı uçlu aralıklarla fark, tümleme ve simetrik farkta tam sayı sayma; eleman sayıları
// verilen iki kümede kesişimin en az ve en çok değeri; üç aralığın kesişim, birleşim ve farkları (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-kume-zor.js aralıkları tam sayı ya da ince adımlarla tarayıp
// koşulu sağlayanları sayar; en az ve en çok değeri olası bütün kesişim büyüklüklerini deneyerek bulur.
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
  // aralıklar: [p, q, ad, solAcik, sagAcik]
  const araliklar = (f, a, b, list, o) => {
    const n = list.length, H = 60 + 34 * n, s = f.svg(310, H + (o && o.not ? 18 : 0)), X = (v) => 25 + ((v - a) / (b - a)) * 260, Y = H - 30;
    s.add(f.arrow(15, Y, 297, Y));
    const adim = Math.max(1, Math.ceil((b - a) / 13));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 3, X(v), Y + 3, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 16, String(v).replace("-", "−"), { size: 10 })); }
    list.forEach(([p, q, ad, sa, ga], i) => { const y = 22 + i * 34; s.add(f.line(X(p), y, X(q), y, "plot"), f.circle(X(p), y, 4, sa ? "liq" : "dot"), f.circle(X(q), y, 4, ga ? "liq" : "dot"), f.line(X(p), y + 4, X(p), Y, "dash"), f.line(X(q), y + 4, X(q), Y, "dash"), f.text(X(p) - 8, y + 4, ad, { size: 12, cls: "b", a: "end" })); });
    if (o && o.not) s.add(f.text(155, H + 12, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-aralik-fark-tumleme": [
      (v, f) => araliklar(f, v.a1 - 2, v.b2 + 2, [[v.a1, v.a2, "A", false, true], [v.b1, v.b2, "B", true, false]], { not: L(f, "yaş aralıkları", "age ranges", "Altersbereiche") }),
      (v, f) => araliklar(f, v.e1 - 1, v.e2 + 1, [[v.e1, v.e2, "E", false, false], [v.a1, v.a2, "A", false, true], [v.b1, v.b2, "B", true, false]]),
      (v, f) => araliklar(f, v.a1 - 2, v.b2 + 2, [[v.a1, v.a2, "A", false, true], [v.b1, v.b2, "B", true, false]]),
      (v, f) => araliklar(f, v.a1 - 1, v.b2 + 1, [[v.a1, v.a2, "G", false, true], [v.b1, v.b2, "I", true, false]], { not: L(f, "G: gölgeli, I: aydınlatılan (km)", "G: shaded, I: lit (km)", "G: beschattet, I: beleuchtet (km)") }),
      (v, f) => araliklar(f, v.a1 - 2, v.b2 + 2, [[v.a1, v.a2, "A", false, true], [v.b1, v.b2, "B", true, false]], { not: "A′ ∩ B" }),
    ],
    "mat-9-kesisim-en-az-en-cok": [
      (v, f) => { const s = f.svg(310, 170); s.add(f.rect(20, 15, 270, 140, "thin"), f.circle(125, 85, 55, "liq"), f.circle(185, 85, 55, "liq2"), f.circle(125, 85, 55, "thin"), f.circle(185, 85, 55, "thin"), f.text(95, 88, "A: " + v.a, { size: 12, halo: true }), f.text(215, 88, "B: " + v.b, { size: 12, halo: true }), f.text(155, 88, "?", { size: 13, cls: "b" }), f.text(270, 32, "E: " + v.N, { size: 12, a: "end" })); return s; },
      (v, f) => { const s = f.svg(310, 170); s.add(f.rect(20, 15, 270, 140, "thin"), f.circle(125, 85, 55, "liq"), f.circle(185, 85, 55, "liq2"), f.circle(125, 85, 55, "thin"), f.circle(185, 85, 55, "thin"), f.text(95, 88, "M: " + v.a, { size: 12, halo: true }), f.text(215, 88, "R: " + v.b, { size: 12, halo: true }), f.text(270, 32, "E: " + v.N, { size: 12, a: "end" })); return s; },
      (v, f) => { const s = f.svg(310, 170); s.add(f.rect(20, 15, 270, 140, "thin"), f.circle(110, 85, 50, "liq"), f.circle(170, 85, 50, "liq2"), f.circle(110, 85, 50, "thin"), f.circle(170, 85, 50, "thin"), f.text(85, 88, "K: " + v.a, { size: 12, halo: true }), f.text(195, 88, "T: " + v.b, { size: 12, halo: true }), f.text(262, 120, "?", { size: 13, cls: "b" }), f.text(270, 32, "E: " + v.N, { size: 12, a: "end" })); return s; },
      (v, f) => kutu(f, ["s(A) = " + v.a + ",  s(B) = " + v.b, "s(A ∪ B) = " + v.u], {}),
      (v, f) => { const s = f.svg(310, 170); s.add(f.rect(20, 15, 270, 140, "thin"), f.circle(125, 85, 55, "liq"), f.circle(185, 85, 55, "liq2"), f.circle(125, 85, 55, "thin"), f.circle(185, 85, 55, "thin"), f.text(95, 88, "F: " + v.a, { size: 12, halo: true }), f.text(215, 88, "V: " + v.b, { size: 12, halo: true }), f.text(270, 32, "E: " + v.N, { size: 12, a: "end" })); return s; },
    ],
    "mat-9-uc-aralik": [
      (v, f) => araliklar(f, v.a - 1, v.f + 1, [[v.a, v.d, "K", false, false], [v.b, v.e, "F", false, false], [v.c, v.f, "S", false, false]], { not: L(f, "K: kütüphane, F: kafe, S: spor salonu (saat)", "K: library, F: café, S: gym (hours)", "K: Bibliothek, F: Café, S: Sporthalle (Uhr)") }),
      (v, f) => araliklar(f, v.a - 1, v.f + 1, [[v.a, v.d, "A", false, false], [v.b, v.e, "B", false, false], [v.c, v.f, "C", false, false]]),
      (v, f) => araliklar(f, v.a - 1, v.f + 1, [[v.a, v.d, "A", false, false], [v.b, v.e, "B", false, false], [v.c, v.f, "C", false, false]], { not: "(A ∩ B) \\ C" }),
      (v, f) => araliklar(f, v.a - 1, v.f + 1, [[v.a, v.d, "A", false, false], [v.b, v.e, "B", false, false], [v.c, v.f, "C", false, false]], { not: L(f, "üç bitkinin yetiştiği sıcaklıklar (°C)", "growing temperatures of three plants (°C)", "Wachstumstemperaturen dreier Pflanzen (°C)") }),
      (v, f) => araliklar(f, v.a - 1, v.f + 1, [[v.a, v.d, "A", false, false], [v.b, v.e, "B", false, false], [v.c, v.f, "C", false, false]], { not: L(f, "üç kursun yaş aralıkları", "age ranges of three courses", "Altersbereiche dreier Kurse") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  const AV = (lo, hi) => ({ a1: { min: lo, max: hi }, g1: { min: 2, max: 6 }, g2: { min: 2, max: 5 }, g3: { min: 2, max: 6 }, b1: "a1 + g1", a2: "b1 + g2", b2: "a2 + g3" });
  const UV = (lo, hi) => ({ a: { min: lo, max: hi }, h1: { min: 1, max: 3 }, h2: { min: 1, max: 3 }, h3: { min: 1, max: 3 }, h4: { min: 1, max: 3 }, h5: { min: 1, max: 3 }, b: "a + h1", c: "b + h2", d: "c + h3", e: "d + h4", f: "e + h5" });

  // ---------- 1) Aralıklarla fark ve tümleme ----------
  add({
    id: "mat-9-aralik-fark-tumleme", topic: "mat-kumeler", level: 3,
    ...K({ ...AV(6, 10), x: "b1 - a1 + 1", d1: "b1 - a1", d2: "a2 - a1", d3: "a2 - b1 - 1", d4: "b1 - a1 + 2" }, ["d3 > 0", "d2 != d4"],
      T("Bir gençlik merkezinde A kursuna yaşı [{a1}, {a2}) aralığında, B kursuna yaşı ({b1}, {b2}] aralığında olanlar katılabiliyor (şekil). Yaşı tam sayı olan kişilerden kaç farklı yaştakiler A kursuna katılabilir ama B kursuna katılamaz?",
        "At a youth centre, people aged in [{a1}, {a2}) may join course A and people aged in ({b1}, {b2}] may join course B (figure). Counting whole-number ages, how many different ages allow joining course A but not course B?",
        "In einem Jugendzentrum dürfen Personen mit Alter in [{a1}, {a2}) Kurs A und mit Alter in ({b1}, {b2}] Kurs B besuchen (Abbildung). Wie viele verschiedene ganzzahlige Alter erlauben Kurs A, aber nicht Kurs B?"),
      S(["İstenen A \\ B kümesidir.", "B, {b1} değerini içermediğinden A \\ B = [{a1}, {b1}].", "{a1}, …, {b1}: {x} yaş."],
        ["The set wanted is A \\ B.", "B does not contain {b1}, so A \\ B = [{a1}, {b1}].", "{a1}, …, {b1}: {x} ages."],
        ["Gesucht ist A \\ B.", "B enthält {b1} nicht, also A \\ B = [{a1}, {b1}].", "{a1}, …, {b1}: {x} Alter."])),
    // Kurgular: yaş aralıklarında fark, evrensel kümede birleşimin tümleyeni, simetrik fark, parkurda farkın uzunluğu, tümleyenle kesişim
    scenarios: [
      {},
      K({ ...AV(-6, 2), k1: { min: 2, max: 4 }, k2: { min: 2, max: 4 }, e1: "a1 - k1", e2: "b2 + k2", x: "k1 + k2", d1: "k1 + k2 + 2", d2: "b2 - a1 + 1", d3: "e2 - e1 + 1", d4: "k1 + k2 - 1" }, [],
        T("E = [{e1}, {e2}], A = [{a1}, {a2}) ve B = ({b1}, {b2}] olmak üzere (şekil), E \\ (A ∪ B) kümesinde kaç tam sayı vardır?",
          "With E = [{e1}, {e2}], A = [{a1}, {a2}) and B = ({b1}, {b2}] (figure), how many integers are in E \\ (A ∪ B)?",
          "Mit E = [{e1}, {e2}], A = [{a1}, {a2}) und B = ({b1}, {b2}] (Abbildung): Wie viele ganze Zahlen liegen in E \\ (A ∪ B)?"),
        S(["A ile B örtüşür ve aralarında boşluk yoktur: A ∪ B = [{a1}, {b2}].", "E \\ (A ∪ B) = [{e1}, {a1}) ∪ ({b2}, {e2}].", "{k1} + {k2} = {x} tam sayı."],
          ["A and B overlap with no gap: A ∪ B = [{a1}, {b2}].", "E \\ (A ∪ B) = [{e1}, {a1}) ∪ ({b2}, {e2}].", "{k1} + {k2} = {x} integers."],
          ["A und B überlappen ohne Lücke: A ∪ B = [{a1}, {b2}].", "E \\ (A ∪ B) = [{e1}, {a1}) ∪ ({b2}, {e2}].", "{k1} + {k2} = {x} ganze Zahlen."])),
      K({ ...AV(-6, 3), x: "(b1 - a1 + 1) + (b2 - a2 + 1)", d1: "x - 2", d2: "b2 - a1 + 1", d3: "a2 - b1 - 1", d4: "x + 1" }, ["d3 > 0"],
        T("A = [{a1}, {a2}) ve B = ({b1}, {b2}] aralıkları şekilde gösterilmiştir. (A ∪ B) \\ (A ∩ B) kümesinde, yani yalnız birinde bulunan sayılar arasında kaç tam sayı vardır?",
          "The intervals A = [{a1}, {a2}) and B = ({b1}, {b2}] are shown in the figure. How many integers lie in (A ∪ B) \\ (A ∩ B), that is, in exactly one of them?",
          "Die Intervalle A = [{a1}, {a2}) und B = ({b1}, {b2}] sind in der Abbildung dargestellt. Wie viele ganze Zahlen liegen in (A ∪ B) \\ (A ∩ B), also in genau einem von beiden?"),
        S(["A ∩ B = ({b1}, {a2}); A ∪ B = [{a1}, {b2}].", "Yalnız A: [{a1}, {b1}] ({=b1-a1+1} tam sayı); yalnız B: [{a2}, {b2}] ({=b2-a2+1} tam sayı).", "{=b1-a1+1} + {=b2-a2+1} = {x}."],
          ["A ∩ B = ({b1}, {a2}); A ∪ B = [{a1}, {b2}].", "Only A: [{a1}, {b1}] ({=b1-a1+1} integers); only B: [{a2}, {b2}] ({=b2-a2+1} integers).", "{=b1-a1+1} + {=b2-a2+1} = {x}."],
          ["A ∩ B = ({b1}, {a2}); A ∪ B = [{a1}, {b2}].", "Nur A: [{a1}, {b1}] ({=b1-a1+1} ganze Zahlen); nur B: [{a2}, {b2}] ({=b2-a2+1}).", "{=b1-a1+1} + {=b2-a2+1} = {x}."])),
      K({ ...AV(0, 4), x: "b1 - a1", d1: "b1 - a1 + 1", d2: "a2 - a1", d3: "b2 - b1", d4: "a2 - b1" }, ["d4 != x", "d4 != d1", "d3 != d2"],
        T("Bir koşu parkurunun [{a1}, {a2}) km arası ağaçlarla gölgelenmiş, ({b1}, {b2}] km arası ise gece aydınlatılıyor (şekil). Parkurun gölgeli olup aydınlatılmayan bölümü kaç km uzunluğundadır?",
          "On a running track the stretch [{a1}, {a2}) km is shaded by trees and the stretch ({b1}, {b2}] km is lit at night (figure). How many km long is the part that is shaded but not lit?",
          "Auf einer Laufstrecke ist der Abschnitt [{a1}, {a2}) km von Bäumen beschattet, der Abschnitt ({b1}, {b2}] km nachts beleuchtet (Abbildung). Wie viele km lang ist der Teil, der beschattet, aber nicht beleuchtet ist?"),
        S(["İstenen gölge \\ ışık farkıdır.", "Işık bölgesi {b1} km'den sonra başladığından fark [{a1}, {b1}] olur.", "Uzunluk {b1} − {a1} = {x} km."],
          ["The part wanted is shade \\ lights.", "The lit stretch starts after {b1} km, so the difference is [{a1}, {b1}].", "Length {b1} − {a1} = {x} km."],
          ["Gesucht ist Schatten \\ Licht.", "Die Beleuchtung beginnt nach {b1} km, also ist die Differenz [{a1}, {b1}].", "Länge {b1} − {a1} = {x} km."]), { unit: "km" }),
      K({ ...AV(-6, 3), x: "b2 - a2 + 1", d1: "b2 - b1", d2: "b2 - a2", d3: "b2 - a1 + 1", d4: "a2 - b1 - 1" }, ["d4 > 0", "d2 != d4"],
        T("Gerçek sayılarda A = [{a1}, {a2}) ve B = ({b1}, {b2}] aralıkları veriliyor (şekil). A kümesinin tümleyeni A′ olmak üzere A′ ∩ B kümesinde kaç tam sayı vardır?",
          "In the real numbers the intervals A = [{a1}, {a2}) and B = ({b1}, {b2}] are given (figure). With A′ the complement of A, how many integers are in A′ ∩ B?",
          "In den reellen Zahlen sind A = [{a1}, {a2}) und B = ({b1}, {b2}] gegeben (Abbildung). Wie viele ganze Zahlen liegen in A′ ∩ B, wobei A′ das Komplement von A ist?"),
        S(["A′ ∩ B, B'de olup A'da olmayan sayılardır: B \\ A.", "A, {a2} değerini içermediğinden B \\ A = [{a2}, {b2}].", "{a2}, …, {b2}: {x} tam sayı."],
          ["A′ ∩ B are the numbers in B but not in A: B \\ A.", "A does not contain {a2}, so B \\ A = [{a2}, {b2}].", "{a2}, …, {b2}: {x} integers."],
          ["A′ ∩ B sind die Zahlen in B, aber nicht in A: B \\ A.", "A enthält {a2} nicht, also B \\ A = [{a2}, {b2}].", "{a2}, …, {b2}: {x} ganze Zahlen."])),
    ],
  });

  // ---------- 2) Kesişimin en az ve en çok değeri ----------
  add({
    id: "mat-9-kesisim-en-az-en-cok", topic: "mat-kumeler", level: 3,
    ...K({ i: { min: 4, max: 10 }, N: "5 * i", a: { min: 10, max: 45 }, b: { min: 10, max: 45 }, x: "a + b - N", d1: "min(a, b)", d2: "N - a", d3: "x + 1", d4: "N - b" }, ["a < N", "b < N", "a + b > N + 1", "a != b"],
      T("{N} kişilik bir sınıfta {a} öğrenci A kitabını, {b} öğrenci B kitabını okumuştur (şekil). Her iki kitabı da okuyan en az kaç öğrenci vardır?",
        "In a class of {N}, {a} students have read book A and {b} have read book B (figure). At least how many students have read both books?",
        "In einer Klasse mit {N} Personen haben {a} Buch A und {b} Buch B gelesen (Abbildung). Wie viele haben mindestens beide Bücher gelesen?"),
      S(["s(A ∪ B) = {a} + {b} − s(A ∩ B) ve s(A ∪ B) ≤ {N}.", "{=a+b} − s(A ∩ B) ≤ {N} ⇒ s(A ∩ B) ≥ {=a+b-N}.", "En az {x} öğrenci."],
        ["n(A ∪ B) = {a} + {b} − n(A ∩ B) and n(A ∪ B) ≤ {N}.", "{=a+b} − n(A ∩ B) ≤ {N} ⇒ n(A ∩ B) ≥ {=a+b-N}.", "At least {x} students."],
        ["n(A ∪ B) = {a} + {b} − n(A ∩ B) und n(A ∪ B) ≤ {N}.", "{=a+b} − n(A ∩ B) ≤ {N} ⇒ n(A ∩ B) ≥ {=a+b-N}.", "Mindestens {x} Personen."])),
    // Kurgular: sınıfta iki kitabı da okuyanların en az sayısı, iki kulübe birden üye olanların en çok sayısı, hiçbir etkinliğe katılmayanların en az sayısı, birleşim verilince yalnız birinde bulunanlar, kesişimin alabileceği değerlerin aralığı
    scenarios: [
      {},
      K({ i: { min: 6, max: 12 }, N: "5 * i", b: { min: 8, max: 30 }, e: { min: 2, max: 15 }, a: "b + e", x: "b", d1: "a + b - N", d2: "e", d3: "N - a", d4: "b - 1" }, ["a < N", "a + b > N", "d1 != d2", "d3 != d2", "d1 != d3"],
        T("{N} öğrencili bir okulda müzik kulübüne (M) {a}, resim kulübüne (R) {b} öğrenci üyedir (şekil). İki kulübe birden üye olan en çok kaç öğrenci olabilir?",
          "At a school of {N} students, {a} belong to the music club (M) and {b} to the art club (R) (figure). At most how many students can belong to both clubs?",
          "An einer Schule mit {N} Personen sind {a} im Musikclub (M) und {b} im Kunstclub (R) (Abbildung). Wie viele können höchstens in beiden Clubs sein?"),
        S(["İki kulübe birden üye olanlar her iki kulüpte de sayılır, bu yüzden küçük kulübün üye sayısını aşamaz.", "s(M ∩ R) ≤ {b}; R kulübünün bütün üyeleri M'de de olabilir.", "En çok {x} öğrenci."],
          ["Students in both clubs are counted in each club, so they cannot exceed the smaller club.", "n(M ∩ R) ≤ {b}; all members of R can also be in M.", "At most {x} students."],
          ["Wer in beiden Clubs ist, zählt in jedem Club, also höchstens so viele wie im kleineren Club.", "n(M ∩ R) ≤ {b}; alle aus R können auch in M sein.", "Höchstens {x} Personen."])),
      K({ i: { min: 8, max: 14 }, N: "5 * i", a: { min: 8, max: 25 }, b: { min: 8, max: 25 }, x: "N - a - b", d1: "N - a", d2: "N - b", d3: "a + b", d4: "x + 1" }, ["a + b < N - 1", "a != b"],
        T("{N} kişilik bir gruptan {a} kişi koşuya (K), {b} kişi tenise (T) katılıyor (şekil). İki etkinliğe de katılmayan en az kaç kişi vardır?",
          "In a group of {N} people, {a} take part in running (K) and {b} in tennis (T) (figure). At least how many people take part in neither activity?",
          "In einer Gruppe von {N} Personen machen {a} beim Laufen (K) und {b} beim Tennis (T) mit (Abbildung). Wie viele machen mindestens bei keinem von beiden mit?"),
        S(["Katılmayanlar {N} − s(K ∪ T) kişidir; bu sayı s(K ∪ T) en büyükken en küçük olur.", "s(K ∪ T) en çok {a} + {b} = {=a+b} olabilir (kimse ikisine birden katılmazsa).", "En az {N} − {=a+b} = {x} kişi."],
          ["Non-participants are {N} − n(K ∪ T); this is least when n(K ∪ T) is greatest.", "n(K ∪ T) is at most {a} + {b} = {=a+b} (if nobody does both).", "At least {N} − {=a+b} = {x} people."],
          ["Nichtteilnehmende sind {N} − n(K ∪ T); das ist am kleinsten, wenn n(K ∪ T) am größten ist.", "n(K ∪ T) ist höchstens {a} + {b} = {=a+b} (wenn niemand beides macht).", "Mindestens {N} − {=a+b} = {x} Personen."])),
      K({ a: { min: 10, max: 30 }, b: { min: 10, max: 30 }, k: { min: 2, max: 9 }, u: "a + b - k", x: "2 * u - a - b", d1: "k", d2: "u - a", d3: "u - b", d4: "u" }, ["k < a", "k < b", "a != b", "d1 != d2", "d1 != d3"],
        T("A ve B kümelerinin eleman sayıları ile birleşimlerinin eleman sayısı şekilde verilmiştir. Bu kümelerden yalnız birine ait olan kaç eleman vardır?",
          "The figure gives the numbers of elements of sets A and B and of their union. How many elements belong to exactly one of the sets?",
          "Die Abbildung nennt die Elementanzahlen der Mengen A und B und ihrer Vereinigung. Wie viele Elemente gehören zu genau einer der Mengen?"),
        S(["s(A ∩ B) = s(A) + s(B) − s(A ∪ B) = {a} + {b} − {u} = {k}.", "Yalnız birine ait olanlar birleşimden kesişimin çıkarılmasıyla bulunur.", "{u} − {k} = {x}."],
          ["n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = {a} + {b} − {u} = {k}.", "Elements in exactly one set are the union minus the intersection.", "{u} − {k} = {x}."],
          ["n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = {a} + {b} − {u} = {k}.", "Elemente in genau einer Menge: Vereinigung minus Schnitt.", "{u} − {k} = {x}."])),
      K({ i: { min: 6, max: 12 }, N: "5 * i", a: { min: 10, max: 50 }, b: { min: 10, max: 50 }, mn: "a + b - N", mx: "min(a, b)", x: "mx - mn", d1: "mn", d2: "mx", d3: "N - min(a, b)", d4: "x + 1" }, ["a < N", "b < N", "mn > 0", "a != b"],
        T("{N} kişiye futbol (F) ve voleybol (V) izleyip izlemedikleri sorulmuş; {a} kişi futbol, {b} kişi voleybol izlediğini söylemiştir (şekil). İkisini de izleyenlerin sayısı için olası en büyük değer ile en küçük değer arasındaki fark kaçtır?",
          "{N} people were asked whether they watch football (F) and volleyball (V); {a} said football and {b} said volleyball (figure). What is the difference between the greatest and the least possible number who watch both?",
          "{N} Personen wurden gefragt, ob sie Fußball (F) und Volleyball (V) schauen; {a} nannten Fußball, {b} Volleyball (Abbildung). Wie groß ist der Unterschied zwischen größter und kleinster möglicher Anzahl, die beides schauen?"),
        S(["En çok: küçük kümenin tamamı ötekinin içinde olabilir, {mx}.", "En az: s(F ∪ V) ≤ {N} olduğundan {a} + {b} − {N} = {mn}.", "Fark {mx} − {mn} = {x}."],
          ["Greatest: the whole smaller set can lie inside the other, {mx}.", "Least: since n(F ∪ V) ≤ {N}, it is {a} + {b} − {N} = {mn}.", "Difference {mx} − {mn} = {x}."],
          ["Größte: die ganze kleinere Menge kann in der anderen liegen, {mx}.", "Kleinste: da n(F ∪ V) ≤ {N}, ist es {a} + {b} − {N} = {mn}.", "Unterschied {mx} − {mn} = {x}."])),
    ],
  });

  // ---------- 3) Üç aralıkla işlemler ----------
  add({
    id: "mat-9-uc-aralik", topic: "mat-kumeler", level: 3,
    ...K({ ...UV(7, 9), x: "d - c", d1: "f - a", d2: "e - b", d3: "d - b", d4: "e - c" }, ["d2 != d3", "d2 != d4", "d3 != d4", "d1 != d2"],
      T("Bir alışveriş merkezinde kütüphane saat {a}.00–{d}.00, kafe {b}.00–{e}.00, spor salonu {c}.00–{f}.00 arasında açıktır (şekil). Bir günde üç yerin birlikte açık olduğu süre kaç saattir?",
        "In a shopping centre the library is open from {a}:00 to {d}:00, the café from {b}:00 to {e}:00 and the gym from {c}:00 to {f}:00 (figure). For how many hours a day are all three open at the same time?",
        "In einem Einkaufszentrum hat die Bibliothek von {a}:00 bis {d}:00, das Café von {b}:00 bis {e}:00 und die Sporthalle von {c}:00 bis {f}:00 geöffnet (Abbildung). Wie viele Stunden am Tag sind alle drei gleichzeitig geöffnet?"),
      S(["Üçünün birlikte açık olduğu zaman A ∩ B ∩ C aralığıdır.", "Kesişimin başı en geç açılış ({c}.00), sonu en erken kapanıştır ({d}.00).", "{d} − {c} = {x} saat."],
        ["The time all three are open is the interval A ∩ B ∩ C.", "It starts at the latest opening ({c}:00) and ends at the earliest closing ({d}:00).", "{d} − {c} = {x} hours."],
        ["Die Zeit, in der alle drei offen sind, ist A ∩ B ∩ C.", "Sie beginnt mit der spätesten Öffnung ({c}:00) und endet mit der frühesten Schließung ({d}:00).", "{d} − {c} = {x} Stunden."]), { unit: "h" }),
    // Kurgular: üç yerin birlikte açık olduğu süre, birleşimdeki tam sayılar, iki aralığın kesişiminden üçüncüyü çıkarma, yalnız birinci aralıkta kalan sıcaklıklar, iki aralığın birleşiminden ortadakini çıkarma
    scenarios: [
      {},
      K({ ...UV(-8, 0), x: "f - a + 1", d1: "f - a", d2: "d - a + 1", d3: "f - c + 1", d4: "f - a + 2" }, ["d2 != d3"],
        T("A = [{a}, {d}], B = [{b}, {e}] ve C = [{c}, {f}] aralıkları şekilde gösterilmiştir. A ∪ B ∪ C kümesinde kaç tam sayı vardır?",
          "The intervals A = [{a}, {d}], B = [{b}, {e}] and C = [{c}, {f}] are shown in the figure. How many integers are in A ∪ B ∪ C?",
          "Die Intervalle A = [{a}, {d}], B = [{b}, {e}] und C = [{c}, {f}] sind in der Abbildung dargestellt. Wie viele ganze Zahlen liegen in A ∪ B ∪ C?"),
        S(["Aralıklar art arda örtüşür; aralarında boşluk yoktur.", "A ∪ B ∪ C = [{a}, {f}].", "{f} − ({a}) + 1 = {x} tam sayı."],
          ["The intervals overlap one after another with no gap.", "A ∪ B ∪ C = [{a}, {f}].", "{f} − ({a}) + 1 = {x} integers."],
          ["Die Intervalle überlappen nacheinander ohne Lücke.", "A ∪ B ∪ C = [{a}, {f}].", "{f} − ({a}) + 1 = {x} ganze Zahlen."])),
      K({ ...UV(-8, 0), x: "c - b", d1: "c - b + 1", d2: "d - b + 1", d3: "d - c", d4: "e - c" }, ["d3 != x", "d4 != x", "d3 != d4", "d2 != d4", "d1 != d3", "d1 != d4"],
        T("Şekildeki A, B ve C kapalı aralıkları için A ve B'nin ikisinde de bulunup C'de bulunmayan kaç tam sayı vardır?",
          "For the closed intervals A, B and C in the figure, how many integers lie in both A and B but not in C?",
          "Für die abgeschlossenen Intervalle A, B und C der Abbildung: Wie viele ganze Zahlen liegen in A und in B, aber nicht in C?"),
        S(["A ∩ B = [{b}, {d}].", "C, {c} değerinden başladığından (A ∩ B) \\ C = [{b}, {c}).", "{b}, …, {=c-1}: {x} tam sayı."],
          ["A ∩ B = [{b}, {d}].", "C starts at {c}, so (A ∩ B) \\ C = [{b}, {c}).", "{b}, …, {=c-1}: {x} integers."],
          ["A ∩ B = [{b}, {d}].", "C beginnt bei {c}, also (A ∩ B) \\ C = [{b}, {c}).", "{b}, …, {=c-1}: {x} ganze Zahlen."])),
      K({ ...UV(-4, 6), x: "b - a", d1: "b - a + 1", d2: "d - a + 1", d3: "c - a", d4: "f - e" }, ["d4 != x", "d4 != d1", "d4 != d3", "d3 != d1"],
        T("Üç bitkinin sağlıklı yetiştiği sıcaklıklar (°C) A = [{a}, {d}], B = [{b}, {e}] ve C = [{c}, {f}] aralıklarıdır (şekil). Yalnız A bitkisinin yetişebildiği kaç tam sayı sıcaklık vardır?",
          "Three plants grow well at temperatures (°C) in A = [{a}, {d}], B = [{b}, {e}] and C = [{c}, {f}] (figure). At how many whole-number temperatures can only plant A grow?",
          "Drei Pflanzen wachsen gut bei Temperaturen (°C) in A = [{a}, {d}], B = [{b}, {e}] und C = [{c}, {f}] (Abbildung). Bei wie vielen ganzzahligen Temperaturen kann nur Pflanze A wachsen?"),
        S(["Yalnız A: A \\ (B ∪ C).", "B ∪ C = [{b}, {f}]; bu yüzden A \\ (B ∪ C) = [{a}, {b}).", "{a}, …, {=b-1}: {x} sıcaklık."],
          ["Only A: A \\ (B ∪ C).", "B ∪ C = [{b}, {f}], so A \\ (B ∪ C) = [{a}, {b}).", "{a}, …, {=b-1}: {x} temperatures."],
          ["Nur A: A \\ (B ∪ C).", "B ∪ C = [{b}, {f}], also A \\ (B ∪ C) = [{a}, {b}).", "{a}, …, {=b-1}: {x} Temperaturen."])),
      K({ ...UV(6, 12), x: "(b - a) + (f - e)", d1: "f - a + 1", d2: "b - a", d3: "f - e", d4: "x + 2" }, ["d2 != d3", "d1 != d4"],
        T("Bir kültür merkezinde üç kursun yaş aralıkları A = [{a}, {d}], B = [{b}, {e}] ve C = [{c}, {f}] olarak belirlenmiştir (şekil). Yaşı tam sayı olan kişilerden kaç farklı yaştakiler A ya da C kursuna katılabilir ama B kursuna katılamaz?",
          "At a cultural centre the age ranges of three courses are A = [{a}, {d}], B = [{b}, {e}] and C = [{c}, {f}] (figure). Counting whole-number ages, how many different ages allow joining course A or C but not course B?",
          "In einem Kulturzentrum gelten für drei Kurse die Altersbereiche A = [{a}, {d}], B = [{b}, {e}] und C = [{c}, {f}] (Abbildung). Wie viele verschiedene ganzzahlige Alter erlauben Kurs A oder C, aber nicht Kurs B?"),
        S(["İstenen (A ∪ C) \\ B; A ∪ C = [{a}, {f}].", "B = [{b}, {e}] çıkarılınca [{a}, {b}) ∪ ({e}, {f}] kalır.", "{=b-a} + {=f-e} = {x} yaş."],
          ["The set wanted is (A ∪ C) \\ B; A ∪ C = [{a}, {f}].", "Removing B = [{b}, {e}] leaves [{a}, {b}) ∪ ({e}, {f}].", "{=b-a} + {=f-e} = {x} ages."],
          ["Gesucht ist (A ∪ C) \\ B; A ∪ C = [{a}, {f}].", "Ohne B = [{b}, {e}] bleibt [{a}, {b}) ∪ ({e}, {f}].", "{=b-a} + {=f-e} = {x} Alter."])),
    ],
  });
})();
