// MATEMATİK · 10. sınıf (Maarif Nicelikler ve Değişimler: ikinci dereceden denklemler): kolay test kalıpları.
// Cebir karolarıyla çarpanlara ayırma, ortak çarpan, tam kare ve iki kare farkı, köklerden denklem kurma; orta: sayfa numaraları, halı, çerçeve, kesilen kare ve yukarı atılan top
// problemleri; zor: kökler ve katsayılar arasındaki bağıntılar,
// iki farklı kök koşulu, ortak kök, eşitsizliklerin tam sayı çözümleri (#306, 9-10
// test payı). Metinler ve şekiller bu proje için özgündür. Cevapları tools/solvers-matematik-10-cebir-carpan.js
// denklemlerin köklerini tarayarak bağımsız bulur.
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

  // ---------- cebir karoları: (x + a)(x + b) dikdörtgeni ----------
  const karo = (f, a, b, { ust, yan, not } = {}) => {
    const W = 300, H = 230, s = f.svg(W, H), X0 = 60, Y0 = 30, xb = 110, u = 16, w = xb + a * u, h = xb + b * u;
    s.add(f.rect(X0, Y0, xb, xb, "liq"), f.rect(X0, Y0, xb, xb, "ln"));
    for (let i = 0; i < a; i++) s.add(f.rect(X0 + xb + i * u, Y0, u, xb, "liq2"), f.rect(X0 + xb + i * u, Y0, u, xb, "ln"));
    for (let j = 0; j < b; j++) s.add(f.rect(X0, Y0 + xb + j * u, xb, u, "liq2"), f.rect(X0, Y0 + xb + j * u, xb, u, "ln"));
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s.add(f.rect(X0 + xb + i * u, Y0 + xb + j * u, u, u, "thin"));
    s.add(et(f, X0 + xb / 2, Y0 + xb / 2 + 4, "x²", { size: 13, cls: "b" }), et(f, X0 + xb / 2, Y0 - 8, "x", { size: 12, cls: "b" }), et(f, X0 + xb + (a * u) / 2, Y0 - 8, ust || String(a), { size: 12, cls: "b" }), et(f, X0 - 8, Y0 + xb / 2 + 4, "x", { size: 12, cls: "b", a: "end" }), et(f, X0 - 8, Y0 + xb + (b * u) / 2 + 4, yan || String(b), { size: 12, cls: "b", a: "end" }));
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };

  kalip("mat-10-carpan-denklem-kolay", "mat-cebir", 10, 1, [
    // 1: karo modelinden çarpanlara ayırma ve pozitif olmayan kökler
    K({ a: ar(1, 5), b: ar(1, 5) }, "a + b", ["a * b", "a", "b + 1", "2 * (a + b)"], ["a != b", "a * b != a + b", "b + 1 != a + b"],
      ["Şekildeki cebir karoları x² + {=a+b}x + {=a*b} ifadesini bir dikdörtgen olarak gösteriyor. x² + {=a+b}x + {=a*b} = 0 denkleminin köklerinin mutlak değerleri toplamı kaçtır?", "The algebra tiles in the figure show x² + {=a+b}x + {=a*b} as a rectangle. What is the sum of the absolute values of the roots of x² + {=a+b}x + {=a*b} = 0?", "Die Algebrafliesen in der Abbildung zeigen x² + {=a+b}x + {=a*b} als Rechteck. Wie groß ist die Summe der Beträge der Lösungen von x² + {=a+b}x + {=a*b} = 0?"],
      [["Dikdörtgenin kenarları x + {a} ve x + {b}: (x + {a})(x + {b}) = 0", "The sides of the rectangle are x + {a} and x + {b}: (x + {a})(x + {b}) = 0", "Die Seiten des Rechtecks sind x + {a} und x + {b}: (x + {a})(x + {b}) = 0"], ["Kökler −{a} ve −{b}; |−{a}| + |−{b}| = {y}", "The roots are −{a} and −{b}; |−{a}| + |−{b}| = {y}", "Die Lösungen sind −{a} und −{b}; |−{a}| + |−{b}| = {y}"]],
      { figure: (u, f) => karo(f, u.a, u.b) }),
    // 2: ortak çarpan parantezine alma
    K({ a: ar(2, 12) }, "a", ["a + 1", "2 * a", "a - 1", "a * a"], [],
      ["x² − {a}x = 0 denkleminin sıfırdan farklı kökü kaçtır? Şekildeki karolar x² ve −{a}x terimlerini gösteriyor.", "What is the non-zero root of x² − {a}x = 0? The tiles in the figure show the terms x² and −{a}x.", "Was ist die von null verschiedene Lösung von x² − {a}x = 0? Die Fliesen zeigen die Terme x² und −{a}x."],
      [["Ortak çarpan x: x(x − {a}) = 0", "Common factor x: x(x − {a}) = 0", "Gemeinsamer Faktor x: x(x − {a}) = 0"], ["x = 0 ya da x = {y}", "x = 0 or x = {y}", "x = 0 oder x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 170), u0 = Math.min(18, 130 / u.a); s.add(f.rect(30, 30, 100, 100, "liq"), f.rect(30, 30, 100, 100, "ln"), et(f, 80, 84, "x²", { size: 13, cls: "b" }), et(f, 80, 22, "x", { size: 12, cls: "b" }), et(f, 22, 84, "x", { size: 12, cls: "b", a: "end" })); for (let i = 0; i < u.a; i++) s.add(f.rect(150 + i * u0, 30, u0, 100, "dash")); s.add(et(f, 150 + (u.a * u0) / 2, 22, "−" + u.a + "x", { size: 12, cls: "b" }), et(f, 150, 158, dil(f, "kesikli karolar: −x", "dashed tiles: −x", "gestrichelt: −x"), { size: 11, cls: "mut", a: "start" })); return s; } }),
    // 3: tam kare ifade, çift kök
    K({ a: ar(1, 9) }, "a", ["2 * a", "a * a", "a + 2", "a + 1"], ["a != 2", "a * a != a + 2"],
      ["x² − {=2*a}x + {=a*a} = 0 denkleminin çözüm kümesinde tek bir sayı vardır. Bu sayı kaçtır (şekil)?", "The solution set of x² − {=2*a}x + {=a*a} = 0 has exactly one number. What is it (figure)?", "Die Lösungsmenge von x² − {=2*a}x + {=a*a} = 0 enthält genau eine Zahl. Welche (Abbildung)?"],
      [["İfade tam karedir: (x − {a})² = 0", "The expression is a perfect square: (x − {a})² = 0", "Der Term ist ein vollständiges Quadrat: (x − {a})² = 0"], ["x = {y} (çift kök)", "x = {y} (double root)", "x = {y} (doppelte Lösung)"]],
      { figure: (u, f) => { const s = f.svg(300, 200), k = 120, d = Math.min(40, 6 * u.a + 10); s.add(f.rect(60, 30, k, k, "liq"), f.rect(60, 30, k, k, "ln"), f.rect(60 + k - d, 30, d, k, "liq2"), f.rect(60, 30 + k - d, k, d, "liq2"), f.rect(60 + k - d, 30 + k - d, d, d, "thin"), f.line(60 + k - d, 30, 60 + k - d, 30 + k, "dash"), f.line(60, 30 + k - d, 60 + k, 30 + k - d, "dash"), et(f, 60 + (k - d) / 2, 22, "x − " + u.a, { size: 12, cls: "b" }), et(f, 60 + k - d / 2, 22, String(u.a), { size: 12, cls: "b" }), et(f, 52, 30 + (k - d) / 2 + 4, "x − " + u.a, { size: 12, cls: "b", a: "end" }), et(f, 60 + (k - d) / 2, 30 + (k - d) / 2 + 4, "(x − " + u.a + ")²", { size: 12 }), et(f, 150, 190, "x² − " + 2 * u.a + "x + " + u.a * u.a + " = (x − " + u.a + ")²", { size: 11, cls: "mut" })); return s; } }),
    // 4: iki kare farkı
    K({ a: ar(2, 12) }, "a", ["a * a", "2 * a", "a + 1", "a - 1"], [],
      ["Alanı {=a*a} m² olan kare biçimli bir bahçenin kenar uzunluğu x m'dir; x² − {=a*a} = 0 denklemi yazılıyor (şekil). Denklemin pozitif kökü kaçtır?", "A square garden with area {=a*a} m² has side x m, giving the equation x² − {=a*a} = 0 (figure). What is the positive root of the equation?", "Ein quadratischer Garten mit {=a*a} m² hat die Seite x m; daraus folgt x² − {=a*a} = 0 (Abbildung). Was ist die positive Lösung?"],
      [["İki kare farkı: (x − {a})(x + {a}) = 0", "Difference of two squares: (x − {a})(x + {a}) = 0", "Differenz zweier Quadrate: (x − {a})(x + {a}) = 0"], ["Kökler {a} ve −{a}; pozitif kök {y}", "The roots are {a} and −{a}; the positive root is {y}", "Die Lösungen sind {a} und −{a}; positiv ist {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 200); s.add(f.rect(90, 30, 130, 130, "liq"), f.rect(90, 30, 130, 130, "ln"), et(f, 155, 100, u.a * u.a + " m²", { size: 13, cls: "b" }), et(f, 155, 22, "x", { size: 12, cls: "b" }), et(f, 82, 100, "x", { size: 12, cls: "b", a: "end" }), et(f, 150, 190, "x² − " + u.a * u.a + " = 0", { size: 11, cls: "mut" })); return s; } }),
    // 5: köklerden denklemin sabit terimi
    K({ p: ar(1, 6), q: ar(2, 9) }, "p * q", ["p + q", "p * q + p", "q - p", "q * q"], ["p != q", "p + q != p * q", "q - p > 0"],
      ["Kökleri {p} ve {q} olan ikinci dereceden denklem x² + bx + c = 0 biçiminde yazılıyor (şekil). c kaçtır?", "The quadratic equation with roots {p} and {q} is written as x² + bx + c = 0 (figure). What is c?", "Die quadratische Gleichung mit den Lösungen {p} und {q} wird als x² + bx + c = 0 geschrieben (Abbildung). Wie groß ist c?"],
      [["(x − {p})(x − {q}) = x² − {=p+q}x + {=p*q}", "(x − {p})(x − {q}) = x² − {=p+q}x + {=p*q}", "(x − {p})(x − {q}) = x² − {=p+q}x + {=p*q}"], ["c = {p} · {q} = {y}", "c = {p} · {q} = {y}", "c = {p} · {q} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110), X = (x) => 30 + (x / 10) * 240; s.add(f.arrow(10, 60, 294, 60, "ln", 7)); for (let x = 0; x <= 10; x++) s.add(f.line(X(x), 56, X(x), 64, "ln"), et(f, X(x), 80, String(x), { size: 10, cls: "mut" })); s.add(f.dot(X(u.p), 60, 4), f.dot(X(u.q), 60, 4), et(f, X(u.p), 44, dil(f, "kök", "root", "Lösung"), { size: 10, cls: "b" }), et(f, X(u.q), 44, dil(f, "kök", "root", "Lösung"), { size: 10, cls: "b" }), et(f, 150, 102, "x² + bx + c = 0", { size: 11, cls: "mut" })); return s; } }),
  ]);
  // koordinat düzlemi: [x0, x1] × [y0, y1]; egriler: [{ f, cls, a, b }] (a, b: çizim aralığı); noktalar: [{ x, y, ad, dx, dy }]
  const duzlem = (f, { x0 = -6, x1 = 6, y0 = -6, y1 = 6, W = 300, H = 260, egriler = [], noktalar = [], izgara = true, dikey = [], yatay = [] } = {}) => {
    const s = f.svg(W, H), m = 22, X = (x) => m + ((x - x0) / (x1 - x0)) * (W - 2 * m), Y = (y) => H - m - ((y - y0) / (y1 - y0)) * (H - 2 * m);
    if (izgara) { for (let x = Math.ceil(x0); x <= x1; x++) s.add(f.line(X(x), Y(y0), X(x), Y(y1), "thin")); for (let y = Math.ceil(y0); y <= y1; y++) s.add(f.line(X(x0), Y(y), X(x1), Y(y), "thin")); }
    s.add(f.arrow(X(x0), Y(0), X(x1) + 8, Y(0), "ln", 7), f.arrow(X(0), Y(y0), X(0), Y(y1) - 8, "ln", 7), et(f, X(x1) + 4, Y(0) + 16, "x", { size: 11, cls: "mut" }), et(f, X(0) - 10, Y(y1) - 2, "y", { size: 11, cls: "mut" }), et(f, X(0) - 8, Y(0) + 14, "0", { size: 10, cls: "mut" }));
    if (izgara) { for (let x = Math.ceil(x0); x <= x1; x++) if (x && x % 2 === 0) s.add(et(f, X(x), Y(0) + 12, String(x).replace("-", "−"), { size: 9, cls: "mut", halo: true })); for (let y = Math.ceil(y0); y <= y1; y++) if (y && y % 2 === 0) s.add(et(f, X(0) - 4, Y(y) + 3, String(y).replace("-", "−"), { size: 9, cls: "mut", a: "end", halo: true })); }
    dikey.forEach((x) => s.add(f.line(X(x), Y(y0), X(x), Y(y1), "dash")));
    yatay.forEach((y) => s.add(f.line(X(x0), Y(y), X(x1), Y(y), "dash")));
    egriler.forEach((e) => { const a = e.a ?? x0, b = e.b ?? x1, p = []; for (let i = 0; i <= 200; i++) { const x = a + ((b - a) * i) / 200, y = e.f(x); if (isFinite(y) && y >= y0 - 0.5 && y <= y1 + 0.5) p.push([X(x), Y(Math.max(y0 - 0.5, Math.min(y1 + 0.5, y)))]); else if (p.length > 1) { s.add(f.polyline(p.splice(0), e.cls || "plot")); } else p.length = 0; } if (p.length > 1) s.add(f.polyline(p, e.cls || "plot")); if (e.bas) s.add(f.dot(X(a), Y(e.f(a)), 3.2)); });
    noktalar.forEach((q) => { s.add(f.dot(X(q.x), Y(q.y), 3)); if (q.ad) s.add(et(f, X(q.x) + (q.dx ?? 8), Y(q.y) + (q.dy ?? -8), q.ad, { size: 11, halo: true, a: q.a || "start" })); });
    return s;
  };

  // sayı doğrusu: işaretli noktalar ve isteğe bağlı aralıklar
  const dogru = (f, a, b, noktalar, { not, aralik = [] } = {}) => {
    const s = f.svg(300, 112), X = (x) => 22 + ((x - a) / (b - a)) * 256;
    s.add(f.arrow(8, 60, 294, 60, "ln", 7));
    for (let x = a; x <= b; x++) { s.add(f.line(X(x), 56, X(x), 64, "ln")); if (b - a <= 14 || x % 2 === 0) s.add(et(f, X(x), 80, String(x).replace("-", "−"), { size: 10, cls: "mut" })); }
    aralik.forEach(([p, q]) => s.add(f.line(X(p), 60, X(q), 60, "plot")));
    noktalar.forEach(([x, ad]) => { s.add(f.dot(X(x), 60, 3.6)); if (ad) s.add(et(f, X(x), 44, ad, { size: 10, cls: "b" })); });
    if (not) s.add(et(f, 150, 104, not, { size: 11, cls: "mut" }));
    return s;
  };

  kalip("mat-10-kok-iliski-zor", "mat-cebir", 10, 3, [
    // 1: bir kökü bilinen denklemde kökler farkından parametre
    K({ d: ar(1, 8) }, "d + 2", ["d", "2 * d", "d + 4", "d + 3"], ["d != 2"],
      ["m > 2 olmak üzere x² − (m + 2)x + 2m = 0 denkleminin kökleri arasındaki fark {d} tür (şekil). m kaçtır?", "For m > 2, the roots of x² − (m + 2)x + 2m = 0 differ by {d} (figure). What is m?", "Für m > 2 unterscheiden sich die Lösungen von x² − (m + 2)x + 2m = 0 um {d} (Abbildung). Wie groß ist m?"],
      [["Çarpanlar: (x − 2)(x − m) = 0; kökler 2 ve m", "Factors: (x − 2)(x − m) = 0; the roots are 2 and m", "Faktoren: (x − 2)(x − m) = 0; die Lösungen sind 2 und m"], ["m − 2 = {d} ⇒ m = {y}", "m − 2 = {d} ⇒ m = {y}", "m − 2 = {d} ⇒ m = {y}"]],
      { figure: (u, f) => dogru(f, 0, 12, [[2, "2"], [u.d + 2, "m"]], { aralik: [[2, u.d + 2]], not: dil(f, "kökler arası " + u.d, "roots " + u.d + " apart", "Abstand " + u.d) }) }),
    // 2: köklerin kareleri toplamı
    K({ r: ar(1, 6), q: ar(1, 6) }, "r * r + q * q", ["(r + q) * (r + q)", "r + q", "2 * r * q", "r * r + q * q + 2"], ["r != q"],
      ["x² − {=r+q}x + {=r*q} = 0 denkleminin kökleri x₁ ve x₂ dir (şekil). x₁² + x₂² kaçtır?", "The roots of x² − {=r+q}x + {=r*q} = 0 are x₁ and x₂ (figure). What is x₁² + x₂²?", "Die Lösungen von x² − {=r+q}x + {=r*q} = 0 sind x₁ und x₂ (Abbildung). Wie groß ist x₁² + x₂²?"],
      [["x₁ + x₂ = {=r+q}, x₁ · x₂ = {=r*q}", "x₁ + x₂ = {=r+q}, x₁ · x₂ = {=r*q}", "x₁ + x₂ = {=r+q}, x₁ · x₂ = {=r*q}"], ["x₁² + x₂² = {=r+q}² − 2 · {=r*q} = {y}", "x₁² + x₂² = {=r+q}² − 2 · {=r*q} = {y}", "x₁² + x₂² = {=r+q}² − 2 · {=r*q} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 150); s.add(f.rect(30, 30, 110, 60, "liq"), f.rect(30, 30, 110, 60, "ln"), f.rect(160, 30, 110, 60, "liq2"), f.rect(160, 30, 110, 60, "ln"), et(f, 85, 56, "x₁ + x₂", { size: 12, cls: "b" }), et(f, 85, 76, String(u.r + u.q), { size: 13 }), et(f, 215, 56, "x₁ · x₂", { size: 12, cls: "b" }), et(f, 215, 76, String(u.r * u.q), { size: 13 }), et(f, 150, 124, "x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = ?", { size: 12 })); return s; } }),
    // 3: x₁²x₂ + x₁x₂²
    K({ r: ar(1, 5), q: ar(2, 6) }, "r * q * (r + q)", ["r * q", "r + q", "r * q + r + q", "(r + q) * (r + q)"], ["r != q"],
      ["x² − {=r+q}x + {=r*q} = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre x₁²x₂ + x₁x₂² kaçtır (şekil)?", "The roots of x² − {=r+q}x + {=r*q} = 0 are x₁ and x₂. What is x₁²x₂ + x₁x₂² (figure)?", "Die Lösungen von x² − {=r+q}x + {=r*q} = 0 sind x₁ und x₂. Wie groß ist x₁²x₂ + x₁x₂² (Abbildung)?"],
      [["x₁²x₂ + x₁x₂² = x₁x₂(x₁ + x₂)", "x₁²x₂ + x₁x₂² = x₁x₂(x₁ + x₂)", "x₁²x₂ + x₁x₂² = x₁x₂(x₁ + x₂)"], ["= {=r*q} · {=r+q} = {y}", "= {=r*q} · {=r+q} = {y}", "= {=r*q} · {=r+q} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 150); s.add(f.rect(30, 30, 110, 60, "liq"), f.rect(30, 30, 110, 60, "ln"), f.rect(160, 30, 110, 60, "liq2"), f.rect(160, 30, 110, 60, "ln"), et(f, 85, 56, dil(f, "kökler toplamı", "sum of roots", "Summe"), { size: 11, cls: "b" }), et(f, 85, 76, "−b / a", { size: 13 }), et(f, 215, 56, dil(f, "kökler çarpımı", "product of roots", "Produkt"), { size: 11, cls: "b" }), et(f, 215, 76, "c / a", { size: 13 }), et(f, 150, 124, "x² − " + (u.r + u.q) + "x + " + u.r * u.q + " = 0", { size: 12, cls: "mut" })); return s; } }),
    // 4: iki farklı gerçek kök için en büyük tam sayı
    K({ k: ar(2, 9) }, "k * k - 1", ["k * k", "k * k + 1", "2 * k", "k * k - 2"], [],
      ["x² − {=2*k}x + m = 0 denkleminin iki farklı gerçek kökü olduğuna göre m'nin alabileceği en büyük tam sayı değeri kaçtır (şekil)?", "The equation x² − {=2*k}x + m = 0 has two distinct real roots. What is the largest integer value of m (figure)?", "Die Gleichung x² − {=2*k}x + m = 0 hat zwei verschiedene reelle Lösungen. Was ist der größte ganzzahlige Wert von m (Abbildung)?"],
      [["Δ = {=4*k*k} − 4m > 0 ⇒ m < {=k*k}", "Δ = {=4*k*k} − 4m > 0 ⇒ m < {=k*k}", "Δ = {=4*k*k} − 4m > 0 ⇒ m < {=k*k}"], ["En büyük tam sayı m = {y}", "The largest integer m = {y}", "Das größte ganzzahlige m = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -2, x1: 2 * u.k + 2, y0: -4, y1: 10, izgara: false, egriler: [{ f: (x) => x * x - 2 * u.k * x + u.k * u.k - 2, cls: "plot" }, { f: (x) => x * x - 2 * u.k * x + u.k * u.k, cls: "dash" }], noktalar: [{ x: u.k, y: 0, ad: "m = " + u.k * u.k, dy: -12, dx: 10 }] }) }),
    // 5: ortak kökten sabit terim
    K({ r: ar(1, 4), s: ar(5, 8), t: ar(9, 14) }, "s * (t - s)", ["r * (t - r)", "s * t", "r * s", "t - s"], ["s * (t - s) != r * (t - r)"],
      ["x² − {=r+s}x + {=r*s} = 0 denkleminin büyük kökü, x² − {t}x + c = 0 denkleminin de bir köküdür (şekil). c kaçtır?", "The larger root of x² − {=r+s}x + {=r*s} = 0 is also a root of x² − {t}x + c = 0 (figure). What is c?", "Die größere Lösung von x² − {=r+s}x + {=r*s} = 0 ist auch eine Lösung von x² − {t}x + c = 0 (Abbildung). Wie groß ist c?"],
      [["(x − {r})(x − {s}) = 0; büyük kök {s}", "(x − {r})(x − {s}) = 0; the larger root is {s}", "(x − {r})(x − {s}) = 0; die größere Lösung ist {s}"], ["{s}² − {t} · {s} + c = 0 ⇒ c = {y}", "{s}² − {t} · {s} + c = 0 ⇒ c = {y}", "{s}² − {t} · {s} + c = 0 ⇒ c = {y}"]],
      { figure: (u, f) => dogru(f, 0, 14, [[u.r, "x₁"], [u.s, dil(f, "ortak kök", "common root", "gemeinsam")]], { not: "x² − " + u.t + "x + c = 0" }) }),
  ]);

  kalip("mat-10-esitsizlik-tamsayi-zor", "mat-cebir", 10, 3, [
    // 1: ikinci dereceden eşitsizliğin tam sayı çözümleri
    K({ a: ar(-6, 2), d: ar(3, 9) }, "d - 1", ["d", "d + 1", "d - 2", "2 * d - 1"], [],
      ["x² {if:2 * a + d < 0|+ {=-(2*a+d)}x|}{if:2 * a + d > 0|− {=2*a+d}x|} {if:a * (a + d) < 0|− {=-a*(a+d)}|+ {=a*(a+d)}} < 0 eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy x² {if:2 * a + d < 0|+ {=-(2*a+d)}x|}{if:2 * a + d > 0|− {=2*a+d}x|} {if:a * (a + d) < 0|− {=-a*(a+d)}|+ {=a*(a+d)}} < 0 (figure)?", "Wie viele ganze Zahlen erfüllen x² {if:2 * a + d < 0|+ {=-(2*a+d)}x|}{if:2 * a + d > 0|− {=2*a+d}x|} {if:a * (a + d) < 0|− {=-a*(a+d)}|+ {=a*(a+d)}} < 0 (Abbildung)?"],
      [["Kökler {a} ve {=a+d}; parabol yukarı açılır, kökler arasında negatiftir", "The roots are {a} and {=a+d}; the parabola opens upwards and is negative between them", "Die Nullstellen sind {a} und {=a+d}; die Parabel ist dazwischen negativ"], ["({a}, {=a+d}) aralığında {y} tam sayı", "{y} integers in ({a}, {=a+d})", "{y} ganze Zahlen in ({a}, {=a+d})"]],
      { figure: (u, f) => duzlem(f, { x0: u.a - 2, x1: u.a + u.d + 2, y0: -((u.d / 2) ** 2) - 1, y1: 6, izgara: false, egriler: [{ f: (x) => (x - u.a) * (x - u.a - u.d) }], noktalar: [{ x: u.a, y: 0 }, { x: u.a + u.d, y: 0 }] }) }),
    // 2: iki koşulun ortak tam sayı çözümleri
    K({ n: ar(5, 9), a: ar(-3, 0), d: ar(2, 5) }, "2 * n + 1 - (d - 1)", ["2 * n + 1", "d - 1", "2 * n - d", "2 * n + 2 - (d - 1)"], ["a + d <= n", "a >= 0 - n"],
      ["Hem (x {if:a < 0|+ {=-a}|− {a}})(x − {=a+d}) ≥ 0 hem de −{n} ≤ x ≤ {n} koşulunu sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy both (x {if:a < 0|+ {=-a}|− {a}})(x − {=a+d}) ≥ 0 and −{n} ≤ x ≤ {n} (figure)?", "Wie viele ganze Zahlen erfüllen sowohl (x {if:a < 0|+ {=-a}|− {a}})(x − {=a+d}) ≥ 0 als auch −{n} ≤ x ≤ {n} (Abbildung)?"],
      [["−{n}…{n} arasında {=2*n+1} tam sayı var; çarpım negatif olanlar ({a}, {=a+d}) içindekiler: {=d-1} tane", "There are {=2*n+1} integers from −{n} to {n}; the product is negative only inside ({a}, {=a+d}): {=d-1} of them", "Von −{n} bis {n} gibt es {=2*n+1} ganze Zahlen; negativ ist das Produkt nur in ({a}, {=a+d}): {=d-1}"], ["{=2*n+1} − {=d-1} = {y}", "{=2*n+1} − {=d-1} = {y}", "{=2*n+1} − {=d-1} = {y}"]],
      { figure: (u, f) => dogru(f, -u.n - 1, u.n + 1, [[-u.n, ""], [u.n, ""], [u.a, String(u.a).replace("-", "−")], [u.a + u.d, String(u.a + u.d)]], { aralik: [[-u.n, u.n]], not: "−" + u.n + " ≤ x ≤ " + u.n }) }),
    // 3: her x için pozitiflik koşulu
    K({ k: ar(2, 8) }, "k * k + 1", ["k * k", "k * k - 1", "2 * k + 1", "k * k + 2"], [],
      ["x² − {=2*k}x + m ifadesinin her gerçek x için pozitif olması isteniyor (şekil). m'nin alabileceği en küçük tam sayı değeri kaçtır?", "The expression x² − {=2*k}x + m must be positive for every real x (figure). What is the smallest integer value of m?", "Der Term x² − {=2*k}x + m soll für jedes reelle x positiv sein (Abbildung). Was ist der kleinste ganzzahlige Wert von m?"],
      [["Parabol x eksenini kesmemeli: Δ = {=4*k*k} − 4m < 0", "The parabola must not meet the x-axis: Δ = {=4*k*k} − 4m < 0", "Die Parabel darf die x-Achse nicht treffen: Δ = {=4*k*k} − 4m < 0"], ["m > {=k*k}; en küçük tam sayı {y}", "m > {=k*k}; the smallest integer is {y}", "m > {=k*k}; die kleinste ganze Zahl ist {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -2, x1: 2 * u.k + 2, y0: -3, y1: 10, izgara: false, egriler: [{ f: (x) => x * x - 2 * u.k * x + u.k * u.k + 1 }], noktalar: [{ x: u.k, y: 1, ad: dil(f, "x eksenine değmemeli", "must not touch the x-axis", "darf die x-Achse nicht berühren"), dy: -14, a: "middle", dx: 0 }] }) }),
    // 4: karesi ve doğrusal koşul birlikte
    K({ k: ar(4, 9), a: ar(-3, 2) }, "k - 1 - a", ["2 * k - 1", "k - a", "k - 1 + a", "k - 2 - a"], ["a < k - 2", "k - 1 + a != k - 1 - a"],
      ["Hem x² < {=k*k} hem de x > {a} eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy both x² < {=k*k} and x > {a} (figure)?", "Wie viele ganze Zahlen erfüllen sowohl x² < {=k*k} als auch x > {a} (Abbildung)?"],
      [["x² < {=k*k} ⇔ −{k} < x < {k}", "x² < {=k*k} ⇔ −{k} < x < {k}", "x² < {=k*k} ⇔ −{k} < x < {k}"], ["{a} < x < {k}: {y} tam sayı", "{a} < x < {k}: {y} integers", "{a} < x < {k}: {y} ganze Zahlen"]],
      { figure: (u, f) => dogru(f, -u.k - 1, u.k + 1, [[-u.k, "−" + u.k], [u.k, String(u.k)], [u.a, "a = " + String(u.a).replace("-", "−")]], { not: "x² < " + u.k * u.k + ", x > " + String(u.a).replace("-", "−") }) }),
    // 5: bahçe alanı için kenar aralığı
    K({ L: v(20, 24, 28, 32), A: v(32, 36, 48, 60, 64) }, "(L / 2) - 2 * (L / 4 - sqrt(L * L / 16 - A)) - 1", ["L / 2", "L / 4", "(L / 2) - 2 * (L / 4 - sqrt(L * L / 16 - A))", "sqrt(L * L / 16 - A)"], ["L * L / 16 - A > 0", "sqrt(L * L / 16 - A) == floor(sqrt(L * L / 16 - A))", "(L / 2) - 2 * (L / 4 - sqrt(L * L / 16 - A)) - 1 > 0"],
      ["Çevresi {L} m olan dikdörtgen bir bahçenin alanının {A} m²'den büyük olması isteniyor. Bir kenar x m ise x({=L/2} − x) > {A} olmalıdır (şekil). x'in alabileceği kaç tam sayı değeri vardır?", "A rectangular garden with perimeter {L} m must have an area greater than {A} m². With one side x m, x({=L/2} − x) > {A} (figure). How many integer values can x take?", "Ein rechteckiger Garten mit {L} m Umfang soll mehr als {A} m² Fläche haben. Mit einer Seite x m gilt x({=L/2} − x) > {A} (Abbildung). Wie viele ganzzahlige Werte kann x annehmen?"],
      [["x² − {=L/2}x + {A} < 0; kökler {=L/4-sqrt(L*L/16-A)} ve {=L/4+sqrt(L*L/16-A)}", "x² − {=L/2}x + {A} < 0; roots {=L/4-sqrt(L*L/16-A)} and {=L/4+sqrt(L*L/16-A)}", "x² − {=L/2}x + {A} < 0; Nullstellen {=L/4-sqrt(L*L/16-A)} und {=L/4+sqrt(L*L/16-A)}"], ["Aradaki tam sayılar: {y} tane", "Integers in between: {y}", "Ganze Zahlen dazwischen: {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 190); s.add(f.rect(80, 30, 150, 100, "liq"), f.rect(80, 30, 150, 100, "ln"), et(f, 155, 22, "x", { size: 12, cls: "b" }), et(f, 72, 84, (u.L / 2) + " − x", { size: 12, cls: "b", a: "end" }), et(f, 155, 86, dil(f, "alan > " + u.A + " m²", "area > " + u.A + " m²", "Fläche > " + u.A + " m²"), { size: 12 }), et(f, 150, 170, dil(f, "çevre: " + u.L + " m", "perimeter: " + u.L + " m", "Umfang: " + u.L + " m"), { size: 11, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-10-denklem-problem-orta", "mat-cebir", 10, 2, [
    // 1: ardışık iki sayının çarpımı
    K({ n: ar(4, 20) }, "n", ["n + 1", "n - 1", "2 * n", "n * n"], [],
      ["Bir kitabın karşılıklı iki sayfasının numaralarının çarpımı {=n*(n+1)} tür (şekil). Küçük sayfa numarası kaçtır?", "The product of the numbers of two facing pages of a book is {=n*(n+1)} (figure). What is the smaller page number?", "Das Produkt der Nummern zweier gegenüberliegender Buchseiten ist {=n*(n+1)} (Abbildung). Wie lautet die kleinere Seitenzahl?"],
      [["n(n + 1) = {=n*(n+1)} ⇒ n² + n − {=n*(n+1)} = 0", "n(n + 1) = {=n*(n+1)} ⇒ n² + n − {=n*(n+1)} = 0", "n(n + 1) = {=n*(n+1)} ⇒ n² + n − {=n*(n+1)} = 0"], ["(n − {n})(n + {=n+1}) = 0; n = {y}", "(n − {n})(n + {=n+1}) = 0; n = {y}", "(n − {n})(n + {=n+1}) = 0; n = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 170); s.add(f.rect(40, 30, 110, 110, "liq"), f.rect(150, 30, 110, 110, "liq"), f.rect(40, 30, 110, 110, "ln"), f.rect(150, 30, 110, 110, "ln"), et(f, 95, 130, "n", { size: 13, cls: "b" }), et(f, 205, 130, "n + 1", { size: 13, cls: "b" }), et(f, 150, 162, "n · (n + 1) = " + u.n * (u.n + 1), { size: 11, cls: "mut" })); for (let i = 0; i < 5; i++) s.add(f.line(55, 50 + i * 14, 135, 50 + i * 14, "thin"), f.line(165, 50 + i * 14, 245, 50 + i * 14, "thin")); return s; } }),
    // 2: kenarları arasındaki farkı bilinen dikdörtgen
    K({ x: ar(3, 14), d: ar(1, 6) }, "x", ["x + d", "x - 1", "2 * x + d", "x * d"], ["x * d != x + d", "x * d != x"],
      ["Bir dikdörtgen biçimli halının uzun kenarı kısa kenarından {d} m fazladır ve halının alanı {=x*(x+d)} m²'dir (şekil). Kısa kenar kaç m'dir?", "The long side of a rectangular rug is {d} m longer than its short side, and its area is {=x*(x+d)} m² (figure). How long is the short side, in m?", "Die lange Seite eines rechteckigen Teppichs ist {d} m länger als die kurze, und seine Fläche beträgt {=x*(x+d)} m² (Abbildung). Wie lang ist die kurze Seite, in m?"],
      [["x(x + {d}) = {=x*(x+d)} ⇒ x² + {d}x − {=x*(x+d)} = 0", "x(x + {d}) = {=x*(x+d)} ⇒ x² + {d}x − {=x*(x+d)} = 0", "x(x + {d}) = {=x*(x+d)} ⇒ x² + {d}x − {=x*(x+d)} = 0"], ["(x − {x})(x + {=x+d}) = 0; x = {y}", "(x − {x})(x + {=x+d}) = 0; x = {y}", "(x − {x})(x + {=x+d}) = 0; x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 190); s.add(f.rect(60, 30, 180, 110, "liq"), f.rect(60, 30, 180, 110, "ln"), f.rect(70, 40, 160, 90, "dash"), et(f, 150, 22, "x + " + u.d + " m", { size: 12, cls: "b" }), et(f, 52, 90, "x m", { size: 12, cls: "b", a: "end" }), et(f, 150, 90, u.x * (u.x + u.d) + " m²", { size: 13 }), et(f, 150, 170, dil(f, "kısa kenar = ?", "short side = ?", "kurze Seite = ?"), { size: 11, cls: "mut" })); return s; } }),
    // 3: fotoğraf çerçevesinin genişliği
    K({ a: v(10, 12, 16, 20), b: v(14, 18, 24, 30), x: ar(1, 5) }, "x", ["x + 1", "2 * x", "x + 2", "a / 2"], ["a < b", "a / 2 != x", "2 * x != a / 2"],
      ["{a} cm × {b} cm boyutundaki bir fotoğrafın çevresine her yerde aynı genişlikte x cm'lik bir çerçeve yapılıyor. Çerçeveyle birlikte alan {=(a+2*x)*(b+2*x)} cm² oluyor (şekil). x kaçtır?", "A frame of the same width x cm all round is put around a {a} cm × {b} cm photo. With the frame the area is {=(a+2*x)*(b+2*x)} cm² (figure). What is x?", "Um ein Foto von {a} cm × {b} cm wird ein rundum gleich breiter Rahmen der Breite x cm gesetzt. Mit Rahmen beträgt die Fläche {=(a+2*x)*(b+2*x)} cm² (Abbildung). Wie groß ist x?"],
      [["({a} + 2x)({b} + 2x) = {=(a+2*x)*(b+2*x)}", "({a} + 2x)({b} + 2x) = {=(a+2*x)*(b+2*x)}", "({a} + 2x)({b} + 2x) = {=(a+2*x)*(b+2*x)}"], ["4x² + {=2*(a+b)}x − {=(a+2*x)*(b+2*x)-a*b} = 0; pozitif kök x = {y}", "4x² + {=2*(a+b)}x − {=(a+2*x)*(b+2*x)-a*b} = 0; positive root x = {y}", "4x² + {=2*(a+b)}x − {=(a+2*x)*(b+2*x)-a*b} = 0; positive Lösung x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 210), k = 5; s.add(f.rect(60, 20, 180, 160, "liq2"), f.rect(60, 20, 180, 160, "ln"), f.rect(85, 45, 130, 110, "liq"), f.rect(85, 45, 130, 110, "ln"), et(f, 150, 104, u.a + " × " + u.b, { size: 12 }), et(f, 72, 104, "x", { size: 11, cls: "b" }), et(f, 150, 36, "x", { size: 11, cls: "b" }), et(f, 150, 202, dil(f, "toplam alan " + (u.a + 2 * u.x) * (u.b + 2 * u.x) + " cm²", "total area " + (u.a + 2 * u.x) * (u.b + 2 * u.x) + " cm²", "Gesamtfläche " + (u.a + 2 * u.x) * (u.b + 2 * u.x) + " cm²"), { size: 11, cls: "mut" })); void k; return s; } }),
    // 4: kenarlardan şerit kesilen kare
    K({ s: ar(6, 15), k: v(1, 2, 3) }, "s", ["s - k", "s + k", "2 * s", "s - 2 * k"], ["s - 2 * k > 2"],
      ["Kare biçimli bir tahtanın iki komşu kenarından {k} cm genişliğinde şeritler kesilince kalan kare parçanın alanı {=(s-k)*(s-k)} cm² oluyor (şekil). Tahtanın ilk kenar uzunluğu kaç cm'dir?", "Strips {k} cm wide are cut from two adjacent sides of a square board, leaving a square of area {=(s-k)*(s-k)} cm² (figure). What was the original side length, in cm?", "Von zwei benachbarten Seiten eines quadratischen Bretts werden {k} cm breite Streifen abgeschnitten; übrig bleibt ein Quadrat mit {=(s-k)*(s-k)} cm² (Abbildung). Wie lang war die ursprüngliche Seite, in cm?"],
      [["Kalan kenar x − {k}: (x − {k})² = {=(s-k)*(s-k)}", "The remaining side is x − {k}: (x − {k})² = {=(s-k)*(s-k)}", "Die verbleibende Seite ist x − {k}: (x − {k})² = {=(s-k)*(s-k)}"], ["x − {k} = {=s-k} (uzunluk pozitif); x = {y}", "x − {k} = {=s-k} (length is positive); x = {y}", "x − {k} = {=s-k} (Länge positiv); x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 215), L = 150, w = 14 + 6 * u.k; s.add(f.rect(75, 25, L, L, "liq2"), f.rect(75 + w, 25 + w, L - w, L - w, "liq"), f.rect(75, 25, L, L, "ln"), f.line(75 + w, 25 + w, 75 + w, 25 + L, "dash"), f.line(75 + w, 25 + w, 75 + L, 25 + w, "dash"), et(f, 75 + w / 2, 25 + L / 2 + 4, u.k, { size: 11, cls: "b" }), et(f, 75 + L / 2, 25 + w / 2 + 4, u.k, { size: 11, cls: "b" }), et(f, 75 + w + (L - w) / 2, 25 + w + (L - w) / 2 + 4, (u.s - u.k) * (u.s - u.k) + " cm²", { size: 12 }), et(f, 150, 202, dil(f, "ilk kenar = x cm", "original side = x cm", "ursprüngliche Seite = x cm"), { size: 11, cls: "mut" })); return s; } }),
    // 5: yukarı atılan topun ilk kez belirli yüksekliğe çıkması
    K({ p: ar(1, 3), q: ar(4, 7) }, "p", ["q", "p + q", "(p + q) / 2", "q - p"], ["(p + q) % 2 == 0", "q - p != p"],
      ["Yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + {=5*(p+q)}t metredir. Top {=5*p*q} m yüksekliğe ilk kez kaçıncı saniyede ulaşır (şekil)?", "The height of a ball thrown upwards is h(t) = −5t² + {=5*(p+q)}t metres after t seconds. After how many seconds does it first reach a height of {=5*p*q} m (figure)?", "Die Höhe eines hochgeworfenen Balls nach t Sekunden ist h(t) = −5t² + {=5*(p+q)}t Meter. Nach wie vielen Sekunden erreicht er zum ersten Mal {=5*p*q} m (Abbildung)?"],
      [["−5t² + {=5*(p+q)}t = {=5*p*q} ⇒ t² − {=p+q}t + {=p*q} = 0", "−5t² + {=5*(p+q)}t = {=5*p*q} ⇒ t² − {=p+q}t + {=p*q} = 0", "−5t² + {=5*(p+q)}t = {=5*p*q} ⇒ t² − {=p+q}t + {=p*q} = 0"], ["t = {p} ya da t = {q}; ilk kez t = {y}", "t = {p} or t = {q}; first at t = {y}", "t = {p} oder t = {q}; zuerst bei t = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: u.p + u.q + 1, y0: -5, y1: 5 * ((u.p + u.q) / 2) ** 2 + 10, izgara: false, yatay: [5 * u.p * u.q], egriler: [{ f: (t) => -5 * t * t + 5 * (u.p + u.q) * t, a: 0, b: u.p + u.q }], noktalar: [{ x: u.p, y: 5 * u.p * u.q, ad: "?", a: "end", dx: -8 }, { x: u.q, y: 5 * u.p * u.q }] }) }),
  ]);
})();
