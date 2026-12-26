// MATEMATİK · 11. sınıf (Maarif MAT.11 Üstel ve Logaritmik Fonksiyonlar): katlanma, logaritma modelleri, iki adımlı denklemler, açık uçlu üstel süreç (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-ustel-log-model.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
    return { vars: { ...vars, y }, where: [...where, ...(eksi ? [] : ["y > 0", ...ds.map((d) => `(${d}) > 0`)]), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, ...o };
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
  // yandan görünüş parçaları: (cx, yb) taban merkezi, R yarıçap, h yükseklik (piksel); arka kenarlar kesik çizilir
  const EL = 0.26;
  const yarim = (f, cx, cy, R, ust, cls) => f.path(`M${cx - R},${cy} A${R},${R * EL} 0 0 ${ust ? 1 : 0} ${cx + R},${cy}`, cls);
  const silindirP = (f, s, cx, yb, R, h, cls = "obj", kapak = true) => { s.add(f.path(`M${cx - R},${yb - h} L${cx - R},${yb} A${R},${R * EL} 0 0 0 ${cx + R},${yb} L${cx + R},${yb - h} A${R},${R * EL} 0 0 0 ${cx - R},${yb - h} Z`, cls), yarim(f, cx, yb, R, true, "dash"), yarim(f, cx, yb - h, R, false, "ln")); if (kapak) s.add(yarim(f, cx, yb - h, R, true, "ln")); };
  const koniP = (f, s, cx, yb, R, h, cls = "obj") => { s.add(f.path(`M${cx - R},${yb} L${cx},${yb - h} L${cx + R},${yb} A${R},${R * EL} 0 0 1 ${cx - R},${yb} Z`, cls), yarim(f, cx, yb, R, true, "dash")); };
  const yariKureP = (f, s, cx, y, R, ust, cls = "obj") => s.add(f.path(`M${cx - R},${y} A${R},${R} 0 0 ${ust ? 1 : 0} ${cx + R},${y}`, cls));
  // eğik izdüşümde dikdörtgenler prizması; et: { a, b, c } kenar yazıları
  const kutuP = (f, s, x, yb, a, b, c, et = {}) => { const dx = b * 0.6, dy = b * 0.36; s.add(f.poly([[x, yb], [x + a, yb], [x + a, yb - c], [x, yb - c]], "obj"), f.poly([[x + a, yb], [x + a + dx, yb - dy], [x + a + dx, yb - c - dy], [x + a, yb - c]], "obj"), f.poly([[x, yb - c], [x + a, yb - c], [x + a + dx, yb - c - dy], [x + dx, yb - c - dy]], "obj")); if (et.a) s.add(f.text(x + a / 2, yb + 13, et.a, { size: 12 })); if (et.b) s.add(f.text(x + a + dx / 2 + 8, yb - dy / 2 + 9, et.b, { size: 12, a: "start" })); if (et.c) s.add(f.text(x - 7, yb - c / 2, et.c, { size: 12, a: "end" })); };
  // düşey ölçü oku ve yazısı
  const olcuV = (f, s, x, y1, y2, et, sol) => s.add(f.line(x, y1, x, y2, "thin"), f.line(x - 4, y1, x + 4, y1, "thin"), f.line(x - 4, y2, x + 4, y2, "thin"), f.text(x + (sol ? -7 : 7), (y1 + y2) / 2, et, { size: 12, a: sol ? "end" : "start" }));
  const olcuH = (f, s, x1, x2, y, et, alt = true) => s.add(f.line(x1, y, x2, y, "thin"), f.line(x1, y - 4, x1, y + 4, "thin"), f.line(x2, y - 4, x2, y + 4, "thin"), f.text((x1 + x2) / 2, y + (alt ? 12 : -10), et, { size: 12 }));
  // ---------- 1) kolay ----------
  kalip("mat-11-ustel-log-ilk-adim", "mat-logaritma", 11, 1, [
    K({ t: ar(1, 5), n: ar(3, 7) }, "t * pow(2, n)", ["t * 2 * n", "t * pow(2, n - 1)", "t * n * n", "t * pow(2, n + 1)"], [],
      ["Kalınlığı {t} mm olan bir kumaş her seferinde ikiye katlanıyor. {n} katlamadan sonra kalınlık kaç mm olur?", "A cloth {t} mm thick is folded in half again and again. How thick is it after {n} folds, in mm?", "Ein {t} mm dickes Tuch wird immer wieder in der Mitte gefaltet. Wie dick ist es nach {n} Faltungen, in mm?"],
      [["Her katlama kalınlığı 2 katına çıkarır.", "Each fold doubles the thickness.", "Jede Faltung verdoppelt die Dicke."], "{t} · 2<sup>{n}</sup> = {t} · {=pow(2,n)} = {y} mm"],
      { unit: "mm", figure: (u, f) => { const s = f.svg(320, 110); [0, 1, 2].forEach((i) => { const w = 110 / 2 ** i, x = 20 + [0, 140, 230][i], h = 7; for (let j = 0; j < 2 ** i; j++) s.add(f.rect(x, 76 - (j + 1) * h, w, h, "liq"), f.rect(x, 76 - (j + 1) * h, w, h, "ln")); s.add(f.text(x + w / 2, 94, i + "", { size: 13 })); }); s.add(f.text(290, 60, "…", { size: 18 }), f.text(290, 94, "n", { size: 13 })); return s; } }),
    K({ a: ar(1, 7), k: ar(1, 5), b: "a + k" }, "pow(10, k)", ["pow(10, k + 1)", "k", "pow(2, k)", "a + b"], ["b <= 8"],
      ["Bir çözeltinin pH değeri, pH = −log[H⁺] ile bulunur. pH değeri {a} olan çözeltideki [H⁺], pH değeri {b} olan çözeltidekinin kaç katıdır?", "The pH of a solution is pH = −log[H⁺]. How many times greater is [H⁺] in a solution of pH {a} than in a solution of pH {b}?", "Der pH-Wert einer Lösung ist pH = −log[H⁺]. Wievielmal so groß ist [H⁺] in einer Lösung mit pH {a} wie in einer mit pH {b}?"],
      ["[H⁺] = 10<sup>−pH</sup>", "10<sup>−{a}</sup> / 10<sup>−{b}</sup> = 10<sup>{k}</sup> = {y}"]),
    K({ a: ar(2, 10), k: ar(2, 4), x0: "pow(a, k)" }, "a", ["a - 1", "a * a", "a + 1", "a * k"], ["x0 <= 1000"],
      ["Grafiği verilen y = log<sub>a</sub> x fonksiyonu ({x0}, {k}) noktasından geçiyor. Taban a kaçtır?", "The graph of y = log<sub>a</sub> x shown passes through ({x0}, {k}). What is the base a?", "Der gezeigte Graph von y = log<sub>a</sub> x geht durch ({x0}, {k}). Wie groß ist die Basis a?"],
      ["log<sub>a</sub> {x0} = {k} ⇒ a<sup>{k}</sup> = {x0}", "a = {y}"],
      { figure: (u, f) => { const X = u.x0 * 1.3, E = eksen(f, { x: [0, X], y: [-1.2, u.k + 0.8] }).cerceve(); return E.fn((x) => Math.log(x) / Math.log(u.a), X * 0.0015, X, "plot", 700).iz(u.x0, u.k).nk(u.x0, u.k).xt(u.x0).yt(u.k).s; } }),
    K({ b: v(2, 3, 5), k: ar(3, 6), c: ar(1, 9), N: "pow(b, k)" }, "k + c", ["k", "N / b", "k * c", "k + c + 1"], ["N <= 800", "c > 1"],
      ["{b}<sup>x−{c}</sup> = {N} eşitliğini sağlayan x kaçtır?", "Which x satisfies {b}<sup>x−{c}</sup> = {N}?", "Welches x erfüllt {b}<sup>x−{c}</sup> = {N}?"],
      ["{N} = {b}<sup>{k}</sup>", "x − {c} = {k} ⇒ x = {y}"]),
    K({ N: v(10, 20, 50, 100), h: v(2, 4, 5, 6, 8, 10), k: ar(2, 4), S: "N * pow(3, k)" }, "k * h", ["pow(3, k) * h", "(k + 1) * h", "S / N", "3 * k * h"], [],
      ["Bir kültürdeki hücre sayısı her {h} saatte 3 katına çıkıyor. Başlangıçta {N} hücre varken hücre sayısı kaç saat sonra {S} olur?", "The number of cells in a culture triples every {h} hours. Starting from {N} cells, after how many hours are there {S}?", "Die Zellzahl einer Kultur verdreifacht sich alle {h} Stunden. Anfangs sind es {N} Zellen. Nach wie vielen Stunden sind es {S}?"],
      ["{S} / {N} = {=pow(3,k)} = 3<sup>{k}</sup>", ["{k} kez 3 katına çıkma süresi: {k} · {h} = {y} saat", "It triples {k} times: {k} · {h} = {y} h", "Es verdreifacht sich {k}-mal: {k} · {h} = {y} h"]], { unit: "h" }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-ustel-log-uygulama", "mat-logaritma", 11, 2, [
    K({ m: ar(1, 8), j: ar(1, 3), kat: "pow(10, 2 * j)" }, "m + 5 * j", ["m + 2 * j", "m + 2.5 * j", "5 * j", "m + 10 * j"], ["kat <= 1000000"],
      ["Yıldızların parlaklık sınıfları arasındaki fark m₂ − m₁ = 2,5 · log(F₁/F₂) ile bulunur; F, bize ulaşan ışık akısıdır. Sınıfı {m} olan bir yıldızın akısı, ikinci yıldızınkinin {kat} katıdır. İkinci yıldızın sınıfı kaçtır?", "The difference between two stars' magnitudes is m₂ − m₁ = 2.5 · log(F₁/F₂), where F is the light flux reaching us. A star of magnitude {m} has {kat} times the flux of a second star. What is the magnitude of the second star?", "Für die Größenklassen zweier Sterne gilt m₂ − m₁ = 2,5 · log(F₁/F₂); F ist der bei uns ankommende Lichtstrom. Ein Stern der Größenklasse {m} hat den {kat}-fachen Lichtstrom eines zweiten Sterns. Welche Größenklasse hat der zweite Stern?"],
      ["log(F₁/F₂) = log {kat} = {=2*j}", ["m₂ = {m} + 2,5 · {=2*j} = {y}", "m₂ = {m} + 2.5 · {=2*j} = {y}", "m₂ = {m} + 2,5 · {=2*j} = {y}"]]),
    K({ d: v(2, 3, 4, 5, 6, 8), k: ar(3, 6), s: v(1, 2, 5, 10), I: "s * pow(2, k)" }, "k * d", ["pow(2, k) * d", "(k - 1) * d", "(k + 1) * d", "2 * k * d"], [],
      ["Boyalı bir cam, {d} mm kalınlığında geçen ışığın şiddetini yarıya indiriyor. Cama {I} birim şiddetinde ışık geliyor, camdan {s} birim çıkıyor. Camın kalınlığı kaç mm'dir?", "In a tinted glass every {d} mm halves the intensity of the light passing through. Light of intensity {I} units enters and {s} units come out. How thick is the glass, in mm?", "In einem getönten Glas halbiert sich die Lichtstärke auf je {d} mm. Es tritt Licht der Stärke {I} ein und {s} aus. Wie dick ist das Glas, in mm?"],
      ["{I} · (1/2)<sup>x/{d}</sup> = {s} ⇒ 2<sup>x/{d}</sup> = {=pow(2,k)} = 2<sup>{k}</sup>", "x = {k} · {d} = {y} mm"],
      { unit: "mm", figure: (u, f) => { const s = f.svg(290, 140); s.add(f.rect(110, 20, 70, 92, "liq"), f.rect(110, 20, 70, 92, "ln")); [44, 66, 88].forEach((y) => s.add(f.arrow(30, y, 106, y, "acc"), f.line(112, y, 178, y, "dash"))); s.add(f.arrow(184, 66, 250, 66, "acc"), f.text(62, 28, f.n(u.I), { size: 14 }), f.text(220, 52, f.n(u.s), { size: 14 }), f.text(145, 126, "x = ?", { size: 13, cls: "b" })); return s; } }),
    K({ a: ar(-6, 5), n: ar(5, 14), b: "a + n" }, "n - 1", ["n", "n + 1", "n - 2", "n + 2"], ["a != 0", "b > 1"],
      ["f(x) = log(x {if:a > 0|−|+} {=abs(a)}) + log({b} − x) fonksiyonunun tanım kümesinde kaç tam sayı vardır?", "How many integers are in the domain of f(x) = log(x {if:a > 0|−|+} {=abs(a)}) + log({b} − x)?", "Wie viele ganze Zahlen enthält die Definitionsmenge von f(x) = log(x {if:a > 0|−|+} {=abs(a)}) + log({b} − x)?"],
      ["x {if:a > 0|−|+} {=abs(a)} > 0,  {b} − x > 0 ⇒ {a} < x < {b}", ["Tam sayılar: {=a+1}, …, {=b-1}; sayısı {y}", "Integers: {=a+1}, …, {=b-1}; there are {y}", "Ganze Zahlen: {=a+1}, …, {=b-1}; das sind {y}"]]),
    K({ b: v(2, 3), k: ar(2, 6), c: ar(0, 5) }, "k * (pow(b, k) + c)", ["k * pow(b, k)", "pow(b, k) + c", "k * (pow(b, k) + c) / 2", "k * (b * k + c)"], ["pow(b, k) < 300", "c > 0"],
      ["Şekilde bir köşesi y = {b}<sup>x</sup> + {c} eğrisi, iki kenarı eksenler üzerinde olan dikdörtgenin alanı kaç birimkaredir?", "The rectangle in the figure has one corner on the curve y = {b}<sup>x</sup> + {c} and two sides on the axes. What is its area, in square units?", "Das Rechteck in der Abbildung hat eine Ecke auf der Kurve y = {b}<sup>x</sup> + {c} und zwei Seiten auf den Achsen. Wie groß ist seine Fläche in Flächeneinheiten?"],
      [["Yükseklik: {b}<sup>{k}</sup> + {c} = {=pow(b,k)+c}", "Height: {b}<sup>{k}</sup> + {c} = {=pow(b,k)+c}", "Höhe: {b}<sup>{k}</sup> + {c} = {=pow(b,k)+c}"], ["Alan = {k} · {=pow(b,k)+c} = {y}", "Area = {k} · {=pow(b,k)+c} = {y}", "Fläche = {k} · {=pow(b,k)+c} = {y}"]],
      { figure: (u, f) => { const g = (x) => u.b ** x + u.c, m = g(u.k), E = eksen(f, { x: [-1, u.k * 1.3], y: [0, m * 1.25] }); E.s.add(f.rect(E.X(0), E.Y(m), E.X(u.k) - E.X(0), E.Y(0) - E.Y(m), "liq"), f.line(E.X(0), E.Y(m), E.X(u.k), E.Y(m), "ln"), f.line(E.X(u.k), E.Y(m), E.X(u.k), E.Y(0), "ln")); return E.cerceve().fn(g, -1, u.k * 1.3).nk(u.k, m).xt(u.k).s; } }),
    K({ b: v(2, 3, 5), k: ar(2, 6), p: ar(1, 6), q: ar(1, 9), N: "pow(b, k) + q" }, "k + p", ["k", "abs(k - p)", "k * p", "k + p + q"], ["N < 800", "k != p"],
      ["f(x) = {b}<sup>x−{p}</sup> + {q} olduğuna göre f⁻¹({N}) kaçtır?", "If f(x) = {b}<sup>x−{p}</sup> + {q}, what is f⁻¹({N})?", "Es sei f(x) = {b}<sup>x−{p}</sup> + {q}. Wie groß ist f⁻¹({N})?"],
      ["{b}<sup>x−{p}</sup> + {q} = {N} ⇒ {b}<sup>x−{p}</sup> = {=N-q} = {b}<sup>{k}</sup>", "x = {k} + {p} = {y}"]),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-ustel-log-zor", "mat-logaritma", 11, 3, [
    K({ i: ar(0, 3), g: ar(1, 4), j: "i + g", b: ar(1, 9), d: "pow(2, j) - pow(2, i)", a: "b + d", c: "i + j" }, "a + pow(2, i)", ["a", "a + pow(2, j)", "pow(2, c)", "a + b + pow(2, c)"], ["pow(2, c) <= 512"],
      ["log<sub>2</sub>(x − {a}) + log<sub>2</sub>(x − {b}) = {c} denkleminin kökü kaçtır?", "What is the root of log<sub>2</sub>(x − {a}) + log<sub>2</sub>(x − {b}) = {c}?", "Welche Lösung hat log<sub>2</sub>(x − {a}) + log<sub>2</sub>(x − {b}) = {c}?"],
      ["(x − {a})(x − {b}) = 2<sup>{c}</sup> = {=pow(2,c)}", ["Kökler {=a+pow(2,i)} ve {=b-pow(2,i)}; x > {a} olmalıdır.", "Roots {=a+pow(2,i)} and {=b-pow(2,i)}; but x > {a} is required.", "Lösungen {=a+pow(2,i)} und {=b-pow(2,i)}; es muss x > {a} gelten."], "x = {y}"]),
    K({ i: ar(1, 5), g: ar(1, 5), j: "i + g", S: "pow(2, i) + pow(2, j)", P: "pow(2, i + j)" }, "i * i + j * j", ["i + j", "(i + j) * (i + j)", "S", "2 * i * j"], ["j <= 7"],
      ["4<sup>x</sup> − {S} · 2<sup>x</sup> + {P} = 0 denkleminin köklerinin kareleri toplamı kaçtır?", "What is the sum of the squares of the roots of 4<sup>x</sup> − {S} · 2<sup>x</sup> + {P} = 0?", "Wie groß ist die Summe der Quadrate der Lösungen von 4<sup>x</sup> − {S} · 2<sup>x</sup> + {P} = 0?"],
      ["2<sup>x</sup> = u:  u² − {S}u + {P} = 0", "u = {=pow(2,i)}, u = {=pow(2,j)} ⇒ x = {i}, x = {j}", "{i}² + {j}² = {y}"]),
    K({ To: v(15, 18, 20, 22, 24), e: v(1, 2, 3, 4, 5), m1: ar(1, 2), m2: ar(2, 4), s: v(4, 5, 6, 8, 10), Tb: "To + e * pow(2, m1 + m2)", Ta: "To + e * pow(2, m2)", Ts: "To + e", t1: "m1 * s" }, "(m1 + m2) * s", ["m2 * s", "t1 * (Tb - Ts) / (Tb - Ta)", "t1 + (m1 + m2) * s", "2 * (m1 + m2) * s"], ["Tb <= 95", "Tb >= 50"],
      ["Oda sıcaklığı {To} °C iken fincandaki çayın sıcaklığı ile oda arasındaki fark üstel olarak azalıyor. Başlangıçta {Tb} °C olan çay {t1} dakika sonra {Ta} °C oluyor. Çay başlangıçtan kaç dakika sonra {Ts} °C olur?", "In a room at {To} °C, the difference between the temperature of tea in a cup and the room decreases exponentially. Tea at {Tb} °C cools to {Ta} °C in {t1} minutes. How many minutes after the start is it at {Ts} °C?", "In einem {To} °C warmen Raum nimmt der Temperaturunterschied zwischen Tee und Raum exponentiell ab. Der anfangs {Tb} °C heiße Tee ist nach {t1} Minuten {Ta} °C warm. Nach wie vielen Minuten seit Beginn hat er {Ts} °C?"],
      [["Fark: {=Tb-To} → {=Ta-To} °C, yani {t1} dakikada {=pow(2,m1)} kat azalır; yarılanma süresi {s} dakikadır.", "Difference: {=Tb-To} → {=Ta-To} °C, so it falls by a factor of {=pow(2,m1)} in {t1} min; it halves every {s} min.", "Unterschied: {=Tb-To} → {=Ta-To} °C, also in {t1} min auf 1/{=pow(2,m1)}; Halbierung alle {s} min."], ["{=Tb-To} / {e} = {=pow(2,m1+m2)} = 2<sup>{=m1+m2}</sup> ⇒ {=m1+m2} yarılanma", "{=Tb-To} / {e} = {=pow(2,m1+m2)} = 2<sup>{=m1+m2}</sup> ⇒ {=m1+m2} halvings", "{=Tb-To} / {e} = {=pow(2,m1+m2)} = 2<sup>{=m1+m2}</sup> ⇒ {=m1+m2} Halbierungen"], "{=m1+m2} · {s} = {y} min"],
      { unit: "min", figure: (u, f) => { const T = (u.m1 + u.m2) * u.s * 1.25, g = (t) => u.To + (u.Tb - u.To) * 2 ** (-t / u.s), E = eksen(f, { x: [0, T], y: [0, u.Tb * 1.12], ax: "t (min)", ay: "T (°C)" }).cerceve(); E.s.add(f.line(E.X(0), E.Y(u.To), E.X(T), E.Y(u.To), "dash")); return E.fn(g).iz(u.t1, g(u.t1)).nk(0, u.Tb).nk(u.t1, u.Ta).yt(u.Tb).yt(u.Ta).yt(u.To).xt(u.t1).s; } }),
    K({ a: ar(1, 5), b: v(2, 3, 4, 5), p: ar(1, 2), g: ar(1, 3), q: "p + g", r: "q + 2", A: "a * pow(b, p)", B: "a * pow(b, q)" }, "a * pow(b, r)", ["B + 2 * (B - A) / g", "B * b", "a * pow(b, r + 1)", "a * b * r"], [TAM("2 * (B - A) / g"), "a * pow(b, r) <= 3000"],
      ["f(x) = k · a<sup>x</sup> (a > 0) fonksiyonunun grafiği ({p}, {A}) ve ({q}, {B}) noktalarından geçiyor. f({r}) kaçtır?", "The graph of f(x) = k · a<sup>x</sup> (a > 0) passes through ({p}, {A}) and ({q}, {B}). What is f({r})?", "Der Graph von f(x) = k · a<sup>x</sup> (a > 0) geht durch ({p}, {A}) und ({q}, {B}). Wie groß ist f({r})?"],
      ["a<sup>{g}</sup> = {B} / {A} = {=B/A} ⇒ a = {b}", "f({r}) = {B} · {b}² = {y}"],
      { figure: (u, f) => { const g = (x) => u.a * u.b ** x, X = u.q + 0.7, m = g(X), E = eksen(f, { x: [0, X], y: [0, m] }).cerceve(); return E.fn(g).iz(u.p, u.A).iz(u.q, u.B).nk(u.p, u.A).nk(u.q, u.B).xt(u.p).xt(u.q).yt(u.B).yt(u.A).s; } }),
    K({ p: ar(1, 6), q: ar(1, 6), m: ar(2, 4), n: ar(2, 4), c: ar(1, 3) }, "m * p + n * q - c", ["m * p + n * q", "m * p * n * q", "m * p + n * q + c", "(p + q) * (m + n) - c"], ["p != q", "m != n", "m * p + n * q - c > 2"],
      ["a > 1 için log<sub>a</sub> x = {p} ve log<sub>a</sub> y = {q} olduğuna göre log<sub>a</sub>(x<sup>{m}</sup> · y<sup>{n}</sup> / a<sup>{c}</sup>) kaçtır?", "For a > 1, log<sub>a</sub> x = {p} and log<sub>a</sub> y = {q}. What is log<sub>a</sub>(x<sup>{m}</sup> · y<sup>{n}</sup> / a<sup>{c}</sup>)?", "Für a > 1 gilt log<sub>a</sub> x = {p} und log<sub>a</sub> y = {q}. Wie groß ist log<sub>a</sub>(x<sup>{m}</sup> · y<sup>{n}</sup> / a<sup>{c}</sup>)?"],
      ["= {m} · log<sub>a</sub> x + {n} · log<sub>a</sub> y − {c}", "= {=m*p} + {=n*q} − {c} = {y}"]),
  ]);

  // ---------- 4) açık uçlu: üstel süreç ----------
  const eU = (t) => [t, t, t];
  const egri = (a, r, T, ay, ax) => (f) => { const g = (t) => a * r ** t, m = Math.max(g(0), g(T)); return eksen(f, { x: [0, T], y: [0, m * 1.1], ax, ay }).cerceve().fn(g).nk(0, a).yt(a).s; };
  yazili("yazili-mat-11-ustel-surec", "mat-logaritma", 11, 2, [
    { vars: { N: v(100, 200, 300, 500), h: v(2, 3, 4, 6), a: ar(2, 3), k: ar(4, 6), t: "a * h" }, where: [],
      text: ["Bir besi yerinde {N} bakteri vardır ve sayıları her {h} saatte 2 katına çıkıyor.", "A culture medium holds {N} bacteria and their number doubles every {h} hours.", "In einer Nährlösung sind {N} Bakterien; ihre Zahl verdoppelt sich alle {h} Stunden."],
      figure: (u, f) => egri(u.N, 2 ** (1 / u.h), u.h * 3.4, "N", "t (h)")(f),
      parts: [M("", "N * pow(2, a)", 0, ["{t} saat sonra kaç bakteri olur?", "How many bacteria are there after {t} hours?", "Wie viele Bakterien sind es nach {t} Stunden?"], eU("{N} · 2<sup>{t}/{h}</sup> = {N} · 2<sup>{a}</sup> = {=N*pow(2,a)}")), M("h", "k * h", 0, ["Bakteri sayısı kaç saat sonra {=N*pow(2,k)} olur?", "After how many hours are there {=N*pow(2,k)} bacteria?", "Nach wie vielen Stunden sind es {=N*pow(2,k)} Bakterien?"], eU("2<sup>t/{h}</sup> = {=pow(2,k)} = 2<sup>{k}</sup> ⇒ t = {k} · {h} = {=k*h}")), M("", "pow(2, k - a)", 0, ["İkinci maddedeki andaki sayı, {t}. saatteki sayının kaç katıdır?", "How many times the number at hour {t} is the number in the second question?", "Das Wievielfache der Zahl nach {t} Stunden ist die Zahl aus der zweiten Teilaufgabe?"], eU("2<sup>{k}</sup> / 2<sup>{a}</sup> = 2<sup>{=k-a}</sup> = {=pow(2,k-a)}"))] },
    { vars: { h: v(2, 3, 4, 5, 6), D: v(160, 240, 320, 400, 480), a: ar(2, 3), k: ar(4, 5), t: "a * h" }, where: [],
      text: ["Kana karışan {D} mg ilacın miktarı her {h} saatte yarıya iniyor.", "A dose of {D} mg of a medicine enters the blood; the amount halves every {h} hours.", "Eine Dosis von {D} mg eines Medikaments gelangt ins Blut; die Menge halbiert sich alle {h} Stunden."],
      figure: (u, f) => egri(u.D, 0.5 ** (1 / u.h), u.h * 2.8, "m (mg)", "t (h)")(f),
      parts: [M("mg", "D / pow(2, a)", 0, ["{t} saat sonra kanda kaç mg ilaç kalır?", "How many mg are left in the blood after {t} hours?", "Wie viel mg sind nach {t} Stunden noch im Blut?"], eU("{D} · (1/2)<sup>{a}</sup> = {=D/pow(2,a)}")), M("mg", "D - D / pow(2, a)", 0, ["Bu {t} saatte kaç mg ilaç atılmıştır?", "How many mg have been removed in these {t} hours?", "Wie viel mg wurden in diesen {t} Stunden abgebaut?"], eU("{D} − {=D/pow(2,a)} = {=D-D/pow(2,a)}")), M("h", "k * h", 0, ["İlaç miktarı kaç saat sonra {=D/pow(2,k)} mg olur?", "After how many hours is the amount {=D/pow(2,k)} mg?", "Nach wie vielen Stunden beträgt die Menge {=D/pow(2,k)} mg?"], eU("(1/2)<sup>t/{h}</sup> = 1/{=pow(2,k)} ⇒ t = {k} · {h} = {=k*h}"))] },
    { vars: { c: ar(1, 6), H: "81 * c", a: ar(2, 3) }, where: [],
      text: ["Yere {H} cm yükseklikten bırakılan bir top, her sıçrayışta bir önceki yüksekliğinin 2/3 katına çıkıyor.", "A ball dropped from {H} cm rises after each bounce to 2/3 of its previous height.", "Ein aus {H} cm Höhe fallender Ball springt jedes Mal auf 2/3 der vorigen Höhe zurück."],
      figure: (u, f) => { const s = f.svg(310, 180); let x = 40, h = 130; s.add(f.line(14, 160, 300, 160, "ln"), f.circle(x, 24, 6, "liq")); let d = f.path(`M${x},${160 - h} Q${x + 14},${160 - h} ${x + 24},160`, "dash"); s.add(d); x += 24; for (let i = 0; i < 4; i++) { h *= 2 / 3; const w = 58 - 6 * i; s.add(f.path(`M${x},160 Q${x + w / 2},${160 - 2 * h} ${x + w},160`, "acc")); x += w; } s.add(f.text(48, 22, f.n(u.H) + " cm", { size: 12, a: "start" })); return s; },
      parts: [M("cm", "H * pow(2 / 3, a)", 0, ["{a}. sıçrayışta kaç cm yükselir?", "How high does it rise after bounce number {a}, in cm?", "Wie hoch springt er beim {a}. Mal, in cm?"], eU("{H} · (2/3)<sup>{a}</sup> = {=H*pow(2/3,a)}")), M("", "4", 0, ["Kaçıncı sıçrayışta {=16*c} cm yükselir?", "After which bounce does it rise to {=16*c} cm?", "Beim wievielten Mal springt er {=16*c} cm hoch?"], eU("(2/3)<sup>n</sup> = {=16*c}/{H} = 16/81 ⇒ n = 4")), M("cm", "H + 2 * H * 2 / 3 + 2 * H * 4 / 9", 0, ["Bırakıldığı andan yere 3. kez değdiği ana kadar aldığı toplam yol kaç cm'dir?", "What total distance does it travel from release until it hits the ground for the 3rd time, in cm?", "Welchen Weg legt er vom Loslassen bis zum 3. Aufprall zurück, in cm?"], eU("{H} + 2 · {=54*c} + 2 · {=36*c} = {=H+108*c+72*c}"))] },
    { vars: { c: ar(3, 18), V: "c * 125", n: v(4) }, where: [],
      text: ["Yeni alınan bir iş makinesinin değeri {V} bin TL'dir ve her yıl bir önceki yılki değerinin %20'sini kaybediyor.", "A new machine is worth {V} thousand liras and loses 20% of its previous year's value every year.", "Eine neue Maschine ist {V} Tausend Lira wert und verliert jedes Jahr 20 % ihres Vorjahreswerts."],
      figure: (u, f) => { const s = f.svg(300, 180); [0, 1, 2, 3].forEach((i) => { const h = 120 * 0.8 ** i, x = 40 + i * 62; s.add(f.rect(x, 146 - h, 40, h, i ? "ghost" : "liq"), f.text(x + 20, 160, i + "", { size: 12 }), f.text(x + 20, 136 - h, i ? "?" : f.n(u.V), { size: 12 })); }); s.add(f.line(24, 146, 290, 146, "ln"), f.text(284, 160, dil(f, "yıl", "year", "Jahr"), { size: 12 })); return s; },
      parts: [M("", "V * 0.64", 0, ["2 yıl sonra değeri kaç bin TL olur?", "What is it worth after 2 years, in thousand liras?", "Wie viel ist sie nach 2 Jahren wert, in Tausend Lira?"], eU("{V} · (4/5)² = {=V*0.64}")), M("", "V * 0.488", 0, ["İlk 3 yıldaki toplam değer kaybı kaç bin TL'dir?", "What is the total loss in value over the first 3 years, in thousand liras?", "Wie groß ist der gesamte Wertverlust in den ersten 3 Jahren, in Tausend Lira?"], eU("{V} − {V} · (4/5)³ = {V} − {=V*0.512} = {=V*0.488}")), M("", "4", 0, ["Değer, kaçıncı yılın sonunda ilk kez başlangıç değerinin yarısının altına iner?", "At the end of which year does the value first fall below half of the initial value?", "Am Ende welchen Jahres liegt der Wert erstmals unter der Hälfte des Anfangswerts?"], eU("(4/5)³ = 64/125 > 1/2;  (4/5)⁴ = 256/625 < 1/2 ⇒ 4"))] },
    { vars: { a: ar(2, 4), m: ar(1, 2), b: ar(5, 6) }, where: ["a + m < b"],
      text: ["Bir laboratuvarda [H⁺] derişimi 10<sup>−{a}</sup> mol/L olan bir asit çözeltisi vardır; pH = −log[H⁺].", "A laboratory has an acid solution with [H⁺] = 10<sup>−{a}</sup> mol/L; pH = −log[H⁺].", "In einem Labor steht eine Säurelösung mit [H⁺] = 10<sup>−{a}</sup> mol/L; pH = −log[H⁺]."],
      figure: (u, f) => { const s = f.svg(320, 90); s.add(f.line(20, 40, 300, 40, "ln")); for (let i = 1; i <= 7; i++) s.add(f.line(20 + i * 36, 35, 20 + i * 36, 45, "ln"), f.text(20 + i * 36, 58, i + "", { size: 12 })); s.add(f.text(292, 22, "pH", { size: 13 }), f.text(20, 78, dil(f, "daha asidik", "more acidic", "saurer"), { size: 12, a: "start" })); return s; },
      parts: [M("", "a", 0, ["Çözeltinin pH değeri kaçtır?", "What is the pH of the solution?", "Welchen pH-Wert hat die Lösung?"], eU("−log 10<sup>−{a}</sup> = {a}")), M("", "a + m", 0, ["Çözelti {=pow(10,m)} kat seyreltilirse (derişim {=pow(10,m)} kat azalırsa) pH kaç olur?", "What is the pH after the solution is diluted {=pow(10,m)}-fold?", "Welchen pH-Wert hat sie nach {=pow(10,m)}-facher Verdünnung?"], eU("[H⁺] = 10<sup>−{=a+m}</sup> ⇒ pH = {=a+m}")), M("", "pow(10, b - a)", 0, ["Başlangıçtaki derişim, pH değeri {b} olan bir çözeltinin derişiminin kaç katıdır?", "How many times the concentration of a solution with pH {b} is the initial concentration?", "Das Wievielfache der Konzentration einer Lösung mit pH {b} ist die Anfangskonzentration?"], eU("10<sup>−{a}</sup> / 10<sup>−{b}</sup> = 10<sup>{=b-a}</sup> = {=pow(10,b-a)}"))] },
  ]);
})();
