// MATEMATİK · 9. sınıf (Maarif MAT.9.1 işlem özelliklerinin cebirsel ifadesi; MAT.9.2 doğrusal denklemle modellenen
// problemler), kolay düzey: dağılma ve birleşme özelliğiyle zihinden işlem; çubuk modelle kurulan birinci dereceden
// denklemler; sözel durumları cebirsel ifadeyle yazıp değer bulma (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-cebir-kolay-uc.js işlemleri doğrudan, denklemleri bilinmeyeni
// tarayarak, ifadeleri değişkenleri yerine koyarak hesaplar.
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
  // çubuk model: satırlar [[[uzunluk, etiket, sınıf], ...], sağ etiket]
  const cubuk = (f, satir, not) => {
    const s = f.svg(310, 26 + 40 * satir.length + (not ? 20 : 0)), top = Math.max(...satir.map(([p]) => p.reduce((t, [u]) => t + u, 0))), k = 200 / top;
    satir.forEach(([parca, sag], i) => { let x = 20; const y = 16 + 40 * i; parca.forEach(([u, et, cl]) => { s.add(f.rect(x, y, u * k, 28, cl || "liq"), f.rect(x, y, u * k, 28, "thin"), f.text(x + (u * k) / 2, y + 19, et, { size: 11 })); x += u * k; }); if (sag) s.add(f.text(x + 10, y + 19, sag, { size: 11, a: "start", cls: "b" })); });
    if (not) s.add(f.text(155, 26 + 40 * satir.length + 8, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-dagilma-kolay": [
      (v, f) => kutu(f, [v.a + " · " + v.b + " + " + v.a + " · " + v.c]),
      (v, f) => kutu(f, [v.a + " · " + v.b + " − " + v.a + " · " + v.c]),
      (v, f) => kutu(f, ["99 · " + v.n, "= (100 − 1) · " + v.n]),
      (v, f) => kutu(f, [L(f, "A blok: " + v.p + " derslik", "block A: " + v.p + " classrooms", "Block A: " + v.p + " Räume"), L(f, "B blok: " + v.q + " derslik", "block B: " + v.q + " classrooms", "Block B: " + v.q + " Räume"), L(f, "her derslikte " + v.a + " sıra", v.a + " desks per classroom", v.a + " Tische pro Raum")]),
      (v, f) => kutu(f, ["25 · " + v.n + " · 4"]),
    ],
    "mat-9-denklem-model-kolay": [
      (v, f) => cubuk(f, [[Array.from({ length: v.m }, () => [3, "?"]).concat([[2, "+" + v.c, "liq2"]]), "= " + v.T]]),
      (v, f) => cubuk(f, [[[[4, L(f, "küçük", "younger", "jünger")]], ""], [[[4, L(f, "küçük", "younger", "jünger")], [2, "+" + v.d, "liq2"]], ""]], L(f, "toplam " + v.S + " yaş", "total " + v.S + " years", "zusammen " + v.S + " Jahre")),
      (v, f) => cubuk(f, [[[[4, "n"], [4, "n + 1", "liq2"], [4, "n + 2"]], "= " + v.S]]),
      (v, f) => cubuk(f, [[[[3, v.b + " TL", "liq2"]].concat(Array.from({ length: 4 }, () => [2, String(v.a)])).concat([[2, "…"]]), "→ " + v.T + " TL"]], L(f, "turuncu: başlangıç, mavi: günlük ekleme (TL)", "orange: start, blue: daily addition (TL)", "orange: Start, blau: tägliche Einzahlung (TL)")),
      (v, f) => { const s = f.svg(310, 150), w = Math.min(220, 40 * v.k), h = 40; s.add(f.rect(155 - w / 2, 40, w, h, "liq"), f.rect(155 - w / 2, 40, w, h, "thin"), f.text(155, 32, v.k + "x", { size: 12 }), f.text(155 - w / 2 - 8, 64, "x", { size: 12, a: "end" }), f.text(155, 112, L(f, "çevre " + v.P + " cm", "perimeter " + v.P + " cm", "Umfang " + v.P + " cm"), { size: 11, cls: "mut" })); return s; },
    ],
    "mat-9-ifade-yazma-kolay": [
      (v, f) => kutu(f, [L(f, "kalem: " + v.p + " TL", "pen: " + v.p + " TL", "Stift: " + v.p + " TL"), L(f, "defter: " + v.q + " TL", "notebook: " + v.q + " TL", "Heft: " + v.q + " TL"), v.x1 + L(f, " kalem, ", " pens, ", " Stifte, ") + v.y1 + L(f, " defter", " notebooks", " Hefte")]),
      (v, f) => cubuk(f, [[[[3, "a"], [2, "+3", "liq2"]], ""], [[[3, "a"], [2, "+3", "liq2"], [3, "a"], [2, "+3", "liq2"]], ""]], "a = " + v.a),
      (v, f) => { const s = f.svg(310, 140), w = 160, h = 70; s.add(f.rect(75, 30, w, h, "liq"), f.rect(75, 30, w, h, "thin"), f.text(155, 22, "x + " + v.d, { size: 12 }), f.text(66, 70, "x", { size: 12, a: "end" }), f.text(155, 128, "x = " + v.n, { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 170), A = 90, B = 120; s.add(f.rect(60, 30, B, B, "liq2"), f.rect(60, 30, A, A, "liq"), f.rect(60, 30, B, B, "thin"), f.rect(60, 30, A, A, "thin"), f.text(105, 22, "a", { size: 12 }), f.text(60 + A + 15, 22, "b", { size: 12 }), f.text(60 + B + 8, 30 + A / 2 + 4, "a", { size: 12, a: "start" }), f.text(60 + B + 8, 30 + A + 19, "b", { size: 12, a: "start" }), f.text(105, 80, L(f, "eski bahçe", "old garden", "alter Garten"), { size: 11 })); return s; },
      (v, f) => cubuk(f, [[[[4, "n − 2"], [4, "n", "liq2"], [4, "n + 2"]], ""]], L(f, "ardışık üç çift sayı, n = " + v.n, "three consecutive even numbers, n = " + v.n, "drei aufeinanderfolgende gerade Zahlen, n = " + v.n)),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Dağılma ve birleşme özelliği ----------
  add({
    id: "mat-9-dagilma-kolay", topic: "mat-cebir", level: 1,
    ...K({ a: { min: 12, max: 99 }, b: { min: 11, max: 89 }, c: "100 - b", x: "100 * a", d1: "a * b", d2: "a + 100", d3: "10 * a", d4: "abs(a * (b - c))" }, ["b != c"],
      T("{a} · {b} + {a} · {c} işleminin sonucu kaçtır (şekil)?",
        "What is {a} · {b} + {a} · {c} (figure)?",
        "Was ergibt {a} · {b} + {a} · {c} (Abbildung)?"),
      S(["İki terimde de {a} çarpanı ortaktır; dağılma özelliği kullanılır.", "{a} · ({b} + {c}) = {a} · 100.", "= {x}."],
        ["Both terms share the factor {a}; use the distributive property.", "{a} · ({b} + {c}) = {a} · 100.", "= {x}."],
        ["Beide Terme haben den Faktor {a}; man nutzt das Distributivgesetz.", "{a} · ({b} + {c}) = {a} · 100.", "= {x}."])),
    // Kurgular: ortak çarpanla toplama, ortak çarpanla çıkarma, 99 ile çarpma, iki bloktaki sıra sayısı, birleşme özelliğiyle 25 · 4
    scenarios: [
      {},
      K({ a: { min: 12, max: 99 }, c: { min: 11, max: 80 }, b: "c + 10", x: "10 * a", d1: "a * b", d2: "100 * a", d3: "a + 10", d4: "a * c" }, [],
        T("{a} · {b} − {a} · {c} işlemi dağılma özelliğiyle kısa yoldan hesaplanıyor (şekil). Sonuç kaçtır?",
          "{a} · {b} − {a} · {c} is worked out quickly with the distributive property (figure). What is the result?",
          "{a} · {b} − {a} · {c} wird mit dem Distributivgesetz schnell berechnet (Abbildung). Was ergibt sich?"),
        S(["Ortak çarpan {a} dışarı alınır: {a} · ({b} − {c}).", "{b} − {c} = 10.", "{a} · 10 = {x}."],
          ["Take out the common factor {a}: {a} · ({b} − {c}).", "{b} − {c} = 10.", "{a} · 10 = {x}."],
          ["Den gemeinsamen Faktor {a} ausklammern: {a} · ({b} − {c}).", "{b} − {c} = 10.", "{a} · 10 = {x}."])),
      K({ n: { min: 12, max: 60 }, x: "99 * n", d1: "100 * n", d2: "101 * n", d3: "99 + n", d4: "98 * n" }, [],
        T("99 · {n} çarpımı, 99 sayısı 100 − 1 biçiminde yazılarak hesaplanıyor (şekil). Çarpımın sonucu kaçtır?",
          "99 · {n} is worked out by writing 99 as 100 − 1 (figure). What is the product?",
          "99 · {n} wird berechnet, indem man 99 als 100 − 1 schreibt (Abbildung). Wie groß ist das Produkt?"),
        S(["(100 − 1) · {n} = 100 · {n} − 1 · {n}.", "= {=100*n} − {n}.", "= {x}."],
          ["(100 − 1) · {n} = 100 · {n} − 1 · {n}.", "= {=100*n} − {n}.", "= {x}."],
          ["(100 − 1) · {n} = 100 · {n} − 1 · {n}.", "= {=100*n} − {n}.", "= {x}."])),
      K({ a: { min: 18, max: 36 }, p: { min: 3, max: 9 }, q: "10 - p", x: "10 * a", d1: "a * p", d2: "a + 10", d3: "a * q", d4: "100 * a" }, ["p != q"],
        T("Bir okulun A bloğunda {p}, B bloğunda {q} derslik vardır ve her derslikte {a} sıra bulunur (şekil). Okuldaki sıraların toplam sayısı kaçtır?",
          "A school has {p} classrooms in block A and {q} in block B, with {a} desks in each classroom (figure). How many desks are there in total?",
          "Eine Schule hat {p} Klassenräume in Block A und {q} in Block B, jeweils mit {a} Tischen (Abbildung). Wie viele Tische gibt es insgesamt?"),
        S(["Toplam {a} · {p} + {a} · {q} sıradır.", "Dağılma özelliği: {a} · ({p} + {q}) = {a} · 10.", "= {x}."],
          ["The total is {a} · {p} + {a} · {q} desks.", "Distributive property: {a} · ({p} + {q}) = {a} · 10.", "= {x}."],
          ["Insgesamt {a} · {p} + {a} · {q} Tische.", "Distributivgesetz: {a} · ({p} + {q}) = {a} · 10.", "= {x}."])),
      K({ n: { min: 3, max: 48 }, x: "100 * n", d1: "29 * n", d2: "25 * n", d3: "100 + n", d4: "4 * n" }, [],
        T("25 · {n} · 4 çarpımı değişme ve birleşme özellikleri kullanılarak kolayca hesaplanabilir (şekil). Çarpımın sonucu kaçtır?",
          "25 · {n} · 4 can be worked out easily with the commutative and associative properties (figure). What is the product?",
          "25 · {n} · 4 lässt sich mit Kommutativ- und Assoziativgesetz leicht berechnen (Abbildung). Wie groß ist das Produkt?"),
        S(["Çarpanların yeri değiştirilir: 25 · 4 · {n}.", "25 · 4 = 100.", "100 · {n} = {x}."],
          ["Swap the factors: 25 · 4 · {n}.", "25 · 4 = 100.", "100 · {n} = {x}."],
          ["Faktoren vertauschen: 25 · 4 · {n}.", "25 · 4 = 100.", "100 · {n} = {x}."])),
    ],
  });

  // ---------- 2) Çubuk modelle denklem ----------
  add({
    id: "mat-9-denklem-model-kolay", topic: "mat-cebir", level: 1,
    ...K({ m: { min: 2, max: 5 }, c: { min: 1, max: 15 }, xs: { min: 2, max: 15 }, T: "m * xs + c", x: "xs", d1: "(T + c) / m", d2: "T - c", d3: "xs + 1", d4: "xs - 1" }, ["d1 != floor(d1) || d1 != x"],
      T("Bir sayının {m} katının {c} fazlası {T} sayısıdır; durum şekildeki çubuk modelle gösterilmiştir. Bu sayı kaçtır?",
        "{c} more than {m} times a number is {T}; the bar model in the figure shows this. What is the number?",
        "Das {m}-fache einer Zahl plus {c} ergibt {T}; das Balkenmodell der Abbildung zeigt das. Wie lautet die Zahl?"),
      S(["Sayı x olsun: {m}x + {c} = {T}.", "{m}x = {=T-c}.", "x = {x}."],
        ["Let the number be x: {m}x + {c} = {T}.", "{m}x = {=T-c}.", "x = {x}."],
        ["Die Zahl sei x: {m}x + {c} = {T}.", "{m}x = {=T-c}.", "x = {x}."])),
    // Kurgular: bir sayının katının fazlası, iki kardeşin yaşları, ardışık üç sayının toplamı, kumbarada biriken para, kenarları orantılı dikdörtgen
    scenarios: [
      {},
      K({ ks: { min: 4, max: 20 }, d: { min: 2, max: 9 }, S: "2 * ks + d", x: "ks", d1: "ks + d", d2: "S / 2", d3: "S - d", d4: "ks - 1" }, ["d2 != x", "d2 != d1"],
        T("İki kardeşin yaşları toplamı {S} sayısıdır ve büyük olan küçükten {d} yaş büyüktür (şekil). Küçük kardeş kaç yaşındadır?",
          "The ages of two siblings add up to {S}, and the older is {d} years older than the younger (figure). How old is the younger?",
          "Zwei Geschwister sind zusammen {S} Jahre alt; das ältere ist {d} Jahre älter (Abbildung). Wie alt ist das jüngere?"),
        S(["Küçüğün yaşı x olsun; büyük x + {d} yaşındadır.", "x + x + {d} = {S}, yani 2x = {=S-d}.", "x = {x}."],
          ["Let the younger be x; the older is x + {d}.", "x + x + {d} = {S}, so 2x = {=S-d}.", "x = {x}."],
          ["Das jüngere sei x; das ältere ist x + {d}.", "x + x + {d} = {S}, also 2x = {=S-d}.", "x = {x}."])),
      K({ n: { min: 5, max: 40 }, S: "3 * n + 3", x: "n + 2", d1: "n", d2: "n + 1", d3: "S - n", d4: "n + 3" }, [],
        T("Ardışık üç doğal sayının toplamı {S} sayısıdır (şekil). Bu sayıların en büyüğü kaçtır?",
          "The sum of three consecutive whole numbers is {S} (figure). What is the largest of them?",
          "Die Summe dreier aufeinanderfolgender natürlicher Zahlen ist {S} (Abbildung). Wie heißt die größte?"),
        S(["Sayılar n, n + 1, n + 2 olsun.", "3n + 3 = {S}, yani n = {n}.", "En büyüğü {n} + 2 = {x}."],
          ["Let the numbers be n, n + 1, n + 2.", "3n + 3 = {S}, so n = {n}.", "The largest is {n} + 2 = {x}."],
          ["Die Zahlen seien n, n + 1, n + 2.", "3n + 3 = {S}, also n = {n}.", "Die größte ist {n} + 2 = {x}."])),
      K({ a: { min: 5, max: 25 }, b: { min: 10, max: 60 }, gs: { min: 3, max: 30 }, T: "b + a * gs", x: "gs", d1: "floor(T / a)", d2: "gs + 1", d3: "gs - 1", d4: "a * gs" }, ["d1 != x", "d1 != d2"],
        T("Bir kumbarada {b} TL vardır ve her gün kumbaraya {a} TL atılıyor (şekil). Kumbaradaki para kaç gün sonra {T} TL olur?",
          "A money box holds {b} TL and {a} TL is added every day (figure). After how many days will it hold {T} TL?",
          "In einer Spardose sind {b} TL, und jeden Tag kommen {a} TL dazu (Abbildung). Nach wie vielen Tagen sind {T} TL darin?"),
        S(["g gün sonra kumbarada {b} + {a}g TL olur.", "{b} + {a}g = {T}, yani {a}g = {=T-b}.", "g = {x}."],
          ["After g days the box holds {b} + {a}g TL.", "{b} + {a}g = {T}, so {a}g = {=T-b}.", "g = {x}."],
          ["Nach g Tagen sind {b} + {a}g TL darin.", "{b} + {a}g = {T}, also {a}g = {=T-b}.", "g = {x}."])),
      K({ k: { min: 2, max: 5 }, xs: { min: 2, max: 12 }, P: "2 * (k + 1) * xs", x: "xs", d1: "k * xs", d2: "P / 4", d3: "P / (k + 1)", d4: "xs + 1" }, ["d2 != x", "d2 != d1", "d2 != d4"],
        T("Bir dikdörtgenin uzun kenarı kısa kenarının {k} katıdır ve çevresi {P} cm'dir (şekil). Kısa kenar kaç cm'dir?",
          "The long side of a rectangle is {k} times its short side, and its perimeter is {P} cm (figure). How many cm is the short side?",
          "Die lange Seite eines Rechtecks ist {k}-mal so lang wie die kurze; der Umfang beträgt {P} cm (Abbildung). Wie viele cm misst die kurze Seite?"),
        S(["Kısa kenar x olsun; uzun kenar {k}x.", "2(x + {k}x) = {P}, yani {=2*(k+1)}x = {P}.", "x = {x} cm."],
          ["Let the short side be x; the long side is {k}x.", "2(x + {k}x) = {P}, so {=2*(k+1)}x = {P}.", "x = {x} cm."],
          ["Die kurze Seite sei x; die lange {k}x.", "2(x + {k}x) = {P}, also {=2*(k+1)}x = {P}.", "x = {x} cm."])),
    ],
  });

  // ---------- 3) Sözel durumdan cebirsel ifade ----------
  add({
    id: "mat-9-ifade-yazma-kolay", topic: "mat-cebir", level: 1,
    ...K({ p: { min: 2, max: 9 }, q: { min: 5, max: 20 }, x1: { min: 2, max: 9 }, y1: { min: 1, max: 6 }, x: "p * x1 + q * y1", d1: "(p + q) * (x1 + y1)", d2: "p * y1 + q * x1", d3: "p + q", d4: "x + p" }, ["p != q", "x1 != y1"],
      T("Bir kırtasiyede kalemin tanesi {p} TL, defterin tanesi {q} TL'dir. x kalem ve y defter için ödenecek tutar px + qy biçiminde yazılır. {x1} kalem ve {y1} defter için kaç TL ödenir (şekil)?",
        "At a stationer's a pen costs {p} TL and a notebook {q} TL. The cost of x pens and y notebooks is written px + qy. How many TL do {x1} pens and {y1} notebooks cost (figure)?",
        "In einem Schreibwarenladen kostet ein Stift {p} TL und ein Heft {q} TL. Der Preis für x Stifte und y Hefte ist px + qy. Wie viele TL kosten {x1} Stifte und {y1} Hefte (Abbildung)?"),
      S(["İfade {p}x + {q}y.", "x = {x1}, y = {y1}: {p} · {x1} + {q} · {y1}.", "= {=p*x1} + {=q*y1} = {x} TL."],
        ["The expression is {p}x + {q}y.", "x = {x1}, y = {y1}: {p} · {x1} + {q} · {y1}.", "= {=p*x1} + {=q*y1} = {x} TL."],
        ["Der Term ist {p}x + {q}y.", "x = {x1}, y = {y1}: {p} · {x1} + {q} · {y1}.", "= {=p*x1} + {=q*y1} = {x} TL."])),
    // Kurgular: alışveriş tutarı, bir sayının fazlasının iki katı, kenar ifadelerinden çevre, kenarları uzatılan karenin alan artışı, ardışık üç çift sayının toplamı
    scenarios: [
      {},
      K({ a: { min: 2, max: 30 }, x: "2 * (a + 3)", d1: "2 * a + 3", d2: "a + 6", d3: "2 * a", d4: "x + 2" }, [],
        T("a sayısının 3 fazlasının 2 katını gösteren ifade 2(a + 3) biçimindedir (şekil). a = {a} için bu ifadenin değeri kaçtır?",
          "The expression for twice (3 more than a) is 2(a + 3) (figure). What is its value for a = {a}?",
          "Der Term für das Doppelte von (a plus 3) ist 2(a + 3) (Abbildung). Welchen Wert hat er für a = {a}?"),
        S(["Önce parantez: {a} + 3 = {=a+3}.", "Sonra 2 ile çarpılır: 2 · {=a+3}.", "= {x}."],
          ["Bracket first: {a} + 3 = {=a+3}.", "Then multiply by 2: 2 · {=a+3}.", "= {x}."],
          ["Zuerst die Klammer: {a} + 3 = {=a+3}.", "Dann mal 2: 2 · {=a+3}.", "= {x}."])),
      K({ d: { min: 1, max: 9 }, n: { min: 2, max: 15 }, x: "4 * n + 2 * d", d1: "2 * n + d", d2: "n * (n + d)", d3: "4 * n + d", d4: "x + 2" }, [],
        T("Kenarları x cm ve (x + {d}) cm olan dikdörtgenin çevresi 4x + {=2*d} ifadesiyle gösterilir (şekil). x = {n} için çevre kaç cm'dir?",
          "The perimeter of a rectangle with sides x cm and (x + {d}) cm is 4x + {=2*d} (figure). What is the perimeter in cm for x = {n}?",
          "Der Umfang eines Rechtecks mit den Seiten x cm und (x + {d}) cm ist 4x + {=2*d} (Abbildung). Wie viele cm sind es für x = {n}?"),
        S(["Çevre 2x + 2(x + {d}) = 4x + {=2*d}.", "x = {n}: 4 · {n} + {=2*d}.", "= {x} cm."],
          ["Perimeter 2x + 2(x + {d}) = 4x + {=2*d}.", "x = {n}: 4 · {n} + {=2*d}.", "= {x} cm."],
          ["Umfang 2x + 2(x + {d}) = 4x + {=2*d}.", "x = {n}: 4 · {n} + {=2*d}.", "= {x} cm."])),
      K({ a: { min: 3, max: 15 }, b: { min: 1, max: 5 }, x: "2 * a * b + b * b", d1: "2 * a * b", d2: "b * b", d3: "(a + b) * (a + b)", d4: "a * b + b * b" }, [],
        T("Kenarı {a} m olan kare biçimli bir bahçenin iki kenarı {b} m uzatılarak yine kare biçiminde daha büyük bir bahçe yapılıyor (şekil). Bahçenin alanı kaç m² artar?",
          "A square garden with side {a} m is enlarged into a bigger square by extending its sides by {b} m (figure). By how many m² does the area grow?",
          "Ein quadratischer Garten mit {a} m Seitenlänge wird zu einem größeren Quadrat erweitert, indem die Seiten um {b} m verlängert werden (Abbildung). Um wie viele m² wächst die Fläche?"),
        S(["Yeni alan ({a} + {b})², eski alan {a}².", "Artış ({a} + {b})² − {a}² = 2 · {a} · {b} + {b}².", "= {=2*a*b} + {=b*b} = {x} m²."],
          ["New area ({a} + {b})², old area {a}².", "Increase ({a} + {b})² − {a}² = 2 · {a} · {b} + {b}².", "= {=2*a*b} + {=b*b} = {x} m²."],
          ["Neue Fläche ({a} + {b})², alte {a}².", "Zuwachs ({a} + {b})² − {a}² = 2 · {a} · {b} + {b}².", "= {=2*a*b} + {=b*b} = {x} m²."])),
      K({ hn: { min: 2, max: 30 }, n: "2 * hn", x: "3 * n", d1: "n", d2: "3 * n + 6", d3: "3 * n - 6", d4: "2 * n + 2" }, ["d3 > 0"],
        T("Ardışık üç çift sayının ortadaki n olmak üzere sayılar n − 2, n ve n + 2 biçiminde yazılır (şekil). n = {n} için bu üç sayının toplamı kaçtır?",
          "Three consecutive even numbers with middle number n are n − 2, n and n + 2 (figure). What is their sum for n = {n}?",
          "Drei aufeinanderfolgende gerade Zahlen mit der mittleren Zahl n sind n − 2, n und n + 2 (Abbildung). Wie groß ist ihre Summe für n = {n}?"),
        S(["Toplam (n − 2) + n + (n + 2) = 3n.", "n = {n} için 3 · {n}.", "= {x}."],
          ["The sum is (n − 2) + n + (n + 2) = 3n.", "For n = {n}: 3 · {n}.", "= {x}."],
          ["Die Summe ist (n − 2) + n + (n + 2) = 3n.", "Für n = {n}: 3 · {n}.", "= {x}."])),
    ],
  });
})();
