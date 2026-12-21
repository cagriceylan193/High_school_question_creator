// MATEMATİK · 11. sınıf (Maarif MAT.11 Trigonometrik fonksiyonlar, Üstel ve logaritmik fonksiyonlar): grafikten
// genlik, periyot, orta çizgi; üstel ve logaritmik fonksiyon grafiklerinden taban ve değer okuma (şekilli) (#249).
// Kalıplar AYT'de (grade 11) ve Maarif 11. sınıfta (_mufredat-matematik.js: 11) çıkar. Her kalıp kendi ailesidir; 5 kurgu.
// Şekiller şematiktir; değerler yazılarla verilir. Tüm metinler bu proje için özgün olarak yazılmıştır. Açılar derecedir.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-grafik.js fonksiyonu kurup ince adımla tarayarak (en büyük, en küçük,
// tekrar uzunluğu) ve tabanı tarayarak eşleyen değeri bularak yeniden hesaplar.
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

  // ---------- şekil yardımcısı: gizli noktalardan eğri + eksen ----------
  const egri = (f, fn, xa, xb, o = {}) => {
    const n = 60, N = {}, ken = [];
    for (let i = 0; i <= n; i++) { const x = xa + ((xb - xa) * i) / n; N["_p" + i] = [x, fn(x)]; if (i) ken.push(["_p" + (i - 1), "_p" + i]); }
    Object.assign(N, o.noktalar || {});
    const ys = Object.values(N).map((p) => p[1]);
    return f.geoSahne({ noktalar: N, kenarlar: [...ken, ...(o.kenarlar || [])], isaret: o.isaret || [], yazi: o.yazi || [], konum: o.konum || {},
      eksen: { xmin: Math.min(0, xa) - 0.3, xmax: xb + 0.4, ymin: Math.min(0, ...ys) - 0.35, ymax: Math.max(0, ...ys) + 0.45 }, w: 320, h: 220 });
  };
  // sinüs: şematik 0..6 (iki periyot = 6 birim), orta çizgi 1.6, genlik 1
  const sinus = (f, v, o) => {
    const fn = (x) => 1.6 + Math.sin((x * Math.PI) / 1.5);
    const N = { _M: [0.75, 2.6], _m: [2.25, 0.6], _yM: [0, 2.6], _ym: [0, 0.6], _c0: [0, 1.6], _c1: [6, 1.6] };
    const ken = [], yazi = [], isaret = [];
    if (o.M) { ken.push({ s: ["_M", "_yM"], kesik: true }); yazi.push({ p: [-0.35, 2.6], et: o.M }); }
    if (o.m) { ken.push({ s: ["_m", "_ym"], kesik: true }); yazi.push({ p: [-0.35, 0.6], et: o.m }); }
    if (o.P) { N._P = [3, 0]; isaret.push("_P"); yazi.push({ p: [3, -0.35], et: o.P }); }
    if (o.orta) { ken.push({ s: ["_c0", "_c1"], kesik: true }); yazi.push({ p: [6.35, 1.6], et: o.orta }); }
    return egri(f, fn, 0, 6, { noktalar: N, kenarlar: ken, isaret, yazi });
  };
  // üstel: y = 0.5 · 1.6^x şematik
  const ustel = (f, o) => egri(f, (x) => 0.5 * Math.pow(1.6, x) + (o.c || 0), -2, 3.2, o);
  const logaritma = (f, o) => egri(f, (x) => Math.log(x - (o.h || 0)) / Math.log(2) * 0.8, (o.h || 0) + 0.22, (o.h || 0) + 5.5, o);

  const SEKIL = {
    "mat-11-trig-grafik": [
      (v, f) => sinus(f, v, { M: f.n(v.c + v.a), m: f.n(v.c - v.a) }),
      (v, f) => sinus(f, v, { P: f.n(v.P) + "°" }),
      (v, f) => sinus(f, v, { M: f.n(v.c + v.a), m: f.n(v.c - v.a), orta: "y = ?" }),
      (v, f) => sinus(f, v, { P: f.n(v.P) + "°", M: f.n(v.c + v.a) }),
      (v, f) => sinus(f, v, { m: f.n(v.c - v.a), orta: "y = " + v.c }),
    ],
    "mat-11-ustel-grafik": [
      (v, f) => ustel(f, { noktalar: { A: [0, 0.5], B: [1, 0.8] }, isaret: ["A", "B"], yazi: [{ p: [-0.55, 0.5], et: f.n(v.k) }, { p: [1.6, 0.8], et: "(1, " + v.k * v.a + ")" }], konum: { A: [12, 10], B: [-10, -10] } }),
      (v, f) => ustel(f, { noktalar: { A: [0, 0.5], B: [2, 1.28], _Bx: [2, 0] }, kenarlar: [{ s: ["B", "_Bx"], kesik: true }], isaret: ["A", "B"], yazi: [{ p: [-0.55, 0.5], et: f.n(v.k) }, { p: [2.6, 1.28], et: "(2, " + v.k * v.a * v.a + ")" }], konum: { A: [12, 10], B: [-10, -10] } }),
      (v, f) => ustel(f, { noktalar: { P: [2.5, 0.5 * Math.pow(1.6, 2.5)] }, isaret: ["P"], yazi: [{ p: [3.4, 0.5 * Math.pow(1.6, 2.5)], et: "(" + v.p + ", " + Math.pow(v.a, v.p) + ")" }, { p: [1.6, 2.4], et: "y = aˣ" }], konum: { P: [-12, -6] } }),
      (v, f) => ustel(f, { c: 0.6, noktalar: { _a1: [-2, 0.6], _a2: [3.2, 0.6] }, kenarlar: [{ s: ["_a1", "_a2"], kesik: true }], yazi: [{ p: [-2.2, 0.85], et: "y = " + v.c }, { p: [1.4, 2.7], et: "y = " + v.a + "ˣ + c" }] }),
      (v, f) => ustel(f, { noktalar: { A: [0, 0.5], B: [1, 0.8] }, isaret: ["A", "B"], yazi: [{ p: [-0.55, 0.5], et: f.n(v.N0) }, { p: [1.75, 0.8], et: "(" + v.T + ", " + 2 * v.N0 + ")" }, { p: [2.4, 2.6], et: "N(t)" }], konum: { A: [12, 10], B: [-10, -10] } }),
    ],
    "mat-11-log-grafik": [
      (v, f) => logaritma(f, { noktalar: { P: [4, 1.6] }, isaret: ["P"], konum: { P: [12, 10] }, yazi: [{ p: [4, 2.1], et: "(" + v.a * v.a + ", 2)" }, { p: [1.6, -1.6], et: "y = logₐx" }] }),
      (v, f) => logaritma(f, { h: 1, noktalar: { _a1: [1, -2.6], _a2: [1, 2.0], _R: [2, 0] }, kenarlar: [{ s: ["_a1", "_a2"], kesik: true }], isaret: ["_R"], yazi: [{ p: [2.15, -0.38], et: f.n(v.h + 1) }, { p: [1, 2.3], et: "x = h" }] }),
      (v, f) => logaritma(f, { noktalar: { P: [4, 1.6], _x: [4, 0] }, kenarlar: [{ s: ["P", "_x"], kesik: true }], isaret: ["P"], konum: { P: [-12, -8] }, yazi: [{ p: [4, -0.35], et: f.n(Math.pow(2, v.n)) }, { p: [4.9, 1.6], et: "?" }] }),
      (v, f) => logaritma(f, { noktalar: { P: [4, 1.6] }, isaret: ["P"], konum: { P: [12, 10] }, yazi: [{ p: [4, 2.1], et: "(" + v.u + ", " + v.w + ")" }, { p: [1.6, -1.6], et: "y = f(x)" }] }),
      (v, f) => logaritma(f, { noktalar: { P: [2, 0.8], Q: [4, 1.6] }, isaret: ["P", "Q"], konum: { P: [12, 10], Q: [12, 10] }, yazi: [{ p: [2, 1.3], et: "(" + v.a + ", 1)" }, { p: [4.6, 2.1], et: "(" + Math.pow(v.a, v.n) + ", ?)" }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Trigonometrik fonksiyon grafiği ----------
  const TR = { a: { min: 1, max: 5 }, c: { min: 1, max: 9 }, P: { values: [90, 120, 180, 360, 720] } };
  add({
    id: "mat-11-trig-grafik", topic: "mat-trigonometri", level: 2,
    ...K({ ...TR, x: "a", d1: "2 * a", d2: "c + a", d3: "c", d4: "a + 1" },
      ["c > a", "c != a + 1", "c + a != 2 * a"],
      T("Şekilde y = a · sin(bx) + c (a &gt; 0) fonksiyonunun grafiği verilmiştir. Fonksiyonun en büyük değeri {=c+a}, en küçük değeri {=c-a} olduğuna göre a (genlik) kaçtır?",
        "The figure shows the graph of y = a · sin(bx) + c (a &gt; 0). Its greatest value is {=c+a} and its least value is {=c-a}. What is a (the amplitude)?",
        "Die Abbildung zeigt den Graphen von y = a · sin(bx) + c (a &gt; 0). Der größte Wert ist {=c+a}, der kleinste {=c-a}. Wie groß ist a (die Amplitude)?"),
      S(["Genlik, en büyük ve en küçük değerin farkının yarısıdır.", "a = ({=c+a} − {=c-a}) / 2 = {x}."],
        ["The amplitude is half the difference between the greatest and least values.", "a = ({=c+a} − {=c-a}) / 2 = {x}."],
        ["Die Amplitude ist die Hälfte der Differenz zwischen größtem und kleinstem Wert.", "a = ({=c+a} − {=c-a}) / 2 = {x}."])),
    // Kurgular: genlik, periyottan b, orta çizgi, periyot ve en büyük değerden sin argümanı, dönme dolapta en yüksek nokta
    scenarios: [
      {},
      K({ ...TR, x: "360 / P", d1: "P / 360", d2: "180 / P", d3: "720 / P", d4: "P / 90" },
        ["d1 != d4", "P != 360"],
        T("Şekilde grafiği verilen y = sin(bx) + c (b &gt; 0) fonksiyonunun grafiği her {P} derecede bir kendini tekrar ediyor. Buna göre b kaçtır?",
          "The graph of y = sin(bx) + c (b &gt; 0) in the figure repeats every {P}°. What is b?",
          "Der abgebildete Graph von y = sin(bx) + c (b &gt; 0) wiederholt sich alle {P}°. Wie groß ist b?"),
        S(["sin(bx) fonksiyonunun periyodu 360° / b olarak bulunur.", "360 / b = {P} ⇒ b = 360 / {P} = {=x:k}."],
          ["The period of sin(bx) is 360° / b.", "360 / b = {P} ⇒ b = 360 / {P} = {=x:k}."],
          ["Die Periode von sin(bx) ist 360° / b.", "360 / b = {P} ⇒ b = 360 / {P} = {=x:k}."]), { kesir: true }),
      K({ ...TR, x: "c", d1: "a", d2: "c + a", d3: "2 * c", d4: "c - a" },
        ["c > a + 1", "c - a != a"],
        T("Şekilde y = a · sin(bx) + c fonksiyonunun grafiği verilmiştir. En büyük değer {=c+a}, en küçük değer {=c-a} olduğuna göre grafiğin orta çizgisi olan y = c doğrusunda c kaçtır?",
          "The figure shows the graph of y = a · sin(bx) + c. Its greatest value is {=c+a} and its least value is {=c-a}. What is c in the midline y = c?",
          "Die Abbildung zeigt den Graphen von y = a · sin(bx) + c. Der größte Wert ist {=c+a}, der kleinste {=c-a}. Wie groß ist c in der Mittellinie y = c?"),
        S(["Orta çizgi, en büyük ve en küçük değerin tam ortasından geçer.", "c = ({=c+a} + {=c-a}) / 2 = {x}."],
          ["The midline lies exactly halfway between the greatest and least values.", "c = ({=c+a} + {=c-a}) / 2 = {x}."],
          ["Die Mittellinie liegt genau in der Mitte zwischen größtem und kleinstem Wert.", "c = ({=c+a} + {=c-a}) / 2 = {x}."])),
      K({ ...TR, b: "360 / P", x: "c + a", d1: "c", d2: "a", d3: "c + 2 * a", d4: "c - a" },
        ["c > a", "c - a != a", "P >= 180"],
        T("Şekilde y = {a} · sin(bx) + c fonksiyonunun grafiği verilmiştir. Grafik {P}° periyotludur ve en büyük değerini x = {=P/4}° noktasında alıyor. f(0) = {c} olduğuna göre f({=P/4}) kaçtır?",
          "The figure shows the graph of y = {a} · sin(bx) + c. Its period is {P}° and it reaches its greatest value at x = {=P/4}°. Given f(0) = {c}, what is f({=P/4})?",
          "Die Abbildung zeigt den Graphen von y = {a} · sin(bx) + c. Die Periode ist {P}°, der größte Wert wird bei x = {=P/4}° erreicht. Mit f(0) = {c}: Wie groß ist f({=P/4})?"),
        S(["f(0) = {a} · sin 0 + c = c ⇒ c = {c}.", "Çeyrek periyotta sin(bx) = 1 olur: f({=P/4}) = {a} · 1 + {c} = {x}."],
          ["f(0) = {a} · sin 0 + c = c ⇒ c = {c}.", "After a quarter period, sin(bx) = 1: f({=P/4}) = {a} · 1 + {c} = {x}."],
          ["f(0) = {a} · sin 0 + c = c ⇒ c = {c}.", "Nach einer Viertelperiode ist sin(bx) = 1: f({=P/4}) = {a} · 1 + {c} = {x}."])),
      K({ a: { min: 5, max: 30 }, c: { min: 6, max: 40 }, x: "c + a", d1: "c", d2: "2 * a", d3: "c + 2 * a", d4: "c - a" },
        ["c > a", "c - a != 2 * a"],
        T("Bir dönme dolaptaki bir kabinin yerden yüksekliği zamana göre sinüs biçiminde değişiyor. Şekildeki grafikte kabinin en alçak noktası {=c-a} m ve orta çizgisi y = {c} m olarak verilmiştir. Kabin yerden en fazla kaç metre yükselir?",
          "The height of a cabin on a Ferris wheel changes with time like a sine curve. In the graph, the lowest point is {=c-a} m and the midline is y = {c} m. What is the greatest height of the cabin, in metres?",
          "Die Höhe einer Gondel eines Riesenrads ändert sich zeitlich sinusförmig. Im Graphen liegt der tiefste Punkt bei {=c-a} m und die Mittellinie bei y = {c} m. Wie hoch kommt die Gondel höchstens in Metern?"),
        S(["Genlik: orta çizgi ile en alçak nokta arasındaki fark: {c} − {=c-a} = {a}.", "En yüksek nokta: {c} + {a} = {x} m."],
          ["Amplitude: the gap between the midline and the lowest point: {c} − {=c-a} = {a}.", "Highest point: {c} + {a} = {x} m."],
          ["Amplitude: Abstand zwischen Mittellinie und tiefstem Punkt: {c} − {=c-a} = {a}.", "Höchster Punkt: {c} + {a} = {x} m."])),
    ],
  });

  // ---------- 2) Üstel fonksiyon grafiği ----------
  add({
    id: "mat-11-ustel-grafik", topic: "mat-logaritma", level: 2,
    ...K({ k: { min: 1, max: 5 }, a: { min: 2, max: 5 }, x: "k * a * a", d1: "k * a", d2: "2 * k * a", d3: "k * a * a * a", d4: "k + 2 * a" },
      ["d4 != x"],
      T("Şekilde y = k · aˣ fonksiyonunun grafiği verilmiştir. Grafik y eksenini {k} noktasında kesiyor ve (1, {=k*a}) noktasından geçiyor. Buna göre f(2) kaçtır?",
        "The figure shows the graph of y = k · aˣ. It crosses the y-axis at {k} and passes through (1, {=k*a}). What is f(2)?",
        "Die Abbildung zeigt den Graphen von y = k · aˣ. Er schneidet die y-Achse bei {k} und geht durch (1, {=k*a}). Wie groß ist f(2)?"),
      S(["f(0) = k · a⁰ = k ⇒ k = {k}.", "f(1) = {k} · a = {=k*a} ⇒ a = {a}.", "f(2) = {k} · {a}² = {x}."],
        ["f(0) = k · a⁰ = k ⇒ k = {k}.", "f(1) = {k} · a = {=k*a} ⇒ a = {a}.", "f(2) = {k} · {a}² = {x}."],
        ["f(0) = k · a⁰ = k ⇒ k = {k}.", "f(1) = {k} · a = {=k*a} ⇒ a = {a}.", "f(2) = {k} · {a}² = {x}."])),
    // Kurgular: iki noktadan f(2), iki noktadan taban, tek noktadan taban, yatay asimptotla değer, bakteri ikiye katlanması
    scenarios: [
      {},
      K({ k: { min: 1, max: 5 }, a: { min: 2, max: 6 }, x: "a", d1: "a * a", d2: "k * a", d3: "a + 1", d4: "k * a * a / 2" },
        ["d4 != x", "d4 == round(d4)"],
        T("Şekildeki y = k · aˣ (a &gt; 0) grafiği (0, {k}) ve (2, {=k*a*a}) noktalarından geçiyor. Buna göre a kaçtır?",
          "The graph of y = k · aˣ (a &gt; 0) in the figure passes through (0, {k}) and (2, {=k*a*a}). What is a?",
          "Der abgebildete Graph von y = k · aˣ (a &gt; 0) geht durch (0, {k}) und (2, {=k*a*a}). Wie groß ist a?"),
        S(["k = f(0) = {k}.", "{k} · a² = {=k*a*a} ⇒ a² = {=a*a} ⇒ a = {x} (a &gt; 0)."],
          ["k = f(0) = {k}.", "{k} · a² = {=k*a*a} ⇒ a² = {=a*a} ⇒ a = {x} (a &gt; 0)."],
          ["k = f(0) = {k}.", "{k} · a² = {=k*a*a} ⇒ a² = {=a*a} ⇒ a = {x} (a &gt; 0)."])),
      K({ a: { min: 2, max: 5 }, p: { min: 2, max: 4 }, x: "a", d1: "pow(a, p) / p", d2: "a + 1", d3: "pow(a, p - 1)", d4: "a * p" },
        ["pow(a, p) <= 256", "d1 != x", "d3 != x"],
        T("Şekilde y = aˣ fonksiyonunun grafiği verilmiştir. Grafik ({p}, {=pow(a,p)}) noktasından geçtiğine göre a kaçtır?",
          "The figure shows the graph of y = aˣ. It passes through ({p}, {=pow(a,p)}). What is a?",
          "Die Abbildung zeigt den Graphen von y = aˣ. Er geht durch ({p}, {=pow(a,p)}). Wie groß ist a?"),
        S(["a<sup>{p}</sup> = {=pow(a,p)}.", "{=pow(a,p)} = {a}<sup>{p}</sup> ⇒ a = {x}."],
          ["a<sup>{p}</sup> = {=pow(a,p)}.", "{=pow(a,p)} = {a}<sup>{p}</sup> ⇒ a = {x}."],
          ["a<sup>{p}</sup> = {=pow(a,p)}.", "{=pow(a,p)} = {a}<sup>{p}</sup> ⇒ a = {x}."])),
      K({ a: { min: 2, max: 5 }, c: { min: 1, max: 6 }, x: "a * a + c", d1: "a * a", d2: "2 * a + c", d3: "a + c", d4: "a * a - c" },
        ["d4 > 0"],
        T("Şekilde y = {a}ˣ + c fonksiyonunun grafiği ve grafiğin yaklaştığı y = {c} yatay asimptotu gösterilmiştir. Buna göre f(2) kaçtır?",
          "The figure shows the graph of y = {a}ˣ + c and its horizontal asymptote y = {c}. What is f(2)?",
          "Die Abbildung zeigt den Graphen von y = {a}ˣ + c und seine waagerechte Asymptote y = {c}. Wie groß ist f(2)?"),
        S(["x çok küçüldükçe {a}ˣ sıfıra yaklaşır, grafik y = c doğrusuna yaklaşır: c = {c}.", "f(2) = {a}² + {c} = {x}."],
          ["As x gets very small, {a}ˣ approaches 0 and the graph approaches y = c: c = {c}.", "f(2) = {a}² + {c} = {x}."],
          ["Für sehr kleine x geht {a}ˣ gegen 0 und der Graph nähert sich y = c: c = {c}.", "f(2) = {a}² + {c} = {x}."])),
      K({ N0: { min: 100, max: 900 }, T: { min: 2, max: 6 }, m: { min: 2, max: 4 }, x: "N0 * pow(2, m)", d1: "N0 * 2 * m", d2: "N0 * pow(2, m - 1)", d3: "N0 + 2 * m * N0 / 2 + N0", d4: "N0 * pow(2, m + 1)" },
        ["N0 % 100 == 0", "d3 != x", "d1 != x"],
        T("Bir bakteri kültüründeki bakteri sayısı her {T} saatte bir ikiye katlanıyor. Şekildeki grafikte başlangıçta {N0} bakteri olduğu görülüyor. {=m*T} saat sonra kaç bakteri olur?",
          "The number of bacteria in a culture doubles every {T} hours. The graph shows {N0} bacteria at the start. How many bacteria are there after {=m*T} hours?",
          "Die Zahl der Bakterien in einer Kultur verdoppelt sich alle {T} Stunden. Der Graph zeigt anfangs {N0} Bakterien. Wie viele Bakterien sind es nach {=m*T} Stunden?"),
        S(["N(t) = {N0} · 2<sup>t / {T}</sup>.", "{=m*T} saat {m} katlanma süresidir: N = {N0} · 2<sup>{m}</sup> = {x}."],
          ["N(t) = {N0} · 2<sup>t / {T}</sup>.", "{=m*T} hours is {m} doubling times: N = {N0} · 2<sup>{m}</sup> = {x}."],
          ["N(t) = {N0} · 2<sup>t / {T}</sup>.", "{=m*T} Stunden sind {m} Verdopplungszeiten: N = {N0} · 2<sup>{m}</sup> = {x}."])),
    ],
  });

  // ---------- 3) Logaritma fonksiyonu grafiği ----------
  add({
    id: "mat-11-log-grafik", topic: "mat-logaritma", level: 2,
    ...K({ a: { min: 2, max: 9 }, x: "a", d1: "a * a", d2: "a * a / 2", d3: "2 * a", d4: "a + 1" },
      ["a != 2", "a != 4"],
      T("Şekilde y = logₐx fonksiyonunun grafiği verilmiştir. Grafik ({=a*a}, 2) noktasından geçtiğine göre a kaçtır?",
        "The figure shows the graph of y = logₐx. It passes through ({=a*a}, 2). What is a?",
        "Die Abbildung zeigt den Graphen von y = logₐx. Er geht durch ({=a*a}, 2). Wie groß ist a?"),
      S(["logₐ{=a*a} = 2 ⇒ a² = {=a*a}.", "a &gt; 0 olduğundan a = {x}."],
        ["logₐ{=a*a} = 2 ⇒ a² = {=a*a}.", "Since a &gt; 0, a = {x}."],
        ["logₐ{=a*a} = 2 ⇒ a² = {=a*a}.", "Wegen a &gt; 0 ist a = {x}."])),
    // Kurgular: noktadan taban, düşey asimptot, değer okuma, ters fonksiyonla nokta, ikinci noktanın ordinatı
    scenarios: [
      {},
      K({ h: { min: 1, max: 8 }, x: "h", d1: "h + 1", d2: "h - 1", d3: "2 * h", d4: "h + 2" },
        ["h >= 2"],
        T("Şekilde y = log₂(x − h) fonksiyonunun grafiği verilmiştir. Grafik x eksenini x = {=h+1} noktasında kestiğine göre grafiğin düşey asimptotu olan x = h doğrusunda h kaçtır?",
          "The figure shows the graph of y = log₂(x − h). It crosses the x-axis at x = {=h+1}. What is h, where x = h is the vertical asymptote?",
          "Die Abbildung zeigt den Graphen von y = log₂(x − h). Er schneidet die x-Achse bei x = {=h+1}. Wie groß ist h, wobei x = h die senkrechte Asymptote ist?"),
        S(["log₂(x − h) = 0 ⇒ x − h = 1.", "{=h+1} − h = 1 ⇒ h = {x}; x = {x} doğrusuna grafik yaklaşır ama değmez."],
          ["log₂(x − h) = 0 ⇒ x − h = 1.", "{=h+1} − h = 1 ⇒ h = {x}; the graph approaches x = {x} but never meets it."],
          ["log₂(x − h) = 0 ⇒ x − h = 1.", "{=h+1} − h = 1 ⇒ h = {x}; der Graph nähert sich x = {x}, erreicht sie aber nie."])),
      K({ n: { min: 2, max: 7 }, c: { min: 1, max: 5 }, x: "n + c", d1: "n", d2: "pow(2, n) + c", d3: "n * c", d4: "n + c + 1" },
        ["d3 != x"],
        T("Şekilde y = log₂x + {c} fonksiyonunun grafiği verilmiştir. Grafik üzerinde apsisi {=pow(2,n)} olan noktanın ordinatı kaçtır?",
          "The figure shows the graph of y = log₂x + {c}. What is the y-coordinate of the point on the graph with x-coordinate {=pow(2,n)}?",
          "Die Abbildung zeigt den Graphen von y = log₂x + {c}. Wie groß ist die y-Koordinate des Punktes mit der x-Koordinate {=pow(2,n)}?"),
        S(["log₂{=pow(2,n)} = {n}, çünkü 2<sup>{n}</sup> = {=pow(2,n)}.", "y = {n} + {c} = {x}."],
          ["log₂{=pow(2,n)} = {n}, because 2<sup>{n}</sup> = {=pow(2,n)}.", "y = {n} + {c} = {x}."],
          ["log₂{=pow(2,n)} = {n}, weil 2<sup>{n}</sup> = {=pow(2,n)}.", "y = {n} + {c} = {x}."])),
      K({ a: { min: 2, max: 5 }, w: { min: 2, max: 4 }, u: "pow(a, w)", x: "u", d1: "w", d2: "a * w", d3: "u + w", d4: "pow(w, a)" },
        ["d4 != x", "u <= 256"],
        T("Şekilde y = f(x) = logₐx fonksiyonunun grafiği verilmiştir ve grafik ({u}, {w}) noktasından geçiyor. f⁻¹({w}) kaçtır?",
          "The figure shows the graph of y = f(x) = logₐx, which passes through ({u}, {w}). What is f⁻¹({w})?",
          "Die Abbildung zeigt den Graphen von y = f(x) = logₐx, der durch ({u}, {w}) geht. Wie groß ist f⁻¹({w})?"),
        S(["f({u}) = {w} olduğundan f⁻¹({w}) = {u} olur.", "Kontrol: f⁻¹(x) = aˣ ve {a}<sup>{w}</sup> = {x}."],
          ["Since f({u}) = {w}, we get f⁻¹({w}) = {u}.", "Check: f⁻¹(x) = aˣ and {a}<sup>{w}</sup> = {x}."],
          ["Wegen f({u}) = {w} ist f⁻¹({w}) = {u}.", "Probe: f⁻¹(x) = aˣ und {a}<sup>{w}</sup> = {x}."])),
      K({ a: { min: 2, max: 6 }, n: { min: 2, max: 4 }, x: "n", d1: "pow(a, n)", d2: "n + 1", d3: "a * n", d4: "n * n" },
        ["pow(a, n) <= 1296", "d4 != x"],
        T("Şekildeki y = logₐx grafiği ({a}, 1) noktasından geçiyor. Grafik üzerinde apsisi {=pow(a,n)} olan noktanın ordinatı kaçtır?",
          "The graph of y = logₐx in the figure passes through ({a}, 1). What is the y-coordinate of the point on the graph with x-coordinate {=pow(a,n)}?",
          "Der abgebildete Graph von y = logₐx geht durch ({a}, 1). Wie groß ist die y-Koordinate des Punktes mit der x-Koordinate {=pow(a,n)}?"),
        S(["logₐ{a} = 1 ⇒ taban a = {a}.", "log<sub>{a}</sub>{=pow(a,n)} = {n}, çünkü {a}<sup>{n}</sup> = {=pow(a,n)}.", "Ordinat {x}."],
          ["logₐ{a} = 1 ⇒ the base is a = {a}.", "log<sub>{a}</sub>{=pow(a,n)} = {n}, because {a}<sup>{n}</sup> = {=pow(a,n)}.", "The y-coordinate is {x}."],
          ["logₐ{a} = 1 ⇒ die Basis ist a = {a}.", "log<sub>{a}</sub>{=pow(a,n)} = {n}, weil {a}<sup>{n}</sup> = {=pow(a,n)}.", "Die y-Koordinate ist {x}."])),
    ],
  });
})();
