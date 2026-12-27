// MATEMATİK · 10. sınıf: denklem kurma problemleri, model yargıları ve cebir keşifleri (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-problem-cebir-dort.js aday değerleri tek tek dener.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const POZ = ANS.map((v) => `${v} > 0`);

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  // birim kareli koordinat düzlemi (iki eksende aynı birim)
  const kafes = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const u = Math.min((o.w || 264) / (xmax - xmin), (o.h || 190) / (ymax - ymin)), top = o.top || 18;
    const ox = 160 - ((xmin + xmax) / 2) * u, oy = top + ymax * u;
    const X = (x) => ox + x * u, Y = (y) => oy - y * u, adim = u < 9 ? 5 : u < 17 ? 2 : 1;
    for (let i = xmin; i <= xmax; i++) s.add(f.line(X(i), Y(ymin), X(i), Y(ymax), "grid"));
    for (let j = ymin; j <= ymax; j++) s.add(f.line(X(xmin), Y(j), X(xmax), Y(j), "grid"));
    s.add(f.arrow(X(xmin) - 4, Y(0), X(xmax) + 12, Y(0), "thin"), f.text(X(xmax) + 13, Y(0) - 5, o.xad || "x", { size: 11 }), f.arrow(X(0), Y(ymin) + 4, X(0), Y(ymax) - 10, "thin"), f.text(X(0) + 9, Y(ymax) - 9, o.yad || "y", { size: 11, a: "start", halo: true }));
    for (let i = xmin; i <= xmax; i++) if (i !== 0 && i % adim === 0) s.add(f.text(X(i), Y(0) + 12, eksi(i), { size: 10, halo: true }));
    for (let j = ymin; j <= ymax; j++) if (j !== 0 && j % adim === 0) s.add(f.text(X(0) - 5, Y(j) + 4, eksi(j), { size: 10, a: "end", halo: true }));
    return { X, Y, u, P: (x, y) => [X(x), Y(y)], alt: Y(ymin) };
  };
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps, figure) => ({ vars: { ...vars, ...FL }, where, text, statements, steps, figure });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const incele = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");

  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  // ---------- 1) Denklem kurma problemleri ----------
  const CIFT = [[3, 6], [10, 15], [12, 24], [20, 30], [24, 40], [21, 28], [30, 70], [14, 35], [18, 36], [36, 45], [40, 60], [24, 48], [30, 45], [4, 12], [5, 20], [6, 30], [12, 36], [20, 80], [15, 30], [8, 24], [9, 18], [33, 66], [6, 12], [10, 40], [30, 60], [18, 90]];
  const TRI = [[3, 4, 5, 3], [3, 4, 5, 4], [3, 4, 5, 5], [3, 4, 5, 6], [3, 4, 5, 7], [5, 12, 13, 2], [5, 12, 13, 3], [8, 15, 17, 2], [20, 21, 29, 1]];
  const sut = (t, i) => `pick(i, ${t.map((r) => r[i]).join(", ")})`;
  const PR = [
    // --- dik yönlerde iki bisikletli ---
    K({ i: { min: 1, max: 9 }, t: { values: [2, 3, 4] }, v: `${sut(TRI, 0)} * ${sut(TRI, 3)}`, w: `${sut(TRI, 1)} * ${sut(TRI, 3)}`, f: "w - v", D: `${sut(TRI, 2)} * ${sut(TRI, 3)} * t`, x: "v", d1: "w", d2: "f", d3: "D / (2 * t)", d4: "D / t" }, [...POZ],
      T("İki bisikletli aynı noktadan aynı anda, biri doğuya, diğeri kuzeye doğru sabit hızlarla yola çıkıyor. Kuzeye gidenin hızı doğuya gidenin hızından {f} km/sa fazladır. {t} saat sonra aralarındaki uzaklık {D} km olduğuna göre doğuya giden bisikletlinin hızı kaç km/sa'tir?",
        "Two cyclists start at the same time from the same point, one heading east and one north, at constant speeds. The northbound one is {f} km/h faster than the eastbound one. After {t} hours they are {D} km apart. How fast is the eastbound cyclist in km/h?",
        "Zwei Radfahrende starten gleichzeitig vom selben Punkt, einer nach Osten, einer nach Norden, mit konstanten Geschwindigkeiten. Die nach Norden fahrende Person ist {f} km/h schneller. Nach {t} Stunden sind sie {D} km voneinander entfernt. Wie schnell fährt die Person nach Osten (km/h)?"),
      L3(["Doğuya gidenin hızı v olsun; yollar {t}v ve {t}(v + {f}) km olup diktir.", "({t}v)² + ({t}(v + {f}))² = {D}² yazılır.", "v² + (v + {f})² = {=(D/t)*(D/t)} denkleminin pozitif kökü v = {x} olur."],
        ["Let the eastbound speed be v; the two paths {t}v and {t}(v + {f}) km are perpendicular.", "({t}v)² + ({t}(v + {f}))² = {D}².", "The positive root of v² + (v + {f})² = {=(D/t)*(D/t)} is v = {x}."],
        ["Geschwindigkeit nach Osten: v; die Wege {t}v und {t}(v + {f}) km stehen senkrecht.", "({t}v)² + ({t}(v + {f}))² = {D}².", "Die positive Lösung von v² + (v + {f})² = {=(D/t)*(D/t)} ist v = {x}."]),
      { unit: "km/sa", figure: (v, f) => {
        const s = f.svg(320, 190), O = [80, 156], K2 = [80, 156 - (110 * Math.min(v.w, 1.6 * v.v)) / (1.6 * v.v) - 14], k = (O[1] - K2[1]) / v.w, E = [80 + v.v * k, 156];
        const olc = Math.min(1, 190 / (E[0] - 80)); E[0] = 80 + (E[0] - 80) * olc; K2[1] = 156 - (156 - K2[1]) * olc;
        s.add(f.arrow(O[0], O[1], E[0], E[1], "ln"), f.arrow(O[0], O[1], K2[0], K2[1], "ln"), f.line(E[0], E[1], K2[0], K2[1], "dash"), f.polyline([[92, 156], [92, 144], [80, 144]], "thin"));
        nokta(f, s, O);
        s.add(et(f, E[0] + 4, E[1] + 16, L(f, "doğu", "east", "Ost")), et(f, K2[0] - 8, K2[1] + 2, L(f, "kuzey", "north", "Nord"), { a: "end" }), et(f, (E[0] + K2[0]) / 2 + 10, (E[1] + K2[1]) / 2 - 4, v.D + " km", { a: "start" }));
        return s;
      } }),
    // --- iki makine birlikte ---
    K({ i: { min: 1, max: CIFT.length }, x: sut(CIFT, 0), y: sut(CIFT, 1), Tt: "x * y / (x + y)", f: "y - x", d1: "y", d2: "2 * Tt", d3: "x + y", d4: "Tt + f" }, [...POZ],
      T("Bir baskı işini A makinesi tek başına, B makinesinin tek başına bitirdiği süreden {f} saat daha kısa sürede bitiriyor. İki makine birlikte çalıştığında iş {Tt} saatte bitiyor. A makinesi bu işi tek başına kaç saatte bitirir?",
        "Machine A alone finishes a printing job {f} hours faster than machine B alone. Working together the two machines finish it in {Tt} hours. How many hours does A need on its own?",
        "Maschine A erledigt einen Druckauftrag allein {f} Stunden schneller als Maschine B allein. Gemeinsam brauchen beide {Tt} Stunden. Wie viele Stunden braucht A allein?"),
      L3(["A süresi a olsun; B süresi a + {f} saattir.", "1/a + 1/(a + {f}) = 1/{Tt} yazılır; a² {if:f > 2 * Tt|+ {=f-2*Tt}|− {=2*Tt-f}}a − {=Tt*f} = 0 elde edilir.", "Pozitif kök a = {x} saattir."],
        ["Let A need a hours; then B needs a + {f}.", "1/a + 1/(a + {f}) = 1/{Tt}, i.e. a² {if:f > 2 * Tt|+ {=f-2*Tt}|− {=2*Tt-f}}a − {=Tt*f} = 0.", "The positive root is a = {x} hours."],
        ["A braucht a Stunden, B also a + {f}.", "1/a + 1/(a + {f}) = 1/{Tt}, also a² {if:f > 2 * Tt|+ {=f-2*Tt}|− {=2*Tt-f}}a − {=Tt*f} = 0.", "Die positive Lösung ist a = {x} Stunden."]),
      { unit: "saat", figure: (v, f) => {
        const s = f.svg(320, 160);
        [["A", 20], ["B", 180]].forEach(([ad, x]) => { kutu(f, s, x, 28, 120, 50); kutu(f, s, x + 24, 14, 72, 14, "liq"); s.add(f.text(x + 60, 60, ad, { size: 18, cls: "b" })); });
        s.add(f.text(80, 98, L(f, "a saat", "a hours", "a Stunden"), { size: 11 }), f.text(240, 98, L(f, "a + " + v.f + " saat", "a + " + v.f + " hours", "a + " + v.f + " Stunden"), { size: 11 }));
        s.add(f.polyline([[80, 108], [80, 122], [240, 122], [240, 108]], "ln"), f.line(160, 122, 160, 134, "ln"), et(f, 160, 150, L(f, "birlikte " + v.Tt + " saat", "together " + v.Tt + " hours", "zusammen " + v.Tt + " Stunden")));
        return s;
      } }),
    // --- meyve suyu iki kez seyreltme ---
    K({ i: { min: 1, max: 4 }, n: "pick(i, 4, 5, 8, 10)", m: { min: 1, max: 9 }, k: { min: 1, max: 6 }, V: "n * n * k", R: "m * m * k", x: "n * k * (n - m)", d1: "(V - R) / 2", d2: "V - R", d3: "n * m * k", d4: "R" }, [...POZ, "m < n", "V >= 16", "V <= 100"],
      T("Bir bidonda {V} L saf meyve suyu vardır. Bidondan x litre meyve suyu alınıp yerine x litre su konuluyor ve karıştırılıyor. Sonra karışımdan yine x litre alınıp yerine x litre su konuluyor. Sonunda bidonda {R} L saf meyve suyu kaldığına göre x kaçtır?",
        "A container holds {V} L of pure juice. x litres are taken out and replaced by x litres of water, then mixed. Then x litres of the mixture are taken out and replaced by x litres of water. In the end {R} L of pure juice remain. What is x?",
        "Ein Behälter enthält {V} L reinen Saft. x Liter werden entnommen, durch x Liter Wasser ersetzt und gemischt. Dann werden wieder x Liter der Mischung durch Wasser ersetzt. Am Ende sind noch {R} L reiner Saft darin. Wie groß ist x?"),
      L3(["Her işlemde saf meyve suyunun (1 − x/{V}) kadarı kalır.", "{V} · (1 − x/{V})² = {R} yazılır; 1 − x/{V} = {=m/n:k} (pozitif kök).", "Buradan x = {x} L."],
        ["Each step keeps the fraction (1 − x/{V}) of the pure juice.", "{V} · (1 − x/{V})² = {R}, so 1 − x/{V} = {=m/n:k} (positive root).", "Hence x = {x} L."],
        ["Jeder Schritt behält den Anteil (1 − x/{V}) des reinen Saftes.", "{V} · (1 − x/{V})² = {R}, also 1 − x/{V} = {=m/n:k} (positive Lösung).", "Daraus x = {x} L."]),
      { unit: "L", figure: (v, f) => {
        const s = f.svg(320, 150);
        [[14, L(f, "başlangıç", "start", "Start"), v.V + " L " + L(f, "saf", "pure", "rein")], [122, L(f, "1. işlem sonrası", "after step 1", "nach Schritt 1"), ""], [230, L(f, "2. işlem sonrası", "after step 2", "nach Schritt 2"), v.R + " L " + L(f, "saf", "pure", "rein")]].forEach(([x, ad, alt], i) => {
          s.add(f.rect(x, 26, 76, 80, i === 0 ? "liq" : "liq2"), f.rect(x, 26, 76, 80, "ln"), f.rect(x + 26, 14, 24, 12, "ln"), f.text(x + 38, 124, ad, { size: 10 }), f.text(x + 38, 140, alt, { size: 11 }));
        });
        s.add(f.arrow(94, 66, 118, 66, "ln"), f.arrow(202, 66, 226, 66, "ln"), et(f, 106, 56, "x L"), et(f, 214, 56, "x L"));
        return s;
      } }),
    // --- baba ve oğlunun yaşı ---
    K({ s: { min: 4, max: 8 }, c: { min: 1, max: 9 }, k: { values: [2, 3, 4] }, Fa: "s * s + c", t: "(s * s + c - k * s) / (k - 1)", x: "s", d1: "s * s + c", d2: "s + t", d3: "s - k", d4: "t" }, [...POZ, "(s * s + c - k * s) % (k - 1) == 0", "t >= 3", "t <= 30", "Fa >= s + 20", "Fa <= 60"],
      T("Bir babanın bugünkü yaşı, oğlunun bugünkü yaşının karesinden {c} fazladır. {t} yıl sonra babanın yaşı, oğlunun o günkü yaşının {k} katı olacaktır. Oğlu bugün kaç yaşındadır?",
        "A father's age today is {c} more than the square of his son's age today. In {t} years the father will be {k} times as old as his son will then be. How old is the son today?",
        "Das heutige Alter eines Vaters ist um {c} größer als das Quadrat des heutigen Alters seines Sohnes. In {t} Jahren wird der Vater {k}-mal so alt sein wie der Sohn. Wie alt ist der Sohn heute?"),
      L3(["Oğlun yaşı o ise babanın yaşı o² + {c} olur.", "o² + {c} + {t} = {k}(o + {t}) yazılır; o² − {k}o {if:c + t - k * t < 0|− {=k*t-c-t}|+ {=c+t-k*t}} = 0.", "Pozitif kök o = {x} yaştır."],
        ["If the son is o, the father is o² + {c}.", "o² + {c} + {t} = {k}(o + {t}), i.e. o² − {k}o {if:c + t - k * t < 0|− {=k*t-c-t}|+ {=c+t-k*t}} = 0.", "The positive root is o = {x}."],
        ["Sohn: o Jahre, Vater: o² + {c}.", "o² + {c} + {t} = {k}(o + {t}), also o² − {k}o {if:c + t - k * t < 0|− {=k*t-c-t}|+ {=c+t-k*t}} = 0.", "Die positive Lösung ist o = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 108);
        tablo(f, s, 16, 10, [100, 94, 94], [["", L(f, "Bugün", "Today", "Heute"), L(f, v.t + " yıl sonra", "in " + v.t + " years", "in " + v.t + " Jahren")], [L(f, "Oğul", "Son", "Sohn"), "o", "o + " + v.t], [L(f, "Baba", "Father", "Vater"), "o² + " + v.c, L(f, v.k + " · (o + " + v.t + ")", v.k + " · (o + " + v.t + ")", v.k + " · (o + " + v.t + ")")]], 28);
        return s;
      } }),
    // --- üstü açık kutu ---
    K({ h: { min: 2, max: 6 }, n: { min: 5, max: 12 }, V: "n * n * h", x: "n + 2 * h", d1: "n", d2: "n + h", d3: "n * n", d4: "n + 4 * h" }, [...POZ],
      T("Kare biçimli bir kartonun dört köşesinden kenar uzunluğu {h} cm olan kareler kesilip kenarlar yukarı katlanarak üstü açık bir kutu yapılıyor. Kutunun hacmi {V} cm³ olduğuna göre kartonun bir kenarı kaç cm'dir?",
        "Squares of side {h} cm are cut from the four corners of a square piece of cardboard and the sides are folded up to form an open box. The box has volume {V} cm³. How long is a side of the cardboard in cm?",
        "Aus den vier Ecken eines quadratischen Kartons werden Quadrate mit Seite {h} cm ausgeschnitten und die Ränder hochgeklappt, sodass eine offene Schachtel entsteht. Ihr Volumen ist {V} cm³. Wie lang ist eine Kartonseite (cm)?"),
      L3(["Kartonun kenarı k olsun; taban kenarı k − {=2*h} cm olur.", "(k − {=2*h})² · {h} = {V}, yani (k − {=2*h})² = {=n*n}.", "k − {=2*h} = {n} olduğundan k = {x} cm."],
        ["Let the side be k; the base has side k − {=2*h} cm.", "(k − {=2*h})² · {h} = {V}, so (k − {=2*h})² = {=n*n}.", "k − {=2*h} = {n}, hence k = {x} cm."],
        ["Kartonseite k; Bodenkante k − {=2*h} cm.", "(k − {=2*h})² · {h} = {V}, also (k − {=2*h})² = {=n*n}.", "k − {=2*h} = {n}, also k = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 190), W = 140, q = Math.max(18, (W * v.h) / v.x), x0 = 90, y0 = 24;
        kutu(f, s, x0, y0, W, W, "liq");
        [[x0, y0], [x0 + W - q, y0], [x0, y0 + W - q], [x0 + W - q, y0 + W - q]].forEach(([a, b]) => kutu(f, s, a, b, q, q, "obj"));
        s.add(f.rect(x0 + q, y0 + q, W - 2 * q, W - 2 * q, "dash"), et(f, x0 + q / 2, y0 - 7, v.h + " cm"), et(f, x0 - 8, y0 + q / 2 + 4, v.h + " cm", { a: "end" }), f.dimH(x0, x0 + W, y0 + W + 14, "k cm", true));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-orta-dort", topic: "mat-problemler", level: 2, ...PR[0], scenarios: [{}, ...PR.slice(1)] });

  // ---------- 2) Model yargıları ----------
  const eksen = (f, s, o) => {
    const x0 = 46, y0 = 24, w = 236, h = 128, X = (x) => x0 + (x / o.xm) * w, Y = (y) => y0 + h - (y / o.ym) * h;
    s.add(f.arrow(x0 - 6, Y(0), x0 + w + 18, Y(0), "thin"), f.arrow(x0, Y(0) + 6, x0, 10, "thin"), f.text(x0 + w + 18, Y(0) + 14, o.x, { size: 11 }), f.text(x0 + 8, 14, o.y, { size: 11, a: "start" }));
    const iz = (x, y) => { s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.line(x0, Y(y), X(x), Y(y), "dash"), et(f, X(x), Y(0) + 13, String(x)), et(f, x0 - 6, Y(y), String(y), { a: "end" })); };
    return { X, Y, P: (x, y) => [X(x), Y(y)], iz };
  };
  const PY = [
    // --- fıskiye: parabol ---
    yargi({ m: { min: 2, max: 6 }, k: { min: 1, max: 3 }, H: "k * m * m" }, [],
      incele("Bir fıskiyeden çıkan suyun izlediği yol, yatay uzaklığa (x, m) göre yüksekliği veren şekildeki parabolle modellenmiştir; tepe noktası şekilde işaretlidir.", "The path of water from a fountain is modelled by the parabola in the figure, giving height against horizontal distance x (m); the vertex is marked.", "Die Bahn des Wassers einer Fontäne wird durch die Parabel in der Abbildung modelliert (Höhe über der waagerechten Entfernung x in m); der Scheitel ist markiert."),
      [B("Su, atıldığı noktadan yatayda {=if(s1 == 1, 2 * m, m)} m uzakta yere düşer.", "The water lands {=if(s1 == 1, 2 * m, m)} m from the starting point horizontally.", "Das Wasser trifft waagerecht {=if(s1 == 1, 2 * m, m)} m vom Startpunkt entfernt auf.", "s1 == 1"),
        B("x = {=m-1} ve x = {=m+2-s2} noktalarında suyun yükseklikleri eşittir.", "The water has equal heights at x = {=m-1} and x = {=m+2-s2}.", "Bei x = {=m-1} und x = {=m+2-s2} ist das Wasser gleich hoch.", "s2 == 1"),
        B("x = 1 noktasında suyun yüksekliği {=if(s3 == 1, k * (2 * m - 1), k * (2 * m + 1))} m olur.", "At x = 1 the water is {=if(s3 == 1, k * (2 * m - 1), k * (2 * m + 1))} m high.", "Bei x = 1 ist das Wasser {=if(s3 == 1, k * (2 * m - 1), k * (2 * m + 1))} m hoch.", "s3 == 1")],
      L3(["Parabol: y = {H} − {if:k == 1||{k}}(x − {m})². Yere düşme x = {=2*m} olur.", "x = {m} doğrusuna göre eşit uzaklıktaki noktalarda yükseklik eşittir.", "x = 1 için y = {H} − {=k*(m-1)*(m-1)} = {=k*(2*m-1)} m."],
        ["The parabola is y = {H} − {if:k == 1||{k}}(x − {m})²; it lands at x = {=2*m}.", "Points at equal distance from x = {m} have equal heights.", "At x = 1: y = {H} − {=k*(m-1)*(m-1)} = {=k*(2*m-1)} m."],
        ["Parabel: y = {H} − {if:k == 1||{k}}(x − {m})²; Auftreffen bei x = {=2*m}.", "Punkte im gleichen Abstand von x = {m} liegen gleich hoch.", "Bei x = 1: y = {H} − {=k*(m-1)*(m-1)} = {=k*(2*m-1)} m."]),
      (v, f) => {
        const s = f.svg(320, 180), d = eksen(f, s, { xm: 2 * v.m + 1, ym: v.H * 1.2, x: "x (m)", y: "y (m)" });
        s.add(f.polyline(Array.from({ length: 61 }, (_, i) => { const x = (2 * v.m * i) / 60; return d.P(x, v.H - v.k * (x - v.m) * (x - v.m)); }), "plot"));
        d.iz(v.m, v.H); nokta(f, s, d.P(v.m, v.H));
        return s;
      }),
    // --- fiyat ve satış tablosu ---
    yargi({ M: { values: [40, 50, 60, 70] }, b: { min: 2, max: 5 }, t: { values: [10, 20] } }, [],
      incele("Bir kantinde bir ürünün satış sayısı fiyatın doğrusal bir fonksiyonudur; denemelerin sonuçları tabloda verilmiştir. Gelir = fiyat × satış sayısıdır.", "In a canteen the number of items sold is a linear function of the price; trial results are in the table. Revenue = price × number sold.", "In einer Kantine ist die verkaufte Stückzahl eine lineare Funktion des Preises; Versuchsergebnisse stehen in der Tabelle. Umsatz = Preis × Stückzahl."),
      [B("Fiyat {=M+10} TL olursa {=if(s1 == 1, b * (M - 10), b * (M + 10))} ürün satılır.", "At {=M+10} TL, {=if(s1 == 1, b * (M - 10), b * (M + 10))} items are sold.", "Bei {=M+10} TL werden {=if(s1 == 1, b * (M - 10), b * (M + 10))} Stück verkauft.", "s1 == 1"),
        B("Geliri en büyük yapan fiyat {=if(s2 == 1, M, M + 10)} TL'dir.", "The revenue is greatest at a price of {=if(s2 == 1, M, M + 10)} TL.", "Der Umsatz ist beim Preis {=if(s2 == 1, M, M + 10)} TL am größten.", "s2 == 1"),
        B("Fiyat {=M-t} TL iken elde edilen gelir, {=M+t+10*(1-s3)} TL iken elde edilen gelire eşittir.", "Revenue at {=M-t} TL equals revenue at {=M+t+10*(1-s3)} TL.", "Der Umsatz bei {=M-t} TL ist gleich dem bei {=M+t+10*(1-s3)} TL.", "s3 == 1")],
      L3(["Fiyat 10 TL artınca satış {=10*b} azalır: n(p) = {b}({=2*M} − p).", "Gelir g(p) = {b}p({=2*M} − p); en büyük değer p = {M} iken alınır.", "Gelir p = {M} doğrusuna göre simetriktir: {=M-t} ve {=M+t} TL eşit gelir verir."],
        ["Each 10 TL increase cuts sales by {=10*b}: n(p) = {b}({=2*M} − p).", "Revenue g(p) = {b}p({=2*M} − p), greatest at p = {M}.", "It is symmetric about p = {M}: {=M-t} and {=M+t} TL give equal revenue."],
        ["Je 10 TL Preiserhöhung sinkt der Absatz um {=10*b}: n(p) = {b}({=2*M} − p).", "Umsatz g(p) = {b}p({=2*M} − p), maximal bei p = {M}.", "Symmetrie zu p = {M}: {=M-t} und {=M+t} TL liefern gleichen Umsatz."]),
      (v, f) => {
        const s = f.svg(320, 76);
        tablo(f, s, 20, 10, [112, 56, 56, 56], [[L(f, "Fiyat (TL)", "Price (TL)", "Preis (TL)"), "10", "20", "30"], [L(f, "Satış (adet)", "Sold", "Verkauft"), String(v.b * (2 * v.M - 10)), String(v.b * (2 * v.M - 20)), String(v.b * (2 * v.M - 30))]], 28);
        return s;
      }),
    // --- iki internet tarifesi ---
    yargi({ F: { values: [100, 120, 150, 180, 200] }, n: { values: [4, 6, 8, 10] }, r: { values: [10, 15, 20, 25] }, e: { values: [4, 6, 8] }, G: "F + r * e", m: "n + e" }, [],
      incele("Aylık internet ücreti: A tarifesinde {n} GB kullanıma kadar sabit ücret, aşan her GB için {r} TL ek ücret alınır; B tarifesinde ücret sabittir. Grafik iki tarifeyi gösterir.", "Monthly internet cost: plan A charges a fixed fee up to {n} GB and {r} TL per extra GB; plan B charges a flat fee. The graph shows both plans.", "Monatliche Internetkosten: Tarif A hat bis {n} GB eine Grundgebühr und je weiteres GB {r} TL Zuschlag; Tarif B ist eine Flatrate. Das Diagramm zeigt beide Tarife."),
      [B("Ayda {=if(s1 == 1, m - 2, m + 2)} GB kullanan biri için A tarifesi daha ucuzdur.", "For {=if(s1 == 1, m - 2, m + 2)} GB per month plan A is cheaper.", "Bei {=if(s1 == 1, m - 2, m + 2)} GB im Monat ist Tarif A günstiger.", "s1 == 1"),
        B("İki tarifenin ücretleri {=if(s2 == 1, m, e)} GB kullanımda eşittir.", "The two plans cost the same at {=if(s2 == 1, m, e)} GB.", "Beide Tarife kosten bei {=if(s2 == 1, m, e)} GB gleich viel.", "s2 == 1"),
        B("{=m+4} GB kullanan biri A tarifesinde B tarifesine göre {=if(s3 == 1, 4 * r, r * (e + 4))} TL fazla öder.", "Using {=m+4} GB costs {=if(s3 == 1, 4 * r, r * (e + 4))} TL more on plan A than on plan B.", "Bei {=m+4} GB zahlt man in Tarif A {=if(s3 == 1, 4 * r, r * (e + 4))} TL mehr als in Tarif B.", "s3 == 1")],
      L3(["A tarifesi {n} GB sonrasında her GB için {r} TL artar; B sabit {G} TL'dir.", "{F} + {r}(x − {n}) = {G} denkleminden x = {m} GB.", "{=m+4} GB'de A: {=G+4*r} TL, B: {G} TL; fark {=4*r} TL."],
        ["Plan A rises by {r} TL per GB after {n} GB; plan B stays at {G} TL.", "{F} + {r}(x − {n}) = {G} gives x = {m} GB.", "At {=m+4} GB: A {=G+4*r} TL, B {G} TL; difference {=4*r} TL."],
        ["Tarif A steigt ab {n} GB um {r} TL je GB; Tarif B bleibt bei {G} TL.", "{F} + {r}(x − {n}) = {G} ergibt x = {m} GB.", "Bei {=m+4} GB: A {=G+4*r} TL, B {G} TL; Differenz {=4*r} TL."]),
      (v, f) => {
        const s = f.svg(320, 184), son = v.m + 5, ym = Math.max(v.F + v.r * (son - v.n), v.G) * 1.08, d = eksen(f, s, { xm: v.m + 6, ym, x: "GB", y: "TL" });
        s.add(f.polyline([d.P(0, v.F), d.P(v.n, v.F), d.P(son, v.F + v.r * (son - v.n))], "plot"), f.line(d.X(0), d.Y(v.G), d.X(son), d.Y(v.G), "ln"));
        d.iz(v.n, v.F); s.add(et(f, d.X(0) - 6, d.Y(v.G) + 4, String(v.G), { a: "end" }));
        s.add(et(f, d.X(son) + 4, d.Y(v.F + v.r * (son - v.n)) + 4, "A", { a: "start" }), et(f, d.X(1.5), d.Y(v.G) - 6, "B"));
        return s;
      }),
    // --- duvara dayalı bahçe çiti ---
    yargi({ q: { min: 3, max: 12 }, a: { min: 1, max: 2 }, P: "4 * q", A: "2 * q * q" }, [],
      incele("{P} m çit ile bir kenarı duvar olan dikdörtgen biçimli bir bahçe yapılacaktır. Duvara dik kenarlar x m'dir; bahçenin alanı şekildeki parabolle modellenmiştir.", "A rectangular garden with one side along a wall is fenced with {P} m of fence. The sides perpendicular to the wall are x m; the area is modelled by the parabola.", "Ein rechteckiger Garten mit einer Seite an der Mauer wird mit {P} m Zaun begrenzt. Die Seiten senkrecht zur Mauer sind x m; die Fläche zeigt die Parabel."),
      [B("Bahçenin alanı en çok {=if(s1 == 1, A, 4 * q * q)} m² olabilir.", "The garden can have an area of at most {=if(s1 == 1, A, 4 * q * q)} m².", "Der Garten kann höchstens {=if(s1 == 1, A, 4 * q * q)} m² groß sein.", "s1 == 1"),
        B("x = {=q-a} ve x = {=q+a+1-s2} için bahçenin alanları eşittir.", "The garden has equal areas for x = {=q-a} and x = {=q+a+1-s2}.", "Für x = {=q-a} und x = {=q+a+1-s2} sind die Flächen gleich.", "s2 == 1"),
        B("Alan en büyükken duvara paralel kenar, duvara dik kenarın {=1+s3} katıdır.", "When the area is greatest, the side parallel to the wall is {=1+s3} times the perpendicular side.", "Bei größter Fläche ist die Seite parallel zur Mauer {=1+s3}-mal so lang wie die senkrechte.", "s3 == 1")],
      L3(["Alan A(x) = x({P} − 2x) olur; tepe x = {q} noktasındadır, en büyük alan {A} m².", "Tepeye göre simetrik x değerleri aynı alanı verir: {=q-a} ve {=q+a}.", "x = {q} iken paralel kenar {P} − {=2*q} = {=2*q} m, yani dik kenarın 2 katıdır."],
        ["Area A(x) = x({P} − 2x); the vertex is at x = {q}, the maximum is {A} m².", "Values symmetric about {q} give equal area: {=q-a} and {=q+a}.", "At x = {q} the parallel side is {P} − {=2*q} = {=2*q} m, twice the other."],
        ["Fläche A(x) = x({P} − 2x); Scheitel bei x = {q}, Maximum {A} m².", "Zu {q} symmetrische Werte liefern gleiche Fläche: {=q-a} und {=q+a}.", "Bei x = {q} ist die parallele Seite {P} − {=2*q} = {=2*q} m, also doppelt so lang."]),
      (v, f) => {
        const s = f.svg(320, 180), d = eksen(f, s, { xm: 2 * v.q + 1, ym: v.A * 1.2, x: "x (m)", y: L(f, "alan (m²)", "area (m²)", "Fläche (m²)") });
        s.add(f.polyline(Array.from({ length: 61 }, (_, i) => { const x = (2 * v.q * i) / 60; return d.P(x, x * (v.P - 2 * x)); }), "plot"));
        s.add(et(f, d.X(2 * v.q), d.Y(0) + 13, String(2 * v.q)), et(f, d.X(0) - 6, d.Y(0) + 4, "0", { a: "end" }));
        return s;
      }),
    // --- iki depo ---
    yargi({ r1: { values: [20, 30, 40, 50] }, r2: { values: [10, 15, 20, 30] }, t0: { min: 3, max: 8 }, b: { values: [50, 100, 150, 200] }, a: "b + (r1 + r2) * t0", Ta: "a / r1" }, ["a % r1 == 0", "r1 != r2"],
      incele("A deposunda {a} L su vardır ve dakikada {r1} L boşalmaktadır. B deposunda {b} L su vardır ve aynı anda dakikada {r2} L dolmaktadır. Grafik su miktarlarını gösterir.", "Tank A holds {a} L and drains at {r1} L per minute. Tank B holds {b} L and at the same time fills at {r2} L per minute. The graph shows the amounts.", "Tank A enthält {a} L und entleert sich mit {r1} L pro Minute. Tank B enthält {b} L und füllt sich gleichzeitig mit {r2} L pro Minute. Das Diagramm zeigt die Mengen."),
      [B("İki depodaki su miktarları {=if(s1 == 1, t0, t0 + 1)}. dakikanın sonunda eşitlenir.", "The amounts are equal after {=if(s1 == 1, t0, t0 + 1)} minutes.", "Nach {=if(s1 == 1, t0, t0 + 1)} Minuten sind die Mengen gleich.", "s1 == 1"),
        B("A deposu {=if(s2 == 1, Ta, Ta + 2)} dakikada tamamen boşalır.", "Tank A is empty after {=if(s2 == 1, Ta, Ta + 2)} minutes.", "Tank A ist nach {=if(s2 == 1, Ta, Ta + 2)} Minuten leer.", "s2 == 1"),
        B("A deposu boşaldığı anda B deposunda {=if(s3 == 1, b + r2 * Ta, r2 * Ta)} L su bulunur.", "When tank A becomes empty, tank B holds {=if(s3 == 1, b + r2 * Ta, r2 * Ta)} L.", "Wenn Tank A leer ist, enthält Tank B {=if(s3 == 1, b + r2 * Ta, r2 * Ta)} L.", "s3 == 1")],
      L3(["{a} − {r1}t = {b} + {r2}t denkleminden t = {t0} dakika.", "{a} − {r1}t = 0 için t = {Ta} dakika.", "O anda B'de {b} + {r2} · {Ta} = {=b+r2*Ta} L su vardır."],
        ["{a} − {r1}t = {b} + {r2}t gives t = {t0} minutes.", "{a} − {r1}t = 0 gives t = {Ta} minutes.", "Then B holds {b} + {r2} · {Ta} = {=b+r2*Ta} L."],
        ["{a} − {r1}t = {b} + {r2}t ergibt t = {t0} Minuten.", "{a} − {r1}t = 0 ergibt t = {Ta} Minuten.", "Dann enthält B {b} + {r2} · {Ta} = {=b+r2*Ta} L."]),
      (v, f) => {
        const xm = v.Ta, ym = Math.max(v.a, v.b + v.r2 * v.Ta) * 1.1;
        const s = f.svg(320, 180), d = eksen(f, s, { xm: xm * 1.05, ym, x: "t (dk)", y: "L" });
        s.add(f.line(d.X(0), d.Y(v.a), d.X(xm), d.Y(0), "plot"), f.line(d.X(0), d.Y(v.b), d.X(xm), d.Y(v.b + v.r2 * xm), "ln"));
        s.add(et(f, d.X(0) - 6, d.Y(v.a) + 4, String(v.a), { a: "end" }), et(f, d.X(0) - 6, d.Y(v.b) + 4, String(v.b), { a: "end" }), et(f, d.X(xm * 0.12) + 14, d.Y(v.a * 0.88) - 6, "A"), et(f, d.X(xm * 0.93), d.Y(v.b + v.r2 * xm * 0.93) - 8, "B"));
        return s;
      }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-yargi-dort", topic: "mat-problemler", level: 2, type: "statements", ...PY[0], scenarios: [{}, ...PY.slice(1)] });

  // ---------- 3) Açık uçlu cebir keşifleri ----------
  const CK = [
    // --- kökler ve katsayılar ---
    {
      vars: { u: { min: 2, max: 7 }, w: { min: 5, max: 12 }, S: "u + w", P: "u * w" },
      where: ["w >= u + 2", "u != 3 || w != 5"],
      text: T("Bir öğrenci, bazı ikinci derece denklemlerin kökleriyle katsayıları arasındaki ilişkiyi inceliyor; ilk bulguları tablodadır. Aynı ilişkiden yararlanarak x² − {S}x + {P} = 0 denklemiyle ilgili aşağıdaki soruları cevaplayınız.",
        "A student studies how the roots of quadratic equations relate to their coefficients; the first findings are in the table. Use the same relationship to answer the questions about x² − {S}x + {P} = 0.",
        "Jemand untersucht den Zusammenhang zwischen Lösungen und Koeffizienten quadratischer Gleichungen; erste Ergebnisse stehen in der Tabelle. Beantworte damit die Fragen zu x² − {S}x + {P} = 0."),
      figure: (v, f) => {
        const s = f.svg(320, 132);
        tablo(f, s, 20, 10, [150, 130], [[L(f, "Denklem", "Equation", "Gleichung"), L(f, "Kökler", "Roots", "Lösungen")], ["x² − 5x + 6 = 0", "2, 3"], ["x² − 7x + 10 = 0", "2, 5"], ["x² − 8x + 15 = 0", "3, 5"]], 28);
        return s;
      },
      parts: [
        say(2, "S", ["Köklerin toplamı kaçtır?", "What is the sum of the roots?", "Wie groß ist die Summe der Lösungen?"], ["Tablodaki örüntüye göre toplam, x'in katsayısının ters işaretlisidir: {S}.", "As in the table, the sum is the negative of the coefficient of x: {S}.", "Wie in der Tabelle ist die Summe das Negative des x-Koeffizienten: {S}."]),
        say(2, "P", ["Köklerin çarpımı kaçtır?", "What is the product of the roots?", "Wie groß ist das Produkt der Lösungen?"], ["Çarpım sabit terime eşittir: {P}.", "The product equals the constant term: {P}.", "Das Produkt ist das absolute Glied: {P}."]),
        say(2, "S * S - 2 * P", ["Köklerin kareleri toplamı kaçtır?", "What is the sum of the squares of the roots?", "Wie groß ist die Summe der Quadrate der Lösungen?"], ["x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = {=S*S} − {=2*P} = {=S*S-2*P}.", "x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = {=S*S} − {=2*P} = {=S*S-2*P}.", "x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = {=S*S} − {=2*P} = {=S*S-2*P}."]),
        say(2, "4 * P", ["Kökleri bu denklemin köklerinin 2 katı olan x² − bx + c = 0 denkleminde c kaçtır?", "The equation x² − bx + c = 0 has roots twice as large as the given ones. What is c?", "Die Gleichung x² − bx + c = 0 hat doppelt so große Lösungen. Wie groß ist c?"], ["c yeni köklerin çarpımıdır: 2x₁ · 2x₂ = 4 · {P} = {=4*P}.", "c is the product of the new roots: 2x₁ · 2x₂ = 4 · {P} = {=4*P}.", "c ist das Produkt der neuen Lösungen: 2x₁ · 2x₂ = 4 · {P} = {=4*P}."]),
        yazi(["x² + bx + c = 0 denkleminin kökleri r ve t ise r + t = −b olduğunu gösteriniz.", "Show that if r and t are the roots of x² + bx + c = 0, then r + t = −b.", "Zeige: Sind r und t die Lösungen von x² + bx + c = 0, so gilt r + t = −b."],
          ["Kökleri r ve t olan, baş katsayısı 1 olan denklem (x − r)(x − t) = 0 biçimindedir. Açılırsa x² − (r + t)x + rt = 0 olur. x² + bx + c ile katsayılar karşılaştırılırsa b = −(r + t) ve c = rt bulunur; demek ki r + t = −b.", "The monic equation with roots r and t is (x − r)(x − t) = 0. Expanding gives x² − (r + t)x + rt = 0. Comparing with x² + bx + c gives b = −(r + t) and c = rt, so r + t = −b.", "Die normierte Gleichung mit den Lösungen r und t ist (x − r)(x − t) = 0, ausmultipliziert x² − (r + t)x + rt = 0. Koeffizientenvergleich mit x² + bx + c liefert b = −(r + t) und c = rt, also r + t = −b."],
          [["Denklemi (x − r)(x − t) = 0 biçiminde yazar.", "Writes the equation as (x − r)(x − t) = 0.", "Schreibt (x − r)(x − t) = 0."], ["Çarpımı açar.", "Expands the product.", "Multipliziert aus."], ["Katsayıları karşılaştırıp sonucu yazar.", "Compares coefficients and concludes.", "Vergleicht die Koeffizienten und schließt."]]),
      ],
    },
    // --- tam kareye tamamlama karoları ---
    {
      vars: { a: { min: 2, max: 7 }, e: { min: 1, max: 6 }, n: "a + e", c: "n * n - a * a", B2: "2 * a" },
      where: [],
      text: T("Şekilde alanı x² + {B2}x olan bir düzen görülüyor: kenarı x olan bir kare ile kenarları x ve {a} olan iki dikdörtgen. x² + {B2}x = {c} denklemi (x > 0) bu düzen tam kareye tamamlanarak çözülecektir.",
        "The figure shows a shape of area x² + {B2}x: a square of side x and two rectangles with sides x and {a}. The equation x² + {B2}x = {c} (x > 0) is solved by completing the square.",
        "Die Abbildung zeigt eine Figur mit Fläche x² + {B2}x: ein Quadrat der Seite x und zwei Rechtecke mit den Seiten x und {a}. Die Gleichung x² + {B2}x = {c} (x > 0) wird durch quadratische Ergänzung gelöst."),
      figure: (v, f) => {
        const s = f.svg(320, 190), X = 110, aw = Math.max(32, Math.min(64, (X * v.a) / Math.max(v.e, 1) / 2)), x0 = 80, y0 = 22;
        kutu(f, s, x0, y0, X, X, "liq"); kutu(f, s, x0 + X, y0, aw, X, "liq2"); kutu(f, s, x0, y0 + X, X, aw, "liq2");
        s.add(f.rect(x0 + X, y0 + X, aw, aw, "dash"), et(f, x0 + X / 2, y0 + X / 2 + 4, "x²"), et(f, x0 + X / 2, y0 - 8, "x"), et(f, x0 - 10, y0 + X / 2 + 4, "x", { a: "end" }), et(f, x0 + X + aw / 2, y0 - 8, String(v.a)), et(f, x0 - 10, y0 + X + aw / 2 + 4, String(v.a), { a: "end" }), et(f, x0 + X + aw / 2, y0 + X + aw / 2 + 4, "?"));
        return s;
      },
      parts: [
        say(2, "a * a", ["Kesikli çizgiyle gösterilen eksik karenin alanı kaç birimkaredir?", "What is the area of the missing square (dashed)?", "Wie groß ist die Fläche des fehlenden Quadrats (gestrichelt)?"], ["Eksik kare {a} × {a} boyutundadır: {=a*a}.", "The missing square is {a} × {a}: {=a*a}.", "Das fehlende Quadrat ist {a} × {a}: {=a*a}."]),
        say(2, "n * n", ["Denklemi (x + {a})² = k biçimine getirdiğinizde k kaç olur?", "Writing the equation as (x + {a})² = k, what is k?", "Schreibt man die Gleichung als (x + {a})² = k, wie groß ist k?"], ["İki tarafa {=a*a} eklenir: (x + {a})² = {c} + {=a*a} = {=n*n}.", "Add {=a*a} to both sides: (x + {a})² = {c} + {=a*a} = {=n*n}.", "Auf beiden Seiten {=a*a} addieren: (x + {a})² = {c} + {=a*a} = {=n*n}."]),
        say(2, "e", ["Denklemin pozitif kökü kaçtır?", "What is the positive root?", "Wie groß ist die positive Lösung?"], ["x + {a} = {n}, x = {e}.", "x + {a} = {n}, x = {e}.", "x + {a} = {n}, x = {e}."]),
        say(2, "-n * n", ["y = x² + {B2}x − {c} fonksiyonunun alabileceği en küçük değer kaçtır?", "What is the smallest value of y = x² + {B2}x − {c}?", "Was ist der kleinste Wert von y = x² + {B2}x − {c}?"], ["y = (x + {a})² − {=n*n}; en küçük değer −{=n*n}.", "y = (x + {a})² − {=n*n}; the minimum is −{=n*n}.", "y = (x + {a})² − {=n*n}; Minimum −{=n*n}."]),
        yazi(["Denklemin ikinci kökü neden şekille bulunamaz? Kökü hesaplayıp açıklayınız.", "Why can the second root not be found from the figure? Compute it and explain.", "Warum lässt sich die zweite Lösung nicht aus der Figur ablesen? Berechne sie und erkläre."],
          ["(x + {a})² = {=n*n} denkleminden x + {a} = ±{n} olur; ikinci kök x = −{=n+a} sayısıdır. Şekilde x bir kenar uzunluğudur ve negatif olamaz, bu yüzden model yalnız pozitif kökü verir; denklem ise iki kökü de sağlar.", "(x + {a})² = {=n*n} gives x + {a} = ±{n}; the second root is x = −{=n+a}. In the figure x is a side length and cannot be negative, so the model shows only the positive root, while the equation has both.", "Aus (x + {a})² = {=n*n} folgt x + {a} = ±{n}; die zweite Lösung ist x = −{=n+a}. In der Figur ist x eine Seitenlänge und nicht negativ, daher zeigt das Modell nur die positive Lösung."],
          [["İkinci kökü −{=n+a} bulur.", "Finds the second root −{=n+a}.", "Findet die zweite Lösung −{=n+a}."], ["Karekökün iki işaretini gösterir.", "Shows both signs of the square root.", "Zeigt beide Vorzeichen der Wurzel."], ["x'in uzunluk olduğu için negatif olamayacağını söyler.", "Says x is a length and cannot be negative.", "Sagt, dass x als Länge nicht negativ sein kann."]]),
      ],
    },
    // --- işaret tablosu ---
    {
      vars: { a: { min: 1, max: 5 }, g: { min: 2, max: 5 }, h: { min: 1, max: 5 }, c: "a + g", b: "c + h" },
      where: [],
      text: T("f(x) = (x − {a})(x − {b}) / (x − {c}) fonksiyonu için tabloda çarpanların işaretleri verilmiş, f satırı boş bırakılmıştır.",
        "For f(x) = (x − {a})(x − {b}) / (x − {c}) the table gives the signs of the factors; the row for f is left blank.",
        "Für f(x) = (x − {a})(x − {b}) / (x − {c}) zeigt die Tabelle die Vorzeichen der Faktoren; die Zeile für f ist leer."),
      figure: (v, f) => {
        const s = f.svg(320, 164), x = (i) => ["x − " + v.a, "x − " + v.c, "x − " + v.b][i];
        tablo(f, s, 10, 10, [60, 60, 60, 60, 60], [["x", "x < " + v.a, v.a + " – " + v.c, v.c + " – " + v.b, "x > " + v.b], [x(0), "−", "+", "+", "+"], [x(1), "−", "−", "+", "+"], [x(2), "−", "−", "−", "+"], ["f(x)", "?", "?", "?", "?"]], 28);
        return s;
      },
      parts: [
        say(2, "a + b - c", ["f(x) ≤ 0 eşitsizliğini sağlayan pozitif tam sayıların sayısı kaçtır?", "How many positive integers satisfy f(x) ≤ 0?", "Wie viele positive ganze Zahlen erfüllen f(x) ≤ 0?"], ["f ≤ 0 için x ≤ {a} ya da {c} < x ≤ {b}; pozitif tam sayılar {a} + {=b-c} = {=a+b-c} tanedir.", "f ≤ 0 for x ≤ {a} or {c} < x ≤ {b}; positive integers: {a} + {=b-c} = {=a+b-c}.", "f ≤ 0 für x ≤ {a} oder {c} < x ≤ {b}; positive ganze Zahlen: {a} + {=b-c} = {=a+b-c}."]),
        say(2, "a * (a + 1) / 2 + (b * (b + 1) - c * (c + 1)) / 2", ["Bu pozitif tam sayıların toplamı kaçtır?", "What is the sum of these positive integers?", "Wie groß ist die Summe dieser positiven ganzen Zahlen?"], ["x ≤ {a} olanların toplamı {=a*(a+1)/2}; {=c+1} ile {b} arasındakilerin (uçlar dâhil) toplamı {=(b*(b+1)-c*(c+1))/2}. Toplam {=a*(a+1)/2+(b*(b+1)-c*(c+1))/2}.", "1 to {a} adds to {=a*(a+1)/2}; {=c+1} to {b} adds to {=(b*(b+1)-c*(c+1))/2}; total {=a*(a+1)/2+(b*(b+1)-c*(c+1))/2}.", "1 bis {a}: {=a*(a+1)/2}; {=c+1} bis {b}: {=(b*(b+1)-c*(c+1))/2}; zusammen {=a*(a+1)/2+(b*(b+1)-c*(c+1))/2}."]),
        say(2, "a * b / (-c)", ["f(0) kaçtır? (Kesir olarak yazabilirsiniz.)", "What is f(0)? (A fraction is fine.)", "Wie groß ist f(0)? (Als Bruch möglich.)"], ["f(0) = (−{a})(−{b}) / (−{c}) = −{=a*b/c:k}.", "f(0) = (−{a})(−{b}) / (−{c}) = −{=a*b/c:k}.", "f(0) = (−{a})(−{b}) / (−{c}) = −{=a*b/c:k}."], { kesir: true }),
        say(2, "c", ["f(x) ifadesini tanımsız yapan x değeri kaçtır?", "For which x is f(x) not defined?", "Für welches x ist f(x) nicht definiert?"], ["Payda x − {c} = 0 iken f tanımsızdır: x = {c}.", "f is not defined when x − {c} = 0: x = {c}.", "f ist für x − {c} = 0 nicht definiert: x = {c}."]),
        yazi(["f(x) ≤ 0 eşitsizliğini çözerken iki tarafı (x − {c}) ile çarpmak neden doğru olmaz? Açıklayınız.", "Why is it wrong to multiply both sides of f(x) ≤ 0 by (x − {c})? Explain.", "Warum darf man beide Seiten von f(x) ≤ 0 nicht mit (x − {c}) multiplizieren? Erkläre."],
          ["x − {c} ifadesi x > {c} iken pozitif, x < {c} iken negatiftir. Negatif bir sayıyla çarpmak eşitsizliğin yönünü çevirir; işareti bilinmeden çarpılırsa x < {c} bölümünde çözüm yanlış çıkar. Bu yüzden işaret tablosu kullanılır (ve x = {c} dışarıda bırakılır).", "x − {c} is positive for x > {c} and negative for x < {c}. Multiplying by a negative number reverses the inequality, so without knowing the sign the solution for x < {c} comes out wrong. Use a sign table and exclude x = {c}.", "x − {c} ist für x > {c} positiv, für x < {c} negativ. Multiplikation mit einer negativen Zahl dreht das Zeichen um; ohne Vorzeichen wird die Lösung für x < {c} falsch. Deshalb Vorzeichentabelle und x = {c} ausschließen."],
          [["İşaretin x'e göre değiştiğini söyler.", "Says the sign depends on x.", "Sagt, dass das Vorzeichen von x abhängt."], ["Negatifle çarpınca yönün değiştiğini belirtir.", "Notes the inequality flips for a negative factor.", "Nennt die Umkehrung bei negativem Faktor."], ["x = {c} değerinin çözümde olamayacağını söyler.", "Says x = {c} is excluded.", "Schließt x = {c} aus."]]),
      ],
    },
    // --- altın dikdörtgen ---
    {
      vars: { s: { min: 10, max: 40 } },
      where: [],
      text: T("Kısa kenarı {s} cm olan dikdörtgen biçimli bir kartın uzun kenarının kısa kenarına oranı φ'dir. Karttan şekildeki gibi bir kare kesilince kalan küçük dikdörtgen, ilk karta benzer oluyor. Bu koşul φ² − φ − 1 = 0 denklemini verir. (√5 ≈ 2,24 alınız.)",
        "A rectangular card has short side {s} cm and the ratio of long to short side is φ. After cutting off a square as in the figure, the remaining small rectangle is similar to the original card. This gives φ² − φ − 1 = 0. (Take √5 ≈ 2.24.)",
        "Eine rechteckige Karte hat die kurze Seite {s} cm; das Verhältnis lange : kurze Seite ist φ. Schneidet man wie in der Abbildung ein Quadrat ab, ist das Restrechteck der Karte ähnlich. Daraus folgt φ² − φ − 1 = 0. (Nimm √5 ≈ 2,24.)"),
      figure: (v, f) => {
        const s = f.svg(320, 190), h = 130, w = h * 1.618, x0 = (320 - w) / 2, y0 = 16;
        kutu(f, s, x0, y0, w, h, "liq2"); kutu(f, s, x0, y0, h, h, "liq");
        s.add(et(f, x0 + h / 2, y0 + h / 2 + 4, L(f, "kare", "square", "Quadrat")), et(f, x0 - 8, y0 + h / 2 + 4, v.s + " cm", { a: "end" }), f.dimH(x0, x0 + w, y0 + h + 16, "φ · " + v.s + " cm", true));
        return s;
      },
      parts: [
        say(2, "162 * s / 100", ["Kartın uzun kenarı yaklaşık kaç cm'dir?", "About how long is the long side of the card in cm?", "Etwa wie lang ist die lange Kartenseite (cm)?"], ["φ = (1 + √5)/2 ≈ 1,62; uzun kenar 1,62 · {s} = {=162*s/100} cm.", "φ = (1 + √5)/2 ≈ 1.62; long side 1.62 · {s} = {=162*s/100} cm.", "φ = (1 + √5)/2 ≈ 1,62; lange Seite 1,62 · {s} = {=162*s/100} cm."]),
        say(2, "62 * s / 100", ["Kalan küçük dikdörtgenin kısa kenarı yaklaşık kaç cm'dir?", "About how long is the short side of the remaining rectangle in cm?", "Etwa wie lang ist die kurze Seite des Restrechtecks (cm)?"], ["Uzun kenardan kare kenarı çıkar: {=162*s/100} − {s} = {=62*s/100} cm.", "Long side minus square side: {=162*s/100} − {s} = {=62*s/100} cm.", "Lange Seite minus Quadratseite: {=162*s/100} − {s} = {=62*s/100} cm."]),
        say(2, "3", ["x² − x − 1 = 0 denkleminin köklerinin kareleri toplamı kaçtır?", "What is the sum of the squares of the roots of x² − x − 1 = 0?", "Wie groß ist die Quadratsumme der Lösungen von x² − x − 1 = 0?"], ["Kökler toplamı 1, çarpımı −1: 1² − 2 · (−1) = 3.", "Sum 1, product −1: 1² − 2 · (−1) = 3.", "Summe 1, Produkt −1: 1² − 2 · (−1) = 3."]),
        say(2, "62 * s * s / 100", ["Kalan küçük dikdörtgenin alanı yaklaşık kaç cm²'dir?", "About what is the area of the remaining rectangle in cm²?", "Etwa wie groß ist die Fläche des Restrechtecks (cm²)?"], ["{s} · {=62*s/100} = {=62*s*s/100} cm².", "{s} · {=62*s/100} = {=62*s*s/100} cm².", "{s} · {=62*s/100} = {=62*s*s/100} cm²."]),
        yazi(["Benzerlikten φ² − φ − 1 = 0 denkleminin nasıl elde edildiğini gösteriniz.", "Show how similarity leads to φ² − φ − 1 = 0.", "Zeige, wie die Ähnlichkeit auf φ² − φ − 1 = 0 führt."],
          ["Kısa kenar 1 alınırsa uzun kenar φ olur. Kare kesilince kalan dikdörtgenin kenarları 1 ve φ − 1'dir; uzun kenarı 1, kısa kenarı φ − 1 olur. Benzerlikten φ / 1 = 1 / (φ − 1) yazılır. İçler dışlar çarpımıyla φ(φ − 1) = 1, yani φ² − φ − 1 = 0 bulunur.", "With short side 1 the long side is φ. After cutting the square the sides are 1 and φ − 1; the long one is 1. Similarity gives φ / 1 = 1 / (φ − 1), so φ(φ − 1) = 1, i.e. φ² − φ − 1 = 0.", "Mit kurzer Seite 1 ist die lange φ. Das Restrechteck hat die Seiten 1 und φ − 1. Aus der Ähnlichkeit folgt φ / 1 = 1 / (φ − 1), also φ(φ − 1) = 1, d. h. φ² − φ − 1 = 0."],
          [["Kalan kenarları 1 ve φ − 1 olarak belirler.", "Identifies the remaining sides 1 and φ − 1.", "Bestimmt die Restseiten 1 und φ − 1."], ["Benzerlik oranını doğru kurar.", "Sets up the similarity ratio correctly.", "Stellt das Verhältnis richtig auf."], ["Denklemi elde eder.", "Obtains the equation.", "Erhält die Gleichung."]]),
      ],
    },
    // --- parametreli denklem ---
    {
      vars: { p: { min: 4, max: 11 }, r: { min: 1, max: 6 } },
      where: ["r <= p - 2"],
      text: T("m bir gerçek sayı olmak üzere x² − {=2*p}x + m = 0 denklemi y = x² − {=2*p}x + m parabolüyle inceleniyor. Parabol x eksenini x = {r} noktasında kesecek biçimde seçilmiştir.",
        "For a real number m, consider x² − {=2*p}x + m = 0 with the parabola y = x² − {=2*p}x + m. The parabola is chosen so that it meets the x-axis at x = {r}.",
        "Für eine reelle Zahl m betrachte x² − {=2*p}x + m = 0 mit der Parabel y = x² − {=2*p}x + m. Die Parabel wird so gewählt, dass sie die x-Achse bei x = {r} schneidet."),
      figure: (v, f) => {
        const s = f.svg(320, 182), xm = 2 * v.p + 1, x0 = 30, w = 262, X = (x) => x0 + (x / xm) * w, ust = Math.max(2 * v.p * v.r - v.r * v.r, (v.p - v.r) * (v.p - v.r)), Y = (y) => 84 - (y / ust) * 60;
        const g = (x) => (x - v.r) * (x - (2 * v.p - v.r));
        s.add(f.arrow(x0 - 10, Y(0), 308, Y(0), "thin"), f.arrow(X(0), 172, X(0), 8, "thin"), f.text(305, Y(0) - 8, "x", { size: 11 }), f.text(X(0) - 7, 16, "y", { size: 11, a: "end" }));
        s.add(f.polyline(Array.from({ length: 61 }, (_, i) => { const x = (2 * v.p * i) / 60; return [X(x), Math.min(176, Math.max(8, Y(g(x))))]; }), "plot"), f.line(X(v.p), 12, X(v.p), 174, "dash"));
        nokta(f, s, [X(v.r), Y(0)]);
        s.add(et(f, X(v.r) - 4, Y(0) + 16, String(v.r), { a: "end" }), et(f, X(v.p) + 5, 18, "x = " + v.p, { a: "start" }));
        return s;
      },
      parts: [
        say(2, "2 * p * r - r * r", ["m kaçtır?", "What is m?", "Wie groß ist m?"], ["{r}² − {=2*p} · {r} + m = 0, m = {=2*p*r-r*r}.", "{r}² − {=2*p} · {r} + m = 0 gives m = {=2*p*r-r*r}.", "{r}² − {=2*p} · {r} + m = 0 ergibt m = {=2*p*r-r*r}."]),
        say(2, "2 * p - r", ["Denklemin diğer kökü kaçtır?", "What is the other root?", "Wie lautet die andere Lösung?"], ["Kökler toplamı {=2*p}; diğer kök {=2*p} − {r} = {=2*p-r}.", "The roots add to {=2*p}; the other is {=2*p} − {r} = {=2*p-r}.", "Summe {=2*p}; die andere ist {=2*p} − {r} = {=2*p-r}."]),
        say(2, "p * p", ["Denklemin birbirine eşit iki kökü olması için m kaç olmalıdır?", "For which m does the equation have a double root?", "Für welches m hat die Gleichung eine doppelte Lösung?"], ["Δ = {=4*p*p} − 4m = 0, m = {=p*p}.", "Δ = {=4*p*p} − 4m = 0, m = {=p*p}.", "Δ = {=4*p*p} − 4m = 0, m = {=p*p}."]),
        say(2, "p * p - 1", ["Denklemin farklı iki pozitif kökü olmasını sağlayan kaç farklı tam sayı m vardır?", "For how many integers m does the equation have two distinct positive roots?", "Für wie viele ganze m hat die Gleichung zwei verschiedene positive Lösungen?"], ["İki farklı kök için m < {=p*p}; pozitiflik için m > 0 (toplam zaten pozitif). Yani m sayısı 1 ile {=p*p-1} arasındaki tam sayılardır: {=p*p-1} değer.", "Distinct roots need m < {=p*p}; positivity needs m > 0 (the sum is positive). So m runs through the integers 1 to {=p*p-1}: {=p*p-1} values.", "Verschiedene Lösungen: m < {=p*p}; positiv: m > 0. m durchläuft also die ganzen Zahlen 1 bis {=p*p-1}: {=p*p-1} Werte."]),
        yazi(["m hangi değerler için denklemin gerçek kökü yoktur? Grafikle ilişkilendirerek açıklayınız.", "For which m has the equation no real root? Explain using the graph.", "Für welche m hat die Gleichung keine reelle Lösung? Erkläre mit dem Graphen."],
          ["Δ = {=4*p*p} − 4m < 0, yani m > {=p*p} iken gerçek kök yoktur. Grafikte m büyüdükçe parabol yukarı kayar; m > {=p*p} olunca tepe noktasının ordinatı m − {=p*p} pozitif olur ve parabol x eksenini kesmez.", "Δ = {=4*p*p} − 4m < 0, i.e. m > {=p*p}. As m grows the parabola moves up; for m > {=p*p} the vertex height m − {=p*p} is positive and it misses the x-axis.", "Δ = {=4*p*p} − 4m < 0, also m > {=p*p}. Mit wachsendem m wandert die Parabel nach oben; dann liegt der Scheitel (m − {=p*p}) über der x-Achse."],
          [["m > {=p*p} koşulunu bulur.", "Finds m > {=p*p}.", "Findet m > {=p*p}."], ["Δ < 0 gerekçesini kullanır.", "Uses Δ < 0.", "Begründet mit Δ < 0."], ["Parabolün x eksenini kesmediğini grafikle açıklar.", "Explains via the parabola missing the x-axis.", "Erklärt über die Parabel ohne Nullstellen."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-cebir-kesif", topic: "mat-cebir", level: 2, type: "yazili", ...CK[0], scenarios: [{}, ...CK.slice(1)] });
})();
