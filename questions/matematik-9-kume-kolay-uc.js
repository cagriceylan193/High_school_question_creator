// MATEMATİK · 9. sınıf (Maarif MAT.9.1 sayılar: gerçek sayı aralıkları ve küme gösterimi; birleşim, kesişim,
// fark ve tümleme), kolay düzey: Venn şemasıyla çözülen anket problemleri; aralıkların birleşim, fark, kesişim ve
// tümleyen uzunlukları; bölünebilme özelliğiyle tanımlanan kümelerde işlemler (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-kume-kolay-uc.js kişileri ve sayıları tek tek listeleyip sayar,
// aralıkları ince adımlarla tarayarak uzunluk ölçer.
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
  const venn = (f, adA, adB, sA, sAB, sB, sD, not) => {
    const s = f.svg(310, not ? 200 : 184);
    s.add(f.rect(20, 14, 270, 150, "thin"), f.circle(120, 90, 62, "liq"), f.circle(190, 90, 62, "liq2"), f.circle(120, 90, 62, "thin"), f.circle(190, 90, 62, "thin"));
    s.add(f.text(90, 36, adA, { size: 12, cls: "b", halo: true }), f.text(220, 36, adB, { size: 12, cls: "b", halo: true }), f.text(95, 95, String(sA), { size: 13, cls: "b", halo: true }), f.text(155, 95, String(sAB), { size: 13, cls: "b", halo: true }), f.text(215, 95, String(sB), { size: 13, cls: "b", halo: true }), f.text(272, 156, String(sD), { size: 13, cls: "b", halo: true }));
    if (not) s.add(f.text(155, 192, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sayı doğrusunda aralıklar: [p, q, solAcik, sagAcik, ad]
  const araliklar = (f, a, b, L, not) => {
    const s = f.svg(310, 70 + 30 * L.length + (not ? 18 : 0)), X = (v) => 25 + ((v - a) / (b - a)) * 260, Y = 40 + 30 * L.length;
    s.add(f.arrow(15, Y, 297, Y));
    const adim = Math.max(1, Math.ceil((b - a) / 8));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 4, X(v), Y + 4, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 18, f.n(v), { size: 10 })); }
    L.forEach(([p, q, ap, aq, ad], i) => {
      const y = 26 + 30 * i;
      s.add(f.line(X(p), y, X(q), y, "plot"), f.line(X(p), y, X(p), Y, "dash"), f.line(X(q), y, X(q), Y, "dash"));
      s.add(f.circle(X(p), y, 4, ap ? "obj" : "dot"), f.circle(X(q), y, 4, aq ? "obj" : "dot"));
      s.add(f.text(X(p) - 10, y + 4, ad, { size: 12, cls: "b", a: "end", halo: true }));
    });
    if (not) s.add(f.text(155, Y + 36, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-kume-problem-kolay": [
      (v, f) => venn(f, L(f, "satranç", "chess", "Schach"), L(f, "yüzme", "swimming", "Schwimmen"), "", "?", "", v.n0, L(f, "toplam " + v.N + " öğrenci", "total " + v.N + " students", "insgesamt " + v.N + " Lernende")),
      (v, f) => venn(f, L(f, "kitap", "book", "Buch"), L(f, "film", "film", "Film"), "?", "", "", v.n0, L(f, "toplam " + v.N + " kişi", "total " + v.N + " people", "insgesamt " + v.N + " Personen")),
      (v, f) => venn(f, L(f, "otobüs", "bus", "Bus"), L(f, "metro", "metro", "U-Bahn"), "", v.ab, "", "?", L(f, "toplam " + v.N + " çalışan", "total " + v.N + " employees", "insgesamt " + v.N + " Beschäftigte")),
      (v, f) => venn(f, L(f, "elma", "apple", "Apfel"), L(f, "armut", "pear", "Birne"), "", v.ab, "", "", L(f, "elma: " + v.a + ", armut: " + v.b, "apple: " + v.a + ", pear: " + v.b, "Apfel: " + v.a + ", Birne: " + v.b)),
      (v, f) => venn(f, "A", "B", "", v.ab, "", "", "s(A ∪ B) = " + v.U + ",  s(A) = 2 · s(B)"),
    ],
    "mat-9-aralik-uzunluk-kolay": [
      (v, f) => araliklar(f, v.a - 1, v.d + 1, [[v.a, v.b, 0, 0, "A"], [v.c, v.d, 0, 0, "B"]], L(f, "km", "km", "km")),
      (v, f) => araliklar(f, v.a - 1, v.d + 1, [[v.a, v.b, 0, 1, "A"], [v.c, v.d, 0, 0, "B"]], L(f, "saat", "hour", "Uhr")),
      (v, f) => kutu(f, [v.p + " ≤ 2x + " + v.k + " ≤ " + v.q]),
      (v, f) => araliklar(f, -v.m - 1, v.m + 1, [[-v.m, v.m, 0, 0, "E"], [v.p, v.q, 1, 1, "A"]], "°C"),
      (v, f) => araliklar(f, v.a - 1, v.d + 1, [[v.a, v.b, 1, 0, "A"], [v.c, v.d, 0, 1, "B"]]),
    ],
    "mat-9-kume-islem-kolay": [
      (v, f) => kutu(f, [L(f, "biletler: 1, 2, …, " + v.n, "tickets: 1, 2, …, " + v.n, "Karten: 1, 2, …, " + v.n), L(f, "hediye: " + v.p + " ile bölünen numaralar", "gift: divisible by " + v.p, "Geschenk: durch " + v.p + " teilbar"), L(f, "indirim: " + v.q + " ile bölünen numaralar", "discount: divisible by " + v.q, "Rabatt: durch " + v.q + " teilbar")]),
      (v, f) => kutu(f, [L(f, "göğüs numaraları: 1, 2, …, " + v.n, "bib numbers: 1, 2, …, " + v.n, "Startnummern: 1, 2, …, " + v.n), L(f, "su şişesi: çift numaralar", "water bottle: even numbers", "Wasserflasche: gerade Nummern"), L(f, "şapka: " + v.q + " ile bölünen numaralar", "cap: divisible by " + v.q, "Mütze: durch " + v.q + " teilbar")]),
      (v, f) => kutu(f, [L(f, v.n + " numaralı dolap", v.n + " numbered lockers", v.n + " nummerierte Schränke"), L(f, "mavi: " + v.p + " ile bölünen numaralar", "blue: numbers divisible by " + v.p, "blau: durch " + v.p + " teilbare Nummern"), L(f, "etiketli: " + v.q + " ile bölünen numaralar", "labelled: numbers divisible by " + v.q, "beschriftet: durch " + v.q + " teilbare Nummern")]),
      (v, f) => kutu(f, [L(f, "daireler: 1, 2, …, " + v.n, "flats: 1, 2, …, " + v.n, "Wohnungen: 1, 2, …, " + v.n), L(f, "gazete: " + v.p + " ile bölünen numaralar", "newspaper: divisible by " + v.p, "Zeitung: durch " + v.p + " teilbar"), L(f, "ekmek: " + v.q + " ile bölünen numaralar", "bread: divisible by " + v.q, "Brot: durch " + v.q + " teilbar")]),
      (v, f) => kutu(f, ["E: 1, 2, 3, …, " + v.n, "A ∩ B", L(f, "A: " + v.p + " ile, B: " + v.q + " ile bölünenler", "A: multiples of " + v.p + ", B: of " + v.q, "A: Vielfache von " + v.p + ", B: von " + v.q)]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Venn şemasıyla anket problemleri ----------
  add({
    id: "mat-9-kume-problem-kolay", topic: "mat-kumeler", level: 1,
    ...K({ ab: { min: 2, max: 10 }, oa: { min: 3, max: 15 }, ob: { min: 3, max: 15 }, n0: { min: 1, max: 8 }, a: "oa + ab", b: "ob + ab", N: "oa + ob + ab + n0", x: "ab", d1: "oa", d2: "ab + n0", d3: "ob", d4: "a + b - ab" }, [],
      T("Bir okulda {N} öğrenciye satranç ve yüzme kulüplerinden hangisine katıldıkları soruluyor. {a} öğrenci satranca, {b} öğrenci yüzmeye katıldığını; {n0} öğrenci hiçbirine katılmadığını söylüyor (şekil). İki kulübe de katılan kaç öğrenci vardır?",
        "{N} students at a school are asked which of the chess and swimming clubs they attend. {a} say chess, {b} say swimming, and {n0} attend neither (figure). How many students attend both clubs?",
        "{N} Lernende einer Schule werden gefragt, ob sie die Schach- oder die Schwimm-AG besuchen. {a} nennen Schach, {b} Schwimmen, {n0} keine von beiden (Abbildung). Wie viele besuchen beide AGs?"),
      S(["En az bir kulübe katılanlar {N} − {n0} = {=N-n0} öğrencidir.", "s(S ∪ Y) = s(S) + s(Y) − s(S ∩ Y), yani {=N-n0} = {a} + {b} − s(S ∩ Y).", "s(S ∩ Y) = {=a+b} − {=N-n0} = {x}."],
        ["{N} − {n0} = {=N-n0} students attend at least one club.", "s(S ∪ Y) = s(S) + s(Y) − s(S ∩ Y), so {=N-n0} = {a} + {b} − s(S ∩ Y).", "s(S ∩ Y) = {=a+b} − {=N-n0} = {x}."],
        ["Mindestens eine AG besuchen {N} − {n0} = {=N-n0} Lernende.", "s(S ∪ Y) = s(S) + s(Y) − s(S ∩ Y), also {=N-n0} = {a} + {b} − s(S ∩ Y).", "s(S ∩ Y) = {=a+b} − {=N-n0} = {x}."])),
    // Kurgular: iki kulübe birden katılanlar, yalnız birini yapanlar, hiçbirini kullanmayanlar, en az birini alanlar, eleman sayıları arasındaki orandan küme büyüklüğü
    scenarios: [
      {},
      K({ ab: { min: 2, max: 10 }, oa: { min: 3, max: 20 }, ob: { min: 3, max: 15 }, n0: { min: 1, max: 10 }, b: "ob + ab", N: "oa + ob + ab + n0", x: "oa", d1: "N - b", d2: "N - n0", d3: "b - n0", d4: "oa + ab" }, [],
        T("Bir sitede {N} kişiye geçen ay kitap okuyup okumadıkları ve film izleyip izlemedikleri soruluyor. {b} kişi film izlediğini, {n0} kişi ikisini de yapmadığını söylüyor (şekil). Film izlemeyip yalnız kitap okuyan kaç kişi vardır?",
          "{N} residents are asked whether they read a book and whether they watched a film last month. {b} watched a film and {n0} did neither (figure). How many only read a book and watched no film?",
          "{N} Bewohner werden gefragt, ob sie im letzten Monat ein Buch gelesen und ob sie einen Film gesehen haben. {b} sahen einen Film, {n0} taten keins von beiden (Abbildung). Wie viele lasen nur ein Buch und sahen keinen Film?"),
        S(["Film izleyen {b} kişi ve hiçbirini yapmayan {n0} kişi bu bölgenin dışındadır.", "Yalnız kitap okuyanlar {N} − {b} − {n0} kişidir.", "Bu sayı {x}."],
          ["The {b} film watchers and the {n0} who did neither are outside this region.", "Only-readers: {N} − {b} − {n0}.", "That is {x}."],
          ["Die {b} Filmschauenden und die {n0}, die keins taten, liegen außerhalb dieses Bereichs.", "Nur-Lesende: {N} − {b} − {n0}.", "Das sind {x}."])),
      K({ ab: { min: 2, max: 12 }, oa: { min: 5, max: 30 }, ob: { min: 5, max: 30 }, n0: { min: 2, max: 20 }, a: "oa + ab", b: "ob + ab", N: "oa + ob + ab + n0", x: "n0", d1: "N - a - b", d2: "n0 + ab", d3: "N - a", d4: "N - b" }, [],
        T("Bir şirketin {N} çalışanından {a} kişi işe otobüsle, {b} kişi metroyla geliyor; {ab} kişi ikisini de kullanıyor (şekil). İkisini de kullanmayan kaç çalışan vardır?",
          "Of a company's {N} employees, {a} come to work by bus and {b} by metro; {ab} use both (figure). How many employees use neither?",
          "Von {N} Beschäftigten einer Firma kommen {a} mit dem Bus und {b} mit der U-Bahn; {ab} nutzen beides (Abbildung). Wie viele nutzen keins von beiden?"),
        S(["En az birini kullananlar {a} + {b} − {ab} = {=a+b-ab} kişidir.", "Kalanlar ikisini de kullanmaz: {N} − {=a+b-ab}.", "Bu sayı {x}."],
          ["At least one is used by {a} + {b} − {ab} = {=a+b-ab} people.", "The rest use neither: {N} − {=a+b-ab}.", "That is {x}."],
          ["Mindestens eins nutzen {a} + {b} − {ab} = {=a+b-ab}.", "Der Rest nutzt keins: {N} − {=a+b-ab}.", "Das sind {x}."])),
      K({ ab: { min: 2, max: 12 }, oa: { min: 3, max: 25 }, ob: { min: 3, max: 25 }, a: "oa + ab", b: "ob + ab", x: "a + b - ab", d1: "a + b", d2: "a + b - 2 * ab", d3: "oa", d4: "ab" }, [],
        T("Bir pazarda elma alan {a}, armut alan {b} müşteri vardır; {ab} müşteri ikisini de almıştır (şekil). Bu iki meyveden en az birini alan kaç müşteri vardır?",
          "At a market, {a} customers bought apples and {b} bought pears; {ab} bought both (figure). How many customers bought at least one of the two fruits?",
          "Auf einem Markt kauften {a} Kunden Äpfel und {b} Birnen; {ab} kauften beides (Abbildung). Wie viele kauften mindestens eine der beiden Obstsorten?"),
        S(["İkisini de alanlar hem elma hem armut sayısında yer alır.", "s(E ∪ A) = {a} + {b} − {ab}.", "= {x}."],
          ["Those who bought both are counted among both apples and pears.", "s(E ∪ A) = {a} + {b} − {ab}.", "= {x}."],
          ["Wer beides kaufte, zählt bei Äpfeln und bei Birnen.", "s(E ∪ A) = {a} + {b} − {ab}.", "= {x}."])),
      K({ b: { min: 4, max: 15 }, ab: { min: 1, max: 14 }, a: "2 * b", U: "a + b - ab", x: "b", d1: "a", d2: "b + ab", d3: "U - ab", d4: "U - b" }, ["ab < b"],
        T("A ve B kümeleri için s(A ∪ B) = {U}, s(A ∩ B) = {ab} ve s(A) = 2 · s(B) olduğu biliniyor (şekil). s(B) kaçtır?",
          "For sets A and B we know s(A ∪ B) = {U}, s(A ∩ B) = {ab} and s(A) = 2 · s(B) (figure). What is s(B)?",
          "Für die Mengen A und B gilt s(A ∪ B) = {U}, s(A ∩ B) = {ab} und s(A) = 2 · s(B) (Abbildung). Wie groß ist s(B)?"),
        S(["s(B) = t olsun; s(A) = 2t.", "{U} = 2t + t − {ab}, yani 3t = {=U+ab}.", "t = {x}."],
          ["Let s(B) = t; then s(A) = 2t.", "{U} = 2t + t − {ab}, so 3t = {=U+ab}.", "t = {x}."],
          ["Sei s(B) = t; dann s(A) = 2t.", "{U} = 2t + t − {ab}, also 3t = {=U+ab}.", "t = {x}."])),
    ],
  });

  // ---------- 2) Aralıkların uzunlukları ----------
  add({
    id: "mat-9-aralik-uzunluk-kolay", topic: "mat-kumeler", level: 1,
    ...K({ a: { min: 0, max: 6 }, w1: { min: 3, max: 8 }, e: { min: 1, max: 7 }, g: { min: 1, max: 6 }, b: "a + w1", c: "a + e", d: "b + g", x: "d - a", d1: "(b - a) + (d - c)", d2: "b - c", d3: "d - c", d4: "b - a" }, ["e < w1"],
      T("Bir yolun A = [{a}, {b}] km aralığını bir ekip, B = [{c}, {d}] km aralığını başka bir ekip asfaltlıyor (şekil). Yolun asfaltlanan kısmı A ∪ B olduğuna göre bu kısmın uzunluğu kaç km'dir?",
        "One crew paves the part A = [{a}, {b}] km of a road and another crew the part B = [{c}, {d}] km (figure). The paved part is A ∪ B. How many km long is it?",
        "Ein Trupp asphaltiert den Abschnitt A = [{a}, {b}] km einer Straße, ein anderer den Abschnitt B = [{c}, {d}] km (Abbildung). Der asphaltierte Teil ist A ∪ B. Wie viele km lang ist er?"),
      S(["{c} sayısı A aralığının içinde olduğundan iki aralık örtüşür.", "A ∪ B = [{a}, {d}].", "Uzunluk {d} − {a} = {x} km."],
        ["{c} lies inside A, so the two intervals overlap.", "A ∪ B = [{a}, {d}].", "The length is {d} − {a} = {x} km."],
        ["{c} liegt in A, also überlappen sich die Intervalle.", "A ∪ B = [{a}, {d}].", "Die Länge ist {d} − {a} = {x} km."])),
    // Kurgular: örtüşen aralıkların birleşim uzunluğu, iki zaman aralığının farkı, eşitsizliğin çözüm aralığının uzunluğu, evrensel aralıkta tümleyenin uzunluğu, kesişim aralığının uç noktaları
    scenarios: [
      {},
      K({ a: { min: 8, max: 10 }, w1: { min: 4, max: 8 }, e: { min: 1, max: 7 }, g: { min: 1, max: 4 }, b: "a + w1", c: "a + e", d: "b + g", x: "c - a", d1: "b - a", d2: "b - c", d3: "d - b", d4: "d - a" }, ["e < w1"],
        T("Bir kütüphanede A = [{a}, {b}) saat aralığı okuma salonunun, B = [{c}, {d}] saat aralığı bilgisayar salonunun açık olduğu zamandır (şekil). Yalnız okuma salonunun açık olduğu zaman A − B kümesidir. Bu zaman kaç saattir?",
          "In a library, the reading room is open during A = [{a}, {b}) o'clock and the computer room during B = [{c}, {d}] o'clock (figure). The time when only the reading room is open is A − B. How many hours is it?",
          "In einer Bibliothek ist der Lesesaal in A = [{a}, {b}) Uhr und der Computerraum in B = [{c}, {d}] Uhr geöffnet (Abbildung). Die Zeit, in der nur der Lesesaal offen ist, ist A − B. Wie viele Stunden sind das?"),
        S(["B aralığı {c} saatinde başlar ve A aralığının sonuna kadar sürer.", "A − B = [{a}, {c}).", "Uzunluk {c} − {a} = {x} saat."],
          ["B starts at {c} and lasts past the end of A.", "A − B = [{a}, {c}).", "The length is {c} − {a} = {x} hours."],
          ["B beginnt um {c} Uhr und reicht über das Ende von A hinaus.", "A − B = [{a}, {c}).", "Die Länge ist {c} − {a} = {x} Stunden."])),
      K({ k: { min: 1, max: 9 }, u: { min: 1, max: 10 }, w: { min: 2, max: 10 }, p: "2 * u + k", q: "p + 2 * w", x: "w", d1: "2 * w", d2: "u + w", d3: "u", d4: "w + 1" }, [],
        T("{p} ≤ 2x + {k} ≤ {q} eşitsizliğinin çözüm kümesi kapalı bir aralıktır (şekil). Bu aralığın uzunluğu kaçtır?",
          "The solution set of {p} ≤ 2x + {k} ≤ {q} is a closed interval (figure). How long is this interval?",
          "Die Lösungsmenge von {p} ≤ 2x + {k} ≤ {q} ist ein abgeschlossenes Intervall (Abbildung). Wie lang ist es?"),
        S(["Her taraftan {k} çıkarılır: {=p-k} ≤ 2x ≤ {=q-k}.", "2 ile bölünür: {u} ≤ x ≤ {=u+w}.", "Uzunluk {=u+w} − {u} = {x}."],
          ["Subtract {k} everywhere: {=p-k} ≤ 2x ≤ {=q-k}.", "Divide by 2: {u} ≤ x ≤ {=u+w}.", "Length {=u+w} − {u} = {x}."],
          ["Überall {k} abziehen: {=p-k} ≤ 2x ≤ {=q-k}.", "Durch 2 teilen: {u} ≤ x ≤ {=u+w}.", "Länge {=u+w} − {u} = {x}."])),
      K({ m: { min: 5, max: 15 }, p: { min: -9, max: 5 }, w: { min: 2, max: 10 }, q: "p + w", x: "2 * m - w", d1: "w", d2: "2 * m", d3: "m - w", d4: "m + w" }, ["p > 0 - m", "q < m"],
        T("Bir ilacın zarar görmeden saklanabildiği sıcaklıklar E = [{=-m}, {m}] °C aralığıdır. A = ({p}, {q}) °C aralığı ilacın en uygun saklama sıcaklıklarıdır (şekil). A kümesinin E kümesine göre tümleyeninin toplam uzunluğu kaç °C'dir?",
          "A medicine can be stored safely at temperatures in E = [{=-m}, {m}] °C. The ideal storage range is A = ({p}, {q}) °C (figure). What is the total length, in °C, of the complement of A in E?",
          "Ein Medikament kann bei Temperaturen in E = [{=-m}, {m}] °C sicher gelagert werden. Der ideale Bereich ist A = ({p}, {q}) °C (Abbildung). Wie groß ist die Gesamtlänge des Komplements von A in E in °C?"),
        S(["E aralığının uzunluğu {m} − ({=-m}) = {=2*m}.", "A aralığının uzunluğu {q} − ({p}) = {w}.", "Tümleyenin uzunluğu {=2*m} − {w} = {x}."],
          ["E has length {m} − ({=-m}) = {=2*m}.", "A has length {q} − ({p}) = {w}.", "The complement has length {=2*m} − {w} = {x}."],
          ["E hat die Länge {m} − ({=-m}) = {=2*m}.", "A hat die Länge {q} − ({p}) = {w}.", "Das Komplement hat die Länge {=2*m} − {w} = {x}."])),
      K({ a: { min: -6, max: 4 }, w1: { min: 3, max: 8 }, e: { min: 1, max: 7 }, g: { min: 1, max: 6 }, b: "a + w1", c: "a + e", d: "b + g", x: "b + c", d1: "a + d", d2: "b - c", d3: "a + b", d4: "c + d" }, ["e < w1"],
        T("Sayı doğrusunda A = ({a}, {b}] ve B = [{c}, {d}) aralıkları gösterilmiştir (şekil). A ∩ B aralığının uç noktalarının toplamı kaçtır?",
          "The number line shows A = ({a}, {b}] and B = [{c}, {d}) (figure). What is the sum of the endpoints of A ∩ B?",
          "Die Zahlengerade zeigt A = ({a}, {b}] und B = [{c}, {d}) (Abbildung). Wie groß ist die Summe der Endpunkte von A ∩ B?"),
        S(["İki aralığın ortak kısmı {c} ile {b} arasındadır.", "A ∩ B = [{c}, {b}].", "Uç noktaların toplamı {c} + {b} = {x}."],
          ["The intervals share the part between {c} and {b}.", "A ∩ B = [{c}, {b}].", "The endpoints add up to {c} + {b} = {x}."],
          ["Gemeinsam ist der Teil zwischen {c} und {b}.", "A ∩ B = [{c}, {b}].", "Die Endpunkte ergeben {c} + {b} = {x}."])),
    ],
  });

  // ---------- 3) Bölünebilmeyle tanımlanan kümeler ----------
  add({
    id: "mat-9-kume-islem-kolay", topic: "mat-kumeler", level: 1,
    ...K({ jo: { min: 1, max: 5 }, p: "pick(jo, 2, 2, 3, 3, 2)", q: "pick(jo, 3, 5, 4, 5, 7)", n: { min: 20, max: 60 }, x: "floor(n / (p * q))", d1: "floor(n / p)", d2: "floor(n / q)", d3: "floor(n / p) + floor(n / q)", d4: "x + 1" }, [],
      T("Bir festivalde 1'den {n} sayısına kadar numaralı {n} bilet satılıyor. Numarası {p} ile bölünen biletler hediye, {q} ile bölünen biletler indirim kazanıyor (şekil). Hem hediye hem indirim kazanan kaç bilet vardır?",
        "A festival sells {n} tickets numbered 1 to {n}. Tickets whose number is divisible by {p} win a gift, and those divisible by {q} win a discount (figure). How many tickets win both?",
        "Ein Festival verkauft {n} Karten mit den Nummern 1 bis {n}. Karten mit durch {p} teilbarer Nummer gewinnen ein Geschenk, solche mit durch {q} teilbarer Nummer einen Rabatt (Abbildung). Wie viele Karten gewinnen beides?"),
      S(["Hem {p} hem {q} ile bölünen sayılar {=p*q} ile bölünür.", "1'den {n} sayısına kadar {=p*q} ile bölünen sayılar {=p*q}, {=2*p*q}, … biçimindedir.", "Bunların sayısı {x}."],
        ["Numbers divisible by both {p} and {q} are divisible by {=p*q}.", "From 1 to {n} these are {=p*q}, {=2*p*q}, ….", "There are {x} of them."],
        ["Durch {p} und {q} teilbare Zahlen sind durch {=p*q} teilbar.", "Von 1 bis {n} sind das {=p*q}, {=2*p*q}, ….", "Das sind {x}."])),
    // Kurgular: hediye ve indirim kazanan biletler (kesişim), su şişesi ya da şapka alan koşucular (birleşim), boyalı ve etiketli dolaplar (fark), hiçbir şey bırakılmayan daireler (birleşimin tümleyeni), kesişimin elemanları toplamı
    scenarios: [
      {},
      K({ jo: { min: 1, max: 3 }, q: "pick(jo, 3, 5, 7)", n: { min: 20, max: 60 }, x: "floor(n / 2) + floor(n / q) - floor(n / (2 * q))", d1: "floor(n / 2) + floor(n / q)", d2: "n - x", d3: "floor(n / (2 * q))", d4: "x + 1" }, [],
        T("Bir koşuya katılan {n} koşucuya 1'den {n} sayısına kadar göğüs numarası veriliyor. Çift numaralı koşucular su şişesi, numarası {q} ile bölünen koşucular şapka alıyor (şekil). Su şişesi ya da şapkadan en az birini alan kaç koşucu vardır?",
          "{n} runners get bib numbers 1 to {n}. Runners with an even number get a water bottle, and those whose number is divisible by {q} get a cap (figure). How many runners get at least one of the two?",
          "{n} Läufer bekommen die Startnummern 1 bis {n}. Gerade Nummern bekommen eine Wasserflasche, durch {q} teilbare Nummern eine Mütze (Abbildung). Wie viele bekommen mindestens eins von beiden?"),
        S(["s(A) = {=floor(n/2)}, s(B) = {=floor(n/q)}.", "A ∩ B, {=2*q} ile bölünenlerdir: s(A ∩ B) = {=floor(n/(2*q))}.", "s(A ∪ B) = {=floor(n/2)} + {=floor(n/q)} − {=floor(n/(2*q))} = {x}."],
          ["s(A) = {=floor(n/2)}, s(B) = {=floor(n/q)}.", "A ∩ B is the multiples of {=2*q}: s(A ∩ B) = {=floor(n/(2*q))}.", "s(A ∪ B) = {=floor(n/2)} + {=floor(n/q)} − {=floor(n/(2*q))} = {x}."],
          ["s(A) = {=floor(n/2)}, s(B) = {=floor(n/q)}.", "A ∩ B sind die Vielfachen von {=2*q}: s(A ∩ B) = {=floor(n/(2*q))}.", "s(A ∪ B) = {=floor(n/2)} + {=floor(n/q)} − {=floor(n/(2*q))} = {x}."])),
      K({ jo: { min: 1, max: 5 }, p: "pick(jo, 2, 2, 3, 3, 2)", q: "pick(jo, 3, 5, 4, 5, 7)", n: { min: 20, max: 60 }, x: "floor(n / p) - floor(n / (p * q))", d1: "floor(n / p)", d2: "floor(n / q) - floor(n / (p * q))", d3: "floor(n / (p * q))", d4: "x + 1" }, [],
        T("Bir okulda 1'den {n} sayısına kadar numaralanmış {n} dolap vardır. Numarası {p} ile bölünen dolaplar maviye boyanmış, numarası {q} ile bölünen dolaplara etiket yapıştırılmıştır (şekil). Mavi olup etiketi olmayan kaç dolap vardır?",
          "A school has {n} lockers numbered 1 to {n}. Lockers whose number is divisible by {p} are painted blue, and those divisible by {q} get a label (figure). How many lockers are blue but have no label?",
          "Eine Schule hat {n} Schränke mit den Nummern 1 bis {n}. Schränke mit durch {p} teilbarer Nummer sind blau, solche mit durch {q} teilbarer Nummer bekommen ein Etikett (Abbildung). Wie viele blaue Schränke haben kein Etikett?"),
        S(["Mavi dolaplar A, etiketli dolaplar B kümesidir; istenen s(A − B).", "{p} ile bölünen numaralar {=floor(n/p)}, hem {p} hem {q} ile bölünenler {=floor(n/(p*q))} tanedir.", "s(A − B) = {=floor(n/p)} − {=floor(n/(p*q))} = {x}."],
          ["Blue lockers form A, labelled ones B; we want s(A − B).", "There are {=floor(n/p)} multiples of {p} and {=floor(n/(p*q))} multiples of both.", "s(A − B) = {=floor(n/p)} − {=floor(n/(p*q))} = {x}."],
          ["Blaue Schränke bilden A, etikettierte B; gesucht ist s(A − B).", "Es gibt {=floor(n/p)} Vielfache von {p} und {=floor(n/(p*q))} Vielfache von beiden.", "s(A − B) = {=floor(n/p)} − {=floor(n/(p*q))} = {x}."])),
      K({ jo: { min: 1, max: 5 }, p: "pick(jo, 2, 2, 3, 3, 2)", q: "pick(jo, 3, 5, 4, 5, 7)", n: { min: 20, max: 60 }, x: "n - floor(n / p) - floor(n / q) + floor(n / (p * q))", d1: "n - floor(n / p) - floor(n / q)", d2: "floor(n / p) + floor(n / q) - floor(n / (p * q))", d3: "x + 1", d4: "n - floor(n / p)" }, [],
        T("Bir apartmanın daireleri 1'den {n} sayısına kadar numaralanmıştır. Numarası {p} ile bölünen dairelere gazete, {q} ile bölünen dairelere ekmek bırakılıyor (şekil). Kapısına hiçbir şey bırakılmayan kaç daire vardır?",
          "The flats of a building are numbered 1 to {n}. Flats whose number is divisible by {p} get a newspaper, and those divisible by {q} get bread (figure). How many flats get nothing?",
          "Die Wohnungen eines Hauses haben die Nummern 1 bis {n}. Wohnungen mit durch {p} teilbarer Nummer bekommen eine Zeitung, solche mit durch {q} teilbarer Nummer Brot (Abbildung). Wie viele Wohnungen bekommen nichts?"),
        S(["s(A ∪ B) = {=floor(n/p)} + {=floor(n/q)} − {=floor(n/(p*q))} = {=floor(n/p)+floor(n/q)-floor(n/(p*q))}.", "(A ∪ B)′ kümesi E kümesinde kalan sayılardır.", "s((A ∪ B)′) = {n} − {=floor(n/p)+floor(n/q)-floor(n/(p*q))} = {x}."],
          ["s(A ∪ B) = {=floor(n/p)} + {=floor(n/q)} − {=floor(n/(p*q))} = {=floor(n/p)+floor(n/q)-floor(n/(p*q))}.", "(A ∪ B)′ is the rest of E.", "s((A ∪ B)′) = {n} − {=floor(n/p)+floor(n/q)-floor(n/(p*q))} = {x}."],
          ["s(A ∪ B) = {=floor(n/p)} + {=floor(n/q)} − {=floor(n/(p*q))} = {=floor(n/p)+floor(n/q)-floor(n/(p*q))}.", "(A ∪ B)′ ist der Rest von E.", "s((A ∪ B)′) = {n} − {=floor(n/p)+floor(n/q)-floor(n/(p*q))} = {x}."])),
      K({ jo: { min: 1, max: 5 }, p: "pick(jo, 2, 2, 3, 3, 2)", q: "pick(jo, 3, 5, 4, 5, 7)", n: { min: 30, max: 80 }, kk: "floor(n / (p * q))", x: "p * q * kk * (kk + 1) / 2", d1: "kk", d2: "p * q * kk", d3: "x + p * q", d4: "p * q * kk * (kk - 1) / 2" }, [],
        T("E evrensel kümesi 1'den {n} sayısına kadar olan doğal sayılardır. A, {p} ile bölünen; B, {q} ile bölünen sayıların kümesidir (şekil). A ∩ B kümesinin elemanlarının toplamı kaçtır?",
          "The universal set E is the whole numbers from 1 to {n}. A is the set of multiples of {p} and B the set of multiples of {q} (figure). What is the sum of the elements of A ∩ B?",
          "Die Grundmenge E sind die natürlichen Zahlen von 1 bis {n}. A ist die Menge der Vielfachen von {p}, B die der Vielfachen von {q} (Abbildung). Wie groß ist die Summe der Elemente von A ∩ B?"),
        S(["A ∩ B, {=p*q} ile bölünen sayılardır: {=p*q}, {=2*p*q}, …, {=kk*p*q}.", "Toplam {=p*q} · (1 + 2 + … + {kk}) = {=p*q} · {=kk*(kk+1)/2}.", "= {x}."],
          ["A ∩ B is the multiples of {=p*q}: {=p*q}, {=2*p*q}, …, {=kk*p*q}.", "The sum is {=p*q} · (1 + 2 + … + {kk}) = {=p*q} · {=kk*(kk+1)/2}.", "= {x}."],
          ["A ∩ B sind die Vielfachen von {=p*q}: {=p*q}, {=2*p*q}, …, {=kk*p*q}.", "Die Summe ist {=p*q} · (1 + 2 + … + {kk}) = {=p*q} · {=kk*(kk+1)/2}.", "= {x}."])),
    ],
  });
})();
