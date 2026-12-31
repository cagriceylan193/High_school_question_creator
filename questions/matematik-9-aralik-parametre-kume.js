// MATEMATİK · 9. sınıf (Maarif MAT.9.1 gerçek sayı aralıkları, küme gösterimi, birleşim, kesişim, fark, tümleme;
// MAT.9.2 doğrusal eşitsizlik): aralıklarda işlem sonucu tam sayıları sayma, kesişimi verilen aralıklarda parametre,
// eşitsizlikle tanımlanan kümenin elemanları (şekilli). Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-aralik-parametre-kume.js tam sayıları tek tek dener, uzunluğu
// ince adımlarla tarar, parametreyi tam sayı değerleri deneyerek bulur.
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

  // aralik(f, lo, hi, [[ad, a, b, kapaliA, kapaliB], …]) – sayı doğrusunda üst üste aralıklar
  const aralik = (f, lo, hi, A, o) => {
    const s = f.svg(310, 84 + 34 * A.length), X = (v) => 25 + (260 * (v - lo)) / (hi - lo), Y0 = 40 + 34 * A.length;
    s.add(f.arrow(12, Y0, 300, Y0));
    for (let v = Math.ceil(lo); v <= hi; v++) if ((v - Math.ceil(lo)) % Math.max(1, Math.round((hi - lo) / 12)) === 0) s.add(f.line(X(v), Y0 - 4, X(v), Y0 + 4, "thin"), f.text(X(v), Y0 + 17, String(v), { size: 10 }));
    A.forEach(([ad, a, b, ka, kb], i) => {
      const y = 26 + 34 * i, xa = a === null ? 14 : X(a), xb = b === null ? 298 : X(b);
      s.add(f.line(xa, y, xb, y, "plot"), f.text(8, y + 4, ad, { size: 12, cls: "b", a: "start" }));
      if (a !== null) s.add(f.circle(xa, y, 4, ka ? "dot" : "ln"), f.line(xa, y + 6, xa, Y0, "dash"));
      if (b !== null) s.add(f.circle(xb, y, 4, kb ? "dot" : "ln"), f.line(xb, y + 6, xb, Y0, "dash"));
    });
    if (o && o.not) s.add(f.text(155, Y0 + 40, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-9-aralik-tamsayi": [
      (v, f) => aralik(f, Math.min(v.a, v.c) - 1, Math.max(v.b, v.d) + 1, [["A", v.a, v.b, true, false], ["B", v.c, v.d, false, true]], { not: "A ∩ B" }),
      (v, f) => aralik(f, v.a - 1, v.d + 1, [["A", v.a, v.b, true, true], ["B", v.c, v.d, false, true]], { not: "A ∪ B" }),
      (v, f) => aralik(f, v.a - 1, Math.max(v.b, v.d) + 1, [["A", v.a, v.b, true, true], ["B", v.c, v.d, true, false]], { not: "A \\ B" }),
      (v, f) => aralik(f, -v.m - 1, v.m + 1, [["E", -v.m, v.m, true, true], ["A", v.p, v.q, false, false]], { not: L(f, "A'nın E'ye göre tümleyeni", "complement of A in E", "Komplement von A in E") }),
      (v, f) => aralik(f, Math.min(v.a, v.c) - 1, Math.max(v.b, v.d) + 1, [["A", v.a, v.b, true, false], ["B", v.c, v.d, false, false]], { not: L(f, "A ∩ B aralığının uzunluğu", "length of A ∩ B", "Länge von A ∩ B") }),
    ],
    "mat-9-aralik-parametre": [
      (v, f) => kutu(f, ["A = [" + v.m + "k − " + v.r + ", " + v.U + ")", "B = (" + v.Lw + ", k + " + v.s + "]", "A ∩ B = [" + v.P + ", " + v.U + ")"], {}),
      (v, f) => kutu(f, ["A: x ≤ " + v.m + "k + " + v.r, "B: x ≥ " + v.Lw, L(f, "A ∩ B uzunluğu ", "length of A ∩ B ", "Länge von A ∩ B ") + v.D], {}),
      (v, f) => kutu(f, ["A = [k, k + " + v.w + "]", "A ⊂ [" + v.Lw + ", " + v.U + "]", L(f, "k tam sayı", "k integer", "k ganzzahlig")], {}),
      (v, f) => kutu(f, ["A = [" + v.a + ", k)", "B = [k − " + v.w + ", " + v.b + "]", "A ∪ B = [" + v.a + ", " + v.b + "]"], {}),
      (v, f) => kutu(f, ["A = [" + v.a + ", " + v.b + "]", "B = (k, k + " + v.w + ")", "A ∩ B = ∅"], {}),
    ],
    "mat-9-kume-esitsizlik": [
      (v, f) => kutu(f, ["A: x ∈ ℤ", v.lo + " ≤ " + v.m + "x + " + v.c + " < " + v.hi], {}),
      (v, f) => kutu(f, ["B: x ∈ ℕ", v.m + "x − " + v.c + " ≤ " + v.hi], {}),
      (v, f) => kutu(f, ["C: x ∈ ℤ", v.lo + " < x ≤ " + v.hi, L(f, "elemanlar toplamı ?", "sum of elements ?", "Summe der Elemente ?")], {}),
      (v, f) => kutu(f, ["D: " + v.m + "n + " + v.c, "n ∈ ℤ,  " + v.lo + " ≤ n ≤ " + v.hi], {}),
      (v, f) => kutu(f, ["E: x ∈ ℤ,  " + v.lo + " ≤ x < " + v.hi, "F: " + L(f, "çift tam sayılar", "even integers", "gerade ganze Zahlen"), "E \\ F ?"], {}),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Aralık işlemlerinde tam sayılar ----------
  const AR = { a: { min: 0, max: 10 }, u: { min: 1, max: 5 }, w: { min: 3, max: 9 }, z: { min: 1, max: 5 }, c: "a + u", b: "c + w", d: "b + z" };
  add({
    id: "mat-9-aralik-tamsayi", topic: "mat-kumeler", level: 1,
    ...K({ ...AR, x: "b - c - 1", d1: "b - c + 1", d2: "b - c", d3: "d - a", d4: "d - c" }, [],
      T("Bir ilaç A = [{a}, {b}) °C, başka bir ilaç B = ({c}, {d}] °C sıcaklık aralığında saklanmalıdır (şekil). İkisi aynı dolapta saklanacaksa dolabın sıcaklığı kaç farklı tam sayı değerine ayarlanabilir?",
        "One medicine must be stored at A = [{a}, {b}) °C and another at B = ({c}, {d}] °C (figure). If both go in the same cabinet, to how many different whole-number temperatures can it be set?",
        "Ein Medikament muss bei A = [{a}, {b}) °C, ein anderes bei B = ({c}, {d}] °C gelagert werden (Abbildung). Auf wie viele ganzzahlige Temperaturen kann ein gemeinsamer Schrank eingestellt werden?"),
      S(["Kesişim iki aralığın ortak kısmıdır: A ∩ B = ({c}, {b}).", "Uçlar açıktır; {c} ve {b} dahil değildir.", "{=c+1}, …, {=b-1}: {x} tam sayı."],
        ["The intersection is the common part: A ∩ B = ({c}, {b}).", "Both ends are open; {c} and {b} are excluded.", "{=c+1}, …, {=b-1}: {x} integers."],
        ["Der Schnitt ist der gemeinsame Teil: A ∩ B = ({c}, {b}).", "Beide Enden sind offen; {c} und {b} gehören nicht dazu.", "{=c+1}, …, {=b-1}: {x} ganze Zahlen."])),
    // Kurgular: kesişimdeki tam sayılar, birleşimdeki tam sayılar, farktaki tam sayılar, evrensel aralıkta tümleyendeki tam sayılar, kesişim aralığının uzunluğu
    scenarios: [
      {},
      K({ ...AR, x: "d - a + 1", d1: "d - a", d2: "(b - a + 1) + (d - c)", d3: "x + 1", d4: "b - a + 1" }, [],
        T("Bir yolun A = [{a}, {b}] km ve B = ({c}, {d}] km bölümlerinde onarım yapılıyor (şekil). Yolun başından itibaren her tam kilometrede bir taş var. Kaç kilometre taşı onarım yapılan bölümlerden en az birinin içindedir?",
          "Road works are under way on the parts A = [{a}, {b}] km and B = ({c}, {d}] km of a road (figure). There is a marker at every whole kilometre. How many markers lie in at least one works zone?",
          "Auf den Abschnitten A = [{a}, {b}] km und B = ({c}, {d}] km einer Straße wird gebaut (Abbildung). An jedem vollen Kilometer steht ein Stein. Wie viele Steine liegen in mindestens einer Baustelle?"),
        S(["İki aralık örtüştüğü için birleşim tek parçadır: A ∪ B = [{a}, {d}].", "İki uç da dahildir.", "{a}, …, {d}: {d} − ({a}) + 1 = {x} tam sayı."],
          ["The intervals overlap, so the union is one piece: A ∪ B = [{a}, {d}].", "Both ends are included.", "{a}, …, {d}: {d} − ({a}) + 1 = {x} integers."],
          ["Die Intervalle überlappen, also ist die Vereinigung zusammenhängend: A ∪ B = [{a}, {d}].", "Beide Enden gehören dazu.", "{a}, …, {d}: {d} − ({a}) + 1 = {x} ganze Zahlen."])),
      K({ ...AR, x: "c - a", d1: "c - a + 1", d2: "b - a + 1", d3: "b - c + 1", d4: "x + 3" }, [],
        T("Bir oyun makinesi A = [{a}, {b}] aralığındaki tam sayıları kabul ediyor; ancak bir hata yüzünden B = [{c}, {d}) aralığındaki sayıları reddediyor (şekil). Makine kaç tam sayıyı kabul eder?",
          "A game machine accepts the integers in A = [{a}, {b}], but because of a fault it rejects the numbers in B = [{c}, {d}) (figure). How many integers does it accept?",
          "Ein Spielautomat nimmt die ganzen Zahlen in A = [{a}, {b}] an, lehnt aber wegen eines Fehlers die Zahlen in B = [{c}, {d}) ab (Abbildung). Wie viele ganze Zahlen nimmt er an?"),
        S(["A \\ B, A kümesinde olup B'de olmayan sayılardır: [{a}, {c}).", "{c} sayısı B kümesinde olduğu için çıkarılır.", "{a}, …, {=c-1}: {x} tam sayı."],
          ["A \\ B holds the numbers in A but not in B: [{a}, {c}).", "{c} is in B, so it is removed.", "{a}, …, {=c-1}: {x} integers."],
          ["A \\ B enthält die Zahlen aus A, die nicht in B liegen: [{a}, {c}).", "{c} liegt in B und fällt weg.", "{a}, …, {=c-1}: {x} ganze Zahlen."])),
      K({ m: { min: 5, max: 10 }, p: { min: -8, max: 3 }, g: { min: 2, max: 8 }, q: "p + g", x: "(p + m + 1) + (m - q + 1)", d1: "2 * m + 1", d2: "q - p - 1", d3: "x - 2", d4: "x + 2" }, ["p > -m", "q < m"],
        T("Evrensel küme E = [−{m}, {m}] ve A = ({p}, {q}) olarak veriliyor (şekil). A kümesinin E kümesine göre tümleyeninde kaç tam sayı vardır?",
          "The universal set is E = [−{m}, {m}] and A = ({p}, {q}) (figure). How many integers are in the complement of A with respect to E?",
          "Die Grundmenge ist E = [−{m}, {m}] und A = ({p}, {q}) (Abbildung). Wie viele ganze Zahlen liegen im Komplement von A bezüglich E?"),
        S(["Tümleyen, E kümesinde olup A kümesinde olmayan sayılardır: [−{m}, {p}] ∪ [{q}, {m}].", "A aralığının uçları açık olduğu için {p} ve {q} tümleyendedir.", "{=p+m+1} + {=m-q+1} = {x} tam sayı."],
          ["The complement holds numbers in E but not in A: [−{m}, {p}] ∪ [{q}, {m}].", "A is open, so {p} and {q} belong to the complement.", "{=p+m+1} + {=m-q+1} = {x} integers."],
          ["Das Komplement enthält die Zahlen aus E, die nicht in A liegen: [−{m}, {p}] ∪ [{q}, {m}].", "A ist offen, also gehören {p} und {q} zum Komplement.", "{=p+m+1} + {=m-q+1} = {x} ganze Zahlen."])),
      K({ ...AR, x: "b - c", d1: "d - a", d2: "b - a", d3: "d - c", d4: "x + 1" }, [], 
        T("Bir yarışta 1. bisikletçi yolun A = [{a}, {b}) km, 2. bisikletçi B = ({c}, {d}) km bölümünü sürüyor (şekil). Yolun iki bisikletçinin de sürdüğü kısmı kaç km'dir?",
          "In a race the first cyclist rides the part A = [{a}, {b}) km of the road and the second the part B = ({c}, {d}) km (figure). How many km of road do both ride?",
          "Bei einem Rennen fährt die erste Person den Abschnitt A = [{a}, {b}) km, die zweite B = ({c}, {d}) km (Abbildung). Wie viele km fahren beide?"),
        S(["A ∩ B = ({c}, {b}).", "Bir aralığın uzunluğu sağ uç ile sol ucun farkıdır; uçların açık ya da kapalı olması uzunluğu değiştirmez.", "{b} − {c} = {x} km."],
          ["A ∩ B = ({c}, {b}).", "An interval's length is right end minus left end; open or closed ends do not change it.", "{b} − {c} = {x} km."],
          ["A ∩ B = ({c}, {b}).", "Die Länge ist rechtes minus linkes Ende; offene oder geschlossene Enden ändern sie nicht.", "{b} − {c} = {x} km."]), { unit: "km" }),
    ],
  });

  // ---------- 2) Kesişimi ya da birleşimi verilen aralıkta parametre ----------
  add({
    id: "mat-9-aralik-parametre", topic: "mat-kumeler", level: 3,
    ...K({ k: { min: 2, max: 9 }, j: { min: 1, max: 2 }, m: "pick(j, 2, 3)", r: { min: 1, max: 5 }, P: "m * k - r", uu: { min: 1, max: 4 }, ww: { min: 2, max: 6 }, t: { min: 0, max: 3 }, Lw: "P - uu", U: "P + ww", s: "U - k + t", x: "k", d1: "P", d2: "k + 1", d3: "U - s", d4: "2 * k" }, ["s >= 1"],
      T("A = [{m}k − {r}, {U}) ve B = ({Lw}, k + {s}] aralıkları için A ∩ B = [{P}, {U}) olduğu biliniyor (şekil). k kaçtır?",
        "For the intervals A = [{m}k − {r}, {U}) and B = ({Lw}, k + {s}], it is known that A ∩ B = [{P}, {U}) (figure). What is k?",
        "Für die Intervalle A = [{m}k − {r}, {U}) und B = ({Lw}, k + {s}] gilt A ∩ B = [{P}, {U}) (Abbildung). Wie groß ist k?"),
      S(["Kesişimin sol ucu kapalı ve {P}; B aralığının sol ucu açık ve {Lw} olduğundan bu uç A aralığından gelir.", "{m}k − {r} = {P}.", "k = ({P} + {r}) / {m} = {x}; k + {s} = {=k+s} ≥ {U} de sağlanır."],
        ["The left end of the intersection is {P}, closed; B starts open at {Lw}, so this end comes from A.", "{m}k − {r} = {P}.", "k = ({P} + {r}) / {m} = {x}; k + {s} = {=k+s} ≥ {U} holds too."],
        ["Das linke Ende des Schnitts ist {P}, geschlossen; B beginnt offen bei {Lw}, also stammt es aus A.", "{m}k − {r} = {P}.", "k = ({P} + {r}) / {m} = {x}; auch k + {s} = {=k+s} ≥ {U} gilt."])),
    // Kurgular: kesişimin ucundan parametre, kesişim uzunluğundan parametre, bir aralığın içinde kalması için tam sayı parametre sayısı, birleşimin verilen aralık olması için parametre sayısı, kesişimin boş olması için en büyük parametre
    scenarios: [
      {},
      K({ k: { min: 2, max: 9 }, j: { min: 1, max: 2 }, m: "pick(j, 2, 3)", r: { min: 1, max: 6 }, Lw: { min: -5, max: 4 }, D: "m * k + r - Lw", x: "k", d1: "D", d2: "k + 1", d3: "D - r", d4: "2 * k + 1" }, ["D > 0"],
        T("A kümesi {m}k + {r} sayısından büyük olmayan gerçek sayılardan, B kümesi {Lw} sayısından küçük olmayan gerçek sayılardan oluşuyor. A ∩ B aralığının uzunluğu {D} birimdir (şekil). k kaçtır?",
          "A is the set of real numbers not greater than {m}k + {r}, and B the set of real numbers not less than {Lw}. The interval A ∩ B is {D} units long (figure). What is k?",
          "A ist die Menge der reellen Zahlen, die nicht größer als {m}k + {r} sind, B die der reellen Zahlen, die nicht kleiner als {Lw} sind. A ∩ B ist {D} Einheiten lang (Abbildung). Wie groß ist k?"),
        S(["A ∩ B = [{Lw}, {m}k + {r}].", "Uzunluk: {m}k + {r} − ({Lw}) = {D}.", "{m}k = {=D+Lw-r} ⇒ k = {x}."],
          ["A ∩ B = [{Lw}, {m}k + {r}].", "Length: {m}k + {r} − ({Lw}) = {D}.", "{m}k = {=D+Lw-r} ⇒ k = {x}."],
          ["A ∩ B = [{Lw}, {m}k + {r}].", "Länge: {m}k + {r} − ({Lw}) = {D}.", "{m}k = {=D+Lw-r} ⇒ k = {x}."])),
      K({ Lw: { min: -5, max: 5 }, w: { min: 2, max: 6 }, t: { min: 2, max: 9 }, U: "Lw + w + t", x: "t + 1", d1: "t", d2: "U - Lw", d3: "x + 1", d4: "w + 1" }, ["d4 != x"],
        T("k bir tam sayı olmak üzere A = [k, k + {w}] aralığı, [{Lw}, {U}] aralığının içinde kalıyor (şekil). k kaç farklı tam sayı değeri alabilir?",
          "For an integer k, the interval A = [k, k + {w}] lies inside [{Lw}, {U}] (figure). How many different integer values can k take?",
          "Für eine ganze Zahl k liegt A = [k, k + {w}] innerhalb von [{Lw}, {U}] (Abbildung). Wie viele ganzzahlige Werte kann k annehmen?"),
        S(["A ⊂ [{Lw}, {U}] için k ≥ {Lw} ve k + {w} ≤ {U}.", "{Lw} ≤ k ≤ {=U-w}.", "{=U-w} − ({Lw}) + 1 = {x} değer."],
          ["A ⊂ [{Lw}, {U}] needs k ≥ {Lw} and k + {w} ≤ {U}.", "{Lw} ≤ k ≤ {=U-w}.", "{=U-w} − ({Lw}) + 1 = {x} values."],
          ["A ⊂ [{Lw}, {U}] verlangt k ≥ {Lw} und k + {w} ≤ {U}.", "{Lw} ≤ k ≤ {=U-w}.", "{=U-w} − ({Lw}) + 1 = {x} Werte."])),
      K({ a: { min: -4, max: 5 }, w: { min: 1, max: 4 }, t: { min: 1, max: 8 }, b: "a + w + t", x: "t + 1", d1: "b - a", d2: "t", d3: "x + w", d4: "2 * t + 1" }, [],
        T("A = [{a}, k) ve B = [k − {w}, {b}] aralıkları için A ∪ B = [{a}, {b}] olacak biçimde k kaç farklı tam sayı değeri alabilir (şekil)?",
          "For A = [{a}, k) and B = [k − {w}, {b}], how many integer values of k make A ∪ B = [{a}, {b}] (figure)?",
          "Für A = [{a}, k) und B = [k − {w}, {b}]: Für wie viele ganzzahlige k gilt A ∪ B = [{a}, {b}] (Abbildung)?"),
        S(["A ile B örtüşür (k − {w} < k); birleşim [en küçük sol uç, en büyük sağ uç] olur.", "Sol uç {a} kalmalı: k − {w} ≥ {a}; sağ uç {b} kalmalı: k ≤ {b}.", "{=a+w} ≤ k ≤ {b}: {x} değer."],
          ["A and B overlap (k − {w} < k); the union is [least left end, greatest right end].", "The left end must stay {a}: k − {w} ≥ {a}; the right end {b}: k ≤ {b}.", "{=a+w} ≤ k ≤ {b}: {x} values."],
          ["A und B überlappen (k − {w} < k); die Vereinigung ist [kleinstes linkes Ende, größtes rechtes Ende].", "Links muss {a} bleiben: k − {w} ≥ {a}; rechts {b}: k ≤ {b}.", "{=a+w} ≤ k ≤ {b}: {x} Werte."])),
      K({ a: { min: 6, max: 15 }, w: { min: 1, max: 5 }, g: { min: 3, max: 9 }, b: "a + g", x: "a - w", d1: "a - w - 1", d2: "a", d3: "a - w + 1", d4: "b - w" }, [],
        T("A = [{a}, {b}] ve B = (k, k + {w}) aralıkları veriliyor. A ∩ B = ∅ olacak biçimde k sayısının {a} sayısından küçük en büyük tam sayı değeri kaçtır (şekil)?",
          "A = [{a}, {b}] and B = (k, k + {w}) are given. What is the greatest integer k below {a} with A ∩ B = ∅ (figure)?",
          "Gegeben sind A = [{a}, {b}] und B = (k, k + {w}). Welches ist das größte ganze k unter {a} mit A ∩ B = ∅ (Abbildung)?"),
        S(["B, A aralığının solunda kalmalı: k + {w} ≤ {a}.", "B aralığının sağ ucu açık olduğu için k + {w} = {a} olabilir.", "k ≤ {=a-w}; en büyük k = {x}."],
          ["B must lie left of A: k + {w} ≤ {a}.", "B's right end is open, so k + {w} = {a} is allowed.", "k ≤ {=a-w}; the greatest k is {x}."],
          ["B muss links von A liegen: k + {w} ≤ {a}.", "B ist rechts offen, also ist k + {w} = {a} erlaubt.", "k ≤ {=a-w}; das größte k ist {x}."])),
    ],
  });

  // ---------- 3) Eşitsizlikle tanımlanan kümeler ----------
  add({
    id: "mat-9-kume-esitsizlik", topic: "mat-kumeler", level: 2,
    ...K({ m: { min: 2, max: 5 }, c: { min: 1, max: 9 }, lo: { min: -20, max: 0 }, hi: { min: 5, max: 30 }, x: "ceil((hi - c) / m) - ceil((lo - c) / m)", d1: "hi - lo", d2: "x + 1", d3: "x - 1", d4: "floor((hi - lo) / m) + 2" }, ["x >= 3"],
      T("A kümesi, {lo} ≤ {m}x + {c} < {hi} eşitsizliğini sağlayan x tam sayılarından oluşuyor (şekil). A kümesinin kaç elemanı vardır?",
        "The set A consists of the integers x with {lo} ≤ {m}x + {c} < {hi} (figure). How many elements does A have?",
        "Die Menge A besteht aus den ganzen Zahlen x mit {lo} ≤ {m}x + {c} < {hi} (Abbildung). Wie viele Elemente hat A?"),
      S(["Her taraftan {c} çıkarılır: {=lo-c} ≤ {m}x < {=hi-c}.", "{m} ile bölünür: {=(lo-c)/m} ≤ x < {=(hi-c)/m}.", "Bu aralıktaki tam sayılar {=ceil((lo-c)/m)}, …, {=ceil((hi-c)/m)-1}: {x} eleman."],
        ["Subtract {c} everywhere: {=lo-c} ≤ {m}x < {=hi-c}.", "Divide by {m}: {=(lo-c)/m} ≤ x < {=(hi-c)/m}.", "The integers here are {=ceil((lo-c)/m)}, …, {=ceil((hi-c)/m)-1}: {x} elements."],
        ["Überall {c} abziehen: {=lo-c} ≤ {m}x < {=hi-c}.", "Durch {m} teilen: {=(lo-c)/m} ≤ x < {=(hi-c)/m}.", "Die ganzen Zahlen darin sind {=ceil((lo-c)/m)}, …, {=ceil((hi-c)/m)-1}: {x} Elemente."])),
    // Kurgular: iki yönlü eşitsizlikle tam sayılar, doğal sayılarda tek yönlü eşitsizlik, aralıktaki tam sayıların toplamı, kuralla verilen kümenin en büyük ve en küçük elemanı, aralıktaki tek tam sayılar
    scenarios: [
      {},
      K({ m: { min: 2, max: 6 }, c: { min: 1, max: 9 }, hi: { min: 5, max: 40 }, x: "floor((hi + c) / m) + 1", d1: "floor((hi + c) / m)", d2: "x + 1", d3: "hi", d4: "2 * x" }, ["(hi + c) % m != 0"],
        T("B kümesi, {m}x − {c} ≤ {hi} eşitsizliğini sağlayan x doğal sayılarından oluşuyor (şekil). B kümesinin kaç elemanı vardır?",
          "The set B consists of the natural numbers x with {m}x − {c} ≤ {hi} (figure). How many elements does B have?",
          "Die Menge B besteht aus den natürlichen Zahlen x mit {m}x − {c} ≤ {hi} (Abbildung). Wie viele Elemente hat B?"),
        S(["{m}x ≤ {=hi+c} ⇒ x ≤ {=(hi+c)/m}.", "Doğal sayılar 0'dan başlar: x = 0, 1, …, {=floor((hi+c)/m)}.", "{x} eleman."],
          ["{m}x ≤ {=hi+c} ⇒ x ≤ {=(hi+c)/m}.", "Natural numbers start at 0: x = 0, 1, …, {=floor((hi+c)/m)}.", "{x} elements."],
          ["{m}x ≤ {=hi+c} ⇒ x ≤ {=(hi+c)/m}.", "Natürliche Zahlen beginnen bei 0: x = 0, 1, …, {=floor((hi+c)/m)}.", "{x} Elemente."])),
      K({ lo: { min: -10, max: -1 }, hi: { min: 3, max: 15 }, x: "(hi * (hi + 1) - lo * (lo + 1)) / 2", d1: "hi - lo", d2: "x + hi", d3: "x + 1", d4: "hi * (hi + 1) / 2" }, ["x > 0", "lo + hi > 0"],
        T("C kümesi, {lo} < x ≤ {hi} koşulunu sağlayan x tam sayılarından oluşuyor (şekil). C kümesinin elemanlarının toplamı kaçtır?",
          "The set C consists of the integers x with {lo} < x ≤ {hi} (figure). What is the sum of its elements?",
          "Die Menge C besteht aus den ganzen Zahlen x mit {lo} < x ≤ {hi} (Abbildung). Wie groß ist die Summe ihrer Elemente?"),
        S(["Elemanlar {=lo+1}, {=lo+2}, …, {hi}.", "Negatif sayılar karşılarındaki pozitif sayıları götürür: {=lo+1} ile {=-lo-1} arası toplam 0.", "Kalan {=-lo}, …, {hi} toplamı {x}."],
          ["The elements are {=lo+1}, {=lo+2}, …, {hi}.", "Each negative cancels its opposite: from {=lo+1} to {=-lo-1} the sum is 0.", "The rest {=-lo}, …, {hi} adds to {x}."],
          ["Die Elemente sind {=lo+1}, {=lo+2}, …, {hi}.", "Jede negative Zahl hebt ihr Gegenstück auf: von {=lo+1} bis {=-lo-1} ist die Summe 0.", "Der Rest {=-lo}, …, {hi} ergibt {x}."])),
      K({ m: { min: 2, max: 6 }, c: { min: 1, max: 9 }, lo: { min: -6, max: 0 }, hi: { min: 3, max: 10 }, x: "m * (lo + hi) + 2 * c", d1: "m * hi + c", d2: "hi - lo + 1", d3: "x + m", d4: "m * (hi - lo)" }, ["x > 0"],
        T("D kümesinin elemanları, {lo} ≤ n ≤ {hi} koşulunu sağlayan her n tam sayısı için {m}n + {c} sayısıdır (şekil). D kümesinin en büyük ve en küçük elemanlarının toplamı kaçtır?",
          "The elements of D are the numbers {m}n + {c} for every integer n with {lo} ≤ n ≤ {hi} (figure). What is the sum of the greatest and least elements of D?",
          "Die Elemente von D sind die Zahlen {m}n + {c} für jede ganze Zahl n mit {lo} ≤ n ≤ {hi} (Abbildung). Wie groß ist die Summe aus größtem und kleinstem Element?"),
        S(["{m}n + {c} ifadesi n büyüdükçe büyür.", "En küçük n = {lo} için {=m*lo+c}, en büyük n = {hi} için {=m*hi+c}.", "{=m*lo+c} + {=m*hi+c} = {x}."],
          ["{m}n + {c} grows as n grows.", "Least at n = {lo}: {=m*lo+c}; greatest at n = {hi}: {=m*hi+c}.", "{=m*lo+c} + {=m*hi+c} = {x}."],
          ["{m}n + {c} wächst mit n.", "Am kleinsten bei n = {lo}: {=m*lo+c}; am größten bei n = {hi}: {=m*hi+c}.", "{=m*lo+c} + {=m*hi+c} = {x}."])),
      K({ lo: { min: -12, max: 2 }, g: { min: 6, max: 20 }, hi: "lo + g", x: "floor(hi / 2) - floor(lo / 2)", d1: "hi - lo", d2: "x + 2", d3: "hi - lo - x", d4: "2 * x" }, ["d3 != x"],
        T("E kümesi {lo} ≤ x < {hi} koşulunu sağlayan x tam sayılarından, F kümesi çift tam sayılardan oluşuyor (şekil). E \\ F kümesinin kaç elemanı vardır?",
          "E is the set of integers x with {lo} ≤ x < {hi} and F the set of even integers (figure). How many elements does E \\ F have?",
          "E ist die Menge der ganzen Zahlen x mit {lo} ≤ x < {hi}, F die Menge der geraden ganzen Zahlen (Abbildung). Wie viele Elemente hat E \\ F?"),
        S(["E \\ F, E içindeki tek tam sayılardır.", "E kümesinde {lo}, …, {=hi-1} olmak üzere {=hi-lo} tam sayı vardır.", "Bunlardan tek olanlar {x} tanedir."],
          ["E \\ F holds the odd integers of E.", "E has {=hi-lo} integers: {lo}, …, {=hi-1}.", "{x} of them are odd."],
          ["E \\ F enthält die ungeraden ganzen Zahlen aus E.", "E hat {=hi-lo} ganze Zahlen: {lo}, …, {=hi-1}.", "Davon sind {x} ungerade."])),
    ],
  });
})();
