// MATEMATİK · 10. sınıf: mutlak değer (orta, açık uçlu) ve problem yargıları (#306).
// Her kalıpta 5 kurgu ve ayrı şekil. Metinler bu proje için özgündür; tools/solvers-matematik-10-mutlak-problem-yedi.js tarama ve benzetimle doğrular.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const nokta = (f, s, p) => s.add(f.circle(p[0], p[1], 3.5, "dot"));
  const tik = (f, s, x, y) => s.add(f.line(x, y - 5, x, y + 5, "ln"));
  // koordinat düzlemi: x ve y aralığı ayrı ölçekli, eksen adlarıyla
  const eksen = (f, s, o) => {
    const x0 = 44, y0 = 18, w = o.w || 240, h = o.h || 140;
    const X = (x) => x0 + ((x - o.x0) / (o.x1 - o.x0)) * w, Y = (y) => y0 + h - ((y - o.y0) / (o.y1 - o.y0)) * h;
    const ax = o.x0 <= 0 ? X(0) : x0, ay = o.y0 <= 0 ? Y(0) : y0 + h;
    s.add(f.arrow(x0 - 8, ay, x0 + w + 14, ay, "thin"), f.text(x0 + w + 16, ay - 10, o.xa || "x", { size: 11 }), f.arrow(ax, y0 + h + 8, ax, y0 - 8, "thin"), f.text(ax + 8, y0 - 6, o.ya || "y", { size: 11, a: "start", halo: true }));
    return { X, Y, ax, ay, P: (x, y) => [X(x), Y(y)] };
  };

  // ---------- 1) Mutlak değer: kurma gerektiren sorular ----------
  // parça parça doğrusal f grafikleri: x = −6, −3, 0, 3, 6 noktalarındaki değerler
  const BICIM = [[-4, 2, -2, 4, 0], [4, -2, 0, 4, -4], [0, 4, -4, 2, 2], [-2, 4, 2, -4, 0], [2, -4, 4, 0, -2], [4, 0, -4, 0, 4], [-4, 0, 4, -2, 2], [0, -4, 2, -2, 4], [2, 4, -2, -4, 4], [-4, 4, -4, 4, -4], [4, -4, 2, 4, -2], [-2, -4, 4, 2, -4], [0, 2, -4, 4, -2], [4, 2, -4, 0, 2]];
  const say = (p, hedef, x0) => {
    // f(x) = hedef kökleri (x ≥ x0); düğümler çift, hedef tek olduğundan her kök bir parça içindedir
    let n = 0;
    for (let i = 0; i < 4; i++) {
      const u = -6 + 3 * i;
      if (u < x0) continue;
      if ((p[i] - hedef) * (p[i + 1] - hedef) < 0) n++;
    }
    return n;
  };
  const kokList = [];
  BICIM.forEach((p) => [1, 3].forEach((k) => {
    const m = say(p, k, -6) + say(p, -k, -6), poz = say(p, k, 0), n = 2 * poz, ham = say(p, k, -6), x = m + n;
    if (!m || !n) return;
    const d = [];
    for (const u of [m + poz, ham + n, 2 * m, 2 * n, x + 2, x - 1, x + 1]) if (u > 0 && u !== x && !d.includes(u)) d.push(u);
    if (d.length >= 4) kokList.push({ p, k, m, n, x, d: d.slice(0, 4) });
  }));
  const sec = (fn) => `pick(i, ${kokList.map(fn).join(", ")})`;
  const kokVars = { i: { min: 1, max: kokList.length }, k: sec((r) => r.k), m: sec((r) => r.m), n: sec((r) => r.n), x: sec((r) => r.x), d1: sec((r) => r.d[0]), d2: sec((r) => r.d[1]), d3: sec((r) => r.d[2]), d4: sec((r) => r.d[3]) };
  [0, 1, 2, 3, 4].forEach((j) => { kokVars["y" + (j + 1)] = sec((r) => r.p[j]); });

  const MO = [
    // --- iç içe mutlak değerli eşitsizlik ---
    K({ a: { min: 2, max: 9 }, b: { min: 4, max: 9 }, c: { min: 2, max: 7 }, x: "4 * c + 2", d1: "2 * c + 1", d2: "2 * (b + c) + 1", d3: "4 * c - 2", d4: "4 * c" }, ["c < b"],
      T("Şekilde y = ||x − {a}| − {b}| fonksiyonunun grafiği ile y = {c} doğrusu verilmiştir. ||x − {a}| − {b}| ≤ {c} eşitsizliğini sağlayan kaç tam sayı x vardır?",
        "The figure shows the graph of y = ||x − {a}| − {b}| and the line y = {c}. How many integers x satisfy ||x − {a}| − {b}| ≤ {c}?",
        "Die Abbildung zeigt den Graphen von y = ||x − {a}| − {b}| und die Gerade y = {c}. Wie viele ganze Zahlen x erfüllen ||x − {a}| − {b}| ≤ {c}?"),
      L3(["İçteki mutlak değeri t = |x − {a}| ile gösterelim: |t − {b}| ≤ {c} ise {=b-c} ≤ t ≤ {=b+c}.", "{=b-c} ≤ |x − {a}| ≤ {=b+c} koşulu, {a} sayısının sağında ve solunda ayrı birer aralık verir.", "Her aralıkta {=2*c+1} tam sayı vardır; toplam 2 · {=2*c+1} = {x}."],
        ["Put t = |x − {a}|: |t − {b}| ≤ {c} gives {=b-c} ≤ t ≤ {=b+c}.", "{=b-c} ≤ |x − {a}| ≤ {=b+c} gives one interval on each side of {a}.", "Each holds {=2*c+1} integers; total 2 · {=2*c+1} = {x}."],
        ["Mit t = |x − {a}|: |t − {b}| ≤ {c} heißt {=b-c} ≤ t ≤ {=b+c}.", "{=b-c} ≤ |x − {a}| ≤ {=b+c} liefert je ein Intervall links und rechts von {a}.", "Jedes enthält {=2*c+1} ganze Zahlen; zusammen 2 · {=2*c+1} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 196), lo = v.a - v.b - v.c - 2, hi = v.a + v.b + v.c + 2, ym = v.b + 2;
        const d = eksen(f, s, { x0: Math.min(lo, -1), x1: hi, y0: 0, y1: ym, w: 226 }), F = (x) => Math.abs(Math.abs(x - v.a) - v.b);
        s.add(f.polyline([lo, v.a - v.b, v.a, v.a + v.b, hi].map((x) => d.P(x, F(x))), "plot"), f.line(d.X(lo), d.Y(v.c), d.X(hi), d.Y(v.c), "ln"));
        [v.a - v.b, v.a, v.a + v.b].forEach((x) => { tik(f, s, d.X(x), d.ay); s.add(et(f, d.X(x), d.ay + 17, eksi(x))); });
        s.add(f.line(d.X(v.a), d.Y(v.b), d.X(v.a), d.ay, "dash"), et(f, d.X(v.a) + 14, d.Y(v.b) - 6, String(v.b)), et(f, d.X(hi) + 5, d.Y(v.c), "y = " + v.c, { a: "start" }));
        return s;
      } }),
    // --- |f(x)| ile f(|x|) ---
    K(kokVars, [],
      T("Şekilde [−6, 6] aralığında tanımlı y = f(x) fonksiyonunun grafiği verilmiştir. |f(x)| = {k} denkleminin kök sayısı ile f(|x|) = {k} denkleminin kök sayısının toplamı kaçtır?",
        "The figure shows the graph of y = f(x) on [−6, 6]. What is the sum of the number of roots of |f(x)| = {k} and the number of roots of f(|x|) = {k}?",
        "Die Abbildung zeigt den Graphen von y = f(x) auf [−6, 6]. Wie groß ist die Summe aus der Anzahl der Lösungen von |f(x)| = {k} und der von f(|x|) = {k}?"),
      L3(["|f(x)| = {k} için y = {k} ve y = −{k} doğrularıyla kesişen noktalar sayılır: {m} kök.", "f(|x|) grafiği, f grafiğinin x ≥ 0 bölümü ile onun y eksenine göre yansımasıdır: {n} kök.", "Toplam {m} + {n} = {x}."],
        ["For |f(x)| = {k} count intersections with y = {k} and y = −{k}: {m} roots.", "The graph of f(|x|) is the part x ≥ 0 of f together with its mirror image: {n} roots.", "Sum {m} + {n} = {x}."],
        ["Für |f(x)| = {k} zählt man die Schnitte mit y = {k} und y = −{k}: {m} Lösungen.", "Der Graph von f(|x|) ist der Teil x ≥ 0 von f samt Spiegelbild: {n} Lösungen.", "Summe {m} + {n} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 204), u = 17, cx = 160, cy = 102, X = (x) => cx + x * u, Y = (y) => cy - y * u;
        for (let i = -6; i <= 6; i++) s.add(f.line(X(i), Y(-5), X(i), Y(5), "grid"));
        for (let j = -5; j <= 5; j++) s.add(f.line(X(-6), Y(j), X(6), Y(j), "grid"));
        s.add(f.arrow(X(-6) - 6, cy, X(6) + 16, cy, "thin"), f.text(X(6) + 18, cy - 10, "x", { size: 11 }), f.arrow(cx, Y(-5) + 6, cx, Y(5) - 10, "thin"), f.text(cx + 9, Y(5) - 9, "y", { size: 11, a: "start", halo: true }));
        const p = [v.y1, v.y2, v.y3, v.y4, v.y5];
        s.add(f.polyline(p.map((y, i) => [X(-6 + 3 * i), Y(y)]), "plot"));
        p.forEach((y, i) => nokta(f, s, [X(-6 + 3 * i), Y(y)]));
        s.add(et(f, X(-6), cy + 14, "−6"), et(f, X(6), cy + 14, "6"), et(f, cx - 9, Y(4), "4", { a: "end" }), et(f, cx - 9, Y(-4), "−4", { a: "end" }));
        return s;
      } }),
    // --- tolerans zinciri (ters soru) ---
    K({ n: { min: 3, max: 6 }, t: { min: 2, max: 6 }, s: { min: 1, max: 4 }, m: { min: 40, max: 80, step: 10 }, q: { min: 3, max: 6 }, B: "n * t + (n - 1) * s", x: "t", d1: "B / n", d2: "(B - n * s) / n", d3: "B - (n - 1) * s", d4: "(B - s) / n" }, ["B % n != 0", "B > n * s", "s < q"],
      T("Boyu x mm olan her levha |x − {m}| ≤ t, kalınlığı g mm olan her conta |g − {q}| ≤ {s} koşuluyla üretiliyor. {n} levha, aralarına birer conta konarak uç uca ekleniyor (şekil). Toplam boyun L mm alabileceği değerler, |L − {=n*m+(n-1)*q}| ≤ {B} koşulunu sağlayan sayıların tümü olduğuna göre t kaçtır?",
        "Each plate has length x mm with |x − {m}| ≤ t, each gasket thickness g mm with |g − {q}| ≤ {s}. {n} plates are joined end to end with one gasket between neighbours (figure). The possible total lengths L are exactly those with |L − {=n*m+(n-1)*q}| ≤ {B}. What is t?",
        "Jede Platte hat die Länge x mm mit |x − {m}| ≤ t, jede Dichtung die Dicke g mm mit |g − {q}| ≤ {s}. {n} Platten werden mit je einer Dichtung dazwischen aneinandergesetzt (Abbildung). Die möglichen Gesamtlängen L sind genau die mit |L − {=n*m+(n-1)*q}| ≤ {B}. Wie groß ist t?"),
      L3(["{n} levha arasında {=n-1} conta vardır.", "En büyük sapmaların toplamı: {n} · t + {=n-1} · {s} = {B}.", "t = ({B} − {=(n-1)*s}) / {n} = {x} mm."],
        ["{n} plates have {=n-1} gaskets between them.", "The largest deviations add up: {n} · t + {=n-1} · {s} = {B}.", "t = ({B} − {=(n-1)*s}) / {n} = {x} mm."],
        ["Zwischen {n} Platten liegen {=n-1} Dichtungen.", "Die größten Abweichungen addieren sich: {n} · t + {=n-1} · {s} = {B}.", "t = ({B} − {=(n-1)*s}) / {n} = {x} mm."]),
      { unit: "mm", kesir: true, figure: (v, f) => {
        const s = f.svg(320, 116), g = 10, w = (284 - (v.n - 1) * g) / v.n;
        for (let i = 0; i < v.n; i++) {
          const x = 18 + i * (w + g);
          s.add(f.rect(x, 44, w, 28, "liq"), f.rect(x, 44, w, 28, "ln"), et(f, x + w / 2, 58, v.m + " mm", { size: 10 }));
          if (i < v.n - 1) s.add(f.rect(x + w, 44, g, 28, "obj"), f.rect(x + w, 44, g, 28, "ln"));
        }
        s.add(f.dimH(18, 302, 26, "L"), et(f, 18 + w + g / 2, 96, L(f, "conta: ", "gasket: ", "Dichtung: ") + v.q + " mm", { a: "start" }), f.line(18 + w + g / 2, 74, 18 + w + g / 2 + 4, 88, "thin"));
        return s;
      } }),
    // --- |x − a| < |x − b| ve |x − p| ≤ r ---
    K({ a: { min: 2, max: 10 }, h: { min: 3, max: 8 }, o: { min: -3, max: 3 }, r: { min: 4, max: 8 }, b: "a + 2 * h", M: "a + h", p: "M + o", x: "M - p + r", d1: "M - p + r + 1", d2: "2 * r + 1", d3: "p + r - M", d4: "M - p + r - 1" }, ["abs(o) + 2 <= r", "p - r >= 0", "p != a", "p != b", "p != M"],
      T("Düz bir sahil yolunda A cankurtaran kulesi {a}. km'de, B kulesi {b}. km'de, P iskelesi ise {p}. km'dedir (şekil). Yolun x. km'sindeki bir noktanın A kulesine uzaklığı B kulesine uzaklığından küçük ve P iskelesine uzaklığı en çok {r} km'dir. Bu koşulları sağlayan kaç tam sayı x vardır?",
        "On a straight coast road lifeguard tower A is at km {a}, tower B at km {b} and pier P at km {p} (figure). A point at km x is closer to A than to B and at most {r} km from P. How many integers x satisfy this?",
        "An einer geraden Küstenstraße steht Turm A bei km {a}, Turm B bei km {b} und der Steg P bei km {p} (Abbildung). Ein Punkt bei km x liegt näher an A als an B und höchstens {r} km von P entfernt. Wie viele ganze Zahlen x erfüllen das?"),
      L3(["|x − {a}| < |x − {b}| ise x, orta noktanın solundadır: x < {M}.", "|x − {p}| ≤ {r} ise {=p-r} ≤ x ≤ {=p+r}.", "Ortak tam sayılar {=p-r}, …, {=M-1} olup {x} tanedir."],
        ["|x − {a}| < |x − {b}| means x is left of the midpoint: x < {M}.", "|x − {p}| ≤ {r} means {=p-r} ≤ x ≤ {=p+r}.", "The common integers are {=p-r}, …, {=M-1}: {x} of them."],
        ["|x − {a}| < |x − {b}| heißt, x liegt links der Mitte: x < {M}.", "|x − {p}| ≤ {r} heißt {=p-r} ≤ x ≤ {=p+r}.", "Gemeinsam sind {=p-r}, …, {=M-1}: {x} Zahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 100), lo = Math.min(v.a, v.p) - 2, hi = Math.max(v.b, v.p) + 2, X = (x) => 24 + ((x - lo) / (hi - lo)) * 272;
        s.add(f.line(12, 50, 308, 50, "ln thick"));
        [[v.a, "A", 26], [v.b, "B", 26], [v.p, "P", 82]].forEach(([p, ad, y]) => { nokta(f, s, [X(p), 50]); s.add(f.line(X(p), 50, X(p), y < 50 ? y + 10 : y - 16, "thin"), et(f, X(p), y, ad + ": " + p + " km")); });
        return s;
      } }),
    // --- V grafiği altındaki alan ---
    K({ a: { min: 2, max: 8 }, b: { min: 1, max: 5 }, e: { min: 2, max: 8 }, c: "a + e", x: "(a * (a + 2 * b) + e * (e + 2 * b)) / 2", d1: "c * (c + 2 * b) / 2", d2: "(a * a + e * e) / 2", d3: "a * a + e * e + b * c", d4: "a * (a + 2 * b) / 2 + b * e" }, ["(a + e) % 2 == 0", "a != e"],
      T("Şekilde y = |x − {a}| + {b} fonksiyonunun grafiği verilmiştir. Bu grafik, x ekseni, y ekseni ve x = {c} doğrusu arasında kalan taralı bölgenin alanı kaç birimkaredir?",
        "The figure shows the graph of y = |x − {a}| + {b}. What is the area of the shaded region bounded by the graph, the x-axis, the y-axis and the line x = {c}?",
        "Die Abbildung zeigt den Graphen von y = |x − {a}| + {b}. Wie groß ist die Fläche des markierten Gebiets zwischen Graph, x-Achse, y-Achse und der Geraden x = {c}?"),
      L3(["x = 0'da y = {=a+b}, x = {a} noktasında y = {b}, x = {c} noktasında y = {=e+b} olur.", "Bölge x = {a} doğrusuyla iki yamuğa ayrılır: {a} · ({=a+b} + {b}) / 2 = {=a*(a+2*b)/2:k} ve {e} · ({b} + {=e+b}) / 2 = {=e*(e+2*b)/2:k}.", "Toplam alan {x} birimkaredir."],
        ["At x = 0, y = {=a+b}; at x = {a}, y = {b}; at x = {c}, y = {=e+b}.", "The line x = {a} splits the region into two trapezoids: {=a*(a+2*b)/2:k} and {=e*(e+2*b)/2:k}.", "Total area {x} square units."],
        ["Bei x = 0 ist y = {=a+b}, bei x = {a} ist y = {b}, bei x = {c} ist y = {=e+b}.", "Die Gerade x = {a} teilt in zwei Trapeze: {=a*(a+2*b)/2:k} und {=e*(e+2*b)/2:k}.", "Gesamtfläche {x} Flächeneinheiten."]),
      { figure: (v, f) => {
        const s = f.svg(320, 196), ym = Math.max(v.a, v.e) + v.b + 1;
        const d = eksen(f, s, { x0: 0, x1: v.c + 1, y0: 0, y1: ym }), F = (x) => Math.abs(x - v.a) + v.b;
        s.add(f.poly([d.P(0, 0), d.P(0, F(0)), d.P(v.a, v.b), d.P(v.c, F(v.c)), d.P(v.c, 0)], "liq"), f.polyline([d.P(0, F(0)), d.P(v.a, v.b), d.P(v.c, F(v.c))], "plot"), f.line(d.X(v.c), d.Y(0), d.X(v.c), d.Y(F(v.c)), "ln"), f.line(d.X(v.a), d.Y(0), d.X(v.a), d.Y(v.b), "dash"));
        s.add(et(f, d.X(v.a), d.ay + 14, String(v.a)), et(f, d.X(v.c), d.ay + 14, String(v.c)), et(f, d.X(v.a), d.Y(v.b) - 11, "(" + v.a + ", " + v.b + ")"), et(f, d.X(0) - 8, d.Y(F(0)), String(v.a + v.b), { a: "end" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-mutlak-orta-yedi", topic: "mat-mutlak", level: 2, ...MO[0], scenarios: [{}, ...MO.slice(1)] });

  // ---------- 2) Açık uçlu: mutlak değerle modelleme ----------
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const son = (tr, en, de) => T(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen.");
  const tablo = (f, s, x, y, widths, rows) => s.add(f.table(x, y, widths, 26, rows));
  // altı ölçüm için sapma listesi (seçim i ile)
  const olcum = (vars, P) => { const o = { i: { min: 1, max: P.length }, ...vars }; for (let k = 0; k < 6; k++) o["u" + (k + 1)] = `m + pick(i, ${P.map((p) => p[k]).join(", ")})`; return o; };
  const tabloOlcum = (f, v, ad, birim) => {
    const s = f.svg(320, 76);
    tablo(f, s, 17, 8, [76, 35, 35, 35, 35, 35, 35], [[ad, "1", "2", "3", "4", "5", "6"], [birim, v.u1, v.u2, v.u3, v.u4, v.u5, v.u6].map(String)]);
    return s;
  };
  const SERA = [[0, 3, -5, 1, -2, 6], [-3, 2, 5, -6, 0, 1], [4, -4, 1, -1, 3, -5], [-2, -3, 6, 2, -6, 0], [5, 0, -1, -4, 2, 3], [-5, 4, 0, 6, -3, -1], [3, -2, -6, 0, 5, -4]];
  const SISE = [[4, -4, 2, -2, 6, -6], [3, -3, 9, -9, 3, -3], [8, -2, -6, 5, -5, 0], [10, -4, -6, 2, -2, 0], [5, 7, -8, -4, 1, -1], [12, -3, -9, 6, -6, 0]];

  const MM = [
    // --- termostat ---
    {
      vars: olcum({ m: { min: 18, max: 24 }, d: { values: [2, 4] }, up: { values: [1, 2] }, dn: { values: [1, 2] } }, SERA),
      where: [],
      text: son("Bir seranın ısıtıcısı, sıcaklık T °C olmak üzere |T − {m}| ≤ {d} koşulunu koruyacak biçimde ayarlanmıştır: T en küçük değerine inince ısıtıcı açılır, en büyük değerine çıkınca kapanır. Açıkken sıcaklık dakikada {up} °C artıyor, kapalıyken dakikada {dn} °C azalıyor. Tabloda, ısıtıcının devre dışı olduğu bir gün yapılan altı ölçüm vardır.",
        "A greenhouse heater keeps the temperature T °C within |T − {m}| ≤ {d}: it switches on when T falls to the smallest value and off when T reaches the largest. While on, the temperature rises {up} °C per minute; while off, it falls {dn} °C per minute. The table shows six readings taken on a day when the heater was disconnected.",
        "Die Heizung eines Gewächshauses hält die Temperatur T °C im Bereich |T − {m}| ≤ {d}: Sie schaltet beim kleinsten Wert ein und beim größten aus. Eingeschaltet steigt die Temperatur um {up} °C pro Minute, ausgeschaltet fällt sie um {dn} °C pro Minute. Die Tabelle zeigt sechs Messwerte eines Tages ohne Heizung."),
      figure: (v, f) => tabloOlcum(f, v, L(f, "Ölçüm", "Reading", "Messung"), "T (°C)"),
      parts: [
        num(2, "m - d", ["Isıtıcı hangi sıcaklıkta açılır (°C)?", "At what temperature does the heater switch on (°C)?", "Bei welcher Temperatur schaltet die Heizung ein (°C)?"], ["|T − {m}| ≤ {d} ise {=m-d} ≤ T ≤ {=m+d}; ısıtıcı {=m-d} °C'de açılır.", "{=m-d} ≤ T ≤ {=m+d}, so it switches on at {=m-d} °C.", "{=m-d} ≤ T ≤ {=m+d}, also Einschalten bei {=m-d} °C."]),
        num(2, "2 * d / up + 2 * d / dn", ["Isıtıcının açıldığı andan bir sonraki açılışına kadar kaç dakika geçer?", "How many minutes pass from one switch-on to the next?", "Wie viele Minuten vergehen von einem Einschalten bis zum nächsten?"], ["Sıcaklık {=2*d} °C yükselir ({=2*d/up} dk), sonra {=2*d} °C düşer ({=2*d/dn} dk); toplam {=2*d/up+2*d/dn} dk.", "It rises {=2*d} °C ({=2*d/up} min) and then falls {=2*d} °C ({=2*d/dn} min): {=2*d/up+2*d/dn} min.", "Sie steigt um {=2*d} °C ({=2*d/up} min) und fällt um {=2*d} °C ({=2*d/dn} min): {=2*d/up+2*d/dn} min."], { unit: "dk" }),
        num(2, "if(abs(u1 - m) > d, 1, 0) + if(abs(u2 - m) > d, 1, 0) + if(abs(u3 - m) > d, 1, 0) + if(abs(u4 - m) > d, 1, 0) + if(abs(u5 - m) > d, 1, 0) + if(abs(u6 - m) > d, 1, 0)", ["Tablodaki ölçümlerin kaçında koşul sağlanmamıştır?", "In how many of the readings is the condition not met?", "Bei wie vielen Messwerten ist die Bedingung nicht erfüllt?"], ["{=m-d} ile {=m+d} (sınırlar dâhil) dışında kalan ölçümler sayılır.", "Count the readings outside {=m-d} to {=m+d} (ends included).", "Man zählt die Werte außerhalb von {=m-d} bis {=m+d} (Grenzen eingeschlossen)."]),
        yazi(["İzin verilen sapma {d} °C yerine {=d/2} °C yapılırsa ısıtıcının açılıp kapanma sıklığı nasıl değişir? Gerekçesiyle açıklayınız.", "If the allowed deviation is {=d/2} °C instead of {d} °C, how does the switching frequency change? Justify.", "Wie ändert sich die Schalthäufigkeit, wenn die erlaubte Abweichung {=d/2} °C statt {d} °C beträgt? Begründe."],
          ["Sıcaklık aralığının genişliği yarıya iner: {=2*d} °C yerine {d} °C. Isınma ve soğuma hızları aynı olduğundan bir döngünün süresi {=2*d/up+2*d/dn} dakikadan {=d/up+d/dn} dakikaya iner; ısıtıcı aynı sürede 2 kat sık açılıp kapanır.", "The interval width halves from {=2*d} °C to {d} °C. With the same rates a cycle shrinks from {=2*d/up+2*d/dn} to {=d/up+d/dn} minutes, so the heater switches twice as often.", "Die Breite halbiert sich von {=2*d} °C auf {d} °C. Bei gleichen Raten sinkt die Zyklusdauer von {=2*d/up+2*d/dn} auf {=d/up+d/dn} Minuten; die Heizung schaltet doppelt so oft."],
          [["Aralık genişliğinin yarıya indiğini söyler.", "States that the width halves.", "Nennt die halbe Breite."], ["Döngü süresinin yarıya indiğini gösterir.", "Shows the cycle time halves.", "Zeigt die halbe Zyklusdauer."], ["Açılıp kapanmanın 2 kat sıklaştığı sonucuna varır.", "Concludes switching is twice as frequent.", "Folgert doppelt so häufiges Schalten."]]),
      ],
    },
    // --- durak yeri: parçalı yazım ---
    {
      vars: { a: { min: 1, max: 6 }, u: { min: 3, max: 9 }, p: { min: 12, max: 40 }, q: { min: 12, max: 40 }, b: "a + u" },
      where: ["abs(p - q) >= 4"],
      text: son("Düz bir yolda A mahallesi {a}. km'de, B mahallesi {b}. km'dedir; A'da {p}, B'de {q} öğrenci oturmaktadır (şekil). Yolun x. km'sine yapılacak servis durağına öğrencilerin yürüdüğü yolların toplamı f(x) = {p}|x − {a}| + {q}|x − {b}| fonksiyonu ile hesaplanır.",
        "On a straight road neighbourhood A is at km {a} and B at km {b}, with {p} students in A and {q} in B (figure). The total distance walked to a bus stop at km x is f(x) = {p}|x − {a}| + {q}|x − {b}|.",
        "An einer geraden Straße liegt Viertel A bei km {a} und B bei km {b}; in A wohnen {p}, in B {q} Schüler (Abbildung). Der gesamte Fußweg zu einer Haltestelle bei km x ist f(x) = {p}|x − {a}| + {q}|x − {b}|."),
      figure: (v, f) => {
        const s = f.svg(320, 110), X = (x) => 24 + ((x - v.a + 2) / (v.u + 4)) * 272;
        s.add(f.line(12, 62, 308, 62, "ln thick"));
        [[v.a, "A", v.p], [v.b, "B", v.q]].forEach(([p, ad, n]) => { nokta(f, s, [X(p), 62]); s.add(et(f, X(p), 22, ad), et(f, X(p), 40, n + L(f, " öğrenci", " students", " Schüler")), et(f, X(p), 84, p + " km")); });
        return s;
      },
      parts: [
        num(2, "q * u", ["Durak A mahallesinin olduğu yere yapılırsa toplam yol kaç km olur?", "What is the total distance if the stop is at neighbourhood A (km)?", "Wie groß ist der Gesamtweg, wenn die Haltestelle bei A liegt (km)?"], ["f({a}) = {q} · |{a} − {b}| = {q} · {u} = {=q*u} km.", "f({a}) = {q} · {u} = {=q*u} km.", "f({a}) = {q} · {u} = {=q*u} km."], { unit: "km" }),
        num(2, "p - q", ["{a} < x < {b} aralığında f(x) = mx + n biçiminde yazılırsa m kaçtır?", "On {a} < x < {b} write f(x) = mx + n. What is m?", "Für {a} < x < {b} schreibe f(x) = mx + n. Wie groß ist m?"], ["Bu aralıkta f(x) = {p}(x − {a}) + {q}({b} − x); x'in katsayısı {p} − {q} = {=p-q}.", "There f(x) = {p}(x − {a}) + {q}({b} − x), so m = {p} − {q} = {=p-q}.", "Dort f(x) = {p}(x − {a}) + {q}({b} − x), also m = {p} − {q} = {=p-q}."]),
        num(2, "min(p, q) * u", ["f(x) fonksiyonunun en küçük değeri kaçtır?", "What is the smallest value of f(x)?", "Wie groß ist der kleinste Wert von f(x)?"], ["f en küçük değerini uçlardan birinde alır: f({a}) = {=q*u}, f({b}) = {=p*u}; küçüğü {=min(p,q)*u}.", "The minimum is at an end: f({a}) = {=q*u}, f({b}) = {=p*u}; smaller {=min(p,q)*u}.", "Das Minimum liegt an einem Ende: f({a}) = {=q*u}, f({b}) = {=p*u}; kleiner {=min(p,q)*u}."], { unit: "km" }),
        yazi(["Durak hangi mahallede olmalıdır? Eğimin işaretinden yararlanarak gerekçelendiriniz. İki mahallede öğrenci sayıları eşit olsaydı cevabınız nasıl değişirdi?", "In which neighbourhood should the stop be? Justify with the sign of the slope. How would your answer change if the two numbers were equal?", "In welchem Viertel sollte die Haltestelle liegen? Begründe mit dem Vorzeichen der Steigung. Was wäre bei gleichen Schülerzahlen?"],
          ["Aralıkta eğim {p} − {q} = {=p-q} olduğundan f {if:p > q|artar|azalır}; en küçük değer {if:p > q|A|B} mahallesinde alınır, yani durak kalabalık olan mahalleye yapılmalıdır. Sayılar eşit olsaydı eğim 0 olur, A ile B arasındaki her nokta aynı en küçük toplamı verirdi.", "The slope {p} − {q} = {=p-q} means f {if:p > q|rises|falls}, so the minimum is at {if:p > q|A|B}, the more crowded one. With equal numbers the slope is 0 and every point between A and B gives the same minimum.", "Die Steigung {p} − {q} = {=p-q} zeigt, dass f {if:p > q|steigt|fällt}; Minimum bei {if:p > q|A|B}, dem volleren Viertel. Bei gleichen Zahlen ist die Steigung 0 und jeder Punkt zwischen A und B optimal."],
          [["Eğimin işaretini belirler.", "Determines the sign of the slope.", "Bestimmt das Vorzeichen."], ["Kalabalık mahalleyi seçer.", "Picks the more crowded place.", "Wählt das vollere Viertel."], ["Eşitlik durumunda tüm aralığın en iyi olduğunu söyler.", "Says the whole interval is optimal when equal.", "Nennt bei Gleichheit das ganze Intervall."]]),
      ],
    },
    // --- erken ve geç teslim cezası ---
    {
      vars: { t0: { values: [30, 40, 45, 60] }, e: { values: [2, 3, 4, 6] }, g: { values: [8, 12, 24] }, k: { min: 1, max: 3 }, W: "24 * k", z: { min: 3, max: 9 } },
      where: ["e != g", "W % e == 0", "W % g == 0", "W / e < t0", "z < t0"],
      text: son("Bir kurye şirketi, siparişi tam {t0}. dakikada teslim etmeyi hedefliyor. t. dakikada yapılan teslimde, erken gelinen her dakika için {e} TL, geç kalınan her dakika için {g} TL ceza kesiliyor (şekil).",
        "A courier company aims to deliver exactly at minute {t0}. For a delivery at minute t it pays {e} TL for each minute early and {g} TL for each minute late (figure).",
        "Ein Kurierdienst will genau in Minute {t0} liefern. Bei Lieferung in Minute t kostet jede Minute zu früh {e} TL, jede Minute zu spät {g} TL (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 190), H = v.W * 1.2, x0 = v.t0 - H / v.e, x1 = v.t0 + H / v.g;
        const d = eksen(f, s, { x0, x1, y0: 0, y1: H * 1.05, xa: "t (dk)", ya: L(f, "ceza (TL)", "fine (TL)", "Strafe (TL)") });
        s.add(f.polyline([d.P(x0, v.e * (v.t0 - x0)), d.P(v.t0, 0), d.P(x1, v.g * (x1 - v.t0))], "plot"));
        tik(f, s, d.X(v.t0), d.ay);
        s.add(et(f, d.X(v.t0), d.ay + 17, String(v.t0)), et(f, d.X(x0) + 24, d.Y(v.W * 0.55), e2(v.e, f)), et(f, d.X(x1) - 4, d.Y(v.W * 0.55), e2(v.g, f), { a: "start" }));
        return s;
      },
      parts: [
        num(2, "e * z", ["Kurye {=t0-z}. dakikada teslim ederse kaç TL ceza öder?", "What is the fine for delivering at minute {=t0-z} (TL)?", "Wie hoch ist die Strafe bei Lieferung in Minute {=t0-z} (TL)?"], ["{z} dakika erken: {e} · {z} = {=e*z} TL.", "{z} minutes early: {e} · {z} = {=e*z} TL.", "{z} Minuten zu früh: {e} · {z} = {=e*z} TL."], { unit: "TL" }),
        num(2, "g * z", ["Kurye {=t0+z}. dakikada teslim ederse kaç TL ceza öder?", "What is the fine for delivering at minute {=t0+z} (TL)?", "Wie hoch ist die Strafe bei Lieferung in Minute {=t0+z} (TL)?"], ["{z} dakika geç: {g} · {z} = {=g*z} TL.", "{z} minutes late: {g} · {z} = {=g*z} TL.", "{z} Minuten zu spät: {g} · {z} = {=g*z} TL."], { unit: "TL" }),
        num(3, "W / e + W / g", ["Cezanın en çok {W} TL olduğu teslim zamanları bir aralık oluşturur. Bu aralığın uzunluğu kaç dakikadır?", "The delivery times with a fine of at most {W} TL form an interval. How long is it (minutes)?", "Die Lieferzeiten mit höchstens {W} TL Strafe bilden ein Intervall. Wie lang ist es (Minuten)?"], ["Erken yönde {W} / {e} = {=W/e} dk, geç yönde {W} / {g} = {=W/g} dk; uzunluk {=W/e+W/g} dk.", "Early side {W} / {e} = {=W/e} min, late side {W} / {g} = {=W/g} min; length {=W/e+W/g} min.", "Früh {W} / {e} = {=W/e} min, spät {W} / {g} = {=W/g} min; Länge {=W/e+W/g} min."], { unit: "dk" }),
        yazi(["Bir çalışan, cezanın c bir sayı olmak üzere C(t) = c · |t − {t0}| biçiminde yazılabileceğini söylüyor. Bu doğru mu? Gerekçelendiriniz ve cezayı parçalı biçimde yazınız.", "A clerk says the fine can be written as C(t) = c · |t − {t0}| for some number c. Is that right? Justify and write the fine piecewise.", "Jemand sagt, die Strafe lasse sich als C(t) = c · |t − {t0}| mit einer Zahl c schreiben. Stimmt das? Begründe und schreibe die Strafe abschnittsweise."],
          ["Yanlıştır. c · |t − {t0}| fonksiyonu {t0} noktasının iki yanında aynı hızla artar; burada erken gelmede dakikada {e} TL, geç kalmada {g} TL artmaktadır. Ceza: t < {t0} için C(t) = {e}({t0} − t), t ≥ {t0} için C(t) = {g}(t − {t0}).", "No. c · |t − {t0}| grows equally fast on both sides of {t0}, but here it grows by {e} TL per minute early and {g} TL late. Fine: {e}({t0} − t) for t < {t0}, {g}(t − {t0}) for t ≥ {t0}.", "Nein. c · |t − {t0}| wächst auf beiden Seiten gleich schnell, hier aber um {e} TL (früh) bzw. {g} TL (spät) je Minute. Strafe: {e}({t0} − t) für t < {t0}, {g}(t − {t0}) für t ≥ {t0}."],
          [["İki yandaki artış hızlarının farklı olduğunu belirtir.", "Notes the different rates.", "Nennt die verschiedenen Raten."], ["c · |t − {t0}| biçiminin simetrik olduğunu söyler.", "Says c · |t − {t0}| is symmetric.", "Nennt die Symmetrie."], ["Parçalı yazımı doğru verir.", "Gives the correct piecewise form.", "Schreibt die Abschnitte richtig."]]),
      ],
    },
    // --- ölçüm hatası: kare levha ---
    {
      vars: { s: { values: [10, 12, 15, 18, 20] }, e: { min: 2, max: 4 } },
      where: [],
      text: son("Bir kare levhanın kenarı x cm olup üretimde |x − {s}| ≤ {e} koşulunu sağlamaktadır (şekil).",
        "The side x cm of a square plate satisfies |x − {s}| ≤ {e} in production (figure).",
        "Für die Seite x cm einer quadratischen Platte gilt in der Fertigung |x − {s}| ≤ {e} (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 190), m = 126 / (v.s + v.e), big = (v.s + v.e) * m, sm = (v.s - v.e) * m, mid = v.s * m, x0 = 90, y0 = 28;
        s.add(f.rect(x0, y0 + big - sm, sm, sm, "liq"), f.rect(x0, y0 + big - sm, sm, sm, "ln"), f.polyline([[x0, y0], [x0 + big, y0], [x0 + big, y0 + big]], "dash"), f.line(x0, y0, x0, y0 + big - sm, "dash"), f.line(x0 + sm, y0 + big, x0 + big, y0 + big, "dash"));
        s.add(f.rect(x0, y0 + big - mid, mid, mid, "ln"));
        s.add(f.dimH(x0, x0 + mid, y0 + big + 16, v.s + " cm", true), et(f, x0 + big + 10, y0 + 6, L(f, "en büyük", "largest", "größte"), { a: "start" }), et(f, x0 - 8, y0 + big - sm + 4, L(f, "en küçük", "smallest", "kleinste"), { a: "end" }));
        return s;
      },
      parts: [
        num(2, "4 * (s + e)", ["Levhanın çevresi en çok kaç cm olabilir?", "What is the largest possible perimeter (cm)?", "Wie groß kann der Umfang höchstens sein (cm)?"], ["x ≤ {=s+e}; çevre en çok 4 · {=s+e} = {=4*(s+e)} cm.", "x ≤ {=s+e}; perimeter at most 4 · {=s+e} = {=4*(s+e)} cm.", "x ≤ {=s+e}; Umfang höchstens 4 · {=s+e} = {=4*(s+e)} cm."], { unit: "cm" }),
        num(2, "(s + e) * (s + e) - (s - e) * (s - e)", ["Alanın en büyük ve en küçük değerleri arasındaki fark kaç cm²'dir?", "What is the difference between the largest and smallest area (cm²)?", "Wie groß ist die Differenz zwischen größter und kleinster Fläche (cm²)?"], ["({=s+e})² − ({=s-e})² = {=(s+e)*(s+e)} − {=(s-e)*(s-e)} = {=4*s*e} cm².", "({=s+e})² − ({=s-e})² = {=4*s*e} cm².", "({=s+e})² − ({=s-e})² = {=4*s*e} cm²."], { unit: "cm²" }),
        num(3, "((s + e) * (s + e) + (s - e) * (s - e)) / 2", ["Olabilecek alanlar A olmak üzere |A − c| ≤ h biçiminde yazılırsa c kaçtır?", "The possible areas A can be written as |A − c| ≤ h. What is c?", "Die möglichen Flächen A schreibt man als |A − c| ≤ h. Wie groß ist c?"], ["c aralığın orta noktasıdır: ({=(s-e)*(s-e)} + {=(s+e)*(s+e)}) / 2 = {=s*s+e*e}.", "c is the midpoint: ({=(s-e)*(s-e)} + {=(s+e)*(s+e)}) / 2 = {=s*s+e*e}.", "c ist die Mitte: ({=(s-e)*(s-e)} + {=(s+e)*(s+e)}) / 2 = {=s*s+e*e}."]),
        yazi(["c sayısı neden {=s*s} değildir? Alanın kenardaki hataya göre nasıl değiştiğini kullanarak açıklayınız.", "Why is c not {=s*s}? Explain using how the area changes with the error in the side.", "Warum ist c nicht {=s*s}? Erkläre mit der Änderung der Fläche."],
          ["Kenar {e} cm büyürse alan {=s*s} sayısından {=2*s*e+e*e} cm² fazla olur; {e} cm küçülürse yalnız {=2*s*e-e*e} cm² az olur. Artış azalıştan büyük olduğundan aralık {=s*s} çevresinde simetrik değildir; orta nokta {=s*s+e*e} olur.", "Enlarging the side by {e} cm adds {=2*s*e+e*e} cm², shrinking it by {e} cm removes only {=2*s*e-e*e} cm². The interval is not symmetric about {=s*s}; its midpoint is {=s*s+e*e}.", "Eine um {e} cm längere Seite bringt {=2*s*e+e*e} cm² dazu, eine kürzere nimmt nur {=2*s*e-e*e} cm² weg. Das Intervall ist nicht symmetrisch zu {=s*s}; die Mitte ist {=s*s+e*e}."],
          [["Kenar büyüyünce alan artışını hesaplar.", "Computes the increase.", "Berechnet die Zunahme."], ["Kenar küçülünce alan azalışını hesaplar.", "Computes the decrease.", "Berechnet die Abnahme."], ["Simetrik olmadığı sonucunu yazar.", "Concludes it is not symmetric.", "Folgert die Unsymmetrie."]]),
      ],
    },
    // --- dolum makinesi ---
    {
      vars: olcum({ m: { values: [250, 330, 500, 750, 1000] }, t: { values: [4, 5, 7] } }, SISE),
      where: [],
      text: son("Bir dolum makinesi şişelere {m} mL su dolduracak biçimde ayarlanmıştır. Dolum miktarı x mL olan şişe |x − {m}| ≤ {t} koşulunu sağlıyorsa kabul ediliyor. Tabloda arka arkaya doldurulan altı şişenin ölçümleri vardır.",
        "A filling machine is set to fill {m} mL per bottle. A bottle with x mL is accepted if |x − {m}| ≤ {t}. The table shows six bottles filled in a row.",
        "Eine Abfüllmaschine ist auf {m} mL je Flasche eingestellt. Eine Flasche mit x mL wird angenommen, wenn |x − {m}| ≤ {t} gilt. Die Tabelle zeigt sechs nacheinander gefüllte Flaschen."),
      figure: (v, f) => tabloOlcum(f, v, L(f, "Şişe", "Bottle", "Flasche"), "x (mL)"),
      parts: [
        num(2, "if(abs(u1 - m) <= t, 1, 0) + if(abs(u2 - m) <= t, 1, 0) + if(abs(u3 - m) <= t, 1, 0) + if(abs(u4 - m) <= t, 1, 0) + if(abs(u5 - m) <= t, 1, 0) + if(abs(u6 - m) <= t, 1, 0)", ["Altı şişenin kaç tanesi kabul edilir?", "How many of the six bottles are accepted?", "Wie viele der sechs Flaschen werden angenommen?"], ["Ölçümü {=m-t} ile {=m+t} arasında (sınırlar dâhil) olan şişeler sayılır.", "Count bottles from {=m-t} to {=m+t} mL (ends included).", "Man zählt die Flaschen von {=m-t} bis {=m+t} mL (Grenzen eingeschlossen)."]),
        num(2, "(abs(u1 - m) + abs(u2 - m) + abs(u3 - m) + abs(u4 - m) + abs(u5 - m) + abs(u6 - m)) / 6", ["Ölçümlerin {m} mL'den uzaklıklarının (mutlak sapmaların) ortalaması kaç mL'dir?", "What is the mean of the absolute deviations from {m} mL (mL)?", "Wie groß ist der Mittelwert der absoluten Abweichungen von {m} mL (mL)?"], ["Her şişe için |x − {m}| bulunur, toplanıp 6 sayısına bölünür.", "Find |x − {m}| for each bottle, add them and divide by 6.", "Man bildet |x − {m}| je Flasche, addiert und teilt durch 6."], { unit: "mL", kesir: true }),
        num(2, "max(abs(u1 - m), max(abs(u2 - m), max(abs(u3 - m), max(abs(u4 - m), max(abs(u5 - m), abs(u6 - m))))))", ["|x − {m}| ≤ k koşulunun altı şişeyi de kabul etmesi için k en az kaç olmalıdır?", "What is the smallest k such that |x − {m}| ≤ k accepts all six bottles?", "Wie groß muss k mindestens sein, damit |x − {m}| ≤ k alle sechs annimmt?"], ["k, hedeften en uzak ölçümün uzaklığı olmalıdır.", "k equals the largest distance from the target.", "k ist die größte Abweichung vom Sollwert."], { unit: "mL" }),
        yazi(["Bir teknisyen \"Altı ölçümün ortalaması {=(u1+u2+u3+u4+u5+u6)/6} mL olduğuna göre makine hatasız çalışıyor.\" diyor. Bu çıkarımı mutlak sapma ile değerlendiriniz.", "A technician says: \"The mean of the six readings is {=(u1+u2+u3+u4+u5+u6)/6} mL, so the machine works without error.\" Judge this using absolute deviations.", "Jemand sagt: \"Der Mittelwert der sechs Werte ist {=(u1+u2+u3+u4+u5+u6)/6} mL, also arbeitet die Maschine fehlerfrei.\" Beurteile mit den absoluten Abweichungen."],
          ["Çıkarım yanlıştır. Artı ve eksi sapmalar toplanınca birbirini götürür; ortalama {m} mL çıkar. Mutlak sapmaların ortalaması {=(abs(u1-m)+abs(u2-m)+abs(u3-m)+abs(u4-m)+abs(u5-m)+abs(u6-m))/6:k} mL olup dolum miktarı hedef çevresinde dağılmaktadır.", "The inference is wrong: positive and negative deviations cancel in the mean. The mean absolute deviation is {=(abs(u1-m)+abs(u2-m)+abs(u3-m)+abs(u4-m)+abs(u5-m)+abs(u6-m))/6:k} mL, so the fills scatter around the target.", "Der Schluss ist falsch: Positive und negative Abweichungen heben sich auf. Die mittlere absolute Abweichung ist {=(abs(u1-m)+abs(u2-m)+abs(u3-m)+abs(u4-m)+abs(u5-m)+abs(u6-m))/6:k} mL; die Mengen streuen um den Sollwert."],
          [["Artı ve eksi sapmaların birbirini götürdüğünü söyler.", "Says deviations cancel.", "Nennt das Aufheben."], ["Mutlak sapma değerini kullanır.", "Uses the absolute deviation.", "Nutzt die absolute Abweichung."], ["Çıkarımın yanlış olduğu sonucuna varır.", "Concludes the inference is wrong.", "Folgert, dass der Schluss falsch ist."]]),
      ],
    },
  ];
  function e2(n, f) { return n + L(f, " TL/dk", " TL/min", " TL/min"); }
  QB.add({ subject: "matematik", type: "yazili", grade: 10, id: "yazili-mat-10-mutlak-model-yedi", topic: "mat-mutlak", level: 2, skills: ["model", "hesap", "gerekce"], ...MM[0], scenarios: [{}, ...MM.slice(1)] });

  // ---------- 3) Problem yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps, figure) => ({ vars: { ...vars, ...FL }, where, text, statements, steps, figure });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const incele = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");
  // üç muslukla dolan havuz için tam sayı sonuç veren (A, B, C) üçlüleri
  const HV = [[3, 6, 6], [6, 3, 6], [4, 12, 6], [12, 4, 6], [6, 12, 12], [12, 6, 12], [12, 24, 24], [24, 12, 24], [9, 18, 18], [18, 9, 18], [20, 30, 60], [30, 20, 60], [8, 24, 12], [24, 8, 12], [15, 30, 30], [30, 15, 30]];
  const hs = (j) => `pick(i, ${HV.map((r) => r[j]).join(", ")})`;

  const PY = [
    // --- havuz ---
    yargi({ i: { min: 1, max: HV.length }, a: hs(0), b: hs(1), c: hs(2), h: { min: 2, max: 8 }, Tb: "a * b / (a + b)", Tu: "1 / (1 / a + 1 / b - 1 / c)", R: "b * (a - h) / a" }, ["h < a - 1", "(b * (a - h)) % a == 0", "R != b - h"],
      incele("Boş bir havuzu A musluğu tek başına {a} saatte, B musluğu tek başına {b} saatte dolduruyor; dibindeki C gideri ise dolu havuzu tek başına {c} saatte boşaltıyor (şekil).", "Tap A alone fills an empty pool in {a} hours, tap B alone in {b} hours, and the drain C at the bottom empties the full pool in {c} hours (figure).", "Hahn A füllt ein leeres Becken allein in {a} Stunden, Hahn B in {b} Stunden, der Abfluss C leert das volle Becken in {c} Stunden (Abbildung)."),
      [B("Gider kapalıyken A ve B birlikte açılırsa boş havuz {=if(s1 == 1, Tb, Tb + 1)} saatte dolar.", "With the drain closed, A and B together fill the empty pool in {=if(s1 == 1, Tb, Tb + 1)} hours.", "Bei geschlossenem Abfluss füllen A und B das Becken in {=if(s1 == 1, Tb, Tb + 1)} Stunden.", "s1 == 1"),
        B("İki musluk ve gider birlikte açıkken boş havuz {=if(s2 == 1, Tu, Tu + 2)} saatte dolar.", "With both taps and the drain open the empty pool fills in {=if(s2 == 1, Tu, Tu + 2)} hours.", "Sind beide Hähne und der Abfluss offen, ist das Becken nach {=if(s2 == 1, Tu, Tu + 2)} Stunden voll.", "s2 == 1"),
        B("Gider kapalıyken A musluğu {h} saat tek başına açık kalıp kapatılır, sonra B açılırsa B havuzu {=if(s3 == 1, R, b - h)} saatte doldurur.", "With the drain closed, A runs alone for {h} hours and is closed, then B fills the rest in {=if(s3 == 1, R, b - h)} hours.", "Bei geschlossenem Abfluss läuft A allein {h} Stunden; danach füllt B den Rest in {=if(s3 == 1, R, b - h)} Stunden.", "s3 == 1")],
      L3(["A ve B birlikte saatte 1/{a} + 1/{b} kadar doldurur: süre {Tb} saat.", "Gider açıkken saatlik dolum 1/{a} + 1/{b} − 1/{c} olur: süre {Tu} saat.", "A, {h} saatte havuzun {h}/{a} kadarını doldurur; kalan kısım B ile {R} saatte dolar."],
        ["A and B together fill 1/{a} + 1/{b} per hour: {Tb} hours.", "With the drain: 1/{a} + 1/{b} − 1/{c} per hour: {Tu} hours.", "A fills {h}/{a} in {h} hours; B needs {R} hours for the rest."],
        ["A und B füllen je Stunde 1/{a} + 1/{b}: {Tb} Stunden.", "Mit Abfluss 1/{a} + 1/{b} − 1/{c} je Stunde: {Tu} Stunden.", "A füllt in {h} Stunden {h}/{a}; B braucht für den Rest {R} Stunden."]),
      (v, f) => {
        const s = f.svg(320, 150);
        s.add(f.vessel(100, 50, 120, 70, 24));
        s.add(f.arrow(80, 30, 116, 46, "ln"), f.arrow(240, 30, 204, 46, "ln"), f.arrow(160, 120, 160, 142, "ln"));
        s.add(et(f, 74, 28, "A: " + v.a + L(f, " sa", " h", " h"), { a: "end" }), et(f, 246, 28, "B: " + v.b + L(f, " sa", " h", " h"), { a: "start" }), et(f, 170, 136, "C: " + v.c + L(f, " sa", " h", " h"), { a: "start" }));
        return s;
      }),
    // --- hareket grafiği ---
    yargi({ v1: { values: [40, 50, 60, 80, 90] }, t1: { min: 1, max: 3 }, m: { min: 1, max: 2 }, v2: { values: [30, 60, 70, 100] }, t3: { min: 1, max: 3 }, D1: "v1 * t1", D2: "D1 + v2 * t3", Ts: "t1 + m + t3" }, ["v1 != v2", "D2 % Ts == 0", "D2 / Ts != (v1 + v2) / 2", "m != t1"],
      incele("Grafik, A kentinden yola çıkan bir aracın A kentine uzaklığının zamana göre değişimini göstermektedir. Araç yol boyunca bir kez mola vermiştir.", "The graph shows the distance from town A of a car that started at A. It stopped once on the way.", "Das Diagramm zeigt den Abstand eines in A gestarteten Autos von A über der Zeit. Unterwegs machte es eine Pause."),
      [B("Moladan önceki hız {=if(s1 == 1, v1, v1 + 10)} km/sa'tir.", "Before the break the speed was {=if(s1 == 1, v1, v1 + 10)} km/h.", "Vor der Pause betrug die Geschwindigkeit {=if(s1 == 1, v1, v1 + 10)} km/h.", "s1 == 1"),
        B("Mola {=if(s2 == 1, m, t1)} saat sürmüştür.", "The break lasted {=if(s2 == 1, m, t1)} hour(s).", "Die Pause dauerte {=if(s2 == 1, m, t1)} Stunde(n).", "s2 == 1"),
        B("Mola dâhil tüm yolculuğun ortalama hızı {=if(s3 == 1, D2 / Ts, (v1 + v2) / 2)} km/sa'tir.", "The average speed for the whole trip, break included, is {=if(s3 == 1, D2 / Ts, (v1 + v2) / 2)} km/h.", "Die Durchschnittsgeschwindigkeit der ganzen Fahrt mit Pause ist {=if(s3 == 1, D2 / Ts, (v1 + v2) / 2)} km/h.", "s3 == 1")],
      L3(["İlk bölümde {D1} km, {t1} saatte alınmıştır: hız {v1} km/sa.", "Uzaklığın sabit kaldığı {m} saat moladır.", "Ortalama hız toplam yol / toplam süre: {D2} / {Ts} = {=D2/Ts} km/sa."],
        ["In the first part {D1} km took {t1} h: {v1} km/h.", "The flat part of {m} h is the break.", "Average speed = total distance / total time: {D2} / {Ts} = {=D2/Ts} km/h."],
        ["Im ersten Teil {D1} km in {t1} h: {v1} km/h.", "Der waagerechte Teil von {m} h ist die Pause.", "Durchschnitt = Gesamtweg / Gesamtzeit: {D2} / {Ts} = {=D2/Ts} km/h."]),
      (v, f) => {
        const s = f.svg(320, 196), d = eksen(f, s, { x0: 0, x1: v.Ts + 0.4, y0: 0, y1: v.D2 * 1.12, xa: L(f, "t (sa)", "t (h)", "t (h)"), ya: "km" });
        const P = [[0, 0], [v.t1, v.D1], [v.t1 + v.m, v.D1], [v.Ts, v.D2]];
        s.add(f.polyline(P.map(([x, y]) => d.P(x, y)), "plot"));
        P.slice(1).forEach(([x, y], n) => { s.add(f.line(d.X(x), d.ay, d.X(x), d.Y(y), "dash")); if (n !== 1) s.add(f.line(d.ax, d.Y(y), d.X(x), d.Y(y), "dash"), et(f, d.ax - 6, d.Y(y), String(y), { a: "end" })); s.add(et(f, d.X(x), d.ay + 14, String(x))); });
        return s;
      }),
    // --- karışım ---
    yargi({ V1: { values: [10, 20, 30, 40] }, V2: { values: [10, 20, 30, 60] }, p: { values: [10, 15, 20, 25, 30] }, q: { values: [40, 45, 50, 60] }, M: "(V1 * p + V2 * q) / (V1 + V2)", tz: "(V1 * p + V2 * q) / 100", W: { values: [10, 20, 30, 40] }, N: "100 * tz / (V1 + V2 + W)" }, ["V1 != V2", "floor(M) == M", "floor(tz) == tz", "floor(N) == N"],
      incele("Birinci kapta tuz oranı %{p} olan {V1} litre, ikinci kapta tuz oranı %{q} olan {V2} litre tuzlu su vardır (şekil). İki kap büyük bir kapta karıştırılıyor.", "Jar 1 holds {V1} litres of salt water with {p}% salt, jar 2 holds {V2} litres with {q}% salt (figure). Both are poured into a large tank.", "Gefäß 1 enthält {V1} L Salzwasser mit {p} % Salz, Gefäß 2 {V2} L mit {q} % Salz (Abbildung). Beides wird in einem großen Behälter gemischt."),
      [B("Karışımın tuz oranı %{=if(s1 == 1, M, (p + q) / 2)} olur.", "The mixture contains {=if(s1 == 1, M, (p + q) / 2)}% salt.", "Die Mischung enthält {=if(s1 == 1, M, (p + q) / 2)} % Salz.", "s1 == 1"),
        B("Karışımda {=if(s2 == 1, tz, tz + 2)} litre tuz vardır.", "The mixture contains {=if(s2 == 1, tz, tz + 2)} litres of salt.", "Die Mischung enthält {=if(s2 == 1, tz, tz + 2)} L Salz.", "s2 == 1"),
        B("Karışıma {W} litre saf su eklenirse tuz oranı %{=if(s3 == 1, N, N + 5)} olur.", "Adding {W} litres of pure water gives {=if(s3 == 1, N, N + 5)}% salt.", "Gibt man {W} L reines Wasser zu, sind es {=if(s3 == 1, N, N + 5)} % Salz.", "s3 == 1")],
      L3(["Tuz: {V1} · {p}/100 + {V2} · {q}/100 = {tz} litre.", "Oran: {tz} / {=V1+V2} = %{M}.", "Su eklenince tuz aynı kalır: {tz} / {=V1+V2+W} = %{N}."],
        ["Salt: {V1} · {p}/100 + {V2} · {q}/100 = {tz} L.", "Ratio: {tz} / {=V1+V2} = {M}%.", "Water adds no salt: {tz} / {=V1+V2+W} = {N}%."],
        ["Salz: {V1} · {p}/100 + {V2} · {q}/100 = {tz} L.", "Anteil: {tz} / {=V1+V2} = {M} %.", "Wasser bringt kein Salz: {tz} / {=V1+V2+W} = {N} %."]),
      (v, f) => {
        const s = f.svg(320, 150), m = 76 / Math.max(v.V1, v.V2);
        [[80, v.V1, v.p], [240, v.V2, v.q]].forEach(([cx, V, p]) => {
          s.add(f.vessel(cx - 34, 20, 68, 84, V * m));
          s.add(et(f, cx, 120, V + " L"), et(f, cx, 137, "%" + p));
        });
        return s;
      }),
    // --- kâr parabolü ---
    yargi({ r: { min: 4, max: 16 }, h: { min: 3, max: 9 }, s2x: "r + 2 * h", M: "r + h", K: "h * h" }, [],
      incele("Bir atölyede günde x adet ürün yapıldığında günlük kâr (yüz TL) K(x) = −(x − {r})(x − {s2x}) fonksiyonuyla modelleniyor; grafiği şekildedir.", "A workshop models the daily profit (in hundred TL) for x items per day by K(x) = −(x − {r})(x − {s2x}); the graph is shown.", "Eine Werkstatt modelliert den Tagesgewinn (in hundert TL) bei x Stück mit K(x) = −(x − {r})(x − {s2x}); der Graph ist abgebildet."),
      [B("Kâr, günde {=if(s1 == 1, M, M + 1)} ürün yapıldığında en büyüktür.", "The profit is greatest at {=if(s1 == 1, M, M + 1)} items per day.", "Der Gewinn ist bei {=if(s1 == 1, M, M + 1)} Stück am Tag am größten.", "s1 == 1"),
        B("En büyük günlük kâr {=if(s2 == 1, K, 2 * K)} yüz TL'dir.", "The greatest daily profit is {=if(s2 == 1, K, 2 * K)} hundred TL.", "Der größte Tagesgewinn ist {=if(s2 == 1, K, 2 * K)} hundert TL.", "s2 == 1"),
        B("Kâr elde edilmesini sağlayan (K(x) > 0) farklı tam sayı x sayısı {=if(s3 == 1, 2 * h - 1, 2 * h + 1)} olur.", "The number of integers x with a profit (K(x) > 0) is {=if(s3 == 1, 2 * h - 1, 2 * h + 1)}.", "Die Anzahl der ganzen Zahlen x mit Gewinn (K(x) > 0) ist {=if(s3 == 1, 2 * h - 1, 2 * h + 1)}.", "s3 == 1")],
      L3(["Kökler {r} ve {s2x}; tepe noktası ortada: x = {M}.", "K({M}) = −({M} − {r})({M} − {s2x}) = {K}.", "K(x) > 0 için {r} < x < {s2x}; bu aralıkta {=2*h-1} tam sayı vardır."],
        ["The roots are {r} and {s2x}; the vertex is midway: x = {M}.", "K({M}) = {K}.", "K(x) > 0 for {r} < x < {s2x}: {=2*h-1} integers."],
        ["Nullstellen {r} und {s2x}; Scheitel in der Mitte: x = {M}.", "K({M}) = {K}.", "K(x) > 0 für {r} < x < {s2x}: {=2*h-1} ganze Zahlen."]),
      (v, f) => {
        const s = f.svg(320, 180), d = eksen(f, s, { x0: 0, x1: v.s2x + 1, y0: -v.K * 0.5, y1: v.K * 1.25, xa: "x", ya: "K(x)" }), g = (x) => -(x - v.r) * (x - v.s2x);
        const a = v.r - (v.h * 0.22), b = v.s2x + (v.h * 0.22);
        s.add(f.polyline(Array.from({ length: 61 }, (_, i) => { const x = a + ((b - a) * i) / 60; return d.P(x, g(x)); }), "plot"));
        nokta(f, s, d.P(v.r, 0)); nokta(f, s, d.P(v.s2x, 0));
        s.add(et(f, d.X(v.r) - 4, d.ay - 11, String(v.r), { a: "end" }), et(f, d.X(v.s2x) + 4, d.ay - 11, String(v.s2x), { a: "start" }));
        return s;
      }),
    // --- yaş ---
    yargi({ n: { values: [3, 4, 5] }, c: { min: 3, max: 9 }, e: { min: 2, max: 7 }, k: { min: 1, max: 5 }, b: "c + e", a: "n * (b - k) + k", t: "a - b - c" }, ["k < c", "a >= 30", "a <= 48", "t >= 3", "a - b >= 20"],
      incele("Bir ailede annenin ve iki çocuğunun bugünkü yaşları tabloda verilmiştir.", "The present ages of a mother and her two children are given in the table.", "Die Tabelle zeigt das heutige Alter einer Mutter und ihrer zwei Kinder."),
      [B("{=if(s1 == 1, t, t + 2)} yıl sonra annenin yaşı, iki çocuğunun yaşları toplamına eşit olur.", "In {=if(s1 == 1, t, t + 2)} years the mother's age equals the sum of the children's ages.", "In {=if(s1 == 1, t, t + 2)} Jahren ist die Mutter so alt wie beide Kinder zusammen.", "s1 == 1"),
        B("{=if(s2 == 1, k, k + 1)} yıl önce annenin yaşı büyük çocuğunun yaşının {n} katıydı.", "{=if(s2 == 1, k, k + 1)} year(s) ago the mother was {n} times as old as the elder child.", "Vor {=if(s2 == 1, k, k + 1)} Jahr(en) war die Mutter {n}-mal so alt wie das ältere Kind.", "s2 == 1"),
        B("5 yıl sonra üçünün yaşları toplamı {=if(s3 == 1, a + b + c + 15, a + b + c + 5)} olur.", "In 5 years the three ages add up to {=if(s3 == 1, a + b + c + 15, a + b + c + 5)}.", "In 5 Jahren ergeben die drei Alter zusammen {=if(s3 == 1, a + b + c + 15, a + b + c + 5)}.", "s3 == 1")],
      L3(["y yıl sonra: {a} + y = {=b+c} + 2y, yani y = {t}.", "{k} yıl önce: anne {=a-k}, büyük çocuk {=b-k} yaşındaydı; oran {n}.", "5 yıl sonra toplam 3 · 5 = 15 artar: {=a+b+c+15}."],
        ["In y years: {a} + y = {=b+c} + 2y, so y = {t}.", "{k} year(s) ago: mother {=a-k}, elder child {=b-k}; ratio {n}.", "In 5 years the sum grows by 15: {=a+b+c+15}."],
        ["In y Jahren: {a} + y = {=b+c} + 2y, also y = {t}.", "Vor {k} Jahr(en): Mutter {=a-k}, älteres Kind {=b-k}; Verhältnis {n}.", "In 5 Jahren wächst die Summe um 15: {=a+b+c+15}."]),
      (v, f) => {
        const s = f.svg(320, 76);
        tablo(f, s, 20, 10, [64, 72, 72, 72], [[L(f, "Kişi", "Person", "Person"), L(f, "Anne", "Mother", "Mutter"), L(f, "Büyük", "Elder", "Älteres"), L(f, "Küçük", "Younger", "Jüngeres")], [L(f, "Yaş", "Age", "Alter"), v.a, v.b, v.c].map(String)]);
        return s;
      }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-yargi-yedi", topic: "mat-problemler", level: 2, type: "statements", ...PY[0], scenarios: [{}, ...PY.slice(1)] });
})();
