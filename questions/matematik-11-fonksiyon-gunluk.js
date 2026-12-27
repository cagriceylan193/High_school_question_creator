// MATEMATİK · 11. sınıf fonksiyonlar: grafik okuma, bileşke, dönüşüm, fonksiyon denklemi, açık uçlu günlük modeller (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-fonksiyon-gunluk.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  const kirik = (f, P, o) => { const E = eksen(f, o).cerceve(); E.s.add(f.polyline(P.map((p) => [E.X(p[0]), E.Y(p[1])]), "plot")); return E; };
  // ---------- 1) kolay ----------
  kalip("mat-11-fonksiyon-gunluk-kolay", "mat-fonksiyon", 11, 1, [
    K({ a: ar(2, 6), b: ar(1, 12), c: ar(2, 6) }, "a * c * c + b", ["(a * c + b) * (a * c + b)", "a * a * c * c + b", "2 * a * c + b", "(a + b) * c * c"], [],
      ["f(x) = {a}x + {b} ve g(x) = x² olduğuna göre (f∘g)({c}) kaçtır?", "Let f(x) = {a}x + {b} and g(x) = x². What is (f∘g)({c})?", "Es sei f(x) = {a}x + {b} und g(x) = x². Wie groß ist (f∘g)({c})?"],
      ["g({c}) = {=c*c}", "f({=c*c}) = {a} · {=c*c} + {b} = {y}"]),
    K({ a: ar(1, 9), b: ar(1, 9), c: ar(1, 9), d: ar(1, 9) }, "b + c", ["a + c", "b + d", "a + d", "abs(b - c)"], ["a != b", "b != c", "c != d", "abs(b - c) > 0"],
      ["Şekilde bir f fonksiyonunun grafiği verilmiştir. f(2) + f(5) toplamı kaçtır?", "The figure shows the graph of a function f. What is f(2) + f(5)?", "Die Abbildung zeigt den Graphen einer Funktion f. Wie groß ist f(2) + f(5)?"],
      ["f(2) = {b},  f(5) = {c}", "{b} + {c} = {y}"],
      { figure: (u, f) => { const s = f.svg(270, 232), X = (t) => 30 + t * 25, Y = (t) => 206 - t * 19; for (let i = 1; i <= 8; i++) s.add(f.line(X(i), Y(0), X(i), Y(9.4), "grid"), f.text(X(i), Y(0) + 13, `${i}`, { size: 11 })); for (let i = 1; i <= 9; i++) s.add(f.line(X(0), Y(i), X(8.4), Y(i), "grid"), f.text(X(0) - 9, Y(i), `${i}`, { size: 11 })); s.add(f.arrow(X(0), Y(0), X(8.4) + 10, Y(0), "thin", 7), f.arrow(X(0), Y(0), X(0), 12, "thin", 7), f.text(X(8.4) + 16, Y(0) - 9, "x", { size: 12, cls: "mut" }), f.text(X(0) + 9, 10, "y", { size: 12, cls: "mut", a: "start" }), f.polyline([[X(0), Y(u.a)], [X(2), Y(u.b)], [X(5), Y(u.c)], [X(8), Y(u.d)]], "plot")); return s; } }),
    K({ a: ar(5, 30), b: ar(20, 90), k: ar(2, 15) }, "k", ["k + 1", "2 * k", "k + 3", "(a * k + b) / a"], ["b % 5 == 0", TAM("(a * k + b) / a", 1)],
      ["Bir kargo firması x kg'lik paket için f(x) = {a}x + {b} TL ücret alıyor. {=a*k+b} TL ödenen paket kaç kg'dır?", "A courier charges f(x) = {a}x + {b} TL for a parcel of x kg. What is the mass of a parcel that costs {=a*k+b} TL, in kg?", "Ein Paketdienst verlangt für ein Paket von x kg f(x) = {a}x + {b} TL. Wie schwer ist ein Paket, das {=a*k+b} TL kostet, in kg?"],
      ["{a}x + {b} = {=a*k+b}", "x = {=a*k} / {a} = {y} kg"], { unit: "kg", decimals: 1 }),
    K({ a: ar(1, 6), b: ar(2, 7), c: ar(1, 12), d: ar(5, 14) }, "b * (d - a) + c", ["b * d + c", "b * (d + a) + c", "b * (d - a)", "b * d - a + c"], ["d - a > 1"],
      ["Her x için f(x + {a}) = {b}x + {c} olduğuna göre f({d}) kaçtır?", "For every x, f(x + {a}) = {b}x + {c}. What is f({d})?", "Für jedes x gilt f(x + {a}) = {b}x + {c}. Wie groß ist f({d})?"],
      ["x + {a} = {d} ⇒ x = {=d-a}", "{b} · {=d-a} + {c} = {y}"]),
    K({ M: ar(2, 15), k: ar(2, 6), c: ar(1, 15), h: ar(1, 6) }, "k * M + c", ["k * (M + c)", "k * M", "M + c", "k * (M + h) + c"], ["c != M"],
      ["Bir f fonksiyonunun en büyük değeri {M} sayısıdır. g(x) = {k} · f(x − {h}) + {c} fonksiyonunun en büyük değeri kaçtır?", "The maximum value of a function f is {M}. What is the maximum value of g(x) = {k} · f(x − {h}) + {c}?", "Der größte Wert einer Funktion f ist {M}. Wie groß ist der größte Wert von g(x) = {k} · f(x − {h}) + {c}?"],
      [["Yatay öteleme en büyük değeri değiştirmez.", "A horizontal shift does not change the maximum.", "Eine waagrechte Verschiebung ändert den größten Wert nicht."], "{k} · {M} + {c} = {y}"]),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-fonksiyon-donusum-orta", "mat-fonksiyon", 11, 2, [
    K({ b: ar(1, 12), p: ar(1, 8), g: ar(2, 7), q: "p + g" }, "p + q + b", ["g * (p + q + b)", "q - p + b", "p + q", "2 * p + b"], [],
      ["f(x) = x² + {if:b > 1|{b}|}x fonksiyonunun [{p}, {q}] aralığındaki ortalama değişim hızı kaçtır?", "What is the average rate of change of f(x) = x² + {if:b > 1|{b}|}x on the interval [{p}, {q}]?", "Wie groß ist die mittlere Änderungsrate von f(x) = x² + {if:b > 1|{b}|}x im Intervall [{p}, {q}]?"],
      ["(f({q}) − f({p})) / ({q} − {p})", "= ({=q*q+b*q} − {=p*p+b*p}) / {g} = {y}"]),
    K({ a: ar(1, 5), c: ar(1, 5), b: ar(1, 9), d: ar(1, 9), t: ar(1, 6), F: "a * t + b", G: "c * t + d" }, "F * G", ["F + G", "(F + G) * abs(F - G)", "F * F", "G * G"], ["a > c", "b > d", "F * G <= 600"],
      ["f(x) + g(x) = {=a+c}x + {=b+d} ve f(x) − g(x) = {if:a - c > 1|{=a-c}|}x + {=b-d} olduğuna göre f({t}) · g({t}) kaçtır?", "Given f(x) + g(x) = {=a+c}x + {=b+d} and f(x) − g(x) = {if:a - c > 1|{=a-c}|}x + {=b-d}, what is f({t}) · g({t})?", "Es gilt f(x) + g(x) = {=a+c}x + {=b+d} und f(x) − g(x) = {if:a - c > 1|{=a-c}|}x + {=b-d}. Wie groß ist f({t}) · g({t})?"],
      ["f({t}) + g({t}) = {=F+G},  f({t}) − g({t}) = {=F-G}", "f({t}) = {F},  g({t}) = {G}", "{F} · {G} = {y}"]),
    K({ k: ar(2, 4), m: ar(1, 4), n: ar(1, 7), c: ar(1, 9), t: ar(2, 6) }, "m * t * t + n * t + c", ["k * k * m * t * t + k * n * t + c", "m * t * t + k * n * t + c", "k * m * t * t + n * t + c", "m * t + n * t + c"], [],
      ["Her x için f({k}x) = {=k*k*m}x² + {=k*n}x + {c} olduğuna göre f({t}) kaçtır?", "For every x, f({k}x) = {=k*k*m}x² + {=k*n}x + {c}. What is f({t})?", "Für jedes x gilt f({k}x) = {=k*k*m}x² + {=k*n}x + {c}. Wie groß ist f({t})?"],
      ["{k}x = {t} ⇒ x = {=t/k:k}", ["Yerine yazılır: {=m*t*t} + {=n*t} + {c} = {y}", "Substitute: {=m*t*t} + {=n*t} + {c} = {y}", "Einsetzen: {=m*t*t} + {=n*t} + {c} = {y}"]]),
    K({ k: v(2, 3, 4, 5, 6, 8, 9), m: ar(2, 12), y0: ar(1, 8), h: "y0 + m * m / k" }, "2 * m", ["m", "m + y0", "4 * m", "h"], [TAM("h", 0), "h <= 30", "m >= h * 0.4"],
      ["Şekildeki köprü kemeri, f(x) = {h} − x²/{k} (m) fonksiyonunun grafiğidir; x ekseni su düzeyidir. Sudan {y0} m yüksekte kemerin genişliği (|AB|) kaç m'dir?", "The bridge arch in the figure is the graph of f(x) = {h} − x²/{k} (in m); the x-axis is the water level. How wide is the arch (|AB|) at a height of {y0} m above the water, in m?", "Der Brückenbogen in der Abbildung ist der Graph von f(x) = {h} − x²/{k} (in m); die x-Achse ist der Wasserspiegel. Wie breit ist der Bogen (|AB|) in {y0} m Höhe über dem Wasser, in m?"],
      ["{h} − x²/{k} = {y0} ⇒ x² = {=m*m}", "x = ±{m} ⇒ |AB| = {y} m"],
      { unit: "m", figure: (u, f) => { const r = Math.sqrt(u.h * u.k), E = eksen(f, { x: [-r * 1.1, r * 1.1], y: [0, u.h * 1.12], w: 300, h: 180, sol: 24 }).cerceve().fn((x) => u.h - (x * x) / u.k, -r, r, "ln thick", 60); E.s.add(f.line(E.X(-u.m), E.Y(u.y0), E.X(u.m), E.Y(u.y0), "acc")); return E.nk(-u.m, u.y0).nk(u.m, u.y0).yaz(-u.m, u.y0, "A", -11, -7).yaz(u.m, u.y0, "B", 11, -7).s; } }),
    K({ a: ar(40, 150), b: ar(10, 40), t: ar(2, 10), c: v(0.5, 0.75, 1.2, 1.25, 1.5, 2) }, "c * (a + b * t)", ["c * a + b * t", "a + b * t", "c * b * t", "c * (a + b) * t"], ["a % 10 == 0", "b % 5 == 0", TAM("c * (a + b * t)", 0), "a + b * t <= 400"],
      ["Bir fidanın boyu dikildikten t yıl sonra h(t) = {a} + {b}t (cm) oluyor. Boyu h cm olan ağacın öğle vakti gölgesi g(h) = {c}h (cm) uzunluğundadır. Dikildikten {t} yıl sonra öğle vakti gölge kaç cm'dir?", "The height of a young tree t years after planting is h(t) = {a} + {b}t (cm). At noon, a tree of height h cm has a shadow of g(h) = {c}h (cm). How long is the noon shadow {t} years after planting, in cm?", "Ein junger Baum ist t Jahre nach dem Pflanzen h(t) = {a} + {b}t (cm) hoch. Mittags wirft ein h cm hoher Baum einen Schatten von g(h) = {c}h (cm). Wie lang ist der Mittagsschatten {t} Jahre nach dem Pflanzen, in cm?"],
      ["h({t}) = {=a+b*t} cm", "g({=a+b*t}) = {c} · {=a+b*t} = {y} cm"], { unit: "cm", decimals: 1 }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-fonksiyon-denklem-zor", "mat-fonksiyon", 11, 3, [
    K({ k: ar(2, 4), m: ar(1, 12), a: ar(3, 14), t: ar(1, 6) }, "m * (k * (a - t) - t) / (k * k - 1)", ["m * t / (k + 1)", "m * (k * (a - t) + t) / (k * k - 1)", "m * (k * (a - t) - t) / (k + 1)", "m * a / (k + 1)"], ["k * (a - t) - t > 0", TAM("m * (k * (a - t) - t) / (k * k - 1)", 0), TAM("m * t / (k + 1)", 1), TAM("m * (k * (a - t) + t) / (k * k - 1)", 1), TAM("m * a / (k + 1)", 1)],
      ["Her x gerçek sayısı için f(x) + {k} f({a} − x) = {if:m > 1|{m}|}x olduğuna göre f({t}) kaçtır?", "For every real number x, f(x) + {k} f({a} − x) = {if:m > 1|{m}|}x. What is f({t})?", "Für jede reelle Zahl x gilt f(x) + {k} f({a} − x) = {if:m > 1|{m}|}x. Wie groß ist f({t})?"],
      ["x = {t}:  f({t}) + {k} f({=a-t}) = {=m*t}", "x = {=a-t}:  f({=a-t}) + {k} f({t}) = {=m*(a-t)}", "{=k*k-1} f({t}) = {k} · {=m*(a-t)} − {=m*t} ⇒ f({t}) = {y}"], { decimals: 1 }),
    K({ a: ar(2, 5), b: ar(1, 8), c: ar(1, 9), u: ar(2, 9), w: ar(2, 15) }, "w + b", ["abs(w - b)", "a * w + c", "w", "a * (w + b) + c"], ["w != b", "w != u"],
      ["f bire bir ve örten bir fonksiyondur; f<sup>−1</sup>({u}) = {w} ve g(x) = {a} f(x − {b}) + {c} veriliyor. g<sup>−1</sup>({=a*u+c}) kaçtır?", "Let f be one-to-one and onto with f<sup>−1</sup>({u}) = {w}, and let g(x) = {a} f(x − {b}) + {c}. What is g<sup>−1</sup>({=a*u+c})?", "Die Funktion f ist umkehrbar mit f<sup>−1</sup>({u}) = {w}, und es gilt g(x) = {a} f(x − {b}) + {c}. Wie groß ist g<sup>−1</sup>({=a*u+c})?"],
      ["{a} f(x − {b}) + {c} = {=a*u+c} ⇒ f(x − {b}) = {u}", "x − {b} = {w} ⇒ x = {y}"]),
    K({ p: ar(1, 4), q: ar(1, 4), x: ar(1, 8), a: ar(0, 9), Y: "p * x + a", b: "Y + q * x" }, "Y", ["b", "(a + b) / 2", "Y - a", "b - a"], ["a >= 1", "p != q", TAM("(a + b) / 2", 1), "b <= 60"],
      ["f(x), {if:p > 1|{p}|}x + {a} ile {b} − {if:q > 1|{q}|}x sayılarından büyük olmayanıdır (şekilde kalın çizgi). f'nin en büyük değeri kaçtır?", "Let f(x) be the smaller of the numbers {if:p > 1|{p}|}x + {a} and {b} − {if:q > 1|{q}|}x (thick line in the figure). What is the maximum value of f?", "Es sei f(x) die kleinere der Zahlen {if:p > 1|{p}|}x + {a} und {b} − {if:q > 1|{q}|}x (dicke Linie in der Abbildung). Wie groß ist der größte Wert von f?"],
      [["En büyük değer kesişim noktasındadır: {if:p > 1|{p}|}x + {a} = {b} − {if:q > 1|{q}|}x", "The maximum is at the intersection: {if:p > 1|{p}|}x + {a} = {b} − {if:q > 1|{q}|}x", "Der größte Wert liegt im Schnittpunkt: {if:p > 1|{p}|}x + {a} = {b} − {if:q > 1|{q}|}x"], "x = {x} ⇒ f({x}) = {y}"],
      { decimals: 1, figure: (u, f) => { const m = Math.min(u.b / u.q, u.x * 2.4), E = eksen(f, { x: [0, m * 1.05], y: [0, u.b * 1.12], w: 280, h: 190 }).cerceve(), g = Math.min(m, (u.b * 1.08 - u.a) / u.p); E.s.add(f.line(E.X(0), E.Y(u.b), E.X(u.x), E.Y(u.Y), "dash"), f.line(E.X(u.x), E.Y(u.Y), E.X(g), E.Y(u.p * g + u.a), "dash"), f.polyline([[E.X(0), E.Y(u.a)], [E.X(u.x), E.Y(u.Y)], [E.X(m), E.Y(u.b - u.q * m)]], "ln thick")); return E.yt(u.a).yt(u.b).s; } }),
    K({ a: ar(2, 16) }, "8 * a * a", ["4 * a * a", "2 * a * a", "16 * a * a", "4 * a"], [],
      ["f(x) = |x| − {a} fonksiyonu için f(f(x)) = 0 denkleminin köklerinin kareleri toplamı kaçtır?", "Let f(x) = |x| − {a}. What is the sum of the squares of the solutions of f(f(x)) = 0?", "Es sei f(x) = |x| − {a}. Wie groß ist die Summe der Quadrate der Lösungen von f(f(x)) = 0?"],
      ["f(x) = {a}  ∨  f(x) = −{a}", "|x| = {=2*a}  ∨  |x| = 0", "({=2*a})² + (−{=2*a})² + 0² = {y}"]),
    K({ p: ar(3, 9), u: ar(1, 7), w: ar(2, 9), c: ar(1, 30) }, "w * w", ["u * u", "w * w - u * u", "(u + w) * (u + w)", "w * w + u * u"], ["w > u", "u <= p", "p * p + c > 0"],
      ["f(x) = x² − {=2*p}x + {c} fonksiyonunun [{=p-u}, {=p+w}] aralığındaki en büyük ve en küçük değerlerinin farkı kaçtır?", "What is the difference between the maximum and the minimum value of f(x) = x² − {=2*p}x + {c} on the interval [{=p-u}, {=p+w}]?", "Wie groß ist die Differenz zwischen dem größten und dem kleinsten Wert von f(x) = x² − {=2*p}x + {c} im Intervall [{=p-u}, {=p+w}]?"],
      ["f(x) = (x − {p})² {if:c >= p*p|+|−} {=abs(c-p*p)}", ["En küçük değer x = {p}, en büyük değer uzaktaki uç x = {=p+w}", "Minimum at x = {p}, maximum at the farther end x = {=p+w}", "Kleinster Wert bei x = {p}, größter am weiter entfernten Rand x = {=p+w}"], "{w}² = {y}"]),
  ]);

  // ---------- 4) açık uçlu ----------
  const eT = (t) => [t, t, t];
  yazili("yazili-mat-11-fonksiyon-gunluk", "mat-fonksiyon", 11, 2, [
    { vars: { a: v(5, 8, 10, 12, 15), T: ar(3, 8), b: v(20, 25, 30, 40), E: "100 - a * T" }, where: ["E >= 10", "E <= 70", TAM("(100 - E) / b", 2)],
      text: ["Bir telefonun şarjı sabah %100'dür ve saatte %{a} azalıyor. {T} saat sonra telefon prize takılıyor; şarjı saatte %{b} artıyor.", "A phone is fully charged (100 percent) in the morning and loses {a} percentage points per hour. After {T} hours it is plugged in and gains {b} percentage points per hour.", "Ein Handy ist morgens voll geladen (100 Prozent) und verliert pro Stunde {a} Prozentpunkte. Nach {T} Stunden wird es angeschlossen und gewinnt pro Stunde {b} Prozentpunkte."],
      figure: (u, f) => { const S = u.T + (100 - u.E) / u.b; return kirik(f, [[0, 100], [u.T, u.E], [S, 100]], { x: [0, S * 1.05], y: [0, 112], w: 290, h: 180, sol: 36, ax: "t (h)", ay: "%" }).yt(100).xt(u.T).s; },
      parts: [M("%", "E", 0, ["Telefon prize takıldığında şarjı yüzde kaçtır?", "What is the charge when the phone is plugged in, in percent?", "Wie hoch ist die Ladung beim Anschließen, in Prozent?"], eT("100 − {a} · {T} = {E}")), M("h", "(100 - E) / b", 2, ["Prize takıldıktan kaç saat sonra şarj yeniden %100 olur?", "How many hours after being plugged in is it fully charged again?", "Wie viele Stunden nach dem Anschließen ist es wieder voll geladen?"], eT("(100 − {E}) / {b} = {=(100-E)/b:2} h")), M("%", "100 - a * T / 2", 1, ["Sabahtan {=T/2} saat sonra şarj yüzde kaçtır?", "What is the charge {=T/2} hours after the morning start, in percent?", "Wie hoch ist die Ladung {=T/2} Stunden nach dem Start am Morgen, in Prozent?"], eT("100 − {a} · {=T/2} = {=100-a*T/2}"))] },
    { vars: { a: v(80, 90, 100, 110, 120), t: ar(10, 60), m: ar(5, 40), r: v(20, 25) }, where: ["t % 5 == 0", TAM("a * t / r", 0), TAM("a * m / r", 0), "m != t", TAM("a / r", 1)],
      text: ["Bir kişi t dakikada s(t) = {a}t adım atıyor; s adımda k(s) = s/{r} kilokalori harcıyor.", "A person takes s(t) = {a}t steps in t minutes and uses k(s) = s/{r} kilocalories for s steps.", "Eine Person macht in t Minuten s(t) = {a}t Schritte und verbraucht für s Schritte k(s) = s/{r} Kilokalorien."],
      figure: (u, f) => { const s = f.svg(290, 80); [["t", 30], ["s(t)", 145], ["k(s)", 260]].forEach(([e, x], i) => { s.add(f.circle(x, 40, 25, i ? "liq" : "obj"), f.circle(x, 40, 25, "ln"), f.text(x, 40, e, { size: 13 })); if (i) s.add(f.arrow(x - 86, 40, x - 28, 40, "ln", 8)); }); return s; },
      parts: [M("kcal", "a * t / r", 0, ["{t} dakika yürüyünce kaç kcal harcanır?", "How many kcal are used in {t} minutes of walking?", "Wie viele kcal werden in {t} Minuten Gehen verbraucht?"], eT("k(s({t})) = {=a*t} / {r} = {=a*t/r} kcal")), M("min", "m", 0, ["{=a*m/r} kcal harcamak için kaç dakika yürünmelidir?", "How many minutes of walking use {=a*m/r} kcal?", "Wie viele Minuten Gehen verbrauchen {=a*m/r} kcal?"], eT("{a}t / {r} = {=a*m/r} ⇒ t = {m} min")), M("kcal/min", "a / r", 1, ["(k∘s)(t) = c · t biçiminde yazılırsa c kaçtır (dakikada harcanan enerji)?", "Writing (k∘s)(t) = c · t, what is c (the energy used per minute)?", "Man schreibt (k∘s)(t) = c · t. Wie groß ist c (der Verbrauch pro Minute)?"], eT("(k∘s)(t) = {a}t / {r} = {=a/r}t"))] },
    { vars: { L: ar(4, 20), k: v(2, 4, 5, 8, 10), d: ar(1, 9) }, where: ["d < L / 2", TAM("L * L / (4 * k)", 2), TAM("d * (L - d) / k", 1), "L * L / (4 * k) >= 0.2 * L", "L * L / (4 * k) <= 1.2 * L"],
      text: ["Bir bahçe fıskiyesinden çıkan suyun yolu f(x) = x({L} − x)/{k} (m) fonksiyonuyla modelleniyor; x, çıkış noktasına yatay uzaklıktır.", "The path of the water from a garden sprinkler is modelled by f(x) = x({L} − x)/{k} (in m), where x is the horizontal distance from the nozzle.", "Die Bahn des Wassers aus einem Gartensprenger wird durch f(x) = x({L} − x)/{k} (in m) beschrieben; x ist der waagrechte Abstand von der Düse."],
      figure: (u, f) => { const E = eksen(f, { x: [0, u.L * 1.08], y: [0, ((u.L * u.L) / (4 * u.k)) * 1.2], w: 290, h: 170, ax: "x (m)", ay: "f(x) (m)" }).cerceve(); return E.fn((x) => (x * (u.L - x)) / u.k, 0, u.L).nk(0, 0).s; },
      parts: [M("m", "L", 0, ["Su, çıkış noktasından kaç m uzakta yere düşer?", "How far from the nozzle does the water hit the ground, in m?", "Wie weit von der Düse trifft das Wasser auf den Boden, in m?"], eT("f(x) = 0 ⇒ x = {L} m")), M("m", "L * L / (4 * k)", 2, ["Suyun ulaştığı en büyük yükseklik kaç m'dir?", "What is the greatest height of the water, in m?", "Wie groß ist die größte Höhe des Wassers, in m?"], eT("f({=L/2}) = {=L/2} · {=L/2} / {k} = {=L*L/(4*k):2} m")), M("m", "d * (L - d) / k", 1, ["Çıkıştan {d} m uzakta suyun yüksekliği kaç m'dir?", "How high is the water {d} m from the nozzle, in m?", "Wie hoch ist das Wasser {d} m von der Düse entfernt, in m?"], eT("f({d}) = {d} · {=L-d} / {k} = {=d*(L-d)/k} m"))] },
    { vars: { u: v(40, 60, 80, 100), a: v(5, 10, 15, 20, 25, 30), w: v(10, 15, 20, 30, 40), b: v(10, 15, 20, 25, 30, 40) }, where: ["a != b", "u * a % 50 == 0", TAM("u * a / b", 0), "abs(a - b) >= 5", "u * a / b <= 200"],
      text: ["Bir öğrenci bisikletle kütüphaneye gidip dönüyor. Grafik, eve uzaklığını (m) zamana (dakika) göre gösteriyor. Giderken hızı {=2*u} m/dk'dır.", "A student cycles to the library and back. The graph shows the distance from home (m) against time (minutes). The speed on the way there is {=2*u} m/min.", "Eine Schülerin oder ein Schüler fährt mit dem Rad zur Bibliothek und zurück. Der Graph zeigt den Abstand von zu Hause (m) über der Zeit (Minuten). Die Geschwindigkeit auf dem Hinweg beträgt {=2*u} m/min."],
      figure: (u, f) => { const D = 2 * u.u * u.a, S = u.a + u.w + u.b; const E = kirik(f, [[0, 0], [u.a, D], [u.a + u.w, D], [S, 0]], { x: [0, S * 1.05], y: [0, D * 1.15], w: 290, h: 180, sol: 26, ax: "t", ay: "m" }); E.s.add(f.line(E.X(u.a), E.Y(D), E.X(u.a), E.Y(0), "dash"), f.line(E.X(u.a + u.w), E.Y(D), E.X(u.a + u.w), E.Y(0), "dash")); return E.xt(u.a).xt(u.a + u.w).xt(S).s; },
      parts: [M("m", "2 * u * a", 0, ["Kütüphane eve kaç m uzaktadır?", "How far is the library from home, in m?", "Wie weit ist die Bibliothek von zu Hause entfernt, in m?"], eT("{=2*u} · {a} = {=2*u*a} m")), M("min", "w", 0, ["Kütüphanede kaç dakika kalmıştır?", "How many minutes does the stay in the library last?", "Wie viele Minuten dauert der Aufenthalt in der Bibliothek?"], eT("{=a+w} − {a} = {w} min")), M("m/min", "2 * u * a / b", 0, ["Dönüşteki hızı kaç m/dk'dır?", "What is the speed on the way back, in m/min?", "Wie groß ist die Geschwindigkeit auf dem Rückweg, in m/min?"], eT("{=2*u*a} / {b} = {=2*u*a/b} m/min"))] },
    { vars: { c: ar(150, 450), m: ar(5, 40), n: ar(10, 60), q: ar(8, 50), p: v(0.2, 0.25, 0.4, 0.5) }, where: ["c % 50 == 0", "m % 5 == 0", "n != q", TAM("p * (c + m * n)", 1)],
      text: ["Boş kütlesi {c} g olan bir kavanoza, her biri {m} g olan misketler konuyor. x misketli kavanozun kütlesi f(x) = {m}x + {c} (g) olur.", "Marbles of {m} g each are put into a jar whose empty mass is {c} g. With x marbles the mass of the jar is f(x) = {m}x + {c} (g).", "In ein Glas mit der Leermasse {c} g werden Murmeln von je {m} g gelegt. Mit x Murmeln hat das Glas die Masse f(x) = {m}x + {c} (g)."],
      figure: (u, f) => { const s = f.svg(170, 180); s.add(f.rect(44, 40, 82, 128, "obj"), f.rect(44, 40, 82, 128, "ln"), f.rect(52, 24, 66, 16, "obj"), f.rect(52, 24, 66, 16, "ln")); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s.add(f.circle(56 + j * 19.4, 157 - i * 19.4, 9, "liq"), f.circle(56 + j * 19.4, 157 - i * 19.4, 9, "ln")); return s; },
      parts: [M("g", "m * n + c", 0, ["{n} misket konursa kütle kaç g olur?", "What is the mass with {n} marbles, in g?", "Wie groß ist die Masse mit {n} Murmeln, in g?"], eT("f({n}) = {m} · {n} + {c} = {=m*n+c} g")), M("", "q", 0, ["f<sup>−1</sup>({=m*q+c}) kaçtır (kütle {=m*q+c} g iken misket sayısı)?", "What is f<sup>−1</sup>({=m*q+c}), the number of marbles for a mass of {=m*q+c} g?", "Wie groß ist f<sup>−1</sup>({=m*q+c}), die Anzahl der Murmeln bei einer Masse von {=m*q+c} g?"], eT("({=m*q+c} − {c}) / {m} = {q}")), M("TL", "p * (c + m * n)", 1, ["Kargo ücreti g gram için k(g) = {p:2}g TL ise {n} misketli kavanozun kargo ücreti kaç TL'dir?", "Shipping g grams costs k(g) = {p:2}g TL. What does shipping the jar with {n} marbles cost, in TL?", "Der Versand von g Gramm kostet k(g) = {p:2}g TL. Was kostet der Versand des Glases mit {n} Murmeln, in TL?"], eT("k(f({n})) = {p:2} · {=m*n+c} = {=p*(c+m*n)} TL"))] },
  ]);
})();
