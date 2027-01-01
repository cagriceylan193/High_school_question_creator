// MATEMATİK · 11. sınıf (Maarif MAT.11 fonksiyonlarda işlemler, bileşke, ters, dönüşüm): fonksiyonların geometrik
// şekillerle birleştiği sorular. Kare zinciri, kenarı fonksiyon olan şekiller, kırık doğru grafikleri arasındaki bölge,
// ters fonksiyonla ayna simetrisi, şekil zincirinde bileşke; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-fonksiyon-geometri.js köşe koordinatları, şerit toplama ve tarama ile bağımsız bulur.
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
  const MK = (answer, text, sol) => ({ ...M(["", "", ""], answer, 6, text, sol), kesir: true });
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
  const lg = (b, x) => Math.log(x) / Math.log(b);
  const S0 = ["", "", ""];
  const graf = (f, x, y, o = {}) => eksen(f, { x, y, w: 270, h: 190, sol: 38, ...o }).cerceve();
  const tablo = (f, ust, alt) => { const s = f.svg(20 + 60 * ust.length, 70); [ust, alt].forEach((sat, i) => sat.forEach((h, j) => { s.add(f.poly([[10 + j * 60, 6 + i * 29], [70 + j * 60, 6 + i * 29], [70 + j * 60, 35 + i * 29], [10 + j * 60, 35 + i * 29]], "ln"), f.text(40 + j * 60, 21 + i * 29, h, { size: 13 })); })); return s; };
  const yazi = (f, x, y, t, o = {}) => f.text(x, y, t, Object.assign({ size: 12 }, o));
  const uc3 = (s) => [s, s, s];
  const alt = (n) => String(n).replace(/[0-9]/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
  const ustu = (n) => String(n).replace(/[0-9]/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
  // grafik: eğriler [fn, sınıf, başlangıç, bitiş]; x işaretleri, y işaretleri
  const cizim = (f, x, y, egri, o = {}) => {
    const E = eksen(f, { x, y, w: 300, h: 200, sol: 34, ax: o.ax || "x", ay: o.ay || "y" }).cerceve();
    egri.forEach(([g, cls, p, q]) => E.fn(g, p === undefined ? x[0] : p, q === undefined ? x[1] : q, cls || "plot", 600));
    (o.xs || []).forEach((t) => E.xt(t));
    (o.ys || []).forEach((t) => E.yt(t));
    return E;
  };
  const L2 = (a, b) => Math.log(a) / Math.log(b);
  // grafikte iki eğri için küçük açıklama: sağ üstte çizgi örneği ve ad
  const anahtar = (E, f, adlar, x0 = 222, y0 = 12) => adlar.forEach(([cls, ad], i) => E.s.add(f.line(x0, y0 + i * 17, x0 + 15, y0 + i * 17, cls), f.text(x0 + 20, y0 + i * 17, ad, { size: 12, a: "start" })));

  // adlı kutu ve yatay ok
  const kutu = (f, s, x, y, w, t) => { s.add(f.poly([[x, y], [x + w, y], [x + w, y + 30], [x, y + 30]], "obj"), f.text(x + w / 2, y + 15, t, { size: 13 })); };
  const sg = (n) => (n < 0 ? "−" + Math.abs(n) : String(n));

  const tab = (f, g, sat) => { const s = f.svg(8 + g.reduce((a, b) => a + b, 0), 12 + 28 * sat.length); s.add(f.table(4, 6, g, 28, sat)); return s; };
  // veri düzlemi: doğru parçaları [x1, y1, x2, y2, sınıf], dolu (A) ve boş (B) noktalar, eksen işaretleri
  const duz = (f, X, Y, { par = [], A = [], B = [], xs = [], ys = [], ax = "x", ay = "y" } = {}) => {
    const E = eksen(f, { x: [0, X], y: [0, Y], w: 300, h: 210, sol: 40, ax, ay }).cerceve();
    par.forEach(([p, q, r, t, cls]) => E.s.add(f.line(E.X(p), E.Y(q), E.X(r), E.Y(t), cls || "plot")));
    A.forEach(([p, q]) => E.s.add(f.dot(E.X(p), E.Y(q), 3.2)));
    B.forEach(([p, q]) => E.s.add(f.circle(E.X(p), E.Y(q), 3.8, "ln")));
    xs.forEach((t) => E.xt(t)); ys.forEach((t) => E.yt(t));
    return E;
  };
  // doğrunun çevresine simetrik serpilmiş noktalar
  const serp = (m, n, xs, e) => xs.map((x, i) => [x, m * x + n + (i % 2 ? -e : e)]);
  const dz = (m, n) => "y = " + (m === 1 ? "" : m) + "x + " + n;


  // geometri çizimi: birim koordinatları (y yukarı) oranı koruyarak kutuya sığdırır
  const sah = (f, xm, ym, { w = 300, h = 200, p = 30 } = {}) => {
    const k = Math.min((w - 2 * p) / xm, (h - 2 * p) / ym), s = f.svg(w, h), ox = (w - k * xm) / 2, oy = (h + k * ym) / 2;
    const X = (x) => ox + k * x, Y = (y) => oy - k * y, N = (l) => l.map(([x, y]) => [X(x), Y(y)]);
    return { s, X, Y, k,
      cok: (l, cls = "obj") => s.add(f.poly(N(l), cls)),
      ciz: (x1, y1, x2, y2, cls = "ln") => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), cls)),
      yaz: (x, y, t, dx = 0, dy = 0, o = {}) => s.add(f.text(X(x) + dx, Y(y) + dy, t, { size: 13, ...o })),
    };
  };
  const dik = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]];
  // "3x − 4" biçimi (katsayı ≥ 1)
  const ifade = (m, n) => (m === 1 ? "" : m) + "x" + (n > 0 ? " + " + n : n < 0 ? " − " + -n : "");
  // grafik düzlemi ve kırık çizgi
  const graf2 = (f, xm, ym, o = {}) => eksen(f, { x: [0, xm], y: [0, ym], w: 290, h: 220, sol: 36, ...o }).cerceve();
  const kirik = (f, E, l, cls = "plot") => E.s.add(f.polyline(l.map(([x, y]) => [E.X(x), E.Y(y)]), cls));

  // ---------- 1) kolay ----------
  kalip("mat-11-fonksiyon-geometri-kolay", "mat-fonksiyon", 11, 1, [
    // 1: orta noktalarla kare zinciri
    K({ t: ar(2, 32), a: "4 * t" }, "a * a / 8", ["a * a / 4", "a * a / 6", "a * a / 16", "a * a / 2"], [],
      ["f fonksiyonu, bir karenin alanını, kenarlarının orta noktaları birleştirilerek içine çizilen karenin alanına eşliyor (şekilde bu işlem art arda üç kez yapılmıştır). En dıştaki karenin kenarı {a} cm olduğuna göre (f ∘ f ∘ f)({=a*a}) kaçtır?",
        "The function f maps the area of a square to the area of the square drawn inside it by joining the midpoints of its sides (the figure shows this step carried out three times in a row). The outermost square has side {a} cm. What is (f ∘ f ∘ f)({=a*a})?",
        "Die Funktion f ordnet dem Flächeninhalt eines Quadrats den Flächeninhalt des Quadrats zu, das durch Verbinden der Seitenmitten einbeschrieben wird (in der Abbildung wurde dieser Schritt dreimal nacheinander ausgeführt). Das äußerste Quadrat hat die Seitenlänge {a} cm. Wie groß ist (f ∘ f ∘ f)({=a*a})?"],
      [["Orta noktaların oluşturduğu karenin alanı dıştakinin yarısıdır: f(A) = A / 2", "The square on the midpoints has half the area of the outer one: f(A) = A / 2", "Das Quadrat auf den Seitenmitten hat den halben Flächeninhalt: f(A) = A / 2"],
        "{=a*a} → {=a*a/2} → {=a*a/4} → {y}"],
      { figure: (u, f) => { const g = sah(f, 10, 10, { w: 220, h: 220, p: 26 }); let l = dik(10, 10); for (let i = 0; i < 4; i++) { g.cok(l, i === 0 ? "obj" : "ln"); l = l.map((p, j) => [(p[0] + l[(j + 1) % 4][0]) / 2, (p[1] + l[(j + 1) % 4][1]) / 2]); } g.yaz(5, 0, u.a + " cm", 0, 15); return g.s; } }),
    // 2: köşesinden kare kesilen dikdörtgenin çevresi
    K({ p: ar(3, 9), m: ar(2, 3), q: ar(1, 5), s: ar(2, 4), k: ar(6, 12), G: "k + p", Y: "m * k - q" }, "2 * (G + Y)", ["2 * (G + Y) - 4 * s", "2 * (G + Y) - 2 * s", "G * Y - s * s", "2 * (G + Y) + 2 * s"], ["G > s + 3", "Y > s + 3", "G != Y"],
      ["Kenar uzunlukları santimetre cinsinden f(x) = x + {p} ve g(x) = {m}x − {q} olan dikdörtgenin bir köşesinden, kenarı {s} cm olan bir kare kesilip atılıyor (şekil). Kalan şeklin çevresini x'e bağlı veren h fonksiyonu için h({k}) kaçtır?",
        "A square of side {s} cm is cut off from one corner of a rectangle whose side lengths in centimetres are f(x) = x + {p} and g(x) = {m}x − {q} (see figure). Let h(x) be the perimeter of the remaining shape. What is h({k})?",
        "Von einer Ecke eines Rechtecks mit den Seitenlängen f(x) = x + {p} und g(x) = {m}x − {q} (in Zentimetern) wird ein Quadrat der Seitenlänge {s} cm abgeschnitten (siehe Abbildung). h(x) sei der Umfang der Restfigur. Wie groß ist h({k})?"],
      [["Girintideki iki kenar, kesilen iki parçanın yerini alır: h(x) = 2 · (f(x) + g(x))", "The two edges of the notch replace the two removed pieces: h(x) = 2 · (f(x) + g(x))", "Die beiden Kanten der Einkerbung ersetzen die zwei abgeschnittenen Stücke: h(x) = 2 · (f(x) + g(x))"],
        "f({k}) = {G},  g({k}) = {Y}",
        "h({k}) = 2 · ({G} + {Y}) = {y}"],
      { unit: "cm", figure: (u, f) => { const W = u.G, H = u.Y, c = u.s, g = sah(f, W, H, { w: 290, h: 220, p: 40 }); g.cok([[0, 0], [W, 0], [W, H - c], [W - c, H - c], [W - c, H], [0, H]]); g.ciz(W - c, H, W, H, "dash"); g.ciz(W, H - c, W, H, "dash"); g.yaz(W / 2, 0, "f(x)", 0, 15); g.yaz(0, H / 2, "g(x)", -20, 0); g.yaz(W - c / 2, H, u.s + " cm", 0, -11); return g.s; } }),
    // 3: alan / çevre bölüm fonksiyonu
    K({ k: ar(2, 5), j: ar(1, 14), x: "2 * (k + 1) * j", t: "k * j" }, "x", ["t * (k + 1) / k", "4 * t * (k + 1) / k", "2 * t", "2 * t * (k + 1)"], [],
      ["Kısa kenarı x cm, uzun kenarı {k}x cm olan dikdörtgen için A(x) alanı, Ç(x) çevreyi veriyor (şekil). h = A / Ç olmak üzere h(x) = {t} eşitliğini sağlayan x kaçtır?",
        "For a rectangle with sides x cm and {k}x cm, A(x) gives the area and P(x) the perimeter (see figure). With h = A / P, which x satisfies h(x) = {t}?",
        "Für ein Rechteck mit den Seiten x cm und {k}x cm gibt A(x) den Flächeninhalt und U(x) den Umfang an (siehe Abbildung). Es sei h = A / U. Für welches x gilt h(x) = {t}?"],
      [["A(x) = {k}x<sup>2</sup>, Ç(x) = 2 · (x + {k}x) = {=2*(k+1)}x", "A(x) = {k}x<sup>2</sup>, P(x) = 2 · (x + {k}x) = {=2*(k+1)}x", "A(x) = {k}x<sup>2</sup>, U(x) = 2 · (x + {k}x) = {=2*(k+1)}x"],
        ["x &gt; 0 olduğundan sadeleşir: h(x) = {k}x / {=2*(k+1)}", "Since x &gt; 0 we can cancel: h(x) = {k}x / {=2*(k+1)}", "Wegen x &gt; 0 darf man kürzen: h(x) = {k}x / {=2*(k+1)}"],
        "{k}x / {=2*(k+1)} = {t} ⇒ x = {y}"],
      { figure: (u, f) => { const g = sah(f, u.k, 1, { w: 290, h: 150, p: 34 }); g.cok(dik(u.k, 1)); g.yaz(u.k / 2, 0, u.k + "x", 0, 15); g.yaz(0, 0.5, "x", -14, 0); return g.s; } }),
    // 4: kenar uzatma ile çevre alma sırası
    K({ n: v(5, 6, 8), c: ar(2, 7), a: ar(4, 10) }, "(n - 1) * c", ["n * c", "c", "(n + 1) * c", "(n - 1) * a"], ["c < a"],
      ["Bir düzgün {n}-gen için f(x) = x + {c} kenar uzunluğunu {c} cm uzatan, g(x) = {n}x ise sayıyı {n} ile çarpan (kenardan çevreyi veren) fonksiyondur. Kenarı {a} cm olan şekil için (g ∘ f)({a}) − (f ∘ g)({a}) farkı kaçtır?",
        "For a regular {n}-gon, f(x) = x + {c} lengthens a side by {c} cm and g(x) = {n}x multiplies a number by {n} (it turns a side into the perimeter). For the shape with side {a} cm, what is the difference (g ∘ f)({a}) − (f ∘ g)({a})?",
        "Für ein regelmäßiges {n}-Eck verlängert f(x) = x + {c} eine Seite um {c} cm, und g(x) = {n}x multipliziert eine Zahl mit {n} (aus der Seite wird der Umfang). Wie groß ist für die Figur mit der Seitenlänge {a} cm die Differenz (g ∘ f)({a}) − (f ∘ g)({a})?"],
      ["(g ∘ f)({a}) = {n} · ({a} + {c}) = {=n*(a+c)}", "(f ∘ g)({a}) = {n} · {a} + {c} = {=n*a+c}", "{=n*(a+c)} − {=n*a+c} = {y}"],
      { figure: (u, f) => { const g = sah(f, 10, 10, { w: 220, h: 220, p: 34 }), n = u.n, P = (r) => Array.from({ length: n }, (_, i) => { const t = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * i) / n; return [5 + r * Math.cos(t), 5 + r * Math.sin(t)]; }); const R = 4.6, r = (R * u.a) / (u.a + u.c); g.cok(P(R), "ln"); g.cok(P(r), "obj"); const q = P(r), Q = P(R); g.yaz((q[0][0] + q[1][0]) / 2, q[0][1], u.a + " cm", 0, -15, { size: 12 }); g.yaz((Q[0][0] + Q[1][0]) / 2, Q[0][1], "f(" + u.a + ")", 0, 15, { size: 12 }); return g.s; } }),
    // 5: üç fonksiyonla yamuk alanı
    K({ a: ar(1, 5), m: ar(2, 3), b: ar(1, 4), k: ar(3, 8), F: "k + a", G: "m * k + b" }, "(F + G) * k / 2", ["(F + G) * k", "G * k / 2", "F * k", "(F + G) / 2"], [TAM("(F + G) * k / 2"), "G > F"],
      ["Şekildeki yamukta üst taban f(x) = x + {a}, alt taban g(x) = {m}x + {b}, yükseklik h(x) = x santimetredir. Yamuğun alanını veren fonksiyon A = (f + g) · h / 2 olduğuna göre A({k}) kaçtır?",
        "In the trapezium shown the upper base is f(x) = x + {a}, the lower base g(x) = {m}x + {b} and the height h(x) = x, in centimetres. The area function is A = (f + g) · h / 2. What is A({k})?",
        "Im abgebildeten Trapez ist die obere Grundseite f(x) = x + {a}, die untere g(x) = {m}x + {b} und die Höhe h(x) = x (in Zentimetern). Die Flächenfunktion ist A = (f + g) · h / 2. Wie groß ist A({k})?"],
      ["f({k}) = {F},  g({k}) = {G},  h({k}) = {k}", "A({k}) = ({F} + {G}) · {k} / 2 = {y}"],
      { unit: "cm²", figure: (u, f) => { const d = (u.G - u.F) / 2, g = sah(f, u.G, u.k, { w: 290, h: 200, p: 36 }); g.cok([[0, 0], [u.G, 0], [u.G - d, u.k], [d, u.k]]); g.ciz(d, 0, d, u.k, "dash"); g.yaz(u.G / 2, u.k, "f(x)", 0, -11); g.yaz(u.G / 2, 0, "g(x)", 0, 15); g.yaz(d, u.k / 2, "h(x)", 20, 0); return g.s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-fonksiyon-geometri-orta", "mat-fonksiyon", 11, 2, [
    // 1: paralelkenar ile karenin çevresi eşit
    K({ e: ar(1, 2), x: ar(3, 9), a: ar(2, 5), b: ar(1, 7), c: ar(2, 5), d: ar(1, 7), n: "((a + c) * x + b + d) / 2 - e * x", P: "a * x + b", Q: "c * x + d" }, "x", ["e * x + n", "2 * x", "x + 2", "x - 2"], [TAM("((a + c) * x + b + d) / 2"), "n > 0", "n <= 20", "a + c > 2 * e + 1", "a != c"],
      ["Şekildeki paralelkenarın komşu kenarları f(x) = {a}x + {b} ve g(x) = {c}x + {d}, karenin kenarı ise k(x) = {if:e == 1||{e}}x + {n} santimetredir. İki şeklin çevreleri eşit olduğuna göre x kaçtır (şekil temsilîdir)?",
        "The adjacent sides of the parallelogram shown are f(x) = {a}x + {b} and g(x) = {c}x + {d}, and the side of the square is k(x) = {if:e == 1||{e}}x + {n}, in centimetres. The two shapes have equal perimeters. What is x (schematic figure)?",
        "Die benachbarten Seiten des abgebildeten Parallelogramms sind f(x) = {a}x + {b} und g(x) = {c}x + {d}, die Seite des Quadrats ist k(x) = {if:e == 1||{e}}x + {n} (in Zentimetern). Beide Figuren haben denselben Umfang. Wie groß ist x (schematische Abbildung)?"],
      ["2 · (f(x) + g(x)) = 4 · k(x) ⇒ f(x) + g(x) = 2 · k(x)",
        "{=a+c}x + {=b+d} = {=2*e}x + {=2*n}",
        "{=a+c-2*e}x = {=2*n-b-d} ⇒ x = {y}"],
      { figure: (u, f) => { const g = sah(f, 24, 10, { w: 310, h: 170, p: 24 }); g.cok([[0, 1], [9, 1], [13, 8], [4, 8]]); g.cok([[16, 1], [23, 1], [23, 8], [16, 8]]); g.yaz(4.5, 1, "f(x)", 0, 15); g.yaz(11, 4.5, "g(x)", 20, 0); g.yaz(19.5, 1, "k(x)", 0, 15); return g.s; } }),
    // 2: iki kırık doğru grafiği arasındaki bölge; alandan köşe değeri
    K({ a: ar(6, 10), B: ar(2, 5), C: ar(2, 5), p: ar(3, 6), t: ar(5, 10), w: "2 * t", b: "a + B", c: "a - C", S: "t * (B + C)" }, "c", ["b - S / w", "a - 2 * S / w", "2 * S / w", "a + C"], ["c >= 2", "p < w - 2"],
      ["[0, {w}] aralığında tanımlı f ve g fonksiyonlarının grafikleri ikişer doğru parçasından oluşuyor: f'nin köşeleri (0, {a}), ({p}, {b}), ({w}, {a}); g'nin köşeleri (0, {a}), ({p}, c), ({w}, {a}) noktalarıdır (şekil, c &lt; {a}). İki grafik arasında kalan bölgenin alanı {S} birimkare olduğuna göre c kaçtır?",
        "The graphs of f and g on [0, {w}] each consist of two line segments: f joins (0, {a}), ({p}, {b}), ({w}, {a}); g joins (0, {a}), ({p}, c), ({w}, {a}) (see figure, c &lt; {a}). The region between the two graphs has area {S} square units. What is c?",
        "Die Graphen von f und g auf [0, {w}] bestehen aus je zwei Strecken: f verbindet (0, {a}), ({p}, {b}), ({w}, {a}); g verbindet (0, {a}), ({p}, c), ({w}, {a}) (siehe Abbildung, c &lt; {a}). Das Gebiet zwischen beiden Graphen hat den Flächeninhalt {S} Quadrateinheiten. Wie groß ist c?"],
      [["x = {p} doğrultusunda iki grafik arasındaki uzaklık {b} − c; bu parça iki üçgenin ortak tabanıdır.", "At x = {p} the graphs are {b} − c apart; this segment is the common base of two triangles.", "Bei x = {p} liegen die Graphen {b} − c auseinander; diese Strecke ist die gemeinsame Grundseite zweier Dreiecke."],
        "({b} − c) · {p} / 2 + ({b} − c) · ({w} − {p}) / 2 = {=w/2} · ({b} − c) = {S}",
        "{b} − c = {=b-c} ⇒ c = {y}"],
      { figure: (u, f) => { const E = graf2(f, u.w * 1.12, u.b * 1.2); kirik(f, E, [[0, u.a], [u.p, u.b], [u.w, u.a]]); kirik(f, E, [[0, u.a], [u.p, u.c], [u.w, u.a]], "ln"); E.s.add(f.line(E.X(u.p), E.Y(u.b), E.X(u.p), E.Y(0), "dash")); E.xt(u.p); E.xt(u.w); E.yt(u.a); E.yaz(u.p, u.b, "f", 0, -11); E.yaz(u.p, u.c, "g", 12, 10); return E.s; } }),
    // 3: ters fonksiyonla ayna dikdörtgenlerin birleşimi
    K({ m: ar(2, 3), n: ar(1, 5), t: ar(2, 6), v: "m * t + n" }, "2 * t * v - t * t", ["2 * t * v", "t * v", "2 * t * v - 2 * t * t", "v * v"], [],
      ["f(x) = {m}x + {n} fonksiyonunun grafiğindeki P(t, f(t)) noktasının t = {t} için eksenlerle oluşturduğu dikdörtgen ile f⁻¹ grafiğindeki Q noktasının (P'nin y = x doğrusuna göre simetriği) eksenlerle oluşturduğu dikdörtgen çiziliyor (şekil). İki dikdörtgenin birleşiminin alanı kaç birimkaredir?",
        "For f(x) = {m}x + {n}, take the rectangle formed by the point P(t, f(t)) on its graph and the axes, with t = {t}, and the rectangle formed by the point Q on the graph of f⁻¹ (the mirror image of P in the line y = x) and the axes (see figure). What is the area of the union of the two rectangles, in square units?",
        "Zu f(x) = {m}x + {n} werden das Rechteck aus dem Punkt P(t, f(t)) des Graphen und den Achsen (mit t = {t}) und das Rechteck aus dem Punkt Q des Graphen von f⁻¹ (Spiegelbild von P an der Geraden y = x) und den Achsen gezeichnet (siehe Abbildung). Wie groß ist der Flächeninhalt der Vereinigung beider Rechtecke, in Quadrateinheiten?"],
      ["P({t}, {v}),  Q({v}, {t})",
        ["Her dikdörtgenin alanı {t} · {v} = {=t*v}; ortak bölümleri kenarı {t} olan karedir.", "Each rectangle has area {t} · {v} = {=t*v}; their common part is a square of side {t}.", "Jedes Rechteck hat den Inhalt {t} · {v} = {=t*v}; ihr gemeinsamer Teil ist ein Quadrat mit der Seite {t}."],
        "2 · {=t*v} − {=t*t} = {y}"],
      { figure: (u, f) => { const M = u.v * 1.15, g = sah(f, M, M, { w: 260, h: 260, p: 30 }), t = u.t, q = u.v; g.cok([[0, 0], [t, 0], [t, q], [0, q]], "liq"); g.cok([[0, 0], [q, 0], [q, t], [0, t]], "liq"); g.cok([[0, 0], [t, 0], [t, q], [0, q]], "ln"); g.cok([[0, 0], [q, 0], [q, t], [0, t]], "ln"); g.ciz(0, 0, M, 0); g.ciz(0, 0, 0, M); g.ciz(0, 0, M * 0.92, M * 0.92, "dash"); g.yaz(M, 0, "x", 10, 0); g.yaz(0, M, "y", 0, -10); g.yaz(M * 0.92, M * 0.92, "y = x", 4, -10); g.yaz(t, q, "P", 10, -8); g.yaz(q, t, "Q", 10, -8); return g.s; } }),
    // 4: dikdörtgen üzerinden kayan karenin örtüşme alanı
    K({ a: ar(3, 6), e: ar(3, 8), j: ar(1, 5), b: "a + e", t1: "j", S: "a * j" }, "a + b - 2 * t1", ["a + b", "b - t1", "b", "a + b - t1"], ["j < a"],
      ["Kenarı {a} cm olan kare, eni {b} cm ve yüksekliği kare ile aynı olan bir dikdörtgen bölgenin üzerinden saniyede 1 cm hızla sağa doğru kaydırılıyor; t = 0 anında karenin sağ kenarı bölgenin sol kenarındadır (şekil). A(t), t anında örtüşen alanı (cm²) gösteriyor. A(t) = {S} eşitliğini sağlayan iki t değeri arasındaki fark kaç saniyedir?",
        "A square of side {a} cm slides to the right at 1 cm per second over a rectangular region of width {b} cm and the same height as the square; at t = 0 the right side of the square lies on the left side of the region (see figure). A(t) is the overlap area (cm²) at time t. What is the difference between the two values of t with A(t) = {S}, in seconds?",
        "Ein Quadrat der Seitenlänge {a} cm wird mit 1 cm pro Sekunde nach rechts über ein Rechteck der Breite {b} cm und gleicher Höhe geschoben; bei t = 0 liegt die rechte Quadratseite auf der linken Rechteckseite (siehe Abbildung). A(t) ist die Überdeckungsfläche (cm²) zur Zeit t. Wie groß ist der Unterschied der beiden t-Werte mit A(t) = {S}, in Sekunden?"],
      [["Girerken A(t) = {a}t: {a}t = {S} ⇒ t = {t1}", "While entering A(t) = {a}t: {a}t = {S} ⇒ t = {t1}", "Beim Hineinschieben gilt A(t) = {a}t: {a}t = {S} ⇒ t = {t1}"],
        ["Çıkarken A(t) = {a} · ({a} + {b} − t) = {S} ⇒ t = {=a+b-t1}", "While leaving A(t) = {a} · ({a} + {b} − t) = {S} ⇒ t = {=a+b-t1}", "Beim Hinausschieben gilt A(t) = {a} · ({a} + {b} − t) = {S} ⇒ t = {=a+b-t1}"],
        "{=a+b-t1} − {t1} = {y}"],
      { unit: ["s", "s", "s"], figure: (u, f) => { const g = sah(f, u.a + u.b, u.a * 1.5, { w: 310, h: 150, p: 22 }); g.cok([[u.a, 0], [u.a + u.b, 0], [u.a + u.b, u.a], [u.a, u.a]], "liq"); g.cok(dik(u.a, u.a)); g.s.add(f.arrow(g.X(u.a * 0.3), g.Y(u.a * 1.25), g.X(u.a * 1.2), g.Y(u.a * 1.25), "ln", 7)); g.yaz(u.a / 2, 0, u.a + " cm", 0, 14); g.yaz(u.a + u.b / 2, 0, u.b + " cm", 0, 14); return g.s; } }),
    // 5: iki karenin farkı olan L şekli
    K({ a: ar(2, 6), x: ar(3, 12), S: "2 * a * x + a * a" }, "4 * (x + a)", ["4 * x", "x + a", "4 * (x + 2 * a)", "4 * S / a"], ["x != a"],
      ["Kenarı x + {a} cm olan kareden, bir köşesindeki kenarı x cm olan kare çıkarılıyor (şekil). Kalan L biçimli bölgenin alanını veren fonksiyon L(x) = (x + {a})<sup>2</sup> − x<sup>2</sup> olup bu alan {S} cm²'dir. Büyük karenin çevresi kaç cm'dir?",
        "From a square of side x + {a} cm a square of side x cm is removed at one corner (see figure). The area of the remaining L-shaped region is given by L(x) = (x + {a})<sup>2</sup> − x<sup>2</sup>, and this area is {S} cm². What is the perimeter of the large square, in cm?",
        "Aus einem Quadrat der Seitenlänge x + {a} cm wird an einer Ecke ein Quadrat der Seitenlänge x cm entfernt (siehe Abbildung). Der Flächeninhalt des L-förmigen Restes ist L(x) = (x + {a})<sup>2</sup> − x<sup>2</sup> und beträgt {S} cm². Wie groß ist der Umfang des großen Quadrats, in cm?"],
      ["L(x) = {=2*a}x + {=a*a}",
        "{=2*a}x + {=a*a} = {S} ⇒ x = {x}",
        "4 · ({x} + {a}) = {y}"],
      { unit: "cm", figure: (u, f) => { const T = u.x + u.a, g = sah(f, T, T, { w: 250, h: 250, p: 40 }); g.cok([[0, 0], [T, 0], [T, u.a], [u.a, u.a], [u.a, T], [0, T]], "liq"); g.cok(dik(T, T), "ln"); g.cok([[u.a, u.a], [T, u.a], [T, T], [u.a, T]], "ln"); g.yaz(T / 2, 0, "x + " + u.a, 0, 15); g.yaz(u.a + u.x / 2, T, "x", 0, -11); g.yaz(T, u.a / 2, String(u.a), 12, 0); return g.s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-fonksiyon-geometri-zor", "mat-fonksiyon", 11, 3, [
    // 1: yatay sıkıştırılmış grafikle ortak bölge
    K({ p: ar(2, 12), r: v(2, 3), h: ar(3, 24), w: "r * p" }, "h * w * w / (4 * (w + p))", ["h * w / 4", "h * w / 2", "h * p / 2", "h * w / 8"], [TAM("h * w * w / (4 * (w + p))", 1), TAM("h * w / (w + p)", 2), TAM("p * w / (w + p)", 2)],
      ["f'nin grafiği (0, 0), ({p}, {h}) ve ({w}, 0) noktalarını birleştiren iki doğru parçasıdır; g(x) = f(2x) fonksiyonu [0, {=w/2:1}] aralığında tanımlıdır (şekil). x ekseni ile iki grafiğin altında kalan ortak bölgenin alanı kaç birimkaredir?",
        "The graph of f consists of the segments joining (0, 0), ({p}, {h}) and ({w}, 0); g(x) = f(2x) is defined on [0, {=w/2:1}] (see figure). What is the area of the common region lying under both graphs and above the x-axis, in square units?",
        "Der Graph von f besteht aus den Strecken zwischen (0, 0), ({p}, {h}) und ({w}, 0); g(x) = f(2x) ist auf [0, {=w/2:1}] definiert (siehe Abbildung). Wie groß ist der Flächeninhalt des gemeinsamen Gebiets unter beiden Graphen und über der x-Achse, in Quadrateinheiten?"],
      [["g'nin köşeleri (0, 0), ({=p/2:1}, {h}), ({=w/2:1}, 0) olur.", "The vertices of g are (0, 0), ({=p/2:1}, {h}), ({=w/2:1}, 0).", "Die Eckpunkte von g sind (0, 0), ({=p/2:1}, {h}), ({=w/2:1}, 0)."],
        ["f'nin çıkan parçası g'nin inen parçasını keser: ({h} / {p}) · x = ({h} / {=(w-p)/2:1}) · ({=w/2:1} − x)", "The rising part of f meets the falling part of g: ({h} / {p}) · x = ({h} / {=(w-p)/2:1}) · ({=w/2:1} − x)", "Der steigende Teil von f schneidet den fallenden Teil von g: ({h} / {p}) · x = ({h} / {=(w-p)/2:1}) · ({=w/2:1} − x)"],
        "x = {=p*w/(w+p):2}, y = {=h*w/(w+p):2}",
        "{=w/2:1} · {=h*w/(w+p):2} / 2 = {y}"],
      { decimals: 1, figure: (u, f) => { const E = graf2(f, u.w * 1.12, u.h * 1.25); kirik(f, E, [[0, 0], [u.p, u.h], [u.w, 0]]); kirik(f, E, [[0, 0], [u.p / 2, u.h], [u.w / 2, 0]], "ln"); E.s.add(f.line(E.X(0), E.Y(u.h), E.X(u.p), E.Y(u.h), "dash")); E.yt(u.h); E.xt(u.w / 2); E.xt(u.w); E.yaz(u.p, u.h, "f", 8, -10); E.yaz(u.p / 2, u.h, "g", -6, -11); return E.s; } }),
    // 2: üçgene çizilen dikdörtgen: çevreden genişliğe, genişlikten alana
    K({ B: ar(8, 16), r: v(2, 3), x: ar(3, 10), y0: "r * (B - x)", H: "r * B", P: "2 * x + 2 * y0" }, "x * y0", ["x * y0 / 2", "P * P / 16", "x * H", "y0 * y0"], ["x <= B - 3", "x != y0", "H <= 48"],
      ["Tabanı {B} cm, yüksekliği {H} cm olan ikizkenar üçgenin içine, bir kenarı taban üzerinde, genişliği x cm olan dikdörtgen çiziliyor (şekil temsilîdir). Ç(x) dikdörtgenin çevresini, A(x) alanını veriyor. (A ∘ Ç⁻¹)({P}) kaçtır?",
        "A rectangle of width x cm with one side on the base is drawn inside an isosceles triangle with base {B} cm and height {H} cm (schematic figure). P(x) gives the perimeter of the rectangle and A(x) its area. What is (A ∘ P⁻¹)({P})?",
        "In ein gleichschenkliges Dreieck mit der Grundseite {B} cm und der Höhe {H} cm wird ein Rechteck der Breite x cm gezeichnet, dessen eine Seite auf der Grundseite liegt (schematische Abbildung). U(x) gibt den Umfang und A(x) den Flächeninhalt des Rechtecks an. Wie groß ist (A ∘ U⁻¹)({P})?"],
      [["Benzerlikten dikdörtgenin yüksekliği: {H} · ({B} − x) / {B} = {r} · ({B} − x)", "By similarity the height of the rectangle is {H} · ({B} − x) / {B} = {r} · ({B} − x)", "Wegen der Ähnlichkeit ist die Rechteckhöhe {H} · ({B} − x) / {B} = {r} · ({B} − x)"],
        "Ç(x) = 2x + {=2*r} · ({B} − x) = {=2*r*B} − {=2*r-2}x",
        "{=2*r*B} − {=2*r-2}x = {P} ⇒ x = {x}",
        "A({x}) = {x} · {y0} = {y}"],
      { unit: "cm²", figure: (u, f) => { const H = u.H, B = u.B, k = Math.min(1, (1.3 * B) / H), g = sah(f, B, H * k, { w: 290, h: 230, p: 30 }); const yk = (y) => y * k; g.cok([[0, 0], [B, 0], [B / 2, yk(H)]], "ln"); const c = B * 0.45, yr = H * (1 - c / B); g.cok([[(B - c) / 2, 0], [(B + c) / 2, 0], [(B + c) / 2, yk(yr)], [(B - c) / 2, yk(yr)]]); g.yaz(B / 2, 0, "x", 0, -10); g.yaz(B / 2, 0, B + " cm", 0, 15); g.ciz(B / 2, yk(yr), B / 2, yk(H), "dash"); g.s.add(f.text(8, 16, dil(f, "yükseklik: ", "height: ", "Höhe: ") + H + " cm", { size: 13, a: "start" })); return g.s; } }),
    // 3: köşeleri kesilen üçgen → altıgen → kare, tersine
    K({ m: ar(3, 36), S: "m * m", x: "2 * m" }, "3 * x", ["x", "2 * m * 2", "12 * m", "9 * m"], [],
      ["f, kenarı x cm olan eşkenar üçgenin her köşesinden kenarı x/3 cm olan eşkenar üçgen kesilince kalan altıgeni verir (şekil). g bu altıgenin çevresini, h ise bu çevreye sahip karenin alanını veriyor. (h ∘ g ∘ f)(x) = {S} olduğuna göre başlangıçtaki üçgenin çevresi kaç cm'dir?",
        "f gives the hexagon that remains when an equilateral triangle of side x/3 cm is cut from each corner of an equilateral triangle of side x cm (see figure). g gives the perimeter of this hexagon and h the area of the square with that perimeter. Given (h ∘ g ∘ f)(x) = {S}, what is the perimeter of the original triangle, in cm?",
        "f liefert das Sechseck, das bleibt, wenn an jeder Ecke eines gleichseitigen Dreiecks mit der Seite x cm ein gleichseitiges Dreieck mit der Seite x/3 cm abgeschnitten wird (siehe Abbildung). g liefert den Umfang dieses Sechsecks und h den Flächeninhalt des Quadrats mit diesem Umfang. Es gilt (h ∘ g ∘ f)(x) = {S}. Wie groß ist der Umfang des ursprünglichen Dreiecks, in cm?"],
      [["Altıgenin her kenarı x/3 cm, çevresi 6 · x/3 = 2x", "Each side of the hexagon is x/3 cm, its perimeter 6 · x/3 = 2x", "Jede Seite des Sechsecks ist x/3 cm lang, sein Umfang 6 · x/3 = 2x"],
        ["Karenin kenarı 2x / 4 = x/2, alanı (x/2)<sup>2</sup> = {S}", "The square has side 2x / 4 = x/2 and area (x/2)<sup>2</sup> = {S}", "Das Quadrat hat die Seite 2x / 4 = x/2 und den Inhalt (x/2)<sup>2</sup> = {S}"],
        "x/2 = {m} ⇒ x = {x}",
        "3 · {x} = {y}"],
      { unit: "cm", figure: (u, f) => { const R = Math.sqrt(3) / 2, g = sah(f, 9, 9 * R, { w: 270, h: 220, p: 30 }); const T = [[0, 0], [9, 0], [4.5, 9 * R]]; g.cok(T, "ln"); g.cok([[3, 0], [6, 0], [7.5, 3 * R], [6, 6 * R], [3, 6 * R], [1.5, 3 * R]]); g.yaz(4.5, 0, "x/3", 0, -11); g.yaz(1.5, 0, "x/3", 0, 15); return g.s; } }),
    // 4: kırık grafik ile orijinden geçen doğru arasındaki bölge
    K({ s: ar(2, 4), k: ar(1, 2), t: ar(2, 5), p: ar(2, 10), w: "(s + k) * t", h: "s * (w - p)", y0: "k * s * t" }, "w * (h - y0) / 2", ["w * h / 2", "w * y0 / 2", "s * t * (h - y0) / 2", "(w - p) * h / 2"], ["p < s * t", TAM("w * (h - y0) / 2"), "h <= 36"],
      ["f'nin grafiği (0, 0), ({p}, {h}) ve ({w}, 0) noktalarını birleştiren iki doğru parçasıdır (şekil). g(x) = {if:k == 1||{k}}x doğrusu f'nin grafiğini orijinde ve bir P noktasında kesiyor. f'nin grafiği ile OP doğru parçası arasında kalan bölgenin alanı kaç birimkaredir?",
        "The graph of f consists of the segments joining (0, 0), ({p}, {h}) and ({w}, 0) (see figure). The line g(x) = {if:k == 1||{k}}x meets the graph of f at the origin and at a point P. What is the area of the region between the graph of f and the segment OP, in square units?",
        "Der Graph von f besteht aus den Strecken zwischen (0, 0), ({p}, {h}) und ({w}, 0) (siehe Abbildung). Die Gerade g(x) = {if:k == 1||{k}}x schneidet den Graphen von f im Ursprung und in einem Punkt P. Wie groß ist der Flächeninhalt des Gebiets zwischen dem Graphen von f und der Strecke OP, in Quadrateinheiten?"],
      [["f'nin inen parçası: y = {s} · ({w} − x)", "The falling part of f: y = {s} · ({w} − x)", "Der fallende Teil von f: y = {s} · ({w} − x)"],
        "{s} · ({w} − x) = {if:k == 1||{k}}x ⇒ x = {=s*t}, P({=s*t}, {y0})",
        ["f'nin altındaki üçgenden (taban {w}) OP'nin altında kalan üçgeni çıkar: {w} · {h} / 2 − {w} · {y0} / 2", "Take the triangle under f (base {w}) and remove the triangle below OP: {w} · {h} / 2 − {w} · {y0} / 2", "Vom Dreieck unter f (Grundseite {w}) zieht man das Dreieck unterhalb von OP ab: {w} · {h} / 2 − {w} · {y0} / 2"],
        "{=w*h/2} − {=w*y0/2} = {y}"],
      { figure: (u, f) => { const E = graf2(f, u.w * 1.12, u.h * 1.18), x0 = u.s * u.t; E.s.add(f.poly([[E.X(0), E.Y(0)], [E.X(u.p), E.Y(u.h)], [E.X(x0), E.Y(u.y0)]], "liq")); kirik(f, E, [[0, 0], [u.p, u.h], [u.w, 0]]); E.s.add(f.line(E.X(0), E.Y(0), E.X(x0), E.Y(u.y0), "ln")); E.nk(x0, u.y0); E.s.add(f.line(E.X(0), E.Y(u.h), E.X(u.p), E.Y(u.h), "dash")); E.yt(u.h); E.xt(u.w); E.yaz(x0, u.y0, "P", 12, -6); E.yaz(0, 0, "O", -9, 12); return E.s; } }),
    // 5: f, f⁻¹ ve x + y = s doğrusunun sınırladığı üçgen
    K({ q: ar(2, 9), m: ar(2, 3), t: ar(2, 6), n: "(m - 1) * q", s: "2 * q + (m + 1) * t" }, "(m * m - 1) * t * t / 2", ["(m * m - 1) * t * t", "(m - 1) * t * s / 2", "(m + 1) * t * (m + 1) * t / 2", "(m - 1) * t * (m - 1) * t / 2"], [TAM("(m * m - 1) * t * t / 2", 1)],
      ["f(x) = {m}x − {n} fonksiyonunun grafiği, tersi f⁻¹'in grafiği ve x + y = {s} doğrusu bir üçgen sınırlıyor (şekil). Bu üçgenin alanı kaç birimkaredir?",
        "The graph of f(x) = {m}x − {n}, the graph of its inverse f⁻¹ and the line x + y = {s} bound a triangle (see figure). What is the area of this triangle, in square units?",
        "Der Graph von f(x) = {m}x − {n}, der Graph der Umkehrfunktion f⁻¹ und die Gerade x + y = {s} begrenzen ein Dreieck (siehe Abbildung). Wie groß ist der Flächeninhalt dieses Dreiecks, in Quadrateinheiten?"],
      [["f ile f⁻¹, y = x üzerinde kesişir: {m}x − {n} = x ⇒ x = {q}, R({q}, {q})", "f and f⁻¹ meet on y = x: {m}x − {n} = x ⇒ x = {q}, R({q}, {q})", "f und f⁻¹ schneiden sich auf y = x: {m}x − {n} = x ⇒ x = {q}, R({q}, {q})"],
        ["{m}x − {n} = {s} − x ⇒ x = {=q+t}; öbür iki köşe P({=q+t}, {=q+m*t}) ve Q({=q+m*t}, {=q+t})", "{m}x − {n} = {s} − x ⇒ x = {=q+t}; the other two vertices are P({=q+t}, {=q+m*t}) and Q({=q+m*t}, {=q+t})", "{m}x − {n} = {s} − x ⇒ x = {=q+t}; die anderen Ecken sind P({=q+t}, {=q+m*t}) und Q({=q+m*t}, {=q+t})"],
        ["[PQ], y = x doğrusuna diktir; orta noktası M({=q+(m+1)*t/2:1}, {=q+(m+1)*t/2:1}) ve |PQ| = {=(m-1)*t}√2, |RM| = {=(m+1)*t/2:1}√2", "[PQ] is perpendicular to y = x; its midpoint is M({=q+(m+1)*t/2:1}, {=q+(m+1)*t/2:1}), with |PQ| = {=(m-1)*t}√2 and |RM| = {=(m+1)*t/2:1}√2", "[PQ] steht senkrecht auf y = x; der Mittelpunkt ist M({=q+(m+1)*t/2:1}, {=q+(m+1)*t/2:1}) mit |PQ| = {=(m-1)*t}√2 und |RM| = {=(m+1)*t/2:1}√2"],
        "{=(m-1)*t}√2 · {=(m+1)*t/2:1}√2 / 2 = {y}"],
      { decimals: 1, figure: (u, f) => { const xp = u.q + u.t, yp = u.q + u.m * u.t, M = Math.max(yp * 1.25, u.s * 1.12), g = sah(f, M, M, { w: 270, h: 270, p: 30 }); g.ciz(0, 0, M, 0); g.ciz(0, 0, 0, M); g.cok([[u.q, u.q], [xp, yp], [yp, xp]], "liq"); const x1 = (M + u.n) / u.m, x0 = u.n / u.m; g.ciz(x0, 0, Math.min(M, x1), u.m * Math.min(M, x1) - u.n, "plot"); g.ciz(0, x0, u.m * Math.min(M, x1) - u.n, Math.min(M, x1), "plot"); g.ciz(Math.max(0, u.s - M), Math.min(M, u.s), Math.min(M, u.s), Math.max(0, u.s - M), "ln"); g.yaz(M, 0, "x", 10, 0); g.yaz(0, M, "y", 0, -10); g.yaz(Math.min(M, x1), u.m * Math.min(M, x1) - u.n, "f", 10, 0); g.yaz(u.m * Math.min(M, x1) - u.n, Math.min(M, x1), "f⁻¹", 2, -11); g.yaz(0, u.s, "x + y = " + u.s, 8, -7, { a: "start", size: 12 }); return g.s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-fonksiyon-geometri", "mat-fonksiyon", 11, 2, [
    // 1: kenarları fonksiyon olan dikdörtgen: çevre, ters soru, kare durumu
    { vars: { a: ar(4, 12), m: ar(2, 4), j: ar(2, 6), d: "(m - 1) * j - a", k: ar(4, 10), z: ar(4, 12) }, where: ["d >= 1", "a != d", "k != j", "z != k", "m * k - d > 0", "m * z - d > 0"],
      text: ["Bir dikdörtgenin kenarları santimetre cinsinden f(x) = x + {a} ve g(x) = {m}x − {d} fonksiyonlarıyla veriliyor (şekil temsilîdir).", "The sides of a rectangle, in centimetres, are given by f(x) = x + {a} and g(x) = {m}x − {d} (schematic figure).", "Die Seiten eines Rechtecks sind in Zentimetern durch f(x) = x + {a} und g(x) = {m}x − {d} gegeben (schematische Abbildung)."],
      figure: (u, f) => { const g = sah(f, 8, 5, { w: 260, h: 170, p: 34 }); g.cok(dik(8, 5)); g.yaz(4, 0, "f(x)", 0, 15); g.yaz(8, 2.5, "g(x)", 22, 0); return g.s; },
      parts: [M("cm", "2 * (k + a + m * k - d)", 0, ["Çevreyi veren h fonksiyonu için h({k}) kaçtır?", "Let h be the perimeter function. What is h({k})?", "h sei die Umfangsfunktion. Wie groß ist h({k})?"], eT("2 · ({=k+a} + {=m*k-d}) = {=2*(k+a+m*k-d)}")), M("", "z", 0, ["h(x) = {=2*(z+a+m*z-d)} eşitliğini sağlayan x kaçtır?", "Which x satisfies h(x) = {=2*(z+a+m*z-d)}?", "Für welches x gilt h(x) = {=2*(z+a+m*z-d)}?"], eT("2 · ({=m+1}x {if:a < d|−|+} {=abs(a-d)}) = {=2*(z+a+m*z-d)} ⇒ x = {z}")), M("cm²", "(j + a) * (j + a)", 0, ["Dikdörtgen kare olduğunda alanı kaç cm² olur?", "What is the area when the rectangle is a square, in cm²?", "Welchen Flächeninhalt hat das Rechteck, wenn es ein Quadrat ist, in cm²?"], eT("x + {a} = {m}x − {d} ⇒ x = {j};  {=j+a} · {=j+a} = {=(j+a)*(j+a)}"))] },
    // 2: doğrusal grafik, ters grafiği ve altındaki alanlar
    { vars: { m: ar(2, 4), b: ar(1, 6), w: ar(3, 7), z: ar(1, 6), V: "m * z + b", T: "m * w + b" }, where: ["z < w"],
      text: ["f: [0, {w}] → [{b}, {T}], f(x) = {m}x + {b} fonksiyonunun grafiği şekildedir.", "The figure shows the graph of f: [0, {w}] → [{b}, {T}], f(x) = {m}x + {b}.", "Die Abbildung zeigt den Graphen von f: [0, {w}] → [{b}, {T}], f(x) = {m}x + {b}."],
      figure: (u, f) => { const E = graf2(f, u.w * 1.2, u.T * 1.15); E.s.add(f.line(E.X(0), E.Y(u.b), E.X(u.w), E.Y(u.T), "plot"), f.line(E.X(u.w), E.Y(u.T), E.X(u.w), E.Y(0), "dash"), f.line(E.X(u.w), E.Y(u.T), E.X(0), E.Y(u.T), "dash")); E.xt(u.w); E.yt(u.b); E.yt(u.T); E.yaz(u.w / 2, u.b + (u.m * u.w) / 2, "f", -10, -8); return E.s; },
      parts: [M("", "z", 0, ["f⁻¹({V}) kaçtır?", "What is f⁻¹({V})?", "Wie groß ist f⁻¹({V})?"], eT("{m}x + {b} = {V} ⇒ x = {z}")), M("", "(b + T) * w / 2", 1, ["f'nin grafiği ile x ekseni, x = 0 ve x = {w} doğruları arasında kalan alan kaç birimkaredir?", "What is the area bounded by the graph of f, the x-axis and the lines x = 0 and x = {w}?", "Wie groß ist die Fläche zwischen dem Graphen von f, der x-Achse und den Geraden x = 0 und x = {w}?"], eT("({b} + {T}) · {w} / 2 = {=(b+T)*w/2:1}")), M("", "(T - b) * w / 2", 1, ["f⁻¹'in grafiği ile x ekseni ve x = {T} doğrusu arasında kalan alan kaç birimkaredir?", "What is the area bounded by the graph of f⁻¹, the x-axis and the line x = {T}?", "Wie groß ist die Fläche zwischen dem Graphen von f⁻¹, der x-Achse und der Geraden x = {T}?"], ["f⁻¹ grafiği ({b}, 0) ile ({T}, {w}) noktalarını birleştirir: {=T-b} · {w} / 2 = {=(T-b)*w/2:1}", "The graph of f⁻¹ joins ({b}, 0) and ({T}, {w}): {=T-b} · {w} / 2 = {=(T-b)*w/2:1}", "Der Graph von f⁻¹ verbindet ({b}, 0) und ({T}, {w}): {=T-b} · {w} / 2 = {=(T-b)*w/2:1}"])] },
    // 3: iki doğrusal grafik ve y ekseni
    { vars: { k: ar(1, 3), n: ar(1, 3), X: ar(2, 6), b: ar(1, 5), d: ar(1, 4), c: "b + (k + n) * X", e: "(k + n) * d" }, where: ["c <= 30"],
      text: ["f(x) = {c} − {if:n == 1||{n}}x ve g(x) = {if:k == 1||{k}}x + {b} fonksiyonlarının grafikleri şekildedir.", "The figure shows the graphs of f(x) = {c} − {if:n == 1||{n}}x and g(x) = {if:k == 1||{k}}x + {b}.", "Die Abbildung zeigt die Graphen von f(x) = {c} − {if:n == 1||{n}}x und g(x) = {if:k == 1||{k}}x + {b}."],
      figure: (u, f) => { const E = graf2(f, u.X * 1.5, u.c * 1.15), x2 = u.X * 1.35; E.s.add(f.line(E.X(0), E.Y(u.c), E.X(x2), E.Y(u.c - u.n * x2), "plot"), f.line(E.X(0), E.Y(u.b), E.X(x2), E.Y(u.b + u.k * x2), "ln")); E.yt(u.b); E.yt(u.c); E.yaz(x2, u.c - u.n * x2, "f", 10, 0); E.yaz(x2, u.b + u.k * x2, "g", 10, 0); return E.s; },
      parts: [M("", "X", 0, ["f(x) = g(x) eşitliğini sağlayan x kaçtır?", "Which x satisfies f(x) = g(x)?", "Für welches x gilt f(x) = g(x)?"], eT("{c} − {if:n == 1||{n}}x = {if:k == 1||{k}}x + {b} ⇒ x = {X}")), M("", "(c - b) * X / 2", 1, ["İki grafik ile y ekseninin sınırladığı üçgenin alanı kaç birimkaredir?", "What is the area of the triangle bounded by the two graphs and the y-axis?", "Wie groß ist der Flächeninhalt des Dreiecks, das die beiden Graphen und die y-Achse begrenzen?"], eT("({c} − {b}) · {X} / 2 = {=(c-b)*X/2:1}")), M("", "(c + e - b) * (X + d) / 2", 1, ["h(x) = f(x) + {e} olmak üzere h ve g grafikleri ile y ekseninin sınırladığı üçgenin alanı kaç birimkaredir?", "With h(x) = f(x) + {e}, what is the area of the triangle bounded by the graphs of h and g and the y-axis?", "Es sei h(x) = f(x) + {e}. Wie groß ist der Flächeninhalt des Dreiecks aus den Graphen von h und g und der y-Achse?"], ["Yeni kesişim x = {=X+d}: ({=c+e} − {b}) · {=X+d} / 2 = {=(c+e-b)*(X+d)/2:1}", "New intersection x = {=X+d}: ({=c+e} − {b}) · {=X+d} / 2 = {=(c+e-b)*(X+d)/2:1}", "Neuer Schnittpunkt x = {=X+d}: ({=c+e} − {b}) · {=X+d} / 2 = {=(c+e-b)*(X+d)/2:1}"])] },
    // 4: üçgenin yüksekliğe bağlı genişlik fonksiyonu
    { vars: { B: ar(3, 9), r: ar(2, 3), H: "r * B * 2", W: "2 * B", h0: ar(2, 20), z: ar(2, 10) }, where: ["h0 % r == 0", "h0 < H - 2", "z < W", "z % 2 == 0", "h0 != z"],
      text: ["Tabanı {W} cm, yüksekliği {H} cm olan ikizkenar üçgende, tabandan y cm yükseklikte tabana paralel çizilen doğru parçasının uzunluğu w(y) = {W} − y / {r} ile veriliyor (şekil).", "In an isosceles triangle with base {W} cm and height {H} cm, the length of the segment parallel to the base at height y cm is w(y) = {W} − y / {r} (see figure).", "In einem gleichschenkligen Dreieck mit der Grundseite {W} cm und der Höhe {H} cm ist die Länge der zur Grundseite parallelen Strecke in der Höhe y cm gleich w(y) = {W} − y / {r} (siehe Abbildung)."],
      figure: (u, f) => { const k = Math.min(1, (1.4 * u.W) / u.H), g = sah(f, u.W, u.H * k, { w: 280, h: 220, p: 34 }), y = u.H * 0.4, dx = (u.W * 0.4) / 2; g.cok([[0, 0], [u.W, 0], [u.W / 2, u.H * k]], "ln"); g.cok([[0, 0], [u.W, 0], [u.W - dx, y * k], [dx, y * k]], "liq"); g.ciz(dx, y * k, u.W - dx, y * k); g.yaz(u.W / 2, y * k, "w(y)", 0, -10); g.yaz(u.W / 2, 0, u.W + " cm", 0, 15); g.ciz(u.W / 2, 0, u.W / 2, y * k, "dash"); g.yaz(u.W / 2, y * k / 2, "y", 10, 0); return g.s; },
      parts: [M("cm", "W - h0 / r", 0, ["w({h0}) kaçtır?", "What is w({h0})?", "Wie groß ist w({h0})?"], eT("{W} − {h0} / {r} = {=W-h0/r}")), M("cm", "r * (W - z)", 0, ["w⁻¹({z}) kaçtır?", "What is w⁻¹({z})?", "Wie groß ist w⁻¹({z})?"], eT("{W} − y / {r} = {z} ⇒ y = {=r*(W-z)}")), M("cm²", "(W + W - h0 / r) * h0 / 2", 1, ["Taban ile y = {h0} yüksekliğindeki doğru parçası arasında kalan yamuğun alanı kaç cm²'dir?", "What is the area of the trapezium between the base and the segment at height y = {h0}, in cm²?", "Wie groß ist der Flächeninhalt des Trapezes zwischen der Grundseite und der Strecke in der Höhe y = {h0}, in cm²?"], eT("({W} + {=W-h0/r}) · {h0} / 2 = {=(2*W-h0/r)*h0/2:1}"))] },
    // 5: dikdörtgende kayan E noktası: iki alan fonksiyonu
    { vars: { a: ar(2, 8), h: v(4, 6, 8, 10), j: ar(2, 6), L: "5 * j", x0: ar(2, 12), t: ar(2, 12) }, where: ["x0 < L", "t < L", "t != x0", "t != 2 * j"],
      text: ["ABCD dikdörtgeninde |AB| = {L} cm, |AD| = {h} cm'dir. [AB] üzerindeki E noktası için |AE| = x olsun; f(x) ADE üçgeninin, g(x) EBCD yamuğunun alanıdır (şekil temsilîdir).", "In rectangle ABCD, |AB| = {L} cm and |AD| = {h} cm. For a point E on [AB] let |AE| = x; f(x) is the area of triangle ADE and g(x) the area of trapezium EBCD (schematic figure).", "Im Rechteck ABCD ist |AB| = {L} cm und |AD| = {h} cm. Für einen Punkt E auf [AB] sei |AE| = x; f(x) ist der Flächeninhalt des Dreiecks ADE, g(x) der des Trapezes EBCD (schematische Abbildung)."],
      figure: (u, f) => { const g = sah(f, u.L, u.h * 1.4, { w: 300, h: 180, p: 32 }), H = u.h * 1.4, e = u.L * 0.35; g.cok([[0, 0], [e, 0], [0, H]], "liq"); g.cok(dik(u.L, H), "ln"); g.ciz(e, 0, 0, H); [[0, 0, "A", -10, 8], [u.L, 0, "B", 10, 8], [u.L, H, "C", 10, -8], [0, H, "D", -10, -8], [e, 0, "E", 0, 14]].forEach(([p, q, ad, dx, dy]) => g.yaz(p, q, ad, dx, dy)); g.yaz(e / 2, 0, "x", 0, -10); return g.s; },
      parts: [M("cm²", "x0 * h / 2", 0, ["f({x0}) kaçtır?", "What is f({x0})?", "Wie groß ist f({x0})?"], eT("{x0} · {h} / 2 = {=x0*h/2}")), M("cm", "2 * j", 0, ["g(x) = 4 · f(x) eşitliğini sağlayan x kaç cm'dir?", "Which x satisfies g(x) = 4 · f(x), in cm?", "Für welches x gilt g(x) = 4 · f(x), in cm?"], eT("{=L*h} − {=h/2}x = {=2*h}x ⇒ x = {=2*j}")), M("cm²", "L * h - t * h / 2", 0, ["(g ∘ f⁻¹)({=t*h/2}) kaçtır?", "What is (g ∘ f⁻¹)({=t*h/2})?", "Wie groß ist (g ∘ f⁻¹)({=t*h/2})?"], eT("f⁻¹({=t*h/2}) = {t};  g({t}) = {=L*h} − {=t*h/2} = {=L*h-t*h/2}"))] },
  ]);
})();
