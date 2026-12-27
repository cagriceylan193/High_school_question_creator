// MATEMATİK · 10. sınıf: mutlak değer modelleri, problem kurma ve iki adımlı problemler (#306).
// Her kalıpta 5 kurgu ve ayrı şekil. Metinler bu proje için özgündür; tools/solvers-matematik-10-mutlak-problem-bes.js tarama ve benzetimle doğrular.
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

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 161 }, (_, i) => { const x = a + ((b - a) * i) / 160; return [X(x), Y(fn(x))]; }), cls || "plot");
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  // yol şeridi: km'ler ölçekli
  const yol = (f, s, y, x0, x1) => s.add(f.line(x0, y, x1, y, "ln thick"));

  // ---------- 1) Mutlak değer: kurma ve ters soru ----------
  const MO = [
    // --- iki V grafiğinin kesişimi ---
    K({ a: { min: 2, max: 7 }, e: { values: [-2, -1, 1, 2] }, c: { min: 3, max: 10 }, b: "a + e", x: "4 * a - 2 * b", d1: "2 * a", d2: "2 * b", d3: "2 * a - b + c", d4: "4 * a - 2 * b + 2 * c" }, ["c > 2 * abs(a - b)", "b > 0"],
      T("f(x) = 2|x − {a}| ve g(x) = |x − {b}| + {c} fonksiyonlarının grafikleri iki noktada kesişiyor (şekil). Bu iki noktanın apsisleri toplamı kaçtır?",
        "The graphs of f(x) = 2|x − {a}| and g(x) = |x − {b}| + {c} meet in two points (figure). What is the sum of the x-coordinates of these points?",
        "Die Graphen von f(x) = 2|x − {a}| und g(x) = |x − {b}| + {c} schneiden sich in zwei Punkten (Abbildung). Wie groß ist die Summe der x-Koordinaten dieser Punkte?"),
      L3(["Sağdaki kesişimde 2(x − {a}) = x − {b} + {c}: x = {=2*a-b+c}.", "Soldaki kesişimde 2({a} − x) = {b} − x + {c}: x = {=2*a-b-c}.", "Apsisler {=2*a-b-c} ve {=2*a-b+c}; toplamları {x}."],
        ["Right intersection: 2(x − {a}) = x − {b} + {c}, x = {=2*a-b+c}.", "Left intersection: 2({a} − x) = {b} − x + {c}, x = {=2*a-b-c}.", "The x-coordinates are {=2*a-b-c} and {=2*a-b+c}; their sum is {x}."],
        ["Rechter Schnittpunkt: 2(x − {a}) = x − {b} + {c}, x = {=2*a-b+c}.", "Linker Schnittpunkt: 2({a} − x) = {b} − x + {c}, x = {=2*a-b-c}.", "Die x-Werte sind {=2*a-b-c} und {=2*a-b+c}; ihre Summe ist {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 200), xl = 2 * v.a - v.b - v.c, xr = 2 * v.a - v.b + v.c, lo = Math.min(xl, 0) - 1.5, hi = xr + 1.5;
        const F = (x) => 2 * Math.abs(x - v.a), G = (x) => Math.abs(x - v.b) + v.c, top = Math.max(G(xl), G(xr)) + 2;
        const p = duzlem(f, s, lo, hi, 0, top, { y0: 26, h: 148 });
        const ciz = (fn, k, cls) => { const sinir = (x, yon) => { let t = x; while (fn(t) > top) t += yon * 0.05; return t; }; const A = sinir(lo, 1), B = sinir(hi, -1); return f.polyline([[p.X(A), p.Y(fn(A))], [p.X(k), p.Y(fn(k))], [p.X(B), p.Y(fn(B))]], cls); };
        s.add(ciz(F, v.a, "plot"), ciz(G, v.b, "ln"));
        nokta(f, s, p.P(xl, F(xl))); nokta(f, s, p.P(xr, F(xr)));
        s.add(et(f, p.X(v.a), p.Y(0) + 14, "y = f(x)"), et(f, p.X(v.b) - p.X(0) > 75 ? p.X(v.b) : Math.max(p.X(v.b), p.X(0) + 6), p.Y(v.c) - 40, "y = g(x)", { a: p.X(v.b) - p.X(0) > 75 ? "end" : "start" }));
        return s;
      } }),
    // --- |parabol|: tepeden m'yi bulma ---
    K({ p: { min: 3, max: 12 }, w: { min: 2, max: 6 }, s: "2 * p", h: "w * w", x: "p * p - w * w", d1: "p * p + w * w", d2: "p * p", d3: "s * s - w * w", d4: "w * w + p" }, ["p > w"],
      T("y = |x² − {s}x + m| fonksiyonunun grafiği x eksenine iki noktada değiyor ve bu iki nokta arasında kalan tepenin yüksekliği {h} birimdir (şekil). Buna göre m kaçtır?",
        "The graph of y = |x² − {s}x + m| touches the x-axis at two points, and the hump between these points has height {h} (figure). What is m?",
        "Der Graph von y = |x² − {s}x + m| berührt die x-Achse in zwei Punkten; der Höcker dazwischen hat die Höhe {h} (Abbildung). Wie groß ist m?"),
      L3(["x² − {s}x + m parabolünün tepe noktası x = {p} dedir; en küçük değer m − {=p*p} olur.", "Yansıyan tepe yüksekliği {=p*p} − m = {h}.", "m = {=p*p} − {h} = {x}."],
        ["The vertex of x² − {s}x + m is at x = {p}; the minimum is m − {=p*p}.", "The reflected hump has height {=p*p} − m = {h}.", "m = {=p*p} − {h} = {x}."],
        ["Der Scheitel von x² − {s}x + m liegt bei x = {p}; das Minimum ist m − {=p*p}.", "Der gespiegelte Höcker hat die Höhe {=p*p} − m = {h}.", "m = {=p*p} − {h} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 190), lo = v.p - v.w - 1.3, hi = v.p + v.w + 1.3, F = (x) => Math.abs((x - v.p) * (x - v.p) - v.w * v.w), top = Math.max(F(hi), v.h) * 1.12;
        const k = duzlem(f, s, Math.min(lo, -0.6), hi, 0, top, { y0: 26, h: 134 });
        s.add(k.egri(F, lo, hi), f.line(k.X(v.p), k.Y(v.h), k.X(v.p), k.Y(0), "dash"));
        nokta(f, s, k.P(v.p - v.w, 0)); nokta(f, s, k.P(v.p + v.w, 0)); nokta(f, s, k.P(v.p, v.h));
        s.add(et(f, k.X(v.p), k.Y(v.h) - 11, L(f, "yükseklik ", "height ", "Höhe ") + v.h));
        return s;
      } }),
    // --- g(x) = f(|x|) ---
    K({ p: { min: 3, max: 8 }, q: { min: 2, max: 12 }, x: "p * p - 1", d1: "p * p", d2: "p * p + 1", d3: "q - 1", d4: "2 * p - 1" }, [],
      T("Şekilde f(x) = x² − {=2*p}x + {q} parabolü verilmiştir. g(x) = f(|x|) olduğuna göre g(x) = k denkleminin dört farklı gerçek kökünün bulunmasını sağlayan kaç tam sayı k vardır?",
        "The figure shows f(x) = x² − {=2*p}x + {q}. Let g(x) = f(|x|). For how many integers k does g(x) = k have four distinct real roots?",
        "Die Abbildung zeigt f(x) = x² − {=2*p}x + {q}. Sei g(x) = f(|x|). Für wie viele ganze Zahlen k hat g(x) = k vier verschiedene reelle Lösungen?"),
      L3(["g grafiği, f grafiğinin x ≥ 0 parçası ile bunun y eksenine göre yansımasıdır.", "Dört kök için doğru, tepe değeri {=q-p*p} ile y eksenindeki değer {q} arasında olmalıdır.", "{=q-p*p} < k < {q} aralığında {x} tam sayı vardır."],
        ["The graph of g is the part x ≥ 0 of f together with its mirror image in the y-axis.", "Four roots need k between the minimum {=q-p*p} and the value {q} on the y-axis.", "The interval {=q-p*p} < k < {q} holds {x} integers."],
        ["Der Graph von g ist der Teil x ≥ 0 von f mit dessen Spiegelbild an der y-Achse.", "Vier Lösungen brauchen k zwischen dem Minimum {=q-p*p} und dem Wert {q} auf der y-Achse.", "Im Intervall {=q-p*p} < k < {q} liegen {x} ganze Zahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 200), F = (x) => x * x - 2 * v.p * x + v.q, lo = -0.9, hi = 2 * v.p + 0.9, top = Math.max(F(lo), F(hi)), bot = F(v.p);
        const k = duzlem(f, s, lo - 1.5, hi, Math.min(bot - 2, -2), top + 2, { y0: 26, h: 150 });
        s.add(k.egri(F, lo, hi), f.line(k.X(v.p), k.Y(bot), k.X(v.p), k.Y(0), "dash"));
        nokta(f, s, k.P(0, v.q)); nokta(f, s, k.P(v.p, bot));
        s.add(et(f, k.X(v.p), k.Y(bot) + 13, "T"), et(f, k.X(0) - 7, k.Y(v.q) - 3, String(v.q), { a: "end" }), et(f, k.X(hi) - 16, k.Y(F(hi)) + 6, "f", { a: "end" }));
        return s;
      } }),
    // --- iki istasyon: ortak kapsama ---
    K({ a: { min: 10, max: 30 }, u: { min: 9, max: 20 }, r: { min: 6, max: 12 }, o: { min: 2, max: 5 }, b: "a + u", x: "o + u - r", d1: "o", d2: "u - r", d3: "o + u", d4: "u - o + r" }, ["r < u", "o < r", "o + u - r > o"],
      T("Düz bir yolun {a}. km'sindeki A vericisi, |x − {a}| ≤ {r} koşulunu sağlayan x km noktalarını kapsıyor. {b}. km'deki B vericisi ise |x − {b}| ≤ s noktalarını kapsıyor (şekil). İki vericinin ortak kapsadığı yol bölümü {o} km olduğuna göre s kaçtır? (s < {u})",
        "Transmitter A at km {a} of a straight road covers the points x km with |x − {a}| ≤ {r}. Transmitter B at km {b} covers |x − {b}| ≤ s (figure). The stretch covered by both is {o} km long. What is s? (s < {u})",
        "Sender A bei km {a} einer geraden Straße deckt die Punkte x km mit |x − {a}| ≤ {r} ab. Sender B bei km {b} deckt |x − {b}| ≤ s ab (Abbildung). Der gemeinsam abgedeckte Abschnitt ist {o} km lang. Wie groß ist s? (s < {u})"),
      L3(["A'nın kapsadığı aralık [{=a-r}, {=a+r}], B'ninki [{b} − s, {b} + s].", "s < {u} olduğundan ortak bölüm [{b} − s, {=a+r}] olur.", "{=a+r} − ({b} − s) = {o} ise s = {x}."],
        ["A covers [{=a-r}, {=a+r}], B covers [{b} − s, {b} + s].", "Since s < {u}, the common part is [{b} − s, {=a+r}].", "{=a+r} − ({b} − s) = {o} gives s = {x}."],
        ["A deckt [{=a-r}, {=a+r}] ab, B [{b} − s, {b} + s].", "Wegen s < {u} ist der gemeinsame Teil [{b} − s, {=a+r}].", "{=a+r} − ({b} − s) = {o} ergibt s = {x}."]),
      { unit: "km", figure: (v, f) => {
        const s = f.svg(320, 130), lo = v.a - v.r - 2, hi = v.b + v.r + 2, X = (x) => 16 + ((x - lo) / (hi - lo)) * 288;
        yol(f, s, 76, 10, 310);
        s.add(f.line(X(v.a - v.r), 54, X(v.a + v.r), 54, "plot"), f.line(X(v.a - v.r), 48, X(v.a - v.r), 60, "plot"), f.line(X(v.a + v.r), 48, X(v.a + v.r), 60, "plot"));
        nokta(f, s, [X(v.a), 76]); nokta(f, s, [X(v.b), 76]);
        s.add(et(f, X(v.a), 93, "A"), et(f, X(v.b), 93, "B"), et(f, X(v.a), 108, v.a + " km"), et(f, X(v.b), 108, v.b + " km"), et(f, X(v.a), 36, "|x − " + v.a + "| ≤ " + v.r), et(f, X(v.b), 58, "s = ?"));
        return s;
      } }),
    // --- eşkenar dörtgen bölge ---
    K({ a: { min: 1, max: 9 }, r: { min: 3, max: 8 }, S: "2 * r * r", x: "a + r", d1: "a + S / 2", d2: "a + 2 * r", d3: "r", d4: "a + S / 4" }, [],
      T("|x − {a}| + |y| ≤ r eşitsizliğini sağlayan (x, y) noktalarının oluşturduğu bölgenin alanı {S} birimkaredir (şekil). Bu bölgedeki noktaların apsisi en çok kaç olur?",
        "The region of points (x, y) with |x − {a}| + |y| ≤ r has area {S} (figure). What is the greatest x-coordinate of a point of this region?",
        "Das Gebiet der Punkte (x, y) mit |x − {a}| + |y| ≤ r hat den Flächeninhalt {S} (Abbildung). Wie groß ist die größte x-Koordinate eines Punktes dieses Gebiets?"),
      L3(["Bölge, merkezi ({a}, 0) olan ve köşegen uzunlukları 2r olan bir karedir; alanı 2r² dir.", "2r² = {S} ise r = {r}.", "En büyük apsis {a} + {r} = {x}."],
        ["The region is a square with centre ({a}, 0) and diagonals 2r; its area is 2r².", "2r² = {S} gives r = {r}.", "The greatest x is {a} + {r} = {x}."],
        ["Das Gebiet ist ein Quadrat mit Mitte ({a}, 0) und Diagonalen 2r; Fläche 2r².", "2r² = {S} ergibt r = {r}.", "Das größte x ist {a} + {r} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 200), lo = Math.min(v.a - v.r, 0) - 1, hi = v.a + v.r + 1, b = 2 * v.r + 2, k = Math.min(250 / (hi - lo), 144 / b);
        const O = [160 - ((hi + lo) / 2) * k, 104], P = (x, y) => [O[0] + x * k, O[1] - y * k];
        const q = [P(v.a - v.r, 0), P(v.a, v.r), P(v.a + v.r, 0), P(v.a, -v.r)];
        s.add(f.poly(q, "liq"), f.polyline([...q, q[0]], "ln"), f.arrow(P(lo, 0)[0], O[1], P(hi, 0)[0] + 16, O[1], "thin"), f.arrow(O[0], O[1] + 80, O[0], 16, "thin"));
        nokta(f, s, P(v.a, 0));
        s.add(f.text(P(hi, 0)[0] + 14, O[1] + 13, "x", { size: 11 }), f.text(O[0] - 8, 18, "y", { size: 11, a: "end" }), et(f, P(v.a, 0)[0], O[1] - 12, "M(" + v.a + ", 0)"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-mutlak-orta-bes", topic: "mat-mutlak", level: 2, ...MO[0], scenarios: [{}, ...MO.slice(1)] });

  // ---------- 2) Problem kurma (orta) ----------
  const PO = [
    // --- tren: direk ve tünel ---
    K({ v: { values: [15, 18, 20, 24, 25, 30] }, t1: { min: 6, max: 12 }, m: { min: 2, max: 5 }, l: "v * t1", L: "v * t1 * m", t2: "t1 * (m + 1)", x: "l", d1: "L / t2", d2: "L * t1 / t2", d3: "L * t1 / (t1 + t2)", d4: "L + l" }, ["l >= 90", "l <= 300", "d1 == round(d1)", "d2 == round(d2)", "d3 == round(d3)"],
      T("Sabit hızla giden bir tren, yol kenarındaki bir direğin önünden {t1} saniyede, {L} m uzunluğundaki bir tünelden (ön ucu tünele girdiği andan arka ucu çıktığı ana kadar) {t2} saniyede geçiyor. Trenin boyu kaç metredir?",
        "A train at constant speed passes a pole in {t1} seconds and a {L} m tunnel (from the front entering until the rear leaving) in {t2} seconds. How long is the train in metres?",
        "Ein Zug fährt mit konstanter Geschwindigkeit in {t1} Sekunden an einem Mast vorbei und in {t2} Sekunden durch einen {L} m langen Tunnel (von der Einfahrt der Spitze bis zur Ausfahrt des Endes). Wie lang ist der Zug in Metern?"),
      L3(["Trenin boyu ℓ ise tünelde alınan yol ℓ + {L}, direkte alınan yol ℓ kadardır.", "Hız sabit: ℓ : {t1} = (ℓ + {L}) : {t2}.", "{=t2-t1} · ℓ = {=L*t1} ise ℓ = {x} m."],
        ["If the train is ℓ long, it covers ℓ + {L} in the tunnel and ℓ at the pole.", "Constant speed: ℓ : {t1} = (ℓ + {L}) : {t2}.", "{=t2-t1} · ℓ = {=L*t1}, so ℓ = {x} m."],
        ["Ist der Zug ℓ lang, fährt er im Tunnel ℓ + {L}, am Mast ℓ.", "Konstante Geschwindigkeit: ℓ : {t1} = (ℓ + {L}) : {t2}.", "{=t2-t1} · ℓ = {=L*t1}, also ℓ = {x} m."]),
      { unit: "m", figure: (v, f) => {
        const s = f.svg(320, 116);
        s.add(f.line(10, 80, 310, 80, "ln thick"));
        kutu(f, s, 20, 58, 76, 20, "liq"); s.add(f.line(120, 80, 120, 34, "ln thick"));
        s.add(f.path("M168,80 L168,52 Q224,22 280,52 L280,80", "ln thick"), f.dimH(168, 280, 92, v.L + " m", true), et(f, 58, 68, L(f, "tren", "train", "Zug")), et(f, 120, 24, L(f, "direk", "pole", "Mast")), et(f, 224, 28, L(f, "tünel", "tunnel", "Tunnel")));
        return s;
      } }),
    // --- zincir indirim + kupon: ters ---
    K({ i: { min: 1, max: 4 }, t: { min: 2, max: 12 }, a: "pick(i, 20, 25, 10, 40)", b: "pick(i, 25, 20, 30, 25)", u: "pick(i, 100, 100, 100, 100)", P: "u * t", c: { values: [10, 20, 30] }, S: "P * (100 - a) * (100 - b) / 10000 - c", x: "P", d1: "round(S * 100 / (100 - a - b))", d2: "round(S * (100 + a) * (100 + b) / 10000) + c", d3: "round((S + c) * 100 / (100 - a))", d4: "S + c + P * (a + b) / 100" }, ["S > 0"],
      T("Bir mağaza bir montun etiket fiyatından önce %{a}, kalan tutardan ayrıca %{b} indirim yapıyor; kasada {c} TL'lik hediye çeki de düşülüyor (şekil). Müşteri {S} TL ödediğine göre montun etiket fiyatı kaç TL'dir?",
        "A shop takes {a}% off the price tag of a jacket, then another {b}% off the reduced price, and finally subtracts a {c} TL voucher (figure). The customer pays {S} TL. What is the tag price in TL?",
        "Ein Geschäft gibt auf den Preis einer Jacke zuerst {a} % und dann {b} % auf den reduzierten Preis; an der Kasse wird noch ein {c}-TL-Gutschein abgezogen (Abbildung). Der Kunde zahlt {S} TL. Wie hoch war der Etikettpreis (TL)?"),
      L3(["Çek düşülmeden önce tutar {S} + {c} = {=S+c} TL'dir.", "İki indirimden sonra etiket fiyatının yüzde {=(100-a)*(100-b)/100} kadarı kalır.", "Etiket fiyatı {=S+c} : {=(100-a)*(100-b)/100} · 100 = {x} TL."],
        ["Before the voucher the amount was {S} + {c} = {=S+c} TL.", "After both discounts {=(100-a)*(100-b)/100}% of the price remains.", "Price = {=S+c} : {=(100-a)*(100-b)/100} · 100 = {x} TL."],
        ["Vor dem Gutschein waren es {S} + {c} = {=S+c} TL.", "Nach beiden Rabatten bleiben {=(100-a)*(100-b)/100} % des Preises.", "Preis = {=S+c} : {=(100-a)*(100-b)/100} · 100 = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 108), xs = [8, 90, 172, 254];
        [["?", "TL"], [L(f, "−%" + v.a, "−" + v.a + "%", "−" + v.a + " %"), ""], [L(f, "−%" + v.b, "−" + v.b + "%", "−" + v.b + " %"), ""], ["−" + v.c + " TL", ""]].forEach(([u], i) => { kutu(f, s, xs[i], 30, 58, 34, i ? "liq" : "obj"); s.add(et(f, xs[i] + 29, 47, i ? u : "? TL")); if (i < 3) s.add(f.arrow(xs[i] + 61, 47, xs[i] + 80, 47, "thin")); });
        s.add(et(f, 37, 18, L(f, "etiket", "tag", "Etikett")), et(f, 283, 18, L(f, "çek", "voucher", "Gutschein")), et(f, 160, 88, L(f, "ödenen: ", "paid: ", "gezahlt: ") + v.S + " TL"));
        return s;
      } }),
    // --- atış: aynı yükseklik iki kez ---
    K({ t1: { min: 1, max: 3 }, d: { values: [2, 4] }, h: { min: 2, max: 20 }, t2: "t1 + d", m: "(t1 + t2) / 2", x: "h + 5 * m * m", d1: "h + 5 * t1 * t2", d2: "5 * m * m", d3: "h + 5 * t2 * t2", d4: "h + 10 * m * m" }, [],
      T("{h} m yükseklikteki bir terastan yukarı atılan bir topun t saniye sonraki yerden yüksekliği h(t) = −5t² + vt + {h} metredir. Top, atıldıktan {t1} ve {t2} saniye sonra aynı yüksekliktedir (şekil). Topun çıktığı en büyük yükseklik kaç metredir?",
        "A ball thrown up from a terrace {h} m high has height h(t) = −5t² + vt + {h} metres after t seconds. It is at the same height after {t1} and {t2} seconds (figure). What is its greatest height in metres?",
        "Ein von einer {h} m hohen Terrasse hochgeworfener Ball hat nach t Sekunden die Höhe h(t) = −5t² + vt + {h} Meter. Nach {t1} und {t2} Sekunden ist er gleich hoch (Abbildung). Wie groß ist seine größte Höhe in Metern?"),
      L3(["Aynı yükseklikteki iki anın ortası tepe anıdır: ({t1} + {t2}) / 2 = {m} sn.", "Tepe anı v / 10 olduğundan v = {=10*m}.", "h({m}) = −{=5*m*m} + {=10*m*m} + {h} = {x} m."],
        ["The midpoint of the two times is the vertex time: ({t1} + {t2}) / 2 = {m} s.", "The vertex time is v / 10, so v = {=10*m}.", "h({m}) = −{=5*m*m} + {=10*m*m} + {h} = {x} m."],
        ["Die Mitte der beiden Zeiten ist die Scheitelzeit: ({t1} + {t2}) / 2 = {m} s.", "Die Scheitelzeit ist v / 10, also v = {=10*m}.", "h({m}) = −{=5*m*m} + {=10*m*m} + {h} = {x} m."]),
      { unit: "m", figure: (v, f) => {
        const s = f.svg(320, 198), w = 10 * v.m, F = (t) => -5 * t * t + w * t + v.h, son = v.m + Math.sqrt(v.m * v.m + v.h / 5);
        const k = duzlem(f, s, -0.3, son + 0.3, 0, F(v.m) * 1.15, { y0: 26, h: 134, xad: "t", yad: "h" }), y = F(v.t1);
        s.add(k.egri(F, 0, son), f.line(k.X(0), k.Y(y), k.X(v.t2), k.Y(y), "dash"), f.line(k.X(v.t1), k.Y(y), k.X(v.t1), k.Y(0), "dash"), f.line(k.X(v.t2), k.Y(y), k.X(v.t2), k.Y(0), "dash"));
        nokta(f, s, k.P(v.t1, y)); nokta(f, s, k.P(v.t2, y)); nokta(f, s, k.P(0, v.h));
        s.add(et(f, k.X(v.t1), k.Y(0) + 13, String(v.t1)), et(f, k.X(v.t2), k.Y(0) + 13, String(v.t2)), et(f, k.X(0) - 8, k.Y(v.h) - 2, String(v.h), { a: "end" }));
        return s;
      } }),
    // --- bilet satışı ---
    K({ p: { values: [20, 30, 40, 50, 60] }, q: "p / 2", o: { min: 15, max: 60 }, n: { min: 70, max: 140 }, G: "o * q + (n - o) * p", x: "o", d1: "n - o", d2: "G / (p + q)", d3: "(n * p - G) / p", d4: "(G - n * q) / p" }, ["o < n", "d2 == round(d2)", "d3 == round(d3)", "d4 == round(d4)"],
      T("Bir gösteride tam bilet {p} TL, öğrenci bileti bunun yarısıdır. Toplam {n} bilet satılmış ve {G} TL gelir elde edilmiştir (şekil). Kaç öğrenci bileti satılmıştır?",
        "At a show a full ticket costs {p} TL, a student ticket half as much. {n} tickets were sold for {G} TL in total (figure). How many student tickets were sold?",
        "Bei einer Vorstellung kostet die volle Karte {p} TL, die Schülerkarte die Hälfte. Insgesamt wurden {n} Karten für {G} TL verkauft (Abbildung). Wie viele Schülerkarten wurden verkauft?"),
      L3(["Bütün biletler tam olsaydı gelir {n} · {p} = {=n*p} TL olurdu.", "Her öğrenci bileti geliri {p} − {q} = {=p-q} TL azaltır.", "Öğrenci bileti sayısı ({=n*p} − {G}) : {=p-q} = {x}."],
        ["If all tickets were full price, the revenue would be {n} · {p} = {=n*p} TL.", "Each student ticket lowers it by {p} − {q} = {=p-q} TL.", "Student tickets: ({=n*p} − {G}) : {=p-q} = {x}."],
        ["Wären alle Karten voll, wäre die Einnahme {n} · {p} = {=n*p} TL.", "Jede Schülerkarte senkt sie um {p} − {q} = {=p-q} TL.", "Schülerkarten: ({=n*p} − {G}) : {=p-q} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 132);
        kutu(f, s, 14, 16, 130, 56, "liq"); kutu(f, s, 176, 16, 130, 56, "obj");
        s.add(f.line(36, 16, 36, 72, "dash"), f.line(198, 16, 198, 72, "dash"), et(f, 90, 34, L(f, "TAM", "FULL", "VOLL")), et(f, 90, 55, v.p + " TL"), et(f, 252, 34, L(f, "ÖĞRENCİ", "STUDENT", "SCHÜLER")), et(f, 252, 55, v.q + " TL"));
        s.add(et(f, 160, 96, L(f, "satılan bilet: ", "tickets sold: ", "verkaufte Karten: ") + v.n), et(f, 160, 116, L(f, "toplam gelir: ", "total revenue: ", "Einnahmen: ") + v.G + " TL"));
        return s;
      } }),
    // --- okuma planı ---
    K({ p: { values: [12, 15, 20, 24, 30] }, k: { values: [3, 4, 5, 6, 8, 10] }, e: { values: [1, 2, 3] }, d: { values: [2, 3, 4, 5] }, D: "d + e * (p + k) / k", N: "p * D", x: "N", d1: "p * (D - d)", d2: "p * (d + e)", d3: "(p + k) * D", d4: "p * d + (p + k) * (D - d)" }, ["(e * (p + k)) % k == 0", "e < D - d", "N <= 600"],
      T("Bir öğrenci bir kitabı günde {p} sayfa okuyarak bitirmeyi planlıyor. İlk {d} gün plana uyuyor, sonraki günlerde günde {k} sayfa fazla okuyor ve kitabı planladığından {e} gün erken bitiriyor (şekil). Kitap kaç sayfadır?",
        "A student plans to read a book at {p} pages a day. She keeps to the plan for the first {d} days, then reads {k} more pages a day and finishes {e} days earlier than planned (figure). How many pages does the book have?",
        "Eine Schülerin will ein Buch mit {p} Seiten pro Tag lesen. Die ersten {d} Tage hält sie den Plan ein, danach liest sie täglich {k} Seiten mehr und ist {e} Tage früher fertig (Abbildung). Wie viele Seiten hat das Buch?"),
      L3(["İlk {d} günden sonra planda x gün kalsın; kalan sayfa {p}x olur.", "Yeni hızla {p}x = {=p+k} · (x − {e}), buradan x = {=D-d}.", "Kitap {p} · ({d} + {=D-d}) = {x} sayfadır."],
        ["Let x days remain in the plan after the first {d}; {p}x pages are left.", "At the new pace {p}x = {=p+k} · (x − {e}), so x = {=D-d}.", "The book has {p} · ({d} + {=D-d}) = {x} pages."],
        ["Nach den ersten {d} Tagen seien planmäßig x Tage übrig; es fehlen {p}x Seiten.", "Mit neuem Tempo {p}x = {=p+k} · (x − {e}), also x = {=D-d}.", "Das Buch hat {p} · ({d} + {=D-d}) = {x} Seiten."]),
      { figure: (v, f) => {
        const s = f.svg(320, 116), X = (g) => 52 + (g / v.D) * 248, F = v.D - v.e;
        kutu(f, s, 52, 22, X(v.D) - 52, 20, "liq"); kutu(f, s, 52, 66, X(F) - 52, 20, "liq2"); s.add(f.line(X(v.d), 16, X(v.d), 92, "dash"));
        s.add(et(f, 24, 32, L(f, "plan", "plan", "Plan")), et(f, 24, 76, L(f, "gerçek", "real", "real"), { size: 10 }), et(f, X(v.d / 2), 32, String(v.p)), et(f, X(v.d / 2), 76, String(v.p)), et(f, X((v.d + F) / 2), 76, v.p + " + " + v.k), et(f, X(v.d), 106, v.d + L(f, ". gün sonu", " days", " Tage")), et(f, (X(F) + X(v.D)) / 2, 54, "−" + v.e + L(f, " gün", " d", " T")));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-orta-bes", topic: "mat-problemler", level: 2, ...PO[0], scenarios: [{}, ...PO.slice(1)] });

  // ---------- 3) İki adımlı problemler ----------
  const PZ = [
    // --- duvar uzunluğu sınırlı ağıl ---
    K({ W: { values: [8, 10, 12, 14, 16, 18, 20] }, t: { min: 3, max: 14 }, Lm: "W + 4 * t + 2 * W", y: "(Lm - W) / 2", x: "W * y", d1: "Lm * Lm / 8", d2: "W * (Lm - W)", d3: "W * (Lm - 2 * W)", d4: "Lm * W / 2" }, ["y == round(y)", "4 * W < Lm", "d1 == round(d1)"],
      T("Bir çiftçi {W} m uzunluğundaki düz bir duvarın önüne dikdörtgen biçimli bir ağıl yapacak; duvarla çakışan kenar en çok duvar kadar olabilir ve o kenara tel çekilmeyecek, öteki üç kenar için toplam {Lm} m tel kullanılacaktır (şekil). Ağılın alanı en çok kaç m² olur?",
        "A farmer builds a rectangular pen against a straight wall {W} m long; the side on the wall can be no longer than the wall and needs no wire, and {Lm} m of wire is used for the other three sides (figure). What is the largest possible area in m²?",
        "Ein Bauer baut ein rechteckiges Gehege an eine gerade {W} m lange Mauer; die Seite an der Mauer ist höchstens so lang wie die Mauer und braucht keinen Draht, für die übrigen drei Seiten werden {Lm} m Draht benutzt (Abbildung). Wie groß kann die Fläche höchstens sein (m²)?"),
      L3(["Duvar boyunca kenar u ise öteki kenarlar ({Lm} − u)/2; alan u · ({Lm} − u)/2 olur ve tepe u = {=Lm/2} dedir.", "u ≤ {W} olduğundan alan bu aralıkta artar; en büyük değer u = {W} için alınır.", "Alan = {W} · {y} = {x} m²."],
        ["With u along the wall the other sides are ({Lm} − u)/2; the area u · ({Lm} − u)/2 peaks at u = {=Lm/2}.", "Since u ≤ {W}, the area still rises there, so the maximum is at u = {W}.", "Area = {W} · {y} = {x} m²."],
        ["Mit u an der Mauer sind die anderen Seiten ({Lm} − u)/2; die Fläche u · ({Lm} − u)/2 hat ihr Maximum bei u = {=Lm/2}.", "Wegen u ≤ {W} wächst sie dort noch, das Maximum liegt bei u = {W}.", "Fläche = {W} · {y} = {x} m²."]),
      { unit: "m²", figure: (v, f) => {
        const s = f.svg(320, 160);
        s.add(f.line(40, 36, 280, 36, "ln thick"), f.rect(70, 36, 180, 80, "liq"), f.polyline([[70, 36], [70, 116], [250, 116], [250, 36]], "plot"));
        for (let x = 44; x < 280; x += 14) s.add(f.line(x, 36, x + 8, 28, "thin"));
        s.add(f.dimH(40, 280, 18, L(f, "duvar ", "wall ", "Mauer ") + v.W + " m"), et(f, 160, 136, L(f, "tel: toplam ", "wire: total ", "Draht: gesamt ") + v.Lm + " m"), et(f, 160, 76, L(f, "ağıl", "pen", "Gehege")));
        return s;
      } }),
    // --- sonradan çıkan araç ---
    K({ v1: { values: [40, 45, 50, 60, 70] }, dv: { values: [10, 15, 20, 30] }, h: { values: [1, 2, 3] }, m: { min: 1, max: 6 }, v2: "v1 + dv", se: "dv * m", x: "(v1 * h + se) / dv", d1: "v1 * h / dv", d2: "se / dv + h", d3: "(v1 * h + se) / v2", d4: "x + h" }, ["x == round(2 * x) / 2", "d1 == round(2 * d1) / 2", "x <= 9"],
      T("Bir bisiklet yarışı düzenleyicisinin aracı saatte {v1} km sabit hızla yola çıkıyor. {h} saat sonra aynı yerden aynı yönde saatte {v2} km sabit hızla bir motosiklet yola çıkıyor. Motosiklet araca yetişip onu geçtikten sonra, motosikletin araçtan {se} km önde olması için motosikletin yola çıkışından itibaren kaç saat geçmelidir?",
        "A support vehicle sets off at {v1} km/h. {h} hours later a motorcycle leaves the same place in the same direction at {v2} km/h. It catches up, overtakes and pulls ahead. How many hours after the motorcycle starts is it {se} km ahead of the vehicle?",
        "Ein Begleitfahrzeug startet mit {v1} km/h. {h} Stunden später startet ein Motorrad am selben Ort in dieselbe Richtung mit {v2} km/h. Es holt auf und überholt. Wie viele Stunden nach dem Start des Motorrads liegt es {se} km vor dem Fahrzeug?"),
      L3(["Motosiklet çıktığında araç {v1} · {h} = {=v1*h} km öndedir.", "Motosiklet saatte {v2} − {v1} = {dv} km yaklaşıp sonra uzaklaşır; kapatacağı toplam yol {=v1*h} + {se} km.", "Süre ({=v1*h} + {se}) : {dv} = {x} saat."],
        ["When the motorcycle starts, the vehicle is {v1} · {h} = {=v1*h} km ahead.", "The gap changes by {v2} − {v1} = {dv} km per hour; total to cover {=v1*h} + {se} km.", "Time ({=v1*h} + {se}) : {dv} = {x} h."],
        ["Beim Start des Motorrads ist das Fahrzeug {v1} · {h} = {=v1*h} km voraus.", "Der Abstand ändert sich um {v2} − {v1} = {dv} km pro Stunde; zu überwinden {=v1*h} + {se} km.", "Zeit ({=v1*h} + {se}) : {dv} = {x} h."]),
      { unit: "sa", kesir: true, figure: (v, f) => {
        const s = f.svg(320, 112), a = 40 + 80;
        s.add(f.line(10, 74, 310, 74, "ln thick"));
        nokta(f, s, [40, 74]); kutu(f, s, 176, 52, 36, 20, "liq"); kutu(f, s, 52, 54, 24, 18, "liq2");
        s.add(f.arrow(214, 62, 252, 62, "plot"), f.arrow(78, 62, 120, 62, "plot"), et(f, 194, 38, v.v1 + L(f, " km/sa", " km/h", " km/h")), et(f, 80, 38, v.v2 + L(f, " km/sa", " km/h", " km/h")), et(f, 40, 92, L(f, "çıkış", "start", "Start")), et(f, 180, 100, L(f, "motor " + v.h + " sa sonra çıkar", "motorcycle starts " + v.h + " h later", "Motorrad " + v.h + " h später"), { size: 10 }));
        return s;
      } }),
    // --- iki kez karışım değiştirme ---
    K({ i: { min: 1, max: 6 }, t: { min: 1, max: 6 }, p: "pick(i, 36, 50, 64, 81, 72, 45)", q: "pick(i, 25, 32, 36, 49, 50, 20)", a: "pick(i, 5, 4, 3, 7, 5, 2)", b: "pick(i, 6, 5, 4, 9, 6, 3)", V: "b * t * 6", x: "V * (b - a) / b", d1: "V * (p - q) / (2 * p)", d2: "V * (p - q) / p", d3: "V * a / b", d4: "V * (p - q) / 100" }, [],
      T("Şeker oranı %{p} olan {V} litre şerbet dolu bir kazandan x litre çekilip yerine su konuluyor. Aynı işlem bir kez daha yapılınca şeker oranı %{q} oluyor (şekil). Buna göre x kaçtır? (Her seferinde iyice karıştırılıyor.)",
        "From a vat holding {V} litres of syrup with {p}% sugar, x litres are drawn off and replaced by water. Doing the same once more leaves {q}% sugar (figure). What is x? (Stirred well each time.)",
        "Aus einem Kessel mit {V} Litern Sirup ({p} % Zucker) werden x Liter entnommen und durch Wasser ersetzt. Nach nochmaligem Wiederholen beträgt der Zuckeranteil {q} % (Abbildung). Wie groß ist x? (Jedes Mal gut gerührt.)"),
      L3(["Her işlemde şekerin (1 − x/{V}) kadarı kalır.", "{p} · (1 − x/{V})² = {q} ise (1 − x/{V})² = {=q}/{p}, buradan 1 − x/{V} = {a}/{b}.", "x = {V} · ({=b-a}/{b}) = {x} L."],
        ["Each operation keeps the fraction (1 − x/{V}) of the sugar.", "{p} · (1 − x/{V})² = {q}, so (1 − x/{V})² = {q}/{p} and 1 − x/{V} = {a}/{b}.", "x = {V} · ({=b-a}/{b}) = {x} L."],
        ["Jeder Vorgang lässt den Anteil (1 − x/{V}) des Zuckers zurück.", "{p} · (1 − x/{V})² = {q}, also (1 − x/{V})² = {q}/{p} und 1 − x/{V} = {a}/{b}.", "x = {V} · ({=b-a}/{b}) = {x} L."]),
      { unit: "L", kesir: true, figure: (v, f) => {
        const s = f.svg(320, 150), kap = (x, o) => { s.add(f.rect(x, 36, 60, 80, "liq"), f.polyline([[x, 30], [x, 116], [x + 60, 116], [x + 60, 30]], "ln thick")); s.add(et(f, x + 30, 76, o)); };
        kap(24, "%" + v.p); kap(130, "?"); kap(236, "%" + v.q);
        s.add(f.arrow(90, 70, 124, 70, "plot"), f.arrow(196, 70, 230, 70, "plot"), et(f, 107, 58, "x L"), et(f, 213, 58, "x L"), et(f, 160, 138, L(f, "kazan: ", "vat: ", "Kessel: ") + v.V + " L"));
        return s;
      } }),
    // --- kapasite sınırlı kâr ---
    K({ P: { values: [60, 72, 80, 90, 100] }, c: { values: [10, 12, 20] }, F: { values: [100, 150, 200, 300] }, Ka: { values: [8, 10, 12, 15, 18, 20] }, h: "(P - c) / 2", x: "Ka * (P - c - Ka) - F", d1: "h * h - F", d2: "Ka * (P - c - Ka)", d3: "Ka * (P - Ka) - F", d4: "Ka * (P - c) - F" }, ["Ka < h", "x > 0", "h == round(h)"],
      T("Bir atölye günde x adet ürünü tanesi ({P} − x) TL'den satıyor; her ürünün maliyeti {c} TL, günlük sabit gider {F} TL'dir. Atölyede günde en çok {Ka} ürün yapılabiliyor (şekil). Günlük kâr en çok kaç TL olur?",
        "A workshop sells x items a day at ({P} − x) TL each; each item costs {c} TL and the daily fixed cost is {F} TL. It can make at most {Ka} items a day (figure). What is the greatest daily profit in TL?",
        "Eine Werkstatt verkauft täglich x Stück zu je ({P} − x) TL; jedes Stück kostet {c} TL, die festen Tageskosten sind {F} TL. Höchstens {Ka} Stück pro Tag sind möglich (Abbildung). Wie groß ist der höchste Tagesgewinn (TL)?"),
      L3(["Kâr K(x) = x({P} − x) − {c}x − {F} = −x² + {=P-c}x − {F}; tepe x = {h} dedir.", "{Ka} < {h} olduğundan kâr üretim sınırına kadar artar.", "K({Ka}) = −{=Ka*Ka} + {=(P-c)*Ka} − {F} = {x} TL."],
        ["Profit K(x) = x({P} − x) − {c}x − {F} = −x² + {=P-c}x − {F}; vertex at x = {h}.", "Since {Ka} < {h}, profit rises up to the capacity.", "K({Ka}) = −{=Ka*Ka} + {=(P-c)*Ka} − {F} = {x} TL."],
        ["Gewinn K(x) = x({P} − x) − {c}x − {F} = −x² + {=P-c}x − {F}; Scheitel bei x = {h}.", "Da {Ka} < {h}, wächst der Gewinn bis zur Kapazität.", "K({Ka}) = −{=Ka*Ka} + {=(P-c)*Ka} − {F} = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 122);
        kutu(f, s, 14, 40, 86, 40, "liq"); kutu(f, s, 118, 40, 86, 40, "obj"); kutu(f, s, 222, 40, 86, 40, "liq2");
        s.add(et(f, 57, 25, L(f, "satış fiyatı", "price", "Preis")), et(f, 57, 60, v.P + " − x TL"), et(f, 161, 25, L(f, "birim maliyet", "unit cost", "Stückkosten")), et(f, 161, 60, v.c + " TL"), et(f, 265, 25, L(f, "sabit gider", "fixed cost", "Fixkosten")), et(f, 265, 60, v.F + " TL"), et(f, 160, 106, L(f, "kapasite: günde en çok ", "capacity: at most ", "Kapazität: höchstens ") + v.Ka + L(f, " adet", " a day", " pro Tag")));
        return s;
      } }),
    // --- iki iskele arasında iki karşılaşma ---
    K({ d1k: { min: 6, max: 20 }, d2k: { min: 3, max: 19 }, x: "3 * d1k - d2k", d1: "d1k + d2k", d2: "2 * d1k + d2k", d3: "3 * d1k", d4: "3 * d1k + d2k" }, ["x > d1k + 2", "x > d2k + 2", "d2k != d1k", "x <= 60"],
      T("İki feribot, A ve B iskelelerinden aynı anda karşılıklı olarak yola çıkıyor ve karşı iskeleye varınca hemen geri dönüyor. Sabit hızlarla giden feribotlar ilk kez A'dan {d1k} km uzakta karşılaşıyor; ikinci karşılaşma, ikisi de birer kez geri döndükten sonra B'den {d2k} km uzakta oluyor (şekil). İki iskele arasındaki uzaklık kaç km'dir?",
        "Two ferries leave piers A and B at the same time towards each other and turn back at once on reaching the other pier. At constant speeds they first meet {d1k} km from A; the second meeting happens after each has turned back once, {d2k} km from B (figure). How far apart are the piers in km?",
        "Zwei Fähren starten gleichzeitig von A und B aufeinander zu und kehren am anderen Anleger sofort um. Bei konstanten Geschwindigkeiten treffen sie sich zum ersten Mal {d1k} km von A; das zweite Treffen liegt, nachdem jede einmal umgekehrt ist, {d2k} km von B entfernt (Abbildung). Wie weit sind die Anleger voneinander entfernt (km)?"),
      L3(["İlk karşılaşmada iki feribot toplam bir iskele arası, ikincide toplam üç iskele arası yol alır.", "Süre 3 katına çıkar; A'dan çıkan feribot 3 · {d1k} = {=3*d1k} km yol almıştır.", "Bu yol uzaklık + {d2k} olduğundan uzaklık {=3*d1k} − {d2k} = {x} km."],
        ["At the first meeting they cover one pier distance together, at the second three.", "Time triples, so the ferry from A has covered 3 · {d1k} = {=3*d1k} km.", "That equals the distance + {d2k}, so distance = {=3*d1k} − {d2k} = {x} km."],
        ["Beim ersten Treffen legen beide zusammen eine Strecke zurück, beim zweiten drei.", "Die Zeit verdreifacht sich, die Fähre aus A hat 3 · {d1k} = {=3*d1k} km zurückgelegt.", "Das ist Strecke + {d2k}, also Strecke = {=3*d1k} − {d2k} = {x} km."]),
      { unit: "km", figure: (v, f) => {
        const s = f.svg(320, 126), p = 0.34, q = 0.72, X = (t) => 36 + t * 248;
        s.add(f.line(36, 66, 284, 66, "ln thick"), f.line(36, 30, 36, 100, "ln thick"), f.line(284, 30, 284, 100, "ln thick"));
        nokta(f, s, [X(p), 66]); nokta(f, s, [X(q), 66], true);
        s.add(et(f, 20, 68, "A"), et(f, 300, 68, "B"), f.dimH(36, X(p), 40, v.d1k + " km"), f.dimH(X(q), 284, 40, v.d2k + " km"), et(f, X(p), 84, L(f, "1. karşılaşma", "1st meeting", "1. Treffen"), { size: 10 }), et(f, X(q), 84, L(f, "2. karşılaşma", "2nd meeting", "2. Treffen"), { size: 10 }), et(f, 160, 114, L(f, "uzaklıklar ölçekli değildir", "not to scale", "nicht maßstäblich"), { size: 10 }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-zor-bes", topic: "mat-problemler", level: 3, ...PZ[0], scenarios: [{}, ...PZ.slice(1)] });
})();
