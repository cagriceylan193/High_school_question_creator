// MATEMATİK · 11. sınıf (Maarif MAT.11.3.7-8 ters fonksiyon; MAT.11.3.3-6 üstel ve logaritma fonksiyonları; MAT.11.2
// dörtgenler; MAT.11.3.1-2 birinci kuvvetten trigonometrik denklemler): üstel ve logaritmik fonksiyonların tersi,
// karenin içine çizilen kare ve orta noktalar dörtgeni, bir aralıktaki trigonometrik denklem çözümlerinin sayısı
// (şekilli). Kalıplar 11. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-tersustel-ickare-trigsayi.js ters fonksiyonu f'nin değerlerini
// tarayarak, alanları koordinatla, çözüm sayısını aralığı ince adımlarla tarayıp işaret değişimlerini sayarak bulur.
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

  const RD = Math.PI / 180;
  const icKare = (f, a, b, o) => {
    const s = f.svg(310, 210), k = 160 / (a + b), x0 = 75, y0 = 16, S = (a + b) * k;
    const P = [[x0 + a * k, y0 + S], [x0 + S, y0 + S - a * k], [x0 + S - a * k, y0], [x0, y0 + a * k]];
    s.add(f.rect(x0, y0, S, S, "thin"), f.poly(P, o && o.dis ? "thin" : "liq"), f.poly(P, "ln"));
    if (o && o.dis) [[[x0, y0 + S], P[0], P[3]], [[x0 + S, y0 + S], P[1], P[0]], [[x0 + S, y0], P[2], P[1]], [[x0, y0], P[3], P[2]]].forEach((u) => s.add(f.poly(u, "liq2")));
    s.add(f.text(x0 + (a * k) / 2, y0 + S + 16, String(a), { size: 12, cls: "b" }), f.text(x0 + a * k + (b * k) / 2, y0 + S + 16, String(b), { size: 12, cls: "b" }));
    if (o && o.orta) P.forEach((p) => s.add(f.dot(p[0], p[1], 3.2)));
    return s;
  };
  const ortaDortgen = (f, w, h, o) => {
    const s = f.svg(310, 200), k = Math.min(220 / w, 150 / h), W = w * k, H = h * k, x0 = 155 - W / 2, y0 = 95 - H / 2;
    const D = o.dortgen || [[x0, y0 + H], [x0 + W, y0 + H], [x0 + W, y0], [x0, y0]];
    const M = D.map((p, i) => [(p[0] + D[(i + 1) % 4][0]) / 2, (p[1] + D[(i + 1) % 4][1]) / 2]);
    s.add(f.poly(D, "thin"), f.poly(M, "liq"), f.poly(M, "ln"));
    if (o.kosegen) s.add(f.line(D[0][0], D[0][1], D[2][0], D[2][1], "dash"), f.line(D[1][0], D[1][1], D[3][0], D[3][1], "dash"));
    (o.et || []).forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, cls: "b", halo: true })));
    if (o.not) s.add(f.text(155, 194, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const sinGrafik = (f, g, X, c, ct, o) => grafik(f, [[(x) => g(x), 0, X]], { x: [-0.06 * X, 1.06 * X], y: [-1.5, 1.6], yatay: [[c, ct]], isaret: [[X, o && o.son !== undefined ? o.son : X + "°"]], not: o && o.not });
  const SEKIL = {
    "mat-11-ters-ustel": [
      (v, f) => grafik(f, [[(x) => Math.pow(2, x - v.a) + v.b, v.a - 3, v.a + v.k + 0.4]], { x: [Math.min(-0.5, v.a - 3.5), v.a + v.k + 1], y: [Math.min(-0.5, v.b - 1), v.b + Math.pow(2, v.k) + 2], yatay: [[v.b, "y = " + v.b]], not: "f(x) = 2^(x − " + v.a + ") + " + v.b }),
      (v, f) => kutu(f, ["f(x) = log₃(x + " + v.a + ") − " + v.b, "f⁻¹(" + v.k + ") = ?"], {}),
      (v, f) => grafik(f, [[(x) => v.c * Math.pow(v.t, x), -2, v.n + 0.3]], { x: [-2, v.n + 1], y: [Math.min(-0.5, -1), v.c * Math.pow(v.t, v.n) * 1.12], nokta: [[v.n, v.c * Math.pow(v.t, v.n), String(v.c * Math.pow(v.t, v.n))]], not: "f(x) = " + v.c + " · " + v.t + "^x" }),
      (v, f) => grafik(f, [[(x) => Math.pow(2, x) + v.c, -2, v.p + 0.3]], { x: [-2, v.p + 1], y: [Math.min(-0.5, -1), Math.pow(2, v.p) + v.c + 2], nokta: [[v.p, Math.pow(2, v.p) + v.c, "(" + v.p + ", ?)"]], not: "f(x) = 2^x + " + v.c }),
      (v, f) => grafik(f, [[(x) => Math.pow(2, x / v.m), 0, (v.k + 0.5) * v.m]], { x: [-0.05 * (v.k + 1) * v.m, (v.k + 1) * v.m], y: [-0.3, Math.pow(2, v.k + 0.6)], yatay: [[Math.pow(2, v.k), String(1000 * Math.pow(2, v.k))]], not: "A(t) = 1000 · 2^(t/" + v.m + ")" }),
    ],
    "mat-11-ic-kare": [
      (v, f) => icKare(f, v.a, v.b),
      (v, f) => icKare(f, v.a, v.b, { dis: true }),
      (v, f) => ortaDortgen(f, v.w, v.h, { not: L(f, "dikdörtgen " + v.w + " × " + v.h, "rectangle " + v.w + " × " + v.h, "Rechteck " + v.w + " × " + v.h) }),
      (v, f) => ortaDortgen(f, 1, 1, { dortgen: [[60, 120], [155, 175], [260, 110], [155, 18]], kosegen: true, not: L(f, "köşegenler dik: " + v.p + " ve " + v.q, "perpendicular diagonals: " + v.p + " and " + v.q, "senkrechte Diagonalen: " + v.p + " und " + v.q) }),
      (v, f) => icKare(f, v.a, v.a, { orta: true }),
    ],
    "mat-11-trig-cozum-sayisi": [
      (v, f) => sinGrafik(f, (x) => Math.sin(x * RD), 360 * v.k, 0.5, "1/2", { not: "y = sin x" }),
      (v, f) => sinGrafik(f, (x) => Math.cos(x * RD), 90 + 180 * v.m, 0, "", { not: "y = cos x" }),
      (v, f) => sinGrafik(f, (x) => Math.sin(x * RD), 360, Math.sin(v.b * RD), "sin " + v.b + "°", { not: "y = sin x" }),
      (v, f) => sinGrafik(f, (x) => Math.sin(x * 30 * RD), 12 * v.m, 0.5, L(f, "hedef", "target", "Ziel"), { son: "", not: "h(t) = " + v.c + " + " + v.r + " · sin(30t°)" }),
      (v, f) => sinGrafik(f, (x) => Math.sin(v.k * x * RD), 360, 0.5, "1/2", { not: "y = sin(" + v.k + "x)" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Üstel ve logaritmik fonksiyonun tersi ----------
  add({
    id: "mat-11-ters-ustel", topic: "mat-logaritma", level: 2,
    ...K({ a: { min: 1, max: 5 }, b: { min: 1, max: 6 }, k: { min: 1, max: 4 }, x: "a + k", d1: "k", d2: "b + k", d3: "x + 1", d4: "a + pow(2, k)" }, [],
      T("f(x) = 2^(x − {a}) + {b} fonksiyonu veriliyor (şekil). f⁻¹({=b+pow(2,k)}) kaçtır?",
        "The function f(x) = 2^(x − {a}) + {b} is given (figure). What is f⁻¹({=b+pow(2,k)})?",
        "Gegeben ist f(x) = 2^(x − {a}) + {b} (Abbildung). Wie groß ist f⁻¹({=b+pow(2,k)})?"),
      S(["f⁻¹({=b+pow(2,k)}) = t ise f(t) = {=b+pow(2,k)} olur.", "2^(t − {a}) + {b} = {=b+pow(2,k)} ⇒ 2^(t − {a}) = {=pow(2,k)} = 2^{k}.", "t − {a} = {k} ⇒ t = {x}."],
        ["If f⁻¹({=b+pow(2,k)}) = t then f(t) = {=b+pow(2,k)}.", "2^(t − {a}) + {b} = {=b+pow(2,k)} ⇒ 2^(t − {a}) = {=pow(2,k)} = 2^{k}.", "t − {a} = {k} ⇒ t = {x}."],
        ["Ist f⁻¹({=b+pow(2,k)}) = t, dann gilt f(t) = {=b+pow(2,k)}.", "2^(t − {a}) + {b} = {=b+pow(2,k)} ⇒ 2^(t − {a}) = {=pow(2,k)} = 2^{k}.", "t − {a} = {k} ⇒ t = {x}."])),
    // Kurgular: kaydırılmış üstel fonksiyonun ters değeri, logaritmik fonksiyonun ters değeri, katsayılı üstel fonksiyonda ters değer, ters fonksiyon grafiğindeki simetrik nokta, ikiye katlanan birikim modelinde süre
    scenarios: [
      {},
      K({ a: { min: 1, max: 8 }, b: { min: 1, max: 2 }, k: { min: 1, max: 2 }, x: "pow(3, k + b) - a", d1: "pow(3, k + b)", d2: "k + b + a", d3: "x + 3", d4: "pow(3, k) + a" }, [],
        T("Bir cihaz, girilen x değerine karşılık ekranda f(x) = log₃(x + {a}) − {b} sonucunu gösteriyor (şekil). Ekranda {k} görünmesi için girilen değer, yani f⁻¹({k}) kaç olmalıdır?",
          "A device shows f(x) = log₃(x + {a}) − {b} on its screen for an input x (figure). For the screen to show {k}, what must the input be, i.e. f⁻¹({k})?",
          "Ein Gerät zeigt bei Eingabe x den Wert f(x) = log₃(x + {a}) − {b} an (Abbildung). Welche Eingabe, also f⁻¹({k}), ergibt die Anzeige {k}?"),
        S(["f⁻¹({k}) = t ise log₃(t + {a}) − {b} = {k}.", "log₃(t + {a}) = {=k+b} ⇒ t + {a} = 3^{=k+b} = {d1}.", "t = {d1} − {a} = {x}."],
          ["If f⁻¹({k}) = t then log₃(t + {a}) − {b} = {k}.", "log₃(t + {a}) = {=k+b} ⇒ t + {a} = 3^{=k+b} = {d1}.", "t = {d1} − {a} = {x}."],
          ["Ist f⁻¹({k}) = t, dann log₃(t + {a}) − {b} = {k}.", "log₃(t + {a}) = {=k+b} ⇒ t + {a} = 3^{=k+b} = {d1}.", "t = {d1} − {a} = {x}."])),
      K({ j: { min: 1, max: 2 }, t: "pick(j, 2, 3)", c: { min: 2, max: 5 }, n: { min: 2, max: 4 }, x: "n", d1: "c", d2: "c * n", d3: "n + 1", d4: "t * n" }, [],
        T("f(x) = {c} · {t}^x fonksiyonunun grafiği şekilde verilmiştir. f⁻¹({=c*pow(t,n)}) kaçtır?",
          "The graph of f(x) = {c} · {t}^x is shown. What is f⁻¹({=c*pow(t,n)})?",
          "Der Graph von f(x) = {c} · {t}^x ist dargestellt. Wie groß ist f⁻¹({=c*pow(t,n)})?"),
        S(["{c} · {t}^u = {=c*pow(t,n)} denklemi çözülür.", "{t}^u = {=pow(t,n)} = {t}^{n}.", "u = {x}."],
          ["Solve {c} · {t}^u = {=c*pow(t,n)}.", "{t}^u = {=pow(t,n)} = {t}^{n}.", "u = {x}."],
          ["Löse {c} · {t}^u = {=c*pow(t,n)}.", "{t}^u = {=pow(t,n)} = {t}^{n}.", "u = {x}."])),
      K({ p: { min: 1, max: 4 }, c: { min: 1, max: 9 }, x: "pow(2, p) + c", d1: "p", d2: "pow(2, p)", d3: "x + p", d4: "p + c" }, ["d4 != d2"],
        T("f(x) = 2^x + {c} fonksiyonunun grafiği apsisi {p} olan noktadan geçiyor (şekil). f⁻¹ fonksiyonunun grafiği (m, {p}) noktasından geçtiğine göre m kaçtır?",
          "The graph of f(x) = 2^x + {c} passes through the point with x-coordinate {p} (figure). The graph of f⁻¹ passes through (m, {p}). What is m?",
          "Der Graph von f(x) = 2^x + {c} geht durch den Punkt mit x-Koordinate {p} (Abbildung). Der Graph von f⁻¹ geht durch (m, {p}). Wie groß ist m?"),
        S(["f({p}) = 2^{p} + {c} = {x}; f grafiği ({p}, {x}) noktasından geçer.", "f ile f⁻¹ grafikleri y = x doğrusuna göre simetriktir; koordinatlar yer değiştirir.", "f⁻¹ grafiği ({x}, {p}) noktasından geçer; m = {x}."],
          ["f({p}) = 2^{p} + {c} = {x}; the graph of f passes through ({p}, {x}).", "The graphs of f and f⁻¹ are symmetric about y = x; the coordinates swap.", "f⁻¹ passes through ({x}, {p}); m = {x}."],
          ["f({p}) = 2^{p} + {c} = {x}; der Graph von f geht durch ({p}, {x}).", "Die Graphen von f und f⁻¹ liegen symmetrisch zu y = x; die Koordinaten tauschen.", "f⁻¹ geht durch ({x}, {p}); m = {x}."])),
      K({ m: { min: 2, max: 10 }, k: { min: 2, max: 5 }, x: "m * k", d1: "m", d2: "k", d3: "m + k", d4: "x + m" }, [],
        T("Bir birikim hesabındaki para t yıl sonra A(t) = 1000 · 2^(t/{m}) TL oluyor (şekil). Paranın {=1000*pow(2,k)} TL olması için kaç yıl geçmelidir?",
          "Money in a savings account grows to A(t) = 1000 · 2^(t/{m}) after t years (figure). After how many years does it reach {=1000*pow(2,k)}?",
          "Ein Sparguthaben wächst nach t Jahren auf A(t) = 1000 · 2^(t/{m}) (Abbildung). Nach wie vielen Jahren erreicht es {=1000*pow(2,k)}?"),
        S(["Süreyi veren fonksiyon A'nın tersidir: t = {m} · log₂(A / 1000).", "A / 1000 = {=pow(2,k)} = 2^{k}; log₂ {=pow(2,k)} = {k}.", "t = {m} · {k} = {x} yıl."],
          ["The time is given by the inverse of A: t = {m} · log₂(A / 1000).", "A / 1000 = {=pow(2,k)} = 2^{k}; log₂ {=pow(2,k)} = {k}.", "t = {m} · {k} = {x} years."],
          ["Die Zeit liefert die Umkehrfunktion von A: t = {m} · log₂(A / 1000).", "A / 1000 = {=pow(2,k)} = 2^{k}; log₂ {=pow(2,k)} = {k}.", "t = {m} · {k} = {x} Jahre."])),
    ],
  });

  // ---------- 2) Karenin içinde kare, orta noktalar dörtgeni ----------
  add({
    id: "mat-11-ic-kare", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 1, max: 12 }, b: { min: 1, max: 12 }, x: "a * a + b * b", d1: "(a + b) * (a + b)", d2: "2 * a * b", d3: "x + a * b", d4: "4 * (a + b)" }, ["a != b"],
      T("Kenarı {=a+b} cm olan bir karenin her kenarı, köşelerden aynı yönde {a} cm ve {b} cm olacak biçimde bir noktayla ikiye ayrılıyor; bu dört nokta birleştirilerek içte bir kare çiziliyor (şekil). İçteki karenin alanı kaç cm²'dir?",
        "Each side of a square of side {=a+b} cm is split by a point into {a} cm and {b} cm, going the same way round; joining the four points gives an inner square (figure). What is the inner square's area, in cm²?",
        "Jede Seite eines Quadrats mit Seitenlänge {=a+b} cm wird durch einen Punkt in {a} cm und {b} cm geteilt, immer im gleichen Umlaufsinn; die vier Punkte bilden ein inneres Quadrat (Abbildung). Wie groß ist seine Fläche in cm²?"),
      S(["Köşelerde dik kenarları {a} ve {b} olan dört eş dik üçgen oluşur.", "İçteki karenin kenarı bu üçgenlerin hipotenüsüdür: √({a}² + {b}²).", "Alan {a}² + {b}² = {x} cm²."],
        ["Four congruent right triangles with legs {a} and {b} sit in the corners.", "The inner square's side is their hypotenuse: √({a}² + {b}²).", "Area {a}² + {b}² = {x} cm²."],
        ["In den Ecken liegen vier kongruente rechtwinklige Dreiecke mit Katheten {a} und {b}.", "Die Seite des inneren Quadrats ist ihre Hypotenuse: √({a}² + {b}²).", "Fläche {a}² + {b}² = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: içteki karenin alanı, köşelerde kalan dört üçgenin toplam alanı, dikdörtgenin orta noktalarından eşkenar dörtgen, köşegenleri dik dörtgenin orta noktalar dikdörtgeni, kenar orta noktalarından çizilen kare
    scenarios: [
      {},
      K({ a: { min: 1, max: 12 }, b: { min: 1, max: 12 }, x: "2 * a * b", d1: "a * b", d2: "a * a + b * b", d3: "4 * a * b", d4: "(a + b) * (a + b)" }, ["a != b"],
        T("Kare biçimli {=a+b} m × {=a+b} m bir bahçede, kenarları {a} m ve {b} m olarak bölen noktalar birleştirilerek ortada kare bir çimlik yapılıyor; köşelerde kalan dört üçgene çiçek dikiliyor (şekil). Çiçek dikilen alanın toplamı kaç m²'dir?",
          "In a square garden {=a+b} m × {=a+b} m, points dividing the sides into {a} m and {b} m are joined to make a square lawn in the middle; flowers fill the four corner triangles (figure). What is the total flower area, in m²?",
          "In einem quadratischen Garten von {=a+b} m × {=a+b} m werden die Punkte, die die Seiten in {a} m und {b} m teilen, zu einem quadratischen Rasen verbunden; in die vier Eckdreiecke kommen Blumen (Abbildung). Wie groß ist die Blumenfläche insgesamt in m²?"),
        S(["Her köşe üçgeni dik kenarları {a} ve {b} olan dik üçgendir: alanı {a} · {b} / 2.", "Dört üçgen: 4 · {a} · {b} / 2.", "{x} m²."],
          ["Each corner triangle is right-angled with legs {a} and {b}: area {a} · {b} / 2.", "Four triangles: 4 · {a} · {b} / 2.", "{x} m²."],
          ["Jedes Eckdreieck ist rechtwinklig mit Katheten {a} und {b}: Fläche {a} · {b} / 2.", "Vier Dreiecke: 4 · {a} · {b} / 2.", "{x} m²."]), { unit: "m²" }),
      K({ w: { min: 4, max: 24 }, h: { min: 3, max: 16 }, x: "w * h / 2", d1: "w * h", d2: "w + h", d3: "x + w", d4: "2 * (w + h)" }, ["(w * h) % 2 == 0", "w != h"],
        T("Kenarları {w} cm ve {h} cm olan bir dikdörtgen kartonun kenar orta noktaları birleştirilerek bir eşkenar dörtgen çiziliyor (şekil). Eşkenar dörtgenin alanı kaç cm²'dir?",
          "The midpoints of the sides of a {w} cm × {h} cm rectangular card are joined to draw a rhombus (figure). What is the rhombus's area, in cm²?",
          "Die Seitenmitten einer rechteckigen Karte von {w} cm × {h} cm werden zu einer Raute verbunden (Abbildung). Wie groß ist die Fläche der Raute in cm²?"),
        S(["Eşkenar dörtgenin köşegenleri dikdörtgenin kenarlarına eşittir: {w} ve {h}.", "Eşkenar dörtgenin alanı köşegenler çarpımının yarısıdır.", "{w} · {h} / 2 = {x} cm²."],
          ["The rhombus's diagonals equal the rectangle's sides: {w} and {h}.", "A rhombus's area is half the product of its diagonals.", "{w} · {h} / 2 = {x} cm²."],
          ["Die Diagonalen der Raute sind gleich den Rechteckseiten: {w} und {h}.", "Die Fläche einer Raute ist das halbe Produkt der Diagonalen.", "{w} · {h} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ p: { min: 4, max: 20 }, q: { min: 4, max: 20 }, x: "p * q / 4", d1: "p * q / 2", d2: "p * q", d3: "p + q", d4: "x + 1" }, ["(p * q) % 4 == 0", "p != q"],
        T("Köşegenleri birbirine dik ve uzunlukları {p} cm ile {q} cm olan bir dörtgenin kenar orta noktaları birleştiriliyor (şekil). Oluşan dörtgenin alanı kaç cm²'dir?",
          "A quadrilateral has perpendicular diagonals of {p} cm and {q} cm. Its side midpoints are joined (figure). What is the area of the new quadrilateral, in cm²?",
          "Ein Viereck hat senkrechte Diagonalen von {p} cm und {q} cm. Seine Seitenmitten werden verbunden (Abbildung). Wie groß ist die Fläche des neuen Vierecks in cm²?"),
        S(["Orta noktalar dörtgeninin kenarları köşegenlere paraleldir ve onların yarısı kadardır: {=p/2} ve {=q/2}.", "Köşegenler dik olduğundan oluşan dörtgen dikdörtgendir.", "{=p/2} · {=q/2} = {x} cm²."],
          ["The midpoint quadrilateral has sides parallel to the diagonals and half as long: {=p/2} and {=q/2}.", "The diagonals are perpendicular, so it is a rectangle.", "{=p/2} · {=q/2} = {x} cm²."],
          ["Das Mittenviereck hat Seiten parallel zu den Diagonalen und halb so lang: {=p/2} und {=q/2}.", "Die Diagonalen stehen senkrecht, also ist es ein Rechteck.", "{=p/2} · {=q/2} = {x} cm²."]), { unit: "cm²" }),
      K({ a: { min: 2, max: 15 }, x: "2 * a * a", d1: "4 * a * a", d2: "a * a", d3: "4 * a", d4: "x + a" }, [],
        T("Kenarı {=2*a} cm olan bir karenin kenar orta noktaları birleştirilerek içte yeni bir kare çiziliyor (şekil). Yeni karenin alanı kaç cm²'dir?",
          "The side midpoints of a square of side {=2*a} cm are joined to draw a new square inside (figure). What is its area, in cm²?",
          "Die Seitenmitten eines Quadrats mit Seitenlänge {=2*a} cm werden zu einem inneren Quadrat verbunden (Abbildung). Wie groß ist dessen Fläche in cm²?"),
        S(["Her köşede dik kenarları {a} cm olan ikizkenar dik üçgen kalır.", "Dört üçgenin toplam alanı 4 · {a} · {a} / 2 = {=2*a*a}.", "{=4*a*a} − {=2*a*a} = {x} cm²."],
          ["Each corner leaves an isosceles right triangle with legs {a} cm.", "The four triangles total 4 · {a} · {a} / 2 = {=2*a*a}.", "{=4*a*a} − {=2*a*a} = {x} cm²."],
          ["In jeder Ecke bleibt ein gleichschenklig-rechtwinkliges Dreieck mit Katheten {a} cm.", "Die vier Dreiecke ergeben 4 · {a} · {a} / 2 = {=2*a*a}.", "{=4*a*a} − {=2*a*a} = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 3) Trigonometrik denklemde çözüm sayısı ----------
  add({
    id: "mat-11-trig-cozum-sayisi", topic: "mat-trigonometri", level: 2,
    ...K({ k: { min: 1, max: 6 }, x: "2 * k", d1: "k", d2: "2 * k + 1", d3: "4 * k", d4: "2 * k + 2" }, [],
      T("sin x = 1/2 denkleminin [0°, {=360*k}°] aralığında kaç çözümü vardır (şekil)?",
        "How many solutions does sin x = 1/2 have in [0°, {=360*k}°] (figure)?",
        "Wie viele Lösungen hat sin x = 1/2 im Intervall [0°, {=360*k}°] (Abbildung)?"),
      S(["Bir periyotta (0° ile 360° arasında) çözümler 30° ve 150°'dir.", "Sinüsün periyodu 360°; aralıkta {k} tam periyot var.", "{k} · 2 = {x} çözüm."],
        ["In one period (0° to 360°) the solutions are 30° and 150°.", "Sine has period 360°; the interval holds {k} full periods.", "{k} · 2 = {x} solutions."],
        ["In einer Periode (0° bis 360°) sind die Lösungen 30° und 150°.", "Der Sinus hat die Periode 360°; im Intervall liegen {k} volle Perioden.", "{k} · 2 = {x} Lösungen."])),
    // Kurgular: sinüsün bir değeri birkaç periyotta, kosinüsün sıfırları, eşit sinüslü iki açıdan büyüğü, dönme dolap yüksekliğinin hedefe ulaşma sayısı, sin(kx) denkleminin bir turdaki çözümleri
    scenarios: [
      {},
      K({ m: { min: 1, max: 10 }, x: "m + 1", d1: "m", d2: "2 * m", d3: "m + 2", d4: "2 * m + 2" }, [],
        T("cos x = 0 denkleminin [0°, {=90+180*m}°] aralığında kaç çözümü vardır (şekil)?",
          "How many solutions does cos x = 0 have in [0°, {=90+180*m}°] (figure)?",
          "Wie viele Lösungen hat cos x = 0 im Intervall [0°, {=90+180*m}°] (Abbildung)?"),
        S(["cos x = 0 çözümleri 90°, 270°, 450°, … yani 90° + k · 180°.", "90 + k · 180 ≤ {=90+180*m} ⇒ k = 0, 1, …, {m}.", "{x} çözüm."],
          ["The solutions of cos x = 0 are 90°, 270°, 450°, …, i.e. 90° + k · 180°.", "90 + k · 180 ≤ {=90+180*m} ⇒ k = 0, 1, …, {m}.", "{x} solutions."],
          ["Die Lösungen von cos x = 0 sind 90°, 270°, 450°, …, also 90° + k · 180°.", "90 + k · 180 ≤ {=90+180*m} ⇒ k = 0, 1, …, {m}.", "{x} Lösungen."])),
      K({ i: { min: 2, max: 16 }, b: "5 * i", x: "180 - b", d1: "b", d2: "180 + b", d3: "360 - b", d4: "90 + b" }, ["b != 45"],
        T("sin x = sin {b}° denkleminin [0°, 360°) aralığındaki büyük çözümü kaç derecedir (şekil)?",
          "What is the larger solution of sin x = sin {b}° in [0°, 360°), in degrees (figure)?",
          "Wie groß ist die größere Lösung von sin x = sin {b}° in [0°, 360°) in Grad (Abbildung)?"),
        S(["sin x = sin(180° − x) olduğundan {b}° ve 180° − {b}° çözümdür.", "Sinüs III. ve IV. bölgede negatiftir; başka çözüm yoktur.", "Büyük çözüm 180 − {b} = {x}°."],
          ["Since sin x = sin(180° − x), both {b}° and 180° − {b}° are solutions.", "Sine is negative in quadrants III and IV, so there are no others.", "The larger is 180 − {b} = {x}°."],
          ["Wegen sin x = sin(180° − x) sind {b}° und 180° − {b}° Lösungen.", "Im III. und IV. Quadranten ist der Sinus negativ; weitere gibt es nicht.", "Die größere ist 180 − {b} = {x}°."]), { unit: "°" }),
      K({ m: { min: 1, max: 4 }, c: { min: 10, max: 30 }, r: { min: 4, max: 12 }, x: "2 * m", d1: "m", d2: "4 * m", d3: "2 * m + 1", d4: "12 * m" }, ["r % 2 == 0"],
        T("Bir dönme dolabın kabininin t saat sonraki yerden yüksekliği h(t) = {c} + {r} · sin(30t°) metredir (şekil). İlk {=12*m} saatte (0 < t ≤ {=12*m}) kabin kaç kez {=c+r/2} m yüksekliğe çıkar?",
          "A Ferris wheel cabin is h(t) = {c} + {r} · sin(30t°) metres above ground after t hours (figure). In the first {=12*m} hours (0 < t ≤ {=12*m}), how many times is it at {=c+r/2} m?",
          "Eine Riesenradkabine ist nach t Stunden h(t) = {c} + {r} · sin(30t°) Meter hoch (Abbildung). Wie oft ist sie in den ersten {=12*m} Stunden (0 < t ≤ {=12*m}) auf {=c+r/2} m?"),
        S(["{c} + {r} · sin(30t°) = {=c+r/2} ⇒ sin(30t°) = 1/2.", "30t = 30 veya 150 (+ 360'ın katları) ⇒ t = 1, 5, 13, 17, …; her 12 saatte 2 kez.", "{m} · 2 = {x} kez."],
          ["{c} + {r} · sin(30t°) = {=c+r/2} ⇒ sin(30t°) = 1/2.", "30t = 30 or 150 (+ multiples of 360) ⇒ t = 1, 5, 13, 17, …; twice every 12 hours.", "{m} · 2 = {x} times."],
          ["{c} + {r} · sin(30t°) = {=c+r/2} ⇒ sin(30t°) = 1/2.", "30t = 30 oder 150 (+ Vielfache von 360) ⇒ t = 1, 5, 13, 17, …; zweimal alle 12 Stunden.", "{m} · 2 = {x}-mal."])),
      K({ k: { min: 2, max: 6 }, x: "2 * k", d1: "k", d2: "2", d3: "4 * k", d4: "2 * k + 2" }, [],
        T("y = sin({k}x) eğrisi ile y = 1/2 doğrusu, 0° ≤ x < 360° için kaç noktada kesişir (şekil)?",
          "For 0° ≤ x < 360°, at how many points do the curve y = sin({k}x) and the line y = 1/2 meet (figure)?",
          "In wie vielen Punkten schneiden sich die Kurve y = sin({k}x) und die Gerade y = 1/2 für 0° ≤ x < 360° (Abbildung)?"),
        S(["u = {k}x dersek x ∈ [0°, 360°) için u ∈ [0°, {=360*k}°).", "Her 360°'lik turda sin u = 1/2'nin 2 çözümü var; {k} tur var.", "{k} · 2 = {x} çözüm."],
          ["Let u = {k}x; for x in [0°, 360°), u is in [0°, {=360*k}°).", "Each 360° turn gives 2 solutions of sin u = 1/2; there are {k} turns.", "{k} · 2 = {x} solutions."],
          ["Mit u = {k}x liegt u für x in [0°, 360°) in [0°, {=360*k}°).", "Jede 360°-Runde liefert 2 Lösungen von sin u = 1/2; es gibt {k} Runden.", "{k} · 2 = {x} Lösungen."])),
    ],
  });
})();
