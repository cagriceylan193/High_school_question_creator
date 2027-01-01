// MATEMATİK · 12. sınıf (Maarif MAT.12 Türev ve İntegral): hız-zaman grafiğinin altındaki alanla yol ve konum değişimi,
// grafiğe çizilmiş teğetten türev değeri (şekilli) (#257). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-hiz-teget.js hız grafiğini küçük adımlarla sayısal olarak
// toplayarak ve teğetin eğimini iki noktadan, türevleri ise fonksiyonu yeniden kurup sayısal türev alarak hesaplar.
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
  // hız-zaman grafiği: pts = [[t, v], …]; o.gizliV: bu hız değeri yerine "V" yazılır; o.not: altta yazı
  const hizGrafik = (f, pts, o = {}) => {
    const W = 310, H = 236, s = f.svg(W, H), tmax = pts[pts.length - 1][0], vs = pts.map((p) => p[1]), vmax = Math.max(...vs, 1), vmin = Math.min(...vs, 0);
    const x0 = 48, x1 = W - 52, yTop = 34, yBot = H - (o.not ? 52 : 34), X = (t) => x0 + (t / tmax) * (x1 - x0), Y = (v) => yBot - ((v - vmin) / (vmax - vmin)) * (yBot - yTop), zero = Y(0);
    s.add(f.poly([[X(pts[0][0]), zero], ...pts.map((p) => [X(p[0]), Y(p[1])]), [X(tmax), zero]], "liq"));
    s.add(f.arrow(x0, zero, x1 + 30, zero), f.arrow(x0, vmin < 0 ? yBot + 6 : zero, x0, yTop - 20));
    s.add(f.text(x1 + 30, zero + 15, "t (s)", { size: 11, cls: "mut" }), f.text(x0 + 8, yTop - 22, "v (m/s)", { size: 11, cls: "mut", a: "start" }), f.text(x0 - 8, zero + (vmin < 0 ? -10 : 10), "0", { size: 11, a: "end" }));
    s.add(f.polyline(pts.map((p) => [X(p[0]), Y(p[1])]), "plot"));
    const tl = new Set();
    pts.forEach(([t, v]) => { if (t > 0 && !tl.has(t)) { tl.add(t); s.add(f.text(X(t), zero + (v < 0 ? -12 : 14), String(t), { size: 11, halo: true })); if (v !== 0) s.add(f.line(X(t), zero, X(t), Y(v), "dash")); } });
    const vl = new Set();
    pts.forEach(([t, v]) => {
      if (v === 0 || vl.has(v)) return;
      vl.add(v);
      s.add(f.text(x0 - 8, Y(v), o.gizliV === v ? "V" : (v < 0 ? "−" + -v : String(v)), { size: 12, a: "end", cls: o.gizliV === v ? "b" : undefined }));
      if (t > 0) s.add(f.line(x0, Y(v), X(t), Y(v), "dash"));
    });
    if (o.not) s.add(f.text(W / 2, H - 12, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // y = f(x) eğrisi ve A(a, y0) noktasındaki teğeti; o.ikinci: teğet üzerindeki ikinci nokta [ad, x]; o.not
  const tegetGrafik = (f, v, o = {}) => {
    const a = v.a, m = v.m, y0 = v.y0, c = 0.45, fx = (x) => y0 + m * (x - a) + c * (x - a) * (x - a), tg = (x) => y0 + m * (x - a);
    const xmin = -1.2, xmax = a + 2.6, ys = [0, fx(xmin), fx(xmax), tg(xmin), tg(xmax), y0];
    const ymin = Math.min(...ys) - 1, ymax = Math.min(Math.max(...ys), y0 + 3 * m + 4) + 1;
    const W = 300, H = 250, s = f.svg(W, H), X = (x) => 30 + ((x - xmin) / (xmax - xmin)) * 230, Y = (y) => 220 - ((y - ymin) / (ymax - ymin)) * 196, ok = (y) => y >= ymin && y <= ymax;
    s.add(f.arrow(X(xmin), Y(0), X(xmax) + 18, Y(0)), f.arrow(X(0), Y(ymin), X(0), Y(ymax) - 14), f.text(X(xmax) + 18, Y(0) + 14, "x", { cls: "mut" }), f.text(X(0) - 10, Y(ymax) - 12, "y", { cls: "mut" }));
    const egri = []; for (let i = 0; i <= 80; i++) { const x = xmin + ((xmax - xmin) * i) / 80, y = fx(x); if (ok(y)) egri.push([X(x), Y(y)]); }
    s.add(f.polyline(egri, "plot"));
    const tx1 = Math.max(xmin, (ymin - y0) / m + a), tx2 = Math.min(xmax, (ymax - y0) / m + a);
    s.add(f.line(X(tx1), Y(tg(tx1)), X(tx2), Y(tg(tx2)), "ln"));
    s.add(f.dot(X(a), Y(y0), 3.5), f.text(X(a) + 10, Y(y0) + 12, "A(" + a + ", " + y0 + ")", { size: 12, a: "start", halo: true }));
    if (o.ikinci) { const [ad, x2] = o.ikinci, y2 = tg(x2); s.add(f.dot(X(x2), Y(y2), 3.5), f.text(X(x2) + 10, Y(y2) + (x2 === 0 ? 14 : -10), ad + "(" + x2 + ", " + y2 + ")", { size: 12, a: "start", halo: true })); }
    const ex = egri[egri.length - 1]; s.add(f.text(ex[0] - 14, ex[1] + 2, "f", { size: 13, cls: "b", a: "end", halo: true }));
    if (o.not) s.add(f.text(W / 2 + 40, H - 8, o.not, { size: 12, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-12-hiz-alan": [
      (v, f) => hizGrafik(f, [[0, 0], [v.t1, v.V], [v.t1 + v.dt, v.V], [v.t1 + v.dt + v.t4, 0]]),
      (v, f) => hizGrafik(f, [[0, v.v0], [v.T, v.v1]]),
      (v, f) => hizGrafik(f, [[0, 0], [v.h, v.V], [v.h + v.dt, v.V], [2 * v.h + v.dt, 0]], { not: f.et("ortalama hız = ?", "average speed = ?", "Durchschnittsgeschwindigkeit = ?") }),
      (v, f) => hizGrafik(f, [[0, v.a], [v.T, -v.b]]),
      (v, f) => hizGrafik(f, [[0, 0], [v.t1, v.V], [v.t1 + v.dt, v.V], [v.t1 + v.dt + v.t4, 0]], { gizliV: v.V, not: f.et("alınan yol ", "distance ", "Strecke ") + v.D + " m" }),
    ],
    "mat-12-teget-egim": [
      (v, f) => tegetGrafik(f, v, { ikinci: ["B", 0] }),
      (v, f) => tegetGrafik(f, v, { ikinci: ["B", 0], not: "g(x) = x · f(x)" }),
      (v, f) => tegetGrafik(f, v, { ikinci: ["B", 0], not: "h(x) = f(x) · f(x)" }),
      (v, f) => tegetGrafik(f, v, { ikinci: ["C", v.a + 2] }),
      (v, f) => tegetGrafik(f, v, { ikinci: ["B", 0], not: "k(x) = f(2x)" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Hız-zaman grafiğinde alan ----------
  const YAMUK = { V: { values: [4, 6, 8, 10, 12, 16, 20] }, t1: { min: 1, max: 4 }, dt: { min: 1, max: 6 }, t4: { min: 1, max: 4 } };
  add({
    id: "mat-12-hiz-alan", topic: "mat-analiz", grade: 11, level: 2,
    ...K({ ...YAMUK, x: "V * (t1 + 2 * dt + t4) / 2", d1: "V * (t1 + dt + t4)", d2: "V * dt", d3: "V * (t1 + dt)", d4: "V * (t1 + 2 * dt + t4) / 2 + V" }, [],
      T("Doğrusal bir yolda giden bir aracın hız-zaman grafiği şekilde verilmiştir. Araç 0 ile {=t1+dt+t4}. saniyeler arasında kaç metre yol almıştır?",
        "The figure shows the velocity-time graph of a car on a straight road. How many metres does the car travel between second 0 and second {=t1+dt+t4}?",
        "Die Abbildung zeigt das Geschwindigkeit-Zeit-Diagramm eines Autos auf gerader Straße. Wie viele Meter legt es zwischen Sekunde 0 und Sekunde {=t1+dt+t4} zurück?"),
      S(["Alınan yol, hız grafiği ile t ekseni arasındaki alana eşittir.", "Şekil bir yamuktur: tabanlar {=t1+dt+t4} ve {dt}, yükseklik {V}.", "Alan = ({=t1+dt+t4} + {dt}) · {V} / 2 = {x} m."],
        ["The distance equals the area between the velocity graph and the t axis.", "The shape is a trapezoid: bases {=t1+dt+t4} and {dt}, height {V}.", "Area = ({=t1+dt+t4} + {dt}) · {V} / 2 = {x} m."],
        ["Der Weg ist die Fläche zwischen Geschwindigkeitsgraph und t-Achse.", "Die Figur ist ein Trapez: Grundseiten {=t1+dt+t4} und {dt}, Höhe {V}.", "Fläche = ({=t1+dt+t4} + {dt}) · {V} / 2 = {x} m."]), { unit: "m" }),
    // Kurgular: yamuk alan, düzgün hızlanma, ortalama hız, işaret değiştiren hızla konum değişimi, yoldan en büyük hız
    scenarios: [
      {},
      K({ v0: { min: 2, max: 10 }, v1: { min: 4, max: 20 }, T: { min: 2, max: 8 }, x: "(v0 + v1) * T / 2", d1: "v1 * T", d2: "(v1 - v0) * T", d3: "v0 * T", d4: "(v0 + v1) * T" }, ["v1 > v0 + 1", "((v0 + v1) * T) % 2 == 0"],
        T("Hızını düzgün olarak artıran bir bisikletlinin hız-zaman grafiği şekildedir. Bisikletli ilk {T} saniyede kaç metre yol almıştır?",
          "The graph shows the velocity of a cyclist who speeds up steadily. How many metres does the cyclist cover in the first {T} seconds?",
          "Das Diagramm zeigt die Geschwindigkeit eines gleichmäßig beschleunigenden Radfahrers. Wie viele Meter legt er in den ersten {T} Sekunden zurück?"),
        S(["Yol = grafiğin altındaki alan; şekil, paralel kenarları {v0} ve {v1} olan bir yamuktur.", "Yükseklik (süre) {T} s.", "Alan = ({v0} + {v1}) · {T} / 2 = {x} m."],
          ["Distance = area under the graph; the shape is a trapezoid with parallel sides {v0} and {v1}.", "Its height (the time) is {T} s.", "Area = ({v0} + {v1}) · {T} / 2 = {x} m."],
          ["Weg = Fläche unter dem Graphen; ein Trapez mit den parallelen Seiten {v0} und {v1}.", "Die Höhe (Zeit) ist {T} s.", "Fläche = ({v0} + {v1}) · {T} / 2 = {x} m."]), { unit: "m" }),
      K({ h: { min: 1, max: 3 }, dt: { min: 1, max: 6 }, c: { min: 1, max: 3 }, V: "c * (2 * h + dt)", x: "c * (h + dt)", d1: "c * (2 * h + dt)", d2: "c * dt", d3: "c * (2 * h + dt) - c", d4: "c * (h + dt) * (2 * h + dt)" }, [],
        T("Bir koşucunun hız-zaman grafiği şekilde verilmiştir. Koşucunun 0 ile {=2*h+dt}. saniyeler arasındaki ortalama hızı kaç m/s'dir?",
          "The figure shows a runner's velocity-time graph. What is the runner's average speed between second 0 and second {=2*h+dt}, in m/s?",
          "Die Abbildung zeigt das Geschwindigkeit-Zeit-Diagramm eines Läufers. Wie groß ist die Durchschnittsgeschwindigkeit zwischen Sekunde 0 und Sekunde {=2*h+dt} in m/s?"),
        S(["Yol = yamuğun alanı = ({=2*h+dt} + {dt}) · {V} / 2 = {=c*(h+dt)*(2*h+dt)} m.", "Ortalama hız = toplam yol ÷ toplam süre.", "{=c*(h+dt)*(2*h+dt)} ÷ {=2*h+dt} = {x} m/s."],
          ["Distance = trapezoid area = ({=2*h+dt} + {dt}) · {V} / 2 = {=c*(h+dt)*(2*h+dt)} m.", "Average speed = total distance ÷ total time.", "{=c*(h+dt)*(2*h+dt)} ÷ {=2*h+dt} = {x} m/s."],
          ["Weg = Trapezfläche = ({=2*h+dt} + {dt}) · {V} / 2 = {=c*(h+dt)*(2*h+dt)} m.", "Durchschnittsgeschwindigkeit = Gesamtweg ÷ Gesamtzeit.", "{=c*(h+dt)*(2*h+dt)} ÷ {=2*h+dt} = {x} m/s."]), { unit: "m/s" }),
      K({ a: { min: 4, max: 12 }, b: { min: 1, max: 8 }, T: { min: 2, max: 10 }, x: "(a - b) * T / 2", d1: "(a + b) * T / 2", d2: "a * T", d3: "(a - b) * T", d4: "b * T" }, ["a > b", "((a - b) * T) % 2 == 0"],
        T("Doğrusal bir rayda hareket eden bir oyuncak trenin hız-zaman grafiği şekildedir; hızın negatif olduğu yerde tren geri gider. Trenin 0 ile {T}. saniyeler arasındaki konum değişimi kaç metredir?",
          "The graph shows the velocity of a toy train on a straight track; where the velocity is negative the train moves backwards. What is the train's change in position between second 0 and second {T}, in metres?",
          "Das Diagramm zeigt die Geschwindigkeit eines Spielzeugzugs auf gerader Schiene; wo sie negativ ist, fährt der Zug rückwärts. Wie groß ist die Ortsänderung zwischen Sekunde 0 und Sekunde {T} in Metern?"),
        S(["Konum değişimi, eksenin üstündeki alan eksi altındaki alandır (işaretli alan).", "Hız doğrusal değiştiği için işaretli alan = ortalama hız · süre = ({a} + (−{b})) / 2 · {T}.", "({a} − {b}) · {T} / 2 = {x} m."],
          ["The change in position is the area above the axis minus the area below (signed area).", "The velocity changes linearly, so signed area = mean velocity · time = ({a} + (−{b})) / 2 · {T}.", "({a} − {b}) · {T} / 2 = {x} m."],
          ["Die Ortsänderung ist die Fläche über der Achse minus die darunter (vorzeichenbehaftet).", "Die Geschwindigkeit ändert sich linear, also Fläche = mittlere Geschwindigkeit · Zeit = ({a} + (−{b})) / 2 · {T}.", "({a} − {b}) · {T} / 2 = {x} m."]), { unit: "m" }),
      K({ ...YAMUK, D: "V * (t1 + 2 * dt + t4) / 2", x: "V", d1: "2 * V", d2: "V / 2", d3: "V + 2", d4: "V + t1 + dt + t4" }, [],
        T("Bir aracın hız-zaman grafiği şekildedir. Araç 0 ile {=t1+dt+t4}. saniyeler arasında {D} m yol aldığına göre ulaştığı en büyük hız V kaç m/s'dir?",
          "The figure shows a car's velocity-time graph. The car travels {D} m between second 0 and second {=t1+dt+t4}. What is its top speed V in m/s?",
          "Die Abbildung zeigt das Geschwindigkeit-Zeit-Diagramm eines Autos. Es legt zwischen Sekunde 0 und Sekunde {=t1+dt+t4} {D} m zurück. Wie groß ist seine Höchstgeschwindigkeit V in m/s?"),
        S(["Yol = yamuğun alanı = ({=t1+dt+t4} + {dt}) · V / 2.", "({=t1+2*dt+t4}) · V / 2 = {D}.", "V = 2 · {D} / {=t1+2*dt+t4} = {x} m/s."],
          ["Distance = trapezoid area = ({=t1+dt+t4} + {dt}) · V / 2.", "({=t1+2*dt+t4}) · V / 2 = {D}.", "V = 2 · {D} / {=t1+2*dt+t4} = {x} m/s."],
          ["Weg = Trapezfläche = ({=t1+dt+t4} + {dt}) · V / 2.", "({=t1+2*dt+t4}) · V / 2 = {D}.", "V = 2 · {D} / {=t1+2*dt+t4} = {x} m/s."]), { unit: "m/s" }),
    ],
  });

  // ---------- 2) Teğetten türev ----------
  const TG = { a: { min: 1, max: 4 }, m: { min: 1, max: 4 }, b: { min: 1, max: 5 }, y0: "m * a + b" };
  add({
    id: "mat-12-teget-egim", topic: "mat-analiz", level: 2,
    ...K({ ...TG, x: "m", d1: "m + 1", d2: "b", d3: "y0", d4: "2 * m" }, [],
      T("Şekilde y = f(x) fonksiyonunun grafiği ve grafiğe A({a}, {y0}) noktasında teğet olan doğru verilmiştir. Teğet doğru y eksenini B(0, {b}) noktasında kestiğine göre f′({a}) kaçtır?",
        "The figure shows the graph of y = f(x) and the line tangent to it at A({a}, {y0}). The tangent meets the y axis at B(0, {b}). What is f′({a})?",
        "Die Abbildung zeigt den Graphen von y = f(x) und die Tangente im Punkt A({a}, {y0}). Die Tangente schneidet die y-Achse in B(0, {b}). Wie groß ist f′({a})?"),
      S(["f′({a}), A noktasındaki teğetin eğimidir.", "Eğim = ({y0} − {b}) / ({a} − 0) = {=y0-b} / {a}.", "f′({a}) = {x}."],
        ["f′({a}) is the slope of the tangent at A.", "Slope = ({y0} − {b}) / ({a} − 0) = {=y0-b} / {a}.", "f′({a}) = {x}."],
        ["f′({a}) ist die Steigung der Tangente in A.", "Steigung = ({y0} − {b}) / ({a} − 0) = {=y0-b} / {a}.", "f′({a}) = {x}."])),
    // Kurgular: teğetten f′(a), çarpım kuralı, karesinin türevi, teğetin y eksenini kestiği yer, iç fonksiyonla türev
    scenarios: [
      {},
      K({ ...TG, x: "y0 + a * m", d1: "a * m", d2: "y0 * m", d3: "y0 + m", d4: "y0 + a * m + a" }, [],
        T("Şekilde y = f(x) fonksiyonunun grafiği ve A({a}, {y0}) noktasındaki teğeti verilmiştir; teğet y eksenini B(0, {b}) noktasında keser. g(x) = x · f(x) ise g′({a}) kaçtır?",
          "The figure shows y = f(x) and its tangent at A({a}, {y0}); the tangent meets the y axis at B(0, {b}). If g(x) = x · f(x), what is g′({a})?",
          "Die Abbildung zeigt y = f(x) und die Tangente in A({a}, {y0}); sie schneidet die y-Achse in B(0, {b}). Für g(x) = x · f(x): Wie groß ist g′({a})?"),
        S(["Teğetin eğimi: f′({a}) = ({y0} − {b}) / {a} = {m}; ayrıca f({a}) = {y0}.", "Çarpım kuralı: g′(x) = f(x) + x · f′(x).", "g′({a}) = {y0} + {a} · {m} = {x}."],
          ["Tangent slope: f′({a}) = ({y0} − {b}) / {a} = {m}; also f({a}) = {y0}.", "Product rule: g′(x) = f(x) + x · f′(x).", "g′({a}) = {y0} + {a} · {m} = {x}."],
          ["Tangentensteigung: f′({a}) = ({y0} − {b}) / {a} = {m}; außerdem f({a}) = {y0}.", "Produktregel: g′(x) = f(x) + x · f′(x).", "g′({a}) = {y0} + {a} · {m} = {x}."])),
      K({ ...TG, x: "2 * y0 * m", d1: "y0 * m", d2: "2 * y0", d3: "2 * m", d4: "y0 * y0" }, [],
        T("Şekildeki y = f(x) grafiğine A({a}, {y0}) noktasında çizilen teğet, y eksenini B(0, {b}) noktasında kesiyor. h(x) = f(x) · f(x) fonksiyonu için h′({a}) kaçtır?",
          "The tangent drawn to y = f(x) at A({a}, {y0}) meets the y axis at B(0, {b}). For h(x) = f(x) · f(x), what is h′({a})?",
          "Die Tangente an y = f(x) in A({a}, {y0}) schneidet die y-Achse in B(0, {b}). Für h(x) = f(x) · f(x): Wie groß ist h′({a})?"),
        S(["f({a}) = {y0}, f′({a}) = ({y0} − {b}) / {a} = {m}.", "h′(x) = 2 · f(x) · f′(x).", "h′({a}) = 2 · {y0} · {m} = {x}."],
          ["f({a}) = {y0}, f′({a}) = ({y0} − {b}) / {a} = {m}.", "h′(x) = 2 · f(x) · f′(x).", "h′({a}) = 2 · {y0} · {m} = {x}."],
          ["f({a}) = {y0}, f′({a}) = ({y0} − {b}) / {a} = {m}.", "h′(x) = 2 · f(x) · f′(x).", "h′({a}) = 2 · {y0} · {m} = {x}."])),
      K({ ...TG, x: "b", d1: "y0", d2: "m", d3: "y0 - m", d4: "b + m * a + 1" }, ["d3 != x"],
        T("Şekilde y = f(x) grafiğine A({a}, {y0}) noktasında teğet olan doğru, C({=a+2}, {=y0+2*m}) noktasından da geçiyor. Bu teğet doğru y eksenini hangi ordinatta keser?",
          "The line tangent to y = f(x) at A({a}, {y0}) also passes through C({=a+2}, {=y0+2*m}). At which y value does this tangent cross the y axis?",
          "Die Tangente an y = f(x) in A({a}, {y0}) geht auch durch C({=a+2}, {=y0+2*m}). Bei welchem y-Wert schneidet sie die y-Achse?"),
        S(["Eğim = ({=y0+2*m} − {y0}) / 2 = {m}; bu aynı zamanda f′({a}) değeridir.", "Teğet: y − {y0} = {m} · (x − {a}).", "x = 0 için y = {y0} − {=m*a} = {x}."],
          ["Slope = ({=y0+2*m} − {y0}) / 2 = {m}, which is also f′({a}).", "Tangent: y − {y0} = {m} · (x − {a}).", "For x = 0, y = {y0} − {=m*a} = {x}."],
          ["Steigung = ({=y0+2*m} − {y0}) / 2 = {m}, zugleich f′({a}).", "Tangente: y − {y0} = {m} · (x − {a}).", "Für x = 0 ist y = {y0} − {=m*a} = {x}."])),
      K({ ...TG, x: "2 * m", d1: "m", d2: "m / 2", d3: "2 * y0", d4: "4 * m" }, ["a % 2 == 0"],
        T("Şekilde y = f(x) grafiği ve A({a}, {y0}) noktasındaki teğeti verilmiştir; teğet y eksenini B(0, {b}) noktasında keser. k(x) = f(2x) ise k′({=a/2}) kaçtır?",
          "The figure shows y = f(x) and its tangent at A({a}, {y0}); the tangent meets the y axis at B(0, {b}). If k(x) = f(2x), what is k′({=a/2})?",
          "Die Abbildung zeigt y = f(x) und die Tangente in A({a}, {y0}); sie schneidet die y-Achse in B(0, {b}). Für k(x) = f(2x): Wie groß ist k′({=a/2})?"),
        S(["f′({a}) = ({y0} − {b}) / {a} = {m}.", "Zincir kuralı: k′(x) = 2 · f′(2x).", "k′({=a/2}) = 2 · f′({a}) = 2 · {m} = {x}."],
          ["f′({a}) = ({y0} − {b}) / {a} = {m}.", "Chain rule: k′(x) = 2 · f′(2x).", "k′({=a/2}) = 2 · f′({a}) = 2 · {m} = {x}."],
          ["f′({a}) = ({y0} − {b}) / {a} = {m}.", "Kettenregel: k′(x) = 2 · f′(2x).", "k′({=a/2}) = 2 · f′({a}) = 2 · {m} = {x}."])),
    ],
  });
})();
