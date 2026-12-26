// MATEMATİK · 9. sınıf (#306): doğrusal ve parçalı doğrusal modeller (grafik/tablo) ile mantıksal çıkarım.
// Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-fonksiyon-mantik.js grafiği noktalardan yeniden kurar, zamanı tarar, önerme ve
// kümeleri bütün durumları sayarak sınar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const num = (points, unit, answer, text, solution, extra) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // ---------- ölçekli ilk bölge grafiği ----------
  // o: { X, Y, ax, ay (çizgi aralığı), xad, yad, cizgi: [{ p: [[x, y]…], cls, ad, adP: [x, y] }], nok: [[x, y, yazi, dx, dy]], tx: [], ty: [] }
  const grafik = (f, o) => {
    const x0 = 46, y0 = 196, W = 250, H = 164, s = f.svg(330, 232), P = (x, y) => [x0 + (W * x) / o.X, y0 - (H * y) / o.Y];
    for (let x = o.ax; x <= o.X + 1e-9; x += o.ax) s.add(f.line(...P(x, 0), ...P(x, o.Y), "grid"));
    for (let y = o.ay; y <= o.Y + 1e-9; y += o.ay) s.add(f.line(...P(0, y), ...P(o.X, y), "grid"));
    s.add(f.arrow(x0, y0, x0 + W + 12, y0, "thin", 7), f.arrow(x0, y0, x0, y0 - H - 14, "thin", 7));
    s.add(f.text(x0 + 4, 12, o.yad, { size: 11, a: "start" }), f.text(x0 + W + 12, y0 + 27, o.xad, { size: 11, a: "end" }), f.text(x0 - 8, y0 + 9, "O", { size: 9, cls: "mut" }));
    for (const x of o.tx) s.add(f.line(P(x, 0)[0], y0 - 3, P(x, 0)[0], y0 + 3, "thin"), f.text(P(x, 0)[0], y0 + 11, f.n(x), { size: 10 }));
    for (const y of o.ty) s.add(f.line(x0 - 3, P(0, y)[1], x0 + 3, P(0, y)[1], "thin"), f.text(x0 - 6, P(0, y)[1], f.n(y), { size: 10, a: "end" }));
    for (const c of o.cizgi) for (let i = 1; i < c.p.length; i++) s.add(f.line(...P(...c.p[i - 1]), ...P(...c.p[i]), c.cls || "ln thick"));
    for (const c of o.cizgi) if (c.ad) { const [x, y] = P(...c.adP); s.add(yaz(f, x, y, c.ad, { size: 11 })); }
    for (const [x, y, t, dx, dy] of o.nok || []) { const [a, b] = P(x, y); s.add(f.circle(a, b, 3, "dot")); if (t) s.add(yaz(f, a + (dx || 0), b + (dy || 0), t, { size: 10 })); }
    return s;
  };
  // eksen adımı: en fazla n çizgi olacak "yuvarlak" aralık
  const adim = (m, n) => [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find((a) => m / a <= n) || 1000;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const ST = (text, steps) => ({ text, steps });
  const sira = (list) => [...list].filter((v, i, a) => a.indexOf(v) === i).sort((p, q) => p - q);

  // ---------- 4) Doğrusal modeller: yargılar ----------
  const DY = [
    {
      vars: { ...FL, c: { min: 4, max: 8 }, m2: { min: 2, max: 4 }, dm: { min: 2, max: 3 }, k: { min: 2, max: 6 }, b1: "10 * k", m1: "m2 + dm", b2: "b1 + dm * c", N: "c + 4", Q: "if(s1 == 1, m1, b1 + m1)", R: "if(s2 == 1, c, c + 2)" }, where: [],
      text: yg("Grafik, A ve B internet tarifelerinde aylık ücretin (TL) kullanılan veriye (GB) göre doğrusal değişimini gösteriyor.", "The graph shows how the monthly fee (TL) of internet plans A and B changes linearly with the data used (GB).", "Der Graph zeigt, wie sich die Monatsgebühr (TL) der Internettarife A und B linear mit der genutzten Datenmenge (GB) ändert."),
      statements: Y3(T("A tarifesinde her 1 GB kullanım ücreti {Q} TL artırır.", "In plan A each 1 GB raises the fee by {Q} TL.", "Bei Tarif A erhöht jedes GB die Gebühr um {Q} TL."), "s1 == 1",
        T("{R} GB kullanımda iki tarifenin ücreti eşittir.", "For {R} GB both plans cost the same.", "Bei {R} GB kosten beide Tarife gleich viel."), "s2 == 1",
        T("{=c+2} GB kullanan biri için {if:s3 == 1|B|A} tarifesi daha ucuzdur.", "For someone using {=c+2} GB, plan {if:s3 == 1|B|A} is cheaper.", "Bei {=c+2} GB ist Tarif {if:s3 == 1|B|A} günstiger."), "s3 == 1"),
      steps: T(["Birim artışlar: A için ({=b1+m1*N} − {b1}) ÷ {N} = {m1} TL, B için ({=b2+m2*N} − {b2}) ÷ {N} = {m2} TL.", "{b1} + {m1}x = {b2} + {m2}x eşitliğinden x = {c}.", "{c} GB'den sonra artışı az olan B daha ucuzdur."],
        ["Rates: A ({=b1+m1*N} − {b1}) ÷ {N} = {m1} TL, B ({=b2+m2*N} − {b2}) ÷ {N} = {m2} TL.", "{b1} + {m1}x = {b2} + {m2}x gives x = {c}.", "Beyond {c} GB plan B, with the smaller rate, is cheaper."],
        ["Steigungen: A ({=b1+m1*N} − {b1}) ÷ {N} = {m1} TL, B ({=b2+m2*N} − {b2}) ÷ {N} = {m2} TL.", "{b1} + {m1}x = {b2} + {m2}x ergibt x = {c}.", "Ab mehr als {c} GB ist B mit der kleineren Steigung günstiger."]),
    },
    {
      vars: { ...FL, p: { min: 3, max: 6 }, q: { min: 2, max: 5 }, t: { min: 6, max: 10 }, u0: { values: [20, 30, 40] }, u: "u0 * (1 - s3)", w: "u + (p + q) * t", Q: "if(s1 == 1, q, 2 * q)", R: "if(s2 == 1, t, t + 2)" }, where: ["w - 6 * q > 0"],
      text: yg("K deposuna sabit hızla su doldurulurken M deposu sabit hızla boşaltılıyor. Tablo, depolardaki su miktarlarını (L) gösteriyor.", "Tank K is filled at a constant rate while tank M is drained at a constant rate. The table shows the water in the tanks (L).", "Tank K wird gleichmäßig gefüllt, Tank M gleichmäßig entleert. Die Tabelle zeigt die Wassermengen (L)."),
      statements: Y3(T("M deposundan dakikada {Q} L su boşalmaktadır.", "Tank M loses {Q} L of water per minute.", "Aus Tank M fließen pro Minute {Q} L ab."), "s1 == 1",
        T("{R}. dakikada iki depodaki su miktarları eşittir.", "After {R} minutes both tanks hold the same amount.", "Nach {R} Minuten enthalten beide Tanks gleich viel."), "s2 == 1",
        T("K deposundaki su miktarı geçen süreyle doğru orantılıdır.", "The water in tank K is directly proportional to the time.", "Die Wassermenge in Tank K ist direkt proportional zur Zeit."), "u == 0"),
      steps: T(["Her 2 dakikada K {=2*p} L artıyor, M {=2*q} L azalıyor; dakikada {p} L ve {q} L.", "{u} + {p}t = {w} − {q}t eşitliğinden t = {t}.", "Doğru orantı için t = 0'da miktar 0 olmalıdır; K'de başlangıçta {u} L vardır."],
        ["Every 2 minutes K gains {=2*p} L and M loses {=2*q} L, i.e. {p} L and {q} L per minute.", "{u} + {p}t = {w} − {q}t gives t = {t}.", "Direct proportion needs 0 L at t = 0; K starts with {u} L."],
        ["Alle 2 Minuten nimmt K um {=2*p} L zu und M um {=2*q} L ab, also {p} L und {q} L pro Minute.", "{u} + {p}t = {w} − {q}t ergibt t = {t}.", "Direkte Proportionalität verlangt 0 L bei t = 0; in K sind anfangs {u} L."]),
    },
    {
      vars: { ...FL, j: { min: 1, max: 6 }, r1: "pick(j, 4, 5, 5, 6, 6, 3)", r2: "pick(j, 2, 3, 2, 3, 2, 2)", t: { min: 2, max: 4 }, T1: { min: 5, max: 8 }, h1: "r1 * T1", h2: "h1 - (r1 - r2) * t", T2: "h2 / r2", Q: "if(s1 == 1, r1, r1 + 1)", R: "if(s2 == 1, t, t + 1)" }, where: ["h2 % r2 == 0", "h2 > 0", "T2 - T1 >= 1", "T2 <= 20"],
      text: yg("Aynı anda yakılan A ve B mumlarının boylarının (cm) zamana (saat) göre doğrusal değişimi grafikte verilmiştir.", "The graph shows the linear change of the lengths (cm) of candles A and B, lit at the same time, over time (hours).", "Der Graph zeigt die lineare Änderung der Längen (cm) der gleichzeitig angezündeten Kerzen A und B über der Zeit (Stunden)."),
      statements: Y3(T("A mumu saatte {Q} cm kısalmaktadır.", "Candle A shortens by {Q} cm per hour.", "Kerze A wird pro Stunde um {Q} cm kürzer."), "s1 == 1",
        T("Yakıldıktan {R} saat sonra mumların boyları eşit olur.", "{R} hours after lighting, the candles are equally long.", "{R} Stunden nach dem Anzünden sind beide gleich lang."), "s2 == 1",
        T("{if:s3 == 1|A|B} mumu daha önce tükenir.", "Candle {if:s3 == 1|A|B} burns out first.", "Kerze {if:s3 == 1|A|B} ist zuerst abgebrannt."), "s3 == 1"),
      steps: T(["A: {h1} cm {T1} saatte biter, saatte {r1} cm. B: {h2} cm {T2} saatte biter, saatte {r2} cm.", "{h1} − {r1}t = {h2} − {r2}t eşitliğinden t = {t}.", "{T1} < {T2} olduğundan A önce tükenir."],
        ["A: {h1} cm in {T1} h, {r1} cm per hour. B: {h2} cm in {T2} h, {r2} cm per hour.", "{h1} − {r1}t = {h2} − {r2}t gives t = {t}.", "Since {T1} < {T2}, A burns out first."],
        ["A: {h1} cm in {T1} h, {r1} cm pro Stunde. B: {h2} cm in {T2} h, {r2} cm pro Stunde.", "{h1} − {r1}t = {h2} − {r2}t ergibt t = {t}.", "Wegen {T1} < {T2} ist A zuerst abgebrannt."]),
    },
    {
      vars: { ...FL, v2: { values: [10, 12, 15] }, dv: { values: [4, 5, 6, 8] }, t: { min: 2, max: 4 }, v1: "v2 + dv", d0: "dv * t", N: "t + 2", Q: "if(s1 == 1, v2, v2 + d0 / (t + 2))", R: "if(s2 == 1, t, t + 1)", S: "if(s3 == 1, d0 - dv, dv)" }, where: ["(10 * (v2 + d0 / (t + 2))) % 1 == 0", "S != d0 - dv || s3 == 1", "t > 2 || s3 == 1"],
      text: yg("A ve B bisikletlileri aynı anda, aynı yönde sabit hızla hareket ediyor. Grafik, başlangıç noktasına uzaklıklarını (km) zamana (saat) göre gösteriyor.", "Cyclists A and B set off at the same time in the same direction at constant speeds. The graph shows their distance (km) from the start over time (hours).", "Die Radfahrer A und B fahren gleichzeitig in dieselbe Richtung mit konstanter Geschwindigkeit. Der Graph zeigt die Entfernung (km) vom Startpunkt über der Zeit (Stunden)."),
      statements: Y3(T("B'nin hızı saatte {Q} km'dir.", "B's speed is {Q} km/h.", "B fährt {Q} km/h."), "s1 == 1",
        T("A, B'ye {R}. saatte yetişir.", "A catches up with B after {R} hours.", "A holt B nach {R} Stunden ein."), "s2 == 1",
        T("1. saatin sonunda aralarındaki uzaklık {S} km'dir.", "After 1 hour they are {S} km apart.", "Nach 1 Stunde sind sie {S} km voneinander entfernt."), "S == d0 - dv"),
      steps: T(["A saatte {=v1*N} ÷ {N} = {v1} km, B saatte ({=d0+v2*N} − {d0}) ÷ {N} = {v2} km yol alır.", "Başta {d0} km olan fark saatte {dv} km azalır; {t}. saatte kapanır.", "1. saatin sonunda fark {d0} − {dv} = {=d0-dv} km olur."],
        ["A covers {=v1*N} ÷ {N} = {v1} km per hour, B ({=d0+v2*N} − {d0}) ÷ {N} = {v2} km.", "The initial gap of {d0} km shrinks by {dv} km per hour and closes after {t} h.", "After 1 hour the gap is {d0} − {dv} = {=d0-dv} km."],
        ["A fährt pro Stunde {=v1*N} ÷ {N} = {v1} km, B ({=d0+v2*N} − {d0}) ÷ {N} = {v2} km.", "Der Abstand von {d0} km schrumpft stündlich um {dv} km und ist nach {t} h null.", "Nach 1 Stunde beträgt er {d0} − {dv} = {=d0-dv} km."]),
    },
    {
      vars: { ...FL, c: { min: 3, max: 6 }, pb: { values: [100, 150, 200] }, dp: { values: [50, 100] }, pa: "pb + dp", F: "dp * c", Q: "if(s1 == 1, pb, pb + F / 8)", R: "if(s2 == 1, c - 1, c + 1)" }, where: ["(F / 8) % 1 == 0"],
      text: yg("Araç kiralamada A firması y = {pa}x kuralıyla (x gün, y TL), B firması ise grafikteki doğrusal kuralla ücret alıyor.", "For car hire, firm A charges y = {pa}x (x days, y TL) and firm B follows the linear rule shown in the graph.", "Beim Mietwagen berechnet Firma A y = {pa}x (x Tage, y TL), Firma B folgt der linearen Regel im Graphen."),
      statements: Y3(T("B firmasında her ek gün ücreti {Q} TL artırır.", "At firm B each extra day adds {Q} TL.", "Bei Firma B kostet jeder weitere Tag {Q} TL mehr."), "s1 == 1",
        T("{R} günlük kiralamada A firması daha ucuzdur.", "For a {R}-day hire, firm A is cheaper.", "Bei {R} Miettagen ist Firma A günstiger."), "s2 == 1",
        T("Gün sayısı arttıkça ücreti daha hızlı artan firma {if:s3 == 1|A|B} firmasıdır.", "The firm whose price rises faster with the number of days is {if:s3 == 1|A|B}.", "Der Preis steigt mit der Zahl der Tage bei Firma {if:s3 == 1|A|B} schneller."), "s3 == 1"),
      steps: T(["Grafikten B: başlangıç ücreti {F} TL, günlük artış ({=F+8*pb} − {F}) ÷ 8 = {pb} TL.", "{pa}x = {F} + {pb}x eşitliğinden x = {c}; {c} günden kısa kiralamada A ucuzdur.", "A'da günlük artış {pa} TL, B'de {pb} TL'dir."],
        ["From the graph, B: starting fee {F} TL, daily increase ({=F+8*pb} − {F}) ÷ 8 = {pb} TL.", "{pa}x = {F} + {pb}x gives x = {c}; for shorter hires A is cheaper.", "A rises by {pa} TL per day, B by {pb} TL."],
        ["Aus dem Graphen für B: Grundgebühr {F} TL, je Tag ({=F+8*pb} − {F}) ÷ 8 = {pb} TL.", "{pa}x = {F} + {pb}x ergibt x = {c}; bei kürzerer Miete ist A günstiger.", "A steigt je Tag um {pa} TL, B um {pb} TL."]),
    },
  ];
  const ikiUc = (f, X, A, B, o) => grafik(f, { X: X * 1.1, Y: o.Y, ax: o.ax || 1, ay: o.ay, xad: o.xad, yad: o.yad, tx: o.tx, ty: sira([...A, ...B].map((p) => p[1]).filter((v) => v > 0)),
    cizgi: [{ p: A, cls: "ln thick", ad: "A", adP: o.a }, { p: B, cls: "dash", ad: "B", adP: o.b }], nok: [...A, ...B].map((p) => [p[0], p[1], ""]) });
  const orta = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  add({ id: "mat-9-dogrusal-yargi", topic: "mat-fonksiyon", level: 2, type: "statements", ...DY[0], scenarios: [{}, ...DY.slice(1)] }, [
    (v, f) => { const N = v.c + 4, A = [[0, v.b1], [N, v.b1 + v.m1 * N]], B = [[0, v.b2], [N, v.b2 + v.m2 * N]];
      return ikiUc(f, N, A, B, { Y: A[1][1] * 1.08, ay: adim(A[1][1], 8), xad: "GB", yad: L(f, "ücret (TL)", "fee (TL)", "Gebühr (TL)"), tx: [1, v.c, N].filter((x, i, a) => i !== 1), a: [N * 1.06, A[1][1] + A[1][1] * 0.02], b: [N * 1.06, B[1][1] - A[1][1] * 0.04] }); },
    (v, f) => { const s = f.svg(320, 118), ts = [0, 2, 4, 6];
      s.add(f.table(20, 14, [96, 46, 46, 46, 46], 30, [[L(f, "süre (dk)", "time (min)", "Zeit (min)"), ...ts.map((t) => f.n(t))], ["K (L)", ...ts.map((t) => f.n(v.u + v.p * t))], ["M (L)", ...ts.map((t) => f.n(v.w - v.q * t))]]));
      return s; },
    (v, f) => { const A = [[0, v.h1], [v.T1, 0]], B = [[0, v.h2], [v.T2, 0]], X = Math.max(v.T1, v.T2) + 1;
      return grafik(f, { X, Y: v.h1 * 1.08, ax: 1, ay: adim(v.h1, 8), xad: L(f, "zaman (saat)", "time (h)", "Zeit (h)"), yad: L(f, "boy (cm)", "length (cm)", "Länge (cm)"), tx: sira([v.T1, v.T2]), ty: [v.h1, v.h2],
        cizgi: [{ p: A, ad: "A", adP: [v.T1 * 0.82 + X * 0.03, v.h1 * 0.22] }, { p: B, cls: "dash", ad: "B", adP: [v.T2 * 0.2, v.h2 * 0.8 - v.h1 * 0.09] }], nok: [...A, ...B].map((p) => [p[0], p[1], ""]) }); },
    (v, f) => { const N = v.N, A = [[0, 0], [N, v.v1 * N]], B = [[0, v.d0], [N, v.d0 + v.v2 * N]], Y = Math.max(A[1][1], B[1][1]) * 1.1;
      return ikiUc(f, N, A, B, { Y, ay: adim(Y, 8), xad: L(f, "zaman (saat)", "time (h)", "Zeit (h)"), yad: L(f, "uzaklık (km)", "distance (km)", "Entfernung (km)"), tx: [1, N], a: [N * 1.06, A[1][1]], b: [N * 1.06, B[1][1]] }); },
    (v, f) => { const B = [[0, v.F], [8, v.F + 8 * v.pb]];
      return grafik(f, { X: 9, Y: B[1][1] * 1.12, ax: 1, ay: adim(B[1][1], 8), xad: L(f, "gün", "days", "Tage"), yad: L(f, "ücret (TL)", "price (TL)", "Preis (TL)"), tx: [4, 8], ty: [v.F, B[1][1]],
        cizgi: [{ p: B, ad: "B", adP: [6, v.F + 6 * v.pb + B[1][1] * 0.08] }], nok: B.map((p) => [p[0], p[1], ""]) }); },
  ]);

  // ---------- 5) Parçalı doğrusal grafik: iki adım ----------
  add({
    id: "mat-9-parcali-iki-adim", topic: "mat-fonksiyon", level: 3,
    ...K({ v1: { values: [60, 80, 90] }, v2: { values: [40, 50, 60, 70] }, t1: { min: 1, max: 2 }, tm: { min: 3, max: 5 }, D: "v1 * (tm - 1) + v2 * tm", x: "v1 * (tm - 1)", d1: "v1 * tm", d2: "v2 * tm", d3: "round(v1 * D / (v1 + v2))", d4: "v1 * t1" }, ["tm >= t1 + 2", "v1 != v2"],
      T("Aralarında {D} km olan K ve L kentlerinden iki araç aynı anda birbirine doğru yola çıkıyor. Grafik, araçların K kentine uzaklığını gösteriyor. K kentinden çıkan A aracı yolda 1 saat mola veriyor; B aracı sabit hızla gidiyor. Araçlar K kentinden kaç km uzakta karşılaşır?",
        "Two cars leave towns K and L, {D} km apart, at the same time towards each other. The graph shows their distance from K. Car A, from K, takes a 1-hour break; car B drives at a constant speed. How many km from K do they meet?",
        "Zwei Autos starten gleichzeitig in K und L ({D} km Abstand) aufeinander zu. Der Graph zeigt ihre Entfernung von K. Auto A aus K macht 1 Stunde Pause, Auto B fährt gleichmäßig. Wie viele km von K entfernt treffen sie sich?"),
      T(["A moladan önce saatte {=v1*t1} ÷ {t1} = {v1} km, B saatte ({D} − {=D-2*v2}) ÷ 2 = {v2} km gider.", "Moladan sonra: {v1} · (t − 1) = {D} − {v2}t eşitliğinden t = {tm}.", "K kentine uzaklık {v1} · ({tm} − 1) = {x} km."],
        ["Before the break A drives {=v1*t1} ÷ {t1} = {v1} km per hour, B ({D} − {=D-2*v2}) ÷ 2 = {v2} km.", "After the break: {v1} · (t − 1) = {D} − {v2}t gives t = {tm}.", "Distance from K: {v1} · ({tm} − 1) = {x} km."],
        ["Vor der Pause fährt A {=v1*t1} ÷ {t1} = {v1} km je Stunde, B ({D} − {=D-2*v2}) ÷ 2 = {v2} km.", "Nach der Pause: {v1} · (t − 1) = {D} − {v2}t ergibt t = {tm}.", "Entfernung von K: {v1} · ({tm} − 1) = {x} km."])),
    scenarios: [
      {},
      K({ s: { values: [5, 10, 15] }, p: { values: [10, 20] }, k1: { min: 2, max: 4 }, a: "s + k1 * p", k2: { min: 1, max: 5 }, dq: { values: [10, 20] }, j: { min: 3, max: 9 }, q: "p + dq", b: "a + k2 * dq", th: "a + k2 * j", x: "p + j", d1: "j", d2: "round((th - s) / k1)", d3: "round(th * p / a)", d4: "q - j" }, ["k1 != k2", "j < dq", "b <= 100"],
        T("Grafik, bir su deposunun doluluk oranının zamana göre değişimini gösteriyor; her iki aralıkta doluluk sabit hızla artıyor. Doluluk oranı %{th} olduğu anda pompa otomatik olarak uyarı veriyor. Uyarı, doldurma başladıktan kaç dakika sonra gelir?",
          "The graph shows how full a water tank is over time; in each interval the level rises at a constant rate. The pump gives an alert when the tank is {th}% full. How many minutes after filling starts does the alert come?",
          "Der Graph zeigt den Füllstand eines Wassertanks; in beiden Abschnitten steigt er gleichmäßig. Die Pumpe warnt bei {th} % Füllung. Wie viele Minuten nach Beginn kommt die Warnung?"),
        T(["İkinci aralıkta dakikada ({b} − {a}) ÷ ({q} − {p}) = {k2} puan artar.", "%{a} düzeyinden %{th} düzeyine ({th} − {a}) ÷ {k2} = {j} dakikada çıkılır; toplam {p} + {j} = {x} dakika."],
          ["In the second interval the level rises ({b} − {a}) ÷ ({q} − {p}) = {k2} points per minute.", "From {a}% to {th}% takes ({th} − {a}) ÷ {k2} = {j} min; total {p} + {j} = {x} min."],
          ["Im zweiten Abschnitt steigt er ({b} − {a}) ÷ ({q} − {p}) = {k2} Punkte pro Minute.", "Von {a} % auf {th} % dauert es ({th} − {a}) ÷ {k2} = {j} min; insgesamt {p} + {j} = {x} min."])),
      K({ sb: { values: [20, 40, 50] }, r1: { min: 2, max: 3 }, dr: { min: 1, max: 2 }, r2: "r1 + dr", Lm: { values: [100, 150] }, M: "Lm + 100", c1: "sb + r1 * Lm", c2: "c1 + r2 * 100", u: { values: [50, 60, 70, 80, 90] }, m: { values: [2, 3] }, FA: "sb + r1 * u", F: "m * FA", x: "Lm + (F - c1) / r2", d1: "m * u", d2: "round(Lm + (F - c1) / r1)", d3: "round((F - sb) / r2)", d4: "round((F - c1) / r2)" }, ["x % 1 == 0", "F > c1 + 20", "F < c2", "u < Lm"],
        T("Grafik, bir abonenin aylık elektrik faturasının (TL) tüketime (kWh) göre değişimini gösteriyor. A ailesi bu ay {u} kWh elektrik tüketmiştir. B ailesinin faturası A ailesinin faturasının {m} katı olduğuna göre B ailesi kaç kWh tüketmiştir?",
          "The graph shows a monthly electricity bill (TL) against consumption (kWh). Family A used {u} kWh this month. Family B's bill is {m} times family A's bill. How many kWh did family B use?",
          "Der Graph zeigt die monatliche Stromrechnung (TL) in Abhängigkeit vom Verbrauch (kWh). Familie A hat {u} kWh verbraucht. Die Rechnung von Familie B ist {m}-mal so hoch wie die von A. Wie viele kWh hat B verbraucht?"),
        T(["İlk kademede 1 kWh {r1} TL: A'nın faturası {sb} + {r1} · {u} = {FA} TL, B'ninki {F} TL.", "{F} TL ikinci kademededir: {Lm} + ({F} − {c1}) ÷ {r2} = {x} kWh."],
          ["In tier one 1 kWh costs {r1} TL: A pays {sb} + {r1} · {u} = {FA} TL, B pays {F} TL.", "{F} TL lies in tier two: {Lm} + ({F} − {c1}) ÷ {r2} = {x} kWh."],
          ["In Stufe 1 kostet 1 kWh {r1} TL: A zahlt {sb} + {r1} · {u} = {FA} TL, B {F} TL.", "{F} TL liegt in Stufe 2: {Lm} + ({F} − {c1}) ÷ {r2} = {x} kWh."])),
      K({ T0: { min: 2, max: 8 }, a: { min: 2, max: 6 }, b: { min: -3, max: -1 }, c: { min: 3, max: 7 }, T1: "T0 + 2 * a", T2: "T1 + 3 * b", T3: "T2 + 3 * c", M: "max(a, c)", ort: "(T3 - T0) / 8", x: "M - ort", d1: "M", d2: "ort", d3: "M - (a + b + c) / 3", d4: "(T3 - T0) / 3 - ort" }, ["a != c", "T2 > 0", "ort > 0", "T2 == T0 or abs(T2 - T0) >= 3", "T3 == T1 or abs(T3 - T1) >= 3", "abs(T3 - T0) >= 3", "(8 * x) % 1 == 0", "(2 * x) % 1 == 0"],
        T("Grafik, bir serada 8 saat boyunca ölçülen sıcaklığın doğrusal parçalar hâlindeki değişimini gösteriyor. Sıcaklığın en hızlı arttığı zaman aralığındaki ortalama değişim hızı, 8 saatlik sürenin tamamındaki ortalama değişim hızından saatte kaç °C fazladır?",
          "The graph shows the temperature in a greenhouse over 8 hours as straight segments. By how many °C per hour does the average rate of change in the interval of fastest rise exceed the average rate over the whole 8 hours?",
          "Der Graph zeigt die Temperatur in einem Gewächshaus über 8 Stunden in geraden Abschnitten. Um wie viel °C pro Stunde übertrifft die mittlere Änderungsrate im Abschnitt des schnellsten Anstiegs die mittlere Rate der gesamten 8 Stunden?"),
        T(["Parçaların hızları: ({T1} − {T0}) ÷ 2 = {a} ve ({T3} − {T2}) ÷ 3 = {c}; en büyüğü {M} °C/saat.", "Tüm süre: ({T3} − {T0}) ÷ 8 = {ort} °C/saat.", "Fark {M} − {ort} = {x}."],
          ["Segment rates: ({T1} − {T0}) ÷ 2 = {a} and ({T3} − {T2}) ÷ 3 = {c}; the largest is {M} °C/h.", "Whole period: ({T3} − {T0}) ÷ 8 = {ort} °C/h.", "Difference {M} − {ort} = {x}."],
          ["Raten: ({T1} − {T0}) ÷ 2 = {a} und ({T3} − {T2}) ÷ 3 = {c}; am größten {M} °C/h.", "Gesamt: ({T3} − {T0}) ÷ 8 = {ort} °C/h.", "Unterschied {M} − {ort} = {x}."]), { decimals: 3 }),
      K({ v: { values: [60, 70, 80] }, du: { values: [20, 30, 40] }, u: "v + du", p: { min: 4, max: 6 }, q: { min: 4, max: 10 }, w: "v", ona: "du * p", arka: "v * (p + q) - u * p", x: "arka", d1: "ona", d2: "v * q", d3: "v * (p + q)", d4: "u * p" }, ["arka >= ona + 40"],
        T("Ali ve Banu aynı noktadan aynı anda aynı yönde yürümeye başlıyor. Ali sabit hızla yürüyor. Banu önce daha hızlı yürüyor, sonra bir süre duruyor, ardından Ali ile aynı hızla devam ediyor (grafik). İlk {=p+q+5} dakika içinde aralarındaki uzaklık en fazla kaç metre olur?",
          "Ali and Banu start walking from the same point, at the same time, in the same direction. Ali walks at a constant speed. Banu first walks faster, then stands still for a while, then continues at Ali's speed (graph). What is the greatest distance between them, in metres, during the first {=p+q+5} minutes?",
          "Ali und Banu starten gleichzeitig am selben Punkt in dieselbe Richtung. Ali geht gleichmäßig. Banu geht erst schneller, bleibt dann eine Weile stehen und geht danach so schnell wie Ali weiter (Graph). Wie groß ist in den ersten {=p+q+5} Minuten ihr größter Abstand in Metern?"),
        T(["{p}. dakikada Banu öndedir: {=u*p} − {=v*p} = {ona} m.", "Duraklama sonunda ({=p+q}. dakika) Ali öndedir: {=v*(p+q)} − {=u*p} = {arka} m; sonra fark değişmez.", "En büyük uzaklık {x} m."],
          ["At minute {p} Banu leads by {=u*p} − {=v*p} = {ona} m.", "When she starts again (minute {=p+q}) Ali leads by {=v*(p+q)} − {=u*p} = {arka} m; the gap then stays.", "Greatest distance: {x} m."],
          ["Nach {p} Minuten führt Banu um {=u*p} − {=v*p} = {ona} m.", "Am Ende der Pause (Minute {=p+q}) führt Ali um {=v*(p+q)} − {=u*p} = {arka} m; danach bleibt der Abstand.", "Größter Abstand: {x} m."])),
    ],
  }, [
    (v, f) => { const A = [[0, 0], [v.t1, v.v1 * v.t1], [v.t1 + 1, v.v1 * v.t1], [v.tm + 0.6, v.v1 * (v.tm - 0.4)]], Bs = [[0, v.D], [v.tm + 0.6, v.D - v.v2 * (v.tm + 0.6)]], Y = Math.max(v.D, A[3][1]) * 1.1;
      return grafik(f, { X: v.tm + 1, Y, ax: 1, ay: adim(Y, 9), xad: L(f, "zaman (saat)", "time (h)", "Zeit (h)"), yad: L(f, "K kentine uzaklık (km)", "distance from K (km)", "Entfernung von K (km)"), tx: sira([v.t1, v.t1 + 1, 2]), ty: [v.v1 * v.t1, v.D - 2 * v.v2, v.D],
        cizgi: [{ p: A, ad: "A", adP: [v.t1 + 0.5, v.v1 * v.t1 - Y * 0.07] }, { p: Bs, cls: "dash", ad: "B", adP: [0.6, v.D - v.v2 * 0.6 + Y * 0.07] }], nok: [[v.t1, v.v1 * v.t1, ""], [v.t1 + 1, v.v1 * v.t1, ""], [2, v.D - 2 * v.v2, ""], [0, v.D, ""]] }); },
    (v, f) => grafik(f, { X: v.q * 1.08, Y: 112, ax: 5, ay: 10, xad: L(f, "zaman (dk)", "time (min)", "Zeit (min)"), yad: L(f, "doluluk (%)", "filled (%)", "Füllstand (%)"), tx: [v.p, v.q], ty: sira([v.s, v.a, v.b]), cizgi: [{ p: [[0, v.s], [v.p, v.a], [v.q, v.b]] }], nok: [[0, v.s, ""], [v.p, v.a, ""], [v.q, v.b, ""]] }),
    (v, f) => { const Y = v.c2 * 1.08; return grafik(f, { X: v.M * 1.08, Y, ax: 50, ay: adim(Y, 9), xad: "kWh", yad: L(f, "fatura (TL)", "bill (TL)", "Rechnung (TL)"), tx: [v.Lm, v.M], ty: [v.sb, v.c1, v.c2], cizgi: [{ p: [[0, v.sb], [v.Lm, v.c1], [v.M, v.c2]] }], nok: [[0, v.sb, ""], [v.Lm, v.c1, ""], [v.M, v.c2, ""]] }); },
    (v, f) => { const p = [[0, v.T0], [2, v.T1], [5, v.T2], [8, v.T3]], Y = Math.max(v.T1, v.T3) * 1.15; return grafik(f, { X: 8.6, Y, ax: 1, ay: adim(Y, 10), xad: L(f, "zaman (saat)", "time (h)", "Zeit (h)"), yad: L(f, "sıcaklık (°C)", "temperature (°C)", "Temperatur (°C)"), tx: [2, 5, 8], ty: sira(p.map((q) => q[1])), cizgi: [{ p }], nok: p.map((q) => [q[0], q[1], ""]) }); },
    (v, f) => { const T = v.p + v.q + 5, B = [[0, 0], [v.p, v.u * v.p], [v.p + v.q, v.u * v.p], [T, v.u * v.p + v.w * 5]], A = [[0, 0], [T, v.v * T]], Y = Math.max(A[1][1], B[3][1]) * 1.08;
      return grafik(f, { X: T * 1.08, Y, ax: 1, ay: adim(Y, 10), xad: L(f, "zaman (dk)", "time (min)", "Zeit (min)"), yad: L(f, "uzaklık (m)", "distance (m)", "Entfernung (m)"), tx: sira([v.p, v.p + v.q, T]), ty: sira([v.u * v.p, A[1][1]]),
        cizgi: [{ p: A, cls: "dash", ad: "Ali", adP: [T * 0.86, v.v * T * 0.86 + Y * 0.08] }, { p: B, ad: "Banu", adP: [v.p + v.q * 0.3, v.u * v.p + Y * 0.06] }], nok: [...A, ...B].map((q) => [q[0], q[1], ""]) }); },
  ]);

  // ---------- 6) Mantıksal çıkarım ----------
  const bit = (...n) => Object.fromEntries(n.map((k) => [k, { values: [0, 1] }]));
  const kart = (f, s, x, y, ic) => { s.add(f.rect(x, y, 62, 78, "obj", 6)); ic(x + 31, y + 39); };
  const MC = [
    {
      vars: { ...FL, sekil: { values: [0, 1, 2] }, renk: { values: [0, 1, 2] } }, where: [],
      text: yg("Her kartın bir yüzünde bir şekil, öteki yüzünde bir renk adı yazılıdır. Kural: \"Bir yüzünde {if:sekil == 0|üçgen|{if:sekil == 1|daire|kare}} olan kartın öteki yüzünde {if:renk == 0|mavi|{if:renk == 1|yeşil|kırmızı}} yazar.\"",
        "Each card has a shape on one side and a colour word on the other. Rule: \"A card with a {if:sekil == 0|triangle|{if:sekil == 1|circle|square}} on one side says {if:renk == 0|blue|{if:renk == 1|green|red}} on the other.\"",
        "Jede Karte hat auf einer Seite eine Figur, auf der anderen ein Farbwort. Regel: \"Eine Karte mit {if:sekil == 0|Dreieck|{if:sekil == 1|Kreis|Quadrat}} auf der einen Seite trägt auf der anderen {if:renk == 0|blau|{if:renk == 1|grün|rot}}.\""),
      statements: Y3(
        T("Kuralı sınamak için {if:s1 == 1|1.|2.} kartın arka yüzüne bakmak gerekir.", "To test the rule you must turn over card {if:s1 == 1|1|2}.", "Zur Prüfung der Regel muss man Karte {if:s1 == 1|1|2} umdrehen."), "s1 == 1",
        T("Kuralı sınamak için {if:s2 == 1|4.|3.} kartın arka yüzüne bakmak gerekir.", "To test the rule you must turn over card {if:s2 == 1|4|3}.", "Zur Prüfung der Regel muss man Karte {if:s2 == 1|4|3} umdrehen."), "s2 == 1",
        T("Kural doğruysa, {if:s3 == 1|kuraldaki renk yazmayan hiçbir kartın öteki yüzünde kuraldaki şekil yoktur|kuraldaki renk yazan her kartın öteki yüzünde kuraldaki şekil vardır}.", "If the rule is true, then {if:s3 == 1|no card without the rule's colour has the rule's shape on the other side|every card with the rule's colour has the rule's shape on the other side}.", "Ist die Regel wahr, dann {if:s3 == 1|hat keine Karte ohne die Farbe der Regel auf der anderen Seite die Figur der Regel|hat jede Karte mit der Farbe der Regel auf der anderen Seite die Figur der Regel}."), "s3 == 1"),
      steps: T(["Kural p ⇒ q biçimindedir: p, şekil; q, renk.", "p görünen kart ile q'nun değili (sarı) görünen kart çevrilmelidir; q görünen kart kuralı bozamaz.", "p ⇒ q ile karşıt tersi q′ ⇒ p′ eş değerdir; karşıtı q ⇒ p eş değer değildir."],
        ["The rule is p ⇒ q: p is the shape, q the colour.", "Turn the card showing p and the card showing not q (yellow); a card showing q cannot break the rule.", "p ⇒ q is equivalent to the contrapositive q′ ⇒ p′, not to the converse q ⇒ p."],
        ["Die Regel ist p ⇒ q: p die Figur, q die Farbe.", "Umzudrehen sind die Karte mit p und die mit nicht q (gelb); eine Karte mit q kann die Regel nicht verletzen.", "p ⇒ q ist zur Kontraposition q′ ⇒ p′ äquivalent, nicht zur Umkehrung q ⇒ p."]),
    },
    {
      vars: { ...FL, mo: { min: 3, max: 9 }, so: { min: 3, max: 9 }, ms: { min: 2, max: 6 }, mt: { min: 2, max: 6 }, o: { min: 2, max: 6 }, tt: { min: 2, max: 6 }, st: { min: 2, max: 6 }, mst: { min: 1, max: 4 },
        t: "tt * (1 - s1)", sT: "st * (1 - s1)", a: "ms * s2", b: "mst * s2", dis: "o * (1 - s3)" }, where: [],
      text: yg("Venn şeması, bir sınıfta müzik (M), spor (S) ve tiyatro (T) kulüplerine katılan öğrenci sayılarını gösteriyor; yazılmayan bölgelerde öğrenci yoktur.", "The Venn diagram shows how many students of a class joined the music (M), sports (S) and theatre (T) clubs; regions without a number are empty.", "Das Venn-Diagramm zeigt, wie viele Schüler einer Klasse die Musik- (M), Sport- (S) und Theater-AG (T) besuchen; Gebiete ohne Zahl sind leer."),
      statements: Y3(
        T("Tiyatro kulübüne katılan her öğrenci müzik kulübüne de katılmaktadır.", "Every student in the theatre club is also in the music club.", "Jeder Schüler der Theater-AG ist auch in der Musik-AG."), "s1 == 1",
        T("Hem müzik hem spor kulübüne katılan en az bir öğrenci vardır.", "At least one student is in both the music and the sports club.", "Mindestens ein Schüler ist in der Musik- und in der Sport-AG."), "s2 == 1",
        T("Her öğrenci en az bir kulübe katılmaktadır.", "Every student belongs to at least one club.", "Jeder Schüler ist in mindestens einer AG."), "s3 == 1"),
      steps: T(["\"Her T, M'dir\" için T'nin M dışında kalan bölgeleri boş olmalıdır.", "\"Bazı M'ler S'dir\" için M ile S'nin ortak bölgesinde öğrenci olmalıdır.", "\"Her öğrenci en az bir kulüpte\" için üç dairenin dışı boş olmalıdır."],
        ["\"Every T is in M\" needs the parts of T outside M to be empty.", "\"Some M are S\" needs a student in the overlap of M and S.", "\"Everyone is in a club\" needs nobody outside all circles."],
        ["\"Jedes T ist in M\": die Teile von T außerhalb von M müssen leer sein.", "\"Einige M sind in S\": im Schnitt von M und S muss jemand sein.", "\"Jeder ist in einer AG\": außerhalb aller Kreise darf niemand sein."]),
    },
    {
      vars: { ...bit("b11", "b10", "b01", "b00"), k: { min: 1, max: 30 } }, where: ["b11 + b10 + b01 + b00 >= 1"],
      text: yg("İki anahtarlı bir devre kutusu denenmiş, sonuçlar tabloya yazılmıştır (anahtarda 1 kapalı, 0 açık; lambada 1 yanıyor, 0 sönük). p: \"1. anahtar kapalıdır\", q: \"2. anahtar kapalıdır\".", "A circuit box with two switches was tested; the table records the results (switch: 1 closed, 0 open; lamp: 1 on, 0 off). p: \"switch 1 is closed\", q: \"switch 2 is closed\".", "Ein Schaltkasten mit zwei Schaltern wurde geprüft; die Tabelle zeigt die Ergebnisse (Schalter: 1 geschlossen, 0 offen; Lampe: 1 an, 0 aus). p: \"Schalter 1 ist geschlossen\", q: \"Schalter 2 ist geschlossen\"."),
      statements: Y3(
        T("Lamba yanıyorsa anahtarlardan en az biri kapalıdır.", "If the lamp is on, at least one switch is closed.", "Wenn die Lampe leuchtet, ist mindestens ein Schalter geschlossen."), "b00 == 0",
        T("p doğru olduğunda, q ne olursa olsun lamba yanar.", "When p is true, the lamp is on whatever q is.", "Ist p wahr, leuchtet die Lampe unabhängig von q."), "b11 == 1 and b10 == 1",
        T("q doğru iken p'nin değerini değiştirmek lambanın durumunu değiştirir.", "While q is true, changing p changes the state of the lamp.", "Ist q wahr, so ändert ein Wechsel von p den Zustand der Lampe."), "b11 != b01"),
      steps: T(["Lambanın yandığı satırlar: (p, q) için tabloda 1 olanlar.", "I: p = q = 0 satırında lamba {b00}. II: p = 1 satırlarında lamba {b11} ve {b10}.", "III: q = 1 iken p = 1 ve p = 0 için lamba {b11} ve {b01}."],
        ["The lamp is on in the rows marked 1.", "I: in row p = q = 0 the lamp is {b00}. II: in the rows with p = 1 it is {b11} and {b10}.", "III: with q = 1, for p = 1 and p = 0 it is {b11} and {b01}."],
        ["Die Lampe leuchtet in den Zeilen mit 1.", "I: in der Zeile p = q = 0 ist die Lampe {b00}. II: in den Zeilen mit p = 1 ist sie {b11} und {b10}.", "III: bei q = 1 ist sie für p = 1 und p = 0 {b11} und {b01}."]),
    },
    {
      vars: { ...FL, t: { values: [0, 1] }, n: { min: 1, max: 40 } }, where: [],
      text: yg("p, q, r önermeleri için {if:t == 0|p ∨ q′ önermesinin yanlış|p ∧ q′ önermesinin doğru} ve q ⇔ r önermesinin yanlış olduğu biliniyor.", "For the propositions p, q, r it is known that {if:t == 0|p ∨ q′ is false|p ∧ q′ is true} and that q ⇔ r is false.", "Für die Aussagen p, q, r gilt: {if:t == 0|p ∨ q′ ist falsch|p ∧ q′ ist wahr}, und q ⇔ r ist falsch."),
      statements: Y3(
        T("r{if:s1 != t|′|} önermesi doğrudur.", "The proposition r{if:s1 != t|′|} is true.", "Die Aussage r{if:s1 != t|′|} ist wahr."), "s1 == 1",
        T("q {if:s2 == 1|∨|∧} r önermesi doğrudur.", "q {if:s2 == 1|∨|∧} r is true.", "q {if:s2 == 1|∨|∧} r ist wahr."), "s2 == 1",
        T("(p ⇔ r){if:s3 == 1||′} önermesi doğrudur.", "(p ⇔ r){if:s3 == 1||′} is true.", "(p ⇔ r){if:s3 == 1||′} ist wahr."), "s3 == 1"),
      steps: T(["İlk bilgiden p ≡ {t} ve q ≡ {=1-t} bulunur.", "q ⇔ r yanlış olduğundan r, q'nun tersidir: r ≡ {t}.", "Buna göre q ∨ r ≡ 1, q ∧ r ≡ 0 ve p ⇔ r ≡ 1'dir."],
        ["From the first fact p ≡ {t} and q ≡ {=1-t}.", "Since q ⇔ r is false, r is the opposite of q: r ≡ {t}.", "So q ∨ r ≡ 1, q ∧ r ≡ 0 and p ⇔ r ≡ 1."],
        ["Aus der ersten Angabe folgt p ≡ {t} und q ≡ {=1-t}.", "Weil q ⇔ r falsch ist, ist r das Gegenteil von q: r ≡ {t}.", "Also q ∨ r ≡ 1, q ∧ r ≡ 0 und p ⇔ r ≡ 1."]),
    },
    {
      vars: { g1: { min: 1, max: 5 }, g2: { min: 1, max: 5 }, g3: { min: 1, max: 5 }, g4: { min: 1, max: 5 }, h1: { min: 0, max: 3 }, h2: { min: 0, max: 3 }, h3: { min: 0, max: 3 }, h4: { min: 0, max: 3 }, m: { min: 2, max: 3 } }, where: [],
      text: yg("Tablo, dört sporcunun bir haftada katıldığı antrenman günü sayısını ve maçlarda attığı gol sayısını gösteriyor.", "The table shows how many days four players trained in a week and how many goals they scored.", "Die Tabelle zeigt, an wie vielen Tagen vier Spieler in einer Woche trainiert haben und wie viele Tore sie schossen."),
      statements: Y3(
        T("\"Her sporcu en az {m} gün antrenman yapmıştır.\" önermesinin değili doğrudur.", "The negation of \"every player trained on at least {m} days\" is true.", "Die Verneinung von \"Jeder Spieler trainierte an mindestens {m} Tagen\" ist wahr."), "g1 < m or g2 < m or g3 < m or g4 < m",
        T("Dört günden az antrenman yapıp gol atan en az bir sporcu vardır.", "At least one player scored although training on fewer than four days.", "Mindestens ein Spieler traf, obwohl er an weniger als vier Tagen trainierte."), "(g1 < 4 and h1 > 0) or (g2 < 4 and h2 > 0) or (g3 < 4 and h3 > 0) or (g4 < 4 and h4 > 0)",
        T("Her sporcu için, gol atmadıysa en fazla üç gün antrenman yapmıştır.", "For every player: if he scored no goal, he trained on at most three days.", "Für jeden Spieler gilt: Wenn er kein Tor schoss, trainierte er höchstens drei Tage."), "(h1 > 0 or g1 <= 3) and (h2 > 0 or g2 <= 3) and (h3 > 0 or g3 <= 3) and (h4 > 0 or g4 <= 3)"),
      steps: T(["\"Her\" önermesinin değili \"bazı\" önermesidir: {m} günden az antrenman yapan biri aranır.", "II için 4'ten az günü ve en az 1 golü olan bir sporcu yeter.", "III, golü 0 olan bütün sporcularda gün sayısı en fazla 3 ise doğrudur; 4 ya da 5 gün yapan golsüz biri bozar."],
        ["The negation of \"every\" is \"some\": look for a player with fewer than {m} days.", "For II one player with fewer than 4 days and at least 1 goal is enough.", "III holds if every goalless player trained at most 3 days; one goalless player with 4 or 5 days breaks it."],
        ["Die Verneinung von \"jeder\" ist \"mindestens einer\": gesucht ist jemand mit weniger als {m} Tagen.", "Für II genügt ein Spieler mit weniger als 4 Tagen und mindestens 1 Tor.", "III gilt, wenn alle torlosen Spieler höchstens 3 Tage trainierten."]),
    },
  ];
  add({ id: "mat-9-mantik-cikarim", topic: "mat-mantik", level: 2, type: "statements", ...MC[0], scenarios: [{}, ...MC.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 106), adlar = [L(f, "mavi", "blue", "blau"), L(f, "yeşil", "green", "grün"), L(f, "kırmızı", "red", "rot")];
      const sek = (i) => (x, y) => s.add(i === 0 ? f.poly([[x, y - 16], [x + 18, y + 14], [x - 18, y + 14]], "liq2") : i === 1 ? f.circle(x, y, 16, "liq2") : f.rect(x - 15, y - 15, 30, 30, "liq2"), i === 0 ? f.poly([[x, y - 16], [x + 18, y + 14], [x - 18, y + 14]], "ln") : i === 1 ? f.circle(x, y, 16, "ln") : f.rect(x - 15, y - 15, 30, 30, "ln"));
      const soz = (t) => (x, y) => s.add(f.text(x, y, t, { size: 12, cls: "b" }));
      [sek(v.sekil), sek((v.sekil + 1) % 3), soz(adlar[v.renk]), soz(L(f, "sarı", "yellow", "gelb"))].forEach((ic, i) => kart(f, s, 14 + i * 77, 4, ic));
      [1, 2, 3, 4].forEach((n, i) => s.add(f.text(45 + i * 77, 96, f.n(n) + ". " + L(f, "kart", "card", "Karte"), { size: 11 })));
      return s; },
    (v, f) => { const s = f.svg(320, 226);
      s.add(f.rect(8, 8, 304, 210, "ln"), f.circle(126, 92, 68, "ln"), f.circle(196, 92, 68, "ln"), f.circle(161, 140, 68, "ln"), yaz(f, 56, 30, "M"), yaz(f, 266, 30, "S"), yaz(f, 82, 196, "T"));
      [[v.mo, 92, 76], [v.so, 230, 76], [v.a, 161, 58], [v.b, 161, 108], [v.mt, 112, 134], [v.t, 161, 178], [v.sT, 210, 134], [v.dis, 288, 196]].forEach(([n, x, y]) => { if (n) s.add(f.text(x, y, f.n(n), { size: 13 })); });
      return s; },
    (v, f) => { const s = f.svg(320, 164); s.add(f.table(40, 8, [80, 80, 80], 28, [["p", "q", L(f, "lamba", "lamp", "Lampe")], ["1", "1", f.n(v.b11)], ["1", "0", f.n(v.b10)], ["0", "1", f.n(v.b01)], ["0", "0", f.n(v.b00)]])); return s; },
    (v, f) => { const s = f.svg(320, 92);
      s.add(f.rect(40, 8, 240, 76, "obj", 8), f.text(160, 30, v.t === 0 ? "p ∨ q′ ≡ 0" : "p ∧ q′ ≡ 1", { size: 15, cls: "b" }), f.text(160, 60, "q ⇔ r ≡ 0", { size: 15, cls: "b" }));
      return s; },
    (v, f) => { const s = f.svg(320, 130); s.add(f.table(10, 14, [100, 50, 50, 50, 50], 32, [[L(f, "sporcu", "player", "Spieler"), "A", "B", "C", "D"], [L(f, "gün", "days", "Tage"), f.n(v.g1), f.n(v.g2), f.n(v.g3), f.n(v.g4)], [L(f, "gol", "goals", "Tore"), f.n(v.h1), f.n(v.h2), f.n(v.h3), f.n(v.h4)]])); return s; },
  ]);
})();
