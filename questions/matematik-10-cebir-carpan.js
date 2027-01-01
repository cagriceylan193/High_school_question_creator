// MATEMATİK · 10. sınıf (Maarif Nicelikler ve Değişimler: ikinci dereceden denklemler): kolay test kalıpları.
// Cebir karolarıyla çarpanlara ayırma, ortak çarpan, tam kare ve iki kare farkı, köklerden denklem kurma (#306, 9-10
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
})();
