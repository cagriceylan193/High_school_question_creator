// 9. sınıf matematik: mutlak değer (zor), doğrusal fonksiyon (kolay/zor), üçgende açı ve kenar (kolay/zor).
// Her kalıpta 5 kurgu; her sorunun açıklayıcı bir şekli var.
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

  // koordinat düzlemi: egriler [{ f, cls, a, b }], noktalar [[x, y, ad, dx, dy]], yatay [y]
  const kd = (f, { x0 = -6, x1 = 10, y0 = -6, y1 = 10, noktalar = [], egriler = [], yatay = [], izgara = false, poly } = {}) => {
    const W = 300, H = 250, m = 22, s = f.svg(W, H), X = (x) => m + ((x - x0) / (x1 - x0)) * (W - 2 * m), Y = (y) => H - m - ((y - y0) / (y1 - y0)) * (H - 2 * m);
    if (izgara) { for (let x = Math.ceil(x0); x <= x1; x++) s.add(f.line(X(x), Y(y0), X(x), Y(y1), "thin")); for (let y = Math.ceil(y0); y <= y1; y++) s.add(f.line(X(x0), Y(y), X(x1), Y(y), "thin")); }
    if (poly) s.add(f.poly(poly.map(([x, y]) => [X(x), Y(y)]), "liq"));
    s.add(f.arrow(X(x0), Y(0), X(x1) + 8, Y(0), "ln", 7), f.arrow(X(0), Y(y0), X(0), Y(y1) - 8, "ln", 7), et(f, X(x1) + 4, Y(0) + 16, "x", { size: 11, cls: "mut" }), et(f, X(0) - 10, Y(y1) - 2, "y", { size: 11, cls: "mut" }), et(f, X(0) - 8, Y(0) + 14, "0", { size: 10, cls: "mut" }));
    if (izgara) { for (let x = Math.ceil(x0); x <= x1; x++) if (x && x % 2 === 0 && x < x1) s.add(et(f, X(x), Y(0) + 12, String(x).replace("-", "−"), { size: 9, cls: "mut", halo: true })); for (let y = Math.ceil(y0); y <= y1; y++) if (y && y % 2 === 0 && y < y1 - 0.5) s.add(et(f, X(0) - 4, Y(y) + 3, String(y).replace("-", "−"), { size: 9, cls: "mut", a: "end", halo: true })); }
    yatay.forEach((y) => s.add(f.line(X(x0), Y(y), X(x1), Y(y), "dash")));
    egriler.forEach((e) => { const a = e.a ?? x0, b = e.b ?? x1, p = []; for (let i = 0; i <= 200; i++) { const x = a + ((b - a) * i) / 200, y = e.f(x); if (y >= y0 && y <= y1) p.push([X(x), Y(y)]); else if (p.length > 1) s.add(f.polyline(p.splice(0), e.cls || "plot")); else p.length = 0; } if (p.length > 1) s.add(f.polyline(p, e.cls || "plot")); });
    noktalar.forEach(([x, y, ad, dx = 6, dy = -8]) => { s.add(f.dot(X(x), Y(y), 3)); if (ad) s.add(et(f, X(x) + dx, Y(y) + dy, ad, { size: 11, cls: "b", halo: true, a: dx < 0 ? "end" : dx === 0 ? "middle" : "start" })); });
    return s;
  };
  // sayı doğrusu: noktalar [[x, ad, boş?]], aralıklar [[p, q]]
  const sd = (f, a, b, noktalar, { aralik = [], not, tik = true } = {}) => {
    const s = f.svg(300, 112), X = (x) => 22 + ((x - a) / (b - a)) * 256;
    s.add(f.arrow(8, 60, 294, 60, "ln", 7));
    if (tik) for (let x = Math.ceil(a); x <= b; x++) { s.add(f.line(X(x), 56, X(x), 64, "ln")); if (b - a <= 12 || x % 2 === 0) s.add(et(f, X(x), 80, String(x).replace("-", "−"), { size: 10, cls: "mut" })); }
    aralik.forEach(([p, q], i) => s.add(f.line(X(p), 60 - i * 6, X(q), 60 - i * 6, i ? "dash" : "plot")));
    noktalar.forEach(([x, ad, bos]) => { s.add(bos ? f.circle(X(x), 60, 3.8, "obj") : f.dot(X(x), 60, 3.6)); if (ad) s.add(et(f, X(x), 44, ad, { size: 10, cls: "b" })); });
    if (not) s.add(et(f, 150, 104, not, { size: 11, cls: "mut" }));
    return s;
  };
  const ks = (x) => String(x).replace("-", "−").replace(".", ",");

  kalip("mat-9-mutlak-model-zor", "mat-mutlak", 9, 3, [
    // 1: |2x − a| ≤ b tam sayı çözümleri
    K({ a: ar(1, 15), b: ar(3, 11) }, "floor((a + b) / 2) - ceil((a - b) / 2) + 1", ["b + 1", "b - 1", "2 * b + 1", "2 * b"], ["(a + b) % 2 == 1"],
      ["|2x − {a}| ≤ {b} eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy |2x − {a}| ≤ {b} (figure)?", "Wie viele ganze Zahlen erfüllen |2x − {a}| ≤ {b} (Abbildung)?"],
      [["−{b} ≤ 2x − {a} ≤ {b} ⇒ {=(a-b)/2} ≤ x ≤ {=(a+b)/2}", "−{b} ≤ 2x − {a} ≤ {b} ⇒ {=(a-b)/2} ≤ x ≤ {=(a+b)/2}", "−{b} ≤ 2x − {a} ≤ {b} ⇒ {=(a-b)/2} ≤ x ≤ {=(a+b)/2}"], ["Aradaki tam sayılar: {y} tane", "Integers in between: {y}", "Ganze Zahlen dazwischen: {y}"]],
      { figure: (u, f) => sd(f, u.a - u.b - 1, u.a + u.b + 1, [[u.a - u.b, "2x = " + ks(u.a - u.b)], [u.a + u.b, "2x = " + ks(u.a + u.b)], [u.a, ""]], { aralik: [[u.a - u.b, u.a + u.b]], not: dil(f, "2x için: merkez " + u.a + ", uzaklık en çok " + u.b, "for 2x: centre " + u.a + ", distance at most " + u.b, "für 2x: Mitte " + u.a + ", Abstand höchstens " + u.b) }) }),
    // 2: uzaklıklar toplamının en küçük olduğu tam sayı noktalar
    K({ a: ar(-6, 2), d: ar(3, 10) }, "d + 1", ["d", "d - 1", "2 * d", "d + 2"], ["a + d <= 12"],
      ["Bir yol üzerinde A durağı {a}, B durağı {=a+d} noktasındadır. Bir kişinin iki durağa uzaklıkları toplamı |x − ({a})| + |x − {=a+d}| en küçük olacak. x kaç farklı tam sayı değeri alabilir (şekil)?", "On a road stop A is at {a} and stop B at {=a+d}. A person wants the sum of distances |x − ({a})| + |x − {=a+d}| to be as small as possible. How many integer values can x take (figure)?", "An einer Straße liegt Haltestelle A bei {a} und B bei {=a+d}. Die Summe der Abstände |x − ({a})| + |x − {=a+d}| soll minimal sein. Wie viele ganzzahlige Werte kann x annehmen (Abbildung)?"],
      [["A ile B arasındaki her noktada toplam uzaklık |AB| = {d} olur; dışarıda daha büyüktür", "At every point between A and B the total is |AB| = {d}; outside it is larger", "An jedem Punkt zwischen A und B ist die Summe |AB| = {d}; außerhalb größer"], ["{a} ≤ x ≤ {=a+d}: {y} tam sayı", "{a} ≤ x ≤ {=a+d}: {y} integers", "{a} ≤ x ≤ {=a+d}: {y} ganze Zahlen"]],
      { figure: (u, f) => sd(f, u.a - 2, u.a + u.d + 2, [[u.a, "A"], [u.a + u.d, "B"]], { aralik: [[u.a, u.a + u.d]], not: dil(f, "arada: toplam uzaklık sabit", "between: total distance constant", "dazwischen: Summe konstant") }) }),
    // 3: iki noktaya eşit uzaklık
    K({ a: ar(-8, 4), d: ar(1, 8) }, "a + d", ["a + 2 * d", "d", "a + d + 1", "2 * d"], ["a + d > 0", "a + 2 * d != 2 * d", "a + d + 1 != 2 * d", "a + d != 2 * d"],
      ["|x − ({a})| = |x − {=a+2*d}| denkleminin çözümü kaçtır (şekil)?", "What is the solution of |x − ({a})| = |x − {=a+2*d}| (figure)?", "Wie lautet die Lösung von |x − ({a})| = |x − {=a+2*d}| (Abbildung)?"],
      [["x, {a} ve {=a+2*d} noktalarına eşit uzaklıkta: orta nokta", "x is equally far from {a} and {=a+2*d}: the midpoint", "x ist von {a} und {=a+2*d} gleich weit entfernt: der Mittelpunkt"], ["x = ({a} + {=a+2*d}) / 2 = {y}", "x = ({a} + {=a+2*d}) / 2 = {y}", "x = ({a} + {=a+2*d}) / 2 = {y}"]],
      { figure: (u, f) => sd(f, u.a - 1, u.a + 2 * u.d + 1, [[u.a, ks(u.a)], [u.a + 2 * u.d, ks(u.a + 2 * u.d)]], { not: dil(f, "x bu iki noktaya eşit uzaklıkta", "x is equally far from both points", "x ist von beiden Punkten gleich weit entfernt") }) }),
    // 4: iki mutlak değerli denklemin çözümler toplamı
    K({ p: ar(1, 5), q: ar(2, 8), S: ar(10, 20) }, "q - p", ["q + p", "S", "q - p + 1", "S - p - q"], ["q > p", "S > p + q", "(S + p + q) % 2 == 0", "S - p - q != q - p", "q - p + 1 != S - p - q"],
      ["|x + {p}| + |x − {q}| = {S} denkleminin çözümlerinin toplamı kaçtır (şekil)?", "What is the sum of the solutions of |x + {p}| + |x − {q}| = {S} (figure)?", "Wie groß ist die Summe der Lösungen von |x + {p}| + |x − {q}| = {S} (Abbildung)?"],
      [["x > {q}: 2x {if:p - q < 0|− {=q-p}|+ {=p-q}} = {S} ⇒ x = {=(S-p+q)/2}", "x > {q}: 2x {if:p - q < 0|− {=q-p}|+ {=p-q}} = {S} ⇒ x = {=(S-p+q)/2}", "x > {q}: 2x {if:p - q < 0|− {=q-p}|+ {=p-q}} = {S} ⇒ x = {=(S-p+q)/2}"], ["x < −{p}: −2x + {=q-p} = {S} ⇒ x = −{=(S+p-q)/2}; toplam {y}", "x < −{p}: −2x + {=q-p} = {S} ⇒ x = −{=(S+p-q)/2}; sum {y}", "x < −{p}: −2x + {=q-p} = {S} ⇒ x = −{=(S+p-q)/2}; Summe {y}"]],
      { figure: (u, f) => kd(f, { x0: -(u.S + u.p - u.q) / 2 - 2, x1: (u.S - u.p + u.q) / 2 + 2, y0: -2, y1: u.S + 4, yatay: [u.S], egriler: [{ f: (x) => Math.abs(x + u.p) + Math.abs(x - u.q) }], noktalar: [[-(u.S + u.p - u.q) / 2, u.S], [(u.S - u.p + u.q) / 2, u.S], [-u.p, u.p + u.q, "−" + u.p, -6, 12], [u.q, u.p + u.q, String(u.q), 6, 12]] }) }),
    // 5: iki toleransın ortak tam sayıları
    K({ a: ar(0, 6), b: ar(2, 5), d: ar(2, 6) }, "2 * b - d - 1", ["2 * b - d", "2 * b - 1", "2 * b - d + 1", "d"], ["2 * b - d - 1 > 0", "d < 2 * b", "d != 2 * b - d - 1", "d != 2 * b - d", "d != 2 * b - 1"],
      ["Hem |x − {a}| < {b} hem de |x − {=a+d}| < {b} eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy both |x − {a}| < {b} and |x − {=a+d}| < {b} (figure)?", "Wie viele ganze Zahlen erfüllen sowohl |x − {a}| < {b} als auch |x − {=a+d}| < {b} (Abbildung)?"],
      [["Birinci: {=a-b} < x < {=a+b}; ikinci: {=a+d-b} < x < {=a+d+b}", "First: {=a-b} < x < {=a+b}; second: {=a+d-b} < x < {=a+d+b}", "Erste: {=a-b} < x < {=a+b}; zweite: {=a+d-b} < x < {=a+d+b}"], ["Ortak: {=a+d-b} < x < {=a+b} ⇒ {y} tam sayı", "Common: {=a+d-b} < x < {=a+b} ⇒ {y} integers", "Gemeinsam: {=a+d-b} < x < {=a+b} ⇒ {y} ganze Zahlen"]],
      { figure: (u, f) => sd(f, u.a - u.b - 1, u.a + u.d + u.b + 1, [[u.a - u.b, "", true], [u.a + u.b, "", true], [u.a + u.d - u.b, "", true], [u.a + u.d + u.b, "", true], [u.a, ks(u.a)], [u.a + u.d, ks(u.a + u.d)]], { tik: false, aralik: [[u.a - u.b, u.a + u.b], [u.a + u.d - u.b, u.a + u.d + u.b]], not: dil(f, "iki aralığın kesişimi", "overlap of the two intervals", "Überschneidung beider Intervalle") }) }),
  ]);

  kalip("mat-9-mutlak-grafik-alan-zor", "mat-mutlak", 9, 3, [
    // 1: V grafiği ile yatay doğrunun kesişimleri arası
    K({ a: ar(-3, 4), c: ar(-2, 3), k: ar(4, 9) }, "2 * (k - c)", ["k - c", "2 * k", "2 * (k - c) + 2", "k + c"], ["k > c + 1", "k + c > 0", "k + c != k - c", "k + c != 2 * k", "k + c != 2 * (k - c) + 2"],
      ["y = |x − ({a})| {if:c < 0|− {=-c}|+ {c}} grafiği ile y = {k} doğrusunun kesiştiği iki nokta arasındaki uzaklık kaç birimdir (şekil)?", "How far apart are the two intersection points of y = |x − ({a})| {if:c < 0|− {=-c}|+ {c}} and y = {k} (figure)?", "Wie weit liegen die beiden Schnittpunkte von y = |x − ({a})| {if:c < 0|− {=-c}|+ {c}} und y = {k} auseinander (Abbildung)?"],
      [["|x − ({a})| = {=k-c} ⇒ x = {=a+k-c} ya da x = {=a-k+c}", "|x − ({a})| = {=k-c} ⇒ x = {=a+k-c} or x = {=a-k+c}", "|x − ({a})| = {=k-c} ⇒ x = {=a+k-c} oder x = {=a-k+c}"], ["Uzaklık 2 · {=k-c} = {y}", "Distance 2 · {=k-c} = {y}", "Abstand 2 · {=k-c} = {y}"]],
      { figure: (u, f) => kd(f, { x0: u.a - (u.k - u.c) - 2, x1: u.a + (u.k - u.c) + 2, y0: Math.min(-2, u.c - 1), y1: u.k + 3, yatay: [u.k], egriler: [{ f: (x) => Math.abs(x - u.a) + u.c }], noktalar: [[u.a, u.c, "T", 6, 12], [u.a - (u.k - u.c), u.k], [u.a + (u.k - u.c), u.k]] }) }),
    // 2: V grafiği ile yatay doğru arasındaki üçgen
    K({ a: ar(-3, 5), b: ar(2, 8) }, "b * b", ["2 * b * b", "b * b / 2", "2 * b", "b * b + b"], [],
      ["y = |x − ({a})| grafiği ile y = {b} doğrusu arasında kalan üçgen bölgenin alanı kaç birimkaredir (şekil)?", "What is the area of the triangular region between y = |x − ({a})| and y = {b} (figure)?", "Wie groß ist die Fläche des Dreiecks zwischen y = |x − ({a})| und y = {b} (Abbildung)?"],
      [["Köşeler: ({a}, 0), ({=a-b}, {b}), ({=a+b}, {b}); taban {=2*b}, yükseklik {b}", "Vertices: ({a}, 0), ({=a-b}, {b}), ({=a+b}, {b}); base {=2*b}, height {b}", "Ecken: ({a}, 0), ({=a-b}, {b}), ({=a+b}, {b}); Grundseite {=2*b}, Höhe {b}"], ["Alan = {=2*b} · {b} / 2 = {y}", "Area = {=2*b} · {b} / 2 = {y}", "Fläche = {=2*b} · {b} / 2 = {y}"]],
      { figure: (u, f) => kd(f, { x0: Math.min(-1, u.a - u.b) - 2, x1: Math.max(1, u.a + u.b) + 2, y0: -2, y1: u.b + 3, poly: [[u.a, 0], [u.a - u.b, u.b], [u.a + u.b, u.b]], yatay: [u.b], egriler: [{ f: (x) => Math.abs(x - u.a) }], noktalar: [[u.a, 0], [u.a - u.b, u.b], [u.a + u.b, u.b]] }) }),
    // 3: ters V ile x ekseni arasındaki alan
    K({ a: ar(-2, 5), h: ar(2, 7) }, "h * h", ["2 * h * h", "h * h / 2", "2 * h", "h * h + h"], [],
      ["y = −|x − ({a})| + {h} grafiği ile x ekseni arasında kalan bölgenin alanı kaç birimkaredir (şekil)?", "What is the area of the region between y = −|x − ({a})| + {h} and the x-axis (figure)?", "Wie groß ist die Fläche zwischen y = −|x − ({a})| + {h} und der x-Achse (Abbildung)?"],
      [["Tepe ({a}, {h}); x eksenini {=a-h} ve {=a+h} noktalarında keser", "Vertex ({a}, {h}); it crosses the x-axis at {=a-h} and {=a+h}", "Scheitel ({a}, {h}); Nullstellen bei {=a-h} und {=a+h}"], ["Alan = {=2*h} · {h} / 2 = {y}", "Area = {=2*h} · {h} / 2 = {y}", "Fläche = {=2*h} · {h} / 2 = {y}"]],
      { figure: (u, f) => kd(f, { x0: Math.min(-1, u.a - u.h) - 2, x1: Math.max(1, u.a + u.h) + 2, y0: -3, y1: u.h + 3, poly: [[u.a - u.h, 0], [u.a, u.h], [u.a + u.h, 0]], egriler: [{ f: (x) => -Math.abs(x - u.a) + u.h }], noktalar: [[u.a, u.h, "T", 6, -6]] }) }),
    // 4: iç içe mutlak değer
    K({ a: ar(2, 6), b: ar(-8, 14) }, "abs(abs(b - a) - a)", ["abs(b - a)", "abs(b - a) + a", "abs(abs(b - a) - a) + 1", "a"], ["abs(abs(b - a) - a) > 0", "abs(abs(b - a) - a) != a", "abs(b - a) + a != abs(abs(b - a) - a) + 1", "abs(b - a) != a"],
      ["f(x) = |x − {a}| olduğuna göre f(f({b})) kaçtır (şekil)?", "Given f(x) = |x − {a}|, what is f(f({b})) (figure)?", "Gegeben f(x) = |x − {a}|. Wie groß ist f(f({b})) (Abbildung)?"],
      [["f({b}) = |{b} − {a}| = {=abs(b-a)}", "f({b}) = |{b} − {a}| = {=abs(b-a)}", "f({b}) = |{b} − {a}| = {=abs(b-a)}"], ["f({=abs(b-a)}) = |{=abs(b-a)} − {a}| = {y}", "f({=abs(b-a)}) = |{=abs(b-a)} − {a}| = {y}", "f({=abs(b-a)}) = |{=abs(b-a)} − {a}| = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120); s.add(et(f, 30, 66, String(u.b).replace("-", "−"), { size: 14, cls: "b" }), f.arrow(48, 60, 88, 60, "ln", 6), f.rect(92, 38, 56, 44, "liq"), f.rect(92, 38, 56, 44, "ln"), et(f, 120, 66, "f", { size: 14, cls: "b" }), f.arrow(152, 60, 172, 60, "ln", 6), f.rect(176, 38, 56, 44, "liq"), f.rect(176, 38, 56, 44, "ln"), et(f, 204, 66, "f", { size: 14, cls: "b" }), f.arrow(236, 60, 262, 60, "ln", 6), et(f, 276, 66, "?", { size: 14, cls: "b" }), et(f, 150, 108, "f(x) = |x − " + u.a + "|", { size: 11, cls: "mut" })); return s; } }),
    // 5: iki V grafiğinin kesişim noktası
    K({ a: ar(-4, 3), d: ar(1, 5) }, "d", ["2 * d", "d + 1", "a + d", "d + 2"], ["a + d != d", "a + d != 2 * d", "a + d != d + 1", "a + d != d + 2", "a + d > 0"],
      ["y = |x − ({a})| ve y = |x − {=a+2*d}| grafiklerinin kesişim noktasının ordinatı kaçtır (şekil)?", "What is the y-coordinate of the intersection point of y = |x − ({a})| and y = |x − {=a+2*d}| (figure)?", "Wie lautet die y-Koordinate des Schnittpunkts von y = |x − ({a})| und y = |x − {=a+2*d}| (Abbildung)?"],
      [["Kesişimde |x − ({a})| = |x − {=a+2*d}| ⇒ x = {=a+d}", "At the intersection |x − ({a})| = |x − {=a+2*d}| ⇒ x = {=a+d}", "Im Schnittpunkt |x − ({a})| = |x − {=a+2*d}| ⇒ x = {=a+d}"], ["y = |{=a+d} − ({a})| = {y}", "y = |{=a+d} − ({a})| = {y}", "y = |{=a+d} − ({a})| = {y}"]],
      { figure: (u, f) => kd(f, { x0: u.a - 3, x1: u.a + 2 * u.d + 3, y0: -2, y1: 2 * u.d + 3, egriler: [{ f: (x) => Math.abs(x - u.a) }, { f: (x) => Math.abs(x - u.a - 2 * u.d), cls: "ln" }], noktalar: [[u.a + u.d, u.d, "K", 0, -10]] }) }),
  ]);

  kalip("mat-9-dogrusal-tablo-kolay", "mat-fonksiyon", 9, 1, [
    // 1: tablodan sonraki değer
    K({ a: ar(2, 7), b: ar(1, 9) }, "4 * a + b", ["3 * a + b", "4 * a", "4 * a + b + a + 1", "4 * b + a"], ["4 * b + a != 4 * a + b"],
      ["Doğrusal bir f fonksiyonunun bazı değerleri tabloda verilmiştir (şekil). f(4) kaçtır?", "The table gives some values of a linear function f (figure). What is f(4)?", "Die Tabelle zeigt einige Werte einer linearen Funktion f (Abbildung). Wie groß ist f(4)?"],
      [["x bir artınca f(x) {a} artıyor: f(x) = {a}x + {b}", "When x increases by 1, f(x) increases by {a}: f(x) = {a}x + {b}", "Wächst x um 1, wächst f(x) um {a}: f(x) = {a}x + {b}"], ["f(4) = {=4*a} + {b} = {y}", "f(4) = {=4*a} + {b} = {y}", "f(4) = {=4*a} + {b} = {y}"]],
      { figure: (u, f) => tablo(f, [["x", "0", "1", "2", "3", "4"], ["f(x)", String(u.b), String(u.a + u.b), String(2 * u.a + u.b), String(3 * u.a + u.b), "?"]], { ilk: 60, en: 44, boy: 32, not: dil(f, "her adımda aynı artış", "the same increase at each step", "bei jedem Schritt gleicher Zuwachs") }) }),
    // 2: grafikten eğim
    K({ a: ar(1, 4), b: ar(-3, 3) }, "a", ["a + 1", "b + 4", "2 * a", "a + 2"], ["b + 4 != a", "b + 4 != a + 1", "b + 4 != 2 * a", "b + 4 != a + 2"],
      ["Şekilde doğrusal bir f fonksiyonunun grafiği verilmiştir. x bir birim arttığında f(x) kaç birim artar?", "The figure shows the graph of a linear function f. By how many units does f(x) increase when x increases by one unit?", "Die Abbildung zeigt den Graphen einer linearen Funktion f. Um wie viele Einheiten wächst f(x), wenn x um eine Einheit wächst?"],
      [["Grafik ({=0}, {b}) ve (2, {=2*a+b}) noktalarından geçer", "The graph passes through (0, {b}) and (2, {=2*a+b})", "Der Graph geht durch (0, {b}) und (2, {=2*a+b})"], ["Artış oranı ({=2*a+b} − ({b})) / 2 = {y}", "Rate of change ({=2*a+b} − ({b})) / 2 = {y}", "Änderungsrate ({=2*a+b} − ({b})) / 2 = {y}"]],
      { figure: (u, f) => kd(f, { x0: -3, x1: 4, y0: Math.min(-4, u.b - 2), y1: Math.max(8, 3 * u.a + u.b + 1), izgara: true, egriler: [{ f: (x) => u.a * x + u.b }] }) }),
    // 3: taksi ücreti modeli
    K({ c: ar(20, 60, 5), p: ar(8, 20), k: ar(3, 15) }, "c + p * k", ["c + p * (k + 1)", "p * k", "c + p + k", "c * k"], ["c * k != c + p * k"],
      ["Bir taksi açılışta {c} TL, her kilometre için {p} TL alıyor (şekil). {k} km'lik bir yolculuk kaç TL tutar?", "A taxi charges {c} TL to start and {p} TL per kilometre (figure). How much does a {k} km trip cost, in TL?", "Ein Taxi verlangt {c} TL Grundgebühr und {p} TL pro Kilometer (Abbildung). Was kostet eine Fahrt von {k} km, in TL?"],
      [["Ücret f(x) = {p}x + {c} (x: km)", "Fare f(x) = {p}x + {c} (x: km)", "Preis f(x) = {p}x + {c} (x: km)"], ["f({k}) = {=p*k} + {c} = {y}", "f({k}) = {=p*k} + {c} = {y}", "f({k}) = {=p*k} + {c} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 130); s.add(f.rect(20, 40, 60, 40, "liq2"), f.rect(20, 40, 60, 40, "ln"), et(f, 50, 64, u.c + " TL", { size: 12, cls: "b" }), et(f, 50, 30, dil(f, "açılış", "start", "Grundgebühr"), { size: 11 })); for (let i = 0; i < 4; i++) s.add(f.rect(90 + i * 46, 40, 42, 40, "liq"), f.rect(90 + i * 46, 40, 42, 40, "ln"), et(f, 111 + i * 46, 64, u.p + " TL", { size: 11 })); s.add(et(f, 280, 64, "…", { size: 14 }), et(f, 180, 30, dil(f, "her km", "each km", "je km"), { size: 11 }), et(f, 150, 112, u.k + " km", { size: 11, cls: "mut" })); return s; } }),
    // 4: iki noktadan y kesişimi
    K({ a: ar(1, 5), b: ar(1, 9), x1: ar(1, 3), d: ar(1, 3) }, "b", ["a", "a * x1 + b", "b + a", "b + 1"], ["a != b", "a * x1 + b != b + a", "b + 1 != a"],
      ["Doğrusal bir f fonksiyonu için f({x1}) = {=a*x1+b} ve f({=x1+d}) = {=a*(x1+d)+b} tir (şekil). f(0) kaçtır?", "For a linear function f, f({x1}) = {=a*x1+b} and f({=x1+d}) = {=a*(x1+d)+b} (figure). What is f(0)?", "Für eine lineare Funktion f gilt f({x1}) = {=a*x1+b} und f({=x1+d}) = {=a*(x1+d)+b} (Abbildung). Wie groß ist f(0)?"],
      [["Eğim ({=a*(x1+d)+b} − {=a*x1+b}) / {d} = {a}", "Slope ({=a*(x1+d)+b} − {=a*x1+b}) / {d} = {a}", "Steigung ({=a*(x1+d)+b} − {=a*x1+b}) / {d} = {a}"], ["f(0) = {=a*x1+b} − {a} · {x1} = {y}", "f(0) = {=a*x1+b} − {a} · {x1} = {y}", "f(0) = {=a*x1+b} − {a} · {x1} = {y}"]],
      { figure: (u, f) => kd(f, { x0: -1, x1: u.x1 + u.d + 2, y0: -2, y1: u.a * (u.x1 + u.d) + u.b + 3, egriler: [{ f: (x) => u.a * x + u.b, cls: "dash" }], noktalar: [[u.x1, u.a * u.x1 + u.b, "(" + u.x1 + ", " + (u.a * u.x1 + u.b) + ")", 8, 12], [u.x1 + u.d, u.a * (u.x1 + u.d) + u.b, "(" + (u.x1 + u.d) + ", " + (u.a * (u.x1 + u.d) + u.b) + ")", -8, -8], [0, u.b, "?", 8, 4]] }) }),
    // 5: sıfır yeri (grafiğin x eksenini kestiği yer)
    K({ a: ar(1, 5), r: ar(1, 8) }, "r", ["a * r", "r + 1", "a + r", "2 * r"], ["a * r != r", "a + r != 2 * r", "a + r != r + 1"],
      ["f(x) = {a}x − {=a*r} fonksiyonunun grafiği x eksenini hangi noktada keser (apsis, şekil)?", "At what x-coordinate does the graph of f(x) = {a}x − {=a*r} cross the x-axis (figure)?", "Bei welcher x-Koordinate schneidet der Graph von f(x) = {a}x − {=a*r} die x-Achse (Abbildung)?"],
      [["x ekseninde f(x) = 0", "On the x-axis f(x) = 0", "Auf der x-Achse gilt f(x) = 0"], ["{a}x = {=a*r} ⇒ x = {y}", "{a}x = {=a*r} ⇒ x = {y}", "{a}x = {=a*r} ⇒ x = {y}"]],
      { figure: (u, f) => kd(f, { x0: -2, x1: u.r + 3, y0: -u.a * u.r - 2, y1: 4 * u.a, egriler: [{ f: (x) => u.a * x - u.a * u.r }], noktalar: [[0, -u.a * u.r, "−" + u.a * u.r, 8, 4]] }) }),
  ]);

  kalip("mat-9-dogrusal-karar-zor", "mat-fonksiyon", 9, 3, [
    // 1: iki tarifenin eşit olduğu süre
    K({ c1: ar(50, 150, 10), p1: ar(4, 9), d: ar(1, 3), m: ar(10, 40, 5) }, "m", ["m + 5", "m - 5", "2 * m", "m + 10"], ["d < p1"],
      ["A tarifesi aylık {c1} TL sabit ücret ve dakikası {p1} TL; B tarifesi aylık {=c1+d*m} TL sabit ücret ve dakikası {=p1-d} TL dir (şekil). Kaç dakikalık konuşmada iki tarifenin ücreti eşit olur?", "Plan A costs {c1} TL a month plus {p1} TL per minute; plan B costs {=c1+d*m} TL a month plus {=p1-d} TL per minute (figure). For how many minutes do both plans cost the same?", "Tarif A kostet monatlich {c1} TL plus {p1} TL pro Minute, Tarif B {=c1+d*m} TL plus {=p1-d} TL pro Minute (Abbildung). Bei wie vielen Minuten kosten beide gleich viel?"],
      [["{c1} + {p1}x = {=c1+d*m} + {=p1-d}x", "{c1} + {p1}x = {=c1+d*m} + {=p1-d}x", "{c1} + {p1}x = {=c1+d*m} + {=p1-d}x"], ["{d}x = {=d*m} ⇒ x = {y}", "{d}x = {=d*m} ⇒ x = {y}", "{d}x = {=d*m} ⇒ x = {y}"]],
      { figure: (u, f) => { const M = 2 * u.m, yA = (x) => u.c1 + u.p1 * x, yB = (x) => u.c1 + u.d * u.m + (u.p1 - u.d) * x, top = yA(M); return kd(f, { x0: -M * 0.1, x1: M, y0: -top * 0.1, y1: top * 1.1, egriler: [{ f: yA }, { f: yB, cls: "ln" }], noktalar: [[M * 0.85, yA(M * 0.85), "A", -8, -6], [M * 0.85, yB(M * 0.85), "B", 8, 14], [u.m, yA(u.m), "", 0, 0]] }); } }),
    // 2: bileşke değer
    K({ a: ar(2, 4), b: ar(1, 6) }, "a * (a + b) + b", ["a + b", "a * a + b", "a * (a + b)", "(a + b) * (a + b)"], ["(a + b) * (a + b) != a * (a + b) + b"],
      ["f(x) = {a}x + {b} olduğuna göre f(f(1)) kaçtır (şekil)?", "Given f(x) = {a}x + {b}, what is f(f(1)) (figure)?", "Gegeben f(x) = {a}x + {b}. Wie groß ist f(f(1)) (Abbildung)?"],
      [["f(1) = {a} + {b} = {=a+b}", "f(1) = {a} + {b} = {=a+b}", "f(1) = {a} + {b} = {=a+b}"], ["f({=a+b}) = {a} · {=a+b} + {b} = {y}", "f({=a+b}) = {a} · {=a+b} + {b} = {y}", "f({=a+b}) = {a} · {=a+b} + {b} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120); s.add(et(f, 24, 66, "1", { size: 14, cls: "b" }), f.arrow(36, 60, 84, 60, "ln", 6), f.rect(88, 38, 60, 44, "liq"), f.rect(88, 38, 60, 44, "ln"), et(f, 118, 66, "f", { size: 14, cls: "b" }), f.arrow(152, 60, 172, 60, "ln", 6), f.rect(176, 38, 60, 44, "liq"), f.rect(176, 38, 60, 44, "ln"), et(f, 206, 66, "f", { size: 14, cls: "b" }), f.arrow(240, 60, 266, 60, "ln", 6), et(f, 280, 66, "?", { size: 14, cls: "b" }), et(f, 150, 108, "f(x) = " + u.a + "x + " + u.b, { size: 11, cls: "mut" })); return s; } }),
    // 3: kademeli kargo ücreti
    K({ n: ar(2, 5), p: ar(20, 40, 5), q: ar(5, 15, 5), w: ar(6, 15) }, "n * p + (w - n) * q", ["w * p", "w * q", "n * p + w * q", "n * p + (w - n) * q + q"], ["w > n + 1", "q < p"],
      ["Bir kargo şirketi ilk {n} kg için kilogram başına {p} TL, sonraki her kilogram için {q} TL alıyor (şekil). {w} kg'lık bir paket kaç TL tutar?", "A courier charges {p} TL per kg for the first {n} kg and {q} TL for each further kg (figure). How much does a {w} kg parcel cost, in TL?", "Ein Paketdienst verlangt {p} TL pro kg für die ersten {n} kg und {q} TL für jedes weitere kg (Abbildung). Was kostet ein Paket von {w} kg, in TL?"],
      [["İlk {n} kg: {n} · {p} = {=n*p} TL", "First {n} kg: {n} · {p} = {=n*p} TL", "Erste {n} kg: {n} · {p} = {=n*p} TL"], ["Kalan {=w-n} kg: {=(w-n)*q} TL; toplam {y}", "Remaining {=w-n} kg: {=(w-n)*q} TL; total {y}", "Restliche {=w-n} kg: {=(w-n)*q} TL; zusammen {y}"]],
      { figure: (u, f) => { const g = (x) => (x <= u.n ? u.p * x : u.n * u.p + (x - u.n) * u.q), top = g(u.w + 2); return kd(f, { x0: -1, x1: u.w + 2, y0: -top * 0.08, y1: top * 1.1, egriler: [{ f: g, a: 0 }], noktalar: [[u.n, u.n * u.p, u.n + " kg", 8, 12]] }); } }),
    // 4: ısınan suyun kaynama anı
    K({ T0: ar(10, 30, 5), r: ar(3, 8), t: ar(4, 9) }, "(100 - T0) / r", ["(100 - T0) / r + 1", "(100 - T0) / r - 1", "t", "(100 - T0) / r + 2"], ["T0 + r * t < 100", "(100 - T0) % r == 0"],
      ["Isıtılan bir suyun sıcaklığı dakikada eşit miktarda artıyor. Su başta {T0} °C, {t} dakika sonra {=T0+r*t} °C dir (şekil). Su kaçıncı dakikada 100 °C olur?", "The temperature of heated water rises by the same amount every minute. It starts at {T0} °C and is {=T0+r*t} °C after {t} minutes (figure). After how many minutes does it reach 100 °C?", "Die Temperatur von erhitztem Wasser steigt jede Minute gleich stark. Sie beginnt bei {T0} °C und beträgt nach {t} Minuten {=T0+r*t} °C (Abbildung). Nach wie vielen Minuten erreicht es 100 °C?"],
      [["Dakikada artış ({=T0+r*t} − {T0}) / {t} = {r} °C", "Rise per minute ({=T0+r*t} − {T0}) / {t} = {r} °C", "Anstieg pro Minute ({=T0+r*t} − {T0}) / {t} = {r} °C"], ["{T0} + {r}x = 100 ⇒ x = {=(100-T0)/r}", "{T0} + {r}x = 100 ⇒ x = {=(100-T0)/r}", "{T0} + {r}x = 100 ⇒ x = {=(100-T0)/r}"]],
      { figure: (u, f) => kd(f, { x0: -2, x1: (100 - u.T0) / u.r + 4, y0: -10, y1: 115, yatay: [100], egriler: [{ f: (x) => u.T0 + u.r * x, a: 0 }], noktalar: [[0, u.T0, u.T0 + " °C", 8, 4], [u.t, u.T0 + u.r * u.t, u.T0 + u.r * u.t + " °C", 8, 14]] }) }),
    // 5: verilen çıktıya karşılık gelen girdi
    K({ a: ar(2, 6), b: ar(-9, 9), k: ar(2, 12) }, "k", ["k + 1", "a * k", "k - 1", "a + k"], ["b != 0", "a * k != a + k", "a + k != k + 1"],
      ["f(x) = {a}x {if:b < 0|− {=-b}|+ {b}} fonksiyonu için f(m) = {=a*k+b} tir (şekil). m kaçtır?", "For f(x) = {a}x {if:b < 0|− {=-b}|+ {b}}, f(m) = {=a*k+b} (figure). What is m?", "Für f(x) = {a}x {if:b < 0|− {=-b}|+ {b}} gilt f(m) = {=a*k+b} (Abbildung). Wie groß ist m?"],
      [["{a}m {if:b < 0|− {=-b}|+ {b}} = {=a*k+b}", "{a}m {if:b < 0|− {=-b}|+ {b}} = {=a*k+b}", "{a}m {if:b < 0|− {=-b}|+ {b}} = {=a*k+b}"], ["{a}m = {=a*k} ⇒ m = {y}", "{a}m = {=a*k} ⇒ m = {y}", "{a}m = {=a*k} ⇒ m = {y}"]],
      { figure: (u, f) => { const y = u.a * u.k + u.b; return kd(f, { x0: -2, x1: u.k + 3, y0: Math.min(-3, u.b - 2), y1: y + 4, yatay: [y], egriler: [{ f: (x) => u.a * x + u.b }], noktalar: [[u.k, y, "m ?", 8, 14]] }); } }),
  ]);

  // ---------- üçgen şekilleri ----------
  const od = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const ic = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  // sigdir: noktaları W×H tuvale orantılı sığdırır (y aşağı)
  const sigdir = (P, W, H, pad = 34) => {
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 - y0 || 1)), ox = (W - k * (x1 - x0)) / 2, oy = (H - k * (y1 - y0)) / 2;
    return P.map(([x, y]) => [ox + k * (x - x0), H - oy - k * (y - y0)]);
  };
  // acidan: A açısı a, B açısı b olan üçgen (AB tabanı)
  const acidan = (a, b) => { const ta = Math.tan((a * Math.PI) / 180), tb = Math.tan((b * Math.PI) / 180), x = tb / (ta + tb), h = ta * x; return [[0, 0], [1, 0], [x, h]]; };
  const kenardan = (a, b, c) => { const x = (b * b + c * c - a * a) / (2 * c); return [[0, 0], [c, 0], [x, Math.sqrt(Math.max(0, b * b - x * x))]]; };
  // ucgen: dolgulu üçgen; ad: köşe adları, ac: köşe içine yazılan açı etiketleri, kn: [AB, BC, CA] kenar etiketleri
  const ucgen = (f, P, { ad = ["A", "B", "C"], ac = [], kn = [], W = 300, H = 200, not } = {}) => {
    const s = f.svg(W, H + (not ? 20 : 0)), [A, B, C] = sigdir(P, W, H), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], V = [A, B, C];
    s.add(f.poly(V, "liq"), f.line(A[0], A[1], B[0], B[1], "ln"), f.line(B[0], B[1], C[0], C[1], "ln"), f.line(C[0], C[1], A[0], A[1], "ln"));
    V.forEach((Q, i) => {
      const dx = Q[0] - G[0], dy = Q[1] - G[1], n = Math.hypot(dx, dy);
      if (ad[i]) s.add(et(f, Q[0] + (dx / n) * 13, Q[1] + (dy / n) * 13 + 4, ad[i], { size: 12, cls: "b" }));
      if (ac[i]) { const M = ic(Q, G, Math.min(0.5, 34 / n)); s.add(et(f, M[0], M[1] + 4, ac[i], { size: 11, halo: true })); }
    });
    [[A, B], [B, C], [C, A]].forEach(([p, q], i) => { if (!kn[i]) return; const M = od(p, q), dx = M[0] - G[0], dy = M[1] - G[1], n = Math.hypot(dx, dy) || 1; s.add(et(f, M[0] + (dx / n) * 14, M[1] + (dy / n) * 14 + 4, kn[i], { size: 11, cls: "b", halo: true })); });
    if (not) s.add(et(f, W / 2, H + 14, not, { size: 11, cls: "mut" }));
    return s;
  };
  const der = (x) => x + "°";
  const cm = (x) => x + " cm";

  kalip("mat-9-ucgen-aci-kolay", "mat-geometri", 9, 1, [
    // 1: iç açılar toplamı
    K({ a: ar(40, 80, 5), b: ar(35, 75, 5) }, "180 - a - b", ["180 - a", "180 - b", "360 - a - b", "90 - a + b"], ["180 - a - b >= 30", "90 - a + b > 0", "90 - a + b != 180 - a - b"],
      ["Şekildeki ABC üçgeninde m(Â) = {a}° ve m(B̂) = {b}° dir. m(Ĉ) kaç derecedir?", "In triangle ABC in the figure, m(Â) = {a}° and m(B̂) = {b}°. What is m(Ĉ) in degrees?", "Im Dreieck ABC der Abbildung ist m(Â) = {a}° und m(B̂) = {b}°. Wie groß ist m(Ĉ) in Grad?"],
      [["Üçgenin iç açıları toplamı 180°", "The interior angles of a triangle add up to 180°", "Die Innenwinkel eines Dreiecks ergeben 180°"], ["m(Ĉ) = 180° − {a}° − {b}° = {y}°", "m(Ĉ) = 180° − {a}° − {b}° = {y}°", "m(Ĉ) = 180° − {a}° − {b}° = {y}°"]],
      { figure: (u, f) => ucgen(f, acidan(u.a, u.b), { ac: [der(u.a), der(u.b), "?"] }) }),
    // 2: ikizkenar üçgende taban açısı
    K({ t: ar(30, 120, 10) }, "(180 - t) / 2", ["180 - t", "t / 2", "90 - t", "(180 + t) / 2"], ["90 - t > 0", "t / 2 != (180 - t) / 2"],
      ["Şekildeki ABC üçgeninde |AB| = |AC| ve m(Â) = {t}° dir. m(B̂) kaç derecedir?", "In triangle ABC in the figure, |AB| = |AC| and m(Â) = {t}°. What is m(B̂) in degrees?", "Im Dreieck ABC der Abbildung ist |AB| = |AC| und m(Â) = {t}°. Wie groß ist m(B̂) in Grad?"],
      [["|AB| = |AC| ⇒ taban açıları eşit: m(B̂) = m(Ĉ)", "|AB| = |AC| ⇒ the base angles are equal: m(B̂) = m(Ĉ)", "|AB| = |AC| ⇒ die Basiswinkel sind gleich: m(B̂) = m(Ĉ)"], ["2 · m(B̂) = 180° − {t}° ⇒ m(B̂) = {y}°", "2 · m(B̂) = 180° − {t}° ⇒ m(B̂) = {y}°", "2 · m(B̂) = 180° − {t}° ⇒ m(B̂) = {y}°"]],
      { figure: (u, f) => { const b = (180 - u.t) / 2; return ucgen(f, acidan(b, b), { ad: ["B", "C", "A"], ac: ["?", "", der(u.t)], kn: ["", "", ""], not: dil(f, "|AB| = |AC|", "|AB| = |AC|", "|AB| = |AC|") }); } }),
    // 3: paralel iki doğru ve kesen (iç açılar aynı tarafta)
    K({ a: ar(40, 140, 5) }, "180 - a", ["a", "90 - a / 2", "360 - a", "a / 2"], ["a != 90", "90 - a / 2 > 0", "a / 2 != 180 - a"],
      ["Şekilde d₁ ∥ d₂ dir. Kesen doğrunun d₁ ile yaptığı açı {a}° olduğuna göre x kaç derecedir?", "In the figure d₁ ∥ d₂. The transversal makes an angle of {a}° with d₁. What is x in degrees?", "In der Abbildung ist d₁ ∥ d₂. Die Transversale bildet mit d₁ einen Winkel von {a}°. Wie groß ist x in Grad?"],
      [["x ile {a}° aynı taraftaki iç açılardır: toplamları 180°", "x and {a}° are co-interior angles: they add up to 180°", "x und {a}° sind entgegengesetzte Winkel an Parallelen: Summe 180°"], ["x = 180° − {a}° = {y}°", "x = 180° − {a}° = {y}°", "x = 180° − {a}° = {y}°"]],
      { figure: (u, f) => { const s = f.svg(300, 180), t = (u.a * Math.PI) / 180, P = [150 - 40 / Math.tan(t), 50], Q = [150 + 40 / Math.tan(t), 130], dx = Q[0] - P[0], dy = Q[1] - P[1]; s.add(f.line(20, 50, 280, 50, "ln"), f.line(20, 130, 280, 130, "ln"), f.line(P[0] - dx * 0.5, P[1] - dy * 0.5, Q[0] + dx * 0.5, Q[1] + dy * 0.5, "plot"), et(f, 272, 42, "d₁", { size: 11, cls: "b" }), et(f, 272, 122, "d₂", { size: 11, cls: "b" }), et(f, P[0] + 24, 68, der(u.a), { size: 11, halo: true }), et(f, Q[0] + 22, 122, "x", { size: 12, cls: "b", halo: true })); return s; } }),
    // 4: dik üçgende dar açılar
    K({ a: ar(20, 70, 5) }, "90 - a", ["180 - a", "a", "90 + a", "180 - 2 * a"], ["a != 45", "180 - 2 * a != 90 - a", "180 - 2 * a != 180 - a"],
      ["Şekildeki ABC dik üçgeninde m(B̂) = 90° ve m(Â) = {a}° dir. m(Ĉ) kaç derecedir?", "In the right triangle ABC in the figure, m(B̂) = 90° and m(Â) = {a}°. What is m(Ĉ) in degrees?", "Im rechtwinkligen Dreieck ABC der Abbildung ist m(B̂) = 90° und m(Â) = {a}°. Wie groß ist m(Ĉ) in Grad?"],
      [["Dik üçgende iki dar açının toplamı 90°", "In a right triangle the two acute angles add up to 90°", "Im rechtwinkligen Dreieck ergeben die spitzen Winkel zusammen 90°"], ["m(Ĉ) = 90° − {a}° = {y}°", "m(Ĉ) = 90° − {a}° = {y}°", "m(Ĉ) = 90° − {a}° = {y}°"]],
      { figure: (u, f) => ucgen(f, acidan(u.a, 90), { ac: [der(u.a), "", "?"], not: dil(f, "B köşesinde dik açı", "right angle at B", "rechter Winkel bei B") }) }),
    // 5: oranlı açılar
    K({ p: ar(1, 3), q: ar(2, 4), r: ar(3, 7) }, "180 * r / (p + q + r)", ["180 * q / (p + q + r)", "180 * p / (p + q + r)", "180 / (p + q + r)", "90"], ["p < q", "q < r", "180 % (p + q + r) == 0", "180 * r / (p + q + r) < 180", "180 * r / (p + q + r) != 90"],
      ["Bir üçgenin açıları {p}, {q} ve {r} sayılarıyla orantılıdır (şekil). En büyük açı kaç derecedir?", "The angles of a triangle are in the ratio {p} : {q} : {r} (figure). What is the largest angle in degrees?", "Die Winkel eines Dreiecks stehen im Verhältnis {p} : {q} : {r} (Abbildung). Wie groß ist der größte Winkel in Grad?"],
      [["Açılar {p}k, {q}k, {r}k ⇒ {=p+q+r}k = 180° ⇒ k = {=180/(p+q+r)}°", "Angles {p}k, {q}k, {r}k ⇒ {=p+q+r}k = 180° ⇒ k = {=180/(p+q+r)}°", "Winkel {p}k, {q}k, {r}k ⇒ {=p+q+r}k = 180° ⇒ k = {=180/(p+q+r)}°"], ["En büyük: {r}k = {y}°", "Largest: {r}k = {y}°", "Größter: {r}k = {y}°"]],
      { figure: (u, f) => { const k = 180 / (u.p + u.q + u.r); return ucgen(f, acidan(u.p * k, u.q * k), { ac: [u.p + "k", u.q + "k", u.r + "k"], not: dil(f, "açılar orantılı", "angles in proportion", "Winkel im Verhältnis") }); } }),
  ]);

  kalip("mat-9-ucgen-kenar-karar-zor", "mat-geometri", 9, 3, [
    // 1: en büyük açı C iken c'nin tam sayı değerleri
    K({ a: ar(3, 9), b: ar(4, 12) }, "a + b - 1 - max(a, b)", ["a + b - 1", "min(a, b)", "max(a, b) - 1", "2 * min(a, b) - 1"], ["a != b", "min(a, b) >= 3"],
      ["Şekildeki ABC üçgeninde |BC| = {a} cm, |AC| = {b} cm ve en büyük açı Ĉ dir. |AB| = c nin alabileceği kaç tam sayı değeri vardır?", "In triangle ABC in the figure, |BC| = {a} cm, |AC| = {b} cm and Ĉ is the largest angle. How many integer values can |AB| = c take?", "Im Dreieck ABC der Abbildung ist |BC| = {a} cm, |AC| = {b} cm und Ĉ der größte Winkel. Wie viele ganzzahlige Werte kann |AB| = c annehmen?"],
      [["En büyük açı karşısında en uzun kenar: c > {=max(a,b)}; üçgen eşitsizliği: c < {=a+b}", "The longest side is opposite the largest angle: c > {=max(a,b)}; triangle inequality: c < {=a+b}", "Dem größten Winkel liegt die längste Seite gegenüber: c > {=max(a,b)}; Dreiecksungleichung: c < {=a+b}"], ["{=max(a,b)+1} ≤ c ≤ {=a+b-1}: {y} değer", "{=max(a,b)+1} ≤ c ≤ {=a+b-1}: {y} values", "{=max(a,b)+1} ≤ c ≤ {=a+b-1}: {y} Werte"]],
      { figure: (u, f) => ucgen(f, kenardan(u.a, u.b, (Math.max(u.a, u.b) + u.a + u.b) / 2), { kn: ["c", cm(u.a), cm(u.b)], ac: ["", "", dil(f, "en büyük", "largest", "größter")] }) }),
    // 2: ortak kenarlı iki üçgen (dörtgenin köşegeni)
    K({ a: ar(3, 8), b: ar(6, 12), c: ar(4, 9), e: ar(7, 14) }, "min(a + b, c + e) - max(b - a, e - c) - 1", ["min(a + b, c + e) - max(b - a, e - c)", "min(a + b, c + e) - max(b - a, e - c) + 1", "a + b - (b - a) - 1", "c + e - (e - c) - 1"], ["b > a", "e > c", "min(a + b, c + e) - max(b - a, e - c) - 1 >= 2", "a + b - (b - a) - 1 != c + e - (e - c) - 1", "a + b - (b - a) - 1 != min(a + b, c + e) - max(b - a, e - c) - 1", "c + e - (e - c) - 1 != min(a + b, c + e) - max(b - a, e - c) - 1", "a + b - (b - a) - 1 != min(a + b, c + e) - max(b - a, e - c)", "c + e - (e - c) - 1 != min(a + b, c + e) - max(b - a, e - c)", "a + b - (b - a) - 1 != min(a + b, c + e) - max(b - a, e - c) + 1", "c + e - (e - c) - 1 != min(a + b, c + e) - max(b - a, e - c) + 1"],
      ["Şekildeki ABCD dörtgeninde |AB| = {a}, |BC| = {b}, |CD| = {c}, |DA| = {e} birimdir. |AC| köşegeninin alabileceği kaç tam sayı değeri vardır?", "In quadrilateral ABCD in the figure, |AB| = {a}, |BC| = {b}, |CD| = {c}, |DA| = {e} units. How many integer values can the diagonal |AC| take?", "Im Viereck ABCD der Abbildung ist |AB| = {a}, |BC| = {b}, |CD| = {c}, |DA| = {e} Einheiten. Wie viele ganzzahlige Werte kann die Diagonale |AC| annehmen?"],
      [["ABC: {=b-a} < |AC| < {=a+b}; ACD: {=e-c} < |AC| < {=c+e}", "ABC: {=b-a} < |AC| < {=a+b}; ACD: {=e-c} < |AC| < {=c+e}", "ABC: {=b-a} < |AC| < {=a+b}; ACD: {=e-c} < |AC| < {=c+e}"], ["Ortak: {=max(b-a,e-c)} < |AC| < {=min(a+b,c+e)} ⇒ {y} tam sayı", "Common: {=max(b-a,e-c)} < |AC| < {=min(a+b,c+e)} ⇒ {y} integers", "Gemeinsam: {=max(b-a,e-c)} < |AC| < {=min(a+b,c+e)} ⇒ {y} ganze Zahlen"]],
      { figure: (u, f) => { const s = f.svg(300, 210), A = [40, 110], C = [260, 110], B = [120, 190], D = [160, 24]; s.add(f.poly([A, B, C, D], "liq"), f.line(A[0], A[1], B[0], B[1], "ln"), f.line(B[0], B[1], C[0], C[1], "ln"), f.line(C[0], C[1], D[0], D[1], "ln"), f.line(D[0], D[1], A[0], A[1], "ln"), f.line(A[0], A[1], C[0], C[1], "dash")); [[A, "A", -12, 4], [B, "B", 0, 16], [C, "C", 12, 4], [D, "D", 0, -8]].forEach(([p, t, dx, dy]) => s.add(et(f, p[0] + dx, p[1] + dy, t, { size: 12, cls: "b" }))); s.add(et(f, 68, 160, String(u.a), { size: 11, cls: "b", halo: true }), et(f, 204, 164, String(u.b), { size: 11, cls: "b", halo: true }), et(f, 222, 60, String(u.c), { size: 11, cls: "b", halo: true }), et(f, 88, 58, String(u.e), { size: 11, cls: "b", halo: true }), et(f, 150, 104, "?", { size: 12, cls: "b", halo: true })); return s; } }),
    // 3: benzerlik, taban paralel kesen
    K({ p: ar(2, 6), q: ar(2, 8), k: ar(2, 5) }, "k * (p + q)", ["k * q", "k * p", "k * (p + q) / 2", "k * (p + q) + p"], ["k * q != k * p", "k * (p + q) / 2 != k * p", "k * (p + q) / 2 != k * q"],
      ["Şekildeki ABC üçgeninde DE ∥ BC, |AD| = {p} cm, |DB| = {q} cm ve |DE| = {=k*p} cm dir. |BC| kaç cm dir?", "In triangle ABC in the figure, DE ∥ BC, |AD| = {p} cm, |DB| = {q} cm and |DE| = {=k*p} cm. What is |BC| in cm?", "Im Dreieck ABC der Abbildung ist DE ∥ BC, |AD| = {p} cm, |DB| = {q} cm und |DE| = {=k*p} cm. Wie lang ist |BC| in cm?"],
      [["ADE ∼ ABC: |AD| / |AB| = |DE| / |BC|", "ADE ∼ ABC: |AD| / |AB| = |DE| / |BC|", "ADE ∼ ABC: |AD| / |AB| = |DE| / |BC|"], ["{p} / {=p+q} = {=k*p} / |BC| ⇒ |BC| = {y}", "{p} / {=p+q} = {=k*p} / |BC| ⇒ |BC| = {y}", "{p} / {=p+q} = {=k*p} / |BC| ⇒ |BC| = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 210), A = [130, 24], B = [30, 190], C = [270, 190], t = u.p / (u.p + u.q), D = ic(A, B, t), E = ic(A, C, t); s.add(f.poly([A, B, C], "liq"), f.line(A[0], A[1], B[0], B[1], "ln"), f.line(B[0], B[1], C[0], C[1], "ln"), f.line(C[0], C[1], A[0], A[1], "ln"), f.line(D[0], D[1], E[0], E[1], "plot")); [[A, "A", 0, -8], [B, "B", -10, 14], [C, "C", 10, 14], [D, "D", -12, 2], [E, "E", 12, 2]].forEach(([p, tt, dx, dy]) => s.add(et(f, p[0] + dx, p[1] + dy, tt, { size: 12, cls: "b" }))); const m1 = od(A, D), m2 = od(D, B); s.add(et(f, m1[0] - 14, m1[1] + 4, String(u.p), { size: 11, cls: "b", a: "end", halo: true }), et(f, m2[0] - 14, m2[1] + 4, String(u.q), { size: 11, cls: "b", a: "end", halo: true }), et(f, (D[0] + E[0]) / 2, D[1] - 6, String(u.k * u.p), { size: 11, cls: "b", halo: true }), et(f, 150, 206, "?", { size: 12, cls: "b" })); return s; } }),
    // 4: ikizkenar üçgenin çevresi (tek olasılık)
    K({ a: ar(2, 6), b: ar(5, 15) }, "2 * b + a", ["2 * a + b", "a + b", "2 * b + a + 2 * a + b", "3 * b"], ["b >= 2 * a", "2 * a + b != a + b"],
      ["Bir ikizkenar üçgenin iki kenarı {a} cm ve {b} cm dir (şekil). Bu üçgenin çevresi kaç cm dir?", "Two sides of an isosceles triangle are {a} cm and {b} cm (figure). What is its perimeter in cm?", "Zwei Seiten eines gleichschenkligen Dreiecks sind {a} cm und {b} cm lang (Abbildung). Wie groß ist sein Umfang in cm?"],
      [["{a}, {a}, {b} olamaz: {a} + {a} = {=2*a} ≤ {b} (üçgen eşitsizliği)", "{a}, {a}, {b} is impossible: {a} + {a} = {=2*a} ≤ {b} (triangle inequality)", "{a}, {a}, {b} ist unmöglich: {a} + {a} = {=2*a} ≤ {b} (Dreiecksungleichung)"], ["Kenarlar {b}, {b}, {a}: çevre {y}", "Sides {b}, {b}, {a}: perimeter {y}", "Seiten {b}, {b}, {a}: Umfang {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 200), L = (x) => 30 + x * (240 / (2 * u.a + 0.001 > u.b ? 2 * u.a : u.b)); s.add(et(f, 150, 18, dil(f, "iki olasılık", "two possibilities", "zwei Möglichkeiten"), { size: 11, cls: "mut" })); const y1 = 60, y2 = 140, c = L(0); s.add(f.line(c, y1, L(u.a), y1, "plot"), f.line(L(u.a), y1, L(2 * u.a), y1, "plot"), f.line(c, y1 + 14, L(u.b), y1 + 14, "ln"), et(f, (c + L(2 * u.a)) / 2, y1 - 8, u.a + " + " + u.a, { size: 11 }), et(f, (c + L(u.b)) / 2, y1 + 30, String(u.b), { size: 11 }), et(f, 150, y2 - 16, u.b + ", " + u.b + ", " + u.a + " ?", { size: 12, cls: "b" }), et(f, 150, y2 + 10, u.a + ", " + u.a + ", " + u.b + " ?", { size: 12, cls: "b" }), et(f, 150, y2 + 40, dil(f, "iki kısa kenar uzun kenarı aşmalı", "the two short sides must exceed the long one", "die kurzen Seiten müssen die lange übertreffen"), { size: 11, cls: "mut" })); return s; } }),
    // 5: cebirsel açılar
    K({ a: ar(5, 40, 5), b: ar(0, 30, 5), c: ar(5, 40, 5) }, "2 * (180 - a - b + c) / 6 + b", ["(180 - a - b + c) / 6", "(180 - a - b + c) / 6 + a", "3 * (180 - a - b + c) / 6 - c", "2 * (180 - a - b + c) / 6"], ["(180 - a - b + c) % 6 == 0", "3 * (180 - a - b + c) / 6 - c > 0"],
      ["Şekildeki ABC üçgeninde m(Â) = (x + {a})°, m(B̂) = (2x{if:b > 0| + {b}|})° ve m(Ĉ) = (3x − {c})° dir. m(B̂) kaç derecedir?", "In triangle ABC in the figure, m(Â) = (x + {a})°, m(B̂) = (2x{if:b > 0| + {b}|})° and m(Ĉ) = (3x − {c})°. What is m(B̂) in degrees?", "Im Dreieck ABC der Abbildung ist m(Â) = (x + {a})°, m(B̂) = (2x{if:b > 0| + {b}|})° und m(Ĉ) = (3x − {c})°. Wie groß ist m(B̂) in Grad?"],
      [["Toplam: 6x + {=a+b-c} = 180 ⇒ x = {=(180-a-b+c)/6}", "Sum: 6x + {=a+b-c} = 180 ⇒ x = {=(180-a-b+c)/6}", "Summe: 6x + {=a+b-c} = 180 ⇒ x = {=(180-a-b+c)/6}"], ["m(B̂) = 2 · {=(180-a-b+c)/6}{if:b > 0| + {b}|} = {y}°", "m(B̂) = 2 · {=(180-a-b+c)/6}{if:b > 0| + {b}|} = {y}°", "m(B̂) = 2 · {=(180-a-b+c)/6}{if:b > 0| + {b}|} = {y}°"]],
      { figure: (u, f) => { const x = (180 - u.a - u.b + u.c) / 6; return ucgen(f, acidan(x + u.a, 2 * x + u.b), { ac: ["Â", "B̂", "Ĉ"], not: "Â = (x + " + u.a + ")°,  B̂ = (2x" + (u.b ? " + " + u.b : "") + ")°,  Ĉ = (3x − " + u.c + ")°" }); } }),
  ]);
})();
