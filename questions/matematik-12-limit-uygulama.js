// MATEMATİK · 12. sınıf limit ve süreklilik: tek yönlü limit, 0/0 belirsizliği, sonsuzda limit, süreklilik, açık uçlu modeller (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-12-limit-uygulama.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  // ---------- 1) kolay ----------
  kalip("mat-12-limit-uygulama-kolay", "mat-analiz", 12, 1, [
    K({ a: ar(2, 40), c: v(2, 4, 5, 8, 10), b: ar(3, 40), d: ar(2, 9) }, "a / c", ["(a + b) / (c + d)", "b / d", "c / a", "a"], [TAM("a / c", 1), TAM("(a + b) / (c + d)", 1), TAM("b / d", 1), TAM("c / a", 1)],
      ["x sınırsız artarken ({a}x + {b}) / ({c}x + {d}) ifadesinin limiti kaçtır?", "What is the limit of ({a}x + {b}) / ({c}x + {d}) as x increases without bound?", "Welchen Grenzwert hat ({a}x + {b}) / ({c}x + {d}), wenn x unbeschränkt wächst?"],
      [["Pay ve payda x'e bölünür: ({a} + {b}/x) / ({c} + {d}/x)", "Divide numerator and denominator by x: ({a} + {b}/x) / ({c} + {d}/x)", "Zähler und Nenner durch x teilen: ({a} + {b}/x) / ({c} + {d}/x)"], ["{b}/x ve {d}/x sıfıra yaklaşır: {a}/{c} = {y}", "{b}/x and {d}/x tend to 0: {a}/{c} = {y}", "{b}/x und {d}/x gehen gegen 0: {a}/{c} = {y}"]], { decimals: 1 }),
    K({ a: ar(2, 40) }, "2 * a", ["a", "a * a", "a * a + 2 * a", "a / 2"], ["a != 4", "a >= 3"],
      ["lim<sub>x→0</sub> ((x + {a})² − {=a*a}) / x değeri kaçtır?", "What is lim<sub>x→0</sub> ((x + {a})² − {=a*a}) / x?", "Welchen Wert hat lim<sub>x→0</sub> ((x + {a})² − {=a*a}) / x?"],
      ["(x² + {=2*a}x) / x = x + {=2*a}", "x → 0 ⇒ {y}"], { decimals: 1 }),
    K({ a: ar(2, 6), b: ar(1, 9), p: ar(1, 5), c: ar(1, 9) }, "a * p + b + p * p + c", ["a * p + b", "p * p + c", "abs(a * p + b - p * p - c)", "2 * (p * p + c)"], ["a * p + b != p * p + c"],
      ["f(x) = {a}x + {b} (x < {p}) ve f(x) = x² + {c} (x ≥ {p}) fonksiyonu için lim<sub>x→{p}⁻</sub> f(x) + lim<sub>x→{p}⁺</sub> f(x) toplamı kaçtır?", "Let f(x) = {a}x + {b} for x < {p} and f(x) = x² + {c} for x ≥ {p}. What is lim<sub>x→{p}⁻</sub> f(x) + lim<sub>x→{p}⁺</sub> f(x)?", "Es sei f(x) = {a}x + {b} für x < {p} und f(x) = x² + {c} für x ≥ {p}. Wie groß ist lim<sub>x→{p}⁻</sub> f(x) + lim<sub>x→{p}⁺</sub> f(x)?"],
      [["Soldan: {a} · {p} + {b} = {=a*p+b};  sağdan: {p}² + {c} = {=p*p+c}", "From the left: {a} · {p} + {b} = {=a*p+b};  from the right: {p}² + {c} = {=p*p+c}", "Von links: {a} · {p} + {b} = {=a*p+b};  von rechts: {p}² + {c} = {=p*p+c}"], "{=a*p+b} + {=p*p+c} = {y}"]),
    K({ a: ar(2, 20), k: ar(2, 6) }, "k * a + 1", ["k * a - 1", "k * a", "k + 1", "a + 1"], ["k * a < 24"],
      ["lim<sub>x→{a}⁺</sub> (|x − {a}| / (x − {a}) + {k}x) değeri kaçtır?", "What is lim<sub>x→{a}⁺</sub> (|x − {a}| / (x − {a}) + {k}x)?", "Welchen Wert hat lim<sub>x→{a}⁺</sub> (|x − {a}| / (x − {a}) + {k}x)?"],
      ["x > {a} ⇒ |x − {a}| / (x − {a}) = 1", "1 + {k} · {a} = {y}"]),
    K({ k: ar(2, 9), p: ar(2, 6), b: ar(1, 12), d: "k * p + b - p * p" }, "k", ["k + 1", "(p * p + d) / p", "k + b", "2 * p"], ["d >= 1", TAM("(p * p + d) / p", 1), "k != 2 * p"],
      ["f(x) = kx + {b} (x < {p}) ve f(x) = x² + {d} (x ≥ {p}) fonksiyonu her x için sürekli olduğuna göre k kaçtır?", "The function f(x) = kx + {b} for x < {p}, f(x) = x² + {d} for x ≥ {p} is continuous for every x. What is k?", "Die Funktion f(x) = kx + {b} für x < {p}, f(x) = x² + {d} für x ≥ {p} ist für jedes x stetig. Wie groß ist k?"],
      [["x = {p} noktasında iki parça eşit olmalıdır: {p}k + {b} = {=p*p+d}", "Both parts must agree at x = {p}: {p}k + {b} = {=p*p+d}", "Bei x = {p} müssen beide Teile gleich sein: {p}k + {b} = {=p*p+d}"], "k = {=k*p} / {p} = {y}"], { decimals: 1 }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-limit-uygulama-orta", "mat-analiz", 12, 2, [
    K({ m: ar(2, 6), n: ar(1, 9), a: ar(1, 6) }, "2 * m * a + n", ["m * a * a + n * a", "2 * m * a", "m * a + n", "2 * m + n"], ["a > 1"],
      ["f(x) = {m}x² + {if:n > 1|{n}|}x olduğuna göre lim<sub>x→{a}</sub> (f(x) − f({a})) / (x − {a}) kaçtır?", "Let f(x) = {m}x² + {if:n > 1|{n}|}x. What is lim<sub>x→{a}</sub> (f(x) − f({a})) / (x − {a})?", "Es sei f(x) = {m}x² + {if:n > 1|{n}|}x. Wie groß ist lim<sub>x→{a}</sub> (f(x) − f({a})) / (x − {a})?"],
      ["f(x) − f({a}) = (x − {a})({m}(x + {a}) + {n})", "{m} · {=2*a} + {n} = {y}"]),
    K({ a: ar(3, 20), b: ar(1, 15), c: ar(1, 18) }, "(a - b) / (a - c)", ["b / c", "(a - c) / (a - b)", "(a + b) / (a + c)", "a - b"], ["b < a", "c < a", "b != c", "a - c > 1", TAM("(a - b) / (a - c)", 1), TAM("b / c", 1), TAM("(a - c) / (a - b)", 2), TAM("(a + b) / (a + c)", 2)],
      ["lim<sub>x→{a}</sub> (x² − {=a+b}x + {=a*b}) / (x² − {=a+c}x + {=a*c}) değeri kaçtır?", "What is lim<sub>x→{a}</sub> (x² − {=a+b}x + {=a*b}) / (x² − {=a+c}x + {=a*c})?", "Welchen Wert hat lim<sub>x→{a}</sub> (x² − {=a+b}x + {=a*b}) / (x² − {=a+c}x + {=a*c})?"],
      ["((x − {a})(x − {b})) / ((x − {a})(x − {c})) = (x − {b}) / (x − {c})", "({a} − {b}) / ({a} − {c}) = {y}"], { decimals: 2 }),
    K({ b: ar(2, 15), k: ar(1, 6) }, "2 * b * k", ["b * k", "2 * b", "k / (2 * b)", "2 * k"], ["k > 1", TAM("k / (2 * b)", 3)],
      ["lim<sub>x→0</sub> {k}x / (√(x + {=b*b}) − {b}) değeri kaçtır?", "What is lim<sub>x→0</sub> {k}x / (√(x + {=b*b}) − {b})?", "Welchen Wert hat lim<sub>x→0</sub> {k}x / (√(x + {=b*b}) − {b})?"],
      [["Pay ve payda √(x + {=b*b}) + {b} ile çarpılır; payda x olur.", "Multiply numerator and denominator by √(x + {=b*b}) + {b}; the denominator becomes x.", "Mit √(x + {=b*b}) + {b} erweitern; der Nenner wird x."], "{k}({b} + {b}) = {y}"], { decimals: 3 }),
    K({ a: ar(3, 12), g: ar(1, 8) }, "a * (a - g)", ["a * (a + g)", "a * a", "a * g", "2 * a - g"], ["g < a - 1", "a - g != g"],
      ["lim<sub>x→{a}</sub> (x² + mx + n) / (x − {a}) = {g} olduğuna göre n kaçtır?", "If lim<sub>x→{a}</sub> (x² + mx + n) / (x − {a}) = {g}, what is n?", "Es gilt lim<sub>x→{a}</sub> (x² + mx + n) / (x − {a}) = {g}. Wie groß ist n?"],
      [["Pay x = {a} için 0 olmalıdır: x² + mx + n = (x − {a})(x − r)", "The numerator must be 0 at x = {a}: x² + mx + n = (x − {a})(x − r)", "Der Zähler muss bei x = {a} null sein: x² + mx + n = (x − {a})(x − r)"], "{a} − r = {g} ⇒ r = {=a-g}", "n = {a} · {=a-g} = {y}"]),
    K({ r: ar(3, 30), p: v(3.14), n: ar(5, 8) }, "2 * p * r", ["p * r", "8 * r", "p * r * r", "4 * r"], ["r != 2"],
      ["Yarıçapı {r} cm olan çemberin içine, köşeleri çember üzerinde olan n kenarlı düzgün çokgenler çiziliyor (şekilde n = {n}). n sınırsız artarken çokgenin çevresi kaç cm'ye yaklaşır? (π = {p:2} alınız.)", "Regular polygons with n sides are inscribed in a circle of radius {r} cm (n = {n} in the figure). Which value does the perimeter approach, in cm, as n increases without bound? (Use π = {p:2}.)", "In einen Kreis mit dem Radius {r} cm werden regelmäßige n-Ecke einbeschrieben (Abbildung: n = {n}). Welchem Wert nähert sich ihr Umfang, in cm, wenn n unbeschränkt wächst? (π = {p:2})"],
      [["Çokgen çembere yaklaşır; çevresi çemberin çevresine yaklaşır.", "The polygon approaches the circle, its perimeter the circumference.", "Das Vieleck nähert sich dem Kreis, sein Umfang dem Kreisumfang."], "2 · {p:2} · {r} = {y} cm"],
      { unit: "cm", decimals: 2, figure: (u, f) => { const s = f.svg(200, 190), P = Array.from({ length: u.n }, (_, i) => [100 + 80 * Math.sin((2 * Math.PI * i) / u.n), 95 - 80 * Math.cos((2 * Math.PI * i) / u.n)]); s.add(f.circle(100, 95, 80, "ln"), f.poly(P, "liq"), f.poly(P, "acc"), f.dot(100, 95, 2.8)); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-limit-uygulama-zor", "mat-analiz", 12, 3, [
    K({ a: ar(2, 30) }, "3 * a", ["a", "2 * a", "3 * a * a", "6 * a"], ["a != 3"],
      ["lim<sub>x→{a}</sub> (x³ + mx + n) / (x − {a})² limiti bir gerçek sayıdır. Bu limit kaçtır? (m ve n gerçek sayılardır.)", "The limit lim<sub>x→{a}</sub> (x³ + mx + n) / (x − {a})² is a real number (m and n are real). What is it?", "Der Grenzwert lim<sub>x→{a}</sub> (x³ + mx + n) / (x − {a})² ist eine reelle Zahl (m und n sind reell). Wie groß ist er?"],
      [["Pay (x − {a})² ile bölünmelidir: x³ + mx + n = (x − {a})²(x + c)", "The numerator must be divisible by (x − {a})²: x³ + mx + n = (x − {a})²(x + c)", "Der Zähler muss durch (x − {a})² teilbar sein: x³ + mx + n = (x − {a})²(x + c)"], ["x² teriminin katsayısı 0'dır: c − {=2*a} = 0 ⇒ c = {=2*a}", "The coefficient of x² is 0: c − {=2*a} = 0 ⇒ c = {=2*a}", "Der Koeffizient von x² ist 0: c − {=2*a} = 0 ⇒ c = {=2*a}"], "{a} + {=2*a} = {y}"]),
    K({ A: ar(18, 26), B: ar(40, 70), d: ar(2, 9) }, "floor(B / d)", ["ceil(B / d) + 1", "floor(B / d) - 1", "floor(B / (d + 1))", "floor((A + B) / d)"], ["B % d != 0", "B / d < 20", "B / d > 4", "floor(B / (d + 1)) < floor(B / d) - 1"],
      ["Bir çayın sıcaklığı t dakika sonra T(t) = {A} + {B}/(t + 1) (°C) ile modelleniyor. Çayın sıcaklığı ile zamanla yaklaştığı sıcaklık arasındaki fark ilk kez kaçıncı tam dakikada {d} °C'den az olur?", "The temperature of a cup of tea after t minutes is modelled by T(t) = {A} + {B}/(t + 1) (°C). At which whole minute is it for the first time less than {d} °C above the temperature it approaches?", "Die Temperatur eines Tees nach t Minuten wird durch T(t) = {A} + {B}/(t + 1) (°C) beschrieben. Nach wie vielen ganzen Minuten liegt sie erstmals weniger als {d} °C über der Temperatur, der sie sich nähert?"],
      [["t sınırsız artarken T(t) → {A} °C", "As t increases without bound, T(t) → {A} °C", "Wächst t unbeschränkt, so gilt T(t) → {A} °C"], "{B}/(t + 1) < {d} ⇒ t + 1 > {=B/d:2} ⇒ t = {y}"],
      { figure: (u, f) => eksen(f, { x: [0, 20], y: [0, u.A + u.B + 8], ax: "t (min)", ay: "T (°C)", w: 290, h: 190, sol: 34 }).cerceve().fn((t) => u.A + u.B / (t + 1), 0, 20, "plot", 160).fn(() => u.A, 0, 20, "dash", 2).yt(u.A).yt(u.A + u.B).s }),
    K({ c: ar(3, 9), a: ar(2, 20), b: "c * c - a" }, "4 * a * c", ["2 * a * c", "4 * a", "a / c", "2 * c"], ["b >= 1", "a != c", TAM("a / c", 2)],
      ["lim<sub>x→{a}</sub> (x² − {=a*a}) / (√(x + {b}) − {c}) değeri kaçtır?", "What is lim<sub>x→{a}</sub> (x² − {=a*a}) / (√(x + {b}) − {c})?", "Welchen Wert hat lim<sub>x→{a}</sub> (x² − {=a*a}) / (√(x + {b}) − {c})?"],
      ["(x − {a})(x + {a})(√(x + {b}) + {c}) / (x − {a})", "{=2*a} · ({c} + {c}) = {y}"], { decimals: 2 }),
    K({ p: ar(2, 30), k: ar(1, 4) }, "4 * k * p", ["2 * k * p", "k * p", "4 * k", "8 * k * p"], ["p != 4", "k > 1 || p > 5"],
      ["f(x) = {if:k > 1|{k}|}(x² − {=p*p}) / |x − {p}| fonksiyonunun x = {p} noktasındaki sağdan limiti, soldan limitinden kaç fazladır?", "Let f(x) = {if:k > 1|{k}|}(x² − {=p*p}) / |x − {p}|. By how much is the right-hand limit at x = {p} greater than the left-hand limit?", "Es sei f(x) = {if:k > 1|{k}|}(x² − {=p*p}) / |x − {p}|. Um wie viel ist der rechtsseitige Grenzwert bei x = {p} größer als der linksseitige?"],
      [["x > {p}: f(x) = {if:k > 1|{k}|}(x + {p}) → {=2*k*p}", "x > {p}: f(x) = {if:k > 1|{k}|}(x + {p}) → {=2*k*p}", "x > {p}: f(x) = {if:k > 1|{k}|}(x + {p}) → {=2*k*p}"], "x < {p}: f(x) = −{if:k > 1|{k}|}(x + {p}) → −{=2*k*p}", "{=2*k*p} − (−{=2*k*p}) = {y}"]),
    K({ a: ar(2, 40), b: ar(3, 60) }, "a / 2", ["a", "2 * a", "b / 2", "a / 2 + b"], ["a % 2 == 0 || a < 20", "b != a", "b != 2 * a", "b != 4 * a"],
      ["x sınırsız artarken √(x² + {a}x + {b}) − x ifadesinin limiti kaçtır?", "What is the limit of √(x² + {a}x + {b}) − x as x increases without bound?", "Welchen Grenzwert hat √(x² + {a}x + {b}) − x, wenn x unbeschränkt wächst?"],
      [["Eşlenikle genişletilir: ({a}x + {b}) / (√(x² + {a}x + {b}) + x)", "Multiply by the conjugate: ({a}x + {b}) / (√(x² + {a}x + {b}) + x)", "Mit der konjugierten Summe erweitern: ({a}x + {b}) / (√(x² + {a}x + {b}) + x)"], ["Pay ve payda x'e bölünür: {a} / (1 + 1) = {y}", "Divide by x: {a} / (1 + 1) = {y}", "Durch x teilen: {a} / (1 + 1) = {y}"]], { decimals: 1 }),
  ]);

  // ---------- 4) açık uçlu ----------
  const eT = (t) => [t, t, t];
  yazili("yazili-mat-12-limit-uygulama", "mat-analiz", 12, 2, [
    { vars: { a: ar(10, 60), t: ar(5, 90), p: v(50, 60, 75, 80, 90) }, where: [TAM("100 * t / (t + a)", 1), TAM("p * a / (100 - p)", 0), "a != t", "a % 5 == 0"],
      text: ["Bir telefonun şarj yüzdesi, fişe takıldıktan t dakika sonra Q(t) = 100t / (t + {a}) ile modelleniyor.", "The charge of a phone, in percent, t minutes after plugging it in is modelled by Q(t) = 100t / (t + {a}).", "Der Ladestand eines Handys in Prozent, t Minuten nach dem Anstecken, wird durch Q(t) = 100t / (t + {a}) beschrieben."],
      figure: (u, f) => eksen(f, { x: [0, 5 * u.a], y: [0, 115], ax: "t (min)", ay: "Q (%)", w: 290, h: 180, sol: 36 }).cerceve().fn((t) => (100 * t) / (t + u.a), 0, 5 * u.a, "plot", 120).fn(() => 100, 0, 5 * u.a, "dash", 2).yt(100).s,
      parts: [M("%", "100 * t / (t + a)", 1, ["t = {t} için şarj yüzde kaçtır?", "What is the charge at t = {t}, in percent?", "Wie hoch ist der Ladestand bei t = {t}, in Prozent?"], eT("100 · {t} / ({t} + {a}) = {=100*t/(t+a)}")), M("min", "p * a / (100 - p)", 0, ["Şarj kaç dakika sonra yüzde {p} olur?", "After how many minutes is the charge {p} percent?", "Nach wie vielen Minuten beträgt der Ladestand {p} Prozent?"], eT("100t = {p}t + {=p*a} ⇒ t = {=p*a} / {=100-p} = {=p*a/(100-p)}")), M("%", "100", 0, ["t sınırsız artarken şarj yüzde kaça yaklaşır?", "Which percentage does the charge approach as t increases without bound?", "Welchem Prozentwert nähert sich der Ladestand, wenn t unbeschränkt wächst?"], eT("100 / (1 + {a}/t) → 100"))] },
    { vars: { F: v(20000, 22000, 24000, 25000, 28000, 30000), T: v(50, 60, 80, 100), r: v(20, 30, 40, 50), s: v(60, 70, 80, 90, 100), G: v(1000, 1500, 2000, 2500, 3000) }, where: ["s > r", "F + s * T + G > F + r * T"],
      text: ["Bir satış elemanı ayda x ürün satınca, x ≤ {T} ise {F} + {r}x TL, x > {T} ise {=F+G} + {s}x TL kazanıyor; kazancı f(x) olsun.", "A salesperson who sells x items a month earns f(x) = {F} + {r}x TL if x ≤ {T} and f(x) = {=F+G} + {s}x TL if x > {T}.", "Wer im Monat x Artikel verkauft, verdient f(x) = {F} + {r}x TL für x ≤ {T} und f(x) = {=F+G} + {s}x TL für x > {T}."],
      figure: (u, f) => { const a = u.F + u.r * u.T, b = u.F + u.G + u.s * u.T, y0 = u.F - 2500, E = eksen(f, { x: [0, 2 * u.T], y: [0, u.F + u.G + 2 * u.s * u.T - y0], ax: "x", ay: "f(x)", w: 280, h: 180, sol: 24 }).cerceve().fn((x) => u.F + u.r * x - y0, 0, u.T, "plot", 2).fn((x) => u.F + u.G + u.s * x - y0, u.T, 2 * u.T, "plot", 2).nk(u.T, a - y0).xt(u.T); E.s.add(f.line(E.X(u.T), E.Y(a - y0), E.X(u.T), E.Y(b - y0), "dash"), f.circle(E.X(u.T), E.Y(b - y0), 3.4, "obj"), f.circle(E.X(u.T), E.Y(b - y0), 3.4, "ln")); return E.s; },
      parts: [M("TL", "F + r * T", 0, ["lim<sub>x→{T}⁻</sub> f(x) kaç TL'dir?", "What is lim<sub>x→{T}⁻</sub> f(x), in TL?", "Wie groß ist lim<sub>x→{T}⁻</sub> f(x), in TL?"], eT("{F} + {r} · {T} = {=F+r*T} TL")), M("TL", "F + G + s * T", 0, ["lim<sub>x→{T}⁺</sub> f(x) kaç TL'dir?", "What is lim<sub>x→{T}⁺</sub> f(x), in TL?", "Wie groß ist lim<sub>x→{T}⁺</sub> f(x), in TL?"], eT("{=F+G} + {s} · {T} = {=F+G+s*T} TL")), M("TL", "G + (s - r) * T", 0, ["x = {T} noktasında grafikteki sıçrama kaç TL'dir?", "How big is the jump of the graph at x = {T}, in TL?", "Wie groß ist der Sprung des Graphen bei x = {T}, in TL?"], eT("{=F+G+s*T} − {=F+r*T} = {=G+(s-r)*T} TL"))] },
    { vars: { a: ar(5, 30), b: ar(10, 50), x: ar(2, 30), p: v(60, 70, 75, 80, 90) }, where: ["a < 0.58 * b", "a > 0.25 * b", TAM("(p * b - 100 * a) / (100 - p)", 0), TAM("100 * (a + x) / (b + x)", 1), "x != (p * b - 100 * a) / (100 - p)"],
      text: ["Bir basketbolcu {b} serbest atışın {a} tanesini sayıya çevirdi. Bundan sonraki x atışın hepsini sayıya çevirirse başarı yüzdesi f(x) = 100({a} + x) / ({b} + x) olur.", "A basketball player has scored {a} of {b} free throws. If the next x throws all score, the success rate in percent is f(x) = 100({a} + x) / ({b} + x).", "Im Basketball wurden {a} von {b} Freiwürfen getroffen. Sind die nächsten x Würfe alle Treffer, ist die Trefferquote in Prozent f(x) = 100({a} + x) / ({b} + x)."],
      figure: (u, f) => eksen(f, { x: [0, 5 * u.b], y: [0, 115], ax: "x", ay: "f(x)", w: 290, h: 180, sol: 36 }).cerceve().fn((x) => (100 * (u.a + x)) / (u.b + x), 0, 5 * u.b, "plot", 120).s,
      parts: [M("%", "100 * (a + x) / (b + x)", 1, ["f({x}) kaçtır?", "What is f({x})?", "Wie groß ist f({x})?"], eT("100 · {=a+x} / {=b+x} = {=100*(a+x)/(b+x)}")), M("", "(p * b - 100 * a) / (100 - p)", 0, ["Başarının yüzde {p} olması için x kaç olmalıdır?", "For which x is the success rate {p} percent?", "Für welches x beträgt die Trefferquote {p} Prozent?"], eT("{=100*a} + 100x = {=p*b} + {p}x ⇒ x = {=p*b-100*a} / {=100-p} = {=(p*b-100*a)/(100-p)}")), M("%", "100", 0, ["x sınırsız artarken f(x) kaça yaklaşır?", "Which value does f(x) approach as x increases without bound?", "Welchem Wert nähert sich f(x), wenn x unbeschränkt wächst?"], eT("100({a}/x + 1) / ({b}/x + 1) → 100"))] },
    { vars: { a: ar(4, 12), b: ar(1, 9), t: ar(5, 20), c: ar(3, 20) }, where: ["a > b + 1", "t != a", "t > b", "c + b != a", "c != a - b"],
      text: ["f(x) = (x² − {=a+b}x + {=a*b}) / (x − {a}) fonksiyonunun grafiği, şekildeki gibi bir noktası eksik olan bir doğrudur.", "The graph of f(x) = (x² − {=a+b}x + {=a*b}) / (x − {a}) is a line with one point missing, as shown.", "Der Graph von f(x) = (x² − {=a+b}x + {=a*b}) / (x − {a}) ist eine Gerade, der ein Punkt fehlt (siehe Abbildung)."],
      figure: (u, f) => { const E = eksen(f, { x: [-2, u.a + 4], y: [-u.b - 1, u.a - u.b + 4], w: 260, h: 200, sol: 20 }).cerceve().fn((x) => x - u.b, undefined, undefined, "plot", 2).xt(u.a), X = E.X(u.a), Y = E.Y(u.a - u.b); E.s.add(f.line(X, Y, X, E.Y(0), "dash"), f.circle(X, Y, 4, "obj"), f.circle(X, Y, 4, "ln")); return E.s; },
      parts: [M("", "a - b", 0, ["lim<sub>x→{a}</sub> f(x) kaçtır?", "What is lim<sub>x→{a}</sub> f(x)?", "Wie groß ist lim<sub>x→{a}</sub> f(x)?"], eT("f(x) = x − {b} (x ≠ {a}) ⇒ {a} − {b} = {=a-b}")), M("", "t - b", 0, ["f({t}) kaçtır?", "What is f({t})?", "Wie groß ist f({t})?"], eT("{t} − {b} = {=t-b}")), M("", "c + b", 0, ["f(x) = {c} denkleminin çözümü kaçtır?", "What is the solution of f(x) = {c}?", "Wie lautet die Lösung von f(x) = {c}?"], eT("x − {b} = {c} ⇒ x = {=c+b}"))] },
    { vars: { K: v(20, 30, 40, 50, 60, 80, 100, 150, 200), a: ar(3, 20) }, where: [],
      text: ["Bir videonun yayımlandıktan t gün sonraki toplam izlenmesi N(t) = {K}t² / (t² + {=a*a}) (bin) ile modelleniyor.", "The total number of views of a video t days after its release is modelled by N(t) = {K}t² / (t² + {=a*a}) (in thousands).", "Die Gesamtzahl der Aufrufe eines Videos t Tage nach der Veröffentlichung wird durch N(t) = {K}t² / (t² + {=a*a}) (in Tausend) beschrieben."],
      figure: (u, f) => eksen(f, { x: [0, 5 * u.a], y: [0, 1.15 * u.K], ax: "t", ay: "N", w: 290, h: 180, sol: 36 }).cerceve().fn((t) => (u.K * t * t) / (t * t + u.a * u.a), 0, 5 * u.a, "plot", 140).s,
      parts: [M("", "4 * K / 5", 0, ["t = {=2*a} için toplam izlenme kaç bindir?", "How many thousand views are there at t = {=2*a}?", "Wie viele Tausend Aufrufe gibt es bei t = {=2*a}?"], eT("{K} · {=4*a*a} / {=5*a*a} = {=4*K/5}")), M("", "K", 0, ["t sınırsız artarken toplam izlenme kaç bine yaklaşır?", "How many thousand views does the total approach as t increases without bound?", "Wie vielen Tausend Aufrufen nähert sich die Gesamtzahl, wenn t unbeschränkt wächst?"], eT("{K} / (1 + {=a*a}/t²) → {K}")), M("", "a", 0, ["Toplam izlenme kaçıncı günde bu değerin yarısına ulaşır?", "On which day does the total reach half of this value?", "An welchem Tag erreicht die Gesamtzahl die Hälfte dieses Werts?"], eT("t² / (t² + {=a*a}) = 1/2 ⇒ t² = {=a*a} ⇒ t = {a}"))] },
  ]);
})();
