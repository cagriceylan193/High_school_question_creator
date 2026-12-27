// MATEMATİK · 11. sınıf fonksiyonlar: parçalı fonksiyon, fonksiyon sayısı, ok diyagramı, tarife karşılaştırma, tersi kendisi olan fonksiyon, tanım kümesi dönüşümü, çift döviz işlemi, fonksiyon denklemleri, alan fonksiyonu, ayakkabı numarası, toptan fiyat, açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-fonksiyon-saha.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  const B = { size: 13, cls: "b" };
  // ok diyagramı: A kümesi solda, B kümesi sağda; g[i] = i. elemanın gittiği yer
  const okD = (f, A, C, g) => { const s = f.svg(230, 176), y = (i, n) => 46 + (i * 104) / (n - 1), kap = (x) => f.path(`M${x},26 C${x + 42},26 ${x + 42},168 ${x},168 C${x - 42},168 ${x - 42},26 ${x},26 Z`, "ln"); s.add(kap(52), kap(178), f.text(52, 13, "A", B), f.text(178, 13, "B", B)); A.forEach((t, i) => s.add(f.text(44, y(i, A.length), String(t), { size: 14 }))); C.forEach((t, i) => s.add(f.text(186, y(i, C.length), String(t), { size: 14 }))); A.forEach((t, i) => s.add(f.arrow(56, y(i, A.length), 170, y(g[i], C.length), "acc", 7))); return s; };
  const PR = [[1, 0, 3, 2], [2, 0, 1, 3], [1, 2, 0, 3], [0, 2, 3, 1], [3, 1, 0, 2], [2, 3, 1, 0]];
  const gor = (j) => `pick(${j}, ${[0, 1, 2, 3].map((t) => `pick(g, ${PR.map((p) => p[t]).join(", ")})`).join(", ")})`;
  // ---------- 1) kolay ----------
  kalip("mat-11-fonksiyon-saha-kolay", "mat-fonksiyon", 11, 1, [
    K({ c: ar(2, 6), a: ar(1, 9), b: ar(2, 6), p: ar(1, 5), q: ar(2, 9) }, "p * p + a + b * q", ["b * p + b * q", "p * p + a + q * q + a", "b * p + q * q + a", "p * p + b * q"], ["p < c", "q >= c", "p >= 2", "a >= 2", "q > p + 1"],
      ["f(x) fonksiyonu x < {c} için x² + {a}, x ≥ {c} için {b}x kuralıyla veriliyor. f({p}) + f({q}) kaçtır?", "The function f is given by f(x) = x² + {a} for x < {c} and f(x) = {b}x for x ≥ {c}. What is f({p}) + f({q})?", "Die Funktion f ist gegeben durch f(x) = x² + {a} für x < {c} und f(x) = {b}x für x ≥ {c}. Wie groß ist f({p}) + f({q})?"],
      ["f({p}) = {p}² + {a} = {=p*p+a}", "f({q}) = {b} · {q} = {=b*q}", "{=p*p+a} + {=b*q} = {y}"], {}),
    K({ m: ar(2, 6), n: ar(2, 7) }, "pow(n, m)", ["pow(m, n)", "m * n", "pow(n, m - 1)", "m + n"], ["m != n", "pow(n, m) <= 1300"],
      ["A kümesinin {m}, B kümesinin {n} elemanı vardır. A'dan B'ye kaç farklı fonksiyon tanımlanabilir?", "Set A has {m} elements and set B has {n}. How many different functions from A to B are there?", "Die Menge A hat {m} Elemente, die Menge B hat {n}. Wie viele verschiedene Funktionen von A nach B gibt es?"],
      [["A'nın her elemanı için {n} seçenek vardır.", "There are {n} choices for every element of A.", "Für jedes Element von A gibt es {n} Möglichkeiten."], "{n}<sup>{m}</sup> = {y}"], {}),
    K({ a: ar(2, 6), b: ar(1, 9), p: ar(1, 5), q: ar(1, 8) }, "a * (p + q) + 1", ["a * (p + q)", "p + q + 1", "a * (p + q) + b", "a * (p + q) - 1"], ["b != 1"],
      ["f(x) = {a}x + {b} fonksiyonunun tanım kümesi [−{p}, {q}] aralığıdır. Görüntü kümesinde kaç tam sayı vardır?", "The domain of f(x) = {a}x + {b} is the interval [−{p}, {q}]. How many integers are in its range?", "Der Definitionsbereich von f(x) = {a}x + {b} ist das Intervall [−{p}, {q}]. Wie viele ganze Zahlen enthält die Wertemenge?"],
      [["Görüntü kümesi [{=b-a*p}, {=a*q+b}]", "The range is [{=b-a*p}, {=a*q+b}]", "Die Wertemenge ist [{=b-a*p}, {=a*q+b}]"], "{=a*q+b} − ({=b-a*p}) + 1 = {y}"], {}),
    K({ g: ar(1, 6), d: ar(5, 15), e: ar(2, 6), i: ar(1, 4), j: ar(1, 4) }, `d + e * ${gor("i")} + j`, [`d + e * ${gor("j")} + i`, `d + e * ${gor("i")}`, `d + e * (${gor("i")} + ${gor("j")}) + d`, `d + e * (i - 1) + j`], ["i != j", `${gor("i")} != i - 1`],
      ["Şekilde f: A → B fonksiyonu gösterilmiştir. f({i}) + f⁻¹({=d+e*" + gor("j") + "}) toplamı kaçtır?", "The figure shows the function f: A → B. What is f({i}) + f⁻¹({=d+e*" + gor("j") + "})?", "Die Abbildung zeigt die Funktion f: A → B. Wie groß ist f({i}) + f⁻¹({=d+e*" + gor("j") + "})?"],
      ["f({i}) = {=d+e*" + gor("i") + "}", "f({j}) = {=d+e*" + gor("j") + "} ⇒ f⁻¹({=d+e*" + gor("j") + "}) = {j}", "{=d+e*" + gor("i") + "} + {j} = {y}"],
      { figure: (u, f) => okD(f, [1, 2, 3, 4], [0, 1, 2, 3].map((t) => u.d + u.e * t), PR[u.g - 1]) }),
    K({ a: v(10, 15, 20, 25, 30), m: ar(5, 9), n: ar(2, 6), t: ar(4, 20) }, "t", ["t + 2", "t - 2", "2 * t", "a / m + t"], ["m > n", "(m - n) * t % 5 == 0", "a + (m - n) * t <= 120"],
      ["İki elektrikli scooter firması t dakika için A(t) = {a} + {m}t ve B(t) = {=a+(m-n)*t} + {n}t TL alıyor. Kaç dakikalık kullanımda iki firmanın ücreti eşit olur?", "Two e-scooter companies charge A(t) = {a} + {m}t and B(t) = {=a+(m-n)*t} + {n}t TL for t minutes. For how many minutes are the two prices equal?", "Zwei E-Scooter-Firmen verlangen für t Minuten A(t) = {a} + {m}t und B(t) = {=a+(m-n)*t} + {n}t TL. Bei wie vielen Minuten sind die Preise gleich?"],
      ["{a} + {m}t = {=a+(m-n)*t} + {n}t", "{=m-n}t = {=(m-n)*t} ⇒ t = {y}"], { decimals: 1 }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-fonksiyon-saha-orta", "mat-fonksiyon", 11, 2, [
    K({ a: ar(1, 6), d: ar(1, 9), m: ar(3, 20) }, "a + m", ["a + d", "m", "a + 2 * m", "a + d + m"], ["d * m - a * a > 0", "d != m", "a >= 2", "d >= 2", "d * m - a * a <= 90"],
      ["f(x) = ({a}x + {=d*m-a*a}) / (x − {a}) olduğuna göre (f ∘ f ∘ f)({=a+d}) kaçtır?", "If f(x) = ({a}x + {=d*m-a*a}) / (x − {a}), what is (f ∘ f ∘ f)({=a+d})?", "Es sei f(x) = ({a}x + {=d*m-a*a}) / (x − {a}). Wie groß ist (f ∘ f ∘ f)({=a+d})?"],
      ["f⁻¹(x) = f(x) ⇒ (f ∘ f)(x) = x", "f({=a+d}) = ({=a*(a+d)} + {=d*m-a*a}) / {d} = {y}"], {}),
    K({ x1: ar(1, 5), e: ar(1, 5), m: ar(2, 7), n: ar(1, 12), r: ar(7, 15) }, "m * r + n", ["m * r - n", "m * (r - x1) + n", "m * r + n + m", "r * n + m"], ["r > x1 + e", "n >= 2"],
      ["Doğrusal bir f fonksiyonu için f({x1}) = {=m*x1+n} ve f⁻¹({=m*(x1+e)+n}) = {=x1+e} olduğuna göre f({r}) kaçtır?", "For a linear function f, f({x1}) = {=m*x1+n} and f⁻¹({=m*(x1+e)+n}) = {=x1+e}. What is f({r})?", "Für eine lineare Funktion f gilt f({x1}) = {=m*x1+n} und f⁻¹({=m*(x1+e)+n}) = {=x1+e}. Wie groß ist f({r})?"],
      ["m = ({=m*(x1+e)+n} − {=m*x1+n}) / ({=x1+e} − {x1}) = {m}", "f(x) = {m}x + {n} ⇒ f({r}) = {y}"], {}),
    K({ p: ar(-4, 3), w: ar(3, 7), a: ar(2, 6) }, "2 * p + w + 2 * a", ["2 * p + w + a", "abs(2 * p + w)", "abs(2 * p + w - 2 * a)", "w + 2 * a"], ["p != 0", "p + w != 0", "2 * p + w + 2 * a >= 3", "2 * p + w > 0"],
      ["Şekilde f fonksiyonunun grafiği olan parabol verilmiştir. f(x − {a}) = 0 denkleminin köklerinin toplamı kaçtır?", "The figure shows the parabola that is the graph of f. What is the sum of the roots of f(x − {a}) = 0?", "Die Abbildung zeigt die Parabel, die der Graph von f ist. Wie groß ist die Summe der Lösungen von f(x − {a}) = 0?"],
      ["x − {a} = {p},  x − {a} = {=p+w}", "x<sub>1</sub> + x<sub>2</sub> = {=p+a} + {=p+w+a} = {y}"],
      { figure: (u, f) => { const q = u.p + u.w, g = (x) => (x - u.p) * (x - q), D = (u.w * u.w) / 4, E = eksen(f, { x: [Math.min(0, u.p) - 1.2, Math.max(0, q) + 1.2], y: [-D * 1.15, D * 0.75], w: 260, h: 190, sol: 16 }); E.cerceve().fn(g).nk(u.p, 0).nk(q, 0).xt(u.p, undefined, 13, -9).xt(q, undefined, 13, 9); return E.s; } }),
    K({ p: ar(-6, 2), w: ar(8, 30), k: ar(2, 4), a: ar(1, 9) }, "floor((p + w - a) / k) - ceil((p - a) / k) + 1", ["w + 1", "floor((p + w - a) / k) - ceil((p - a) / k)", "k * w + 1", "floor((p + w - a) / k) - ceil((p - a) / k) + 3"], ["floor((p + w - a) / k) - ceil((p - a) / k) >= 3"],
      ["Tanım kümesi [{p}, {=p+w}] olan bir f fonksiyonu için g(x) = f({k}x + {a}) tanımlanıyor. g'nin en geniş tanım kümesinde kaç tam sayı vardır?", "The function f has the domain [{p}, {=p+w}], and g(x) = f({k}x + {a}). How many integers are in the largest possible domain of g?", "Die Funktion f hat den Definitionsbereich [{p}, {=p+w}], und es gilt g(x) = f({k}x + {a}). Wie viele ganze Zahlen enthält der größtmögliche Definitionsbereich von g?"],
      ["{p} ≤ {k}x + {a} ≤ {=p+w}", "{=p-a} ≤ {k}x ≤ {=p+w-a}", "{=ceil((p-a)/k)} ≤ x ≤ {=floor((p+w-a)/k)}: {y}"], {}),
    K({ s: v(40, 42, 45, 48, 50), h: ar(1, 4), c: v(50, 100, 150), e: v(50, 100, 150, 200, 250, 300) }, "c + e * h", ["e * h", "c + h", "c + e", "c + 2 * e * h"], [],
      ["Bir döviz bürosu avroyu {s} TL'den satıyor, {=s-h} TL'den alıyor; satarken ayrıca {c} TL işlem ücreti kesiyor. {=c+s*e} TL'sini avroya çevirip avronun tamamını hemen geri bozduran biri kaç TL kaybeder?", "An exchange office sells euros at {s} TL and buys them at {=s-h} TL; when selling it also keeps a fee of {c} TL. Someone changes {=c+s*e} TL into euros and at once changes all the euros back. How much is lost, in TL?", "Eine Wechselstube verkauft Euro für {s} TL und kauft sie für {=s-h} TL; beim Verkauf behält sie zusätzlich {c} TL Gebühr. Jemand tauscht {=c+s*e} TL in Euro und sofort alle Euro zurück. Wie groß ist der Verlust, in TL?"],
      ["({=c+s*e} − {c}) / {s} = {e} €", "{e} · {=s-h} = {=e*(s-h)} TL", "{=c+s*e} − {=e*(s-h)} = {y} TL"], { unit: "TL" }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-fonksiyon-saha-zor", "mat-fonksiyon", 11, 3, [
    K({ k: ar(2, 5), m: ar(1, 12), t: ar(2, 6) }, "m * (k * t - 1 / t) / (k * k - 1)", ["m / t", "m * (k * t + 1 / t) / (k * k + 1)", "m * (k * t + 1 / t) / (k * k - 1)", "m * t / (k + 1)"], ["m >= 2"],
      ["Sıfırdan farklı her x için f(x) + {k} f(1/x) = {m}/x olduğuna göre f({t}) kaçtır?", "For every x ≠ 0, f(x) + {k} f(1/x) = {m}/x. What is f({t})?", "Für jedes x ≠ 0 gilt f(x) + {k} f(1/x) = {m}/x. Wie groß ist f({t})?"],
      ["x = 1/{t}:  f(1/{t}) + {k} f({t}) = {=m*t}", "x = {t}:  f({t}) + {k} f(1/{t}) = {=m/t:k}", "{=k*k-1} f({t}) = {k} · {=m*t} − {=m/t:k}"], KS),
    K({ b: ar(2, 6), n: ar(7, 60) }, "(n - 1) / 2", ["n / 2", "n - 1", "(n + 1) / 2", "(n - 1) / b"], ["n <= 40", "b != 2"],
      ["f(x) = {=b*b}<sup>x</sup> / ({=b*b}<sup>x</sup> + {b}) olduğuna göre f(1/{n}) + f(2/{n}) + … + f({=n-1}/{n}) toplamı kaçtır?", "If f(x) = {=b*b}<sup>x</sup> / ({=b*b}<sup>x</sup> + {b}), what is f(1/{n}) + f(2/{n}) + … + f({=n-1}/{n})?", "Es sei f(x) = {=b*b}<sup>x</sup> / ({=b*b}<sup>x</sup> + {b}). Wie groß ist f(1/{n}) + f(2/{n}) + … + f({=n-1}/{n})?"],
      ["f(x) + f(1 − x) = 1", ["Toplam ters sırada yazılıp alt alta toplanır: 2S = {=n-1}", "Write the sum in reverse order and add: 2S = {=n-1}", "Summe umgekehrt aufschreiben und addieren: 2S = {=n-1}"], "S = {y}"], { decimals: 1 }),
    K({ m: ar(3, 6), n: ar(3, 8) }, "pow(n, m - 1) * (n - 1)", ["pow(n, m) - 1", "pow(n, m - 1)", "pow(n, m - 2) * (n - 1)", "pow(n, m - 1) * (n - 2)"], ["pow(n, m) <= 5000"],
      ["A kümesi ilk {m}, B kümesi ilk {n} pozitif tam sayıdan oluşuyor. f(1) ≠ f(2) koşulunu sağlayan kaç f: A → B fonksiyonu vardır?", "Set A consists of the first {m} positive integers, set B of the first {n}. How many functions f: A → B satisfy f(1) ≠ f(2)?", "Die Menge A besteht aus den ersten {m} positiven ganzen Zahlen, die Menge B aus den ersten {n}. Wie viele Funktionen f: A → B erfüllen f(1) ≠ f(2)?"],
      [["f(1) için {n}, f(2) için {=n-1}, kalan {=m-2} elemanın her biri için {n} seçenek vardır.", "There are {n} choices for f(1), {=n-1} for f(2) and {n} for each of the other {=m-2}.", "Es gibt {n} Möglichkeiten für f(1), {=n-1} für f(2) und je {n} für die anderen {=m-2}."], "{n} · {=n-1} · {n}<sup>{=m-2}</sup> = {y}"], {}),
    K({ m: v(1, 2, 4), c: ar(1, 6), x: ar(3, 12) }, "x", ["x + 1", "2 * x", "x + c", "x / 2"], ["x % 2 == 0 || m % 2 == 0", "c != x", "m * x <= 24", "c >= 2"],
      ["Şekildeki doğru y = {if:m > 1|{m}|}t + {c} denklemiyle veriliyor. F(x), t = 0 ile t = x arasında doğrunun altında kalan boyalı bölgenin alanıdır. F(x) = {=m*x*x/2+c*x} olduğuna göre x kaçtır?", "The line in the figure has the equation y = {if:m > 1|{m}|}t + {c}. F(x) is the area of the shaded region under the line between t = 0 and t = x. If F(x) = {=m*x*x/2+c*x}, what is x?", "Die Gerade in der Abbildung hat die Gleichung y = {if:m > 1|{m}|}t + {c}. F(x) ist der Inhalt der gefärbten Fläche unter der Geraden zwischen t = 0 und t = x. Es gilt F(x) = {=m*x*x/2+c*x}. Wie groß ist x?"],
      [["Bölge bir yamuktur: F(x) = x · ({c} + {m}x + {c}) / 2", "The region is a trapezium: F(x) = x · ({c} + {m}x + {c}) / 2", "Die Fläche ist ein Trapez: F(x) = x · ({c} + {m}x + {c}) / 2"], "{m}x² + {=2*c}x = {=m*x*x+2*c*x} ⇒ x = {y}"],
      { decimals: 1, figure: (u, f) => { const g = (t) => u.m * t + u.c, X1 = u.x * 1.3, E = eksen(f, { x: [0, X1], y: [0, g(X1)], w: 250, h: 190, ax: "t", ay: "y", sol: 32 }); E.alan(g, 0, u.x); E.cerceve().fn(g, 0, X1); E.s.add(f.line(E.X(u.x), E.Y(0), E.X(u.x), E.Y(g(u.x)), "ln")); E.xt(u.x, "x").yt(u.c).yaz(u.x * 0.5, g(u.x * 0.5) * 0.45, "F(x)", 0, 0, { size: 13 }); return E.s; } }),
    K({ a: ar(1, 9), k: ar(1, 5), n: ar(5, 20) }, "a * n + k * n * (n - 1) / 2", ["a * n", "a * n + k * n * (n - 1)", "a * n + k * n * (n + 1) / 2", "a * n + k * n"], ["k >= 2", "n <= 15"],
      ["Her x ve y gerçek sayısı için f(x + y) = f(x) + f(y) + {k}xy ve f(1) = {a} olduğuna göre f({n}) kaçtır?", "For all real x and y, f(x + y) = f(x) + f(y) + {k}xy, and f(1) = {a}. What is f({n})?", "Für alle reellen x und y gilt f(x + y) = f(x) + f(y) + {k}xy, außerdem f(1) = {a}. Wie groß ist f({n})?"],
      ["f(x + 1) = f(x) + {a} + {k}x", "f({n}) = {n} · {a} + {k} · (1 + 2 + … + {=n-1})", "= {=a*n} + {=k*n*(n-1)/2} = {y}"], {}),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-fonksiyon-saha", "mat-fonksiyon", 11, 2, [
    { vars: { L: v(22, 24, 26, 28, 30), n: v(35, 38, 41, 44, 47), d: v(3, 6, 9, 12) }, where: ["n != 1.5 * L + 2"],
      text: ["Ayak uzunluğu x cm olan birinin ayakkabı numarası yaklaşık f(x) = {=1.5:1}x + 2 ile bulunur.", "The European shoe size of a foot x cm long is roughly f(x) = {=1.5:1}x + 2.", "Die europäische Schuhgröße zu einem x cm langen Fuß ist ungefähr f(x) = {=1.5:1}x + 2."],
      parts: [M("", "1.5 * L + 2", 0, ["Ayak uzunluğu {L} cm olan biri kaç numara giyer?", "What size does a person with a foot {L} cm long wear?", "Welche Größe trägt jemand mit einem {L} cm langen Fuß?"], eT("{=1.5:1} · {L} + 2 = {=1.5*L+2}")), M("cm", "(n - 2) / 1.5", 0, ["f⁻¹({n}) kaçtır; {n} numara giyen birinin ayağı kaç cm'dir?", "What is f⁻¹({n}), the foot length for size {n}, in cm?", "Wie groß ist f⁻¹({n}), die Fußlänge zur Größe {n}, in cm?"], eT("({n} − 2) / {=1.5:1} = {=(n-2)/1.5} cm")), M("cm", "d / 1.5", 0, ["Numaraları arasında {d} fark olan iki kişinin ayak uzunlukları kaç cm farklıdır?", "Two people's sizes differ by {d}. By how many cm do their feet differ?", "Die Größen zweier Personen unterscheiden sich um {d}. Um wie viel cm unterscheiden sich ihre Füße?"], eT("{d} / {=1.5:1} = {=d/1.5} cm"))] },
    { vars: { p: ar(8, 20), i: ar(2, 5), N: v(10, 20, 25, 50), a: ar(3, 9), d: ar(5, 25) }, where: ["p * N > (p - i) * (N + 1)", "p - i >= 5"],
      text: ["Bir toptancı defterin tanesini {p} TL'den satıyor; {N} taneden fazla alan müşteri ise bütün defterler için tane başına {=p-i} TL ödüyor. x defterin ücreti f(x) TL'dir.", "A wholesaler sells notebooks for {p} TL each; customers who buy more than {N} pay {=p-i} TL each for all of them. The price of x notebooks is f(x) TL.", "Ein Großhändler verkauft Hefte für je {p} TL; wer mehr als {N} kauft, zahlt für alle Hefte je {=p-i} TL. Der Preis für x Hefte ist f(x) TL."],
      parts: [M("TL", "a * p", 0, ["f({a}) kaçtır?", "What is f({a})?", "Wie groß ist f({a})?"], eT("{a} · {p} = {=a*p} TL")), M("TL", "(N + d) * (p - i)", 0, ["f({=N+d}) kaçtır?", "What is f({=N+d})?", "Wie groß ist f({=N+d})?"], eT("{=N+d} · {=p-i} = {=(N+d)*(p-i)} TL")), M("TL", "p * N - (p - i) * (N + 1)", 0, ["Müşteri {N} yerine {=N+1} defter alırsa kaç TL az öder?", "How much less does a customer pay for {=N+1} notebooks than for {N}, in TL?", "Wie viel weniger zahlt man für {=N+1} Hefte als für {N}, in TL?"], eT("{N} · {p} − {=N+1} · {=p-i} = {=p*N-(p-i)*(N+1)} TL"))] },
    { vars: { p: ar(2, 7), c: ar(1, 9), t: ar(1, 5), k: ar(2, 8) }, where: ["t < p", "k != t", "k != p", "k != p - t"],
      text: ["Şekilde f(x) = x² − {=2*p}x + {=p*p+c} fonksiyonunun grafiği verilmiştir; T, parabolün tepe noktasıdır.", "The figure shows the graph of f(x) = x² − {=2*p}x + {=p*p+c}; T is the vertex of the parabola.", "Die Abbildung zeigt den Graphen von f(x) = x² − {=2*p}x + {=p*p+c}; T ist der Scheitelpunkt der Parabel."],
      figure: (u, f) => { const g = (x) => (x - u.p) ** 2 + u.c, r = u.p * 1.0, E = eksen(f, { x: [0, 2.1 * u.p], y: [0, g(0) * 1.1], w: 230, h: 190, sol: 28 }); E.cerceve().fn(g, 0, 2 * r).nk(u.p, u.c).yaz(u.p, u.c, "T", 0, -13, { cls: "b" }); return E.s; },
      parts: [M("", "c", 0, ["f'nin en küçük değeri kaçtır?", "What is the least value of f?", "Wie groß ist der kleinste Wert von f?"], eT("f(x) = (x − {p})² + {c} ⇒ {c}")), M("", "2 * p - t", 0, ["f(x) = f({t}) eşitliğini sağlayan öteki x sayısı kaçtır?", "Which other number x satisfies f(x) = f({t})?", "Welche andere Zahl x erfüllt f(x) = f({t})?"], ["x = {p} doğrusuna göre simetri: 2 · {p} − {t} = {=2*p-t}", "symmetry about x = {p}: 2 · {p} − {t} = {=2*p-t}", "Symmetrie zu x = {p}: 2 · {p} − {t} = {=2*p-t}"]), M("", "p + k", 0, ["x ≥ {p} için f⁻¹({=k*k+c}) kaçtır?", "For x ≥ {p}, what is f⁻¹({=k*k+c})?", "Wie groß ist f⁻¹({=k*k+c}) für x ≥ {p}?"], eT("(x − {p})² = {=k*k} ⇒ x = {p} + {k} = {=p+k}"))] },
    { vars: { c: v(20, 25, 30, 40, 50), e: v(30, 40, 60, 80), x: ar(3, 9), y0: ar(2, 10), k: ar(2, 4) }, where: ["x != y0"],
      text: ["Kenarı x dm olan kare biçimli bir aynanın alanı f(x) = x² dm², alanı A dm² olan aynanın fiyatı g(A) = {c}A + {e} TL'dir (alana bağlı cam gideri ve sabit işçilik).", "A square mirror with side x dm has the area f(x) = x² dm²; a mirror with area A dm² costs g(A) = {c}A + {e} TL (glass by area plus fixed labour).", "Ein quadratischer Spiegel mit der Seite x dm hat die Fläche f(x) = x² dm²; ein Spiegel mit der Fläche A dm² kostet g(A) = {c}A + {e} TL (Glas nach Fläche plus feste Arbeitskosten)."],
      parts: [M("TL", "c * x * x + e", 0, ["(g ∘ f)({x}) kaçtır?", "What is (g ∘ f)({x})?", "Wie groß ist (g ∘ f)({x})?"], eT("g({=x*x}) = {c} · {=x*x} + {e} = {=c*x*x+e} TL")), M("dm", "y0", 0, ["Fiyatı {=c*y0*y0+e} TL olan aynanın kenarı kaç dm'dir?", "What is the side of a mirror that costs {=c*y0*y0+e} TL, in dm?", "Wie lang ist die Seite eines Spiegels, der {=c*y0*y0+e} TL kostet, in dm?"], eT("{c}x² = {=c*y0*y0} ⇒ x² = {=y0*y0} ⇒ x = {y0} dm")), M("TL", "c * x * x * (k * k - 1)", 0, ["Kenarı {x} dm yerine {=k*x} dm olan ayna kaç TL daha pahalıdır?", "How much more does a mirror with side {=k*x} dm cost than one with side {x} dm, in TL?", "Wie viel mehr kostet ein Spiegel mit der Seite {=k*x} dm als einer mit {x} dm, in TL?"], eT("{c} · ({=k*k*x*x} − {=x*x}) = {=c*x*x*(k*k-1)} TL"))] },
    { vars: { n: ar(3, 6), m: ar(2, 6) }, where: ["m != n", "pow(m, n) <= 5000"],
      text: ["Bir kampta {n} öğrencinin her biri, {m} atölyeden birini seçiyor. Seçim, öğrenciler kümesinden atölyeler kümesine bir fonksiyondur.", "At a camp each of {n} students chooses one of {m} workshops. The choice is a function from the set of students to the set of workshops.", "In einem Camp wählt jede von {n} Personen einen von {m} Workshops. Die Wahl ist eine Funktion von der Menge der Personen in die Menge der Workshops."],
      parts: [M("", "pow(m, n)", 0, ["Kaç farklı seçim yapılabilir?", "How many different choices are possible?", "Wie viele verschiedene Wahlen sind möglich?"], eT("{m}<sup>{n}</sup> = {=pow(m,n)}")), M("", "m", 0, ["Seçimlerin kaçında herkes aynı atölyededir (sabit fonksiyon)?", "In how many of them is everyone in the same workshop (constant function)?", "Bei wie vielen sind alle im selben Workshop (konstante Funktion)?"], eT("{m}")), M("", "n * (m - 1) * m", 0, ["Seçimlerin kaçında tam {=n-1} öğrenci aynı atölyede, kalan öğrenci başka atölyededir?", "In how many of them are exactly {=n-1} students in one workshop and the remaining one in another?", "Bei wie vielen sind genau {=n-1} Personen in einem Workshop und die übrige in einem anderen?"], eT("{n} · {m} · {=m-1} = {=n*m*(m-1)}"))] },
  ]);
})();
