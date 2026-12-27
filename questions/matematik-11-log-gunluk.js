// MATEMATİK · 11. sınıf üstel ve logaritmik fonksiyonlar: üslü eşitlikler, taban değiştirme, eğri üzerinde uzunluk ve alan, müzik/kod/kâğıt bağlamları, açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-log-gunluk.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  const L = (x, b) => Math.log(x) / Math.log(b);
  // ---------- 1) kolay ----------
  kalip("mat-11-log-gunluk-kolay", "mat-logaritma", 11, 1, [
    K({ b: ar(2, 5), N: ar(6, 900) }, "floor(ln(N) / ln(b))", ["floor(ln(N) / ln(b)) + 1", "floor(ln(N) / ln(b)) - 1", "floor(ln(N) / ln(b)) + 2", "2 * floor(ln(N) / ln(b)) + 2"], ["N > 3 * b", "floor(ln(N) / ln(b)) >= 2", "abs(ln(N) / ln(b) - round(ln(N) / ln(b))) > 0.05"],
      ["n bir tam sayı ve n < log<sub>{b}</sub> {N} < n + 1 olduğuna göre n kaçtır?", "n is an integer with n < log<sub>{b}</sub> {N} < n + 1. What is n?", "n ist eine ganze Zahl mit n < log<sub>{b}</sub> {N} < n + 1. Wie groß ist n?"],
      ["{b}<sup>{y}</sup> = {=pow(b,y)} < {N} < {=pow(b,y+1)} = {b}<sup>{=y+1}</sup>", "{y} < log<sub>{b}</sub> {N} < {=y+1} ⇒ n = {y}"], {}),
    K({ b: ar(2, 5), n: ar(2, 7), c: ar(1, 12) }, "n", ["n + 1", "n - 1", "b * n", "n + b"], ["c * pow(b, n) <= 5000", "c * pow(b, n) >= 40", "n - 1 >= 1"],
      ["Bir satranç kampında her elemenin sonunda oyuncuların yalnız 1/{b} kadarı kalıyor. {=c*pow(b,n)} oyuncuyla başlayan kampta kaç eleme sonunda {c} oyuncu kalır?", "After each round of a chess camp only 1/{b} of the players remain. The camp starts with {=c*pow(b,n)} players. After how many rounds are {c} left?", "Nach jeder Runde eines Schachlagers bleibt nur 1/{b} der Spieler übrig. Es beginnt mit {=c*pow(b,n)} Spielern. Nach wie vielen Runden sind es noch {c}?"],
      ["{b}<sup>n</sup> = {=c*pow(b,n)} / {c} = {=pow(b,n)}", "n = log<sub>{b}</sub> {=pow(b,n)} = {y}"], {}),
    K({ b: ar(2, 7), k: ar(2, 6), c: ar(2, 20) }, "k", ["k + 1", "pow(b, k)", "c * pow(b, k) - c", "b * k"], ["c % b != 0", "c * pow(b, k) <= 3000"],
      ["log<sub>{b}</sub> {=c*pow(b,k)} − log<sub>{b}</sub> {c} işleminin sonucu kaçtır?", "What is log<sub>{b}</sub> {=c*pow(b,k)} − log<sub>{b}</sub> {c}?", "Wie groß ist log<sub>{b}</sub> {=c*pow(b,k)} − log<sub>{b}</sub> {c}?"],
      ["= log<sub>{b}</sub> ({=c*pow(b,k)} / {c}) = log<sub>{b}</sub> {=pow(b,k)} = {y}"], {}),
    K({ b: ar(2, 6), p: ar(1, 4), q: ar(2, 6) }, "pow(b, q) - pow(b, p)", ["pow(b, q - p)", "pow(b, q - 1)", "pow(b, q) + pow(b, p)", "pow(b, p + q)"], ["q > p", "q - p <= 3", "pow(b, q) <= 1300"],
      ["Grafiği verilen y = {b}<sup>x</sup> eğrisi üzerindeki A ve B noktalarının apsisleri {p} ve {q} olarak veriliyor. Bu iki noktanın ordinatları farkı kaçtır?", "A and B lie on the curve y = {b}<sup>x</sup> shown; their x-coordinates are {p} and {q}. What is the difference of their y-coordinates?", "A und B liegen auf der abgebildeten Kurve y = {b}<sup>x</sup>; ihre x-Koordinaten sind {p} und {q}. Wie groß ist die Differenz ihrer y-Koordinaten?"],
      ["{b}<sup>{q}</sup> − {b}<sup>{p}</sup> = {=pow(b,q)} − {=pow(b,p)} = {y}"],
      { figure: (u, f) => { const m = u.b ** u.q, E = eksen(f, { x: [-0.8, u.q + 0.5], y: [0, m * 1.3], w: 280, h: 190, sol: 24 }).cerceve(); E.s.add(f.line(E.X(u.p), E.Y(u.b ** u.p), E.X(u.p), E.Y(0), "dash"), f.line(E.X(u.q), E.Y(m), E.X(u.q), E.Y(0), "dash")); return E.fn((x) => u.b ** x, undefined, undefined, "plot", 160).nk(u.p, u.b ** u.p).nk(u.q, m).xt(u.p).xt(u.q).yaz(u.p, u.b ** u.p, "A", -9, -12, { cls: "b" }).yaz(u.q, m, "B", -12, -4, { cls: "b" }).s; } }),
    K({ b: ar(2, 9), r: ar(3, 4), m: ar(1, 12) }, "m", ["(r - 1) * m", "(r - 1) * m / r", "r * m", "r * m - 1"], ["pow(b, r) <= 800", TAM("(r - 1) * m / r", 2)],
      ["{=pow(b,r)}<sup>x</sup> = {b}<sup>x + {=(r-1)*m}</sup> eşitliğini sağlayan x kaçtır?", "Which x satisfies {=pow(b,r)}<sup>x</sup> = {b}<sup>x + {=(r-1)*m}</sup>?", "Für welches x gilt {=pow(b,r)}<sup>x</sup> = {b}<sup>x + {=(r-1)*m}</sup>?"],
      ["{b}<sup>{r}x</sup> = {b}<sup>x + {=(r-1)*m}</sup>", "{r}x = x + {=(r-1)*m} ⇒ x = {y}"], { decimals: 2 }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-log-gunluk-orta", "mat-logaritma", 11, 2, [
    K({ p: ar(1, 5), q: ar(1, 4) }, "0.301 * p + 0.477 * q", ["0.477 * p + 0.301 * q", "0.301 * (p + q)", "0.778 * (p + q)", "0.301 * 0.477 * p * q"], ["p != q", "pow(2, p) * pow(3, q) <= 3000", "pow(2, p) * pow(3, q) >= 12"],
      ["log 2 ≈ {=0.301:3} ve log 3 ≈ {=0.477:3} olduğuna göre log {=pow(2,p)*pow(3,q)} yaklaşık kaçtır?", "Given log 2 ≈ {=0.301:3} and log 3 ≈ {=0.477:3}, what is log {=pow(2,p)*pow(3,q)} approximately?", "Es ist log 2 ≈ {=0.301:3} und log 3 ≈ {=0.477:3}. Wie groß ist log {=pow(2,p)*pow(3,q)} ungefähr?"],
      ["{=pow(2,p)*pow(3,q)} = 2<sup>{p}</sup> · 3<sup>{q}</sup>", "{p} · {=0.301:3} + {q} · {=0.477:3} = {y:3}"], { decimals: 3 }),
    K({ b: ar(2, 9), c: ar(5, 400) }, "2 * floor(sqrt(c)) + 1", ["floor(sqrt(c))", "2 * floor(sqrt(c))", "2 * floor(sqrt(c)) + 3", "c - 1"], ["abs(sqrt(c) - round(sqrt(c))) > 0.001", "c >= 6"],
      ["f(x) = log<sub>{b}</sub>({c} − x²) fonksiyonunun tanım kümesinde kaç tam sayı vardır?", "How many integers are in the domain of f(x) = log<sub>{b}</sub>({c} − x²)?", "Wie viele ganze Zahlen enthält die Definitionsmenge von f(x) = log<sub>{b}</sub>({c} − x²)?"],
      ["{c} − x² > 0 ⇒ x² < {c}", ["En büyük tam sayı {=floor(sqrt(c))}, en küçüğü −{=floor(sqrt(c))}.", "The largest integer is {=floor(sqrt(c))}, the smallest is −{=floor(sqrt(c))}.", "Die größte ganze Zahl ist {=floor(sqrt(c))}, die kleinste −{=floor(sqrt(c))}."], "2 · {=floor(sqrt(c))} + 1 = {y}"], {}),
    K({ b: ar(2, 6), c: ar(3, 9), k: ar(2, 4) }, "pow(c, k) - pow(b, k)", ["pow(c - b, k)", "k * (c - b)", "pow(c, k) + pow(b, k)", "pow(c, k - 1) - pow(b, k - 1)"], ["c > b", "pow(c, k) <= 1300", "c - b <= 4"],
      ["Şekilde y = {k} doğrusu, y = log<sub>{b}</sub> x eğrisini A'da, y = log<sub>{c}</sub> x eğrisini B'de kesiyor. |AB| kaç birimdir?", "In the figure the line y = {k} meets the curve y = log<sub>{b}</sub> x at A and the curve y = log<sub>{c}</sub> x at B. What is |AB|, in units?", "In der Abbildung schneidet die Gerade y = {k} die Kurve y = log<sub>{b}</sub> x in A und die Kurve y = log<sub>{c}</sub> x in B. Wie lang ist |AB|, in Einheiten?"],
      ["A: x = {b}<sup>{k}</sup> = {=pow(b,k)}", "B: x = {c}<sup>{k}</sup> = {=pow(c,k)}", "|AB| = {=pow(c,k)} − {=pow(b,k)} = {y}"],
      { figure: (u, f) => { const A = u.b ** u.k, B = u.c ** u.k, X = B * 1.25, E = eksen(f, { x: [0, X], y: [-0.8, u.k * 1.45], w: 300, h: 200, sol: 26 }).cerceve(); return E.fn((x) => L(x, u.b), X * 0.001, X, "ln", 600).fn((x) => L(x, u.c), X * 0.001, X, "plot", 600).fn(() => u.k, 0, X, "dash", 2).nk(A, u.k).nk(B, u.k).yt(u.k).yaz(A, u.k, "A", -4, -12, { cls: "b" }).yaz(B, u.k, "B", 4, 14, { cls: "b" }).s; } }),
    K({ f0: v(55, 65, 82, 98, 110, 131, 147, 165, 196, 220, 247), k: ar(1, 5) }, "12 * k", ["k", "6 * k", "12 * (k + 1)", "pow(2, k)"], ["f0 * pow(2, k) <= 4200"],
      ["Piyanoda ardışık 12 tuş (12 yarım ton) yukarı çıkıldığında sesin frekansı iki katına çıkar. Frekansı {f0} Hz olan tuştan frekansı {=f0*pow(2,k)} Hz olan tuşa ulaşmak için kaç yarım ton yukarı çıkılır?", "On a piano, going up 12 consecutive keys (12 semitones) doubles the frequency. How many semitones up is the key with frequency {=f0*pow(2,k)} Hz from the key with frequency {f0} Hz?", "Auf dem Klavier verdoppelt sich die Frequenz, wenn man 12 Tasten (12 Halbtöne) höher geht. Wie viele Halbtöne liegt die Taste mit {=f0*pow(2,k)} Hz über der Taste mit {f0} Hz?"],
      ["2<sup>n/12</sup> = {=f0*pow(2,k)} / {f0} = {=pow(2,k)} = 2<sup>{k}</sup>", "n = 12 · {k} = {y}"], {}),
    K({ b: ar(2, 9), k: ar(1, 5) }, "pow(b, 2 * k)", ["pow(b, k)", "pow(b, 3 * k)", "pow(b, 2 * k + 1)", "3 * k * b"], ["pow(b, 2 * k) <= 7000"],
      ["log<sub>{b}</sub> x + log<sub>{=b*b}</sub> x = {=3*k} denkleminin kökü kaçtır?", "What is the root of log<sub>{b}</sub> x + log<sub>{=b*b}</sub> x = {=3*k}?", "Wie groß ist die Lösung von log<sub>{b}</sub> x + log<sub>{=b*b}</sub> x = {=3*k}?"],
      ["log<sub>{=b*b}</sub> x = (log<sub>{b}</sub> x) / 2", "3/2 · log<sub>{b}</sub> x = {=3*k} ⇒ log<sub>{b}</sub> x = {=2*k}", "x = {b}<sup>{=2*k}</sup> = {y}"], {}),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-log-gunluk-zor", "mat-logaritma", 11, 3, [
    K({ b: ar(2, 6), k: ar(2, 6), a: ar(1, 9) }, "pow(b, k) - 1", ["pow(b, k) + a", "pow(b, k - 1)", "b * k", "2 * pow(b, k)"], ["pow(b, k) <= 1300"],
      ["log<sub>1/{b}</sub>(x − {a}) > −{k} eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy log<sub>1/{b}</sub>(x − {a}) > −{k}?", "Wie viele ganze Zahlen erfüllen log<sub>1/{b}</sub>(x − {a}) > −{k}?"],
      [["Taban 1'den küçük olduğundan eşitsizlik yön değiştirir: 0 < x − {a} < {b}<sup>{k}</sup>", "The base is less than 1, so the inequality is reversed: 0 < x − {a} < {b}<sup>{k}</sup>", "Die Basis ist kleiner als 1, also dreht sich das Zeichen um: 0 < x − {a} < {b}<sup>{k}</sup>"], "{a} < x < {=a+pow(b,k)}", "{=pow(b,k)} − 1 = {y}"], {}),
    K({ b: ar(2, 7), p: ar(3, 7), q: ar(1, 4) }, "pow(b, p - q)", ["pow(b, p + q)", "pow(b, p)", "pow(b, p * q)", "p - q"], ["p - q >= 2", "pow(b, p) <= 20000", "p * q != p + q", "pow(b, p * q) <= 10000000", "q >= 2"],
      ["x<sup>log<sub>{b}</sub> x</sup> = {b}<sup>{=p*q}</sup> · x<sup>{=p-q}</sup> denkleminin köklerinin çarpımı kaçtır?", "What is the product of the roots of x<sup>log<sub>{b}</sub> x</sup> = {b}<sup>{=p*q}</sup> · x<sup>{=p-q}</sup>?", "Wie groß ist das Produkt der Lösungen von x<sup>log<sub>{b}</sub> x</sup> = {b}<sup>{=p*q}</sup> · x<sup>{=p-q}</sup>?"],
      ["t = log<sub>{b}</sub> x:  t² = {=p*q} + {=p-q}t", "(t − {p})(t + {q}) = 0", "x₁x₂ = {b}<sup>{p}</sup> · {b}<sup>−{q}</sup> = {b}<sup>{=p-q}</sup> = {y}"], {}),
    K({ m: ar(2, 12), n: ar(6, 200) }, "n - m * m", ["n", "n - 2 * m + 1", "m * m", "n - m"], ["n > m * m + 1", "n - m * m <= 60"],
      ["f(x) = 4<sup>x</sup> − {m} · 2<sup>x+1</sup> + {n} fonksiyonunun en küçük değeri kaçtır?", "What is the minimum value of f(x) = 4<sup>x</sup> − {m} · 2<sup>x+1</sup> + {n}?", "Wie groß ist der kleinste Wert von f(x) = 4<sup>x</sup> − {m} · 2<sup>x+1</sup> + {n}?"],
      ["t = 2<sup>x</sup> > 0:  t² − {=2*m}t + {n} = (t − {m})² + {=n-m*m}", "t = {m} ⇒ f = {y}"], {}),
    K({ b: ar(2, 12), k: ar(2, 9) }, "k", ["k + 1", "pow(b, k) - 1", "k - 1", "b * k"], ["pow(b, k) <= 1100", "k - 1 >= 1"],
      ["log<sub>{b}</sub> (2/1) + log<sub>{b}</sub> (3/2) + log<sub>{b}</sub> (4/3) + … + log<sub>{b}</sub> ({=pow(b,k)}/{=pow(b,k)-1}) toplamı kaçtır?", "What is the sum log<sub>{b}</sub> (2/1) + log<sub>{b}</sub> (3/2) + log<sub>{b}</sub> (4/3) + … + log<sub>{b}</sub> ({=pow(b,k)}/{=pow(b,k)-1})?", "Wie groß ist die Summe log<sub>{b}</sub> (2/1) + log<sub>{b}</sub> (3/2) + log<sub>{b}</sub> (4/3) + … + log<sub>{b}</sub> ({=pow(b,k)}/{=pow(b,k)-1})?"],
      [["Çarpımda ardışık paylar ve paydalar sadeleşir.", "In the product, consecutive numerators and denominators cancel.", "Im Produkt kürzen sich aufeinanderfolgende Zähler und Nenner."], "log<sub>{b}</sub> {=pow(b,k)} = {y}"], {}),
    K({ b: ar(2, 5), p: ar(1, 4), q: ar(2, 6) }, "((pow(b, q) - 1) * p - (pow(b, p) - 1) * q) / 2", ["(pow(b, q) - 1) * p - (pow(b, p) - 1) * q", "(pow(b, q) - 1) * q / 2", "(pow(b, q) - pow(b, p)) * (q - p) / 2", "(pow(b, q) - 1) * p / 2"], ["q > p", "pow(b, q) <= 300", "q <= p + 3", "pow(b, q) >= 8"],
      ["Köşeleri y = log<sub>{b}</sub> x eğrisi üzerinde olan ABC üçgeninde A(1, 0), B({=pow(b,p)}, {p}) ve C({=pow(b,q)}, {q}) noktalarıdır. Üçgenin alanı kaç birimkaredir?", "The vertices of triangle ABC lie on the curve y = log<sub>{b}</sub> x: A(1, 0), B({=pow(b,p)}, {p}) and C({=pow(b,q)}, {q}). What is its area, in square units?", "Die Ecken des Dreiecks ABC liegen auf der Kurve y = log<sub>{b}</sub> x: A(1, 0), B({=pow(b,p)}, {p}) und C({=pow(b,q)}, {q}). Wie groß ist die Fläche, in Flächeneinheiten?"],
      ["AB = ({=pow(b,p)-1}, {p}),  AC = ({=pow(b,q)-1}, {q})", "S = |{=pow(b,p)-1} · {q} − {=pow(b,q)-1} · {p}| / 2 = {y}"],
      { decimals: 1, figure: (u, f) => { const X = u.b ** u.q * 1.12, E = eksen(f, { x: [0, X], y: [-0.7, u.q * 1.2], w: 300, h: 210, sol: 22 }), P = [[1, 0], [u.b ** u.p, u.p], [u.b ** u.q, u.q]]; E.s.add(f.poly(P.map((t) => [E.X(t[0]), E.Y(t[1])]), "liq"), f.polyline([...P, P[0]].map((t) => [E.X(t[0]), E.Y(t[1])]), "ln")); E.cerceve().fn((x) => L(x, u.b), X * 0.001, X, "plot", 700); P.forEach((t) => E.nk(t[0], t[1])); return E.yaz(1, 0, "A", 8, 13, { cls: "b" }).yaz(P[1][0], P[1][1], "B", -8, -12, { cls: "b" }).yaz(P[2][0], P[2][1], "C", 2, -13, { cls: "b" }).s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-log-gunluk", "mat-logaritma", 11, 2, [
    { vars: { b: v(2, 3, 4, 5), C: ar(1, 8), n: ar(3, 6), k: ar(1, 3) }, where: ["k < n", "C * pow(b, n) <= 4000", "C * pow(b, n) >= 60"],
      text: ["Kirli su, art arda dizilmiş eş filtrelerden geçiriliyor; her filtre kirletici miktarını 1/{b} katına indiriyor. Girişte 1 L suda {=C*pow(b,n)} mg kirletici vardır.", "Dirty water flows through identical filters one after another; each filter reduces the pollutant to 1/{b} of its amount. At the inlet, 1 L of water contains {=C*pow(b,n)} mg of pollutant.", "Schmutzwasser fließt nacheinander durch gleiche Filter; jeder verringert den Schadstoff auf 1/{b} seiner Menge. Am Einlass enthält 1 L Wasser {=C*pow(b,n)} mg Schadstoff."],
      figure: (u, f) => { const s = f.svg(300, 92); s.add(f.line(8, 32, 292, 32, "ln"), f.line(8, 60, 292, 60, "ln")); [70, 140, 210].forEach((x) => s.add(f.rect(x, 22, 20, 48, "liq"), f.rect(x, 22, 20, 48, "ln thick"))); s.add(f.arrow(14, 46, 58, 46, "acc", 8), f.arrow(242, 46, 288, 46, "acc", 8)); return s; },
      parts: [M("mg", "C * pow(b, n - k)", 0, ["1 L suda, {k} filtreden sonra kaç mg kirletici kalır?", "How many mg of pollutant are left in 1 L after {k} filters?", "Wie viel mg Schadstoff bleiben in 1 L nach {k} Filtern?"], eT("{=C*pow(b,n)} / {b}<sup>{k}</sup> = {=C*pow(b,n-k)} mg")), M("", "n", 0, ["Miktarın {C} mg'a inmesi için kaç filtre gerekir?", "How many filters are needed to bring it down to {C} mg?", "Wie viele Filter sind nötig, damit nur {C} mg bleiben?"], eT("{b}<sup>n</sup> = {=pow(b,n)} ⇒ n = log<sub>{b}</sub> {=pow(b,n)} = {n}")), M("mg", "C * (pow(b, n) - pow(b, n - 1))", 0, ["İlk filtre 1 L sudan kaç mg kirletici tutar?", "How many mg does the first filter remove from 1 L?", "Wie viel mg hält der erste Filter aus 1 L zurück?"], eT("{=C*pow(b,n)} − {=C*pow(b,n-1)} = {=C*(pow(b,n)-pow(b,n-1))} mg"))] },
    { vars: { b: ar(2, 6), k: ar(1, 4), m: ar(2, 6), N: ar(1, 6) }, where: ["m > k", "pow(b, m) <= 1300", "N > k", "N != m", "pow(b, N) <= 1300"],
      text: ["Grafiği verilen fonksiyon f(x) = {b}<sup>x</sup> − {=pow(b,k)} kuralıyla tanımlıdır.", "The function whose graph is shown is f(x) = {b}<sup>x</sup> − {=pow(b,k)}.", "Die Funktion mit dem abgebildeten Graphen ist f(x) = {b}<sup>x</sup> − {=pow(b,k)}."],
      figure: (u, f) => { const c = u.b ** u.k; return eksen(f, { x: [-2, u.k + 1.05], y: [-1.35 * c, c * 1.6], w: 290, h: 200, sol: 20 }).cerceve().fn((x) => u.b ** x - c, -2, undefined, "plot", 300).fn(() => -c, -2, undefined, "dash", 2).s; },
      parts: [M("", "k", 0, ["Grafik x eksenini hangi apsisli noktada keser?", "At which x does the graph meet the x-axis?", "Bei welchem x schneidet der Graph die x-Achse?"], eT("{b}<sup>x</sup> = {=pow(b,k)} ⇒ x = {k}")), M("", "pow(b, m) - pow(b, k)", 0, ["f({m}) kaçtır?", "What is f({m})?", "Wie groß ist f({m})?"], eT("{=pow(b,m)} − {=pow(b,k)} = {=pow(b,m)-pow(b,k)}")), M("", "N", 0, ["f⁻¹({=pow(b,N)-pow(b,k)}) kaçtır?", "What is f⁻¹({=pow(b,N)-pow(b,k)})?", "Wie groß ist f⁻¹({=pow(b,N)-pow(b,k)})?"], eT("{b}<sup>x</sup> = {=pow(b,N)-pow(b,k)} + {=pow(b,k)} = {=pow(b,N)} ⇒ x = {N}"))] },
    { vars: { b: ar(2, 9), n: ar(2, 6), m: ar(2, 8), N: ar(30, 900) }, where: ["m != n", "pow(b, n) <= 5000", "pow(b, m) <= 20000", "pow(b, m) >= 20", "abs(ln(N) / ln(b) - round(ln(N) / ln(b))) > 0.03"],
      text: ["Bir depoda raf kodları, {b} farklı simgeyle yazılıyor; bir kodda aynı simge birden çok kez kullanılabiliyor ve bütün kodların uzunluğu eşittir.", "In a warehouse the shelf codes are written with {b} different symbols; a symbol may be used more than once in a code, and all codes have the same length.", "In einem Lager bestehen die Regalcodes aus {b} verschiedenen Zeichen; ein Zeichen darf mehrfach vorkommen, und alle Codes sind gleich lang."],
      parts: [M("", "pow(b, n)", 0, ["Uzunluğu {n} olan kaç farklı kod yazılabilir?", "How many different codes of length {n} are possible?", "Wie viele verschiedene Codes der Länge {n} gibt es?"], eT("{b}<sup>{n}</sup> = {=pow(b,n)}")), M("", "m", 0, ["Tam {=pow(b,m)} farklı kod yazılabiliyorsa kod uzunluğu kaçtır?", "Exactly {=pow(b,m)} different codes are possible. How long are they?", "Genau {=pow(b,m)} verschiedene Codes sind möglich. Wie lang sind sie?"], eT("log<sub>{b}</sub> {=pow(b,m)} = {m}")), M("", "ceil(ln(N) / ln(b))", 0, ["Depodaki {N} rafa farklı kod verebilmek için kod uzunluğu en az kaç olmalıdır?", "What is the shortest code length that gives {N} shelves different codes?", "Wie lang müssen die Codes mindestens sein, damit {N} Regale verschiedene Codes bekommen?"], eT("{b}<sup>{=ceil(ln(N)/ln(b))-1}</sup> = {=pow(b,ceil(ln(N)/ln(b))-1)} < {N} < {=pow(b,ceil(ln(N)/ln(b)))} = {b}<sup>{=ceil(ln(N)/ln(b))}</sup>"))] },
    { vars: { A: ar(8, 18), m: ar(1, 3), r: ar(1, 3) }, where: ["m != r"],
      text: ["Bir depremde açığa çıkan enerji E (joule) ile depremin büyüklüğü M arasında log E = {=4.8:1} + {=1.5:1}M bağıntısı vardır.", "The energy E (in joules) released by an earthquake of magnitude M satisfies log E = {=4.8:1} + {=1.5:1}M.", "Für die Energie E (in Joule) eines Erdbebens der Magnitude M gilt log E = {=4.8:1} + {=1.5:1}M."],
      parts: [M("", "4.8 + 0.6 * A", 1, ["Büyüklüğü {=A*2/5:1} olan bir deprem için log E kaçtır?", "What is log E for an earthquake of magnitude {=A*2/5:1}?", "Wie groß ist log E für ein Beben der Magnitude {=A*2/5:1}?"], eT("{=4.8:1} + {=1.5:1} · {=A*2/5:1} = {=4.8+0.6*A:1}")), M("", "pow(1000, m)", 0, ["Büyüklük {=2*m} artarsa enerji kaç katına çıkar?", "By what factor does the energy grow when the magnitude rises by {=2*m}?", "Um welchen Faktor wächst die Energie, wenn die Magnitude um {=2*m} steigt?"], eT("10<sup>{=1.5:1} · {=2*m}</sup> = 10<sup>{=3*m}</sup> = {=pow(1000,m)}")), M("", "2 * r", 0, ["Enerjisi {=pow(1000,r)} kat olan depremin büyüklüğü kaç fazladır?", "The energy of another earthquake is {=pow(1000,r)} times as large. By how much is its magnitude larger?", "Ein anderes Beben hat die {=pow(1000,r)}-fache Energie. Um wie viel ist seine Magnitude größer?"], eT("{=1.5:1} · ΔM = {=3*r} ⇒ ΔM = {=2*r}"))] },
    { vars: { n: ar(1, 4), m: ar(3, 9), G: v(80, 160, 240, 320), s: ar(2, 40) }, where: ["m > n + 1", "s % 4 == 0"],
      text: ["A0 kâğıdının alanı 1 m²'dir. Bir kâğıt ortadan ikiye bölününce bir sonraki boy elde edilir: A0'dan iki A1, A1'den iki A2, … çıkar.", "A sheet of A0 paper has an area of 1 m². Cutting a sheet in half gives the next size: A0 gives two A1 sheets, A1 gives two A2 sheets, and so on.", "Ein A0-Blatt hat die Fläche 1 m². Halbiert man ein Blatt, erhält man die nächste Größe: Aus A0 werden zwei A1-Blätter, aus A1 zwei A2-Blätter usw."],
      figure: (u, f) => { const W = 150, H = 212, s = f.svg(W + 20, H + 20), o = 10; s.add(f.rect(o, o, W, H, "ln thick"), f.line(o, o + H / 2, o + W, o + H / 2, "ln"), f.line(o + W / 2, o + H / 2, o + W / 2, o + H, "ln"), f.line(o + W / 2, o + 0.75 * H, o + W, o + 0.75 * H, "ln"), f.text(o + W / 2, o + H / 4, "A1", { size: 15 }), f.text(o + W / 4, o + 0.75 * H, "A2", { size: 14 }), f.text(o + 0.75 * W, o + 0.625 * H, "A3", { size: 13 })); return s; },
      parts: [M("cm²", "10000 / pow(2, n)", 0, ["Bir A{n} kâğıdının alanı kaç cm²'dir?", "What is the area of an A{n} sheet, in cm²?", "Wie groß ist die Fläche eines A{n}-Blatts, in cm²?"], eT("10 000 / 2<sup>{n}</sup> = {=10000/pow(2,n)} cm²")), M("", "pow(2, m - n)", 0, ["Bir A{n} kâğıdından kaç A{m} kâğıdı çıkar?", "How many A{m} sheets can be cut from one A{n} sheet?", "Wie viele A{m}-Blätter erhält man aus einem A{n}-Blatt?"], eT("2<sup>{m} − {n}</sup> = {=pow(2,m-n)}")), M("g", "s * G / 16", 0, ["Metrekaresi {G} g olan kâğıttan yapılmış {s} adet A4 kaç g gelir?", "Paper has a mass of {G} g per square metre. What is the mass of {s} sheets of A4, in g?", "Papier wiegt {G} g pro Quadratmeter. Wie viel wiegen {s} Blätter A4, in g?"], eT("{s} · {G} / 2<sup>4</sup> = {=s*G/16} g"))] },
  ]);
})();
