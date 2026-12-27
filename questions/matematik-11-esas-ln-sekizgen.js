// MATEMATİK · 11. sınıf (Maarif MAT.11.3 esas ölçü ve radyan; MAT.11.3.3-6 e tabanlı üstel ve doğal logaritma;
// MAT.11.2 dışbükey ve düzgün çokgenler): büyük ve negatif açıların esas ölçüsü, e tabanlı büyüme ve ln ile süre
// bulma, köşeleri kesilmiş kareden sekizgen ve düzgün çokgenlerde açı ile köşegen (şekilli). Kalıplar 11. sınıfta
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-esas-ln-sekizgen.js açıyı birim çember üzerinde döndürüp
// konumdan esas ölçüyü bulur, üstel denklemleri Math.exp ile tarayarak çözer, çokgenleri koordinatla kurup ölçer.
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
  const sarmal = (f, tur, b, o) => {
    const s = f.svg(310, 220), cx = 155, cy = 110, R = 80;
    s.add(f.arrow(cx - 100, cy, cx + 105, cy), f.arrow(cx, cy + 100, cx, cy - 102), f.circle(cx, cy, R, "thin"));
    const top = tur * 360 + b, n = 120, P = [];
    for (let i = 0; i <= n; i++) { const t = ((top * i) / n) * RD * (o && o.ters ? -1 : 1), r = 16 + (40 * i) / n; P.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); }
    s.add(f.polyline(P, "plot"));
    const u = b * RD * (o && o.ters ? -1 : 1), Q = [cx + R * Math.cos(u), cy - R * Math.sin(u)];
    s.add(f.line(cx, cy, Q[0], Q[1], "ln"), f.dot(Q[0], Q[1], 3.5));
    if (o && o.not) s.add(f.text(155, 216, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const cokgen = (f, n, o) => {
    const s = f.svg(310, 210), cx = 155, cy = 105, R = 85, P = [];
    for (let i = 0; i < n; i++) { const t = (90 + 180 / n + (360 * i) / n) * RD; P.push([cx + R * Math.cos(t), cy - R * Math.sin(t)]); }
    s.add(f.poly(P, "liq"), f.poly(P, "thin"));
    (o.kosegen || []).forEach(([i, j]) => s.add(f.line(P[i][0], P[i][1], P[j][0], P[j][1], "dash")));
    (o.ad || []).forEach((t, i) => { const dx = P[i][0] - cx, dy = P[i][1] - cy, d = Math.hypot(dx, dy); s.add(f.text(P[i][0] + (dx / d) * 12, P[i][1] + (dy / d) * 12 + 4, t, { size: 12, cls: "b" })); });
    if (o.not) s.add(f.text(155, 206, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const kesikKare = (f, a, t) => {
    const s = f.svg(310, 210), k = 160 / a, x0 = 75, y0 = 25, A = a * k, T = t * k;
    const P = [[x0 + T, y0], [x0 + A - T, y0], [x0 + A, y0 + T], [x0 + A, y0 + A - T], [x0 + A - T, y0 + A], [x0 + T, y0 + A], [x0, y0 + A - T], [x0, y0 + T]];
    s.add(f.rect(x0, y0, A, A, "thin"), f.poly(P, "liq"), f.poly(P, "ln"));
    s.add(f.text(x0 + A / 2, y0 + A + 18, String(a), { size: 12, cls: "b" }), f.text(x0 + T / 2, y0 - 6, String(t), { size: 11, halo: true }), f.text(x0 - 8, y0 + T / 2 + 4, String(t), { size: 11, a: "end", halo: true }));
    return s;
  };
  const SEKIL = {
    "mat-11-esas-olcu": [
      (v, f) => sarmal(f, v.k, v.b, { not: v.a + "°" }),
      (v, f) => sarmal(f, v.k, v.b, { not: v.b + "°  +  k · 360°" }),
      (v, f) => sarmal(f, v.k, 30 * v.r, { not: (12 * v.k + v.r) + "π/6" }),
      (v, f) => sarmal(f, v.k, v.b, { ters: true, not: L(f, "saat yönünde " + v.a + "°", "clockwise " + v.a + "°", "im Uhrzeigersinn " + v.a + "°") }),
      (v, f) => sarmal(f, v.k, v.b, { not: "4 · sin²(" + v.a + "°)" }),
    ],
    "mat-11-ln-buyume": [
      (v, f) => grafik(f, [[(x) => Math.exp(x / v.m), 0, 1.1 * v.n * v.m]], { x: [-0.08 * v.n * v.m, 1.15 * v.n * v.m], y: [-0.08 * Math.exp(v.n), Math.exp(v.n) * 1.15], yatay: [[Math.exp(v.n), "e^" + v.n + " · N₀"]], not: "N(t) = N₀ · e^(t/" + v.m + ")" }),
      (v, f) => grafik(f, [[(x) => Math.exp(x / v.m), 0, 1.4 * v.m]], { x: [-0.1 * v.m, 1.5 * v.m], y: [-0.4, 4.4], yatay: [[2, "2 · N₀"]], not: "N(t) = N₀ · e^(t/" + v.m + "),  ln 2 ≈ 0,7" }),
      (v, f) => kutu(f, ["e^(ln " + v.a + " + ln " + v.b + ")"], {}),
      (v, f) => grafik(f, [[(x) => Math.log(x - v.a), v.a + 0.02, v.a + 6]], { x: [Math.min(-0.5, -1), v.a + 6], y: [-3, 2.5], isaret: [[v.a, String(v.a)]], not: "y = ln(x − " + v.a + ")" }),
      (v, f) => kutu(f, ["e^(3x − " + v.a + ") = e^(x + " + v.b + ")"], {}),
    ],
    "mat-11-duzgun-sekizgen": [
      (v, f) => kesikKare(f, v.a, v.t),
      (v, f) => cokgen(f, v.n, { not: L(f, "iç açı = " + v.k + " · dış açı", "interior = " + v.k + " · exterior", "innen = " + v.k + " · außen") }),
      (v, f) => cokgen(f, v.n, { kosegen: [[v.n - 1, 1]], ad: Array.from({ length: v.n }, (_, i) => (i === 0 ? "B" : i === 1 ? "C" : i === v.n - 1 ? "A" : "")) }),
      (v, f) => cokgen(f, v.n, { not: L(f, "iç açılar toplamı " + v.S + "°", "interior angle sum " + v.S + "°", "Innenwinkelsumme " + v.S + "°") }),
      (v, f) => cokgen(f, v.n, { kosegen: Array.from({ length: v.n - 3 }, (_, i) => [0, i + 2]) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Esas ölçü ----------
  add({
    id: "mat-11-esas-olcu", topic: "mat-trigonometri", level: 2,
    ...K({ k: { min: 1, max: 5 }, b: { min: 1, max: 359 }, a: "360 * k + b", x: "b", d1: "a - 360", d2: "360 - b", d3: "b + 180", d4: "a / 10" }, ["b % 5 == 0", "a % 10 == 0", "b != 180"],
      T("Bir rüzgâr gülü başlangıç konumundan pozitif yönde (saat yönünün tersine) {a}° dönüyor (şekil). Son konumu gösteren açının esas ölçüsü kaç derecedir?",
        "A wind vane turns {a}° in the positive direction (counter-clockwise) from its start (figure). What is the principal measure of the angle of its final position, in degrees?",
        "Eine Windfahne dreht sich {a}° in positiver Richtung (gegen den Uhrzeigersinn) aus ihrer Anfangslage (Abbildung). Wie groß ist das Hauptmaß des Winkels ihrer Endlage in Grad?"),
      S(["Esas ölçü, 0° ile 360° arasında aynı bitim kenarını veren açıdır.", "{a} = {k} · 360 + {b}.", "Tam turlar atılır; esas ölçü {x}°."],
        ["The principal measure is the angle between 0° and 360° with the same terminal side.", "{a} = {k} · 360 + {b}.", "Drop the full turns; the principal measure is {x}°."],
        ["Das Hauptmaß ist der Winkel zwischen 0° und 360° mit demselben Endschenkel.", "{a} = {k} · 360 + {b}.", "Volle Umdrehungen weglassen; Hauptmaß {x}°."]), { unit: "°" }),
    // Kurgular: pozitif büyük açının esas ölçüsü, aynı bitim kenarlı ve verilen açıdan büyük en küçük açı, radyan cinsinden büyük açının esas ölçüsü (derece), saat yönünde dönen kolun konumu, esas ölçüden sinüs kare değeri
    scenarios: [
      {},
      K({ k: { min: 2, max: 5 }, i: { min: 1, max: 35 }, ic: { min: 1, max: 35 }, b: "10 * i", c: "10 * ic", L: "360 * k + c", x: "if(b > c, 360 * k + b, 360 * (k + 1) + b)", d1: "x - 360", d2: "x + 360", d3: "L", d4: "L + b" }, ["b != c"],
        T("{b}° ile aynı bitim kenarına sahip olan ve {L}°'den büyük olan en küçük pozitif açı kaç derecedir (şekil)?",
          "What is the smallest positive angle greater than {L}° that has the same terminal side as {b}°, in degrees (figure)?",
          "Welcher ist der kleinste positive Winkel über {L}° mit demselben Endschenkel wie {b}°, in Grad (Abbildung)?"),
        S(["Aynı bitim kenarlı açılar {b}° + k · 360° biçimindedir.", "{L} = {k} · 360 + {c}; {if:b > c|{b} > {c} olduğundan k = {k} yeterlidir|{b} < {c} olduğundan k = {=k+1} gerekir}.", "En küçük açı {x}°."],
          ["Angles with the same terminal side are {b}° + k · 360°.", "{L} = {k} · 360 + {c}; {if:b > c|since {b} > {c}, k = {k} is enough|since {b} < {c}, k = {=k+1} is needed}.", "The smallest angle is {x}°."],
          ["Winkel mit demselben Endschenkel sind {b}° + k · 360°.", "{L} = {k} · 360 + {c}; {if:b > c|wegen {b} > {c} reicht k = {k}|wegen {b} < {c} braucht man k = {=k+1}}.", "Der kleinste Winkel ist {x}°."]), { unit: "°" }),
      K({ k: { min: 1, max: 4 }, r: { min: 1, max: 11 }, x: "30 * r", d1: "30 * (12 * k + r)", d2: "360 - 30 * r", d3: "15 * r", d4: "x + 90" }, ["r != 6"],
        T("Radyan cinsinden ({=12*k+r}π/6) olan açının esas ölçüsü kaç derecedir (şekil)?",
          "What is the principal measure of the angle ({=12*k+r}π/6) radians, in degrees (figure)?",
          "Wie groß ist das Hauptmaß des Winkels ({=12*k+r}π/6) im Bogenmaß, in Grad (Abbildung)?"),
        S(["Bir tam tur 2π = 12π/6'dır.", "{=12*k+r}π/6 = {k} · 2π + {r}π/6; esas ölçü {r}π/6.", "{r}π/6 = {r} · 30° = {x}°."],
          ["One full turn is 2π = 12π/6.", "{=12*k+r}π/6 = {k} · 2π + {r}π/6; the principal measure is {r}π/6.", "{r}π/6 = {r} · 30° = {x}°."],
          ["Eine volle Umdrehung ist 2π = 12π/6.", "{=12*k+r}π/6 = {k} · 2π + {r}π/6; Hauptmaß {r}π/6.", "{r}π/6 = {r} · 30° = {x}°."]), { unit: "°" }),
      K({ k: { min: 1, max: 4 }, b: { min: 1, max: 359 }, a: "360 * k + b", x: "360 - b", d1: "b", d2: "a - 360", d3: "x + 45", d4: "abs(180 - b)" }, ["b % 15 == 0", "b != 180"],
        T("Bir bahçe sulama fıskiyesinin kolu, x ekseninin pozitif yönünden başlayarak saat yönünde {a}° dönüp duruyor (şekil). Kolun son konumu, pozitif yönde ölçülen kaç derecelik esas ölçüye karşılık gelir?",
          "A garden sprinkler arm starts along the positive x-axis, turns {a}° clockwise and stops (figure). Which principal measure, measured in the positive direction, matches its final position?",
          "Der Arm eines Rasensprengers startet auf der positiven x-Achse, dreht sich {a}° im Uhrzeigersinn und hält an (Abbildung). Welchem in positiver Richtung gemessenen Hauptmaß entspricht seine Endlage?"),
        S(["Saat yönündeki dönüş negatif açıdır: −{a}°.", "−{a} + {=k+1} · 360 = {x}.", "Esas ölçü {x}°."],
          ["A clockwise turn is a negative angle: −{a}°.", "−{a} + {=k+1} · 360 = {x}.", "Principal measure {x}°."],
          ["Eine Drehung im Uhrzeigersinn ist ein negativer Winkel: −{a}°.", "−{a} + {=k+1} · 360 = {x}.", "Hauptmaß {x}°."]), { unit: "°" }),
      K({ k: { min: 1, max: 5 }, j: { min: 1, max: 7 }, b: "pick(j, 30, 45, 60, 90, 120, 135, 150)", a: "360 * k + b", x: "pick(j, 1, 2, 3, 4, 3, 2, 1)", d1: "x + 1", d2: "x + 2", d3: "x + 3", d4: "2 * x + 4" }, [],
        T("4 · sin²({a}°) ifadesinin değeri kaçtır (şekil)?",
          "What is the value of 4 · sin²({a}°) (figure)?",
          "Wie groß ist 4 · sin²({a}°) (Abbildung)?"),
        S(["{a} = {k} · 360 + {b}; esas ölçü {b}°.", "sin({a}°) = sin({b}°).", "4 · sin²({b}°) = {x}."],
          ["{a} = {k} · 360 + {b}; principal measure {b}°.", "sin({a}°) = sin({b}°).", "4 · sin²({b}°) = {x}."],
          ["{a} = {k} · 360 + {b}; Hauptmaß {b}°.", "sin({a}°) = sin({b}°).", "4 · sin²({b}°) = {x}."])),
    ],
  });

  // ---------- 2) e tabanlı büyüme ve ln ----------
  add({
    id: "mat-11-ln-buyume", topic: "mat-logaritma", level: 2,
    ...K({ m: { min: 2, max: 20 }, n: { min: 2, max: 4 }, x: "n * m", d1: "n", d2: "m", d3: "n + m", d4: "x + m" }, [],
      T("Bir bakteri kültüründe t saat sonraki bakteri sayısı N(t) = N₀ · e^(t/{m}) ile modelleniyor (şekil). Bakteri sayısı başlangıçtakinin e^{n} katı olduğunda kaç saat geçmiştir?",
        "The number of bacteria after t hours is modelled by N(t) = N₀ · e^(t/{m}) (figure). After how many hours is the number e^{n} times the starting number?",
        "Die Bakterienzahl nach t Stunden wird durch N(t) = N₀ · e^(t/{m}) beschrieben (Abbildung). Nach wie vielen Stunden ist sie das e^{n}-Fache der Anfangszahl?"),
      S(["N₀ · e^(t/{m}) = e^{n} · N₀ ⇒ e^(t/{m}) = e^{n}.", "Her iki tarafın ln'i alınır: t/{m} = {n}.", "t = {n} · {m} = {x} saat."],
        ["N₀ · e^(t/{m}) = e^{n} · N₀ ⇒ e^(t/{m}) = e^{n}.", "Take ln of both sides: t/{m} = {n}.", "t = {n} · {m} = {x} hours."],
        ["N₀ · e^(t/{m}) = e^{n} · N₀ ⇒ e^(t/{m}) = e^{n}.", "Beidseitig ln: t/{m} = {n}.", "t = {n} · {m} = {x} Stunden."]), { unit: "h" }),
    // Kurgular: e'nin kuvveti kadar büyüme süresi, ln 2 yaklaşık değeriyle ikiye katlanma süresi, ln ve e'nin ters işlem olması, ln grafiğinin x eksenini kestiği nokta, e tabanlı eşitlikte üslerin eşitlenmesi
    scenarios: [
      {},
      K({ q: { min: 1, max: 10 }, m: "10 * q", x: "7 * q", d1: "m", d2: "2 * m", d3: "x + 7", d4: "14 * q" }, [],
        T("Bir şehrin nüfusu N(t) = N₀ · e^(t/{m}) modeline göre artıyor; t yıl cinsindendir (şekil). ln 2 ≈ 0,7 alınırsa nüfus kaç yılda iki katına çıkar?",
          "A city's population grows as N(t) = N₀ · e^(t/{m}), t in years (figure). Taking ln 2 ≈ 0.7, in how many years does the population double?",
          "Die Bevölkerung einer Stadt wächst nach N(t) = N₀ · e^(t/{m}), t in Jahren (Abbildung). Mit ln 2 ≈ 0,7: In wie vielen Jahren verdoppelt sie sich?"),
        S(["e^(t/{m}) = 2.", "t/{m} = ln 2 ≈ 0,7.", "t ≈ 0,7 · {m} = {x} yıl."],
          ["e^(t/{m}) = 2.", "t/{m} = ln 2 ≈ 0.7.", "t ≈ 0.7 · {m} = {x} years."],
          ["e^(t/{m}) = 2.", "t/{m} = ln 2 ≈ 0,7.", "t ≈ 0,7 · {m} = {x} Jahre."])),
      K({ a: { min: 2, max: 15 }, b: { min: 2, max: 15 }, x: "a * b", d1: "a + b", d2: "x + 1", d3: "a * a", d4: "2 * x" }, ["a != b"],
        T("e^(ln {a} + ln {b}) ifadesinin değeri kaçtır (şekil)?",
          "What is the value of e^(ln {a} + ln {b}) (figure)?",
          "Wie groß ist e^(ln {a} + ln {b}) (Abbildung)?"),
        S(["ln {a} + ln {b} = ln({a} · {b}) = ln {x}.", "e^x ve ln x birbirinin tersidir: e^(ln y) = y.", "e^(ln {x}) = {x}."],
          ["ln {a} + ln {b} = ln({a} · {b}) = ln {x}.", "e^x and ln x are inverse functions: e^(ln y) = y.", "e^(ln {x}) = {x}."],
          ["ln {a} + ln {b} = ln({a} · {b}) = ln {x}.", "e^x und ln x sind Umkehrfunktionen: e^(ln y) = y.", "e^(ln {x}) = {x}."])),
      K({ a: { min: 2, max: 12 }, x: "a + 1", d1: "a", d2: "a - 1", d3: "a + 2", d4: "2 * a + 1" }, [],
        T("y = ln(x − {a}) fonksiyonunun grafiği x eksenini hangi apsisli noktada keser (şekil)?",
          "At which x-value does the graph of y = ln(x − {a}) cross the x-axis (figure)?",
          "An welcher Stelle schneidet der Graph von y = ln(x − {a}) die x-Achse (Abbildung)?"),
        S(["y = 0 için ln(x − {a}) = 0.", "ln u = 0 ⇔ u = e⁰ = 1.", "x − {a} = 1 ⇒ x = {x}."],
          ["For y = 0: ln(x − {a}) = 0.", "ln u = 0 ⇔ u = e⁰ = 1.", "x − {a} = 1 ⇒ x = {x}."],
          ["Für y = 0: ln(x − {a}) = 0.", "ln u = 0 ⇔ u = e⁰ = 1.", "x − {a} = 1 ⇒ x = {x}."])),
      K({ a: { min: 1, max: 20 }, b: { min: 1, max: 20 }, x: "(a + b) / 2", d1: "a + b", d2: "a", d3: "b", d4: "x + 1" }, ["(a + b) % 2 == 0", "a != b"],
        T("e^(3x − {a}) = e^(x + {b}) denklemini sağlayan x kaçtır (şekil)?",
          "Which x satisfies e^(3x − {a}) = e^(x + {b}) (figure)?",
          "Welches x erfüllt e^(3x − {a}) = e^(x + {b}) (Abbildung)?"),
        S(["e^u fonksiyonu bire birdir; üsler eşit olmalı.", "3x − {a} = x + {b} ⇒ 2x = {=a+b}.", "x = {x}."],
          ["e^u is one-to-one, so the exponents are equal.", "3x − {a} = x + {b} ⇒ 2x = {=a+b}.", "x = {x}."],
          ["e^u ist umkehrbar eindeutig, also sind die Exponenten gleich.", "3x − {a} = x + {b} ⇒ 2x = {=a+b}.", "x = {x}."])),
    ],
  });

  // ---------- 3) Sekizgen ve düzgün çokgenler ----------
  add({
    id: "mat-11-duzgun-sekizgen", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 8, max: 30 }, t: { min: 1, max: 6 }, x: "a * a - 2 * t * t", d1: "a * a", d2: "a * a - 4 * t * t", d3: "a * a - t * t", d4: "x + t" }, ["3 * t < a"],
      T("Kenarı {a} cm olan kare biçimli bir karonun dört köşesinden, dik kenarları {t} cm olan ikizkenar dik üçgenler kesilerek sekizgen bir parça elde ediliyor (şekil). Sekizgenin alanı kaç cm²'dir?",
        "From the four corners of a square tile of side {a} cm, isosceles right triangles with legs {t} cm are cut off, leaving an octagon (figure). What is the octagon's area, in cm²?",
        "Von den vier Ecken einer quadratischen Fliese mit Seitenlänge {a} cm werden gleichschenklig-rechtwinklige Dreiecke mit Katheten {t} cm abgeschnitten; es bleibt ein Achteck (Abbildung). Wie groß ist sein Flächeninhalt in cm²?"),
      S(["Kare alanı {a}² = {d1}.", "Her köşe üçgeni {t} · {t} / 2; dördü 2 · {t}² = {=2*t*t}.", "{d1} − {=2*t*t} = {x} cm²."],
        ["Square area {a}² = {d1}.", "Each corner triangle is {t} · {t} / 2; all four make 2 · {t}² = {=2*t*t}.", "{d1} − {=2*t*t} = {x} cm²."],
        ["Quadratfläche {a}² = {d1}.", "Jedes Eckdreieck ist {t} · {t} / 2; alle vier 2 · {t}² = {=2*t*t}.", "{d1} − {=2*t*t} = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: köşeleri kesilmiş karenin alanı, iç ve dış açı oranından kenar sayısı, ardışık üç köşenin oluşturduğu üçgende taban açısı, iç açılar toplamından bir dış açı, bir köşeden çizilen köşegenlerin ayırdığı üçgen sayısı
    scenarios: [
      {},
      K({ k: { min: 1, max: 9 }, n: "2 * (k + 1)", e: "360 / n", x: "n", d1: "k", d2: "n * (n - 3) / 2", d3: "n + 2", d4: "2 * n" }, [],
        T("Bir düzgün çokgende bir iç açının ölçüsü, bir dış açının ölçüsünün {k} katıdır (şekil). Bu çokgen kaç kenarlıdır?",
          "In a regular polygon one interior angle is {k} times one exterior angle (figure). How many sides does it have?",
          "In einem regelmäßigen Vieleck ist ein Innenwinkel {k}-mal so groß wie ein Außenwinkel (Abbildung). Wie viele Seiten hat es?"),
        S(["İç açı + dış açı = 180°; iç açı = {k} · dış açı ⇒ {=k+1} · dış açı = 180°.", "Dış açı 180 / {=k+1} = {e}°.", "n = 360 / {e} = {x}."],
          ["Interior + exterior = 180°; interior = {k} · exterior ⇒ {=k+1} · exterior = 180°.", "Exterior angle 180 / {=k+1} = {e}°.", "n = 360 / {e} = {x}."],
          ["Innen- + Außenwinkel = 180°; innen = {k} · außen ⇒ {=k+1} · außen = 180°.", "Außenwinkel 180 / {=k+1} = {e}°.", "n = 360 / {e} = {x}."])),
      K({ j: { min: 1, max: 8 }, n: "pick(j, 5, 6, 9, 10, 12, 15, 18, 20)", x: "180 / n", d1: "180 * (n - 2) / n", d2: "360 / n", d3: "x + 10", d4: "90 - x" }, [],
        T("Düzgün bir {n}-genin ardışık üç köşesi A, B ve C'dir (şekil). m(BAC) kaç derecedir?",
          "A, B and C are consecutive vertices of a regular {n}-gon (figure). What is angle BAC, in degrees?",
          "A, B und C sind aufeinanderfolgende Ecken eines regelmäßigen {n}-Ecks (Abbildung). Wie groß ist der Winkel BAC in Grad?"),
        S(["Bir iç açı m(ABC) = 180 · ({n} − 2) / {n} = {d1}°.", "|BA| = |BC| olduğundan ABC ikizkenardır.", "m(BAC) = (180 − {d1}) / 2 = {x}°."],
          ["An interior angle ABC = 180 · ({n} − 2) / {n} = {d1}°.", "|BA| = |BC|, so ABC is isosceles.", "Angle BAC = (180 − {d1}) / 2 = {x}°."],
          ["Ein Innenwinkel ABC = 180 · ({n} − 2) / {n} = {d1}°.", "|BA| = |BC|, also ist ABC gleichschenklig.", "Winkel BAC = (180 − {d1}) / 2 = {x}°."]), { unit: "°" }),
      K({ j: { min: 1, max: 8 }, n: "pick(j, 3, 4, 5, 6, 8, 9, 10, 12)", S: "180 * (n - 2)", x: "360 / n", d1: "S / n", d2: "n", d3: "x + 10", d4: "180 - x / 2" }, [],
        T("İç açılarının ölçüleri toplamı {S}° olan düzgün çokgenin bir dış açısı kaç derecedir (şekil)?",
          "A regular polygon has interior angles adding up to {S}°. What is one exterior angle, in degrees (figure)?",
          "Die Innenwinkel eines regelmäßigen Vielecks ergeben zusammen {S}°. Wie groß ist ein Außenwinkel in Grad (Abbildung)?"),
        S(["180 · (n − 2) = {S} ⇒ n − 2 = {=n-2}, n = {n}.", "Dış açılar toplamı 360°'dir.", "360 / {n} = {x}°."],
          ["180 · (n − 2) = {S} ⇒ n − 2 = {=n-2}, n = {n}.", "The exterior angles add up to 360°.", "360 / {n} = {x}°."],
          ["180 · (n − 2) = {S} ⇒ n − 2 = {=n-2}, n = {n}.", "Die Außenwinkel ergeben zusammen 360°.", "360 / {n} = {x}°."]), { unit: "°" }),
      K({ n: { min: 5, max: 14 }, x: "n - 2", d1: "n - 3", d2: "n", d3: "n * (n - 3) / 2", d4: "n + 1" }, [],
        T("Dışbükey {n}-gen biçimli bir pasta, bir köşesinden diğer köşelere düz çizgilerle kesiliyor (şekil). Kaç üçgen dilim elde edilir?",
          "A cake shaped like a convex {n}-gon is cut with straight cuts from one vertex to all the other vertices (figure). How many triangular slices result?",
          "Ein Kuchen in Form eines konvexen {n}-Ecks wird mit geraden Schnitten von einer Ecke zu allen anderen Ecken geteilt (Abbildung). Wie viele dreieckige Stücke entstehen?"),
        S(["Bir köşeden komşu olmayan {=n-3} köşeye köşegen çizilir.", "{=n-3} köşegen çokgeni {=n-3} + 1 parçaya ayırır.", "{x} üçgen."],
          ["From one vertex, diagonals go to the {=n-3} non-adjacent vertices.", "{=n-3} diagonals split the polygon into {=n-3} + 1 parts.", "{x} triangles."],
          ["Von einer Ecke gehen Diagonalen zu den {=n-3} nicht benachbarten Ecken.", "{=n-3} Diagonalen teilen das Vieleck in {=n-3} + 1 Teile.", "{x} Dreiecke."])),
    ],
  });
})();
