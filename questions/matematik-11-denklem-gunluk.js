// MATEMATİK · 11. sınıf ikinci derece denklemler: kökler, eşitsizlik, sayma ve alan problemleri, köklü denklem, açık uçlu modeller (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-denklem-gunluk.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  kalip("mat-11-denklem-gunluk-kolay", "mat-cebir", 11, 1, [
    K({ a: ar(2, 12), b: ar(3, 20) }, "b", ["a", "a + b", "a * b", "b - a"], ["a < b", "b != 2 * a"],
      ["x² − {=a+b}x + {=a*b} = 0 denkleminin büyük kökü kaçtır?", "What is the larger solution of x² − {=a+b}x + {=a*b} = 0?", "Wie lautet die größere Lösung von x² − {=a+b}x + {=a*b} = 0?"],
      ["(x − {a})(x − {b}) = 0", "x = {a}  ∨  x = {b}"]),
    K({ a: ar(2, 6), b: ar(9, 40), c: ar(4, 60) }, "c / a", ["b / a", "c", "a * c", "b / c"], ["b * b > 4 * a * c", TAM("c / a", 1), TAM("b / a", 2), TAM("b / c", 2), "b != c"],
      ["{a}x² − {b}x + {c} = 0 denkleminin köklerinin çarpımı kaçtır?", "What is the product of the solutions of {a}x² − {b}x + {c} = 0?", "Wie groß ist das Produkt der Lösungen von {a}x² − {b}x + {c} = 0?"],
      [["Baş katsayıya bölünür: x² − … + {c}/{a} = (x − x₁)(x − x₂)", "Divide by the leading coefficient: x² − … + {c}/{a} = (x − x₁)(x − x₂)", "Durch den Leitkoeffizienten teilen: x² − … + {c}/{a} = (x − x₁)(x − x₂)"], "x₁ · x₂ = {c} / {a} = {y}"], { decimals: 2 }),
    K({ w: ar(4, 25), g: ar(2, 15) }, "w", ["w + g", "g", "2 * w + g", "w * (w + g) / g"], ["w != g", TAM("w * (w + g) / g", 1)],
      ["Dikdörtgen biçimli bir halının boyu eninden {g} dm uzundur. Halının alanı {=w*(w+g)} dm² ise eni kaç dm'dir?", "A rectangular carpet is {g} dm longer than it is wide. Its area is {=w*(w+g)} dm². How wide is it, in dm?", "Ein rechteckiger Teppich ist {g} dm länger als breit. Seine Fläche ist {=w*(w+g)} dm². Wie breit ist er, in dm?"],
      ["x(x + {g}) = {=w*(w+g)}", "(x − {w})(x + {=w+g}) = 0", "x > 0 ⇒ x = {y} dm"],
      { unit: "dm", decimals: 1, figure: (u, f) => { const s = f.svg(270, 150); s.add(f.rect(46, 14, 190, 104, "liq"), f.rect(46, 14, 190, 104, "ln thick"), f.rect(56, 24, 170, 84, "thin"), f.text(141, 134, `x + ${u.g}`, { size: 13 }), f.text(32, 66, "x", { size: 13 })); return s; } }),
    K({ b: ar(3, 15), c: ar(1, 30) }, "b * b - 4 * c", ["b * b + 4 * c", "b * b - c", "b * b - 3 * c", "b * b - 2 * c"], ["b * b - 4 * c > 0"],
      ["x² + {b}x + {c} = 0 denkleminin diskriminantı (Δ) kaçtır?", "What is the discriminant (Δ) of x² + {b}x + {c} = 0?", "Wie groß ist die Diskriminante (Δ) von x² + {b}x + {c} = 0?"],
      ["Δ = b² − 4ac = {b}² − 4 · {c} = {y}"]),
    K({ p: ar(2, 12), q: ar(2, 20) }, "q", ["p + q", "p * q - p", "p * q", "p"], ["p != q", "q > 2"],
      ["Köklerinden biri {p} olan x² − mx + {=p*q} = 0 denkleminin öbür kökü kaçtır?", "One solution of x² − mx + {=p*q} = 0 is {p}. What is the other one?", "Eine Lösung von x² − mx + {=p*q} = 0 ist {p}. Wie lautet die andere?"],
      [["Köklerin çarpımı {=p*q}: {p} · x = {=p*q}", "The product of the solutions is {=p*q}: {p} · x = {=p*q}", "Das Produkt der Lösungen ist {=p*q}: {p} · x = {=p*q}"], "x = {y}"]),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-denklem-gunluk-orta", "mat-cebir", 11, 2, [
    K({ S: ar(7, 30), P: ar(2, 60) }, "S / P", ["P / S", "1 / S", "1 / P", "(S + P) / P"], ["S * S > 4 * P", "S != P", "gcd(S, P) > 1 || P < 14", "S % P != 0"],
      ["x² − {S}x + {P} = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre 1/x₁ + 1/x₂ kaçtır?", "The solutions of x² − {S}x + {P} = 0 are x₁ and x₂. What is 1/x₁ + 1/x₂?", "Die Lösungen von x² − {S}x + {P} = 0 sind x₁ und x₂. Wie groß ist 1/x₁ + 1/x₂?"],
      ["1/x₁ + 1/x₂ = (x₁ + x₂) / (x₁x₂)", "= {S}/{P} = {=S/P:k}"], { kesir: true, decimals: 6 }),
    K({ n: ar(7, 40) }, "n", ["n - 1", "n * (n - 1) / 4", "2 * n", "n + 2"], [TAM("n * (n - 1) / 4", 1), "n <= 24"],
      ["Bir satranç turnuvasında herkes herkesle birer maç yapıyor ve toplam {=n*(n-1)/2} maç oynanıyor. Turnuvaya kaç kişi katılmıştır?", "In a chess tournament everyone plays everyone else once; {=n*(n-1)/2} games are played in total. How many players are there?", "In einem Schachturnier spielt jeder einmal gegen jeden; insgesamt gibt es {=n*(n-1)/2} Partien. Wie viele Personen nehmen teil?"],
      ["x(x − 1) / 2 = {=n*(n-1)/2}", "x² − x − {=n*(n-1)} = 0 ⇒ (x − {n})(x + {=n-1}) = 0", "x = {y}"], { decimals: 1 }),
    K({ p: ar(1, 6), q: ar(2, 9) }, "p + q", ["q - p", "p * q", "q", "2 * q"], ["q > p + 1", "p * q != p + q"],
      ["Şekildeki y = x² parabolü ile y = {if:q - p > 1|{=q-p}|}x + {=p*q} doğrusu A ve B noktalarında kesişiyor. A ve B'nin apsisleri arasındaki fark kaçtır?", "The parabola y = x² and the line y = {if:q - p > 1|{=q-p}|}x + {=p*q} in the figure meet at A and B. What is the difference of the x-coordinates of A and B?", "Die Parabel y = x² und die Gerade y = {if:q - p > 1|{=q-p}|}x + {=p*q} in der Abbildung schneiden sich in A und B. Wie groß ist der Unterschied der x-Koordinaten von A und B?"],
      ["x² − {if:q - p > 1|{=q-p}|}x − {=p*q} = 0", "(x + {p})(x − {q}) = 0 ⇒ x = −{p}, x = {q}", "{q} − (−{p}) = {y}"],
      { figure: (u, f) => { const m = u.q * u.q, E = eksen(f, { x: [-u.p - 0.22 * (u.p + u.q), u.q * 1.12], y: [-0.06 * m, 1.18 * m], w: 270, h: 200, sol: 20 }).cerceve().fn((x) => x * x, undefined, undefined, "plot", 160).fn((x) => (u.q - u.p) * x + u.p * u.q, undefined, undefined, "acc", 80).nk(-u.p, u.p * u.p).nk(u.q, m); E.s.add(f.text(E.X(-u.p) - 11, E.Y(u.p * u.p) - 8, "A", { size: 13, cls: "b", halo: true }), f.text(E.X(u.q) - 13, E.Y(m) - 5, "B", { size: 13, cls: "b", halo: true })); return E.s; } }),
    K({ a: ar(2, 20), b: ar(6, 40) }, "b - a - 1", ["b - a", "b - a + 1", "a + b - 1", "b - 1"], ["b - a >= 5", "b - a <= 22"],
      ["x² − {=a+b}x + {=a*b} < 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy x² − {=a+b}x + {=a*b} < 0?", "Wie viele ganze Zahlen erfüllen x² − {=a+b}x + {=a*b} < 0?"],
      ["(x − {a})(x − {b}) < 0 ⇒ {a} < x < {b}", "{b} − {a} − 1 = {y}"]),
    K({ n: ar(5, 40), k: ar(2, 6) }, "n + k", ["n", "2 * n + k", "n + 2 * k", "n * k"], ["k % 2 == 0 || n < 25", "n * k != n + k"],
      ["İki doğal sayının farkı {k}, çarpımı {=n*(n+k)} ise büyük sayı kaçtır?", "Two natural numbers differ by {k} and have the product {=n*(n+k)}. What is the larger number?", "Zwei natürliche Zahlen unterscheiden sich um {k} und haben das Produkt {=n*(n+k)}. Wie heißt die größere?"],
      ["x(x − {k}) = {=n*(n+k)}", "(x − {=n+k})(x + {n}) = 0", "x = {y}"]),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-denklem-gunluk-zor", "mat-cebir", 11, 3, [
    K({ k: ar(2, 5), u: ar(2, 15), w: ar(8, 40), P: v(20, 25, 30, 40, 50, 60, 80), A: "k * (P + u + w)" }, "u", ["w", "(u + w) / 2", "u + w", "k * u"], ["w > 1.5 * u", "u + w <= 0.8 * P", TAM("(u + w) / 2", 1), "A >= 60"],
      ["Bir sinemada bilet {P} TL iken {A} bilet satılıyor; fiyattaki her 1 TL'lik artış satışı {k} bilet azaltıyor. Gelirin {=(P+u)*(A-k*u)} TL olması için bilete en az kaç TL zam yapılmalıdır?", "A cinema sells {A} tickets at {P} TL each; every increase of 1 TL reduces sales by {k} tickets. What is the smallest increase, in TL, that gives a revenue of {=(P+u)*(A-k*u)} TL?", "Ein Kino verkauft {A} Karten zu je {P} TL; jede Erhöhung um 1 TL senkt den Verkauf um {k} Karten. Bei welcher kleinsten Erhöhung, in TL, betragen die Einnahmen {=(P+u)*(A-k*u)} TL?"],
      ["({P} + x)({A} − {k}x) = {=(P+u)*(A-k*u)}", "x² − {=u+w}x + {=u*w} = 0 ⇒ x = {u}  ∨  x = {w}", ["En küçük zam: {y} TL", "Smallest increase: {y} TL", "Kleinste Erhöhung: {y} TL"]], { unit: "TL", decimals: 1 }),
    K({ S: ar(5, 20), P: ar(2, 50), k: ar(2, 6) }, "P + k * S + k * k", ["P + k", "P + k * S", "P + k * k", "k * k * P"], ["S * S > 4 * P", "k * S > k * k"],
      ["x² − {S}x + {P} = 0 denkleminin kökleri a ve b'dir. Kökleri a + {k} ve b + {k} olan x² − mx + n = 0 denkleminde n kaçtır?", "The solutions of x² − {S}x + {P} = 0 are a and b. The equation x² − mx + n = 0 has the solutions a + {k} and b + {k}. What is n?", "Die Lösungen von x² − {S}x + {P} = 0 sind a und b. Die Gleichung x² − mx + n = 0 hat die Lösungen a + {k} und b + {k}. Wie groß ist n?"],
      ["a + b = {S},  ab = {P}", "n = (a + {k})(b + {k}) = ab + {k}(a + b) + {=k*k}", "{P} + {=k*S} + {=k*k} = {y}"]),
    K({ t: ar(3, 12), b: ar(1, 30), a: "t * t - t - b" }, "t + b", ["b - t + 1", "t", "b", "t * t"], ["a >= 1", "b - t + 1 > 0"],
      ["x − √(x + {a}) = {b} denkleminin gerçek sayılardaki çözümü kaçtır?", "What is the real solution of x − √(x + {a}) = {b}?", "Wie lautet die reelle Lösung von x − √(x + {a}) = {b}?"],
      ["√(x + {a}) = x − {b} = t ⇒ t² − t − {=a+b} = 0", "(t − {t})(t + {=t-1}) = 0,  t ≥ 0 ⇒ t = {t}", "x = {b} + {t} = {y}"]),
    K({ i: ar(1, 20), n: "pick(i, 12, 16, 18, 24, 30, 36, 40, 42, 48, 60, 64, 72, 80, 84, 90, 96, 100, 108, 120, 144)", d: "pick(i, 3, 3, 3, 4, 4, 5, 4, 4, 5, 6, 4, 6, 5, 6, 6, 6, 5, 6, 8, 8)" }, "d", ["2 * d", "d + 1", "d - 1", "n / d + d"], [TAM("n / d + d", 1)],
      ["x² − mx + {n} = 0 denkleminin iki kökü de pozitif tam sayıdır. m kaç farklı değer alabilir?", "Both solutions of x² − mx + {n} = 0 are positive integers. How many different values can m have?", "Beide Lösungen von x² − mx + {n} = 0 sind positive ganze Zahlen. Wie viele verschiedene Werte kann m haben?"],
      [["Kökler x₁ · x₂ = {n} koşulunu sağlayan pozitif tam sayı çiftleridir.", "The solutions are pairs of positive integers with x₁ · x₂ = {n}.", "Die Lösungen sind Paare positiver ganzer Zahlen mit x₁ · x₂ = {n}."], ["{n} sayısı {y} farklı biçimde iki çarpana ayrılır; her biri ayrı bir m = x₁ + x₂ verir.", "There are {y} ways to write {n} as such a product; each gives a different m = x₁ + x₂.", "Es gibt {y} solche Zerlegungen von {n}; jede liefert ein anderes m = x₁ + x₂."]], { decimals: 1 }),
    K({ a: ar(2, 20), b: ar(3, 25) }, "b", ["a", "a + b", "(a + b) / 2", "b - a"], ["a < b", "b < 3 * a", "b != 2 * a", TAM("(a + b) / 2", 1)],
      ["{=4*(a+b)} cm uzunluğundaki bir tel ikiye kesiliyor ve her parçadan bir kare yapılıyor. Karelerin alanları toplamı {=a*a+b*b} cm² olduğuna göre büyük karenin kenarı kaç cm'dir?", "A wire {=4*(a+b)} cm long is cut into two pieces, and each piece is bent into a square. The areas of the squares add up to {=a*a+b*b} cm². How long is the side of the larger square, in cm?", "Ein {=4*(a+b)} cm langer Draht wird in zwei Stücke geschnitten; aus jedem wird ein Quadrat gebogen. Die Flächen der Quadrate ergeben zusammen {=a*a+b*b} cm². Wie lang ist die Seite des größeren Quadrats, in cm?"],
      ["x + z = {=a+b},  x² + z² = {=a*a+b*b}", "x² + ({=a+b} − x)² = {=a*a+b*b} ⇒ x² − {=a+b}x + {=a*b} = 0", "x = {a}  ∨  x = {b}"],
      { unit: "cm", decimals: 1, figure: (u, f) => { const k = 88 / u.b, s = f.svg(240, 150), a = u.a * k; s.add(f.line(20, 18, 220, 18, "ln thick"), f.line(20 + (200 * u.a) / (u.a + u.b), 10, 20 + (200 * u.a) / (u.a + u.b), 26, "acc"), f.rect(30, 138 - a, a, a, "liq"), f.rect(30, 138 - a, a, a, "ln thick"), f.rect(130, 50, 88, 88, "liq"), f.rect(130, 50, 88, 88, "ln thick")); return s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  const eT = (t) => [t, t, t];
  yazili("yazili-mat-11-denklem-gunluk", "mat-cebir", 11, 2, [
    { vars: { L: ar(12, 60), k: v(4, 5, 8, 10, 12, 16, 20), x: ar(2, 15) }, where: ["L % 4 == 0", "x < L / 2", TAM("L * L / (4 * k)", 1), TAM("x * (L - x) / k", 1), "L * L / (4 * k) <= 0.6 * L", "L * L / (4 * k) >= 4"],
      text: ["Bir köprü kemerinin şekli, y = x({L} − x) / {k} parabolüdür (birim: m); x ekseni yer düzeyidir.", "The arch of a bridge has the shape of the parabola y = x({L} − x) / {k} (units: m); the x-axis is ground level.", "Ein Brückenbogen hat die Form der Parabel y = x({L} − x) / {k} (Einheit: m); die x-Achse ist die Bodenhöhe."],
      figure: (u, f) => { const g = (x) => (x * (u.L - x)) / u.k, m = g(u.L / 2); return eksen(f, { x: [0, 1.08 * u.L], y: [0, 1.25 * m], w: 290, h: 160, sol: 20 }).cerceve().fn(g, 0, u.L, "plot", 120).s; },
      parts: [M("m", "L", 0, ["Kemerin yerdeki açıklığı kaç m'dir?", "How wide is the arch at ground level, in m?", "Wie breit ist der Bogen am Boden, in m?"], eT("x({L} − x) = 0 ⇒ x = 0, x = {L};  {L} m")), M("m", "L * L / (4 * k)", 1, ["Kemerin en yüksek noktası yerden kaç m yukarıdadır?", "How high is the highest point of the arch, in m?", "Wie hoch ist der höchste Punkt des Bogens, in m?"], eT("x = {=L/2} ⇒ y = {=L/2} · {=L/2} / {k} = {=L*L/(4*k)} m")), M("m", "L - 2 * x", 0, ["Kemer, {=x*(L-x)/k} m yükseklikte kaç m genişliktedir?", "How wide is the arch at a height of {=x*(L-x)/k} m, in m?", "Wie breit ist der Bogen in {=x*(L-x)/k} m Höhe, in m?"], eT("x² − {L}x + {=x*(L-x)} = 0 ⇒ x = {x}, x = {=L-x};  {=L-2*x} m"))] },
    { vars: { n: ar(5, 14), m: ar(8, 20) }, where: ["m != n", "m <= 20"],
      text: ["Dışbükey bir çokgenin her köşesi, komşu olmadığı bütün köşelerle birleştirilerek köşegenleri çiziliyor. Şekilde bir altıgen görülüyor.", "All diagonals of a convex polygon are drawn by joining each vertex to all vertices that are not next to it. The figure shows a hexagon.", "In einem konvexen Vieleck werden alle Diagonalen gezeichnet: jede Ecke wird mit allen nicht benachbarten Ecken verbunden. Die Abbildung zeigt ein Sechseck."],
      figure: (u, f) => { const s = f.svg(200, 180), P = Array.from({ length: 6 }, (_, i) => [100 + 78 * Math.cos((Math.PI * i) / 3), 90 - 78 * Math.sin((Math.PI * i) / 3)]); for (let i = 0; i < 6; i++) for (let j = i + 2; j < 6; j++) if (!(i === 0 && j === 5)) s.add(f.line(...P[i], ...P[j], "acc")); s.add(f.poly(P, "ln thick")); return s; },
      parts: [M("", "n * (n - 3) / 2", 0, ["Köşe sayısı {n} ise kaç köşegen vardır?", "How many diagonals does a polygon with {n} vertices have?", "Wie viele Diagonalen hat ein Vieleck mit {n} Ecken?"], eT("{n} · ({n} − 3) / 2 = {=n*(n-3)/2}")), M("", "m", 0, ["Köşegen sayısı {=m*(m-3)/2} ise köşe sayısı kaçtır?", "How many vertices are there if there are {=m*(m-3)/2} diagonals?", "Wie viele Ecken hat das Vieleck bei {=m*(m-3)/2} Diagonalen?"], eT("x² − 3x − {=m*(m-3)} = 0 ⇒ (x − {m})(x + {=m-3}) = 0 ⇒ x = {m}")), M("", "5", 0, ["Hangi çokgende köşegen sayısı köşe sayısına eşittir? Köşe sayısını yazınız.", "In which polygon is the number of diagonals equal to the number of vertices? Give the number of vertices.", "In welchem Vieleck gibt es gleich viele Diagonalen wie Ecken? Gib die Eckenzahl an."], eT("x(x − 3) / 2 = x ⇒ x − 3 = 2 ⇒ x = 5"))] },
    { vars: { a: ar(2, 6), b: ar(3, 12) }, where: ["a != b"],
      text: ["Bir otomobilin kuru yolda durma mesafesi yaklaşık D(v) = 3v/10 + v²/100 (m) ile bulunuyor; v, hızın km/sa cinsinden değeridir.", "The stopping distance of a car on a dry road is roughly D(v) = 3v/10 + v²/100 (in m), where v is the speed in km/h.", "Der Anhalteweg eines Autos auf trockener Straße beträgt ungefähr D(v) = 3v/10 + v²/100 (in m); v ist die Geschwindigkeit in km/h."],
      figure: (u, f) => eksen(f, { x: [0, 140], y: [0, 250], ax: "v (km/h)", ay: "D (m)", w: 290, h: 180, sol: 36 }).cerceve().fn((x) => 0.3 * x + (x * x) / 100, 0, 140, "plot", 100).xt(50).xt(100).yt(100).yt(200).s,
      parts: [M("m", "3 * a + a * a", 0, ["Hız {=10*a} km/sa iken durma mesafesi kaç m'dir?", "What is the stopping distance at {=10*a} km/h, in m?", "Wie lang ist der Anhalteweg bei {=10*a} km/h, in m?"], eT("3 · {=10*a}/10 + {=10*a}²/100 = {=3*a} + {=a*a} = {=3*a+a*a} m")), M("km/h", "10 * b", 0, ["Durma mesafesi {=3*b+b*b} m ise hız kaç km/sa'tir?", "What is the speed if the stopping distance is {=3*b+b*b} m, in km/h?", "Wie schnell fährt das Auto, wenn der Anhalteweg {=3*b+b*b} m beträgt, in km/h?"], eT("v² + 30v − {=100*(3*b+b*b)} = 0 ⇒ (v − {=10*b})(v + {=10*b+30}) = 0 ⇒ v = {=10*b} km/h")), M("m", "3 * a + 3 * a * a", 0, ["Hız {=10*a} km/sa yerine {=20*a} km/sa olursa durma mesafesi kaç m uzar?", "By how many m does the distance grow if the speed is {=20*a} km/h instead of {=10*a} km/h?", "Um wie viele m wächst der Weg, wenn das Auto {=20*a} km/h statt {=10*a} km/h fährt?"], eT("({=6*a} + {=4*a*a}) − {=3*a+a*a} = {=3*a+3*a*a} m"))] },
    { vars: { c: ar(3, 12), x: ar(6, 30), t: ar(8, 30) }, where: ["x > 1.4 * c", "t > 1.4 * c", "x != t"],
      text: ["Kenarı x m olan kare biçimli bir arsanın bir köşesinden, kenarı {c} m olan kare biçimli bir parça yola veriliyor. Şekilde arsanın kalan bölümü boyalıdır.", "A square piece with side {c} m is cut from one corner of a square plot with side x m for a road. The remaining part is shaded in the figure.", "Von einem quadratischen Grundstück der Seite x m wird an einer Ecke ein Quadrat der Seite {c} m für eine Straße abgetrennt. Der Rest ist in der Abbildung gefärbt."],
      figure: (u, f) => { const s = f.svg(230, 176), a = 134, c = 48, x = 44, y = 14, P = [[x, y], [x + a - c, y], [x + a - c, y + c], [x + a, y + c], [x + a, y + a], [x, y + a]]; s.add(f.poly(P, "liq"), f.poly(P, "ln thick"), f.polyline([[x + a - c, y], [x + a, y], [x + a, y + c]], "dash"), f.text(x + a / 2, y + a + 14, "x", { size: 13 }), f.text(x - 13, y + a / 2, "x", { size: 13 }), f.text(x + a + 9, y + c / 2, `${u.c} m`, { size: 12, a: "start" })); return s; },
      parts: [M("m²", "t * t - c * c", 0, ["x = {t} için kalan bölümün alanı kaç m²'dir?", "What is the area of the remaining part for x = {t}, in m²?", "Wie groß ist der Rest für x = {t}, in m²?"], eT("{t}² − {c}² = {=t*t-c*c} m²")), M("m", "x", 0, ["Kalan bölümün alanı {=x*x-c*c} m² ise x kaç m'dir?", "What is x if the remaining part has an area of {=x*x-c*c} m², in m?", "Wie groß ist x, wenn der Rest {=x*x-c*c} m² groß ist, in m?"], eT("x² − {=c*c} = {=x*x-c*c} ⇒ x² = {=x*x} ⇒ x = {x} m")), M("m", "4 * t", 0, ["x = {t} için kalan bölümün çevresi kaç m'dir?", "What is the perimeter of the remaining part for x = {t}, in m?", "Wie groß ist der Umfang des Rests für x = {t}, in m?"], ["Kesilen köşe çevreyi değiştirmez: 4 · {t} = {=4*t} m", "Cutting the corner does not change the perimeter: 4 · {t} = {=4*t} m", "Die abgetrennte Ecke ändert den Umfang nicht: 4 · {t} = {=4*t} m"])] },
    { vars: { a: ar(2, 12), b: ar(3, 20), g: ar(1, 9) }, where: ["b > a", "a + b > 8"],
      text: ["Bir öğretmen tahtaya x² − {=a+b}x + {=a*b} = 0 denklemini yazıyor; denklemin kökleri x₁ ve x₂ olsun.", "A teacher writes the equation x² − {=a+b}x + {=a*b} = 0 on the board; let its solutions be x₁ and x₂.", "An der Tafel steht die Gleichung x² − {=a+b}x + {=a*b} = 0; ihre Lösungen seien x₁ und x₂."],
      parts: [M("", "a * a + b * b", 0, ["x₁² + x₂² kaçtır?", "What is x₁² + x₂²?", "Wie groß ist x₁² + x₂²?"], eT("{=a+b}² − 2 · {=a*b} = {=a*a+b*b}")), M("", "b - a", 0, ["|x₁ − x₂| kaçtır?", "What is |x₁ − x₂|?", "Wie groß ist |x₁ − x₂|?"], eT("√({=a+b}² − 4 · {=a*b}) = √{=(b-a)*(b-a)} = {=b-a}")), M("", "(a + g) * (b + g)", 0, ["(x₁ + {g})(x₂ + {g}) kaçtır?", "What is (x₁ + {g})(x₂ + {g})?", "Wie groß ist (x₁ + {g})(x₂ + {g})?"], eT("{=a*b} + {=g*(a+b)} + {=g*g} = {=(a+g)*(b+g)}"))] },
  ]);
})();
