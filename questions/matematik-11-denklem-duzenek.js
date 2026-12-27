// MATEMATİK · 11. sınıf ikinci dereceden denklemler: alanı çevresinin katı olan daire, kare diziliş, kayan merdiven, kökleri arasındaki fark, dikdörtgene sığan iki daire, tam kare yapan sayı, parabolde üçgen, kenar boşluklu sayfa, sayı numarası, projektör, pizza fiyatı, bileşik büyüme, açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-denklem-duzenek.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  // ---------- 1) kolay ----------
  kalip("mat-11-denklem-duzenek-kolay", "mat-cebir", 11, 1, [
    K({ a: ar(2, 9), b: ar(3, 40) }, "b / a", ["a / b", "b - a", "a * b", "b"], ["gcd(a, b) == 1", "b > a"],
      ["{a}x² = {b}x denkleminin sıfırdan farklı kökü kaçtır?", "What is the non-zero root of {a}x² = {b}x?", "Wie lautet die von null verschiedene Lösung von {a}x² = {b}x?"],
      ["{a}x² − {b}x = 0 ⇒ x({a}x − {b}) = 0", "x = 0 ; x = {y:k}"], KS),
    K({ k: ar(2, 20), j: v(1, 3) }, "2 * k / j", ["k / j", "k * k", "4 * k / j", "k + 2"], [TAM("2 * k / j", 0), "gcd(k, j) == 1"],
      ["Bir dairenin yarıçapı r cm'dir. Dairenin cm² cinsinden {if:j > 1|alanının {j} katı|alanı}, cm cinsinden çevresinin {k} katına sayıca eşit olduğuna göre r kaçtır?", "A circle has a radius of r cm. {if:j > 1|{j} times its|Its} area in cm² equals {k} times its circumference in cm as a number. What is r?", "Ein Kreis hat den Radius r cm. Zahlenmäßig ist {if:j > 1|das {j}-Fache seines Flächeninhalts|sein Flächeninhalt} in cm² gleich dem {k}-Fachen seines Umfangs in cm. Wie groß ist r?"],
      ["{if:j > 1|{j}|}πr² = {k} · 2πr", "{if:j > 1|{j}|}r² − {=2*k}r = 0,  r > 0", "r = {y}"], { decimals: 1 }),
    K({ a: ar(2, 20), b: ar(2, 20) }, "a + b", ["a", "a * b", "abs(a - b)", "b"], ["a != b", "a + b != a * b"],
      ["x(x − {a}) = {b}(x − {a}) denkleminin kökleri toplamı kaçtır?", "What is the sum of the roots of x(x − {a}) = {b}(x − {a})?", "Wie groß ist die Summe der Lösungen von x(x − {a}) = {b}(x − {a})?"],
      ["(x − {a})(x − {b}) = 0", "x = {a} ; x = {b}", "{a} + {b} = {y}"], { decimals: 1 }),
    K({ h: ar(2, 12), k: v(1, 2, 3, 4) }, "2 * h", ["h", "k * h * h", "h * h", "4 * h"], ["k * h * h <= 300", "h > 2"],
      ["Şekilde y = {if:k > 1|{k}|}x² parabolü ile y = {=k*h*h} doğrusu A ve B noktalarında kesişiyor. |AB| kaç birimdir?", "In the figure the parabola y = {if:k > 1|{k}|}x² and the line y = {=k*h*h} intersect at A and B. What is |AB|, in units?", "In der Abbildung schneiden sich die Parabel y = {if:k > 1|{k}|}x² und die Gerade y = {=k*h*h} in A und B. Wie groß ist |AB|, in Längeneinheiten?"],
      ["{if:k > 1|{k}|}x² = {=k*h*h} ⇒ x = ±{h}", "|AB| = {h} − (−{h}) = {y}"], { decimals: 1,
        figure: (u, f) => { const E = eksen(f, { x: [-1.5, 1.6], y: [0, 1.5], w: 230, h: 170, sol: 14 }).cerceve(); E.fn((x) => x * x, -1.17, 1.17, "plot", 80); E.s.add(f.line(E.X(-1.45), E.Y(1), E.X(1.4), E.Y(1), "acc"), et(f, E.X(-1) - 13, E.Y(1) + 14, "A", { cls: "b" }), et(f, E.X(1) + 13, E.Y(1) + 14, "B", { cls: "b" })); E.nk(-1, 1).nk(1, 1); return E.s; } }),
    K({ p: ar(2, 12), q: ar(2, 20) }, "p * q", ["p * (p + q)", "q", "p + q", "p * p"], ["p != q"],
      ["x² − {=p+q}x + c = 0 denkleminin köklerinden biri {p} olduğuna göre c kaçtır?", "One root of x² − {=p+q}x + c = 0 is {p}. What is c?", "Eine Lösung von x² − {=p+q}x + c = 0 ist {p}. Wie groß ist c?"],
      ["{=p*p} − {=p*(p+q)} + c = 0", "c = {y}"], { decimals: 1 }),
  ]);

  // ---------- 2) orta ----------
  const ME = [[7, 24], [8, 15], [20, 21], [5, 12], [3, 4], [9, 40], [12, 35], [28, 45]];
  const me = (j) => `pick(i, ${ME.map((x) => x[j]).join(", ")}) * k`;
  kalip("mat-11-denklem-duzenek-orta", "mat-cebir", 11, 2, [
    K({ n: ar(5, 25), r: ar(2, 30) }, "n * n + r", ["(n + 1) * (n + 1) + 2 * n + 1 - r", "n * n", "n * n + 2 * n + 1", "n * n - r"], ["r < 2 * n - 1", "r != n"],
      ["Törende öğrenciler, sıra sayısı sütun sayısına eşit olacak biçimde dizilince {r} öğrenci artıyor. Sıra ve sütun sayısı birer artırılınca {=2*n+1-r} öğrenci eksik kalıyor. Törende kaç öğrenci vardır?", "At a ceremony students are lined up with as many rows as columns, and {r} students are left over. With one more row and one more column, {=2*n+1-r} students are missing. How many students are there?", "Bei einer Feier werden Jugendliche in gleich vielen Reihen wie Spalten aufgestellt; {r} bleiben übrig. Mit einer Reihe und einer Spalte mehr fehlen {=2*n+1-r}. Wie viele Jugendliche sind es?"],
      ["n² + {r} = (n + 1)² − {=2*n+1-r}", "2n = {=2*n} ⇒ n = {n}", "{n}² + {r} = {y}"], { decimals: 1,
        figure: (u, f) => { const s = f.svg(150, 150); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) s.add(f.circle(18 + i * 22, 18 + j * 22, 6, i === 5 || j === 0 ? "dash" : "liq")); for (let i = 0; i < 5; i++) for (let j = 1; j < 6; j++) s.add(f.circle(18 + i * 22, 18 + j * 22, 6, "ln")); return s; } }),
    K({ i: ar(1, ME.length), k: ar(1, 8) }, `${me(1)} - ${me(0)}`, [`${me(0)}`, `(${me(1)} - ${me(0)}) / 2`, `sqrt(pow(${me(0)}, 2) + pow(${me(1)}, 2)) - ${me(1)}`, `${me(1)}`], [`${me(1)} <= 70`, `${me(1)} >= 15`],
      ["Duvara dayalı bir merdivenin alt ucu duvardan {=" + me(0) + "} dm uzakta, üst ucu yerden {=" + me(1) + "} dm yüksektedir. Alt uç x dm daha uzağa çekilince üst uç da x dm aşağı iniyor (x > 0). x kaçtır?", "A ladder leans against a wall. Its foot is {=" + me(0) + "} dm from the wall and its top {=" + me(1) + "} dm above the ground. When the foot is pulled x dm farther away, the top slides down by x dm as well (x > 0). What is x?", "Eine Leiter lehnt an einer Wand. Ihr Fuß ist {=" + me(0) + "} dm von der Wand entfernt, ihr oberes Ende {=" + me(1) + "} dm über dem Boden. Zieht man den Fuß x dm weiter weg, rutscht auch das obere Ende um x dm nach unten (x > 0). Wie groß ist x?"],
      ["({=" + me(0) + "} + x)² + ({=" + me(1) + "} − x)² = {=" + me(0) + "}² + {=" + me(1) + "}²", "2x² − {=2*(" + me(1) + "-" + me(0) + ")}x = 0", "x = {y}"], { unit: "dm", decimals: 1,
        figure: (u, f) => { const [p, q] = ME[u.i - 1], n = 150 / q, s = f.svg(210, 190), X = (x) => 40 + x * n, Y = (y) => 172 - y * n; s.add(f.line(40, 8, 40, 172, "ln thick"), f.line(40, 172, 204, 172, "ln thick"), f.line(X(p), Y(0), X(0), Y(q), "plot"), f.line(X(q), Y(0), X(0), Y(p), "dash"), f.arrow(X(p) + 6, 164, X(q) - 6, 164, "acc", 6), f.arrow(32, Y(q) + 4, 32, Y(p) - 4, "acc", 6), et(f, (X(p) + X(q)) / 2, 182, "x"), et(f, 20, (Y(p) + Y(q)) / 2, "x")); return s; } }),
    K({ p: ar(1, 9), q: ar(2, 9) }, "(p * p + q * q) / (p * p * q * q)", ["(p + q) / (p * q)", "pow(p + q, 2) / (p * p * q * q)", "1 / (p * p + q * q)", "(p * p + q * q) / (p * q)"], ["p < q", "p * q != 8"],
      ["x² − {=p+q}x + {=p*q} = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre 1/x₁² + 1/x₂² kaçtır?", "The roots of x² − {=p+q}x + {=p*q} = 0 are x₁ and x₂. What is 1/x₁² + 1/x₂²?", "Die Lösungen von x² − {=p+q}x + {=p*q} = 0 sind x₁ und x₂. Wie groß ist 1/x₁² + 1/x₂²?"],
      ["(x₁² + x₂²) / (x₁x₂)²", "x₁² + x₂² = {=p+q}² − 2 · {=p*q} = {=p*p+q*q}", "{=p*p+q*q} / {=p*p*q*q} = {y:k}"], KS),
    K({ p: ar(1, 20), d: ar(1, 15) }, "p * (p + d)", ["(pow(2 * p + d, 2) - d) / 4", "pow(2 * p + d, 2) - d * d", "(2 * p + d) * d", "pow(2 * p + d, 2) / 4"], ["d >= 2", "2 * p + d <= 40"],
      ["x² − {=2*p+d}x + c = 0 denkleminin kökleri arasındaki fark {d} olduğuna göre c kaçtır?", "The roots of x² − {=2*p+d}x + c = 0 differ by {d}. What is c?", "Die Lösungen von x² − {=2*p+d}x + c = 0 unterscheiden sich um {d}. Wie groß ist c?"],
      ["(x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂", "{=d*d} = {=pow(2*p+d,2)} − 4c", "c = {y}"], { decimals: 2 }),
    K({ a: ar(1, 12), d: ar(3, 12) }, "(2 * a + d) * (d + 1) / 2", ["(2 * a + d) * (d - 1) / 2", "2 * a + d", "(2 * a + d) * d / 2", "d + 1"], [],
      ["x² − {=2*a+d}x + {=a*(a+d)} ≤ 0 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?", "What is the sum of all integers satisfying x² − {=2*a+d}x + {=a*(a+d)} ≤ 0?", "Wie groß ist die Summe aller ganzen Zahlen mit x² − {=2*a+d}x + {=a*(a+d)} ≤ 0?"],
      ["(x − {a})(x − {=a+d}) ≤ 0 ⇒ {a} ≤ x ≤ {=a+d}", "{a} + {=a+1} + … + {=a+d} = ({a} + {=a+d}) · {=d+1} / 2 = {y}"], { decimals: 1 }),
  ]);

  // ---------- 3) zor ----------
  const DD = [[9, 8], [25, 18], [32, 25], [49, 32], [50, 49], [72, 49], [81, 50], [98, 81]];
  const dd = (j) => `pick(i, ${DD.map((x) => x[j]).join(", ")}) * k`;
  const rr = `((${dd(0)} + ${dd(1)} - sqrt(2 * ${dd(0)} * ${dd(1)})) / 2)`;
  kalip("mat-11-denklem-duzenek-zor", "mat-cebir", 11, 3, [
    K({ k: ar(2, 9), c: ar(2, 8) }, "k * k * k + 3 * c * k", ["k * k * k", "k * k * k - 3 * c * k", "3 * c * k", "k * k * k + 3 * k"], ["k * k * k > 3 * c * k"],
      ["x² − {k}x − {c} = 0 denkleminin kökü olan bir x sayısı için x³ − {=c*c*c}/x³ kaçtır?", "The number x is a root of x² − {k}x − {c} = 0. What is x³ − {=c*c*c}/x³?", "Die Zahl x ist eine Lösung von x² − {k}x − {c} = 0. Wie groß ist x³ − {=c*c*c}/x³?"],
      ["x − {c}/x = {k}", "(x − {c}/x)³ = x³ − {=c*c*c}/x³ − 3 · {c} · (x − {c}/x)", "{=k*k*k} + {=3*c} · {k} = {y}"], { decimals: 1 }),
    K({ i: ar(1, DD.length), k: ar(1, 6) }, rr, [`${dd(1)} / 2`, `(${dd(0)} + ${dd(1)}) / 4`, `${rr} * 2`, `(${dd(0)} + ${dd(1)}) / 6`], [`${dd(0)} <= 100`],
      ["Boyutları {=" + dd(0) + "} cm ve {=" + dd(1) + "} cm olan dikdörtgenin içine, birbirine ve dikdörtgenin karşılıklı köşelerindeki ikişer kenara teğet iki eş daire şekildeki gibi çiziliyor. Dairelerin yarıçapı kaç cm'dir?", "Two congruent circles are drawn in a rectangle measuring {=" + dd(0) + "} cm by {=" + dd(1) + "} cm as in the figure. They touch each other, and each touches the two sides at one of two opposite corners. What is the radius of the circles, in cm?", "In ein Rechteck mit den Seiten {=" + dd(0) + "} cm und {=" + dd(1) + "} cm werden wie abgebildet zwei gleich große Kreise gezeichnet. Sie berühren einander und jeweils die beiden Seiten an einer von zwei gegenüberliegenden Ecken. Wie groß ist ihr Radius, in cm?"],
      [["Merkezler arası uzaklık 2r: ({=" + dd(0) + "} − 2r)² + ({=" + dd(1) + "} − 2r)² = (2r)²", "Distance between the centres 2r: ({=" + dd(0) + "} − 2r)² + ({=" + dd(1) + "} − 2r)² = (2r)²", "Abstand der Mittelpunkte 2r: ({=" + dd(0) + "} − 2r)² + ({=" + dd(1) + "} − 2r)² = (2r)²"], ["2r = z: z² − {=2*(" + dd(0) + "+" + dd(1) + ")}z + {=pow(" + dd(0) + ",2)+pow(" + dd(1) + ",2)} = 0", "With 2r = z: z² − {=2*(" + dd(0) + "+" + dd(1) + ")}z + {=pow(" + dd(0) + ",2)+pow(" + dd(1) + ",2)} = 0", "Mit 2r = z: z² − {=2*(" + dd(0) + "+" + dd(1) + ")}z + {=pow(" + dd(0) + ",2)+pow(" + dd(1) + ",2)} = 0"], ["Dikdörtgene sığan kök z = {=2*" + rr + "} ⇒ r = {y}", "The root that fits the rectangle is z = {=2*" + rr + "} ⇒ r = {y}", "Die ins Rechteck passende Lösung ist z = {=2*" + rr + "} ⇒ r = {y}"]], { unit: "cm", decimals: 1,
        figure: (u, f) => { const [p, q] = DD[u.i - 1], n = Math.min(220 / p, 180 / q), s = f.svg(p * n + 20, q * n + 20), r = ((p + q - Math.sqrt(2 * p * q)) / 2) * n; s.add(f.rect(10, 10, p * n, q * n, "ln")); [[10 + r, 10 + q * n - r], [10 + p * n - r, 10 + r]].forEach((c) => s.add(f.circle(c[0], c[1], r, "liq"), f.circle(c[0], c[1], r, "ln"), f.dot(c[0], c[1], 2.5))); return s; } }),
    K({ S: ar(3, 12), P: ar(2, 12) }, "pow(S * S - 2 * P, 2) - 2 * P * P", ["pow(S, 4)", "S * S - 2 * P", "pow(S * S - P, 2) - 2 * P * P", "pow(S * S - 4 * P, 2)"], ["S * S > 4 * P"],
      ["x² − {S}x + {P} = 0 denkleminin kökleri a ve b olduğuna göre a⁴ + b⁴ kaçtır?", "The roots of x² − {S}x + {P} = 0 are a and b. What is a⁴ + b⁴?", "Die Lösungen von x² − {S}x + {P} = 0 sind a und b. Wie groß ist a⁴ + b⁴?"],
      ["a² + b² = {S}² − 2 · {P} = {=S*S-2*P}", "a⁴ + b⁴ = (a² + b²)² − 2(ab)²", "{=S*S-2*P}² − 2 · {=P*P} = {y}"], { decimals: 1 }),
    K({ m: ar(2, 20) }, "m * m", ["2 * m + 1", "m * (m + 1)", "(m + 1) * (m + 1)", "m"], ["m >= 3"],
      ["n² + {=2*m+1}n ifadesini bir tam sayının karesi yapan en büyük pozitif n tam sayısı kaçtır?", "What is the greatest positive integer n for which n² + {=2*m+1}n is the square of an integer?", "Für welche größte positive ganze Zahl n ist n² + {=2*m+1}n das Quadrat einer ganzen Zahl?"],
      ["n² + {=2*m+1}n = k² ⇒ (2n + {=2*m+1})² − (2k)² = {=pow(2*m+1,2)}", ["n en büyükken çarpanlar 1 ve {=pow(2*m+1,2)} olur: 2(2n + {=2*m+1}) = {=pow(2*m+1,2)+1}", "For the greatest n the factors are 1 and {=pow(2*m+1,2)}: 2(2n + {=2*m+1}) = {=pow(2*m+1,2)+1}", "Für das größte n sind die Faktoren 1 und {=pow(2*m+1,2)}: 2(2n + {=2*m+1}) = {=pow(2*m+1,2)+1}"], "n = {y}"], { decimals: 1 }),
    K({ p: ar(1, 8), q: ar(1, 8) }, "p * q * (p + q) / 2", ["p * q * (p + q)", "p * q * abs(q - p) / 2", "(p + q) * (p * p + q * q) / 2", "p * q"], ["p != q", "p + q != 2"],
      ["Şekilde y = x² parabolü ile y = {if:q > p|{if:q - p > 1|{=q-p}|}x|{if:p - q > 1|−{=p-q}|−}x} + {=p*q} doğrusu A ve B noktalarında kesişiyor. O başlangıç noktası olduğuna göre OAB üçgeninin alanı kaç birimkaredir?", "In the figure the parabola y = x² and the line y = {if:q > p|{if:q - p > 1|{=q-p}|}x|{if:p - q > 1|−{=p-q}|−}x} + {=p*q} intersect at A and B. O is the origin. What is the area of triangle OAB, in square units?", "In der Abbildung schneiden sich die Parabel y = x² und die Gerade y = {if:q > p|{if:q - p > 1|{=q-p}|}x|{if:p - q > 1|−{=p-q}|−}x} + {=p*q} in A und B. O ist der Ursprung. Wie groß ist die Fläche des Dreiecks OAB, in Flächeneinheiten?"],
      ["(x + {p})(x − {q}) = 0 ⇒ x = −{p} ; x = {q}", ["Doğru y eksenini {=p*q} ordinatında keser; bu uzunluk iki üçgenin ortak tabanıdır.", "The line meets the y-axis at {=p*q}; this length is the common base of two triangles.", "Die Gerade schneidet die y-Achse bei {=p*q}; diese Strecke ist die gemeinsame Grundseite zweier Dreiecke."], "{=p*q} · {p} / 2 + {=p*q} · {q} / 2 = {y}"], { decimals: 1,
        figure: (u, f) => { const { p, q } = u, M = Math.max(p, q), T = M * M * 1.18, E = eksen(f, { x: [-p * 1.15 - 0.9, q * 1.15 + 1], y: [0, T], w: 230, h: 200, sol: 14 }).cerceve(), A = [E.X(-p), E.Y(p * p)], B = [E.X(q), E.Y(q * q)]; E.s.add(f.poly([A, B, [E.X(0), E.Y(0)]], "liq")); E.fn((x) => x * x, -Math.min(p * 1.1 + 0.1, M * 1.08), Math.min(q * 1.1 + 0.1, M * 1.08), "plot", 90); E.s.add(f.poly([A, B, [E.X(0), E.Y(0)]], "ln"), et(f, A[0] - 14, Math.min(A[1] + 6, E.Y(0) - 15), "A", { cls: "b" }), et(f, B[0] + 14, Math.min(B[1] + 6, E.Y(0) - 15), "B", { cls: "b" }), et(f, E.X(0), E.Y(0) + 13, "O", { cls: "b" })); return E.s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-denklem-duzenek", "mat-cebir", 11, 2, [
    { vars: { a: ar(14, 30), b: ar(20, 42), t: ar(1, 4), z: ar(1, 5) }, where: ["b > a + 2", "t != z", "a - 2 * z >= 8"],
      text: ["Eni {a} cm, boyu {b} cm olan bir sayfanın dört kenarında x cm genişliğinde boşluk bırakılıyor; yazı, ortada kalan dikdörtgene yazılıyor.", "A page {a} cm wide and {b} cm long has a margin of x cm on all four sides; the text is printed in the rectangle in the middle.", "Eine {a} cm breite und {b} cm lange Seite hat an allen vier Seiten einen x cm breiten Rand; der Text steht im Rechteck in der Mitte."],
      figure: (u, f) => { const n = 170 / u.b, w = u.a * n, s = f.svg(w + 60, 190), m = 18; s.add(f.rect(10, 10, w, 170, "ln"), f.rect(10 + m, 10 + m, w - 2 * m, 170 - 2 * m, "liq"), f.rect(10 + m, 10 + m, w - 2 * m, 170 - 2 * m, "dash"), f.line(w + 10 - m, 95, w + 10, 95, "acc"), et(f, w + 22, 95, "x")); return s; },
      parts: [M("cm²", "(a - 2 * t) * (b - 2 * t)", 0, ["x = {t} için yazı alanı kaç cm²'dir?", "What is the printed area for x = {t}, in cm²?", "Wie groß ist die Textfläche für x = {t}, in cm²?"], eT("({a} − {=2*t}) · ({b} − {=2*t}) = {=(a-2*t)*(b-2*t)}")), M("cm", "z", 0, ["Yazı alanı {=(a-2*z)*(b-2*z)} cm² ise x kaç cm'dir?", "The printed area is {=(a-2*z)*(b-2*z)} cm². What is x, in cm?", "Die Textfläche beträgt {=(a-2*z)*(b-2*z)} cm². Wie groß ist x, in cm?"], eT("4x² − {=2*(a+b)}x + {=a*b-(a-2*z)*(b-2*z)} = 0,  x < {=a/2:1} ⇒ x = {z}")), M("cm²", "a * b - (a - 2 * t) * (b - 2 * t)", 0, ["x = {t} için kenar boşluklarının toplam alanı kaç cm²'dir?", "What is the total area of the margins for x = {t}, in cm²?", "Wie groß ist die gesamte Randfläche für x = {t}, in cm²?"], eT("{=a*b} − {=(a-2*t)*(b-2*t)} = {=a*b-(a-2*t)*(b-2*t)}"))] },
    { vars: { a: ar(2, 9), x: ar(2, 15), z: ar(2, 20) }, where: ["x != z", "x != a"],
      text: ["Bir sihirbaz şöyle diyor: “Pozitif bir x sayısı tut. Sayına {=2*a} ekle, sonucu x ile çarp, çıkan sayıya {=a*a} ekle, karekökünü al.”", "A magician says: “Think of a positive number x. Add {=2*a} to it, multiply the result by x, add {=a*a} and take the square root.”", "Eine Zauberin sagt: „Denk dir eine positive Zahl x. Addiere {=2*a}, multipliziere das Ergebnis mit x, addiere {=a*a} und zieh die Wurzel.“"],
      parts: [M("", "x + a", 0, ["Tutulan sayı {x} ise sonuç kaçtır?", "What is the result if the number is {x}?", "Welches Ergebnis erhält man für die Zahl {x}?"], eT("{x} · {=x+2*a} + {=a*a} = {=pow(x+a,2)} ⇒ √{=pow(x+a,2)} = {=x+a}")), M("", "a", 0, ["Sonuç her zaman x'ten kaç fazladır?", "By how much does the result always exceed x?", "Um wie viel ist das Ergebnis immer größer als x?"], eT("x² + {=2*a}x + {=a*a} = (x + {a})² ⇒ (x + {a}) − x = {a}")), M("", "z", 0, ["Karekökten hemen önce {=pow(z+a,2)} bulunuyorsa tutulan sayı kaçtır?", "Just before the square root the value is {=pow(z+a,2)}. Which number was chosen?", "Unmittelbar vor dem Wurzelziehen steht {=pow(z+a,2)} da. Welche Zahl wurde gewählt?"], eT("(x + {a})² = {=pow(z+a,2)}, x > 0 ⇒ x = {z}"))] },
    { vars: { j: v(1, 2, 3), x: ar(2, 12), z: ar(2, 12) }, where: ["x != z"],
      text: ["Bir projektör perdeden x m uzaktayken perdede eni {=0.4*j:1}x m, boyu {=0.3*j:1}x m olan dikdörtgen bir görüntü oluşturuyor.", "A projector at a distance of x m from the screen produces a rectangular picture {=0.4*j:1}x m wide and {=0.3*j:1}x m high.", "Ein Projektor im Abstand von x m zur Leinwand erzeugt ein rechteckiges Bild mit der Breite {=0.4*j:1}x m und der Höhe {=0.3*j:1}x m."],
      figure: (u, f) => { const s = f.svg(260, 150); s.add(f.poly([[186, 24], [240, 10], [240, 114], [186, 100]], "liq"), f.poly([[186, 24], [240, 10], [240, 114], [186, 100]], "ln"), f.rect(12, 56, 30, 16, "obj"), f.line(42, 64, 186, 24, "dash"), f.line(42, 64, 186, 100, "dash"), f.line(42, 132, 213, 132, "thin"), f.line(42, 127, 42, 137, "thin"), f.line(213, 127, 213, 137, "thin"), et(f, 127, 142, "x")); return s; },
      parts: [M("m²", "0.12 * j * j * x * x", 2, ["x = {x} için görüntünün alanı kaç m²'dir?", "What is the area of the picture for x = {x}, in m²?", "Wie groß ist die Bildfläche für x = {x}, in m²?"], eT("{=0.4*j*x:1} · {=0.3*j*x:1} = {=0.12*j*j*x*x:2} m²")), M("m", "z", 0, ["Görüntünün alanı {=0.12*j*j*z*z:2} m² ise projektör perdeden kaç m uzaktadır?", "The picture has an area of {=0.12*j*j*z*z:2} m². How far is the projector from the screen, in m?", "Das Bild hat die Fläche {=0.12*j*j*z*z:2} m². Wie weit ist der Projektor von der Leinwand entfernt, in m?"], eT("{=0.12*j*j:2}x² = {=0.12*j*j*z*z:2} ⇒ x² = {=z*z} ⇒ x = {z}")), M("m", "0.5 * j * x", 1, ["x = {x} için görüntünün köşegeni kaç m'dir?", "What is the diagonal of the picture for x = {x}, in m?", "Wie lang ist die Bilddiagonale für x = {x}, in m?"], eT("√({=0.4*j*x:1}² + {=0.3*j*x:1}²) = {=0.5*j*x:1} m"))] },
    { vars: { k: v(2, 4, 5), c: v(20, 30, 40, 50, 60), d: v(20, 24, 26, 28, 30, 32, 34, 36, 40), z: v(20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40) }, where: ["d != z", "d * d % k == 0", "z * z % k == 0"],
      text: ["Bir pizzacıda çapı d cm olan pizzanın fiyatı P(d) = d²/{k} + {c} TL'dir.", "In a pizzeria a pizza with a diameter of d cm costs P(d) = d²/{k} + {c} TL.", "In einer Pizzeria kostet eine Pizza mit dem Durchmesser d cm P(d) = d²/{k} + {c} TL."],
      parts: [M("TL", "d * d / k + c", 0, ["Çapı {d} cm olan pizza kaç TL'dir?", "How much does a pizza with a diameter of {d} cm cost, in TL?", "Wie viel kostet eine Pizza mit {d} cm Durchmesser, in TL?"], eT("{=d*d}/{k} + {c} = {=d*d/k+c}")), M("cm", "z", 0, ["Fiyatı {=z*z/k+c} TL olan pizzanın çapı kaç cm'dir?", "What is the diameter of a pizza that costs {=z*z/k+c} TL, in cm?", "Welchen Durchmesser hat eine Pizza für {=z*z/k+c} TL, in cm?"], eT("d²/{k} = {=z*z/k} ⇒ d² = {=z*z} ⇒ d = {z}")), M("TL", "(4 * d + 4) / k", 1, ["Çap {d} cm yerine {=d+2} cm olursa fiyat kaç TL artar?", "By how many TL does the price rise if the diameter is {=d+2} cm instead of {d} cm?", "Um wie viel TL steigt der Preis bei {=d+2} cm statt {d} cm Durchmesser?"], eT("({=d+2}² − {d}²)/{k} = {=4*d+4}/{k} = {=(4*d+4)/k:1}"))] },
    { vars: { P: v(1000, 2000, 3000, 4000, 5000, 8000, 10000), x: v(5, 10, 15, 20, 25, 30, 40), z: v(5, 10, 15, 20, 25, 30, 35, 40, 45, 50) }, where: ["x != z"],
      text: ["Bir çevrim içi oyunun {P} oyuncusu var. Oyuncu sayısı her ay, ay başındaki sayının %x'i kadar artarsa iki ay sonunda {P} · (1 + x/100)² oyuncu olur.", "An online game has {P} players. If the number grows each month by x% of its value at the start of that month, there are {P} · (1 + x/100)² players after two months.", "Ein Onlinespiel hat {P} Mitspielende. Wächst die Zahl jeden Monat um x % des Wertes zu Monatsbeginn, sind es nach zwei Monaten {P} · (1 + x/100)²."],
      parts: [M(["oyuncu", "players", "Mitspielende"], "P * pow(1 + x / 100, 2)", 0, ["x = {x} için iki ay sonunda kaç oyuncu olur?", "How many players are there after two months for x = {x}?", "Wie viele Mitspielende gibt es für x = {x} nach zwei Monaten?"], eT("{P} · {=1+x/100:2}² = {=P*pow(1+x/100,2)}")), M("%", "z", 0, ["İki ay sonunda {=P*pow(1+z/100,2)} oyuncu varsa x kaçtır?", "There are {=P*pow(1+z/100,2)} players after two months. What is x?", "Nach zwei Monaten sind es {=P*pow(1+z/100,2)} Mitspielende. Wie groß ist x?"], eT("(1 + x/100)² = {=pow(1+z/100,2):4} ⇒ 1 + x/100 = {=1+z/100:2} ⇒ x = {z}")), M("%", "2 * x + x * x / 100", 2, ["x = {x} için iki aylık toplam artış, başlangıçtaki sayının yüzde kaçıdır?", "For x = {x}, what percentage of the initial number is the total growth over two months?", "Wie viel Prozent der Anfangszahl beträgt das gesamte Wachstum in zwei Monaten für x = {x}?"], eT("{=1+x/100:2}² − 1 = {=pow(1+x/100,2)-1:4} ⇒ %{=2*x+x*x/100:2}"))] },
  ]);
})();
