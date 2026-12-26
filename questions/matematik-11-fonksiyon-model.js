// MATEMATİK · 11. sınıf (Maarif MAT.11 Fonksiyonlarda Dönüşüm ve Bileşke): bileşke ve ters okuma, uygulama, iki adımlı fonksiyon problemleri, açık uçlu model (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-fonksiyon-model.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  // ---------- 1) kolay ----------
  const kutu = (f, s, x, y, w, et) => s.add(f.rect(x, y, w, 44, "obj"), f.text(x + w / 2, y + 22, et, { size: 14 }));
  kalip("mat-11-fonksiyon-ilk-adim", "mat-fonksiyon", 11, 1, [
    K({ a: ar(2, 5), b: ar(1, 9), c: ar(2, 5), d: ar(1, 9), p: ar(2, 9) }, "c * (a * p + b) - d", ["a * (c * p - d) + b", "a * p + b", "(a * p + b) + (c * p - d)", "c * (a * p + b)"], ["a != c"],
      ["Şekildeki iki işlem makinesi art arda bağlıdır. İlk makineye {p} sayısı verilince ikinci makineden hangi sayı çıkar?", "The two number machines in the figure are connected one after the other. Which number leaves the second machine when {p} is put into the first?", "Die zwei Rechenmaschinen in der Abbildung sind hintereinandergeschaltet. Welche Zahl kommt aus der zweiten Maschine, wenn man {p} in die erste eingibt?"],
      ["f({p}) = {a} · {p} + {b} = {=a*p+b}", "g({=a*p+b}) = {c} · {=a*p+b} − {d} = {y}"],
      { figure: (u, f) => { const s = f.svg(330, 100); kutu(f, s, 56, 26, 84, `${u.a}x + ${u.b}`); kutu(f, s, 186, 26, 84, `${u.c}x − ${u.d}`); s.add(f.arrow(24, 48, 54, 48, "acc"), f.arrow(142, 48, 184, 48, "acc"), f.arrow(272, 48, 302, 48, "acc"), f.text(14, 48, f.n(u.p), { size: 14 }), f.text(315, 48, "?", { size: 15, cls: "b" }), f.text(98, 86, "f", { size: 13 }), f.text(228, 86, "g", { size: 13 })); return s; } }),
    K({ a: ar(2, 9), b: ar(1, 20), y0: ar(2, 12), N: "a * y0 + b" }, "y0", ["a * N + b", "(N + b) / a", "N - b", "y0 + a"], [TAM("(N + b) / a", 1), "y0 != a"],
      ["f(x) = {a}x + {b} olduğuna göre f⁻¹({N}) kaçtır?", "If f(x) = {a}x + {b}, what is f⁻¹({N})?", "Es sei f(x) = {a}x + {b}. Wie groß ist f⁻¹({N})?"],
      ["{a}x + {b} = {N}", "x = ({N} − {b}) / {a} = {y}"], { decimals: 1 }),
    K({ a: ar(1, 4), b: ar(0, 4), c: ar(1, 4), d: ar(0, 4), p: ar(1, 5), g: "(c * p + d) % 5 + 1", F: "(a * p + b) % 5 + 1" }, "(a * g + b) % 5 + 1", ["(c * F + d) % 5 + 1", "F", "g", "p"], [],
      ["Tabloda f ve g fonksiyonlarının değerleri verilmiştir. (f ∘ g)({p}) kaçtır?", "The table gives values of the functions f and g. What is (f ∘ g)({p})?", "Die Tabelle enthält Werte der Funktionen f und g. Wie groß ist (f ∘ g)({p})?"],
      ["(f ∘ g)({p}) = f(g({p}))", "g({p}) = {g} ⇒ f({g}) = {y}"],
      { figure: (u, f) => { const s = f.svg(310, 116); s.add(f.table(10, 12, [60, 46, 46, 46, 46, 46], 30, [["x", "1", "2", "3", "4", "5"], ["f(x)", ...[1, 2, 3, 4, 5].map((x) => f.n(((u.a * x + u.b) % 5) + 1))], ["g(x)", ...[1, 2, 3, 4, 5].map((x) => f.n(((u.c * x + u.d) % 5) + 1))]])); return s; } }),
    K({ p: ar(1, 6), q: ar(4, 12), a: ar(1, 5), b: ar(1, 6) }, "p + a + q - b", ["p - a + q - b", "p + a + q + b", "p - a + q + b", "p + q"], ["q > b", "p + q > a + b"],
      ["y = f(x) grafiği üzerindeki A({p}, {q}) noktası, grafik {a} birim sağa ve {b} birim aşağı ötelenince A′ noktasına taşınıyor. A′ noktasının koordinatları toplamı kaçtır?", "Point A({p}, {q}) lies on the graph of y = f(x). When the graph is moved {a} units right and {b} units down, A moves to A′. What is the sum of the coordinates of A′?", "Der Punkt A({p}, {q}) liegt auf dem Graphen von y = f(x). Verschiebt man den Graphen um {a} Einheiten nach rechts und {b} nach unten, geht A in A′ über. Wie groß ist die Summe der Koordinaten von A′?"],
      ["A′({p} + {a}, {q} − {b}) = A′({=p+a}, {=q-b})", "{=p+a} + {=q-b} = {y}"],
      { figure: (u, f) => { const E = eksen(f, { x: [0, 14], y: [-1, 14] }).cerceve(), g = (x) => u.q - 0.16 * (x - u.p) * (x - u.p) + 0.5 * (x - u.p); return E.fn(g, 0, 13.6).nk(u.p, u.q).yaz(u.p, u.q, "A", -10, -9, { cls: "b" }).s; } }),
    K({ p: ar(2, 6), q: ar(2, 6), a: ar(2, 12), b: ar(3, 15) }, "a + b", ["abs(b - a)", "a * b", "b", "2 * b + a"], ["p != q"],
      ["f tek fonksiyon, g çift fonksiyondur. f({p}) = {a} ve g({q}) = {b} olduğuna göre g(−{q}) − f(−{p}) kaçtır?", "f is an odd function and g is an even function. If f({p}) = {a} and g({q}) = {b}, what is g(−{q}) − f(−{p})?", "f ist eine ungerade, g eine gerade Funktion. Es gilt f({p}) = {a} und g({q}) = {b}. Wie groß ist g(−{q}) − f(−{p})?"],
      ["g(−{q}) = g({q}) = {b},  f(−{p}) = −f({p}) = −{a}", "{b} − (−{a}) = {y}"]),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-fonksiyon-uygulama", "mat-fonksiyon", 11, 2, [
    K({ P: v(300, 400, 500, 600, 800, 1000), r: v(10, 20, 25, 30, 40), c: v(20, 40, 50, 60, 80, 100) }, "c * r / 100", ["c", "c - c * r / 100", "P * r / 100", "(P - c) * r / 100"], [TAM("c * r / 100"), "r != 50"],
      ["Etiketi {P} TL olan bir mont için müşterinin hem %{r} indirimi hem de {c} TL'lik kuponu vardır. Önce indirimin mi yoksa önce kuponun mu uygulandığına göre ödenecek tutar değişir. İki tutar arasındaki fark kaç TL'dir?", "A customer has both a {r}% discount and a {c}-lira coupon for a coat priced at {P} liras. The amount to pay depends on whether the discount or the coupon is applied first. What is the difference between the two amounts, in liras?", "Für einen Mantel zu {P} Lira hat eine Kundin sowohl {r} % Rabatt als auch einen Gutschein über {c} Lira. Der Preis hängt davon ab, ob zuerst der Rabatt oder zuerst der Gutschein gilt. Wie groß ist der Unterschied der beiden Beträge, in Lira?"],
      [["f(x) = x − {=r}x/100 (indirim), g(x) = x − {c} (kupon)", "f(x) = x − {=r}x/100 (discount), g(x) = x − {c} (coupon)", "f(x) = x − {=r}x/100 (Rabatt), g(x) = x − {c} (Gutschein)"], "g(f({P})) = {=P-P*r/100} − {c} = {=P-P*r/100-c}", "f(g({P})) = {=P-c} − {=(P-c)*r/100} = {=(P-c)*(1-r/100)}", "{=(P-c)*(1-r/100)} − {=P-P*r/100-c} = {y}"]),
    K({ a: ar(1, 5), b: ar(1, 12), c: ar(1, 6), k: ar(2, 9) }, "(c * k + b) / (k - a)", ["(a * k + b) / abs(k - c)", "(c * k - b) / (k - a)", "(c * k + b) / (k + a)", "c * k + b"], ["k > a", "k != c", TAM("(c * k + b) / (k - a)"), TAM("(a * k + b) / abs(k - c)", 1), TAM("(c * k - b) / (k - a)", 1), TAM("(c * k + b) / (k + a)", 1)],
      ["f(x) = ({if:a > 1|{a}|}x + {b}) / (x − {c}) olduğuna göre f⁻¹({k}) kaçtır?", "If f(x) = ({if:a > 1|{a}|}x + {b}) / (x − {c}), what is f⁻¹({k})?", "Es sei f(x) = ({if:a > 1|{a}|}x + {b}) / (x − {c}). Wie groß ist f⁻¹({k})?"],
      ["{if:a > 1|{a}|}x + {b} = {k}(x − {c})", "{=k-a}x = {=c*k+b} ⇒ x = {y}"], { decimals: 1 }),
    K({ a: ar(2, 6), b: ar(1, 9), c: ar(2, 6), d: ar(1, 9), p: ar(2, 6) }, "c * p + d", ["a * c * p + a * d + b", "a * p + b", "c * p + a * d + b", "c * p"], [],
      ["f(x) = {a}x + {b} ve (f ∘ g)(x) = {=a*c}x + {=a*d+b} olduğuna göre g({p}) kaçtır?", "If f(x) = {a}x + {b} and (f ∘ g)(x) = {=a*c}x + {=a*d+b}, what is g({p})?", "Es sei f(x) = {a}x + {b} und (f ∘ g)(x) = {=a*c}x + {=a*d+b}. Wie groß ist g({p})?"],
      ["{a} · g(x) + {b} = {=a*c}x + {=a*d+b}", "g(x) = {c}x + {d} ⇒ g({p}) = {y}"]),
    K({ h: ar(2, 6), k: ar(1, 6), a: ar(1, 4), q: ar(7, 12) }, "a * (q - h) + k", ["a * (q + h) + k", "a * (q - h)", "(q - h) + k + a", "a * q + k"], ["a > 1"],
      ["Grafiği verilen f(x) = a|x − h| + k fonksiyonu için f({q}) kaçtır?", "For the function f(x) = a|x − h| + k whose graph is shown, what is f({q})?", "Gegeben ist der Graph von f(x) = a|x − h| + k. Wie groß ist f({q})?"],
      [["Köşe noktası ({h}, {k}): f(x) = a|x − {h}| + {k}", "Vertex ({h}, {k}): f(x) = a|x − {h}| + {k}", "Scheitel ({h}, {k}): f(x) = a|x − {h}| + {k}"], "f(0) = {h}a + {k} = {=a*h+k} ⇒ a = {a}", "f({q}) = {a} · {=q-h} + {k} = {y}"],
      { figure: (u, f) => { const m = u.a * u.h + u.k, E = eksen(f, { x: [0, u.h * 2.1], y: [0, m * 1.12] }).cerceve(); return E.fn((x) => u.a * Math.abs(x - u.h) + u.k, 0, u.h * 2, "plot", 100).iz(u.h, u.k).nk(u.h, u.k).nk(0, m).xt(u.h).yt(u.k).yt(m).s; } }),
    K({ a: ar(2, 12), b: ar(1, 9) }, "a + b + 1", ["a + b", "a + b - 1", "a", "a + b + 2"], ["a + b <= 20"],
      ["f(x) = √({a} − x) + √(x + {b}) fonksiyonunun tanım kümesinde kaç tam sayı vardır?", "How many integers are in the domain of f(x) = √({a} − x) + √(x + {b})?", "Wie viele ganze Zahlen enthält die Definitionsmenge von f(x) = √({a} − x) + √(x + {b})?"],
      ["{a} − x ≥ 0,  x + {b} ≥ 0 ⇒ −{b} ≤ x ≤ {a}", "{a} − (−{b}) + 1 = {y}"]),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-fonksiyon-iki-adim-zor", "mat-fonksiyon", 11, 3, [
    K({ a: ar(2, 6), b: ar(1, 9), p: ar(2, 8) }, "a * p + b", ["a * a * p + a * b + b", "a * p + a * b + b", "(a * a * p + a * b + b) / 2", "a * p"], [TAM("(a * a * p + a * b + b) / 2", 1)],
      ["Artan bir f doğrusal fonksiyonu için (f ∘ f)(x) = {=a*a}x + {=a*b+b} olduğuna göre f({p}) kaçtır?", "For an increasing linear function f, (f ∘ f)(x) = {=a*a}x + {=a*b+b}. What is f({p})?", "Für eine steigende lineare Funktion f gilt (f ∘ f)(x) = {=a*a}x + {=a*b+b}. Wie groß ist f({p})?"],
      ["f(x) = mx + n ⇒ (f ∘ f)(x) = m²x + mn + n", "m² = {=a*a}, m > 0 ⇒ m = {a};  {=a+1}n = {=a*b+b} ⇒ n = {b}", "f({p}) = {a} · {p} + {b} = {y}"], { decimals: 1 }),
    K({ k: ar(1, 9), c: ar(1, 4), n: ar(6, 12) }, "k + c * n * (n - 1) / 2", ["k + c * n * (n + 1) / 2", "k + c * n", "k + c * (n - 1)", "c * n * (n - 1) / 2"], [],
      ["f(1) = {k} ve her n pozitif tam sayısı için f(n + 1) = f(n) + {if:c > 1|{c}|}n olduğuna göre f({n}) kaçtır?", "If f(1) = {k} and f(n + 1) = f(n) + {if:c > 1|{c}|}n for every positive integer n, what is f({n})?", "Es gilt f(1) = {k} und f(n + 1) = f(n) + {if:c > 1|{c}|}n für jede positive ganze Zahl n. Wie groß ist f({n})?"],
      ["f({n}) = f(1) + {if:c > 1|{c} · |}(1 + 2 + … + {=n-1})", "1 + 2 + … + {=n-1} = {=n*(n-1)/2}", "{k} + {=c*n*(n-1)/2} = {y}"]),
    K({ a: ar(1, 4), h: ar(3, 7), k: ar(2, 12) }, "k * k / a", ["2 * k * k / a", "k * k / (2 * a)", "a * k * k", "2 * k / a"], ["a > 1", TAM("k * k / a", 1), TAM("2 * k / a", 1), "k / a < h + 0.1", TAM("k * k / (2 * a)", 1)],
      ["y = {a}|x − {h}| fonksiyonunun grafiği ile y = {k} doğrusu arasında kalan bölgenin alanı kaç birimkaredir?", "What is the area enclosed by the graph of y = {a}|x − {h}| and the line y = {k}, in square units?", "Wie groß ist die Fläche zwischen dem Graphen von y = {a}|x − {h}| und der Geraden y = {k}, in Flächeneinheiten?"],
      ["{a}|x − {h}| = {k} ⇒ |x − {h}| = {=k/a:1}", ["Üçgenin tabanı {=2*k/a:1}, yüksekliği {k}", "Triangle with base {=2*k/a:1} and height {k}", "Dreieck mit Grundseite {=2*k/a:1} und Höhe {k}"], "{=2*k/a:1} · {k} / 2 = {y}"],
      { decimals: 1, figure: (u, f) => { const w = u.k / u.a, E = eksen(f, { x: [0, u.h * 2], y: [0, u.k * 1.3] }); E.s.add(f.poly([[E.X(u.h), E.Y(0)], [E.X(u.h - w), E.Y(u.k)], [E.X(u.h + w), E.Y(u.k)]], "liq")); E.cerceve().fn((x) => u.a * Math.abs(x - u.h), 0, u.h * 2, "plot", 200); E.s.add(f.line(E.X(0), E.Y(u.k), E.X(u.h * 2), E.Y(u.k), "acc")); return E.yt(u.k).xt(u.h).s; } }),
    K({ a: ar(1, 6), g: ar(2, 9), e: ar(3, 12), t: ar(1, 8), b: "a + g", c: "b + e", d: "c + t" }, "(d - a) + (c - b)", ["d - a", "(a + b + c + d) / 2", "2 * (d - a)", "(d - a) + (d - c) + (b - a)"], [TAM("(a + b + c + d) / 2", 1)],
      ["Düz bir yol üzerindeki dört köy {a}., {b}., {c}. ve {d}. kilometrelerdedir. Yola yapılacak bir durağın dört köye uzaklıkları toplamı en az kaç km olur?", "Four villages lie on a straight road at kilometres {a}, {b}, {c} and {d}. A stop will be built on the road. What is the least possible sum of its distances to the four villages, in km?", "Vier Dörfer liegen an einer geraden Straße bei Kilometer {a}, {b}, {c} und {d}. An der Straße entsteht eine Haltestelle. Wie groß ist die Summe ihrer Abstände zu den vier Dörfern mindestens, in km?"],
      ["f(x) = |x − {a}| + |x − {b}| + |x − {c}| + |x − {d}|", ["f, {b} ≤ x ≤ {c} aralığında sabit ve en küçüktür.", "f is constant and least for {b} ≤ x ≤ {c}.", "f ist für {b} ≤ x ≤ {c} konstant und am kleinsten."], "({d} − {a}) + ({c} − {b}) = {y} km"],
      { unit: "km", decimals: 1, figure: (u, f) => { const s = f.svg(320, 80), X = (t) => 26 + ((t - u.a) / (u.d - u.a)) * 260; s.add(f.line(10, 40, 306, 40, "ln thick")); [u.a, u.b, u.c, u.d].forEach((t, j) => s.add(f.dot(X(t), 40, 4.5), f.text(X(t), j % 2 ? 60 : 20, f.n(t), { size: 13 }))); s.add(f.text(306, 60, "km", { size: 12 })); return s; } }),
    K({ n: ar(3, 14), c: "n * (n - 1)" }, "2 * n", ["n", "n * n - c + n + 1", "2 * n - 2", "c"], [],
      ["f(x) = x² − {c} (x ≥ 0) fonksiyonunun grafiği ile f⁻¹ fonksiyonunun grafiği A noktasında kesişiyor. A noktasının koordinatları toplamı kaçtır?", "The graph of f(x) = x² − {c} (x ≥ 0) meets the graph of f⁻¹ at point A. What is the sum of the coordinates of A?", "Der Graph von f(x) = x² − {c} (x ≥ 0) schneidet den Graphen von f⁻¹ im Punkt A. Wie groß ist die Summe der Koordinaten von A?"],
      [["f artan olduğundan kesişim y = x doğrusu üzerindedir.", "f is increasing, so the point lies on the line y = x.", "f ist steigend, also liegt der Punkt auf der Geraden y = x."], "x² − {c} = x ⇒ (x − {n})(x + {=n-1}) = 0 ⇒ x = {n}", "A({n}, {n}): {n} + {n} = {y}"],
      { figure: (u, f) => { const m = u.n * 1.5, E = eksen(f, { x: [-u.n * 0.5, m], y: [-u.n * 0.5, m], w: 250, h: 220 }).cerceve(); E.s.add(f.line(E.X(-u.n * 0.45), E.Y(-u.n * 0.45), E.X(m * 0.95), E.Y(m * 0.95), "dash")); return E.fn((x) => x * x - u.c, 0, m, "plot", 400).fn((x) => Math.sqrt(x + u.c), -u.n * 0.5, m, "acc").nk(u.n, u.n).yaz(u.n, u.n, "A", 15, 9, { cls: "b" }).s; } }),
  ]);

  // ---------- 4) açık uçlu: bileşke model ----------
  const eF = (t) => [t, t, t];
  yazili("yazili-mat-11-bileske-model", "mat-fonksiyon", 11, 2, [
    { vars: { a: v(40, 45, 50, 60), b: v(20, 25, 30), p: ar(4, 10), q: ar(11, 18), r: v(10, 20) }, where: [],
      text: ["Bir taksinin ücreti f(x) = {a} + {b}x TL'dir (x: km). Uygulamadan çağrılınca ödenen tutar g(x) = x − {r}x/100 ile bulunuyor (x: ücret).", "A taxi fare is f(x) = {a} + {b}x liras (x: km). When the taxi is called by app, the amount paid is g(x) = x − {r}x/100 (x: fare).", "Eine Taxifahrt kostet f(x) = {a} + {b}x Lira (x: km). Bei Bestellung per App zahlt man g(x) = x − {r}x/100 (x: Fahrpreis)."],
      figure: (u, f) => { const s = f.svg(330, 96); kutu(f, s, 56, 22, 84, `${u.a} + ${u.b}x`); kutu(f, s, 186, 22, 84, `− %${u.r}`.replace("%" + u.r, f.t({ tr: "%" + u.r, en: u.r + "%", de: u.r + " %" }))); s.add(f.arrow(26, 44, 54, 44, "acc"), f.arrow(142, 44, 184, 44, "acc"), f.arrow(272, 44, 300, 44, "acc"), f.text(14, 44, "km", { size: 12 }), f.text(314, 44, "TL", { size: 12 })); return s; },
      parts: [M("TL", "a + b * p", 0, ["{p} km'lik yolun ücreti f({p}) kaç TL'dir?", "What is the fare f({p}) for {p} km, in liras?", "Wie hoch ist der Fahrpreis f({p}) für {p} km, in Lira?"], eF("{a} + {b} · {p} = {=a+b*p}")), M("km", "q", 0, ["f⁻¹({=a+b*q}) kaçtır; ücreti {=a+b*q} TL olan yol kaç km'dir?", "What is f⁻¹({=a+b*q}); how many km does a ride costing {=a+b*q} liras cover?", "Wie groß ist f⁻¹({=a+b*q}); wie viele km fährt man für {=a+b*q} Lira?"], eF("({=a+b*q} − {a}) / {b} = {q}")), M("TL", "(a + b * p) * (1 - r / 100)", 1, ["Uygulamadan çağrılan taksiyle {p} km için ödenen (g ∘ f)({p}) kaç TL'dir?", "What is (g ∘ f)({p}), the amount paid for {p} km by app, in liras?", "Wie groß ist (g ∘ f)({p}), der App-Preis für {p} km, in Lira?"], eF("g({=a+b*p}) = {=a+b*p} − {=(a+b*p)*r/100:1} = {=(a+b*p)*(1-r/100):1}"))] },
    { vars: { c: v(5, 10, 15, 20, 25, 30, 35, 40), k: v(5, 10, 15, 20) }, where: ["c != k"],
      text: ["Celsius derecesini Fahrenheit derecesine F(x) = (9/5)x + 32, kelvini Celsius derecesine C(x) = x − 273 fonksiyonu çeviriyor.", "The function F(x) = (9/5)x + 32 converts degrees Celsius to Fahrenheit, and C(x) = x − 273 converts kelvins to degrees Celsius.", "Die Funktion F(x) = (9/5)x + 32 rechnet Grad Celsius in Fahrenheit um, C(x) = x − 273 rechnet Kelvin in Grad Celsius um."],
      figure: (u, f) => { const s = f.svg(330, 96); kutu(f, s, 56, 22, 84, "x − 273"); kutu(f, s, 186, 22, 84, "9x/5 + 32"); s.add(f.arrow(28, 44, 54, 44, "acc"), f.arrow(142, 44, 184, 44, "acc"), f.arrow(272, 44, 298, 44, "acc"), f.text(16, 44, "K", { size: 13 }), f.text(163, 30, "°C", { size: 13 }), f.text(312, 44, "°F", { size: 13 })); return s; },
      parts: [M("°F", "9 * c / 5 + 32", 0, ["{c} °C kaç °F'dir?", "What is {c} °C in °F?", "Wie viel °F sind {c} °C?"], eF("9 · {c} / 5 + 32 = {=9*c/5+32}")), M("°C", "k", 0, ["F⁻¹({=9*k/5+32}) kaçtır?", "What is F⁻¹({=9*k/5+32})?", "Wie groß ist F⁻¹({=9*k/5+32})?"], eF("({=9*k/5+32} − 32) · 5/9 = {k}")), M("°F", "9 * (k + 10) / 5 + 32", 0, ["(F ∘ C)({=k+283}) kaçtır?", "What is (F ∘ C)({=k+283})?", "Wie groß ist (F ∘ C)({=k+283})?"], eF("C({=k+283}) = {=k+10};  F({=k+10}) = {=9*(k+10)/5+32}"))] },
    { vars: { a: v(4, 6, 8, 10, 12), b: v(2, 3, 4), A: v(2, 4, 5), t: ar(2, 6), n: ar(7, 12) }, where: [TAM("(a + b * t) / A", 1)],
      text: ["Taban alanı {A} m² olan dikdörtgenler prizması biçimindeki depoda {a} m³ su vardır ve saatte {b} m³ su ekleniyor. Hacim V(t) = {a} + {b}t, su yüksekliği h(V) = V/{A} ile bulunuyor.", "A box-shaped tank with a base area of {A} m² holds {a} m³ of water; {b} m³ are added every hour. The volume is V(t) = {a} + {b}t and the water height is h(V) = V/{A}.", "Ein quaderförmiger Behälter mit {A} m² Grundfläche enthält {a} m³ Wasser; stündlich kommen {b} m³ dazu. Das Volumen ist V(t) = {a} + {b}t, die Wasserhöhe h(V) = V/{A}."],
      figure: (u, f) => { const s = f.svg(260, 170); s.add(f.rect(70, 70, 130, 80, "liq"), f.polyline([[70, 26], [70, 150], [200, 150], [200, 26]], "ln thick"), f.arrow(135, 10, 135, 56, "acc"), f.text(146, 26, `${u.b} m³/h`, { size: 12, a: "start" }), f.text(135, 160, `${u.A} m²`, { size: 12 }), f.text(135, 110, `${u.a} m³`, { size: 13 })); return s; },
      parts: [M("m³", "a + b * t", 0, ["{t} saat sonra depoda kaç m³ su olur?", "How much water is in the tank after {t} hours, in m³?", "Wie viel Wasser ist nach {t} Stunden im Behälter, in m³?"], eF("V({t}) = {a} + {b} · {t} = {=a+b*t}")), M("m", "(a + b * t) / A", 1, ["(h ∘ V)({t}) kaç m'dir?", "What is (h ∘ V)({t}), in m?", "Wie groß ist (h ∘ V)({t}), in m?"], eF("h({=a+b*t}) = {=a+b*t} / {A} = {=(a+b*t)/A:1}")), M("h", "n", 0, ["V⁻¹({=a+b*n}) kaçtır; depoda kaç saat sonra {=a+b*n} m³ su olur?", "What is V⁻¹({=a+b*n}); after how many hours are there {=a+b*n} m³ in the tank?", "Wie groß ist V⁻¹({=a+b*n}); nach wie vielen Stunden sind {=a+b*n} m³ im Behälter?"], eF("({=a+b*n} − {a}) / {b} = {n}"))] },
    { vars: { c: v(20, 30, 40, 50), t: ar(2, 5), n: ar(6, 9) }, where: [],
      text: ["Durgun suya atılan bir taş, yarıçapı r(t) = {c}t (cm, t saniye) ile büyüyen dairesel bir dalga oluşturuyor. Dairenin alanı A(r) = 3r² alınıyor.", "A stone dropped into still water makes a circular ripple with radius r(t) = {c}t (cm, t in seconds). The area of the circle is taken as A(r) = 3r².", "Ein ins ruhige Wasser geworfener Stein erzeugt eine kreisförmige Welle mit dem Radius r(t) = {c}t (cm, t in Sekunden). Die Kreisfläche wird mit A(r) = 3r² berechnet."],
      figure: (u, f) => { const s = f.svg(230, 150); [66, 48, 30, 13].forEach((r, i) => s.add(f.path(`M${110 - r * 1.5},78 A${r * 1.5},${r * 0.75} 0 1 0 ${110 + r * 1.5},78 A${r * 1.5},${r * 0.75} 0 1 0 ${110 - r * 1.5},78`, i ? "thin" : "acc"))); s.add(f.dot(110, 78, 3), f.line(110, 78, 209, 78, "dash"), f.text(160, 68, "r(t)", { size: 13, halo: true })); return s; },
      parts: [M("cm", "c * t", 0, ["{t} saniye sonra dalganın yarıçapı kaç cm'dir?", "What is the radius of the ripple after {t} seconds, in cm?", "Wie groß ist der Radius der Welle nach {t} Sekunden, in cm?"], eF("r({t}) = {c} · {t} = {=c*t}")), M("cm²", "3 * c * c * t * t", 0, ["(A ∘ r)({t}) kaç cm²'dir?", "What is (A ∘ r)({t}), in cm²?", "Wie groß ist (A ∘ r)({t}), in cm²?"], eF("A({=c*t}) = 3 · {=c*t}² = {=3*c*c*t*t}")), M("s", "n", 0, ["Dalganın alanı kaç saniye sonra {=3*c*c*n*n} cm² olur?", "After how many seconds is the area {=3*c*c*n*n} cm²?", "Nach wie vielen Sekunden beträgt die Fläche {=3*c*c*n*n} cm²?"], eF("3r² = {=3*c*c*n*n} ⇒ r = {=c*n};  t = {=c*n} / {c} = {n}"))] },
    { vars: { a: ar(3, 6), b: v(100, 150, 200, 250), c: v(5, 6, 8), p: v(20, 25, 30, 40), n: v(50, 60, 75) }, where: ["c - a >= 2", TAM("b / (c - a)")],
      text: ["Bir atölye x adet oyuncağı M(x) = {b} + {a}x TL'ye üretip G(x) = {c}x TL'ye satıyor. Kâr K(x) = G(x) − M(x) ile bulunuyor.", "A workshop makes x toys for M(x) = {b} + {a}x liras and sells them for G(x) = {c}x liras. The profit is K(x) = G(x) − M(x).", "Eine Werkstatt stellt x Spielzeuge für M(x) = {b} + {a}x Lira her und verkauft sie für G(x) = {c}x Lira. Der Gewinn ist K(x) = G(x) − M(x)."],
      figure: (u, f) => { const X = (u.b / (u.c - u.a)) * 1.7, m = u.c * X, E = eksen(f, { x: [0, X], y: [0, m * 1.05], ax: "x", ay: "TL" }).cerceve(); return E.fn((x) => u.b + u.a * x).fn((x) => u.c * x, 0, X, "acc").yt(u.b).yaz(X, m, "G", 14, 2, { cls: "b" }).yaz(X, u.b + u.a * X, "M", 14, 4, { cls: "b" }).s; },
      parts: [M("TL", "b + a * p", 0, ["{p} oyuncağın üretim maliyeti kaç TL'dir?", "What does it cost to make {p} toys, in liras?", "Wie viel kostet die Herstellung von {p} Spielzeugen, in Lira?"], eF("M({p}) = {b} + {a} · {p} = {=b+a*p}")), M("", "b / (c - a)", 0, ["Kârın sıfır olduğu başabaş noktasında kaç oyuncak satılır?", "How many toys are sold at the break-even point, where the profit is zero?", "Wie viele Spielzeuge werden an der Gewinnschwelle (Gewinn null) verkauft?"], eF("{c}x = {b} + {a}x ⇒ x = {b} / {=c-a} = {=b/(c-a)}")), M("", "(b + n * (c - a)) / (c - a)", 0, ["Kârın {=n*(c-a)} TL olması için kaç oyuncak satılmalıdır?", "How many toys must be sold for a profit of {=n*(c-a)} liras?", "Wie viele Spielzeuge müssen für einen Gewinn von {=n*(c-a)} Lira verkauft werden?"], eF("{=c-a}x − {b} = {=n*(c-a)} ⇒ x = {=b/(c-a)+n}"))] },
  ]);
})();
