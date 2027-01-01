// MATEMATİK · 10. sınıf (Maarif Nicelikler ve Değişimler: ikinci dereceden, karekök ve rasyonel fonksiyonlar): kolay
// test kalıpları. Parabolün grafiğinden en küçük değer, kökler, y eksenini kestiği nokta, simetri ekseni ve artma-azalma;
// karekök fonksiyonunda değer ve tanım kümesi, rasyonel fonksiyonun tanımsız olduğu değer, paylaşılan kira modeli,
// değerden girdiye (#306, 9-10 test payı). Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-10-fonksiyon-grafik-kolay.js fonksiyonları doğrudan hesaplayıp tarayarak bağımsız bulur.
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

  // ---------- fonksiyon grafikleri ----------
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
  const d3 = (f, tr, en, de) => dil(f, tr, en, de);
  const isr = (t) => (t < 0 ? "− " + Math.abs(t) : "+ " + t);

  kalip("mat-10-parabol-okuma-kolay", "mat-fonksiyon", 10, 1, [
    // 1: tepe noktasının y değeri grafikten
    K({ h: ar(-3, 3), k: ar(1, 5) }, "k", ["abs(h) + k + 1", "k + 1", "k + 2", "2 * k"], ["h != 0", "k != abs(h)", "abs(h) + k + 1 != 2 * k"],
      ["Şekilde f(x) = (x − a)² + b biçimindeki bir parabolün grafiği birim kareli düzlemde verilmiştir. f fonksiyonunun alabileceği en küçük değer kaçtır?", "The figure shows, on a unit grid, the graph of a parabola f(x) = (x − a)² + b. What is the least value of f?", "Die Abbildung zeigt auf einem Einheitsgitter den Graphen einer Parabel f(x) = (x − a)² + b. Was ist der kleinste Wert von f?"],
      [["Parabol yukarı açılır; en küçük değer tepe noktasının ordinatıdır: {k}", "The parabola opens upwards; the least value is the y-coordinate of the vertex: {k}", "Die Parabel ist nach oben geöffnet; der kleinste Wert ist die y-Koordinate des Scheitels: {k}"], ["En küçük değer: {y}", "The least value: {y}", "Kleinster Wert: {y}"]],
      { figure: (u, f) => duzlem(f, { y0: -2, y1: 10, egriler: [{ f: (x) => (x - u.h) ** 2 + u.k }], noktalar: [{ x: u.h, y: u.k }] }) }),
    // 2: grafikten kökler ve toplamları
    K({ r: ar(1, 3), s: ar(3, 6) }, "r + s", ["r * s", "s - r", "r + s + 2", "2 * s"], ["s - r >= 2", "r * s != r + s"],
      ["Şekilde y = f(x) parabolünün grafiği verilmiştir; parabol x eksenini iki tam sayı noktasında kesiyor. f(x) = 0 denkleminin kökleri toplamı kaçtır?", "The figure shows the graph of the parabola y = f(x); it cuts the x-axis at two integer points. What is the sum of the roots of f(x) = 0?", "Die Abbildung zeigt die Parabel y = f(x); sie schneidet die x-Achse in zwei ganzzahligen Punkten. Wie groß ist die Summe der Lösungen von f(x) = 0?"],
      [["Kökler grafiğin x eksenini kestiği yerlerdir: {r} ve {s}", "The roots are where the graph meets the x-axis: {r} and {s}", "Die Nullstellen liegen, wo der Graph die x-Achse trifft: {r} und {s}"], ["{r} + {s} = {y}", "{r} + {s} = {y}", "{r} + {s} = {y}"]],
      { figure: (u, f) => { const c = 8 / Math.max(1, ((u.s - u.r) / 2) ** 2); return duzlem(f, { x0: -2, x1: 8, y0: -8, y1: 5, egriler: [{ f: (x) => c * (x - u.r) * (x - u.s) / 1 }], noktalar: [{ x: u.r, y: 0 }, { x: u.s, y: 0 }] }); } }),
    // 3: kuraldan y eksenini kestiği nokta
    K({ a: v(1, 2, 3), b: ar(-6, 6), c: ar(1, 8) }, "c", ["abs(a + b + c) + 1", "abs(b)", "a", "c + a + 1"], ["b != 0", "abs(b) != c", "a != c", "abs(a + b + c) + 1 != c"],
      ["f(x) = {a}x² {if:b < 0|− {=-b}|+ {b}}x {if:c < 0|− {=-c}|+ {c}} fonksiyonunun grafiği y eksenini (0, m) noktasında kesiyor (şekil). m kaçtır?", "The graph of f(x) = {a}x² {if:b < 0|− {=-b}|+ {b}}x {if:c < 0|− {=-c}|+ {c}} meets the y-axis at (0, m) (figure). What is m?", "Der Graph von f(x) = {a}x² {if:b < 0|− {=-b}|+ {b}}x {if:c < 0|− {=-c}|+ {c}} schneidet die y-Achse in (0, m) (Abbildung). Wie groß ist m?"],
      [["y ekseninde x = 0: m = f(0) = {c}", "On the y-axis x = 0: m = f(0) = {c}", "Auf der y-Achse ist x = 0: m = f(0) = {c}"], ["m = {y}", "m = {y}", "m = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -6, x1: 6, y0: Math.min(-2, Math.floor(u.c - (u.b * u.b) / (4 * u.a)) - 1), y1: Math.max(u.c + 3, 4), izgara: false, egriler: [{ f: (x) => u.a * x * x + u.b * x + u.c }], noktalar: [{ x: 0, y: u.c, ad: "(0, m)", dx: 8, dy: 4 }] }) }),
    // 4: simetri ekseni ve eşit değerler
    K({ h: ar(0, 3), t: ar(1, 3), v: ar(2, 7) }, "h + t", ["abs(h - t) + 1", "h + 2 * t", "t + 5", "h + t + 2"], ["abs(h - t) + 1 != h + t"],
      ["Şekildeki parabolün simetri ekseni x = {h} doğrusudur. f({=h-t}) = {v} olduğuna göre f(x) = {v} eşitliğini sağlayan öteki x değeri kaçtır?", "The axis of symmetry of the parabola in the figure is the line x = {h}. Given f({=h-t}) = {v}, what is the other value of x with f(x) = {v}?", "Die Symmetrieachse der Parabel in der Abbildung ist die Gerade x = {h}. Mit f({=h-t}) = {v}: Welcher andere x-Wert erfüllt f(x) = {v}?"],
      [["Eşit değerli iki nokta eksene eşit uzaklıktadır: {=h-t}, eksenden {t} birim solda", "Two points with the same value are equally far from the axis: {=h-t} is {t} units to the left", "Zwei Punkte mit gleichem Wert liegen gleich weit von der Achse: {=h-t} liegt {t} Einheiten links"], ["Öteki nokta {t} birim sağda: x = {y}", "The other is {t} units to the right: x = {y}", "Der andere liegt {t} Einheiten rechts: x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -4, x1: 8, y0: -2, y1: 9, izgara: false, dikey: [u.h], egriler: [{ f: (x) => (u.v / (u.t * u.t)) * (x - u.h) ** 2 }], noktalar: [{ x: u.h - u.t, y: u.v, ad: "(" + f.n(u.h - u.t) + ", " + u.v + ")", a: "end", dx: -8 }, { x: u.h + u.t, y: u.v, ad: "?", dx: 8 }] }) }),
    // 5: tepe noktasından azalan-artan sınırı
    K({ h: ar(1, 5), k: ar(1, 4) }, "h", ["k", "h + 1", "2 * h", "h + k"], ["h != k"],
      ["Şekilde y = f(x) = −(x − a)² + b grafiği şekilde verilmiştir. f fonksiyonu hangi x değerinde artmayı bırakıp azalmaya başlar?", "The graph of y = f(x) = −(x − a)² + b is shown in the figure. At which value of x does f stop increasing and start decreasing?", "Die Abbildung zeigt den Graphen von y = f(x) = −(x − a)² + b. Bei welchem x-Wert hört f auf zu steigen und beginnt zu fallen?"],
      [["Aşağı açılan parabol tepe noktasına kadar artar, sonra azalır.", "A downward parabola increases up to the vertex and then decreases.", "Eine nach unten geöffnete Parabel steigt bis zum Scheitel und fällt dann."], ["Tepe noktasının apsisi: x = {y}", "The vertex has x = {y}", "Der Scheitel hat x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -2, x1: 8, y0: -6, y1: 6, egriler: [{ f: (x) => -((x - u.h) ** 2) + u.k }], noktalar: [{ x: u.h, y: u.k }] }) }),
  ]);

  kalip("mat-10-karekok-rasyonel-kolay", "mat-fonksiyon", 10, 1, [
    // 1: karekök fonksiyonunda değer
    K({ a: ar(1, 6), m: ar(1, 5), b: ar(1, 6) }, "m + b", ["m * m + b", "m", "m + b + 1", "a + b"], ["a != m", "a + b != m + b"],
      ["f(x) = √(x − {a}) + {b} fonksiyonunun grafiği şekilde verilmiştir. f({=a+m*m}) kaçtır?", "The graph of f(x) = √(x − {a}) + {b} is shown in the figure. What is f({=a+m*m})?", "Die Abbildung zeigt den Graphen von f(x) = √(x − {a}) + {b}. Wie groß ist f({=a+m*m})?"],
      [["f({=a+m*m}) = √({=a+m*m} − {a}) + {b} = √{=m*m} + {b}", "f({=a+m*m}) = √({=a+m*m} − {a}) + {b} = √{=m*m} + {b}", "f({=a+m*m}) = √({=a+m*m} − {a}) + {b} = √{=m*m} + {b}"], ["= {m} + {b} = {y}", "= {m} + {b} = {y}", "= {m} + {b} = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: 32, y0: -1, y1: 12, izgara: false, egriler: [{ f: (x) => Math.sqrt(x - u.a) + u.b, a: u.a, bas: true }], noktalar: [{ x: u.a + u.m * u.m, y: u.m + u.b, ad: "?" }] }) }),
    // 2: karekök fonksiyonunun tanım kümesinin en küçük elemanı
    K({ a: ar(2, 8), c: v(2, 3) }, "a", ["a + c", "c", "a - 1", "2 * a"], ["a != c", "a - 1 > 0"],
      ["Şekilde f(x) = √({c}x − {=c*a}) fonksiyonunun grafiği verilmiştir. f'nin tanımlı olduğu en küçük x değeri kaçtır?", "The graph of f(x) = √({c}x − {=c*a}) is shown in the figure. What is the least value of x for which f is defined?", "Die Abbildung zeigt den Graphen von f(x) = √({c}x − {=c*a}). Was ist der kleinste x-Wert, für den f definiert ist?"],
      [["Kök içi negatif olamaz: {c}x − {=c*a} ≥ 0", "The expression under the root cannot be negative: {c}x − {=c*a} ≥ 0", "Der Radikand darf nicht negativ sein: {c}x − {=c*a} ≥ 0"], ["x ≥ {a}; en küçük x = {y}", "x ≥ {a}; the least x is {y}", "x ≥ {a}; das kleinste x ist {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: 14, y0: -1, y1: 8, izgara: false, dikey: [u.a], egriler: [{ f: (x) => Math.sqrt(u.c * x - u.c * u.a), a: u.a, bas: true }], noktalar: [{ x: u.a, y: 0, ad: "x = ?", dx: -4, dy: 16 }] }) }),
    // 3: rasyonel fonksiyonun tanımsız olduğu değer
    K({ a: ar(1, 5), b: ar(1, 9), c: ar(1, 7) }, "c", ["a", "b", "c + a", "b - a"], ["c != a", "c != b", "b - a > 0", "b != c + a"],
      ["f(x) = ({a}x + {b}) / (x − {c}) fonksiyonunun grafiği şekilde verilmiştir; kesikli dikey doğru grafiğin yaklaştığı ama kesmediği doğrudur. f'nin tanımlı olmadığı x değeri kaçtır?", "The graph of f(x) = ({a}x + {b}) / (x − {c}) is shown; the dashed vertical line is approached but never met by the graph (figure). For which value of x does f have no value?", "Die Abbildung zeigt den Graphen von f(x) = ({a}x + {b}) / (x − {c}); der Graph nähert sich der gestrichelten senkrechten Geraden, trifft sie aber nie. Für welchen x-Wert ist f nicht definiert?"],
      [["Payda sıfır olamaz: x − {c} = 0", "The denominator cannot be zero: x − {c} = 0", "Der Nenner darf nicht null sein: x − {c} = 0"], ["x = {y} için f tanımsızdır", "f has no value for x = {y}", "f ist für x = {y} nicht definiert"]],
      { figure: (u, f) => duzlem(f, { x0: -4, x1: 12, y0: -8, y1: 14, izgara: false, dikey: [u.c], yatay: [u.a], egriler: [{ f: (x) => (u.a * x + u.b) / (x - u.c), b: u.c - 0.05 }, { f: (x) => (u.a * x + u.b) / (x - u.c), a: u.c + 0.05 }], noktalar: [{ x: u.c, y: 0, ad: "?", dx: 6, dy: 16 }] }) }),
    // 4: paylaşılan kira, k / x modeli
    K({ k: v(3600, 4800, 6000, 7200), n: v(3, 4, 5, 6, 8) }, "k / n", ["k / (n + 1)", "k / (n - 1)", "k * n / 10", "k / n + 200"], ["k % n == 0", "k % (n + 1) == 0", "k % (n - 1) == 0", "k / (n - 1) != k / n + 200"],
      ["Bir grup arkadaş {k} TL'lik bir yazlık kirasını eşit paylaşacaktır. Kişi başına düşen pay P(x) = {k} / x fonksiyonuyla hesaplanıyor; x kişi sayısıdır (şekil). {n} kişi paylaşırsa kişi başına kaç TL düşer?", "A group of friends will share the {k} TL rent of a holiday house equally. The share per person is P(x) = {k} / x, where x is the number of people (figure). How many TL does each pay if {n} people share?", "Eine Gruppe von Freunden teilt die Miete von {k} TL für ein Ferienhaus gleichmäßig. Der Anteil pro Person ist P(x) = {k} / x, x ist die Personenzahl (Abbildung). Wie viel TL zahlt jeder, wenn {n} Personen teilen?"],
      [["P({n}) = {k} / {n}", "P({n}) = {k} / {n}", "P({n}) = {k} / {n}"], ["= {y} TL", "= {y} TL", "= {y} TL"]],
      { figure: (u, f) => { const s = f.svg(300, 240), m = 34, X = (x) => m + (x / 10) * (300 - m - 12), Y = (y) => 240 - 26 - (y / u.k) * (240 - 50), p = []; for (let i = 0; i <= 100; i++) { const x = 1 + (i / 100) * 9; p.push([X(x), Y(u.k / x)]); } s.add(f.arrow(X(0), Y(0), 294, Y(0), "ln", 7), f.arrow(X(0), Y(0), X(0), 14, "ln", 7), f.polyline(p, "plot"), et(f, 290, Y(0) - 8, d3(f, "kişi", "people", "Personen"), { size: 11, cls: "mut", a: "end" }), et(f, X(0) + 6, 18, "TL", { size: 11, cls: "mut", a: "start" })); for (let x = 1; x <= 10; x++) { s.add(f.dot(X(x), Y(u.k / x), x === u.n ? 3.4 : 2.2), et(f, X(x), Y(0) + 14, String(x), { size: 10, cls: "mut" })); } s.add(et(f, X(u.n) + 6, Y(u.k / u.n) - 8, "?", { size: 12, cls: "b", a: "start" }), et(f, X(1) + 6, Y(u.k) + 4, u.k + " TL", { size: 11, a: "start", halo: true })); return s; } }),
    // 5: rasyonel fonksiyonda değerden girdiye
    K({ a: ar(1, 5), t: ar(2, 6), q: ar(1, 4), b: "t * q" }, "t", ["q", "a + 1", "t + 1", "b"], ["t != q", "t != a + 1", "b != t + 1"],
      ["Şekilde f(x) = {a} + {b} / x fonksiyonunun x > 0 için grafiği verilmiştir. Grafikte işaretlenen noktada f(x) = {=a+q} olduğuna göre bu noktanın x değeri kaçtır?", "The figure shows the graph of f(x) = {a} + {b} / x for x > 0. At the marked point f(x) = {=a+q}. What is the x-value of this point?", "Die Abbildung zeigt den Graphen von f(x) = {a} + {b} / x für x > 0. Im markierten Punkt ist f(x) = {=a+q}. Welchen x-Wert hat dieser Punkt?"],
      [["{a} + {b} / x = {=a+q} ⇒ {b} / x = {q}", "{a} + {b} / x = {=a+q} ⇒ {b} / x = {q}", "{a} + {b} / x = {=a+q} ⇒ {b} / x = {q}"], ["x = {b} / {q} = {y}", "x = {b} / {q} = {y}", "x = {b} / {q} = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: 12, y0: -1, y1: 14, izgara: false, yatay: [u.a], egriler: [{ f: (x) => u.a + u.b / x, a: 0.15 }], noktalar: [{ x: u.t, y: u.a + u.q, ad: "(?, " + (u.a + u.q) + ")" }] }) }),
  ]);
})();
