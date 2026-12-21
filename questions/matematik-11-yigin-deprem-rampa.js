// MATEMATİK · 11. sınıf (Maarif MAT.11 Diziler, Logaritma ve Trigonometri): üst üste dizilen nesnelerde ve sıralarda
// aritmetik dizi; deprem ölçeği, basamak sayısı ve logaritmik eksende logaritma; 30°, 45° ve 60° açılarla rampa, merdiven
// ve çatı (şekilli) (#288). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir;
// 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-11-yigin-deprem-rampa.js sıraları tek tek sayarak, 10 ile çarpmayı tekrarlayıp
// basamakları sayarak ve üçgeni koordinatlarla kurup ölçerek bağımsız olarak hesaplar.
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
  // boru yığını: üstte a, her alt sırada bir fazla (en çok 6 sıra çizilir)
  const yigin = (f, a, n, o = {}) => {
    const s = f.svg(320, 200), g = Math.min(n, 6), r = Math.min(9, 136 / (a + g)), dy = 2 * r * 0.87, y0 = 172;
    for (let k = 0; k < g; k++) { const adet = a + k, y = y0 - (g - 1 - k) * dy; for (let i = 0; i < adet; i++) { const x = 160 + (i - (adet - 1) / 2) * 2 * r; s.add(f.circle(x, y, r, "liq"), f.circle(x, y, r, "ln")); } }
    if (n > g) s.add(f.text(160, y0 + r + 14, "⋮", { size: 13 }));
    if (o.ust) s.add(f.text(160, 18, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(300, 40, o.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // sıralar: her sıra bir çubuk, uzunluk koltuk sayısıyla
  const siralar = (f, list, o = {}) => {
    const s = f.svg(320, 190), n = list.length, mx = Math.max(...list.map((q) => q[0]));
    list.forEach(([v, et, cls], i) => { const w = 80 + (v / mx) * 150, y = 26 + i * 29; s.add(f.rect(160 - w / 2, y, w, 23, cls || "liq", 4), f.rect(160 - w / 2, y, w, 23, "ln", 4), f.text(160, y + 16, et, { size: 11, cls: "b" })); });
    if (o.sahne) s.add(f.rect(100, 26 + n * 29 + 6, 120, 20, "liq3", 3), f.text(160, 26 + n * 29 + 20, L(f, "sahne", "stage", "Bühne"), { size: 10 }));
    if (o.alt) s.add(f.text(160, 184, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // sismograf benzeri iki dalga ve büyüklükler
  const dalga = (f, a1, a2, o) => {
    const s = f.svg(320, 192), yol = (y, A, cls) => { const p = []; for (let i = 0; i <= 120; i++) { const x = 20 + i * 2.33, e = Math.exp(-Math.pow((i - 60) / 26, 2)); p.push([x, y + A * e * Math.sin(i * 0.9)]); } s.add(f.polyline(p, cls)); };
    s.add(f.line(20, 60, 300, 60, "grid"), f.line(20, 140, 300, 140, "grid"));
    yol(60, a1, "plot"); yol(140, a2, "plot");
    s.add(f.text(20, 22, o.u1, { size: 12, cls: "b", a: "start" }), f.text(20, 104, o.u2, { size: 12, cls: "b", a: "start" }));
    if (o.alt) s.add(f.text(160, 186, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // basamak kutuları
  const basamak = (f, o) => {
    const s = f.svg(320, 140);
    for (let i = 0; i < 8; i++) s.add(f.rect(28 + i * 30, 50, 26, 34, i < 7 ? "liq" : "ghost", 4), f.rect(28 + i * 30, 50, 26, 34, "ln", 4), f.text(41 + i * 30, 72, i < 7 ? "?" : "…", { size: 13, cls: "b" }));
    s.add(f.text(160, 26, o.ust, { size: 13, cls: "b" }), f.text(160, 112, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // logaritmik eksen
  const logEksen = (f, k, cm) => {
    const s = f.svg(320, 140), X = (p) => 30 + (p / k) * 260;
    s.add(f.arrow(20, 70, 306, 70, "ln"));
    for (let p = 0; p <= k; p++) s.add(f.line(X(p), 62, X(p), 78, "thin"), f.text(X(p), 96, "10^" + p, { size: 10, cls: "b" }));
    s.add(f.line(X(1), 46, X(3), 46, "acc"), f.line(X(1), 40, X(1), 52, "acc"), f.line(X(3), 40, X(3), 52, "acc"), f.text(X(2), 36, cm + " cm", { size: 11, cls: "b" }));
    s.add(f.line(X(2), 116, X(k), 116, "dash"), f.text((X(2) + X(k)) / 2, 132, "? cm", { size: 11, cls: "b" }));
    return s;
  };
  // dik üçgen: rampa, merdiven, çatı
  const rampa = (f, o) => {
    const s = f.svg(320, 190), A = [40, 160], B = [o.genis || 260, 160], C = [o.genis || 260, o.ust || 50];
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln thick"), f.polyline([[B[0] - 12, 160], [B[0] - 12, 148], [B[0], 148]], "thin"));
    s.add(f.text(A[0] + 44, A[1] - 8, o.aci, { size: 12, cls: "b", halo: true }));
    if (o.hip) s.add(f.text((A[0] + C[0]) / 2 - 10, (A[1] + C[1]) / 2 - 10, o.hip, { size: 12, cls: "b", halo: true }));
    if (o.yuk) s.add(f.text(B[0] + 8, (B[1] + C[1]) / 2, o.yuk, { size: 12, cls: "b", a: "start" }));
    if (o.taban) s.add(f.text((A[0] + B[0]) / 2, 178, o.taban, { size: 12, cls: "b" }));
    if (o.baslik) s.add(f.text(160, 18, o.baslik, { size: 11, cls: "mut" }));
    return s;
  };
  const cati = (f, o) => {
    const s = f.svg(320, 190), A = [40, 150], B = [280, 150], T = [160, 30];
    s.add(f.rect(50, 150, 220, 30, "liq3"), f.rect(50, 150, 220, 30, "ln"), f.poly([A, B, T], "liq"), f.poly([A, B, T], "ln thick"), f.line(160, 30, 160, 150, "dash"));
    s.add(f.text(A[0] + 40, A[1] - 8, "45°", { size: 12, cls: "b", halo: true }), f.text(B[0] - 40, B[1] - 8, "45°", { size: 12, cls: "b", halo: true }), f.text(168, 96, "?", { size: 13, cls: "b", a: "start" }), f.text(160, 170, o.taban, { size: 12, cls: "b", halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-11-aritmetik-yigin": [
      (v, f) => yigin(f, v.a, v.n, { ust: L(f, "üst sıra " + v.a + " boru, " + v.n + " sıra", "top row " + v.a + " pipes, " + v.n + " rows", "oben " + v.a + " Rohre, " + v.n + " Reihen"), alt: L(f, "toplam boru = ?", "total pipes = ?", "Rohre insgesamt = ?") }),
      (v, f) => siralar(f, [[v.s, "1: " + v.s], [v.s + v.d, "2: " + (v.s + v.d)], [v.s + 2 * v.d, "3: " + (v.s + 2 * v.d)], [v.s + 3 * v.d, "…"], [v.s + 4 * v.d, v.n + ": ?", "liq2"]], { alt: L(f, "her sıra " + v.d + " koltuk fazla", v.d + " more seats each row", "jede Reihe " + v.d + " Plätze mehr") }),
      (v, f) => siralar(f, [[v.a, L(f, "1. hafta ", "week 1: ", "Woche 1: ") + v.a + " TL"], [v.a + v.d, L(f, "2. hafta ", "week 2: ", "Woche 2: ") + (v.a + v.d) + " TL"], [v.a + 2 * v.d, L(f, "3. hafta ", "week 3: ", "Woche 3: ") + (v.a + 2 * v.d) + " TL"], [v.a + 3 * v.d, "…"]], { alt: L(f, v.n + " haftada toplam = ?", "total in " + v.n + " weeks = ?", "Summe in " + v.n + " Wochen = ?") }),
      (v, f) => yigin(f, 1, v.n, { ust: L(f, "en üstte 1 kutu", "1 box on top", "oben 1 Kiste"), alt: L(f, v.T + " kutu: kaç sıra?", v.T + " boxes: how many rows?", v.T + " Kisten: wie viele Reihen?") }),
      (v, f) => siralar(f, [[v.Sp, v.p + ". " + L(f, "sıra: ", "row: ", "Reihe: ") + v.Sp], [v.Sq, v.q + ". " + L(f, "sıra: ", "row: ", "Reihe: ") + v.Sq], [v.Sq + 2 * v.d, v.r + ". " + L(f, "sıra: ?", "row: ?", "Reihe: ?"), "liq2"]], { sahne: true }),
    ],
    "mat-11-deprem-log": [
      (v, f) => dalga(f, 34, 34 / Math.max(2, v.d + 1), { u1: "A: " + v.M1 + ",0", u2: "B: " + v.M2 + ",0", alt: L(f, "genlik oranı = ?", "amplitude ratio = ?", "Amplitudenverhältnis = ?") }),
      (v, f) => dalga(f, 34, 34 / Math.max(2, v.d + 1), { u1: "A: " + v.M1 + ",0", u2: "B: ?", alt: L(f, "A'nın genliği B'nin " + v.R + " katı", "A's amplitude is " + v.R + " times B's", "A hat die " + v.R + "-fache Amplitude von B") }),
      (v, f) => dalga(f, 34, 34 / Math.max(2, v.d + 1), { u1: "A: " + v.M1 + ",0", u2: "B: " + v.M2 + ",0", alt: L(f, "enerji oranı = ?", "energy ratio = ?", "Energieverhältnis = ?") }),
      (v, f) => basamak(f, { ust: "2^" + v.n, alt: L(f, "kaç basamaklı? (log 2 ≈ 0,301)", "how many digits? (log 2 ≈ 0.301)", "wie viele Stellen? (log 2 ≈ 0,301)") }),
      (v, f) => logEksen(f, v.k, v.c),
    ],
    "mat-11-ozel-aci-rampa": [
      (v, f) => rampa(f, { aci: "30°", hip: v.L + " m", yuk: "?", ust: 90, baslik: L(f, "rampa", "ramp", "Rampe") }),
      (v, f) => rampa(f, { aci: "60°", hip: v.L + " m", taban: "?", genis: 120, ust: 30, baslik: L(f, "duvara dayalı merdiven", "ladder against a wall", "Leiter an der Wand") }),
      (v, f) => rampa(f, { aci: "30°", hip: "?", yuk: v.h + " m", ust: 90, baslik: L(f, "rampa", "ramp", "Rampe") }),
      (v, f) => rampa(f, { aci: "30°", hip: v.d + " km", yuk: "? m", ust: 90, baslik: L(f, "kalkıştaki uçak", "plane taking off", "startendes Flugzeug") }),
      (v, f) => cati(f, { taban: v.w + " m" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Aritmetik dizi ----------
  add({
    id: "mat-11-aritmetik-yigin", topic: "mat-diziler", level: 2,
    ...K({ a: { min: 2, max: 8 }, n: { min: 4, max: 10 }, x: "n * (2 * a + n - 1) / 2", d1: "a + n - 1", d2: "n * (a + n - 1)", d3: "n * a", d4: "x + n" }, [],
      T("Bir depoda borular üst üste diziliyor: en üst sırada {a} boru var ve her alt sırada bir üstündekinden 1 fazla boru bulunuyor. Yığında {n} sıra olduğuna göre toplam kaç boru vardır (şekil)?",
        "Pipes are stacked in a warehouse: the top row has {a} pipes and each lower row has 1 more than the row above. With {n} rows, how many pipes are there in total (figure)?",
        "In einem Lager werden Rohre gestapelt: oben liegen {a} Rohre, jede tiefere Reihe hat 1 Rohr mehr. Bei {n} Reihen: Wie viele Rohre sind es insgesamt (Abbildung)?"),
      S(["Sıralar ilk terimi {a}, ortak farkı 1 olan aritmetik dizidir; son sıra {=a+n-1}.", "Toplam = (ilk + son) · sıra sayısı ÷ 2 = ({a} + {=a+n-1}) · {n} ÷ 2.", "Toplam {x} boru."],
        ["The rows form an arithmetic sequence with first term {a} and difference 1; the last row has {=a+n-1}.", "Sum = (first + last) · number of rows ÷ 2 = ({a} + {=a+n-1}) · {n} ÷ 2.", "{x} pipes in total."],
        ["Die Reihen bilden eine arithmetische Folge mit Anfang {a} und Differenz 1; unten sind {=a+n-1}.", "Summe = (erste + letzte) · Reihenanzahl ÷ 2 = ({a} + {=a+n-1}) · {n} ÷ 2.", "Insgesamt {x} Rohre."]), { unit: { tr: "boru", en: "pipes", de: "Rohre" } }),
    // Kurgular: boru yığını toplamı, n. sıradaki koltuk, haftalık artan birikim, üçgen yığında sıra sayısı, iki sıradan üçüncü sıra
    scenarios: [
      {},
      K({ s: { min: 10, max: 30 }, d: { min: 2, max: 6 }, n: { min: 8, max: 25 }, x: "s + (n - 1) * d", d1: "s + n * d", d2: "n * d", d3: "s + (n - 2) * d", d4: "x + s" }, [],
        T("Bir stadyumda ilk sırada {s} koltuk var ve her sırada bir öncekinden {d} koltuk fazla bulunuyor (şekil). {n}. sırada kaç koltuk vardır?",
          "In a stadium the first row has {s} seats and each row has {d} more seats than the one before (figure). How many seats are in row {n}?",
          "In einem Stadion hat die erste Reihe {s} Plätze, jede weitere Reihe {d} Plätze mehr (Abbildung). Wie viele Plätze hat Reihe {n}?"),
        S(["Koltuk sayıları aritmetik dizi: a₁ = {s}, d = {d}.", "aₙ = a₁ + (n − 1)d = {s} + {=n-1} · {d}.", "{n}. sırada {x} koltuk."],
          ["The seat counts are arithmetic: a₁ = {s}, d = {d}.", "aₙ = a₁ + (n − 1)d = {s} + {=n-1} · {d}.", "Row {n} has {x} seats."],
          ["Die Platzzahlen sind arithmetisch: a₁ = {s}, d = {d}.", "aₙ = a₁ + (n − 1)d = {s} + {=n-1} · {d}.", "Reihe {n} hat {x} Plätze."]), { unit: { tr: "koltuk", en: "seats", de: "Plätze" } }),
      K({ a: { min: 10, max: 50 }, d: { min: 5, max: 20 }, n: { min: 6, max: 20 }, x: "n * (2 * a + (n - 1) * d) / 2", d1: "a + (n - 1) * d", d2: "n * a", d3: "n * (a + n * d)", d4: "x + a" }, ["a % 5 == 0", "d % 5 == 0"],
        T("Bir öğrenci 1. hafta {a} TL biriktiriyor ve sonraki her hafta bir önceki haftadan {d} TL fazla biriktiriyor (şekil). {n} hafta sonunda toplam kaç TL biriktirmiş olur?",
          "A student saves {a} TL in week 1 and each following week {d} TL more than the week before (figure). How many TL are saved in total after {n} weeks?",
          "Jemand spart in Woche 1 {a} TL und jede weitere Woche {d} TL mehr als in der Vorwoche (Abbildung). Wie viele TL sind es nach {n} Wochen insgesamt?"),
        S(["Haftalık birikimler: a₁ = {a}, d = {d}; son hafta {=a+(n-1)*d} TL.", "Toplam = ({a} + {=a+(n-1)*d}) · {n} ÷ 2.", "Toplam {x} TL."],
          ["Weekly savings: a₁ = {a}, d = {d}; the last week {=a+(n-1)*d} TL.", "Total = ({a} + {=a+(n-1)*d}) · {n} ÷ 2.", "Total {x} TL."],
          ["Wöchentlich: a₁ = {a}, d = {d}; letzte Woche {=a+(n-1)*d} TL.", "Summe = ({a} + {=a+(n-1)*d}) · {n} ÷ 2.", "Summe {x} TL."]), { unit: "TL" }),
      K({ n: { min: 5, max: 20 }, T: "n * (n + 1) / 2", x: "n", d1: "n + 1", d2: "n - 1", d3: "T / 2", d4: "2 * n" }, ["T % 2 == 0"],
        T("Bir markette kutular üçgen biçiminde diziliyor: en üstte 1 kutu var ve her alt sırada 1 kutu fazla bulunuyor. Yığında toplam {T} kutu olduğuna göre kaç sıra vardır (şekil)?",
          "Boxes are stacked in a triangle in a shop: 1 box on top and each lower row has 1 more box. If there are {T} boxes in total, how many rows are there (figure)?",
          "In einem Laden werden Kisten als Dreieck gestapelt: oben 1 Kiste, jede tiefere Reihe 1 Kiste mehr. Bei insgesamt {T} Kisten: Wie viele Reihen gibt es (Abbildung)?"),
        S(["n sırada 1 + 2 + … + n = n(n + 1) ÷ 2 kutu vardır.", "n(n + 1) ÷ 2 = {T} ⇒ n(n + 1) = {=2*T}.", "{x} · {=n+1} = {=2*T} olduğundan n = {x}."],
          ["With n rows there are 1 + 2 + … + n = n(n + 1) ÷ 2 boxes.", "n(n + 1) ÷ 2 = {T} ⇒ n(n + 1) = {=2*T}.", "Since {x} · {=n+1} = {=2*T}, n = {x}."],
          ["Bei n Reihen sind es 1 + 2 + … + n = n(n + 1) ÷ 2 Kisten.", "n(n + 1) ÷ 2 = {T} ⇒ n(n + 1) = {=2*T}.", "Da {x} · {=n+1} = {=2*T}, ist n = {x}."]), { unit: { tr: "sıra", en: "rows", de: "Reihen" } }),
      K({ s: { min: 12, max: 30 }, d: { min: 2, max: 5 }, p: { min: 2, max: 5 }, g: { min: 3, max: 8 }, h: { min: 3, max: 10 }, q: "p + g", r: "q + h", Sp: "s + (p - 1) * d", Sq: "s + (q - 1) * d", x: "s + (r - 1) * d", d1: "Sq + h", d2: "Sq + (r - p) * d", d3: "x - d", d4: "x + d" }, [],
        T("Bir tiyatro salonunda koltuk sayıları sıradan sıraya eşit miktarda artıyor. {p}. sırada {Sp}, {q}. sırada {Sq} koltuk vardır (şekil). {r}. sırada kaç koltuk vardır?",
          "In a theatre the number of seats increases by the same amount from row to row. Row {p} has {Sp} seats and row {q} has {Sq} (figure). How many seats are in row {r}?",
          "In einem Theater steigt die Platzzahl von Reihe zu Reihe um denselben Betrag. Reihe {p} hat {Sp}, Reihe {q} hat {Sq} Plätze (Abbildung). Wie viele Plätze hat Reihe {r}?"),
        S(["Ortak fark: ({Sq} − {Sp}) ÷ ({q} − {p}) = {d}.", "{r}. sıra, {q}. sıradan {h} sıra sonradır.", "a_{r} = {Sq} + {h} · {d} = {x}."],
          ["Common difference: ({Sq} − {Sp}) ÷ ({q} − {p}) = {d}.", "Row {r} is {h} rows after row {q}.", "a_{r} = {Sq} + {h} · {d} = {x}."],
          ["Differenz: ({Sq} − {Sp}) ÷ ({q} − {p}) = {d}.", "Reihe {r} liegt {h} Reihen nach Reihe {q}.", "a_{r} = {Sq} + {h} · {d} = {x}."]), { unit: { tr: "koltuk", en: "seats", de: "Plätze" }, level: 3 }),
    ],
  });

  // ---------- 2) Logaritma: deprem, basamak, ölçek ----------
  add({
    id: "mat-11-deprem-log", topic: "mat-logaritma", level: 2,
    ...K({ M2: { min: 3, max: 6 }, d: { min: 1, max: 4 }, M1: "M2 + d", x: "pow(10, d)", d1: "10 * d", d2: "pow(10, d + 1)", d3: "pow(10, d - 1) + 1", d4: "d" }, ["M1 <= 9"],
      T("Deprem büyüklüğü M = log(A ÷ A₀) ile hesaplanır; A sismografta ölçülen dalga genliği, A₀ sabit bir değerdir. Büyüklüğü {M1},0 olan bir depremin genliği, büyüklüğü {M2},0 olan bir depreminkinin kaç katıdır (şekil)?",
        "Earthquake magnitude is M = log(A ÷ A₀), where A is the wave amplitude on the seismograph and A₀ is a fixed value. The amplitude of a magnitude {M1}.0 quake is how many times that of a magnitude {M2}.0 quake (figure)?",
        "Die Erdbebenstärke ist M = log(A ÷ A₀), wobei A die gemessene Amplitude und A₀ ein fester Wert ist. Die Amplitude eines Bebens der Stärke {M1},0 ist wie viel Mal so groß wie die eines Bebens der Stärke {M2},0 (Abbildung)?"),
      S(["M₁ − M₂ = log(A₁ ÷ A₀) − log(A₂ ÷ A₀) = log(A₁ ÷ A₂).", "log(A₁ ÷ A₂) = {M1} − {M2} = {d}.", "A₁ ÷ A₂ = 10^{d} = {x}."],
        ["M₁ − M₂ = log(A₁ ÷ A₀) − log(A₂ ÷ A₀) = log(A₁ ÷ A₂).", "log(A₁ ÷ A₂) = {M1} − {M2} = {d}.", "A₁ ÷ A₂ = 10^{d} = {x}."],
        ["M₁ − M₂ = log(A₁ ÷ A₀) − log(A₂ ÷ A₀) = log(A₁ ÷ A₂).", "log(A₁ ÷ A₂) = {M1} − {M2} = {d}.", "A₁ ÷ A₂ = 10^{d} = {x}."]), { unit: { tr: "kat", en: "times", de: "-mal" } }),
    // Kurgular: genlik oranı, oranından büyüklük, enerji kuralı, 2'nin kuvvetinin basamak sayısı, logaritmik eksende uzaklık
    scenarios: [
      {},
      K({ M1: { min: 5, max: 9 }, d: { min: 1, max: 4 }, M2: "M1 - d", R: "pow(10, d)", x: "M2", d1: "M1 + d", d2: "M1 - 1", d3: "d", d4: "M2 + 1" }, ["M2 >= 2", "M2 != d", "M1 - 1 != M2"],
        T("Deprem büyüklüğü M = log(A ÷ A₀) ile hesaplanır. Büyüklüğü {M1},0 olan A depreminin genliği, B depreminin genliğinin {R} katıdır (şekil). B depreminin büyüklüğü kaçtır?",
          "Earthquake magnitude is M = log(A ÷ A₀). Quake A has magnitude {M1}.0, and its amplitude is {R} times that of quake B (figure). What is the magnitude of quake B?",
          "Die Erdbebenstärke ist M = log(A ÷ A₀). Beben A hat die Stärke {M1},0 und {R}-mal die Amplitude von Beben B (Abbildung). Welche Stärke hat Beben B?"),
        S(["M_A − M_B = log(A_A ÷ A_B) = log {R}.", "log {R} = {d}.", "M_B = {M1} − {d} = {x}."],
          ["M_A − M_B = log(A_A ÷ A_B) = log {R}.", "log {R} = {d}.", "M_B = {M1} − {d} = {x}."],
          ["M_A − M_B = log(A_A ÷ A_B) = log {R}.", "log {R} = {d}.", "M_B = {M1} − {d} = {x}."])),
      K({ M2: { min: 3, max: 6 }, d: { min: 1, max: 3 }, M1: "M2 + d", x: "pow(32, d)", d1: "32 * d", d2: "pow(10, d)", d3: "pow(32, d - 1)", d4: "pow(2, d)" }, [],
        T("Deprem büyüklüğü 1 arttığında açığa çıkan enerjinin yaklaşık 32 katına çıktığı kabul ediliyor. Büyüklüğü {M1},0 olan bir depremin enerjisi, {M2},0 büyüklüğündeki bir depreminkinin yaklaşık kaç katıdır (şekil)?",
          "Take it that each increase of 1 in magnitude multiplies the released energy by about 32. The energy of a magnitude {M1}.0 quake is about how many times that of a magnitude {M2}.0 quake (figure)?",
          "Man nimmt an, dass jede Erhöhung der Stärke um 1 die Energie etwa verzweiunddreißigfacht. Die Energie eines Bebens der Stärke {M1},0 ist etwa wie viel Mal so groß wie die eines Bebens der Stärke {M2},0 (Abbildung)?"),
        S(["Büyüklük farkı {M1} − {M2} = {d}.", "Her birimde enerji 32 ile çarpılır: 32^{d}.", "Oran ≈ {x}."],
          ["Magnitude difference {M1} − {M2} = {d}.", "Each unit multiplies the energy by 32: 32^{d}.", "Ratio ≈ {x}."],
          ["Stärkeunterschied {M1} − {M2} = {d}.", "Jede Einheit multipliziert die Energie mit 32: 32^{d}.", "Verhältnis ≈ {x}."]), { unit: { tr: "kat", en: "times", de: "-mal" } }),
      K({ n: { min: 10, max: 99 }, x: "floor(n * 0.301) + 1", d1: "floor(n * 0.301)", d2: "x + 1", d3: "floor(n / 3)", d4: "x + 2" }, ["abs(n * 0.30103 - round(n * 0.30103)) > 0.02", "floor(n * 0.301) == floor(n * 0.30103)", "floor(n / 3) != x - 1", "floor(n / 3) != x + 1"],
        T("log 2 ≈ 0,301 alınırsa 2^{n} sayısı kaç basamaklıdır (şekil)?",
          "Taking log 2 ≈ 0.301, how many digits does the number 2^{n} have (figure)?",
          "Mit log 2 ≈ 0,301: Wie viele Stellen hat die Zahl 2^{n} (Abbildung)?"),
        S(["log(2^{n}) = {n} · log 2 ≈ {n} · 0,301 = {=n*0.301}.", "Logaritmanın tam kısmı {=floor(n*0.301)}.", "Basamak sayısı = {=floor(n*0.301)} + 1 = {x}."],
          ["log(2^{n}) = {n} · log 2 ≈ {n} · 0.301 = {=n*0.301}.", "The whole-number part of the logarithm is {=floor(n*0.301)}.", "Number of digits = {=floor(n*0.301)} + 1 = {x}."],
          ["log(2^{n}) = {n} · log 2 ≈ {n} · 0,301 = {=n*0.301}.", "Der ganzzahlige Teil des Logarithmus ist {=floor(n*0.301)}.", "Stellenanzahl = {=floor(n*0.301)} + 1 = {x}."]), { unit: { tr: "basamak", en: "digits", de: "Stellen" }, level: 3 }),
      K({ k: { min: 4, max: 7 }, c: { min: 2, max: 8 }, x: "c * (k - 2) / 2", d1: "c * (k - 2)", d2: "c * k / 2", d3: "c / 2", d4: "x + 1" }, ["(c * (k - 2)) % 2 == 0"],
        T("Logaritmik ölçekli bir eksende 10 ile 1000 sayıları arasındaki uzaklık {c} cm'dir. Aynı eksende 100 ile 10^{k} sayıları arasındaki uzaklık kaç cm'dir (şekil)?",
          "On a logarithmic axis, the distance between 10 and 1000 is {c} cm. On the same axis, how far apart are 100 and 10^{k}, in cm (figure)?",
          "Auf einer logarithmischen Achse liegen 10 und 1000 {c} cm auseinander. Wie weit liegen auf derselben Achse 100 und 10^{k} auseinander, in cm (Abbildung)?"),
        S(["Logaritmik eksende uzaklık, logaritmaların farkıyla orantılıdır.", "log 1000 − log 10 = 2 birim ↔ {c} cm; 1 birim {=c/2} cm.", "log 10^{k} − log 100 = {=k-2} birim ⇒ {x} cm."],
          ["On a logarithmic axis, distance is proportional to the difference of the logarithms.", "log 1000 − log 10 = 2 units ↔ {c} cm; 1 unit is {=c/2} cm.", "log 10^{k} − log 100 = {=k-2} units ⇒ {x} cm."],
          ["Auf einer logarithmischen Achse ist der Abstand proportional zur Differenz der Logarithmen.", "log 1000 − log 10 = 2 Einheiten ↔ {c} cm; 1 Einheit {=c/2} cm.", "log 10^{k} − log 100 = {=k-2} Einheiten ⇒ {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 3) Özel açılar ----------
  add({
    id: "mat-11-ozel-aci-rampa", topic: "mat-trigonometri", level: 1,
    ...K({ u: { min: 2, max: 20 }, L: "2 * u", x: "u", d1: "L", d2: "u + 1", d3: "3 * u / 2", d4: "u - 1" }, ["u > 1"],
      T("Bir binanın girişindeki rampanın uzunluğu {L} m'dir ve rampa yerle 30° açı yapmaktadır (şekil). Rampanın yüksekliği kaç m'dir?",
        "A ramp at a building entrance is {L} m long and makes a 30° angle with the ground (figure). How high is the ramp, in m?",
        "Eine Rampe am Gebäudeeingang ist {L} m lang und bildet mit dem Boden einen Winkel von 30° (Abbildung). Wie hoch ist die Rampe, in m?"),
      S(["Yükseklik, 30°'lik açının karşısındaki dik kenardır.", "sin 30° = 1/2 ⇒ yükseklik = {L} · 1/2.", "Yükseklik {x} m."],
        ["The height is the leg opposite the 30° angle.", "sin 30° = 1/2 ⇒ height = {L} · 1/2.", "Height {x} m."],
        ["Die Höhe ist die Kathete gegenüber dem 30°-Winkel.", "sin 30° = 1/2 ⇒ Höhe = {L} · 1/2.", "Höhe {x} m."]), { unit: "m" }),
    // Kurgular: rampanın yüksekliği, merdivenin duvardan uzaklığı, yükseklikten rampa uzunluğu, kalkıştaki uçağın yüksekliği, 45° eğimli çatının yüksekliği
    scenarios: [
      {},
      K({ u: { min: 2, max: 10 }, L: "2 * u", x: "u", d1: "L", d2: "u + 1", d3: "L - 1", d4: "u - 1" }, ["u > 1"],
        T("{L} m uzunluğundaki bir merdiven duvara dayanmış ve yerle 60° açı yapmaktadır (şekil). Merdivenin ayağı duvardan kaç m uzaktadır?",
          "A {L} m ladder leans against a wall and makes a 60° angle with the ground (figure). How far is the foot of the ladder from the wall, in m?",
          "Eine {L} m lange Leiter lehnt an einer Wand und bildet mit dem Boden 60° (Abbildung). Wie weit ist der Fuß der Leiter von der Wand entfernt, in m?"),
        S(["Ayak ile duvar arası, 60°'lik açıya komşu dik kenardır.", "cos 60° = 1/2 ⇒ uzaklık = {L} · 1/2.", "Uzaklık {x} m."],
          ["The distance from the wall is the leg next to the 60° angle.", "cos 60° = 1/2 ⇒ distance = {L} · 1/2.", "Distance {x} m."],
          ["Der Abstand zur Wand ist die Ankathete des 60°-Winkels.", "cos 60° = 1/2 ⇒ Abstand = {L} · 1/2.", "Abstand {x} m."]), { unit: "m" }),
      K({ h: { min: 1, max: 12 }, x: "2 * h", d1: "h", d2: "3 * h", d3: "2 * h + 1", d4: "h + 2" }, ["h > 2"],
        T("Bir yükleme rampası yerle 30° açı yapacak biçimde {h} m yüksekliğindeki bir platforma çıkıyor (şekil). Rampanın uzunluğu kaç m'dir?",
          "A loading ramp rises to a platform {h} m high and makes a 30° angle with the ground (figure). How long is the ramp, in m?",
          "Eine Laderampe führt zu einer {h} m hohen Plattform und bildet mit dem Boden 30° (Abbildung). Wie lang ist die Rampe, in m?"),
        S(["Yükseklik, 30°'lik açının karşısındaki dik kenardır.", "sin 30° = {h} ÷ uzunluk = 1/2.", "Uzunluk = 2 · {h} = {x} m."],
          ["The height is the leg opposite the 30° angle.", "sin 30° = {h} ÷ length = 1/2.", "Length = 2 · {h} = {x} m."],
          ["Die Höhe ist die Gegenkathete des 30°-Winkels.", "sin 30° = {h} ÷ Länge = 1/2.", "Länge = 2 · {h} = {x} m."]), { unit: "m" }),
      K({ d: { min: 1, max: 9 }, x: "500 * d", d1: "1000 * d", d2: "250 * d", d3: "d / 2", d4: "500 * d + 500" }, [],
        T("Kalkış yapan bir uçak, yerle 30° açı yapan düz bir hat boyunca {d} km yol alıyor (şekil). Uçak yerden kaç m yükselmiş olur?",
          "A plane taking off flies {d} km along a straight path at 30° to the ground (figure). How high above the ground is it then, in m?",
          "Ein startendes Flugzeug fliegt {d} km auf einer geraden Bahn mit 30° zum Boden (Abbildung). Wie hoch ist es dann über dem Boden, in m?"),
        S(["Yükseklik = {d} km · sin 30° = {d} · 1/2 km.", "{d} · 1/2 km = {=d*0.5} km.", "{=d*0.5} km = {x} m."],
          ["Height = {d} km · sin 30° = {d} · 1/2 km.", "{d} · 1/2 km = {=d*0.5} km.", "{=d*0.5} km = {x} m."],
          ["Höhe = {d} km · sin 30° = {d} · 1/2 km.", "{d} · 1/2 km = {=d*0.5} km.", "{=d*0.5} km = {x} m."]), { unit: "m" }),
      K({ u: { min: 3, max: 9 }, w: "2 * u", x: "u", d1: "w", d2: "u + 1", d3: "3 * u", d4: "u - 1" }, [],
        T("Bir evin çatısı, genişliği {w} m olan tabanın iki ucundan 45° eğimle yükselip ortada birleşiyor (şekil). Çatının tepe noktası tabandan kaç m yüksektedir?",
          "A roof rises at 45° from both ends of a base {w} m wide and meets in the middle (figure). How high above the base is the top of the roof, in m?",
          "Ein Dach steigt von beiden Enden einer {w} m breiten Grundfläche mit 45° an und trifft sich in der Mitte (Abbildung). Wie hoch über der Grundfläche liegt der Dachfirst, in m?"),
        S(["Tepe noktasından inen yükseklik tabanı iki eş parçaya böler: {u} m.", "45°'lik dik üçgende dik kenarlar eşittir (tan 45° = 1).", "Yükseklik {x} m."],
          ["The height from the top cuts the base into two equal parts: {u} m.", "In a 45° right triangle the legs are equal (tan 45° = 1).", "Height {x} m."],
          ["Die Höhe vom First teilt die Grundseite in zwei gleiche Teile: {u} m.", "Im 45°-Dreieck sind die Katheten gleich (tan 45° = 1).", "Höhe {x} m."]), { unit: "m" }),
    ],
  });
})();
