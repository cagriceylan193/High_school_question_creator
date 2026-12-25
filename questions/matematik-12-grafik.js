// MATEMATİK · 12. sınıf (Maarif MAT.12 Limit ve süreklilik, Türev): grafikten limit okuma ve türevin grafiğinden
// artan/azalan aralıklar ile yerel ekstremum (şekilli) (#249). Kalıplar AYT'de (grade 11) ve Maarif 12. sınıfta
// (_mufredat-matematik.js: 12) çıkar. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Şekiller şematiktir (ölçekli değildir); değerler yazılarla verilir. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-grafik.js fonksiyonu parçalarıyla kurup soldan ve sağdan
// yaklaşarak limiti, türevi sayısal olarak alıp işaret değişimlerini tarayarak yeniden hesaplar.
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
  // parçalı doğrusal grafik: sol parça (0.6, yl0) → (3, L1), sağ parça (3, L2) → (5.6, yr1); f(a) noktası (3, c)
  // y değerleri gerçek değerin 0.45 katıyla çizilir; x = 3 noktası a'yı gösterir
  const h = (t) => t * 0.45;
  const limitSahne = (f, v, o) => {
    const L1 = h(v.L1), L2 = h(v.L2), N = { _s0: [0.6, h(v.y0)], _s1: [3, L1], _r0: [3, L2], _r1: [5.6, h(v.y1)], _ax: [3, 0], _y1: [0, L1], _y2: [0, L2] };
    const isaret = [], cember = [{ m: "_s1", r: 0.09, dolgu: true }];
    if (L2 !== L1) cember.push({ m: "_r0", r: 0.09, dolgu: true });
    const ken = [["_s0", "_s1"], ["_r0", "_r1"], { s: ["_s1", "_y1"], kesik: true }, { s: ["_r0", "_y2"], kesik: true }, { s: ["_ax", "_s1"], kesik: true }];
    const yazi = [{ p: [3, -0.4], et: f.n(v.a) }, { p: [-0.45, L1], et: f.n(v.L1) }, { p: [5.9, h(v.y1) + 0.35], et: "y = f(x)" }];
    if (L2 !== L1) yazi.push({ p: [-0.45, L2], et: f.n(v.L2) });
    if (o.fa) { N._fa = [3, h(v.c)]; N._yc = [0, h(v.c)]; isaret.push("_fa"); ken.push({ s: ["_fa", "_yc"], kesik: true }); yazi.push({ p: [-0.45, h(v.c)], et: f.n(v.c) }); }
    if (o.ok) yazi.push(o.ok);
    const ys = Object.values(N).map((p) => p[1]);
    return f.geoSahne({ noktalar: N, kenarlar: ken, cemberler: cember, isaret, yazi, eksen: { xmin: -0.3, xmax: 6.6, ymin: -0.3, ymax: Math.max(...ys) + 0.8 }, w: 310, h: 220 });
  };
  // y = s (x − P)(x − Q) eğrisi (şematik P = 1.5, Q = 4.5); kökler gerçek p, q değerleriyle yazılır
  const egri = (f, fn, xa, xb, o) => {
    const n = 40, N = {}, ken = [];
    for (let i = 0; i <= n; i++) { const x = xa + ((xb - xa) * i) / n; N["_p" + i] = [x, fn(x)]; if (i) ken.push(["_p" + (i - 1), "_p" + i]); }
    Object.assign(N, o.noktalar || {});
    const ys = Object.values(N).map((p) => p[1]);
    return f.geoSahne({ noktalar: N, kenarlar: [...ken, ...(o.kenarlar || [])], isaret: o.isaret || [], yazi: o.yazi || [], eksen: { xmin: -0.3, xmax: xb + 0.4, ymin: Math.min(0, ...ys) - 0.4, ymax: Math.max(0, ...ys) + 0.5 }, w: 310, h: 220 });
  };
  const turevEgri = (f, v, o) => egri(f, (x) => 0.55 * (x - 1.5) * (x - 4.5), 0.2, 5.8, { noktalar: { _P: [1.5, 0], _Q: [4.5, 0] }, isaret: ["_P", "_Q"],
    yazi: [{ p: [1.5, -0.45], et: f.n(v.p) }, { p: [4.5, -0.45], et: f.n(v.q) }, { p: [5.8, 3.4], et: "y = f′(x)" }, ...(o.yazi || [])] });

  const SEKIL = {
    "mat-12-limit-grafik": [
      (v, f) => limitSahne(f, v, { fa: true, ok: { p: [1.8, h(v.L1) + 0.55], et: "x → " + v.a + "⁻" } }),
      (v, f) => limitSahne(f, v, { fa: true, ok: { p: [4.2, h(v.L2) + 0.55], et: "x → " + v.a + "⁺" } }),
      (v, f) => limitSahne(f, v, { fa: true }),
      (v, f) => limitSahne(f, { ...v, L2: v.L1 }, { fa: true }),
      (v, f) => limitSahne(f, v, { fa: false }),
    ],
    "mat-12-turev-grafik": [
      (v, f) => turevEgri(f, v, {}),
      (v, f) => turevEgri(f, v, { yazi: [{ p: [3, 0.45], et: "−" }, { p: [0.6, 0.45], et: "+" }, { p: [5.4, 0.45], et: "+" }] }),
      (v, f) => turevEgri(f, v, { yazi: [{ p: [3, 0.5], et: "?" }] }),
      (v, f) => egri(f, (x) => 0.35 * (x - 3) * (x - 3) + 0.6, 0.2, 5.8, { noktalar: { _T: [3, 0.6], _P: [4.6, 0.35 * 1.6 * 1.6 + 0.6], _Tx: [3, 0], _Px: [4.6, 0] }, isaret: ["_T", "_P"], kenarlar: [{ s: ["_T", "_Tx"], kesik: true }, { s: ["_P", "_Px"], kesik: true }],
        yazi: [{ p: [3, -0.45], et: f.n(v.hh) }, { p: [4.6, -0.45], et: f.n(v.t) }, { p: [5.8, 4.4], et: "y = f(x)" }] }),
      (v, f) => turevEgri(f, v, { yazi: [{ p: [3, 0.5], et: "f′(x) < 0" }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-analiz", grade: 11, ...t }));

  // ---------- 1) Grafikten limit ----------
  const LV = { a: { min: 2, max: 6 }, L1: { min: 2, max: 9 }, L2: { min: 2, max: 9 }, c: { min: 1, max: 9 }, y0: { min: 1, max: 9 }, y1: { min: 1, max: 9 } };
  add({
    id: "mat-12-limit-grafik", level: 1,
    ...K({ ...LV, x: "L1", d1: "L2", d2: "c", d3: "L1 + L2", d4: "a" },
      ["L1 != L2", "c != L1", "c != L2", "abs(L1 - L2) >= 2", "abs(c - L1) >= 2", "abs(c - L2) >= 2"],
      T("Şekilde y = f(x) fonksiyonunun grafiği verilmiştir. Buna göre x, {a} sayısına soldan yaklaşırken f(x) fonksiyonunun limiti kaçtır?",
        "The figure shows the graph of y = f(x). What is the limit of f(x) as x approaches {a} from the left?",
        "Die Abbildung zeigt den Graphen von y = f(x). Wie groß ist der Grenzwert von f(x), wenn x sich {a} von links nähert?"),
      S(["Soldan limit, grafiğin x = {a} doğrusunun solundaki parçasının yaklaştığı değerdir.", "Sol parça {L1} değerine yaklaşıyor: lim f(x) = {x} (x → {a}⁻).", "f({a}) değeri limiti etkilemez."],
        ["The left-hand limit is the value the part of the graph to the left of x = {a} approaches.", "The left piece approaches {L1}: lim f(x) = {x} (x → {a}⁻).", "The value f({a}) does not affect the limit."],
        ["Der linksseitige Grenzwert ist der Wert, dem sich der Teil des Graphen links von x = {a} nähert.", "Das linke Stück nähert sich {L1}: lim f(x) = {x} (x → {a}⁻).", "Der Wert f({a}) beeinflusst den Grenzwert nicht."])),
    // Kurgular: soldan limit, sağdan limit, iki limit ve değer toplamı, delikli grafikte limit, limitin olmadığını fark etme
    scenarios: [
      {},
      K({ ...LV, x: "L2", d1: "L1", d2: "c", d3: "L2 + 1", d4: "a" },
        ["L1 != L2", "c != L1", "c != L2", "abs(L1 - L2) >= 2", "abs(c - L1) >= 2", "abs(c - L2) >= 2", "a != L2 + 1"],
        T("Şekilde grafiği verilen y = f(x) fonksiyonu için x, {a} sayısına sağdan yaklaşırken f(x) hangi değere yaklaşır?",
          "For the function y = f(x) graphed in the figure, which value does f(x) approach as x approaches {a} from the right?",
          "Welchem Wert nähert sich f(x) für die abgebildete Funktion y = f(x), wenn x sich {a} von rechts nähert?"),
        S(["Sağdan limit, x = {a} doğrusunun sağındaki parçanın yaklaştığı değerdir.", "Sağ parça {L2} değerine yaklaşıyor: lim f(x) = {x} (x → {a}⁺)."],
          ["The right-hand limit is the value the piece to the right of x = {a} approaches.", "The right piece approaches {L2}: lim f(x) = {x} (x → {a}⁺)."],
          ["Der rechtsseitige Grenzwert ist der Wert, dem sich das Stück rechts von x = {a} nähert.", "Das rechte Stück nähert sich {L2}: lim f(x) = {x} (x → {a}⁺)."])),
      K({ ...LV, x: "L1 + L2 + c", d1: "L1 + L2", d2: "2 * L1 + c", d3: "2 * L2 + c", d4: "L1 + L2 + c + a" },
        ["L1 != L2", "c != L1", "c != L2", "abs(L1 - L2) >= 2", "abs(c - L1) >= 2", "abs(c - L2) >= 2"],
        T("Şekilde grafiği verilen y = f(x) fonksiyonu için soldan limit, sağdan limit ve f({a}) değerinin toplamı kaçtır?",
          "For the function y = f(x) in the figure, what is the sum of the left-hand limit at {a}, the right-hand limit at {a} and f({a})?",
          "Wie groß ist für die abgebildete Funktion y = f(x) die Summe aus linksseitigem Grenzwert bei {a}, rechtsseitigem Grenzwert bei {a} und f({a})?"),
        S(["Soldan limit {L1}, sağdan limit {L2}.", "Dolu nokta değeri gösterir: f({a}) = {c}.", "Toplam: {L1} + {L2} + {c} = {x}."],
          ["Left-hand limit {L1}, right-hand limit {L2}.", "The filled dot shows the value: f({a}) = {c}.", "Sum: {L1} + {L2} + {c} = {x}."],
          ["Linksseitiger Grenzwert {L1}, rechtsseitiger {L2}.", "Der gefüllte Punkt zeigt den Wert: f({a}) = {c}.", "Summe: {L1} + {L2} + {c} = {x}."])),
      K({ ...LV, x: "L1", d1: "c", d2: "L1 + c", d3: "a", d4: "L1 + 1" },
        ["c != L1", "abs(c - L1) >= 2", "a != L1", "a != L1 + 1", "a != c"],
        T("Şekildeki y = f(x) grafiğinde x = {a} noktasında boş bir yuvarlak ve onun dışında dolu bir nokta vardır. lim f(x) (x → {a}) kaçtır?",
          "In the graph of y = f(x) in the figure there is an open circle at x = {a} and a filled dot elsewhere above {a}. What is lim f(x) as x → {a}?",
          "Im abgebildeten Graphen von y = f(x) gibt es bei x = {a} einen leeren Kreis und an anderer Stelle über {a} einen gefüllten Punkt. Wie groß ist lim f(x) für x → {a}?"),
        S(["İki yandan da grafik aynı yüksekliğe, {L1} değerine yaklaşıyor; soldan ve sağdan limit eşit.", "lim f(x) = {x}; dolu nokta f({a}) = {c} değerini gösterir ama limiti değiştirmez."],
          ["From both sides the graph approaches the same height, {L1}; the one-sided limits are equal.", "lim f(x) = {x}; the filled dot shows f({a}) = {c} but does not change the limit."],
          ["Von beiden Seiten nähert sich der Graph derselben Höhe {L1}; die einseitigen Grenzwerte sind gleich.", "lim f(x) = {x}; der gefüllte Punkt zeigt f({a}) = {c}, ändert aber den Grenzwert nicht."])),
      K({ ...LV, x: "abs(L1 - L2)", d1: "L1 + L2", d2: "L1", d3: "L2", d4: "abs(L1 - L2) + 1" },
        ["abs(L1 - L2) >= 2", "abs(L1 - L2) != L1", "abs(L1 - L2) != L2"],
        T("Şekilde grafiği verilen f fonksiyonunun x = {a} noktasında limiti yoktur. Bu noktada grafikteki sıçramanın büyüklüğü, yani soldan ve sağdan limitler arasındaki fark (pozitif) kaçtır?",
          "The function f graphed in the figure has no limit at x = {a}. How big is the jump there, that is, the positive difference between the left- and right-hand limits?",
          "Die abgebildete Funktion f hat bei x = {a} keinen Grenzwert. Wie groß ist der Sprung dort, also der positive Unterschied zwischen links- und rechtsseitigem Grenzwert?"),
        S(["Soldan limit {L1}, sağdan limit {L2}; eşit olmadıkları için limit yoktur.", "Sıçrama: |{L1} − {L2}| = {x}."],
          ["Left-hand limit {L1}, right-hand limit {L2}; they differ, so there is no limit.", "Jump: |{L1} − {L2}| = {x}."],
          ["Linksseitiger Grenzwert {L1}, rechtsseitiger {L2}; sie sind verschieden, also gibt es keinen Grenzwert.", "Sprung: |{L1} − {L2}| = {x}."])),
    ],
  });

  // ---------- 2) Türevin grafiği ----------
  const TV = { p: { min: 1, max: 5 }, g: { min: 2, max: 6 }, q: "p + g" };
  add({
    id: "mat-12-turev-grafik", level: 2,
    ...K({ ...TV, x: "p", d1: "q", d2: "p + q", d3: "g", d4: "p + 1" },
      ["p != g", "g != p + 1"],
      T("Şekilde f fonksiyonunun türevi olan y = f′(x) fonksiyonunun grafiği verilmiştir. f fonksiyonunun yerel maksimum noktasının apsisi kaçtır?",
        "The figure shows the graph of y = f′(x), the derivative of f. What is the x-coordinate of the local maximum of f?",
        "Die Abbildung zeigt den Graphen von y = f′(x), der Ableitung von f. Wie groß ist die x-Koordinate des lokalen Maximums von f?"),
      S(["f′ sıfırdan geçerken işaret değiştiriyorsa orada yerel ekstremum vardır.", "x = {p} noktasında f′ artıdan eksiye geçiyor: f önce artıyor, sonra azalıyor.", "Yerel maksimum x = {x}."],
        ["Where f′ crosses zero and changes sign, f has a local extremum.", "At x = {p}, f′ changes from positive to negative: f rises, then falls.", "Local maximum at x = {x}."],
        ["Wo f′ null wird und das Vorzeichen wechselt, hat f ein lokales Extremum.", "Bei x = {p} wechselt f′ von positiv zu negativ: f steigt, dann fällt sie.", "Lokales Maximum bei x = {x}."])),
    // Kurgular: yerel maksimum, yerel minimum, azalan aralığın uzunluğu, f grafiğinden f′ değeri, f′ negatif olan tam sayılar
    scenarios: [
      {},
      K({ ...TV, x: "q", d1: "p", d2: "g", d3: "q + 1", d4: "p + q" },
        ["p != g", "g != q + 1"],
        T("Şekilde y = f′(x) grafiği ve f′ fonksiyonunun işareti verilmiştir. f fonksiyonu hangi x değerinde yerel minimum değerini alır?",
          "The figure shows the graph of y = f′(x) and the sign of f′. At which x does f take a local minimum?",
          "Die Abbildung zeigt den Graphen von y = f′(x) und das Vorzeichen von f′. Bei welchem x hat f ein lokales Minimum?"),
        S(["x = {q} noktasında f′ eksiden artıya geçiyor.", "f bu noktaya kadar azalıyor, sonra artıyor: yerel minimum x = {x}."],
          ["At x = {q}, f′ changes from negative to positive.", "f falls up to this point and then rises: local minimum at x = {x}."],
          ["Bei x = {q} wechselt f′ von negativ zu positiv.", "f fällt bis hierher und steigt dann: lokales Minimum bei x = {x}."])),
      K({ ...TV, x: "g", d1: "q", d2: "p", d3: "g + 1", d4: "p + q" },
        ["p != g", "g + 1 != q", "g + 1 != p + q"],
        T("Şekilde f′ fonksiyonunun grafiği verilmiştir. f fonksiyonunun azalan olduğu aralığın uzunluğu kaç birimdir?",
          "The figure shows the graph of f′. How long is the interval on which f is decreasing?",
          "Die Abbildung zeigt den Graphen von f′. Wie lang ist das Intervall, auf dem f fällt?"),
        S(["f, f′(x) &lt; 0 olan yerde azalır: grafiğin x ekseninin altında kaldığı ({p}, {q}) aralığı.", "Uzunluk: {q} − {p} = {x}."],
          ["f decreases where f′(x) &lt; 0: the interval ({p}, {q}) where the graph is below the x-axis.", "Length: {q} − {p} = {x}."],
          ["f fällt, wo f′(x) &lt; 0: das Intervall ({p}, {q}), in dem der Graph unter der x-Achse liegt.", "Länge: {q} − {p} = {x}."])),
      K({ hh: { min: 1, max: 5 }, u: { min: 1, max: 4 }, t: "hh + u", x: "2 * u", d1: "u", d2: "u * u", d3: "2 * t", d4: "2 * u + 2" },
        ["u * u != 2 * u", "u != 2"],
        T("Şekildeki y = f(x) grafiği tepe noktası x = {hh} olan ve f(x) = (x − {hh})² + c biçiminde yazılabilen bir paraboldür. Buna göre f′({t}) kaçtır?",
          "The graph y = f(x) in the figure is a parabola with its vertex at x = {hh}, of the form f(x) = (x − {hh})² + c. What is f′({t})?",
          "Der abgebildete Graph y = f(x) ist eine Parabel mit dem Scheitel bei x = {hh}, also f(x) = (x − {hh})² + c. Wie groß ist f′({t})?"),
        S(["f′(x) = 2(x − {hh}); c sabiti türevde kaybolur.", "f′({t}) = 2 · ({t} − {hh}) = {x}."],
          ["f′(x) = 2(x − {hh}); the constant c disappears when differentiating.", "f′({t}) = 2 · ({t} − {hh}) = {x}."],
          ["f′(x) = 2(x − {hh}); die Konstante c fällt beim Ableiten weg.", "f′({t}) = 2 · ({t} − {hh}) = {x}."])),
      K({ ...TV, x: "g - 1", d1: "g", d2: "g + 1", d3: "q", d4: "g - 2" },
        ["g >= 3"],
        T("Şekilde f′ fonksiyonunun grafiği verilmiştir. f′(x) &lt; 0 eşitsizliğini sağlayan kaç tam sayı x vardır?",
          "The figure shows the graph of f′. How many integers x satisfy f′(x) &lt; 0?",
          "Die Abbildung zeigt den Graphen von f′. Wie viele ganze Zahlen x erfüllen f′(x) &lt; 0?"),
        S(["f′(x) &lt; 0, grafiğin x ekseninin altında kaldığı yerdir: {p} &lt; x &lt; {q}.", "Uçlar dahil değil; tam sayılar {=p+1}, …, {=q-1}: {x} tane."],
          ["f′(x) &lt; 0 where the graph is below the x-axis: {p} &lt; x &lt; {q}.", "The ends are excluded; integers {=p+1}, …, {=q-1}: {x} of them."],
          ["f′(x) &lt; 0, wo der Graph unter der x-Achse liegt: {p} &lt; x &lt; {q}.", "Die Enden zählen nicht; ganze Zahlen {=p+1}, …, {=q-1}: also {x}."])),
    ],
  });
})();
