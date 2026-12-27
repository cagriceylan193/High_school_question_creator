// MATEMATİK · 9. sınıf (#306): grafik okuyup birleştirme, doğrusal model kurma ve fonksiyon yargıları. Her kalıpta 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-fonksiyon-orta.js grafikleri noktalardan kurup tarayarak hesaplar.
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
  const K = (vars, where, text, steps) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  // koordinat düzlemi
  const duzlem = (f, s, x0, x1, y0, y1, o) => {
    o = o || {};
    const W = o.W || 264, H = o.H || 190, ox = o.ox || 34, oy = o.oy || 16;
    const X = (x) => ox + ((x - x0) * W) / (x1 - x0), Y = (y) => oy + ((y1 - y) * H) / (y1 - y0), ax = o.ax || 1, ay = o.ay || 1;
    // eksen sayısı, grafiğin çizgisi üstünden geçecekse yazılmaz (ızgaradan sayılır)
    const dolu = (px, py) => (o.cizgi || []).some((pts) => pts.slice(1).some((q, i) => {
      const a = [X(pts[i][0]), Y(pts[i][1])], b = [X(q[0]), Y(q[1])], dx = b[0] - a[0], dy = b[1] - a[1];
      const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy) < 9;
    }));
    for (let x = Math.ceil(x0 / ax) * ax; x <= x1; x += ax) s.add(f.line(X(x), Y(y0), X(x), Y(y1), "grid"), x && !dolu(X(x), Y(0) + 11) ? f.text(X(x), Y(0) + 11, f.n(x), { size: 10, halo: true }) : "");
    for (let y = Math.ceil(y0 / ay) * ay; y <= y1; y += ay) s.add(f.line(X(x0), Y(y), X(x1), Y(y), "grid"), y && !(y === -1 && X(1) - X(0) < 28 && Y(0) - Y(1) < 18) && !dolu(X(0) - 10, Y(y)) ? f.text(X(0) - 10, Y(y), f.n(y), { size: 10, halo: true }) : "");
    s.add(f.arrow(X(x0), Y(0), X(x1) + 10, Y(0), "ln", 7), f.arrow(X(0), Y(y0), X(0), Y(y1) - 9, "ln", 7), f.text(X(x1) + 9, Y(0) - 11, o.xAd || "x", { size: 12 }), f.text(X(0) + 13, Y(y1) - 8, o.yAd || "y", { size: 12, a: "start" }));
    return { X, Y };
  };
  const kirik = (f, s, d, pts, cls) => { for (let i = 1; i < pts.length; i++) s.add(f.line(d.X(pts[i - 1][0]), d.Y(pts[i - 1][1]), d.X(pts[i][0]), d.Y(pts[i][1]), cls || "ln thick")); pts.forEach((p) => s.add(f.circle(d.X(p[0]), d.Y(p[1]), 3, "dot"))); };

  // ---------- 1) Grafikten okuyup birleştirme ----------
  const UC = (e) => `if(${e} == 0 - 4, p, if(${e} == 0 - 2, q, if(${e} == 0, r, if(${e} == 2, s, t))))`;
  const DEG = { values: [-4, -2, 0, 2, 4] };
  const FA = { p: DEG, q: DEG, r: DEG, s: DEG, t: DEG, a: DEG, b: DEG, u: UC("a"), w: UC("u"), v: UC("b"), x: "w + v", d1: "u + v", d2: UC("v") + " + u", d3: "w - v", d4: "w + b" };
  const GY = [
    K(FA, ["a != b", "u != a", "p != q", "q != r", "r != s", "s != t"],
      T("Grafiği doğru parçalarından oluşan y = f(x) fonksiyonu şekilde verilmiştir (köşeler ızgara noktalarındadır). f(f({a})) + f({b}) kaçtır?",
        "The graph of y = f(x), made of line segments with corners on grid points, is shown. What is f(f({a})) + f({b})?",
        "Der Graph von y = f(x) besteht aus Strecken mit Ecken auf Gitterpunkten (Abbildung). Wie groß ist f(f({a})) + f({b})?"),
      T(["İçten dışa okunur: f({a}) = {u}.", "f(f({a})) = f({u}) = {w}; grafikten f({b}) = {v}.", "Toplam: {w} + {if:v<0|({v})|{v}} = {x}."],
        ["Read from the inside: f({a}) = {u}.", "f(f({a})) = f({u}) = {w}; from the graph f({b}) = {v}.", "Sum: {w} + {if:v<0|({v})|{v}} = {x}."],
        ["Von innen nach außen: f({a}) = {u}.", "f(f({a})) = f({u}) = {w}; aus dem Graphen f({b}) = {v}.", "Summe: {w} + {if:v<0|({v})|{v}} = {x}."])),
    K({ z1: { min: -6, max: -1 }, g: { min: 1, max: 2 }, h: { min: 1, max: 2 }, k: { min: -1, max: 1 }, z2: "z1 + 2 * g", z3: "z2 + 2 * h", x: "z1 + z2 + z3", d1: "z1 + z3", d2: "3", d3: "0 - (z1 + z2 + z3)", d4: "z2 + z3" }, ["z3 <= 5", "x != 0", "z2 != 0"],
      T("Şekilde grafiği verilen y = f(x) fonksiyonu için f(x) = {k} denklemini sağlayan x değerlerinin toplamı kaçtır?",
        "For the function y = f(x) shown, what is the sum of all x with f(x) = {k}?",
        "Wie groß ist für die abgebildete Funktion y = f(x) die Summe aller x mit f(x) = {k}?"),
      T(["y = {k} yatay doğrusu grafiği üç noktada keser.", "Kesişimlerin apsisleri {z1}, {z2} ve {z3}.", "Toplam: {x}."],
        ["The line y = {k} meets the graph three times.", "The x-values are {z1}, {z2} and {z3}.", "Sum: {x}."],
        ["Die Gerade y = {k} schneidet den Graphen dreimal.", "Die x-Werte sind {z1}, {z2} und {z3}.", "Summe: {x}."])),
    K({ a: { min: -5, max: -2 }, b: { min: 2, max: 5 }, m: { min: -1, max: 1 }, p: { min: -2, max: 1 }, q: { min: 3, max: 6 }, r: { min: -5, max: -3 }, x: "q - r", d1: "q - r + 1", d2: "b - a + 1", d3: "b - a", d4: "q - p + 1" }, ["r < p", "p < q"],
      T("Grafiği şekildeki gibi olan f fonksiyonunun tanım kümesi [{a}, {b}) aralığıdır (içi boş nokta grafiğe ait değildir). f fonksiyonunun görüntü kümesinde kaç tam sayı vardır?",
        "The function f shown has domain [{a}, {b}) (the open circle is not part of the graph). How many integers are in its range?",
        "Die abgebildete Funktion f hat den Definitionsbereich [{a}, {b}) (der leere Kreis gehört nicht dazu). Wie viele ganze Zahlen liegen im Wertebereich?"),
      T(["En büyük değer {q}, en küçük değere yaklaşılan {r} ise içi boş noktada olduğundan alınmaz.", "Görüntü kümesi ({r}, {q}] aralığıdır.", "Tam sayı sayısı {q} − ({r}) = {x}."],
        ["The greatest value is {q}; {r} is only approached (open circle).", "The range is ({r}, {q}].", "Number of integers: {q} − ({r}) = {x}."],
        ["Größter Wert {q}; {r} wird nur angenähert (leerer Kreis).", "Wertebereich ({r}, {q}].", "Anzahl ganzer Zahlen: {q} − ({r}) = {x}."])),
    K({ w1: { min: 1, max: 3 }, w2: { min: 1, max: 3 }, w3: { min: 1, max: 2 }, w4: { min: 1, max: 3 }, w5: { min: 1, max: 2 }, x: "w1 + w4", d1: "w1 + w3 + w4", d2: "w2 + w5", d3: "w4", d4: "w1 + w2 + w3 + w4 + w5" }, ["w1 != w4"],
      T("Bir drone'un t. saniyedeki yerden yüksekliği şekildeki grafikle verilmiştir. Drone toplam kaç saniye boyunca alçalmıştır?",
        "The graph shows a drone's height above the ground at second t. For how many seconds in total was it descending?",
        "Der Graph zeigt die Flughöhe einer Drohne nach t Sekunden. Wie viele Sekunden insgesamt ist sie gesunken?"),
      T(["Alçalma, grafiğin sağa doğru indiği aralıklardır; yatay parçada yükseklik değişmez.", "İniş aralıklarının süreleri {w1} s ve {w4} s.", "Toplam: {w1} + {w4} = {x} saniye."],
        ["Descending means the graph falls to the right; on the flat part the height is constant.", "The falling intervals last {w1} s and {w4} s.", "Total: {w1} + {w4} = {x} seconds."],
        ["Sinken heißt, der Graph fällt nach rechts; auf dem waagrechten Stück bleibt die Höhe gleich.", "Die fallenden Abschnitte dauern {w1} s und {w4} s.", "Zusammen: {w1} + {w4} = {x} Sekunden."])),
    K({ c: { min: 2, max: 6 }, a0: { min: 3, max: 9 }, a1: { min: 8, max: 14 }, a2: { min: 6, max: 14 }, a3: { min: 9, max: 15 }, e: { min: 1, max: 2 }, x: "max(max(a0 - c, a1 - c - 2 * e), max(a2 - c - 4 * e, a3 - c - 6 * e))", d1: "max(max(a0, a1), max(a2, a3)) - c", d2: "max(max(a0, a1), max(a2, a3)) - c - 6 * e", d3: "x + c", d4: "max(max(a0, a1), max(a2, a3))" }, ["x >= 1", "d2 >= 1"],
      T("Grafik, A ve B şehirlerinde aynı günün saatlerine göre ölçülen sıcaklıkları göstermektedir (köşeler ızgara noktalarındadır). A şehrinin sıcaklığı B şehrininkinden en çok kaç derece fazladır?",
        "The graph shows the temperatures in cities A and B at the hours of the same day (corners lie on grid points). By how many degrees at most is A warmer than B?",
        "Der Graph zeigt die Temperaturen der Städte A und B im Lauf desselben Tages (Ecken auf Gitterpunkten). Um wie viel Grad ist A höchstens wärmer als B?"),
      T(["Parçalar doğrusal olduğundan en büyük fark bir köşe saatinde oluşur.", "0, 2, 4 ve 6. saatlerdeki farklar: {=a0-c}, {=a1-c-2*e}, {=a2-c-4*e}, {=a3-c-6*e}.", "En büyüğü {x} derecedir."],
        ["The pieces are linear, so the largest gap is at a corner hour.", "Differences at hours 0, 2, 4, 6: {=a0-c}, {=a1-c-2*e}, {=a2-c-4*e}, {=a3-c-6*e}.", "The largest is {x} degrees."],
        ["Die Stücke sind linear, also liegt die größte Differenz an einer Ecke.", "Differenzen bei 0, 2, 4, 6 Uhr: {=a0-c}, {=a1-c-2*e}, {=a2-c-4*e}, {=a3-c-6*e}.", "Größte: {x} Grad."])),
  ];
  add({ id: "mat-9-grafik-yorum", topic: "mat-fonksiyon", level: 2, ...GY[0], scenarios: [{}, ...GY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 224), pts = [[-4, v.p], [-2, v.q], [0, v.r], [2, v.s], [4, v.t]], d = duzlem(f, s, -5, 5, -5, 5, { cizgi: [pts] }); kirik(f, s, d, pts); return s; },
    (v, f) => { const k = v.k, pts = [[v.z1 - 1, k - 2], [v.z1 + v.g, k + 2 * v.g], [v.z2 + v.h, k - 2 * v.h], [v.z3 + 1, k + 2]], x0 = Math.min(-1, v.z1 - 2), x1 = Math.max(1, v.z3 + 2), s = f.svg(320, 224), d = duzlem(f, s, x0, x1, -6, 6, { cizgi: [pts] }); kirik(f, s, d, pts); return s; },
    (v, f) => { const s = f.svg(320, 224), pts = [[v.a, v.p], [v.m, v.q], [v.b, v.r]], d = duzlem(f, s, -6, 6, -6, 7, { cizgi: [pts] }); kirik(f, s, d, pts); s.add(f.circle(d.X(v.b), d.Y(v.r), 4.5, "obj")); return s; },
    (v, f) => { const w = [v.w1, v.w2, v.w3, v.w4, v.w5], h = [5, 2, 4, 4, 1, 3], pts = []; let t = 0; h.forEach((y, i) => { pts.push([t, y]); t += w[i] || 0; });
      const s = f.svg(320, 196), d = duzlem(f, s, 0, t + 1, 0, 6, { H: 150, ay: 7, xAd: "t (s)", yAd: L(f, "yükseklik", "height", "Höhe") });
      for (let i = 1; i < t + 1; i += 1) if (i > 0) s.add(f.text(d.X(i), d.Y(0) + 11, f.n(i), { size: 10 }));
      kirik(f, s, d, pts); return s; },
    (v, f) => { const a = [v.a0, v.a1, v.a2, v.a3], A = a.map((y, i) => [2 * i, y]), B = [0, 1, 2, 3].map((i) => [2 * i, v.c + 2 * v.e * i]), s = f.svg(320, 224), d = duzlem(f, s, 0, 7, 0, 18, { ay: 2, xAd: L(f, "saat", "hour", "Uhr"), yAd: "°C" });
      for (let i = 1; i <= 6; i++) s.add(f.text(d.X(i), d.Y(0) + 11, f.n(i), { size: 10 }));
      kirik(f, s, d, A); kirik(f, s, d, B, "ln thick dash");
      s.add(f.text(d.X(6) + 14, d.Y(A[3][1]) + (A[3][1] >= B[3][1] ? -5 : 5), "A", { size: 13, cls: "b", halo: true }), f.text(d.X(6) + 14, d.Y(B[3][1]) + (A[3][1] >= B[3][1] ? 6 : -6), "B", { size: 13, cls: "b", halo: true }));
      return s; },
  ]);

  // ---------- 2) Doğrusal model kurma ----------
  add({
    id: "mat-9-dogrusal-kurma", topic: "mat-fonksiyon", level: 2,
    ...K({ m: { min: 3, max: 8 }, s: { min: 4, max: 20 }, n1: { values: [20, 30, 40, 50] }, ek: { values: [20, 30, 40] }, fz: { values: [30, 40, 60] }, F: "10 * s", n2: "n1 + ek", N: "n2 + fz", C1: "F + m * n1", C2: "F + m * n2", x: "F + m * N", d1: "m * N", d2: "floor(C2 * N / n2)", d3: "C2 + floor(C1 / n1) * fz", d4: "C1 + C2" }, [],
      T("Bir matbaada davetiye baskı ücreti, sabit bir kalıp ücreti ile davetiye başına aynı birim ücretin toplamıdır (tablo). {N} davetiyenin baskı ücreti kaç TL'dir?",
        "A print shop charges a fixed plate fee plus the same price per invitation (table). What does printing {N} invitations cost, in TL?",
        "Eine Druckerei berechnet eine feste Plattengebühr plus denselben Preis je Einladung (Tabelle). Was kosten {N} Einladungen in TL?"),
      T(["Birim ücret: ({C2} − {C1}) / ({n2} − {n1}) = {m} TL.", "Sabit ücret: {C1} − {m} · {n1} = {F} TL.", "{N} davetiye: {F} + {m} · {N} = {x} TL."],
        ["Price each: ({C2} − {C1}) / ({n2} − {n1}) = {m} TL.", "Fixed fee: {C1} − {m} · {n1} = {F} TL.", "For {N}: {F} + {m} · {N} = {x} TL."],
        ["Stückpreis: ({C2} − {C1}) / ({n2} − {n1}) = {m} TL.", "Grundgebühr: {C1} − {m} · {n1} = {F} TL.", "Für {N}: {F} + {m} · {N} = {x} TL."])),
    scenarios: [
      {},
      K({ r: { min: 1, max: 3 }, h0: { min: 2, max: 8 }, g1: { min: 2, max: 5 }, ek: { min: 2, max: 5 }, son: { min: 4, max: 9 }, g2: "g1 + ek", x: "g2 + son", y1: "h0 + r * g1", y2: "h0 + r * g2", H: "h0 + r * x", d1: "son", d2: "H / r", d3: "floor(H / y2 * g2)", d4: "g2 + son + h0" }, ["H / r % 1 == 0", "d3 != x"],
        T("Bir göldeki buz tabakasının kalınlığı her gün aynı miktarda artıyor. Kalınlık {g1}. günde {y1} cm, {g2}. günde {y2} cm'dir (şekil). Kalınlık kaçıncı günde {H} cm olur?",
          "The ice on a lake grows by the same amount every day. It is {y1} cm on day {g1} and {y2} cm on day {g2} (figure). On which day is it {H} cm thick?",
          "Das Eis auf einem See wächst täglich gleich viel. Am Tag {g1} ist es {y1} cm, am Tag {g2} {y2} cm dick (Abbildung). An welchem Tag ist es {H} cm dick?"),
        T(["Günlük artış: ({y2} − {y1}) / ({g2} − {g1}) = {r} cm.", "{g2}. günden sonra {H} − {y2} = {=H-y2} cm daha gerekir: {=H-y2} / {r} = {son} gün.", "Gün: {g2} + {son} = {x}."],
          ["Daily growth: ({y2} − {y1}) / ({g2} − {g1}) = {r} cm.", "{H} − {y2} = {=H-y2} cm more needs {=H-y2} / {r} = {son} days.", "Day: {g2} + {son} = {x}."],
          ["Zuwachs je Tag: ({y2} − {y1}) / ({g2} − {g1}) = {r} cm.", "Noch {H} − {y2} = {=H-y2} cm: {=H-y2} / {r} = {son} Tage.", "Tag: {g2} + {son} = {x}."])),
      K({ r: { min: 1, max: 4 }, k: { min: 4, max: 12 }, t1: { values: [10, 20, 30, 40] }, ek: { values: [10, 20, 30] }, t2: "t1 + ek", P2: "r * k * 5 ", P1: "P2 + r * ek / 5", x: "25 * k", d1: "t2 + 25 * k", d2: "floor(500 / r)", d3: "floor(P2 * t2 / (100 - P2))", d4: "25 * k - ek" }, ["P1 <= 95", "ek % 5 == 0"],
        T("Bir telefonun pili, kullanım süresine göre düzenli azalıyor. Kullanmaya başladıktan {t1} dakika sonra pil %{P1}, {t2} dakika sonra %{P2} dolu (şekil). {t2}. dakikadan kaç dakika sonra pil tamamen boşalır?",
          "A phone battery drains steadily with use. {t1} minutes after starting it shows {P1}%, after {t2} minutes {P2}% (figure). How many minutes after minute {t2} is it empty?",
          "Ein Handyakku entlädt sich gleichmäßig. Nach {t1} Minuten zeigt er {P1} %, nach {t2} Minuten {P2} % (Abbildung). Wie viele Minuten nach Minute {t2} ist er leer?"),
        T(["{ek} dakikada pil %{=P1-P2} azalır: her 5 dakikada %{r}.", "Kalan %{P2} için {P2} / {r} = {=P2/r} tane 5 dakikalık süre gerekir.", "Süre: {=P2/r} · 5 = {x} dakika."],
          ["In {ek} minutes it drops {=P1-P2}%: {r}% every 5 minutes.", "The remaining {P2}% needs {P2} / {r} = {=P2/r} periods of 5 minutes.", "Time: {=P2/r} · 5 = {x} minutes."],
          ["In {ek} Minuten sinkt er um {=P1-P2} %: {r} % je 5 Minuten.", "Für {P2} % sind {P2} / {r} = {=P2/r} Abschnitte zu 5 Minuten nötig.", "Zeit: {=P2/r} · 5 = {x} Minuten."])),
      K({ r: { min: 3, max: 7 }, T0: { min: 12, max: 24 }, a: { min: 2, max: 4 }, ek: { min: 2, max: 5 }, b: "a + ek", y1: "T0 + r * a", y2: "T0 + r * b", x: "T0", d1: "y1 - r", d2: "floor(y1 / a)", d3: "y2 - r * a", d4: "r * a" }, ["y2 <= 95"],
        T("Bir kazandaki su sabit hızla ısıtılıyor. Isıtıcı açıldıktan {a} dakika sonra su {y1} °C, {b} dakika sonra {y2} °C oluyor (şekil). Isıtıcı açıldığında su kaç °C idi?",
          "Water in a boiler is heated at a constant rate. {a} minutes after switching on it is {y1} °C, after {b} minutes {y2} °C (figure). What was its temperature at the start, in °C?",
          "Wasser in einem Kessel wird gleichmäßig erwärmt. {a} Minuten nach dem Einschalten hat es {y1} °C, nach {b} Minuten {y2} °C (Abbildung). Wie warm war es zu Beginn (°C)?"),
        T(["Dakikadaki artış: ({y2} − {y1}) / ({b} − {a}) = {r} °C.", "Başlangıç: {y1} − {a} · {r} = {x} °C."],
          ["Rise per minute: ({y2} − {y1}) / ({b} − {a}) = {r} °C.", "Start: {y1} − {a} · {r} = {x} °C."],
          ["Anstieg je Minute: ({y2} − {y1}) / ({b} − {a}) = {r} °C.", "Start: {y1} − {a} · {r} = {x} °C."])),
      K({ r: { values: [8, 9, 10, 11, 12] }, k1: { min: 2, max: 6 }, ek: { min: 2, max: 6 }, fz: { min: 2, max: 8 }, P0: "100", k2: "k1 + ek", x: "k2 + fz", y1: "P0 + r * k1", y2: "P0 + r * k2", PP: "P0 + r * x", d1: "fz", d2: "floor(PP / r)", d3: "floor(PP * k2 / y2)", d4: "x + k1" }, ["d2 != x", "d3 != x"],
        T("Bir sıvı tankında basınç, derinlikle doğrusal artıyor. {k1} m derinlikte {y1} kPa, {k2} m derinlikte {y2} kPa ölçülüyor (şekil). Basınç kaç metre derinlikte {PP} kPa olur?",
          "In a liquid tank the pressure rises linearly with depth. It is {y1} kPa at {k1} m and {y2} kPa at {k2} m (figure). At what depth, in metres, is it {PP} kPa?",
          "In einem Flüssigkeitstank steigt der Druck linear mit der Tiefe: {y1} kPa in {k1} m, {y2} kPa in {k2} m (Abbildung). In welcher Tiefe (m) sind es {PP} kPa?"),
        T(["Metre başına artış: ({y2} − {y1}) / ({k2} − {k1}) = {r} kPa.", "{y2} kPa'dan {PP} kPa'ya {=PP-y2} kPa daha: {=PP-y2} / {r} = {fz} m.", "Derinlik: {k2} + {fz} = {x} m."],
          ["Rise per metre: ({y2} − {y1}) / ({k2} − {k1}) = {r} kPa.", "{PP} − {y2} = {=PP-y2} kPa more: {=PP-y2} / {r} = {fz} m.", "Depth: {k2} + {fz} = {x} m."],
          ["Anstieg je Meter: ({y2} − {y1}) / ({k2} − {k1}) = {r} kPa.", "Noch {=PP-y2} kPa: {=PP-y2} / {r} = {fz} m.", "Tiefe: {k2} + {fz} = {x} m."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 84); s.add(f.table(30, 10, [130, 65, 65], 30, [[L(f, "davetiye", "invitations", "Einladungen"), f.n(v.n1), f.n(v.n2)], [L(f, "ücret (TL)", "cost (TL)", "Kosten (TL)"), f.n(v.C1), f.n(v.C2)]])); return s; },
    (v, f) => { const s = f.svg(320, 150), yb = 122, k = 90 / v.y2;
      s.add(f.line(16, yb, 304, yb, "ln"));
      [[v.g1, v.y1, 70], [v.g2, v.y2, 206]].forEach(([g, y, x]) => s.add(f.rect(x, yb - y * k, 50, y * k, "liq"), f.text(x + 25, yb - y * k - 10, y + " cm", { size: 12, cls: "b" }), f.text(x + 25, yb + 14, L(f, g + ". gün", "day " + g, "Tag " + g), { size: 12 })));
      return s; },
    (v, f) => { const s = f.svg(320, 116);
      [[v.t1, v.P1, 40], [v.t2, v.P2, 190]].forEach(([t, p, x]) => s.add(f.rect(x, 20, 84, 40, "obj", 5), f.rect(x + 84, 32, 6, 16, "obj", 2), f.rect(x + 4, 24, (76 * p) / 100, 32, "liq"), f.text(x + 42, 76, "%" + p, { size: 13, cls: "b" }), f.text(x + 42, 96, L(f, t + ". dakika", "minute " + t, "Minute " + t), { size: 12 })));
      return s; },
    (v, f) => { const s = f.svg(320, 150);
      [[v.a, v.y1, 74], [v.b, v.y2, 206]].forEach(([t, y, x]) => { const h = y * 0.9; s.add(f.rect(x, 16, 16, 98, "obj", 8), f.rect(x + 3, 112 - h, 10, h, "liq"), f.circle(x + 8, 114, 11, "liq"), f.text(x + 48, 112 - h, y + " °C", { size: 12, cls: "b" }), f.text(x + 8, 140, L(f, t + ". dakika", "minute " + t, "Minute " + t), { size: 12 })); });
      return s; },
    (v, f) => { const s = f.svg(320, 196), top = 20, k = 160 / v.k2;
      s.add(f.rect(60, top, 120, 170, "liq"), f.line(60, top, 180, top, "ln thick"), f.line(60, top - 8, 60, top + 170, "ln"), f.line(180, top - 8, 180, top + 170, "ln"), f.line(60, top + 170, 180, top + 170, "ln"));
      [[v.k1, v.y1, 100], [v.k2, v.y2, 140]].forEach(([d, p, x]) => { s.add(f.circle(x, top + d * k, 4.5, "dot"), f.line(x, top + d * k, 196, top + d * k, "guide"), f.text(202, top + d * k, d + " m: " + p + " kPa", { size: 12, a: "start" })); });
      return s; },
  ]);

  // ---------- 3) Fonksiyon yargıları ----------
  const UY = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UY[0], en + " " + UY[1], de + " " + UY[2]);
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const FY = [
    {
      vars: { ...FL, h: { min: -1, max: 1 }, m: { min: 1, max: 3 }, n: { min: 1, max: 3 } }, where: [],
      text: yg("Şekilde K, L ve M grafikleri verilmiştir (yatay eksen x, düşey eksen y).", "Graphs K, L and M are shown (horizontal axis x, vertical axis y).", "Die Graphen K, L und M sind dargestellt (waagrecht x, senkrecht y)."),
      statements: Y3(T("{if:s1 == 1|K|L} grafiği y'nin x'e bağlı bir fonksiyonunun grafiğidir.", "Graph {if:s1 == 1|K|L} is the graph of a function y of x.", "Graph {if:s1 == 1|K|L} ist der Graph einer Funktion y von x."), "s1 == 1",
        T("{if:s2 == 1|K|M} grafiğiyle verilen fonksiyon bire birdir.", "The function given by graph {if:s2 == 1|K|M} is one-to-one.", "Die Funktion mit Graph {if:s2 == 1|K|M} ist injektiv."), "s2 == 1",
        T("{if:s3 == 1|L|M} grafiğini bazı düşey doğrular birden çok noktada keser.", "Some vertical lines meet graph {if:s3 == 1|L|M} more than once.", "Manche senkrechte Geraden schneiden Graph {if:s3 == 1|L|M} mehrfach."), "s3 == 1"),
      steps: T(["Düşey doğru testi: her düşey doğru grafiği en çok bir noktada kesmelidir; L bunu sağlamaz.", "K hep yükselir, bire birdir; M'de aynı y değeri iki farklı x'te alınır.", "L'yi bazı düşey doğrular iki noktada keser, M'yi kesmez."],
        ["Vertical line test: a function graph meets each vertical line at most once; L fails.", "K always rises, so it is one-to-one; M takes the same y twice.", "Vertical lines meet L twice, never M."],
        ["Senkrechtentest: jede Senkrechte trifft den Graphen höchstens einmal; L nicht.", "K steigt stets, also injektiv; M nimmt y-Werte doppelt an.", "Senkrechte treffen L zweimal, M nie."]),
    },
    {
      vars: { ...FL, o: { min: 0, max: 4 }, st: { values: [1, 2, 3] }, i1: "5 + (o + st) % 5", i2: "5 + (o + 2 * st) % 5", i3: "5 + (o + 3 * st) % 5", i4: "if(s2 == 1, 5 + (o + 4 * st) % 5, i1)", S: "if(s1 == 1, i1 + i3, i1 + i3 + 1)", n: "if(s2 == 1, 4, 3)", W: "if(s3 == 1, n, 7 - n)" }, where: [],
      text: yg("Şemada A = &#123;1, 2, 3, 4&#125; kümesinden B = &#123;5, 6, 7, 8, 9&#125; kümesine tanımlı f fonksiyonu verilmiştir.", "The arrow diagram shows a function f from A = &#123;1, 2, 3, 4&#125; to B = &#123;5, 6, 7, 8, 9&#125;.", "Das Pfeildiagramm zeigt eine Funktion f von A = &#123;1, 2, 3, 4&#125; nach B = &#123;5, 6, 7, 8, 9&#125;."),
      statements: Y3(T("f(1) + f(3) = {S} olur.", "f(1) + f(3) = {S}.", "f(1) + f(3) = {S}."), "s1 == 1",
        T("f fonksiyonu bire birdir.", "f is one-to-one.", "f ist injektiv."), "s2 == 1",
        T("f fonksiyonunun görüntü kümesi {W} elemanlıdır.", "The range of f has {W} elements.", "Die Bildmenge von f hat {W} Elemente."), "s3 == 1"),
      steps: T(["f(1) = {i1}, f(3) = {i3}; toplam {=i1+i3}.", "{if:s2 == 1|Dört elemanın görüntüsü birbirinden farklıdır.|1 ve 4 aynı elemana gider.}", "Görüntü kümesi {n} elemanlıdır."],
        ["f(1) = {i1}, f(3) = {i3}; sum {=i1+i3}.", "{if:s2 == 1|All four images differ.|1 and 4 have the same image.}", "The range has {n} elements."],
        ["f(1) = {i1}, f(3) = {i3}; Summe {=i1+i3}.", "{if:s2 == 1|Alle vier Bilder sind verschieden.|1 und 4 haben dasselbe Bild.}", "Die Bildmenge hat {n} Elemente."]),
    },
    {
      vars: { ...FL, h: { min: -1, max: 1 }, k: { min: 1, max: 2 }, d: "k * k", V: "if(s1 == 1, 2, 3)", W: "if(s3 == 1, 0 - d, 1 - d)" }, where: [],
      text: yg("Tabloda tanım kümesi −3, −2, −1, 0, 1, 2, 3 olan f fonksiyonunun değerleri verilmiştir.", "The table gives the values of f with domain −3, −2, −1, 0, 1, 2, 3.", "Die Tabelle gibt die Werte von f mit Definitionsmenge −3, −2, −1, 0, 1, 2, 3."),
      statements: Y3(T("f(x) = 0 denklemini sağlayan {V} farklı x değeri vardır.", "There are {V} different x with f(x) = 0.", "Es gibt {V} verschiedene x mit f(x) = 0."), "s1 == 1",
        T("f fonksiyonu {if:s2 == 1|bire bir değildir|bire birdir}.", "f is {if:s2 == 1|not one-to-one|one-to-one}.", "f ist {if:s2 == 1|nicht injektiv|injektiv}."), "s2 == 1",
        T("f fonksiyonunun en küçük değeri {W} olur.", "The least value of f is {W}.", "Der kleinste Wert von f ist {W}."), "s3 == 1"),
      steps: T(["Tabloda 0 değeri x = {=h-k} ve x = {=h+k} için vardır.", "Farklı x değerleri aynı f değerini verdiği için f bire bir değildir.", "En küçük değer x = {h} için {=0-d}."],
        ["The value 0 appears for x = {=h-k} and x = {=h+k}.", "Different x give equal values, so f is not one-to-one.", "The least value is {=0-d} at x = {h}."],
        ["Der Wert 0 steht bei x = {=h-k} und x = {=h+k}.", "Verschiedene x liefern gleiche Werte: f ist nicht injektiv.", "Kleinster Wert {=0-d} bei x = {h}."]),
    },
    {
      vars: { ...FL, y1: { min: 3, max: 5 }, y2: { min: -3, max: -1 }, y0: { min: -2, max: -1 }, y3: { min: 1, max: 3 }, V: "if(s2 == 1, y1, y1 - 1)" }, where: [],
      text: yg("Şekilde [−4, 4] aralığında tanımlı, grafiği doğru parçalarından oluşan f fonksiyonu verilmiştir (köşeler ızgara noktalarındadır).", "The function f on [−4, 4], made of line segments with corners on grid points, is shown.", "Dargestellt ist die Funktion f auf [−4, 4] aus Strecken mit Ecken auf Gitterpunkten."),
      statements: Y3(T("f({if:s1 == 1|−1|2}) değeri pozitiftir.", "f({if:s1 == 1|−1|2}) is positive.", "f({if:s1 == 1|−1|2}) ist positiv."), "s1 == 1",
        T("f fonksiyonunun en büyük değeri {V} olur.", "The greatest value of f is {V}.", "Der größte Wert von f ist {V}."), "s2 == 1",
        T("f, {if:s3 == 1|[−1, 2]|[2, 4]} aralığında azalandır.", "f is decreasing on {if:s3 == 1|[−1, 2]|[2, 4]}.", "f ist auf {if:s3 == 1|[−1, 2]|[2, 4]} fallend."), "s3 == 1"),
      steps: T(["Grafikten f(−1) = {y1} (pozitif), f(2) = {y2} (negatif).", "En yüksek nokta (−1, {y1}) olup en büyük değer {y1}.", "Grafik −1 ile 2 arasında iner; 2 ile 4 arasında çıkar."],
        ["From the graph f(−1) = {y1} (positive), f(2) = {y2} (negative).", "The highest point is (−1, {y1}), so the greatest value is {y1}.", "The graph falls from −1 to 2 and rises from 2 to 4."],
        ["f(−1) = {y1} (positiv), f(2) = {y2} (negativ).", "Höchster Punkt (−1, {y1}), größter Wert {y1}.", "Der Graph fällt von −1 bis 2 und steigt von 2 bis 4."]),
    },
    {
      vars: { ...FL, o: { min: 0, max: 3 }, m: { values: [3, 4] }, V: "if(s3 == 1, m, m + 1)" }, where: [],
      text: yg("Beş öğrencinin seçtiği kulüpler tabloda verilmiştir; her öğrenci yalnız bir kulüp seçmiştir.", "The table lists the club chosen by five students; each chose exactly one.", "Die Tabelle zeigt die Klubwahl von fünf Schülern; jeder wählte genau einen."),
      statements: Y3(T("{if:s1 == 1|Her öğrenciyi seçtiği kulübe|Her kulübü onu seçen öğrenciye} eşleyen ilişki bir fonksiyondur.", "The relation mapping {if:s1 == 1|each student to the club chosen|each club to the student who chose it} is a function.", "Die Zuordnung {if:s1 == 1|Schüler → gewählter Klub|Klub → wählender Schüler} ist eine Funktion."), "s1 == 1",
        T("Öğrenciden kulübe giden eşleme {if:s2 == 1|bire bir değildir|bire birdir}.", "The student-to-club map is {if:s2 == 1|not one-to-one|one-to-one}.", "Die Zuordnung Schüler → Klub ist {if:s2 == 1|nicht injektiv|injektiv}."), "s2 == 1",
        T("Öğrenciden kulübe giden fonksiyonun görüntü kümesi {V} elemanlıdır.", "The range of the student-to-club function has {V} elements.", "Die Bildmenge der Funktion Schüler → Klub hat {V} Elemente."), "s3 == 1"),
      steps: T(["Her öğrencinin tek kulübü vardır: öğrenci → kulüp fonksiyondur. Bazı kulüplerin birden çok öğrencisi olduğundan ters yön fonksiyon değildir.", "Aynı kulübe iki öğrenci gittiği için bire bir değildir.", "Seçilen farklı kulüp sayısı {m}."],
        ["Each student has one club, so student → club is a function; a club has several students, so the reverse is not.", "Two students share a club: not one-to-one.", "{m} different clubs are chosen."],
        ["Jeder Schüler hat genau einen Klub; ein Klub hat mehrere Schüler, die Umkehrung ist keine Funktion.", "Zwei Schüler teilen einen Klub: nicht injektiv.", "Es werden {m} verschiedene Klubs gewählt."]),
    },
  ];
  const KULUP = [T("Satranç", "Chess", "Schach"), T("Tiyatro", "Drama", "Theater"), T("Müzik", "Music", "Musik"), T("Robotik", "Robotics", "Robotik")];
  const AD = ["Ada", "Bora", "Ceren", "Deniz", "Emre"];
  add({ id: "mat-9-fonksiyon-tek-yargi", topic: "mat-fonksiyon", level: 2, type: "statements", ...FY[0], scenarios: [{}, ...FY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 118);
      const kutu = (x0, ad, pts) => { s.add(f.rect(x0, 8, 96, 92, "ln"), f.arrow(x0 + 6, 54, x0 + 90, 54, "thin", 5), f.arrow(x0 + 48, 96, x0 + 48, 12, "thin", 5), f.text(x0 + 48, 110, ad, { size: 13, cls: "b" })); for (let i = 1; i < pts.length; i++) s.add(f.line(x0 + pts[i - 1][0], pts[i - 1][1], x0 + pts[i][0], pts[i][1], "ln thick")); };
      kutu(6, "K", [[14, 86], [34 + 4 * v.h, 74 - 6 * v.m], [62, 46 - 4 * v.m], [84, 20]]);
      kutu(112, "L", [[82, 18], [36, 40 + 3 * v.n], [22 + 4 * v.h, 54], [36, 68 - 3 * v.n], [82, 90]]);
      kutu(218, "M", [[12, 18], [48 + 8 * v.h, 82 - 4 * v.n], [84, 22 + 4 * v.m]]);
      return s; },
    (v, f) => { const s = f.svg(320, 176), A = [1, 2, 3, 4], B = [5, 6, 7, 8, 9], ya = (i) => 40 + i * 34, yb = (i) => 24 + i * 30;
      s.add(f.text(70, 8, "A", { size: 14, cls: "b" }), f.text(250, 8, "B", { size: 14, cls: "b" }));
      A.forEach((a, i) => s.add(f.circle(70, ya(i), 12, "obj"), f.text(70, ya(i), f.n(a), { size: 12 })));
      B.forEach((b, i) => s.add(f.circle(250, yb(i) + 4, 12, "obj"), f.text(250, yb(i) + 4, f.n(b), { size: 12 })));
      [v.i1, v.i2, v.i3, v.i4].forEach((b, i) => s.add(f.arrow(83, ya(i), 237, yb(b - 5) + 4, "ln", 7)));
      return s; },
    (v, f) => { const s = f.svg(320, 76), xs = [-3, -2, -1, 0, 1, 2, 3];
      s.add(f.table(6, 8, [42, 38, 38, 38, 38, 38, 38, 38], 30, [["x", ...xs.map((x) => f.n(x))], ["f(x)", ...xs.map((x) => f.n((x - v.h) * (x - v.h) - v.d))]])); return s; },
    (v, f) => { const s = f.svg(320, 224), pts = [[-4, v.y0], [-1, v.y1], [2, v.y2], [4, v.y3]], d = duzlem(f, s, -5, 5, -5, 6, { cizgi: [pts] }); kirik(f, s, d, pts); return s; },
    (v, f) => { const s = f.svg(320, 100), kl = Array.from({ length: 5 }, (_, i) => (i === 4 ? v.o % v.m : (v.o + i) % v.m));
      s.add(f.table(6, 8, [58, 50, 50, 50, 50, 50], 30, [[L(f, "öğrenci", "student", "Schüler"), ...AD], [L(f, "kulüp", "club", "Klub"), ...kl.map((k) => ["S", "T", "M", "R"][k])]]));
      s.add(f.text(160, 82, [0, 1, 2, 3].slice(0, v.m).map((k) => ["S", "T", "M", "R"][k] + ": " + f.t(KULUP[k])).join(", "), { size: 11 }));
      return s; },
  ]);
})();
