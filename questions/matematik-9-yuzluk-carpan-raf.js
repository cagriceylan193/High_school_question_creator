// MATEMATİK · 9. ve 10. sınıf (Maarif MAT.9 Sayılar, MAT.10 Sayma ve Olasılık): yüzlük tabloda katları taramak ve
// saymak; çarpan ağacıyla asal çarpanlara ayırma, bölen sayısı ve tam kare; rafta kitap dizilişleri (şekilli) (#277).
// Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun
// kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-yuzluk-carpan-raf.js tablodaki sayıları tek tek dolaşarak, sayıyı deneme bölmesiyle ayırıp
// bölenleri tek tek sayarak, kitapların bütün dizilişlerini kurup koşula uyanları sayarak bağımsız olarak hesaplar.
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
  // yüzlük tablo: satir satır (her satır 10 sayı); renk(n) → sınıf ya da ""
  const tablo = (f, satir, renk, o = {}) => {
    const cw = 29, ch = Math.min(20, 190 / satir), x0 = 15, y0 = 14, s = f.svg(320, y0 + satir * ch + (o.alt ? 26 : 8));
    for (let i = 0; i < satir; i++) for (let j = 0; j < 10; j++) {
      const n = 10 * i + j + 1, c = renk(n), x = x0 + j * cw, y = y0 + i * ch;
      s.add(f.rect(x, y, cw, ch, c || "obj"), f.rect(x, y, cw, ch, "ln"), f.text(x + cw / 2, y + ch / 2, String(n), { size: ch < 16 ? 9 : 10, cls: c ? "b" : "" }));
    }
    if (o.ust) s.add(f.text(160, 8, o.ust, { size: 11, cls: "mut" }));
    if (o.alt) s.add(f.text(160, y0 + satir * ch + 16, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // çarpan ağacı (zincir): asallar sırayla ayrılır; gizle: düğüm sırası → "?" (0 kök)
  const agac = (f, asallar, o = {}) => {
    const n = asallar.length, dx = Math.min(36, 220 / n), dy = Math.min(32, 190 / n), s = f.svg(320, 30 + n * dy + 10), x0 = 70, y0 = 20;
    let deger = asallar.reduce((a, b) => a * b, 1);
    for (let i = 0; i < n; i++) {
      const x = x0 + i * dx, y = y0 + i * dy, yaz = o.gizle && o.gizle.includes(i) ? "?" : String(deger);
      if (i < n - 1) {
        s.add(f.line(x, y + 8, x - dx * 0.8, y + dy - 8, "ln"), f.line(x, y + 8, x + dx, y + dy - 8, "ln"));
        s.add(f.circle(x - dx * 0.8, y + dy, 10, "liq2"), f.circle(x - dx * 0.8, y + dy, 10, "ln"), f.text(x - dx * 0.8, y + dy, String(asallar[i]), { size: 11, cls: "b" }));
        s.add(f.text(x, y, yaz, { size: 12, cls: "b", halo: true }));
      } else s.add(f.circle(x, y, 10, "liq2"), f.circle(x, y, 10, "ln"), f.text(x, y, String(asallar[i]), { size: 11, cls: "b" }));
      deger /= asallar[i];
    }
    if (o.yan) s.add(f.text(300, 20, o.yan, { size: 12, a: "end", cls: "mut" }));
    return s;
  };
  // raf: kitaplar [{et, cls}] soldan sağa; o.grup: [i, j] parantez; o.uc: uçlar vurgulu; o.bosluk: aralara ok
  const raf = (f, kitap, o = {}) => {
    const n = kitap.length, bw = Math.min(34, 270 / n), W = 320, x0 = (W - n * bw) / 2, yb = 130, s = f.svg(W, 175);
    s.add(f.rect(x0 - 14, yb, n * bw + 28, 8, "obj"), f.rect(x0 - 14, yb, n * bw + 28, 8, "ln"));
    kitap.forEach((k, i) => { const h = 70 + ((i * 37) % 3) * 8, x = x0 + i * bw; s.add(f.rect(x + 1, yb - h, bw - 2, h, k.cls || "liq", 2), f.rect(x + 1, yb - h, bw - 2, h, "ln", 2), f.text(x + bw / 2, yb - h / 2, k.et, { size: 11, cls: "b" })); });
    if (o.grup) { const [i, j] = o.grup, xa = x0 + i * bw, xb = x0 + (j + 1) * bw; s.add(f.polyline([[xa + 2, 36], [xa + 2, 30], [xb - 2, 30], [xb - 2, 36]], "acc"), f.text((xa + xb) / 2, 22, o.grupEt || "", { size: 11, cls: "mut" })); }
    if (o.uc) [0, n - 1].forEach((i) => s.add(f.text(x0 + i * bw + bw / 2, yb + 22, "↑", { size: 14, cls: "b" })));
    if (o.orta !== undefined) s.add(f.text(x0 + o.orta * bw + bw / 2, yb + 22, "↑", { size: 14, cls: "b" }));
    if (o.alt) s.add(f.text(W / 2, 166, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  const kitaplar = (m, n, sira) => { const A = Array.from({ length: m }, (_, i) => ({ et: "A" + (i + 1), cls: "liq" })), B = Array.from({ length: n }, (_, i) => ({ et: "B" + (i + 1), cls: "liq2" })); const d = A.concat(B); return sira === "karisik" ? d.map((k, i) => [(i * 7) % 11, k]).sort((p, q) => p[0] - q[0]).map((p) => p[1]) : d; };
  // asal listesi
  const ASAL = (v) => [].concat(Array(v.e2).fill(2), Array(v.e3).fill(3), Array(v.e5).fill(5), Array(v.e7).fill(7));

  const SEKIL = {
    "mat-9-yuzluk-tablo": [
      (v, f) => tablo(f, 10, (n) => (n % v.a === 0 && n % v.b === 0 ? "liq3" : n % v.a === 0 ? "liq" : n % v.b === 0 ? "liq2" : "")),
      (v, f) => tablo(f, 10, (n) => (n % v.a === 0 && n % v.b !== 0 ? "liq" : n % v.a === 0 ? "ghost" : ""), { alt: L(f, "taralı: " + v.a + " ile bölünür, " + v.b + " ile bölünmez", "shaded: divisible by " + v.a + ", not by " + v.b, "markiert: teilbar durch " + v.a + ", nicht durch " + v.b) }),
      (v, f) => tablo(f, 10, (n) => (n % v.a !== 0 && n % v.b !== 0 ? "liq3" : "")),
      (v, f) => tablo(f, v.R, (n) => (n % v.a === 0 ? "liq" : "")),
      (v, f) => tablo(f, v.R, (n) => (n % 10 === v.c % 10 ? "liq2" : "")),
    ],
    "mat-9-carpan-agaci": [
      (v, f) => agac(f, ASAL(v), { gizle: [0] }),
      (v, f) => agac(f, ASAL(v), { gizle: [2] }),
      (v, f) => agac(f, ASAL(v), { yan: L(f, "bölen sayısı = ?", "number of divisors = ?", "Anzahl der Teiler = ?") }),
      (v, f) => agac(f, ASAL(v), { yan: "Σ = ?" }),
      (v, f) => agac(f, ASAL(v), { yan: v.N + " · k = □²" }),
    ],
    "mat-10-raf-dizilis": [
      (v, f) => raf(f, kitaplar(v.m, v.n, "karisik")),
      (v, f) => raf(f, kitaplar(v.m, v.n), { grup: [0, v.m - 1], grupEt: L(f, "yan yana", "together", "nebeneinander") }),
      (v, f) => raf(f, kitaplar(v.m, v.n, "karisik"), { uc: true, alt: L(f, "iki uçta A kitapları", "A books at both ends", "A-Bücher an beiden Enden") }),
      (v, f) => raf(f, Array.from({ length: v.n }, (_, i) => ({ et: "B" + (i + 1), cls: "liq2" })), { alt: L(f, "A kitapları B'lerin arasına ve uçlara", "A books go into the gaps", "A-Bücher in die Lücken") }),
      (v, f) => raf(f, kitaplar(v.m, v.n), { orta: (v.m + v.n - 1) / 2, alt: L(f, "A1 tam ortada", "A1 exactly in the middle", "A1 genau in der Mitte") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const IKI = { i: { min: 1, max: 9 }, a: "pick(i, 2, 2, 3, 3, 4, 4, 5, 6, 3)", b: "pick(i, 3, 5, 4, 5, 5, 6, 7, 7, 7)", l: "lcm(a, b)" };
  const KAT = "floor(100 / a) + floor(100 / b) - floor(100 / l)";

  // ---------- 1) Yüzlük tablo ----------
  add({
    id: "mat-9-yuzluk-tablo", topic: "mat-sayilar", level: 2,
    ...K({ ...IKI, x: KAT, d1: "floor(100 / a) + floor(100 / b)", d2: "floor(100 / l)", d3: "100 - (" + KAT + ")", d4: "floor(100 / a)" }, [],
      T("Şekildeki yüzlük tabloda {a} sayısının katları mavi, {b} sayısının katları turuncu, ikisinin de katı olanlar mor boyanmıştır. Tabloda boyalı kaç sayı vardır?",
        "In the hundred square, multiples of {a} are blue, multiples of {b} are orange and multiples of both are purple. How many numbers are coloured?",
        "In der Hundertertafel sind Vielfache von {a} blau, Vielfache von {b} orange und Vielfache von beiden lila gefärbt. Wie viele Zahlen sind gefärbt?"),
      S(["{a} sayısının katları: 100 ÷ {a} → {=floor(100/a)} sayı; {b} sayısının katları: {=floor(100/b)} sayı.", "İkisinin ortak katları EKOK({a}, {b}) = {l} sayısının katlarıdır: {=floor(100/l)} sayı, iki kez sayıldı.", "Boyalı = {=floor(100/a)} + {=floor(100/b)} − {=floor(100/l)} = {x}."],
        ["Multiples of {a}: 100 ÷ {a} → {=floor(100/a)} numbers; multiples of {b}: {=floor(100/b)} numbers.", "Common multiples are multiples of lcm({a}, {b}) = {l}: {=floor(100/l)} numbers, counted twice.", "Coloured = {=floor(100/a)} + {=floor(100/b)} − {=floor(100/l)} = {x}."],
        ["Vielfache von {a}: 100 ÷ {a} → {=floor(100/a)} Zahlen; Vielfache von {b}: {=floor(100/b)} Zahlen.", "Gemeinsame Vielfache sind Vielfache von kgV({a}, {b}) = {l}: {=floor(100/l)} Zahlen, doppelt gezählt.", "Gefärbt = {=floor(100/a)} + {=floor(100/b)} − {=floor(100/l)} = {x}."])),
    // Kurgular: a veya b'nin katı, a'nın katı olup b'nin katı olmayan, hiçbirinin katı olmayan, katların toplamı, bir sütunun toplamı
    scenarios: [
      {},
      K({ ...IKI, x: "floor(100 / a) - floor(100 / l)", d1: "floor(100 / a)", d2: "floor(100 / l)", d3: "floor(100 / a) - floor(100 / b)", d4: KAT }, [],
        T("Şekildeki yüzlük tabloda {a} sayısının katı olup {b} sayısının katı olmayan sayılar taranmıştır. Kaç sayı taranmıştır?",
          "In the hundred square, the numbers that are multiples of {a} but not of {b} are shaded. How many numbers are shaded?",
          "In der Hundertertafel sind die Zahlen markiert, die Vielfache von {a}, aber nicht von {b} sind. Wie viele Zahlen sind markiert?"),
        S(["{a} sayısının katları: {=floor(100/a)} sayı.", "Bunlardan {b} sayısının da katı olanlar EKOK = {l} sayısının katlarıdır: {=floor(100/l)} sayı.", "Taralı = {=floor(100/a)} − {=floor(100/l)} = {x}."],
          ["Multiples of {a}: {=floor(100/a)} numbers.", "Of these, the ones that are also multiples of {b} are multiples of the lcm {l}: {=floor(100/l)} numbers.", "Shaded = {=floor(100/a)} − {=floor(100/l)} = {x}."],
          ["Vielfache von {a}: {=floor(100/a)} Zahlen.", "Davon sind die Vielfachen des kgV {l} auch Vielfache von {b}: {=floor(100/l)} Zahlen.", "Markiert = {=floor(100/a)} − {=floor(100/l)} = {x}."])),
      K({ ...IKI, x: "100 - (" + KAT + ")", d1: KAT, d2: "100 - floor(100 / a) - floor(100 / b)", d3: "floor(100 / l)", d4: "100 - floor(100 / a)" }, [],
        T("Şekildeki yüzlük tabloda {a} ile de {b} ile de bölünmeyen sayılar mor boyanmıştır. Kaç sayı boyanmıştır?",
          "In the hundred square, the numbers that are multiples of neither {a} nor {b} are coloured purple. How many are coloured?",
          "In der Hundertertafel sind die Zahlen lila, die weder Vielfache von {a} noch von {b} sind. Wie viele sind lila?"),
        S(["{a} ya da {b} sayısının katı olanlar: {=floor(100/a)} + {=floor(100/b)} − {=floor(100/l)} = {=100-x}.", "Geriye kalanlar hiçbirinin katı değildir.", "Boyalı = 100 − {=100-x} = {x}."],
          ["Multiples of {a} or {b}: {=floor(100/a)} + {=floor(100/b)} − {=floor(100/l)} = {=100-x}.", "All the others are multiples of neither.", "Coloured = 100 − {=100-x} = {x}."],
          ["Vielfache von {a} oder {b}: {=floor(100/a)} + {=floor(100/b)} − {=floor(100/l)} = {=100-x}.", "Alle übrigen sind Vielfache von keiner der beiden.", "Lila = 100 − {=100-x} = {x}."])),
      K({ j: { min: 1, max: 6 }, a: "pick(j, 3, 4, 6, 7, 8, 9)", R: { min: 4, max: 8 }, m: "floor(10 * R / a)", x: "a * m * (m + 1) / 2", d1: "a * m * m / 2", d2: "m * (m + 1) / 2", d3: "a * m * (m - 1) / 2", d4: "a * (m + 1) * (m + 2) / 2" }, [],
        T("Şekildeki tabloda 1, 2, ..., {=10*R} sayıları yazılmış ve {a} sayısının katları taranmıştır. Taralı sayıların toplamı kaçtır?",
          "The table shows the numbers 1 to {=10*R} and the multiples of {a} are shaded. What is the sum of the shaded numbers?",
          "Die Tabelle enthält die Zahlen 1 bis {=10*R}, die Vielfachen von {a} sind markiert. Wie groß ist die Summe der markierten Zahlen?"),
        S(["Taralı sayılar: {a} · 1, {a} · 2, ..., {a} · {m} ({=10*R} ÷ {a} → {m} tane).", "Toplam = {a} · (1 + 2 + ... + {m}) = {a} · {m} · {=m+1} / 2.", "Toplam = {x}."],
          ["Shaded numbers: {a} · 1, {a} · 2, ..., {a} · {m} ({=10*R} ÷ {a} → {m} of them).", "Sum = {a} · (1 + 2 + ... + {m}) = {a} · {m} · {=m+1} / 2.", "Sum = {x}."],
          ["Markiert: {a} · 1, {a} · 2, ..., {a} · {m} ({=10*R} ÷ {a} → {m} Zahlen).", "Summe = {a} · (1 + 2 + ... + {m}) = {a} · {m} · {=m+1} / 2.", "Summe = {x}."])),
      K({ c: { min: 1, max: 9 }, R: { min: 4, max: 10 }, x: "10 * R * (R - 1) / 2 + c * R", d1: "10 * R * (R + 1) / 2 + c * R", d2: "c * R", d3: "10 * R * (R - 1) / 2", d4: "10 * R * (R - 1) / 2 + c * R + 10" }, [],
        T("Şekildeki tabloda 1, 2, ..., {=10*R} sayıları on sütunlu satırlara yazılmıştır. {c}. sütundaki taralı sayıların toplamı kaçtır?",
          "The numbers 1 to {=10*R} are written in rows of ten. What is the sum of the shaded numbers in column {c}?",
          "Die Zahlen 1 bis {=10*R} stehen in Zeilen zu je zehn. Wie groß ist die Summe der markierten Zahlen in Spalte {c}?"),
        S(["{c}. sütunda {c}, {=c+10}, {=c+20}, ..., {=c+10*(R-1)} sayıları var ({R} tane).", "Toplam = {R} · {c} + 10 · (0 + 1 + ... + {=R-1}) = {=c*R} + 10 · {=R*(R-1)/2}.", "Toplam = {x}."],
          ["Column {c} holds {c}, {=c+10}, {=c+20}, ..., {=c+10*(R-1)} ({R} numbers).", "Sum = {R} · {c} + 10 · (0 + 1 + ... + {=R-1}) = {=c*R} + 10 · {=R*(R-1)/2}.", "Sum = {x}."],
          ["In Spalte {c} stehen {c}, {=c+10}, {=c+20}, ..., {=c+10*(R-1)} ({R} Zahlen).", "Summe = {R} · {c} + 10 · (0 + 1 + ... + {=R-1}) = {=c*R} + 10 · {=R*(R-1)/2}.", "Summe = {x}."])),
    ],
  });

  // ---------- 2) Çarpan ağacı ----------
  const US = { e2: { min: 1, max: 4 }, e3: { min: 0, max: 2 }, e5: { min: 0, max: 2 }, e7: { min: 0, max: 1 }, N: "pow(2, e2) * pow(3, e3) * pow(5, e5) * pow(7, e7)" };
  const USW = ["e2 + e3 + e5 + e7 >= 3", "e2 + e3 + e5 + e7 <= 6"];
  add({
    id: "mat-9-carpan-agaci", topic: "mat-sayilar", level: 2,
    ...K({ ...US, x: "N", d1: "N / 2", d2: "2 * N", d3: "2 * e2 + 3 * e3 + 5 * e5 + 7 * e7", d4: "N + 10" }, USW,
      T("Şekildeki çarpan ağacında her dalda sayı bir asal sayı (yuvarlak içinde) ile başka bir sayının çarpımına ayrılmıştır. Ağacın en üstündeki sayı (?) kaçtır?",
        "In the factor tree each number is split into a prime (in a circle) times another number. What is the number at the top (?)?",
        "Im Faktorbaum wird jede Zahl in eine Primzahl (im Kreis) mal eine andere Zahl zerlegt. Welche Zahl steht ganz oben (?)?"),
      S(["En üstteki sayı, yuvarlak içindeki bütün asal sayıların çarpımıdır.", "2^{e2} · 3^{e3} · 5^{e5} · 7^{e7} (üssü 0 olanlar 1 sayılır).", "Sayı = {x}."],
        ["The top number is the product of all the primes in circles.", "2^{e2} · 3^{e3} · 5^{e5} · 7^{e7} (a power with exponent 0 counts as 1).", "Number = {x}."],
        ["Die oberste Zahl ist das Produkt aller Primzahlen in den Kreisen.", "2^{e2} · 3^{e3} · 5^{e5} · 7^{e7} (Exponent 0 zählt als 1).", "Zahl = {x}."])),
    // Kurgular: kökü bulma, aradaki düğüm, bölen sayısı, yapraklar toplamı, tam kare yapan en küçük çarpan
    scenarios: [
      {},
      K({ ...US, x: "N / 4", d1: "N / 2", d2: "N / 8", d3: "N - 4", d4: "N / 4 + 2" }, [...USW, "e2 >= 2"],
        T("Şekildeki çarpan ağacının en üstünde {N} sayısı vardır; her dalda sayı bir asal ile başka bir sayının çarpımına ayrılmıştır. Soru işaretli düğümdeki sayı kaçtır?",
          "The factor tree starts with {N}; each number is split into a prime times another number. What number is at the node marked ?",
          "Der Faktorbaum beginnt mit {N}; jede Zahl wird in eine Primzahl mal eine andere Zahl zerlegt. Welche Zahl steht am Knoten mit ?"),
        S(["İlk dalda {N} = 2 · {=N/2}.", "İkinci dalda {=N/2} = 2 · {=N/4}.", "Aranan düğüm = {x}."],
          ["First branch: {N} = 2 · {=N/2}.", "Second branch: {=N/2} = 2 · {=N/4}.", "Missing node = {x}."],
          ["Erste Verzweigung: {N} = 2 · {=N/2}.", "Zweite Verzweigung: {=N/2} = 2 · {=N/4}.", "Gesuchter Knoten = {x}."])),
      K({ ...US, x: "(e2 + 1) * (e3 + 1) * (e5 + 1) * (e7 + 1)", d1: "e2 + e3 + e5 + e7", d2: "e2 + e3 + e5 + e7 + 1", d3: "(e2 + 1) * (e3 + 1) * (e5 + 1) * (e7 + 1) - 1", d4: "(e2 + 1) * (e3 + 1) * (e5 + 1) * (e7 + 1) + 2" }, USW,
        T("Şekildeki çarpan ağacı {N} sayısını asal çarpanlarına ayırıyor. {N} sayısının kaç tane pozitif tam sayı böleni vardır?",
          "The factor tree splits {N} into prime factors. How many positive divisors does {N} have?",
          "Der Faktorbaum zerlegt {N} in Primfaktoren. Wie viele positive Teiler hat {N}?"),
        S(["Ağaçtan: {N} = 2^{e2} · 3^{e3} · 5^{e5} · 7^{e7}.", "Bölen sayısı, üslerin birer fazlasının çarpımıdır: ({e2} + 1)({e3} + 1)({e5} + 1)({e7} + 1).", "Bölen sayısı = {x}."],
          ["From the tree: {N} = 2^{e2} · 3^{e3} · 5^{e5} · 7^{e7}.", "The number of divisors is the product of the exponents each increased by one: ({e2} + 1)({e3} + 1)({e5} + 1)({e7} + 1).", "Number of divisors = {x}."],
          ["Aus dem Baum: {N} = 2^{e2} · 3^{e3} · 5^{e5} · 7^{e7}.", "Die Teileranzahl ist das Produkt der um eins erhöhten Exponenten: ({e2} + 1)({e3} + 1)({e5} + 1)({e7} + 1).", "Anzahl der Teiler = {x}."])),
      K({ ...US, x: "2 * e2 + 3 * e3 + 5 * e5 + 7 * e7", d1: "2 + 3 * min(e3, 1) + 5 * min(e5, 1) + 7 * min(e7, 1)", d2: "2 * e2 + 3 * e3 + 5 * e5 + 7 * e7 + 2", d3: "e2 + e3 + e5 + e7", d4: "2 * e2 + 3 * e3 + 5 * e5 + 7 * e7 - 2" }, USW,
        T("Şekildeki çarpan ağacında {N} sayısı ayrılmıştır. Yuvarlak içindeki bütün asal sayıların (tekrar edenler dahil) toplamı kaçtır?",
          "The factor tree splits {N}. What is the sum of all the primes in circles (repeats included)?",
          "Der Faktorbaum zerlegt {N}. Wie groß ist die Summe aller Primzahlen in den Kreisen (Wiederholungen mitgezählt)?"),
        S(["Yuvarlaklarda {e2} tane 2, {e3} tane 3, {e5} tane 5 ve {e7} tane 7 var.", "Toplam = 2 · {e2} + 3 · {e3} + 5 · {e5} + 7 · {e7}.", "Toplam = {x}."],
          ["The circles hold {e2} twos, {e3} threes, {e5} fives and {e7} sevens.", "Sum = 2 · {e2} + 3 · {e3} + 5 · {e5} + 7 · {e7}.", "Sum = {x}."],
          ["In den Kreisen stehen {e2}-mal die 2, {e3}-mal die 3, {e5}-mal die 5 und {e7}-mal die 7.", "Summe = 2 · {e2} + 3 · {e3} + 5 · {e5} + 7 · {e7}.", "Summe = {x}."])),
      K({ ...US, x: "pow(2, e2 % 2) * pow(3, e3 % 2) * pow(5, e5 % 2) * pow(7, e7 % 2)", d1: "2 * pow(2, e2 % 2) * pow(3, e3 % 2) * pow(5, e5 % 2) * pow(7, e7 % 2)", d2: "2 * pow(3, min(e3, 1)) * pow(5, min(e5, 1)) * pow(7, min(e7, 1))", d3: "N", d4: "pow(2, e2 % 2) * pow(3, e3 % 2) * pow(5, e5 % 2) * pow(7, e7 % 2) + 1" }, [...USW, "(e2 % 2) + (e3 % 2) + (e5 % 2) + (e7 % 2) >= 1"],
        T("Şekildeki çarpan ağacında {N} sayısı ayrılmıştır. {N} · k bir tam kare olacak şekilde en küçük pozitif tam sayı k kaçtır?",
          "The factor tree splits {N}. What is the smallest positive integer k for which {N} · k is a perfect square?",
          "Der Faktorbaum zerlegt {N}. Welches ist die kleinste positive ganze Zahl k, für die {N} · k eine Quadratzahl ist?"),
        S(["{N} = 2^{e2} · 3^{e3} · 5^{e5} · 7^{e7}.", "Tam karede her asalın üssü çifttir; üssü tek olan asalları birer kez daha çarparız.", "k = {x}."],
          ["{N} = 2^{e2} · 3^{e3} · 5^{e5} · 7^{e7}.", "In a perfect square every exponent is even, so multiply once more by each prime with an odd exponent.", "k = {x}."],
          ["{N} = 2^{e2} · 3^{e3} · 5^{e5} · 7^{e7}.", "In einer Quadratzahl sind alle Exponenten gerade; jede Primzahl mit ungeradem Exponenten wird noch einmal multipliziert.", "k = {x}."])),
    ],
  });

  // ---------- 3) Rafta kitap dizilişi ----------
  add({
    id: "mat-10-raf-dizilis", topic: "mat-olasilik", grade: 10, level: 2,
    ...K({ m: { min: 2, max: 3 }, n: { min: 2, max: 4 }, x: "fact(m + n)", d1: "fact(m) * fact(n)", d2: "fact(m + n - 1)", d3: "(m + n) * (m + n)", d4: "fact(m) + fact(n)" }, [],
      T("Birbirinden farklı {m} matematik kitabı (A) ve {n} roman (B) şekildeki rafa yan yana diziliyor. Kaç farklı diziliş vardır?",
        "{m} different maths books (A) and {n} different novels (B) are placed side by side on the shelf. How many different arrangements are there?",
        "{m} verschiedene Mathebücher (A) und {n} verschiedene Romane (B) werden nebeneinander ins Regal gestellt. Wie viele Anordnungen gibt es?"),
      S(["Rafta toplam {=m+n} farklı kitap var.", "{=m+n} farklı nesne {=m+n}! farklı biçimde sıralanır.", "{=m+n}! = {x}."],
        ["There are {=m+n} different books in all.", "{=m+n} different objects can be ordered in {=m+n}! ways.", "{=m+n}! = {x}."],
        ["Insgesamt sind es {=m+n} verschiedene Bücher.", "{=m+n} verschiedene Dinge lassen sich auf {=m+n}! Arten anordnen.", "{=m+n}! = {x}."])),
    // Kurgular: bütün dizilişler, A'lar yan yana, iki uçta A, A'lar yan yana değil, A1 ortada
    scenarios: [
      {},
      K({ m: { min: 2, max: 4 }, n: { min: 2, max: 4 }, x: "fact(n + 1) * fact(m)", d1: "fact(n + 1)", d2: "fact(m + n)", d3: "fact(n) * fact(m)", d4: "fact(n + 1) * m" }, [],
        T("Birbirinden farklı {m} matematik kitabı (A) ve {n} roman (B) rafa dizilecektir. Matematik kitapları şekildeki gibi hep yan yana olacaksa kaç farklı diziliş vardır?",
          "{m} different maths books (A) and {n} different novels (B) go on a shelf. If the maths books must stay together as shown, how many arrangements are there?",
          "{m} verschiedene Mathebücher (A) und {n} verschiedene Romane (B) kommen ins Regal. Wenn die Mathebücher wie abgebildet zusammenstehen, wie viele Anordnungen gibt es?"),
        S(["Matematik kitaplarını tek bir blok sayarız: blok ve {n} roman, toplam {=n+1} nesne → {=n+1}! diziliş.", "Blok içinde {m} kitap kendi arasında {m}! biçimde dizilir.", "Diziliş = {=n+1}! · {m}! = {x}."],
          ["Treat the maths books as one block: the block and {n} novels are {=n+1} objects → {=n+1}! orders.", "Inside the block the {m} books can be ordered in {m}! ways.", "Arrangements = {=n+1}! · {m}! = {x}."],
          ["Die Mathebücher bilden einen Block: Block und {n} Romane sind {=n+1} Dinge → {=n+1}! Anordnungen.", "Im Block lassen sich die {m} Bücher auf {m}! Arten ordnen.", "Anordnungen = {=n+1}! · {m}! = {x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 2, max: 4 }, x: "m * (m - 1) * fact(m + n - 2)", d1: "fact(m + n - 2)", d2: "m * fact(m + n - 2)", d3: "2 * fact(m + n - 2)", d4: "m * (m - 1) * fact(m + n - 1)" }, [],
        T("Birbirinden farklı {m} matematik kitabı (A) ve {n} roman (B) rafa dizilecektir. Rafın iki ucunda da birer matematik kitabı olacaksa kaç farklı diziliş vardır?",
          "{m} different maths books (A) and {n} different novels (B) go on a shelf. If there must be a maths book at each end, how many arrangements are there?",
          "{m} verschiedene Mathebücher (A) und {n} verschiedene Romane (B) kommen ins Regal. Wenn an beiden Enden je ein Mathebuch steht, wie viele Anordnungen gibt es?"),
        S(["Sol uca {m}, sağ uca kalan {=m-1} matematik kitabından biri gelir: {m} · {=m-1}.", "Ortadaki {=m+n-2} kitap {=m+n-2}! biçimde dizilir.", "Diziliş = {m} · {=m-1} · {=m+n-2}! = {x}."],
          ["The left end takes one of {m} maths books, the right end one of the remaining {=m-1}: {m} · {=m-1}.", "The {=m+n-2} books in between can be ordered in {=m+n-2}! ways.", "Arrangements = {m} · {=m-1} · {=m+n-2}! = {x}."],
          ["Links steht eines der {m} Mathebücher, rechts eines der übrigen {=m-1}: {m} · {=m-1}.", "Die {=m+n-2} Bücher dazwischen lassen sich auf {=m+n-2}! Arten ordnen.", "Anordnungen = {m} · {=m-1} · {=m+n-2}! = {x}."])),
      K({ m: { min: 2, max: 3 }, n: { min: 2, max: 4 }, x: "fact(n) * perm(n + 1, m)", d1: "fact(n) * comb(n + 1, m)", d2: "fact(m + n) - fact(n + 1) * fact(m)", d3: "perm(n + 1, m)", d4: "fact(n) * fact(m)" }, ["m <= n + 1"],
        T("Birbirinden farklı {m} matematik kitabı (A) ve {n} roman (B) rafa dizilecektir. Hiçbir iki matematik kitabı yan yana gelmeyecekse kaç farklı diziliş vardır?",
          "{m} different maths books (A) and {n} different novels (B) go on a shelf. If no two maths books may stand next to each other, how many arrangements are there?",
          "{m} verschiedene Mathebücher (A) und {n} verschiedene Romane (B) kommen ins Regal. Wenn keine zwei Mathebücher nebeneinanderstehen dürfen, wie viele Anordnungen gibt es?"),
        S(["Önce {n} romanı dizeriz: {n}! biçim. Romanların arasında ve iki ucunda {=n+1} boşluk oluşur.", "{m} matematik kitabını bu {=n+1} boşluğun farklı olanlarına sırayla yerleştiririz: {=n+1} · {=n} ... ({m} çarpan) = {=perm(n+1,m)}.", "Diziliş = {n}! · {=perm(n+1,m)} = {x}."],
          ["First arrange the {n} novels: {n}! ways. This leaves {=n+1} gaps between and at the ends.", "Place the {m} maths books in different gaps, in order: {=n+1} · {=n} ... ({m} factors) = {=perm(n+1,m)}.", "Arrangements = {n}! · {=perm(n+1,m)} = {x}."],
          ["Zuerst die {n} Romane: {n}! Arten. Dazwischen und an den Enden entstehen {=n+1} Lücken.", "Die {m} Mathebücher kommen der Reihe nach in verschiedene Lücken: {=n+1} · {=n} ... ({m} Faktoren) = {=perm(n+1,m)}.", "Anordnungen = {n}! · {=perm(n+1,m)} = {x}."])),
      K({ j: { min: 1, max: 4 }, m: "pick(j, 2, 2, 3, 3)", n: "pick(j, 3, 5, 2, 4)", x: "fact(m + n - 1)", d1: "fact(m + n)", d2: "(m + n) * fact(m + n - 2)", d3: "fact(m + n - 2)", d4: "m * fact(m + n - 1)" }, [],
        T("Birbirinden farklı {m} matematik kitabı (A1, A2, ...) ve {n} roman (B) rafa dizilecektir. A1 kitabı şekildeki gibi tam ortada olacaksa kaç farklı diziliş vardır?",
          "{m} different maths books (A1, A2, ...) and {n} different novels (B) go on a shelf. If book A1 must be exactly in the middle as shown, how many arrangements are there?",
          "{m} verschiedene Mathebücher (A1, A2, ...) und {n} verschiedene Romane (B) kommen ins Regal. Wenn A1 wie abgebildet genau in der Mitte steht, wie viele Anordnungen gibt es?"),
        S(["Rafta {=m+n} yer var; ortadaki yer A1'e ayrılır.", "Kalan {=m+n-1} kitap kalan {=m+n-1} yere {=m+n-1}! biçimde dizilir.", "Diziliş = {=m+n-1}! = {x}."],
          ["The shelf has {=m+n} places; the middle one is kept for A1.", "The other {=m+n-1} books fill the other places in {=m+n-1}! ways.", "Arrangements = {=m+n-1}! = {x}."],
          ["Das Regal hat {=m+n} Plätze; der mittlere ist für A1 reserviert.", "Die übrigen {=m+n-1} Bücher verteilen sich auf {=m+n-1}! Arten.", "Anordnungen = {=m+n-1}! = {x}."])),
    ],
  });
})();
