// MATEMATİK · 10-11. sınıf (Maarif MAT.10 Fonksiyonlar, MAT.10 Olasılık, MAT.11 Analitik İnceleme): her başlayan saat
// için ücret alan basamaklı tarife grafiği; torbadan top çekme olasılıkları; koordinat düzleminde vektörler, toplama ve
// uzunluk (şekilli) (#273). Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi
// ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-10-basamak-torba-vektor.js ücreti saat saat toplayarak, olasılıkları bütün
// çekilişleri tek tek sayarak, vektörleri adım adım yürüyüp uzunluğu Math.hypot ile ölçerek bağımsız olarak hesaplar.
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
  // basamaklı grafik: [k, k+1) aralığında değer a + b·k (her başlayan saat); N saat; o.tavan: yatay kesik çizgi; o.etY: y eksenine yazılacak değerler
  const basamak = (f, a, b, N, o = {}) => {
    const W = 320, H = 220, x0 = 46, y0 = 186, s = f.svg(W, H), ymax = a + b * (N - 1), sx = (W - x0 - 50) / N, sy = (y0 - 24) / (Math.max(ymax, o.tavan || 0) * 1.08);
    const X = (t) => x0 + t * sx, Y = (v) => y0 - v * sy;
    s.add(f.arrow(x0, y0, W - 10, y0, "thin", 7), f.arrow(x0, y0, x0, 12, "thin", 7));
    s.add(f.text(W - 8, y0 + 16, f.et("saat", "hours", "Stunden"), { size: 11, cls: "mut", a: "end" }), f.text(x0 + 6, 14, f.et("ücret (TL)", "price (TL)", "Preis (TL)"), { size: 11, cls: "mut", a: "start" }));
    for (let k = 0; k < N; k++) {
      const v = a + b * k;
      s.add(f.line(X(k), Y(v), X(k + 1), Y(v), "plot"), f.circle(X(k), Y(v), 3.5, "obj"), f.circle(X(k), Y(v), 3.5, "ln"), f.dot(X(k + 1), Y(v), 3.5));
      s.add(f.text(X(k + 1), y0 + 14, String(k + 1), { size: 11 }));
      if (!o.etY || o.etY.includes(v)) s.add(f.line(x0 - 4, Y(v), x0, Y(v), "thin"), f.text(x0 - 6, Y(v), String(v), { size: 10, a: "end" }));
    }
    s.add(f.text(x0 - 6, y0 + 12, "0", { size: 10, a: "end" }));
    if (o.tavan) s.add(f.line(x0, Y(o.tavan), W - 20, Y(o.tavan), "dash"), f.text(W - 20, Y(o.tavan) - 8, o.tavanEt || String(o.tavan), { size: 11, a: "end", halo: true }));
    if (o.isaret) o.isaret.forEach((t) => s.add(f.line(X(t), y0, X(t), y0 - 8, "acc"), f.text(X(t), y0 - 16 - (o.isaret.indexOf(t) % 2) * 14, String(t).replace(".", ",") + " sa", { size: 10, cls: "b", halo: true })));
    return s;
  };
  // torba: renkler = [[sınıf, harf, adet], ...]
  const torba = (f, renkler, o = {}) => {
    const s = f.svg(300, 210 + (o.alt ? 18 : 0)), toplar = [];
    renkler.forEach(([c, h, n]) => { for (let i = 0; i < n; i++) toplar.push([c, h]); });
    s.add(f.path("M95,46 C60,70 50,170 95,192 L205,192 C250,170 240,70 205,46 Z", "obj"), f.path("M95,46 C60,70 50,170 95,192 L205,192 C250,170 240,70 205,46", "ln thick"));
    s.add(f.path("M95,46 Q150,30 205,46", "ln thick"), f.line(120, 40, 112, 22, "ln"), f.line(180, 40, 188, 22, "ln"));
    const sut = Math.ceil(Math.sqrt(toplar.length * 1.6)), r = Math.min(12, 120 / (sut * 2.3));
    toplar.forEach(([c, h], i) => {
      const sat = Math.floor(i / sut), j = i % sut, cx = 150 + (j - (sut - 1) / 2) * r * 2.3, cy = 176 - sat * r * 2.3;
      s.add(f.circle(cx, cy, r, c), f.circle(cx, cy, r, "ln"), f.text(cx, cy, h, { size: Math.max(8, r * 0.9), cls: "b" }));
    });
    if (o.alt) s.add(f.text(150, 222, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // kareli koordinat düzlemi: oklar [{ p, q, et, cls }], noktalar [{ p, ad }]
  const duzlem = (f, W, H, oklar, noktalar = [], o = {}) => {
    const PW = 300, PH = 230, pad = 26, k = Math.min((PW - 2 * pad) / W, (PH - 2 * pad) / H), x0 = (PW - k * W) / 2, y0 = (PH + k * H) / 2;
    const s = f.svg(PW, PH), X = (x) => x0 + k * x, Y = (y) => y0 - k * y;
    for (let i = 0; i <= W; i++) s.add(f.line(X(i), Y(0), X(i), Y(H), "grid"));
    for (let j = 0; j <= H; j++) s.add(f.line(X(0), Y(j), X(W), Y(j), "grid"));
    if (o.eksen) s.add(f.line(X(0), Y(0), X(W), Y(0), "thin"), f.line(X(0), Y(0), X(0), Y(H), "thin"), f.text(X(0) - 8, Y(0) + 10, "0", { size: 10, cls: "mut" }));
    oklar.forEach((a) => {
      s.add(f.arrow(X(a.p[0]), Y(a.p[1]), X(a.q[0]), Y(a.q[1]), a.cls || "acc", 9));
      if (a.et) { const mx = (X(a.p[0]) + X(a.q[0])) / 2, my = (Y(a.p[1]) + Y(a.q[1])) / 2, dx = Y(a.q[1]) - Y(a.p[1]), dy = -(X(a.q[0]) - X(a.p[0])), L = Math.hypot(dx, dy) || 1; s.add(f.text(mx + (dx / L) * 12, my + (dy / L) * 12, a.et, { size: 13, cls: "b", halo: true })); }
    });
    noktalar.forEach((n) => s.add(f.dot(X(n.p[0]), Y(n.p[1]), 4), f.text(X(n.p[0]) + (n.dx ?? -9), Y(n.p[1]) + (n.dy ?? 12), n.ad, { size: 12, cls: "b", halo: true })));
    return s;
  };

  const TARIFE = { a: { values: [20, 25, 30, 40] }, b: { values: [10, 15, 20] } };

  const SEKIL = {
    "mat-10-basamak-grafik": [
      (v, f) => basamak(f, v.a, v.b, 6, { isaret: [v.n + 0.5] }),
      (v, f) => basamak(f, v.a, v.b, 6, { tavan: v.B, tavanEt: f.et("bütçe ", "budget ", "Budget ") + v.B + " TL" }),
      (v, f) => basamak(f, v.a, v.b, 6, { isaret: [v.n1 + 0.5, v.n2 + 0.25] }),
      (v, f) => basamak(f, v.a, v.b, 5, { etY: [v.a, v.a + 2 * v.b] }),
      (v, f) => basamak(f, v.a, v.b, 7, { tavan: v.D, tavanEt: f.et("günlük ", "day ticket ", "Tagesticket ") + v.D + " TL" }),
    ],
    "mat-10-torba-olasilik": [
      (v, f) => torba(f, [["liq2", "T", v.r], ["liq", "M", v.m], ["liq3", "P", v.g]]),
      (v, f) => torba(f, [["liq2", f.et("T", "O", "O"), v.r], ["liq", f.et("M", "B", "B"), v.m], ["liq3", f.et("P", "P", "V"), v.g]], { alt: f.et("geri atılmadan iki çekiliş", "two draws, no replacement", "zwei Züge ohne Zurücklegen") }),
      (v, f) => torba(f, [["liq2", f.et("T", "O", "O"), v.r], ["liq", f.et("M", "B", "B"), v.m], ["liq3", f.et("P", "P", "V"), v.g]], { alt: f.et("çekilen top geri atılır", "the drawn ball is put back", "gezogene Kugel wird zurückgelegt") }),
      (v, f) => torba(f, [["liq2", f.et("T", "O", "O"), v.r], ["liq", f.et("M", "B", "B"), v.m], ["liq3", f.et("P", "P", "V"), v.g]], { alt: f.et("kaç turuncu top eklenmeli?", "how many orange balls to add?", "wie viele orange Kugeln dazu?") }),
      (v, f) => torba(f, [["liq2", f.et("T", "O", "O"), v.r], ["liq", f.et("M", "B", "B"), v.m], ["liq3", f.et("P", "P", "V"), v.g]], { alt: f.et("gözler kapalı çekiliyor", "drawn blindfolded", "mit verbundenen Augen gezogen") }),
    ],
    "mat-11-vektor": [
      (v, f) => duzlem(f, Math.max(v.ax, v.bx) + 2, Math.max(v.ay, v.by) + 2, [{ p: [v.ax, v.ay], q: [v.bx, v.by], et: "AB" }], [{ p: [v.ax, v.ay], ad: "A" }, { p: [v.bx, v.by], ad: "B", dx: 10, dy: -10 }]),
      (v, f) => duzlem(f, v.p + 2, v.q + 2, [{ p: [1, 1], q: [1 + v.a, 1 + v.b], et: "u" }, { p: [1 + v.a, 1 + v.b], q: [1 + v.p, 1 + v.q], et: "v" }, { p: [1, 1], q: [1 + v.p, 1 + v.q], cls: "dash" }]),
      (v, f) => duzlem(f, Math.max(v.a, v.c) + 2, Math.max(v.b, v.e) + 2, [{ p: [0, 0], q: [v.a, v.b], et: "u" }, { p: [0, 0], q: [v.c, v.e], et: "v" }], [], { eksen: true }),
      (v, f) => duzlem(f, Math.max(v.bx, v.cx) + 2, Math.max(v.dy, v.cy) + 2, [{ p: [v.ax, v.ay], q: [v.bx, v.by], cls: "ln" }, { p: [v.ax, v.ay], q: [v.dx, v.dy], cls: "ln" }], [{ p: [v.ax, v.ay], ad: "A" }, { p: [v.bx, v.by], ad: "B", dx: 10 }, { p: [v.dx, v.dy], ad: "D", dx: -10, dy: -8 }], { eksen: true }),
      (v, f) => duzlem(f, Math.max(v.a, v.c) + 2, v.b + 2, [{ p: [1, 1], q: [1 + v.a, 1], et: v.a + f.et(" doğu", " east", " Ost") }, { p: [1 + v.a, 1], q: [1 + v.a, 1 + v.b], et: v.b + f.et(" kuzey", " north", " Nord") }, { p: [1 + v.a, 1 + v.b], q: [1 + v.a - v.c, 1 + v.b], et: v.c + f.et(" batı", " west", " West") }], [{ p: [1, 1], ad: "B" }]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Basamaklı tarife grafiği ----------
  add({
    id: "mat-10-basamak-grafik", topic: "mat-fonksiyon", grade: 10, level: 2,
    ...K({ ...TARIFE, n: { min: 1, max: 4 }, x: "a + b * n", d1: "a + b * (n - 1)", d2: "a + b * (n + 1)", d3: "a * (n + 1)", d4: "b * (n + 1)" }, [],
      T("Şekildeki grafik bir otoparkın ücret tarifesini gösteriyor: ilk saat {a} TL, sonra her başlayan saat için {b} TL ekleniyor. Aracını {n} saat 30 dakika park eden bir sürücü kaç TL öder?",
        "The graph shows a car park's prices: {a} TL for the first hour, then {b} TL for every hour or part of an hour. How many TL does a driver pay for parking {n} hours 30 minutes?",
        "Die Grafik zeigt die Preise eines Parkhauses: {a} TL für die erste Stunde, dann {b} TL für jede angefangene Stunde. Wie viele TL zahlt jemand, der {n} Stunden 30 Minuten parkt?"),
      S(["{n} saat 30 dakika, {=n+1}. saatin içindedir; başlayan saat tam sayılır.", "Grafikte {=n+1}. basamak: {a} + {n} · {b}.", "Ücret = {x} TL."],
        ["{n} h 30 min falls inside hour {=n+1}; a started hour counts in full.", "Step {=n+1} of the graph: {a} + {n} · {b}.", "Price = {x} TL."],
        ["{n} h 30 min liegt in der {=n+1}. Stunde; eine angefangene Stunde zählt voll.", "Stufe {=n+1} der Grafik: {a} + {n} · {b}.", "Preis = {x} TL."]), { unit: "TL" }),
    // Kurgular: süreden ücret, bütçeyle en uzun süre, iki aracın ücret farkı, grafikten ek saat ücreti, günlük tavanın kârlı olduğu süre
    scenarios: [
      {},
      K({ ...TARIFE, k: { min: 1, max: 4 }, B: "a + b * k", x: "k + 1", d1: "k", d2: "k + 2", d3: "B / b", d4: "2 * k + 1" }, [],
        T("Şekildeki tarifede ilk saat {a} TL, her başlayan ek saat {b} TL'dir. {B} TL'si olan bir sürücü aracını en çok kaç saat park edebilir?",
          "In the tariff shown the first hour is {a} TL and every started extra hour is {b} TL. A driver has {B} TL. For at most how many hours can the car be parked?",
          "Im abgebildeten Tarif kostet die erste Stunde {a} TL, jede angefangene weitere Stunde {b} TL. Jemand hat {B} TL. Wie viele Stunden kann das Auto höchstens parken?"),
        S(["İlk saatten sonra kalan para: {B} − {a} = {=B-a} TL.", "Bu para {=B-a} ÷ {b} = {k} ek saate yeter.", "En çok 1 + {k} = {x} saat."],
          ["Money left after the first hour: {B} − {a} = {=B-a} TL.", "This pays for {=B-a} ÷ {b} = {k} extra hours.", "At most 1 + {k} = {x} hours."],
          ["Nach der ersten Stunde bleiben {B} − {a} = {=B-a} TL.", "Das reicht für {=B-a} ÷ {b} = {k} weitere Stunden.", "Höchstens 1 + {k} = {x} Stunden."]), { unit: "saat" }),
      K({ ...TARIFE, n1: { min: 3, max: 5 }, n2: { min: 0, max: 2 }, x: "b * (n1 - n2)", d1: "b * (n1 - n2 + 1)", d2: "a + b * n1", d3: "b * (n1 - n2) + a", d4: "b * (n1 - n2 - 1)" }, [],
        T("Şekildeki tarifeye göre ilk saat {a} TL, her başlayan ek saat {b} TL'dir. Bir araç {n1} saat 30 dakika, diğeri {n2} saat 15 dakika park ediyor. Birinci araç ikinciden kaç TL fazla öder?",
          "In the tariff shown the first hour is {a} TL and every started extra hour {b} TL. One car parks {n1} h 30 min, another {n2} h 15 min. How many TL more does the first one pay?",
          "Im abgebildeten Tarif kostet die erste Stunde {a} TL, jede angefangene weitere Stunde {b} TL. Ein Auto parkt {n1} h 30 min, ein anderes {n2} h 15 min. Wie viele TL zahlt das erste mehr?"),
        S(["Birinci araç: {=n1+1} saat sayılır, ücret {a} + {n1} · {b} = {=a+b*n1} TL.", "İkinci araç: {=n2+1} saat sayılır, ücret {a} + {n2} · {b} = {=a+b*n2} TL.", "Fark = {=a+b*n1} − {=a+b*n2} = {x} TL."],
          ["First car: {=n1+1} hours count, price {a} + {n1} · {b} = {=a+b*n1} TL.", "Second car: {=n2+1} hours count, price {a} + {n2} · {b} = {=a+b*n2} TL.", "Difference = {=a+b*n1} − {=a+b*n2} = {x} TL."],
          ["Erstes Auto: {=n1+1} Stunden zählen, Preis {a} + {n1} · {b} = {=a+b*n1} TL.", "Zweites Auto: {=n2+1} Stunden zählen, Preis {a} + {n2} · {b} = {=a+b*n2} TL.", "Unterschied = {=a+b*n1} − {=a+b*n2} = {x} TL."]), { unit: "TL" }),
      K({ ...TARIFE, c: "a + 2 * b", x: "b", d1: "(c - a) / 3", d2: "c / 3", d3: "c - a", d4: "a" }, ["d1 != x"],
        T("Şekildeki basamaklı ücret grafiğinde y ekseninde yalnız iki değer yazılıdır: 1 saatlik park {a} TL, 3 saatlik park {c} TL tutmaktadır. Her ek saatin ücreti aynı olduğuna göre bir ek saat kaç TL'dir?",
          "The step graph of prices has only two values marked on the y axis: parking for 1 hour costs {a} TL and for 3 hours {c} TL. Each extra hour costs the same. How many TL is one extra hour?",
          "Die Stufengrafik der Preise zeigt auf der y-Achse nur zwei Werte: 1 Stunde Parken kostet {a} TL, 3 Stunden {c} TL. Jede weitere Stunde kostet gleich viel. Wie viele TL kostet eine weitere Stunde?"),
        S(["1 saatten 3 saate geçerken 2 ek saat eklenir.", "Bu 2 saatin ücreti {c} − {a} = {=c-a} TL.", "Bir ek saat = {=c-a} ÷ 2 = {x} TL."],
          ["Going from 1 hour to 3 hours adds 2 extra hours.", "These 2 hours cost {c} − {a} = {=c-a} TL.", "One extra hour = {=c-a} ÷ 2 = {x} TL."],
          ["Von 1 auf 3 Stunden kommen 2 weitere Stunden hinzu.", "Diese 2 Stunden kosten {c} − {a} = {=c-a} TL.", "Eine weitere Stunde = {=c-a} ÷ 2 = {x} TL."]), { unit: "TL" }),
      K({ ...TARIFE, m: { min: 2, max: 4 }, D: "a + b * m", x: "m + 2", d1: "m + 1", d2: "m", d3: "m + 3", d4: "D / b" }, [],
        T("Otoparkın saatlik tarifesi şekildeki gibidir (ilk saat {a} TL, her başlayan ek saat {b} TL). Otopark ayrıca günlük {D} TL'lik sabit bilet satıyor. Sürücü kaç saatlik (tam saat) park süresinden başlayarak günlük bileti almakla saatlik tarifeden daha az öder?",
          "The car park's hourly prices are shown (first hour {a} TL, each started extra hour {b} TL). It also sells a {D} TL day ticket. From how many whole hours of parking on does the day ticket cost less than the hourly price?",
          "Die Stundenpreise des Parkhauses sind abgebildet (erste Stunde {a} TL, jede angefangene weitere Stunde {b} TL). Es gibt auch ein Tagesticket für {D} TL. Ab wie vielen vollen Stunden Parken ist das Tagesticket billiger als der Stundentarif?"),
        S(["h saatin saatlik ücreti: {a} + (h − 1) · {b}.", "{a} + (h − 1) · {b} = {D} olduğu süre h = {=m+1}; bu sürede iki seçenek eşittir.", "Bir saat daha uzun parkta saatlik tarife geçer: h = {x} saatten başlayarak günlük bilet daha ucuzdur."],
          ["Hourly price for h hours: {a} + (h − 1) · {b}.", "{a} + (h − 1) · {b} = {D} gives h = {=m+1}; at that time both cost the same.", "One hour more and the hourly price is higher: from h = {x} hours on, the day ticket is cheaper."],
          ["Stundenpreis für h Stunden: {a} + (h − 1) · {b}.", "{a} + (h − 1) · {b} = {D} ergibt h = {=m+1}; dann kosten beide gleich viel.", "Eine Stunde mehr, und der Stundentarif ist teurer: ab h = {x} Stunden ist das Tagesticket billiger."]), { unit: "saat" }),
    ],
  });

  // ---------- 2) Torbadan top çekme ----------
  const TOP = { r: { min: 2, max: 6 }, m: { min: 2, max: 6 }, g: { min: 1, max: 5 }, n: "r + m + g" };
  add({
    id: "mat-10-torba-olasilik", topic: "mat-olasilik", grade: 10, level: 2, kesir: true,
    ...K({ ...TOP, x: "r / n", d1: "m / n", d2: "1 / 3", d3: "r / (m + g)", d4: "(n - r) / n" }, [],
      T("Şekildeki torbada {r} turuncu (T), {m} mavi (M) ve {g} mor (P) top vardır. Torbadan rastgele bir top çekiliyor. Çekilen topun turuncu olma olasılığı kaçtır?",
        "The bag holds {r} orange (T), {m} blue (M) and {g} purple (P) balls. One ball is drawn at random. What is the probability that it is orange?",
        "Im Beutel sind {r} orange (T), {m} blaue (M) und {g} violette (P) Kugeln. Eine Kugel wird zufällig gezogen. Wie groß ist die Wahrscheinlichkeit, dass sie orange ist?"),
      S(["Torbada toplam {r} + {m} + {g} = {n} top var; her biri eşit şanslı.", "İstenen durum: {r} turuncu top.", "Olasılık = {r}/{n} = {=x:k}."],
        ["The bag has {r} + {m} + {g} = {n} balls, each equally likely.", "Favourable: {r} orange balls.", "Probability = {r}/{n} = {=x:k}."],
        ["Im Beutel sind {r} + {m} + {g} = {n} Kugeln, jede gleich wahrscheinlich.", "Günstig: {r} orange Kugeln.", "Wahrscheinlichkeit = {r}/{n} = {=x:k}."])),
    // Kurgular: tek çekiliş, geri atmadan iki turuncu, geri atarak önce turuncu sonra mavi, olasılığı 1/2 yapmak için eklenecek top, kesin turuncu için çekiliş sayısı
    scenarios: [
      {},
      K({ ...TOP, x: "r * (r - 1) / (n * (n - 1))", d1: "r * r / (n * n)", d2: "r / n", d3: "2 * r / n", d4: "(r - 1) / (n - 1)" }, [],
        T("Şekildeki torbada {r} turuncu, {m} mavi ve {g} mor top vardır. Torbadan art arda, çekilen top geri atılmadan iki top çekiliyor. İki topun da turuncu olma olasılığı kaçtır?",
          "The bag has {r} orange, {m} blue and {g} purple balls. Two balls are drawn one after the other without putting the first back. What is the probability that both are orange?",
          "Im Beutel sind {r} orange, {m} blaue und {g} violette Kugeln. Zwei Kugeln werden nacheinander ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass beide orange sind?"),
        S(["1. çekiliş turuncu: {r}/{n}.", "Geri atılmadığı için 2. çekilişte {=r-1} turuncu, {=n-1} top kalır: {=r-1}/{=n-1}.", "Olasılık = {r}/{n} · {=r-1}/{=n-1} = {=x:k}."],
          ["First draw orange: {r}/{n}.", "Without putting it back, {=r-1} orange out of {=n-1} remain: {=r-1}/{=n-1}.", "Probability = {r}/{n} · {=r-1}/{=n-1} = {=x:k}."],
          ["Erste Ziehung orange: {r}/{n}.", "Ohne Zurücklegen bleiben {=r-1} orange von {=n-1}: {=r-1}/{=n-1}.", "Wahrscheinlichkeit = {r}/{n} · {=r-1}/{=n-1} = {=x:k}."])),
      K({ ...TOP, x: "r * m / (n * n)", d1: "r * m / (n * (n - 1))", d2: "(r + m) / n", d3: "2 * r * m / (n * n)", d4: "r / n" }, ["n != 8", "n != 16"],
        T("Şekildeki torbada {r} turuncu, {m} mavi ve {g} mor top vardır. Bir top çekilip rengine bakılıyor ve torbaya geri atılıyor; sonra ikinci bir top çekiliyor. Önce turuncu, sonra mavi top çekilme olasılığı kaçtır?",
          "The bag has {r} orange, {m} blue and {g} purple balls. A ball is drawn, its colour noted and it is put back; then a second ball is drawn. What is the probability of orange first and blue second?",
          "Im Beutel sind {r} orange, {m} blaue und {g} violette Kugeln. Eine Kugel wird gezogen, die Farbe notiert und zurückgelegt; dann wird eine zweite gezogen. Wie groß ist die Wahrscheinlichkeit, erst orange und dann blau zu ziehen?"),
        S(["Top geri atıldığı için iki çekiliş birbirinden bağımsızdır; torbada hep {n} top var.", "Turuncu: {r}/{n}; mavi: {m}/{n}.", "Olasılık = {r}/{n} · {m}/{n} = {=x:k}."],
          ["The ball goes back, so the draws are independent; the bag always has {n} balls.", "Orange: {r}/{n}; blue: {m}/{n}.", "Probability = {r}/{n} · {m}/{n} = {=x:k}."],
          ["Die Kugel wird zurückgelegt, die Ziehungen sind unabhängig; im Beutel sind immer {n} Kugeln.", "Orange: {r}/{n}; blau: {m}/{n}.", "Wahrscheinlichkeit = {r}/{n} · {m}/{n} = {=x:k}."])),
      K({ ...TOP, x: "m + g - r", d1: "m + g", d2: "m + g - r + 1", d3: "n + r", d4: "r" }, ["m + g - r >= 1"],
        T("Şekildeki torbada {r} turuncu, {m} mavi ve {g} mor top vardır. Torbaya kaç turuncu top eklenirse rastgele çekilen bir topun turuncu olma olasılığı 1/2 olur?",
          "The bag has {r} orange, {m} blue and {g} purple balls. How many orange balls must be added so that a ball drawn at random is orange with probability 1/2?",
          "Im Beutel sind {r} orange, {m} blaue und {g} violette Kugeln. Wie viele orange Kugeln muss man hinzufügen, damit eine zufällig gezogene Kugel mit Wahrscheinlichkeit 1/2 orange ist?"),
        S(["Olasılık 1/2 olması için turuncu toplar, diğer toplar kadar olmalıdır.", "Diğer toplar: {m} + {g} = {=m+g}; turuncu da {=m+g} olmalı.", "Eklenecek = {=m+g} − {r} = {x}."],
          ["For probability 1/2 the orange balls must equal all the others.", "Others: {m} + {g} = {=m+g}; orange must also be {=m+g}.", "To add = {=m+g} − {r} = {x}."],
          ["Für Wahrscheinlichkeit 1/2 muss es so viele orange wie andere Kugeln geben.", "Andere: {m} + {g} = {=m+g}; also auch {=m+g} orange.", "Hinzufügen = {=m+g} − {r} = {x}."]), { kesir: false }),
      K({ ...TOP, x: "m + g + 1", d1: "m + g", d2: "r + 1", d3: "n", d4: "m + 1" }, ["d4 != x", "d2 != d3"],
        T("Şekildeki torbada {r} turuncu, {m} mavi ve {g} mor top vardır. Gözleri kapalı biri torbadan geri atmadan top çekiyor. Çektiği toplar arasında kesinlikle en az bir turuncu top bulunması için en az kaç top çekmelidir?",
          "The bag has {r} orange, {m} blue and {g} purple balls. Someone draws balls blindfolded without putting them back. At least how many balls must be drawn to be certain of having at least one orange ball?",
          "Im Beutel sind {r} orange, {m} blaue und {g} violette Kugeln. Jemand zieht mit verbundenen Augen ohne Zurücklegen. Wie viele Kugeln muss man mindestens ziehen, um sicher mindestens eine orange zu haben?"),
        S(["En kötü durumda önce turuncu olmayan bütün toplar çıkar: {m} + {g} = {=m+g} top.", "Bundan sonra torbada yalnız turuncu toplar kalır.", "Bir top daha: {=m+g} + 1 = {x}."],
          ["In the worst case all non-orange balls come out first: {m} + {g} = {=m+g} balls.", "After that only orange balls are left.", "One more ball: {=m+g} + 1 = {x}."],
          ["Im ungünstigsten Fall kommen zuerst alle nicht orangen Kugeln: {m} + {g} = {=m+g}.", "Danach sind nur noch orange Kugeln im Beutel.", "Eine Kugel mehr: {=m+g} + 1 = {x}."]), { kesir: false }),
    ],
  });

  // ---------- 3) Vektörler ----------
  add({
    id: "mat-11-vektor", topic: "mat-analitik", grade: 11, level: 2,
    ...K({ i: { min: 1, max: 6 }, dx: "pick(i, 3, 4, 6, 8, 5, 12)", dy: "pick(i, 4, 3, 8, 6, 12, 5)", ax: { min: 0, max: 2 }, ay: { min: 0, max: 2 }, bx: "ax + dx", by: "ay + dy", x: "pick(i, 5, 5, 10, 10, 13, 13)", d1: "dx + dy", d2: "x + 1", d3: "bx + by", d4: "x * x" }, ["d3 != d1"],
      T("Şekildeki kareli düzlemde A({ax}, {ay}) ve B({bx}, {by}) noktaları veriliyor. AB vektörünün uzunluğu kaç birimdir?",
        "On the grid the points A({ax}, {ay}) and B({bx}, {by}) are given. How long is the vector AB in units?",
        "Im Gitter sind die Punkte A({ax}, {ay}) und B({bx}, {by}) gegeben. Wie lang ist der Vektor AB in Einheiten?"),
      S(["AB = B − A = ({bx} − {ax}, {by} − {ay}) = ({dx}, {dy}).", "|AB| = √({dx}² + {dy}²) = √{=x*x}.", "|AB| = {x}."],
        ["AB = B − A = ({bx} − {ax}, {by} − {ay}) = ({dx}, {dy}).", "|AB| = √({dx}² + {dy}²) = √{=x*x}.", "|AB| = {x}."],
        ["AB = B − A = ({bx} − {ax}, {by} − {ay}) = ({dx}, {dy}).", "|AB| = √({dx}² + {dy}²) = √{=x*x}.", "|AB| = {x}."])),
    // Kurgular: iki noktadan vektör uzunluğu, uç uca eklenen vektörlerin toplamının uzunluğu, 2u + v bileşenleri, paralelkenarın dördüncü köşesi, yer değiştirme
    scenarios: [
      {},
      K({ i: { min: 1, max: 5 }, a: "pick(i, 1, 4, 3, 5, 6)", b: "pick(i, 2, 1, 5, 1, 3)", c: "pick(i, 2, 2, 2, 3, 3)", e: "pick(i, 2, 7, 7, 5, 9)", p: "a + c", q: "b + e", x: "pick(i, 5, 10, 13, 10, 15)", d1: "p + q", d2: "x + 1", d3: "x - 1", d4: "2 * x" }, [],
        T("Şekilde u = ({a}, {b}) ve v = ({c}, {e}) vektörleri uç uca eklenmiştir. u + v vektörünün uzunluğu kaç birimdir?",
          "In the figure the vectors u = ({a}, {b}) and v = ({c}, {e}) are placed tip to tail. How long is u + v in units?",
          "Im Bild sind die Vektoren u = ({a}, {b}) und v = ({c}, {e}) aneinandergehängt. Wie lang ist u + v in Einheiten?"),
        S(["u + v = ({a} + {c}, {b} + {e}) = ({p}, {q}).", "|u + v| = √({p}² + {q}²) = √{=x*x}.", "|u + v| = {x}."],
          ["u + v = ({a} + {c}, {b} + {e}) = ({p}, {q}).", "|u + v| = √({p}² + {q}²) = √{=x*x}.", "|u + v| = {x}."],
          ["u + v = ({a} + {c}, {b} + {e}) = ({p}, {q}).", "|u + v| = √({p}² + {q}²) = √{=x*x}.", "|u + v| = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, c: { min: 1, max: 5 }, e: { min: 1, max: 5 }, x: "2 * a + c + 2 * b + e", d1: "a + b + c + e", d2: "2 * (a + b + c + e)", d3: "a + 2 * c + b + 2 * e", d4: "2 * a + c" }, [],
        T("Şekilde başlangıç noktası orijin olan u = ({a}, {b}) ve v = ({c}, {e}) vektörleri çizilmiştir. 2u + v = (m, n) olduğuna göre m + n kaçtır?",
          "The figure shows u = ({a}, {b}) and v = ({c}, {e}) starting at the origin. If 2u + v = (m, n), what is m + n?",
          "Das Bild zeigt u = ({a}, {b}) und v = ({c}, {e}) mit Anfang im Ursprung. Wenn 2u + v = (m, n), wie groß ist m + n?"),
        S(["2u = (2 · {a}, 2 · {b}) = ({=2*a}, {=2*b}).", "2u + v = ({=2*a} + {c}, {=2*b} + {e}) = ({=2*a+c}, {=2*b+e}).", "m + n = {=2*a+c} + {=2*b+e} = {x}."],
          ["2u = (2 · {a}, 2 · {b}) = ({=2*a}, {=2*b}).", "2u + v = ({=2*a} + {c}, {=2*b} + {e}) = ({=2*a+c}, {=2*b+e}).", "m + n = {=2*a+c} + {=2*b+e} = {x}."],
          ["2u = (2 · {a}, 2 · {b}) = ({=2*a}, {=2*b}).", "2u + v = ({=2*a} + {c}, {=2*b} + {e}) = ({=2*a+c}, {=2*b+e}).", "m + n = {=2*a+c} + {=2*b+e} = {x}."])),
      K({ ax: { min: 1, max: 2 }, ay: { min: 1, max: 2 }, u1: { min: 3, max: 5 }, u2: { min: 0, max: 1 }, w1: { min: 1, max: 2 }, w2: { min: 3, max: 5 }, bx: "ax + u1", by: "ay + u2", dx: "ax + w1", dy: "ay + w2", cx: "bx + dx - ax", cy: "by + dy - ay", x: "cx + cy", d1: "bx + by + dx + dy", d2: "cx + cy - 2", d3: "bx + dy", d4: "cx * cy" }, ["d3 != x"],
        T("Şekilde ABCD paralelkenarının A({ax}, {ay}), B({bx}, {by}) ve D({dx}, {dy}) köşeleri verilmiştir. C(m, n) köşesi için m + n kaçtır?",
          "The figure gives three corners of parallelogram ABCD: A({ax}, {ay}), B({bx}, {by}) and D({dx}, {dy}). For corner C(m, n), what is m + n?",
          "Das Bild zeigt drei Ecken des Parallelogramms ABCD: A({ax}, {ay}), B({bx}, {by}) und D({dx}, {dy}). Für die Ecke C(m, n): wie groß ist m + n?"),
        S(["Paralelkenarda AB = DC, yani C = D + (B − A).", "B − A = ({=bx-ax}, {=by-ay}); C = ({dx} + {=bx-ax}, {dy} + {=by-ay}) = ({cx}, {cy}).", "m + n = {cx} + {cy} = {x}."],
          ["In a parallelogram AB = DC, so C = D + (B − A).", "B − A = ({=bx-ax}, {=by-ay}); C = ({dx} + {=bx-ax}, {dy} + {=by-ay}) = ({cx}, {cy}).", "m + n = {cx} + {cy} = {x}."],
          ["Im Parallelogramm ist AB = DC, also C = D + (B − A).", "B − A = ({=bx-ax}, {=by-ay}); C = ({dx} + {=bx-ax}, {dy} + {=by-ay}) = ({cx}, {cy}).", "m + n = {cx} + {cy} = {x}."])),
      K({ i: { min: 1, max: 5 }, a: "pick(i, 7, 9, 10, 14, 6)", c: "pick(i, 4, 3, 4, 6, 1)", b: "pick(i, 4, 8, 8, 15, 12)", x: "pick(i, 5, 10, 10, 17, 13)", d1: "a + b + c", d2: "a + b - c", d3: "x + 2", d4: "b + c" }, [],
        T("Bir robot B noktasından başlayarak önce {a} birim doğuya, sonra {b} birim kuzeye, en son {c} birim batıya gidiyor (şekil). Robot durduğunda B noktasına uzaklığı kaç birimdir?",
          "A robot starts at B and goes {a} units east, then {b} units north and finally {c} units west (figure). How far is it from B when it stops?",
          "Ein Roboter startet in B und fährt {a} Einheiten nach Osten, dann {b} nach Norden und zuletzt {c} nach Westen (Bild). Wie weit ist er beim Anhalten von B entfernt?"),
        S(["Yer değiştirme vektörü = ({a} − {c}, {b}) = ({=a-c}, {b}).", "Uzaklık = √({=a-c}² + {b}²) = √{=x*x}.", "Uzaklık = {x} birim."],
          ["Displacement = ({a} − {c}, {b}) = ({=a-c}, {b}).", "Distance = √({=a-c}² + {b}²) = √{=x*x}.", "Distance = {x} units."],
          ["Verschiebung = ({a} − {c}, {b}) = ({=a-c}, {b}).", "Abstand = √({=a-c}² + {b}²) = √{=x*x}.", "Abstand = {x} Einheiten."])),
    ],
  });
})();
