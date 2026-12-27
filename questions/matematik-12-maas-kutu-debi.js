// MATEMATİK · 12. sınıf (Maarif MAT.12 Diziler, Türev, İntegral): yıllık maaş ve birikimde aritmetik ve geometrik
// diziler; köşelerinden kare kesilerek yapılan açık kutunun hacmini türevle en büyükleme; yağmur suyu deposuna akış
// hızı grafiğinin altındaki alanla (integral) toplam su (şekilli) (#282). Kalıplar AYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-12-maas-kutu-debi.js dizileri terim
// terim üreterek, kutu hacmini ince adımlarla tarayarak, akışı küçük zaman dilimleriyle toplayarak bağımsız olarak hesaplar.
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
  // yıllık sütunlar: ilk birkaç terim, son sütun "?"
  const dizi = (f, terim, son, o = {}) => {
    const s = f.svg(320, 214), n = terim.length, m = Math.max(...terim), gw = 250 / (n + 1), y0 = 180, sc = 120 / m;
    s.add(f.line(30, y0, 306, y0, "ln"));
    terim.forEach((d, i) => {
      const x = 40 + i * gw, h = d * sc;
      s.add(f.rect(x, y0 - h, gw - 12, h, o.cls || "liq"), f.rect(x, y0 - h, gw - 12, h, "ln"), f.text(x + (gw - 12) / 2, y0 - h - 8, String(d), { size: 10, cls: "b" }), f.text(x + (gw - 12) / 2, y0 + 13, String(i + 1), { size: 10, cls: "mut" }));
    });
    const xq = 40 + n * gw;
    s.add(f.text(xq - 6, y0 - 20, "…", { size: 14 }), f.text(xq + (gw - 12) / 2, y0 + 13, son, { size: 10, cls: "b" }), f.text(306, y0 + 28, L(f, "yıl", "year", "Jahr"), { size: 10, cls: "mut", a: "end" }));
    if (o.alt) s.add(f.text(306, 18, o.alt, { size: 11, cls: "b", a: "end" }));
    return s;
  };
  // açık kutu: kare levha (a × b), köşe kesimi x
  const kutu = (f, a, b, x, o = {}) => {
    const s = f.svg(320, 214), sc = Math.min(200 / a, 150 / b), W = a * sc, H = b * sc, X0 = 160 - W / 2, Y0 = 100 - H / 2, c = x * sc;
    s.add(f.rect(X0, Y0, W, H, "liq3"), f.rect(X0, Y0, W, H, "ln"));
    [[X0, Y0], [X0 + W - c, Y0], [X0, Y0 + H - c], [X0 + W - c, Y0 + H - c]].forEach(([px, py]) => s.add(f.rect(px, py, c, c, "ghost"), f.rect(px, py, c, c, "dash")));
    s.add(f.rect(X0 + c, Y0 + c, W - 2 * c, H - 2 * c, "thin"));
    s.add(f.text(160, Y0 + H + 16, o.al || a + " cm", { size: 12, cls: "b" }), f.text(X0 - 8, Y0 + H / 2, o.bl || b + " cm", { size: 12, cls: "b", a: "end" }));
    s.add(f.text(X0 + c / 2, Y0 - 8, o.xl || "x", { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 208, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // akış hızı grafiği: noktalar [[t, r]] (parçalı doğrusal) ya da fn
  const debi = (f, pts, o = {}) => {
    const s = f.svg(320, 214), tm = pts[pts.length - 1][0], rm = Math.max(...pts.map((p) => p[1])), x0 = 46, y0 = 180, X = (t) => x0 + (t / tm) * 240, Y = (r) => y0 - (r / rm) * 140;
    s.add(f.poly([[X(0), y0], ...pts.map(([t, r]) => [X(t), Y(r)]), [X(tm), y0]], "liq"));
    s.add(f.arrow(x0, y0, 312, y0, "thin"), f.arrow(x0, y0, x0, 12, "thin"), f.text(312, y0 - 8, L(f, "dk", "min", "min"), { size: 10, a: "end", cls: "mut" }), f.text(x0 + 6, 16, L(f, "L/dk", "L/min", "L/min"), { size: 10, a: "start", cls: "mut" }));
    s.add(f.polyline(pts.map(([t, r]) => [X(t), Y(r)]), "plot"));
    const tk = new Set(), rk = new Set();
    pts.forEach(([t, r]) => { if (t > 0 && !tk.has(t)) { tk.add(t); s.add(f.text(X(t), y0 + 13, String(t), { size: 10 })); } if (r > 0 && !rk.has(r) && !o.etsiz) { rk.add(r); s.add(f.line(x0, Y(r), X(t), Y(r), "dash"), f.text(x0 - 6, Y(r), String(r), { size: 10, a: "end" })); } });
    if (o.ic) s.add(f.text(X(tm * 0.55), y0 - 30, o.ic, { size: 12, cls: "b", halo: true }));
    if (o.alt) s.add(f.text(306, 30, o.alt, { size: 11, cls: "b", a: "end" }));
    return s;
  };

  const SEKIL = {
    "mat-12-maas-dizi": [
      (v, f) => dizi(f, [0, 1, 2].map((i) => v.s + i * v.r), String(v.n)),
      (v, f) => dizi(f, [0, 1, 2].map((i) => v.s + i * v.r), String(v.n), { alt: L(f, "toplam = ?", "total = ?", "Summe = ?") }),
      (v, f) => dizi(f, [0, 1, 2].map((i) => v.a * Math.pow(v.q, i)), String(v.n), { cls: "liq2" }),
      (v, f) => dizi(f, [0, 1, 2].map((i) => v.a * Math.pow(v.q, i)), String(v.n), { cls: "liq2", alt: L(f, "toplam = ?", "total = ?", "Summe = ?") }),
      (v, f) => dizi(f, [v.s], v.n + " → " + v.an, { alt: L(f, "artış = ?", "raise = ?", "Erhöhung = ?") }),
    ],
    "mat-12-kutu-hacim-maks": [
      (v, f) => kutu(f, v.a, v.a, v.m, { alt: L(f, "hacim en büyük: x = ?", "max volume: x = ?", "max. Volumen: x = ?") }),
      (v, f) => kutu(f, v.a, v.a, v.m, { alt: L(f, "en büyük hacim = ?", "max volume = ?", "max. Volumen = ?") }),
      (v, f) => kutu(f, v.a, v.b, v.xx, { alt: L(f, "x = ?", "x = ?", "x = ?") }),
      (v, f) => kutu(f, v.a, v.a, v.x0, { xl: v.x0 + " cm", alt: L(f, "hacim = ?", "volume = ?", "Volumen = ?") }),
      (v, f) => kutu(f, v.a, v.a, v.x0, { xl: v.x0 + " cm", alt: "V'(" + v.x0 + ") = ?" }),
    ],
    "mat-12-yagmur-debi": [
      (v, f) => debi(f, [[0, v.r], [v.t1, v.r], [v.t1 + v.t2, 0]], { ic: "?" }),
      (v, f) => debi(f, [[0, 0], [v.t, v.r]], { ic: "?" }),
      (v, f) => debi(f, [[0, 0], [v.T, v.k * v.T]], { etsiz: true, alt: "r(t) = " + v.k + "t" }),
      (v, f) => debi(f, [[0, v.r1], [v.T, v.r2]], { ic: "?" }),
      (v, f) => debi(f, [[0, 0], [v.x + 2, v.k * (v.x + 2)]], { etsiz: true, alt: "r(t) = " + v.k + "t; " + v.V + " L → t = ?" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));
  const BTL = { tr: "bin TL", en: "thousand TL", de: "Tausend TL" };

  // ---------- 1) Maaş dizileri ----------
  const AR = { s: { min: 20, max: 40 }, r: { min: 1, max: 5 }, n: { min: 5, max: 12 } };
  add({
    id: "mat-12-maas-dizi", topic: "mat-diziler", level: 1,
    ...K({ ...AR, x: "s + (n - 1) * r", d1: "s + n * r", d2: "s + (n - 2) * r", d3: "n * s", d4: "s * r" }, [],
      T("Bir çalışanın aylık maaşı ilk yıl {s} bin TL'dir ve her yıl bir önceki yıla göre {r} bin TL artmaktadır (şekil). Çalışanın {n}. yıldaki aylık maaşı kaç bin TL'dir?",
        "An employee's monthly salary is {s} thousand TL in the first year and rises by {r} thousand TL every year (figure). What is the monthly salary in year {n}, in thousand TL?",
        "Das Monatsgehalt einer Angestellten beträgt im ersten Jahr {s} Tausend TL und steigt jedes Jahr um {r} Tausend TL (Abbildung). Wie hoch ist es im Jahr {n}, in Tausend TL?"),
      S(["Maaşlar ortak farkı {r} olan aritmetik dizi oluşturur: a₁ = {s}.", "aₙ = a₁ + (n − 1) · d = {s} + {=n-1} · {r}.", "a_{n} = {x} bin TL."],
        ["The salaries form an arithmetic sequence with common difference {r}: a₁ = {s}.", "aₙ = a₁ + (n − 1) · d = {s} + {=n-1} · {r}.", "a_{n} = {x} thousand TL."],
        ["Die Gehälter bilden eine arithmetische Folge mit Differenz {r}: a₁ = {s}.", "aₙ = a₁ + (n − 1) · d = {s} + {=n-1} · {r}.", "a_{n} = {x} Tausend TL."]), { unit: BTL }),
    // Kurgular: n. yıl maaşı, aritmetik toplam, geometrik terim, geometrik toplam, artış miktarı
    scenarios: [
      {},
      K({ ...AR, x: "n * (2 * s + (n - 1) * r) / 2", d1: "n * s", d2: "n * (s + (n - 1) * r)", d3: "s + (n - 1) * r", d4: "n * (2 * s + (n - 1) * r) / 2 + s" }, [],
        T("Bir burs ilk yıl {s} bin TL veriliyor ve her yıl {r} bin TL artırılıyor (şekil). İlk {n} yılda toplam kaç bin TL burs alınır?",
          "A scholarship pays {s} thousand TL in the first year and is raised by {r} thousand TL every year (figure). How much is received in total over the first {n} years, in thousand TL?",
          "Ein Stipendium zahlt im ersten Jahr {s} Tausend TL und wird jedes Jahr um {r} Tausend TL erhöht (Abbildung). Wie viel erhält man in den ersten {n} Jahren insgesamt, in Tausend TL?"),
        S(["Son yıl: a_{n} = {s} + {=n-1} · {r} = {=s+(n-1)*r}.", "Aritmetik dizide toplam: Sₙ = n · (a₁ + aₙ) / 2.", "S = {n} · ({s} + {=s+(n-1)*r}) / 2 = {x} bin TL."],
          ["Last year: a_{n} = {s} + {=n-1} · {r} = {=s+(n-1)*r}.", "Sum of an arithmetic sequence: Sₙ = n · (a₁ + aₙ) / 2.", "S = {n} · ({s} + {=s+(n-1)*r}) / 2 = {x} thousand TL."],
          ["Letztes Jahr: a_{n} = {s} + {=n-1} · {r} = {=s+(n-1)*r}.", "Summe einer arithmetischen Folge: Sₙ = n · (a₁ + aₙ) / 2.", "S = {n} · ({s} + {=s+(n-1)*r}) / 2 = {x} Tausend TL."]), { unit: BTL, level: 2 }),
      K({ a: { min: 1, max: 9 }, q: { min: 2, max: 3 }, n: { min: 4, max: 7 }, x: "a * pow(q, n - 1)", d1: "a * pow(q, n)", d2: "a * pow(q, n - 2)", d3: "a + (n - 1) * q", d4: "a * q * (n - 1)" }, ["a * pow(q, n - 1) <= 10000"],
        T("Bir girişimin yıllık kârı ilk yıl {a} bin TL'dir ve her yıl bir önceki yılın {q} katı oluyor (şekil). Girişimin {n}. yıldaki kârı kaç bin TL'dir?",
          "A start-up's profit is {a} thousand TL in the first year, and each year it is {q} times the year before (figure). What is the profit in year {n}, in thousand TL?",
          "Der Gewinn eines Start-ups beträgt im ersten Jahr {a} Tausend TL und jedes Jahr das {q}-Fache des Vorjahres (Abbildung). Wie hoch ist der Gewinn im Jahr {n}, in Tausend TL?"),
        S(["Kârlar ortak çarpanı {q} olan geometrik dizi oluşturur.", "aₙ = a₁ · r^(n − 1) = {a} · {q}^{=n-1}.", "a_{n} = {x} bin TL."],
          ["The profits form a geometric sequence with ratio {q}.", "aₙ = a₁ · r^(n − 1) = {a} · {q}^{=n-1}.", "a_{n} = {x} thousand TL."],
          ["Die Gewinne bilden eine geometrische Folge mit Quotient {q}.", "aₙ = a₁ · q^(n − 1) = {a} · {q}^{=n-1}.", "a_{n} = {x} Tausend TL."]), { unit: BTL }),
      K({ a: { min: 1, max: 9 }, q: { min: 2, max: 3 }, n: { min: 3, max: 6 }, x: "a * (pow(q, n) - 1) / (q - 1)", d1: "a * pow(q, n)", d2: "a * pow(q, n - 1)", d3: "n * a * q", d4: "a * (pow(q, n) - 1) / (q - 1) + a" }, [],
        T("Bir uygulamaya ilk ay {a} bin kişi üye oluyor ve her ay yeni üye sayısı bir önceki ayın {q} katı oluyor (şekil). İlk {n} ayda toplam kaç bin yeni üye gelir?",
          "{a} thousand people join an app in the first month, and each month the number of new members is {q} times that of the month before (figure). How many thousand new members join in total in the first {n} months?",
          "Im ersten Monat treten {a} Tausend Personen einer App bei, jeden Monat ist die Zahl neuer Mitglieder das {q}-Fache des Vormonats (Abbildung). Wie viele Tausend neue Mitglieder kommen in den ersten {n} Monaten insgesamt?"),
        S(["Yeni üyeler: {a}, {=a*q}, {=a*q*q}, … geometrik dizi.", "Sₙ = a₁ · (rⁿ − 1) / (r − 1) = {a} · ({q}^{n} − 1) / {=q-1}.", "S = {x} bin."],
          ["New members: {a}, {=a*q}, {=a*q*q}, … a geometric sequence.", "Sₙ = a₁ · (rⁿ − 1) / (r − 1) = {a} · ({q}^{n} − 1) / {=q-1}.", "S = {x} thousand."],
          ["Neue Mitglieder: {a}, {=a*q}, {=a*q*q}, … eine geometrische Folge.", "Sₙ = a₁ · (qⁿ − 1) / (q − 1) = {a} · ({q}^{n} − 1) / {=q-1}.", "S = {x} Tausend."]), { level: 2 }),
      K({ ...AR, an: "s + (n - 1) * r", x: "r", d1: "(an - s) / n", d2: "an - s", d3: "r + 1", d4: "an / n" }, [],
        T("Bir çalışanın aylık maaşı her yıl aynı miktarda artıyor. İlk yıl {s} bin TL olan maaş {n}. yılda {an} bin TL olmuştur (şekil). Maaş her yıl kaç bin TL artmıştır?",
          "An employee's monthly salary rises by the same amount every year. It was {s} thousand TL in the first year and {an} thousand TL in year {n} (figure). By how much did it rise each year, in thousand TL?",
          "Ein Monatsgehalt steigt jedes Jahr um denselben Betrag. Im ersten Jahr waren es {s} Tausend TL, im Jahr {n} {an} Tausend TL (Abbildung). Um wie viel stieg es jährlich, in Tausend TL?"),
        S(["aₙ = a₁ + (n − 1) · d.", "{an} = {s} + {=n-1} · d ⇒ {=n-1} · d = {=an-s}.", "d = {x} bin TL."],
          ["aₙ = a₁ + (n − 1) · d.", "{an} = {s} + {=n-1} · d ⇒ {=n-1} · d = {=an-s}.", "d = {x} thousand TL."],
          ["aₙ = a₁ + (n − 1) · d.", "{an} = {s} + {=n-1} · d ⇒ {=n-1} · d = {=an-s}.", "d = {x} Tausend TL."]), { unit: BTL }),
    ],
  });

  // ---------- 2) Kutu hacmi ----------
  add({
    id: "mat-12-kutu-hacim-maks", topic: "mat-analiz", level: 2,
    ...K({ m: { min: 1, max: 6 }, a: "6 * m", x: "m", d1: "2 * m", d2: "3 * m", d3: "m / 2", d4: "m + 1" }, [],
      T("Kenarı {a} cm olan kare biçimindeki bir kartonun dört köşesinden kenarı x cm olan eş kareler kesilip kenarlar katlanarak üstü açık bir kutu yapılıyor (şekil). Kutunun hacminin en büyük olması için x kaç olmalıdır?",
        "Equal squares of side x cm are cut from the four corners of a square card of side {a} cm, and the sides are folded up into an open box (figure). What should x be for the greatest volume?",
        "Aus den vier Ecken eines quadratischen Kartons mit Seite {a} cm werden gleiche Quadrate der Seite x cm geschnitten und die Ränder zu einer offenen Schachtel hochgeklappt (Abbildung). Wie groß muss x sein, damit das Volumen am größten ist?"),
      S(["V(x) = x · ({a} − 2x)².", "V'(x) = ({a} − 2x)² − 4x({a} − 2x) = ({a} − 2x)({a} − 6x).", "0 < x < {=a/2} aralığında V'(x) = 0 ⇒ x = {a}/6 = {x} cm."],
        ["V(x) = x · ({a} − 2x)².", "V'(x) = ({a} − 2x)² − 4x({a} − 2x) = ({a} − 2x)({a} − 6x).", "For 0 < x < {=a/2}, V'(x) = 0 ⇒ x = {a}/6 = {x} cm."],
        ["V(x) = x · ({a} − 2x)².", "V'(x) = ({a} − 2x)² − 4x({a} − 2x) = ({a} − 2x)({a} − 6x).", "Für 0 < x < {=a/2}: V'(x) = 0 ⇒ x = {a}/6 = {x} cm."]), { unit: "cm" }),
    // Kurgular: en iyi x, en büyük hacim, dikdörtgen levha, verilen x için hacim, türevin değeri
    scenarios: [
      {},
      K({ m: { min: 1, max: 5 }, a: "6 * m", x: "16 * m * m * m", d1: "8 * m * m * m", d2: "36 * m * m * m", d3: "32 * m * m * m", d4: "16 * m * m * m + m" }, [],
        T("Kenarı {a} cm olan kare kartonun köşelerinden eş kareler kesilerek üstü açık bir kutu yapılıyor (şekil). Bu kutunun hacmi en çok kaç cm³ olabilir?",
          "Equal squares are cut from the corners of a square card of side {a} cm to make an open box (figure). What is the greatest possible volume of the box, in cm³?",
          "Aus den Ecken eines quadratischen Kartons mit Seite {a} cm werden gleiche Quadrate geschnitten, um eine offene Schachtel zu bauen (Abbildung). Wie groß kann ihr Volumen höchstens sein, in cm³?"),
        S(["V(x) = x({a} − 2x)²; V'(x) = ({a} − 2x)({a} − 6x) = 0 ⇒ x = {m}.", "Taban kenarı {a} − 2 · {m} = {=4*m} cm.", "V = {m} · {=4*m}² = {x} cm³."],
          ["V(x) = x({a} − 2x)²; V'(x) = ({a} − 2x)({a} − 6x) = 0 ⇒ x = {m}.", "Base side {a} − 2 · {m} = {=4*m} cm.", "V = {m} · {=4*m}² = {x} cm³."],
          ["V(x) = x({a} − 2x)²; V'(x) = ({a} − 2x)({a} − 6x) = 0 ⇒ x = {m}.", "Grundseite {a} − 2 · {m} = {=4*m} cm.", "V = {m} · {=4*m}² = {x} cm³."]), { unit: "cm³" }),
      K({ j: { min: 1, max: 2 }, k: { min: 1, max: 3 }, a: "pick(j, 16, 24) * k", b: "pick(j, 10, 9) * k", xx: "2 * k", x: "2 * k", d1: "k", d2: "3 * k", d3: "4 * k", d4: "2 * k + 1" }, [],
        T("{a} cm × {b} cm boyutlarındaki dikdörtgen bir kartonun köşelerinden kenarı x cm olan eş kareler kesilip üstü açık bir kutu yapılıyor (şekil). Hacmin en büyük olması için x kaç olmalıdır?",
          "Equal squares of side x cm are cut from the corners of a {a} cm × {b} cm card to make an open box (figure). What should x be for the greatest volume?",
          "Aus den Ecken eines Kartons von {a} cm × {b} cm werden gleiche Quadrate der Seite x cm geschnitten, um eine offene Schachtel zu bauen (Abbildung). Wie groß muss x für das größte Volumen sein?"),
        S(["V(x) = x({a} − 2x)({b} − 2x), 0 < x < {=b/2}.", "V'(x) = 12x² − {=4*(a+b)}x + {=a*b} = 0.", "Aralıktaki kök x = {x} cm."],
          ["V(x) = x({a} − 2x)({b} − 2x), 0 < x < {=b/2}.", "V'(x) = 12x² − {=4*(a+b)}x + {=a*b} = 0.", "The root in the interval is x = {x} cm."],
          ["V(x) = x({a} − 2x)({b} − 2x), 0 < x < {=b/2}.", "V'(x) = 12x² − {=4*(a+b)}x + {=a*b} = 0.", "Die Lösung im Intervall ist x = {x} cm."]), { unit: "cm", level: 3 }),
      K({ a: { min: 12, max: 30 }, x0: { min: 1, max: 5 }, x: "x0 * (a - 2 * x0) * (a - 2 * x0)", d1: "x0 * (a - x0) * (a - x0)", d2: "(a - 2 * x0) * (a - 2 * x0)", d3: "x0 * (a - 2 * x0)", d4: "x0 * a * a" }, ["a - 2 * x0 >= 4"],
        T("Kenarı {a} cm olan kare kartonun dört köşesinden kenarı {x0} cm olan kareler kesilip kenarlar katlanıyor (şekil). Oluşan üstü açık kutunun hacmi kaç cm³'tür?",
          "Squares of side {x0} cm are cut from the four corners of a square card of side {a} cm and the sides are folded up (figure). What is the volume of the open box, in cm³?",
          "Aus den vier Ecken eines quadratischen Kartons mit Seite {a} cm werden Quadrate der Seite {x0} cm geschnitten und die Ränder hochgeklappt (Abbildung). Welches Volumen hat die offene Schachtel, in cm³?"),
        S(["Kutunun yüksekliği {x0} cm.", "Taban kenarı {a} − 2 · {x0} = {=a-2*x0} cm.", "V = {x0} · {=a-2*x0}² = {x} cm³."],
          ["The box is {x0} cm high.", "Base side {a} − 2 · {x0} = {=a-2*x0} cm.", "V = {x0} · {=a-2*x0}² = {x} cm³."],
          ["Die Schachtel ist {x0} cm hoch.", "Grundseite {a} − 2 · {x0} = {=a-2*x0} cm.", "V = {x0} · {=a-2*x0}² = {x} cm³."]), { unit: "cm³", level: 1 }),
      K({ m: { min: 2, max: 6 }, a: "6 * m", x0: { min: 1, max: 5 }, x: "(a - 2 * x0) * (a - 6 * x0)", d1: "(a - 2 * x0) * (a - 2 * x0)", d2: "x0 * (a - 2 * x0) * (a - 2 * x0)", d3: "(a - 6 * x0) * (a - 6 * x0)", d4: "(a - 2 * x0) * (a - 6 * x0) + a" }, ["x0 < m"],
        T("Kenarı {a} cm olan kare kartondan köşeleri x cm kesilerek yapılan kutunun hacmi V(x) = x({a} − 2x)² olarak veriliyor (şekil). V'({x0}) kaçtır?",
          "The volume of the box made by cutting x cm squares from a square card of side {a} cm is V(x) = x({a} − 2x)² (figure). What is V'({x0})?",
          "Das Volumen der Schachtel, die durch Ausschneiden von x-cm-Quadraten aus einem Karton der Seite {a} cm entsteht, ist V(x) = x({a} − 2x)² (Abbildung). Wie groß ist V'({x0})?"),
        S(["Çarpımın türevi: V'(x) = ({a} − 2x)² + x · 2({a} − 2x)(−2).", "V'(x) = ({a} − 2x)({a} − 6x).", "V'({x0}) = {=a-2*x0} · {=a-6*x0} = {x}."],
          ["Product rule: V'(x) = ({a} − 2x)² + x · 2({a} − 2x)(−2).", "V'(x) = ({a} − 2x)({a} − 6x).", "V'({x0}) = {=a-2*x0} · {=a-6*x0} = {x}."],
          ["Produktregel: V'(x) = ({a} − 2x)² + x · 2({a} − 2x)(−2).", "V'(x) = ({a} − 2x)({a} − 6x).", "V'({x0}) = {=a-2*x0} · {=a-6*x0} = {x}."]), { level: 2 }),
    ],
  });

  // ---------- 3) Yağmur debisi ve integral ----------
  const LT = { tr: "L", en: "L", de: "L" };
  add({
    id: "mat-12-yagmur-debi", topic: "mat-analiz", grade: 11, level: 2,
    ...K({ r: { min: 4, max: 20 }, t1: { min: 2, max: 10 }, j: { min: 1, max: 5 }, t2: "2 * j", x: "r * t1 + r * t2 / 2", d1: "r * (t1 + t2)", d2: "r * t1", d3: "r * t2 / 2", d4: "r * (t1 + t2) / 2" }, [],
      T("Bir yağmur deposuna giren suyun akış hızı (L/dk) şekildeki grafikte verilmiştir: {t1} dakika boyunca dakikada {r} L, sonra {t2} dakikada düzgün biçimde azalarak sıfır. Depoya toplam kaç litre su girmiştir?",
        "The graph shows the flow rate (L/min) into a rain tank: {r} L per minute for {t1} minutes, then falling steadily to zero over {t2} minutes. How many litres flowed in altogether?",
        "Der Graph zeigt die Zuflussrate (L/min) in einen Regentank: {t1} Minuten lang {r} L pro Minute, dann in {t2} Minuten gleichmäßig auf null. Wie viele Liter flossen insgesamt hinein?"),
      S(["Toplam su = hız grafiğinin altındaki alan (∫ r(t) dt).", "Dikdörtgen: {r} · {t1} = {=r*t1}; üçgen: {r} · {t2} / 2 = {=r*t2/2}.", "Toplam = {x} L."],
        ["Total water = area under the rate graph (∫ r(t) dt).", "Rectangle: {r} · {t1} = {=r*t1}; triangle: {r} · {t2} / 2 = {=r*t2/2}.", "Total = {x} L."],
        ["Gesamtwasser = Fläche unter dem Ratengraphen (∫ r(t) dt).", "Rechteck: {r} · {t1} = {=r*t1}; Dreieck: {r} · {t2} / 2 = {=r*t2/2}.", "Gesamt = {x} L."]), { unit: LT }),
    // Kurgular: dikdörtgen + üçgen, artan akış, r(t) = kt integrali, yamuk, istenen suya ulaşma süresi
    scenarios: [
      {},
      K({ r: { min: 4, max: 30 }, j: { min: 2, max: 10 }, t: "2 * j", x: "r * t / 2", d1: "r * t", d2: "r", d3: "r * t / 4", d4: "r + t" }, [],
        T("Bir musluk yavaş yavaş açılıyor ve akış hızı şekildeki gibi {t} dakikada 0'dan dakikada {r} L'ye düzgün biçimde çıkıyor. Bu sürede kaç litre su akar?",
          "A tap is opened gradually, and the flow rate rises steadily from 0 to {r} L per minute over {t} minutes, as shown. How many litres flow in that time?",
          "Ein Hahn wird langsam geöffnet; die Durchflussrate steigt wie abgebildet in {t} Minuten gleichmäßig von 0 auf {r} L pro Minute. Wie viele Liter fließen in dieser Zeit?"),
        S(["Akan su = grafiğin altındaki alan.", "Bu alan tabanı {t}, yüksekliği {r} olan üçgendir.", "Su = {t} · {r} / 2 = {x} L."],
          ["Water = area under the graph.", "That area is a triangle with base {t} and height {r}.", "Water = {t} · {r} / 2 = {x} L."],
          ["Wasser = Fläche unter dem Graphen.", "Diese Fläche ist ein Dreieck mit Grundseite {t} und Höhe {r}.", "Wasser = {t} · {r} / 2 = {x} L."]), { unit: LT, level: 1 }),
      K({ k: { min: 1, max: 6 }, T: { min: 2, max: 12 }, x: "k * T * T / 2", d1: "k * T * T", d2: "k * T", d3: "k * T * T / 4", d4: "2 * k * T" }, ["round(k * T * T / 2) == k * T * T / 2"],
        T("Bir depoya giren suyun akış hızı r(t) = {k}t (L/dk) ile veriliyor; t dakika cinsindendir (şekil). İlk {T} dakikada depoya kaç litre su girer?",
          "The flow rate into a tank is r(t) = {k}t (L/min), with t in minutes (figure). How many litres flow in during the first {T} minutes?",
          "Die Zuflussrate in einen Tank ist r(t) = {k}t (L/min), t in Minuten (Abbildung). Wie viele Liter fließen in den ersten {T} Minuten hinein?"),
        S(["Su = ∫₀^{T} {k}t dt.", "∫ {k}t dt = {k}t² / 2.", "{k} · {=T*T} / 2 = {x} L."],
          ["Water = ∫₀^{T} {k}t dt.", "∫ {k}t dt = {k}t² / 2.", "{k} · {=T*T} / 2 = {x} L."],
          ["Wasser = ∫₀^{T} {k}t dt.", "∫ {k}t dt = {k}t² / 2.", "{k} · {=T*T} / 2 = {x} L."]), { unit: LT }),
      K({ r1: { min: 2, max: 10 }, dr: { min: 2, max: 12 }, r2: "r1 + dr", j: { min: 1, max: 6 }, T: "2 * j", x: "(r1 + r2) * T / 2", d1: "r2 * T", d2: "r1 * T", d3: "dr * T / 2", d4: "(r1 + r2) * T" }, [],
        T("Bir pompanın akış hızı şekildeki gibi {T} dakikada dakikada {r1} L'den {r2} L'ye düzgün biçimde artıyor. Bu {T} dakikada pompa kaç litre su basar?",
          "A pump's flow rate rises steadily from {r1} L to {r2} L per minute over {T} minutes, as shown. How many litres does the pump deliver in these {T} minutes?",
          "Die Förderrate einer Pumpe steigt wie abgebildet in {T} Minuten gleichmäßig von {r1} L auf {r2} L pro Minute. Wie viele Liter fördert sie in diesen {T} Minuten?"),
        S(["Su = grafiğin altındaki alan; bu alan bir yamuktur.", "Paralel kenarlar {r1} ve {r2}, yükseklik {T}.", "Su = ({r1} + {r2}) · {T} / 2 = {x} L."],
          ["Water = area under the graph; this area is a trapezoid.", "Parallel sides {r1} and {r2}, height {T}.", "Water = ({r1} + {r2}) · {T} / 2 = {x} L."],
          ["Wasser = Fläche unter dem Graphen; sie ist ein Trapez.", "Parallele Seiten {r1} und {r2}, Höhe {T}.", "Wasser = ({r1} + {r2}) · {T} / 2 = {x} L."]), { unit: LT }),
      K({ k: { min: 1, max: 6 }, x: { min: 2, max: 10 }, V: "k * x * x / 2", d1: "2 * x", d2: "x / 2", d3: "V / k", d4: "x + 1" }, ["round(k * x * x / 2) == k * x * x / 2"],
        T("Bir depoya giren suyun akış hızı r(t) = {k}t (L/dk) olarak veriliyor (şekil). Depoya {V} L su girmesi kaç dakika sürer?",
          "The flow rate into a tank is r(t) = {k}t (L/min) (figure). How many minutes does it take for {V} L to flow in?",
          "Die Zuflussrate in einen Tank ist r(t) = {k}t (L/min) (Abbildung). Wie viele Minuten dauert es, bis {V} L hineingeflossen sind?"),
        S(["t dakikada giren su: ∫₀^t {k}s ds = {k}t² / 2.", "{k}t² / 2 = {V} ⇒ t² = {=2*V/k}.", "t = {x} dk."],
          ["Water after t minutes: ∫₀^t {k}s ds = {k}t² / 2.", "{k}t² / 2 = {V} ⇒ t² = {=2*V/k}.", "t = {x} min."],
          ["Wasser nach t Minuten: ∫₀^t {k}s ds = {k}t² / 2.", "{k}t² / 2 = {V} ⇒ t² = {=2*V/k}.", "t = {x} min."]), { unit: { tr: "dk", en: "min", de: "min" }, level: 3 }),
    ],
  });
})();
