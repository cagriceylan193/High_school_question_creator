// MATEMATİK · TYT — grafik problemleri (şekilli) ve birinci dereceden eşitsizlikler (#241).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Grafikler ölçeklidir; okunacak değerler eksenlerde yazılıdır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-problemler5.js bağımsız olarak (doğruları zaman zaman ilerletip
// kesişimi tarayarak, eşitsizlikleri tam sayıları tek tek deneyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const { FC } = QB.ORTAK;
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- grafik yardımcısı ----------
  // o: { xmax, ymax, xticks, yticks, xLabel, yLabel, seriler: [[ [t, v], … ], …], etler: [{ x, y, et }] }
  const grafik = (f, o) => {
    const s = f.svg(330, 220);
    s.add(f.cokluGrafik({ x: 58, y: 30, w: 200, h: 140, fx: f.n, fy: f.n, xmax: o.xmax, ymax: o.ymax, xticks: o.xticks, yticks: o.yticks, xLabel: o.xLabel, yLabel: o.yLabel, pts: o.seriler[0], seriler: o.seriler.slice(1).map((p) => ({ pts: p })), etler: o.etler || [] }));
    return s;
  };
  const SEKIL = {
    "mat-tyt-grafik-problem": [
      (v, f) => grafik(f, { xmax: v.TA * 1.15, ymax: v.V0 * 1.15, xticks: [v.TB, v.TA], yticks: [v.VB, v.V0], xLabel: FC(f, "dk", "min", "min"), yLabel: "L", seriler: [[[0, v.V0], [v.TA, 0]], [[0, 0], [v.TB, v.VB]]], etler: [{ x: v.TA * 0.12, y: v.V0 * 0.95, et: "A" }, { x: v.TB * 0.5, y: v.VB * 0.4, et: "B" }] }),
      (v, f) => grafik(f, { xmax: v.tm * 1.2, ymax: v.vA * v.tm * 1.15, xticks: [v.t0], yticks: [v.yA], xLabel: FC(f, "sa", "h", "h"), yLabel: "km", seriler: [[[0, 0], [v.tm, v.vA * v.tm]], [[v.t0, 0], [v.tm, v.vB * (v.tm - v.t0)]]], etler: [{ x: v.tm * 0.4, y: v.vA * v.tm * 0.4, et: "Ali", a: "end", dx: -6, dy: -10 }, { x: v.t0 + (v.tm - v.t0) * 0.45, y: v.vB * (v.tm - v.t0) * 0.45, et: "Can", dx: 8, dy: 6 }] }),
      (v, f) => grafik(f, { xmax: 2 * v.n0 * 1.1, ymax: Math.max(v.s1 + v.b1 * 2 * v.n0, v.s2 + v.b2 * 2 * v.n0) * 1.15, xticks: [2 * v.n0], yticks: [v.s1, v.s2, v.s1 + v.b1 * 2 * v.n0, v.s2 + v.b2 * 2 * v.n0], xLabel: FC(f, "adet", "pcs", "Stk."), yLabel: "TL", seriler: [[[0, v.s1], [2 * v.n0, v.s1 + v.b1 * 2 * v.n0]], [[0, v.s2], [2 * v.n0, v.s2 + v.b2 * 2 * v.n0]]], etler: [{ x: 2 * v.n0, y: v.s1 + v.b1 * 2 * v.n0, et: "K" }, { x: 2 * v.n0, y: v.s2 + v.b2 * 2 * v.n0, et: "M" }] }),
      (v, f) => grafik(f, { xmax: v.D * 1.15, ymax: v.V0 * 1.15, xticks: [v.d1v], yticks: [v.V1, v.V0], xLabel: "km", yLabel: "L", seriler: [[[0, v.V0], [v.d1v, v.V1]]], etler: [] }),
      (v, f) => grafik(f, { xmax: v.t2 * 1.2, ymax: v.T2 * 1.15, xticks: [v.t1], yticks: [v.T0, v.T1], xLabel: FC(f, "dk", "min", "min"), yLabel: "°C", seriler: [[[0, v.T0], [v.t1, v.T1]]], etler: [] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-problemler", grade: 9, celdiriciIsaret: true, ...t }));

  // ---------- 1) Orta: grafik problemleri ----------
  add({
    id: "mat-tyt-grafik-problem", level: 2,
    ...K({ r1: { min: 2, max: 6 }, r2: { min: 2, max: 6 }, t: { min: 2, max: 8 }, V0: "(r1 + r2) * t * 2", TA: "V0 / r1", TB: "t * 2", VB: "r2 * TB", x: "V0 / (r1 + r2)", d1: "V0 / r1", d2: "V0 / r2", d3: "V0 / (2 * r1)", d4: "x + 2" },
      [...POS, "r1 != r2", "d3 != x"],
      T("Grafikte A deposundaki suyun boşalması ve B deposunun dolması zamana göre gösterilmiştir. Musluklar aynı anda açılıyor ve sabit hızla akıyor. Kaçıncı dakikada iki depodaki su miktarı eşit olur?",
        "The graph shows tank A emptying and tank B filling over time. Both taps open at the same moment and flow at a steady rate. After how many minutes do the two tanks hold the same amount of water?",
        "Der Graph zeigt, wie Tank A leerläuft und Tank B vollläuft. Beide Hähne öffnen gleichzeitig und fließen gleichmäßig. Nach wie vielen Minuten enthalten beide Tanks gleich viel Wasser?"),
      S(["A: {V0} L, {TA} dakikada boşalıyor; dakikada {r1} L azalır: A(t) = {V0} − {r1}t.", "B: {TB} dakikada {VB} L; dakikada {r2} L artar: B(t) = {r2}t.", "{V0} − {r1}t = {r2}t ⇒ t = {V0} / {=r1+r2} = {x}. dakika."],
        ["A: {V0} L, empty after {TA} minutes, so it loses {r1} L per minute: A(t) = {V0} − {r1}t.", "B: {VB} L after {TB} minutes, so it gains {r2} L per minute: B(t) = {r2}t.", "{V0} − {r1}t = {r2}t ⇒ t = {V0} / {=r1+r2} = {x} minutes."],
        ["A: {V0} L, nach {TA} Minuten leer, also {r1} L pro Minute weniger: A(t) = {V0} − {r1}t.", "B: {VB} L nach {TB} Minuten, also {r2} L pro Minute mehr: B(t) = {r2}t.", "{V0} − {r1}t = {r2}t ⇒ t = {V0} / {=r1+r2} = {x} Minuten."]),
      { unit: "dk" }),
    // Kurgular: dolan ve boşalan depo, sonradan yola çıkan bisikletli, iki firmanın ücreti, yakıt tüketimi, ısınan su
    scenarios: [
      {},
      K({ vA: { min: 10, max: 20 }, k: { min: 1, max: 3 }, t0: { min: 1, max: 3 }, vB: "vA * (k + 1) / k", tB: "t0 * (k + 1)", yA: "vA * t0", yB: "vA * tB", tm: "tB + 1", x: "tB", d1: "t0", d2: "tB - t0", d3: "tB + t0", d4: "2 * tB" },
        [...POS, "vB == round(vB)", "d2 != d1"],
        T("Grafikte aynı noktadan aynı yöne giden Ali ve Can'ın aldıkları yol zamana göre gösterilmiştir. Can, Ali'den {t0} saat sonra yola çıkıyor ve sabit {vB} km/sa hızla gidiyor. Ali'nin yola çıkışından kaç saat sonra Can Ali'ye yetişir?",
          "The graph shows the distance travelled by Ali and Can, who leave the same point in the same direction. Can sets off {t0} hours after Ali and rides at a steady {vB} km/h. How many hours after Ali's start does Can catch up with him?",
          "Der Graph zeigt den Weg von Ali und Can, die vom selben Punkt in dieselbe Richtung starten. Can fährt {t0} Stunden nach Ali los, gleichmäßig mit {vB} km/h. Wie viele Stunden nach Alis Start holt Can ihn ein?"),
        S(["Ali'nin hızı grafikten: {t0} saatte {yA} km ⇒ {vA} km/sa.", "Yetişme anı t: {vA}t = {vB}(t − {t0}).", "t = {x}. saat."],
          ["Ali's speed from the graph: {yA} km in {t0} hours ⇒ {vA} km/h.", "Catch-up time t: {vA}t = {vB}(t − {t0}).", "t = {x} hours."],
          ["Alis Geschwindigkeit aus dem Graphen: {yA} km in {t0} Stunden ⇒ {vA} km/h.", "Einholzeit t: {vA}t = {vB}(t − {t0}).", "t = {x} Stunden."]),
        { unit: "sa" }),
      K({ n0: { min: 5, max: 20 }, b1: { min: 4, max: 9 }, dd: { min: 1, max: 3 }, b2: "b1 - dd", s1: { min: 10, max: 60 }, s2: "s1 + dd * n0", n1: "n0", Y1: "s1 + b1 * n0", Y2: "Y1", x: "n0", d1: "s2 - s1", d2: "n0 + dd", d3: "2 * n0", d4: "Y1" },
        [...POS, "b2 > 0", "d1 != x", "d4 != x"],
        T("Grafikte K ve M firmalarının, basılan davetiye adedine göre aldıkları toplam ücret gösterilmiştir. Her iki firma da sabit bir ücret ve davetiye başına sabit bir fiyat alıyor. Kaç davetiyede iki firmanın ücreti eşit olur?",
          "The graph shows the total price charged by firms K and M against the number of invitations printed. Each firm charges a fixed fee plus a fixed price per invitation. For how many invitations do both firms charge the same?",
          "Der Graph zeigt den Gesamtpreis der Firmen K und M abhängig von der Zahl gedruckter Einladungen. Beide nehmen eine Grundgebühr plus einen festen Preis pro Einladung. Bei wie vielen Einladungen kosten beide gleich viel?"),
        S(["Grafikten: K {s1} TL'den başlıyor, {=2*n0} adette {=s1+b1*2*n0} TL; davetiye başına {b1} TL. M {s2} TL'den başlıyor, {=2*n0} adette {=s2+b2*2*n0} TL; davetiye başına {b2} TL.", "{s1} + {b1}n = {s2} + {b2}n ⇒ {=b1-b2}n = {=s2-s1}.", "n = {x} davetiye."],
          ["From the graph: K starts at {s1} TL and reaches {=s1+b1*2*n0} TL at {=2*n0} pieces, so {b1} TL each. M starts at {s2} TL and reaches {=s2+b2*2*n0} TL, so {b2} TL each.", "{s1} + {b1}n = {s2} + {b2}n ⇒ {=b1-b2}n = {=s2-s1}.", "n = {x} invitations."],
          ["Aus dem Graphen: K beginnt bei {s1} TL und erreicht bei {=2*n0} Stück {=s1+b1*2*n0} TL, also {b1} TL pro Stück. M beginnt bei {s2} TL und erreicht {=s2+b2*2*n0} TL, also {b2} TL pro Stück.", "{s1} + {b1}n = {s2} + {b2}n ⇒ {=b1-b2}n = {=s2-s1}.", "n = {x} Einladungen."]),
        { unit: "adet" }),
      K({ c: { min: 4, max: 10 }, k: { min: 2, max: 6 }, m: { min: 2, max: 5 }, V0: "c * k * m", d1v: "m * 100", V1: "V0 - c * m", D: "V0 / c * 100", x: "(V0 / c) * 100 - d1v", d1: "D", d2: "V1 / c", d3: "V1 * 100", d4: "x / 2" },
        [...POS, "V1 > 0", "d4 != d2"],
        T("Grafikte bir aracın deposundaki yakıtın, alınan yola göre değişimi gösterilmiştir. Araç aynı biçimde yakıt harcamaya devam ederse grafikteki noktadan sonra deposu boşalana kadar kaç km daha gidebilir?",
          "The graph shows how the fuel in a car's tank changes with the distance driven. If the car keeps using fuel at the same rate, how many more km can it go after the marked point before the tank is empty?",
          "Der Graph zeigt, wie sich der Kraftstoff im Tank eines Autos mit der gefahrenen Strecke ändert. Wie viele km kann es nach dem markierten Punkt noch fahren, bis der Tank leer ist, wenn es gleich viel verbraucht?"),
        S(["{d1v} km'de yakıt {V0} L'den {V1} L'ye iniyor: {=V0-V1} L harcanmış, 100 km'de {c} L.", "Kalan {V1} L ile 100 · {V1} / {c} km gidilir.", "{x} km."],
          ["Over {d1v} km the fuel drops from {V0} L to {V1} L: {=V0-V1} L used, {c} L per 100 km.", "The remaining {V1} L last 100 · {V1} / {c} km.", "{x} km."],
          ["Auf {d1v} km sinkt der Kraftstoff von {V0} L auf {V1} L: {=V0-V1} L verbraucht, {c} L pro 100 km.", "Die restlichen {V1} L reichen für 100 · {V1} / {c} km.", "{x} km."]),
        { unit: "km" }),
      K({ T0: { min: 10, max: 25 }, r: { min: 2, max: 6 }, t1: { min: 3, max: 8 }, T1: "T0 + r * t1", k: { min: 2, max: 6 }, t2: "t1 + k", T2: "T0 + r * t2", x: "t2", d1: "k", d2: "t2 + 1", d3: "T2 / r", d4: "t1 * 2" },
        [...POS, "T2 <= 100", "d3 != x", "d4 != x"],
        T("Grafikte ocaktaki bir tencerede bulunan suyun sıcaklığının zamana göre değişimi gösterilmiştir. Sıcaklık aynı hızla artmaya devam ederse su kaçıncı dakikada {T2} °C olur?",
          "The graph shows the temperature of water in a pot on the stove over time. If the temperature keeps rising at the same rate, after how many minutes is the water at {T2} °C?",
          "Der Graph zeigt die Temperatur des Wassers in einem Topf auf dem Herd. Steigt sie gleichmäßig weiter, nach wie vielen Minuten hat das Wasser {T2} °C?"),
        S(["Grafikten: {t1} dakikada {T0} °C'den {T1} °C'ye çıkıyor; dakikada {r} °C artış.", "{T2} °C için gereken artış {=T2-T0} °C: {=T2-T0} / {r} dakika.", "{x}. dakika."],
          ["From the graph: from {T0} °C to {T1} °C in {t1} minutes, a rise of {r} °C per minute.", "Reaching {T2} °C needs a rise of {=T2-T0} °C: {=T2-T0} / {r} minutes.", "After {x} minutes."],
          ["Aus dem Graphen: in {t1} Minuten von {T0} °C auf {T1} °C, also {r} °C pro Minute.", "Für {T2} °C braucht es {=T2-T0} °C mehr: {=T2-T0} / {r} Minuten.", "Nach {x} Minuten."]),
        { unit: "dk" }),
    ],
  });

  // ---------- 2) Orta: birinci dereceden eşitsizlikler ----------
  add({
    id: "mat-tyt-esitsizlik", level: 2,
    ...K({ a: { min: 2, max: 5 }, b: { min: -9, max: 9 }, L: { min: -15, max: 0 }, H: { min: 5, max: 25 }, x: "ceil((H - b) / a) - floor((L - b) / a) - 1", d1: "x + 1", d2: "x - 1", d3: "H - L - 1", d4: "x + 2" },
      ["b != 0", "x > 1", "d3 != x", "d3 != d1", "d3 != d4", "d3 > 0"],
      T("{L} &lt; {a}x " + "{if:b>=0|+ {b}|− {=0-b}}" + " &lt; {H} eşitsizliğini sağlayan kaç x tam sayısı vardır?",
        "How many integers x satisfy {L} &lt; {a}x " + "{if:b>=0|+ {b}|− {=0-b}}" + " &lt; {H}?",
        "Wie viele ganze Zahlen x erfüllen {L} &lt; {a}x " + "{if:b>=0|+ {b}|− {=0-b}}" + " &lt; {H}?"),
      S(["Her yandan {b} çıkarılır: {=L-b} &lt; {a}x &lt; {=H-b}.", "Her yan {a} sayısına bölünür (pozitif sayıya bölmek yönü değiştirmez): {=L-b}/{a} &lt; x &lt; {=H-b}/{a}.", "Bu aralıktaki tam sayılar sayılır: {x} tane."],
        ["Subtract {b} from every side: {=L-b} &lt; {a}x &lt; {=H-b}.", "Divide every side by {a} (a positive number keeps the direction): {=L-b}/{a} &lt; x &lt; {=H-b}/{a}.", "Count the integers in this interval: {x}."],
        ["Von jeder Seite {b} abziehen: {=L-b} &lt; {a}x &lt; {=H-b}.", "Jede Seite durch {a} teilen (positive Zahl, Richtung bleibt): {=L-b}/{a} &lt; x &lt; {=H-b}/{a}.", "Die ganzen Zahlen in diesem Intervall zählen: {x}."])),
    // Kurgular: iki yanlı eşitsizlik, negatif katsayıda yön değişimi, aralıklardan toplamın en büyüğü, çarpımın en küçüğü, problem
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: 1, max: 20 }, c: { min: -10, max: 10 }, x: "floor((b - c - 0.000001) / a)", d1: "x + 1", d2: "0 - x", d3: "floor((b + c) / a)", d4: "x - 1" },
        ["(b - c) % a != 0", "x != 0"],
        T("{b} − {a}x &gt; {c} eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?",
          "What is the largest integer x with {b} − {a}x &gt; {c}?",
          "Welches ist die größte ganze Zahl x mit {b} − {a}x &gt; {c}?"),
        S(["{b} − {a}x &gt; {c} ⇒ −{a}x &gt; {=c-b}.", "Negatif sayıya bölünce eşitsizliğin yönü değişir: x &lt; {=b-c}/{a}.", "En büyük tam sayı {x}. (Sık hata: yönü değiştirmemek.)"],
          ["{b} − {a}x &gt; {c} ⇒ −{a}x &gt; {=c-b}.", "Dividing by a negative number flips the inequality: x &lt; {=b-c}/{a}.", "The largest integer is {x}. (Common mistake: not flipping.)"],
          ["{b} − {a}x &gt; {c} ⇒ −{a}x &gt; {=c-b}.", "Beim Teilen durch eine negative Zahl kehrt sich die Ungleichung um: x &lt; {=b-c}/{a}.", "Größte ganze Zahl {x}. (Häufiger Fehler: nicht umkehren.)"])),
      K({ a1: { min: -6, max: 2 }, a2: { min: 3, max: 9 }, b1: { min: -5, max: 2 }, b2: { min: 3, max: 9 }, x: "a2 + b2 - 2", d1: "a2 + b2", d2: "a2 + b2 - 1", d3: "a1 + b1 + 2", d4: "a2 + b2 - 3" },
        ["d3 != x", "d3 != d1", "d3 != d2", "d3 != d4"],
        T("x ve y tam sayılar, {a1} &lt; x &lt; {a2} ve {b1} &lt; y &lt; {b2} olduğuna göre x + y toplamının alabileceği en büyük değer kaçtır?",
          "x and y are integers with {a1} &lt; x &lt; {a2} and {b1} &lt; y &lt; {b2}. What is the largest possible value of x + y?",
          "x und y sind ganze Zahlen mit {a1} &lt; x &lt; {a2} und {b1} &lt; y &lt; {b2}. Welchen größten Wert kann x + y annehmen?"),
        S(["Toplamı en büyük yapmak için her biri en büyük tam değerini alır.", "x en çok {=a2-1}, y en çok {=b2-1} (uçlar dahil değil).", "{=a2-1} + {=b2-1} = {x}."],
          ["To make the sum largest, each takes its largest integer value.", "x is at most {=a2-1} and y at most {=b2-1} (endpoints excluded).", "{=a2-1} + {=b2-1} = {x}."],
          ["Für die größte Summe nimmt jede Zahl ihren größten ganzzahligen Wert an.", "x höchstens {=a2-1}, y höchstens {=b2-1} (ohne Randpunkte).", "{=a2-1} + {=b2-1} = {x}."])),
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 7 }, c: { min: 2, max: 6 }, d: { min: 2, max: 7 }, x: "0 - a * d", d1: "a * c", d2: "0 - b * c", d3: "0 - b * d", d4: "b * d" },
        ["a != b", "a * d > b * c", "b * d != a * c"],
        T("x ve y gerçel sayılar, −{a} ≤ x ≤ {b} ve −{c} ≤ y ≤ {d} olduğuna göre x · y çarpımının alabileceği en küçük değer kaçtır?",
          "x and y are real numbers with −{a} ≤ x ≤ {b} and −{c} ≤ y ≤ {d}. What is the smallest possible value of x · y?",
          "x und y sind reelle Zahlen mit −{a} ≤ x ≤ {b} und −{c} ≤ y ≤ {d}. Welchen kleinsten Wert kann x · y annehmen?"),
        S(["Çarpımın uç değerleri uç noktaların çarpımlarından biridir: {=a*c}, {=0-a*d}, {=0-b*c}, {=b*d}.", "En küçüğü negatif olanlardan büyük mutlak değerlisidir.", "En küçük değer {x}. (Sık hata: yalnız sol uçları çarpmak.)"],
          ["The extreme products come from the endpoints: {=a*c}, {=0-a*d}, {=0-b*c}, {=b*d}.", "The smallest is the negative one with the largest size.", "The smallest value is {x}. (Common mistake: multiplying only the left ends.)"],
          ["Die extremen Produkte entstehen an den Rändern: {=a*c}, {=0-a*d}, {=0-b*c}, {=b*d}.", "Am kleinsten ist das negative mit dem größten Betrag.", "Kleinster Wert {x}. (Häufiger Fehler: nur die linken Ränder multiplizieren.)"])),
      K({ p: { values: [20, 25, 30, 40, 50] }, f: { min: 60, max: 150 }, m: { min: 5, max: 15 }, x: "floor((p * 10 - f) / m)", d1: "x + 1", d2: "floor(p * 10 / m)", d3: "x - 1", d4: "floor((p * 10 + f) / m)" },
        ["(p * 10 - f) % m != 0", "x > 2"],
        T("Bir okul gezisinde otobüs için {f} TL sabit ücret ve öğrenci başına {m} TL ödeniyor. Toplam ödeme {=p*10} TL'yi aşmayacağına göre geziye en çok kaç öğrenci katılabilir?",
          "On a school trip the bus costs a fixed {f} TL plus {m} TL per student. The total must not exceed {=p*10} TL. At most how many students can go?",
          "Für einen Schulausflug kostet der Bus pauschal {f} TL plus {m} TL pro Schüler. Insgesamt dürfen es höchstens {=p*10} TL sein. Wie viele Schüler können höchstens mitfahren?"),
        S(["n öğrenci için ödeme {f} + {m}n.", "{f} + {m}n ≤ {=p*10} ⇒ n ≤ {=p*10-f}/{m}.", "n tam sayı: en çok {x} öğrenci."],
          ["For n students the cost is {f} + {m}n.", "{f} + {m}n ≤ {=p*10} ⇒ n ≤ {=p*10-f}/{m}.", "n is a whole number: at most {x} students."],
          ["Für n Schüler kostet es {f} + {m}n.", "{f} + {m}n ≤ {=p*10} ⇒ n ≤ {=p*10-f}/{m}.", "n ist ganzzahlig: höchstens {x} Schüler."]),
        { unit: "öğrenci" }),
    ],
  });
})();
