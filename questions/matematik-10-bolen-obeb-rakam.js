// MATEMATİK · 10. sınıf: asal çarpanlardan bölen, EBOB-EKOK düzenekleri, kontrol basamağı (şekilli) (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-bolen-obeb-rakam.js bölenleri tek tek sayarak, katları ve
// rakamları deneyerek bağımsız olarak hesaplar.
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
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const kutu = (f, s, x, y, w, h, t, cls) => s.add(f.rect(x, y, w, h, cls || "ln"), f.rect(x, y, w, h, "ln"), f.text(x + w / 2, y + h / 2, t, { size: 14, cls: "b" }));
  // yan yana basamak kutuları
  const hane = (f, s, list, y, w, h) => { const x0 = 160 - (list.length * w) / 2; list.forEach((t, i) => kutu(f, s, x0 + i * w, y, w, h, t, t === "a" || t === "b" || t === "?" ? "liq2" : "ln")); };
  // üstten görünüşlü dişli
  const disli = (f, s, cx, cy, r, n, ad) => {
    s.add(f.circle(cx, cy, r - 3, "liq3"), f.circle(cx, cy, r - 3, "ln"));
    for (let i = 0; i < n; i++) { const t = (2 * Math.PI * i) / n - Math.PI / 2; s.add(f.line(cx + (r - 3) * Math.cos(t), cy + (r - 3) * Math.sin(t), cx + (r + 2) * Math.cos(t), cy + (r + 2) * Math.sin(t), "ln")); }
    s.add(f.circle(cx, cy - r + 9, 3.5, "dot"), f.circle(cx, cy, 2.5, "dot"), et(f, cx, cy + 14, ad));
  };

  const SEKIL = {
    "mat-10-bolen-iki-adim": [
      (v, f) => {
        const s = f.svg(320, 190), n = v.m + 3, a = Math.min(22, 120 / v.m), x0 = 176 - (n * a) / 2;
        for (let i = 0; i < n; i++) for (let j = 0; j < v.m; j++) s.add(f.rect(x0 + i * a, 14 + j * a, a, a, "liq2"), f.rect(x0 + i * a, 14 + j * a, a, a, "ln"));
        s.add(et(f, x0 - 8, 14 + (v.m * a) / 2, L(f, "≥ " + v.m, "≥ " + v.m, "≥ " + v.m), { a: "end" }), et(f, 176, 24 + v.m * a, "≥ " + v.m), et(f, 160, 162, L(f, "toplam " + v.A + " karo", v.A + " tiles in all", "insgesamt " + v.A + " Fliesen"), { size: 13 }));
        s.add(f.text(160, 180, L(f, "(örnek bir dizilişin bir köşesi)", "(a corner of one possible arrangement)", "(Ecke einer möglichen Anordnung)"), { size: 10, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 190);
        s.add(f.rect(96, 20, 128, 128, "liq"), f.rect(96, 20, 128, 128, "ln"));
        s.add(et(f, 160, 84, v.N + " × k", { size: 14 }), et(f, 160, 166, L(f, "alanı " + v.N + " · k br² olan kare", "square of area " + v.N + " · k", "Quadrat mit Fläche " + v.N + " · k"), { size: 12 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 176), sup = "⁰¹²³⁴⁵⁶⁷⁸⁹";
        const cols = ["1", "2", v.a > 1 ? "…" : null, "2" + sup[v.a]].filter((c) => c && !(v.a === 1 && c === "2" + sup[1]));
        const rows = ["1", String(v.p), "…", v.p + "ⁿ"];
        const w = 54, x0 = 160 - ((cols.length + 1) * w) / 2;
        s.add(f.text(x0 + w / 2, 28, "×", { size: 13 }));
        cols.forEach((c, i) => kutu(f, s, x0 + (i + 1) * w, 16, w, 26, c, "liq2"));
        rows.forEach((r, j) => { kutu(f, s, x0, 42 + j * 26, w, 26, r, "liq2"); cols.forEach((c, i) => kutu(f, s, x0 + (i + 1) * w, 42 + j * 26, w, 26, j === rows.length - 1 && i === cols.length - 1 ? "N" : r === "…" || c === "…" ? "…" : "·")); });
        s.add(f.text(160, 164, L(f, "bölen tablosu: " + v.D + " bölen", "divisor table: " + v.D + " divisors", "Teilertabelle: " + v.D + " Teiler"), { size: 12, cls: "b" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 184);
        [[30, 2], [96, 3], [186, 4]].forEach(([x, k]) => { for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s.add(f.rect(x + i * 20, 96 - k * 20 + j * 20, 20, 20, "liq2"), f.rect(x + i * 20, 96 - k * 20 + j * 20, 20, 20, "ln")); });
        s.add(et(f, 290, 66, "…", { size: 16 }), et(f, 160, 130, L(f, "eş büyüklükte kare panolar", "equal square panels", "gleich große quadratische Tafeln")), et(f, 160, 160, L(f, "karo sayısı: " + v.N, "number of tiles: " + v.N, "Anzahl Fliesen: " + v.N), { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180);
        for (let j = 0; j < 3; j++) { for (let i = 0; i < 9; i++) s.add(f.circle(78 + i * 20, 30 + j * 26, 7, "liq2"), f.circle(78 + i * 20, 30 + j * 26, 7, "ln")); s.add(f.text(262, 30 + j * 26, "…", { size: 13 })); }
        s.add(et(f, 160, 112, "⋮", { size: 16 }), et(f, 160, 140, L(f, "toplam " + v.N + " öğrenci", v.N + " students in all", "insgesamt " + v.N + " Schüler")), et(f, 160, 160, L(f, "sıradaki sayı " + v.m + " sayısının katı", "row size is a multiple of " + v.m, "Reihenlänge: Vielfaches von " + v.m)));
        return s;
      },
    ],
    "mat-10-ebob-ekok-duzenek": [
      (v, f) => {
        const s = f.svg(320, 190), ks = 136 / (v.p + v.q + v.r), R = [v.p * ks, v.q * ks, v.r * ks];
        let x = 160 - (R[0] + R[1] + R[2]);
        const ads = ["A: " + v.p, "B: " + v.q, "C: " + v.r];
        [v.p, v.q, v.r].forEach((n, i) => { disli(f, s, x + R[i], 90, R[i], n, ""); s.add(et(f, x + R[i], i === 1 ? 90 - R[i] - 14 : 90 + R[i] + 16, ads[i] + L(f, " diş", " teeth", " Zähne"), { size: 11 })); x += 2 * R[i]; });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 200), k = 120 / Math.max(v.a, v.b, v.c), w = v.a * k, h = v.c * k, d = v.b * k * 0.5, x = 138 - (w + d) / 2, y = 40 + d;
        s.add(f.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], "liq"), f.poly([[x, y], [x + d, y - d], [x + w + d, y - d], [x + w, y]], "liq2"), f.poly([[x + w, y], [x + w + d, y - d], [x + w + d, y - d + h], [x + w, y + h]], "liq3"));
        [[[x, y], [x + w, y]], [[x + w, y], [x + w, y + h]], [[x + w, y + h], [x, y + h]], [[x, y + h], [x, y]], [[x, y], [x + d, y - d]], [[x + d, y - d], [x + w + d, y - d]], [[x + w + d, y - d], [x + w, y]], [[x + w + d, y - d], [x + w + d, y - d + h]], [[x + w + d, y - d + h], [x + w, y + h]]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "ln")));
        s.add(et(f, x + w / 2, y + h + 15, v.a + " cm"), et(f, x + w + d / 2 + 8, y + h - d / 2 + 8, v.b + " cm", { a: "start" }), et(f, x - 8, y + h / 2, v.c + " cm", { a: "end" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 176);
        [["A", 90, v.a], ["B", 230, v.b]].forEach(([ad, x, t]) => { s.add(f.circle(x, 46, 16, "liq2"), f.circle(x, 46, 16, "ln"), et(f, x, 46, ad)); for (let i = 0; i < 8; i++) { const q = (Math.PI / 4) * i; s.add(f.line(x + 20 * Math.cos(q), 46 + 20 * Math.sin(q), x + 27 * Math.cos(q), 46 + 27 * Math.sin(q), "ln")); } s.add(et(f, x, 90, L(f, t + " dk'da bir", "every " + t + " min", "alle " + t + " min"))); });
        s.add(f.arrow(24, 130, 300, 130, "ln"), f.line(36, 122, 36, 138, "ln thick"), f.line(270, 122, 270, 138, "ln thick"), et(f, 36, 154, v.H + ".00"), et(f, 270, 154, "12.00"), et(f, 160, 116, L(f, "birlikte yandı", "both flashed", "beide geblinkt"), { size: 10 }), f.arrow(120, 116, 44, 126, "thin"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 160), k = 200 / v.a;
        s.add(f.rect(60, 30, v.a * k, 18, "liq2"), f.rect(60, 30, v.a * k, 18, "ln"), f.rect(60, 84, 190, 18, "liq3"), f.rect(60, 84, 190, 18, "dash"), et(f, 60 + (v.a * k) / 2, 18, v.a + " cm"), et(f, 155, 72, "? cm"), et(f, 44, 40, "1"), et(f, 44, 94, "2"));
        s.add(et(f, 160, 128, L(f, "en büyük ortak parça: " + v.g + " cm", "largest common piece: " + v.g + " cm", "größtes gemeinsames Stück: " + v.g + " cm"), { size: 11 }), et(f, 160, 148, L(f, "ilk ortak uzunluk: " + v.L + " cm", "first equal length: " + v.L + " cm", "erste gleiche Länge: " + v.L + " cm"), { size: 11 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), ax = (v.c * v.c + v.a * v.a - v.b * v.b) / (2 * v.a), ay = Math.sqrt(v.c * v.c - ax * ax), k = Math.min(210 / v.a, 140 / ay);
        const x0 = 160 - (v.a * k) / 2, B = [x0, 180], C = [x0 + v.a * k, 180], A = [x0 + ax * k, 180 - ay * k];
        s.add(f.poly([A, B, C], "liq"), f.line(A[0], A[1], B[0], B[1], "ln thick"), f.line(B[0], B[1], C[0], C[1], "ln thick"), f.line(A[0], A[1], C[0], C[1], "ln thick"), ...[A, B, C].map((p) => f.circle(p[0], p[1], 4, "dot")));
        s.add(et(f, (B[0] + C[0]) / 2, 197, v.a + " m"), et(f, (A[0] + B[0]) / 2 - 8, (A[1] + B[1]) / 2 - 4, v.c + " m", { a: "end" }), et(f, (A[0] + C[0]) / 2 + 8, (A[1] + C[1]) / 2 - 4, v.b + " m", { a: "start" }));
        return s;
      },
    ],
    "mat-10-kontrol-basamagi": [
      (v, f) => {
        const s = f.svg(320, 170), list = [v.p, v.q, "a", v.r, v.s, v.t, v.k];
        let x = 52;
        [3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 1, 2, 1, 1, 3].forEach((w, i) => { if (i % 2 === 0) s.add(f.rect(x, 18, w * 2.4, 66, "dot")); x += w * 2.4 + 1.6; });
        hane(f, s, list, 96, 30, 26);
        s.add(f.text(150, 140, L(f, "ilk altı rakam", "first six digits", "erste sechs Ziffern"), { size: 10, cls: "mut" }), f.text(265, 140, L(f, "kontrol", "check", "Prüfziffer"), { size: 10, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 170);
        s.add(f.rect(46, 14, 228, 138, "liq"), f.rect(46, 14, 228, 138, "ln"), et(f, 160, 34, L(f, "ÜYE KARTI", "MEMBER CARD", "MITGLIEDSKARTE"), { size: 13 }));
        hane(f, s, [v.p, v.q, "a", v.r], 58, 38, 34);
        s.add(et(f, 160, 122, L(f, "kontrol rakamı: " + v.k, "check digit: " + v.k, "Prüfziffer: " + v.k), { size: 13 }), f.text(160, 140, L(f, "(7 ile bölümden kalan)", "(remainder on division by 7)", "(Rest bei Division durch 7)"), { size: 10, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 130);
        hane(f, s, [v.p, v.q, "a", v.r, v.s], 30, 40, 42);
        s.add(et(f, 160, 98, L(f, "11 ile tam bölünüyor", "divisible by 11", "durch 11 teilbar"), { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 140), list = [v.p, "a", v.q, "b"];
        list.forEach((t, i) => { const x = 74 + i * 58; s.add(f.circle(x, 56, 24, t === "a" || t === "b" ? "liq2" : "ln"), f.circle(x, 56, 24, "ln"), et(f, x, 56, String(t), { size: 17 }), f.line(x, 22, x, 30, "ln thick")); });
        s.add(f.rect(36, 16, 248, 80, "ln"), et(f, 160, 118, L(f, "şifre 36 ile tam bölünüyor", "code is divisible by 36", "Code ist durch 36 teilbar")));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 170);
        [v.c1, v.c2, v.c3, v.c4, v.c5].forEach((c, i) => { const x = 28 + i * 54; s.add(f.rect(x, 18, 46, 62, "liq"), f.rect(x, 18, 46, 62, "ln"), f.text(x + 23, 49, String(c), { size: 22, cls: "b" })); });
        [0, 1, 2].forEach((i) => s.add(f.rect(94 + i * 46, 104, 40, 40, "dash"), f.text(114 + i * 46, 124, "?", { size: 15 })));
        s.add(f.text(160, 160, L(f, "3 ile bölünen en büyük sayı", "largest number divisible by 3", "größte durch 3 teilbare Zahl"), { size: 11 }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const sayi = (tr, en, de) => ({ unit: { tr, en, de } });

  // ---------- 1) Asal çarpanlardan bölen ----------
  const TAU = "(a + 1) * (b + 1) * (c + 1)";
  add({
    id: "mat-10-bolen-iki-adim", topic: "mat-sayilar", level: 3,
    ...K({ a: { min: 2, max: 5 }, b: { min: 1, max: 3 }, c: { min: 0, max: 2 }, m: { min: 3, max: 6 }, A: "2^a * 3^b * 5^c", t: TAU,
      sm: "2 + if(m >= 4 and b >= 1, 1, 0) + if(m >= 5, 1, 0) + if(m >= 6 and c >= 1, 1, 0)",
      h: "floor((t + 1) / 2)", x: "h - sm", d1: "h", d2: "t", d3: "t - 2 * sm", d4: "h - sm + 1" }, ["A <= 1200", "m * m < A", "x >= 2"],
      T("Bir seramik ustası {A} özdeş kare karonun tamamını kullanarak, her kenarında en az {m} karo bulunan dikdörtgen bir pano yapacaktır (kare de dikdörtgendir). Döndürülünce aynı olan panolar bir sayılırsa kaç farklı pano yapılabilir?",
        "A tiler uses all of {A} identical square tiles to make a rectangular panel with at least {m} tiles along each side (a square counts as a rectangle). If panels that coincide after turning count once, how many different panels are possible?",
        "Ein Fliesenleger verlegt alle {A} gleichen quadratischen Fliesen zu einer rechteckigen Tafel mit mindestens {m} Fliesen an jeder Seite (ein Quadrat zählt als Rechteck). Gedrehte Tafeln zählen nur einmal. Wie viele verschiedene Tafeln sind möglich?"),
      S(["{A} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup> olduğundan pozitif bölen sayısı {t} olur.", "Bölen çiftleriyle {=h} farklı dikdörtgen kurulur.", "Kısa kenarı {m} karodan az olan {=sm} dikdörtgen çıkarılır: {=h} − {=sm} = {x}."],
        ["{A} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup>, so it has {t} positive divisors.", "The divisor pairs give {=h} different rectangles.", "Remove the {=sm} rectangles with a side shorter than {m}: {=h} − {=sm} = {x}."],
        ["{A} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup> hat {t} positive Teiler.", "Aus den Teilerpaaren entstehen {=h} verschiedene Rechtecke.", "Die {=sm} Rechtecke mit einer Seite unter {m} entfallen: {=h} − {=sm} = {x}."])),
    scenarios: [
      {},
      K({ a: { min: 1, max: 4 }, b: { min: 0, max: 3 }, c: { min: 0, max: 2 }, N: "2^a * 3^b * 5^c", A1: "a + a % 2", B1: "b + b % 2", C1: "c + c % 2", x: "(A1 + 1) * (B1 + 1) * (C1 + 1)", d1: TAU, d2: "if(a % 2 == 1, 2, 1) * if(b % 2 == 1, 3, 1) * if(c % 2 == 1, 5, 1)", d3: "(A1 / 2 + 1) * (B1 / 2 + 1) * (C1 / 2 + 1)", d4: "A1 + B1 + C1 + 3" }, ["a % 2 + b % 2 + c % 2 >= 1", "N >= 12", "N <= 2000"],
        T("{N} sayısı en küçük k doğal sayısıyla çarpılınca tam kare oluyor. Elde edilen N·k tam karesinin kaç pozitif tam sayı böleni vardır?",
          "Multiplying {N} by the smallest natural number k gives a perfect square. How many positive divisors does this square N·k have?",
          "Multipliziert man {N} mit der kleinsten natürlichen Zahl k, entsteht eine Quadratzahl. Wie viele positive Teiler hat diese Quadratzahl N·k?"),
        S(["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup>.", "Tek üslü her asaldan bir tane daha gerekir: N·k = 2<sup>{A1}</sup> · 3<sup>{B1}</sup> · 5<sup>{C1}</sup>.", "Bölen sayısı ({A1}+1)({B1}+1)({C1}+1) = {x}."],
          ["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup>.", "One more of every prime with an odd exponent: N·k = 2<sup>{A1}</sup> · 3<sup>{B1}</sup> · 5<sup>{C1}</sup>.", "Number of divisors ({A1}+1)({B1}+1)({C1}+1) = {x}."],
          ["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup>.", "Jede Primzahl mit ungeradem Exponenten braucht einen Faktor mehr: N·k = 2<sup>{A1}</sup> · 3<sup>{B1}</sup> · 5<sup>{C1}</sup>.", "Teileranzahl ({A1}+1)({B1}+1)({C1}+1) = {x}."])),
      K({ a: { min: 1, max: 5 }, n: { min: 2, max: 5 }, j: { min: 1, max: 3 }, p: "pick(j, 3, 5, 7)", D: "(a + 1) * (n + 1)", x: "2^a * p^n", d1: "2^a * p^(n + 1)", d2: "2^a * p^(n - 1)", d3: "n", d4: "2^a * p * n" }, ["x <= 20000"],
        T("n bir doğal sayı olmak üzere N = 2<sup>{a}</sup> · {p}<sup>n</sup> sayısının {D} tane pozitif tam sayı böleni vardır. N sayısı kaçtır?",
          "For a natural number n, the number N = 2<sup>{a}</sup> · {p}<sup>n</sup> has {D} positive divisors. What is N?",
          "Für eine natürliche Zahl n hat N = 2<sup>{a}</sup> · {p}<sup>n</sup> genau {D} positive Teiler. Wie groß ist N?"),
        S(["Bölen sayısı ({a}+1)(n+1) = {D}.", "Buradan n + 1 = {=n+1}, yani n = {n}.", "N = 2<sup>{a}</sup> · {p}<sup>{n}</sup> = {x}."],
          ["The number of divisors is ({a}+1)(n+1) = {D}.", "So n + 1 = {=n+1}, that is n = {n}.", "N = 2<sup>{a}</sup> · {p}<sup>{n}</sup> = {x}."],
          ["Die Teileranzahl ist ({a}+1)(n+1) = {D}.", "Also n + 1 = {=n+1}, d. h. n = {n}.", "N = 2<sup>{a}</sup> · {p}<sup>{n}</sup> = {x}."])),
      K({ a: { min: 2, max: 7 }, b: { min: 1, max: 5 }, c: { min: 0, max: 2 }, N: "2^a * 3^b * 5^c", u: "floor(a / 2)", v: "floor(b / 2)", w: "floor(c / 2)", x: "(u + 1) * (v + 1) * (w + 1)", d1: TAU, d2: "u + v + w + 1", d3: "x - 1", d4: "(ceil(a / 2) + 1) * (ceil(b / 2) + 1) * (ceil(c / 2) + 1)" }, ["N <= 20000", "x >= 4"],
        T("{N} tane özdeş kare karo, hiç karo artmadan eş büyüklükte dolu kare panolara ayrılacaktır. Bir panodaki karo sayısı kaç farklı değer alabilir? (Tek karoluk pano da kare sayılır.)",
          "{N} identical square tiles are split, with none left over, into equal filled square panels. How many different values can the number of tiles in one panel take? (A single tile also counts as a square.)",
          "{N} gleiche quadratische Fliesen werden ohne Rest in gleich große, vollständig gefüllte quadratische Tafeln aufgeteilt. Wie viele verschiedene Werte kann die Fliesenzahl einer Tafel annehmen? (Auch eine einzelne Fliese ist ein Quadrat.)"),
        S(["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup>.", "Panodaki karo sayısı hem tam kare hem {N} sayısının böleni olmalı: üsler çift seçilir.", "Seçim sayısı {=u+1} · {=v+1} · {=w+1} = {x}."],
          ["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup>.", "The tile count of a panel must be a square dividing {N}: choose even exponents.", "Number of choices {=u+1} · {=v+1} · {=w+1} = {x}."],
          ["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup>.", "Die Fliesenzahl einer Tafel muss eine Quadratzahl sein, die {N} teilt: gerade Exponenten wählen.", "Anzahl der Möglichkeiten {=u+1} · {=v+1} · {=w+1} = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 0, max: 2 }, c: { min: 0, max: 1 }, j: { min: 1, max: 4 }, m: "pick(j, 6, 8, 12, 15)", mp: "pick(j, 1, 3, 2, 0)", mq: "pick(j, 1, 0, 1, 1)", mr: "pick(j, 0, 0, 0, 1)", M: "2^a * 3^b * 5^c", N: "m * M", tM: TAU, tN: "(a + mp + 1) * (b + mq + 1) * (c + mr + 1)", x: "tM - 1", d1: "tM", d2: "tN - 1", d3: "tN", d4: "tM - 2" }, ["N <= 1500", "M >= 6"],
        T("Bir törende {N} öğrencinin tamamı, her sırada eşit sayıda ve sayısı {m} sayısının katı kadar öğrenci olacak biçimde en az 2 sıra halinde dizilecektir. Kaç farklı sıra düzeni kurulabilir?",
          "At a ceremony all {N} students line up in at least 2 rows with equally many students in each row, and the row size is a multiple of {m}. How many different arrangements are possible?",
          "Bei einer Feier stellen sich alle {N} Schüler in mindestens 2 Reihen mit gleich vielen Schülern auf, wobei die Reihenlänge ein Vielfaches von {m} ist. Wie viele verschiedene Aufstellungen sind möglich?"),
        S(["Sıradaki öğrenci sayısı {m}·d olsun; d, {=M} = {N} / {m} sayısını bölmelidir.", "{=M} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup> sayısının {tM} böleni vardır.", "d = {=M} tek sıra verir, çıkarılır: {tM} − 1 = {x}."],
          ["Let the row size be {m}·d; then d divides {=M} = {N} / {m}.", "{=M} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup> has {tM} divisors.", "d = {=M} gives a single row, so remove it: {tM} − 1 = {x}."],
          ["Die Reihenlänge sei {m}·d; dann teilt d die Zahl {=M} = {N} / {m}.", "{=M} = 2<sup>{a}</sup> · 3<sup>{b}</sup> · 5<sup>{c}</sup> hat {tM} Teiler.", "d = {=M} ergibt nur eine Reihe und entfällt: {tM} − 1 = {x}."])),
    ],
  });

  // ---------- 2) EBOB-EKOK düzenekleri ----------
  add({
    id: "mat-10-ebob-ekok-duzenek", topic: "mat-sayilar", level: 3,
    ...K({ i: { min: 1, max: 10 }, g: { values: [3, 4, 5, 6, 8] }, p: "g * pick(i, 2, 3, 2, 3, 4, 2, 3, 4, 3, 5)", q: "g * pick(i, 3, 4, 3, 4, 5, 5, 5, 6, 4, 6)", r: "g * pick(i, 5, 5, 4, 6, 6, 6, 6, 9, 8, 8)", Lm: "lcm(lcm(p, q), r)", x: "Lm / p", d1: "Lm / q", d2: "Lm / r", d3: "lcm(p, q) / p", d4: "Lm / g" }, [],
      T("Birbirine geçmiş A, B ve C dişlilerinde sırasıyla {p}, {q} ve {r} diş vardır. Üç dişlinin işaretleri başta en üsttedir. İşaretler tekrar aynı anda en üste geldiğinde A dişlisi en az kaç tur atmış olur?",
        "Meshed gears A, B and C have {p}, {q} and {r} teeth. All three marks start at the top. When the marks are next at the top at the same time, how many turns at least has gear A made?",
        "Die ineinandergreifenden Zahnräder A, B und C haben {p}, {q} und {r} Zähne. Alle drei Markierungen stehen anfangs oben. Wie viele Umdrehungen hat Rad A mindestens gemacht, wenn sie wieder gleichzeitig oben stehen?"),
      S(["Üç dişlide de geçen diş sayısı eşittir ve bu sayı {p}, {q}, {r} sayılarının katı olmalıdır.", "EKOK({p}, {q}, {r}) = {Lm}.", "A dişlisinin tur sayısı {Lm} / {p} = {x}."],
        ["The same number of teeth passes on each gear and it must be a multiple of {p}, {q} and {r}.", "lcm({p}, {q}, {r}) = {Lm}.", "Gear A makes {Lm} / {p} = {x} turns."],
        ["Auf jedem Rad laufen gleich viele Zähne durch, und diese Zahl muss ein Vielfaches von {p}, {q} und {r} sein.", "kgV({p}, {q}, {r}) = {Lm}.", "Rad A macht {Lm} / {p} = {x} Umdrehungen."])),
    scenarios: [
      {},
      K({ g: { min: 2, max: 6 }, p: { min: 2, max: 7 }, q: { min: 2, max: 5 }, r: { min: 2, max: 4 }, a: "g * p", b: "g * q", c: "g * r", x: "p * q * r", d1: "g", d2: "p + q + r", d3: "p * q * r * g", d4: "p * q" }, ["gcd(gcd(p, q), r) == 1", "p > q"],
        T("İç ayrıtları {a} cm, {b} cm ve {c} cm olan kutu, birbirine eş ve ayrıtı mümkün olan en büyük tam sayı olan küplerle hiç boşluk kalmadan doldurulacaktır. Kaç küp gerekir?",
          "A box with inner edges {a} cm, {b} cm and {c} cm is filled without gaps with identical cubes whose edge is the largest possible whole number. How many cubes are needed?",
          "Eine Kiste mit den Innenkanten {a} cm, {b} cm und {c} cm wird lückenlos mit gleichen Würfeln gefüllt, deren Kante die größtmögliche ganze Zahl ist. Wie viele Würfel braucht man?"),
        S(["Küpün ayrıtı üç ölçüyü de tam bölmeli: EBOB({a}, {b}, {c}) = {g} cm.", "Ayrıtlara sırayla {p}, {q} ve {r} küp dizilir.", "Toplam {p} · {q} · {r} = {x} küp."],
          ["The cube edge must divide all three lengths: gcd({a}, {b}, {c}) = {g} cm.", "Along the edges fit {p}, {q} and {r} cubes.", "Total {p} · {q} · {r} = {x} cubes."],
          ["Die Würfelkante muss alle drei Längen teilen: ggT({a}, {b}, {c}) = {g} cm.", "Entlang der Kanten liegen {p}, {q} und {r} Würfel.", "Insgesamt {p} · {q} · {r} = {x} Würfel."])),
      K({ a: { min: 4, max: 12 }, b: { min: 6, max: 20 }, H: { values: [8, 9, 10] }, D: "(12 - H) * 60", Lm: "lcm(a, b)", k: "floor(D / Lm)", x: "(k + 1) * Lm - D", d1: "Lm", d2: "D - k * Lm", d3: "(k + 1) * Lm", d4: "(floor(D / (a * b)) + 1) * a * b - D" }, ["a < b", "gcd(a, b) > 1", "D % Lm != 0", "Lm <= 90"],
        T("A lambası {a} dakikada bir, B lambası {b} dakikada bir yanıyor. İkisi saat {H}.00'da birlikte yanmıştır. Saat 12.00'den sonra ilk kez birlikte yandıklarında 12.00'den bu yana kaç dakika geçmiş olur?",
          "Lamp A flashes every {a} minutes and lamp B every {b} minutes. They flashed together at {H}:00. How many minutes after 12:00 do they next flash together for the first time?",
          "Lampe A blinkt alle {a} Minuten, Lampe B alle {b} Minuten. Um {H}:00 Uhr blinkten beide zugleich. Wie viele Minuten nach 12:00 Uhr blinken sie zum ersten Mal wieder gleichzeitig?"),
        S(["Birlikte yanma aralığı EKOK({a}, {b}) = {Lm} dakikadır.", "{H}.00 – 12.00 arası {D} dakikadır; bu süreyi aşan ilk {Lm} katı {=(k+1)*Lm}.", "12.00'den sonra {=(k+1)*Lm} − {D} = {x} dakika."],
          ["They flash together every lcm({a}, {b}) = {Lm} minutes.", "From {H}:00 to 12:00 is {D} minutes; the first multiple of {Lm} above {D} is {=(k+1)*Lm}.", "That is {=(k+1)*Lm} − {D} = {x} minutes after 12:00."],
          ["Gemeinsam blinken sie alle kgV({a}, {b}) = {Lm} Minuten.", "Von {H}:00 bis 12:00 sind es {D} Minuten; das erste Vielfache von {Lm} über {D} ist {=(k+1)*Lm}.", "Also {=(k+1)*Lm} − {D} = {x} Minuten nach 12:00."]), sayi("dk", "min", "min")),
      K({ g: { min: 4, max: 12 }, p: { min: 2, max: 8 }, q: { min: 3, max: 9 }, a: "g * p", L: "g * p * q", x: "g * q - a", d1: "g * q", d2: "q", d3: "a - g", d4: "g * q + a" }, ["gcd(p, q) == 1", "p < q", "L <= 400"],
        T("İki çıtadan birincisi {a} cm'dir. İki çıta da artan parça olmadan en çok {g} cm'lik eş parçalara kesilebiliyor. Aynı tür çıtalar uç uca dizilirse iki sıra ilk kez {L} cm'de eşit uzunlukta oluyor. İkinci çıta birinciden kaç cm uzundur?",
          "The first of two slats is {a} cm long. Both slats can be cut without waste into equal pieces of at most {g} cm. Laying copies end to end, the two rows first have the same length at {L} cm. By how many cm is the second slat longer than the first?",
          "Die erste von zwei Leisten ist {a} cm lang. Beide lassen sich ohne Rest in gleiche Stücke von höchstens {g} cm zersägen. Legt man gleiche Leisten aneinander, sind beide Reihen erstmals bei {L} cm gleich lang. Um wie viele cm ist die zweite Leiste länger als die erste?"),
        S(["EBOB = {g}, EKOK = {L} ve EBOB · EKOK = a · b.", "b = {g} · {L} / {a} = {=g*q} cm.", "Fark {=g*q} − {a} = {x} cm."],
          ["gcd = {g}, lcm = {L} and gcd · lcm = a · b.", "b = {g} · {L} / {a} = {=g*q} cm.", "Difference {=g*q} − {a} = {x} cm."],
          ["ggT = {g}, kgV = {L} und ggT · kgV = a · b.", "b = {g} · {L} / {a} = {=g*q} cm.", "Unterschied {=g*q} − {a} = {x} cm."]), sayi("cm", "cm", "cm")),
      K({ i: { min: 1, max: 8 }, g: { min: 3, max: 6 }, j: { min: 1, max: 4 }, fiyat: "pick(j, 20, 30, 40, 50)", u: "pick(i, 3, 4, 5, 3, 4, 5, 6, 5)", v: "pick(i, 4, 5, 6, 5, 7, 7, 7, 9)", w: "pick(i, 5, 6, 7, 7, 9, 8, 11, 11)", a: "g * u", b: "g * v", c: "g * w", x: "(u + v + w) * fiyat", d1: "(u + v + w + 3) * fiyat", d2: "u + v + w", d3: "(u + v + w - 3) * fiyat", d4: "(a + b + c) * fiyat" }, [],
        T("Kenarları {a} m, {b} m ve {c} m olan üçgen bir parkın çevresine, köşelere de gelecek biçimde eşit aralıklarla ve en az sayıda fidan dikilecektir. Bir fidan {fiyat} TL olduğuna göre tüm fidanlar kaç TL tutar?",
          "Saplings are planted around a triangular park with sides {a} m, {b} m and {c} m, at equal gaps, with one at each corner, using as few as possible. A sapling costs {fiyat} TL. What do all of them cost in TL?",
          "Rund um einen dreieckigen Park mit den Seiten {a} m, {b} m und {c} m werden in gleichen Abständen, auch an den Ecken, möglichst wenige Bäumchen gepflanzt. Ein Bäumchen kostet {fiyat} TL. Wie viel TL kosten alle?"),
        S(["Aralık en büyük olmalı: EBOB({a}, {b}, {c}) = {g} m.", "Kapalı çizgide fidan sayısı = aralık sayısı = ({a} + {b} + {c}) / {g} = {=u+v+w}.", "Tutar {=u+v+w} · {fiyat} = {x} TL."],
          ["The gap must be as large as possible: gcd({a}, {b}, {c}) = {g} m.", "On a closed path the saplings equal the gaps: ({a} + {b} + {c}) / {g} = {=u+v+w}.", "Cost {=u+v+w} · {fiyat} = {x} TL."],
          ["Der Abstand muss möglichst groß sein: ggT({a}, {b}, {c}) = {g} m.", "Auf einem geschlossenen Weg gibt es so viele Bäumchen wie Abstände: ({a} + {b} + {c}) / {g} = {=u+v+w}.", "Kosten {=u+v+w} · {fiyat} = {x} TL."]), sayi("TL", "TL", "TL")),
    ],
  });

  // ---------- 3) Kontrol basamağı ----------
  const RKM = { p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: { min: 0, max: 9 } };
  add({
    id: "mat-10-kontrol-basamagi", topic: "mat-sayilar", level: 2,
    ...K({ ...RKM, s: { min: 0, max: 9 }, t: { min: 0, max: 9 }, x: { min: 1, max: 9 }, k: "(10 - (3 * p + q + 3 * x + r + 3 * s + t) % 10) % 10", d1: "(10 - (3 * p + q + r + 3 * s + t + k) % 10) % 10", d2: "(10 - (p + q + r + s + t + k) % 10) % 10", d3: "k", d4: "(10 - x) % 10" }, [],
      T("Bir barkodda ilk altı rakam sırayla 3, 1, 3, 1, 3, 1 ile çarpılıp toplanıyor. Kontrol rakamı, bu toplama eklenince sonucu 10'un katı yapan rakamdır. İlk altı rakam {p}, {q}, a, {r}, {s}, {t} ve kontrol rakamı {k} olduğuna göre a kaçtır?",
        "In a barcode the first six digits are multiplied in order by 3, 1, 3, 1, 3, 1 and added. The check digit is the digit that makes this sum a multiple of 10. The first six digits are {p}, {q}, a, {r}, {s}, {t} and the check digit is {k}. What is a?",
        "Bei einem Strichcode werden die ersten sechs Ziffern der Reihe nach mit 3, 1, 3, 1, 3, 1 multipliziert und addiert. Die Prüfziffer ergänzt die Summe zu einem Vielfachen von 10. Die ersten sechs Ziffern sind {p}, {q}, a, {r}, {s}, {t}, die Prüfziffer ist {k}. Wie groß ist a?"),
      S(["a dışındaki ağırlıklı toplam: 3·{p} + {q} + {r} + 3·{s} + {t} = {=3*p+q+r+3*s+t}.", "{=3*p+q+r+3*s+t} + 3a + {k} sayısı 10'un katı olmalıdır.", "Bu koşulu sağlayan rakam a = {x}."],
        ["Weighted sum without a: 3·{p} + {q} + {r} + 3·{s} + {t} = {=3*p+q+r+3*s+t}.", "{=3*p+q+r+3*s+t} + 3a + {k} must be a multiple of 10.", "The digit satisfying this is a = {x}."],
        ["Gewichtete Summe ohne a: 3·{p} + {q} + {r} + 3·{s} + {t} = {=3*p+q+r+3*s+t}.", "{=3*p+q+r+3*s+t} + 3a + {k} muss ein Vielfaches von 10 sein.", "Die passende Ziffer ist a = {x}."])),
    scenarios: [
      {},
      K({ ...RKM, a1: { min: 0, max: 2 }, k: "(1000 * p + 100 * q + 10 * a1 + r) % 7", x: "2 * a1 + 7", d1: "a1 + 7", d2: "a1", d3: "k", d4: "x + 7" }, [],
        T("Bir üyelik numarası dört basamaklı {p}{q}a{r} sayısıdır; kontrol rakamı bu sayının 7 ile bölümünden kalandır. Kontrol rakamı {k} olduğuna göre a rakamının alabileceği değerlerin toplamı kaçtır?",
          "A membership number is the four-digit number {p}{q}a{r}; its check digit is the remainder when the number is divided by 7. If the check digit is {k}, what is the sum of all possible digits a?",
          "Eine Mitgliedsnummer ist die vierstellige Zahl {p}{q}a{r}; die Prüfziffer ist ihr Rest bei Division durch 7. Die Prüfziffer ist {k}. Wie groß ist die Summe aller möglichen Ziffern a?"),
        S(["a yerine 0 yazılan sayı {p}{q}0{r}; a artınca sayı 10a büyür.", "({p}{q}0{r} + 10a) sayısının 7 ile kalanı {k} olmalı: a = {a1} bulunur, 7 artırılmışı {=a1+7} de sağlar.", "Toplam {a1} + {=a1+7} = {x}."],
          ["With a = 0 the number is {p}{q}0{r}; raising a adds 10a.", "({p}{q}0{r} + 10a) must leave remainder {k}: a = {a1} works, and so does {=a1+7}.", "Sum {a1} + {=a1+7} = {x}."],
          ["Mit a = 0 ist die Zahl {p}{q}0{r}; jede Erhöhung von a addiert 10a.", "({p}{q}0{r} + 10a) muss den Rest {k} lassen: a = {a1} passt, ebenso {=a1+7}.", "Summe {a1} + {=a1+7} = {x}."])),
      K({ ...RKM, s: { min: 0, max: 9 }, x: "((q + r - p - s) % 11 + 11) % 11", d1: "9 - (p + q + r + s) % 9", d2: "11 - x", d3: "abs(q + r - p - s)", d4: "10 - (p + q + r + s) % 10" }, ["x <= 9"],
        T("Beş basamaklı {p}{q}a{r}{s} sayısı 11 ile tam bölünebildiğine göre a rakamı kaçtır?",
          "The five-digit number {p}{q}a{r}{s} is divisible by 11. What is the digit a?",
          "Die fünfstellige Zahl {p}{q}a{r}{s} ist durch 11 teilbar. Wie lautet die Ziffer a?"),
        S(["11 kuralı: basamaklar sağdan sırayla +, −, +, −, + alınır.", "({s} + a + {p}) − ({r} + {q}) = a + {=s+p-r-q} sayısı 11'in katı olmalıdır.", "Buradan a = {x}."],
          ["Rule for 11: take the digits from the right with signs +, −, +, −, +.", "({s} + a + {p}) − ({r} + {q}) = a + {=s+p-r-q} must be a multiple of 11.", "So a = {x}."],
          ["11er-Regel: die Ziffern von rechts abwechselnd mit +, −, +, −, + nehmen.", "({s} + a + {p}) − ({r} + {q}) = a + {=s+p-r-q} muss ein Vielfaches von 11 sein.", "Also a = {x}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, o: "q % 2", c0: "if(o == 0, ((0 - p - q - 0) % 9 + 9) % 9, ((0 - p - q - 2) % 9 + 9) % 9)", c1: "if(o == 0, ((0 - p - q - 4) % 9 + 9) % 9, ((0 - p - q - 6) % 9 + 9) % 9)", c2: "if(o == 0, ((0 - p - q - 8) % 9 + 9) % 9, -1)", e0: "if(c0 == 0, 9, c0)", e1: "if(c1 == 0, 9, c1)", e2: "if(c2 < 0, 0, if(c2 == 0, 9, c2))", x: "e0 + e1 + e2", d1: "if(o == 0, 12, 8)", d2: "max(max(e0, e1), e2)", d3: "e0", d4: "if(o == 0, 3, 2)" }, [],
        T("Bir kasanın şifresi 36 ile tam bölünen {p}a{q}b biçiminde dört basamaklı bir sayıdır. a rakamının alabileceği farklı değerlerin toplamı kaçtır?",
          "A safe code is a four-digit number of the form {p}a{q}b that is divisible by 36. What is the sum of the different possible values of a?",
          "Der Code eines Tresors ist eine durch 36 teilbare vierstellige Zahl der Form {p}a{q}b. Wie groß ist die Summe der verschiedenen möglichen Werte von a?"),
        S(["4 kuralı: {q}b sayısı 4 ile bölünmeli, b = {if:o == 0|0, 4 ya da 8|2 ya da 6}.", "9 kuralı: her b için {p} + a + {q} + b sayısı 9'un katı olacak biçimde a bulunur (kalan 0 ise a = 0 ve 9).", "Bulunan a değerlerinin toplamı {x}."],
          ["Rule for 4: {q}b must be divisible by 4, so b = {if:o == 0|0, 4 or 8|2 or 6}.", "Rule for 9: for each b choose a with {p} + a + {q} + b a multiple of 9 (both 0 and 9 when the rest is 0).", "The sum of the values of a is {x}."],
          ["4er-Regel: {q}b muss durch 4 teilbar sein, also b = {if:o == 0|0, 4 oder 8|2 oder 6}.", "9er-Regel: Für jedes b ein a wählen, sodass {p} + a + {q} + b ein Vielfaches von 9 ist (bei Rest 0 gelten 0 und 9).", "Die Summe der Werte von a ist {x}."])),
      K({ i: { min: 1, max: 30 }, c1: "pick(i, 2, 9, 9, 6, 8, 6, 7, 4, 2, 9, 4, 3, 3, 9, 8, 3, 9, 1, 7, 9, 5, 6, 2, 1, 4, 1, 4, 1, 3, 5)", c2: "pick(i, 7, 2, 1, 9, 7, 3, 9, 8, 7, 3, 5, 8, 8, 8, 4, 2, 5, 7, 2, 1, 2, 1, 9, 7, 3, 2, 2, 8, 8, 4)", c3: "pick(i, 3, 3, 4, 8, 5, 9, 1, 1, 6, 4, 6, 5, 4, 5, 2, 8, 8, 3, 4, 6, 9, 2, 6, 8, 2, 3, 1, 6, 5, 6)", c4: "pick(i, 5, 7, 7, 1, 3, 5, 6, 3, 9, 8, 8, 7, 5, 1, 9, 7, 4, 2, 3, 2, 6, 3, 5, 4, 6, 7, 6, 5, 1, 8)", c5: "pick(i, 8, 1, 2, 4, 1, 4, 5, 7, 3, 6, 2, 2, 1, 4, 5, 5, 3, 4, 5, 5, 7, 7, 1, 3, 1, 9, 7, 3, 9, 9)", x: "pick(i, 873, 972, 972, 984, 873, 963, 975, 873, 972, 984, 864, 873, 843, 984, 984, 873, 984, 741, 753, 951, 975, 762, 951, 873, 642, 972, 762, 861, 981, 984)", d1: "pick(i, 875, 973, 974, 986, 875, 965, 976, 874, 976, 986, 865, 875, 854, 985, 985, 875, 985, 743, 754, 965, 976, 763, 965, 874, 643, 973, 764, 865, 985, 986)", d2: "pick(i, 852, 927, 942, 981, 837, 954, 957, 843, 963, 963, 852, 852, 834, 981, 954, 852, 954, 732, 735, 921, 972, 732, 921, 843, 624, 927, 741, 831, 951, 954)", d3: "pick(i, 237, 123, 129, 168, 135, 345, 156, 138, 237, 348, 246, 237, 135, 159, 249, 237, 345, 123, 234, 126, 267, 123, 126, 138, 123, 123, 126, 135, 135, 456)", d4: "pick(i, 378, 279, 279, 489, 378, 369, 579, 378, 279, 489, 468, 378, 348, 489, 489, 378, 489, 147, 357, 159, 579, 267, 159, 378, 246, 279, 267, 168, 189, 489)" }, [],
        T("Üzerinde {c1}, {c2}, {c3}, {c4} ve {c5} yazan beş karttan üçü seçilip yan yana dizilerek 3 ile tam bölünen üç basamaklı bir sayı yazılacaktır. Yazılabilecek en büyük sayı kaçtır?",
          "Three of the five cards showing {c1}, {c2}, {c3}, {c4} and {c5} are placed side by side to form a three-digit number divisible by 3. What is the largest such number?",
          "Aus den fünf Karten mit {c1}, {c2}, {c3}, {c4} und {c5} werden drei nebeneinandergelegt, sodass eine durch 3 teilbare dreistellige Zahl entsteht. Welche ist die größte?"),
        S(["3 ile bölünme: seçilen rakamların toplamı 3'ün katı olmalıdır.", "Büyük rakamlardan başlanarak toplamı 3'ün katı olan üçlü aranır; büyükten küçüğe dizilir.", "En büyük sayı {x}."],
          ["Divisibility by 3: the chosen digits must add to a multiple of 3.", "Try the largest digits first until the sum is a multiple of 3, then write them in descending order.", "The largest number is {x}."],
          ["Teilbarkeit durch 3: die Summe der gewählten Ziffern muss ein Vielfaches von 3 sein.", "Mit den größten Ziffern beginnen, bis die Summe passt, dann absteigend schreiben.", "Die größte Zahl ist {x}."])),
    ],
  });
})();
