// MATEMATİK · 9. sınıf (Maarif MAT.9 Oran-Orantı, Denklemler ve Problemler): alış ve satış fiyatında yüzde kâr ve
// zarar; gidiş-dönüşte ve molalı yolculukta ortalama hız; işçi ve makine problemlerinde ters orantı (şekilli) (#284).
// Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun
// kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-kar-hiz-isci.js fiyatları kuruş kuruş deneyerek, yolculuğu dakika dakika yürüterek,
// işi gün gün (işçi-gün) azaltarak bağımsız olarak hesaplar.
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
  const PC = (f, p) => L(f, "%" + p, p + "%", p + " %");
  // alış → satış kutuları; rozet
  const fiyat = (f, satir, o = {}) => {
    const s = f.svg(320, 40 + satir.length * 64 + (o.alt ? 18 : 0));
    satir.forEach(([al, sat, roz, cls], i) => {
      const y = 22 + i * 64;
      s.add(f.rect(20, y, 96, 40, "liq", 6), f.rect(20, y, 96, 40, "ln", 6), f.text(68, y + 12, L(f, "alış", "cost", "Einkauf"), { size: 10, cls: "mut" }), f.text(68, y + 28, al, { size: 12, cls: "b" }));
      s.add(f.arrow(122, y + 20, 196, y + 20, "acc"), f.rect(134, y - 4, 50, 18, cls || "liq2", 9), f.rect(134, y - 4, 50, 18, "ln", 9), f.text(159, y + 5, roz, { size: 11, cls: "b" }));
      s.add(f.rect(204, y, 96, 40, "liq3", 6), f.rect(204, y, 96, 40, "ln", 6), f.text(252, y + 12, L(f, "satış", "sale", "Verkauf"), { size: 10, cls: "mut" }), f.text(252, y + 28, sat, { size: 12, cls: "b" }));
    });
    if (o.alt) s.add(f.text(160, 34 + satir.length * 64, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // gidiş-dönüş yolu
  const gidis = (f, o) => {
    const s = f.svg(320, 160), x0 = 40, x1 = 280;
    s.add(f.line(x0, 90, x1, 90, "ln thick"), f.dot(x0, 90), f.dot(x1, 90), f.text(x0, 108, "A", { size: 12, cls: "b" }), f.text(x1, 108, "B", { size: 12, cls: "b" }));
    s.add(f.arrow(x0 + 10, 62, x1 - 10, 62, "acc"), f.text(160, 50, o.git, { size: 12, cls: "b", halo: true }));
    if (o.don) s.add(f.arrow(x1 - 10, 118, x0 + 10, 118, "acc"), f.text(160, 134, o.don, { size: 12, cls: "b", halo: true }));
    if (o.alt) s.add(f.text(160, 154, o.alt, { size: 11, cls: "mut" }));
    if (o.ust) s.add(f.text(300, 18, o.ust, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // yol-zaman grafiği: parçalar [[süre, hız]]
  const yolZaman = (f, par, o = {}) => {
    const s = f.svg(320, 214), x0 = 46, y0 = 184, tt = par.reduce((t, p) => t + p[0], 0), yy = par.reduce((t, p) => t + p[0] * p[1], 0), X = (t) => x0 + (t / tt) * 240, Y = (d) => y0 - (d / yy) * 150;
    s.add(f.arrow(x0, y0, 312, y0, "thin"), f.arrow(x0, y0, x0, 14, "thin"), f.text(312, y0 - 8, L(f, "sa", "h", "h"), { size: 10, a: "end", cls: "mut" }), f.text(x0 + 6, 18, "km", { size: 10, a: "start", cls: "mut" }));
    let t = 0, d = 0; const P = [[X(0), Y(0)]];
    par.forEach(([sure, hiz]) => { t += sure; d += sure * hiz; P.push([X(t), Y(d)]); s.add(f.line(X(t), y0, X(t), Y(d), "dash"), f.text(X(t), y0 + 13, String(t), { size: 10 })); if (hiz > 0) s.add(f.text(x0 - 6, Y(d), String(d), { size: 10, a: "end" })); });
    s.add(f.polyline(P, "plot"));
    if (o.alt) s.add(f.text(300, 24, o.alt, { size: 11, cls: "b", a: "end" }));
    return s;
  };
  // işçiler: n kişi, alt yazı
  const isci = (f, n, alt, m) => {
    const s = f.svg(320, 60 + Math.ceil(n / 12) * 30 + (m ? Math.ceil(m / 12) * 30 + 10 : 0));
    const sira = (k, y0, cls) => { for (let i = 0; i < k; i++) { const x = 30 + (i % 12) * 22, y = y0 + Math.floor(i / 12) * 30; s.add(f.circle(x, y, 5, cls), f.path(`M${x - 8},${y + 16} Q${x},${y + 2} ${x + 8},${y + 16} Z`, cls), f.circle(x, y, 5, "thin")); } };
    sira(n, 22, "liq");
    if (m) sira(m, 32 + Math.ceil(n / 12) * 30, "liq2");
    s.add(f.rect(60, 30 + Math.ceil(n / 12) * 30 + (m ? Math.ceil(m / 12) * 30 + 10 : 0), 200, 22, "liq3", 5), f.text(160, 41 + Math.ceil(n / 12) * 30 + (m ? Math.ceil(m / 12) * 30 + 10 : 0), alt, { size: 11, cls: "b" }));
    return s;
  };

  const TL = (v) => v + " TL";
  const SEKIL = {
    "mat-9-kar-zarar": [
      (v, f) => fiyat(f, [[TL(v.m), "? TL", "+" + PC(f, v.p)]]),
      (v, f) => fiyat(f, [[TL(v.m), TL(v.s), "+ ?"]]),
      (v, f) => fiyat(f, [["? TL", TL(v.s), "+" + PC(f, v.p)]]),
      (v, f) => fiyat(f, [[TL(v.m), "", "−" + PC(f, v.p), "liq3"]], { alt: L(f, "zarar = ?", "loss = ?", "Verlust = ?") }),
      (v, f) => fiyat(f, [[TL(v.m), "", "+" + PC(f, v.p)], [TL(v.m), "", "−" + PC(f, v.q), "liq3"]], { alt: L(f, "toplam kâr = ?", "total profit = ?", "Gesamtgewinn = ?") }),
    ],
    "mat-9-ortalama-hiz": [
      (v, f) => gidis(f, { git: v.v1 + L(f, " km/sa", " km/h", " km/h"), don: v.v2 + L(f, " km/sa", " km/h", " km/h"), alt: L(f, "ortalama hız = ?", "average speed = ?", "Durchschnittsgeschw. = ?") }),
      (v, f) => gidis(f, { git: v.v1 + L(f, " km/sa", " km/h", " km/h"), don: v.v2 + L(f, " km/sa", " km/h", " km/h"), ust: "|AB| = " + v.D + " km", alt: L(f, "toplam süre = ?", "total time = ?", "Gesamtzeit = ?") }),
      (v, f) => yolZaman(f, [[v.t1, v.v1], [v.t2, v.v2]], { alt: L(f, "ortalama hız = ?", "average speed = ?", "Durchschnitt = ?") }),
      (v, f) => gidis(f, { git: v.v1 + L(f, " km/sa", " km/h", " km/h"), don: "? km/sa", alt: L(f, "ortalama " + v.A + " km/sa", "average " + v.A + " km/h", "Durchschnitt " + v.A + " km/h") }),
      (v, f) => yolZaman(f, [[v.t1, v.v1], [v.r, 0], [v.t2, v.v2]], { alt: L(f, "molalı yolculuk", "trip with a break", "Fahrt mit Pause") }),
    ],
    "mat-9-isci-gun": [
      (v, f) => isci(f, v.n, v.n + L(f, " işçi: " + v.d + " gün", " workers: " + v.d + " days", " Arbeiter: " + v.d + " Tage")),
      (v, f) => isci(f, v.n, v.n + L(f, " işçi: " + v.d + " gün → " + v.e + " gün?", " workers: " + v.d + " d → " + v.e + " d?", " Arbeiter: " + v.d + " T → " + v.e + " T?")),
      (v, f) => isci(f, v.n, L(f, v.k + ". günden sonra +" + v.j + " işçi", "+" + v.j + " workers after day " + v.k, "+" + v.j + " ab Tag " + v.k), v.j),
      (v, f) => isci(f, v.mm, v.mm + L(f, " makine: " + v.h + " sa → " + v.P + " ürün", " machines: " + v.h + " h → " + v.P + " items", " Maschinen: " + v.h + " h → " + v.P + " Stück")),
      (v, f) => isci(f, v.n, L(f, v.k + ". günden sonra −" + v.j + " işçi", "−" + v.j + " workers after day " + v.k, "−" + v.j + " ab Tag " + v.k)),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const SA = { tr: "saat", en: "h", de: "h" };
  const KMS = { tr: "km/sa", en: "km/h", de: "km/h" };
  const GUN = { tr: "gün", en: "days", de: "Tage" };

  // ---------- 1) Kâr ve zarar ----------
  const KZ = { u: { min: 2, max: 20 }, m: "20 * u", i: { min: 1, max: 6 }, p: "pick(i, 10, 20, 25, 30, 40, 50)" };
  add({
    id: "mat-9-kar-zarar", topic: "mat-problemler", level: 1,
    ...K({ ...KZ, x: "m * (100 + p) / 100", d1: "m + p", d2: "m * p / 100", d3: "m * (100 - p) / 100", d4: "m * (100 + 2 * p) / 100" }, ["round(m * p / 100) == m * p / 100"],
      T("Bir esnaf {m} TL'ye aldığı bir ürünü yüzde {p} kârla satıyor (şekil). Ürünün satış fiyatı kaç TL'dir?",
        "A shopkeeper buys an item for {m} TL and sells it at a {p}% profit (figure). What is the selling price, in TL?",
        "Ein Händler kauft eine Ware für {m} TL und verkauft sie mit {p} % Gewinn (Abbildung). Wie hoch ist der Verkaufspreis, in TL?"),
      S(["Kâr = {m} · {p}/100 = {=m*p/100} TL.", "Satış = alış + kâr.", "Satış = {m} + {=m*p/100} = {x} TL."],
        ["Profit = {m} · {p}/100 = {=m*p/100} TL.", "Sale = cost + profit.", "Sale = {m} + {=m*p/100} = {x} TL."],
        ["Gewinn = {m} · {p}/100 = {=m*p/100} TL.", "Verkauf = Einkauf + Gewinn.", "Verkauf = {m} + {=m*p/100} = {x} TL."]), { unit: "TL" }),
    // Kurgular: satış fiyatı, kâr yüzdesi, alış fiyatı, zarar tutarı, iki ürünün toplam kârı
    scenarios: [
      {},
      K({ ...KZ, s: "m * (100 + p) / 100", x: "p", d1: "s - m", d2: "(s - m) * 100 / s", d3: "p + 10", d4: "p / 2" }, ["round(m * p / 100) == m * p / 100"],
        T("{m} TL'ye alınan bir ürün {s} TL'ye satılmıştır (şekil). Bu satıştan yüzde kaç kâr edilmiştir?",
          "An item bought for {m} TL was sold for {s} TL (figure). What percentage profit was made?",
          "Eine für {m} TL gekaufte Ware wurde für {s} TL verkauft (Abbildung). Wie viel Prozent Gewinn wurde gemacht?"),
        S(["Kâr = {s} − {m} = {=s-m} TL.", "Kâr yüzdesi alış fiyatına göre hesaplanır: {=s-m} / {m} · 100.", "Yüzde {x} kâr."],
          ["Profit = {s} − {m} = {=s-m} TL.", "The profit percentage is based on the cost: {=s-m} / {m} · 100.", "{x}% profit."],
          ["Gewinn = {s} − {m} = {=s-m} TL.", "Der Gewinnprozentsatz bezieht sich auf den Einkaufspreis: {=s-m} / {m} · 100.", "{x} % Gewinn."]), { unit: "%" }),
      K({ ...KZ, s: "m * (100 + p) / 100", x: "m", d1: "s * (100 - p) / 100", d2: "s - p", d3: "s", d4: "m + p" }, ["round(m * p / 100) == m * p / 100", "round(s * p / 100) == s * p / 100"],
        T("Bir ürün yüzde {p} kârla {s} TL'ye satılıyor (şekil). Ürünün alış fiyatı kaç TL'dir?",
          "An item is sold for {s} TL at a {p}% profit (figure). What was its cost price, in TL?",
          "Eine Ware wird mit {p} % Gewinn für {s} TL verkauft (Abbildung). Wie hoch war der Einkaufspreis, in TL?"),
        S(["Alış 100 birim ise satış {=100+p} birimdir.", "Alış = {s} · 100 / {=100+p}.", "Alış = {x} TL."],
          ["If the cost is 100 parts, the sale is {=100+p} parts.", "Cost = {s} · 100 / {=100+p}.", "Cost = {x} TL."],
          ["Ist der Einkauf 100 Teile, so ist der Verkauf {=100+p} Teile.", "Einkauf = {s} · 100 / {=100+p}.", "Einkauf = {x} TL."]), { unit: "TL", level: 2 }),
      K({ ...KZ, x: "m * p / 100", d1: "m * (100 - p) / 100", d2: "p", d3: "m * p / 50", d4: "m * p / 100 + 10" }, ["round(m * p / 100) == m * p / 100"],
        T("{m} TL'ye alınan bir ürün, satılamadığı için alış fiyatı üzerinden yüzde {p} zararla satılıyor (şekil). Bu satıştaki zarar kaç TL'dir?",
          "An item bought for {m} TL does not sell, so it is sold at a {p}% loss on the cost (figure). How much is the loss, in TL?",
          "Eine für {m} TL gekaufte Ware lässt sich nicht verkaufen und wird mit {p} % Verlust auf den Einkaufspreis verkauft (Abbildung). Wie hoch ist der Verlust, in TL?"),
        S(["Zarar, alış fiyatının yüzde {p} kadarıdır.", "Zarar = {m} · {p} / 100.", "Zarar = {x} TL."],
          ["The loss is {p}% of the cost.", "Loss = {m} · {p} / 100.", "Loss = {x} TL."],
          ["Der Verlust beträgt {p} % des Einkaufspreises.", "Verlust = {m} · {p} / 100.", "Verlust = {x} TL."]), { unit: "TL" }),
      K({ u: { min: 2, max: 20 }, m: "20 * u", i: { min: 1, max: 4 }, p: "pick(i, 30, 40, 50, 25)", q: "pick(i, 10, 20, 25, 15)", x: "m * (p - q) / 100", d1: "m * (p + q) / 100", d2: "p - q", d3: "m * (p - q) / 50", d4: "m * p / 100" }, ["round(m * q / 100) == m * q / 100", "round(m * p / 100) == m * p / 100"],
        T("Bir esnaf tanesi {m} TL'den iki ürün alıyor. Birini yüzde {p} kârla, diğerini yüzde {q} zararla satıyor (şekil). Esnafın toplam kârı kaç TL'dir?",
          "A shopkeeper buys two items at {m} TL each. One is sold at a {p}% profit, the other at a {q}% loss (figure). What is the total profit, in TL?",
          "Ein Händler kauft zwei Waren zu je {m} TL. Eine verkauft er mit {p} % Gewinn, die andere mit {q} % Verlust (Abbildung). Wie hoch ist der Gesamtgewinn, in TL?"),
        S(["1. ürün kârı: {m} · {p}/100 = {=m*p/100} TL.", "2. ürün zararı: {m} · {q}/100 = {=m*q/100} TL.", "Toplam kâr = {=m*p/100} − {=m*q/100} = {x} TL."],
          ["Profit on item 1: {m} · {p}/100 = {=m*p/100} TL.", "Loss on item 2: {m} · {q}/100 = {=m*q/100} TL.", "Total profit = {=m*p/100} − {=m*q/100} = {x} TL."],
          ["Gewinn bei Ware 1: {m} · {p}/100 = {=m*p/100} TL.", "Verlust bei Ware 2: {m} · {q}/100 = {=m*q/100} TL.", "Gesamtgewinn = {=m*p/100} − {=m*q/100} = {x} TL."]), { unit: "TL", level: 2 }),
    ],
  });

  // ---------- 2) Ortalama hız ----------
  const OH = { i: { min: 1, max: 9 }, v1: "pick(i, 30, 40, 60, 20, 40, 60, 30, 45, 50)", v2: "pick(i, 60, 60, 90, 30, 120, 120, 70, 90, 75)", k: { min: 1, max: 2 }, D: "k * lcm(v1, v2)" };
  add({
    id: "mat-9-ortalama-hiz", topic: "mat-problemler", level: 2,
    ...K({ ...OH, x: "2 * v1 * v2 / (v1 + v2)", d1: "(v1 + v2) / 2", d2: "v2 - v1", d3: "2 * v1 * v2 / (v1 + v2) + 5", d4: "(v1 + v2) / 2 - 5" }, [],
      T("Bir araç A'dan B'ye saatte {v1} km hızla gidip aynı yoldan saatte {v2} km hızla geri dönüyor (şekil). Aracın gidiş-dönüş yolculuğundaki ortalama hızı saatte kaç km'dir?",
        "A car drives from A to B at {v1} km/h and returns along the same road at {v2} km/h (figure). What is its average speed for the round trip, in km/h?",
        "Ein Auto fährt mit {v1} km/h von A nach B und auf derselben Strecke mit {v2} km/h zurück (Abbildung). Wie hoch ist die Durchschnittsgeschwindigkeit für Hin- und Rückfahrt, in km/h?"),
      S(["Ortalama hız = toplam yol / toplam süre; hızların ortalaması değildir.", "Yol D ise süre D/{v1} + D/{v2}; toplam yol 2D.", "Ortalama = 2 · {v1} · {v2} / ({v1} + {v2}) = {x} km/sa."],
        ["Average speed = total distance / total time, not the mean of the speeds.", "With distance D the time is D/{v1} + D/{v2}; the total distance is 2D.", "Average = 2 · {v1} · {v2} / ({v1} + {v2}) = {x} km/h."],
        ["Durchschnitt = Gesamtweg / Gesamtzeit, nicht der Mittelwert der Geschwindigkeiten.", "Bei Strecke D ist die Zeit D/{v1} + D/{v2}; der Gesamtweg ist 2D.", "Durchschnitt = 2 · {v1} · {v2} / ({v1} + {v2}) = {x} km/h."]), { unit: KMS }),
    // Kurgular: gidiş-dönüş ortalaması, toplam süre, iki hızla süreli yol, istenen ortalama için dönüş hızı, molalı yolculuk
    scenarios: [
      {},
      K({ ...OH, x: "D / v1 + D / v2", d1: "2 * D / (v1 + v2)", d2: "D / v1", d3: "2 * D / v1", d4: "D / v1 + D / v2 + 1" }, ["D <= 600"],
        T("A ile B arası {D} km'dir. Bir otobüs A'dan B'ye saatte {v1} km, B'den A'ya saatte {v2} km hızla gidiyor (şekil). Gidiş-dönüş toplam kaç saat sürer?",
          "A and B are {D} km apart. A bus goes from A to B at {v1} km/h and from B back to A at {v2} km/h (figure). How many hours does the round trip take?",
          "A und B sind {D} km voneinander entfernt. Ein Bus fährt mit {v1} km/h von A nach B und mit {v2} km/h zurück (Abbildung). Wie viele Stunden dauert die Hin- und Rückfahrt?"),
        S(["Gidiş: {D} ÷ {v1} = {=D/v1} saat.", "Dönüş: {D} ÷ {v2} = {=D/v2} saat.", "Toplam = {x} saat."],
          ["There: {D} ÷ {v1} = {=D/v1} h.", "Back: {D} ÷ {v2} = {=D/v2} h.", "Total = {x} h."],
          ["Hin: {D} ÷ {v1} = {=D/v1} h.", "Zurück: {D} ÷ {v2} = {=D/v2} h.", "Gesamt = {x} h."]), { unit: SA, level: 1 }),
      K({ v1: { min: 40, max: 90 }, v2: { min: 40, max: 90 }, t1: { min: 1, max: 4 }, t2: { min: 1, max: 4 }, x: "(v1 * t1 + v2 * t2) / (t1 + t2)", d1: "(v1 + v2) / 2", d2: "v1 * t1 + v2 * t2", d3: "(v1 * t1 + v2 * t2) / (t1 + t2) + 5", d4: "(v1 * t2 + v2 * t1) / (t1 + t2)" }, ["round((v1 * t1 + v2 * t2) / (t1 + t2)) == (v1 * t1 + v2 * t2) / (t1 + t2)", "t1 != t2", "v1 != v2", "v1 % 5 == 0", "v2 % 5 == 0"],
        T("Bir araç önce {t1} saat boyunca saatte {v1} km, sonra {t2} saat boyunca saatte {v2} km hızla gidiyor (yol-zaman grafiği şekilde). Bütün yolculuktaki ortalama hızı saatte kaç km'dir?",
          "A car first drives {t1} h at {v1} km/h, then {t2} h at {v2} km/h (distance–time graph shown). What is its average speed for the whole trip, in km/h?",
          "Ein Auto fährt zuerst {t1} h mit {v1} km/h, dann {t2} h mit {v2} km/h (Weg-Zeit-Graph abgebildet). Wie hoch ist die Durchschnittsgeschwindigkeit für die ganze Fahrt, in km/h?"),
        S(["Toplam yol = {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} km.", "Toplam süre = {t1} + {t2} = {=t1+t2} saat.", "Ortalama = {=v1*t1+v2*t2} / {=t1+t2} = {x} km/sa."],
          ["Total distance = {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} km.", "Total time = {t1} + {t2} = {=t1+t2} h.", "Average = {=v1*t1+v2*t2} / {=t1+t2} = {x} km/h."],
          ["Gesamtweg = {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} km.", "Gesamtzeit = {t1} + {t2} = {=t1+t2} h.", "Durchschnitt = {=v1*t1+v2*t2} / {=t1+t2} = {x} km/h."]), { unit: KMS }),
      K({ ...OH, A: "2 * v1 * v2 / (v1 + v2)", x: "v2", d1: "A", d2: "2 * A - v1", d3: "A + v1", d4: "v2 + 10" }, [],
        T("Bir bisikletli A'dan B'ye saatte {v1} km hızla gidiyor. Gidiş-dönüşteki ortalama hızının saatte {A} km olması için B'den A'ya saatte kaç km hızla dönmelidir?",
          "A cyclist rides from A to B at {v1} km/h. At what speed must the return from B to A be ridden for an average of {A} km/h over the round trip, in km/h?",
          "Eine Radfahrerin fährt mit {v1} km/h von A nach B. Mit welcher Geschwindigkeit muss sie zurückfahren, damit der Durchschnitt für Hin- und Rückfahrt {A} km/h beträgt, in km/h?"),
        S(["Yol D olsun: 2D / (D/{v1} + D/v) = {A}.", "2 / {A} = 1/{v1} + 1/v ⇒ 1/v = 2/{A} − 1/{v1}.", "v = {x} km/sa."],
          ["Let the distance be D: 2D / (D/{v1} + D/v) = {A}.", "2 / {A} = 1/{v1} + 1/v ⇒ 1/v = 2/{A} − 1/{v1}.", "v = {x} km/h."],
          ["Die Strecke sei D: 2D / (D/{v1} + D/v) = {A}.", "2 / {A} = 1/{v1} + 1/v ⇒ 1/v = 2/{A} − 1/{v1}.", "v = {x} km/h."]), { unit: KMS, level: 3 }),
      K({ v1: { min: 40, max: 90 }, v2: { min: 40, max: 90 }, t1: { min: 1, max: 3 }, t2: { min: 1, max: 3 }, r: { min: 1, max: 2 }, x: "(v1 * t1 + v2 * t2) / (t1 + r + t2)", d1: "(v1 * t1 + v2 * t2) / (t1 + t2)", d2: "(v1 + v2) / 2", d3: "v1 * t1 + v2 * t2", d4: "(v1 * t1 + v2 * t2) / (t1 + r + t2) + 10" }, ["round((v1 * t1 + v2 * t2) / (t1 + r + t2)) == (v1 * t1 + v2 * t2) / (t1 + r + t2)", "round((v1 * t1 + v2 * t2) / (t1 + t2)) == (v1 * t1 + v2 * t2) / (t1 + t2)", "v1 != v2"],
        T("Şekildeki yol-zaman grafiğine göre bir araç {t1} saat saatte {v1} km hızla gidiyor, {r} saat mola veriyor ve sonra {t2} saat saatte {v2} km hızla devam ediyor. Molayla birlikte bütün yolculuğun ortalama hızı saatte kaç km'dir?",
          "According to the distance–time graph, a car drives {t1} h at {v1} km/h, takes a {r} h break, then continues {t2} h at {v2} km/h. Including the break, what is the average speed for the whole trip, in km/h?",
          "Laut Weg-Zeit-Graph fährt ein Auto {t1} h mit {v1} km/h, macht {r} h Pause und fährt dann {t2} h mit {v2} km/h weiter. Wie hoch ist die Durchschnittsgeschwindigkeit samt Pause, in km/h?"),
        S(["Toplam yol = {=v1*t1} + {=v2*t2} = {=v1*t1+v2*t2} km.", "Mola da süreye girer: {t1} + {r} + {t2} = {=t1+r+t2} saat.", "Ortalama = {=v1*t1+v2*t2} / {=t1+r+t2} = {x} km/sa."],
          ["Total distance = {=v1*t1} + {=v2*t2} = {=v1*t1+v2*t2} km.", "The break counts in the time: {t1} + {r} + {t2} = {=t1+r+t2} h.", "Average = {=v1*t1+v2*t2} / {=t1+r+t2} = {x} km/h."],
          ["Gesamtweg = {=v1*t1} + {=v2*t2} = {=v1*t1+v2*t2} km.", "Die Pause zählt zur Zeit: {t1} + {r} + {t2} = {=t1+r+t2} h.", "Durchschnitt = {=v1*t1+v2*t2} / {=t1+r+t2} = {x} km/h."]), { unit: KMS }),
    ],
  });

  // ---------- 3) İşçi problemleri ----------
  add({
    id: "mat-9-isci-gun", topic: "mat-problemler", level: 1,
    ...K({ n: { min: 3, max: 12 }, d: { min: 4, max: 30 }, m: { min: 2, max: 20 }, x: "n * d / m", d1: "m * d / n", d2: "d * m", d3: "n * d", d4: "n * d / m + 1" }, ["round(n * d / m) == n * d / m", "m != n"],
      T("Şekildeki {n} işçi bir işi {d} günde bitiriyor. Aynı hızda çalışan {m} işçi bu işi kaç günde bitirir?",
        "The {n} workers shown finish a job in {d} days. How many days would {m} workers working at the same rate need?",
        "Die {n} abgebildeten Arbeiter erledigen eine Arbeit in {d} Tagen. Wie viele Tage brauchen {m} gleich schnelle Arbeiter?"),
      S(["İş miktarı = işçi · gün = {n} · {d} = {=n*d} işçi-gün.", "İşçi sayısı ile gün sayısı ters orantılıdır.", "{=n*d} ÷ {m} = {x} gün."],
        ["Amount of work = workers · days = {n} · {d} = {=n*d} worker-days.", "Workers and days are inversely proportional.", "{=n*d} ÷ {m} = {x} days."],
        ["Arbeitsmenge = Arbeiter · Tage = {n} · {d} = {=n*d} Arbeitertage.", "Arbeiterzahl und Tage sind umgekehrt proportional.", "{=n*d} ÷ {m} = {x} Tage."]), { unit: GUN }),
    // Kurgular: kaç gün, kaç işçi, işçi eklenince, makine üretimi, işçi ayrılınca
    scenarios: [
      {},
      K({ n: { min: 3, max: 12 }, d: { min: 4, max: 30 }, e: { min: 2, max: 20 }, x: "n * d / e", d1: "n * e / d", d2: "n + d - e", d3: "n * d", d4: "n * d / e - n" }, ["round(n * d / e) == n * d / e", "e < d"],
        T("{n} işçinin {d} günde bitirdiği bir işin {e} günde bitmesi isteniyor (şekil). Aynı hızda çalışan kaç işçi gerekir?",
          "A job takes {n} workers {d} days. It must be finished in {e} days (figure). How many workers at the same rate are needed?",
          "{n} Arbeiter brauchen {d} Tage für eine Arbeit. Sie soll in {e} Tagen fertig sein (Abbildung). Wie viele gleich schnelle Arbeiter braucht man?"),
        S(["İş = {n} · {d} = {=n*d} işçi-gün.", "{e} günde bitmesi için işçi sayısı = iş ÷ gün.", "{=n*d} ÷ {e} = {x} işçi."],
          ["Work = {n} · {d} = {=n*d} worker-days.", "To finish in {e} days, workers = work ÷ days.", "{=n*d} ÷ {e} = {x} workers."],
          ["Arbeit = {n} · {d} = {=n*d} Arbeitertage.", "Für {e} Tage: Arbeiter = Arbeit ÷ Tage.", "{=n*d} ÷ {e} = {x} Arbeiter."])),
      K({ n: { min: 3, max: 12 }, d: { min: 6, max: 30 }, k: { min: 1, max: 10 }, j: { min: 1, max: 8 }, x: "n * (d - k) / (n + j)", d1: "d - k", d2: "n * d / (n + j)", d3: "n * (d - k) / (n + j) + k", d4: "(d - k) * j / n" }, ["k < d", "round(n * (d - k) / (n + j)) == n * (d - k) / (n + j)"],
        T("{n} işçi bir işi {d} günde bitirecektir. {k} gün çalıştıktan sonra ekibe aynı hızda çalışan {j} işçi daha katılıyor (şekil). Kalan iş kaç günde biter?",
          "{n} workers would finish a job in {d} days. After {k} days, {j} more workers with the same rate join (figure). In how many days is the rest of the job done?",
          "{n} Arbeiter würden eine Arbeit in {d} Tagen erledigen. Nach {k} Tagen kommen {j} gleich schnelle Arbeiter dazu (Abbildung). In wie vielen Tagen ist der Rest erledigt?"),
        S(["Toplam iş {=n*d} işçi-gün; {k} günde {=n*k} işçi-gün yapıldı.", "Kalan iş: {=n*(d-k)} işçi-gün; şimdi {=n+j} işçi var.", "{=n*(d-k)} ÷ {=n+j} = {x} gün."],
          ["Total work {=n*d} worker-days; {=n*k} done in {k} days.", "Remaining: {=n*(d-k)} worker-days; now there are {=n+j} workers.", "{=n*(d-k)} ÷ {=n+j} = {x} days."],
          ["Gesamtarbeit {=n*d} Arbeitertage; in {k} Tagen {=n*k} erledigt.", "Rest: {=n*(d-k)} Arbeitertage; jetzt {=n+j} Arbeiter.", "{=n*(d-k)} ÷ {=n+j} = {x} Tage."]), { unit: GUN, level: 2 }),
      K({ mm: { min: 2, max: 8 }, h: { min: 2, max: 8 }, P: { min: 20, max: 200 }, q: { min: 2, max: 10 }, rr: { min: 2, max: 10 }, x: "P * q * rr / (mm * h)", d1: "P * q / mm", d2: "P * rr / h", d3: "P * mm * h / (q * rr)", d4: "P + q * rr" }, ["round(P * q * rr / (mm * h)) == P * q * rr / (mm * h)", "q != mm", "rr != h", "P % 10 == 0"],
        T("Şekildeki {mm} özdeş makine {h} saatte {P} ürün üretiyor. Aynı makinelerden {q} tanesi {rr} saatte kaç ürün üretir?",
          "The {mm} identical machines shown make {P} items in {h} hours. How many items do {q} of these machines make in {rr} hours?",
          "Die {mm} abgebildeten gleichen Maschinen stellen in {h} Stunden {P} Stück her. Wie viele Stück stellen {q} dieser Maschinen in {rr} Stunden her?"),
        S(["Bir makine bir saatte {P} ÷ ({mm} · {h}) = {=P/(mm*h)} ürün üretir.", "{q} makine {rr} saatte {q} · {rr} = {=q*rr} makine-saat çalışır.", "Üretim = {=P/(mm*h)} · {=q*rr} = {x}."],
          ["One machine makes {P} ÷ ({mm} · {h}) = {=P/(mm*h)} items per hour.", "{q} machines for {rr} hours give {q} · {rr} = {=q*rr} machine-hours.", "Output = {=P/(mm*h)} · {=q*rr} = {x}."],
          ["Eine Maschine schafft {P} ÷ ({mm} · {h}) = {=P/(mm*h)} Stück pro Stunde.", "{q} Maschinen in {rr} Stunden: {q} · {rr} = {=q*rr} Maschinenstunden.", "Produktion = {=P/(mm*h)} · {=q*rr} = {x}."]), { level: 2 }),
      K({ n: { min: 4, max: 12 }, d: { min: 6, max: 30 }, k: { min: 1, max: 10 }, j: { min: 1, max: 3 }, x: "n * (d - k) / (n - j)", d1: "d - k", d2: "n * d / (n - j)", d3: "n * (d - k) / (n - j) + k", d4: "(d - k) * (n - j) / n" }, ["k < d", "j < n", "round(n * (d - k) / (n - j)) == n * (d - k) / (n - j)"],
        T("{n} işçinin {d} günde bitireceği bir işte {k} gün sonra {j} işçi ekipten ayrılıyor (şekil). Kalan işçiler işin geri kalanını kaç günde bitirir?",
          "{n} workers would finish a job in {d} days. After {k} days, {j} workers leave the team (figure). In how many days do the others finish the rest?",
          "{n} Arbeiter würden eine Arbeit in {d} Tagen erledigen. Nach {k} Tagen verlassen {j} Arbeiter das Team (Abbildung). In wie vielen Tagen erledigen die übrigen den Rest?"),
        S(["Kalan iş: {n} · ({d} − {k}) = {=n*(d-k)} işçi-gün.", "Kalan işçi sayısı: {n} − {j} = {=n-j}.", "{=n*(d-k)} ÷ {=n-j} = {x} gün."],
          ["Remaining work: {n} · ({d} − {k}) = {=n*(d-k)} worker-days.", "Workers left: {n} − {j} = {=n-j}.", "{=n*(d-k)} ÷ {=n-j} = {x} days."],
          ["Restarbeit: {n} · ({d} − {k}) = {=n*(d-k)} Arbeitertage.", "Verbleibende Arbeiter: {n} − {j} = {=n-j}.", "{=n*(d-k)} ÷ {=n-j} = {x} Tage."]), { unit: GUN, level: 2 }),
    ],
  });
})();
