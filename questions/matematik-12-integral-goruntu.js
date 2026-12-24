// MATEMATİK · 10 ve 12. sınıf (Maarif MAT.10 Fonksiyonlar, MAT.12 İntegral): grafiği verilen parçalı doğrusal
// fonksiyonda belirli integral ve alan; görüntü kümesi, bileşke değer, denklem çözüm sayısı (şekilli) (#269). Kalıplar
// TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi
// şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-integral-goruntu.js fonksiyonu köşe noktalarından kurup integrali küçük adımlarla toplayarak,
// görüntüleri ve çözümleri x'i ince adımlarla tarayarak hesaplar.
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
  const sy = (n) => (n < 0 ? "−" : "") + String(Math.abs(n)).replace(".", ",");
  // kareli zeminde parçalı doğrusal grafik; xs, ys köşeler; o.alan: grafik ile x ekseni arası taranır; o.yatay: y = k doğrusu
  const grafik = (f, xs, ys, o = {}) => {
    const xmax = xs[xs.length - 1], ymin = Math.min(0, ...ys) - 1, ymax = Math.max(0, ...ys) + 1, c = Math.min(240 / (xmax + 1), 190 / (ymax - ymin));
    const W = 300, H = 40 + (ymax - ymin) * c + (o.alt ? 22 : 0), x0 = 40, yTop = 22, s = f.svg(W, H), X = (x) => x0 + x * c, Y = (y) => yTop + (ymax - y) * c;
    for (let i = 0; i <= xmax; i++) s.add(f.line(X(i), Y(ymin), X(i), Y(ymax), "grid"));
    for (let j = ymin; j <= ymax; j++) s.add(f.line(X(0), Y(j), X(xmax), Y(j), "grid"));
    if (o.alan) s.add(f.poly([[X(xs[0]), Y(0)], ...xs.map((x, i) => [X(x), Y(ys[i])]), [X(xmax), Y(0)]], "liq"));
    s.add(f.arrow(X(0), Y(0), X(xmax) + 22, Y(0)), f.arrow(X(0), Y(ymin), X(0), Y(ymax) - 14), f.text(X(xmax) + 22, Y(0) + 14, "x", { cls: "mut" }), f.text(X(0) - 10, Y(ymax) - 14, "y", { cls: "mut" }));
    for (let i = 1; i <= xmax; i++) s.add(f.text(X(i), Y(ymin) + 12, String(i), { size: 10, cls: "mut" }));
    for (let j = ymin + 1; j < ymax; j++) if (j !== 0) s.add(f.text(X(0) - 8, Y(j), sy(j), { size: 10, cls: "mut", a: "end" }));
    if (o.yatay != null) s.add(f.line(X(0), Y(o.yatay), X(xmax), Y(o.yatay), "acc"), f.text(X(xmax) + 6, Y(o.yatay) + (o.yatay < 0 ? 18 : -8), "y = " + sy(o.yatay), { size: 11, a: "start", halo: true }));
    s.add(f.polyline(xs.map((x, i) => [X(x), Y(ys[i])]), "plot"));
    xs.forEach((x, i) => s.add(f.dot(X(x), Y(ys[i]), 3)));
    s.add(f.text(X(xs[1]) + 8, Y(ys[1]) - 10, o.ad || "f", { size: 13, cls: "b", a: "start", halo: true }));
    if (o.alt) s.add(f.text(W / 2, H - 10, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const X4 = [0, 2, 4, 6], X5 = [0, 2, 4, 6, 8], YV = (v, n) => Array.from({ length: n }, (_, i) => v["y" + i]);

  const SEKIL = {
    "mat-12-integral-grafik": [
      (v, f) => grafik(f, X4, YV(v, 4), { alan: true }),
      (v, f) => grafik(f, X4, [v.a, 0, -v.b, 0], { alan: true }),
      (v, f) => grafik(f, X4, [0, v.a, 0, -v.b], { alan: true, alt: f.et("Taralı bölgelerin toplam alanı = ?", "total shaded area = ?", "gesamte schraffierte Fläche = ?") }),
      (v, f) => grafik(f, X4, YV(v, 4), { alt: "∫ (f(x) + " + v.c + ") dx, " + f.et("0'dan 6'ya", "from 0 to 6", "von 0 bis 6") }),
      (v, f) => grafik(f, X4, YV(v, 4), { alt: "∫ f′(x) dx, " + f.et("0'dan 6'ya", "from 0 to 6", "von 0 bis 6") }),
    ],
    "mat-10-grafik-goruntu": [
      (v, f) => grafik(f, X5, YV(v, 5), { alt: "f : [0, 8] → ℝ" }),
      (v, f) => grafik(f, X5, YV(v, 5), { alt: "(f ∘ f)(2) = ?" }),
      (v, f) => grafik(f, X5, YV(v, 5), { yatay: v.kv }),
      (v, f) => grafik(f, X5, YV(v, 5), { alan: true }),
      (v, f) => grafik(f, X5, YV(v, 5), { alt: "f(3) + f(5) = ?" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Grafikten belirli integral ----------
  const Y4 = { y0: { min: 1, max: 5 }, y1: { min: 1, max: 5 }, y2: { min: 1, max: 5 }, y3: { min: 1, max: 5 } };
  const I4 = "y0 + 2 * y1 + 2 * y2 + y3";
  add({
    id: "mat-12-integral-grafik", topic: "mat-analiz", grade: 11, level: 2,
    ...K({ ...Y4, x: I4, d1: "y0 + y1 + y2 + y3", d2: "2 * (y0 + y1 + y2 + y3)", d3: I4 + " + 2", d4: "6 * max(y0, y1, y2, y3)" }, [],
      T("Şekilde [0, 6] aralığında tanımlı f fonksiyonunun grafiği kareli zeminde verilmiştir. 0'dan 6'ya f(x) dx integralinin değeri kaçtır?",
        "The graph of f on [0, 6] is drawn on squared paper. What is the integral of f(x) dx from 0 to 6?",
        "Der Graph von f auf [0, 6] ist auf Karopapier gezeichnet. Wie groß ist das Integral von f(x) dx von 0 bis 6?"),
      S(["Grafik x ekseninin üstünde olduğundan integral, grafik ile eksen arasındaki alandır.", "Her 2 birimlik aralık bir yamuktur: alanlar ({y0} + {y1}), ({y1} + {y2}) ve ({y2} + {y3}) (yükseklik 2, bölü 2).", "Toplam = {=y0+y1} + {=y1+y2} + {=y2+y3} = {x}."],
        ["The graph is above the x axis, so the integral is the area between the graph and the axis.", "Each 2-unit interval is a trapezoid with areas ({y0} + {y1}), ({y1} + {y2}) and ({y2} + {y3}) (height 2, halved).", "Total = {=y0+y1} + {=y1+y2} + {=y2+y3} = {x}."],
        ["Der Graph liegt über der x-Achse, also ist das Integral die Fläche zwischen Graph und Achse.", "Jedes 2 Einheiten breite Stück ist ein Trapez mit den Flächen ({y0} + {y1}), ({y1} + {y2}) und ({y2} + {y3}) (Höhe 2, halbiert).", "Summe = {=y0+y1} + {=y1+y2} + {=y2+y3} = {x}."])),
    // Kurgular: alan olarak integral, işaretli integral, toplam alan, sabit eklenmiş integral, türevin integrali
    scenarios: [
      {},
      K({ a: { min: 3, max: 8 }, b: { min: 1, max: 3 }, x: "a - 2 * b", d1: "a + 2 * b", d2: "a - b", d3: "2 * b", d4: "a" }, ["a > 2 * b"],
        T("Şekildeki f fonksiyonunun grafiği x eksenini x = 2 noktasında keser ve [2, 6] aralığında eksenin altında kalır. Buna göre 0'dan 6'ya f(x) dx integrali kaçtır?",
          "The graph of f crosses the x axis at x = 2 and stays below it on [2, 6]. What is the integral of f(x) dx from 0 to 6?",
          "Der Graph von f schneidet die x-Achse bei x = 2 und bleibt auf [2, 6] darunter. Wie groß ist das Integral von f(x) dx von 0 bis 6?"),
        S(["Eksenin üstündeki üçgenin alanı 2 · {a} / 2 = {a}; bu kısım integrale + olarak girer.", "Eksenin altındaki üçgenin alanı 4 · {b} / 2 = {=2*b}; bu kısım − olarak girer.", "İntegral = {a} − {=2*b} = {x}."],
          ["The triangle above the axis has area 2 · {a} / 2 = {a} and counts positively.", "The triangle below has area 4 · {b} / 2 = {=2*b} and counts negatively.", "Integral = {a} − {=2*b} = {x}."],
          ["Das Dreieck über der Achse hat die Fläche 2 · {a} / 2 = {a} und zählt positiv.", "Das Dreieck darunter hat die Fläche 4 · {b} / 2 = {=2*b} und zählt negativ.", "Integral = {a} − {=2*b} = {x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "2 * a + b", d1: "2 * a - b", d2: "a + b", d3: "2 * (a + b)", d4: "2 * a + b + 1" }, ["a != b"],
        T("Şekilde [0, 6] aralığında tanımlı f fonksiyonunun grafiği ile x ekseni arasında kalan bölgeler taranmıştır. Taralı bölgelerin alanları toplamı kaç birimkaredir?",
          "The regions between the graph of f on [0, 6] and the x axis are shaded. What is their total area?",
          "Die Bereiche zwischen dem Graphen von f auf [0, 6] und der x-Achse sind schraffiert. Wie groß ist ihre Gesamtfläche?"),
        S(["Eksenin üstündeki üçgen: taban 4 (0'dan 4'e), yükseklik {a} ⇒ alan {=2*a}.", "Eksenin altındaki üçgen: taban 2 (4'ten 6'ya), yükseklik {b} ⇒ alan {b}.", "Alanlar işaretsiz toplanır: {=2*a} + {b} = {x}."],
          ["Triangle above the axis: base 4 (from 0 to 4), height {a} ⇒ area {=2*a}.", "Triangle below the axis: base 2 (from 4 to 6), height {b} ⇒ area {b}.", "Areas add without sign: {=2*a} + {b} = {x}."],
          ["Dreieck über der Achse: Grundseite 4 (von 0 bis 4), Höhe {a} ⇒ Fläche {=2*a}.", "Dreieck unter der Achse: Grundseite 2 (von 4 bis 6), Höhe {b} ⇒ Fläche {b}.", "Flächen ohne Vorzeichen addiert: {=2*a} + {b} = {x}."])),
      K({ ...Y4, c: { min: 1, max: 4 }, x: I4 + " + 6 * c", d1: I4 + " + c", d2: I4, d3: I4 + " + 6 * c + 6", d4: "6 * c" }, [],
        T("Şekilde [0, 6] aralığında tanımlı f fonksiyonunun grafiği verilmiştir. 0'dan 6'ya (f(x) + {c}) dx integralinin değeri kaçtır?",
          "The figure shows the graph of f on [0, 6]. What is the integral of (f(x) + {c}) dx from 0 to 6?",
          "Die Abbildung zeigt den Graphen von f auf [0, 6]. Wie groß ist das Integral von (f(x) + {c}) dx von 0 bis 6?"),
        S(["İntegral toplamı ayırır: ∫ f(x) dx + ∫ {c} dx.", "Grafikten ∫ f(x) dx = {=y0+y1} + {=y1+y2} + {=y2+y3} = {=y0+2*y1+2*y2+y3}; ∫ {c} dx = {c} · 6 = {=6*c}.", "Toplam = {x}."],
          ["The integral splits the sum: ∫ f(x) dx + ∫ {c} dx.", "From the graph ∫ f(x) dx = {=y0+y1} + {=y1+y2} + {=y2+y3} = {=y0+2*y1+2*y2+y3}; ∫ {c} dx = {c} · 6 = {=6*c}.", "Total = {x}."],
          ["Das Integral teilt die Summe: ∫ f(x) dx + ∫ {c} dx.", "Aus dem Graphen ∫ f(x) dx = {=y0+y1} + {=y1+y2} + {=y2+y3} = {=y0+2*y1+2*y2+y3}; ∫ {c} dx = {c} · 6 = {=6*c}.", "Summe = {x}."])),
      K({ ...Y4, x: "y3 - y0", d1: "y3 + y0", d2: I4, d3: "y3", d4: "y3 - y0 + 1" }, ["y3 > y0"],
        T("Şekilde [0, 6] aralığında tanımlı ve türevlenebilir kabul edilen f fonksiyonunun grafiği verilmiştir. 0'dan 6'ya f′(x) dx integralinin değeri kaçtır?",
          "The figure shows the graph of f on [0, 6]. What is the integral of f′(x) dx from 0 to 6?",
          "Die Abbildung zeigt den Graphen von f auf [0, 6]. Wie groß ist das Integral von f′(x) dx von 0 bis 6?"),
        S(["Türevin integrali, fonksiyonun uç değerleri farkıdır: ∫ f′(x) dx = f(6) − f(0).", "Grafikten f(6) = {y3}, f(0) = {y0}.", "{y3} − {y0} = {x}."],
          ["The integral of a derivative is the difference of end values: ∫ f′(x) dx = f(6) − f(0).", "From the graph f(6) = {y3}, f(0) = {y0}.", "{y3} − {y0} = {x}."],
          ["Das Integral der Ableitung ist die Differenz der Randwerte: ∫ f′(x) dx = f(6) − f(0).", "Aus dem Graphen f(6) = {y3}, f(0) = {y0}.", "{y3} − {y0} = {x}."])),
    ],
  });

  // ---------- 2) Grafikten görüntü, bileşke ve çözüm sayısı ----------
  const Y5 = { y0: { min: -3, max: 4 }, y1: { min: -3, max: 4 }, y2: { min: -3, max: 4 }, y3: { min: -3, max: 4 }, y4: { min: -3, max: 4 } };
  const MAX = "max(y0, y1, y2, y3, y4)", MIN = "min(y0, y1, y2, y3, y4)";
  const KES = [0, 1, 2, 3].map((i) => `if((y${i} - kv) * (y${i + 1} - kv) < 0, 1, 0)`).join(" + ");
  const POZ = [0, 1, 2, 3, 4].map((i) => `if(y${i} > 0, 1, 0)`).concat([0, 1, 2, 3].map((i) => `if(y${i} + y${i + 1} > 0, 1, 0)`)).join(" + ");
  add({
    id: "mat-10-grafik-goruntu", topic: "mat-fonksiyon", grade: 10, level: 2,
    ...K({ ...Y5, x: `${MAX} - ${MIN} + 1`, d1: `${MAX} - ${MIN}`, d2: `${MAX} - ${MIN} + 2`, d3: `${MAX} - ${MIN} + 3`, d4: `2 * (${MAX} - ${MIN} + 1)` }, [`${MAX} - ${MIN} >= 3`],
      T("Şekilde [0, 8] aralığında tanımlı f fonksiyonunun grafiği verilmiştir. f fonksiyonunun görüntü kümesinde kaç tam sayı vardır?",
        "The figure shows the graph of f on [0, 8]. How many integers are in the range (image set) of f?",
        "Die Abbildung zeigt den Graphen von f auf [0, 8]. Wie viele ganze Zahlen enthält die Wertemenge von f?"),
      S(["Grafik kesintisiz olduğundan görüntü kümesi en küçük ile en büyük değer arasındaki bütün sayılardır.", "En küçük değer {=min(y0,y1,y2,y3,y4)}, en büyük değer {=max(y0,y1,y2,y3,y4)}.", "Tam sayılar: {=max(y0,y1,y2,y3,y4)} − ({=min(y0,y1,y2,y3,y4)}) + 1 = {x}."],
        ["The graph has no breaks, so the range is every number between the smallest and largest values.", "Smallest value {=min(y0,y1,y2,y3,y4)}, largest {=max(y0,y1,y2,y3,y4)}.", "Integers: {=max(y0,y1,y2,y3,y4)} − ({=min(y0,y1,y2,y3,y4)}) + 1 = {x}."],
        ["Der Graph ist durchgehend, also besteht die Wertemenge aus allen Zahlen zwischen kleinstem und größtem Wert.", "Kleinster Wert {=min(y0,y1,y2,y3,y4)}, größter {=max(y0,y1,y2,y3,y4)}.", "Ganze Zahlen: {=max(y0,y1,y2,y3,y4)} − ({=min(y0,y1,y2,y3,y4)}) + 1 = {x}."])),
    // Kurgular: görüntüdeki tam sayılar, bileşke değer, yatay doğruyla kesişim sayısı, pozitif değerli tam sayı x'ler, ara noktalarda değer
    scenarios: [
      {},
      K({ ...Y5, y1: { values: [0, 2, 4] }, x: "pick(y1 / 2 + 1, y0, y1, y2)", d1: "x + 3", d2: "x + 1", d3: "x + 2", d4: "2 * x + 4" }, [],
        T("Şekilde [0, 8] aralığında tanımlı f fonksiyonunun grafiği verilmiştir. (f ∘ f)(2) değeri kaçtır?",
          "The figure shows the graph of f on [0, 8]. What is (f ∘ f)(2)?",
          "Die Abbildung zeigt den Graphen von f auf [0, 8]. Wie groß ist (f ∘ f)(2)?"),
        S(["Önce içteki: grafikten f(2) = {y1}.", "Sonra f({y1}) değerini grafikten okuyalım.", "(f ∘ f)(2) = f({y1}) = {x}."],
          ["Inner first: from the graph f(2) = {y1}.", "Then read f({y1}) from the graph.", "(f ∘ f)(2) = f({y1}) = {x}."],
          ["Zuerst innen: aus dem Graphen f(2) = {y1}.", "Dann f({y1}) aus dem Graphen ablesen.", "(f ∘ f)(2) = f({y1}) = {x}."])),
      K({ ...Y5, m: { min: -2, max: 3 }, kv: "m + 0.5", x: KES, d1: `${KES} + 1`, d2: `${KES} + 2`, d3: `${KES} + 3`, d4: `${KES} + 4` }, [`${KES} >= 2`],
        T("Şekilde [0, 8] aralığında tanımlı f fonksiyonunun grafiği ve y = {kv} doğrusu verilmiştir. f(x) = {kv} denkleminin kaç farklı çözümü vardır?",
          "The figure shows the graph of f on [0, 8] and the line y = {kv}. How many different solutions does f(x) = {kv} have?",
          "Die Abbildung zeigt den Graphen von f auf [0, 8] und die Gerade y = {kv}. Wie viele verschiedene Lösungen hat f(x) = {kv}?"),
        S(["f(x) = {kv} denkleminin çözümleri, y = {kv} doğrusunun grafiği kestiği noktaların apsisleridir.", "Grafiğin her doğru parçası, uçları doğrunun farklı yanlarındaysa onu bir kez keser.", "Kesişim sayısı = {x}."],
          ["The solutions of f(x) = {kv} are the x values where the line y = {kv} meets the graph.", "Each straight piece of the graph crosses the line once if its ends lie on different sides of it.", "Number of crossings = {x}."],
          ["Die Lösungen von f(x) = {kv} sind die x-Werte, an denen die Gerade y = {kv} den Graphen trifft.", "Jedes Teilstück schneidet die Gerade einmal, wenn seine Enden auf verschiedenen Seiten liegen.", "Anzahl der Schnittpunkte = {x}."])),
      K({ ...Y5, x: POZ, d1: `${POZ} + 1`, d2: `${POZ} - 1`, d3: `9 - (${POZ})`, d4: `${POZ} + 2` }, [`${POZ} >= 2`],
        T("Şekilde [0, 8] aralığında tanımlı f fonksiyonunun grafiği verilmiştir. f(x) &gt; 0 eşitsizliğini sağlayan kaç tam sayı x değeri vardır?",
          "The figure shows the graph of f on [0, 8]. How many integers x satisfy f(x) &gt; 0?",
          "Die Abbildung zeigt den Graphen von f auf [0, 8]. Wie viele ganze Zahlen x erfüllen f(x) &gt; 0?"),
        S(["0'dan 8'e kadar her tam sayıda grafiğin değerini okuyalım; tek sayılarda değer iki komşu köşenin ortalamasıdır.", "Grafiğin x ekseninin üstünde kaldığı tam sayıları sayalım (eksen üzerindekiler sayılmaz).", "Sayı = {x}."],
          ["Read the value at every integer from 0 to 8; at odd x it is the mean of the two neighbouring corners.", "Count the integers where the graph is above the x axis (points on the axis do not count).", "Count = {x}."],
          ["Lies den Wert bei jeder ganzen Zahl von 0 bis 8 ab; bei ungeraden x ist er der Mittelwert der beiden Nachbarecken.", "Zähle die ganzen Zahlen, an denen der Graph über der x-Achse liegt (Punkte auf der Achse zählen nicht).", "Anzahl = {x}."])),
      K({ ...Y5, x: "(y1 + 2 * y2 + y3) / 2", d1: "y1 + 2 * y2 + y3", d2: "y2 + y3", d3: "(y1 + y3) / 2 + 1", d4: "x + 1" }, ["(y1 + 2 * y2 + y3) % 2 == 0"],
        T("Şekilde [0, 8] aralığında tanımlı f fonksiyonunun grafiği verilmiştir. f(3) + f(5) toplamı kaçtır?",
          "The figure shows the graph of f on [0, 8]. What is f(3) + f(5)?",
          "Die Abbildung zeigt den Graphen von f auf [0, 8]. Wie groß ist f(3) + f(5)?"),
        S(["x = 3, köşeler (2, {y1}) ve (4, {y2}) arasının ortasıdır: f(3) = ({y1} + {y2}) / 2.", "x = 5, köşeler (4, {y2}) ve (6, {y3}) arasının ortasıdır: f(5) = ({y2} + {y3}) / 2.", "Toplam = ({y1} + 2 · {y2} + {y3}) / 2 = {x}."],
          ["x = 3 is halfway between the corners (2, {y1}) and (4, {y2}): f(3) = ({y1} + {y2}) / 2.", "x = 5 is halfway between (4, {y2}) and (6, {y3}): f(5) = ({y2} + {y3}) / 2.", "Sum = ({y1} + 2 · {y2} + {y3}) / 2 = {x}."],
          ["x = 3 liegt mittig zwischen den Ecken (2, {y1}) und (4, {y2}): f(3) = ({y1} + {y2}) / 2.", "x = 5 liegt mittig zwischen (4, {y2}) und (6, {y3}): f(5) = ({y2} + {y3}) / 2.", "Summe = ({y1} + 2 · {y2} + {y3}) / 2 = {x}."])),
    ],
  });
})();
