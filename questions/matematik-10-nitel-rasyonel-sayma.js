// MATEMATİK · 10. sınıf (Maarif MAT.10.4 nicelikler ve değişimler): grafikten fonksiyonun nitel özellikleri (sıfır,
// artan bölüm, görüntü, işaret), rasyonel fonksiyon f(x) = a/(x − h) + k ve dönüşümleri, sonlu kümelerde fonksiyon
// sayıları (bire bir, sabit, artan) (şekilli). Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-nitel-rasyonel-sayma.js grafiği parça parça kurup sayısal olarak
// tarar, rasyonel fonksiyonu çok yakın ve çok uzak noktalarda değerlendirir ve fonksiyonları tek tek listeleyip sayar.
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
    if (o.tik) { for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid"), f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid"), f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); }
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

  const parcali = (f, v, o) => { const Y = [v.y0, v.y1, v.y2, v.y3, v.y4, v.y5, v.y6], g = (x) => { const i = Math.min(5, Math.max(0, Math.floor(x + 3))); return Y[i] + (Y[i + 1] - Y[i]) * (x + 3 - i); }; return grafik(f, [[g, -3, 3]], Object.assign({ x: [-3.6, 3.8], y: [-5, 5.5], nokta: Y.map((y, i) => [i - 3, y, ""]), tik: true }, o)); };
  const ras = (f, v, o) => grafik(f, [[(x) => v.a / (x - v.h) + v.k, v.h + 0.12, v.h + 7], [(x) => v.a / (x - v.h) + v.k, v.h - 7, v.h - 0.12]], Object.assign({ x: [v.h - 7, v.h + 7], y: [v.k - 9, v.k + 9], isaret: [[v.h, "x = " + v.h]], yatay: [[v.k, "y = " + v.k]] }, o));
  const okDiyagram = (f, m, n, not) => { const s = f.svg(310, 62 + 30 * Math.max(m, n)); s.add(f.rect(40, 12, 70, 16 + 30 * m, "liq"), f.rect(200, 12, 70, 16 + 30 * n, "liq"), f.text(75, 34 + 30 * m, "A", { size: 13, cls: "b" }), f.text(235, 34 + 30 * n, "B", { size: 13, cls: "b" })); for (let i = 0; i < m; i++) s.add(f.text(75, 34 + 30 * i, String(i + 1), { size: 13 })); for (let j = 0; j < n; j++) s.add(f.text(235, 34 + 30 * j, String.fromCharCode(97 + j), { size: 13 })); s.add(f.arrow(115, 30, 195, 30)); if (not) s.add(f.text(155, 54 + 30 * Math.max(m, n), not, { size: 11, cls: "mut" })); return s; };
  const SEKIL = {
    "mat-10-nitel-grafik": [
      (v, f) => parcali(f, v, { not: L(f, "f'nin sıfırları", "zeros of f", "Nullstellen von f") }),
      (v, f) => parcali(f, v, { not: L(f, "artan ve azalan bölümler", "increasing and decreasing parts", "steigende und fallende Teile") }),
      (v, f) => parcali(f, v, { not: L(f, "f'nin görüntü kümesi", "range of f", "Wertebereich von f") }),
      (v, f) => parcali(f, v, { not: L(f, "f ∘ f", "f ∘ f", "f ∘ f") }),
      (v, f) => parcali(f, v, { not: L(f, "f(x) &gt; 0 olan tam sayılar", "integers with f(x) &gt; 0", "ganze Zahlen mit f(x) &gt; 0").replace("&gt;", ">") }),
    ],
    "mat-10-rasyonel-donusum": [
      (v, f) => ras(f, v, {}),
      (v, f) => kutu(f, ["f(x) = " + v.a + " / (x " + (v.h < 0 ? "+ " + -v.h : "− " + v.h) + ") " + (v.k < 0 ? "− " + -v.k : "+ " + v.k)], {}),
      (v, f) => ras(f, v, { not: "f(x) = " + v.a + " / (x " + (v.h < 0 ? "+ " + -v.h : "− " + v.h) + ") " + (v.k < 0 ? "− " + -v.k : "+ " + v.k) }),
      (v, f) => ras(f, v, { nokta: [[v.h + v.u, v.k + v.a / v.u, "(" + (v.h + v.u) + ", " + (v.k + v.a / v.u) + ")"]] }),
      (v, f) => grafik(f, [[(n) => v.W / n, 1, 12]], { x: [-0.5, 12.5], y: [-2, v.W / 1 + 4], nokta: [[v.n, v.W / v.n, ""], [v.n + 2, v.W / (v.n + 2), ""]], not: L(f, "süre (saat) – kişi sayısı", "time (h) – people", "Zeit (h) – Personen") }),
    ],
    "mat-10-fonksiyon-sayisi": [
      (v, f) => okDiyagram(f, v.m, v.n, L(f, "bire bir", "one-to-one", "injektiv")),
      (v, f) => okDiyagram(f, v.m, v.n, L(f, "tüm fonksiyonlar", "all functions", "alle Funktionen")),
      (v, f) => okDiyagram(f, v.m, v.n, "f(1) = a"),
      (v, f) => okDiyagram(f, v.m, v.n, L(f, "sabit olmayanlar", "not constant", "nicht konstant")),
      (v, f) => okDiyagram(f, v.m, v.n, "f(1) < f(2) < …"),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const Y7 = { y0: { min: -4, max: 4 }, y1: { min: -4, max: 4 }, y2: { min: -4, max: 4 }, y3: { min: -4, max: 4 }, y4: { min: -4, max: 4 }, y5: { min: -4, max: 4 }, y6: { min: -4, max: 4 } };
  const D5 = { d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" };

  const SIFIR = "if(y0 == 0, 1, 0) + if(y1 == 0, 1, 0) + if(y2 == 0, 1, 0) + if(y3 == 0, 1, 0) + if(y4 == 0, 1, 0) + if(y5 == 0, 1, 0) + if(y6 == 0, 1, 0) + if(y0 * y1 < 0, 1, 0) + if(y1 * y2 < 0, 1, 0) + if(y2 * y3 < 0, 1, 0) + if(y3 * y4 < 0, 1, 0) + if(y4 * y5 < 0, 1, 0) + if(y5 * y6 < 0, 1, 0)";
  const ARTAN = "if(y1 > y0, 1, 0) + if(y2 > y1, 1, 0) + if(y3 > y2, 1, 0) + if(y4 > y3, 1, 0) + if(y5 > y4, 1, 0) + if(y6 > y5, 1, 0)";
  const MAKS = "max(y0, max(y1, max(y2, max(y3, max(y4, max(y5, y6))))))", MIN = "min(y0, min(y1, min(y2, min(y3, min(y4, min(y5, y6))))))";
  const POZ = "if(y0 > 0, 1, 0) + if(y1 > 0, 1, 0) + if(y2 > 0, 1, 0) + if(y3 > 0, 1, 0) + if(y4 > 0, 1, 0) + if(y5 > 0, 1, 0) + if(y6 > 0, 1, 0)";
  const ADIM = (tr, en, de) => S(["Grafik, x = −3, −2, …, 3 noktalarındaki değerleri doğru parçalarıyla birleştirir.", tr[0], tr[1]], ["The graph joins the values at x = −3, −2, …, 3 with line segments.", en[0], en[1]], ["Der Graph verbindet die Werte bei x = −3, −2, …, 3 durch Strecken.", de[0], de[1]]);

  // ---------- 1) Grafikten nitel özellikler ----------
  add({
    id: "mat-10-nitel-grafik", topic: "mat-fonksiyon", level: 2,
    ...K(Object.assign({}, Y7, { x: SIFIR }, D5), ["x >= 1", "x <= 5", "y0 != 0 || y1 != 0", "y1 != 0 || y2 != 0", "y2 != 0 || y3 != 0", "y3 != 0 || y4 != 0", "y4 != 0 || y5 != 0", "y5 != 0 || y6 != 0"],
      T("[−3, 3] aralığında tanımlı f fonksiyonunun grafiği şekilde verilmiştir; grafik, işaretli noktaları birleştiren doğru parçalarından oluşur. f(x) = 0 denkleminin kaç kökü vardır?",
        "The graph of f on [−3, 3] is shown; it is made of segments joining the marked points. How many roots does f(x) = 0 have?",
        "Der Graph von f auf [−3, 3] ist abgebildet; er besteht aus Strecken zwischen den markierten Punkten. Wie viele Lösungen hat f(x) = 0?"),
      ADIM(["Kökler, grafiğin x eksenini kestiği ya da ona değdiği noktalardır.", "İşaretli noktalarda değeri 0 olanlar ve işaret değiştiren parçalar sayılır: {x} kök."],
        ["Roots are where the graph meets the x-axis.", "Count marked points with value 0 and segments that change sign: {x} roots."],
        ["Lösungen sind die Stellen, an denen der Graph die x-Achse trifft.", "Markierte Punkte mit Wert 0 und Strecken mit Vorzeichenwechsel zählen: {x} Lösungen."])),
    // Kurgular: sıfır sayısı, artan bölümlerin uzunluğu, görüntü kümesinin uzunluğu, bileşke değer, pozitif değerli tam sayılar
    scenarios: [
      {},
      K(Object.assign({}, Y7, { x: ARTAN }, D5), ["x >= 1", "x <= 5"],
        T("[−3, 3] aralığında tanımlı f fonksiyonunun grafiği şekildeki gibi doğru parçalarından oluşuyor. f'nin artan olduğu bölümlerin uzunlukları toplamı kaç birimdir?",
          "The graph of f on [−3, 3] is made of segments as shown. What is the total length of the parts where f is increasing?",
          "Der Graph von f auf [−3, 3] besteht wie abgebildet aus Strecken. Wie lang sind die Teile zusammen, auf denen f steigt?"),
        ADIM(["Her parça 1 birim genişliktedir; sağ ucu sol ucundan yüksek olan parçada f artandır.", "Artan parçalar sayılır: {x} parça, toplam {x} birim."],
          ["Each part is 1 unit wide; f increases on a part whose right end is higher.", "Count the increasing parts: {x}, total {x} units."],
          ["Jeder Teil ist 1 Einheit breit; f steigt, wenn das rechte Ende höher liegt.", "Steigende Teile zählen: {x}, zusammen {x} Einheiten."])),
      K(Object.assign({}, Y7, { M: MAKS, N: MIN, x: "M - N", d1: "M", d2: "x + 2", d3: "x - 1", d4: "x + 1" }), ["x >= 3", "M >= 1", "M != x - 1"],
        T("[−3, 3] aralığında tanımlı f fonksiyonunun grafiği şekildedir. f'nin görüntü kümesi [m, M] biçiminde bir aralık olduğuna göre M − m kaçtır?",
          "The graph of f on [−3, 3] is shown. Its range is an interval [m, M]. What is M − m?",
          "Der Graph von f auf [−3, 3] ist abgebildet. Sein Wertebereich ist ein Intervall [m, M]. Wie groß ist M − m?"),
        ADIM(["Doğru parçalarından oluşan grafikte en büyük ve en küçük değerler işaretli noktalardadır.", "M = {M}, m = {N}; M − m = {x}."],
          ["For a graph made of segments, the largest and smallest values are at marked points.", "M = {M}, m = {N}; M − m = {x}."],
          ["Bei einem Graphen aus Strecken liegen größter und kleinster Wert an markierten Punkten.", "M = {M}, m = {N}; M − m = {x}."])),
      K(Object.assign({}, Y7, { ia: { min: 1, max: 7 }, fa: "pick(ia, y0, y1, y2, y3, y4, y5, y6)", x: "pick(max(1, min(7, fa + 4)), y0, y1, y2, y3, y4, y5, y6)", d1: "x + 1", d2: "abs(fa) + x + 2", d3: "x + 3", d4: "x + 4" }), ["fa >= -3", "fa <= 3", "x >= 1", "fa != ia - 4"],
        T("[−3, 3] aralığında tanımlı f fonksiyonunun grafiği şekildedir. (f ∘ f)({=ia-4}) kaçtır?",
          "The graph of f on [−3, 3] is shown. What is (f ∘ f)({=ia-4})?",
          "Der Graph von f auf [−3, 3] ist abgebildet. Wie groß ist (f ∘ f)({=ia-4})?"),
        ADIM(["Önce içteki değer okunur: f({=ia-4}) = {fa}.", "Sonra f({fa}) okunur: (f ∘ f)({=ia-4}) = {x}."],
          ["First read the inner value: f({=ia-4}) = {fa}.", "Then read f({fa}): (f ∘ f)({=ia-4}) = {x}."],
          ["Zuerst den inneren Wert ablesen: f({=ia-4}) = {fa}.", "Dann f({fa}) ablesen: (f ∘ f)({=ia-4}) = {x}."])),
      K(Object.assign({}, Y7, { x: POZ }, D5), ["x >= 1", "x <= 5"],
        T("[−3, 3] aralığında tanımlı f fonksiyonunun grafiği şekildedir. −3, −2, …, 3 tam sayılarından kaç tanesi için f(x) &gt; 0'dır?",
          "The graph of f on [−3, 3] is shown. For how many of the integers −3, −2, …, 3 is f(x) &gt; 0?",
          "Der Graph von f auf [−3, 3] ist abgebildet. Für wie viele der ganzen Zahlen −3, −2, …, 3 gilt f(x) &gt; 0?"),
        ADIM(["Tam sayılardaki değerler işaretli noktalardır.", "x ekseninin üstünde kalan işaretli noktalar sayılır: {x}."],
          ["The values at the integers are the marked points.", "Count the marked points above the x-axis: {x}."],
          ["Die Werte an den ganzen Zahlen sind die markierten Punkte.", "Markierte Punkte oberhalb der x-Achse zählen: {x}."])),
    ],
  });

  // ---------- 2) Rasyonel fonksiyon ve dönüşümleri ----------
  add({
    id: "mat-10-rasyonel-donusum", topic: "mat-fonksiyon", level: 2,
    ...K({ h: { min: -4, max: 4 }, k: { min: -4, max: 4 }, a: { min: -6, max: 6 }, x: "h + k", d1: "abs(h) + abs(k) + 1", d2: "x + 1", d3: "x + 2", d4: "abs(a) + x" }, ["a != 0", "h != 0", "k != 0"],
      T("Şekilde f(x) = a / (x − h) + k biçimindeki bir fonksiyonun grafiği ve kesikli çizgilerle asimptotları verilmiştir. h + k kaçtır?",
        "The figure shows the graph of a function f(x) = a / (x − h) + k with its asymptotes dashed. What is h + k?",
        "Die Abbildung zeigt den Graphen einer Funktion f(x) = a / (x − h) + k mit gestrichelten Asymptoten. Wie groß ist h + k?"),
      S(["y = 1/x grafiği h birim sağa (h &lt; 0 ise sola) ve k birim yukarı (k &lt; 0 ise aşağı) ötelenmiştir.", "Dikey asimptot x = h = {h}, yatay asimptot y = k = {k}.", "h + k = {x}."],
        ["The graph of y = 1/x is shifted h units right (left if h &lt; 0) and k units up (down if k &lt; 0).", "Vertical asymptote x = h = {h}, horizontal asymptote y = k = {k}.", "h + k = {x}."],
        ["Der Graph von y = 1/x ist um h nach rechts (links bei h &lt; 0) und um k nach oben (unten bei k &lt; 0) verschoben.", "Senkrechte Asymptote x = h = {h}, waagerechte y = k = {k}.", "h + k = {x}."])),
    // Kurgular: asimptotlardan h + k, verilen noktada değer, ters fonksiyonda değer, grafikteki noktadan a, çalışan sayısıyla süre
    scenarios: [
      {},
      K({ h: { min: -4, max: 4 }, k: { min: -4, max: 5 }, u: { min: 1, max: 3 }, w: { min: -5, max: 6 }, a: "u * w", c: "h + u", x: "w + k", d1: "a + k", d2: "abs(w) + 1", d3: "x + 1", d4: "abs(a) + x + 1" }, ["w != 0", "u != 1 || abs(w) != 1"],
        T("Kuralı şekilde verilen f(x) = {a} / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} fonksiyonu için f({c}) kaçtır?",
          "For f(x) = {a} / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} shown in the figure, what is f({c})?",
          "Für f(x) = {a} / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} aus der Abbildung: Wie groß ist f({c})?"),
        S(["x = {c} için payda {c} − ({h}) = {u}.", "{a} / {u} = {w}.", "f({c}) = {w} + ({k}) = {x}."],
          ["For x = {c} the denominator is {c} − ({h}) = {u}.", "{a} / {u} = {w}.", "f({c}) = {w} + ({k}) = {x}."],
          ["Für x = {c} ist der Nenner {c} − ({h}) = {u}.", "{a} / {u} = {w}.", "f({c}) = {w} + ({k}) = {x}."])),
      K({ h: { min: -2, max: 6 }, k: { min: -4, max: 4 }, t: { min: 1, max: 3 }, z: { min: 1, max: 6 }, a: "t * z", v: "k + t", x: "h + z", d1: "z", d2: "h + a", d3: "x + 1", d4: "abs(v) + x" }, ["x >= 1", "h != 0"],
        T("Grafiği şekilde verilen f(x) = {a} / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} fonksiyonunun tersi f⁻¹ olduğuna göre f⁻¹({v}) kaçtır?",
          "f(x) = {a} / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} is graphed in the figure and f⁻¹ is its inverse. What is f⁻¹({v})?",
          "f(x) = {a} / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} ist abgebildet, f⁻¹ ist die Umkehrfunktion. Wie groß ist f⁻¹({v})?"),
        S(["f⁻¹({v}) = c ise f(c) = {v}: {a} / (c {if:h < 0|+ {=0-h}|− {h}}) = {v} − ({k}) = {t}.", "c {if:h < 0|+ {=0-h}|− {h}} = {a} / {t} = {z}.", "c = {x}."],
          ["If f⁻¹({v}) = c then f(c) = {v}: {a} / (c {if:h < 0|+ {=0-h}|− {h}}) = {v} − ({k}) = {t}.", "c {if:h < 0|+ {=0-h}|− {h}} = {a} / {t} = {z}.", "c = {x}."],
          ["Ist f⁻¹({v}) = c, so gilt f(c) = {v}: {a} / (c {if:h < 0|+ {=0-h}|− {h}}) = {v} − ({k}) = {t}.", "c {if:h < 0|+ {=0-h}|− {h}} = {a} / {t} = {z}.", "c = {x}."])),
      K({ h: { min: -4, max: 3 }, k: { min: -4, max: 3 }, u: { min: 1, max: 3 }, z: { min: 1, max: 5 }, a: "u * z", x: "a", d1: "z", d2: "a + u", d3: "k + z", d4: "x + 1" }, ["h != 0", "k != 0", "k + z != a"],
        T("Şekilde f(x) = a / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} fonksiyonunun grafiği ve grafik üzerindeki bir nokta verilmiştir. a kaçtır?",
          "The figure shows the graph of f(x) = a / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} and a point on it. What is a?",
          "Die Abbildung zeigt den Graphen von f(x) = a / (x {if:h < 0|+ {=0-h}|− {h}}) {if:k < 0|− {=0-k}|+ {k}} und einen Punkt darauf. Wie groß ist a?"),
        S(["Nokta ({=h+u}, {=k+z}) grafik üzerindedir: {=k+z} = a / ({=h+u} − ({h})) + ({k}).", "a / {u} = {z}.", "a = {x}."],
          ["The point ({=h+u}, {=k+z}) lies on the graph: {=k+z} = a / ({=h+u} − ({h})) + ({k}).", "a / {u} = {z}.", "a = {x}."],
          ["Der Punkt ({=h+u}, {=k+z}) liegt auf dem Graphen: {=k+z} = a / ({=h+u} − ({h})) + ({k}).", "a / {u} = {z}.", "a = {x}."])),
      K({ n: { min: 2, max: 6 }, q: { min: 1, max: 6 }, W: "q * n * (n + 2)", x: "2 * q", d1: "W / n", d2: "W / (n + 2)", d3: "q", d4: "x + 2" }, ["W <= 200"],
        T("Bir bahçe düzenleme işi, eşit hızla çalışan n kişiyle t(n) = {W} / n saatte bitiyor (şekil). Ekip {n} kişiyken 2 kişi daha katılırsa iş kaç saat erken biter?",
          "A gardening job done by n people working at the same rate takes t(n) = {W} / n hours (figure). The team has {n} people; if 2 more join, how many hours sooner is the job done?",
          "Eine Gartenarbeit dauert mit n gleich schnellen Personen t(n) = {W} / n Stunden (Abbildung). Das Team hat {n} Personen; wenn 2 dazukommen, um wie viele Stunden früher ist die Arbeit fertig?"),
        S(["t({n}) = {W} / {n} = {=W/n} saat.", "t({=n+2}) = {W} / {=n+2} = {=W/(n+2)} saat.", "Fark {=W/n} − {=W/(n+2)} = {x} saat."],
          ["t({n}) = {W} / {n} = {=W/n} hours.", "t({=n+2}) = {W} / {=n+2} = {=W/(n+2)} hours.", "Difference {=W/n} − {=W/(n+2)} = {x} hours."],
          ["t({n}) = {W} / {n} = {=W/n} Stunden.", "t({=n+2}) = {W} / {=n+2} = {=W/(n+2)} Stunden.", "Unterschied {=W/n} − {=W/(n+2)} = {x} Stunden."]), { unit: "saat" }),
    ],
  });

  // ---------- 3) Sonlu kümelerde fonksiyon sayıları ----------
  add({
    id: "mat-10-fonksiyon-sayisi", topic: "mat-fonksiyon", level: 2,
    ...K({ m: { min: 2, max: 4 }, n: { min: 3, max: 6 }, x: "perm(n, m)", d1: "pow(n, m)", d2: "comb(n, m)", d3: "n * m", d4: "x + n" }, ["m <= n"],
      T("A kümesi 1, …, {m} sayılarından oluşur ve B kümesi şekildeki gibi {n} elemanlıdır. A'dan B'ye tanımlı fonksiyonlardan kaç tanesi bire birdir (farklı elemanlar farklı elemanlara gider)?",
        "A consists of the numbers 1, …, {m} and B has {n} elements, as shown. How many functions from A to B are one-to-one (different elements go to different elements)?",
        "A besteht aus den Zahlen 1, …, {m}, und B hat wie abgebildet {n} Elemente. Wie viele Funktionen von A nach B sind injektiv (verschiedene Elemente gehen auf verschiedene Elemente)?"),
      S(["1'in görüntüsü için {n} seçenek vardır.", "Her sonraki elemanın görüntüsü öncekilerden farklı olmalıdır: seçenekler birer azalır.", "Bire bir fonksiyon sayısı {n} · {=n-1} … ({m} çarpan) = {x}."],
        ["The image of 1 has {n} choices.", "Each next image must differ from the earlier ones, so the choices drop by one.", "One-to-one functions: {n} · {=n-1} … ({m} factors) = {x}."],
        ["Das Bild von 1 hat {n} Möglichkeiten.", "Jedes weitere Bild muss sich von den vorigen unterscheiden; die Möglichkeiten sinken um eins.", "Injektive Funktionen: {n} · {=n-1} … ({m} Faktoren) = {x}."])),
    // Kurgular: bire bir fonksiyonlar, tüm fonksiyonlar, bir görüntüsü sabit bire bir fonksiyonlar, sabit olmayan fonksiyonlar, kesin artan fonksiyonlar
    scenarios: [
      {},
      K({ m: { min: 2, max: 4 }, n: { min: 2, max: 5 }, x: "pow(n, m)", d1: "perm(n, m) + 1", d2: "n * m", d3: "pow(m, n)", d4: "x - n" }, ["m != n", "pow(m, n) != pow(n, m)"],
        T("Şekildeki ok diyagramında A kümesi {m}, B kümesi {n} elemanlıdır. A'dan B'ye kaç farklı fonksiyon tanımlanabilir?",
          "In the arrow diagram, A has {m} elements and B has {n}. How many different functions from A to B are there?",
          "Im Pfeildiagramm hat A {m} und B {n} Elemente. Wie viele verschiedene Funktionen von A nach B gibt es?"),
        S(["Fonksiyonda A'nın her elemanı B'nin tam bir elemanına gider.", "Her eleman için {n} seçenek vardır ve seçimler birbirinden bağımsızdır.", "Fonksiyon sayısı {n}<sup>{m}</sup> = {x}."],
          ["In a function each element of A goes to exactly one element of B.", "Each element has {n} choices, independently.", "Number of functions {n}<sup>{m}</sup> = {x}."],
          ["Bei einer Funktion geht jedes Element von A auf genau ein Element von B.", "Jedes Element hat unabhängig {n} Möglichkeiten.", "Anzahl {n}<sup>{m}</sup> = {x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 3, max: 6 }, x: "perm(n - 1, m - 1)", d1: "perm(n, m)", d2: "pow(n - 1, m - 1)", d3: "x + 1", d4: "n - 1" }, ["m <= n", "x != d2", "x >= 3"],
        T("A kümesi 1, …, {m} sayılarından, B kümesi ise şekildeki {n} elemandan oluşuyor. Bu kümeler için f: A → B bire bir fonksiyonu f(1) = a koşulunu sağlıyor. Bu koşula uyan kaç bire bir fonksiyon vardır?",
          "A consists of 1, …, {m} and B of the {n} elements shown. For these sets a one-to-one function f: A → B has f(1) = a. How many such one-to-one functions are there?",
          "A besteht aus 1, …, {m} und B aus den {n} abgebildeten Elementen. Für diese Mengen erfüllt die injektive Funktion f: A → B die Bedingung f(1) = a. Wie viele solche Funktionen gibt es?"),
        S(["1'in görüntüsü sabittir; a artık başka elemana verilemez.", "Kalan {=m-1} eleman, B'nin kalan {=n-1} elemanına bire bir eşlenir.", "Sayı {=n-1} · {=n-2} … = {x}."],
          ["The image of 1 is fixed; a cannot be used again.", "The remaining {=m-1} elements map one-to-one into the remaining {=n-1} elements of B.", "Count {=n-1} · {=n-2} … = {x}."],
          ["Das Bild von 1 ist fest; a ist vergeben.", "Die übrigen {=m-1} Elemente werden injektiv auf die übrigen {=n-1} Elemente von B abgebildet.", "Anzahl {=n-1} · {=n-2} … = {x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 2, max: 5 }, x: "pow(n, m) - n", d1: "pow(n, m)", d2: "n", d3: "x + 1", d4: "perm(n, m) + n" }, ["x >= 4"],
        T("Şekildeki A ({m} elemanlı) ve B ({n} elemanlı) kümeleri için A'dan B'ye tanımlı fonksiyonlardan kaç tanesi sabit fonksiyon değildir?",
          "For the sets A ({m} elements) and B ({n} elements) shown, how many functions from A to B are not constant?",
          "Für die abgebildeten Mengen A ({m} Elemente) und B ({n} Elemente): Wie viele Funktionen von A nach B sind nicht konstant?"),
        S(["Tüm fonksiyonların sayısı {n}<sup>{m}</sup> = {=pow(n,m)}.", "Sabit fonksiyonda bütün elemanlar aynı elemana gider; B'nin her elemanı için bir tane, toplam {n}.", "Sabit olmayanlar {=pow(n,m)} − {n} = {x}."],
          ["All functions: {n}<sup>{m}</sup> = {=pow(n,m)}.", "A constant function sends everything to one element; one per element of B, so {n}.", "Non-constant: {=pow(n,m)} − {n} = {x}."],
          ["Alle Funktionen: {n}<sup>{m}</sup> = {=pow(n,m)}.", "Eine konstante Funktion bildet alles auf ein Element ab; eine je Element von B, also {n}.", "Nicht konstant: {=pow(n,m)} − {n} = {x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 4, max: 7 }, x: "comb(n, m)", d1: "perm(n, m)", d2: "pow(n, m)", d3: "x + 1", d4: "n * m" }, ["m < n", "x != d4"],
        T("A kümesi 1, …, {m} sayılarından, B kümesi 1, 2, …, {n} sayılarından oluşuyor (şekilde B'nin elemanları harfle sıralanmıştır). 1 &lt; 2 &lt; … iken f(1) &lt; f(2) &lt; … olacak biçimde kaç tane kesin artan f: A → B fonksiyonu vardır?",
          "A consists of 1, …, {m} and B of 1, 2, …, {n} (the figure lists B's elements by letter). How many strictly increasing functions f: A → B are there, with f(1) &lt; f(2) &lt; …?",
          "A besteht aus 1, …, {m} und B aus 1, 2, …, {n} (die Abbildung listet B mit Buchstaben). Wie viele streng monoton steigende Funktionen f: A → B mit f(1) &lt; f(2) &lt; … gibt es?"),
        S(["B'den {m} farklı eleman seçildiğinde onları artan sırada yerleştirmenin tek yolu vardır.", "Yani her seçim tek bir artan fonksiyon verir.", "Sayı, {n} elemandan {m} eleman seçme sayısıdır: {x}."],
          ["Once {m} different elements of B are chosen, there is exactly one way to place them in increasing order.", "So each choice gives one increasing function.", "The count equals the number of ways to choose {m} of {n}: {x}."],
          ["Sind {m} verschiedene Elemente von B gewählt, gibt es genau eine steigende Anordnung.", "Jede Auswahl liefert also genau eine Funktion.", "Anzahl = Auswahlen von {m} aus {n}: {x}."])),
    ],
  });
})();
