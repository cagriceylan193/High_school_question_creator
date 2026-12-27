// MATEMATİK · 10. sınıf: mutlak değer grafikleri, V biçimli modeller ve ikinci derece denklemler (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-mutlak-cebir-uc.js tarama ve sayısal kök bulma ile bağımsız hesaplar.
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
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - (o.yad ? 12 : 11), y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "plot");
    const iz = (x, y) => s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.line(X(0), Y(y), X(x), Y(y), "dash"));
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri, iz };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const gir = (tr, en, de) => T(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen.");
  // tam sayılı eksen aralığı: y ekseni daima kutunun içinde kalır
  const grafik = (f, W, H, xmin, xmax, ymin, ymax, o) => { const s = f.svg(W, H); return { s, d: duzlem(f, s, Math.min(xmin, -1), Math.max(xmax, 1), ymin, ymax, o) }; };

  // ---------- 1) Mutlak değer: iki adım ----------
  const MZ = [
    // --- yamuk biçimli bölge ---
    K({ a: { min: 1, max: 6 }, d: { values: [2, 4, 6, 8] }, t: { min: 1, max: 5 }, b: "a + d", c: "d + 2 * t", x: "(c * c - d * d) / 2", d1: "c * c / 2", d2: "c * (c - d)", d3: "c * c - d * d", d4: "d * (c - d)" }, [],
      T("f(x) = |x − {a}| + |x − {b}| fonksiyonunun grafiği ile y = {c} doğrusu arasında kalan kapalı bölgenin alanı kaç birimkaredir?",
        "What is the area of the closed region between the graph of f(x) = |x − {a}| + |x − {b}| and the line y = {c}?",
        "Wie groß ist die Fläche des geschlossenen Gebiets zwischen dem Graphen von f(x) = |x − {a}| + |x − {b}| und der Geraden y = {c}?"),
      L3(["{a} ≤ x ≤ {b} aralığında f(x) = {d} olur; kolların eğimi −2 ve 2'dir.", "y = {c} doğrusu kolları x = {=(a+b-c)/2} ve x = {=(a+b+c)/2} noktalarında keser.", "Bölge yamuktur: ({d} + {c}) · ({c} − {d}) / 2 = {x}."],
        ["On {a} ≤ x ≤ {b} we have f(x) = {d}; the arms have slopes −2 and 2.", "The line y = {c} meets the arms at x = {=(a+b-c)/2} and x = {=(a+b+c)/2}.", "The region is a trapezium: ({d} + {c}) · ({c} − {d}) / 2 = {x}."],
        ["Für {a} ≤ x ≤ {b} ist f(x) = {d}; die Äste haben die Steigungen −2 und 2.", "y = {c} schneidet die Äste bei x = {=(a+b-c)/2} und x = {=(a+b+c)/2}.", "Trapez: ({d} + {c}) · ({c} − {d}) / 2 = {x}."]),
      { figure: (v, f) => {
        const lo = (v.a + v.b - v.c) / 2, hi = (v.a + v.b + v.c) / 2, fn = (x) => Math.abs(x - v.a) + Math.abs(x - v.b);
        const { s, d } = grafik(f, 320, 208, lo - 1, hi + 1.5, 0, v.c * 1.35, { h: 150, w: 230, x0: 44 });
        s.add(f.poly([d.P(lo, v.c), d.P(v.a, v.d), d.P(v.b, v.d), d.P(hi, v.c)], "liq"), d.egri(fn, lo - 0.8, hi + 0.8), f.line(d.X(lo - 0.8), d.Y(v.c), d.X(hi + 1.3), d.Y(v.c), "ln"));
        d.iz(v.a, v.d); d.iz(v.b, v.d);
        s.add(et(f, d.X(v.a), d.Y(0) + 12, String(v.a)), et(f, d.X(v.b), d.Y(0) + 12, String(v.b)), et(f, d.X((v.a + v.b) / 2), d.Y(v.c) - 9, "y = " + v.c));
        return s;
      } }),
    // --- parabol ile V: üçgen alanı ---
    K({ m: { min: 1, max: 6 }, e: { min: 1, max: 6 }, r: "m + e", n: "r * e", x: "r * r * r", d1: "2 * r * r * r", d2: "r * n", d3: "e * e * e", d4: "r * r" }, [],
      T("y = x² parabolü ile y = {if:m == 1||{m}}|x| + {n} fonksiyonunun grafiği A ve B noktalarında kesişiyor. O başlangıç noktası olmak üzere OAB üçgeninin alanı kaç birimkaredir?",
        "The parabola y = x² meets the graph of y = {if:m == 1||{m}}|x| + {n} at the points A and B. With O the origin, what is the area of triangle OAB?",
        "Die Parabel y = x² schneidet den Graphen von y = {if:m == 1||{m}}|x| + {n} in den Punkten A und B. O ist der Ursprung. Wie groß ist die Fläche des Dreiecks OAB?"),
      L3(["x ≥ 0 için x² = {if:m == 1||{m}}x + {n}; (x − {r})(x + {e}) = 0, pozitif kök {r}.", "Simetriden A(−{r}, {=r*r}) ve B({r}, {=r*r}).", "Alan = {=2*r} · {=r*r} / 2 = {x}."],
        ["For x ≥ 0: x² = {if:m == 1||{m}}x + {n}; (x − {r})(x + {e}) = 0, positive root {r}.", "By symmetry A(−{r}, {=r*r}) and B({r}, {=r*r}).", "Area = {=2*r} · {=r*r} / 2 = {x}."],
        ["Für x ≥ 0: x² = {if:m == 1||{m}}x + {n}; (x − {r})(x + {e}) = 0, positive Lösung {r}.", "Wegen der Symmetrie A(−{r}, {=r*r}) und B({r}, {=r*r}).", "Fläche = {=2*r} · {=r*r} / 2 = {x}."]),
      { figure: (v, f) => {
        const R = v.r, top = R * R, { s, d } = grafik(f, 320, 214, -R * 1.25, R * 1.25, 0, top * 1.3, { h: 160, w: 232, x0: 44 });
        const A = d.P(-R, top), B = d.P(R, top), O = d.P(0, 0);
        s.add(f.poly([O, A, B], "liq"), f.polyline([O, A, B, O], "thin"), d.egri((x) => x * x, -R * 1.12, R * 1.12), d.egri((x) => v.m * Math.abs(x) + v.n, -R * 1.12, R * 1.12, "ln"));
        nokta(f, s, A); nokta(f, s, B);
        s.add(et(f, A[0] - 8, A[1] + 4, "A", { a: "end" }), et(f, B[0] + 8, B[1] + 4, "B", { a: "start" }), et(f, O[0] + 8, O[1] + 12, "O", { a: "start" }));
        return s;
      } }),
    // --- |f(x)| = k dört kök ---
    K({ p: { min: 1, max: 6 }, r: { min: 2, max: 7 }, c: "p * p - r * r", x: "r * r - 1", d1: "r * r", d2: "abs(c) - 1", d3: "r * r + 1", d4: "2 * r - 1" }, ["c != 0"],
      T("|x² − {=2*p}x {if:c < 0|− {=0-c}|+ {c}}| = k denkleminin dört farklı gerçek kökü olmasını sağlayan kaç farklı tam sayı k vardır?",
        "For how many integers k does the equation |x² − {=2*p}x {if:c < 0|− {=0-c}|+ {c}}| = k have four distinct real roots?",
        "Für wie viele ganze Zahlen k hat die Gleichung |x² − {=2*p}x {if:c < 0|− {=0-c}|+ {c}}| = k vier verschiedene reelle Lösungen?"),
      L3(["f(x) = x² − {=2*p}x {if:c < 0|− {=0-c}|+ {c}} için tepe noktası ({p}, −{=r*r}).", "|f(x)| grafiğinde yansıyan tepenin yüksekliği {=r*r} olur.", "Dört kök için 0 &lt; k &lt; {=r*r}: {x} tam sayı."],
        ["f(x) = x² − {=2*p}x {if:c < 0|− {=0-c}|+ {c}} has vertex ({p}, −{=r*r}).", "In |f(x)| the reflected vertex has height {=r*r}.", "Four roots need 0 &lt; k &lt; {=r*r}: {x} integers."],
        ["f(x) = x² − {=2*p}x {if:c < 0|− {=0-c}|+ {c}} hat den Scheitel ({p}, −{=r*r}).", "Im Graphen von |f(x)| liegt der gespiegelte Scheitel in Höhe {=r*r}.", "Vier Lösungen für 0 &lt; k &lt; {=r*r}: {x} ganze Zahlen."]),
      { figure: (v, f) => {
        const fn = (x) => Math.abs(x * x - 2 * v.p * x + v.c), w = v.r * 1.55, top = v.r * v.r;
        const { s, d } = grafik(f, 320, 196, v.p - w, v.p + w, 0, top * 1.55, { h: 140, w: 232, x0: 44 });
        s.add(d.egri(fn, v.p - w * 0.97, v.p + w * 0.97), f.text(d.X(v.p + w) + 4, 20, "y = |f(x)|", { size: 11, a: "end", cls: "b" }));
        nokta(f, s, d.P(v.p - v.r, 0)); nokta(f, s, d.P(v.p + v.r, 0));
        return s;
      } }),
    // --- |x − a| − |x − b| ile doğru ---
    K({ a: { min: 1, max: 6 }, g: { min: 3, max: 9 }, e: { min: 1, max: 8 }, b: "a + g", c: "a + e", x: "a + b + c", d1: "2 * c", d2: "a + b - c", d3: "c + g", d4: "a + b" }, ["e < g"],
      T("f(x) = |x − {a}| − |x − {b}| fonksiyonunun grafiği ile y = x − {c} doğrusunun kesiştiği noktaların apsisleri toplamı kaçtır?",
        "What is the sum of the x-coordinates of the points where the graph of f(x) = |x − {a}| − |x − {b}| meets the line y = x − {c}?",
        "Wie groß ist die Summe der x-Koordinaten der Schnittpunkte des Graphen von f(x) = |x − {a}| − |x − {b}| mit der Geraden y = x − {c}?"),
      L3(["x &lt; {a} iken f = −{g}: x = {=c-g}.", "{a} ≤ x ≤ {b} iken f = 2x − {=a+b}: x = {=a+b-c}.", "x &gt; {b} iken f = {g}: x = {=c+g}. Toplam {x}."],
        ["For x &lt; {a}, f = −{g}: x = {=c-g}.", "For {a} ≤ x ≤ {b}, f = 2x − {=a+b}: x = {=a+b-c}.", "For x &gt; {b}, f = {g}: x = {=c+g}. Sum {x}."],
        ["Für x &lt; {a} ist f = −{g}: x = {=c-g}.", "Für {a} ≤ x ≤ {b} ist f = 2x − {=a+b}: x = {=a+b-c}.", "Für x &gt; {b} ist f = {g}: x = {=c+g}. Summe {x}."]),
      { figure: (v, f) => {
        const lo = v.c - v.g - 1.5, hi = v.c + v.g + 1.5, fn = (x) => Math.abs(x - v.a) - Math.abs(x - v.b);
        const { s, d } = grafik(f, 320, 232, lo, hi, -v.g * 1.7, v.g * 1.7, { h: 184, w: 232, x0: 44 });
        s.add(d.egri(fn, lo, hi), f.line(d.X(lo), d.Y(lo - v.c), d.X(hi), d.Y(hi - v.c), "ln"));
        s.add(f.line(d.X(v.a), d.Y(0), d.X(v.a), d.Y(-v.g), "dash"), f.line(d.X(v.b), d.Y(0), d.X(v.b), d.Y(v.g), "dash"));
        s.add(et(f, d.X(v.a), d.Y(0) - 8, String(v.a)), et(f, d.X(v.b), d.Y(0) + 12, String(v.b)));
        s.add(et(f, d.X(lo) + 4, d.Y(-v.g) + 16, "y = f(x)", { a: "start" }), et(f, d.X(hi), d.Y(hi - v.c) - 11, "y = x − " + v.c, { a: "end" }));
        return s;
      } }),
    // --- iç içe mutlak değer ---
    K({ a: { min: 1, max: 9 }, b: { min: 2, max: 9 }, x: "a + 2 * b", d1: "a + b", d2: "2 * b", d3: "a + 4 * b", d4: "b" }, [],
      T("||x − {a}| − {b}| = c denkleminin tam üç farklı gerçek kökü olduğuna göre bu köklerin en büyüğü kaçtır?",
        "The equation ||x − {a}| − {b}| = c has exactly three distinct real roots. What is the largest of them?",
        "Die Gleichung ||x − {a}| − {b}| = c hat genau drei verschiedene reelle Lösungen. Wie groß ist die größte?"),
      L3(["Grafik W biçimindedir; üç kök ancak c, ortadaki tepe yüksekliğine eşitken olur: c = {b}.", "|x − {a}| − {b} = {b} ise |x − {a}| = {=2*b}; en büyük kök {x}."],
        ["The graph is W-shaped; three roots occur only when c equals the middle peak height: c = {b}.", "|x − {a}| − {b} = {b} gives |x − {a}| = {=2*b}; the largest root is {x}."],
        ["Der Graph ist W-förmig; drei Lösungen gibt es nur, wenn c die Höhe der mittleren Spitze ist: c = {b}.", "Aus |x − {a}| − {b} = {b} folgt |x − {a}| = {=2*b}; größte Lösung {x}."]),
      { figure: (v, f) => {
        const lo = v.a - 2 * v.b - 1.5, hi = v.a + 2 * v.b + 1.5, fn = (x) => Math.abs(Math.abs(x - v.a) - v.b);
        const { s, d } = grafik(f, 320, 190, lo, hi, 0, v.b * 1.9, { h: 134, w: 232, x0: 44 });
        s.add(d.egri(fn, lo, v.a - v.b), d.egri(fn, v.a - v.b, v.a), d.egri(fn, v.a, v.a + v.b), d.egri(fn, v.a + v.b, hi));
        s.add(f.line(d.X(v.a), d.Y(0), d.X(v.a), d.Y(v.b), "dash"), et(f, d.X(v.a), d.Y(0) + 12, String(v.a)));
        s.add(f.text(d.X(hi) + 8, 18, "y = ||x − " + v.a + "| − " + v.b + "|", { size: 11, a: "end", cls: "b" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-mutlak-zor", topic: "mat-mutlak", level: 3, ...MZ[0], scenarios: [{}, ...MZ.slice(1)] });

  // ---------- 2) Açık uçlu: V biçimli modeller ----------
  const AC = [
    // --- vadi kesiti ---
    {
      vars: { j: { values: [0, 1] }, t: { min: 2, max: 8 }, e: { min: 1, max: 6 }, p: "if(j == 0, 3, 4)", q: "if(j == 0, 4, 3)", w: "q * t", hh: "p * t", c: "q * (t + e)" },
      where: [],
      text: gir("Bir vadinin kesiti h(x) = ({p}/{q}) · |x − {c}| fonksiyonuyla modelleniyor (x yatay konum, h vadi tabanından yükseklik; ikisi de metre).",
        "The cross-section of a valley is modelled by h(x) = ({p}/{q}) · |x − {c}| (x horizontal position, h height above the valley floor, both in metres).",
        "Der Querschnitt eines Tals wird durch h(x) = ({p}/{q}) · |x − {c}| beschrieben (x waagerechte Lage, h Höhe über der Talsohle, beides in Metern)."),
      figure: (v, f) => {
        const { s, d } = grafik(f, 320, 188, 0, 2 * v.c, 0, (v.p * v.c) / v.q * 1.25, { h: 132, w: 232, x0: 46, yad: "h (m)", xad: "x (m)" });
        const top = (v.p * v.c) / v.q;
        s.add(f.poly([d.P(0, top), d.P(v.c, 0), d.P(2 * v.c, top)], "liq"), f.polyline([d.P(0, top), d.P(v.c, 0), d.P(2 * v.c, top)], "plot"), et(f, d.X(v.c), d.Y(0) + 13, String(v.c)));
        return s;
      },
      parts: [
        say(2, "p * c / q", ["x = 0 noktasında yamacın yüksekliği kaç metredir?", "How high is the slope at x = 0 (in m)?", "Wie hoch liegt der Hang bei x = 0 (in m)?"], ["({p}/{q}) · {c} = {=p*c/q} m.", "({p}/{q}) · {c} = {=p*c/q} m.", "({p}/{q}) · {c} = {=p*c/q} m."]),
        say(2, "2 * w", ["Vadiye, tabandan {hh} m yükseklikte yatay bir köprü kurulacaktır. Köprü iki yamacı birleştirdiğine göre uzunluğu kaç metredir?", "A horizontal bridge is built {hh} m above the floor, joining the two slopes. How long is it in metres?", "Eine waagerechte Brücke {hh} m über der Sohle verbindet beide Hänge. Wie lang ist sie in Metern?"], ["({p}/{q}) · |x − {c}| = {hh} ise |x − {c}| = {w}; uzunluk {=2*w} m.", "({p}/{q}) · |x − {c}| = {hh} gives |x − {c}| = {w}; length {=2*w} m.", "({p}/{q}) · |x − {c}| = {hh} ergibt |x − {c}| = {w}; Länge {=2*w} m."]),
        say(2, "w * hh", ["Köprü ile yamaçların arasında kalan kesitin alanı kaç m²'dir?", "What is the area in m² of the cross-section between the bridge and the slopes?", "Wie groß ist in m² der Querschnitt zwischen Brücke und Hängen?"], ["{=2*w} · {hh} / 2 = {=w*hh} m².", "{=2*w} · {hh} / 2 = {=w*hh} m².", "{=2*w} · {hh} / 2 = {=w*hh} m²."]),
        say(2, "10 * t", ["Köprü düzeyinin altında kalan iki yamaç parçasının toplam uzunluğu kaç metredir?", "What is the total length in metres of the two slope pieces below the bridge?", "Wie lang sind die beiden Hangstücke unterhalb der Brücke zusammen (in m)?"], ["Bir parça: √({w}² + {hh}²) = {=5*t} m; toplam {=10*t} m.", "One piece: √({w}² + {hh}²) = {=5*t} m; together {=10*t} m.", "Ein Stück: √({w}² + {hh}²) = {=5*t} m; zusammen {=10*t} m."]),
        yazi(["Vadide su, köprü düzeyinin yarı yüksekliğine kadar doluyor. Mert \"Su kesitinin alanı, köprü altındaki kesitin yarısıdır\" diyor. Bu görüşü gerekçesiyle değerlendiriniz.", "Water fills the valley up to half the height of the bridge. Mert says the water cross-section is half of the cross-section under the bridge. Judge this with reasons.", "Das Wasser steht bis zur halben Höhe der Brücke. Mert sagt, der Wasserquerschnitt sei halb so groß wie der Querschnitt unter der Brücke. Beurteile das mit Begründung."],
          ["Yanlıştır. Su üçgeni köprü altındaki üçgene benzerdir ve benzerlik oranı 1/2'dir; alan oranı (1/2)² = 1/4 olur. Su kesiti {=w*hh/4:k} m²'dir, yarısı olan {=w*hh/2:k} m² değildir.", "False. The water triangle is similar to the triangle under the bridge with ratio 1/2, so the area ratio is (1/2)² = 1/4. The water cross-section is {=w*hh/4:k} m², not {=w*hh/2:k} m².", "Falsch. Das Wasserdreieck ist dem Dreieck unter der Brücke ähnlich mit Faktor 1/2, die Flächen stehen also im Verhältnis 1/4. Der Wasserquerschnitt ist {=w*hh/4:k} m², nicht {=w*hh/2:k} m²."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is wrong.", "Sagt, dass die Aussage falsch ist."], ["Benzerlik (ya da yeni genişlik ve yükseklik) kullanır.", "Uses similarity (or the new width and height).", "Nutzt Ähnlichkeit (oder neue Breite und Höhe)."], ["Alan oranını 1/4 bulur.", "Finds the area ratio 1/4.", "Bestimmt das Flächenverhältnis 1/4."]]),
      ],
    },
    // --- lazer ve ayna ---
    {
      vars: { u: { min: 2, max: 6 }, k: { min: 1, max: 6 }, p: "4 * u", w: "p + 4 * k", hv: { min: 1, max: 5 } },
      where: ["hv < u", "hv < k"],
      text: gir("Bir lazer ışını A noktasından çıkıp yerdeki aynada P noktasından yansıyarak B noktasına varıyor. Işının yerden yüksekliği y = (3/4) · |x − {p}| fonksiyonuyla verilir (0 ≤ x ≤ {w}, birim metre). A noktasının apsisi 0, B noktasının apsisi ise {w} olur.",
        "A laser beam starts at A, reflects off a floor mirror at P and reaches B. Its height is y = (3/4) · |x − {p}| (0 ≤ x ≤ {w}, in metres). A has x = 0 and B has x = {w}.",
        "Ein Laserstrahl startet in A, wird im Punkt P an einem Bodenspiegel reflektiert und erreicht B. Seine Höhe ist y = (3/4) · |x − {p}| (0 ≤ x ≤ {w}, in Metern). A hat x = 0, B hat x = {w}."),
      figure: (v, f) => {
        const top = 0.75 * Math.max(v.p, v.w - v.p), { s, d } = grafik(f, 320, 188, 0, v.w * 1.08, 0, top * 1.3, { h: 130, w: 232, x0: 46, yad: "y (m)", xad: "x (m)" });
        const A = d.P(0, 0.75 * v.p), P = d.P(v.p, 0), B = d.P(v.w, 0.75 * (v.w - v.p));
        s.add(f.line(d.X(0), d.Y(0) + 4, d.X(v.w), d.Y(0) + 4, "ln thick"), f.arrow(A[0], A[1], P[0], P[1], "plot", 8), f.arrow(P[0], P[1], B[0], B[1], "plot", 8), f.line(B[0], B[1], B[0], d.Y(0), "dash"));
        nokta(f, s, A); nokta(f, s, P); nokta(f, s, B);
        s.add(et(f, A[0] + 8, A[1] - 8, "A", { a: "start" }), et(f, P[0], P[1] + 18, "P(" + v.p + ", 0)"), et(f, B[0] - 6, B[1] - 8, "B", { a: "end" }), et(f, d.X(v.w), d.Y(0) + 18, String(v.w)));
        return s;
      },
      parts: [
        say(2, "3 * u + 3 * k", ["A ve B noktalarının yerden yüksekliklerinin toplamı kaç metredir?", "What is the sum of the heights of A and B (in m)?", "Wie groß ist die Summe der Höhen von A und B (in m)?"], ["A: (3/4) · {p} = {=3*u} m, B: (3/4) · {=w-p} = {=3*k} m; toplam {=3*u+3*k} m.", "A: (3/4) · {p} = {=3*u} m, B: (3/4) · {=w-p} = {=3*k} m; sum {=3*u+3*k} m.", "A: (3/4) · {p} = {=3*u} m, B: (3/4) · {=w-p} = {=3*k} m; Summe {=3*u+3*k} m."]),
        say(2, "5 * u + 5 * k", ["Işının A'dan B'ye aldığı yol kaç metredir?", "What distance does the beam travel from A to B (in m)?", "Welchen Weg legt der Strahl von A nach B zurück (in m)?"], ["AP = √({p}² + {=3*u}²) = {=5*u} m, PB = {=5*k} m; toplam {=5*u+5*k} m.", "AP = √({p}² + {=3*u}²) = {=5*u} m, PB = {=5*k} m; total {=5*u+5*k} m.", "AP = √({p}² + {=3*u}²) = {=5*u} m, PB = {=5*k} m; zusammen {=5*u+5*k} m."]),
        say(2, "2 * p", ["Işın, yerden {=3*hv} m yükseklikte iki farklı noktadan geçiyor. Bu noktaların apsisleri toplamı kaçtır?", "The beam passes through two points {=3*hv} m above the floor. What is the sum of their x-coordinates?", "Der Strahl geht durch zwei Punkte in {=3*hv} m Höhe. Wie groß ist die Summe ihrer x-Koordinaten?"], ["|x − {p}| = {=4*hv}: x = {=p-4*hv} ya da {=p+4*hv}; toplam {=2*p}.", "|x − {p}| = {=4*hv}: x = {=p-4*hv} or {=p+4*hv}; sum {=2*p}.", "|x − {p}| = {=4*hv}: x = {=p-4*hv} oder {=p+4*hv}; Summe {=2*p}."]),
        say(2, "p + 4", ["Ayna aynı kalıp A noktasının yüksekliği 3 m artırılırsa, ışının B'ye yine aynı noktadan ulaşması için aynada yansıdığı P noktasının apsisi kaç olmalıdır? (Işın yine (3/4) eğimle gider.)", "With the same mirror, A is raised by 3 m and the beam keeps slope 3/4. At which x-coordinate must it now hit the mirror?", "Bei gleichem Spiegel wird A um 3 m angehoben, die Steigung bleibt 3/4. Bei welcher x-Koordinate trifft der Strahl dann den Spiegel?"], ["Yeni yükseklik {=3*u+3} m; yatay uzaklık {=3*u+3} : (3/4) = {=p+4}.", "New height {=3*u+3} m; horizontal distance {=3*u+3} : (3/4) = {=p+4}.", "Neue Höhe {=3*u+3} m; waagerechter Abstand {=3*u+3} : (3/4) = {=p+4}."]),
        yazi(["Zeynep \"A'dan aynaya değip B'ye giden en kısa yol her zaman yansıma yoludur\" diyor. B noktasının aynaya göre simetriğini kullanarak bu görüşü açıklayınız.", "Zeynep says the shortest path from A to the mirror and on to B is always the reflection path. Explain this using the mirror image of B.", "Zeynep sagt, der kürzeste Weg von A über den Spiegel nach B sei immer der Reflexionsweg. Erkläre das mit dem Spiegelbild von B."],
          ["Görüş doğrudur. B'nin aynaya göre simetriği B' olsun; aynadaki her Q noktası için QB = QB'. Bu yüzden AQ + QB = AQ + QB' olur. Bu toplam, A, Q, B' doğrusalken (Q = P) en küçüktür ve {=5*u+5*k} m'dir.", "True. Let B' be the mirror image of B; for any point Q of the mirror, QB = QB', so AQ + QB = AQ + QB'. This is smallest when A, Q, B' are collinear (Q = P), namely {=5*u+5*k} m.", "Richtig. Sei B' das Spiegelbild von B; für jeden Spiegelpunkt Q gilt QB = QB', also AQ + QB = AQ + QB'. Das ist am kleinsten, wenn A, Q, B' auf einer Geraden liegen (Q = P): {=5*u+5*k} m."],
          [["B'nin simetriğini kullanır.", "Uses the mirror image of B.", "Nutzt das Spiegelbild von B."], ["QB = QB' eşitliğini yazar.", "Writes QB = QB'.", "Schreibt QB = QB'."], ["En kısa yolun doğru parçası olduğunu söyler.", "Says the shortest path is a straight segment.", "Sagt, dass der kürzeste Weg eine Strecke ist."]]),
      ],
    },
    // --- istasyona uzaklık ---
    {
      vars: { n: { min: 3, max: 12 }, D: "6 * n", r: { values: [3, 6, 9] }, m: { values: [1, 1.5] }, e: { values: [4, 6, 8, 10] } },
      where: ["D > r + 3"],
      text: gir("Sabit hızla giden bir aracın, düz yolun kenarındaki bir istasyona uzaklığı t dakika sonra d(t) = |{D} − {m} · t| kilometredir.",
        "A car moving at constant speed has distance d(t) = |{D} − {m} · t| kilometres to a station beside the straight road after t minutes.",
        "Ein mit konstanter Geschwindigkeit fahrendes Auto ist nach t Minuten d(t) = |{D} − {m} · t| Kilometer von einer Station an der geraden Straße entfernt."),
      figure: (v, f) => {
        const T0 = v.D / v.m, { s, d } = grafik(f, 320, 186, 0, 2.15 * T0, 0, v.D * 1.3, { h: 128, w: 216, x0: 60, yad: "d (km)", xad: L(f, "t (dk)", "t (min)", "t (min)") });
        s.add(d.egri((t) => Math.abs(v.D - v.m * t), 0, T0, "plot"), d.egri((t) => Math.abs(v.D - v.m * t), T0, 2 * T0, "plot"), et(f, d.X(0) - 8, d.Y(v.D), String(v.D), { a: "end" }));
        return s;
      },
      parts: [
        say(2, "D / m", ["Araç istasyonun yanından kaçıncı dakikada geçer?", "At which minute does the car pass the station?", "In welcher Minute fährt das Auto an der Station vorbei?"], ["{D} − {m}t = 0, t = {=D/m}.", "{D} − {m}t = 0, t = {=D/m}.", "{D} − {m}t = 0, t = {=D/m}."]),
        say(2, "m * e", ["İstasyonu geçtikten {e} dakika sonra araç istasyondan kaç km uzaktadır?", "How many km is the car from the station {e} minutes after passing it?", "Wie viele km ist das Auto {e} Minuten nach dem Vorbeifahren entfernt?"], ["t = {=D/m+e}: d = |{D} − {=D+m*e}| = {=m*e} km.", "t = {=D/m+e}: d = |{D} − {=D+m*e}| = {=m*e} km.", "t = {=D/m+e}: d = |{D} − {=D+m*e}| = {=m*e} km."]),
        say(2, "2 * r / m", ["Araç toplam kaç dakika boyunca istasyona en çok {r} km uzaklıktadır?", "For how many minutes is the car at most {r} km from the station?", "Wie viele Minuten lang ist das Auto höchstens {r} km entfernt?"], ["|{D} − {m}t| ≤ {r}: {=(D-r)/m} ≤ t ≤ {=(D+r)/m}; süre {=2*r/m} dakika.", "|{D} − {m}t| ≤ {r}: {=(D-r)/m} ≤ t ≤ {=(D+r)/m}; {=2*r/m} minutes.", "|{D} − {m}t| ≤ {r}: {=(D-r)/m} ≤ t ≤ {=(D+r)/m}; Dauer {=2*r/m} Minuten."]),
        say(2, "2 * D / m", ["Araç, başlangıçtaki uzaklığına (t = 0 anındakine) kaçıncı dakikada yeniden ulaşır?", "At which minute is the car again as far from the station as at t = 0?", "In welcher Minute ist das Auto wieder so weit entfernt wie bei t = 0?"], ["|{D} − {m}t| = {D} ise t = 0 ya da t = {=2*D/m}.", "|{D} − {m}t| = {D} gives t = 0 or t = {=2*D/m}.", "|{D} − {m}t| = {D} ergibt t = 0 oder t = {=2*D/m}."]),
        yazi(["Can \"{D} − {m}t negatif olduğunda d(t) de negatif olur, grafik eksenin altına iner\" diyor. Bu görüşü değerlendirip grafiğin neden V biçiminde olduğunu açıklayınız.", "Can says: when {D} − {m}t is negative, d(t) is negative too and the graph goes below the axis. Judge this and explain why the graph is V-shaped.", "Can sagt: Wenn {D} − {m}t negativ ist, ist auch d(t) negativ und der Graph läuft unter die Achse. Beurteile das und erkläre, warum der Graph V-förmig ist."],
          ["Yanlıştır. Mutlak değer negatif olmaz; uzaklık da negatif olamaz. {=D/m}. dakikadan önce d(t) = {D} − {m}t azalır, sonra d(t) = {m}t − {D} artar. Bu iki doğru parçası V biçimini oluşturur.", "False. An absolute value is never negative, nor is a distance. Before minute {=D/m}, d(t) = {D} − {m}t decreases; after it, d(t) = {m}t − {D} increases. These two rays form the V.", "Falsch. Ein Betrag ist nie negativ, eine Entfernung auch nicht. Vor Minute {=D/m} fällt d(t) = {D} − {m}t, danach steigt d(t) = {m}t − {D}. Die beiden Strahlen bilden das V."],
          [["Uzaklığın negatif olamayacağını söyler.", "Says a distance cannot be negative.", "Sagt, dass eine Entfernung nicht negativ ist."], ["İki aralık için kuralı yazar.", "Writes the rule on both intervals.", "Schreibt die Regel für beide Bereiche."], ["V biçimini azalan ve artan kolla açıklar.", "Explains the V by a falling and a rising arm.", "Erklärt das V durch fallenden und steigenden Ast."]]),
      ],
    },
    // --- çatı profili ---
    {
      vars: { t: { min: 10, max: 20 }, ev: { min: 25, max: 35 }, u: { min: 2, max: 8 }, z: { min: 3, max: 9 }, c: "4 * t", hh: "3 * t + ev" },
      where: ["u < t", "z < t"],
      text: gir("Bir çatının ön yüz profili y = {hh} − (3/4) · |x − {c}| fonksiyonuyla modelleniyor (0 ≤ x ≤ {=2*c}; x ve y desimetre, y yerden yükseklik). Profilin en üst noktası mahya, iki ucu saçaklardır.",
        "The front profile of a roof is modelled by y = {hh} − (3/4) · |x − {c}| (0 ≤ x ≤ {=2*c}; x and y in decimetres, y height above ground). The highest point is the ridge, the two ends are the eaves.",
        "Das Profil eines Daches wird durch y = {hh} − (3/4) · |x − {c}| beschrieben (0 ≤ x ≤ {=2*c}; x und y in Dezimetern, y Höhe über dem Boden). Der höchste Punkt ist der First, die Enden sind die Traufen."),
      figure: (v, f) => {
        const s = f.svg(320, 184), k = 220 / (2 * v.c), x0 = 50, yb = 158, ky = 120 / v.hh, X = (x) => x0 + x * k, Y = (y) => yb - y * ky, e = v.hh - 0.75 * v.c;
        s.add(f.poly([[X(0), Y(e)], [X(v.c), Y(v.hh)], [X(2 * v.c), Y(e)]], "liq"), f.polyline([[X(0), yb], [X(0), Y(e)], [X(v.c), Y(v.hh)], [X(2 * v.c), Y(e)], [X(2 * v.c), yb]], "ln"), f.line(20, yb, 300, yb, "ln thick"), f.line(X(v.c), Y(v.hh), X(v.c), yb, "dash"));
        s.add(f.dimH(X(0), X(2 * v.c), yb + 12, ""), et(f, X(v.c), yb + 26, 2 * v.c + " dm"), et(f, X(v.c) + 6, Y(v.hh) - 8, L(f, "mahya", "ridge", "First"), { a: "start" }), et(f, X(0) - 6, Y(e) - 4, L(f, "saçak", "eave", "Traufe"), { a: "end" }));
        return s;
      },
      parts: [
        say(2, "hh - 3 * t", ["Saçakların yerden yüksekliği kaç dm'dir?", "How high above ground are the eaves (in dm)?", "Wie hoch liegen die Traufen (in dm)?"], ["x = 0 için {hh} − (3/4) · {c} = {ev} dm.", "For x = 0: {hh} − (3/4) · {c} = {ev} dm.", "Für x = 0: {hh} − (3/4) · {c} = {ev} dm."]),
        say(2, "hh - 3 * u", ["Mahyadan yatayda {=4*u} dm uzaktaki noktada çatının yüksekliği kaç dm'dir?", "How high is the roof at a horizontal distance of {=4*u} dm from the ridge?", "Wie hoch ist das Dach in {=4*u} dm waagerechtem Abstand vom First?"], ["{hh} − (3/4) · {=4*u} = {=hh-3*u} dm.", "{hh} − (3/4) · {=4*u} = {=hh-3*u} dm.", "{hh} − (3/4) · {=4*u} = {=hh-3*u} dm."]),
        say(2, "8 * z", ["Çatı arasında yerden {=hh-3*z} dm yükseklikte yatay bir bağlantı kirişi yapılacaktır. Kirişin uzunluğu kaç dm olur?", "A horizontal tie beam is fitted under the roof {=hh-3*z} dm above ground. How long is it in dm?", "Ein waagerechter Zugbalken wird {=hh-3*z} dm über dem Boden eingebaut. Wie lang ist er in dm?"], ["{hh} − (3/4)|x − {c}| = {=hh-3*z} ise |x − {c}| = {=4*z}; uzunluk {=8*z} dm.", "{hh} − (3/4)|x − {c}| = {=hh-3*z} gives |x − {c}| = {=4*z}; length {=8*z} dm.", "{hh} − (3/4)|x − {c}| = {=hh-3*z} ergibt |x − {c}| = {=4*z}; Länge {=8*z} dm."]),
        say(2, "10 * t", ["İki eğik çatı yüzünün profildeki toplam uzunluğu kaç dm'dir?", "What is the total length in dm of the two sloping roof lines?", "Wie lang sind die beiden schrägen Dachlinien zusammen (in dm)?"], ["Bir kol: √({c}² + {=3*t}²) = {=5*t} dm; toplam {=10*t} dm.", "One side: √({c}² + {=3*t}²) = {=5*t} dm; total {=10*t} dm.", "Eine Seite: √({c}² + {=3*t}²) = {=5*t} dm; zusammen {=10*t} dm."]),
        yazi(["Mahya yüksekliği ve çatının genişliği aynı kalırken mutlak değerin katsayısı 3/4 yerine 1 alınsaydı saçaklar ve çatı arası nasıl değişirdi? Açıklayınız.", "If the ridge height and the width stayed the same but the coefficient 3/4 became 1, how would the eaves and the roof space change? Explain.", "Wie änderten sich Traufen und Dachraum, wenn bei gleicher Firsthöhe und Breite der Faktor 3/4 durch 1 ersetzt würde? Erkläre."],
          ["Eğim dikleşir. Saçak yüksekliği {hh} − {c} = {=hh-c} dm olur, yani saçaklar {=c-3*t} dm alçalır. Mahya aynı, taban genişliği aynı olduğundan çatı arasının kesit üçgeni yükselir ve alanı büyür.", "The roof gets steeper. The eave height becomes {hh} − {c} = {=hh-c} dm, so the eaves drop by {=c-3*t} dm. With the same ridge and width, the triangle of the roof space gets taller and larger.", "Das Dach wird steiler. Die Traufhöhe wird {hh} − {c} = {=hh-c} dm, die Traufen sinken also um {=c-3*t} dm. Bei gleichem First und gleicher Breite wird das Dachdreieck höher und größer."],
          [["Saçakların alçaldığını söyler.", "Says the eaves drop.", "Sagt, dass die Traufen sinken."], ["Yeni saçak yüksekliğini hesaplar.", "Computes the new eave height.", "Berechnet die neue Traufhöhe."], ["Çatı arası kesitinin büyüdüğünü açıklar.", "Explains that the roof space grows.", "Erklärt, dass der Dachraum wächst."]]),
      ],
    },
    // --- gelgit ---
    {
      vars: { A: { min: 6, max: 10 }, Tt: { values: [4, 6, 8] }, k: { values: [1, 2] } },
      where: ["Tt - 2 * k >= 0", "Tt + 2 * k <= 12", "A - Tt / 2 >= 2"],
      text: gir("Bir limandaki su derinliği, sabah saat 00.00'dan t saat sonra (0 ≤ t ≤ 12) h(t) = {A} − 0,5 · |t − {Tt}| metre ile modelleniyor.",
        "The water depth in a harbour t hours after midnight (0 ≤ t ≤ 12) is modelled by h(t) = {A} − 0.5 · |t − {Tt}| metres.",
        "Die Wassertiefe in einem Hafen t Stunden nach Mitternacht (0 ≤ t ≤ 12) wird durch h(t) = {A} − 0,5 · |t − {Tt}| Meter beschrieben."),
      figure: (v, f) => {
        const { s, d } = grafik(f, 320, 188, 0, 13, 0, v.A * 1.3, { h: 130, w: 232, x0: 46, yad: "h (m)", xad: L(f, "t (sa)", "t (h)", "t (h)") });
        const fn = (t) => v.A - 0.5 * Math.abs(t - v.Tt);
        s.add(d.egri(fn, 0, v.Tt), d.egri(fn, v.Tt, 12));
        d.iz(v.Tt, v.A);
        s.add(et(f, d.X(v.Tt), d.Y(0) + 13, String(v.Tt)), et(f, d.X(12), d.Y(0) + 13, "12"), et(f, d.X(0) - 8, d.Y(v.A), String(v.A), { a: "end" }));
        return s;
      },
      parts: [
        say(2, "A - Tt / 2", ["Gece yarısı (t = 0) su derinliği kaç metredir?", "How deep is the water at midnight (t = 0), in metres?", "Wie tief ist das Wasser um Mitternacht (t = 0) in Metern?"], ["{A} − 0,5 · {Tt} = {=A-Tt/2} m.", "{A} − 0.5 · {Tt} = {=A-Tt/2} m.", "{A} − 0,5 · {Tt} = {=A-Tt/2} m."]),
        say(2, "A - (12 - Tt) / 2", ["Saat 12.00'de su derinliği kaç metredir?", "How deep is the water at 12:00, in metres?", "Wie tief ist das Wasser um 12.00 Uhr in Metern?"], ["{A} − 0,5 · {=12-Tt} = {=A-(12-Tt)/2} m.", "{A} − 0.5 · {=12-Tt} = {=A-(12-Tt)/2} m.", "{A} − 0,5 · {=12-Tt} = {=A-(12-Tt)/2} m."]),
        say(2, "4 * k", ["Bir teknenin limana girebilmesi için derinliğin en az {=A-k} m olması gerekiyor. Tekne toplam kaç saat süresince girebilir?", "A boat needs a depth of at least {=A-k} m to enter. For how many hours in total can it enter?", "Ein Boot braucht mindestens {=A-k} m Tiefe. Wie viele Stunden kann es einlaufen?"], ["0,5 · |t − {Tt}| ≤ {k} ise |t − {Tt}| ≤ {=2*k}; süre {=4*k} saat.", "0.5 · |t − {Tt}| ≤ {k} gives |t − {Tt}| ≤ {=2*k}; {=4*k} hours.", "0,5 · |t − {Tt}| ≤ {k} ergibt |t − {Tt}| ≤ {=2*k}; {=4*k} Stunden."]),
        say(2, "Tt + 2 * k", ["Aynı tekne limandan en geç saat kaçta ayrılabilir? (Saati sayı olarak yazınız.)", "At what hour at the latest can this boat leave? (Give the hour as a number.)", "Um wie viel Uhr kann dieses Boot spätestens auslaufen? (Stunde als Zahl.)"], ["{=A-k} m sınırı t = {Tt} + {=2*k} = {=Tt+2*k} anında son kez sağlanır.", "The {=A-k} m limit holds for the last time at t = {Tt} + {=2*k} = {=Tt+2*k}.", "Die Grenze {=A-k} m gilt zuletzt bei t = {Tt} + {=2*k} = {=Tt+2*k}."]),
        yazi(["Aynı kural t = 48 saat için de kullanılırsa h(48) değeri ne olur? Bu sonuç modelin sınırları hakkında ne söyler? Açıklayınız.", "What would h(48) be if the same rule were used at t = 48? What does this say about the limits of the model? Explain.", "Welchen Wert hätte h(48), wenn man dieselbe Regel für t = 48 verwendete? Was sagt das über die Grenzen des Modells? Erkläre."],
          ["h(48) = {A} − 0,5 · {=48-Tt} = {=A-(48-Tt)/2} m olur. Derinlik negatif olamaz; gelgit ise yaklaşık aynı aralıklarla yükselip alçalır. Bu yüzden model yalnız verilen 0 ≤ t ≤ 12 aralığında anlamlıdır.", "h(48) = {A} − 0.5 · {=48-Tt} = {=A-(48-Tt)/2} m. A depth cannot be negative, and tides rise and fall periodically. So the model is meaningful only on 0 ≤ t ≤ 12.", "h(48) = {A} − 0,5 · {=48-Tt} = {=A-(48-Tt)/2} m. Eine Tiefe kann nicht negativ sein, und die Gezeiten wiederholen sich. Das Modell gilt also nur für 0 ≤ t ≤ 12."],
          [["h(48) değerini hesaplar.", "Computes h(48).", "Berechnet h(48)."], ["Negatif derinliğin anlamsız olduğunu söyler.", "Says a negative depth is meaningless.", "Sagt, dass eine negative Tiefe sinnlos ist."], ["Modelin geçerli olduğu aralığı belirtir.", "Names the interval where the model holds.", "Nennt den Gültigkeitsbereich."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-mutlak-model", topic: "mat-mutlak", level: 2, type: "yazili", ...AC[0], scenarios: [{}, ...AC.slice(1)] });

  // ---------- 3) İkinci derece: iki adım ----------
  const sayidogru = (f, s, x0, x1, y) => s.add(f.arrow(x0, y, x1, y, "ln", 8));
  const CZ = [
    // --- kökleri kaydırılmış denklem ---
    K({ s: { min: 5, max: 12 }, p: { min: 2, max: 20 }, k: { min: 2, max: 4 }, x: "p + k * s + k * k", d1: "p + k * k", d2: "p + k", d3: "p + k * s", d4: "s + 2 * k" }, ["s * s > 4 * p"],
      T("x² − {s}x + {p} = 0 denkleminin kökleri x₁ ve x₂'dir. Kökleri x₁ + {k} ve x₂ + {k} olan, baş katsayısı 1 olan ikinci derece denklemin sabit terimi kaçtır?",
        "The roots of x² − {s}x + {p} = 0 are x₁ and x₂. What is the constant term of the monic quadratic equation whose roots are x₁ + {k} and x₂ + {k}?",
        "Die Lösungen von x² − {s}x + {p} = 0 sind x₁ und x₂. Wie lautet das absolute Glied der normierten quadratischen Gleichung mit den Lösungen x₁ + {k} und x₂ + {k}?"),
      L3(["x₁ + x₂ = {s} ve x₁ · x₂ = {p}.", "Sabit terim (x₁ + {k})(x₂ + {k}) = x₁x₂ + {k}(x₁ + x₂) + {=k*k} = {x}."],
        ["x₁ + x₂ = {s} and x₁ · x₂ = {p}.", "Constant term (x₁ + {k})(x₂ + {k}) = x₁x₂ + {k}(x₁ + x₂) + {=k*k} = {x}."],
        ["x₁ + x₂ = {s} und x₁ · x₂ = {p}.", "Absolutes Glied (x₁ + {k})(x₂ + {k}) = x₁x₂ + {k}(x₁ + x₂) + {=k*k} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 96), sh = 34 + 6 * v.k;
        sayidogru(f, s, 14, 308, 58);
        [[60, "x₁"], [180, "x₂"]].forEach(([x, ad]) => { s.add(f.circle(x, 58, 3.5, "dot"), et(f, x, 76, ad), f.circle(x + sh, 58, 3.5, "obj"), et(f, x + sh, 76, ad + " + " + v.k), f.arrow(x, 42, x + sh, 42, "plot", 7), et(f, x + sh / 2, 30, "+" + v.k)); });
        return s;
      } }),
    // --- terslerin kareleri toplamı ---
    K({ s: { min: 3, max: 10 }, p: { values: [2, 3, 4, 5, 6] }, x: "(s * s - 2 * p) / (p * p)", d1: "s * s / (p * p)", d2: "(s * s - p) / (p * p)", d3: "(s * s - 2 * p) / p", d4: "(s * s + 2 * p) / (p * p)" }, ["s * s > 4 * p"],
      T("x² − {s}x + {p} = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre 1/x₁² + 1/x₂² toplamı kaçtır?",
        "If x₁ and x₂ are the roots of x² − {s}x + {p} = 0, what is 1/x₁² + 1/x₂²?",
        "x₁ und x₂ sind die Lösungen von x² − {s}x + {p} = 0. Wie groß ist 1/x₁² + 1/x₂²?"),
      L3(["1/x₁² + 1/x₂² = (x₁² + x₂²) / (x₁x₂)².", "x₁² + x₂² = {s}² − 2 · {p} = {=s*s-2*p}.", "Sonuç {=s*s-2*p} / {=p*p} = {=x:k}."],
        ["1/x₁² + 1/x₂² = (x₁² + x₂²) / (x₁x₂)².", "x₁² + x₂² = {s}² − 2 · {p} = {=s*s-2*p}.", "Result {=s*s-2*p} / {=p*p} = {=x:k}."],
        ["1/x₁² + 1/x₂² = (x₁² + x₂²) / (x₁x₂)².", "x₁² + x₂² = {s}² − 2 · {p} = {=s*s-2*p}.", "Ergebnis {=s*s-2*p} / {=p*p} = {=x:k}."]),
      { kesir: true, figure: (v, f) => {
        const disc = Math.sqrt(v.s * v.s - 4 * v.p), r1 = (v.s - disc) / 2, r2 = (v.s + disc) / 2, fn = (x) => x * x - v.s * x + v.p;
        const lo = -0.8, hi = v.s + 0.8, mn = fn(v.s / 2), mx = fn(lo);
        const { s, d } = grafik(f, 320, 190, lo, hi, mn * 1.25, mx * 1.15, { h: 150, w: 232, x0: 46 });
        s.add(d.egri(fn, lo, hi));
        nokta(f, s, d.P(r1, 0)); nokta(f, s, d.P(r2, 0));
        s.add(et(f, d.X(r1) - 4, d.Y(0) - 9, "x₁", { a: "end" }), et(f, d.X(r2) + 4, d.Y(0) - 9, "x₂", { a: "start" }));
        return s;
      } }),
    // --- kökler farkı ---
    K({ s: { min: 9, max: 22 }, g: { min: 1, max: 9 }, x: "(s * s - g * g) / 4", d1: "(s * s - g * g) / 2", d2: "(s - g) / 2", d3: "(s * s + g * g) / 4", d4: "s * s - g * g" }, ["(s - g) % 2 == 0", "g < s - 3"],
      T("x² − {s}x + m = 0 denkleminin iki gerçek kökü arasındaki fark {g} olarak veriliyor. Buna göre m kaçtır?",
        "The difference of the two real roots of x² − {s}x + m = 0 is {g}. What is m?",
        "Die Differenz der beiden reellen Lösungen von x² − {s}x + m = 0 ist {g}. Wie groß ist m?"),
      L3(["x₁ + x₂ = {s} ve x₂ − x₁ = {g} ise x₁ = {=(s-g)/2}, x₂ = {=(s+g)/2}.", "m = x₁ · x₂ = {=(s-g)/2} · {=(s+g)/2} = {x}."],
        ["x₁ + x₂ = {s} and x₂ − x₁ = {g} give x₁ = {=(s-g)/2}, x₂ = {=(s+g)/2}.", "m = x₁ · x₂ = {=(s-g)/2} · {=(s+g)/2} = {x}."],
        ["x₁ + x₂ = {s} und x₂ − x₁ = {g} ergeben x₁ = {=(s-g)/2}, x₂ = {=(s+g)/2}.", "m = x₁ · x₂ = {=(s-g)/2} · {=(s+g)/2} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 96), k = 240 / v.s, a = (v.s - v.g) / 2, b = (v.s + v.g) / 2, X = (t) => 36 + t * k;
        sayidogru(f, s, 16, 308, 58);
        s.add(f.line(X(0), 52, X(0), 64, "ln"), et(f, X(0), 76, "0"), f.circle(X(a), 58, 3.5, "dot"), f.circle(X(b), 58, 3.5, "dot"), et(f, X(a), 76, "x₁"), et(f, X(b), 76, "x₂"), f.dimH(X(a), X(b), 34, String(v.g)));
        return s;
      } }),
    // --- √x yerine koyma ---
    K({ r: { min: 1, max: 8 }, t: { min: 2, max: 9 }, x: "r * r + t * t", d1: "r + t", d2: "(r + t) * (r + t)", d3: "t * t", d4: "r * r * t * t" }, ["t > r"],
      T("x − {=r+t}√x + {=r*t} = 0 denklemini sağlayan x değerlerinin toplamı kaçtır?",
        "What is the sum of the values of x satisfying x − {=r+t}√x + {=r*t} = 0?",
        "Wie groß ist die Summe aller x mit x − {=r+t}√x + {=r*t} = 0?"),
      L3(["u = √x (u ≥ 0) denirse u² − {=r+t}u + {=r*t} = 0.", "u = {r} ya da u = {t}; x = {=r*r} ya da {=t*t}.", "Toplam {x}."],
        ["With u = √x (u ≥ 0): u² − {=r+t}u + {=r*t} = 0.", "u = {r} or u = {t}; x = {=r*r} or {=t*t}.", "Sum {x}."],
        ["Mit u = √x (u ≥ 0): u² − {=r+t}u + {=r*t} = 0.", "u = {r} oder u = {t}; x = {=r*r} oder {=t*t}.", "Summe {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 132), a = 84;
        kutu(f, s, 118, 8, a, a, "liq");
        s.add(f.text(160, 50, "x", { size: 15, cls: "b" }), f.dimH(118, 202, 112, "√x", true));
        return s;
      } }),
    // --- köklerden biri diğerinin k katı ---
    K({ k: { min: 2, max: 5 }, r: { min: 2, max: 9 }, S: "(k + 1) * r", x: "k * r * r", d1: "r * r", d2: "k * r", d3: "S * S / 4", d4: "(k + 1) * r * r" }, [],
      T("x² − {S}x + m = 0 denkleminin köklerinden biri diğerinin {k} katıdır. Buna göre m kaçtır?",
        "One root of x² − {S}x + m = 0 is {k} times the other. What is m?",
        "Eine Lösung von x² − {S}x + m = 0 ist das {k}-Fache der anderen. Wie groß ist m?"),
      L3(["Kökler a ve {k}a: a + {k}a = {S} ise a = {r}.", "Kökler {r} ve {=k*r}; m = {=k*r*r}."],
        ["Roots a and {k}a: a + {k}a = {S}, so a = {r}.", "Roots {r} and {=k*r}; m = {=k*r*r}."],
        ["Lösungen a und {k}a: a + {k}a = {S}, also a = {r}.", "Lösungen {r} und {=k*r}; m = {=k*r*r}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 126), w = 240 / (v.k + 1);
        kutu(f, s, 40, 16, w, 26, "liq2"); s.add(et(f, 40 + w / 2, 33, L(f, "x₁", "x₁", "x₁")), et(f, 20, 33, "x₁:"));
        for (let i = 0; i < v.k; i++) kutu(f, s, 40 + i * w, 54, w, 26, "liq");
        s.add(et(f, 20, 71, "x₂:"), f.dimH(40, 40 + v.k * w, 96, v.k + " " + L(f, "eş parça", "equal parts", "gleiche Teile"), true));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-cebir-zor-iki", topic: "mat-cebir", level: 3, ...CZ[0], scenarios: [{}, ...CZ.slice(1)] });
})();
