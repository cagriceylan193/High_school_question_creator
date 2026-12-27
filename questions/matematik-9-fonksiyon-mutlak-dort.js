// MATEMATİK · 9. sınıf (#306): doğrusal fonksiyon ve grafik (zor), mutlak değer (zor ve kolay).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-fonksiyon-mutlak-dort.js tarayarak, sayarak ve benzeterek yeniden hesaplar.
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
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const br = (f, x, u) => f.n(x) + " " + u;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  // sayı doğrusu: [lo, hi] aralığı 20..300 px; noktalar [değer, yazı, üstte mi]
  const dogru = (f, s, y, lo, hi, noktalar) => {
    const X = (t) => 24 + ((t - lo) / (hi - lo)) * 272;
    s.add(f.arrow(10, y, 312, y, "ln", 7));
    (noktalar || []).forEach(([t, et, alt]) => s.add(f.circle(X(t), y, 4, "dot"), yaz(f, X(t), alt ? y + 18 : y - 16, et)));
    return X;
  };
  // grafik ekseni: veri -> piksel
  const eksen = (o) => ({ X: (t) => o.x + (t / o.xmax) * o.w, Y: (v) => o.y + o.h - ((v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0))) * o.h });

  // ---------- 1) Zor: doğrusal fonksiyon ve grafik ----------
  add({
    id: "mat-9-fonksiyon-zor-iki", topic: "mat-fonksiyon", level: 3,
    // k1: iki kademeli su tarifesi
    ...K({ k: { values: [10, 12, 14, 15, 16, 18, 20] }, a: { min: 2, max: 6 }, z: { min: 1, max: 4 }, e: { min: 1, max: 14 }, b: "a + z", F: "a * k + b * e", x: "a * (k + e) / 2", d1: "F / 2", d2: "b * (k + e) / 2", d3: "a * k", d4: "a * e" }, ["e < k", "(k + e) % 2 == 0"], "TL",
      T("Bir beldede aylık su faturasının, kullanılan su miktarına göre değişimi şekildeki doğrusal parçalardan oluşan grafikle verilmiştir. Ayşe'nin bu ayki faturası {F} TL'dir. Can ise Ayşe'nin kullandığı suyun yarısı kadar su kullanmıştır. Can'ın faturası kaç TL'dir?",
        "The graph made of line segments shows a town's monthly water bill against the water used. Ayşe's bill this month is {F} TL. Can used half as much water as Ayşe. How much is Can's bill in TL?",
        "Der Graph aus Strecken zeigt die monatliche Wasserrechnung eines Ortes in Abhängigkeit vom Verbrauch. Ayşes Rechnung beträgt {F} TL. Can hat halb so viel Wasser verbraucht wie Ayşe. Wie hoch ist Cans Rechnung in TL?"),
      T(["{k} m³ için {=a*k} TL ödenir; {k} m³'ten sonra her m³ {b} TL'dir.", "Ayşe: {k} + ({F} − {=a*k}) : {b} = {=k+e} m³.", "Can {=(k+e)/2} m³ kullanır; ilk kademede kalır: {=(k+e)/2} · {a} = {x} TL."],
        ["{k} m³ cost {=a*k} TL; beyond that each m³ costs {b} TL.", "Ayşe: {k} + ({F} − {=a*k}) : {b} = {=k+e} m³.", "Can uses {=(k+e)/2} m³, still in the first tier: {=(k+e)/2} · {a} = {x} TL."],
        ["{k} m³ kosten {=a*k} TL; danach kostet jeder m³ {b} TL.", "Ayşe: {k} + ({F} − {=a*k}) : {b} = {=k+e} m³.", "Can verbraucht {=(k+e)/2} m³, noch in der ersten Stufe: {=(k+e)/2} · {a} = {x} TL."])),
    scenarios: [
      {},
      // k2: yükselen ve alçalan balon
      K({ p: { values: [10, 20, 30] }, q: { values: [10, 20, 30] }, m: { min: 3, max: 8 }, j: { min: 1, max: 4 }, h0: { values: [40, 60, 80] }, HB: "h0 + (p + q) * m", D: "(p + q) * j", tt: "m + j + 1", KS: "h0 + p * tt", LS: "HB - q * tt", x: "m + j", d1: "m", d2: "m - j", d3: "j", d4: "2 * m + j" }, ["j < m", "m != 2 * j", "LS >= 0", "abs(KS - HB) >= HB / 10", "abs(LS - h0) >= HB / 10"], "dk",
        T("Grafik, K balonunun yükselirken, L balonunun alçalırken yerden yüksekliğinin zamana göre doğrusal değişimini göstermektedir. İki balonun yükseklikleri arasındaki fark ikinci kez {D} m olduğunda harekete başlayalı kaç dakika geçmiştir?",
          "The graph shows how the heights of balloon K, which is rising, and balloon L, which is descending, change linearly with time. How many minutes after the start is the difference of their heights {D} m for the second time?",
          "Der Graph zeigt die linear veränderlichen Höhen des steigenden Ballons K und des sinkenden Ballons L. Nach wie vielen Minuten beträgt ihr Höhenunterschied zum zweiten Mal {D} m?"),
        T(["K dakikada ({KS} − {h0}) : {tt} = {p} m yükselir, L ({HB} − {LS}) : {tt} = {q} m alçalır.", "Fark {=HB-h0} − {=p+q}t olarak azalır, sıfır olduktan sonra artar.", "İkinci kez: {=p+q}t − {=HB-h0} = {D}, t = {x} dk."],
          ["K rises ({KS} − {h0}) : {tt} = {p} m per minute, L descends ({HB} − {LS}) : {tt} = {q} m.", "The difference {=HB-h0} − {=p+q}t falls to zero and then grows.", "Second time: {=p+q}t − {=HB-h0} = {D}, t = {x} min."],
          ["K steigt ({KS} − {h0}) : {tt} = {p} m pro Minute, L sinkt ({HB} − {LS}) : {tt} = {q} m.", "Der Unterschied {=HB-h0} − {=p+q}t sinkt auf null und wächst dann.", "Zum zweiten Mal: {=p+q}t − {=HB-h0} = {D}, t = {x} min."])),
      // k3: parçalı grafikte f(x) = c
      K({ m1: { min: 1, max: 3 }, m2: { min: 1, max: 3 }, m3: { min: 1, max: 3 }, u: { min: 1, max: 4 }, w: { min: 1, max: 3 }, y: { min: 1, max: 2 }, e: { min: 1, max: 2 }, a: "u + m2 * w", H: "m1 * a", c: "m1 * u", r: "a + m1 * w", b: "r + m3 * y", h: "c - m2 * m3 * y", s: "b + m2 * y", n: "s + e", E: "c + m3 * e", x: "u + r + s", d1: "u + r", d2: "r + s", d3: "a + b", d4: "u + s" }, ["h >= 0", "n <= 18", "H <= 18", "E <= 18", "H - c >= 2"], "",
        T("Şekilde [0, {n}] aralığında tanımlı, doğrusal parçalardan oluşan f fonksiyonunun grafiği ve köşe noktaları verilmiştir. f(x) = {c} eşitliğini sağlayan x değerlerinin toplamı kaçtır?",
          "The figure shows the graph, made of line segments, of a function f defined on [0, {n}], with its corner points. What is the sum of the values of x with f(x) = {c}?",
          "Die Abbildung zeigt den aus Strecken bestehenden Graphen einer auf [0, {n}] definierten Funktion f mit seinen Eckpunkten. Wie groß ist die Summe der x-Werte mit f(x) = {c}?"),
        T(["İlk parçada eğim {m1}: x₁ = {u}.", "İkinci parçada eğim −{m2}: {H} − {if:m2==1|(x − {a})|{m2}(x − {a})} = {c}, x₂ = {r}.", "Üçüncü parçada eğim {m3}: x₃ = {s}; toplam {u} + {r} + {s} = {x}."],
          ["First segment has slope {m1}: x₁ = {u}.", "Second segment has slope −{m2}: {H} − {if:m2==1|(x − {a})|{m2}(x − {a})} = {c}, x₂ = {r}.", "Third segment has slope {m3}: x₃ = {s}; sum {u} + {r} + {s} = {x}."],
          ["Erste Strecke mit Steigung {m1}: x₁ = {u}.", "Zweite Strecke mit Steigung −{m2}: {H} − {if:m2==1|(x − {a})|{m2}(x − {a})} = {c}, x₂ = {r}.", "Dritte Strecke mit Steigung {m3}: x₃ = {s}; Summe {u} + {r} + {s} = {x}."])),
      // k4: kademeli kabın dolma grafiği
      K({ m: { min: 1, max: 6 }, v: { min: 2, max: 4 }, z: { min: 1, max: 4 }, t1: { min: 3, max: 8 }, dt: { min: 2, max: 8 }, w: "v + z", A: "20 * m * w", h1: "v * t1", h2: "h1 + w * dt", t2: "t1 + dt", x: "20 * m * v", d1: "A * w / v", d2: "A * v", d3: "A - x", d4: "round(A * h1 / h2)" }, ["h2 <= 90", "A * w % v == 0", "h2 - h1 >= h2 / 6", "h1 >= h2 / 6"], "cm²",
        T("Dik prizma biçimindeki iki bölmesi üst üste olan boş bir kaba, dakikada sabit miktarda su akıtılıyor. Alttaki bölmenin taban alanı {A} cm²'dir ve suyun yüksekliğinin zamana göre değişimi grafikteki gibidir. Grafiğin ikinci parçası üstteki bölmenin dolmasını gösterdiğine göre üstteki bölmenin taban alanı kaç cm²'dir?",
          "Water flows at a constant rate into an empty container made of two right-prism compartments stacked on each other. The lower compartment has base area {A} cm² and the graph shows the water height over time; its second segment is the filling of the upper compartment. What is the base area of the upper compartment in cm²?",
          "In ein leeres Gefäß aus zwei übereinanderliegenden prismenförmigen Teilen fließt gleichmäßig Wasser. Der untere Teil hat die Grundfläche {A} cm²; der Graph zeigt die Wasserhöhe über der Zeit, die zweite Strecke gehört zum oberen Teil. Wie groß ist dessen Grundfläche in cm²?"),
        T(["Altta yükseklik dakikada {h1} : {t1} = {v} cm artar; akan su dakikada {A} · {v} = {=A*v} cm³'tür.", "Üstte yükseklik dakikada ({h2} − {h1}) : ({t2} − {t1}) = {w} cm artar.", "Üst taban alanı {=A*v} : {w} = {x} cm²."],
          ["Below, the height rises {h1} : {t1} = {v} cm per minute, so {A} · {v} = {=A*v} cm³ flow in per minute.", "Above, it rises ({h2} − {h1}) : ({t2} − {t1}) = {w} cm per minute.", "Upper base area {=A*v} : {w} = {x} cm²."],
          ["Unten steigt die Höhe um {h1} : {t1} = {v} cm pro Minute, also fließen {A} · {v} = {=A*v} cm³ pro Minute.", "Oben steigt sie um ({h2} − {h1}) : ({t2} − {t1}) = {w} cm pro Minute.", "Obere Grundfläche {=A*v} : {w} = {x} cm²."])),
      // k5: f(x + a) ötelemesi
      K({ p: { min: 3, max: 8 }, n: { min: 4, max: 8 }, a: { min: 1, max: 6 }, q: "p + n", x: "(p + q - 2 * a) * (n - 1) / 2", d1: "(p + q + 2 * a) * (n - 1) / 2", d2: "(p + q) * (n - 1) / 2", d3: "(p + q - 2 * a) * (n + 1) / 2", d4: "n - 1" }, ["a < p"], "",
        T("Grafiği şekilde verilen f fonksiyonu x eksenini yalnız {p} ve {q} noktalarında kesmektedir. g(x) = f(x + {a}) olduğuna göre g(x) &gt; 0 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?",
          "The function f shown in the graph meets the x-axis only at {p} and {q}. With g(x) = f(x + {a}), what is the sum of the integers satisfying g(x) &gt; 0?",
          "Die abgebildete Funktion f schneidet die x-Achse nur bei {p} und {q}. Es sei g(x) = f(x + {a}). Wie groß ist die Summe der ganzen Zahlen mit g(x) &gt; 0?"),
        T(["Grafikten f(x) &gt; 0 için {p} &lt; x &lt; {q}.", "g(x) &gt; 0 için {p} &lt; x + {a} &lt; {q}, yani {=p-a} &lt; x &lt; {=q-a}.", "{=p-a+1} ile {=q-a-1} arasındaki tam sayıların toplamı {x}."],
          ["From the graph f(x) &gt; 0 for {p} &lt; x &lt; {q}.", "g(x) &gt; 0 means {p} &lt; x + {a} &lt; {q}, i.e. {=p-a} &lt; x &lt; {=q-a}.", "The integers from {=p-a+1} to {=q-a-1} add up to {x}."],
          ["Laut Graph ist f(x) &gt; 0 für {p} &lt; x &lt; {q}.", "g(x) &gt; 0 heißt {p} &lt; x + {a} &lt; {q}, also {=p-a} &lt; x &lt; {=q-a}.", "Die ganzen Zahlen von {=p-a+1} bis {=q-a-1} ergeben {x}."])),
    ],
  }, [
    (v, f) => { const o = { x: 52, y: 26, w: 216, h: 130, xmax: 2 * v.k, ymax: (v.a + v.b) * v.k, xticks: [v.k, 2 * v.k], yticks: [v.a * v.k, (v.a + v.b) * v.k], xLabel: "m³", yLabel: "TL", pts: [[0, 0], [v.k, v.a * v.k], [2 * v.k, (v.a + v.b) * v.k]] };
      const s = f.svg(320, 180); s.add(f.graph(o)); return s; },
    (v, f) => { const o = { x: 48, y: 28, w: 222, h: 140, xmax: v.tt, ymax: Math.max(v.HB, v.KS), xticks: [v.tt], yticks: [v.h0, v.HB, v.KS, v.LS].filter((t) => t > 0), xLabel: L(f, "dk", "min", "min"), yLabel: "m", pts: [[0, v.h0], [v.tt, v.KS]] };
      const s = f.svg(320, 192), E = eksen(o); s.add(f.cokluGrafik({ ...o, seriler: [{ pts: [[0, v.HB], [v.tt, v.LS]] }] }));
      s.add(yaz(f, E.X(v.tt) + 10, E.Y(v.KS), "K", { cls: "b" }), yaz(f, E.X(v.tt) + 10, E.Y(v.LS), "L", { cls: "b" })); return s; },
    (v, f) => { const o = { x: 34, y: 28, w: 240, h: 150, xmax: v.n, ymax: Math.max(v.H, v.E) * 1.12, pts: [[0, 0], [v.a, v.H], [v.b, v.h], [v.n, v.E]] };
      const s = f.svg(320, 214), E = eksen(o), P = (x, y) => "(" + x + ", " + y + ")"; s.add(f.graph(o), f.line(E.X(0), E.Y(v.c), E.X(v.n), E.Y(v.c), "dash"));
      s.add(yaz(f, E.X(v.n) + 8, E.Y(v.c), "y = " + v.c, { a: "start", size: 11 }));
      s.add(f.circle(E.X(v.a), E.Y(v.H), 3, "dot"), yaz(f, E.X(v.a), E.Y(v.H) - 11, P(v.a, v.H)), f.circle(E.X(v.b), E.Y(v.h), 3, "dot"), yaz(f, E.X(v.b), E.Y(v.h) + (v.h * 150 / o.ymax < 22 ? 24 : 14), P(v.b, v.h)), f.circle(E.X(v.n), E.Y(v.E), 3, "dot"), yaz(f, E.X(v.n) + 4, E.Y(v.E) - 12, P(v.n, v.E))); return s; },
    (v, f) => { const o = { x: 44, y: 28, w: 222, h: 136, xmax: v.t2, ymax: v.h2, xticks: [v.t1, v.t2], yticks: [v.h1, v.h2], xLabel: L(f, "dk", "min", "min"), yLabel: "cm", pts: [[0, 0], [v.t1, v.h1], [v.t2, v.h2]] };
      const s = f.svg(320, 188); s.add(f.graph(o)); return s; },
    (v, f) => { const o = { x: 34, y: 28, w: 248, h: 136, xmax: v.q + 2, ymin: -3, ymax: 3, xticks: [], yticks: [2], pts: [[v.p - 2, -2], [v.p + 2, 2], [v.q - 2, 2], [v.q + 2, -2]] };
      const s = f.svg(320, 188), E = eksen(o); s.add(f.graph(o));
      s.add(f.line(E.X(0), E.Y(-2), E.X(v.q + 2), E.Y(-2), "dash"), yaz(f, E.X(0) - 6, E.Y(-2), "−2", { a: "end", size: 11 }));
      [v.p, v.q].forEach((t) => s.add(f.circle(E.X(t), E.Y(0), 3, "dot"), yaz(f, E.X(t) + (t === v.p ? -8 : 8), E.Y(0) - 11, String(t))));
      s.add(yaz(f, E.X((v.p + v.q) / 2), E.Y(2) - 11, "y = f(x)", { cls: "b" })); return s; },
  ]);

  // ---------- 2) Zor: mutlak değer ----------
  add({
    id: "mat-9-mutlak-zor-uc", topic: "mat-mutlak", level: 3,
    // k1: eşit uzaklık noktası, sonra eşitsizlik
    ...K({ a: { min: 1, max: 9 }, g: { min: 1, max: 6 }, c: { min: 2, max: 9 }, b: "a + 2 * g", m: "a + g", n: "floor((m + c) / 2) - ceil((m - c) / 2) + 1", x: "m * n / 2", d1: "m * (2 * c + 1)", d2: "n", d3: "m * n", d4: "m * c" }, ["(m * n) % 2 == 0"], "",
      T("|x − {a}| = |x − {b}| eşitliğini sağlayan sayı m olsun. |2x − m| ≤ {c} eşitsizliğini sağlayan x tam sayılarının toplamı kaçtır?",
        "Let m be the number satisfying |x − {a}| = |x − {b}|. What is the sum of the integers x with |2x − m| ≤ {c}?",
        "Sei m die Zahl mit |x − {a}| = |x − {b}|. Wie groß ist die Summe der ganzen Zahlen x mit |2x − m| ≤ {c}?"),
      T(["m, {a} ile {b} sayılarına eşit uzaklıktadır: m = {m}.", "|2x − {m}| ≤ {c} ise {=m-c} ≤ 2x ≤ {=m+c}.", "x tam sayıları {=ceil((m-c)/2)} ile {=floor((m+c)/2)} arasındadır; toplamları {x}."],
        ["m is equidistant from {a} and {b}: m = {m}.", "|2x − {m}| ≤ {c} gives {=m-c} ≤ 2x ≤ {=m+c}.", "The integers run from {=ceil((m-c)/2)} to {=floor((m+c)/2)}; their sum is {x}."],
        ["m ist von {a} und {b} gleich weit entfernt: m = {m}.", "|2x − {m}| ≤ {c} ergibt {=m-c} ≤ 2x ≤ {=m+c}.", "Die ganzen Zahlen reichen von {=ceil((m-c)/2)} bis {=floor((m+c)/2)}; Summe {x}."])),
    scenarios: [
      {},
      // k2: daha yakın olma ve mutlak değer sınırı
      K({ a: { min: 1, max: 6 }, g: { values: [2, 4, 6, 8] }, n: { min: 6, max: 12 }, b: "a + g", m: "(a + b) / 2", x: "m + n", d1: "m + n + 1", d2: "n - m + 1", d3: "m", d4: "2 * n + 1" }, ["b <= n"], "",
        T("|x| ≤ {n} eşitsizliğini sağlayan x tam sayılarından kaç tanesi {a} sayısına {b} sayısından daha yakındır?",
          "How many of the integers x with |x| ≤ {n} are closer to {a} than to {b}?",
          "Wie viele der ganzen Zahlen x mit |x| ≤ {n} liegen näher an {a} als an {b}?"),
        T(["Daha yakın olma koşulu |x − {a}| &lt; |x − {b}|, yani x &lt; {m} demektir.", "|x| ≤ {n} ise −{n} ≤ x ≤ {n}.", "x değerleri −{n} ile {=m-1} arasıdır: {=m-1} + {n} + 1 = {x} tane."],
          ["Being closer means |x − {a}| &lt; |x − {b}|, i.e. x &lt; {m}.", "|x| ≤ {n} means −{n} ≤ x ≤ {n}.", "x runs from −{n} to {=m-1}: {=m-1} + {n} + 1 = {x} values."],
          ["Näher heißt |x − {a}| &lt; |x − {b}|, also x &lt; {m}.", "|x| ≤ {n} heißt −{n} ≤ x ≤ {n}.", "x läuft von −{n} bis {=m-1}: {=m-1} + {n} + 1 = {x} Werte."])),
      // k3: ızgarada |x| + |y|
      K({ n: { min: 3, max: 10 }, m: { min: 2, max: 8 }, x: "2 * n * n + 2 * n - 2 * (m - 1) * (m - 1) - 2 * (m - 1)", d1: "2 * n * n + 2 * n + 1", d2: "2 * n * n + 2 * n - 2 * m * m - 2 * m", d3: "4 * n + 4 * m", d4: "4 * m * (n - m + 1)" }, ["m < n"], "",
        T("Izgara biçimli bir depoda şarj istasyonu (0, 0) noktasındadır. Bir robotun (x, y) kavşağına en kısa gidiş yolu |x| + |y| birimdir (x ve y tam sayı). İstasyona en kısa yolu en az {m}, en çok {n} birim olan kaç kavşak vardır?",
          "In a grid-shaped warehouse the charging station is at (0, 0). A robot's shortest route to the crossing (x, y) has length |x| + |y| (x, y integers). How many crossings have a shortest route of at least {m} and at most {n} units?",
          "In einem rasterförmigen Lager steht die Ladestation in (0, 0). Der kürzeste Weg eines Roboters zur Kreuzung (x, y) ist |x| + |y| Einheiten lang (x, y ganzzahlig). Wie viele Kreuzungen haben einen kürzesten Weg von mindestens {m} und höchstens {n} Einheiten?"),
        T(["|x| + |y| = k koşulunu k ≥ 1 için 4k kavşak sağlar.", "Toplam: 4 · ({m} + … + {n}).", "Bu toplam {x} kavşaktır."],
          ["For k ≥ 1 exactly 4k crossings satisfy |x| + |y| = k.", "Total: 4 · ({m} + … + {n}).", "That gives {x} crossings."],
          ["Für k ≥ 1 erfüllen genau 4k Kreuzungen |x| + |y| = k.", "Summe: 4 · ({m} + … + {n}).", "Das sind {x} Kreuzungen."])),
      // k4: uzaklık farkı koşulu
      K({ N: { min: 20, max: 36 }, a: { min: 2, max: 9 }, g: { min: 5, max: 14 }, k: { min: 1, max: 9 }, b: "a + g", c: "ceil((a + b + k) / 2)", x: "N - c + 1", d1: "N - b + 1", d2: "N - ceil((a + b) / 2) + 1", d3: "N - (a + k) + 1", d4: "c" }, ["b < N - 3", "k < g - 1"], "",
        T("{N} km uzunluğundaki düz bir yolun {a}. kilometresinde A, {b}. kilometresinde B istasyonu vardır. 0 ile {N} (ikisi dahil) arasındaki tam kilometre noktalarından kaç tanesinin A'ya uzaklığı, B'ye uzaklığından en az {k} km fazladır?",
          "On a straight {N} km road, station A is at km {a} and station B at km {b}. At how many whole-kilometre points from 0 to {N} inclusive is the distance to A at least {k} km more than the distance to B?",
          "An einer {N} km langen geraden Straße liegt Station A bei km {a} und Station B bei km {b}. Bei wie vielen ganzen Kilometern von 0 bis {N} (einschließlich) ist die Entfernung zu A um mindestens {k} km größer als die zu B?"),
        T(["Koşul |x − {a}| − |x − {b}| ≥ {k}.", "A ile B arasında fark 2x − {=a+b}, B'den sonra {g} km olur ({g} ≥ {k}).", "2x − {=a+b} ≥ {k} ise x ≥ {c}; {c} ile {N} arasında {x} nokta vardır."],
          ["Condition |x − {a}| − |x − {b}| ≥ {k}.", "Between A and B the difference is 2x − {=a+b}; beyond B it is {g} km ({g} ≥ {k}).", "2x − {=a+b} ≥ {k} gives x ≥ {c}; from {c} to {N} there are {x} points."],
          ["Bedingung |x − {a}| − |x − {b}| ≥ {k}.", "Zwischen A und B ist die Differenz 2x − {=a+b}, hinter B {g} km ({g} ≥ {k}).", "2x − {=a+b} ≥ {k} ergibt x ≥ {c}; von {c} bis {N} sind es {x} Punkte."])),
      // k5: üç uzaklığın toplamı
      K({ a: { min: 3, max: 9 }, g: { min: 1, max: 4 }, j: { min: 1, max: 3 }, z: { min: 0, max: 5 }, b: "a + g", h: "g + 3 * j + z", c: "b + h", S: "2 * g + h + 3 * j", x: "2 * g + 4 * j + 1", d1: "2 * g + 6 * j + 1", d2: "2 * g + 3 * j + 1", d3: "2 * g + 4 * j - 1", d4: "c - a + 1" }, [], "",
        T("Bir sahil yolunda üç arkadaşın evleri {a}., {b}. ve {c}. kilometrededir. Yolun x. kilometresinde buluşacaklar (x tam sayı) ve üçünün evden buluşma yerine gittiği yolların toplamı en çok {S} km olacaktır. x kaç farklı değer alabilir?",
          "Three friends live at km {a}, {b} and {c} of a coast road. They will meet at km x (x an integer), and the three distances from home to the meeting point may add up to at most {S} km. How many values can x take?",
          "Drei Freunde wohnen an einer Küstenstraße bei km {a}, {b} und {c}. Sie treffen sich bei km x (x ganzzahlig), und die drei Wege zum Treffpunkt dürfen zusammen höchstens {S} km lang sein. Wie viele Werte kann x annehmen?"),
        T(["Toplam |x − {a}| + |x − {b}| + |x − {c}|; en küçüğü x = {b} için {=c-a} km'dir.", "Sol uçta toplam {S} değerine x = {=a-j} noktasında, sağda x = {=b+g+3*j} noktasında ulaşır.", "{=a-j} ile {=b+g+3*j} arasında {x} tam sayı vardır."],
          ["Sum |x − {a}| + |x − {b}| + |x − {c}|; its minimum is {=c-a} km at x = {b}.", "It reaches {S} at x = {=a-j} on the left and at x = {=b+g+3*j} on the right.", "From {=a-j} to {=b+g+3*j} there are {x} integers."],
          ["Summe |x − {a}| + |x − {b}| + |x − {c}|; Minimum {=c-a} km bei x = {b}.", "Den Wert {S} erreicht sie links bei x = {=a-j}, rechts bei x = {=b+g+3*j}.", "Von {=a-j} bis {=b+g+3*j} liegen {x} ganze Zahlen."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 80); dogru(f, s, 44, v.a - 3, v.b + 3, [[v.a, String(v.a)], [v.b, String(v.b)]]); return s; },
    (v, f) => { const s = f.svg(320, 90), X = dogru(f, s, 48, -v.n - 1, v.n + 1, [[v.a, String(v.a)], [v.b, String(v.b)]]);
      [-v.n, 0, v.n].forEach((t) => s.add(f.line(X(t), 42, X(t), 54, "ln"), yaz(f, X(t), 68, t < 0 ? "−" + (-t) : String(t)))); return s; },
    (v, f) => { const s = f.svg(320, 242), c = 100 / v.n, x0 = 60, y0 = 20; for (let i = 0; i <= 2 * v.n; i++) s.add(f.line(x0 + i * c, y0, x0 + i * c, y0 + 200, "thin"), f.line(x0, y0 + i * c, x0 + 200, y0 + i * c, "thin"));
      s.add(f.arrow(x0, y0 + 100, x0 + 222, y0 + 100, "ln", 7), yaz(f, x0 + 232, y0 + 100, "x"), f.arrow(x0 + 100, y0 + 200, x0 + 100, 4, "ln", 7), yaz(f, x0 + 114, 9, "y"), f.circle(x0 + 100, y0 + 100, 5, "dot"), yaz(f, x0 + 124, y0 + 111, "(0, 0)", { size: 11 }), yaz(f, x0 + 200, y0 + 211, String(v.n), { size: 11 }), yaz(f, x0, y0 + 211, "−" + v.n, { size: 11 })); return s; },
    (v, f) => { const s = f.svg(320, 100), X = (t) => 26 + (t / v.N) * 268; s.add(f.line(X(0), 56, X(v.N), 56, "ln thick"));
      [[0, "0"], [v.N, v.N + " km"]].forEach(([t, e]) => s.add(f.line(X(t), 50, X(t), 62, "ln"), yaz(f, X(t), 76, e)));
      [[v.a, "A"], [v.b, "B"]].forEach(([t, e]) => s.add(f.circle(X(t), 56, 5, "dot"), yaz(f, X(t), 38, e, { cls: "b", size: 14 }), yaz(f, X(t), 76, String(t)))); return s; },
    (v, f) => { const s = f.svg(320, 100), lo = v.a - 2, X = (t) => 30 + ((t - lo) / (v.c + 2 - lo)) * 260; s.add(f.line(14, 62, 308, 62, "ln thick"));
      [v.a, v.b, v.c].forEach((t, i) => { const x = X(t), y = i === 1 ? 62 : 62; s.add(f.rect(x - 7, y - 18, 14, 14, "obj"), f.poly([[x - 9, y - 18], [x, y - 28], [x + 9, y - 18]], "obj"), yaz(f, x, i === 1 ? 90 : 78, t + ". km")); }); return s; },
  ]);

  // ---------- 3) Kolay: mutlak değer, uzaklık ----------
  add({
    id: "mat-9-mutlak-kolay-iki", topic: "mat-mutlak", level: 1,
    // k1: kuş ve balık
    ...K({ p: { min: 4, max: 30 }, q: { min: 3, max: 24 }, x: "p + q", d1: "abs(p - q)", d2: "p", d3: "q", d4: "(p + q) / 2" }, ["(p + q) % 2 == 0"], "m",
      T("Deniz yüzeyinin {p} m yukarısında uçan bir martının tam altında, yüzeyin {q} m derinliğinde bir balık yüzmektedir (şekil). Martı ile balık arasındaki uzaklık kaç metredir?",
        "A gull flies {p} m above the sea and a fish swims directly below it at a depth of {q} m (figure). How many metres apart are they?",
        "Eine Möwe fliegt {p} m über dem Meer, genau darunter schwimmt ein Fisch in {q} m Tiefe (Abbildung). Wie viele Meter sind sie voneinander entfernt?"),
      T(["Yüzey 0 alınırsa martı +{p}, balık −{q} konumundadır.", "Uzaklık |{p} − (−{q})| = {x} m."],
        ["With the surface as 0, the gull is at +{p} and the fish at −{q}.", "Distance |{p} − (−{q})| = {x} m."],
        ["Oberfläche = 0: Möwe bei +{p}, Fisch bei −{q}.", "Abstand |{p} − (−{q})| = {x} m."])),
    scenarios: [
      {},
      // k2: parça boyu toleransı
      K({ a: { min: 40, max: 90 }, e: { min: 2, max: 9 }, x: "a - e", d1: "a + e", d2: "a", d3: "e", d4: "2 * e" }, [], "mm",
        T("Bir atölyede kesilen çubuğun boyu x mm olmak üzere |x − {a}| ≤ {e} ise çubuk sağlam sayılıyor (şekil). Sağlam sayılan en kısa çubuk kaç mm'dir?",
          "A rod of length x mm cut in a workshop passes if |x − {a}| ≤ {e} (figure). What is the length of the shortest rod that passes, in mm?",
          "Ein in einer Werkstatt geschnittener Stab der Länge x mm ist in Ordnung, wenn |x − {a}| ≤ {e} gilt (Abbildung). Wie lang ist der kürzeste einwandfreie Stab in mm?"),
        T(["|x − {a}| ≤ {e} ise {=a-e} ≤ x ≤ {=a+e}.", "En kısa boy {x} mm'dir."], ["|x − {a}| ≤ {e} means {=a-e} ≤ x ≤ {=a+e}.", "The shortest length is {x} mm."], ["|x − {a}| ≤ {e} heißt {=a-e} ≤ x ≤ {=a+e}.", "Die kürzeste Länge ist {x} mm."])),
      // k3: taksinin aldığı yol
      K({ b: { min: 2, max: 10 }, g: { min: 2, max: 9 }, h: { min: 2, max: 12 }, a: "b + g", c: "a + h", x: "(a - b) + (c - b)", d1: "c - a", d2: "a - b", d3: "c - b", d4: "a - b + c" }, ["g != h"], "km",
        T("Düz bir yolun {a}. kilometresinde bekleyen bir taksi, {b}. kilometredeki yolcuyu alıp onu {c}. kilometreye götürüyor (şekil). Taksi toplam kaç kilometre yol gider?",
          "A taxi waiting at km {a} of a straight road picks up a passenger at km {b} and takes the passenger to km {c} (figure). How many kilometres does the taxi drive in total?",
          "Ein Taxi wartet bei km {a} einer geraden Straße, holt einen Fahrgast bei km {b} ab und bringt ihn zu km {c} (Abbildung). Wie viele Kilometer fährt es insgesamt?"),
        T(["Toplam yol |{a} − {b}| + |{b} − {c}|.", "{g} + {=c-b} = {x} km."], ["Total distance |{a} − {b}| + |{b} − {c}|.", "{g} + {=c-b} = {x} km."], ["Gesamtweg |{a} − {b}| + |{b} − {c}|.", "{g} + {=c-b} = {x} km."])),
      // k4: tahmin hatası tablosu
      K({ t: { min: 14, max: 24 }, M: { min: 4, max: 9 }, u: { min: 2, max: 8 }, v: { min: 1, max: 6 }, w: { min: 1, max: 8 }, x: "M", d1: "u", d2: "u + M", d3: "u + M + v + w", d4: "w" }, ["u < M", "w < M", "v < u", "w != u"], "°C",
        T("Tabloda dört gün için tahmin edilen ve ölçülen en yüksek sıcaklıklar (°C) verilmiştir. |tahmin − ölçüm| değeri en büyük olan günde bu değer kaçtır?",
          "The table gives the forecast and measured maximum temperatures (°C) for four days. What is the largest value of |forecast − measured|?",
          "Die Tabelle zeigt vorhergesagte und gemessene Höchsttemperaturen (°C) für vier Tage. Wie groß ist der größte Wert von |Vorhersage − Messung|?"),
        T(["Mutlak farklar sırasıyla {u}, {M}, {v}, {w}.", "En büyüğü {x} °C'dir."], ["The absolute differences are {u}, {M}, {v}, {w}.", "The largest is {x} °C."], ["Die Beträge der Differenzen sind {u}, {M}, {v}, {w}.", "Der größte ist {x} °C."])),
      // k5: V grafiği ile denklem
      K({ h: { min: 3, max: 12 }, k: { min: 1, max: 10 }, x: "h + k", d1: "h - k", d2: "k", d3: "h", d4: "2 * h" }, ["k < h", "h != 2 * k"], "",
        T("Şekilde f(x) = |x − {h}| fonksiyonunun grafiği ile y = {k} doğrusu verilmiştir. |x − {h}| = {k} denkleminin büyük kökü kaçtır?",
          "The figure shows the graph of f(x) = |x − {h}| and the line y = {k}. What is the larger root of |x − {h}| = {k}?",
          "Die Abbildung zeigt den Graphen von f(x) = |x − {h}| und die Gerade y = {k}. Wie groß ist die größere Lösung von |x − {h}| = {k}?"),
        T(["x − {h} = {k} ya da x − {h} = −{k}.", "Kökler {=h-k} ve {=h+k}; büyüğü {x}."], ["x − {h} = {k} or x − {h} = −{k}.", "The roots are {=h-k} and {=h+k}; the larger is {x}."], ["x − {h} = {k} oder x − {h} = −{k}.", "Lösungen {=h-k} und {=h+k}; die größere ist {x}."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 190), m = Math.max(v.p, v.q), k = 68 / m, y0 = 94; s.add(f.rect(20, y0, 280, 90, "liq"), f.line(20, y0, 300, y0, "ln thick"), yaz(f, 60, y0 - 12, L(f, "deniz yüzeyi", "sea level", "Meeresspiegel")));
      const yk = y0 - v.p * k, yb = y0 + v.q * k; s.add(f.line(152, yk, 160, yk + 6, "ln thick"), f.line(168, yk, 160, yk + 6, "ln thick"), f.circle(160, yb, 7, "obj"), f.poly([[167, yb], [176, yb - 6], [176, yb + 6]], "obj"));
      s.add(f.dimV(206, yk, y0, "", false), yaz(f, 216, (yk + y0) / 2, br(f, v.p, "m"), { a: "start" }), f.dimV(206, y0, yb, "", false), yaz(f, 216, (y0 + yb) / 2, br(f, v.q, "m"), { a: "start" })); return s; },
    (v, f) => { const s = f.svg(320, 80), W = 2.6 * v.a; s.add(f.rect(40, 22, W, 14, "obj"), f.dimH(40, 40 + W, 58, "x mm", true)); return s; },
    (v, f) => { const s = f.svg(320, 90), lo = v.b - 2, X = (t) => 30 + ((t - lo) / (v.c + 2 - lo)) * 260; s.add(f.line(14, 48, 308, 48, "ln thick"));
      [[v.b, 68, 28, L(f, "yolcu", "rider", "Gast")], [v.a, 68, 28, L(f, "taksi", "taxi", "Taxi")], [v.c, 84, 12, L(f, "varış", "goal", "Ziel")]].forEach(([t, y, yn, ad]) => s.add(f.circle(X(t), 48, 5, "dot"), yaz(f, X(t), y, t + ". km"), yaz(f, X(t), yn, ad))); return s; },
    (v, f) => { const t = [v.t, v.t + 3, v.t - 2, v.t + 1], o = [v.t + v.u, v.t + 3 - v.M, v.t - 2 + v.v, v.t + 1 - v.w]; const s = f.svg(320, 112);
      s.add(f.table(10, 10, [92, 52, 52, 52, 52], 28, [[L(f, "gün", "day", "Tag"), 1, 2, 3, 4], [L(f, "tahmin", "forecast", "Vorhers."), ...t], [L(f, "ölçüm", "measured", "Messung"), ...o]])); return s; },
    (v, f) => { const o = { x: 40, y: 28, w: 232, h: 130, xmax: 2 * v.h, ymax: v.h, xticks: [v.h], yticks: [v.k], pts: [[0, v.h], [v.h, 0], [2 * v.h, v.h]] };
      const s = f.svg(320, 180), E = eksen(o); s.add(f.cokluGrafik({ ...o, seriler: [{ pts: [[0, v.k], [2 * v.h, v.k]] }] }));
      s.add(yaz(f, E.X(2 * v.h) + 6, E.Y(v.k), "y = " + v.k, { a: "start" }), yaz(f, E.X(2 * v.h) - 4, E.Y(v.h) - 12, "y = f(x)", { cls: "b", a: "end" })); return s; },
  ]);
})();
