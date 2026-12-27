// MATEMATİK · 11. sınıf mutlak değer: sayı doğrusunda uzaklık, tolerans, düzlemde |x| ve |y| bölgeleri, uzaklık toplamları, açık uçlu saha modelleri (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-mutlak-saha.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  // birim kareli koordinat düzlemi: x ve y aynı ölçekte; [a, b] × [c, d], k piksel/birim
  const duzlem = (f, [a, b], [c, d], W = 300, H = 210, izgara = 0) => {
    const k = Math.min((W - 46) / (b - a), (H - 46) / (d - c)), ox = (W - 6 - k * (b - a)) / 2, oy = (H + 8 - k * (d - c)) / 2, s = f.svg(W, H);
    const X = (t) => ox + (t - a) * k, Y = (t) => H - oy - (t - c) * k, z = (p) => [X(p[0]), Y(p[1])], y0 = Y(Math.max(c, Math.min(0, d))), x0 = X(Math.max(a, Math.min(0, b)));
    const D = {
      s, X, Y, k, z,
      cerceve: () => { if (izgara) { for (let t = Math.ceil(a / izgara) * izgara; t <= b; t += izgara) s.add(f.line(X(t), Y(c), X(t), Y(d), "grid")); for (let t = Math.ceil(c / izgara) * izgara; t <= d; t += izgara) s.add(f.line(X(a), Y(t), X(b), Y(t), "grid")); } s.add(f.arrow(X(a), y0, X(b) + 10, y0, "thin", 7), f.arrow(x0, Y(c), x0, Y(d) - 10, "thin", 7), f.text(X(b) + 14, y0 - 10, "x", { size: 12, cls: "mut" }), f.text(x0 + 9, Y(d) - 12, "y", { size: 12, cls: "mut", a: "start" })); return D; },
      nk: (p, ad, dx = 0, dy = -12, o = {}) => { s.add(f.dot(X(p[0]), Y(p[1]), 3)); if (ad) s.add(f.text(X(p[0]) + dx, Y(p[1]) + dy, ad, { size: 12, halo: true, ...o })); return D; },
      dogru: (p, q, cls = "ln") => { s.add(f.line(...z(p), ...z(q), cls)); return D; },
      // ax + by = e doğrusunun çerçeve içindeki parçası
      ax: (m, n, e, cls = "acc") => { const l = []; if (n) for (const t of [a, b]) { const u = (e - m * t) / n; if (u >= c - 1e-9 && u <= d + 1e-9) l.push([t, u]); } if (m) for (const t of [c, d]) { const u = (e - n * t) / m; if (u > a + 1e-9 && u < b - 1e-9) l.push([u, t]); } if (l.length > 1) D.dogru(l[0], l[1], cls); return D; },
      cember: (p, r, cls = "ln") => { s.add(f.circle(...z(p), r * k, cls)); return D; },
      cokgen: (P, cls = "liq") => { s.add(f.poly(P.map(z), cls)); return D; },
      yaz: (p, et, dx = 0, dy = 0, o = {}) => { s.add(f.text(X(p[0]) + dx, Y(p[1]) + dy, et, { size: 12, halo: true, ...o })); return D; },
    };
    return D;
  };
  const eT = (t) => [t, t, t];
  const SG = (x) => `{if:${x} < 0|−{=0-(${x})}|{=${x}}}`;
  // sayı doğrusu: [a, b] aralığı, işaretli noktalar
  const sd = (f, a, b, W = 300, H = 70) => { const s = f.svg(W, H), X = (t) => 18 + ((t - a) / (b - a)) * (W - 44), y = H / 2; s.add(f.arrow(8, y, W - 8, y, "ln", 7)); return { s, X, y, nk: (t, ad, alt) => { s.add(f.dot(X(t), y, 3.4)); if (ad) s.add(f.text(X(t), y - 14, ad, { size: 13, cls: "b" })); if (alt !== undefined) s.add(f.text(X(t), y + 15, alt, { size: 12 })); } }; };
  const ek = (t) => (t < 0 ? "−" + -t : String(t));
  // ---------- 1) kolay ----------
  kalip("mat-11-mutlak-saha-kolay", "mat-mutlak", 11, 1, [
    K({ a: ar(-9, 8), d: ar(3, 20) }, "d", ["2 * d", "abs(2 * a + d)", "abs(a) + abs(a + d) + 2", "d / 2"], ["a != 0", "a + d != 0", TAM("d / 2", 1)],
      ["Gerçek sayı x için " + SG("a") + " < x < " + SG("a+d") + " olduğuna göre |x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| + |x " + "{if:a+d < 0|+ {=0-a-d}|− {=a+d}}" + "| toplamı kaçtır?", "For a real number x with " + SG("a") + " < x < " + SG("a+d") + ", what is |x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| + |x " + "{if:a+d < 0|+ {=0-a-d}|− {=a+d}}" + "|?", "Für eine reelle Zahl x gilt " + SG("a") + " < x < " + SG("a+d") + ". Wie groß ist |x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| + |x " + "{if:a+d < 0|+ {=0-a-d}|− {=a+d}}" + "|?"],
      [["x iki sayının arasındadır; uzaklıkların toplamı iki sayının arasındaki uzaklıktır.", "x lies between the two numbers, so the distances add up to the distance between them.", "x liegt zwischen den beiden Zahlen; die Abstände ergeben zusammen den Abstand der Zahlen."], SG("a+d") + " − ({a}) = {y}"], { decimals: 1 }),
    K({ a: ar(1, 12), d: ar(3, 14) }, "2 * (d - 1)", ["d - 1", "2 * d", "2 * (d + 1)", "2 * (a + d) - 1"], ["a > 1"],
      ["{a} < |x| < {=a+d} koşulunu sağlayan kaç tam sayı vardır?", "How many integers satisfy {a} < |x| < {=a+d}?", "Wie viele ganze Zahlen erfüllen {a} < |x| < {=a+d}?"],
      ["{=a+1}, …, {=a+d-1}: {=d-1}", ["Negatifleriyle birlikte: 2 · {=d-1} = {y}", "Together with the negatives: 2 · {=d-1} = {y}", "Zusammen mit den negativen: 2 · {=d-1} = {y}"]], {}),
    K({ p: ar(2, 40), q: ar(2, 40) }, "p + q", ["abs(p - q)", "p * q", "2 * (p + q)", "(p + q) / 2"], ["p != q", TAM("(p + q) / 2", 1), "abs(p - q) > 1"],
      ["|a| = {p}, |b| = {q} ve a · b < 0 olduğuna göre |a − b| kaçtır?", "If |a| = {p}, |b| = {q} and a · b < 0, what is |a − b|?", "Es ist |a| = {p}, |b| = {q} und a · b < 0. Wie groß ist |a − b|?"],
      [["a ve b sıfırın farklı taraflarındadır.", "a and b lie on different sides of zero.", "a und b liegen auf verschiedenen Seiten der Null."], "{p} + {q} = {y}"], { decimals: 1 }),
    K({ a: v(100, 120, 150, 200, 250), t: ar(3, 20), n: ar(3, 12) }, "n * (a - t)", ["n * a - t", "n * (a + t)", "n * a", "a - n * t"], ["t > 0.042 * a", "a > n * t"],
      ["Bir fırın, kütlesi x (g) için |x − {a}| ≤ {t} olan poğaçaları satıyor. Bu poğaçalardan {n} tanesinin toplam kütlesi en az kaç g olabilir?", "A bakery sells pastries whose mass x (in g) satisfies |x − {a}| ≤ {t}. What is the smallest possible total mass of {n} of them, in g?", "Eine Bäckerei verkauft Gebäck, dessen Masse x (in g) die Bedingung |x − {a}| ≤ {t} erfüllt. Wie groß ist die kleinstmögliche Gesamtmasse von {n} Stück, in g?"],
      ["{=a-t} ≤ x ≤ {=a+t}", "{n} · {=a-t} = {y} g"], { unit: "g" }),
    K({ a: ar(-9, 4), m: ar(1, 6), k: ar(2, 5) }, "a + k * m", ["a + m", "a + (k + 1) * m / 2", "a + (k + 1) * m", "a + k * m - 1"], ["a != 0", "a + m > 0", TAM("a + (k + 1) * m / 2", 1), "k * m >= 4"],
      ["Sayı doğrusunda A noktası " + SG("a") + ", B noktası {=a+(k+1)*m} sayısına karşılık geliyor. C noktası A ile B arasındadır ve |AC| = {k} · |CB|'dir. C noktasına karşılık gelen sayı kaçtır?", "On a number line A corresponds to " + SG("a") + " and B to {=a+(k+1)*m}. The point C lies between A and B with |AC| = {k} · |CB|. Which number corresponds to C?", "Auf dem Zahlenstrahl gehört A zu " + SG("a") + " und B zu {=a+(k+1)*m}. C liegt zwischen A und B mit |AC| = {k} · |CB|. Welche Zahl gehört zu C?"],
      ["|AB| = {=(k+1)*m} = {=k+1} · |CB| ⇒ |CB| = {m}", "{=a+(k+1)*m} − {m} = {y}"],
      { decimals: 1, figure: (u, f) => { const b = u.a + (u.k + 1) * u.m, N = sd(f, u.a - 1.5, b + 1.5); N.nk(u.a, "A", ek(u.a)); N.nk(b, "B", ek(b)); N.nk(u.a + u.k * u.m, "C"); return N.s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-mutlak-saha-orta", "mat-mutlak", 11, 2, [
    K({ a: ar(2, 15), b: ar(2, 9) }, "a * (2 * b - 1)", ["a * (2 * b + 1)", "2 * a * b", "2 * b - 1", "a * b"], [],
      ["|x − {a}| < {b} eşitsizliğini sağlayan tam sayıların toplamı kaçtır?", "What is the sum of the integers satisfying |x − {a}| < {b}?", "Wie groß ist die Summe der ganzen Zahlen mit |x − {a}| < {b}?"],
      [SG("a-b") + " < x < {=a+b}", ["Bu {=2*b-1} sayı {a} sayısına göre simetriktir.", "These {=2*b-1} numbers are symmetric about {a}.", "Diese {=2*b-1} Zahlen liegen symmetrisch um {a}."], "{=2*b-1} · {a} = {y}"], {}),
    K({ k: ar(2, 6), a: ar(1, 20), b: ar(1, 20), m: ar(1, 12) }, "2 * m", ["m", "2 * a", "2 * k * m", "2 * (k * m + b) / k"], ["a != m", TAM("2 * (k * m + b) / k", 2), "a != k * m"],
      ["{k}|x − {a}| + {b} = {=k*m+b} denkleminin köklerinin farkının mutlak değeri kaçtır?", "What is the absolute value of the difference of the roots of {k}|x − {a}| + {b} = {=k*m+b}?", "Wie groß ist der Betrag der Differenz der Lösungen von {k}|x − {a}| + {b} = {=k*m+b}?"],
      ["|x − {a}| = {=k*m} / {k} = {m}", "x = {a} ± {m}", "2 · {m} = {y}"], { decimals: 2 }),
    K({ a: ar(-12, 20), d: ar(3, 31) }, "a + (d - 1) / 2", ["a + (d + 1) / 2", "a + d", "a + d / 2 - 2", "d"], ["d % 2 == 1", "a != 0", "a + d / 2 > 3", TAM("a + d / 2 - 2", 1)],
      ["|x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| ≤ |x − {=a+d}| eşitsizliğini sağlayan en büyük tam sayı kaçtır?", "What is the largest integer satisfying |x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| ≤ |x − {=a+d}|?", "Wie groß ist die größte ganze Zahl mit |x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| ≤ |x − {=a+d}|?"],
      [["x, " + SG("a") + " sayısına en az {=a+d} sayısına olduğu kadar yakındır.", "x is at least as close to " + SG("a") + " as to {=a+d}.", "x liegt mindestens so nah an " + SG("a") + " wie an {=a+d}."], "x ≤ {=(2*a+d)/2:1} ⇒ {y}"], { decimals: 1 }),
    K({ a: ar(2, 9), k: ar(1, 6) }, "k * a * a", ["k * a * a / 2", "2 * k * a * a", "k * a", "a * a * k * k"], ["k != 1", TAM("k * a * a / 2", 1)],
      ["Şekilde f(x) = |{k}|x| − {=k*a}| fonksiyonunun grafiği verilmiştir. Grafik ile x ekseni arasındaki boyalı bölgenin alanı kaç birimkaredir?", "The figure shows the graph of f(x) = |{k}|x| − {=k*a}|. What is the area of the shaded region between the graph and the x-axis, in square units?", "Die Abbildung zeigt den Graphen von f(x) = |{k}|x| − {=k*a}|. Wie groß ist die gefärbte Fläche zwischen Graph und x-Achse, in Flächeneinheiten?"],
      ["{k}|x| = {=k*a} ⇒ x = ±{a};  f(0) = {=k*a}", "{=2*a} · {=k*a} / 2 = {y}"],
      { decimals: 1, figure: (u, f) => { const g = (x) => Math.abs(u.k * Math.abs(x) - u.k * u.a), E = eksen(f, { x: [-1.7 * u.a, 1.7 * u.a], y: [0, 1.25 * u.k * u.a], w: 280, h: 180, sol: 18 }); E.s.add(f.poly([[-u.a, 0], [0, u.k * u.a], [u.a, 0]].map((t) => [E.X(t[0]), E.Y(t[1])]), "liq")); E.cerceve(); E.s.add(f.polyline([[-1.7 * u.a, g(1.7 * u.a)], [-u.a, 0], [0, u.k * u.a], [u.a, 0], [1.7 * u.a, g(1.7 * u.a)]].map((t) => [E.X(t[0]), E.Y(t[1])]), "plot")); return E.s; } }),
    K({ a: ar(1, 9), b: ar(1, 9), p: ar(1, 8), q: ar(1, 8) }, "4 * p * q", ["p * q", "2 * p * q", "4 * (p + q)", "(a + p) * (b + q)"], ["p != q", "a != b", "p * q >= 6"],
      ["Düzlemde |x − {a}| ≤ {p} ve |y − {b}| ≤ {q} koşullarını sağlayan (x, y) noktalarının oluşturduğu bölgenin alanı kaç birimkaredir?", "What is the area of the region formed by the points (x, y) with |x − {a}| ≤ {p} and |y − {b}| ≤ {q}, in square units?", "Wie groß ist die Fläche des Bereichs aus allen Punkten (x, y) mit |x − {a}| ≤ {p} und |y − {b}| ≤ {q}, in Flächeneinheiten?"],
      [SG("a-p") + " ≤ x ≤ {=a+p},  " + SG("b-q") + " ≤ y ≤ {=b+q}", "{=2*p} · {=2*q} = {y}"], {}),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-mutlak-saha-zor", "mat-mutlak", 11, 3, [
    K({ p: ar(1, 6), q: ar(1, 6), k: ar(1, 7) }, "2 * p * q * k * k", ["p * q * k * k", "4 * p * q * k * k", "2 * p * q * k", "p * q * k * k / 2"], ["p < q", "q * k <= 30", "gcd(p, q) == 1", "q <= 4 * p", TAM("p * q * k * k / 2", 1)],
      ["Düzlemde " + "{if:p > 1|{p}|}" + "|x| + {q}|y| ≤ {=p*q*k} koşulunu sağlayan noktaların oluşturduğu boyalı bölgenin alanı kaç birimkaredir?", "What is the area of the shaded region formed by the points with " + "{if:p > 1|{p}|}" + "|x| + {q}|y| ≤ {=p*q*k}, in square units?", "Wie groß ist die gefärbte Fläche aus allen Punkten mit " + "{if:p > 1|{p}|}" + "|x| + {q}|y| ≤ {=p*q*k}, in Flächeneinheiten?"],
      [["Köşeler: (±{=q*k}, 0) ve (0, ±{=p*k})", "Vertices: (±{=q*k}, 0) and (0, ±{=p*k})", "Ecken: (±{=q*k}, 0) und (0, ±{=p*k})"], "{=2*q*k} · {=2*p*k} / 2 = {y}"],
      { decimals: 1, figure: (u, f) => { const A = u.q * u.k, B = u.p * u.k, D = duzlem(f, [-A * 1.2, A * 1.2], [-B - A * 0.15, B + A * 0.2], 290, 220), P = [[A, 0], [0, B], [-A, 0], [0, -B]]; return D.cokgen(P).cerceve().cokgen(P, "ln thick").s; } }),
    K({ n: ar(5, 24) }, "floor(n * n / 4)", ["n * (n - 1) / 2", "floor(n / 2)", "floor((n + 1) * (n + 1) / 4)", "n * n / 2"], ["n >= 6", TAM("n * n / 2", 1)],
      ["Gerçek sayı x için |x − 1| + |x − 2| + |x − 3| + … + |x − {n}| toplamı en az kaçtır?", "For real x, what is the smallest value of |x − 1| + |x − 2| + |x − 3| + … + |x − {n}|?", "Wie groß ist der kleinste Wert von |x − 1| + |x − 2| + |x − 3| + … + |x − {n}| für reelles x?"],
      [["En küçük değer ortadaki sayıda alınır; terimler dıştan içe eşlenir: ({n} − 1) + ({n} − 3) + …", "The minimum is taken at the middle number; pair the terms from outside in: ({n} − 1) + ({n} − 3) + …", "Das Minimum liegt bei der mittleren Zahl; man paart die Terme von außen nach innen: ({n} − 1) + ({n} − 3) + …"], "= {y}"], { decimals: 1 }),
    K({ p: ar(3, 20), q: ar(1, 15) }, "2 * p", ["p", "p - q", "p * q", "p + q"], ["p > q + 1", "q >= 2", "p * q <= 200"],
      ["x² − {=p-q}|x| − {=p*q} = 0 denkleminin gerçek kökleri arasındaki uzaklık kaçtır?", "What is the distance between the real roots of x² − {=p-q}|x| − {=p*q} = 0?", "Wie groß ist der Abstand der reellen Lösungen von x² − {=p-q}|x| − {=p*q} = 0?"],
      ["t = |x| ≥ 0:  t² − {=p-q}t − {=p*q} = (t − {p})(t + {q}) = 0", "|x| = {p} ⇒ x = ±{p}", "{p} − (−{p}) = {y}"], {}),
    K({ a: ar(-8, 6), d: ar(3, 22) }, "d - 1", ["d", "d + 1", "abs(2 * a + d)", "2 * d - 1"], ["a != 0", "a + d > 0", "abs(2 * a + d) > 0"],
      ["|x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| + |x − {=a+d}| = k denkleminin gerçek kökü yoktur. k tam sayısı en çok kaç olabilir?", "The equation |x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| + |x − {=a+d}| = k has no real root. What is the largest possible integer k?", "Die Gleichung |x " + "{if:a < 0|+ {=0-a}|− {a}}" + "| + |x − {=a+d}| = k hat keine reelle Lösung. Wie groß kann die ganze Zahl k höchstens sein?"],
      [["Sol yan, uzaklıkların toplamıdır; en küçük değeri {=a+d} − ({a}) = {d}.", "The left side is a sum of distances; its minimum is {=a+d} − ({a}) = {d}.", "Links steht eine Summe von Abständen; ihr Minimum ist {=a+d} − ({a}) = {d}."], "k < {d} ⇒ k = {y}"], {}),
    K({ a: ar(1, 9), d: ar(2, 12), e: ar(1, 8) }, "d + 2 * e + 1", ["d + 2 * e", "d + 1", "2 * e + 1", "2 * (d + 2 * e) + 1"], ["d + 2 * e <= 23", "a > e"],
      ["|x − {a}| + |x − {=a+d}| ≤ {=d+2*e} eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy |x − {a}| + |x − {=a+d}| ≤ {=d+2*e}?", "Wie viele ganze Zahlen erfüllen |x − {a}| + |x − {=a+d}| ≤ {=d+2*e}?"],
      [["{a} ile {=a+d} arasında toplam {d}; dışarı çıkılan her birim toplamı 2 artırır.", "Between {a} and {=a+d} the sum is {d}; every unit further out adds 2.", "Zwischen {a} und {=a+d} ist die Summe {d}; jede Einheit weiter außen erhöht sie um 2."], "{=a-e} ≤ x ≤ {=a+d+e}", "{=a+d+e} − {=a-e} + 1 = {y}"], {}),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-mutlak-saha", "mat-mutlak", 11, 2, [
    { vars: { a: ar(20, 60), r: ar(8, 20), s: ar(8, 20), o: ar(2, 12) }, where: ["o % 2 == 0", "o < r", "o < s", "r != s", "a > r + 4"],
      text: ["Düz bir yolun x. kilometresindeki bir araç, |x − {a}| ≤ {r} ise A vericisinin, |x − {=a+r+s-o}| ≤ {s} ise B vericisinin yayınını alıyor.", "A car at kilometre x of a straight road receives transmitter A if |x − {a}| ≤ {r} and transmitter B if |x − {=a+r+s-o}| ≤ {s}.", "Ein Auto bei Kilometer x einer geraden Straße empfängt Sender A, wenn |x − {a}| ≤ {r}, und Sender B, wenn |x − {=a+r+s-o}| ≤ {s} gilt."],
      figure: (u, f) => { const b = u.a + u.r + u.s - u.o, N = sd(f, u.a - u.r - 4, b + u.s + 4, 300, 90), y = N.y; N.s.add(f.rect(N.X(u.a - u.r), y - 26, N.X(u.a + u.r) - N.X(u.a - u.r), 9, "liq"), f.rect(N.X(u.a - u.r), y - 26, N.X(u.a + u.r) - N.X(u.a - u.r), 9, "ln"), f.rect(N.X(b - u.s), y - 14, N.X(b + u.s) - N.X(b - u.s), 9, "liq"), f.rect(N.X(b - u.s), y - 14, N.X(b + u.s) - N.X(b - u.s), 9, "ln"), f.dot(N.X(u.a), y, 3.4), f.dot(N.X(b), y, 3.4), f.text(N.X(u.a), y + 16, "A", { size: 13, cls: "b" }), f.text(N.X(b), y + 16, "B", { size: 13, cls: "b" })); return N.s; },
      parts: [M("km", "o", 0, ["İki yayının birlikte alındığı yol kaç km'dir?", "How long is the part of the road where both are received, in km?", "Wie lang ist der Abschnitt, auf dem beide empfangen werden, in km?"], eT("({a} + {r}) − ({=a+r+s-o} − {s}) = {=a+r} − {=a+r-o} = {o} km")), M("km", "2 * r + 2 * s - o", 0, ["En az bir yayının alındığı yol kaç km'dir?", "How long is the part where at least one is received, in km?", "Wie lang ist der Abschnitt, auf dem mindestens einer empfangen wird, in km?"], eT("{=2*r} + {=2*s} − {o} = {=2*r+2*s-o} km")), M("km", "a + r - o / 2", 0, ["İki yayının birlikte alındığı bölümün tam ortası yolun kaçıncı kilometresidir?", "At which kilometre is the middle of the part where both are received?", "Bei welchem Kilometer liegt die Mitte des Abschnitts, auf dem beide empfangen werden?"], eT("({=a+r-o} + {=a+r}) / 2 = {=a+r-o/2}"))] },
    { vars: { a: ar(1, 6), d: ar(3, 10), e: ar(1, 6), t: ar(1, 6) }, where: ["e != t", "e <= a + 4"],
      text: ["Düz bir yolun {a}. ve {=a+d}. kilometrelerinde iki okul vardır. Yolun x. kilometresindeki bir evin okullara uzaklıkları toplamı f(x) = |x − {a}| + |x − {=a+d}| (km) oluyor.", "Two schools stand at kilometres {a} and {=a+d} of a straight road. For a house at kilometre x the sum of the distances to the schools is f(x) = |x − {a}| + |x − {=a+d}| (km).", "An einer geraden Straße stehen bei Kilometer {a} und {=a+d} zwei Schulen. Für ein Haus bei Kilometer x ist die Summe der Abstände zu den Schulen f(x) = |x − {a}| + |x − {=a+d}| (km)."],
      figure: (u, f) => { const b = u.a + u.d, g = (x) => Math.abs(x - u.a) + Math.abs(x - b), A = 0, B = b + u.a + 1, E = eksen(f, { x: [A, B], y: [0, g(B) * 1.15], w: 280, h: 180, sol: 26 }).cerceve(); E.s.add(f.polyline([[A, g(A)], [u.a, u.d], [b, u.d], [B, g(B)]].map((t) => [E.X(t[0]), E.Y(t[1])]), "plot"), f.line(E.X(u.a), E.Y(u.d), E.X(u.a), E.Y(0), "dash"), f.line(E.X(b), E.Y(u.d), E.X(b), E.Y(0), "dash")); return E.xt(u.a).xt(b).s; },
      parts: [M("km", "d", 0, ["f(x) en az kaç km olabilir?", "What is the smallest value of f(x), in km?", "Wie groß ist der kleinste Wert von f(x), in km?"], eT("{a} ≤ x ≤ {=a+d} ⇒ f(x) = {=a+d} − {a} = {d} km")), M("km", "d + 2 * t", 0, ["f({=a+d+t}) kaç km'dir?", "What is f({=a+d+t}), in km?", "Wie groß ist f({=a+d+t}), in km?"], eT("{=d+t} + {t} = {=d+2*t} km")), M("km", "d + 2 * e", 0, ["f(x) ≤ {=d+2*e} olan evler yolun kaç km'lik bölümündedir? (Yol iki yöne de uzuyor.)", "The road continues in both directions. How long is the part with f(x) ≤ {=d+2*e}, in km?", "Die Straße geht in beide Richtungen weiter. Wie lang ist der Abschnitt mit f(x) ≤ {=d+2*e}, in km?"], eT("{=a+d+e} − (" + SG("a-e") + ") = {=d+2*e} km"))] },
    { vars: { L: v(80, 100, 120, 150, 200), k: ar(2, 9), p: ar(2, 9), m: ar(2, 8), a: ar(1, 5), b: ar(1, 5), c: ar(1, 5) }, where: ["p != m", "a != b", "b != c", "a != c"],
      text: ["Bir atölye {L} mm uzunluğunda çubuk siparişi alıyor. Boyu x mm olan her çubuk için {k}|x − {L}| TL kesinti yapılıyor.", "A workshop has an order for rods {L} mm long. For every rod of length x mm, {k}|x − {L}| TL are deducted.", "Eine Werkstatt soll Stäbe mit {L} mm Länge liefern. Für jeden Stab der Länge x mm werden {k}|x − {L}| TL abgezogen."],
      parts: [M("TL", "k * p", 0, ["Boyu {=L-p} mm olan bir çubuk için kaç TL kesilir?", "How much is deducted for a rod {=L-p} mm long, in TL?", "Wie viel wird für einen {=L-p} mm langen Stab abgezogen, in TL?"], eT("{k} · |{=L-p} − {L}| = {k} · {p} = {=k*p} TL")), M("mm", "L + m", 0, ["{=k*m} TL kesinti yapılan en uzun çubuk kaç mm'dir?", "How long is the longest rod with a deduction of {=k*m} TL, in mm?", "Wie lang ist der längste Stab mit einem Abzug von {=k*m} TL, in mm?"], eT("|x − {L}| = {=k*m} / {k} = {m} ⇒ x = {L} + {m} = {=L+m} mm")), M("TL", "k * (a + b + c)", 0, ["Boyları {=L-a} mm, {=L+b} mm ve {=L-c} mm olan üç çubuk için toplam kaç TL kesilir?", "How much is deducted in total for three rods of {=L-a} mm, {=L+b} mm and {=L-c} mm, in TL?", "Wie viel wird für drei Stäbe mit {=L-a} mm, {=L+b} mm und {=L-c} mm insgesamt abgezogen, in TL?"], eT("{k} · ({a} + {b} + {c}) = {=k*(a+b+c)} TL"))] },
    { vars: { a: ar(1, 3), b: ar(1, 3), p: ar(-6, 6), q: ar(-6, 6), n: ar(2, 6) }, where: ["p != 0", "q != 0", "abs(p) != abs(q)"],
      text: ["Sokakları kare kare olan bir şehirde kurye D({a}, {b}) noktasındadır. (x, y) kavşağına en kısa yol |x − {a}| + |y − {b}| birimdir. Şekilde, uzaklığı en çok {n} olan bölge boyalıdır.", "In a city with a square street grid a courier is at D({a}, {b}). The shortest way to the crossing (x, y) is |x − {a}| + |y − {b}| units. The region with a value of at most {n} is shaded in the figure.", "In einer Stadt mit quadratischem Straßennetz steht ein Kurier in D({a}, {b}). Der kürzeste Weg zur Kreuzung (x, y) ist |x − {a}| + |y − {b}| Einheiten lang. In der Abbildung ist der Bereich mit einem Wert von höchstens {n} gefärbt."],
      figure: (u, f) => { const m = u.n + 1, D = duzlem(f, [u.a - m, u.a + m], [u.b - m, u.b + m], 230, 230, 1), P = [[u.a + u.n, u.b], [u.a, u.b + u.n], [u.a - u.n, u.b], [u.a, u.b - u.n]]; return D.cokgen(P).cerceve().cokgen(P, "ln thick").nk([u.a, u.b], "D", 10, -10, { cls: "b" }).s; },
      parts: [M("", "abs(p) + abs(q)", 0, ["(" + SG("a+p") + ", " + SG("b+q") + ") kavşağına en kısa yol kaç birimdir?", "How long is the shortest way to the crossing (" + SG("a+p") + ", " + SG("b+q") + "), in units?", "Wie lang ist der kürzeste Weg zur Kreuzung (" + SG("a+p") + ", " + SG("b+q") + "), in Einheiten?"], eT("{=abs(p)} + {=abs(q)} = {=abs(p)+abs(q)}")), M("", "4 * n", 0, ["En kısa yolu tam {n} birim olan kaç kavşak vardır?", "How many crossings are exactly {n} units away?", "Wie viele Kreuzungen sind genau {n} Einheiten entfernt?"], ["Bölgenin her kenarında, birer köşe sayılarak {n} kavşak: 4 · {n} = {=4*n}", "Each side of the region, counted with one vertex, has {n} crossings: 4 · {n} = {=4*n}", "Jede Seite des Bereichs hat, mit je einer Ecke gezählt, {n} Kreuzungen: 4 · {n} = {=4*n}"]), M("", "2 * n * n", 0, ["Boyalı bölgenin alanı kaç birimkaredir?", "What is the area of the shaded region, in square units?", "Wie groß ist die gefärbte Fläche, in Flächeneinheiten?"], eT("{=2*n} · {=2*n} / 2 = {=2*n*n}"))] },
    { vars: { m: ar(20, 60), a: ar(1, 9), b: ar(1, 9), c: ar(1, 9) }, where: ["a + b > c", "a != b", "(a + b) % 2 == 0", "a + b - c > 0", "c != a + b - c", "c > a"],
      text: ["Dört ölçümün sonuçları {=m-a}, {=m-b}, {=m+c} ve {=m+a+b-c} (cm) bulunuyor. Bir ölçümün sapması, ortalamadan farkının mutlak değeridir.", "Four measurements give {=m-a}, {=m-b}, {=m+c} and {=m+a+b-c} (cm). The deviation of a measurement is the absolute value of its difference from the mean.", "Vier Messungen ergeben {=m-a}, {=m-b}, {=m+c} und {=m+a+b-c} (cm). Die Abweichung einer Messung ist der Betrag ihrer Differenz zum Mittelwert."],
      parts: [M("cm", "m", 0, ["Ölçümlerin ortalaması kaç cm'dir?", "What is the mean of the measurements, in cm?", "Wie groß ist der Mittelwert der Messungen, in cm?"], eT("{=4*m} / 4 = {m} cm")), M("cm", "(a + b) / 2", 1, ["Sapmaların ortalaması kaç cm'dir?", "What is the mean of the deviations, in cm?", "Wie groß ist der Mittelwert der Abweichungen, in cm?"], eT("({a} + {b} + {c} + {=a+b-c}) / 4 = {=(a+b)/2:1} cm")), M("cm", "max(a, max(b, max(c, a + b - c)))", 0, ["En büyük sapma kaç cm'dir?", "What is the largest deviation, in cm?", "Wie groß ist die größte Abweichung, in cm?"], eT("max({a}, {b}, {c}, {=a+b-c}) = {=max(a,max(b,max(c,a+b-c)))} cm"))] },
  ]);
})();
