// MATEMATİK · 9. ve 10. sınıf (Maarif MAT.9 Sayılar ve Problemler, MAT.10 Sayma): harcandıkça kalanın kesri;
// ardışık tam sayılar ve merdiven blokları; tekrarlı harf kartlarının dizilişleri (şekilli) (#284). Kalıplar TYT'de
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-kesir-ardisik-harf.js parayı ve sayfaları adım adım azaltarak, ardışık sayıları deneyerek,
// harf dizilişlerini tek tek üretip tekrarları ayıklayarak bağımsız olarak hesaplar.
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
  // şerit: parçalar [[oran, sınıf, yazı]]
  const serit = (f, par, o = {}) => {
    const s = f.svg(320, 120 + (o.alt ? 16 : 0)), x0 = 20, w = 280, y = 40;
    let x = x0;
    par.forEach(([r, cls, yazi]) => { const pw = r * w; s.add(f.rect(x, y, pw, 36, cls), f.rect(x, y, pw, 36, "ln")); if (yazi) s.add(f.text(x + pw / 2, y + 18, yazi, { size: 11, cls: "b", halo: true })); x += pw; });
    if (o.ust) s.add(f.text(160, 24, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 104, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // sayı kartları
  const kartlar = (f, et, o = {}) => {
    const n = et.length, w = Math.min(50, 280 / n), x0 = 160 - (n * w) / 2, s = f.svg(320, 120);
    et.forEach((t, i) => { const x = x0 + i * w + 3; s.add(f.rect(x, 36, w - 6, 44, o.cls || "liq3", 5), f.rect(x, 36, w - 6, 44, "ln", 5), f.text(x + (w - 6) / 2, 58, t, { size: 12, cls: "b" })); });
    if (o.alt) s.add(f.text(160, 104, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // merdiven blokları: 1, 2, ..., k sütun (en çok 8 göster)
  const bloklar = (f, n, alt) => {
    const k = Math.min(n, 8), s = f.svg(320, 200), b = Math.min(28, 150 / k), x0 = 40, y0 = 170;
    for (let i = 0; i < k; i++) for (let j = 0; j <= i; j++) s.add(f.rect(x0 + i * b, y0 - (j + 1) * b, b, b, "liq"), f.rect(x0 + i * b, y0 - (j + 1) * b, b, b, "thin"));
    if (n > k) s.add(f.text(x0 + k * b + 12, y0 - b, "…", { size: 14, a: "start" }));
    s.add(f.text(300, 190, alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // harf karoları
  const karolar = (f, harf, o = {}) => {
    const n = harf.length, w = Math.min(44, 280 / n), x0 = 160 - (n * w) / 2, s = f.svg(320, 120);
    harf.forEach((h, i) => { const x = x0 + i * w + 3, vr = o.vurgu && o.vurgu.includes(h); s.add(f.rect(x, 34, w - 6, w - 6, vr ? "liq2" : "liq3", 5), f.rect(x, 34, w - 6, w - 6, "ln", 5), f.text(x + (w - 6) / 2, 34 + (w - 6) / 2, h, { size: 14, cls: "b" })); });
    if (o.alt) s.add(f.text(160, 104, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  const harfler = (n, tek) => { const h = [...tek]; const ek = "BCDEFGH".split("").filter((c) => !tek.includes(c)); while (h.length < n) h.push(ek.shift()); return h; };

  const SEKIL = {
    "mat-9-kesir-kalan": [
      (v, f) => serit(f, [[1 / v.a, "liq2", "1/" + v.a], [(1 - 1 / v.a) / v.b, "liq3", "1/" + v.b], [(1 - 1 / v.a) * (1 - 1 / v.b), "liq", "?"]], { ust: v.M + " TL" }),
      (v, f) => serit(f, [[1 / v.a, "liq2", "1/" + v.a], [(1 - 1 / v.a) / v.b, "liq3", "1/" + v.b], [(1 - 1 / v.a) * (1 - 1 / v.b), "liq", v.R + " TL"]], { ust: "? TL" }),
      (v, f) => serit(f, [[1 / v.a, "liq", "1/" + v.a], [1 / v.b - 1 / v.a, "liq2", "+" + v.Lt + " L"], [1 - 1 / v.b, "ghost", ""]], { ust: L(f, "depo: ? L", "tank: ? L", "Tank: ? L"), alt: "1/" + v.a + " → 1/" + v.b }),
      (v, f) => serit(f, [[(v.p1 / v.q1) * (v.p2 / v.q2), "liq2", "?"], [(v.p1 / v.q1) * (1 - v.p2 / v.q2), "liq", ""], [1 - v.p1 / v.q1, "liq3", ""]], { ust: v.n + L(f, " öğrenci", " students", " Schüler") }),
      (v, f) => serit(f, [[1 / v.a, "liq", "1/" + v.a], [1 / v.b, "liq2", "1/" + v.b], [1 / v.c, "liq3", "1/" + v.c], [1 - 1 / v.a - 1 / v.b - 1 / v.c, "ghost", "?"]], { ust: L(f, "pizza", "pizza", "Pizza") }),
    ],
    "mat-9-ardisik-sayi": [
      (v, f) => kartlar(f, ["n", "n + 1", "n + 2"], { alt: L(f, "toplam " + v.S, "sum " + v.S, "Summe " + v.S) }),
      (v, f) => kartlar(f, ["a", "a + 2", "a + 4", "a + 6"], { cls: "liq", alt: L(f, "ardışık çift; toplam " + v.S, "consecutive even; sum " + v.S, "aufeinanderfolgend gerade; Summe " + v.S) }),
      (v, f) => kartlar(f, ["?", "?"], { cls: "liq2", alt: L(f, "karşılıklı sayfalar; çarpım " + v.P, "facing pages; product " + v.P, "gegenüberliegende Seiten; Produkt " + v.P) }),
      (v, f) => kartlar(f, ["m − 4", "m − 2", "m", "m + 2", "m + 4"], { alt: L(f, "ardışık tek; toplam " + v.S, "consecutive odd; sum " + v.S, "aufeinanderfolgend ungerade; Summe " + v.S) }),
      (v, f) => bloklar(f, v.n, v.n + L(f, " basamak", " steps", " Stufen")),
    ],
    "mat-10-harf-dizilis": [
      (v, f) => karolar(f, harfler(v.n, ["A", "A"]), { vurgu: ["A"] }),
      (v, f) => karolar(f, harfler(v.n, ["A", "A", "B", "B"]), { vurgu: ["A", "B"] }),
      (v, f) => karolar(f, harfler(v.n, ["A", "A", "B"]), { vurgu: ["B"], alt: L(f, "B ile başlayan", "starting with B", "mit B beginnend") }),
      (v, f) => karolar(f, harfler(v.n, ["A", "A"]), { vurgu: ["A"], alt: L(f, "iki A yan yana", "the two A's together", "beide A nebeneinander") }),
      (v, f) => karolar(f, harfler(v.n, ["A", "A", "A"]), { vurgu: ["A"] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Kalanın kesri ----------
  const KK = { a: { min: 2, max: 5 }, b: { min: 2, max: 5 }, u: { min: 2, max: 12 }, M: "u * a * b * 10" };
  add({
    id: "mat-9-kesir-kalan", topic: "mat-problemler", level: 2,
    ...K({ ...KK, x: "M * (a - 1) * (b - 1) / (a * b)", d1: "M - M / a - M / b", d2: "M / (a * b)", d3: "M * (a - 1) / a", d4: "M * (b - 1) / b" }, ["a != b"],
      T("Bir öğrenci {M} TL harçlığının önce 1/{a} kadarını, sonra kalan paranın 1/{b} kadarını harcıyor (şekil). Geriye kaç TL kalır?",
        "A student spends first 1/{a} of {M} TL pocket money, then 1/{b} of what is left (figure). How much money remains, in TL?",
        "Eine Schülerin gibt von {M} TL Taschengeld zuerst 1/{a} aus, dann 1/{b} des Rests (Abbildung). Wie viel TL bleiben übrig?"),
      S(["İlk harcamadan sonra: {M} · {=a-1}/{a} = {=M*(a-1)/a} TL.", "Kalanın 1/{b} kadarı harcanınca {=b-1}/{b} kadarı kalır.", "{=M*(a-1)/a} · {=b-1}/{b} = {x} TL."],
        ["After the first spending: {M} · {=a-1}/{a} = {=M*(a-1)/a} TL.", "Spending 1/{b} of the rest leaves {=b-1}/{b} of it.", "{=M*(a-1)/a} · {=b-1}/{b} = {x} TL."],
        ["Nach der ersten Ausgabe: {M} · {=a-1}/{a} = {=M*(a-1)/a} TL.", "Werden 1/{b} des Rests ausgegeben, bleiben {=b-1}/{b} davon.", "{=M*(a-1)/a} · {=b-1}/{b} = {x} TL."]), { unit: "TL" }),
    // Kurgular: kalan para, başlangıç parası, deponun hacmi, kesrin kesri, pizzadan kalan kesir
    scenarios: [
      {},
      K({ ...KK, R: "M * (a - 1) * (b - 1) / (a * b)", x: "M", d1: "R * a * b", d2: "R * a", d3: "R * b", d4: "M + R" }, ["a != b"],
        T("Bir öğrenci parasının önce 1/{a} kadarını, sonra kalanın 1/{b} kadarını harcadığında elinde {R} TL kalıyor (şekil). Öğrencinin başlangıçta kaç TL'si vardı?",
          "A student spends first 1/{a} of the money, then 1/{b} of the rest, and has {R} TL left (figure). How much money was there at the start, in TL?",
          "Eine Schülerin gibt zuerst 1/{a} ihres Geldes aus, dann 1/{b} des Rests, und hat noch {R} TL (Abbildung). Wie viel TL hatte sie anfangs?"),
        S(["Kalan, paranın {=a-1}/{a} · {=b-1}/{b} = {=(a-1)*(b-1)}/{=a*b} kadarıdır.", "Para · {=(a-1)*(b-1)}/{=a*b} = {R}.", "Para = {R} · {=a*b} / {=(a-1)*(b-1)} = {x} TL."],
          ["What is left is {=a-1}/{a} · {=b-1}/{b} = {=(a-1)*(b-1)}/{=a*b} of the money.", "Money · {=(a-1)*(b-1)}/{=a*b} = {R}.", "Money = {R} · {=a*b} / {=(a-1)*(b-1)} = {x} TL."],
          ["Übrig sind {=a-1}/{a} · {=b-1}/{b} = {=(a-1)*(b-1)}/{=a*b} des Geldes.", "Geld · {=(a-1)*(b-1)}/{=a*b} = {R}.", "Geld = {R} · {=a*b} / {=(a-1)*(b-1)} = {x} TL."]), { unit: "TL" }),
      K({ i: { min: 1, max: 5 }, a: "pick(i, 4, 6, 5, 6, 8)", b: "pick(i, 2, 3, 2, 2, 4)", u: { min: 1, max: 8 }, C: "u * a * b * 5", Lt: "C / b - C / a", x: "C", d1: "Lt", d2: "Lt * a", d3: "Lt * b", d4: "C / 2" }, [],
        T("Şekildeki su deposunun 1/{a} kadarı doludur. Depoya {Lt} L su eklenince deponun 1/{b} kadarı doluyor. Deponun tamamı kaç litre su alır?",
          "The water tank is 1/{a} full. After {Lt} L are added, it is 1/{b} full. How many litres does the whole tank hold?",
          "Der Wassertank ist zu 1/{a} gefüllt. Nach Zugabe von {Lt} L ist er zu 1/{b} gefüllt. Wie viele Liter fasst der ganze Tank?"),
        S(["Eklenen su, deponun 1/{b} − 1/{a} = {=(a-b)/(a*b):k} kadarıdır.", "Depo · {=(a-b)/(a*b):k} = {Lt}.", "Depo = {x} L."],
          ["The added water is 1/{b} − 1/{a} = {=(a-b)/(a*b):k} of the tank.", "Tank · {=(a-b)/(a*b):k} = {Lt}.", "Tank = {x} L."],
          ["Das zugegebene Wasser ist 1/{b} − 1/{a} = {=(a-b)/(a*b):k} des Tanks.", "Tank · {=(a-b)/(a*b):k} = {Lt}.", "Tank = {x} L."]), { unit: "L" }),
      K({ i: { min: 1, max: 5 }, p1: "pick(i, 2, 3, 3, 2, 4)", q1: "pick(i, 3, 4, 5, 5, 5)", p2: "pick(i, 3, 2, 1, 3, 3)", q2: "pick(i, 4, 3, 3, 4, 4)", u: { min: 1, max: 4 }, n: "u * q1 * q2", x: "n * p1 * p2 / (q1 * q2)", d1: "n * p1 / q1", d2: "n * p2 / q2", d3: "n - n * p1 * p2 / (q1 * q2)", d4: "n * p1 * p2 / (q1 * q2) + p2" }, ["n <= 80"],
        T("{n} kişilik bir okul kulübünün {p1}/{q1} kadarı kızdır. Kızların da {p2}/{q2} kadarı gözlük takıyor (şekil). Kulüpte gözlük takan kaç kız vardır?",
          "{p1}/{q1} of the {n} members of a school club are girls, and {p2}/{q2} of the girls wear glasses (figure). How many girls in the club wear glasses?",
          "{p1}/{q1} der {n} Mitglieder eines Schulclubs sind Mädchen, und {p2}/{q2} der Mädchen tragen eine Brille (Abbildung). Wie viele Mädchen im Club tragen eine Brille?"),
        S(["Kızlar: {n} · {p1}/{q1} = {=n*p1/q1}.", "Gözlüklü kızlar, kızların {p2}/{q2} kadarıdır.", "{=n*p1/q1} · {p2}/{q2} = {x}."],
          ["Girls: {n} · {p1}/{q1} = {=n*p1/q1}.", "Girls with glasses are {p2}/{q2} of the girls.", "{=n*p1/q1} · {p2}/{q2} = {x}."],
          ["Mädchen: {n} · {p1}/{q1} = {=n*p1/q1}.", "Mädchen mit Brille sind {p2}/{q2} der Mädchen.", "{=n*p1/q1} · {p2}/{q2} = {x}."]), { level: 1 }),
      K({ i: { min: 1, max: 6 }, a: "pick(i, 3, 3, 4, 3, 4, 5)", b: "pick(i, 4, 5, 5, 6, 6, 6)", c: "pick(i, 6, 8, 6, 8, 8, 8)", x: "1 - 1 / a - 1 / b - 1 / c", d1: "1 / (a + b + c)", d2: "3 / (a + b + c)", d3: "1 / a + 1 / b + 1 / c", d4: "1 / c" }, [],
        T("Üç arkadaş bir pizzanın sırasıyla 1/{a}, 1/{b} ve 1/{c} kadarını yiyor (şekil). Pizzanın kaçta kaçı kalır?",
          "Three friends eat 1/{a}, 1/{b} and 1/{c} of a pizza (figure). What fraction of the pizza is left?",
          "Drei Freunde essen 1/{a}, 1/{b} und 1/{c} einer Pizza (Abbildung). Welcher Bruchteil der Pizza bleibt?"),
        S(["Yenen: 1/{a} + 1/{b} + 1/{c} = {=1/a+1/b+1/c:k}.", "Kalan = 1 − yenen.", "Kalan = {=x:k}."],
          ["Eaten: 1/{a} + 1/{b} + 1/{c} = {=1/a+1/b+1/c:k}.", "Left = 1 − eaten.", "Left = {=x:k}."],
          ["Gegessen: 1/{a} + 1/{b} + 1/{c} = {=1/a+1/b+1/c:k}.", "Rest = 1 − gegessen.", "Rest = {=x:k}."]), { kesir: true, level: 1 }),
    ],
  });

  // ---------- 2) Ardışık sayılar ----------
  add({
    id: "mat-9-ardisik-sayi", topic: "mat-sayilar", level: 1,
    ...K({ m: { min: 5, max: 60 }, S: "3 * m", x: "m + 1", d1: "m", d2: "m - 1", d3: "m + 2", d4: "S / 2" }, [],
      T("Ardışık üç tam sayının toplamı {S} olarak veriliyor (şekil). Bu sayılardan en büyüğü kaçtır?",
        "The sum of three consecutive integers is {S} (figure). What is the largest of them?",
        "Die Summe dreier aufeinanderfolgender ganzer Zahlen ist {S} (Abbildung). Wie heißt die größte?"),
      S(["Sayılar n, n + 1, n + 2: toplam 3n + 3.", "3n + 3 = {S} ⇒ n = {=m-1}.", "En büyük = n + 2 = {x}."],
        ["The numbers are n, n + 1, n + 2: the sum is 3n + 3.", "3n + 3 = {S} ⇒ n = {=m-1}.", "Largest = n + 2 = {x}."],
        ["Die Zahlen sind n, n + 1, n + 2: Summe 3n + 3.", "3n + 3 = {S} ⇒ n = {=m-1}.", "Größte = n + 2 = {x}."])),
    // Kurgular: ardışık üç sayı, ardışık dört çift sayı, karşılıklı sayfa numaraları, ardışık beş tek sayı, merdiven blokları
    scenarios: [
      {},
      K({ j: { min: 2, max: 40 }, a: "2 * j", S: "4 * a + 12", x: "a", d1: "a + 6", d2: "a + 2", d3: "S / 4", d4: "a - 2" }, [],
        T("Ardışık dört çift sayının toplamı {S} olarak veriliyor (şekil). Bu sayıların en küçüğü kaçtır?",
          "Four consecutive even numbers add up to {S} (figure). What is the smallest of them?",
          "Vier aufeinanderfolgende gerade Zahlen haben die Summe {S} (Abbildung). Wie heißt die kleinste?"),
        S(["Sayılar a, a + 2, a + 4, a + 6: toplam 4a + 12.", "4a + 12 = {S} ⇒ 4a = {=S-12}.", "a = {x}."],
          ["The numbers are a, a + 2, a + 4, a + 6: the sum is 4a + 12.", "4a + 12 = {S} ⇒ 4a = {=S-12}.", "a = {x}."],
          ["Die Zahlen sind a, a + 2, a + 4, a + 6: Summe 4a + 12.", "4a + 12 = {S} ⇒ 4a = {=S-12}.", "a = {x}."])),
      K({ n: { min: 8, max: 150 }, P: "n * (n + 1)", x: "2 * n + 1", d1: "n", d2: "n + 1", d3: "2 * n", d4: "2 * n + 3" }, [],
        T("Açık duran bir kitabın karşılıklı iki sayfasının numaraları ardışık sayılardır ve bu numaraların çarpımı {P} olarak veriliyor (şekil). Bu iki sayfa numarasının toplamı kaçtır?",
          "The numbers of two facing pages of an open book are consecutive, and their product is {P} (figure). What is the sum of the two page numbers?",
          "Die Nummern zweier gegenüberliegender Seiten eines aufgeschlagenen Buches sind aufeinanderfolgend, ihr Produkt ist {P} (Abbildung). Wie groß ist ihre Summe?"),
        S(["Sayfalar n ve n + 1: n(n + 1) = {P}.", "Karekökü {P} sayısına yakın olan sayıları deneyelim: {n} · {=n+1} = {P}.", "Toplam = {n} + {=n+1} = {x}."],
          ["The pages are n and n + 1: n(n + 1) = {P}.", "Try numbers near the square root of {P}: {n} · {=n+1} = {P}.", "Sum = {n} + {=n+1} = {x}."],
          ["Die Seiten sind n und n + 1: n(n + 1) = {P}.", "Probiere Zahlen nahe der Wurzel aus {P}: {n} · {=n+1} = {P}.", "Summe = {n} + {=n+1} = {x}."]), { level: 2 }),
      K({ j: { min: 4, max: 40 }, m: "2 * j + 1", S: "5 * m", x: "m + 4", d1: "m", d2: "m - 4", d3: "m + 2", d4: "m + 6" }, [],
        T("Ardışık beş tek sayı toplandığında {S} elde ediliyor (şekil). Bu sayıların en büyüğü kaçtır?",
          "Five consecutive odd numbers add up to {S} (figure). What is the largest?",
          "Fünf aufeinanderfolgende ungerade Zahlen haben die Summe {S} (Abbildung). Wie heißt die größte?"),
        S(["Ortadaki sayı m olsun: m − 4, m − 2, m, m + 2, m + 4.", "Toplam 5m = {S} ⇒ m = {m}.", "En büyük = {m} + 4 = {x}."],
          ["Let the middle number be m: m − 4, m − 2, m, m + 2, m + 4.", "The sum is 5m = {S} ⇒ m = {m}.", "Largest = {m} + 4 = {x}."],
          ["Die mittlere Zahl sei m: m − 4, m − 2, m, m + 2, m + 4.", "Summe 5m = {S} ⇒ m = {m}.", "Größte = {m} + 4 = {x}."])),
      K({ n: { min: 6, max: 30 }, x: "n * (n + 1) / 2", d1: "n * n", d2: "n * (n - 1) / 2", d3: "n * (n + 1)", d4: "n * (n + 1) / 2 + n" }, [],
        T("Şekildeki merdiven, 1. sütunda 1, 2. sütunda 2, 3. sütunda 3 blok olacak biçimde dizilmiştir. Merdiven {n} sütunlu olursa toplam kaç blok kullanılır?",
          "The staircase shown has 1 block in column 1, 2 in column 2, 3 in column 3, and so on. If it has {n} columns, how many blocks are used in all?",
          "Die abgebildete Treppe hat 1 Block in Spalte 1, 2 in Spalte 2, 3 in Spalte 3 und so weiter. Wie viele Blöcke braucht man bei {n} Spalten insgesamt?"),
        S(["Blok sayısı 1 + 2 + … + {n}.", "Ardışık sayıların toplamı: n(n + 1) / 2.", "{n} · {=n+1} / 2 = {x}."],
          ["Blocks: 1 + 2 + … + {n}.", "Sum of consecutive numbers: n(n + 1) / 2.", "{n} · {=n+1} / 2 = {x}."],
          ["Blöcke: 1 + 2 + … + {n}.", "Summe aufeinanderfolgender Zahlen: n(n + 1) / 2.", "{n} · {=n+1} / 2 = {x}."])),
    ],
  });

  // ---------- 3) Harf dizilişi ----------
  add({
    id: "mat-10-harf-dizilis", topic: "mat-olasilik", grade: 10, level: 2,
    ...K({ n: { min: 4, max: 7 }, x: "fact(n) / 2", d1: "fact(n)", d2: "fact(n - 1)", d3: "fact(n) / 4", d4: "fact(n - 2)" }, [],
      T("Şekildeki {n} harf kartının ikisinde A yazmaktadır, diğer harfler birbirinden farklıdır. Kartların hepsi yan yana dizilerek anlamlı ya da anlamsız kaç farklı diziliş elde edilir?",
        "Two of the {n} letter cards shown carry an A; the other letters are all different. Placing all cards in a row, how many different arrangements are there?",
        "Zwei der {n} abgebildeten Buchstabenkarten zeigen ein A, die übrigen Buchstaben sind verschieden. Wie viele verschiedene Anordnungen ergeben sich, wenn alle Karten in eine Reihe gelegt werden?"),
      S(["Kartlar farklı olsaydı {n}! diziliş olurdu.", "İki A'nın yer değiştirmesi yeni bir diziliş vermez: 2!'ye bölünür.", "{n}! / 2! = {x}."],
        ["If all cards were different there would be {n}! arrangements.", "Swapping the two A's gives nothing new: divide by 2!.", "{n}! / 2! = {x}."],
        ["Wären alle Karten verschieden, gäbe es {n}! Anordnungen.", "Das Vertauschen der beiden A ändert nichts: durch 2! teilen.", "{n}! / 2! = {x}."])),
    // Kurgular: bir harf iki kez, iki harf ikişer kez, B ile başlayan, iki A yan yana, bir harf üç kez
    scenarios: [
      {},
      K({ n: { min: 4, max: 7 }, x: "fact(n) / 4", d1: "fact(n) / 2", d2: "fact(n)", d3: "fact(n - 2)", d4: "fact(n) / 8" }, [],
        T("Şekildeki {n} kartın ikisinde A, ikisinde B yazmaktadır; varsa diğer harfler farklıdır. Bu kartlarla yan yana kaç farklı diziliş yapılabilir?",
          "Of the {n} cards shown, two carry A and two carry B; any others are all different. How many different rows can be made with these cards?",
          "Von den {n} abgebildeten Karten zeigen zwei ein A und zwei ein B; weitere sind verschieden. Wie viele verschiedene Reihen lassen sich legen?"),
        S(["Tüm kartlar farklı olsaydı {n}! diziliş olurdu.", "A'lar kendi arasında 2!, B'ler 2! kez aynı dizilişı verir.", "{n}! / (2! · 2!) = {x}."],
          ["If all cards were different there would be {n}! arrangements.", "The A's repeat each row 2! times and the B's 2! times.", "{n}! / (2! · 2!) = {x}."],
          ["Wären alle Karten verschieden, gäbe es {n}! Anordnungen.", "Die A wiederholen jede Reihe 2!-mal, die B ebenfalls 2!-mal.", "{n}! / (2! · 2!) = {x}."])),
      K({ n: { min: 4, max: 7 }, x: "fact(n - 1) / 2", d1: "fact(n - 1)", d2: "fact(n) / 2", d3: "fact(n - 2)", d4: "fact(n - 1) / 2 + 1" }, [],
        T("Şekildeki {n} kartın ikisinde A yazmaktadır ve kartlardan birinde B vardır; diğer harfler farklıdır. B ile başlayan kaç farklı diziliş vardır?",
          "Of the {n} cards shown, two carry A and one carries B; the other letters are different. How many arrangements start with B?",
          "Von den {n} abgebildeten Karten zeigen zwei ein A und eine ein B; die übrigen Buchstaben sind verschieden. Wie viele Anordnungen beginnen mit B?"),
        S(["B ilk yere konur; geriye {=n-1} kart kalır.", "Kalan kartlarda iki A vardır: ({=n-1})! / 2!.", "Dizilış sayısı = {x}."],
          ["B goes first; {=n-1} cards remain.", "The remaining cards include two A's: ({=n-1})! / 2!.", "Number of arrangements = {x}."],
          ["B kommt an den Anfang; {=n-1} Karten bleiben.", "Darunter sind zwei A: ({=n-1})! / 2!.", "Anzahl der Anordnungen = {x}."])),
      K({ n: { min: 4, max: 7 }, x: "fact(n - 1)", d1: "fact(n) / 2", d2: "2 * fact(n - 1)", d3: "fact(n - 2)", d4: "fact(n) / 2 - fact(n - 1)" }, [],
        T("Şekildeki {n} kartın ikisinde A yazmaktadır; diğer harfler farklıdır. İki A kartının yan yana olduğu kaç farklı diziliş vardır?",
          "Two of the {n} cards shown carry A; the other letters are different. In how many arrangements are the two A cards next to each other?",
          "Zwei der {n} abgebildeten Karten zeigen ein A, die übrigen Buchstaben sind verschieden. In wie vielen Anordnungen liegen die beiden A nebeneinander?"),
        S(["İki A'yı tek bir blok (AA) gibi düşünelim.", "Blok ve diğer {=n-2} kart: {=n-1} farklı birim.", "({=n-1})! = {x}; AA bloğunun içi değişse de diziliş aynıdır."],
          ["Treat the two A's as one block (AA).", "The block and the other {=n-2} cards: {=n-1} different units.", "({=n-1})! = {x}; swapping inside the AA block changes nothing."],
          ["Die beiden A werden zu einem Block (AA).", "Block und die übrigen {=n-2} Karten: {=n-1} verschiedene Einheiten.", "({=n-1})! = {x}; Tauschen im Block AA ändert nichts."]), { level: 3 }),
      K({ n: { min: 5, max: 7 }, x: "fact(n) / 6", d1: "fact(n) / 3", d2: "fact(n) / 2", d3: "fact(n - 3)", d4: "fact(n) / 6 + n" }, [],
        T("Şekildeki {n} kartın üçünde A yazmaktadır; diğer harfler birbirinden farklıdır. Kartlar yan yana dizilerek kaç farklı diziliş elde edilir?",
          "Three of the {n} cards shown carry A; the other letters are all different. How many different rows can the cards form?",
          "Drei der {n} abgebildeten Karten zeigen ein A, die übrigen Buchstaben sind verschieden. Wie viele verschiedene Reihen lassen sich legen?"),
        S(["Hepsi farklı olsaydı {n}! diziliş olurdu.", "Üç A kendi aralarında 3! = 6 biçimde yer değiştirir ve aynı dizilişı verir.", "{n}! / 3! = {x}."],
          ["If all were different there would be {n}! arrangements.", "The three A's can swap in 3! = 6 ways and give the same row.", "{n}! / 3! = {x}."],
          ["Wären alle verschieden, gäbe es {n}! Anordnungen.", "Die drei A lassen sich auf 3! = 6 Arten tauschen und geben dieselbe Reihe.", "{n}! / 3! = {x}."])),
    ],
  });
})();
