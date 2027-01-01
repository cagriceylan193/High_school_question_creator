// MATEMATİK · 12. sınıf (Maarif MAT.12 Polinom Fonksiyonlar; polinom ve rasyonel eşitsizlikler): grafikten köklerin
// katlılığını okumak. Değen ve kesen kök, yatay doğruyla kesişim sayısı, grafikte P(x) ≥ 0 olan tam sayılar, dördüncü
// derecede baş katsayı, en küçük derece, değme noktası dışlanınca işaret, tam iki kök veren m değerleri, bir çarpan daha
// eklenince eşitsizlik, y-kesişiminden üçüncü kök, üç kök için parametre, eğri ile doğrunun kesişimi, simetrik dördüncü
// derece, rasyonel eşitsizlik, |P(x)| = m ve orijinden geçen değen eğri; açık uçlu (#305). Kök-katsayı bağıntıları
// kullanılmaz. Metinler ve şekiller bu proje için özgündür. Cevapları tools/solvers-matematik-12-polinom-katlilik.js
// polinomu sayısal olarak tarayıp kök sayarak ve tam sayıları tek tek deneyerek bağımsız bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekil yardımcıları ----------
  // tablo: ilk sütun başlık; "?" hücresi vurgusuz yazılır
  const tablo = (f, satirlar, { ilk = 104, en = 50, boy = 30, not, ust = 12 } = {}) => {
    const W = ilk + en * (satirlar[0].length - 1) + 10, s = f.svg(Math.max(W, 200), boy * satirlar.length + 14 + (not ? 22 : 0));
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 6 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 6 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: i === 0 && j ? ust : j ? 12 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (not) s.add(et(f, W / 2, boy * satirlar.length + 26, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği; ust: sütun üstü yazılar (yoksa değer), birim: y ekseni adı
  const sutun = (f, adlar, deger, { birim, not, ust } = {}) => {
    const W = 320, H = 230, s = f.svg(W, H), x0 = 40, y0 = H - (not ? 44 : 30), y1 = 34, vmax = Math.max(...deger) * 1.12, bw = (W - x0 - 16) / adlar.length;
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.18; s.add(f.rect(x, y0 - h, bw * 0.64, h, "liq"), f.rect(x, y0 - h, bw * 0.64, h, "ln"), et(f, x + bw * 0.32, y0 + 15, e, { size: 11 }), et(f, x + bw * 0.32, y0 - h - 8, ust ? ust[i] : f.n(deger[i]), { size: 11, halo: true })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: seriler [{d: değerler, ad, cls}], her noktanın değeri yazılır (deger: false ise yazılmaz)
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax } = {}) => {
    const lej = seriler.some((q) => q.ad), W = 320, H = 236 + (lej ? 20 : 0), s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30) - (lej ? 20 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 && Y(t) + 17 < y0 - 12 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) { const lx = 56 + k * 130, ly = H - (not ? 30 : 16); s.add(f.line(lx, ly, lx + 24, ly, q.cls || "plot"), et(f, lx + 30, ly + 4, q.ad, { size: 11, a: "start" })); }
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");
  // ---------- şekil: polinom grafiği ----------
  // fns: [{ fn, cls }]; xet: [[x, yazı]] eksen altı; yet: [[y, yazı]] y ekseni yanı; yatay: [[y, yazı]] kesik yatay doğru;
  // noktalar: [[x, y, yazı]]; aralik: [a, b] x ekseninde kalın çizgiyle gösterilen bölge
  const grafik = (f, fns, { xmin, xmax, ymin, ymax, xet = [], yet = [], yatay = [], noktalar = [], aralik, ad } = {}) => {
    const W = 320, H = 250, s = f.svg(W, H), L = 30, R = W - 18, T = 18, B = H - 26;
    const X = (x) => L + ((x - xmin) / (xmax - xmin)) * (R - L), Y = (y) => B - ((y - ymin) / (ymax - ymin)) * (B - T);
    const y0 = Math.min(B, Math.max(T, Y(0))), x0 = Math.min(R, Math.max(L, X(0)));
    for (let k = Math.ceil(xmin); k <= Math.floor(xmax); k++) if (k) s.add(f.line(X(k), y0 - 3, X(k), y0 + 3, "thin"));
    s.add(f.arrow(L - 6, y0, R + 10, y0, "ln", 7), f.arrow(x0, B + 6, x0, T - 10, "ln", 7), et(f, R + 8, y0 - 8, "x", { size: 11, cls: "mut" }), et(f, x0 + 8, T - 4, "y", { size: 11, cls: "mut", a: "start" }));
    if (aralik) s.add(f.line(X(aralik[0]), y0, X(aralik[1]), y0, "plot"));
    yatay.forEach(([y, t]) => s.add(f.line(L, Y(y), R, Y(y), "dash"), et(f, R, Y(y) - 5, t, { size: 11, cls: "b", a: "end", halo: true })));
    fns.forEach(({ fn, cls }) => { let p = []; const bitir = () => { if (p.length > 1) s.add(f.polyline(p, cls || "plot")); p = []; };
      for (let i = 0; i <= 200; i++) { const x = xmin + ((xmax - xmin) * i) / 200, y = fn(x); if (y >= ymin - 0.02 * (ymax - ymin) && y <= ymax + 0.02 * (ymax - ymin)) p.push([X(x), Y(y)]); else bitir(); } bitir(); });
    xet.forEach(([x, t]) => s.add(et(f, X(x), y0 + 16, t, { size: 11, halo: true })));
    yet.forEach(([y, t]) => s.add(f.line(x0 - 3, Y(y), x0 + 3, Y(y), "ln"), et(f, x0 - 6, Y(y) + 4, t, { size: 11, a: "end", halo: true })));
    noktalar.forEach(([x, y, t, yon]) => s.add(f.dot(X(x), Y(y), 3.5), ...(t ? [et(f, X(x) + (yon || 0) * 8, Y(y) + (yon ? 4 : -9), t, { size: 11, halo: true, a: yon > 0 ? "start" : yon < 0 ? "end" : "middle" })] : [])));
    if (ad) s.add(et(f, R - 4, T + 4, ad, { size: 12, cls: "b", a: "end", halo: true }));
    return s;
  };
  // y aralığını fonksiyonun [xmin, xmax] içindeki değerlerinden seç (pay ile)
  const yAralik = (fns, xmin, xmax, ek = []) => { let lo = Math.min(0, ...ek), hi = Math.max(0, ...ek); fns.forEach((fn) => { for (let i = 0; i <= 200; i++) { const y = fn(xmin + ((xmax - xmin) * i) / 200); lo = Math.min(lo, y); hi = Math.max(hi, y); } }); const p = (hi - lo) * 0.1 || 1; return { ymin: lo - p, ymax: hi + p }; };
  const P3 = (a, r1, r2, r3) => (x) => a * (x - r1) * (x - r2) * (x - r3);
  // sıkıştırma: büyük değerleri k · asinh(y / k) ile küçültür; köklerde eğim ve işaret korunur
  const sikistir = (fn0, xmin, xmax) => { let m = 0; for (let i = 0; i <= 200; i++) m = Math.max(m, Math.abs(fn0(xmin + ((xmax - xmin) * i) / 200))); const k = m / 12 || 1; return (x) => k * Math.asinh(fn0(x) / k); };
  const ciz = (f, fn0, xmin, xmax, o = {}) => { const fn = o.sik ? sikistir(fn0, xmin, xmax) : fn0; return grafik(f, [{ fn }], { xmin, xmax, ...yAralik([fn], xmin, xmax, o.ek || []), ...o }); };
  const Pe = (u) => { const S = u.r1 + u.r2 + u.r3, Q = u.r1 * u.r2 + u.r1 * u.r3 + u.r2 * u.r3, d = Math.sqrt(S * S - 3 * Q); return [(S - d) / 3, (S + d) / 3]; };
  // ifade dilinde yerel uç değerler (baş katsayı 1, kökler r1 < r2 < r3)
  const UC = { S: "r1 + r2 + r3", Q: "r1 * r2 + r1 * r3 + r2 * r3", e1: "(S - sqrt(S * S - 3 * Q)) / 3", e2: "(S + sqrt(S * S - 3 * Q)) / 3", M: "(e1 - r1) * (e1 - r2) * (e1 - r3)", mn: "(e2 - r1) * (e2 - r2) * (e2 - r3)" };
  const kokEt = (f, l) => l.map((r) => [r, f.n(r)]);

  // ---------- 1) kolay ----------
  kalip("mat-12-polinom-katlilik-kolay", "mat-polinom", 12, 1, [
    // 1: değen ve kesen kökten katsayı
    K({ r1: ar(1, 3), g: ar(2, 4), r2: "r1 + g" }, "r1 * r1 + 2 * r1 * r2", ["r1 * r2", "r1 * r1 + r1 * r2", "2 * r1 + r2", "r1 * r1 * r2"], [],
      ["Grafikte baş katsayısı 1 olan üçüncü dereceden P(x) = x³ + bx² + cx + d polinomunun grafiği verilmiştir. Grafik x eksenine bir noktada değip geri dönmekte, bir noktada ise ekseni kesmektedir. Buna göre c kaçtır?", "The graph shows the cubic P(x) = x³ + bx² + cx + d with leading coefficient 1. It touches the x-axis at one point and turns back, and it crosses the axis at another point. What is c?", "Das Schaubild zeigt das Polynom dritten Grades P(x) = x³ + bx² + cx + d mit Leitkoeffizient 1. Es berührt die x-Achse in einem Punkt und kehrt um, in einem anderen schneidet es die Achse. Wie groß ist c?"],
      [["Değme noktası çift kattır: P(x) = (x − {r1})²(x − {r2})", "The touching point is a double root: P(x) = (x − {r1})²(x − {r2})", "Der Berührpunkt ist doppelt: P(x) = (x − {r1})²(x − {r2})"], ["Açılımda x'in katsayısı: {r1}² + 2 · {r1} · {r2} = {y}", "Coefficient of x in the expansion: {r1}² + 2 · {r1} · {r2} = {y}", "Koeffizient von x: {r1}² + 2 · {r1} · {r2} = {y}"]],
      { figure: (u, f) => ciz(f, (x) => (x - u.r1) * (x - u.r1) * (x - u.r2), -1, u.r2 + 1.2, { xet: kokEt(f, [u.r1, u.r2]), ad: "y = P(x)" }) }),
    // 2: yatay doğruyla kesişim sayısı
    K({ r1: ar(-4, -2), r2: ar(-1, 1), r3: ar(2, 4), ...UC, b: v(1, 3), j: ar(1, 3), c: "if(b == 3, round((M + mn) / 2), ceil(M) + j)" }, "b", ["if(b == 3, 1, 3)", "2", "4"], ["M - mn >= 4", "c != 0"],
      ["Grafikte P(x) = (x − {r1})(x − {r2})(x − {r3}) polinomunun grafiği ve y = {c} doğrusu verilmiştir. P(x) = {c} denkleminin kaç farklı reel kökü vardır?", "The graph shows P(x) = (x − {r1})(x − {r2})(x − {r3}) and the line y = {c}. How many different real roots does the equation P(x) = {c} have?", "Das Schaubild zeigt P(x) = (x − {r1})(x − {r2})(x − {r3}) und die Gerade y = {c}. Wie viele verschiedene reelle Lösungen hat P(x) = {c}?"],
      [["Denklemin kökleri, eğrinin y = {c} doğrusunu kestiği noktaların apsisleridir.", "The roots are the x-coordinates where the curve meets the line y = {c}.", "Die Lösungen sind die x-Werte der Schnittpunkte mit y = {c}."], ["Kesişim sayısı: {y}", "Number of intersections: {y}", "Anzahl der Schnittpunkte: {y}"]],
      { figure: (u, f) => { const fn = P3(1, u.r1, u.r2, u.r3); return ciz(f, fn, u.r1 - 1, u.r3 + 1, { yatay: [[u.c, "y = " + f.n(u.c)]], ek: [u.c], xet: kokEt(f, [u.r1, u.r2, u.r3]).filter((q) => q[0] !== 0) }); } }),
    // 3: P(x) ≥ 0 olan tam sayılar
    K({ r1: ar(-5, -2), g1: ar(2, 4), g2: ar(2, 4), r2: "r1 + g1", r3: "r2 + g2", l: ar(1, 3), rr: ar(1, 3), L: "r1 - l", R: "r3 + rr" }, "(r2 - r1 + 1) + (R - r3 + 1)", ["(r2 - r1 - 1) + (R - r3)", "R - L + 1", "r2 - r1 + 1", "(r1 - L) + (r3 - r2 - 1)"], [],
      ["Grafikte baş katsayısı pozitif olan üçüncü dereceden P(x) polinomunun grafiği verilmiştir. {L} ≤ x ≤ {R} aralığında P(x) ≥ 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The graph shows a cubic P(x) with positive leading coefficient. How many integers x with {L} ≤ x ≤ {R} satisfy P(x) ≥ 0?", "Das Schaubild zeigt ein Polynom dritten Grades P(x) mit positivem Leitkoeffizienten. Wie viele ganze Zahlen x mit {L} ≤ x ≤ {R} erfüllen P(x) ≥ 0?"],
      [["Grafik x ekseninin üstünde ya da üzerinde: [{r1}, {r2}] ve [{r3}, {R}]", "The curve is on or above the x-axis on [{r1}, {r2}] and [{r3}, {R}]", "Die Kurve liegt auf oder über der x-Achse auf [{r1}, {r2}] und [{r3}, {R}]"], "({r2} − {r1} + 1) + ({R} − {r3} + 1) = {y}"],
      { figure: (u, f) => ciz(f, P3(1, u.r1, u.r2, u.r3), u.L - 0.5, u.R + 0.5, { sik: 0.5, xet: kokEt(f, [u.r1, u.r2, u.r3, u.L, u.R]).filter((q) => q[0] !== 0), aralik: [u.L, u.R] }) }),
    // 4: dördüncü derece, y-kesişiminden baş katsayı
    K({ r1: ar(-2, -1), r3: ar(2, 3), r4: "r3 + 1", a: v(1, 2, 3), c: "a * r1 * 1 * r3 * r4" }, "a", ["abs(c)", "a + 1", "abs(r1 * r3 * r4)", "a + 2"], [],
      ["Grafikte dördüncü dereceden bir P(x) polinomunun grafiği verilmiştir. Grafik x eksenini yalnız işaretli dört noktada kesmekte, y eksenini {c} noktasında kesmektedir. P(x)'in baş katsayısı kaçtır?", "The graph shows a quartic P(x). It crosses the x-axis only at the four marked points and meets the y-axis at {c}. What is the leading coefficient of P(x)?", "Das Schaubild zeigt ein Polynom vierten Grades P(x). Es schneidet die x-Achse nur in den vier markierten Punkten und die y-Achse bei {c}. Wie groß ist der Leitkoeffizient von P(x)?"],
      [["P(x) = a(x − {r1})(x − 1)(x − {r3})(x − {r4})", "P(x) = a(x − {r1})(x − 1)(x − {r3})(x − {r4})", "P(x) = a(x − {r1})(x − 1)(x − {r3})(x − {r4})"], ["P(0) = a · {=r1*r3*r4} = {c}; a = {y}", "P(0) = a · {=r1*r3*r4} = {c}; a = {y}", "P(0) = a · {=r1*r3*r4} = {c}; a = {y}"]],
      { figure: (u, f) => { const fn = (x) => u.a * (x - u.r1) * (x - 1) * (x - u.r3) * (x - u.r4); return ciz(f, fn, u.r1 - 0.6, u.r4 + 0.5, { xet: kokEt(f, [u.r1, 1, u.r3, u.r4]), yet: [[u.c, f.n(u.c)]], ek: [u.c] }); } }),
    // 5: değen ve kesen noktalardan en küçük derece
    K({ t: v(1, 2), k: v(1, 2, 3) }, "2 * t + k", ["t + k", "2 * t + 2 * k", "2 * t + k + 1"], [],
      ["Grafikte bir polinom fonksiyonunun grafiği verilmiştir. Grafik x eksenine yalnız işaretli noktalarda değmekte ya da onu kesmektedir. Bu polinomun derecesi en az kaçtır?", "The graph shows a polynomial function. It touches or crosses the x-axis only at the marked points. What is the smallest possible degree of this polynomial?", "Das Schaubild zeigt eine Polynomfunktion. Sie berührt oder schneidet die x-Achse nur in den markierten Punkten. Welchen Grad hat das Polynom mindestens?"],
      [["Değip geri dönen her kök en az 2 katlı, kesen her kök en az 1 katlıdır.", "Each root where the curve touches and turns back has multiplicity at least 2; each crossing root at least 1.", "Jede Berührnullstelle ist mindestens doppelt, jede Schnittnullstelle mindestens einfach."], ["2 · {t} + {k} = {y}", "2 · {t} + {k} = {y}", "2 · {t} + {k} = {y}"]],
      { figure: (u, f) => { const deg = [-3, 3].slice(0, u.t), kes = [-1, 1, 4.5].slice(0, u.k), fn = (x) => 0.25 * deg.reduce((p, r) => p * (x - r) * (x - r), 1) * kes.reduce((p, r) => p * (x - r), 1); const sc = sikistir(fn, -4.5, 5.5); return grafik(f, [{ fn: sc }], { xmin: -4.5, xmax: 5.5, ...yAralik([sc], -4.5, 5.5), noktalar: [...deg, ...kes].map((r) => [r, 0]) }); } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-polinom-katlilik-orta", "mat-polinom", 12, 2, [
    // 1: P(x) < 0 olan tam sayılar; değme noktası dahil değildir
    K({ a1: ar(-3, 0), g: ar(3, 5), b1: "a1 + g", l: ar(2, 4), rr: ar(1, 3), L: "a1 - l", R: "b1 + rr" }, "b1 - L - 1", ["b1 - L", "b1 - L + 1", "R - b1", "b1 - L - 2"], ["a1 != 0", "b1 != 0"],
      ["Grafikte P(x) = (x − {a1})²(x − {b1}) polinomunun grafiği verilmiştir. {L} ≤ x ≤ {R} aralığında P(x) < 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The graph shows P(x) = (x − {a1})²(x − {b1}). How many integers x with {L} ≤ x ≤ {R} satisfy P(x) < 0?", "Das Schaubild zeigt P(x) = (x − {a1})²(x − {b1}). Wie viele ganze Zahlen x mit {L} ≤ x ≤ {R} erfüllen P(x) < 0?"],
      [["x < {b1} iken P(x) ≤ 0; x = {a1} noktasında P(x) = 0 olduğu için bu sayı çıkar.", "For x < {b1}, P(x) ≤ 0; at x = {a1}, P(x) = 0, so that number is left out.", "Für x < {b1} ist P(x) ≤ 0; bei x = {a1} ist P(x) = 0, diese Zahl fällt weg."], ["{L}, …, {=b1-1}: {=b1-L} tam sayı; bir eksik: {y}", "{L}, …, {=b1-1}: {=b1-L} integers; one fewer: {y}", "{L}, …, {=b1-1}: {=b1-L} ganze Zahlen; eine weniger: {y}"]],
      { figure: (u, f) => ciz(f, (x) => (x - u.a1) * (x - u.a1) * (x - u.b1), u.L - 0.4, u.R + 0.4, { sik: 0.5, xet: kokEt(f, [u.a1, u.b1, u.L, u.R]).filter((q) => q[0] !== 0), aralik: [u.L, u.R] }) }),
    // 2: tam iki kök için m değerleri
    K({ kp: v(1, 2), d: ar(1, 6), c3: "3 * kp * kp", hi: "d + 2 * kp * kp * kp", lo: "d - 2 * kp * kp * kp" }, "2 * d", ["hi", "4 * kp * kp * kp", "2 * d + 1", "2 * hi"], [],
      ["Grafikte P(x) = x³ − {c3}x + {d} polinomunun grafiği verilmiştir; grafiğin yerel en büyük ve yerel en küçük noktalarının ordinatları işaretlidir. P(x) = m denkleminin tam iki farklı reel kökü olması için m'nin alabileceği değerlerin toplamı kaçtır?", "The graph shows P(x) = x³ − {c3}x + {d}; the y-values of its local maximum and local minimum are marked. What is the sum of the values of m for which P(x) = m has exactly two different real roots?", "Das Schaubild zeigt P(x) = x³ − {c3}x + {d}; die y-Werte des lokalen Hoch- und Tiefpunkts sind markiert. Wie groß ist die Summe der Werte m, für die P(x) = m genau zwei verschiedene reelle Lösungen hat?"],
      [["Yatay doğru eğriye bir uç noktada değerse iki kesişim olur: m = {hi} ya da m = {lo}", "A horizontal line meets the curve twice when it touches an extreme point: m = {hi} or m = {lo}", "Eine waagerechte Gerade trifft die Kurve zweimal, wenn sie einen Extrempunkt berührt: m = {hi} oder m = {lo}"], "{hi} + ({lo}) = {y}"],
      { figure: (u, f) => { const fn = (x) => x * x * x - u.c3 * x + u.d; return ciz(f, fn, -2.2 * u.kp, 2.2 * u.kp, { yatay: [[u.hi, f.n(u.hi)], [u.lo, f.n(u.lo)]], noktalar: [[-u.kp, u.hi], [u.kp, u.lo]], xet: [[-u.kp, f.n(-u.kp)], [u.kp, f.n(u.kp)]] }); } }),
    // 3: bir çarpan daha eklenince eşitsizlik
    K({ r1: ar(-4, -2), g1: ar(2, 3), g2: ar(2, 3), g3: ar(2, 3), r2: "r1 + g1", r3: "r2 + g2", c: "r3 + g3", l: ar(1, 2), rr: ar(1, 2), L: "r1 - l", R: "c + rr" }, "(r1 - L + 1) + (r3 - r2 + 1) + (R - c + 1)", ["(r2 - r1 + 1) + (c - r3 + 1)", "R - L + 1", "(r1 - L + 1) + (r3 - r2 + 1)", "(r1 - L) + (r3 - r2 - 1) + (R - c)"], [],
      ["Grafikte baş katsayısı pozitif olan üçüncü dereceden P(x) polinomunun grafiği verilmiştir. {L} ≤ x ≤ {R} aralığında (x − {c}) · P(x) ≥ 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The graph shows a cubic P(x) with positive leading coefficient. How many integers x with {L} ≤ x ≤ {R} satisfy (x − {c}) · P(x) ≥ 0?", "Das Schaubild zeigt ein Polynom dritten Grades P(x) mit positivem Leitkoeffizienten. Wie viele ganze Zahlen x mit {L} ≤ x ≤ {R} erfüllen (x − {c}) · P(x) ≥ 0?"],
      [["Kökler {r1}, {r2}, {r3}, {c}; çarpım en sağda pozitiftir ve her kökte işaret değiştirir.", "The roots are {r1}, {r2}, {r3}, {c}; the product is positive on the far right and changes sign at each root.", "Die Nullstellen sind {r1}, {r2}, {r3}, {c}; das Produkt ist ganz rechts positiv und wechselt an jeder Nullstelle das Vorzeichen."], ["x ≤ {r1}, {r2} ≤ x ≤ {r3}, x ≥ {c}: {=r1-L+1} + {=r3-r2+1} + {=R-c+1} = {y}", "x ≤ {r1}, {r2} ≤ x ≤ {r3}, x ≥ {c}: {=r1-L+1} + {=r3-r2+1} + {=R-c+1} = {y}", "x ≤ {r1}, {r2} ≤ x ≤ {r3}, x ≥ {c}: {=r1-L+1} + {=r3-r2+1} + {=R-c+1} = {y}"]],
      { figure: (u, f) => ciz(f, P3(1, u.r1, u.r2, u.r3), u.L - 0.4, u.R + 0.4, { sik: 0.5, xet: kokEt(f, [u.r1, u.r2, u.r3, u.c]).filter((q) => q[0] !== 0), noktalar: [[u.c, 0, "x = " + f.n(u.c), 0]] }) }),
    // 4: y-kesişiminden üçüncü kök
    K({ r1: ar(-4, -1), r2: ar(1, 3), r3: ar(2, 6), c: "0 - r1 * r2 * r3" }, "r3", ["abs(c)", "abs(r1 * r2)", "r2 + 1", "abs(c / r1)"], ["r3 != r2"],
      ["Grafikte baş katsayısı 1 olan üçüncü dereceden P(x) polinomunun grafiği verilmiştir. İki kök ve y eksenini kestiği nokta işaretlidir. Üçüncü kök kaçtır?", "The graph shows a cubic P(x) with leading coefficient 1. Two roots and the point where it meets the y-axis are marked. What is the third root?", "Das Schaubild zeigt ein Polynom dritten Grades P(x) mit Leitkoeffizient 1. Zwei Nullstellen und der Schnittpunkt mit der y-Achse sind markiert. Wie lautet die dritte Nullstelle?"],
      [["P(x) = (x − {r1})(x − {r2})(x − t); P(0) = −({r1}) · {r2} · t = {c}", "P(x) = (x − {r1})(x − {r2})(x − t); P(0) = −({r1}) · {r2} · t = {c}", "P(x) = (x − {r1})(x − {r2})(x − t); P(0) = −({r1}) · {r2} · t = {c}"], "t = {c} / {=0-r1*r2} = {y}"],
      { figure: (u, f) => ciz(f, P3(1, u.r1, u.r2, u.r3), u.r1 - 0.8, Math.max(u.r2, u.r3) + 0.8, { xet: [[u.r1, f.n(u.r1)], [u.r2, f.n(u.r2)], [u.r3, "?"]], yet: [[u.c, f.n(u.c)]], ek: [u.c] }) }),
    // 5: üç farklı reel kök için c'nin tam sayı değerleri
    K({ kp: v(1, 2, 3), c3: "3 * kp * kp", h: "2 * kp * kp * kp" }, "4 * kp * kp * kp - 1", ["4 * kp * kp * kp + 1", "2 * kp * kp * kp", "4 * kp * kp * kp"], [],
      ["Grafikte y = x³ − {c3}x eğrisi verilmiştir; yerel en büyük ve yerel en küçük değerleri {h} ve −{h} olarak işaretlidir. x³ − {c3}x + c = 0 denkleminin üç farklı reel kökünün olması için c'nin alabileceği kaç tam sayı değeri vardır?", "The graph shows the curve y = x³ − {c3}x; its local maximum and minimum values are marked as {h} and −{h}. For how many integer values of c does x³ − {c3}x + c = 0 have three different real roots?", "Das Schaubild zeigt die Kurve y = x³ − {c3}x; ihr lokales Maximum und Minimum sind als {h} und −{h} markiert. Für wie viele ganze Zahlen c hat x³ − {c3}x + c = 0 drei verschiedene reelle Lösungen?"],
      [["Denklem x³ − {c3}x = −c biçimindedir: y = −c doğrusu eğriyi üç kez kesmeli.", "The equation is x³ − {c3}x = −c: the line y = −c must meet the curve three times.", "Die Gleichung lautet x³ − {c3}x = −c: Die Gerade y = −c muss die Kurve dreimal schneiden."], ["−{h} < −c < {h}; c = −{=h-1}, …, {=h-1}: {y} değer", "−{h} < −c < {h}; c = −{=h-1}, …, {=h-1}: {y} values", "−{h} < −c < {h}; c = −{=h-1}, …, {=h-1}: {y} Werte"]],
      { figure: (u, f) => ciz(f, (x) => x * x * x - u.c3 * x, -2.2 * u.kp, 2.2 * u.kp, { yatay: [[u.h, f.n(u.h)], [-u.h, "−" + f.n(u.h)]], noktalar: [[-u.kp, u.h], [u.kp, -u.h]] }) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-polinom-katlilik-zor", "mat-polinom", 12, 3, [
    // 1: eğri ile doğrunun kesişimleri, ordinatlar toplamı
    K({ a1: ar(-3, -1), g1: ar(2, 3), g2: ar(2, 3), a2: "a1 + g1", a3: "a2 + g2", m: v(1, 2, 3), n: ar(1, 5) }, "m * (a1 + a2 + a3) + 3 * n", ["a1 + a2 + a3", "3 * n", "m * (a1 + a2 + a3)", "m * (a1 + a2 + a3) + n"], ["a2 != 0"],
      ["Grafikte P(x) = (x − {a1})(x − {a2})(x − {a3}) + {m}x + {n} polinomunun ve d: y = {m}x + {n} doğrusunun grafikleri verilmiştir. Eğri ile doğrunun kesişim noktalarının ordinatları toplamı kaçtır?", "The graph shows P(x) = (x − {a1})(x − {a2})(x − {a3}) + {m}x + {n} and the line d: y = {m}x + {n}. What is the sum of the y-coordinates of the points where the curve meets the line?", "Das Schaubild zeigt P(x) = (x − {a1})(x − {a2})(x − {a3}) + {m}x + {n} und die Gerade d: y = {m}x + {n}. Wie groß ist die Summe der y-Werte der Schnittpunkte von Kurve und Gerade?"],
      [["P(x) = {m}x + {n} ⇔ (x − {a1})(x − {a2})(x − {a3}) = 0: x = {a1}, {a2}, {a3}", "P(x) = {m}x + {n} ⇔ (x − {a1})(x − {a2})(x − {a3}) = 0: x = {a1}, {a2}, {a3}", "P(x) = {m}x + {n} ⇔ (x − {a1})(x − {a2})(x − {a3}) = 0: x = {a1}, {a2}, {a3}"], ["Ordinatlar doğru üzerindedir: {m} · ({a1} + {a2} + {a3}) + 3 · {n} = {y}", "The y-values lie on the line: {m} · ({a1} + {a2} + {a3}) + 3 · {n} = {y}", "Die y-Werte liegen auf der Geraden: {m} · ({a1} + {a2} + {a3}) + 3 · {n} = {y}"]],
      { figure: (u, f) => { const d = (x) => u.m * x + u.n, P = (x) => (x - u.a1) * (x - u.a2) * (x - u.a3) + d(x), lo = u.a1 - 0.9, hi = u.a3 + 0.9; return grafik(f, [{ fn: d, cls: "dash" }, { fn: P }], { xmin: lo, xmax: hi, ...yAralik([d, P], lo, hi), noktalar: [u.a1, u.a2, u.a3].map((x) => [x, d(x)]), ad: dil(f, "kesik çizgi: d", "dashed line: d", "gestrichelt: d") }); } }),
    // 2: çift fonksiyon olan dördüncü derece
    K({ p: ar(2, 3), g: ar(1, 2), q: "p + g", a: v(1, 2, 3), c: "a * p * p * q * q" }, "a * (1 - p * p) * (1 - q * q)", ["c", "a * (p * p - 1)", "a * (1 - p * p) * (1 - q * q) + c", "(1 - p * p) * (1 - q * q)"], [],
      ["Grafikte y eksenine göre simetrik, dördüncü dereceden bir P(x) polinomunun grafiği verilmiştir. Grafik x eksenini yalnız ±{p} ve ±{q} noktalarında kesmekte, y eksenini {c} noktasında kesmektedir. P(1) kaçtır?", "The graph shows a quartic P(x) that is symmetric about the y-axis. It crosses the x-axis only at ±{p} and ±{q} and meets the y-axis at {c}. What is P(1)?", "Das Schaubild zeigt ein zur y-Achse symmetrisches Polynom vierten Grades P(x). Es schneidet die x-Achse nur bei ±{p} und ±{q} und die y-Achse bei {c}. Wie groß ist P(1)?"],
      [["P(x) = a(x² − {=p*p})(x² − {=q*q}); P(0) = a · {=p*p*q*q} = {c}, a = {a}", "P(x) = a(x² − {=p*p})(x² − {=q*q}); P(0) = a · {=p*p*q*q} = {c}, a = {a}", "P(x) = a(x² − {=p*p})(x² − {=q*q}); P(0) = a · {=p*p*q*q} = {c}, a = {a}"], "P(1) = {a} · ({=1-p*p}) · ({=1-q*q}) = {y}"],
      { figure: (u, f) => { const fn = (x) => u.a * (x * x - u.p * u.p) * (x * x - u.q * u.q), sc = sikistir(fn, -u.q - 0.8, u.q + 0.8); return grafik(f, [{ fn: sc }], { xmin: -u.q - 0.8, xmax: u.q + 0.8, ...yAralik([sc], -u.q - 0.8, u.q + 0.8), xet: [[-u.q, "−" + u.q], [-u.p, "−" + u.p], [u.p, f.n(u.p)], [u.q, f.n(u.q)]], yet: [[sc(0), f.n(u.c)]] }); } }),
    // 3: rasyonel eşitsizlikte tam sayı çözümler
    K({ a1: ar(-4, -1), g1: ar(2, 4), g2: ar(2, 4), c: "a1 + g1", b1: "c + g2", l: ar(1, 3), rr: ar(1, 3), L: "a1 - l", R: "b1 + rr" }, "(c - a1) + (R - b1 + 1)", ["(c - a1 + 1) + (R - b1 + 1)", "R - L", "(b1 - c) + (a1 - L)", "(c - a1) + (R - b1)"], ["c != 0"],
      ["{L} ≤ x ≤ {R} aralığında (x − {a1})(x − {b1}) / (x − {c}) ≥ 0 eşitsizliğini sağlayan kaç tam sayı vardır? Şekilde y = (x − {a1})(x − {b1}) / (x − {c}) fonksiyonunun grafiği verilmiştir.", "How many integers x with {L} ≤ x ≤ {R} satisfy (x − {a1})(x − {b1}) / (x − {c}) ≥ 0? The figure shows the graph of y = (x − {a1})(x − {b1}) / (x − {c}).", "Wie viele ganze Zahlen x mit {L} ≤ x ≤ {R} erfüllen (x − {a1})(x − {b1}) / (x − {c}) ≥ 0? Die Abbildung zeigt das Schaubild von y = (x − {a1})(x − {b1}) / (x − {c})."],
      [["Pay {a1} ve {b1} noktalarında sıfır, payda {c} noktasında sıfırdır; x = {c} tanımsızdır.", "The numerator is zero at {a1} and {b1}, the denominator at {c}; x = {c} is not in the domain.", "Der Zähler ist null bei {a1} und {b1}, der Nenner bei {c}; x = {c} ist nicht definiert."], ["Çözüm: {a1} ≤ x < {c} ya da x ≥ {b1}; {=c-a1} + {=R-b1+1} = {y}", "Solution: {a1} ≤ x < {c} or x ≥ {b1}; {=c-a1} + {=R-b1+1} = {y}", "Lösung: {a1} ≤ x < {c} oder x ≥ {b1}; {=c-a1} + {=R-b1+1} = {y}"]],
      { figure: (u, f) => { const fn = (x) => ((x - u.a1) * (x - u.b1)) / (x - u.c), lo = u.L - 0.4, hi = u.R + 0.4; return grafik(f, [{ fn }], { xmin: lo, xmax: hi, ymin: -8, ymax: 8, xet: kokEt(f, [u.a1, u.b1, u.L, u.R]).filter((q) => q[0] !== 0), aralik: [u.L, u.R], noktalar: [[u.c, 0, "x = " + f.n(u.c), 0]] }); } }),
    // 4: |P(x)| = m denkleminin kök sayısı
    K({ r1: ar(-4, -2), r2: ar(-1, 1), r3: ar(2, 4), ...UC, az: "min(M, 0 - mn)", cok: "max(M, 0 - mn)", b: v(1, 2, 3), m: "if(b == 1, round(az / 2), if(b == 2, round((az + cok) / 2), ceil(cok) + 1))" }, "if(b == 1, 6, if(b == 2, 4, 2))", ["if(b == 1, 4, 6)", "3", "if(b == 3, 4, 2)"], ["cok - az >= 3", "az >= 3", "m > 0", "if(b == 1, if(m < az, 1, 0), 1) == 1", "if(b == 2, if(m > az, if(m < cok, 1, 0), 0), 1) == 1"],
      ["Grafikte P(x) = (x − {r1})(x − {r2})(x − {r3}) polinomunun grafiği ile y = {m} ve y = −{m} doğruları verilmiştir. |P(x)| = {m} denkleminin kaç farklı reel kökü vardır?", "The graph shows P(x) = (x − {r1})(x − {r2})(x − {r3}) and the lines y = {m} and y = −{m}. How many different real roots does |P(x)| = {m} have?", "Das Schaubild zeigt P(x) = (x − {r1})(x − {r2})(x − {r3}) und die Geraden y = {m} und y = −{m}. Wie viele verschiedene reelle Lösungen hat |P(x)| = {m}?"],
      [["|P(x)| = {m} ⇔ P(x) = {m} ya da P(x) = −{m}", "|P(x)| = {m} ⇔ P(x) = {m} or P(x) = −{m}", "|P(x)| = {m} ⇔ P(x) = {m} oder P(x) = −{m}"], ["İki doğrunun eğriyi kestiği noktalar sayılır: {y}", "Count where the two lines meet the curve: {y}", "Schnittpunkte beider Geraden zählen: {y}"]],
      { figure: (u, f) => ciz(f, P3(1, u.r1, u.r2, u.r3), u.r1 - 0.8, u.r3 + 0.8, { yatay: [[u.m, "y = " + f.n(u.m)], [-u.m, "y = −" + f.n(u.m)]], ek: [u.m + 1, -u.m - 1], xet: kokEt(f, [u.r1, u.r2, u.r3]).filter((q) => q[0] !== 0) }) }),
    // 5: orijinden geçen, bir noktada değen üçüncü derece
    K({ r: ar(3, 5), a: v(1, 2, 3), d: "a * (1 - r) * (1 - r)" }, "4 * a * (r + 2)", ["a * (r + 2)", "4 * (r + 2)", "2 * a * (r + 2)", "d * (r + 2)"], [],
      ["Grafikte üçüncü dereceden bir P(x) polinomunun grafiği verilmiştir. Grafik orijinden geçmekte, x eksenine x = {r} noktasında değip geri dönmektedir ve (1, {d}) noktasından geçmektedir. P({=r+2}) kaçtır?", "The graph shows a cubic P(x). It passes through the origin, touches the x-axis at x = {r} and turns back, and passes through (1, {d}). What is P({=r+2})?", "Das Schaubild zeigt ein Polynom dritten Grades P(x). Es geht durch den Ursprung, berührt die x-Achse bei x = {r} und geht durch (1, {d}). Wie groß ist P({=r+2})?"],
      [["P(x) = a · x · (x − {r})²; P(1) = a · {=(1-r)*(1-r)} = {d}, a = {a}", "P(x) = a · x · (x − {r})²; P(1) = a · {=(1-r)*(1-r)} = {d}, a = {a}", "P(x) = a · x · (x − {r})²; P(1) = a · {=(1-r)*(1-r)} = {d}, a = {a}"], "P({=r+2}) = {a} · {=r+2} · 2² = {y}"],
      { figure: (u, f) => ciz(f, (x) => u.a * x * (x - u.r) * (x - u.r), -0.8, u.r + 1.3, { xet: [[u.r, f.n(u.r)]], noktalar: [[1, u.d, "(1, " + f.n(u.d) + ")", -1]] }) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-polinom-katlilik", "mat-polinom", 12, 2, [
    // 1: değen kök, kesen kök ve y-kesişimi
    { vars: { r1: ar(-3, -1), r2: ar(2, 4), a: v(1, 2), c: "0 - a * r1 * r1 * r2", l: ar(1, 2), L: "r1 - l" }, where: [],
      text: ["Grafikte üçüncü dereceden bir P(x) polinomunun grafiği verilmiştir. Grafik x eksenine x = {r1} noktasında değip geri dönmekte, x = {r2} noktasında ekseni kesmekte ve y eksenini {c} noktasında kesmektedir.", "The graph shows a cubic P(x). It touches the x-axis at x = {r1} and turns back, crosses the axis at x = {r2} and meets the y-axis at {c}.", "Das Schaubild zeigt ein Polynom dritten Grades P(x). Es berührt die x-Achse bei x = {r1}, schneidet sie bei x = {r2} und trifft die y-Achse bei {c}."],
      figure: (u, f) => ciz(f, (x) => u.a * (x - u.r1) * (x - u.r1) * (x - u.r2), u.L - 0.4, u.r2 + 1, { xet: kokEt(f, [u.r1, u.r2]), yet: [[u.c, f.n(u.c)]], ek: [u.c] }),
      parts: [M(["", "", ""], "a", 0, ["P(x)'in baş katsayısı kaçtır?", "What is the leading coefficient of P(x)?", "Wie groß ist der Leitkoeffizient von P(x)?"], ["P(x) = a(x − {r1})²(x − {r2}); P(0) = a · {=r1*r1} · ({=0-r2}) = {c}; a = {a}", "P(x) = a(x − {r1})²(x − {r2}); P(0) = a · {=r1*r1} · ({=0-r2}) = {c}; a = {a}", "P(x) = a(x − {r1})²(x − {r2}); P(0) = a · {=r1*r1} · ({=0-r2}) = {c}; a = {a}"]),
        M(["", "", ""], "a * (1 - r1) * (1 - r1) * (1 - r2)", 0, ["P(1) kaçtır?", "What is P(1)?", "Wie groß ist P(1)?"], ["{a} · ({=1-r1})² · ({=1-r2}) = {=a*(1-r1)*(1-r1)*(1-r2)}", "{a} · ({=1-r1})² · ({=1-r2}) = {=a*(1-r1)*(1-r1)*(1-r2)}", "{a} · ({=1-r1})² · ({=1-r2}) = {=a*(1-r1)*(1-r1)*(1-r2)}"]),
        M(["", "", ""], "r2 - L - 1", 0, ["{L} ≤ x ≤ {r2} aralığında P(x) < 0 olan kaç tam sayı vardır?", "How many integers x with {L} ≤ x ≤ {r2} have P(x) < 0?", "Wie viele ganze Zahlen x mit {L} ≤ x ≤ {r2} haben P(x) < 0?"], ["{L}, …, {=r2-1} arasında {=r2-L} tam sayı; x = {r1} çıkar: {=r2-L-1}", "{=r2-L} integers from {L} to {=r2-1}; leave out x = {r1}: {=r2-L-1}", "{=r2-L} ganze Zahlen von {L} bis {=r2-1}; x = {r1} fällt weg: {=r2-L-1}"])] },
    // 2: x³ − 3k²x ailesi
    { vars: { kp: v(1, 2), c3: "3 * kp * kp", d: ar(-3, 3) }, where: ["d != 0"],
      text: ["Grafikte P(x) = x³ − {c3}x + {d} polinomunun grafiği verilmiştir. Grafiğin yerel en büyük noktası x = −{kp}, yerel en küçük noktası x = {kp} apsislidir.", "The graph shows P(x) = x³ − {c3}x + {d}. Its local maximum is at x = −{kp} and its local minimum at x = {kp}.", "Das Schaubild zeigt P(x) = x³ − {c3}x + {d}. Der lokale Hochpunkt liegt bei x = −{kp}, der Tiefpunkt bei x = {kp}."],
      figure: (u, f) => ciz(f, (x) => x * x * x - u.c3 * x + u.d, -2.2 * u.kp, 2.2 * u.kp, { noktalar: [[-u.kp, u.d + 2 * u.kp ** 3], [u.kp, u.d - 2 * u.kp ** 3]], xet: [[-u.kp, "−" + u.kp], [u.kp, f.n(u.kp)]] }),
      parts: [M(["", "", ""], "d + 2 * kp * kp * kp", 0, ["Yerel en büyük değer kaçtır?", "What is the local maximum value?", "Wie groß ist das lokale Maximum?"], ["P(−{kp}) = −{=kp*kp*kp} + {=c3*kp} + {d} = {=d+2*kp*kp*kp}", "P(−{kp}) = −{=kp*kp*kp} + {=c3*kp} + {d} = {=d+2*kp*kp*kp}", "P(−{kp}) = −{=kp*kp*kp} + {=c3*kp} + {d} = {=d+2*kp*kp*kp}"]),
        M(["", "", ""], "d - 2 * kp * kp * kp", 0, ["Yerel en küçük değer kaçtır?", "What is the local minimum value?", "Wie groß ist das lokale Minimum?"], ["P({kp}) = {=kp*kp*kp} − {=c3*kp} + {d} = {=d-2*kp*kp*kp}", "P({kp}) = {=kp*kp*kp} − {=c3*kp} + {d} = {=d-2*kp*kp*kp}", "P({kp}) = {=kp*kp*kp} − {=c3*kp} + {d} = {=d-2*kp*kp*kp}"]),
        M(["", "", ""], "4 * kp * kp * kp - 1", 0, ["P(x) = m denkleminin üç farklı reel kökü olması için m'nin alabileceği kaç tam sayı değeri vardır?", "For how many integers m does P(x) = m have three different real roots?", "Für wie viele ganze Zahlen m hat P(x) = m drei verschiedene reelle Lösungen?"], ["{=d-2*kp*kp*kp} < m < {=d+2*kp*kp*kp}: {=4*kp*kp*kp-1} tam sayı", "{=d-2*kp*kp*kp} < m < {=d+2*kp*kp*kp}: {=4*kp*kp*kp-1} integers", "{=d-2*kp*kp*kp} < m < {=d+2*kp*kp*kp}: {=4*kp*kp*kp-1} ganze Zahlen"])] },
    // 3: eğri ve doğrunun kesişimi
    { vars: { a1: ar(-3, -1), g1: ar(1, 3), g2: ar(2, 3), a2: "a1 + g1", a3: "a2 + g2", m: v(-2, -1, 1, 2), n: ar(1, 6) }, where: [],
      text: ["Grafikte P(x) = (x − {a1})(x − {a2})(x − {a3}) + {m}x + {n} polinomunun ve d: y = {m}x + {n} doğrusunun grafikleri verilmiştir.", "The graph shows P(x) = (x − {a1})(x − {a2})(x − {a3}) + {m}x + {n} and the line d: y = {m}x + {n}.", "Das Schaubild zeigt P(x) = (x − {a1})(x − {a2})(x − {a3}) + {m}x + {n} und die Gerade d: y = {m}x + {n}."],
      figure: (u, f) => { const d = (x) => u.m * x + u.n, P = (x) => (x - u.a1) * (x - u.a2) * (x - u.a3) + d(x), lo = u.a1 - 0.9, hi = u.a3 + 0.9; return grafik(f, [{ fn: d, cls: "dash" }, { fn: P }], { xmin: lo, xmax: hi, ...yAralik([d, P], lo, hi), noktalar: [u.a1, u.a2, u.a3].map((x) => [x, d(x)]), ad: dil(f, "kesik çizgi: d", "dashed line: d", "gestrichelt: d") }); },
      parts: [M(["", "", ""], "a3", 0, ["Kesişim noktalarından apsisi en büyük olanın apsisi kaçtır?", "What is the largest x-coordinate among the intersection points?", "Welcher ist der größte x-Wert der Schnittpunkte?"], ["(x − {a1})(x − {a2})(x − {a3}) = 0: en büyük kök {a3}", "(x − {a1})(x − {a2})(x − {a3}) = 0: largest root {a3}", "(x − {a1})(x − {a2})(x − {a3}) = 0: größte Lösung {a3}"]),
        M(["", "", ""], "m * a3 + n", 0, ["Bu noktanın ordinatı kaçtır?", "What is the y-coordinate of this point?", "Welchen y-Wert hat dieser Punkt?"], ["{m} · {a3} + {n} = {=m*a3+n}", "{m} · {a3} + {n} = {=m*a3+n}", "{m} · {a3} + {n} = {=m*a3+n}"]),
        M(["", "", ""], "m * (a1 + a2 + a3) + 3 * n", 0, ["Üç kesişim noktasının ordinatları toplamı kaçtır?", "What is the sum of the y-coordinates of the three intersection points?", "Wie groß ist die Summe der y-Werte der drei Schnittpunkte?"], ["{m} · ({a1} + {a2} + {a3}) + 3 · {n} = {=m*(a1+a2+a3)+3*n}", "{m} · ({a1} + {a2} + {a3}) + 3 · {n} = {=m*(a1+a2+a3)+3*n}", "{m} · ({a1} + {a2} + {a3}) + 3 · {n} = {=m*(a1+a2+a3)+3*n}"])] },
    // 4: rasyonel eşitsizlik
    { vars: { a1: ar(-4, -1), g1: ar(2, 4), g2: ar(2, 4), c: "a1 + g1", b1: "c + g2", rr: ar(1, 3), R: "b1 + rr" }, where: ["c != 0"],
      text: ["Şekilde y = (x − {a1})(x − {b1}) / (x − {c}) fonksiyonunun grafiği verilmiştir. (x − {a1})(x − {b1}) / (x − {c}) ≥ 0 eşitsizliği inceleniyor.", "The figure shows the graph of y = (x − {a1})(x − {b1}) / (x − {c}). The inequality (x − {a1})(x − {b1}) / (x − {c}) ≥ 0 is studied.", "Die Abbildung zeigt das Schaubild von y = (x − {a1})(x − {b1}) / (x − {c}). Untersucht wird die Ungleichung (x − {a1})(x − {b1}) / (x − {c}) ≥ 0."],
      figure: (u, f) => grafik(f, [{ fn: (x) => ((x - u.a1) * (x - u.b1)) / (x - u.c) }], { xmin: u.a1 - 1.5, xmax: u.R + 0.5, ymin: -8, ymax: 8, xet: kokEt(f, [u.a1, u.b1]).filter((q) => q[0] !== 0), noktalar: [[u.c, 0, "x = " + f.n(u.c), 0]] }),
      parts: [M(["", "", ""], "c - 1", 0, ["x < {c} olan en büyük tam sayı çözüm kaçtır?", "What is the largest integer solution with x < {c}?", "Welche ist die größte ganze Lösung mit x < {c}?"], ["{a1} ≤ x < {c}: en büyük tam sayı {=c-1}", "{a1} ≤ x < {c}: largest integer {=c-1}", "{a1} ≤ x < {c}: größte ganze Zahl {=c-1}"]),
        M(["", "", ""], "c - a1", 0, ["x < {c} olan kaç tam sayı çözüm vardır?", "How many integer solutions with x < {c} are there?", "Wie viele ganze Lösungen mit x < {c} gibt es?"], ["{a1}, …, {=c-1}: {=c-a1} tam sayı", "{a1}, …, {=c-1}: {=c-a1} integers", "{a1}, …, {=c-1}: {=c-a1} ganze Zahlen"]),
        M(["", "", ""], "(c - a1) + (R - b1 + 1)", 0, ["x ≤ {R} olan kaç tam sayı çözüm vardır?", "How many integer solutions with x ≤ {R} are there?", "Wie viele ganze Lösungen mit x ≤ {R} gibt es?"], ["{=c-a1} + ({R} − {b1} + 1) = {=(c-a1)+(R-b1+1)}", "{=c-a1} + ({R} − {b1} + 1) = {=(c-a1)+(R-b1+1)}", "{=c-a1} + ({R} − {b1} + 1) = {=(c-a1)+(R-b1+1)}"])] },
    // 5: simetrik dördüncü derece
    { vars: { p: ar(1, 2), g: ar(2, 3), q: "p + g", a: v(1, 2), c: "a * p * p * q * q" }, where: [],
      text: ["Grafikte y eksenine göre simetrik, dördüncü dereceden bir P(x) polinomunun grafiği verilmiştir. Grafik x eksenini ±{p} ve ±{q} noktalarında, y eksenini {c} noktasında kesmektedir.", "The graph shows a quartic P(x) symmetric about the y-axis. It crosses the x-axis at ±{p} and ±{q} and meets the y-axis at {c}.", "Das Schaubild zeigt ein zur y-Achse symmetrisches Polynom vierten Grades P(x). Es schneidet die x-Achse bei ±{p} und ±{q} und die y-Achse bei {c}."],
      figure: (u, f) => { const fn = (x) => u.a * (x * x - u.p * u.p) * (x * x - u.q * u.q), sc = sikistir(fn, -u.q - 0.8, u.q + 0.8); return grafik(f, [{ fn: sc }], { xmin: -u.q - 0.8, xmax: u.q + 0.8, ...yAralik([sc], -u.q - 0.8, u.q + 0.8), xet: [[-u.q, "−" + u.q], [-u.p, "−" + u.p], [u.p, f.n(u.p)], [u.q, f.n(u.q)]], yet: [[sc(0), f.n(u.c)]] }); },
      parts: [M(["", "", ""], "a", 0, ["Baş katsayı kaçtır?", "What is the leading coefficient?", "Wie groß ist der Leitkoeffizient?"], ["P(0) = a · {=p*p} · {=q*q} = {c}; a = {a}", "P(0) = a · {=p*p} · {=q*q} = {c}; a = {a}", "P(0) = a · {=p*p} · {=q*q} = {c}; a = {a}"]),
        M(["", "", ""], "a * ((p + 1) * (p + 1) - p * p) * ((p + 1) * (p + 1) - q * q)", 0, ["P({=p+1}) kaçtır?", "What is P({=p+1})?", "Wie groß ist P({=p+1})?"], ["{a} · ({=(p+1)*(p+1)-p*p}) · ({=(p+1)*(p+1)-q*q}) = {=a*((p+1)*(p+1)-p*p)*((p+1)*(p+1)-q*q)}", "{a} · ({=(p+1)*(p+1)-p*p}) · ({=(p+1)*(p+1)-q*q}) = {=a*((p+1)*(p+1)-p*p)*((p+1)*(p+1)-q*q)}", "{a} · ({=(p+1)*(p+1)-p*p}) · ({=(p+1)*(p+1)-q*q}) = {=a*((p+1)*(p+1)-p*p)*((p+1)*(p+1)-q*q)}"]),
        M(["", "", ""], "2 * (q - p - 1)", 0, ["P(x) < 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy P(x) < 0?", "Wie viele ganze Zahlen erfüllen P(x) < 0?"], ["P(x) < 0: −{q} < x < −{p} ya da {p} < x < {q}; her birinde {=q-p-1} tam sayı", "P(x) < 0: −{q} < x < −{p} or {p} < x < {q}; {=q-p-1} integers in each", "P(x) < 0: −{q} < x < −{p} oder {p} < x < {q}; je {=q-p-1} ganze Zahlen"])] },
  ]);
})();
