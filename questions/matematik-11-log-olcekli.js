// MATEMATİK · 11. sınıf (Maarif MAT.11 üstel ve logaritmik fonksiyonlar): grafik, tanım kümesi, artan ve azalanlık, basamak sayısı, model ve denklem (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-log-olcekli.js sayma, tarama ya da sayısal hesapla bağımsız olarak bulur.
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
  // serpme diyagramı: P noktaları, eksen adları; dogru [m, n] eğilim doğrusu
  const eT = (t) => [t, t, t];
  const tab = (f, W, g, sat) => { const s = f.svg(W, 12 + 30 * sat.length); s.add(f.table(4, 6, g, 30, sat.map((l) => l.map((v) => (typeof v === "number" ? f.n(v) : v))))); return s; };
  const lg = (b, x) => Math.log(x) / Math.log(b);
  const pow = Math.pow, sqrt = Math.sqrt;
  // ---------- 1) kolay ----------
  kalip("mat-11-log-olcekli-kolay", "mat-logaritma", 11, 1, [
    K({ b: ar(2, 12), k: ar(2, 6), a: ar(1, 9) }, "pow(b, k)",
      ["pow(b, k - 1)", "pow(b, k + 1)", "b * k", "2 * pow(b, k)"],
      ["pow(b, k) <= 1100"],
      ["f(x) = √({k} − log<sub>{b}</sub>(x − {a})) fonksiyonunun tanım kümesinde kaç tam sayı vardır? (Şekilde y = log<sub>{b}</sub>(x − {a}) ile y = {k} çizilmiştir.)", "How many integers belong to the domain of f(x) = √({k} − log<sub>{b}</sub>(x − {a}))? (The figure shows y = log<sub>{b}</sub>(x − {a}) and y = {k}.)", "Wie viele ganze Zahlen gehören zum Definitionsbereich von f(x) = √({k} − log<sub>{b}</sub>(x − {a}))? (Die Abbildung zeigt y = log<sub>{b}</sub>(x − {a}) und y = {k}.)"],
      [["Kök içi için log<sub>{b}</sub>(x − {a}) ≤ {k}, logaritma için x − {a} > 0 gerekir.", "We need log<sub>{b}</sub>(x − {a}) ≤ {k} under the root and x − {a} > 0 for the logarithm.", "Unter der Wurzel braucht man log<sub>{b}</sub>(x − {a}) ≤ {k}, für den Logarithmus x − {a} > 0."], "0 &lt; x − {a} ≤ {b}<sup>{k}</sup> = {=pow(b,k)}", ["Tam sayılar {=a+1} sayısından {=a+pow(b,k)} sayısına kadardır: {y} tane", "The integers run from {=a+1} to {=a+pow(b,k)}: {y} of them", "Die ganzen Zahlen reichen von {=a+1} bis {=a+pow(b,k)}; das sind {y}"]], {
        figure: (u, f) => { const xm = u.a + pow(u.b, u.k) * 1.5, E = eksen(f, { x: [0, xm], y: [-1, u.k + 1.5], w: 290, h: 190 }); E.cerceve().fn((t) => lg(u.b, t - u.a), u.a + xm / 2000, xm, "plot", 400); E.s.add(f.line(E.X(0), E.Y(u.k), E.X(xm), E.Y(u.k), "dash")); E.yt(u.k); return E.s; } }),
    K({ a: ar(1, 12), d: ar(4, 15) }, "d - 1",
      ["d", "d + 1", "a + d - 1", "d - 2"],
      ["a != 1", "d - 2 > 0"],
      ["f(x) = ((k − {a}) / {d})<sup>x</sup> fonksiyonunun azalan bir üstel fonksiyon olmasını sağlayan kaç tam sayı k vardır?", "For how many integers k is f(x) = ((k − {a}) / {d})<sup>x</sup> a decreasing exponential function?", "Für wie viele ganze Zahlen k ist f(x) = ((k − {a}) / {d})<sup>x</sup> eine fallende Exponentialfunktion?"],
      [["Azalan üstel fonksiyonda taban 0 ile 1 arasındadır.", "In a decreasing exponential function the base lies between 0 and 1.", "Bei einer fallenden Exponentialfunktion liegt die Basis zwischen 0 und 1."], "0 &lt; (k − {a}) / {d} &lt; 1 ⇒ {a} &lt; k &lt; {=a+d}", ["k = {=a+1}, …, {=a+d-1}: toplam {y} değer", "k = {=a+1}, …, {=a+d-1}: {y} values", "k = {=a+1}, …, {=a+d-1}: {y} Werte"]]),
    K({ b: ar(2, 5), h: ar(1, 4), c: ar(2, 6) }, "pow(b, h)",
      ["b * h", "pow(h, b)", "pow(b, h - 1)", "pow(b, h + 1)"],
      ["pow(b, h) <= 700", "h >= 2"],
      ["Şekilde y = f(x) = {c} · {b}<sup>x</sup> eğrisi ve bunun {h} birim sağa ötelenmesiyle oluşan y = g(x) eğrisi verilmiştir. Her x için f(x) = m · g(x) olduğuna göre m kaçtır?", "The figure shows the curve y = f(x) = {c} · {b}<sup>x</sup> and the curve y = g(x) obtained by shifting it {h} units to the right. If f(x) = m · g(x) for every x, what is m?", "Die Abbildung zeigt die Kurve y = f(x) = {c} · {b}<sup>x</sup> und die Kurve y = g(x), die durch Verschieben um {h} Einheiten nach rechts entsteht. Für jedes x gilt f(x) = m · g(x). Wie groß ist m?"],
      ["g(x) = f(x − {h}) = {c} · {b}<sup>x − {h}</sup>", "f(x) / g(x) = {b}<sup>{h}</sup> = {y}"], {
        figure: (u, f) => { const top = u.c * pow(u.b, 2), F = (t) => u.c * pow(u.b, t), E = eksen(f, { x: [-2, 2 + u.h], y: [0, top * 1.05], w: 290, h: 210 }); E.cerceve().fn(F, -2, 2, "plot", 120).fn((t) => F(t - u.h), -2, 2 + u.h, "plot", 160); E.s.add(f.arrow(E.X(1), E.Y(F(1)), E.X(1 + u.h), E.Y(F(1)), "dash", 6)); E.yaz(2, top, "f", -11, 2); E.yaz(2 + u.h, top, "g", 10, 2); return E.s; } }),
    K({ b: ar(2, 9), d: ar(2, 5), s: ar(1, 3) }, "ceil((d + s) / log(b)) - ceil((d - 1) / log(b))",
      ["ceil((d + s) / log(b)) - ceil((d - 1) / log(b)) + 1", "s + 1", "ceil((d + s) / log(b)) - 1", "ceil((d + s) / log(b)) - ceil((d - 1) / log(b)) - 1"],
      ["y >= 2", "pow(10, d + s) <= 10000000"],
      ["n pozitif bir tam sayıdır. {b}<sup>n</sup> sayısının en az {d}, en çok {=d+s} basamaklı olduğu kaç farklı n vardır? (Şekilde logaritmik ölçekli eksende bu aralık kalın çizilmiştir.)", "n is a positive integer. For how many values of n does {b}<sup>n</sup> have at least {d} and at most {=d+s} digits? (The figure marks this range on a logarithmic axis.)", "n ist eine positive ganze Zahl. Für wie viele Werte von n hat {b}<sup>n</sup> mindestens {d} und höchstens {=d+s} Stellen? (Die Abbildung markiert diesen Bereich auf einer logarithmischen Achse.)"],
      [["Koşul: 10<sup>{=d-1}</sup> ≤ {b}<sup>n</sup> &lt; 10<sup>{=d+s}</sup>", "Condition: 10<sup>{=d-1}</sup> ≤ {b}<sup>n</sup> &lt; 10<sup>{=d+s}</sup>", "Bedingung: 10<sup>{=d-1}</sup> ≤ {b}<sup>n</sup> &lt; 10<sup>{=d+s}</sup>"], ["Kuvvetler yazılınca uyan üsler n = {=ceil((d-1)/log(b))}, …, {=ceil((d+s)/log(b))-1} olur.", "Listing the powers, the exponents that fit are n = {=ceil((d-1)/log(b))}, …, {=ceil((d+s)/log(b))-1}.", "Schreibt man die Potenzen auf, passen die Exponenten n = {=ceil((d-1)/log(b))}, …, {=ceil((d+s)/log(b))-1}."], ["Sayıları: {y}", "Their number is {y}", "Ihre Anzahl ist {y}"]], {
        figure: (u, f) => { const s = f.svg(330, 76), X = (k) => 24 + k * 40; s.add(f.arrow(14, 34, 322, 34, "thin", 7), f.line(X(u.d - 1), 34, X(u.d + u.s), 34, "plot")); for (let k = 0; k <= 7; k++) s.add(f.line(X(k), 29, X(k), 39, "thin"), f.text(X(k), 56, "10" + "⁰¹²³⁴⁵⁶⁷"[k], { size: 13 })); return s; } }),
    K({ i: ar(1, 6), n: ar(4, 18) }, "pick(i, 32, 125, 128, 343, 729, 27)",
      ["pick(i, 27, 81, 121, 256, 625, 25)", "pick(i, 25, 64, 81, 243, 512, 16)", "pick(i, 10, 15, 22, 21, 18, 9)", "pick(i, 2, 5, 2, 7, 3, 3)"],
      [],
      ["{=pick(i,2,2,2,2,2,2)}<sup>{=pick(i,5,6,7,8,9,4)*n}</sup>, 3<sup>{=pick(i,3,4,4,5,6,3)*n}</sup> ve {=pick(i,5,5,11,7,5,5)}<sup>{=pick(i,2,3,2,3,4,2)*n}</sup> sayılarından en büyüğünün {n}. dereceden kökü kaçtır?", "What is the {n}th root of the greatest of the numbers 2<sup>{=pick(i,5,6,7,8,9,4)*n}</sup>, 3<sup>{=pick(i,3,4,4,5,6,3)*n}</sup> and {=pick(i,5,5,11,7,5,5)}<sup>{=pick(i,2,3,2,3,4,2)*n}</sup>?", "Wie groß ist die {n}-te Wurzel aus der größten der Zahlen 2<sup>{=pick(i,5,6,7,8,9,4)*n}</sup>, 3<sup>{=pick(i,3,4,4,5,6,3)*n}</sup> und {=pick(i,5,5,11,7,5,5)}<sup>{=pick(i,2,3,2,3,4,2)*n}</sup>?"],
      [["Üçü de aynı {n}. kuvvet biçiminde yazılır; kuvvet fonksiyonu pozitif sayılarda artandır.", "Write all three as {n}th powers; the power function is increasing for positive numbers.", "Alle drei schreibt man als {n}-te Potenzen; die Potenzfunktion ist für positive Zahlen steigend."], "2<sup>{=pick(i,5,6,7,8,9,4)}</sup> = {=pick(i,32,64,128,256,512,16)},  3<sup>{=pick(i,3,4,4,5,6,3)}</sup> = {=pick(i,27,81,81,243,729,27)},  {=pick(i,5,5,11,7,5,5)}<sup>{=pick(i,2,3,2,3,4,2)}</sup> = {=pick(i,25,125,121,343,625,25)}", ["En büyüğü {y}", "The greatest is {y}", "Die größte ist {y}"]]),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-log-olcekli-orta", "mat-logaritma", 11, 2, [
    K({ b: ar(2, 7), p: ar(2, 6), q: ar(1, 9), r: ar(2, 20) }, "ceil((r + q) / (p - 1)) - 1",
      ["ceil((r + q) / (p - 1))", "ceil((r - q) / (p - 1)) - 1", "ceil((r + q) / p) - 1", "r + q - 1"],
      ["r > q + p", "y >= 3"],
      ["f(x) = {b}<sup>x</sup> + x olmak üzere f({p}a − {q}) &lt; f(a + {r}) eşitsizliğini sağlayan kaç pozitif tam sayı a vardır?", "Let f(x) = {b}<sup>x</sup> + x. How many positive integers a satisfy f({p}a − {q}) &lt; f(a + {r})?", "Sei f(x) = {b}<sup>x</sup> + x. Wie viele positive ganze Zahlen a erfüllen f({p}a − {q}) &lt; f(a + {r})?"],
      [["{b}<sup>x</sup> ve x artandır, toplamları f de artandır.", "{b}<sup>x</sup> and x are increasing, so their sum f is increasing.", "{b}<sup>x</sup> und x sind steigend, also ist auch ihre Summe f steigend."], "{p}a − {q} &lt; a + {r} ⇒ a &lt; {=r+q} / {=p-1}", ["Bu koşulu sağlayan pozitif tam sayıların sayısı: {y}", "Number of positive integers satisfying it: {y}", "Anzahl der positiven ganzen Zahlen, die das erfüllen: {y}"]]),
    K({ b: ar(2, 3), m: ar(2, 4), n: ar(2, 4), c: ar(1, 6) }, "c",
      ["m + n + c", "2 * c", "m + n + 2 * c", "m + c"],
      ["m != n"],
      ["a ve c sabit sayılar olmak üzere f(x) = log<sub>a</sub> x + c fonksiyonunda f({=pow(b,m)}) = {=m+c}, f({=pow(b,n)}) = {=n+c} ve f({=pow(b,m+n)}) = {=m+n+c} oluyor. c kaçtır?", "For constants a and c the function f(x) = log<sub>a</sub> x + c satisfies f({=pow(b,m)}) = {=m+c}, f({=pow(b,n)}) = {=n+c} and f({=pow(b,m+n)}) = {=m+n+c}. What is c?", "Für Konstanten a und c gilt bei f(x) = log<sub>a</sub> x + c: f({=pow(b,m)}) = {=m+c}, f({=pow(b,n)}) = {=n+c} und f({=pow(b,m+n)}) = {=m+n+c}. Wie groß ist c?"],
      [["{=pow(b,m)} · {=pow(b,n)} = {=pow(b,m+n)} olduğundan f({=pow(b,m)}) + f({=pow(b,n)}) = f({=pow(b,m+n)}) + c", "Since {=pow(b,m)} · {=pow(b,n)} = {=pow(b,m+n)}, we get f({=pow(b,m)}) + f({=pow(b,n)}) = f({=pow(b,m+n)}) + c", "Wegen {=pow(b,m)} · {=pow(b,n)} = {=pow(b,m+n)} gilt f({=pow(b,m)}) + f({=pow(b,n)}) = f({=pow(b,m+n)}) + c"], "c = {=m+c} + {=n+c} − {=m+n+c} = {y}"]),
    K({ b: ar(2, 5), k: ar(2, 3), n: ar(30, 49) }, "n - 2",
      ["pow(b, k)", "n - pow(b, k)", "n - pow(b, k) - 1", "pow(b, k) - 1"],
      ["n > pow(b, k) + 2", "pow(b, k) >= 4"],
      ["f(x) = log({n} − x) + 1 / (log<sub>{b}</sub> x − {k}) fonksiyonunun tanım kümesinde kaç tam sayı vardır?", "How many integers belong to the domain of f(x) = log({n} − x) + 1 / (log<sub>{b}</sub> x − {k})?", "Wie viele ganze Zahlen gehören zum Definitionsbereich von f(x) = log({n} − x) + 1 / (log<sub>{b}</sub> x − {k})?"],
      ["x &lt; {n}, x > 0", ["Payda sıfır olamaz: x ≠ {b}<sup>{k}</sup> = {=pow(b,k)}", "The denominator must not be zero: x ≠ {b}<sup>{k}</sup> = {=pow(b,k)}", "Der Nenner darf nicht null sein: x ≠ {b}<sup>{k}</sup> = {=pow(b,k)}"], "({n} − 1) − 1 = {y}"], {
        figure: (u, f) => { const xm = u.n * 1.12, E = eksen(f, { x: [0, xm], y: [-1, u.k + 1.8], w: 300, h: 190 }); E.cerceve().fn((t) => lg(u.b, t), xm / 2000, xm, "plot", 400); E.s.add(f.line(E.X(0), E.Y(u.k), E.X(xm), E.Y(u.k), "dash"), f.line(E.X(u.n), E.Y(0), E.X(u.n), E.Y(u.k + 1.4), "dash")); E.yt(u.k); E.xt(u.n); return E.s; } }),
    K({ i: ar(3, 6), j: ar(1, 4), h: ar(2, 6), g: ar(2, 6), c: ar(2, 9) }, "c * pow(2, i - j)",
      ["c * pow(2, i + j)", "c * pow(2, i) - c * pow(2, j)", "c * pow(2, i) / j", "c * pow(2, i)"],
      ["i > j", "h != g", "c * pow(2, i) <= 800", "i - j >= 1"],
      ["Bir kültürde {c} hücre vardır. Hücre sayısı önce her {h} saatte 2 katına çıkıyor; {=h*i} saat sonra ortam değiştiriliyor ve sayı her {g} saatte yarıya iniyor. Değişiklikten {=g*j} saat sonra kaç hücre kalır?", "A culture contains {c} cells. At first the number doubles every {h} hours; after {=h*i} hours the medium is changed and the number then halves every {g} hours. How many cells are left {=g*j} hours after the change?", "Eine Kultur enthält {c} Zellen. Zunächst verdoppelt sich die Anzahl alle {h} Stunden; nach {=h*i} Stunden wird das Medium gewechselt, und danach halbiert sie sich alle {g} Stunden. Wie viele Zellen sind {=g*j} Stunden nach dem Wechsel noch vorhanden?"],
      [["Değişiklik anında: {c} · 2<sup>{i}</sup> = {=c*pow(2,i)}", "At the change: {c} · 2<sup>{i}</sup> = {=c*pow(2,i)}", "Beim Wechsel: {c} · 2<sup>{i}</sup> = {=c*pow(2,i)}"], ["Sonra {j} kez yarıya iner: {=c*pow(2,i)} / 2<sup>{j}</sup> = {y}", "Then it halves {j} times: {=c*pow(2,i)} / 2<sup>{j}</sup> = {y}", "Danach halbiert sie sich {j}-mal: {=c*pow(2,i)} / 2<sup>{j}</sup> = {y}"]], {
        figure: (u, f) => { const T = u.h * u.i, T2 = T + u.g * u.j, tepe = u.c * pow(2, u.i), E = eksen(f, { x: [0, T2 + 2], y: [0, tepe * 1.1], w: 290, h: 200, ax: "t", ay: "N", sol: 42 }); E.cerceve().fn((t) => u.c * pow(2, t / u.h), 0, T).fn((t) => tepe / pow(2, (t - T) / u.g), T, T2); E.yt(u.c); E.xt(T); E.xt(T2); E.s.add(f.line(E.X(T), E.Y(0), E.X(T), E.Y(tepe), "dash")); return E.s; } }),
    K({ a: ar(5, 30), b: ar(4, 20), k: ar(2, 5), i: ar(1, 2) }, "pow(2, 2 * k) - pow(2, k)",
      ["pow(2, k) - 1", "pow(2, 2 * k) - 1", "pow(2, k)", "2 * pow(2, k) - 2"],
      ["a != b"],
      ["Bir oyuncunun puanı, t gün alıştırmadan sonra P(t) = {a} + {b} · log<sub>2</sub>(t + 1) oluyor. Puan başlangıca göre {=b*k} arttıktan sonra, aynı miktarda bir artış daha için kaç gün daha alıştırma gerekir?", "After t days of practice a player's score is P(t) = {a} + {b} · log<sub>2</sub>(t + 1). After the score has risen by {=b*k} from the start, how many more days of practice are needed for the same rise again?", "Nach t Übungstagen beträgt die Punktzahl einer Person P(t) = {a} + {b} · log<sub>2</sub>(t + 1). Wie viele weitere Übungstage sind nötig, um nach einem Anstieg um {=b*k} seit Beginn noch einmal um denselben Betrag zu steigen?"],
      [["İlk artış: {b} · log<sub>2</sub>(t + 1) = {=b*k} ⇒ t = {=pow(2,k)-1}", "First rise: {b} · log<sub>2</sub>(t + 1) = {=b*k} ⇒ t = {=pow(2,k)-1}", "Erster Anstieg: {b} · log<sub>2</sub>(t + 1) = {=b*k} ⇒ t = {=pow(2,k)-1}"], ["Toplam {=2*b*k} artış için t = {=pow(2,2*k)-1}", "For a total rise of {=2*b*k}: t = {=pow(2,2*k)-1}", "Für einen Gesamtanstieg von {=2*b*k}: t = {=pow(2,2*k)-1}"], "{=pow(2,2*k)-1} − {=pow(2,k)-1} = {y}"], { unit: ["gün", "days", "Tage"], decimals: 1,
        figure: (u, f) => { const T = pow(2, 2 * u.k) - 1, P = (t) => u.a + u.b * lg(2, t + 1), E = eksen(f, { x: [0, T * 1.08], y: [0, P(T) * 1.15], w: 290, h: 190, ax: "t", ay: "P", sol: 40 }); E.cerceve().fn(P, 0, T * 1.05, "plot", 300); E.yt(u.a); return E.s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-log-olcekli-zor", "mat-logaritma", 11, 3, [
    K({ b: ar(2, 8), p: ar(1, 3), d: ar(1, 2), a: ar(1, 9) }, "pow(b, p + d) - pow(b, p)",
      ["pow(b, p + d) - pow(b, p) + 1", "pow(b, p + d) - pow(b, p) - 1", "pow(b, d)", "pow(b, p + d) - 1"],
      ["pow(b, p + d) <= 1300"],
      ["f(x) = log(log<sub>{b}</sub>(x − {a}) − {p}) + √({=p+d} − log<sub>{b}</sub>(x − {a})) fonksiyonunun tanım kümesinde kaç tam sayı vardır?", "How many integers belong to the domain of f(x) = log(log<sub>{b}</sub>(x − {a}) − {p}) + √({=p+d} − log<sub>{b}</sub>(x − {a}))?", "Wie viele ganze Zahlen gehören zum Definitionsbereich von f(x) = log(log<sub>{b}</sub>(x − {a}) − {p}) + √({=p+d} − log<sub>{b}</sub>(x − {a}))?"],
      [["Logaritma için log<sub>{b}</sub>(x − {a}) > {p}, kök için log<sub>{b}</sub>(x − {a}) ≤ {=p+d}", "The logarithm needs log<sub>{b}</sub>(x − {a}) > {p}, the root needs log<sub>{b}</sub>(x − {a}) ≤ {=p+d}", "Der Logarithmus verlangt log<sub>{b}</sub>(x − {a}) > {p}, die Wurzel log<sub>{b}</sub>(x − {a}) ≤ {=p+d}"], "{=pow(b,p)} &lt; x − {a} ≤ {=pow(b,p+d)}", "{=pow(b,p+d)} − {=pow(b,p)} = {y}"], {
        figure: (u, f) => { const xm = u.a + pow(u.b, u.p + u.d) * 1.25, E = eksen(f, { x: [0, xm], y: [-1, u.p + u.d + 1], w: 290, h: 190 }); E.cerceve().fn((t) => lg(u.b, t - u.a), u.a + xm / 2000, xm, "plot", 400); [u.p, u.p + u.d].forEach((t) => { E.s.add(f.line(E.X(0), E.Y(t), E.X(xm), E.Y(t), "dash")); E.yt(t); }); return E.s; } }),
    K({ b: ar(2, 3), p: ar(1, 5), m: ar(2, 5), c: ar(1, 6) }, "pow(b, m) + c",
      ["pow(b, m)", "b * m + c", "pow(b, m + 1) + c", "pow(b, m - 1) + c"],
      ["p * p > m"],
      ["f(x) = (1/{b})<sup>x² − {=2*p}x + {=p*p-m}</sup> + {c} fonksiyonunun alabileceği en büyük değer kaçtır?", "What is the greatest value of f(x) = (1/{b})<sup>x² − {=2*p}x + {=p*p-m}</sup> + {c}?", "Wie groß ist der größte Wert von f(x) = (1/{b})<sup>x² − {=2*p}x + {=p*p-m}</sup> + {c}?"],
      [["Taban 1'den küçük olduğu için f, üs en küçükken en büyük olur.", "The base is less than 1, so f is greatest when the exponent is smallest.", "Die Basis ist kleiner als 1, daher ist f am größten, wenn der Exponent am kleinsten ist."], ["x = {p} için üs: {=p*p} − {=2*p*p} + {=p*p-m} = −{m}", "At x = {p} the exponent is {=p*p} − {=2*p*p} + {=p*p-m} = −{m}", "Für x = {p} ist der Exponent {=p*p} − {=2*p*p} + {=p*p-m} = −{m}"], "(1/{b})<sup>−{m}</sup> + {c} = {y}"], {
        figure: (u, f) => { const F = (t) => pow(u.b, u.m - (t - u.p) * (t - u.p)) + u.c, E = eksen(f, { x: [u.p - 3, u.p + 3], y: [0, (pow(u.b, u.m) + u.c) * 1.15], w: 290, h: 180 }); E.cerceve().fn(F, u.p - 3, u.p + 3, "plot", 200); E.yaz(u.p + 1.2, F(u.p + 1), "f", 8, 0); return E.s; } }),
    K({ b: ar(2, 4), p: ar(1, 3), c: ar(1, 8) }, "(pow(pow(b, p) + c, 2) - p * p) / 2",
      ["(pow(pow(b, p) + c, 2) + p * p) / 2", "pow(pow(b, p) + c, 2) - p * p", "(pow(pow(b, p), 2) - p * p) / 2", "(pow(b, p) + c - p) * (pow(b, p) + c - p) / 2"],
      ["pow(b, p) + c <= 40"],
      ["Şekilde y = {b}<sup>x</sup> + {c} eğrisi ve onun y = x doğrusuna göre simetriği olan eğri verilmiştir. A, ilk eğri üzerinde apsisi {p} olan noktadır; B ise A'nın y = x doğrusuna göre simetriğidir. O başlangıç noktası olduğuna göre OAB üçgeninin alanı kaç birimkaredir?", "The figure shows the curve y = {b}<sup>x</sup> + {c} and its mirror image in the line y = x. A is the point of the first curve with x-coordinate {p}, and B is the mirror image of A in the line y = x. O is the origin. What is the area of triangle OAB?", "Die Abbildung zeigt die Kurve y = {b}<sup>x</sup> + {c} und ihr Spiegelbild an der Geraden y = x. A ist der Punkt der ersten Kurve mit der x-Koordinate {p}, B das Spiegelbild von A an der Geraden y = x, O der Ursprung. Wie groß ist der Flächeninhalt des Dreiecks OAB?"],
      ["A({p}, {=pow(b,p)+c}), B({=pow(b,p)+c}, {p})", ["Köşesi O olan üçgende alan: |x_A · y_B − x_B · y_A| / 2", "For a triangle with vertex O the area is |x_A · y_B − x_B · y_A| / 2", "Für ein Dreieck mit der Ecke O ist der Flächeninhalt |x_A · y_B − x_B · y_A| / 2"], "({=pow(b,p)+c}² − {p}²) / 2 = {y}"], { decimals: 1,
        figure: (u, f) => { const Y = pow(u.b, u.p) + u.c, M = Y * 1.25, F = (t) => pow(u.b, t) + u.c, s = f.svg(280, 280), X = (t) => 26 + (t / M) * 225, Z = (t) => 254 - (t / M) * 225; s.add(f.arrow(X(0), Z(0), X(M) + 14, Z(0), "thin", 7), f.arrow(X(0), Z(0), X(0), Z(M) - 14, "thin", 7), f.text(X(M) + 18, Z(0) - 10, "x", { size: 12 }), f.text(X(0) + 11, Z(M) - 14, "y", { size: 12 }), f.text(X(0) - 9, Z(0) + 11, "O", { size: 13 }), f.line(X(0), Z(0), X(M), Z(M), "dash")); const a = [], b = []; for (let i = 0; i <= 200; i++) { const t = (i / 200) * u.p * 1.3, w = F(t); if (w <= M) { a.push([X(t), Z(w)]); b.push([X(w), Z(t)]); } } s.add(f.polyline(a, "plot"), f.polyline(b, "plot"), f.line(X(0), Z(0), X(u.p), Z(Y), "ln"), f.line(X(0), Z(0), X(Y), Z(u.p), "ln"), f.line(X(u.p), Z(Y), X(Y), Z(u.p), "ln"), f.dot(X(u.p), Z(Y), 3.5), f.dot(X(Y), Z(u.p), 3.5), f.text(X(u.p) + 12, Z(Y) - 4, "A", { size: 13, halo: true }), f.text(X(Y) + 4, Z(u.p) - 12, "B", { size: 13, halo: true })); return s; } }),
    K({ u: ar(1, 8), w: ar(1, 8) }, "pow(2, u) + pow(2, w)",
      ["pow(2, u + w)", "pow(2, max(u, w))", "u + w", "pow(2, u) * w + pow(2, w) * u"],
      ["u != w"],
      ["log<sub>2</sub> x + log<sub>4</sub> y = {=u+w/2:1} ve log<sub>4</sub> x + log<sub>2</sub> y = {=u/2+w:1} olduğuna göre x + y kaçtır?", "log<sub>2</sub> x + log<sub>4</sub> y = {=u+w/2:1} and log<sub>4</sub> x + log<sub>2</sub> y = {=u/2+w:1}. What is x + y?", "Es gilt log<sub>2</sub> x + log<sub>4</sub> y = {=u+w/2:1} und log<sub>4</sub> x + log<sub>2</sub> y = {=u/2+w:1}. Wie groß ist x + y?"],
      ["a = log<sub>2</sub> x, c = log<sub>2</sub> y: a + c/2 = {=u+w/2:1}, a/2 + c = {=u/2+w:1}", "a = {u}, c = {w}", "x + y = 2<sup>{u}</sup> + 2<sup>{w}</sup> = {y}"], { decimals: 1 }),
    K({ a: v(4, 9, 16, 25, 36, 49), n: ar(5, 40) }, "(n - 1) / 2",
      ["n / 2", "n - 1", "(n + 1) / 2", "(n - 1) / 4"],
      [],
      ["f(x) = {a}<sup>x</sup> / ({a}<sup>x</sup> + {=sqrt(a)}) olmak üzere f(1/{n}) + f(2/{n}) + … + f({=n-1}/{n}) toplamı kaçtır?", "Let f(x) = {a}<sup>x</sup> / ({a}<sup>x</sup> + {=sqrt(a)}). What is the sum f(1/{n}) + f(2/{n}) + … + f({=n-1}/{n})?", "Sei f(x) = {a}<sup>x</sup> / ({a}<sup>x</sup> + {=sqrt(a)}). Wie groß ist die Summe f(1/{n}) + f(2/{n}) + … + f({=n-1}/{n})?"],
      ["f(1 − x) = {=sqrt(a)} / ({a}<sup>x</sup> + {=sqrt(a)}) ⇒ f(x) + f(1 − x) = 1", ["{=n-1} terim, baştan ve sondan eşleşen ikililerin toplamı 1'dir; her terim ortalama 1/2 eder.", "There are {=n-1} terms; pairs taken from both ends add up to 1, so a term is 1/2 on average.", "Es sind {=n-1} Summanden; Paare von beiden Enden ergeben 1, im Mittel ist ein Summand also 1/2."], "{=n-1} · 1/2 = {y}"], { decimals: 1 }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-log-olcekli", "mat-logaritma", 11, 2, [
    { vars: { a: ar(1, 9), b: ar(2, 4), k: ar(2, 4) }, where: ["pow(b, k) <= 300"],
      text: ["Şekilde g(x) = {k} − log<sub>{b}</sub>(x − {a}) fonksiyonunun grafiği verilmiştir.", "The figure shows the graph of g(x) = {k} − log<sub>{b}</sub>(x − {a}).", "Die Abbildung zeigt den Graphen von g(x) = {k} − log<sub>{b}</sub>(x − {a})."],
      figure: (u, f) => { const xm = u.a + pow(u.b, u.k) * 1.3, F = (t) => u.k - lg(u.b, t - u.a), E = eksen(f, { x: [0, xm], y: [-1, u.k + 3], w: 290, h: 200 }); E.cerceve().fn(F, u.a + 0.001 * xm, xm, "plot", 500); E.s.add(f.line(E.X(u.a), E.Y(-1), E.X(u.a), E.Y(u.k + 3), "dash")); return E.s; },
      parts: [M("", "a + 1", 0, ["g'nin tanım kümesindeki en küçük tam sayı kaçtır?", "What is the smallest integer in the domain of g?", "Welche ist die kleinste ganze Zahl im Definitionsbereich von g?"], eT("x − {a} > 0 ⇒ x > {a}, x = {=a+1}")),
        M("", "a + pow(b, k)", 0, ["Grafik x eksenini hangi apsiste keser?", "At which x-value does the graph cross the x-axis?", "Bei welchem x-Wert schneidet der Graph die x-Achse?"], eT("log<sub>{b}</sub>(x − {a}) = {k} ⇒ x − {a} = {=pow(b,k)} ⇒ x = {=a+pow(b,k)}")),
        M("", "pow(b, k)", 0, ["g(x) ≥ 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy g(x) ≥ 0?", "Wie viele ganze Zahlen erfüllen g(x) ≥ 0?"], ["g azalandır: {a} &lt; x ≤ {=a+pow(b,k)}; {=a+pow(b,k)} − {a} = {=pow(b,k)}", "g is decreasing: {a} &lt; x ≤ {=a+pow(b,k)}; {=a+pow(b,k)} − {a} = {=pow(b,k)}", "g ist fallend: {a} &lt; x ≤ {=a+pow(b,k)}; {=a+pow(b,k)} − {a} = {=pow(b,k)}"])] },
    { vars: { h: ar(2, 9), i: ar(2, 4), c: ar(2, 9) }, where: ["c * pow(2, 2 * i) <= 1000"],
      text: ["A ve B radyoaktif maddelerinin her birinden başlangıçta {=c*pow(2,2*i)} g vardır. A'nın yarı ömrü {h} saat, B'ninki {=2*h} saattir (şekil).", "There are initially {=c*pow(2,2*i)} g of each of the radioactive substances A and B. The half-life of A is {h} hours and that of B is {=2*h} hours (figure).", "Von den radioaktiven Stoffen A und B sind anfangs je {=c*pow(2,2*i)} g vorhanden. Die Halbwertszeit von A beträgt {h} Stunden, die von B {=2*h} Stunden (Abbildung)."],
      figure: (u, f) => { const m = u.c * pow(2, 2 * u.i), T = 2 * u.h * u.i * 1.3, E = eksen(f, { x: [0, T], y: [0, m * 1.1], w: 290, h: 200, ax: "t", ay: "m (g)", sol: 42 }); E.cerceve().fn((t) => m * pow(0.5, t / u.h), 0, T).fn((t) => m * pow(0.5, t / (2 * u.h)), 0, T); E.yt(m); E.yaz(T * 0.2, m * pow(0.5, (T * 0.2) / u.h), "A", -10, 7); E.yaz(T * 0.45, m * pow(0.5, (T * 0.45) / (2 * u.h)), "B", 8, -9); return E.s; },
      parts: [M("g", "c", 0, ["{=2*h*i} saat sonra A'dan kaç gram kalır?", "How many grams of A remain after {=2*h*i} hours?", "Wie viele Gramm von A sind nach {=2*h*i} Stunden noch übrig?"], eT("{=2*h*i} / {h} = {=2*i}; {=c*pow(2,2*i)} / 2<sup>{=2*i}</sup> = {c}")),
        M("g", "c * pow(2, i)", 0, ["{=2*h*i} saat sonra B'den kaç gram kalır?", "How many grams of B remain after {=2*h*i} hours?", "Wie viele Gramm von B sind nach {=2*h*i} Stunden noch übrig?"], eT("{=2*h*i} / {=2*h} = {i}; {=c*pow(2,2*i)} / 2<sup>{i}</sup> = {=c*pow(2,i)}")),
        M(["sa", "h", "h"], "4 * h * i", 0, ["B'nin kütlesi, A'nın {=2*h*i} saat sonraki kütlesine kaç saatte iner?", "After how many hours has the mass of B fallen to the mass that A has after {=2*h*i} hours?", "Nach wie vielen Stunden ist die Masse von B auf die Masse gesunken, die A nach {=2*h*i} Stunden hat?"], eT("{=c*pow(2,2*i)} / 2<sup>t/{=2*h}</sup> = {c} ⇒ t / {=2*h} = {=2*i} ⇒ t = {=4*h*i}"))] },
    { vars: { b: ar(2, 3), p: ar(1, 4), q: ar(2, 12), k: ar(2, 4) }, where: ["pow(b, k) <= 30", "q != pow(b, p)"],
      text: ["Şekilde g(x) = {b}<sup>x − {p}</sup> + {q} fonksiyonunun grafiği ve yatay asimptotu verilmiştir.", "The figure shows the graph of g(x) = {b}<sup>x − {p}</sup> + {q} and its horizontal asymptote.", "Die Abbildung zeigt den Graphen von g(x) = {b}<sup>x − {p}</sup> + {q} und seine waagerechte Asymptote."],
      figure: (u, f) => { const F = (t) => pow(u.b, t - u.p) + u.q, x1 = u.p + u.k, E = eksen(f, { x: [0, x1], y: [0, F(x1) * 1.05], w: 280, h: 200 }); E.cerceve().fn(F, 0, x1, "plot", 200); E.s.add(f.line(E.X(0), E.Y(u.q), E.X(x1), E.Y(u.q), "dash")); return E.s; },
      parts: [M("", "q", 0, ["g'nin görüntü kümesi (m, ∞) biçimindedir. m kaçtır?", "The range of g has the form (m, ∞). What is m?", "Die Wertemenge von g hat die Form (m, ∞). Wie groß ist m?"], ["{b}<sup>x − {p}</sup> > 0 olduğundan g(x) > {q}", "Since {b}<sup>x − {p}</sup> > 0, we have g(x) > {q}", "Wegen {b}<sup>x − {p}</sup> > 0 gilt g(x) > {q}"]),
        M("", "p", 0, ["g(x) = {=q+1} denkleminin çözümü kaçtır?", "What is the solution of g(x) = {=q+1}?", "Welche Lösung hat g(x) = {=q+1}?"], eT("{b}<sup>x − {p}</sup> = 1 ⇒ x = {p}")),
        M("", "p + k", 0, ["g(x) − {q} = {=pow(b,k)} eşitliğini sağlayan x kaçtır?", "For which x is g(x) − {q} = {=pow(b,k)}?", "Für welches x gilt g(x) − {q} = {=pow(b,k)}?"], eT("{b}<sup>x − {p}</sup> = {b}<sup>{k}</sup> ⇒ x = {p} + {k} = {=p+k}"))] },
    { vars: { b: ar(3, 6), c: ar(2, 9), n: ar(3, 4), h: ar(2, 12) }, where: ["c * pow(b, n) <= 6000"],
      text: ["Bir depoda {=c*pow(b,n)} L su vardır. Her {h} dakikada depodaki suyun 1/{b} kadarı boşaltılıyor.", "A tank holds {=c*pow(b,n)} L of water. Every {h} minutes 1/{b} of the water in the tank is drained.", "Ein Behälter enthält {=c*pow(b,n)} L Wasser. Alle {h} Minuten wird 1/{b} des vorhandenen Wassers abgelassen."],
      parts: [M("L", "c * pow(b - 1, n)", 0, ["{=n*h} dakika sonra depoda kaç litre su kalır?", "How many litres remain after {=n*h} minutes?", "Wie viele Liter sind nach {=n*h} Minuten noch vorhanden?"], eT("{=c*pow(b,n)} · ({=b-1}/{b})<sup>{n}</sup> = {=c*pow(b-1,n)}")),
        M(["dk", "min", "min"], "h * (n - 1)", 0, ["Kalan su ilk kez kaç dakika sonra {=c*pow(b-1,n-1)*b} L olur?", "After how many minutes are exactly {=c*pow(b-1,n-1)*b} L left?", "Nach wie vielen Minuten sind genau {=c*pow(b-1,n-1)*b} L übrig?"], eT("{=c*pow(b,n)} · ({=b-1}/{b})<sup>m</sup> = {=c*pow(b-1,n-1)*b} ⇒ m = {=n-1}; {=n-1} · {h} = {=h*(n-1)}")),
        M("L", "c * pow(b, n) - c * pow(b - 1, n)", 0, ["{=n*h} dakikada toplam kaç litre su boşaltılmış olur?", "How many litres have been drained in total after {=n*h} minutes?", "Wie viele Liter wurden in {=n*h} Minuten insgesamt abgelassen?"], eT("{=c*pow(b,n)} − {=c*pow(b-1,n)} = {=c*pow(b,n)-c*pow(b-1,n)}"))] },
    { vars: { b: ar(2, 5), p: ar(1, 6), k: ar(2, 5) }, where: ["pow(b, p) <= 700", "pow(b, k) <= 700", "k != p"],
      text: ["Şekilde y = {b}<sup>x</sup> ve y = {b}<sup>2x − {p}</sup> eğrileri P noktasında kesişiyor.", "In the figure the curves y = {b}<sup>x</sup> and y = {b}<sup>2x − {p}</sup> intersect at P.", "In der Abbildung schneiden sich die Kurven y = {b}<sup>x</sup> und y = {b}<sup>2x − {p}</sup> im Punkt P."],
      figure: (u, f) => { const x1 = u.p + 0.8, F = (t) => pow(u.b, t), G = (t) => pow(u.b, 2 * t - u.p), top = pow(u.b, u.p) * 2.2, E = eksen(f, { x: [0, x1], y: [0, top], w: 280, h: 210 }); E.cerceve().fn(F, 0, x1, "plot", 250).fn(G, 0, x1, "plot", 250); E.nk(u.p, F(u.p)); E.yaz(u.p, F(u.p), "P", -10, -5); return E.s; },
      parts: [M("", "p", 0, ["P noktasının apsisi kaçtır?", "What is the x-coordinate of P?", "Welche x-Koordinate hat P?"], eT("x = 2x − {p} ⇒ x = {p}")),
        M("", "pow(b, p)", 0, ["P noktasının ordinatı kaçtır?", "What is the y-coordinate of P?", "Welche y-Koordinate hat P?"], eT("{b}<sup>{p}</sup> = {=pow(b,p)}")),
        M("", "p + k", 0, ["{b}<sup>2x − {p}</sup> = {=pow(b,k)} · {b}<sup>x</sup> eşitliğini sağlayan x kaçtır?", "For which x is {b}<sup>2x − {p}</sup> = {=pow(b,k)} · {b}<sup>x</sup>?", "Für welches x gilt {b}<sup>2x − {p}</sup> = {=pow(b,k)} · {b}<sup>x</sup>?"], eT("2x − {p} = x + {k} ⇒ x = {p} + {k} = {=p+k}"))] },
  ]);
})();
