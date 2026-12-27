// MATEMATİK · 11. sınıf: mutlak değer, ikinci derece denklem problemleri, açık uçlu polinom ve rasyonel modeller (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-denklem-mutlak.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  const sd = (f, m, n, isaret, W = 290) => { const s = f.svg(W, 66), X = (t) => 22 + ((t - m) / (n - m)) * (W - 44); s.add(f.arrow(10, 34, W - 6, 34, "ln", 7)); for (const [t, ad, alt] of isaret) s.add(f.line(X(t), 29, X(t), 39, "ln"), ad ? f.text(X(t), 16, ad, { size: 13, cls: "b" }) : "", f.text(X(t), 52, alt, { size: 12 })); return s; };
  // ---------- 1) kolay ----------
  kalip("mat-11-mutlak-kolay", "mat-mutlak", 11, 1, [
    K({ a: ar(8, 60), t: v(0.5, 1, 1.5, 2, 2.5, 3, 4) }, "a + t", ["a - t", "a + 2 * t", "a + t / 2", "2 * t"], ["t / a > 0.09", "t / a < 0.3", TAM("a + t / 2", 2)],
      ["Bir fabrikada üretilen cıvatanın boyu x mm olmak üzere |x − {a}| ≤ {t:1} koşulunu sağlayan cıvatalar kabul ediliyor. Kabul edilen en uzun cıvata kaç mm'dir?", "In a factory, a bolt of length x mm is accepted if |x − {a}| ≤ {t:1}. How long is the longest accepted bolt, in mm?", "In einer Fabrik wird eine Schraube der Länge x mm angenommen, wenn |x − {a}| ≤ {t:1} gilt. Wie lang ist die längste angenommene Schraube, in mm?"],
      ["−{t:1} ≤ x − {a} ≤ {t:1}", "x ≤ {a} + {t:1} = {y:1}"], { unit: "mm", decimals: 1 }),
    K({ a: ar(2, 20), b: ar(1, 25) }, "2 * a", ["2 * b", "a + b", "a", "2 * (a + b)"], ["a != b"],
      ["|x − {a}| = {b} denkleminin kökleri toplamı kaçtır?", "What is the sum of the solutions of |x − {a}| = {b}?", "Wie groß ist die Summe der Lösungen von |x − {a}| = {b}?"],
      ["x − {a} = {b}  ∨  x − {a} = −{b}", "({a} + {b}) + ({a} − {b}) = {y}"]),
    K({ p: ar(2, 15), q: ar(1, 15) }, "p + q", ["abs(q - p)", "p", "q", "p * q"], ["p != q", "q / p < 4", "p / q < 4"],
      ["Sayı doğrusunda A noktası −{p}, B noktası {q} sayısına karşılık geliyor. |AB| kaç birimdir?", "On the number line, A stands for −{p} and B for {q}. What is |AB|, in units?", "Auf der Zahlengeraden steht A für −{p} und B für {q}. Wie groß ist |AB|, in Einheiten?"],
      ["|AB| = |{q} − (−{p})| = {q} + {p} = {y}"], { figure: (u, f) => sd(f, -u.p * 1.15, u.q * 1.15, [[-u.p, "A", `−${u.p}`], [0, "", "0"], [u.q, "B", `${u.q}`]]) }),
    K({ a: ar(1, 15), b: ar(3, 20) }, "2 * b - 1", ["2 * b", "2 * b + 1", "b", "b - 1"], ["b <= 12"],
      ["|x − {a}| < {b} eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy |x − {a}| < {b}?", "Wie viele ganze Zahlen erfüllen |x − {a}| < {b}?"],
      [["x ile {a} arasındaki uzaklık {b} birimden azdır.", "The distance between x and {a} is less than {b}.", "Der Abstand zwischen x und {a} ist kleiner als {b}."], "{=b-1} + 1 + {=b-1} = {y}"]),
    K({ a: ar(1, 9), b: ar(1, 9) }, "a + b", ["abs(a - b)", "a", "b", "a * b"], ["a != b"],
      ["Şekilde f(x) = |x − h| + k fonksiyonunun grafiği verilmiştir. Grafiğin y eksenini kestiği noktanın ordinatı kaçtır?", "The figure shows the graph of f(x) = |x − h| + k. What is the y-coordinate of the point where it meets the y-axis?", "Die Abbildung zeigt den Graphen von f(x) = |x − h| + k. Wie groß ist die y-Koordinate seines Schnittpunkts mit der y-Achse?"],
      ["h = {a},  k = {b}", "f(0) = |0 − {a}| + {b} = {y}"],
      { figure: (u, f) => eksen(f, { x: [0, 2.1 * u.a], y: [0, (u.a + u.b) * 1.2], w: 270, h: 190 }).cerceve().fn((x) => Math.abs(x - u.a) + u.b, 0, 2.1 * u.a, "plot", 84).iz(u.a, u.b).nk(u.a, u.b).xt(u.a).yt(u.b).s }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-mutlak-model-orta", "mat-mutlak", 11, 2, [
    K({ a: ar(1, 12), g: ar(2, 12), b: "a + g", t: ar(1, 8), c: "g + 2 * t" }, "b + t", ["c", "b + 2 * t", "b + c", "(a + b) / 2"], ["c != b + t", TAM("(a + b) / 2", 1)],
      ["|x − {a}| + |x − {b}| = {c} denkleminin büyük kökü kaçtır?", "What is the larger solution of |x − {a}| + |x − {b}| = {c}?", "Wie groß ist die größere Lösung von |x − {a}| + |x − {b}| = {c}?"],
      ["x > {b}:  (x − {a}) + (x − {b}) = {c}", "2x = {=a+b+c} ⇒ x = {y}"], { decimals: 1 }),
    K({ m: ar(2, 5), n: ar(1, 20), k: ar(4, 40) }, "floor((n + k) / m) - ceil((n - k) / m) + 1", ["floor((n + k) / m) - ceil((n - k) / m)", "floor((n + k) / m) - ceil((n - k) / m) + 2", "2 * k + 1", "floor((n + k) / m) + 1"], ["floor((n + k) / m) - ceil((n - k) / m) <= 18", "gcd(m, n) == 1"],
      ["|{m}x − {n}| ≤ {k} eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy |{m}x − {n}| ≤ {k}?", "Wie viele ganze Zahlen erfüllen |{m}x − {n}| ≤ {k}?"],
      ["−{k} ≤ {m}x − {n} ≤ {k}", "{=(n-k)/m:2} ≤ x ≤ {=(n+k)/m:2}", ["En küçük {=ceil((n-k)/m)}, en büyük {=floor((n+k)/m)}: {y} tam sayı", "Smallest {=ceil((n-k)/m)}, largest {=floor((n+k)/m)}: {y} integers", "Kleinste {=ceil((n-k)/m)}, größte {=floor((n+k)/m)}: {y} ganze Zahlen"]]),
    K({ a: ar(3, 14), h: ar(2, 12) }, "h * h", ["h * h / 2", "2 * h * h", "a * h", "2 * h"], ["h < a", TAM("h * h / 2", 1)],
      ["Şekilde y = |x − {a}| grafiği ile y = {h} doğrusu verilmiştir. Boyalı bölgenin alanı kaç birimkaredir?", "The figure shows the graph of y = |x − {a}| and the line y = {h}. What is the area of the shaded region, in square units?", "Die Abbildung zeigt den Graphen von y = |x − {a}| und die Gerade y = {h}. Wie groß ist der Flächeninhalt des gefärbten Bereichs, in Flächeneinheiten?"],
      [["Kesişimler: x = {a} − {h} ve x = {a} + {h}; taban {=2*h}", "Intersections: x = {a} − {h} and x = {a} + {h}; base {=2*h}", "Schnittpunkte: x = {a} − {h} und x = {a} + {h}; Grundseite {=2*h}"], "{=2*h} · {h} / 2 = {y}"],
      { decimals: 1, figure: (u, f) => { const m = u.a + u.h * 1.4, E = eksen(f, { x: [0, m], y: [0, u.h * 1.45], w: 290, h: 180 }); E.s.add(f.poly([[E.X(u.a), E.Y(0)], [E.X(u.a - u.h), E.Y(u.h)], [E.X(u.a + u.h), E.Y(u.h)]], "liq")); E.cerceve(); E.s.add(f.line(E.X(0), E.Y(u.h), E.X(m), E.Y(u.h), "ln"), f.polyline([[E.X(Math.max(0, u.a - 1.4 * u.h)), E.Y(Math.min(u.a, 1.4 * u.h))], [E.X(u.a), E.Y(0)], [E.X(m), E.Y(1.4 * u.h)]], "plot")); return E.xt(u.a).yt(u.h).s; } }),
    K({ v0: v(60, 80, 90, 100, 120), r: ar(10, 60) }, "120 * r / v0", ["60 * r / v0", "2 * r", "r", "240 * r / v0"], ["r % 5 == 0", TAM("120 * r / v0", 1)],
      ["Bir radyo istasyonu {r} km uzağa kadar dinlenebiliyor. İstasyonun yanından geçen düz yolda {v0} km/sa hızla giden bir araçta yayın kaç dakika dinlenebilir?", "A radio station can be received up to {r} km away. For how many minutes can it be heard in a car that drives at {v0} km/h on a straight road passing the station?", "Ein Radiosender ist bis zu {r} km weit zu empfangen. Wie viele Minuten lang hört man ihn in einem Auto, das mit {v0} km/h auf einer geraden Straße am Sender vorbeifährt?"],
      [["Uzaklık: |{v0}t| ≤ {r} (t = 0: istasyonun yanı)", "Distance: |{v0}t| ≤ {r} (t = 0: at the station)", "Abstand: |{v0}t| ≤ {r} (t = 0: am Sender)"], "t = 2 · {r} / {v0} · 60 = {y} min"], { unit: "min", decimals: 1 }),
    K({ m: ar(3, 30), n: ar(1, 25) }, "4 * m", ["2 * m", "4 * n", "2 * (m + n)", "m * m - n * n"], ["n < m", "m != 2 * n"],
      ["|x² − {m}| = {n} denkleminin gerçek köklerinin kareleri toplamı kaçtır?", "What is the sum of the squares of the real solutions of |x² − {m}| = {n}?", "Wie groß ist die Summe der Quadrate der reellen Lösungen von |x² − {m}| = {n}?"],
      ["x² = {=m+n}  ∨  x² = {=m-n}", ["Her biri iki kök verir: 2 · {=m+n} + 2 · {=m-n} = {y}", "Each gives two solutions: 2 · {=m+n} + 2 · {=m-n} = {y}", "Jede liefert zwei Lösungen: 2 · {=m+n} + 2 · {=m-n} = {y}"]]),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-denklem-problem-zor", "mat-cebir", 11, 3, [
    K({ p: ar(2, 5), r: ar(1, 12) }, "p * r * r", ["(1 + p) * (1 + p) * r * r / 4", "p * r", "(1 + p) * r * p", "r * r"], ["(1 + p) * r <= 45", "r > 1", TAM("(1 + p) * (1 + p) * r * r / 4", 2)],
      ["x² − {=(1+p)*r}x + k = 0 denkleminin köklerinden biri diğerinin {p} katıdır. k kaçtır?", "One solution of x² − {=(1+p)*r}x + k = 0 is {p} times the other. What is k?", "Eine Lösung von x² − {=(1+p)*r}x + k = 0 ist das {p}-Fache der anderen. Wie groß ist k?"],
      ["x₁ + {p}x₁ = {=(1+p)*r} ⇒ x₁ = {r}", "x₂ = {=p*r}", "k = {r} · {=p*r} = {y}"], { decimals: 2 }),
    K({ S: ar(3, 9), P: ar(1, 18) }, "S * S * S - 3 * P * S", ["S * S * S", "S * S * S + 3 * P * S", "S * (S * S - 2 * P)", "S * S * S - 3 * P"], ["S * S > 4 * P", "S * S * S - 3 * P * S > 0"],
      ["x² − {S}x + {P} = 0 denkleminin kökleri a ve b'dir. a³ + b³ kaçtır?", "The solutions of x² − {S}x + {P} = 0 are a and b. What is a³ + b³?", "Die Lösungen von x² − {S}x + {P} = 0 sind a und b. Wie groß ist a³ + b³?"],
      ["a + b = {S},  ab = {P}", "a³ + b³ = (a + b)³ − 3ab(a + b)", "= {=S*S*S} − {=3*P*S} = {y}"]),
    K({ x: ar(3, 40), d: ar(1, 40), t: "x * (x + d) / (2 * x + d)" }, "x", ["x + d", "2 * t", "t + d", "x + d / 2"], [TAM("t", 0), TAM("x + d / 2", 1)],
      ["Bir havuzu iki musluk birlikte {t} saatte dolduruyor. Musluklardan biri havuzu tek başına diğerinden {d} saat daha uzun sürede dolduruyor. Hızlı olan musluk havuzu tek başına kaç saatte doldurur?", "Two taps together fill a pool in {t} hours. One of them alone needs {d} {if:d > 1|hours|hour} more than the other alone. How many hours does the faster tap need alone?", "Zwei Hähne füllen ein Becken zusammen in {t} Stunden. Einer allein braucht {d} {if:d > 1|Stunden|Stunde} länger als der andere allein. Wie viele Stunden braucht der schnellere Hahn allein?"],
      ["1/x + 1/(x + {d}) = 1/{t}", "x² {if:d >= 2*t|+|−} {=abs(d-2*t)}x − {=d*t} = 0", ["Pozitif kök: x = {y}", "Positive solution: x = {y}", "Positive Lösung: x = {y}"]], { unit: "h", decimals: 1 }),
    K({ w: ar(4, 20), g: v(5, 10, 15, 20, 30), h: v(10, 15, 20, 30, 40, 60), V: "5 * w", D: "h * V * (V + g) / (60 * g)" }, "V", ["V + g", "V + g / 2", "V - g", "2 * V"], ["g < V", "D >= 20", "D <= 600", TAM("D", 0)],
      ["Bir araç {D} km'lik yolu sabit hızla gidiyor. Hızı saatte {g} km fazla olsaydı yol {h} dakika kısa sürecekti. Aracın hızı kaç km/sa'tir?", "A car covers {D} km at a constant speed. If it were {g} km/h faster, the trip would take {h} minutes less. What is its speed, in km/h?", "Ein Auto fährt {D} km mit konstanter Geschwindigkeit. Wäre es um {g} km/h schneller, würde die Fahrt {h} Minuten weniger dauern. Wie schnell fährt es, in km/h?"],
      ["{D}/v − {D}/(v + {g}) = {=h/60:k}", "v(v + {g}) = {=V*(V+g)}", "v = {y}"], { unit: "km/h", decimals: 1 }),
    K({ a: ar(6, 30), b: ar(4, 20), x: ar(1, 5), T: "(a + 2 * x) * (b + 2 * x)" }, "x", ["2 * x", "x / 2", "(T - a * b) / (2 * (a + b))", "(T - a * b) / (a + b)"], ["a > b", "a % 2 == 0", "b / a > 0.4"],
      ["Şekildeki {a} m × {b} m'lik havuzun çevresine, genişliği her yerde aynı olan bir yürüyüş yolu yapılıyor. Havuz ile yolun toplam alanı {T} m² olduğuna göre yolun genişliği kaç m'dir?", "A path of constant width is built around the {a} m × {b} m pool in the figure. The pool and the path together cover {T} m². How wide is the path, in m?", "Um das {a} m × {b} m große Becken in der Abbildung wird ein überall gleich breiter Weg gebaut. Becken und Weg bedecken zusammen {T} m². Wie breit ist der Weg, in m?"],
      ["({a} + 2x)({b} + 2x) = {T}", "4x² + {=2*(a+b)}x − {=T-a*b} = 0", ["Pozitif kök: x = {y}", "Positive solution: x = {y}", "Positive Lösung: x = {y}"]],
      { unit: "m", decimals: 2, figure: (u, f) => { const s = f.svg(280, 190), k = Math.min(200 / u.a, 112 / u.b), w = u.a * k, h = u.b * k, x = 140 - w / 2, y = 90 - h / 2; s.add(f.rect(x - 20, y - 20, w + 40, h + 40, "obj"), f.rect(x - 20, y - 20, w + 40, h + 40, "ln"), f.rect(x, y, w, h, "liq"), f.rect(x, y, w, h, "ln"), f.text(140, y + h - 12, `${u.a} m`, { size: 12 }), f.text(x + 8, 90, `${u.b} m`, { size: 12, a: "start" })); return s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  const eT = (t) => [t, t, t], ek = (e, son) => `{if:${e} > 0|+|−} {=abs(${e})}${son}`;
  yazili("yazili-mat-11-polinom-model", "mat-polinom", 11, 2, [
    { vars: { p: ar(2, 5), q: ar(2, 7), r: ar(1, 5), A: "r - p - q", B: "p * q - r * (p + q)" }, where: ["p < q", "abs(A) > 1", "abs(B) > 1"],
      text: [`P(x) = x³ ${ek("A", "x²")} ${ek("B", "x")} + {=p*q*r} polinomunun çarpanlarından biri x − {p} ifadesidir.`, `One factor of the polynomial P(x) = x³ ${ek("A", "x²")} ${ek("B", "x")} + {=p*q*r} is x − {p}.`, `Ein Faktor des Polynoms P(x) = x³ ${ek("A", "x²")} ${ek("B", "x")} + {=p*q*r} ist x − {p}.`],
      parts: [M("", "(p - 1) * (q - 1) * (r + 1)", 0, ["P(x)'in x − 1 ile bölümünden kalan kaçtır?", "What is the remainder when P(x) is divided by x − 1?", "Welcher Rest bleibt bei der Division von P(x) durch x − 1?"], eT(`P(1) = 1 ${ek("A", "")} ${ek("B", "")} + {=p*q*r} = {=(p-1)*(q-1)*(r+1)}`)), M("", "q", 0, ["P(x) = 0 denkleminin en büyük kökü kaçtır?", "What is the largest solution of P(x) = 0?", "Wie groß ist die größte Lösung von P(x) = 0?"], eT("P(x) = (x − {p})(x − {q})(x + {r}) ⇒ x = {q}")), M("", "p * p + q * q + r * r", 0, ["Köklerin kareleri toplamı kaçtır?", "What is the sum of the squares of the solutions?", "Wie groß ist die Summe der Quadrate der Lösungen?"], eT("{p}² + {q}² + (−{r})² = {=p*p+q*q+r*r}"))] },
    { vars: { a: v(20, 24, 30, 36, 40, 48, 60), x: ar(2, 9) }, where: ["2 * x < 0.6 * a"],
      text: ["Kenarı {a} cm olan kare biçimli bir kartonun köşelerinden, kenarı x cm olan eş kareler kesilip kenarlar katlanarak üstü açık bir kutu yapılıyor. Kutunun hacmi V(x) = x({a} − 2x)² cm³'tür.", "From the corners of a square card of side {a} cm, equal squares of side x cm are cut off, and the sides are folded up to form an open box. Its volume is V(x) = x({a} − 2x)² cm³.", "Von den Ecken eines quadratischen Kartons der Seite {a} cm werden gleiche Quadrate der Seite x cm abgeschnitten; die Seiten werden zu einer offenen Schachtel hochgeklappt. Ihr Volumen ist V(x) = x({a} − 2x)² cm³."],
      figure: (u, f) => { const s = f.svg(230, 210), x = 36, L = 160, q = 34; s.add(f.poly([[x + q, 14], [x + L - q, 14], [x + L - q, 14 + q], [x + L, 14 + q], [x + L, 14 + L - q], [x + L - q, 14 + L - q], [x + L - q, 14 + L], [x + q, 14 + L], [x + q, 14 + L - q], [x, 14 + L - q], [x, 14 + q], [x + q, 14 + q]], "liq"), f.rect(x, 14, L, L, "dash"), f.poly([[x + q, 14], [x + L - q, 14], [x + L - q, 14 + q], [x + L, 14 + q], [x + L, 14 + L - q], [x + L - q, 14 + L - q], [x + L - q, 14 + L], [x + q, 14 + L], [x + q, 14 + L - q], [x, 14 + L - q], [x, 14 + q], [x + q, 14 + q]], "ln"), f.rect(x + q, 14 + q, L - 2 * q, L - 2 * q, "dash"), f.text(x + q / 2, 14 + q / 2 + 2, "x", { size: 13 }), f.text(x + L / 2, 14 + L + 15, `${u.a} cm`, { size: 12 })); return s; },
      parts: [M("cm", "a - 2 * x", 0, ["x = {x} için kutunun taban ayrıtı kaç cm'dir?", "How long is the base edge of the box for x = {x}, in cm?", "Wie lang ist die Grundkante der Schachtel für x = {x}, in cm?"], eT("{a} − 2 · {x} = {=a-2*x} cm")), M("cm³", "x * (a - 2 * x) * (a - 2 * x)", 0, ["x = {x} için kutunun hacmi kaç cm³'tür?", "What is the volume of the box for x = {x}, in cm³?", "Wie groß ist das Volumen der Schachtel für x = {x}, in cm³?"], eT("V({x}) = {x} · {=a-2*x}² = {=x*(a-2*x)*(a-2*x)} cm³")), M("cm²", "a * a - 4 * x * x", 0, ["x = {x} için kutunun yapımında kullanılan (kesilenler çıkınca kalan) karton kaç cm²'dir?", "How much card remains for the box after cutting for x = {x}, in cm²?", "Wie viel Karton bleibt nach dem Ausschneiden für x = {x} übrig, in cm²?"], eT("{a}² − 4 · {x}² = {=a*a-4*x*x} cm²"))] },
    { vars: { a: ar(1, 6), b: ar(1, 6), c: ar(1, 9), d: ar(1, 12) }, where: ["a + b > 1", "a * b + c > 1", "b > 1", "a != b"],
      text: ["Bir P(x) polinomu x + {a} ile bölündüğünde bölüm x² + {b}x + {c}, kalan {d} oluyor.", "When a polynomial P(x) is divided by x + {a}, the quotient is x² + {b}x + {c} and the remainder is {d}.", "Bei der Division eines Polynoms P(x) durch x + {a} ist der Quotient x² + {b}x + {c} und der Rest {d}."],
      figure: (u, f) => { const s = f.svg(290, 96); s.add(f.text(70, 28, "P(x)", { size: 14 }), f.line(130, 12, 130, 84, "ln"), f.line(130, 44, 280, 44, "ln"), f.text(205, 28, `x + ${u.a}`, { size: 14 }), f.text(205, 64, `x² + ${u.b}x + ${u.c}`, { size: 14 }), f.line(30, 62, 110, 62, "ln"), f.text(70, 78, `${u.d}`, { size: 14 })); return s; },
      parts: [M("", "a * c + d", 0, ["P(x)'in sabit terimi kaçtır?", "What is the constant term of P(x)?", "Wie groß ist das konstante Glied von P(x)?"], eT("P(0) = {a} · {c} + {d} = {=a*c+d}")), M("", "(1 + a) * (1 + b + c) + d", 0, ["P(x)'in katsayıları toplamı kaçtır?", "What is the sum of the coefficients of P(x)?", "Wie groß ist die Summe der Koeffizienten von P(x)?"], eT("P(1) = (1 + {a})(1 + {b} + {c}) + {d} = {=(1+a)*(1+b+c)+d}")), M("", "a * b + c", 0, ["P(x)'te x'in katsayısı kaçtır?", "What is the coefficient of x in P(x)?", "Wie groß ist der Koeffizient von x in P(x)?"], eT("{a} · {b} + {c} = {=a*b+c}"))] },
    { vars: { a: ar(1, 5), b: ar(2, 7), c: ar(3, 9), t: ar(2, 9) }, where: ["a < b", "b < c"],
      text: ["Şekildeki dikdörtgenler prizmasının hacmi V(x) = x³ + {=a+b+c}x² + {=a*b+a*c+b*c}x + {=a*b*c}, yüksekliği x + {a}, taban ayrıtlarından biri x + {b} ile veriliyor (birim: cm).", "The cuboid in the figure has the volume V(x) = x³ + {=a+b+c}x² + {=a*b+a*c+b*c}x + {=a*b*c}, the height x + {a} and one base edge x + {b} (unit: cm).", "Der Quader in der Abbildung hat das Volumen V(x) = x³ + {=a+b+c}x² + {=a*b+a*c+b*c}x + {=a*b*c}, die Höhe x + {a} und eine Grundkante x + {b} (Einheit: cm)."],
      figure: (u, f) => { const s = f.svg(280, 170); s.add(f.poly([[90, 60], [200, 60], [200, 140], [90, 140]], "liq"), f.poly([[90, 60], [130, 24], [240, 24], [200, 60]], "obj"), f.poly([[200, 60], [240, 24], [240, 104], [200, 140]], "obj"), f.poly([[90, 60], [200, 60], [200, 140], [90, 140]], "ln"), f.polyline([[90, 60], [130, 24], [240, 24], [200, 60]], "ln"), f.polyline([[240, 24], [240, 104], [200, 140]], "ln"), f.text(82, 100, `x + ${u.a}`, { size: 13, a: "end" }), f.text(145, 154, `x + ${u.b}`, { size: 13 }), f.text(230, 130, "?", { size: 14, a: "start" })); return s; },
      parts: [M("cm³", "(t + a) * (t + b) * (t + c)", 0, ["x = {t} için hacim kaç cm³'tür?", "What is the volume for x = {t}, in cm³?", "Wie groß ist das Volumen für x = {t}, in cm³?"], eT("V({t}) = {=(t+a)*(t+b)*(t+c)} cm³")), M("cm", "t + c", 0, ["x = {t} için ? ile gösterilen ayrıt kaç cm'dir?", "How long is the edge marked ? for x = {t}, in cm?", "Wie lang ist die mit ? bezeichnete Kante für x = {t}, in cm?"], eT("V(x) = (x + {a})(x + {b})(x + {c}) ⇒ {t} + {c} = {=t+c} cm")), M("cm²", "2 * ((t + a) * (t + b) + (t + a) * (t + c) + (t + b) * (t + c))", 0, ["x = {t} için prizmanın yüzey alanı kaç cm²'dir?", "What is the surface area for x = {t}, in cm²?", "Wie groß ist der Oberflächeninhalt für x = {t}, in cm²?"], eT("2({=t+a} · {=t+b} + {=t+a} · {=t+c} + {=t+b} · {=t+c}) = {=2*((t+a)*(t+b)+(t+a)*(t+c)+(t+b)*(t+c))} cm²"))] },
    { vars: { n: ar(4, 40), g: ar(4, 20), c: ar(20, 90), h: ar(10, 60), N: "10 * n", F: "10 * n * g" }, where: ["c % 5 == 0", "h % 5 == 0", "h > g + 1", "F >= 600", TAM("F / h", 0), "F % 100 == 0"],
      text: ["Bir atölyenin aylık sabit gideri {F} TL, bir kupanın malzeme gideri {c} TL'dir. x kupa üretildiğinde kupa başına ortalama maliyet M(x) = ({F} + {c}x) / x TL olur.", "A workshop has fixed monthly costs of {F} TL, and the material for one mug costs {c} TL. If x mugs are made, the average cost per mug is M(x) = ({F} + {c}x) / x TL.", "Eine Werkstatt hat monatliche Fixkosten von {F} TL; das Material für eine Tasse kostet {c} TL. Bei x Tassen betragen die Durchschnittskosten pro Tasse M(x) = ({F} + {c}x) / x TL."],
      figure: (u, f) => { const m = u.N * 1.3, E = eksen(f, { x: [0, m], y: [0, u.c + 5 * u.g], w: 290, h: 180, sol: 36, ay: "M(x)" }).cerceve(); E.s.add(f.line(E.X(0), E.Y(u.c), E.X(m), E.Y(u.c), "dash")); return E.fn((x) => u.c + u.F / x, u.F / (4.9 * u.g), m, "plot", 120).yt(u.c).s; },
      parts: [M("TL", "c + 2 * g", 0, ["Ayda {=N/2} kupa üretilirse ortalama maliyet kaç TL'dir?", "What is the average cost if {=N/2} mugs are made per month, in TL?", "Wie hoch sind die Durchschnittskosten bei {=N/2} Tassen im Monat, in TL?"], eT("({F} + {c} · {=N/2}) / {=N/2} = {=c+2*g} TL")), M("", "N", 0, ["Ortalama maliyetin {=c+g} TL olması için kaç kupa üretilmelidir?", "How many mugs must be made for an average cost of {=c+g} TL?", "Wie viele Tassen müssen für Durchschnittskosten von {=c+g} TL hergestellt werden?"], eT("{F} + {c}x = {=c+g}x ⇒ {g}x = {F} ⇒ x = {N}")), M("", "F / h", 0, ["Kupalar {=c+h} TL'ye satılırsa ne kâr ne zarar için kaç kupa satılmalıdır?", "How many mugs must be sold at {=c+h} TL each to break even?", "Wie viele Tassen müssen für je {=c+h} TL verkauft werden, um die Kosten genau zu decken?"], eT("{=c+h}x = {F} + {c}x ⇒ x = {F} / {h} = {=F/h}"))] },
  ]);
})();
