// MATEMATİK · 9. sınıf (Maarif MAT.9.1 mutlak değer kavramı ve aralık bağlamı, MAT.9.2 mutlak değer fonksiyonu),
// kolay düzey: asansör katları, saat dilimleri ve sayı doğrusunda uzaklık; |x − a| biçimindeki fonksiyonlarda değer,
// grafik okuma ve tablo; ölçüm toleransında aralığın uçları, genişliği ve kabul edilen ölçümler (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-mutlak-kolay.js uzaklıkları sayı doğrusunda adım adım sayar,
// fonksiyon değerlerini Math.abs ile hesaplar ve tolerans aralığını ince adımlarla tarar.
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
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };
  const dogru = (f, a, b, isaretler, o) => {
    const s = f.svg(310, o && o.yuk ? o.yuk : 110), X = (v) => 25 + ((v - a) / (b - a)) * 260, Y = 60;
    s.add(f.arrow(15, Y, 297, Y));
    const hane = Math.max(String(Math.round(Math.abs(a))).length, String(Math.round(Math.abs(b))).length), adim = Math.max(1, Math.ceil((b - a) / (hane >= 3 ? 6 : 14)));
    for (let v = Math.ceil(a); v <= b; v++) { s.add(f.line(X(v), Y - 4, X(v), Y + 4, "ln")); if ((v - Math.ceil(a)) % adim === 0) s.add(f.text(X(v), Y + 18, String(v).replace("-", "−"), { size: 10 })); }
    (isaretler || []).forEach(([v, yz, sinif]) => s.add(f.dot(X(v), Y, 4), f.text(X(v), Y - 12, yz, { size: 12, cls: sinif || "b", halo: true })));
    if (o && o.aralik) { const [p, q] = o.aralik; s.add(f.line(X(p), Y - 26, X(q), Y - 26, "plot"), f.line(X(p), Y - 31, X(p), Y - 21, "ln"), f.line(X(q), Y - 31, X(q), Y - 21, "ln")); }
    if (o && o.not) s.add(f.text(155, (o.yuk || 110) - 6, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-mutlak-uzaklik-kolay": [
      (v, f) => { const s = f.svg(310, 220), top = v.a + v.b + 1, h = 180 / top; s.add(f.rect(120, 20, 70, 180, "thin")); for (let k = -v.a; k <= v.b; k++) { const y = 20 + (v.b - k) * h; s.add(f.line(120, y + h, 190, y + h, "thin"), f.text(205, y + h / 2 + 4, String(k).replace("-", "−"), { size: 10, a: "start" })); if (k === -v.a || k === v.b) s.add(f.rect(128, y + 3, 54, h - 6, k === v.b ? "liq2" : "liq")); } s.add(f.line(20, 20 + (v.b + 1) * h, 118, 20 + (v.b + 1) * h, "ln"), f.text(60, 20 + (v.b + 1) * h - 6, L(f, "yer seviyesi", "ground level", "Bodenniveau"), { size: 10, cls: "mut" })); return s; },
      (v, f) => dogru(f, v.q - 2, 2, [[v.p, "18.00"], [v.q, "24.00"], [0, "0", "mut"]], { not: "°C" }),
      (v, f) => dogru(f, v.a - 2, v.b + 2, [[v.a, "A"], [v.b, "B"], [v.xx, "P"]], { aralik: [v.a, v.b] }),
      (v, f) => dogru(f, -v.n - 1, v.n + 1, [[-v.n, "−" + v.n], [v.n, String(v.n)], [0, "0", "mut"]], { not: "|x| < " + v.n }),
      (v, f) => { const s = f.svg(310, 130); [["A", "UTC+" + v.a, 70], ["B", "UTC−" + v.b, 240]].forEach(([ad, z, x]) => { s.add(f.circle(x, 60, 34, "liq"), f.circle(x, 60, 34, "ln"), f.line(x, 60, x, 36, "ln"), f.line(x, 60, x + 16, 60, "ln"), f.text(x, 112, ad + ": " + z, { size: 12 })); }); return s; },
    ],
    "mat-9-mutlak-fonksiyon-deger": [
      (v, f) => dogru(f, Math.min(v.p, 0) - 1, v.q + 1, [[v.p, "p"], [v.a, "a"], [v.q, "q"]], { not: "f(x) = |x − " + v.a + "|" }),
      (v, f) => grafik(f, [[(x) => Math.abs(2 * x - v.a), v.a / 2 - 5, v.a / 2 + 5]], { x: [Math.min(-1, v.p - 1), v.a / 2 + 5], y: [-1, 11], nokta: [[v.a / 2, 0, ""]], not: "f(x) = |2x − " + v.a + "|" }),
      (v, f) => grafik(f, [[(x) => Math.abs(x - v.h) + v.k, v.h - 6, v.h + 6]], { x: [-1, v.h + 6], y: [-1, v.k + 7], tik: true, isaret: [[v.x0, ""]], not: L(f, "grafikteki V biçimli eğri", "the V-shaped graph", "der V-förmige Graph") }),
      (v, f) => grafik(f, [[(x) => Math.abs(x - v.a) + v.b, -2, v.a + 6]], { x: [-2, v.a + 6], y: [-1, v.a + v.b + 3], nokta: [[v.a, v.b, "(" + v.a + ", " + v.b + ")"]], not: "f(x) = |x − " + v.a + "| + " + v.b }),
      (v, f) => tablo(f, [["x", String(v.a - 2), String(v.a), String(v.a + v.e), String(v.u)], ["f(x)", "2", "0", String(v.e), "?"]]),
    ],
    "mat-9-tolerans-uc-kolay": [
      (v, f) => dogru(f, v.m - v.r - 3, v.m + v.r + 3, [[v.m, String(v.m)]], { aralik: [v.m - v.r, v.m + v.r], not: "|V − " + v.m + "| ≤ " + v.r + " (mL)" }),
      (v, f) => dogru(f, v.m - v.r - 3, v.m + v.r + 3, [[v.m, String(v.m)]], { aralik: [v.m - v.r, v.m + v.r], not: "|t − " + v.m + "| ≤ " + v.r + L(f, " (dakika)", " (minutes)", " (Minuten)") }),
      (v, f) => kutu(f, [[v.y1, v.y2, v.y3, v.y4, v.y5, v.y6].join(",  ") + " g"], { not: "|a − " + v.m + "| ≤ " + v.r }),
      (v, f) => kutu(f, ["A: |x − " + v.m1 + "| ≤ " + v.r1, "B: |x − " + v.m2 + "| ≤ " + v.r2], { not: L(f, "iki makinenin kabul aralığı (mm)", "acceptance ranges of two machines (mm)", "Toleranzbereiche zweier Maschinen (mm)") }),
      (v, f) => dogru(f, v.m - v.r - 2, v.ol + 2, [[v.m, String(v.m)], [v.ol, String(v.ol), "mut"]], { aralik: [v.m - v.r, v.m + v.r], not: "|T − " + v.m + "| ≤ " + v.r + " °C" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Uzaklık olarak mutlak değer ----------
  add({
    id: "mat-9-mutlak-uzaklik-kolay", topic: "mat-mutlak", level: 1,
    ...K({ a: { min: 1, max: 4 }, b: { min: 2, max: 9 }, x: "a + b", d1: "b - a", d2: "a + b + 1", d3: "b", d4: "2 * b" }, ["d1 > 0"],
      T("Bir binada zemin kat 0, zeminin altındaki katlar −1, −2, … ve üstündeki katlar 1, 2, … ile numaralanıyor. Bir asansör −{a}. kattan {b}. kata çıkıyor (şekil). Asansör kaç kat yol almıştır?",
        "In a building the ground floor is 0, the floors below are −1, −2, … and the floors above are 1, 2, …. A lift goes up from floor −{a} to floor {b} (figure). How many floors does it travel?",
        "In einem Gebäude ist das Erdgeschoss 0, die Geschosse darunter heißen −1, −2, … und die darüber 1, 2, …. Ein Aufzug fährt vom Geschoss −{a} in das Geschoss {b} (Abbildung). Wie viele Geschosse legt er zurück?"),
      S(["Alınan yol iki kat numarası arasındaki uzaklıktır: |{b} − (−{a})|.", "{b} − (−{a}) = {b} + {a}.", "{x} kat."],
        ["The distance travelled is the distance between the two floor numbers: |{b} − (−{a})|.", "{b} − (−{a}) = {b} + {a}.", "{x} floors."],
        ["Die Strecke ist der Abstand der beiden Geschossnummern: |{b} − (−{a})|.", "{b} − (−{a}) = {b} + {a}.", "{x} Geschosse."])),
    // Kurgular: eksi ve artı katlar arasında asansör, eksi sıcaklıklar arasındaki düşüş, iki noktaya uzaklıklar toplamı, mutlak değeri bir sayıdan küçük tam sayılar, iki saat dilimi arasındaki fark
    scenarios: [
      {},
      K({ pp: { min: 1, max: 8 }, g: { min: 2, max: 9 }, p: "-pp", q: "p - g", x: "g", d1: "pp + pp + g", d2: "pp", d3: "pp + g", d4: "g + 1" }, ["d4 != d2", "d4 != d3"],
        T("Bir kış günü akşam saat 18.00'de hava sıcaklığı {p} °C iken gece yarısı {q} °C'ye düşüyor (şekil). Sıcaklık kaç derece düşmüştür?",
          "On a winter day the temperature is {p} °C at 6 p.m. and falls to {q} °C by midnight (figure). By how many degrees has it fallen?",
          "An einem Wintertag beträgt die Temperatur um 18 Uhr {p} °C und sinkt bis Mitternacht auf {q} °C (Abbildung). Um wie viele Grad ist sie gesunken?"),
        S(["Düşüş iki sıcaklık arasındaki uzaklıktır: |{p} − ({q})|.", "{p} − ({q}) = {p} + {=-q} = {g}.", "{x} °C."],
          ["The drop is the distance between the two temperatures: |{p} − ({q})|.", "{p} − ({q}) = {p} + {=-q} = {g}.", "{x} °C."],
          ["Der Rückgang ist der Abstand der beiden Temperaturen: |{p} − ({q})|.", "{p} − ({q}) = {p} + {=-q} = {g}.", "{x} °C."]), { unit: "°C" }),
      K({ a: { min: -6, max: 3 }, g: { min: 4, max: 10 }, b: "a + g", e: { min: 1, max: 9 }, xx: "a + e", x: "b - a", d1: "xx - a", d2: "b - xx", d3: "2 * g", d4: "g + 1" }, ["e < g", "d1 != d2"],
        T("Şekildeki sayı doğrusunda A({a}), B({b}) ve bu iki noktanın arasında P({xx}) noktaları verilmiştir. |{xx} − ({a})| + |{xx} − {b}| toplamı kaçtır?",
          "On the number line in the figure are A({a}), B({b}) and, between them, P({xx}). What is |{xx} − ({a})| + |{xx} − {b}|?",
          "Auf dem Zahlenstrahl der Abbildung liegen A({a}), B({b}) und dazwischen P({xx}). Wie groß ist |{xx} − ({a})| + |{xx} − {b}|?"),
        S(["İlk terim P'nin A'ya, ikinci terim P'nin B'ye uzaklığıdır: {=xx-a} ve {=b-xx}.", "P, A ile B arasında olduğundan bu iki uzaklık toplamı |AB| olur.", "{=xx-a} + {=b-xx} = {x}."],
          ["The first term is the distance from P to A, the second from P to B: {=xx-a} and {=b-xx}.", "Since P is between A and B, the two distances add up to |AB|.", "{=xx-a} + {=b-xx} = {x}."],
          ["Der erste Summand ist der Abstand von P zu A, der zweite der zu B: {=xx-a} und {=b-xx}.", "Da P zwischen A und B liegt, ergeben beide zusammen |AB|.", "{=xx-a} + {=b-xx} = {x}."])),
      K({ n: { min: 2, max: 9 }, x: "2 * n - 1", d1: "2 * n + 1", d2: "n", d3: "2 * n", d4: "n - 1" }, ["d4 > 0"],
        T("Sayı doğrusunda 0'a uzaklığı {n} birimden az olan sayılar şekilde gösterilmiştir; bu sayılar |x| < {n} koşulunu sağlar. Bu koşulu sağlayan kaç tam sayı vardır?",
          "The figure shows the numbers whose distance from 0 on the number line is less than {n} units; they satisfy |x| < {n}. How many integers satisfy this condition?",
          "Die Abbildung zeigt die Zahlen, deren Abstand zu 0 auf dem Zahlenstrahl kleiner als {n} ist; sie erfüllen |x| < {n}. Wie viele ganze Zahlen erfüllen diese Bedingung?"),
        S(["|x| < {n}, x'in 0'a uzaklığının {n} birimden az olması demektir: −{n} < x < {n}.", "Tam sayılar −{=n-1}, …, 0, …, {=n-1}.", "{=n-1} + 1 + {=n-1} = {x} tam sayı."],
          ["|x| < {n} means the distance of x from 0 is less than {n}: −{n} < x < {n}.", "The integers are −{=n-1}, …, 0, …, {=n-1}.", "{=n-1} + 1 + {=n-1} = {x} integers."],
          ["|x| < {n} heißt, x ist weniger als {n} von 0 entfernt: −{n} < x < {n}.", "Die ganzen Zahlen sind −{=n-1}, …, 0, …, {=n-1}.", "{=n-1} + 1 + {=n-1} = {x} ganze Zahlen."])),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 8 }, x: "a + b", d1: "abs(a - b)", d2: "a", d3: "b", d4: "a + b + 1" }, ["a != b", "d1 != d2", "d1 != d3"],
        T("A kentinde saat UTC+{a}, B kentinde UTC−{b} dilimine göre ayarlanmıştır; bu sayılar saatin UTC saatinden kaç saat ileri ya da geri olduğunu gösterir (şekil). Aynı anda iki kentteki saatler arasındaki fark kaç saattir?",
          "City A uses time zone UTC+{a} and city B uses UTC−{b}; these numbers show how many hours the clock is ahead of or behind UTC (figure). At the same moment, how many hours apart are the clocks in the two cities?",
          "Stadt A verwendet die Zeitzone UTC+{a}, Stadt B UTC−{b}; die Zahlen geben an, wie viele Stunden die Uhr der UTC voraus- oder nachgeht (Abbildung). Wie viele Stunden liegen die Uhren beider Städte im selben Moment auseinander?"),
        S(["Fark, +{a} ile −{b} arasındaki uzaklıktır: |{a} − (−{b})|.", "{a} + {b}.", "{x} saat."],
          ["The difference is the distance between +{a} and −{b}: |{a} − (−{b})|.", "{a} + {b}.", "{x} hours."],
          ["Der Unterschied ist der Abstand zwischen +{a} und −{b}: |{a} − (−{b})|.", "{a} + {b}.", "{x} Stunden."]), { unit: "h" }),
    ],
  });

  // ---------- 2) Mutlak değer fonksiyonunda değer ----------
  add({
    id: "mat-9-mutlak-fonksiyon-deger", topic: "mat-mutlak", level: 1,
    ...K({ a: { min: 3, max: 9 }, e1: { min: 1, max: 6 }, e2: { min: 1, max: 8 }, p: "a - e1", q: "a + e2", x: "q - p", d1: "q + p", d2: "e2", d3: "e1", d4: "x + 2" }, ["p >= 0", "d2 != d3"],
      T("f(x) = |x − {a}| olduğuna göre f({p}) + f({q}) kaçtır (şekil)?",
        "If f(x) = |x − {a}|, what is f({p}) + f({q}) (figure)?",
        "Es gilt f(x) = |x − {a}|. Wie groß ist f({p}) + f({q}) (Abbildung)?"),
      S(["f({p}) = |{p} − {a}| = |−{e1}| = {e1}.", "f({q}) = |{q} − {a}| = {e2}.", "{e1} + {e2} = {x}."],
        ["f({p}) = |{p} − {a}| = |−{e1}| = {e1}.", "f({q}) = |{q} − {a}| = {e2}.", "{e1} + {e2} = {x}."],
        ["f({p}) = |{p} − {a}| = |−{e1}| = {e1}.", "f({q}) = |{q} − {a}| = {e2}.", "{e1} + {e2} = {x}."])),
    // Kurgular: iki noktada |x − a| değerlerinin toplamı, |2x − a| fonksiyonunda değer, grafikten değer okuma, grafiğin y eksenini kestiği nokta, tablodaki eksik değer
    scenarios: [
      {},
      K({ i: { min: 1, max: 7 }, a: "2 * i + 1", p: { min: 0, max: 10 }, x: "abs(2 * p - a)", d1: "2 * p + a", d2: "abs(p - a)", d3: "x + 2", d4: "abs(2 * p - 2 * a)" }, ["x > 0", "d2 > 0", "d4 > 0", "d4 != d1"],
        T("f(x) = |2x − {a}| fonksiyonunun grafiği şekilde verilmiştir. f({p}) kaçtır?",
          "The graph of f(x) = |2x − {a}| is shown in the figure. What is f({p})?",
          "Die Abbildung zeigt den Graphen von f(x) = |2x − {a}|. Wie groß ist f({p})?"),
        S(["x = {p} yazılır: 2 · {p} − {a} = {=2*p-a}.", "Mutlak değer, sayının 0'a uzaklığıdır.", "f({p}) = |{=2*p-a}| = {x}."],
          ["Substitute x = {p}: 2 · {p} − {a} = {=2*p-a}.", "The absolute value is the distance from 0.", "f({p}) = |{=2*p-a}| = {x}."],
          ["Man setzt x = {p} ein: 2 · {p} − {a} = {=2*p-a}.", "Der Betrag ist der Abstand zu 0.", "f({p}) = |{=2*p-a}| = {x}."])),
      K({ h: { min: 3, max: 7 }, k: { min: 1, max: 4 }, e: { min: 2, max: 5 }, x0: "h - e", x: "e + k", d1: "e", d2: "k", d3: "e + k + 1", d4: "x0 + k" }, ["x0 >= 0", "d4 != x", "d4 != d1", "d4 != d2", "d4 != d3"],
        T("Şekilde birim kareli düzlemde y = f(x) = |x − {h}| + {k} fonksiyonunun grafiği verilmiştir. Kesikli çizginin gösterdiği x = {x0} için f(x) kaçtır?",
          "The figure shows the graph of y = f(x) = |x − {h}| + {k} on a square grid. What is f(x) at x = {x0}, marked by the dashed line?",
          "Die Abbildung zeigt den Graphen von y = f(x) = |x − {h}| + {k} auf Karopapier. Wie groß ist f(x) bei x = {x0}, das die gestrichelte Linie markiert?"),
        S(["Grafikte x = {x0} noktasından yukarı çıkılıp eğri okunur.", "Hesapla: |{x0} − {h}| + {k} = {e} + {k}.", "f({x0}) = {x}."],
          ["Go up from x = {x0} to the curve and read the value.", "Check: |{x0} − {h}| + {k} = {e} + {k}.", "f({x0}) = {x}."],
          ["Von x = {x0} senkrecht zum Graphen gehen und ablesen.", "Rechnung: |{x0} − {h}| + {k} = {e} + {k}.", "f({x0}) = {x}."])),
      K({ a: { min: 2, max: 8 }, b: { min: 1, max: 6 }, x: "a + b", d1: "a", d2: "b", d3: "abs(a - b)", d4: "a + b + 2" }, ["a != b", "d3 != d1", "d3 != d2"],
        T("Tepe noktası ({a}, {b}) olan f(x) = |x − {a}| + {b} fonksiyonunun grafiği şekilde verilmiştir. Grafiğin y eksenini kestiği noktanın ordinatı kaçtır?",
          "The figure shows the graph of f(x) = |x − {a}| + {b} with vertex ({a}, {b}). What is the y-coordinate of the point where the graph meets the y-axis?",
          "Die Abbildung zeigt den Graphen von f(x) = |x − {a}| + {b} mit Scheitel ({a}, {b}). Welche y-Koordinate hat der Schnittpunkt mit der y-Achse?"),
        S(["Grafik y eksenini x = 0 iken keser.", "f(0) = |0 − {a}| + {b} = {a} + {b}.", "{x}."],
          ["The graph meets the y-axis at x = 0.", "f(0) = |0 − {a}| + {b} = {a} + {b}.", "{x}."],
          ["Der Graph schneidet die y-Achse bei x = 0.", "f(0) = |0 − {a}| + {b} = {a} + {b}.", "{x}."])),
      K({ a: { min: 4, max: 12 }, e: { min: 1, max: 5 }, w: { min: 3, max: 9 }, u: "a - w", x: "w", d1: "u", d2: "w + 2", d3: "w - 1", d4: "a" }, ["u >= 0", "e != 2", "d1 != d2", "d1 != d3", "d4 != d2"],
        T("Bir f fonksiyonu f(x) = |x − {a}| kuralıyla tanımlanmıştır. Şekildeki değer tablosunda bir değer eksiktir (?). Eksik değer kaçtır?",
          "A function f is given by f(x) = |x − {a}|. One value is missing (?) in the table of values in the figure. What is the missing value?",
          "Eine Funktion f ist durch f(x) = |x − {a}| gegeben. In der Wertetabelle der Abbildung fehlt ein Wert (?). Welcher Wert fehlt?"),
        S(["Eksik değer f({u}) değeridir.", "f({u}) = |{u} − {a}| = |−{w}|.", "{x}."],
          ["The missing value is f({u}).", "f({u}) = |{u} − {a}| = |−{w}|.", "{x}."],
          ["Der fehlende Wert ist f({u}).", "f({u}) = |{u} − {a}| = |−{w}|.", "{x}."])),
    ],
  });

  // ---------- 3) Tolerans aralığı ----------
  add({
    id: "mat-9-tolerans-uc-kolay", topic: "mat-mutlak", level: 1,
    ...K({ i: { min: 5, max: 20 }, m: "50 * i", r: { min: 5, max: 20 }, x: "m + r", d1: "m - r", d2: "m", d3: "2 * r", d4: "m + 2 * r" }, [],
      T("Bir meyve suyu fabrikasında şişelere doldurulan miktar V mL için |V − {m}| ≤ {r} koşulu sağlanmalıdır (şekil). Bir şişede en çok kaç mL meyve suyu olabilir?",
        "In a juice factory the amount V mL filled into a bottle must satisfy |V − {m}| ≤ {r} (figure). At most how many mL can a bottle contain?",
        "In einer Saftfabrik muss die abgefüllte Menge V mL die Bedingung |V − {m}| ≤ {r} erfüllen (Abbildung). Wie viele mL darf eine Flasche höchstens enthalten?"),
      S(["|V − {m}| ≤ {r}: V, {m} değerine en çok {r} uzaklıktadır.", "{=m-r} ≤ V ≤ {=m+r}.", "En çok {x} mL."],
        ["|V − {m}| ≤ {r}: V is at most {r} away from {m}.", "{=m-r} ≤ V ≤ {=m+r}.", "At most {x} mL."],
        ["|V − {m}| ≤ {r}: V ist höchstens {r} von {m} entfernt.", "{=m-r} ≤ V ≤ {=m+r}.", "Höchstens {x} mL."]), { unit: "mL" }),
    // Kurgular: dolum miktarında en büyük değer, sınav süresinde aralığın genişliği, ölçülen kütlelerden kabul edilenler, iki makinenin aralık genişliği farkı, havuz sıcaklığında gereken soğuma
    scenarios: [
      {},
      K({ i: { min: 12, max: 24 }, m: "5 * i", r: { min: 2, max: 10 }, x: "2 * r", d1: "r", d2: "m + r", d3: "m - r", d4: "2 * r + 1" }, [],
        T("Bir yarışmada her turun süresi t dakika için |t − {m}| ≤ {r} olacak biçimde ayarlanıyor (şekil). En uzun tur ile en kısa tur arasında en çok kaç dakika fark olabilir?",
          "In a contest the length t minutes of each round is set so that |t − {m}| ≤ {r} (figure). What is the greatest possible difference, in minutes, between the longest and the shortest round?",
          "In einem Wettbewerb wird die Dauer t Minuten jeder Runde so festgelegt, dass |t − {m}| ≤ {r} gilt (Abbildung). Wie viele Minuten können längste und kürzeste Runde höchstens auseinanderliegen?"),
        S(["|t − {m}| ≤ {r} ⇒ {=m-r} ≤ t ≤ {=m+r}.", "Fark en çok {=m+r} − {=m-r} olur.", "{x} dakika."],
          ["|t − {m}| ≤ {r} ⇒ {=m-r} ≤ t ≤ {=m+r}.", "The difference is at most {=m+r} − {=m-r}.", "{x} minutes."],
          ["|t − {m}| ≤ {r} ⇒ {=m-r} ≤ t ≤ {=m+r}.", "Der Unterschied ist höchstens {=m+r} − {=m-r}.", "{x} Minuten."]), { unit: "min" }),
      K({ i: { min: 10, max: 50 }, m: "10 * i", r: { min: 2, max: 5 }, o1: { min: -8, max: 8 }, o2: { min: -8, max: 8 }, o3: { min: -8, max: 8 }, o4: { min: -8, max: 8 }, o5: { min: -8, max: 8 }, o6: { min: -8, max: 8 }, y1: "m + o1", y2: "m + o2", y3: "m + o3", y4: "m + o4", y5: "m + o5", y6: "m + o6", x: "if(abs(o1) <= r, 1, 0) + if(abs(o2) <= r, 1, 0) + if(abs(o3) <= r, 1, 0) + if(abs(o4) <= r, 1, 0) + if(abs(o5) <= r, 1, 0) + if(abs(o6) <= r, 1, 0)", d1: "6 - x", d2: "x + 1", d3: "x - 1", d4: "if(x == 5, 1, 6)" }, ["x >= 2", "x <= 5", "d1 != x", "d4 != d1", "d4 != d2", "d4 != d3"],
        T("Bir pastanede kurabiyelerin kütlesi a g için |a − {m}| ≤ {r} ise kurabiye satışa çıkarılıyor. Tartılan altı kurabiyenin kütleleri şekilde verilmiştir. Bunlardan kaçı satışa çıkarılır?",
          "A bakery sells a biscuit if its mass a g satisfies |a − {m}| ≤ {r}. The masses of six weighed biscuits are given in the figure. How many of them can be sold?",
          "Eine Bäckerei verkauft einen Keks, wenn seine Masse a g die Bedingung |a − {m}| ≤ {r} erfüllt. Die Massen von sechs gewogenen Keksen stehen in der Abbildung. Wie viele davon dürfen verkauft werden?"),
        S(["Kabul aralığı {=m-r} ≤ a ≤ {=m+r}.", "Her kütlenin {m} değerine uzaklığına bakılır; uzaklığı {r} ya da daha az olanlar sayılır.", "{x} kurabiye."],
          ["The accepted range is {=m-r} ≤ a ≤ {=m+r}.", "Check each mass's distance from {m}; count those at distance {r} or less.", "{x} biscuits."],
          ["Der zulässige Bereich ist {=m-r} ≤ a ≤ {=m+r}.", "Man prüft den Abstand jeder Masse zu {m}; gezählt werden die mit Abstand {r} oder weniger.", "{x} Kekse."])),
      K({ m1: { min: 20, max: 60 }, m2: { min: 20, max: 60 }, r2: { min: 1, max: 4 }, g: { min: 1, max: 4 }, r1: "r2 + g", x: "2 * g", d1: "g", d2: "2 * r1", d3: "2 * (r1 + r2)", d4: "2 * r2" }, ["m1 != m2", "d4 != x", "d4 != d1", "d2 != d3"],
        T("Bir atölyedeki A makinesi uzunluğu x mm olan parçalarda |x − {m1}| ≤ {r1}, B makinesi ise |x − {m2}| ≤ {r2} koşulunu sağlayanları kabul ediyor (şekil). A makinesinin kabul aralığının uzunluğu, B'ninkinden kaç mm fazladır?",
          "In a workshop machine A accepts parts of length x mm with |x − {m1}| ≤ {r1}, and machine B accepts those with |x − {m2}| ≤ {r2} (figure). By how many mm is the length of A's acceptance range greater than B's?",
          "In einer Werkstatt nimmt Maschine A Teile der Länge x mm mit |x − {m1}| ≤ {r1} an, Maschine B solche mit |x − {m2}| ≤ {r2} (Abbildung). Um wie viele mm ist der Annahmebereich von A länger als der von B?"),
        S(["|x − m| ≤ r aralığının uzunluğu 2r olur; merkez m uzunluğu etkilemez.", "A: 2 · {r1} = {=2*r1}; B: 2 · {r2} = {=2*r2}.", "Fark {=2*r1} − {=2*r2} = {x} mm."],
          ["The range |x − m| ≤ r has length 2r; the centre m does not affect the length.", "A: 2 · {r1} = {=2*r1}; B: 2 · {r2} = {=2*r2}.", "Difference {=2*r1} − {=2*r2} = {x} mm."],
          ["Der Bereich |x − m| ≤ r hat die Länge 2r; die Mitte m ändert die Länge nicht.", "A: 2 · {r1} = {=2*r1}; B: 2 · {r2} = {=2*r2}.", "Unterschied {=2*r1} − {=2*r2} = {x} mm."]), { unit: "mm" }),
      K({ m: { min: 24, max: 30 }, r: { min: 1, max: 3 }, e: { min: 1, max: 6 }, ol: "m + r + e", x: "e", d1: "ol - m", d2: "r", d3: "e + 1", d4: "2 * r" }, ["d4 != x", "d4 != d1", "d4 != d3", "d2 != x"],
        T("Bir yüzme havuzunun suyunun sıcaklığı T °C için |T − {m}| ≤ {r} olmalıdır. Ölçülen sıcaklık {ol} °C'dir (şekil). Su en az kaç °C soğutulursa uygun sıcaklığa gelir?",
          "The water of a swimming pool must have a temperature T °C with |T − {m}| ≤ {r}. The measured temperature is {ol} °C (figure). By at least how many °C must the water cool down to be acceptable?",
          "Das Wasser eines Schwimmbeckens muss eine Temperatur T °C mit |T − {m}| ≤ {r} haben. Gemessen werden {ol} °C (Abbildung). Um wie viele °C muss das Wasser mindestens abkühlen?"),
        S(["Uygun aralık {=m-r} ≤ T ≤ {=m+r}.", "Ölçülen {ol} °C aralığın üst ucu olan {=m+r} değerinden büyüktür.", "En az {ol} − {=m+r} = {x} °C soğumalıdır."],
          ["The acceptable range is {=m-r} ≤ T ≤ {=m+r}.", "The measured {ol} °C is above the upper end {=m+r}.", "It must cool by at least {ol} − {=m+r} = {x} °C."],
          ["Der zulässige Bereich ist {=m-r} ≤ T ≤ {=m+r}.", "Die gemessenen {ol} °C liegen über dem oberen Ende {=m+r}.", "Es muss um mindestens {ol} − {=m+r} = {x} °C abkühlen."]), { unit: "°C" }),
    ],
  });
})();
