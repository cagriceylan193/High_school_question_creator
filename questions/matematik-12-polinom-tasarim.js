// MATEMATİK · 12. sınıf polinom ve rasyonel ifadeler: değer, katsayı, sadeleştirme, eşitsizlik, kök bağıntıları, açık uçlu rasyonel modeller (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-12-polinom-tasarim.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  kalip("mat-12-polinom-tasarim-kolay", "mat-polinom", 12, 1, [
    K({ a: ar(1, 9), b: ar(3, 14), c: ar(2, 9), r: ar(1, 20) }, "(b - a) * c + r", ["b * c + r", "(b - a) * c", "c + r", "(b + a) * c + r"], ["b - a >= 2", "b != r"],
      ["P(x) = (x − {a}) · Q(x) + {r} ve Q({b}) = {c} olduğuna göre P({b}) kaçtır?", "P(x) = (x − {a}) · Q(x) + {r} and Q({b}) = {c}. What is P({b})?", "Es ist P(x) = (x − {a}) · Q(x) + {r} und Q({b}) = {c}. Wie groß ist P({b})?"],
      ["P({b}) = ({b} − {a}) · {c} + {r}", "= {=b-a} · {c} + {r} = {y}"]),
    K({ a: ar(2, 30), t: ar(3, 70) }, "t + a", ["t - a", "t * t - a * a", "t * a", "t + 2 * a"], ["t > a + 1", "t <= 3 * a"],
      ["x = {t} için (x² − {=a*a}) / (x − {a}) ifadesinin değeri kaçtır?", "What is the value of (x² − {=a*a}) / (x − {a}) for x = {t}?", "Welchen Wert hat (x² − {=a*a}) / (x − {a}) für x = {t}?"],
      ["(x − {a})(x + {a}) / (x − {a}) = x + {a}", "{t} + {a} = {y}"]),
    K({ a: ar(2, 9), b: ar(2, 9), c: ar(2, 9) }, "a * b * c", ["a + b + c", "a * b + a * c + b * c", "a * b + c", "(a + 1) * (b + 1) * (c + 1)"], ["a < b", "b < c"],
      ["P(x) = (x + {a})(x + {b})(x + {c}) polinomunun sabit terimi kaçtır?", "What is the constant term of P(x) = (x + {a})(x + {b})(x + {c})?", "Wie lautet das konstante Glied von P(x) = (x + {a})(x + {b})(x + {c})?"],
      ["P(0) = {a} · {b} · {c} = {y}"]),
    K({ a: ar(1, 5), b: ar(2, 9), t: ar(2, 8) }, "t * (t + a) * (t + b)", ["t * t * t + a * b", "t * t + (a + b) * t", "(t + a) * (t + b)", "t * t * t + a + b"], ["a < b"],
      ["Boyutları x, x + {a} ve x + {b} dm olan dikdörtgenler prizması biçimli bir akvaryumun hacmi V(x) polinomuyla veriliyor. V({t}) kaç dm³'tür?", "An aquarium is a rectangular box with dimensions x, x + {a} and x + {b} dm; its volume is given by the polynomial V(x). What is V({t}), in dm³?", "Ein Aquarium ist ein Quader mit den Maßen x, x + {a} und x + {b} dm; sein Volumen ist das Polynom V(x). Wie groß ist V({t}), in dm³?"],
      ["V(x) = x(x + {a})(x + {b})", "{t} · {=t+a} · {=t+b} = {y} dm³"],
      { unit: "dm³", figure: (u, f) => { const s = f.svg(270, 170), x = 26, y = 140, W = 150, H = 82, q = 46, r = 32; s.add(f.poly([[x, y], [x + W, y], [x + W + q, y - r], [x + W + q, y - r - H * 0.72], [x + q, y - r - H * 0.72], [x, y - H * 0.72]], "liq"), f.rect(x, y - H, W, H, "ln"), f.polyline([[x, y - H], [x + q, y - H - r], [x + W + q, y - H - r], [x + W, y - H]], "ln"), f.polyline([[x + W + q, y - H - r], [x + W + q, y - r], [x + W, y]], "ln"), f.line(x, y - H * 0.72, x + W, y - H * 0.72, "acc"), f.line(x + W, y - H * 0.72, x + W + q, y - r - H * 0.72, "acc"), f.text(x + W / 2, y + 15, `x + ${u.b}`, { size: 13 }), f.text(x + W + q + 7, y - r - H / 2, "x", { size: 13, a: "start" }), f.text(x + W + q / 2 + 10, y - r / 2 + 11, `x + ${u.a}`, { size: 13, a: "start" })); return s; } }),
    K({ b: ar(1, 12), c: ar(3, 20), a: ar(2, 25) }, "b + c", ["a", "b * c", "a + b + c", "c - b"], ["b < c", "a != b", "a != c", "a != b + c", "c - b >= 2"],
      ["f(x) = (x − {a}) / (x² − {=b+c}x + {=b*c}) ifadesini tanımsız yapan x değerlerinin toplamı kaçtır?", "What is the sum of the values of x for which f(x) = (x − {a}) / (x² − {=b+c}x + {=b*c}) is not defined?", "Wie groß ist die Summe der x-Werte, für die f(x) = (x − {a}) / (x² − {=b+c}x + {=b*c}) nicht definiert ist?"],
      ["x² − {=b+c}x + {=b*c} = (x − {b})(x − {c}) = 0", "x = {b}, x = {c};  {b} + {c} = {y}"]),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-polinom-tasarim-orta", "mat-polinom", 12, 2, [
    K({ a: ar(2, 9), b: ar(2, 15), c: ar(2, 9), d: ar(2, 15) }, "a * c + b + d", ["a * c", "b + d", "a * d + b * c", "a + c + b * d"], ["a != c", "b != d"],
      ["(x² + {a}x + {b})(x² + {c}x + {d}) çarpımında x²'li terimin katsayısı kaçtır?", "What is the coefficient of x² in the product (x² + {a}x + {b})(x² + {c}x + {d})?", "Wie groß ist der Koeffizient von x² im Produkt (x² + {a}x + {b})(x² + {c}x + {d})?"],
      ["x² · {d} + {a}x · {c}x + {b} · x²", "{d} + {=a*c} + {b} = {y}"]),
    K({ a: ar(2, 6), b: ar(1, 8) }, "3 * a * a * b + b * b * b", ["(a + b) * (a + b) * (a + b)", "a * a * a + b * b * b", "3 * a * a * b", "3 * a * b * b + b * b * b"], ["a != b"],
      ["P(x) = ({a}x + {b})³ polinomunun çift dereceli terimlerinin katsayıları toplamı (sabit terim dâhil) kaçtır?", "What is the sum of the coefficients of the even-degree terms of P(x) = ({a}x + {b})³, including the constant term?", "Wie groß ist die Summe der Koeffizienten der Glieder geraden Grades von P(x) = ({a}x + {b})³, das konstante Glied eingeschlossen?"],
      ["(P(1) + P(−1)) / 2", "P(1) = {=(a+b)*(a+b)*(a+b)},  P(−1) = {=(b-a)*(b-a)*(b-a)}", "({=(a+b)*(a+b)*(a+b)} + ({=(b-a)*(b-a)*(b-a)})) / 2 = {y}"]),
    K({ k: ar(2, 6), a: ar(2, 9), b: ar(1, 20), t: ar(4, 14) }, "(t - k) * (t - k) + a * (t - k) + b", ["t * t + a * t + b", "(t + k) * (t + k) + a * (t + k) + b", "(t - k) * (t - k) + a * t + b", "(t - k) * (t - k) + b"], ["t - k >= 2"],
      ["P(x + {k}) = x² + {a}x + {b} olduğuna göre P({t}) kaçtır?", "If P(x + {k}) = x² + {a}x + {b}, what is P({t})?", "Es ist P(x + {k}) = x² + {a}x + {b}. Wie groß ist P({t})?"],
      ["x + {k} = {t} ⇒ x = {=t-k}", "{=t-k}² + {a} · {=t-k} + {b} = {y}"]),
    K({ b: ar(1, 20), c: ar(2, 9), k: ar(5, 25) }, "k - 1", ["k", "k + 1", "b + k", "b + k - 1"], ["b != 1"],
      ["{=c*k} / (x − {b}) > {c} eşitsizliğini sağlayan kaç farklı x tam sayısı vardır?", "How many integers x satisfy {=c*k} / (x − {b}) > {c}?", "Wie viele ganze Zahlen x erfüllen {=c*k} / (x − {b}) > {c}?"],
      ["x − {b} > 0,  x − {b} < {=c*k} / {c} = {k}", "{b} < x < {=b+k} ⇒ {k} − 1 = {y}"]),
    K({ a: ar(2, 9), b: ar(3, 12), x: ar(2, 20) }, "x", ["2 * x", "(a + b) * x / 2", "x + a", "a + b"], ["a < b", TAM("(a + b) * x / 2", 1), "x != a + b", "a != x"],
      ["Boyutları (x + {a}) cm ve (x + {b}) cm olan dikdörtgen bir kartondan, kenarı x cm olan bir kare kesilip çıkarılıyor. Kalan bölümün alanı {=(a+b)*x+a*b} cm² ise x kaçtır?", "From a rectangular card measuring (x + {a}) cm by (x + {b}) cm, a square with side x cm is cut out. The remaining part has an area of {=(a+b)*x+a*b} cm². What is x?", "Aus einer rechteckigen Pappe mit den Maßen (x + {a}) cm und (x + {b}) cm wird ein Quadrat der Seite x cm geschnitten. Der Rest hat die Fläche {=(a+b)*x+a*b} cm². Wie groß ist x?"],
      ["(x + {a})(x + {b}) − x² = {=a+b}x + {=a*b}", "{=a+b}x + {=a*b} = {=(a+b)*x+a*b} ⇒ x = {y}"],
      { decimals: 1, figure: (u, f) => { const k = Math.min(200 / (u.x + u.b), 116 / (u.x + u.a)), W = (u.x + u.b) * k, H = (u.x + u.a) * k, q = u.x * k, s = f.svg(W + 40, H + 34), x = 20, y = 18; s.add(f.poly([[x + q, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y + q], [x + q, y + q]], "liq"), f.poly([[x + q, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y + q], [x + q, y + q]], "ln thick"), f.polyline([[x, y + q], [x, y], [x + q, y]], "dash")); if (q > 24) s.add(f.text(x + q / 2, y + q / 2, "x²", { size: 13 })); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-polinom-tasarim-zor", "mat-polinom", 12, 3, [
    K({ a: ar(1, 4), b: ar(2, 6), c: ar(3, 8), d: ar(4, 11) }, "d * d + (d - a) * (d - b) * (d - c)", ["d * d", "(d - a) * (d - b) * (d - c)", "d * d * d", "d * d + (d - a) + (d - b) + (d - c)"], ["a < b", "b < c", "c < d", "(d - a) * (d - b) * (d - c) != d * d"],
      ["Baş katsayısı 1 olan üçüncü dereceden P(x) polinomu için P({a}) = {=a*a}, P({b}) = {=b*b} ve P({c}) = {=c*c} oluyor. P({d}) kaçtır?", "P(x) is a cubic polynomial with leading coefficient 1; P({a}) = {=a*a}, P({b}) = {=b*b} and P({c}) = {=c*c}. What is P({d})?", "P(x) ist ein Polynom dritten Grades mit dem Leitkoeffizienten 1; P({a}) = {=a*a}, P({b}) = {=b*b} und P({c}) = {=c*c}. Wie groß ist P({d})?"],
      [["P(x) − x² polinomunun kökleri {a}, {b} ve {c} sayılarıdır.", "The zeros of P(x) − x² are {a}, {b} and {c}.", "Die Nullstellen von P(x) − x² sind {a}, {b} und {c}."], "P(x) = x² + (x − {a})(x − {b})(x − {c})", "P({d}) = {=d*d} + {=(d-a)*(d-b)*(d-c)} = {y}"]),
    K({ n: ar(20, 99), a: ar(2, 12), b: ar(2, 15), t: ar(2, 7) }, "if(n % 2 == 0, a * t + b + 1, (a + 1) * t + b)", ["a * t + b", "a + b + 1", "a * t + b + 1 + t", "(a + b) * t + 1"], ["b != a * t"],
      ["P(x) = x<sup>{n}</sup> + {a}x + {b} polinomunun x² − 1 ile bölümünden kalan K(x) ise K({t}) kaçtır?", "K(x) is the remainder when P(x) = x<sup>{n}</sup> + {a}x + {b} is divided by x² − 1. What is K({t})?", "K(x) ist der Rest bei der Division von P(x) = x<sup>{n}</sup> + {a}x + {b} durch x² − 1. Wie groß ist K({t})?"],
      ["x² = 1 ⇒ x<sup>{n}</sup> → {if:n % 2 == 0|1|x}", "K(x) = {if:n % 2 == 0|{a}x + {=b+1}|{=a+1}x + {b}}", "K({t}) = {y}"]),
    K({ p: ar(1, 6), q: ar(2, 9), r: ar(3, 12) }, "(p * q + q * r + p * r) / (p * q * r)", ["(p + q + r) / (p * q * r)", "1 / (p * q * r)", "(p * q + q * r + p * r) / (p + q + r)", "(p * q * r) / (p * q + q * r + p * r)"], ["p < q", "q < r"],
      ["x³ − {=p+q+r}x² + {=p*q+q*r+p*r}x − {=p*q*r} = 0 denkleminin kökleri a, b ve c'dir. 1/a + 1/b + 1/c kaçtır?", "The solutions of x³ − {=p+q+r}x² + {=p*q+q*r+p*r}x − {=p*q*r} = 0 are a, b and c. What is 1/a + 1/b + 1/c?", "Die Lösungen von x³ − {=p+q+r}x² + {=p*q+q*r+p*r}x − {=p*q*r} = 0 sind a, b und c. Wie groß ist 1/a + 1/b + 1/c?"],
      ["(x − a)(x − b)(x − c) = x³ − (a + b + c)x² + (ab + bc + ca)x − abc", "1/a + 1/b + 1/c = (ab + bc + ca) / abc", "= {=p*q+q*r+p*r}/{=p*q*r} = {=(p*q+q*r+p*r)/(p*q*r):k}"], { kesir: true, decimals: 6 }),
    K({ a: ar(2, 15), b: ar(2, 20) }, "b", ["a + b", "a", "a * b", "b - a"], ["a != b", "b != 2 * a"],
      ["x² / (x − {a}) = ({=a+b}x − {=a*b}) / (x − {a}) denkleminin gerçek çözümlerinin toplamı kaçtır?", "What is the sum of the real solutions of x² / (x − {a}) = ({=a+b}x − {=a*b}) / (x − {a})?", "Wie groß ist die Summe der reellen Lösungen von x² / (x − {a}) = ({=a+b}x − {=a*b}) / (x − {a})?"],
      ["x² − {=a+b}x + {=a*b} = 0 ⇒ x = {a}  ∨  x = {b}", ["x = {a} paydayı sıfır yapar, çözüm değildir.", "x = {a} makes the denominator zero, so it is not a solution.", "x = {a} macht den Nenner null und ist keine Lösung."], "x = {y}"]),
    K({ a: ar(1, 5), b: ar(1, 5), c: ar(3, 10) }, "c", ["a + b", "c - b", "b - a + c", "a * b * c"], ["c >= b + 2", "a + b != c", "a != b", "a * b * c != c"],
      ["Şekilde y = x³ − {=b+c-a}x² + 2 eğrisi ile bir d doğrusu üç noktada kesişiyor. Bu noktalardan ikisinin apsisleri −{a} ve {b} ise üçüncüsünün apsisi (k) kaçtır?", "In the figure, the curve y = x³ − {=b+c-a}x² + 2 and a line d meet at three points. Two of these have the x-coordinates −{a} and {b}. What is the x-coordinate (k) of the third?", "In der Abbildung schneiden sich die Kurve y = x³ − {=b+c-a}x² + 2 und eine Gerade d in drei Punkten. Zwei davon haben die x-Koordinaten −{a} und {b}. Welche x-Koordinate (k) hat der dritte?"],
      [["d: y = mx + n ise x³ − {=b+c-a}x² − mx + 2 − n = 0; köklerin toplamı {=b+c-a} olur.", "With d: y = mx + n, x³ − {=b+c-a}x² − mx + 2 − n = 0; the sum of the solutions is {=b+c-a}.", "Mit d: y = mx + n gilt x³ − {=b+c-a}x² − mx + 2 − n = 0; die Summe der Lösungen ist {=b+c-a}."], "−{a} + {b} + k = {=b+c-a} ⇒ k = {y}"],
      { figure: (u, f) => { const { a, b, c } = u, S = b + c - a, m = -(-a * b - a * c + b * c), n = 2 - a * b * c, g = (x) => x * x * x - S * x * x + 2, d = (x) => m * x + n, L = Array.from({ length: 61 }, (_, i) => g(-a - 0.25 + ((c + a + 0.6) * i) / 60)), lo = Math.min(...L), hi = Math.max(...L), p = (hi - lo) * 0.12; const E = eksen(f, { x: [-a - 0.8, c + 1.2], y: [lo - p, hi + p], w: 290, h: 220, sol: 18 }).cerceve().fn(g, -a - 0.6, c + 0.7, "plot", 200).fn(d, -a - 0.7, c + 1, "acc", 60); [-a, b, c].forEach((t) => { E.nk(t, g(t)); E.s.add(f.line(E.X(t), E.Y(g(t)), E.X(t), E.Y(0), "dash")); }); E.yaz(c + 1, d(c + 1), "d", 7, 0, { cls: "b" }); return E.s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  const eT = (t) => [t, t, t];
  yazili("yazili-mat-12-polinom-tasarim", "mat-polinom", 12, 2, [
    { vars: { k: v(2, 3, 4, 6), t: v(1, 2, 3), m: ar(2, 15), A: "m * (t * t + k * k)" }, where: ["t < k", "k * k % t == 0", TAM("A * t / (t * t + k * k)", 0), "A <= 300", TAM("A / (2 * k)", 1)],
      text: ["Bir ilacın kandaki derişimi, alındıktan t saat sonra C(t) = {A}t / (t² + {=k*k}) (mg/L) ile veriliyor. Derişim önce artıyor, en büyük değerini t = {k} için alıyor, sonra azalıyor.", "The concentration of a drug in the blood t hours after it is taken is C(t) = {A}t / (t² + {=k*k}) (mg/L). It rises at first, is greatest at t = {k}, and then falls.", "Die Konzentration eines Medikaments im Blut t Stunden nach der Einnahme ist C(t) = {A}t / (t² + {=k*k}) (mg/L). Sie steigt zuerst, ist bei t = {k} am größten und fällt dann."],
      figure: (u, f) => { const g = (t) => (u.A * t) / (t * t + u.k * u.k), m = g(u.k); return eksen(f, { x: [0, 6 * u.k], y: [0, 1.2 * m], ax: "t (h)", ay: "C (mg/L)", w: 290, h: 170, sol: 24 }).cerceve().fn(g, 0, 6 * u.k, "plot", 120).xt(u.k).s; },
      parts: [M("mg/L", "m * t", 0, ["t = {t} için derişim kaç mg/L'dir?", "What is the concentration at t = {t}, in mg/L?", "Wie groß ist die Konzentration bei t = {t}, in mg/L?"], eT("{A} · {t} / ({=t*t} + {=k*k}) = {=m*t} mg/L")), M("mg/L", "A / (2 * k)", 1, ["Derişimin en büyük değeri kaç mg/L'dir?", "What is the greatest concentration, in mg/L?", "Wie groß ist die höchste Konzentration, in mg/L?"], eT("C({k}) = {A} · {k} / (2 · {=k*k}) = {=A/(2*k):1} mg/L")), M("h", "k * k / t", 0, ["Derişim, t = {t} anındaki değerine kaçıncı saatte yeniden iner?", "After how many hours does the concentration fall back to its value at t = {t}?", "Nach wie vielen Stunden sinkt die Konzentration wieder auf den Wert bei t = {t}?"], eT("{=m*t}(t² + {=k*k}) = {A}t ⇒ (t − {t})(t − {=k*k/t}) = 0 ⇒ t = {=k*k/t} h"))] },
    { vars: { n: ar(12, 40), k: ar(2, 10), e: ar(2, 12), T: "e * n * (n - k) / k * 5", z: ar(15, 45) }, where: ["n - k >= 8", "n % k == 0", "T <= 12000", "T >= 1500", "T % z == 0", "z != n", "z != n - k"],
      text: ["Bir okul gezisinde otobüsün {T} TL'lik ücreti, katılan x öğrenci arasında eşit paylaşılıyor.", "On a school trip the bus fare of {T} TL is shared equally among the x students taking part.", "Bei einem Schulausflug wird der Buspreis von {T} TL gleichmäßig auf die x teilnehmenden Schüler verteilt."],
      figure: (u, f) => { const g = (x) => u.T / x, a = 8, b = 50; return eksen(f, { x: [0, 52], y: [0, 1.1 * g(a)], ax: "x", ay: "TL", w: 290, h: 170, sol: 24 }).cerceve().fn(g, a, b, "plot", 100).xt(10).xt(20).xt(30).xt(40).s; },
      parts: [M("TL", "T / n", 0, ["Geziye {n} öğrenci katılırsa kişi başına kaç TL düşer?", "How much does each student pay if {n} take part, in TL?", "Wie viel zahlt jeder bei {n} Teilnehmenden, in TL?"], eT("{T} / {n} = {=T/n} TL")), M("TL", "T / (n - k) - T / n", 0, ["Bu {n} öğrenciden {k} tanesi vazgeçerse kişi başına ücret kaç TL artar?", "By how much does the price per student rise if {k} of these {n} drop out, in TL?", "Um wie viel TL steigt der Preis pro Person, wenn {k} von diesen {n} absagen?"], eT("{T} / {=n-k} − {T} / {n} = {=T/(n-k)} − {=T/n} = {=T/(n-k)-T/n} TL")), M("", "z", 0, ["Kişi başına {=T/z} TL düşmesi için kaç öğrenci katılmalıdır?", "How many students must take part for a price of {=T/z} TL each?", "Wie viele müssen teilnehmen, damit jeder {=T/z} TL zahlt?"], eT("{T} / x = {=T/z} ⇒ x = {z}"))] },
    { vars: { p: ar(1, 6), q: ar(2, 9), r: ar(3, 12) }, where: ["p < q", "q < r", "p + q + r <= 20"],
      text: ["P(x) = x³ − {=p+q+r}x² + kx − {=p*q*r} polinomunun bir çarpanı x − {p} ifadesidir.", "One factor of the polynomial P(x) = x³ − {=p+q+r}x² + kx − {=p*q*r} is x − {p}.", "Ein Faktor des Polynoms P(x) = x³ − {=p+q+r}x² + kx − {=p*q*r} ist x − {p}."],
      parts: [M("", "p * q + q * r + p * r", 0, ["k kaçtır?", "What is k?", "Wie groß ist k?"], eT("P({p}) = {=p*p*p} − {=(p+q+r)*p*p} + {if:p > 1|{p}|}k − {=p*q*r} = 0 ⇒ k = {=p*q+q*r+p*r}")), M("", "r", 0, ["P(x) = 0 denkleminin en büyük kökü kaçtır?", "What is the largest solution of P(x) = 0?", "Wie lautet die größte Lösung von P(x) = 0?"], eT("P(x) = (x − {p})(x² − {=q+r}x + {=q*r}) = (x − {p})(x − {q})(x − {r}) ⇒ x = {r}")), M("", "(p + 1) * (q + 1) * (r + 1)", 0, ["P(−1)'in mutlak değeri kaçtır?", "What is the absolute value of P(−1)?", "Wie groß ist der Betrag von P(−1)?"], eT("P(−1) = (−{=p+1})(−{=q+1})(−{=r+1}) = −{=(p+1)*(q+1)*(r+1)}"))] },
    { vars: { m: ar(1, 9), a: ar(1, 6), b: ar(1, 6) }, where: ["a != b", "gcd(a, b) == 1", "m * a * (a + b) <= 120", "m * a * (a + b) >= 10", "m * b * (a + b) <= 120"],
      text: ["Direnci {=m*a*(a+b)} Ω olan bir dirence, direnci x Ω olan ayarlı bir direnç paralel bağlanıyor. Eşdeğer direnç R(x) = {=m*a*(a+b)}x / (x + {=m*a*(a+b)}) (Ω) oluyor.", "A variable resistor of x Ω is connected in parallel to a resistor of {=m*a*(a+b)} Ω. The equivalent resistance is R(x) = {=m*a*(a+b)}x / (x + {=m*a*(a+b)}) (Ω).", "Zu einem Widerstand von {=m*a*(a+b)} Ω wird ein regelbarer Widerstand von x Ω parallel geschaltet. Der Ersatzwiderstand ist R(x) = {=m*a*(a+b)}x / (x + {=m*a*(a+b)}) (Ω)."],
      figure: (u, f) => { const s = f.svg(250, 130), L = (...a) => s.add(f.line(...a, "ln")); L(14, 65, 56, 65); L(56, 34, 56, 96); L(56, 34, 92, 34); L(56, 96, 92, 96); L(158, 34, 194, 34); L(158, 96, 194, 96); L(194, 34, 194, 96); L(194, 65, 236, 65); s.add(f.rect(92, 24, 66, 20, "ln"), f.rect(92, 86, 66, 20, "ln"), f.arrow(98, 116, 154, 72, "acc", 7), f.dot(14, 65, 3), f.dot(236, 65, 3), f.text(125, 13, `${u.m * u.a * (u.a + u.b)} Ω`, { size: 13 }), f.text(174, 113, "x Ω", { size: 13 })); return s; },
      parts: [M("Ω", "m * a * b", 0, ["x = {=m*b*(a+b)} için eşdeğer direnç kaç Ω'dur?", "What is the equivalent resistance for x = {=m*b*(a+b)}, in Ω?", "Wie groß ist der Ersatzwiderstand für x = {=m*b*(a+b)}, in Ω?"], eT("{=m*a*(a+b)} · {=m*b*(a+b)} / ({=m*b*(a+b)} + {=m*a*(a+b)}) = {=m*a*b} Ω")), M("Ω", "m * a * (a + b)", 0, ["Eşdeğer direncin {=m*a*(a+b)/2:1} Ω olması için x kaç olmalıdır?", "What must x be for an equivalent resistance of {=m*a*(a+b)/2:1} Ω?", "Wie groß muss x sein, damit der Ersatzwiderstand {=m*a*(a+b)/2:1} Ω beträgt?"], eT("x / (x + {=m*a*(a+b)}) = 1/2 ⇒ x = {=m*a*(a+b)} Ω")), M("Ω", "m * a * (a + b)", 0, ["x sınırsız büyürse eşdeğer direnç kaç Ω'a yaklaşır?", "Which value, in Ω, does the equivalent resistance approach as x grows without bound?", "Welchem Wert, in Ω, nähert sich der Ersatzwiderstand, wenn x unbegrenzt wächst?"], eT("R(x) = {=m*a*(a+b)} / (1 + {=m*a*(a+b)}/x) → {=m*a*(a+b)} Ω"))] },
    { vars: { a: ar(1, 3), b: ar(2, 5), x: ar(8, 24), z: ar(10, 40), A: "x * z * b / a" }, where: ["a < b", "x < z", "x * z * b % (a * x) == 0", "A % x == 0", "A % z == 0", "A <= 1500", "A >= 200", "A / x <= 70"],
      text: ["Dikdörtgen biçimli bir afişin {A} cm²'lik yazı alanı x cm enindedir. Yanlarda {a} cm, üstte ve altta {b} cm boşluk bırakılıyor.", "The printed area of a rectangular poster is {A} cm² and x cm wide. Margins of {a} cm are left at the sides and {b} cm at the top and bottom.", "Die bedruckte Fläche eines rechteckigen Plakats ist {A} cm² groß und x cm breit. An den Seiten bleiben {a} cm, oben und unten {b} cm Rand."],
      figure: (u, f) => { const s = f.svg(190, 190); s.add(f.rect(35, 10, 120, 164, "ln thick"), f.rect(49, 34, 92, 116, "liq"), f.rect(49, 34, 92, 116, "ln"), f.text(95, 92, `${u.A} cm²`, { size: 13 }), f.text(95, 141, "x", { size: 13 })); return s; },
      parts: [M("cm", "A / x + 2 * b", 0, ["x = {x} için afişin yüksekliği kaç cm'dir?", "How high is the poster for x = {x}, in cm?", "Wie hoch ist das Plakat für x = {x}, in cm?"], eT("{A} / {x} + 2 · {b} = {=A/x+2*b} cm")), M("cm²", "(x + 2 * a) * (A / x + 2 * b)", 0, ["x = {x} için afişin bütün alanı kaç cm²'dir?", "What is the total area of the poster for x = {x}, in cm²?", "Wie groß ist die ganze Plakatfläche für x = {x}, in cm²?"], eT("({x} + {=2*a}) · {=A/x+2*b} = {=(x+2*a)*(A/x+2*b)} cm²")), M("cm", "z", 0, ["Afişin bütün alanı, x'in {x} dışındaki hangi değerinde (cm) aynı olur?", "For which value of x other than {x}, in cm, is the total area the same?", "Für welchen anderen x-Wert als {x}, in cm, ist die ganze Fläche gleich groß?"], eT("{=2*b}x + {=2*a*A}/x = {=2*b*x+2*a*A/x} ⇒ (x − {x})(x − {z}) = 0 ⇒ x = {z}"))] },
  ]);
})();
