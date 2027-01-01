// MATEMATİK · 12. sınıf (Maarif MAT.12 Polinom Fonksiyonlar): değer tablosu verilen polinomlar. Tablodaki sıfırlardan
// çarpanlar ve dışarıdaki bir değer, işaret değişiminden en az kök sayısı, tablodan ikinci derece katsayıları, çarpanlı
// polinomda değer, iki polinomun işlemleri, tablodan üçüncü kök, sıfır ve işaret değişimi birlikte, üç noktadan ikinci
// derece, katsayı toplamları, ikinci farklar, yatay doğruyla kök sayısı, iki polinomun çarpımı ve üçüncü farklarla
// tahmin; açık uçlu (#305). Kök-katsayı bağıntıları kullanılmaz. Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-12-polinom-tablo.js polinomu kurup tabloyu yeniden hesaplayarak ve işaretleri sayarak bulur.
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
  // değer tablosu; altında tablodaki değerlerin noktaları (nokta: hangi satırın çizileceği, null: çizim yok)
  const degerler = (f, xs, satirlar, { nokta = 0, ad } = {}) => {
    const rows = [["x", ...xs], ...satirlar], ilk = 62, en = Math.max(38, Math.min(46, 250 / xs.length)), boy = 28, W = Math.max(320, ilk + en * xs.length + 10), tH = boy * rows.length + 10, pH = nokta === null ? 0 : 150, s = f.svg(W, tH + pH);
    rows.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 4 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 4 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: j ? 11 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (nokta === null) return s;
    const m0 = Math.max(1, ...satirlar[nokta].slice(1).filter((t) => typeof t === "number").map(Math.abs)), kk = m0 / 8, ys = satirlar[nokta].slice(1).map((t) => (typeof t === "number" ? kk * Math.asinh(t / kk) : t)), vals = ys.filter((t) => typeof t === "number"), lo = Math.min(0, ...vals), hi = Math.max(0, ...vals), pay = (hi - lo) * 0.12 || 1;
    const X = (i) => ilk + 4 + (i + 0.5) * en, T = tH + 14, B = tH + pH - 10, Y = (y) => B - ((y - lo + pay) / (hi - lo + 2 * pay)) * (B - T), y0 = Y(0);
    s.add(f.arrow(ilk - 10, y0, W - 6, y0, "ln", 7), et(f, 8, y0 + 4, ad || satirlar[nokta][0], { size: 11, cls: "mut", a: "start" }));
    xs.forEach((x, i) => { s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin")); const t = ys[i]; if (typeof t === "number") s.add(f.line(X(i), y0, X(i), Y(t), "dash"), f.dot(X(i), Y(t), 3.5)); });
    return s;
  };
  const sira = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const kupDeg = (a, r1, r2, r3) => (x) => a * (x - r1) * (x - r2) * (x - r3);
  const yarim = (k1, k2, k3, K = 0) => (x) => (2 * x - 2 * k1 - 1) * (2 * x - 2 * k2 - 1) * (2 * x - 2 * k3 - 1) + K;
  const ic = (k) => `if(${k} >= 0, if(${k} <= 5, 1, 0), 0)`;
  const P_ = (f) => "P(x)";

  // ---------- 1) kolay ----------
  kalip("mat-12-polinom-tablo-kolay", "mat-polinom", 12, 1, [
    // 1: tablodaki sıfırlardan çarpanlar, tablo dışında değer
    K({ r1: ar(-2, 0), g1: ar(1, 2), g2: ar(1, 2), r2: "r1 + g1", r3: "r2 + g2", a: v(1, 2), k: ar(2, 3), t: "r3 + k" }, "a * (t - r1) * (t - r2) * (t - r3)", ["(t - r1) * (t - r2) * (t - r3)", "abs(a * (t + r1) * (t + r2) * (t + r3))", "a * t * t * t", "a * (t - r1) * (t - r2) * (t - r3) + a"], [],
      ["Tabloda baş katsayısı {a} olan üçüncü dereceden P(x) polinomunun bazı değerleri verilmiştir. P({t}) kaçtır?", "The table gives some values of the cubic P(x) with leading coefficient {a}. What is P({t})?", "Die Tabelle zeigt einige Werte des Polynoms dritten Grades P(x) mit Leitkoeffizient {a}. Wie groß ist P({t})?"],
      [["Tabloda P = 0 olan x değerleri kökler: {r1}, {r2}, {r3}", "The x-values with P = 0 are the roots: {r1}, {r2}, {r3}", "Die x-Werte mit P = 0 sind die Nullstellen: {r1}, {r2}, {r3}"], "P({t}) = {a} · {=t-r1} · {=t-r2} · {=t-r3} = {y}"],
      { figure: (u, f) => { const xs = sira(u.r1 - 1, u.r3 + 1), P = kupDeg(u.a, u.r1, u.r2, u.r3); return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
    // 2: işaret değişimlerinden en az kök sayısı
    K({ k1: ar(-2, 1), d1: ar(1, 2), d2: ar(1, 3), k2: "k1 + d1", k3: "k2 + d2" }, `${ic("k1")} + ${ic("k2")} + ${ic("k3")}`, ["if(y == 3, 2, 3)", "if(y == 1, 2, 1)", "4"], ["k3 <= 7"],
      ["Tabloda bir P(x) polinomunun 0'dan 6'ya kadar tam sayılardaki değerleri verilmiştir. Polinom fonksiyonları süreklidir. Tabloya göre P(x) = 0 denkleminin 0 < x < 6 aralığında en az kaç kökü vardır?", "The table gives the values of a polynomial P(x) at the integers from 0 to 6. Polynomial functions are continuous. By the table, at least how many roots does P(x) = 0 have with 0 < x < 6?", "Die Tabelle zeigt die Werte eines Polynoms P(x) an den ganzen Zahlen von 0 bis 6. Polynomfunktionen sind stetig. Wie viele Lösungen hat P(x) = 0 laut Tabelle mit 0 < x < 6 mindestens?"],
      [["Ardışık iki değerin işareti değişiyorsa aralarında en az bir kök vardır.", "If two neighbouring values have opposite signs, there is at least one root between them.", "Wechseln zwei benachbarte Werte das Vorzeichen, liegt dazwischen mindestens eine Nullstelle."], ["İşaret değişimi sayısı: {y}", "Number of sign changes: {y}", "Anzahl der Vorzeichenwechsel: {y}"]],
      { figure: (u, f) => { const xs = sira(0, 6), P = yarim(u.k1, u.k2, u.k3); return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
    // 3: x² + bx + c tablodan
    K({ b: ar(-6, 4), c: ar(-5, 8), p0: "c", p1: "1 + b + c" }, "9 + 3 * b + c", ["3 + b + c", "9 + b + c", "3 * (1 + b + c)", "9 + 3 * b"], [],
      ["Tabloda P(x) = x² + bx + c polinomunun iki değeri verilmiştir. P(3) kaçtır?", "The table gives two values of P(x) = x² + bx + c. What is P(3)?", "Die Tabelle zeigt zwei Werte von P(x) = x² + bx + c. Wie groß ist P(3)?"],
      [["P(0) = c = {c}; P(1) = 1 + b + c = {p1}, b = {b}", "P(0) = c = {c}; P(1) = 1 + b + c = {p1}, b = {b}", "P(0) = c = {c}; P(1) = 1 + b + c = {p1}, b = {b}"], "P(3) = 9 + 3 · ({b}) + {c} = {y}"],
      { figure: (u, f) => degerler(f, [0, 1, 2, 3], [["P(x)", u.p0, u.p1, "?", "?"]]) }),
    // 4: çarpan ve tablo
    K({ m: ar(1, 3), n: ar(-2, 4), a: ar(-3, 2), t: v(3, 4, 5) }, "(t - a) * (m * t + n)", ["m * t + n", "t * (m * t + n)", "(t + a) * (m * t + n)", "(t - a) * (m * t + n) + m * t + n"], ["a != 0", "t != a"],
      ["P(x) = (x − {a}) · Q(x) biçiminde bir polinomdur. Tabloda Q(x) polinomunun bazı değerleri verilmiştir. P({t}) kaçtır?", "P(x) is a polynomial of the form (x − {a}) · Q(x). The table gives some values of Q(x). What is P({t})?", "P(x) ist ein Polynom der Form (x − {a}) · Q(x). Die Tabelle zeigt einige Werte von Q(x). Wie groß ist P({t})?"],
      [["Q({t}) = {=m*t+n}", "Q({t}) = {=m*t+n}", "Q({t}) = {=m*t+n}"], "P({t}) = ({t} − {a}) · {=m*t+n} = {y}"],
      { figure: (u, f) => { const xs = sira(1, 5); return degerler(f, xs, [["Q(x)", ...xs.map((x) => u.m * x + u.n)]]); } }),
    // 5: iki polinomun değerleriyle işlem
    K({ p0: ar(-4, 6), p1: ar(-4, 6), p2: ar(-4, 6), q0: ar(-4, 6), q1: ar(-4, 6), q2: ar(-4, 6) }, "p2 * q2 - (p0 + q0)", ["p2 * q2 + p0 + q0", "(p2 + q2) * (p0 + q0)", "p2 * q2 - (p1 + q1)", "p2 + q2 - p0 * q0"], ["p2 * q2 != 0"],
      ["Tabloda P(x) ve Q(x) polinomlarının bazı değerleri verilmiştir. (P · Q)(2) − (P + Q)(0) kaçtır?", "The table gives some values of the polynomials P(x) and Q(x). What is (P · Q)(2) − (P + Q)(0)?", "Die Tabelle zeigt einige Werte der Polynome P(x) und Q(x). Wie groß ist (P · Q)(2) − (P + Q)(0)?"],
      [["(P · Q)(2) = {p2} · {q2} = {=p2*q2}; (P + Q)(0) = {p0} + {q0} = {=p0+q0}", "(P · Q)(2) = {p2} · {q2} = {=p2*q2}; (P + Q)(0) = {p0} + {q0} = {=p0+q0}", "(P · Q)(2) = {p2} · {q2} = {=p2*q2}; (P + Q)(0) = {p0} + {q0} = {=p0+q0}"], "{=p2*q2} − ({=p0+q0}) = {y}"],
      { figure: (u, f) => degerler(f, [0, 1, 2], [["P(x)", u.p0, u.p1, u.p2], ["Q(x)", u.q0, u.q1, u.q2]], { nokta: null }) }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-polinom-tablo-orta", "mat-polinom", 12, 2, [
    // 1: tablodan üçüncü kök
    K({ r1: v(0, 1), g: ar(1, 2), r2: "r1 + g", r3: ar(5, 8) }, "r3", ["r3 + 1", "r1 + r2", "abs((4 - r1) * (4 - r2) * (4 - r3))", "r3 - 1"], [],
      ["Tabloda baş katsayısı 1 olan üçüncü dereceden P(x) polinomunun 0'dan 4'e kadar tam sayılardaki değerleri verilmiştir. P(x)'in tabloda görünmeyen kökü kaçtır?", "The table gives the values of the cubic P(x) with leading coefficient 1 at the integers from 0 to 4. What is the root of P(x) that is not visible in the table?", "Die Tabelle zeigt die Werte des Polynoms dritten Grades P(x) mit Leitkoeffizient 1 an den ganzen Zahlen von 0 bis 4. Welche Nullstelle ist in der Tabelle nicht zu sehen?"],
      [["Görünen kökler {r1} ve {r2}: P(x) = (x − {r1})(x − {r2})(x − t)", "Visible roots {r1} and {r2}: P(x) = (x − {r1})(x − {r2})(x − t)", "Sichtbare Nullstellen {r1} und {r2}: P(x) = (x − {r1})(x − {r2})(x − t)"], ["P(4) = {=4-r1} · {=4-r2} · (4 − t) = {=(4-r1)*(4-r2)*(4-r3)}; t = {y}", "P(4) = {=4-r1} · {=4-r2} · (4 − t) = {=(4-r1)*(4-r2)*(4-r3)}; t = {y}", "P(4) = {=4-r1} · {=4-r2} · (4 − t) = {=(4-r1)*(4-r2)*(4-r3)}; t = {y}"]],
      { figure: (u, f) => { const xs = sira(0, 4), P = kupDeg(1, u.r1, u.r2, u.r3); return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
    // 2: tabloda sıfır ve işaret değişimi birlikte
    K({ k1: ar(-1, 1), z: ar(2, 4), k2: ar(4, 7) }, `${ic("k1")} + 1 + ${ic("k2")}`, ["if(y == 3, 2, 3)", "if(y == 1, 2, 1)", "4"], ["k1 + 1 <= z - 1", "k2 >= z + 1"],
      ["Tabloda bir P(x) polinomunun 0'dan 6'ya kadar tam sayılardaki değerleri verilmiştir. Tabloya göre P(x) = 0 denkleminin 0 ≤ x ≤ 6 aralığında en az kaç kökü vardır?", "The table gives the values of a polynomial P(x) at the integers from 0 to 6. By the table, at least how many roots does P(x) = 0 have with 0 ≤ x ≤ 6?", "Die Tabelle zeigt die Werte eines Polynoms P(x) an den ganzen Zahlen von 0 bis 6. Wie viele Lösungen hat P(x) = 0 laut Tabelle mit 0 ≤ x ≤ 6 mindestens?"],
      [["P = 0 olan her x bir köktür; işaret değiştiren her ardışık çiftin arasında da en az bir kök vardır.", "Each x with P = 0 is a root; each neighbouring pair with opposite signs has at least one root between them.", "Jedes x mit P = 0 ist eine Nullstelle; zwischen jedem Nachbarpaar mit Vorzeichenwechsel liegt mindestens eine."], ["Toplam: {y}", "Total: {y}", "Insgesamt: {y}"]],
      { figure: (u, f) => { const xs = sira(0, 6), P = (x) => (2 * x - 2 * u.k1 - 1) * (x - u.z) * (2 * x - 2 * u.k2 - 1); return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
    // 3: üç noktadan ikinci derece
    K({ a: v(-2, -1, 1, 2, 3), b: ar(-5, 5), c: ar(-5, 5), P0: "c", P1: "a + b + c", P2: "4 * a + 2 * b + c" }, "25 * a + 5 * b + c", ["P2 + 3 * (P2 - P1)", "25 * a + 5 * b", "5 * a + 5 * b + c"], [],
      ["Tabloda ikinci dereceden bir P(x) polinomunun üç değeri verilmiştir. P(5) kaçtır?", "The table gives three values of a quadratic P(x). What is P(5)?", "Die Tabelle zeigt drei Werte eines quadratischen Polynoms P(x). Wie groß ist P(5)?"],
      [["P(x) = ax² + bx + c: c = {P0}; a + b = {=P1-P0}; 4a + 2b = {=P2-P0}", "P(x) = ax² + bx + c: c = {P0}; a + b = {=P1-P0}; 4a + 2b = {=P2-P0}", "P(x) = ax² + bx + c: c = {P0}; a + b = {=P1-P0}; 4a + 2b = {=P2-P0}"], ["a = {a}, b = {b}; P(5) = 25 · {a} + 5 · {b} + {c} = {y}", "a = {a}, b = {b}; P(5) = 25 · {a} + 5 · {b} + {c} = {y}", "a = {a}, b = {b}; P(5) = 25 · {a} + 5 · {b} + {c} = {y}"]],
      { figure: (u, f) => degerler(f, [0, 1, 2], [["P(x)", u.P0, u.P1, u.P2]]) }),
    // 4: x³ + bx² + cx + d için b + c
    K({ b: ar(-5, 5), c: ar(-5, 5), d: ar(-6, 6), P0: "d", P1: "1 + b + c + d", Pm: "-1 + b - c + d" }, "b + c", ["P1 - d", "P1 - 1", "P1 + Pm", "P1 - d + 1"], [],
      ["Tabloda P(x) = x³ + bx² + cx + d polinomunun üç değeri verilmiştir. b + c kaçtır?", "The table gives three values of P(x) = x³ + bx² + cx + d. What is b + c?", "Die Tabelle zeigt drei Werte von P(x) = x³ + bx² + cx + d. Wie groß ist b + c?"],
      [["P(0) = d = {d}", "P(0) = d = {d}", "P(0) = d = {d}"], "P(1) = 1 + b + c + d = {P1}; b + c = {P1} − 1 − ({d}) = {y}"],
      { figure: (u, f) => degerler(f, [-1, 0, 1], [["P(x)", u.Pm, u.P0, u.P1]]) }),
    // 5: ikinci farklardan baş katsayı
    K({ a: ar(1, 4), b: ar(-6, 6), c: ar(-5, 5) }, "a", ["2 * a", "a + b", "3 * a + b", "a + 1"], [],
      ["Tabloda ikinci dereceden bir P(x) = ax² + bx + c polinomunun 1'den 5'e kadar tam sayılardaki değerleri verilmiştir. Ardışık değerlerin farkları ve bu farkların farkları incelenerek a bulunabilir. a kaçtır?", "The table gives the values of a quadratic P(x) = ax² + bx + c at the integers from 1 to 5. Looking at the differences of neighbouring values and the differences of those differences gives a. What is a?", "Die Tabelle zeigt die Werte eines quadratischen Polynoms P(x) = ax² + bx + c an den ganzen Zahlen von 1 bis 5. Aus den Differenzen benachbarter Werte und deren Differenzen erhält man a. Wie groß ist a?"],
      [["Birinci farklar: P(x + 1) − P(x) = 2ax + a + b", "First differences: P(x + 1) − P(x) = 2ax + a + b", "Erste Differenzen: P(x + 1) − P(x) = 2ax + a + b"], ["İkinci farklar sabittir: 2a = {=2*a}; a = {y}", "The second differences are constant: 2a = {=2*a}; a = {y}", "Die zweiten Differenzen sind konstant: 2a = {=2*a}; a = {y}"]],
      { figure: (u, f) => { const xs = sira(1, 5), P = (x) => u.a * x * x + u.b * x + u.c; return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-polinom-tablo-zor", "mat-polinom", 12, 3, [
    // 1: baş katsayı ve üçüncü kök bilinmiyor
    K({ r1: v(0, 1), r2: "r1 + 2", a: v(1, 2, 3), r3: ar(5, 8), m: "r1 + 1", t: "r2 + 1", Pm: "a * (m - r1) * (m - r2) * (m - r3)", Pt: "a * (t - r1) * (t - r2) * (t - r3)", s: "r3 + 2" }, "a * (s - r1) * (s - r2) * (s - r3)", ["(s - r1) * (s - r2) * (s - r3)", "a * (s - r1) * (s - r2)", "abs(Pt) + abs(Pm)", "2 * a * (s - r1) * (s - r2) * (s - r3)"], [],
      ["Tabloda üçüncü dereceden bir P(x) polinomunun bazı değerleri verilmiştir; P'nin bir kökü tabloda görünmemektedir. P({s}) kaçtır?", "The table gives some values of a cubic P(x); one root of P is not visible in the table. What is P({s})?", "Die Tabelle zeigt einige Werte eines Polynoms dritten Grades P(x); eine Nullstelle ist nicht zu sehen. Wie groß ist P({s})?"],
      [["P(x) = a(x − {r1})(x − {r2})(x − t); P({m}) = {Pm} ve P({t}) = {Pt}", "P(x) = a(x − {r1})(x − {r2})(x − t); P({m}) = {Pm} and P({t}) = {Pt}", "P(x) = a(x − {r1})(x − {r2})(x − t); P({m}) = {Pm} und P({t}) = {Pt}"], ["İki denklemden a = {a}, t = {r3}; P({s}) = {a} · {=s-r1} · {=s-r2} · 2 = {y}", "From the two equations a = {a}, t = {r3}; P({s}) = {a} · {=s-r1} · {=s-r2} · 2 = {y}", "Aus beiden Gleichungen a = {a}, t = {r3}; P({s}) = {a} · {=s-r1} · {=s-r2} · 2 = {y}"]],
      { figure: (u, f) => degerler(f, [u.r1, u.m, u.r2, u.t], [["P(x)", 0, u.Pm, 0, u.Pt]]) }),
    // 2: ikinci dereceden bölene göre kalan
    K({ p: ar(-2, 0), g: ar(2, 3), q: "p + g", s: ar(4, 6), m: ar(-3, 3), n: ar(1, 9) }, "n", ["m * p + n", "m * q + n", "m + n", "n + s"], ["m != 0"],
      ["Tabloda P(x) = (x − {p})(x − {q})(x − {s}) + mx + n polinomunun bazı değerleri verilmiştir. P(x) polinomunun (x − {p})(x − {q}) ile bölümünden kalan mx + n ise n kaçtır?", "The table gives some values of P(x) = (x − {p})(x − {q})(x − {s}) + mx + n. If the remainder when P(x) is divided by (x − {p})(x − {q}) is mx + n, what is n?", "Die Tabelle zeigt einige Werte von P(x) = (x − {p})(x − {q})(x − {s}) + mx + n. Ist der Rest bei Division von P(x) durch (x − {p})(x − {q}) gleich mx + n, wie groß ist n?"],
      [["P({p}) = m · {p} + n = {=m*p+n}; P({q}) = m · {q} + n = {=m*q+n}", "P({p}) = m · {p} + n = {=m*p+n}; P({q}) = m · {q} + n = {=m*q+n}", "P({p}) = m · {p} + n = {=m*p+n}; P({q}) = m · {q} + n = {=m*q+n}"], ["Çıkarınca m = {m}; n = {y}", "Subtracting gives m = {m}; n = {y}", "Subtraktion ergibt m = {m}; n = {y}"]],
      { figure: (u, f) => { const xs = [u.p, u.p + 1, u.q], P = (x) => (x - u.p) * (x - u.q) * (x - u.s) + u.m * x + u.n; return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
    // 3: P(x) = K denkleminin en az kök sayısı
    K({ k1: ar(-2, 1), d1: ar(1, 2), d2: ar(1, 3), k2: "k1 + d1", k3: "k2 + d2", Kk: ar(3, 12) }, `${ic("k1")} + ${ic("k2")} + ${ic("k3")}`, ["if(y == 3, 2, 3)", "if(y == 1, 2, 1)", "4"], ["k3 <= 7"],
      ["Tabloda bir P(x) polinomunun 0'dan 6'ya kadar tam sayılardaki değerleri verilmiştir. Tabloya göre P(x) = {Kk} denkleminin 0 < x < 6 aralığında en az kaç kökü vardır?", "The table gives the values of a polynomial P(x) at the integers from 0 to 6. By the table, at least how many roots does P(x) = {Kk} have with 0 < x < 6?", "Die Tabelle zeigt die Werte eines Polynoms P(x) an den ganzen Zahlen von 0 bis 6. Wie viele Lösungen hat P(x) = {Kk} laut Tabelle mit 0 < x < 6 mindestens?"],
      [["P(x) − {Kk} değerlerine bakılır: her değerden {Kk} çıkarılır.", "Look at P(x) − {Kk}: subtract {Kk} from each value.", "Man betrachtet P(x) − {Kk}: von jedem Wert {Kk} abziehen."], ["P(x) − {Kk} işaret değişimi sayısı: {y}", "Sign changes of P(x) − {Kk}: {y}", "Vorzeichenwechsel von P(x) − {Kk}: {y}"]],
      { figure: (u, f) => { const xs = sira(0, 6), P = yarim(u.k1, u.k2, u.k3, u.Kk); return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
    // 4: iki polinomu tablodan kurup çarpım
    K({ a: v(1, 2), b: ar(-3, 3), c: ar(-3, 4), m: v(-2, -1, 1, 2), n: ar(-3, 4), t: v(3, 4) }, "(a * t * t + b * t + c) * (m * t + n)", ["(a * t * t + b * t + c) + (m * t + n)", "(a * t * t + c) * (m * t + n)", "(a * t * t + b * t + c) * m * t", "(a + b + c) * (m + n) * t"], [],
      ["Tabloda ikinci dereceden P(x) polinomunun ve birinci dereceden Q(x) polinomunun bazı değerleri verilmiştir. (P · Q)({t}) kaçtır?", "The table gives some values of the quadratic P(x) and the linear Q(x). What is (P · Q)({t})?", "Die Tabelle zeigt einige Werte des quadratischen Polynoms P(x) und des linearen Polynoms Q(x). Wie groß ist (P · Q)({t})?"],
      [["P(x) = {a}x² + ({b})x + {c}; Q(x) = {m}x + {n}", "P(x) = {a}x² + ({b})x + {c}; Q(x) = {m}x + {n}", "P(x) = {a}x² + ({b})x + {c}; Q(x) = {m}x + {n}"], "P({t}) · Q({t}) = {=a*t*t+b*t+c} · {=m*t+n} = {y}"],
      { figure: (u, f) => { const xs = [0, 1, 2]; return degerler(f, xs, [["P(x)", ...xs.map((x) => u.a * x * x + u.b * x + u.c)], ["Q(x)", u.n, u.m + u.n, "?"]], { nokta: null }); } }),
    // 5: üçüncü farklarla sonraki değer
    K({ a: v(1, 2), b: ar(-3, 3), c: ar(-4, 4), d: ar(-5, 5), P2: "8 * a + 4 * b + 2 * c + d", P3: "27 * a + 9 * b + 3 * c + d", P4: "64 * a + 16 * b + 4 * c + d" }, "125 * a + 25 * b + 5 * c + d", ["P4 + (P4 - P3) + ((P4 - P3) - (P3 - P2))", "125 * a + 25 * b + 5 * c", "2 * P4 - P3", "P4 + 6 * a"], [],
      ["Tabloda üçüncü dereceden bir P(x) polinomunun 0'dan 4'e kadar tam sayılardaki değerleri verilmiştir. Üçüncü dereceden polinomlarda üçüncü farklar sabittir. P(5) kaçtır?", "The table gives the values of a cubic P(x) at the integers from 0 to 4. For cubics, the third differences are constant. What is P(5)?", "Die Tabelle zeigt die Werte eines Polynoms dritten Grades P(x) an den ganzen Zahlen von 0 bis 4. Bei Polynomen dritten Grades sind die dritten Differenzen konstant. Wie groß ist P(5)?"],
      [["Üçüncü fark sabit: 6a = {=6*a}", "Constant third difference: 6a = {=6*a}", "Konstante dritte Differenz: 6a = {=6*a}"], ["Farklar tablosu bir adım uzatılır: P(5) = {y}", "Extend the difference table by one step: P(5) = {y}", "Die Differenzentabelle um einen Schritt verlängern: P(5) = {y}"]],
      { figure: (u, f) => { const xs = sira(0, 4), P = (x) => u.a * x ** 3 + u.b * x * x + u.c * x + u.d; return degerler(f, xs, [["P(x)", ...xs.map(P)]]); } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-polinom-tablo", "mat-polinom", 12, 2, [
    // 1: ikinci derece üç değerden
    { vars: { a: v(-2, -1, 1, 2), b: ar(-5, 5), c: ar(-5, 5) }, where: [],
      text: ["Tabloda ikinci dereceden bir P(x) = ax² + bx + c polinomunun üç değeri verilmiştir.", "The table gives three values of a quadratic P(x) = ax² + bx + c.", "Die Tabelle zeigt drei Werte eines quadratischen Polynoms P(x) = ax² + bx + c."],
      figure: (u, f) => degerler(f, [0, 1, 2], [["P(x)", u.c, u.a + u.b + u.c, 4 * u.a + 2 * u.b + u.c]]),
      parts: [M(["", "", ""], "c", 0, ["c kaçtır?", "What is c?", "Wie groß ist c?"], ["P(0) = c = {c}", "P(0) = c = {c}", "P(0) = c = {c}"]),
        M(["", "", ""], "a", 0, ["a kaçtır?", "What is a?", "Wie groß ist a?"], ["P(2) − 2 · P(1) + P(0) = 2a = {=2*a}; a = {a}", "P(2) − 2 · P(1) + P(0) = 2a = {=2*a}; a = {a}", "P(2) − 2 · P(1) + P(0) = 2a = {=2*a}; a = {a}"]),
        M(["", "", ""], "16 * a + 4 * b + c", 0, ["P(4) kaçtır?", "What is P(4)?", "Wie groß ist P(4)?"], ["b = {b}; P(4) = 16 · {a} + 4 · {b} + {c} = {=16*a+4*b+c}", "b = {b}; P(4) = 16 · {a} + 4 · {b} + {c} = {=16*a+4*b+c}", "b = {b}; P(4) = 16 · {a} + 4 · {b} + {c} = {=16*a+4*b+c}"])] },
    // 2: tablodan kökler
    { vars: { r1: v(0, 1), g: ar(1, 2), r2: "r1 + g", r3: ar(5, 7) }, where: [],
      text: ["Tabloda baş katsayısı 1 olan üçüncü dereceden P(x) polinomunun 0'dan 4'e kadar tam sayılardaki değerleri verilmiştir.", "The table gives the values of the cubic P(x) with leading coefficient 1 at the integers from 0 to 4.", "Die Tabelle zeigt die Werte des Polynoms dritten Grades P(x) mit Leitkoeffizient 1 an den ganzen Zahlen von 0 bis 4."],
      figure: (u, f) => { const xs = sira(0, 4), P = kupDeg(1, u.r1, u.r2, u.r3); return degerler(f, xs, [["P(x)", ...xs.map(P)]]); },
      parts: [M(["", "", ""], "r3", 0, ["Tabloda görünmeyen kök kaçtır?", "What is the root that is not visible in the table?", "Welche Nullstelle ist nicht zu sehen?"], ["P(4) = {=4-r1} · {=4-r2} · (4 − t) = {=(4-r1)*(4-r2)*(4-r3)}; t = {r3}", "P(4) = {=4-r1} · {=4-r2} · (4 − t) = {=(4-r1)*(4-r2)*(4-r3)}; t = {r3}", "P(4) = {=4-r1} · {=4-r2} · (4 − t) = {=(4-r1)*(4-r2)*(4-r3)}; t = {r3}"]),
        M(["", "", ""], "(r3 + 1 - r1) * (r3 + 1 - r2)", 0, ["P({=r3+1}) kaçtır?", "What is P({=r3+1})?", "Wie groß ist P({=r3+1})?"], ["{=r3+1-r1} · {=r3+1-r2} · 1 = {=(r3+1-r1)*(r3+1-r2)}", "{=r3+1-r1} · {=r3+1-r2} · 1 = {=(r3+1-r1)*(r3+1-r2)}", "{=r3+1-r1} · {=r3+1-r2} · 1 = {=(r3+1-r1)*(r3+1-r2)}"]),
        M(["", "", ""], "r3 - r2 - 1", 0, ["x > {r2} olan kaç tam sayı için P(x) < 0'dır?", "For how many integers x > {r2} is P(x) < 0?", "Für wie viele ganze Zahlen x > {r2} ist P(x) < 0?"], ["{r2} < x < {r3}: {=r3-r2-1} tam sayı", "{r2} < x < {r3}: {=r3-r2-1} integers", "{r2} < x < {r3}: {=r3-r2-1} ganze Zahlen"])] },
    // 3: işaret değişimi
    { vars: { k1: ar(0, 1), d1: ar(1, 2), d2: ar(1, 2), k2: "k1 + d1", k3: "k2 + d2" }, where: ["k3 <= 5"],
      text: ["Tabloda üçüncü dereceden bir P(x) polinomunun 0'dan 6'ya kadar tam sayılardaki değerleri verilmiştir.", "The table gives the values of a cubic P(x) at the integers from 0 to 6.", "Die Tabelle zeigt die Werte eines Polynoms dritten Grades P(x) an den ganzen Zahlen von 0 bis 6."],
      figure: (u, f) => { const xs = sira(0, 6), P = yarim(u.k1, u.k2, u.k3); return degerler(f, xs, [["P(x)", ...xs.map(P)]]); },
      parts: [M(["", "", ""], "3", 0, ["Tabloda ardışık değerler arasında kaç işaret değişimi vardır?", "How many sign changes are there between neighbouring values in the table?", "Wie viele Vorzeichenwechsel gibt es zwischen benachbarten Werten?"], ["{k1} ile {=k1+1}, {k2} ile {=k2+1}, {k3} ile {=k3+1} arasında: 3", "Between {k1} and {=k1+1}, {k2} and {=k2+1}, {k3} and {=k3+1}: 3", "Zwischen {k1} und {=k1+1}, {k2} und {=k2+1}, {k3} und {=k3+1}: 3"]),
        M(["", "", ""], "k1", 0, ["En küçük kök hangi iki ardışık tam sayı arasındadır? Küçük olanı yazınız.", "Between which two consecutive integers is the smallest root? Give the smaller one.", "Zwischen welchen zwei aufeinanderfolgenden ganzen Zahlen liegt die kleinste Nullstelle? Gib die kleinere an."], ["İlk işaret değişimi {k1} ile {=k1+1} arasında", "The first sign change is between {k1} and {=k1+1}", "Der erste Vorzeichenwechsel liegt zwischen {k1} und {=k1+1}"]),
        M(["", "", ""], "k3 + 1", 0, ["En büyük kök hangi iki ardışık tam sayı arasındadır? Büyük olanı yazınız.", "Between which two consecutive integers is the largest root? Give the larger one.", "Zwischen welchen zwei aufeinanderfolgenden ganzen Zahlen liegt die größte Nullstelle? Gib die größere an."], ["Son işaret değişimi {k3} ile {=k3+1} arasında", "The last sign change is between {k3} and {=k3+1}", "Der letzte Vorzeichenwechsel liegt zwischen {k3} und {=k3+1}"])] },
    // 4: farklar tablosu
    { vars: { a: ar(1, 3), b: ar(-5, 5), c: ar(-4, 4) }, where: [],
      text: ["Tabloda ikinci dereceden bir P(x) = ax² + bx + c polinomunun 1'den 4'e kadar tam sayılardaki değerleri verilmiştir.", "The table gives the values of a quadratic P(x) = ax² + bx + c at the integers from 1 to 4.", "Die Tabelle zeigt die Werte eines quadratischen Polynoms P(x) = ax² + bx + c an den ganzen Zahlen von 1 bis 4."],
      figure: (u, f) => { const xs = sira(1, 4), P = (x) => u.a * x * x + u.b * x + u.c; return degerler(f, xs, [["P(x)", ...xs.map(P)]]); },
      parts: [M(["", "", ""], "5 * a + b", 0, ["P(3) − P(2) kaçtır?", "What is P(3) − P(2)?", "Wie groß ist P(3) − P(2)?"], ["{=9*a+3*b+c} − {=4*a+2*b+c} = {=5*a+b}", "{=9*a+3*b+c} − {=4*a+2*b+c} = {=5*a+b}", "{=9*a+3*b+c} − {=4*a+2*b+c} = {=5*a+b}"]),
        M(["", "", ""], "2 * a", 0, ["İkinci farklar kaçtır?", "What are the second differences?", "Wie groß sind die zweiten Differenzen?"], ["({=5*a+b}) − ({=3*a+b}) = {=2*a}", "({=5*a+b}) − ({=3*a+b}) = {=2*a}", "({=5*a+b}) − ({=3*a+b}) = {=2*a}"]),
        M(["", "", ""], "25 * a + 5 * b + c", 0, ["Farklar tablosunu uzatarak P(5) değerini bulunuz.", "Extend the difference table to find P(5).", "Verlängere die Differenzentabelle und bestimme P(5)."], ["Sonraki birinci fark {=7*a+b}; P(5) = {=16*a+4*b+c} + {=7*a+b} = {=25*a+5*b+c}", "Next first difference {=7*a+b}; P(5) = {=16*a+4*b+c} + {=7*a+b} = {=25*a+5*b+c}", "Nächste erste Differenz {=7*a+b}; P(5) = {=16*a+4*b+c} + {=7*a+b} = {=25*a+5*b+c}"])] },
    // 5: iki polinom tablodan
    { vars: { a: v(1, 2), b: ar(-3, 3), c: ar(-3, 4), m: v(-2, -1, 1, 2), n: ar(-3, 4) }, where: [],
      text: ["Tabloda ikinci dereceden P(x) ve birinci dereceden Q(x) polinomlarının bazı değerleri verilmiştir.", "The table gives some values of the quadratic P(x) and the linear Q(x).", "Die Tabelle zeigt einige Werte des quadratischen P(x) und des linearen Q(x)."],
      figure: (u, f) => degerler(f, [0, 1, 2], [["P(x)", u.c, u.a + u.b + u.c, 4 * u.a + 2 * u.b + u.c], ["Q(x)", u.n, u.m + u.n, "?"]], { nokta: null }),
      parts: [M(["", "", ""], "9 * a + 3 * b + c", 0, ["P(3) kaçtır?", "What is P(3)?", "Wie groß ist P(3)?"], ["P(x) = {a}x² + ({b})x + {c}; P(3) = {=9*a+3*b+c}", "P(x) = {a}x² + ({b})x + {c}; P(3) = {=9*a+3*b+c}", "P(x) = {a}x² + ({b})x + {c}; P(3) = {=9*a+3*b+c}"]),
        M(["", "", ""], "3 * m + n", 0, ["Q(3) kaçtır?", "What is Q(3)?", "Wie groß ist Q(3)?"], ["Q(x) = {m}x + {n}; Q(3) = {=3*m+n}", "Q(x) = {m}x + {n}; Q(3) = {=3*m+n}", "Q(x) = {m}x + {n}; Q(3) = {=3*m+n}"]),
        M(["", "", ""], "(9 * a + 3 * b + c) * (3 * m + n)", 0, ["(P · Q)(3) kaçtır?", "What is (P · Q)(3)?", "Wie groß ist (P · Q)(3)?"], ["{=9*a+3*b+c} · {=3*m+n} = {=(9*a+3*b+c)*(3*m+n)}", "{=9*a+3*b+c} · {=3*m+n} = {=(9*a+3*b+c)*(3*m+n)}", "{=9*a+3*b+c} · {=3*m+n} = {=(9*a+3*b+c)*(3*m+n)}"])] },
  ]);
})();
