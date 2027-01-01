// MATEMATİK · 10. sınıf (Maarif Nicelikler ve Değişimler: ikinci dereceden denklemler): kolay test kalıpları.
// Cebir karolarıyla çarpanlara ayırma, ortak çarpan, tam kare ve iki kare farkı, köklerden denklem kurma, kare köklü denklem, tam kareye tamamlama,
// grafikten kök ve eşitsizlik okuma; orta: sayfa numaraları, halı, çerçeve, kesilen kare ve yukarı atılan top
// problemleri; zor: değişken değiştirerek çözülen denklemler
// (t = x², u = x − 1, t = √x, rasyonel ifade), eşitsizliklerin tam sayı çözümleri, parametreli
// eşitsizlikler, denklem kurma modelleri (#306, 9-10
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
    noktalar.forEach((q) => { if (q.nokta !== false) s.add(f.dot(X(q.x), Y(q.y), 3)); if (q.ad) s.add(et(f, X(q.x) + (q.dx ?? 8), Y(q.y) + (q.dy ?? -8), q.ad, { size: 11, halo: true, a: q.a || "start" })); });
    return s;
  };

  // sayı doğrusu: işaretli noktalar ve isteğe bağlı aralıklar
  const dogru = (f, a, b, noktalar, { not, aralik = [] } = {}) => {
    const s = f.svg(300, 112), X = (x) => 22 + ((x - a) / (b - a)) * 256;
    s.add(f.arrow(8, 60, 294, 60, "ln", 7));
    for (let x = a; x <= b; x++) { s.add(f.line(X(x), 56, X(x), 64, "ln")); if (b - a <= 14 || x % 2 === 0) s.add(et(f, X(x), 80, String(x).replace("-", "−"), { size: 10, cls: "mut" })); }
    aralik.forEach(([p, q]) => s.add(f.line(X(p), 60, X(q), 60, "plot")));
    noktalar.forEach(([x, ad, bos]) => { s.add(bos ? f.circle(X(x), 60, 3.8, "obj") : f.dot(X(x), 60, 3.6)); if (ad) s.add(et(f, X(x), 44, ad, { size: 10, cls: "b" })); });
    if (not) s.add(et(f, 150, 104, not, { size: 11, cls: "mut" }));
    return s;
  };

  kalip("mat-10-denklem-donusum-zor", "mat-cebir", 10, 3, [
    // 1: x² yerine t yazarak çözülen dördüncü dereceden denklem
    K({ a: ar(1, 4), b: ar(2, 6) }, "a + b", ["a * a + b * b", "a * b", "b", "2 * b"], ["a < b"],
      ["x⁴ − {=a*a+b*b}x² + {=a*a*b*b} = 0 denkleminin pozitif köklerinin toplamı kaçtır (şekil)?", "What is the sum of the positive roots of x⁴ − {=a*a+b*b}x² + {=a*a*b*b} = 0 (figure)?", "Wie groß ist die Summe der positiven Lösungen von x⁴ − {=a*a+b*b}x² + {=a*a*b*b} = 0 (Abbildung)?"],
      [["x² = t yazılırsa t² − {=a*a+b*b}t + {=a*a*b*b} = 0 ⇒ (t − {=a*a})(t − {=b*b}) = 0", "Put x² = t: t² − {=a*a+b*b}t + {=a*a*b*b} = 0 ⇒ (t − {=a*a})(t − {=b*b}) = 0", "Mit x² = t: t² − {=a*a+b*b}t + {=a*a*b*b} = 0 ⇒ (t − {=a*a})(t − {=b*b}) = 0"], ["x = ±{a} ya da x = ±{b}; pozitif kökler toplamı {a} + {b} = {y}", "x = ±{a} or x = ±{b}; the positive roots add up to {a} + {b} = {y}", "x = ±{a} oder x = ±{b}; Summe der positiven Lösungen {a} + {b} = {y}"]],
      { figure: (u, f) => { const h = (x) => (x * x - u.a * u.a) * (x * x - u.b * u.b) / (u.b * u.b * u.b * u.b) * 8; return duzlem(f, { x0: -u.b - 1, x1: u.b + 1, y0: -6, y1: 9, izgara: false, egriler: [{ f: h }], noktalar: [{ x: -u.b, y: 0 }, { x: -u.a, y: 0 }, { x: u.a, y: 0 }, { x: u.b, y: 0 }, { x: 0, y: 8.6, ad: "t = x²", a: "start", dx: 8, dy: 0, nokta: false }] }); } }),
    // 2: parantez içini değişkenle değiştirme
    K({ p: ar(1, 4), q: ar(2, 8) }, "q + 1", ["q", "p + 1", "p + q", "q + 2"], ["p < q"],
      ["(x − 1)² − {=p+q}(x − 1) + {=p*q} = 0 denkleminin büyük kökü kaçtır (şekil)?", "What is the larger root of (x − 1)² − {=p+q}(x − 1) + {=p*q} = 0 (figure)?", "Wie groß ist die größere Lösung von (x − 1)² − {=p+q}(x − 1) + {=p*q} = 0 (Abbildung)?"],
      [["x − 1 = u yazılırsa u² − {=p+q}u + {=p*q} = 0 ⇒ (u − {p})(u − {q}) = 0", "Put x − 1 = u: u² − {=p+q}u + {=p*q} = 0 ⇒ (u − {p})(u − {q}) = 0", "Mit x − 1 = u: u² − {=p+q}u + {=p*q} = 0 ⇒ (u − {p})(u − {q}) = 0"], ["u = {p} ya da u = {q}; x = u + 1 olduğundan büyük kök {y}", "u = {p} or u = {q}; since x = u + 1 the larger root is {y}", "u = {p} oder u = {q}; wegen x = u + 1 ist die größere Lösung {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: u.q + 3, y0: -(((u.q - u.p) / 2) ** 2) - 2, y1: 8, izgara: false, egriler: [{ f: (x) => (x - u.p) * (x - u.q), cls: "dash" }, { f: (x) => (x - 1 - u.p) * (x - 1 - u.q) }], noktalar: [{ x: u.p + 1, y: 0 }, { x: u.q + 1, y: 0 }, { x: (u.p + u.q) / 2 + 1, y: 6, ad: dil(f, "1 birim sağa", "1 unit right", "1 Einheit nach rechts"), a: "middle", dx: 0, dy: 0, nokta: false }] }) }),
    // 3: karekök yerine değişken yazma
    K({ a: ar(1, 4), b: ar(2, 6) }, "a * a + b * b", ["(a + b) * (a + b)", "a + b", "b * b", "a * b"], ["a < b"],
      ["x − {=a+b}√x + {=a*b} = 0 denkleminin köklerinin toplamı kaçtır (şekil)?", "What is the sum of the roots of x − {=a+b}√x + {=a*b} = 0 (figure)?", "Wie groß ist die Summe der Lösungen von x − {=a+b}√x + {=a*b} = 0 (Abbildung)?"],
      [["√x = t (t ≥ 0) yazılırsa t² − {=a+b}t + {=a*b} = 0 ⇒ t = {a} ya da t = {b}", "Put √x = t (t ≥ 0): t² − {=a+b}t + {=a*b} = 0 ⇒ t = {a} or t = {b}", "Mit √x = t (t ≥ 0): t² − {=a+b}t + {=a*b} = 0 ⇒ t = {a} oder t = {b}"], ["x = {=a*a} ya da x = {=b*b}; toplam {y}", "x = {=a*a} or x = {=b*b}; the sum is {y}", "x = {=a*a} oder x = {=b*b}; Summe {y}"]],
      { figure: (u, f) => { const g = (x) => x - (u.a + u.b) * Math.sqrt(x) + u.a * u.b; return duzlem(f, { x0: -2, x1: u.b * u.b + 4, y0: -(((u.b - u.a) / 2) ** 2) - 2, y1: u.a * u.b + 3, izgara: false, egriler: [{ f: g, a: 0, b: u.b * u.b + 4 }], noktalar: [{ x: u.a * u.a, y: 0 }, { x: u.b * u.b, y: 0 }, { x: u.b * u.b / 2, y: u.a * u.b + 1.5, ad: "t = √x", a: "middle", dx: 0, dy: 0, nokta: false }] }); } }),
    // 4: bir kökü bilinen denklemin öteki kökü
    K({ r: ar(1, 6), s: ar(2, 9) }, "s", ["r", "s - r", "r * s", "s + r"], ["s != r", "s - r != r", "s != 2 * r"],
      ["x² + mx − {=r*s} = 0 denkleminin bir kökü {r} tür (şekil). Denklemin öteki kökünün mutlak değeri kaçtır?", "One root of x² + mx − {=r*s} = 0 is {r} (figure). What is the absolute value of the other root?", "Eine Lösung von x² + mx − {=r*s} = 0 ist {r} (Abbildung). Wie groß ist der Betrag der anderen Lösung?"],
      [["x = {r} yazılır: {=r*r} + {r}m − {=r*s} = 0 ⇒ m = {=s-r}", "Substitute x = {r}: {=r*r} + {r}m − {=r*s} = 0 ⇒ m = {=s-r}", "Einsetzen von x = {r}: {=r*r} + {r}m − {=r*s} = 0 ⇒ m = {=s-r}"], ["x² {if:s - r < 0|− {=r-s}|+ {=s-r}}x − {=r*s} = (x − {r})(x + {s}) = 0; öteki kök −{s}, mutlak değeri {y}", "x² {if:s - r < 0|− {=r-s}|+ {=s-r}}x − {=r*s} = (x − {r})(x + {s}) = 0; the other root is −{s}, absolute value {y}", "x² {if:s - r < 0|− {=r-s}|+ {=s-r}}x − {=r*s} = (x − {r})(x + {s}) = 0; die andere Lösung ist −{s}, Betrag {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -u.s - 2, x1: u.r + 3, y0: -(((u.r + u.s) / 2) ** 2) - 2, y1: 8, izgara: false, egriler: [{ f: (x) => (x - u.r) * (x + u.s) }], noktalar: [{ x: u.r, y: 0, ad: "x₁ = " + u.r, a: "start", dx: 6, dy: -10 }, { x: -u.s, y: 0, ad: "x₂", a: "end", dx: -6, dy: -10 }] }) }),
    // 5: rasyonel ifadeli denklem
    K({ a: ar(2, 5), b: ar(3, 9) }, "(a - 1) * (b - 1)", ["a * b", "a + b - 2", "(a - 1) * b", "a * b - 1"], ["a < b"],
      ["Bir x sayısının 1 fazlası u olsun. u ile {=a*b}/u toplamı {=a+b} ediyor (şekil). Bu koşulu sağlayan x değerlerinin çarpımı kaçtır?", "Let u be 1 more than a number x. The sum of u and {=a*b}/u is {=a+b} (figure). What is the product of the x values that satisfy this?", "Sei u um 1 größer als eine Zahl x. Die Summe von u und {=a*b}/u ist {=a+b} (Abbildung). Wie groß ist das Produkt der x-Werte, die dies erfüllen?"],
      [["x + 1 = u (u ≠ 0): u + {=a*b}/u = {=a+b} ⇒ u² − {=a+b}u + {=a*b} = 0 ⇒ u = {a} ya da u = {b}", "Put x + 1 = u (u ≠ 0): u + {=a*b}/u = {=a+b} ⇒ u² − {=a+b}u + {=a*b} = 0 ⇒ u = {a} or u = {b}", "Mit x + 1 = u (u ≠ 0): u + {=a*b}/u = {=a+b} ⇒ u² − {=a+b}u + {=a*b} = 0 ⇒ u = {a} oder u = {b}"], ["x = {=a-1} ya da x = {=b-1}; çarpım {y}", "x = {=a-1} or x = {=b-1}; the product is {y}", "x = {=a-1} oder x = {=b-1}; Produkt {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: u.b + 2, y0: -1, y1: u.a + u.b + 6, izgara: false, yatay: [u.a + u.b], egriler: [{ f: (x) => x + 1 + (u.a * u.b) / (x + 1), a: -0.6, b: u.b + 2 }], noktalar: [{ x: u.a - 1, y: u.a + u.b }, { x: u.b - 1, y: u.a + u.b }, { x: 0.2, y: u.a + u.b, ad: "y = " + (u.a + u.b), a: "start", dx: 4, dy: 16, nokta: false }] }) }),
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
      [["Tam kareye tamamla: x² − {=2*k}x + m = (x − {k})² + m − {=k*k}", "Complete the square: x² − {=2*k}x + m = (x − {k})² + m − {=k*k}", "Quadratische Ergänzung: x² − {=2*k}x + m = (x − {k})² + m − {=k*k}"], ["(x − {k})² ≥ 0 ve x = {k} için sıfırdır; her x için pozitiflik m − {=k*k} > 0 ister", "(x − {k})² ≥ 0 and equals 0 at x = {k}; positivity for every x needs m − {=k*k} > 0", "(x − {k})² ≥ 0 und ist 0 bei x = {k}; Positivität für jedes x verlangt m − {=k*k} > 0"], ["m > {=k*k}; en küçük tam sayı {y}", "m > {=k*k}; the smallest integer is {y}", "m > {=k*k}; die kleinste ganze Zahl ist {y}"]],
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

  kalip("mat-10-kok-bulma-kolay", "mat-cebir", 10, 1, [
    // 1: (x − a)² = b² biçimindeki denklem
    K({ a: ar(1, 6), b: ar(1, 6) }, "a + b", ["a * b + 1", "a + b + 1", "2 * b", "a + 2 * b"], [],
      ["(x − {a})² = {=b*b} denkleminin büyük kökü kaçtır (şekil)?", "What is the larger root of (x − {a})² = {=b*b} (figure)?", "Wie groß ist die größere Lösung von (x − {a})² = {=b*b} (Abbildung)?"],
      [["x − {a} = {b} ya da x − {a} = −{b}", "x − {a} = {b} or x − {a} = −{b}", "x − {a} = {b} oder x − {a} = −{b}"], ["Büyük kök {a} + {b} = {y}", "The larger root is {a} + {b} = {y}", "Die größere Lösung ist {a} + {b} = {y}"]],
      { figure: (u, f) => dogru(f, u.a - u.b - 1, u.a + u.b + 1, [[u.a, "a"], [u.a - u.b, ""], [u.a + u.b, ""]], { aralik: [[u.a - u.b, u.a + u.b]], not: dil(f, "a noktasına uzaklık " + u.b + " olan iki nokta", "two points at distance " + u.b + " from a", "zwei Punkte im Abstand " + u.b + " von a") }) }),
    // 2: tam kareye tamamlama
    K({ a: ar(2, 5), c: ar(1, 20) }, "a * a - c", ["a * a + c", "a * a", "2 * a", "a * a - c + 1"], ["c < a * a"],
      ["x² + {=2*a}x + {c} = 0 denklemi (x + {a})² = d biçiminde yazılıyor. Şekildeki karolar (x + {a})² karesini gösteriyor. d kaçtır?", "The equation x² + {=2*a}x + {c} = 0 is written as (x + {a})² = d. The tiles in the figure show the square (x + {a})². What is d?", "Die Gleichung x² + {=2*a}x + {c} = 0 wird als (x + {a})² = d geschrieben. Die Kacheln zeigen das Quadrat (x + {a})². Wie groß ist d?"],
      [["(x + {a})² = x² + {=2*a}x + {=a*a}", "(x + {a})² = x² + {=2*a}x + {=a*a}", "(x + {a})² = x² + {=2*a}x + {=a*a}"], ["x² + {=2*a}x = −{c} ⇒ (x + {a})² = {=a*a} − {c} = {y}", "x² + {=2*a}x = −{c} ⇒ (x + {a})² = {=a*a} − {c} = {y}", "x² + {=2*a}x = −{c} ⇒ (x + {a})² = {=a*a} − {c} = {y}"]],
      { figure: (u, f) => karo(f, u.a, u.a) }),
    // 3: grafikten köklerin okunması
    K({ p: ar(-5, -1), q: ar(1, 5) }, "q - p", ["q", "0 - p", "q - p + 1", "q - p - 1"], ["q != 0 - p"],
      ["Şekilde y = f(x) ikinci dereceden fonksiyonunun grafiği verilmiştir. f(x) = 0 denkleminin kökleri arasındaki uzaklık kaç birimdir?", "The figure shows the graph of the quadratic function y = f(x). How far apart are the roots of f(x) = 0?", "Die Abbildung zeigt den Graphen der quadratischen Funktion y = f(x). Wie weit liegen die Lösungen von f(x) = 0 auseinander?"],
      [["Grafik x eksenini x = −{=-p} ve x = {q} noktalarında keser", "The graph crosses the x-axis at x = −{=-p} and x = {q}", "Der Graph schneidet die x-Achse bei x = −{=-p} und x = {q}"], ["Uzaklık {q} − (−{=-p}) = {y}", "Distance {q} − (−{=-p}) = {y}", "Abstand {q} − (−{=-p}) = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: u.p - 2, x1: u.q + 2, y0: -Math.ceil(((u.q - u.p) ** 2) / 8) - 1, y1: 5, egriler: [{ f: (x) => ((x - u.p) * (x - u.q)) / 2 }] }) }),
    // 4: kökü bilinen denklemde sabit terim
    K({ r: ar(1, 6), s: ar(2, 8) }, "r * s", ["r + s", "r * r", "s * s", "r * s + r"], ["r != s"],
      ["x² − {=r+s}x + c = 0 denkleminin bir kökü {r} tür (şekil). c kaçtır?", "One root of x² − {=r+s}x + c = 0 is {r} (figure). What is c?", "Eine Lösung von x² − {=r+s}x + c = 0 ist {r} (Abbildung). Wie groß ist c?"],
      [["x = {r} yazılır: {=r*r} − {=(r+s)*r} + c = 0", "Substitute x = {r}: {=r*r} − {=(r+s)*r} + c = 0", "Einsetzen von x = {r}: {=r*r} − {=(r+s)*r} + c = 0"], ["c = {=(r+s)*r} − {=r*r} = {y}", "c = {=(r+s)*r} − {=r*r} = {y}", "c = {=(r+s)*r} − {=r*r} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 150); s.add(f.rect(20, 45, 70, 44, "liq2"), f.rect(20, 45, 70, 44, "ln"), et(f, 55, 72, "x = " + u.r, { size: 13, cls: "b" }), f.arrow(94, 67, 120, 67, "ln", 6), f.rect(124, 45, 130, 44, "liq"), f.rect(124, 45, 130, 44, "ln"), et(f, 189, 72, "x² − " + (u.r + u.s) + "x + c", { size: 12 }), f.arrow(258, 67, 276, 67, "ln", 6), et(f, 290, 72, "0", { size: 13, cls: "b" }), et(f, 150, 126, dil(f, "kök denklemi sağlar", "a root satisfies the equation", "eine Lösung erfüllt die Gleichung"), { size: 11, cls: "mut" })); return s; } }),
    // 5: karesi bilinen sayı
    K({ n: ar(3, 12), c: ar(2, 30) }, "n", ["n * n", "n + 1", "2 * n", "n - 1"], ["n * n - c > 0"],
      ["Pozitif bir sayının karesinden {c} çıkarılınca {=n*n-c} elde ediliyor (şekil). Sayı kaçtır?", "When {c} is subtracted from the square of a positive number, the result is {=n*n-c} (figure). What is the number?", "Subtrahiert man {c} vom Quadrat einer positiven Zahl, erhält man {=n*n-c} (Abbildung). Wie lautet die Zahl?"],
      [["x² − {c} = {=n*n-c} ⇒ x² = {=n*n}", "x² − {c} = {=n*n-c} ⇒ x² = {=n*n}", "x² − {c} = {=n*n-c} ⇒ x² = {=n*n}"], ["x pozitif: x = {y}", "x is positive: x = {y}", "x ist positiv: x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 140), T = 240, w = Math.max(40, Math.min(T - 60, (T * u.c) / (u.n * u.n))); s.add(f.rect(30, 30, T, 34, "liq"), f.rect(30, 30, T, 34, "ln"), et(f, 150, 52, "x²", { size: 13, cls: "b" }), f.rect(30, 74, w, 34, "liq2"), f.rect(30, 74, w, 34, "ln"), f.rect(30 + w, 74, T - w, 34, "ln"), et(f, 30 + w / 2, 96, String(u.c), { size: 12 }), et(f, 30 + w + (T - w) / 2, 96, String(u.n * u.n - u.c), { size: 12 }), et(f, 150, 130, "x² = " + u.c + " + " + (u.n * u.n - u.c), { size: 11, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-10-esitsizlik-okuma-kolay", "mat-cebir", 10, 1, [
    // 1: grafikten f(x) < 0 tam sayıları
    K({ p: ar(-5, 0), q: ar(1, 6) }, "q - p - 1", ["q - p", "q - p + 1", "q", "q - p - 2"], ["q - p >= 4", "q != q - p - 1"],
      ["Şekilde y = f(x) ikinci dereceden fonksiyonunun grafiği verilmiştir. f(x) < 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The figure shows the graph of the quadratic function y = f(x). How many integers satisfy f(x) < 0?", "Die Abbildung zeigt den Graphen der quadratischen Funktion y = f(x). Wie viele ganze Zahlen erfüllen f(x) < 0?"],
      [["Grafik {if:p < 0|−{=-p}|0} < x < {q} aralığında x ekseninin altındadır", "The graph is below the x-axis for {if:p < 0|−{=-p}|0} < x < {q}", "Der Graph liegt für {if:p < 0|−{=-p}|0} < x < {q} unter der x-Achse"], ["Aradaki tam sayılar: {y} tane", "Integers in between: {y}", "Ganze Zahlen dazwischen: {y}"]],
      { figure: (u, f) => duzlem(f, { x0: u.p - 2, x1: u.q + 2, y0: -Math.ceil(((u.q - u.p) ** 2) / 8) - 1, y1: 5, egriler: [{ f: (x) => ((x - u.p) * (x - u.q)) / 2 }] }) }),
    // 2: çarpanlı eşitsizliğin en büyük tam sayı çözümü
    K({ a: ar(-4, 1), b: ar(2, 9) }, "b", ["b - 1", "b + 1", "2 * b", "b + 2"], ["a < b - 1", "a != 0"],
      ["(x {if:a < 0|+ {=-a}|− {a}})(x − {b}) ≤ 0 eşitsizliğini sağlayan en büyük tam sayı kaçtır (şekil)?", "What is the largest integer satisfying (x {if:a < 0|+ {=-a}|− {a}})(x − {b}) ≤ 0 (figure)?", "Was ist die größte ganze Zahl, die (x {if:a < 0|+ {=-a}|− {a}})(x − {b}) ≤ 0 erfüllt (Abbildung)?"],
      [["Çarpım iki kökün arasında negatif, köklerde sıfırdır: {if:a < 0|−{=-a}|{a}} ≤ x ≤ {b}", "The product is negative between the roots and zero at them: {if:a < 0|−{=-a}|{a}} ≤ x ≤ {b}", "Das Produkt ist zwischen den Nullstellen negativ und dort null: {if:a < 0|−{=-a}|{a}} ≤ x ≤ {b}"], ["En büyük tam sayı {y}", "The largest integer is {y}", "Die größte ganze Zahl ist {y}"]],
      { figure: (u, f) => dogru(f, u.a - 2, u.b + 2, [[u.a, String(u.a).replace("-", "−")], [u.b, "b"]], { aralik: [[u.a, u.b]], not: dil(f, "işaret: +  |  −  |  +", "sign: +  |  −  |  +", "Vorzeichen: +  |  −  |  +") }) }),
    // 3: x² ≤ k²
    K({ k: ar(2, 7) }, "2 * k + 1", ["2 * k", "2 * k - 1", "k", "2 * k + 2"], [],
      ["x² ≤ {=k*k} eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy x² ≤ {=k*k} (figure)?", "Wie viele ganze Zahlen erfüllen x² ≤ {=k*k} (Abbildung)?"],
      [["x² ≤ {=k*k} ⇔ −{k} ≤ x ≤ {k}", "x² ≤ {=k*k} ⇔ −{k} ≤ x ≤ {k}", "x² ≤ {=k*k} ⇔ −{k} ≤ x ≤ {k}"], ["−{k} ile {k} arasında sıfır dahil {y} tam sayı", "From −{k} to {k}, zero included: {y} integers", "Von −{k} bis {k}, die Null eingeschlossen: {y} ganze Zahlen"]],
      { figure: (u, f) => duzlem(f, { x0: -u.k - 2, x1: u.k + 2, y0: -2, y1: (u.k + 1.5) ** 2, izgara: false, yatay: [u.k * u.k], egriler: [{ f: (x) => x * x }], noktalar: [{ x: -u.k, y: u.k * u.k }, { x: u.k, y: u.k * u.k }, { x: -u.k - 1.8, y: u.k * u.k, ad: "y = " + u.k * u.k, a: "start", dx: 0, dy: -8, nokta: false }] }) }),
    // 4: x² > k² için en küçük pozitif tam sayı
    K({ k: ar(2, 9) }, "k + 1", ["k", "k + 2", "k * k", "2 * k"], [],
      ["x² > {=k*k} eşitsizliğini sağlayan en küçük pozitif tam sayı kaçtır (şekil)?", "What is the smallest positive integer satisfying x² > {=k*k} (figure)?", "Was ist die kleinste positive ganze Zahl, die x² > {=k*k} erfüllt (Abbildung)?"],
      [["x² > {=k*k} ⇔ x < −{k} ya da x > {k}", "x² > {=k*k} ⇔ x < −{k} or x > {k}", "x² > {=k*k} ⇔ x < −{k} oder x > {k}"], ["{k} çözüm değildir (eşitlik); en küçük pozitif çözüm {y}", "{k} is not a solution (equality); the smallest positive solution is {y}", "{k} ist keine Lösung (Gleichheit); die kleinste positive Lösung ist {y}"]],
      { figure: (u, f) => dogru(f, -u.k - 3, u.k + 3, [[-u.k, "−k"], [u.k, "k"]], { aralik: [[-u.k - 3, -u.k], [u.k, u.k + 3]], not: "x² > " + u.k * u.k }) }),
    // 5: kârın pozitif olduğu üretim miktarları
    K({ a: ar(1, 5), b: ar(5, 14) }, "b - a - 1", ["b - a", "b - a + 1", "b", "b - a - 2"], ["b - a >= 4"],
      ["Bir atölyede günde x ürün yapılınca kâr K(x) = −x² + {=a+b}x − {=a*b} bin TL oluyor (şekil). Kârın pozitif olduğu kaç farklı x tam sayı değeri vardır?", "When a workshop makes x items a day, the profit is K(x) = −x² + {=a+b}x − {=a*b} thousand TL (figure). For how many integer values of x is the profit positive?", "Stellt eine Werkstatt x Stück am Tag her, beträgt der Gewinn K(x) = −x² + {=a+b}x − {=a*b} Tausend TL (Abbildung). Für wie viele ganzzahlige x ist der Gewinn positiv?"],
      [["K(x) = −(x − {a})(x − {b}) > 0 ⇔ {a} < x < {b}", "K(x) = −(x − {a})(x − {b}) > 0 ⇔ {a} < x < {b}", "K(x) = −(x − {a})(x − {b}) > 0 ⇔ {a} < x < {b}"], ["Aradaki tam sayılar: {y} tane", "Integers in between: {y}", "Ganze Zahlen dazwischen: {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: u.b + 2, y0: -6, y1: ((u.b - u.a) / 2) ** 2 + 2, izgara: false, egriler: [{ f: (x) => -(x - u.a) * (x - u.b), a: 0, b: u.b + 1.5 }], noktalar: [{ x: u.a, y: 0 }, { x: u.b, y: 0 }, { x: (u.a + u.b) / 2, y: ((u.b - u.a) / 2) ** 2, ad: "K(x)", a: "middle", dx: 0, dy: -14, nokta: false }] }) }),
  ]);

  kalip("mat-10-esitsizlik-parametre-zor", "mat-cebir", 10, 3, [
    // 1: tam sayı çözüm sayısından parametre
    K({ n: ar(2, 9) }, "n + 2", ["n + 1", "n", "n + 3", "2 * n"], ["2 * n != n + 3"],
      ["m > 1 bir tam sayıdır. x² − (m + 1)x + m < 0 eşitsizliğinin tam olarak {n} tam sayı çözümü vardır (şekil). m kaçtır?", "m > 1 is an integer. The inequality x² − (m + 1)x + m < 0 has exactly {n} integer solutions (figure). What is m?", "m > 1 ist eine ganze Zahl. Die Ungleichung x² − (m + 1)x + m < 0 hat genau {n} ganzzahlige Lösungen (Abbildung). Wie groß ist m?"],
      [["Çarpanlar: (x − 1)(x − m) < 0 ⇒ 1 < x < m", "Factors: (x − 1)(x − m) < 0 ⇒ 1 < x < m", "Faktoren: (x − 1)(x − m) < 0 ⇒ 1 < x < m"], ["Tam sayılar 2, 3, …, m − 1: m − 2 = {n} ⇒ m = {y}", "Integers 2, 3, …, m − 1: m − 2 = {n} ⇒ m = {y}", "Ganze Zahlen 2, 3, …, m − 1: m − 2 = {n} ⇒ m = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 130), x1 = 40, x2 = 260; s.add(f.arrow(10, 60, 292, 60, "ln", 7), f.line(x1, 60, x2, 60, "plot"), f.dot(x1, 60, 3.6), f.dot(x2, 60, 3.6), et(f, x1, 44, "1", { size: 12, cls: "b" }), et(f, x2, 44, "m", { size: 12, cls: "b" })); for (let i = 1; i <= u.n; i++) s.add(f.dot(x1 + ((x2 - x1) * i) / (u.n + 1), 60, 2.4)); s.add(et(f, 150, 92, dil(f, "aradaki tam sayılar: " + u.n + " tane", "integers in between: " + u.n, "ganze Zahlen dazwischen: " + u.n), { size: 11, cls: "mut" })); return s; } }),
    // 2: çarpanlı eşitsizlik ve x² ≥ 4 birlikte
    K({ p: ar(3, 7), q: ar(3, 7) }, "p + q - 2", ["p + q + 1", "p + q - 1", "p + q", "p + q - 3"], [],
      ["Hem (x + {p})(x − {q}) ≤ 0 hem de x² ≥ 4 koşulunu sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy both (x + {p})(x − {q}) ≤ 0 and x² ≥ 4 (figure)?", "Wie viele ganze Zahlen erfüllen sowohl (x + {p})(x − {q}) ≤ 0 als auch x² ≥ 4 (Abbildung)?"],
      [["Birinci koşul −{p} ≤ x ≤ {q}: {=p+q+1} tam sayı", "The first condition is −{p} ≤ x ≤ {q}: {=p+q+1} integers", "Die erste Bedingung ist −{p} ≤ x ≤ {q}: {=p+q+1} ganze Zahlen"], ["x² ≥ 4, yani x ≤ −2 ya da x ≥ 2; −1, 0, 1 çıkar: {y}", "x² ≥ 4 means x ≤ −2 or x ≥ 2; remove −1, 0, 1: {y}", "x² ≥ 4 heißt x ≤ −2 oder x ≥ 2; −1, 0, 1 entfallen: {y}"]],
      { figure: (u, f) => dogru(f, -u.p - 1, u.q + 1, [[-u.p, "−" + u.p], [u.q, String(u.q)], [-2, ""], [2, ""]], { aralik: [[-u.p, -2], [2, u.q]], not: dil(f, "ortak çözüm (mavi)", "common solution (blue)", "gemeinsame Lösung (blau)") }) }),
    // 3: rasyonel eşitsizlik
    K({ a: ar(1, 8), b: ar(1, 8) }, "a + b", ["a + b + 1", "a + b - 1", "a", "2 * a + b"], ["a + b >= 3", "2 * a + b != a + b + 1"],
      ["(x − {a}) / (x + {b}) ≤ 0 eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy (x − {a}) / (x + {b}) ≤ 0 (figure)?", "Wie viele ganze Zahlen erfüllen (x − {a}) / (x + {b}) ≤ 0 (Abbildung)?"],
      [["x = {a} için pay sıfır olur; x = −{b} için payda sıfır olur ve ifade tanımsızdır", "The numerator is zero for x = {a}; the denominator is zero for x = −{b}, so that value is excluded", "Für x = {a} ist der Zähler null; für x = −{b} ist der Nenner null und der Term nicht definiert"], ["−{b} < x ≤ {a}: {y} tam sayı", "−{b} < x ≤ {a}: {y} integers", "−{b} < x ≤ {a}: {y} ganze Zahlen"]],
      { figure: (u, f) => dogru(f, -u.b - 2, u.a + 2, [[-u.b, "−" + u.b, true], [u.a, String(u.a)]], { aralik: [[-u.b, u.a]], not: dil(f, "x = −" + u.b + " çözüm değil (payda 0)", "x = −" + u.b + " is excluded (denominator 0)", "x = −" + u.b + " ausgeschlossen (Nenner 0)") }) }),
    // 4: hedef kâr için en az üretim
    K({ p: ar(2, 6), q: ar(8, 16), T: v(10, 20, 30, 40) }, "p", ["q", "p - 1", "p + 1", "q - p"], ["p * q > T", "q - p != p", "q - p != p + 1", "q - p != p - 1"],
      ["Bir işletmenin x birim üretimdeki kârı K(x) = −x² + {=p+q}x − {=p*q-T} bin TL dir. Kârın en az {T} bin TL olması için en az kaç birim üretilmelidir (şekil)?", "A firm's profit for x units is K(x) = −x² + {=p+q}x − {=p*q-T} thousand TL. What is the least number of units for a profit of at least {T} thousand TL (figure)?", "Der Gewinn eines Betriebs bei x Einheiten ist K(x) = −x² + {=p+q}x − {=p*q-T} Tausend TL. Wie viele Einheiten sind mindestens nötig für einen Gewinn von mindestens {T} Tausend TL (Abbildung)?"],
      [["−x² + {=p+q}x − {=p*q-T} ≥ {T} ⇔ x² − {=p+q}x + {=p*q} ≤ 0", "−x² + {=p+q}x − {=p*q-T} ≥ {T} ⇔ x² − {=p+q}x + {=p*q} ≤ 0", "−x² + {=p+q}x − {=p*q-T} ≥ {T} ⇔ x² − {=p+q}x + {=p*q} ≤ 0"], ["(x − {p})(x − {q}) ≤ 0 ⇒ {p} ≤ x ≤ {q}; en az {y} birim", "(x − {p})(x − {q}) ≤ 0 ⇒ {p} ≤ x ≤ {q}; at least {y} units", "(x − {p})(x − {q}) ≤ 0 ⇒ {p} ≤ x ≤ {q}; mindestens {y} Einheiten"]],
      { figure: (u, f) => { const K2 = (x) => -x * x + (u.p + u.q) * x - (u.p * u.q - u.T), tep = K2((u.p + u.q) / 2); return duzlem(f, { x0: -1, x1: u.q + 3, y0: -u.T - 4, y1: tep + 4, izgara: false, yatay: [u.T], egriler: [{ f: K2, a: 0, b: u.q + 2.5 }], noktalar: [{ x: u.p, y: u.T }, { x: u.q, y: u.T }, { x: 0.3, y: u.T, ad: dil(f, "hedef " + u.T, "target " + u.T, "Ziel " + u.T), a: "start", dx: 4, dy: -8, nokta: false }] }); } }),
    // 5: alanı sınırlı dikdörtgen
    K({ d: ar(1, 6), A: ar(20, 120) }, "floor((0 - d + sqrt(d * d + 4 * A)) / 2)", ["floor((0 - d + sqrt(d * d + 4 * A)) / 2) + 1", "floor((0 - d + sqrt(d * d + 4 * A)) / 2) - 1", "floor((0 - d + sqrt(d * d + 4 * A)) / 2) + d", "2 * floor((0 - d + sqrt(d * d + 4 * A)) / 2)"], ["floor((0 - d + sqrt(d * d + 4 * A)) / 2) >= 3"],
      ["Kenarları x cm ve (x + {d}) cm olan bir dikdörtgenin alanı en çok {A} cm² olabiliyor (şekil). x tam sayı ise en çok kaç olabilir?", "A rectangle with sides x cm and (x + {d}) cm may have an area of at most {A} cm² (figure). If x is an integer, what is its greatest possible value?", "Ein Rechteck mit den Seiten x cm und (x + {d}) cm darf höchstens {A} cm² Fläche haben (Abbildung). Wie groß kann x als ganze Zahl höchstens sein?"],
      [["x(x + {d}) ≤ {A} ⇔ x² + {d}x − {A} ≤ 0", "x(x + {d}) ≤ {A} ⇔ x² + {d}x − {A} ≤ 0", "x(x + {d}) ≤ {A} ⇔ x² + {d}x − {A} ≤ 0"], ["x = {y} için alan {=floor((0-d+sqrt(d*d+4*A))/2)*(floor((0-d+sqrt(d*d+4*A))/2)+d)} ≤ {A}; x = {=floor((0-d+sqrt(d*d+4*A))/2)+1} için alan {=(floor((0-d+sqrt(d*d+4*A))/2)+1)*(floor((0-d+sqrt(d*d+4*A))/2)+1+d)} > {A}", "For x = {y} the area is {=floor((0-d+sqrt(d*d+4*A))/2)*(floor((0-d+sqrt(d*d+4*A))/2)+d)} ≤ {A}; for x = {=floor((0-d+sqrt(d*d+4*A))/2)+1} it is {=(floor((0-d+sqrt(d*d+4*A))/2)+1)*(floor((0-d+sqrt(d*d+4*A))/2)+1+d)} > {A}", "Für x = {y} ist die Fläche {=floor((0-d+sqrt(d*d+4*A))/2)*(floor((0-d+sqrt(d*d+4*A))/2)+d)} ≤ {A}; für x = {=floor((0-d+sqrt(d*d+4*A))/2)+1} ist sie {=(floor((0-d+sqrt(d*d+4*A))/2)+1)*(floor((0-d+sqrt(d*d+4*A))/2)+1+d)} > {A}"]],
      { figure: (u, f) => { const s = f.svg(300, 190); s.add(f.rect(70, 30, 170, 110, "liq"), f.rect(70, 30, 170, 110, "ln"), et(f, 155, 22, "x + " + u.d, { size: 12, cls: "b" }), et(f, 62, 90, "x", { size: 12, cls: "b", a: "end" }), et(f, 155, 90, dil(f, "alan ≤ " + u.A + " cm²", "area ≤ " + u.A + " cm²", "Fläche ≤ " + u.A + " cm²"), { size: 12 }), et(f, 150, 172, dil(f, "x tam sayı", "x is an integer", "x ganzzahlig"), { size: 11, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-10-denklem-model-zor", "mat-cebir", 10, 3, [
    // 1: hızı artırınca kısalan yolculuk
    K({ v: v(20, 30, 40, 50, 60, 70, 80) }, "v", ["v + 10", "v - 10", "v + 20", "2 * v"], [],
      ["{=v*(v+10)/10} km lik bir yolu bir araç sabit hızla gidiyor. Hızını saatte 10 km artırsaydı yolculuk 1 saat kısa sürecekti (şekil). Aracın hızı saatte kaç km dir?", "A car drives a {=v*(v+10)/10} km route at constant speed. Had it gone 10 km/h faster, the trip would have taken 1 hour less (figure). What is its speed in km/h?", "Ein Auto fährt eine {=v*(v+10)/10} km lange Strecke mit konstanter Geschwindigkeit. Wäre es 10 km/h schneller gefahren, hätte die Fahrt 1 Stunde weniger gedauert (Abbildung). Wie schnell fährt es in km/h?"],
      [["{=v*(v+10)/10}/x − {=v*(v+10)/10}/(x + 10) = 1 ⇒ x² + 10x − {=v*(v+10)} = 0", "{=v*(v+10)/10}/x − {=v*(v+10)/10}/(x + 10) = 1 ⇒ x² + 10x − {=v*(v+10)} = 0", "{=v*(v+10)/10}/x − {=v*(v+10)/10}/(x + 10) = 1 ⇒ x² + 10x − {=v*(v+10)} = 0"], ["(x − {v})(x + {=v+10}) = 0; hız pozitif: {y}", "(x − {v})(x + {=v+10}) = 0; speed is positive: {y}", "(x − {v})(x + {=v+10}) = 0; Geschwindigkeit positiv: {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 160), D = (u.v * (u.v + 10)) / 10, t1 = D / u.v, t2 = t1 - 1, W = 200 / t1; s.add(f.rect(80, 34, W * t1, 26, "liq"), f.rect(80, 34, W * t1, 26, "ln"), f.rect(80, 84, W * t2, 26, "liq2"), f.rect(80, 84, W * t2, 26, "ln"), et(f, 74, 52, "x", { size: 12, cls: "b", a: "end" }), et(f, 74, 102, "x + 10", { size: 12, cls: "b", a: "end" }), et(f, 80 + W * t2 + W / 2, 102, dil(f, "1 sa", "1 h", "1 h"), { size: 11, cls: "mut" }), f.line(80 + W * t2, 84, 80 + W * t2 + W, 84, "dash"), et(f, 160, 140, dil(f, "aynı yol: " + D + " km, süre çubukları", "same route: " + D + " km, time bars", "gleiche Strecke: " + D + " km, Zeitbalken"), { size: 11, cls: "mut" })); return s; } }),
    // 2: çevre ve köşegeni bilinen dikdörtgen
    K({ i: ar(1, 4) }, "pick(i, 4, 12, 8, 15)", ["pick(i, 3, 5, 6, 8)", "pick(i, 5, 13, 10, 17)", "pick(i, 7, 17, 14, 23)", "pick(i, 4, 12, 8, 15) + 1"], [],
      ["Çevresi {=pick(i,14,34,28,46)} m, köşegeni {=pick(i,5,13,10,17)} m olan dikdörtgen bir tarlanın uzun kenarı kaç m dir (şekil)?", "A rectangular field has perimeter {=pick(i,14,34,28,46)} m and diagonal {=pick(i,5,13,10,17)} m (figure). How long is its longer side, in m?", "Ein rechteckiges Feld hat den Umfang {=pick(i,14,34,28,46)} m und die Diagonale {=pick(i,5,13,10,17)} m (Abbildung). Wie lang ist die längere Seite, in m?"],
      [["Kenarlar x ve {=pick(i,7,17,14,23)} − x; Pisagor: x² + ({=pick(i,7,17,14,23)} − x)² = {=pick(i,25,169,100,289)}", "Sides x and {=pick(i,7,17,14,23)} − x; Pythagoras: x² + ({=pick(i,7,17,14,23)} − x)² = {=pick(i,25,169,100,289)}", "Seiten x und {=pick(i,7,17,14,23)} − x; Pythagoras: x² + ({=pick(i,7,17,14,23)} − x)² = {=pick(i,25,169,100,289)}"], ["x² − {=pick(i,7,17,14,23)}x + {=pick(i,12,60,48,120)} = 0 ⇒ x = {=pick(i,3,5,6,8)} ya da x = {y}; uzun kenar {y}", "x² − {=pick(i,7,17,14,23)}x + {=pick(i,12,60,48,120)} = 0 ⇒ x = {=pick(i,3,5,6,8)} or x = {y}; the longer side is {y}", "x² − {=pick(i,7,17,14,23)}x + {=pick(i,12,60,48,120)} = 0 ⇒ x = {=pick(i,3,5,6,8)} oder x = {y}; die längere Seite ist {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 180), L = [14, 34, 28, 46][u.i - 1], d = [5, 13, 10, 17][u.i - 1]; s.add(f.rect(60, 30, 180, 110, "liq"), f.rect(60, 30, 180, 110, "ln"), f.line(60, 140, 240, 30, "plot"), et(f, 150, 22, "x", { size: 12, cls: "b" }), et(f, 52, 90, (L / 2) + " − x", { size: 12, cls: "b", a: "end" }), et(f, 160, 96, d + " m", { size: 12, cls: "b", halo: true }), et(f, 150, 166, dil(f, "çevre " + L + " m", "perimeter " + L + " m", "Umfang " + L + " m"), { size: 11, cls: "mut" })); return s; } }),
    // 3: ardışık çift sayıların kareleri
    K({ x: ar(2, 20, 2) }, "x", ["x + 2", "x - 2", "2 * x", "x + 1"], ["x > 2"],
      ["Ardışık iki pozitif çift sayının kareleri toplamı {=x*x+(x+2)*(x+2)} dir (şekil). Küçük sayı kaçtır?", "The squares of two consecutive positive even numbers add up to {=x*x+(x+2)*(x+2)} (figure). What is the smaller number?", "Die Quadrate zweier aufeinanderfolgender positiver gerader Zahlen ergeben zusammen {=x*x+(x+2)*(x+2)} (Abbildung). Wie lautet die kleinere Zahl?"],
      [["n² + (n + 2)² = {=x*x+(x+2)*(x+2)} ⇒ 2n² + 4n − {=x*x+(x+2)*(x+2)-4} = 0 ⇒ n² + 2n − {=(x*x+(x+2)*(x+2)-4)/2} = 0", "n² + (n + 2)² = {=x*x+(x+2)*(x+2)} ⇒ 2n² + 4n − {=x*x+(x+2)*(x+2)-4} = 0 ⇒ n² + 2n − {=(x*x+(x+2)*(x+2)-4)/2} = 0", "n² + (n + 2)² = {=x*x+(x+2)*(x+2)} ⇒ 2n² + 4n − {=x*x+(x+2)*(x+2)-4} = 0 ⇒ n² + 2n − {=(x*x+(x+2)*(x+2)-4)/2} = 0"], ["(n − {x})(n + {=x+2}) = 0 ⇒ n = {y}", "(n − {x})(n + {=x+2}) = 0 ⇒ n = {y}", "(n − {x})(n + {=x+2}) = 0 ⇒ n = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 170), a = 90 * (u.x / (u.x + 2)), b = 90; s.add(f.rect(40, 130 - a, a, a, "liq"), f.rect(40, 130 - a, a, a, "ln"), f.rect(170, 130 - b, b, b, "liq2"), f.rect(170, 130 - b, b, b, "ln"), et(f, 40 + a / 2, 130 - a / 2 + 4, "n²", { size: 13, cls: "b" }), et(f, 215, 130 - b / 2 + 4, "(n + 2)²", { size: 13, cls: "b" }), et(f, 148, 90, "+", { size: 16, cls: "b" }), et(f, 150, 158, dil(f, "toplam " + (u.x * u.x + (u.x + 2) * (u.x + 2)), "total " + (u.x * u.x + (u.x + 2) * (u.x + 2)), "Summe " + (u.x * u.x + (u.x + 2) * (u.x + 2))), { size: 11, cls: "mut" })); return s; } }),
    // 4: eksik katılımla artan pay
    K({ n: ar(5, 12) }, "n", ["n - 2", "n + 2", "n + 1", "2 * n"], ["2 * n != n + 2"],
      ["{=5*n*(n-2)} TL lik bir hediye parası bir grup arkadaş arasında eşit paylaşılacaktı. 2 kişi katılmayınca kişi başına düşen pay 10 TL arttı (şekil). Grupta başta kaç kişi vardı?", "A gift fund of {=5*n*(n-2)} TL was to be shared equally in a group of friends. When 2 people dropped out, each share rose by 10 TL (figure). How many people were in the group at first?", "Ein Geschenkbetrag von {=5*n*(n-2)} TL sollte gleichmäßig in einer Gruppe geteilt werden. Als 2 Personen ausfielen, stieg jeder Anteil um 10 TL (Abbildung). Wie viele Personen waren es anfangs?"],
      [["{=5*n*(n-2)}/(k − 2) − {=5*n*(n-2)}/k = 10 ⇒ {=10*n*(n-2)} = 10k(k − 2) ⇒ k² − 2k − {=n*(n-2)} = 0", "{=5*n*(n-2)}/(k − 2) − {=5*n*(n-2)}/k = 10 ⇒ {=10*n*(n-2)} = 10k(k − 2) ⇒ k² − 2k − {=n*(n-2)} = 0", "{=5*n*(n-2)}/(k − 2) − {=5*n*(n-2)}/k = 10 ⇒ {=10*n*(n-2)} = 10k(k − 2) ⇒ k² − 2k − {=n*(n-2)} = 0"], ["(k − {n})(k + {=n-2}) = 0 ⇒ k = {y}", "(k − {n})(k + {=n-2}) = 0 ⇒ k = {y}", "(k − {n})(k + {=n-2}) = 0 ⇒ k = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 175), w = 240 / u.n; for (let i = 0; i < u.n; i++) s.add(f.rect(30 + i * w, 34, w, 30, i < u.n - 2 ? "liq" : "liq2"), f.rect(30 + i * w, 34, w, 30, "ln")); const w2 = 240 / (u.n - 2); for (let i = 0; i < u.n - 2; i++) s.add(f.rect(30 + i * w2, 104, w2, 30, "liq"), f.rect(30 + i * w2, 104, w2, 30, "ln")); s.add(et(f, 150, 26, dil(f, "k kişi", "k people", "k Personen"), { size: 11, cls: "b" }), et(f, 150, 94, dil(f, "k − 2 kişi: pay + 10 TL", "k − 2 people: share + 10 TL", "k − 2 Personen: Anteil + 10 TL"), { size: 11, cls: "b" }), et(f, 150, 162, dil(f, "toplam " + 5 * u.n * (u.n - 2) + " TL", "total " + 5 * u.n * (u.n - 2) + " TL", "gesamt " + 5 * u.n * (u.n - 2) + " TL"), { size: 11, cls: "mut" })); return s; } }),
    // 5: sayı ile çarpmaya göre tersinin toplamı
    K({ k: ar(2, 7) }, "k", ["k + 1", "k * k + 1", "k * k", "2 * k"], [],
      ["Pozitif bir sayı ile çarpmaya göre tersinin toplamı {=k*k+1}/{k} dir (şekil). Bu sayı 1 den büyükse kaçtır?", "A positive number plus its reciprocal is {=k*k+1}/{k} (figure). If the number is greater than 1, what is it?", "Eine positive Zahl plus ihr Kehrwert ergibt {=k*k+1}/{k} (Abbildung). Wie lautet die Zahl, wenn sie größer als 1 ist?"],
      [["x + 1/x = {=k*k+1}/{k} ⇒ {k}x² − {=k*k+1}x + {k} = 0", "x + 1/x = {=k*k+1}/{k} ⇒ {k}x² − {=k*k+1}x + {k} = 0", "x + 1/x = {=k*k+1}/{k} ⇒ {k}x² − {=k*k+1}x + {k} = 0"], ["({k}x − 1)(x − {k}) = 0 ⇒ x = 1/{k} ya da x = {y}; 1 den büyük olan {y}", "({k}x − 1)(x − {k}) = 0 ⇒ x = 1/{k} or x = {y}; the one greater than 1 is {y}", "({k}x − 1)(x − {k}) = 0 ⇒ x = 1/{k} oder x = {y}; größer als 1 ist {y}"]],
      { figure: (u, f) => { const h = u.k + 1 / u.k; return duzlem(f, { x0: -0.5, x1: u.k + 2, y0: -0.6, y1: h + 2.5, izgara: false, yatay: [h], egriler: [{ f: (x) => x + 1 / x, a: 1 / (h + 2), b: u.k + 2 }], noktalar: [{ x: 1 / u.k, y: h }, { x: u.k, y: h }, { x: u.k + 1.9, y: h, ad: "y = " + (u.k * u.k + 1) + "/" + u.k, a: "end", dx: 0, dy: 16, nokta: false }] }); } }),
  ]);
})();
