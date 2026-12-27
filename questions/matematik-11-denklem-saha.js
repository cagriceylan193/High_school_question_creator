// MATEMATİK · 11. sınıf ikinci derece denklem ve eşitsizlikler: kök koşulları, işaret, kısıtlı çözüm, rasyonel eşitsizlik, köklü denklem, altın oran, açık uçlu saha problemleri (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-denklem-saha.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  // ---------- 1) kolay ----------
  kalip("mat-11-denklem-saha-kolay", "mat-cebir", 11, 1, [
    K({ p: ar(3, 18) }, "p * p", ["2 * p", "4 * p * p", "p * p / 2", "2 * p * p"], ["p >= 3"],
      ["x² − {=2*p}x + m = 0 denkleminin birbirine eşit iki gerçek kökü olduğuna göre m kaçtır?", "The equation x² − {=2*p}x + m = 0 has two equal real roots. What is m?", "Die Gleichung x² − {=2*p}x + m = 0 hat zwei gleiche reelle Lösungen. Wie groß ist m?"],
      ["Δ = {=2*p}² − 4m = 0", "m = {=4*p*p} / 4 = {y}"], { decimals: 1 }),
    K({ a: ar(2, 14), k: ar(2, 9) }, "2 * a", ["a", "a * a", "2 * a * k", "k * a * a"], ["a != k", "k != 2 * a"],
      ["{k}x² − {=k*a*a} = 0 denkleminin kökleri arasındaki fark (büyük − küçük) kaçtır?", "What is the difference (larger − smaller) of the roots of {k}x² − {=k*a*a} = 0?", "Wie groß ist die Differenz (größere − kleinere) der Lösungen von {k}x² − {=k*a*a} = 0?"],
      ["x² = {=a*a} ⇒ x = ±{a}", "{a} − (−{a}) = {y}"], {}),
    K({ p: ar(2, 15), q: ar(2, 15) }, "p + q", ["p * q", "abs(p - q)", "p + q + p * q", "2 * (p + q)"], ["p < q", "q - p > 1"],
      ["Kökleri {p} ve {q} olan x² − bx + c = 0 denkleminde b kaçtır?", "The equation x² − bx + c = 0 has the roots {p} and {q}. What is b?", "Die Gleichung x² − bx + c = 0 hat die Lösungen {p} und {q}. Wie groß ist b?"],
      ["(x − {p})(x − {q}) = x² − ({p} + {q})x + {=p*q}", "b = {y}"], {}),
    K({ n: ar(4, 20) }, "n", ["n * n", "n * (n + 1)", "2 * n + 1", "n * (n + 1) / 2"], ["n >= 4"],
      ["Karesi, kendisinden {=n*(n-1)} fazla olan pozitif sayı kaçtır?", "Which positive number is {=n*(n-1)} less than its square?", "Welche positive Zahl ist um {=n*(n-1)} kleiner als ihr Quadrat?"],
      ["x² − x − {=n*(n-1)} = 0", "(x − {n})(x + {=n-1}) = 0 ⇒ x = {y}"], {}),
    K({ a: ar(1, 8), d: ar(2, 9) }, "d - 1", ["d", "d + 1", "2 * a + d", "a + d - 1"], ["d >= 3"],
      ["Şekilde y = f(x) parabolü verilmiştir. f(x) < 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The figure shows the parabola y = f(x). How many integers satisfy f(x) < 0?", "Die Abbildung zeigt die Parabel y = f(x). Wie viele ganze Zahlen erfüllen f(x) < 0?"],
      [["f(x) < 0: grafik x ekseninin altındadır ⇒ {a} < x < {=a+d}", "f(x) < 0: the graph lies below the x-axis ⇒ {a} < x < {=a+d}", "f(x) < 0: der Graph liegt unter der x-Achse ⇒ {a} < x < {=a+d}"], "{=a+d} − {a} − 1 = {y}"],
      { figure: (u, f) => { const b = u.a + u.d, g = (x) => (x - u.a) * (x - b), t = (u.d * u.d) / 4; return eksen(f, { x: [0, b + u.d * 0.35], y: [-1.25 * t, 1.5 * t], w: 270, h: 200, sol: 24 }).cerceve().fn(g).xt(u.a, undefined, 14, -8).xt(b, undefined, 14, 10).s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-denklem-saha-orta", "mat-cebir", 11, 2, [
    K({ p: ar(2, 9), a: ar(2, 6) }, "a * p * p - 1", ["p * p - 1", "4 * a * p * p - 1", "2 * a * p", "a * p - 1"], [],
      ["{a}x² − {=2*a*p}x + m = 0 denkleminin iki farklı gerçek kökü olduğuna göre m tam sayısı en çok kaç olabilir?", "The equation {a}x² − {=2*a*p}x + m = 0 has two different real roots. What is the largest possible integer m?", "Die Gleichung {a}x² − {=2*a*p}x + m = 0 hat zwei verschiedene reelle Lösungen. Wie groß kann die ganze Zahl m höchstens sein?"],
      ["Δ = {=4*a*a*p*p} − {=4*a}m > 0 ⇒ m < {=a*p*p}", "m = {y}"], {}),
    K({ a: ar(1, 9), d: ar(3, 12) }, "d", ["d + 1", "d - 1", "a + d", "2 * a + d"], ["a > 1"],
      ["(x − {a}) / (x − {=a+d}) ≤ 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy (x − {a}) / (x − {=a+d}) ≤ 0?", "Wie viele ganze Zahlen erfüllen (x − {a}) / (x − {=a+d}) ≤ 0?"],
      [["İşaret tablosu: {a} ≤ x < {=a+d} (payda sıfır olamaz)", "Sign chart: {a} ≤ x < {=a+d} (the denominator must not be zero)", "Vorzeichentabelle: {a} ≤ x < {=a+d} (der Nenner darf nicht null sein)"], "{=a+d} − {a} = {y}"], {}),
    K({ p: ar(1, 7), q: ar(3, 12) }, "2 * q", ["q", "p + q", "q * q", "2 * (q - p)"], ["p < q", "q - p > 1"],
      ["x⁴ − {=p*p+q*q}x² + {=p*p*q*q} = 0 denkleminin en büyük kökü ile en küçük kökü arasındaki fark kaçtır?", "What is the difference between the largest and the smallest root of x⁴ − {=p*p+q*q}x² + {=p*p*q*q} = 0?", "Wie groß ist die Differenz zwischen der größten und der kleinsten Lösung von x⁴ − {=p*p+q*q}x² + {=p*p*q*q} = 0?"],
      ["t = x²: t² − {=p*p+q*q}t + {=p*p*q*q} = 0 ⇒ t = {=p*p}, t = {=q*q}", "x = ±{p}, x = ±{q}", "{q} − (−{q}) = {y}"], {}),
    K({ w: ar(6, 40), h: ar(4, 30) }, "2 * (w + h)", ["w + h", "w * h", "4 * (w + h)", "2 * sqrt(w * w + h * h)"], ["w > h", "sqrt(w * w + h * h) % 1 == 0"],
      ["Köşegeni {=sqrt(w*w+h*h)} cm, alanı {=w*h} cm² olan dikdörtgenin çevresi kaç cm'dir?", "A rectangle has a diagonal of {=sqrt(w*w+h*h)} cm and an area of {=w*h} cm². What is its perimeter, in cm?", "Ein Rechteck hat die Diagonale {=sqrt(w*w+h*h)} cm und die Fläche {=w*h} cm². Wie groß ist sein Umfang, in cm?"],
      ["(a + b)² = a² + b² + 2ab = {=w*w+h*h} + {=2*w*h} = {=(w+h)*(w+h)}", "a + b = {=w+h} ⇒ 2(a + b) = {y} cm"],
      { unit: "cm", figure: (u, f) => { const k = Math.min(220 / u.w, 140 / u.h), W = u.w * k, H = u.h * k, s = f.svg(W + 40, H + 36), x = 20, y = 14; s.add(f.rect(x, y, W, H, "liq"), f.rect(x, y, W, H, "ln thick"), f.line(x, y + H, x + W, y, "acc"), f.text(x + W / 2, y + H / 2 + 22, `${f.n(Math.round(Math.sqrt(u.w * u.w + u.h * u.h)))} cm`, { size: 13, cls: "b", halo: true })); return s; } }),
    K({ u: ar(3, 12), t: ar(1, 7) }, "u", ["u + t", "2 * u + t", "u + 2 * t", "u * t"], ["u != t"],
      ["Bir traktörün büyük tekerleğinin yarıçapı küçüğünkinden {t} dm fazladır. Dm cinsinden iki yarıçapın çarpımı {=u*(u+t)} olduğuna göre küçük tekerleğin yarıçapı kaç dm'dir?", "The radius of a tractor's large wheel is {t} dm more than that of the small wheel. In dm, the product of the two radii is {=u*(u+t)}. What is the radius of the small wheel, in dm?", "Der Radius des großen Rades eines Traktors ist um {t} dm größer als der des kleinen. In dm gemessen ist das Produkt der Radien {=u*(u+t)}. Wie groß ist der Radius des kleinen Rades, in dm?"],
      ["r(r + {t}) = {=u*(u+t)}", "(r − {u})(r + {=u+t}) = 0 ⇒ r = {y} dm"], { unit: "dm" }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-denklem-saha-zor", "mat-cebir", 11, 3, [
    K({ p: ar(2, 12), q: ar(1, 11) }, "p + q", ["p * q", "p * p + q * q", "2 * (p + q)", "p - q"], ["p > q + 1", "p * q > 2", "p + q <= 20"],
      ["x² − {=p*p+q*q}x + {=p*p*q*q} = 0 denkleminin kökleri a ve b'dir. √a + √b toplamı kaçtır?", "The roots of x² − {=p*p+q*q}x + {=p*p*q*q} = 0 are a and b. What is √a + √b?", "Die Lösungen von x² − {=p*p+q*q}x + {=p*p*q*q} = 0 sind a und b. Wie groß ist √a + √b?"],
      ["(√a + √b)² = a + b + 2√(ab)", "= {=p*p+q*q} + 2 · {=p*q} = {=(p+q)*(p+q)}", "√a + √b = {y}"], {}),
    K({ m: ar(4, 13), n: ar(2, 9) }, "m * m - 2 * n", ["m * m - n", "m * m + 2 * n", "m * m - n * n", "m * m"], ["m * m > 4 * n", "m * m - n * n > 0"],
      ["x² − {m}x + {n} = 0 denkleminin kökü olan bir x sayısı için x² + {=n*n}/x² kaçtır?", "Let x be a root of x² − {m}x + {n} = 0. What is x² + {=n*n}/x²?", "Sei x eine Lösung von x² − {m}x + {n} = 0. Wie groß ist x² + {=n*n}/x²?"],
      ["x ≠ 0 ⇒ x + {n}/x = {m}", "(x + {n}/x)² = x² + {=2*n} + {=n*n}/x² = {=m*m}", "{=m*m} − {=2*n} = {y}"], {}),
    K({ c: ar(2, 40) }, "2 * ceil(sqrt(4 * c)) - 1", ["ceil(sqrt(4 * c)) - 1", "2 * ceil(sqrt(4 * c)) + 1", "2 * ceil(sqrt(c)) - 1", "4 * c - 1"], ["c >= 3"],
      ["Her x gerçek sayısı için x² + mx + {c} > 0 olduğuna göre m kaç farklı tam sayı değeri alabilir?", "The inequality x² + mx + {c} > 0 holds for every real x. How many integer values can m take?", "Die Ungleichung x² + mx + {c} > 0 gilt für jedes reelle x. Wie viele ganzzahlige Werte kann m annehmen?"],
      ["Δ = m² − {=4*c} < 0 ⇒ m² < {=4*c}", "−{=ceil(sqrt(4*c))-1} ≤ m ≤ {=ceil(sqrt(4*c))-1}", "2 · {=ceil(sqrt(4*c))-1} + 1 = {y}"], {}),
    K({ n: ar(8, 30), c: ar(2, 8), m: ar(2, 12) }, "n", ["n - c", "n + c", "(n * n - c * c) / n", "n + 2 * c"], ["(n * n - c * c) % m == 0", "2 * n % m == 0", "n > 2 * c", "2 * n / m <= 12", "(n * n - c * c) / m >= 6", TAM("(n * n - c * c) / n", 2)],
      ["Akıntı hızının {c} km/sa olduğu bir nehirde bir tekne {=(n*n-c*c)/m} km yukarı gidip aynı yoldan geri dönüyor. Yolculuk toplam {=2*n/m} saat sürdüğüne göre teknenin durgun sudaki hızı kaç km/sa'tir?", "On a river with a current of {c} km/h a boat goes {=(n*n-c*c)/m} km upstream and returns the same way. The whole trip takes {=2*n/m} h. What is the speed of the boat in still water, in km/h?", "Auf einem Fluss mit {c} km/h Strömung fährt ein Boot {=(n*n-c*c)/m} km stromaufwärts und denselben Weg zurück. Die ganze Fahrt dauert {=2*n/m} h. Wie schnell ist das Boot in ruhigem Wasser, in km/h?"],
      ["{=(n*n-c*c)/m}/(v − {c}) + {=(n*n-c*c)/m}/(v + {c}) = {=2*n/m}", "{=2*n/m}(v² − {=c*c}) = {=2*(n*n-c*c)/m}v ⇒ v = {y} km/h"], { unit: "km/h", decimals: 2 }),
    K({ a: ar(1, 6), d: ar(4, 16) }, "d * d * d / 8", ["d * d * d / 4", "d * d * d / 6", "d * d / 4", "d * d / 2"], ["d % 2 == 0", "d >= 4"],
      ["Şekilde y = x² − {=2*a+d}x + {=a*(a+d)} parabolü, x eksenini A ve B noktalarında kesiyor; T tepe noktasıdır. ABT üçgeninin alanı kaç birimkaredir?", "The parabola y = x² − {=2*a+d}x + {=a*(a+d)} in the figure cuts the x-axis at A and B; T is its vertex. What is the area of triangle ABT, in square units?", "Die abgebildete Parabel y = x² − {=2*a+d}x + {=a*(a+d)} schneidet die x-Achse in A und B; T ist ihr Scheitel. Wie groß ist die Fläche des Dreiecks ABT, in Flächeneinheiten?"],
      ["(x − {a})(x − {=a+d}) = 0 ⇒ |AB| = {d}", ["Tepe noktası: x = {=a+d/2}, y = −{=d*d/4}", "Vertex: x = {=a+d/2}, y = −{=d*d/4}", "Scheitel: x = {=a+d/2}, y = −{=d*d/4}"], "{d} · {=d*d/4} / 2 = {y}"],
      { decimals: 2, figure: (u, f) => { const b = u.a + u.d, g = (x) => (x - u.a) * (x - b), t = (u.d * u.d) / 4, m = u.a + u.d / 2, E = eksen(f, { x: [0, b + u.d * 0.35], y: [-1.3 * t, 0.9 * t], w: 280, h: 230, sol: 24 }); E.s.add(f.poly([[u.a, 0], [b, 0], [m, -t]].map((q) => [E.X(q[0]), E.Y(q[1])]), "liq")); E.cerceve().fn(g); E.s.add(f.poly([[u.a, 0], [b, 0], [m, -t]].map((q) => [E.X(q[0]), E.Y(q[1])]), "ln")); return E.yaz(u.a, 0, "A", 15, -11, { cls: "b" }).yaz(b, 0, "B", -15, -11, { cls: "b" }).yaz(m, -t, "T", 0, 14, { cls: "b" }).s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  const DK = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [20, 21, 29], [10, 24, 26], [15, 20, 25], [16, 30, 34]];
  const sec = (j) => `pick(i, ${DK.map((u) => u[j]).join(", ")})`;
  yazili("yazili-mat-11-denklem-saha", "mat-cebir", 11, 2, [
    { vars: { k: ar(6, 20), t: ar(2, 15), e: ar(1, 9) }, where: ["t < 2 * k", "t != k", "e < k", "k - e != t"],
      text: ["Bir çiftçi, bir kenarı düz bir ırmak olan dikdörtgen biçimli bir alanı {=4*k} m telle üç taraftan çeviriyor. Irmağa dik kenarların her biri x m'dir.", "A farmer fences a rectangular field on three sides with {=4*k} m of wire; the fourth side is a straight river. Each side perpendicular to the river is x m long.", "Ein Landwirt zäunt mit {=4*k} m Draht ein rechteckiges Feld an drei Seiten ein; die vierte Seite ist ein gerader Fluss. Jede Seite senkrecht zum Fluss ist x m lang."],
      figure: (u, f) => { const s = f.svg(260, 150); s.add(f.rect(10, 8, 240, 24, "liq"), f.line(10, 32, 250, 32, "ln"), f.polyline([[50, 32], [50, 128], [210, 128], [210, 32]], "ln thick"), f.text(38, 82, "x", { size: 14, cls: "b" }), f.text(222, 82, "x", { size: 14, cls: "b" }), f.text(130, 20, dil(f, "ırmak", "river", "Fluss"), { size: 12 })); return s; },
      parts: [M("m²", "t * (4 * k - 2 * t)", 0, ["x = {t} için alan kaç m²'dir?", "What is the area for x = {t}, in m²?", "Wie groß ist die Fläche für x = {t}, in m²?"], eT("{t} · ({=4*k} − {=2*t}) = {=t*(4*k-2*t)} m²")), M("m", "k + e", 0, ["Alanın {=(k-e)*(2*k+2*e)} m² olmasını sağlayan x değerlerinden büyüğü kaç m'dir?", "Two values of x give an area of {=(k-e)*(2*k+2*e)} m². What is the larger one, in m?", "Zwei Werte von x ergeben die Fläche {=(k-e)*(2*k+2*e)} m². Wie groß ist der größere, in m?"], eT("x({=4*k} − 2x) = {=(k-e)*(2*k+2*e)} ⇒ (x − {=k-e})(x − {=k+e}) = 0 ⇒ x = {=k+e} m")), M("m²", "2 * k * k", 0, ["Alan en çok kaç m² olabilir?", "What is the largest possible area, in m²?", "Wie groß kann die Fläche höchstens sein, in m²?"], eT("x = {k}: {k} · {=2*k} = {=2*k*k} m²"))] },
    { vars: { T: ar(4, 12), p: ar(1, 5), t: ar(1, 6) }, where: ["2 * p < T", "t != p", "t < T", "t != T - p", "T % 2 == 0"],
      text: ["Yerden yukarı doğru fırlatılan bir model roketin t saniye sonraki yüksekliği h(t) = {=5*T}t − 5t² (m) modeliyle veriliyor.", "A model rocket is launched upwards from the ground. Its height after t seconds is given by the model h(t) = {=5*T}t − 5t² (m).", "Eine Modellrakete wird vom Boden nach oben geschossen. Ihre Höhe nach t Sekunden wird durch h(t) = {=5*T}t − 5t² (m) beschrieben."],
      figure: (u, f) => { const m = 1.25 * u.T * u.T; return eksen(f, { x: [0, u.T * 1.1], y: [0, m * 1.15], ax: "t (s)", ay: "h (m)", w: 270, h: 180, sol: 24 }).cerceve().fn((t) => 5 * t * (u.T - t), 0, u.T).s; },
      parts: [M("m", "5 * t * (T - t)", 0, ["Roket {t}. saniyenin sonunda kaç m yüksekliktedir?", "How high is the rocket after {t} s, in m?", "Wie hoch ist die Rakete nach {t} s, in m?"], eT("{=5*T} · {t} − 5 · {=t*t} = {=5*t*(T-t)} m")), M("s", "T - 2 * p", 0, ["Roket kaç saniye boyunca {=5*p*(T-p)} m'den daha yüksektedir?", "For how many seconds is the rocket higher than {=5*p*(T-p)} m?", "Wie viele Sekunden lang ist die Rakete höher als {=5*p*(T-p)} m?"], eT("{=5*T}t − 5t² > {=5*p*(T-p)} ⇒ (t − {p})(t − {=T-p}) < 0;  {=T-p} − {p} = {=T-2*p} s")), M("m", "5 * T * T / 4", 0, ["Roketin çıktığı en büyük yükseklik kaç m'dir?", "What is the greatest height of the rocket, in m?", "Wie groß ist die größte Höhe der Rakete, in m?"], eT("t = {=T/2}: 5 · {=T/2} · {=T/2} = {=5*T*T/4} m"))] },
    { vars: { n: ar(12, 45), k: ar(2, 6), e: ar(2, 20) }, where: ["n * e % k == 0", "n * (n - k) * e / k <= 12000", "n > 3 * k", "(n - k) * e / k >= 20"],
      text: ["Bir grup öğrenci {=n*(n-k)*e/k} TL'lik otobüs ücretini eşit paylaşacaktı. Geziye {k} öğrenci gelmeyince kişi başına ödeme {e} TL arttı.", "A group of students planned to share the bus fare of {=n*(n-k)*e/k} TL equally. When {k} students did not come, everyone had to pay {e} TL more.", "Eine Gruppe wollte die Buskosten von {=n*(n-k)*e/k} TL gleichmäßig teilen. Weil {k} Personen nicht mitkamen, musste jede andere {e} TL mehr zahlen."],
      parts: [M("", "n", 0, ["Grupta başlangıçta kaç öğrenci vardı?", "How many students were in the group at first?", "Wie viele Personen waren anfangs in der Gruppe?"], eT("{=n*(n-k)*e/k}/(n − {k}) − {=n*(n-k)*e/k}/n = {e} ⇒ n² − {k}n − {=n*(n-k)} = 0 ⇒ n = {n}")), M("TL", "(n - k) * e / k", 0, ["Herkes gelseydi kişi başına kaç TL ödenecekti?", "How much would each have paid if everyone had come, in TL?", "Wie viel hätte jede Person gezahlt, wenn alle mitgekommen wären, in TL?"], eT("{=n*(n-k)*e/k} / {n} = {=(n-k)*e/k} TL")), M("TL", "n * e / k", 0, ["Geziye gelenlerin her biri kaç TL ödedi?", "How much did each of the others pay, in TL?", "Wie viel zahlte jede mitgekommene Person, in TL?"], eT("{=(n-k)*e/k} + {e} = {=n*e/k} TL"))] },
    { vars: { a: ar(6, 15), n: ar(12, 40), c: ar(1, 8) }, where: ["c < n + 1", "n > a + 2"],
      text: ["Bir markette konserveler üçgen biçiminde diziliyor: en üst sırada 1, sonraki sırada 2, onun altında 3 konserve vardır ve bu düzen sürüyor. n sırada toplam n(n + 1)/2 konserve kullanılıyor.", "In a shop, cans are stacked in a triangle: 1 can in the top row, 2 in the next, 3 below that, and so on. A stack with n rows uses n(n + 1)/2 cans.", "In einem Laden werden Dosen zu einem Dreieck gestapelt: oben 1 Dose, darunter 2, dann 3 und so weiter. Ein Stapel mit n Reihen braucht n(n + 1)/2 Dosen."],
      figure: (u, f) => { const s = f.svg(200, 128); for (let i = 0; i < 4; i++) for (let j = 0; j <= i; j++) { const x = 100 + (j - i / 2) * 28 - 11, y = 8 + i * 28; s.add(f.rect(x, y, 22, 26, "liq"), f.rect(x, y, 22, 26, "ln")); } return s; },
      parts: [M("", "a * (a + 1) / 2", 0, ["{a} sıralık dizilişte kaç konserve vardır?", "How many cans are in a stack with {a} rows?", "Wie viele Dosen hat ein Stapel mit {a} Reihen?"], eT("{a} · {=a+1} / 2 = {=a*(a+1)/2}")), M("", "n", 0, ["Tam {=n*(n+1)/2} konserveyle kaç sıralık diziliş yapılır?", "How many rows can be built with exactly {=n*(n+1)/2} cans?", "Wie viele Reihen ergeben genau {=n*(n+1)/2} Dosen?"], eT("n² + n − {=n*(n+1)} = 0 ⇒ (n − {n})(n + {=n+1}) = 0 ⇒ n = {n}")), M("", "c", 0, ["Elde {=n*(n+1)/2+c} konserve varsa olabilecek en yüksek dizilişten sonra kaç konserve artar?", "With {=n*(n+1)/2+c} cans the highest possible stack is built. How many cans are left over?", "Mit {=n*(n+1)/2+c} Dosen wird der höchstmögliche Stapel gebaut. Wie viele Dosen bleiben übrig?"], eT("{n} · {=n+1} / 2 = {=n*(n+1)/2};  {=n*(n+1)/2+c} − {=n*(n+1)/2} = {c}"))] },
    { vars: { i: ar(1, 10), t: ar(1, 4), g: ar(1, 5) }, where: [],
      text: ["Birbirine dik iki yolun kavşağından iki bisikletli aynı anda ayrılıyor; biri doğuya, diğeri ondan {=" + sec(1) + "-" + sec(0) + "} km/sa daha hızlı olarak kuzeye gidiyor. {t} saat sonra aralarındaki uzaklık {=" + sec(2) + "*t} km oluyor.", "Two cyclists leave the crossing of two perpendicular roads at the same time. One rides east, the other rides north and is {=" + sec(1) + "-" + sec(0) + "} km/h faster. After {t} h they are {=" + sec(2) + "*t} km apart.", "Zwei Personen fahren gleichzeitig mit dem Rad von der Kreuzung zweier senkrechter Straßen los, eine nach Osten, die andere um {=" + sec(1) + "-" + sec(0) + "} km/h schneller nach Norden. Nach {t} h sind sie {=" + sec(2) + "*t} km voneinander entfernt."],
      figure: (u, f) => { const s = f.svg(210, 180); s.add(f.arrow(40, 150, 40, 14, "thin", 7), f.arrow(40, 150, 196, 150, "thin", 7), f.line(130, 150, 40, 40, "dash"), f.dot(130, 150, 4), f.dot(40, 40, 4), f.text(52, 16, dil(f, "K", "N", "N"), { size: 13 }), f.text(192, 166, dil(f, "D", "E", "O"), { size: 13 })); return s; },
      parts: [M("km/h", sec(0), 0, ["Yavaş olan bisikletlinin hızı kaç km/sa'tir?", "What is the speed of the slower cyclist, in km/h?", "Wie schnell fährt die langsamere Person, in km/h?"], eT("v² + (v + {=" + sec(1) + "-" + sec(0) + "})² = {=" + sec(2) + "}² ⇒ v = {=" + sec(0) + "}")), M("km", `(${sec(0)} + ${sec(1)}) * t`, 0, ["Bu sürede ikisi toplam kaç km yol almıştır?", "What total distance have the two covered in this time, in km?", "Wie viele Kilometer haben beide in dieser Zeit zusammen zurückgelegt?"], eT("({=" + sec(0) + "} + {=" + sec(1) + "}) · {t} = {=(" + sec(0) + "+" + sec(1) + ")*t} km")), M("km", `${sec(2)} * (t + g)`, 0, ["Aynı hızlarla {g} saat daha giderlerse aralarındaki uzaklık kaç km olur?", "They continue at the same speeds for {g} more hours. How far apart are they then, in km?", "Sie fahren mit denselben Geschwindigkeiten noch {g} h weiter. Wie weit sind sie dann voneinander entfernt, in km?"], eT("{=" + sec(2) + "} · ({t} + {g}) = {=" + sec(2) + "*(t+g)} km"))] },
  ]);
})();
