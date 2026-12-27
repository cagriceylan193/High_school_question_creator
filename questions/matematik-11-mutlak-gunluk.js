// MATEMATİK · 11. sınıf mutlak değer: uzaklık, denklem ve eşitsizlik, en kısa toplam yol, grafikler, açık uçlu modeller (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-mutlak-gunluk.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  const SD = (f, P, a, b, w = 280) => { const s = f.svg(w, 74), X = (x) => 20 + ((x - a) / (b - a)) * (w - 44); s.add(f.arrow(6, 38, w - 6, 38, "ln")); P.forEach(([x, ad, alt]) => { s.add(f.dot(X(x), 38, 4)); if (ad) s.add(f.text(X(x), 20, ad, { size: 13, cls: "b" })); if (alt !== undefined) s.add(f.text(X(x), 56, String(alt).replace("-", "−"), { size: 12 })); }); return { s, X }; };
  // ---------- 1) kolay ----------
  kalip("mat-11-mutlak-gunluk-kolay", "mat-mutlak", 11, 1, [
    K({ a: ar(1, 9), b: ar(10, 25), c: ar(1, 12), d: ar(2, 20) }, "b - a + c + d", ["b - a - c - d", "b - a + c - d", "b + a + c + d", "b - a + d"], ["b - a > c + d", "c > d"],
      ["|{a} − {b}| + |−{c} − {d}| işleminin sonucu kaçtır?", "What is the value of |{a} − {b}| + |−{c} − {d}|?", "Welchen Wert hat |{a} − {b}| + |−{c} − {d}|?"],
      ["|{a} − {b}| = |−{=b-a}| = {=b-a}", "|−{c} − {d}| = |−{=c+d}| = {=c+d}", "{=b-a} + {=c+d} = {y}"]),
    K({ a: ar(5, 40), b: ar(2, 30) }, "a - b", ["a + b", "b", "a", "2 * a"], ["a > b", "a != 2 * b"],
      ["|x − {a}| = {b} denkleminin küçük kökü kaçtır?", "What is the smaller solution of |x − {a}| = {b}?", "Wie lautet die kleinere Lösung von |x − {a}| = {b}?"],
      ["x − {a} = {b}  ∨  x − {a} = −{b}", "x = {=a+b}  ∨  x = {y}"]),
    K({ k: ar(2, 7), n: ar(9, 60), q: "floor(n / k)" }, "2 * q + 1", ["2 * q", "2 * n + 1", "q", "q + 1"], ["q <= 11", "q >= 3"],
      ["|{k}x| ≤ {n} eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy |{k}x| ≤ {n}?", "Wie viele ganze Zahlen erfüllen |{k}x| ≤ {n}?"],
      ["−{n}/{k} ≤ x ≤ {n}/{k}", ["Tam sayılar: −{q}, …, 0, …, {q};  2 · {q} + 1 = {y}", "Integers: −{q}, …, 0, …, {q};  2 · {q} + 1 = {y}", "Ganze Zahlen: −{q}, …, 0, …, {q};  2 · {q} + 1 = {y}"]]),
    K({ a: ar(2, 9), b: ar(2, 5), c: ar(5, 12) }, "a + b + b + c", ["c - a", "a + c", "b + c", "a + b + c"], ["c > a + 1"],
      ["Bir asansör {a}. kattan −{b}. kata (bodrum), oradan da {c}. kata gidiyor. Asansör toplam kaç kat yol alır?", "A lift goes from floor {a} down to floor −{b} (basement) and then up to floor {c}. How many floors does it travel in total?", "Ein Aufzug fährt von Etage {a} in die Etage −{b} (Untergeschoss) und dann in die Etage {c}. Wie viele Etagen legt er insgesamt zurück?"],
      ["|−{b} − {a}| + |{c} − (−{b})| = {=a+b} + {=b+c} = {y}"],
      { figure: (u, f) => { const n = u.c + u.b, k = 150 / n, s = f.svg(260, 184), Y = (t) => 168 - (t + u.b) * k; s.add(f.rect(110, Y(u.c) - 6, 34, 162, "obj"), f.rect(110, Y(u.c) - 6, 34, 162, "ln"), f.line(84, Y(0), 176, Y(0), "dash"), f.text(76, Y(0), "0", { size: 12, a: "end" }), f.arrow(122, Y(u.a), 122, Y(-u.b), "acc"), f.arrow(133, Y(-u.b), 133, Y(u.c), "acc")); [[u.a, u.a], [-u.b, `−${u.b}`], [u.c, u.c]].forEach(([t, e]) => s.add(f.line(144, Y(t), 152, Y(t), "thin"), f.text(158, Y(t), String(e), { size: 12, a: "start" }))); return s; } }),
    K({ a: ar(3, 9), t: ar(-6, 6) }, "a - t", ["a + t", "abs(t)", "a", "abs(a + t) + a"], ["t != 0", "a - t >= 2", "a + t > 0", "t < a"],
      ["Şekilde f(x) = |x − a| fonksiyonunun grafiği verilmiştir. f({t}) kaçtır?", "The figure shows the graph of f(x) = |x − a|. What is f({t})?", "Die Abbildung zeigt den Graphen von f(x) = |x − a|. Wie groß ist f({t})?"],
      [["Tepe noktası ({a}, 0) ⇒ a = {a}", "The vertex is ({a}, 0) ⇒ a = {a}", "Der Scheitel ist ({a}, 0) ⇒ a = {a}"], "f({t}) = |{t} − {a}| = {y}"],
      { figure: (u, f) => eksen(f, { x: [-4, u.a * 2 + 1], y: [-1.2, u.a + 3], w: 270, h: 180, sol: 20 }).cerceve().fn((x) => Math.abs(x - u.a), undefined, undefined, "plot", 240).xt(u.a).s }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-mutlak-denklem-orta", "mat-mutlak", 11, 2, [
    K({ a: ar(1, 20), b: ar(5, 50) }, "(a + b) / 2", ["(b - a) / 2", "a + b", "b - a", "b"], ["b > a + 3", "(b - a) / 2 != a"],
      ["|x − {a}| = |x − {b}| denkleminin çözümü kaçtır?", "What is the solution of |x − {a}| = |x − {b}|?", "Wie lautet die Lösung von |x − {a}| = |x − {b}|?"],
      [["x, sayı doğrusunda {a} ile {b} sayılarına eşit uzaklıktadır (orta nokta).", "On the number line x is equally far from {a} and {b} (midpoint).", "Auf der Zahlengeraden ist x von {a} und {b} gleich weit entfernt (Mitte)."], "x = ({a} + {b}) / 2 = {y}"], { decimals: 1 }),
    K({ a: ar(6, 20), b: ar(3, 10), N: ar(18, 40) }, "N + 2 - 2 * b", ["2 * b + 1", "2 * b - 1", "N - 2 * b", "N + 1 - b"], ["a - b >= 1", "a + b < N", "N + 2 - 2 * b < 45", "N + 2 - 2 * b > 6"],
      ["0 ile {N} arasındaki (0 ve {N} dâhil) tam sayılardan kaç tanesi |x − {a}| ≥ {b} eşitsizliğini sağlar?", "How many integers from 0 to {N} (both included) satisfy |x − {a}| ≥ {b}?", "Wie viele ganze Zahlen von 0 bis {N} (beide eingeschlossen) erfüllen |x − {a}| ≥ {b}?"],
      ["x ≤ {=a-b}  ∨  x ≥ {=a+b}", "({=a-b} + 1) + ({N} − {=a+b} + 1) = {y}"]),
    K({ m: ar(2, 5), a: ar(1, 20), b: ar(5, 40) }, "(a + b) / m", ["abs(b - a) / m", "(a + b)", "b / m", "b / m + a"], ["b > a", TAM("(a + b) / m", 1), TAM("abs(b - a) / m", 1), TAM("b / m", 1)],
      ["|{m}x − {a}| = {b} denkleminin büyük kökü kaçtır?", "What is the larger solution of |{m}x − {a}| = {b}?", "Wie lautet die größere Lösung von |{m}x − {a}| = {b}?"],
      ["{m}x − {a} = {b}  ∨  {m}x − {a} = −{b}", "x = {=a+b} / {m} = {y}  ∨  x = {if:b > a|−|}{=b-a} / {m}"], { decimals: 1 }),
    K({ x: ar(20, 90), p: ar(3, 18), q: ar(4, 18), s1: v(-1, 1), s2: v(-1, 1), g: "x + s1 * p", h: "x + s2 * q" }, "x", ["2 * g - x", "2 * h - x", "(g + h) / 2", "g + h - x"], ["p != q", "g != h", "s1 != s2 || abs(p - q) > 2", TAM("(g + h) / 2", 1)],
      ["Bir kavanozdaki bilye sayısını Ece {g}, Can {h} olarak tahmin ediyor. Ece {p}, Can {q} bilye yanıldığına göre kavanozda kaç bilye vardır?", "Ece guesses that there are {g} marbles in a jar, Can guesses {h}. Ece is wrong by {p}, Can by {q}. How many marbles are in the jar?", "Ece schätzt die Zahl der Murmeln in einem Glas auf {g}, Can auf {h}. Ece liegt um {p} daneben, Can um {q}. Wie viele Murmeln sind im Glas?"],
      ["|x − {g}| = {p} ⇒ x = {=g-p}  ∨  x = {=g+p}", "|x − {h}| = {q} ⇒ x = {=h-q}  ∨  x = {=h+q}", ["Ortak çözüm: x = {y}", "Common solution: x = {y}", "Gemeinsame Lösung: x = {y}"]], { decimals: 1 }),
    K({ a: ar(6, 40), b: ar(2, 15) }, "a * b", ["2 * a * b", "(a - b) * (a + b)", "a + b", "a * (a + b)"], ["a > b + 2"],
      ["Şekildeki sayı doğrusunda boyalı aralık (uçlar dâhil), |x − p| ≤ q eşitsizliğinin çözüm kümesidir. p · q kaçtır?", "The shaded interval on the number line (ends included) is the solution set of |x − p| ≤ q. What is p · q?", "Das gefärbte Intervall auf der Zahlengeraden (Enden eingeschlossen) ist die Lösungsmenge von |x − p| ≤ q. Wie groß ist p · q?"],
      [["Orta nokta: p = ({=a-b} + {=a+b}) / 2 = {a}", "Midpoint: p = ({=a-b} + {=a+b}) / 2 = {a}", "Mitte: p = ({=a-b} + {=a+b}) / 2 = {a}"], ["Yarı uzunluk: q = ({=a+b} − {=a-b}) / 2 = {b}", "Half the length: q = ({=a+b} − {=a-b}) / 2 = {b}", "Halbe Länge: q = ({=a+b} − {=a-b}) / 2 = {b}"], "{a} · {b} = {y}"],
      { figure: (u, f) => { const { s, X } = SD(f, [[u.a - u.b, "", u.a - u.b], [u.a + u.b, "", u.a + u.b]], u.a - 1.9 * u.b, u.a + 1.9 * u.b); s.add(f.line(X(u.a - u.b), 38, X(u.a + u.b), 38, "acc")); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-mutlak-grafik-zor", "mat-mutlak", 11, 3, [
    K({ a: ar(2, 15), b: ar(5, 30), c: ar(8, 60) }, "c - a", ["(a + b + c) / 3", "b - a", "c - b", "a + c - b"], ["a < b - 1", "b < c - 1", "b - a != c - b", TAM("(a + b + c) / 3", 0)],
      ["Gerçek sayı x için |x − {a}| + |x − {b}| + |x − {c}| toplamının en küçük değeri kaçtır?", "What is the least value of |x − {a}| + |x − {b}| + |x − {c}| for real x?", "Wie groß ist der kleinste Wert von |x − {a}| + |x − {b}| + |x − {c}| für reelle x?"],
      [["x, {a} ile {c} arasındayken |x − {a}| + |x − {c}| = {=c-a} olur; bu en küçük değerdir.", "While x lies between {a} and {c}, |x − {a}| + |x − {c}| = {=c-a}, the least possible value.", "Liegt x zwischen {a} und {c}, so ist |x − {a}| + |x − {c}| = {=c-a}, der kleinstmögliche Wert."], ["x = {b} seçilince üçüncü uzaklık 0 olur: {y}", "For x = {b} the third distance is 0: {y}", "Für x = {b} ist der dritte Abstand 0: {y}"]]),
    K({ a: ar(2, 20), b: ar(4, 20), c: ar(1, 12) }, "a + b + c", ["a + b - c", "a + b", "a - b + c", "b + c"], ["c < b", "a - b + c > 0", "a - b + c != b + c"],
      ["| |x − {a}| − {b} | = {c} denkleminin en büyük kökü kaçtır?", "What is the largest solution of | |x − {a}| − {b} | = {c}?", "Wie lautet die größte Lösung von | |x − {a}| − {b} | = {c}?"],
      ["|x − {a}| = {b} + {c} = {=b+c}  ∨  |x − {a}| = {b} − {c} = {=b-c}", ["En büyük kök: x = {a} + {=b+c} = {y}", "Largest solution: x = {a} + {=b+c} = {y}", "Größte Lösung: x = {a} + {=b+c} = {y}"]]),
    K({ a: ar(4, 12), h: ar(3, 24) }, "h * h / 2", ["h * h", "h * h / 4", "2 * h * h", "a * h / 2"], ["a > h / 2", "a != h"],
      ["y = |x − {a}| ve y = {h} − |x − {a}| fonksiyonlarının grafikleri şekildeki boyalı bölgeyi sınırlıyor. Bölgenin alanı kaç birimkaredir?", "The graphs of y = |x − {a}| and y = {h} − |x − {a}| enclose the shaded region in the figure. What is its area, in square units?", "Die Graphen von y = |x − {a}| und y = {h} − |x − {a}| schließen das gefärbte Gebiet der Abbildung ein. Wie groß ist es, in Flächeneinheiten?"],
      [["Kesişim: |x − {a}| = {h}/2; bölge, köşegenleri {h} birim olan bir karedir.", "Intersection: |x − {a}| = {h}/2; the region is a square with diagonals of {h} units.", "Schnitt: |x − {a}| = {h}/2; das Gebiet ist ein Quadrat mit Diagonalen von {h} Einheiten."], "{h} · {h} / 2 = {y}"],
      { decimals: 2, figure: (u, f) => { const g = (x) => Math.abs(x - u.a), k = (x) => u.h - g(x), E = eksen(f, { x: [Math.min(0, u.a - 0.8 * u.h), u.a + 0.95 * u.h], y: [-0.08 * u.h, 1.12 * u.h], w: 250, h: 210, sol: 20 }).cerceve(); return E.alan(k, u.a - u.h / 2, u.a + u.h / 2, g).fn(g, undefined, undefined, "plot", 300).fn(k, undefined, undefined, "acc", 300).xt(u.a).s; } }),
    K({ m: ar(2, 6), t: ar(1, 12), a: "(m * m - 1) * t" }, "m * (m - 1) * t", ["m * (m + 1) * t", "a / m", "a", "a / (m + 1)"], ["a >= 5", "a <= 120", TAM("a / m", 1), "m > 2"],
      ["|x − {a}| = x / {m} denkleminin küçük kökü kaçtır?", "What is the smaller solution of |x − {a}| = x / {m}?", "Wie lautet die kleinere Lösung von |x − {a}| = x / {m}?"],
      ["x < {a}:  {a} − x = x / {m} ⇒ x = {a} · {m} / {=m+1} = {=m*(m-1)*t}", "x ≥ {a}:  x − {a} = x / {m} ⇒ x = {a} · {m} / {=m-1} = {=m*(m+1)*t}"], { decimals: 1 }),
    K({ a: ar(1, 8), b: ar(6, 18), c: ar(14, 30), d: ar(24, 50) }, "d - a + c - b", ["d - a", "b + c + d - 3 * a", "(d - a) * 2", "d + c - 2 * b"], ["b - a > 2", "c - b > 3", "d - c > 2", "d - c != b - a"],
      ["Düz bir yol üzerindeki dört köyün yolun başına uzaklıkları {a} km, {b} km, {c} km ve {d} km'dir. Yol üzerine, dört köye olan uzaklıklarının toplamı en küçük olacak biçimde bir istasyon kuruluyor. Bu toplam kaç km'dir?", "Four villages on a straight road are {a} km, {b} km, {c} km and {d} km from its start. A station is built on the road so that the sum of its distances to the four villages is as small as possible. What is this sum, in km?", "Vier Dörfer an einer geraden Straße liegen {a} km, {b} km, {c} km und {d} km von ihrem Anfang entfernt. An der Straße wird eine Station so gebaut, dass die Summe ihrer Abstände zu den vier Dörfern möglichst klein ist. Wie groß ist diese Summe, in km?"],
      [["İstasyon ortadaki iki köyün arasında olmalıdır.", "The station must lie between the two middle villages.", "Die Station muss zwischen den beiden mittleren Dörfern liegen."], "({d} − {a}) + ({c} − {b}) = {=d-a} + {=c-b} = {y} km"],
      { unit: "km", figure: (u, f) => SD(f, [[0, "", 0], [u.a, "A", u.a < 2.5 ? undefined : u.a], [u.b, "B", u.b], [u.c, "C", u.c], [u.d, "D", u.d]], 0, u.d, 300).s }),
  ]);

  // ---------- 4) açık uçlu ----------
  const eT = (t) => [t, t, t];
  yazili("yazili-mat-11-mutlak-gunluk", "mat-mutlak", 11, 2, [
    { vars: { a: ar(4, 12), k: ar(2, 9), h: ar(2, 9) }, where: ["h != a", "k < a"],
      text: ["Bir ışık ışını, x ekseni boyunca duran aynadan şekildeki gibi yansıyor. Işının yolu y = |x − {a}| grafiğidir (birim: dm); ışın y ekseni üzerindeki bir lambadan çıkıyor.", "A ray of light is reflected by a mirror lying along the x-axis. Its path is the graph of y = |x − {a}| (units: dm); it starts from a lamp on the y-axis.", "Ein Lichtstrahl wird an einem Spiegel auf der x-Achse reflektiert. Sein Weg ist der Graph von y = |x − {a}| (Einheit: dm); er beginnt an einer Lampe auf der y-Achse."],
      figure: (u, f) => { const E = eksen(f, { x: [0, 2 * u.a + 1], y: [-0.5, u.a + 2], w: 280, h: 180, sol: 24 }).cerceve().fn((x) => Math.abs(x - u.a), 0, 2 * u.a, "acc", 200).nk(0, u.a).nk(u.a, 0); return E.xt(u.a, undefined, 14).s; },
      parts: [M("dm", "a", 0, ["Lamba aynadan kaç dm yüksektedir?", "How high above the mirror is the lamp, in dm?", "Wie hoch über dem Spiegel ist die Lampe, in dm?"], eT("|0 − {a}| = {a} dm")), M("dm", "a - k", 0, ["Işın x = {k} noktasının üstünden kaç dm yükseklikte geçer?", "At what height does the ray pass above x = {k}, in dm?", "In welcher Höhe geht der Strahl über x = {k} hinweg, in dm?"], eT("|{k} − {a}| = {=a-k} dm")), M("dm", "a + h", 0, ["Yansıyan ışın {h} dm yüksekliğe hangi x değerinde ulaşır?", "At which x does the reflected ray reach a height of {h} dm?", "Bei welchem x erreicht der reflektierte Strahl die Höhe {h} dm?"], eT("|x − {a}| = {h},  x > {a} ⇒ x = {=a+h}"))] },
    { vars: { a: ar(18, 24), b: ar(2, 6), t: ar(5, 16) }, where: ["t < a - b"],
      text: ["Bir seranın sıcaklığı T (°C), |T − {a}| ≤ {b} koşulunu sağlayacak biçimde ayarlanıyor.", "The temperature T (°C) in a greenhouse is controlled so that |T − {a}| ≤ {b}.", "Die Temperatur T (°C) in einem Gewächshaus wird so geregelt, dass |T − {a}| ≤ {b} gilt."],
      figure: (u, f) => { const s = f.svg(260, 184), Y = (t) => 150 - ((t - 5) / 30) * 126; s.add(f.rect(106, 14, 16, 142, "obj"), f.rect(106, 14, 16, 142, "ln"), f.circle(114, 164, 13, "liq"), f.circle(114, 164, 13, "ln"), f.rect(110, Y(u.a), 8, 164 - Y(u.a) - 8, "liq")); for (let t = 5; t <= 35; t += 5) s.add(f.line(122, Y(t), 130, Y(t), "thin"), f.text(136, Y(t), `${t} °C`, { size: 11, a: "start" })); return s; },
      parts: [M("°C", "a - b", 0, ["Seradaki en düşük sıcaklık kaç °C olabilir?", "What is the lowest possible temperature, in °C?", "Was ist die tiefste mögliche Temperatur, in °C?"], eT("−{b} ≤ T − {a} ≤ {b} ⇒ T ≥ {=a-b} °C")), M("°C", "2 * b", 0, ["En yüksek ve en düşük sıcaklık arasındaki fark kaç °C'dir?", "What is the difference between the highest and lowest temperature, in °C?", "Wie groß ist der Unterschied zwischen höchster und tiefster Temperatur, in °C?"], eT("{=a+b} − {=a-b} = {=2*b} °C")), M("°C", "a - t - b", 0, ["Dışarısı {t} °C iken içerisi dışarıdan en az kaç °C sıcaktır?", "It is {t} °C outside. By at least how many °C is it warmer inside?", "Draußen sind es {t} °C. Um mindestens wie viele °C ist es drinnen wärmer?"], eT("{=a-b} − {t} = {=a-b-t} °C"))] },
    { vars: { v0: v(40, 50, 60, 70, 80, 90), T0: ar(2, 6), t1: ar(1, 5), k: ar(1, 3), D: "v0 * T0" }, where: ["t1 < T0", "k < T0", "t1 != T0 - k"],
      text: ["Bir otobüs düz bir yolda sabit hızla ilerliyor. Yol üzerindeki bir şehre uzaklığı, t saat sonra d(t) = |{D} − {v0}t| km oluyor.", "A bus travels along a straight road at constant speed. After t hours, its distance from a town on the road is d(t) = |{D} − {v0}t| km.", "Ein Bus fährt mit konstanter Geschwindigkeit auf einer geraden Straße. Nach t Stunden ist er d(t) = |{D} − {v0}t| km von einer Stadt an der Straße entfernt."],
      figure: (u, f) => eksen(f, { x: [0, 2 * u.T0], y: [0, u.D * 1.1], ax: "t (h)", ay: "d (km)", w: 280, h: 180, sol: 36 }).cerceve().fn((t) => Math.abs(u.D - u.v0 * t), 0, 2 * u.T0, "plot", 200).yt(u.D).s,
      parts: [M("h", "T0", 0, ["Otobüs kaç saat sonra şehirden geçer?", "After how many hours does the bus pass through the town?", "Nach wie vielen Stunden fährt der Bus durch die Stadt?"], eT("{D} − {v0}t = 0 ⇒ t = {T0} h")), M("km", "D - v0 * t1", 0, ["t = {t1} iken otobüs şehre kaç km uzaktadır?", "How far from the town is the bus at t = {t1}, in km?", "Wie weit ist der Bus bei t = {t1} von der Stadt entfernt, in km?"], eT("|{D} − {=v0*t1}| = {=D-v0*t1} km")), M("h", "T0 + k", 0, ["Otobüs şehirden geçtikten sonra, t'nin hangi değerinde şehirden {=k*v0} km uzakta olur?", "After passing the town, at what value of t is the bus {=k*v0} km away from it?", "Bei welchem t ist der Bus nach der Durchfahrt {=k*v0} km von der Stadt entfernt?"], eT("{v0}t − {D} = {=k*v0} ⇒ t = {=T0+k} h"))] },
    { vars: { a: ar(3, 12), H: ar(3, 12), t: ar(1, 14) }, where: ["H <= a", "t < a", "a - t < H", "H % 2 == 0 || H > 4"],
      text: ["Bir çadırın önden görünüşü, x ekseni ile y = {H} − |x − {a}| grafiği arasında kalan üçgendir (birim: dm).", "The front of a tent is the triangle between the x-axis and the graph of y = {H} − |x − {a}| (units: dm).", "Die Vorderseite eines Zelts ist das Dreieck zwischen der x-Achse und dem Graphen von y = {H} − |x − {a}| (Einheit: dm)."],
      figure: (u, f) => { const g = (x) => u.H - Math.abs(x - u.a); return eksen(f, { x: [0, u.a + u.H + 2], y: [0, u.H + 1], w: 270, h: 170, sol: 22 }).cerceve().alan(g, u.a - u.H, u.a + u.H).fn(g, u.a - u.H, u.a + u.H, "plot", 200).s; },
      parts: [M("dm", "2 * H", 0, ["Çadırın yerdeki genişliği kaç dm'dir?", "How wide is the tent at the ground, in dm?", "Wie breit ist das Zelt am Boden, in dm?"], eT("|x − {a}| = {H} ⇒ x = {=a-H}, x = {=a+H};  {=2*H} dm")), M("dm", "H - a + t", 0, ["x = {t} noktasında çadırın yüksekliği kaç dm'dir?", "How high is the tent at x = {t}, in dm?", "Wie hoch ist das Zelt bei x = {t}, in dm?"], eT("{H} − |{t} − {a}| = {=H-a+t} dm")), M("dm²", "H * H", 0, ["Ön yüzün alanı kaç dm²'dir?", "What is the area of the front, in dm²?", "Wie groß ist die Vorderseite, in dm²?"], eT("{=2*H} · {H} / 2 = {=H*H} dm²"))] },
    { vars: { a: ar(3, 10), b: ar(6, 20), c: ar(12, 40), t: ar(12, 40) }, where: ["b - a > 2", "c - b > 2", "t > b", "t < c", "b - a != c - b"],
      text: ["Düz bir sokakta üç arkadaşın evleri sokağın başından {a}, {b} ve {c} yüz metre uzaktadır. Sokağın x noktasında buluşurlarsa toplam yürüyüşleri f(x) = |x − {a}| + |x − {b}| + |x − {c}| yüz metredir.", "Three friends live on a straight street, {a}, {b} and {c} hundred metres from its start. If they meet at point x, they walk f(x) = |x − {a}| + |x − {b}| + |x − {c}| hundred metres in total.", "Drei Freunde wohnen an einer geraden Straße, {a}, {b} und {c} Hundert Meter vom Anfang entfernt. Treffen sie sich im Punkt x, laufen sie zusammen f(x) = |x − {a}| + |x − {b}| + |x − {c}| Hundert Meter."],
      figure: (u, f) => { const { s, X } = SD(f, [[0, "", 0], [u.a, "", u.a < 3 ? undefined : u.a], [u.b, "", u.b], [u.c, "", u.c]], 0, u.c, 300); [u.a, u.b, u.c].forEach((p) => { const x = X(p); s.add(f.poly([[x - 7, 30], [x - 7, 20], [x, 12], [x + 7, 20], [x + 7, 30]], "liq"), f.poly([[x - 7, 30], [x - 7, 20], [x, 12], [x + 7, 20], [x + 7, 30]], "ln")); }); return s; },
      parts: [M("", "t - a + t - b + c - t", 0, ["f({t}) kaçtır?", "What is f({t})?", "Wie groß ist f({t})?"], eT("{=t-a} + {=t-b} + {=c-t} = {=t-a-b+c}")), M("", "b", 0, ["Toplam yürüyüşün en az olması için x kaç olmalıdır?", "For which x is the total walk shortest?", "Für welches x ist der Gesamtweg am kürzesten?"], ["Ortadaki ev: x = {b}", "The middle house: x = {b}", "Das mittlere Haus: x = {b}"]), M("", "c - a", 0, ["f(x) fonksiyonunun en küçük değeri kaçtır?", "What is the least value of f(x)?", "Wie groß ist der kleinste Wert von f(x)?"], eT("f({b}) = {=b-a} + 0 + {=c-b} = {=c-a}"))] },
  ]);
})();
