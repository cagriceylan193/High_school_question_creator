// MATEMATİK · 10. sınıf (Maarif MAT.10 Sayma ve Olasılık, MAT.10 Çember ve Daire): şeritli bayrak boyama; noktalardan
// üçgen sayma; yuvarlanan tekerleğin tur sayısı ve aldığı yol (şekilli) (#275). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-bayrak-ucgen-tekerlek.js bayrakları
// bütün boyamaları tek tek kurup sayarak, üçgenleri bütün nokta üçlülerini deneyip doğrusal olmayanları sayarak,
// tekerleği küçük adımlarla yuvarlayıp açısını toplayarak bağımsız olarak hesaplar.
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
  const RENK = [["liq", "mavi"], ["liq2", "turuncu"], ["liq3", "mor"], ["obj", "beyaz"], ["liq", "lacivert"], ["liq2", "sarı"], ["liq3", "eflatun"]];
  // bayrak: n dikey şerit; yaz(i) → şerit yazısı; k renklik palet
  const bayrak = (f, n, k, o = {}) => {
    const W = 320, s = f.svg(W, 200), fw = 200, fh = 120, x0 = 40, y0 = 14, sw = fw / n;
    s.add(f.line(x0 - 6, y0 - 4, x0 - 6, y0 + fh + 50, "ln thick"));
    for (let i = 0; i < n; i++) {
      const c = o.boya && o.boya[i] ? o.boya[i] : "obj";
      s.add(f.rect(x0 + i * sw, y0, sw, fh, c), f.rect(x0 + i * sw, y0, sw, fh, "ln"), f.text(x0 + i * sw + sw / 2, y0 + fh / 2, o.yaz ? o.yaz(i) : "?", { size: 13, cls: "b" }));
    }
    for (let j = 0; j < k; j++) s.add(f.circle(x0 + 14 + j * 30, y0 + fh + 30, 10, RENK[j][0]), f.circle(x0 + 14 + j * 30, y0 + fh + 30, 10, "ln"));
    s.add(f.text(x0 + fw + 10, y0 + fh + 30, k + L(f, " renk", " colours", " Farben"), { size: 12, cls: "mut", a: "start" }));
    if (o.alt) s.add(f.text(x0 + fw / 2, y0 + fh + 56, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // iki paralel doğru üzerinde m ve n nokta
  const ikiDogru = (f, m, n, o = {}) => {
    const s = f.svg(300, 150), N = {};
    s.add(f.line(20, 40, 280, 40, "ln"), f.line(20, 110, 280, 110, "ln"), f.text(286, 40, "d₁", { size: 12, a: "start" }), f.text(286, 110, "d₂", { size: 12, a: "start" }));
    for (let i = 0; i < m; i++) s.add(f.dot(50 + (i * 200) / Math.max(1, m - 1), 40, 4));
    for (let i = 0; i < n; i++) s.add(f.dot(60 + (i * 180) / Math.max(1, n - 1), 110, 4));
    if (o.ucgen) s.add(f.poly([[50, 40], [50 + 200 / Math.max(1, m - 1), 40], [60, 110]], "liq"), f.poly([[50, 40], [50 + 200 / Math.max(1, m - 1), 40], [60, 110]], "ln"));
    void N;
    return s;
  };
  // çember üzerinde n nokta; o.dogru: ilk k nokta bir doğru üzerinde (çember yerine)
  const cemberNokta = (f, n, o = {}) => {
    const s = f.svg(300, 220), cx = 150, cy = 110, R = 85;
    if (o.dogrusal) {
      const k = o.dogrusal, kalan = n - k;
      s.add(f.line(30, 170, 270, 170, "ln"));
      for (let i = 0; i < k; i++) s.add(f.dot(50 + (i * 200) / Math.max(1, k - 1), 170, 4));
      for (let i = 0; i < kalan; i++) { const t = Math.PI * (0.15 + (0.7 * i) / Math.max(1, kalan - 1)); s.add(f.dot(150 - 110 * Math.cos(t), 120 - 85 * Math.sin(t), 4)); }
      s.add(f.text(276, 170, "d", { size: 12, a: "start" }));
      return s;
    }
    s.add(f.circle(cx, cy, R, "ln"));
    const P = Array.from({ length: n }, (_, i) => [cx + R * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), cy + R * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)]);
    if (o.ucgen) s.add(f.poly([P[0], P[2], P[Math.floor(n / 2) + 1]], "liq"), f.poly([P[0], P[2], P[Math.floor(n / 2) + 1]], "ln"));
    if (o.kiris) s.add(f.line(...P[0], ...P[Math.floor(n / 2)], "acc"));
    P.forEach((p) => s.add(f.dot(p[0], p[1], 4)));
    return s;
  };
  // yelpaze: bir köşeden karşı kenara n doğru çizilmiş üçgen
  const yelpaze = (f, n) => {
    const s = f.svg(300, 200), A = [150, 20], B = [30, 180], C = [270, 180];
    s.add(f.poly([A, B, C], "obj"), f.poly([A, B, C], "ln"));
    for (let i = 1; i <= n; i++) { const t = i / (n + 1); s.add(f.line(A[0], A[1], B[0] + t * (C[0] - B[0]), 180, "ln")); }
    s.add(f.text(A[0], A[1] - 8, "A", { size: 13, cls: "b" }), f.text(B[0] - 10, 190, "B", { size: 13, cls: "b" }), f.text(C[0] + 10, 190, "C", { size: 13, cls: "b" }));
    return s;
  };
  // tekerlek: yarıçap r, yolda yuvarlanır; o.iz: tur sayısı yazısı
  const tekerlek = (f, r, o = {}) => {
    const s = f.svg(320, 170), yz = 140, R = 34;
    s.add(f.line(10, yz, 310, yz, "ln thick"), f.circle(60, yz - R, R, "obj"), f.circle(60, yz - R, R, "ln"), f.circle(60, yz - R, 4, "obj"));
    s.add(f.line(60, yz - R, 60 + R, yz - R, "ln"), f.text(60 + R / 2, yz - R - 8, o.etR || "r = " + r + " cm", { size: 11, halo: true }));
    s.add(f.circle(250, yz - R, R, "ghost"), f.arrow(100, yz - R, 210, yz - R, "acc", 9));
    s.add(f.line(60, yz + 14, 250, yz + 14, "thin"), f.text(155, yz + 24, o.yol || "?", { size: 12 }));
    if (o.ust) s.add(f.text(155, yz - R - 18, o.ust, { size: 12, cls: "mut" }));
    return s;
  };
  // iki tekerlek (bisiklet ya da kasnak)
  const ikiTekerlek = (f, r1, r2, o = {}) => {
    const s = f.svg(320, 170), yz = 140, k = 50 / Math.max(r1, r2), R1 = r1 * k, R2 = r2 * k;
    s.add(f.line(10, yz, 310, yz, "ln thick"), f.circle(90, yz - R1, R1, "obj"), f.circle(90, yz - R1, R1, "ln"), f.circle(230, yz - R2, R2, "obj"), f.circle(230, yz - R2, R2, "ln"));
    s.add(f.line(90, yz - R1, 230, yz - R2, "thin"), f.text(90, yz - 2 * R1 - 10, o.et1 || r1 + " cm", { size: 12 }), f.text(230, yz - 2 * R2 - 10, o.et2 || r2 + " cm", { size: 12 }));
    if (o.alt1) s.add(f.text(90, yz + 16, o.alt1, { size: 12, cls: "mut" }));
    if (o.alt2) s.add(f.text(230, yz + 16, o.alt2, { size: 12, cls: "mut" }));
    return s;
  };
  // sabit çemberin çevresinde yuvarlanan çember
  const etrafinda = (f, R, r) => f.geoSahne({ noktalar: { _O: [0, 0], _P: [R + r, 0], _Q: [R, 0] }, cemberler: [{ m: "_O", r: R, dolgu: true }, { m: "_P", r }, { m: "_O", r: R + r, cls: "dash" }], isaret: ["_O", "_P"], yazi: [{ p: [0, -R / 2], et: "R = " + R + " cm" }, { p: [R + r, r + 0.6 * r + 1], et: "r = " + r + " cm" }], w: 300, h: 220 });

  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const SEKIL = {
    "mat-10-bayrak": [
      (v, f) => bayrak(f, v.n, v.k, { alt: L(f, "komşu şeritler farklı renk", "neighbouring stripes differ", "Nachbarstreifen verschieden") }),
      (v, f) => bayrak(f, v.n, v.k, { alt: L(f, "bütün şeritler farklı renk", "all stripes differ", "alle Streifen verschieden") }),
      (v, f) => bayrak(f, v.n, v.k, { alt: L(f, "renkler tekrar edebilir", "colours may repeat", "Farben dürfen sich wiederholen") }),
      (v, f) => bayrak(f, 3, v.k, { boya: [null, "obj", null], yaz: (i) => (i === 1 ? L(f, "beyaz", "white", "weiß") : "?"), alt: L(f, "orta şerit beyaz", "middle stripe white", "Mittelstreifen weiß") }),
      (v, f) => bayrak(f, v.n, v.k, { alt: L(f, "en az iki şerit aynı renk", "at least two stripes the same", "mindestens zwei Streifen gleich") }),
    ],
    "mat-10-ucgen-sayma": [
      (v, f) => ikiDogru(f, v.m, v.n, { ucgen: true }),
      (v, f) => cemberNokta(f, v.n, { ucgen: true }),
      (v, f) => cemberNokta(f, v.n, { dogrusal: v.k }),
      (v, f) => yelpaze(f, v.n),
      (v, f) => cemberNokta(f, v.n, { kiris: true }),
    ],
    "mat-10-tekerlek-tur": [
      (v, f) => tekerlek(f, v.r, { ust: v.n + L(f, " tur", " turns", " Umdrehungen") }),
      (v, f) => tekerlek(f, v.r, { yol: v.D + " m", ust: L(f, "tur sayısı = ?", "turns = ?", "Umdrehungen = ?") }),
      (v, f) => ikiTekerlek(f, v.r1, v.r2, { alt1: v.n1 + L(f, " tur", " turns", " Umdr."), alt2: L(f, "? tur", "? turns", "? Umdr.") }),
      (v, f) => tekerlek(f, v.r, { etR: "r = ?", yol: v.D + " cm", ust: v.n + L(f, " tur", " turns", " Umdrehungen") }),
      (v, f) => etrafinda(f, v.R, v.r),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Bayrak boyama ----------
  add({
    id: "mat-10-bayrak", topic: "mat-olasilik", level: 2,
    ...K({ n: { min: 3, max: 5 }, k: { min: 3, max: 6 }, x: "k * pow(k - 1, n - 1)", d1: "pow(k, n)", d2: "perm(k, n)", d3: "pow(k - 1, n)", d4: "k * (k - 1) * n" }, ["k >= n - 1", "x <= 2000"],
      T("Şekildeki bayrak {n} dikey şeritten oluşuyor. Her şerit {k} renkten biriyle boyanacak ve yan yana iki şerit aynı renkte olmayacak. Kaç farklı bayrak yapılabilir?",
        "The flag has {n} vertical stripes. Each stripe gets one of {k} colours, and neighbouring stripes must differ. How many different flags are possible?",
        "Die Flagge hat {n} senkrechte Streifen. Jeder Streifen bekommt eine von {k} Farben, benachbarte Streifen müssen verschieden sein. Wie viele verschiedene Flaggen gibt es?"),
      S(["1. şerit için {k} seçenek vardır.", "Sonraki her şerit, solundakinden farklı olmalı: {=k-1} seçenek; böyle {=n-1} şerit var.", "Bayrak sayısı = {k} · {=k-1}^{=n-1} = {x}."],
        ["The first stripe has {k} choices.", "Every later stripe must differ from the one to its left: {=k-1} choices, for {=n-1} stripes.", "Flags = {k} · {=k-1}^{=n-1} = {x}."],
        ["Der erste Streifen hat {k} Möglichkeiten.", "Jeder weitere muss sich vom linken unterscheiden: {=k-1} Möglichkeiten, für {=n-1} Streifen.", "Flaggen = {k} · {=k-1}^{=n-1} = {x}."])),
    // Kurgular: komşular farklı, hepsi farklı, tekrar serbest, ortası beyaz, en az ikisi aynı
    scenarios: [
      {},
      K({ n: { min: 3, max: 4 }, k: { min: 4, max: 7 }, x: "perm(k, n)", d1: "pow(k, n)", d2: "comb(k, n)", d3: "k * pow(k - 1, n - 1)", d4: "fact(n)" }, [],
        T("Şekildeki {n} şeritli bayrağın her şeridi {k} renkten biriyle boyanacak; bayraktaki bütün şeritler farklı renkte olacak. Kaç farklı bayrak yapılabilir?",
          "Each of the {n} stripes of the flag gets one of {k} colours, and all stripes must be different colours. How many different flags are possible?",
          "Jeder der {n} Streifen bekommt eine von {k} Farben, alle Streifen müssen verschieden sein. Wie viele verschiedene Flaggen gibt es?"),
        S(["1. şerit {k}, 2. şerit {=k-1}, 3. şerit {=k-2} seçeneklidir; her şeritte bir renk azalır.", "Bu, {k} renkten {n} tanesinin sıralı seçilişidir: P({k}, {n}).", "Bayrak sayısı = {x}."],
          ["Stripe 1 has {k} choices, stripe 2 {=k-1}, stripe 3 {=k-2}; one colour fewer each time.", "This is an ordered choice of {n} from {k}: P({k}, {n}).", "Flags = {x}."],
          ["Streifen 1 hat {k}, Streifen 2 {=k-1}, Streifen 3 {=k-2} Möglichkeiten; jedes Mal eine Farbe weniger.", "Das ist eine geordnete Auswahl von {n} aus {k}: P({k}, {n}).", "Flaggen = {x}."])),
      K({ n: { min: 2, max: 4 }, k: { min: 3, max: 6 }, x: "pow(k, n)", d1: "perm(k, n)", d2: "k * n", d3: "pow(n, k)", d4: "k * pow(k - 1, n - 1)" }, [],
        T("Şekildeki {n} şeritli bayrağın her şeridi {k} renkten biriyle boyanacak; aynı renk birden çok şeritte kullanılabilir. Kaç farklı bayrak yapılabilir?",
          "Each of the {n} stripes gets one of {k} colours, and a colour may be used on several stripes. How many different flags are possible?",
          "Jeder der {n} Streifen bekommt eine von {k} Farben; eine Farbe darf mehrfach vorkommen. Wie viele verschiedene Flaggen gibt es?"),
        S(["Her şerit diğerlerinden bağımsız olarak {k} biçimde boyanır.", "Çarpma kuralı: {k} · {k} · ... ({n} şerit).", "Bayrak sayısı = {k}^{n} = {x}."],
          ["Each stripe can be coloured in {k} ways independently.", "Product rule: {k} · {k} · ... ({n} stripes).", "Flags = {k}^{n} = {x}."],
          ["Jeder Streifen lässt sich unabhängig auf {k} Arten färben.", "Produktregel: {k} · {k} · ... ({n} Streifen).", "Flaggen = {k}^{n} = {x}."])),
      K({ k: { min: 3, max: 7 }, x: "(k - 1) * (k - 1)", d1: "k * k", d2: "(k - 1) * (k - 2)", d3: "k * (k - 1)", d4: "2 * (k - 1)" }, ["d4 != x"],
        T("Şekildeki üç şeritli bayrağın orta şeridi beyaz olacaktır. Kullanılabilecek {k} renk vardır ve beyaz da bunlardan biridir. Diğer iki şerit bu renklerle boyanacak ve komşu şeritler aynı renkte olmayacak. Kaç farklı bayrak yapılabilir?",
          "The middle stripe of the three-stripe flag is white. The other two stripes are chosen from {k} colours (white included), and neighbouring stripes must differ. How many different flags are possible?",
          "Der mittlere Streifen der dreistreifigen Flagge ist weiß. Die anderen zwei werden aus {k} Farben (weiß eingeschlossen) gewählt, benachbarte Streifen müssen verschieden sein. Wie viele Flaggen gibt es?"),
        S(["Kenar şeritler ortadaki beyaza komşudur, beyaz olamaz: her biri {=k-1} seçenekli.", "İki kenar şerit birbirine komşu değildir; aynı renk olabilir.", "Bayrak sayısı = {=k-1} · {=k-1} = {x}."],
          ["The outer stripes touch the white one, so they cannot be white: {=k-1} choices each.", "The two outer stripes do not touch each other, so they may match.", "Flags = {=k-1} · {=k-1} = {x}."],
          ["Die äußeren Streifen grenzen an Weiß und dürfen nicht weiß sein: je {=k-1} Möglichkeiten.", "Die beiden äußeren Streifen berühren sich nicht, dürfen also gleich sein.", "Flaggen = {=k-1} · {=k-1} = {x}."])),
      K({ n: { min: 2, max: 4 }, k: { min: 3, max: 6 }, x: "pow(k, n) - perm(k, n)", d1: "pow(k, n)", d2: "perm(k, n)", d3: "pow(k, n) - k", d4: "comb(k, n)" }, ["k >= n"],
        T("Şekildeki {n} şeritli bayrağın şeritleri {k} renkten seçilerek boyanacaktır (renk tekrarı serbest). Kaç farklı bayrakta en az iki şerit aynı renktedir?",
          "The {n} stripes of the flag are coloured from {k} colours (repeats allowed). In how many different flags do at least two stripes share a colour?",
          "Die {n} Streifen der Flagge werden aus {k} Farben gefärbt (Wiederholung erlaubt). Bei wie vielen Flaggen haben mindestens zwei Streifen dieselbe Farbe?"),
        S(["Bütün bayraklar: {k}^{n} = {=pow(k,n)}.", "Bütün şeritleri farklı olanlar: P({k}, {n}) = {=perm(k,n)}.", "En az iki aynı = {=pow(k,n)} − {=perm(k,n)} = {x}."],
          ["All flags: {k}^{n} = {=pow(k,n)}.", "All stripes different: P({k}, {n}) = {=perm(k,n)}.", "At least two the same = {=pow(k,n)} − {=perm(k,n)} = {x}."],
          ["Alle Flaggen: {k}^{n} = {=pow(k,n)}.", "Alle Streifen verschieden: P({k}, {n}) = {=perm(k,n)}.", "Mindestens zwei gleich = {=pow(k,n)} − {=perm(k,n)} = {x}."])),
    ],
  });

  // ---------- 2) Üçgen sayma ----------
  add({
    id: "mat-10-ucgen-sayma", topic: "mat-olasilik", level: 2,
    ...K({ m: { min: 3, max: 6 }, n: { min: 2, max: 5 }, x: "comb(m, 2) * n + comb(n, 2) * m", d1: "comb(m + n, 3)", d2: "comb(m, 2) * n", d3: "m * n", d4: "comb(m, 2) + comb(n, 2)" }, ["d2 != x"],
      T("Şekilde birbirine paralel d₁ ve d₂ doğruları üzerinde sırasıyla {m} ve {n} nokta vardır. Köşeleri bu noktalardan olan kaç üçgen çizilebilir?",
        "The parallel lines d₁ and d₂ carry {m} and {n} points respectively. How many triangles have all their corners among these points?",
        "Auf den parallelen Geraden d₁ und d₂ liegen {m} bzw. {n} Punkte. Wie viele Dreiecke haben ihre Ecken unter diesen Punkten?"),
      S(["Aynı doğrudaki üç nokta üçgen oluşturmaz; bir doğrudan 2, diğerinden 1 nokta seçilir.", "d₁'den 2, d₂'den 1: C({m}, 2) · {n} = {=comb(m,2)*n}; d₂'den 2, d₁'den 1: C({n}, 2) · {m} = {=comb(n,2)*m}.", "Toplam = {x}."],
        ["Three points on one line make no triangle; take 2 points from one line and 1 from the other.", "2 from d₁, 1 from d₂: C({m}, 2) · {n} = {=comb(m,2)*n}; 2 from d₂, 1 from d₁: C({n}, 2) · {m} = {=comb(n,2)*m}.", "Total = {x}."],
        ["Drei Punkte auf einer Geraden bilden kein Dreieck; man nimmt 2 Punkte von der einen und 1 von der anderen.", "2 von d₁, 1 von d₂: C({m}, 2) · {n} = {=comb(m,2)*n}; 2 von d₂, 1 von d₁: C({n}, 2) · {m} = {=comb(n,2)*m}.", "Gesamt = {x}."])),
    // Kurgular: iki paralel doğru, çember üzerindeki noktalar, bir kısmı doğrusal noktalar, yelpaze, kiriş sayısı
    scenarios: [
      {},
      K({ n: { min: 5, max: 10 }, x: "comb(n, 3)", d1: "comb(n, 2)", d2: "perm(n, 3)", d3: "n * (n - 1)", d4: "comb(n, 3) + n" }, [],
        T("Şekildeki çemberin üzerinde {n} nokta vardır. Köşeleri bu noktalardan olan kaç üçgen çizilebilir?",
          "There are {n} points on the circle. How many triangles have their corners among these points?",
          "Auf dem Kreis liegen {n} Punkte. Wie viele Dreiecke haben ihre Ecken unter diesen Punkten?"),
        S(["Çember üzerindeki üç nokta hiçbir zaman aynı doğru üzerinde olmaz.", "Her üç nokta seçimi bir üçgen verir; sıra önemli değil.", "Üçgen sayısı = C({n}, 3) = {x}."],
          ["Three points on a circle are never on one line.", "Every choice of three points gives a triangle; order does not matter.", "Triangles = C({n}, 3) = {x}."],
          ["Drei Punkte auf einem Kreis liegen nie auf einer Geraden.", "Jede Auswahl von drei Punkten ergibt ein Dreieck; die Reihenfolge zählt nicht.", "Dreiecke = C({n}, 3) = {x}."])),
      K({ n: { min: 7, max: 10 }, k: { min: 3, max: 5 }, x: "comb(n, 3) - comb(k, 3)", d1: "comb(n, 3)", d2: "comb(n - k, 3)", d3: "comb(n, 3) - k", d4: "comb(k, 3)" }, ["n - k >= 3", "d2 != x"],
        T("Şekilde {n} nokta vardır; bunlardan {k} tanesi aynı d doğrusu üzerindedir, diğerlerinin hiçbir üçü aynı doğru üzerinde değildir. Köşeleri bu noktalardan olan kaç üçgen vardır?",
          "There are {n} points; {k} of them lie on the same line d, and no three of the others are on one line. How many triangles have their corners among these points?",
          "Es gibt {n} Punkte; {k} davon liegen auf derselben Geraden d, von den anderen liegen keine drei auf einer Geraden. Wie viele Dreiecke haben ihre Ecken unter diesen Punkten?"),
        S(["Bütün üçlü seçimler: C({n}, 3) = {=comb(n,3)}.", "d üzerindeki {k} noktadan seçilen üçlüler üçgen değildir: C({k}, 3) = {=comb(k,3)}.", "Üçgen sayısı = {=comb(n,3)} − {=comb(k,3)} = {x}."],
          ["All choices of three: C({n}, 3) = {=comb(n,3)}.", "Triples from the {k} points on d are not triangles: C({k}, 3) = {=comb(k,3)}.", "Triangles = {=comb(n,3)} − {=comb(k,3)} = {x}."],
          ["Alle Dreierauswahlen: C({n}, 3) = {=comb(n,3)}.", "Dreier aus den {k} Punkten auf d sind keine Dreiecke: C({k}, 3) = {=comb(k,3)}.", "Dreiecke = {=comb(n,3)} − {=comb(k,3)} = {x}."])),
      K({ n: { min: 2, max: 7 }, x: "comb(n + 2, 2)", d1: "n + 1", d2: "2 * (n + 1)", d3: "comb(n + 1, 2)", d4: "(n + 1) * (n + 1)" }, ["d4 != x", "d2 != x"],
        T("Şekildeki ABC üçgeninde A köşesinden BC kenarına {n} doğru parçası çizilmiştir. Şekilde toplam kaç üçgen vardır?",
          "In triangle ABC, {n} segments are drawn from corner A to side BC. How many triangles are there in the figure altogether?",
          "Im Dreieck ABC sind von der Ecke A aus {n} Strecken zur Seite BC gezeichnet. Wie viele Dreiecke gibt es insgesamt in der Figur?"),
        S(["Her üçgenin tepesi A'dır; tabanı BC üzerindeki iki noktayla belirlenir.", "BC üzerinde B, C ve {n} iç nokta: toplam {=n+2} nokta.", "Üçgen sayısı = C({=n+2}, 2) = {x}."],
          ["Every triangle has its top at A; its base is fixed by two points on BC.", "On BC: B, C and {n} inner points, {=n+2} points in all.", "Triangles = C({=n+2}, 2) = {x}."],
          ["Jedes Dreieck hat seine Spitze in A; die Grundseite wird durch zwei Punkte auf BC bestimmt.", "Auf BC: B, C und {n} innere Punkte, zusammen {=n+2}.", "Dreiecke = C({=n+2}, 2) = {x}."])),
      K({ n: { min: 5, max: 12 }, x: "comb(n, 2)", d1: "n * (n - 1)", d2: "comb(n, 3)", d3: "comb(n, 2) - n", d4: "2 * n" }, ["d4 != x", "d3 != d4"],
        T("Şekildeki çemberin üzerindeki {n} noktanın her ikisi bir kirişle birleştirilecektir. Kaç kiriş çizilir?",
          "Every two of the {n} points on the circle are joined by a chord. How many chords are drawn?",
          "Je zwei der {n} Punkte auf dem Kreis werden durch eine Sehne verbunden. Wie viele Sehnen werden gezeichnet?"),
        S(["Her kiriş iki noktayla belirlenir; sıra önemli değildir.", "İki nokta seçimi: C({n}, 2).", "Kiriş sayısı = {=n*(n-1)} / 2 = {x}."],
          ["Each chord is fixed by two points; order does not matter.", "Choosing two points: C({n}, 2).", "Chords = {=n*(n-1)} / 2 = {x}."],
          ["Jede Sehne ist durch zwei Punkte bestimmt; die Reihenfolge zählt nicht.", "Zwei Punkte wählen: C({n}, 2).", "Sehnen = {=n*(n-1)} / 2 = {x}."])),
    ],
  });

  // ---------- 3) Tekerlek turu ----------
  add({
    id: "mat-10-tekerlek-tur", topic: "mat-geometri", level: 2,
    ...K({ r: { min: 10, max: 40 }, n: { min: 2, max: 20 }, x: "6 * r * n", d1: "3 * r * n", d2: "12 * r * n", d3: "6 * r + n", d4: "6 * r * n + 6 * r" }, [],
      T("Şekildeki tekerleğin yarıçapı {r} cm'dir. Tekerlek kaymadan {n} tam tur dönerse kaç santimetre yol alır? (π = 3 alınız.)",
        "The wheel has a radius of {r} cm. How many centimetres does it travel when it rolls {n} full turns without slipping? (π = 3)",
        "Das Rad hat den Radius {r} cm. Wie viele Zentimeter legt es zurück, wenn es {n} volle Umdrehungen ohne Rutschen rollt? (π = 3)"),
      S(["Bir turda tekerlek çevresi kadar yol alınır: 2 · π · {r} = {=6*r} cm.", "{n} turda: {=6*r} · {n}.", "Yol = {x} cm."],
        ["In one turn the wheel travels its circumference: 2 · π · {r} = {=6*r} cm.", "In {n} turns: {=6*r} · {n}.", "Distance = {x} cm."],
        ["Bei einer Umdrehung legt das Rad seinen Umfang zurück: 2 · π · {r} = {=6*r} cm.", "Bei {n} Umdrehungen: {=6*r} · {n}.", "Strecke = {x} cm."]), { unit: "cm" }),
    // Kurgular: turdan yol, yoldan tur, iki tekerlek aynı yolda, yoldan yarıçap, çemberin çevresinde yuvarlanma
    scenarios: [
      {},
      K({ r: { values: [10, 15, 20, 25, 30, 40, 50] }, n: { min: 10, max: 100 }, D: "6 * r * n / 100", x: "n", d1: "n * 2", d2: "D", d3: "n + 10", d4: "n / 2" }, ["(6 * r * n) % 100 == 0", "d4 != d2"],
        T("Şekildeki tekerleğin yarıçapı {r} cm'dir. Tekerlek kaymadan yuvarlanarak {D} m yol alıyor. Tekerlek kaç tam tur dönmüştür? (π = 3 alınız.)",
          "The wheel has a radius of {r} cm. It rolls {D} m without slipping. How many full turns has it made? (π = 3)",
          "Das Rad hat den Radius {r} cm. Es rollt {D} m ohne Rutschen. Wie viele volle Umdrehungen hat es gemacht? (π = 3)"),
        S(["Bir tur: 2 · π · {r} = {=6*r} cm.", "Yol: {D} m = {=100*D} cm.", "Tur sayısı = {=100*D} ÷ {=6*r} = {x}."],
          ["One turn: 2 · π · {r} = {=6*r} cm.", "Distance: {D} m = {=100*D} cm.", "Turns = {=100*D} ÷ {=6*r} = {x}."],
          ["Eine Umdrehung: 2 · π · {r} = {=6*r} cm.", "Strecke: {D} m = {=100*D} cm.", "Umdrehungen = {=100*D} ÷ {=6*r} = {x}."])),
      K({ r1: { min: 20, max: 40 }, r2: { min: 10, max: 30 }, n1: { min: 3, max: 30 }, n2: "n1 * r1 / r2", x: "n2", d1: "n1 * r2 / r1", d2: "n1 + r1 - r2", d3: "n1", d4: "n2 + 1" }, ["(n1 * r1) % r2 == 0", "r1 > r2", "d1 != d2"],
        T("Şekildeki arabada ön tekerleğin yarıçapı {r1} cm, arka tekerleğinki {r2} cm'dir. Araba belli bir yol boyunca ilerlerken ön tekerlek {n1} tur atıyor. Aynı yolda arka tekerlek kaç tur atar?",
          "On this cart the front wheel has radius {r1} cm and the back wheel {r2} cm. Over some distance the front wheel turns {n1} times. How many times does the back wheel turn over the same distance?",
          "Bei diesem Wagen hat das Vorderrad den Radius {r1} cm, das Hinterrad {r2} cm. Auf einer Strecke dreht sich das Vorderrad {n1}-mal. Wie oft dreht sich das Hinterrad auf derselben Strecke?"),
        S(["İki tekerlek aynı yolu alır: tur · çevre eşittir.", "{n1} · 2π · {r1} = n · 2π · {r2} ⇒ n = {n1} · {r1} ÷ {r2}.", "n = {x}."],
          ["Both wheels cover the same distance: turns · circumference are equal.", "{n1} · 2π · {r1} = n · 2π · {r2} ⇒ n = {n1} · {r1} ÷ {r2}.", "n = {x}."],
          ["Beide Räder legen dieselbe Strecke zurück: Umdrehungen · Umfang sind gleich.", "{n1} · 2π · {r1} = n · 2π · {r2} ⇒ n = {n1} · {r1} ÷ {r2}.", "n = {x}."])),
      K({ r: { min: 5, max: 40 }, n: { min: 2, max: 12 }, D: "6 * r * n", x: "r", d1: "D / n", d2: "D / (3 * n)", d3: "3 * r", d4: "r + n" }, [],
        T("Şekildeki tekerlek kaymadan {n} tam tur dönerek {D} cm yol alıyor. Tekerleğin yarıçapı kaç cm'dir? (π = 3 alınız.)",
          "The wheel rolls {n} full turns without slipping and travels {D} cm. What is its radius in cm? (π = 3)",
          "Das Rad rollt {n} volle Umdrehungen ohne Rutschen und legt {D} cm zurück. Wie groß ist sein Radius in cm? (π = 3)"),
        S(["Bir turdaki yol (çevre): {D} ÷ {n} = {=D/n} cm.", "Çevre = 2 · π · r = 6r.", "6r = {=D/n} ⇒ r = {x} cm."],
          ["Distance per turn (circumference): {D} ÷ {n} = {=D/n} cm.", "Circumference = 2 · π · r = 6r.", "6r = {=D/n} ⇒ r = {x} cm."],
          ["Strecke pro Umdrehung (Umfang): {D} ÷ {n} = {=D/n} cm.", "Umfang = 2 · π · r = 6r.", "6r = {=D/n} ⇒ r = {x} cm."]), { unit: "cm" }),
      K({ r: { min: 2, max: 8 }, j: { min: 1, max: 6 }, R: "j * r", x: "j + 1", d1: "j", d2: "j + 2", d3: "2 * j", d4: "j - 1" }, ["d4 > 0", "d3 != x"],
        T("Şekilde yarıçapı {r} cm olan bir para, yarıçapı {R} cm olan sabit bir paranın çevresinde kaymadan yuvarlanarak bir kez dolaşıyor ve başladığı yere dönüyor. Bu sırada yuvarlanan para kendi etrafında kaç tur döner?",
          "A coin of radius {r} cm rolls without slipping once around a fixed coin of radius {R} cm and returns to its start. How many times does the rolling coin turn about its own centre?",
          "Eine Münze mit Radius {r} cm rollt ohne Rutschen einmal um eine feste Münze mit Radius {R} cm herum und kehrt zum Start zurück. Wie oft dreht sie sich dabei um ihren eigenen Mittelpunkt?"),
        S(["Yuvarlanan paranın merkezi, yarıçapı {R} + {r} = {=R+r} cm olan çember üzerinde gider.", "Merkezin aldığı yol 2π · {=R+r}; her tur için 2π · {r} gerekir.", "Tur sayısı = {=R+r} ÷ {r} = {x}."],
          ["The centre of the rolling coin moves on a circle of radius {R} + {r} = {=R+r} cm.", "The centre travels 2π · {=R+r}; each turn needs 2π · {r}.", "Turns = {=R+r} ÷ {r} = {x}."],
          ["Der Mittelpunkt der rollenden Münze läuft auf einem Kreis mit Radius {R} + {r} = {=R+r} cm.", "Er legt 2π · {=R+r} zurück; jede Umdrehung braucht 2π · {r}.", "Umdrehungen = {=R+r} ÷ {r} = {x}."])),
    ],
  });
})();
