// MATEMATİK · 11. sınıf (Maarif MAT.11.3.1–11.3.2 trigonometrik denklem problemleri; MAT.11.3.3–11.3.6 üstel ve logaritmik
// fonksiyonların dönüşümleri): öteleme ve yansıma sonrası üstel ve logaritmik grafikler (asimptot, eksen kesişimleri, nokta),
// trigonometrik modellerde birinci kuvvetten denklem (şekilli). Kalıplar 11. sınıfta çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-ustel-log-trig-model.js fonksiyonları sayısal olarak değerlendirir,
// asimptotu çok uzak noktalardan, kesişimleri ince taramayla, trigonometrik anları zaman taramasıyla bulur.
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

  const ust = (f, v, o) => grafik(f, [[(x) => Math.pow(v.a, x - v.h) + v.k, -6, 6]], Object.assign({ x: [-6, 6.5], y: [Math.min(-2, v.k - 2), Math.max(8, v.k + 8)], yatay: [[v.k, "y = " + v.k]], tik: true }, o));
  const lg = (f, v, o) => grafik(f, [[(x) => Math.log(x - v.h) / Math.log(v.a) + v.k, v.h + 0.02, v.h + 12]], Object.assign({ x: [Math.min(-1, v.h - 1), v.h + 12.5], y: [v.k - 5, v.k + 4], isaret: [[v.h, "x = " + v.h]], tik: true }, o));
  const SEKIL = {
    "mat-11-ustel-donusum": [
      (v, f) => ust(f, v, {}),
      (v, f) => ust(f, v, { nokta: [[0, Math.pow(v.a, -v.h) + v.k, ""]] }),
      (v, f) => ust(f, v, { nokta: [[v.h, 1 + v.k, "(" + v.h + ", " + (1 + v.k) + ")"]] }),
      (v, f) => kutu(f, ["f(x) = " + v.a + "<sup>x " + (v.h < 0 ? "+ " + -v.h : "− " + v.h) + "</sup> " + (v.k < 0 ? "− " + -v.k : "+ " + v.k)].map((t) => t.replace("<sup>", "^(").replace("</sup>", ")")), { not: L(f, "g(x) = f(x) ifadesinin x eksenine göre yansıması", "g is the reflection of f in the x-axis", "g ist die Spiegelung von f an der x-Achse") }),
      (v, f) => grafik(f, [[(t) => v.N0 * Math.pow(2, t / v.d), 0, 4 * v.d]], { x: [-0.5, 4 * v.d + 0.5], y: [-v.N0 * 0.5, v.N0 * 17], nokta: [[0, v.N0, String(v.N0)], [v.d, 2 * v.N0, String(2 * v.N0)]], not: L(f, "bakteri sayısı – saat", "bacteria – hours", "Bakterien – Stunden") }),
    ],
    "mat-11-log-donusum": [
      (v, f) => lg(f, v, {}),
      (v, f) => lg(f, v, { nokta: [[v.h + Math.pow(v.a, -v.k), 0, ""]] }),
      (v, f) => lg(f, v, { nokta: [[v.h + v.a, v.k + 1, "(" + (v.h + v.a) + ", " + (v.k + 1) + ")"]] }),
      (v, f) => kutu(f, ["f(x) = log" + "₀₁₂₃₄₅₆₇₈₉"[v.a] + "(x " + (v.h < 0 ? "+ " + -v.h : "− " + v.h) + ") " + (v.k < 0 ? "− " + -v.k : "+ " + v.k)], {}),
      (v, f) => grafik(f, [[(I) => 10 * Math.log10(I), 1, 1e4]], { x: [-200, 10500], y: [-5, 45], not: L(f, "ses düzeyi (dB)", "sound level (dB)", "Schallpegel (dB)") }),
    ],
    "mat-11-trig-model-anlam": [
      (v, f) => grafik(f, [[(t) => v.c - v.r * Math.cos((2 * Math.PI * t) / v.T), 0, v.T]], { x: [-0.5, v.T + 0.5], y: [-1, v.c + v.r + 3], yatay: [[v.c, "h = " + v.c]], not: L(f, "yükseklik (m) – dakika", "height (m) – minutes", "Höhe (m) – Minuten") }),
      (v, f) => grafik(f, [[(t) => v.c + 2 * v.A * Math.sin((2 * Math.PI * t) / v.P), 0, v.P]], { x: [-0.5, v.P + 0.5], y: [0, v.c + 2 * v.A + 2], yatay: [[v.c + v.A, String(v.c + v.A)]], not: L(f, "derinlik (m) – saat", "depth (m) – hours", "Tiefe (m) – Stunden") }),
      (v, f) => grafik(f, [[(t) => v.c + v.A * Math.sin((Math.PI * (t - v.s)) / 6), 0, 12]], { x: [-0.5, 12.5], y: [Math.min(-1, v.c - v.A - 2), v.c + v.A + 3], yatay: [[v.c, String(v.c)]], not: L(f, "sıcaklık (°C) – ay", "temperature (°C) – month", "Temperatur (°C) – Monat") }),
      (v, f) => grafik(f, [[(t) => v.A * Math.sin((2 * Math.PI * t) / v.T), 0, v.T]], { x: [-0.2, v.T + 0.3], y: [-v.A * 1.4, v.A * 1.4], not: L(f, "sapma (cm) – saniye", "displacement (cm) – seconds", "Auslenkung (cm) – Sekunden") }),
      (v, f) => grafik(f, [[(t) => v.c + 2 * v.A * Math.cos((Math.PI * (t - v.s)) / 12), 0, 24]], { x: [-0.5, 24.5], y: [0, v.c + 2 * v.A + 3], yatay: [[v.c - v.A, String(v.c - v.A)]], not: L(f, "elektrik tüketimi – saat", "power use – hours", "Stromverbrauch – Stunden") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  const UF = "{a}<sup>x {if:h < 0|+ {=0-h}|− {h}}</sup> {if:k < 0|− {=0-k}|+ {k}}";
  const LF = "log<sub>{a}</sub>(x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}}";

  // ---------- 1) Üstel fonksiyonun dönüşümleri ----------
  add({
    id: "mat-11-ustel-donusum", topic: "mat-logaritma", level: 2,
    ...K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -3, max: 3 }, k: { min: -4, max: 4 }, x: "a * a + k", d1: "a * a", d2: "a + k", d3: "x + 1", d4: "2 * a + k" }, ["k != 0", "x >= 1", "d2 >= 1"],
      T("Şekilde f(x) = " + UF + " fonksiyonunun grafiği verilmiştir; grafik y = {k} doğrusuna yaklaşıyor. f({=h+2}) kaçtır?",
        "The figure shows the graph of f(x) = " + UF + "; it approaches the line y = {k}. What is f({=h+2})?",
        "Die Abbildung zeigt den Graphen von f(x) = " + UF + "; er nähert sich der Geraden y = {k}. Wie groß ist f({=h+2})?"),
      S(["y = {a}<sup>x</sup> grafiği {h} birim yatay, {k} birim dikey ötelenmiştir; asimptot y = {k}.", "f({=h+2}) = {a}<sup>2</sup> + ({k}).", "= {=a*a} + ({k}) = {x}."],
        ["The graph of y = {a}<sup>x</sup> is shifted {h} units horizontally and {k} units vertically; asymptote y = {k}.", "f({=h+2}) = {a}<sup>2</sup> + ({k}).", "= {=a*a} + ({k}) = {x}."],
        ["Der Graph von y = {a}<sup>x</sup> ist um {h} waagerecht und um {k} senkrecht verschoben; Asymptote y = {k}.", "f({=h+2}) = {a}<sup>2</sup> + ({k}).", "= {=a*a} + ({k}) = {x}."])),
    // Kurgular: ötelenmiş grafikte değer, y eksenini kestiği nokta, noktadan h + k, yansımanın asimptotu, ikiye katlanan bakteri
    scenarios: [
      {},
      K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -3, max: 0 }, k: { min: -3, max: 4 }, x: "pow(a, 0 - h) + k", d1: "pow(a, 0 - h)", d2: "1 + k", d3: "x + 1", d4: "x + a" }, ["x >= 1", "h != 0", "d2 >= 1", "k != 0"],
        T("Şekilde grafiği verilen f(x) = " + UF + " fonksiyonu y eksenini hangi ordinatlı noktada keser?",
          "At which y-value does the graph of f(x) = " + UF + " shown in the figure cross the y-axis?",
          "Bei welchem y-Wert schneidet der abgebildete Graph von f(x) = " + UF + " die y-Achse?"),
        S(["y ekseni üzerinde x = 0'dır.", "f(0) = {a}<sup>{=0-h}</sup> + ({k}) = {=pow(a,0-h)} + ({k}).", "Ordinat {x}."],
          ["On the y-axis x = 0.", "f(0) = {a}<sup>{=0-h}</sup> + ({k}) = {=pow(a,0-h)} + ({k}).", "y-value {x}."],
          ["Auf der y-Achse ist x = 0.", "f(0) = {a}<sup>{=0-h}</sup> + ({k}) = {=pow(a,0-h)} + ({k}).", "y-Wert {x}."])),
      K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -2, max: 4 }, k: { min: -2, max: 4 }, x: "h + k", d1: "h + k + 1", d2: "abs(h - k) + 1", d3: "x + 2", d4: "abs(h) + abs(k) + 3" }, ["x >= 1", "h != 0", "k != 0"],
        T("Şekildeki grafik, y = {a}<sup>x</sup> grafiğinin h birim sağa ve k birim yukarı ötelenmesiyle elde edilen f(x) = {a}<sup>x − h</sup> + k fonksiyonuna aittir; grafik işaretli noktadan geçiyor ve yatay asimptotu kesikli çizgiyle gösteriliyor. h + k kaçtır?",
          "The graph shows f(x) = {a}<sup>x − h</sup> + k, obtained by shifting y = {a}<sup>x</sup> h units right and k units up; it passes through the marked point and its horizontal asymptote is dashed. What is h + k?",
          "Der Graph zeigt f(x) = {a}<sup>x − h</sup> + k, entstanden durch Verschieben von y = {a}<sup>x</sup> um h nach rechts und k nach oben; er geht durch den markierten Punkt, die waagerechte Asymptote ist gestrichelt. Wie groß ist h + k?"),
        S(["Asimptot y = k olduğundan k = {k}.", "x = h için f(h) = 1 + k; işaretli nokta ({h}, {=1+k}) olduğundan h = {h}.", "h + k = {x}."],
          ["The asymptote is y = k, so k = {k}.", "At x = h, f(h) = 1 + k; the marked point is ({h}, {=1+k}), so h = {h}.", "h + k = {x}."],
          ["Die Asymptote ist y = k, also k = {k}.", "Bei x = h ist f(h) = 1 + k; der markierte Punkt ist ({h}, {=1+k}), also h = {h}.", "h + k = {x}."])),
      K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -3, max: 3 }, k: { min: -6, max: -1 }, x: "0 - k", d1: "x + a", d2: "x + 1", d3: "2 * x", d4: "x + 3" }, [],
        T("f(x) = " + UF + " olmak üzere g(x) = −f(x) fonksiyonunun grafiği, f'nin grafiğinin x eksenine göre yansımasıdır. g'nin grafiğinin yaklaştığı yatay doğru y = c olduğuna göre c kaçtır?",
          "Let f(x) = " + UF + ". The graph of g(x) = −f(x) is the reflection of f's graph in the x-axis. g approaches the horizontal line y = c. What is c?",
          "Sei f(x) = " + UF + ". Der Graph von g(x) = −f(x) ist die Spiegelung des Graphen von f an der x-Achse. g nähert sich der waagerechten Geraden y = c. Wie groß ist c?"),
        S(["f'nin yatay asimptotu y = {k}.", "x eksenine göre yansımada her y değeri −y olur.", "g'nin asimptotu y = −({k}) = {x}."],
          ["f's horizontal asymptote is y = {k}.", "Reflecting in the x-axis turns each y into −y.", "g's asymptote is y = −({k}) = {x}."],
          ["Die waagerechte Asymptote von f ist y = {k}.", "Die Spiegelung an der x-Achse macht aus y den Wert −y.", "Asymptote von g: y = −({k}) = {x}."])),
      K({ N0: { min: 2, max: 30 }, d: { min: 1, max: 4 }, x: "8 * N0", d1: "6 * N0", d2: "4 * N0", d3: "16 * N0", d4: "3 * N0" }, [],
        T("Bir kültürdeki bakteri sayısı (bin) N(t) = {N0} · 2<sup>t / {d}</sup> modeline uyuyor; grafik şekildedir. {=3*d} saat sonra bakteri sayısı kaç bindir?",
          "The bacteria count (thousands) follows N(t) = {N0} · 2<sup>t / {d}</sup>; the graph is shown. How many thousand bacteria are there after {=3*d} hours?",
          "Die Bakterienzahl (Tausend) folgt N(t) = {N0} · 2<sup>t / {d}</sup>; der Graph ist abgebildet. Wie viele Tausend Bakterien gibt es nach {=3*d} Stunden?"),
        S(["Grafik, y = 2<sup>t</sup> grafiğinin yatayda {d} kat genişletilmiş ve {N0} katına çıkarılmış hâlidir: her {d} saatte iki katına çıkar.", "{=3*d} saat = 3 katlanma süresi.", "N = {N0} · 2<sup>3</sup> = {x} bin."],
          ["The graph is y = 2<sup>t</sup> stretched horizontally by {d} and scaled by {N0}: it doubles every {d} hours.", "{=3*d} hours = 3 doubling times.", "N = {N0} · 2<sup>3</sup> = {x} thousand."],
          ["Der Graph ist y = 2<sup>t</sup>, waagerecht um {d} gestreckt und mit {N0} multipliziert: alle {d} Stunden Verdopplung.", "{=3*d} Stunden = 3 Verdopplungszeiten.", "N = {N0} · 2<sup>3</sup> = {x} Tausend."])),
    ],
  });

  // ---------- 2) Logaritma fonksiyonunun dönüşümleri ----------
  add({
    id: "mat-11-log-donusum", topic: "mat-logaritma", level: 2,
    ...K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -3, max: 3 }, k: { min: -1, max: 4 }, x: "2 + k", d1: "x + 1", d2: "x + 3", d3: "a * a + k", d4: "x + 5" }, ["x >= 1"],
      T("Şekilde f(x) = " + LF + " fonksiyonunun grafiği verilmiştir; grafik x = {h} doğrusuna yaklaşıyor. f({=h+a*a}) kaçtır?",
        "The figure shows the graph of f(x) = " + LF + "; it approaches the line x = {h}. What is f({=h+a*a})?",
        "Die Abbildung zeigt den Graphen von f(x) = " + LF + "; er nähert sich der Geraden x = {h}. Wie groß ist f({=h+a*a})?"),
      S(["x − ({h}) = {=a*a} = {a}<sup>2</sup>.", "log<sub>{a}</sub> {a}<sup>2</sup> = 2.", "f({=h+a*a}) = 2 + ({k}) = {x}."],
        ["x − ({h}) = {=a*a} = {a}<sup>2</sup>.", "log<sub>{a}</sub> {a}<sup>2</sup> = 2.", "f({=h+a*a}) = 2 + ({k}) = {x}."],
        ["x − ({h}) = {=a*a} = {a}<sup>2</sup>.", "log<sub>{a}</sub> {a}<sup>2</sup> = 2.", "f({=h+a*a}) = 2 + ({k}) = {x}."])),
    // Kurgular: ötelenmiş grafikte değer, x eksenini kestiği nokta, ters fonksiyon değeri, eşitsizlikte tam sayılar, ses düzeyi farkı
    scenarios: [
      {},
      K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -2, max: 4 }, k: { min: -2, max: 0 }, x: "h + pow(a, 0 - k)", d1: "h + 1", d2: "pow(a, 0 - k)", d3: "x + 1", d4: "x + a" }, ["x >= 1", "h != 0", "d2 != d1"],
        T("Şekilde grafiği verilen f(x) = " + LF + " fonksiyonu x eksenini hangi apsisli noktada keser?",
          "At which x-value does the graph of f(x) = " + LF + " shown in the figure cross the x-axis?",
          "Bei welchem x-Wert schneidet der abgebildete Graph von f(x) = " + LF + " die x-Achse?"),
        S(["x ekseninde f(x) = 0: log<sub>{a}</sub>(x − ({h})) = {=0-k}.", "x − ({h}) = {a}<sup>{=0-k}</sup> = {=pow(a,0-k)}.", "x = {x}."],
          ["On the x-axis f(x) = 0: log<sub>{a}</sub>(x − ({h})) = {=0-k}.", "x − ({h}) = {a}<sup>{=0-k}</sup> = {=pow(a,0-k)}.", "x = {x}."],
          ["Auf der x-Achse ist f(x) = 0: log<sub>{a}</sub>(x − ({h})) = {=0-k}.", "x − ({h}) = {a}<sup>{=0-k}</sup> = {=pow(a,0-k)}.", "x = {x}."])),
      K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -3, max: 4 }, k: { min: -3, max: 3 }, x: "h + a * a", d1: "h + 2 * a", d2: "a * a", d3: "x + 1", d4: "h + a" }, ["x >= 1", "h != 0", "d4 >= 1"],
        T("Şekilde f(x) = " + LF + " fonksiyonunun grafiği ve üzerindeki bir nokta verilmiştir. f⁻¹({=k+2}) kaçtır?",
          "The figure shows the graph of f(x) = " + LF + " and a point on it. What is f⁻¹({=k+2})?",
          "Die Abbildung zeigt den Graphen von f(x) = " + LF + " und einen Punkt darauf. Wie groß ist f⁻¹({=k+2})?"),
        S(["f⁻¹({=k+2}) = c ise f(c) = {=k+2}: log<sub>{a}</sub>(c − ({h})) = 2.", "c − ({h}) = {a}<sup>2</sup> = {=a*a}.", "c = {x}; üstel ve logaritma fonksiyonları birbirinin tersidir."],
          ["If f⁻¹({=k+2}) = c then f(c) = {=k+2}: log<sub>{a}</sub>(c − ({h})) = 2.", "c − ({h}) = {a}<sup>2</sup> = {=a*a}.", "c = {x}; exponential and logarithm undo each other."],
          ["Ist f⁻¹({=k+2}) = c, so gilt f(c) = {=k+2}: log<sub>{a}</sub>(c − ({h})) = 2.", "c − ({h}) = {a}<sup>2</sup> = {=a*a}.", "c = {x}; Exponential- und Logarithmusfunktion heben sich auf."])),
      K({ i: { min: 1, max: 2 }, a: "pick(i, 2, 3)", h: { min: -3, max: 3 }, k: { min: -3, max: 3 }, m: { min: 1, max: 3 }, x: "pow(a, m)", d1: "pow(a, m) - 1", d2: "pow(a, m) + 1", d3: "m * a", d4: "2 * x" }, ["d3 != x", "x <= 27"],
        T("Kuralı şekilde verilen f(x) = " + LF + " fonksiyonu için f(x) ≤ {=k+m} eşitsizliğini sağlayan kaç tam sayı vardır?",
          "For f(x) = " + LF + " shown in the figure, how many integers satisfy f(x) ≤ {=k+m}?",
          "Für f(x) = " + LF + " aus der Abbildung: Wie viele ganze Zahlen erfüllen f(x) ≤ {=k+m}?"),
        S(["Tanım için x &gt; {h} olmalıdır.", "log<sub>{a}</sub>(x − ({h})) ≤ {m}; taban 1'den büyük olduğundan x − ({h}) ≤ {a}<sup>{m}</sup> = {=pow(a,m)}.", "{h} &lt; x ≤ {=h+pow(a,m)}: {x} tam sayı."],
          ["The domain needs x &gt; {h}.", "log<sub>{a}</sub>(x − ({h})) ≤ {m}; the base exceeds 1, so x − ({h}) ≤ {a}<sup>{m}</sup> = {=pow(a,m)}.", "{h} &lt; x ≤ {=h+pow(a,m)}: {x} integers."],
          ["Definiert für x &gt; {h}.", "log<sub>{a}</sub>(x − ({h})) ≤ {m}; die Basis ist größer als 1, also x − ({h}) ≤ {a}<sup>{m}</sup> = {=pow(a,m)}.", "{h} &lt; x ≤ {=h+pow(a,m)}: {x} ganze Zahlen."])),
      K({ m: { min: 1, max: 6 }, L1: { min: 20, max: 60 }, x: "10 * m", d1: "m", d2: "L1 + 10 * m", d3: "x + 10", d4: "100 * m" }, [],
        T("Ses düzeyi L = 10 · log(I / I<sub>0</sub>) desibel ile hesaplanır (grafik şekilde). {L1} dB'lik bir sesin şiddeti 10<sup>{m}</sup> katına çıkarılırsa ses düzeyi kaç desibel artar?",
          "Sound level is L = 10 · log(I / I<sub>0</sub>) decibels (graph shown). If the intensity of a {L1} dB sound is multiplied by 10<sup>{m}</sup>, by how many decibels does the level rise?",
          "Der Schallpegel ist L = 10 · log(I / I<sub>0</sub>) Dezibel (Graph abgebildet). Wird die Intensität eines {L1}-dB-Schalls mit 10<sup>{m}</sup> multipliziert, um wie viele Dezibel steigt der Pegel?"),
        S(["Yeni düzey 10 · log(10<sup>{m}</sup> · I / I<sub>0</sub>).", "log(10<sup>{m}</sup> · u) = {m} + log u olduğundan düzey 10 · {m} artar.", "Artış {x} dB."],
          ["New level 10 · log(10<sup>{m}</sup> · I / I<sub>0</sub>).", "Since log(10<sup>{m}</sup> · u) = {m} + log u, the level rises by 10 · {m}.", "Increase {x} dB."],
          ["Neuer Pegel 10 · log(10<sup>{m}</sup> · I / I<sub>0</sub>).", "Wegen log(10<sup>{m}</sup> · u) = {m} + log u steigt der Pegel um 10 · {m}.", "Anstieg {x} dB."]), { unit: "dB" }),
    ],
  });

  // ---------- 3) Trigonometrik modellerde denklem ----------
  add({
    id: "mat-11-trig-model-anlam", topic: "mat-trigonometri", level: 2,
    ...K({ j: { min: 1, max: 6 }, T: "4 * j", r: { min: 5, max: 20 }, c: "r + 2", i: { min: 1, max: 2 }, x: "if(i == 1, T / 4, 3 * T / 4)", d1: "if(i == 1, 3 * T / 4, T / 4)", d2: "T / 2", d3: "T", d4: "x + 1" }, ["d4 != d2", "d4 != d3", "d4 != d1"],
      T("Bir dönme dolapta en alttan binen bir yolcunun t dakika sonraki yüksekliği h(t) = {c} − {r} · cos(360t / {T})° metredir (şekil). Yolcu {if:i == 1|ilk kez|ikinci kez} {c} m yükseklikte olduğunda kaç dakika geçmiştir?",
        "A passenger boarding a Ferris wheel at the bottom is at height h(t) = {c} − {r} · cos(360t / {T})° metres after t minutes (figure). After how many minutes is the passenger at {c} m for the {if:i == 1|first|second} time?",
        "Ein unten eingestiegener Fahrgast eines Riesenrads ist nach t Minuten in der Höhe h(t) = {c} − {r} · cos(360t / {T})° Meter (Abbildung). Nach wie vielen Minuten ist er {if:i == 1|zum ersten|zum zweiten} Mal in {c} m Höhe?"),
      S(["h(t) = {c} ⇒ cos(360t / {T})° = 0.", "360t / {T} = 90 veya 270 ⇒ t = {=T/4} veya t = {=3*T/4}.", "{if:i == 1|İlk|İkinci} kez t = {x} dakika."],
        ["h(t) = {c} ⇒ cos(360t / {T})° = 0.", "360t / {T} = 90 or 270 ⇒ t = {=T/4} or t = {=3*T/4}.", "The {if:i == 1|first|second} time is t = {x} minutes."],
        ["h(t) = {c} ⇒ cos(360t / {T})° = 0.", "360t / {T} = 90 oder 270 ⇒ t = {=T/4} oder t = {=3*T/4}.", "Das {if:i == 1|erste|zweite} Mal bei t = {x} Minuten."]), { unit: "dk" }),
    // Kurgular: dönme dolapta belirli yükseklik, gelgitte ikinci kez seviye, en soğuk ay, yayın en alt noktası, tüketimin belirli düzeye inmesi
    scenarios: [
      {},
      K({ j: { min: 1, max: 4 }, P: "12 * j", A: { min: 1, max: 4 }, c: "2 * A + 3", x: "5 * j", d1: "j", d2: "6 * j", d3: "7 * j", d4: "4 * j" }, [],
        T("Bir limanda suyun derinliği h(t) = {c} + {=2*A} · sin(360t / {P})° metredir (t saat, şekil). Gece yarısından sonra derinlik ikinci kez {=c+A} m olduğunda kaç saat geçmiştir?",
          "The water depth in a harbour is h(t) = {c} + {=2*A} · sin(360t / {P})° metres (t in hours, figure). After how many hours past midnight is the depth {=c+A} m for the second time?",
          "Die Wassertiefe in einem Hafen ist h(t) = {c} + {=2*A} · sin(360t / {P})° Meter (t in Stunden, Abbildung). Nach wie vielen Stunden nach Mitternacht beträgt die Tiefe zum zweiten Mal {=c+A} m?"),
        S(["{c} + {=2*A} · sin u = {=c+A} ⇒ sin u = 1/2.", "u = 30° veya 150°; ikinci çözüm 360t / {P} = 150.", "t = 150 · {P} / 360 = {x} saat."],
          ["{c} + {=2*A} · sin u = {=c+A} ⇒ sin u = 1/2.", "u = 30° or 150°; the second solution is 360t / {P} = 150.", "t = 150 · {P} / 360 = {x} hours."],
          ["{c} + {=2*A} · sin u = {=c+A} ⇒ sin u = 1/2.", "u = 30° oder 150°; die zweite Lösung ist 360t / {P} = 150.", "t = 150 · {P} / 360 = {x} Stunden."]), { unit: "saat" }),
      K({ s: { min: 1, max: 6 }, A: { min: 4, max: 12 }, c: { min: 8, max: 18 }, x: "(s + 9 - 1) % 12 + 1", d1: "s + 3", d2: "s", d3: "if(x == 12, 1, x + 1)", d4: "if(x == 1, 12, x - 1)" }, [],
        T("Bir kentte ayın ortasındaki ortalama sıcaklık T(t) = {c} + {A} · sin(30(t − {s}))° °C ile modelleniyor (t = 1 ocak, …, t = 12 aralık; şekil). Sıcaklığın en düşük olduğu ay kaçıncı aydır?",
          "A city's mid-month average temperature is T(t) = {c} + {A} · sin(30(t − {s}))° °C (t = 1 January, …, t = 12 December; figure). In which month (number) is it lowest?",
          "Die Monatsmitteltemperatur einer Stadt ist T(t) = {c} + {A} · sin(30(t − {s}))° °C (t = 1 Januar, …, t = 12 Dezember; Abbildung). In welchem Monat (Nummer) ist sie am niedrigsten?"),
        S(["En düşük değer sin u = −1 iken, u = 270° (+ 360°'nin katları) için olur.", "30(t − {s}) = 270 ⇒ t = {=s+9}; ay numarası 12'yi aşarsa 12 çıkarılır.", "En soğuk ay {x}."],
          ["The minimum is where sin u = −1, at u = 270° (plus multiples of 360°).", "30(t − {s}) = 270 ⇒ t = {=s+9}; subtract 12 if the month number exceeds 12.", "Coldest month {x}."],
          ["Das Minimum liegt bei sin u = −1, also u = 270° (plus Vielfache von 360°).", "30(t − {s}) = 270 ⇒ t = {=s+9}; über 12 wird 12 abgezogen.", "Kältester Monat {x}."])),
      K({ j: { min: 1, max: 5 }, T: "4 * j", A: { min: 2, max: 10 }, x: "3 * j", d1: "j", d2: "2 * j", d3: "4 * j", d4: "x + 1" }, [],
        T("Bir yaya asılı cismin denge konumundan sapması y(t) = {A} · sin(360t / {T})° cm'dir (t saniye, şekil). Cisim t = 0'dan sonra en alt noktasına (y = −{A}) ilk kez kaçıncı saniyede ulaşır?",
          "A mass on a spring is displaced y(t) = {A} · sin(360t / {T})° cm from rest (t in seconds, figure). After t = 0, at which second does it first reach its lowest point (y = −{A})?",
          "Ein Körper an einer Feder ist um y(t) = {A} · sin(360t / {T})° cm ausgelenkt (t in Sekunden, Abbildung). Nach t = 0: In welcher Sekunde erreicht er erstmals den tiefsten Punkt (y = −{A})?"),
        S(["y = −{A} ⇒ sin(360t / {T})° = −1.", "360t / {T} = 270.", "t = 270 · {T} / 360 = {x} s."],
          ["y = −{A} ⇒ sin(360t / {T})° = −1.", "360t / {T} = 270.", "t = 270 · {T} / 360 = {x} s."],
          ["y = −{A} ⇒ sin(360t / {T})° = −1.", "360t / {T} = 270.", "t = 270 · {T} / 360 = {x} s."]), { unit: "s" }),
      K({ s: { min: 0, max: 6 }, A: { min: 2, max: 8 }, c: { min: 10, max: 40 }, x: "s + 8", d1: "s + 4", d2: "s + 12", d3: "s + 16", d4: "8" }, ["s != 0", "c > 2 * A + 3"],
        T("Bir şehirde elektrik tüketimi P(t) = {c} + {=2*A} · cos(15(t − {s}))° birimdir (t saat, 0 ≤ t ≤ 24, şekil). Tüketim, en yüksek değerinden sonra ilk kez {=c-A} birime kaçıncı saatte iner?",
          "A city's power use is P(t) = {c} + {=2*A} · cos(15(t − {s}))° units (t in hours, 0 ≤ t ≤ 24, figure). After its peak, at which hour does it first drop to {=c-A} units?",
          "Der Stromverbrauch einer Stadt ist P(t) = {c} + {=2*A} · cos(15(t − {s}))° Einheiten (t in Stunden, 0 ≤ t ≤ 24, Abbildung). Zu welcher Stunde fällt er nach dem Höchstwert erstmals auf {=c-A} Einheiten?"),
        S(["En yüksek değer t = {s} anındadır (cos 0 = 1).", "{c} + {=2*A} · cos u = {=c-A} ⇒ cos u = −1/2 ⇒ u = 120°.", "15(t − {s}) = 120 ⇒ t = {x}."],
          ["The peak is at t = {s} (cos 0 = 1).", "{c} + {=2*A} · cos u = {=c-A} ⇒ cos u = −1/2 ⇒ u = 120°.", "15(t − {s}) = 120 ⇒ t = {x}."],
          ["Der Höchstwert liegt bei t = {s} (cos 0 = 1).", "{c} + {=2*A} · cos u = {=c-A} ⇒ cos u = −1/2 ⇒ u = 120°.", "15(t − {s}) = 120 ⇒ t = {x}."])),
    ],
  });
})();
