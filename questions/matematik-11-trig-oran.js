// MATEMATİK · 11. sınıf trigonometride oran ve ölçek: iki dalganın genlik ve periyot oranı, ortak merkezli yaylar, saat ibresi uçları, genliğe orandan açı, kayışlı kasnak; koordinat oranı, ölçeklenen grafik, dişli işaretleri, bisiklet aktarması, yay oranı; iki eğrinin ortak değeri, ortak tepe anları, dişli üstünde yükseklik, iki kulvar, doğru parçası oranı, açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-trig-oran.js benzetme, sayma ya da sayısal hesapla bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e, k = 0) => `abs((${e}) * ${10 ** k} - round((${e}) * ${10 ** k})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek): çeldiriciler cevaptan ve birbirinden ayrı, işaretler olumlu
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { eksi, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, ...(eksi ? [] : ["y > 0", ...ds.map((d) => `(${d}) > 0`)]), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  // test kalıbı: 5 kurgu ayrı düzenek
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  // açık uçlu: madde(birim, cevap, ondalık, soru, çözüm)
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  // koordinat düzlemi: x ve y aralığı, piksel boyutu; fn eğri çizer, iz bir noktayı eksenlere kesik çizgiyle bağlar
  const eksen = (f, { x: [a, b], y: [c, d], w = 300, h = 200, ax = "x", ay = "y", sol = 34 }) => {
    const s = f.svg(w, h), X = (t) => sol + ((t - a) / (b - a)) * (w - sol - 30), Y = (t) => h - 24 - ((t - c) / (d - c)) * (h - 50);
    const y0 = Y(Math.max(c, 0)), x0 = X(Math.max(a, 0));
    const E = {
      s, X, Y,
      cerceve: () => { s.add(f.arrow(X(a), y0, X(b) + 12, y0, "thin", 7), f.arrow(x0, Y(c), x0, Y(d) - 12, "thin", 7), f.text(X(b) + 16, y0 - 10, ax, { size: 12, cls: "mut" }), f.text(x0 + 8, Y(d) - 14, ay, { size: 12, cls: "mut", a: "start" })); return E; },
      fn: (g, p = a, q = b, cls = "plot", n = 90) => { let l = []; const bas = () => { if (l.length > 1) s.add(f.polyline(l, cls)); l = []; }; for (let i = 0; i <= n; i++) { const t = p + ((q - p) * i) / n, u = g(t); if (Number.isFinite(u) && u >= c - 1e-9 && u <= d + 1e-9) l.push([X(t), Y(u)]); else bas(); } bas(); return E; },
      alan: (g, p, q, alt = () => 0, n = 60, cls = "liq") => { const l = []; for (let i = 0; i <= n; i++) l.push([X(p + ((q - p) * i) / n), Y(g(p + ((q - p) * i) / n))]); for (let i = n; i >= 0; i--) l.push([X(p + ((q - p) * i) / n), Y(alt(p + ((q - p) * i) / n))]); s.add(f.poly(l, cls)); return E; },
      nk: (p, q) => { s.add(f.dot(X(p), Y(q), 3)); return E; },
      xt: (t, et, dy = 13, dx = 0) => { s.add(f.line(X(t), y0 - 3, X(t), y0 + 3, "thin"), f.text(X(t) + dx, y0 + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true })); return E; },
      yt: (t, et, dx = -7, dy = 0) => { s.add(f.line(x0 - 3, Y(t), x0 + 3, Y(t), "thin"), f.text(x0 + dx, Y(t) + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true, a: dx < 0 ? "end" : "start" })); return E; },
      iz: (p, q) => { s.add(f.line(X(p), Y(q), X(p), y0, "dash"), f.line(X(p), Y(q), x0, Y(q), "dash")); return E; },
      yaz: (p, q, et, dx = 0, dy = 0, o = {}) => { s.add(f.text(X(p) + dx, Y(q) + dy, et, { size: 12, halo: true, ...o })); return E; },
    };
    return E;
  };
  const eT = (t) => [t, t, t];
  const KS = { kesir: true, decimals: 6 };
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 13 }, o));
  const lg = (b, x) => Math.log(x) / Math.log(b);
  const yay = (f, x, y, r, a, b, cls = "thin") => { const P = []; for (let i = 0; i <= 40; i++) { const t = ((a + ((b - a) * i) / 40) * Math.PI) / 180; P.push([x + r * Math.cos(t), y - r * Math.sin(t)]); } return f.polyline(P, cls); };
  const kutup = (x, y, r, a) => [x + r * Math.cos((a * Math.PI) / 180), y - r * Math.sin((a * Math.PI) / 180)];
  // dişli çark: N diş, dış yarıçap R; faz dişlerin dönüşü (derece)
  const cark = (f, s, x, y, R, N, faz = 0) => { const P = [], d = 360 / N, h = Math.min(6, (Math.PI * R) / N); for (let i = 0; i < N; i++) [[0, R - h], [0.2, R], [0.5, R], [0.7, R - h]].forEach(([p, r]) => P.push(kutup(x, y, r, faz + (i + p) * d))); s.add(f.poly(P, "ln"), f.circle(x, y, 3, "obj")); };
  // ---------- 1) kolay ----------
  kalip("mat-11-trig-oran-kolay", "mat-trigonometri", 11, 1, [
    // 1: grafikten genlik ve periyot oranı
    K({ a: ar(2, 8), b: ar(2, 8), m: ar(2, 4) }, "a * m / b", ["a / (b * m)", "b * m / a", "a / b + m", "b / (a * m)"], ["abs(a - b) >= 2"],
      ["Şekilde f(x) = a · sin x (düz) ve g(x) = b · sin(mx) (kesikli) fonksiyonlarının grafikleri verilmiştir (a, b > 0). f'nin genliğinin g'nin genliğine oranı p, f'nin esas periyodunun g'nin esas periyoduna oranı q olduğuna göre p · q kaçtır?", "The figure shows the graphs of f(x) = a · sin x (solid) and g(x) = b · sin(mx) (dashed), with a, b > 0. Let p be the ratio of the amplitude of f to that of g, and q the ratio of the fundamental period of f to that of g. What is p · q?", "Die Abbildung zeigt die Graphen von f(x) = a · sin x (durchgezogen) und g(x) = b · sin(mx) (gestrichelt), a, b > 0. p sei das Verhältnis der Amplitude von f zu der von g, q das Verhältnis der kleinsten Periode von f zu der von g. Wie groß ist p · q?"],
      [["Grafikten genlikler {a} ve {b}: p = {=a/b:k}", "From the graph the amplitudes are {a} and {b}: p = {=a/b:k}", "Aus dem Graphen: Amplituden {a} und {b}, also p = {=a/b:k}"],
        ["f'nin periyodu 360°, g'ninki {=360/m}°: q = {m}", "The period of f is 360°, that of g is {=360/m}°: q = {m}", "Die Periode von f ist 360°, die von g {=360/m}°: q = {m}"], "p · q = {y:k}"], Object.assign({}, KS, {
        figure: (u, f) => { const A = Math.max(u.a, u.b), E = eksen(f, { x: [0, 372], y: [-A * 1.15, A * 1.3], w: 290, h: 190, sol: 30 }).cerceve(), r = Math.PI / 180; E.fn((t) => u.a * Math.sin(t * r), 0, 360, "plot", 120).fn((t) => u.b * Math.sin(u.m * t * r), 0, 360, "dash", 180); E.yt(u.a, f.n(u.a)).yt(u.b, f.n(u.b)); [360 / u.m, 360].forEach((t) => E.s.add(f.line(E.X(t), E.Y(0), E.X(t), E.Y(-1.15 * A), "thin"), f.text(E.X(t), E.Y(-1.15 * A) + 11, f.n(t) + "°", { size: 12 }))); E.s.add(f.line(E.X(0), E.Y(u.a), E.X(90), E.Y(u.a), "thin"), f.line(E.X(0), E.Y(u.b), E.X(90 / u.m), E.Y(u.b), "thin")); return E.s; } })),
    // 2: ortak merkezli iki çemberde yay oranı
    K({ r: ar(3, 9), R: ar(5, 18), t: ar(1, 5) }, "t * R", ["t * r + R - r", "t * r * r / R", "t * R * R / r", "t * r + R"], ["R >= r + 2", TAM("t * r * r / R", 1), TAM("t * R * R / r", 1)],
      ["Şekildeki O merkezli iki daire diliminin merkez açıları aynıdır. İçteki yayın yarıçapı {r} cm, uzunluğu {=t*r} cm; dıştaki yayın yarıçapı {R} cm'dir. Dıştaki yayın uzunluğu kaç cm'dir?", "The two sectors with centre O in the figure have the same central angle. The inner arc has radius {r} cm and length {=t*r} cm; the outer arc has radius {R} cm. How long is the outer arc, in cm?", "Die beiden Kreissektoren mit Mittelpunkt O in der Abbildung haben denselben Mittelpunktswinkel. Der innere Bogen hat den Radius {r} cm und die Länge {=t*r} cm, der äußere den Radius {R} cm. Wie lang ist der äußere Bogen, in cm?"],
      [["Aynı merkez açıda yay uzunlukları yarıçaplarla orantılıdır.", "For the same central angle the arc lengths are proportional to the radii.", "Beim selben Mittelpunktswinkel sind die Bogenlängen zu den Radien proportional."], "{=t*r} · {R} / {r} = {y} cm"], { unit: "cm", decimals: 0,
        figure: (u, f) => { const s = f.svg(250, 170), x = 125, y = 152, k = 130 / u.R, r = u.r * k, R = u.R * k, a = 50, b = 130; s.add(f.line(x, y, ...kutup(x, y, R, a), "ln"), f.line(x, y, ...kutup(x, y, R, b), "ln"), yay(f, x, y, r, a, b, "plot"), yay(f, x, y, R, a, b, "plot"), et(f, x, y + 12, "O", { cls: "b" }), et(f, x, y - r - 11, f.n(u.t * u.r) + " cm", { halo: true }), et(f, x, y - R - 11, "?", { cls: "b" })); const [px, py] = kutup(x, y, r / 2, a), dx = -16 * Math.sin((b * Math.PI) / 180), dy = 16 * Math.cos((b * Math.PI) / 180), [ux, uy] = kutup(x + dx, y + dy, R, b), [qx, qy] = kutup(x + dx, y + dy, R / 2, b); s.add(f.arrow(qx, qy, ux, uy, "thin", 6), f.arrow(qx, qy, x + dx, y + dy, "thin", 6), et(f, px + 12, py + 8, f.n(u.r) + " cm", { a: "start", size: 12 }), et(f, qx - 8, qy + 6, f.n(u.R) + " cm", { a: "end", size: 12 })); return s; } }),
    // 3: yelkovan ve akrep uçlarının aldığı yolların oranı
    K({ a: ar(8, 30), b: ar(5, 24) }, "12 * a / b", ["a / b", "60 * a / b", "12 * b / a", "12 + a - b"], ["b < a", TAM("12 * a / b", 1), "a - b >= 2"],
      ["Bir saatin yelkovanı {a} cm, akrebi {b} cm uzunluğundadır (şekil). Aynı sürede yelkovanın ucunun aldığı yol, akrebin ucunun aldığı yolun kaç katıdır?", "The minute hand of a clock is {a} cm long and the hour hand {b} cm (see the figure). In the same time, how many times as long as the path of the tip of the hour hand is the path of the tip of the minute hand?", "Der Minutenzeiger einer Uhr ist {a} cm, der Stundenzeiger {b} cm lang (siehe Abbildung). Wie viel Mal so lang wie der Weg der Stundenzeigerspitze ist in derselben Zeit der Weg der Minutenzeigerspitze?"],
      [["Yelkovan 1 saatte 2π radyan, akrep 2π/12 radyan döner: açı oranı 12", "In 1 hour the minute hand turns 2π, the hour hand 2π/12 radians: angle ratio 12", "In 1 Stunde dreht sich der Minutenzeiger um 2π, der Stundenzeiger um 2π/12: Winkelverhältnis 12"],
        ["Yol = yarıçap · açı: oran 12 · {a}/{b} = {=12*a/b:1}", "Path = radius · angle: ratio 12 · {a}/{b} = {=12*a/b:1}", "Weg = Radius · Winkel: Verhältnis 12 · {a}/{b} = {=12*a/b:1}"]], { decimals: 1,
        figure: (u, f) => { const s = f.svg(250, 190), x = 125, y = 95, R = 84, L = (R - 12) * (u.b / u.a), M = R - 12; s.add(f.circle(x, y, R, "ln thick")); for (let i = 0; i < 12; i++) s.add(f.line(...kutup(x, y, R - 6, i * 30), ...kutup(x, y, R, i * 30), "thin")); s.add(f.line(x, y, ...kutup(x, y, M, 60), "ln"), f.line(x, y, ...kutup(x, y, L, 165), "acc thick"), f.dot(x, y, 3)); const [mx, my] = kutup(x, y, M * 0.55, 60), [hx, hy] = kutup(x, y, L * 0.65, 165); s.add(et(f, mx + 10, my + 4, f.n(u.a) + " cm", { a: "start", size: 12 }), et(f, hx, hy + 16, f.n(u.b) + " cm", { size: 12 })); return s; } }),
    // 4: genliğe orandan açı
    K({ i: ar(1, 4), k: ar(2, 20) }, "pick(i, 30, 150, 210, 330)", ["pick(i, 60, 120, 240, 300)", "pick(i, 150, 30, 330, 210)", "pick(i, 120, 60, 300, 240)", "pick(i, 210, 330, 30, 150)"], [],
      ["Şekilde y = {=2*k} · sin x grafiği ile y = {if:i > 2|−|}{k} doğrusu 0° ≤ x ≤ 360° aralığında iki noktada kesişiyor. Soldan {if:i == 1|birinci|{if:i == 2|ikinci|{if:i == 3|birinci|ikinci}}} kesişim noktası P'dir. P'nin apsisi kaç derecedir?", "In the figure the graph of y = {=2*k} · sin x and the line y = {if:i > 2|−|}{k} meet at two points for 0° ≤ x ≤ 360°. P is the {if:i == 1|first|{if:i == 2|second|{if:i == 3|first|second}}} of these points from the left. What is the x-coordinate of P, in degrees?", "In der Abbildung schneiden sich der Graph von y = {=2*k} · sin x und die Gerade y = {if:i > 2|−|}{k} für 0° ≤ x ≤ 360° in zwei Punkten. P ist der {if:i == 1|erste|{if:i == 2|zweite|{if:i == 3|erste|zweite}}} dieser Punkte von links. Welche x-Koordinate hat P, in Grad?"],
      [["P'de sin x = {if:i > 2|−|}{k}/{=2*k} = {if:i > 2|−|}1/2", "At P: sin x = {if:i > 2|−|}{k}/{=2*k} = {if:i > 2|−|}1/2", "In P gilt sin x = {if:i > 2|−|}{k}/{=2*k} = {if:i > 2|−|}1/2"],
        ["Dayanak açı 30°; P'nin apsisi {=pick(i,30,150,210,330)}° olur: x = {y}°", "The reference angle is 30°; the x-coordinate of P is {=pick(i,30,150,210,330)}°: x = {y}°", "Der Bezugswinkel ist 30°; die x-Koordinate von P ist {=pick(i,30,150,210,330)}°: x = {y}°"]], { unit: "°", decimals: 0,
        figure: (u, f) => { const s0 = u.i > 2 ? -1 : 1, x = [30, 150, 210, 330][u.i - 1], A = 2 * u.k, E = eksen(f, { x: [0, 380], y: [-A * 1.2, A * 1.3], w: 290, h: 180, sol: 34 }).cerceve(), r = Math.PI / 180; E.fn((t) => A * Math.sin(t * r), 0, 360, "plot", 120); E.s.add(f.line(E.X(0), E.Y(s0 * u.k), E.X(360), E.Y(s0 * u.k), "dash")); E.yt(A, f.n(A)).yt(s0 * u.k, (s0 < 0 ? "−" : "") + f.n(u.k)).xt(180, "180°", 14, -16).xt(360, "360°", -11, -8); E.nk(x, s0 * u.k); E.yaz(x, s0 * u.k, "P", u.i % 2 ? -10 : 10, -12); return E.s; } }),
    // 5: kayışlı kasnaklarda açısal hız oranı
    K({ r: ar(4, 12), R: ar(9, 30), n: ar(3, 40) }, "n * r / (30 * R)", ["n * R / (30 * r)", "n * r / (60 * R)", "n / 30", "n * r / R"], ["R > r", TAM("n * r / (30 * R)", 2)],
      ["Yarıçapları {r} cm ve {R} cm olan iki kasnak kaymayan bir kayışla bağlıdır (şekil). Küçük kasnak dakikada {n} tur döndüğüne göre büyük kasnak saniyede kπ radyan döner. k kaçtır?", "Two pulleys of radius {r} cm and {R} cm are joined by a belt that does not slip (see the figure). The small pulley makes {n} revolutions per minute, so the large one turns kπ radians per second. What is k?", "Zwei Riemenscheiben mit den Radien {r} cm und {R} cm sind durch einen Riemen verbunden, der nicht rutscht (siehe Abbildung). Die kleine Scheibe macht {n} Umdrehungen pro Minute; die große dreht sich in jeder Sekunde um kπ Radiant. Wie groß ist k?"],
      [["Küçük kasnak saniyede {n}/60 tur döner.", "The small pulley makes {n}/60 turns per second.", "Die kleine Scheibe macht je Sekunde {n}/60 Umdrehungen."],
        ["Kayış yolu eşit: büyük kasnağın turu yarıçap oranıyla küçülür: {n}/60 · {r}/{R}", "Equal belt length: the large pulley turns less in the ratio of the radii: {n}/60 · {r}/{R}", "Gleicher Riemenweg: Die große Scheibe dreht sich im Verhältnis der Radien weniger: {n}/60 · {r}/{R}"], "k = 2 · {n} · {r} / (60 · {R}) = {=n*r/(30*R):2}"], { decimals: 2,
        figure: (u, f) => { const k = 56 / u.R, r = u.r * k, R = u.R * k, x1 = 24 + r, x2 = 220, y = 70, s = f.svg(x2 + R + 12, 140), D = x2 - x1, t = (Math.asin((R - r) / D) * 180) / Math.PI; s.add(f.circle(x1, y, r, "ln thick"), f.circle(x2, y, R, "ln thick"), f.dot(x1, y, 3), f.dot(x2, y, 3), f.line(...kutup(x1, y, r, 90 + t), ...kutup(x2, y, R, 90 + t), "acc"), f.line(...kutup(x1, y, r, 270 - t), ...kutup(x2, y, R, 270 - t), "acc"), yay(f, x1, y, r, 90 + t, 270 - t, "acc"), yay(f, x2, y, R, -90 - t, 90 + t, "acc"), f.line(x1, y, x1 + r, y, "thin"), f.line(x2, y, x2 + R, y, "thin"), et(f, x1 + 2, y + Math.max(r, 10) + 16, f.n(u.r) + " cm", { size: 12 }), et(f, x2, y + 16, f.n(u.R) + " cm", { size: 12 })); return s; } }),
  ]);

})();
