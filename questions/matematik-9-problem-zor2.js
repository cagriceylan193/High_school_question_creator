// MATEMATİK · 9. sınıf, sayı ve oran problemleri (şekilli, iki adım): hareket, oran-karışım ve iki planı
// karşılaştıran açık uçlu modeller (#306). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-problem-zor2.js olayları adım adım
// işleterek ve bilinmeyeni deneyerek bağımsız hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, answer, text, solution, ...(extra || {}) });
  const kismi = (...t) => [{ points: 1, text: L3(...t) }];
  const metin = (text, model, rubrik) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubrik.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const giris = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, topic: "mat-problemler", celdiriciIsaret: true, ...t }));

  // ---------- 4) Hareket (iki adım) ----------
  const tren = (f, s, x, y, w, yon) => {
    s.add(f.rect(x, y, w, 18, "obj", 3));
    for (let i = 0; i < 4; i++) s.add(f.rect(x + 8 + (i * (w - 16)) / 4, y + 4, (w - 16) / 4 - 6, 8, "liq"));
    for (const p of [0.14, 0.34, 0.66, 0.86]) s.add(f.circle(x + p * w, y + 20, 4, "dot"));
    s.add(f.arrow(yon > 0 ? x + w + 4 : x - 4, y + 9, yon > 0 ? x + w + 30 : x - 30, y + 9, "acc", 8));
  };
  SEKIL["mat-9-hareket-zor"] = [
    (v, f) => {
      const s = f.svg(320, 150);
      tren(f, s, 40, 36, 100, 1); tren(f, s, 180, 96, 100, -1);
      s.add(f.line(14, 62, 306, 62, "thin"), f.line(14, 122, 306, 122, "thin"));
      s.add(f.text(90, 20, f.n(v.u1) + " km/h", { size: 12 }), f.text(232, 138, f.n(v.u2) + " km/h", { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 120);
      s.add(f.line(24, 66, 296, 66, "track"), f.dot(24, 66, 4), f.dot(160, 66, 4), f.dot(296, 66, 4));
      s.add(f.car(44, 62, 40), f.text(92, 16, f.n(v.v1) + " km/h", { size: 12 }), f.text(228, 16, f.n(v.v2) + " km/h", { size: 12 }));
      s.add(f.text(92, 88, L(f, "ilk yarı", "first half", "1. Hälfte"), { size: 12 }), f.text(228, 88, L(f, "ikinci yarı", "second half", "2. Hälfte"), { size: 12 }));
      s.add(f.text(160, 110, L(f, "Toplam süre: ", "Total time: ", "Gesamtzeit: ") + f.n(v.tt) + L(f, " saat", " h", " h"), { size: 12, cls: "b" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 150);
      s.add(f.rect(10, 30, 300, 90, "liq"), f.line(10, 30, 310, 30), f.line(10, 120, 310, 120));
      s.add(f.poly([[56, 70], [116, 70], [104, 90], [68, 90]], "obj"), f.line(86, 70, 86, 48), f.poly([[86, 48], [106, 62], [86, 62]], "obj"));
      s.add(f.arrow(146, 76, 216, 76, "acc", 9), et(f, 182, 60, L(f, "akıntı", "current", "Strömung")));
      s.add(f.circle(262, 98, 6, "liq2"), f.circle(262, 98, 6, "ln"), et(f, 262, 80, L(f, "kütük", "log", "Stamm")));
      s.add(f.dimH(24, 296, 136, f.n(v.D) + " km", false));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 130);
      s.add(f.line(20, 74, 300, 74, "track"), f.dot(20, 74, 4), f.dot(300, 74, 4));
      s.add(f.car(34, 70, 36, "A"), f.car(84, 70, 36, "B"));
      s.add(f.dimH(20, 300, 98, f.n(v.R) + " km", true), f.text(160, 14, "A: " + f.n(v.v1) + " km/h, B: " + f.n(v.v2) + " km/h", { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 140);
      s.add(f.rect(70, 86, 210, 10, "obj"), f.line(90, 96, 90, 126), f.line(175, 96, 175, 126), f.line(260, 96, 260, 126), f.rect(0, 124, 320, 8, "liq"));
      s.add(f.rect(10, 62, 70, 20, "obj", 3), f.arrow(84, 72, 116, 72, "acc", 8), f.line(36, 24, 36, 58, "thin"), f.circle(36, 20, 5, "obj"));
      s.add(f.dimH(70, 280, 46, f.n(v.P) + " m", false), et(f, 40, 36, L(f, "direk", "pole", "Mast"), { a: "start" }));
      return s;
    },
  ];
  add({
    id: "mat-9-hareket-zor", level: 3,
    ...K({ u1: { values: [72, 90, 108, 126, 144] }, u2: { values: [36, 54, 72, 90, 108] }, t1: { min: 4, max: 20 },
      yol: "(u1 + u2) * 5 / 18 * t1", x: "t1 * (u1 + u2) / (u1 - u2)", d1: "t1 * (u1 + u2) / u1", d2: "t1 * (u1 - u2) / (u1 + u2)", d3: "t1 * (u1 + u2) / u2", d4: "t1" },
    ["u1 > u2", "x == floor(x)", "x <= 240", "yol == floor(yol)", "yol >= 150", "yol <= 900"], "s",
    T("Paralel raylarda saatte {u1} km ve {u2} km sabit hızlarla giden iki tren zıt yönlerde birbirini {t1} saniyede tamamen geçiyor (şekil). Aynı iki tren aynı yönde giderken hızlı olanın yavaş olanı tamamen geçmesi kaç saniye sürer?",
      "Two trains on parallel tracks run at constant speeds of {u1} km/h and {u2} km/h. In opposite directions they pass each other completely in {t1} seconds (figure). How many seconds does the faster train need to pass the slower one completely when both run in the same direction?",
      "Zwei Züge fahren auf parallelen Gleisen mit konstant {u1} km/h und {u2} km/h. In entgegengesetzter Richtung sind sie in {t1} Sekunden vollständig aneinander vorbei (Abbildung). Wie viele Sekunden braucht der schnellere Zug, um den langsameren in gleicher Fahrtrichtung vollständig zu überholen?"),
    T(["Zıt yönde bağıl hız {u1} + {u2} = {=u1+u2} km/h = {=(u1+u2)*5/18} m/s; iki trenin boyları toplamı {=(u1+u2)*5/18} · {t1} = {yol} m.", "Aynı yönde bağıl hız {u1} − {u2} = {=u1-u2} km/h = {=(u1-u2)*5/18} m/s.", "Süre = {yol} / {=(u1-u2)*5/18} = {x} s."],
      ["Opposite directions: relative speed {u1} + {u2} = {=u1+u2} km/h = {=(u1+u2)*5/18} m/s; the two lengths together are {=(u1+u2)*5/18} · {t1} = {yol} m.", "Same direction: relative speed {u1} − {u2} = {=u1-u2} km/h = {=(u1-u2)*5/18} m/s.", "Time = {yol} / {=(u1-u2)*5/18} = {x} s."],
      ["Entgegengesetzt: Relativgeschwindigkeit {u1} + {u2} = {=u1+u2} km/h = {=(u1+u2)*5/18} m/s; beide Zuglängen zusammen {=(u1+u2)*5/18} · {t1} = {yol} m.", "Gleiche Richtung: {u1} − {u2} = {=u1-u2} km/h = {=(u1-u2)*5/18} m/s.", "Zeit = {yol} / {=(u1-u2)*5/18} = {x} s."])),
    // Kurgular: iki tren, yolun iki yarısında farklı hız, akıntıda kütük, yetişme sonrası kalan yol, köprü ve direk
    scenarios: [
      {},
      K({ v1: { values: [40, 50, 60, 80] }, v2: { values: [60, 90, 100, 120] }, h1: { min: 1, max: 4 }, h2: "v1 * h1 / v2", tt: "h1 + h2",
        x: "2 * v1 * h1", d1: "(v1 + v2) / 2 * tt", d2: "v1 * h1", d3: "v1 * tt", d4: "v2 * tt" }, ["v2 > v1", "h2 == floor(10 * h2) / 10"], "km",
        T("Bir araç bir yolun ilk yarısını saatte {v1} km, ikinci yarısını saatte {v2} km sabit hızla gidiyor. Yolculuk toplam {tt} saat sürmüştür (şekil). Yolun tamamı kaç km'dir?",
          "A car drives the first half of a road at a constant {v1} km/h and the second half at {v2} km/h. The whole trip takes {tt} hours (figure). How long is the whole road, in km?",
          "Ein Auto fährt die erste Hälfte einer Strecke mit konstant {v1} km/h und die zweite mit {v2} km/h. Die ganze Fahrt dauert {tt} Stunden (Abbildung). Wie lang ist die ganze Strecke in km?"),
        T(["Yolun yarısı d km olsun: d/{v1} + d/{v2} = {tt}.", "d = {=v1*h1} km.", "Yolun tamamı 2d = {x} km. (Hızların ortalaması {=(v1+v2)/2} km/h kullanılamaz.)"],
          ["Let half the road be d km: d/{v1} + d/{v2} = {tt}.", "d = {=v1*h1} km.", "Whole road 2d = {x} km. (The mean speed {=(v1+v2)/2} km/h may not be used.)"],
          ["Die halbe Strecke sei d km: d/{v1} + d/{v2} = {tt}.", "d = {=v1*h1} km.", "Ganze Strecke 2d = {x} km. (Der Mittelwert {=(v1+v2)/2} km/h darf nicht benutzt werden.)"])),
      K({ t1: { min: 1, max: 6 }, dt: { min: 1, max: 6 }, k: { min: 1, max: 5 }, t2: "t1 + dt", D: "k * t1 * t2", c: "(D / t1 - D / t2) / 2",
        x: "D / c", d1: "t1 + t2", d2: "(t1 + t2) / 2", d3: "D / (2 * c)", d4: "2 * D / (D / t1 + D / t2)" }, ["D <= 180", "D >= 12", "x == floor(x)", "c >= 1", "D / t2 - c >= 3"], "saat",
        T("Bir motorlu tekne, aralarında {D} km bulunan iki iskele arasında akıntı yönünde {t1} saatte, akıntıya karşı {t2} saatte gidiyor. Teknenin durgun sudaki hızı ve akıntı hızı sabittir. Akıntıya bırakılan bir kütük (şekil) aynı mesafeyi kaç saatte alır?",
          "A motorboat covers the {D} km between two piers in {t1} hours downstream and {t2} hours upstream. Its speed in still water and the speed of the current are constant. How many hours does a log drifting with the current (figure) need for the same distance?",
          "Ein Motorboot braucht für die {D} km zwischen zwei Anlegern stromabwärts {t1} Stunden und stromaufwärts {t2} Stunden. Eigengeschwindigkeit und Strömung sind konstant. Wie viele Stunden braucht ein mit der Strömung treibender Stamm (Abbildung) für dieselbe Strecke?"),
        T(["Akıntı yönünde hız {D}/{t1} = {=D/t1}, karşı yönde {D}/{t2} = {=D/t2} km/h.", "Akıntı hızı ({=D/t1} − {=D/t2}) / 2 = {=c} km/h.", "Kütük akıntıyla gider: {D} / {=c} = {x} saat."],
          ["Downstream speed {D}/{t1} = {=D/t1}, upstream {D}/{t2} = {=D/t2} km/h.", "Current: ({=D/t1} − {=D/t2}) / 2 = {=c} km/h.", "The log moves with the current: {D} / {=c} = {x} h."],
          ["Stromabwärts {D}/{t1} = {=D/t1}, stromaufwärts {D}/{t2} = {=D/t2} km/h.", "Strömung: ({=D/t1} − {=D/t2}) / 2 = {=c} km/h.", "Der Stamm treibt mit der Strömung: {D} / {=c} = {x} h."])),
      K({ v1: { values: [40, 50, 60] }, v2: { values: [60, 80, 90, 100, 120] }, t0: { values: [0.5, 1, 1.5] }, rem: { min: 60, max: 240, step: 20 }, d: "v1 * v2 * t0 / (v2 - v1)", R: "d + rem",
        x: "60 * rem * (1 / v1 - 1 / v2)", d1: "60 * t0", d2: "60 * R * (1 / v1 - 1 / v2)", d3: "60 * rem / v2", d4: "60 * rem / v1" }, ["v2 > v1", "d == floor(d)", "x == floor(x)", "R <= 600"], "dakika",
        T("A aracı saatte {v1} km sabit hızla {R} km uzaktaki bir kente doğru yola çıkıyor. {t0} saat sonra B aracı aynı noktadan aynı yönde saatte {v2} km sabit hızla yola çıkıyor (şekil). B aracı kente A aracından kaç dakika önce varır?",
          "Car A sets off at a constant {v1} km/h towards a town {R} km away. {t0} hours later car B leaves the same point in the same direction at a constant {v2} km/h (figure). How many minutes before car A does car B reach the town?",
          "Auto A fährt mit konstant {v1} km/h zu einer {R} km entfernten Stadt. {t0} Stunden später startet Auto B am selben Punkt in dieselbe Richtung mit konstant {v2} km/h (Abbildung). Wie viele Minuten vor Auto A kommt Auto B in der Stadt an?"),
        T(["B, A'yı {v1} · {t0} / ({v2} − {v1}) = {=d/v2} saatte, yani {d} km'de yakalar.", "Kalan yol {R} − {d} = {rem} km.", "Fark: 60 · ({rem}/{v1} − {rem}/{v2}) = {x} dakika."],
          ["B catches A after {v1} · {t0} / ({v2} − {v1}) = {=d/v2} hours, at {d} km.", "Remaining road {R} − {d} = {rem} km.", "Difference: 60 · ({rem}/{v1} − {rem}/{v2}) = {x} minutes."],
          ["B holt A nach {v1} · {t0} / ({v2} − {v1}) = {=d/v2} Stunden bei {d} km ein.", "Restweg {R} − {d} = {rem} km.", "Unterschied: 60 · ({rem}/{v1} − {rem}/{v2}) = {x} Minuten."])),
      K({ v: { values: [10, 15, 20, 25, 30] }, t1: { min: 4, max: 14 }, dt: { min: 8, max: 40 }, t2: "t1 + dt", P: "v * dt", x: "v * t1", d1: "P * t1 / t2", d2: "v * t2", d3: "P - v * t1", d4: "v" }, ["x >= 90", "x <= 420", "P >= 150", "P <= 900", "P > x", "d1 == floor(d1)"], "m",
        T("Sabit hızla giden bir tren, yol kenarındaki bir direğin önünden {t1} saniyede, {P} m uzunluğundaki bir köprüden ise (ilk vagonun köprüye girişinden son vagonun çıkışına kadar) {t2} saniyede geçiyor (şekil). Trenin uzunluğu kaç metredir?",
          "A train moving at constant speed passes a pole in {t1} seconds and a bridge {P} m long (from the front entering to the rear leaving) in {t2} seconds (figure). How long is the train, in metres?",
          "Ein Zug mit konstanter Geschwindigkeit fährt in {t1} Sekunden an einem Mast vorbei und in {t2} Sekunden über eine {P} m lange Brücke (von der Einfahrt der Spitze bis zur Ausfahrt des Endes, Abbildung). Wie lang ist der Zug in Metern?"),
        T(["Köprüde fazladan {P} m yol, {t2} − {t1} = {=t2-t1} saniyede alınır.", "Hız {P} / {=t2-t1} = {v} m/s.", "Trenin boyu = {v} · {t1} = {x} m."],
          ["The extra {P} m on the bridge take {t2} − {t1} = {=t2-t1} seconds.", "Speed {P} / {=t2-t1} = {v} m/s.", "Train length = {v} · {t1} = {x} m."],
          ["Die zusätzlichen {P} m dauern {t2} − {t1} = {=t2-t1} Sekunden.", "Geschwindigkeit {P} / {=t2-t1} = {v} m/s.", "Zuglänge = {v} · {t1} = {x} m."])),
    ],
  });

  // ---------- 5) Oran ve karışım (iki adım) ----------
  const kulce = (f, s, x, y, ust, alt) => {
    s.add(f.poly([[x + 14, y], [x + 70, y], [x + 84, y + 34], [x, y + 34]], "liq2"), f.poly([[x + 14, y], [x + 70, y], [x + 84, y + 34], [x, y + 34]], "ln"));
    s.add(f.text(x + 42, y + 18, ust, { size: 13, cls: "b" }), f.text(x + 42, y + 50, alt, { size: 12 }));
  };
  SEKIL["mat-9-oran-karisim-zor"] = [
    (v, f) => {
      const s = f.svg(320, 180);
      kulce(f, s, 16, 14, "%" + f.n(v.p), "A"); kulce(f, s, 122, 14, "%" + f.n(v.q), "B");
      s.add(f.arrow(58, 90, 138, 120, "ln", 8), f.arrow(164, 90, 170, 116, "ln", 8));
      kulce(f, s, 130, 122, "%" + f.n(v.r), f.n(v.M) + " kg");
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 140);
      s.add(f.table(20, 16, [140, 70, 70], 28, [
        [L(f, "Sermaye (bin TL)", "Capital (k TL)", "Kapital (Tsd.)"), "1", "2"],
        ["Ali", f.n(v.a), f.n(v.a + v.e)],
        ["Bora", f.n(v.b), f.n(v.b)],
        ["Ceren", f.n(v.c), f.n(v.c)],
      ]));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 140);
      [[20, L(f, "Maliyet", "Cost", "Kosten"), "?"], [118, "+%" + f.n(v.a), L(f, "etiket", "tag", "Preis")], [216, "−%" + f.n(v.b), L(f, "satış", "sale", "Verkauf")]].forEach(([x, u, a]) => {
        s.add(f.poly([[x, 56], [x + 16, 36], [x + 84, 36], [x + 84, 84], [x + 16, 84]], "obj"), f.circle(x + 16, 60, 3, "ln"), f.text(x + 52, 52, u, { size: 12, cls: "b" }), f.text(x + 52, 70, a, { size: 12 }));
      });
      s.add(f.text(160, 118, L(f, "Kâr: ", "Profit: ", "Gewinn: ") + f.n(v.g) + " TL", { size: 13, cls: "b" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 160);
      const cube = (x, y, w, pct, cls) => { s.add(f.rect(x, y, w, w, "obj", 8), f.rect(x + 3, y + w - (w - 6) * pct / 100 - 3, w - 6, (w - 6) * pct / 100, cls, 5)); };
      cube(40, 34, 84, v.w, "liq"); cube(200, 34, 84, v.dd, "liq");
      s.add(f.arrow(136, 76, 188, 76, "ln", 9), et(f, 82, 138, L(f, "su %", "water %", "Wasser %") + f.n(v.w)), et(f, 242, 138, L(f, "su %", "water %", "Wasser %") + f.n(v.dd)));
      s.add(f.text(82, 18, L(f, "yaş", "fresh", "frisch"), { size: 12 }), f.text(242, 18, L(f, "kuru: ", "dried: ", "getrocknet: ") + f.n(v.N) + " kg", { size: 12, cls: "b" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 190), H = 130, h = H / v.k, yb = 160;
      const biblo = (x, hh) => s.add(f.rect(x - hh * 0.16, yb - hh * 0.62, hh * 0.32, hh * 0.62, "obj"), f.circle(x, yb - hh * 0.8, hh * 0.19, "obj"));
      biblo(100, Math.max(h, 8)); biblo(230, H);
      s.add(f.line(20, yb, 300, yb, "ln thick"));
      s.add(f.text(100, yb + 18, L(f, "maket", "model", "Modell"), { size: 12 }), f.text(230, yb + 18, L(f, "heykel", "statue", "Statue"), { size: 12 }));
      s.add(f.text(160, 14, L(f, "Ölçek 1 : ", "Scale 1 : ", "Maßstab 1 : ") + f.n(v.k), { size: 13, cls: "b" }));
      return s;
    },
  ];
  add({
    id: "mat-9-oran-karisim-zor", level: 3,
    ...K({ p: { values: [20, 30, 40, 50] }, q: { values: [60, 70, 80, 90] }, mA: { min: 4, max: 30, step: 2 }, mB: { min: 4, max: 30, step: 2 },
      M: "mA + mB", r: "(p * mA + q * mB) / M", x: "abs(mA - mB)", d1: "mA", d2: "mB", d3: "M / 2", d4: "M" },
    ["r == floor(r)", "mA != mB", "r > p", "r < q"], "kg",
    T("Bakır oranı %{p} olan A alaşımı ile bakır oranı %{q} olan B alaşımı eritilip karıştırılarak bakır oranı %{r} olan {M} kg alaşım elde ediliyor (şekil). Kullanılan A ve B alaşımlarının kütleleri arasındaki fark kaç kg'dır?",
      "Alloy A with {p}% copper and alloy B with {q}% copper are melted together to give {M} kg of an alloy with {r}% copper (figure). What is the difference, in kg, between the masses of A and B used?",
      "Legierung A mit {p} % Kupfer und Legierung B mit {q} % Kupfer werden zu {M} kg Legierung mit {r} % Kupfer verschmolzen (Abbildung). Wie groß ist der Unterschied der eingesetzten Massen von A und B in kg?"),
    T(["A'dan a kg alınırsa B'den {M} − a kg alınır: {p}a + {q}({M} − a) = {r} · {M}.", "a = {mA} kg, B = {mB} kg.", "Fark: {=max(mA,mB)} − {=min(mA,mB)} = {x} kg."],
      ["With a kg of A, {M} − a kg of B are used: {p}a + {q}({M} − a) = {r} · {M}.", "a = {mA} kg, B = {mB} kg.", "Difference: {=max(mA,mB)} − {=min(mA,mB)} = {x} kg."],
      ["Mit a kg von A braucht man {M} − a kg von B: {p}a + {q}({M} − a) = {r} · {M}.", "a = {mA} kg, B = {mB} kg.", "Unterschied: {=max(mA,mB)} − {=min(mA,mB)} = {x} kg."])),
    // Kurgular: iki alaşım, sermaye artınca kâr payı, zam-indirim sonrası satış fiyatı, meyve kurutma, ölçekli heykel boyama
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 8 }, c: { min: 2, max: 8 }, e: { min: 2, max: 8, step: 2 }, T0: { values: [12, 18, 24, 30, 36, 45, 60, 72, 90] }, K: "T0 * 1000", S: "a + b + c", S2: "S + e",
        x: "K * b / S - K * b / S2", d1: "K * b / S2", d2: "K * b / S", d3: "K * e / S2", d4: "K / S - K / S2" },
        ["K * b / S == floor(K * b / S)", "K * b / S2 == floor(K * b / S2)", "K * e / S2 == floor(K * e / S2)", "K / S == floor(K / S)", "K / S2 == floor(K / S2)", "b != c", "x >= 500"], "TL",
        T("Üç ortak bir işe sermayeleriyle katılmış ve kârı sermaye oranında paylaşmaktadır (tablo, 1. dönem). İkinci dönemde yalnız Ali sermayesini artırmıştır. Her iki dönemde de toplam kâr {K} TL olduğuna göre Bora'nın payı ikinci dönemde kaç TL azalmıştır?",
          "Three partners share profit in proportion to their capital (table, period 1). In period 2 only Ali raises his capital. The total profit is {K} TL in both periods. By how many TL does Bora's share fall in period 2?",
          "Drei Partner teilen den Gewinn im Verhältnis ihres Kapitals (Tabelle, Zeitraum 1). Im 2. Zeitraum erhöht nur Ali sein Kapital. Der Gesamtgewinn beträgt in beiden Zeiträumen {K} TL. Um wie viele TL sinkt Boras Anteil im 2. Zeitraum?"),
        T(["1. dönem: toplam sermaye {S} bin; Bora {K} · {b}/{S} = {=K*b/S} TL alır.", "2. dönem: toplam {S2} bin; Bora {K} · {b}/{S2} = {=K*b/S2} TL alır.", "Azalış: {=K*b/S} − {=K*b/S2} = {x} TL."],
          ["Period 1: total capital {S} thousand; Bora gets {K} · {b}/{S} = {=K*b/S} TL.", "Period 2: total {S2} thousand; Bora gets {K} · {b}/{S2} = {=K*b/S2} TL.", "Decrease: {=K*b/S} − {=K*b/S2} = {x} TL."],
          ["Zeitraum 1: Gesamtkapital {S} Tsd.; Bora erhält {K} · {b}/{S} = {=K*b/S} TL.", "Zeitraum 2: gesamt {S2} Tsd.; Bora erhält {K} · {b}/{S2} = {=K*b/S2} TL.", "Rückgang: {=K*b/S} − {=K*b/S2} = {x} TL."])),
      K({ a: { values: [25, 40, 50, 60, 80] }, b: { values: [10, 20, 25] }, C: { min: 200, max: 1200, step: 100 }, k: "(1 + a / 100) * (1 - b / 100)", g: "C * (k - 1)",
        x: "C + g", d1: "C", d2: "C * (1 + a / 100)", d3: "g / ((a - b) / 100)", d4: "C * (1 - b / 100)" },
        ["k > 1", "abs(g - round(g)) < 0.000001", "abs(x - round(x)) < 0.000001", "abs(d3 - round(d3)) < 0.000001", "a > b"], "TL",
        T("Bir mağaza bir ürünün maliyet fiyatına %{a} ekleyerek etiket fiyatını belirliyor; sonra etiket fiyatından %{b} indirim yapıyor (şekil). Bu satıştan {g} TL kâr ettiğine göre ürünün satış fiyatı kaç TL'dir?",
          "A shop adds {a}% to the cost price of an item to set the tag price, then gives a {b}% discount on the tag price (figure). The sale brings a profit of {g} TL. What is the selling price in TL?",
          "Ein Geschäft schlägt auf den Einkaufspreis {a} % auf und erhält den Listenpreis; darauf gibt es {b} % Rabatt (Abbildung). Der Verkauf bringt {g} TL Gewinn. Wie hoch ist der Verkaufspreis in TL?"),
        T(["Maliyet C olsun: satış = C · {=1+a/100} · {=1-b/100} = {=(1+a/100)*(1-b/100)} C.", "Kâr {=(1+a/100)*(1-b/100)-1} C = {g} ⇒ C = {C} TL.", "Satış fiyatı {C} + {g} = {x} TL."],
          ["Let the cost be C: selling price = C · {=1+a/100} · {=1-b/100} = {=(1+a/100)*(1-b/100)} C.", "Profit {=(1+a/100)*(1-b/100)-1} C = {g} ⇒ C = {C} TL.", "Selling price {C} + {g} = {x} TL."],
          ["Einkaufspreis C: Verkaufspreis = C · {=1+a/100} · {=1-b/100} = {=(1+a/100)*(1-b/100)} C.", "Gewinn {=(1+a/100)*(1-b/100)-1} C = {g} ⇒ C = {C} TL.", "Verkaufspreis {C} + {g} = {x} TL."])),
      K({ w: { values: [80, 84, 85, 88, 90, 92] }, dd: { values: [10, 12, 16, 20, 25] }, N: { min: 3, max: 40 }, y: "N * (100 - dd) / (100 - w)",
        x: "y - N", d1: "y", d2: "N * w / 100", d3: "N * (w - dd) / 100", d4: "N * (100 - dd) / 100" }, ["y == floor(y)", "y <= 300", "x >= 4"], "kg",
        T("Kütlesinin %{w} kadarı su olan taze bir meyve kurutulunca su oranı %{dd} oluyor (şekil). {N} kg kurutulmuş meyve elde etmek için kurutma sırasında kaç kg su buharlaştırılmalıdır?",
          "A fresh fruit whose mass is {w}% water is dried until the water content is {dd}% (figure). How many kg of water must evaporate to obtain {N} kg of dried fruit?",
          "Eine frische Frucht mit {w} % Wasseranteil wird getrocknet, bis der Wasseranteil {dd} % beträgt (Abbildung). Wie viele kg Wasser müssen verdunsten, damit {N} kg Trockenobst entstehen?"),
        T(["Kuru madde değişmez: {N} kg kuru meyvede %{=100-dd}, yani {=N*(100-dd)/100} kg kuru madde vardır.", "Taze meyvede kuru madde %{=100-w}; taze kütle {=N*(100-dd)/100} / {=(100-w)/100} = {y} kg.", "Buharlaşan su {y} − {N} = {x} kg."],
          ["The dry matter is unchanged: {N} kg of dried fruit contain {=100-dd}%, i.e. {=N*(100-dd)/100} kg.", "Fresh fruit is {=100-w}% dry matter, so its mass is {=N*(100-dd)/100} / {=(100-w)/100} = {y} kg.", "Water lost: {y} − {N} = {x} kg."],
          ["Die Trockenmasse bleibt gleich: {N} kg Trockenobst enthalten {=100-dd} %, also {=N*(100-dd)/100} kg.", "Frisches Obst hat {=100-w} % Trockenmasse, Masse {=N*(100-dd)/100} / {=(100-w)/100} = {y} kg.", "Verdunstet: {y} − {N} = {x} kg."])),
      K({ k: { values: [5, 8, 10, 12, 15, 20] }, g: { min: 12, max: 60, step: 4 }, c: { values: [2, 5, 10] }, m: "g * k * k / 1000", x: "ceil(m / c)",
        d1: "ceil(g * k / 1000 / c)", d2: "ceil(m)", d3: "ceil(g * k * k * k / 1000 / c)", d4: "ceil(g * k * k / 100 / c)" }, ["abs(m / c - round(m / c)) > 0.02", "x >= 2", "x <= 20"], "kutu",
        T("Bir heykelin 1:{k} ölçekli maketinin yüzeyi {g} g boya ile boyanmıştır. Gerçek heykel aynı kalınlıkta boyanacaktır (şekil). Boya {c} kg'lık kutularla satıldığına göre en az kaç kutu alınmalıdır?",
          "The surface of a 1:{k} scale model of a statue was painted with {g} g of paint. The real statue is to be painted with the same thickness (figure). Paint is sold in {c} kg tins. What is the least number of tins needed?",
          "Die Oberfläche eines Modells einer Statue im Maßstab 1:{k} wurde mit {g} g Farbe gestrichen. Die echte Statue soll gleich dick gestrichen werden (Abbildung). Die Farbe gibt es in {c}-kg-Dosen. Wie viele Dosen braucht man mindestens?"),
        T(["Boya miktarı yüzey alanıyla orantılıdır; alan {k}<sup>2</sup> = {=k*k} katına çıkar.", "Gereken boya {g} · {=k*k} = {=g*k*k} g = {=m} kg.", "{=m} / {c} = {=round(m/c,2)} olduğundan en az {x} kutu gerekir."],
          ["Paint is proportional to surface area, which grows {k}<sup>2</sup> = {=k*k} times.", "Paint needed {g} · {=k*k} = {=g*k*k} g = {=m} kg.", "{=m} / {c} = {=round(m/c,2)}, so at least {x} tins."],
          ["Die Farbmenge ist zur Oberfläche proportional; sie wächst auf das {k}<sup>2</sup> = {=k*k}-Fache.", "Nötig {g} · {=k*k} = {=g*k*k} g = {=m} kg.", "{=m} / {c} = {=round(m/c,2)}, also mindestens {x} Dosen."])),
    ],
  });

  // ---------- 6) Açık uçlu: iki doğrusal modeli karşılaştırma ----------
  const arabaVars = { b: { values: [3, 3.5, 4] }, el: { values: [0.8, 1, 1.2, 1.5] }, q: { values: [60, 80, 100, 120, 150] }, Y: { values: [15, 20, 25, 30] }, F: "q * (b - el) * 1000", eq: "q * 1000" };
  const arabaParts = [
    num(1, "F + el * 100000", T("Elektrikli aracın fiyat farkı ile birlikte 100.000 km'de ödeyeceği toplam tutar kaç TL'dir?", "What is the total cost in TL of the electric car's price difference plus 100,000 km of driving?", "Wie hoch sind Preisaufschlag und Stromkosten für 100.000 km beim Elektroauto zusammen (in TL)?"),
      T("{F} + {el} · 100000 = {=F+el*100000} TL.", "{F} + {el} · 100000 = {=F+el*100000} TL.", "{F} + {el} · 100000 = {=F+el*100000} TL.")),
    num(1, "(b - el) * 5 * Y * 1000 - F", T("Yılda {Y} bin km gidilirse 5 yıl sonunda elektrikli aracın toplam yakıt tasarrufu fiyat farkını kaç TL aşar?", "With {Y} thousand km a year, by how many TL does the fuel saving over 5 years exceed the price difference?", "Bei {Y} Tsd. km pro Jahr: Um wie viele TL übersteigt die Ersparnis in 5 Jahren den Preisaufschlag?"),
      T("5 yılda {=5*Y*1000} km; tasarruf ({b} − {el}) · {=5*Y*1000} = {=(b-el)*5*Y*1000} TL; {=(b-el)*5*Y*1000} − {F} = {=(b-el)*5*Y*1000-F} TL.", "In 5 years {=5*Y*1000} km; saving ({b} − {el}) · {=5*Y*1000} = {=(b-el)*5*Y*1000} TL; {=(b-el)*5*Y*1000} − {F} = {=(b-el)*5*Y*1000-F} TL.", "In 5 Jahren {=5*Y*1000} km; Ersparnis ({b} − {el}) · {=5*Y*1000} = {=(b-el)*5*Y*1000} TL; {=(b-el)*5*Y*1000} − {F} = {=(b-el)*5*Y*1000-F} TL.")),
    num(2, "eq", T("Kaç km yol gidildiğinde iki aracın toplam tutarları eşit olur?", "After how many km are the total costs of the two cars equal?", "Nach wie vielen km sind die Gesamtkosten beider Autos gleich?"),
      T("{F} + {el}x = {b}x ⇒ x = {F} / ({b} − {el}) = {eq} km.", "{F} + {el}x = {b}x ⇒ x = {F} / ({b} − {el}) = {eq} km.", "{F} + {el}x = {b}x ⇒ x = {F} / ({b} − {el}) = {eq} km."),
      { partial: kismi("İki tutarı eşitleyen denklemi kurma.", "Sets up the equation of the two costs.", "Stellt die Gleichung der beiden Kosten auf.") }),
    metin(["Hangi durumda elektrikli aracı, hangi durumda benzinli aracı seçmek daha ucuzdur? Gerekçenizi yazınız.", "When is the electric car cheaper and when the petrol car? Give your reason.", "Wann ist das Elektroauto günstiger und wann das Benzinauto? Begründe."],
      ["Toplam yol eşitlik uzaklığından azsa benzinli, fazlaysa elektrikli araç daha ucuzdur; çünkü elektriklide başlangıç farkı büyük ama km maliyeti küçüktür.", "Below the break-even distance the petrol car is cheaper, above it the electric one, because the electric car has a higher starting cost but a lower cost per km.", "Unterhalb der Gleichstandsstrecke ist das Benzinauto günstiger, darüber das Elektroauto, weil dieses teurer in der Anschaffung, aber billiger je km ist."],
      [["Eşik uzaklığını kullanarak iki durumu ayırma.", "Separates the two cases at the break-even distance.", "Trennt beide Fälle an der Gleichstandsstrecke."], ["Gerekçeyi sabit fark ve km maliyetiyle açıklama.", "Explains with the fixed difference and cost per km.", "Begründet mit Aufschlag und Kosten je km."]]),
  ];
  const abVars = { S: { values: [60, 80, 100, 120] }, a: { values: [6, 8, 10] }, b: { values: [20, 25, 30] }, k: { min: 3, max: 20 }, th: "S / (b - a)" };
  const abParts = [
    num(1, "S + a * k", T("A paketinde {k} film izleyen bir üye o ay kaç TL öder?", "How many TL does a plan A member pay in a month with {k} films?", "Wie viele TL zahlt ein Mitglied im Tarif A in einem Monat mit {k} Filmen?"),
      T("{S} + {a} · {k} = {=S+a*k} TL.", "{S} + {a} · {k} = {=S+a*k} TL.", "{S} + {a} · {k} = {=S+a*k} TL.")),
    num(1, "b * k", T("B paketinde {k} film izleyen biri o ay kaç TL öder?", "How many TL does a plan B user pay in a month with {k} films?", "Wie viele TL zahlt man im Tarif B in einem Monat mit {k} Filmen?"),
      T("{b} · {k} = {=b*k} TL.", "{b} · {k} = {=b*k} TL.", "{b} · {k} = {=b*k} TL.")),
    num(2, "floor(th) + 1", T("Bir ayda en az kaç film izlenirse A paketi B paketinden daha ucuz olur?", "At least how many films a month make plan A cheaper than plan B?", "Ab wie vielen Filmen im Monat ist Tarif A günstiger als Tarif B?"),
      T("{S} + {a}x &lt; {b}x ⇒ x &gt; {S}/{=b-a} = {=round(th,2)}; en az {=floor(th)+1} film.", "{S} + {a}x &lt; {b}x ⇒ x &gt; {S}/{=b-a} = {=round(th,2)}; at least {=floor(th)+1} films.", "{S} + {a}x &lt; {b}x ⇒ x &gt; {S}/{=b-a} = {=round(th,2)}; also mindestens {=floor(th)+1} Filme."),
      { partial: kismi("Eşitsizliği doğru kurma.", "Sets up the inequality correctly.", "Stellt die Ungleichung richtig auf.") }),
    metin(["Ayda {k} film izleyen biri hangi paketi seçmelidir? Kaç TL tasarruf edeceğini de yazarak gerekçelendiriniz.", "Which plan should someone who watches {k} films a month choose? Justify and state how many TL are saved.", "Welchen Tarif sollte jemand mit {k} Filmen im Monat wählen? Begründe und gib die Ersparnis an."],
      ["A paketi {=S+a*k} TL, B paketi {=b*k} TL tutar. {if:S+a*k<b*k|A paketi seçilmelidir|B paketi seçilmelidir}; tasarruf {=abs(b*k-S-a*k)} TL'dir.", "Plan A costs {=S+a*k} TL and plan B {=b*k} TL. {if:S+a*k<b*k|Plan A should be chosen|Plan B should be chosen}; the saving is {=abs(b*k-S-a*k)} TL.", "Tarif A kostet {=S+a*k} TL, Tarif B {=b*k} TL. {if:S+a*k<b*k|Man sollte Tarif A wählen|Man sollte Tarif B wählen}; die Ersparnis beträgt {=abs(b*k-S-a*k)} TL."],
      [["Doğru paketi seçme.", "Chooses the correct plan.", "Wählt den richtigen Tarif."], ["İki tutarı karşılaştırıp farkı yazma.", "Compares the two amounts and states the difference.", "Vergleicht beide Beträge und nennt die Differenz."]]),
  ];
  const depoVars = { r: { values: [5, 8, 10, 12] }, s: { values: [4, 6, 8, 10] }, tb: { values: [20, 30, 40] }, n: { values: [2, 3, 4] }, B0: { values: [40, 60, 80, 100] }, A0: "B0 + (r + s) * tb", tt: "tb - 5 * n" };
  const depoParts = [
    num(1, "A0 - r * tt", T("Muslukların açılmasından {tt} dakika sonra A deposunda kaç L su kalır?", "How many litres remain in tank A {tt} minutes after the taps are opened?", "Wie viele Liter sind {tt} Minuten nach dem Öffnen der Hähne in Tank A?"),
      T("{A0} − {r} · {tt} = {=A0-r*tt} L.", "{A0} − {r} · {tt} = {=A0-r*tt} L.", "{A0} − {r} · {tt} = {=A0-r*tt} L.")),
    num(1, "B0 + s * tt", T("Aynı anda B deposunda kaç L su olur?", "How many litres are in tank B at the same moment?", "Wie viele Liter sind zur gleichen Zeit in Tank B?"),
      T("{B0} + {s} · {tt} = {=B0+s*tt} L.", "{B0} + {s} · {tt} = {=B0+s*tt} L.", "{B0} + {s} · {tt} = {=B0+s*tt} L.")),
    num(2, "tb", T("Kaç dakika sonra iki depodaki su miktarları eşit olur?", "After how many minutes are the amounts in the two tanks equal?", "Nach wie vielen Minuten enthalten beide Tanks gleich viel?"),
      T("{A0} − {r}t = {B0} + {s}t ⇒ t = ({A0} − {B0}) / {=r+s} = {tb} dk.", "{A0} − {r}t = {B0} + {s}t ⇒ t = ({A0} − {B0}) / {=r+s} = {tb} min.", "{A0} − {r}t = {B0} + {s}t ⇒ t = ({A0} − {B0}) / {=r+s} = {tb} min."),
      { partial: kismi("İki depoyu eşitleyen denklemi kurma.", "Sets up the equation of the two tanks.", "Stellt die Gleichung der beiden Tanks auf.") }),
    metin(["Eşitlik anından sonra hangi depoda daha çok su vardır? Nedenini muslukların hızlarıyla açıklayınız.", "After the moment of equality, which tank holds more water? Explain using the tap rates.", "Welcher Tank enthält nach dem Gleichstand mehr Wasser? Erkläre mit den Zu- und Abflussraten."],
      ["B deposu: A azalmaya, B artmaya devam eder; eşitlikten sonra A küçülür, B büyür.", "Tank B: A keeps emptying and B keeps filling, so after equality B holds more.", "Tank B: A wird weiter leerer und B voller, also enthält danach B mehr."],
      [["B deposunu seçme.", "Chooses tank B.", "Wählt Tank B."], ["A'nın azaldığını, B'nin arttığını gerekçe gösterme.", "Uses that A decreases and B increases.", "Begründet mit Abnahme von A und Zunahme von B."]]),
  ];
  const kargoVars = { F1: { values: [40, 45, 50, 60] }, p1: { values: [6, 8, 10] }, p2: { values: [12, 15, 18] }, F2: { values: [10, 20, 30] }, m: { min: 3, max: 30 }, th: "(F1 - F2) / (p2 - p1)" };
  const kargoParts = [
    num(1, "F1 + p1 * m", T("{m} kg'lık bir paketi K firması kaç TL'ye gönderir?", "How many TL does company K charge for a {m} kg parcel?", "Wie viele TL verlangt Firma K für ein {m}-kg-Paket?"),
      T("{F1} + {p1} · {m} = {=F1+p1*m} TL.", "{F1} + {p1} · {m} = {=F1+p1*m} TL.", "{F1} + {p1} · {m} = {=F1+p1*m} TL.")),
    num(1, "F2 + p2 * m", T("Aynı paketi L firması kaç TL'ye gönderir?", "How many TL does company L charge for the same parcel?", "Wie viele TL verlangt Firma L für dasselbe Paket?"),
      T("{F2} + {p2} · {m} = {=F2+p2*m} TL.", "{F2} + {p2} · {m} = {=F2+p2*m} TL.", "{F2} + {p2} · {m} = {=F2+p2*m} TL.")),
    num(2, "ceil(th - 0.000001) - 1", T("L firmasının K'den ucuz olduğu en büyük tam sayı kütle kaç kg'dır?", "What is the largest whole number of kg for which company L is cheaper than K?", "Bis zu welcher ganzen Kilozahl ist Firma L höchstens günstiger als K?"),
      T("{F2} + {p2}x &lt; {F1} + {p1}x ⇒ x &lt; {=F1-F2}/{=p2-p1} = {=round(th,2)}; en büyük tam sayı {=ceil(th-0.000001)-1}.", "{F2} + {p2}x &lt; {F1} + {p1}x ⇒ x &lt; {=F1-F2}/{=p2-p1} = {=round(th,2)}; largest integer {=ceil(th-0.000001)-1}.", "{F2} + {p2}x &lt; {F1} + {p1}x ⇒ x &lt; {=F1-F2}/{=p2-p1} = {=round(th,2)}; größte ganze Zahl {=ceil(th-0.000001)-1}."),
      { partial: kismi("Eşitsizliği doğru kurma.", "Sets up the inequality correctly.", "Stellt die Ungleichung richtig auf.") }),
    metin(["Çok ağır paketlerde hangi firma daha ucuzdur? Nedenini kilogram ücretleriyle açıklayınız.", "Which company is cheaper for very heavy parcels? Explain with the price per kg.", "Welche Firma ist bei sehr schweren Paketen günstiger? Erkläre mit dem Kilopreis."],
      ["K firması; kilogram ücreti daha küçük olduğu için kütle arttıkça sabit ücret farkı önemsizleşir.", "Company K: its price per kg is lower, so for heavy parcels the difference in fixed fees no longer matters.", "Firma K: Ihr Kilopreis ist kleiner, sodass bei schweren Paketen der Unterschied der Grundgebühr nicht mehr zählt."],
      [["K firmasını seçme.", "Chooses company K.", "Wählt Firma K."], ["Kilogram ücretinin daha küçük olmasını gerekçe gösterme.", "Uses the lower price per kg.", "Begründet mit dem kleineren Kilopreis."]]),
  ];
  const makVars = { p: { values: [20, 25, 30, 40] }, q: { values: [45, 50, 60, 75] }, h: { values: [2, 3, 4, 5] }, t: { min: 6, max: 12 }, th: "q * h / (q - p)", N: "p * (floor(th) + 2)" };
  const makParts = [
    num(1, "p * t", T("Eski makine {t} saatte kaç parça üretir?", "How many parts does the old machine make in {t} hours?", "Wie viele Teile stellt die alte Maschine in {t} Stunden her?"),
      T("{p} · {t} = {=p*t}.", "{p} · {t} = {=p*t}.", "{p} · {t} = {=p*t}.")),
    num(1, "q * (t - h)", T("Yeni makine aynı {t} saat içinde kaç parça üretir?", "How many parts does the new machine make in the same {t} hours?", "Wie viele Teile stellt die neue Maschine in denselben {t} Stunden her?"),
      T("{q} · ({t} − {h}) = {=q*(t-h)}.", "{q} · ({t} − {h}) = {=q*(t-h)}.", "{q} · ({t} − {h}) = {=q*(t-h)}.")),
    num(2, "floor(th) + 1", T("Tam sayı saat olarak en az kaç saatte yeni makine eskisinden daha çok parça üretmiş olur?", "After at least how many whole hours has the new machine made more parts than the old one?", "Nach mindestens wie vielen ganzen Stunden hat die neue Maschine mehr Teile als die alte hergestellt?"),
      T("{q}(s − {h}) &gt; {p}s ⇒ s &gt; {=q*h}/{=q-p} = {=round(th,2)}; en az {=floor(th)+1} saat.", "{q}(s − {h}) &gt; {p}s ⇒ s &gt; {=q*h}/{=q-p} = {=round(th,2)}; at least {=floor(th)+1} hours.", "{q}(s − {h}) &gt; {p}s ⇒ s &gt; {=q*h}/{=q-p} = {=round(th,2)}; also mindestens {=floor(th)+1} Stunden."),
      { partial: kismi("Eşitsizliği doğru kurma.", "Sets up the inequality correctly.", "Stellt die Ungleichung richtig auf.") }),
    metin(["{N} parçalık bir sipariş için hangi makine daha önce bitirir? İki süreyi bularak açıklayınız.", "Which machine finishes an order of {N} parts first? Explain by finding both times.", "Welche Maschine ist bei einem Auftrag von {N} Teilen früher fertig? Begründe mit beiden Zeiten."],
      ["Eski makine {N} / {p} = {=N/p} saatte, yeni makine {h} + {N} / {q} ≈ {=round(h+N/q,2)} saatte bitirir. Yeni makine daha önce bitirir.", "The old machine needs {N} / {p} = {=N/p} hours, the new one {h} + {N} / {q} ≈ {=round(h+N/q,2)} hours. The new machine finishes first.", "Die alte Maschine braucht {N} / {p} = {=N/p} Stunden, die neue {h} + {N} / {q} ≈ {=round(h+N/q,2)} Stunden. Die neue ist früher fertig."],
      [["İki süreyi doğru hesaplama.", "Computes both times correctly.", "Berechnet beide Zeiten richtig."], ["Küçük süreli makineyi seçme.", "Chooses the machine with the smaller time.", "Wählt die Maschine mit der kleineren Zeit."]]),
  ];
  const arabaFig = (v, f) => {
    const s = f.svg(320, 150);
    s.add(f.line(16, 66, 140, 66, "thin"), f.car(48, 62, 56), f.line(180, 66, 304, 66, "thin"), f.car(212, 62, 56));
    s.add(f.text(76, 14, L(f, "elektrikli", "electric", "elektrisch"), { size: 13, cls: "b" }), f.text(242, 14, L(f, "benzinli", "petrol", "Benzin"), { size: 13, cls: "b" }));
    s.add(f.text(76, 90, f.n(v.el) + " TL/km", { size: 13 }), f.text(242, 90, f.n(v.b) + " TL/km", { size: 13 }));
    s.add(f.text(160, 130, L(f, "Elektrikli ", "Electric costs ", "Elektro: ") + f.n(v.F / 1000) + L(f, " bin TL daha pahalı", "k TL more", " Tsd. TL teurer"), { size: 12 }));
    return s;
  };
  const abFig = (v, f) => {
    const s = f.svg(320, 150);
    [[30, "A", f.n(v.S) + L(f, " TL aylık", " TL a month", " TL mtl."), "+ " + f.n(v.a) + L(f, " TL / film", " TL / film", " TL je Film")], [180, "B", L(f, "aylık yok", "no monthly fee", "keine Gebühr"), f.n(v.b) + L(f, " TL / film", " TL / film", " TL je Film")]].forEach(([x, ad, u, a]) => {
      s.add(f.rect(x, 20, 110, 112, "obj", 8), f.rect(x, 20, 110, 30, "liq", 8), f.text(x + 55, 36, L(f, "Paket ", "Plan ", "Tarif ") + ad, { size: 13, cls: "b" }), f.text(x + 55, 76, u, { size: 12 }), f.text(x + 55, 104, a, { size: 12 }));
    });
    return s;
  };
  const depoFig = (v, f) => {
    const s = f.svg(320, 180), M = Math.max(v.A0, v.B0 + v.s * v.tb) * 1.1, k = 100 / M;
    [[40, "A", v.A0, "−" + f.n(v.r)], [200, "B", v.B0, "+" + f.n(v.s)]].forEach(([x, ad, sv, hz]) => {
      s.add(f.vessel(x, 30, 80, 110, k * sv), f.text(x + 40, 16, ad, { cls: "b", size: 13 }), f.text(x + 40, 156, f.n(sv) + " L", { size: 12 }), f.text(x + 40, 172, hz + L(f, " L/dk", " L/min", " L/min"), { size: 12 }));
    });
    return s;
  };
  const kargoFig = (v, f) => {
    const s = f.svg(320, 130);
    [[20, "K", v.F1, v.p1], [170, "L", v.F2, v.p2]].forEach(([x, ad, a, b]) => {
      s.add(f.rect(x, 24, 62, 52, "liq2"), f.rect(x, 24, 62, 52, "ln"), f.line(x + 31, 24, x + 31, 76, "thin"), f.text(x + 31, 12, ad, { cls: "b", size: 13 }));
      s.add(f.text(x + 66, 40, f.n(a) + " TL", { size: 12, a: "start" }), f.text(x + 66, 62, "+" + f.n(b) + " TL/kg", { size: 12, a: "start" }));
    });
    s.add(f.text(160, 108, L(f, "sabit ücret ve kg ücreti", "fixed fee and price per kg", "Grundgebühr und Kilopreis"), { size: 12, cls: "mut" }));
    return s;
  };
  const makFig = (v, f) => {
    const s = f.svg(320, 130);
    s.add(f.table(20, 16, [100, 90, 90], 30, [
      [L(f, "Makine", "Machine", "Maschine"), L(f, "saatte", "per hour", "pro Stunde"), L(f, "hazırlık", "setup", "Rüstzeit")],
      [L(f, "eski", "old", "alt"), f.n(v.p), "—"],
      [L(f, "yeni", "new", "neu"), f.n(v.q), f.n(v.h) + L(f, " saat", " h", " h")],
    ]));
    return s;
  };
  QB.add({
    id: "yazili-mat-9-plan-karsilastirma", subject: "matematik", type: "yazili", grade: 9, level: 3, topic: "mat-problemler",
    skills: ["model", "hesap", "gerekce"],
    parts: arabaParts,
    scenarios: [
      { vars: arabaVars, where: ["5 * Y * 1000 > q * 1000"], parts: arabaParts, figure: arabaFig,
        text: giris("Aynı modelin elektrikli sürümü benzinli sürümünden {F} TL daha pahalıdır. Elektrikli araçta bir kilometrenin maliyeti {el} TL, benzinli araçta {b} TL'dir (şekil).",
          "The electric version of a car costs {F} TL more than the petrol version. One kilometre costs {el} TL in the electric car and {b} TL in the petrol car (figure).",
          "Die Elektroversion eines Autos kostet {F} TL mehr als die Benzinversion. Ein Kilometer kostet beim Elektroauto {el} TL, beim Benzinauto {b} TL (Abbildung).") },
      { vars: abVars, where: ["k != floor(th)", "k != floor(th) + 1", "S + a * k != b * k"], parts: abParts, figure: abFig,
        text: giris("Bir film platformunun A paketinde aylık {S} TL ücrete ek olarak her film {a} TL'dir; B paketinde aylık ücret yoktur ve her film {b} TL'dir (şekil).",
          "A film platform offers plan A with {S} TL a month plus {a} TL per film, and plan B with no monthly fee and {b} TL per film (figure).",
          "Eine Filmplattform bietet Tarif A mit {S} TL monatlich plus {a} TL je Film und Tarif B ohne Monatsgebühr mit {b} TL je Film (Abbildung).") },
      { vars: depoVars, parts: depoParts, figure: depoFig,
        text: giris("A deposunda {A0} L su vardır ve dipteki musluktan dakikada {r} L su akmaktadır. B deposunda {B0} L su vardır ve dakikada {s} L su doldurulmaktadır. İki musluk aynı anda açılıyor (şekil).",
          "Tank A holds {A0} L and water leaves it at {r} L per minute. Tank B holds {B0} L and is filled at {s} L per minute. Both taps are opened at the same time (figure).",
          "Tank A enthält {A0} L, aus ihm fließen {r} L pro Minute ab. Tank B enthält {B0} L und wird mit {s} L pro Minute gefüllt. Beide Hähne werden gleichzeitig geöffnet (Abbildung).") },
      { vars: kargoVars, where: ["F1 > F2", "th != floor(th)", "m != floor(th)", "F1 + p1 * m != F2 + p2 * m"], parts: kargoParts, figure: kargoFig,
        text: giris("K kargo firması paket başına {F1} TL sabit ücrete ek olarak kilogram başına {p1} TL, L firması {F2} TL sabit ücrete ek olarak kilogram başına {p2} TL alıyor (şekil).",
          "Courier K charges a fixed fee of {F1} TL plus {p1} TL per kg; courier L charges a fixed fee of {F2} TL plus {p2} TL per kg (figure).",
          "Paketdienst K verlangt {F1} TL Grundgebühr plus {p1} TL je kg, Paketdienst L {F2} TL Grundgebühr plus {p2} TL je kg (Abbildung).") },
      { vars: makVars, where: ["th != floor(th)", "t != floor(th)", "t > h", "abs(N / p - (h + N / q)) > 0.05"], parts: makParts, figure: makFig,
        text: giris("Bir atölyedeki eski makine saatte {p} parça üretiyor. Yeni makine saatte {q} parça üretiyor ama üretime başlamadan önce {h} saat hazırlık gerektiriyor. İki makine aynı anda çalıştırılıyor (şekil).",
          "The old machine in a workshop makes {p} parts per hour. The new one makes {q} parts per hour but needs {h} hours of setup before it starts. Both are switched on at the same time (figure).",
          "Die alte Maschine einer Werkstatt fertigt {p} Teile pro Stunde. Die neue fertigt {q} Teile pro Stunde, braucht aber vorher {h} Stunden Rüstzeit. Beide werden gleichzeitig eingeschaltet (Abbildung).") },
    ],
  });
})();
